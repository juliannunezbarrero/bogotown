export const medidas = { ancho: 19.1, fondo: 16.7, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.1, D = 16.7;
  const BLANCO = 0xe6e5e0, PANEL = 0xdedcd5, JUNTA = 0xbdbab2, LADO = 0xcfcfcb;
  const SOFITO = 0x92918e, OSCURO = 0x24211f, VID = 0x39414a, PISO = 0x686866;
  const zw = 1.2, zr = 1.9; // lower wall plane / bottom of its recesses

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.7, zr, D, 'liso', BLANCO);
  caja(0, W, 6.7, 18.8, 0.1, D, 'liso', BLANCO);
  techo(0.2, W - 0.2, 0.3, D - 0.2, 18.83, 'concreto', 0x8b8984);
  // full-height end piers
  caja(0, 0.7, 0, 19.2, -0.1, zr, 'liso', BLANCO);
  caja(W - 0.7, W, 0, 19.2, -0.1, zr, 'liso', BLANCO);
  // soffit of the overhang
  caja(0.7, W - 0.7, 6.62, 6.71, -0.95, zr, 'liso', SOFITO);
  for (let i = 0; i < 6; i++) {
    const x = 2.2 + i * 2.9;
    caja(x, x + 0.25, 6.58, 6.63, 0.1, 0.35, 'liso', 0xf4f1e4);
  }

  // ---------- Projecting bands and ribbon windows ----------
  const bandas = [[6.7, 8.0], [9.5, 10.8], [12.3, 13.6], [15.1, 16.4], [17.9, 19.4]];
  for (const [y0, y1] of bandas) {
    caja(0.45, W - 0.45, y0, y1, -1.0, 0.15, 'liso', PANEL);
    for (let i = 1; i < 20; i++) {
      const x = 0.45 + i * 0.91;
      pano('frente', x - 0.012, x + 0.012, y0 + 0.02, y1 - 0.02, -1.006, 'liso', JUNTA);
    }
    pano('frente', 0.45, W - 0.45, y0, y0 + 0.05, -1.008, 'liso', 0xb0ada5);
  }
  const grande = 2.9, par = 0.8;
  for (let f = 0; f < 4; f++) {
    const y0 = bandas[f][1], y1 = bandas[f + 1][0];
    let x = 0.7;
    for (let i = 0; i < 5; i++) {
      ventana('frente', x, x + grande, y0, y1, 0.1, {vidrio: i % 3 === 1 ? 0x46484a : VID, marco: OSCURO, grosor: 0.07});
      x += grande;
      if (i < 4) {
        ventana('frente', x, x + par, y0, y1, 0.1, {vidrio: 0x2d3338, marco: OSCURO, grosor: 0.08, saliente: 0.1, nx: 2});
        x += par;
      }
    }
  }
  aviso('frente', 15.9, 17.0, 8.45, 9.1, 0.02, 'ARRIENDO', {fondo: 0xf0eeea, tinta: 0xc0392b});

  // ---------- Second floor: deep recesses ----------
  caja(0.7, W - 0.7, 3.15, 4.3, zw, zr, 'liso', BLANCO);
  caja(0.7, 0.9, 4.3, 6.65, zw, zr, 'liso', BLANCO);
  caja(4.2, 4.7, 4.3, 6.65, zw - 0.1, zr, 'liso', BLANCO);
  caja(10.2, 10.8, 4.3, 6.65, zw - 0.1, zr, 'liso', BLANCO);
  caja(17.4, W - 0.7, 4.3, 6.65, zw, zr, 'liso', BLANCO);
  cuad([17.4, 4.3, zw], [16.5, 4.3, zr], [16.5, 6.65, zr], [17.4, 6.65, zw], 'liso', 0xd8d7d2);
  inclinado(0.9, 4.2, 4.3, zw, 4.6, zr, 'liso', 0xd2d1cc);
  inclinado(4.7, 10.2, 4.3, zw, 4.6, zr, 'liso', 0xd2d1cc);
  inclinado(10.8, 17.4, 4.3, zw, 4.6, zr, 'liso', 0xd2d1cc);
  ventana('frente', 0.95, 3.6, 4.6, 6.2, zr, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('frente', 4.72, 10.18, 4.6, 6.2, zr, {vidrio: VID, marco: OSCURO, nx: 5});
  ventana('frente', 10.82, 16.45, 4.6, 6.2, zr, {vidrio: VID, marco: OSCURO, nx: 5});

  // ---------- Ground floor ----------
  const muros = [[0.7, 0.95], [4.15, 6.7], [8.0, 13.3], [14.2, W - 0.7]];
  for (const [a, b] of muros) caja(a, b, 0, 3.15, zw, zr, 'liso', BLANCO);

  // left bay: raised shop over the garage entrance
  caja(0.95, 3.4, 1.35, 3.15, 1.4, zr, 'liso', BLANCO);
  pano('frente', 0.95, 3.4, 0, 1.35, zr - 0.02, 'metal', 0x292b2d);
  for (let i = 1; i < 10; i++) {
    const x = 0.95 + i * 0.245;
    caja(x - 0.015, x + 0.015, 0, 1.35, zr - 0.06, zr, 'metal', 0x4a4d50);
  }
  ventana('frente', 1.0, 3.38, 1.75, 2.75, 1.4, {vidrio: 0x4a4838, marco: 0x3a3428, nx: 3});
  aviso('frente', 1.0, 3.38, 2.77, 3.13, 1.35, 'REPUESTOS Y TINTAS', {fondo: 0xe8c21c, tinta: 0x1c1a16});
  aviso('frente', 1.05, 3.33, 1.77, 2.02, 1.32, 'COMPRA Y VENTA DE TONER', {fondo: 0xf0cd25, tinta: 0xb3261e});
  aviso('frente', 1.85, 2.5, 1.4, 1.68, 1.37, 'GARAJE', {fondo: 0xf2f2f0, tinta: 0x222222});
  aviso('frente', 0.98, 3.95, 3.72, 3.98, zw - 0.02, 'EDIFICIO CONDOR', {fondo: BLANCO, tinta: 0x55524c});
  aviso('frente', 1.9, 3.1, 3.45, 3.65, zw - 0.02, 'K 15  73-32', {fondo: BLANCO, tinta: 0x55524c});

  // platform and steps
  caja(3.45, W - 0.7, 0, 0.7, 0, zr, 'concreto', PISO);
  for (let i = 0; i < 4; i++) {
    caja(3.5, W - 0.05, 0, 0.17 * (i + 1), -1.35 + i * 0.36, 0.05 + i * 0.01, 'concreto', i % 2 ? 0x70706d : 0x626260);
  }
  caja(3.38, 3.55, 0, 0.8, -1.38, 1.4, 'liso', BLANCO);
  baranda('izq', -1.3, 1.3, 0.8, 3.46, {alto: 0.9, color: 0xb4b6b8, cada: 0.35});

  // recessed doors
  ventana('frente', 3.5, 4.12, 0.7, 3.1, zr, {vidrio: 0x2a2e32, marco: OSCURO});
  ventana('frente', 6.72, 7.98, 0.7, 3.12, zr, {vidrio: 0x23272a, marco: OSCURO, nx: 2});
  ventana('frente', 13.32, 14.18, 0.7, 3.12, zr, {vidrio: 0x23272a, marco: OSCURO, nx: 2});

  // shopfronts
  ventana('frente', 4.5, 6.6, 1.0, 2.95, zw, {vidrio: 0x3c4448, marco: OSCURO, nx: 4});
  for (let i = 1; i < 14; i++) {
    const x = 4.5 + i * 0.15;
    caja(x - 0.01, x + 0.01, 1.03, 2.92, zw - 0.07, zw + 0.02, 'metal', 0x55585a);
  }
  ventana('frente', 8.15, 10.45, 1.0, 2.95, zw, {vidrio: 0x4c5c58, marco: OSCURO, nx: 3, ny: 3});
  aviso('frente', 8.2, 9.05, 2.68, 2.92, zw - 0.09, 'JOYAS', {fondo: 0x1d4a34, tinta: 0xd9e85a});
  aviso('frente', 8.15, 9.15, 3.02, 3.58, zw - 0.03, 'PILAS', {fondo: 0x1b1c1c, tinta: 0xf3f3ee});
  aviso('frente', 10.1, 11.0, 3.08, 3.6, zw - 0.03, 'JOYERIA', {fondo: 0x222120, tinta: 0xc9b98a});
  caja(10.55, 11.05, 0.7, 2.6, zw - 0.08, zw, 'liso', 0x5a4a50);
  aviso('frente', 10.6, 11.2, 0.75, 1.6, zw - 0.11, 'SERVICIO', {fondo: 0x4b86b4, tinta: 0xffffff});
  ventana('frente', 11.05, 13.2, 1.0, 2.6, zw, {vidrio: 0x55606a, marco: OSCURO, nx: 3, ny: 3});
  aviso('frente', 11.05, 13.2, 2.62, 3.02, zw - 0.05, 'HGCELL', {fondo: 0xd9c02c, tinta: 0x1c1c1c});
  ventana('frente', 14.3, 16.95, 1.0, 2.9, zw, {vidrio: 0x2f4a4c, marco: OSCURO, nx: 4});
  // painted flowers on the right-hand shutter
  for (let i = 0; i < 6; i++) {
    const x = 14.62 + i * 0.4, y = 1.95 + (i % 2) * 0.3;
    pano('frente', x - 0.015, x + 0.015, 1.15, y, zw - 0.075, 'liso', 0x4d8068);
    cuad([x - 0.12, y, zw - 0.08], [x, y - 0.16, zw - 0.08], [x + 0.12, y, zw - 0.08], [x, y + 0.2, zw - 0.08], 'liso', 0xb98a9c);
  }
  aviso('frente', 15.3, 17.0, 3.18, 3.6, zw - 0.03, 'ALUNA', {fondo: 0xf3f1ec, tinta: 0xc8202a});
  aviso('frente', 15.3, 17.0, 2.98, 3.17, zw - 0.09, 'PLATERIA  REPARACIONES  JOYAS', {fondo: 0xb8262c, tinta: 0xffffff});

  // ---------- Party walls ----------
  pano('izq', 1.95, D, 0, 18.8, -0 + 0.0, 'concreto', LADO);
  pano('der', 1.95, D, 0, 18.8, W, 'concreto', 0xdddcd7);
  // roof parapets, stepped along the sides
  const tramos = [[1.9, 5.5, 19.35], [5.5, 9.2, 19.2], [9.2, 12.9, 19.05], [12.9, D, 19.2]];
  for (const [a, b, h] of tramos) {
    caja(0, 0.2, 18.75, h, a, b, 'liso', LADO);
    caja(W - 0.2, W, 18.75, h, a, b, 'liso', BLANCO);
  }
  caja(0.2, W - 0.2, 18.75, 19.2, D - 0.2, D, 'liso', BLANCO);

  // ---------- Back ----------
  for (let f = 0; f < 6; f++) {
    const y0 = f === 0 ? 1.4 : f === 1 ? 4.6 : 8.0 + (f - 2) * 2.8;
    rejilla(1.0, W - 1.0, y0, y0 + 1.45, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D, {vidrio: VID, marco: OSCURO, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  }

  // ---------- Rooftop ----------
  caja(1.4, 6.0, 18.8, 20.6, 1.6, 6.2, 'liso', 0xa9a69c);
  ventana('frente', 1.8, 5.6, 19.6, 20.3, 1.6, {vidrio: VID, marco: OSCURO, nx: 4});
  caja(1.2, 6.2, 20.6, 20.72, 1.3, 6.5, 'metal', 0x3c4048);
  for (let i = 0; i < 16; i++) {
    const x = 1.3 + i * 0.31;
    caja(x, x + 0.12, 20.7, 20.77, 1.3, 6.5, 'metal', 0x4a4f58);
  }
  caja(9.0, 9.6, 18.8, 20.1, 1.6, 2.3, 'liso', 0xc4c1b8);
  caja(11.5, 14.5, 18.8, 20.4, 10.5, 14.0, 'liso', 0xc9c7c0);
  // antennas
  const mastil = (x, z, y0, y1, r) => caja(x - r, x + r, y0, y1, z - r, z + r, 'metal', 0x8b8e90);
  mastil(0.9, 1.2, 18.8, 20.8, 0.04);
  caja(0.76, 1.04, 20.0, 20.9, 1.08, 1.2, 'liso', 0xd8d8d2);
  mastil(2.3, 2.2, 20.7, 22.1, 0.03);
  mastil(2.6, 2.2, 20.7, 22.1, 0.03);
  for (let i = 0; i < 4; i++) caja(2.3, 2.6, 21.0 + i * 0.3, 21.03 + i * 0.3, 2.18, 2.22, 'metal', 0x8b8e90);
  mastil(2.75, 2.6, 20.7, 22.8, 0.025);
  mastil(3.1, 2.2, 20.7, 21.9, 0.04);
  caja(2.98, 3.22, 21.1, 22.0, 2.06, 2.2, 'liso', 0xc9c3b4);
}
