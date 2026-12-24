export const medidas = { ancho: 26.2, fondo: 5.0, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.2, D = 5.0;
  const Y0 = 3.4, YR = 15.1, YT = 15.6;
  const BRICK = 0xa8643f, DARK = 0x25262d, TILE = 0x94694e, FRAME = 0x17191c;
  const PLASTER = 0xa39d92, GREY = 0x8b8a86;

  // ---------- Main volumes ----------
  caja(0, W, 0, Y0, 0, D, 'ladrillo', TILE);
  caja(0, W, Y0, YR, -0.55, D, 'concreto', PLASTER);
  // underside of the projecting upper floors
  cuad([0, Y0, -0.8], [W, Y0, -0.8], [W, Y0, 0], [0, Y0, 0], 'liso', 0x3a3837);
  techo(0.15, W - 0.15, -0.5, D - 0.15, YR + 0.02, 'concreto', 0x7d7b76);

  // parapets
  caja(0, 0.15, YR, YT, -0.55, D, 'concreto', PLASTER);
  caja(W - 0.15, W, YR, YT, -0.55, D, 'concreto', PLASTER);
  caja(0.15, W - 0.15, YR, YT, D - 0.15, D, 'concreto', PLASTER);

  // ---------- Upper facade: brick piers, dark bands, windows ----------
  const EDGE = 0.8, PIER = 1.5, BAY = 2.85, N = 6;
  const bays = [];
  caja(0, EDGE, Y0, YT, -0.8, -0.45, 'ladrillo', BRICK);
  let x = EDGE;
  for (let i = 0; i < N; i++) {
    bays.push([x, x + BAY]);
    x += BAY;
    const w = i === N - 1 ? EDGE : PIER;
    caja(x, Math.min(W, x + w), Y0, YT, -0.8, -0.45, 'ladrillo', BRICK);
    x += w;
  }

  const WH = 1.9, BH = 0.85, FIRST = Y0 + 0.95;
  const greens = [0x5fa777, 0x68ad80, 0x579c70, 0x74b08c];
  for (let i = 0; i < N; i++) {
    const a = bays[i][0], b = bays[i][1];
    caja(a, b, Y0, FIRST, -0.72, -0.45, 'liso', DARK);
    for (let f = 0; f < 4; f++) {
      const y0 = FIRST + f * (WH + BH), y1 = y0 + WH;
      const top = f === 3 ? YT : y1 + BH;
      caja(a, b, y1, top, -0.72, -0.45, 'liso', DARK);
      let glass = greens[(i * 3 + f * 2) % 4];
      if (i === 0 && f === 1) glass = 0x24433c;
      if (i === 2 && f === 3) glass = 0x477a62;
      if (i >= 3) glass = (i + f) % 3 === 0 ? 0x7d9c90 : 0x86b39a;
      ventana('frente', a, b, y0, y1, -0.55, {
        vidrio: glass, marco: FRAME, grosor: 0.08, saliente: 0.08, nx: 1, ny: 3
      });
      // narrow side lights either side of a wide central pane
      const m1 = a + BAY * 0.2, m2 = a + BAY * 0.8;
      caja(m1 - 0.035, m1 + 0.035, y0, y1, -0.64, -0.54, 'metal', FRAME);
      caja(m2 - 0.035, m2 + 0.035, y0, y1, -0.64, -0.54, 'metal', FRAME);
    }
  }

  // ---------- Ground floor ----------
  caja(0, 9.0, 0, 0.25, -0.05, 0.02, 'concreto', 0x77706a);

  // glass-block window at the left end
  ventana('frente', 0.9, 1.75, 1.75, 3.15, 0, {
    vidrio: 0x9db5ae, marco: 0x6c6d69, grosor: 0.05, saliente: 0.04, nx: 4, ny: 6
  });

  // coffee shop opening beneath the awning
  ventana('frente', 2.2, 3.2, 0.05, 2.35, 0, {
    vidrio: 0x2b2b29, marco: 0x3b2a20, grosor: 0.08, nx: 1, ny: 2
  });
  ventana('frente', 3.3, 4.8, 0.95, 2.35, 0, {
    vidrio: 0x34332e, marco: 0x3b2a20, grosor: 0.08, nx: 2, ny: 1
  });

  // sloping brown awning with its ribs and valance
  const ax0 = 2.0, ax1 = 5.1;
  inclinado(ax0, ax1, 2.4, -1.3, 3.15, 0, 'liso', 0x5a3c28);
  cuad([ax0, 2.4, -1.3], [ax0, 3.15, 0], [ax0, 2.4, 0], [ax0, 2.4, 0], 'liso', 0x4a3020);
  cuad([ax1, 2.4, -1.3], [ax1, 3.15, 0], [ax1, 2.4, 0], [ax1, 2.4, 0], 'liso', 0x4a3020);
  caja(ax0, ax1, 2.16, 2.42, -1.32, -1.28, 'liso', 0x4a3020);
  for (let i = 0; i <= 6; i++) {
    const r = ax0 + (ax1 - ax0 - 0.05) * i / 6;
    cuad([r, 2.42, -1.3], [r + 0.05, 2.42, -1.3], [r + 0.05, 3.17, 0], [r, 3.17, 0], 'liso', 0x7a5638);
  }
  // green avocado-shaped logo on the awning
  const slopeY = z => 3.15 + z * (0.75 / 1.3) + 0.03;
  cuad([3.6, slopeY(-0.65), -0.65], [3.85, slopeY(-1.0), -1.0],
       [4.1, slopeY(-0.65), -0.65], [3.85, slopeY(-0.25), -0.25], 'liso', 0x8fae3e);

  // hanging shop sign, tied to the wall and awning
  caja(0.15, 2.05, 2.12, 2.48, -1.32, -1.26, 'liso', 0x17171a);
  aviso('frente', 0.18, 2.0, 2.14, 2.46, -1.33, 'CULTURA CAFETERA', {fondo: 0x17171a, tinta: 0xf2f0e8});
  caja(0.25, 0.3, 2.4, 2.45, -1.28, 0.02, 'metal', 0x2a2a2a);
  caja(1.9, 1.95, 2.4, 2.45, -1.28, 0.02, 'metal', 0x2a2a2a);

  // roller shutters
  const shutter = (a, b, h) => {
    caja(a, b, 0, h, -0.04, 0.02, 'metal', 0x858a8e);
    const n = 18;
    for (let i = 0; i < n; i++) {
      const y = 0.08 + i * (h - 0.12) / n;
      caja(a + 0.06, b - 0.06, y, y + 0.05, -0.065, -0.03, 'metal', 0x6d7276);
    }
    caja(a - 0.08, a + 0.04, 0, h + 0.1, -0.09, 0.02, 'metal', 0x55585a);
    caja(b - 0.04, b + 0.08, 0, h + 0.1, -0.09, 0.02, 'metal', 0x55585a);
    caja(a, b, h, h + 0.16, -0.1, 0.02, 'metal', 0x4d5052);
  };
  shutter(9.0, 13.8, 3.1);
  shutter(17.2, 21.2, 3.1);
  shutter(22.2, 25.4, 3.1);

  // residential entrance
  caja(14.7, 16.2, 0, 2.75, -0.05, 0.02, 'metal', 0x2c2e30);
  ventana('frente', 14.8, 15.85, 0.9, 2.15, -0.05, {
    vidrio: 0x3f5550, marco: FRAME, grosor: 0.06, saliente: 0.03, nx: 3, ny: 1
  });
  ventana('frente', 14.8, 16.1, 2.25, 2.68, -0.05, {
    vidrio: 0x3f5550, marco: FRAME, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1
  });
  caja(15.95, 16.0, 0.95, 1.25, -0.11, -0.04, 'metal', 0xb0b0aa);

  // ---------- Side party walls: slab lines ----------
  for (let f = 0; f < 4; f++) {
    const y = Y0 + 0.05 + f * (WH + BH);
    pano('izq', -0.45, D, y, y + 0.22, 0, 'concreto', GREY);
    pano('der', -0.45, D, y, y + 0.22, W, 'concreto', GREY);
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const y = FIRST + f * (WH + BH);
    for (let i = 0; i < N; i++) {
      const c = (bays[i][0] + bays[i][1]) / 2;
      const h = i % 3 === 1 ? 0.75 : 0;
      const half = h > 0 ? 0.4 : 0.8;
      ventana('fondo', c - half, c + half, y + 0.25 + h, y + 1.65, D, {
        vidrio: 0x6d8f80, marco: 0x3a3d3e, grosor: 0.06, saliente: 0, nx: h > 0 ? 1 : 2, ny: 1
      });
    }
  }

  // ---------- Rooftop ----------
  // unfinished concrete bulkhead visible above the left corner
  caja(0.4, 3.1, YR, 16.7, 1.4, 4.7, 'concreto', 0x85827b);
  caja(0.3, 3.2, 16.7, 16.85, 1.3, 4.8, 'concreto', 0x74716b);
  pano('der', 2.2, 3.0, YR + 0.02, 16.6, 3.11, 'metal', 0x4b4e50);
  // exposed reinforcing bars
  for (let i = 0; i < 4; i++) {
    const bx = 0.5 + (i % 2) * 0.3, bz = 1.5 + Math.floor(i / 2) * 0.3;
    caja(bx, bx + 0.03, 16.8, i % 2 ? 17.35 : 17.5, bz, bz + 0.03, 'metal', 0x5b4a40);
  }
}
