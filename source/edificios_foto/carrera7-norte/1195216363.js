export const medidas = { ancho: 16.5, fondo: 22.1, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low rural house behind the hedge: pale walls, pitched roofs, U-shaped plan
  const muro = 0xdedcd3, zocalo = 0x8b8780, teja = 0x94604a, cumbre = 0x7d4f3d;
  const madera = 0x6a4a34, marco = 0xf0eee8, vidrio = 0x55666f, losa = 0xa19d94;
  const H = 2.9;

  // ---- Massing ----
  const vol = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'liso', muro);
  };
  vol(0.08, 16.35, 0.3, 6.9, H);       // front wing
  vol(0.08, 9.8, 6.9, 15.85, H);       // left wing
  vol(9.8, 16.35, 10.78, 15.85, H);    // rear right wing
  vol(13.25, 16.35, 15.85, 19.05, 2.6);// rear link
  vol(10.05, 16.35, 19.05, 22.0, 2.6); // rear annex

  // ---- Plinths ----
  caja(0.05, 7.3, 0, 0.35, 0.25, 0.32, 'concreto', zocalo);
  caja(8.5, 16.38, 0, 0.35, 0.25, 0.32, 'concreto', zocalo);
  caja(0.04, 0.1, 0, 0.35, 0.3, 15.85, 'concreto', zocalo);
  caja(16.33, 16.39, 0, 0.35, 0.3, 6.9, 'concreto', zocalo);
  caja(16.33, 16.39, 0, 0.35, 10.78, 22.0, 'concreto', zocalo);

  // ---- Front wing roof, ridge parallel to the street ----
  inclinado(0.02, 16.42, 2.75, -0.25, 4.35, 3.6, 'liso', teja);
  inclinado(0.02, 16.42, 2.9, 7.0, 4.35, 3.6, 'liso', teja);
  caja(0.02, 16.42, 2.62, 2.77, -0.27, -0.2, 'liso', madera);
  caja(0.02, 16.42, 2.62, 2.68, -0.22, 0.32, 'liso', marco);
  caja(9.8, 16.42, 2.78, 2.92, 6.88, 7.0, 'liso', madera);
  caja(0.02, 16.42, 4.28, 4.42, 3.5, 3.7, 'liso', cumbre);
  for (const x of [0.08, 16.35]) {
    cuad([x, H, 0.3], [x, H, 6.9], [x, 4.32, 3.6], [x, 3.61, 1.95], 'liso', muro);
  }

  // ---- Left wing roof, ridge running to the back ----
  cuad([0.02, 2.88, 3.6], [0.02, 2.88, 16.0 - 0.1], [4.9, 4.33, 15.9], [4.9, 4.33, 3.6], 'liso', teja);
  cuad([9.88, 2.88, 3.6], [9.88, 2.88, 15.9], [4.9, 4.33, 15.9], [4.9, 4.33, 3.6], 'liso', teja);
  caja(4.8, 5.0, 4.26, 4.4, 3.6, 15.9, 'liso', cumbre);
  caja(0.02, 0.1, 2.76, 2.9, 6.9, 15.9, 'liso', madera);
  caja(9.78, 9.88, 2.76, 2.9, 6.9, 10.78, 'liso', madera);
  cuad([0.08, H, 15.85], [9.8, H, 15.85], [4.9, 4.31, 15.85], [2.49, 3.6, 15.85], 'liso', muro);

  // ---- Rear right wing roof ----
  inclinado(4.9, 16.42, 2.88, 10.72, 4.2, 13.3, 'liso', teja);
  inclinado(4.9, 16.42, 2.88, 15.9, 4.2, 13.3, 'liso', teja);
  caja(5.2, 16.42, 4.13, 4.27, 13.2, 13.4, 'liso', cumbre);
  caja(9.8, 16.42, 2.76, 2.9, 10.72, 10.8, 'liso', madera);
  caja(9.8, 16.42, 2.76, 2.9, 15.82, 15.9, 'liso', madera);
  cuad([16.35, H, 10.78], [16.35, H, 15.85], [16.35, 4.17, 13.3], [16.35, 3.53, 12.04], 'liso', muro);

  // ---- Rear flat slabs ----
  caja(13.22, 16.4, 2.6, 2.75, 15.85, 19.05, 'concreto', losa);
  caja(10.02, 16.4, 2.6, 2.75, 19.05, 22.05, 'concreto', losa);

  // ---- Chimney ----
  caja(12.6, 13.3, 2.9, 4.8, 4.3, 5.0, 'ladrillo', 0x96604a);
  caja(12.5, 13.4, 4.8, 4.92, 4.2, 5.1, 'concreto', losa);

  // ---- Window helper with sill ----
  const op = { vidrio: vidrio, marco: marco, nx: 2, ny: 1 };
  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio, marco: marco, nx: nx || 2, ny: 1 });
    const s = 0.08, b = y0 - 0.08;
    if (cara === 'frente') caja(a0 - s, a1 + s, b, y0, p - 0.12, p + 0.02, 'concreto', losa);
    if (cara === 'fondo') caja(a0 - s, a1 + s, b, y0, p - 0.02, p + 0.12, 'concreto', losa);
  };

  // ---- Main facade ----
  vent('frente', 1.1, 2.9, 0.95, 2.3, 0.3, 2);
  vent('frente', 4.4, 6.2, 0.95, 2.3, 0.3, 2);
  vent('frente', 9.6, 11.8, 0.95, 2.3, 0.3, 3);
  vent('frente', 13.4, 15.2, 0.95, 2.3, 0.3, 2);
  // entrance
  caja(7.4, 8.4, 0.12, 2.25, 0.24, 0.32, 'liso', madera);
  caja(7.3, 7.4, 0, 2.35, 0.2, 0.32, 'liso', marco);
  caja(8.4, 8.5, 0, 2.35, 0.2, 0.32, 'liso', marco);
  caja(7.3, 8.5, 2.25, 2.35, 0.2, 0.32, 'liso', marco);
  caja(7.1, 8.7, 0, 0.12, -0.25, 0.32, 'concreto', losa);
  caja(8.22, 8.28, 1.05, 1.2, 0.19, 0.25, 'metal', 0xb0b0ac);

  // ---- Left side ----
  for (const z of [2.6, 8.2, 12.2]) ventana('izq', z, z + 1.5, 1.0, 2.25, 0.08, op);

  // ---- Right side ----
  ventana('der', 2.8, 4.4, 1.0, 2.25, 16.35, op);
  ventana('der', 12.5, 14.1, 1.0, 2.25, 16.35, op);
  ventana('der', 19.9, 21.1, 1.1, 2.1, 16.35, op);

  // ---- Side patio ----
  vent('fondo', 10.8, 12.4, 1.0, 2.25, 6.9, 2);
  caja(13.8, 14.7, 0, 2.15, 6.88, 6.95, 'liso', madera);
  vent('frente', 11.2, 12.8, 1.0, 2.25, 10.78, 2);
  ventana('der', 7.7, 9.9, 0.15, 2.25, 9.8, { vidrio: vidrio, marco: marco, nx: 3, ny: 1 });

  // ---- Back ----
  vent('fondo', 1.2, 2.8, 1.0, 2.25, 15.85, 2);
  vent('fondo', 6.6, 8.2, 1.0, 2.25, 15.85, 2);
  caja(4.2, 5.1, 0, 2.15, 15.83, 15.9, 'liso', madera);
  vent('fondo', 11.0, 12.2, 1.1, 2.1, 22.0 - 0.02, 2);
  caja(13.8, 14.7, 0, 2.1, 21.98, 22.05, 'liso', madera);
}
