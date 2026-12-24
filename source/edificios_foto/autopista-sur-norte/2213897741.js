export const medidas = { ancho: 10.2, fondo: 19.8, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 19.8, DU = 16.8;
  const BR = 0xa9603f, BR2 = 0x9a563b, BRD = 0x74503f, CON = 0xa39c90;
  const VID = 0x4a5055, MAR = 0x35332f, WH = 0xdcdcd8, AZ = 0x2355b0;

  // ---------- volumes ----------
  caja(0, W, 0, 2.65, 1.2, D, 'concreto', CON);          // ground floor core
  caja(0, W, 2.65, 5.5, 0.8, D, 'ladrillo', BRD);        // mezzanine level
  caja(0, W, 5.5, 11.1, 0.15, DU, 'concreto', CON);      // upper floors, overhanging
  pano('frente', 0, W, 5.5, 11.1, 0.145, 'ladrillo', BR);
  caja(0, W, 5.42, 5.5, 0.02, 0.85, 'liso', 0xc9c0b0);   // pale soffit

  // ---------- upper facade: brick bands, piers, cornice ----------
  caja(0, W, 5.5, 6.35, 0, 0.15, 'ladrillo', BR);
  caja(0, W, 8.4, 9.15, 0, 0.15, 'ladrillo', BR);
  caja(0, W, 11.0, 11.12, 0, 0.15, 'ladrillo', BR2);
  caja(0, W, 6.3, 6.36, -0.03, 0.15, 'ladrillo', BR2);
  caja(0, W, 9.1, 9.16, -0.03, 0.15, 'ladrillo', BR2);
  caja(0, W, 11.1, 11.5, -0.15, 0.3, 'concreto', 0xa17258);
  caja(0, W, 11.44, 11.5, -0.2, 0.32, 'metal', 0x6d5144);
  const piers = [[0, 0.16], [3.5, 3.74], [6.17, 6.38], [9.92, 10.2]];
  for (const [y0, y1] of [[6.35, 8.4], [9.15, 11.0]]) {
    for (const [a, b] of piers) caja(a, b, y0, y1, 0.04, 0.15, 'ladrillo', BR2);
    // n = narrow casement, w = wide fixed pane with low transom
    const panes = [
      [0.16, 0.5, 'n'], [0.5, 1.83, 'w'], [1.83, 3.16, 'w'], [3.16, 3.5, 'n'],
      [3.74, 4.15, 'n'], [4.15, 5.78, 'w'], [5.78, 6.17, 'n'],
      [6.38, 6.77, 'n'], [6.77, 8.32, 'w'], [8.32, 9.92, 'w']
    ];
    for (const [a, b, t] of panes) {
      if (t === 'n') {
        ventana('frente', a, b, y0, y1, 0.14, {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.05, ny: 2});
      } else {
        const ym = y0 + 0.45;
        ventana('frente', a, b, y0, ym, 0.14, {vidrio: VID, marco: MAR, grosor: 0.045, saliente: 0.05});
        ventana('frente', a, b, ym, y1, 0.14, {vidrio: 0x5b5d5d, marco: MAR, grosor: 0.045, saliente: 0.05});
      }
    }
  }

  // ---------- floodlights on the lowest brick band ----------
  for (const x of [4.75, 9.05]) {
    caja(x - 0.03, x + 0.03, 5.85, 5.91, -0.55, 0.02, 'metal', 0x25282b);
    caja(x - 0.22, x + 0.22, 5.55, 5.87, -0.65, -0.4, 'metal', 0x25282b);
    pano('frente', x - 0.17, x + 0.17, 5.6, 5.82, -0.66, 'vidrio', 0x8b9297);
  }

  // ---------- ground floor piers ----------
  caja(0, 0.2, 0, 2.65, 0.8, 1.2, 'ladrillo', BRD);
  caja(1.35, 1.7, 0, 2.65, 0.8, 1.2, 'ladrillo', BRD);
  caja(6.2, 6.75, 0, 2.65, 0.8, 1.2, 'ladrillo', BRD);
  caja(9.7, W, 0, 2.65, 0.8, 1.2, 'ladrillo', BRD);

  // white door to the upper floors, barred transom above
  caja(0.2, 1.35, 0, 2.15, 0.9, 1.2, 'liso', 0xe3e2de);
  pano('frente', 0.28, 1.27, 0.06, 2.08, 0.89, 'liso', 0xeeeeea);
  caja(1.14, 1.2, 1.0, 1.14, 0.83, 0.9, 'metal', 0x55585a);
  pano('frente', 0.2, 1.35, 2.15, 2.65, 1.19, 'vidrio', 0x22272a);
  baranda('frente', 0.2, 1.35, 2.15, 0.93, {alto: 0.48, color: WH, cada: 0.14});

  // ---------- Ramguiflex shopfront ----------
  ventana('frente', 1.7, 2.6, 0.05, 2.6, 1.19, {vidrio: 0x39454b, marco: 0xb9bcbc, nx: 2});
  ventana('frente', 2.6, 3.0, 0.05, 2.6, 1.19, {vidrio: 0x39454b, marco: 0xb9bcbc});
  ventana('frente', 3.0, 4.95, 0.05, 2.25, 1.19, {vidrio: 0x2d383e, marco: 0xb9bcbc, nx: 2});
  ventana('frente', 3.0, 4.95, 2.25, 2.6, 1.19, {vidrio: 0x2d383e, marco: 0xb9bcbc});
  ventana('frente', 4.95, 5.3, 0.05, 2.6, 1.19, {vidrio: 0x39454b, marco: 0xb9bcbc});
  ventana('frente', 5.3, 6.2, 0.05, 2.6, 1.19, {vidrio: 0x39454b, marco: 0xb9bcbc});
  aviso('frente', 5.42, 6.1, 1.25, 2.0, 1.11, 'PRECIOS 2024', {fondo: 0x1c4a50, tinta: 0xe8f0ec});
  // white security grille
  for (const x of [1.72, 2.6, 3.0, 3.97, 4.95, 5.3, 6.18])
    caja(x - 0.025, x + 0.025, 0, 2.65, 0.86, 0.91, 'metal', WH);
  for (const y of [0.04, 0.5, 1.7, 2.25])
    caja(1.7, 6.2, y, y + 0.04, 0.865, 0.905, 'metal', WH);
  baranda('frente', 1.7, 6.2, 0, 0.88, {alto: 2.25, color: WH, cada: 0.16});
  const n = 18, dx = 4.5 / n, h = 0.02;
  for (const [y0, y1] of [[0.08, 0.5], [1.74, 2.0]]) {
    for (let i = 0; i < n; i++) {
      const a = 1.7 + i * dx, b = a + dx;
      cuad([a, y0, 0.86], [a + h, y0, 0.86], [b, y1, 0.86], [b - h, y1, 0.86], 'metal', WH);
      cuad([b - h, y0, 0.86], [b, y0, 0.86], [a + h, y1, 0.86], [a, y1, 0.86], 'metal', WH);
    }
  }

  // blue sign box
  caja(0, 6.5, 2.65, 3.72, 0.1, 0.8, 'liso', AZ);
  aviso('frente', 1.2, 4.6, 2.93, 3.66, 0.085, 'Ramguiflex', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 1.25, 2.75, 2.7, 2.92, 0.085, 'COLCHONES', {fondo: AZ, tinta: 0xbfe08a});
  cuad([4.05, 3.52, 0.07], [4.2, 3.5, 0.07], [4.42, 3.68, 0.07], [4.2, 3.67, 0.07], 'liso', 0x7cc242);
  cuad([3.85, 3.52, 0.07], [3.98, 3.52, 0.07], [4.02, 3.7, 0.07], [3.88, 3.65, 0.07], 'liso', 0x9ad04f);

  // mezzanine glazing above the sign
  ventana('frente', 0.1, 1.85, 3.72, 5.4, 0.79, {vidrio: 0x30363a, marco: MAR, grosor: 0.05});
  ventana('frente', 1.85, 4.05, 3.72, 5.4, 0.79, {vidrio: 0x30363a, marco: MAR, grosor: 0.05});
  ventana('frente', 4.05, 6.2, 3.72, 5.4, 0.79, {vidrio: 0x30363a, marco: MAR, grosor: 0.05});
  aviso('frente', 1.2, 5.3, 5.02, 5.36, 0.71, 'SE ARRIENDA ESTE LOCAL', {fondo: 0xb9aaa0, tinta: 0xb5362c});
  aviso('frente', 1.2, 5.3, 4.45, 5.02, 0.71, '311-220 77 76', {fondo: 0xc9c2b6, tinta: 0x8e2b26});

  // ---------- ice cream shop ----------
  // blue tile band and arch
  caja(6.5, W, 4.36, 4.5, 0.76, 0.8, 'liso', 0x2b3450);
  for (let i = 0; i < 12; i++)
    pano('frente', 6.58 + i * 0.3, 6.7 + i * 0.3, 4.39, 4.47, 0.75, 'liso', 0x8b6a55);
  const cx = 8.25, cy = 4.42;
  const arco = (r, z, mat, col, seg) => {
    for (let i = 0; i < seg; i++) {
      const t0 = Math.PI * (1 - i / seg), t1 = Math.PI * (1 - (i + 1) / seg);
      const xa = cx + r * Math.cos(t0), xb = cx + r * Math.cos(t1);
      cuad([xa, cy - 0.06, z], [xb, cy - 0.06, z],
           [xb, cy + r * Math.sin(t1), z], [xa, cy + r * Math.sin(t0), z], mat, col);
    }
  };
  arco(0.98, 0.745, 'liso', 0x2b3450, 16);
  arco(0.9, 0.735, 'ladrillo', 0x8a5a45, 16);
  arco(0.78, 0.725, 'liso', 0xe4e2dc, 16);
  arco(0.27, 0.715, 'liso', 0x7a4a40, 10);
  arco(0.13, 0.705, 'liso', 0xd9c9b8, 8);

  // three-colour sign
  caja(6.72, 9.74, 2.75, 4.36, 0.62, 0.8, 'liso', 0xe9e7e0);
  pano('frente', 6.75, 7.72, 2.8, 4.32, 0.61, 'liso', 0x79408f);
  pano('frente', 7.72, 8.72, 2.8, 4.32, 0.61, 'liso', 0x86b843);
  pano('frente', 8.72, 9.71, 2.8, 4.32, 0.61, 'liso', 0xe9b94c);
  // purple cup
  cuad([7.0, 2.95, 0.6], [7.48, 2.95, 0.6], [7.58, 3.95, 0.6], [6.9, 3.95, 0.6], 'liso', 0xa988bd);
  pano('frente', 6.86, 7.62, 3.95, 4.08, 0.6, 'liso', 0xd6c8e0);
  // sundae
  cuad([8.02, 2.88, 0.6], [8.42, 2.88, 0.6], [8.62, 3.45, 0.6], [7.82, 3.45, 0.6], 'liso', 0xd05a84);
  cuad([7.82, 3.45, 0.6], [8.62, 3.45, 0.6], [8.42, 3.9, 0.6], [8.02, 3.9, 0.6], 'liso', 0xf3eee6);
  cuad([8.02, 3.9, 0.6], [8.42, 3.9, 0.6], [8.3, 4.15, 0.6], [8.14, 4.15, 0.6], 'liso', 0xf3eee6);
  for (const [x, y] of [[7.98, 3.55], [8.2, 3.7], [8.38, 3.53], [8.22, 3.98]])
    pano('frente', x, x + 0.1, y, y + 0.1, 0.59, 'liso', 0x4b2440);
  aviso('frente', 7.76, 8.68, 3.05, 3.3, 0.585, 'Sweetcher', {fondo: 0xd05a84, tinta: 0xffffff});
  aviso('frente', 8.85, 9.6, 3.45, 3.75, 0.6, 'Sweetcher', {fondo: 0xe9b94c, tinta: 0xc0453a});

  // rolled-up shutter
  caja(6.75, 9.7, 2.35, 2.75, 0.82, 1.2, 'metal', 0x8d8f8d);
  for (let i = 0; i < 4; i++)
    caja(6.75, 9.7, 2.37 + i * 0.09, 2.41 + i * 0.09, 0.79, 0.82, 'metal', 0x6f7271);
  // glass sides and dark entrance
  ventana('frente', 6.75, 7.65, 0.05, 2.35, 1.19, {vidrio: 0x2c3436, marco: 0x55595a});
  pano('frente', 7.65, 8.85, 0.02, 2.35, 1.18, 'vidrio', 0x14171a);
  ventana('frente', 8.85, 9.7, 0.05, 2.35, 1.19, {vidrio: 0x2c3436, marco: 0x55595a});
  // striped counters
  const tiras = [0x4f8f3c, 0xa9c04a, 0xe8d9a0, 0xe07b35, 0xb8352f, 0x7f2b2b];
  for (const [a, b] of [[6.78, 7.65], [8.85, 9.68]]) {
    caja(a, b, 0, 1.08, 0.9, 1.2, 'liso', 0xe6e2d8);
    const s = (b - a - 0.06) / tiras.length;
    for (let i = 0; i < tiras.length; i++)
      pano('frente', a + 0.03 + i * s, a + 0.03 + (i + 1) * s, 0.04, 1.04, 0.89, 'liso', tiras[i]);
  }
  // utility boxes on the right pier
  caja(9.82, 10.12, 1.55, 2.15, 0.68, 0.8, 'metal', 0xb9b8b0);
  pano('frente', 9.88, 10.06, 1.82, 2.05, 0.67, 'vidrio', 0x3a4043);
  caja(9.8, 10.14, 0.05, 1.0, 0.7, 0.8, 'metal', 0x85888a);
  pano('frente', 9.86, 10.08, 0.15, 0.88, 0.69, 'metal', 0x5d6163);

  // ---------- party walls: floor slab lines ----------
  for (const y of [5.5, 8.35]) {
    pano('izq', 0.15, DU, y, y + 0.25, -0.01, 'concreto', 0x8d877c);
    pano('der', 0.15, DU, y, y + 0.25, W + 0.0, 'concreto', 0x8d877c);
  }

  // ---------- back ----------
  for (const [y0, y1] of [[6.5, 8.1], [9.3, 10.8]])
    rejilla(0.4, W - 0.4, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, DU, {vidrio: VID, marco: MAR, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  rejilla(0.4, W - 0.4, 3.5, 4.8, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, D - 0.03, {vidrio: VID, marco: MAR, saliente: 0.03, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- roofs ----------
  techo(0.15, W - 0.15, 0.3, DU - 0.15, 11.12, 'concreto', 0x7f7b74);
  caja(0, 0.15, 11.1, 11.4, 0.3, DU, 'ladrillo', BR2);
  caja(W - 0.15, W, 11.1, 11.4, 0.3, DU, 'ladrillo', BR2);
  caja(0.15, W - 0.15, 11.1, 11.4, DU - 0.15, DU, 'ladrillo', BR2);
  caja(4.2, 5.4, 11.1, 11.35, 8, 10.5, 'metal', 0x8b8f91);
  techo(4.3, 5.3, 8.1, 10.4, 11.36, 'vidrio', 0x7d8b92);
  techo(0, W, DU, D, 5.52, 'concreto', 0x85807a);
  caja(0, W, 5.5, 5.9, D - 0.15, D, 'concreto', CON);
  caja(0, 0.15, 5.5, 5.9, DU, D - 0.15, 'concreto', CON);
  caja(W - 0.15, W, 5.5, 5.9, DU, D - 0.15, 'concreto', CON);
}
