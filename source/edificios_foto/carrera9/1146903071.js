export const medidas = { ancho: 14.1, fondo: 19.0, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xcdbb8c, crema2 = 0xc2b083, verde = 0x4c6440, ladr = 0x6e3f35;
  const vid = 0x2f3a42, marco = 0x3a3733, gris = 0x8b8982, osc = 0x4a4640;
  const pisos = [3.0, 5.7, 8.4, 11.1];
  const H = 14.2, P = 14.65;
  const op = (nx) => ({ vidrio: vid, marco: marco, nx: nx, ny: 1 });

  // ---------- Left front wing ----------
  caja(0.05, 7.8, 3.0, H, 5.35, 7.0, 'liso', crema);
  caja(0.05, 7.8, 0, 3.0, 5.8, 7.0, 'liso', crema2);
  caja(0.05, 0.4, 0, 3.0, 5.35, 5.8, 'liso', crema);
  caja(5.5, 6.2, 0, 14.95, 5.0, 5.4, 'ladrillo', ladr);
  for (const f of pisos) {
    ventana('frente', 2.4, 4.9, f + 0.95, f + 2.4, 5.35, op(3));
    caja(2.3, 5.0, f + 0.85, f + 0.95, 5.27, 5.4, 'liso', crema2);
  }
  // Continuous dark glass strip
  ventana('frente', 6.35, 7.65, 3.3, 13.7, 5.35, { vidrio: 0x28323a, marco: marco, nx: 2, ny: 12 });

  // ---------- Right front body: stepped bays ----------
  caja(12.3, 14.05, 3.0, H, 0, 6.25, 'liso', crema);
  caja(10.6, 12.3, 3.0, H, 0.3, 6.25, 'liso', crema);
  caja(7.95, 10.6, 3.0, H, 1.5, 6.25, 'liso', crema);
  caja(7.8, 7.95, 3.0, H, 3.4, 6.25, 'liso', crema);

  // Projecting spandrel bands
  const bandas = [[3.0, 4.0], [5.4, 6.7], [8.1, 9.4], [10.8, 12.1], [13.5, P]];
  for (const b of bandas) {
    caja(10.4, 12.3, b[0], b[1], 0, 0.3, 'liso', crema);
    caja(10.4, 10.6, b[0], b[1], 0.3, 1.5, 'liso', crema);
    caja(7.8, 10.4, b[0], b[1], 1.2, 1.5, 'liso', crema);
    caja(7.8, 7.95, b[0], b[1], 1.5, 3.4, 'liso', crema);
  }
  // Recessed glass between bands, turning the corners
  for (const f of pisos) {
    const y0 = f + 1.0, y1 = f + 2.4;
    ventana('frente', 10.62, 12.28, y0, y1, 0.3, op(2));
    ventana('izq', 0.32, 1.48, y0, y1, 10.6, op(1));
    ventana('frente', 7.97, 10.55, y0, y1, 1.5, op(3));
    ventana('izq', 1.52, 3.38, y0, y1, 7.95, op(2));
  }

  // ---------- Recessed ground floor with columns ----------
  caja(7.8, 14.05, 0, 3.0, 2.6, 6.25, 'liso', crema2);
  caja(13.65, 14.05, 0, 3.0, 0.05, 2.6, 'liso', crema);
  caja(10.55, 10.95, 0, 3.0, 0.1, 0.5, 'liso', crema);
  caja(7.85, 8.2, 0, 3.0, 1.3, 1.65, 'liso', crema);
  // Garage door
  pano('frente', 10.9, 13.4, 0.05, 2.45, 2.57, 'metal', osc);
  for (let i = 0; i < 7; i++) {
    caja(10.9, 13.4, 0.3 + i * 0.33, 0.34 + i * 0.33, 2.53, 2.6, 'metal', gris);
  }
  // Glazed entrance
  ventana('frente', 8.4, 10.3, 0.05, 2.45, 2.6, { vidrio: vid, marco: marco, nx: 3, ny: 1 });
  // Left wing ground floor
  ventana('frente', 0.9, 2.6, 1.0, 2.4, 5.8, op(2));
  pano('frente', 3.1, 5.2, 0.05, 2.4, 5.77, 'metal', osc);
  ventana('frente', 6.45, 7.6, 0.05, 2.4, 5.8, op(2));

  // ---------- Central connecting body ----------
  caja(7.8, 10.9, 0, H, 6.25, 7.0, 'liso', crema);
  caja(6.15, 10.9, 0, 15.6, 7.0, 9.95, 'liso', crema);

  // ---------- Rear body, with the tall party wall on the left ----------
  caja(0.15, 6.15, 0, 17.2, 9.95, 18.85, 'liso', crema);
  caja(6.15, 10.9, 0, 15.0, 9.95, 18.85, 'liso', crema);
  caja(10.9, 14.05, 0, 15.0, 10.35, 18.85, 'liso', crema);
  // Green paint on the blank side wall
  pano('izq', 12.4, 18.85, 0, 17.2, 0.125, 'liso', verde);
  for (const y of [5.6, 11.2]) {
    pano('izq', 12.4, 18.85, y, y + 0.12, 0.11, 'liso', 0x40563a);
  }
  // Coping on the tall block
  caja(0.12, 6.2, 17.2, 17.35, 9.93, 10.15, 'liso', crema2);
  caja(0.12, 6.2, 17.2, 17.35, 18.65, 18.87, 'liso', crema2);
  caja(0.12, 0.35, 17.2, 17.35, 10.15, 18.65, 'liso', crema2);
  caja(5.97, 6.2, 17.2, 17.35, 10.15, 18.65, 'liso', crema2);

  // Rear facade
  const ys = [0.3, 3.0, 5.7, 8.4, 11.1];
  for (const f of ys) {
    ventana('fondo', 1.2, 3.2, f + 0.95, f + 2.3, 18.85, op(2));
    ventana('fondo', 4.1, 5.6, f + 0.95, f + 2.3, 18.85, op(2));
    ventana('fondo', 7.2, 9.4, f + 0.95, f + 2.3, 18.85, op(3));
    ventana('fondo', 10.8, 13.0, f + 0.95, f + 2.3, 18.85, op(3));
  }
  ventana('fondo', 1.2, 3.2, 14.6, 16.0, 18.85, op(2));

  // Light-court windows
  for (const f of pisos) {
    ventana('izq', 7.7, 9.2, f + 0.95, f + 2.3, 6.15, op(2));
    ventana('der', 7.3, 9.3, f + 0.95, f + 2.3, 10.9, op(2));
    ventana('frente', 11.7, 13.3, f + 0.95, f + 2.3, 10.35, op(2));
    ventana('fondo', 11.7, 13.3, f + 0.95, f + 2.3, 6.25, op(2));
  }

  // ---------- Parapets and roofs ----------
  caja(0.05, 7.8, H, 14.5, 5.35, 5.55, 'liso', crema);
  caja(0.05, 0.25, H, 14.5, 5.55, 7.0, 'liso', crema);
  baranda('frente', 0.1, 5.4, 14.5, 5.45, { alto: 0.7, color: 0x77766f, cada: 0.5 });
  caja(12.3, 14.05, H, P, 0, 0.3, 'liso', crema);
  caja(13.85, 14.05, H, P, 0.3, 6.25, 'liso', crema);
  caja(10.9, 13.85, H, P, 6.05, 6.25, 'liso', crema);
  caja(7.8, 8.0, H, P, 3.4, 5.35, 'liso', crema);
  // Thin coping along the street edge
  caja(10.38, 14.07, P, P + 0.07, 0, 0.32, 'liso', crema2);
  caja(7.8, 10.4, P, P + 0.07, 1.18, 1.52, 'liso', crema2);

  techo(0.25, 7.8, 5.55, 7.0, H + 0.02, 'concreto', gris);
  techo(8.0, 10.6, 1.5, 6.25, H + 0.02, 'concreto', gris);
  techo(10.6, 13.85, 0.3, 6.05, H + 0.02, 'concreto', gris);
  techo(7.8, 10.9, 6.25, 7.0, H + 0.02, 'concreto', gris);
  techo(6.15, 10.9, 7.0, 9.95, 15.62, 'concreto', gris);
  techo(0.35, 5.97, 10.15, 18.65, 17.22, 'concreto', gris);
  techo(6.15, 10.9, 9.95, 18.85, 15.02, 'concreto', gris);
  techo(10.9, 14.05, 10.35, 18.85, 15.02, 'concreto', gris);
  caja(13.85, 14.05, 15.0, 15.4, 10.35, 18.85, 'liso', crema);
  caja(6.2, 13.85, 15.0, 15.4, 18.65, 18.85, 'liso', crema);
  caja(10.9, 13.85, 15.0, 15.4, 10.35, 10.55, 'liso', crema);

  // Brick rooftop shaft
  caja(9.3, 10.7, H, 16.3, 3.6, 4.9, 'ladrillo', 0x806657);
  caja(9.22, 10.78, 16.3, 16.42, 3.52, 4.98, 'concreto', 0x8a7768);
}
