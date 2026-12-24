export const medidas = { ancho: 12, fondo: 18.2, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, LOSA = 0xd9d8d0, LADR = 0xa8674a, HIERRO = 0x2f2c2b;
  const VID = 0x5b554c, MARCO = 0xe4e4e0, GRIS = 0x9b9a95, MADERA = 0x4a3a31;
  const ZF = 4.6, ZB = 16.2; // upper front plane, back plane

  // ---------- Ground of the lot ----------
  caja(0, 3, 0, 0.06, 0, 7.5, 'concreto', 0x9a8178);
  caja(3, 10.7, 0, 0.07, 0.15, 5.6, 'liso', 0x6f8445);
  caja(10.7, 12, 0, 0.06, 0, 5.6, 'concreto', 0xcdbf9f);
  caja(0, 12, 0, 0.06, ZB, 18.2, 'concreto', 0x9d9a92);

  // ---------- House volumes ----------
  caja(2.7, 9, 0, 2.6, 5.0, ZB, 'liso', BLANCO);
  caja(0, 2.7, 0, 2.6, 7.5, ZB, 'liso', BLANCO);
  caja(9, 12, 0, 2.6, 5.6, ZB, 'liso', BLANCO);
  caja(0, 0.15, 0, 2.6, ZF, 7.5, 'liso', BLANCO);
  caja(11.8, 12, 0, 2.6, ZF, 5.6, 'ladrillo', LADR);
  caja(0, 12, 2.55, 5.2, ZF, ZB, 'liso', BLANCO);
  // flat roof slab with overhang
  caja(0, 12, 5.2, 5.45, ZF - 0.4, ZB + 0.15, 'concreto', LOSA);
  techo(0.15, 11.85, ZF - 0.2, ZB, 5.46, 'concreto', 0x8f8c84);
  // small clay-tile roof lantern at the right
  caja(9.6, 11.8, 5.45, 5.6, 7.5, 10.5, 'ladrillo', LADR);
  inclinado(9.6, 11.8, 5.6, 7.5, 5.9, 9, 'ladrillo', 0x9c4f3a);
  inclinado(9.6, 11.8, 5.9, 9, 5.6, 10.5, 'ladrillo', 0x9c4f3a);
  for (const x of [9.6, 11.8])
    cuad([x, 5.6, 7.5], [x, 5.9, 9], [x, 5.6, 10.5], [x, 5.6, 9], 'ladrillo', LADR);

  // ---------- Upper storey, front ----------
  caja(1.58, 1.84, 2.55, 5.2, ZF - 0.06, ZF, 'ladrillo', LADR);
  const vent = (a, b, cortes) => {
    const xs = [a, ...cortes, b];
    for (let i = 0; i < xs.length - 1; i++)
      ventana('frente', xs[i], xs[i + 1], 3.78, 5.08, ZF, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});
    caja(a - 0.05, b + 0.05, 3.7, 3.78, ZF - 0.1, ZF, 'liso', 0xd8d8d3);
  };
  vent(0.3, 1.4, []);
  vent(2.0, 4.8, [2.5, 4.3]);
  vent(5.15, 8.05, [6.5, 7.65]);
  vent(8.3, 11.8, [8.8, 10.1, 11.35]);

  // ---------- Ground floor, front ----------
  // carport interior
  caja(0.35, 2.5, 0.06, 2.3, 7.43, 7.5, 'metal', 0x4b4642);
  for (let i = 1; i < 6; i++)
    caja(0.35 + i * 0.358 - 0.015, 0.35 + i * 0.358 + 0.015, 0.06, 2.3, 7.4, 7.43, 'metal', HIERRO);
  ventana('frente', 3.3, 5.7, 0.95, 2.3, 5.0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.95, 6.2, 0, 2.55, 4.94, 5.0, 'ladrillo', LADR);
  ventana('frente', 6.45, 8.6, 0.85, 2.35, 5.0, {vidrio: 0x4d4f50, marco: MARCO, nx: 2});
  // ornamental white grilles with staggered links
  for (const [a, b, y0, y1] of [[3.3, 5.7, 0.95, 2.3], [6.45, 8.6, 0.85, 2.35]]) {
    const n = Math.round((b - a) / 0.2), dx = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + i * dx;
      caja(x - 0.012, x + 0.012, y0, y1, 4.88, 4.91, 'metal', 0xd5d5d0);
      if (i < n) for (let j = 0; j < 4; j++) {
        const y = y0 + (j + (i % 2 ? 0.7 : 0.25)) * (y1 - y0) / 4;
        caja(x, x + dx, y - 0.012, y + 0.012, 4.88, 4.91, 'metal', 0xd5d5d0);
      }
    }
    caja(a - 0.03, b + 0.03, y0 - 0.05, y0, 4.86, 5.0, 'metal', 0xd5d5d0);
    caja(a - 0.03, b + 0.03, y1, y1 + 0.05, 4.86, 5.0, 'metal', 0xd5d5d0);
  }
  // brick pier and recessed timber front / entrance
  caja(8.72, 9.02, 0, 2.55, 4.9, 5.6, 'ladrillo', LADR);
  caja(9.02, 11.8, 0.06, 2.5, 5.53, 5.6, 'liso', MADERA);
  for (let i = 0; i <= 14; i++) {
    const x = 9.04 + i * 0.194;
    caja(x, x + 0.035, 0.06, 2.5, 5.49, 5.53, 'liso', 0x65503f);
  }
  caja(10.75, 11.65, 0.06, 2.15, 5.46, 5.53, 'liso', 0x3a2c25);
  caja(10.85, 10.9, 1.0, 1.2, 5.42, 5.46, 'metal', 0xb8a878);

  // ---------- Front yard side walls ----------
  caja(0, 0.12, 0, 2.2, 0, ZF, 'concreto', 0xc9c7bf);
  caja(11.88, 12, 0, 2.2, 0.1, ZF, 'ladrillo', LADR);

  // ---------- Street fence ----------
  // openwork brick base
  caja(3.0, 10.7, 0, 0.12, 0, 0.2, 'ladrillo', 0x94593f);
  caja(3.0, 10.7, 0.42, 0.52, 0, 0.2, 'ladrillo', LADR);
  for (let i = 0; i < 38; i++) {
    const x = 3.02 + i * 0.202;
    caja(x, x + 0.12, 0.12, 0.42, 0.01, 0.19, 'ladrillo', i % 3 ? 0xa8674a : 0x8f553e);
  }
  // concrete gate pillar
  caja(2.65, 3.0, 0, 2.5, 0, 0.3, 'concreto', GRIS);

  // rails and posts
  caja(3.0, 10.7, 0.52, 0.6, 0.06, 0.14, 'metal', HIERRO);
  caja(3.0, 10.7, 2.3, 2.4, 0.06, 0.14, 'metal', HIERRO);
  for (const x of [3.0, 4.75, 6.5, 8.6, 10.62])
    caja(x, x + 0.08, 0.5, 2.4, 0.05, 0.15, 'metal', HIERRO);

  // diagonal bars clipped to each panel
  const diagonales = (x0, x1, dir, paso, z) => {
    const y0 = 0.58, y1 = 2.32, h = y1 - y0, w = 0.045;
    for (let c = x0 - h + paso / 2; c < x1 - w; c += paso) {
      const t0 = Math.max(0, x0 - c), t1 = Math.min(h, x1 - w - c);
      if (t1 - t0 < 0.05) continue;
      const ya = dir > 0 ? y0 + t0 : y1 - t0;
      const yb = dir > 0 ? y0 + t1 : y1 - t1;
      cuad([c + t0, ya, z], [c + t0 + w, ya, z], [c + t1 + w, yb, z], [c + t1, yb, z], 'metal', HIERRO);
    }
  };
  diagonales(3.08, 4.75, 1, 0.2, 0.09);
  diagonales(3.08, 4.75, -1, 0.2, 0.11);
  diagonales(4.83, 6.5, 1, 0.2, 0.09);
  diagonales(4.83, 6.5, -1, 0.2, 0.11);
  diagonales(6.58, 8.6, 1, 0.17, 0.1);
  diagonales(8.68, 10.62, -1, 0.17, 0.1);

  // spikes along the top
  for (let x = 3.08; x < 10.7; x += 0.17)
    caja(x, x + 0.03, 2.4, 2.54, 0.085, 0.115, 'metal', HIERRO);

  // vehicle gate at the left, two leaves
  caja(0.12, 2.65, 0.1, 0.18, 0.06, 0.12, 'metal', HIERRO);
  caja(0.12, 2.65, 1.05, 1.12, 0.06, 0.12, 'metal', HIERRO);
  caja(0.12, 2.65, 2.3, 2.4, 0.06, 0.12, 'metal', HIERRO);
  for (const x of [0.12, 1.31, 1.4, 2.57])
    caja(x, x + 0.08, 0.05, 2.4, 0.05, 0.13, 'metal', HIERRO);
  for (let i = 1; i < 20; i++) {
    const x = 0.12 + i * 0.1265;
    caja(x - 0.012, x + 0.012, 0.15, 2.35, 0.075, 0.105, 'metal', HIERRO);
    cuad([x - 0.012, 2.4, 0.09], [x + 0.012, 2.4, 0.09], [x + 0.07, 2.58, 0.03], [x + 0.046, 2.58, 0.03], 'metal', HIERRO);
  }

  // pedestrian gate at the right
  for (const x of [10.7, 11.87])
    caja(x, x + 0.13, 0, 2.45, 0.02, 0.16, 'metal', HIERRO);
  caja(10.83, 11.87, 2.3, 2.42, 0.05, 0.13, 'metal', HIERRO);
  caja(10.83, 11.87, 0.1, 0.2, 0.05, 0.13, 'metal', HIERRO);
  caja(10.83, 11.87, 1.05, 1.2, 0.05, 0.13, 'metal', HIERRO);
  for (let i = 1; i < 9; i++) {
    const x = 10.83 + i * 0.1155;
    caja(x - 0.012, x + 0.012, 0.15, 2.35, 0.075, 0.105, 'metal', HIERRO);
  }
  caja(10.35, 10.68, 1.15, 1.5, 0.14, 0.32, 'metal', 0x252423); // letter box

  // ---------- Back facade and patio ----------
  caja(0, 0.12, 0, 2.3, ZB, 18.2, 'ladrillo', LADR);
  caja(11.88, 12, 0, 2.3, ZB, 18.2, 'ladrillo', LADR);
  caja(0, 12, 0, 2.3, 18.08, 18.2, 'ladrillo', LADR);
  rejilla(0.6, 11.4, 3.7, 5.0, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.2, 4.2, 0.95, 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 6.2, 9.4, 0.1, 2.25, ZB, {vidrio: VID, marco: MARCO, nx: 4});
  // The left and right sides remain blank white party walls.
}
