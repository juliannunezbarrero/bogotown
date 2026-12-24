export const medidas = { ancho: 8.4, fondo: 21.4, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4df, LADO = 0xdddbd4, OCRE = 0xc6a562, PIEDRA = 0x8d8073;
  const ZOCALO = 0x6f655b, MARCO = 0x2b2724, VIDRIO = 0x59646a, PERSIANA = 0x9a9b96;
  const LOSA = 0x8f8b84, NEGRO = 0x1d1e20;
  const T = 11.3, P = 11.6;

  // ---- Main volumes ----
  caja(0, 7, 0, T, 0.45, 7.8, 'concreto', BLANCO);
  caja(7, 8, 0, T, 1.5, 6.6, 'concreto', BLANCO);
  caja(0, 5.6, 0, T, 7.8, 12.2, 'concreto', LADO);
  caja(0, 3.9, 0, 5.3, 12.2, 21.2, 'concreto', LADO);

  // Flush wall strip on the left of the facade
  caja(0, 1.1, 2.4, P, 0, 0.45, 'concreto', BLANCO);
  caja(1.0, 1.13, 3.7, P, -0.04, 0.45, 'liso', OCRE);
  caja(0, 0.07, 2.4, P, -0.03, 0.05, 'liso', OCRE);

  // ---- Projecting horizontal bands ----
  const bandas = [[0, 2.4, 3.75], [1.13, 5.25, 6.5], [1.13, 7.9, 9.1], [1.13, 10.4, 11.6]];
  for (const [x0, y0, y1] of bandas) {
    caja(x0, 7, y0, y1, -0.38, 0.46, 'concreto', BLANCO);
    caja(x0, 7.03, y1, y1 + 0.06, -0.42, 0.46, 'liso', OCRE);
    caja(x0, 7.02, y0 - 0.05, y0, -0.40, 0.46, 'liso', OCRE);
  }

  // ---- Ribbon windows on the three upper floors ----
  for (const [y0, y1] of [[3.83, 5.18], [6.58, 7.83], [9.18, 10.33]]) {
    ventana('frente', 1.15, 3.52, y0, y1, 0.45, {vidrio: VIDRIO, marco: MARCO, grosor: 0.09, nx: 2});
    ventana('frente', 3.52, 5.9, y0, y1, 0.45, {vidrio: VIDRIO, marco: MARCO, grosor: 0.09, nx: 2});
    caja(5.9, 5.98, y0 - 0.02, y1 + 0.02, 0.35, 0.46, 'liso', OCRE);
  }

  // ---- Ground floor, stone clad ----
  caja(0.05, 7.04, 0, 2.36, 0.36, 0.46, 'concreto', PIEDRA);
  caja(0.03, 7.06, 0, 0.35, 0.32, 0.46, 'concreto', ZOCALO);
  caja(7, 7.05, 0, 2.36, 0.45, 1.5, 'concreto', PIEDRA);
  caja(7, 8.05, 0, 2.36, 1.42, 1.51, 'concreto', PIEDRA);
  caja(7.99, 8.05, 0, 2.36, 1.5, 6.6, 'concreto', PIEDRA);
  for (const [a, b, n] of [[1.15, 4.0, 3], [4.25, 6.05, 2]]) {
    caja(a - 0.08, b + 0.08, 0.94, 2.34, 0.31, 0.37, 'liso', OCRE);
    ventana('frente', a, b, 1.02, 2.28, 0.31, {vidrio: PERSIANA, marco: MARCO, nx: n});
    // blinds seen through the panes
    for (let k = 1; k < 7; k++) {
      const y = 1.06 + k * 0.17;
      pano('frente', a + 0.08, b - 0.08, y, y + 0.035, 0.285, 'liso', 0xc3c1b8);
    }
  }
  // dark panel at the left end
  caja(0.2, 0.85, 1.5, 2.25, 0.32, 0.37, 'metal', MARCO);
  pano('frente', 0.27, 0.78, 1.57, 2.18, 0.31, 'liso', 0x45413c);

  // ---- Right wing: front and side ----
  caja(7.2, 7.85, 0.65, 2.22, 1.37, 1.43, 'liso', OCRE);
  ventana('frente', 7.28, 7.77, 0.73, 2.14, 1.37, {vidrio: VIDRIO, marco: MARCO});
  caja(7.94, 8.03, 2.36, P, 1.47, 1.56, 'liso', OCRE);

  for (const y of [3.95, 6.6, 9.2]) {
    // small windows framed by ochre fins
    caja(7.98, 8.14, y - 0.08, y + 1.33, 2.5, 2.6, 'liso', OCRE);
    caja(7.98, 8.14, y - 0.08, y + 1.33, 3.6, 3.7, 'liso', OCRE);
    caja(7.98, 8.12, y - 0.08, y, 2.6, 3.6, 'liso', OCRE);
    caja(7.98, 8.12, y + 1.25, y + 1.33, 2.6, 3.6, 'liso', OCRE);
    ventana('der', 2.6, 3.6, y, y + 1.25, 8.0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    // rear windows between projecting bands
    ventana('der', 4.75, 6.4, y, y + 1.25, 8.0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    caja(7.98, 8.3, y - 1.1, y - 0.12, 4.6, 6.45, 'concreto', BLANCO);
    caja(7.98, 8.32, y - 0.12, y - 0.06, 4.58, 6.46, 'liso', OCRE);
  }
  ventana('der', 2.6, 3.6, 0.95, 2.1, 8.05, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('der', 4.9, 6.2, 0.95, 2.1, 8.05, {vidrio: VIDRIO, marco: MARCO, nx: 2});

  // ---- Back and rear side windows ----
  for (const y of [1.0, 3.9, 6.6, 9.2]) {
    ventana('der', 8.9, 11.2, y, y + 1.2, 5.6, {vidrio: VIDRIO, marco: MARCO, nx: 3});
    if (y > 5.3) ventana('fondo', 1.0, 4.4, y, y + 1.2, 12.2, {vidrio: VIDRIO, marco: MARCO, nx: 4});
    ventana('fondo', 6.0, 6.8, y, y + 1.1, 7.8, {vidrio: VIDRIO, marco: MARCO});
  }
  for (const y of [1.0, 3.6]) {
    ventana('fondo', 0.6, 3.3, y, y + 1.2, 21.2, {vidrio: VIDRIO, marco: MARCO, nx: 3});
    ventana('der', 15.5, 17.3, y, y + 1.2, 3.9, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('der', 18.4, 20.2, y, y + 1.2, 3.9, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }

  // ---- Roofs and parapets ----
  techo(0.15, 6.9, 0.5, 7.7, T + 0.02, 'concreto', LOSA);
  techo(6.9, 7.85, 1.65, 6.45, T + 0.02, 'concreto', LOSA);
  techo(0.15, 5.45, 7.7, 12.05, T + 0.02, 'concreto', LOSA);
  techo(0.15, 3.75, 12.25, 21.05, 5.32, 'concreto', LOSA);
  const pretil = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', BLANCO);
    caja(x0, x1 + 0.02, y1, y1 + 0.06, z0, z1 + 0.02, 'liso', OCRE);
  };
  pretil(0, 0.15, 0.45, 12.2, T, P);
  pretil(0.15, 5.45, 12.05, 12.2, T, P);
  pretil(5.45, 5.6, 7.8, 12.2, T, P);
  pretil(5.6, 7.0, 7.65, 7.8, T, P);
  pretil(6.85, 7.0, 6.6, 7.65, T, P);
  pretil(6.85, 7.0, 0.46, 1.5, T, P);
  pretil(7.0, 8.0, 1.5, 1.65, T, P);
  pretil(7.85, 8.0, 1.65, 6.45, T, P);
  pretil(7.0, 8.0, 6.45, 6.6, T, P);
  caja(0, 1.13, P, P + 0.06, -0.04, 0.45, 'liso', OCRE);
  pretil(0, 0.15, 12.2, 21.2, 5.3, 5.6);
  pretil(3.75, 3.9, 12.2, 21.2, 5.3, 5.6);
  pretil(0.15, 3.75, 21.05, 21.2, 5.3, 5.6);

  // ---- Three black water tanks on their slab ----
  caja(0.3, 4.9, T, 11.8, 3.2, 4.8, 'concreto', 0xa39a8c);
  const N = 12;
  for (const cx of [1.1, 2.6, 4.1]) {
    const cz = 4.0, y0 = 11.8, y1 = 12.65, r0 = 0.52, r1 = 0.65;
    const pt = (k, r, y) => {
      const a = k * 2 * Math.PI / N;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let k = 0; k < N; k++) {
      cuad(pt(k, r0, y0), pt(k + 1, r0, y0), pt(k + 1, r1, y1), pt(k, r1, y1), 'liso', NEGRO);
      cuad(pt(k, r1, y1), pt(k + 1, r1, y1), pt(k + 1, 0.2, y1 + 0.13), pt(k, 0.2, y1 + 0.13), 'liso', 0x292b2d);
    }
    caja(cx - 0.18, cx + 0.18, y1, y1 + 0.17, cz - 0.18, cz + 0.18, 'liso', NEGRO);
  }

  // Antenna at the rear of the right wing
  caja(7.4, 7.45, T, 12.95, 5.6, 5.65, 'metal', 0x55575a);
  caja(7.1, 7.75, 12.65, 12.69, 5.6, 5.65, 'metal', 0x55575a);
  caja(7.4, 7.45, 12.4, 12.44, 5.3, 5.95, 'metal', 0x55575a);
}
