export const medidas = { ancho: 12, fondo: 23.5, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xbc8063, BRICK2 = 0x9c5a42, CREAM = 0xd6c6a6, GREY = 0x5b5c5e;
  const DARK = 0x26262a, RED = 0x8c2b2a, GLASS = 0x7fa8a3, WOOD = 0x3d2a24;
  const PB = 3.3, H = 2.7, N = 6, TOP = PB + H * N, ZB = 20;
  const cen = [2.4, 5.8, 9.8];

  // ---------- main volumes ----------
  caja(0.06, 11.94, 0, PB, 2.2, ZB, 'concreto', GREY);
  caja(0.06, 11.94, PB, TOP, 0.25, ZB, 'concreto', GREY);
  caja(0, 12, PB, TOP, 0, 0.25, 'ladrillo', BRICK);
  // right party wall in brick
  pano('der', 0.25, ZB, PB, TOP, 11.97, 'ladrillo', 0xa8745c);
  // low rear volume
  caja(0.06, 11.94, 0, 3.1, ZB, 23.5, 'concreto', 0x8d8780);
  techo(0.06, 11.94, ZB, 23.5, 3.12, 'concreto', 0x77736d);
  // soffit of the overhanging upper floors
  cuad([0, PB - 0.01, 0], [12, PB - 0.01, 0], [12, PB - 0.01, 2.25], [0, PB - 0.01, 2.25], 'liso', 0xb9ad95);

  // ---------- parapet, cornice and roof ----------
  caja(0, 12, TOP, 20.1, 0, 0.25, 'ladrillo', BRICK);
  caja(0.06, 0.26, TOP, 20.1, 0.25, ZB, 'concreto', GREY);
  caja(11.74, 11.94, TOP, 20.1, 0.25, ZB, 'concreto', 0x8a7468);
  caja(0.26, 11.74, TOP, 20.1, ZB - 0.2, ZB, 'concreto', GREY);
  caja(0, 12, 20.1, 20.25, -0.16, 0.32, 'concreto', 0x94775a);
  cuad([0, 20.1, -0.16], [12, 20.1, -0.16], [12, 20.1, 0], [0, 20.1, 0], 'concreto', 0x7d654d);
  techo(0.26, 11.74, 0.25, ZB - 0.2, TOP + 0.03, 'concreto', 0x7c7a76);
  caja(4.2, 7.6, TOP, 22.2, 12, 16, 'concreto', 0x99938a);
  pano('frente', 5.4, 6.3, TOP + 0.05, 21.6, 11.98, 'metal', 0x55585a);
  caja(8.3, 10.3, TOP, 21.1, 13, 15, 'liso', 0x6d7680);
  baranda('frente', 0.3, 4.2, 20.25, 0.1, {alto: 0.6, color: 0x77797b, cada: 0.65});

  // ---------- upper facade ----------
  caja(0, 12, PB - 0.05, PB + 0.27, -0.14, 0.02, 'concreto', CREAM);
  cuad([0, PB - 0.05, -0.14], [12, PB - 0.05, -0.14], [12, PB - 0.05, 0.02], [0, PB - 0.05, 0.02], 'concreto', CREAM);

  const pilastra = (x) => {
    const w = 0.12;
    caja(x - w, x + w, PB + 0.27, 20.1, -0.1, 0.02, 'concreto', CREAM);
    // flared foot
    caja(x - w - 0.06, x + w + 0.06, PB + 0.27, PB + 0.55, -0.2, 0.02, 'concreto', CREAM);
    inclinado(x - w - 0.06, x + w + 0.06, PB + 0.55, -0.2, PB + 0.95, -0.1, 'concreto', CREAM);
  };
  pilastra(0.2);
  pilastra(11.8);
  for (const c of cen) {
    pilastra(c - 0.95);
    pilastra(c + 0.95);
    for (let f = 0; f < N; f++) {
      const y = PB + f * H;
      ventana('frente', c - 0.72, c + 0.72, y + 0.8, y + 2.2, 0,
        {vidrio: GLASS, marco: 0xd9d6c8, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
      caja(c - 0.83, c + 0.83, y + 0.66, y + 0.8, -0.1, 0.02, 'concreto', CREAM);
      caja(c - 0.83, c + 0.83, y + 2.2, y + 2.32, -0.06, 0.02, 'concreto', CREAM);
    }
  }

  // ---------- vertical HOTEL blade sign, left corner ----------
  caja(0.02, 0.14, 14.1, 19.3, -0.8, 0.02, 'metal', 0x4b3a38);
  const V = ['H', 'O', 'T', 'E', 'L'];
  for (let i = 0; i < 5; i++) {
    const y1 = 19.2 - i * 1.0;
    aviso('izq', -0.76, -0.12, y1 - 0.98, y1, 0.01, V[i], {fondo: 0x4b3a38, tinta: 0xf0dcd0});
    aviso('der', -0.76, -0.12, y1 - 0.98, y1, 0.15, V[i], {fondo: 0x4b3a38, tinta: 0xf0dcd0});
  }

  // ---------- ground floor ----------
  caja(0, 0.4, 0, PB, 0.1, 2.25, 'concreto', 0xc9c3b6);
  caja(0.4, 4.0, 2.9, PB, 0.5, 2.25, 'ladrillo', BRICK2);
  cuad([0.4, 2.9, 0.5], [4, 2.9, 0.5], [4, 2.9, 1.25], [0.4, 2.9, 1.25], 'liso', 0x6b4a3e);
  // garage door with diagonal planks in a chevron
  caja(0.4, 4.0, 0, 2.95, 1.2, 2.25, 'liso', WOOD);
  const zp = 1.17, xm = 2.2, hw = 1.75, sl = 0.75;
  for (let k = -4; k < 11; k++) {
    const b = k * 0.28 + 0.1;
    const t0 = Math.max(0, (0.06 - b) / sl);
    const t1 = Math.min(hw, (2.8 - b) / sl);
    if (t1 - t0 < 0.1) continue;
    for (const s of [-1, 1]) {
      const xa = xm + s * t0, xb = xm + s * t1;
      const ya = b + sl * t0, yb = b + sl * t1;
      cuad([xa, ya, zp], [xb, yb, zp], [xb, yb + 0.07, zp], [xa, ya + 0.07, zp], 'liso', 0x6b4b3e);
    }
  }
  caja(xm - 0.04, xm + 0.04, 0, 2.9, 1.14, 1.22, 'liso', 0x241815);
  caja(0.4, 0.5, 0, 2.9, 1.12, 1.22, 'liso', 0x241815);
  caja(3.9, 4.0, 0, 2.9, 1.12, 1.22, 'liso', 0x241815);
  aviso('frente', 0.95, 1.4, 1.65, 2.15, 1.13, 'P', {fondo: 0xe8e8e4, tinta: 0x222222});
  caja(0.93, 1.42, 1.63, 2.17, 1.14, 1.21, 'metal', 0xbbbbbb);

  // brick pier with plaques
  caja(4.0, 6.0, 0, PB, 0.45, 2.25, 'ladrillo', BRICK2);
  caja(4.45, 5.65, 2.2, 2.6, 0.4, 0.47, 'liso', 0xd8d2c2);
  aviso('frente', 4.47, 5.63, 2.22, 2.58, 0.39, 'Pia di Pasta', {fondo: 0xd8d2c2, tinta: 0x3a2d28});
  caja(4.45, 5.65, 1.55, 2.1, 0.4, 0.47, 'metal', 0xa9a79f);
  aviso('frente', 4.47, 5.63, 1.57, 2.08, 0.39, 'Real', {fondo: 0xb4b1a8, tinta: 0x4a4540});

  // recessed glazed entrance
  caja(6.0, 7.9, 2.8, PB, 0.5, 2.25, 'liso', DARK);
  cuad([6, 2.8, 0.5], [7.9, 2.8, 0.5], [7.9, 2.8, 2.25], [6, 2.8, 2.25], 'liso', 0x3a3634);
  ventana('frente', 6.05, 7.85, 0.08, 2.75, 2.18,
    {vidrio: 0x34403f, marco: 0x1d1d20, grosor: 0.09, saliente: 0.05, nx: 2, ny: 1});
  caja(6.0, 7.9, 0, 0.08, 0.6, 2.25, 'concreto', 0x8c8077);
  caja(6.88, 6.92, 0.9, 1.5, 2.06, 2.2, 'metal', 0xc0c0c0);
  caja(7.02, 7.06, 0.9, 1.5, 2.06, 2.2, 'metal', 0xc0c0c0);

  // restaurant front with red lattice
  caja(7.9, 8.3, 0, PB, 0.45, 2.25, 'ladrillo', BRICK2);
  caja(11.65, 12, 0, PB, 0.1, 2.25, 'ladrillo', BRICK2);
  caja(8.3, 11.65, 0, 0.65, 0.55, 2.25, 'ladrillo', BRICK2);
  caja(8.3, 11.65, 2.6, PB, 0.55, 2.25, 'liso', RED);
  caja(8.3, 11.65, 0.65, 2.6, 0.75, 2.25, 'liso', 0x2a2020);
  pano('frente', 8.3, 11.65, 0.65, 2.6, 0.72, 'vidrio', 0x4a5250);
  for (let i = 0; i <= 10; i++) {
    const x = 8.3 + i * 0.329, w = i % 5 === 0 ? 0.06 : 0.03;
    caja(Math.max(8.3, x - w), Math.min(11.65, x + w), 0.65, 2.6, 0.58, 0.76, 'liso', RED);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 0.65 + j * 0.38;
    caja(8.3, 11.65, y, y + 0.05, 0.6, 0.76, 'liso', RED);
  }

  // ---------- entrance canopy with HOTEL ETOH letters ----------
  const cx0 = 5.3, cx1 = 11.7, cy0 = 2.95, cy1 = 3.17;
  caja(cx0, cx1, cy0, cy1, -1.4, 0.6, 'metal', DARK);
  cuad([cx0, cy0, -1.4], [cx1, cy0, -1.4], [cx1, cy0, 0.6], [cx0, cy0, 0.6], 'metal', 0x35353a);
  for (const x of [5.5, 8.5, 11.5]) {
    cuad([x - 0.02, cy1, -1.1], [x + 0.02, cy1, -1.1], [x + 0.02, 4.3, 0.01], [x - 0.02, 4.3, 0.01], 'metal', 0x3a3a3e);
  }
  const LH = 0.6, LW = 0.42, S = 0.1, z0 = -1.36, z1 = -1.26;
  const trazos = {
    H: [[0, S, 0, LH], [LW - S, LW, 0, LH], [S, LW - S, 0.25, 0.35]],
    O: [[0, S, 0, LH], [LW - S, LW, 0, LH], [S, LW - S, 0, S], [S, LW - S, LH - S, LH]],
    T: [[LW / 2 - S / 2, LW / 2 + S / 2, 0, LH - S], [0, LW, LH - S, LH]],
    E: [[0, S, 0, LH], [S, LW, 0, S], [S, LW - 0.06, 0.25, 0.35], [S, LW, LH - S, LH]],
    L: [[0, S, 0, LH], [S, LW, 0, S]]
  };
  const letras = (txt, x, color) => {
    for (let i = 0; i < txt.length; i++) {
      const o = x + i * 0.54;
      for (const t of trazos[txt[i]]) {
        caja(o + t[0], o + t[1], cy1 + t[2], cy1 + t[3], z0, z1, 'liso', color);
      }
    }
  };
  letras('HOTEL', 5.5, 0xf0eee6);
  letras('ETOH', 9.2, 0x3a2622);

  // ---------- back facade ----------
  for (const c of [2.4, 6, 9.6]) {
    for (let f = 0; f < N; f++) {
      const y = PB + f * H;
      ventana('fondo', c - 0.7, c + 0.7, y + 0.8, y + 2.2, ZB,
        {vidrio: GLASS, marco: 0xc9c6ba, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 2, 4, 1.0, 2.3, 23.5, {vidrio: 0x5f7674, marco: 0xb0aca2, nx: 2, ny: 1, saliente: 0});
  pano('fondo', 8, 9, 0, 2.2, 23.5, 'metal', 0x5c5f61);
}
