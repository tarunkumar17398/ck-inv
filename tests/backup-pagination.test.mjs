import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const source = await readFile(new URL('../supabase/functions/backup-database/index.ts', import.meta.url), 'utf8');
const helperStart = source.indexOf('const fetchAll = async (table: string) => {');
const helperEnd = source.indexOf('\n    };', helperStart);
assert.notEqual(helperStart, -1, 'backup function must define fetchAll(table)');
assert.notEqual(helperEnd, -1, 'fetchAll(table) helper must have a closing brace');

const helperSource = source
  .slice(helperStart, helperEnd + '\n    };'.length)
  .replace('(table: string)', '(table)')
  .replace('const allRows: Record<string, unknown>[] = [];', 'const allRows = [];');

function makeFetchAll(batchesByTable, errorAtRange) {
  const calls = [];
  const supabaseAdmin = {
    from(table) {
      return {
        select() {
          return this;
        },
        order(column) {
          assert.equal(column, 'id');
          return this;
        },
        async range(from, to) {
          calls.push({ table, from, to });
          if (errorAtRange?.table === table && errorAtRange.from === from) {
            return { data: null, error: new Error('page failed') };
          }
          const rows = batchesByTable[table] ?? [];
          return { data: rows.slice(from, to + 1), error: null };
        },
      };
    },
  };

  const fetchAll = new Function('supabaseAdmin', `${helperSource}; return fetchAll;`)(supabaseAdmin);
  return { fetchAll, calls };
}

test('fetchAll retrieves every row across 1,000-row pages', async () => {
  const rows = Array.from({ length: 2501 }, (_, index) => ({ id: index + 1 }));
  const { fetchAll, calls } = makeFetchAll({ items: rows });

  assert.deepEqual(await fetchAll('items'), rows);
  assert.deepEqual(calls, [
    { table: 'items', from: 0, to: 999 },
    { table: 'items', from: 1000, to: 1999 },
    { table: 'items', from: 2000, to: 2999 },
  ]);
});

test('fetchAll throws when any page returns an error', async () => {
  const rows = Array.from({ length: 1500 }, (_, index) => ({ id: index + 1 }));
  const { fetchAll } = makeFetchAll({ items: rows }, { table: 'items', from: 1000 });

  await assert.rejects(fetchAll('items'), /page failed/);
});

test('the backup fetches every required table through fetchAll', () => {
  for (const table of ['items', 'categories', 'item_code_counters', 'subcategories', 'item_pieces']) {
    assert.ok(source.includes(`fetchAll('${table}')`), `missing fetchAll('${table}')`);
  }
});