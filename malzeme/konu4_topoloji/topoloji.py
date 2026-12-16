"""IHA motor baglanti braketi icin 2B topoloji optimizasyonu (SIMP yontemi).

Yontem: Andreassen ve ark. (2011) "Efficient topology optimization in MATLAB using 88 lines
of code" (Struct. Multidisc. Optim. 43:1-16) algoritmasinin Python uyarlamasi:
yogunluk filtresi, optimallik kriteri (OC) guncellemesi, SIMP cezasi p = 3.
(Atif bilgisini gondermeden once dogrulayin.)

Problem: Sol kenari govdeye baglanan (ankastre) dikdortgen plaka, sag kenar ortasindan
asagi yonde motor yuku. Sonuclar boyutsuzdur (E0 = 1, F = 1): malzemeden bagimsiz olarak
ayni kutlede rijitlik karsilastirmasi verir.
Durustluk icin: optimize edilen tasarim 0,5 esiginde 0-1 (dolu/bos) hale getirilip uyum
(compliance) yeniden hesaplanir; 3B yaziciyla basilacak sekil budur.
"""
import os, json
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
HERE = os.path.dirname(os.path.abspath(__file__))

NELX, NELY = 120, 60
PENAL, RMIN, E0, EMIN, NU = 3.0, 2.0, 1.0, 1e-9, 0.3

def KE_mat():
    k = np.array([1/2-NU/6, 1/8+NU/8, -1/4-NU/12, -1/8+3*NU/8, -1/4+NU/12, -1/8-NU/8, NU/6, 1/8-3*NU/8])
    return E0/(1-NU**2)*np.array([
        [k[0],k[1],k[2],k[3],k[4],k[5],k[6],k[7]], [k[1],k[0],k[7],k[6],k[5],k[4],k[3],k[2]],
        [k[2],k[7],k[0],k[5],k[6],k[3],k[4],k[1]], [k[3],k[6],k[5],k[0],k[7],k[2],k[1],k[4]],
        [k[4],k[5],k[6],k[7],k[0],k[1],k[2],k[3]], [k[5],k[4],k[3],k[2],k[1],k[0],k[7],k[6]],
        [k[6],k[3],k[4],k[1],k[2],k[7],k[0],k[5]], [k[7],k[2],k[1],k[4],k[3],k[6],k[5],k[0]]])
KE = KE_mat()
ndof = 2*(NELX+1)*(NELY+1)
edofMat = np.zeros((NELX*NELY, 8), dtype=int)
for elx in range(NELX):
    for ely in range(NELY):
        el = ely + elx*NELY
        n1 = (NELY+1)*elx + ely; n2 = (NELY+1)*(elx+1) + ely
        edofMat[el] = [2*n1+2, 2*n1+3, 2*n2+2, 2*n2+3, 2*n2, 2*n2+1, 2*n1, 2*n1+1]
iK = np.kron(edofMat, np.ones((8, 1))).flatten(); jK = np.kron(edofMat, np.ones((1, 8))).flatten()
# yukleme ve mesnet: sol kenar ankastre, sag kenar ortasina asagi birim kuvvet
F = np.zeros(ndof); F[2*((NELY+1)*NELX + NELY//2) + 1] = -1.0
fixed = np.arange(0, 2*(NELY+1))
free = np.setdiff1d(np.arange(ndof), fixed)
# yogunluk filtresi
H = np.zeros((NELX*NELY, NELX*NELY)); 
ii, jj, vv = [], [], []
r = int(np.ceil(RMIN))-1
for i1 in range(NELX):
    for j1 in range(NELY):
        e1 = i1*NELY + j1
        for i2 in range(max(i1-r, 0), min(i1+r+1, NELX)):
            for j2 in range(max(j1-r, 0), min(j1+r+1, NELY)):
                w = RMIN - np.hypot(i1-i2, j1-j2)
                if w > 0: ii.append(e1); jj.append(i2*NELY + j2); vv.append(w)
Hs = coo_matrix((vv, (ii, jj)), shape=(NELX*NELY, NELX*NELY)).tocsr()
Hsum = np.asarray(Hs.sum(1)).ravel()

def fe(xPhys, penal=PENAL):
    sK = (KE.flatten()[None, :]*(EMIN + xPhys[:, None]**penal*(E0-EMIN))).flatten()
    K = coo_matrix((sK, (iK, jK)), shape=(ndof, ndof)).tocsc()
    U = np.zeros(ndof); U[free] = spsolve(K[free][:, free], F[free])
    ce = np.einsum("ij,jk,ik->i", U[edofMat], KE, U[edofMat])
    return U, ce, float(((EMIN + xPhys**penal*(E0-EMIN))*ce).sum())

def optimize(volfrac, maxit=300, tol=0.01):
    x = volfrac*np.ones(NELX*NELY); xPhys = x.copy()
    for it in range(maxit):
        U, ce, c = fe(xPhys)
        dc = -PENAL*xPhys**(PENAL-1)*(E0-EMIN)*ce; dv = np.ones_like(x)
        dc = np.asarray(Hs @ (dc/Hsum)); dv = np.asarray(Hs @ (dv/Hsum))
        l1, l2, move = 0, 1e9, 0.2
        while (l2-l1)/(l1+l2) > 1e-3:
            lmid = 0.5*(l1+l2)
            xnew = np.clip(x*np.sqrt(np.maximum(-dc/dv/lmid, 0)), np.maximum(0, x-move), np.minimum(1, x+move))
            xPhys_new = np.asarray(Hs @ xnew)/Hsum
            if xPhys_new.mean() > volfrac: l1 = lmid
            else: l2 = lmid
        change = np.abs(xnew-x).max(); x = xnew; xPhys = xPhys_new
        if change < tol: break
    return xPhys, c, it+1

if __name__ == "__main__":
    _, _, C_solid = fe(np.ones(NELX*NELY))
    res = {"C_dolu_plaka": C_solid}
    shapes = {}
    for vf in [0.2, 0.3, 0.4, 0.5]:
        xPhys, c, nit = optimize(vf)
        xb = (xPhys > 0.5).astype(float)
        _, _, c_bin = fe(xb)
        gray = float(np.mean((xPhys > 0.1) & (xPhys < 0.9)))
        C_thin = C_solid/xb.mean()   # ayni kutlede, kalinligi azaltilmis dolu plaka (rijitlik ~ kalinlik)
        res[f"V={vf}"] = dict(iterasyon=nit, C_opt=c, C_ikili=c_bin, ikili_hacim=float(xb.mean()),
            gri_oran=gray, C_ince_plaka_ayni_kutle=C_thin,
            rijitlik_kazanci_ince_plakaya_gore=C_thin/c_bin,
            rijitlik_orani_dolu_plakaya_gore=C_solid/c_bin,
            ozgul_rijitlik_orani_dolu_plakaya_gore=(C_solid/c_bin)/xb.mean())
        shapes[vf] = xb
        print(vf, {k: round(v, 4) if isinstance(v, float) else v for k, v in res[f'V={vf}'].items()})
    json.dump(res, open(os.path.join(HERE, "topoloji_sonuclar.json"), "w"), indent=1)
    fig, ax = plt.subplots(2, 2, figsize=(10, 5.5))
    for a, (vf, xb) in zip(ax.flat, shapes.items()):
        a.imshow(-xb.reshape(NELX, NELY).T, cmap="gray", interpolation="none")
        r = res[f"V={vf}"]
        a.set_title(f"Hacim oranı %{int(vf*100)} → aynı kütlede ince plakaya göre {r['rijitlik_kazanci_ince_plakaya_gore']:.1f} kat rijit", fontsize=9)
        a.annotate("", xy=(NELX-1, NELY//2+12), xytext=(NELX-1, NELY//2), arrowprops=dict(color="r", width=2))
        a.axvline(-0.5, color="b", lw=4); a.axis("off")
    plt.suptitle("İHA motor braketi topoloji optimizasyonu (sol kenar gövdeye bağlı, kırmızı ok: motor yükü)")
    plt.tight_layout(); plt.savefig(os.path.join(HERE, "topoloji_sekiller.png"), dpi=150)
