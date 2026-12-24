export const medidas = { ancho: 19.4, fondo: 31.0, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb0a48e, FIN = 0x7f8178, FIN2 = 0x62645e, ALU = 0xc3c6c5, ESTUCO = 0xa8998a, OSC = 0x24262a;
  const TONOS = [0xb3a78f, 0xa99c86, 0xbdb19b, 0xa29379, 0xb1a592, 0xb9aa8d, 0xaca08c];
  const TRAV = 0xc2a582;
  const F = 0.55, C = 0.75, G = 1.4;      // stone bands, upper glass plane, ground floor plane
  const XD = 19.2, XC = 19.05, XG = 18.5; // the same three planes on the right side
  const ZB = 26.6;
  const pisos = [[5.35, 7.2], [8.2, 10.0], [11.0, 12.9]];
  const bandas = [[4.3, 5.35], [7.2, 8.2], [10.0, 11.0]];
  let semilla = 3;

  // stone slabs with alternating tones
  function losas(cara, a0, a1, y0, y1, p){
    const n = Math.max(1, Math.round((a1 - a0) / 0.62));
    const q = (cara === 'frente' || cara === 'izq') ? p - 0.012 : p + 0.012;
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      semilla = (semilla * 17 + 11) % 101;
      pano(cara, a0 + i * w, a0 + (i + 1) * w - 0.012, y0 + 0.01, y1 - 0.01, q, 'concreto', TONOS[semilla % 7]);
    }
  }
  function vanos(cara, a0, a1, y0, y1, p, cortes, vidrio){
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++){
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        { vidrio: vidrio, marco: ALU, grosor: 0.06, saliente: 0.06 });
    }
  }

  // ---------- main volumes ----------
  caja(2.55, XC, 4.3, 13.9, C, ZB, 'concreto', 0x8f897c);
  caja(2.4, 2.6, 4.3, 14.1, 2.3, ZB + 0.05, 'concreto', ESTUCO);
  techo(2.7, 18.9, 1.0, ZB - 0.2, 13.92, 'concreto', 0x85827b);
  // ground floor, leaving the garage and the entrance open
  caja(3.0, 8.1, 1.6, 4.3, G, 6.0, 'concreto', PIEDRA);
  caja(3.0, 3.25, 0, 1.6, G, 6.0, 'concreto', 0x9a9385);
  caja(7.6, 8.9, 0, 1.6, G, 6.0, 'concreto', PIEDRA);
  caja(8.1, 8.9, 1.6, 1.9, G, 6.0, 'concreto', PIEDRA);
  caja(12.0, 12.6, 0, 1.9, G, 6.0, 'concreto', PIEDRA);
  caja(8.9, 12.0, 0, 1.9, 2.4, 6.0, 'concreto', 0xb8b2a4);
  caja(8.1, 12.6, 1.9, 4.3, 3.2, 6.0, 'concreto', TRAV);
  caja(12.6, XG, 0, 4.3, G, 6.0, 'concreto', PIEDRA);
  caja(3.0, XG, 0, 4.3, 6.0, ZB, 'concreto', PIEDRA);
  // low wing on the left and low rear body
  caja(0.05, 3.0, 0, 4.7, 1.6, ZB, 'concreto', PIEDRA);
  caja(2.6, 16.7, 0, 4.2, ZB, 30.9, 'concreto', ESTUCO);
  techo(0.1, 2.38, 1.7, ZB - 0.1, 4.72, 'concreto', 0x858178);

  // ---------- garage ----------
  techo(3.25, 7.6, G, 6.0, 0.02, 'concreto', 0x3a3b3c);
  pano('frente', 3.25, 7.6, 0, 1.6, 5.98, 'liso', 0x17181a);
  pano('der', G + 0.05, 5.98, 0, 1.6, 3.26, 'liso', 0x2b2c2e);
  pano('izq', G + 0.05, 5.98, 0, 1.6, 7.59, 'liso', 0x2b2c2e);
  caja(5.1, 5.4, 0, 1.6, 3.0, 3.3, 'liso', 0xb9bbb4);
  caja(5.08, 5.42, 0, 0.8, 2.98, 3.32, 'liso', 0x2f5a44);
  caja(3.25, 3.36, 0, 1.6, G - 0.04, G + 0.1, 'metal', 0x7d8285);
  caja(3.25, 7.6, 1.54, 1.6, G - 0.03, G + 0.1, 'metal', 0x5a5d5e);

  // ---------- main facade: floors 2 to 4 ----------
  const tramos = [[2.4, 7.75], [8.1, 12.5], [12.9, XD]];
  const cortesF = [
    [[0.2, 0.6, 0.67], [0.36, 0.45], [0.35, 0.75]],
    [[0.2, 0.6, 0.78], [0.37, 0.46], [0.35, 0.76]],
    [[0.2, 0.42, 0.58], [0.38, 0.46], [0.34, 0.75]]
  ];
  const vidF = [
    [0x747b80, 0x8d9393, 0x8f9188],
    [0x565d64, 0x68706f, 0x7d857a],
    [0x525a62, 0x89979a, 0x85849a]
  ];
  for (let t = 0; t < 3; t++){
    const x0 = tramos[t][0], x1 = tramos[t][1];
    for (let k = 0; k < 3; k++){
      caja(x0, x1, bandas[k][0], bandas[k][1], F, 0.9, 'concreto', PIEDRA);
      losas('frente', x0, x1, bandas[k][0], bandas[k][1], F);
      const a = t === 0 ? 2.57 : x0, b = t === 2 ? XC - 0.01 : x1;
      vanos('frente', a, b, pisos[k][0], pisos[k][1], C, cortesF[k][t], vidF[k][t]);
      // wide white jamb
      if (t === 1){
        const xm = a + (b - a) * cortesF[k][t][0];
        caja(xm - 0.08, xm + 0.08, pisos[k][0], pisos[k][1], C - 0.09, C + 0.02, 'metal', 0xdcdedc);
      }
      if (t === 0 && k < 2){
        const xm = a + (b - a) * cortesF[k][t][k === 0 ? 1 : 2];
        caja(xm - 0.07, xm + 0.07, pisos[k][0], pisos[k][1], C - 0.09, C + 0.02, 'metal', 0xdcdedc);
      }
    }
  }
  // continuous parapet
  caja(2.4, XD, 12.9, 14.1, F, 0.9, 'concreto', PIEDRA);
  losas('frente', 2.4, XD, 12.9, 14.1, F);

  // paired concrete fins, tapering at the bottom
  for (const x of [7.75, 12.52]){
    caja(x + 0.02, x + 0.34, 4.3, 12.9, 0.62, 0.8, 'concreto', FIN2);
    for (const d of [0, 0.21]){
      const a = x + d, b = a + 0.15;
      caja(a, b, 5.5, 12.9, 0.36, 0.8, 'concreto', FIN);
      cuad([a, 4.3, 0.68], [b, 4.3, 0.68], [b, 5.5, 0.36], [a, 5.5, 0.36], 'concreto', FIN);
      cuad([a, 4.3, 0.68], [a, 5.5, 0.36], [a, 5.5, 0.8], [a, 4.3, 0.8], 'concreto', FIN);
      cuad([b, 4.3, 0.68], [b, 5.5, 0.36], [b, 5.5, 0.8], [b, 4.3, 0.8], 'concreto', FIN);
    }
    caja(x - 0.08, x + 0.42, 0, 4.3, 1.15, 1.6, 'concreto', FIN);
  }

  // ---------- main facade: ground floor ----------
  losas('frente', 3.0, 7.66, 1.6, 2.4, G);
  vanos('frente', 3.2, 7.6, 2.4, 4.22, G, [0.31, 0.63], 0x8b9089);
  losas('frente', 12.95, XG, 0.0, 2.4, G);
  vanos('frente', 13.0, 18.0, 2.4, 4.22, G, [0.47], 0x80857c);
  caja(18.12, XG + 0.03, 0, 4.3, G - 0.06, G + 0.2, 'concreto', FIN);
  ventana('frente', 15.6, 17.1, 0.75, 1.35, G - 0.02, { vidrio: 0x4a5054, marco: 0xb9bcba, nx: 10 });

  // entrance: curved travertine walls and dark door
  const nC = 6;
  for (let i = 0; i < nC; i++){
    const u0 = i / nC * Math.PI / 2, u1 = (i + 1) / nC * Math.PI / 2;
    const l0 = 8.15 + 1.35 * Math.sin(u0), l1 = 8.15 + 1.35 * Math.sin(u1);
    const z0 = 3.19 - 1.75 * Math.cos(u0), z1 = 3.19 - 1.75 * Math.cos(u1);
    const col = i % 2 ? 0xc6a985 : 0xbd9f7b;
    cuad([l0, 1.9, z0], [l1, 1.9, z1], [l1, 4.3, z1], [l0, 4.3, z0], 'concreto', col);
    const r0 = 20.65 - l0, r1 = 20.65 - l1;
    cuad([r0, 1.9, z0], [r1, 1.9, z1], [r1, 4.3, z1], [r0, 4.3, z0], 'concreto', col);
  }
  ventana('frente', 9.5, 10.35, 1.9, 4.2, 3.18, { vidrio: 0x23282b, marco: 0x1b1d1f, ny: 6 });
  ventana('frente', 10.35, 11.15, 1.9, 4.2, 3.18, { vidrio: 0x2c3336, marco: 0x1b1d1f });
  caja(10.42, 10.46, 2.6, 3.3, 3.05, 3.18, 'metal', 0xc8cac8);

  // steps
  for (let i = 0; i < 9; i++){
    caja(8.95, 11.95, 0.21 * i, 0.21 * (i + 1), -0.3 + 0.3 * i, 2.45, 'concreto', i % 2 ? 0xc9c4b8 : 0xb9b3a6);
  }
  for (const x of [9.0, 11.86]){
    for (let i = 0; i < 4; i++){
      const n = i * 2 + 1;
      const zp = -0.3 + 0.3 * n + 0.12, yb = 0.21 * (n + 1);
      caja(x, x + 0.04, yb - 0.02, yb + 0.9, zp, zp + 0.04, 'metal', 0x8c9092);
    }
    for (const h of [0.88, 0.5]){
      cuad([x + 0.02, 0.42 + h, 0.12], [x + 0.02, 1.68 + h, 1.96], [x + 0.02, 1.73 + h, 1.96], [x + 0.02, 0.47 + h, 0.12], 'metal', 0x8c9092);
    }
    cuad([x, 1.3, 0.12], [x + 0.05, 1.3, 0.12], [x + 0.05, 2.58, 1.96], [x, 2.58, 1.96], 'metal', 0x9a9ea0);
  }

  // signs
  caja(4.3, 6.3, 1.65, 2.35, G - 0.12, G + 0.02, 'liso', 0xd9502a);
  aviso('frente', 4.75, 5.85, 2.18, 2.32, G - 0.135, 'PANAMERICANA', { fondo: 0xe8e4dc, tinta: 0x222222 });
  aviso('frente', 4.34, 6.26, 1.84, 2.17, G - 0.135, 'PARQUEADERO', { fondo: 0xd9502a, tinta: 0x1c1a1a });
  aviso('frente', 4.6, 6.0, 1.68, 1.83, G - 0.135, 'Exclusivo para clientes', { fondo: 0xd9502a, tinta: 0x1c1a1a });
  aviso('frente', 3.6, 4.02, 2.16, 2.33, G - 0.03, 'SALIDA', { fondo: 0x1d1c1a, tinta: 0xe5c667 });
  aviso('frente', 3.67, 3.95, 1.68, 2.1, G - 0.03, '5', { fondo: 0xe9c9a4, tinta: 0xd0512c });
  aviso('frente', 6.75, 7.2, 2.16, 2.33, G - 0.03, 'ENTRADA', { fondo: 0x1d1c1a, tinta: 0xe5c667 });
  aviso('frente', 6.42, 7.5, 1.66, 2.1, G - 0.03, 'ALTURA MÁXIMA 1.85 M', { fondo: 0x1b1b1c, tinta: 0xf1f1ee });
  aviso('frente', 9.15, 11.45, 4.86, 5.12, F - 0.03, 'EDIFICIO FONCASTELLO', { fondo: 0xb0a48e, tinta: 0xf0eee8 });
  aviso('frente', 10.05, 10.55, 4.58, 4.8, F - 0.03, '17-12', { fondo: 0xb0a48e, tinta: 0x5f5c55 });
  aviso('frente', 17.7, 18.4, 4.6, 4.92, F - 0.03, 'Av. Calle 100', { fondo: 0x2f6a58, tinta: 0xf2f2ee });
  aviso('frente', 13.15, 15.1, 3.62, 4.12, G - 0.07, 'VENDO 104 m²', { fondo: 0xeeeeec, tinta: 0xb32a35 });
  aviso('frente', 13.15, 15.1, 3.32, 3.62, G - 0.07, 'Oficinas/consultorios', { fondo: 0xeeeeec, tinta: 0x26313c });
  aviso('frente', 13.15, 15.1, 2.92, 3.32, G - 0.07, '310 8846509', { fondo: 0xeeeeec, tinta: 0xb32a35 });
  aviso('frente', 15.5, 16.65, 3.4, 4.12, G - 0.07, 'VENDO 315 810 6565', { fondo: 0xd2c7a6, tinta: 0xa8623c });

  // ---------- low left wing ----------
  losas('frente', 0.05, 2.95, 4.3, 4.7, 1.6);
  losas('frente', 0.05, 2.95, 1.45, 2.4, 1.6);
  caja(0.05, 3.0, 4.6, 4.72, 1.5, 1.7, 'concreto', 0x9b907c);
  vanos('frente', 0.2, 2.75, 2.4, 4.25, 1.6, [0.48], 0x9ba19a);
  pano('frente', 0.15, 2.85, 0.55, 1.4, 1.585, 'liso', OSC);
  for (let i = 0; i < 19; i++) caja(0.17 + i * 0.145, 0.22 + i * 0.145, 0.55, 1.4, 1.53, 1.6, 'metal', 0xb7bab8);

  // ---------- left side: glazed return and blank party wall ----------
  for (let k = 0; k < 3; k++){
    caja(2.4, 2.7, bandas[k][0], bandas[k][1], 0.9, 2.3, 'concreto', PIEDRA);
    losas('izq', F, 2.3, bandas[k][0], bandas[k][1], 2.4);
    ventana('izq', C + 0.01, 2.3, pisos[k][0], pisos[k][1], 2.55, { vidrio: 0x5b6268, marco: ALU });
  }
  caja(2.4, 2.7, 12.9, 14.1, 0.9, 2.3, 'concreto', PIEDRA);
  losas('izq', F, 2.3, 12.9, 14.1, 2.4);

  // ---------- right side (cross street) ----------
  const lados = [[0.9, 2.2]];
  const aletas = [2.2];
  const L = (ZB - 2.55 - 4 * 0.35) / 5;
  for (let i = 0; i < 5; i++){
    const z0 = 2.55 + i * (L + 0.35);
    lados.push([z0, z0 + L]);
    if (i < 4) aletas.push(z0 + L);
  }
  const vidD = [0x8b8d84, 0x6f7871, 0x85849a];
  for (let s = 0; s < lados.length; s++){
    const z0 = lados[s][0], z1 = lados[s][1];
    for (let k = 0; k < 3; k++){
      caja(18.9, XD, bandas[k][0], bandas[k][1], z0, z1, 'concreto', PIEDRA);
      losas('der', s === 0 ? F : z0, z1, bandas[k][0], bandas[k][1], XD);
      const cortes = s === 0 ? [] : (s % 2 ? [0.36, 0.68] : [0.5]);
      vanos('der', s === 0 ? C + 0.01 : z0, z1, pisos[k][0], pisos[k][1], XC, cortes, vidD[k]);
    }
    if (s > 0){
      losas('der', z0, z1, 0, 2.4, XG);
      vanos('der', z0 + 0.15, z1 - 0.15, 2.4, 4.22, XG, s % 2 ? [0.36, 0.68] : [0.5], 0x7d8279);
      ventana('der', z0 + 1.2, z1 - 1.2, 0.75, 1.35, XG + 0.02, { vidrio: 0x4a5054, marco: 0xb9bcba, nx: 8 });
    }
  }
  losas('der', G + 0.2, 2.15, 0, 4.3, XG);
  caja(18.9, XD, 12.9, 14.1, 0.9, ZB, 'concreto', PIEDRA);
  losas('der', F, ZB, 12.9, 14.1, XD);
  for (const z of aletas){
    caja(19.0, 19.13, 4.3, 12.9, z + 0.02, z + 0.33, 'concreto', FIN2);
    for (const d of [0, 0.2]){
      const a = z + d, b = a + 0.15;
      caja(19.0, 19.36, 5.5, 12.9, a, b, 'concreto', FIN);
      cuad([19.08, 4.3, a], [19.08, 4.3, b], [19.36, 5.5, b], [19.36, 5.5, a], 'concreto', FIN);
      cuad([19.08, 4.3, a], [19.36, 5.5, a], [19.0, 5.5, a], [19.0, 4.3, a], 'concreto', FIN);
      cuad([19.08, 4.3, b], [19.36, 5.5, b], [19.0, 5.5, b], [19.0, 4.3, b], 'concreto', FIN);
    }
    caja(18.4, 18.78, 0, 4.3, z - 0.06, z + 0.41, 'concreto', FIN);
  }

  // ---------- back ----------
  caja(2.6, XD, 12.9, 14.1, ZB, ZB + 0.12, 'concreto', ESTUCO);
  for (let k = 0; k < 3; k++){
    rejilla(3.2, 18.6, pisos[k][0], pisos[k][1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x5f676b, marco: ALU, nx: 3 });
    }, { margenX: 0.4, margenY: 0 });
  }
  rejilla(3.2, 16.2, 1.4, 3.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.9, { vidrio: 0x5f676b, marco: ALU, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  techo(2.7, 16.6, ZB + 0.15, 30.8, 4.22, 'concreto', 0x85827b);

  // ---------- roof terrace, railing and raised canopy ----------
  caja(3.0, 15.0, 13.9, 15.9, 4.8, 26.0, 'concreto', 0x8d8177);
  techo(3.0, 15.0, 4.8, 26.0, 15.93, 'metal', 0x77797a);
  for (let i = 0; i < 4; i++) ventana('frente', 3.6 + i * 2.8, 5.9 + i * 2.8, 14.1, 15.6, 4.8, { vidrio: 0x3e4549, marco: 0x8b8e8d, nx: 2 });
  for (let i = 0; i < 6; i++) ventana('der', 5.5 + i * 3.4, 8.2 + i * 3.4, 14.1, 15.6, 15.0, { vidrio: 0x3e4549, marco: 0x8b8e8d, nx: 2 });
  baranda('frente', 2.5, 19.0, 14.1, 0.72, { alto: 0.5, color: 0xb9bdbe, cada: 1.4 });
  baranda('der', 0.75, 26.0, 14.1, 19.03, { alto: 0.5, color: 0xb9bdbe, cada: 1.4 });

  const HA = 16.5, HB = 15.95, TEJA = 0x8f8b80, VIGA = 0x5b5d5c;
  cuad([2.4, HA, 0.6], [XD, HA, 0.6], [15.0, HB, 4.8], [2.4, HB, 4.8], 'metal', TEJA);
  cuad([XD, HA, 0.6], [XD, HA, 26.0], [15.0, HB, 26.0], [15.0, HB, 4.8], 'metal', TEJA);
  caja(2.4, XD, HA - 0.14, HA + 0.03, 0.58, 0.66, 'metal', VIGA);
  caja(XD - 0.08, XD, HA - 0.14, HA + 0.03, 0.66, 26.0, 'metal', VIGA);
  // ribs
  for (let i = 0; i <= 12; i++){
    const x = 2.45 + i * 1.045;
    cuad([x, HA - 0.01, 0.62], [x, HB - 0.01, 4.8], [x, HB - 0.15, 4.8], [x, HA - 0.15, 0.62], 'metal', VIGA);
  }
  for (let i = 0; i <= 18; i++){
    const z = 4.9 + i * 1.17;
    cuad([XD - 0.02, HA - 0.01, z], [15.0, HB - 0.01, z], [15.0, HB - 0.15, z], [XD - 0.02, HA - 0.15, z], 'metal', VIGA);
  }
  cuad([XD - 0.02, HA - 0.01, 0.62], [15.0, HB - 0.01, 4.8], [15.0, HB - 0.17, 4.8], [XD - 0.02, HA - 0.17, 0.62], 'metal', VIGA);
  // posts
  for (let i = 0; i < 6; i++){
    const x = 2.6 + i * 3.26;
    caja(x, x + 0.08, 14.05, 16.42, 0.78, 0.86, 'metal', 0x6d7070);
  }
  for (let i = 1; i < 8; i++){
    const z = 0.78 + i * 3.55;
    caja(18.94, 19.02, 14.05, 16.42, z, z + 0.08, 'metal', 0x6d7070);
  }
}
