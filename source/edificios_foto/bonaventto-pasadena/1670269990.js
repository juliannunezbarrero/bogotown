export const medidas = { ancho: 13.7, fondo: 25.6, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, PIEDRA = 0x8c7c70, PIEDRA2 = 0x9c8778, REMATE = 0xa3968a;
  const MARCO = 0x4b4737, VID = 0x7d7b70, CORT = 0xbdb7a8, OLIVA = 0x4c4c34, TEJA = 0x80695b;
  const XI = 0.1, XD = 13.25, ZR = 0.4, ZB = 19.0;
  const RX = 13.5, ZF = -0.35, ZC = 6, YE = 5.85, YC = 6.7, YB = 5.3;
  const yTecho = z => z < ZC ? YE + (z - ZF) * (YC - YE) / (ZC - ZF)
                             : YC + (z - ZC) * (YB - YC) / (19.1 - ZC);

  // ---------- main volumes ----------
  caja(XI, 4.8, 2.6, 5.1, 0, ZB, 'liso', BLANCO);        // projecting upper floor over the garage
  caja(XI, 4.8, 0, 2.6, 0.7, ZB, 'liso', BLANCO);        // recessed ground floor
  caja(XI, 0.4, 0, 2.6, 0, 0.7, 'liso', BLANCO);         // left pier
  caja(4.8, XD, 0, 5.1, ZR, ZB, 'liso', BLANCO);         // right body

  // gable walls below the roof
  for (const x of [XI, XD]) {
    cuad([x, 5.1, 0], [x, 5.1, ZC], [x, yTecho(ZC) - 0.03, ZC], [x, yTecho(0) - 0.03, 0], 'liso', BLANCO);
    cuad([x, 5.1, ZC], [x, 5.1, ZB], [x, yTecho(ZB) - 0.03, ZB], [x, yTecho(ZC) - 0.03, ZC], 'liso', BLANCO);
  }

  // ---------- front stone fascia ----------
  caja(XI, RX, 5.1, YE, ZF, 0.5, 'concreto', PIEDRA);
  caja(XI, RX, YE - 0.07, YE + 0.01, ZF - 0.04, ZF + 0.05, 'concreto', REMATE);
  caja(XI, RX, 5.05, 5.12, ZF - 0.02, ZF + 0.1, 'liso', 0x5f544c);
  for (let i = 1; i < 15; i++) {
    const x = XI + i * (RX - XI) / 15;
    pano('frente', x - 0.01, x + 0.01, 5.12, YE - 0.07, ZF - 0.008, 'liso', 0x75675d);
  }

  // ---------- low pitched roof ----------
  inclinado(XI, RX, YE, ZF, YC, ZC, 'concreto', TEJA);
  inclinado(XI, RX, YC, ZC, YB, 19.1, 'concreto', TEJA);
  caja(XI, RX, YC - 0.08, YC + 0.05, ZC - 0.12, ZC + 0.12, 'concreto', 0x6f5b4f);
  caja(XI, RX, 5.02, YB, 18.9, 19.1, 'concreto', PIEDRA);
  // right-hand rake and its soffit
  const rake = 0.36;
  for (const [a, b] of [[0.5, ZC], [ZC, 19.1]]) {
    const ya = yTecho(a), yb = yTecho(b);
    cuad([RX, ya - rake, a], [RX, yb - rake, b], [RX, yb, b], [RX, ya, a], 'concreto', PIEDRA);
    cuad([XD, ya - rake, a], [XD, yb - rake, b], [RX, yb - rake, b], [RX, ya - rake, a], 'liso', 0xd6d4d0);
  }

  // ---------- windows ----------
  // window with zebra blinds; cortes = mullion positions (metres from a0)
  function persiana(cara, a0, a1, y0, y1, p, cortes, rejas) {
    const s = cara === 'frente' || cara === 'izq' ? -1 : 1;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08 });
    const n = Math.max(3, Math.round((y1 - y0) / 0.24));
    const h = (y1 - y0 - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.08 + i * h;
      pano(cara, a0 + 0.08, a1 - 0.08, y + h * 0.38, y + h, p + s * 0.05, 'liso', CORT);
    }
    const barra = (c, g, sal, col) => {
      const q0 = Math.min(p, p + s * sal), q1 = Math.max(p, p + s * sal);
      if (cara === 'frente' || cara === 'fondo') caja(c - g, c + g, y0, y1, q0, q1, 'metal', col);
      else caja(q0, q1, y0, y1, c - g, c + g, 'metal', col);
    };
    for (const c of cortes) barra(a0 + c, 0.035, 0.08, MARCO);
    if (rejas) {
      const m = Math.round((a1 - a0) / 0.16);
      for (let i = 1; i < m; i++) barra(a0 + i * (a1 - a0) / m, 0.012, 0.12, 0x35352a);
    }
    // stone sill
    const q0 = Math.min(p, p + s * 0.14), q1 = Math.max(p, p + s * 0.14);
    if (cara === 'frente' || cara === 'fondo') caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, q0, q1, 'concreto', PIEDRA2);
    else caja(q0, q1, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'concreto', PIEDRA2);
  }

  // main facade, upper floor
  persiana('frente', 0.85, 4.0, 3.5, 4.88, 0, [0.35, 1.6, 2.8], false);
  persiana('frente', 6.9, 9.4, 3.5, 4.8, ZR, [0.35, 2.2], false);
  persiana('frente', 10.2, 12.6, 3.5, 4.8, ZR, [0.35, 2.1], false);
  // main facade, ground floor
  persiana('frente', 6.9, 9.4, 0.92, 2.25, ZR, [0.62, 1.25, 1.88], true);
  persiana('frente', 10.2, 12.6, 0.92, 2.25, ZR, [0.6, 1.2, 1.8], true);

  // stone wainscot
  caja(4.8, XD + 0.05, 0, 0.75, ZR - 0.05, ZR, 'ladrillo', PIEDRA2);
  caja(XD, XD + 0.05, 0, 0.75, ZR, 2.1, 'ladrillo', PIEDRA2);
  caja(XD, XD + 0.05, 0, 0.75, 3.5, ZB, 'ladrillo', PIEDRA2);

  // ---------- garage door ----------
  caja(0.4, 4.7, 0, 2.5, 0.62, 0.7, 'metal', 0x3d3d2a);
  rejilla(0.5, 4.6, 0.06, 2.42, 4, 6, (a0, a1, y0, y1, i, j) => {
    caja(a0, a1, y0, y1, 0.57, 0.62, 'metal', OLIVA);
    if ((j === 2 || j === 4) && i !== 1) {
      ventana('frente', a0 + 0.14, a1 - 0.14, y0 + 0.07, y1 - 0.07, 0.57,
        { vidrio: 0xa9b0b0, marco: 0x3d3d2a, grosor: 0.03, saliente: 0.03 });
    } else {
      caja(a0 + 0.1, a1 - 0.1, y0 + 0.08, y1 - 0.08, 0.545, 0.57, 'metal', 0x57573d);
    }
  }, { margenX: 0.025, margenY: 0.02 });
  caja(2.52, 2.58, 0.06, 2.42, 0.53, 0.62, 'metal', 0x3a3a28);

  // ---------- right side facade ----------
  persiana('der', 2.4, 4.4, 3.5, 4.8, XD, [0.35, 1.65], false);
  ventana('der', 6.0, 6.9, 4.1, 4.75, XD, { vidrio: 0x59605f, marco: MARCO });
  persiana('der', 7.6, 10.9, 3.1, 5.0, XD, [1.1, 2.2], false);
  persiana('der', 13.6, 15.8, 3.5, 4.7, XD, [1.1], false);
  // side entrance
  caja(XD, XD + 0.06, 0, 2.35, 2.1, 3.5, 'metal', MARCO);
  caja(XD + 0.06, XD + 0.1, 0.05, 2.25, 2.2, 3.05, 'metal', OLIVA);
  ventana('der', 3.1, 3.45, 0.1, 2.25, XD + 0.06, { vidrio: 0x6d7573, marco: MARCO, grosor: 0.04, saliente: 0.03 });
  caja(XD + 0.1, XD + 0.14, 1.0, 1.25, 2.93, 2.98, 'metal', 0xb8b2a0);
  // side ground floor windows
  persiana('der', 4.8, 6.6, 0.92, 2.25, XD, [0.9], true);
  persiana('der', 7.6, 10.9, 0.92, 2.25, XD, [1.1, 2.2], true);
  persiana('der', 13.6, 15.8, 0.92, 2.25, XD, [1.1], true);

  // ---------- rear wing ----------
  caja(0.2, 6.7, 0, 4.85, ZB, 25.4, 'liso', BLANCO);
  caja(0.2, 6.78, 4.85, 5.1, ZB, 25.5, 'concreto', PIEDRA);
  techo(0.35, 6.6, 19.15, 25.3, 5.115, 'concreto', 0x8f8a84);
  persiana('fondo', 0.9, 3.0, 3.5, 4.7, 25.4, [1.05], false);
  persiana('fondo', 3.9, 6.0, 3.5, 4.7, 25.4, [1.05], false);
  persiana('fondo', 0.9, 3.0, 0.92, 2.25, 25.4, [1.05], false);
  caja(4.3, 5.4, 0, 2.2, 25.4, 25.46, 'metal', OLIVA);
  persiana('der', 22.0, 24.2, 3.5, 4.7, 6.7, [1.1], false);
  persiana('der', 22.0, 24.2, 0.92, 2.25, 6.7, [1.1], false);

  // single-storey faceted bay at the back
  const P = [[7.0, 19.0], [8.65, 20.75], [10.2, 21.05], [11.9, 20.65], [13.2, 19.0]];
  const HB = 2.9;
  for (let i = 0; i < 4; i++) {
    const [xa, za] = P[i], [xb, zb] = P[i + 1];
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L, nz = dx / L;
    const q = (t, y, o) => [xa + dx * t + nx * o, y, za + dz * t + nz * o];
    cuad(q(0, 0, 0), q(1, 0, 0), q(1, HB, 0), q(0, HB, 0), 'liso', BLANCO);
    cuad(q(0.1, 0.45, 0.02), q(0.9, 0.45, 0.02), q(0.9, 2.4, 0.02), q(0.1, 2.4, 0.02), 'metal', MARCO);
    cuad(q(0.15, 0.53, 0.035), q(0.48, 0.53, 0.035), q(0.48, 2.32, 0.035), q(0.15, 2.32, 0.035), 'vidrio', VID);
    cuad(q(0.52, 0.53, 0.035), q(0.85, 0.53, 0.035), q(0.85, 2.32, 0.035), q(0.52, 2.32, 0.035), 'vidrio', VID);
    cuad(q(0, 2.62, 0.03), q(1, 2.62, 0.03), q(1, HB, 0.03), q(0, HB, 0.03), 'concreto', PIEDRA);
  }
  cuad([7.0, HB, 19.0], [8.65, HB, 20.75], [10.2, HB, 21.05], [10.2, HB, 19.0], 'concreto', 0x8f8a84);
  cuad([10.2, HB, 19.0], [10.2, HB, 21.05], [11.9, HB, 20.65], [13.2, HB, 19.0], 'concreto', 0x8f8a84);
  // upper rear windows above the bay
  persiana('fondo', 7.5, 9.7, 3.5, 4.7, ZB, [1.1], false);
  persiana('fondo', 10.6, 12.7, 3.5, 4.7, ZB, [1.05], false);

  // ---------- water tanks on the roof ----------
  function tanque(cx, cz, r, y0, y1) {
    const n = 16;
    const pt = (i, y, k) => {
      const t = i * 2 * Math.PI / n;
      return [cx + Math.cos(t) * r * k, y, cz + Math.sin(t) * r * k];
    };
    for (let i = 0; i < n; i++) {
      cuad(pt(i, y0, 0.93), pt(i + 1, y0, 0.93), pt(i + 1, y1, 1), pt(i, y1, 1), 'liso', 0xdfe2e1);
      cuad(pt(i, y1 - 0.1, 1.05), pt(i + 1, y1 - 0.1, 1.05), pt(i + 1, y1, 1.05), pt(i, y1, 1.05), 'liso', 0xc9cecd);
      cuad(pt(i, y1, 1.05), pt(i + 1, y1, 1.05), pt(i + 1, y1 + 0.1, 0.15), pt(i, y1 + 0.1, 0.15), 'liso', 0xe6e8e7);
    }
    const c = r * 0.16;
    caja(cx - c, cx + c, y1, y1 + 0.13, cz - c, cz + c, 'liso', 0xd5d8d7);
  }
  caja(1.8, 4.45, 6.3, 6.8, 5.1, 6.4, 'concreto', 0xa7a29a);
  tanque(2.45, 5.75, 0.55, 6.78, 7.95);
  tanque(3.75, 5.75, 0.55, 6.78, 7.95);

  // ---------- TV antenna ----------
  caja(1.38, 1.42, 6.3, 8.65, 5.68, 5.72, 'metal', 0x6b6e70);
  caja(0.75, 2.05, 8.4, 8.43, 5.685, 5.715, 'metal', 0x7b7e80);
  for (let i = 0; i < 6; i++) {
    const x = 0.8 + i * 0.24, l = 0.45 - i * 0.045;
    caja(x - 0.01, x + 0.01, 8.405, 8.425, 5.7 - l, 5.7 + l, 'metal', 0x7b7e80);
  }
  caja(1.05, 1.75, 8.0, 8.03, 5.685, 5.715, 'metal', 0x7b7e80);
}
