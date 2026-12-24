export const medidas = { ancho: 12.8, fondo: 16.4, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa9a294, CON2 = 0xb3ac9d, JUNTA = 0x6f695f, MORADO = 0x54474f, OSCURO = 0x3b373d;
  const GRIS = 0x8b91a0, LOSA = 0x86827a, VID = 0x7f9a99, VOSC = 0x3f4b4b, MARCO = 0x77736a, TEAL = 0x7f9ea6;
  const MAD = [0x6d4a33, 0x7d563a, 0x5c3f2e, 0x87603f];
  const W0 = 0.5, zR = 3.2, xR = 2.7, R = 2.2, zF = 1.0;

  // ---------- main massing ----------
  caja(W0, 12.8, 0, 8.4, zR, 13.2, 'concreto', CON);
  caja(W0, 3.4, 8.4, 9.9, zR, 9.8, 'concreto', CON);
  caja(W0, 3.4, 9.9, 10.4, 4.4, 7.8, 'concreto', CON);
  caja(xR, 3.4, 0, 9.9, zF, zR, 'concreto', CON);

  // ---------- curved corner ----------
  const N = 12, P = [];
  const punto = (i, r) => {
    const a = (i / N) * Math.PI / 2;
    return [xR - r * Math.cos(a), zR - r * Math.sin(a)];
  };
  for (let i = 0; i <= N; i++) P.push(punto(i, R));
  for (let i = 0; i < N; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 9.9, b[1]], [a[0], 9.9, a[1]], 'concreto', CON);
  }
  for (let i = 0; i < N; i += 2) {
    const a = P[i], b = P[i + 1], c = P[i + 2];
    cuad([xR, 9.9, zR], [a[0], 9.9, a[1]], [b[0], 9.9, b[1]], [c[0], 9.9, c[1]], 'concreto', LOSA);
  }
  const juntas = [0.9, 1.6, 2.3, 3.0, 3.7, 4.4, 5.0];
  for (let y = 5.45; y < 9.7; y += 0.42) juntas.push(y);
  const enVano = (y, vs) => vs.some(v => y > v[0] - 0.12 && y < v[1] + 0.12);
  const vCurva = [[3.2, 4.8], [5.9, 7.2], [8.2, 9.5]];
  for (const y of juntas) {
    for (let i = 0; i < N; i++) {
      const a = punto(i, R + 0.014), b = punto(i + 1, R + 0.014);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + 0.03, b[1]], [a[0], y + 0.03, a[1]], 'liso', JUNTA);
    }
    if (!enVano(y, vCurva)) pano('frente', xR, 3.4, y, y + 0.03, zF - 0.014, 'liso', JUNTA);
  }
  for (const v of vCurva) {
    ventana('frente', 2.82, 3.32, v[0], v[1], zF, { vidrio: VOSC, marco: 0x5b564f, grosor: 0.05 });
    caja(2.74, 3.39, v[0] - 0.09, v[0], zF - 0.12, zF, 'concreto', 0x6e6a62);
  }

  // ---------- central volume: dark recess below, projecting box above ----------
  caja(3.4, 8.2, 0, 5.1, 0.9, zR, 'liso', OSCURO);
  caja(3.4, 8.2, 5.1, 8.4, 0, zR, 'concreto', CON2);
  caja(3.4, 8.2, 8.4, 8.9, 0, 0.2, 'concreto', CON2);
  caja(3.4, 3.6, 8.4, 8.9, 0.2, 1.8, 'concreto', CON2);
  ventana('frente', 4.9, 7.0, 6.1, 7.95, 0, { vidrio: VID, marco: MARCO, grosor: 0.06 });
  caja(4.95, 6.95, 6.42, 6.47, -0.05, 0, 'metal', 0xa8a498);
  caja(5.98, 6.03, 6.15, 6.42, -0.05, 0, 'metal', 0xa8a498);
  caja(3.4, 7.1, 5.97, 6.08, -0.14, 0, 'concreto', 0x67625a);
  caja(4.8, 7.06, 7.98, 8.03, -0.07, 0, 'concreto', 0x67625a);
  for (let y = 5.45; y < 8.8; y += 0.42) pano('frente', 7.12, 8.2, y, y + 0.03, -0.014, 'liso', JUNTA);
  pano('frente', 7.08, 7.1, 8.05, 8.85, -0.014, 'liso', JUNTA);
  // terrace handrail
  for (const x of [3.5, 5.1, 6.6, 8.05]) caja(x, x + 0.05, 8.9, 9.14, 0.07, 0.12, 'metal', 0x2e2f33);
  caja(3.4, 8.2, 9.13, 9.2, 0.06, 0.13, 'metal', 0x2e2f33);
  // camera
  caja(3.72, 3.8, 7.92, 8.0, -0.25, 0, 'metal', 0xd8d8d4);
  caja(3.69, 3.83, 7.78, 7.93, -0.34, -0.12, 'metal', 0xd8d8d4);

  // first floor of the recess
  ventana('frente', 4.0, 4.48, 3.35, 4.95, 0.9, { vidrio: VOSC, marco: 0x5f5a57, grosor: 0.05 });
  caja(4.02, 4.46, 3.7, 3.76, 0.84, 0.9, 'metal', 0x77716c);
  ventana('frente', 5.3, 7.5, 3.0, 5.06, 0.9, { vidrio: 0x5d7370, marco: 0x8a8375, grosor: 0.06 });
  // address canopy
  caja(4.1, 7.95, 2.1, 2.9, 0.2, 0.9, 'liso', 0x4b4b54);
  caja(4.04, 8.0, 2.9, 2.98, 0.14, 0.9, 'concreto', 0x9b968b);
  aviso('frente', 4.6, 5.55, 2.58, 2.82, 0.18, 'Carrera 9', { fondo: 0x4b4b54, tinta: 0xf0f0ee });
  aviso('frente', 4.6, 5.55, 2.32, 2.57, 0.18, '113 - 07', { fondo: 0x4b4b54, tinta: 0xf0f0ee });
  aviso('frente', 5.95, 6.25, 2.2, 2.33, 0.18, '113-07', { fondo: 0x4f7a68, tinta: 0xe8efe8 });
  // entrance
  ventana('frente', 4.95, 6.0, 0.05, 2.08, 0.9, { vidrio: 0x2d3435, marco: 0x29272a, grosor: 0.08 });
  aviso('frente', 5.15, 5.8, 1.35, 1.55, 0.82, 'VIAGGIO', { fondo: 0x2d3435, tinta: 0xcfd3d2 });
  ventana('frente', 6.12, 8.05, 0.85, 2.08, 0.9, { vidrio: 0x2d3435, marco: 0x29272a, grosor: 0.07, nx: 2 });
  caja(6.12, 8.05, 0, 0.82, 0.8, 0.9, 'liso', 0x35302f);
  pano('frente', 6.2, 7.97, 0.4, 0.44, 0.79, 'liso', 0x1f1c1c);
  caja(4.7, 6.1, 0, 0.12, 0.3, 0.9, 'concreto', 0x8d897f);
  baranda('izq', 0.1, 0.9, 0, 4.6, { alto: 0.95, color: 0x222225, cada: 0.3 });

  // ---------- right volume ----------
  caja(8.2, 11.6, 2.35, 5.1, 0, zR, 'concreto', CON2);
  caja(8.2, 8.65, 0, 2.35, 0, zR, 'concreto', CON2);
  caja(8.65, 11.6, 0, 2.35, 1.2, zR, 'concreto', 0x7d776d);
  caja(11.6, 12.8, 0, 5.1, 0.7, zR, 'concreto', CON);
  caja(8.2, 8.35, 5.1, 9.1, 0, zR, 'concreto', CON2);
  // garage door
  caja(8.7, 11.2, 0, 2.3, 1.1, 1.2, 'liso', 0x352a29);
  for (let k = 1; k < 5; k++) pano('frente', 8.7, 11.2, k * 0.46, k * 0.46 + 0.035, 1.085, 'liso', 0x1b1616);
  // accessibility sign
  pano('frente', 8.3, 8.55, 1.5, 1.8, -0.015, 'liso', 0x2465ae);
  pano('frente', 8.38, 8.46, 1.57, 1.73, -0.025, 'liso', 0xf2f4f6);
  // first floor window
  ventana('frente', 9.3, 11.1, 3.15, 5.04, 0, { vidrio: 0x6b817e, marco: MARCO, grosor: 0.06 });
  caja(9.35, 11.05, 3.48, 3.53, -0.05, 0, 'metal', 0x9a968b);
  caja(10.18, 10.23, 3.2, 3.48, -0.05, 0, 'metal', 0x9a968b);
  caja(9.24, 11.18, 3.05, 3.14, -0.1, 0, 'concreto', 0x89847a);
  for (const y of [2.85, 3.35, 3.85, 4.35, 4.8]) {
    pano('frente', 8.2, 9.22, y, y + 0.03, -0.014, 'liso', JUNTA);
    pano('frente', 11.2, 11.6, y, y + 0.03, -0.014, 'liso', JUNTA);
  }

  // timber screen box
  const xa = 8.35, xb = 12.7, zb = -0.5;
  caja(xa, xb, 5.1, 9.4, zb, zR, 'liso', 0x33272a);
  ventana('frente', 9.75, 11.5, 6.2, 7.95, zb, { vidrio: VID, marco: 0x6f6a60, grosor: 0.06 });
  caja(9.8, 11.45, 6.5, 6.55, zb - 0.05, zb, 'metal', 0xa8a498);
  caja(10.6, 10.65, 6.25, 6.5, zb - 0.05, zb, 'metal', 0xa8a498);
  caja(9.7, 11.55, 6.1, 6.18, zb - 0.2, zb, 'concreto', 0x8b877d);
  const tramo = (i, y0, y1, dibuja) => {
    let y = y0, j = 0;
    while (y < y1 - 0.02) {
      let f = y + 0.55 + ((i * 7 + j * 5) % 11) * 0.07;
      if (y1 - f < 0.35) f = y1;
      dibuja(y, f - (f < y1 ? 0.04 : 0), 0.06 + ((i * 3 + j * 2) % 4) * 0.035, MAD[(i * 5 + j * 3) % 4]);
      y = f; j++;
    }
  };
  const nL = 34, paso = (xb - xa) / nL;
  for (let i = 0; i < nL; i++) {
    const x0 = xa + i * paso + 0.015, x1 = x0 + paso - 0.035;
    const d = (a, b, s, c) => caja(x0, x1, a, b, zb - s, zb, 'liso', c);
    const bajo = 5.0 + (i % 3) * 0.03, alto = 9.42 + (i % 4) * 0.03;
    if (x1 > 9.68 && x0 < 11.57) { tramo(i, bajo, 6.09, d); tramo(i + 3, 8.02, alto, d); }
    else tramo(i, bajo, alto, d);
  }
  for (let i = 0; i < 4; i++) {
    const z0 = zb + i * 0.125 + 0.01;
    tramo(i + 2, 5.02, 9.45, (a, b, s, c) => caja(xa - s * 0.6, xa, a, b, z0, z0 + 0.09, 'liso', c));
  }
  for (let i = 0; i < 9; i++) {
    const z0 = zb + i * 0.13 + 0.01;
    tramo(i + 5, 5.12, 9.45, (a, b, s, c) => caja(xb, xb + s * 0.5, a, b, z0, z0 + 0.09, 'liso', c));
  }
  // slats under the soffit
  for (let i = 0; i < nL; i += 2) {
    const x0 = xa + i * paso + 0.02;
    caja(x0, x0 + 0.09, 5.04, 5.1, zb, -0.01, 'liso', MAD[i % 4]);
  }

  // glazed roof terrace over the timber box
  const zt = -0.35;
  for (let k = 0; k < 4; k++) {
    const x0 = 8.5 + k * 1.0;
    pano('frente', x0, x0 + 1, 9.4, 11.1, zt, 'vidrio', 0x9fb4b8);
  }
  for (let k = 0; k <= 4; k++) {
    const e = (k === 0 || k === 4) ? 0.06 : 0.025, x = 8.5 + k;
    caja(x - e, x + e, 9.4, 11.1, zt - 0.05, zt + 0.05, k % 4 ? 'metal' : 'liso', k % 4 ? 0x9a9a94 : 0x6a3f2c);
    caja(x - 0.03, x + 0.03, 11.03, 11.1, zt, zR, 'metal', 0x5d463a);
  }
  caja(8.44, 12.56, 11.08, 11.16, zt - 0.05, zt + 0.05, 'liso', 0x6a3f2c);
  pano('izq', zt, zR, 9.4, 11.1, 8.5, 'vidrio', 0x9fb4b8);
  pano('der', zt, zR, 9.4, 11.1, 12.5, 'vidrio', 0x9fb4b8);
  inclinado(8.5, 12.5, 11.12, zt, 11.12, zR, 'vidrio', 0xa9bcc0);

  // ---------- set-back top floor ----------
  caja(3.4, 8.3, 8.4, 11.0, 1.8, 9.5, 'liso', GRIS);
  caja(3.35, 8.35, 11.0, 11.8, 1.74, 9.55, 'liso', MORADO);
  techo(3.5, 8.2, 1.9, 9.4, 11.8, 'concreto', LOSA);
  caja(7.9, 8.5, 8.4, 11.3, 1.5, zR, 'liso', TEAL);
  ventana('frente', 4.15, 7.8, 8.95, 10.4, 1.8, { vidrio: 0x8fa9ad, marco: 0x5c5a57, grosor: 0.07, nx: 3 });
  caja(8.3, 12.7, 8.4, 11.2, zR, 9.5, 'concreto', CON);
  ventana('frente', 9.2, 12.0, 9.45, 10.9, zR, { vidrio: VOSC, marco: 0x5c5a57, nx: 3 });
  caja(9.8, 11.2, 11.2, 11.7, 5.5, 7.2, 'concreto', 0x8f8a80);

  // ---------- left (side street) facade ----------
  caja(0.28, W0, 0, 9.9, zR + 0.02, 4.4, 'liso', MORADO);
  caja(0.14, W0, 1.9, 7.9, 9.8, 13.0, 'liso', MORADO);
  const vLado = [[2.75, 4.45], [5.55, 7.2]];
  for (const v of vLado) {
    ventana('izq', 11.1, 12.5, v[0], v[1], 0.14, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2 });
    caja(0.04, 0.14, v[0] - 0.1, v[0], 11.02, 12.58, 'concreto', 0xa39d90);
    baranda('izq', 11.15, 12.45, v[0], 0.07, { alto: 0.35, color: 0xb0aca0, cada: 0.35 });
    ventana('izq', 7.8, 9.72, v[0], v[1], W0, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2 });
    caja(0.36, W0, v[0] - 0.1, v[0], 7.72, 9.78, 'concreto', 0xa39d90);
    baranda('izq', 7.85, 9.68, v[0], 0.42, { alto: 0.35, color: 0xb0aca0, cada: 0.35 });
  }
  ventana('izq', 8.1, 12.5, 1.05, 1.7, W0, { vidrio: 0x4c6a55, marco: 0x8d897c, grosor: 0.06, nx: 8 });
  for (let k = 0; k < 24; k++) {
    const z = 8.2 + k * 0.183;
    caja(0.42, W0, 1.06, 1.69, z, z + 0.025, 'metal', 0xb9bcae);
  }
  for (const y of juntas) {
    pano('izq', 4.4, 7.68, y, y + 0.03, W0 - 0.014, 'liso', JUNTA);
    if (!enVano(y, vLado) && !enVano(y, [[1.05, 1.7]])) pano('izq', 7.68, 9.8, y, y + 0.03, W0 - 0.014, 'liso', JUNTA);
  }
  // rear terrace
  caja(1.7, 6.5, 8.4, 9.3, 9.8, 12.6, 'liso', 0x625a62);
  baranda('izq', 9.8, 13.1, 8.4, 0.6, { alto: 0.6, color: 0x33343a, cada: 0.8 });
  baranda('fondo', 0.6, 12.7, 8.4, 13.1, { alto: 0.6, color: 0x33343a, cada: 0.8 });

  // ---------- rear purple annex ----------
  caja(2.0, 7.0, 0, 2.4, 13.2, 16.1, 'concreto', CON);
  caja(0.7, 7.0, 2.4, 5.8, 13.2, 16.3, 'liso', MORADO);
  caja(0.45, 2.0, 2.32, 2.42, 13.2, 16.3, 'liso', 0xd6d4cc);
  caja(0.7, 0.95, 0, 2.35, 16.05, 16.3, 'concreto', CON);
  baranda('izq', 13.2, 16.05, 0, 0.85, { alto: 2.1, color: 0x2c2a2b, cada: 0.16 });
  ventana('izq', 13.5, 15.5, 2.8, 4.35, 0.7, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3 });
  caja(0.58, 0.7, 2.7, 2.8, 13.42, 15.58, 'concreto', 0xa39d90);
  baranda('izq', 13.55, 15.45, 2.8, 0.63, { alto: 0.35, color: 0xb0aca0, cada: 0.35 });

  // ---------- back ----------
  rejilla(7.4, 12.5, 0.4, 8.2, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.65, y1 - 0.4, 13.2, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  ventana('fondo', 1.6, 3.4, 3.2, 4.8, 16.3, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 4.4, 6.2, 3.2, 4.8, 16.3, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 1.4, 3.0, 6.2, 7.6, 13.2, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 4.4, 6.2, 6.2, 7.6, 13.2, { vidrio: VID, marco: MARCO, nx: 2 });
}
