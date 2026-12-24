export const medidas = { ancho: 33.3, fondo: 26.7, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5633d, BR2 = 0xa95935, NEG = 0x2b2e35, MAR = 0x1b1c1f, VID = 0x7c8b94;
  const BLA = 0xd9d7d0, SAL = 0xc27c64, GRI = 0x8b8983, OSC = 0x231f1f;
  const F0 = 3.7, H = 2.72, ZR = 1.5;
  const f = i => F0 + i * H;
  const ROOF = f(6), PAR = ROOF + 0.5, BAND = f(5) - 0.2;

  // ---------- helpers ----------
  // window with off-centre mullions: vs = vertical fractions, h = low transom fraction
  function vent(a0, a1, y0, y1, p, vs, h, vidrio) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: vidrio || VID, marco: MAR, grosor: 0.08, saliente: 0.06 });
    for (const v of vs) {
      const x = a0 + (a1 - a0) * v;
      caja(x - 0.03, x + 0.03, y0, y1, p - 0.06, p, 'metal', MAR);
    }
    if (h) {
      const y = y0 + (y1 - y0) * h;
      caja(a0, a1, y - 0.03, y + 0.03, p - 0.055, p, 'metal', MAR);
    }
  }
  // horizontal-bar railing along the front
  function rielX(x0, x1, y, z, posts) {
    for (let k = 0; k < 5; k++) {
      const yy = y + 0.2 + k * 0.19;
      caja(x0, x1, yy, yy + 0.035, z, z + 0.035, 'metal', MAR);
    }
    for (let k = 0; k <= posts; k++) {
      const x = x0 + (x1 - x0 - 0.05) * k / posts;
      caja(x, x + 0.05, y - 0.25, y + 1.0, z - 0.02, z + 0.04, 'metal', MAR);
    }
  }
  function rielZ(z0, z1, y, x) {
    for (let k = 0; k < 5; k++) {
      const yy = y + 0.2 + k * 0.19;
      caja(x, x + 0.035, yy, yy + 0.035, z0, z1, 'metal', MAR);
    }
    caja(x, x + 0.05, y - 0.1, y + 1.0, (z0 + z1) / 2, (z0 + z1) / 2 + 0.05, 'metal', MAR);
  }
  function cielo(x0, x1, z0, z1, y) {
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', BLA);
  }
  function persiana(x0, x1, y1) {
    pano('frente', x0, x1, 0, y1, ZR - 0.02, 'metal', OSC);
    const n = 13;
    for (let k = 0; k < n; k++) {
      const y = 0.1 + k * (y1 - 0.2) / n;
      caja(x0, x1, y, y + 0.09, ZR - 0.07, ZR, 'metal', 0x37302e);
    }
  }

  // ---------- main volumes ----------
  caja(0.05, 33.25, 0, ROOF, ZR, 26.5, 'ladrillo', BR);
  pano('der', ZR, 26.5, 0, PAR, 33.28, 'liso', SAL);
  // white slab over the recessed ground floor
  caja(0.05, 33.25, 3.1, 3.4, -0.3, ZR, 'liso', BLA);
  // projecting front layer in brick
  caja(2.9, 12.7, 3.4, BAND, 0, ZR, 'ladrillo', BR);
  caja(16.0, 20.9, 3.4, BAND, 0, ZR, 'ladrillo', BR);
  caja(27.1, 31.0, 3.4, BAND, 0, ZR, 'ladrillo', BR);
  // black framed body
  caja(20.9, 27.1, 3.4, f(4), -0.14, ZR, 'liso', NEG);
  caja(20.9, 21.3, f(4), BAND, -0.14, ZR, 'liso', NEG);
  caja(26.7, 27.1, f(4), BAND, -0.14, ZR, 'liso', NEG);
  // black top storey
  caja(4.1, 11.5, BAND, PAR, -0.14, ZR, 'liso', NEG);
  caja(17.2, 30.0, BAND, PAR, -0.14, ZR, 'liso', NEG);
  caja(12.7, 16.0, BAND - 0.1, PAR, 0.12, ZR, 'liso', NEG);

  // brick piers ending in chimneys
  for (const [a, b] of [[2.9, 4.1], [11.5, 12.7], [16.0, 17.2], [30.0, 31.0]]) {
    caja(a, b, 3.4, 22.1, -0.24, 1.2, 'ladrillo', BR2);
    caja(a, b, BAND, PAR, 1.2, ZR, 'ladrillo', BR2);
    caja(a - 0.06, b + 0.06, 22.1, 22.22, -0.3, 1.26, 'concreto', 0xa8674c);
    pano('frente', a + 0.25, b - 0.25, 21.55, 21.9, -0.26, 'metal', OSC);
    pano('izq', 0.2, 0.8, 21.55, 21.9, a - 0.02, 'metal', OSC);
    pano('der', 0.2, 0.8, 21.55, 21.9, b + 0.02, 'metal', OSC);
  }

  // ---------- brick facade windows ----------
  for (let i = 0; i < 5; i++) {
    const y0 = f(i) + 0.3, y1 = f(i) + 2.32;
    vent(4.8, 7.4, y0, y1, 0, [0.74], 0.24);
    vent(8.3, 10.9, y0, y1, 0, [0.76], 0.24, i % 2 ? 0x87959b : VID);
    vent(17.8, 20.2, y0, y1, 0, [0.14, 0.82], 0.2, i % 2 ? 0x9aa29f : VID);
    vent(27.5, 29.6, y0, y1, 0, [0.16, 0.84], 0.2, i % 2 ? VID : 0x9aa29f);
    // brick sills
    for (const [a, b] of [[4.8, 7.4], [8.3, 10.9], [17.8, 20.2], [27.5, 29.6]])
      caja(a - 0.05, b + 0.05, y0 - 0.12, y0, -0.05, 0, 'ladrillo', BR2);
  }
  // open awning sash in column B
  {
    const y = f(2) + 0.82, t = f(2) + 2.25;
    cuad([10.3, t, -0.07], [10.85, t, -0.07], [10.85, y, -0.35], [10.3, y, -0.35], 'vidrio', VID);
  }

  // ---------- black body windows ----------
  for (let i = 0; i < 4; i++) {
    const y0 = f(i) + 0.22, y1 = f(i) + 2.35;
    vent(21.5, 23.8, y0, y1, -0.14, [0.15], 0.24, i % 2 ? 0xa3aaa9 : VID);
    vent(24.25, 26.55, y0, y1, -0.14, [0.85], 0.24, 0x929d9f);
  }
  // recessed terrace on the sixth storey
  pano('frente', 21.3, 26.7, f(4), BAND, ZR - 0.02, 'liso', BLA);
  pano('der', 0, ZR, f(4), BAND, 21.32, 'liso', BLA);
  pano('izq', 0, ZR, f(4), BAND, 26.68, 'liso', BLA);
  cielo(21.3, 26.7, -0.1, ZR, BAND - 0.02);
  ventana('frente', 21.7, 23.7, f(4) + 0.05, f(4) + 2.25, ZR - 0.02, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 24.3, 26.4, f(4) + 0.05, f(4) + 2.25, ZR - 0.02, { vidrio: VID, marco: MAR, nx: 2 });
  rielX(21.3, 26.7, f(4), -0.17, 5);

  // ---------- top storey windows ----------
  {
    const y0 = f(5) + 0.35, y1 = f(5) + 2.3;
    vent(4.6, 7.5, y0, y1, -0.14, [0.76], 0.24);
    vent(8.2, 11.1, y0, y1, -0.14, [0.76], 0.24);
    vent(13.0, 15.7, y0, y1, 0.12, [0.76], 0.24);
    vent(17.7, 20.3, y0, y1, -0.14, [0.2], 0.24);
    vent(21.2, 23.7, y0, y1, -0.14, [0.2], 0.24);
    vent(24.3, 26.6, y0, y1, -0.14, [0.8], 0.24);
    vent(27.3, 29.6, y0, y1, -0.14, [0.8], 0.24);
  }

  // ---------- recessed balconies between the central piers ----------
  for (let i = 0; i < 5; i++) {
    const y = f(i), b = i === 0 ? 3.4 : y - 0.42;
    caja(12.7, 16.0, b, y, 0.05, ZR, 'ladrillo', BR);
    if (i > 0) cielo(12.7, 16.0, 0.07, ZR, b - 0.02);
    ventana('frente', 13.1, 15.8, y + 0.04, y + 2.2, ZR, { vidrio: VID, marco: MAR, nx: 3 });
    rielX(12.7, 16.0, y, -0.03, 3);
  }
  cielo(12.7, 16.0, 0.14, ZR, BAND - 0.12);

  // ---------- corner balconies, both ends ----------
  for (const der of [false, true]) {
    const x0 = der ? 31.0 : 0.05, x1 = der ? 33.25 : 2.9;
    for (let i = 0; i < 6; i++) {
      const y = f(i), b = i === 0 ? 3.4 : y - 0.4;
      caja(x0, x1, b, y, -0.55, ZR, 'liso', NEG);
      // raised black apron
      caja(x0, x1, y, y + 0.18, -0.55, -0.45, 'liso', NEG);
      if (i > 0) cielo(x0 + 0.08, x1 - 0.08, -0.47, ZR, b - 0.02);
      ventana('frente', x0 + 0.25, x1 - 0.3, y + 0.04, y + 2.25, ZR, { vidrio: i % 2 ? 0x94a09f : VID, marco: MAR, nx: 3 });
      rielX(x0, x1, y + 0.05, -0.53, 3);
      rielZ(-0.5, ZR, y + 0.05, der ? 33.2 : 0.07);
      // dark louvred shutter on the return wall
      if (der) pano('der', 0.35, 1.0, y + 0.7, y + 2.1, 31.02, 'metal', OSC);
      else pano('izq', 0.35, 1.0, y + 0.7, y + 2.1, 2.88, 'metal', OSC);
    }
    caja(x0, x1, ROOF - 0.3, PAR, -0.55, ZR, 'liso', NEG);
    cielo(x0 + 0.08, x1 - 0.08, -0.47, ZR, ROOF - 0.32);
  }

  // ---------- ground floor ----------
  persiana(0.5, 5.4, 2.8);
  persiana(11.6, 16.2, 2.8);
  // glazed entrance
  caja(20.7, 25.1, 2.65, 3.1, ZR - 0.12, ZR, 'metal', 0x4a4c4e);
  ventana('frente', 20.8, 22.2, 0.03, 2.65, ZR, { vidrio: 0x66737a, marco: 0x55585a });
  ventana('frente', 22.2, 23.7, 0.03, 2.65, ZR, { vidrio: 0x5c686e, marco: 0x55585a, nx: 2 });
  ventana('frente', 23.7, 25.0, 0.03, 2.65, ZR, { vidrio: 0x66737a, marco: 0x55585a });
  caja(22.88, 22.93, 0.9, 1.5, ZR - 0.14, ZR, 'metal', 0xb8babb);
  // two windows at the right
  vent(26.5, 28.4, 0.75, 2.75, ZR, [0.8], 0, 0xa3aaa5);
  vent(29.1, 31.0, 0.75, 2.75, ZR, [0.8], 0, 0xa3aaa5);
  // brick planters attached to the front
  for (const [a, b] of [[6.2, 11.0], [31.3, 33.0]]) {
    caja(a, b, 0, 0.72, -1.4, ZR, 'ladrillo', BR2);
    caja(a, b, 0.72, 0.8, -1.4, -1.22, 'ladrillo', BR);
    techo(a + 0.15, b - 0.15, -1.2, ZR - 0.05, 0.74, 'liso', 0x4b5a34);
  }
  // brick side walls of the forecourt
  caja(33.0, 33.25, 0, 2.4, -1.4, ZR, 'ladrillo', BR2);
  caja(0.05, 0.3, 0, 2.4, -1.4, ZR, 'ladrillo', BR2);
  pano('izq', -1.4, ZR, 0, 2.4, 0.03, 'liso', NEG);

  // ---------- roof ----------
  techo(0.3, 33.0, ZR, 26.25, ROOF + 0.03, 'concreto', GRI);
  caja(0.05, 0.3, ROOF, PAR, ZR, 26.5, 'ladrillo', BR);
  caja(33.0, 33.25, ROOF, PAR, ZR, 26.5, 'liso', SAL);
  caja(0.3, 33.0, ROOF, PAR, 26.25, 26.5, 'ladrillo', BR);
  // stair and lift housing
  caja(14.0, 18.6, ROOF, 22.4, 10.5, 15.5, 'ladrillo', BR2);
  caja(13.9, 18.7, 22.4, 22.55, 10.4, 15.6, 'concreto', GRI);
  pano('frente', 15.0, 15.95, ROOF + 0.05, ROOF + 2.1, 10.47, 'metal', 0x4a4c4e);
  ventana('frente', 16.8, 18.0, ROOF + 1.1, ROOF + 1.9, 10.5, { vidrio: VID, marco: MAR });
  // skylights and rooftop vents
  for (const x of [7, 24.5]) {
    caja(x, x + 2.4, ROOF, ROOF + 0.35, 11.5, 14.5, 'concreto', 0x9c9a94);
    techo(x + 0.12, x + 2.28, 11.62, 14.38, ROOF + 0.37, 'vidrio', VID);
  }
  for (const x of [5, 12, 21, 28])
    caja(x, x + 0.6, ROOF, ROOF + 1.1, 21, 21.6, 'ladrillo', BR2);

  // ---------- back facade (inferred) ----------
  rejilla(1.2, 32.1, F0, ROOF, 8, 6, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0 + 0.45, y0 + 2.25, 26.5, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  for (let i = 0; i < 6; i++)
    caja(0.05, 33.25, f(i) - 0.15, f(i) + 0.05, 26.5, 26.58, 'concreto', 0xb9b1a4);
  for (const x of [4, 13, 22, 28])
    ventana('fondo', x, x + 1.8, 0.9, 2.5, 26.5, { vidrio: VID, marco: MAR, nx: 2 });
  pano('fondo', 17.5, 18.5, 0, 2.2, 26.53, 'metal', 0x4a4c4e);
}
