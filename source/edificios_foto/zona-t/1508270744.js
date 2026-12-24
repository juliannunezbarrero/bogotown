export const medidas = { ancho: 24.3, fondo: 27.1, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.03, X1 = 24.27, D = 27.0;
  const STONE = 0xcbc6ba, JOINT = 0xa9a498, PLASTER = 0xb4b2ac, WHITE = 0xd6d3ca;
  const RED = 0xb02f40, REDJ = 0x8c2433, ORANGE = 0xb9623c;
  const ALU = 0xc6cac7, GLASS = 0x7f9c98, GLASS2 = 0x5f7a79, DARK = 0x1b1c1e, BACK = 0x66736f;
  const SOF = 3.7, BASE = 4.45, TOPW = 18.3, ROOF = 19.2, H = 20;
  const PITCH = 2.95, WIN = 1.5, HOP = 0.4;

  // ---------- main volumes ----------
  caja(X0, X1, SOF, ROOF, 0.3, D, 'concreto', STONE);
  caja(X0, X1, SOF, BASE, 0, 0.3, 'concreto', STONE);
  caja(X0, X1, TOPW, H, 0, 0.3, 'concreto', STONE);
  caja(X0, 1.6, BASE, TOPW, 0, 0.3, 'concreto', STONE);
  caja(22.7, X1, BASE, TOPW, 0, 0.3, 'concreto', STONE);

  // parapets, coping and roof
  caja(X0, X0 + 0.3, ROOF, H, 0.3, D, 'concreto', STONE);
  caja(X1 - 0.3, X1, ROOF, H, 0.3, D, 'concreto', STONE);
  caja(X0 + 0.3, X1 - 0.3, ROOF, H, D - 0.3, D, 'concreto', STONE);
  caja(X0, X1, H, H + 0.05, -0.03, 0.33, 'metal', 0x8f8f8b);
  caja(X0, X0 + 0.33, H, H + 0.05, 0.33, D, 'metal', 0x8f8f8b);
  caja(X1 - 0.33, X1, H, H + 0.05, 0.33, D, 'metal', 0x8f8f8b);
  caja(X0 + 0.33, X1 - 0.33, H, H + 0.05, D - 0.33, D, 'metal', 0x8f8f8b);
  techo(X0 + 0.3, X1 - 0.3, 0.3, D - 0.3, ROOF + 0.02, 'concreto', 0x85837d);

  // rooftop stair / machine room, towards the back left
  caja(0.4, 6.4, ROOF, 21.9, 12, 19, 'concreto', 0xd0cec8);
  caja(0.3, 6.5, 21.9, 22.05, 11.9, 19.1, 'concreto', 0x9c9a94);
  ventana('der', 13, 14, ROOF + 0.05, 21.3, 6.4, {vidrio: 0x4b5557, marco: 0x777a7a});
  ventana('frente', 2, 4.5, 20.4, 21.4, 12, {vidrio: GLASS2, marco: ALU, nx: 3});
  caja(12, 14.4, ROOF, 20.5, 15, 17, 'metal', 0xa3a6a5);
  caja(16, 17.6, ROOF, 20.3, 18, 19.5, 'metal', 0xa3a6a5);

  // antennas
  for (const a of [[22.4, 1.2], [23.4, 2.2], [21.5, 2.6]]) {
    caja(a[0] - 0.04, a[0] + 0.04, ROOF, 22.8, a[1] - 0.04, a[1] + 0.04, 'metal', 0x8b8d8e);
    caja(a[0] - 0.15, a[0] + 0.15, 21.1, 22.6, a[1] - 0.18, a[1] - 0.04, 'liso', 0xdadbd8);
  }
  for (let i = 0; i < 3; i++) {
    const x = 13.2 + i * 1.1;
    caja(x - 0.04, x + 0.04, ROOF, 21.6, 1.2, 1.28, 'metal', 0xb9bab7);
  }
  caja(13.2, 15.4, 21.2, 21.27, 1.2, 1.28, 'metal', 0xb9bab7);

  // ---------- stone cladding joints ----------
  for (let y = SOF + 0.6; y < H - 0.1; y += 0.6) {
    pano('der', 0, D, y, y + 0.025, X1 + 0.02, 'liso', JOINT);
    pano('izq', 0, 2.4, y, y + 0.025, X0 - 0.02, 'liso', JOINT);
    if (y < BASE || y > TOPW) {
      pano('frente', X0, X1, y, y + 0.025, -0.015, 'liso', JOINT);
    } else {
      pano('frente', X0, 1.6, y, y + 0.025, -0.015, 'liso', JOINT);
      pano('frente', 22.7, X1, y, y + 0.025, -0.015, 'liso', JOINT);
    }
  }
  for (let z = 1.2; z < D; z += 1.2) pano('der', z, z + 0.025, SOF, H, X1 + 0.02, 'liso', JOINT);
  pano('izq', 1.2, 1.225, SOF, H, X0 - 0.02, 'liso', JOINT);
  pano('izq', 2.4, D, 0, H, X0 - 0.015, 'concreto', PLASTER);
  pano('frente', 0.8, 0.825, SOF, H, -0.015, 'liso', JOINT);
  pano('frente', 23.5, 23.525, SOF, H, -0.015, 'liso', JOINT);
  for (let x = 2; x < 23; x += 1.2) {
    pano('frente', x, x + 0.025, TOPW, H, -0.015, 'liso', JOINT);
    pano('frente', x, x + 0.025, SOF, BASE, -0.015, 'liso', JOINT);
  }

  // ---------- projecting red portal ----------
  const RL = 7.0, RR = 14.7, RT = 1.05, RZ = -0.6, RB = 3.72, RH = 19.1;
  caja(RL, RL + RT, RB, RH, RZ, 0.3, 'liso', RED);
  caja(RR - RT, RR, RB, RH, RZ, 0.3, 'liso', RED);
  caja(RL + RT, RR - RT, RB, BASE + 0.1, RZ, 0.3, 'liso', RED);
  caja(RL + RT, RR - RT, TOPW, RH, RZ, 0.3, 'liso', RED);
  for (let y = 5.6; y < TOPW; y += 1.2) {
    pano('frente', RL, RL + RT, y, y + 0.025, RZ - 0.015, 'liso', REDJ);
    pano('frente', RR - RT, RR, y, y + 0.025, RZ - 0.015, 'liso', REDJ);
    pano('izq', RZ, 0, y, y + 0.025, RL - 0.015, 'liso', REDJ);
    pano('der', RZ, 0, y, y + 0.025, RR + 0.015, 'liso', REDJ);
  }
  for (let x = RL + 1.9; x < RR - 1; x += 1.9) {
    pano('frente', x, x + 0.025, RB, BASE + 0.1, RZ - 0.015, 'liso', REDJ);
    pano('frente', x, x + 0.025, TOPW, RH, RZ - 0.015, 'liso', REDJ);
  }

  // ---------- upper glazing: 5 storeys, 3 bays ----------
  const bays = [
    {a: 1.6, b: 7.0, nx: 2, ny: 3, hop: 4},
    {a: RL + RT, b: RR - RT, nx: 2, ny: 1, hop: 4},
    {a: 14.7, b: 22.7, nx: 4, ny: 1, hop: 8}
  ];
  for (let b = 0; b < 3; b++) {
    const B = bays[b];
    for (let f = 0; f < 5; f++) {
      const y = BASE + 0.1 + f * PITCH;
      const g = (f + b) % 2 ? GLASS : GLASS2;
      ventana('frente', B.a, B.b, y, y + WIN, 0.28, {vidrio: g, marco: ALU, nx: B.nx, ny: B.ny, grosor: 0.06});
      ventana('frente', B.a, B.b, y + WIN, y + WIN + HOP, 0.28, {vidrio: g, marco: ALU, nx: B.hop, grosor: 0.05, saliente: 0.09});
      if (f < 4) {
        const y0 = y + WIN + HOP, y1 = y + PITCH;
        pano('frente', B.a, B.b, y0, y1, 0.27, 'liso', BACK);
        const n = 5;
        for (let s = 0; s < n; s++) {
          const ys = y0 + 0.06 + s * (y1 - y0 - 0.06) / n;
          caja(B.a, B.b, ys, ys + 0.08, 0.1, 0.3, 'metal', ALU);
        }
      }
    }
  }
  aviso('frente', 16.9, 18.4, 5.0, 5.75, 0.17, 'SE ARRIENDA', {fondo: 0xe3e6dc, tinta: 0xb3262c});

  // ---------- ground floor volumes ----------
  const GT = 3.65;
  caja(X0, X1, 0, SOF, 7, D, 'concreto', STONE);
  caja(0.13, X1 - 0.1, 3.6, SOF, 0.03, 7, 'liso', ORANGE);
  caja(X0, 5.7, 0, GT, 0.8, 7, 'concreto', WHITE);
  caja(X0, 0.6, 0, GT, 0.02, 0.8, 'concreto', WHITE);
  caja(5.7, 8.1, 0, GT, 3, 7, 'concreto', WHITE);
  caja(6.7, 8.1, 0, GT, 0.3, 3, 'concreto', WHITE);
  caja(12.4, X1, 0, GT, 1.5, 7, 'concreto', WHITE);
  caja(12.7, 13.8, 0, GT, 0.3, 1.5, 'concreto', WHITE);
  caja(20.0, 21.0, 0, GT, 0.3, 1.5, 'concreto', WHITE);
  caja(23.6, X1, 0, GT, 0.02, 1.5, 'concreto', WHITE);
  for (let y = 0.6; y < 3.6; y += 0.6) {
    pano('frente', 6.7, 8.1, y, y + 0.02, 0.285, 'liso', JOINT);
    pano('frente', 12.7, 13.8, y, y + 0.02, 0.285, 'liso', JOINT);
    pano('frente', 20, 21, y, y + 0.02, 0.285, 'liso', JOINT);
    pano('izq', 1.5, 7, y, y + 0.02, 12.385, 'liso', JOINT);
  }

  // dark entrance platform with a step
  caja(0.6, 6.7, 0, 0.3, 0.05, 0.8, 'concreto', 0x4b4d4e);
  caja(5.7, 6.7, 0, 0.3, 0.8, 3, 'concreto', 0x4b4d4e);
  caja(0.6, 8.1, 0, 0.15, -0.35, 0.05, 'concreto', 0x5b5d5e);
  caja(13.8, 20, 0, 0.18, 0.5, 1.5, 'concreto', 0x4b4d4e);
  caja(21, 23.6, 0, 0.18, 0.5, 1.5, 'concreto', 0x4b4d4e);

  // Segway shop
  caja(0.6, 5.7, 2.6, 3.6, 0.6, 0.8, 'liso', DARK);
  aviso('frente', 3.1, 5.5, 2.72, 3.48, 0.58, 'SEGWAY', {fondo: DARK, tinta: 0xffffff});
  // white swoosh on the fascia
  const sw = [[0.65, 3.55, 3.25], [1.2, 3.54, 3.2], [1.7, 3.45, 3.05], [2.1, 3.25, 2.82], [2.35, 2.98, 2.62]];
  for (let i = 0; i < sw.length - 1; i++) {
    const p = sw[i], q = sw[i + 1];
    cuad([p[0], p[2], 0.58], [q[0], q[2], 0.58], [q[0], q[1], 0.58], [p[0], p[1], 0.58], 'liso', 0xe6e6e2);
  }
  ventana('frente', 0.6, 4.5, 0.3, 2.6, 0.78, {vidrio: 0x2f3b3e, marco: 0xb9bcbb, nx: 2});
  ventana('frente', 4.5, 5.7, 0.3, 2.6, 0.78, {vidrio: 0x3d4a4c, marco: 0xb9bcbb, nx: 2});
  caja(5.04, 5.07, 1.1, 1.7, 0.66, 0.78, 'metal', 0xd5d7d6);
  aviso('frente', 0.68, 2.5, 0.38, 0.8, 0.7, 'Segway.Center', {fondo: 0x151617, tinta: 0xffffff});
  aviso('frente', 2.62, 4.42, 0.38, 0.8, 0.7, 'SEGWAY', {fondo: 0x151617, tinta: 0xd98a3a});
  pano('frente', 0.75, 1.1, 1.3, 1.5, 0.7, 'liso', 0xd77a32);
  pano('frente', 0.75, 1.1, 1.05, 1.25, 0.7, 'liso', 0xd9dcdc);
  pano('frente', 4.15, 4.38, 1.7, 1.93, 0.7, 'liso', 0x49a9c4);
  pano('frente', 4.15, 4.38, 1.35, 1.58, 0.7, 'liso', 0x55a65a);

  // office entrance and street number
  ventana('frente', 5.75, 6.65, 0.3, 2.7, 2.98, {vidrio: 0x3c4749, marco: 0x9b9e9d});
  aviso('frente', 7.05, 7.8, 2.72, 3.02, 0.27, 'Cra. 14', {fondo: WHITE, tinta: 0x222222});
  aviso('frente', 7.05, 7.8, 2.4, 2.7, 0.27, '81 - 19', {fondo: WHITE, tinta: 0x222222});

  // recessed garage
  pano('frente', 8.2, 11.4, 0, 2.7, 6.97, 'metal', 0x3a2922);
  for (let y = 0.12; y < 2.65; y += 0.2) caja(8.2, 11.4, y, y + 0.06, 6.92, 7, 'metal', 0x513a30);
  caja(8.1, 11.5, 2.7, 2.82, 6.88, 7, 'metal', 0x2d2320);
  aviso('frente', 9.5, 10.1, 1.9, 2.1, 6.9, 'GARAJE', {fondo: 0xb99a45, tinta: 0x222222});
  ventana('izq', 2.4, 5.2, 0.3, 2.9, 12.38, {vidrio: 0x344043, marco: 0x5c6060, nx: 2});

  // right-hand shopfronts
  ventana('frente', 13.85, 19.95, 0.18, 2.7, 1.48, {vidrio: 0x55666a, marco: 0xaeb2b0, nx: 4});
  pano('frente', 13.85, 19.95, 2.7, 3.6, 1.47, 'liso', 0x3b3c3a);
  for (let y = 2.75; y < 3.55; y += 0.16) caja(13.85, 19.95, y, y + 0.05, 1.38, 1.5, 'metal', 0x74756f);
  for (let i = 1; i < 4; i++) {
    const x = 13.85 + i * 6.1 / 4;
    caja(x - 0.03, x + 0.03, 2.7, 3.6, 1.35, 1.5, 'metal', 0xaeb2b0);
  }
  caja(16.78, 16.81, 1.0, 1.7, 1.34, 1.48, 'metal', 0xd5d7d6);
  caja(16.99, 17.02, 1.0, 1.7, 1.34, 1.48, 'metal', 0xd5d7d6);
  ventana('frente', 21.05, 23.55, 0.18, 2.7, 1.48, {vidrio: 0x2f393c, marco: 0x2a2b2c, nx: 3});
  caja(21, 23.6, 2.7, 3.6, 1.2, 1.5, 'liso', DARK);

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y = BASE + 0.4 + f * PITCH;
    rejilla(1.5, 22.8, y, y + 1.5, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: GLASS2, marco: ALU, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 3, 7, 1, 2.6, D, {vidrio: GLASS2, marco: ALU, nx: 3});
  ventana('fondo', 17, 21, 1, 2.6, D, {vidrio: GLASS2, marco: ALU, nx: 3});
  pano('fondo', 11, 12.2, 0, 2.3, D + 0.02, 'metal', 0x5d6060);
}
