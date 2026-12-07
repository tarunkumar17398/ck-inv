# Architecture rules

- Keep rate-revision calculations in pure functions under `src/lib` and keep the rate-revision and rate-sticker workflows in separate protected pages, so pricing rules can be tested independently and barcode printing remains unchanged.
- Keep shared list-ordering rules in a pure `src/lib` helper so screens use consistent, independently testable sorts.
- Keep subcategory price-update candidate selection in a pure helper so blank and invalid values can be safely skipped and tested independently.