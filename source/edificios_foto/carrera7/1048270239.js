export const medidas = { ancho: 27.4, fondo: 41.9, alto: 29.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbbd9f, PIEDRA2 = 0xc2b08d, PIEDRA3 = 0xd3c7ac;
  const LAD = 0xa8553a, MARCO = 0xd6d4cb, VID = 0x56646c, CORTINA = 0x9aa3a3;
  const GRIS = 0x85827b, OSC = 0x3a3a38;
  const PISOS = 8, HP = 3.0, BASE = 0.7, TOPE = 24.7;
  const HA = 26.3, HB = 27.0; // street wings / rear body
  const R = 0.2;              // depth of the window bays behind the stone piers

  // Box attached to a face, between the recessed core plane and the outer plane p
  function relieve(cara, a0, a1, y0, y1, p, mat, col){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p - s * R, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }

  // Stone piers, continuous brick bays and stacked windows
  // detalle: 0 = plain glass, 1 = framed window, 2 = framed with mullions
  function fachada(cara, p, a0, a1, cols, H, detalle){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p - s * R;
    let a = a0;
    for (const c of cols){
      relieve(cara, a, c[0], 0, TOPE, p, 'concreto', PIEDRA);
      a = c[1];
    }
    relieve(cara, a, a1, 0, TOPE, p, 'concreto', PIEDRA);
    relieve(cara, a0, a1, TOPE, H, p, 'concreto', PIEDRA);
    cols.forEach((c, ci) => {
      pano(cara, c[0], c[1], 0, TOPE, q + s * 0.02, 'ladrillo', LAD);
      for (let k = 0; k < PISOS; k++){
        const y0 = BASE + k * HP + 0.95, y1 = y0 + 1.95;
        const vid = (k * 5 + ci * 3) % 11 === 4 ? CORTINA : VID;
        if (detalle === 0){
          pano(cara, c[0], c[1], y0, y1, q + s * 0.05, 'vidrio', vid);
        } else {
          const op = {vidrio: vid, marco: MARCO, grosor: 0.07, saliente: 0.06};
          if (detalle === 2){
            op.nx = c[2] || 2;
            op.ny = c[3] || 1;
          }
          ventana(cara, c[0], c[1], y0, y1, q + s * 0.04, op);
        }
      }
    });
  }

  // ---------- Main volumes ----------
  const alas = [[0.6, 11.2], [16.2, 26.8]];
  for (const [x0, x1] of alas){
    caja(x0 + R, x1 - R, 0, HA - 0.6, R, 12.2, 'concreto', PIEDRA);
    techo(x0 + R, x1 - R, R, 12, HA - 0.58, 'concreto', GRIS);
  }
  caja(R, 27.4 - R, 0, HB - 0.6, 12.2, 27.8, 'concreto', PIEDRA);
  techo(R, 27.4 - R, 12.2, 27.8, HB - 0.58, 'concreto', GRIS);
  const traseras = [[0, 9.7], [17.7, 27.4]];
  for (const [x0, x1] of traseras){
    caja(x0 + R, x1 - R, 0, HB - 0.6, 27.8, 41.7, 'concreto', PIEDRA);
    techo(x0 + R, x1 - R, 27.8, 41.7, HB - 0.58, 'concreto', GRIS);
  }

  // ---------- Street wings: wide / narrow / wide bays ----------
  const nombres = ['RESIDENCIAS', 'EL NOGAL'];
  alas.forEach(([x0, x1], w) => {
    const cols = [
      [x0 + 0.95, x0 + 2.95, 3, 2],
      [x0 + 4.4, x0 + 5.75, 2, 2],
      [x0 + 7.3, x0 + 9.3, 3, 2]
    ];
    fachada('frente', 0, x0, x1, cols, HA, 2);
    // Sandstone cladding with slight tone changes
    const pilas = [[x0, cols[0][0]], [cols[0][1], cols[1][0]], [cols[1][1], cols[2][0]], [cols[2][1], x1]];
    pilas.forEach((b, i) => {
      for (let k = 0; k < PISOS; k++){
        const y = 0.9 + k * HP + ((i * 2 + k + w) % 3) * 0.6;
        pano('frente', b[0] + 0.02, b[1] - 0.02, y, y + 1.2, -0.01, 'concreto',
          (i + k * 2 + w) % 3 === 0 ? PIEDRA3 : PIEDRA2);
      }
    });
    // Lettering on the parapet
    aviso('frente', x0 + 1.5, x1 - 1.5, 25.0, 26.05, -0.02, nombres[w], {fondo: PIEDRA, tinta: 0x75684f});

    const lados = [[1.6, 3.2, 2], [5.0, 6.6, 2], [8.8, 10.4, 2]];
    fachada('izq', x0, R, 12, lados, HA, 2);
    fachada('der', x1, R, 12, lados, HA, 2);
  });

  // ---------- Central body ----------
  fachada('frente', 12, 0, 27.4, [[12.7, 14.7, 3, 1]], HB, 2);
  const largos = [
    [13.6, 14.9], [17.0, 19.0], [21.2, 22.5], [24.8, 26.8],
    [29.4, 31.2], [33.6, 35.0], [37.4, 39.4]
  ];
  fachada('izq', 0, 12.2, 41.7, largos, HB, 1);
  fachada('der', 27.4, 12.2, 41.7, largos, HB, 1);

  // ---------- Rear wings and rear light court ----------
  for (const [x0, x1] of traseras){
    fachada('fondo', 41.9, x0, x1,
      [[x0 + 0.9, x0 + 2.8], [x0 + 4.15, x0 + 5.5], [x0 + 6.9, x0 + 8.8]], HB, 0);
  }
  const patio = [[29.6, 31.2], [33.8, 35.4], [38.0, 39.6]];
  fachada('der', 9.7, 28, 41.7, patio, HB, 0);
  fachada('izq', 17.7, 28, 41.7, patio, HB, 0);
  fachada('fondo', 28, 9.7, 17.7, [[10.9, 12.7], [14.7, 16.5]], HB, 0);

  // ---------- Entrance between the two wings ----------
  caja(11.2, 16.2, 0, 3.4, 7, 12.1, 'concreto', PIEDRA2);
  caja(11.2, 16.2, 3.4, 3.65, 5.6, 12.1, 'concreto', PIEDRA3);
  caja(11.2, 16.2, 0, 0.15, 5.6, 7, 'concreto', GRIS);
  pano('frente', 11.25, 16.15, 0.15, 3.4, 6.98, 'ladrillo', LAD);
  ventana('frente', 12.6, 14.8, 0.15, 2.75, 6.96, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 11.5, 12.35, 0.9, 2.75, 6.96, {vidrio: VID, marco: OSC});
  ventana('frente', 15.05, 15.9, 0.9, 2.75, 6.96, {vidrio: VID, marco: OSC});

  // ---------- Stone plinth of the wings ----------
  for (const [x0, x1] of alas){
    caja(x0, x1, 0, 0.6, -0.08, 0.2, 'concreto', 0x9a8c74);
  }

  // ---------- Rooftop: lift core, stair heads and vents ----------
  caja(10, 17.4, HB - 0.6, 29.5, 16, 24, 'concreto', PIEDRA2);
  caja(9.85, 17.55, 29.5, 29.7, 15.85, 24.15, 'concreto', GRIS);
  ventana('frente', 11, 12.8, 27.7, 28.9, 16, {vidrio: VID, marco: MARCO});
  ventana('frente', 14.6, 16.4, 27.7, 28.9, 16, {vidrio: VID, marco: MARCO});
  pano('fondo', 13.2, 14.1, HB - 0.55, 28.6, 24.02, 'metal', 0x6d706d);
  caja(3, 6, HB - 0.6, 28.4, 30, 34, 'ladrillo', LAD);
  caja(21.4, 24.4, HB - 0.6, 28.4, 30, 34, 'ladrillo', LAD);
  caja(25.2, 26.2, HB - 0.6, 27.9, 14, 15.2, 'ladrillo', LAD);
  caja(1.2, 2.2, HB - 0.6, 27.9, 14, 15.2, 'ladrillo', LAD);
}
