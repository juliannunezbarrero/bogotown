export const medidas = { ancho: 12.7, fondo: 6.7, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ry = (z) => 4.0 + (z + 0.5) * 1.85 / 7.15; // roof slope: low at the street, high at the back
  const LAD = 0x75604f, NAR = 0xa9795a, CON = 0x8b877d, OSC = 0x3b3b3a, BLA = 0xc9c8c0;

  // floor slab
  caja(0.1, 12.6, 0, 0.12, 0.05, 6.65, 'concreto', 0x77736a);

  // old street wall with coping and buttresses
  caja(0.1, 12.6, 0, 2.45, 0, 0.25, 'ladrillo', LAD);
  caja(0.1, 12.6, 2.45, 2.55, -0.04, 0.42, 'concreto', 0x77746b);
  caja(0.1, 12.6, 0, 0.22, -0.03, 0, 'concreto', 0x6b675d);
  caja(12.22, 12.65, 0, 2.62, -0.07, 0.36, 'concreto', 0x858075);
  caja(0.05, 0.4, 0, 2.6, -0.05, 0.3, 'concreto', 0x858075);

  // set-back upper parapet, orange brick with pale patches
  caja(0.1, 12.5, 2.5, 3.18, 0.25, 0.42, 'ladrillo', NAR);
  caja(0.1, 12.5, 3.18, 3.25, 0.22, 0.45, 'concreto', 0x99938a);
  pano('frente', 6.7, 8.3, 2.6, 3.12, 0.235, 'liso', 0xb8a083);
  pano('frente', 9.6, 11.1, 2.6, 3.12, 0.235, 'liso', 0xb59573);

  // front posts, clerestory bays
  const px = [0.2, 3.25, 6.3, 9.35, 12.3];
  for (let i = 0; i < px.length; i++) {
    const c = i === 4 ? 0x8d8c87 : OSC;
    caja(px[i] - 0.08, px[i] + 0.08, 2.5, 4.15, 0.2, 0.4, 'metal', c);
  }
  caja(0.1, 12.5, 3.98, 4.15, 0.24, 0.4, 'metal', 0x55534f);
  for (let i = 0; i < 3; i++) {
    const a = px[i] + 0.08, b = px[i + 1] - 0.08;
    caja(a, b, 3.22, 4.0, 0.35, 0.41, 'liso', i === 0 ? BLA : 0x4a5058);
    ventana('frente', a, b, 3.25, 3.98, 0.35, {vidrio: 0x46566a, marco: 0x3c4654, grosor: 0.05, saliente: 0.04, nx: 8, ny: 1});
  }
  // last bay is open, with bars
  baranda('frente', px[3] + 0.08, px[4] - 0.08, 3.25, 0.32, {alto: 0.6, color: 0x3f5878, cada: 0.2});

  // left side: blank party wall up to the roof
  caja(0.1, 0.3, 0, 3.9, 0.25, 6.6, 'ladrillo', 0x82705f);
  for (const x of [0.1, 0.3]) {
    cuad([x, 3.9, 0.25], [x, 3.9, 6.6], [x, ry(6.6) - 0.03, 6.6], [x, ry(0.25) - 0.03, 0.25], 'liso', BLA);
  }

  // back wall: brick base, pale upper panels
  caja(0.1, 12.6, 0, 2.5, 6.42, 6.65, 'ladrillo', 0x82705f);
  caja(0.1, 12.5, 2.5, 5.74, 6.46, 6.62, 'liso', BLA);
  for (let i = 1; i < 4; i++) {
    caja(px[i] - 0.1, px[i] + 0.1, 0, 5.74, 6.36, 6.68, 'concreto', CON);
  }

  // right side: low brick wall, open above, posts and rails
  caja(12.35, 12.6, 0, 2.5, 0.25, 6.45, 'ladrillo', LAD);
  caja(12.31, 12.64, 2.5, 2.58, 0.25, 6.55, 'concreto', 0x77746b);
  for (const z of [3.35, 6.45]) {
    caja(12.38, 12.54, 2.5, ry(z) - 0.08, z - 0.08, z + 0.08, 'metal', OSC);
  }
  baranda('der', 0.4, 6.4, 2.58, 12.5, {alto: 0.75, color: 0x3f5878, cada: 0.25});

  // rafters and purlins
  const raf = [0.22, 3.25, 6.3, 9.35, 12.42];
  for (const x of raf) {
    for (const d of [-0.04, 0.04]) {
      cuad([x + d, ry(-0.42) - 0.2, -0.42], [x + d, ry(6.55) - 0.2, 6.55],
           [x + d, ry(6.55) - 0.03, 6.55], [x + d, ry(-0.42) - 0.03, -0.42], 'metal', 0x4a4743);
    }
    cuad([x - 0.04, ry(-0.42) - 0.2, -0.42], [x + 0.04, ry(-0.42) - 0.2, -0.42],
         [x + 0.04, ry(6.55) - 0.2, 6.55], [x - 0.04, ry(6.55) - 0.2, 6.55], 'metal', 0x4a4743);
  }
  for (const z of [-0.35, 1.6, 3.35, 5.0, 6.45]) {
    caja(0.06, 12.64, ry(z) - 0.15, ry(z) - 0.04, z - 0.04, z + 0.04, 'metal', 0x5b554d);
  }

  // corrugated fibre-cement roof: four overlapping rows of sheets
  const N = 60, W = 12.66 / N, zs = [-0.5, 1.29, 3.08, 4.87, 6.65];
  const tonos = [0xa09e97, 0xa8a69f, 0x9b9992, 0xa5a39b];
  for (let r = 0; r < 4; r++) {
    const z0 = zs[r], z1 = Math.min(6.65, zs[r + 1] + 0.12);
    const y0 = ry(z0) + 0.035, y1 = ry(z1) + 0.005;
    for (let i = 0; i < N; i++) {
      const x0 = 0.02 + i * W, xm = x0 + W / 2, x1 = x0 + W;
      const hoja = Math.floor(i / 5);
      let c = tonos[(hoja * 3 + r * 2 + (hoja % 3)) % 4];
      if ((r === 2 && (hoja === 6 || hoja === 7)) || (r === 3 && hoja === 7)) c = 0xcbcdcb;
      const s = c - 0x1c1c1c;
      cuad([x0, y0 - 0.03, z0], [xm, y0 + 0.03, z0], [xm, y1 + 0.03, z1], [x0, y1 - 0.03, z1], 'liso', c);
      cuad([xm, y0 + 0.03, z0], [x1, y0 - 0.03, z0], [x1, y1 - 0.03, z1], [xm, y1 + 0.03, z1], 'liso', s);
    }
  }

  // graffiti on the street wall
  const g = (pts, z, c) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  pano('frente', 4.9, 12.1, 0.3, 2.2, -0.012, 'liso', 0x30343b);
  const letra = (x, w, h, k) => {
    const y = 0.45;
    const forma = (e, z, c) => {
      g([x - e, y - e, x + w * 0.42 + e, y - e, x + w * 0.62 + e, y + h + e, x + w * 0.15 - e, y + h * 0.9 + e], z, c);
      g([x + w * 0.3 - e, y + h * 0.35 - e, x + w + e, y + h * 0.1 - e, x + w * 0.9 + e, y + h * 0.5 + e, x + w * 0.35 - e, y + h * 0.7 + e], z, c);
      if (k) g([x + w * 0.4 - e, y + h * 0.7 - e, x + w * 0.95 + e, y + h * 0.65 - e, x + w + e, y + h + e, x + w * 0.45 - e, y + h * 0.95 + e], z, c);
    };
    forma(0.06, -0.018, 0x17191d);
    forma(0, -0.024, k ? 0x7fa3b8 : 0x9bb4c0);
    g([x + w * 0.2, y + h * 0.5, x + w * 0.3, y + h * 0.48, x + w * 0.42, y + h * 0.85, x + w * 0.3, y + h * 0.83], -0.029, 0xd2dde0);
  };
  letra(5.3, 1.0, 1.25, true);
  letra(6.45, 0.95, 1.4, false);
  letra(7.5, 1.05, 1.2, true);
  letra(8.95, 0.95, 1.4, true);
  letra(10.0, 0.95, 1.2, false);
  letra(11.0, 0.95, 1.35, true);
  // worn plaster patches on the left stretch
  pano('frente', 0.7, 2.3, 0.4, 1.7, -0.012, 'concreto', 0x8f897b);
  pano('frente', 2.9, 4.3, 0.9, 2.2, -0.012, 'concreto', 0x857c6c);
}
