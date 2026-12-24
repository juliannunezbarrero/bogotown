export const medidas = { ancho: 16.2, fondo: 16.3, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb3b7ba, GRIS2 = 0xa3a7ab, BLANCO = 0xe6e6e3, JUNTA = 0x858a8e;
  const OSCURO = 0x24282b, VID = 0x27343a, ROJO = 0xc4202e, PLATA = 0x74797d;
  const B = 4.4, T = 7.2, P = 7.5;

  // ---------- Volumes ----------
  caja(0.2, 5.1, 0, B, 0.2, 15.95, 'liso', BLANCO);      // white closed front, left
  caja(5.1, 8.1, 0, B, 0.6, 15.95, 'liso', GRIS2);       // glazed bay, recessed
  caja(8.1, 16.2, 0, B, 2.6, 15.95, 'liso', GRIS2);      // right showroom, recessed
  caja(0.2, 8.1, B, T, 0.2, 15.95, 'liso', GRIS);        // left fascia volume
  caja(8.1, 16.2, B, T, 2.12, 15.95, 'liso', GRIS);      // right fascia volume

  // ---------- Parapets ----------
  caja(0.2, 8.1, T, P, 0.2, 0.42, 'liso', GRIS);
  caja(7.88, 8.1, T, P, 0.42, 2.34, 'liso', GRIS);
  caja(8.1, 16.2, T, P, 2.12, 2.34, 'liso', GRIS);
  caja(0.2, 0.42, T, P, 0.42, 15.73, 'liso', GRIS);
  caja(15.98, 16.2, T, P, 2.34, 15.73, 'liso', GRIS);
  caja(0.2, 16.2, T, P, 15.73, 15.95, 'liso', GRIS);
  // metal copings
  caja(0.2, 8.1, P, P + 0.05, 0.16, 0.44, 'metal', 0xc9cccd);
  caja(8.1, 16.2, P, P + 0.05, 2.12, 2.36, 'metal', 0xc9cccd);

  // ---------- Fascia cladding joints ----------
  for (let i = 1; i < 4; i++) {
    const x = 0.2 + i * 1.975;
    pano('frente', x - 0.015, x + 0.015, B, P, 0.185, 'liso', JUNTA);
  }
  for (let i = 1; i < 4; i++) {
    const x = 8.1 + i * 2.025;
    pano('frente', x - 0.015, x + 0.015, B, P, 2.105, 'liso', JUNTA);
  }
  for (const y of [5.0, 6.95]) {
    pano('frente', 0.2, 8.1, y - 0.015, y + 0.015, 0.183, 'liso', JUNTA);
    pano('frente', 8.1, 16.2, y - 0.015, y + 0.015, 2.103, 'liso', JUNTA);
  }
  // shadow line at the bottom of the fascia
  caja(0.2, 8.1, B - 0.08, B + 0.04, 0.15, 0.24, 'metal', 0x8b9093);
  caja(8.1, 16.2, B - 0.08, B + 0.04, 2.09, 2.2, 'metal', 0x8b9093);

  // ---------- White closed front with panel gates ----------
  for (const x of [1.45, 2.7, 3.95]) {
    pano('frente', x - 0.015, x + 0.015, 0.1, 4.3, 0.185, 'liso', 0xa9aaa8);
  }
  for (const y of [2.2, 3.3]) {
    pano('frente', 0.2, 5.1, y - 0.012, y + 0.012, 0.183, 'liso', 0xb5b6b4);
  }
  pano('frente', 0.2, 5.1, 0, 0.1, 0.182, 'liso', 0x8d8f8e);
  // pedestrian door in the gate
  caja(2.74, 2.79, 0.1, 2.2, 0.15, 0.2, 'metal', 0xc0c2c1);
  caja(3.67, 3.72, 0.1, 2.2, 0.15, 0.2, 'metal', 0xc0c2c1);
  caja(2.74, 3.72, 2.15, 2.21, 0.15, 0.2, 'metal', 0xc0c2c1);
  caja(3.5, 3.56, 1.0, 1.25, 0.12, 0.2, 'metal', 0x5b5f61);
  // small yellow and white notice
  pano('frente', 1.6, 2.05, 2.35, 2.95, 0.178, 'liso', 0xf2f0e8);
  pano('frente', 1.66, 1.99, 2.6, 2.88, 0.17, 'liso', 0xe0a02c);

  // ---------- Glazed bay on the left volume ----------
  caja(5.1, 8.1, 0, 0.35, 0.5, 0.62, 'liso', 0xd0d2d1);
  ventana('frente', 5.15, 8.05, 0.35, 4.3, 0.6, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  pano('frente', 5.2, 8.0, 3.72, 4.22, 0.53, 'liso', OSCURO);
  // return side of the projecting half
  ventana('der', 0.7, 2.5, 0.35, 4.3, 8.1, {vidrio: VID, marco: OSCURO, nx: 1, ny: 1});
  // corner post supporting the fascia
  caja(7.95, 8.1, 0, B, 0.42, 0.6, 'metal', 0x4a4f52);

  // ---------- Right showroom shopfront ----------
  caja(8.1, 16.2, 0, 0.25, 2.48, 2.62, 'liso', 0xc6c8c7);
  const n = 4, w = 8.0 / n;
  for (let i = 0; i < n; i++) {
    const a = 8.17 + i * w;
    if (i === 2) {
      // double glass entrance door
      ventana('frente', a, a + w - 0.04, 0.05, 2.75, 2.47, {vidrio: 0x2d3b41, marco: 0x3a3f42, nx: 2, ny: 1});
      ventana('frente', a, a + w - 0.04, 2.8, 3.65, 2.6, {vidrio: VID, marco: OSCURO});
      caja(a + 0.87, a + 0.91, 0.9, 1.7, 2.36, 2.47, 'metal', 0xc8cbcc);
      caja(a + 1.05, a + 1.09, 0.9, 1.7, 2.36, 2.47, 'metal', 0xc8cbcc);
    } else {
      ventana('frente', a, a + w - 0.04, 0.25, 3.65, 2.6, {vidrio: VID, marco: OSCURO});
    }
  }
  // dark lettered band above the glass
  caja(8.1, 16.2, 3.65, 4.32, 2.46, 2.62, 'liso', OSCURO);
  aviso('frente', 8.5, 10.9, 3.75, 4.22, 2.44, 'Usados', {fondo: OSCURO, tinta: 0xb9bdbf});
  aviso('frente', 11.4, 12.9, 3.75, 4.22, 2.44, '21-77', {fondo: OSCURO, tinta: 0xf0f0f0});
  aviso('frente', 13.5, 16.0, 3.75, 4.22, 2.44, 'TOYONORTE', {fondo: OSCURO, tinta: 0xd03a40});
  // end pier
  caja(16.05, 16.2, 0, B, 2.4, 2.6, 'liso', GRIS2);

  // ---------- TOYOTA sign ----------
  caja(0.3, 7.95, 5.12, 6.82, 0.08, 0.2, 'liso', 0xf1f1ef);
  aviso('frente', 2.55, 7.85, 5.25, 6.7, 0.06, 'TOYOTA', {fondo: 0xf1f1ef, tinta: ROJO});
  const anillo = (cx, cy, rx, ry, g, z) => {
    const N = 24;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad(
        [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z],
        [cx + Math.cos(b) * rx, cy + Math.sin(b) * ry, z],
        [cx + Math.cos(b) * (rx - g), cy + Math.sin(b) * (ry - g), z],
        [cx + Math.cos(a) * (rx - g), cy + Math.sin(a) * (ry - g), z],
        'liso', PLATA);
    }
  };
  anillo(1.45, 5.97, 0.92, 0.62, 0.12, 0.06);
  anillo(1.45, 6.2, 0.62, 0.27, 0.09, 0.055);
  anillo(1.45, 5.97, 0.27, 0.58, 0.09, 0.05);

  // ---------- Toyonorte sign ----------
  caja(10.8, 16.15, 5.12, 6.82, 2.0, 2.12, 'liso', 0xe9eae8);
  aviso('frente', 11.3, 15.95, 5.4, 6.55, 1.98, 'Toyonorte', {fondo: 0xe9eae8, tinta: 0x33383b});

  // ---------- Side party walls: restrained panel joints ----------
  for (let i = 1; i < 5; i++) {
    const z = 0.2 + i * 3.15;
    pano('izq', z - 0.015, z + 0.015, 0, P, 0.185, 'liso', JUNTA);
  }

  // ---------- Back ----------
  rejilla(1.0, 15.2, 4.7, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.95, {vidrio: 0x3a4a52, marco: 0x6b7073, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  caja(2.0, 5.2, 0, 3.2, 15.94, 15.99, 'metal', 0x8f9497);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 2.0, 5.2, i * 0.4 - 0.012, i * 0.4 + 0.012, 15.998, 'metal', 0x6d7275);
  }
  caja(11.5, 12.5, 0, 2.2, 15.94, 15.99, 'metal', 0x6f7477);

  // ---------- Roof ----------
  techo(0.42, 7.88, 0.42, 15.73, T + 0.015, 'concreto', 0x999b9a);
  techo(7.88, 15.98, 2.34, 15.73, T + 0.015, 'concreto', 0x999b9a);
  for (let i = 0; i < 3; i++) {
    const x = 2.2 + i * 4.6;
    caja(x, x + 1.6, T, T + 0.22, 6.0, 9.2, 'metal', 0xb9bdbe);
    techo(x + 0.1, x + 1.5, 6.1, 9.1, T + 0.235, 'vidrio', 0x6f858e);
  }
  caja(4.0, 5.3, T, 8.0, 12.2, 13.3, 'metal', 0xb4b8b9);
  caja(10.4, 11.7, T, 8.0, 12.2, 13.3, 'metal', 0xb4b8b9);
  for (const x of [4.0, 10.4]) {
    for (let k = 1; k < 5; k++) {
      pano('frente', x + 0.1, x + 1.2, T + k * 0.15, T + k * 0.15 + 0.05, 12.18, 'metal', 0x6c7174);
    }
  }
}
