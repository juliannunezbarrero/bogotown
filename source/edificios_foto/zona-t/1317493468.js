export const medidas = { ancho: 10, fondo: 10.4, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 0x25272b, N2 = 0x1b1d20, MARCO = 0x303338, GRIS = 0x74777a;
  const ESM = 0xa3b0af, CLARO = 0x46525a, ALU = 0xaeb3b5, BL = 0xe6e6e2;
  const R = 0.6; // depth of the recessed bays

  // ---------- Main volumes ----------
  caja(0, 4.85, 0, 2.7, R, 10.4, 'liso', N);
  caja(6.0, 10, 0, 2.7, R, 10.4, 'liso', N);
  caja(4.85, 6.0, 0, 2.7, 1.7, 10.4, 'liso', BL);
  caja(0, 10, 2.7, 8.3, R, 10.4, 'liso', N);

  // Roof and parapets
  techo(0.2, 9.8, R, 10.2, 8.31, 'concreto', 0x85847f);
  caja(0, 0.2, 8.3, 8.6, R, 10.4, 'liso', N);
  caja(9.8, 10, 8.3, 8.6, R, 10.4, 'liso', N);
  caja(0.2, 9.8, 8.3, 8.6, 10.2, 10.4, 'liso', N);
  caja(6.8, 8.6, 8.3, 8.65, 6.6, 8.4, 'concreto', 0x8d8c87);

  // ---------- Black portico frame ----------
  caja(0, 0.38, 0, 7.75, 0, R, 'liso', N);
  caja(2.8, 3.18, 0, 7.75, 0, R, 'liso', N);
  caja(5.95, 6.35, 0, 7.75, 0, R, 'liso', N);
  caja(9.6, 10, 0, 7.75, 0, R, 'liso', N);
  caja(0, 10, 7.75, 8.66, 0, R, 'liso', N);
  caja(0, 10, 8.66, 8.7, 0, R + 0.05, 'metal', 0x3b3e43);
  const vanos = [[0.38, 2.8], [3.18, 5.95], [6.35, 9.6]];
  for (const v of vanos) {
    caja(v[0], v[1], 5.25, 5.78, 0, R, 'liso', N);
    caja(v[0], v[1], 2.6, 3.15, 0, R, 'liso', N);
  }

  // ---------- Recessed side bays ----------
  ventana('frente', 0.42, 2.45, 5.82, 7.6, R, {vidrio: ESM, marco: MARCO, grosor: 0.05});
  ventana('frente', 2.45, 2.78, 5.82, 7.6, R, {vidrio: ESM, marco: MARCO, grosor: 0.05});
  ventana('frente', 0.42, 2.45, 3.2, 5.2, R, {vidrio: ESM, marco: MARCO, grosor: 0.05});
  ventana('frente', 2.45, 2.78, 3.2, 5.2, R, {vidrio: ESM, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.4, 9.55, 5.82, 7.6, R, {vidrio: ESM, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.4, 9.55, 3.2, 5.2, R - 0.3, {vidrio: CLARO, marco: ALU, grosor: 0.05});
  caja(6.35, 9.6, 3.15, 5.25, R - 0.3, R, 'liso', N2);
  pano('frente', 6.45, 9.5, 4.72, 4.76, R - 0.38, 'metal', ALU);
  caja(6.45, 9.5, 4.7, 4.76, R - 0.38, R - 0.3, 'metal', ALU);

  // ---------- Central glazed bays, with splayed side sashes ----------
  const zf = -0.18, zl = 0.2, xa = 3.18, xb = 3.5, xc = 5.63, xd = 5.95;
  for (const h of [[3.15, 5.25], [5.78, 7.75]]) {
    const y0 = h[0], y1 = h[1];
    caja(xb, xc, y0, y1, zf, R, 'liso', MARCO);
    ventana('frente', xb, xc, y0, y1, zf, {vidrio: 0xb0bbb9, marco: ALU, grosor: 0.05, saliente: 0.04});
    for (const s of [[xa, xb], [xd, xc]]) {
      const o = s[0], i = s[1];
      cuad([o, y0, zl], [i, y0, zf], [i, y1, zf], [o, y1, zl], 'vidrio', 0x7e8d90);
      cuad([o, y0, zl], [i, y0, zf], [i, y0, R], [o, y0, R], 'liso', N);
      cuad([o, y1, zl], [i, y1, zf], [i, y1, R], [o, y1, R], 'liso', N);
      // sash frame, following the oblique plane
      const q = (t, y) => [o + (i - o) * t, y, zl + (zf - zl) * t - 0.015];
      const marco = (t0, t1, a, b) => cuad(q(t0, a), q(t1, a), q(t1, b), q(t0, b), 'metal', ALU);
      marco(0.05, 0.2, y0 + 0.1, y1 - 0.1);
      marco(0.8, 0.95, y0 + 0.1, y1 - 0.1);
      marco(0.2, 0.8, y0 + 0.1, y0 + 0.16);
      marco(0.2, 0.8, y1 - 0.16, y1 - 0.1);
    }
  }

  // ---------- TANNING CLUB sign and spiral logo ----------
  aviso('frente', 3.95, 5.9, 5.49, 5.76, -0.02, 'TANNING CLUB', {fondo: N, tinta: 0xf2f2f2});
  aviso('frente', 4.2, 5.7, 5.31, 5.47, -0.02, 'CENTRO DE BRONCEO', {fondo: N, tinta: 0xe2e2e2});
  const pt = (k, d) => {
    const a = k * 0.55, r = 0.035 + k * 0.0088 + d;
    return [3.67 + Math.cos(a) * r * 1.15, 5.52 + Math.sin(a) * r, -0.02];
  };
  for (let k = 0; k < 20; k++) {
    cuad(pt(k, 0), pt(k + 1, 0), pt(k + 1, 0.032), pt(k, 0.032), 'liso', 0xf0f0f0);
  }

  // ---------- Ground floor: left shop ----------
  caja(0.38, 2.8, 0, 0.22, 0.3, R, 'concreto', 0x9b968b);
  pano('frente', 0.38, 0.75, 0.22, 2.6, R - 0.02, 'liso', GRIS);
  for (let i = 0; i < 4; i++) {
    caja(0.41 + i * 0.09, 0.45 + i * 0.09, 0.22, 2.6, R - 0.06, R, 'metal', 0x999c9e);
  }
  ventana('frente', 0.77, 2.4, 0.22, 2.55, R, {vidrio: 0x323b40, marco: N2, grosor: 0.05, nx: 2});
  ventana('frente', 2.4, 2.78, 0.22, 2.55, R, {vidrio: 0x3b454a, marco: ALU, grosor: 0.05});

  // Tailor's sign
  caja(0.75, 2.2, 2.68, 3.72, -0.08, 0.02, 'liso', 0x17130f);
  caja(0.75, 2.2, 3.15, 3.72, 0.02, R, 'liso', 0x17130f);
  aviso('frente', 0.8, 2.15, 3.12, 3.32, -0.09, 'ALIRIO SÁENZ SUIT DESIGNER', {fondo: 0x17130f, tinta: 0xd2b78c});
  aviso('frente', 0.95, 2.0, 2.94, 3.09, -0.09, 'Confección - Alta Costura', {fondo: 0x17130f, tinta: 0xe5dccb});
  aviso('frente', 0.85, 2.1, 2.76, 2.91, -0.09, 'Refacciones - Arreglos en general', {fondo: 0x17130f, tinta: 0xe5dccb});
  // small sewing-machine emblem
  const oro = 0xc9a978;
  pano('frente', 1.27, 1.68, 3.38, 3.41, -0.09, 'liso', oro);
  pano('frente', 1.57, 1.63, 3.41, 3.59, -0.09, 'liso', oro);
  pano('frente', 1.33, 1.63, 3.55, 3.61, -0.09, 'liso', oro);
  pano('frente', 1.33, 1.37, 3.44, 3.55, -0.09, 'liso', oro);

  // Vertical banner ARREGLOS DE ROPA
  caja(0.01, 0.62, 1.25, 3.95, -0.1, 0.02, 'liso', 0xe4e5e3);
  const letras = (t, x0, x1, top, paso) => {
    for (let i = 0; i < t.length; i++) {
      if (t[i] === ' ') continue;
      aviso('frente', x0, x1, top - (i + 1) * paso + 0.02, top - i * paso, -0.11, t[i], {fondo: 0xe4e5e3, tinta: 0x20242a});
    }
  };
  letras('ARREGLOS', 0.04, 0.32, 3.8, 0.3);
  letras('DE ROPA', 0.34, 0.6, 3.65, 0.27);
  pano('frente', 0.44, 0.49, 1.48, 1.68, -0.11, 'liso', 0x20242a);
  cuad([0.38, 1.5, -0.11], [0.465, 1.36, -0.11], [0.55, 1.5, -0.11], [0.465, 1.5, -0.11], 'liso', 0x20242a);

  // ---------- Ground floor: roller shutter ----------
  caja(3.18, 4.72, 0, 2.6, 0.3, R, 'metal', 0x4b4f52);
  for (let i = 0; i < 21; i++) {
    const y = 0.06 + i * 0.12;
    caja(3.25, 4.66, y, y + 0.075, 0.25, 0.3, 'metal', 0xc3c6c7);
  }
  caja(4.72, 4.85, 0, 2.6, 0.1, R, 'liso', N);

  // ---------- Entrance ----------
  caja(4.85, 6.0, 0, 0.08, 0.05, 1.7, 'liso', 0xd5d4cf);
  pano('der', 0.6, 1.7, 0.08, 2.6, 4.86, 'liso', BL);
  pano('izq', 0.6, 1.7, 0.08, 2.6, 5.99, 'liso', BL);
  ventana('frente', 4.9, 5.5, 0.08, 2.5, 1.7, {vidrio: 0x5d696d, marco: ALU, grosor: 0.05});
  ventana('frente', 5.5, 5.95, 0.08, 2.5, 1.7, {vidrio: 0x5d696d, marco: ALU, grosor: 0.05});
  caja(5.42, 5.46, 0.9, 1.4, 1.6, 1.7, 'metal', 0xd0d2d3);
  aviso('frente', 4.25, 4.85, 2.74, 2.98, -0.02, '79', {fondo: N, tinta: 0xd8d8d8});
  // yellow plate on the column
  aviso('frente', 2.9, 3.1, 2.1, 2.32, -0.02, '●', {fondo: 0xd9c23c, tinta: 0x3a3a20});

  // ---------- Ground floor: right shop ----------
  caja(6.35, 9.6, 0, 0.2, 0.2, R, 'concreto', 0x9b968b);
  ventana('frente', 6.4, 8.85, 0.2, 2.55, R - 0.2, {vidrio: 0x353e43, marco: N2, grosor: 0.05, nx: 2});
  caja(6.35, 9.6, 0.2, 2.6, R - 0.2, R, 'liso', N2);
  ventana('frente', 8.87, 9.57, 0.2, 2.55, R - 0.2, {vidrio: 0x49555b, marco: ALU, grosor: 0.06});
  caja(8.95, 8.99, 1.0, 1.5, R - 0.3, R - 0.2, 'metal', 0xd0d2d3);
  aviso('frente', 6.45, 9.55, 2.7, 3.02, -0.02, 'CAMILO DIAZ & LOBO', {fondo: N2, tinta: 0xeeeeee});
  aviso('frente', 7.35, 8.8, 1.3, 1.5, R - 0.27, 'DEL 20% AL 50% OFF', {fondo: 0x353e43, tinta: 0xf0f0f0});

  // ---------- Party walls and back ----------
  pano('izq', R, 10.4, 0, 8.3, -0.0, 'concreto', 0x55585a);
  pano('der', R, 10.4, 0, 8.3, 10, 'concreto', 0x55585a);
  pano('fondo', 0, 10, 0, 8.3, 10.4, 'concreto', 0x77787a);
  for (const y of [3.7, 6.3]) {
    rejilla(0.7, 9.3, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 10.4, {vidrio: 0x65747a, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 1.2, 3.6, 1.0, 2.2, 10.4, {vidrio: 0x65747a, marco: MARCO, nx: 2});
  caja(6.8, 7.8, 0, 2.15, 10.36, 10.4, 'metal', 0x45494c);
}
