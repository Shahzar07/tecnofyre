# Frames each team photo as a 3:4 head-and-shoulders portrait for the team cards.
# Colours are left exactly as supplied: no tint, no levels, no sharpening. Only crop + resize + WebP.
# Usage: python3 scripts/build-team-photos.py <folder-with-originals> public/team
import sys, os
from PIL import Image, ImageOps
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
# (file, slug, head centre x, head top y, chin y)  as fractions; framing = 3.3 head heights, 3:4
P = [
 ("Muhammad Hayan.jpeg", "muhammad-hayan", .50, .165, .36),
 ("Hamid Raza.jpeg", "hamid-raza", .40, .03, .27),
 ("Muhammad Shahzar Asim.webp", "muhammad-shahzar-asim", .495, .105, .34),
 ("Hasan Siddiqui.jpeg", "hasan-siddiqui", .50, .03, .45),
 ("Anas Zaman Qureshi.jpeg", "anas-zaman-qureshi", .50, .12, .32),
 ("Shiekh Rafay.jpeg", "sheikh-rafay", .55, .12, .28),
 ("Muaaz Bin Shamshad.jpeg", "muaaz-bin-shamshad", .45, .10, .33),
 ("Muhammad Ahad.jpeg", "muhammad-ahad", .47, .05, .27),
 ("Tehami.jpeg", "tehami", .50, .04, .23),
]
for fn, slug, cx, top, chin in P:
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, fn))).convert("RGB")   # original colours
    W, H = im.size
    hh = (chin - top) * H
    ch = min(H, hh * 3.3); cw = ch * 0.75
    if cw > W: cw = W; ch = cw / 0.75
    x0 = min(max(cx * W - cw / 2, 0), W - cw); y0 = min(max(top * H - hh * 0.35, 0), H - ch)
    c = im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch)))
    if c.width > 600: c = c.resize((600, 800), Image.LANCZOS)                       # downscale only, never upscale
    c.save(os.path.join(OUT, slug + ".webp"), quality=88, method=6)
    print(slug, c.size)
