"""Cuts the font of the phone app and the web page down to the characters they really use.

    python3 scripts/subset-font.py WantedSansVariable.woff2

The full file is `fonts/variable/WantedSansVariable.woff2` in the npm package wanted-sans 1.0.3
(SIL Open Font License, see miniapp/src/fonts/OFL.txt). Needs fonttools and brotli. A test
(test/texts.test.ts) fails when a text uses a character that was not cut in, so run this again then.
"""
import io
import pathlib
import sys

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = ['miniapp/src/texts.ts', 'miniapp/src/ui.ts', 'miniapp/src/screens', 'src/bot/texts.ts', 'src/core/coins.ts', 'src/core/format.ts', 'site', 'scripts/film/lines.json']
OUT = ROOT / 'miniapp/src/fonts'


def used() -> set[str]:
    found = {chr(c) for c in range(0x20, 0x7F)}
    for source in SOURCES:
        path = ROOT / source
        for file in [path] if path.is_file() else sorted(path.rglob('*.ts')) + sorted(path.rglob('*.html')):
            found |= set(file.read_text(encoding='utf8'))
    return found


def main() -> None:
    font = TTFont(sys.argv[1])
    have = font.getBestCmap()
    keep = sorted(c for c in used() if ord(c) in have and ord(c) >= 0x20)
    options = Options()
    options.flavor = 'woff2'
    options.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'calt', 'liga', 'tnum', 'case']
    options.name_IDs = ['*']
    options.notdef_outline = True
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=[ord(c) for c in keep])
    subsetter.subset(font)
    font = instantiateVariableFont(font, {'wght': (400, 700)})
    font.flavor = 'woff2'
    data = io.BytesIO()
    font.save(data)
    (OUT / 'wanted-sans.woff2').write_bytes(data.getvalue())
    (OUT / 'glyphs.txt').write_text(''.join(keep) + '\n', encoding='utf8')
    print(f'{len(keep)} characters, {len(data.getvalue()) // 1024} KB')


if __name__ == '__main__':
    main()
