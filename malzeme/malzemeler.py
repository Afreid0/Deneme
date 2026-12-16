"""Tek yonlu (UD) kompozit lamina ozellikleri.

Kaynak: A. K. Kaw, Mechanics of Composite Materials, 2nd ed., CRC Press, 2006,
Table 2.1 (degerler Tsai & Hahn, Introduction to Composite Materials, 1980'den).
NOT: Bildiriye koymadan once kitaptaki tabloyla tek tek karsilastirin.
Birimler: modul [GPa], dayanim [MPa], yogunluk [kg/m^3], Vf: lif hacim orani.
"""
LAMINA = {
    "Karbon/epoksi (T300/5208)": dict(E1=181.0, E2=10.30, v12=0.28, G12=7.17,
        Xt=1500, Xc=1500, Yt=40, Yc=246, S=68, rho=1590, Vf=0.70),
    "Cam/epoksi (Scotchply 1002)": dict(E1=38.6, E2=8.27, v12=0.26, G12=4.14,
        Xt=1062, Xc=610, Yt=31, Yc=118, S=72, rho=1800, Vf=0.45),
    "Bor/epoksi (B(4)/5505)": dict(E1=204.0, E2=18.50, v12=0.23, G12=5.59,
        Xt=1260, Xc=2500, Yt=61, Yc=202, S=67, rho=2000, Vf=0.50),
}
