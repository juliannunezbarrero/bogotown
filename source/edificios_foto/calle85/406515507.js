export const medidas = { ancho: 24.7, fondo: 41.7, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e3da, W2 = 0xd8d4c9, BEIGE = 0xb9ab95, BASE = 0xb5b0a5, DARK = 0x2b2d2f;
  const GL = 0x3b4850, FR = 0x4a4038, TEJA = 0x9a7560, BRICK = 0xb08a62, WOOD = 0x9a5f38;
  const Y0 = 2.5, H = 2.8, N = 5, TOP = Y0 + H * N;
  const XR = 18, ZB = 41.6;
  const sill = i => Y0 + H * i + 0.95;
  const head = i => Y0 + H * i + 2.45;
  const op = (nx) => ({ vidrio: GL, marco: FR, nx: nx, ny: 1, grosor: 0.06 });

  // ---------- main massing ----------
  caja(0.1, XR, 0, TOP, 1.4, ZB, 'liso', W);
  caja(5, XR, 0, Y0 + H * 4, 0.25, 1.4, 'liso', W);
  caja(5, 8.7, Y0 + H * 4, TOP, 0.25, 1.4, 'liso', W);

  // plinth
  caja(5, XR, 0, Y0 - 0.1, 0.12, 0.25, 'concreto', BASE);
  caja(0.1, 5, 0, Y0 - 0.1, 1.28, 1.4, 'concreto', BASE);

  // ---------- main facade: projecting white bands ----------
  for (let i = 0; i < N; i++) {
    const yb = i === 0 ? Y0 - 0.1 : head(i - 1);
    caja(5, XR + 0.22, yb, sill(i), 0, 0.25, 'liso', W);
    caja(XR, XR + 0.22, yb, sill(i), 0.25, ZB, 'liso', W);
  }
  // blank pier beside the step, flush with the bands
  caja(5, 5.3, Y0 - 0.1, TOP, 0.02, 0.25, 'liso', W);

  // windows of the main section, floors 1 to 4
  for (let i = 0; i < 4; i++) {
    const a = sill(i), b = head(i);
    ventana('frente', 5.5, 8.2, a, b, 0.25, op(3));
    ventana('frente', 9.4, 12.6, a, b, 0.25, op(3));
    ventana('frente', 13.4, 17.5, a, b, 0.25, op(4));
    pano('frente', 12.6, 13.4, a, b, 0.235, 'liso', BEIGE);
  }
  // top floor: one window, then a recessed glazed gallery under the eave
  ventana('frente', 5.5, 8.2, sill(4), head(4), 0.25, op(3));
  const gy = Y0 + H * 4;
  rejilla(8.8, 17.9, gy + 0.3, gy + 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.4, { vidrio: GL, marco: BEIGE, nx: 2, ny: 1 });
  }, { margenX: 0.12, margenY: 0 });
  for (let k = 1; k <= 4; k++) {
    const x = 8.7 + k * 2.3;
    caja(x - 0.1, x + 0.1, gy, TOP, 0.25, 0.45, 'liso', BEIGE);
  }

  // left section, set back: small window at the end and blank white wall
  for (let i = 0; i < N; i++) {
    ventana('frente', 0.5, 2.7, sill(i), head(i), 1.4, op(2));
    caja(0.4, 2.8, sill(i) - 0.1, sill(i), 1.28, 1.4, 'liso', W2);
  }

  // ---------- right side: wide window + narrow window rhythm ----------
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 5; k++) {
      const z = 1.9 + k * 8;
      ventana('der', z, z + 3.7, sill(i), head(i), XR, op(3));
      ventana('der', z + 4.5, z + 6.8, sill(i), head(i), XR, op(2));
      pano('der', z + 3.7, z + 4.5, sill(i), head(i), XR + 0.015, 'liso', BEIGE);
    }
  }

  // ---------- left side ----------
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 6; k++) {
      const z = 3 + k * 6.4;
      ventana('izq', z, z + 2.8, sill(i), head(i), 0.1, op(2));
    }
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 4; k++) {
      const x = 1.3 + k * 4.2;
      ventana('fondo', x, x + 2.6, sill(i), head(i), ZB, op(2));
    }
  }
  caja(7.8, 9.2, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x55585a);

  // ---------- eave and roof ----------
  caja(0, XR + 0.35, TOP, TOP + 0.3, 0, ZB + 0.1, 'liso', W);
  // parapet
  const P0 = TOP + 0.3, P1 = TOP + 0.75;
  caja(0.1, XR + 0.25, P0, P1, 0.1, 0.3, 'liso', W);
  caja(0.1, XR + 0.25, P0, P1, ZB - 0.2, ZB, 'liso', W);
  caja(0.1, 0.3, P0, P1, 0.3, ZB - 0.2, 'liso', W);
  caja(XR + 0.05, XR + 0.25, P0, P1, 0.3, ZB - 0.2, 'liso', W);
  caja(0.05, XR + 0.3, P1, P1 + 0.07, 0.05, 0.35, 'liso', TEJA);
  caja(XR, XR + 0.3, P1, P1 + 0.07, 0.35, ZB, 'liso', TEJA);
  techo(0.3, XR + 0.05, 0.3, ZB - 0.2, P0 + 0.02, 'concreto', 0x8f8c85);
  // low setback roof volume
  caja(3, 16, P0, 18.3, 4.5, 34, 'liso', W2);
  caja(2.8, 16.2, 18.3, 18.45, 4.3, 34.2, 'liso', TEJA);
  for (let k = 0; k < 5; k++) {
    ventana('der', 6 + k * 5.6, 9.4 + k * 5.6, P0 + 0.45, 18.15, 16, { vidrio: GL, marco: FR, nx: 3 });
  }
  caja(5, 6, 18.45, 18.7, 12, 13.2, 'concreto', BASE);
  caja(11, 12.2, 18.45, 18.7, 22, 23.2, 'concreto', BASE);

  // ---------- low entrance and garage block at the right ----------
  caja(XR, 24.6, 0, 3.25, 3, 17, 'ladrillo', BRICK);
  techo(XR + 0.22, 24.6, 3, 17, 3.27, 'concreto', 0x99958c);
  // side walls and fascia framing the recessed entrance
  caja(XR, 18.3, 0, 2.45, 0.9, 3, 'liso', W);
  caja(22.4, 22.7, 0, 2.45, 0.9, 3, 'liso', W);
  caja(XR, 22.7, 2.45, 3.3, 0.8, 3, 'liso', W);
  aviso('frente', 18.7, 22.2, 2.62, 3.12, 0.77, 'EDIFICIO EL RETIRO', { fondo: 0xe6e3da, tinta: 0x2a2a2a });
  // recessed back wall
  pano('frente', 18.3, 22.4, 0, 2.45, 2.98, 'liso', DARK);
  // striped garage shutter
  caja(18.4, 20.3, 0, 2.35, 2.85, 3, 'metal', 0x2c3550);
  for (let k = 0; k < 9; k++) {
    caja(18.45, 20.25, 0.15 + k * 0.24, 0.25 + k * 0.24, 2.8, 2.85, 'metal', 0xb9bec8);
  }
  // glazed lobby
  ventana('frente', 20.5, 22.3, 0.05, 2.35, 2.95, { vidrio: 0x46555c, marco: 0x8d9092, nx: 3, ny: 1 });

  // timber gate with brick lintel at the far right
  caja(22.7, 24.6, 2.3, 3.0, 1.1, 3, 'ladrillo', BRICK);
  caja(24.4, 24.6, 0, 2.3, 1.1, 3, 'ladrillo', BRICK);
  caja(22.7, 24.4, 0, 2.3, 1.3, 1.4, 'liso', WOOD);
  for (let k = 0; k < 8; k++) {
    const x = 22.75 + k * 0.205;
    caja(x, x + 0.15, 0.05, 2.25, 1.25, 1.3, 'liso', 0xab6d42);
  }
}
