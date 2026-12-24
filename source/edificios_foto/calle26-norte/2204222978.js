export const medidas = { ancho: 26.6, fondo: 23.5, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b5ae, BLANCO = 0xd6d4cf, TEJA = 0x555a5e, CUMB = 0x44484c;
  const LAD = 0x94543f, LAD2 = 0x85493a, VID = 0x4b565e, MARCO = 0xe2e0db, ZOC = 0x8b8780;

  // hipped roof: fascia slab, four slopes and a narrow ridge cap
  function cubierta(x0, x1, z0, z1, y, h){
    caja(x0, x1, y - 0.22, y, z0, z1, 'liso', BLANCO);
    const w = x1 - x0, d = z1 - z0, r = Math.min(w, d) / 2 - 0.15;
    const a0 = x0 + r, a1 = x1 - r, b0 = z0 + r, b1 = z1 - r, t = y + h;
    cuad([x0, y, z0], [x1, y, z0], [a1, t, b0], [a0, t, b0], 'liso', TEJA);
    cuad([x1, y, z1], [x0, y, z1], [a0, t, b1], [a1, t, b1], 'liso', TEJA);
    cuad([x0, y, z1], [x0, y, z0], [a0, t, b0], [a0, t, b1], 'liso', TEJA);
    cuad([x1, y, z0], [x1, y, z1], [a1, t, b1], [a1, t, b0], 'liso', TEJA);
    caja(a0, a1, t - 0.12, t + 0.06, b0, b1, 'liso', CUMB);
  }

  function vent(cara, a0, a1, y0, y1, p, nx){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.12), q1 = Math.max(p, p + s * 0.12);
    if (cara === 'frente' || cara === 'fondo')
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, q0, q1, 'concreto', BLANCO);
    else
      caja(q0, q1, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'concreto', BLANCO);
  }

  // ---------- Volumes ----------
  caja(4.9, 19.6, 0, 7.0, 1.9, 23.1, 'liso', MURO);
  caja(3.95, 10.6, 0, 7.0, 0.9, 6.4, 'liso', MURO);
  caja(0.5, 4.9, 0, 6.2, 6.8, 11.4, 'liso', MURO);
  caja(19.6, 26.0, 0, 6.2, 8.3, 15.2, 'liso', MURO);

  // ---------- Roofs ----------
  cubierta(4.4, 20.1, 1.5, 23.5, 7.1, 2.9);
  cubierta(3.6, 11.0, 0.5, 11.5, 7.12, 1.9);
  cubierta(0.1, 7.5, 6.5, 11.7, 6.3, 1.4);
  cubierta(16.5, 26.4, 8.0, 15.5, 6.3, 1.8);

  // ---------- Brick enclosure wall towards the street ----------
  caja(3.4, 19.6, 0, 3.7, 0, 0.25, 'ladrillo', LAD);
  caja(3.4, 19.6, 3.7, 3.82, -0.05, 0.3, 'concreto', 0xa79a8e);
  for (let i = 0; i < 6; i++){
    const x = 3.4 + i * (15.8 / 5);
    caja(x, x + 0.4, 0, 3.7, -0.08, 0, 'ladrillo', LAD2);
  }
  caja(3.7, 3.95, 0, 3.7, 0.25, 0.95, 'ladrillo', LAD);
  caja(19.3, 19.55, 0, 3.7, 0.25, 1.95, 'ladrillo', LAD);

  // ---------- Front: pale ledge and upper windows above the wall ----------
  caja(10.6, 19.6, 3.75, 4.05, 1.2, 1.9, 'liso', BLANCO);
  caja(3.95, 10.6, 3.8, 4.02, 0.75, 0.9, 'liso', BLANCO);
  vent('frente', 4.7, 6.9, 4.65, 6.3, 0.9, 3);
  vent('frente', 7.7, 9.9, 4.65, 6.3, 0.9, 3);
  vent('frente', 11.4, 13.2, 4.65, 6.3, 1.9, 2);
  vent('frente', 14.2, 16.0, 4.65, 6.3, 1.9, 2);
  vent('frente', 17.0, 18.8, 4.65, 6.3, 1.9, 2);

  // Ground floor behind the wall
  vent('frente', 4.9, 6.9, 0.9, 2.6, 0.9, 2);
  vent('frente', 7.7, 9.7, 0.9, 2.6, 0.9, 2);
  vent('frente', 11.4, 13.2, 0.9, 2.6, 1.9, 2);
  caja(14.5, 15.7, 0, 2.4, 1.82, 1.9, 'liso', 0x5a4030);
  vent('frente', 17.0, 18.8, 0.9, 2.6, 1.9, 2);

  // ---------- Set-back wings, front and back ----------
  for (const y of [0.9, 3.95]){
    vent('frente', 1.4, 3.2, y, y + 1.55, 6.8, 2);
    vent('frente', 20.6, 22.4, y, y + 1.55, 8.3, 2);
    vent('frente', 23.4, 25.2, y, y + 1.55, 8.3, 2);
    vent('fondo', 1.6, 3.4, y, y + 1.55, 11.4, 2);
    vent('fondo', 20.8, 22.4, y, y + 1.55, 15.2, 2);
    vent('fondo', 23.4, 25.0, y, y + 1.55, 15.2, 2);
    vent('izq', 8.2, 10.0, y, y + 1.55, 0.5, 2);
    vent('der', 9.3, 11.0, y, y + 1.55, 26.0, 2);
    vent('der', 12.4, 14.1, y, y + 1.55, 26.0, 2);
  }

  // ---------- Sides and back of the main body ----------
  for (const y of [0.9, 4.55]){
    vent('izq', 2.6, 4.4, y, y + 1.6, 3.95, 2);
    for (const z of [13.0, 16.3, 19.6]){
      vent('izq', z, z + 1.7, y, y + 1.6, 4.9, 2);
    }
    vent('der', 3.6, 5.4, y, y + 1.6, 19.6, 2);
    vent('der', 16.6, 18.3, y, y + 1.6, 19.6, 2);
    vent('der', 19.8, 21.5, y, y + 1.6, 19.6, 2);
    for (let i = 0; i < 4; i++){
      if (y < 1 && i === 1) continue;
      const x = 5.9 + i * 3.5;
      vent('fondo', x, x + 2.0, y, y + 1.6, 23.1, 2);
    }
  }
  ventana('fondo', 9.3, 11.5, 0.1, 2.5, 23.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Floor band and plinth ----------
  caja(4.85, 4.9, 3.4, 3.6, 11.4, 23.1, 'liso', BLANCO);
  caja(19.6, 19.65, 3.4, 3.6, 15.2, 23.1, 'liso', BLANCO);
  caja(4.9, 19.6, 3.4, 3.6, 23.1, 23.15, 'liso', BLANCO);
  caja(19.6, 26.0, 3.1, 3.28, 8.24, 8.3, 'liso', BLANCO);
  caja(0.5, 3.95, 3.1, 3.28, 6.74, 6.8, 'liso', BLANCO);
  caja(19.6, 26.0, 0, 0.35, 8.24, 8.3, 'concreto', ZOC);
  caja(0.5, 3.95, 0, 0.35, 6.74, 6.8, 'concreto', ZOC);
}
