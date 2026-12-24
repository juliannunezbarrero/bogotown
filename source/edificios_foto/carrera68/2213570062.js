export const medidas = { ancho: 9.0, fondo: 18.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6d7078, GRIS_OSC = 0x585b63, NEGRO = 0x2a2b2f, MARCO = 0xb4b7b8,
        BLANCO = 0xd3d5d3, VID = 0x4d5a5c, TEJA = 0x9c4a48, TEJA2 = 0x7f3839;
  const X0 = 0.1, X1 = 9.0;

  // ---------- Massing, following the lot and its side light well ----------
  caja(X0, X1, 0, 2.75, 1.5, 8.0, 'concreto', 0x55565a);
  caja(X0, X1, 2.75, 5.2, 0.4, 8.0, 'liso', NEGRO);
  caja(X0, X1, 5.2, 7.3, 0.5, 8.0, 'liso', NEGRO);
  caja(X0, X1, 5.2, 7.45, 0.15, 0.5, 'liso', GRIS);
  caja(2.3, X1, 0, 7.0, 8.0, 9.0, 'concreto', 0x4a4b4e);
  caja(X0, X1, 0, 7.0, 9.0, 18.8, 'concreto', 0x4a4b4e);

  // ground floor side walls and floor of the gated recess
  caja(X0, X0 + 0.18, 0, 2.75, 0, 1.5, 'liso', GRIS_OSC);
  caja(X1 - 0.18, X1, 0, 2.75, 0, 1.5, 'liso', GRIS_OSC);
  caja(X0, X1, 0, 0.06, 0, 1.5, 'concreto', 0x77756f);
  caja(X0, X1, 2.6, 2.78, 0.05, 1.5, 'liso', 0x3a3b3e);

  // ---------- Roof ----------
  techo(X0, X1, 0.5, 8.0, 7.32, 'metal', 0x55585c);
  techo(X0, X1, 9.0, 18.8, 7.02, 'metal', 0x5c5f62);
  techo(2.3, X1, 8.0, 9.0, 7.02, 'metal', 0x5c5f62);
  // black flashing on the front edge
  caja(X0 - 0.08, X1, 7.42, 7.62, 0.03, 0.55, 'liso', 0x222327);
  // parapets
  caja(X0, X0 + 0.15, 7.25, 7.6, 0.5, 8.0, 'liso', NEGRO);
  caja(X1 - 0.15, X1, 7.25, 7.6, 0.5, 8.0, 'liso', NEGRO);
  caja(X0, 2.3, 7.25, 7.6, 7.85, 8.0, 'liso', NEGRO);
  caja(X0, X0 + 0.15, 6.95, 7.3, 9.0, 18.8, 'liso', NEGRO);
  caja(X1 - 0.15, X1, 6.95, 7.3, 8.0, 18.8, 'liso', NEGRO);
  caja(X0, X1, 6.95, 7.3, 18.65, 18.8, 'liso', NEGRO);
  caja(X0, 2.3, 6.95, 7.3, 9.0, 9.15, 'liso', NEGRO);
  // roof seams
  for (let i = 1; i < 9; i++) {
    caja(i - 0.02, i + 0.02, 7.3, 7.36, 0.55, 7.85, 'metal', 0x484b4f);
    caja(i - 0.02, i + 0.02, 7.0, 7.06, 9.15, 18.65, 'metal', 0x4c4f52);
  }
  // translucent skylights
  caja(3.4, 5.6, 7.0, 7.2, 11.5, 13.5, 'vidrio', 0x9fb0b4);
  caja(4.2, 5.4, 7.3, 7.45, 4.0, 5.6, 'vidrio', 0x9fb0b4);
  // satellite dish at the left front corner
  caja(0.42, 0.47, 7.3, 8.2, 1.0, 1.05, 'metal', 0x4a4d50);
  {
    const cx = 0.5, cy = 8.2, r = 0.34, n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = t => [cx + r * Math.cos(t), cy + r * Math.sin(t), 0.86 - 0.12 * Math.sin(t)];
      const c = [cx, cy, 1.0];
      cuad(c, p(a), p((a + b) / 2), p(b), 'metal', 0x3d444a);
    }
    caja(0.48, 0.51, 8.18, 8.21, 0.72, 1.02, 'metal', 0x4a4d50);
  }

  // ---------- Upper storey: grey cladding and two long windows ----------
  const F = 0.15;
  for (const y of [5.45, 5.7, 5.95]) pano('frente', X0, X1, y, y + 0.02, F - 0.008, 'liso', GRIS_OSC);
  for (const x of [0.36, 4.33, 8.75]) pano('frente', x - 0.012, x + 0.012, 5.2, 7.42, F - 0.01, 'liso', 0x4b4e55);
  for (const y of [6.3, 6.6, 6.9, 7.2]) {
    pano('frente', X0, 0.38, y, y + 0.02, F - 0.008, 'liso', GRIS_OSC);
    pano('frente', 4.2, 4.46, y, y + 0.02, F - 0.008, 'liso', GRIS_OSC);
    pano('frente', 8.6, X1, y, y + 0.02, F - 0.008, 'liso', GRIS_OSC);
  }
  const ritmo = [0.09, 0.355, 0.11, 0.355, 0.09];
  for (const [a, b] of [[0.38, 4.2], [4.46, 8.6]]) {
    let x = a;
    for (const f of ritmo) {
      const w = f * (b - a);
      ventana('frente', x, x + w, 6.12, 7.32, F, {vidrio: 0x83898a, marco: BLANCO, grosor: 0.045, saliente: 0.05});
      // curtain folds seen behind the panes
      const n = Math.max(2, Math.round(w / 0.17));
      for (let i = 1; i < n; i++) {
        const c = x + w * i / n;
        pano('frente', c - 0.018, c + 0.018, 6.18, 7.26, F - 0.035, 'liso', i % 2 ? 0x9a9b98 : 0x747978);
      }
      x += w;
    }
    caja(a - 0.03, b + 0.03, 6.05, 6.12, F - 0.09, F + 0.02, 'metal', MARCO);
  }
  // lower lip of the projecting upper volume
  caja(X0, X1, 5.14, 5.24, 0.1, 0.45, 'liso', 0x44474d);

  // ---------- Glazed storey: eight bays ----------
  const G = 0.4, gx0 = 0.2, gx1 = 8.9, bw = (gx1 - gx0) / 8;
  for (let i = 0; i < 8; i++) {
    const a = gx0 + i * bw, b = a + bw;
    ventana('frente', a, b, 2.92, 4.86, G, {vidrio: i === 3 ? 0x343d3f : VID, marco: MARCO, grosor: 0.035, saliente: 0.05});
    ventana('frente', a, b, 4.86, 5.14, G, {vidrio: i === 3 ? 0x1f2526 : 0x5b686a, marco: MARCO, grosor: 0.03, saliente: 0.05});
  }
  for (let i = 0; i <= 8; i++) {
    const c = gx0 + i * bw;
    caja(c - 0.03, c + 0.03, 2.85, 5.16, G - 0.08, G + 0.01, 'metal', MARCO);
  }
  caja(X0, X1, 2.78, 2.93, G - 0.08, G + 0.02, 'metal', 0x8d9092);

  // rental signs stuck on the glass
  const S = G - 0.065;
  const bay = i => gx0 + i * bw;
  const AM = {fondo: 0xe8cf2e, tinta: 0xc03a28}, AM2 = {fondo: 0xe8cf2e, tinta: 0x2b2c33};
  {
    const a = bay(0) + 0.06, b = bay(1) - 0.06;
    aviso('frente', a, b, 4.56, 4.8, S, 'ARRIENDO', AM);
    aviso('frente', a, b, 4.3, 4.56, S, 'LOCAL 1er', AM2);
    aviso('frente', a, b, 4.02, 4.3, S, 'BODEGA PISO', AM);
    aviso('frente', a, b, 3.76, 4.02, S, '320 274 9104', AM2);
    aviso('frente', a, b, 3.5, 3.76, S, '321 425 9011', AM2);
  }
  aviso('frente', bay(2) + 0.04, bay(3) - 0.04, 4.56, 4.82, S, 'ARRIENDO', {fondo: 0xe9ebea, tinta: 0x30343c});
  {
    const a = bay(4) + 0.05, b = bay(5) - 0.04;
    aviso('frente', a, b, 4.36, 4.7, S, 'ARRIENDO', {fondo: 0xe9e6e2, tinta: 0xc8402f});
    aviso('frente', a, b, 4.06, 4.36, S, 'PRIMER', {fondo: 0xe9e6e2, tinta: 0x2d3038});
    aviso('frente', a, b, 3.78, 4.06, S, '320 274 91 04', {fondo: 0xe9e6e2, tinta: 0xc8402f});
  }
  {
    const a = bay(5) + 0.04, b = bay(6) - 0.05;
    aviso('frente', a, b, 4.36, 4.7, S, 'LOCAL', {fondo: 0xe9e6e2, tinta: 0x2c3d86});
    aviso('frente', a, b, 4.06, 4.36, S, 'PISO', {fondo: 0xe9e6e2, tinta: 0x2d3038});
    aviso('frente', a, b, 3.78, 4.06, S, '321 425 9011', {fondo: 0xe9e6e2, tinta: 0xc8402f});
  }
  pano('frente', bay(3) + 0.35, bay(3) + 0.9, 2.97, 3.17, S, 'liso', 0x3f8a58);

  // ---------- Red tile canopy over the gates ----------
  caja(X0, X1, 2.5, 2.62, -0.02, 0.12, 'metal', BLANCO);
  inclinado(X0, X1, 2.62, -0.28, 2.9, 0.36, 'liso', TEJA2);
  caja(X0, X1, 2.58, 2.64, -0.26, 0.1, 'liso', 0x6b3031);
  {
    const n = 44, w = (X1 - X0) / n;
    for (let i = 0; i < n; i++) {
      const a = X0 + i * w + w * 0.2, b = a + w * 0.6;
      inclinado(a, b, 2.66, -0.3, 2.94, 0.36, 'liso', TEJA);
      caja(a, b, 2.57, 2.66, -0.3, -0.24, 'liso', TEJA);
    }
  }

  // ---------- Ground floor: recessed front behind the gates ----------
  const R = 1.5;
  for (let i = 0; i < 4; i++) {
    const a = 0.45 + i * 2.08, b = a + 1.85;
    if (i === 2) {
      ventana('frente', a, b, 0.12, 2.4, R, {vidrio: 0x2c3436, marco: 0x8d9092, nx: 2, ny: 2});
    } else {
      ventana('frente', a, b, 0.95, 2.4, R, {vidrio: 0x2c3436, marco: 0x8d9092, nx: 3});
      caja(a, b, 0.06, 0.9, R - 0.06, R + 0.02, 'liso', 0x85888a);
    }
  }

  // ---------- White steel gates ----------
  const hojas = [0.28, 1.72, 3.14, 4.55, 5.45, 6.6, 7.65, 8.82];
  const Z0 = 0.02, Z1 = 0.07;
  for (let i = 0; i < hojas.length; i++) {
    const c = hojas[i];
    caja(c - 0.055, c + 0.055, 0, 2.52, 0, 0.1, 'metal', BLANCO);
  }
  for (let i = 0; i < hojas.length - 1; i++) {
    const a = hojas[i] + 0.05, b = hojas[i + 1] - 0.05;
    caja(a, b, 0.06, 0.16, Z0, Z1, 'metal', BLANCO);
    caja(a, b, 2.4, 2.5, Z0, Z1, 'metal', BLANCO);
    caja(a, b, 1.16, 1.21, Z0 + 0.01, Z1, 'metal', MARCO);
    const n = Math.round((b - a) / 0.145);
    for (let k = 1; k < n; k++) {
      const c = a + (b - a) * k / n;
      caja(c - 0.017, c + 0.017, 0.14, 2.42, Z0 + 0.005, Z1 - 0.01, 'metal', BLANCO);
    }
  }
  // lock plates
  for (const c of [1.72, 3.14, 5.45, 7.65])
    caja(c - 0.17, c + 0.1, 0.98, 1.3, -0.015, 0.08, 'metal', 0xc3c6c5);
  // no-parking plates
  for (const c of [2.4, 6.75]) {
    caja(c - 0.15, c + 0.15, 1.88, 2.24, -0.005, 0.04, 'liso', 0xe6e3df);
    aviso('frente', c - 0.13, c + 0.13, 1.91, 2.21, -0.015, 'P', {fondo: 0xe6e3df, tinta: 0xb83a34});
  }

  // ---------- Light well and back ----------
  ventana('izq', 8.2, 8.8, 3.6, 4.8, 2.3, {vidrio: VID, marco: MARCO});
  ventana('izq', 8.2, 8.8, 6.0, 6.8, 2.3, {vidrio: VID, marco: MARCO});
  pano('fondo', X0, X1, 2.7, 2.85, 18.81, 'concreto', 0x66686a);
  pano('fondo', X0, X1, 5.1, 5.25, 18.81, 'concreto', 0x66686a);
  for (const [y0, y1] of [[3.6, 4.8], [5.7, 6.7]])
    rejilla(0.7, 8.4, y0, y1, 3, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 18.8, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 5.2, 7.8, 1.0, 2.2, 18.8, {vidrio: VID, marco: MARCO, nx: 3});
  caja(1.4, 2.4, 0, 2.2, 18.75, 18.86, 'metal', 0x6f7376);
}
