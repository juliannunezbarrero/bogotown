# Genera dist/marcaSantaAna.svg: rótulos del Centro Comercial Santa Ana.
# El nombre se traza con curvas de Bézier enlazadas, en cursiva de pincel,
# como en los letreros de la Avenida 9 y de la Carrera 8. No usa fuentes del
# sistema para el nombre; los subtítulos en versales sí usan sans-serif.
#   ../.venv/bin/python source/marca_santaAna.py
from pathlib import Path

# Glifos con la línea base en y=0, altura de x en -58 y mayúsculas en -122.
# Cada glifo: (ancho, entrada, trazos). La entrada es el punto al que llega
# el enlace desde la letra anterior; None empieza un trazo nuevo.
G = {
 'S': (64, None, ['M60,-104 C54,-122 14,-124 14,-96 C14,-68 62,-70 58,-34 C55,-4 18,2 4,-16']),
 'A': (78, None, ['M2,0 C16,-30 38,-96 58,-124 C58,-84 60,-36 66,-2',
                  'M14,-46 C34,-58 58,-58 82,-48']),
 'a': (56, (34,-54), ['M34,-54 C20,-66 0,-56 0,-28 C0,-2 26,-4 34,-30 L37,-58 C34,-30 32,-6 42,-3 C49,-1 54,-7 57,-14']),
 'n': (54, (2,-16), ['M2,-16 C5,-30 6,-46 7,-58 L5,-1 C9,-32 18,-60 33,-58 C45,-56 42,-30 42,-12 C42,-3 48,-2 55,-12']),
 't': (34, (0,-14), ['M0,-14 C6,-34 12,-72 16,-104 C12,-62 8,-24 11,-8 C14,4 28,0 35,-12',
                     'M0,-62 C10,-64 22,-65 32,-64']),
}
CONECTA = 'M{0},{1} C{2},{3} {4},{5} {6},{7}'

def palabra(texto, x0=0):
    trazos, x, salida = [], x0, None
    for i, l in enumerate(texto):
        ancho, entrada, partes = G[l]
        mover = lambda d: ' '.join(_mover(d, x))
        if salida and entrada:
            ex, ey = x + entrada[0], entrada[1]
            sx, sy = salida
            trazos.append(CONECTA.format(f'{sx:.1f}', sy, f'{sx+(ex-sx)*.45:.1f}', sy-4, f'{sx+(ex-sx)*.7:.1f}', ey+8, f'{ex:.1f}', ey))
        for p in partes: trazos.append(mover(p))
        # Salida: último punto del primer trazo.
        ult = partes[0].replace(',', ' ').split()[-2:]
        salida = (x + float(ult[0]), float(ult[1])) if l not in 'S' else None
        if l == 'A':
            salida = (x + 82, -48)
        x += ancho - (6 if l in 'an' else 0)
    return trazos, x

def _mover(d, dx):
    out = []
    for t in d.split():
        if t[0] in 'MCL':
            out.append(t[0]); t = t[1:]
            if not t: continue
        a, b = t.split(',')
        out.append(f'{float(a)+dx:.1f},{b}')
    return [' '.join(out).replace('M ', 'M').replace('C ', 'C').replace('L ', 'L')]

def nombre(apilado=False):
    s, xs = palabra('Santa')
    if apilado:
        a, xa = palabra('Ana', 40)
        return s, xs, a, xa
    a, xa = palabra('Ana', xs + 34)
    return s + a, xa

ROJO = '#c4262e'
TRAZO = 'fill="none" stroke="#fffaf4" stroke-linecap="round" stroke-linejoin="round"'
SANS = "font-family=\"'Helvetica Neue',Helvetica,Arial,sans-serif\" font-weight=\"700\" fill=\"#fffaf4\""

def svg():
    partes = ['<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">']
    # A. Banda horizontal de la portada de la Avenida 9 (1024 x 256).
    trazos, ancho = nombre()
    k = 600 / ancho
    partes.append(f'<rect x="0" y="0" width="1024" height="256" fill="{ROJO}"/>')
    partes.append(f'<g transform="translate({512-ancho*k/2+10:.1f},186) scale({k:.3f}) skewX(-12)" {TRAZO} stroke-width="11">')
    partes += [f'<path d="{d}"/>' for d in trazos] + ['</g>']
    partes.append(f'<text x="512" y="232" text-anchor="middle" font-size="25" letter-spacing="5" {SANS}>CENTRO COMERCIAL BOUTIQUE</text>')
    # B. Placa cuadrada de la torre de la Carrera 8 (512 x 512 desde y=256).
    s, xs, a, xa = nombre(True)
    k = 330 / max(xs, xa)
    partes.append(f'<rect x="0" y="256" width="512" height="512" fill="{ROJO}"/>')
    partes.append(f'<rect x="10" y="266" width="492" height="492" fill="none" stroke="#a71d25" stroke-width="6"/>')
    for d, y, dx in ((s, 452, 74), (a, 618, 120)):
        partes.append(f'<g transform="translate({dx},{y}) scale({k:.3f}) skewX(-12)" {TRAZO} stroke-width="12">')
        partes += [f'<path d="{p}"/>' for p in d] + ['</g>']
    for i, t in enumerate(('CENTRO', 'COMERCIAL', 'BOUTIQUE')):
        partes.append(f'<text x="250" y="{672+i*34}" font-size="30" letter-spacing="2" {SANS}>{t}</text>')
    # C. Disco de Jumbo en la esquina de la Calle 110 con Carrera 8 (512 x 512).
    partes.append('<circle cx="768" cy="512" r="246" fill="#f4f6f0"/>')
    partes.append('<circle cx="768" cy="512" r="228" fill="#43a147"/>')
    partes.append('<circle cx="768" cy="512" r="214" fill="none" stroke="#e9f4e4" stroke-width="5"/>')
    partes.append(f'<text x="768" y="540" text-anchor="middle" font-size="104" letter-spacing="2" font-family="\'Arial Rounded MT Bold\',\'Helvetica Neue\',Arial,sans-serif" font-weight="800" fill="#ffffff" transform="rotate(-8 768 512)">JUMBO</text>')
    partes.append(f'<text x="768" y="610" text-anchor="middle" font-size="40" font-family="\'Helvetica Neue\',Arial,sans-serif" font-weight="400" fill="#ffffff" transform="rotate(-8 768 512)">cencosud</text>')
    # D. Franja inferior (1024 x 256): tótem de tarifas y rótulo ENTRADA.
    partes.append(f'<rect x="0" y="768" width="512" height="256" fill="{ROJO}"/>')
    partes.append(f'<text x="256" y="868" text-anchor="middle" font-size="70" letter-spacing="8" {SANS}>ENTRADA</text>')
    partes.append(f'<text x="256" y="960" text-anchor="middle" font-size="40" letter-spacing="3" {SANS}>2 HORAS GRATIS</text>')
    partes.append('<rect x="512" y="768" width="512" height="256" fill="#ece4d3"/>')
    partes.append('<rect x="560" y="800" width="190" height="190" rx="18" fill="#1f5aa6"/>')
    partes.append('<text x="655" y="955" text-anchor="middle" font-size="170" font-family="Arial,sans-serif" font-weight="700" fill="#ffffff">P</text>')
    partes.append('<text x="884" y="908" text-anchor="middle" font-size="27" font-family="Arial,sans-serif" font-weight="700" fill="#2e3b3a">PARQUEADERO</text>')
    partes.append('</svg>')
    return '\n'.join(partes)

if __name__ == '__main__':
    destino = Path(__file__).resolve().parent.parent / 'dist' / 'marcaSantaAna.svg'
    destino.write_text(svg(), encoding='utf-8')
    print(destino)
