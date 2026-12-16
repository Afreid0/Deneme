"""Klasik laminat teorisi (CLT): simetrik, dengeli laminatlarin efektif duzlem ici
ozellikleri ve Tsai-Wu ilk katman hasari (first-ply failure, FPF).

Yukleme durumlari: tek eksenli cekme Nx, tek eksenli basma -Nx, saf kayma Nxy.
"""
import sys, os, csv
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from malzemeler import LAMINA

T_PLY = 0.125e-3  # katman kalinligi [m] (tum malzemeler icin ayni alindi)
LAYUPS = {
    "[0]8": [0]*8,
    "[0/90]2s": [0, 90, 0, 90, 90, 0, 90, 0],
    "[±45]2s": [45, -45, 45, -45, -45, 45, -45, 45],
    "[0/±45/90]s (kuazi-izotropik)": [0, 45, -45, 90, 90, -45, 45, 0],
}

def Q_mat(m):
    E1, E2, v12, G12 = m["E1"]*1e9, m["E2"]*1e9, m["v12"], m["G12"]*1e9
    v21 = v12 * E2 / E1
    d = 1 - v12 * v21
    return np.array([[E1/d, v12*E2/d, 0], [v12*E2/d, E2/d, 0], [0, 0, G12]])

def T_mats(th):
    c, s = np.cos(np.radians(th)), np.sin(np.radians(th))
    T = np.array([[c*c, s*s, 2*s*c], [s*s, c*c, -2*s*c], [-s*c, s*c, c*c-s*s]])  # gerilme donusumu
    R = np.diag([1, 1, 2])
    Te = R @ T @ np.linalg.inv(R)  # muhendislik birim sekil degistirme donusumu
    return T, Te

def Qbar(Q, th):
    T, Te = T_mats(th)
    return np.linalg.inv(T) @ Q @ Te

def tsai_wu_factor(m, s):
    """Katman eksenindeki gerilme s=(s1,s2,t12) [Pa] icin hasar yuk carpani R (R*s hasar)."""
    Xt, Xc, Yt, Yc, S = (m[k]*1e6 for k in ["Xt", "Xc", "Yt", "Yc", "S"])
    F1, F2 = 1/Xt - 1/Xc, 1/Yt - 1/Yc
    F11, F22, F66 = 1/(Xt*Xc), 1/(Yt*Yc), 1/S**2
    F12 = -0.5*np.sqrt(F11*F22)
    a = F11*s[0]**2 + F22*s[1]**2 + F66*s[2]**2 + 2*F12*s[0]*s[1]
    b = F1*s[0] + F2*s[1]
    if a <= 0:
        return np.inf if b <= 0 else 1/b
    return (-b + np.sqrt(b*b + 4*a)) / (2*a)

def analyze(m, layup):
    Q = Q_mat(m)
    n = len(layup); h = n*T_PLY
    A = sum(Qbar(Q, th)*T_PLY for th in layup)
    a = np.linalg.inv(A)
    Ex, Ey, Gxy = 1/(h*a[0, 0]), 1/(h*a[1, 1]), 1/(h*a[2, 2])
    vxy = -a[0, 1]/a[0, 0]
    res = dict(Ex=Ex/1e9, Ey=Ey/1e9, Gxy=Gxy/1e9, vxy=vxy)
    # FPF: birim yuk icin laminat sekil degistirmesi -> her katmanda gerilme -> min R
    for name, N in {"cekme": [1, 0, 0], "basma": [-1, 0, 0], "kayma": [0, 0, 1]}.items():
        eps = a @ np.array(N, float)  # N/m basina
        Rmin, crit = np.inf, None
        for th in set(layup):
            T, Te = T_mats(th)
            s12 = Q @ (Te @ eps)
            R = tsai_wu_factor(m, s12)
            if R < Rmin: Rmin, crit = R, th
        res[f"FPF_{name}_MPa"] = Rmin/h/1e6  # ortalama laminat gerilmesi [MPa]
        res[f"kritik_{name}"] = crit
    return res

def main():
    out = os.path.join(os.path.dirname(__file__), "clt_sonuclar.csv")
    rows = []
    for mn, m in LAMINA.items():
        for ln, lay in LAYUPS.items():
            r = analyze(m, lay)
            r.update(malzeme=mn, dizilim=ln, rho=m["rho"],
                     ozgul_Ex=r["Ex"]*1e3/m["rho"],          # MN*m/kg = GPa/(t/m^3)
                     ozgul_FPF_cekme=r["FPF_cekme_MPa"]*1e3/m["rho"])  # kN*m/kg
            rows.append(r)
    keys = ["malzeme", "dizilim", "rho", "Ex", "Ey", "Gxy", "vxy", "ozgul_Ex",
            "FPF_cekme_MPa", "kritik_cekme", "FPF_basma_MPa", "kritik_basma",
            "FPF_kayma_MPa", "kritik_kayma", "ozgul_FPF_cekme"]
    with open(out, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=keys); w.writeheader()
        for r in rows: w.writerow({k: (round(r[k], 3) if isinstance(r[k], float) else r[k]) for k in keys})
    return rows

if __name__ == "__main__":
    for r in main():
        print(f"{r['malzeme'][:12]:12s} {r['dizilim']:30s} Ex={r['Ex']:7.1f} Ey={r['Ey']:6.1f} Gxy={r['Gxy']:5.1f} "
              f"vxy={r['vxy']:.3f} Ex/rho={r['ozgul_Ex']:6.1f} FPF(c/b/k)={r['FPF_cekme_MPa']:6.0f}/{r['FPF_basma_MPa']:6.0f}/{r['FPF_kayma_MPa']:5.0f} MPa")
