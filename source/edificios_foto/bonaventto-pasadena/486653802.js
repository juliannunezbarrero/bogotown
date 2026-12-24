export const medidas = { ancho: 16.1, fondo: 18.8, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAVY = 0x141b30, BLACK = 0x0d0f16, WHITE = 0xe6e7e6, GREY = 0x8d9197, FRAME = 0xc9ced0;
  const W = 16.1, BACK = 18.6, G = 3.85, H = 2.8, F0 = 4.4, ROOF = 15.6;
  const CL = 7.2, CR = 8.6, ENC = 12.9, ZR = 1.5;

  // ---------- main volumes ----------
  caja(0.05, W - 0.05, 0, G, 2.6, BACK, 'liso', WHITE);
  caja(0.05, W - 0.05, G, ROOF, ZR, BACK, 'liso', GREY);
  caja(0.05, 9.4, 0, G, 0.9, 2.6, 'liso', WHITE);
  caja(11.2, W - 0.05, 0, G, 0.9, 2.6, 'liso', WHITE);
  // dark vertical shaft between both bays
  caja(CL, CR, G, 17.1, 0.35, 2.2, 'liso', NAVY);
  for (let k = 1; k < 5; k++) {
    caja(CL, CR, F0 + k * H - 0.02, F0 + k * H, 0.335, 0.35, 'liso', 0x2c3650);
  }

  // ---------- slabs and dark bands ----------
  for (let k = 0; k < 5; k++) {
    const y = F0 + k * H;
    const bays = [[0, CL], [CR, W]];
    for (let b = 0; b < 2; b++) {
      const a0 = bays[b][0], a1 = bays[b][1];
      caja(a0, a1, y - 0.55, y, 0.04, ZR, 'liso', 0xd9dbd9);
      caja(a0, a1, y - 0.51, y - 0.04, 0, 0.04, k === 0 ? 'vidrio' : 'liso', k === 0 ? BLACK : NAVY);
      caja(a0, a1, y - 0.55, y - 0.51, -0.05, 0.04, 'metal', FRAME);
      caja(a0, a1, y - 0.04, y, -0.05, 0.04, 'metal', FRAME);
    }
    // dark returns of the bands on both sides
    pano('izq', 0.04, ZR, y - 0.51, y - 0.04, 0, 'liso', NAVY);
    pano('der', 0.04, ZR, y - 0.51, y - 0.04, W, 'liso', NAVY);
  }

  // ---------- four upper storeys ----------
  const upperGlass = [0xb4c9c2, 0x58767c, 0x6d8d90, 0x9dbbb4];
  const lowerGlass = [0xb9cdc7, 0x7f9b9d, 0x86a2a4, 0x8fabaa];
  for (let k = 0; k < 4; k++) {
    const y = F0 + k * H, t = y + H - 0.55;

    // side walls of the balconies
    caja(0.05, 0.2, y, t, 0.5, ZR, 'liso', GREY);
    caja(W - 0.2, W - 0.05, y, t, 0.5, ZR, 'liso', GREY);
    // slim light frames at the bay edges
    caja(0, 0.08, y, t, -0.03, 0.06, 'metal', FRAME);
    caja(CL - 0.08, CL, y, t, -0.03, 0.06, 'metal', FRAME);
    caja(CR, CR + 0.08, y, t, -0.03, 0.06, 'metal', FRAME);
    caja(W - 0.08, W, y, t, -0.03, 0.06, 'metal', FRAME);

    // left bay: open balcony with recessed sliding windows
    pano('frente', 0.2, CL, y, t, ZR - 0.01, 'liso', 0xb9b7ae);
    ventana('frente', 1.2, 4.1, y + 0.05, t - 0.12, ZR - 0.02, {vidrio: 0x7fa3a3, marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', 4.1, 7.0, y + 0.05, t - 0.12, ZR - 0.02, {vidrio: 0x8aaeac, marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
    // interior jamb closing the balcony against the shaft
    caja(CL - 0.1, CL, y, t, 0.35, ZR, 'liso', 0xb9b7ae);
    baranda('frente', 0.08, CL - 0.08, y, 0.04, {alto: 1.0, color: FRAME, vidrio: 0xa9c6c2});
    baranda('izq', 0.06, 0.5, y, 0.05, {alto: 1.0, color: FRAME, vidrio: 0xa9c6c2});

    // right bay: glazed-in part flush with the front
    caja(CR, ENC, y, t, 0.06, ZR, 'liso', 0xc3c8c4);
    ventana('frente', CR + 0.08, ENC, y, y + 1.0, 0.05, {vidrio: lowerGlass[k], marco: FRAME, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', CR + 0.08, ENC, y + 1.0, t, 0.05, {vidrio: upperGlass[k], marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
    if (k === 3) {
      for (let s = 0; s < 6; s++) {
        caja(CR + 0.2, ENC - 0.12, y + 1.2 + s * 0.16, y + 1.24 + s * 0.16, 0.0, 0.05, 'liso', 0xbfd5cd);
      }
    }
    if (k === 2) {
      caja(CR + 0.16, 10.7, t - 0.55, t - 0.07, 0.0, 0.05, 'liso', 0xd8d5cb);
    }
    // right bay: open balcony
    pano('frente', ENC, W - 0.2, y, t, ZR - 0.01, 'liso', 0xb9b7ae);
    ventana('frente', 13.2, 15.7, y + 0.05, t - 0.15, ZR - 0.02, {vidrio: k === 0 ? 0xb0c8bf : 0x7f9f98, marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
    baranda('frente', ENC, W - 0.08, y, 0.04, {alto: 1.0, color: FRAME, vidrio: 0xa9c6c2});
    baranda('der', 0.06, 0.5, y, W - 0.05, {alto: 1.0, color: FRAME, vidrio: 0xa9c6c2});
  }

  // ---------- garage ----------
  pano('frente', 0.25, 6.95, 0, 3.7, 0.88, 'metal', 0x1b1c20);
  for (let i = 0; i < 24; i++) {
    const y = 0.12 + i * 0.148;
    caja(0.3, 6.9, y, y + 0.05, 0.83, 0.9, 'metal', 0x303238);
  }
  const posts = [0.25, 1.9, 3.5, 3.62, 5.25, 6.87];
  for (let i = 0; i < posts.length; i++) {
    caja(posts[i], posts[i] + 0.09, 0, 3.7, 0.79, 0.9, 'metal', 0x141519);
  }
  caja(0.25, 6.96, 2.1, 2.2, 0.79, 0.9, 'metal', 0x141519);
  caja(0.25, 6.96, 3.62, 3.72, 0.79, 0.9, 'metal', 0x141519);

  // ---------- entrance: sign wall, stairs, glass door ----------
  caja(7.1, 9.2, 0, 1.4, -0.6, 0.9, 'liso', WHITE);
  caja(9.2, 9.4, 0, 0.75, -0.6, 0.2, 'liso', WHITE);
  caja(9.2, 9.4, 0, 1.4, 0.2, 0.9, 'liso', WHITE);
  caja(7.3, 8.95, 0.42, 1.25, -0.65, -0.6, 'vidrio', 0xb9cdca);
  aviso('frente', 7.32, 8.93, 0.45, 1.22, -0.67, 'PAPYRUS 106', {fondo: 0xc3d3cf, tinta: 0x2c3a3c});
  ventana('frente', 8.1, 9.35, 1.4, 3.65, 0.89, {vidrio: 0x20262b, marco: 0x26282c, grosor: 0.05, nx: 1, ny: 1});
  for (let i = 0; i < 7; i++) {
    caja(9.4, 11.2, i * 0.165, (i + 1) * 0.165, -0.6 + i * 0.3, 2.6, 'liso', i % 2 ? 0x2a2c30 : 0x34363a);
  }
  ventana('frente', 9.45, 11.15, 1.16, 3.7, 2.58, {vidrio: 0x54696b, marco: 0x9da3a5, grosor: 0.06, nx: 2, ny: 1});
  caja(10.22, 10.26, 1.8, 2.7, 2.48, 2.58, 'metal', 0xd0d3d4);
  pano('der', 0.95, 2.5, 1.2, 3.7, 9.41, 'vidrio', 0x20262b);
  pano('izq', 0.95, 2.5, 1.2, 3.7, 11.19, 'vidrio', 0x6b7f80);
  baranda('izq', -0.3, 0.9, 1.1, 11.25, {alto: 0.8, color: FRAME, vidrio: 0x9fb5b3});
  caja(11.2, 11.4, 0, 1.1, -0.4, 0.9, 'liso', WHITE);

  // large frosted lobby window
  ventana('frente', 11.3, 15.35, 1.15, 3.68, 0.89, {vidrio: 0x465a60, marco: 0x55595c, grosor: 0.05, nx: 1, ny: 1});
  for (let i = 0; i < 13; i++) {
    const y = 1.35 + i * 0.145;
    caja(11.37, 15.28, y, y + 0.085, 0.835, 0.89, 'liso', 0xb7c1c3);
  }

  // ---------- side walls: metal panel joints ----------
  for (let k = 0; k < 5; k++) {
    const y = F0 + k * H - 0.3;
    pano('izq', ZR, BACK, y, y + 0.035, 0.04, 'liso', 0x6c7076);
    pano('der', ZR, BACK, y, y + 0.035, W - 0.04, 'liso', 0x6c7076);
  }
  for (let i = 1; i < 6; i++) {
    const z = ZR + i * 2.85;
    pano('izq', z, z + 0.03, G, ROOF, 0.04, 'liso', 0x6c7076);
    pano('der', z, z + 0.03, G, ROOF, W - 0.04, 'liso', 0x6c7076);
  }

  // ---------- back facade ----------
  for (let k = 0; k < 4; k++) {
    const y = F0 + k * H;
    rejilla(0.6, 15.5, y + 0.5, y + 2.1, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, BACK, {vidrio: 0x6f8b8f, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
    caja(0.05, W - 0.05, y - 0.4, y - 0.1, BACK, BACK + 0.08, 'liso', NAVY);
  }
  ventana('fondo', 2, 6, 0.9, 2.9, BACK, {vidrio: 0x5d7478, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 9.5, 13.5, 0.1, 2.9, BACK, {vidrio: 0x5d7478, marco: FRAME, nx: 4, ny: 1});

  // ---------- roof terrace ----------
  techo(0.05, W - 0.05, ZR, BACK, ROOF + 0.02, 'concreto', 0x9b9a95);
  caja(0.05, 0.2, ROOF, ROOF + 0.3, ZR, BACK, 'liso', GREY);
  caja(W - 0.2, W - 0.05, ROOF, ROOF + 0.3, ZR, BACK, 'liso', GREY);
  caja(0.2, W - 0.2, ROOF, ROOF + 0.9, BACK - 0.15, BACK, 'liso', GREY);
  baranda('frente', 0.1, CL, ROOF, 0.15, {alto: 0.75, color: FRAME, vidrio: 0xb4cbc9});
  baranda('frente', CR, W - 0.1, ROOF, 0.15, {alto: 0.75, color: FRAME, cada: 1.2});
  baranda('izq', 0.15, ZR, ROOF, 0.1, {alto: 0.75, color: FRAME, vidrio: 0xb4cbc9});
  baranda('der', 0.15, ZR, ROOF, W - 0.1, {alto: 0.75, color: FRAME, cada: 0.7});
  baranda('der', ZR, BACK - 0.15, ROOF + 0.3, W - 0.12, {alto: 0.6, color: FRAME, cada: 1.5});

  // left rooftop room, glazed towards the street and the side
  caja(0.25, 3.6, ROOF, 17.95, 2.4, 10.5, 'liso', GREY);
  caja(0.1, 3.8, 17.95, 18.15, 2.1, 10.7, 'liso', 0xa4a8ac);
  ventana('frente', 0.4, 3.45, ROOF + 0.15, 17.8, 2.4, {vidrio: 0x7f9b9d, marco: FRAME, nx: 3, ny: 1});
  ventana('izq', 2.6, 6.8, ROOF + 0.4, 17.8, 0.25, {vidrio: 0x9db3b4, marco: FRAME, nx: 3, ny: 1});

  // right stair/lift head
  caja(11.2, 13.3, ROOF, 17.85, 4.2, 8.2, 'liso', 0x8f9596);
  caja(11.05, 13.45, 17.85, 18.0, 4.0, 8.4, 'liso', 0x74797c);
  ventana('frente', 11.4, 13.1, ROOF + 1.0, 17.7, 4.2, {vidrio: 0x8fa9ad, marco: FRAME, nx: 3, ny: 1});

  // service volume at the rear and shaft cap
  caja(6.4, 9.6, ROOF, 17.4, 11.5, 15, 'concreto', 0x94948f);
  caja(CL, CR, 17.1, 17.14, 0.35, 2.2, 'metal', 0x565d6b);
}
