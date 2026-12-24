export const medidas = { ancho: 10.1, fondo: 30.2, alto: 15.15 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1;
  const CORTEN = 0x63301f, SLAT = 0x7d4129, SLAT_TIP = 0x6b3825, JOINT = 0x32170f;
  const WHITE = 0xe4e3e2, DOOR = 0xd2d1d1, PARTY = 0xd9d7d3, DARK = 0x242322;
  const ROOF = 0x8b8984, FRAME = 0x2a211e;
  const Y1 = 3.1, YT = 14.5, YR = 14.0;
  const ZB = 0.2;   // white base plane
  const ZF = 0.1;   // corten plane
  const ZG = 0.42;  // glazing plane
  const ZS = -0.24; // front edge of the fins

  // ---------- Main volumes ----------
  caja(0, W, 0, Y1, 0.7, 23.6, 'liso', PARTY);
  caja(0, W, Y1, YR, ZG, 23.6, 'liso', PARTY);
  caja(5.4, W, 0, 10.3, 23.6, 30.0, 'liso', PARTY);

  // ---------- White ground floor ----------
  const dx0 = 1.0, dx1 = 2.12, dh = 2.15;
  const gx0 = 3.95, gx1 = 6.35, gh = 2.25;
  caja(0, dx0, 0, Y1, ZB, 0.7, 'liso', WHITE);
  caja(dx1, gx0, 0, Y1, ZB, 0.7, 'liso', WHITE);
  caja(gx1, W, 0, Y1, ZB, 0.7, 'liso', WHITE);
  caja(dx0, dx1, dh, Y1, ZB, 0.7, 'liso', WHITE);
  caja(gx0, gx1, gh, Y1, ZB, 0.7, 'liso', WHITE);

  // service door
  caja(dx0, dx1, 0, dh, 0.29, 0.7, 'liso', DOOR);
  cuad([dx0, dh, ZB], [dx1, dh, ZB], [dx1, dh, 0.29], [dx0, dh, 0.29], 'liso', 0xb5b4b3);
  pano('frente', dx0, dx0 + 0.03, 0, dh, 0.285, 'liso', 0x8b8a89);
  pano('frente', dx1 - 0.03, dx1, 0, dh, 0.285, 'liso', 0x8b8a89);
  pano('frente', dx0, dx1, dh - 0.03, dh, 0.285, 'liso', 0x8b8a89);
  caja(1.94, 2.02, 0.98, 1.06, 0.21, 0.29, 'metal', 0x77787a);

  // garage door: four leaves in a splayed recess
  cuad([gx0, 0, ZB], [gx0 + 0.13, 0, 0.6], [gx0 + 0.13, gh, 0.6], [gx0, gh, ZB], 'liso', 0xd6d5d4);
  cuad([gx1, 0, ZB], [gx1 - 0.13, 0, 0.6], [gx1 - 0.13, gh, 0.6], [gx1, gh, ZB], 'liso', 0xc8c7c6);
  cuad([gx0, gh, ZB], [gx1, gh, ZB], [gx1, gh, 0.7], [gx0, gh, 0.7], 'liso', 0xb0afae);
  caja(gx0, gx1, 0, gh, 0.6, 0.7, 'liso', 0xc6c5c5);
  const gw = (gx1 - gx0 - 0.26) / 4;
  for (let i = 0; i <= 4; i++) {
    const x = gx0 + 0.13 + i * gw;
    pano('frente', x - 0.012, x + 0.012, 0, gh, 0.594, 'liso', 0x757474);
  }
  pano('frente', gx0 + 0.13, gx1 - 0.13, gh - 0.05, gh, 0.592, 'liso', 0x8b8a89);

  // round vent, intercom, wall joint and base line
  caja(2.65, 2.87, 0.62, 0.78, 0.1, ZB, 'metal', 0x625d55);
  caja(2.68, 2.84, 0.59, 0.81, 0.09, ZB, 'metal', 0x6d685f);
  caja(2.72, 2.80, 0.66, 0.74, 0.06, ZB, 'metal', 0x37332e);
  caja(6.55, 6.68, 1.15, 1.62, 0.15, ZB, 'liso', 0x292929);
  pano('frente', 6.58, 6.65, 1.42, 1.56, 0.145, 'vidrio', 0x647079);
  pano('frente', 9.1, 9.115, 0, Y1, 0.194, 'liso', 0x9d9c9b);
  caja(9.98, W, 0, Y1, 0.17, 0.25, 'metal', 0x858382);
  pano('frente', 0, dx0, 0, 0.05, 0.194, 'liso', 0xa5a29f);
  pano('frente', dx1, gx0, 0, 0.05, 0.194, 'liso', 0xa5a29f);
  pano('frente', gx1, 9.98, 0, 0.05, 0.194, 'liso', 0xa5a29f);

  // ---------- Corten skin with recessed windows ----------
  const wx0 = 3.3, wx1 = 8.5, px0 = 6.83, px1 = 7.03;
  const floors = [
    [3.7, 6.3, 0x303638],
    [7.2, 9.55, 0x3b4448],
    [10.5, 12.75, 0x8b959a]
  ];
  caja(0, wx0, Y1, YT, ZF, ZG, 'metal', CORTEN);
  caja(wx1, W, Y1, YT, ZF, ZG, 'metal', CORTEN);
  let y = Y1;
  for (const f of floors) {
    caja(wx0, wx1, y, f[0], ZF, ZG, 'metal', CORTEN);
    y = f[1];
  }
  caja(wx0, wx1, y, YT, ZF, ZG, 'metal', CORTEN);
  cuad([0, Y1, ZF], [W, Y1, ZF], [W, Y1, ZG], [0, Y1, ZG], 'metal', JOINT);

  for (const f of floors) {
    caja(px0, px1, f[0], f[1], 0.24, ZG, 'metal', 0x3d211a);
    ventana('frente', wx0, px0, f[0], f[1], ZG, { vidrio: f[2], marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
    ventana('frente', px1, wx1, f[0], f[1], ZG, { vidrio: f[2], marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
    cuad([wx0, f[1], ZF], [wx1, f[1], ZF], [wx1, f[1], ZG], [wx0, f[1], ZG], 'metal', JOINT);
  }

  // panel joints
  for (const h of [6.72, 10.1, 13.35]) {
    pano('frente', 0, W, h, h + 0.035, ZF - 0.006, 'liso', JOINT);
  }
  const bands = [[Y1, 6.72], [6.72, 10.1], [10.1, 13.35], [13.35, YT]];
  bands.forEach((b, j) => {
    const xs = j % 2 ? [0.95, 2.35, 9.2] : [1.4, 2.8, 9.65];
    for (const x of xs) pano('frente', x, x + 0.025, b[0], b[1], ZF - 0.006, 'liso', JOINT);
  });

  // ---------- Vertical fins, with blade-like tips above the parapet ----------
  const N = 22, hw = 0.045, yb = 3.12, yBox = 14.7;
  for (let i = 0; i < N; i++) {
    const c = 0.15 + i * (W - 0.3) / (N - 1);
    const a = c - hw, b = c + hw;
    caja(a, b, yb, yBox, ZS, ZF, 'metal', SLAT);
    cuad([a, yb, ZS], [b, yb, ZS], [b, yb, ZF], [a, yb, ZF], 'metal', SLAT_TIP);
    cuad([a, yBox, ZS], [a, yBox, ZF], [a, 14.78, ZF], [a, 15.15, ZS], 'metal', SLAT_TIP);
    cuad([b, yBox, ZS], [b, yBox, ZF], [b, 14.78, ZF], [b, 15.15, ZS], 'metal', SLAT_TIP);
    cuad([a, yBox, ZS], [b, yBox, ZS], [b, 15.15, ZS], [a, 15.15, ZS], 'metal', SLAT);
    cuad([a, 15.15, ZS], [b, 15.15, ZS], [b, 14.78, ZF], [a, 14.78, ZF], 'metal', SLAT_TIP);
    // splice marks where the fins are joined
    for (const h of [6.72, 10.1, 13.35]) {
      pano('frente', a, b, h, h + 0.025, ZS - 0.004, 'liso', JOINT);
    }
  }

  // ---------- ZARA lettering, as solid strokes ----------
  // each stroke: four corners in a unit box (u right, v up)
  const strokes = [
    // Z
    [[0.03, 0.94], [0.27, 0.94], [0.27, 1.0], [0.03, 1.0]],
    [[0.03, 0.80], [0.045, 0.80], [0.06, 0.94], [0.03, 0.94]],
    [[0.0, 0.06], [0.075, 0.06], [0.27, 0.94], [0.195, 0.94]],
    [[0.0, 0.0], [0.27, 0.0], [0.27, 0.06], [0.0, 0.06]],
    [[0.245, 0.06], [0.27, 0.06], [0.27, 0.23], [0.255, 0.23]],
    // A
    [[0.25, 0.04], [0.272, 0.04], [0.40, 0.98], [0.378, 0.98]],
    [[0.43, 0.04], [0.505, 0.04], [0.42, 1.0], [0.365, 1.0]],
    [[0.305, 0.34], [0.45, 0.34], [0.444, 0.39], [0.312, 0.39]],
    [[0.225, 0.0], [0.30, 0.0], [0.30, 0.04], [0.225, 0.04]],
    [[0.405, 0.0], [0.53, 0.0], [0.53, 0.04], [0.405, 0.04]],
    // R
    [[0.545, 0.0], [0.60, 0.0], [0.60, 1.0], [0.545, 1.0]],
    [[0.51, 0.95], [0.69, 0.95], [0.67, 1.0], [0.51, 1.0]],
    [[0.69, 0.95], [0.67, 1.0], [0.735, 0.88], [0.685, 0.84]],
    [[0.685, 0.62], [0.735, 0.60], [0.735, 0.88], [0.685, 0.84]],
    [[0.66, 0.48], [0.69, 0.53], [0.735, 0.60], [0.685, 0.62]],
    [[0.60, 0.48], [0.66, 0.48], [0.69, 0.53], [0.60, 0.53]],
    [[0.70, 0.0], [0.775, 0.0], [0.685, 0.49], [0.62, 0.49]],
    // A
    [[0.725, 0.04], [0.747, 0.04], [0.875, 0.98], [0.853, 0.98]],
    [[0.905, 0.04], [0.98, 0.04], [0.895, 1.0], [0.84, 1.0]],
    [[0.78, 0.34], [0.925, 0.34], [0.919, 0.39], [0.787, 0.39]],
    [[0.88, 0.0], [1.0, 0.0], [1.0, 0.04], [0.88, 0.04]]
  ];
  function zara(x0, y0, w, h, zf, zb, mat, col, side) {
    for (const s of strokes) {
      const f = s.map(q => [x0 + q[0] * w, y0 + q[1] * h, zf]);
      const r = s.map(q => [x0 + q[0] * w, y0 + q[1] * h, zb]);
      cuad(f[0], f[1], f[2], f[3], mat, col);
      for (let k = 0; k < 4; k++) {
        const n = (k + 1) % 4;
        cuad(f[k], f[n], r[n], r[k], mat, side);
      }
    }
  }
  // rails that carry the large sign on the fins
  caja(3.4, 6.15, 13.62, 13.66, ZS - 0.03, ZS + 0.02, 'metal', 0x55291c);
  caja(3.4, 6.15, 14.30, 14.34, ZS - 0.03, ZS + 0.02, 'metal', 0x55291c);
  zara(3.2, 13.45, 3.05, 1.05, ZS - 0.13, ZS, 'liso', 0xd5d8da, 0x9a9da0);
  // small black sign on the white wall
  zara(7.72, 1.72, 0.84, 0.38, ZB - 0.03, ZB, 'liso', 0x171717, 0x171717);

  // ---------- Exposed corten returns at the corners ----------
  caja(0, 0.12, Y1, YT, ZG, 1.1, 'metal', CORTEN);
  pano('izq', ZF, 1.1, Y1, YT, 0, 'metal', CORTEN);
  pano('der', ZF, 1.1, Y1, YT, W, 'metal', CORTEN);

  // ---------- Roof and parapets ----------
  techo(0.2, W - 0.2, ZG, 23.4, YR + 0.015, 'concreto', ROOF);
  caja(0, 0.2, YR, YT, 1.1, 23.6, 'liso', PARTY);
  caja(W - 0.2, W, YR, YT, ZG, 23.6, 'liso', PARTY);
  caja(0.2, W - 0.2, YR, YT, 23.4, 23.6, 'liso', PARTY);
  // back wing
  techo(5.6, W - 0.2, 23.6, 29.8, 10.315, 'concreto', ROOF);
  caja(5.4, 5.6, 10.3, 10.8, 23.6, 30.0, 'liso', PARTY);
  caja(W - 0.2, W, 10.3, 10.8, 23.6, 30.0, 'liso', PARTY);
  caja(5.6, W - 0.2, 10.3, 10.8, 29.8, 30.0, 'liso', PARTY);
  // low rooftop equipment, hidden from the street
  caja(6.2, 9.2, YR, 14.95, 16.5, 20.5, 'liso', 0xc9c7c2);
  caja(1.4, 3.2, YR, 14.9, 14.0, 16.0, 'metal', 0x9b9d9e);
  caja(1.4, 3.2, YR, 14.9, 17.0, 19.0, 'metal', 0x9b9d9e);
  caja(3.2, 6.2, YR, 14.4, 17.6, 18.2, 'metal', 0xa9abab);
  caja(3.4, 6.7, YR, 14.3, 6.0, 11.0, 'metal', 0x6d6f70);
  techo(3.5, 6.6, 6.1, 10.9, 14.315, 'vidrio', 0x71858d);
  for (let i = 1; i < 5; i++) {
    caja(3.5, 6.6, 14.3, 14.36, 6.0 + i - 0.03, 6.0 + i + 0.03, 'metal', 0x6d6f70);
  }

  // ---------- Back facades (inferred) ----------
  for (const f of floors) {
    rejilla(0.5, 4.9, f[0] + 0.5, f[1], 2, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 23.6, { vidrio: 0x4c585e, marco: DARK, nx: 2, ny: 1 });
    }, { margenX: 0.2, margenY: 0.05 });
  }
  for (const f of floors.slice(0, 2)) {
    rejilla(5.7, 9.8, f[0] + 0.5, f[1], 2, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 30.0, { vidrio: 0x4c585e, marco: DARK, nx: 2, ny: 1 });
    }, { margenX: 0.2, margenY: 0.05 });
  }
  ventana('fondo', 6.2, 9.3, 10.95, 12.75, 23.6, { vidrio: 0x4c585e, marco: DARK, nx: 3, ny: 1 });
  caja(6.4, 7.5, 0, 2.2, 30.0, 30.05, 'metal', 0x7b7d7e);
  caja(1.6, 3.8, 0, 2.5, 23.6, 23.66, 'metal', 0x8b8d8e);
  for (const h of [Y1, 6.72, 10.1]) {
    pano('fondo', 0, 5.4, h, h + 0.04, 23.606, 'liso', 0xaaa8a4);
    pano('fondo', 5.4, W, h, h + 0.04, 30.006, 'liso', 0xaaa8a4);
  }
}
