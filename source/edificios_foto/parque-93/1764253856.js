export const medidas = { ancho: 20, fondo: 35.7, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0735a, BR2 = 0xa86a51, CON = 0xc9c3b4, BLA = 0xe4e2dc, PLA = 0xd2cbbb;
  const NEG = 0x26262a, ROJ = 0x7a4034, VID = 0x5f6f7a, OSC = 0x2c353b, MAR = 0x4a4a4a, GRI = 0x8d8a83;
  const F = 0.9, R = 3.1, X0 = 3.5, X1 = 16.5, ZB = 30.5;
  // underside of slabs
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- GROUND FLOOR AND LOW SIDE WINGS ----------
  caja(0, X0, 0, 5.1, 1.3, 35.5, 'concreto', BLA);
  caja(X1, 20, 0, 5.1, 1.5, 35.5, 'concreto', BLA);
  caja(X0, X1, 0, 3.8, 11, 35.5, 'concreto', PLA);
  caja(X0, 4.9, 0, 3.8, 1.3, 11, 'concreto', BLA);
  caja(10, X1, 0, 3.8, 2.4, 11, 'concreto', PLA);
  techo(0.15, X0, 1.5, 35.3, 5.12, 'concreto', GRI);
  techo(X1, 19.85, 1.7, 35.3, 5.12, 'concreto', GRI);
  caja(0, X0, 5.1, 5.2, 1.25, 1.5, 'liso', 0x77736c);
  caja(X1, 20, 5.1, 5.2, 1.45, 1.7, 'liso', 0x77736c);
  sof(X0, X1, F, 11, 3.79, 0xd8d5cc);

  // left louvred screen
  pano('frente', 0.45, 4.85, 0.3, 3.65, 1.28, 'liso', 0x77777a);
  for (let i = 0; i < 17; i++) {
    const y = 0.4 + i * 0.19;
    caja(0.45, 4.9, y, y + 0.11, 1.17, 1.3, 'metal', i % 5 === 3 ? ROJ : NEG);
  }
  for (const x of [0.45, 1.9, 3.35, 4.8]) caja(x, x + 0.1, 0, 3.7, 1.14, 1.3, 'metal', NEG);

  // vehicle passage: dark end, oblique louvred wall on the right
  pano('frente', 4.9, 10, 0, 3.8, 10.98, 'liso', 0x1d1d1f);
  ventana('frente', 5.3, 6.6, 0.1, 2.6, 10.96, {vidrio: OSC, marco: MAR, nx: 2});
  pano('der', 1.3, 11, 0, 3.8, 4.92, 'liso', 0x5a5855);
  cuad([10, 0, 2.4], [8.1, 0, 10.98], [8.1, 3.79, 10.98], [10, 3.79, 2.4], 'liso', 0x3a3734);
  for (let i = 0; i < 12; i++) {
    const y = 0.2 + i * 0.3;
    cuad([9.95, y, 2.38], [8.05, y, 10.96], [8.05, y + 0.12, 10.96], [9.95, y + 0.12, 2.38], 'liso', i % 3 === 1 ? ROJ : 0x8b867d);
  }
  caja(5.1, 7.0, 3.42, 3.8, 1.7, 1.8, 'liso', 0xb9b9b6);
  aviso('frente', 5.15, 6.95, 3.46, 3.74, 1.68, 'ALTURA MÁXIMA', {fondo: 0xc9c9c6, tinta: 0x222222});

  // glazed entrance and slats on the right
  ventana('frente', 10.9, 12.6, 0.1, 3.6, 2.4, {vidrio: OSC, marco: NEG, ny: 2});
  ventana('frente', 12.6, 14.2, 0.1, 3.6, 2.4, {vidrio: OSC, marco: NEG, nx: 2});
  ventana('frente', 14.2, 15.7, 0.1, 3.6, 2.4, {vidrio: OSC, marco: NEG, ny: 2});
  for (let i = 0; i < 10; i++) {
    const y = 0.3 + i * 0.36;
    const c = i % 2 ? ROJ : NEG;
    caja(10, 12.6, y, y + 0.08, 2.22, 2.4, 'metal', c);
    caja(14.2, X1, y, y + 0.08, 2.22, 2.4, 'metal', c);
  }
  for (const x of [10, 10.8, 12.55, 14.15, 15.7, 16.4]) caja(x, x + 0.09, 0, 3.79, 2.2, 2.4, 'metal', NEG);
  // right wing opening
  ventana('frente', 16.7, 19.5, 0.3, 3.7, 1.5, {vidrio: 0x1f262a, marco: NEG, nx: 2});
  for (let i = 0; i < 5; i++) caja(16.6, 19.6, 0.6 + i * 0.7, 0.7 + i * 0.7, 1.34, 1.5, 'metal', ROJ);

  // address wall
  caja(0.9, 5.3, 0, 1.15, 0.94, 1.3, 'concreto', BLA);
  aviso('frente', 1.6, 3.4, 0.65, 0.95, 0.92, 'Cra. 10 Nº 93-42', {fondo: 0xc2c1bc, tinta: 0x222222});
  aviso('frente', 4.3, 4.85, 0.25, 0.95, 0.92, 'B', {fondo: 0x3a3b3d, tinta: 0xe8e8e8});

  // ---------- BRICK TOWER ----------
  caja(X0, X1, 3.8, 19.6, R, ZB, 'ladrillo', BR2);
  caja(X0, 4.3, 3.8, 20.3, F, R, 'ladrillo', BR);
  caja(15.7, X1, 3.8, 20.3, F, R, 'ladrillo', BR);
  caja(4.3, 15.7, 3.8, 4.75, F, R, 'ladrillo', BR);

  // glazed bay (left) with brick bands
  caja(4.3, 11.1, 4.75, 16, F + 0.15, R, 'concreto', CON);
  caja(4.6, 11.2, 4.75, 5.1, F - 0.1, F + 0.15, 'concreto', BLA);
  sof(4.6, 11.2, F - 0.1, F + 0.15, 4.75, CON);
  // recessed plaster wall of the balconies
  caja(11.1, 15.7, 4.75, 16, R - 0.1, R, 'liso', PLA);

  for (let k = 0; k < 4; k++) {
    const y = 5.1 + 3 * k, yt = y + 1.9;
    ventana('frente', 4.8, 11.05, y, yt, F + 0.15, {vidrio: k === 3 ? 0x46525e : VID, marco: 0x9a9c9c, grosor: 0.05, nx: 3});
    ventana('frente', 4.36, 4.7, y, yt, F + 0.15, {vidrio: 0x93a2aa, marco: 0xf0f0ee, grosor: 0.06});
    ventana('der', F + 0.2, R - 0.25, y, yt, 11.1, {vidrio: VID, marco: 0x9a9c9c, grosor: 0.05});
    // blinds and curtains seen in the glass
    if (k === 0) {
      pano('frente', 4.88, 5.5, y + 0.06, yt - 0.06, F + 0.12, 'liso', 0xc4c2b0);
      pano('frente', 8.99, 10.95, y + 0.06, yt - 0.06, F + 0.12, 'liso', 0xc4c2b0);
    }
    if (k === 1) {
      pano('frente', 4.88, 6.82, y + 0.06, yt - 0.06, F + 0.12, 'liso', 0xcfd3d3);
      pano('frente', 6.94, 10.95, yt - 0.65, yt - 0.06, F + 0.12, 'liso', 0xcfd3d3);
    }
    if (k < 3) {
      caja(4.7, 11.15, yt, yt + 1.1, F, F + 0.15, 'ladrillo', BR);
      sof(4.7, 11.15, F, F + 0.15, yt, CON);
      // balcony slab
      caja(11.1, 15.7, yt, yt + 0.75, F + 0.04, R, 'concreto', 0xd3cdbf);
      sof(11.1, 15.7, F + 0.04, R, yt - 0.01, 0xd9d5cb);
    }
    // balcony doors
    const p = k === 0 ? 4.75 : y - 0.35;
    ventana('frente', 11.5, 14.6, p + 0.05, yt - 0.1, R - 0.1, {vidrio: OSC, marco: 0xa9a9a5, grosor: 0.06, nx: 2});
    caja(11.5, 14.6, yt - 0.62, yt - 0.56, R - 0.18, R - 0.1, 'metal', 0xa9a9a5);
    // horizontal-bar railing
    for (let i = 0; i < 4; i++) {
      const h = p + 0.2 + i * 0.2;
      caja(11.12, 15.7, h, h + 0.035, F + 0.1, F + 0.14, 'metal', 0xc9cbcb);
    }
    for (let i = 0; i < 5; i++) {
      const x = 11.16 + i * 1.11;
      caja(x, x + 0.045, p, p + 0.84, F + 0.1, F + 0.15, 'metal', 0xb5b7b7);
    }
  }

  // top-floor terrace: deep opening across the full width
  caja(4.3, 15.7, 16, 16.85, F, R, 'ladrillo', BR);
  caja(4.3, 15.7, 16.85, 17.1, F, F + 0.3, 'ladrillo', BR);
  sof(4.3, 15.7, F, R, 15.99, 0xd9d5cb);
  caja(4.3, 15.7, 16.85, 19.1, R - 0.1, R, 'liso', PLA);
  ventana('frente', 5.0, 9.4, 16.95, 18.8, R - 0.1, {vidrio: OSC, marco: 0x8b8b88, nx: 3});
  ventana('frente', 10.4, 15.0, 16.95, 18.8, R - 0.1, {vidrio: OSC, marco: 0x8b8b88, nx: 3});
  caja(4.3, 15.7, 19.1, 19.6, F, R, 'ladrillo', BR);
  caja(4.3, 15.7, 19.6, 20.3, F, F + 0.3, 'ladrillo', BR);
  sof(4.3, 15.7, F, R, 19.09, 0xd9d5cb);

  // planting on the terrace edge and roof
  const mata = (x, y, z, r, h, c) => {
    caja(x - r * 0.6, x + r * 0.6, y, y + h * 0.4, z - r * 0.6, z + r * 0.6, 'liso', c);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4, dx = Math.cos(a) * r, dz = Math.sin(a) * r;
      cuad([x - dx * 0.5, y, z - dz * 0.5], [x + dx * 0.5, y, z + dz * 0.5],
           [x + dx, y + h * 0.65, z + dz], [x - dx * 0.3, y + h, z - dz * 0.3], 'liso', i % 2 ? c : 0x6f8a3c);
    }
  };
  mata(4.9, 16.85, F + 0.7, 0.4, 0.9, 0x5f7d35);
  mata(6.2, 16.85, F + 0.7, 0.45, 1.1, 0x58752f);
  mata(7.8, 16.85, F + 0.7, 0.55, 1.5, 0x64803a);
  mata(9.7, 16.85, F + 0.7, 0.5, 1.3, 0x5a7833);
  mata(11.6, 13.75, F + 0.55, 0.3, 0.7, 0x5f7d35);
  mata(15.2, 13.75, F + 0.55, 0.35, 0.9, 0x5f7d35);
  mata(15.3, 7.75, F + 0.55, 0.3, 1.2, 0x7d9a3a);

  // ---------- SIDE FACADES ----------
  const vanos = [[4.0, 5.9, 2], [7.4, 9.7, 2], [10.8, 11.7, 1], [12.7, 14.4, 2],
                 [19.6, 21.0, 1], [22.0, 23.9, 2], [24.8, 25.6, 1], [26.6, 28.6, 2]];
  for (const [cara, p, s] of [['der', X1, 1], ['izq', X0, -1]]) {
    const b = (o, y0, y1, z0, z1, m, c) =>
      caja(Math.min(p, p + s * o), Math.max(p, p + s * o), y0, y1, z0, z1, m, c);
    b(0.07, 5.1, 19.9, 15.3, 18.6, 'concreto', 0xbdb8ac);
    for (let k = 0; k < 5; k++) {
      const y0 = 5.35 + 3 * k, y1 = y0 + 1.7;
      for (const [z0, z1, n] of vanos) {
        ventana(cara, z0, z1, y0, y1, p, {vidrio: 0x4b5860, marco: 0x55504a, nx: n});
        b(0.04, y0, y1, z1, z1 + 0.45, 'liso', 0xcac5b8);
        b(0.1, y0 - 0.1, y0, z0 - 0.05, z1 + 0.45, 'concreto', 0xb5aea0);
      }
      ventana(cara, 16.5, 17.3, y0 + 0.3, y1, p + s * 0.07, {vidrio: 0x4b5860, marco: 0x55504a});
    }
  }

  // ---------- BACK ----------
  for (let k = 0; k < 5; k++) {
    const y0 = 5.35 + 3 * k;
    rejilla(4.3, 15.7, y0, y0 + 1.7, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x4b5860, marco: 0x55504a, nx: 2});
      caja(a0, a1, b0 - 0.1, b0, ZB, ZB + 0.1, 'concreto', 0xb5aea0);
    }, {margenX: 0.45, margenY: 0});
  }
  techo(X0, X1, ZB, 35.3, 3.82, 'concreto', GRI);
  ventana('fondo', 5, 8, 1, 2.8, 35.5, {vidrio: OSC, marco: MAR, nx: 2});
  ventana('fondo', 12, 15, 1, 2.8, 35.5, {vidrio: OSC, marco: MAR, nx: 2});

  // ---------- ROOF ----------
  techo(X0 + 0.25, X1 - 0.25, F + 0.3, ZB - 0.25, 19.63, 'concreto', 0x96918a);
  caja(X0, X0 + 0.25, 19.6, 20.3, R, ZB, 'ladrillo', BR);
  caja(X1 - 0.25, X1, 19.6, 20.3, R, ZB, 'ladrillo', BR);
  caja(X0 + 0.25, X1 - 0.25, 19.6, 20.3, ZB - 0.25, ZB, 'ladrillo', BR);
  // chimneys
  for (const [x, z] of [[5.2, 2.6], [5.2, 21], [14.2, 24]]) {
    caja(x, x + 0.9, 19.6, 21.3, z, z + 0.8, 'ladrillo', BR2);
    caja(x + 0.12, x + 0.78, 21.3, 21.5, z + 0.12, z + 0.68, 'liso', 0x3a3532);
    caja(x - 0.08, x + 0.98, 21.5, 21.7, z - 0.08, z + 0.88, 'concreto', 0x9a8d80);
  }
  // stair and lift housing
  caja(8.2, 12.2, 19.6, 21.6, 14.5, 19, 'ladrillo', BR2);
  techo(8.3, 12.1, 14.6, 18.9, 21.62, 'concreto', GRI);
  ventana('frente', 9.6, 10.6, 19.7, 21.4, 14.5, {vidrio: OSC, marco: MAR});
  // roof garden
  mata(7.0, 19.6, 1.9, 0.45, 1.0, 0x5f7d35);
  mata(11.6, 19.6, 2.3, 0.7, 1.9, 0x4f6a35);
  mata(13.8, 19.6, 2.2, 0.8, 1.9, 0x4a6332);
  mata(15.5, 19.6, 2.0, 0.5, 1.2, 0x6b8838);
  for (let i = 0; i < 5; i++) mata(15.6, 19.6, 5 + i * 2.1, 0.5, 1.2 + (i % 3) * 0.25, 0x55723a);
}
