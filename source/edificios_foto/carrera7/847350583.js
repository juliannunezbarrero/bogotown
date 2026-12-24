export const medidas = { ancho: 11.5, fondo: 22.3, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x20232a, NEGRO2 = 0x2b2e35, GRIS = 0xa3a7aa, CLARO = 0xc4c6c6;
  const VID = 0x46535a, VID2 = 0x5d6b70, PLATA = 0xd9dcde, BLANCO = 0xf2f2f2;

  // ---------- Massing ----------
  caja(0, 9.2, 0, 7.8, 0.65, 2.2, 'liso', NEGRO2);           // behind the showroom glass
  caja(0, 11.4, 0, 7.8, 2.2, 18.8, 'concreto', CLARO);       // main body
  caja(0, 11.4, 7.8, 10.0, 0.65, 18.8, 'concreto', CLARO);   // upper body
  caja(0, 3.95, 0, 7.6, 18.8, 22.0, 'concreto', CLARO);      // rear left annex

  // ---------- Black portal ----------
  caja(0, 0.65, 0, 10.7, -0.15, 0.65, 'concreto', GRIS);     // pale left pilaster
  caja(0.65, 1.2, 0, 7.8, 0, 0.65, 'liso', NEGRO);           // left black jamb
  caja(10.6, 11.45, 0, 7.8, 0, 2.2, 'liso', NEGRO);          // right black pier
  caja(0.65, 11.45, 7.8, 10.7, 0, 0.65, 'liso', NEGRO);      // sign fascia
  caja(0, 11.5, 10.7, 11, -0.2, 0.75, 'metal', GRIS);        // pale cornice
  caja(1.2, 10.6, 7.62, 7.8, 0.12, 0.65, 'liso', 0x15171b);  // glazing head
  caja(1.2, 10.6, 0, 1.1, 0.05, 2.2, 'liso', 0x191b1f);      // plinth and entrance floor
  techo(9.2, 10.6, 0.65, 2.2, 1.11, 'concreto', 0x55585b);

  // Fascia panel joints
  for (const x of [3.35, 6.05, 8.75]) pano('frente', x, x + 0.025, 7.8, 10.7, -0.008, 'liso', 0x111317);
  pano('frente', 0.65, 11.45, 8.18, 8.21, -0.008, 'liso', 0x111317);

  // ---------- Double-height showroom glazing ----------
  const zg = 0.55, x0 = 1.2, x1 = 9.2, paso = (x1 - x0) / 3;
  caja(x0, x1, 1.1, 7.62, zg, 0.65, 'vidrio', VID);
  rejilla(x0, x1, 1.1, 7.62, 3, 2, (a, b, c, d, i, j) => {
    pano('frente', a + 0.02, b - 0.02, c + 0.02, d - 0.02, zg - 0.015, 'vidrio', j === 0 ? VID : VID2);
  });
  for (let i = 1; i < 3; i++) {
    const x = x0 + paso * i;
    caja(x - 0.02, x + 0.02, 1.1, 7.62, zg - 0.05, zg, 'metal', 0x3b4247);
  }
  caja(x0, x1, 4.44, 4.49, zg - 0.05, zg, 'metal', 0x3b4247);
  caja(x0, x1, 1.1, 1.2, zg - 0.08, zg, 'metal', 0x25282c);
  caja(x1 - 0.06, x1 + 0.02, 1.1, 7.62, zg - 0.06, 0.65, 'metal', 0x25282c);

  // Steel spider fittings at the glass joints
  const barra = (ax, ay, bx, by, w, z) => {
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'metal', PLATA);
  };
  for (let i = 1; i <= 3; i++) {
    const x = i === 3 ? x1 - 0.22 : x0 + paso * i, y = 4.465, r = 0.2;
    barra(x - r, y - r, x + r, y + r, 0.055, zg - 0.06);
    barra(x - r, y + r, x + r, y - r, 0.055, zg - 0.065);
  }

  // ---------- Recessed entrance on the right ----------
  ventana('der', 0.7, 2.15, 1.15, 7.55, 9.2, {vidrio: VID2, marco: 0x33383c, grosor: 0.05, saliente: 0.03, nx: 1, ny: 2});
  ventana('frente', 9.27, 10.55, 1.12, 3.85, 2.2, {vidrio: VID, marco: 0xb9bdbf, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 9.27, 10.55, 3.95, 7.55, 2.2, {vidrio: VID2, marco: 0xb9bdbf, grosor: 0.06, nx: 2, ny: 2});
  caja(9.86, 9.9, 1.9, 2.9, 2.08, 2.2, 'metal', PLATA);
  ventana('izq', 0.8, 2.1, 1.15, 7.5, 10.6, {vidrio: VID2, marco: 0xb9bdbf, grosor: 0.05, saliente: 0.03, nx: 1, ny: 3});

  // ---------- Black steps ----------
  for (let i = 0; i < 4; i++) {
    const h = 0.27 * (i + 1), z = -1.15 + i * 0.3;
    caja(6.4, 11.0, 0, h - 0.06, z + 0.06, 0.06, 'liso', 0x111317);
    caja(6.4, 11.0, h - 0.06, h, z, 0.06, 'liso', 0x34373c);
  }

  // ---------- Built-in planter ----------
  caja(0, 6.2, 0, 0.55, -1.1, 0.05, 'liso', NEGRO2);
  techo(0.08, 6.12, -1.02, -0.02, 0.56, 'liso', 0x4b6b2c);

  // ---------- Signs ----------
  aviso('frente', 2.2, 4.95, 8.8, 9.5, -0.02, 'MAZDA', {fondo: NEGRO, tinta: 0xe3e6e8});
  aviso('frente', 6.35, 10.3, 8.8, 9.5, -0.02, 'Jorge Cortés', {fondo: NEGRO, tinta: 0xffffff});

  // Mazda emblem: oval ring with the inner wing
  const cx = 1.58, cy = 9.15, N = 24, ze = -0.035;
  const pt = (k, rx, ry) => {
    const t = k / N * Math.PI * 2;
    return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, ze];
  };
  for (let k = 0; k < N; k++) {
    cuad(pt(k, 0.5, 0.4), pt(k + 1, 0.5, 0.4), pt(k + 1, 0.43, 0.33), pt(k, 0.43, 0.33), 'metal', PLATA);
  }
  const ala = [[-0.44, 0.1], [-0.22, 0.13], [0, -0.09], [0.22, 0.13], [0.44, 0.1]];
  for (let k = 0; k < 4; k++) {
    barra(cx + ala[k][0], cy + ala[k][1], cx + ala[k + 1][0], cy + ala[k + 1][1], 0.075, ze - 0.004);
  }

  // Address and small notices on the right pier
  aviso('frente', 10.68, 11.37, 4.72, 4.98, -0.02, '75-21', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 10.72, 11.33, 4.45, 4.66, -0.02, 'BOGOTÁ', {fondo: NEGRO, tinta: 0xd5d5d5});
  for (let i = 0; i < 3; i++) {
    const y = 3.05 - i * 0.4;
    pano('frente', 10.9, 11.14, y, y + 0.2, -0.02, 'liso', BLANCO);
    pano('frente', 10.84, 11.2, y - 0.09, y - 0.05, -0.02, 'liso', 0xb5b8ba);
  }

  // ---------- Right side ----------
  pano('der', 2.2, 3.6, 0, 10.0, 11.415, 'liso', NEGRO);
  pano('der', 3.6, 18.8, 0, 0.6, 11.415, 'concreto', 0x74777a);
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 3.4;
    ventana('der', z, z + 2.1, 6.0, 7.2, 11.4, {vidrio: VID, marco: NEGRO2, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  }
  for (let i = 0; i < 5; i++) {
    const z = 4.2 + i * 3.4;
    pano('der', z, z + 0.03, 0.6, 10.0, 11.41, 'liso', 0x8f9294);
  }

  // ---------- Left party wall ----------
  for (let i = 0; i < 5; i++) {
    const z = 3.5 + i * 3.4;
    pano('izq', z, z + 0.03, 0, 10.0, -0.01, 'liso', 0x9a9d9f);
  }

  // ---------- Back ----------
  rejilla(4.4, 11.0, 4.6, 9.4, 3, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 18.8, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.45});
  caja(5.2, 8.2, 0, 3.1, 18.8, 18.86, 'metal', 0x6d7276);
  for (let i = 1; i < 8; i++) pano('fondo', 5.2, 8.2, i * 0.38, i * 0.38 + 0.03, 18.87, 'metal', 0x4d5155);
  ventana('fondo', 0.8, 3.1, 4.6, 6.2, 22.0, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  caja(1.4, 2.4, 0, 2.2, 22.0, 22.05, 'metal', 0x4b4f53);

  // ---------- Roofs ----------
  techo(0, 11.4, 0.65, 18.8, 10.01, 'concreto', 0x85888a);
  caja(0, 0.2, 10, 10.7, 0.65, 18.8, 'concreto', GRIS);
  caja(11.2, 11.4, 10, 10.7, 0.65, 18.8, 'concreto', GRIS);
  caja(0.2, 11.2, 10, 10.7, 18.6, 18.8, 'concreto', GRIS);
  techo(0, 3.95, 18.8, 22.0, 7.61, 'concreto', 0x85888a);
  caja(0, 0.15, 7.6, 8.0, 18.8, 22.0, 'concreto', GRIS);
  caja(3.8, 3.95, 7.6, 8.0, 18.8, 22.0, 'concreto', GRIS);
  caja(0.15, 3.8, 7.6, 8.0, 21.85, 22.0, 'concreto', GRIS);

  // Skylights and air-conditioning units
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 3;
    caja(3.4, 7.4, 10, 10.2, z, z + 1.6, 'metal', 0x8d9296);
    techo(3.5, 7.3, z + 0.1, z + 1.5, 10.22, 'vidrio', 0x6d7f88);
  }
  for (let i = 0; i < 2; i++) {
    const x = 7.6 + i * 1.6;
    caja(x, x + 1.1, 10, 10.85, 15, 16.1, 'metal', 0xb4b7b8);
    techo(x + 0.2, x + 0.9, 15.2, 15.9, 10.86, 'metal', 0x3f4346);
  }
}
