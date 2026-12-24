export const medidas = { ancho: 20.1, fondo: 38.6, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1;
  const BRICK = 0x9d6148, BRICK2 = 0x8c523c, WHITE = 0xd5d3ca, DARK = 0x25282a, SLAB = 0x34363a;
  const ROOF = 0x77736b, CONC = 0x6f695f;
  const glass = [0x8d9a9f, 0x737f85, 0xa3abab, 0x65727a, 0x959f9f];
  const tops = [3.5, 6.15, 8.8, 11.4, 14.0]; // window heads, storeys 1 to 5
  const H = 1.5;
  const BODY = 15.0;

  // ---------- Massing ----------
  caja(0, W, 0, BODY, 0.7, 14, 'ladrillo', BRICK);
  caja(2.5, W - 2.5, 0, BODY, 14, 22, 'ladrillo', BRICK);   // between the light wells
  caja(0, W, 0, BODY, 22, 30, 'ladrillo', BRICK);
  caja(2.5, W - 2.5, 0, BODY, 30, 38.5, 'ladrillo', BRICK); // rear wing

  // Brick end piers
  caja(0, 0.5, 0, 15.9, 0, 1.6, 'ladrillo', BRICK2);
  caja(19.5, W, 0, 15.9, 0, 1.6, 'ladrillo', BRICK2);
  caja(0, 0.5, 15.9, 15.98, 0, 1.6, 'concreto', CONC);
  caja(19.5, W, 15.9, 15.98, 0, 1.6, 'concreto', CONC);

  // White recessed wall sections
  caja(3.5, 5.9, 0, BODY, 0.6, 0.7, 'liso', WHITE);
  caja(10.0, 10.45, 0, BODY, 0.45, 0.7, 'liso', WHITE);
  caja(14.0, 16.4, 0, BODY, 0.6, 0.7, 'liso', WHITE);

  // ---------- Projecting brick bays ----------
  const bays = [
    { a: 0.5, b: 3.5, f: [0.5, 0.5], l: false, r: true },
    { a: 5.9, b: 10.0, f: [0.13, 0.45, 0.42], l: true, r: true },
    { a: 10.45, b: 14.0, f: [0.13, 0.42, 0.45], l: true, r: true },
    { a: 16.4, b: 19.5, f: [0.12, 0.73, 0.15], l: true, r: false }
  ];
  bays.forEach((c, n) => {
    const ia = c.l ? c.a + 0.07 : c.a;
    const ib = c.r ? c.b - 0.07 : c.b;
    // dark core that carries the glazing
    caja(ia, ib, 0, 16.3, 0.1, 0.7, 'liso', DARK);
    // brick bands
    caja(c.a, c.b, 0, tops[0] - H, 0, 0.7, 'ladrillo', BRICK);
    for (let k = 0; k < 5; k++) {
      const y0 = tops[k];
      const y1 = k < 4 ? tops[k + 1] - H : 15.3;
      caja(c.a, c.b, y0, y1, 0, 0.7, 'ladrillo', BRICK);
      caja(c.a, c.b, y0 - 0.05, y0 + 0.05, -0.03, 0.7, 'liso', DARK);
      caja(c.a, c.b, y1 - 0.04, y1 + 0.03, -0.03, 0.7, 'liso', 0x4a3d36);
    }
    // glazing, floor by floor
    for (let k = 0; k < 5; k++) {
      const y1 = tops[k] - 0.05, y0 = tops[k] - H + 0.03;
      let x = ia;
      c.f.forEach((fr, q) => {
        const x2 = x + (ib - ia) * fr;
        const v = k === 0 ? 0x4d585d : glass[(k * 2 + n + (fr < 0.2 ? 1 : 0)) % 5];
        ventana('frente', x, x2, y0, y1, 0.1, { vidrio: v, marco: DARK, grosor: 0.06 });
        x = x2;
      });
      if (c.l) ventana('izq', 0.12, 0.6, y0, y1, ia, { vidrio: glass[1], marco: DARK, grosor: 0.05, saliente: 0.04 });
      if (c.r) ventana('der', 0.12, 0.6, y0, y1, ib, { vidrio: glass[1], marco: DARK, grosor: 0.05, saliente: 0.04 });
    }
    // penthouse glazing over the top brick band
    ventana('frente', ia, ib, 15.33, 16.3, 0.1, {
      vidrio: n === 2 ? 0xa9b0b0 : 0x69757b, marco: DARK, grosor: 0.07, nx: n === 2 ? 5 : 3, ny: 1
    });
    if (c.l) ventana('izq', 0.12, 0.7, 15.33, 16.3, ia, { vidrio: 0x69757b, marco: DARK, saliente: 0.04 });
    if (c.r) ventana('der', 0.12, 0.7, 15.33, 16.3, ib, { vidrio: 0x69757b, marco: DARK, saliente: 0.04 });
  });
  // Pale horizontal bars on the third bay's penthouse
  caja(10.52, 13.93, 15.62, 15.67, 0.03, 0.12, 'metal', 0xc9cbc8);
  caja(10.52, 13.93, 15.94, 15.99, 0.03, 0.12, 'metal', 0xc9cbc8);

  // ---------- Windows in the white recesses ----------
  for (let k = 0; k < 5; k++) {
    const y1 = tops[k], y0 = tops[k] - H;
    const v = k === 0 ? 0x4d585d : glass[(k + 1) % 5];
    ventana('frente', 3.55, 4.75, y0, y1, 0.6, { vidrio: v, marco: DARK });
    ventana('frente', 4.75, 5.2, y0, y1, 0.6, { vidrio: 0x59666d, marco: DARK });
    ventana('frente', 14.4, 14.85, y0, y1, 0.6, { vidrio: 0x59666d, marco: DARK });
    ventana('frente', 14.85, 16.35, y0, y1, 0.6, { vidrio: v, marco: DARK });
    caja(3.5, 5.25, y0 - 0.06, y0, 0.5, 0.62, 'liso', 0x55534e);
    caja(14.35, 16.4, y0 - 0.06, y0, 0.5, 0.62, 'liso', 0x55534e);
  }

  // ---------- Penthouse and roof ----------
  caja(0.5, 19.5, BODY, 16.0, 0.7, 9, 'liso', 0xb9b5ab);
  [[3.5, 5.9], [14.0, 16.4]].forEach(r => {
    ventana('frente', r[0] + 0.03, r[1] - 0.03, 15.05, 15.95, 0.7, { vidrio: 0x7d898e, marco: DARK, nx: 2 });
    caja(r[0], r[1], 15.97, 16.12, 0.4, 1.2, 'liso', SLAB);
    for (let i = 0; i < 8; i++) { // tile edge
      const x = r[0] + 0.05 + i * 0.3;
      caja(x, x + 0.16, 16.12, 16.18, 0.4, 1.2, 'liso', 0x4b4541);
    }
  });
  // Roof slabs over the bays
  caja(0.5, 3.6, 16.28, 16.46, -0.06, 4, 'liso', SLAB);
  caja(5.8, 14.1, 16.28, 16.46, -0.06, 4, 'liso', SLAB);
  caja(16.3, 19.6, 16.28, 16.46, -0.06, 4, 'liso', SLAB);
  // Upper volumes under those slabs
  caja(0.5, 3.5, 16.0, 16.28, 0.7, 3.9, 'liso', DARK);
  caja(5.9, 14.0, 16.0, 16.28, 0.7, 3.9, 'liso', DARK);
  caja(16.4, 19.5, 16.0, 16.28, 0.7, 3.9, 'liso', DARK);
  techo(0.5, 19.5, 0.7, 9, 16.02, 'concreto', 0x6d5c50);
  // Rear side of the penthouse
  rejilla(0.8, 19.3, 15.15, 15.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9, { vidrio: 0x69757b, marco: DARK, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });

  // Chimney
  caja(9.8, 11.1, 15.5, 17.6, 2.6, 3.8, 'concreto', CONC);
  caja(9.68, 11.22, 17.6, 17.78, 2.48, 3.92, 'concreto', 0x5a554e);
  caja(10.0, 10.9, 17.78, 17.9, 2.8, 3.6, 'concreto', 0x4a4641);

  // Flat roof and parapets
  techo(0, W, 9, 14, 15.02, 'concreto', ROOF);
  techo(2.5, W - 2.5, 14, 22, 15.02, 'concreto', ROOF);
  techo(0, W, 22, 30, 15.02, 'concreto', ROOF);
  techo(2.5, W - 2.5, 30, 38.5, 15.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, BODY, 15.5, z0, z1, 'ladrillo', BRICK);
    caja(x0, x1, 15.5, 15.56, z0, z1, 'concreto', 0x8d877c);
  };
  [0, 1].forEach(s => {
    const m = (a, b, z0, z1) => s ? par(W - b, W - a, z0, z1) : par(a, b, z0, z1);
    m(0, 0.2, 1.6, 14);
    m(0.2, 2.7, 13.8, 14);
    m(2.5, 2.7, 14, 22);
    m(0.2, 2.7, 22, 22.2);
    m(0, 0.2, 22, 30);
    m(0.2, 2.7, 29.8, 30);
    m(2.5, 2.7, 30, 38.5);
  });
  par(2.7, W - 2.7, 38.3, 38.5);
  // Stair and lift head
  caja(8, 12, BODY, 17.2, 16, 20, 'ladrillo', BRICK);
  caja(7.9, 12.1, 17.2, 17.35, 15.9, 20.1, 'concreto', CONC);
  pano('frente', 9.5, 10.4, 15.05, 17.0, 15.98, 'metal', 0x4a4d4f);

  // ---------- Light wells, rear wing and back ----------
  for (let k = 0; k < 5; k++) {
    const y1 = tops[k], y0 = tops[k] - 1.35;
    const o = { vidrio: glass[k], marco: DARK, nx: 2 };
    [[15, 16.8], [19.2, 21]].forEach(z => {
      ventana('izq', z[0], z[1], y0, y1, 2.5, o);
      ventana('der', z[0], z[1], y0, y1, W - 2.5, o);
    });
    [[31.2, 33.2], [35.2, 37.2]].forEach(z => {
      ventana('izq', z[0], z[1], y0, y1, 2.5, o);
      ventana('der', z[0], z[1], y0, y1, W - 2.5, o);
    });
    ventana('fondo', 0.6, 2.0, y0, y1, 30, o);
    ventana('fondo', W - 2.0, W - 0.6, y0, y1, 30, o);
    rejilla(2.9, W - 2.9, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 38.5, { vidrio: glass[(i + k) % 5], marco: DARK, nx: 3 });
    }, { margenX: 0.45, margenY: 0 });
    // concrete floor line at the back
    pano('fondo', 2.5, W - 2.5, y1 + 0.35, y1 + 0.55, 38.52, 'concreto', 0xaaa398);
  }
  // Rear door
  pano('fondo', 9.55, 10.55, 0, 1.9, 38.53, 'metal', 0x3a3d3f);

  // ---------- Front garden wall and black fence ----------
  caja(0, W, 0, 0.08, -1.45, 0.7, 'concreto', 0x7d786e);
  caja(0, W, 0, 0.85, -1.45, -1.2, 'ladrillo', BRICK2);
  caja(0, W, 0.85, 0.93, -1.48, -1.17, 'concreto', 0x6e5a4e);
  for (let i = 0; i < 17; i++) {
    const x = 0.55 + i * 1.14;
    pano('frente', x, x + 0.75, 0.2, 0.5, -1.465, 'liso', 0x1f1d1c);
  }
  baranda('frente', 0.05, W - 0.05, 0.93, -1.32, { alto: 1.45, color: 0x17181a, cada: 0.17 });
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * (W - 0.12) / 8;
    caja(x, x + 0.08, 0.9, 2.5, -1.37, -1.28, 'metal', 0x17181a);
  }
}
