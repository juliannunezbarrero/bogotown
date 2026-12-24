export const medidas = { ancho: 27.1, fondo: 23.9, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xc6c9ca, PANEL2 = 0xb7bbbd, JUNTA = 0x7d8386, BEIGE = 0xaca08a, BEIGE2 = 0x8f8470;
  const MARCO = 0x2a333d, BANDA = 0x86a0b3, OSCURO = 0x24292c, MURO = 0xb9bbb9;
  const AZULES = [0x35527f, 0x3d5c8a, 0x2f4a75, 0x456693];
  const Y0 = 3.3, YP = 3.9, H = 3.15, TOP = 22.8, ZB = 23.4, ZW = 1.7;

  // bar attached to a wall plane, projecting d outward
  const barra = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // ---------- massing ----------
  caja(0.6, 26.8, 0, Y0, ZW, ZB, 'liso', MURO);
  caja(0.6, 26.8, Y0, 22.3, 3.3, ZB, 'concreto', BEIGE);
  caja(2.5, 10.4, Y0, TOP, 0.3, 3.3, 'liso', 0x3a4650);
  caja(10.4, 14.2, Y0, 23.0, 0.9, 3.3, 'liso', PANEL);
  caja(14.2, 17.0, Y0, 22.1, 1.7, 3.3, 'liso', 0x3a4650);
  caja(17.0, 24.9, Y0, TOP, 0.3, 3.3, 'liso', 0x3a4650);
  // end pylons, recessed glass strips and side fins
  caja(0.6, 2.5, 2.9, 23.4, 0, 1.6, 'liso', PANEL);
  caja(24.9, 26.8, 2.9, 23.4, 0, 1.6, 'liso', PANEL);
  caja(0.9, 2.5, Y0, 22.5, 1.6, 2.8, 'liso', 0x3a4650);
  caja(24.9, 26.5, Y0, 22.5, 1.6, 2.8, 'liso', 0x3a4650);
  caja(0.6, 2.5, 0, 23.2, 2.8, 3.3, 'liso', 0xd2d4d3);
  caja(24.9, 26.8, 0, 23.2, 2.8, 3.3, 'liso', 0xd2d4d3);

  // soffits of the overhanging upper floors
  const sofito = (x0, x1, y, z0, z1) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', 0x8c8f8e);
  sofito(2.5, 10.4, Y0 - 0.01, 0.2, ZW);
  sofito(17.0, 24.9, Y0 - 0.01, 0.2, ZW);
  sofito(0.6, 2.5, 2.89, 0, 1.6);
  sofito(24.9, 26.8, 2.89, 0, 1.6);

  // ---------- curtain walls ----------
  const filas = [[Y0, YP, 1]];
  for (let f = 0; f < 6; f++) {
    const y = YP + f * H;
    filas.push([y, y + 0.95, 0], [y + 0.95, y + 2.45, 0], [y + 2.45, y + H, 1]);
  }
  const cortina = (cara, xs, p, top) => {
    const s = cara === 'der' ? 1 : -1;
    const n = xs.length - 1;
    filas.forEach((r, j) => {
      const y1 = Math.min(r[1], top);
      if (y1 - r[0] < 0.05) return;
      for (let i = 0; i < n; i++) {
        const c = r[2] ? BANDA : AZULES[(i * 7 + j * 5 + ((i * j) % 3)) % 4];
        pano(cara, xs[i], xs[i + 1], r[0], y1, p + s * 0.03, 'vidrio', c);
      }
      barra(cara, xs[0], xs[n], r[0] - 0.02, r[0] + 0.02, p, 0.08, 'metal', MARCO);
    });
    barra(cara, xs[0], xs[n], top - 0.05, top, p, 0.09, 'metal', 0x59636b);
    for (let i = 0; i <= n; i++) {
      const a = Math.min(Math.max(xs[i], xs[0] + 0.02), xs[n] - 0.02);
      barra(cara, a - 0.02, a + 0.02, Y0, top, p, 0.1, 'metal', MARCO);
    }
  };
  const xsL = [2.5], xsR = [17.0];
  for (let i = 0; i <= 10; i++) xsL.push(2.95 + i * 0.745);
  for (let i = 0; i <= 10; i++) xsR.push(17.45 + i * 0.745);
  cortina('frente', xsL, 0.3, TOP);
  cortina('frente', xsR, 0.3, TOP);
  cortina('frente', [14.2, 15.5, 16.8, 17.0], 1.7, 22.1);
  cortina('izq', [0.3, 1.0, 1.7], 17.0, TOP);
  cortina('der', [0.3, 0.9], 10.4, TOP);
  cortina('izq', [1.6, 2.8], 0.9, 22.5);
  cortina('der', [1.6, 2.8], 26.5, 22.5);

  // tilted open sashes
  const abierta = (x0, x1, f, z, d) => {
    const y0 = YP + f * H + 0.97, y1 = y0 + 1.46;
    pano('frente', x0, x1, y0, y1, z - 0.05, 'liso', 0x141a22);
    cuad([x0, y0, z - d], [x1, y0, z - d], [x1, y1, z - 0.06], [x0, y1, z - 0.06], 'vidrio', 0x5b7698);
    cuad([x0, y0, z - d], [x0, y0 + 0.07, z - d], [x1, y0 + 0.07, z - d - 0.01], [x1, y0, z - d - 0.01], 'metal', 0x1b2026);
    cuad([x0, y0, z - 0.05], [x0, y0, z - d], [x0, y1, z - 0.06], [x0, y1, z - 0.05], 'metal', 0x1b2026);
    cuad([x1, y0, z - 0.05], [x1, y0, z - d], [x1, y1, z - 0.06], [x1, y1, z - 0.05], 'metal', 0x1b2026);
  };
  abierta(xsL[2], xsL[3], 1, 0.3, 0.38);
  abierta(xsR[2], xsR[3], 4, 0.3, 0.45);
  abierta(xsR[4], xsR[5], 4, 0.3, 0.45);
  abierta(xsR[5], xsR[6], 2, 0.3, 0.38);
  abierta(14.2, 15.5, 5, 1.7, 0.35);
  abierta(15.5, 16.8, 2, 1.7, 0.35);
  abierta(15.5, 16.8, 0, 1.7, 0.35);

  // for-sale notices on the glass
  aviso('frente', 8.2, 9.1, 8.2, 9.5, 0.19, 'VENTA / RENTA', { fondo: 0xe6e8ea, tinta: 0xa83240 });
  aviso('frente', 8.2, 8.85, 11.35, 12.4, 0.19, 'SE VENDE', { fondo: 0xd9d273, tinta: 0x2c2c2c });
  aviso('frente', 4.45, 5.1, 11.35, 12.4, 0.19, 'SE VENDE', { fondo: 0xd9d273, tinta: 0x2c2c2c });
  aviso('frente', 7.4, 8.1, 11.4, 11.65, 0.19, 'ARRIENDA', { fondo: 0xe6e8ea, tinta: 0x33507a });
  aviso('frente', 5.25, 6.05, 10.65, 10.9, 0.19, 'ARRIENDA', { fondo: 0xe6e8ea, tinta: 0x33507a });
  aviso('frente', 3.75, 4.4, 10.35, 10.8, 0.19, 'VENTA', { fondo: 0xc9d8e6, tinta: 0x33507a });

  // ---------- metal panel joints on pylons ----------
  const juntas = (cara, a0, a1, y0, y1, p, verticales, paso) => {
    for (let y = y0 + paso; y < y1 - 0.3; y += paso)
      pano(cara, a0, a1, y - 0.015, y + 0.015, p, 'liso', JUNTA);
    verticales.forEach(v => pano(cara, v - 0.013, v + 0.013, y0, y1, p, 'liso', JUNTA));
  };
  juntas('frente', 0.6, 2.5, 2.9, 23.4, -0.015, [1.55], 1.46);
  juntas('frente', 24.9, 26.8, 2.9, 23.4, -0.015, [25.85], 1.46);
  juntas('izq', 0, 1.6, 2.9, 23.4, 0.585, [0.8], 1.46);
  juntas('der', 0, 1.6, 2.9, 23.4, 26.815, [0.8], 1.46);
  juntas('frente', 10.4, 14.2, 4.1, 23.0, 0.885, [11.4], 1.45);
  juntas('der', 0.9, 1.7, 4.1, 23.0, 14.215, [], 1.45);
  // dark caps
  caja(0.6, 2.5, 23.4, 23.46, 0, 1.6, 'metal', 0x6b7073);
  caja(24.9, 26.8, 23.4, 23.46, 0, 1.6, 'metal', 0x6b7073);
  caja(10.4, 14.2, 23.0, 23.06, 0.9, 3.3, 'metal', 0x6b7073);

  // ---------- white canopy over the lobby ----------
  caja(9.9, 17.6, Y0, 4.1, -0.35, 0.3, 'liso', 0xd3d6d7);
  caja(10.4, 17.0, Y0, 4.1, 0.3, ZW, 'liso', 0xd3d6d7);
  sofito(9.9, 17.6, Y0 - 0.015, -0.35, ZW);
  for (let i = 1; i < 6; i++) {
    const x = 9.9 + i * 7.7 / 6;
    pano('frente', x - 0.013, x + 0.013, Y0, 4.1, -0.365, 'liso', JUNTA);
  }

  // ---------- ground floor ----------
  // louvre band above the openings
  pano('frente', 0.6, 26.8, 2.72, Y0, ZW - 0.02, 'metal', 0x6f6a5b);
  for (let i = 0; i < 5; i++)
    caja(1.5, 26.2, 2.74 + i * 0.11, 2.79 + i * 0.11, ZW - 0.08, ZW, 'metal', 0x9a937f);

  // shop to let
  ventana('frente', 1.5, 4.0, 0.08, 2.7, ZW, { vidrio: 0x34434a, marco: 0x4b5254, nx: 3 });
  aviso('frente', 2.0, 2.95, 1.45, 2.1, ZW - 0.09, 'SE ARRIENDA', { fondo: 0xeeeeee, tinta: 0xc02a2a });
  aviso('frente', 3.02, 3.95, 1.45, 2.1, ZW - 0.09, 'SE ARRIENDA', { fondo: 0xeeeeee, tinta: 0xc02a2a });
  // El Chocolo cafe
  ventana('frente', 4.8, 5.5, 0.08, 2.35, ZW, { vidrio: 0x3a3a34, marco: OSCURO });
  ventana('frente', 5.5, 6.6, 0.02, 2.35, ZW, { vidrio: 0x231c18, marco: OSCURO, nx: 2 });
  caja(4.8, 6.65, 2.33, 2.72, ZW - 0.14, ZW, 'liso', 0xd9603c);
  aviso('frente', 4.8, 6.65, 2.33, 2.72, ZW - 0.155, 'El Chócolo', { fondo: 0xd9603c, tinta: 0xfff4e4 });

  // slatted garage doors
  const garaje = (x0, x1) => {
    pano('frente', x0, x1, 0, 2.7, ZW - 0.02, 'metal', 0x15181a);
    for (let i = 0; i < 17; i++)
      caja(x0, x1, 0.06 + i * 0.155, 0.15 + i * 0.155, ZW - 0.07, ZW, 'metal', 0x303436);
    const m = (x0 + x1) / 2;
    [x0 + 0.04, m, x1 - 0.04].forEach(x =>
      caja(x - 0.04, x + 0.04, 0, 2.7, ZW - 0.1, ZW, 'metal', 0x1f2325));
    aviso('frente', x0 + 0.65, x0 + 1.1, 1.55, 1.85, ZW - 0.11, 'P', { fondo: 0xe8e8e8, tinta: 0x7a2a35 });
  };
  garaje(7.2, 10.4);
  garaje(17.5, 20.9);
  const parq = (x0, x1) => {
    caja(x0, x1, 2.83, 3.2, ZW - 0.18, ZW, 'metal', 0x2b2b22);
    aviso('frente', x0, x1, 2.83, 3.2, ZW - 0.195, 'Parqueadero Privado', { fondo: 0xe3cf4a, tinta: 0x26241a });
  };
  parq(7.8, 9.75);
  parq(18.5, 20.35);
  aviso('frente', 10.48, 10.72, 1.95, 2.25, ZW - 0.02, 'P', { fondo: 0xf0e4e4, tinta: 0xb03038 });

  // lobby glazing
  ventana('frente', 10.85, 13.0, 0.08, 2.7, ZW, { vidrio: 0x2d3b40, marco: 0x596063, nx: 2 });
  ventana('frente', 13.0, 15.0, 0.02, 2.7, ZW, { vidrio: 0x27343a, marco: 0x596063, nx: 2 });
  ventana('frente', 15.0, 17.15, 0.08, 2.7, ZW, { vidrio: 0x2d3b40, marco: 0x596063, nx: 2 });
  pano('frente', 10.95, 17.05, 1.62, 1.72, ZW - 0.07, 'liso', 0x9eaaad);
  aviso('frente', 13.5, 15.0, 2.86, 3.2, ZW - 0.095, '106 - 71', { fondo: 0x9a937f, tinta: 0x1e1e1e });

  // right-hand entrance and shop
  ventana('frente', 21.8, 23.4, 0.02, 2.7, ZW, { vidrio: 0x34434a, marco: 0x4b5254, nx: 2 });
  ventana('frente', 23.8, 26.2, 0.08, 2.7, ZW, { vidrio: 0x34434a, marco: 0x4b5254, nx: 3 });

  // pier joints
  [4.4, 6.9, 21.35, 23.6].forEach(x =>
    pano('frente', x - 0.012, x + 0.012, 0, 2.7, ZW - 0.015, 'liso', JUNTA));

  // ---------- stroke lettering ----------
  const F = {
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    '-': [[.1,.5,.9,.5]],
    C: [[0,0,0,1],[0,1,1,1],[0,0,1,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,0,1,1],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[0,1,1,1],[.5,0,.5,1]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    I: [[.5,0,.5,1]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],
    S: [[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],
    V: [[0,1,.5,0],[.5,0,1,1]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    '1': [[.5,0,.5,1],[.15,.8,.5,1]],
    '0': [[0,0,0,1],[0,1,1,1],[1,0,1,1],[0,0,1,0]],
    '6': [[0,0,0,1],[0,1,1,1],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]]
  };
  const letras = (txt, x, y, w, h, paso, t, z, col) => {
    for (let k = 0; k < txt.length; k++) {
      const g = F[txt[k]];
      if (!g) continue;
      const ox = x + k * paso;
      g.forEach(s => {
        let ax = ox + s[0] * w, ay = y + s[1] * h, bx = ox + s[2] * w, by = y + s[3] * h;
        const L = Math.hypot(bx - ax, by - ay);
        const ux = (bx - ax) / L * t / 2, uy = (by - ay) / L * t / 2;
        ax -= ux; ay -= uy; bx += ux; by += uy;
        cuad([ax - uy, ay + ux, z], [bx - uy, by + ux, z], [bx + uy, by - ux, z], [ax + uy, ay - ux, z], 'liso', col);
      });
    }
  };
  // rooftop sign: rails and blue letters
  caja(17.1, 24.85, 22.25, 22.3, 0.14, 0.3, 'metal', 0x2a3550);
  caja(17.1, 24.85, 22.7, 22.75, 0.14, 0.3, 'metal', 0x2a3550);
  letras('E-CONTAINERS', 17.25, 22.17, 0.42, 0.62, 0.64, 0.13, 0.13, 0x1d3fc0);
  letras('E-CONTAINERS', 17.27, 22.16, 0.42, 0.62, 0.64, 0.13, 0.17, 0x14246a);

  // lobby planter with the VIHARA 106 sign
  caja(10.9, 16.4, 0, 0.7, 0.0, 1.45, 'concreto', 0x7e8282);
  caja(11.0, 16.3, 0.7, 0.95, 0.1, 1.35, 'liso', 0x5f7a35);
  for (let i = 0; i < 13; i++) {
    const x = 11.05 + i * 0.4;
    caja(x, x + 0.3, 0.9, 1.05 + ((i * 5) % 4) * 0.04, 0.75, 1.25, 'liso', i % 3 ? 0x6d8a3c : 0x82964a);
  }
  caja(11.25, 16.1, 0.93, 1.02, 0.5, 0.58, 'metal', 0xd8d8d8);
  letras('VIHARA', 11.4, 1.06, 0.36, 0.55, 0.5, 0.11, 0.5, 0xf6f6f4);
  letras('106', 14.65, 1.06, 0.36, 0.55, 0.5, 0.11, 0.5, 0xf6f6f4);

  // ---------- party walls ----------
  for (let f = 0; f <= 6; f++) {
    const y = Y0 + f * H;
    pano('izq', 3.3, ZB, y - 0.03, y + 0.03, 0.585, 'liso', BEIGE2);
    pano('der', 3.3, ZB, y - 0.03, y + 0.03, 26.815, 'liso', BEIGE2);
    pano('fondo', 0.6, 26.8, y - 0.03, y + 0.03, ZB + 0.015, 'liso', BEIGE2);
  }

  // ---------- back ----------
  for (let f = 0; f < 6; f++) {
    const y = YP + f * H;
    rejilla(1.6, 25.8, y + 0.5, y + 2.3, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x3d5570, marco: 0x4b5254, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }
  ventana('fondo', 3, 6, 0.9, 2.5, ZB, { vidrio: 0x34434a, marco: 0x4b5254, nx: 3 });
  ventana('fondo', 20, 23, 0.9, 2.5, ZB, { vidrio: 0x34434a, marco: 0x4b5254, nx: 3 });
  pano('fondo', 12.6, 14.2, 0, 2.4, ZB + 0.02, 'metal', 0x4a5052);

  // ---------- roof ----------
  techo(0.8, 26.6, 3.3, ZB - 0.2, 22.32, 'concreto', 0x8d8b85);
  caja(0.6, 0.8, 22.3, 22.95, 3.3, ZB, 'concreto', BEIGE);
  caja(26.6, 26.8, 22.3, 22.95, 3.3, ZB, 'concreto', BEIGE);
  caja(0.8, 26.6, 22.3, 22.95, ZB - 0.2, ZB, 'concreto', BEIGE);
  caja(11.0, 16.2, 22.3, 24.5, 10, 15, 'concreto', 0xa59c8b);
  techo(10.95, 16.25, 9.95, 15.05, 24.52, 'concreto', 0x85837d);
  pano('frente', 12.2, 13.1, 22.35, 24.3, 9.98, 'metal', 0x555b5e);
  caja(5, 6.6, 22.3, 23.3, 14, 15.6, 'metal', 0x9ea3a4);
  caja(20, 21.6, 22.3, 23.3, 14, 15.6, 'metal', 0x9ea3a4);
  // roof-edge planting near the left party wall
  for (let i = 0; i < 3; i++)
    caja(0.85, 1.7, 22.3, 23.35 + (i % 2) * 0.25, 5 + i * 1.1, 6 + i * 1.1, 'liso', 0x4f6638);

  // flagpole and yellow flag
  caja(11.36, 11.44, 23.0, 27.6, 1.6, 1.68, 'metal', 0x6a6e70);
  const by = [27.45, 27.3, 26.95, 26.75], bz = [1.64, 1.5, 1.75, 1.6];
  for (let i = 0; i < 3; i++) {
    const x0 = 11.42 + i * 0.75, x1 = x0 + 0.75;
    cuad([x0, by[i] - 1.25, bz[i]], [x1, by[i + 1] - 1.25, bz[i + 1]], [x1, by[i + 1], bz[i + 1]], [x0, by[i], bz[i]], 'liso', i % 2 ? 0xc9ae3c : 0xd8bf4a);
  }
}
