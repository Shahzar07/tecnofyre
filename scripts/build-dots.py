"""
Builds public/brand/mark.dots: the Tecnofyre mark as a 3D point cloud for the hero.

The logo's three polygons are extruded into a slab with rounded (bevelled) edges and
sampled into dots, with even density per surface area. Every dot carries a normal, a part
id and two shading values, so the browser does no geometry work at all; it streams this
file (the loader counts its real bytes) and draws it.

Binary layout (little endian):
  "TFD1" | uint32 count | int16[count*3] position (/10000 = world units)
  | int8[count*3] normal (/127) | int8[count*2] shade: ridge, thin (/127) | uint8[count] part
Parts: 0 front face, 1 back face, 2 bevel, 3 side wall.
"""
import struct, sys
import numpy as np

rng = np.random.default_rng(7)
N = 60000
H = 2.5                       # mark height in world units
T, R = 0.34, 0.06             # slab thickness, bevel radius
CORE = T / 2 - R

# logo polygons (SVG units, viewBox 505 x 449, y down) — same shapes as public/logo.svg
POLYS_SVG = [
    [(498,115),(339,116),(177,443),(261,442),(317,334),(387,332),(430,246),(360,246),(361,237),(383,199),(454,199)],
    [(6,115),(156,408),(197,326),(135,203),(138,199),(172,200),(175,197),(174,115)],
    [(209,298),(295,129),(296,83),(394,80),(434,5),(69,6),(108,80),(209,83)],
]
s = H / 449
polys = [np.array([((x - 252.5) * s, -(y - 224.5) * s) for x, y in p]) for p in POLYS_SVG]
segs = np.concatenate([np.stack([p, np.roll(p, -1, 0)], 1) for p in polys])   # (S, 2, 2)

def inside(pts):
    res = np.zeros(len(pts), bool)
    for p in polys:
        x, y = pts[:, 0:1], pts[:, 1:2]
        a, b = p, np.roll(p, -1, 0)
        cond = ((a[:, 1] > y) != (b[:, 1] > y)) & (x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1] + 1e-12) + a[:, 0])
        res ^= (cond.sum(1) % 2 == 1)
    return res

def nearest_edge(pts):
    a, b = segs[:, 0], segs[:, 1]
    ab = b - a
    t = np.clip(((pts[:, None] - a) * ab).sum(-1) / (ab * ab).sum(-1), 0, 1)
    q = a + t[..., None] * ab
    d = np.linalg.norm(pts[:, None] - q, axis=-1)
    k = d.argmin(1)
    near = q[np.arange(len(pts)), k]
    dist = d[np.arange(len(pts)), k]
    out = (near - pts) / np.maximum(dist, 1e-9)[:, None]          # points outward
    return dist, out

# convex / concave corners, for edge highlights and crease shadows
verts, convex = [], []
for p in polys:
    area = 0.5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - np.roll(p[:, 0], -1) * p[:, 1])
    for i in range(len(p)):
        e1, e2 = p[i] - p[i - 1], p[(i + 1) % len(p)] - p[i]
        cr = e1[0] * e2[1] - e1[1] * e2[0]
        verts.append(p[i]); convex.append(np.sign(cr) == np.sign(area))
verts, convex = np.array(verts), np.array(convex)

def corner_terms(xy):
    d = np.linalg.norm(xy[:, None] - verts, axis=-1)
    k = d.argmin(1); dv = d[np.arange(len(xy)), k]
    w = np.clip(1 - dv / 0.13, 0, 1) ** 2
    sign = np.where(convex[k], 1.0, -1.0)
    return w * sign, w * convex[k]

# ---- sample the faces and bevels from a dense in-polygon cloud
lo, hi = np.concatenate(polys).min(0), np.concatenate(polys).max(0)
cand = rng.uniform(lo, hi, (900000, 2))
cand = cand[inside(cand)]
dist, out = nearest_edge(cand)
flat = dist >= R
bev = ~flat

# bevel area grows with slope: accept by the surface stretch factor
u = R - dist[bev]
sq = np.sqrt(np.maximum(R * R - u * u, 1e-6))
stretch = np.minimum(R / sq, 5)
keep_b = rng.random(len(u)) < stretch / 5
bev_xy, bev_u, bev_sq, bev_out = cand[bev][keep_b], u[keep_b], sq[keep_b], out[bev][keep_b]

perim = np.linalg.norm(segs[:, 1] - segs[:, 0], axis=1)
A_face = flat.mean() * (hi - lo).prod() * len(cand) / 900000
A_bev = (bev.mean() * (hi - lo).prod() * len(cand) / 900000) * 2.2   # both sides, stretched
A_side = perim.sum() * 2 * CORE
W = {"front": 2.2, "back": 0.5, "bevel": 1.2, "side": 0.55}
areas = {"front": A_face, "back": A_face, "bevel": A_bev, "side": A_side}
tot = sum(areas[k] * W[k] for k in W)
cnt = {k: int(N * areas[k] * W[k] / tot) for k in W}
cnt["front"] += N - sum(cnt.values())
print("areas", {k: round(float(v), 3) for k, v in areas.items()})

pos, nrm, part, ridge, thin = [], [], [], [], []
def add(p, n, pt, rg, th):
    pos.append(p); nrm.append(n); part.append(np.full(len(p), pt)); ridge.append(rg); thin.append(th)

for side, sgn in (("front", 1), ("back", -1)):
    xy = cand[flat][rng.choice(flat.sum(), cnt[side], replace=False)]
    rg, th = corner_terms(xy)
    add(np.c_[xy, np.full(len(xy), sgn * T / 2)], np.tile([0, 0, sgn], (len(xy), 1)), 0 if sgn > 0 else 1, rg * 0.4, th * 0.3)

i = rng.choice(len(bev_xy), cnt["bevel"], replace=len(bev_xy) < cnt["bevel"])
xy, uu, sq, ot = bev_xy[i], bev_u[i], bev_sq[i], bev_out[i]
sgn = np.where(rng.random(len(xy)) < 0.62, 1, -1)       # more bevel dots on the visible front
z = sgn * (CORE + sq)
n = np.c_[ot * uu[:, None], sgn * sq] / R
rg, th = corner_terms(xy)
add(np.c_[xy, z], n, 2, 0.55 + 0.35 * (uu / R) + rg * 0.5, th * 0.6 + 0.15 * (uu / R))

seg_i = rng.choice(len(segs), cnt["side"], p=perim / perim.sum())
t = rng.random(cnt["side"])
a, b = segs[seg_i, 0], segs[seg_i, 1]
xy = a + (b - a) * t[:, None]
e = b - a; nn = np.c_[e[:, 1], -e[:, 0]] / np.linalg.norm(e, axis=1)[:, None]
flip = inside(xy + nn * 0.01)                             # make the side normal point outward
nn[flip] *= -1
rg, th = corner_terms(xy)
add(np.c_[xy, rng.uniform(-CORE, CORE, len(xy))], np.c_[nn, np.zeros(len(xy))], 3, 0.35 + rg * 0.6, th * 0.5)

pos = np.concatenate(pos); nrm = np.concatenate(nrm); part = np.concatenate(part)
shade = np.c_[np.clip(np.concatenate(ridge), -1, 1), np.clip(np.concatenate(thin), 0, 1)]
pos += rng.normal(0, 0.0025, pos.shape)                    # tiny jitter: dots, not a lattice
order = rng.permutation(len(pos))                          # file order = assembly order
pos, nrm, part, shade = pos[order], nrm[order], part[order], shade[order]

out_path = sys.argv[1] if len(sys.argv) > 1 else "public/brand/mark.dots"
with open(out_path, "wb") as f:
    f.write(b"TFD1"); f.write(struct.pack("<I", len(pos)))
    f.write(np.round(pos * 10000).astype("<i2").tobytes())
    f.write(np.round(nrm * 127).astype("i1").tobytes())
    f.write(np.round(shade * 127).astype("i1").tobytes())
    f.write(part.astype("u1").tobytes())
print("dots", len(pos), {k: int((part == i).sum()) for i, k in enumerate(["front", "back", "bevel", "side"])},
      "bytes", 8 + len(pos) * 12, "x", pos[:, 0].min().round(2), pos[:, 0].max().round(2), "y", pos[:, 1].min().round(2), pos[:, 1].max().round(2))
