"""Kucuk bir IHA kanat kirisi (spar) icin malzeme secimi.

1) Ashby malzeme indeksleri (M. F. Ashby, Materials Selection in Mechanical Design):
   - rijitlik sinirli hafif kiris (kesit serbest olceklenir): M = E^(1/2)/rho
   - dayanim sinirli hafif kiris:                             M = sigma^(2/3)/rho
   - rijitlik sinirli panel (kaplama, kalinlik serbest):      M = E^(1/3)/rho
2) Ornek boyutlandirma (VARSAYIMSAL tasarim durumu, asagida tanimli):
   sabit dis capli ince cidarli boru kiris, ankastre konsol, yayili yuk.

Metal verileri: ASM Aerospace Specification Metals / MatWeb tipik degerleri
(Al 6061-T6, Al 7075-T6, Ti-6Al-4V tavli). Bildiriye koymadan dogrulayin.
Kompozit verileri: ../konu1_kompozit/clt.py (CLT, Tsai-Wu ilk katman hasari).
"""
import sys, os, csv
import numpy as np
from scipy.optimize import brentq
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, os.path.join(HERE, "..", "konu1_kompozit"))
from malzemeler import LAMINA
import clt

MAT = {  # E [GPa], sigma [MPa] (metal: akma; kompozit: min(FPF cekme, FPF basma)), rho [kg/m3]
    "Al 6061-T6": dict(E=68.9, sig=276, rho=2700),
    "Al 7075-T6": dict(E=71.7, sig=503, rho=2810),
    "Ti-6Al-4V": dict(E=113.8, sig=880, rho=4430),
}
for mn, short in [("Karbon/epoksi (T300/5208)", "CFRP"), ("Cam/epoksi (Scotchply 1002)", "GFRP")]:
    for ln, lab in [("[0]8", "[0]"), ("[0/±45/90]s (kuazi-izotropik)", "kuazi-izo")]:
        r = clt.analyze(LAMINA[mn], clt.LAYUPS[ln])
        MAT[f"{short} {lab}"] = dict(E=r["Ex"], sig=min(r["FPF_cekme_MPa"], r["FPF_basma_MPa"]), rho=LAMINA[mn]["rho"])

# --- Varsayimsal tasarim durumu ---
MTOW = 5.0      # kg, kalkis kutlesi
N_LOAD = 4.0    # limit yuk carpani
L = 1.0         # m, yari aciklik (ankastre konsol)
D = 0.020       # m, boru dis capi (sabit, hazir boru olculeri)
DEFL = 0.05     # tip sehimi siniri, yari acikligin %5'i
SF = 1.5        # emniyet katsayisi
T_MIN = 0.5e-3  # m, uretilebilir en kucuk cidar kalinligi
w = MTOW*9.81*N_LOAD/2/L   # N/m, yari kanatta duzgun yayili yuk (basitlestirme)
M_root = w*L**2/2

def I_tube(t): return np.pi/64*(D**4 - (D-2*t)**4)

def size(m):
    E, sig = m["E"]*1e9, m["sig"]*1e6/SF
    def solve(f):
        tmax = D/2*0.999
        return brentq(f, 1e-6, tmax) if f(tmax) < 0 else np.nan  # nan: dolu cubuk bile yetmiyor
    t_stiff = solve(lambda t: w*L**4/(8*E*I_tube(t)) - DEFL*L)
    t_str = solve(lambda t: M_root*(D/2)/I_tube(t) - sig)
    if np.isnan(t_stiff) or np.isnan(t_str):
        return t_stiff, t_str, np.nan, "D=20 mm ile saglanamaz", np.nan
    t = max(t_stiff, t_str, T_MIN)
    gov = "rijitlik" if t == t_stiff else ("dayanim" if t == t_str else "min. kalinlik")
    mass = m["rho"]*np.pi/4*(D**2 - (D-2*t)**2)*L
    return t_stiff, t_str, t, gov, mass

rows = []
ref = MAT["Al 6061-T6"]
for n, m in MAT.items():
    M1 = np.sqrt(m["E"])/m["rho"]*1e3; M2 = m["sig"]**(2/3)/m["rho"]*1e3; M3 = m["E"]**(1/3)/m["rho"]*1e3
    ts, tst, t, gov, mass = size(m)
    rows.append(dict(malzeme=n, E_GPa=m["E"], sigma_MPa=m["sig"], rho=m["rho"],
        M_kiris_rijit=M1, M_kiris_dayanim=M2, M_panel_rijit=M3,
        bagil_kutle_kiris_rijit=(np.sqrt(ref["E"])/ref["rho"])/(np.sqrt(m["E"])/m["rho"]),
        bagil_kutle_panel=(ref["E"]**(1/3)/ref["rho"])/(m["E"]**(1/3)/m["rho"]),
        t_rijitlik_mm=ts*1e3, t_dayanim_mm=tst*1e3, t_secilen_mm=t*1e3, belirleyici=gov, kutle_g=mass*1e3))

with open(os.path.join(HERE, "ashby_sonuclar.csv"), "w", newline="") as f:
    wr = csv.DictWriter(f, fieldnames=rows[0].keys()); wr.writeheader()
    for r in rows: wr.writerow({k: (round(v, 4) if isinstance(v, float) else v) for k, v in r.items()})

print(f"w = {w:.1f} N/m, M_kok = {M_root:.1f} N·m")
for r in rows:
    print(f"{r['malzeme']:15s} E={r['E_GPa']:6.1f} s={r['sigma_MPa']:5.0f} rho={r['rho']:5d} | "
          f"E^.5/rho={r['M_kiris_rijit']:.2f} s^.67/rho={r['M_kiris_dayanim']:.2f} E^.33/rho={r['M_panel_rijit']:.2f} | "
          f"bagil kutle kiris={r['bagil_kutle_kiris_rijit']:.2f} panel={r['bagil_kutle_panel']:.2f} | "
          f"t: rij={r['t_rijitlik_mm']:.3f} day={r['t_dayanim_mm']:.3f} -> {r['t_secilen_mm']:.3f} mm ({r['belirleyici']}) kutle={r['kutle_g']:.1f} g")
