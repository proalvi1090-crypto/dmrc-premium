# Missing Asset Report

## Crawl-time gap

- `/admission` timed out during live crawl and did not contribute page text, images, or links to the inventory snapshot.

## Pages requested by the rebuild brief but absent from the source crawl

- FAQ
- Privacy Policy
- Terms of Use
- Dedicated events feed

## Notes

- The rebuild preserves these routes as source-backed shells or closest-source aggregations instead of fabricating content.
- All PDF assets discovered in the crawl are preserved in the migration inventory.
- All gallery images discovered in the crawl are preserved in the migration inventory.
- The missing-source pages are still accessible as navigation targets so the site remains complete from a routing perspective.
