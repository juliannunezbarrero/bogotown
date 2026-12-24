export const medidas = { ancho: 31.0, fondo: 31.0, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc2b697, CORN = 0xbdb193, SOF = 0x9b8f76, BLANCO = 0xe6e6e2, NEGRO = 0x2b2b2b;
  const ZF = 1.1, ZB = 0.1, XL = 0.8, XR = 30.5, ZT = 30.2;
  const YS = 12.65, YR = 13.7, YC = 14.2;

  // ---------- main volumes ----------
  caja(XL, XR, 0, 1.85, 1.5, ZT, 'concreto', MURO);
  caja(XL, XR, 1.85, YS, ZF, ZT, 'concreto', MURO);
  // ground strip, leaving both garage openings recessed
  caja(XL, 7.3, 0, 1.85, ZF, 1.5, 'concreto', MURO);
  caja(10.25, 22.1, 0, 1.85, ZF, 1.5, 'concreto', MURO);
  caja(25.0, XR, 0, 1.85, ZF, 1.5, 'concreto', MURO);
  // projecting right bay, overhanging the first level
  caja(25.3, XR, 4.68, YS, ZB, ZF, 'concreto', MURO);
  cuad([25.3, 4.68, ZB], [XR, 4.68, ZB], [XR, 4.68, ZF], [25.3, 4.68, ZF], 'liso', SOF);

  // ---------- heavy cornice ----------
  const CX0 = 0.02, CX1 = 30.78, CZ0 = -0.7, CZ1 = 30.95;
  caja(CX0, CX1, YS, YR, CZ0, CZ1, 'concreto', CORN);
  caja(CX0, CX1, YR, YC, CZ0, CZ0 + 0.25, 'concreto', CORN);
  caja(CX0, CX1, YR, YC, CZ1 - 0.25, CZ1, 'concreto', CORN);
  caja(CX0, CX0 + 0.25, YR, YC, CZ0 + 0.25, CZ1 - 0.25, 'concreto', CORN);
  caja(CX1 - 0.25, CX1, YR, YC, CZ0 + 0.25, CZ1 - 0.25, 'concreto', CORN);
  cuad([CX0, YS, CZ0], [CX1, YS, CZ0], [CX1, YS, ZF], [CX0, YS, ZF], 'liso', SOF);
  cuad([CX0, YS, ZF], [XL, YS, ZF], [XL, YS, CZ1], [CX0, YS, CZ1], 'liso', SOF);
  cuad([XR, YS, ZF], [CX1, YS, ZF], [CX1, YS, CZ1], [XR, YS, CZ1], 'liso', SOF);
  cuad([XL, YS, ZT], [XR, YS, ZT], [XR, YS, CZ1], [XL, YS, CZ1], 'liso', SOF);
  // dark flashing on the parapet
  const TAPA = 0x5b5a62;
  caja(CX0, CX1, YC, YC + 0.07, CZ0, CZ0 + 0.28, 'metal', TAPA);
  caja(CX0, CX1, YC, YC + 0.07, CZ1 - 0.28, CZ1, 'metal', TAPA);
  caja(CX0, CX0 + 0.28, YC, YC + 0.07, CZ0 + 0.28, CZ1 - 0.28, 'metal', TAPA);
  caja(CX1 - 0.28, CX1, YC, YC + 0.07, CZ0 + 0.28, CZ1 - 0.28, 'metal', TAPA);
  techo(CX0 + 0.25, CX1 - 0.25, CZ0 + 0.25, CZ1 - 0.25, YR + 0.02, 'concreto', 0x8f8a80);

  // ---------- main facade windows ----------
  const filas = [[2.95, 4.55], [5.8, 7.35], [8.5, 10.02], [11.1, 12.45]];
  const vent = (a0, a1, y0, y1, p, cortes, vidrio) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: BLANCO, grosor: 0.07, saliente: 0.06});
    for (const c of cortes) {
      const x = a0 + (a1 - a0) * c;
      caja(x - 0.045, x + 0.045, y0 + 0.03, y1 - 0.03, p - 0.065, p, 'metal', BLANCO);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.1, p, 'liso', 0x85795f);
    caja(a0 - 0.03, a1 + 0.03, y1, y1 + 0.05, p - 0.03, p, 'liso', 0x7d725b);
  };
  // each column: x0, x1, mullion positions for the four rows, glass colours
  const cols = [
    [1.55, 5.5, [[.12, .45, .57, .88], [.14, .57, .86], [.12, .46, .77, .88], [.13, .45, .87]], [0x77736b, 0xb4b9b9, 0x8fa0a6, 0x7c8b8b]],
    [6.8, 8.55, [[.25], [.25], [.25], [.25]], [0x807d76, 0x74807f, 0x60727c, 0x67594b]],
    [9.0, 10.4, [[.33], [.36], [.36], [.36]], [0x8a867e, 0x7d8987, 0x8799a2, 0x74807f]],
    [12.0, 13.85, [[.74], [.74], [.74], [.66]], [0x89857c, 0x97a3a5, 0x84949c, 0x84918f]],
    [14.2, 15.5, [[.5], [.5], [.5], [.5]], [0x5d5d5b, 0x5b6266, 0x83929a, 0x82908f]],
    [16.7, 20.8, [[.11, .43, .63, .88], [.12, .46, .58, .89], [.12, .47, .59, .89], [.12, .46, .58, .89]], [0x9aa3a6, 0x4d5558, 0x59646b, 0x5c6365]],
    [22.2, 25.1, [[.12, .5, .87], [.13, .5, .87], [.13, .5, .87], [.13, .5, .87]], [0x8d979a, 0x59636a, 0x515a5f, 0x545c60]],
    [26.2, 27.95, [[.72], [.7], [.72], [.7]], [0x86918f, 0x687176, 0x8c9599, 0x626b70]]
  ];
  cols.forEach((c, k) => {
    filas.forEach((f, j) => {
      const p = (k === 7 && j > 0) ? ZB : ZF;
      vent(c[0], c[1], f[0], f[1], p, c[2][j], c[3][j]);
      // pale lower panel on the top-floor windows
      if (j === 3 && k < 5) pano('frente', c[0] + 0.05, c[1] - 0.05, f[0] + 0.04, f[0] + 0.26, p - 0.063, 'liso', 0xc9d0d0);
    });
    // security bars on the first row
    const n = Math.round((c[1] - c[0]) / 0.2);
    const y0 = filas[0][0] + 0.06;
    const y1 = k < 5 ? filas[0][1] - 0.06 : filas[0][0] + 0.85;
    const col = k < 5 ? 0xb3aca0 : NEGRO;
    for (let i = 1; i < n; i++) {
      const x = c[0] + (c[1] - c[0]) * i / n;
      pano('frente', x - 0.013, x + 0.013, y0, y1, ZF - 0.058, 'metal', col);
    }
    if (k >= 5) pano('frente', c[0] + 0.07, c[1] - 0.07, y1 - 0.03, y1, ZF - 0.059, 'metal', col);
  });

  // ---------- garages ----------
  for (const g of [[7.3, 10.25], [22.1, 25.0]]) {
    const a = g[0], b = g[1], m = (a + b) / 2;
    cuad([a, 1.85, ZF], [b, 1.85, ZF], [b, 1.85, 1.5], [a, 1.85, 1.5], 'liso', SOF);
    pano('frente', a, b, 0, 1.85, 1.48, 'metal', 0xe3e4e4);
    for (let i = 1; i < 20; i++) {
      const x = a + (b - a) * i / 20;
      pano('frente', x - 0.012, x + 0.012, 0.04, 1.8, 1.47, 'metal', 0xaeb1b3);
    }
    pano('frente', m - 0.02, m + 0.02, 0, 1.85, 1.465, 'metal', 0x8c9092);
    pano('frente', m - 0.15, m + 0.15, 0.95, 1.3, 1.455, 'liso', 0xe0a11c);
    pano('frente', m - 0.07, m + 0.07, 1.04, 1.21, 1.45, 'liso', 0x3a3222);
    // smooth surround
    caja(a - 0.12, a, 0, 1.97, ZF - 0.03, ZF, 'liso', 0xb3a687);
    caja(b, b + 0.12, 0, 1.97, ZF - 0.03, ZF, 'liso', 0xb3a687);
    caja(a, b, 1.85, 1.97, ZF - 0.03, ZF, 'liso', 0xb3a687);
    // lamps
    caja(m - 0.08, m + 0.08, 2.02, 2.2, ZF - 0.16, ZF, 'metal', NEGRO);
    caja(m - 0.22, m, 2.65, 2.75, ZF - 0.2, ZF, 'metal', 0x4a4a48);
  }
  // green street plates by the left corner
  pano('frente', 0.9, 1.4, 4.35, 4.58, ZF - 0.02, 'liso', 0x1f6048);
  pano('frente', 0.9, 1.4, 3.92, 4.15, ZF - 0.02, 'liso', 0x1f6048);

  // ---------- side and rear facades (inferred, same rhythm) ----------
  const lado = (cara, p, lista) => {
    filas.forEach((f, j) => {
      lista.forEach((v, i) => {
        const w = v[1] - v[0];
        ventana(cara, v[0], v[1], f[0], f[1], p, {
          vidrio: [0x7f7d77, 0x8d999b, 0x74838a, 0x707c7d][(i + j) % 4],
          marco: BLANCO, nx: w > 3 ? 4 : 2, ny: 1
        });
      });
    });
  };
  lado('izq', XL, [[2.8, 6.4], [8.0, 9.8], [10.4, 11.8], [14.0, 17.6], [19.2, 21.0], [21.6, 23.0], [25.2, 28.6]]);
  lado('der', XR, [[7.0, 8.6], [12.0, 13.4], [17.0, 18.6], [23.0, 24.6]]);
  lado('fondo', ZT, [[2.0, 5.6], [7.2, 9.0], [9.6, 11.0], [13.0, 14.8], [15.6, 17.0], [18.6, 22.2], [23.8, 25.4], [26.6, 29.0]]);
  // rear service door
  pano('fondo', 14.6, 15.8, 0, 2.1, ZT + 0.02, 'metal', 0x6d6a62);

  // ---------- set-back penthouse, left half ----------
  const YP = 16.3;
  caja(1.6, 16.3, YR, YP, 4.0, 26.5, 'concreto', 0xc9bea2);
  caja(1.4, 16.4, YP, YP + 0.14, 3.75, 26.7, 'liso', 0xb0a58c);
  for (const v of [[2.2, 3.4], [4.2, 5.0], [5.7, 7.8], [8.3, 10.0], [10.6, 12.2], [12.9, 13.8], [14.4, 15.8]]) {
    ventana('frente', v[0], v[1], 14.75, 15.95, 4.0, {vidrio: 0x66747c, marco: BLANCO, nx: v[1] - v[0] > 1.5 ? 2 : 1, ny: 1});
  }
  // ---------- penthouse, right half with terrace ----------
  caja(16.3, 29.6, YR, YP, 5.0, 26.5, 'concreto', 0xc9bea2);
  caja(16.4, 29.8, YP, YP + 0.14, 4.85, 26.7, 'liso', 0xb0a58c);
  for (let i = 0; i < 4; i++) {
    const a = 17.1 + i * 3.1;
    ventana('frente', a, a + 2.7, 13.8, 15.9, 5.0, {vidrio: 0x4f5a60, marco: BLANCO, nx: 3, ny: 1});
  }
  for (let i = 0; i < 4; i++) {
    const z = 7 + i * 4.8;
    ventana('izq', z, z + 2.4, 14.75, 15.95, 1.6, {vidrio: 0x66747c, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', z, z + 2.4, 14.75, 15.95, 29.6, {vidrio: 0x66747c, marco: BLANCO, nx: 2, ny: 1});
  }
  for (let i = 0; i < 6; i++) {
    const x = 2.6 + i * 4.5;
    ventana('fondo', x, x + 2.6, 14.75, 15.95, 26.5, {vidrio: 0x66747c, marco: BLANCO, nx: 2, ny: 1});
  }

  // sloping party wall between the two roof halves
  for (const x of [16.35, 16.65]) {
    cuad([x, YR, 0.0], [x, 16.85, 2.4], [x, 16.85, 5.0], [x, YR, 5.0], 'concreto', 0xc4b99b);
  }
  inclinado(16.35, 16.65, YR, 0.0, 16.85, 2.4, 'concreto', 0xcabfa3);
  techo(16.35, 16.65, 2.4, 5.0, 16.85, 'concreto', 0xb0a58c);
  pano('fondo', 16.35, 16.65, YR, 16.85, 5.0, 'concreto', 0xc4b99b);

  // terrace awnings
  for (const t of [[16.8, 21.8], [21.95, 25.7], [25.85, 30.0]]) {
    const a = t[0], b = t[1];
    cuad([a, 15.15, 0.4], [b, 15.15, 0.4], [b, 16.25, 5.0], [a, 16.25, 5.0], 'liso', 0x6e5747);
    caja(a, b, 15.03, 15.17, 0.34, 0.44, 'metal', 0xc3c5c8);
    for (const x of [a + 0.05, (a + b) / 2, b - 0.12]) {
      caja(x, x + 0.07, YR, 15.05, 0.36, 0.43, 'metal', 0x8d8d8b);
    }
    for (let i = 0; i <= 4; i++) {
      const x = a + (b - a - 0.06) * i / 4;
      cuad([x, 15.18, 0.4], [x + 0.06, 15.18, 0.4], [x + 0.06, 16.28, 5.0], [x, 16.28, 5.0], 'metal', 0xb9babb);
    }
  }

  // ---------- roof elements ----------
  caja(15.5, 16.15, YP, 17.45, 4.3, 5.0, 'concreto', 0xcfc6b0);
  caja(15.4, 16.25, 17.45, 17.6, 4.2, 5.1, 'liso', 0x9a9282);
  caja(11.8, 14.8, YP, 17.0, 6.0, 10.0, 'concreto', 0xb9ae95);
  caja(3.6, 5.6, YP, 17.1, 7.0, 9.5, 'ladrillo', 0xa9674a);
  caja(12.0, 16.0, YP, 17.5, 15.0, 20.0, 'concreto', 0xb9ae95);
  caja(22.0, 24.5, YP, 16.95, 14.0, 17.0, 'concreto', 0xb9ae95);
  // small vent on the parapet
  caja(13.4, 13.55, YC, 14.5, -0.62, -0.5, 'metal', 0x3c3c40);
}
