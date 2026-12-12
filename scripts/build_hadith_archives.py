#!/usr/bin/env python3
"""
Builds per-sahabe Turkish Kutub-i Sitte hadith JSON archives from
fawazahmed0/hadith-api for lazy-loading in the static React app.
"""
import json
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = Path(
    '/Users/mfrk/.gemini/antigravity/brain/bdd01b28-67bb-4de8-941e-3f0454eb15f6/scratch/hadith_api'
)
OUT_JSON_DIR = ROOT / 'public' / 'hadiths'
OUT_META_TS = ROOT / 'src' / 'data' / 'hadithArchiveMeta.ts'

COLLECTIONS = [
    ('tur-bukhari', 'Sahîh-i Buhârî'),
    ('tur-muslim', 'Sahîh-i Müslim'),
    ('tur-abudawud', 'Sünen-i Ebû Dâvûd'),
    ('tur-tirmidhi', 'Sünen-i Tirmizî'),
    ('tur-nasai', 'Sünen-i Nesâî'),
    ('tur-ibnmajah', 'Sünen-i İbn Mâce'),
]

CLICK_ARTIFACT_RE = re.compile(
    r'(?:BUHAR[İI]|MÜSL[İI]M|EBU DAVUD|T[İI]RM[İI]Z[İI]|NESA[İI]|İBN MACE|AÇIKLAMA|İZAH)[^.\n]{0,120}(?:BURAYA TIKLAYIN(?:IZ)?|burayı tıkla\w*)[^.\n]*\.?',
    re.IGNORECASE,
)
GENERIC_TIKLA_RE = re.compile(r'[^.\n]{0,90}(?:BURAYA TIKLA(?:YIN(?:IZ)?)?|burayı tıkla\w*[^.\n]*)\.?', re.IGNORECASE)
WHITESPACE_RE = re.compile(r'\s+')

# Strict narrator matching specs per sahabe ID
SPECS = [
    {
        'id': 'ebu-eyyub-el-ensari',
        'window': 260,
        'include': re.compile(r"Eb[uûü]\s+Eyy[uûü]b", re.IGNORECASE),
        'exclude': re.compile(r"Sahtiyan", re.IGNORECASE),
    },
    {
        'id': 'ebu-zerr-el-gifari',
        'window': 260,
        'include': re.compile(r"Eb[uûü]\s+Zerr?\b|Eb[uûü]zer\b", re.IGNORECASE),
        'exclude': None,
    },
    {
        'id': 'cabir-bin-abdullah',
        'window': 240,
        'include': re.compile(r"\bC[aâ]bir\b", re.IGNORECASE),
        'exclude': re.compile(r"C[aâ]bir\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s*(?:Sem[uü]re|At[iî]k|el-Cu|el-C[uü]f|Zeyd|Hayy[aâ]n)", re.IGNORECASE),
    },
    {
        'id': 'ebu-said-el-hudri',
        'window': 240,
        'include': re.compile(r"Eb[uûü]\s+Sa[iî]d", re.IGNORECASE),
        'exclude': re.compile(r"Eb[uûü]\s+Sa[iî]d\s+(?:el-?Muall[aâ]|el-?Makbur[iî]|b\.\s*(?:el-?Muall[aâ]|R[aâ]fi))", re.IGNORECASE),
    },
    {
        'id': 'ebud-derda',
        'window': 260,
        'include': re.compile(r"Eb[uûü]['’`]?d[\s-]?Derd[aâ]|Eb[uûü]\s+Derd[aâ]", re.IGNORECASE),
        'exclude': None,
    },
    {
        'id': 'amr-bin-as',
        'window': 260,
        'include': re.compile(
            r"\bAmr\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s*(?:el-)?[AÂ]s\b|\bAmr\s+[İI]bn[uü]['’`]?l[\s-]?[AÂ]s\b|\bAmr\s+[İI]bni['’`]?l[\s-]?[AÂ]s\b",
            re.IGNORECASE,
        ),
        'exclude': re.compile(
            r"Abd(?:ullah|urrahman)\s*\)?\s*[-–]?\s*\(?\s*(?:b\.|bin|[İI]bn(?:u|i)?)[-.\s]*Amr|Amr\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+[ŞS]uayb|Hiş[aâ]m\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+Amr",
            re.IGNORECASE,
        ),
    },
    {
        'id': 'hz-kab',
        'window': 260,
        'include': re.compile(r"\bKa['’`]?b\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+M[aâ]lik\b|\bK[aâ]['’`]?b\s+[İI]bn[uü]\s+M[aâ]lik\b", re.IGNORECASE),
        'exclude': None,
    },
    {
        'id': 'sufyan-ibn-i-uyeyne',
        'window': 350,
        'include': re.compile(r"S[uü]fy[aâ]n\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+Uyeyne|\b[İI]bn(?:u|i)?\s+Uyeyne\b", re.IGNORECASE),
        'exclude': None,
    },
]


def ensure_downloads():
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    for ed, _ in COLLECTIONS:
        dest = CACHE_DIR / f'{ed}.min.json'
        if dest.exists() and dest.stat().st_size > 10000:
            continue
        url = f'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/{ed}.min.json'
        print(f'Downloading {ed}...')
        subprocess.run(['curl', '-fsSL', url, '-o', str(dest)], check=True)


def clean_text(raw: str) -> str:
    txt = CLICK_ARTIFACT_RE.sub('', raw)
    txt = GENERIC_TIKLA_RE.sub('', txt)
    txt = WHITESPACE_RE.sub(' ', txt).strip()
    return txt


def format_no(val) -> str:
    if isinstance(val, float) and val.is_integer():
        return str(int(val))
    return str(val)


def main():
    ensure_downloads()
    OUT_JSON_DIR.mkdir(parents=True, exist_ok=True)

    loaded = []
    for ed, book_label in COLLECTIONS:
        data = json.loads((CACHE_DIR / f'{ed}.min.json').read_text(encoding='utf-8'))
        loaded.append((book_label, data.get('hadiths', [])))

    meta_out = {}

    for spec in SPECS:
        sid = spec['id']
        win = spec['window']
        inc = spec['include']
        exc = spec['exclude']

        items = []
        books = {}
        seen = set()

        for book_label, hadiths in loaded:
            for h in hadiths:
                text = clean_text(h.get('text') or '')
                if len(text) < 35:
                    continue
                head = text[:win]
                if not inc.search(head):
                    continue
                if exc and exc.search(head):
                    continue

                sig = (book_label, re.sub(r'\W+', '', text[:120].lower()))
                if sig in seen:
                    continue
                seen.add(sig)

                no = format_no(h.get('hadithnumber', ''))
                items.append({'book': book_label, 'no': no, 'text': text})
                books[book_label] = books.get(book_label, 0) + 1

        payload = {
            'id': sid,
            'source': 'fawazahmed0/hadith-api (Türkçe Kütüb-i Sitte derlemesi)',
            'total': len(items),
            'books': books,
            'items': items,
        }
        (OUT_JSON_DIR / f'{sid}.json').write_text(
            json.dumps(payload, ensure_ascii=False, separators=(',', ':')),
            encoding='utf-8',
        )
        meta_out[sid] = {'total': len(items), 'books': books}
        print(f'{sid:25s} -> {len(items):4d} narrations | {books}')

    ts_lines = [
        'export interface HadithArchiveSummary {',
        '  total: number;',
        '  books: Record<string, number>;',
        '}',
        '',
        'export const HADITH_ARCHIVE_META: Record<string, HadithArchiveSummary> = '
        + json.dumps(meta_out, ensure_ascii=False, indent=2)
        + ';',
        '',
    ]
    OUT_META_TS.write_text('\n'.join(ts_lines), encoding='utf-8')
    print(f'Wrote {OUT_META_TS}')


if __name__ == '__main__':
    main()
