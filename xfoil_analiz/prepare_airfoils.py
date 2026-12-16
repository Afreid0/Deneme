"""UIUC koordinatlarini (aerosandbox veritabani) 239 noktaya yeniden panelle."""
import aerosandbox as asb
for n in ["naca4412", "clarky", "e387", "sd7037"]:
    asb.Airfoil(n).repanel(n_points_per_side=120).write_dat(f"airfoils/{n}_rp.dat")
