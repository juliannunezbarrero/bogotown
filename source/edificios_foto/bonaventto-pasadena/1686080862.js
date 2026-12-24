export const medidas = { ancho: 9.0, fondo: 24.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd3d5d7, NEG = 0x24252b, MARCO = 0x25272c;
  const VID = 0x8f9896, LAD = 0x2b2e36, MORT = 0xb4b7ba, GAR = 0x2a2930;
  const R = 8.95, H1 = 2.4, PB = 0.9;

  // ---------- Volumes ----------
  caja(0, R, 0, H1, PB, 13.45, 'liso', W);              // recessed ground floor
  caja(2.5, R, H1, 5.2, 0.05, 13.45, 'liso', W);        // main upper floor
  caja(0, 2.5, H1, 5.0, 0.72, 13.45, 'liso', W);        // set-back left bay
  caja(0, 4.88, 0, 5.0, 13.45, 16.05, 'liso', W2);      // rear wing
  caja(0, 2.18, 0, 2.7, 16.05, 23.95, 'liso', W2);      // low rear annex

  // ---------- Roof fascias and parapets ----------
  caja(1.6, R, 5.1, 5.54, -0.3, 0.95, 'liso', 0xdcdee0);
  caja(1.57, R, 5.54, 5.6, -0.34, 0.98, 'metal', 0x74787c);
  caja(0, 2.5, 4.93, 5.24, 0.45, 1.1, 'liso', 0xd6d8da);
  caja(0, 2.5, 5.24, 5.29, 0.42, 1.12, 'metal', 0x74787c);
  caja(R - 0.15, R, 5.2, 5.5, 0.98, 13.45, 'liso', W2);
  caja(2.5, 2.65, 5.0, 5.5, 0.98, 13.45, 'liso', W2);
  caja(2.65, R - 0.15, 5.2, 5.5, 13.3, 13.45, 'liso', W2);
  caja(0, 0.15, 5.0, 5.25, 1.12, 16.05, 'liso', W2);
  caja(0.15, 4.88, 5.0, 5.25, 15.9, 16.05, 'liso', W2);
  caja(4.73, 4.88, 5.0, 5.25, 13.45, 15.9, 'liso', W2);
  techo(2.65, R - 0.15, 0.98, 13.3, 5.22, 'concreto', 0x85837e);
  techo(0.15, 2.5, 1.12, 15.9, 5.02, 'concreto', 0x85837e);
  techo(2.5, 4.73, 13.45, 15.9, 5.02, 'concreto', 0x85837e);
  caja(0, 2.18, 2.7, 2.8, 16.05, 24.0, 'concreto', 0x8b8780);

  // Skylight
  caja(5.6, 7.2, 5.2, 5.5, 6.5, 8.3, 'liso', W2);
  techo(5.7, 7.1, 6.6, 8.2, 5.52, 'vidrio', 0x8fa3ad);

  // ---------- Black water tanks ----------
  caja(1.7, 4.3, 5.0, 5.85, 3.4, 4.9, 'concreto', 0xa7a6a2);
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 12, ym = y1 - 0.2, r2 = r * 0.55;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, y0, cz + r * sa], [cx + r * cb, y0, cz + r * sb],
           [cx + r * cb, ym, cz + r * sb], [cx + r * ca, ym, cz + r * sa], 'liso', 0x1d1e21);
      cuad([cx + r * ca, ym, cz + r * sa], [cx + r * cb, ym, cz + r * sb],
           [cx + r2 * cb, y1, cz + r2 * sb], [cx + r2 * ca, y1, cz + r2 * sa], 'liso', 0x292a2e);
    }
    techo(cx - r2 * 0.86, cx + r2 * 0.86, cz - r2 * 0.86, cz + r2 * 0.86, y1 - 0.01, 'liso', 0x292a2e);
  };
  tanque(2.35, 4.15, 0.6, 5.85, 7.2);
  tanque(3.6, 4.15, 0.57, 5.85, 7.05);
  caja(4.2, 4.25, 5.85, 6.9, 4.1, 4.15, 'metal', 0x8b8e90);

  // ---------- Upper windows: narrow / wide / narrow ----------
  const ventanal = (a0, a1, y0, y1, p, f0, f1) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.08});
    const w = a1 - a0;
    // Pale security lattice
    const nx = Math.round(w / 0.2), ny = 6;
    for (let i = 1; i < nx; i++) {
      const x = a0 + w * i / nx;
      pano('frente', x - 0.006, x + 0.006, y0 + 0.09, y1 - 0.09, p - 0.05, 'liso', 0xb9bfbd);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', a0 + 0.09, a1 - 0.09, y - 0.006, y + 0.006, p - 0.05, 'liso', 0xb9bfbd);
    }
    for (const f of [f0, f1]) {
      const x = a0 + w * f;
      caja(x - 0.045, x + 0.045, y0 + 0.05, y1 - 0.05, p - 0.085, p, 'metal', MARCO);
    }
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, p - 0.16, p, 'liso', MARCO);
  };
  ventanal(0.2, 2.2, 3.2, 4.78, 0.72, 0.21, 0.8);
  ventanal(2.72, 5.08, 3.2, 4.88, 0.05, 0.2, 0.8);
  ventanal(5.95, 8.42, 3.2, 4.88, 0.05, 0.19, 0.78);

  // Lamp, camera and small bracket on the white wall
  caja(5.4, 5.64, 4.86, 4.98, -0.12, 0.05, 'metal', 0x4a4a4a);
  caja(2.2, 2.38, 2.86, 2.98, 0.52, 0.72, 'metal', 0x1f2023);
  caja(5.38, 5.43, 2.85, 3.12, -0.02, 0.05, 'metal', 0x1f2023);

  // ---------- Ground floor: dark brick with white joints ----------
  const muro = (a0, a1, y0, y1) => {
    const z = PB - 0.06, bh = 0.12, bw = 0.27;
    caja(a0, a1, y0, y1, z, PB, 'ladrillo', LAD);
    const j0 = Math.ceil((y0 - 0.001) / bh);
    for (let j = j0; j * bh < y1 - 0.01; j++) {
      const y = j * bh;
      if (y > y0 + 0.01) pano('frente', a0, a1, y - 0.007, y + 0.007, z - 0.008, 'liso', MORT);
      const top = Math.min(y + bh, y1);
      const off = j % 2 ? bw / 2 : 0;
      for (let k = 0; k * bw + off < a1; k++) {
        const x = k * bw + off;
        if (x > a0 + 0.02 && x < a1 - 0.02)
          pano('frente', x - 0.006, x + 0.006, y, top, z - 0.008, 'liso', MORT);
      }
    }
  };
  muro(0, 1.0, 0, H1);
  muro(1.0, 1.55, 0, 0.84);
  muro(1.0, 1.55, 2.16, H1);
  muro(1.55, 2.2, 0, H1);
  muro(3.32, 3.6, 0, H1);
  muro(8.8, R, 0, H1);

  // Narrow window with bars
  ventana('frente', 1.0, 1.55, 0.84, 2.16, PB, {vidrio: 0x4b5358, marco: NEG, grosor: 0.07, saliente: 0.08, nx: 2, ny: 3});
  caja(0.96, 1.59, 0.77, 0.84, PB - 0.14, PB, 'liso', NEG);
  // Dark mailbox / plaque
  caja(1.7, 2.08, 1.4, 2.08, PB - 0.15, PB, 'metal', 0x202126);
  caja(1.75, 2.03, 1.86, 1.92, PB - 0.165, PB - 0.14, 'metal', 0x6d6f73);

  // Entrance door
  caja(2.2, 3.32, 0, H1, PB - 0.03, PB, 'metal', 0x1c1b22);
  caja(2.28, 3.24, 0.04, 2.33, PB - 0.055, PB, 'liso', 0x302c38);
  caja(3.08, 3.14, 0.98, 1.2, PB - 0.1, PB - 0.04, 'metal', 0xb9bbbd);
  caja(3.42, 3.5, 1.35, 1.48, PB - 0.09, PB - 0.05, 'liso', 0xd8d8d8);

  // Two-leaf garage door with vertical slats
  caja(3.6, 8.8, 0, H1, PB - 0.03, PB, 'metal', 0x18181c);
  for (const [g0, g1] of [[3.65, 6.17], [6.23, 8.75]]) {
    caja(g0, g1, 0.05, 2.32, PB - 0.055, PB - 0.02, 'metal', GAR);
    const n = 18, s = (g1 - g0) / n;
    for (let i = 0; i < n; i++)
      caja(g0 + s * (i + 0.2), g0 + s * (i + 0.75), 0.09, 2.28, PB - 0.085, PB - 0.05, 'metal', 0x34323a);
  }
  // Dark edge under the overhang
  caja(2.5, R, H1 - 0.04, H1 + 0.03, 0.04, PB, 'liso', 0xb9babc);

  // ---------- Electric-fence post on the right ----------
  caja(8.78, 8.84, 5.5, 6.75, 0.35, 0.41, 'metal', 0x26272a);
  for (let i = 0; i < 5; i++)
    caja(8.71, 8.88, 5.72 + i * 0.21, 5.77 + i * 0.21, 0.31, 0.45, 'metal', 0x303236);
  caja(8.6, 8.9, 5.6, 5.82, 0.3, 0.5, 'metal', 0x3a3c40);

  // ---------- Rear facades ----------
  const op = {vidrio: 0x7f8b90, marco: MARCO, nx: 3};
  ventana('fondo', 5.5, 8.3, 3.2, 4.7, 13.45, op);
  ventana('fondo', 5.5, 8.3, 0.1, 2.2, 13.45, op);
  ventana('fondo', 2.6, 4.4, 3.2, 4.6, 16.05, op);
  ventana('fondo', 2.7, 4.3, 0.1, 2.15, 16.05, {vidrio: 0x7f8b90, marco: MARCO, nx: 2});
  ventana('fondo', 0.5, 1.7, 3.3, 4.5, 16.05, {vidrio: 0x7f8b90, marco: MARCO, nx: 2});
  ventana('fondo', 0.6, 1.6, 1.0, 2.1, 23.95, {vidrio: 0x7f8b90, marco: MARCO, nx: 2});
  ventana('der', 17.2, 18.8, 1.0, 2.2, 2.18, {vidrio: 0x7f8b90, marco: MARCO, nx: 2});
  ventana('der', 20.8, 22.4, 1.0, 2.2, 2.18, {vidrio: 0x7f8b90, marco: MARCO, nx: 2});
  caja(2.18, 2.22, 0, 2.1, 19.4, 20.25, 'liso', 0x3a3638);
}
