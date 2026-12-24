export const medidas = { ancho: 11.0, fondo: 13.8, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11, D = 13.8;
  const BLANCO = 0xdedcd8, BLANCO2 = 0xcfccc6, NEGRO = 0x242326, GRIS = 0x8d9090;
  const ALU = 0xa9adad, VID = 0x71858a, OSC = 0x1c2023, REJA = 0xe6e4df;

  // ---------- massing ----------
  caja(0, W, 0, 3.0, 0.9, D, 'liso', BLANCO);          // ground floor core
  caja(0, W, 3.0, 6.0, 0.15, D, 'liso', BLANCO);       // upper floor core
  caja(0, W, 2.8, 3.25, 0, 0.95, 'liso', BLANCO);      // slab edge / sill band

  // ground floor piers and walls in front of the recesses
  caja(0, 0.2, 0, 2.8, 0, 0.9, 'liso', BLANCO);
  caja(2.3, 5.45, 0, 2.8, 0, 0.9, 'liso', BLANCO);
  caja(7.6, 7.85, 0, 2.8, 0, 0.9, 'liso', NEGRO);
  caja(10.75, W, 0, 2.8, 0, 0.9, 'liso', BLANCO);

  // upper floor piers and lintel
  caja(0, 0.15, 3.25, 5.55, 0, 0.15, 'liso', BLANCO);
  caja(3.25, 4.85, 3.25, 5.55, 0, 0.15, 'liso', BLANCO);
  caja(7.4, 7.62, 3.25, 5.55, 0, 0.15, 'liso', BLANCO);
  caja(10.72, W, 3.25, 5.55, 0, 0.15, 'liso', BLANCO);
  caja(0, W, 5.55, 6.0, 0, 0.15, 'liso', BLANCO2);

  // ---------- roof, black fascia, parapets ----------
  caja(0, W, 5.8, 6.32, -0.28, 0.15, 'liso', NEGRO);
  caja(0, W, 6.32, 6.37, -0.31, 0.18, 'liso', 0x8a6a50);
  caja(0, 0.18, 6.0, 6.3, 0.15, D, 'concreto', 0xb9b5ad);
  caja(W - 0.18, W, 6.0, 6.3, 0.15, D, 'concreto', 0xb9b5ad);
  caja(0.18, W - 0.18, 6.0, 6.3, D - 0.18, D, 'concreto', 0xb9b5ad);
  techo(0.18, W - 0.18, 0.18, D - 0.18, 6.02, 'concreto', 0x98948c);
  // skylight on the roof
  caja(4.4, 6.6, 6.0, 6.28, 7.2, 9.4, 'concreto', 0xb5b1a8);
  techo(4.5, 6.5, 7.3, 9.3, 6.3, 'vidrio', 0x8fa3a8);
  // TV antenna
  caja(4.68, 4.72, 6.0, 7.3, 2.0, 2.04, 'metal', 0x6d6d6d);
  caja(4.25, 5.15, 7.1, 7.13, 2.0, 2.03, 'metal', 0x6d6d6d);
  for (let i = 0; i < 5; i++) {
    const x = 4.28 + i * 0.2;
    caja(x, x + 0.02, 7.1, 7.12, 1.75, 2.28, 'metal', 0x6d6d6d);
  }
  // service mast at the front edge
  caja(7.0, 7.05, 6.3, 7.0, -0.05, 0.0, 'metal', 0x3a3a3a);
  caja(7.0, 7.2, 6.96, 7.0, -0.05, 0.0, 'metal', 0x3a3a3a);

  // ---------- upper shop windows ----------
  const zv = 0.13;
  ventana('frente', 0.15, 3.25, 3.25, 5.55, zv, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 4.85, 7.4, 3.25, 5.55, zv, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 1, ny: 1});
  ventana('frente', 7.62, 10.72, 3.25, 5.55, zv, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 2, ny: 1});
  // top transoms
  caja(0.15, 3.25, 5.12, 5.16, 0.06, 0.15, 'metal', ALU);
  caja(4.85, 7.4, 5.12, 5.16, 0.06, 0.15, 'metal', ALU);
  caja(7.62, 10.72, 5.12, 5.16, 0.06, 0.15, 'metal', ALU);
  // projecting sills
  caja(0.1, 3.3, 3.18, 3.26, -0.07, 0.12, 'liso', BLANCO2);
  caja(4.8, 7.45, 3.18, 3.26, -0.07, 0.12, 'liso', BLANCO2);
  // blue band inside the left window
  caja(1.45, 3.17, 3.33, 3.86, 0.09, 0.14, 'liso', 0x24539b);
  caja(0.23, 1.4, 3.33, 3.6, 0.09, 0.14, 'liso', 0x2b4c80);

  // hair salon banner in the central window
  caja(4.92, 7.33, 4.0, 5.02, 0.07, 0.14, 'liso', 0x1d4480);
  const lineas = ['RITUALES CAPILARES', 'CORTES DE HIDRATACION CAPILAR', 'MANICURE - PEDICURE', 'BAÑO DE ACRILICO', 'DISEÑO DE CEJAS', 'ALISADO PHOTOLISS'];
  for (let i = 0; i < 6; i++) {
    const y = 4.83 - i * 0.145;
    aviso('frente', 5.55, 7.15, y - 0.055, y + 0.055, 0.055, lineas[i], {fondo: 0x1d4480, tinta: 0xffffff});
  }
  // blonde hair figure
  caja(5.08, 5.32, 4.25, 4.92, 0.055, 0.08, 'liso', 0xd9c27c);
  caja(5.18, 5.4, 4.08, 4.5, 0.05, 0.08, 'liso', 0xc3a65c);
  caja(5.29, 5.4, 4.58, 4.8, 0.045, 0.08, 'liso', 0xd6a78c);

  // small stickers in the right window
  caja(9.8, 10.05, 4.2, 4.42, 0.09, 0.14, 'liso', 0xc6c437);

  // ---------- round AMELIE logo ----------
  const cx = 4.05, cy = 4.25, N = 28;
  function disco(r, z, color) {
    for (let i = 0; i < N; i += 2) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, c = (i + 2) * 2 * Math.PI / N;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', color);
    }
  }
  caja(cx - 0.34, cx + 0.34, cy - 0.34, cy + 0.34, -0.05, 0.02, 'liso', 0x17191d);
  disco(0.53, -0.055, 0x17191d);
  disco(0.48, -0.065, 0xe8e8e8);
  disco(0.455, -0.075, 0x17191d);
  aviso('frente', cx - 0.4, cx + 0.4, cy - 0.12, cy + 0.17, -0.085, 'amélie', {fondo: 0x17191d, tinta: 0xffffff});
  aviso('frente', cx - 0.28, cx + 0.28, cy - 0.23, cy - 0.14, -0.085, 'HAIRTHERAPY', {fondo: 0x17191d, tinta: 0xffffff});
  // dark slot above the logo
  caja(3.45, 4.65, 5.5, 5.54, -0.02, 0.05, 'liso', 0x55534f);

  // ---------- left premises: open entrance ----------
  pano('frente', 0.2, 2.3, 0, 2.8, 0.89, 'liso', 0x292b2a);
  ventana('frente', 0.75, 2.25, 0.05, 2.55, 0.86, {vidrio: 0x2f3b3c, marco: 0x5b5d5c, nx: 2, ny: 1});
  caja(0.2, 2.3, 2.6, 2.8, 0.02, 0.2, 'liso', BLANCO2);
  // folded white gate
  for (let i = 0; i < 6; i++) {
    const x = 0.22 + i * 0.085;
    caja(x, x + 0.03, 0, 2.6, 0.08, 0.12, 'metal', REJA);
  }
  for (let k = 0; k < 4; k++) {
    const y = 0.15 + k * 0.78;
    caja(0.2, 0.7, y, y + 0.035, 0.07, 0.11, 'metal', REJA);
  }

  // ---------- barred window ----------
  ventana('frente', 2.55, 5.15, 1.0, 2.72, 0, {vidrio: 0x35413f, marco: REJA, grosor: 0.06, nx: 3, ny: 1});
  for (let i = 0; i <= 17; i++) {
    const x = 2.6 + i * 0.112;
    caja(x, x + 0.028, 1.03, 2.7, -0.11, -0.08, 'metal', REJA);
    if (i % 2 === 0) caja(x - 0.018, x + 0.046, 1.5, 1.95, -0.12, -0.07, 'metal', REJA);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 4.58 + i * 0.175;
    caja(x, x + 0.028, 1.03, 2.7, -0.11, -0.08, 'metal', REJA);
  }
  for (let k = 0; k < 5; k++) {
    const y = 1.03 + k * 0.405;
    caja(4.55, 5.14, y, y + 0.03, -0.12, -0.08, 'metal', REJA);
  }
  [1.03, 1.42, 2.02, 2.36, 2.67].forEach(y => caja(2.57, 4.55, y, y + 0.03, -0.12, -0.08, 'metal', REJA));
  [2.57, 4.5, 5.11].forEach(x => caja(x, x + 0.04, 1.0, 2.72, -0.12, 0.01, 'metal', REJA));
  caja(2.45, 5.25, 0.92, 1.0, -0.1, 0.02, 'liso', BLANCO2);
  // plinth and meter cabinet
  caja(2.3, 4.6, 0, 0.16, -0.03, 0.02, 'concreto', 0xa9a59d);
  caja(4.62, 5.38, 0.08, 0.9, -0.07, 0.02, 'metal', 0xd0cec8);
  caja(4.7, 5.3, 0.16, 0.82, -0.09, -0.06, 'metal', 0xb8b7b2);
  caja(4.82, 5.18, 0.42, 0.7, -0.1, -0.08, 'metal', 0x77797a);
  for (let i = 0; i < 3; i++) caja(4.78, 5.22, 0.2 + i * 0.06, 0.225 + i * 0.06, -0.105, -0.08, 'metal', 0x77797a);

  // ---------- central glass entrance ----------
  pano('frente', 5.45, 7.6, 0, 2.8, 0.88, 'liso', 0x4a4d4d);
  caja(5.45, 7.6, 0, 0.08, 0.25, 0.9, 'concreto', 0x9b978f);
  ventana('frente', 5.47, 6.55, 0.08, 2.6, 0.3, {vidrio: 0x58676a, marco: ALU, grosor: 0.08, nx: 1, ny: 1});
  ventana('frente', 6.55, 7.58, 0.08, 2.6, 0.3, {vidrio: 0x58676a, marco: ALU, grosor: 0.08, nx: 1, ny: 1});
  caja(5.45, 7.6, 2.58, 2.8, 0.2, 0.9, 'metal', ALU);
  caja(5.45, 5.49, 0, 2.7, 0.2, 0.9, 'metal', ALU);
  caja(7.56, 7.6, 0, 2.7, 0.2, 0.9, 'metal', ALU);
  caja(6.66, 6.7, 0.95, 1.5, 0.18, 0.28, 'metal', 0xd8dada);
  // frosted curves on the left pane
  for (let i = 0; i < 4; i++) {
    const x = 5.6 + i * 0.2;
    for (let k = 0; k < 5; k++) {
      const y = 0.2 + k * 0.2;
      const a = x + 0.06 * Math.sin(k * 0.9 + i), b = x + 0.06 * Math.sin((k + 1) * 0.9 + i);
      cuad([a, y, 0.265], [a + 0.025, y, 0.265], [b + 0.025, y + 0.2, 0.265], [b, y + 0.2, 0.265], 'liso', 0xb4bebe);
    }
  }
  caja(6.95, 7.3, 1.75, 2.0, 0.24, 0.31, 'liso', 0xe9ecec);
  // white shutter housing / canopy above
  caja(5.42, 7.62, 2.68, 3.2, -0.4, 0.05, 'liso', 0xe2e1dc);
  cuad([5.42, 3.2, -0.4], [7.62, 3.2, -0.4], [7.62, 3.4, 0], [5.42, 3.4, 0], 'liso', 0xd2d1cc);
  caja(5.42, 7.62, 2.64, 2.7, -0.43, 0, 'metal', GRIS);
  aviso('frente', 6.38, 6.72, 2.92, 3.08, -0.41, '75-34', {fondo: 0x49645c, tinta: 0xffffff});
  // dark strip beside the entrance
  caja(5.1, 5.42, 2.8, 3.17, -0.03, 0.02, 'liso', 0x3a3b3d);

  // ---------- SOPRANOS barber shop ----------
  pano('frente', 7.85, 10.75, 0, 2.8, 0.88, 'liso', OSC);
  caja(7.85, 10.75, 0, 0.1, 0.45, 0.9, 'liso', 0x33302e);
  ventana('frente', 7.88, 8.85, 0.1, 2.5, 0.75, {vidrio: 0x202a2e, marco: NEGRO, grosor: 0.08});
  ventana('frente', 8.85, 10.73, 0.1, 2.5, 0.5, {vidrio: 0x34444a, marco: NEGRO, grosor: 0.07, nx: 2, ny: 1});
  caja(8.82, 8.9, 0, 2.8, 0.45, 0.9, 'liso', NEGRO);
  caja(7.85, 10.75, 2.48, 2.8, 0.4, 0.9, 'liso', NEGRO);
  // timber bench along the shopfront
  caja(9.0, 10.55, 0.62, 0.69, 0.2, 0.48, 'liso', 0x9a6c40);
  [9.1, 9.75, 10.4].forEach(x => caja(x, x + 0.05, 0, 0.62, 0.24, 0.46, 'metal', NEGRO));
  // folded white gate at the right
  for (let i = 0; i < 5; i++) {
    const x = 10.36 + i * 0.085;
    caja(x, x + 0.03, 0, 2.6, 0.06, 0.1, 'metal', REJA);
  }
  for (let k = 0; k < 4; k++) {
    const y = 0.15 + k * 0.78;
    caja(10.34, 10.76, y, y + 0.035, 0.05, 0.09, 'metal', REJA);
  }

  // black awning
  const ax0 = 7.65, ax1 = 10.95, zf = -0.9, ya = 3.32, yb = 2.57, yc = 2.32;
  cuad([ax0, yb, zf], [ax1, yb, zf], [ax1, ya, 0], [ax0, ya, 0], 'liso', 0x29282b);
  caja(ax0, ax1, yc, yb, zf - 0.02, zf + 0.02, 'liso', 0x1d1c1f);
  [ax0, ax1].forEach(x => cuad([x, ya, 0], [x, yb, zf], [x, yc, zf], [x, 2.95, 0], 'liso', 0x1f1e21));
  caja(ax0, ax1, 3.28, 3.35, -0.06, 0.02, 'metal', NEGRO);
  aviso('frente', 8.6, 9.95, 2.82, 3.1, -0.62, 'SOPRANOS', {fondo: 0x29282b, tinta: 0xd9d5cc});
  caja(8.75, 9.8, 2.77, 2.8, -0.68, -0.6, 'liso', 0xa8433a);
  aviso('frente', 9.5, 10.85, 2.35, 2.54, zf - 0.03, 'Corte & Barba', {fondo: 0x1d1c1f, tinta: 0xffffff});

  // barber pole
  caja(7.65, 7.81, 1.42, 1.5, -0.17, 0.02, 'metal', 0xc9cccc);
  caja(7.65, 7.81, 2.08, 2.16, -0.17, 0.02, 'metal', 0xc9cccc);
  const tiras = [0xb8323a, 0xf0f0ee, 0x2c4b8f, 0xf0f0ee];
  for (let i = 0; i < 8; i++) {
    const y = 1.5 + i * 0.0725;
    caja(7.67, 7.79, y, y + 0.0725, -0.15, -0.02, 'liso', tiras[i % 4]);
  }

  // downpipe at the right corner
  caja(10.87, 10.94, 3.3, 5.8, -0.07, 0.01, 'metal', 0xb9b8b3);

  // ---------- back facade (inferred) ----------
  rejilla(0.6, W - 0.6, 3.5, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.15});
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, D - 0.07, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 7.6, 9.8, 1.0, 2.4, D - 0.07, {vidrio: VID, marco: ALU, nx: 2});
  pano('fondo', 4.9, 5.9, 0, 2.2, D - 0.001, 'metal', 0x6f7474);
}
