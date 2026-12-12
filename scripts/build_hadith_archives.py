#!/usr/bin/env python3
"""
Builds clean, narrator-verified, thematically ordered per-sahabe Turkish
Kutub-i Sitte hadith JSON archives from fawazahmed0/hadith-api.
"""
import json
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
BOOK_ORDER = {label: idx for idx, (_, label) in enumerate(COLLECTIONS)}

LEADING_TAG_RE = re.compile(r'^\s*\{[^}]{1,35}\}\s*')
INLINE_ELLIPSIS_BRACE_RE = re.compile(r'\{[.\s…]{1,8}\}')

# Non-hadith trailing blocks (tahric, serh, cross-references, click prompts)
TRUNCATE_TAIL_RE = re.compile(
    r'(?:'
    r'\bDiğer\s+tahric(?:\s+eden(?:ler)?)?\s*[:.;]?|'
    r'\bTuhfet[uü]\b|'
    r'\bNEVEV[İI]\s+[ŞS]ERH[İI]\b|'
    r"\bFethu['’]?l[-\s]?B[aâ]r[iî](?:\s+A[çc][ıi]klamas[ıi])?\s*[:.]|"
    r'\bA[ÇC]IKLAMA(?:LAR)?\s*(?:İ[ÇC]İN\s+BK\.|:)|'
    r'\b[İI]ZAH(?:I)?\s*(?:İ[ÇC]İN|\d+|:)|'
    r'(?:Eb[uû]\s+[İI]s[aâ](?:\s+et-Tirmiz[iî])?|Tirmiz[iî])\s*(?::|(?:dedi\s+ki|şöyle\s+dedi|der\s+ki)\s*:)|'
    r'\bBu\s+hadis\s+bu\s+konuda\s+riv[aâ]yet|'
    r'\bbu\s+konuda\s+en\s+sahih\s+olan\s+riv[aâ]yet|'
    r'\bBu\s+konuda\s+.{0,600}?(?:riv[aâ]yet|hadisi\s+en\s+sahih)|'
    r'(?:\bise\s*:\s*)?\bBu\s+konuda\s+pek\s+çok\s+görüşler|'
    r'(?:BUHAR[İI]|MÜSL[İI]M|EBU\s+DAVUD|T[İI]RM[İI]Z[İI]|NESA[İI]|[İI]BN\s+MACE)[^.\n]{0,120}(?:BURAYA\s+TIKLA|buray[aı]\s+t[ıi]kla)|'
    r'[^.\n]{0,40}\bburay[aı]\s+t[ıi]kla\w*[^.\n]*|'
    r'\bAşağıdaki\s+link\b[^.\n]*t[ıi]kla\w*[^.\n]*|'
    r'\bMahir\s*:|–\s*MAH[İI]R\s*[-!]*|'
    r'\bTekrar\s*:\s*(?:Yoktur\.?|yok|\d|$)'
    r')',
    re.IGNORECASE,
)

BK_CURLY_RE = re.compile(r'[^.]*?\bbk\.\s*\{[^}]*\}\.?')
TEKRAR_END_RE = re.compile(r'\s*Tekrar\s*:\s*$', re.IGNORECASE)
WHITESPACE_RE = re.compile(r'\s+')
BAD_RESIDUE_RE = re.compile(r'nolu\s+sayfa|bk\.\s*\{|https?://|www\.', re.IGNORECASE)
BAD_ENDING_RE = re.compile(r'(?:\.\.\.|…|:|,|;|-)$')

OTHER_SAHABI_HEAD_RE = re.compile(
    r'^\s*(?:Enes(?:\s+b\.\s*M[aâ]lik)?|Aişe|Âişe|Hz\.\s*Aişe|Hz\.\s*Âişe|'
    r'[İI]bn\s+Ömer|Abdullah\s+b\.\s*Ömer|[İI]bn\s+Abbas|Eb[uû]\s+H[uü]reyre|'
    r'Ebu\s+H[uü]reyre|Huzeyfe|Ber[aâ]|Selm[aâ]n|Übey\s+b\.\s*Ka|Abdullah\s+b\.\s*Mes|[İI]bn\s+Mes)\b',
    re.IGNORECASE,
)

SPECS = [
    {
        'id': 'ebu-eyyub-el-ensari',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(r'Eb[uûü]\s+Eyy[uûü]b', re.IGNORECASE),
        'exclude': re.compile(r'Sahtiyan|Ğaylam|Gaylam', re.IGNORECASE),
        'allow_other_head': re.compile(r'Eb[uûü]\s+Eyy[uûü]b.{0,45}(?:ev|misafir|söyle|dedi)', re.IGNORECASE),
    },
    {
        'id': 'ebu-zerr-el-gifari',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(r'Eb[uûü]\s+Zerr?\b|Eb[uûü]zer\b', re.IGNORECASE),
        'exclude': None,
        'allow_other_head': re.compile(r'Eb[uûü]\s+Zerr?.{0,55}(?:Müslüman|İslam|Gel|buyurdu|dedi)', re.IGNORECASE),
    },
    {
        'id': 'cabir-bin-abdullah',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(r'\bC[aâ]bir\b', re.IGNORECASE),
        'exclude': re.compile(
            r"C[aâ]bir\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s*(?:Sem[uü]r[ea]|S[uü]meyr|At[iî]k|el-Cu|el-C[uü]f|Zeyd|Hayy[aâ]n)",
            re.IGNORECASE,
        ),
        'allow_other_head': None,
    },
    {
        'id': 'ebu-said-el-hudri',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(r'Eb[uûü]\s+Sa[iî]d', re.IGNORECASE),
        'exclude': re.compile(
            r'Eb[uûü]\s+Sa[iî]d\s+(?:el-?Muall[aâ]|el-?Makbur[iî]|b\.\s*(?:el-?Muall[aâ]|R[aâ]fi))',
            re.IGNORECASE,
        ),
        'allow_other_head': None,
    },
    {
        'id': 'ebud-derda',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(r"Eb[uûü]['’`]?d[\s-]?Derd[aâ]|Eb[uûü]\s+Derd[aâ]", re.IGNORECASE),
        'exclude': None,
        'allow_other_head': re.compile(r"Kur['’`]?an.{0,40}Eb[uûü]['’`]?d[\s-]?Derd[aâ]|Eb[uûü]['’`]?d[\s-]?Derd[aâ].{0,40}Kur['’`]?an", re.IGNORECASE),
    },
    {
        'id': 'amr-bin-as',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(
            r"\bAmr\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s*(?:el-)?[AÂ]s\b|\bAmr\s+[İI]bn[uü]['’`]?l[\s-]?[AÂ]s\b|\bAmr\s+[İI]bni['’`]?l[\s-]?[AÂ]s\b",
            re.IGNORECASE,
        ),
        'exclude': re.compile(
            r'Abd(?:ullah|urrahman)\s*\)?\s*[-–]?\s*\(?\s*(?:b\.|bin|[İI]bn(?:u|i)?)[-.\s]*Amr|'
            r'Amr\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+[ŞS]uayb|'
            r'Hiş[aâ]m\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+Amr|'
            r'^\s*Amr\s+[İI]bn\s+Abbas',
            re.IGNORECASE,
        ),
        'allow_other_head': None,
    },
    {
        'id': 'hz-kab',
        'is_sahabi': True,
        'window': 220,
        'include': re.compile(
            r"\bKa['’`]?b\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+M[aâ]lik\b|\bK[aâ]['’`]?b\s+[İI]bn[uü]\s+M[aâ]lik\b",
            re.IGNORECASE,
        ),
        'exclude': None,
        'allow_other_head': None,
    },
    {
        'id': 'sufyan-ibn-i-uyeyne',
        'is_sahabi': False,
        'window': 320,
        'include': re.compile(r'S[uü]fy[aâ]n\s+(?:b\.|bin|[İI]bn(?:u|i)?)\s+Uyeyne|\b[İI]bn(?:u|i)?\s+Uyeyne\b', re.IGNORECASE),
        'exclude': None,
        'allow_other_head': None,
    },
]

THEME_RULES = [
    (0, re.compile(r'\b(iman|tevhid|şirk|münafık|kelime-i\s+şehadet|lâ\s+ilâhe|islam\s+oldu|müslüman\s+ol)\w*', re.I)),
    (1, re.compile(r"\b(kur['’]?an|sure|âyet|ayet|ilim|âlim|zikir|tesbih|dua|istiğfar|istihare|vahy)\w*", re.I)),
    (2, re.compile(r'\b(abdest|gusül|guslet|teyemmüm|taharet|tuvalet|kıble|namaz|mescit|mescid|cuma|ezan|vitir|secde|kıraat)\w*', re.I)),
    (3, re.compile(r'\b(oruç|ramazan|sahur|şevval|itikaf|kadir\s+gecesi|zekât|zekat|sadaka|infak|hac|kâbe|kabe|kurban|teravih|ihram|telbiye)\w*', re.I)),
    (4, re.compile(r'\b(ahlak|hayâ|haya|iyilik|selam|küs|komşu|anne|baba|aile|kız|nikâh|nikah|evlen|yemek|sarımsak|soğan|tedavi|misvak|güler\s+yüz|aksır)\w*', re.I)),
    (5, re.compile(r"\b(alışveriş|satış|ticaret|borç|şuf['’]?a|selem|mal|miras|hâkim|hakim|içtihat|idare|emanet|zulüm|köle|hizmetçi)\w*", re.I)),
    (6, re.compile(r'\b(cihad|cihat|gaza|gazve|sefer|şehit|şehîd|kuşatma|istanbul|kostantiniyye|savaş|ordu|bayrak|ganimet|nöbet|ribât)\w*', re.I)),
    (7, re.compile(r'\b(kıyamet|cennet|cehennem|şefaat|kabir|ölüm|deccâl|fitne|ahiret|sûr|diril)\w*', re.I)),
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
    txt = LEADING_TAG_RE.sub('', raw)
    txt = INLINE_ELLIPSIS_BRACE_RE.sub('', txt)

    # Truncate at non-hadith tahric, serh, or bibliography tails
    m = TRUNCATE_TAIL_RE.search(txt)
    if m:
        txt = txt[:m.start()]

    txt = BK_CURLY_RE.sub('', txt)
    txt = TEKRAR_END_RE.sub('', txt)

    # Normalize stray angle brackets used instead of quotes in Ibn Majah
    txt = txt.replace('< ', '“').replace(' >', '”').replace('<', '').replace('>', '')
    txt = WHITESPACE_RE.sub(' ', txt).strip()
    txt = txt.rstrip(' ;:-')
    return txt


def theme_rank(text: str) -> int:
    for rank, pat in THEME_RULES:
        if pat.search(text):
            return rank
    return 8


def format_no(val) -> str:
    if isinstance(val, float) and val.is_integer():
        return str(int(val))
    return str(val)


def numeric_no(no_str: str) -> float:
    m = re.match(r'^(\d+(?:\.\d+)?)', no_str)
    return float(m.group(1)) if m else 999999.0


def main():
    ensure_downloads()
    OUT_JSON_DIR.mkdir(parents=True, exist_ok=True)

    loaded = []
    for ed, book_label in COLLECTIONS:
        data = json.loads((CACHE_DIR / f'{ed}.min.json').read_text(encoding='utf-8'))
        cleaned_list = []
        for h in data.get('hadiths', []):
            text = clean_text(h.get('text') or '')
            if len(text) < 45:
                continue
            if BAD_ENDING_RE.search(text) or BAD_RESIDUE_RE.search(text):
                continue
            if '{' in text or '}' in text:
                continue
            no = format_no(h.get('hadithnumber', ''))
            cleaned_list.append({
                'book': book_label,
                'no': no,
                'text': text,
                '_rank': theme_rank(text),
                '_book': BOOK_ORDER[book_label],
                '_num': numeric_no(no),
            })
        loaded.append((book_label, cleaned_list))

    meta_out = {}

    for spec in SPECS:
        sid = spec['id']
        win = spec['window']
        inc = spec['include']
        exc = spec['exclude']
        allow_other = spec['allow_other_head']
        is_sahabi = spec['is_sahabi']

        items = []
        books = {}
        seen = set()

        for book_label, cleaned_list in loaded:
            for h in cleaned_list:
                text = h['text']
                head = text[:win]
                if not inc.search(head):
                    continue
                if exc and exc.search(text[:win + 70]):
                    continue

                if is_sahabi and OTHER_SAHABI_HEAD_RE.search(head[:65]):
                    if not (allow_other and allow_other.search(head[:190])):
                        continue

                sig = (book_label, re.sub(r'\W+', '', text[:120].lower()))
                if sig in seen:
                    continue
                seen.add(sig)

                items.append(h)
                books[book_label] = books.get(book_label, 0) + 1

        # Thematic sequential ordering without adding visible topic fields
        items.sort(key=lambda it: (it['_rank'], it['_book'], it['_num']))
        clean_items = [
            {'book': it['book'], 'no': it['no'], 'text': it['text']}
            for it in items
        ]

        payload = {
            'id': sid,
            'source': 'fawazahmed0/hadith-api (Türkçe Kütüb-i Sitte derlemesi)',
            'total': len(clean_items),
            'books': books,
            'items': clean_items,
        }
        (OUT_JSON_DIR / f'{sid}.json').write_text(
            json.dumps(payload, ensure_ascii=False, separators=(',', ':')),
            encoding='utf-8',
        )
        meta_out[sid] = {'total': len(clean_items), 'books': books}
        print(f'{sid:25s} -> {len(clean_items):4d} narrations | {books}')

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
