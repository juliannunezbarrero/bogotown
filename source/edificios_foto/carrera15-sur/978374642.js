export const medidas = { ancho: 6.9, fondo: 35.9, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa7a59d, BEIGE = 0xcdb78f, NEGRO = 0x1d1f23, MARCO = 0x2b2d31;
  const VID = 0x1b232b, TERRA = 0xa8683f, REJA = 0x2a1d18, CREMA = 0xc9bda3, LOSA = 0x77756f;
  const W = 6.88, HB = 3.65, HF = 11.5, HP = 14.0, HT = 8.9;

  // ---------- Massing ----------
  caja(0, W, 0, HB, 0.5, 7.8, 'concreto', GRIS);            // recessed ground floor
  caja(0, W, HB, HF, 0.1, 3.2, 'concreto', GRIS);           // front upper floors
  caja(0, W, HB, HP, 3.2, 7.8, 'concreto', GRIS);           // set-back top volume
  caja(0, 5.5, 0, HP, 7.8, 10.7, 'concreto', GRIS);         // beside light well
  caja(0, W, 0, HP, 10.7, 19.2, 'concreto', GRIS);
  caja(0, 3.5, 0, HT, 19.2, 31.0, 'concreto', GRIS);        // rear link
  caja(0, 6.6, 0, HT, 31.0, 35.7, 'concreto', GRIS);        // rear block

  // ---------- Roofs ----------
  techo(0.05, W - 0.05, 0.3, 3.2, HF + 0.01, 'concreto', LOSA);
  techo(0.15, W - 0.15, 3.4, 7.7, HP + 0.01, 'concreto', LOSA);
  techo(0.15, 5.35, 7.7, 10.8, HP + 0.01, 'concreto', LOSA);
  techo(0.15, W - 0.15, 10.8, 19.0, HP + 0.01, 'concreto', LOSA);
  techo(0.1, 3.4, 19.2, 31.0, HT + 0.01, 'concreto', LOSA);
  techo(0.1, 6.5, 31.0, 35.6, HT + 0.01, 'concreto', LOSA);
  // copings of the high volume
  caja(0, 0.15, HP, HP + 0.12, 3.2, 19.2, 'concreto', 0x918f88);
  caja(W - 0.15, W, HP, HP + 0.12, 3.2, 7.8, 'concreto', 0x918f88);
  caja(W - 0.15, W, HP, HP + 0.12, 10.7, 19.2, 'concreto', 0x918f88);
  caja(0.15, W - 0.15, HP, HP + 0.12, 19.05, 19.2, 'concreto', 0x918f88);
  // beige front of the set-back volume
  pano('frente', 0, W, HF, HP, 3.18, 'liso', CREMA);
  caja(0, W, HP - 0.12, HP + 0.12, 3.05, 3.35, 'concreto', 0xb5ab96);
  ventana('frente', 1.0, 3.1, HF + 0.75, HF + 1.95, 3.17, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 3.8, 5.9, HF + 0.75, HF + 1.95, 3.17, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Dark upper facade: three storeys ----------
  pano('frente', 0, W, HB, HF, 0.08, 'liso', NEGRO);
  const paso = (HF - HB) / 3;
  for (let f = 0; f < 3; f++) {
    const y = HB + f * paso;
    caja(0.1, W - 0.1, y + 0.02, y + 0.62, 0.0, 0.1, 'liso', 0x24272c);
    rejilla(0.18, W - 0.18, y + 0.68, y + paso - 0.12, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0.07, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
    }, {margenX: 0.04, margenY: 0});
    caja(0.1, W - 0.1, y + 0.62, y + 0.68, -0.05, 0.1, 'metal', 0x3a3d42);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 0.18 + i * (W - 0.36) / 4;
    caja(x - 0.045, x + 0.045, HB, HF, -0.06, 0.1, 'metal', 0x17191c);
  }
  caja(0, W, HF - 0.12, HF + 0.12, -0.1, 0.3, 'metal', 0x2b2d30);
  caja(0, W, HB - 0.05, HB + 0.1, -0.03, 0.5, 'liso', 0x202226);

  // ---------- Ground floor: beige band with arch ----------
  const zf = 0.2, cx = 2.2, cy = 2.65, R = 0.92, top = HB - 0.05;
  caja(0, cx - R, cy, top, zf, 0.5, 'liso', BEIGE);
  caja(cx + R, W, cy, top, zf, 0.5, 'liso', BEIGE);
  const n = 18;
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
    const xa = cx + R * Math.cos(t0), ya = cy + R * Math.sin(t0);
    const xb = cx + R * Math.cos(t1), yb = cy + R * Math.sin(t1);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, top, zf], [xa, top, zf], 'liso', BEIGE);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 0.5], [xa, ya, 0.5], 'liso', 0xa8926d);
    // dark iron rim following the arch
    const r = R - 0.07;
    cuad([xa, ya, 0.3], [xb, yb, 0.3],
      [cx + r * Math.cos(t1), cy + r * Math.sin(t1), 0.3],
      [cx + r * Math.cos(t0), cy + r * Math.sin(t0), 0.3], 'metal', REJA);
    // small hub of the fanlight
    cuad([cx, cy, 0.3], [cx + 0.24 * Math.cos(t0), cy + 0.24 * Math.sin(t0), 0.3],
      [cx + 0.24 * Math.cos(t1), cy + 0.24 * Math.sin(t1), 0.3], [cx, cy + 0.01, 0.3], 'metal', REJA);
  }
  pano('frente', cx - R, cx + R, cy, top, 0.48, 'vidrio', VID);
  for (let i = 1; i < 8; i++) {
    const t = Math.PI * i / 8, c = Math.cos(t), s = Math.sin(t), h = 0.022;
    cuad([cx + 0.2 * c - h * s, cy + 0.2 * s + h * c, 0.3],
      [cx + 0.2 * c + h * s, cy + 0.2 * s - h * c, 0.3],
      [cx + R * c + h * s, cy + R * s - h * c, 0.3],
      [cx + R * c - h * s, cy + R * s + h * c, 0.3], 'metal', REJA);
  }

  // side piers and terracotta downpipe
  caja(0, 0.12, 0, cy, zf, 0.5, 'liso', BEIGE);
  caja(0.1, 0.3, 0, 3.0, 0.1, 0.5, 'liso', TERRA);
  caja(0.1, 0.42, 3.0, 3.15, 0.1, 0.3, 'liso', TERRA);
  caja(6.45, W, 0, cy, zf, 0.5, 'liso', BEIGE);
  caja(6.43, W, 0, 0.3, zf - 0.03, 0.5, 'concreto', 0x8a7d68);

  // glass behind the gates
  ventana('frente', 0.3, 1.28, 0.08, cy, 0.49, {vidrio: VID, marco: REJA, saliente: 0.04});
  ventana('frente', 1.28, 3.12, 0.08, cy, 0.49, {vidrio: VID, marco: REJA, saliente: 0.04, nx: 2});
  ventana('frente', 3.12, 6.45, 0.08, cy, 0.49, {vidrio: VID, marco: REJA, saliente: 0.04, nx: 3});

  // iron gates
  const riel = [0.06, 0.95, 2.1, 2.58];
  for (let k = 0; k < riel.length; k++)
    caja(0.3, 6.45, riel[k], riel[k] + 0.06, 0.29, 0.34, 'metal', REJA);
  for (let i = 0; i < 44; i++) {
    const x = 0.38 + i * 0.139;
    caja(x - 0.011, x + 0.011, 0.02, cy, 0.3, 0.33, 'metal', x < 1.28 ? 0x57301f : REJA);
  }
  const post = [1.28, 2.2, 3.12, 4.23, 5.34];
  for (let k = 0; k < post.length; k++)
    caja(post[k] - 0.04, post[k] + 0.04, 0, cy, 0.27, 0.36, 'metal', REJA);
  caja(2.26, 2.36, 1.0, 1.2, 0.24, 0.3, 'metal', 0x8a7a5a);
  caja(0.3, 6.45, 0, 0.07, 0.2, 0.5, 'concreto', 0x77736b);

  // street number and little plaque above the arch
  aviso('frente', 4.55, 5.95, 2.76, 3.08, zf - 0.015, '74-43', {fondo: BEIGE, tinta: 0x231d18});
  aviso('frente', 2.5, 2.7, 3.38, 3.58, zf - 0.015, '8', {fondo: 0xe6e3da, tinta: 0x222222});

  // ---------- Light well windows ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.0 : HB + (f - 1) * paso + 0.9;
    ventana('der', 8.4, 10.1, y, y + 1.3, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Rear facades ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.0 : HB + (f - 1) * paso + 0.9;
    ventana('fondo', 4.1, 6.3, y, y + 1.35, 19.2, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let f = 0; f < 3; f++) {
    const y = f === 0 ? 1.0 : HB + (f - 1) * paso + 0.9;
    for (let k = 0; k < 3; k++)
      ventana('der', 20.6 + k * 3.4, 22.6 + k * 3.4, y, y + 1.3, 3.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 0.7, 2.9, y, y + 1.3, 35.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.7, 5.9, y, y + 1.3, 35.7, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 0.8, 2.7, HF - 1.3, HF - 0.1, 19.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Roof equipment: TV antenna and hatch ----------
  caja(2.2, 4.2, HP, HP + 0.8, 12.5, 14.5, 'concreto', 0x9a978f);
  caja(3.98, 4.02, HP, 15.95, 3.6, 3.64, 'metal', 0x55585c);
  caja(3.1, 4.9, 15.8, 15.83, 3.6, 3.64, 'metal', 0x55585c);
  for (let i = 0; i < 7; i++) {
    const x = 3.15 + i * 0.28;
    caja(x - 0.01, x + 0.01, 15.8, 15.83, 3.35, 3.89, 'metal', 0x55585c);
  }
}
