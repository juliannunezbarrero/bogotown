export const medidas = { ancho: 15.3, fondo: 21.1, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x918b7e, CONOSC = 0x7b766b, CREMA = 0xb9b19d, LAD = 0x80493a, LADOSC = 0x653a30;
  const MARCO = 0xa59b73, VID = 0x46525a, VIDCLARO = 0x94a09e, NEGRO = 0x1b1b1d, BLANCO = 0xd6d6d0;
  const ROJO = 0xc3262b, PERSIANA = 0x77776f, TECHO = 0x77746d;
  const X0 = 0.2, X1 = 15.2, W = 0.3;
  const B0 = 3.2, H = 2.95;

  // ---------- Main volumes ----------
  // ground floor (recessed entrance on the left bay)
  caja(4.0, X1, 0, B0, 0.5, 13.4, 'concreto', CON);
  caja(X0, 4.0, 0, B0, 1.3, 13.4, 'concreto', CON);
  caja(X0, 12.3, 0, B0, 13.4, 14.6, 'concreto', CON);
  // upper floors
  caja(X0, X1, B0, 12.35, W, 13.4, 'concreto', CON);
  caja(X0, 12.3, B0, 12.35, 13.4, 14.6, 'concreto', CON);
  // soffit over the recessed ground floor
  cuad([X0, B0, W], [X1, B0, W], [X1, B0, 1.3], [X0, B0, 1.3], 'concreto', CONOSC);
  // rear wing
  caja(4.65, 12.3, 0, 9.1, 14.6, 20.95, 'concreto', CON);
  techo(4.85, 12.1, 14.6, 20.75, 9.12, 'liso', TECHO);
  caja(4.65, 4.85, 9.1, 9.6, 14.6, 20.95, 'ladrillo', LAD);
  caja(12.1, 12.3, 9.1, 9.6, 14.6, 20.95, 'ladrillo', LAD);
  caja(4.85, 12.1, 9.1, 9.6, 20.75, 20.95, 'ladrillo', LAD);

  // ---------- Roof and parapets ----------
  techo(0.4, 15.0, 0.5, 13.2, 12.37, 'liso', TECHO);
  techo(0.4, 12.1, 13.2, 14.4, 12.37, 'liso', TECHO);
  caja(X0, X1, 12.35, 13.2, W, 0.5, 'ladrillo', LAD);
  caja(X0, 0.4, 12.35, 13.2, 0.5, 14.6, 'ladrillo', LAD);
  caja(15.0, X1, 12.35, 13.2, 0.5, 13.4, 'ladrillo', LAD);
  caja(0.4, 12.3, 12.35, 13.2, 14.4, 14.6, 'ladrillo', LAD);
  caja(12.3, 15.0, 12.35, 13.2, 13.2, 13.4, 'ladrillo', LAD);
  caja(12.1, 12.3, 12.35, 13.2, 13.4, 14.4, 'ladrillo', LAD);
  caja(X0, X1, 13.2, 13.3, 0.22, 0.56, 'liso', BLANCO);
  caja(X0, 0.45, 13.2, 13.27, 0.56, 14.6, 'liso', BLANCO);
  caja(14.95, X1, 13.2, 13.27, 0.56, 13.4, 'liso', BLANCO);
  // brick chimney
  caja(6.1, 7.0, 12.35, 14.45, 3.6, 4.5, 'ladrillo', LAD);
  caja(6.02, 7.08, 14.45, 14.6, 3.52, 4.58, 'ladrillo', LADOSC);

  // ---------- Exposed concrete columns, full height ----------
  const cols = [[0.2, 0.45], [3.88, 4.16], [7.86, 8.16], [14.95, 15.2]];
  for (const [a, b] of cols) {
    caja(a, b, B0, 13.2, 0, W, 'concreto', CON);
    caja(a, b, 0, B0, 0, 0.5, 'concreto', CREMA);
  }
  // side walls of the entrance recess
  caja(0.2, 0.45, 0, B0, 0.5, 1.3, 'liso', CREMA);
  caja(3.88, 4.0, 0, B0, 0.5, 1.3, 'liso', CREMA);

  // ---------- Projecting trays with brick fronts ----------
  const bays = [[0.45, 3.88], [4.16, 7.86], [8.16, 14.95]];
  const F = -0.55;
  for (let k = 0; k < 4; k++) {
    const b = B0 + H * k;
    const bh = k === 3 ? 0.62 : 0.95;
    for (const [a0, a1] of bays) {
      const l = a0 + 0.03, r = a1 - 0.03;
      const li = l + 0.16, ri = r - 0.16;
      // tapered concrete base
      cuad([li, b, W], [ri, b, W], [r, b + 0.2, F], [l, b + 0.2, F], 'concreto', CONOSC);
      cuad([li, b, W], [l, b + 0.2, F], [l, b + 0.2, W], [li, b, W], 'concreto', CONOSC);
      cuad([ri, b, W], [r, b + 0.2, F], [r, b + 0.2, W], [ri, b, W], 'concreto', CONOSC);
      caja(l, r, b + 0.2, b + 0.35, F, W, 'concreto', CON);
      // brick front
      const y0 = b + 0.35, y1 = y0 + bh;
      caja(l + 0.12, r - 0.12, y0, y1, F + 0.03, W, 'ladrillo', LAD);
      // toothed brick ends
      const n = k === 3 ? 4 : 6;
      const s = bh / (2 * n - 1);
      for (let i = 0; i < n; i++) {
        const t = y0 + i * 2 * s;
        caja(l, l + 0.12, t, t + s, F + 0.03, W, 'ladrillo', LADOSC);
        caja(r - 0.12, r, t, t + s, F + 0.03, W, 'ladrillo', LADOSC);
      }
      // subtle horizontal brick courses
      for (let i = 1; i < 5; i++) {
        const t = y0 + bh * i / 5;
        pano('frente', l + 0.12, r - 0.12, t, t + 0.018, F + 0.022, 'ladrillo', LADOSC);
      }
    }
  }

  // ---------- Strip windows: narrow / wide rhythm ----------
  for (let k = 0; k < 3; k++) {
    const y0 = B0 + H * k + 1.3, y1 = y0 + 1.55;
    bays.forEach(([a0, a1], j) => {
      const pat = j === 2 ? [0, 1, 1, 0, 1, 1, 0] : [0, 1, 1, 0];
      const nar = 0.42;
      const nn = pat.filter(v => v === 0).length;
      const wide = (a1 - a0 - nar * nn) / (pat.length - nn);
      let x = a0;
      pat.forEach((v, i) => {
        const w = v ? wide : nar;
        const claro = k === 1 && j === 2 && (i === 4 || i === 5);
        ventana('frente', x, x + w, y0, y1, W, {
          vidrio: claro ? VIDCLARO : (i % 2 ? VID : 0x505c61),
          marco: MARCO, grosor: 0.055, saliente: 0.06
        });
        x += w;
      });
    });
  }

  // rental sign on the first upper floor, middle bay
  caja(5.15, 7.3, 4.68, 5.98, 0.18, W, 'liso', 0xeeeeea);
  aviso('frente', 5.15, 7.3, 5.42, 5.72, 0.17, 'ARRIENDA', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 5.15, 7.3, 5.72, 5.98, 0.17, 'Bodega®'.slice(0, 0) + 'INMUEBLE', {fondo: 0xeeeeea, tinta: 0x8a3030});
  aviso('frente', 5.15, 7.3, 5.08, 5.42, 0.17, 'PBX: 601 288 3388', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 5.15, 7.3, 4.68, 5.08, 0.17, '321 215 0088', {fondo: 0xeeeeea, tinta: 0x222222});

  // ---------- Ground floor: entrance gate (left bay) ----------
  caja(0.45, 3.88, 0, 0.12, 0.35, 1.3, 'liso', 0x6f3a32);
  pano('frente', 0.45, 3.88, 0.12, B0, 1.28, 'liso', 0x242426);
  const hojas = [[0.5, 1.1], [1.1, 1.95], [1.95, 2.85], [2.85, 3.83]];
  hojas.forEach(([a, b], i) => {
    ventana('frente', a, b, 0.14, 2.45, 1.27, {vidrio: i === 1 || i === 2 ? 0x6d7170 : 0x2c3032, marco: NEGRO, grosor: 0.08, saliente: 0.08});
  });
  ventana('frente', 0.5, 3.83, 2.5, 3.15, 1.27, {vidrio: 0x3a4145, marco: NEGRO, grosor: 0.06, nx: 4});
  for (let x = 0.62; x < 3.8; x += 0.155) {
    caja(x, x + 0.03, 0.12, B0, 1.15, 1.3, 'metal', NEGRO);
  }
  caja(0.45, 3.88, 1.15, 1.23, 1.13, 1.3, 'metal', NEGRO);
  caja(0.45, 3.88, 2.42, 2.52, 1.13, 1.3, 'metal', NEGRO);

  // ---------- Ground floor: shopfronts ----------
  const G = 0.5;
  function vitrina(a0, a1, n) {
    caja(a0, a1, 0, 0.4, 0.4, G, 'liso', MARCO);
    caja(a0, a1, 2.85, B0, 0.42, G, 'liso', MARCO);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const p0 = a0 + i * w, p1 = p0 + w;
      ventana('frente', p0, p1, 0.4, 2.85, G, {vidrio: 0x3a4346, marco: MARCO, grosor: 0.06, saliente: 0.09});
      for (let y = 0.55; y < 2.75; y += 0.17) {
        caja(p0 + 0.06, p1 - 0.06, y, y + 0.055, 0.45, G, 'metal', PERSIANA);
      }
    }
  }
  vitrina(4.16, 7.86, 4);
  vitrina(10.35, 14.95, 3);
  // glazed door of the right-hand shop
  caja(8.16, 10.35, 2.85, B0, 0.42, G, 'liso', MARCO);
  ventana('frente', 8.16, 8.5, 0.05, 2.85, G, {vidrio: 0x3a4346, marco: MARCO, grosor: 0.05, saliente: 0.08});
  ventana('frente', 8.5, 10.1, 0.05, 2.85, G, {vidrio: 0x465054, marco: BLANCO, grosor: 0.07, saliente: 0.08, nx: 2});
  caja(10.1, 10.35, 0, 2.85, 0.42, G, 'liso', MARCO);
  for (let y = 0.35; y < 2.75; y += 0.17) {
    caja(8.57, 10.03, y, y + 0.045, 0.45, G, 'metal', PERSIANA);
  }
  // shop rental sign
  caja(11.1, 12.45, 1.65, 2.6, 0.36, G, 'liso', 0xeeeeea);
  aviso('frente', 11.1, 12.45, 2.25, 2.6, 0.35, 'ARRIENDA', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.1, 12.45, 1.98, 2.25, 0.35, 'LOCAL DUPLEX 340 m2', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 11.1, 12.45, 1.65, 1.98, 0.35, '321 215 0088', {fondo: 0xeeeeea, tinta: 0x222222});

  // ---------- Rear facades (inferred) ----------
  const back = {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3};
  for (let k = 0; k < 4; k++) {
    const y0 = k === 0 ? 1.1 : B0 + H * (k - 1) + 1.3;
    const y1 = y0 + 1.5;
    ventana('fondo', 0.8, 4.1, y0, y1, 14.6, back);
    ventana('fondo', 12.8, 14.7, y0, y1, 13.4, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
    if (k < 3) {
      ventana('fondo', 5.2, 8.2, y0, Math.min(y1, 8.8), 20.95, back);
      ventana('fondo', 8.8, 11.8, y0, Math.min(y1, 8.8), 20.95, back);
      ventana('izq', 16.2, 19.2, y0, Math.min(y1, 8.8), 4.65, back);
    } else {
      ventana('fondo', 5.2, 8.2, y0, y1, 14.6, back);
      ventana('fondo', 8.8, 11.8, y0, y1, 14.6, back);
    }
  }
  // slab lines on the party walls and the back
  for (let k = 0; k < 4; k++) {
    const y = B0 + H * k;
    pano('izq', W, 14.6, y, y + 0.25, X0 - 0.01, 'concreto', CONOSC);
    pano('der', W, 13.4, y, y + 0.25, X1 + 0.01, 'concreto', CONOSC);
    pano('fondo', X0, 4.65, y, y + 0.25, 14.61, 'concreto', CONOSC);
    pano('fondo', 12.3, X1, y, y + 0.25, 13.41, 'concreto', CONOSC);
    if (k < 2) pano('fondo', 4.65, 12.3, y, y + 0.25, 20.96, 'concreto', CONOSC);
  }
}
