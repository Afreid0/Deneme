"""XFOIL polar taramasi: 4 profil x 3 Reynolds sayisi, Ncrit = 9.

Yontem notlari:
- Koordinatlar aerosandbox paketindeki UIUC veritabani kopyasindan alinip
  aerosandbox ile kenar basina 120 noktaya (toplam 239, kosinus) yeniden panellendi
  (prepare_airfoils.py).
- Debian xfoil 6.99 derlemesi -ffpe-trap ile geldigi icin kayan nokta tuzagi
  nofpe.so (LD_PRELOAD) ile kapatiliyor; boylece standart ASEQ surekliligi
  (bir onceki acinin cozumu sonraki icin baslangic) kullanilabiliyor.
- 0 dereceden yukari (16 dereceye) ve 0 dereceden asagi (-4 dereceye) 0.25 derece
  adimla taranir. XFOIL polar dosyasina yalnizca yakinsamis noktalari yazar.
"""
import subprocess, os

PROFILES = ["naca4412", "clarky", "e387", "sd7037"]
RES = [100_000, 200_000, 300_000]
NCRIT = 9
ENV = dict(os.environ, LD_PRELOAD=os.path.abspath("nofpe.so"))

def run(name, re_):
    raw = f"polars/{name}_Re{re_//1000}k.pol"
    if os.path.exists(raw): os.remove(raw)
    cmds = f"""PLOP
G F

LOAD airfoils/{name}_rp.dat
OPER
VPAR
N {NCRIT}

VISC {re_}
ITER 300
PACC
{raw}

ASEQ 0 16 0.25
INIT
ASEQ -0.25 -4 -0.25
PACC

QUIT
"""
    try:
        subprocess.run(["xfoil"], input=cmds, text=True, capture_output=True, timeout=180, env=ENV)
    except subprocess.TimeoutExpired:
        # FPE tuzagi kapaliyken XFOIL nadiren NaN dongusune girer; o ana kadar
        # PACC ile yazilmis yakinsamis noktalar korunur.
        print(f"  uyari: {name} Re={re_} zaman asimi, kismi polar kullaniliyor")
    # .pol -> sirali .csv
    rows = []
    for line in open(raw):
        p = line.split()
        if len(p) >= 5:
            try: rows.append(tuple(map(float, p[:5])))
            except ValueError: pass
    rows = sorted(set(rows))
    with open(raw.replace(".pol", ".csv"), "w") as f:
        f.write("alpha,CL,CD,CDp,CM\n")
        for r in rows: f.write(",".join(f"{v:g}" for v in r) + "\n")
    return raw, len(rows)

if __name__ == "__main__":
    import sys
    todo = sys.argv[1:] or PROFILES
    for n in todo:
        for r in RES:
            print(*run(n, r), "/ 81 nokta yakinsadi")
