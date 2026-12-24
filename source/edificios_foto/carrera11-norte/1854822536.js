export const medidas = { ancho: 28.2, fondo: 22.4, alto: 29 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8623f, BR2 = 0x95533a, RED = 0x97393a, RED2 = 0x86302f;
  const CON = 0xa09c90, ALU = 0xb9bab4, DARK = 0x3c4144, GL = 0x55656c, GREEN = 0x64796d, ROOF = 0x77736c;
  const PB = 3.6, H = 3.0, N = 6, EAVE = 22.6, TOP = 24;

  // Generic oblique wall; s runs left to right seen from outside, o = outward offset
  function muro(ax, az, bx, bz) {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L, nx = dz, nz = -dx;
    const P = (s, y, o) => [ax + dx * s + nx * o, y, az + dz * s + nz * o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
    const lado = (s, y0, y1, o0, o1, m, c) =>
      cuad(P(s, y0, o0), P(s, y0, o1), P(s, y1, o1), P(s, y1, o0), m, c);
    const plano = (s0, s1, y, o0, o1, m, c) =>
      cuad(P(s0, y, o1), P(s1, y, o1), P(s1, y, o0), P(s0, y, o0), m, c);
    const box = (s0, s1, y0, y1, o0, o1, m, c) => {
      q(s0, s1, y0, y1, o1, m, c);
      lado(s0, y0, y1, o0, o1, m, c);
      lado(s1, y0, y1, o0, o1, m, c);
      plano(s0, s1, y1, o0, o1, m, c);
      plano(s0, s1, y0, o0, o1, m, c);
    };
    const win = (s0, s1, y0, y1, n, k, o, vid) => {
      box(s0, s1, y0, y1, o, o + 0.05, 'metal', ALU);
      q(s0 + 0.07, s1 - 0.07, y0 + 0.07, y1 - 0.07, o + 0.07, 'vidrio', vid);
      for (let i = 1; i < n; i++) {
        const s = s0 + (s1 - s0) * i / n;
        q(s - 0.03, s + 0.03, y0, y1, o + 0.09, 'metal', ALU);
      }
      for (let j = 1; j < k; j++) {
        const y = y0 + (y1 - y0) * j / k;
        q(s0, s1, y - 0.03, y + 0.03, o + 0.09, 'metal', ALU);
      }
    };
    return { L, P, q, lado, plano, box, win };
  }

  const ch = muro(26.6, 0, 27.61, 2.48);
  const ob = muro(27.61, 2.48, 0, 21.67);
  const zOb = x => 2.48 + (27.61 - x) * 0.695;

  // ---------- Massing ----------
  caja(0.3, 17, 0, 21.8, 0.9, 7.3, 'concreto', CON);          // inner core
  pano('frente', 0, 4.5, 0, EAVE, 0.6, 'ladrillo', BR);       // left wing
  caja(4.5, 11, 0, 25.6, 0.4, 7, 'ladrillo', BR);             // stair tower
  pano('der', 0.4, 7, TOP, 25.6, 11.02, 'liso', RED);
  pano('der', 0, 0.6, 0, TOP, 11, 'ladrillo', BR);
  pano('izq', 0, 0.6, 0, TOP, 11, 'ladrillo', BR);
  pano('frente', 11, 26.6, 0, 20.2, 0, 'ladrillo', BR);       // front, right body
  pano('izq', 0.6, 21.67, 0, EAVE, 0, 'ladrillo', BR);        // left side

  // Red crown on the front
  cuad([11, 20.2, 0], [26.6, 20.2, 0], [26.6, EAVE, 0], [11, EAVE, 0], 'liso', RED);
  cuad([11, EAVE, 0], [26.6, EAVE, 0], [23.2, TOP, 0], [11, TOP, 0], 'liso', RED);
  cuad([0, EAVE, 0.6], [4.5, EAVE, 0.6], [4.5, TOP, 0.6], [2.5, TOP, 0.6], 'liso', RED);

  // Chamfered corner
  ch.q(0, ch.L, 0, 21.2, 0, 'ladrillo', BR);
  ch.q(0, ch.L, 21.2, EAVE, 0, 'liso', RED);
  ch.box(0.05, 1.15, 0, EAVE, 0, 0.15, 'concreto', CON);

  // Oblique facade: upper wall and recessed ground floor
  ob.q(0, ob.L, PB, 21.4, 0, 'ladrillo', BR);
  ob.q(0, ob.L, 21.4, EAVE, 0, 'liso', RED);
  ob.q(0, 8, 0, PB, 0, 'ladrillo', BR);
  ob.q(21, ob.L, 0, PB, 0, 'ladrillo', BR);
  ob.q(8, 21, 0, PB, -1.6, 'ladrillo', BR2);
  ob.lado(8, 0, PB, -1.6, 0, 'ladrillo', BR2);
  ob.lado(21, 0, PB, -1.6, 0, 'ladrillo', BR2);
  ob.plano(8, 21, PB, -1.6, 0, 'concreto', CON);

  // ---------- Roof ----------
  const zi = x => (23.2 - x) * 0.695;
  const B = [26.6, EAVE, 0], C = [27.61, EAVE, 2.48], F = [23.2, TOP, 0];
  // grey triangular skylight at the corner
  cuad(B, C, F, [(B[0] + F[0]) / 2, (EAVE + TOP) / 2, 0], 'vidrio', 0x899398);
  // sloped red skirts
  cuad(C, [0, EAVE, 21.67], [2.5, TOP, zi(2.5)], F, 'liso', RED);
  cuad([0, EAVE, 21.67], [0, EAVE, 0.6], [2.5, TOP, 0.6], [2.5, TOP, zi(2.5)], 'liso', RED2);
  // flat top
  cuad([2.5, TOP, 0.6], [11, TOP, 0.6], [11, TOP, zi(11)], [2.5, TOP, zi(2.5)], 'concreto', ROOF);
  cuad([11, TOP, 0], F, [11, TOP, zi(11)], [11, TOP, zi(11) / 2], 'concreto', ROOF);
  // tower coping
  caja(4.4, 11.1, 25.6, 25.75, 0.3, 7.1, 'concreto', RED2);
  // machine room, masts, dish
  caja(12, 15.4, TOP, 26, 1.4, 4.8, 'liso', RED);
  caja(11.9, 15.5, 26, 26.12, 1.3, 4.9, 'concreto', ROOF);
  caja(17.4, 17.47, TOP, 29, 1.2, 1.27, 'metal', DARK);
  caja(5.2, 5.5, 25.75, 27.9, 1.2, 1.5, 'metal', 0xd8d8d4);
  caja(6.3, 6.38, 25.75, 28.4, 2, 2.08, 'metal', ALU);
  caja(7.6, 7.68, 25.75, 27.2, 1.4, 1.48, 'metal', ALU);
  caja(4.9, 4.98, 25.75, 27.2, 4, 4.08, 'metal', ALU);
  caja(12.6, 12.7, 26.12, 27.1, 2, 2.1, 'metal', DARK);
  caja(12.25, 13.05, 26.7, 27.3, 1.88, 2, 'metal', DARK);
  caja(13.4, 13.46, 26.12, 27, 1.7, 1.76, 'metal', ALU);
  caja(15, 15.06, 26.12, 27, 1.7, 1.76, 'metal', ALU);
  caja(13.4, 15.06, 26.95, 27.01, 1.7, 1.76, 'metal', ALU);

  // ---------- Upper storeys ----------
  const op = { vidrio: GL, marco: ALU };
  for (let f = 0; f < N; f++) {
    const y = PB + f * H, a = y + 0.85, b = y + 2.4;

    // front: left wing, stair tower slits, group of three, single near corner
    ventana('frente', 1, 3.4, a, b, 0.6, { vidrio: GL, marco: 0xdcdcd6, nx: 2 });
    for (let i = 0; i < 3; i++) {
      const x = 5.9 + i * 0.95;
      ventana('frente', x, x + 0.55, a - 0.1 + i * 0.15, b - 0.1 + i * 0.15, 0.4, op);
    }
    for (let i = 0; i < 3; i++) {
      const x = 13.8 + i * 2.2;
      ventana('frente', x, x + 1.5, a, b, 0, { vidrio: GL, marco: ALU, nx: 2 });
    }
    ventana('frente', 22.8, 24.3, a - 0.1, b + 0.15, 0, { vidrio: GL, marco: DARK, nx: 2 });

    // chamfer slit
    ch.win(1.65, 2.3, a, b, 1, 1, 0, GL);

    // oblique side: three windows, then the far bay
    for (let i = 0; i < 3; i++) {
      const s = 1.3 + i * 2.15;
      ob.win(s, s + 1.55, a, b, 2, 1, 0, GL);
    }
    ob.win(22, 23.2, a, b, 1, 1, 0, GL);
    ob.win(24.6, 26.2, a, b, 2, 1, 0, GL);
    ob.win(26.7, 28.3, a, b, 2, 1, 0, GL);
    ob.win(29.7, 31.1, a, b, 1, 1, 0, GL);

    // left side: ribbon of nine panes between pale posts
    const z0 = 1.8, paso = 2.1;
    pano('izq', z0, z0 + 9 * paso, a, b, -0.0 + 0.0, 'liso', 0xd2cfc5);
    caja(-0.02, 0.1, a, b, z0, z0 + 9 * paso, 'liso', 0xd2cfc5);
    for (let i = 0; i < 9; i++) {
      const z = z0 + i * paso;
      ventana('izq', z + 0.13, z + paso - 0.13, a + 0.03, b - 0.03, -0.02,
        { vidrio: 0x46545a, marco: 0x62686a, grosor: 0.05, nx: i % 3 === 1 ? 2 : 1 });
    }
  }
  // extra windows in the high part
  ventana('frente', 11.8, 13.2, 22, 23.4, 0, op);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 5.9 + i * 0.95, 6.45 + i * 0.95, 22.7 + i * 0.15, 24.1 + i * 0.15, 0.4, op);
  }

  // ---------- Curtain wall between brick piers ----------
  ob.box(8, 9, PB, EAVE, 0, 0.5, 'ladrillo', BR2);
  ob.box(20, 21, PB, EAVE, 0, 0.5, 'ladrillo', BR2);
  ob.box(9, 20, PB, 21.6, 0, 0.25, 'metal', 0x7d8583);
  const cols = 5, filas = 12, cw = 11 / cols, chh = (21.6 - PB) / filas;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < filas; j++) {
      ob.q(9 + i * cw + 0.05, 9 + (i + 1) * cw - 0.05,
        PB + j * chh + 0.05, PB + (j + 1) * chh - 0.05, 0.28,
        'vidrio', j % 2 === 0 ? 0x566b60 : GREEN);
    }
  }
  for (let i = 0; i <= cols; i++) {
    const s = Math.min(19.92, Math.max(9.08, 9 + i * cw));
    ob.box(s - 0.05, s + 0.05, PB, 21.6, 0.25, 0.38, 'metal', 0xa9afaa);
  }

  // ---------- Ground floor ----------
  // oblique side: porch with red columns and shopfronts
  for (let i = 0; i < 4; i++) {
    const s = 8.1 + i * 4.13;
    ob.box(s, s + 0.4, 0, PB, -0.45, -0.05, 'liso', RED2);
  }
  for (let i = 0; i < 4; i++) {
    const s = 8.6 + i * 3.05;
    ob.win(s, s + 2.7, i === 2 ? 0.05 : 0.5, 2.9, 3, 2, -1.6, GL);
  }
  ob.win(1.4, 3.8, 0.9, 2.7, 2, 1, 0, GL);
  ob.win(4.7, 7.1, 0.9, 2.7, 2, 1, 0, GL);
  ob.win(22.4, 24.8, 0.9, 2.7, 2, 1, 0, GL);
  ob.box(26, 29, 0, 2.7, 0, 0.06, 'metal', 0x4b5150);

  // front: entrance beside the tower and wide windows
  ventana('frente', 1, 3.6, 0.9, 2.7, 0.6, { vidrio: GL, marco: ALU, nx: 2 });
  ventana('frente', 6, 9.4, 0.05, 2.7, 0.4, { vidrio: GL, marco: DARK, nx: 4 });
  caja(5.6, 9.8, 2.85, 3.05, -0.6, 0.4, 'concreto', CON);
  for (let i = 0; i < 4; i++) {
    const x = 12.4 + i * 3.2;
    ventana('frente', x, x + 2.5, 0.8, 2.8, 0, { vidrio: GL, marco: ALU, nx: 2 });
  }

  // left side, ground: windows largely hidden by the neighbouring wall
  for (let i = 0; i < 5; i++) {
    const z = 2.2 + i * 3.6;
    ventana('izq', z, z + 2.4, 1, 2.6, 0, { vidrio: GL, marco: ALU, nx: 2 });
  }
}
