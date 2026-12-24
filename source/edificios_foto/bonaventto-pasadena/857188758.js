export const medidas = { ancho: 24.8, fondo: 14.8, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8755c, BR2 = 0x9a6850, BRD = 0x855743, CR = 0xd8d2c2, GR = 0x9b968c;
  const NG = 0x1d1c1e, VI = 0x3a4248, ROOF = 0x8b8580, DOOR = 0x35302f;
  const win = (c, a0, a1, y0, y1, p, nx, ny) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: VI, marco: NG, grosor: 0.07, saliente: 0.05, nx: nx || 2, ny: ny || 1 });
  };
  // brick sill under a front window
  const sill = (a0, a1, y, z) => caja(a0 - 0.05, a1 + 0.05, y - 0.12, y, z - 0.05, z + 0.05, 'ladrillo', BRD);
  // parapet ring plus roof surface
  const parapet = (x0, x1, z0, z1, y, h) => {
    const t = 0.18;
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', BR2);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', BR2);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', BR2);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', BR2);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'concreto', ROOF);
  };

  // ---------- MAIN MASSING ----------
  caja(0.2, 23.85, 0, 8.1, 4.0, 14.75, 'ladrillo', BR);
  parapet(0.2, 23.85, 4.0, 14.75, 8.1, 0.25);
  // recessed lower storeys behind the cantilevers
  caja(2.65, 23.85, 0, 4.8, 1.8, 4.0, 'ladrillo', BR);
  caja(5.4, 9.4, 0, 4.8, 1.0, 1.8, 'ladrillo', BR);
  caja(14.6, 20.2, 0, 4.8, 1.0, 1.8, 'ladrillo', BR);
  caja(2.65, 5.4, 0, 2.0, 0.9, 1.8, 'ladrillo', BR);
  // cantilevered upper volumes
  caja(2.65, 9.4, 4.8, 8.1, 0.05, 4.0, 'ladrillo', BR);
  parapet(2.65, 9.4, 0.05, 4.0, 8.1, 0.3);
  caja(12.6, 20.2, 4.8, 8.1, 0.05, 4.0, 'ladrillo', BR);
  parapet(12.6, 20.2, 0.05, 4.0, 8.1, 0.3);
  // split-level middle section
  caja(9.4, 12.6, 3.3, 7.1, 0.15, 4.0, 'ladrillo', BR);
  parapet(9.4, 12.6, 0.15, 2.6, 7.1, 0.4);
  // corner wall and chimney
  caja(20.2, 23.85, 0, 8.1, 1.25, 4.0, 'ladrillo', BR);
  parapet(20.2, 23.85, 1.25, 4.0, 8.1, 0.2);
  caja(22.6, 23.85, 0, 8.85, 0.95, 2.1, 'ladrillo', BR2);
  caja(22.6, 23.88, 8.85, 8.95, 0.93, 2.1, 'ladrillo', BRD);
  // toothed brick joint next to the chimney
  for (let i = 0; i < 26; i++) {
    caja(22.42, 22.6, 0.4 + i * 0.3, 0.55 + i * 0.3, 1.13, 1.25, 'ladrillo', BRD);
  }

  // ---------- THIRD STOREY VOLUMES ----------
  caja(0.2, 9.4, 8.1, 10.0, 5.1, 12.0, 'ladrillo', BR);
  techo(0.35, 9.25, 5.25, 11.85, 10.02, 'concreto', ROOF);
  caja(0.2, 9.4, 10.0, 10.15, 5.08, 5.28, 'ladrillo', BRD);
  caja(9.4, 13.6, 7.1, 10.0, 2.6, 9.5, 'ladrillo', BR);
  techo(9.55, 13.45, 2.8, 9.35, 10.02, 'concreto', ROOF);
  caja(9.4, 13.6, 10.0, 10.12, 2.58, 2.78, 'ladrillo', BRD);
  // pale sloping roof beside the middle attic
  cuad([13.6, 9.7, 3.6], [16.6, 8.15, 3.6], [16.6, 8.15, 9.3], [13.6, 9.7, 9.3], 'metal', 0xc9c8c2);
  cuad([13.6, 8.1, 3.6], [16.6, 8.1, 3.6], [16.6, 8.15, 3.6], [13.6, 9.7, 3.6], 'liso', 0xc4c0b6);
  cuad([13.6, 8.1, 9.3], [16.6, 8.1, 9.3], [16.6, 8.15, 9.3], [13.6, 9.7, 9.3], 'liso', 0xc4c0b6);

  // ---------- LEFT RECESSED WING ----------
  win('frente', 0.55, 2.35, 3.2, 4.65, 4.0, 3, 1);
  sill(0.55, 2.35, 3.2, 4.0);
  win('frente', 1.35, 2.3, 5.8, 7.2, 4.0, 2, 1);
  sill(1.35, 2.3, 5.8, 4.0);
  pano('frente', 0.4, 1.15, 6.3, 6.95, 3.98, 'liso', 0xc8b7a6);
  caja(0.2, 2.65, 1.95, 2.25, 3.94, 4.0, 'liso', CR);
  pano('frente', 0.4, 2.4, 0.05, 1.85, 3.98, 'metal', DOOR);
  baranda('frente', 0.25, 2.65, 8.3, 4.09, { alto: 0.75, color: NG, cada: 0.3 });
  win('frente', 0.9, 2.1, 8.4, 9.7, 5.1, 2, 1);
  win('frente', 2.9, 3.9, 8.5, 9.7, 5.1, 2, 1);

  // ---------- LEFT PROJECTING VOLUME ----------
  win('frente', 3.05, 5.7, 6.2, 7.7, 0.05, 4, 1);
  sill(3.05, 5.7, 6.2, 0.05);
  win('frente', 6.45, 9.05, 6.2, 7.7, 0.05, 4, 1);
  sill(6.45, 9.05, 6.2, 0.05);
  win('frente', 6.4, 9.0, 3.3, 4.7, 1.0, 4, 2);
  sill(6.4, 9.0, 3.3, 1.0);
  caja(5.4, 9.4, 1.95, 2.25, 0.94, 1.0, 'liso', CR);
  caja(2.65, 2.72, 1.95, 2.25, 0.9, 4.0, 'liso', CR);
  // cream columns carrying the cantilever
  caja(2.67, 2.95, 0, 4.8, 0.15, 0.45, 'liso', CR);
  caja(5.75, 6.05, 0, 4.8, 0.15, 0.45, 'liso', CR);
  // entrance doors
  win('frente', 3.1, 3.95, 2.0, 4.6, 1.8, 1, 2);
  caja(3.95, 4.2, 2.0, 4.8, 1.68, 1.8, 'liso', CR);
  caja(4.2, 5.25, 2.0, 4.45, 1.74, 1.8, 'metal', DOOR);
  pano('frente', 4.32, 5.13, 2.15, 4.3, 1.73, 'liso', 0x46362f);
  // entrance stairs
  for (let i = 0; i < 9; i++) {
    const z0 = -1.35 + i * 0.25;
    caja(3.3, 5.3, 0, (i + 1) * 2.0 / 9, z0, z0 + 0.25, 'concreto', i % 2 ? 0x8c7467 : 0x9a8274);
  }
  for (const x of [3.33, 5.27]) {
    cuad([x, 1.07, -1.3], [x, 1.14, -1.3], [x, 2.97, 0.85], [x, 2.9, 0.85], 'metal', 0x77787c);
    for (let i = 0; i < 9; i++) {
      const z = -1.24 + i * 0.25, y = (i + 1) * 2.0 / 9;
      caja(x - 0.015, x + 0.015, y - 0.02, 1.12 + (z + 1.3) * 0.851, z, z + 0.03, 'metal', NG);
    }
  }
  // semi-basement openings
  win('frente', 6.5, 8.9, 0.6, 1.6, 1.0, 4, 1);

  // ---------- MIDDLE SPLIT-LEVEL SECTION ----------
  win('frente', 9.75, 12.1, 4.8, 6.35, 0.15, 3, 2);
  sill(9.75, 12.1, 4.8, 0.15);
  win('frente', 9.8, 11.6, 8.05, 9.55, 2.6, 3, 1);
  caja(11.3, 12.2, 7.1, 8.35, 2.0, 2.4, 'metal', 0xd2d1cb);
  pano('frente', 11.4, 12.1, 7.6, 8.25, 1.98, 'metal', 0x8e908f);
  // raised landing with garage below
  caja(9.4, 14.6, 1.72, 2.0, 0.1, 1.8, 'liso', CR);
  caja(9.4, 9.65, 0, 1.72, 0.15, 1.8, 'ladrillo', BR);
  caja(14.35, 14.6, 0, 1.72, 0.15, 1.8, 'liso', CR);
  pano('frente', 9.65, 14.35, 0, 1.72, 1.77, 'metal', 0x29282a);
  for (let i = 0; i < 12; i++) {
    caja(9.8 + i * 0.39, 9.84 + i * 0.39, 0, 1.72, 1.7, 1.77, 'metal', 0x454345);
  }
  baranda('frente', 9.4, 14.55, 2.0, 0.16, { alto: 0.95, color: NG, cada: 0.16 });
  win('frente', 9.8, 11.8, 2.1, 3.2, 1.8, 3, 1);

  // ---------- RIGHT PROJECTING VOLUME ----------
  // recessed entrance: pale wall, dark door
  caja(12.6, 13.45, 2.0, 4.8, 1.7, 1.8, 'liso', 0xcac9c5);
  caja(13.45, 14.45, 2.0, 4.6, 1.73, 1.8, 'metal', 0x3c3d42);
  caja(13.52, 13.56, 3.0, 3.35, 1.69, 1.73, 'metal', 0xb8b8b8);
  caja(15.5, 15.85, 0, 4.8, 0.15, 0.45, 'liso', CR);
  caja(19.75, 20.05, 0, 4.8, 0.15, 0.45, 'liso', CR);
  caja(14.6, 20.2, 1.8, 2.1, 0.94, 1.0, 'liso', CR);
  win('frente', 16.4, 19.3, 3.2, 4.7, 1.0, 4, 2);
  sill(16.4, 19.3, 3.2, 1.0);
  win('frente', 13.05, 15.4, 6.2, 7.7, 0.05, 2, 1);
  sill(13.05, 15.4, 6.2, 0.05);
  win('frente', 16.4, 20.15, 6.2, 7.75, 0.05, 4, 1);
  sill(16.4, 20.1, 6.2, 0.05);
  win('der', 0.12, 1.1, 6.2, 7.75, 20.2, 1, 1);
  win('frente', 16.4, 19.3, 0.6, 1.6, 1.0, 4, 1);
  // floodlights
  caja(13.4, 13.95, 5.25, 5.45, -0.12, 0.05, 'metal', 0x4a4a4a);
  caja(19.1, 19.4, 5.25, 5.45, -0.1, 0.05, 'metal', 0xc8c8c4);

  // ---------- CORNER WALL ----------
  win('frente', 20.75, 22.2, 3.25, 4.7, 1.25, 3, 2);
  sill(20.75, 22.2, 3.25, 1.25);
  caja(20.2, 22.4, 4.78, 4.86, 1.21, 1.25, 'ladrillo', BRD);
  caja(22.15, 22.35, 7.3, 7.5, 1.1, 1.25, 'metal', 0xc8c8c4);

  // ---------- RIGHT STREET FACADE ----------
  caja(23.85, 24.5, 4.8, 8.1, 4.35, 11.0, 'ladrillo', BR);
  parapet(23.67, 24.5, 4.35, 11.0, 8.1, 0.3);
  win('der', 4.8, 8.0, 6.3, 7.75, 24.5, 4, 1);
  win('der', 8.8, 10.8, 6.3, 7.75, 24.5, 2, 1);
  win('der', 5.35, 7.9, 3.35, 4.7, 23.85, 4, 2);
  caja(23.85, 23.95, 1.95, 2.3, 4.35, 11.0, 'liso', CR);
  caja(24.15, 24.45, 0, 4.8, 4.45, 4.75, 'liso', CR);
  caja(23.85, 24.1, 0, 4.8, 8.15, 8.5, 'liso', CR);
  // garage door
  pano('der', 5.0, 7.6, 0, 1.95, 23.88, 'metal', 0x332f2d);
  for (let i = 0; i < 9; i++) {
    caja(23.85, 23.92, 0, 1.95, 5.1 + i * 0.3, 5.14 + i * 0.3, 'metal', 0x4b4541);
  }
  // side entrance, landing and stairs
  win('der', 8.9, 10.3, 2.0, 4.55, 23.85, 3, 4);
  caja(23.85, 24.55, 0, 2.0, 9.0, 11.0, 'ladrillo', BR2);
  for (let i = 0; i < 8; i++) {
    const z0 = 7.4 + i * 0.2;
    caja(24.1, 24.55, 0, (i + 1) * 0.222, z0, z0 + 0.2, 'concreto', 0x9a9086);
  }
  cuad([24.53, 1.05, 7.45], [24.53, 1.12, 7.45], [24.53, 2.95, 9.0], [24.53, 2.88, 9.0], 'metal', NG);
  for (let i = 0; i < 8; i++) {
    const z = 7.48 + i * 0.2;
    caja(24.51, 24.54, (i + 1) * 0.222 - 0.02, 1.1 + (z - 7.45) * 1.18, z, z + 0.03, 'metal', NG);
  }
  baranda('der', 9.0, 11.0, 2.0, 24.5, { alto: 0.95, color: NG, cada: 0.16 });

  // split-level rear section
  caja(23.85, 24.5, 0, 7.4, 11.0, 14.75, 'ladrillo', BR);
  techo(23.85, 24.5, 11.0, 14.75, 7.42, 'concreto', ROOF);
  caja(24.35, 24.5, 7.4, 7.65, 11.0, 14.75, 'ladrillo', BRD);
  win('der', 11.3, 14.2, 5.05, 6.6, 24.5, 4, 2);
  caja(24.5, 24.58, 4.92, 5.05, 11.25, 14.25, 'ladrillo', BRD);
  win('der', 11.6, 13.8, 2.5, 3.8, 24.5, 3, 2);
  // third storey with roof falling away from the side street
  caja(21.5, 24.05, 7.4, 9.9, 11.5, 14.75, 'ladrillo', BR);
  techo(21.5, 24.05, 11.5, 14.75, 9.92, 'concreto', ROOF);
  caja(23.9, 24.1, 9.9, 10.02, 11.5, 14.75, 'ladrillo', BRD);
  win('der', 12.0, 14.55, 8.05, 9.5, 24.05, 3, 1);
  cuad([21.5, 9.9, 11.5], [17.5, 8.4, 11.5], [17.5, 8.4, 14.75], [21.5, 9.9, 14.75], 'concreto', ROOF);
  cuad([21.5, 8.1, 11.5], [17.5, 8.1, 11.5], [17.5, 8.4, 11.5], [21.5, 9.9, 11.5], 'ladrillo', BR);
  cuad([21.5, 8.1, 14.75], [17.5, 8.1, 14.75], [17.5, 8.4, 14.75], [21.5, 9.9, 14.75], 'ladrillo', BR);
  cuad([17.5, 8.1, 11.5], [17.5, 8.1, 14.75], [17.5, 8.4, 14.75], [17.5, 8.4, 11.5], 'ladrillo', BR);

  // ---------- BACK PARTY WALL: exposed concrete frame ----------
  for (const y of [2.0, 4.8, 7.4]) {
    pano('fondo', 0.2, 24.5, y, y + 0.3, 14.78, 'concreto', GR);
  }
  for (const x of [0.25, 4.2, 8.2, 12.2, 16.2, 20.2]) {
    pano('fondo', x, x + 0.3, 0, 8.3, 14.77, 'concreto', GR);
  }
  pano('fondo', 23.7, 24.0, 0, 9.85, 14.77, 'concreto', GR);
  pano('fondo', 21.6, 21.9, 0, 9.85, 14.77, 'concreto', GR);
  // ---------- LEFT PARTY WALL ----------
  for (const y of [4.8, 7.8]) {
    pano('izq', 4.0, 14.75, y, y + 0.28, 0.18, 'concreto', GR);
  }
  // rear attic windows
  win('fondo', 1.2, 3.2, 8.5, 9.6, 12.0, 2, 1);
  win('fondo', 5.4, 7.4, 8.5, 9.6, 12.0, 2, 1);

  // ---------- ROOF DETAILS ----------
  caja(3.0, 3.04, 10.0, 11.4, 6.0, 6.04, 'metal', 0x55565a);
  caja(10.6, 10.64, 10.0, 11.3, 3.6, 3.64, 'metal', 0x55565a);
  caja(10.25, 11.0, 11.1, 11.13, 3.6, 3.63, 'metal', 0x55565a);
  caja(10.4, 10.85, 10.85, 10.88, 3.6, 3.63, 'metal', 0x55565a);
  caja(17.5, 19.0, 8.1, 8.9, 7.0, 8.5, 'concreto', 0xa9a59c);
}
