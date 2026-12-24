export const medidas = { ancho: 17.0, fondo: 27.6, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa4604a, BR2 = 0x92503c, BRD = 0x7c4636, WH = 0xd3cec2, CO = 0xa39e90, COD = 0x7b776c;
  const FR = 0x2a2624, GL = 0x93a1a8, RAIL = 0x24211f, ROOF = 0x77736c;
  const X0 = 0.08, X1 = 13.9, ZF = 1.2, ZC = 2.1, ZB = 27.5, CX = 6.95;
  const SOF = 2.7, SLAB = 3.2, TER = 11.95, TOP = 14.9;

  // vertical cylinder
  const cil = (cx, cz, r, y0, y1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
    }
  };
  // horizontal surface seen from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- Main volumes ----------
  caja(X0, X1, 0, SOF, 6.5, ZB, 'concreto', 0xc2bdb1);
  caja(X0, X1, SLAB, TER, ZC, ZB, 'ladrillo', BR);
  caja(3.5, 10.4, TER, TOP, ZC, 2.7, 'ladrillo', BR);
  caja(X0, X1, TER, TOP, 2.7, ZB, 'ladrillo', BR);

  // slab over the open ground floor: brick course and pale band
  caja(X0, X1, SOF, 2.88, ZF - 0.04, ZB, 'ladrillo', BR2);
  caja(X0, X1, 2.88, SLAB, ZF - 0.06, ZB, 'concreto', WH);
  bajo(X0, X1, ZF - 0.06, 6.5, SOF - 0.005, 'liso', 0xb9b4a8);
  aviso('frente', 10.8, 12.95, 2.92, 3.16, ZF - 0.075, 'CALLE 93A Nº 9A-53', { fondo: WH, tinta: 0x2b2927 });

  // ---------- Ground floor ----------
  caja(X0, 0.33, 0, SOF, 1.5, 6.5, 'concreto', 0xcac5b9);
  caja(13.65, X1, 0, SOF, 2.4, 6.5, 'concreto', 0xcac5b9);
  caja(13.2, X1, 0, SOF, 1.4, 2.4, 'concreto', WH);
  cil(CX - 1.3, 2.05, 0.36, 0, SOF, 14, 'liso', 0xdcd8cd);
  cil(CX + 1.3, 2.05, 0.36, 0, SOF, 14, 'liso', 0xdcd8cd);
  // entrance
  caja(8.9, 10.75, 0, 2.45, 6.35, 6.5, 'liso', 0x8c3b2a);
  ventana('frente', 9.1, 10.55, 0.4, 2.3, 6.35, { vidrio: 0x9fb0ae, marco: 0x7d3022, nx: 6, ny: 6, grosor: 0.05 });
  caja(11.0, 11.5, 0, 2.5, 6.3, 6.5, 'concreto', 0xb5afa2);
  pano('frente', 5.0, 6.2, 0, 2.3, 6.48, 'liso', 0x3a3431);
  ventana('frente', 6.6, 8.5, 0.1, 2.3, 6.5, { vidrio: 0x4c565a, marco: FR, nx: 3 });
  // attached brick planters and steps
  caja(4.0, 8.4, 0, 0.85, 0.2, 1.95, 'ladrillo', BR);
  caja(4.2, 8.2, 0.85, 1.15, 0.4, 1.75, 'liso', 0x4d6b35);
  caja(0.1, 2.6, 0, 0.75, 1.2, 2.6, 'ladrillo', BR);
  caja(0.3, 2.4, 0.75, 1.0, 1.4, 2.4, 'liso', 0x4d6b35);
  for (let i = 0; i < 4; i++)
    caja(2.6, 4.0, i * 0.16, (i + 1) * 0.16, 1.2 + i * 0.3, 2.6, 'ladrillo', BR2);

  // ---------- Front brick screen with deep openings ----------
  const bands = [[SLAB, 3.7], [5.5, 6.45], [8.25, 9.2], [11.0, TER]];
  for (const b of bands) caja(X0, X1, b[0], b[1], ZF, ZC, 'ladrillo', BR);

  const ops = [[0.92, 3.35], [4.3, 5.3], [5.95, 7.95], [8.6, 9.6], [10.55, 12.98]];
  const rows = [[3.7, 5.5], [6.45, 8.25], [9.2, 11.0]];

  const concretoCurvo = (y0, y1, h) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -1 + 2 * i / n, b = -1 + 2 * (i + 1) / n;
      const za = 1.55 + 0.5 * a * a, zb = 1.55 + 0.5 * b * b;
      cuad([CX + a * h, y0, za], [CX + b * h, y0, zb], [CX + b * h, y1, zb], [CX + a * h, y1, za], 'concreto', CO);
    }
    caja(CX - 0.02, CX + 0.02, y0, y1, 1.53, 1.6, 'liso', 0x6f6b62);
  };
  const barras = (a0, a1, y) => {
    caja(a0, a1, y + 0.32, y + 0.37, 1.32, 1.37, 'metal', RAIL);
    caja(a0, a1, y + 0.62, y + 0.68, 1.31, 1.38, 'metal', RAIL);
  };

  for (const r of rows) {
    const y0 = r[0], y1 = r[1];
    let x = X0;
    for (const o of ops) {
      caja(x, o[0], y0, y1, ZF, ZC, 'ladrillo', BR);
      x = o[1];
    }
    caja(x, X1, y0, y1, ZF, ZC, 'ladrillo', BR);
    ops.forEach((o, i) => {
      bajo(o[0], o[1], ZF, ZC, y1 - 0.004, 'ladrillo', BRD);
      pano('frente', o[0] - 0.05, o[1] + 0.05, y1, y1 + 0.22, ZF - 0.008, 'ladrillo', BR2);
      pano('frente', o[0], o[1], y0 - 0.1, y0, ZF - 0.008, 'ladrillo', BR2);
      if (i === 0 || i === 4) {
        caja(o[0], o[1], y0, y1, 1.85, ZC, 'liso', FR);
        ventana('frente', o[0] + 0.04, o[1] - 0.04, y0 + 0.03, y1 - 0.04, 1.85, { vidrio: GL, marco: FR, nx: 2, ny: 1 });
        barras(o[0], o[1], y0);
      } else if (i === 2) {
        concretoCurvo(y0, y1, 1.0);
      } else {
        const w0 = i === 1 ? o[0] + 0.04 : o[0] + 0.32;
        pano('frente', o[0], o[1], y0, y1, ZC - 0.01, 'ladrillo', BRD);
        ventana('frente', w0, w0 + 0.64, y0 + 0.03, y1 - 0.25, ZC - 0.01, { vidrio: 0x66747c, marco: FR, nx: 2 });
      }
    });
  }

  // ---------- Fifth floor: central loggia with curved parapet ----------
  const LT = 13.6;
  caja(3.5, 4.3, TER, LT, ZF, ZC, 'ladrillo', BR);
  caja(9.6, 10.4, TER, LT, ZF, ZC, 'ladrillo', BR);
  const hi = d => 15.2 + Math.sqrt(6.45 * 6.45 - d * d) - 5.45;
  const lo = d => Math.abs(d) >= 1.1999 ? LT : LT + Math.sqrt(1.825 * 1.825 - d * d) - 1.375;
  const ds = [];
  for (let i = 0; i < 5; i++) ds.push(-3.45 + 2.25 * i / 5);
  for (let i = 0; i < 10; i++) ds.push(-1.2 + 2.4 * i / 10);
  for (let i = 0; i <= 5; i++) ds.push(1.2 + 2.25 * i / 5);
  for (let i = 0; i < ds.length - 1; i++) {
    const a = ds[i], b = ds[i + 1], xa = CX + a, xb = CX + b;
    const la = lo(a), lb = lo(b), ha = hi(a), hb = hi(b);
    cuad([xa, la, ZF], [xb, lb, ZF], [xb, hb, ZF], [xa, ha, ZF], 'ladrillo', BR);
    cuad([xa, la, ZC], [xb, lb, ZC], [xb, hb, ZC], [xa, ha, ZC], 'ladrillo', BR);
    cuad([xa, ha, ZF], [xb, hb, ZF], [xb, hb, ZC], [xa, ha, ZC], 'ladrillo', BRD);
    cuad([xa, la, ZF], [xb, lb, ZF], [xb, lb, ZC], [xa, la, ZC], 'ladrillo', BRD);
    // coping course following the curve
    cuad([xa, ha - 0.2, ZF - 0.01], [xb, hb - 0.2, ZF - 0.01], [xb, hb, ZF - 0.01], [xa, ha, ZF - 0.01], 'ladrillo', BR2);
    if (Math.abs((a + b) / 2) < 1.2) {
      cuad([xa, la, ZF - 0.02], [xb, lb, ZF - 0.02], [xb, lb + 0.12, ZF - 0.02], [xa, la + 0.12, ZF - 0.02], 'concreto', 0xbdb8aa);
      cuad([xa, la + 0.12, ZF - 0.01], [xb, lb + 0.12, ZF - 0.01], [xb, lb + 0.32, ZF - 0.01], [xa, la + 0.32, ZF - 0.01], 'ladrillo', BR2);
    }
  }
  for (const x of [3.5, 10.4])
    cuad([x, LT, ZF], [x, LT, ZC], [x, 15.2, ZC], [x, 15.2, ZF], 'ladrillo', BR);
  concretoCurvo(TER, 14.12, 1.12);
  cil(CX - 1.32, 1.5, 0.21, TER, LT, 12, 'liso', 0xdcd8cd);
  cil(CX + 1.32, 1.5, 0.21, TER, LT, 12, 'liso', 0xdcd8cd);
  for (const w of [4.34, 8.92])
    ventana('frente', w, w + 0.64, TER + 0.03, 13.35, ZC, { vidrio: 0x66747c, marco: FR, nx: 2 });
  pano('frente', 4.3, 9.6, TER - 0.1, TER, ZF - 0.008, 'ladrillo', BR2);

  // ---------- Fifth floor: side terraces ----------
  const terraza = (a0, a1, ext, w0, w1, e0, e1) => {
    caja(a0, a1, TER, 12.1, ZF, ZF + 0.25, 'ladrillo', BR2);
    ventana('frente', w0, w1, 12.05, 13.6, 2.7, { vidrio: 0xa9b7bf, marco: FR, nx: 3 });
    caja(e0, e1, 13.75, 14.3, 1.95, 2.7, 'concreto', COD);
    bajo(e0, e1, 1.95, 2.7, 13.745, 'concreto', 0x68645b);
    for (const h of [12.36, 12.62]) {
      caja(a0, a1, h, h + 0.05, ZF + 0.03, ZF + 0.08, 'metal', RAIL);
      caja(ext, ext + 0.05, h, h + 0.05, ZF + 0.03, 2.7, 'metal', RAIL);
    }
    for (let i = 0; i <= 3; i++) {
      const x = a0 + (a1 - a0 - 0.05) * i / 3;
      caja(x, x + 0.05, 12.1, 12.66, ZF + 0.03, ZF + 0.08, 'metal', RAIL);
    }
  };
  terraza(X0, 3.5, X0, 0.8, 3.3, 0.6, 3.5);
  terraza(10.4, X1, X1 - 0.05, 10.6, 13.1, 10.4, 13.3);

  // ---------- Right rear wing ----------
  const WX = 16.8, WT = 14.2;
  caja(X1, WX, 0, SOF, 7.85, 17.1, 'concreto', 0xc2bdb1);
  caja(X1, WX, SOF, SLAB, 7.85, 17.1, 'concreto', WH);
  caja(X1, WX, SLAB, WT, 7.85, 17.1, 'ladrillo', BR);
  techo(X1, WX, 7.85, 17.1, WT + 0.01, 'concreto', ROOF);
  const sills = [3.7, 6.45, 9.2, 11.95];
  for (const s of sills) {
    ventana('frente', 14.4, 16.4, s, s + 1.75, 7.85, { vidrio: GL, marco: FR, nx: 2 });
    caja(14.3, 16.5, s - 0.14, s, 7.72, 7.85, 'concreto', COD);
    for (const z of [9.0, 13.4])
      ventana('der', z, z + 2.2, s, s + 1.7, WX, { vidrio: GL, marco: FR, nx: 2 });
    ventana('fondo', 14.5, 16.2, s, s + 1.6, 17.1, { vidrio: GL, marco: FR, nx: 2 });
  }

  // ---------- Sides: blank party walls at the front, modest windows behind ----------
  for (const s of sills) {
    for (const z of [12.0, 17.0, 22.0])
      ventana('izq', z, z + 1.4, s + 0.2, s + 1.6, X0, { vidrio: GL, marco: FR, nx: 2 });
    for (const z of [19.2, 23.2])
      ventana('der', z, z + 1.8, s + 0.1, s + 1.6, X1, { vidrio: GL, marco: FR, nx: 2 });
  }

  // ---------- Back ----------
  rejilla(0.6, 13.4, 3.3, 14.3, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y0 + 2.15, ZB, { vidrio: GL, marco: FR, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  for (const x of [1.2, 5.2, 9.4])
    ventana('fondo', x, x + 2.8, 0.2, 2.3, ZB, { vidrio: 0x7d8a90, marco: FR, nx: 3 });

  // ---------- Roof ----------
  techo(X0, X1, 2.7, ZB, TOP + 0.01, 'concreto', ROOF);
  techo(3.5, 10.4, ZC, 2.7, TOP + 0.01, 'concreto', ROOF);
  caja(X0, X0 + 0.22, TOP, TOP + 0.25, 2.7, ZB, 'ladrillo', BRD);
  caja(X1 - 0.22, X1, TOP, TOP + 0.25, 2.7, ZB, 'ladrillo', BRD);
  caja(X0 + 0.22, X1 - 0.22, TOP, TOP + 0.25, ZB - 0.22, ZB, 'ladrillo', BRD);
  caja(X0 + 0.22, 3.5, TOP, TOP + 0.12, 2.7, 2.95, 'ladrillo', BRD);
  caja(10.4, X1 - 0.22, TOP, TOP + 0.12, 2.7, 2.95, 'ladrillo', BRD);
  caja(10.4, 11.7, TOP, 15.4, 3.1, 7.0, 'ladrillo', BR2);
  caja(5.2, 8.8, TOP, 16.7, 12.5, 16.5, 'ladrillo', BR);
  techo(5.2, 8.8, 12.5, 16.5, 16.71, 'concreto', ROOF);
  // round metal flue on the left
  cil(0.95, 4.6, 0.24, TOP, 16.8, 12, 'metal', 0x4b4a48);
  cil(0.95, 4.6, 0.34, 16.7, 17.25, 12, 'metal', 0x3b3a39);
  caja(0.71, 1.19, 17.2, 17.3, 4.36, 4.84, 'metal', 0x3b3a39);
}
