export const medidas = { ancho: 17, fondo: 13.3, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a4a35, CO = 0x8f897a, CO2 = 0x7f7a6d, MA = 0xd9d8d2, NE = 0x2b2d30;
  const V1 = 0x8d9a9e, V2 = 0xa9b0ae, V3 = 0x59666b;
  const X0 = 0.7, X1 = 16.3, ZB = 13.2;

  // box with a visible underside
  const volado = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    const y = y0 + 0.005;
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, CO2);
  };
  // window with one narrow sash: lado 0 = at a0, 1 = at a1, 2 = both
  const vent = (cara, a0, a1, y0, y1, p, lado, vidrio, n) => {
    const s = n || 0.42, o = { vidrio: vidrio, marco: MA, grosor: 0.06, saliente: 0.05 };
    let b0 = a0, b1 = a1;
    if (lado === 0 || lado === 2) { ventana(cara, a0, a0 + s, y0, y1, p, o); b0 = a0 + s; }
    if (lado === 1 || lado === 2) { ventana(cara, a1 - s, a1, y0, y1, p, o); b1 = a1 - s; }
    ventana(cara, b0, b1, y0, y1, p, o);
  };

  // ---------- ground floor (recessed) ----------
  caja(0, 17, 0, 0.06, -1.0, 13.28, 'concreto', 0x85827a);
  caja(1.0, 14.9, 0, 2.95, 1.0, ZB, 'ladrillo', BR);
  const piedra = [0xb99a68, 0xa88654, 0xc9b184, 0x94764c, 0xbfa372, 0xd0bd95, 0x9f8762];
  rejilla(10.1, 14.9, 0.06, 2.9, 13, 9, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.97, 'liso', piedra[(i * 5 + j * 3 + ((i * j) % 4)) % 7]);
  }, { margenX: 0, margenY: 0 });
  rejilla(1.0, 4.6, 0.06, 2.9, 9, 9, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, 14.93, 'liso', piedra[(i * 3 + j * 5 + ((i * j) % 3)) % 7]);
  }, { margenX: 0, margenY: 0 });
  // entrance
  ventana('frente', 8.7, 10.0, 0.06, 2.5, 1.0, { vidrio: 0x2c3336, marco: NE, nx: 2 });
  vent('frente', 5.6, 7.9, 1.0, 2.4, 1.0, 0, V3);
  vent('frente', 1.6, 4.0, 1.0, 2.4, 1.0, 2, V3);
  // garage side
  pano('der', 5.0, 12.6, 0.06, 2.6, 14.93, 'liso', 0x35363a);
  for (const z of [0.3, 4.8, 8.8, 12.7]) {
    caja(15.75, 16.15, 0, 2.95, z, z + 0.4, 'concreto', CO);
  }
  caja(0.75, 1.15, 0, 2.95, 0.3, 0.7, 'concreto', CO);
  caja(8.0, 8.35, 0, 2.95, 0.3, 0.65, 'concreto', CO);

  // ---------- main brick body ----------
  caja(X0, X1, 2.95, 11.5, 0, ZB, 'ladrillo', BR);
  volado(X0 - 0.06, X1 + 0.06, 2.9, 3.25, -0.06, ZB + 0.06, 'concreto', CO);
  caja(X0 - 0.06, X1 + 0.06, 5.75, 6.05, -0.06, ZB + 0.06, 'concreto', CO);
  caja(X0 - 0.06, X1 + 0.06, 8.5, 8.8, -0.06, ZB + 0.06, 'concreto', CO);
  // crown / parapet
  caja(X0 - 0.06, X1 + 0.06, 11.2, 12.1, -0.1, 0.15, 'concreto', CO);
  caja(X0 - 0.06, X1 + 0.06, 11.2, 12.1, ZB - 0.15, ZB + 0.06, 'concreto', CO);
  caja(X0 - 0.06, X0 + 0.15, 11.2, 12.1, 0.15, ZB - 0.15, 'concreto', CO);
  caja(X1 - 0.15, X1 + 0.06, 11.2, 12.1, 0.15, ZB - 0.15, 'concreto', CO);
  caja(2.8, 14.2, 12.04, 12.12, -0.15, 0.17, 'concreto', 0x6b675d);
  techo(X0 + 0.15, X1 - 0.15, 0.15, ZB - 0.15, 11.52, 'concreto', 0x8c7d70);

  // ---------- main facade windows ----------
  const pisos = [[4.2, 5.65], [7.0, 8.45], [9.75, 11.05]];
  vent('frente', 5.75, 8.05, 4.2, 5.65, 0, 0, V3);
  vent('frente', 9.6, 11.95, 4.2, 5.65, 0, 1, V1);
  vent('frente', 5.75, 8.05, 7.0, 8.45, 0, 0, V2, 0.3);
  vent('frente', 9.6, 11.95, 7.0, 8.45, 0, 1, V2, 0.35);
  vent('frente', 5.7, 7.95, 9.75, 11.05, 0, 0, V1, 0.32);
  vent('frente', 9.6, 11.95, 9.75, 11.05, 0, 1, V3, 0.35);
  ventana('frente', 3.4, 3.98, 9.75, 11.05, 0, { vidrio: V3, marco: MA, saliente: 0.05 });
  ventana('frente', 13.3, 13.92, 9.75, 11.05, 0, { vidrio: V1, marco: MA, saliente: 0.05 });
  // sills
  for (const f of pisos) {
    caja(5.68, 8.1, f[0] - 0.06, f[0], -0.09, 0, 'concreto', 0xa39c8d);
    caja(9.55, 12.0, f[0] - 0.06, f[0], -0.09, 0, 'concreto', 0xa39c8d);
  }
  // blind slats, second floor window
  for (let k = 1; k < 9; k++) {
    pano('frente', 6.12, 7.98, 7.06 + k * 0.15, 7.12 + k * 0.15, -0.025, 'liso', 0xd4d3cf);
  }
  // security grille, first floor right window
  for (let k = 0; k < 12; k++) {
    caja(9.7 + k * 0.155, 9.725 + k * 0.155, 4.24, 4.85, -0.06, 0, 'metal', 0xc9c8c2);
  }
  caja(9.65, 11.5, 4.83, 4.86, -0.065, 0, 'metal', 0xc9c8c2);

  // ---------- corner bays ----------
  const cajones = [[2.9, 3.95], [5.65, 6.75], [8.45, 9.5]];
  const huecos = [[3.95, 5.65], [6.75, 8.45], [9.5, 11.1]];
  const zf = -0.6, zt = 1.5;
  for (const izq of [true, false]) {
    const a = izq ? 0 : 14.2, b = izq ? 2.8 : 17;
    const c = izq ? 0.3 : 14.27, d = izq ? 2.73 : 16.7;
    for (let k = 0; k < 3; k++) {
      const q = cajones[k], h = huecos[k];
      volado(a, b, q[0], q[1], zf, zt, 'concreto', CO);
      caja(a, b, q[1] - 0.05, q[1] + 0.02, zf - 0.02, zt, 'concreto', 0x9d9788);
      caja(c, d, h[0], h[1], -0.3, 1.3, 'liso', 0xb9b6ad);
      vent('frente', c, d, h[0] + 0.03, h[1], -0.3, k === 0 ? 2 : (izq ? 2 : 0), k === 2 ? V1 : V2, 0.34);
      vent(izq ? 'izq' : 'der', -0.3, 1.25, h[0] + 0.03, h[1], izq ? c : d, 0, V1, 0.4);
      // drain spouts
      for (const s of [a + 0.35, b - 0.45]) {
        caja(s, s + 0.1, q[0] + 0.62, q[0] + 0.72, zf - 0.1, zf, 'metal', 0x3a3833);
      }
    }
    volado(a, b, 11.1, 12.25, zf, zt, 'concreto', CO);
    caja(a, b, 12.2, 12.28, zf - 0.03, zt, 'concreto', 0x6b675d);
  }

  // ---------- right side facade ----------
  for (let k = 0; k < 3; k++) {
    const q = cajones[k], h = huecos[k];
    volado(X1, 17, q[0], q[1], 5.3, 10.9, 'concreto', CO);
    caja(X1, 16.6, h[0], h[1], 5.45, 10.75, 'liso', 0xb9b6ad);
    vent('der', 5.5, 8.05, h[0] + 0.03, h[1], 16.6, 1, k === 1 ? V2 : V1, 0.5);
    vent('der', 8.15, 10.7, h[0] + 0.03, h[1], 16.6, 0, k === 1 ? V2 : V1, 0.5);
    ventana('der', 11.5, 12.75, pisos[k][1] - 0.75, pisos[k][1], X1, { vidrio: V1, marco: MA, saliente: 0.05, nx: 2 });
  }
  for (let k = 1; k < 9; k++) {
    pano('der', 5.6, 7.5, 6.85 + k * 0.17, 6.91 + k * 0.17, 16.625, 'liso', 0xdcdad4);
    pano('der', 8.7, 10.6, 6.85 + k * 0.17, 6.91 + k * 0.17, 16.625, 'liso', 0xdcdad4);
  }
  volado(X1, 17, 11.1, 12.1, 5.3, 10.9, 'concreto', CO);

  // ---------- left side facade ----------
  for (let k = 0; k < 3; k++) {
    const f = pisos[k];
    vent('izq', 4.2, 6.2, f[0], f[1], X0, 0, V1);
    vent('izq', 8.4, 10.4, f[0], f[1], X0, 1, V3);
    ventana('izq', 11.6, 12.2, f[0] + 0.4, f[1], X0, { vidrio: V1, marco: MA, saliente: 0.05 });
  }

  // ---------- back facade ----------
  for (let k = 0; k < 3; k++) {
    const f = pisos[k];
    vent('fondo', 2.0, 4.2, f[0], f[1], ZB, 0, V1);
    ventana('fondo', 5.6, 6.3, f[0] + 0.5, f[1], ZB, { vidrio: V1, marco: MA, saliente: 0.05 });
    ventana('fondo', 7.8, 9.2, f[0], f[1], ZB, { vidrio: V3, marco: MA, saliente: 0.05, nx: 2 });
    ventana('fondo', 10.7, 11.4, f[0] + 0.5, f[1], ZB, { vidrio: V1, marco: MA, saliente: 0.05 });
    vent('fondo', 12.8, 15.0, f[0], f[1], ZB, 1, V1);
  }

  // ---------- roof terrace ----------
  baranda('frente', 2.8, 14.2, 12.1, 0.03, { alto: 0.6, color: 0x77756d, cada: 0.16 });
  baranda('frente', 0.1, 2.8, 12.25, -0.5, { alto: 0.5, color: 0x77756d, cada: 0.18 });
  baranda('izq', -0.5, 1.4, 12.25, 0.1, { alto: 0.5, color: 0x77756d, cada: 0.18 });
  baranda('izq', 1.5, 13.1, 12.1, 0.75, { alto: 0.7, color: 0x77756d, cada: 0.18 });
  baranda('fondo', 0.8, 16.2, 12.1, 13.12, { alto: 0.7, color: 0x77756d, cada: 0.22 });
  baranda('frente', 14.3, 16.9, 12.25, -0.5, { alto: 0.6, color: 0x77756d, cada: 0.18 });
  baranda('der', -0.5, 1.4, 12.25, 16.9, { alto: 0.6, color: 0x77756d, cada: 0.18 });
  // grey terrace panels on the right side
  for (let k = 0; k < 6; k++) {
    const z = 2.0 + k * 1.86;
    caja(16.18, 16.26, 12.05, 12.95, z, z + 1.78, 'liso', 0x77777a);
  }

  // penthouse with a low gable
  const px0 = 4.5, px1 = 13.0, pz0 = 4.0, pz1 = 12.4, pm = 8.2;
  caja(px0, px1, 11.5, 13.3, pz0, pz1, 'liso', 0x9a9588);
  cuad([px0 - 0.2, 13.27, pz0 - 0.3], [pm, 14.1, pz0 - 0.3], [pm, 14.1, pz1 + 0.2], [px0 - 0.2, 13.27, pz1 + 0.2], 'liso', 0x6d706c);
  cuad([pm, 14.1, pz0 - 0.3], [px1 + 0.2, 13.27, pz0 - 0.3], [px1 + 0.2, 13.27, pz1 + 0.2], [pm, 14.1, pz1 + 0.2], 'liso', 0x6d706c);
  for (const z of [pz0, pz1]) {
    cuad([px0, 13.28, z], [px1, 13.28, z], [pm + 0.05, 14.08, z], [pm - 0.05, 14.08, z], 'liso', 0x858479);
  }
  ventana('frente', 5.0, 8.4, 11.7, 13.1, pz0, { vidrio: V3, marco: MA, nx: 4 });
  ventana('frente', 9.0, 12.5, 11.7, 13.1, pz0, { vidrio: V3, marco: MA, nx: 4 });
  ventana('izq', 5.0, 8.0, 11.7, 13.1, px0, { vidrio: V1, marco: MA, nx: 4 });
  ventana('izq', 8.8, 11.6, 11.7, 13.1, px0, { vidrio: V1, marco: MA, nx: 3 });
  ventana('der', 4.6, 8.0, 11.6, 13.1, px1, { vidrio: V3, marco: MA, nx: 4 });
  ventana('der', 8.6, 11.8, 11.6, 13.1, px1, { vidrio: V3, marco: MA, nx: 4 });

  // stair / water tank tower
  caja(9.0, 11.4, 11.5, 15.2, 8.6, 11.4, 'concreto', 0x88847a);
  volado(8.8, 11.6, 15.2, 15.5, 8.4, 11.6, 'concreto', CO2);
  caja(7.7, 8.9, 13.3, 14.35, 9.2, 10.6, 'concreto', CO2);
  caja(7.8, 8.9, 14.35, 15.0, 9.3, 10.5, 'liso', 0x2f5f8f);

  // pergola along the right side
  for (let k = 0; k < 6; k++) {
    const z = 2.7 + k * 2.02;
    caja(16.16, 16.24, 12.0, 13.75, z, z + 0.08, 'metal', 0xd2d0c8);
    caja(13.2, 16.5, 13.65, 13.76, z, z + 0.08, 'metal', 0xd2d0c8);
    caja(13.3, 13.38, 11.5, 13.7, z, z + 0.08, 'metal', 0xd2d0c8);
  }
  volado(13.1, 16.6, 13.75, 13.84, 2.5, 13.0, 'liso', 0xc9c5b6);

  // glazed corner pavilion with tilted roof
  caja(14.9, 16.3, 11.5, 13.7, 0.3, 1.7, 'vidrio', 0xb4c3c8);
  for (const x of [14.86, 15.57, 16.26]) {
    for (const z of [0.26, 1.66]) caja(x, x + 0.08, 11.5, 13.75, z, z + 0.08, 'metal', 0xe2e2de);
  }
  caja(14.86, 16.34, 13.66, 13.76, 0.26, 1.74, 'metal', 0xe2e2de);
  inclinado(14.3, 16.85, 13.98, -0.35, 13.68, 2.3, 'liso', 0xb9b5a6);
  for (const x of [14.35, 15.55, 16.75]) {
    cuad([x, 13.97, -0.33], [x, 13.67, 2.28], [x, 13.59, 2.28], [x, 13.89, -0.33], 'metal', 0xe2e2de);
  }

  // ---------- street fence, gates and sign ----------
  const zr = -0.85;
  caja(0, 9.7, 0, 0.3, zr - 0.1, zr + 0.1, 'concreto', 0x7d7a70);
  caja(11.6, 17, 0, 0.3, zr - 0.1, zr + 0.1, 'concreto', 0x7d7a70);
  caja(0, 0.2, 0, 0.6, zr, 13.2, 'ladrillo', BR);
  caja(16.8, 17, 0, 0.15, zr, 13.2, 'concreto', 0x7d7a70);
  baranda('frente', 0.1, 9.7, 0.3, zr, { alto: 2.2, color: NE, cada: 0.15 });
  baranda('frente', 11.6, 16.9, 0.3, zr, { alto: 2.2, color: NE, cada: 0.15 });
  baranda('frente', 9.8, 11.5, 0.06, zr, { alto: 2.1, color: NE, cada: 0.13 });
  baranda('der', zr, 13.1, 0.15, 16.9, { alto: 2.35, color: NE, cada: 0.17 });
  baranda('izq', zr, 13.1, 0.6, 0.1, { alto: 1.9, color: NE, cada: 0.2 });
  for (const x of [0.06, 3.2, 6.4, 9.68, 11.52, 14.2, 16.84]) {
    caja(x, x + 0.1, 0, 2.55, zr - 0.05, zr + 0.05, 'metal', NE);
  }
  for (const z of [4.8, 8.8, 13.0]) caja(16.84, 16.94, 0, 2.55, z, z + 0.1, 'metal', NE);
  caja(0.06, 16.94, 2.45, 2.52, zr - 0.04, zr + 0.04, 'metal', NE);
  caja(9.75, 11.55, 2.1, 2.2, zr - 0.04, zr + 0.04, 'metal', NE);
  // outward-leaning spikes
  for (let k = 0; k < 56; k++) {
    const x = 0.15 + k * 0.3;
    cuad([x, 2.5, zr], [x + 0.03, 2.5, zr], [x + 0.03, 2.8, zr - 0.18], [x, 2.8, zr - 0.18], 'metal', NE);
  }
  caja(11.62, 12.72, 1.62, 2.1, zr - 0.09, zr - 0.03, 'liso', 0x33241f);
  aviso('frente', 11.64, 12.7, 1.64, 2.08, zr - 0.1, 'TABOGA', { fondo: 0x33241f, tinta: 0xe6e0d4 });
  caja(11.75, 12.2, 1.28, 1.58, zr - 0.18, zr, 'metal', 0x24262a);
}
