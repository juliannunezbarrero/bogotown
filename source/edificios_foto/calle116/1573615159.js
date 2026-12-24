export const medidas = { ancho: 10.0, fondo: 31.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5340, BRICKD = 0x74412f, WHITE = 0xd6d6d2, GREY = 0xb9bab6;
  const DARK = 0x1d1a19, SLAT = 0xa98550, SLATD = 0x54391f, CREAM = 0xc9bda0;
  const ROOF = 0x8d8d88, ROOFD = 0x777873, GLASS = 0x2b3336;

  // ---------- Flower shop: projects 5 m forward on the left ----------
  caja(0.02, 2.92, 0, 4.4, 1.6, 5.4, 'liso', 0xb0623f);
  caja(0.02, 0.28, 0, 3.05, 0.1, 1.6, 'liso', 0xa8472f);
  caja(2.62, 2.92, 0, 3.05, 0.1, 1.6, 'liso', 0x4f7a3c);
  caja(0.02, 2.92, 3.05, 4.4, 0.1, 1.6, 'liso', 0xa9502f);
  caja(0.02, 2.95, 4.4, 4.52, 0.05, 5.4, 'concreto', 0x8b8680);
  pano('frente', 0.28, 2.62, 0, 3.05, 1.58, 'liso', DARK);
  // painted sign with green borders
  caja(0.05, 2.9, 3.1, 3.2, 0.03, 0.1, 'liso', 0x3f7a3a);
  caja(0.05, 2.9, 4.28, 4.38, 0.03, 0.1, 'liso', 0x3f7a3a);
  aviso('frente', 0.1, 2.85, 3.22, 4.26, 0.07, 'Flores', {fondo: 0xc4603a, tinta: 0xf3dc7a});
  // rolled shutter box
  caja(0.28, 2.62, 2.75, 3.05, 0.3, 0.6, 'metal', 0x6f6a62);
  // stepped flower display inside the opening
  const flores = [0xe8b92e, 0xd8483a, 0xe88aa6, 0xf0e6d0, 0xe07b28];
  for (let s = 0; s < 4; s++) {
    const zf = 0.55 + s * 0.25, yt = 0.4 + s * 0.42;
    caja(1.45, 2.6, 0, yt, zf, 1.58, 'liso', 0x3b4a2c);
    for (let i = 0; i < 4; i++) {
      const a = 1.48 + i * 0.28;
      caja(a, a + 0.23, yt, yt + 0.2, zf + 0.02, zf + 0.22, 'liso', flores[(i + s * 2) % 5]);
    }
  }
  for (let i = 0; i < 3; i++) {
    caja(0.32, 0.62, 0, 0.35, 0.3 + i * 0.4, 0.6 + i * 0.4, 'liso', 0x5a3a28);
    caja(0.3, 0.68, 0.35, 0.9 + i * 0.15, 0.28 + i * 0.4, 0.64 + i * 0.4, 'liso', i % 2 ? 0x4d7a35 : 0x365c2a);
  }
  // mural on the right side wall
  pano('der', 0.12, 5.05, 0, 4.38, 2.93, 'liso', 0xd19a45);
  pano('der', 0.12, 5.05, 3.45, 4.38, 2.94, 'liso', 0xa84630);
  pano('der', 0.12, 5.05, 0, 0.45, 2.94, 'liso', 0x7a4a34);
  const mur = [0xe4c25a, 0xc9502f, 0x6d9a4a, 0xe8d9b0, 0xd9773a, 0x7b4a6a, 0xe0a030];
  for (let i = 0; i < 9; i++) {
    const z = 0.55 + i * 0.49, y = 1.15 + ((i * 5) % 4) * 0.52;
    const r = 0.3 + (i % 3) * 0.08;
    cuad([2.95, y - r, z], [2.95, y, z + r], [2.95, y + r, z], [2.95, y, z - r], 'liso', mur[i % 7]);
    cuad([2.96, y - r * 0.45, z], [2.96, y, z + r * 0.45], [2.96, y + r * 0.45, z], [2.96, y, z - r * 0.45], 'liso', mur[(i + 3) % 7]);
  }
  aviso('der', 1.2, 4.2, 3.58, 4.22, 2.95, 'Flores', {fondo: 0xb5482f, tinta: 0xf3dc7a});

  // ---------- Pollo Olympico: low ground floor ----------
  const F = 5.4;
  caja(0.02, 8.0, 0, 3.75, F, 10.5, 'ladrillo', BRICK);
  caja(2.95, 8.0, 3.75, 3.87, 5.2, 5.6, 'concreto', 0x6e5a4c);
  // timber slat fascia
  caja(2.95, 8.0, 2.55, 3.75, 5.28, F, 'liso', SLATD);
  for (let i = 0; i < 8; i++) {
    const y = 2.59 + i * 0.145;
    caja(2.97, 8.0, y, y + 0.085, 5.21, 5.28, 'liso', SLAT);
  }
  caja(3.75, 6.15, 2.68, 3.64, 5.13, 5.22, 'liso', 0x1c2038);
  aviso('frente', 3.8, 6.1, 2.72, 3.6, 5.12, 'POLLO Olympico', {fondo: 0x1c2038, tinta: 0xf2efe4});
  // glazing, door and security grille
  ventana('frente', 3.1, 5.15, 0.65, 2.5, F, {vidrio: GLASS, marco: CREAM, nx: 3, ny: 2});
  ventana('frente', 5.25, 6.15, 0.05, 2.5, F, {vidrio: GLASS, marco: CREAM, nx: 2, ny: 2});
  ventana('frente', 6.25, 7.9, 0.65, 2.5, F, {vidrio: GLASS, marco: CREAM, nx: 2, ny: 2});
  const reja = (a0, a1, y0) => {
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, 2.55, 5.29, 5.32, 'metal', 0x7d6a50);
    }
    caja(a0, a1, y0, y0 + 0.05, 5.28, F, 'metal', 0x7d6a50);
    caja(a0, a1, 1.55, 1.6, 5.28, 5.33, 'metal', 0x7d6a50);
  };
  reja(3.1, 5.15, 0.65);
  reja(6.25, 7.9, 0.65);
  // white notices on the glass
  pano('frente', 4.0, 4.4, 1.7, 2.2, 5.27, 'liso', 0xe6e4dc);
  caja(3.98, 4.42, 1.68, 1.72, 5.27, 5.32, 'liso', 0xe6e4dc);

  // ---------- Tall brick corner block ----------
  caja(8.0, 9.8, 0, 5.45, 5.1, 6.5, 'ladrillo', BRICK);
  caja(8.0, 9.8, 2.65, 5.45, 6.5, 9.4, 'ladrillo', BRICK);
  caja(8.0, 9.8, 0, 5.45, 9.4, 10.5, 'ladrillo', BRICK);
  caja(8.0, 9.2, 0, 2.65, 6.5, 9.4, 'ladrillo', BRICKD);
  caja(7.97, 9.84, 5.45, 5.55, 5.07, 10.5, 'ladrillo', BRICKD);
  // address plate
  aviso('frente', 8.55, 9.15, 3.35, 3.65, 5.08, 'AC 116', {fondo: 0x2d6a5a, tinta: 0xffffff});
  // slats over the side entrance
  caja(9.8, 9.84, 2.65, 3.85, 6.5, 9.4, 'liso', SLATD);
  for (let i = 0; i < 8; i++) {
    const y = 2.69 + i * 0.145;
    caja(9.84, 9.89, y, y + 0.085, 6.5, 9.4, 'liso', SLAT);
  }
  // half-raised shutter and entrance
  ventana('der', 6.6, 9.3, 0.05, 2.0, 9.2, {vidrio: 0x20201f, marco: 0x5a4734, nx: 3});
  for (let i = 0; i < 5; i++) {
    const y = 1.95 + i * 0.14;
    caja(9.2, 9.38 + (i % 2) * 0.03, y, y + 0.14, 6.5, 9.4, 'metal', i % 2 ? 0xb39a6c : 0x9c8459);
  }

  // ---------- Side shop with the black sign ----------
  caja(0.02, 9.7, 0, 3.6, 10.5, 17, 'ladrillo', BRICK);
  caja(9.1, 9.78, 3.6, 3.72, 10.5, 17, 'concreto', 0x77706a);
  caja(9.7, 9.78, 2.5, 3.5, 10.8, 14.2, 'liso', 0x17161a);
  aviso('der', 10.9, 14.1, 2.56, 3.44, 9.8, 'Olympico', {fondo: 0x17161a, tinta: 0xe5a83a});
  ventana('der', 10.8, 12.4, 0.6, 2.4, 9.7, {vidrio: GLASS, marco: 0x8c8c88, nx: 2, ny: 2});
  ventana('der', 12.6, 14.2, 0.05, 2.4, 9.7, {vidrio: GLASS, marco: 0x8c8c88, nx: 2});
  caja(9.7, 9.76, 0, 2.7, 14.6, 16.6, 'metal', 0x8b8d8c);
  for (let i = 0; i < 8; i++) {
    caja(9.76, 9.79, 0.1 + i * 0.32, 0.14 + i * 0.32, 14.6, 16.6, 'metal', 0x6f7170);
  }

  // ---------- White set-back second storey, front ----------
  caja(0.02, 2.9, 3.75, 5.85, 7, 10.5, 'liso', WHITE);
  caja(0.02, 2.95, 5.85, 5.97, 6.8, 10.5, 'concreto', 0x9a9994);
  caja(2.9, 7, 3.75, 5.4, 7, 10.5, 'liso', 0xe0e0dc);
  ventana('frente', 0.4, 2.5, 4.55, 5.6, 7, {vidrio: 0x39444a, marco: 0xe8e8e4, nx: 3});
  for (let i = 0; i <= 10; i++) {
    const x = 0.4 + i * 0.207;
    caja(x, x + 0.03, 4.55, 5.6, 6.9, 6.94, 'metal', 0x55585a);
  }
  caja(0.36, 2.54, 4.49, 4.55, 6.88, 7, 'metal', 0x55585a);
  caja(0.36, 2.54, 5.6, 5.66, 6.88, 7, 'metal', 0x55585a);
  ventana('frente', 5.2, 6.4, 4.4, 5.1, 7, {vidrio: 0x39444a, marco: 0xc8c8c4, nx: 2});
  // corrugated lean-to roof
  for (let i = 0; i < 17; i++) {
    const x = 2.9 + i * 0.25;
    inclinado(x, x + 0.25, 5.42, 6.75, 6.2, 10.5, 'concreto', i % 2 ? ROOF : ROOFD);
  }
  caja(2.9, 7.15, 5.3, 5.42, 6.75, 7.02, 'concreto', ROOFD);
  cuad([7, 5.4, 7], [7, 5.4, 10.5], [7, 6.2, 10.5], [7, 5.8, 8.65], 'liso', WHITE);
  pano('fondo', 2.9, 7, 5.4, 6.2, 10.5, 'liso', WHITE);

  // ---------- White gabled volume behind ----------
  caja(0.02, 9.1, 3.6, 5.5, 10.5, 17, 'liso', WHITE);
  const ZR = 13.75, YR = 6.85;
  for (const x of [0.02, 9.1]) {
    cuad([x, 5.5, 10.5], [x, YR, ZR], [x, 5.5, 17], [x, 5.5, ZR], 'liso', WHITE);
  }
  for (let i = 0; i < 23; i++) {
    const x = 0.02 + i * 0.4, x1 = Math.min(x + 0.4, 9.2);
    const c = i % 2 ? ROOF : ROOFD;
    inclinado(x, x1, 5.5, 10.5, YR, ZR, 'concreto', c);
    inclinado(x, x1, YR, ZR, 5.5, 17, 'concreto', c);
  }
  caja(0.02, 9.2, YR - 0.05, YR + 0.05, ZR - 0.12, ZR + 0.12, 'concreto', ROOFD);
  ventana('der', 14.3, 15.6, 4.2, 5.2, 9.1, {vidrio: 0x39444a, marco: 0xe8e8e4, nx: 2});

  // ---------- Long rear wing ----------
  caja(0.02, 9.7, 0, 4.7, 17, 31.35, 'liso', GREY);
  caja(9.7, 9.75, 0, 0.7, 17, 31.35, 'concreto', 0x8b8984);
  caja(0.02, 0.2, 4.7, 5.05, 17, 31.35, 'concreto', 0xa5a5a0);
  caja(9.5, 9.76, 4.7, 5.05, 17, 31.35, 'concreto', 0xa5a5a0);
  caja(0.2, 9.5, 4.7, 5.05, 31.15, 31.35, 'concreto', 0xa5a5a0);
  techo(0.2, 9.5, 17, 31.15, 4.72, 'concreto', ROOF);
  for (let i = 0; i < 4; i++) {
    const z = 18 + i * 3.35;
    if (i === 1) {
      caja(9.7, 9.78, 0, 2.8, z, z + 2.4, 'metal', 0x7f8280);
      for (let k = 0; k < 7; k++) {
        caja(9.78, 9.81, 0.2 + k * 0.38, 0.24 + k * 0.38, z, z + 2.4, 'metal', 0x656866);
      }
    } else {
      ventana('der', z, z + 1.8, 1.3, 2.6, 9.7, {vidrio: 0x39444a, marco: 0xdededa, nx: 2});
    }
  }
  rejilla(0.8, 9.0, 1.2, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.35, {vidrio: 0x39444a, marco: 0xdededa, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});

  // ---------- Rooftop details ----------
  // black water tank
  caja(1.75, 2.65, 5.97, 6.8, 8.25, 8.85, 'liso', 0x202226);
  caja(1.9, 2.5, 5.97, 6.8, 8.1, 9.0, 'liso', 0x202226);
  caja(2.0, 2.4, 6.8, 6.92, 8.35, 8.75, 'liso', 0x2c2e33);
  // satellite dishes
  for (const x of [5.6, 6.4]) {
    caja(x - 0.03, x + 0.03, 5.35, 6.5, 7.5, 7.56, 'metal', 0x6a6d70);
    cuad([x - 0.38, 6.4, 7.48], [x - 0.05, 6.08, 7.4], [x + 0.36, 6.5, 7.48], [x + 0.05, 6.85, 7.6], 'metal', 0x7c8288);
  }
}
