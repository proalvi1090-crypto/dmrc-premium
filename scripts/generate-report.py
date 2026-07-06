from __future__ import annotations

import json
from pathlib import Path


def main() -> int:
    data = json.loads(Path('src/data/dmrc-crawl.json').read_text(encoding='utf-8'))
    records = data['records']
    html = [record for record in records if 'html' in record.get('content_type', '')]
    pdfs = [record for record in records if record['url'].endswith('.pdf') or 'pdf' in record.get('content_type', '')]
    images = sorted({image for record in records for image in record.get('images', [])})
    links = sorted({link for record in records for link in record.get('links', [])})
    external = [link for link in links if 'dmrc.edu.bd' not in link]

    report = f'''# DMRC Migration Report

Generated from a live crawl of the DMRC sitemap on {data['generated_at']}.

## Crawl Summary
- Sitemap URLs: {len(records)}
- HTML pages: {len(html)}
- PDF assets: {len(pdfs)}
- Unique images: {len(images)}
- Unique links: {len(links)}
- External links: {len(external)}
- Crawl failures: {len(data['failures'])}

## Notable Failures
{chr(10).join(f'- {item["url"]}: {item["error"]}' for item in data['failures']) or '- None'}

## Route Inventory
{chr(10).join(f'- {record["url"]}' for record in records)}

## Assets
### PDFs
{chr(10).join(f'- {record["url"]}' for record in pdfs)}

### Images
{chr(10).join(f'- {image}' for image in images)}
'''
    Path('docs/migration-report.md').write_text(report, encoding='utf-8')
    print('wrote docs/migration-report.md')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
