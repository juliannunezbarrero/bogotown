export const medidas = { ancho: 13.3, fondo: 25.3, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d31, PANEL = 0x34363b, JUNTA = 0x1f2124, BLANCO = 0xe4e3de;
  const ROJO = 0xc4242b, GRIS = 0xb4b6b8, MARCO = 0x9a9da0, VID = 0x3a474d;
  const F = 0.7; // glazing plane, recessed under the fascia

  // ---------- Volumes ----------
  caja(0.05, 13.2, 0, 5.4, F, 3.4, 'liso', PANEL);          // dark showroom front
  caja(0, 13.3, 5.3, 7.4, 0, 3.4, 'liso', NEGRO);           // projecting fascia box
  caja(0.05, 13.2, 0, 5.9, 3.4, 25.2, 'liso', BLANCO);      // long white rear hall
  caja(0.05, 13.22, 0, 0.3, F - 0.12, 3.4, 'concreto', 0x85837e); // plinth

  // fascia coping
  caja(0, 13.3, 7.4, 7.48, 0, 0.2, 'metal', 0x3c3e42);
  caja(0, 13.3, 7.4, 7.48, 3.2, 3.4, 'metal', 0x3c3e42);
  caja(0, 0.2, 7.4, 7.48, 0.2, 3.2, 'metal', 0x3c3e42);
  caja(13.1, 13.3, 7.4, 7.48, 0.2, 3.2, 'metal', 0x3c3e42);
  techo(0.2, 13.1, 0.2, 3.2, 7.415, 'concreto', 0x6d6e70);

  // ---------- Rear hall roof, behind parapets ----------
  caja(0.05, 0.25, 5.9, 6.7, 3.4, 25.2, 'liso', BLANCO);
  caja(13.0, 13.2, 5.9, 6.7, 3.4, 25.2, 'liso', BLANCO);
  caja(0.25, 13.0, 5.9, 6.7, 25.0, 25.2, 'liso', BLANCO);
  inclinado(0.25, 13.0, 5.93, 3.4, 6.55, 14.2, 'metal', 0x9b9c9a);
  inclinado(0.25, 13.0, 5.93, 25.0, 6.55, 14.2, 'metal', 0x9b9c9a);
  caja(0.25, 13.0, 5.9, 6.6, 14.1, 14.3, 'metal', 0x858785);
  // parapet copings
  caja(0.05, 0.27, 6.7, 6.76, 3.4, 25.2, 'concreto', 0xa9a7a0);
  caja(12.98, 13.22, 6.7, 6.76, 3.4, 25.2, 'concreto', 0xa9a7a0);
  caja(0.27, 12.98, 6.7, 6.76, 24.98, 25.2, 'concreto', 0xa9a7a0);
  // translucent roof strips
  for (const x of [2.6, 6.2, 9.8]) {
    inclinado(x, x + 0.9, 6.05, 5, 6.525, 13.2, 'liso', 0xc9d0cf);
    inclinado(x, x + 0.9, 6.05, 23.4, 6.525, 15.2, 'liso', 0xc9d0cf);
  }
  // small rooftop box near the back right corner
  caja(11.6, 13.0, 5.9, 7.25, 20.6, 22.0, 'concreto', 0x8d8c88);

  // ---------- Showroom glazing ----------
  const cols = [0.2, 2.15, 4.75, 6.75, 9.65];
  for (let i = 0; i < 4; i++) {
    const a = cols[i] + 0.07, b = cols[i + 1] - 0.07;
    ventana('frente', a, b, 3.55, 5.27, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    if (i < 3) {
      ventana('frente', a, b, 0.32, 3.35, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    }
  }
  // slender steel posts and transom
  for (const c of cols) caja(c - 0.07, c + 0.07, 0, 5.3, F - 0.14, F, 'metal', MARCO);
  caja(0.2, 9.65, 3.36, 3.54, F - 0.12, F, 'metal', 0x77797c);

  // Blue poster panel behind the left bay
  caja(0.75, 2.05, 1.0, 2.95, F - 0.1, F, 'liso', 0x2f86c8);
  cuad([0.75, 1.0, F - 0.11], [2.05, 1.9, F - 0.11], [2.05, 2.35, F - 0.11], [0.75, 1.45, F - 0.11], 'liso', 0x79b9e2);

  // Red aprilia entrance portal
  caja(6.95, 9.7, 2.8, 3.42, F - 0.4, F, 'liso', ROJO);
  caja(9.35, 9.7, 0, 2.8, F - 0.4, F, 'liso', ROJO);
  caja(6.95, 7.12, 0, 2.8, F - 0.4, F, 'liso', ROJO);
  ventana('frente', 7.15, 9.32, 0.31, 2.78, F, {vidrio: VID, marco: 0x55585b, grosor: 0.07, nx: 2, ny: 1});
  caja(8.14, 8.18, 1.1, 1.9, F - 0.12, F, 'metal', 0xc8cacc);
  aviso('frente', 7.4, 9.2, 2.88, 3.34, F - 0.415, 'aprilia', {fondo: ROJO, tinta: 0xffffff});

  // Upper red aprilia sign on the glazing
  caja(3.95, 5.95, 4.05, 4.8, F - 0.2, F, 'liso', ROJO);
  aviso('frente', 4.0, 5.9, 4.1, 4.75, F - 0.215, 'aprilia', {fondo: ROJO, tinta: 0xffffff});

  // ---------- Dark panelled wall at the right ----------
  for (let k = 1; k < 9; k++) {
    const y = 0.3 + k * 0.56;
    pano('frente', 9.75, 13.2, y, y + 0.04, F - 0.012, 'liso', JUNTA);
    pano('der', F, 3.4, y, y + 0.04, 13.212, 'liso', JUNTA);
  }
  pano('frente', 11.45, 11.49, 0.3, 5.3, F - 0.014, 'liso', JUNTA);

  // ---------- Fascia signs ----------
  caja(1.4, 11.9, 5.85, 6.85, -0.06, 0, 'metal', GRIS);
  caja(1.85, 3.13, 5.73, 6.95, -0.12, 0, 'liso', 0x2c7fc0);
  aviso('frente', 1.9, 3.08, 5.82, 6.2, -0.135, 'PIAGGIO', {fondo: 0x2c7fc0, tinta: 0xffffff});
  // Piaggio hexagonal emblem
  {
    const cx = 2.49, cy = 6.54, r = 0.28;
    const hex = (rr, z, col) => {
      const h = rr * 0.866;
      cuad([cx - rr, cy, z], [cx - rr / 2, cy + h, z], [cx + rr / 2, cy + h, z], [cx + rr, cy, z], 'liso', col);
      cuad([cx - rr, cy, z], [cx - rr / 2, cy - h, z], [cx + rr / 2, cy - h, z], [cx + rr, cy, z], 'liso', col);
    };
    hex(r, -0.135, 0xffffff);
    hex(r * 0.7, -0.145, 0x2c7fc0);
  }
  caja(3.15, 4.4, 5.73, 6.95, -0.12, 0, 'liso', 0x5fb891);
  aviso('frente', 3.22, 4.33, 6.05, 6.65, -0.135, 'Vespa', {fondo: 0x5fb891, tinta: 0xffffff});
  aviso('frente', 4.9, 8.6, 5.98, 6.72, -0.075, 'LOS COCHES', {fondo: GRIS, tinta: 0x222326});
  caja(8.85, 10.1, 5.73, 6.95, -0.12, 0, 'liso', ROJO);
  aviso('frente', 8.92, 10.03, 6.05, 6.65, -0.135, 'aprilia', {fondo: ROJO, tinta: 0xffffff});
  caja(10.14, 11.38, 5.73, 6.95, -0.12, 0, 'liso', 0x26282b);
  aviso('frente', 10.2, 11.32, 6.1, 6.6, -0.135, 'MOTO GUZZI', {fondo: 0x26282b, tinta: 0xe6e6e6});

  // fascia panel joints
  for (const x of [1.0, 12.3]) pano('frente', x, x + 0.03, 5.3, 7.4, -0.012, 'liso', JUNTA);

  // ---------- White party wall on the right: faint joints and base ----------
  for (const z of [8.8, 14.2, 19.6]) pano('der', z, z + 0.04, 0.4, 6.7, 13.212, 'liso', 0xcac9c3);
  pano('der', 3.4, 25.2, 0, 0.4, 13.215, 'concreto', 0xb3b1aa);

  // ---------- Back ----------
  for (const x of [1.2, 4.2, 7.2, 10.2]) {
    ventana('fondo', x, x + 1.8, 3.7, 4.9, 25.2, {vidrio: VID, marco: 0x77797c, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }
  pano('fondo', 5.0, 8.2, 0, 3.0, 25.22, 'metal', 0x7d8083);
  for (let k = 1; k < 10; k++) pano('fondo', 5.0, 8.2, k * 0.3, k * 0.3 + 0.03, 25.235, 'metal', 0x5f6265);
  pano('fondo', 10.4, 11.4, 0, 2.2, 25.22, 'metal', 0x5b5e61);
}
