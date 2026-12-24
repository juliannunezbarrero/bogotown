export const medidas = { ancho: 8.2, fondo: 14.5, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.2, D = 14.5;
  const BLANCO = 0xe4e2e0, LADO = 0xd6d3cf, JUNTA = 0xb2b0ae, GRIS = 0x9b9a96;
  const VID = 0x59625f, MARCO = 0xb9bcb8, REJA = 0xd3d6d1, VERDE = 0x2f8f4e;
  const ZB = 0.3;      // ground floor plane, slightly set back
  const ZP = 0.6;      // entrance plane
  const YL = 2.95;     // underside of the upper floor
  const YR = 6.7;      // roof slab
  const YT = 7.2;      // parapet top
  const PX0 = 2.85, PX1 = 4.6;

  // ---------- Massing ----------
  caja(0, PX0, 0, YL, ZB, D, 'liso', BLANCO);
  caja(PX1, W, 0, YL, ZB, D, 'liso', BLANCO);
  caja(PX0, PX1, 0, YL, ZP, D, 'liso', BLANCO);
  caja(0, W, YL, YR, 0, D, 'liso', BLANCO);

  // Parapets, coping and roof
  caja(0, W, YR, YT, 0, 0.2, 'liso', BLANCO);
  caja(0, W, YR, YT, D - 0.2, D, 'liso', LADO);
  caja(0, 0.2, YR, YT, 0.2, D - 0.2, 'liso', LADO);
  caja(W - 0.2, W, YR, YT, 0.2, D - 0.2, 'liso', LADO);
  techo(0.2, W - 0.2, 0.2, D - 0.2, YR + 0.02, 'concreto', 0x8b8883);
  caja(0, W, YT - 0.02, YT + 0.05, -0.04, 0.22, 'concreto', 0xa8a6a2);

  // ---------- Upper floor cladding joints ----------
  const VY0 = 3.6, VY1 = 5.5;
  const altas = [[0.75, 3.55], [4.85, 7.7]];
  const junta = (a0, a1, y, p) => pano('frente', a0, a1, y - 0.012, y + 0.012, p - 0.012, 'liso', JUNTA);
  for (let k = 0; k < 10; k++) {
    const y = 3.28 + k * 0.42;
    if (y > YT - 0.1) break;
    if (y > VY0 - 0.06 && y < VY1 + 0.06) {
      junta(0, altas[0][0] - 0.06, y, 0);
      junta(altas[0][1] + 0.06, altas[1][0] - 0.06, y, 0);
      junta(altas[1][1] + 0.06, W, y, 0);
    } else {
      junta(0, W, y, 0);
    }
  }
  // Shadow line at the base of the upper floor
  pano('frente', 0, W, YL, YL + 0.04, -0.012, 'liso', GRIS);

  // ---------- Upper windows ----------
  for (const [a, b] of altas) {
    ventana('frente', a, b, VY0, VY1, 0, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    caja(a - 0.05, b + 0.05, VY0 - 0.06, VY0, -0.08, 0.02, 'liso', 0xeeecea);
    const m = (a + b) / 2;
    pano('frente', m - 0.008, m + 0.008, VY0 + 0.05, VY1 - 0.05, -0.03, 'liso', 0x8c9490);
  }

  // ---------- Ground floor shopfronts ----------
  const bajas = [[0.8, 2.72], [4.97, 7.7]];
  for (const [a, b] of bajas) {
    ventana('frente', a, b, 0.2, 2.88, ZB, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    const m = (a + b) / 2;
    pano('frente', m - 0.008, m + 0.008, 0.25, 2.83, ZB - 0.03, 'liso', 0x8c9490);
  }
  for (let y = 0.45; y < 2.9; y += 0.45) {
    junta(0, 0.74, y, ZB);
    junta(PX1, 4.91, y, ZB);
    junta(7.76, W, y, ZB);
  }
  caja(0, PX0, 0, 0.12, ZB - 0.03, ZB + 0.02, 'concreto', 0xb5b2ad);
  caja(PX1, W, 0, 0.12, ZB - 0.03, ZB + 0.02, 'concreto', 0xb5b2ad);

  // ---------- Recessed entrance with white metal grille ----------
  caja(PX0, PX1, 0, 0.1, ZB, ZP + 0.05, 'concreto', 0x9a9893);
  pano('frente', PX0 + 0.05, PX1 - 0.05, 0.1, 2.62, ZP - 0.015, 'vidrio', 0x3f4745);
  // Louvred transom
  pano('frente', PX0, PX1, 2.62, YL, ZP - 0.015, 'metal', 0x55534e);
  for (let i = 0; i < 5; i++) {
    const y = 2.67 + i * 0.055;
    caja(PX0, PX1, y, y + 0.02, ZP - 0.06, ZP, 'metal', 0x8d8a83);
  }
  // Frame
  const g0 = ZP - 0.1, g1 = ZP - 0.05;
  caja(PX0, PX0 + 0.07, 0.1, 2.62, g0, ZP, 'metal', REJA);
  caja(PX1 - 0.07, PX1, 0.1, 2.62, g0, ZP, 'metal', REJA);
  caja(PX0, PX1, 2.55, 2.62, g0, ZP, 'metal', REJA);
  const cx = (PX0 + PX1) / 2;
  caja(cx - 0.05, cx + 0.05, 0.1, 2.55, g0 - 0.01, ZP, 'metal', REJA);
  // Bars and rails
  for (let i = 1; i < 12; i++) {
    if (i === 6) continue;
    const x = PX0 + (PX1 - PX0) * i / 12;
    caja(x - 0.012, x + 0.012, 0.1, 2.55, g0 + 0.01, g1, 'metal', REJA);
  }
  for (const y of [0.14, 0.75, 1.95]) {
    caja(PX0, PX1, y, y + 0.04, g0, ZP, 'metal', REJA);
  }
  // Curved ornament in the centre of the doors
  const zo = g0 - 0.015;
  for (const s of [-1, 1]) {
    let prev = null;
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const y = 0.8 + t * 1.0;
      const x = cx + s * (0.12 + 0.17 * Math.sin(t * Math.PI * 1.5 + 0.35));
      if (prev) {
        cuad([prev[0] - 0.018, prev[1], zo], [prev[0] + 0.018, prev[1], zo],
             [x + 0.018, y, zo], [x - 0.018, y, zo], 'metal', 0xb4b9b5);
      }
      prev = [x, y];
    }
  }
  caja(cx - 0.29, cx + 0.29, 1.27, 1.3, zo, ZP, 'metal', 0xb4b9b5);
  caja(cx - 0.08, cx + 0.08, 1.2, 1.36, zo - 0.02, ZP, 'metal', 0xc9ccc8);

  // ---------- Rental posters ----------
  const cartel = (x, y, p) => {
    aviso('frente', x, x + 1.05, y + 0.8, y + 0.95, p, 'AMBIENTI', { fondo: 0xeef0ea, tinta: 0x2c4a35 });
    aviso('frente', x, x + 1.05, y + 0.52, y + 0.8, p, 'ARRIENDA', { fondo: VERDE, tinta: 0xffffff });
    aviso('frente', x, x + 1.05, y + 0.26, y + 0.52, p, '6466202', { fondo: VERDE, tinta: 0xffffff });
    aviso('frente', x, x + 1.05, y, y + 0.26, p, '3178364805', { fondo: 0xf2f2ee, tinta: 0x151515 });
  };
  cartel(1.72, 4.33, -0.04);
  cartel(5.85, 4.33, -0.04);
  const zc = ZB - 0.04;
  aviso('frente', 5.85, 6.9, 2.37, 2.62, zc, '3178364805', { fondo: 0xf2f2ee, tinta: 0x151515 });
  aviso('frente', 5.85, 6.9, 2.22, 2.37, zc, 'AMBIENTI', { fondo: 0xeef0ea, tinta: 0x2c4a35 });
  aviso('frente', 5.85, 6.9, 1.94, 2.22, zc, 'ARRIENDA', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 5.85, 6.9, 1.6, 1.94, zc, '6466202', { fondo: VERDE, tinta: 0xffffff });

  // ---------- Shop name on the glass ----------
  const nombre = (a, b, y, p) =>
    aviso('frente', a, b, y, y + 0.2, p, 'Doralba Zapato', { fondo: 0x4d5653, tinta: 0xe9ecea });
  nombre(0.86, 2.08, 3.7, -0.035);
  nombre(2.24, 3.46, 3.7, -0.035);
  nombre(4.96, 6.18, 3.7, -0.035);
  nombre(6.36, 7.58, 3.7, -0.035);
  nombre(1.08, 2.42, 0.36, ZB - 0.035);
  nombre(5.08, 6.24, 0.36, ZB - 0.035);
  nombre(6.44, 7.6, 0.36, ZB - 0.035);

  // ---------- Small facade details ----------
  // Black box on the left pier
  caja(0.32, 0.5, 1.45, 2.15, ZB - 0.09, ZB + 0.01, 'metal', 0x1d1e20);
  // House number
  aviso('frente', 4.62, 4.9, 2.6, 2.74, ZB - 0.015, '78 81', { fondo: BLANCO, tinta: 0x55504a });
  // Alarm company stickers
  for (const x of [2.5, 7.45]) {
    pano('frente', x - 0.1, x + 0.1, 2.52, 2.72, ZB - 0.035, 'liso', 0x2a3a78);
    pano('frente', x - 0.07, x + 0.07, 2.58, 2.63, ZB - 0.042, 'liso', 0xc0453a);
  }
  // Small sticker and wall box beside the right upper window
  pano('frente', 5.0, 5.2, 5.26, 5.4, -0.035, 'liso', 0xd9ddcf);
  caja(7.9, 8.04, 4.1, 4.32, -0.04, 0.01, 'liso', 0xd0cecb);
  // Service conduit and cable bracket at the left edge
  caja(0.04, 0.08, YL, 6.6, -0.05, 0.01, 'metal', 0xa9a8a5);
  caja(0.02, 0.16, 5.95, 6.05, -0.12, 0.01, 'metal', 0x4a4a4a);

  // ---------- Side party walls ----------
  for (const y of [2.95, 6.6]) {
    pano('izq', 0.3, D, y, y + 0.05, -0.0 + 0.0 - 0.0, 'concreto', 0xbdbab5);
    pano('der', 0.3, D, y, y + 0.05, W, 'concreto', 0xbdbab5);
  }

  // ---------- Back facade ----------
  rejilla(0.6, W - 0.6, 3.9, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2 });
    pano('fondo', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, D - 0.005 + 0.005, 'vidrio', VID);
  }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 0.95, 3.4, 1.0, 2.4, D, 'vidrio', VID);
  pano('fondo', 4.9, 5.85, 0, 2.2, D, 'metal', 0x8f9290);

  // ---------- Rooftop: service box and black water tank ----------
  caja(1.3, 3.5, YR, 7.5, 1.0, 3.6, 'concreto', 0xb9b3a4);
  const tx = 2.7, tz = 1.85, N = 14, y0 = 7.5, y1 = 8.58;
  const r0 = 0.46, r1 = 0.6;
  const pt = (r, i, y) => {
    const a = i / N * Math.PI * 2;
    return [tx + r * Math.cos(a), y, tz + r * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(r0, i, y0), pt(r0, i + 1, y0), pt(r1, i + 1, y1), pt(r1, i, y1), 'liso', 0x25272a);
    cuad(pt(r1 + 0.03, i, y1 - 0.08), pt(r1 + 0.03, i + 1, y1 - 0.08),
         pt(r1 + 0.03, i + 1, y1), pt(r1 + 0.03, i, y1), 'liso', 0x323438);
    cuad(pt(r1 + 0.03, i, y1), pt(r1 + 0.03, i + 1, y1),
         pt(0.12, i + 1, 8.7), pt(0.12, i, 8.7), 'liso', 0x2c2e31);
  }
  techo(tx - 0.1, tx + 0.1, tz - 0.1, tz + 0.1, 8.7, 'liso', 0x2c2e31);
}
