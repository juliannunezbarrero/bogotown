export const medidas = { ancho: 53.2, fondo: 30.2, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e9, BLANCO2 = 0xdcdee1, SOFITO = 0xa9adb2, LINEA = 0x55585c;
  const MARCO = 0xb4b8bb, GRIS = 0x8d929a, NEGRO = 0x1c1d21, CUBIERTA = 0x8f8f8b;
  const tonos = [0xb9c2c8, 0x6c7880, 0xa9b4bb, 0x4a555d, 0xc3cacd, 0x7f8b92, 0x59656d];
  const tono = (k) => tonos[((k % 7) + 7) % 7];

  // Window strip: each module is wide pane + narrow vent + wide pane
  function banda(cara, a0, a1, y0, y1, p, n, semilla) {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const s = a0 + i * w, k = semilla + i * 3;
      ventana(cara, s, s + w * 0.44, y0, y1, p, {vidrio: tono(k), marco: MARCO, grosor: 0.05});
      ventana(cara, s + w * 0.44, s + w * 0.56, y0, y1, p, {vidrio: tono(k + 3), marco: MARCO, grosor: 0.05});
      ventana(cara, s + w * 0.56, s + w, y0, y1, p, {vidrio: tono(k + 1), marco: MARCO, grosor: 0.05});
    }
  }
  // Cheaper strip for the less visible sides
  function bandaSimple(cara, a0, a1, y0, y1, p, n, semilla) {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      ventana(cara, a0 + i * w, a0 + (i + 1) * w, y0, y1, p,
        {vidrio: tono(semilla + i * 2), marco: MARCO, grosor: 0.05, nx: 2});
    }
  }

  // ---------- Massing ----------
  caja(1.4, 48.8, 0, 4.9, 0.7, 26.6, 'liso', BLANCO2);          // recessed ground floor
  caja(0.75, 49.25, 4.9, 13.2, 0.15, 27.15, 'liso', BLANCO2);   // core, glass plane

  // Projecting white spandrel bands
  const bandas = [[4.9, 6.1], [7.7, 8.8], [10.4, 11.5], [13.1, 13.25]];
  for (const [y0, y1] of bandas) caja(0.6, 49.4, y0, y1, 0, 27.3, 'liso', BLANCO);

  // Dark soffit edge and crowning parapet, projecting further
  caja(0.55, 49.45, 4.86, 4.93, -0.04, 27.34, 'liso', SOFITO);
  caja(0.08, 49.92, 13.17, 13.25, -0.62, 27.72, 'liso', SOFITO);
  caja(0, 50, 13.22, 14.4, -0.7, 27.8, 'liso', BLANCO);
  techo(0.2, 49.8, -0.5, 27.6, 14.42, 'concreto', CUBIERTA);

  // ---------- Three upper floors ----------
  const pisos = [[6.1, 7.7], [8.8, 10.4], [11.5, 13.1]];
  pisos.forEach(([y0, y1], f) => {
    // main facade
    banda('frente', 0.8, 4.2, y0, y1, 0.15, 1, f * 2);
    banda('frente', 7.0, 32.4, y0, y1, 0.15, 7, f * 2 + 1);
    banda('frente', 35.3, 49.2, y0, y1, 0.15, 4, f * 3 + 2);
    for (const [a, b] of [[4.2, 7.0], [32.4, 35.3]]) {
      caja(a, b, y0 - 0.02, y1 - 0.6, 0, 0.3, 'liso', BLANCO);
      banda('frente', a + 0.05, b - 0.05, y1 - 0.58, y1, 0.15, 1, f + 3);
      caja(a, b, y1 - 0.64, y1 - 0.58, -0.05, 0.2, 'metal', LINEA);
    }
    for (const [a, b] of [[0.55, 4.2], [7.0, 32.4], [35.3, 49.45]]) {
      caja(a, b, y0 - 0.05, y0 + 0.02, -0.05, 0.2, 'metal', LINEA);
      caja(a, b, y1 - 0.02, y1 + 0.03, -0.03, 0.2, 'metal', LINEA);
    }
    // left street facade
    banda('izq', 0.2, 27.1, y0, y1, 0.75, 7, f * 2 + 2);
    caja(0.55, 0.8, y0 - 0.05, y0 + 0.02, 0, 27.3, 'metal', LINEA);
    caja(0.57, 0.8, y1 - 0.02, y1 + 0.03, 0, 27.3, 'metal', LINEA);
    // right side: windows near the street, then wall and windows
    bandaSimple('der', 0.2, 7.4, y0, y1, 49.25, 3, f + 1);
    caja(49.2, 49.4, y0 - 0.02, y1 + 0.02, 7.4, 11, 'liso', BLANCO);
    bandaSimple('der', 11, 23.6, y0, y1, 49.25, 5, f + 4);
    caja(49.2, 49.4, y0 - 0.02, y1 + 0.02, 23.6, 27.3, 'liso', BLANCO);
    // back
    bandaSimple('fondo', 0.8, 15.2, y0, y1, 27.15, 5, f);
    caja(15.2, 18.2, y0 - 0.02, y1 + 0.02, 27.1, 27.3, 'liso', BLANCO);
    bandaSimple('fondo', 18.2, 32.6, y0, y1, 27.15, 5, f + 2);
    caja(32.6, 35.4, y0 - 0.02, y1 + 0.02, 27.1, 27.3, 'liso', BLANCO);
    bandaSimple('fondo', 35.4, 49.2, y0, y1, 27.15, 5, f + 5);
  });

  // ---------- Raised ground floor, main facade ----------
  const bajos = [
    [1.6, 6.3, 1], [6.8, 11.8, 1], [12.3, 19.0, 2], [19.5, 25.7, 2],
    [26.3, 31.2, 1], [35.0, 41.4, 2], [42.0, 45.9, 1], [46.4, 48.7, 1]
  ];
  bajos.forEach(([a, b, n], i) => {
    banda('frente', a, b, 3.1, 4.75, 0.7, n, i * 2 + 1);
    caja(a - 0.06, b + 0.06, 3.02, 3.1, 0.58, 0.75, 'metal', LINEA);
    const m = Math.round((b - a) / 0.24);
    for (let k = 1; k < m; k++) {
      const x = a + (b - a) * k / m;
      pano('frente', x - 0.012, x + 0.012, 3.12, 4.73, 0.63, 'metal', 0xd5d7d8);
    }
  });
  banda('frente', 31.7, 34.5, 4.1, 4.75, 0.7, 1, 3);
  caja(31.65, 34.55, 4.03, 4.1, 0.6, 0.75, 'metal', LINEA);

  // Garage doors with lamp boxes above
  for (const [a, b] of [[7.6, 10.9], [42.6, 45.8]]) {
    caja(a - 0.08, b + 0.08, 0, 2.42, 0.63, 0.75, 'liso', 0x303236);
    caja(a, b, 0, 2.34, 0.59, 0.72, 'metal', NEGRO);
    const m = 14;
    for (let k = 1; k < m; k++) {
      const x = a + (b - a) * k / m;
      pano('frente', x - 0.015, x + 0.015, 0.05, 2.0, 0.58, 'metal', 0x34363b);
    }
    const c = (a + b) / 2;
    pano('frente', c - 0.2, c + 0.2, 2.1, 2.18, 0.58, 'liso', 0xc9cbcc);
    pano('frente', c - 0.15, c + 0.15, 1.05, 1.25, 0.58, 'liso', 0x8c8f93);
    caja(c - 0.2, c + 0.2, 2.58, 2.86, 0.45, 0.72, 'metal', 0x4b4e52);
  }
  // Small green address plate
  caja(3.0, 3.55, 4.98, 5.18, -0.03, 0.02, 'liso', 0x1f6b4a);

  // ---------- Ground floor, left side with entrance ----------
  const lat = [[1.2, 5.8], [6.4, 11.2], [17.2, 21.4], [22.0, 26.2]];
  lat.forEach(([a, b], i) => {
    banda('izq', a, b, 3.1, 4.75, 1.4, 1, i + 2);
    caja(1.28, 1.45, 3.02, 3.1, a - 0.06, b + 0.06, 'metal', LINEA);
  });
  ventana('izq', 12.4, 16.0, 1.2, 3.9, 1.4, {vidrio: 0x46525a, marco: 0x3a3d41, nx: 3});
  caja(0.5, 1.45, 3.95, 4.12, 12.0, 16.4, 'liso', BLANCO);
  for (let s = 0; s < 6; s++) {
    caja(0.1 + s * 0.18, 1.45, s * 0.2, (s + 1) * 0.2, 12.4, 16.0, 'concreto', 0xb5b3ad);
  }

  // Ground floor, right and back
  bandaSimple('fondo', 2.4, 14.4, 3.1, 4.7, 26.6, 4, 1);
  bandaSimple('fondo', 19, 31, 3.1, 4.7, 26.6, 4, 3);
  bandaSimple('fondo', 36, 47.5, 3.1, 4.7, 26.6, 4, 5);

  // Low side annex with a fenced terrace
  caja(48.7, 52.6, 0, 2.9, 4, 27.4, 'liso', BLANCO);
  caja(49.6, 52.2, 0, 2.2, 3.94, 4.05, 'metal', NEGRO);
  techo(48.8, 52.5, 4.1, 27.3, 2.92, 'concreto', CUBIERTA);
  baranda('frente', 48.9, 52.55, 2.9, 4.1, {alto: 1.3, color: 0xd6d8d9, cada: 0.25});
  baranda('der', 4.1, 27.3, 2.9, 52.5, {alto: 1.3, color: 0xd6d8d9, cada: 0.6});

  // ---------- Penthouse ----------
  function atico(x0, x1, z0, z1, alto) {
    caja(x0, x1, 14.38, alto - 0.45, z0, z1, 'liso', BLANCO2);
    caja(x0 - 0.18, x1 + 0.12, alto - 0.45, alto, z0 - 0.18, z1 + 0.12, 'liso', GRIS);
    caja(x0 - 0.22, x1 + 0.16, alto - 0.06, alto + 0.02, z0 - 0.22, z1 + 0.16, 'metal', LINEA);
    techo(x0, x1, z0, z1, alto + 0.03, 'concreto', CUBIERTA);
  }
  // front-left corner volume
  atico(0.9, 17.0, 0.1, 9.0, 16.55);
  banda('frente', 1.0, 16.9, 14.55, 16.08, 0.1, 5, 3);
  banda('izq', 0.2, 8.9, 14.55, 16.08, 0.9, 3, 1);
  bandaSimple('der', 0.3, 5.6, 14.55, 16.08, 17.0, 2, 4);
  // stepped volumes along the left street
  atico(1.2, 13, 12, 18.8, 16.4);
  banda('izq', 12.1, 18.7, 14.55, 15.92, 1.2, 2, 2);
  atico(1.2, 13, 20.2, 27.0, 16.4);
  banda('izq', 20.3, 26.9, 14.55, 15.92, 1.2, 2, 5);
  bandaSimple('fondo', 1.6, 12.6, 14.55, 15.92, 27.0, 4, 2);
  // terrace planters between them
  caja(0.5, 1.1, 14.38, 14.95, 9.3, 11.7, 'liso', 0x6f8250);
  baranda('izq', 18.9, 20.1, 14.4, 0.8, {alto: 0.9, color: 0xd6d8d9, cada: 0.3});
  // set-back volume behind the pergola and the right terrace
  atico(17.0, 47, 6.5, 13, 16.3);
  bandaSimple('frente', 17.6, 46.6, 14.5, 15.8, 6.5, 9, 1);
  // stair and lift core, skylights
  caja(22, 27.5, 14.38, 17.5, 13, 18, 'liso', BLANCO2);
  caja(21.9, 27.6, 17.45, 17.6, 12.9, 18.1, 'concreto', GRIS);
  ventana('fondo', 23.5, 26, 15.4, 16.6, 18, {vidrio: 0x6c7880, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++) {
    const x = 31 + i * 5.5;
    caja(x, x + 3, 14.38, 14.8, 17, 21, 'concreto', 0xb5b7b8);
    techo(x + 0.15, x + 2.85, 17.15, 20.85, 14.82, 'vidrio', 0x8b9ba3);
  }

  // ---------- White metal pergola over the terrace, x 17 to 35 ----------
  const P = 0xe2e4e5, z0 = -0.25, z1 = 6.35;
  caja(17.1, 35, 15.82, 15.94, z0 - 0.06, z0 + 0.06, 'metal', 0x6d7175);
  for (let i = 0; i <= 6; i++) {
    const x = 17.2 + i * 2.95;
    caja(x - 0.05, x + 0.05, 14.38, 15.84, z0 - 0.05, z0 + 0.05, 'metal', P);
    caja(x - 0.05, x + 0.05, 15.74, 15.84, z0, z1, 'metal', P);
    if (i < 6) {
      cuad([x, 15.8, z0 + 3.2], [x + 0.09, 15.8, z0 + 3.2],
           [x + 2.95, 15.8, z0], [x + 2.86, 15.8, z0], 'metal', P);
    }
  }
  for (let k = 1; k < 16; k++) {
    const z = z0 + k * 0.41;
    caja(17.1, 35, 15.84, 15.87, z - 0.02, z + 0.02, 'metal', P);
  }
  baranda('frente', 17.2, 34.9, 14.4, z0, {alto: 0.75, color: P, cada: 1.0});
  caja(34.9, 35.35, 14.38, 15.75, -0.3, 0.5, 'liso', BLANCO);

  // Light railing on the right roof terrace
  baranda('frente', 41, 49.5, 14.4, 0.1, {alto: 1.0, color: 0x8b8178, cada: 1.1});
  baranda('der', 0.1, 6.4, 14.4, 49.5, {alto: 1.0, color: 0x8b8178, cada: 1.1});
}
