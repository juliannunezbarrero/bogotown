export const medidas = { ancho: 21.2, fondo: 15.7, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a7a5e, LAD2 = 0x8c6e55, OCRE = 0xa87c28, NEGRO = 0x24221f;
  const VID = 0x5d6872, VID2 = 0x46505a, CONC = 0x9b9488, GRIS = 0x85837d, VERDE = 0x1f3a30;
  const R = 20.92, B = 15.5, Y0 = 3.3, H = 2.8;
  const Z1 = 1.1, Z2 = 0.8, Z3 = 0.4, Z4 = 1.2;

  // ---------- main volumes ----------
  caja(0, 0.06, 0, 14.6, Z1, B, 'concreto', CONC); // party wall skin
  caja(0.06, 20.1, 0, Y0, 2.0, 15.3, 'ladrillo', LAD2);
  caja(0.06, 4.2, Y0, 14.6, Z1, B, 'ladrillo', LAD);
  caja(4.2, 10.6, Y0, 15.2, Z2, B, 'ladrillo', LAD);
  caja(10.6, 17.1, Y0, 15.2, Z3, B, 'ladrillo', LAD);
  caja(17.1, R, Y0, 15.2, Z4, B, 'ladrillo', LAD);

  // ochre edge band and soffit above the recessed ground floor
  const bandas = [[0.06, 4.2, Z1], [4.2, 10.6, Z2], [10.6, 17.1, Z3], [17.1, R, Z4]];
  for (const [a, b, z] of bandas) {
    caja(a, b, 3.1, 3.32, z - 0.03, 2.05, 'liso', OCRE);
    cuad([a, 3.1, z - 0.03], [b, 3.1, z - 0.03], [b, 3.1, 2.05], [a, 3.1, 2.05], 'liso', 0x8d7544);
  }
  caja(20.05, R + 0.03, 3.1, 3.32, Z4, B, 'liso', OCRE);
  cuad([20.05, 3.1, Z4], [R + 0.03, 3.1, Z4], [R + 0.03, 3.1, B], [20.05, 3.1, B], 'liso', 0x8d7544);

  // ---------- window with ochre lintel ----------
  const vano = (cara, a0, a1, y0, y1, p, nx, vidrio) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio || VID, marco: NEGRO, nx, ny: 1, grosor: 0.06 });
    pano(cara, a0 - 0.05, a1 + 0.05, y1, y1 + 0.14, p + s * 0.025, 'liso', OCRE);
  };

  // ---------- four typical storeys ----------
  for (let k = 0; k < 4; k++) {
    const y0 = Y0 + H * k + 0.95, y1 = y0 + 1.5;
    const v = k % 2 ? VID2 : VID;
    // main facade
    vano('frente', 1.85, 3.6, y0, y1, Z1, 2, VID2);
    vano('frente', 5.6, 9.95, y0, y1, Z2, 6, v);
    vano('frente', 10.95, 15.4, y0, y1, Z3, 6, VID);
    // window wrapping the right-hand corner
    vano('frente', 17.6, R, y0, y1, Z4, 4, VID2);
    vano('der', Z4, 3.9, y0, y1, R, 3, VID2);
    caja(R - 0.06, R + 0.05, y0, y1, Z4 - 0.05, Z4 + 0.06, 'metal', NEGRO);
    // right side
    vano('der', 5.7, 7.5, y0, y1, R, 2, v);
    vano('der', 9.7, 14.2, y0, y1, R, 5, VID);
    // back
    vano('fondo', 1.8, 4.2, y0, y1, B, 3, VID);
    vano('fondo', 6.6, 8.2, y0 + 0.3, y1, B, 2, VID2);
    vano('fondo', 10.2, 14.2, y0, y1, B, 5, VID);
    vano('fondo', 16.4, 19.4, y0, y1, B, 4, VID);
  }

  // rental notices behind the glass
  aviso('frente', 6.9, 8.7, 10.75, 11.3, Z2 - 0.08, 'SE ARRIENDA', { fondo: 0xd9dcdc, tinta: 0xb04a3c });
  aviso('der', 2.2, 3.5, 7.4, 8.1, R + 0.08, 'SE ARRIENDA', { fondo: 0xe6e6e2, tinta: 0x3a5a90 });

  // ---------- plinth and front steps ----------
  caja(0.06, 19.5, 0, 0.45, 0.4, 2.05, 'concreto', 0x8a8278);
  caja(19.5, R, 0, 0.45, 1.25, 15.4, 'concreto', 0x8a8278);
  caja(4.6, 19.3, 0, 0.3, 0.05, 0.45, 'concreto', 0x94897d);
  caja(4.6, 19.3, 0, 0.15, -0.3, 0.1, 'concreto', 0x94897d);

  // ---------- ground floor, main street ----------
  const P = 2.0, S = 1.93;
  const local = (a0, a1, nx, vidrio) =>
    ventana('frente', a0, a1, 0.47, 2.55, P, { vidrio, marco: NEGRO, nx, ny: 1, grosor: 0.08 });
  for (const [a, b] of [[0.06, 0.6], [4.3, 5.0], [9.3, 10.1], [12.8, 13.15], [16.2, 16.6]])
    caja(a, b, 0.4, 3.12, 1.35, 2.02, 'ladrillo', LAD);
  local(0.8, 4.2, 3, 0x39424a);
  pano('frente', 0.7, 4.25, 2.55, 3.1, S, 'liso', 0x4a2a28);
  local(5.1, 9.2, 5, 0x3a4248);
  aviso('frente', 5.1, 9.2, 2.6, 3.08, S, 'GUAGUANEY', { fondo: 0x2a2220, tinta: 0xc9963a });
  local(10.2, 12.7, 3, 0x55606a);
  aviso('frente', 10.2, 12.7, 2.6, 3.08, S, 'Cafetería', { fondo: 0x2b2a30, tinta: 0xe8e4dc });
  local(13.25, 16.1, 3, 0x3a4248);
  aviso('frente', 13.25, 16.1, 2.6, 3.08, S, 'EAT IT DELIVERY', { fondo: 0x5c2022, tinta: 0xeee6da });
  pano('frente', 16.6, 20.1, 0.45, 3.1, 1.97, 'liso', 0x1b1a1b);
  ventana('frente', 16.8, 18.0, 0.47, 2.5, 1.95, { vidrio: 0x30363c, marco: NEGRO, nx: 2 });
  aviso('frente', 18.1, 20.0, 1.9, 2.75, S, 'Pizza Hut', { fondo: 0x1b1a1b, tinta: 0xf2f0ec });

  // ---------- ground floor, right side ----------
  const D = 20.1;
  pano('der', 2.0, 6.4, 0.45, 3.1, D + 0.02, 'liso', 0x1b1a1b);
  aviso('der', 2.2, 4.6, 1.9, 2.75, D + 0.06, 'Pizza Hut', { fondo: 0x1b1a1b, tinta: 0xf2f0ec });
  ventana('der', 4.7, 6.3, 0.47, 2.5, D + 0.03, { vidrio: 0x30363c, marco: NEGRO, nx: 2 });
  ventana('der', 6.9, 10.2, 0.47, 2.5, D, { vidrio: 0x3a4248, marco: NEGRO, nx: 4 });
  pano('der', 6.9, 10.2, 2.55, 3.08, D + 0.05, 'liso', 0x5a2430);
  pano('der', 10.9, 14.6, 0.45, 2.8, D + 0.03, 'liso', 0x8a6226);
  for (let i = 0; i < 6; i++)
    pano('der', 11.2 + i * 0.6, 11.24 + i * 0.6, 0.5, 2.75, D + 0.05, 'liso', 0x573c18);

  // ---------- ground floor, back ----------
  ventana('fondo', 3.0, 6.0, 1.2, 2.5, 15.3, { vidrio: VID2, marco: NEGRO, nx: 4 });
  pano('fondo', 9.0, 10.2, 0, 2.3, 15.33, 'metal', 0x4a4a48);
  ventana('fondo', 13.0, 16.5, 1.2, 2.5, 15.3, { vidrio: VID2, marco: NEGRO, nx: 4 });

  // ---------- roof surfaces ----------
  techo(0.1, 4.2, Z1 + 0.05, 15.45, 14.62, 'concreto', GRIS);
  techo(4.2, 17.1, Z2 + 0.05, 15.45, 15.22, 'concreto', GRIS);
  techo(17.1, R, 8.5, 15.45, 15.22, 'concreto', GRIS);

  // ---------- stepped attic on the left ----------
  caja(1.5, 4.2, 14.6, 15.8, 2.4, 4.6, 'ladrillo', LAD);
  ventana('frente', 2.7, 4.1, 14.75, 15.65, 2.4, { vidrio: 0x9aa3a6, marco: NEGRO, nx: 2 });
  caja(2.6, 4.2, 15.8, 15.9, 1.9, 2.6, 'metal', 0xb9bab6);
  caja(0.06, 4.2, 14.6, 17.0, 4.6, 14.0, 'ladrillo', LAD2);
  caja(4.2, 10.8, 15.2, 17.2, 3.0, 13.0, 'ladrillo', LAD);
  ventana('frente', 6.0, 10.2, 15.3, 16.7, 3.0, { vidrio: VID2, marco: NEGRO, nx: 5 });
  techo(0.1, 4.15, 4.65, 13.95, 17.02, 'concreto', GRIS);
  techo(4.25, 10.75, 3.05, 12.95, 17.22, 'concreto', GRIS);
  ventana('fondo', 5.2, 9.6, 15.5, 16.8, 13.0, { vidrio: VID, marco: NEGRO, nx: 5 });

  // ---------- attic with single-pitch roof, right of centre ----------
  const ax = 10.8, bx = 15.75, ya = 18.9, yb = 17.5, za = 2.0, zb = 9.0;
  cuad([ax, 15.2, za], [bx, 15.2, za], [bx, yb, za], [ax, ya, za], 'ladrillo', LAD);
  cuad([ax, 15.2, zb], [bx, 15.2, zb], [bx, yb, zb], [ax, ya, zb], 'ladrillo', LAD);
  cuad([ax, 15.2, za], [ax, 15.2, zb], [ax, ya, zb], [ax, ya, za], 'ladrillo', LAD);
  cuad([bx, 15.2, za], [bx, 15.2, zb], [bx, yb, zb], [bx, yb, za], 'ladrillo', LAD);
  cuad([ax, ya, za], [bx, yb, za], [bx, yb, zb], [ax, ya, zb], 'concreto', 0x7a6a5c);
  ventana('frente', 11.2, 13.7, 15.4, 17.4, za, { vidrio: VID2, marco: NEGRO, nx: 3 });

  // ---------- terrace glass balustrades ----------
  baranda('frente', 5.5, 10.6, 15.2, Z2 + 0.08, { alto: 1.0, color: NEGRO, vidrio: 0xb4bfc0 });
  baranda('frente', 10.6, 15.7, 15.2, Z3 + 0.08, { alto: 1.0, color: NEGRO, vidrio: 0xa9b6b8 });
  for (let i = 0; i <= 6; i++) {
    const x = 5.55 + i * 0.83;
    caja(x, x + 0.05, 15.2, 16.22, Z2 + 0.03, Z2 + 0.1, 'metal', NEGRO);
  }
  for (let i = 0; i <= 6; i++) {
    const x = 10.62 + i * 0.83;
    caja(x, x + 0.05, 15.2, 16.22, Z3 + 0.03, Z3 + 0.1, 'metal', NEGRO);
  }
  baranda('izq', Z3 + 0.08, 2.0, 15.2, 10.68, { alto: 1.0, color: NEGRO, vidrio: 0xb4bfc0 });
  aviso('frente', 12.7, 13.75, 15.35, 16.1, Z3 + 0.01, 'SE VENDE', { fondo: 0xe8e6e0, tinta: 0xc0392b });

  // ---------- brick chimneys ----------
  caja(4.2, 5.5, 14.6, 17.9, Z2, 2.6, 'ladrillo', LAD);
  pano('frente', 4.35, 5.35, 17.55, 17.75, Z2 - 0.02, 'liso', 0x4a3c32);
  caja(15.7, 17.1, 15.2, 20.3, Z3, 2.7, 'ladrillo', LAD);
  pano('frente', 15.9, 16.9, 19.85, 20.12, Z3 - 0.02, 'liso', 0x3e322a);
  techo(4.4, 5.3, 1.0, 2.4, 17.92, 'liso', 0x4a3c32);
  techo(15.9, 16.9, 0.6, 2.5, 20.32, 'liso', 0x3e322a);
  caja(18.9, 20.5, 15.2, 18.7, 8.7, 10.2, 'ladrillo', LAD);
  techo(19.1, 20.3, 8.9, 10.0, 18.72, 'liso', 0x3e322a);

  // ---------- sloping roof over the right-hand corner ----------
  const sx = 17.1, sy = 16.6, ze = 8.5;
  cuad([sx, 15.2, Z4], [R, 15.2, Z4], [R, 15.25, Z4], [sx, sy, Z4], 'ladrillo', LAD);
  cuad([sx, 15.2, ze], [R, 15.2, ze], [R, 15.25, ze], [sx, sy, ze], 'ladrillo', LAD);
  cuad([sx, 15.2, Z4], [sx, 15.2, ze], [sx, sy, ze], [sx, sy, Z4], 'ladrillo', LAD);
  cuad([sx, sy, Z4], [R, 15.25, Z4], [R, 15.25, ze], [sx, sy, ze], 'concreto', 0x99968f);

  // ---------- glazed penthouse with dark overhanging roof ----------
  caja(15.75, 18.6, 15.2, 17.6, 3.6, 8.4, 'ladrillo', LAD2);
  ventana('frente', 17.15, 18.55, 16.6, 17.5, 3.6, { vidrio: VID2, marco: NEGRO, nx: 2 });
  ventana('der', 3.7, 8.3, 16.2, 17.5, 18.6, { vidrio: VID2, marco: NEGRO, nx: 5 });
  caja(15.75, 19.1, 17.6, 17.8, 3.1, 8.65, 'metal', 0x34383a);
  cuad([15.75, 17.6, 3.1], [19.1, 17.6, 3.1], [19.1, 17.6, 8.65], [15.75, 17.6, 8.65], 'liso', 0x2b2e30);

  // ---------- rear terrace enclosure with dark green canopy ----------
  caja(17.6, 20.3, 15.2, 16.55, 10.2, 14.8, 'liso', 0x4b4a45);
  ventana('der', 10.3, 14.7, 15.3, 16.5, 20.3, { vidrio: VID2, marco: VERDE, nx: 6 });
  ventana('fondo', 17.7, 20.2, 15.3, 16.5, 14.8, { vidrio: VID2, marco: VERDE, nx: 3 });
  caja(17.3, R, 16.55, 16.75, 10.2, 15.3, 'metal', VERDE);
  cuad([17.3, 16.55, 10.2], [R, 16.55, 10.2], [R, 16.55, 15.3], [17.3, 16.55, 15.3], 'liso', 0x18291f);
  baranda('der', 10.3, 15.3, 15.2, R - 0.1, { alto: 0.7, color: VERDE, cada: 0.5 });
}
