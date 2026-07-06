from __future__ import annotations

import json
import re
import sys
import time
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree as ET

BASE = 'https://dmrc.edu.bd'
HEADERS = {'User-Agent': 'Mozilla/5.0'}


class Parser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.title: list[str] = []
        self.h1: list[str] = []
        self.links: list[str] = []
        self.images: list[str] = []
        self.forms: list[str] = []
        self.iframes: list[str] = []
        self.text: list[str] = []
        self._skip = 0
        self._in_title = False
        self._in_h1 = False
        self._in_body = False

    def handle_starttag(self, tag: str, attrs):
        attrs = dict(attrs)
        if tag in ('script', 'style', 'noscript'):
            self._skip += 1
        if tag == 'body':
            self._in_body = True
        if tag == 'title':
            self._in_title = True
        if tag == 'h1':
            self._in_h1 = True
        if tag == 'a' and attrs.get('href'):
            self.links.append(attrs['href'])
        if tag == 'img' and attrs.get('src'):
            self.images.append(attrs['src'])
        if tag == 'form' and attrs.get('action'):
            self.forms.append(attrs['action'])
        if tag == 'iframe' and attrs.get('src'):
            self.iframes.append(attrs['src'])

    def handle_endtag(self, tag: str):
        if tag in ('script', 'style', 'noscript') and self._skip:
            self._skip -= 1
        if tag == 'title':
            self._in_title = False
        if tag == 'h1':
            self._in_h1 = False
        if tag == 'body':
            self._in_body = False

    def handle_data(self, data: str):
        text = data.strip()
        if not text:
            return
        if self._in_title:
            self.title.append(text)
        if self._in_h1:
            self.h1.append(text)
        if self._in_body and not self._skip:
            self.text.append(text)


def fetch(url: str):
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=25) as response:
        return response.read(), response.headers.get_content_type(), response.geturl()


def main() -> int:
    xml, _, _ = fetch(f'{BASE}/sitemap.xml')
    root = ET.fromstring(xml)
    ns = {'sm': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    urls = [item.text for item in root.findall('.//sm:loc', ns) if item.text]

    records = []
    failures = []

    for index, url in enumerate(urls, 1):
        record = {'url': url}
        try:
            data, content_type, final_url = fetch(url)
            record['final_url'] = final_url
            record['content_type'] = content_type
            if 'html' in content_type:
                html = data.decode('utf-8', 'ignore')
                parser = Parser()
                parser.feed(html)
                description = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)', html, re.I)
                record['title'] = ' '.join(parser.title).strip()
                record['h1'] = [item for item in parser.h1 if item]
                record['description'] = description.group(1).strip() if description else ''
                cleaned = re.sub(r'\s+', ' ', ' '.join(parser.text)).strip()
                record['text'] = cleaned[:4000]
                record['images'] = sorted({urllib.parse.urljoin(url, item) for item in parser.images})
                record['links'] = sorted({urllib.parse.urljoin(url, item) for item in parser.links})
                record['forms'] = sorted({urllib.parse.urljoin(url, item) for item in parser.forms})
                record['iframes'] = sorted({urllib.parse.urljoin(url, item) for item in parser.iframes})
            else:
                record.update({'title': '', 'h1': [], 'description': '', 'text': '', 'images': [], 'links': [], 'forms': [], 'iframes': []})
        except Exception as exc:  # noqa: BLE001
            failures.append({'url': url, 'error': str(exc)})
            record.update({'final_url': url, 'content_type': '', 'title': '', 'h1': [], 'description': '', 'text': '', 'images': [], 'links': [], 'forms': [], 'iframes': []})
        records.append(record)
        if index % 10 == 0:
            print(f'crawled {index}/{len(urls)}', file=sys.stderr)

    output = {
        'generated_at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
        'count': len(records),
        'records': records,
        'failures': failures,
    }
    Path('src/data/dmrc-crawl.json').write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding='utf-8')
    print('wrote src/data/dmrc-crawl.json')
    print('failures', len(failures))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
