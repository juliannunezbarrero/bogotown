export const medidas = { ancho: 14.5, fondo: 22.5, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb0745a, L2 = 0x94604c, CREMA = 0xcdbfa8, NEGRO = 0x1d1d20, GRIS = 0x8b8983;
  const V = 0x55636b, CORT = 0xaab4b6;
  const H = 9.7, P = 10.2;

  // ---------- Main volumes, with both side light wells ----------
  caja(0.1, 3.1, 0, H, 4.1, 8.8, 'ladrillo', L);
  caja(3.1, 11.4, 0, H, 3.6, 22.35, 'ladrillo', L);
  caja(0.1, 3.1, 0, H, 11.9, 22.35, 'ladrillo', L);
  caja(11.4, 14.4, 0, H, 3.6, 7.7, 'ladrillo', L);
  caja(11.4, 14.0, 0, H, 10.9, 22.35, 'ladrillo', L);

  // Front right body, above the garage
  caja(10.6, 14.4, 0, 4.7, 0.45, 3.6, 'ladrillo', L);
  caja(11.0, 14.4, 4.7, 6.3, 0.45, 3.6, 'ladrillo', L);
  caja(10.6, 14.4, 6.3, H, 0.45, 3.6, 'ladrillo', L);
  // Recessed wall of the small second-floor window
  caja(9.25, 11.0, 4.7, 6.3, 1.7, 3.6, 'ladrillo', L);

  // ---------- Curved wall ----------
  const curva = [[8.6, 3.6], [8.8, 2.5], [9.3, 1.6], [9.9, 1.0], [10.6, 0.45]];
  const prisma = (pts, px, pz, y0, y1, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      cuad([a[0], y1, a[1]], [mx, y1, mz], [b[0], y1, b[1]], [px, y1, pz], mat, col);
      cuad([a[0], y0, a[1]], [mx, y0, mz], [b[0], y0, b[1]], [px, y0, pz], mat, col);
    }
  };
  prisma(curva, 10.6, 3.6, 0, 4.58, 'ladrillo', L);
  prisma(curva, 10.6, 3.6, 4.58, 4.7, 'concreto', CREMA);
  prisma([[8.6, 3.6], [8.8, 2.5], [9.25, 1.69]], 9.25, 3.6, 4.7, 6.3, 'ladrillo', L);
  prisma(curva, 10.6, 3.6, 6.3, 6.45, 'concreto', CREMA);
  prisma(curva, 10.6, 3.6, 6.45, H, 'ladrillo', L);
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [b[0], P, b[1]], [a[0], P, a[1]], 'ladrillo', L);
  }
  caja(10.6, 14.4, 4.58, 4.7, 0.39, 0.45, 'concreto', CREMA);

  // ---------- Garage with diagonal slats ----------
  const gx = 10.75, gw = 3.5, gh = 3.05;
  pano('frente', gx, gx + gw, 0, gh, 0.43, 'metal', NEGRO);
  for (let c = -gh + 0.15; c < gw - 0.1; c += 0.24) {
    const t0 = Math.max(0, -c), t1 = Math.min(gh - 0.07, gw - c);
    if (t1 - t0 < 0.05) continue;
    const xa = gx + c + t0, xb = gx + c + t1;
    const ya = gh - 0.07 - t0, yb = gh - 0.07 - t1;
    if (ya < 0 || yb < 0) continue;
    cuad([xa, ya, 0.41], [xb, yb, 0.41], [xb, yb + 0.07, 0.41], [xa, ya + 0.07, 0.41], 'metal', 0x44444a);
  }
  caja(gx - 0.08, gx, 0, gh + 0.08, 0.36, 0.45, 'metal', NEGRO);
  caja(gx + gw, gx + gw + 0.08, 0, gh + 0.08, 0.36, 0.45, 'metal', NEGRO);
  caja(gx, gx + gw, gh, gh + 0.08, 0.36, 0.45, 'metal', NEGRO);
  caja(gx + gw / 2 - 0.04, gx + gw / 2 + 0.04, 0, gh, 0.37, 0.45, 'metal', NEGRO);

  // ---------- Sloping brick pier beside the entrance ----------
  inclinado(3.1, 4.2, 0, 3.2, 4.9, 3.56, 'ladrillo', L);
  for (const x of [3.1, 4.2]) {
    cuad([x, 0, 3.2], [x, 0, 3.6], [x, 4.9, 3.6], [x, 4.9, 3.56], 'ladrillo', L);
  }
  caja(3.1, 4.2, 4.86, 4.94, 3.54, 3.62, 'concreto', CREMA);

  // ---------- Entrance ----------
  ventana('frente', 4.3, 6.8, 0.03, 2.85, 3.6, {vidrio: 0x30383a, marco: NEGRO, grosor: 0.11, saliente: 0.08, nx: 1, ny: 1});
  caja(5.48, 5.62, 0.03, 2.8, 3.5, 3.6, 'metal', NEGRO);
  caja(4.4, 6.7, 2.36, 2.44, 3.51, 3.6, 'metal', NEGRO);
  caja(4.45, 5.44, 1.05, 1.18, 3.48, 3.6, 'metal', 0xa3271f);
  caja(5.66, 6.65, 1.05, 1.18, 3.48, 3.6, 'metal', 0xa3271f);
  caja(4.2, 6.9, 0, 0.05, 3.2, 3.6, 'concreto', 0x99705f);
  // Metal canopy
  inclinado(4.0, 6.95, 3.06, 3.05, 3.42, 3.6, 'metal', 0xb0b3b3);
  caja(4.0, 6.95, 2.98, 3.07, 3.03, 3.09, 'metal', 0x85898a);
  for (const x of [4.0, 6.95]) {
    cuad([x, 2.98, 3.05], [x, 2.98, 3.6], [x, 3.42, 3.6], [x, 3.06, 3.05], 'metal', 0x85898a);
  }
  // Intercom, lamp and name (its first letters are hidden in the photos)
  caja(6.98, 7.16, 1.5, 1.9, 3.5, 3.6, 'metal', 0x777b7d);
  aviso('frente', 7.15, 8.3, 3.32, 3.62, 3.57, 'NJUEZ', {fondo: L, tinta: 0x18181a});
  caja(7.3, 7.42, 4.2, 4.32, 3.3, 3.6, 'metal', NEGRO);

  // Downpipe
  caja(8.42, 8.53, 0, H, 3.48, 3.6, 'metal', 0x6d7779);

  // ---------- Left section ----------
  pano('frente', 1.0, 3.1, 0, 3.65, 4.08, 'ladrillo', L2);
  caja(0.95, 3.1, 3.65, 3.75, 4.0, 4.1, 'concreto', CREMA);
  ventana('frente', 1.35, 3.0, 3.8, 4.85, 4.1, {vidrio: V, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 1.0, 2.7, 7.35, 8.85, 4.1, {vidrio: V, marco: NEGRO, nx: 2, ny: 1});

  // ---------- Second-floor windows ----------
  ventana('frente', 4.5, 7.1, 3.65, 6.2, 3.6, {vidrio: CORT, marco: NEGRO, nx: 2, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 4.5 + i * 2.6 / 12;
    pano('frente', x - 0.012, x + 0.012, 3.7, 6.15, 3.53, 'metal', 0xe0e0da);
  }
  for (let j = 1; j < 7; j++) {
    const y = 3.65 + j * 2.55 / 7;
    pano('frente', 4.55, 7.05, y - 0.012, y + 0.012, 3.525, 'metal', 0xe0e0da);
  }
  caja(4.45, 7.15, 4.42, 4.49, 3.48, 3.6, 'metal', NEGRO);
  caja(4.45, 7.15, 3.57, 3.65, 3.46, 3.6, 'concreto', CREMA);

  ventana('frente', 9.45, 10.85, 5.5, 6.22, 1.7, {vidrio: V, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 11.05, 13.0, 4.75, 6.25, 0.45, {vidrio: CORT, marco: NEGRO, nx: 3, ny: 1});
  ventana('izq', 0.5, 1.6, 4.75, 6.25, 11.0, {vidrio: CORT, marco: NEGRO});

  // ---------- Third-floor windows ----------
  ventana('frente', 4.5, 7.1, 7.35, 8.85, 3.6, {vidrio: V, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 11.05, 13.0, 7.6, 9.05, 0.45, {vidrio: V, marco: NEGRO, nx: 3, ny: 1});
  caja(4.45, 7.15, 7.25, 7.35, 3.5, 3.6, 'concreto', CREMA);
  caja(0.95, 2.75, 7.25, 7.35, 4.0, 4.1, 'concreto', CREMA);
  caja(11.0, 13.05, 7.5, 7.6, 0.37, 0.45, 'concreto', CREMA);

  // ---------- Light wells and back ----------
  for (let k = 0; k < 3; k++) {
    const y = 1.0 + k * 3.2;
    ventana('izq', 9.5, 11.2, y, y + 1.4, 3.1, {vidrio: V, marco: NEGRO, nx: 2});
    ventana('der', 8.4, 10.2, y, y + 1.4, 11.4, {vidrio: V, marco: NEGRO, nx: 2});
    for (const x of [1.0, 4.6, 8.2, 11.4]) {
      ventana('fondo', x, x + 1.9, y, y + 1.45, 22.35, {vidrio: V, marco: NEGRO, nx: 2});
    }
  }
  for (let k = 1; k < 3; k++) {
    caja(0.1, 14.0, k * 3.2 + 0.1, k * 3.2 + 0.25, 22.34, 22.39, 'concreto', CREMA);
  }

  // ---------- Roof surface ----------
  const R = H + 0.015;
  techo(0.1, 3.1, 4.1, 8.8, R, 'concreto', GRIS);
  techo(3.1, 11.4, 3.6, 22.35, R, 'concreto', GRIS);
  techo(0.1, 3.1, 11.9, 22.35, R, 'concreto', GRIS);
  techo(11.4, 14.4, 3.6, 7.7, R, 'concreto', GRIS);
  techo(10.6, 14.4, 0.45, 3.6, R, 'concreto', GRIS);
  techo(11.4, 14.0, 10.9, 22.35, R, 'concreto', GRIS);

  // Parapets with concrete coping
  const g = 0.16;
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, H, P - 0.08, z0, z1, 'ladrillo', L);
    caja(x0, x1, P - 0.08, P, z0, z1, 'concreto', CREMA);
  };
  muro(0.1, 3.1, 4.1, 4.1 + g);
  muro(3.1, 8.6, 3.6, 3.6 + g);
  muro(10.6, 14.4, 0.45, 0.45 + g);
  muro(0.1, 0.1 + g, 4.1 + g, 8.8);
  muro(0.1 + g, 3.1, 8.8 - g, 8.8);
  muro(3.1, 3.1 + g, 8.8 - g, 11.9 + g);
  muro(0.1, 3.1, 11.9, 11.9 + g);
  muro(0.1, 0.1 + g, 11.9 + g, 22.35 - g);
  muro(0.1, 14.0, 22.35 - g, 22.35);
  muro(14.0 - g, 14.0, 10.9 + g, 22.35 - g);
  muro(11.4, 14.0, 10.9, 10.9 + g);
  muro(11.4 - g, 11.4, 7.7 - g, 10.9 + g);
  muro(11.4, 14.4 - g, 7.7 - g, 7.7);
  muro(14.4 - g, 14.4, 0.45 + g, 7.7);

  // Stair head, set back and out of sight from the street
  caja(6.0, 9.0, H, 11.88, 12.5, 16.0, 'ladrillo', L);
  caja(5.9, 9.1, 11.88, 12.0, 12.4, 16.1, 'concreto', GRIS);
  pano('frente', 7.0, 7.9, H + 0.02, 11.7, 12.48, 'metal', 0x55585a);
  ventana('fondo', 6.8, 8.2, 10.7, 11.5, 16.0, {vidrio: V, marco: NEGRO});
}
