"""Draw every figure of the review with matplotlib (original drawings, none
taken from the exam). Run by build.py; writes src/img/<name>.png at 192 dpi,
shown at half size so it stays sharp on a Chromebook.

Numbers in the drawings come from items.py (the same model as the answers).
"""
import math
import random
import re
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import (Circle, Rectangle, Polygon, FancyBboxPatch, FancyArrowPatch, Ellipse, Arc)

import items as I

OUT = Path(__file__).resolve().parent.parent / "src" / "img"
DPI = 192
plt.rcParams.update({
    "font.family": "Liberation Serif", "font.size": 12,
    "mathtext.fontset": "custom", "mathtext.rm": "Liberation Serif",
    "mathtext.it": "Liberation Serif:italic", "mathtext.bf": "Liberation Serif:bold",
    "axes.linewidth": 1.0, "axes.edgecolor": "#222", "xtick.color": "#222", "ytick.color": "#222",
    "axes.labelcolor": "#222", "text.color": "#111",
})
INK = "#222222"
GLASS = "#5b6670"

# ---------------------------------------------------------------- helpers

def chem(s):
    """'Co(H2O)6^{2+}' -> mathtext with subscripts; spaces kept."""
    t = re.sub(r"(?<=[A-Za-z\)])(\d+)", r"_{\1}", s)
    t = t.replace(" ", r"\ ")
    return r"$\mathrm{" + t + "}$"


def canvas(w, h, xlim=None, ylim=None):
    fig = plt.figure(figsize=(w, h))
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(*(xlim or (0, w * 10)))
    ax.set_ylim(*(ylim or (0, h * 10)))
    ax.set_aspect("equal")
    ax.axis("off")
    return fig, ax


def save(fig, name):
    OUT.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT / f"{name}.png", dpi=DPI, facecolor="white")
    plt.close(fig)


COL = {"H": "#ffffff", "C": "#4d4d4d", "N": "#3f63b5", "O": "#d9473f", "Cl": "#5fb85c", "S": "#e8c22a",
       "P": "#f08c1e", "Br": "#9a3d2c", "I": "#7a4fa3", "F": "#a6d96a", "He": "#f4b6cf", "Ar": "#8fc6e6"}
RAD = {k: 2.0 * v for k, v in {"H": 0.22, "C": 0.32, "N": 0.31, "O": 0.30, "F": 0.28, "S": 0.40, "Cl": 0.40,
                                 "Br": 0.44, "I": 0.50, "P": 0.40, "He": 0.26, "Ar": 0.40}.items()}


def _diat(a, b):
    d = 0.78 * (RAD[a] + RAD[b])
    return [(a, -d / 2, 0), (b, d / 2, 0)]


def _star(c, ligs, angles):
    out = []
    for L, ang in zip(ligs, angles):
        d = 0.82 * (RAD[c] + RAD[L])
        out.append((L, d * math.cos(math.radians(ang)), d * math.sin(math.radians(ang))))
    out.append((c, 0, 0))
    return out


MOL = {
    "H2": _diat("H", "H"), "N2": _diat("N", "N"), "O2": _diat("O", "O"), "Cl2": _diat("Cl", "Cl"),
    "Br2": _diat("Br", "Br"), "I2": _diat("I", "I"), "CO": _diat("C", "O"), "NO": _diat("N", "O"),
    "HI": _diat("H", "I"), "HF": _diat("H", "F"), "HCl": _diat("H", "Cl"),
    "NO2": _star("N", ["O", "O"], [90 + 67, 90 - 67]), "SO2": _star("S", ["O", "O"], [90 + 60, 90 - 60]),
    "CO2": _star("C", ["O", "O"], [0, 180]), "SO3": _star("S", ["O", "O", "O"], [90, 210, 330]),
    "NOCl": _star("N", ["O", "Cl"], [90 + 57, 90 - 57]), "NOBr": _star("N", ["O", "Br"], [90 + 57, 90 - 57]),
    "NH3": _star("N", ["H", "H", "H"], [90, 210, 330]), "CH4": _star("C", ["H"] * 4, [45, 135, 225, 315]),
    "PCl3": _star("P", ["Cl"] * 3, [90, 210, 330]), "PCl5": _star("P", ["Cl"] * 5, [90, 270, 0, 145, 215]),
    "COCl2": _star("C", ["O", "Cl", "Cl"], [90, 210, 330]), "H2O": _star("O", ["H", "H"], [90 + 52, 90 - 52]),
    "He": [("He", 0, 0)], "Ar": [("Ar", 0, 0)],
}


def mol_extent(f, s=1.0):
    return max(math.hypot(dx, dy) + RAD[e] for e, dx, dy in MOL[f]) * s


def draw_mol(ax, f, x, y, ang=0.0, s=1.0, z=3):
    c, sn = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    for e, dx, dy in MOL[f]:
        px, py = x + s * (dx * c - dy * sn), y + s * (dx * sn + dy * c)
        ax.add_patch(Circle((px, py), RAD[e] * s, fc=COL[e], ec=INK, lw=0.8, zorder=z))


def place(n, box, r, seed, taken=None, tries=4000):
    """n centres inside box (x0, y0, x1, y1), at least 2r apart."""
    rng = random.Random(seed)
    pts = list(taken or [])
    out = []
    x0, y0, x1, y1 = box
    for _ in range(n):
        for _t in range(tries):
            p = (rng.uniform(x0 + r, x1 - r), rng.uniform(y0 + r, y1 - r))
            if all(math.hypot(p[0] - q[0], p[1] - q[1]) >= 2 * r for q in pts):
                break
        else:
            raise RuntimeError("place: no room")
        pts.append(p)
        out.append(p)
    return out


def box_of(ax, x0, y0, x1, y1, lw=2.2, fc="#fbfbfb"):
    ax.add_patch(FancyBboxPatch((x0, y0), x1 - x0, y1 - y0, boxstyle="round,pad=0,rounding_size=0.25",
                                fc=fc, ec=GLASS, lw=lw, zorder=1))


def fill_mols(ax, counts, box, seed, s=1.0):
    """counts: list of (formula, n). Random places and turns."""
    r = max(mol_extent(f, s) for f, n in counts if n) + 0.08
    flat = [f for f, n in counts for _ in range(n)]
    pts = place(len(flat), box, r, seed)
    rng = random.Random(seed + 1)
    for f, p in zip(flat, pts):
        draw_mol(ax, f, p[0], p[1], rng.uniform(0, 360), s)


def key(ax, x, y, entries, s=1.0, dy=0.85, size=11):
    """entries: (formula or element, label). Draws a molecule and its label, one per row."""
    for i, (f, lab) in enumerate(entries):
        yy = y - i * dy
        draw_mol(ax, f, x, yy, 0, s)
        ax.text(x + mol_extent(f, s) + 0.25, yy, lab, va="center", fontsize=size)


def ion(ax, x, y, r, label, fc="#ffffff", size=10, ec=INK, lw=1.0):
    ax.add_patch(Circle((x, y), r, fc=fc, ec=ec, lw=lw, zorder=3))
    ax.text(x, y, label, ha="center", va="center", fontsize=size, zorder=4)


def arrow(ax, p, q, lw=1.6, color=INK, ms=14, style="-|>", z=5, ls="-"):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle=style, mutation_scale=ms, lw=lw, color=color, zorder=z, linestyle=ls))


def flask(ax, x, y, w, h, liquid=None, level=0.35, neck=0.28):
    """Erlenmeyer flask with its base centre at (x, y)."""
    nw = w * neck
    pts = [(x - w / 2, y), (x + w / 2, y), (x + nw / 2, y + h * 0.62), (x + nw / 2, y + h), (x - nw / 2, y + h),
           (x - nw / 2, y + h * 0.62)]
    if liquid:
        lh = h * level
        frac = lh / (h * 0.62)
        lw_ = w - (w - nw) * frac
        ax.add_patch(Polygon([(x - w / 2, y), (x + w / 2, y), (x + lw_ / 2, y + lh), (x - lw_ / 2, y + lh)],
                             closed=True, fc=liquid, ec="none", zorder=1))
    ax.add_patch(Polygon(pts, closed=True, fill=False, ec=GLASS, lw=2.0, zorder=2))


def beaker(ax, x, y, w, h, liquid=None, level=0.6, lw=2.0):
    """Beaker with its base centre at (x, y)."""
    if liquid:
        ax.add_patch(Rectangle((x - w / 2, y), w, h * level, fc=liquid, ec="none", zorder=1))
    ax.plot([x - w / 2 - 0.15, x - w / 2, x - w / 2, x + w / 2, x + w / 2, x + w / 2 + 0.15],
            [y + h + 0.1, y + h, y, y, y + h, y + h + 0.1], color=GLASS, lw=lw, zorder=2, solid_capstyle="round")


def thermometer(ax, x, y, h, frac, label=None, size=10):
    ax.add_patch(FancyBboxPatch((x - 0.13, y), 0.26, h, boxstyle="round,pad=0,rounding_size=0.13",
                                fc="white", ec=INK, lw=1.0, zorder=6))
    ax.add_patch(Circle((x, y), 0.25, fc="#c8312b", ec=INK, lw=1.0, zorder=7))
    ax.add_patch(Rectangle((x - 0.06, y), 0.12, h * frac, fc="#c8312b", ec="none", zorder=7))
    if label:
        ax.text(x + 0.3, y + h * frac, label, va="center", fontsize=size, zorder=8)


def gauge(ax, x, y, r, text, size=10, needle=0.6):
    ax.add_patch(Circle((x, y), r, fc="white", ec=INK, lw=1.4, zorder=5))
    for k in range(9):
        a = math.radians(210 - k * 30)
        ax.plot([x + 0.78 * r * math.cos(a), x + 0.92 * r * math.cos(a)],
                [y + 0.78 * r * math.sin(a), y + 0.92 * r * math.sin(a)], color=INK, lw=0.8, zorder=6)
    a = math.radians(210 - needle * 240)
    ax.plot([x, x + 0.75 * r * math.cos(a)], [y, y + 0.75 * r * math.sin(a)], color="#c8312b", lw=1.6, zorder=7)
    ax.add_patch(Circle((x, y), 0.07 * r + 0.03, fc=INK, zorder=8))
    ax.text(x, y - r - 0.3, text, ha="center", va="top", fontsize=size)


def smooth_profile(points, n=400):
    """points: (x, E) extrema; cosine-eased between them (zero slope at each)."""
    xs, ys = [], []
    for (xa, ya), (xb, yb) in zip(points, points[1:]):
        for k in range(n // len(points)):
            t = k / (n // len(points))
            xs.append(xa + (xb - xa) * t)
            ys.append(ya + (yb - ya) * (1 - math.cos(math.pi * t)) / 2)
    xs.append(points[-1][0])
    ys.append(points[-1][1])
    return xs, ys


def graph(w, h):
    fig = plt.figure(figsize=(w, h))
    ax = fig.add_axes([0.16, 0.2, 0.78, 0.74])
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    return fig, ax


# ---------------------------------------------------------------- titration model (charge balance)

def _bisect(f, lo=-15.0, hi=1.5):
    for _ in range(200):
        mid = (lo + hi) / 2
        if f(mid) > 0:
            hi = mid
        else:
            lo = mid
    return -(lo + hi) / 2


def ph_weak_acid(Ca, Va, Cb, Vb, Ka):
    V = Va + Vb
    cA, cNa = Ca * Va / V, Cb * Vb / V

    def f(lh):
        h = 10 ** lh
        return h + cNa - cA * Ka / (Ka + h) - 1e-14 / h
    return _bisect(f)


def ph_weak_base(Cb, Vb, Ca, Va, Kb):
    V = Va + Vb
    cB, cCl = Cb * Vb / V, Ca * Va / V
    Ka = 1e-14 / Kb

    def f(lh):
        h = 10 ** lh
        return h + cB * h / (h + Ka) - cCl - 1e-14 / h
    return _bisect(f)


def ph_strong(Ca, Va, Cb, Vb):
    V = Va + Vb
    cA, cB = Ca * Va / V, Cb * Vb / V

    def f(lh):
        h = 10 ** lh
        return h + cB - cA - 1e-14 / h
    return _bisect(f)


def frange(a, b, n):
    return [a + (b - a) * k / (n - 1) for k in range(n)]


# ---------------------------------------------------------------- equilibrium figures

def fig_e01():
    fig, ax = canvas(4.6, 2.5)
    flask(ax, 14, 1.2, 15, 21, neck=0.3)
    # particles in proportion to the pressures: 0.40, 0.20, 1.0 atm -> 4, 2, 10
    n = {"NOCl": round(I.E01["NOCl"] * 5), "NO": round(I.E01["NO"] * 5), "Cl2": round(I.E01["Cl2"] * 5)}
    rng = random.Random(3)
    pts = []
    flat = [f for f in ["NOCl", "NO", "Cl2"] for _ in range(n[f])]
    for f in flat:
        for _ in range(5000):
            px, py = rng.uniform(8, 20), rng.uniform(2.3, 13.4)
            half = 7.5 - (7.5 - 2.25) * (py - 1.2) / 13.0
            if abs(px - 14) > half - 2.0:
                continue
            if all(math.hypot(px - q[0], py - q[1]) > 3.4 for q in pts):
                break
        pts.append((px, py))
        draw_mol(ax, f, px, py, rng.uniform(0, 360), 1.0)
    key(ax, 31, 18.5, [("NOCl", chem("NOCl") + "  0.40 atm"), ("NO", chem("NO") + "  0.20 atm"),
                       ("Cl2", chem("Cl2") + "  1.0 atm")], s=1.0, dy=3.4, size=11)
    ax.text(29, 23, "Starting partial pressures", fontsize=11, style="italic")
    ax.set_ylim(0, 25)
    save(fig, "e01")


def piston_cyl(ax, x, y, w, h, frac, label_top=None):
    """Cylinder (open-top walls) with a piston at frac of the height."""
    ax.plot([x, x, x + w, x + w], [y + h, y, y, y + h], color=GLASS, lw=2.2, zorder=2)
    py = y + h * frac
    ax.add_patch(Rectangle((x + 0.1, py), w - 0.2, 0.9, fc="#b9c0c7", ec=INK, lw=1.0, zorder=4))
    ax.add_patch(Rectangle((x + w / 2 - 0.3, py + 0.9), 0.6, h - h * frac + 0.6, fc="#b9c0c7", ec=INK, lw=1.0, zorder=4))
    if label_top:
        ax.text(x + w / 2, y + h + 1.9, label_top, ha="center", fontsize=11)
    return py


def fig_e02():
    fig, ax = canvas(4.4, 2.5)
    py = piston_cyl(ax, 3, 1, 15, 20, 0.78)
    fill_mols(ax, [("N2", 4), ("O2", 3), ("NO", 3)], (3.3, 1.3, 17.7, py - 0.2), seed=7, s=1.0)
    key(ax, 25, 16, [("N2", chem("N2")), ("O2", chem("O2")), ("NO", chem("NO"))], s=1.0, dy=3.0, size=12)
    ax.text(25, 20.5, "Equilibrium mixture", fontsize=11, style="italic")
    save(fig, "e02")


def _e03_curves(t):
    tau = 1.0
    e = math.exp(-t / tau)
    a, b, c = I.E03["PCl5"], I.E03["PCl3"], I.E03["Cl2"]
    return a[1] + (a[0] - a[1]) * e, b[1] + (b[0] - b[1]) * e, c[1] + (c[0] - c[1]) * e


def fig_e03(name="e04", jump=True):
    fig, ax = graph(4.4, 2.6)
    tmax = 6.0 if jump else 8.0
    ts = frange(0, tmax, 300)
    p5, p3, cl = zip(*[_e03_curves(t) for t in ts])
    ax.plot(ts, p5, color="#d9473f", lw=2)
    ax.plot(ts, p3, color="#3f63b5", lw=2)
    ax.plot(ts, cl, color="#3c9a39", lw=2)
    if jump:
        ax.plot([6, 6], [cl[-1], 0.80], color="#3c9a39", lw=2)
        ax.plot([6, 6.15], [0.80, 0.80], color="#3c9a39", lw=2)
        ax.text(6.25, 0.80, chem("Cl2") + " added", va="center", fontsize=10, color="#2d7a2b")
        ax.axvline(6, color="#888", lw=0.8, ls=":")
        ax.set_xticks([6])
        ax.set_xticklabels([r"$t_2$"])
        ax.set_xlim(0, 8)
        lx = 3.0
    else:
        for tt, lab in [(5, r"$t_1$"), (7, r"$t_2$")]:
            ax.axvline(tt, color="#888", lw=0.8, ls=":")
        ax.set_xticks([5, 7])
        ax.set_xticklabels([r"$t_1$", r"$t_2$"])
        ax.set_xlim(0, 8)
        lx = 2.6
    ax.text(lx, _e03_curves(lx)[0] + 0.04, chem("PCl5"), color="#b23a33", fontsize=11, va="bottom")
    ax.text(lx, _e03_curves(lx)[1] - 0.05, chem("PCl3"), color="#2f4f99", fontsize=11, va="top")
    ax.text(lx, _e03_curves(lx)[2] + 0.04, chem("Cl2"), color="#2d7a2b", fontsize=11, va="bottom")
    ax.set_ylim(0, 1.05)
    ax.set_yticks([0, 0.2, 0.4, 0.6, 0.8, 1.0])
    ax.set_xlabel("Time")
    ax.set_ylabel("Concentration (M)")
    save(fig, name)


# e15: N2O4 breaking apart, drawn at four times from the rate model in items.py (counts and rates from one run)
def _n2o4():
    a = 0.95 * RAD["N"]                       # half the long N-N bond
    d = 0.82 * (RAD["N"] + RAD["O"])
    out = []
    for sx in (-1, 1):
        for ang in (67, -67):
            th = math.radians(ang if sx > 0 else 180 - ang)
            out.append(("O", sx * a + d * math.cos(th), d * math.sin(th)))
    return out + [("N", -a, 0), ("N", a, 0)]


MOL["N2O4"] = _n2o4()


def _fill_varied(ax, flat, box, seed, s):
    """Molecules of different sizes, each at least the sum of their extents apart."""
    rng = random.Random(seed)
    x0, y0, x1, y1 = box
    done = []
    for f in sorted(flat, key=lambda f: -mol_extent(f, s)):
        r = mol_extent(f, s) + 0.1
        for _t in range(20000):
            p = (rng.uniform(x0 + r, x1 - r), rng.uniform(y0 + r, y1 - r))
            if all(math.hypot(p[0] - q[0], p[1] - q[1]) >= r + rq for q, rq in done):
                break
        else:
            raise RuntimeError("e15: no room")
        done.append((p, r))
        draw_mol(ax, f, p[0], p[1], rng.uniform(0, 360), s)


def fig_e15():
    fig, ax = canvas(6.0, 2.05, xlim=(0, 60), ylim=(-4.6, 15.9))
    w, gap, s = 13.6, 1.5, 0.62
    for k in range(4):
        x0 = 0.5 + k * (w + gap)
        box_of(ax, x0, 0, x0 + w, 13.0)
        flat = ["N2O4"] * I.E15["N"][k] + ["NO2"] * I.E15["D"][k]
        _fill_varied(ax, flat, (x0 + 0.25, 0.25, x0 + w - 0.25, 12.75), seed=150 + k, s=s)
        ax.text(x0 + w / 2, 13.5, f"$t_{k}$" + ("  (start)" if k == 0 else ""), ha="center", va="bottom", fontsize=11)
    for k in range(3):
        x = 0.5 + (k + 1) * (w + gap) - gap / 2
        arrow(ax, (x - 0.55, 6.5), (x + 0.55, 6.5), lw=1.2, ms=9)
    draw_mol(ax, "N2O4", 19.5, -2.6, 0, s)
    ax.text(21.6, -2.6, "= " + chem("N2O4"), va="center", fontsize=11)
    draw_mol(ax, "NO2", 33.5, -2.9, 0, s)
    ax.text(35.0, -2.6, "= " + chem("NO2"), va="center", fontsize=11)
    ax.add_patch(Circle((44.0, -2.6), RAD["N"] * s, fc=COL["N"], ec=INK, lw=0.8))
    ax.text(44.9, -2.6, "N", va="center", fontsize=10.5)
    ax.add_patch(Circle((48.0, -2.6), RAD["O"] * s, fc=COL["O"], ec=INK, lw=0.8))
    ax.text(48.9, -2.6, "O", va="center", fontsize=10.5)
    save(fig, "e15")


def fig_e15x():
    fig, ax = graph(4.4, 2.35)
    run = I.e15_run()[::50]
    kf, kr, N0 = I.E15["kf"], I.E15["kr"], I.E15["N0"]
    ts = [t for t, n in run]
    fwd = [kf * n for t, n in run]
    rev = [kr * (2 * (N0 - n)) ** 2 for t, n in run]
    ax.plot(ts, fwd, color="#b23a33", lw=2.2)
    ax.plot(ts, rev, color="#2f4f99", lw=2.2, ls="--")
    T = I.E15["t"]
    top = kf * N0 * 1.2
    for k, t in enumerate(T):
        if k:
            ax.plot([t, t], [0, top * 0.84], color="#999", lw=0.9, ls=":")
    ax.set_xticks(T)
    ax.set_xticklabels([f"$t_{k}$" for k in range(4)])
    ax.set_yticks([])
    ax.set_xlim(0, T[3] * 1.04)
    ax.set_ylim(0, top)
    ax.set_xlabel("Time")
    ax.set_ylabel("Rate")
    ax.text(0.78, 6.0, "forward: " + chem("N2O4") + " breaking apart", color="#b23a33", fontsize=10, va="bottom")
    ax.text(0.95, 1.0, "reverse: " + chem("NO2") + " joining", color="#2f4f99", fontsize=10, va="center")
    ax.text(T[2] / 2, top * 0.99, "forward > reverse", ha="center", va="top", fontsize=9.5, color="#444")
    ax.text((T[2] + T[3]) / 2, top * 0.99, "equal rates: equilibrium", ha="center", va="top", fontsize=9.5, color="#444")
    save(fig, "e15x")


def fig_e05():
    fig, ax = graph(4.2, 2.5)
    P = I.E05["P"]
    ts = frange(0, 60, 300)
    ax.plot(ts, [P * (1 - math.exp(-t / 7)) for t in ts], color="#3f63b5", lw=2)
    ax.set_xlim(0, 60)
    ax.set_ylim(0, 0.1)
    ax.set_yticks([0, 0.02, 0.04, 0.06, 0.08, 0.10])
    ax.set_yticklabels(["0", "0.02", "0.04", "0.06", "0.08", "0.10"])
    ax.grid(axis="y", color="#ddd", lw=0.7)
    ax.set_xlabel("Time (s)")
    ax.set_ylabel("Pressure (atm)")
    save(fig, "e05")


def flask_gauge(ax, x, y, title, reading, counts, seed, needle):
    flask(ax, x, y, 11, 15, neck=0.32)
    ax.plot([x, x], [y + 15, y + 17], color=GLASS, lw=2)
    gauge(ax, x, y + 18.6, 1.6, "", needle=needle)
    ax.text(x + 2.2, y + 18.6, reading, va="center", fontsize=11)
    ax.text(x, y - 0.6, title, ha="center", va="top", fontsize=11)
    if counts:
        rng = random.Random(seed)
        pts = []
        for f, nn in counts:
            for _ in range(nn):
                for _t in range(4000):
                    px, py = rng.uniform(x - 4.6, x + 4.6), rng.uniform(y + 1.0, y + 8.5)
                    half = 5.5 - (5.5 - 1.76) * (py - y) / 9.3
                    if abs(px - x) > half - 1.6:
                        continue
                    if all(math.hypot(px - q[0], py - q[1]) > 2.9 for q in pts):
                        break
                pts.append((px, py))
                draw_mol(ax, f, px, py, rng.uniform(0, 360), 0.9)


def fig_e06():
    fig, ax = canvas(4.4, 2.75, xlim=(0, 44), ylim=(-3, 24.5))
    flask_gauge(ax, 10, 0, "Start: pure " + chem("SO3"), f"{I.E06['P0']:.1f} atm", [("SO3", 4)], 4, 0.5)
    flask_gauge(ax, 31, 0, "At equilibrium", f"{I.E06['Ptot']:.1f} atm total", None, 0, 0.58)
    ax.text(31, 5.5, "?", ha="center", va="center", fontsize=22, color="#666")
    arrow(ax, (18.5, 7), (23.5, 7), lw=1.4)
    ax.text(21, 8, "1000 K", ha="center", fontsize=10)
    save(fig, "e06")


def fig_e07():
    fig, ax = canvas(4.2, 2.2)
    box_of(ax, 1, 1, 21, 20)
    fill_mols(ax, [("H2", 2), ("I2", 2), ("HI", 4)], (1.4, 1.4, 20.6, 19.6), seed=11, s=0.95)
    ax.text(24, 16.5, chem("P_{H2}") + " = 0.20 atm", fontsize=12)
    ax.text(24, 12.0, chem("P_{I2}") + " = 0.20 atm", fontsize=12)
    ax.text(24, 7.5, chem("P_{HI}") + " = ?", fontsize=12)
    for i, f in enumerate(["H2", "I2", "HI"]):
        draw_mol(ax, f, 26 + i * 6, 3.4, 0, 0.8)
        ax.text(26 + i * 6, 1.4, chem(f), ha="center", va="top", fontsize=10)
    save(fig, "e07")


def test_tube(ax, x, y, w, h, color):
    ax.add_patch(FancyBboxPatch((x - w / 2, y), w, h * 0.7, boxstyle="round,pad=0,rounding_size=%.2f" % (w / 2),
                                fc=color, ec="none", zorder=3))
    ax.plot([x - w / 2, x - w / 2], [y + w / 2, y + h], color=GLASS, lw=1.8, zorder=4)
    ax.plot([x + w / 2, x + w / 2], [y + w / 2, y + h], color=GLASS, lw=1.8, zorder=4)
    ax.add_patch(Arc((x, y + w / 2), w, w, theta1=180, theta2=360, color=GLASS, lw=1.8, zorder=4))


def fig_e08():
    fig, ax = canvas(4.4, 2.6)
    # hot bath
    beaker(ax, 10, 1, 14, 16, liquid="#dbe9f6", level=0.72)
    for k in range(6):
        ax.add_patch(Circle((5 + k * 2, 2.5 + (k % 3) * 2.5), 0.35, fc="white", ec="#9bb", lw=0.6, zorder=2))
    test_tube(ax, 10, 4, 3, 19, "#2d55c9")
    ax.text(10, -0.3, "Hot water", ha="center", va="top", fontsize=11)
    ax.text(10, 24.2, "blue", ha="center", fontsize=11, color="#2d55c9")
    # ice bath
    beaker(ax, 32, 1, 14, 16, liquid="#e8f2fa", level=0.72)
    for k in range(5):
        ax.add_patch(Rectangle((26 + k * 2.4, 2 + (k % 2) * 4.5), 1.8, 1.8, angle=15 * k, fc="#ffffff", ec="#89a",
                               lw=0.8, zorder=2))
    test_tube(ax, 32, 4, 3, 19, "#e7a0c4")
    ax.text(32, -0.3, "Ice bath", ha="center", va="top", fontsize=11)
    ax.text(32, 24.2, "pink", ha="center", fontsize=11, color="#c0588e")
    ax.set_ylim(-3, 26)
    save(fig, "e08")


def fig_e09():
    fig, ax = canvas(4.8, 2.4, xlim=(0, 48), ylim=(-2.5, 22))
    base = [("SO2", 3), ("O2", 2), ("SO3", 3)]
    box_of(ax, 1, 3, 18, 20)
    fill_mols(ax, base, (1.3, 3.3, 17.7, 19.7), seed=21, s=0.85)
    ax.text(9.5, 1.8, "At equilibrium", ha="center", va="top", fontsize=11)
    arrow(ax, (19.2, 11.5), (23.2, 11.5))
    ax.text(21.2, 12.6, "add He", ha="center", fontsize=10)
    box_of(ax, 24.5, 3, 41.5, 20)
    # the same reacting molecules, plus He atoms in the gaps
    r = max(mol_extent(f, 0.85) for f, n in base) + 0.08
    flat = [f for f, n in base for _ in range(n)]
    pts = place(len(flat), (1.3, 3.3, 17.7, 19.7), r, 21)
    rr = random.Random(22)
    for f, p in zip(flat, pts):
        draw_mol(ax, f, p[0] + 23.5, p[1], rr.uniform(0, 360), 0.85)
    he = place(5, (24.8, 3.3, 41.2, 19.7), 1.0, 5, taken=[(p[0] + 23.5, p[1]) for p in pts])
    for p in he:
        draw_mol(ax, "He", p[0], p[1], 0, 0.85)
    ax.text(33, 1.8, "Same volume and temperature", ha="center", va="top", fontsize=11)
    for i, f in enumerate(["SO2", "O2", "SO3", "He"]):
        draw_mol(ax, f, 44.0, 18.8 - i * 4.6, 0, 0.7)
        ax.text(44.0, 18.8 - i * 4.6 - 1.4, chem(f), ha="center", va="top", fontsize=9)
    save(fig, "e09")


def fig_e10():
    fig, ax = graph(3.4, 2.4)
    names = [chem("N2"), chem("H2"), chem("NH3")]
    vals = [I.E10["N2"], I.E10["H2"], I.E10["NH3"]]
    bars = ax.bar(names, vals, color=["#3f63b5", "#bbbbbb", "#7a4fa3"], ec=INK, width=0.6)
    for b, v in zip(bars, vals):
        ax.text(b.get_x() + b.get_width() / 2, v + 0.05, f"{v:.2f} M" if v < 1 else f"{v:.1f} M", ha="center", fontsize=11)
    ax.set_ylim(0, 2.5)
    ax.set_ylabel("Starting concentration (M)")
    save(fig, "e10")


def fig_e12():
    fig, ax = canvas(4.0, 2.2)
    box_of(ax, 1, 1, 21, 20)
    fill_mols(ax, [("CO", 4), ("Cl2", 4)], (1.4, 1.4, 20.6, 19.6), seed=31, s=1.0)
    ax.text(24, 18, "At the start", fontsize=11, style="italic")
    key(ax, 25, 13.5, [("CO", chem("CO") + "  1.0 mol"), ("Cl2", chem("Cl2") + "  1.0 mol"),
                       ("COCl2", chem("COCl2") + "  none")], s=0.9, dy=4.0, size=11)
    save(fig, "e12")


def fig_e13():
    fig, ax = canvas(4.0, 2.2)
    box_of(ax, 1, 1, 21, 20)
    fill_mols(ax, [("NOBr", 3), ("NO", 3), ("Br2", 3)], (1.4, 1.4, 20.6, 19.6), seed=41, s=0.95)
    ax.text(24, 18, "At the start (equal moles)", fontsize=11, style="italic")
    key(ax, 25.5, 13.5, [("NOBr", chem("NOBr") + "  0.10 mol"), ("NO", chem("NO") + "  0.10 mol"),
                         ("Br2", chem("Br2") + "  0.10 mol")], s=0.9, dy=4.0, size=11)
    save(fig, "e13")


def stacked_text(name, lines, strike, w=4.6, h=2.0, size=13, note=None):
    """lines: (x, y, text); strike: list of (line index, substring index, text) to cross out."""
    fig, ax = canvas(w, h, xlim=(0, w * 10), ylim=(0, h * 10))
    objs = []
    for x, y, t, kw in lines:
        objs.append(ax.text(x, y, t, fontsize=size, va="center", **kw))
    fig.canvas.draw()
    rend = fig.canvas.get_renderer()
    inv = ax.transData.inverted()
    for idx, (x, y, t) in strike:
        o = ax.text(x, y, t, fontsize=size, va="center", alpha=0)
        bb = o.get_window_extent(rend)
        (a, b), (c, d) = inv.transform([(bb.x0, bb.y0), (bb.x1, bb.y1)])
        ax.plot([a - 0.2, c + 0.2], [b + 0.3, d - 0.3], color="#c8312b", lw=1.8, zorder=6)
    if note:
        ax.text(*note[:2], note[2], fontsize=11, va="center", style="italic", color="#444")
    save(fig, name)


def fig_e11x():
    s = 13
    lines = [
        (1, 16, chem("AgCl(s)") + r"$\ \rightleftharpoons\ $" + chem("Ag^{+}(aq) + Cl^{-}(aq)"), {}),
        (47, 16, r"$K_{sp}$", {}),
        (1, 10.5, chem("Ag^{+}(aq) + 2 NH3(aq)") + r"$\ \rightleftharpoons\ $" + chem("Ag(NH3)2^{+}(aq)"), {}),
        (47, 10.5, r"$1/K_1$", {}),
        (1, 3.5, chem("AgCl(s) + 2 NH3(aq)") + r"$\ \rightleftharpoons\ $" + chem("Ag(NH3)2^{+}(aq) + Cl^{-}(aq)"), {}),
        (47, 3.5, r"$K = K_{sp}/K_1$", {"color": "#1e6b2e"}),
    ]
    fig, ax = canvas(5.8, 2.1, xlim=(0, 58), ylim=(0, 21))
    for x, y, t, kw in lines:
        ax.text(x, y, t, fontsize=s, va="center", **kw)
    ax.plot([1, 57], [7.2, 7.2], color=INK, lw=1.0)
    ax.text(47, 13.6, "reversed", fontsize=10, style="italic", color="#555")
    fig.canvas.draw()
    rend = fig.canvas.get_renderer()
    inv = ax.transData.inverted()
    # cross out Ag+ on both lines: measure the text up to and including Ag+
    for (x, y, before, part) in [(1, 16, chem("AgCl(s)") + r"$\ \rightleftharpoons\ $", chem("Ag^{+}(aq)")),
                                 (1, 10.5, "", chem("Ag^{+}(aq)"))]:
        t0 = ax.text(x, y, before, fontsize=s, va="center", alpha=0)
        b0 = t0.get_window_extent(rend)
        t1 = ax.text(x, y, part, fontsize=s, va="center", alpha=0)
        b1 = t1.get_window_extent(rend)
        x0 = inv.transform((b0.x1 if before else b0.x0, 0))[0]
        w1 = inv.transform((b1.x1, 0))[0] - inv.transform((b1.x0, 0))[0]
        ax.plot([x0, x0 + w1], [y - 1.0, y + 1.0], color="#c8312b", lw=1.8, zorder=6)
    save(fig, "e11x")


# ---------------------------------------------------------------- acids and bases

def fig_a01():
    fig, ax = canvas(4.4, 2.3, xlim=(0, 44), ylim=(-3.5, 20))
    beaker(ax, 6, 5, 8, 9, liquid="#e9f1fb", level=0.7)
    ax.text(6, 4.2, "50 mL 1 M", ha="center", va="top", fontsize=10)
    ax.text(6, 2.4, chem("NaHC2O4"), ha="center", va="top", fontsize=11)
    beaker(ax, 18, 5, 8, 9, liquid="#e9f1fb", level=0.7)
    ax.text(18, 4.2, "50 mL 1 M", ha="center", va="top", fontsize=10)
    ax.text(18, 2.4, chem("Na2C2O4"), ha="center", va="top", fontsize=11)
    arrow(ax, (23.5, 9.5), (28.5, 9.5))
    ax.text(26, 10.7, "mix", ha="center", fontsize=10)
    beaker(ax, 36, 3, 11, 13, liquid="#e9f1fb", level=0.75)
    ax.text(36, 2.2, "100 mL mixture", ha="center", va="top", fontsize=10)
    ax.text(36, 9.0, "?", ha="center", va="center", fontsize=20, color="#666")
    save(fig, "a01")


def fig_a02x():
    fig, ax = canvas(4.6, 1.6, xlim=(-1, 15.5), ylim=(-2.6, 3.2))
    ax.add_patch(Rectangle((0, 0), 14, 0.6, fc="#eeeeee", ec=INK, lw=1.0))
    for k in range(15):
        ax.plot([k, k], [0, -0.3], color=INK, lw=0.8)
        ax.text(k, -0.45, str(k), ha="center", va="top", fontsize=9)
    ax.text(7, -1.6, "pH", ha="center", va="top", fontsize=10)
    for pk, lab, col in [(I.A02["pKaHNO2"], chem("HNO2 / NO2^{-}"), "#c0582e"), (I.A02["pKaNH4"], chem("NH4^{+} / NH3"), "#3f63b5")]:
        ax.add_patch(Rectangle((pk - 1, 0), 2, 0.6, fc=col, alpha=0.35, ec="none"))
        ax.plot([pk, pk], [0, 1.2], color=col, lw=2)
        ax.text(pk, 1.35, lab + f"\npK$_a$ = {pk:.2f}" if pk > 5 else lab + f"\npK$_a$ = {pk:.1f}",
                ha="center", va="bottom", fontsize=10, color=col)
    save(fig, "a02x")


def fig_titration(name, xs, ys, xlabel, points=None, xmax=50, size=(4.2, 2.6)):
    fig, ax = graph(*size)
    ax.plot(xs, ys, color="#3f63b5", lw=2)
    ax.set_xlim(0, xmax)
    ax.set_ylim(0, 14)
    ax.set_yticks(range(0, 15, 2))
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel(xlabel)
    ax.set_ylabel("pH")
    for lab, (px, py) in (points or {}).items():
        ax.plot([px], [py], "o", color="#c8312b", ms=5, zorder=5)
        ax.text(px + 0.9, py + 0.35, lab, fontsize=12, fontweight="bold", color="#8a1f1a", zorder=6)
    save(fig, name)


def fig_a03():
    d = I.A03
    Ka = 10 ** -d["pKa"]
    xs = frange(0, 50, 501)
    ys = [ph_weak_acid(d["Ca"], d["Va"], d["Cb"], v, Ka) for v in xs]
    fig_titration("a03", xs, ys, "Volume of NaOH added (mL)")


def fig_a04():
    d = I.A04
    Kb = 10 ** -d["pKb"]
    xs = frange(0, 50, 501)
    ys = [ph_weak_base(d["Cb"], d["Vb"], d["Ca"], v, Kb) for v in xs]
    fig_titration("a04", xs, ys, "Volume of HCl added (mL)")


def fig_a05():
    d = I.A05
    xs = frange(0, 50, 1001)
    ys = [ph_strong(d["Ca"], d["Va"], d["Cb"], v) for v in xs]
    pts = {"P": 0.0, "Q": 15.0, "R": d["Veq"], "S": d["VS"]}
    fig_titration("a05", xs, ys, "Volume of KOH added (mL)",
                  points={k: (v, ph_strong(d["Ca"], d["Va"], d["Cb"], v)) for k, v in pts.items()})


def fig_a07x():
    fig, ax = canvas(4.6, 1.7, xlim=(0, 46), ylim=(0, 17))
    s = 14
    ax.text(1, 9, chem("HA + B^{-}"), fontsize=s, va="center")
    ax.text(31, 9, chem("HB + A^{-}"), fontsize=s, va="center")
    arrow(ax, (14, 10.3), (19, 10.3), ms=12, lw=1.2)
    arrow(ax, (29, 7.7), (13, 7.7), ms=16, lw=2.6, color="#1e6b2e")
    ax.text(21, 5.4, "favoured, since K < 1", ha="center", va="top", fontsize=11, color="#1e6b2e")
    ax.text(5, 14.6, "weaker acid", ha="center", fontsize=10, color="#555")
    ax.text(35, 14.6, "stronger acid", ha="center", fontsize=10, color="#1e6b2e")
    ax.plot([3.4, 3.4], [11.0, 13.6], color="#888", lw=0.8)
    ax.plot([33.4, 33.4], [11.0, 13.6], color="#1e6b2e", lw=0.8)
    save(fig, "a07x")


def fig_a08():
    fig, ax = canvas(4.4, 2.6, xlim=(0, 44), ylim=(0, 26))
    beaker(ax, 17, 1, 28, 16, liquid="#eef5fc", level=0.85, lw=2.2)
    rng = random.Random(5)
    items = [("HF", "#ffffff")] * 4 + [("F⁻", "#dff0d0")] * 4 + [("Na⁺", "#f3f3f3")] * 4
    pts = place(len(items), (3.6, 1.6, 30.4, 14.0), 1.75, 8)
    for (lab, fc), p in zip(items, pts):
        if lab == "HF":
            draw_mol(ax, "HF", p[0], p[1], rng.uniform(0, 360), 1.0)
        else:
            ion(ax, p[0], p[1], 1.45, chem("F^{-}") if lab == "F⁻" else chem("Na^{+}"), fc=fc, size=11)
    # the drop of NaOH
    ax.add_patch(Ellipse((17, 21.5), 9.0, 5.6, fc="#fff3d6", ec="#b08a2e", lw=1.2, zorder=2))
    ion(ax, 15.2, 21.5, 1.45, chem("OH^{-}"), fc="#ffe2a8", size=11)
    ion(ax, 18.8, 21.5, 1.45, chem("Na^{+}"), fc="#f3f3f3", size=11)
    arrow(ax, (17, 18.6), (17, 16.6), lw=1.4, ms=12)
    ax.text(22.5, 23.4, "a drop of NaOH(aq)", fontsize=10.5)
    key(ax, 35.5, 12, [("HF", chem("HF"))], s=1.0, size=11)
    ax.text(35.5, 8.5, "Buffer of", fontsize=10)
    ax.text(35.5, 6.8, chem("HF") + " and " + chem("NaF"), fontsize=10)
    save(fig, "a08")


# ---------------------------------------------------------------- kinetics

def fig_k01():
    fig, ax = graph(4.2, 2.5)
    ts = frange(0, 5, 300)
    ax.plot(ts, [60 * (1 - math.exp(-t / 1.15)) for t in ts], color="#3f63b5", lw=2)
    ax.plot(ts, [60 * (1 - math.exp(-t / 0.35)) for t in ts], color="#c0582e", lw=2)
    ax.text(1.9, 40, "Trial 1", color="#2f4f99", fontsize=11)
    ax.text(0.55, 56, "Trial 2", color="#9c4321", fontsize=11, ha="right")
    ax.set_xlim(0, 5)
    ax.set_ylim(0, 70)
    ax.set_yticks(range(0, 71, 10))
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel("Time (min)")
    ax.set_ylabel(r"Volume of H$_2$ (mL)")
    save(fig, "k01")


def fig_k02():
    fig, ax = canvas(4.7, 2.3, xlim=(0, 47), ylim=(-3, 20))
    for x0, title, n in [(1, "Before", (4, 2)), (24, "After", (2, 6))]:
        box_of(ax, x0, 2, x0 + 16, 18)
        fill_mols(ax, [("NO", n[0]), ("H2", n[1])], (x0 + 0.4, 2.4, x0 + 15.6, 17.6), seed=50 + x0, s=1.0)
        ax.text(x0 + 8, 1.2, title, ha="center", va="top", fontsize=11)
    ax.text(8.9, -1.6, "[NO] halved,  [H" + "$_2$" + "] tripled", fontsize=10, color="#555")
    arrow(ax, (18.2, 10), (22.8, 10))
    for i, f in enumerate(["NO", "H2"]):
        draw_mol(ax, f, 43.6, 15 - i * 5.0, 0, 0.9)
        ax.text(43.6, 15 - i * 5.0 - 1.5, chem(f), ha="center", va="top", fontsize=10)
    save(fig, "k02")


def no2(ax, x, y, s=1.0, ang=0):
    draw_mol(ax, "NO2", x, y, ang, s)


def fig_k03_key():
    fig, ax = canvas(3.6, 1.2, xlim=(0, 36), ylim=(0, 12))
    no2(ax, 5, 5.8)
    ax.text(5, 0.8, chem("NO2"), ha="center", fontsize=11)
    draw_mol(ax, "CO", 15, 6, 0, 1.0)
    ax.text(15, 0.8, chem("CO"), ha="center", fontsize=11)
    for i, (e, lab) in enumerate([("N", "N"), ("O", "O"), ("C", "C")]):
        ax.add_patch(Circle((24, 9.6 - i * 3.6), RAD[e], fc=COL[e], ec=INK, lw=0.8))
        ax.text(25.6, 9.6 - i * 3.6, lab, va="center", fontsize=11)
    save(fig, "k03")


def fig_k03(name, co_first, target):
    """CO moving toward NO2: co_first 'C' or 'O' leads; target 'O' (an O of NO2) or 'N'."""
    fig, ax = canvas(2.6, 1.4, xlim=(0, 26), ylim=(0, 14))
    s = 1.35
    if target == "O":
        # NO2 with one O pointing right
        no2(ax, 6, 7.0, s, ang=-90 + 67)
        tx, ty = 6 + 0.82 * (RAD["N"] + RAD["O"]) * s * math.cos(math.radians(0)), 7.0
    else:
        no2(ax, 6, 7.0, s, ang=-90)        # O atoms point left, N faces right
        tx, ty = 6 + RAD["N"] * s, 7.0
    # CO to the right, the leading atom nearest NO2
    d = 0.78 * (RAD["C"] + RAD["O"]) * s
    cx = tx + 5.6
    lead, tail = (("C", "O") if co_first == "C" else ("O", "C"))
    ax.add_patch(Circle((cx + d, ty), RAD[tail] * s, fc=COL[tail], ec=INK, lw=0.8, zorder=3))
    ax.add_patch(Circle((cx, ty), RAD[lead] * s, fc=COL[lead], ec=INK, lw=0.8, zorder=4))
    arrow(ax, (cx - 0.6, ty - 3.4), (tx + 1.0, ty - 3.4), lw=1.4, ms=11)
    save(fig, name)


def fig_profile(name, pts, labels=None, size=(2.4, 1.6), dh_note=None, ylim=None, show_axes_labels=True, axis_size=9):
    fig = plt.figure(figsize=size)
    ax = fig.add_axes([0.10, 0.15, 0.88, 0.82] if size[0] / size[1] > 1.8 else [0.13, 0.13, 0.84, 0.83])
    xs, ys = smooth_profile(pts)
    ax.plot(xs, ys, color="#3f63b5", lw=2)
    ax.set_xticks([])
    ax.set_yticks([])
    for sp in ["top", "right"]:
        ax.spines[sp].set_visible(False)
    if show_axes_labels:
        ax.set_xlabel("Reaction progress", fontsize=axis_size, labelpad=2)
        ax.set_ylabel("Energy", fontsize=axis_size, labelpad=2)
    ax.set_xlim(0, pts[-1][0])
    if ylim:
        ax.set_ylim(*ylim)
    if labels:
        for (x, y, t, kw) in labels:
            ax.text(x, y, t, **kw)
    if dh_note:
        dh_note(ax)
    save(fig, name)


def fig_k05():
    R = 50
    fig_profile("k05a", [(0, R), (2, 64), (3, 56), (4.6, 84), (6.4, 30), (7, 30)], ylim=(20, 92), size=(3.0, 1.5), axis_size=10.5)
    fig_profile("k05b", [(0, R), (1.6, 84), (3, 56), (4.4, 66), (6.4, 30), (7, 30)], ylim=(20, 92), size=(3.0, 1.5), axis_size=10.5)
    fig_profile("k05c", [(0, R), (3.2, 84), (6.4, 30), (7, 30)], ylim=(20, 92), size=(3.0, 1.5), axis_size=10.5)
    fig_profile("k05d", [(0, 30), (2, 46), (3, 40), (4.6, 84), (6.4, R + 12), (7, R + 12)], ylim=(20, 92), size=(3.0, 1.5), axis_size=10.5)


def fig_k04x():
    fig_profile("k04x", [(0, 40), (2, 86), (3.2, 52), (4.6, 62), (6.2, 30), (7, 30)], size=(3.4, 2.0), ylim=(20, 95),
                labels=[(1.3, 88, "step 1 (slow)", dict(fontsize=10, color="#9c4321")),
                        (4.0, 64, "step 2 (fast)", dict(fontsize=10, color="#555")),
                        (0.05, 36, chem("2 NO2Cl"), dict(fontsize=9, va="top")),
                        (5.2, 27, chem("2 NO2 + Cl2"), dict(fontsize=9, va="top"))])


def fig_k06():
    fig, ax = canvas(3.2, 2.6, xlim=(0, 32), ylim=(-2, 24))
    flask(ax, 12, 1, 14, 15, liquid="#eef5fc", level=0.38, neck=0.3)
    rng = random.Random(9)
    for k in range(7):
        x = 7.0 + k * 1.6 + rng.uniform(-0.3, 0.3)
        ax.add_patch(Polygon([(x, 1.2), (x + 1.3, 1.2), (x + 1.1, 2.4 + rng.uniform(0, 0.5)), (x + 0.2, 2.2)],
                             closed=True, fc="#e9e4da", ec="#7a7366", lw=0.8, zorder=3))
    for k in range(5):
        ax.add_patch(Circle((8.5 + k * 1.6, 3.6 + (k % 2) * 1.3), 0.28, fc="white", ec="#8aa", lw=0.6, zorder=3))
    ax.add_patch(Ellipse((12, 20.2), 5.6, 6.0, fc="#f2c94c", ec="#a8861b", lw=1.2, zorder=2))
    ax.add_patch(Rectangle((10.1, 15.6), 3.8, 1.8, fc="#f2c94c", ec="#a8861b", lw=1.0, zorder=3))
    ax.text(19.5, 21, "balloon collects " + chem("CO2"), fontsize=10)
    ax.text(19.5, 6.5, "100 mL 1.0 M HCl", fontsize=10)
    ax.text(19.5, 4.5, "20 °C", fontsize=10)
    ax.text(19.5, 1.5, "5.0 g marble chips", fontsize=10)
    ax.plot([18.7, 13.5], [1.9, 1.9], color="#888", lw=0.7)
    save(fig, "k06")


def fig_k08x():
    fig, ax = canvas(4.9, 1.9, xlim=(0, 49), ylim=(0, 19))
    R = chem("(CH3)3CBr")
    k = r"$k$"
    rows = [
        (16.0, "From the data:", "rate = " + k + "[" + R + "]", "", "#1e6b2e"),
        (10.0, "Mechanism 1, one step:", "rate = " + k + "[" + R + "][" + chem("OH^{-}") + "]", "does not fit", "#b23a33"),
        (4.0, "Mechanism 2, slow step:", "rate = " + k + "[" + R + "]", "fits", "#1e6b2e"),
    ]
    for y, lab, law, verdict, col in rows:
        ax.text(1, y, lab, fontsize=11, va="center")
        ax.text(19, y, law, fontsize=11.5, va="center")
        if verdict:
            ax.text(40, y, verdict, fontsize=11, va="center", color=col, weight="bold")
    ax.plot([1, 47], [13.0, 13.0], color="#bbb", lw=0.8)
    save(fig, "k08x")


# ---------------------------------------------------------------- gases

def fig_g01():
    fig, ax = canvas(4.2, 2.6, xlim=(0, 42), ylim=(-4, 22))
    py = piston_cyl(ax, 3, 0, 11, 16, 0.55)
    fill_mols(ax, [("He", 7)], (3.3, 0.3, 13.7, py - 0.2), seed=3, s=1.0)
    ax.text(8.5, -0.8, "300 K, 1.0 atm", ha="center", va="top", fontsize=11)
    arrow(ax, (16.5, 8), (22.5, 8))
    ax.text(19.5, 9.2, "heat and", ha="center", fontsize=10)
    ax.text(19.5, 5.4, "push", ha="center", fontsize=10)
    py2 = piston_cyl(ax, 25, 0, 11, 16, 0.55)
    ax.add_patch(Rectangle((25.15, 0.15), 10.7, py2 - 0.2, fc="#f7f7f7", ec="none", zorder=1))
    ax.text(30.5, py2 / 2, "V = ?", ha="center", va="center", fontsize=14, color="#555")
    ax.text(30.5, -0.8, "600 K, 3.0 atm", ha="center", va="top", fontsize=11)
    save(fig, "g01")


def fig_g07():
    fig, ax = canvas(4.4, 2.75, xlim=(0, 44), ylim=(-4.5, 23))
    cu = "#b87333"
    # before: the hot block above the cup
    foam_cup(ax, 10, 0, 9, 11, 0.6, "50.0 g water, 23.0 °C")
    ax.add_patch(Rectangle((5.6, 15.0), 3.6, 2.6, fc=cu, ec=INK, lw=1.0, zorder=5))
    ax.text(0.4, 20.0, "copper, 100.0 g, 95.0 °C", fontsize=10, va="center")
    arrow(ax, (7.4, 14.6), (7.4, 12.6), lw=1.2, ms=10)
    ax.text(10, 22.8, "Before", ha="center", va="top", fontsize=11)
    arrow(ax, (20.5, 6), (25.0, 6))
    # after: the block in the water
    foam_cup(ax, 33, 0, 9, 11, 0.6, "copper and water")
    ax.add_patch(Rectangle((33.6, 0.8), 3.0, 2.2, fc=cu, ec=INK, lw=1.0, zorder=3.5))
    ax.text(33, -2.4, "both at 34.2 °C", ha="center", va="top", fontsize=10.5)
    ax.text(36.0, 13.6, "34.2 °C", fontsize=10.5, va="center")
    ax.text(33, 22.8, "After", ha="center", va="top", fontsize=11)
    save(fig, "g07")


def fig_g03():
    fig, ax = canvas(4.2, 2.6, xlim=(0, 42), ylim=(0, 26))
    ax.add_patch(Rectangle((0, 0), 42, 2, fc="#cfe3c2", ec="none"))
    ax.add_patch(Ellipse((8, 7), 4.4, 5.2, fc="#f4f4f4", ec=INK, lw=1.2))
    ax.plot([8, 8], [4.4, 2], color=INK, lw=0.8)
    ax.text(12, 8.2, "1.00 atm", fontsize=11)
    ax.text(12, 6.0, "300. K", fontsize=11)
    ax.add_patch(Ellipse((28, 18), 10, 11, fc="#f4f4f4", ec=INK, lw=1.2, ls="--"))
    ax.text(28, 18, "V = ?", ha="center", va="center", fontsize=13, color="#555")
    ax.plot([28, 28], [12.5, 10], color=INK, lw=0.8)
    ax.text(34.2, 21, "0.250 atm", fontsize=11)
    ax.text(34.2, 18.8, "240. K", fontsize=11)
    arrow(ax, (11, 11.5), (20, 16.5), ls="--")
    save(fig, "g03")


def fig_g04():
    fig, ax = canvas(4.4, 2.3, xlim=(0, 44), ylim=(-3.5, 20))
    for x0, f, M, seed in [(1, "CH4", "16.0", 1), (23, "SO2", "64.1", 2)]:
        box_of(ax, x0, 2, x0 + 18, 18)
        ax.add_patch(Rectangle((x0 + 18 - 0.4, 9.4), 0.8, 1.2, fc="white", ec="white", zorder=2))
        fill_mols(ax, [(f, 5)], (x0 + 0.4, 2.4, x0 + 17.2, 17.6), seed=seed, s=1.0)
        ax.text(x0 + 9, 1.2, chem(f) + f"  ({M} g/mol)", ha="center", va="top", fontsize=11)
        ax.text(x0 + 18.4, 12, "pinhole", fontsize=9, color="#555", rotation=90, va="bottom")
    save(fig, "g04")


def fig_g05():
    fig, ax = graph(4.2, 2.5)
    R, T = 8.314, 300.0
    vs = frange(0, 3500, 600)

    def f(M, v):
        m = M / 1000
        a = m / (2 * R * T)
        return 4 * math.pi * (a / math.pi) ** 1.5 * v * v * math.exp(-a * v * v)
    he = [f(4.00, v) for v in vs]
    ar = [f(39.9, v) for v in vs]
    ax.plot(vs, ar, color="#3f63b5", lw=2)
    ax.plot(vs, he, color="#c0582e", lw=2)
    ax.text(560, max(ar) * 1.0, "Y", fontsize=13, fontweight="bold", color="#2f4f99")
    ax.text(1650, max(he) * 1.08, "X", fontsize=13, fontweight="bold", color="#9c4321")
    ax.set_xlim(0, 3500)
    ax.set_ylim(0, max(ar) * 1.15)
    ax.set_yticks([])
    ax.set_xticks([0, 1000, 2000, 3000])
    ax.set_xlabel("Speed (m/s)")
    ax.set_ylabel("Fraction of atoms")
    save(fig, "g05")


def fig_g06():
    fig, ax = canvas(3.4, 2.4, xlim=(0, 34), ylim=(-3, 21))
    box_of(ax, 1, 1, 21, 17)
    fill_mols(ax, [("NH3", 6)], (1.4, 1.4, 20.6, 16.6), seed=61, s=1.0)
    ax.plot([21, 24], [14, 14], color=GLASS, lw=2)
    gauge(ax, 26.2, 14, 2.0, "", needle=0.4)
    ax.text(26.2, 10.8, r"$P_1$", ha="center", va="top", fontsize=13)
    ax.text(11, 0.2, "800 K, only " + chem("NH3"), ha="center", va="top", fontsize=11)
    key(ax, 25, 4.5, [("NH3", chem("NH3"))], s=0.9, size=11)
    save(fig, "g06")


# ---------------------------------------------------------------- thermo

def foam_cup(ax, x, y, w, h, level, label, tfrac=0.45):
    ax.add_patch(Polygon([(x - w * 0.42, y), (x + w * 0.42, y), (x + w / 2, y + h), (x - w / 2, y + h)], closed=True,
                         fc="#fbfbf7", ec="#8a8a80", lw=1.6, zorder=2))
    lv = y + h * level
    wl = w * 0.42 + (w / 2 - w * 0.42) * level
    ax.add_patch(Polygon([(x - w * 0.42 + 0.3, y + 0.3), (x + w * 0.42 - 0.3, y + 0.3), (x + wl - 0.3, lv), (x - wl + 0.3, lv)],
                         closed=True, fc="#e3effb", ec="none", zorder=3))
    ax.add_patch(Rectangle((x - w / 2 - 0.6, y + h), w + 1.2, 0.9, fc="#d8d8cf", ec="#8a8a80", lw=1.0, zorder=4))
    thermometer(ax, x + w * 0.15, y + 1.2, h + 4, tfrac)
    ax.text(x, y - 0.6, label, ha="center", va="top", fontsize=10.5)


def fig_t01():
    fig, ax = canvas(4.0, 2.4, xlim=(0, 40), ylim=(-4.5, 20))
    foam_cup(ax, 10, 0, 8, 10, 0.5, "Trial 1: 100 mL total")
    foam_cup(ax, 30, 0, 11, 13, 0.75, "Trial 2: 200 mL total")
    save(fig, "t01")


def crucible(ax, x, y, w, h, label1, label2):
    ax.add_patch(Polygon([(x - w * 0.35, y), (x + w * 0.35, y), (x + w / 2, y + h), (x - w / 2, y + h)], closed=True,
                         fc="#f1efe9", ec="#6d665a", lw=1.6, zorder=2))
    rng = random.Random(int(x))
    for k in range(18):
        px = x + rng.uniform(-w * 0.33, w * 0.33)
        py = y + rng.uniform(0.6, h * 0.55)
        ax.add_patch(Circle((px, py), 0.32, fc="#b8b8b8" if k % 3 == 0 else "#8b3a2b", ec="none", zorder=3))
    ax.text(x, y - 0.7, label1, ha="center", va="top", fontsize=10.5)
    ax.text(x, y - 2.6, label2, ha="center", va="top", fontsize=10.5)


def fig_t02():
    fig, ax = canvas(4.0, 1.9, xlim=(0, 40), ylim=(-6.5, 12.5))
    crucible(ax, 10, 1, 11, 8, "Trial 1: 2.7 g Al", "16.0 g " + chem("Fe2O3"))
    crucible(ax, 30, 1, 11, 8, "Trial 2: 2.7 g Al", "32.0 g " + chem("Fe2O3"))
    save(fig, "t02")


def fig_t02x():
    fig, ax = graph(4.2, 2.2)
    labs = ["Al\n(both)", chem("Fe2O3") + "\nneeded", chem("Fe2O3") + "\ntrial 1", chem("Fe2O3") + "\ntrial 2"]
    vals = [I.T02["nAl"], I.T02["nAl"] / 2, I.T02["nFe"], 2 * I.T02["nFe"]]
    bars = ax.bar(range(4), vals, color=["#9aa7b4", "#e3c2b8", "#8b3a2b", "#8b3a2b"], ec=INK, width=0.6)
    for b, v in zip(bars, vals):
        ax.text(b.get_x() + b.get_width() / 2, v + 0.006, ("%.3f" % v if v < 0.1 else "%.2f" % v) + " mol", ha="center", fontsize=9.5)
    ax.set_xticks(range(4))
    ax.set_xticklabels(labs, fontsize=9.5)
    ax.set_ylim(0, 0.24)
    ax.set_yticks([0, 0.05, 0.10, 0.15, 0.20])
    ax.set_ylabel("Moles")
    save(fig, "t02x")


def fig_t03x():
    fig, ax = graph(3.8, 2.3)
    vals = [I.T03["dH"], I.T03["TdS"], I.T03["dG"]]
    labs = [r"$\Delta H°$", r"$T\Delta S°$", r"$\Delta G°$"]
    bars = ax.bar(range(3), vals, color=["#c0582e", "#3f63b5", "#7a4fa3"], ec=INK, width=0.55)
    for b, v in zip(bars, vals):
        ax.text(b.get_x() + b.get_width() / 2, v + 4, f"+{v:.0f} kJ", ha="center", fontsize=10)
    ax.axhline(0, color=INK, lw=1)
    ax.set_xticks(range(3))
    ax.set_xticklabels(labs, fontsize=12)
    ax.set_ylim(0, 210)
    ax.set_ylabel("kJ/mol$_{rxn}$ at 298 K")
    ax.text(1.6, 175, r"$\Delta G° = \Delta H° - T\Delta S°$", fontsize=10, color="#444")
    save(fig, "t03x")


def fig_t04(name, dh, label_val):
    """Enthalpy profile N2O4 -> 2 NO2 with the gap drawn and labelled."""
    R = 60.0
    P = R + dh * 0.25
    top = max(R, P) + 22
    pts = [(0, R), (1.0, R), (2.8, top), (4.6, P), (6.6, P)]

    def note(ax):
        ax.plot([0, 7.4], [R, R], color="#888", lw=0.8, ls="--")
        ax.annotate("", xy=(7.0, P), xytext=(7.0, R), arrowprops=dict(arrowstyle="<->", lw=1.1, color=INK,
                                                                      shrinkA=0, shrinkB=0, mutation_scale=7))
        ax.text(7.25, (R + P) / 2, f"{label_val} kJ", ha="left", va="center", fontsize=11)
        ax.set_xlim(0, 9.4)
    fig_profile(name, pts, size=(3.0, 1.5), ylim=(0, 132), dh_note=note, axis_size=10.5,
                labels=[(0.08, R + 3, chem("N2O4"), dict(fontsize=11)),
                        (4.9, P + 3, chem("2 NO2"), dict(fontsize=11, va="bottom"))])


def fig_t05():
    fig, ax = graph(4.2, 2.6)
    seg = [(130, 100, 2.0 * 30), (100, 100, 2260), (100, 0, 418), (0, 0, 334), (0, -20, 42)]
    t = 0
    xs, ys = [], []
    for a, b, q in seg:
        xs += [t, t + q]
        ys += [a, b]
        t += q
    scale = 12 / t
    xs = [x * scale for x in xs]
    ax.plot(xs, ys, color="#3f63b5", lw=2)
    xstart = (60 + 2260 + 418) * scale
    ax.text(xstart + 334 * scale / 2, 6, "X", ha="center", fontsize=13, fontweight="bold", color="#8a1f1a")
    # the state on each sloping part (the teacher asked for more scaffolding on this question)
    lab = dict(fontsize=9.5, color="#333333", arrowprops=dict(arrowstyle="-", color="#777777", lw=0.8))
    ax.annotate("steam (gas)", xy=(30 * scale, 115), xytext=(1.0, 126), va="center", **lab)
    ax.annotate("liquid water", xy=((60 + 2260 + 209) * scale, 50), xytext=(5.6, 50), va="center", ha="right", **lab)
    ax.annotate("ice (solid)", xy=((60 + 2260 + 418 + 334 + 21) * scale, -10), xytext=(8.4, -14), va="center", ha="right", **lab)
    ax.set_xlim(0, 12.5)
    ax.set_xticks(range(0, 13, 2))
    ax.set_ylim(-30, 140)
    ax.set_yticks([-20, 0, 20, 40, 60, 80, 100, 120])
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel("Time (min), heat removed at a steady rate")
    ax.set_ylabel("Temperature (°C)")
    save(fig, "t05")


def water(ax, x, y, ang, s=1.0, z=3):
    draw_mol(ax, "H2O", x, y, ang, s, z)


def fig_t05x():
    fig, ax = canvas(4.9, 2.0, xlim=(-1.5, 47.5), ylim=(-3.4, 16.6))
    box_of(ax, 0.5, 0.5, 16.5, 14.0)
    rng = random.Random(11)
    for p in place(11, (0.9, 0.9, 16.1, 13.6), 1.75, 2):
        water(ax, p[0], p[1], rng.uniform(0, 360), s=1.3)
    ax.text(8.5, -0.2, "liquid water: molecules slide", ha="center", va="top", fontsize=9.5)
    ax.text(8.5, -1.7, "past each other, many arrangements", ha="center", va="top", fontsize=9.5)
    arrow(ax, (18.0, 7.2), (27.0, 7.2), lw=1.8)
    ax.text(22.5, 9.4, "freezing at 0 °C", ha="center", fontsize=10)
    ax.text(22.5, 5.6, "heat released", ha="center", va="top", fontsize=10, color="#8a1f1a")
    ax.text(22.5, 3.6, r"$\Delta H < 0$", ha="center", va="top", fontsize=10.5, color="#8a1f1a")
    box_of(ax, 28.5, 0.5, 45.5, 14.0)
    for r in range(4):
        for c in range(5):
            x = 30.6 + c * 3.45 + (1.7 if r % 2 else 0)
            if x > 44.0:
                continue
            water(ax, x, 2.4 + r * 3.1, 90 if (r + c) % 2 else 270, s=1.3)
    ax.text(37.0, -0.2, "ice: molecules locked in a crystal,", ha="center", va="top", fontsize=9.5)
    ax.text(37.0, -1.7, r"fewer arrangements ($\Delta S < 0$)", ha="center", va="top", fontsize=9.5)
    save(fig, "t05x")


def fig_t06():
    fig, ax = canvas(3.0, 2.4, xlim=(0, 30), ylim=(-3, 21))
    beaker(ax, 10, 1, 13, 12, liquid="#e3effb", level=0.75)
    rng = random.Random(4)
    for k in range(10):
        ax.add_patch(Rectangle((5 + rng.uniform(0, 9), 1.3 + rng.uniform(0, 1.2)), 0.8, 0.8, angle=rng.uniform(0, 90),
                               fc="white", ec="#888", lw=0.6, zorder=3))
    thermometer(ax, 13, 2.5, 15, 0.38)
    ax.text(14.2, 18.4, "25 °C → 10 °C", fontsize=10.5)
    ax.text(10, -0.5, chem("NH4NO3") + " dissolving", ha="center", va="top", fontsize=10.5)
    save(fig, "t06")


# ---------------------------------------------------------------- stoichiometry

def fig_s01():
    fig, ax = canvas(4.4, 2.35, xlim=(0, 44), ylim=(-3, 20.5))
    for x0, (npos, nneg), title, seed in [(1, I.S01["v1"], "Vessel 1", 3), (17, I.S01["v2"], "Vessel 2", 8)]:
        box_of(ax, x0, 2, x0 + 14, 18)
        pts = place(npos + nneg, (x0 + 0.4, 2.4, x0 + 13.6, 17.6), 1.5, seed)
        for k, p in enumerate(pts):
            if k < npos:
                ax.add_patch(Circle(p, 0.75, fc=INK, ec=INK, zorder=3))
            else:
                ax.add_patch(Circle(p, 0.75, fc="white", ec=INK, lw=1.4, zorder=3))
        ax.text(x0 + 7, 1.2, title, ha="center", va="top", fontsize=11)
    ax.add_patch(Circle((33.8, 15), 0.75, fc=INK, ec=INK))
    ax.text(35.0, 15, "positive ion", va="center", fontsize=10)
    ax.add_patch(Circle((33.8, 11.6), 0.75, fc="white", ec=INK, lw=1.4))
    ax.text(35.0, 11.6, "negative ion", va="center", fontsize=10)
    ax.text(33.0, 7.6, "Water is", fontsize=9.5, color="#555")
    ax.text(33.0, 6.0, "not shown.", fontsize=9.5, color="#555")
    save(fig, "s01")


def nh3_box(name, counts, seed, size=(3.0, 1.5), title=None, keyed=False, s=1.35):
    w, h = size
    fig, ax = canvas(w, h, xlim=(0, w * 10), ylim=(0, h * 10))
    box_of(ax, 0.5, 0.5, w * 10 - (7.5 if keyed else 0.5), h * 10 - 0.5)
    fill_mols(ax, counts, (0.9, 0.9, w * 10 - (7.9 if keyed else 0.9), h * 10 - 0.9), seed=seed, s=s)
    if keyed:
        key(ax, w * 10 - 6.0, h * 10 - 3.0, [("N2", chem("N2")), ("H2", chem("H2")), ("NH3", chem("NH3"))], s=0.75, dy=4.2)
    save(fig, name)


def fig_s02():
    nh3_box("s02", [("N2", I.S02["N2"]), ("H2", I.S02["H2"])], 71, size=(3.4, 1.8), keyed=True)
    nh3_box("s02a", [("NH3", I.S02["NH3"]), ("N2", int(I.S02["N2left"]))], 72)
    nh3_box("s02b", [("NH3", 6)], 73)
    nh3_box("s02c", [("NH3", 2), ("N2", 2), ("H2", 3)], 74)
    nh3_box("s02d", [("NH3", 4), ("N2", 2)], 75)


def fig_s06():
    """Gravimetric analysis in three steps: dissolve, precipitate AgCl, dry and weigh."""
    d = I.S06
    fig, ax = canvas(4.8, 2.0, xlim=(0, 48), ylim=(-3.2, 16.8))
    # 1: the sample dissolved
    beaker(ax, 6.5, 1, 9, 9.5, liquid="#eef4fb", level=0.7)
    ax.text(6.5, 0.2, "%.3f g sample" % d["sample"], ha="center", va="top", fontsize=10)
    ax.text(6.5, -1.6, "dissolved", ha="center", va="top", fontsize=10)
    arrow(ax, (12.0, 6.0), (17.0, 6.0))
    ax.text(14.5, 7.0, "add excess", ha="center", fontsize=9.5)
    ax.text(14.5, 4.6, chem("AgNO3(aq)"), ha="center", va="top", fontsize=9.5)
    # 2: AgCl(s) forming and settling
    beaker(ax, 23.0, 1, 9, 9.5, liquid="#eef4fb", level=0.78)
    rng = random.Random(6)
    for k in range(46):
        x = 23.0 + rng.uniform(-4.0, 4.0)
        y = 1.35 + abs(rng.gauss(0, 0.55)) if k < 34 else rng.uniform(2.6, 6.8)
        ax.add_patch(Circle((x, y), 0.32, fc="white", ec="#8a8f95", lw=0.6, zorder=3))
    ax.text(23.0, 0.2, chem("AgCl(s)") + " forms", ha="center", va="top", fontsize=10)
    arrow(ax, (28.5, 6.0), (33.5, 6.0))
    ax.text(31.0, 7.0, "filter,", ha="center", fontsize=9.5)
    ax.text(31.0, 4.6, "dry", ha="center", va="top", fontsize=9.5)
    # 3: the dried solid on a balance
    ax.add_patch(FancyBboxPatch((35.0, 0.6), 11.5, 3.0, boxstyle="round,pad=0,rounding_size=0.4", fc="#d9dde1", ec=INK, lw=1.0))
    ax.add_patch(Rectangle((37.4, 1.1), 6.7, 2.0, fc="#1f2b22", ec=INK, lw=0.8))
    ax.text(40.75, 2.1, "%.3f g" % d["mAgCl"], ha="center", va="center", fontsize=11, color="#7cf29a", family="DejaVu Sans Mono")
    ax.plot([40.75, 40.75], [3.6, 4.6], color=INK, lw=1.4)
    ax.add_patch(Rectangle((36.6, 4.6), 8.3, 0.5, fc="#b9bec4", ec=INK, lw=0.9))
    ax.add_patch(Polygon([(37.4, 5.1), (44.1, 5.1), (42.8, 5.7), (38.7, 5.7)], closed=True, fc="#fdfdf7", ec="#999", lw=0.7))
    for k in range(18):
        ax.add_patch(Circle((39.0 + rng.uniform(0, 3.5), 5.95 + rng.uniform(0, 0.9)), 0.3, fc="white", ec="#8a8f95", lw=0.6))
    ax.text(40.75, 0.2, "mass of the dried", ha="center", va="top", fontsize=10)
    ax.text(40.75, -1.6, chem("AgCl(s)"), ha="center", va="top", fontsize=10)
    save(fig, "s06")


def fig_s04():
    fig, ax = canvas(3.0, 2.5, xlim=(0, 30), ylim=(-2, 23))
    beaker(ax, 11, 1, 14, 14, liquid="#7fb2e6", level=0.7)
    ax.add_patch(Rectangle((10.2, 2.5), 1.6, 18, fc="#b9bec4", ec="#555", lw=1.0, zorder=3))
    rng = random.Random(2)
    for k in range(16):
        ax.add_patch(Circle((10.2 + rng.choice([0, 1.6]) + rng.uniform(-0.25, 0.25), 3 + rng.uniform(0, 6.5)),
                            0.32, fc="#b5552f", ec="none", zorder=4))
    ax.text(13.0, 19.5, "Zn strip", fontsize=10.5)
    ax.text(18.8, 8.0, chem("CuSO4(aq)"), fontsize=10.5)
    ax.text(18.8, 4.0, "Cu forming", fontsize=10.5, color="#8a3b1f")
    ax.plot([18.6, 12.2], [4.6, 5.6], color="#888", lw=0.7)
    save(fig, "s04")


def fig_s05x():
    fig, ax = graph(3.8, 2.2)
    d = I.S05
    n = [d["mC"] / d["MC"], d["mH"] / d["MH"], d["mN"] / d["MN"]]
    small = min(n)
    bars = ax.bar(["C", "H", "N"], n, color=["#4d4d4d", "#dddddd", "#3f63b5"], ec=INK, width=0.55)
    for b, v in zip(bars, n):
        ax.text(b.get_x() + b.get_width() / 2, v + 0.03, f"{v:.2f} mol → {v/small:.0f}", ha="center", fontsize=10)
    ax.set_ylim(0, 1.25)
    ax.set_ylabel("Moles in the sample")
    save(fig, "s05x")


# ================================================================ v7: the figures of the 15 new items

def vol_flask(ax, x, y, r, neck_h, label=None, liquid=None, full=False, size=10):
    """A volumetric flask: a round bulb on a flat base, a long neck with the mark ringed on it."""
    nw = r * 0.34
    ax.add_patch(Circle((x, y + r), r, fc=liquid or "white", ec=GLASS, lw=2.0, zorder=2))
    ax.add_patch(Rectangle((x - r * 0.75, y - 0.2), r * 1.5, 0.5, fc=GLASS, ec=GLASS, lw=1.0, zorder=1))
    top = y + 2 * r + neck_h
    ax.add_patch(Rectangle((x - nw / 2, y + 2 * r - 0.25), nw, neck_h + 0.25, fc=(liquid if full else "white"), ec="none", zorder=2))
    ax.plot([x - nw / 2, x - nw / 2], [y + 1.95 * r, top], color=GLASS, lw=2.0, zorder=3)
    ax.plot([x + nw / 2, x + nw / 2], [y + 1.95 * r, top], color=GLASS, lw=2.0, zorder=3)
    mark = y + 2 * r + neck_h * 0.55
    if full and liquid:
        ax.add_patch(Rectangle((x - nw / 2, y + 2 * r - 0.25), nw, mark - (y + 2 * r - 0.25), fc=liquid, ec="none", zorder=2))
        ax.add_patch(Rectangle((x - nw / 2, mark), nw, top - mark, fc="white", ec="none", zorder=2))
        ax.plot([x - nw / 2, x - nw / 2], [y + 1.95 * r, top], color=GLASS, lw=2.0, zorder=3)
        ax.plot([x + nw / 2, x + nw / 2], [y + 1.95 * r, top], color=GLASS, lw=2.0, zorder=3)
    ax.plot([x - nw / 2 - 0.35, x + nw / 2 + 0.35], [mark, mark], color=INK, lw=1.4, zorder=4)
    if label:
        ax.text(x + nw / 2 + 0.6, mark, label, va="center", fontsize=size)
    return mark


def fig_e16():
    fig, ax = graph(3.8, 2.5)
    d = I.E16
    labs = ["%d K" % t for t in d["T"]]
    bars = ax.bar(labs, d["K"], color="#7ea6d8", ec=INK, width=0.55)
    ax.set_yscale("log")
    ax.set_ylim(0.005, 200)
    for b, k in zip(bars, d["K"]):
        ax.text(b.get_x() + b.get_width() / 2, k * 1.35, "%s" % I.fmt(k), ha="center", va="bottom", fontsize=11)
    ax.set_yticks([0.01, 0.1, 1, 10, 100])
    ax.set_yticklabels(["0.01", "0.1", "1", "10", "100"])
    ax.set_ylabel(r"$K_P$ (log scale)")
    ax.set_xlabel("Temperature")
    save(fig, "e16")


def _e17_run(dt=0.002, tmax=10.0, kf=0.9):
    d = I.E17
    kr = kf / d["Kp"]
    x, t, out = 0.0, 0.0, []
    while t <= tmax + 1e-9:
        out.append((t, d["A2"] - x, d["B2"] - x, 2 * x))
        x += dt * (kf * (d["A2"] - x) * (d["B2"] - x) - kr * (2 * x) ** 2)
        t += dt
    return out


def fig_e17():
    run = _e17_run()
    ts, h2, br2, hbr = zip(*run)
    assert abs(h2[-1] - I.E17["eq"][0]) < 0.005 and abs(hbr[-1] - I.E17["eq"][2]) < 0.005
    fig, ax = graph(4.4, 2.5)
    ax.set_position([0.15, 0.21, 0.72, 0.73])
    ax.plot(ts, h2, color="#555555", lw=2)
    ax.plot(ts, br2, color="#9a3d2c", lw=2)
    ax.plot(ts, hbr, color="#3f63b5", lw=2)
    for y, lab, col in [(h2[-1], chem("A2"), "#333"), (br2[-1], chem("B2"), "#7a2f22"), (hbr[-1], "AB", "#2f4f99")]:
        ax.text(10.25, y, lab, va="center", fontsize=11, color=col)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 1.05)
    ax.set_yticks([k / 10 for k in range(11)])
    ax.set_yticklabels(["%.2f" % (k / 10) if k % 2 == 0 else "" for k in range(11)])
    ax.set_xticks(range(0, 11, 2))
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel("Time (min)")
    ax.set_ylabel("Partial pressure (atm)")
    save(fig, "e17")


def fig_e18():
    fig, ax = canvas(5.0, 2.7, xlim=(0, 50), ylim=(-3.5, 23.5))
    counts = [("CH4", 2), ("H2O", 2), ("CO", 2), ("H2", 4)]
    py = piston_cyl(ax, 1.5, 1, 16, 18, 0.84)
    fill_mols(ax, counts, (1.8, 1.3, 17.2, py - 0.2), seed=31, s=0.85)
    ax.text(9.5, 0.2, "At equilibrium", ha="center", va="top", fontsize=11)
    arrow(ax, (18.6, 9.0), (22.4, 9.0))
    ax.text(20.5, 10.0, "push", ha="center", fontsize=9.5)
    py2 = piston_cyl(ax, 23.5, 1, 16, 18, 0.42)
    fill_mols(ax, counts, (23.8, 1.3, 39.2, py2 - 0.2), seed=32, s=0.85)
    ax.text(31.5, 0.2, "Just after: half the volume", ha="center", va="top", fontsize=11)
    key(ax, 43.0, 17.0, [("CH4", chem("CH4")), ("H2O", chem("H2O")), ("CO", "CO"), ("H2", chem("H2"))], s=0.75, dy=3.6, size=11)
    save(fig, "e18")


def _e19_run(dt=0.002, tmax=8.0, t1=2.0, scale=0.45):
    """The rates from the model in items.py: forward kf[Fe3+][SCN-], reverse kr[FeSCN2+]; SCN- added at t1."""
    d = I.E19
    kf, kr = d["kf"] * scale, d["kr"] * scale
    fe, scn, x = d["Fe"], d["SCN"], d["X"]
    out, t = [], 0.0
    while t <= tmax + 1e-9:
        if abs(t - t1) < dt / 2:
            scn += d["add"]
        out.append((t, kf * fe * scn / scale, kr * x / scale))
        r = kf * fe * scn - kr * x
        fe, scn, x = fe - r * dt, scn - r * dt, x + r * dt
        t += dt
    return out


def _rate_axes(name, fwd, rev, ts, t1=2.0):
    fig = plt.figure(figsize=(3.0, 1.7))
    ax = fig.add_axes([0.11, 0.24, 0.66, 0.72])
    ax.plot(ts, rev, color="#d9473f", lw=2.2, ls=(0, (4, 2)))
    ax.plot(ts, fwd, color="#3f63b5", lw=2.0)
    ax.axvline(t1, color="#999", lw=0.8, ls=":")
    ax.set_xticks([t1])
    ax.set_xticklabels([r"$t_1$"], fontsize=11)
    ax.set_yticks([])
    top = max(max(fwd), max(rev))
    ax.set_ylim(-0.04 * top if min(min(fwd), min(rev)) <= 0 else 0, top * 1.12)
    ax.set_xlim(0, ts[-1])
    for sp in ["top", "right"]:
        ax.spines[sp].set_visible(False)
    ax.set_xlabel("Time", fontsize=10, labelpad=1)
    ax.set_ylabel("Rate", fontsize=10, labelpad=2)
    ax.text(ts[-1] * 1.03, fwd[-1] + 0.03 * top, "forward", color="#2f4f99", fontsize=10, va="bottom", clip_on=False)
    ax.text(ts[-1] * 1.03, rev[-1] - 0.03 * top, "reverse", color="#a3322c", fontsize=10, va="top", clip_on=False)
    save(fig, name)


def fig_e19():
    run = _e19_run()
    ts, fwd, rev = zip(*run)
    d = I.E19
    assert abs(fwd[-1] - rev[-1]) < 0.003 and abs(rev[-1] - d["rate1"]) < 0.003
    _rate_axes("e19a", fwd, rev, ts)
    r0 = d["rate0"]
    b_f = [f if t < 2.0 else r0 + (d["jump"] - r0) * math.exp(-(t - 2.0) / 0.9) for t, f in zip(ts, fwd)]
    _rate_axes("e19b", b_f, [r0] * len(ts), ts)
    mid = (d["rate1"] + r0) / 2
    c_r = [r if t < 2.0 else mid - (mid - 0.45 * r0) * math.exp(-(t - 2.0) / 0.9) for t, r in zip(ts, rev)]
    c_f = [f if t < 2.0 else mid + (d["jump"] - mid) * math.exp(-(t - 2.0) / 0.9) for t, f in zip(ts, fwd)]
    _rate_axes("e19c", c_f, c_r, ts)
    d_f = [0 if t < 2.0 else d["jump"] * math.exp(-(t - 2.0) / 0.9) for t in ts]
    _rate_axes("e19d", d_f, [0] * len(ts), ts)


def fig_a09():
    fig, ax = canvas(4.6, 2.5, xlim=(0, 46), ylim=(-4.5, 20.5))
    beaker(ax, 6, 1, 9, 9, liquid="#f3efe0", level=0.6)
    ax.text(6, 0.2, "0.10 M", ha="center", va="top", fontsize=10.5)
    ax.text(6, -1.9, chem("HC3H5O2"), ha="center", va="top", fontsize=10.5)
    # the pipet
    ax.add_patch(Rectangle((14.6, 6.0), 0.7, 11.0, fc="#f3efe0", ec=GLASS, lw=1.2, zorder=3))
    ax.add_patch(Ellipse((14.95, 12.5), 1.8, 3.2, fc="#f3efe0", ec=GLASS, lw=1.2, zorder=4))
    ax.text(16.3, 15.5, "10.0 mL", fontsize=10.5)
    arrow(ax, (11.5, 9.5), (13.8, 11.0), lw=1.2, ms=10)
    arrow(ax, (16.2, 8.0), (20.0, 6.2), lw=1.2, ms=10)
    vol_flask(ax, 26, 1, 4.2, 9.0, label="mark", liquid="#fbf9f1", full=True)
    ax.text(26, 0.0, "100.0 mL flask,", ha="center", va="top", fontsize=10.5)
    ax.text(26, -2.0, "water to the mark", ha="center", va="top", fontsize=10.5)
    arrow(ax, (32.5, 6.0), (36.5, 6.0))
    ax.text(41.5, 7.2, "0.010 M", ha="center", fontsize=10.5)
    ax.text(41.5, 4.6, chem("HC3H5O2"), ha="center", va="top", fontsize=10.5)
    save(fig, "a09")


def fig_a09x():
    d = I.A09
    n1, n2 = round(100 * d["a1"] / d["C1"]), round(100 * d["a2"] / d["C2"])
    assert (n1, n2) == (1, 4)
    fig, ax = canvas(4.6, 2.5, xlim=(0, 46), ylim=(-4.0, 21))
    for x0, n, lab in [(2, n1, "0.10 M: about %s%% ionized" % I.fmt(100 * d["a1"] / d["C1"])),
                       (25, n2, "0.010 M: about %s%% ionized" % I.fmt(100 * d["a2"] / d["C2"]))]:
        rng = random.Random(n)
        hot = set(rng.sample(range(100), n))
        for k in range(100):
            cx, cy = x0 + 1.0 + (k % 10) * 1.9, 1.2 + (k // 10) * 1.9
            if k in hot:
                ax.add_patch(Circle((cx - 0.35, cy), 0.55, fc="#3f63b5", ec=INK, lw=0.6, zorder=3))
                ax.add_patch(Circle((cx + 0.5, cy + 0.35), 0.3, fc="#d9473f", ec=INK, lw=0.6, zorder=4))
            else:
                ax.add_patch(Circle((cx, cy), 0.6, fc="#d6d2c4", ec=INK, lw=0.5, zorder=3))
        ax.text(x0 + 9.6, 0.0, lab, ha="center", va="top", fontsize=10.5)
    ax.text(23, -2.6, "grey: " + chem("HC3H5O2") + " molecule    blue and red: " + chem("C3H5O2^-") + " and " + chem("H^+"),
            ha="center", va="top", fontsize=9.5)
    save(fig, "a09x")


def fig_a10():
    fig, ax = canvas(4.6, 2.3, xlim=(0, 46), ylim=(-4.5, 18.5))
    beaker(ax, 6, 3, 8, 9, liquid="#fde9e4", level=0.4)
    ax.text(6, 2.2, "30.0 mL of", ha="center", va="top", fontsize=10.5)
    ax.text(6, 0.0, "0.300 M HBr", ha="center", va="top", fontsize=10.5)
    ax.text(16, 7.5, "+", ha="center", va="center", fontsize=18)
    beaker(ax, 26, 3, 8, 9, liquid="#e5effa", level=0.8)
    ax.text(26, 2.2, "60.0 mL of", ha="center", va="top", fontsize=10.5)
    ax.text(26, 0.0, "0.120 M KOH", ha="center", va="top", fontsize=10.5)
    arrow(ax, (31.5, 7.5), (34.5, 7.5))
    beaker(ax, 40.5, 3, 9, 11, liquid="#f2eef5", level=0.85)
    ax.text(40.5, 2.2, "90.0 mL", ha="center", va="top", fontsize=10.5)
    ax.text(40.5, 0.0, "pH = ?", ha="center", va="top", fontsize=10.5)
    save(fig, "a10")


def _ion_box(ax, x0, y0, w, h, groups, seed, title):
    box_of(ax, x0, y0, x0 + w, y0 + h)
    flat = [g for g, n in groups for _ in range(n)]
    pts = place(len(flat), (x0 + 0.3, y0 + 0.3, x0 + w - 0.3, y0 + h - 0.3), 1.05, seed)
    for g, p in zip(flat, pts):
        if g == "H2O":
            draw_mol(ax, "H2O", p[0], p[1], random.Random(int(p[0] * 7 + p[1] * 13)).uniform(0, 360), 0.7)
        else:
            fc, lab = {"H+": ("#f6c9c2", r"$\mathrm{H^+}$"), "OH-": ("#c9d9f2", r"$\mathrm{OH^-}$"),
                       "Br-": ("#eeeeee", r"$\mathrm{Br^-}$"), "K+": ("#eeeeee", r"$\mathrm{K^+}$")}[g]
            ion(ax, p[0], p[1], 0.95, lab, fc=fc, size=6.5)
    ax.text(x0 + w / 2, y0 - 0.5, title, ha="center", va="top", fontsize=10.5)


def fig_a10x():
    d = I.A10
    unit = 0.90                                   # mmol per particle
    nH, nOH = round(d["na"] / unit), round(d["nb"] / unit)
    assert (nH, nOH) == (10, 8)
    fig, ax = canvas(4.8, 2.4, xlim=(0, 48), ylim=(-3.2, 20.8))
    _ion_box(ax, 1, 1, 20, 18.5, [("H+", nH), ("Br-", nH), ("OH-", nOH), ("K+", nOH)], 41, "Before the reaction")
    arrow(ax, (21.8, 10), (25.2, 10))
    _ion_box(ax, 26, 1, 20, 18.5, [("H+", nH - nOH), ("H2O", nOH), ("Br-", nH), ("K+", nOH)], 42,
             "After: %d " % (nH - nOH) + chem("H^+") + " left over")
    save(fig, "a10x")


def buret(ax, x, ytop, h, label):
    ax.add_patch(Rectangle((x - 0.5, ytop - h), 1.0, h, fc="#f4f8fd", ec=GLASS, lw=1.4, zorder=3))
    ax.add_patch(Rectangle((x - 0.5, ytop - h), 1.0, h * 0.7, fc="#e5effa", ec="none", zorder=3))
    for k in range(1, 8):
        ax.plot([x - 0.5, x - 0.1], [ytop - k * h / 8] * 2, color=GLASS, lw=0.7, zorder=4)
    ax.add_patch(Rectangle((x - 0.9, ytop - h - 0.6), 1.8, 0.6, fc="#888", ec=INK, lw=0.7, zorder=4))
    ax.plot([x, x], [ytop - h - 0.6, ytop - h - 2.0], color=GLASS, lw=1.6, zorder=3)
    ax.text(x + 1.0, ytop - 0.6, label, fontsize=11.5, va="top")


def fig_a11():
    fig, ax = canvas(4.6, 2.9, xlim=(0, 46), ylim=(-4.5, 24.5))
    for x0, acid in [(11, "HCl"), (34, chem("HCHO2"))]:
        buret(ax, x0, 23.5, 11.0, "0.10 M NaOH")
        flask(ax, x0, 1, 10, 9.5, liquid="#fbf9f1", level=0.4)
        ax.text(x0, 0.2, "25.0 mL of", ha="center", va="top", fontsize=11.5)
        ax.text(x0, -2.2, "0.10 M " + acid, ha="center", va="top", fontsize=11.5)
    save(fig, "a11")


def fig_a11x():
    d = I.A11
    vs = frange(0.0, 50.0, 401)
    strong = [ph_strong(d["C"], d["V"], d["Cb"], v) for v in vs]
    weak = [ph_weak_acid(d["C"], d["V"], d["Cb"], v, d["Ka"]) for v in vs]
    fig, ax = graph(4.2, 2.7)
    ax.plot(vs, strong, color="#3f63b5", lw=2)
    ax.plot(vs, weak, color="#c0582e", lw=2)
    peq = ph_weak_acid(d["C"], d["V"], d["Cb"], d["Veq"], d["Ka"])
    assert abs(peq - d["pH"]) < 0.05
    ax.plot([d["Veq"]], [7.0], "o", color="#2f4f99", ms=5, zorder=5)
    ax.plot([d["Veq"]], [peq], "o", color="#9c4321", ms=5, zorder=5)
    ax.text(d["Veq"] + 1.0, 6.2, "HCl: pH 7.00", fontsize=11.5, color="#2f4f99", va="top")
    ax.text(d["Veq"] - 1.0, peq + 0.5, chem("HCHO2") + ": pH %.1f" % peq, fontsize=11.5, color="#9c4321", ha="right")
    ax.axvline(d["Veq"], color="#999", lw=0.8, ls=":")
    ax.text(5, strong[20] - 0.3, "HCl", fontsize=11.5, color="#2f4f99", va="top")
    ax.text(5, weak[40] + 0.4, chem("HCHO2"), fontsize=11.5, color="#9c4321")
    ax.set_xlim(0, 50)
    ax.set_ylim(0, 14)
    ax.set_yticks(range(0, 15, 2))
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel("Volume of 0.10 M NaOH added (mL)")
    ax.set_ylabel("pH")
    save(fig, "a11x")


def fig_k09():
    d = I.K09
    ts = frange(0, 160, 321)
    fig, ax = graph(3.8, 2.45)
    ax.set_position([0.21, 0.2, 0.75, 0.74])
    ax.plot(ts, [d["c"](t) for t in ts], color="#3f63b5", lw=2)
    ax.set_xlim(0, 160)
    ax.set_ylim(0, 0.09)
    ax.set_xticks(range(0, 161, 20))
    ax.set_yticks([k / 100 for k in range(10)])
    ax.set_yticklabels(["%.3f" % (k / 100) if k % 2 == 0 else "" for k in range(10)])
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.set_xlabel("Time (min)")
    ax.set_ylabel(r"$[\mathrm{SO_2Cl_2}]$ (M)")
    save(fig, "k09")


def fig_k09x():
    d = I.K09
    ts = frange(0, 160, 50)
    fig, ax = graph(3.8, 2.4)
    ax.plot(ts, [math.log(d["c"](t)) for t in ts], color="#3f63b5", lw=2)
    ax.set_xlim(0, 160)
    ax.set_xticks(range(0, 161, 40))
    ax.grid(color="#e2e2e2", lw=0.7)
    ax.text(70, math.log(d["c"](55)) + 0.15, r"slope $= -k$", fontsize=11)
    ax.set_xlabel("Time (min)")
    ax.set_ylabel(r"$\ln[\mathrm{SO_2Cl_2}]$")
    save(fig, "k09x")


def fig_k10():
    fig, ax = graph(3.8, 2.4)
    es = frange(0.0, 12.0, 600)
    f = [2 * math.sqrt(e / math.pi) * math.exp(-e) for e in es]
    ea_cat, ea = 3.4, 6.6
    ax.plot(es, f, color="#3f63b5", lw=2)
    ax.fill_between([e for e in es if e >= ea_cat], [v for e, v in zip(es, f) if e >= ea_cat], color="#f3c9a8", lw=0)
    ax.fill_between([e for e in es if e >= ea], [v for e, v in zip(es, f) if e >= ea], color="#c0582e", lw=0)
    top = max(f)
    for e, lab, y in [(ea_cat, r"$E_a$ with Pt", 0.62), (ea, r"$E_a$ without Pt", 0.36)]:
        ax.plot([e, e], [0, top * 0.9], color=INK, lw=1.2, ls="--")
        ax.text(e + 0.15, top * y, lab, fontsize=12)
    ax.text(8.8, top * 0.93, "25 °C", fontsize=12)
    ax.set_xlim(0, 12)
    ax.set_ylim(0, top * 1.08)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.set_xlabel("Collision energy")
    ax.set_ylabel("Fraction of collisions")
    save(fig, "k10")


def fig_k10x():
    fig = plt.figure(figsize=(3.6, 2.1))
    ax = fig.add_axes([0.09, 0.13, 0.88, 0.84])
    R, P = 50, 34
    xs, ys = smooth_profile([(0, R), (1.0, R), (3.2, 92), (5.4, P), (6.6, P)])
    ax.plot(xs, ys, color="#c0582e", lw=2)
    xs, ys = smooth_profile([(0, R), (1.0, R), (2.2, 66), (3.2, 60), (4.2, 64), (5.4, P), (6.6, P)])
    ax.plot(xs, ys, color="#3f63b5", lw=2, ls=(0, (4, 2)))
    ax.text(3.4, 93, "without Pt", fontsize=11.5, color="#9c4321", va="bottom")
    ax.text(3.3, 55, "with Pt", fontsize=11.5, color="#2f4f99", va="top", ha="center")
    ax.text(0.1, R - 3, chem("C2H4 + H2"), fontsize=11.5, va="top")
    ax.text(5.0, P - 3, chem("C2H6"), fontsize=11.5, va="top")
    ax.set_xlim(0, 6.6)
    ax.set_ylim(20, 104)
    ax.set_xticks([])
    ax.set_yticks([])
    for sp in ["top", "right"]:
        ax.spines[sp].set_visible(False)
    ax.set_xlabel("Reaction progress", fontsize=11.5, labelpad=2)
    ax.set_ylabel("Energy", fontsize=11.5, labelpad=2)
    save(fig, "k10x")


def fig_g08():
    d = I.G08
    fig, ax = canvas(4.0, 2.3, xlim=(0, 40), ylim=(-3.5, 19.5))
    box_of(ax, 1, 1, 25, 18.5)
    fill_mols(ax, [("N2", d["N2"]), ("Ar", d["Ar"]), ("CO2", d["CO2"])], (1.3, 1.3, 24.7, 18.2), seed=58, s=1.1)
    ax.text(13, 0.2, "Total pressure 2.40 atm", ha="center", va="top", fontsize=11)
    key(ax, 29.5, 15.0, [("N2", chem("N2")), ("Ar", "Ar"), ("CO2", chem("CO2"))], s=0.9, dy=4.2, size=11.5)
    save(fig, "g08")


def _in_circle(n, cx, cy, R, r, seed, taken=None, tries=6000):
    """n centres inside the circle (cx, cy, R), at least 2r apart and r inside its edge."""
    rng = random.Random(seed)
    pts = list(taken or [])
    out = []
    for _ in range(n):
        for _t in range(tries):
            a, d = rng.uniform(0, 2 * math.pi), (R - r) * math.sqrt(rng.random())
            p = (cx + d * math.cos(a), cy + d * math.sin(a))
            if all(math.hypot(p[0] - q[0], p[1] - q[1]) >= 2 * r for q in pts):
                break
        else:
            raise RuntimeError("_in_circle: no room")
        pts.append(p)
        out.append(p)
    return out


def fig_g10(name="g10", opened=False):
    """Two flasks joined by a valve; areas in the ratio of the volumes (1 : 3), atoms in the ratio PV (the model)."""
    d = I.G10
    fig, ax = canvas(4.6, 2.5, xlim=(0, 46), ylim=(-5.0, 20.0))
    r1 = 4.8
    r2 = r1 * math.sqrt(d["V2"] / d["V1"])
    c1, c2 = (9.0, 9.8), (34.4, 9.8)
    tube_y = 9.8
    ax.add_patch(Rectangle((c1[0] + r1 - 0.4, tube_y - 0.55), (c2[0] - r2 + 0.4) - (c1[0] + r1 - 0.4), 1.1,
                           fc="#fbfbfb", ec=GLASS, lw=2.0, zorder=1))
    for (cx, cy), R in [(c1, r1), (c2, r2)]:
        ax.add_patch(Circle((cx, cy), R, fc="#fbfbfb", ec=GLASS, lw=2.2, zorder=1))
    vx = (c1[0] + r1 + c2[0] - r2) / 2
    ax.add_patch(Circle((vx, tube_y), 1.05, fc="#d9dde1", ec=INK, lw=1.2, zorder=3))
    if opened:
        ax.plot([vx - 0.95, vx + 0.95], [tube_y, tube_y], color=INK, lw=2.4, zorder=4)
    else:
        ax.plot([vx, vx], [tube_y - 0.95, tube_y + 0.95], color=INK, lw=2.4, zorder=4)
    ax.text(vx, tube_y + 1.6, "valve open" if opened else "valve closed", ha="center", va="bottom", fontsize=11)
    s = 0.9
    if not opened:
        groups = [(c1, r1, [("He", d["nHe"])], 71), (c2, r2, [("Ar", d["nAr"])], 72)]
    else:
        f1 = d["V1"] / (d["V1"] + d["V2"])
        h1, a1 = round(d["nHe"] * f1), round(d["nAr"] * f1)
        assert abs(h1 - d["nHe"] * f1) < 1e-9 and abs(a1 - d["nAr"] * f1) < 1e-9
        groups = [(c1, r1, [("He", h1), ("Ar", a1)], 73), (c2, r2, [("He", d["nHe"] - h1), ("Ar", d["nAr"] - a1)], 74)]
    for (cx, cy), R, counts, seed in groups:
        flat = [f for f, n in counts for _ in range(n)]
        random.Random(seed).shuffle(flat)
        rr = max(mol_extent(f, s) for f, n in counts if n) + 0.1
        for f, p in zip(flat, _in_circle(len(flat), cx, cy, R, rr, seed)):
            draw_mol(ax, f, p[0], p[1], 0, s)
    if not opened:
        ax.text(c1[0], c1[1] - r1 - 0.6, "1.00 L of He, 4.00 atm", ha="center", va="top", fontsize=11.5)
        ax.text(c2[0], c2[1] - r2 - 0.6, "3.00 L of Ar, 0.800 atm", ha="center", va="top", fontsize=11.5)
    else:
        ax.text(23.0, c2[1] - r2 - 0.6, "4.00 L in all:  He %.2f atm + Ar %s atm = %.2f atm" % (d["He"], I.fmt(d["Ar"], 3), d["P"]),
                ha="center", va="top", fontsize=11.5)
    # key
    draw_mol(ax, "He", 1.0, 18.8, 0, s)
    ax.text(1.9, 18.8, "He", va="center", fontsize=11)
    draw_mol(ax, "Ar", 5.6, 18.8, 0, s)
    ax.text(6.6, 18.8, "Ar", va="center", fontsize=11)
    save(fig, name)


def fig_t07():
    fig, ax = canvas(4.4, 2.5, xlim=(0, 44), ylim=(-4.5, 20.5))
    for x0, when, temp, frac in [(10, "Before:", "21.0 °C", 0.42), (30, "After the NaOH dissolves:", "31.2 °C", 0.62)]:
        foam_cup(ax, x0, 0, 10, 11, 0.6, "", tfrac=frac)
        ax.text(x0, -0.6, when, ha="center", va="top", fontsize=10.5)
        ax.text(x0, -2.5, temp, ha="center", va="top", fontsize=10.5)
        ty = 1.2 + 15 * frac            # the top of the red column, read out beside the cup
        ax.plot([x0 + 1.8, x0 + 6.0], [ty, ty], color="#8a8a80", lw=0.8, zorder=5)
        ax.text(x0 + 6.3, ty, temp, fontsize=10, va="center")
    ax.text(22, 18.6, "2.00 g NaOH in 50.0 g of water", ha="center", fontsize=10.5)
    save(fig, "t07")


def _burner_setup(ax, x0):
    """A ring stand with a metal can of water clamped above a small burner of 1-butanol; x0 is the can's centre."""
    can_w, can_y, can_h = 7.0, 9.0, 8.0
    # stand: base, rod, clamp arm
    ax.add_patch(Rectangle((x0 - 9.5, 0.0), 13.0, 0.9, fc="#8c8f93", ec=INK, lw=0.9, zorder=2))
    ax.add_patch(Rectangle((x0 - 8.0, 0.9), 0.6, 20.5, fc="#a7abb0", ec=INK, lw=0.8, zorder=2))
    ax.add_patch(Rectangle((x0 - 7.4, can_y + can_h - 1.6), 4.0, 0.6, fc="#a7abb0", ec=INK, lw=0.8, zorder=2))
    # the can and its water
    ax.add_patch(Rectangle((x0 - can_w / 2, can_y), can_w, can_h, fc="#d5d8dc", ec=INK, lw=1.2, zorder=3))
    ax.add_patch(Rectangle((x0 - can_w / 2 + 0.25, can_y + 0.25), can_w - 0.5, can_h * 0.72, fc="#cfe2f6", ec="none", zorder=4))
    thermometer(ax, x0 + 1.2, can_y + 1.4, 10.5, 0.45)
    # burner: a squat glass bottle of 1-butanol, a wick and a flame
    bx, by = x0, 1.0
    ax.add_patch(FancyBboxPatch((bx - 2.6, by), 5.2, 3.4, boxstyle="round,pad=0,rounding_size=0.8", fc="#eef3f7",
                                ec=GLASS, lw=1.4, zorder=3))
    ax.add_patch(Rectangle((bx - 2.35, by + 0.2), 4.7, 1.9, fc="#f3e8b0", ec="none", zorder=3.5))
    ax.add_patch(Rectangle((bx - 0.8, by + 3.4), 1.6, 0.8, fc="#b8b8b0", ec=INK, lw=0.8, zorder=4))
    ax.plot([bx, bx], [by + 4.2, by + 4.9], color="#555", lw=1.6, zorder=4)
    flame = [(bx, by + 4.7), (bx + 0.9, by + 5.6), (bx + 0.5, by + 7.2), (bx, by + 8.2), (bx - 0.5, by + 7.2), (bx - 0.9, by + 5.6)]
    ax.add_patch(Polygon(flame, closed=True, fc="#f6a33b", ec="#d0661f", lw=0.9, zorder=4))
    ax.add_patch(Polygon([(bx, by + 5.0), (bx + 0.4, by + 5.7), (bx, by + 6.6), (bx - 0.4, by + 5.7)], closed=True,
                         fc="#7fb3e8", ec="none", zorder=4.5))
    return can_w, can_y, can_h


def fig_t10():
    fig, ax = canvas(4.0, 2.1, xlim=(5, 45), ylim=(-0.5, 22.5))
    x0 = 15.0
    can_w, can_y, can_h = _burner_setup(ax, x0)
    lx = x0 + can_w / 2 + 1.4
    ax.text(lx + 1.0, can_y + can_h + 2.6, "thermometer: 21.0 °C at the start,\n40.2 °C at the end", fontsize=10.5,
            va="center", linespacing=1.1)
    ax.plot([x0 + 1.5, lx + 0.8], [can_y + can_h + 2.4, can_y + can_h + 2.6], color=INK, lw=0.7)
    ax.text(lx, can_y + can_h * 0.42, "metal can with\n200. g of water", fontsize=10.5, va="center", linespacing=1.1)
    ax.text(lx, 6.6, "flame", fontsize=10.5, va="center")
    ax.plot([x0 + 1.0, lx - 0.2], [6.6, 6.6], color=INK, lw=0.7)
    ax.text(lx, 2.4, "burner with 1-butanol: 186.512 g\nat the start, 185.771 g at the end", fontsize=10.5, va="center",
            linespacing=1.1)
    ax.plot([x0 + 2.7, lx - 0.2], [2.6, 2.6], color=INK, lw=0.7)
    save(fig, "t10")


def fig_t10x():
    """The heat the burn released (at the accepted value), cut in proportion into what the water gained and the rest."""
    d = I.T10
    hot, cold = "#c4562a", "#2f6db3"
    fig, ax = canvas(4.4, 1.25, xlim=(0, 44), ylim=(0, 12.5))
    q, lost, s = d["q"], d["lost"], 40.0 / d["released"]
    x0, y0, h = 2.0, 4.6, 3.2
    ax.add_patch(Rectangle((x0, y0), q * s, h, fc="#cfe2f6", ec=cold, lw=1.2, zorder=3))
    ax.add_patch(Rectangle((x0 + q * s, y0), lost * s, h, fc="#f6d4c2", ec=hot, lw=1.2, zorder=3))
    ax.annotate("", xy=(x0, y0 + h + 1.0), xytext=(x0 + 40.0, y0 + h + 1.0),
                arrowprops=dict(arrowstyle="<->", color=INK, lw=1.0))
    ax.text(x0 + 20.0, y0 + h + 1.5, "%s kJ released by %s mol of 1-butanol burning" % (I.fmt(d["released"], 3),
            "%.4f" % d["n"]), ha="center", va="bottom", fontsize=10.5)
    ax.text(x0 + q * s / 2, y0 + h / 2, "%s kJ into the water" % I.fmt(q, 3), ha="center", va="center", fontsize=10.5,
            color=cold)
    ax.text(x0 + q * s + lost * s / 2, y0 + h / 2, "%s kJ" % I.fmt(lost, 3), ha="center", va="center", fontsize=10.5,
            color=hot)
    ax.text(x0 + q * s / 2, y0 - 0.5, "measured: $mc\\Delta T$", ha="center", va="top", fontsize=10.5, color=cold)
    ax.text(x0 + q * s + lost * s / 2, y0 - 0.5, "to the air, the can and\nthe burner: not measured", ha="center",
            va="top", fontsize=10.5, color=hot, linespacing=1.1)
    save(fig, "t10x")


def fig_s07():
    fig, ax = canvas(4.2, 2.6, xlim=(0, 42), ylim=(-3.5, 22.5))
    # balance
    ax.add_patch(FancyBboxPatch((1.5, 1.0), 16, 4.0, boxstyle="round,pad=0,rounding_size=0.5", fc="#d9dde1", ec=INK, lw=1.0))
    ax.add_patch(Rectangle((5.0, 1.7), 9.0, 2.6, fc="#1f2b22", ec=INK, lw=0.8))
    ax.text(9.5, 3.0, "___ g", ha="center", va="center", fontsize=11, color="#7cf29a", family="DejaVu Sans Mono")
    ax.plot([9.5, 9.5], [5.0, 6.2], color=INK, lw=1.4)
    ax.add_patch(Rectangle((4.0, 6.2), 11.0, 0.6, fc="#b9bec4", ec=INK, lw=0.9))
    ax.add_patch(Polygon([(5.0, 6.8), (14.0, 6.8), (12.6, 7.6), (6.4, 7.6)], closed=True, fc="#fdfdf7", ec="#999", lw=0.7))
    rng = random.Random(70)
    for k in range(26):
        ax.add_patch(Polygon([(7.4 + rng.uniform(0, 4.0) + dx, 7.9 + rng.uniform(0, 1.2) + dy) for dx, dy in
                              [(0, 0), (0.55, 0.1), (0.4, 0.55), (-0.1, 0.45)]], closed=True, fc="#2f7fd1", ec="#1d4f86", lw=0.4))
    ax.text(9.5, 0.2, chem("CuSO4·5H2O"), ha="center", va="top", fontsize=10.5)
    vol_flask(ax, 30, 1, 5.0, 9.5, label="250.0 mL mark")
    ax.text(30, 0.2, "250.0 mL volumetric flask", ha="center", va="top", fontsize=10.5)
    save(fig, "s07")


def fig_s08():
    fig, ax = canvas(4.6, 2.3, xlim=(0, 46), ylim=(-4.5, 18.5))
    beaker(ax, 6, 3, 8, 9, liquid="#f6e7a6", level=0.55)
    ax.text(6, 2.2, "50.0 mL of", ha="center", va="top", fontsize=10.5)
    ax.text(6, 0.0, "0.100 M " + chem("FeCl3"), ha="center", va="top", fontsize=10.5)
    ax.text(16, 7.5, "+", ha="center", va="center", fontsize=18)
    beaker(ax, 26, 3, 8, 9, liquid="#f4f6f8", level=0.55)
    ax.text(26, 2.2, "50.0 mL of", ha="center", va="top", fontsize=10.5)
    ax.text(26, 0.0, "0.240 M NaOH", ha="center", va="top", fontsize=10.5)
    arrow(ax, (31.5, 7.5), (34.5, 7.5))
    beaker(ax, 40.5, 3, 9, 11, liquid="#fbf6e6", level=0.85)
    rng = random.Random(80)
    for k in range(60):
        ax.add_patch(Circle((40.5 + rng.uniform(-4.0, 4.0), 3.4 + abs(rng.gauss(0, 0.8))), 0.36, fc="#a0522d", ec="none", zorder=3))
    ax.text(40.5, 2.2, "rust-brown", ha="center", va="top", fontsize=10.5)
    ax.text(40.5, 0.0, chem("Fe(OH)3(s)"), ha="center", va="top", fontsize=10.5)
    save(fig, "s08")


def _fe_unit(ax, x, y, r=0.9):
    for k in range(3):
        a = math.radians(90 + 120 * k)
        ion(ax, x + 1.45 * r * math.cos(a), y + 1.45 * r * math.sin(a), 0.62 * r, r"$\mathrm{OH}$", fc="#c9d9f2", size=5.5)
    ion(ax, x, y, r, r"$\mathrm{Fe}$", fc="#c9733f", size=6.5)


def fig_s08x():
    d = I.S08
    nFe, nOH, nX = round(d["Fe"]), round(d["OH"]), round(d["x"])
    assert (nFe, nOH, nX) == (5, 12, 4)
    fig, ax = canvas(4.8, 2.5, xlim=(0, 48), ylim=(-4.0, 21))
    box_of(ax, 1, 1, 21, 19.5)
    pts = place(nFe + nOH, (1.4, 1.4, 20.6, 19.1), 1.2, 91)
    for k, p in enumerate(pts):
        if k < nFe:
            ion(ax, p[0], p[1], 1.0, r"$\mathrm{Fe^{3+}}$", fc="#f0b27a", size=6.5)
        else:
            ion(ax, p[0], p[1], 0.85, r"$\mathrm{OH^-}$", fc="#c9d9f2", size=6.0)
    ax.text(11, 0.2, "Before: 5 " + chem("Fe^{3+}") + ", 12 " + chem("OH^-"), ha="center", va="top", fontsize=10.5)
    arrow(ax, (21.8, 10), (25.2, 10))
    box_of(ax, 26, 1, 46, 19.5)
    for k in range(nX):
        _fe_unit(ax, 29.0 + k * 4.6, 3.4)
    ion(ax, 36.0, 13.5, 1.0, r"$\mathrm{Fe^{3+}}$", fc="#f0b27a", size=6.5)
    ax.text(36, 0.2, "After: 4 " + chem("Fe(OH)3") + " in the solid, 1 " + chem("Fe^{3+}") + " left", ha="center",
            va="top", fontsize=10.5)
    ax.text(24, -2.3, "1 particle = 1 mmol; " + chem("Na^+") + " and " + chem("Cl^-") + " ions not shown", ha="center",
            va="top", fontsize=9.5)
    save(fig, "s08x")


V7 = [fig_e16, fig_e17, fig_e18, fig_e19, fig_a09, fig_a09x, fig_a10, fig_a10x, fig_a11, fig_a11x, fig_k09, fig_k09x,
      fig_k10, fig_k10x, fig_g08, fig_g10, lambda: fig_g10("g10x", opened=True), fig_t07, fig_t10,
      fig_t10x, fig_s07, fig_s08, fig_s08x]


ALL = [fig_e01, fig_e02, fig_e15, fig_e15x, lambda: fig_e03("e04", jump=True), fig_e05, fig_e06, fig_e07, fig_e08, fig_e09,
       fig_e10, fig_e11x, fig_e12, fig_e13, fig_a01, fig_a02x, fig_a03, fig_a04, fig_a05, fig_a07x, fig_a08,
       fig_k01, fig_k02, fig_k03_key, lambda: fig_k03("k03a", "C", "O"), lambda: fig_k03("k03b", "O", "O"),
       lambda: fig_k03("k03c", "C", "N"), lambda: fig_k03("k03d", "O", "N"), fig_k04x, fig_k05, fig_k06, fig_k08x,
       fig_g01, fig_g07, fig_g03, fig_g04, fig_g05, fig_g06, fig_t01, fig_t02, fig_t02x, fig_t03x,
       lambda: fig_t04("t04a", 57, 57), lambda: fig_t04("t04b", -57, 57), lambda: fig_t04("t04c", 176, 176),
       lambda: fig_t04("t04d", -176, 176), fig_t05, fig_t05x, fig_t06, fig_s01, fig_s02, fig_s06, fig_s04, fig_s05x]


def main():
    for f in ALL + V7:
        f()


if __name__ == "__main__":
    main()
