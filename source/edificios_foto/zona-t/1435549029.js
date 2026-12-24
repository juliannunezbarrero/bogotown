export const medidas = { ancho: 10, fondo: 17.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd2d3d0, BLANCO2 = 0xc3c5c3, GRIS = 0x50555d, NEGRO = 0x1c1e21;
  const PANEL = 0xbfc2bf, VID = 0x39444b, TINTA = 0x3b3e40, LATERAL = 0xa9aaa6;
  const Z = 0.9; // recessed wall plane behind the white frame

  // ---------- Main volume ----------
  caja(0, 10, 0, 6.25, Z, 17.2, 'concreto', LATERAL);
  techo(0.15, 9.85, Z, 17.05, 6.27, 'concreto', 0x85867f);

  // ---------- White front frame ----------
  caja(0, 10, 5.45, 6.6, 0, 0.25, 'liso', BLANCO);
  caja(0, 10, 5.45, 6.25, 0.25, Z, 'liso', BLANCO2);
  caja(0, 10, 6.6, 6.66, 0, 0.3, 'metal', 0x8d908f);
  caja(0.4, 9.1, 2.9, 3.75, 0, Z, 'liso', BLANCO);
  // left pier with dark grey base
  caja(0, 0.4, 1.35, 5.45, 0, Z, 'liso', BLANCO);
  caja(0, 0.4, 0, 1.35, 0, Z, 'liso', GRIS);
  // right pier: dark grey wall and white edge
  caja(9.1, 9.8, 0, 5.45, 0.15, Z, 'liso', GRIS);
  caja(9.8, 10, 0, 5.45, 0, Z, 'liso', BLANCO);
  // upper columns
  caja(3.1, 3.5, 3.75, 5.45, 0.05, Z, 'liso', BLANCO);
  caja(6.15, 6.55, 3.75, 5.45, 0.05, Z, 'liso', BLANCO);
  // ground floor columns
  caja(2.95, 3.25, 0, 2.9, 0.1, Z, 'liso', BLANCO);
  caja(6.2, 6.5, 0, 2.9, 0.1, Z, 'liso', BLANCO);

  // drainpipe and cable box on the left pier
  caja(0.05, 0.12, 0.2, 6.6, -0.07, 0, 'metal', 0x55585a);
  caja(0.03, 0.2, 3.3, 3.45, -0.1, 0, 'metal', NEGRO);

  // ---------- Parapets ----------
  caja(0, 0.15, 6.25, 6.6, 0.25, 17.2, 'concreto', LATERAL);
  caja(9.85, 10, 6.25, 6.6, 0.25, 17.2, 'concreto', LATERAL);
  caja(0.15, 9.85, 6.25, 6.6, 17.05, 17.2, 'concreto', LATERAL);

  // ---------- Upper windows: three bays, low transom ----------
  const bahias = [[0.4, 3.1], [3.5, 6.15], [6.55, 9.1]];
  for (const [a, b] of bahias) {
    ventana('frente', a, b, 4.2, 5.45, Z, {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.08, nx: 3, ny: 1});
    ventana('frente', a, b, 3.75, 4.2, Z, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.08, nx: 3, ny: 1});
  }

  // ---------- Fascia sign panel ----------
  const s0 = 2.75, s1 = 9.3;
  caja(s0, s1, 5.52, 6.54, -0.08, 0, 'liso', PANEL);
  caja(s0, s1, 6.5, 6.54, -0.11, -0.08, 'metal', 0x92958f);
  caja(s0, s1, 5.52, 5.56, -0.11, -0.08, 'metal', 0x92958f);
  caja(s0, s0 + 0.04, 5.56, 6.5, -0.11, -0.08, 'metal', 0x92958f);
  caja(s1 - 0.04, s1, 5.56, 6.5, -0.11, -0.08, 'metal', 0x92958f);
  aviso('frente', 2.95, 7.2, 5.95, 6.44, -0.09, 'Ossa & Asociados S.A.', {fondo: PANEL, tinta: TINTA});
  aviso('frente', 4.3, 6.9, 5.62, 5.91, -0.09, 'VIAJES Y TURISMO', {fondo: PANEL, tinta: TINTA});
  aviso('frente', 7.4, 9.15, 6.04, 6.44, -0.09, 'GRUPO', {fondo: PANEL, tinta: TINTA});
  aviso('frente', 7.4, 9.15, 5.6, 6.0, -0.09, 'NOBEL', {fondo: PANEL, tinta: TINTA});

  // ---------- Ground floor, left: black louvred shutter ----------
  caja(0.4, 2.95, 0, 2.9, 0.75, Z, 'metal', NEGRO);
  for (let i = 0; i < 20; i++) {
    const y = 0.12 + i * 0.137;
    caja(0.5, 2.85, y, y + 0.07, 0.69, 0.75, 'metal', 0x303337);
  }
  caja(1.64, 1.7, 0.05, 2.85, 0.67, 0.75, 'metal', 0x15171a);
  // electrical warning plate
  caja(1.05, 1.4, 1.65, 2.1, 0.65, 0.69, 'liso', 0xd9d8c8);
  cuad([1.1, 1.8, 0.64], [1.35, 1.8, 0.64], [1.225, 2.04, 0.64], [1.225, 2.04, 0.64], 'liso', 0xd8b52e);
  pano('frente', 1.1, 1.35, 1.69, 1.76, 0.64, 'liso', 0x333333);

  // ---------- Ground floor, centre: glazing and entrance ----------
  caja(3.25, 4.7, 0, 0.35, 0.8, Z, 'liso', BLANCO2);
  ventana('frente', 3.25, 4.7, 0.35, 2.9, Z, {vidrio: 0x2b3338, marco: NEGRO, saliente: 0.08, nx: 2, ny: 2});
  ventana('frente', 4.7, 6.2, 2.3, 2.9, Z, {vidrio: 0x2b3338, marco: NEGRO, saliente: 0.08, nx: 2, ny: 1});
  ventana('frente', 4.7, 6.2, 0.05, 2.3, Z, {vidrio: 0x2b3338, marco: NEGRO, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  caja(5.33, 5.37, 0.9, 1.4, 0.74, Z, 'metal', 0xb5b8ba);
  caja(5.53, 5.57, 0.9, 1.4, 0.74, Z, 'metal', 0xb5b8ba);
  caja(4.7, 6.2, 0, 0.05, 0.4, Z, 'concreto', 0x8b8b86);

  // ---------- Ground floor, right: shop window ----------
  caja(6.5, 9.1, 0, 0.4, 0.75, Z, 'liso', BLANCO2);
  ventana('frente', 6.5, 9.1, 0.4, 2.9, Z, {vidrio: 0x2b3338, marco: NEGRO, saliente: 0.08, nx: 3, ny: 2});

  // long printed notice hanging from the slab band
  caja(7.35, 8.5, 0.6, 3.55, -0.04, 0, 'liso', 0xc9c8c1);
  for (let i = 0; i < 22; i++) {
    const y = 0.75 + i * 0.12;
    pano('frente', 7.45, 8.4 - (i % 4) * 0.06, y, y + 0.035, -0.05, 'liso', 0x85857f);
  }

  // ---------- Back facade ----------
  for (const y of [0.95, 3.95]) {
    rejilla(0.6, 9.4, y, y + 1.4, 3, 1, (a0, a1, y0, y1, i) => {
      if (y < 2 && i === 1) return;
      ventana('fondo', a0, a1, y0, y1, 17.2 - 0.07, {vidrio: VID, marco: NEGRO, saliente: 0.06, nx: 3, ny: 1});
      pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 17.2, 'vidrio', VID);
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 4.5, 5.5, 0, 2.2, 17.2, 'metal', 0x3a3e42);

  // ---------- Roof: skylight, tank base, satellite dishes ----------
  caja(3.6, 6.4, 6.25, 6.5, 8, 11, 'concreto', 0x999a95);
  pano('frente', 3.7, 6.3, 6.3, 6.46, 7.99, 'metal', 0x6b7072);
  techo(3.75, 6.25, 8.15, 10.85, 6.52, 'vidrio', 0x65757d);
  caja(1, 2.2, 6.25, 7.15, 13.5, 14.8, 'concreto', 0x9b9c97);

  const antena = (cx, cz, r, color) => {
    const cy = 6.95;
    caja(cx - 0.03, cx + 0.03, 6.25, cy + 0.05, cz, cz + 0.06, 'metal', 0x6d7072);
    const n = 10, c = [cx, cy, cz];
    const punto = (k) => {
      const t = k * 2 * Math.PI / n;
      return [cx + r * Math.cos(t), cy + r * 0.85 * Math.sin(t), cz - 0.12 + r * 0.45 * Math.sin(t)];
    };
    for (let k = 0; k < n; k++) cuad(c, punto(k), punto(k + 1), c, 'metal', color);
  };
  antena(4.6, 1.5, 0.45, 0x55595b);
  antena(8.2, 1.7, 0.42, 0x777b7c);
  // slim mast defining the highest point
  caja(7.3, 7.35, 6.25, 7.4, 1.6, 1.65, 'metal', 0x6d7072);
  caja(7.05, 7.6, 7.2, 7.23, 1.6, 1.65, 'metal', 0x6d7072);
}
