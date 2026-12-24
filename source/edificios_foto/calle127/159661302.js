export const medidas = { ancho: 12.9, fondo: 15.2, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.9, R = 0.25;
  const TERRA = 0xa9623f, JUNTA = 0x5e3322, LADO = 0xc58350, NEGRO = 0x24262a,
        BANDA = 0x4a4d50, LAMA = 0x2b2e33, VID = 0x6f7c85, VIDOSC = 0x2a3238;

  // ---------- main volumes ----------
  caja(0.05, W - 0.05, 0, 13.4, R, 15.1, 'liso', LADO);
  caja(0.05, 2.5, 13.4, 15.9, R, 15.1, 'liso', LADO);
  caja(2.5, 4.4, 13.4, 15.9, 3, 15.1, 'liso', TERRA);
  techo(4.4, W - 0.05, R, 15.1, 13.42, 'concreto', 0x8f8b85);
  techo(0.05, 2.5, R, 15.1, 15.92, 'concreto', 0x85817b);
  techo(2.5, 4.4, 3, 15.1, 15.92, 'concreto', 0x85817b);

  // terracotta panel cladding with joints
  function muro(a0, a1, y0, y1, z0 = 0) {
    caja(a0, a1, y0, y1, z0, R, 'liso', TERRA);
    const n = Math.max(1, Math.round((y1 - y0) / 0.46));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a0, a1, y - 0.011, y + 0.011, z0 - 0.008, 'liso', JUNTA);
    }
    const m = Math.round((a1 - a0) / 1.0);
    for (let i = 1; i < m; i++) {
      const x = a0 + (a1 - a0) * i / m;
      pano('frente', x - 0.01, x + 0.01, y0, y1, z0 - 0.009, 'liso', JUNTA);
    }
  }
  function vent(a0, a1, y0, y1, nx) {
    ventana('frente', a0, a1, y0, y1, R - 0.01, {vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: nx, ny: 1});
  }
  function verticales(a0, a1, y0, y1, paso, z0, z1) {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.04) * i / n;
      caja(x, x + 0.04, y0, y1, z0, z1, 'metal', LAMA);
    }
  }
  function horizontales(a0, a1, y0, y1, paso, z0, z1) {
    const n = Math.round((y1 - y0) / paso);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.5) / n;
      caja(a0, a1, y - 0.025, y + 0.025, z0, z1, 'metal', LAMA);
    }
  }

  // ---------- projecting dark slabs, continued as bands on the sides ----------
  const losas = [[4.2, 4.5], [7.25, 7.5], [10.25, 10.5], [13.2, 13.45]];
  for (const [a, b] of losas) {
    caja(0, W, a, b, -0.6, R, 'metal', NEGRO);
    caja(0, 0.05, a - 0.1, b, R, 15.1, 'liso', BANDA);
    caja(W - 0.05, W, a - 0.1, b, R, 15.1, 'liso', BANDA);
    caja(0.05, W - 0.05, a, b, 15.1, 15.16, 'liso', BANDA);
  }

  // ---------- upper floors: full-height windows between piers ----------
  const pisos = [
    { y0: 4.5, y1: 7.25, v: [[1.3, 5.4, 4], [6.5, 8.5, 2], [10.8, 12.7, 2]] },
    { y0: 7.5, y1: 10.25, v: [[1.3, 5.3, 4], [6.6, 7.45, 1], [8.7, 11.6, 3]] },
    { y0: 10.5, y1: 13.2, v: [[2.6, 4.45, 2], [6.45, 7.4, 1], [8.5, 10.6, 2], [11.7, 12.7, 1]] }
  ];
  for (const f of pisos) {
    let x = 0;
    for (const [a, b, n] of f.v) {
      muro(x, a, f.y0, f.y1);
      vent(a, b, f.y0, f.y1, n);
      x = b;
    }
    muro(x, W, f.y0, f.y1);
  }
  // terracotta panels standing behind the louvres
  muro(2.2, 2.95, 4.5, 7.25, 0.05);
  muro(3.2, 4.3, 7.5, 10.25, 0.05);

  // ---------- louvre screens, shifting from floor to floor ----------
  const pant = [
    [4.5, 7.25, 1.6, 2.8, 2.8, 4.8],
    [7.5, 10.25, 1.8, 2.75, 2.75, 4.7],
    [10.5, 13.2, 1.7, 2.6, 2.6, 4.5]
  ];
  for (const [y0, y1, v0, v1, h0, h1] of pant) {
    verticales(v0, v1, y0, y1, 0.15, -0.36, -0.26);
    for (const x of [h0, (h0 + h1) / 2, h1 - 0.05])
      caja(x, x + 0.05, y0, y1, -0.3, -0.24, 'metal', LAMA);
    horizontales(h0, h1, y0, y1, 0.12, -0.36, -0.3);
  }

  // ---------- rooftop: corner volume and louvred pergola ----------
  muro(0, 2.5, 13.45, 15.9);
  verticales(1.7, 2.6, 13.45, 15.9, 0.15, -0.36, -0.26);
  caja(1.7, 4.5, 15.82, 15.9, -0.36, -0.24, 'metal', LAMA);
  caja(1.7, 1.78, 15.82, 15.9, -0.3, 0.1, 'metal', LAMA);
  for (const x of [2.6, 3.5, 4.44])
    caja(x, x + 0.06, 13.45, 15.9, -0.3, -0.24, 'metal', LAMA);
  horizontales(2.6, 4.5, 13.45, 15.85, 0.12, -0.36, -0.3);
  caja(4.42, 4.5, 15.8, 15.9, -0.36, 3.1, 'metal', LAMA);
  caja(2.5, 2.58, 15.8, 15.9, -0.36, 3.1, 'metal', LAMA);
  for (let i = 0; i < 20; i++) {
    const z = -0.2 + i * 0.16;
    caja(2.5, 4.5, 15.84, 15.89, z, z + 0.05, 'metal', LAMA);
  }
  caja(4.44, 4.5, 13.4, 15.85, 1.3, 1.36, 'metal', LAMA);
  for (let i = 0; i < 18; i++) {
    const y = 13.6 + i * 0.125;
    caja(4.45, 4.5, y, y + 0.045, -0.36, 3.05, 'metal', LAMA);
  }
  ventana('frente', 2.7, 4.2, 13.5, 15.6, 3, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 5, 8, 13.5, 15.5, 4.4, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('der', 9.5, 12.5, 13.5, 15.5, 4.4, {vidrio: VID, marco: NEGRO, nx: 3});

  // terrace balustrade and rooftop railing
  baranda('frente', 4.5, W - 0.1, 13.42, 0.12, {alto: 0.85, color: 0x9a9494, vidrio: 0xcbb5b0});
  baranda('der', 0.15, 15, 13.42, W - 0.12, {alto: 0.85, color: 0x9a9494, vidrio: 0xcbb5b0});
  baranda('fondo', 4.5, W - 0.1, 13.42, 15.0, {alto: 0.85, color: 0x9a9494, vidrio: 0xcbb5b0});
  baranda('izq', 4, 15, 15.9, 0.15, {alto: 0.85, color: 0x55585b, cada: 0.9});
  baranda('fondo', 0.15, 4.3, 15.9, 15.0, {alto: 0.85, color: 0x55585b, cada: 0.9});

  // ---------- ground floor ----------
  const H = 3.6;
  muro(0, 1.0, 0, H);
  muro(5.35, 6.9, 0, H);
  muro(8.8, 10.45, 0, H);
  muro(12.05, W, 0, H);
  muro(0, W, H, 4.2);

  // glazed entrance behind a black grille
  ventana('frente', 1.0, 5.35, 0, H, R - 0.01, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.1, saliente: 0.06, nx: 4, ny: 1});
  caja(1.0, 5.35, 2.82, 2.94, 0.02, R, 'metal', NEGRO);
  caja(1.0, 5.35, 3.5, H, 0.02, R, 'metal', NEGRO);
  caja(1.0, 1.1, 0, H, 0.02, R, 'metal', NEGRO);
  caja(5.25, 5.35, 0, H, 0.02, R, 'metal', NEGRO);
  verticales(1.1, 2.7, 0, 3.5, 0.16, 0.08, 0.14);
  verticales(4.45, 5.25, 0, 3.5, 0.13, 0.08, 0.14);
  horizontales(1.1, 2.9, 0.05, 2.82, 0.15, 0.05, 0.08);
  horizontales(2.7, 4.5, 2.94, 3.5, 0.11, 0.08, 0.14);
  caja(2.86, 2.92, 0, 2.82, 0.05, R, 'metal', NEGRO);
  caja(3.62, 3.67, 0.9, 1.5, 0.12, 0.2, 'metal', 0xb8bcc0);

  // terracotta service door and slatted panel above
  caja(6.9, 8.8, 0, 2.25, 0.12, R, 'liso', 0x9a5636);
  caja(6.9, 8.8, 2.25, H, 0.04, R, 'liso', TERRA);
  for (let i = 1; i < 9; i++)
    pano('frente', 6.95, 8.7, i * 0.25 - 0.014, i * 0.25 + 0.014, 0.11, 'liso', 0x3c2219);
  for (let i = 0; i < 8; i++)
    pano('frente', 6.9, 8.8, 2.4 + i * 0.155, 2.435 + i * 0.155, 0.03, 'liso', 0x3c2219);
  caja(6.9, 8.8, 2.2, 2.27, 0, R, 'metal', NEGRO);
  caja(8.7, 8.8, 0, 2.2, 0, R, 'metal', NEGRO);
  pano('frente', 7.22, 7.235, 0, 2.2, 0.108, 'liso', 0x3c2219);
  caja(7.75, 8.3, 1.05, 1.3, 0.08, 0.13, 'metal', NEGRO);
  // intercom and small boxes
  caja(6.55, 6.73, 1.65, 1.82, -0.06, 0, 'metal', 0xd5d2c8);
  caja(6.6, 6.7, 1.3, 1.46, -0.04, 0, 'metal', 0xb9bcbe);
  caja(6.6, 6.72, 0.9, 1.2, -0.04, 0, 'metal', 0xc6c8c8);

  // tall black gate with vertical bars
  ventana('frente', 10.45, 12.05, 0, H, R - 0.01, {vidrio: 0x1d2329, marco: NEGRO, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1});
  verticales(10.45, 12.05, 0, H, 0.115, 0.03, 0.1);
  for (const y of [0.05, 1.8, 3.5])
    caja(10.45, 12.05, y, y + 0.06, 0.1, R, 'metal', NEGRO);

  // dark plinth line and soffit lights
  for (const [a, b] of [[0, 1.0], [5.35, 6.9], [8.8, 10.45], [12.05, W]])
    caja(a, b, 0, 0.08, -0.02, 0, 'liso', 0x3b302b);
  for (const x of [1.4, 3.4, 5.6, 7.8, 10, 12])
    caja(x - 0.09, x + 0.09, 4.17, 4.2, -0.4, -0.22, 'metal', 0xe6dfcf);

  // ---------- planters on the slabs ----------
  function maceta(x, y, t) {
    const z = -0.42, g = t % 2 ? 0x4e6a34 : 0x3b5530;
    caja(x - 0.15, x + 0.15, y, y + 0.44, z - 0.14, z + 0.14, 'concreto', 0x4b4e52);
    caja(x - 0.02, x + 0.02, y + 0.44, y + 0.65, z - 0.02, z + 0.02, 'liso', 0x5a4632);
    const w = 0.15 + 0.05 * (t % 3);
    caja(x - w, x + w * 0.8, y + 0.58, y + 0.76, z - 0.14, z + 0.13, 'liso', g);
    caja(x - w * 0.6, x + w * 1.15, y + 0.72, y + 0.9, z - 0.11, z + 0.15, 'liso', 0x56733a);
    caja(x - w * 0.55, x + w * 0.45, y + 0.86, y + 1.02, z - 0.09, z + 0.08, 'liso', g);
  }
  const plantas = [
    [4.5, [7.0, 7.65, 10.5, 12.3]],
    [7.5, [0.7, 5.9, 8.5, 12.05]],
    [10.5, [0.7, 5.5, 8.1, 11.3]],
    [13.45, [0.7, 5.3, 7.3, 10.6]]
  ];
  let k = 0;
  for (const [y, xs] of plantas) for (const x of xs) maceta(x, y, k++);

  // ---------- party walls: panel joints ----------
  for (const [cara, p] of [['izq', 0.04], ['der', W - 0.04]]) {
    for (const y of [1.4, 2.8, 5.9, 8.9, 11.9])
      pano(cara, R, 15.1, y - 0.01, y + 0.01, p, 'liso', 0x94603a);
    for (const z of [3.9, 7.6, 11.3])
      pano(cara, z - 0.01, z + 0.01, 0, 13.2, p, 'liso', 0x94603a);
  }

  // ---------- inferred rear facade ----------
  for (const y of [4.5, 7.5, 10.5])
    rejilla(0.6, W - 0.6, y + 0.5, y + 2.45, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 15.1, {vidrio: VID, marco: NEGRO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 4.4, 0.9, 3.2, 15.1, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 8.4, 11.6, 0.9, 3.2, 15.1, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(5.9, 7.0, 0, 2.3, 15.1, 15.15, 'metal', NEGRO);

  // rooftop equipment on the terrace, away from the street
  caja(8.6, 10.2, 13.4, 14.3, 10.5, 12, 'metal', 0x9b9d9e);
  caja(10.7, 11.6, 13.4, 14.1, 10.6, 11.8, 'metal', 0x8c8f91);
}
