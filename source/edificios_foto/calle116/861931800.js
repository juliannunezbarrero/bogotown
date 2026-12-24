export const medidas = { ancho: 16.0, fondo: 28.1, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5a42, BRICK2 = 0xb0664a, BRICKD = 0x7d4534;
  const NEGRO = 0x1b1d20, MARCO = 0x25282b, GRIS = 0x8f8d88;
  const X0 = 0.15, X1 = 15.7, ZF = 0.5, ZB = 22.3, ZW = 27.7, XW = 12.3;
  const PB = 3.3, PISO = 3.2, N = 4, H = PB + PISO * N; // 16.1
  const HW = PB + PISO * 3; // rear wing, one storey lower

  // Massing
  caja(X0, X1, 0, H, ZF, ZB, 'ladrillo', BRICK);
  caja(X0, XW, 0, HW, ZB, ZW, 'ladrillo', BRICK);

  // Main roof and parapets
  techo(X0 + 0.25, X1 - 0.25, ZF + 0.25, ZB - 0.25, H + 0.03, 'concreto', 0x77756f);
  caja(X0, X1, H, H + 0.8, 0.3, ZF + 0.25, 'metal', NEGRO);
  caja(X0, X1, H, H + 0.8, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, H, H + 0.8, ZF + 0.25, ZB - 0.25, 'ladrillo', BRICK);
  caja(X1 - 0.25, X1, H, H + 0.8, ZF + 0.25, ZB - 0.25, 'ladrillo', BRICK);
  // Stair / lift housing and rooftop equipment
  caja(5, 10, H, H + 2.7, 11, 16, 'ladrillo', BRICKD);
  caja(4.9, 10.1, H + 2.7, H + 2.85, 10.9, 16.1, 'concreto', GRIS);
  ventana('frente', 6, 7, H + 0.1, H + 2.1, 11, {vidrio: 0x30383c, marco: MARCO});
  caja(11.5, 13.3, H, H + 1.2, 13, 15, 'metal', 0xa3a5a4);
  caja(2.2, 3.6, H, H + 1.0, 17, 18.6, 'metal', 0xa3a5a4);

  // Wing roof
  techo(X0 + 0.25, XW - 0.25, ZB, ZW - 0.25, HW + 0.03, 'concreto', 0x77756f);
  caja(X0, XW, HW, HW + 0.8, ZW - 0.25, ZW, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, HW, HW + 0.8, ZB, ZW - 0.25, 'ladrillo', BRICK);
  caja(XW - 0.25, XW, HW, HW + 0.8, ZB, ZW - 0.25, 'ladrillo', BRICK);

  // Left brick pier with toothed brickwork
  const PX = 1.3;
  caja(X0, PX, 0, H + 0.8, 0.14, ZF, 'ladrillo', BRICK2);
  const paso = 0.3;
  for (let k = 0; k * paso + 0.15 < H + 0.8; k++) {
    const y = k * paso;
    caja(PX, PX + 0.24, y, y + 0.15, 0.2, ZF, 'ladrillo', BRICK2);
    caja(PX - 0.26, PX - 0.04, y + 0.15, Math.min(y + 0.3, H + 0.8), 0.04, 0.14, 'ladrillo', BRICK2);
    caja(PX - 0.7, PX - 0.48, y, y + 0.15, 0.04, 0.14, 'ladrillo', BRICK2);
  }
  // Right end pier
  caja(15.4, X1, 0, H + 0.8, 0.2, ZF, 'ladrillo', BRICK2);

  // Curtain wall
  const GX0 = 1.54, GX1 = 15.4, NB = 7, W = (GX1 - GX0) / NB;
  const FILAS = N * 2, RH = (H - PB) / FILAS;
  const tonos = [0x8597a3, 0x74858f, 0x92a2ab, 0x6b7a84, 0x7f919c];
  const zg = 0.44;
  for (let i = 0; i < NB; i++) {
    const a = GX0 + i * W, b = a + W, m = a + W * 0.72;
    for (let j = 0; j < FILAS; j++) {
      const y0 = PB + j * RH, y1 = y0 + RH;
      let c = tonos[(i * 3 + j * 2) % 5];
      if (j % 2 === 1 && (i * 5 + j) % 7 === 0) c = 0xb3aa8e; // drawn blinds
      pano('frente', a, m, y0, y1, zg, 'vidrio', c);
      pano('frente', m, b, y0, y1, zg, 'vidrio', tonos[(i + j * 3 + 1) % 5]);
    }
    caja(m - 0.035, m + 0.035, PB, H, 0.34, ZF, 'metal', NEGRO);
  }
  // Heavy vertical fins
  for (let i = 0; i <= NB; i++) {
    const x = Math.min(Math.max(GX0 + i * W, GX0 + 0.08), GX1 - 0.08);
    caja(x - 0.08, x + 0.08, 0, H + 0.8, 0.12, ZF, 'metal', NEGRO);
  }
  // Transoms, heavier at floor lines
  for (let j = 0; j <= FILAS; j++) {
    const y = PB + j * RH, g = j % 2 === 0 ? 0.06 : 0.03;
    caja(GX0, GX1, y - g, y + g, 0.36, ZF, 'metal', NEGRO);
  }

  // Ground floor: glazing, entrance, brick planter
  const PE = 4; // entrance bay
  for (let i = 0; i < NB; i++) {
    const a = GX0 + i * W + 0.1, b = GX0 + (i + 1) * W - 0.1;
    if (i === PE) {
      ventana('frente', a, b, 0.05, 2.45, 0.45, {vidrio: 0x4f5e66, marco: NEGRO, nx: 2});
      ventana('frente', a, b, 2.5, 3.2, 0.45, {vidrio: 0x66767f, marco: NEGRO});
      caja((a + b) / 2 - 0.12, (a + b) / 2 - 0.08, 0.9, 1.6, 0.33, 0.46, 'metal', 0xc0c2c3);
      caja((a + b) / 2 + 0.08, (a + b) / 2 + 0.12, 0.9, 1.6, 0.33, 0.46, 'metal', 0xc0c2c3);
    } else {
      ventana('frente', a, b, 0.95, 3.2, 0.45, {vidrio: 0x5d6d76, marco: NEGRO, ny: 2});
    }
  }
  const e0 = GX0 + PE * W, e1 = e0 + W;
  caja(e0 - 0.15, e1 + 0.15, 2.95, 3.12, -0.9, ZF, 'metal', NEGRO);
  caja(GX0, e0 - 0.15, 0, 0.95, 0.03, ZF, 'ladrillo', BRICK);
  caja(GX0, e0 - 0.15, 0.95, 1.03, 0.01, ZF, 'concreto', GRIS);
  caja(e1 + 0.15, GX1, 0, 0.95, 0.03, ZF, 'ladrillo', BRICK);
  caja(e1 + 0.15, GX1, 0.95, 1.03, 0.01, ZF, 'concreto', GRIS);

  // Side facades: brick with horizontal windows
  const op = {vidrio: 0x4b5961, marco: MARCO, nx: 3};
  for (let f = 0; f <= N; f++) {
    const y = f === 0 ? 1.0 : PB + (f - 1) * PISO + 0.95;
    const y1 = y + 1.6;
    // narrow windows close to the front corner
    ventana('izq', 1.3, 2.3, y, y1, X0, {vidrio: 0x3c474d, marco: MARCO, ny: 2});
    for (let k = 0; k < 5; k++) {
      const z = 3.4 + k * 3.8;
      ventana('izq', z, z + 2.8, y, y1, X0, op);
      ventana('der', z - 1.4, z + 1.4, y, y1, X1, op);
    }
    // Back of the main volume, right of the wing
    ventana('fondo', 12.9, 15.1, y, y1, ZB, op);
    if (f < N) {
      ventana('izq', 23.4, 26.6, y, y1, X0, op);
      ventana('der', 23.4, 26.6, y, y1, XW, op);
      for (let k = 0; k < 3; k++) {
        const x = 0.95 + k * 3.9;
        if (f === 0 && k === 1) {
          ventana('fondo', x + 0.7, x + 2.1, 0.05, 2.5, ZW, {vidrio: 0x3c474d, marco: MARCO, nx: 2});
        } else {
          ventana('fondo', x, x + 2.8, y, y1, ZW, op);
        }
      }
    } else {
      // Top storey, looking over the wing roof
      ventana('fondo', 1.5, 4.7, y + 0.1, y1, ZB, op);
      ventana('fondo', 7, 10.2, y + 0.1, y1, ZB, op);
    }
    // Slab lines
    if (f > 0) {
      const s = PB + (f - 1) * PISO;
      caja(X0 - 0.05, X0, s - 0.12, s + 0.12, ZF, f < N ? ZW : ZB, 'ladrillo', BRICKD);
      caja(X1, X1 + 0.05, s - 0.12, s + 0.12, ZF, ZB, 'ladrillo', BRICKD);
      if (f < N) caja(X0, XW, s - 0.12, s + 0.12, ZW, ZW + 0.05, 'ladrillo', BRICKD);
    }
  }
}
