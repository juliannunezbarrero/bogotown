export const medidas = { ancho: 5.0, fondo: 15.0, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xb89a8b, ROSA2 = 0xa58879, BLANCO = 0xd2cec4, SUCIO = 0xa99f8f;
  const LADR = 0x96664a, TEJA = 0x80655a, TEJA2 = 0x65504a, MAD = 0x5a4636;
  const NEGRO = 0x20232c, CLARO = 0xdfe3e3, VERDE = 0x2f7554, VID = 0x36424a;

  // ---------- Street fence: painted sheet metal ----------
  caja(0, 5, 0, 3.0, 0.06, 0.14, 'metal', 0x6d7272);
  // ground slab and side returns tying the fence to the ruined walls behind
  caja(0, 5, 0, 0.08, 0.1, 1.5, 'concreto', 0x8b8377);
  caja(0, 0.1, 0, 2.95, 0.1, 1.55, 'metal', 0x6d7272);
  caja(4.88, 4.97, 0, 2.95, 0.1, 1.3, 'metal', 0x6d7272);
  pano('frente', 0, 5, 0, 0.12, 0.055, 'liso', 0x3b3d38);
  pano('frente', 0, 5, 0.12, 0.95, 0.055, 'liso', VERDE);
  pano('frente', 0, 5, 0.95, 1.95, 0.055, 'liso', CLARO);
  pano('frente', 0, 5, 1.95, 3.0, 0.055, 'liso', NEGRO);
  for (let i = 0; i <= 25; i++) {
    const x = Math.min(4.97, i * 0.2);
    pano('frente', x, x + 0.018, 0.12, 2.98, 0.05, 'liso', i % 6 === 0 ? 0xc6cccb : 0x59655f);
  }
  caja(0, 5, 2.95, 3.03, 0.04, 0.16, 'metal', 0x393d43);
  // graffiti: octagonal letters, white outline, dark body, grey centre
  const octo = (cx, cy, w, h, z, col) => {
    const c = Math.min(w, h) * 0.28;
    const a = cx - w / 2, b = cx + w / 2, d = cy - h / 2, e = cy + h / 2;
    cuad([a + c, d, z], [b - c, d, z], [b, d + c, z], [a, d + c, z], 'liso', col);
    cuad([a, d + c, z], [b, d + c, z], [b, e - c, z], [a, e - c, z], 'liso', col);
    cuad([a, e - c, z], [b, e - c, z], [b - c, e, z], [a + c, e, z], 'liso', col);
  };
  const letras = [[0.75, 1.15], [2.05, 0.9], [3.1, 0.9], [4.35, 0.95]];
  for (const [cx, w] of letras) {
    octo(cx, 1.72, w, 1.4, 0.042, 0xe9ecec);
    octo(cx, 1.72, w - 0.18, 1.2, 0.034, NEGRO);
    octo(cx, 1.72, w - 0.42, 0.88, 0.026, 0xb9c4c2);
    octo(cx, 1.72, w - 0.52, 0.76, 0.018, 0x465150);
  }
  cuad([0.1, 0.3, 0.036], [0.4, 0.3, 0.036], [1.5, 1.05, 0.036], [1.1, 1.05, 0.036], 'liso', 0xe9ecec);
  cuad([3.55, 1.0, 0.03], [3.7, 1.0, 0.03], [3.62, 2.2, 0.03], [3.5, 2.2, 0.03], 'liso', 0x8c3340);

  // ---------- Demolished front wing: roofless broken walls ----------
  const topes = [4.75, 4.8, 4.65, 4.7, 4.45, 4.5, 4.1, 3.75];
  for (let i = 0; i < topes.length; i++) {
    const x = i * 0.25;
    caja(x, x + 0.25, 0, topes[i], 1.5, 1.72, 'concreto', BLANCO);
    caja(x, x + 0.25, topes[i], topes[i] + 0.07, 1.5, 1.72, 'ladrillo', LADR);
  }
  // peeling plaster patches
  pano('frente', 0.1, 0.42, 3.7, 4.35, 1.49, 'ladrillo', LADR);
  pano('frente', 0.85, 1.5, 3.05, 3.4, 1.49, 'concreto', SUCIO);
  pano('frente', 1.5, 1.85, 3.3, 3.65, 1.49, 'ladrillo', 0xa67b5f);
  pano('frente', 0.5, 1.2, 4.2, 4.38, 1.49, 'concreto', SUCIO);
  // brick pier
  caja(2.05, 2.38, 0, 4.0, 1.5, 1.85, 'ladrillo', LADR);
  caja(2.1, 2.3, 4.0, 4.3, 1.5, 1.8, 'ladrillo', 0xa8795a);
  // left party wall, stepping down irregularly
  const lat = [4.7, 4.5, 4.6, 4.2, 4.35, 4.8];
  for (let i = 0; i < lat.length; i++) {
    const z = 1.72 + i * 0.597;
    caja(0, 0.2, 0, lat[i], z, z + 0.597, 'concreto', i % 2 ? BLANCO : 0xc4beb1);
  }
  // right inner wall remains, beside the patio
  caja(2.18, 2.38, 0, 2.6, 1.85, 3.2, 'ladrillo', LADR);
  caja(2.18, 2.38, 0, 1.7, 3.2, 5.3, 'concreto', SUCIO);
  techo(0.2, 2.18, 1.72, 5.3, 0.06, 'concreto', 0x8b8377);
  // low broken wall on the right of the frontage
  const bajos = [3.2, 3.35, 3.5, 3.75, 3.9];
  for (let i = 0; i < 5; i++) {
    const x = 2.38 + i * 0.52;
    caja(x, x + 0.52, 0, bajos[i], 1.24, 1.46, 'concreto', BLANCO);
    caja(x, x + 0.52, bajos[i], bajos[i] + 0.07, 1.24, 1.46, 'ladrillo', LADR);
  }
  caja(2.2, 2.42, 0, 3.2, 1.24, 1.55, 'ladrillo', LADR);
  // leftover timbers leaning among the ruins
  const viga = (xa, ya, xb, yb, z) => {
    cuad([xa, ya, z], [xa + 0.13, ya, z], [xb + 0.13, yb, z], [xb, yb, z], 'liso', MAD);
    cuad([xa, ya, z], [xa, ya, z + 0.13], [xb, yb, z + 0.13], [xb, yb, z], 'liso', 0x483729);
    cuad([xa + 0.13, ya, z], [xa + 0.13, ya, z + 0.13], [xb + 0.13, yb, z + 0.13], [xb + 0.13, yb, z], 'liso', 0x483729);
  };
  viga(0.9, 0, 2.05, 4.9, 2.1);
  viga(1.25, 0, 2.2, 4.3, 2.4);
  caja(1.55, 1.68, 0, 4.6, 2.2, 2.33, 'liso', MAD);
  caja(1.3, 2.1, 3.3, 3.42, 2.15, 2.27, 'liso', MAD);

  // ---------- Two-storey pink house ----------
  const zf = 5.3, zb = 11.35, xr = 4.8, al = 6.3, zm = 8.3, cum = 7.2;
  caja(0, xr, 0, al, zf, zb, 'concreto', ROSA);
  pano('frente', 0.02, xr - 0.02, 0, 0.5, zf - 0.01, 'concreto', 0x84766d);
  pano('frente', 0.02, xr - 0.02, 3.95, 4.05, zf - 0.012, 'concreto', ROSA2);
  // weathering
  pano('frente', 0.05, 0.5, 2.7, 3.8, zf - 0.014, 'concreto', 0xa98d80);
  pano('frente', 2.15, 2.75, 4.1, 4.75, zf - 0.014, 'concreto', 0xaf9082);
  // upper windows
  const op = { vidrio: VID, marco: 0xe2dfd8, grosor: 0.06, nx: 3, ny: 2 };
  for (const [a, b] of [[0.85, 1.85], [3.0, 4.1]]) {
    ventana('frente', a, b, 4.95, 5.75, zf, op);
    caja(a - 0.08, b + 0.08, 4.86, 4.94, zf - 0.1, zf, 'concreto', 0xc9b5a8);
  }
  // lower openings
  ventana('frente', 2.75, 3.25, 2.75, 3.5, zf, { vidrio: VID, marco: 0x6a5a50, nx: 1, ny: 2 });
  ventana('frente', 3.75, 4.5, 2.75, 3.5, zf, { vidrio: VID, marco: 0x6a5a50, nx: 2, ny: 1 });
  ventana('frente', 0.75, 1.65, 1.2, 2.5, zf, { vidrio: VID, marco: 0xcfc9be, nx: 2, ny: 2 });
  caja(3.1, 3.95, 0, 2.15, zf - 0.05, zf, 'liso', 0x594238);
  // gable ends
  for (const x of [0.01, xr - 0.01]) {
    cuad([x, al, zf], [x, al, zb], [x, cum - 0.06, zm + 0.04], [x, cum - 0.06, zm - 0.04], 'concreto', ROSA2);
  }
  // tiled roof, ridge parallel to the street
  const ze = 5.1, zt = 11.5, xa = 0, xb = 4.9;
  inclinado(xa, xb, al, ze, cum, zm, 'ladrillo', TEJA);
  inclinado(xa, xb, cum, zm, al, zt, 'ladrillo', TEJA);
  caja(xa, xb, al - 0.1, al, ze, zf + 0.02, 'liso', TEJA2);
  caja(xa, xb, al - 0.1, al, zb - 0.02, zt, 'liso', TEJA2);
  caja(xa, xb, cum - 0.06, cum + 0.08, zm - 0.1, zm + 0.1, 'liso', TEJA2);
  // raised tile courses
  for (let i = 0; i <= 20; i++) {
    const x = Math.min(xb - 0.07, i * 0.242);
    cuad([x, al + 0.035, ze], [x + 0.07, al + 0.035, ze], [x + 0.07, cum + 0.035, zm], [x, cum + 0.035, zm], 'liso', i % 3 ? 0x94766a : 0x725a50);
    cuad([x, cum + 0.035, zm], [x + 0.07, cum + 0.035, zm], [x + 0.07, al + 0.035, zt], [x, al + 0.035, zt], 'liso', 0x725a50);
  }
  // sloping roof edges
  for (const x of [xa, xb]) {
    cuad([x, al - 0.1, ze], [x, al + 0.03, ze], [x, cum + 0.03, zm], [x, cum - 0.1, zm], 'liso', TEJA2);
    cuad([x, cum - 0.1, zm], [x, cum + 0.03, zm], [x, al + 0.03, zt], [x, al - 0.1, zt], 'liso', TEJA2);
  }
  // downpipe
  caja(4.62, 4.7, 0, al - 0.05, zf - 0.08, zf, 'metal', 0x82776f);

  // back elevation
  ventana('fondo', 2.7, 3.9, 4.8, 5.75, zb, op);
  ventana('fondo', 0.6, 1.5, 4.8, 5.75, zb, op);
  ventana('fondo', 2.4, 3.3, 1.1, 2.2, zb, { vidrio: VID, marco: 0xcfc9be, nx: 2 });
  caja(3.7, 4.5, 0, 2.1, zb, zb + 0.05, 'liso', 0x594238);

  // ---------- Single-storey rear wing around the back patio ----------
  caja(0, 2.0, 0, 2.8, zb, 14.3, 'concreto', 0xb5a295);
  caja(0, 4.8, 0, 2.8, 14.3, 15, 'concreto', 0xb5a295);
  techo(0, 2.0, 11.5, 14.3, 2.83, 'metal', 0x83817b);
  techo(0, 4.8, 14.3, 15, 2.83, 'metal', 0x83817b);
  caja(0, 0.12, 2.8, 3.0, 11.5, 15, 'concreto', SUCIO);
  caja(0.12, 4.8, 2.8, 3.0, 14.88, 15, 'concreto', SUCIO);
  ventana('der', 12.3, 13.4, 1.1, 2.1, 2.0, { vidrio: VID, marco: 0xcfc9be, nx: 2 });
}
