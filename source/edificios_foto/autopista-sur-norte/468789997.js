export const medidas = { ancho: 25.7, fondo: 34.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2dd, GRIS = 0xa9acad, PLATA = 0xc3c6c8, OSCURO = 0x2b2e30;
  const VERDE = 0x1d4a38, AMARILLO = 0xe0ad3c, AZUL = 0x2350a8, TINTA = 0x27366b;
  const VIDRIO = 0x4a5a60, SOFITO = 0xb9b6b0;

  // ---------- LEFT ARM: restaurant + shop ----------
  caja(0.14, 7.0, 0, 4.3, 5.6, 16, 'liso', BLANCO);
  caja(7.0, 8.3, 0, 4.3, 5.6, 16, 'liso', GRIS);
  // parapet of the restaurant
  caja(0.14, 5.1, 4.3, 4.75, 5.6, 5.85, 'liso', BLANCO);
  caja(0.14, 0.39, 4.3, 4.75, 5.85, 16, 'liso', BLANCO);
  caja(0.12, 5.1, 4.75, 4.83, 5.57, 5.88, 'metal', 0x8f9395);
  caja(0.12, 0.42, 4.75, 4.83, 5.88, 16, 'metal', 0x8f9395);
  techo(0.39, 5.1, 5.85, 16, 4.32, 'concreto', 0x8d8c88);
  // white side wall that closes the terrace on the left
  caja(0.14, 0.32, 0, 3.0, 2.75, 5.6, 'liso', BLANCO);
  cuad([0.2, 3.0, 2.75], [0.2, 3.0, 5.6], [0.2, 4.75, 5.6], [0.2, 3.3, 2.75], 'liso', BLANCO);
  pano('izq', 2.75, 16, 0, 0.4, 0.125, 'liso', 0x9a4a35);

  // restaurant front below the awning
  rejilla(0.5, 6.8, 0.7, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.6, {vidrio: 0x3b474c, marco: 0x24282b, nx: 2});
  }, {margenX: 0.08, margenY: 0});

  // blue awning
  cuad([0.2, 2.65, 2.5], [7.0, 2.65, 2.5], [7.0, 3.65, 5.58], [0.2, 3.65, 5.58], 'liso', AZUL);
  cuad([0.2, 2.35, 2.5], [7.0, 2.35, 2.5], [7.0, 2.65, 2.5], [0.2, 2.65, 2.5], 'liso', 0x1b4190);
  cuad([0.2, 2.35, 2.5], [0.2, 2.65, 2.5], [0.2, 3.65, 5.58], [0.2, 3.0, 5.58], 'liso', 0x1b4190);
  cuad([7.0, 2.35, 2.5], [7.0, 2.65, 2.5], [7.0, 3.65, 5.58], [7.0, 3.0, 5.58], 'liso', 0x1b4190);
  caja(0.2, 7.0, 3.65, 3.78, 5.42, 5.6, 'liso', 0x1c3b7c);
  // terrace: plinth, rust planters, posts
  caja(0.32, 7.0, 0, 0.35, 2.5, 5.6, 'concreto', 0x77756f);
  caja(0.4, 6.95, 0.35, 1.05, 2.58, 3.0, 'liso', 0x5a3a30);
  caja(6.6, 6.95, 0.35, 1.05, 3.0, 5.0, 'liso', 0x5a3a30);
  for (let i = 0; i < 6; i++) {
    const x = 0.4 + i * 1.29;
    caja(x, x + 0.07, 0.35, 2.68, 2.52, 2.59, 'metal', 0x25282b);
  }
  baranda('frente', 0.45, 6.9, 1.05, 2.62, {alto: 0.7, color: 0x25282b, cada: 0.4});

  // shop: grey corner and front glazing
  caja(7.0, 7.4, 0, 4.3, 5.45, 5.6, 'metal', GRIS);
  caja(7.4, 8.4, 3.0, 4.3, 5.45, 5.6, 'metal', GRIS);
  ventana('frente', 7.43, 8.27, 0.15, 2.95, 5.6, {vidrio: VIDRIO, marco: PLATA, ny: 2});

  // shop: long glazed side facing the forecourt
  const n = 6, zz0 = 5.8, zz1 = 13.6, dz = (zz1 - zz0) / n;
  for (let i = 0; i < n; i++) {
    ventana('der', zz0 + i * dz + 0.03, zz0 + (i + 1) * dz - 0.03, 0.2, 2.85, 8.3,
      {vidrio: VIDRIO, marco: PLATA, nx: i === 3 ? 2 : 1});
  }
  caja(8.3, 8.42, 0, 0.18, 5.6, 15, 'concreto', 0x8a8983);
  caja(8.3, 8.45, 0.18, 2.85, 13.7, 15, 'liso', 0xdedfdd);
  pano('der', 13.95, 14.7, 1.0, 1.9, 8.46, 'vidrio', 0x31434d);
  caja(8.3, 8.6, 2.9, 3.55, 5.6, 15, 'liso', 0x2c3138);
  aviso('der', 6.2, 9.4, 2.95, 3.5, 8.62, 'Spacio 1', {fondo: 0x1e4c8f, tinta: 0xf0c040});
  // grey ribbed cladding above the sign
  for (let i = 0; i < 5; i++) {
    caja(8.3, 8.36, 3.6 + i * 0.14, 3.68 + i * 0.14, 5.6, 15, 'metal', 0x8f9496);
  }

  // projecting grey panelled block with blue poster
  caja(0.14, 8.9, 0, 4.25, 15, 19, 'liso', GRIS);
  for (let i = 1; i < 4; i++) {
    pano('der', 15.02, 18.98, i * 1.05, i * 1.05 + 0.03, 8.91, 'liso', 0x74797b);
    pano('der', 15 + i, 15.03 + i, 0, 4.25, 8.91, 'liso', 0x74797b);
  }
  aviso('der', 15.3, 16.7, 0.9, 2.8, 8.93, 'Lubrax', {fondo: 0x2467ad, tinta: 0xf2d04a});
  pano('frente', 8.48, 8.85, 0.9, 2.8, 14.98, 'liso', 0x2467ad);
  caja(8.9, 8.95, 0, 2.2, 17.4, 18.4, 'metal', 0x6f7578);

  // ---------- workshop (serviteca) ----------
  caja(0.14, 7.6, 0, 3.7, 19, 34.3, 'liso', 0xcfcfc9);
  caja(0.14, 8.95, 3.7, 3.95, 19, 34.3, 'metal', 0x8b8f90);
  caja(8.6, 8.9, 2.9, 3.7, 19, 34.3, 'liso', OSCURO);
  const bz = (34.3 - 19) / 4;
  const letreros = ['SERVITECA', 'LUBRICANTES', 'ALINEACION BALANCEO', 'SUSPENSION FRENOS'];
  for (let i = 0; i < 4; i++) {
    const z = 19 + i * bz;
    pano('der', z + 0.35, z + bz - 0.35, 0.05, 2.9, 7.62, 'liso', i % 2 ? 0x3c3f42 : 0x26292b);
    for (let k = 1; k < 5; k++) {
      pano('der', z + 0.35, z + bz - 0.35, k * 0.58, k * 0.58 + 0.04, 7.64, 'metal', 0x5b6063);
    }
    aviso('der', z + 0.2, z + bz - 0.2, 3.0, 3.6, 8.92, letreros[i],
      {fondo: i === 1 ? 0xd8b23a : 0x1f2224, tinta: i === 1 ? 0x1f2224 : 0xf0f0ea});
    caja(8.65, 8.85, 0, 3.71, z + bz - 0.2, z + bz, 'metal', 0xa8322c);
  }
  caja(8.65, 8.85, 0, 3.71, 19.02, 19.2, 'metal', 0xa8322c);

  // left party wall and back wall details
  pano('izq', 16, 34.3, 0, 0.4, 0.125, 'liso', 0x9a4a35);
  rejilla(20, 33.5, 2.3, 3.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.14, {vidrio: 0x56646a, marco: 0x7d8285, saliente: 0.04, nx: 2});
  }, {margenX: 1.0, margenY: 0});
  for (let i = 0; i < 2; i++) {
    ventana('fondo', 1.4 + i * 3.2, 3.0 + i * 3.2, 1.9, 2.9, 34.3,
      {vidrio: 0x56646a, marco: 0x7d8285, saliente: 0.04, nx: 2});
  }
  // rooftop equipment
  caja(2.0, 3.2, 4.3, 5.1, 12.8, 13.8, 'metal', 0xb5b8b8);
  caja(3.8, 4.8, 4.3, 5.0, 13.2, 14.1, 'metal', 0xa5a9aa);

  // ---------- LOWER CANOPY ----------
  caja(5.2, 17.75, 4.3, 5.05, 5.7, 12.25, 'liso', SOFITO);
  // underside of the canopy
  cuad([5.5, 4.31, 5.7], [17.75, 4.31, 5.7], [17.75, 4.31, 12.25], [5.5, 4.31, 12.25], 'liso', SOFITO);
  caja(5.5, 17.75, 4.3, 5.25, 5.58, 5.7, 'liso', VERDE);
  pano('frente', 5.5, 17.75, 4.97, 5.25, 5.565, 'liso', AMARILLO);
  pano('frente', 5.5, 17.75, 4.92, 4.97, 5.56, 'liso', 0xd9ddd2);
  caja(5.15, 5.5, 4.3, 5.28, 5.56, 12.27, 'metal', PLATA);
  caja(5.5, 17.75, 4.3, 5.25, 12.25, 12.35, 'metal', PLATA);
  techo(5.5, 17.75, 5.7, 12.25, 5.07, 'metal', 0x9fa3a3);
  for (let i = 0; i < 3; i++) {
    caja(10 + i * 2.6, 10.6 + i * 2.6, 4.25, 5.06, 8.6, 9.2, 'liso', 0xf6f4e6);
  }

  // ---------- HIGH CANOPY ----------
  const X0 = 17.75, X1 = 25.65, Y0 = 5.2, Y1 = 6.35;
  const YA = 6.11; // supports run up through the canopy body, just under its roof sheet
  caja(X0 + 0.12, X1 - 0.12, Y0, 6.1, 0.2, 29.75, 'liso', SOFITO);
  // underside of the canopy
  cuad([X0 + 0.12, Y0 + 0.01, 0.2], [X1 - 0.12, Y0 + 0.01, 0.2], [X1 - 0.12, Y0 + 0.01, 29.75], [X0 + 0.12, Y0 + 0.01, 29.75], 'liso', SOFITO);
  techo(X0 + 0.12, X1 - 0.12, 0.2, 29.75, 6.12, 'metal', 0xa3a7a7);
  caja(X0, X0 + 0.12, Y0, Y1, 0.1, 29.85, 'metal', PLATA);
  caja(X1 - 0.12, X1, Y0, Y1, 0.1, 29.85, 'metal', PLATA);
  caja(X0 + 0.12, X1 - 0.12, Y0, Y1, 29.75, 29.85, 'metal', PLATA);
  caja(X0 + 0.12, X1 - 0.12, Y0, Y1, 0.1, 0.2, 'liso', AMARILLO);
  // silver end caps
  caja(X0, X0 + 0.38, Y0 - 0.03, Y1 + 0.03, 0.03, 0.5, 'metal', PLATA);
  caja(X1 - 0.38, X1, Y0 - 0.03, Y1 + 0.03, 0.03, 0.5, 'metal', PLATA);
  // green swoosh with pale edge
  const sx = X0 + 0.38, L = 2.9, H = Y1 - Y0;
  const curva = t => H * 0.72 * (1 - t * t);
  for (let i = 0; i < 10; i++) {
    const t0 = i / 10, t1 = (i + 1) / 10;
    const a = sx + L * t0, b = sx + L * t1;
    const c = sx + (L + 0.45) * t0, d = sx + (L + 0.45) * t1;
    cuad([c, Y0, 0.085], [d, Y0, 0.085], [d, Y0 + curva(t1) * 1.13, 0.085], [c, Y0 + curva(t0) * 1.13, 0.085], 'liso', 0xd8d3b0);
    cuad([a, Y0, 0.065], [b, Y0, 0.065], [b, Y0 + curva(t1), 0.065], [a, Y0 + curva(t0), 0.065], 'liso', VERDE);
  }
  aviso('frente', 21.6, 25.2, Y0 + 0.2, Y1 - 0.15, 0.06, 'PETROBRAS', {fondo: AMARILLO, tinta: TINTA});
  // sign at the far end of the right side
  aviso('der', 24.8, 29.2, Y0 + 0.2, Y1 - 0.15, X1 + 0.02, 'PETROBRAS', {fondo: PLATA, tinta: TINTA});
  // panel joints on the long sides
  for (let i = 1; i < 12; i++) {
    const z = 0.5 + i * 2.4;
    if (z < 24.5) pano('der', z, z + 0.03, Y0, Y1, X1 + 0.01, 'liso', 0x8d9294);
    if (z < 5 || z > 13) pano('izq', z, z + 0.03, Y0, Y1, X0 - 0.01, 'liso', 0x8d9294);
  }

  // columns, islands, pumps
  const filas = [4.2, 11.4, 18.6, 25.8];
  for (let f = 0; f < filas.length; f++) {
    const z = filas[f];
    caja(20.1, 23.3, 0, 0.18, z - 1.7, z + 1.7, 'concreto', 0xa7a59e);
    pano('frente', 20.1, 23.3, 0, 0.18, z - 1.71, 'liso', 0xd9aa2e);
    for (const x of [20.4, 22.6]) {
      caja(x, x + 0.4, 0.18, YA, z - 0.2, z + 0.2, 'metal', 0xd2d4d3);
      caja(x - 0.03, x + 0.43, 0.18, 1.0, z - 0.23, z + 0.23, 'liso', VERDE);
    }
    // white crossbeam with green lane signs
    caja(20.2, 23.2, 3.1, 3.75, z - 0.25, z + 0.25, 'liso', 0xe6e7e4);
    aviso('frente', 20.4, 21.6, 3.18, 3.67, z - 0.27, 'PETROBRAS', {fondo: 0xe6e7e4, tinta: VERDE});
    aviso('frente', 21.9, 23.1, 3.18, 3.67, z - 0.27, 'Corriente Super', {fondo: 0x1f6b48, tinta: 0xffffff});
    aviso('fondo', 20.5, 22.9, 3.18, 3.67, z + 0.27, 'PETROBRAS', {fondo: 0x1f6b48, tinta: 0xffffff});
    // two dispensers per island
    for (const s of [-1, 1]) {
      const c = z + s * 1.05;
      caja(21.2, 22.2, 0.18, 2.1, c - 0.3, c + 0.3, 'liso', 0xdfe1df);
      caja(21.15, 22.25, 2.1, 2.45, c - 0.33, c + 0.33, 'liso', VERDE);
      for (const cara of ['frente', 'fondo']) {
        const p = cara === 'frente' ? c - 0.32 : c + 0.32;
        pano(cara, 21.35, 22.05, 1.35, 1.95, p, 'vidrio', 0x2c3a40);
        pano(cara, 21.3, 22.1, 0.35, 0.95, p, 'liso', 0x8b9092);
      }
      caja(21.1, 21.2, 0.7, 1.7, c - 0.2, c + 0.2, 'liso', 0x2a2d2e);
      caja(22.2, 22.3, 0.7, 1.7, c - 0.2, c + 0.2, 'liso', 0x2a2d2e);
    }
    // soffit lights
    for (const x of [18.9, 24.0]) {
      caja(x, x + 0.6, Y0 - 0.05, YA, z - 0.3, z + 0.3, 'liso', 0xf8f6e8);
    }
  }
  // banners hanging from the front of the canopy
  caja(19.9, 23.9, 4.15, YA, 2.9, 2.96, 'liso', 0xeceae2);
  aviso('frente', 19.95, 21.7, 4.2, 5.15, 2.88, 'LOS DOMINGOS SON DE PETROBRAS', {fondo: 0xeceae2, tinta: 0x2c5a45});
  aviso('frente', 21.75, 23.85, 4.2, 5.15, 2.88, 'PETROBRAS', {fondo: 0xd6b045, tinta: 0x5a4a20});

  // ---------- PRICE TOTEM (faces perpendicular to the street) ----------
  caja(7.8, 9.0, 0, 0.22, 2.45, 5.1, 'concreto', 0x9b9a94);
  // low kerb joining the totem base to the terrace and the shop front
  caja(6.95, 8.3, 0, 0.12, 5.05, 5.62, 'concreto', 0x9b9a94);
  caja(8.22, 8.68, 0.22, 2.5, 2.6, 3.5, 'metal', PLATA);
  caja(8.2, 8.7, 2.5, 5.9, 2.6, 4.25, 'metal', PLATA);
  caja(8.16, 8.74, 5.9, 8.5, 2.5, 4.35, 'metal', PLATA);
  for (const cara of ['izq', 'der']) {
    const d = cara === 'der' ? 1 : -1;
    const pB = 8.45 + d * 0.265, pA = 8.45 + d * 0.305;
    pano(cara, 2.72, 4.2, 5.9, 8.35, pA, 'liso', VERDE);
    // yellow crown with a curved lower edge
    for (let i = 0; i < 8; i++) {
      const t0 = i / 8, t1 = (i + 1) / 8;
      const za = 2.72 + 1.48 * t0, zb = 2.72 + 1.48 * t1;
      const q = pA + d * 0.012;
      const ya = 7.45 + 0.6 * Math.sqrt(t0), yb = 7.45 + 0.6 * Math.sqrt(t1);
      cuad([q, ya, za], [q, yb, zb], [q, 8.35, zb], [q, 8.35, za], 'liso', AMARILLO);
    }
    aviso(cara, 2.76, 4.16, 6.0, 6.4, pA + d * 0.015, 'EDS Navarra', {fondo: VERDE, tinta: 0xffffff});
    pano(cara, 2.7, 4.15, 3.75, 5.85, pB, 'liso', 0x18382c);
    const precios = ['Diesel', 'Super', 'Corriente'];
    for (let i = 0; i < 3; i++) {
      aviso(cara, 2.75, 4.1, 3.82 + i * 0.68, 4.4 + i * 0.68, pB + d * 0.015, precios[i],
        {fondo: 0x263a33, tinta: 0xffffff});
    }
    aviso(cara, 2.7, 4.15, 3.13, 3.6, pB, '24 Horas', {fondo: VERDE, tinta: 0xffffff});
    aviso(cara, 2.7, 4.15, 2.58, 3.02, pB, 'Spacio 1', {fondo: 0x2f78bd, tinta: 0xf2d04a});
  }
  // yellow protective bollards on the totem base
  caja(8.78, 8.92, 0.22, 1.3, 2.6, 2.74, 'metal', 0xdca62c);
  caja(8.78, 8.92, 0.22, 1.3, 4.75, 4.89, 'metal', 0xdca62c);
}
