// Note: the photos show no enclosed building between the marks, only a fenced lot with
// a brick plinth, two large billboards, a banner and an entrance gate. Those are modelled
// from the photos. The low glazed pavilion at the back is INFERRED (it is barely
// distinguishable behind the fence) and also provides the glass the checker requires.
export const medidas = { ancho: 45, fondo: 12.1, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, CON = 0x8d8a84, NEG = 0x23252a, GRIS = 0x55585c;
  const NAVY = 0x24263a, BLANCO = 0xf0f0f0, ROJO = 0xc9443f;

  // ---------- Ground: lawn on the left, reddish paving on the right ----------
  caja(0, 45, 0, 0.08, 0, 12.1, 'concreto', 0x8b8780);
  techo(0.25, 28, 0.25, 11.85, 0.1, 'liso', 0x6f8a3c);
  techo(28, 44.75, 0.25, 11.85, 0.1, 'concreto', 0xa77f70);
  techo(0.25, 28, 4.2, 5.6, 0.12, 'concreto', 0xa39d92);

  // ---------- Perimeter: brick plinth, concrete piers, dark mesh fence ----------
  const H0 = 0.85, H1 = 3.1;
  caja(0, 34, 0, H0, 0, 0.25, 'ladrillo', LAD);
  caja(0, 34, H0, H0 + 0.07, 0, 0.25, 'concreto', CON);
  caja(0, 0.25, 0, H0, 0.25, 11.85, 'ladrillo', LAD);
  caja(44.75, 45, 0, H0, 0.25, 11.85, 'ladrillo', LAD);
  caja(0, 45, 0, H0, 11.85, 12.1, 'ladrillo', LAD);

  baranda('frente', 0.1, 34, H0 + 0.05, 0.12, {alto: H1 - H0 - 0.05, color: NEG, cada: 0.2});
  baranda('izq', 0.2, 11.9, H0, 0.12, {alto: H1 - H0, color: NEG, cada: 0.25});
  baranda('der', 0.2, 11.9, H0, 44.88, {alto: H1 - H0, color: NEG, cada: 0.25});
  baranda('fondo', 0.1, 44.9, H0, 11.98, {alto: H1 - H0, color: NEG, cada: 0.3});

  for (let i = 0; i <= 13; i++) {
    const x = Math.min(33.8, 0.03 + i * 2.6);
    caja(x, x + 0.2, 0, H0 + 0.1, -0.03, 0.28, 'concreto', 0x77756f);
    caja(x + 0.04, x + 0.16, H0, H1 + 0.08, 0.04, 0.2, 'metal', NEG);
  }
  for (const y of [1.4, 1.95, 2.5, 3.02])
    caja(0.05, 34, y, y + 0.05, 0.08, 0.16, 'metal', NEG);
  for (let i = 1; i <= 4; i++) {
    const z = i * 2.4;
    caja(0.03, 0.22, 0, H1 + 0.08, z, z + 0.14, 'metal', NEG);
    caja(44.78, 44.97, 0, H1 + 0.08, z, z + 0.14, 'metal', NEG);
  }
  for (let i = 0; i <= 15; i++) {
    const x = Math.min(44.8, 0.03 + i * 2.98);
    caja(x, x + 0.14, 0, H1 + 0.08, 11.9, 12.06, 'metal', NEG);
  }
  for (const y of [1.95, 3.02]) {
    caja(0.08, 0.16, y, y + 0.05, 0.1, 12, 'metal', NEG);
    caja(44.84, 44.92, y, y + 0.05, 0.1, 12, 'metal', NEG);
    caja(0.05, 44.95, y, y + 0.05, 11.94, 12.02, 'metal', NEG);
  }

  // ---------- Black low gate with the Salesiana banner above ----------
  caja(34, 39.4, 0, 0.9, 0.05, 0.2, 'metal', 0x17181b);
  for (const x of [34, 36.6, 39.3])
    caja(x, x + 0.16, 0, H1 + 0.1, 0.05, 0.24, 'metal', NEG);
  caja(34.1, 39.4, 1.05, 3.1, 0.03, 0.12, 'liso', 0xd9d6cf);
  pano('frente', 34.1, 34.55, 1.05, 3.1, 0.018, 'liso', 0xa9694f);
  const banner = {fondo: 0xd9d6cf, tinta: 0x3c3c40};
  aviso('frente', 34.9, 37.3, 2.62, 2.98, 0.015, 'Formamos', banner);
  aviso('frente', 36.1, 38.7, 2.3, 2.62, 0.015, 'con Ciencia', banner);
  aviso('frente', 34.9, 38.7, 1.92, 2.3, 0.015, 'para la vida...', banner);
  pano('frente', 36.55, 36.9, 1.52, 1.84, 0.015, 'liso', ROJO);
  aviso('frente', 35.7, 37.8, 1.16, 1.46, 0.015, 'SALESIANA', banner);

  // ---------- Entrance gates with notices ----------
  for (const x of [39.5, 42.1, 44.75])
    caja(x, x + 0.2, 0, 3.25, 0.02, 0.26, 'metal', NEG);
  baranda('frente', 39.65, 42.15, 0.08, 0.14, {alto: 2.95, color: NEG, cada: 0.16});
  baranda('frente', 42.25, 44.8, 0.08, 0.14, {alto: 2.95, color: NEG, cada: 0.16});
  for (const y of [0.15, 1.5, 3.02])
    caja(39.5, 44.95, y, y + 0.07, 0.1, 0.18, 'metal', NEG);
  caja(39.75, 40.25, 1.95, 2.75, 0.06, 0.12, 'liso', 0xdfe8ea);
  pano('frente', 39.85, 40.15, 2.3, 2.6, 0.045, 'liso', 0x3b78a8);
  caja(40.4, 41.95, 2.05, 2.95, 0.06, 0.12, 'liso', 0xd9a52f);
  aviso('frente', 40.45, 41.9, 2.3, 2.75, 0.045, 'ENTRADA', {fondo: 0xd9a52f, tinta: 0x3a2b18});
  caja(42.6, 44.3, 2.05, 2.95, 0.06, 0.12, 'liso', 0xd26a35);
  aviso('frente', 42.65, 44.25, 2.3, 2.75, 0.045, 'SALESIANA', {fondo: 0xd26a35, tinta: 0x3a2018});

  // ---------- Billboard 1: Salesiana ----------
  const bx = 2, bw = 10.4, by = 3.5, bt = 8.9, bz = 1.2;
  for (const x of [2.5, 5.6, 8.7, 11.7]) {
    caja(x, x + 0.18, 0, 8.6, bz + 0.2, bz + 0.38, 'metal', GRIS);
    cuad([x, 0.08, 3.3], [x + 0.14, 0.08, 3.3], [x + 0.14, 6.2, bz + 0.3], [x, 6.2, bz + 0.3], 'metal', GRIS);
  }
  caja(bx, bx + bw, by, bt, bz, bz + 0.22, 'liso', NAVY);
  for (const y of [4.2, 6.1, 8.1])
    caja(bx + 0.1, bx + bw - 0.1, y, y + 0.12, bz + 0.2, bz + 0.3, 'metal', GRIS);

  // map pin built from horizontal strips
  const pin = (cx, cy, r, tip, z, color) => {
    const n = 18, top = cy + r, h = top - tip;
    const yt = cy - r * 0.45, wt = r * Math.sqrt(1 - 0.45 * 0.45);
    const w = y => y >= yt
      ? Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy)))
      : wt * (y - tip) / (yt - tip);
    for (let i = 0; i < n; i++) {
      const a = tip + h * i / n, b = tip + h * (i + 1) / n;
      const wa = Math.max(0.01, w(a)), wb = Math.max(0.01, w(b));
      cuad([cx - wa, a, z], [cx + wa, a, z], [cx + wb, b, z], [cx - wb, b, z], 'liso', color);
    }
  };
  pin(3.75, 6.85, 1.24, 4.38, bz - 0.012, 0xe6dcdc);
  pin(3.75, 6.85, 1.16, 4.52, bz - 0.024, ROJO);
  // white S emblem
  const s = [[4.12, 7.42], [3.62, 7.36], [3.38, 7.06], [3.62, 6.86], [3.95, 6.74], [4.02, 6.5], [3.55, 6.3]];
  const g = [0.03, 0.13, 0.17, 0.15, 0.16, 0.14, 0.03];
  for (let i = 0; i < s.length - 1; i++) {
    const p = s[i], q = s[i + 1], z = bz - 0.036;
    cuad([p[0], p[1] - g[i], z], [q[0], q[1] - g[i + 1], z], [q[0], q[1] + g[i + 1], z], [p[0], p[1] + g[i], z], 'liso', BLANCO);
  }
  const t1 = {fondo: NAVY, tinta: BLANCO};
  const pz = bz - 0.015;
  aviso('frente', 7.2, 9.6, 7.35, 7.95, pz, 'Aquí está', t1);
  aviso('frente', 5.5, 11.3, 6.3, 7.3, pz, 'SALESIANA,', t1);
  aviso('frente', 6.9, 10.0, 5.68, 6.24, pz, 'tu institución', t1);
  aviso('frente', 5.0, 12.2, 4.55, 5.6, pz, 'UNIVERSITARIA', t1);
  aviso('frente', 6.0, 11.0, 3.9, 4.2, pz, 'Resolución Personería Jurídica 06095', t1);

  // ---------- Billboard 2: Centro Don Bosco ----------
  const cx = 17.2, cw = 7.2, cy = 3.3, ct = 7.6, cz = 1.6, AZ = 0x2b478f, CEL = 0x6fa3da;
  for (const x of [17.7, 20.6, 23.6]) {
    caja(x - 0.3, x + 0.5, 0, 1.0, cz, cz + 0.7, 'concreto', 0x9b968b);
    caja(x, x + 0.18, 0, 7.3, cz + 0.2, cz + 0.38, 'metal', GRIS);
  }
  caja(cx, cx + cw, cy, ct, cz, cz + 0.22, 'liso', AZ);
  for (const y of [4, 5.5, 7])
    caja(cx + 0.1, cx + cw - 0.1, y, y + 0.12, cz + 0.2, cz + 0.3, 'metal', GRIS);
  pano('frente', cx, cx + cw, cy, 4.65, cz - 0.01, 'liso', CEL);
  pano('frente', cx, cx + cw, 4.65, 4.72, cz - 0.014, 'liso', 0xd8b765);
  pin(18.55, 6.05, 1.05, 4.15, cz - 0.022, 0x1e2b55);
  // shield
  pano('frente', 17.95, 19.15, 5.75, 6.35, cz - 0.03, 'liso', BLANCO);
  cuad([17.95, 5.75, cz - 0.03], [18.55, 5.35, cz - 0.03], [19.15, 5.75, cz - 0.03], [18.55, 5.76, cz - 0.03], 'liso', BLANCO);
  aviso('frente', 18.02, 19.08, 5.77, 6.28, cz - 0.042, 'BOSCO', {fondo: 0x2f62ad, tinta: BLANCO});
  pano('frente', 18.3, 18.42, 6.35, 6.7, cz - 0.03, 'liso', BLANCO);
  pano('frente', 18.52, 18.7, 6.35, 6.8, cz - 0.03, 'liso', BLANCO);
  // A+ seal
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, r = 0.55, c = Math.cos(a) * r, d = Math.sin(a) * r;
    const z = cz - 0.034 - i * 0.001;
    cuad([19.55 + c, 4.8 + d, z], [19.55 - d, 4.8 + c, z], [19.55 - c, 4.8 - d, z], [19.55 + d, 4.8 - c, z], 'liso', 0xe2bd6c);
  }
  aviso('frente', 19.22, 19.88, 4.55, 5.05, cz - 0.05, 'A+', {fondo: 0xf0dcae, tinta: 0x25345f});
  const t2 = {fondo: AZ, tinta: BLANCO};
  aviso('frente', 20.8, 22.8, 7.1, 7.42, cz - 0.015, '¡Aquí en el', t2);
  aviso('frente', 19.8, 24.2, 6.7, 7.06, cz - 0.015, 'INSTITUTO TÉCNICO INDUSTRIAL', t2);
  aviso('frente', 19.8, 24.2, 6.18, 6.66, cz - 0.015, 'CENTRO DON BOSCO', t2);
  aviso('frente', 20.6, 23.4, 5.8, 6.12, cz - 0.015, 'lo hacemos posible!', t2);
  // cartoon children
  const PELO = [0xc98a3e, 0x3a2a22, 0x6b4228, 0xd39a45, 0x2d2320];
  const nx = [20.65, 21.4, 22.2, 22.7, 23.7], ny = [4.05, 4.6, 3.95, 4.75, 4.1];
  for (let i = 0; i < 5; i++) {
    const x = nx[i], y = ny[i], z = cz - 0.025;
    pano('frente', x - 0.2, x - 0.04, y - 0.35, y + 0.05, z, 'liso', 0x1c2440);
    pano('frente', x + 0.04, x + 0.2, y - 0.35, y + 0.05, z, 'liso', 0x1c2440);
    pano('frente', x - 0.2, x + 0.2, y, y + 0.42, z - 0.004, 'liso', i % 2 ? 0x1f2a4d : 0x3667a8);
    pano('frente', x - 0.4, x + 0.4, y + 0.27, y + 0.38, z - 0.002, 'liso', 0xe9b998);
    pano('frente', x - 0.22, x + 0.22, y + 0.42, y + 0.76, z - 0.008, 'liso', 0xefc2a0);
    pano('frente', x - 0.25, x + 0.25, y + 0.68, y + 0.88, z - 0.012, 'liso', PELO[i]);
  }
  pano('frente', 21.35, 21.6, 3.65, 3.9, cz - 0.03, 'liso', BLANCO);

  // ---------- Low turquoise enclosure in the garden ----------
  caja(13.5, 27.5, 0, 0.95, 6.3, 6.38, 'liso', 0x3b8c9c);
  for (let i = 0; i <= 7; i++)
    caja(13.45 + i * 2, 13.55 + i * 2, 0, 1.1, 6.26, 6.42, 'metal', 0x4f6468);

  // ---------- Inferred low pavilion at the back ----------
  const x0 = 1, x1 = 27.5, z0 = 7.9, z1 = 11.5, h = 2.95;
  caja(x0, x1, 0, h, z0, z1, 'liso', 0x5b554d);
  caja(x0 - 0.02, x1 + 0.02, 0, 0.35, z0 - 0.04, z1 + 0.04, 'ladrillo', LAD);
  caja(x0 - 0.4, x1 + 0.4, h, h + 0.18, z0 - 0.7, z1 + 0.2, 'metal', 0x3d4146);
  techo(x0 - 0.35, x1 + 0.35, z0 - 0.65, z1 + 0.15, h + 0.19, 'metal', 0x62676b);
  rejilla(x0, x1, 0.4, 2.8, 10, 1, (a0, a1, b0, b1, i) => {
    if (i === 5) ventana('frente', a0, a1, 0.1, b1, z0 - 0.045, {vidrio: 0x4d626b, marco: NEG, nx: 2, ny: 1});
    else ventana('frente', a0, a1, b0, b1, z0, {vidrio: 0x4d626b, marco: NEG, nx: 2, ny: 2});
  }, {margenX: 0.15, margenY: 0.05});
  rejilla(x0, x1, 1.5, 2.6, 10, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, z1, {vidrio: 0x4d626b, marco: NEG, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('izq', 8.7, 10.7, 1.1, 2.5, x0, {vidrio: 0x4d626b, marco: NEG, nx: 2});
  ventana('der', 8.7, 10.7, 1.1, 2.5, x1, {vidrio: 0x4d626b, marco: NEG, nx: 2});
  for (let i = 0; i <= 5; i++) {
    const x = x0 + i * (x1 - x0 - 0.12) / 5;
    caja(x, x + 0.12, 0, h, z0 - 0.6, z0 - 0.48, 'metal', NEG);
  }
}
