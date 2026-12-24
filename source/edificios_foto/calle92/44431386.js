export const medidas = { ancho: 12.0, fondo: 30.9, alto: 41.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, SOFITO = 0xc3c4c7, PIEDRA = 0xb8b2aa, JUNTA = 0x8d8882;
  const NEGRO = 0x1d2023, MADERA = 0x7b5a48, PISO = 0x8f8f8c;
  const VID = 0x4d5b60, CORTINA = 0x94a2a3, VIDC = 0x6f8890, BAR = 0xa9bcc0;
  const F = k => 4.4 + 3.1 * (k - 1); // floor level of balcony storey k (1..11), 12 = roof
  const Z = 1.5, ZB = 30.7, ZU = 28;
  const XM = 10.3, XU = 8.1, XR = 11.9, XL = 0.1;
  const ROOF = F(12);

  // ---------- massing ----------
  caja(XL, XM, 0, F(8), Z, ZB, 'liso', PIEDRA);
  caja(XL, XU, F(8), ROOF, Z, ZU, 'liso', PIEDRA);
  caja(XM, XR, 0, F(6), 1.0, ZB, 'liso', BLANCO);

  // white side skins on the stepped upper storeys
  pano('der', Z, ZB, F(6), F(8), XM + 0.015, 'liso', BLANCO);
  pano('der', Z, ZU, F(8), ROOF, XU + 0.015, 'liso', BLANCO);
  // white rear skins
  pano('fondo', XL, XM, 0, F(8), ZB + 0.015, 'liso', BLANCO);
  pano('fondo', XL, XU, F(8), ROOF, ZU + 0.015, 'liso', BLANCO);

  // ---------- stone cladding joints ----------
  const paso = 0.775;
  for (let i = 1; i * paso < ROOF - 0.2; i++) {
    const y = i * paso;
    pano('izq', Z, 6.4, y - 0.012, y + 0.012, XL - 0.012, 'liso', JUNTA);
    const zz = i % 2 ? 3.1 : 4.7;
    pano('izq', zz - 0.012, zz + 0.012, y - paso, y, XL - 0.012, 'liso', JUNTA);
    if (y > 4.4) {
      pano('frente', XL, 1.38, y - 0.012, y + 0.012, Z - 0.012, 'liso', JUNTA);
      const der = y < F(8);
      pano('frente', der ? 9.22 : 7.02, der ? XM : XU, y - 0.012, y + 0.012, Z - 0.012, 'liso', JUNTA);
    }
  }
  // blank stone portion of the right side, next to the front corner
  pano('der', 1.5, 6.2, 0, F(6), XR + 0.012, 'liso', PIEDRA);
  for (let i = 1; i * paso < F(6); i++) {
    const y = i * paso;
    pano('der', 1.5, 6.2, y - 0.012, y + 0.012, XR + 0.024, 'liso', JUNTA);
  }
  for (const z of [3.05, 4.6]) pano('der', z - 0.012, z + 0.012, 0, F(6), XR + 0.024, 'liso', JUNTA);

  // ---------- ground floor ----------
  caja(0.5, XM, 0, 3.35, 1.0, Z, 'liso', NEGRO);
  pano('frente', XM, 11.8, 0, 3.35, 0.985, 'liso', NEGRO);
  const pb = [[0.7, 2.5], [2.5, 5.0], [5.0, 7.3], [7.3, 9.4]];
  for (const [a, b] of pb)
    ventana('frente', a, b, 0.2, 3.1, 0.98, {vidrio: 0x3b464a, marco: NEGRO, grosor: 0.05, saliente: 0.04});
  ventana('frente', 9.62, 10.7, 0.2, 3.2, 0.98, {vidrio: CORTINA, marco: NEGRO, grosor: 0.06, saliente: 0.04});
  ventana('frente', 10.86, 11.76, 0.2, 3.2, 0.98, {vidrio: CORTINA, marco: NEGRO, grosor: 0.06, saliente: 0.04});
  ventana('izq', 1.7, 4.2, 0.2, 3.1, XL, {vidrio: 0x3b464a, marco: NEGRO, nx: 2});
  // thin double canopy above the ground floor
  caja(XL, XR, 3.35, 3.6, 0.92, Z, 'liso', BLANCO);
  caja(1.0, 10.5, 3.4, 3.62, 0.12, Z, 'liso', BLANCO);

  // side entrance on the left
  caja(0.02, 0.2, 0, 2.9, 7.6, 7.85, 'liso', BLANCO);
  caja(0.02, 0.2, 0, 2.9, 10.15, 10.4, 'liso', BLANCO);
  caja(0.02, 0.2, 2.9, 3.2, 7.6, 10.4, 'liso', BLANCO);
  ventana('izq', 7.9, 10.1, 0.05, 2.85, XL, {vidrio: VID, marco: NEGRO, nx: 2, saliente: 0.04});
  for (let i = 0; i < 4; i++)
    ventana('izq', 12.5 + i * 4, 15 + i * 4, 1.0, 3.0, XL, {vidrio: VID, marco: NEGRO, nx: 2});
  for (let i = 0; i < 5; i++)
    ventana('der', 8 + i * 4.3, 10.6 + i * 4.3, 1.2, 3.1, XR, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- balcony slabs ----------
  for (let k = 1; k <= 12; k++) {
    const x1 = k >= 9 ? 8.2 : 10.5, y = F(k);
    caja(1.0, x1, y - 0.68, y, 0, Z, 'liso', BLANCO);
    caja(1.15, x1 - 0.15, y - 0.8, y - 0.68, 0.25, Z, 'liso', SOFITO);
  }

  // ---------- front glazing, slats and railings ----------
  const panos = [[1.4, 3.75, VIDC], [3.75, 4.65, CORTINA], [4.65, 6.4, VID], [6.4, 7.15, VID], [7.15, 8.15, VID], [8.15, 9.2, VID]];
  for (let k = 1; k <= 11; k++) {
    const y = F(k), yt = F(k + 1) - 0.8;
    const s = k >= 8 ? 5.6 / 7.8 : 1;
    panos.forEach(([a, b, c], i) => {
      ventana('frente', 1.4 + (a - 1.4) * s, 1.4 + (b - 1.4) * s, y + 0.02, yt, Z,
        {vidrio: c, marco: NEGRO, grosor: i === 2 || i === 4 ? 0.11 : 0.07, saliente: 0.06});
    });
    // timber slats alternate from left to right on each storey
    const izq = k % 2 === 1;
    const xs = k >= 8 ? 8.2 : 10.5;     // right end of the slats
    const xb = k >= 9 ? 8.2 : 10.5;     // right end of this balcony
    const s0 = izq ? 1.06 : xs - 0.92;
    for (let i = 0; i < 6; i++)
      caja(s0 + i * 0.16, s0 + i * 0.16 + 0.06, y, yt + 0.12, 0.26, 0.46, 'liso', MADERA);
    const xl = izq ? 1.06 : xs - 0.12;
    for (let i = 0; i < 4; i++)
      caja(xl, xl + 0.06, y, yt + 0.12, 0.6 + i * 0.22, 0.68 + i * 0.22, 'liso', MADERA);
    // glass balustrade
    const op = {alto: 1.0, color: NEGRO, vidrio: BAR};
    const r0 = izq ? 2.0 : 1.08;
    const r1 = izq || k === 8 ? xb - 0.08 : xs - 1.0;
    baranda('frente', r0, r1, y, 0.1, op);
    if (izq || k === 8) baranda('der', 0.1, k === 8 ? 1.45 : 0.98, y, xb - 0.08, op);
    if (!izq) baranda('izq', 0.1, 1.45, y, 1.08, op);
    // balustrade posts
    const xm = (r0 + r1) / 2;
    caja(xm - 0.02, xm + 0.02, y, y + 0.98, 0.12, 0.16, 'metal', NEGRO);
  }

  // ---------- glazed volume on the right of the facade ----------
  for (let k = 1; k <= 5; k++) {
    const y = F(k);
    ventana('frente', 10.36, 11.78, y - 0.1, y + 2.4, 1.0,
      {vidrio: k % 2 ? VID : 0x7f9aa6, marco: NEGRO, grosor: 0.13, saliente: 0.08});
    caja(11.3, 11.36, y, y + 2.3, 0.94, 1.0, 'metal', NEGRO);
  }

  // ---------- right side windows, irregular alternating rhythm ----------
  const patron = [
    [[6.8, 15.2, 6], [16.6, 18.8, 2], [20.4, 28.6, 5]],
    [[8.6, 11.2, 2], [12.4, 20.4, 6], [21.8, 24.0, 2], [25.0, 29.5, 3]],
    [[6.6, 7.8, 1], [9.2, 17.0, 6], [18.2, 20.6, 2], [21.8, 29.4, 5]]
  ];
  for (let k = 1; k <= 11; k++) {
    const y = F(k);
    const p = k <= 5 ? XR : k <= 7 ? XM + 0.02 : XU + 0.02;
    const fin = (k <= 7 ? ZB : ZU) - 0.6;
    for (const [a, b, n] of patron[(k - 1) % 3]) {
      const bb = Math.min(b, fin);
      if (bb - a < 1) continue;
      ventana('der', a, bb, y + 0.05, y + 2.3, p,
        {vidrio: n === 2 ? VIDC : VID, marco: NEGRO, grosor: 0.09, nx: n});
    }
    // taller glazing towards the front on the set-back storeys
    if (k >= 6) ventana('der', 2.2, 5.8, y + 0.05, y + 2.4, p, {vidrio: VIDC, marco: NEGRO, nx: 3});
  }

  // ---------- left side: long ribbon windows ----------
  for (let k = 1; k <= 11; k++) {
    const y = F(k), fin = k <= 7 ? 29.2 : 26.8;
    const ini = k % 2 ? 6.8 : 8.4;
    const corte = k % 2 ? 17.6 : 19.2;
    ventana('izq', ini, corte, y + 0.1, y + 2.25, XL, {vidrio: VIDC, marco: NEGRO, nx: 7});
    ventana('izq', corte + 0.7, fin, y + 0.1, y + 2.25, XL, {vidrio: VID, marco: NEGRO, nx: 5});
  }

  // ---------- back ----------
  for (let k = 1; k <= 11; k++) {
    const y = F(k), p = (k <= 7 ? ZB : ZU) + 0.02;
    const xs = k <= 7 ? [[0.9, 4.3, 3], [5.4, 9.4, 4]] : [[0.9, 3.8, 3], [4.7, 7.4, 3]];
    for (const [a, b, n] of xs)
      ventana('fondo', a, b, y + 0.1, y + 2.3, p, {vidrio: VID, marco: NEGRO, nx: n});
    if (k <= 5) ventana('fondo', 10.4, 11.4, y + 0.6, y + 2.3, ZB, {vidrio: VIDC, marco: NEGRO});
  }
  ventana('fondo', 1.2, 4.2, 0.1, 2.8, ZB + 0.02, {vidrio: VID, marco: NEGRO, nx: 3});
  pano('fondo', 5.6, 10.2, 0, 2.8, ZB + 0.03, 'metal', 0x4a4d50);

  // ---------- terraces on the setbacks ----------
  const rt = {alto: 1.0, color: NEGRO, vidrio: BAR};
  techo(XM, XR, 1.0, ZB, F(6) + 0.015, 'concreto', PISO);
  baranda('frente', XM + 0.05, 11.82, F(6), 1.08, rt);
  baranda('der', 1.08, ZB - 0.08, F(6), 11.82, rt);
  baranda('fondo', XM + 0.05, 11.82, F(6), ZB - 0.08, rt);
  techo(XU, XM, Z, ZB, F(8) + 0.015, 'concreto', PISO);
  techo(XL, XU, ZU, ZB, F(8) + 0.015, 'concreto', PISO);
  baranda('der', Z, ZB - 0.08, F(8), XM - 0.08, rt);
  baranda('fondo', XL + 0.08, XM - 0.08, F(8), ZB - 0.08, rt);
  baranda('izq', ZU, ZB - 0.08, F(8), XL + 0.08, rt);

  // ---------- roof ----------
  techo(XL, XU, Z, ZU, ROOF + 0.015, 'concreto', PISO);
  caja(XL, XL + 0.2, ROOF, ROOF + 0.45, Z, ZU, 'liso', PIEDRA);
  caja(XU - 0.2, XU, ROOF, ROOF + 0.45, Z, ZU, 'liso', BLANCO);
  caja(XL + 0.2, XU - 0.2, ROOF, ROOF + 0.45, ZU - 0.2, ZU, 'liso', BLANCO);
  baranda('frente', 1.6, 8.1, ROOF, 0.12, rt);
  baranda('der', 0.12, Z, ROOF, 8.1, rt);
  baranda('izq', 0.12, Z, ROOF, 1.6, rt);
  // lift and stair core
  caja(2.4, 6.2, ROOF, 40.9, 13, 19.5, 'liso', BLANCO);
  caja(2.3, 6.3, 40.9, 41.05, 12.9, 19.6, 'concreto', 0xa5a5a3);
  pano('frente', 3.0, 3.9, ROOF + 0.02, ROOF + 2.1, 12.98, 'metal', 0x4a4d50);
  caja(2.8, 4.4, ROOF, ROOF + 1.0, 22, 23.6, 'metal', 0x9da1a3);
  caja(5.0, 6.6, ROOF, ROOF + 1.0, 22, 23.6, 'metal', 0x9da1a3);
}
