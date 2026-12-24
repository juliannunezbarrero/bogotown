"""Límites de cada parte de Niza, en metros del juego, y sus celdas."""
from shapely.geometry import Polygon,box
# Niza Antigua (Niza Sur I a III, años sesenta): de la Av. 127 a la Calle 118 y de la Carrera 71D a la Av. Suba.
ANTIGUA=Polygon([(-4225,-1880),(-3590,-2310),(-3115,-1675),(-3118,-1600),(-3400,-1515),(-3600,-1445),(-3800,-1395),(-3940,-1395)])
# Racimos de la Carrera 58, la Carrera 57 y la Calle 125A: patios cerrados con talanquera y jardines por detrás.
RACIMO=Polygon([(-3490,-2400),(-3440,-2446),(-3235,-2530),(-2975,-2500),(-2785,-2440),(-2785,-2262),(-2920,-2262),(-3235,-2128),(-3400,-2120),(-3475,-2225),(-3530,-2305)])
# Niza VIII: de la Av. 127 a la Calle 127D y de la Carrera 58 al canal.
OCHO=Polygon([(-3560,-2655),(-3330,-2735),(-3060,-2850),(-2990,-2860),(-2905,-2590),(-3020,-2555),(-3480,-2540)])
# Las Villas, sólo el borde que toca Niza VIII: hileras pintadas con ventana corrida y portón sobre el andén.
VILLAS=box(-3712,-2803,-2944,-2547).difference(OCHO)
# Niza Norte: casas blancas de teja entre la Calle 128 y la Calle 128A.
NORTE=Polygon([(-4275,-2715),(-4230,-2722),(-3985,-2745),(-3895,-2612),(-3930,-2560),(-4240,-2530),(-4262,-2600)])
