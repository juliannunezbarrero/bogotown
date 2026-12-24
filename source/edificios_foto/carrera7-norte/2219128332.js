export const medidas = { ancho: 19.2, fondo: 30.7, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = [0xa39273, 0x8f8268, 0xb09c78, 0x7f7763, 0x9c8a6a, 0x88806c, 0xa89a80];
  const JUNTA = 0x4f493c, LOSA = 0x77705f;
  const MURO = 0xb99a7c, LADR = 0x9a6349, CLARO = 0xd2cec2, TEJA = 0x8f9291;
  const VID = 0x33424a, MARCO = 0x3a3835, REJA = 0x24272a;
  const Y1 = 2.5, Y2 = 3.9, Y3 = 6.6, Y4 = 9.3, YA = 9.6, YR = 11.4;
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };

  // Stone retaining walls and raised garden platform
  caja(0, 13.1, 0, Y1, 0, 0.95, 'concreto', JUNTA);
  caja(0, 13.1, 0, Y2, 0.9, 30.6, 'concreto', 0x81775f);
  caja(13.1, 19.2, 0, Y2, 13.8, 16.8, 'concreto', 0x81775f);

  // Irregular masonry with staggered joints
  function mamposteria(x0, x1, y0, y1, z, nx, ny, sem) {
    const g = 0.022, dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    const pt = (i, j) => {
      let x = x0 + i * dx, y = y0 + j * dy;
      if (i > 0 && i < nx) x += (rnd(i + sem, j) - 0.5) * dx * 0.5;
      if (j > 0 && j < ny) y += (rnd(i + sem + 50, j + 9) - 0.5) * dy * 0.55;
      return [x, y];
    };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      const col = PIEDRA[Math.floor(rnd(i + sem + 7, j + 3) * PIEDRA.length)];
      cuad([a[0] + g, a[1] + g, z], [b[0] - g, b[1] + g, z],
           [c[0] - g, c[1] - g, z], [d[0] + g, d[1] - g, z], 'concreto', col);
    }
  }
  mamposteria(0, 13.1, 0, Y1 - 0.1, -0.02, 23, 5, 1);
  mamposteria(0, 13.1, Y1, Y2 - 0.08, 0.88, 21, 3, 80);
  caja(0, 13.1, Y1 - 0.1, Y1 + 0.02, -0.07, 0.95, 'concreto', LOSA);
  caja(0, 13.1, Y2 - 0.08, Y2 + 0.04, 0.83, 1.25, 'concreto', LOSA);
  techo(0.05, 13.05, 1.25, 30.5, Y2 + 0.02, 'liso', 0x5d6b3e);

  // Dark iron fence above the wall
  baranda('frente', 0.08, 13.02, Y2 + 0.04, 1.05, { alto: 1.3, color: REJA, cada: 0.17 });
  for (let i = 0; i <= 5; i++) {
    const x = 0.08 + i * 2.576;
    caja(x, x + 0.07, Y2, Y2 + 1.5, 1.02, 1.09, 'metal', REJA);
  }

  // Main two-storey house
  const HX0 = 0.6, HX1 = 12.5, HZ0 = 4.2, HZ1 = 29.8;
  caja(HX0, HX1, Y2, Y4, HZ0, HZ1, 'liso', MURO);
  caja(HX0 - 0.05, HX1 + 0.05, Y2, Y2 + 0.45, HZ0 - 0.05, HZ1 + 0.05, 'concreto', 0x81775f);
  caja(HX0 - 0.06, HX1 + 0.06, Y3 - 0.12, Y3 + 0.12, HZ0 - 0.06, HZ1 + 0.06, 'liso', CLARO);

  // Projecting brick bay on the front
  caja(1.3, 5.3, Y2, Y4, 3.6, HZ0 + 0.1, 'ladrillo', LADR);
  ventana('frente', 1.75, 4.85, Y2 + 0.6, Y3 - 0.35, 3.6, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 1.75, 4.85, Y3 + 0.65, Y4 - 0.35, 3.6, { vidrio: VID, marco: MARCO, nx: 3 });

  // Entrance, windows and balcony
  pano('frente', 6.1, 7.2, Y2 + 0.05, Y2 + 2.25, HZ0 - 0.08, 'liso', 0x5a3c28);
  ventana('frente', 7.25, 7.65, Y2 + 0.1, Y2 + 2.25, HZ0 - 0.05, { vidrio: VID, marco: MARCO });
  caja(5.9, 7.9, Y2, Y2 + 0.12, 3.3, HZ0, 'concreto', LOSA);
  ventana('frente', 8.4, 11.9, Y2 + 0.5, Y3 - 0.35, HZ0, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('frente', 6.1, 7.5, Y3 + 0.7, Y4 - 0.35, HZ0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 8.4, 11.9, Y3 + 0.15, Y4 - 0.35, HZ0, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(5.8, 12.4, Y3 - 0.12, Y3 + 0.08, 3.25, HZ0, 'liso', CLARO);
  baranda('frente', 5.85, 12.35, Y3 + 0.08, 3.32, { alto: 0.95, color: REJA, cada: 0.2 });
  baranda('izq', 3.32, HZ0, Y3 + 0.08, 5.87, { alto: 0.95, color: REJA, cada: 0.2 });
  baranda('der', 3.32, HZ0, Y3 + 0.08, 12.33, { alto: 0.95, color: REJA, cada: 0.2 });

  // Sides and rear
  for (let f = 0; f < 2; f++) {
    const y0 = (f ? Y3 : Y2) + 0.85, y1 = (f ? Y4 : Y3) - 0.4;
    for (let i = 0; i < 6; i++) {
      const a = 5.6 + i * 4.05, b = a + 1.9;
      ventana('izq', a, b, y0, y1, HX0, { vidrio: VID, marco: MARCO, nx: 2 });
      if (f || b < 13.5 || a > 17.1)
        ventana('der', a, b, y0, y1, HX1, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    rejilla(1.2, 11.9, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, HZ1, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.4, margenY: 0 });
  }

  // Low side wing following the lot's projection
  caja(12.4, 18.9, Y2, Y3, 14.1, 16.5, 'liso', MURO);
  caja(12.4, 19.15, Y3, Y3 + 0.25, 13.85, 16.75, 'liso', CLARO);
  techo(12.55, 19.05, 13.95, 16.65, Y3 + 0.27, 'metal', TEJA);
  ventana('frente', 13.3, 15.3, Y2 + 0.8, Y3 - 0.4, 14.1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 16.2, 18.2, Y2 + 0.8, Y3 - 0.4, 14.1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 14.8, 16.8, Y2 + 0.8, Y3 - 0.4, 16.5, { vidrio: VID, marco: MARCO, nx: 2 });

  // Pale broad eaves and low hipped roof
  const X0 = 0.05, X1 = 13.05, Z0 = 3.1, Z1 = 30.4;
  caja(X0, X1, Y4, YA, Z0, Z1, 'liso', CLARO);
  const RX0 = 6.35, RX1 = 6.75, RZ0 = 9.2, RZ1 = 24.3;
  const A = [X0, YA, Z0], B = [X1, YA, Z0], C = [X1, YA, Z1], D = [X0, YA, Z1];
  const a = [RX0, YR, RZ0], b = [RX1, YR, RZ0], c = [RX1, YR, RZ1], d = [RX0, YR, RZ1];
  cuad(A, B, b, a, 'concreto', TEJA);
  cuad(B, C, c, b, 'concreto', 0x858988);
  cuad(C, D, d, c, 'concreto', TEJA);
  cuad(D, A, a, d, 'concreto', 0x999c9a);
  caja(RX0 - 0.05, RX1 + 0.05, YR - 0.1, YR + 0.06, RZ0, RZ1, 'metal', 0xa8aaa6);

  // Brick chimney
  caja(8.8, 9.8, YA, 12.15, 17.5, 18.5, 'ladrillo', LADR);
  caja(8.7, 9.9, 12.15, 12.3, 17.4, 18.6, 'concreto', CLARO);
}
