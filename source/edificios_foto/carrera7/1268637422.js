export const medidas = { ancho: 23.0, fondo: 65.1, alto: 35.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa87f5d, LAD2 = 0xb58c68, BEI = 0xb8ad9d, OSC = 0x2b2c2f;
  const VID = 0x4b5b64, VCL = 0x9fabad, VOS = 0x28323a, BAL = 0x9fb8bb;
  const PB = 3.2, H = 2.95;
  const fl = i => PB + H * i;
  const yPH = fl(9);               // penthouse floor
  const X0 = 3.3, X1 = 22.55, ZF = 1.6, ZA = 22;

  // ---------- FRONT TOWER ----------
  caja(X0, X1, 0, yPH, ZF, ZA, 'ladrillo', LAD);

  // ground floor
  caja(3.3, 22.5, 2.85, 3.2, -0.6, ZF, 'metal', OSC);
  caja(3.3, 3.9, 0, 2.85, 0.3, ZF, 'ladrillo', LAD);
  caja(14.2, 14.8, 0, 2.85, 0.3, ZF, 'ladrillo', LAD);
  caja(21.9, 22.5, 0, 2.85, 0.3, ZF, 'ladrillo', LAD);
  rejilla(4, 14.1, 0.25, 2.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VOS, marco: OSC, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  rejilla(14.9, 21.8, 0.25, 2.75, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VOS, marco: OSC, nx: 2});
  }, {margenX: 0.12, margenY: 0});

  // main facade, nine typical floors
  for (let i = 0; i < 9; i++) {
    const y = fl(i), alto = i === 8;
    const yb = y + 0.85, yt = y + 2.55;
    // left half: deep brick bands (the top one is beige)
    caja(3.15, 14.6, y - (i ? 0.4 : 0), yb, 0.4, ZF, alto ? 'concreto' : 'ladrillo', alto ? BEI : LAD2);
    // recessed balcony at the corner
    ventana('frente', 3.7, 5.8, yb, yt - 0.05, ZF, {vidrio: VOS, marco: OSC, nx: 2});
    baranda('frente', 3.25, 5.95, yb, 0.5, {alto: 0.35, color: 0x8d9698, vidrio: BAL});
    // enclosed bay
    caja(6.0, 14.6, yb, yt, 0.75, ZF, 'liso', 0x55534f);
    if (i >= 2 && i <= 7) {
      ventana('frente', 6.1, 9.9, yb + 0.05, yt - 0.05, 0.75,
        {vidrio: i === 3 ? VOS : VCL, marco: OSC, nx: 3});
      pano('frente', 10.1, 14.5, yb + 0.03, yt - 0.03, 0.73, 'vidrio', VOS);
      for (let k = 0; k < 5; k++) {
        const s = yb + 0.12 + k * 0.32;
        caja(10.05, 14.55, s, s + 0.13, 0.55, 0.75, 'metal', k % 2 ? 0x6b7073 : 0x8b9092);
      }
    } else {
      ventana('frente', 6.1, 10.2, yb + 0.05, yt - 0.05, 0.75, {vidrio: VCL, marco: OSC, nx: 3});
      ventana('frente', 10.4, 14.5, yb + 0.05, yt - 0.05, 0.75, {vidrio: alto ? VCL : VID, marco: OSC, nx: 3});
    }
    // right half: projecting beige balconies with glass balustrades
    caja(14.6, 22.1, y - (i ? 0.55 : 0.2), y + 0.25, -0.7, ZF, 'concreto', BEI);
    baranda('frente', 14.7, 22.0, y + 0.25, -0.6, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
    baranda('der', -0.6, 1.55, y + 0.25, 22.0, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
    baranda('izq', -0.6, 0.4, y + 0.25, 14.7, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
    ventana('frente', 14.8, 18.2, y + 0.27, y + 2.35, ZF, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', 18.4, 21.8, y + 0.27, y + 2.35, ZF, {vidrio: VID, marco: OSC, nx: 2});
  }

  // right side: brick piers and three window columns
  caja(X1, 22.85, 0, yPH, 9.5, 10.9, 'ladrillo', LAD2);
  caja(X1, 22.85, 0, yPH, 14.0, 15.2, 'ladrillo', LAD2);
  caja(X1, 22.85, 0, fl(7), 19.4, 20.8, 'ladrillo', LAD2);
  // left side piers
  caja(3.05, X0, 0, yPH, 7.4, 8.6, 'ladrillo', LAD2);
  caja(3.05, X0, 0, yPH, 12.4, 13.6, 'ladrillo', LAD2);
  caja(3.05, X0, 0, yPH, 18.6, 20.0, 'ladrillo', LAD2);
  for (let i = 0; i < 9; i++) {
    const a = fl(i) + 0.75, b = fl(i) + 2.45;
    const o = {vidrio: VID, marco: OSC, saliente: 0.05};
    const w = {vidrio: i % 3 === 1 ? VCL : VID, marco: OSC, saliente: 0.05, nx: 2};
    ventana('der', 7.2, 8.8, a, b, X1, o);
    ventana('der', 11.5, 13.3, a, b, X1, o);
    ventana('der', 15.7, 18.9, a, b, X1, w);
    ventana('izq', 5.0, 6.5, a, b, X0, o);
    ventana('izq', 9.7, 11.3, a, b, X0, o);
    ventana('izq', 14.5, 17.6, a, b, X0, w);
  }
  // beige bands on the upper floors of the wide bay
  for (let i = 7; i < 9; i++) {
    caja(X1, 22.72, fl(i) - 0.4, fl(i) + 0.65, 15.2, ZA, 'concreto', BEI);
  }
  // ground floor of the sides, with the side entrance
  ventana('izq', 9.0, 12.0, 0.1, 2.6, X0, {vidrio: VOS, marco: OSC, nx: 3});
  ventana('izq', 14.2, 18.0, 0.6, 2.6, X0, {vidrio: VOS, marco: OSC, nx: 2});
  caja(3.05, X0, 2.8, 3.1, 1.6, ZA, 'metal', OSC);
  caja(X1, 22.87, 2.8, 3.1, 1.6, ZA, 'metal', OSC);

  // ---------- PENTHOUSE ----------
  caja(3.1, 22.75, yPH - 0.4, yPH + 0.7, 0.3, ZA, 'concreto', BEI);
  caja(3.6, 22.2, yPH + 0.7, 32.7, 1.1, 21.4, 'liso', 0x3a3c40);
  rejilla(3.7, 22.1, yPH + 0.75, 32.6, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.1, {vidrio: i % 2 ? VID : VOS, marco: OSC, nx: 2});
  }, {margenX: 0.05, margenY: 0});
  rejilla(1.4, 21.2, yPH + 0.75, 32.6, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, 22.2, {vidrio: i % 2 ? VID : VOS, marco: OSC, nx: 2});
    ventana('izq', a0, a1, y0, y1, 3.6, {vidrio: i % 2 ? VOS : VID, marco: OSC, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  ventana('fondo', 6, 20, yPH + 0.75, 32.6, 21.4, {vidrio: VID, marco: OSC, nx: 5});
  // roof slab, parapet and lift housing
  caja(3.1, 22.75, 32.7, 33.15, 0.3, ZA, 'concreto', BEI);
  caja(3.1, 22.75, 33.15, 33.75, 0.3, 0.6, 'concreto', BEI);
  caja(3.1, 22.75, 33.15, 33.75, 21.7, ZA, 'concreto', BEI);
  caja(3.1, 3.4, 33.15, 33.75, 0.6, 21.7, 'concreto', BEI);
  caja(22.45, 22.75, 33.15, 33.75, 0.6, 21.7, 'concreto', BEI);
  techo(3.4, 22.45, 0.6, 21.7, 33.17, 'concreto', 0x8e8a83);
  caja(10, 15, 33.15, 35.2, 9, 15, 'concreto', 0xa39a8c);

  // ---------- CURVED REAR WING, stepping down to the back ----------
  const izqL = (z0, z1) => z1 <= 41.1 ? 2.5 + z1 / 41.1 + 0.06 : 3.5 - 0.1683 * (z0 - 41.1) + 0.06;
  const derL = z1 => z1 <= 30.1 ? 22.8 : 22.88 - 0.1343 * (z1 - 30.1);
  const tramos = [
    [22, 26, 9], [26, 30, 9], [30, 35.5, 8], [35.5, 41, 8],
    [41, 46, 7], [46, 51, 7], [51, 56, 7], [56, 61.8, 7]
  ];
  tramos.forEach(([z0, z1, n], t) => {
    const l = izqL(z0, z1), r = derL(z1), li = l + 0.3, ri = r - 0.9, top = fl(n);
    caja(li, ri, 0, top, z0, z1, 'ladrillo', LAD);
    // brick piers between bays
    caja(ri, r, 0, top, z0, z0 + 0.7, 'ladrillo', LAD2);
    caja(l, li, 0, top, z0, z0 + 0.8, 'ladrillo', LAD2);
    if (t === tramos.length - 1) {
      caja(ri, r, 0, top, z1 - 0.7, z1, 'ladrillo', LAD2);
      caja(l, li, 0, top, z1 - 0.8, z1, 'ladrillo', LAD2);
    }
    // ground floor
    ventana('der', z0 + 1, z1 - 0.8, 0.4, 2.6, ri, {vidrio: VOS, marco: OSC});
    ventana('izq', z0 + 1.2, z1 - 1, 0.6, 2.6, li, {vidrio: VOS, marco: OSC});
    for (let i = 0; i < n; i++) {
      const y = fl(i), claro = i >= n - 2;
      const m = claro ? 'concreto' : 'ladrillo', c = claro ? BEI : LAD2;
      // right: recessed balconies behind continuous bands
      caja(ri, r - 0.05, y - 0.4, y + 0.6, z0 + 0.7, z1, m, c);
      pano('der', z0 + 0.7, z1, y + 0.6, y + 1.05, r - 0.12, 'vidrio', BAL);
      const o = {vidrio: (i + t) % 3 ? VOS : VID, marco: OSC};
      if (t < 4) o.nx = 2;
      ventana('der', z0 + 0.8, z1 - 0.15, y + 0.62, y + 2.45, ri, o);
      // left: wide windows between piers
      caja(l + 0.1, li, y - 0.4, y + 0.75, z0 + 0.8, z1, m, c);
      const q = {vidrio: (i + t) % 4 ? VID : VCL, marco: OSC};
      if (t < 4) q.nx = 2;
      ventana('izq', z0 + 1.0, z1 - 0.4, y + 0.78, y + 2.45, li, q);
    }
    // terrace slab and glass balustrades
    caja(l, r, top - 0.4, top + 0.15, z0, z1, 'concreto', BEI);
    techo(l + 0.1, r - 0.1, z0, z1, top + 0.17, 'concreto', 0x948f87);
    baranda('der', z0, z1, top + 0.15, r - 0.1, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
    baranda('izq', z0, z1, top + 0.15, l + 0.1, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
  });
  // glazed set-back walls facing the terraces
  ventana('fondo', 6, 19.5, fl(8) + 0.25, fl(8) + 2.4, 30, {vidrio: VID, marco: OSC, nx: 5});
  ventana('fondo', 6, 18.5, fl(7) + 0.25, fl(7) + 2.4, 41, {vidrio: VID, marco: OSC, nx: 5});

  // ---------- BACK FACADE ----------
  for (let i = 0; i < 7; i++) {
    const y = fl(i);
    ventana('fondo', 3.0, 5.6, y + 0.8, y + 2.4, 61.8, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 8.0, 10.6, y + 0.8, y + 2.4, 61.8, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 13.0, 15.6, y + 0.8, y + 2.4, 61.8, {vidrio: VID, marco: OSC, nx: 2});
  }
  ventana('fondo', 8.4, 10.2, 0.05, 2.4, 61.8, {vidrio: VOS, marco: OSC, nx: 2});
  baranda('fondo', 1.2, 18.4, fl(7) + 0.15, 61.65, {alto: 0.95, color: 0x8d9698, vidrio: BAL});
}
