export const medidas = { ancho: 18.1, fondo: 33.5, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694f, LAD2 = 0x9a5f48, CON = 0x85867a, CON2 = 0x74766b;
  const NEGRO = 0x1d1e20, VID = 0x5c6a72, MARCO = 0x2b2b2b, MARMOL = 0x3f5a50;
  const BASE = 3.1, H = 2.6, N = 6;

  // ---------- Ground floor (set back under the tower) ----------
  caja(3.5, 14.5, 0, 2.75, 1.6, 30, 'concreto', 0x77786f);
  caja(0, 3.5, 0, 2.75, 3.6, 30, 'concreto', 0x77786f);
  caja(0, 0.35, 0, 2.75, 0.15, 3.6, 'concreto', 0x8f8f86);
  caja(0, 13.95, 2.75, BASE, -0.06, 30, 'concreto', 0x8b8c82);
  caja(0.35, 3.5, 0, 0.12, 0.4, 3.6, 'concreto', 0x9a9a94);

  // Entrance, deep in shadow
  pano('frente', 0.35, 3.5, 0.12, 2.75, 3.57, 'liso', 0x2a2522);
  ventana('frente', 0.6, 3.3, 0.12, 2.45, 3.54, {vidrio: 0x3a3530, marco: 0x1c1a18, nx: 3, ny: 1});
  pano('izq', 1.6, 3.6, 0.12, 2.75, 3.48, 'liso', 0x4b4038);

  // Green marble wall with joints and gold lettering
  caja(3.45, 9.6, 0, 2.75, 1.45, 1.62, 'liso', MARMOL);
  for (let i = 1; i < 6; i++) {
    const x = 3.45 + i * 1.025;
    pano('frente', x - 0.012, x + 0.012, 0, 2.75, 1.435, 'liso', 0x2c423a);
  }
  pano('frente', 3.45, 9.6, 1.36, 1.385, 1.434, 'liso', 0x2c423a);
  aviso('frente', 4.0, 6.1, 1.85, 2.2, 1.42, 'IMPERIAL', {fondo: MARMOL, tinta: 0xb59a55});

  // Slatted garage doors
  const garaje = (a0, a1, y1, z) => {
    caja(a0, a1, 0, y1, z - 0.05, z + 0.02, 'metal', 0x15171b);
    const n = 11, paso = y1 / n;
    for (let i = 0; i < n; i++)
      caja(a0 + 0.05, a1 - 0.05, i * paso + 0.04, (i + 1) * paso - 0.04, z - 0.1, z - 0.04, 'metal', 0x292c33);
    caja((a0 + a1) / 2 - 0.04, (a0 + a1) / 2 + 0.04, 0, y1, z - 0.12, z - 0.04, 'metal', 0x15171b);
  };
  garaje(9.95, 13.2, 2.5, 1.6);
  caja(9.6, 9.95, 0, 2.75, 1.2, 1.62, 'concreto', 0x85867c);
  caja(13.2, 13.9, 0, 2.75, 0.9, 1.62, 'concreto', 0x85867c);

  // ---------- Tower volumes ----------
  caja(3.9, 13.9, BASE, 18.5, 0.6, 13, 'ladrillo', LAD);
  caja(0, 3.9, BASE, 18.9, 0, 13, 'ladrillo', LAD);
  caja(6.7, 10.1, BASE, 19.15, 0, 4.5, 'ladrillo', LAD);
  caja(13.85, 14.5, BASE, 18.6, 1.6, 13, 'ladrillo', LAD);
  caja(13.6, 14.6, BASE, 19.3, 1.6, 2.5, 'ladrillo', LAD);
  caja(13.8, 14.6, BASE, 19.0, 11.9, 13.02, 'ladrillo', LAD);
  caja(0, 12.6, BASE, 18.4, 13, 16, 'ladrillo', LAD2);
  caja(0, 14.5, BASE, 18.6, 16, 30, 'ladrillo', LAD2);
  caja(13.8, 14.6, BASE, 19.0, 15.98, 17.1, 'ladrillo', LAD);
  caja(13.8, 14.6, BASE, 19.0, 28.9, 30.02, 'ladrillo', LAD);

  // Thin copings on the brick piers
  caja(0, 3.93, 18.9, 18.97, -0.03, 0.3, 'concreto', 0x8f7d70);
  caja(6.67, 10.13, 19.15, 19.22, -0.03, 0.3, 'concreto', 0x8f7d70);

  // ---------- Main facade, storey by storey ----------
  for (let f = 0; f < N; f++) {
    const y = BASE + f * H;

    // Pier A: window with projecting black bars
    ventana('frente', 1.1, 2.8, y + 0.45, y + 2.2, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (let k = 0; k < 3; k++) {
      const yb = y + 0.52 + k * 0.23;
      caja(0.85, 3.05, yb, yb + 0.06, -0.36, -0.3, 'metal', NEGRO);
      caja(1.0, 1.05, yb, yb + 0.05, -0.31, 0.02, 'metal', NEGRO);
      caja(2.85, 2.9, yb, yb + 0.05, -0.31, 0.02, 'metal', NEGRO);
    }
    for (const x of [1.0, 1.93, 2.85])
      caja(x, x + 0.05, y + 0.48, y + 1.08, -0.31, -0.26, 'metal', NEGRO);

    // Pier C: horizontal slit window
    const claro = f === 2;
    caja(7.35, 9.35, y + 1.12, y + 1.18, -0.04, 0.02, 'concreto', 0x7b5546);
    ventana('frente', 7.4, 9.3, y + 1.18, y + 1.62, 0,
      {vidrio: 0x30363a, marco: claro ? 0x77797a : 0x242424, grosor: 0.05, saliente: claro ? 0.1 : 0.04, nx: 4, ny: 1});

    // Bays B and D: concrete spandrels and wide windows
    const yv0 = y + 0.55, yv1 = y + 2.3;
    caja(3.9, 6.7, y, yv0, 0.4, 0.62, 'concreto', CON);
    caja(3.9, 6.7, yv1, y + H, 0.45, 0.62, 'concreto', CON2);
    caja(3.9, 6.7, yv0 - 0.12, yv0, 0.3, 0.45, 'concreto', 0x929387);
    caja(10.1, 14.0, y, yv0, 0.4, 1.6, 'concreto', CON);
    caja(10.1, 13.97, yv1, y + H, 0.45, 1.6, 'concreto', CON2);
    caja(10.1, 14.05, yv0 - 0.12, yv0, 0.3, 1.6, 'concreto', 0x929387);

    const vb = f === 0 ? 0x574c58 : VID;
    ventana('frente', 3.9, 6.7, yv0 + 0.38, yv1, 0.6, {vidrio: vb, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 3.9, 6.7, yv0, yv0 + 0.38, 0.6, {vidrio: vb, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});

    const vd = claro ? 0x6f8f8a : VID, md = claro ? 0xc9ccca : MARCO;
    ventana('frente', 10.1, 13.9, yv0 + 0.38, yv1, 0.6, {vidrio: vd, marco: md, nx: 4, ny: 1});
    ventana('frente', 10.1, 13.9, yv0, yv0 + 0.38, 0.6, {vidrio: vd, marco: md, grosor: 0.05, nx: 2, ny: 1});
    if (f > 0) ventana('der', 0.65, 1.58, yv0, yv1, 13.9, {vidrio: vd, marco: md, nx: 1, ny: 1});

    // Right side facade
    if (f > 0) {
      ventana('der', 2.9, 6.3, y + 0.6, y + 2.25, 14.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      pano('der', 2.9, 6.3, y + 0.35, y + 0.58, 14.52, 'concreto', CON);
    }
    ventana('der', 7.8, 11.2, y + 0.6, y + 2.25, 14.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    pano('der', 7.8, 11.2, y + 0.35, y + 0.58, 14.52, 'concreto', CON);
    ventana('der', 13.8, 15.2, y + 0.9, y + 2.1, 12.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 17.7, 21.3, y + 0.6, y + 2.25, 14.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    pano('der', 17.7, 21.3, y + 0.35, y + 0.58, 14.52, 'concreto', CON);
    ventana('der', 23.8, 27.6, y + 0.6, y + 2.25, 14.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    pano('der', 23.8, 27.6, y + 0.35, y + 0.58, 14.52, 'concreto', CON);
  }

  // Concrete cornices over the glazed bays
  caja(3.9, 6.7, 18.5, 18.72, 0.35, 0.8, 'concreto', CON);
  caja(10.1, 14.05, 18.5, 18.72, 0.35, 1.6, 'concreto', CON);

  // ---------- Back ----------
  rejilla(0.8, 13.7, BASE, BASE + N * H, 4, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.65, y0 + 2.2, 30, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  ventana('fondo', 5.5, 8.5, 0.1, 2.3, 30, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Roof ----------
  techo(0.15, 3.8, 0.35, 12.9, 18.92, 'concreto', 0x7f7d76);
  techo(3.95, 13.6, 4.55, 12.9, 18.53, 'concreto', 0x7f7d76);
  techo(6.85, 9.95, 0.35, 4.4, 19.17, 'concreto', 0x7f7d76);
  techo(0.15, 12.5, 13.05, 15.95, 18.43, 'concreto', 0x7f7d76);
  techo(0.15, 13.7, 16.2, 29.8, 18.63, 'concreto', 0x7f7d76);
  caja(0, 14.5, 18.6, 18.95, 29.8, 30, 'ladrillo', LAD2);
  caja(0, 0.2, 18.4, 18.95, 13, 29.8, 'ladrillo', LAD2);
  // Brick chimney behind pier A, and lift room
  caja(2.6, 3.9, 18.8, 20.15, 1.4, 2.9, 'ladrillo', LAD);
  caja(2.55, 3.95, 20.15, 20.3, 1.35, 2.95, 'concreto', 0x80695c);
  caja(5, 9, 18.3, 20.1, 12, 16.5, 'ladrillo', LAD2);
  techo(5, 9, 12, 16.5, 20.12, 'concreto', 0x7f7d76);

  // ---------- Low concrete annex on the right, with garage ----------
  const GA = 0xaaa99f;
  caja(14.0, 14.5, 0, 5.2, 0.75, 6.5, 'concreto', GA);
  caja(17.6, 18.1, 0, 5.2, 0.75, 6.5, 'concreto', GA);
  caja(14.5, 17.6, 2.7, 5.2, 0.75, 6.5, 'concreto', GA);
  caja(14.5, 17.6, 0, 2.7, 1.2, 6.5, 'concreto', 0x77786f);
  garaje(14.5, 17.6, 2.7, 1.18);
  techo(14.65, 18.0, 0.9, 6.4, 5.22, 'concreto', 0x85847c);
  // Round terracotta ornament on the wall
  const cx = 16.9, cy = 4.0, r = 0.5;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6 * 2, b = a + Math.PI / 6, c = b + Math.PI / 6;
    cuad([cx, cy, 0.71],
      [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.72],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.72],
      [cx + r * Math.cos(c), cy + r * Math.sin(c), 0.72], 'liso', 0x76503a);
  }
  // Low rear patio wall enclosing the lot
  caja(0, 0.2, 0, 2.6, 30, 33.5, 'ladrillo', LAD2);
  caja(17.9, 18.1, 0, 2.6, 6.5, 33.5, 'ladrillo', LAD2);
  caja(0, 18.1, 0, 2.6, 33.3, 33.5, 'ladrillo', LAD2);
}
