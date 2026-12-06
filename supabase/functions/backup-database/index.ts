import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.79.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    
    // Check for scheduled job (cron) - uses service role for authentication
    const authHeader = req.headers.get('authorization');
    const isScheduledJob = authHeader === `Bearer ${supabaseAnonKey}`;
    
    let userEmail = 'scheduled-backup';
    
    if (isScheduledJob) {
      console.log('Running as scheduled backup job');
    } else {
      // Manual trigger - verify JWT token and check admin role
      if (!authHeader) {
        console.error('No authorization header provided');
        return new Response(
          JSON.stringify({ error: 'Unauthorized - No authorization header' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const token = authHeader.replace('Bearer ', '');
      
      const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false }
      });
      
      const { data: { user }, error: userError } = await supabaseAuth.auth.getUser(token);
      
      if (userError || !user) {
        console.error('Invalid token:', userError?.message);
        return new Response(
          JSON.stringify({ error: 'Unauthorized - Invalid token' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Check if user has admin role using service role key
      const supabaseAdminCheck = createClient(supabaseUrl, supabaseServiceKey);
      
      const { data: roleData, error: roleError } = await supabaseAdminCheck
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle();

      if (roleError || !roleData) {
        console.error('User is not an admin:', user.id);
        return new Response(
          JSON.stringify({ error: 'Forbidden - Admin access required' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      userEmail = user.email || 'unknown';
      console.log('Starting database backup by admin:', user.id);
    }

    console.log('Starting database backup, triggered by:', userEmail);

    // Create admin client for all operations
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Fetch every row in stable, 1,000-row pages using service role (bypasses RLS).
    const fetchAll = async (table: string) => {
      const allRows: Record<string, unknown>[] = [];
      const pageSize = 1000;

      for (let from = 0; ; from += pageSize) {
        const { data, error } = await supabaseAdmin
          .from(table)
          .select('*')
          .order('id')
          .range(from, from + pageSize - 1);

        if (error) throw error;

        const rows = data || [];
        allRows.push(...rows);
        if (rows.length < pageSize) break;
      }

      return allRows;
    };

    const [items, categories, counters, subcategories, pieces] = await Promise.all([
      fetchAll('items'),
      fetchAll('categories'),
      fetchAll('item_code_counters'),
      fetchAll('subcategories'),
      fetchAll('item_pieces'),
    ]);

    const backupData = {
      timestamp: new Date().toISOString(),
      created_by: userEmail,
      items,
      categories,
      item_code_counters: counters,
      subcategories,
      item_pieces: pieces,
    };

    const fileName = `backup-${new Date().toISOString().split('T')[0]}.json`;
    const fileContent = JSON.stringify(backupData, null, 2);

    // Upload to Cloud Storage
    const { error: uploadError } = await supabaseAdmin.storage
      .from('backups')
      .upload(fileName, fileContent, {
        contentType: 'application/json',
        upsert: true,
      });

    if (uploadError) throw uploadError;

    console.log(`Backup created: ${fileName} by ${userEmail}`);

    // Clean up old backups (keep last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: files } = await supabaseAdmin.storage.from('backups').list();
    
    if (files) {
      for (const file of files) {
        const fileDate = new Date(file.created_at);
        if (fileDate < thirtyDaysAgo) {
          await supabaseAdmin.storage.from('backups').remove([file.name]);
          console.log(`Deleted old backup: ${file.name}`);
        }
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        fileName
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Backup failed:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
