"""Makes the fonts of the phone app and the web page, cut down to what they really use.

    npm pack wanted-sans@1.0.3 @fontsource-variable/nata-sans@5.3.1 @fontsource-variable/noto-emoji@5.3.3
    (unpack each into a folder of its own below FOLDER)
    python3 scripts/fonts.py FOLDER

Nata Sans draws Latin letters and figures, Wanted Sans everything else (Korean above all), and
"Coin Faces" is one sign for each coin of src/core/coins.ts: from Noto Emoji, a few drawn here.
An English screen needs hardly anything of Wanted Sans, so that has a small file of its own.
All three are under the SIL Open Font License, see miniapp/src/fonts/OFL.txt. Needs fonttools and
brotli. Two tests (test/texts.test.ts) fail when a text uses a letter, or a coin a sign, that was not
cut in: run this again then.
"""
import io
import pathlib
import re
import sys

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont, newTable
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.varLib.models import piecewiseLinearMap

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = ['miniapp/src/texts.ts', 'miniapp/src/ui.ts', 'miniapp/src/screens', 'src/bot/texts.ts', 'src/core/shared-words.ts', 'src/core/coins.ts', 'src/core/format.ts', 'site', 'scripts/film/lines.json']
OUT = ROOT / 'miniapp/src/fonts'
WEIGHTS = (400, 900)
FEATURES = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'calt', 'liga', 'tnum', 'case']


def used() -> set[str]:
    found = {chr(c) for c in range(0x20, 0x7F)}
    for source in SOURCES:
        path = ROOT / source
        for file in [path] if path.is_file() else sorted(path.rglob('*.ts')) + sorted(path.rglob('*.html')):
            found |= set(file.read_text(encoding='utf8'))
    return {c for c in found if ord(c) >= 0x20}


def write(font: TTFont, name: str) -> None:
    font.flavor = 'woff2'
    data = io.BytesIO()
    font.save(data)
    (OUT / name).write_bytes(data.getvalue())
    print(f'{name}: {len(font.getBestCmap())} characters, {len(data.getvalue()) // 1024} KB')


def cut(font: TTFont, letters: set[str]) -> TTFont:
    options = Options()
    options.layout_features = FEATURES
    options.name_IDs = ['*']
    options.notdef_outline = True
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=[ord(c) for c in letters])
    subsetter.subset(font)
    return instantiateVariableFont(font, {'wght': WEIGHTS})


def same_height(font: TTFont) -> None:
    """Nata Sans is drawn smaller than Wanted Sans. Seen as 1000/935 of its size, its capitals are as
    high as the Korean letters next to them, and with this ascent they stand in the middle of a line."""
    font['head'].unitsPerEm = 935
    above, below = 893, 229
    head, os2 = font['hhea'], font['OS/2']
    head.ascent, head.descent, head.lineGap = above, -below, 0
    os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap = above, -below, 0
    os2.usWinAscent, os2.usWinDescent = 1050, 300


def as_dark(font: TTFont) -> None:
    """In running text the letters of Nata Sans looked paler than the Korean ones around them: at weight 500 they put 6 % less
    ink on the same area than the Latin letters that Wanted Sans has of its own, which its makers have drawn to go with that
    Korean. So what is asked for as 500 is drawn as 540, and so on; from 700 up the two are alike, and nothing changes."""
    low, high = WEIGHTS
    drawn = {500: 540, 600: 635, 700: 700}
    place = lambda weight: (weight - low) / (high - low)
    # The font may bend its own scale already. Then ours comes first.
    own_bends = font['avar'].segments['wght'] if 'avar' in font else {-1.0: -1.0, 0.0: 0.0, 1.0: 1.0}
    bends = {-1.0: -1.0, 1.0: 1.0, **{place(asked): piecewiseLinearMap(place(is_drawn), own_bends) for asked, is_drawn in drawn.items()}}
    # Every scale has to go through nothing at its beginning.
    bends[0.0] = 0.0
    font['avar'] = newTable('avar')
    font['avar'].segments = {'wght': dict(sorted(bends.items()))}


# ---------- one sign for each coin ----------

MIDDLE = (500, 350)


def ring(pen, outer: float, inner: float = 0) -> None:
    """A filled circle, with a hole if `inner` is given."""
    for radius, turn in ((outer, 1), (inner, -1)):
        if not radius:
            continue
        k = radius * 0.41421356
        r = radius
        around = [(r, 0), (r, -k), (k, -r), (0, -r), (-k, -r), (-r, -k), (-r, 0), (-r, k), (-k, r), (0, r), (k, r), (r, k)]
        # Eight curves that share their corners; the ones in between are left out, as TrueType allows.
        points = [(MIDDLE[0] + x, MIDDLE[1] + y) for x, y in (around if turn == 1 else [around[0], *reversed(around[1:])])]
        quads = [points[i : i + 3] for i in range(0, 12, 3)]
        pen.moveTo(quads[0][0])
        for i, (_, a, b) in enumerate(quads):
            pen.qCurveTo(a, b, quads[(i + 1) % 4][0])
        pen.closePath()


def shape(pen, *corners: tuple[float, float]) -> None:
    pen.moveTo(corners[0])
    for corner in corners[1:]:
        pen.lineTo(corner)
    pen.closePath()


def diamond(pen, size: float, turn: int = 1) -> None:
    x, y = MIDDLE
    shape(pen, *[(x, y + size), (x + size, y), (x, y - size), (x - size, y)][::turn])


def own(sign: str, pen, nata: TTFont) -> bool:
    """The signs that Noto Emoji draws as a hatched area, or too fine to be read in a small circle."""
    if sign == '💵':
        glyphs, name = nata.getGlyphSet(location={'wght': 800}), nata.getBestCmap()[ord('$')]
        box = BoundsPen(glyphs)
        glyphs[name].draw(box)
        x0, y0, x1, y1 = box.bounds
        k = 940 / (y1 - y0)
        glyphs[name].draw(TransformPen(pen, (k, 0, 0, k, MIDDLE[0] - (x0 + x1) / 2 * k, MIDDLE[1] - (y0 + y1) / 2 * k)))
    elif sign == '🔶':
        diamond(pen, 500), diamond(pen, 300, -1), diamond(pen, 170)
    elif sign == '🟠':
        ring(pen, 450, 330), ring(pen, 230)
    elif sign == '🪙':
        ring(pen, 450, 350), ring(pen, 250, 150)
    elif sign == '📊':
        for i, height in enumerate((420, 860, 620)):
            left = 90 + i * 290
            shape(pen, (left, -80), (left, -80 + height), (left + 240, -80 + height), (left + 240, -80))
    else:
        return False
    return True


def faces(folder: pathlib.Path, nata: TTFont) -> list[str]:
    source = (ROOT / 'src/core/coins.ts').read_text(encoding='utf8')
    # What asks for a coloured picture is no sign of its own.
    signs = sorted({sign.replace('\ufe0f', '') for sign in re.findall(r"emoji: '([^']+)'", source) + ['🪙']})
    emoji = [TTFont(p) for p in sorted(folder.rglob('noto-emoji-*-wght-normal.woff2'))]
    drawn, names = {'.notdef': TTGlyphPen(None).glyph()}, {}
    for sign in signs:
        name = names[ord(sign)] = f'u{ord(sign):X}'
        pen = TTGlyphPen(None)
        if not own(sign, pen, nata):
            font = next(f for f in emoji if ord(sign) in f.getBestCmap())
            glyphs = font.getGlyphSet(location={'wght': 650})
            box = BoundsPen(glyphs)
            glyphs[font.getBestCmap()[ord(sign)]].draw(box)
            x0, y0, x1, y1 = box.bounds
            wide, high = x1 - x0, y1 - y0
            # Equally large to the eye: what is long and thin may stand out a little, what is square may not.
            k = min(900 / (wide * high) ** 0.5, 1080 / max(wide, high))
            glyphs[font.getBestCmap()[ord(sign)]].draw(TransformPen(pen, (k, 0, 0, k, MIDDLE[0] - (x0 + x1) / 2 * k, MIDDLE[1] - (y0 + y1) / 2 * k)))
        drawn[name] = pen.glyph()
    font = FontBuilder(1000, isTTF=True)
    font.setupGlyphOrder(list(drawn))
    font.setupCharacterMap(names)
    font.setupGlyf(drawn)
    font.setupHorizontalMetrics({name: (1000, getattr(glyph, 'xMin', 0)) for name, glyph in drawn.items()})
    font.setupHorizontalHeader(ascent=850, descent=-150)
    font.setupOS2(sTypoAscender=850, sTypoDescender=-150, sTypoLineGap=0, usWinAscent=950, usWinDescent=250)
    font.setupNameTable({'copyright': 'Copyright 2013 Google LLC (Noto Emoji)', 'familyName': 'Coin Faces', 'styleName': 'Regular', 'licenseInfoURL': 'https://openfontlicense.org'})
    font.setupPost()
    write(font.font, 'coin-faces.woff2')
    return signs


def main() -> None:
    folder = pathlib.Path(sys.argv[1])
    whole = lambda name: TTFont(next(folder.rglob(name)))
    nata, wanted = whole('nata-sans-latin-wght-normal.woff2'), whole('WantedSansVariable.woff2')
    signs = faces(folder, nata)
    letters = used()
    latin = {c for c in letters if ord(c) in nata.getBestCmap()}
    rest = {c for c in letters - latin if ord(c) in wanted.getBestCmap()}
    nata = cut(nata, latin)
    same_height(nata)
    as_dark(nata)
    write(nata, 'nata-sans.woff2')
    write(cut(wanted, rest), 'wanted-sans.woff2')
    # Arrows and the like, and the word on the button that turns an English screen into a Korean one.
    few = {c for c in rest if not '가' <= c <= '힣'} | set('한국어')
    write(cut(whole('WantedSansVariable.woff2'), few), 'wanted-few.woff2')
    # What was cut in, for the tests: all letters, the coins' signs, and what an English screen can draw.
    lines = [sorted(latin | rest), signs, sorted(latin | few)]
    (OUT / 'glyphs.txt').write_text(''.join(f"{''.join(line)}\n" for line in lines), encoding='utf8')


if __name__ == '__main__':
    main()
