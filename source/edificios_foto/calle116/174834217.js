export const medidas = { ancho: 10.3, fondo: 23, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, D = 23, H = 7.8;
  const GRIS = 0x5d5a59, GRIS2 = 0x4a4848, NEGRO = 0x222426, ACERO = 0x25302e;
  const VID = 0x6f8796, MARCO = 0x2b2d2f, PISO = 0x8a6256, CEM = 0x8d8880;

  // paved forecourt slab
  caja(0, W, 0, 0.12, 0, D, 'concreto', PISO);

  // ---- large canopy roof ----
  caja(0.1, W - 0.1, 7.3, 7.45, 0.1, D - 0.1, 'metal', 0x3a3c3d);
  // perimeter fascia
  caja(0, W, 6.75, H, 0, 0.25, 'liso', GRIS);
  caja(0, W, 6.75, H, D - 0.25, D, 'liso', GRIS);
  caja(0, 0.25, 6.75, H, 0.25, D - 0.25, 'liso', GRIS);
  caja(W - 0.25, W, 6.75, H, 0.25, D - 0.25, 'liso', GRIS);
  // fascia panel joints
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    pano('frente', x - 0.012, x + 0.012, 6.78, 7.77, -0.006, 'liso', GRIS2);
    pano('fondo', x - 0.012, x + 0.012, 6.78, 7.77, D + 0.0, 'liso', GRIS2);
  }
  // darker lower lip of the fascia
  caja(0.05, W - 0.05, 6.62, 6.75, 0.04, 0.24, 'metal', NEGRO);
  // roof sheeting ribs
  for (let i = 1; i < 14; i++) {
    const x = 0.25 + i * (W - 0.5) / 14;
    caja(x - 0.03, x + 0.03, 7.45, 7.51, 0.25, D - 0.25, 'metal', 0x6a6c6c);
  }

  // ---- steel structure ----
  const colX = [2.25, 6.05, 9.85];
  const colZ = [1.3, 7.6, 13.9, 21.0];
  // purlins under the deck
  for (let i = 0; i < 15; i++) {
    const z = 0.9 + i * 1.5;
    caja(0.25, W - 0.25, 7.12, 7.3, z - 0.05, z + 0.05, 'metal', NEGRO);
  }
  // lattice trusses across the width, on every column line
  for (const z of colZ) {
    caja(0.25, W - 0.25, 6.98, 7.12, z - 0.09, z + 0.09, 'metal', ACERO);
    caja(0.25, W - 0.25, 6.2, 6.34, z - 0.09, z + 0.09, 'metal', ACERO);
    const n = 12, s = (W - 0.5) / n;
    for (let i = 0; i < n; i++) {
      const xa = 0.25 + i * s, xb = xa + s;
      const ya = i % 2 ? 7.0 : 6.32, yb = i % 2 ? 6.32 : 7.0;
      cuad([xa, ya - 0.04, z], [xb, yb - 0.04, z], [xb, yb + 0.05, z], [xa, ya + 0.05, z], 'metal', ACERO);
    }
  }
  // longitudinal beams and columns
  for (const x of colX) {
    caja(x - 0.08, x + 0.08, 6.34, 6.6, 0.25, D - 0.25, 'metal', NEGRO);
    for (const z of colZ) {
      // H profile: two flanges and a web
      caja(x - 0.15, x + 0.15, 0.12, 7.0, z - 0.16, z - 0.12, 'metal', ACERO);
      caja(x - 0.15, x + 0.15, 0.12, 7.0, z + 0.12, z + 0.16, 'metal', ACERO);
      caja(x - 0.03, x + 0.03, 0.12, 7.0, z - 0.12, z + 0.12, 'metal', ACERO);
      caja(x - 0.26, x + 0.26, 0.12, 0.3, z - 0.26, z + 0.26, 'concreto', CEM);
      // knee braces
      cuad([x - 0.1, 5.4, z], [x - 0.1, 5.55, z], [x - 0.95, 6.3, z], [x - 0.95, 6.15, z], 'metal', ACERO);
      if (x < 9) cuad([x + 0.1, 5.4, z], [x + 0.1, 5.55, z], [x + 0.95, 6.3, z], [x + 0.95, 6.15, z], 'metal', ACERO);
    }
  }
  // lights / equipment on brackets attached to the columns
  for (const x of [2.25, 6.05]) {
    for (const z of [1.3, 7.6, 13.9]) {
      caja(x + 0.1, x + 0.65, 4.42, 4.5, z - 0.04, z + 0.04, 'metal', NEGRO);
      caja(x + 0.6, x + 1.25, 4.28, 4.62, z - 0.14, z + 0.14, 'metal', 0x34383a);
    }
  }

  // ---- edge of the glazed showroom, left side ----
  const sx0 = 0.1, sx1 = 1.75, sz0 = 0.75, sz1 = 10.5;
  caja(sx0, sx1, 0, 5.75, sz0, sz1, 'liso', 0x35373a);
  caja(sx0, sx1 + 0.12, 4.75, 5.85, sz0 - 0.15, sz1, 'liso', GRIS2);
  caja(0.3, 1.5, 5.85, 7.3, sz0 + 0.5, sz1 - 0.3, 'liso', NEGRO);
  ventana('frente', sx0 + 0.05, sx1 - 0.05, 0.3, 4.7, sz0, {vidrio: VID, marco: MARCO, nx: 2, ny: 4});
  for (let i = 0; i < 4; i++) {
    const a = sz0 + 0.12 + i * 2.4;
    ventana('der', a, a + 2.28, 0.3, 4.7, sx1, {vidrio: VID, marco: MARCO, nx: 2, ny: 4});
  }

  // ---- low black pavilion at the back, open gap up to the canopy ----
  const bz = 16.2;
  caja(0.1, W - 0.1, 0, 3.5, bz, D - 0.1, 'liso', NEGRO);
  caja(0.1, W - 0.1, 3.5, 3.65, bz - 0.35, D - 0.1, 'metal', 0x3b3e40);
  rejilla(0.4, W - 0.4, 0.2, 2.85, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, bz, {vidrio: VID, marco: 0x55595b, nx: i === 2 ? 2 : 1, ny: 2});
  }, {margenX: 0.08, margenY: 0});
  // corrugated upper band
  for (let i = 0; i < 24; i++) {
    const x = 0.35 + i * 0.41;
    caja(x, x + 0.12, 2.95, 3.5, bz - 0.04, bz, 'metal', 0x303335);
  }
  // rear windows and service door
  for (let i = 0; i < 3; i++) {
    const a = 0.9 + i * 2.3;
    ventana('fondo', a, a + 1.5, 1.4, 2.7, D - 0.1, {vidrio: VID, marco: 0x55595b, nx: 2});
  }
  pano('fondo', 8.1, 9.2, 0.12, 2.4, D - 0.08, 'metal', 0x4d5254);

  // dark mesh screen along the right boundary, towards the rear
  caja(W - 0.12, W - 0.04, 0, 2.6, 7.6, bz, 'metal', 0x2a2d2e);
  for (let i = 0; i < 5; i++) {
    const z = 7.7 + i * 2.05;
    caja(W - 0.2, W - 0.04, 0, 2.7, z - 0.05, z + 0.05, 'metal', NEGRO);
  }

  // ---- street fence: kerb, posts and horizontal wires ----
  caja(0, W, 0, 0.32, 0.05, 0.25, 'concreto', CEM);
  for (let i = 0; i <= 4; i++) {
    const x = 0.05 + i * (W - 0.1) / 4;
    caja(x - 0.04, x + 0.04, 0.3, 2.15, 0.11, 0.19, 'metal', 0x6d7170);
  }
  for (let j = 0; j < 9; j++) {
    const y = 0.48 + j * 0.2;
    caja(0.03, W - 0.03, y - 0.01, y + 0.01, 0.14, 0.16, 'metal', 0x7d8180);
  }
  for (let i = 1; i < 40; i++) {
    const x = 0.05 + i * (W - 0.1) / 40;
    pano('frente', x - 0.006, x + 0.006, 0.32, 2.1, 0.138, 'metal', 0x7d8180);
  }
}
