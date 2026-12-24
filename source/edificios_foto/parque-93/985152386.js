export const medidas = { ancho: 20.9, fondo: 19.0, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x99907f, STONE = 0x8d8577, DARK = 0x2e2c2b, PURPLE = 0x3f3a78;
  const WHITE = 0xc9cbd0, GREEN = 0x2f7a55, GREEN2 = 0x3f9168, GLASS = 0x4a565c;
  const STEEL = 0x9a9fa1, BLUE = 0x7d93a8, CONC = 0x9b968c;
  const T = 2.6; // terrace level / underside of the brick upper floor

  // ---------- LEFT WING: brick upper floor over an open garage ----------
  caja(0.1, 9.0, T, 5.8, 0, 17.9, 'ladrillo', BRICK);
  caja(0.1, 9.05, 5.8, 5.92, -0.05, 17.93, 'liso', DARK);
  techo(0.3, 8.85, 0.2, 17.7, 5.93, 'concreto', 0x77736c);
  caja(0.1, 9.0, 0, T, 4.6, 17.9, 'ladrillo', 0xa39c90);
  caja(0.1, 0.32, 0, T, 0, 4.6, 'ladrillo', BRICK);
  caja(8.82, 9.0, 0, T, 0.12, 4.6, 'ladrillo', BRICK);
  caja(0.1, 9.0, T - 0.12, T + 0.02, -0.02, 0.15, 'concreto', 0x77726a);
  // garage floor and back wall
  techo(0.32, 8.82, 0.05, 4.6, 0.02, 'concreto', 0xa8a49b);
  caja(5.0, 6.5, 0, 2.3, 4.54, 4.62, 'liso', 0x25262a);
  caja(0.7, 1.8, 0, 2.2, 4.54, 4.62, 'liso', 0x2d2e32);
  for (let i = 0; i < 9; i++) {
    const x = 2.1 + i * 0.33;
    caja(x, x + 0.05, 0, 2.45, 4.55, 4.61, 'liso', 0x7f7a71);
  }
  // stairs climbing to the terrace
  for (let i = 0; i < 12; i++) {
    caja(7.5, 8.82, 0, 0.2 * (i + 1), 0.9 + i * 0.3, 4.6, 'concreto', i % 2 ? 0x8b867c : 0x98938a);
  }
  cuad([7.47, 0, 0.8], [7.47, 0, 4.58], [7.47, 2.55, 4.58], [7.47, 0.3, 0.8], 'concreto', 0x99948a);
  cuad([7.5, 1.0, 0.85], [7.5, 1.07, 0.85], [7.5, 2.57, 3.4], [7.5, 2.5, 3.4], 'metal', BLUE);
  for (let i = 0; i < 4; i++) {
    const z = 0.9 + i * 0.75;
    caja(7.48, 7.52, 0, Math.min(2.55, 1.05 + (z - 0.85) * 0.588), z, z + 0.04, 'metal', BLUE);
  }

  // chain-link enclosure of the garage
  const fx0 = 0.35, fx1 = 8.8, fz = 0.06, FH = 2.48;
  for (const x of [0.35, 2.4, 4.5, 6.6, 8.72]) caja(x, x + 0.07, 0, T, 0.03, 0.1, 'metal', STEEL);
  caja(fx0, fx1, 0.05, 0.1, 0.04, 0.08, 'metal', STEEL);
  caja(fx0, fx1, FH - 0.05, FH, 0.04, 0.08, 'metal', STEEL);
  const w = 0.022;
  for (let c = fx0 - FH + 0.2; c < fx1; c += 0.24) {
    const y0 = Math.max(0.05, fx0 - c), y1 = Math.min(FH, fx1 - c);
    if (y1 - y0 < 0.1) continue;
    cuad([c + y0, y0, fz], [c + y0 + w, y0, fz], [c + y1 + w, y1, fz], [c + y1, y1, fz], 'metal', STEEL);
    const m = fx0 + fx1;
    cuad([m - c - y0, y0, fz], [m - c - y0 - w, y0, fz], [m - c - y1 - w, y1, fz], [m - c - y1, y1, fz], 'metal', STEEL);
  }

  // three small high windows
  for (const x of [0.5, 1.85, 3.2]) {
    ventana('frente', x, x + 0.82, 4.48, 4.95, 0, { vidrio: 0x59636a, marco: 0xc8c6bf, grosor: 0.06, ny: 2 });
    caja(x - 0.05, x + 0.87, 4.4, 4.47, -0.09, 0.02, 'concreto', 0xb0aca3);
  }

  // banner
  caja(3.85, 6.9, 4.15, 5.7, -0.1, 0.01, 'liso', 0xe9e8e8);
  const bz = -0.115, bw = 0xe9e8e8, red = 0xb5333a;
  aviso('frente', 4.5, 6.2, 5.42, 5.66, bz, 'SE INFORMA:', { fondo: bw, tinta: red });
  aviso('frente', 4.0, 6.75, 5.16, 5.41, bz, 'ESTOS DOS PREDIOS', { fondo: bw, tinta: red });
  aviso('frente', 3.93, 4.65, 4.58, 5.04, bz, 'NO', { fondo: bw, tinta: 0xc01822 });
  pano('frente', 3.98, 4.6, 4.53, 4.57, bz, 'liso', 0xc01822);
  const lines = ['SE VENDEN', 'SE HIPOTECAN', 'SE PERMUTAN', 'SE ARRIENDAN'];
  for (let i = 0; i < 4; i++) {
    aviso('frente', 4.75, 5.85, 4.97 - i * 0.16, 5.11 - i * 0.16, bz, lines[i], { fondo: bw, tinta: 0x7d4a50 });
  }
  aviso('frente', 4.3, 5.9, 4.22, 4.38, bz, 'INFORMACION', { fondo: bw, tinta: 0x7d4a50 });
  rejilla(6.02, 6.76, 4.32, 5.06, 9, 9, (a0, a1, y0, y1, i, j) => {
    const corner = (i < 3 && j < 3) || (i < 3 && j > 5) || (i > 5 && j > 5);
    const on = corner ? !(i % 3 === 1 && j % 3 === 1) : ((i * 5 + j * 3 + i * j) % 4 < 2);
    if (on) pano('frente', a0, a1, y0, y1, bz, 'liso', 0x25252a);
  });

  // left side and rear of the wing
  for (let i = 0; i < 4; i++) {
    const z = 3 + i * 3.6;
    ventana('izq', z, z + 1.1, 4.3, 5.0, 0.12, { vidrio: GLASS, marco: 0xb9b7b0, saliente: 0.02, nx: 2 });
  }
  // chimney and roof box
  caja(2.3, 3.5, 5.9, 6.4, 3.0, 3.9, 'ladrillo', 0x827a6d);
  caja(5.6, 6.6, 5.9, 6.25, 7.5, 8.5, 'concreto', 0x8b877e);

  // ---------- TERRACE AND STONE RETAINING WALL ----------
  caja(9.0, 20.2, 0, T - 0.06, 2.14, 7.2, 'ladrillo', STONE);
  caja(9.0, 20.2, T - 0.1, T, 2.1, 2.42, 'concreto', 0x716c60);
  caja(9.0, 20.2, 0, 0.14, 2.11, 2.3, 'concreto', 0x68635a);
  techo(9.0, 20.2, 2.42, 7.2, T - 0.02, 'liso', 0x67803c);
  techo(9.0, 12.2, 2.42, 7.2, T, 'concreto', 0x8e8a80);
  pano('frente', 17.4, 17.85, 0.85, 0.97, 2.13, 'liso', 0x2b2926);
  // uneven projecting stones
  for (let r = 0; r < 7; r++) {
    for (let i = 0; i < 15; i++) {
      const k = (i * 7 + r * 11) % 13;
      if (k > 6) continue;
      const x = 9.1 + i * 0.73 + (r % 2) * 0.3;
      const y = 0.24 + r * 0.31;
      caja(x, x + 0.35 + k * 0.03, y, y + 0.13, 2.105, 2.16, 'concreto', [0x91897b, 0x7b7468, 0x9c9485][k % 3]);
    }
  }
  // blue picket fence
  baranda('frente', 9.08, 9.85, T, 2.26, { alto: 0.95, color: BLUE, cada: 0.15 });
  baranda('frente', 11.7, 20.12, T, 2.26, { alto: 0.95, color: BLUE, cada: 0.16 });
  baranda('der', 2.3, 5.7, T, 20.1, { alto: 0.95, color: BLUE, cada: 0.2 });

  // ---------- GREEN GUARD BOOTH ----------
  const kx0 = 9.95, kx1 = 11.6, kz0 = 2.45, kz1 = 3.85;
  caja(kx0, kx1, T - 0.02, 5.08, kz0, kz1, 'liso', GREEN);
  for (let i = 0; i < 6; i++) {
    const y = 2.68 + i * 0.16;
    caja(kx0 - 0.03, kx1 + 0.03, y, y + 0.08, kz0 - 0.04, kz1 + 0.02, 'metal', GREEN2);
  }
  ventana('frente', kx0 + 0.1, kx1 - 0.35, 3.75, 4.95, kz0, { vidrio: 0x8b9c98, marco: GREEN2, nx: 2 });
  ventana('der', kz0 + 0.12, kz1 - 0.12, 3.75, 4.95, kx1, { vidrio: 0x8b9c98, marco: GREEN2, nx: 2 });
  ventana('izq', kz0 + 0.12, kz1 - 0.12, 3.75, 4.95, kx0, { vidrio: 0x8b9c98, marco: GREEN2, nx: 2 });
  caja(kx0 - 0.25, kx1 + 0.3, 5.06, 5.18, kz0 - 0.3, kz1 + 0.1, 'metal', 0x8fa087);
  inclinado(kx0 - 0.25, kx1 + 0.3, 5.19, kz0 - 0.3, 5.3, kz1 + 0.1, 'metal', 0xa9b39c);

  // ---------- RIGHT PAVILION ----------
  const pz = 5.7;
  caja(12.2, 20.2, 0, 5.15, pz, 16.7, 'liso', WHITE);
  caja(9.0, 12.2, 0, 5.15, 7.2, 16.7, 'liso', 0x5b5763);
  // flat roof with purple fascia
  caja(12.0, 20.25, 5.08, 5.42, pz - 0.6, 16.75, 'liso', PURPLE);
  caja(9.0, 12.2, 5.1, 5.45, 4.05, 16.75, 'liso', PURPLE);
  caja(11.98, 20.27, 5.42, 5.48, pz - 0.65, 16.78, 'metal', 0x4d4b55);
  caja(9.0, 12.25, 5.45, 5.5, 4.0, 16.78, 'metal', 0x4d4b55);
  techo(9.1, 20.1, 5.3, 16.6, 5.51, 'concreto', 0x6f6d69);
  caja(9.1, 9.2, 5.48, 5.51, 5.3, 16.6, 'concreto', 0x6f6d69);
  aviso('frente', 9.12, 9.9, 5.15, 5.4, 4.03, '92-15', { fondo: PURPLE, tinta: 0xd5d3df });
  // recessed entrance
  caja(12.05, 12.2, T - 0.02, 5.1, 4.15, 4.3, 'liso', PURPLE);
  ventana('frente', 9.3, 10.5, T, 4.9, 7.2, { vidrio: 0x2f383d, marco: 0x4a4668, nx: 2 });
  ventana('frente', 10.7, 12.0, 3.4, 4.9, 7.2, { vidrio: 0x353f45, marco: 0x4a4668, nx: 2 });

  // ribbon glazing: three groups, each narrow / wide / narrow
  const gx = [12.32, 14.95, 17.58], gw = 2.5;
  const part = [0, 0.6, 1.85, 2.5];
  for (let g = 0; g < 3; g++) {
    for (let i = 0; i < 3; i++) {
      ventana('frente', gx[g] + part[i], gx[g] + part[i + 1], 3.75, 5.02, pz,
        { vidrio: i === 1 ? 0x3f4a50 : 0x4d585d, marco: 0x77758a, grosor: 0.05 });
    }
    caja(gx[g] + gw + 0.01, gx[g] + gw + 0.12, 3.7, 5.1, pz - 0.09, pz + 0.02, 'liso', 0x55517c);
    // horizontal transom of the opening side panes
    caja(gx[g] + 0.05, gx[g] + 0.55, 4.68, 4.72, pz - 0.05, pz + 0.01, 'metal', 0x77758a);
    caja(gx[g] + 1.9, gx[g] + 2.45, 4.68, 4.72, pz - 0.05, pz + 0.01, 'metal', 0x77758a);
  }
  caja(12.2, 20.2, 3.66, 3.75, pz - 0.12, pz + 0.02, 'concreto', 0xb5b6ba);
  caja(12.2, 20.2, T - 0.03, 2.8, pz - 0.04, pz + 0.02, 'concreto', 0x77756f);
  caja(16.18, 16.23, 2.75, 3.7, pz - 0.03, pz + 0.01, 'metal', 0x55545a);

  // right side
  for (let i = 0; i < 3; i++) {
    const z = 7.8 + i * 2.9;
    ventana('der', z, z + 1.8, 3.75, 4.95, 20.2, { vidrio: GLASS, marco: 0x77758a, nx: 2 });
  }

  // ---------- REAR ----------
  caja(2.6, 13.3, 0, 5.0, 16.5, 18.85, 'ladrillo', BRICK);
  caja(2.56, 13.34, 5.0, 5.09, 16.8, 18.9, 'concreto', 0x625f59);
  rejilla(3.0, 12.9, 3.6, 4.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.85, { vidrio: GLASS, marco: 0xb9b7b0, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(3.0, 12.9, 0.9, 2.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.85, { vidrio: GLASS, marco: 0xb9b7b0, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  for (let i = 0; i < 3; i++) {
    const x = 13.9 + i * 2.05;
    ventana('fondo', x, x + 1.6, 3.6, 4.9, 16.7, { vidrio: GLASS, marco: 0x77758a, nx: 2 });
  }
}
