"""Generate resolution-specific title and caption tracks for libass."""

from pathlib import Path

out = Path("build")
out.mkdir(exist_ok=True)


def stamp(t):
    s = round(t * 100)
    return f"0:{s // 6000:02}:{s // 100 % 60:02}.{s % 100:02}"


def header(w, h):
    return f"""[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
ScaledBorderAndShadow: yes
WrapStyle: 2
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Race,Barlow Condensed ExtraBold,98,&H00FFFFFF,&H000000FF,&H0019090B,&H4A190911,-1,-1,0,0,100,100,1,0,1,7,5,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def line(a, b, tx, n=0):
    return f"Dialogue: {n},{stamp(a)},{stamp(b)},Race,,0,0,0,,{tx}\n"


wide = header(1920, 1080)
for a, b, title, width in [
    (5.43, 9.42, "MOP TILL DAWN", 497),
    (21.07, 23.91, "GRAVEL HEARTS", 487),
    (24.12, 27.47, "FORGE DEFENSE", 500),
]:
    wide += line(
        a,
        b,
        r"{\an7\move(-69,75,78,75,0,165)\fad(75,163)\shad0\bord0\p1\c&H211006&\alpha&H18&}m 21 0 l "
        + str(width)
        + " 0 "
        + str(width - 24)
        + " 89 0 89",
    )
    wide += line(
        a,
        b,
        r"{\an7\move(-69,75,78,75,0,165)\fad(75,163)\shad0\bord0\p1\c&H2FCCFF&}m 21 0 l 42 0 21 89 0 89",
        1,
    )
    wide += line(
        a, b, r"{\an7\move(-2,75,132,75,0,165)\fad(85,163)\shad0\bord0\fs78}" + title, 2
    )
(out / "wide.ass").write_text(wide)
short = header(1080, 1920)
words = [
    (0, 1.12, "CAN YOU TRAP A", "GHOST"),
    (1.12, 2.50, "WITH A SINGLE", "DRIFT?"),
    (2.56, 3.54, "THIS", "BELLHOP"),
    (3.54, 5.08, "CAN ONLY CHASE ME", "ON DUST."),
    (5.19, 6.51, "SO I PUT", "SPINNING MOPS"),
    (6.51, 7.79, "ON A", "RALLY CAR."),
    (8.33, 9.82, "JUST A LITTLE", "MORE..."),
    (10.51, 12, "I MISSED", "A SPOT."),
    (12.23, 13.59, "AND HE", "FOUND IT."),
    (13.71, 15.51, "THE DWARVES IN", "FORGE DEFENSE"),
    (15.51, 16.33, "GAVE ME", "THIS."),
    (16.34, 17.29, "A", "CROSSBOW"),
    (17.29, 18.48, "THAT SHOOTS", "MOPS."),
    (21.69, 23.63, "I LOVE", "THOSE DWARVES."),
    (24.07, 25.55, "THAT'S", "FLOOR ONE."),
    (26.77, 27.82, "HOW MANY", "FLOORS"),
    (27.82, 29.24, "DOES THIS", "PLACE HAVE?"),
]
for a, b, f, s in words:
    y = 1292 if a not in [8.33, 10.51, 12.23] else 345
    e = (
        r"{\an5\pos(512,"
        + str(y)
        + r")\fad(22,48)\fscx90\fscy90\t(0,90,\fscx104\fscy104)\t(90,160,\fscx100\fscy100)\fs95\bord8\shad6}"
    )
    short += line(a, b, e + f + r"\N{\fs116\c&H23D6FF&}" + s)
(out / "short.ass").write_text(short)
