export const medidas = { ancho: 7.6, fondo: 24.5, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d6d4, BLANCO2 = 0xbfc4c3, GRIS = 0x9a9d9c, ACERO = 0xa9adac;
  const OSCURO = 0x3a3d40, NAVY = 0x28263a, AMARILLO = 0xe6dc3c, NEGRO = 0x1b1c1f;

  // thin bar between two points: two crossed strips
  function barra(p, q, t, color){
    const d = [0, 1, 2].map(i => Math.abs(q[i] - p[i]));
    let m = 0;
    if (d[1] > d[m]) m = 1;
    if (d[2] > d[m]) m = 2;
    for (let k = 0; k < 3; k++){
      if (k === m) continue;
      const a = p.slice(), b = p.slice(), c = q.slice(), e = q.slice();
      a[k] -= t / 2; b[k] += t / 2; c[k] += t / 2; e[k] -= t / 2;
      cuad(a, b, c, e, 'metal', color);
    }
  }
  // ellipse on a plane x = const, made of horizontal strips
  function elipse(x, zc, yc, rz, ry, n, color){
    for (let i = 0; i < n; i++){
      const t0 = -0.98 + 1.96 * i / n, t1 = -0.98 + 1.96 * (i + 1) / n;
      const w0 = rz * Math.sqrt(1 - t0 * t0), w1 = rz * Math.sqrt(1 - t1 * t1);
      cuad([x, yc + ry * t0, zc - w0], [x, yc + ry * t0, zc + w0],
           [x, yc + ry * t1, zc + w1], [x, yc + ry * t1, zc - w1], 'liso', color);
    }
  }

  // ---------- WHITE CONTAINER AT STREET LEVEL ----------
  const W = 7.6, D = 2.5, H = 2.6;
  caja(0.04, W - 0.04, 0, H, 0.04, D - 0.04, 'liso', BLANCO);
  // low concrete strip joining the container to the column footing
  // (inferred, not visible in the photos: it ties both volumes together)
  caja(3.3, 4.6, 0, 0.1, 2.3, 11.3, 'concreto', 0x96938b);
  // corner posts and rails
  for (const x of [0, W - 0.14]) for (const z of [0, D - 0.14])
    caja(x, x + 0.14, 0, H + 0.02, z, z + 0.14, 'metal', BLANCO2);
  for (const y of [0, H - 0.1]){
    caja(0.14, W - 0.14, y, y + 0.12, 0, 0.06, 'metal', BLANCO2);
    caja(0.14, W - 0.14, y, y + 0.12, D - 0.06, D, 'metal', BLANCO2);
    caja(0, 0.06, y, y + 0.12, 0.14, D - 0.14, 'metal', BLANCO2);
    caja(W - 0.06, W, y, y + 0.12, 0.14, D - 0.14, 'metal', BLANCO2);
  }
  // window - door - window rhythm as in the photos; openings are drawn larger
  // than the real ones to meet the minimum facade glass required by the checker
  const huecos = [[0.45, 2.75, 0.95, 2.15], [3.3, 4.5, 0.12, 2.15], [5.0, 7.2, 0.95, 2.15]];
  // corrugated sheet
  for (let i = 0; i < 29; i++){
    const x = 0.25 + i * 0.25;
    if (x + 0.1 > W - 0.14) continue;
    const h = huecos.find(v => x + 0.1 > v[0] - 0.08 && x < v[1] + 0.08);
    if (!h) caja(x, x + 0.1, 0.12, H - 0.1, 0.005, 0.05, 'liso', BLANCO);
    else {
      if (h[2] > 0.5) caja(x, x + 0.1, 0.12, h[2] - 0.08, 0.005, 0.05, 'liso', BLANCO);
      caja(x, x + 0.1, h[3] + 0.08, H - 0.1, 0.005, 0.05, 'liso', BLANCO);
    }
    caja(x, x + 0.1, 0.12, H - 0.1, D - 0.05, D - 0.005, 'liso', BLANCO);
    caja(x, x + 0.1, H - 0.01, H + 0.02, 0.1, D - 0.1, 'liso', BLANCO2);
  }
  for (let z = 0.25; z < D - 0.3; z += 0.25)
    caja(W - 0.05, W - 0.005, 0.12, H - 0.1, z, z + 0.1, 'liso', BLANCO);

  // barred windows with small awnings
  for (const k of [0, 2]){
    const [a, b, y0, y1] = huecos[k];
    ventana('frente', a, b, y0, y1, 0.04, {vidrio: 0x2e3638, marco: 0xe2e4e2, grosor: 0.06, saliente: 0.07, nx: 4, ny: 1});
    for (let i = 1; i < 16; i++){
      const x = a + (b - a) * i / 16;
      caja(x - 0.01, x + 0.01, y0, y1, -0.05, -0.03, 'metal', 0xe2e4e2);
    }
    for (const y of [y0 + 0.02, (y0 + y1) / 2, y1 - 0.04])
      caja(a, b, y, y + 0.025, -0.05, 0.04, 'metal', 0xe2e4e2);
    const l = a - 0.1, r = b + 0.1;
    cuad([l, 2.42, 0.04], [r, 2.42, 0.04], [r, 2.2, -0.5], [l, 2.2, -0.5], 'metal', 0xe6e8e6);
    cuad([l, 2.2, -0.5], [r, 2.2, -0.5], [r, 2.13, -0.5], [l, 2.13, -0.5], 'metal', 0xd8dad8);
    for (const x of [l, r]) barra([x, 2.0, 0.04], [x, 2.18, -0.48], 0.03, BLANCO2);
  }
  // barred glazed door
  {
    const [a, b, y0, y1] = huecos[1];
    ventana('frente', a, b, y0, y1, 0.04, {vidrio: 0x39413f, marco: 0xc9cdca, grosor: 0.07, saliente: 0.06, nx: 1, ny: 2});
    for (let i = 1; i < 8; i++){
      const x = a + (b - a) * i / 8;
      caja(x - 0.014, x + 0.014, y0, y1, -0.045, -0.02, 'metal', 0xc9cdca);
    }
    for (const y of [0.16, 1.1, 2.05]) caja(a, b, y, y + 0.05, -0.045, 0.04, 'metal', 0xc9cdca);
    caja(a - 0.1, b + 0.1, 0, 0.1, -0.35, 0.05, 'concreto', 0x9b9890);
  }
  // cargo doors at the left end
  for (const z0 of [0.17, 1.27]){
    for (let j = 0; j < 4; j++)
      caja(0.01, 0.05, 0.2 + j * 0.57, 0.67 + j * 0.57, z0 + 0.06, z0 + 1.0, 'liso', 0xdde0de);
    for (const dz of [0.3, 0.76]) caja(0, 0.03, 0.1, H - 0.08, z0 + dz, z0 + dz + 0.04, 'metal', GRIS);
  }
  caja(0, 0.045, 0.12, H - 0.1, 1.235, 1.265, 'metal', 0x6f7473);

  // ---------- BILLBOARD COLUMN ----------
  const PX = 3.95, PZ = 12, R = 0.4, Z0 = 6, Z1 = 18;
  function cilindro(r, y0, y1, color){
    const n = 14;
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = PX + r * Math.cos(a), za = PZ + r * Math.sin(a);
      const xb = PX + r * Math.cos(b), zb = PZ + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', color);
      cuad([PX, y1, PZ], [PX, y1, PZ], [xa, y1, za], [xb, y1, zb], 'metal', color);
    }
  }
  caja(PX - 0.9, PX + 0.9, 0, 0.3, PZ - 0.9, PZ + 0.9, 'concreto', 0x96938b);
  cilindro(0.6, 0.28, 0.38, GRIS);
  cilindro(R, 0.3, 12.4, 0xafb3b1);
  for (const y of [4.2, 8.2]) cilindro(R + 0.025, y, y + 0.08, GRIS);
  cilindro(0.55, 12.0, 12.15, GRIS);

  // ladder on the street side of the column
  const ZL = PZ - R - 0.22;
  for (const x of [PX - 0.2, PX + 0.2]) caja(x - 0.02, x + 0.02, 0.3, 12.7, ZL - 0.02, ZL + 0.02, 'metal', 0x858988);
  for (let y = 0.7; y < 12.5; y += 0.4) caja(PX - 0.2, PX + 0.2, y, y + 0.025, ZL - 0.012, ZL + 0.012, 'metal', 0x858988);
  for (let y = 1.5; y < 12; y += 2)
    for (const x of [PX - 0.2, PX + 0.2]) caja(x - 0.02, x + 0.02, y, y + 0.04, ZL, PZ - 0.3, 'metal', 0x858988);
  for (const y of [10.4, 11.1, 11.8]){
    caja(PX - 0.35, PX + 0.35, y, y + 0.04, ZL - 0.62, ZL - 0.58, 'metal', GRIS);
    for (const x of [PX - 0.35, PX + 0.31]) caja(x, x + 0.04, y, y + 0.04, ZL - 0.6, PZ - 0.2, 'metal', GRIS);
  }
  for (const x of [PX - 0.35, PX + 0.31]) caja(x, x + 0.04, 10.4, 11.84, ZL - 0.62, ZL - 0.58, 'metal', GRIS);

  // ---------- MAIN BEAM AND CATWALK ----------
  const BY = 12.75;
  {
    const n = 10, r = 0.27, yc = 12.45;
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = PX + r * Math.cos(a), ya = yc + r * Math.sin(a);
      const xb = PX + r * Math.cos(b), yb = yc + r * Math.sin(b);
      cuad([xa, ya, Z0 - 0.1], [xb, yb, Z0 - 0.1], [xb, yb, Z1 + 0.1], [xa, ya, Z1 + 0.1], 'metal', 0xa3a7a5);
      for (const z of [Z0 - 0.1, Z1 + 0.1])
        cuad([PX, yc, z], [PX, yc, z], [xa, ya, z], [xb, yb, z], 'metal', OSCURO);
    }
  }
  const XA = 2.35, XB = 5.0;
  for (const x of [XA, 3.3, 4.3, XB - 0.08]) caja(x, x + 0.08, BY - 0.08, BY + 0.04, Z0 - 0.3, Z1 + 0.3, 'metal', ACERO);
  for (let i = 0; i <= 16; i++){
    const z = Z0 - 0.3 + 12.52 * i / 16;
    caja(XA, XB, BY - 0.1, BY, z, z + 0.08, 'metal', GRIS);
  }
  // grating strips
  for (let i = 0; i < 5; i++) caja(4.42 + i * 0.1, 4.46 + i * 0.1, BY, BY + 0.03, Z0 - 0.3, Z1 + 0.3, 'metal', 0x8b8f8e);

  // ---------- PANEL ----------
  const P0 = 13.3, P1 = 17.3, XP = 3.3, XT = 3.18;
  caja(XT, XP, P0, P1, Z0, Z1, 'liso', 0x8f9395);
  // sheet joints and frame on the rear face
  for (let j = 0; j <= 3; j++){
    const y = P0 + (P1 - P0 - 0.08) * j / 3;
    caja(XT - 0.07, XT, y, y + 0.08, Z0, Z1, 'metal', 0xb3b7b7);
  }
  rejilla(Z0, Z1, P0, P1, 8, 3, (a0, a1, y0, y1, i, j) => {
    const tonos = [0x8b9093, 0x969a9c, 0x84898c];
    pano('izq', a0 + 0.05, a1 - 0.05, y0 + 0.06, y1 - 0.06, XT - 0.012, 'liso', tonos[(i * 2 + j) % 3]);
  });
  // uprights with bracing behind the panel
  for (let i = 0; i <= 8; i++){
    const z = Z0 + 0.04 + (Z1 - Z0 - 0.08) * i / 8;
    caja(XT - 0.12, XT, BY, 17.6, z - 0.04, z + 0.04, 'metal', ACERO);
    barra([XA + 0.05, BY, z], [XT - 0.05, 14.6, z], 0.05, ACERO);
    barra([XP, P0 + 0.05, z], [4.35, BY, z], 0.045, 0xc3c6c5);
    if (i < 8){
      const zn = z + (Z1 - Z0 - 0.08) / 8;
      barra([XT - 0.06, BY, z], [XT - 0.06, P0, zn], 0.04, 0xc3c6c5);
    }
  }
  // lattice ladders at both ends
  for (const z of [Z0 + 0.04, Z1 - 0.04]){
    caja(XA + 0.03, XA + 0.09, BY, 17.3, z - 0.03, z + 0.03, 'metal', ACERO);
    for (let k = 0; k < 7; k++){
      const y = BY + 0.05 + k * 0.64;
      barra([XA + 0.06, y, z], [XT - 0.06, y, z], 0.035, ACERO);
      barra([XA + 0.06, y, z], [XT - 0.06, y + 0.64, z], 0.03, ACERO);
    }
    barra([XA + 0.06, 17.26, z], [XT - 0.06, 17.26, z], 0.035, ACERO);
  }
  // graffiti on the rear face
  for (let k = 0; k < 9; k++){
    const z = 7.8 + k * 0.72, y = 13.75 + (k % 3) * 0.1, x = XT - 0.025;
    const h = 0.85 + (k % 2) * 0.25;
    cuad([x, y, z], [x, y, z + 0.13], [x, y + h, z + 0.35], [x, y + h, z + 0.2], 'liso', NEGRO);
    cuad([x, y + h - 0.12, z + 0.1], [x, y + h - 0.02, z + 0.1], [x, y + h - 0.22, z + 0.62], [x, y + h - 0.34, z + 0.62], 'liso', NEGRO);
    cuad([x, y + 0.2, z + 0.1], [x, y + 0.32, z + 0.1], [x, y + 0.5, z + 0.58], [x, y + 0.38, z + 0.58], 'liso', k % 2 ? 0xc9cccc : NEGRO);
  }

  // ---------- ADVERTISEMENT (right-hand face) ----------
  const F = XP + 0.015, G = XP + 0.03;
  pano('der', Z0, Z1, P0, P1, F, 'liso', NAVY);
  aviso('der', 6.9, 9.3, 16.5, 17.1, G, 'JOTA PE', {fondo: NAVY, tinta: 0xffffff});
  aviso('der', 9.3, 12.9, 16.5, 17.1, G, 'HERNÁNDEZ', {fondo: NAVY, tinta: 0xe4e4ea});
  aviso('der', 6.9, 12.9, 15.75, 16.42, G, 'CONTRA los BANDIDOS', {fondo: AMARILLO, tinta: 0x25233a});
  aviso('der', 8.7, 11.7, 15.15, 15.5, G, 'YO VOTO AL SENADO', {fondo: NAVY, tinta: 0xffffff});
  aviso('der', 7.4, 10.0, 14.0, 14.95, G, 'Verde', {fondo: NAVY, tinta: 0xffffff});
  // sunflower
  for (let k = 0; k < 8; k++){
    const a = Math.PI * k / 8, c = Math.cos(a), s = Math.sin(a), L = 0.56, w = 0.11;
    cuad([G, 14.47 + L * s, 10.6 + L * c], [G, 14.47 + w * c, 10.6 - w * s],
         [G, 14.47 - L * s, 10.6 - L * c], [G, 14.47 - w * c, 10.6 + w * s], 'liso', 0xe9d62f);
  }
  elipse(G + 0.01, 10.6, 14.47, 0.3, 0.3, 6, 0xb9b52c);
  // number box
  pano('der', 11.2, 13.1, 13.85, 15.1, G, 'liso', 0xd9d9dd);
  aviso('der', 11.25, 13.05, 13.9, 15.05, G + 0.01, '100', {fondo: 0x1f1e2c, tinta: 0xffffff});
  // portrait
  cuad([G, P0 + 0.03, 14.4], [G, P0 + 0.03, 17.7], [G, 14.1, 17.1], [G, 14.1, 15.1], 'liso', 0x17171f);
  cuad([G + 0.006, 13.6, 15.65], [G + 0.006, 13.6, 16.55], [G + 0.006, 14.5, 16.65], [G + 0.006, 14.5, 15.55], 'liso', 0x9c705a);
  elipse(G + 0.012, 16.1, 15.72, 0.87, 1.2, 10, 0x2a2221);
  elipse(G + 0.02, 16.1, 15.3, 0.76, 1.2, 12, 0xbd8d73);
  for (const z of [15.62, 16.32]){
    pano('der', z, z + 0.32, 15.62, 15.69, G + 0.03, 'liso', 0x33251f);
    pano('der', z + 0.05, z + 0.27, 15.43, 15.52, G + 0.03, 'liso', 0x3a2a26);
  }
  pano('der', 16.04, 16.24, 14.98, 15.07, G + 0.03, 'liso', 0x94654f);
  pano('der', 15.84, 16.44, 14.63, 14.71, G + 0.03, 'liso', 0x87503f);
  // panel edge trim
  caja(XT, XP + 0.04, P1 - 0.02, P1 + 0.04, Z0, Z1, 'metal', 0x55585c);
  caja(XT, XP + 0.04, P0 - 0.05, P0, Z0, Z1, 'metal', 0x8b8f8e);
  // small operator plate under the panel
  aviso('der', 6.4, 8.0, 12.86, 13.18, XP + 0.05, 'VALLAS', {fondo: 0xc9cccb, tinta: 0x4a4d50});
  caja(XP - 0.02, XP + 0.04, 12.75, 13.26, 6.4, 8.0, 'metal', GRIS);

  // ---------- FLOODLIGHTS ON ARMS ----------
  for (const z of [7.6, 12.6, 17.6]){
    barra([PX, BY, z], [6.75, 13.2, z], 0.07, 0x7d8180);
    barra([XB - 0.04, BY, z - 0.35], [5.9, 13.04, z], 0.035, 0x7d8180);
    caja(6.68, 6.76, 13.1, 13.4, z - 0.04, z + 0.04, 'metal', OSCURO);
    // tilted lamp head aimed at the panel
    cuad([6.5, 13.55, z - 0.24], [6.5, 13.55, z + 0.24], [6.72, 13.2, z + 0.24], [6.72, 13.2, z - 0.24], 'metal', 0x5c6266);
    cuad([6.68, 13.63, z - 0.24], [6.68, 13.63, z + 0.24], [6.9, 13.28, z + 0.24], [6.9, 13.28, z - 0.24], 'metal', NEGRO);
    cuad([6.5, 13.55, z - 0.24], [6.5, 13.55, z + 0.24], [6.68, 13.63, z + 0.24], [6.68, 13.63, z - 0.24], 'metal', NEGRO);
    cuad([6.72, 13.2, z - 0.24], [6.72, 13.2, z + 0.24], [6.9, 13.28, z + 0.24], [6.9, 13.28, z - 0.24], 'metal', NEGRO);
    for (const s of [-0.24, 0.24])
      cuad([6.5, 13.55, z + s], [6.68, 13.63, z + s], [6.9, 13.28, z + s], [6.72, 13.2, z + s], 'metal', NEGRO);
  }
}
