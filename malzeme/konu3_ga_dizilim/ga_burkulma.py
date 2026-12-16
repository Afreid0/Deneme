"""Kompozit kanat kaplama panelinde katman dizilimi optimizasyonu (burkulma).

Problem: Dort kenari basit mesnetli dikdortgen panel, duzlem ici basma Nx ve Ny = k*Nx.
Laminat: T300/5208, 48 katman, simetrik ve dengeli. Tasarim degiskeni: yari laminattaki
12 adet iki katmanli yigin, her biri {0_2, ±45, 90_2}. Olasi dizilim sayisi 3^12 = 531 441.

Burkulma yuk carpani (D16 = D26 = 0 kabulu; dengeli ±45 yiginlarda bu terimler kucuktur):
  lambda(m,n) = pi^2 [D11 (m/a)^4 + 2(D12 + 2 D66)(m/a)^2 (n/b)^2 + D22 (n/b)^4]
                / [(m/a)^2 Nx + (n/b)^2 Ny],   lambda_b = min_{m,n} lambda
Yontem kaynagi: Le Riche & Haftka (1993), AIAA Journal 31(5) — GA ile burkulma icin dizilim
optimizasyonu. (Atif bilgisini gondermeden once dogrulayin.)

Dogrulama: GA sonucu, tum 531 441 dizilimin taranmasiyla (kapsamli arama) bulunan global
optimumla karsilastirilir.
"""
import sys, os, itertools, json
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..")); sys.path.insert(0, os.path.join(HERE, "..", "konu1_kompozit"))
from malzemeler import LAMINA
import clt

M = LAMINA["Karbon/epoksi (T300/5208)"]
T = clt.T_PLY                    # 0.125 mm
N_STACK = 12                     # yari laminatta 12 yigin -> 48 katman
A_LEN, B_LEN = 0.508, 0.254      # m, panel boyutlari (a/b = 2)
NX = 175e3                       # N/m basma yuku (= 175 N/mm)
CASES = {"Nx (Ny=0)": 0.0, "Ny = 0,25 Nx": 0.25, "Ny = 0,5 Nx": 0.5}
STACKS = {0: [0, 0], 1: [45, -45], 2: [90, 90]}
LABEL = {0: "0₂", 1: "±45", 2: "90₂"}

Q = clt.Q_mat(M)
QB = {th: clt.Qbar(Q, th) for th in (0, 45, -45, 90)}

def D_of(code):
    """code: dis yuzeyden orta duzleme yigin kodlari (uzunluk 12). Simetrik laminat D matrisi."""
    plies = [p for c in code for p in STACKS[c]]       # dis -> ic, 24 katman (yari)
    h = 2*len(plies)*T
    D = np.zeros((3, 3))
    z_top = h/2
    for k, th in enumerate(plies):
        z1 = z_top - k*T; z0 = z1 - T
        D += 2 * QB[th] * (z1**3 - z0**3) / 3            # simetrik: iki yari
    return D

MIN_STACK = 2  # %10 kurali: 0₂, ±45, 90₂ yiginlarinin her biri en az 2 (12 yiginda >= %10)
RULE = False   # ana programda acilip kapatilir

def feasible(code):
    return all(np.count_nonzero(np.asarray(code) == c) >= MIN_STACK for c in range(3))

def lam_b(D, k):
    best = np.inf
    for m in range(1, 6):
        for n in range(1, 6):
            am, bn = (m/A_LEN)**2, (n/B_LEN)**2
            num = np.pi**2 * (D[0,0]*am**2 + 2*(D[0,1] + 2*D[2,2])*am*bn + D[1,1]*bn**2)
            den = am*NX + bn*k*NX
            best = min(best, num/den)
    return best

# --- D matrisini dogrusal sekilde hizli hesaplamak icin: D = sum_i w_i * Qbar_stack(c_i)
h = 2*N_STACK*2*T
QS = {c: sum(QB[th] for th in STACKS[c])/2 for c in STACKS}   # yigin ortalama Qbar
# her yiginin (2 katman) z^3 agirligi
W = []
for i in range(N_STACK):
    z1 = h/2 - i*2*T; z0 = z1 - 2*T
    W.append(2*(z1**3 - z0**3)/3)
W = np.array(W)
def D_fast(code):
    return sum(W[i]*QS[c] for i, c in enumerate(code))

def exhaustive(k):
    """Tum 3^12 dizilimi vektorel tara."""
    codes = np.array(list(itertools.product(range(3), repeat=N_STACK)), dtype=np.int8)
    Qarr = np.stack([QS[0], QS[1], QS[2]])                  # (3,3,3)
    D = np.einsum("i,nijk->njk", W, Qarr[codes])            # (N,3,3)
    best = np.full(len(codes), np.inf)
    for m in range(1, 6):
        for n in range(1, 6):
            am, bn = (m/A_LEN)**2, (n/B_LEN)**2
            num = np.pi**2 * (D[:,0,0]*am**2 + 2*(D[:,0,1] + 2*D[:,2,2])*am*bn + D[:,1,1]*bn**2)
            best = np.minimum(best, num/(am*NX + bn*k*NX))
    if RULE:
        ok = np.all([(codes == c).sum(1) >= MIN_STACK for c in range(3)], axis=0)
        best = np.where(ok, best, -np.inf)
    i = best.argmax()
    return codes[i], best[i], len(codes)

def ga(k, pop=40, gens=100, pc=0.9, pm=0.05, seed=0):
    rng = np.random.default_rng(seed)
    P = rng.integers(0, 3, (pop, N_STACK))
    cache = {}
    def fit(c):
        key = tuple(c)
        if key not in cache:
            v = lam_b(D_fast(c), k)
            if RULE and not feasible(c): v *= 0.5   # ceza: kurali ihlal eden cozumleri bastir
            cache[key] = v
        return cache[key]
    hist = []
    for g in range(gens):
        f = np.array([fit(c) for c in P])
        hist.append(f.max())
        elite = P[f.argmax()].copy()
        # turnuva secimi
        def pick():
            i, j = rng.integers(0, pop, 2); return P[i] if f[i] > f[j] else P[j]
        NP = [elite]
        while len(NP) < pop:
            a, b = pick().copy(), pick().copy()
            if rng.random() < pc:
                cut = rng.integers(1, N_STACK); a[cut:], b[cut:] = b[cut:].copy(), a[cut:].copy()
            for c in (a, b):
                mask = rng.random(N_STACK) < pm
                c[mask] = rng.integers(0, 3, mask.sum())
                # yigin degistirme (permutasyon) operatoru
                if rng.random() < 0.3:
                    i, j = rng.integers(0, N_STACK, 2); c[i], c[j] = c[j], c[i]
                NP.append(c)
        P = np.array(NP[:pop])
    f = np.array([fit(c) for c in P])
    return P[f.argmax()], f.max(), len(cache), hist

def baseline(name):
    if name == "kuazi-izotropik [0₂/±45/90₂]": return [0, 1, 2]*4
    if name == "[±45]": return [1]*12
    if name == "[0₂/90₂]": return [0, 2]*6
    if name == "[0₂]": return [0]*12

def fmt(code): return "[" + "/".join(LABEL[c] for c in code) + "]s"

if __name__ == "__main__":
    # kontrol: hizli D ile tam D ayni mi
    c = [0, 1, 2, 1, 0, 2, 1, 1, 0, 2, 2, 0]
    # Hizli D, ±45 yiginini ortalama alir: D11, D12, D22, D66 tam esit, yalniz D16/D26 dusurulur.
    Df, Dt = D_of(c), D_of(c)
    Df = D_fast(c)
    for (i, j) in [(0,0), (0,1), (1,1), (2,2)]:
        assert abs(Df[i,j]-Dt[i,j]) < 1e-9*abs(Dt[i,j]), "D matrisi tutarsiz"
    res = {}
    for rule in (False, True):
        RULE = rule
        for case0, k in CASES.items():
            case = case0 + (" | %10 kurali" if rule else " | kisitsiz")
            ex_code, ex_val, n_all = exhaustive(k)
            runs = [ga(k, seed=s) for s in range(10)]
            hits = sum(abs(r[1]-ex_val)/ex_val < 1e-9 for r in runs)
            evals = [r[2] for r in runs]
            best_run = max(runs, key=lambda r: r[1])
            base = {b: lam_b(D_fast(baseline(b)), k) for b in ["kuazi-izotropik [0₂/±45/90₂]", "[±45]", "[0₂/90₂]", "[0₂]"]}
            Dt = D_of(ex_code)
            res[case] = dict(global_optimum=fmt(ex_code), lambda_opt=round(ex_val, 4),
                ga_best=fmt(best_run[0]), ga_lambda=round(best_run[1], 4),
                ga_basari=f"{hits}/10", ga_ort_degerlendirme=int(np.mean(evals)),
                taranan_oran_yuzde=round(100*np.mean(evals)/n_all, 3),
                tabanlar={b: round(v, 4) for b, v in base.items()},
                kazanc_kuazi_izo_yuzde=round(100*(ex_val/base["kuazi-izotropik [0₂/±45/90₂]"]-1), 1),
                ga_ort_optimuma_oran=round(float(np.mean([r[1] for r in runs]))/ex_val, 4), ga_en_kotu_oran=round(min(r[1] for r in runs)/ex_val, 4),
                D16_D11_orani=round(abs(Dt[0,2])/Dt[0,0], 4), D26_D22_orani=round(abs(Dt[1,2])/Dt[1,1], 4))
    json.dump(res, open(os.path.join(HERE, "ga_sonuclar.json"), "w"), ensure_ascii=False, indent=1)
