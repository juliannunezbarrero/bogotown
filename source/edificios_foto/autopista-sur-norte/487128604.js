export const medidas = { ancho: 53.7, fondo: 65.7, alto: 38.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6beb0, JUNTA = 0x9d968a, GRIS = 0x66655f, OSC = 0x25262a, GRAN = 0x2f2f32;
  const VID = 0x40566f, VID2 = 0x62788c, BLANCO = 0xdfe2e4, MADERA = 0x43362c, TECHO = 0x8b8a86;
  const X0 = 6.95, XR = 53.4, F = 1.6, ZB = 65.6, R = 1.4;
  const T0 = 9.45, T1 = 21.7, P1 = 25.4, E0 = 49.6, S1 = 14.5, S2 = 62;
  const XI = X0 + R, ZI = F + R, ZF = 24.4, XN = 20.7, ZN = 32.4, XW = 28.1;
  const H0 = 5.4, HB = 10.8, HL = 14.6, HS = 35.4, HT = 36.4, HP = 37.2;
  const L = n => 10 + 3.7 * (n - 3);

  // --- helpers: d = distance outwards from the wall plane ---
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const pt = (c, a, y, p, d) => (c === 'frente' || c === 'fondo') ? [a, y, fuera(c, p, d)] : [fuera(c, p, d), y, a];
  function bx(c, a0, a1, y0, y1, p, d0, d1, mat, col){
    const u = fuera(c, p, d0), v = fuera(c, p, d1), m = Math.min(u, v), n = Math.max(u, v);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  }
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  function juntas(c, a0, a1, y0, y1, p){
    const q = fuera(c, p, 0.015);
    const ny = Math.max(1, Math.round((y1 - y0) / 0.62));
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      pano(c, a0, a1, y - 0.015, y + 0.015, q, 'liso', JUNTA);
    }
    const nx = Math.max(1, Math.round((a1 - a0) / 1.25));
    for (let i = 1; i < nx; i++){
      const a = a0 + (a1 - a0) * i / nx;
      pano(c, a - 0.015, a + 0.015, y0, y1, q, 'liso', JUNTA);
    }
  }
  const PAT = [2.5, 2.8, 3.3, 0.95, 0.95, 3.0, 2.2];
  function cinta(c, a0, a1, y0, y1, p, s, abre){
    pano(c, a0, a1, y0, y1, fuera(c, p, 0.03), 'vidrio', VID);
    bx(c, a0, a1, y1, y1 + 0.32, p, -0.05, 0.08, 'metal', OSC);
    bx(c, a0, a1, y0 - 0.07, y0, p, -0.05, 0.08, 'metal', BLANCO);
    let a = a0, k = s;
    while (a < a1 - 0.3){
      let w = PAT[k % PAT.length];
      if (a + w > a1 - 0.8) w = a1 - a;
      const b = a + w;
      if (k % 3 === 1) pano(c, a, b, y0, y1, fuera(c, p, 0.04), 'vidrio', VID2);
      if (b < a1 - 0.1) bx(c, b - 0.045, b + 0.045, y0, y1, p, -0.02, 0.08, 'metal', BLANCO);
      if (w > 1.5){
        const m = a + w * 0.55;
        pano(c, m - 0.03, m + 0.03, y0, y1, fuera(c, p, 0.05), 'metal', OSC);
        if (abre && k % 4 === 2)
          cuad(pt(c, m, y1, p, 0.06), pt(c, m + 0.8, y1, p, 0.06),
               pt(c, m + 0.8, y0 + 0.05, p, 0.36), pt(c, m, y0 + 0.05, p, 0.36), 'vidrio', VID2);
      }
      a = b; k++;
    }
  }
  function cintaSimple(c, a0, a1, y0, y1, p){
    pano(c, a0, a1, y0, y1, fuera(c, p, 0.03), 'vidrio', VID);
    pano(c, a0, a1, y1, y1 + 0.32, fuera(c, p, 0.03), 'metal', OSC);
    bx(c, a0, a1, y0 - 0.07, y0, p, -0.05, 0.08, 'metal', BLANCO);
    const n = Math.max(1, Math.round((a1 - a0) / 2.6));
    for (let i = 1; i < n; i++){
      const a = a0 + (a1 - a0) * i / n;
      pano(c, a - 0.045, a + 0.045, y0, y1, fuera(c, p, 0.05), 'metal', BLANCO);
    }
  }
  function logo(c, a, y, s, p){
    const hojas = [
      { wi: 0.18, wo: 0.46, ti: 0.4, to: 0.42, top: 0.98, col: 0x7fb04a },
      { wi: 0.52, wo: 0.76, ti: 0.46, to: 0.5, top: 0.62, col: 0x4f8f45 }
    ];
    for (const sg of [-1, 1]) for (const h of hojas){
      const n = 7;
      const q = (t, w, e) => pt(c, a + sg * s * (w * Math.sin(Math.PI * t) + e * t), y + s * (-1 + (h.top + 1) * t), p, 0.08);
      for (let i = 0; i < n; i++){
        const t = i / n, u = (i + 1) / n;
        cuad(q(t, h.wi, h.ti), q(t, h.wo, h.to), q(u, h.wo, h.to), q(u, h.wi, h.ti), 'liso', h.col);
      }
    }
    const B = 0x2f3f8f, r = 0.32, yc = 0.36;
    const o = g => pt(c, a + s * r * Math.cos(g), y + s * (yc + r * Math.sin(g)), p, 0.09);
    for (let i = 0; i < 4; i++){
      const g = i * Math.PI / 2;
      cuad(pt(c, a, y + s * yc, p, 0.09), o(g), o(g + Math.PI / 4), o(g + Math.PI / 2), 'liso', B);
    }
    cuad(pt(c, a - s * r, y + s * yc, p, 0.09), pt(c, a - s * 0.03, y - s * 0.5, p, 0.09),
         pt(c, a + s * 0.03, y - s * 0.5, p, 0.09), pt(c, a + s * r, y + s * yc, p, 0.09), 'liso', B);
  }

  // --- upper massing ---
  caja(X0, T0, H0, HT, F, S1, 'liso', BEIGE);          // corner block
  caja(T0, T1, H0, HT, 9, S1, 'liso', GRIS);           // behind terraces
  caja(T1, P1, H0, HT, F, S1, 'liso', BEIGE);          // front pier
  caja(P1, E0, H0, HT, ZI, ZF, 'liso', GRIS);          // front bar, recessed
  caja(E0, XR, H0, HT, F, ZF, 'liso', BEIGE);          // right end frame
  caja(XI, P1, H0, HT, S1, ZF, 'liso', GRIS);
  caja(XI, XN, H0, HT, ZF, ZN, 'liso', GRIS);          // wing
  caja(XI, XW, H0, HT, ZN, S2, 'liso', GRIS);
  caja(X0, XW, H0, HT, S2, ZB, 'liso', BEIGE);         // wing end frame
  caja(T0, T1, H0, HB, F, 9, 'liso', BEIGE);           // base bands
  caja(P1, E0, H0, HB, F, ZI, 'liso', BEIGE);
  caja(X0, XI, H0, HL, S1, S2, 'liso', BEIGE);
  caja(T0, T1, HS, HT, F, 9, 'liso', BEIGE);           // crown beams
  caja(P1, E0, HS, HT, F, ZI, 'liso', BEIGE);
  caja(X0, XI, HS, HT, S1, S2, 'liso', BEIGE);
  soffit(T0, T1, F, 9, HS - 0.01, 0x55524d);
  soffit(P1, E0, F, ZI, HS - 0.01, 0x55524d);
  soffit(X0, XI, S1, S2, HS - 0.01, 0x55524d);

  // cladding joints
  juntas('frente', X0, T0, H0, HP, F);
  juntas('frente', T0, T1, H0, HB, F);
  juntas('frente', T1, P1, H0, HP, F);
  juntas('frente', P1, E0, H0, HB, F);
  juntas('frente', E0, XR, H0, HP, F);
  juntas('frente', T0, T1, HS, HP, F);
  juntas('frente', P1, E0, HS, HP, F);
  juntas('izq', X0 + 0, F, H0, HP, X0) || 0;
  juntas('izq', F, S1, H0, HP, X0);
  juntas('izq', S1, S2, H0, HL, X0);
  juntas('izq', S1, S2, HS, HP, X0);
  juntas('izq', S2, ZB, H0, HP, X0);
  juntas('izq', F, 9, HB, HS, T1);
  juntas('der', F, ZF, H0, HP, XR);

  // --- window ribbons ---
  cinta('frente', T0, T1, L(2) + 0.95, L(2) + 2.55, F, 0, false);
  cinta('frente', P1, E0, L(2) + 0.95, L(2) + 2.55, F, 2, false);
  for (let n = 3; n <= 9; n++)
    cinta('frente', P1, E0, L(n) + 0.95, L(n) + 2.55, ZI, n * 2, true);
  for (let n = 2; n <= 9; n++){
    const y0 = L(n) + 0.95, y1 = L(n) + 2.55;
    cinta('izq', S1, S2, y0, y1, n <= 3 ? X0 : XI, n * 3, n > 3);
    cintaSimple('der', 5, 21, y0, y1, XR);
    cintaSimple('fondo', XW + 1, 51.5, y0, y1, ZF);
    cintaSimple('der', ZN + 2, S2 - 1, y0, y1, XW);
    cintaSimple('der', ZF + 1, ZN - 1, y0, y1, XN);
    cintaSimple('fondo', 10, 25.5, y0, y1, ZB);
  }

  // openings and logo on the solid corner panel
  ventana('izq', 5.6, 10, L(9) + 1, L(9) + 2.5, X0, { vidrio: VID2, marco: BLANCO, nx: 5 });
  ventana('izq', 5.6, 10, L(7) + 1, L(7) + 2.5, X0, { vidrio: 0x23282f, marco: 0x77716a });
  ventana('izq', 5.6, 10, L(5) + 1, L(5) + 2.5, X0, { vidrio: 0x303a45, marco: 0x77716a });
  logo('izq', 7.8, 30.4, 2.1, X0);

  // --- double-height terraces ---
  const zp = F + 2.8;
  for (const n of [5, 7, 9]){
    const y = L(n);
    caja(T0, T1, y - 0.6, y, zp, 9, 'liso', GRIS);
    caja(T0, T1, y - 0.6, y + 1, zp - 0.02, zp + 0.25, 'liso', BEIGE);
    juntas('frente', T0, T1, y - 0.6, y + 1, zp - 0.02);
    baranda('frente', T0, T1, y + 1, zp + 0.1, { alto: 0.35, color: 0x8b949b, vidrio: 0x7d97ac });
    soffit(T0, T1, zp, 9, y - 0.62, 0x2b2927);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++){
      const x = T0 + 2 + i * 2.7, z = zp + 1.3 + j * 2;
      soffit(x, x + 0.22, z, z + 0.22, y - 0.64, 0xf4efe2);
    }
  }
  for (const n of [3, 5, 7, 9]){
    const y = n === 3 ? HB : L(n), top = n === 9 ? HS : L(n + 2) - 0.6;
    pano('frente', T0, T1, y, top, 8.97, 'liso', 0x35332f);
    rejilla(T0 + 0.5, T1 - 0.5, y + 0.1, Math.min(y + 2.7, top - 0.2), 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 8.95, { vidrio: 0x2f3b47, marco: OSC, nx: 2 });
    }, { margenX: 0.15, margenY: 0.05 });
    ventana('izq', 6.2, 7.8, y + 1.1, y + 2.5, T1, { vidrio: 0x23282f, marco: OSC });
  }
  baranda('frente', T0, T1, HB, F + 0.12, { alto: 1, color: 0x8b949b, vidrio: 0x6f8ba3 });
  aviso('frente', 14.5, 20.5, L(9) - 0.3, L(9) + 0.75, zp - 0.08, 'Los Nogales', { fondo: BEIGE, tinta: 0x2f4a8c });

  // --- main sign ---
  logo('frente', 20.3, 6.45, 0.85, F);
  aviso('frente', 21.5, 28.3, 6.0, 7.1, F - 0.05, 'Los Nogales', { fondo: BEIGE, tinta: 0x2f4a8c });
  aviso('frente', 24.2, 25.9, 5.58, 5.98, F - 0.05, 'Clínica', { fondo: BEIGE, tinta: 0x2f4a8c });

  // --- ground floor ---
  soffit(X0, XR, F, ZF, H0 - 0.01, 0x38352f);
  soffit(X0, XW, ZN, ZB, H0 - 0.01, 0x38352f);
  soffit(X0, XN, ZF, ZN, H0 - 0.01, 0x38352f);
  soffit(10.2, 23.6, 4.2, 9.2, H0 - 0.05, 0xc9c6bf);
  bx('frente', X0, XR, H0, H0 + 0.1, F, -0.05, 0.05, 'metal', 0x4a4742);
  bx('izq', F, ZB, H0, H0 + 0.1, X0, -0.05, 0.05, 'metal', 0x4a4742);

  const GX = 24.2, GR = 52.4, GZ = 3.4, GL = 9.4;
  caja(GX, GR, 0, H0, GZ, ZF, 'liso', GRAN);           // glazed hall
  caja(13.7, GX, 0, H0, 9.5, ZF, 'liso', GRAN);        // entrance core
  caja(GL, 13.7, 0, H0, 17, ZF, 'liso', GRAN);
  caja(GL, XN, 0, H0, ZF, ZN, 'liso', GRAN);
  caja(GL, XW, 0, H0, ZN, ZB, 'liso', GRAN);

  function muro(c, a0, a1, p, paso){
    pano(c, a0, a1, 0.25, 5.1, fuera(c, p, 0.03), 'vidrio', 0x35424f);
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++){
      const a = a0 + (a1 - a0) * i / n;
      bx(c, a - 0.03, a + 0.03, 0.25, 5.1, p, -0.02, 0.08, 'metal', OSC);
    }
    for (const y of [0.25, 2.7, 5.05]) bx(c, a0, a1, y, y + 0.06, p, -0.02, 0.07, 'metal', OSC);
  }
  muro('frente', GX, GR, GZ, 1.75);
  muro('izq', GZ, 9.5, GX, 1.6);
  muro('der', GZ + 0.2, 16, GR, 1.8);

  // entrance wall: glass doors, granite, timber slats
  ventana('frente', 14.6, 19, 0, 3.2, 9.5, { vidrio: 0x33404c, marco: OSC, nx: 4 });
  aviso('frente', 14.8, 18.6, 3.6, 4.4, 9.4, 'Los Nogales Clínica', { fondo: GRAN, tinta: 0xffffff });
  pano('frente', 19.5, GX, 0, H0, 9.46, 'liso', MADERA);
  for (let i = 0; i < 20; i++){
    const x = 19.6 + i * 0.23;
    pano('frente', x, x + 0.09, 0, H0, 9.42, 'liso', 0x6a5645);
  }

  // left side shopfronts
  for (let i = 0; i < 7; i++){
    const z = 17.6 + i * 6.8;
    if (i === 3) ventana('izq', z + 0.3, z + 5.7, 0.4, 3.4, GL, { vidrio: 0x2c3640, marco: OSC, nx: 4 });
    else muro('izq', z + 0.3, z + 5.7, GL, 1.8);
  }
  aviso('izq', 19, 22, 3.3, 4.1, GL - 0.14, 'TOSTAO', { fondo: 0x1c1c20, tinta: 0xffffff });

  // granite pillars
  const pilar = (x, z) => {
    caja(x - 0.6, x + 0.6, 0, H0, z - 0.6, z + 0.6, 'liso', 0x353438);
    for (let j = 1; j < 6; j++){
      pano('frente', x - 0.6, x + 0.6, j * 0.9, j * 0.9 + 0.025, z - 0.615, 'liso', 0x1b1b1d);
      pano('izq', z - 0.6, z + 0.6, j * 0.9, j * 0.9 + 0.025, x - 0.615, 'liso', 0x1b1b1d);
    }
  };
  for (let i = 0; i < 10; i++) pilar(8.1, 2.8 + i * 6.8);
  pilar(17.3, 2.8);

  // rear ground openings
  for (let i = 0; i < 4; i++){
    ventana('fondo', 30 + i * 5.5, 33.5 + i * 5.5, 1, 3.6, ZF, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('der', 36 + i * 7, 40 + i * 7, 1, 3.6, XW, { vidrio: VID, marco: OSC, nx: 2 });
  }
  caja(13, 18, 0, 3.6, ZB - 0.02, ZB + 0.06, 'metal', 0x55585c);

  // --- roof ---
  techo(X0, XR, F, ZF, HT + 0.02, 'concreto', TECHO);
  techo(X0, XN, ZF, ZN, HT + 0.02, 'concreto', TECHO);
  techo(X0, XW, ZN, ZB, HT + 0.02, 'concreto', TECHO);
  const g = 0.35;
  caja(X0, XR, HT, HP, F, F + g, 'liso', BEIGE);
  caja(X0, X0 + g, HT, HP, F + g, ZB, 'liso', BEIGE);
  caja(XR - g, XR, HT, HP, F + g, ZF, 'liso', BEIGE);
  caja(XN, XR - g, HT, HP, ZF - g, ZF, 'liso', BEIGE);
  caja(XN - g, XN, HT, HP, ZF - g, ZN + g, 'liso', BEIGE);
  caja(XN, XW, HT, HP, ZN, ZN + g, 'liso', BEIGE);
  caja(XW - g, XW, HT, HP, ZN + g, ZB, 'liso', BEIGE);
  caja(X0 + g, XW - g, HT, HP, ZB - g, ZB, 'liso', BEIGE);
  caja(13, 19.5, HT, 38.6, 16.5, 23, 'concreto', 0xa9a49a);
  caja(15, 22, HT, 38.5, 46, 52, 'concreto', 0xa9a49a);
  for (let i = 0; i < 5; i++){
    const x = 29 + i * 4;
    caja(x, x + 2.6, HT, 37.9, 13, 15.6, 'metal', 0x9aa0a3);
    techo(x + 0.4, x + 2.2, 13.4, 15.2, 37.92, 'metal', 0x3a3d40);
  }
  for (let i = 0; i < 3; i++)
    caja(14, 17, HT, 37.8, 35 + i * 3.4, 37.4 + i * 3.4, 'metal', 0x9aa0a3);
}
