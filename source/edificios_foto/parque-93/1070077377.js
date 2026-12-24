export const medidas = { ancho: 20.0, fondo: 26.7, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98d68, BR2 = 0xa97b58, CON = 0xb5b0a6, WHITE = 0xd0cec7, BLK = 0x1d1e21,
        RED = 0x8e3f38, GL = 0x7f929e, GLD = 0x3a4247, ROOF = 0x6f6c67;
  const L = 4.9, R = 15.5, B = 26.2;
  const vo = { vidrio: GL, marco: BLK };

  // railing with horizontal bars and posts
  function barH(cara, a0, a1, y, p, alto, n){
    const t = 0.02;
    const b = (u0, u1, y0, y1, w) => {
      if (cara === 'frente' || cara === 'fondo') caja(u0, u1, y0, y1, p - w, p + w, 'metal', BLK);
      else caja(p - w, p + w, y0, y1, u0, u1, 'metal', BLK);
    };
    const np = Math.max(1, Math.round((a1 - a0) / 1.1));
    for (let i = 0; i <= np; i++) {
      const u = a0 + 0.03 + (a1 - a0 - 0.06) * i / np;
      b(u - 0.025, u + 0.025, y, y + alto, 0.025);
    }
    for (let k = 1; k <= n; k++) {
      const yy = y + alto * k / n, h = k === n ? 0.03 : 0.012;
      b(a0, a1, yy - h, yy + h, k === n ? 0.03 : t);
    }
  }

  // ---------- GROUND FLOOR ----------
  caja(10.2, R, 0, 0.45, 0.05, B, 'concreto', 0x8f8b84);
  caja(10.2, R, 0.45, 3.5, 0.6, B, 'liso', 0x25262a);
  caja(L, 10.2, 0, 3.5, 3.2, B, 'ladrillo', 0x7d604b);
  caja(6.3, 6.9, 0, 3.5, 1.6, 2.2, 'concreto', CON);
  // brick skin of the right side at ground level
  pano('der', 0.6, B, 0.45, 3.5, R + 0.01, 'ladrillo', BR);
  // lobby glazing
  const rows = [0.5, 1.3, 2.0, 2.8, 3.45];
  for (let j = 0; j < 4; j++) {
    ventana('frente', 10.35, 12.1, rows[j], rows[j + 1], 0.6, { vidrio: GLD, marco: BLK, grosor: 0.05 });
    ventana('frente', 12.1, 13.85, rows[j], rows[j + 1], 0.6, { vidrio: GLD, marco: BLK, grosor: 0.05 });
  }
  ventana('frente', 14.0, 15.35, 2.8, 3.45, 0.6, { vidrio: GLD, marco: BLK, grosor: 0.06 });
  ventana('frente', 14.0, 15.35, 0.5, 2.75, 0.6, { vidrio: GLD, marco: BLK, grosor: 0.1 });
  caja(14.05, 15.3, 1.28, 1.36, 0.5, 0.6, 'metal', BLK);
  caja(14.12, 14.16, 1.0, 1.9, 0.46, 0.6, 'metal', 0x9a9a9a);
  caja(10.2, 10.35, 0.45, 3.5, 0.48, 0.6, 'metal', BLK);
  caja(13.85, 14.0, 0.45, 3.5, 0.48, 0.6, 'metal', BLK);
  caja(15.35, R, 0.45, 3.5, 0.48, 0.6, 'metal', BLK);
  aviso('frente', 12.2, 13.8, 1.62, 1.94, 0.5, 'Calicanto', { fondo: 0x33383b, tinta: 0xf2f2f0 });
  aviso('frente', 12.4, 13.8, 1.38, 1.61, 0.5, 'Calle93a#9a-29', { fondo: 0x33383b, tinta: 0xf2f2f0 });
  // entrance steps
  for (let i = 0; i < 3; i++) caja(13.7, 15.4, 0, 0.15 * (i + 1), -1.2 + i * 0.4, 0.05, 'concreto', 0x85817b);

  // slatted garage gate
  caja(0.1, 10.2, 0, 2.95, 1.0, 1.06, 'metal', 0x2b2523);
  caja(0.1, 10.2, 2.95, 3.1, 0.92, 1.1, 'metal', BLK);
  for (let i = 0; i < 27; i++) caja(0.1, 10.2, 0.08 + i * 0.107, 0.13 + i * 0.107, 0.95, 1.0, 'metal', 0x17181b);
  for (let i = 0; i <= 8; i++) {
    const x = 0.1 + i * 1.2525;
    caja(x, x + 0.08, 0, 2.95, 0.93, 1.0, 'metal', BLK);
  }
  // left boundary wall and white pergola over the driveway
  caja(0.1, 0.4, 0, 3.9, 1.1, 14, 'ladrillo', BR2);
  caja(0.1, L, 3.5, 4.05, 1.5, 1.75, 'concreto', 0xc4c2bc);
  for (let i = 0; i < 5; i++) caja(0.1, L, 3.55, 3.8, 2.5 + i * 0.9, 2.65 + i * 0.9, 'concreto', 0xc4c2bc);
  // low rear parking volume
  caja(0.2, L, 0, 3.3, 14, 26.4, 'ladrillo', BR2);
  techo(0.2, L, 14, 26.4, 3.31, 'concreto', 0x8d8a84);

  // right low wing
  caja(R, 17.6, 0, 3.1, 1.0, 6, 'ladrillo', BR);
  caja(R, 17.65, 3.1, 3.25, 0.95, 6, 'concreto', CON);
  for (let i = 1; i < 4; i++) caja(R + i * 0.52, R + i * 0.52 + 0.03, 0.1, 3.05, 0.98, 1.0, 'liso', 0xcbb9a4);
  caja(16.25, 16.35, 2.4, 2.65, 0.85, 1.0, 'metal', BLK);
  caja(R, 17.8, 0, 4.3, 6, 12, 'ladrillo', BR2);
  caja(R, 17.7, 4.3, 5.5, 6.4, 11.5, 'metal', 0x2c2f33);
  ventana('frente', 15.6, 17.6, 4.45, 5.35, 6.4, { vidrio: GLD, marco: BLK, nx: 3 });
  ventana('der', 6.6, 11.3, 4.45, 5.35, 17.7, { vidrio: GLD, marco: BLK, nx: 5 });
  caja(R, 17.9, 5.5, 5.62, 6.2, 11.7, 'metal', BLK);
  caja(R, 19.8, 0, 3.3, 12, 26.4, 'ladrillo', BR2);
  techo(R, 19.8, 12, 26.4, 3.31, 'concreto', 0x8d8a84);

  // ---------- BRICK BANDS ----------
  caja(L, R, 3.5, 3.65, 0, B, 'concreto', CON);
  caja(L, R, 3.65, 5.1, 0, B, 'ladrillo', BR);
  caja(L, R, 9.05, 9.2, 0, B, 'concreto', CON);
  caja(L, R, 9.2, 10.7, 0, B, 'ladrillo', BR);
  caja(L, R, 14.55, 14.7, 0, B, 'concreto', CON);
  caja(L, R, 14.7, 15.9, 0, B, 'ladrillo', BR);
  // thin copings
  caja(L - 0.04, 14.5, 5.1, 5.15, -0.04, 0.25, 'concreto', 0x8a857d);
  caja(L - 0.04, 5.15, 5.1, 5.15, 0.25, 7.5, 'concreto', 0x8a857d);
  caja(5.9, R + 0.04, 10.7, 10.75, -0.04, 0.25, 'concreto', 0x8a857d);
  caja(15.25, R + 0.04, 10.7, 10.75, 0.25, 3.2, 'concreto', 0x8a857d);
  caja(L, 14.7, 15.9, 15.95, -0.04, 0.25, 'concreto', 0x8a857d);

  // ---------- FLOORS 2-3 : opening wraps the left corner ----------
  caja(6.1, 14.5, 5.1, 9.05, 1.2, B, 'liso', WHITE);
  caja(14.5, R, 5.1, 9.05, 0, B, 'ladrillo', BR);
  caja(L, 6.1, 5.1, 9.05, 7.5, B, 'ladrillo', BR);
  // front windows, floor 2
  ventana('frente', 6.15, 9.2, 5.12, 6.5, 1.2, { vidrio: GL, marco: BLK, nx: 2 });
  const f2 = [9.4, 10.25, 11.25, 12.0, 13.0, 14.45];
  for (let i = 0; i < 5; i++) ventana('frente', f2[i], f2[i + 1], 5.12, 6.5, 1.2, { vidrio: i === 2 ? 0xa9b2b5 : GL, marco: BLK, grosor: 0.05 });
  // front windows, floor 3
  ventana('frente', 6.15, 9.2, 7.1, 9.0, 1.2, { vidrio: 0x9aa6ab, marco: BLK, nx: 2 });
  ventana('frente', 9.4, 14.45, 7.1, 9.0, 1.2, { vidrio: 0x9aa6ab, marco: BLK, nx: 3 });
  caja(9.2, 9.4, 5.1, 9.05, 1.08, 1.2, 'metal', BLK);
  // left windows, floors 2-3
  ventana('izq', 1.3, 7.4, 5.12, 6.5, 6.1, { vidrio: GL, marco: BLK, nx: 5 });
  ventana('izq', 1.3, 7.4, 7.1, 9.0, 6.1, { vidrio: 0x9aa6ab, marco: BLK, nx: 5 });
  // red steel balcony
  caja(L - 0.1, 14.5, 6.88, 7.08, -0.1, 1.2, 'metal', RED);
  caja(L - 0.1, 6.1, 6.88, 7.08, 1.2, 7.5, 'metal', RED);
  for (let i = 0; i < 10; i++) caja(5.3 + i, 5.38 + i, 6.7, 6.88, 0.05, 1.2, 'metal', BLK);
  for (let i = 0; i < 6; i++) caja(L, 6.1, 6.7, 6.88, 1.6 + i, 1.68 + i, 'metal', BLK);
  barH('frente', L - 0.05, 14.5, 7.08, -0.05, 1.0, 7);
  barH('izq', -0.05, 7.5, 7.08, L - 0.05, 1.0, 7);
  barH('frente', L, 14.5, 5.15, 0.05, 0.35, 2);
  barH('izq', 0.05, 7.5, 5.15, L + 0.05, 0.35, 2);

  // ---------- FLOORS 4-5 : opening wraps the right corner ----------
  caja(5.9, 14.3, 10.7, 14.55, 1.2, B, 'liso', WHITE);
  caja(L, 5.9, 10.7, 14.55, 0, 4, 'ladrillo', BR);
  caja(5.3, 5.9, 10.7, 14.55, 4, 8, 'liso', WHITE);
  caja(L, 5.9, 10.7, 14.55, 8, B, 'ladrillo', BR);
  caja(14.3, R, 10.7, 14.55, 3.2, B, 'ladrillo', BR);
  ventana('frente', 5.95, 9.1, 10.75, 12.0, 1.2, { vidrio: GL, marco: BLK, nx: 2 });
  ventana('frente', 9.3, 14.25, 10.75, 12.0, 1.2, { vidrio: GL, marco: BLK, nx: 3 });
  ventana('frente', 5.95, 9.1, 12.6, 14.5, 1.2, { vidrio: 0x9aa6ab, marco: BLK, nx: 2 });
  ventana('frente', 9.3, 14.25, 12.6, 14.5, 1.2, { vidrio: 0x9aa6ab, marco: BLK, nx: 3 });
  caja(9.1, 9.3, 10.7, 14.55, 1.08, 1.2, 'metal', BLK);
  ventana('der', 1.25, 3.15, 10.75, 12.0, 14.3, { vidrio: GL, marco: BLK, nx: 2 });
  ventana('der', 1.25, 3.15, 12.6, 14.5, 14.3, { vidrio: GL, marco: BLK, nx: 2 });
  caja(5.9, R + 0.02, 12.4, 12.58, -0.1, 1.2, 'metal', RED);
  caja(14.3, R + 0.02, 12.4, 12.58, 1.2, 3.2, 'metal', RED);
  for (let i = 0; i < 9; i++) caja(6.4 + i, 6.48 + i, 12.2, 12.4, 0, 1.2, 'metal', BLK);
  for (let i = 0; i < 2; i++) caja(14.3, R, 12.2, 12.4, 1.7 + i, 1.78 + i, 'metal', BLK);
  barH('frente', 5.9, R, 12.58, -0.05, 1.0, 7);
  barH('der', -0.05, 3.2, 12.58, R - 0.03, 1.0, 7);
  barH('frente', 5.9, R, 10.75, 0.05, 0.35, 2);
  barH('der', 0.05, 3.2, 10.75, R - 0.05, 0.35, 2);
  // left side opening, floors 4-5
  ventana('izq', 4.1, 7.9, 10.75, 12.0, 5.3, { vidrio: GL, marco: BLK, nx: 3 });
  ventana('izq', 4.1, 7.9, 12.6, 14.5, 5.3, { vidrio: GL, marco: BLK, nx: 3 });
  caja(L - 0.03, 5.3, 12.4, 12.58, 4, 8, 'metal', RED);
  barH('izq', 4, 8, 12.58, L + 0.04, 1.0, 7);

  // ---------- FLOOR 6 : recessed penthouse ----------
  caja(5.8, 14.7, 15.9, 18.2, 2.4, B, 'liso', 0xd9d8d3);
  caja(14.7, R, 15.9, 18.2, 0, B, 'ladrillo', BR);
  ventana('frente', 6.2, 14.4, 15.95, 17.7, 2.4, { vidrio: GLD, marco: BLK, nx: 6 });
  ventana('izq', 2.8, 12.8, 16.2, 17.7, 5.8, { vidrio: GLD, marco: BLK, nx: 7 });
  barH('frente', L, 14.7, 15.95, 0.06, 0.4, 2);
  barH('izq', 0.06, 13.4, 15.9, L + 0.06, 0.4, 2);
  caja(L, 5.8, 15.9, 18.2, 13.4, B, 'ladrillo', BR);

  // ---------- ROOF ----------
  caja(4.5, R, 18.2, 18.42, -0.5, 26.4, 'concreto', ROOF);
  caja(4.5, R, 18.42, 18.48, -0.5, -0.3, 'metal', 0x3a3b3d);
  caja(4.5, 4.7, 18.42, 18.48, -0.3, 26.4, 'metal', 0x3a3b3d);
  caja(15.3, R, 18.42, 18.48, -0.3, 26.4, 'metal', 0x3a3b3d);
  caja(4.7, 15.3, 18.42, 18.48, 26.2, 26.4, 'metal', 0x3a3b3d);
  techo(4.7, 15.3, -0.3, 26.2, 18.43, 'concreto', 0x8a8781);

  // ---------- LEFT SIDE, rear part ----------
  const floors = [4.35, 7.1, 9.9, 12.6, 15.45];
  for (let f = 0; f < 5; f++) {
    const y = floors[f];
    if (f < 4) {
      ventana('izq', 9.4, 10.5, y + 0.9, y + 2.2, L, vo);
      ventana('izq', 11.5, 12.6, y + 0.9, y + 2.2, L, vo);
    }
    for (const z of [14.4, 19.4]) {
      ventana('izq', z, z + 2.6, y + 0.15, y + 2.3, L, { vidrio: GL, marco: BLK, nx: 2 });
      caja(L - 0.3, L, y, y + 0.12, z - 0.1, z + 2.7, 'concreto', CON);
      barH('izq', z - 0.1, z + 2.7, y + 0.12, L - 0.26, 0.95, 5);
    }
    ventana('izq', 23.8, 25.2, y + 0.9, y + 2.2, L, vo);
  }
  for (const z of [13.4, 17.7, 22.6]) caja(4.5, L, 3.3, 18.2, z, z + 0.7, 'ladrillo', BR);

  // ---------- RIGHT SIDE: mostly blank brick ----------
  ventana('der', 14, 15.3, 7.5, 9.0, R, vo);
  ventana('der', 14, 15.8, 16.1, 17.8, R, vo);
  ventana('der', 20, 21.3, 7.5, 9.0, R, vo);
  ventana('der', 20, 21.3, 10.8, 12.2, R, vo);
  ventana('der', 20, 21.3, 13.2, 14.5, R, vo);

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = floors[f];
    rejilla(5.4, 15.0, y + 0.5, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: GL, marco: BLK, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
  }
  // the penthouse back wall in brick below the roof line
  pano('fondo', 5.8, 14.7, 15.9, 15.94, B + 0.01, 'ladrillo', BR);
}
