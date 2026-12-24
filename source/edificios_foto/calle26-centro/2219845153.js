export const medidas = { ancho: 13.1, fondo: 14.0, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96573f, CON = 0xa39c8e, AMA = 0xe3a01f, VER = 0x17683f, BLA = 0xd8d8d4;
  const NEG = 0x1d1b1c, MOR = 0x4b3f8c, VID = 0x4a5a66, MAR = 0x3a3634;
  const XL = 3.0, XR = 9.8, ZL = 7.2, ZR = 6.1, ZF = 0.6, ZB = 13.9, H = 10.5, HP = 10.8;

  // ---------- main volumes ----------
  caja(XL, XR, 0, H, ZF, ZL, 'ladrillo', LAD);
  caja(0, 12.9, 0, H, ZL, ZB, 'ladrillo', LAD);
  caja(XR, 12.9, 0, H, ZR, ZL, 'ladrillo', LAD);
  // street wall attached to the front
  caja(XL, XR, 0, 5.2, 0, ZF, 'concreto', CON);

  // ---------- roof and parapets ----------
  techo(XL, XR, ZF, ZL, H + 0.02, 'concreto', 0x77736c);
  techo(0, 12.9, ZL, ZB, H + 0.02, 'concreto', 0x77736c);
  techo(XR, 12.9, ZR, ZL, H + 0.02, 'concreto', 0x77736c);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, HP, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, HP, HP + 0.06, z0, z1, 'concreto', 0x6f6a64);
  };
  par(XL, XR, ZF, ZF + 0.18);
  par(XL, XL + 0.18, ZF + 0.18, ZL + 0.18);
  par(XR - 0.18, XR, ZF + 0.18, ZR + 0.18);
  par(0, XL, ZL, ZL + 0.18);
  par(XR, 12.9, ZR, ZR + 0.18);
  par(0, 0.18, ZL + 0.18, ZB);
  par(12.72, 12.9, ZR + 0.18, ZB);
  par(0.18, 12.72, ZB - 0.18, ZB);

  // roof hut with black water tanks
  caja(7.6, 12.2, H, 11.2, 8.6, 11.0, 'liso', 0xc9c6bc);
  caja(7.5, 12.3, 11.2, 11.3, 8.5, 11.1, 'concreto', CON);
  for (let t = 0; t < 4; t++) {
    const cx = 8.2 + t * 1.13, cz = 9.8, r = 0.48, n = 10;
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, b = (k + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      const q = 0.6;
      const cx1 = cx + r * q * Math.cos(a), cz1 = cz + r * q * Math.sin(a);
      const dx1 = cx + r * q * Math.cos(b), dz1 = cz + r * q * Math.sin(b);
      cuad([ax, 11.3, az], [bx, 11.3, bz], [bx, 12.1, bz], [ax, 12.1, az], 'liso', 0x222326);
      cuad([ax, 12.1, az], [bx, 12.1, bz], [dx1, 12.28, dz1], [cx1, 12.28, cz1], 'liso', 0x2b2c30);
    }
    techo(cx - 0.27, cx + 0.27, cz - 0.27, cz + 0.27, 12.28, 'liso', 0x2b2c30);
  }

  // ---------- concrete bands ----------
  const bandas = [[4.3, 4.6], [6.45, 6.75], [7.25, 7.55], [9.4, 9.75]];
  for (const [b0, b1] of bandas) {
    caja(XL - 0.05, XL, b0, b1, ZF, ZL, 'concreto', 0xb3a994);
    caja(XR, XR + 0.05, b0, b1, ZF, ZR, 'concreto', 0xb3a994);
    caja(0, XL - 0.05, b0, b1, ZL - 0.05, ZL, 'concreto', 0xb3a994);
    caja(XR + 0.05, 12.9, b0, b1, ZR - 0.05, ZR, 'concreto', 0xb3a994);
    caja(0, 12.9, b0, b1, ZB, ZB + 0.05, 'concreto', 0xb3a994);
  }

  // ---------- windows ----------
  const op = { vidrio: VID, marco: MAR, nx: 4, ny: 2 };
  for (const [w0, w1] of [[4.65, 6.42], [7.6, 9.37]]) {
    ventana('frente', 0.3, 2.7, w0, w1, ZL, op);
    ventana('frente', 10.15, 12.6, w0, w1, ZR, op);
    ventana('izq', 1.6, 4.4, w0, w1, XL, op);
    ventana('izq', 5.3, 6.5, w0 + 0.5, w1, XL, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 1.7, 4.8, w0, w1, XR, op);
    for (let i = 0; i < 4; i++) {
      ventana('fondo', 0.7 + i * 3.1, 2.9 + i * 3.1, w0, w1, ZB, { vidrio: VID, marco: MAR, nx: 3 });
    }
  }
  for (let i = 0; i < 4; i++) {
    if (i === 1) {
      pano('fondo', 4.3, 5.4, 0, 2.3, ZB + 0.03, 'metal', 0x4b4d4d);
    } else {
      ventana('fondo', 0.7 + i * 3.1, 2.9 + i * 3.1, 1.2, 2.7, ZB, { vidrio: VID, marco: MAR, nx: 3 });
    }
  }

  // ---------- painted bays, following the setbacks ----------
  const zonas = [[0, XL, ZL], [XL, XR, 0], [XR, 12.9, ZR]];
  const rect = (x0, x1, y0, y1, capa, color) => {
    for (const [a, b, z] of zonas) {
      const p = Math.max(a, x0), q = Math.min(b, x1);
      if (q - p > 0.015) pano('frente', p, q, y0, y1, z - 0.012 * capa, 'liso', color);
    }
  };
  const calado = (x0, x1, y0, y1, fondo) => {
    rect(x0, x1, y0, y1, 2, fondo);
    const nx = Math.round((x1 - x0) / 0.13), ny = Math.round((y1 - y0) / 0.13);
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = j % 2; i < nx; i += 2) {
      rect(x0 + i * dx, x0 + (i + 1) * dx, y0 + j * dy + 0.015, y0 + (j + 1) * dy - 0.015, 5, NEG);
    }
  };
  // bay A
  const A = 0.3;
  rect(A, A + 3.8, 0, 3.7, 1, AMA);
  calado(A + 0.5, A + 3.36, 0.75, 3.25, 0xc98d20);
  rect(A + 0.95, A + 3.0, 1.75, 2.9, 3, VER);
  rect(A + 1.07, A + 2.88, 1.87, 2.78, 4, BLA);
  rect(A + 0.95, A + 3.0, 0, 1.45, 3, VER);
  rect(A + 1.07, A + 2.88, 0, 1.33, 4, BLA);
  rect(A, A + 0.12, 0, 3.7, 3, VER);
  rect(A + 3.68, A + 3.8, 0, 3.7, 3, VER);
  // bay S
  const S = 4.5;
  rect(S, S + 3.8, 0, 3.7, 1, AMA);
  calado(S + 0.55, S + 3.3, 0.7, 3.15, 0xc98d20);
  rect(S + 1.0, S + 3.8, 2.2, 2.88, 3, VER);
  rect(S + 1.12, S + 3.8, 2.32, 2.76, 4, BLA);
  rect(S, S + 2.95, 1.12, 1.78, 3, VER);
  rect(S, S + 2.83, 1.24, 1.66, 4, BLA);
  rect(S + 3.7, S + 3.8, 0, 3.7, 6, VER);
  rect(S + 1.2, S + 2.3, 0, 0.55, 3, 0x4a3524);
  // white bay
  const W = 8.7;
  rect(W, W + 3.8, 0, 3.7, 1, BLA);
  calado(W + 0.9, W + 3.1, 2.1, 3.15, 0xc4c4c0);
  aviso('frente', 10.0, 12.2, 0.85, 1.95, ZR - 0.03, 'KAS', { fondo: BLA, tinta: 0x111111 });

  // pilasters
  const PIL = 0xc3c0b8;
  caja(0, 0.3, 0, 3.7, ZL - 0.1, ZL, 'concreto', PIL);
  caja(4.1, 4.5, 0, 4.25, -0.14, 0, 'concreto', PIL);
  caja(8.3, 8.7, 0, 4.25, -0.14, 0, 'concreto', PIL);
  caja(12.5, 12.9, 0, 3.7, ZR - 0.1, ZR, 'concreto', PIL);
  // concrete beam
  caja(XL, XR, 3.7, 4.15, -0.1, 0, 'concreto', 0x918b80);
  caja(0, XL, 3.7, 4.15, ZL - 0.1, ZL, 'concreto', 0x918b80);
  caja(XR, 12.9, 3.7, 4.15, ZR - 0.1, ZR, 'concreto', 0x918b80);

  // graffiti band above the beam
  pano('frente', XL, XR, 4.15, 5.2, -0.012, 'liso', MOR);
  aviso('frente', 3.1, 6.1, 4.22, 5.12, -0.03, 'OTICA', { fondo: MOR, tinta: 0x0d0d10 });
  for (let i = 0; i < 7; i++) {
    const x = 6.35 + i * 0.27;
    cuad([x, 4.25, -0.025], [x + 0.2, 4.3, -0.025], [x + 0.3, 5.08, -0.025], [x + 0.06, 4.98, -0.025], 'liso', i % 2 ? 0x2a1f30 : 0x8d4a5c);
  }
  for (let i = 0; i < 5; i++) {
    const x = 8.35 + i * 0.27;
    cuad([x, 4.3, -0.025], [x + 0.18, 4.25, -0.025], [x + 0.24, 4.95, -0.025], [x + 0.04, 5.08, -0.025], 'liso', i % 2 ? 0xb9c3d2 : 0x7c8fb4);
  }
  caja(XL, XR, 5.2, 5.25, -0.03, ZF, 'concreto', 0x7d776d);

  // ---------- portrait mural on the blind front ----------
  const poli = (pts, capa, color) => {
    const z = ZF - 0.01 * capa;
    const P = pts.map(p => [p[0], p[1], z]);
    for (let i = 1; i < P.length - 1; i += 2) {
      if (i + 2 < P.length) {
        cuad(P[0], P[i], P[i + 1], P[i + 2], 'liso', color);
      } else {
        const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2, z];
        cuad(P[0], P[i], m, P[i + 1], 'liso', color);
      }
    }
  };
  pano('frente', XL, XR, 5.25, HP, ZF - 0.01, 'liso', 0x51459a);
  // background colour patches
  poli([[3.0, 9.0], [4.2, 9.6], [5.0, 10.8], [3.0, 10.8]], 2, 0x5d56ad);
  poli([[3.0, 6.9], [4.6, 7.4], [5.2, 8.6], [3.0, 8.3]], 2, 0x6a4fa0);
  poli([[9.0, 6.0], [9.8, 5.6], [9.8, 9.6], [9.1, 9.0]], 2, 0x4f8fa6);
  poli([[8.9, 9.3], [9.8, 9.8], [9.8, 10.7], [9.0, 10.6]], 2, 0x5c7fb0);
  poli([[4.9, 5.25], [6.6, 5.25], [6.3, 6.3], [5.3, 6.5]], 2, 0x8a7fb8);
  poli([[8.9, 5.25], [9.8, 5.25], [9.8, 6.2], [9.2, 6.6]], 2, 0xa8628e);
  // yellow tag
  poli([[3.3, 5.7], [4.7, 5.6], [4.9, 6.1], [4.3, 6.6], [3.4, 6.4]], 3, 0xe0a92c);
  poli([[3.6, 5.95], [4.4, 5.9], [4.5, 6.1], [3.7, 6.25]], 4, 0x51459a);

  // hair mass
  poli([[7.3, 8.7], [5.9, 9.15], [6.0, 9.9], [6.3, 10.65], [7.4, 10.7], [8.5, 10.35], [9.0, 9.5], [9.15, 8.2], [9.0, 6.6], [8.3, 5.9], [7.6, 6.8]], 3, 0x1e1b26);
  // neck and shoulders
  poli([[6.8, 7.1], [8.3, 7.3], [8.5, 6.2], [9.1, 5.25], [6.0, 5.25], [6.8, 5.9]], 4, 0x6a4840);
  poli([[7.5, 7.0], [8.3, 7.3], [8.5, 6.2], [8.3, 5.25], [7.5, 5.25]], 5, 0x4a3230);
  // face in profile, looking left
  poli([[7.0, 7.9], [6.6, 9.35], [5.95, 9.2], [5.72, 8.75], [5.62, 8.3], [5.36, 7.55], [5.68, 7.35], [5.58, 7.1], [5.72, 6.85], [5.85, 6.55], [6.25, 6.45], [7.1, 6.8], [7.6, 7.6], [7.6, 8.7], [6.6, 9.35]], 6, 0x9b6c5b);
  // light and shadow on the face
  poli([[5.95, 7.6], [6.6, 7.4], [6.9, 7.9], [6.5, 8.2], [6.0, 8.1]], 7, 0xb98876);
  poli([[6.25, 6.45], [7.1, 6.8], [7.6, 7.6], [7.1, 7.4], [6.5, 6.8]], 7, 0x704a42);
  // eyebrow, closed eye, nostril, lips
  poli([[5.72, 8.52], [6.4, 8.72], [6.45, 8.62], [5.74, 8.4]], 8, 0x2a1c1d);
  poli([[5.75, 8.12], [6.3, 8.05], [6.35, 8.13], [5.8, 8.24]], 8, 0x2a1c1d);
  poli([[5.6, 7.45], [5.8, 7.5], [5.8, 7.58], [5.65, 7.55]], 8, 0x4a2d2b);
  poli([[5.6, 7.1], [6.1, 7.08], [5.95, 7.22], [5.7, 7.24]], 8, 0x8a4450);
  poli([[5.68, 6.86], [5.95, 6.88], [6.1, 7.06], [5.62, 7.06]], 8, 0xa85a63);
  // ear and earring
  poli([[7.25, 8.0], [7.5, 8.1], [7.65, 8.6], [7.45, 8.8], [7.2, 8.6]], 8, 0x86594b);
  pano('frente', 7.35, 7.4, 7.55, 8.05, ZF - 0.09, 'liso', 0xd9dce0);
  const aro = (r, ry, capa, color) => {
    const v = [];
    for (let k = 0; k < 10; k++) v.push([7.38 + r * Math.cos(k * Math.PI / 5), 7.2 + ry * Math.sin(k * Math.PI / 5)]);
    poli(v, capa, color);
  };
  aro(0.33, 0.42, 9, 0xe2e4e6);
  aro(0.24, 0.32, 10, 0x3a3140);
  for (let k = -1; k <= 1; k++) {
    pano('frente', 7.17, 7.59, 7.17 + k * 0.16, 7.22 + k * 0.16, ZF - 0.11, 'liso', 0xe2e4e6);
  }
  // braids and head wrap highlights
  for (let i = 0; i < 6; i++) {
    const x = 7.75 + i * 0.2;
    poli([[x, 6.7 + i * 0.05], [x + 0.06, 6.7 + i * 0.05], [x + 0.02, 9.0 - i * 0.1], [x - 0.05, 9.0 - i * 0.1]], 5, i % 2 ? 0x4d5870 : 0x3b3346);
  }
  for (let i = 0; i < 5; i++) {
    const y = 9.25 + i * 0.26;
    poli([[6.25, y], [8.5 - i * 0.12, y - 0.15], [8.5 - i * 0.12, y - 0.07], [6.25, y + 0.08]], 7, i % 2 ? 0x54708a : 0x4a3f58);
  }
  // red and dark lettering at the foot of the mural
  for (let i = 0; i < 9; i++) {
    const x = 5.9 + i * 0.36, h = 0.45 + (i % 3) * 0.14;
    poli([[x, 5.27], [x + 0.27, 5.27], [x + 0.36, 5.27 + h], [x + 0.08, 5.35 + h]], 9, i % 2 ? 0x7c3246 : 0x211b28);
    poli([[x + 0.08, 5.32], [x + 0.12, 5.32], [x + 0.2, 5.22 + h], [x + 0.15, 5.22 + h]], 10, 0xc9b9c9);
  }
}
