export const medidas = { ancho: 14.7, fondo: 25.1, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xb4b4b0, PANEL2 = 0xa6a7a4, JUNTA = 0x5c5d5c, CONC = 0x8a8176, CONC2 = 0x6f675d;
  const MURO = 0x8f8072, NEGRO = 0x1c191c, BASE = 0x7d756a, LADR = 0xa8603f, HIERRO = 0x25272a;
  const X0 = 1.2, X1 = 14.65, XR = 1.6, Z0 = 0.15, ZR = 0.6, ZN = 19.9, ZB = 23.8, XB = 10.65;

  // ---------- main volumes (recess planes) ----------
  caja(XR, X1, 0, 6.9, ZR, ZN, 'concreto', MURO);
  caja(XR, XB, 0, 6.9, ZN, ZB, 'concreto', MURO);
  techo(XR, X1, ZR, ZN, 6.92, 'concreto', 0x77756f);
  techo(XR, XB, ZN, ZB, 6.92, 'concreto', 0x77756f);

  // ---------- outer front layer ----------
  caja(X0, X1, 0, 3.7, Z0, ZR, 'concreto', CONC);
  caja(X0, 3.7, 3.7, 6.1, Z0, ZR, 'liso', PANEL);
  caja(4.85, 6.6, 3.7, 6.1, Z0, ZR, 'liso', PANEL);
  caja(6.6, 13.3, 3.7, 4.95, Z0, ZR, 'liso', PANEL2);
  caja(9.6, 10.3, 4.95, 6.1, Z0, ZR, 'liso', PANEL);
  caja(13.3, X1, 3.7, 6.1, Z0, ZR, 'liso', PANEL);

  // ---------- outer left layer ----------
  caja(X0, XR, 0, 2.6, ZR, ZB, 'concreto', CONC);
  caja(X0, XR, 2.6, 3.7, ZR, 6.1, 'concreto', CONC);
  caja(X0, XR, 2.6, 3.7, 18.2, ZB, 'concreto', CONC);
  caja(X0, XR, 3.7, 6.1, ZR, 1.4, 'liso', PANEL);
  caja(X0, XR, 3.7, 6.1, 4.9, 6.1, 'liso', PANEL);
  caja(X0, XR, 3.7, 6.1, 18.2, 20.4, 'liso', PANEL);
  caja(X0, XR, 3.7, 6.1, 23.0, ZB, 'liso', PANEL);

  // ---------- panelled fascia / parapet ----------
  caja(X0, X1, 6.1, 7.3, Z0, ZR, 'liso', PANEL);
  caja(X0, XR, 6.1, 7.3, ZR, ZB, 'liso', PANEL);
  caja(X1 - 0.25, X1, 6.8, 7.3, ZR, ZN, 'concreto', PANEL2);
  caja(XB, X1, 6.8, 7.3, ZN - 0.25, ZN, 'concreto', PANEL2);
  caja(XB - 0.25, XB, 6.8, 7.3, ZN - 0.25, ZB, 'concreto', PANEL2);
  caja(XR, XB, 6.8, 7.3, ZB - 0.25, ZB, 'concreto', PANEL2);
  caja(X0 - 0.03, X1, 7.29, 7.35, Z0 - 0.03, ZR, 'metal', 0x77797a);
  caja(X0 - 0.03, XR, 7.29, 7.35, ZR, ZB, 'metal', 0x77797a);

  const nF = 9, pF = (X1 - X0) / nF;
  for (let i = 1; i < nF; i++) {
    const x = X0 + i * pF;
    pano('frente', x - 0.015, x + 0.015, 6.1, 7.29, Z0 - 0.008, 'liso', JUNTA);
  }
  const nL = 17, pL = (ZB - Z0) / nL;
  for (let i = 1; i < nL; i++) {
    const z = Z0 + i * pL;
    pano('izq', z - 0.015, z + 0.015, 6.1, 7.29, X0 - 0.008, 'liso', JUNTA);
  }
  pano('frente', 3.7, X1, 6.09, 6.12, Z0 - 0.008, 'liso', JUNTA);
  pano('izq', Z0, ZB, 6.09, 6.12, X0 - 0.008, 'liso', JUNTA);
  for (const y of [4.5, 5.3]) {
    pano('izq', 4.9, 6.1, y, y + 0.025, X0 - 0.008, 'liso', JUNTA);
    pano('izq', 18.2, 20.4, y, y + 0.025, X0 - 0.008, 'liso', JUNTA);
    pano('izq', 23.0, ZB, y, y + 0.025, X0 - 0.008, 'liso', JUNTA);
    pano('frente', 13.3, X1, y, y + 0.025, Z0 - 0.008, 'liso', JUNTA);
  }

  // ---------- front, upper floor ----------
  pano('frente', 1.85, 3.68, 3.7, 5.45, Z0 - 0.012, 'liso', 0xa1957f);
  for (let i = 0; i <= 4; i++) {
    const x = 1.85 + i * 0.45;
    pano('frente', x, x + 0.025, 3.7, 5.45, Z0 - 0.02, 'liso', 0x6d6454);
  }
  pano('frente', 1.27, 1.78, 3.8, 5.3, Z0 - 0.012, 'liso', 0xd0d2cd);
  pano('frente', 1.36, 1.66, 4.2, 5.1, Z0 - 0.02, 'liso', 0x6f9fc4);
  ventana('frente', 3.72, 4.83, 3.72, 6.08, ZR, {vidrio: 0x2b3a40, marco: 0x3a3d3e, nx: 2, ny: 3});
  ventana('frente', 6.62, 9.58, 4.97, 6.08, ZR, {vidrio: 0x35454f, marco: 0x55585a, nx: 3, ny: 1});
  pano('frente', 10.3, 13.3, 4.95, 6.1, ZR - 0.02, 'ladrillo', LADR);
  caja(6.55, 13.35, 4.9, 4.97, Z0 - 0.06, ZR, 'concreto', 0x9a958b);
  // weathered concrete band and posters under the windows
  pano('frente', 5.9, X1, 3.7, 4.28, Z0 - 0.01, 'concreto', CONC2);
  for (let i = 0; i < 4; i++) {
    const x = 6.75 + i * 0.72;
    pano('frente', x, x + 0.46, 4.36, 4.84, Z0 - 0.015, 'liso', 0xd6cdb4);
    pano('frente', x + 0.1, x + 0.36, 4.45, 4.75, Z0 - 0.025, 'liso', i % 2 ? 0x8a6a43 : 0x4c4a45);
  }
  caja(8.0, 8.22, 6.13, 6.38, Z0 - 0.2, Z0, 'metal', 0x3b3b3b);

  // ---------- left side, upper floor ----------
  ventana('izq', 1.42, 3.1, 3.72, 6.05, XR, {vidrio: 0x39454a, marco: 0x4a4c4c, nx: 2, ny: 2});
  pano('izq', 3.15, 4.88, 3.7, 6.08, XR - 0.02, 'liso', 0x9b8f7c);
  ventana('izq', 10.0, 14.2, 2.65, 6.0, XR, {vidrio: 0x4a5a60, marco: 0x4b4d4c, nx: 5, ny: 3});
  pano('izq', 6.2, 9.8, 4.55, 6.05, XR - 0.02, 'ladrillo', LADR);
  pano('izq', 6.2, 9.8, 2.62, 4.55, XR - 0.02, 'concreto', 0x9c9487);
  caja(XR - 0.12, XR, 2.6, 6.1, 9.8, 9.98, 'concreto', CONC);
  caja(XR - 0.12, XR, 2.6, 6.1, 14.22, 14.4, 'concreto', CONC);
  caja(X0 - 0.03, XR, 2.58, 2.66, 6.1, 18.2, 'concreto', 0x8f887c);
  ventana('izq', 20.45, 22.95, 3.72, 6.05, XR, {vidrio: 0x344046, marco: 0x4a4c4c, nx: 3, ny: 2});

  // ---------- corner balcony ----------
  const BX = 0.25, BZ = -1.2, BR = 5.9, BF = 6.0;
  caja(BX, BR, 3.4, 3.65, BZ, Z0, 'concreto', CONC2);
  caja(BX, X0, 3.4, 3.65, Z0, BF, 'concreto', CONC2);
  caja(BX, BR, 3.4, 4.15, BZ, BZ + 0.16, 'concreto', CONC);
  caja(BX, BX + 0.16, 3.4, 4.15, BZ + 0.16, BF, 'concreto', CONC);
  caja(BR - 0.16, BR, 3.4, 4.8, BZ + 0.16, Z0, 'concreto', CONC);
  caja(BX, X0, 3.4, 4.15, BF - 0.16, BF, 'concreto', CONC);
  caja(BX, BX + 0.42, 4.15, 4.95, BZ, BZ + 0.16, 'concreto', CONC);
  caja(BX, BX + 0.16, 4.15, 4.95, BZ + 0.16, BZ + 0.45, 'concreto', CONC);
  caja(BR - 0.16, BR, 4.15, 4.8, BZ, BZ + 0.16, 'concreto', CONC);
  for (const y of [4.36, 4.6, 4.86]) {
    caja(BX + 0.42, BR - 0.1, y, y + 0.055, BZ + 0.05, BZ + 0.11, 'metal', HIERRO);
    caja(BX + 0.05, BX + 0.11, y, y + 0.055, BZ + 0.45, BF, 'metal', HIERRO);
  }
  for (let i = 1; i <= 4; i++) {
    const x = BX + 0.42 + i * 1.2;
    caja(x, x + 0.06, 4.13, 4.91, BZ + 0.05, BZ + 0.11, 'metal', HIERRO);
  }
  for (let i = 1; i <= 5; i++) {
    const z = BZ + 0.45 + i * 1.33;
    caja(BX + 0.05, BX + 0.11, 4.13, 4.91, z - 0.06, z, 'metal', HIERRO);
  }
  // stains and joints on the balcony parapet
  for (let i = 0; i < 9; i++) {
    const x = 0.75 + i * 0.56, h = 0.12 + 0.05 * ((i * 3) % 4);
    pano('frente', x, x + 0.4, 4.14 - h, 4.14, BZ - 0.008, 'concreto', 0x564f47);
  }
  for (const x of [2.1, 4.0]) pano('frente', x, x + 0.025, 3.4, 4.15, BZ - 0.012, 'liso', 0x4d473f);
  for (const z of [1.2, 3.6]) pano('izq', z, z + 0.025, 3.4, 4.15, BX - 0.008, 'liso', 0x4d473f);
  aviso('frente', 0.75, 1.5, 4.0, 4.18, BZ - 0.02, 'Av. Calle', {fondo: 0x1f6b45, tinta: 0xffffff});
  aviso('frente', 0.75, 1.5, 3.8, 3.98, BZ - 0.02, 'Carrera', {fondo: 0x1f6b45, tinta: 0xffffff});

  // ---------- rear corner balcony ----------
  const CX = 0.3, CZ = 24.95;
  caja(CX, X0, 3.4, 3.65, 20.4, CZ, 'concreto', CONC2);
  caja(X0, 5.0, 3.4, 3.65, ZB, CZ, 'concreto', CONC2);
  caja(CX, CX + 0.16, 3.4, 4.3, 20.4, CZ, 'concreto', CONC);
  caja(CX, 5.0, 3.4, 4.3, CZ - 0.16, CZ, 'concreto', CONC);
  caja(CX, X0, 3.4, 4.3, 20.4, 20.56, 'concreto', CONC);
  caja(4.84, 5.0, 3.4, 4.3, ZB, CZ, 'concreto', CONC);
  for (const y of [4.55, 4.85]) {
    caja(CX + 0.05, CX + 0.11, y, y + 0.05, 20.45, CZ - 0.05, 'metal', HIERRO);
    caja(CX + 0.05, 4.95, y, y + 0.05, CZ - 0.11, CZ - 0.05, 'metal', HIERRO);
  }
  for (let i = 0; i < 4; i++) {
    const z = 20.45 + i * 1.46;
    caja(CX + 0.05, CX + 0.11, 4.28, 4.9, z, z + 0.06, 'metal', HIERRO);
    const x = CX + 0.1 + i * 1.5;
    caja(x, x + 0.06, 4.28, 4.9, CZ - 0.11, CZ - 0.05, 'metal', HIERRO);
  }

  // ---------- back ----------
  ventana('fondo', 1.8, 4.4, 3.72, 6.0, ZB, {vidrio: 0x3d4a50, marco: 0x55585a, nx: 3, ny: 2});
  ventana('fondo', 6.0, 9.2, 4.6, 6.0, ZB, {vidrio: 0x3d4a50, marco: 0x55585a, nx: 4, ny: 1});
  caja(6.8, 7.9, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x4c5052);
  ventana('fondo', 11.4, 13.8, 4.6, 6.0, ZN, {vidrio: 0x3d4a50, marco: 0x55585a, nx: 3, ny: 1});

  // ---------- painted graffiti helpers ----------
  // u runs left to right as seen from the street
  const P = (cara, u, y, off) => cara === 'frente' ? [u, y, Z0 - off] : [X0 - off, y, ZB - u];
  const poli = (cara, pts, off, col) => {
    for (let i = 1; i + 1 < pts.length; i += 2) {
      const a = pts[0], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
      cuad(P(cara, a[0], a[1], off), P(cara, b[0], b[1], off), P(cara, c[0], c[1], off), P(cara, d[0], d[1], off), 'liso', col);
    }
  };
  const elipse = (cara, u, y, ru, ry, off, col) => {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8;
      pts.push([u + ru * Math.cos(t), y + ry * Math.sin(t)]);
    }
    poli(cara, pts, off, col);
  };
  const trazo = (cara, a, b, w, off, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = dx / L * w / 2, ey = dy / L * w / 2, nx = -ey, ny = ex;
    cuad(P(cara, a[0] - ex + nx, a[1] - ey + ny, off), P(cara, a[0] - ex - nx, a[1] - ey - ny, off),
      P(cara, b[0] + ex - nx, b[1] + ey - ny, off), P(cara, b[0] + ex + nx, b[1] + ey + ny, off), 'liso', col);
  };
  const L = {
    S: [[1, 0.9], [0.1, 1], [0, 0.55], [1, 0.45], [0.9, 0], [0, 0.08]],
    T: [[0, 0.9], [1, 1], [0.5, 0.95], [0.45, 0]],
    A: [[0, 0], [0.45, 1], [1, 0], [0.75, 0.4], [0.25, 0.4]],
    C: [[1, 0.85], [0.4, 1], [0, 0.5], [0.35, 0], [1, 0.12]],
    K: [[0.05, 1], [0, 0], [0.03, 0.45], [0.95, 1], [0.35, 0.6], [1, 0]],
    H: [[0, 1], [0.05, 0], [0.03, 0.5], [0.95, 0.5], [1, 1], [0.95, 0]],
    U: [[0, 1], [0.1, 0.1], [0.85, 0], [1, 1]],
    G: [[1, 0.9], [0.2, 1], [0, 0.2], [0.8, 0], [1, 0.45], [0.55, 0.45]],
    I: [[0.5, 1], [0.45, 0]],
    E: [[1, 1], [0, 0.95], [0.05, 0.5], [0.8, 0.52], [0.05, 0.5], [0, 0], [1, 0.05]],
    R: [[0, 0], [0.05, 1], [1, 0.8], [0.1, 0.45], [1, 0]],
    N: [[0, 0], [0.05, 1], [0.95, 0], [1, 1]],
    O: [[0.5, 1], [0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
  };
  const pinta = (cara, txt, u0, u1, y0, y1, w, borde, relleno, off) => {
    const n = txt.length, paso = (u1 - u0) / n;
    for (let capa = 0; capa < 2; capa++) {
      for (let i = 0; i < n; i++) {
        const s = L[txt[i]], sub = (i % 2) * 0.07 * (y1 - y0);
        const q = s.map(p => [u0 + i * paso + w * 0.6 + p[0] * (paso - w * 1.2), y0 + w / 2 + sub + p[1] * (y1 - y0 - w - sub)]);
        for (let k = 0; k + 1 < q.length; k++)
          trazo(cara, q[k], q[k + 1], capa ? w * 0.68 : w * 1.15, off + capa * 0.012, capa ? relleno : borde);
      }
    }
  };

  // ---------- front ground floor: murals ----------
  pano('frente', X0, X1, 0, 0.5, Z0 - 0.01, 'concreto', BASE);
  pano('frente', X0 + 0.15, 5.75, 0.5, 3.4, Z0 - 0.012, 'liso', NEGRO);
  elipse('frente', 3.6, 1.95, 1.85, 0.95, 0.02, 0x6b2027);
  poli('frente', [[3.6, 0.95], [2.6, 0.62], [3.1, 1.0], [2.8, 1.45], [3.35, 1.25], [3.6, 1.65], [3.85, 1.25], [4.4, 1.45], [4.1, 1.0], [4.6, 0.62]], 0.025, 0xe5a92e);
  pinta('frente', 'STACK', 1.75, 5.45, 1.15, 2.75, 0.32, 0xb8443a, 0xe9e3cf, 0.032);
  pinta('frente', 'NOE', 1.55, 2.6, 2.9, 3.2, 0.05, NEGRO, 0xc9c9c9, 0.022);
  pinta('frente', 'SER', 4.6, 5.5, 2.9, 3.2, 0.05, NEGRO, 0xc9c9c9, 0.022);
  pinta('frente', 'CREU', 3.0, 4.9, 0.08, 0.42, 0.06, 0x5d554c, 0x37332f, 0.018);
  caja(5.75, 5.98, 0, 3.7, Z0 - 0.08, Z0, 'concreto', CONC2);

  pano('frente', 5.98, 14.5, 0.5, 3.65, Z0 - 0.012, 'liso', 0x6c655c);
  elipse('frente', 6.75, 2.65, 0.6, 0.65, 0.02, 0xdedbd4);
  pano('frente', 6.35, 7.1, 2.6, 2.78, Z0 - 0.03, 'liso', NEGRO);
  elipse('frente', 7.75, 2.95, 0.4, 0.6, 0.022, 0xd69a35);
  elipse('frente', 6.5, 1.3, 0.45, 0.7, 0.02, 0xc7a3ad);
  elipse('frente', 8.7, 1.2, 1.75, 0.65, 0.022, 0x243a2f);
  pinta('frente', 'SEGO', 7.1, 10.4, 0.6, 1.85, 0.32, 0x1e2b25, 0x72ab86, 0.032);
  pinta('frente', 'KIKS', 8.3, 11.1, 1.95, 3.5, 0.26, 0x17181c, 0xe3e6ea, 0.036);
  pinta('frente', 'RUGE', 11.3, 14.35, 2.15, 3.2, 0.26, 0x2a2412, 0xd3b32f, 0.032);
  pinta('frente', 'AUOE', 10.7, 14.35, 0.6, 1.85, 0.34, 0x4a1418, 0xb52a33, 0.032);
  pinta('frente', 'SOR', 9.8, 11.2, 3.78, 4.22, 0.08, CONC2, 0x222222, 0.018);
  pinta('frente', 'GES', 11.7, 13.2, 3.78, 4.22, 0.08, CONC2, 0x222222, 0.018);

  // upper graffiti: black lettering on the corner and the green face
  pano('frente', 1.32, 3.68, 5.5, 7.12, Z0 - 0.014, 'liso', 0xd9d9d6);
  pinta('frente', 'HUGS', 1.36, 3.64, 5.65, 7.02, 0.27, 0x17171a, 0x4a4a50, 0.024);
  elipse('frente', 5.7, 5.7, 0.78, 1.05, 0.016, 0x1f4a32);
  elipse('frente', 5.7, 5.7, 0.71, 0.98, 0.026, 0x6fae80);
  for (const x of [5.4, 6.0]) {
    elipse('frente', x, 5.72, 0.22, 0.13, 0.036, 0xe8e8df);
    pano('frente', x - 0.22, x + 0.22, 5.76, 5.86, Z0 - 0.046, 'liso', 0x1f4a32);
  }
  pano('frente', 5.66, 5.75, 5.4, 5.68, Z0 - 0.036, 'liso', 0x1f4a32);
  pano('frente', 5.36, 6.04, 5.12, 5.28, Z0 - 0.036, 'liso', 0xe8e8df);
  pano('frente', 5.36, 6.04, 5.19, 5.21, Z0 - 0.046, 'liso', 0x1f4a32);
  for (const y of [6.1, 6.25]) pano('frente', 5.35, 6.05, y, y + 0.035, Z0 - 0.036, 'liso', 0x1f4a32);

  // ---------- left side ground floor: continuous mural ----------
  pano('izq', Z0, ZB, 0, 0.25, X0 - 0.01, 'concreto', 0x4b4540);
  pano('izq', Z0 + 0.1, ZB - 0.1, 0.25, 2.5, X0 - 0.012, 'liso', NEGRO);
  pano('izq', 1.4, 4.6, 2.62, 3.05, X0 - 0.015, 'liso', 0xa8734c);
  const firmas = [
    ['ROKE', 0xa8434a, 0xd8b5b0], ['SENO', 0x8c3a3a, 0xd9d9d9], ['GAS', 0x5c5c66, 0xe6e6e6],
    ['HERO', 0x6a4b57, 0xdcc9cc], ['NOSE', 0x37589a, 0xd5d8df], ['TEAR', 0xb03038, 0xbfbfc2], ['KRUE', 0xb03038, 0xaeb0b4]
  ];
  const pasoF = 23.2 / firmas.length;
  for (let i = 0; i < firmas.length; i++) {
    const u = 0.2 + i * pasoF;
    pinta('izq', firmas[i][0], u, u + pasoF - 0.12, 0.35, 2.4, 0.33, firmas[i][1], firmas[i][2], 0.026);
  }
  elipse('izq', 13.4, 2.1, 0.35, 0.3, 0.02, 0x3a78c0);
  elipse('izq', 16.6, 2.1, 0.35, 0.3, 0.02, 0xd8a634);
  pinta('izq', 'OSE', 22.45, 23.45, 6.3, 6.75, 0.07, PANEL, 0x5b8fc4, 0.018);

  // painted characters on the recessed wall above the mural
  const figura = (z, y, rz, ry, col, x) => {
    const c = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      c.push([x, y + ry * Math.sin(t), z + rz * Math.cos(t)]);
    }
    for (let i = 1; i < 11; i += 2) cuad(c[0], c[i], c[i + 1], c[Math.min(i + 2, 11)], 'liso', col);
  };
  figura(17.0, 3.4, 0.75, 0.7, 0xd59a8c, XR - 0.02);
  figura(16.6, 4.1, 0.2, 0.4, 0xd59a8c, XR - 0.03);
  figura(17.4, 4.1, 0.2, 0.4, 0xd59a8c, XR - 0.03);
  figura(15.3, 3.5, 0.6, 0.8, 0xcfae55, XR - 0.02);
  figura(8.0, 3.6, 1.45, 0.6, 0xc4cad2, XR - 0.03);
  figura(8.0, 3.6, 1.1, 0.35, 0x8794a8, XR - 0.04);
}
