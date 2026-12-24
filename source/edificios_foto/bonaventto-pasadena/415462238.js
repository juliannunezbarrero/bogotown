export const medidas = { ancho: 12.7, fondo: 11.9, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.7, D = 11.9, H = 5.0; // H: plane of the recessed house facade
  const blanco = 0xe9ebee, blanco2 = 0xdfe2e6, linea = 0xc3c8ce, gris = 0xb4b8bb;
  const verde = 0x1d4a38, verdeOsc = 0x143528, verdeTecho = 0x5f9270;
  const negro = 0x1c1e20, marco = 0xd9dcde, vidrio = 0xa9b2b8;

  // ---------- Main two-storey house, behind the front yard ----------
  caja(0, W, 0, 5.3, H, D, 'liso', blanco);
  // projecting roof slab and fascia
  caja(0, W, 5.25, 5.62, H - 0.6, D, 'liso', blanco2);
  caja(0, W, 5.62, 5.72, H - 0.66, D, 'liso', gris);
  techo(0.15, W - 0.15, H - 0.45, D - 0.15, 5.735, 'concreto', 0x9a9c9b);

  // upper floor windows
  const vs = [[1.3, 4.4, 4], [6.1, 8.9, 4], [10.0, 12.15, 3]];
  const y0 = 3.55, y1 = 4.95;
  for (const v of vs) {
    ventana('frente', v[0], v[1], y0, y1, H, {vidrio, marco, nx: v[2], ny: 1});
    caja(v[0] - 0.08, v[1] + 0.08, y0 - 0.1, y0, H - 0.1, H + 0.02, 'liso', blanco2);
  }
  // horizontal siding joints, interrupted at the windows
  for (let i = 0; i < 9; i++) {
    const y = 2.92 + i * 0.26;
    if (y > y0 - 0.14 && y < y1 + 0.05) {
      let a = 0.02;
      for (const v of vs) {
        pano('frente', a, v[0] - 0.09, y, y + 0.02, H - 0.012, 'liso', linea);
        a = v[1] + 0.09;
      }
      pano('frente', a, W - 0.02, y, y + 0.02, H - 0.012, 'liso', linea);
    } else {
      pano('frente', 0.02, W - 0.02, y, y + 0.02, H - 0.012, 'liso', linea);
    }
  }
  // ground floor facing the yard
  ventana('frente', 1.3, 4.4, 0.9, 2.3, H, {vidrio, marco, nx: 4, ny: 1});
  ventana('frente', 6.1, 8.3, 0.9, 2.3, H, {vidrio, marco, nx: 3, ny: 1});
  caja(9.6, 10.7, 0.05, 2.25, H - 0.05, H + 0.05, 'liso', 0x5b3b28);
  // downpipes
  caja(12.42, 12.52, 0, 5.3, H - 0.1, H + 0.02, 'metal', gris);
  caja(0.12, 0.22, 0, 5.3, H - 0.1, H + 0.02, 'metal', gris);

  // back facade
  const vb = [[1.2, 3.4], [5.2, 7.4], [9.3, 11.5]];
  for (const v of vb) {
    ventana('fondo', v[0], v[1], 3.55, 4.9, D - 0.07, {vidrio, marco, nx: 3, ny: 1, saliente: 0.06});
    pano('fondo', v[0], v[1], 3.55, 4.9, D + 0.0, 'vidrio', vidrio);
  }

  // chimney with tapered cap
  caja(5.0, 5.7, 5.7, 6.2, 6.6, 7.3, 'liso', blanco);
  const b = [[4.92, 6.52], [5.78, 6.52], [5.78, 7.38], [4.92, 7.38]];
  const t = [[5.2, 6.8], [5.5, 6.8], [5.5, 7.1], [5.2, 7.1]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([b[i][0], 6.18, b[i][1]], [b[j][0], 6.18, b[j][1]],
         [t[j][0], 6.52, t[j][1]], [t[i][0], 6.52, t[i][1]], 'liso', blanco2);
  }
  caja(5.2, 5.5, 6.15, 6.7, 6.8, 7.1, 'liso', gris);

  // ---------- Walled front yard ----------
  caja(0, W, 0, 0.05, 0.05, H, 'concreto', 0x99978f);
  caja(0, 0.2, 0, 2.85, 0, H, 'liso', blanco);
  caja(W - 0.2, W, 0, 2.85, 0, H, 'liso', blanco2);
  caja(0, 0.24, 2.85, 2.91, 1.5, H - 0.02, 'liso', gris);
  caja(W - 0.24, W, 2.85, 2.91, 1.5, H - 0.02, 'liso', gris);

  // street front: piers and lintel
  const g0 = 0.35, g1 = 8.3, p0 = 9.4, p1 = 10.5, top = 2.52;
  caja(0, g0, 0, top, 0, 0.3, 'liso', blanco);
  caja(g1, p0, 0, top, 0, 0.3, 'liso', blanco);
  caja(p1, W, 0, top, 0, 0.3, 'liso', blanco);
  caja(0, W, top, 2.92, 0, 0.3, 'liso', blanco);

  // recessed green garage door with embossed panels
  caja(g0, g1, 0, top, 0.12, 0.22, 'metal', verde);
  rejilla(g0 + 0.1, g1 - 0.1, 0.15, top - 0.1, 18, 6, (a, c, d, e) => {
    caja(a + 0.05, c - 0.05, d + 0.05, e - 0.05, 0.085, 0.13, 'metal', 0x245a43);
  });
  for (let i = 0; i <= 4; i++) {
    const x = g0 + (g1 - g0) * i / 4;
    const a = Math.max(g0, x - 0.025), c = Math.min(g1, x + 0.025);
    caja(a, c, 0, top, 0.07, 0.13, 'metal', verdeOsc);
  }
  caja(g0, g1, top - 0.06, top, 0.06, 0.13, 'metal', verdeOsc);
  caja(g0, g1, 0, 0.08, 0.06, 0.13, 'metal', verdeOsc);

  // pedestrian door
  caja(p0, p1, 0, top, 0.12, 0.22, 'metal', verde);
  rejilla(p0 + 0.06, p1 - 0.06, 0.15, top - 0.1, 2, 6, (a, c, d, e) => {
    caja(a + 0.05, c - 0.05, d + 0.05, e - 0.05, 0.085, 0.13, 'metal', 0x245a43);
  });
  caja(p1 - 0.14, p1 - 0.08, 1.0, 1.2, 0.04, 0.13, 'metal', 0xb8b8b0);

  // address lettering on the lintel
  aviso('frente', 2.9, 5.7, 2.59, 2.85, -0.015, 'CALLE 106 A No 48-21', {fondo: blanco, tinta: 0x25282b});

  // sloping green roof over the entrance
  const zr = 1.5, yr = 3.42;
  inclinado(0, W, 2.94, -0.08, yr, zr, 'liso', verdeTecho);
  caja(0, W, 2.86, 2.94, -0.08, 0.05, 'liso', verdeTecho);
  caja(0, W, 2.7, yr - 0.02, zr - 0.1, zr, 'liso', verdeTecho);
  techo(0.2, W - 0.2, 0.3, zr - 0.1, 2.8, 'liso', blanco2);
  for (const x of [0, W]) {
    cuad([x, 2.84, 0], [x, 2.96, 0], [x, yr, zr], [x, 2.84, zr], 'liso', verdeTecho);
  }
  // posts carrying the rear edge of the entrance roof
  for (const x of [4.4, 8.7]) caja(x, x + 0.12, 0, 2.75, zr - 0.11, zr, 'metal', verdeOsc);

  // electric fence on the side walls
  for (const x of [0.08, W - 0.12]) {
    for (const z of [1.55, 3.2, 4.85]) {
      caja(x, x + 0.04, 2.88, 3.85, z, z + 0.04, 'metal', negro);
    }
    for (let k = 0; k < 5; k++) {
      const y = 3.05 + k * 0.18;
      caja(x + 0.012, x + 0.026, y, y + 0.014, 1.55, 4.89, 'metal', 0x4a4d50);
    }
  }
  // corner tripod post above the garage
  caja(0.3, 0.35, 2.95, 4.1, 0.55, 0.6, 'metal', negro);
  cuad([0.32, 4.0, 0.57], [0.36, 4.0, 0.57], [0.94, 3.1, 0.57], [0.9, 3.1, 0.57], 'metal', negro);
  cuad([0.31, 4.0, 0.57], [0.34, 4.0, 0.57], [0.34, 3.3, 1.25], [0.31, 3.3, 1.25], 'metal', negro);
}
