"""Polarlardan ozet metrikleri cikarir ve grafik cizer."""
import csv, glob, os
import numpy as np
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt

NAMES = {"naca4412": "NACA 4412", "clarky": "Clark Y", "e387": "Eppler E387", "sd7037": "SD7037"}
RES = [100, 200, 300]
ALL = [a / 2 for a in range(-8, 33)]

def load(n, re):
    with open(f"polars/{n}_Re{re}k.csv") as f:
        r = list(csv.DictReader(f))
    return {k: np.array([float(x[k]) for x in r]) for k in ["alpha", "CL", "CD", "CM"]}

rows = []
for n in NAMES:
    for re in RES:
        p = load(n, re)
        ld = p["CL"] / p["CD"]
        pos = p["CL"] > 0
        end = np.where(pos, np.clip(p["CL"], 0, None) ** 1.5 / p["CD"], 0)
        i_clmax, i_ld, i_end = p["CL"].argmax(), ld.argmax(), end.argmax()
        missing = sorted(set(ALL) - set(p["alpha"].tolist()))
        # CL hala artarken polar bittiyse perdovites yakalanmamistir: CLmax yalnizca alt sinir.
        stall = "evet" if i_clmax < len(p["CL"]) - 1 else "hayir (alt sinir)"
        rows.append(dict(profil=NAMES[n], Re=f"{re}k", stall_yakalandi=stall,
            CLmax=round(p["CL"][i_clmax], 3), a_CLmax=p["alpha"][i_clmax],
            LD_max=round(ld[i_ld], 1), a_LDmax=p["alpha"][i_ld], CL_at_LDmax=round(p["CL"][i_ld], 3),
            END_max=round(end[i_end], 1), a_ENDmax=p["alpha"][i_end],
            CDmin=round(p["CD"].min(), 5), CL0=round(float(np.interp(0, p["alpha"], p["CL"])), 3),
            CM0=round(float(np.interp(0, p["alpha"], p["CM"])), 4),
            yakinsamayan=" ".join(f"{m:g}" for m in missing)))

with open("ozet_tablo.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
for r in rows: print(r)

fig, ax = plt.subplots(1, 3, figsize=(15, 4.5))
for n, lab in NAMES.items():
    p = load(n, 200)
    ax[0].plot(p["alpha"], p["CL"], ".-", label=lab)
    ax[1].plot(p["CD"], p["CL"], ".-", label=lab)
    ax[2].plot(p["alpha"], p["CL"] / p["CD"], ".-", label=lab)
ax[0].set(xlabel="α [°]", ylabel="C_L", title="Taşıma eğrisi, Re = 2×10⁵")
ax[1].set(xlabel="C_D", ylabel="C_L", title="Sürükleme poları, Re = 2×10⁵")
ax[2].set(xlabel="α [°]", ylabel="C_L / C_D", title="Taşıma/sürükleme, Re = 2×10⁵")
for a in ax: a.grid(alpha=.3); a.legend()
plt.tight_layout(); plt.savefig("polar_Re200k.png", dpi=150)
