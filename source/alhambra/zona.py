"""Límites del punto 51, confirmados con los nombres de fotos de calle: La Alhambra (Diagonal 109 a la 116), Malibú (116 a
la Calle 122) y El Batán con el Recreo de los Frailes (122 a la 127), de la Autopista Norte a la Carrera 55."""
from shapely.geometry import Polygon
BARRIO=Polygon([(-2700,-2560),(-2100,-2745),(-1700,-2795),(-1640,-2700),(-1500,-2300),(-1420,-2080),(-1420,-1900),(-1400,-1690),(-1520,-1605),(-1750,-1548),(-1870,-1545),(-2025,-1500),(-2110,-1510),(-2190,-1535),(-2460,-1690),(-2620,-1760),(-2595,-1900),(-2600,-2050),(-2685,-2300)])
CELDAS=[f'{i}_{j}' for i in range(-11,-4) for j in range(-12,-4)]
def barrio(x,z):
    """La 116 y la Calle 122 van casi rectas: x*.31+z crece hacia el sur."""
    k=z+.317*x
    return 'alhambra' if k>-2508 else 'malibu' if k>-2903 else 'batan'
