export const medidas = { ancho: 13.4, fondo: 26.7, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9cac8, BLANCO2 = 0xb9bbba, JUNTA = 0x92959a;
  const GRIS = 0x77777a, GRIS2 = 0x6b6b6f, LINEA = 0x56565a;
  const VID = 0x4f7480, VIDOSC = 0x2c3a40, MARCO = 0x3a3f43;
  const XP = 10.0, XD = 13.2, ZF = 1.4, ZB = 26.6, H = 18;

  // ---------- Main volume and parapets ----------
  caja(0.02, XD, 0, 17.2, ZF, ZB, 'concreto', GRIS);
  caja(XD - 0.25, XD, 17.2, H, ZF, ZB, 'concreto', GRIS);
  caja(0.02, 0.27, 17.2, H, ZF, ZB, 'concreto', GRIS);
  caja(0.27, XD - 0.25, 17.2, H, ZB - 0.25, ZB, 'concreto', GRIS);
  techo(0.27, XD - 0.25, ZF, ZB - 0.25, 17.22, 'concreto', 0x85857f);

  // ---------- Main facade: set-back white pier at the right corner ----------
  caja(XP, XD, 0, H, 0.72, ZF, 'concreto', BLANCO);
  for (const y of [4.4, 7.7, 10.9, 14.1, 15.5]) {
    pano('frente', XP + 0.02, XD, y, y + 0.04, 0.705, 'liso', JUNTA);
  }
  pano('frente', 11.6, 11.63, 0, H, 0.705, 'liso', JUNTA);

  // Projecting white bands (balcony-like spandrels)
  const bandas = [[6.0, 7.7], [9.2, 10.9], [12.4, 14.1]];
  for (const [y0, y1] of bandas) {
    caja(0.02, XP + 0.2, y0 + 0.25, y1, 0.12, ZF, 'concreto', BLANCO);
    caja(0.02, XP + 0.05, y0, y0 + 0.25, 0.42, ZF, 'concreto', BLANCO2);
    for (let i = 1; i < 6; i++) {
      const x = i * 1.68;
      pano('frente', x, x + 0.03, y0 + 0.25, y1, 0.105, 'liso', JUNTA);
    }
    pano('frente', 0.02, XP + 0.2, y1 - 0.16, y1 - 0.12, 0.105, 'liso', JUNTA);
  }

  // Top band and front parapet
  caja(0.02, XP, 15.5, H, 0.3, ZF, 'concreto', BLANCO);
  for (let i = 1; i < 6; i++) {
    pano('frente', i * 1.68, i * 1.68 + 0.03, 15.5, H, 0.285, 'liso', JUNTA);
  }
  pano('frente', 0.02, XP, 16.7, 16.74, 0.285, 'liso', JUNTA);
  caja(0.02, XD, H, H + 0.08, 0.72, ZF + 0.12, 'liso', BLANCO2);

  // Band over the ground floor, carrying the sign
  caja(0.02, XP, 3.35, 4.4, 0.5, ZF, 'concreto', BLANCO);
  aviso('frente', 5.6, 9.5, 3.58, 4.15, 0.47, 'Bancolombia', {fondo: 0xc9cac8, tinta: 0x3b3d40});

  // Recessed ribbon windows
  const cintas = [[4.4, 6.0, VIDOSC], [7.7, 9.2, VID], [10.9, 12.4, VID]];
  for (const [y0, y1, v] of cintas) {
    rejilla(0.05, XP, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, ZF - 0.02, {vidrio: v, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
    }, {margenX: 0, margenY: 0});
  }
  // Top storey: windows nearly flush with the facade
  caja(0.02, XP, 14.1, 15.5, 0.75, ZF, 'liso', 0x555a5d);
  rejilla(0.05, XP, 14.1, 15.5, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 0.73, {vidrio: 0x6f98a3, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
  }, {margenX: 0, margenY: 0});

  // ---------- Ground floor: recessed bank shopfront ----------
  caja(0.02, XP, 0, 0.25, 0.95, ZF, 'concreto', 0x7d7d7b);
  const locales = [[0.1, 2.5], [2.5, 4.9], [6.9, 9.95]];
  for (const [a, b] of locales) {
    ventana('frente', a, b, 0.25, 3.35, ZF - 0.02, {vidrio: 0x2f3d42, marco: 0x4a4d4f, nx: 2, ny: 2, grosor: 0.08});
  }
  ventana('frente', 4.9, 6.9, 0.25, 2.6, ZF - 0.02, {vidrio: 0x3d5056, marco: 0x8b8f91, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 4.9, 6.9, 2.6, 3.35, ZF - 0.02, {vidrio: 0x2f3d42, marco: 0x4a4d4f});
  for (const x of [5.82, 5.95]) {
    caja(x, x + 0.04, 1.0, 1.9, ZF - 0.12, ZF, 'metal', 0xc0c3c5);
  }
  for (const x of [0.05, 4.65, 6.9]) {
    caja(x, x + 0.3, 0, 3.35, 0.7, ZF, 'concreto', BLANCO2);
  }
  baranda('frente', 7.2, 9.95, 0.25, 1.0, {alto: 0.9, color: 0x9a9da0, cada: 0.3});

  // ---------- Right side: blank grey party wall ----------
  // Horizontal casting joints
  for (const y of [3.9, 7.2, 10.7, 16.6]) {
    pano('der', ZF, ZB, y, y + 0.07, XD + 0.012, 'liso', LINEA);
  }
  // Subtle tonal patches between pours
  pano('der', ZF, 13.5, 3.97, 7.2, XD + 0.006, 'concreto', GRIS2);
  pano('der', 13.5, ZB, 7.27, 10.7, XD + 0.006, 'concreto', GRIS2);
  pano('der', ZF, ZB, 0, 0.7, XD + 0.008, 'concreto', 0x5e5e62);
  // Vertical joints
  const vert = [[7.5, 0.7, 3.9], [18, 0.7, 3.9], [10.5, 3.97, 7.2], [19.5, 3.97, 7.2],
                [8.5, 7.27, 10.7], [14, 10.77, 16.6]];
  for (const [z, y0, y1] of vert) {
    pano('der', z, z + 0.04, y0, y1, XD + 0.014, 'liso', LINEA);
  }
  // Projecting ledges towards the rear, with their shadow
  for (const y of [7.3, 10.75, 14.0]) {
    caja(XD - 0.05, XD + 0.11, y, y + 0.5, 14.5, 22.5, 'concreto', 0x7f7f82);
    pano('der', 14.5, 22.5, y - 0.16, y, XD + 0.018, 'liso', 0x47474b);
  }
  // Metal coping
  caja(XD - 0.3, XD + 0.03, H, H + 0.06, ZF + 0.12, ZB, 'liso', 0x8b8b8d);

  // ---------- Left side: party wall against the glass tower ----------
  for (const y of [3.9, 7.2, 10.7, 14.1]) {
    pano('izq', ZF, ZB, y, y + 0.06, 0.008, 'liso', LINEA);
  }

  // ---------- Rear facade ----------
  for (const y of [4.2, 7.4, 10.6, 13.8]) {
    pano('fondo', 0.02, XD, y, y + 0.06, ZB + 0.012, 'liso', LINEA);
    rejilla(0.8, 12.4, y + 1.0, y + 2.5, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 1.2, 2.3, 0, 2.2, ZB + 0.02, 'metal', 0x54585b);
  ventana('fondo', 4, 7, 1.2, 2.6, ZB, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});
  ventana('fondo', 8.5, 11.5, 1.2, 2.6, ZB, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});

  // ---------- Roof terrace: planter with shrubs along the right edge ----------
  caja(XD - 1.15, XD - 0.25, 17.2, 17.95, 11, ZB - 0.25, 'concreto', 0x7b7b78);
  const verdes = [0x3d4a2c, 0x4a5733, 0x34412a, 0x55603a];
  for (let i = 0; i < 25; i++) {
    const z = 11.1 + i * 0.6;
    const h = 0.4 + ((i * 7) % 5) * 0.09;
    const dx = ((i * 3) % 4) * 0.06;
    caja(XD - 1.1 + dx, XD - 0.18 + dx * 0.5, 17.9, 17.95 + h, z, z + 0.6, 'liso', verdes[(i * 5) % 4]);
  }
  // Small rooftop equipment
  caja(3.2, 5.2, 17.2, 18.1, 17, 19, 'metal', 0x9a9d9e);
  caja(6.2, 7.6, 17.2, 17.95, 17.3, 18.7, 'metal', 0x8b8f91);
  caja(9.0, 9.2, 17.2, 18.7, 5, 5.2, 'metal', 0x55585a);
}
