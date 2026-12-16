import csv, numpy as np
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Konu 1: ozgul rijitlik ve ozgul FPF dayanimi
r = list(csv.DictReader(open("konu1_kompozit/clt_sonuclar.csv")))
mats = list(dict.fromkeys(x["malzeme"] for x in r)); lays = list(dict.fromkeys(x["dizilim"] for x in r))
fig, ax = plt.subplots(1, 2, figsize=(13, 4.5)); wdt = 0.25
for i, m in enumerate(mats):
    sub = [x for x in r if x["malzeme"] == m]
    xs = np.arange(len(lays)) + (i-1)*wdt
    ax[0].bar(xs, [float(x["ozgul_Ex"]) for x in sub], wdt, label=m)
    ax[1].bar(xs, [float(x["ozgul_FPF_cekme"]) for x in sub], wdt, label=m)
for a, t in zip(ax, ["Özgül rijitlik Ex/ρ [MN·m/kg]", "Özgül FPF çekme dayanımı [kN·m/kg]"]):
    a.set_xticks(range(len(lays))); a.set_xticklabels([l.replace(" (kuazi-izotropik)", "\n(kuazi-izo)") for l in lays])
    a.set_title(t); a.grid(axis="y", alpha=.3)
ax[0].axhline(68.9e3/2700, ls="--", c="k", lw=1); ax[0].text(3.3, 68.9e3/2700+2, "Al 6061-T6", ha="right")
ax[1].axhline(276e3/2700, ls="--", c="k", lw=1); ax[1].text(3.3, 276e3/2700+5, "Al 6061-T6 (akma)", ha="right")
ax[0].legend(); plt.tight_layout(); plt.savefig("konu1_kompozit/ozgul_ozellikler.png", dpi=150)

# Konu 2: E - rho haritasi ve E^(1/2)/rho cizgisi
r = list(csv.DictReader(open("konu2_ashby/ashby_sonuclar.csv")))
fig, ax = plt.subplots(figsize=(7, 5))
for x in r:
    off = {"Al 6061-T6": (-70, -14), "Al 7075-T6": (6, 6)}.get(x["malzeme"], (5, 4))
    ax.scatter(float(x["rho"]), float(x["E_GPa"]), s=60); ax.annotate(x["malzeme"], (float(x["rho"]), float(x["E_GPa"])), xytext=off, textcoords="offset points", fontsize=9)
rho = np.logspace(3, 3.8, 50); C = np.sqrt(68.9)/2700
ax.plot(rho, (C*rho)**2, "k--", lw=1, label="E^(1/2)/ρ = Al 6061-T6 (eşit kütle çizgisi)")
ax.set(xscale="log", yscale="log", xlabel="Yoğunluk ρ [kg/m³]", ylabel="Elastisite modülü E [GPa]", title="Kiriş malzemesi seçimi (Ashby)")
ax.grid(alpha=.3, which="both"); ax.legend(loc="lower right"); plt.tight_layout(); plt.savefig("konu2_ashby/ashby_harita.png", dpi=150)
