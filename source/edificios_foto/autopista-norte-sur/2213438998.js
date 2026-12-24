export const medidas = { ancho: 6.0, fondo: 17.6, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.0, F = 17.6, FU = 14.0;
  const NAR = 0xd9653a, NAR2 = 0xc4552e, BLA = 0xe9e7e2, NEG = 0x26272b;
  const VID = 0x3d4a54, GRIS = 0xa39c92, MET = 0x8d9194, ROJO = 0xe5482d;

  // ---------- volumes ----------
  caja(0, W, 0, 3.0, 0.5, F, 'liso', GRIS);           // ground floor, recessed front
  caja(0, W, 3.0, 8.75, 0, FU, 'liso', NAR);          // two upper storeys
  // side party walls in bare render
  pano('izq', 0.3, FU, 3.0, 8.75, -0.0, 'concreto', GRIS);
  pano('der', 0.3, FU, 3.0, 8.75, W, 'concreto', GRIS);

  // front piers of the ground floor
  caja(0, 0.3, 0, 3.0, 0, 0.5, 'liso', NAR);
  caja(2.3, 2.6, 0, 3.0, 0, 0.5, 'liso', NAR);
  caja(4.55, 4.8, 0, 3.0, 0, 0.5, 'liso', NAR);
  caja(5.75, W, 0, 3.0, 0, 0.5, 'liso', NAR);
  // plinths
  for (const [a, b] of [[0, 0.3], [2.3, 2.6], [4.55, 4.8], [5.75, W]])
    caja(a, b, 0, 0.35, -0.03, 0, 'concreto', 0x77716a);

  // ---------- shopfronts ----------
  const local = (a, b) => {
    caja(a, b, 2.45, 3.0, 0.1, 0.5, 'metal', 0xb9bbb9); // rolled-up shutter box
    for (let i = 0; i < 4; i++)
      caja(a, b, 2.5 + i * 0.12, 2.54 + i * 0.12, 0.07, 0.1, 'metal', MET);
    ventana('frente', a + 0.03, b - 0.03, 0.12, 2.42, 0.5,
      { vidrio: 0x2b333a, marco: 0xc9cbca, grosor: 0.06, nx: 3, ny: 1 });
    caja(a, b, 0, 0.12, 0.42, 0.5, 'concreto', 0x8a857d);
    caja(a, a + 0.06, 0, 2.45, 0.1, 0.18, 'metal', MET);
    caja(b - 0.06, b, 0, 2.45, 0.1, 0.18, 'metal', MET);
  };
  local(0.3, 2.3);
  local(2.6, 4.55);

  // white barred door to the upper floors
  caja(4.8, 5.75, 0, 2.55, 0.3, 0.5, 'metal', 0x6d6460);
  caja(4.8, 5.75, 2.55, 3.0, 0.05, 0.5, 'liso', NAR);
  caja(4.8, 4.88, 0, 2.55, 0.2, 0.3, 'metal', BLA);
  caja(5.67, 5.75, 0, 2.55, 0.2, 0.3, 'metal', BLA);
  for (const y of [0, 0.85, 1.75, 2.47])
    caja(4.88, 5.67, y, y + 0.08, 0.22, 0.3, 'metal', BLA);
  for (let i = 1; i < 7; i++) {
    const x = 4.88 + i * 0.79 / 7;
    caja(x - 0.018, x + 0.018, 0.08, 2.47, 0.24, 0.3, 'metal', BLA);
  }
  pano('frente', 4.88, 5.67, 0.08, 0.85, 0.25, 'metal', 0xd9d6d0);

  // ---------- shop sign over the ground floor ----------
  caja(1.15, 4.75, 2.9, 3.95, -0.12, 0, 'liso', NEG);
  aviso('frente', 1.25, 1.52, 3.42, 3.88, -0.13, 'E', { fondo: NEG, tinta: ROJO });
  aviso('frente', 1.52, 3.55, 3.42, 3.88, -0.13, 'LEKTRON', { fondo: NEG, tinta: 0xffffff });
  aviso('frente', 1.25, 3.55, 3.16, 3.42, -0.13, 'MOTOS ELECTRICAS', { fondo: NEG, tinta: ROJO });
  aviso('frente', 1.25, 4.65, 2.93, 3.14, -0.13, 'SERVICIO TECNICO - REPUESTOS', { fondo: NEG, tinta: 0xffffff });

  // ---------- scooter logo ----------
  const moto = (cx, cy, s, z) => {
    const P = (x, y, d) => [cx + x * s, cy + y * s, z - (d || 0)];
    const rueda = (x, r, col, d) => {
      const n = 10;
      for (let i = 0; i < n; i += 2) {
        const v = k => P(x + r * Math.cos(k * 2 * Math.PI / n), 0.2 + r * Math.sin(k * 2 * Math.PI / n), d);
        cuad(P(x, 0.2, d), v(i), v(i + 1), v(i + 2), 'liso', col);
      }
    };
    for (const x of [-0.42, 0.42]) {
      rueda(x, 0.2, 0xf0f0f0, 0);
      rueda(x, 0.13, NEG, 0.004);
      rueda(x, 0.06, ROJO, 0.008);
    }
    cuad(P(-0.62, 0.42, 0.01), P(-0.12, 0.25, 0.01), P(-0.05, 0.6, 0.01), P(-0.55, 0.6, 0.01), 'liso', ROJO);
    cuad(P(-0.15, 0.2, 0.01), P(0.25, 0.2, 0.01), P(0.25, 0.3, 0.01), P(-0.15, 0.3, 0.01), 'liso', 0xf0f0f0);
    cuad(P(0.2, 0.2, 0.012), P(0.38, 0.32, 0.012), P(0.24, 0.92, 0.012), P(0.13, 0.9, 0.012), 'liso', ROJO);
    cuad(P(0.3, 0.38, 0.012), P(0.62, 0.36, 0.012), P(0.5, 0.48, 0.012), P(0.3, 0.5, 0.012), 'liso', 0xf0f0f0);
    cuad(P(-0.58, 0.61, 0.012), P(-0.02, 0.61, 0.012), P(-0.06, 0.7, 0.012), P(-0.52, 0.7, 0.012), 'liso', 0xf0f0f0);
    cuad(P(0.02, 0.92, 0.012), P(0.3, 0.92, 0.012), P(0.3, 0.98, 0.012), P(0.02, 0.98, 0.012), 'liso', 0xf0f0f0);
  };
  moto(4.15, 3.27, 0.55, -0.135);

  // ---------- upper floor windows ----------
  const vent = (a, b, y0, y1, nx) => {
    // white surround, then glazing
    caja(a - 0.1, b + 0.1, y1, y1 + 0.1, -0.05, 0, 'liso', BLA);
    caja(a - 0.1, a, y0, y1, -0.05, 0, 'liso', BLA);
    caja(b, b + 0.1, y0, y1, -0.05, 0, 'liso', BLA);
    caja(a - 0.14, b + 0.14, y0 - 0.1, y0, -0.12, 0, 'liso', BLA);
    ventana('frente', a, b, y0, y1, 0, { vidrio: VID, marco: 0xf1f0ec, grosor: 0.06, saliente: 0.05, nx: nx });
    // transom bar
    caja(a, b, y1 - 0.38, y1 - 0.33, -0.045, 0, 'metal', 0xf1f0ec);
  };
  for (const y of [4.2, 7.0]) {
    vent(0.55, 3.05, y, y + 1.4, 4);
    vent(3.85, 5.45, y, y + 1.4, 3);
  }
  // slab line between the storeys
  caja(0, W, 5.98, 6.06, -0.025, 0, 'liso', NAR2);

  // ---------- parapet with the big ELEKTRON sign ----------
  caja(0, W, 8.75, 9.9, 0, 0.2, 'liso', 0x3a3a3d);
  caja(0, W, 8.62, 9.9, -0.12, 0, 'liso', NEG);
  aviso('frente', 0.35, 0.95, 8.88, 9.65, -0.13, 'E', { fondo: NEG, tinta: ROJO });
  aviso('frente', 0.95, 4.4, 8.88, 9.65, -0.13, 'LEKTRON', { fondo: NEG, tinta: 0xffffff });
  moto(5.15, 8.76, 1.0, -0.135);

  // ---------- roof ----------
  techo(0.15, W - 0.15, 0.2, FU - 0.15, 8.76, 'concreto', 0x8b8780);
  caja(0, 0.15, 8.75, 9.3, 0.2, FU, 'concreto', GRIS);
  caja(W - 0.15, W, 8.75, 9.3, 0.2, FU, 'concreto', GRIS);
  caja(0.15, W - 0.15, 8.75, 9.0, FU - 0.15, FU, 'concreto', GRIS);
  inclinado(0.15, W - 0.15, 9.2, 0.2, 8.85, FU - 0.15, 'metal', 0x9b9c9a);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 5.7 / 12;
    inclinado(x - 0.04, x + 0.04, 9.225, 0.2, 8.875, FU - 0.15, 'metal', 0x858785);
  }

  // ---------- back ----------
  pano('fondo', 0, W, 3.0, 8.75, FU + 0.01, 'concreto', 0xb0a89c);
  for (const y of [4.2, 7.0]) {
    ventana('fondo', 0.7, 2.5, y, y + 1.3, FU + 0.01, { vidrio: VID, marco: BLA, nx: 2 });
    if (y > 5) ventana('fondo', 3.7, 5.2, y, y + 1.3, FU + 0.01, { vidrio: VID, marco: BLA, nx: 2 });
  }
  ventana('fondo', 3.9, 4.9, 3.05, 5.2, FU + 0.01, { vidrio: VID, marco: BLA, ny: 2 });
  // rear terrace over the ground floor
  techo(0.15, W - 0.15, FU, F - 0.15, 3.01, 'concreto', 0x8f8a82);
  caja(0, 0.15, 3.0, 4.0, FU, F, 'concreto', GRIS);
  caja(W - 0.15, W, 3.0, 4.0, FU, F, 'concreto', GRIS);
  caja(0.15, W - 0.15, 3.0, 4.0, F - 0.15, F, 'concreto', GRIS);
}
