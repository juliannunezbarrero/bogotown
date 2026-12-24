export const medidas = { ancho: 22.9, fondo: 41.4, alto: 39.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BAND = 0x8f8a7e, CONC = 0x98917f, BRICK = 0xb09d87, PIER = 0xbcab95;
  const DARK = 0x34353b, FRAME = 0x1d2025, GLASS = 0x6f7f8c, GDARK = 0x3a444b;
  const CURT = 0xc9cccb, RAIL = 0x9fb0b8, SOFF = 0xbdb5a6;
  const H = 2.95, B = 0.82;
  const F = n => 4.4 + (n - 2) * H; // floor level of storey n
  const Z = 1.5;                    // recessed wall plane
  const T8 = F(8), TOP = F(13);

  // ---------- main 7-storey body ----------
  caja(0, 22.9, 0, T8, Z, 5.2, 'ladrillo', BRICK);
  caja(0, 22.9, 0, T8, 5.2, 22, 'concreto', CONC);
  // side parapets of the terrace
  caja(0, 0.2, T8, T8 + 0.5, 5.2, 22, 'concreto', CONC);
  caja(22.7, 22.9, T8, T8 + 0.5, 5.2, 22, 'concreto', CONC);
  caja(0.2, 22.7, T8, T8 + 0.5, 21.8, 22, 'concreto', CONC);
  techo(0.2, 22.7, 5.2, 21.8, T8 + 0.02, 'liso', 0x8b857b);

  // ---------- ground floor ----------
  const gt = F(2) - B;
  pano('frente', 2.8, 20.2, 0, gt, Z - 0.03, 'liso', DARK);
  const gw = (a, b, n) => {
    ventana('frente', a, b, 0.95, gt - 0.12, Z - 0.05, {vidrio: GDARK, marco: FRAME, nx: n, ny: 1, grosor: 0.09});
    ventana('frente', a, b, 0.2, 0.95, Z - 0.05, {vidrio: 0x2b3236, marco: FRAME, nx: n, ny: 1, grosor: 0.09});
  };
  gw(2.9, 4.5, 1);
  gw(5.0, 9.2, 2);
  gw(12.35, 17.5, 3);
  gw(18.0, 20.1, 1);
  // dark pillars
  caja(4.5, 5.0, 0, gt, Z - 0.2, Z, 'liso', 0x25262b);
  caja(17.5, 18.0, 0, gt, Z - 0.2, Z, 'liso', 0x25262b);
  // entrance door
  caja(10.8, 12.2, 0, 2.55, Z - 0.09, Z, 'metal', 0x17181c);
  caja(10.9, 12.1, 0.04, 2.45, Z - 0.13, Z - 0.08, 'metal', 0x292a30);
  caja(11.88, 11.94, 1.0, 1.25, Z - 0.18, Z - 0.12, 'metal', 0xb8b8b8);
  pano('frente', 11.3, 11.8, 2.1, 2.35, Z - 0.14, 'liso', 0xd8d8d2);
  caja(10.4, 10.55, 1.35, 1.6, Z - 0.09, Z - 0.02, 'liso', 0xdedede);
  // lamp on the first band
  caja(11.05, 11.25, F(2) - 0.45, F(2) - 0.25, -0.12, 0, 'liso', 0xe4e4e0);

  // ---------- horizontal concrete bands, storeys 2 to 8 ----------
  for (let n = 2; n <= 8; n++) {
    caja(0.7, 22.1, F(n) - B, F(n), 0, Z, 'concreto', BAND);
  }

  // ---------- typical storeys 2 to 7 ----------
  for (let n = 2; n <= 7; n++) {
    const y = F(n), t = F(n + 1) - B;
    // brick piers
    caja(4.9, 5.4, y, t, 0.06, Z, 'ladrillo', PIER);
    caja(17.2, 17.75, y, t, 0.06, Z, 'ladrillo', PIER);
    // projecting glazed boxes
    caja(5.4, 8.6, y, t, 0.12, Z, 'liso', DARK);
    caja(14.3, 17.2, y, t, 0.12, Z, 'liso', DARK);
    const gl = n === 2 ? CURT : (n === 6 ? 0x9aa5ab : GLASS);
    const gr = n === 2 ? 0xdcdedd : (n === 4 ? 0xa9b0b3 : 0x7d8b95);
    ventana('frente', 5.4, 8.6, y, t, 0.11, {vidrio: gl, marco: FRAME, nx: 2, ny: 2, grosor: 0.09});
    ventana('frente', 14.3, 17.2, y, t, 0.11, {vidrio: gr, marco: FRAME, nx: 2, ny: 2, grosor: 0.09});
    ventana('der', 0.14, Z - 0.05, y, t, 8.61, {vidrio: GDARK, marco: FRAME, nx: 1, ny: 2});
    ventana('izq', 0.14, Z - 0.05, y, t, 14.29, {vidrio: GDARK, marco: FRAME, nx: 1, ny: 2});
    // recessed central balcony
    pano('frente', 8.6, 14.3, y, t, Z - 0.03, 'liso', DARK);
    ventana('frente', 8.75, 9.7, y, t - 0.12, Z - 0.05, {vidrio: 0x59656d, marco: FRAME});
    ventana('frente', 11.5, 14.2, y, t - 0.12, Z - 0.05, {vidrio: n === 2 ? 0xb4bab8 : 0x77848a, marco: FRAME, nx: 2, ny: 1});
    caja(11.3, 11.4, y, t - 0.2, 0.55, Z, 'metal', 0x25262c);
    baranda('frente', 8.65, 14.25, y, 0.08, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1});
    // corner balconies
    ventana('frente', 1.9, 4.85, y, t - 0.08, Z - 0.03, {vidrio: 0x5d6a70, marco: FRAME, nx: 2, ny: 1, grosor: 0.09});
    ventana('frente', 17.8, 20.9, y, t - 0.08, Z - 0.03, {vidrio: 0x6b7a84, marco: FRAME, nx: 2, ny: 1, grosor: 0.09});
    baranda('frente', 0.78, 4.88, y, 0.08, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1});
    baranda('frente', 17.77, 22.02, y, 0.08, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1});
    baranda('izq', 0.08, Z, y, 0.78, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1});
    baranda('der', 0.08, Z, y, 22.02, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1});
  }
  // "for sale" banner on the right balcony
  aviso('frente', 19.3, 20.7, F(5) + 0.2, F(5) + 0.85, 0.0, 'SE VENDE', {fondo: 0xc9c3b8, tinta: 0xb5452f});

  // ---------- terrace over storey 7 ----------
  baranda('frente', 0.78, 22.02, T8, 0.08, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.2});
  baranda('izq', 0.08, 5.2, T8, 0.78, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.2});
  baranda('der', 0.08, 5.2, T8, 22.02, {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.2});

  // ---------- set-back tower, storeys 8 to 12 ----------
  const W = 2.9, P = 1.3;
  caja(5.2, 19.4, T8, TOP, W, 18, 'ladrillo', BRICK);
  caja(19.4, 20.0, T8, TOP - 1.2, 6, 15, 'ladrillo', BRICK);
  // dark vertical recess between the balconies
  pano('frente', 9.9, 11.0, T8, F(11) - 0.7, W - 0.03, 'liso', DARK);
  const rail = {alto: 1.0, color: FRAME, vidrio: RAIL, cada: 1.1};
  for (let n = 8; n <= 12; n++) {
    const y = F(n), t = F(n + 1) - 0.75;
    if (n === 9 || n === 10) {
      caja(5.7, 9.9, y - 0.75, y, P, W, 'concreto', BAND);
      caja(11.0, 19.1, y - 0.75, y, P, W, 'concreto', BAND);
      baranda('frente', 5.78, 9.82, y, P + 0.08, rail);
      baranda('izq', P + 0.08, W, y, 5.78, rail);
      baranda('der', P + 0.08, W, y, 9.82, rail);
      baranda('frente', 11.08, 19.02, y, P + 0.08, rail);
      baranda('izq', P + 0.08, W, y, 11.08, rail);
      baranda('der', P + 0.08, W, y, 19.02, rail);
    }
    if (n >= 11) {
      caja(4.9, 19.4, y - 0.75, y, P, W, 'concreto', BAND);
      caja(4.9, 5.2, y - 0.75, y, W, 7, 'concreto', BAND);
      baranda('frente', 4.98, 13.8, y, P + 0.08, rail);
      baranda('frente', 18.0, 19.32, y, P + 0.08, rail);
      baranda('izq', P + 0.08, 7, y, 4.98, rail);
      baranda('der', P + 0.08, W, y, 19.32, rail);
      // flush glazed box on the right
      caja(13.8, 18.0, y, t, P + 0.12, W, 'liso', DARK);
      ventana('frente', 13.8, 18.0, y, t, P + 0.11, {vidrio: 0x8b9aa4, marco: FRAME, nx: 3, ny: 2, grosor: 0.08});
      ventana('izq', P + 0.15, W - 0.05, y, t, 13.79, {vidrio: GDARK, marco: FRAME, nx: 1, ny: 2});
      ventana('der', P + 0.15, W - 0.05, y, t, 18.01, {vidrio: GDARK, marco: FRAME, nx: 1, ny: 2});
      ventana('frente', 6.0, 9.6, y, t - 0.06, W - 0.03, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
      ventana('frente', 10.2, 13.6, y, t - 0.06, W - 0.03, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    } else {
      ventana('frente', 6.2, 9.6, y, t - 0.06, W - 0.03, {vidrio: 0x66747d, marco: FRAME, nx: 3, ny: 1});
      ventana('frente', 11.4, 14.6, y, t - 0.06, W - 0.03, {vidrio: 0x66747d, marco: FRAME, nx: 2, ny: 1});
      ventana('frente', 15.2, 18.7, y, t - 0.06, W - 0.03, {vidrio: 0x66747d, marco: FRAME, nx: 3, ny: 1});
    }
    // side and rear windows of the tower
    ventana('izq', 3.2, 6.2, y + 0.05, t, 5.18, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
    ventana('izq', 9.5, 10.5, y + 0.9, t, 5.18, {vidrio: GDARK, marco: FRAME});
    ventana('der', 3.2, 5.6, y + 0.05, t, 19.42, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
    rejilla(5.9, 18.7, y + 0.5, t, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 18.02, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }
  // projecting roof slab, parapets and machine room
  caja(4.9, 19.4, TOP - 0.75, TOP, P, W, 'concreto', BAND);
  caja(4.9, 5.2, TOP - 0.75, TOP, W, 7, 'concreto', BAND);
  techo(5.2, 19.4, W, 18, TOP + 0.02, 'liso', 0x8a857c);
  caja(4.9, 19.4, TOP, TOP + 0.35, P, P + 0.2, 'concreto', BAND);
  caja(5.2, 5.4, TOP, TOP + 0.35, P + 0.2, 18, 'concreto', BAND);
  caja(19.2, 19.4, TOP, TOP + 0.35, P + 0.2, 18, 'concreto', BAND);
  caja(5.4, 19.2, TOP, TOP + 0.35, 17.8, 18, 'concreto', BAND);
  caja(9, 15.5, TOP, 39.1, 8.5, 14.5, 'ladrillo', BRICK);
  caja(8.9, 15.6, 39.0, 39.2, 8.4, 14.6, 'concreto', BAND);
  pano('frente', 11.5, 12.5, TOP, TOP + 2.0, 8.47, 'metal', 0x4a4c50);

  // ---------- rear volume (inferred) ----------
  const RT = F(7), RZ = 37;
  caja(4, 19, 0, RT, 22, RZ, 'concreto', CONC);
  techo(4.2, 18.8, 22, RZ - 0.2, RT + 0.02, 'liso', 0x8b857b);
  caja(4, 4.2, RT, RT + 0.6, 22, RZ, 'concreto', BAND);
  caja(18.8, 19, RT, RT + 0.6, 22, RZ, 'concreto', BAND);
  caja(4.2, 18.8, RT, RT + 0.6, RZ - 0.2, RZ, 'concreto', BAND);
  for (let n = 1; n <= 6; n++) {
    const y = n === 1 ? 0 : F(n), t = F(n + 1) - B;
    rejilla(4.4, 18.6, y + 0.4, t, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, RZ + 0.02, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
    rejilla(23, 36.5, y + 0.7, t, 3, 1, (a, b, c, d) => {
      ventana('izq', a, b, c, d, 3.98, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      ventana('der', a, b, c, d, 19.02, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.9, margenY: 0});
    if (n > 1) caja(4, 19, y - 0.5, y, RZ, RZ + 0.15, 'concreto', BAND);
  }
}
