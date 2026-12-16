/* Debian xfoil, gfortran -ffpe-trap ile derlenmis; program basinda cagrilan
   _gfortran_set_fpe'yi etkisizlestirerek kayan nokta tuzagini kapatir. */
void _gfortran_set_fpe(int val) { (void)val; }
