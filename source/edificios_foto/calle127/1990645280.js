export const medidas = { ancho: 105.4, fondo: 76.9, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x979ba0, GRIS2 = 0x8b8f95, BASE = 0x9a5d47, ROJO = 0x8a3f36;
  const OSC = 0x39343a, OSC2 = 0x4a4346, CUB = 0x6d6d6c, REM = 0xa9acaf;
  const VID = 0x4a565e, VCLARO = 0x8d979c, MARCO = 0xd4d6d6, NEGRO = 0x2a2a2c;
  const N = 8, HP = 2.65, Y0 = 0.9, ROOF = Y0 + N * HP;
  const X0 = 0.15, X1 = 105.25, AT = 13, REC = (X1 - X0 - 4 * AT) / 3;
  const ZB = 12, ZF = 23;
  const zt = [0.1, 1.2, 0.1, 1.2];
  const ht = [23.1, 24.2, 23.1, 24.2];
  const tx = i => X0 + i * (AT + REC);
  const fy = j => Y0 + j * HP;

  // economical window: light frame plus glass pane
  const simple = (cara, a0, a1, y0, y1, p) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'liso', MARCO);
    pano(cara, a0, a1, y0, y1, p + s * 0.045, 'vidrio', VID);
  };
  const pretil = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.22, 'concreto', REM);
    caja(x0, x1, y, y + h, z1 - 0.22, z1, 'concreto', REM);
    caja(x0, x0 + 0.22, y, y + h, z0 + 0.22, z1 - 0.22, 'concreto', REM);
    caja(x1 - 0.22, x1, y, y + h, z0 + 0.22, z1 - 0.22, 'concreto', REM);
  };

  // ---------- long recessed bar ----------
  caja(X0, X1, 0, ROOF, ZB, ZF, 'ladrillo', GRIS);
  techo(X0 + 0.2, X1 - 0.2, ZB + 0.2, ZF - 0.2, ROOF + 0.03, 'concreto', CUB);
  pretil(X0, X1, ZB, ZF, ROOF, 0.7);

  // ---------- four projecting towers with dark vertical slit ----------
  for (let i = 0; i < 4; i++) {
    const a = tx(i), b = a + AT, z = zt[i], h = ht[i];
    const s0 = a + 6, s1 = a + 7.4;
    caja(a, s0, 0, h, z, ZB, 'ladrillo', GRIS);
    caja(s1, b, 0, h, z, ZB, 'ladrillo', GRIS);
    caja(s0, s1, 0, h - 0.5, z + 0.6, ZB, 'liso', OSC);
    // brick plinth
    caja(a, s0, 0, 1.7, z - 0.07, z, 'ladrillo', BASE);
    caja(s1, b, 0, 1.7, z - 0.07, z, 'ladrillo', BASE);
    caja(s0, s1, 0, 0.8, z - 0.07, z + 0.6, 'ladrillo', BASE);
    // coping
    caja(a, s0, h, h + 0.15, z, ZB, 'concreto', REM);
    caja(s1, b, h, h + 0.15, z, ZB, 'concreto', REM);
    techo(a + 0.3, s0 - 0.3, z + 0.3, ZB - 0.3, h + 0.18, 'concreto', CUB);
    techo(s1 + 0.3, b - 0.3, z + 0.3, ZB - 0.3, h + 0.18, 'concreto', CUB);
    // small windows inside the slit
    for (let j = 0; j < N; j++) {
      const y = fy(j);
      pano('frente', s0 + 0.3, s1 - 0.3, y + 1.05, y + 2.15, z + 0.57, 'liso', MARCO);
      pano('frente', s0 + 0.37, s1 - 0.37, y + 1.12, y + 2.08, z + 0.54, 'vidrio', VCLARO);
    }
    // windows on the flanks
    const flancos = [];
    if (i > 0) flancos.push(['izq', a]);
    if (i < 3) flancos.push(['der', b]);
    for (const [cara, p] of flancos) {
      for (let j = 0; j < N; j++) {
        const y = fy(j);
        ventana(cara, 2.7, 4.1, y + 1.0, y + 2.2, p, {vidrio: VID, marco: NEGRO});
        ventana(cara, 6.0, 7.5, y + 1.0, y + 2.2, p, {vidrio: VID, marco: NEGRO});
      }
      if (cara === 'izq') caja(p - 0.06, p, 0, 1.7, z, 9, 'ladrillo', BASE);
      else caja(p, p + 0.06, 0, 1.7, z, 9, 'ladrillo', BASE);
    }
    // rooftop stair and tank room
    const rx = i % 2 ? a + 1.2 : a + 7.9;
    const top = i % 2 ? 26.4 : 25.4;
    caja(rx, rx + 4.2, h + 0.1, top, 5.5, ZB + 3, 'ladrillo', GRIS2);
    pano('frente', rx + 0.5, rx + 3.7, h + 0.8, top - 0.45, 5.47, 'vidrio', VID);
  }
  // outer end walls
  for (let j = 0; j < N; j++) {
    const y = fy(j);
    for (const c of [3, 7.5, 13.5, 18.5]) {
      simple('izq', c, c + 1.4, y + 1.0, y + 2.2, X0);
      simple('der', c, c + 1.4, y + 1.0, y + 2.2, X1);
    }
  }

  // ---------- recessed courts: balcony stacks and window wall ----------
  for (let r = 0; r < 3; r++) {
    const a = tx(r) + AT, b = tx(r + 1);
    const zb = 9;
    // dark balcony stack beside the left tower
    const l0 = a, l1 = a + 3.5;
    // dark stack with red brick pier beside the right tower
    const r0 = b - 3.9, r1 = b - 1.3;
    caja(l0, l1, 0, ROOF + 0.4, zb, ZB, 'liso', OSC);
    caja(r0, r1, 0, ROOF + 0.4, zb, ZB, 'liso', OSC);
    caja(r1, b, 0, ROOF + 0.9, zb - 0.3, ZB, 'ladrillo', ROJO);

    for (let j = 0; j < N; j++) {
      const y = fy(j);
      const claro = (j + r) % 3 === 0 ? 0xb4b8b8 : VCLARO;
      caja(l0, l1 + 0.1, y - 0.1, y + 0.42, zb - 0.3, zb, 'liso', OSC2);
      caja(r0 - 0.1, r1, y - 0.1, y + 0.42, zb - 0.3, zb, 'liso', OSC2);
      if (j === N - 1) {
        // open top-floor balconies
        pano('frente', l0 + 0.3, l1 - 0.2, y + 0.45, y + 2.3, zb - 0.03, 'vidrio', VID);
        pano('frente', r0 + 0.2, r1 - 0.2, y + 0.45, y + 2.3, zb - 0.03, 'vidrio', VID);
        baranda('frente', l0 + 0.1, l1, y + 0.42, zb - 0.22, {alto: 0.75, color: NEGRO, vidrio: 0x6f7a80});
        baranda('frente', r0, r1 - 0.1, y + 0.42, zb - 0.22, {alto: 0.75, color: NEGRO, vidrio: 0x6f7a80});
      } else {
        ventana('frente', l0 + 0.2, l1 - 0.12, y + 0.5, y + 2.4, zb, {vidrio: claro, marco: MARCO, nx: 3});
        ventana('frente', r0 + 0.12, r1 - 0.12, y + 0.5, y + 2.4, zb, {vidrio: VCLARO, marco: MARCO, nx: 2});
      }
      // side returns of the balcony glazing
      pano('der', zb + 0.3, ZB - 0.4, y + 0.6, y + 2.3, l1 + 0.02, 'vidrio', VID);
      pano('izq', zb + 0.3, ZB - 0.4, y + 0.6, y + 2.3, r0 - 0.02, 'vidrio', VID);

      // window rhythm: large, small, large, large
      const portal = r === 1 && j === 0;
      ventana('frente', l1 + 0.8, l1 + 2.3, y + 1.0, y + 2.25, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
      if (!portal) {
        simple('frente', l1 + 3.0, l1 + 3.7, y + 1.4, y + 2.15, ZB);
        ventana('frente', l1 + 5.0, l1 + 6.6, y + 1.0, y + 2.25, ZB, {vidrio: VCLARO, marco: MARCO, nx: 2});
      }
      ventana('frente', r0 - 2.1, r0 - 0.7, y + 1.0, y + 2.25, ZB, {vidrio: VID, marco: NEGRO});
    }
    caja(l1, r0, 0, 1.7, ZB - 0.06, ZB, 'ladrillo', BASE);

    // entrance porch in the central court
    if (r === 1) {
      const p0 = l1 + 2.8, p1 = l1 + 6.8;
      caja(p0, p1, 0, 3.0, 10.6, ZB, 'ladrillo', BASE);
      caja(p0 - 0.3, p1 + 0.3, 3.0, 3.25, 9.8, ZB, 'concreto', REM);
      ventana('frente', p0 + 0.6, p1 - 0.6, 0.1, 2.6, 10.6, {vidrio: VID, marco: NEGRO, nx: 3});
    }

    // low brick wall and iron fence closing the court
    const zf = 2.2;
    caja(a, b, 0, 0.95, zf, zf + 0.25, 'ladrillo', BASE);
    baranda('frente', a + 0.05, b - 0.05, 0.95, zf + 0.12, {alto: 1.9, color: NEGRO, cada: 0.9});
  }

  // ---------- rear wings ----------
  const alas = [[8, 20, 76.75], [84, 96, 50]];
  const HW = ROOF - 0.3;
  for (const [a, b, z1] of alas) {
    caja(a, b, 0, HW, ZF, z1, 'ladrillo', GRIS2);
    techo(a + 0.2, b - 0.2, ZF + 0.2, z1 - 0.2, HW + 0.03, 'concreto', CUB);
    caja(a, a + 0.22, HW, HW + 0.7, ZF, z1, 'concreto', REM);
    caja(b - 0.22, b, HW, HW + 0.7, ZF, z1, 'concreto', REM);
    caja(a + 0.22, b - 0.22, HW, HW + 0.7, z1 - 0.22, z1, 'concreto', REM);
    caja(a + 3.5, b - 3.5, HW, HW + 2.8, z1 - 14, z1 - 8, 'ladrillo', GRIS);
    caja(a - 0.06, a, 0, 1.7, ZF, z1, 'ladrillo', BASE);
    caja(b, b + 0.06, 0, 1.7, ZF, z1, 'ladrillo', BASE);
    caja(a, b, 0, 1.7, z1, z1 + 0.06, 'ladrillo', BASE);
    const n = Math.floor((z1 - ZF) / 4.4);
    const paso = (z1 - ZF) / n;
    for (let j = 0; j < N; j++) {
      const y = fy(j);
      for (let k = 0; k < n; k++) {
        const c = ZF + (k + 0.5) * paso;
        const w = k % 3 === 1 ? 0.45 : 0.8;
        simple('izq', c - w, c + w, y + 1.0, y + 2.15, a);
        simple('der', c - w, c + w, y + 1.0, y + 2.15, b);
      }
      simple('fondo', a + 2, a + 3.6, y + 1.0, y + 2.15, z1);
      simple('fondo', b - 3.6, b - 2, y + 1.0, y + 2.15, z1);
    }
  }

  // ---------- rear face of the bar ----------
  for (let k = 0; k < 24; k++) {
    const c = X0 + (k + 0.5) * (X1 - X0) / 24;
    const w = k % 3 === 1 ? 0.45 : 0.8;
    let tapado = false;
    for (const [a, b] of alas) if (c + w > a - 0.3 && c - w < b + 0.3) tapado = true;
    if (tapado) continue;
    for (let j = 0; j < N; j++) {
      simple('fondo', c - w, c + w, fy(j) + 1.0, fy(j) + 2.15, ZF);
    }
  }
  caja(X0, 7.9, 0, 1.7, ZF, ZF + 0.06, 'ladrillo', BASE);
  caja(20.1, 83.9, 0, 1.7, ZF, ZF + 0.06, 'ladrillo', BASE);
  caja(96.1, X1, 0, 1.7, ZF, ZF + 0.06, 'ladrillo', BASE);
}
