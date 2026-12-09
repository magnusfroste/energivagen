#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Näringsväven: grön ruta med ett ljust löv och en gul sol.
Inga bokstäver, inga tunna streck – motivet syns även som 48 px favicon."""
from PIL import Image, ImageDraw

GREEN = (47, 107, 79, 255)
PINE = (233, 242, 224, 255)
GOLD = (232, 181, 58, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GREEN)
    k = S * safe
    m = (S - k) / 2
    d.ellipse([m + k * 0.64, m + k * 0.08, m + k * 0.90, m + k * 0.34], fill=GOLD)
    d.polygon([(m + k * 0.48, m + k * 0.20), (m + k * 0.80, m + k * 0.44),
               (m + k * 0.62, m + k * 0.78), (m + k * 0.30, m + k * 0.52)], fill=PINE)
    d.line([(m + k * 0.30, m + k * 0.52), (m + k * 0.80, m + k * 0.44)], fill=GREEN, width=int(S * 0.022))
    d.line([(m + k * 0.48, m + k * 0.66), (m + k * 0.40, m + k * 0.92)], fill=PINE, width=int(S * 0.05))
    return im.resize((size, size), Image.LANCZOS)


icon(512).save("public/icon-512.png")
icon(192).save("public/icon-192.png")
icon(180, full_bleed=True).save("public/apple-touch-icon.png")
icon(48).save("public/favicon-48.png")
icon(512, full_bleed=True, safe=0.8).save("public/icon-maskable-512.png")
icon(192, full_bleed=True, safe=0.8).save("public/icon-maskable-192.png")

svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Näringsväven">
<rect width="100" height="100" rx="22" fill="#2f6b4f"/>
<circle cx="76" cy="22" r="12" fill="#e8b53a"/>
<path d="M48 20 L80 44 L62 78 L30 52 Z" fill="#e9f2e0"/>
<line x1="30" y1="52" x2="80" y2="44" stroke="#2f6b4f" stroke-width="3"/>
<line x1="48" y1="66" x2="40" y2="92" stroke="#e9f2e0" stroke-width="6"/>
</svg>
"""
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("ikoner skrivna")
