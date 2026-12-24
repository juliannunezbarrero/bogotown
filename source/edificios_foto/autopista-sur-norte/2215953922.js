export const medidas = { ancho: 30, fondo: 35.7, alto: 9.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcbccce, GRIS = 0x9b9d9f, GRIS2 = 0xa3a5a7, ALETA = 0x85898c;
  const JUNTA = 0x8d8f92, JUNTA2 = 0x858789, VID = 0x5d6d70, VIDOSC = 0x36424a;
  const MARCO = 0xd3d6d6, AZUL = 0x1f3f86, PLATA = 0xe4e7ea, MURO = 0xb4b4b2;
  const F = 0.8;   // main wall plane
  const G = 1.5;   // recessed glass plane
  const P = 0.2;   // portal plane
  const H = 9.5, HV = 6.6, HR = 8.6;

  // ---------- Main volumes ----------
  caja(0, 9.1, 0, HR, G, 35.55, 'concreto', MURO);
  caja(9.1, 30, 0, HR, G, 29.95, 'concreto', MURO);

  // ---------- Facade: left wing ----------
  caja(0, 2.5, 0, H, F, 1.7, 'liso', BLANCO);
  caja(2.5, 12, HV, H, F, 1.7, 'liso', BLANCO);

  // ---------- Projecting grey portal ----------
  caja(12, 13.2, 0, 9.65, P, 1.7, 'concreto', GRIS);
  caja(16.7, 18.2, 0, 9.65, P, 1.7, 'concreto', GRIS);
  caja(13.2, 16.7, 3.3, 9.65, P, 1.7, 'concreto', GRIS);

  // ---------- Right wing ----------
  caja(18.2, 26.1, HV, H, F, 1.7, 'liso', BLANCO);
  caja(26.1, 29.5, 0, H, F, 1.7, 'liso', GRIS2);

  // ---------- End fin, leaning outwards at the top ----------
  caja(29.5, 30, 0, 9.6, 0.65, 1.7, 'liso', ALETA);
  cuad([29.5, 0, 0.6], [30, 0, 0.6], [30, 9.6, 0.05], [29.5, 9.6, 0.05], 'liso', ALETA);
  cuad([29.5, 0, 0.6], [29.5, 0, 0.7], [29.5, 9.6, 0.7], [29.5, 9.6, 0.05], 'liso', ALETA);
  cuad([30, 0, 0.6], [30, 0, 0.7], [30, 9.6, 0.7], [30, 9.6, 0.05], 'liso', BLANCO);
  cuad([29.5, 9.6, 0.05], [30, 9.6, 0.05], [30, 9.6, 0.7], [29.5, 9.6, 0.7], 'liso', ALETA);

  // ---------- Panel joints ----------
  const jh = (a0, a1, y, p, c) => pano('frente', a0, a1, y - 0.015, y + 0.015, p - 0.012, 'liso', c);
  const jv = (x, y0, y1, p, c) => pano('frente', x - 0.015, x + 0.015, y0, y1, p - 0.012, 'liso', c);
  jh(0, 12, 8.15, F, JUNTA);
  [1.7, 3.3, 5.0, 6.6].forEach(y => jh(0, 2.5, y, F, JUNTA));
  [2.7, 5.15, 7.6, 10.1].forEach(x => jv(x, HV, H, F, JUNTA));
  jh(18.2, 26.1, 8.15, F, JUNTA);
  [18.95, 21.5, 24.0].forEach(x => jv(x, HV, H, F, JUNTA));
  jv(26.1, HV, H, F, JUNTA2);
  [1.7, 3.3, 5.0, 6.6, 8.15].forEach(y => jh(26.1, 29.5, y, F, JUNTA2));
  jv(27.8, 0, H, F, JUNTA2);
  [4.6, 6.6, 8.15].forEach(y => jh(12, 18.2, y, P, 0x929496));
  [13.2, 16.7].forEach(x => jv(x, 3.3, 9.65, P, 0x929496));

  // ---------- Shop windows ----------
  const vitrina = (xs, gruesos) => {
    const a = xs[0], b = xs[xs.length - 1];
    caja(a, b, 0, 0.18, F + 0.1, G + 0.1, 'concreto', 0x9a8279);
    for (let i = 0; i < xs.length - 1; i++) {
      ventana('frente', xs[i], xs[i + 1], 3.35, HV, G, { vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.06 });
      ventana('frente', xs[i], xs[i + 1], 0.18, 3.35, G, { vidrio: VIDOSC, marco: MARCO, grosor: 0.04, saliente: 0.06 });
    }
    gruesos.forEach(x => caja(x - 0.09, x + 0.09, 0.18, HV, G - 0.22, G + 0.05, 'metal', 0xdfe3e2));
    caja(a, b, 3.29, 3.41, G - 0.1, G + 0.05, 'metal', MARCO);
    caja(a, b, HV - 0.1, HV, G - 0.12, G + 0.05, 'metal', 0x8f9496);
    pano('frente', a, b, 1.22, 1.26, G - 0.03, 'metal', 0xb9bfc0);
  };
  vitrina([2.5, 4.7, 6.9, 9.1, 11.2, 12], [6.9, 11.2]);
  vitrina([18.2, 20.5, 22.6, 24.4, 26.1], [20.5, 24.4]);

  // ---------- Entrance ----------
  ventana('frente', 13.2, 16.7, 0.05, 3.3, G, { vidrio: 0x2a3238, marco: 0x6d7275, grosor: 0.08, saliente: 0.08, nx: 4, ny: 1 });
  caja(13.2, 16.7, 0, 0.06, P + 0.05, G + 0.05, 'concreto', 0x8f8c88);
  caja(13.2, 16.7, 2.72, 2.8, G - 0.1, G + 0.05, 'metal', 0x7b8083);

  // ---------- Oval Ford signs ----------
  const elipse = (cx, cy, rx, ry, z, zPared, c) => {
    const N = 24, pt = (i, d) => {
      const t = i / N * Math.PI * 2;
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), d];
    };
    for (let i = 0; i < N; i += 2) cuad([cx, cy, z], pt(i, z), pt(i + 1, z), pt(i + 2, z), 'liso', c);
    for (let i = 0; i < N; i++) cuad(pt(i, z), pt(i + 1, z), pt(i + 1, zPared), pt(i, zPared), 'liso', c);
  };
  const ford = (cx, cy, w, h, pared, fondo, sale) => {
    const z = pared - sale;
    elipse(cx, cy, w / 2, h / 2, z, pared + 0.02, PLATA);
    elipse(cx, cy, w / 2 - 0.06, h / 2 - 0.06, z - 0.02, z + 0.01, fondo);
    aviso('frente', cx - w * 0.31, cx + w * 0.31, cy - h * 0.29, cy + h * 0.29, z - 0.035, 'Ford', { fondo: fondo, tinta: 0xffffff });
  };
  ford(15.1, 8.2, 1.9, 0.78, P, AZUL, 0.14);
  ford(27.8, 8.15, 2.7, 1.1, F, AZUL, 0.18);
  ford(23.5, 4.15, 1.4, 0.6, G, 0x39444c, 0.08);

  // ---------- AUTONAL raised letters ----------
  const Y0 = 7.5, HL = 1.05, T = 0.2, ZL = F - 0.14;
  const LET = 0x2b4580, CANTO = 0x8d97ab;
  const trazo = (q) => {
    const f = q.map(v => [v[0], Y0 + v[1] * HL, ZL]);
    const b = q.map(v => [v[0], Y0 + v[1] * HL, F + 0.02]);
    cuad(f[0], f[1], f[2], f[3], 'liso', LET);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], b[j], b[i], 'liso', CANTO);
    }
  };
  const barra = (x0, x1, y0, y1) => trazo([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const letraA = (x, w) => {
    const m = x + w / 2;
    trazo([[x, 0], [x + 0.23, 0], [m + 0.1, 1], [m - 0.13, 1]]);
    trazo([[x + w - 0.23, 0], [x + w, 0], [m + 0.13, 1], [m - 0.1, 1]]);
    barra(x + 0.26, x + w - 0.26, 0.2, 0.36);
  };
  // A
  letraA(2.65, 1.2);
  // U
  barra(4.0, 4.0 + T, 0.25, 1);
  barra(4.9, 4.9 + T, 0.25, 1);
  barra(4.25, 4.85, 0, 0.18);
  trazo([[4.0, 0.25], [4.25, 0], [4.25, 0.18], [4.2, 0.25]]);
  trazo([[4.85, 0], [5.1, 0.25], [4.9, 0.25], [4.85, 0.18]]);
  // T
  barra(5.2, 6.3, 0.82, 1);
  barra(5.65, 5.85, 0, 0.82);
  // O
  const oc = 7.03, NO = 16;
  for (let i = 0; i < NO; i++) {
    const p = (k, rx, ry) => {
      const t = k / NO * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      return [oc + rx * Math.sign(c) * Math.pow(Math.abs(c), 0.75), 0.5 + ry * Math.sign(s) * Math.pow(Math.abs(s), 0.75)];
    };
    trazo([p(i, 0.65, 0.5), p(i + 1, 0.65, 0.5), p(i + 1, 0.45, 0.32), p(i, 0.45, 0.32)]);
  }
  // N
  barra(7.85, 7.85 + T, 0, 1);
  barra(8.8, 8.8 + T, 0, 1);
  trazo([[8.05, 0.76], [8.8, 0], [8.8, 0.24], [8.05, 1]]);
  // A
  letraA(9.1, 1.2);
  // L
  barra(10.42, 10.42 + T, 0, 1);
  barra(10.62, 11.2, 0, 0.18);

  // ---------- Roof and parapets ----------
  techo(0.25, 9.1, 1.7, 35.3, HR + 0.02, 'concreto', 0x8b8c8a);
  techo(9.1, 29.75, 1.7, 29.7, HR + 0.02, 'concreto', 0x8b8c8a);
  caja(0, 0.25, HR, 9.2, 1.7, 35.55, 'concreto', MURO);
  caja(29.75, 30, HR, 9.2, 1.7, 29.95, 'concreto', MURO);
  caja(0.25, 9.1, HR, 9.2, 35.3, 35.55, 'concreto', MURO);
  caja(8.85, 9.1, HR, 9.2, 29.95, 35.3, 'concreto', MURO);
  caja(8.85, 29.75, HR, 9.2, 29.7, 29.95, 'concreto', MURO);
  // metal copings on the front
  caja(0, 12, H, H + 0.05, F, 1.7, 'metal', 0xb5b8ba);
  caja(18.2, 29.5, H, H + 0.05, F, 1.7, 'metal', 0xb5b8ba);
  // skylights
  for (let i = 0; i < 4; i++) {
    const z = 7 + i * 5;
    caja(4, 8, HR, 8.85, z, z + 1.4, 'metal', 0xa9adaf);
    techo(4.1, 7.9, z + 0.1, z + 1.3, 8.87, 'vidrio', 0x9fb2b8);
    caja(19, 25, HR, 8.85, z, z + 1.4, 'metal', 0xa9adaf);
    techo(19.1, 24.9, z + 0.1, z + 1.3, 8.87, 'vidrio', 0x9fb2b8);
  }
  // air-conditioning equipment
  [[12, 18], [14.6, 18], [12, 23]].forEach(([x, z]) => {
    caja(x, x + 1.8, HR, 9.45, z, z + 1.3, 'metal', 0xb9bcbc);
    techo(x + 0.4, x + 1.4, z + 0.2, z + 1.1, 9.47, 'metal', 0x55595b);
  });

  // ---------- Back facades ----------
  rejilla(10, 29, 5.6, 6.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.95, { vidrio: VID, marco: 0x7d8285, saliente: 0.03, nx: 3 });
  }, { margenX: 0.4, margenY: 0 });
  ventana('fondo', 1.2, 7.9, 5.6, 6.9, 35.55, { vidrio: VID, marco: 0x7d8285, saliente: 0.03, nx: 6 });
  pano('fondo', 2.3, 6.8, 0, 4.2, 35.57, 'metal', 0x8b9093);
  for (let i = 1; i < 10; i++) pano('fondo', 2.3, 6.8, i * 0.42 - 0.015, i * 0.42 + 0.015, 35.585, 'metal', 0x6c7174);
  pano('fondo', 12, 13.1, 0, 2.2, 29.97, 'metal', 0x6f7578);
  pano('fondo', 20, 24.5, 0, 4, 29.97, 'metal', 0x8b9093);
  for (let i = 1; i < 10; i++) pano('fondo', 20, 24.5, i * 0.4 - 0.015, i * 0.4 + 0.015, 29.985, 'metal', 0x6c7174);
}
