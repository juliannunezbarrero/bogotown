export const medidas = { ancho: 11.9, fondo: 31.3, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo';
  const BR = 0xa5593d, BR2 = 0x9b5238, CAP = 0x86452f, SILL = 0x8f4a33;
  const MARCO = 0x2e2a27, CLARO = 0xb4bab5, OSC = 0x353b3d, CORT = 0x98a09c;
  const GRIS = 0x77736b, NEGRO = 0x1d1b1b;

  // perimeter parapet with soldier-course cap, standing on a roof at height y
  function pretil(x0, x1, z0, z1, y, h, lados) {
    const t = 0.22, c = 0.16;
    const tramo = (a, b, d, e) => {
      caja(a, b, y, y + h - c, d, e, L, BR);
      caja(a, b, y + h - c, y + h, d, e, L, CAP);
    };
    if (lados.includes('f')) tramo(x0, x1, z0, z0 + t);
    if (lados.includes('b')) tramo(x0, x1, z1 - t, z1);
    if (lados.includes('i')) tramo(x0, x0 + t, z0 + t, z1 - t);
    if (lados.includes('d')) tramo(x1 - t, x1, z0 + t, z1 - t);
  }
  function alfeizar(a0, a1, y, p) {
    caja(a0 - 0.05, a1 + 0.05, y - 0.24, y, p - 0.06, p + 0.05, L, SILL);
  }

  // ---------- FRONT TOWER with full-height recess ----------
  const F = 0.12;
  caja(1.2, 2.3, 0, 12.1, F, 4, L, BR);
  caja(5.8, 6.75, 0, 12.1, F, 4, L, BR);
  caja(2.3, 5.8, 5.6, 12.1, F, 4, L, BR);
  caja(2.3, 5.8, 2.7, 5.6, 0.75, 4, L, BR2);
  caja(2.3, 5.8, 0, 2.7, 1.1, 4, L, BR2);
  techo(1.2, 6.75, F, 4, 12.11, 'concreto', GRIS);
  pretil(1.2, 6.75, F, 4, 12.1, 0.45, 'fid');
  // soldier course over the recess
  caja(2.3, 5.8, 5.6, 5.8, F - 0.02, F + 0.05, L, CAP);

  // garage door
  pano('frente', 2.3, 5.8, 0, 2.7, 1.08, 'metal', NEGRO);
  for (let i = 0; i < 18; i++) {
    const y = 0.06 + i * 0.146;
    caja(2.34, 5.76, y, y + 0.05, 1.03, 1.09, 'metal', 0x2b2727);
  }

  // first floor window, in the recess
  ventana('frente', 2.7, 4.65, 3.45, 5.35, 0.75, {vidrio: CORT, marco: MARCO});
  for (let i = 1; i < 4; i++) {
    const x = 2.7 + i * 1.95 / 4;
    caja(x - 0.025, x + 0.025, 3.5, 5.3, 0.68, 0.76, 'metal', MARCO);
  }
  caja(2.75, 4.6, 4.62, 4.68, 0.68, 0.76, 'metal', MARCO);
  alfeizar(2.7, 4.65, 3.45, 0.75);
  ventana('frente', 5.1, 5.7, 4.55, 5.35, 0.75, {vidrio: OSC, marco: MARCO});

  // large second floor window, 3 x 3 with a small central casement
  ventana('frente', 2.3, 5.4, 6.45, 9.15, F, {vidrio: CLARO, marco: MARCO, nx: 3, ny: 3});
  caja(3.82, 3.88, 7.36, 8.24, F - 0.08, F + 0.01, 'metal', MARCO);
  caja(3.88, 4.35, 7.36, 7.42, F - 0.08, F + 0.01, 'metal', MARCO);
  caja(3.88, 4.35, 8.18, 8.24, F - 0.08, F + 0.01, 'metal', MARCO);
  caja(4.32, 4.38, 7.36, 8.24, F - 0.08, F + 0.01, 'metal', MARCO);
  alfeizar(2.3, 5.4, 6.45, F);

  // top floor strip window
  ventana('frente', 2.4, 5.35, 10.1, 11.05, F, {vidrio: CLARO, marco: MARCO, nx: 3, ny: 1});
  alfeizar(2.4, 5.35, 10.1, F);

  // ---------- RIGHT FRONT BLOCK with terrace ----------
  const R = 0.4;
  caja(6.75, 10.7, 0, 8.75, R, 4, L, BR);
  techo(6.75, 10.7, R, 4, 8.76, 'concreto', 0x8b6b58);
  pretil(6.75, 10.7, R, 4.22, 8.75, 0.9, 'fd');
  ventana('frente', 7.08, 9.15, 6.4, 8.25, R, {vidrio: OSC, marco: MARCO});
  for (let i = 1; i < 4; i++) {
    const x = 7.08 + i * 2.07 / 4;
    caja(x - 0.025, x + 0.025, 6.45, 8.2, R - 0.07, R + 0.01, 'metal', MARCO);
  }
  caja(7.13, 9.1, 7.36, 7.41, R - 0.07, R + 0.01, 'metal', MARCO);
  for (let i = 1; i < 12; i++) {
    const y = 6.45 + i * 0.146;
    pano('frente', 7.15, 9.08, y, y + 0.03, R - 0.045, 'liso', 0x5b4b40);
  }
  alfeizar(7.08, 9.15, 6.4, R);

  // terrace umbrella
  const ux = 8.45, uz = 2.3, ur = 1.25;
  caja(ux - 0.03, ux + 0.03, 8.75, 11.1, uz - 0.03, uz + 0.03, 'metal', 0x3a3a38);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8, b = a + Math.PI / 4;
    const p = [ux + ur * Math.cos(a), 10.55, uz + ur * Math.sin(a)];
    const q = [ux + ur * Math.cos(b), 10.55, uz + ur * Math.sin(b)];
    const m = [ux + 0.03 * Math.cos(b), 11.1, uz + 0.03 * Math.sin(b)];
    const n = [ux + 0.03 * Math.cos(a), 11.1, uz + 0.03 * Math.sin(a)];
    cuad(p, q, m, n, 'liso', 0x17302a);
  }

  // ---------- LEFT SET-BACK STRIP ----------
  const S = 3.55;
  caja(0.02, 1.2, 0, 10.2, S, 16, L, BR2);
  techo(0.02, 1.2, S, 16, 10.21, 'concreto', GRIS);
  pretil(0.02, 1.2, S, 16, 10.2, 0.4, 'fib');
  ventana('frente', 0.35, 0.98, 6.95, 9.3, S, {vidrio: OSC, marco: MARCO, nx: 1, ny: 2});
  pano('frente', 0.35, 0.98, 6.35, 6.95, S - 0.03, 'liso', 0xb9b8b0);
  ventana('frente', 0.35, 0.98, 3.75, 6.35, S, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  alfeizar(0.35, 0.98, 3.75, S);
  ventana('frente', 0.4, 0.9, 1.6, 2.1, S, {vidrio: 0x25282a, marco: MARCO});
  // chimney
  caja(0.35, 1.2, 10.2, 12.25, 4.6, 5.6, L, BR2);
  caja(0.32, 1.2, 12.25, 12.42, 4.57, 5.63, L, CAP);

  // ---------- MAIN BODY ----------
  caja(1.2, 9.6, 0, 11.9, 4, 24, L, BR);
  techo(1.2, 9.6, 4, 24, 11.91, 'concreto', GRIS);
  pretil(1.2, 9.6, 4, 24, 11.9, 0.4, 'fib');
  pretil(9.38, 9.6, 4.22, 13, 11.9, 0.4, 'd');
  // penthouse window opening to the terrace
  ventana('frente', 7.2, 9.2, 8.85, 11.1, 4, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});

  // right-hand stepped terraces
  caja(9.6, 10.72, 0, 8.75, 4, 10, L, BR);
  techo(9.6, 10.72, 4, 10, 8.76, 'concreto', 0x8b6b58);
  pretil(9.6, 10.72, 4, 10, 8.75, 0.9, 'd');
  caja(10.5, 10.72, 8.75, 9.65, 4, 4.22, L, BR);
  caja(9.6, 10.72, 0, 10.1, 10, 13, L, BR);
  techo(9.6, 10.72, 10, 13, 10.11, 'concreto', 0x8b6b58);
  pretil(9.6, 10.72, 10, 13, 10.1, 0.4, 'fd');
  // planter with greenery
  caja(9.65, 10.4, 10.1, 10.5, 12.3, 12.95, L, CAP);
  caja(9.75, 10.3, 10.5, 11.4, 12.4, 12.9, 'liso', 0x3f5b2c);

  // tall rear part reaching the right boundary
  caja(9.6, 10.76, 0, 11.9, 13, 24, L, BR);
  techo(9.6, 10.76, 13, 24, 11.91, 'concreto', GRIS);
  pretil(9.6, 10.76, 13, 24, 11.9, 0.4, 'fdb');

  // right side windows
  ventana('der', 7.2, 8.1, 6.7, 7.9, 10.72, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 17.2, 19.4, 6.6, 7.3, 10.76, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});
  ventana('der', 5.2, 6.8, 9.6, 11, 9.6, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});

  // ---------- LOW RIGHT WING with lattice window ----------
  caja(10.72, 11.79, 0, 5.5, 6.28, 9.05, L, BR2);
  techo(10.72, 11.79, 6.28, 9.05, 5.51, 'concreto', GRIS);
  pretil(10.72, 11.79, 6.28, 9.05, 5.5, 0.4, 'fdb');
  ventana('frente', 10.88, 11.66, 1.5, 3.8, 6.28, {vidrio: 0x2b2d2d, marco: MARCO});
  for (let i = 0; i < 9; i++) {
    const y = 1.55 + i * 0.22;
    cuad([10.93, y, 6.21], [11.61, y + 0.4, 6.21], [11.61, y + 0.44, 6.21], [10.93, y + 0.04, 6.21], 'metal', 0x4a3a32);
    cuad([10.93, y + 0.4, 6.2], [11.61, y, 6.2], [11.61, y + 0.04, 6.2], [10.93, y + 0.44, 6.2], 'metal', 0x4a3a32);
  }

  // ---------- LOWER REAR VOLUME ----------
  caja(0.02, 10.75, 0, 5.8, 24, 31.2, L, BR2);
  techo(0.02, 10.75, 24, 31.2, 5.81, 'concreto', 0x7d6a5c);
  pretil(0.02, 10.75, 24, 31.2, 5.8, 0.5, 'idb');
  caja(0.02, 1.2, 0, 5.8, 16, 24, L, BR2);
  techo(0.02, 1.2, 16, 24, 5.81, 'concreto', GRIS);

  // back facade
  rejilla(1.4, 9.4, 6.5, 11.5, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.1, 24, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.3});
  rejilla(0.8, 10, 0.4, 5.4, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.1, 31.2, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.3});

  // left side, upper windows above the low strip
  ventana('izq', 17.5, 19, 7, 8.3, 1.2, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 20.5, 22, 7, 8.3, 1.2, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});

  // rooftop skylight and stair box
  caja(4, 6.4, 11.9, 12.5, 12, 15, L, BR2);
  techo(4.2, 6.2, 12.2, 14.8, 12.52, 'vidrio', 0x8fa3a8);
}
