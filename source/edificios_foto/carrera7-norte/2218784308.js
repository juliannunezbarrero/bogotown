export const medidas = { ancho: 28.4, fondo: 26.1, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9785f, BR2 = 0xa9674f, CO = 0xa89f8c, COG = 0x9c9a94, CR = 0xe9e2d3;
  const MA = 0x2b2927, CL = 0xdde2e3, OS = 0x5d6f80, ME = 0xa3b0b8, GR = 0x34322f;
  const ZR = 0.1, ZM = 2.55, ZL = 4.15, XR = 28.25, H = 13.1, G = 2.8;
  const Y = [3.4, 5.95, 8.5, 11.05], HV = 1.45;

  // ---------- main volumes ----------
  // right block (garages)
  caja(19.5, XR, G, H, ZR, 25.0, 'ladrillo', BR);
  caja(19.5, XR, 0, G, 0.5, 25.0, 'ladrillo', BR);
  caja(19.5, 20.35, 0, G, ZR, 0.5, 'ladrillo', BR);
  caja(24.2, 24.95, 0, G, ZR, 0.5, 'ladrillo', BR);
  caja(27.95, XR, 0, G, ZR, 0.5, 'ladrillo', BR);
  caja(20.35, 24.2, 2.4, G, ZR, 0.5, 'ladrillo', BR);
  caja(24.95, 27.95, 2.4, G, ZR, 0.5, 'ladrillo', BR);
  caja(19.5, 25.1, 0, H, 25.0, 26.0, 'ladrillo', BR);
  // middle block
  caja(9.2, 19.5, G, H, ZM, 26.0, 'ladrillo', BR);
  caja(9.2, 19.5, 0, G, 3.4, 26.0, 'ladrillo', BR);
  // left block with its side light court
  caja(0.1, 9.2, G, H, ZL, 11.5, 'ladrillo', BR);
  caja(0.1, 9.2, 0, G, 4.9, 11.5, 'ladrillo', BR);
  caja(4.5, 9.2, 0, H, 11.5, 18.0, 'ladrillo', BR);
  caja(0.1, 9.2, 0, H, 18.0, 26.0, 'ladrillo', BR);
  // ground floor piers
  [[9.2, 9.55], [12.15, 12.5], [15.7, 16.2], [18.0, 18.35]].forEach(a =>
    caja(a[0], a[1], 0, G, ZM, 3.4, 'ladrillo', BR));
  [[0.1, 0.7], [2.5, 3.9], [5.6, 6.5], [8.7, 9.2]].forEach(a =>
    caja(a[0], a[1], 0, G, ZL, 4.9, 'ladrillo', BR));

  // ---------- window helper: narrow side lights with transom ----------
  // lado: 'i', 'd', 'a' (both) or ''
  const V = (a0, a1, y0, y1, p, col, lado) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: col, marco: MA, grosor: 0.06, saliente: 0.06 });
    const s = Math.min(0.36, (a1 - a0) * 0.26);
    if (lado === 'i' || lado === 'a') {
      caja(a0 + s, a0 + s + 0.05, y0, y1, p - 0.05, p + 0.05, 'metal', MA);
      caja(a0, a0 + s, y0 + 0.4, y0 + 0.45, p - 0.05, p + 0.05, 'metal', MA);
    }
    if (lado === 'd' || lado === 'a') {
      caja(a1 - s - 0.05, a1 - s, y0, y1, p - 0.05, p + 0.05, 'metal', MA);
      caja(a1 - s, a1, y1 - 0.45, y1 - 0.4, p - 0.05, p + 0.05, 'metal', MA);
    }
  };
  // brick soldier course over the opening
  const dintel = (a0, a1, y, p) => pano('frente', a0 - 0.08, a1 + 0.08, y + 0.03, y + 0.25, p - 0.02, 'ladrillo', BR2);
  // concrete spandrel between two floors
  const antepecho = (a0, a1, y0, y1, p) => caja(a0, a1, y0, y1, p - 0.03, p + 0.05, 'concreto', CO);

  // columns: [x0, x1, plane, side light, colours per floor, floors with concrete above]
  const cols = [
    [0.4, 2.3, ZL, 'i', [ME, CL, CL, OS], [1, 2, 3]],
    [6.9, 8.1, ZL, 'd', [CL, ME, CL, OS], []],
    [10.0, 12.0, ZM, 'i', [ME, ME, OS, OS], [1]],
    [12.5, 13.95, ZM, 'i', [CL, CL, CL, OS], []],
    [16.5, 17.9, ZM, 'i', [ME, CL, CL, CL], []],
    [18.1, 19.42, ZM, 'i', [CL, CL, CL, OS], [1, 3]],
    [19.72, 22.35, ZR, 'a', [CL, ME, OS, CL], [1]],
    [22.75, 24.05, ZR, 'd', [CL, CL, CL, CL], []],
    [26.8, 28.15, ZR, 'd', [CL, ME, CL, CL], [1, 2, 3]]
  ];
  cols.forEach(c => {
    for (let f = 0; f < 4; f++) {
      V(c[0], c[1], Y[f], Y[f] + HV, c[2], c[4][f], c[3]);
      if (c[5].indexOf(f) >= 0) antepecho(c[0], c[1], Y[f] + HV, f < 3 ? Y[f + 1] : 13.4, c[2]);
      else dintel(c[0], c[1], Y[f] + HV, c[2]);
    }
  });

  // ---------- triangular brick planters in the inner corner ----------
  [[2.6, 3.35], [10.15, 10.95]].forEach(q => {
    const a = [18.0, ZM], b = [19.5, 0.75], c = [19.5, ZM];
    cuad([a[0], q[0], a[1]], [b[0], q[0], b[1]], [b[0], q[1], b[1]], [a[0], q[1], a[1]], 'ladrillo', BR);
    cuad([a[0], q[0], a[1]], [b[0], q[0], b[1]], [c[0], q[0], c[1]], [a[0], q[0], a[1]], 'concreto', CO);
    cuad([a[0], q[1], a[1]], [b[0], q[1], b[1]], [c[0], q[1], c[1]], [a[0], q[1], a[1]], 'concreto', q[0] < 5 ? 0x5d6b3c : CO);
  });

  // ---------- garage gates ----------
  const hoja = (x0, x1, dir) => {
    const y0 = 0.08, y1 = 2.36, z = 0.3, w = 0.16;
    caja(x0, x0 + 0.08, y0, y1, z - 0.05, z + 0.2, 'metal', GR);
    caja(x1 - 0.08, x1, y0, y1, z - 0.05, z + 0.2, 'metal', GR);
    caja(x0, x1, y0, y0 + 0.09, z - 0.05, z + 0.2, 'metal', GR);
    caja(x0, x1, y1 - 0.09, y1, z - 0.05, z + 0.2, 'metal', GR);
    const L = x1 - x0;
    for (let c = y0 - L + 0.12; c < y1; c += 0.29) {
      const t0 = Math.max(0, y0 - c), t1 = Math.min(L, y1 - w - c);
      if (t1 - t0 < 0.08) continue;
      const X = t => dir > 0 ? x0 + t : x1 - t;
      cuad([X(t0), c + t0, z], [X(t1), c + t1, z], [X(t1), c + t1 + w, z], [X(t0), c + t0 + w, z], 'metal', 0x4a4744);
    }
  };
  pano('frente', 20.35, 24.2, 0, 2.4, 0.48, 'liso', 0x151517);
  pano('frente', 24.95, 27.95, 0, 2.4, 0.48, 'liso', 0x151517);
  hoja(20.35, 22.27, -1);
  hoja(22.27, 24.2, 1);
  hoja(24.95, 27.95, -1);
  pano('frente', 20.2, 24.35, 2.42, 2.64, ZR - 0.02, 'ladrillo', BR2);
  pano('frente', 24.8, 28.1, 2.42, 2.64, ZR - 0.02, 'ladrillo', BR2);

  // ---------- entrance portal ----------
  caja(12.5, 13.0, 0, 2.3, 1.5, 2.3, 'liso', CR);
  caja(15.2, 15.7, 0, 2.3, 1.5, 2.3, 'liso', CR);
  caja(12.5, 15.7, 2.3, 3.15, 1.5, ZM, 'liso', CR);
  caja(12.85, 15.35, 3.15, 3.36, 1.5, ZM, 'liso', CR);
  caja(12.42, 15.78, 3.05, 3.13, 1.42, ZM, 'liso', 0xd8cfbd);
  aviso('frente', 13.2, 15.0, 2.68, 3.03, 1.48, 'anamú', { fondo: CR, tinta: 0x6b4a2c });
  aviso('frente', 13.7, 14.5, 2.42, 2.63, 1.48, '148-35', { fondo: CR, tinta: 0x4a4038 });
  caja(12.5, 15.7, 0, 0.12, 1.5, 3.4, 'concreto', 0xcfc8ba);
  caja(12.6, 15.6, 0.12, 2.5, 3.32, 3.4, 'liso', 0x80543a);
  ventana('frente', 12.7, 13.3, 0.25, 2.3, 3.32, { vidrio: OS, marco: 0x6a432c });
  ventana('frente', 13.4, 14.05, 0.18, 2.3, 3.32, { vidrio: OS, marco: 0x6a432c });
  ventana('frente', 14.1, 14.75, 0.18, 2.3, 3.32, { vidrio: OS, marco: 0x6a432c });
  ventana('frente', 14.85, 15.5, 0.25, 2.3, 3.32, { vidrio: OS, marco: 0x6a432c });

  // other ground floor openings, recessed under the upper floors
  ventana('frente', 9.6, 12.1, 0.55, 2.5, 3.4, { vidrio: ME, marco: MA, nx: 4 });
  ventana('frente', 16.25, 17.95, 0.15, 2.5, 3.4, { vidrio: CL, marco: MA, nx: 3 });
  ventana('frente', 18.4, 19.4, 0.8, 2.4, 3.4, { vidrio: ME, marco: MA });
  ventana('frente', 0.8, 2.4, 0.7, 2.4, 4.9, { vidrio: ME, marco: MA, nx: 2 });
  ventana('frente', 4.0, 5.5, 0.7, 2.4, 4.9, { vidrio: CL, marco: MA, nx: 3 });
  ventana('frente', 6.6, 8.6, 0.7, 2.4, 4.9, { vidrio: ME, marco: MA, nx: 3 });

  // ---------- set-back top floor ----------
  const T = 15.9;
  techo(0.1, 9.2, ZL, 11.5, H + 0.02, 'concreto', 0x8d8a83);
  techo(4.5, 9.2, 11.5, 18, H + 0.02, 'concreto', 0x8d8a83);
  techo(0.1, 9.2, 18, 26, H + 0.02, 'concreto', 0x8d8a83);
  techo(9.2, 19.5, ZM, 26, H + 0.02, 'concreto', 0x8d8a83);
  techo(19.5, XR, ZR, 25, H + 0.02, 'concreto', 0x8d8a83);

  caja(0.35, 9.2, H, T, 5.6, 11.5, 'concreto', CO);
  caja(9.2, 18.0, H, T, 4.1, 22.5, 'concreto', CO);
  caja(18.0, 19.5, H, 16.1, ZM, 22.5, 'concreto', CO);
  caja(19.5, 24.7, H, T, 1.8, 22.0, 'concreto', CO);
  caja(24.7, XR, H, 16.0, ZR, 22.0, 'ladrillo', BR);
  [[0.35, 9.2, 5.6, 11.5, T], [9.2, 18, 4.1, 22.5, T], [18, 19.5, ZM, 22.5, 16.1], [19.5, 24.7, 1.8, 22, T], [24.7, XR, ZR, 22, 16.0]]
    .forEach(r => techo(r[0] + 0.15, r[1] - 0.15, r[2] + 0.15, r[3] - 0.15, r[4] + 0.02, 'concreto', 0x85827b));
  // projecting concrete copings
  caja(5.8, 9.2, 15.72, 15.96, 5.5, 5.7, 'concreto', COG);
  caja(9.2, 14.7, 15.72, 15.96, 4.0, 4.2, 'concreto', COG);
  caja(16.6, 18.0, 15.72, 15.96, 4.0, 4.2, 'concreto', COG);
  caja(19.5, 24.7, 15.72, 15.96, 1.7, 1.9, 'concreto', COG);

  // concrete party wall on the left, rising above the roof
  caja(0.05, 0.35, 0, 16.2, ZL, 11.5, 'concreto', COG);
  // brick towers and chimneys
  caja(2.7, 5.8, H, 16.4, ZL, 7.2, 'ladrillo', BR);
  caja(12.8, 13.4, H, 16.4, ZM, 4.6, 'ladrillo', BR);
  caja(14.7, 15.6, H, 16.7, ZM, 5.0, 'ladrillo', BR);
  caja(15.6, 16.6, H, 17.1, ZM, 5.6, 'ladrillo', BR);
  caja(24.5, 24.9, H, 16.3, ZR, 2.2, 'ladrillo', BR);
  // tower vent
  caja(14.93, 15.37, 15.85, 16.29, ZM - 0.04, ZM + 0.05, 'liso', 0xd9d4ca);
  pano('frente', 15.04, 15.26, 15.96, 16.18, ZM - 0.05, 'liso', 0x222222);

  // top floor glazing
  V(0.6, 2.4, 13.5, 15.3, 5.6, ME, 'i');
  ventana('frente', 3.5, 4.9, 13.5, 15.6, ZL, { vidrio: ME, marco: MA, nx: 2 });
  baranda('frente', 3.5, 4.9, 13.45, ZL - 0.06, { alto: 0.6, color: MA, cada: 0.14 });
  ventana('frente', 6.1, 8.9, 13.5, 15.2, 5.6, { vidrio: ME, marco: MA, nx: 3 });
  ventana('frente', 9.5, 12.5, 13.5, 15.2, 4.1, { vidrio: OS, marco: MA, nx: 3 });
  ventana('frente', 13.6, 14.6, 13.5, 15.2, 4.1, { vidrio: OS, marco: MA });
  ventana('frente', 16.75, 17.85, 13.5, 15.2, 4.1, { vidrio: CL, marco: MA });
  ventana('frente', 18.1, 19.42, 13.5, 15.5, ZM, { vidrio: ME, marco: MA, nx: 2 });
  baranda('frente', 18.1, 19.42, 13.45, ZM - 0.06, { alto: 0.6, color: MA, cada: 0.14 });
  ventana('frente', 19.8, 22.0, 13.4, 15.3, 1.8, { vidrio: CL, marco: MA, nx: 3 });
  ventana('frente', 22.3, 24.3, 13.4, 15.3, 1.8, { vidrio: CL, marco: MA, nx: 3 });
  ventana('frente', 25.15, 26.5, 13.5, 15.4, ZR, { vidrio: CL, marco: MA, nx: 2 });
  baranda('frente', 25.15, 26.5, 13.45, ZR - 0.06, { alto: 0.6, color: MA, cada: 0.14 });
  ventana('frente', 27.0, 28.0, 13.5, 15.4, ZR, { vidrio: CL, marco: MA, nx: 2 });
  baranda('frente', 27.0, 28.0, 13.45, ZR - 0.06, { alto: 0.6, color: MA, cada: 0.14 });

  // terrace parapets with railings
  [[0.35, 2.7, ZL], [5.8, 9.2, ZL], [9.2, 12.8, ZM], [13.4, 14.7, ZM], [16.6, 18.0, ZM], [19.5, 24.5, ZR]].forEach(q => {
    caja(q[0], q[1], H, 13.4, q[2], q[2] + 0.2, 'ladrillo', BR);
    baranda('frente', q[0], q[1], 13.4, q[2] + 0.1, { alto: 0.45, color: MA, cada: 1.2 });
  });
  caja(9.2, 9.4, H, 13.4, ZM + 0.2, 4.1, 'ladrillo', BR);
  caja(19.5, 19.7, H, 13.4, ZR + 0.2, 1.8, 'ladrillo', BR);

  // ---------- back ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.95 : Y[f - 1];
    [1.0, 3.6, 6.4, 9.8, 12.6, 15.4, 18.2, 21.4].forEach((x, i) => {
      const w = i % 3 === 1 ? 1.9 : 1.4;
      ventana('fondo', x, x + w, y, y + 1.4, 26.0, { vidrio: (i + f) % 3 ? CL : OS, marco: MA, nx: 2 });
    });
    ventana('fondo', 25.9, 27.4, y, y + 1.4, 25.0, { vidrio: ME, marco: MA, nx: 2 });
    // side light court
    ventana('izq', 12.4, 13.8, y, y + 1.4, 4.5, { vidrio: ME, marco: MA, nx: 2 });
    ventana('izq', 15.6, 17.0, y, y + 1.4, 4.5, { vidrio: CL, marco: MA, nx: 2 });
    ventana('fondo', 1.5, 2.9, y, y + 1.3, 11.5, { vidrio: ME, marco: MA, nx: 2 });
    ventana('frente', 1.5, 2.9, y, y + 1.3, 18.0, { vidrio: ME, marco: MA, nx: 2 });
  }
  // back parapets
  caja(0.1, 25.1, H, 13.7, 25.8, 26.0, 'ladrillo', BR);
  caja(25.1, XR, H, 13.7, 24.8, 25.0, 'ladrillo', BR);
  caja(0.1, 0.3, H, 13.7, 18.0, 25.8, 'ladrillo', BR);
  caja(XR - 0.2, XR, H, 13.7, 22.0, 24.8, 'ladrillo', BR);
  caja(4.5, 4.7, H, 13.7, 11.5, 18.0, 'ladrillo', BR);
  // top floor back and side windows
  [10.2, 13.0, 15.8].forEach(x => ventana('fondo', x, x + 1.8, 13.7, 15.2, 22.5, { vidrio: ME, marco: MA, nx: 2 }));
  [20.2, 22.6, 25.6].forEach(x => ventana('fondo', x, x + 1.6, 13.7, 15.2, 22.0, { vidrio: ME, marco: MA, nx: 2 }));
  [13.0, 16.0, 19.0].forEach(z => ventana('izq', z, z + 1.6, 13.7, 15.2, 9.2, { vidrio: ME, marco: MA, nx: 2 }));

  // ---------- rooftop ----------
  caja(12.0, 15.5, T, 17.1, 11.0, 15.0, 'ladrillo', BR);
  techo(12.1, 15.4, 11.1, 14.9, 17.12, 'concreto', 0x85827b);
  caja(21.0, 22.6, T, 16.5, 9.0, 11.0, 'concreto', COG);
  caja(6.6, 7.6, T, 16.6, 8.2, 9.2, 'ladrillo', BR);
  caja(26.2, 27.2, 16.0, 16.7, 12.0, 13.0, 'ladrillo', BR);
}
