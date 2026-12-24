export const medidas = { ancho: 25, fondo: 39.4, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcdb88f, BEIGE2 = 0xc2aa7e, JUNTA = 0x9f8b66, OSC = 0x34322f;
  const VID = 0x6f7f88, VOSC = 0x3d474d, MURO = 0x9a8a76, MURO2 = 0x85786a, LINEA = 0xcfc4ac;
  const F0 = 4.3, H = 2.7, ZB = 29, PASO = 0.5;
  const piso = i => F0 + H * i;

  // ---------- Base: curved retaining wall and podium ----------
  caja(0, 20.2, 0, F0, 12, 34, 'concreto', MURO);
  caja(4.5, 20.2, 0, F0, 5.8, 12, 'concreto', MURO);
  caja(20.2, 25, 0, F0, 4.5, 34, 'concreto', MURO);
  const P = [[0,12],[2,8.6],[4.5,5.8],[7.5,3.6],[10.8,1.6],[14,0],[18.4,0],[20.2,1.6],[20.2,4.5]];
  const WT = 4.6;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i], b = P[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L, oz = -dx / L; // outward direction
    const q = (t, o, y) => [a[0] + dx * t + ox * o, y, a[1] + dz * t + oz * o];
    cuad(q(0,0,0), q(1,0,0), q(1,0,WT), q(0,0,WT), 'concreto', MURO);
    cuad(q(0,-0.3,F0), q(1,-0.3,F0), q(1,-0.3,WT), q(0,-0.3,WT), 'concreto', MURO2);
    cuad(q(0,0,WT), q(1,0,WT), q(1,-0.3,WT), q(0,-0.3,WT), 'concreto', MURO2);
    if (i < 7) cuad([a[0],F0,a[1]], [b[0],F0,b[1]], [b[0],F0,12], [a[0],F0,12], 'concreto', 0x8d8478);
    // dark coping and pale joints
    cuad(q(0,0.02,WT-0.08), q(1,0.02,WT-0.08), q(1,0.02,WT), q(0,0.02,WT), 'concreto', 0x5f594f);
    cuad(q(0,0.015,3.72), q(1,0.015,3.72), q(1,0.015,3.75), q(0,0.015,3.75), 'liso', LINEA);
    const nj = Math.max(1, Math.round(L / 1.5));
    for (let k = 0; k < nj; k++) {
      const t = (k + 0.04) / nj, w = 0.025 / L;
      cuad(q(t,0.015,0), q(t+w,0.015,0), q(t+w,0.015,WT-0.08), q(t,0.015,WT-0.08), 'liso', LINEA);
    }
    // barred slot windows
    if (i === 2 || i === 4 || i === 5) {
      const t0 = i === 5 ? 0.1 : 0.2, t1 = i === 5 ? 0.92 : 0.82, y0 = 2.65, y1 = 3.3;
      cuad(q(t0,0.02,y0), q(t1,0.02,y0), q(t1,0.02,y1), q(t0,0.02,y1), 'vidrio', 0x23272a);
      const n = i === 5 ? 10 : 9, bw = 0.07 / L;
      for (let k = 0; k <= n; k++) {
        const t = t0 + (t1 - t0 - bw) * k / n;
        cuad(q(t,0.07,y0), q(t+bw,0.07,y0), q(t+bw,0.07,y1), q(t,0.07,y1), 'concreto', 0xa5a39d);
        cuad(q(t,0.02,y0), q(t,0.07,y0), q(t,0.07,y1), q(t,0.02,y1), 'concreto', 0x7f7d78);
      }
      for (const y of [y0 - 0.06, y1]) {
        cuad(q(t0,0.07,y), q(t1,0.07,y), q(t1,0.07,y+0.06), q(t0,0.07,y+0.06), 'concreto', 0x8f8c85);
        cuad(q(t0,0,y+0.06), q(t1,0,y+0.06), q(t1,0.07,y+0.06), q(t0,0.07,y+0.06), 'concreto', 0x8f8c85);
      }
    }
    // number plaque on the chamfer
    if (i === 6) {
      cuad(q(0.42,0.04,3.1), q(0.78,0.04,3.1), q(0.78,0.04,3.65), q(0.42,0.04,3.65), 'metal', 0x4a4640);
      cuad(q(0.46,0.05,3.16), q(0.74,0.05,3.16), q(0.74,0.05,3.59), q(0.46,0.05,3.59), 'metal', 0x6d675d);
    }
    // iron fence
    if (i >= 2) {
      const nb = Math.max(2, Math.round(L / 0.32));
      for (let k = 0; k < nb; k++) {
        const c = q((k + 0.5) / nb, -0.15, 0);
        caja(c[0]-0.015, c[0]+0.015, WT, 6.55, c[2]-0.015, c[2]+0.015, 'metal', 0x2a2827);
      }
      for (const y of [4.8, 6.2])
        cuad(q(0,-0.15,y), q(1,-0.15,y), q(1,-0.15,y+0.04), q(0,-0.15,y+0.04), 'metal', 0x2a2827);
    }
  }
  // street name sign
  caja(15.75, 16.75, 3.85, 4.22, -0.04, 0, 'metal', 0x1f4f50);
  aviso('frente', 15.77, 16.73, 3.87, 4.2, -0.05, 'Carrera 7', {fondo: 0x1f5a5a, tinta: 0xffffff});
  // terrace planter wall and flower boxes
  caja(13.6, 18.3, F0, 4.95, 0.45, 0.95, 'concreto', MURO2);
  const jard = [[13.8, 14.4, 0xa8703a], [14.9, 16.2, 0x33343a], [16.9, 17.6, 0x9a4a35]];
  for (const j of jard) {
    caja(j[0], j[1], 4.95, 5.2, 0.5, 0.88, 'liso', j[2]);
    caja(j[0]+0.05, j[1]-0.05, 5.2, 5.36, 0.55, 0.83, 'liso', 0x5a7a3c);
  }

  // ---------- Garage ----------
  caja(20.2, 24.6, 2.9, 4.4, 3, 4.5, 'concreto', 0xb09c78);
  rejilla(20.2, 24.6, 2.9, 4.4, 7, 9, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5) % 4 < 2)
      pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 2.985, 'concreto', (i + j) % 2 ? 0xc6b28c : 0x94815f);
  }, {});
  caja(20.2, 24.6, 4.4, 4.48, 2.95, 4.5, 'concreto', 0x6a6256);
  caja(24.6, 25, 0, 5, 0, 12, 'concreto', MURO);
  caja(24.57, 25, 5, 5.08, 0, 12, 'concreto', 0x5f594f);
  for (let z = 1; z < 4.5; z += 1.2) pano('izq', z, z + 0.03, 0, 5, 24.585, 'liso', LINEA);
  caja(20.5, 24.3, 0, 2.9, 4.4, 4.5, 'metal', 0x292523);
  for (let k = 0; k < 17; k++) {
    const x = 20.6 + k * 0.22;
    caja(x, x + 0.07, 0.95, 2.6, 4.34, 4.4, 'metal', 0x453d38);
  }
  for (const y of [0.05, 0.85, 2.6]) caja(20.5, 24.3, y, y + 0.1, 4.32, 4.4, 'metal', 0x3a332f);
  pano('frente', 22.38, 22.42, 0, 2.9, 4.31, 'metal', 0x151312);
  caja(22.1, 22.6, 2.62, 2.85, 4.29, 4.4, 'liso', 0xc9c6bd);

  // ---------- Stepped, staggered apartment tower ----------
  const cuerpos = [
    { x0: 0.5,  x1: 3.9,  z: 11.75, tipo: 0 },
    { x0: 3.9,  x1: 7.4,  z: 9.5,   tipo: 1 },
    { x0: 7.4,  x1: 10.8, z: 7.25,  tipo: 2 },
    { x0: 10.8, x1: 20.5, z: 5,     tipo: 3 }
  ];
  const op = { vidrio: VID, marco: OSC, grosor: 0.06 };
  for (const c of cuerpos) {
    const main = c.tipo === 3;
    const bx0 = c.x0 + 0.25, bx1 = main ? c.x1 - 0.25 : c.x1 + 0.25;
    const wx1 = main ? bx1 : c.x1;

    // recessed terrace storey
    const zg = c.z + 1;
    caja(bx0, bx1, F0, piso(1) - 0.3, zg, ZB - 0.1, 'liso', BEIGE2);
    ventana('frente', bx0 + 0.1, wx1 - 0.1, F0 + 0.1, piso(1) - 0.4, zg,
      { vidrio: VID, marco: OSC, nx: main ? 7 : 3 });

    for (let i = 1; i <= 8; i++) {
      const zf = c.z + PASO * (i - 1);
      const yb = piso(i) - 0.3, yt = i === 8 ? piso(i) + 0.3 : piso(i) + 0.75;
      // stone band with dark coping
      caja(c.x0, c.x1, yb, yt, zf, ZB, 'liso', (i + c.tipo) % 3 === 0 ? 0xc8b187 : BEIGE);
      caja(c.x0 - 0.05, main ? c.x1 + 0.05 : c.x1, yt, yt + 0.09, zf - 0.07, zf + 0.6, 'metal', OSC);
      const nj = main ? 8 : 3;
      for (let k = 1; k < nj; k++) {
        const x = c.x0 + (c.x1 - c.x0) * k / nj;
        pano('frente', x - 0.012, x + 0.012, yb, yt, zf - 0.012, 'liso', JUNTA);
      }
      if (i === 8) continue;

      const y0 = yt + 0.09, y1 = piso(i + 1) - 0.3, zw = zf + 0.55, zl = zf + 2;
      // xa = end of the open loggia (bx0 when the floor is fully glazed)
      let xa = bx0;
      if (main && i === 3) xa = bx1;
      else if (main && i === 4) xa = c.x0 + 5.9;
      else if (main && i === 5) xa = c.x0 + 5.2;
      else if ((c.tipo === 1 || c.tipo === 2) && i === 3) xa = bx1;

      if (xa > bx0) {
        caja(bx0, xa, yt, y1, zl, ZB - 0.1, 'liso', 0xa8956f);
        ventana('frente', bx0 + 0.15, Math.min(xa, wx1) - 0.15, y0, y1 - 0.1, zl,
          { vidrio: VOSC, marco: OSC, nx: main ? 4 : 2 });
        caja(bx0, bx0 + 0.1, yt, y1, zw, zw + 0.1, 'metal', OSC);
        if (main && i === 3) {
          caja(bx0 + 0.5, bx0 + 0.56, yt, y1, zw, zw + 0.08, 'metal', OSC);
          caja(bx1 - 0.1, bx1, yt, y1, zw, zw + 0.1, 'metal', OSC);
          caja(bx1 - 0.6, bx1 - 0.54, yt, y1, zw, zw + 0.08, 'metal', OSC);
        }
        if (main && i === 4) baranda('frente', bx0, xa, y0, zf + 0.3, { alto: 0.25, color: OSC, cada: 0.3 });
        if (main && i === 5) {
          for (let k = 0; k < 9; k++) {
            const x = bx0 + 0.15 + k * 0.53;
            caja(x, x + 0.5, yt, y0 + 0.24 + (k * 7 % 4) * 0.06, zf + 0.62, zf + 1, 'liso', k % 2 ? 0x4c6233 : 0x5d7040);
          }
        }
      }
      if (xa < bx1) {
        caja(xa, bx1, yt, y1, zw, ZB - 0.1, 'liso', BEIGE2);
        const corte = wx1 - (main ? 1.1 : 0.8);
        const v = c.tipo < 2 && i < 3 ? VOSC : VID;
        ventana('frente', xa + 0.03, corte, y0, y1 - 0.03, zw,
          { vidrio: v, marco: OSC, grosor: 0.06, nx: main && xa === bx0 ? 2 : 1 });
        ventana('frente', corte, wx1 - 0.03, y0, y1 - 0.03, zw,
          { vidrio: v, marco: OSC, grosor: 0.06, nx: 2 });
        if (xa === bx0) ventana('izq', zw + 0.03, zw + 1.35, y0, y1 - 0.03, bx0, op);
        if (main) ventana('der', zw + 0.03, zw + 1.35, y0, y1 - 0.03, bx1, op);
      }

      // left flank
      if (c.tipo === 0) {
        for (const z of [17.2, 21, 24.8])
          ventana('izq', z, z + 2.4, y0, y1 - 0.03, bx0, { vidrio: VID, marco: OSC, nx: 2 });
      }
      // right flank
      if (main && i >= 2) {
        for (const z of [12.5, 17.5, 23])
          ventana('der', z, z + 2, y0, y1 - 0.03, bx1, { vidrio: VID, marco: OSC, nx: 2 });
      }
      // rear
      const n = main ? 3 : 1, w = (wx1 - bx0) / n;
      for (let k = 0; k < n; k++)
        ventana('fondo', bx0 + w * k + 0.3, bx0 + w * (k + 1) - 0.3, y0, y1 - 0.05, ZB - 0.1,
          { vidrio: VID, marco: OSC, nx: 2 });
    }

    // roof
    const yr = piso(8) + 0.3, zr = c.z + PASO * 7;
    techo(c.x0, c.x1, zr + 0.6, ZB, yr + 0.015, 'concreto', 0x8d8a82);
    caja(c.x0, c.x1, yr, yr + 0.09, ZB - 0.3, ZB, 'metal', OSC);
    if (c.tipo === 0) caja(c.x0, c.x0 + 0.3, yr, yr + 0.09, zr + 0.6, ZB - 0.3, 'metal', OSC);
    if (main) caja(c.x1 - 0.3, c.x1, yr, yr + 0.09, zr + 0.6, ZB - 0.3, 'metal', OSC);
  }
  // lift housing and flue
  const yr = piso(8) + 0.3;
  caja(11.5, 15.5, yr, 27.8, 18, 23, 'liso', BEIGE2);
  caja(11.4, 15.6, 27.8, 27.9, 17.9, 23.1, 'concreto', 0x6f6b64);
  caja(9.4, 10.2, yr, 27.5, 13.5, 14.5, 'concreto', 0x9a9589);

  // ---------- Low entrance wing on the right ----------
  caja(20.2, 23, F0, 9.8, 9, 17, 'liso', BEIGE);
  caja(20.2, 23.06, 9.8, 9.92, 8.93, 17.05, 'metal', OSC);
  pano('frente', 20.5, 23, 6.95, 6.99, 8.985, 'liso', JUNTA);
  pano('frente', 21.4, 21.43, F0, 9.8, 8.985, 'liso', JUNTA);
  ventana('frente', 21.75, 22.7, 7.3, 9.0, 9, { vidrio: 0x30363a, marco: OSC, nx: 4, ny: 3 });
  ventana('frente', 21.75, 22.7, F0 + 0.02, 6.5, 9, { vidrio: 0x30363a, marco: OSC, nx: 4, ny: 2 });
  ventana('der', 11, 12.6, 7.4, 8.9, 23, { vidrio: VID, marco: OSC, nx: 2 });
  ventana('der', 11, 12.6, 4.9, 6.4, 23, { vidrio: VID, marco: OSC, nx: 2 });
}
