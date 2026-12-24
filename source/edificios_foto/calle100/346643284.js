export const medidas = { ancho: 17.9, fondo: 17.4, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xab6a4b, BR2 = 0x9c5e42, CR = 0xa8925f, CAP = 0x5a4335, ROOF = 0x85807a;
  const ALU = 0xb9bbb6, BRZ = 0x8b8063, GL = 0x93a0a5, GD = 0x66757c;
  const F = 2.6, S0 = 1.1, H = 1.5, TOP = 14.2;

  // Recessed cores: their exposed parts are the ochre piers beside the windows
  caja(1.0, 7.38, 0, 14.1, 1.0, 12.55, 'liso', CR);
  caja(3.3, 7.38, 0, 14.1, 0.12, 1.0, 'liso', CR);
  caja(7.38, 12.18, 0, 14.1, 1.22, 12.55, 'liso', CR);
  caja(12.18, 17.38, 0, 14.1, 3.42, 11.45, 'liso', CR);

  // Rear volumes, solid brick
  caja(1.45, 12.3, 0, TOP, 12.6, 17.3, 'ladrillo', BR);
  caja(12.3, 17.2, 0, TOP, 11.5, 17.3, 'ladrillo', BR);

  // Continuous brick bands between window rows
  for (let k = 0; k <= 5; k++) {
    const y0 = k === 0 ? 0 : S0 + H + (k - 1) * F;
    const y1 = k === 5 ? TOP : S0 + k * F;
    caja(0, 7.5, y0, y1, 0, 12.6, 'ladrillo', BR);
    caja(7.5, 12.3, y0, y1, 1.1, 12.6, 'ladrillo', BR);
    caja(12.3, 17.5, y0, y1, 3.3, 11.5, 'ladrillo', BR);
    // dark capping along sills and parapet
    const c0 = y1 - 0.08;
    pano('frente', 0, 7.5, c0, y1, -0.015, 'liso', CAP);
    pano('frente', 7.5, 12.3, c0, y1, 1.085, 'liso', CAP);
    pano('frente', 12.3, 17.5, c0, y1, 3.285, 'liso', CAP);
    pano('der', 0, 1.1, c0, y1, 7.515, 'liso', CAP);
    pano('der', 1.1, 3.3, c0, y1, 12.315, 'liso', CAP);
    pano('der', 3.3, 11.5, c0, y1, 17.515, 'liso', CAP);
  }

  for (let j = 0; j < 5; j++) {
    const a = S0 + j * F, b = a + H;
    const w0 = a + 0.02, w1 = b - 0.02;

    // Brick wall pieces within the window rows
    caja(4.35, 5.9, a, b, 0, 0.5, 'ladrillo', BR);
    caja(0, 1.5, a, b, 3.6, 12.6, 'ladrillo', BR);
    caja(7.38, 9.05, a, b, 1.1, 1.6, 'ladrillo', BR);
    caja(11.8, 12.3, a, b, 1.95, 3.5, 'ladrillo', BR);
    caja(12.18, 13.7, a, b, 3.3, 3.8, 'ladrillo', BR);
    caja(17.0, 17.5, a, b, 10.3, 11.5, 'ladrillo', BR);

    // Left volume: open recessed corner, flush window beside it
    ventana('frente', 1.3, 3.25, w0, w1, 1.0, {vidrio: GD, marco: BRZ, nx: 3, ny: 1});
    ventana('izq', 1.3, 3.5, w0, w1, 1.0, {vidrio: GD, marco: BRZ, nx: 3, ny: 1});
    ventana('frente', 3.38, 4.33, w0, w1, 0.12, {vidrio: GL, marco: BRZ, nx: 2, ny: 1});
    // Left volume: right corner window
    ventana('frente', 5.92, 7.02, w0, w1, 0.12, {vidrio: GL, marco: BRZ, nx: 2, ny: 1});
    ventana('der', 0.42, 1.08, w0, w1, 7.38, {vidrio: GD, marco: ALU, nx: 1, ny: 1});

    // Middle volume: corner window
    ventana('frente', 9.08, 12.12, w0, w1, 1.22, {vidrio: GL, marco: BRZ, nx: 4, ny: 1});
    ventana('der', 1.3, 1.92, w0, w1, 12.18, {vidrio: GD, marco: BRZ, nx: 1, ny: 1});

    // Right volume: corner window and side strip
    ventana('frente', 13.73, 17.3, w0, w1, 3.42, {vidrio: GL, marco: ALU, nx: 5, ny: 1});
    ventana('der', 3.9, 6.0, w0, w1, 17.38, {vidrio: GL, marco: ALU, nx: 3, ny: 1});
    ventana('der', 6.5, 7.1, w0, w1, 17.38, {vidrio: GD, marco: BRZ, nx: 1, ny: 1});
    ventana('der', 7.6, 10.27, w0, w1, 17.38, {vidrio: GL, marco: ALU, nx: 4, ny: 1});

    // Rear part of the right side
    ventana('der', 14.5, 16.3, w0, w1, 17.2, {vidrio: GL, marco: ALU, nx: 2, ny: 1});

    // Left side (inferred)
    ventana('izq', 5.0, 6.6, w0, w1, 0, {vidrio: GD, marco: BRZ, nx: 2, ny: 1, saliente: 0.03});
    ventana('izq', 8.8, 10.4, w0, w1, 0, {vidrio: GD, marco: BRZ, nx: 2, ny: 1, saliente: 0.03});
    ventana('izq', 14.2, 15.8, w0, w1, 1.45, {vidrio: GD, marco: BRZ, nx: 2, ny: 1});

    // Back (inferred)
    for (const [x0, x1] of [[2.6, 4.8], [6.2, 7.6], [9.4, 11.6], [13.6, 16.2]]) {
      ventana('fondo', x0, x1, w0, w1, 17.3, {vidrio: GL, marco: BRZ, nx: 3, ny: 1});
    }
  }

  // Security bars on the ground floor windows
  const bars = {alto: 1.46, color: 0xc4c2b8, cada: 0.16};
  baranda('frente', 5.95, 7.0, S0, 0.04, bars);
  baranda('frente', 3.4, 4.32, S0, 0.04, bars);
  baranda('frente', 9.1, 12.1, S0, 1.14, bars);
  baranda('frente', 13.75, 17.3, S0, 3.34, bars);
  baranda('der', 3.9, 6.0, S0, 17.46, bars);
  baranda('der', 7.6, 10.25, S0, 17.46, bars);

  // Side entrance (inferred)
  caja(17.1, 17.45, 2.45, 2.6, 11.9, 13.7, 'concreto', 0xa39a8c);
  ventana('der', 12.1, 13.5, 0.02, 2.4, 17.2, {vidrio: GD, marco: 0x4b4238, nx: 2, ny: 1});

  // Main roofs
  techo(0.2, 7.5, 0.2, 12.6, TOP + 0.02, 'concreto', ROOF);
  techo(7.5, 12.3, 1.3, 12.6, TOP + 0.02, 'concreto', ROOF);
  techo(12.3, 17.3, 3.5, 11.5, TOP + 0.02, 'concreto', ROOF);
  techo(1.65, 12.3, 12.6, 17.1, TOP + 0.02, 'concreto', ROOF);
  techo(12.3, 17.0, 11.5, 17.1, TOP + 0.02, 'concreto', ROOF);

  // Glazed penthouse above the middle volume
  caja(6.6, 11.98, TOP, 15.7, 1.35, 6.2, 'liso', 0xb5b3aa);
  ventana('frente', 6.62, 7.7, 14.24, 15.62, 1.35, {vidrio: GD, marco: ALU, nx: 2, ny: 1});
  ventana('frente', 7.7, 11.96, 14.24, 15.62, 1.35, {vidrio: GL, marco: ALU, nx: 4, ny: 1});
  ventana('izq', 1.4, 2.15, 14.24, 15.62, 6.6, {vidrio: GL, marco: ALU, nx: 1, ny: 1});
  caja(6.55, 11.98, 15.7, 15.8, 1.25, 6.2, 'metal', 0xc2c3bf);

  // Tall brick fin with sloping top
  const fx0 = 11.98, fx1 = 12.3, fz0 = 1.9, fz1 = 5.6;
  caja(fx0, fx1, TOP, 15.9, fz0, fz1, 'ladrillo', BR);
  cuad([fx0, 15.9, fz0], [fx1, 15.9, fz0], [fx1, 16.95, fz0], [fx0, 16.95, fz0], 'ladrillo', BR);
  cuad([fx0, 15.9, fz1], [fx1, 15.9, fz1], [fx1, 16.1, fz1], [fx0, 16.1, fz1], 'ladrillo', BR);
  cuad([fx0, 15.9, fz0], [fx0, 15.9, fz1], [fx0, 16.1, fz1], [fx0, 16.95, fz0], 'ladrillo', BR);
  cuad([fx1, 15.9, fz0], [fx1, 15.9, fz1], [fx1, 16.1, fz1], [fx1, 16.95, fz0], 'ladrillo', BR);
  inclinado(fx0, fx1, 16.95, fz0, 16.1, fz1, 'ladrillo', BR2);

  // Left penthouse, set back, with brick roof band
  caja(2.6, 6.6, TOP, 15.2, 2.6, 11, 'ladrillo', BR);
  caja(2.2, 6.58, 15.2, 15.85, 2.2, 11.3, 'ladrillo', BR);
  techo(2.3, 6.5, 2.3, 11.2, 15.87, 'concreto', ROOF);
  ventana('frente', 2.85, 5.0, 14.3, 15.15, 2.6, {vidrio: GD, marco: ALU, nx: 3, ny: 1});
  ventana('izq', 3.6, 6.2, 14.3, 15.15, 2.6, {vidrio: GD, marco: ALU, nx: 3, ny: 1});
  caja(5.2, 9.2, TOP, 16.6, 6.25, 10.8, 'ladrillo', BR2);
  techo(5.3, 9.1, 6.35, 10.7, 16.62, 'concreto', ROOF);

  // Right penthouse and stair tower
  caja(13.1, 16.5, TOP, 15.2, 5.6, 15, 'ladrillo', BR);
  caja(12.7, 16.8, 15.2, 15.65, 5.2, 15.3, 'ladrillo', BR);
  techo(12.8, 16.7, 5.3, 15.2, 15.67, 'concreto', ROOF);
  ventana('frente', 13.5, 16.2, 14.35, 15.15, 5.6, {vidrio: GD, marco: ALU, nx: 4, ny: 1});
  ventana('der', 6.2, 9.4, 14.35, 15.15, 16.5, {vidrio: GD, marco: ALU, nx: 4, ny: 1});
  ventana('der', 10.4, 13.6, 14.35, 15.15, 16.5, {vidrio: GD, marco: ALU, nx: 4, ny: 1});
  caja(12.1, 14.9, TOP, 17.1, 8, 11.5, 'ladrillo', BR2);
  techo(12.2, 14.8, 8.1, 11.4, 17.12, 'concreto', ROOF);

  // Metal ladder cage on the roof
  const lx0 = 10.6, lx1 = 11.4, lz0 = 7.2, lz1 = 7.9, t = 0.05, LM = 0x3f4447;
  for (const x of [lx0, (lx0 + lx1) / 2, lx1]) {
    for (const z of [lz0, lz1]) caja(x, x + t, TOP, 17.55, z, z + t, 'metal', LM);
  }
  for (let i = 0; i < 8; i++) {
    const y = 14.6 + i * 0.41;
    caja(lx0, lx1 + t, y, y + 0.04, lz0, lz0 + t, 'metal', LM);
    caja(lx0, lx1 + t, y, y + 0.04, lz1, lz1 + t, 'metal', LM);
    caja(lx0, lx0 + t, y, y + 0.04, lz0, lz1 + t, 'metal', LM);
    caja(lx1, lx1 + t, y, y + 0.04, lz0, lz1 + t, 'metal', LM);
  }
}
