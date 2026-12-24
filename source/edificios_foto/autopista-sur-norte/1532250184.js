export const medidas = { ancho: 17.0, fondo: 28.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x263a8c, AZULO = 0x1d2c70, BLANCO = 0xd9dadb, ROJO = 0xa3242c, ROJOV = 0xd02a35;
  const GRIS = 0x9a9c9e, OSCURO = 0x17191d, NEGRO = 0x22252b, ALU = 0xd5d8da, VERDE = 0x8fa83a;
  const W = 0.15;   // plane of the white facade (the frontage is slightly oblique)
  const B = 8.0;    // boundary between blue and white halves
  const R = 16.9;
  const r = (a0, a1, y0, y1, p, c) => pano('frente', a0, a1, y0, y1, p, 'liso', c);
  const q = (a, b, c, d, p, col) => cuad([a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], [d[0], d[1], p], 'liso', col);
  const disco = (cx, cy, rad, p, col) => {
    const n = 12;
    const pt = k => [cx + rad * Math.cos(k * 2 * Math.PI / n), cy + rad * Math.sin(k * 2 * Math.PI / n)];
    for (let k = 0; k < n; k += 2) q([cx, cy], pt(k), pt(k + 1), pt(k + 2), p, col);
  };
  // small bull emblem used beside every "LaRes" sign
  const toro = (x, y, w, h, p, col) => {
    q([x, y + h], [x + w * 0.3, y + h * 0.72], [x + w * 0.42, y + h * 0.5], [x, y + h * 0.7], p, col);
    r(x + w * 0.28, x + w, y + h * 0.55, y + h * 0.95, p, col);
    r(x + w * 0.42, x + w * 0.6, y, y + h * 0.55, p, col);
    r(x + w * 0.76, x + w * 0.95, y + h * 0.05, y + h * 0.42, p, col);
  };
  const corona = (x, y, w, h, p, col) => {
    r(x + w * 0.12, x + w * 0.88, y, y + h * 0.25, p, col);
    for (let i = 0; i < 5; i++) {
      const c = x + w * (0.14 + i * 0.18);
      q([c - w * 0.08, y + h * 0.3], [c + w * 0.08, y + h * 0.3], [c + w * 0.05, y + h * 0.9], [c - w * 0.05, y + h * 0.9], p, col);
    }
  };
  const ave = (x, y, w, h, p, col) => {
    q([x, y + h * 0.62], [x + w * 0.45, y], [x + w * 0.62, y + h * 0.3], [x + w * 0.3, y + h * 0.6], p, col);
    q([x + w * 0.45, y], [x + w * 0.95, y + h * 0.5], [x + w, y + h], [x + w * 0.42, y + h * 0.5], p, col);
  };

  // ---------- MASSING ----------
  caja(0, B, 0, 6.4, 1.2, 28.0, 'concreto', 0xb9b8b4);
  caja(B, 14.8, 0, 6.4, 1.2, 28.0, 'concreto', 0xc6c6c3);
  caja(14.8, R, 0, 6.4, 1.2, 25.3, 'concreto', 0xc6c6c3);
  // front bay, upper storey
  caja(0, B, 2.75, 6.95, 0, 1.2, 'liso', AZUL);
  caja(B, R, 2.75, 7.03, W, 1.2, 'liso', BLANCO);
  cuad([0, 2.74, 0.01], [B, 2.74, 0.01], [B, 2.74, 1.2], [0, 2.74, 1.2], 'liso', AZULO);
  cuad([B, 2.74, W], [R, 2.74, W], [R, 2.74, 1.2], [B, 2.74, 1.2], 'liso', 0xbfc0c0);
  // ground floor solid pieces
  caja(0, 0.22, 0, 2.75, 0, 1.2, 'liso', AZUL);
  caja(0.22, 4.1, 0, 2.75, 0.18, 1.2, 'liso', GRIS);
  caja(4.1, 6.45, 0, 2.75, 0, 1.2, 'liso', AZUL);
  caja(7.38, 7.85, 0, 2.75, 0, 1.2, 'liso', AZUL);
  caja(7.85, 8.12, 0, 2.75, 0.06, 1.2, 'liso', ROJO);
  caja(11.68, 12.06, 0, 2.75, W, 1.2, 'liso', BLANCO);
  caja(15.64, 15.82, 0, 2.75, 0.06, 1.2, 'liso', ROJO);
  caja(15.82, R, 0, 2.75, W, 1.2, 'liso', BLANCO);
  // floors of the recesses
  caja(6.45, 7.38, 0, 0.06, 0.05, 1.2, 'concreto', 0x77777a);
  caja(8.12, 11.68, 0, 0.08, W, 1.2, 'concreto', 0xa9a9a7);
  caja(12.06, 15.64, 0, 0.08, W, 1.2, 'concreto', 0xa9a9a7);

  // ---------- ROOF ----------
  techo(0.18, B, 1.2, 27.85, 6.42, 'metal', 0x8d9091);
  techo(B, 14.65, 1.2, 27.85, 6.42, 'metal', 0x9b9d9c);
  techo(14.65, 16.75, 1.2, 25.15, 6.42, 'metal', 0x9b9d9c);
  caja(0, 0.18, 6.4, 6.8, 1.2, 28.0, 'concreto', 0xaaa9a5);
  caja(B - 0.09, B + 0.09, 6.4, 6.8, 1.2, 28.0, 'concreto', 0xaaa9a5);
  caja(R - 0.16, R, 6.4, 6.8, 1.2, 25.3, 'concreto', 0xbdbdb9);
  caja(0.18, 14.8, 6.4, 6.8, 27.84, 28.0, 'concreto', 0xaaa9a5);
  caja(14.64, 14.8, 6.4, 6.8, 25.3, 27.84, 'concreto', 0xaaa9a5);
  caja(14.8, 16.74, 6.4, 6.8, 25.14, 25.3, 'concreto', 0xaaa9a5);
  for (let z = 2.4; z < 27; z += 1.2) {
    caja(0.18, 7.91, 6.41, 6.46, z, z + 0.06, 'metal', 0x7d8082);
    caja(8.09, z < 25 ? 16.74 : 14.64, 6.41, 6.46, z, z + 0.06, 'metal', 0x858887);
  }
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 7;
    caja(3, 4.6, 6.4, 6.62, z, z + 2.2, 'vidrio', 0x9fb4bc);
    caja(11, 12.6, 6.4, 6.62, z, z + 2.2, 'vidrio', 0x9fb4bc);
  }
  // parapet copings
  caja(0, B, 6.95, 6.99, 0, 1.2, 'liso', AZULO);
  caja(B, R, 7.03, 7.07, W - 0.03, 1.2, 'liso', 0xb4b5b5);
  // satellite dish
  caja(15.32, 15.37, 7.05, 7.5, 0.5, 0.55, 'metal', 0x55585c);
  {
    const n = 12, cx = 15.2, cy = 7.58;
    const pt = k => {
      const a = k * 2 * Math.PI / n, u = Math.cos(a) * 0.36, v = Math.sin(a) * 0.24;
      return [cx + u, cy + v - u * 0.15, 0.5 + v * 0.7];
    };
    for (let k = 0; k < n; k += 2) cuad([cx + 0.08, cy - 0.08, 0.52], pt(k), pt(k + 1), pt(k + 2), 'metal', 0x73777b);
  }

  // ---------- BLUE HALF, UPPER STOREY ----------
  caja(0.2, 2.3, 5.72, 6.68, -0.08, 0.02, 'liso', 0xcfd2d3);
  corona(0.85, 6.22, 0.8, 0.4, -0.095, ROJOV);
  aviso('frente', 0.35, 2.15, 5.82, 6.18, -0.095, 'ROYAL CANIN', { fondo: 0xcfd2d3, tinta: 0xc8202c });
  aviso('frente', 2.4, 4.5, 6.05, 6.72, -0.03, 'LaRes', { fondo: AZUL, tinta: 0xf4f5f7 });
  toro(4.55, 6.02, 1.0, 0.66, -0.04, ROJOV);
  aviso('frente', 2.45, 4.5, 5.84, 6.02, -0.03, 'ELLOS MERECEN LO MEJOR', { fondo: AZUL, tinta: 0xd8dcea });
  ave(6.65, 6.28, 0.8, 0.5, -0.04, ROJOV);
  aviso('frente', 5.95, 7.5, 5.92, 6.3, -0.03, 'Petplus', { fondo: AZUL, tinta: 0xf4f5f7 });
  aviso('frente', 6.35, 7.1, 5.76, 5.9, -0.03, 'CLINICA', { fondo: AZUL, tinta: 0xd8dcea });

  const FILM = 0x9caab0;
  ventana('frente', 0.45, 3.85, 3.68, 5.35, 0, { vidrio: FILM, marco: 0xaeb6bc });
  ave(2.0, 4.93, 0.55, 0.3, -0.05, 0xc23a42);
  aviso('frente', 1.45, 2.85, 4.5, 4.88, -0.045, 'Petplus', { fondo: FILM, tinta: 0x2d3d78 });
  aviso('frente', 0.85, 3.45, 4.12, 4.28, -0.045, 'BIENVENIDOS A LA RED DE CLINICAS', { fondo: FILM, tinta: 0x35447a });
  aviso('frente', 0.85, 3.45, 3.92, 4.08, -0.045, 'VETERINARIAS MAS GRANDE DEL PAIS', { fondo: FILM, tinta: 0x35447a });
  ventana('frente', 4.12, 5.2, 3.68, 5.35, 0, { vidrio: FILM, marco: 0xaeb6bc, nx: 2 });
  ventana('frente', 5.65, 7.55, 3.68, 5.4, 0, { vidrio: FILM, marco: 0xaeb6bc });
  aviso('frente', 5.95, 7.25, 5.02, 5.26, -0.045, 'SERVICIOS', { fondo: FILM, tinta: 0x35447a });
  for (let i = 0; i < 7; i++) {
    const y = 4.82 - i * 0.155;
    r(6.05, 6.13, y, y + 0.07, -0.045, 0x4a5a8a);
    r(6.22, 6.95 + (i % 3) * 0.1, y + 0.01, y + 0.055, -0.045, 0x64719a);
  }
  // cameras
  caja(7.72, 7.84, 4.55, 4.65, -0.2, 0, 'liso', 0xe6e6e6);
  caja(0.1, 0.2, 3.2, 3.3, -0.16, 0, 'liso', 0xe6e6e6);
  caja(0, 7.85, 3.4, 3.45, -0.03, 0, 'liso', AZULO);

  // ---------- BLUE HALF, GROUND FLOOR ----------
  caja(0.15, 4.15, 2.72, 3.12, -0.28, 0.1, 'liso', 0xc6cbd0);
  for (let i = 0; i < 3; i++) {
    const x = 0.35 + i * 1.28;
    aviso('frente', x, x + 0.72, 2.78, 3.06, -0.295, 'LaRes', { fondo: 0xc6cbd0, tinta: 0x2a3b88 });
    toro(x + 0.76, 2.82, 0.32, 0.22, -0.3, i === 1 ? 0x2a3b88 : ROJOV);
  }
  for (let y = 0.12; y < 2.7; y += 0.15) caja(0.24, 4.08, y, y + 0.045, 0.14, 0.19, 'metal', 0xb0b2b4);
  caja(0.22, 4.1, 0, 0.1, 0.1, 0.19, 'metal', 0x6d7073);
  // Royal Canin poster with the dog
  caja(4.24, 5.22, 0.1, 2.68, -0.03, 0.01, 'liso', 0xdfe2e4);
  corona(4.48, 2.25, 0.5, 0.28, -0.045, ROJOV);
  aviso('frente', 4.32, 5.14, 1.98, 2.18, -0.045, 'LA SALUD ES', { fondo: 0xdfe2e4, tinta: 0xc23a42 });
  aviso('frente', 4.32, 5.14, 1.8, 1.96, -0.045, 'NUESTRA OBSESION', { fondo: 0xdfe2e4, tinta: 0xc23a42 });
  q([4.6, 0.12], [5.2, 0.12], [5.2, 0.9], [4.72, 1.0], -0.045, 0x2b2c30);
  q([4.5, 0.8], [4.95, 0.62], [5.15, 1.1], [4.72, 1.18], -0.05, 0x3a3a3d);
  q([4.68, 1.1], [4.82, 1.15], [4.76, 1.5], [4.7, 1.5], -0.05, 0x2b2c30);
  q([4.95, 1.1], [5.14, 1.05], [5.14, 1.48], [5.08, 1.48], -0.05, 0x2b2c30);
  q([4.48, 0.76], [4.75, 0.68], [4.82, 0.95], [4.62, 0.95], -0.056, 0xe9e7e2);
  q([4.72, 0.14], [4.98, 0.14], [4.98, 0.6], [4.8, 0.62], -0.056, 0xe9e7e2);
  // blue barred door
  r(5.28, 6.4, 0.05, 2.68, -0.012, 0x141c40);
  for (let i = 0; i < 9; i++) {
    const x = 5.28 + i * 0.134;
    caja(x, x + 0.045, 0.05, 2.68, -0.06, 0, 'metal', 0x3a55b0);
  }
  for (let i = 0; i < 6; i++) caja(5.28, 6.4, 0.05 + i * 0.515, 0.11 + i * 0.515, -0.065, 0, 'metal', 0x3a55b0);
  q([5.4, 1.62], [5.52, 1.6], [5.72, 2.05], [5.62, 2.08], -0.07, 0xb7ab3c);
  q([5.65, 1.6], [6.3, 1.72], [6.32, 1.82], [5.65, 1.72], -0.07, 0xb7ab3c);
  q([5.85, 1.72], [5.95, 1.7], [6.15, 2.05], [6.05, 2.07], -0.07, 0xb7ab3c);
  // open entrance with staircase
  r(6.45, 7.38, 0.05, 2.74, 1.18, OSCURO);
  for (let i = 0; i < 5; i++) caja(6.5, 7.33, 0.05, 0.22 + i * 0.17, 0.42 + i * 0.15, 1.19, 'concreto', 0x3d4148);
  caja(6.45, 6.51, 0.05, 2.74, -0.02, 0.1, 'metal', 0xb6babd);
  caja(7.32, 7.38, 0.05, 2.74, -0.02, 0.1, 'metal', 0xb6babd);
  caja(6.45, 7.38, 2.5, 2.57, -0.02, 0.1, 'metal', 0xb6babd);
  aviso('frente', 5.6, 6.5, 2.92, 3.14, -0.015, '106 B-66', { fondo: AZUL, tinta: 0xc9ccd4 });

  // ---------- WHITE HALF, UPPER STOREY ----------
  caja(11.2, 16.4, 5.78, 6.8, W - 0.06, W + 0.01, 'liso', 0x34437f);
  aviso('frente', 12.9, 14.05, 6.42, 6.76, W - 0.075, 'LaRes', { fondo: 0x34437f, tinta: 0xd4d7dd });
  toro(14.1, 6.46, 0.5, 0.28, W - 0.08, VERDE);
  aviso('frente', 11.28, 16.32, 5.86, 6.38, W - 0.075, 'Sr. Ganadero, Todo para su Finca', { fondo: 0x34437f, tinta: 0xeef0f3 });

  const vitrina = (a0, a1, b0, b1, t1, t2) => {
    ventana('frente', a0, a1, 3.68, 5.36, W, { vidrio: 0x39434c, marco: 0x8d9296, grosor: 0.06 });
    caja(a0 - 0.06, a1 + 0.06, 3.58, 3.67, W - 0.1, W, 'concreto', 0xb9bab9);
    caja(a0 - 0.03, a1 + 0.03, 5.38, 5.45, W - 0.09, W, 'concreto', 0xb9bab9);
    r(a0 + 0.06, b0 - 0.03, 3.75, 5.29, W - 0.035, 0x20263a);
    r(b1 + 0.03, a1 - 0.06, 3.75, 5.29, W - 0.035, 0x20263a);
    // vertical lettering, one letter per small sign
    const vert = (x0, x1, t) => {
      const h = 1.4 / t.length;
      for (let i = 0; i < t.length; i++) {
        const y = 5.22 - (i + 1) * h;
        aviso('frente', x0, x1, y, y + h, W - 0.05, t[i], { fondo: 0x20263a, tinta: 0xe8eaee });
      }
    };
    vert(a0 + 0.14, b0 - 0.11, t1);
    vert(b1 + 0.11, a1 - 0.14, t2);
  };
  const P = W - 0.035;
  vitrina(8.2, 11.95, 8.75, 11.38, 'GANADERIA', 'ACCESORIOS');
  // cow picture
  r(8.75, 11.38, 4.5, 5.29, P, 0x6fa3c9);
  r(8.75, 11.38, 3.75, 4.5, P, 0x5d8a35);
  r(8.75, 11.38, 4.42, 4.62, P - 0.01, 0x2f5530);
  q([9.85, 4.35], [10.95, 4.3], [10.9, 4.95], [9.95, 4.8], P - 0.02, 0x1d1c1e);
  q([10.6, 4.65], [11.0, 4.6], [11.08, 5.2], [10.72, 5.2], P - 0.025, 0x1d1c1e);
  r(10.55, 11.2, 5.03, 5.12, P - 0.025, 0x1d1c1e);
  q([10.82, 4.68], [10.96, 4.68], [10.93, 5.15], [10.85, 5.15], P - 0.032, 0xe9e5df);
  q([10.1, 4.42], [10.38, 4.38], [10.42, 4.72], [10.2, 4.75], P - 0.032, 0xe9e5df);
  q([10.55, 4.36], [10.75, 4.36], [10.7, 4.62], [10.6, 4.66], P - 0.032, 0xe9e5df);
  [9.92, 10.12, 10.6, 10.8].forEach((x, i) => r(x, x + 0.1, 3.95, 4.38, P - 0.02, i % 2 ? 0xe2ded7 : 0x232224));
  aviso('frente', 8.85, 9.6, 4.98, 5.24, P - 0.02, 'LaRes', { fondo: 0x6fa3c9, tinta: 0xb3222e });
  toro(9.64, 5.0, 0.32, 0.2, P - 0.02, 0x27367a);
  q([8.75, 4.02], [10.0, 3.86], [10.0, 4.06], [8.75, 4.22], P - 0.036, 0xd9b437);
  aviso('frente', 8.8, 9.9, 3.9, 4.07, P - 0.042, 'Orgullosamente', { fondo: 0x7a2030, tinta: 0xf3e6b0 });
  aviso('frente', 9.7, 10.85, 3.77, 3.94, P - 0.046, 'Colombianos', { fondo: 0x7a2030, tinta: 0xf3e6b0 });
  disco(11.1, 4.05, 0.25, P - 0.04, 0xb9303a);
  r(11.07, 11.13, 3.84, 4.26, P - 0.048, 0xf0d9d6);
  r(10.89, 11.31, 4.02, 4.08, P - 0.048, 0xf0d9d6);

  vitrina(12.38, 15.9, 12.98, 15.32, 'MEDICAMENTOS', 'ALIMENTOS');
  // horses picture
  r(12.98, 15.32, 4.55, 5.29, P, 0x7fa58a);
  r(12.98, 15.32, 3.75, 4.55, P, 0x64953a);
  r(12.98, 15.32, 4.72, 5.02, P - 0.008, 0x44703a);
  q([13.5, 3.95], [14.3, 3.95], [14.2, 4.75], [13.55, 4.8], P - 0.02, 0x6a3b20);
  q([13.42, 4.35], [13.68, 4.35], [13.85, 5.12], [13.5, 5.12], P - 0.026, 0x7d4a29);
  q([13.52, 4.4], [13.6, 4.4], [13.68, 5.05], [13.6, 5.05], P - 0.032, 0xe6ddd2);
  q([14.3, 4.0], [14.95, 4.0], [14.9, 4.6], [14.35, 4.65], P - 0.02, 0x53301d);
  q([14.65, 4.3], [14.85, 4.3], [14.98, 4.92], [14.7, 4.92], P - 0.026, 0x603820);
  for (let i = 0; i < 3; i++) r(12.98, 15.32, 3.86 + i * 0.17, 3.91 + i * 0.17, P - 0.034, 0xb79a63);
  aviso('frente', 13.95, 14.75, 5.02, 5.26, P - 0.02, 'LaRes', { fondo: 0x7fa58a, tinta: 0xb3222e });
  toro(14.8, 5.04, 0.32, 0.2, P - 0.02, 0x27367a);
  disco(13.25, 4.02, 0.24, P - 0.042, 0xb9303a);
  r(13.22, 13.28, 3.82, 4.22, P - 0.05, 0xf0d9d6);
  r(13.05, 13.45, 3.99, 4.05, P - 0.05, 0xf0d9d6);

  // floodlights and conduits
  [10.65, 15.6].forEach(x => {
    caja(x, x + 0.3, 3.38, 3.56, -0.12, W, 'metal', 0x2b2d30);
    r(x + 0.03, x + 0.27, 3.41, 3.53, -0.13, 0x8b9094);
  });
  caja(16.08, 16.11, 3.1, 5.75, W - 0.03, W, 'metal', 0x8b8d8f);
  caja(16.11, 16.7, 5.38, 5.42, W - 0.04, W, 'metal', 0x2e3033);
  caja(16.25, 16.75, 4.35, 4.39, W - 0.05, W, 'metal', 0x4a4c50);
  caja(8.08, 8.12, 3.15, 6.9, W - 0.04, W, 'metal', 0xb5b7b8);

  // ---------- D1 SHOPFRONT ----------
  caja(7.85, 15.82, 2.7, 3.14, -0.12, W + 0.02, 'liso', ROJO);
  caja(7.85, 15.82, 3.14, 3.18, -0.16, W + 0.02, 'metal', 0x7c1c23);
  // D1 projecting sign
  caja(11.2, 12.28, 2.32, 3.42, -0.38, -0.1, 'liso', 0xe4e4e4);
  r(11.25, 12.23, 2.37, 3.37, -0.39, 0xcf2430);
  q([11.4, 2.55], [11.6, 2.52], [11.64, 3.2], [11.44, 3.23], -0.4, 0xffffff);
  q([11.44, 3.23], [11.75, 3.18], [11.98, 2.95], [11.6, 3.04], -0.4, 0xffffff);
  q([11.98, 2.95], [11.78, 2.98], [11.76, 2.78], [11.96, 2.74], -0.4, 0xffffff);
  q([11.96, 2.74], [11.72, 2.54], [11.4, 2.55], [11.62, 2.7], -0.4, 0xffffff);
  disco(12.0, 3.16, 0.17, -0.41, 0xf0b423);
  r(11.97, 12.03, 3.05, 3.27, -0.42, 0xcf2430);

  // left opening: open part with shelving
  r(8.12, 9.4, 0.08, 2.74, 1.18, 0x53585b);
  caja(8.6, 9.35, 0.08, 1.95, 0.85, 1.17, 'metal', 0xc3cbc9);
  for (let j = 0; j < 4; j++) {
    const y = 0.18 + j * 0.45;
    r(8.64, 9.31, y, y + 0.36, 0.84, 0x353a3c);
    for (let i = 0; i < 5; i++)
      r(8.67 + i * 0.128, 8.77 + i * 0.128, y, y + 0.2 + ((i + j) % 3) * 0.04, 0.825, [0xb63a40, 0xd8d3c4, 0x4d8a62, 0xc9a24a][(i * 3 + j) % 4]);
  }
  caja(8.12, 8.2, 0.08, 2.74, 0.2, 0.32, 'metal', ALU);
  // glazed doors
  caja(9.38, 9.46, 0.08, 2.74, 0.28, 1.2, 'metal', ALU);
  ventana('frente', 9.46, 11.66, 0.08, 2.36, 0.34, { vidrio: 0x7f8d93, marco: ALU, nx: 2 });
  ventana('frente', 9.46, 11.66, 2.36, 2.74, 0.34, { vidrio: 0x9aa5a8, marco: ALU, nx: 2 });
  pano('fondo', 9.46, 11.66, 0.08, 2.74, 0.36, 'liso', 0x40464a);
  disco(9.72, 1.6, 0.21, 0.29, 0x86b63c);
  // promotional posters
  caja(9.95, 10.72, 1.18, 2.36, 0.24, 0.35, 'liso', 0xe4e4e2);
  aviso('frente', 10.0, 10.67, 2.12, 2.32, 0.225, 'TE AYUDAMOS', { fondo: 0xe4e4e2, tinta: 0x333333 });
  rejilla(10.02, 10.66, 1.36, 2.1, 3, 2, (a0, a1, y0, y1, i, j) => {
    r(a0, a1, y0, y1, 0.225, [0x3f7fb5, 0xd9783a, 0x4a9a5f][(i + j) % 3]);
  }, { margenX: 0.03, margenY: 0.03 });
  r(9.98, 10.69, 1.21, 1.32, 0.225, ROJOV);
  caja(10.88, 11.55, 1.2, 2.34, 0.24, 0.35, 'liso', 0xe4e4e2);
  r(10.92, 11.51, 1.72, 2.3, 0.225, 0xc62f35);
  aviso('frente', 10.95, 11.48, 1.98, 2.2, 0.215, 'AHORRA', { fondo: 0xc62f35, tinta: 0xffffff });
  for (let i = 0; i < 3; i++) r(10.96 + i * 0.19, 11.1 + i * 0.19, 1.3, 1.6, 0.225, [0x47505a, 0xb0563e, 0x7b8a5a][i]);
  aviso('frente', 10.35, 10.78, 0.8, 1.05, 0.27, 'D1', { fondo: 0xe8c43c, tinta: 0xc62f35 });

  // right opening: glazing
  ventana('frente', 12.08, 13.92, 0.08, 2.74, 0.3, { vidrio: 0x84949b, marco: ALU, nx: 3 });
  pano('fondo', 12.08, 13.92, 0.08, 2.74, 0.32, 'liso', 0x40464a);
  caja(13.92, 14.02, 0.08, 2.74, 0.25, 1.2, 'metal', ALU);
  // air conditioning cage
  ventana('frente', 14.02, 15.62, 1.9, 2.74, 0.8, { vidrio: 0x8b989d, marco: ALU, nx: 3 });
  r(14.02, 15.62, 0.08, 2.74, 1.17, 0x4c5154);
  caja(14.02, 15.62, 1.84, 1.92, 0.75, 1.2, 'metal', ALU);
  caja(14.06, 14.76, 0.08, 1.82, 0.5, 1.15, 'metal', 0xcfd2d1);
  caja(14.8, 15.6, 0.08, 1.8, 0.45, 1.15, 'metal', 0xdadcdb);
  [0.55, 1.32].forEach(y => {
    disco(14.41, y, 0.29, 0.485, NEGRO);
    disco(14.41, y, 0.2, 0.475, 0x4a4e52);
    disco(14.41, y, 0.07, 0.465, 0x15171a);
  });
  r(15.12, 15.28, 0.9, 1.25, 0.435, 0x3d86ba);
  for (let i = 0; i <= 12; i++) {
    const x = 14.03 + i * 0.13;
    caja(x, x + 0.022, 0.08, 1.95, 0.2, 0.225, 'metal', 0xb9bdbf);
  }
  caja(14.02, 15.64, 1.92, 1.97, 0.19, 0.235, 'metal', ALU);
  caja(14.02, 15.64, 0.08, 0.13, 0.19, 0.235, 'metal', ALU);
  [14.12, 14.68].forEach(x => {
    r(x, x + 0.34, 2.02, 2.36, 0.725, 0xe8e8e6);
    r(x + 0.08, x + 0.26, 2.1, 2.26, 0.715, 0x6b6e72);
  });

  // utility meter cabinet and number plate
  caja(16.0, 16.66, 0.85, 2.18, W - 0.08, W, 'metal', 0x989b9d);
  rejilla(16.05, 16.61, 0.95, 2.1, 2, 3, (a0, a1, y0, y1) => {
    r(a0, a1, y0, y1, W - 0.09, 0x868a8d);
    r(a0 + 0.06, a1 - 0.06, y0 + 0.1, y1 - 0.08, W - 0.1, 0x34383c);
  }, { margenX: 0.03, margenY: 0.04 });
  disco(16.08, 2.72, 0.12, W - 0.015, 0x3a2c28);
  r(16.0, 16.16, 2.69, 2.75, W - 0.025, 0xd8c9a0);
  // worn plinth
  caja(15.82, R, 0, 0.18, W - 0.02, W, 'concreto', 0x9c9d9c);

  // ---------- SIDES ----------
  // blank party walls with slab lines, set flush with the lot edge
  pano('izq', 1.2, 27.9, 3.05, 3.2, -0.0 + 0.0, 'concreto', 0xa09f9b);
  pano('der', 1.2, 25.2, 3.05, 3.2, R + 0.01, 'concreto', 0xb0b0ad);

  // ---------- BACK ----------
  rejilla(0.4, 14.4, 3.7, 5.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.0, { vidrio: 0x6f7f87, marco: 0xb9bdbf, nx: 2 });
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, 27.98, 28.08, 'concreto', 0xa5a4a0);
  }, { margenX: 0.55, margenY: 0.05 });
  pano('fondo', 0, 14.8, 3.05, 3.2, 28.015, 'concreto', 0xa09f9b);
  ventana('fondo', 1.2, 3.0, 1.1, 2.3, 28.0, { vidrio: 0x6f7f87, marco: 0xb9bdbf, nx: 2 });
  ventana('fondo', 11.6, 13.4, 1.1, 2.3, 28.0, { vidrio: 0x6f7f87, marco: 0xb9bdbf, nx: 2 });
  caja(6.6, 7.6, 0, 2.2, 27.98, 28.05, 'metal', 0x6b7074);
  ventana('fondo', 15.3, 16.4, 3.9, 5.1, 25.3, { vidrio: 0x6f7f87, marco: 0xb9bdbf });
}
