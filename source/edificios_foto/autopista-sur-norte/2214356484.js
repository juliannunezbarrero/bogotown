export const medidas = { ancho: 8.6, fondo: 18.8, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, D = 18.8, H = 7.8;
  const blanco = 0xdcdcd8, junta = 0xb9bab7, negro = 0x1b1c20, negro2 = 0x292a2f;
  const gris = 0x44484c, azul = 0x2149a8, naranja = 0xe47a50, vid = 0x2b363c, marco = 0x17191c;
  const lateral = 0xc9c8c2, zinc = 0x92979a;
  const g0 = 0.62, g1 = 6.95; // showroom opening

  // ---- Main volume ----
  caja(0, W, 0, 6.9, 0.35, D, 'concreto', lateral);
  // side and rear parapets
  caja(0, 0.18, 6.9, 7.45, 0.35, D, 'concreto', lateral);
  caja(W - 0.18, W, 6.9, 7.45, 0.35, D, 'concreto', lateral);
  caja(0.18, W - 0.18, 6.9, 7.2, D - 0.18, D, 'concreto', lateral);

  // ---- Front: white pillar, white right-hand wall, upper wall ----
  caja(0, g0, 0, 5.35, 0, 0.35, 'liso', blanco);
  caja(g1, W, 0, H - 0.06, 0, 0.35, 'liso', blanco);
  caja(0, g1, 5.35, H - 0.06, 0, 0.35, 'liso', gris);
  caja(0, g1, H - 0.06, H, -0.04, 0.4, 'metal', 0x5b6064);
  caja(g1, W, H - 0.06, H, -0.03, 0.4, 'concreto', 0xc4c5c2);

  // panel joints on white wall and pillar
  for (let y = 0.75; y < 7.6; y += 0.62) {
    pano('frente', g1 + 0.02, W, y, y + 0.018, -0.006, 'liso', junta);
    if (y < 5.2) pano('frente', 0, g0, y, y + 0.018, -0.006, 'liso', junta);
  }
  pano('frente', 7.78, 7.798, 0.3, 7.7, -0.006, 'liso', junta);
  caja(g1, W, 0, 0.25, -0.03, 0, 'concreto', 0x85868a);
  caja(0, g0, 0, 0.25, -0.03, 0, 'concreto', 0x85868a);

  // ---- Large black ribbed fascia ----
  const f0 = 5.3, f1 = 7.42, fx1 = 7.08;
  caja(0, fx1, f0, f1, -0.2, 0, 'metal', negro);
  for (let i = 0; i < 58; i++) {
    const x = 0.07 + i * 0.12;
    caja(x, x + 0.05, f0 + 0.06, f1 - 0.06, -0.225, -0.2, 'metal', negro2);
  }
  caja(0, fx1, f1 - 0.06, f1, -0.24, -0.2, 'metal', 0x303237);
  caja(0, fx1, f0, f0 + 0.06, -0.24, -0.2, 'metal', 0x303237);
  caja(fx1 - 0.05, fx1, f0, f1, -0.24, -0.2, 'metal', 0x303237);

  // ---- Recessed glazing ----
  // clerestory between sign and fascia
  ventana('frente', g0, g1, 4.78, 5.33, 0.3, {vidrio: vid, marco: marco, nx: 6, ny: 1, grosor: 0.06});
  // showroom front: two large bays with transoms
  const mid = 3.8;
  caja(g0, g1, 0, 0.16, 0.05, 0.35, 'concreto', 0x55585b);
  ventana('frente', g0, mid, 0.16, 2.88, 0.3, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  ventana('frente', mid, 6.68, 0.16, 2.88, 0.3, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  ventana('frente', g0, mid, 2.88, 3.56, 0.3, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  ventana('frente', mid, 6.68, 2.88, 3.56, 0.3, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  caja(mid - 0.06, mid + 0.06, 0.16, 5.35, 0.16, 0.35, 'metal', marco);
  // door handles
  caja(5.12, 5.16, 0.95, 1.55, 0.18, 0.31, 'metal', 0xb5b8ba);
  caja(5.32, 5.36, 0.95, 1.55, 0.18, 0.31, 'metal', 0xb5b8ba);
  // blue strip beside the glass
  caja(6.68, g1, 0, 3.56, -0.03, 0.35, 'liso', azul);

  // ---- Sign: blue band over orange band ----
  const s0 = 0.56, s1 = 7.0;
  caja(s0, s1, 4.16, 4.82, -0.14, 0.35, 'liso', azul);
  caja(s0, s1, 3.5, 4.16, -0.14, 0.35, 'liso', naranja);
  aviso('frente', 1.75, 5.85, 4.24, 4.74, -0.155, 'VEHÍCULOS USADOS', {fondo: azul, tinta: 0xffffff});
  const textos = [
    [0.68, 2.6, 'Pruébalo antes', 'de comprarlo'],
    [2.85, 5.0, 'Garantía de 5.000 KM', 'o 3 Meses'],
    [5.25, 6.9, 'Vehículos', 'Certificados']
  ];
  for (const t of textos) {
    aviso('frente', t[0], t[1], 3.84, 4.1, -0.155, t[2], {fondo: naranja, tinta: 0xffffff});
    aviso('frente', t[0], t[1], 3.56, 3.82, -0.155, t[3], {fondo: naranja, tinta: 0xffffff});
  }
  pano('frente', 2.71, 2.73, 3.62, 4.05, -0.15, 'liso', 0xf6d9cb);
  pano('frente', 5.11, 5.13, 3.62, 4.05, -0.15, 'liso', 0xf6d9cb);

  // ---- Security camera on the white wall ----
  caja(8.2, 8.3, 4.5, 4.6, -0.12, 0, 'metal', 0xe8e8e8);
  caja(8.18, 8.32, 4.42, 4.52, -0.26, -0.1, 'metal', 0x3a3c40);

  // ---- Red graffiti on the white wall ----
  const zg = -0.012, rojo = 0xc93a30, rosa = 0xe58d7c, osc = 0x4a2020;
  const q = (a, b, c, d, z, col) => cuad(
    [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([7.3, 1.95], [7.62, 1.72], [7.75, 2.05], [7.45, 2.25], zg, rojo);
  q([7.62, 1.6], [8.12, 1.55], [8.22, 2.12], [7.72, 2.2], zg, rojo);
  q([8.12, 1.8], [8.42, 1.7], [8.48, 2.15], [8.2, 2.3], zg, rojo);
  q([7.5, 1.0], [7.68, 0.98], [7.9, 1.62], [7.66, 1.66], zg, rojo);
  q([7.98, 1.0], [8.35, 1.05], [8.16, 1.62], [7.92, 1.6], zg, rojo);
  q([7.72, 1.72], [8.05, 1.68], [8.1, 2.02], [7.8, 2.06], zg - 0.006, rosa);
  q([7.4, 1.96], [7.58, 1.84], [7.64, 2.03], [7.48, 2.13], zg - 0.006, rosa);
  q([8.22, 1.86], [8.36, 1.82], [8.4, 2.07], [8.26, 2.15], zg - 0.006, rosa);
  q([7.82, 1.86], [7.89, 1.85], [7.9, 1.95], [7.83, 1.96], zg - 0.012, osc);
  q([7.96, 1.84], [8.03, 1.83], [8.04, 1.93], [7.97, 1.94], zg - 0.012, osc);

  // ---- Roof: sheet metal behind the parapet ----
  inclinado(0.18, W - 0.18, 7.3, 0.35, 6.95, D - 0.18, 'metal', zinc);
  const yR = z => 7.3 - 0.35 * (z - 0.35) / (D - 0.53);
  for (let i = 1; i < 14; i++) {
    const x = 0.18 + i * 0.588;
    inclinado(x - 0.03, x + 0.03, yR(0.4) + 0.025, 0.4, yR(D - 0.2) + 0.025, D - 0.2, 'metal', 0x7d8386);
  }
  for (const z of [4, 9, 14]) {
    for (const x of [2.05, 5.6]) {
      inclinado(x, x + 0.95, yR(z) + 0.04, z, yR(z + 2) + 0.04, z + 2, 'vidrio', 0xb4c3c6);
    }
  }
  // roof vent
  caja(6.8, 7.4, 6.9, 7.65, 15.8, 16.4, 'metal', 0x9da2a4);

  // ---- Side party walls: subtle structural bands ----
  for (let k = 0; k < 4; k++) {
    const z = 4.2 + k * 4.2;
    pano('izq', z, z + 0.25, 0, 7.4, -0.0, 'concreto', 0xb7b6b0);
    pano('der', z, z + 0.25, 0, 7.4, W, 'concreto', 0xb7b6b0);
  }

  // ---- Rear facade ----
  const zf = D - 0.07;
  rejilla(0.5, W - 0.5, 4.3, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.0, {vidrio: vid, marco: 0x55595c, nx: 3, ny: 1, saliente: 0});
  }, {margenX: 0.35, margenY: 0});
  caja(1.0, 2.1, 0, 2.2, zf, D, 'metal', 0x5a5f63);
  pano('fondo', 1.0, 2.1, 0, 2.2, D, 'metal', 0x5a5f63);
}
