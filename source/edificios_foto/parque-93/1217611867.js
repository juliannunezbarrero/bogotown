export const medidas = { ancho: 52.2, fondo: 26.4, alto: 32.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRAN = 0x8f8886, GRAN2 = 0x6a6462, JUNTA = 0x5c5654;
  const BLANCO = 0xc3c6cc, GRIS = 0x687074, FIN = 0x3c4446, OSC = 0x2b2f32;
  const VID = 0x587682, VIDC = 0x9dc2ce, VIDO = 0x26343a, ALERO = 0x303238;
  const Y0 = 4.2, H = 3.6, N = 7, YT = Y0 + N * H; // 29.4
  const XI = 2.6, XD = 50.0, LI = 1.4, LD = 51.3;

  // horizontal box with an underside (seen from the street)
  const losa = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  };

  // ---------- Massing ----------
  caja(LI, LD, Y0, YT, 3.0, 26.2, 'liso', 0x555b5e);
  caja(XI, XD, Y0, YT, 0.7, 3.1, 'liso', OSC);
  caja(13, LD, 0, Y0, 3.6, 26.2, 'concreto', GRAN2);
  caja(LI, 13, 0, Y0, 11, 26.2, 'concreto', GRAN2);
  caja(LI, 3.0, 0, Y0, 3.6, 11.1, 'concreto', GRAN);
  // soffit over the recessed ground floor and the car entrance
  cuad([LI, Y0 - 0.02, 3.0], [LD, Y0 - 0.02, 3.0], [LD, Y0 - 0.02, 11.1], [LI, Y0 - 0.02, 11.1], 'liso', 0x77787a);
  cuad([XI, Y0 - 0.02, 0.7], [XD, Y0 - 0.02, 0.7], [XD, Y0 - 0.02, 3.0], [XI, Y0 - 0.02, 3.0], 'liso', 0x77787a);

  // ---------- Granite side frames ----------
  const TP = 27.6;
  const pilas = [[1.6, 4.2], [12.9, 15.2], [23.8, 26.4]];
  pilas.forEach(([a, b], k) => {
    const top = k === 2 ? YT : TP;
    caja(0.4, k === 0 ? 2.9 : 1.6, 0, top, a, b, 'concreto', GRAN);
    caja(k === 0 ? 49.7 : 51.1, 52.2, 0, top, a, b, 'concreto', GRAN);
    for (let y = 1.2; y < top - 0.3; y += 1.2) {
      pano('izq', a, b, y, y + 0.035, 0.385, 'liso', JUNTA);
      pano('der', a, b, y, y + 0.035, 52.2, 'liso', JUNTA);
      if (k === 0) {
        pano('frente', 0.4, XI, y, y + 0.035, 1.585, 'liso', JUNTA);
        pano('frente', XD, 52.2, y, y + 0.035, 1.585, 'liso', JUNTA);
      }
    }
  });
  losa(0.4, 1.6, 25.8, TP, 4.2, 12.9, 'concreto', GRAN);
  losa(51.1, 52.2, 25.8, TP, 4.2, 12.9, 'concreto', GRAN);
  losa(51.1, 52.2, 25.8, TP, 15.2, 23.8, 'concreto', GRAN);

  // ---------- Main facade: louvred and clear vertical zones ----------
  const zonas = [
    [2.6, 13.8, 0], [13.8, 21.8, 1], [21.8, 30.8, 0], [30.8, 38.8, 1], [38.8, 50.0, 0]
  ];
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    zonas.forEach(([a, b, clara], k) => {
      const xa = k === 0 ? a - 0.3 : a, xb = k === 4 ? b + 0.3 : b;
      const zf = clara ? 0.38 : 0.0;
      const vid = clara ? VIDC : VID;
      const lamas = !clara && i >= 3;
      const n = Math.round((b - a) / 1.5);
      // spandrel
      losa(xa, xb, y, y + 0.95, 0.45, 1.6, lamas ? 'metal' : 'liso', lamas ? GRIS : BLANCO);
      if (!lamas) {
        for (let j = 1; j < n; j++) {
          const x = a + (b - a) * j / n;
          pano('frente', x - 0.015, x + 0.015, y + 0.02, y + 0.93, 0.435, 'liso', 0x8b8f95);
        }
      }
      // glass
      ventana('frente', a, b, y + 1.05, y + 1.5, 0.7, {vidrio: clara ? VIDC : 0x456069, marco: FIN, grosor: 0.05, nx: n});
      ventana('frente', a, b, y + 1.6, y + 2.92, 0.7, {vidrio: vid, marco: FIN, grosor: 0.05, nx: n});
      // sunshade fins
      const ys = [0.95, 1.5, 2.92, 3.36];
      if (lamas) ys.push(0.2, 0.55);
      ys.forEach(d => losa(xa, xb, y + d, y + d + 0.12, zf, 1.6, 'metal', FIN));
      if (clara) pano('frente', a, b, y + 3.06, y + 3.34, 0.68, 'vidrio', VIDC);
    });
  }

  // ---------- Side facades ----------
  const lateral = (cara, a, b, i, bajoViga) => {
    const izq = cara === 'izq', p = izq ? LI : LD, s = izq ? -1 : 1;
    const y = Y0 + i * H;
    const barra = (h, e) => {
      const q = p + s * 0.22;
      losa(Math.min(p, q), Math.max(p, q), h, h + e, a, b, 'metal', FIN);
    };
    if (bajoViga) {
      ventana(cara, a, b, 27.7, 29.2, p, {vidrio: VID, marco: FIN, nx: 6});
      return;
    }
    pano(cara, a, b, y, y + 1.05, p + s * 0.03, 'liso', BLANCO);
    ventana(cara, a, b, y + 1.1, y + 3.45, p, {vidrio: VID, marco: FIN, nx: 6});
    barra(y + 1.05, 0.1);
    barra(y + 1.5, 0.08);
    barra(y + 3.0, 0.08);
  };
  for (let i = 0; i < N; i++) {
    lateral('izq', 4.2, 12.9, i, i === N - 1);
    lateral('izq', 15.2, 23.8, i, false);
    lateral('der', 4.2, 12.9, i, i === N - 1);
    lateral('der', 15.2, 23.8, i, i === N - 1);
  }
  // recessed top strip above the first left-hand pier
  pano('izq', 12.9, 15.2, 27.7, 29.2, LI - 0.02, 'vidrio', VID);
  // right side ground floor: glazing below a dark fascia
  [[4.2, 12.9], [15.2, 23.8]].forEach(([a, b]) => {
    losa(LD - 0.1, 52.0, 4.0, 5.2, a, b, 'metal', OSC);
    ventana('der', a + 0.2, b - 0.2, 0.5, 3.9, LD, {vidrio: 0x6f8a90, marco: OSC, nx: 5, ny: 2});
  });
  // left side ground floor: blank granite wall
  for (let y = 1.2; y < 4; y += 1.2) {
    pano('izq', 4.2, 12.9, y, y + 0.035, LI - 0.015, 'liso', JUNTA);
    pano('izq', 15.2, 23.8, y, y + 0.035, LI - 0.015, 'liso', JUNTA);
  }

  // ---------- Back ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    pano('fondo', 1.6, 51.1, y, y + 1.05, 26.23, 'liso', BLANCO);
    for (let k = 0; k < 4; k++) {
      const a = 2.2 + k * 12.1;
      ventana('fondo', a, a + 11.5, y + 1.15, y + 3.2, 26.2, {vidrio: VID, marco: FIN, nx: 7});
    }
  }
  for (let k = 0; k < 4; k++) {
    const a = 4 + k * 12;
    ventana('fondo', a, a + 7, 1.2, 3.4, 26.2, {vidrio: VIDO, marco: OSC, nx: 4});
  }

  // ---------- Recessed ground floor ----------
  // car entrance on the left
  caja(6.6, 7.8, 0, Y0, 3.0, 11.1, 'concreto', GRAN);
  pano('frente', 3.0, 6.6, 0, 4.1, 10.97, 'concreto', 0x5d5856);
  pano('frente', 8.6, 12.4, 0, 2.9, 10.96, 'liso', 0x7a5132);
  pano('frente', 8.6, 12.4, 2.9, 3.3, 10.95, 'metal', 0x9a9c9c);
  // granite columns
  const cols = [13.0, 20.4, 26.6, 32.0, 40.0, 46.0];
  cols.forEach(x => {
    caja(x, x + 1.3, 0, Y0, 2.5, 3.8, 'concreto', GRAN);
    for (let y = 0.8; y < 4; y += 0.8)
      pano('frente', x, x + 1.3, y, y + 0.03, 2.485, 'liso', JUNTA);
  });
  // dark shopfront bays
  ventana('frente', 14.4, 20.3, 1.0, 3.7, 3.6, {vidrio: 0x46534f, marco: OSC, grosor: 0.1, nx: 2});
  ventana('frente', 21.8, 26.5, 0.75, 3.7, 3.6, {vidrio: VIDO, marco: OSC, nx: 4});
  ventana('frente', 28.0, 31.9, 0.75, 3.7, 3.6, {vidrio: VIDO, marco: OSC, nx: 3});
  ventana('frente', 41.4, 45.9, 0.75, 3.7, 3.6, {vidrio: 0x3c5056, marco: OSC, nx: 3});
  ventana('frente', 47.4, 49.6, 0.75, 3.7, 3.6, {vidrio: 0x3c5056, marco: OSC, nx: 2});
  // main entrance and its steps
  for (let k = 0; k < 5; k++)
    caja(33.3, 40.0, k * 0.15, (k + 1) * 0.15, 1.3 + k * 0.33, 3.65, 'concreto', 0x5a5858);
  ventana('frente', 33.4, 39.9, 0.75, 3.8, 3.6, {vidrio: 0x5b7980, marco: 0x8d9294, nx: 6});
  pano('frente', 33.4, 39.9, 3.0, 3.1, 3.5, 'metal', 0x8d9294);

  // ---------- Roof ----------
  losa(0.3, 52.2, YT, 30.45, -0.7, 26.4, 'metal', ALERO);
  pano('frente', 0.3, 52.2, 30.27, 30.45, -0.72, 'metal', 0x5a5e64);
  techo(0.7, 51.8, -0.3, 26.0, 30.47, 'concreto', 0x85858a);
  baranda('frente', 0.5, 52.0, 30.45, -0.5, {alto: 0.85, color: 0xb4b9bd, cada: 1.8});
  baranda('izq', -0.5, 26.2, 30.45, 0.5, {alto: 0.85, color: 0xb4b9bd, cada: 1.8});
  baranda('der', -0.5, 26.2, 30.45, 52.0, {alto: 0.85, color: 0xb4b9bd, cada: 1.8});
  // plant rooms set back from the street
  caja(19, 33, 30.45, 32.6, 12, 20, 'concreto', 0x8a8887);
  caja(38, 43, 30.45, 31.9, 13, 18, 'metal', 0x777d80);
  for (let k = 0; k < 4; k++)
    pano('frente', 20 + k * 3.2, 22.2 + k * 3.2, 30.9, 32.1, 11.98, 'metal', 0x4c5255);
}
