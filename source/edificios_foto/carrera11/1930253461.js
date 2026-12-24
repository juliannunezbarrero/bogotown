export const medidas = { ancho: 20.9, fondo: 16.9, alto: 16 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9c9da5, MURO2 = 0xa6a7ad, GRIS = 0x606268, OSC = 0x48494d;
  const MARCO = 0xd8dad8, VID = 0x8b9ba3, SOF = 0xc4c2bd, PIEDRA = 0x7c6350;
  const ORO = 0x9b8558, ZOC = 0x7e8f98, PISO = 0x8d5a4a, BLANCO = 0xe4e4e0;
  const XL = 0.5, XR = 18.6, S = 3.7, T = 12.9, H = 2.7, P = 0.8;
  const sills = [4.8, 7.5, 10.2], ALTO = 1.6;

  // box with a visible underside
  const solido = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // window split into unequal panes
  const partida = (cara, a0, a1, y0, y1, p, cortes, vidrio) => {
    let a = a0;
    for (const f of cortes) {
      const b = a + (a1 - a0) * f;
      ventana(cara, a, b, y0, y1, p, { vidrio: vidrio || VID, marco: MARCO, grosor: 0.06 });
      a = b;
    }
  };

  // ---------- Main volumes ----------
  caja(XL, XR, S, T, 0, 12.8, 'liso', MURO);
  caja(1.3, XR, 0, S, 1, 12.8, 'liso', PIEDRA);
  caja(9.2, XR, 0, T, 12.8, 13.3, 'liso', MURO);
  caja(1.15, 9.2, 0, T, 12.8, 16.75, 'liso', MURO);
  caja(XR, 20.8, 0, 15.2, 0.8, 13.3, 'liso', MURO2);
  // soffits of the overhang
  cuad([XL, S - 0.01, 0], [XR, S - 0.01, 0], [XR, S - 0.01, 1], [XL, S - 0.01, 1], 'liso', SOF);
  cuad([XL, S - 0.01, 1], [1.3, S - 0.01, 1], [1.3, S - 0.01, 12.8], [XL, S - 0.01, 12.8], 'liso', SOF);

  // ---------- Raised base, steps and planters ----------
  caja(XL, XR, 0, P, 0, 1, 'liso', PISO);
  caja(XL, 1.3, 0, P, 1, 12.8, 'liso', PISO);
  const base = [[XL, 1.2], [4.0, 10.8], [13.2, XR]];
  for (const [a, b] of base) {
    caja(a, b, 0, P - 0.1, -1.2, 0, 'liso', ZOC);
    caja(a, b, P - 0.1, P, -1.24, 0, 'concreto', 0x857a6c);
  }
  for (const [a, b] of [[1.2, 4.0], [10.8, 13.2]]) {
    for (let i = 0; i < 4; i++) {
      caja(a, b, 0.2 * i, 0.2 * (i + 1), -1.2 + 0.3 * i, 0, 'concreto', 0x8a8174);
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = 4.15 + i * 1.65;
    caja(a, a + 1.5, P, P + 0.42, -1.15, -0.7, 'liso', 0x87969f);
    techo(a + 0.06, a + 1.44, -1.09, -0.76, P + 0.43, 'liso', 0x4b5a35);
  }
  baranda('frente', 13.3, 18.5, P, -1.12, { alto: 0.95, color: 0x25272a, cada: 0.6 });

  // ---------- Projecting front parapets with chamfered ends ----------
  const antepecho = (x0, x1, y0, y1) => {
    const d = -0.7, c = 0.28;
    const f0 = x0 + c, f1 = x1 - c;
    cuad([f0, y0, d], [f1, y0, d], [f1, y1, d], [f0, y1, d], 'liso', GRIS);
    cuad([x0, y0, 0], [f0, y0, d], [f0, y1, d], [x0, y1, 0], 'liso', 0x55575c);
    cuad([f1, y0, d], [x1, y0, 0], [x1, y1, 0], [f1, y1, d], 'liso', 0x55575c);
    cuad([x0, y0, 0], [x1, y0, 0], [f1, y0, d], [f0, y0, d], 'liso', 0x505257);
    cuad([x0, y1, 0], [x1, y1, 0], [f1, y1, d], [f0, y1, d], 'liso', OSC);
    solido(f0 - 0.04, f1 + 0.04, y1 - 0.06, y1 + 0.02, d - 0.05, d + 0.08, 'liso', OSC);
    for (let i = 1; i < 4; i++) {
      const x = f0 + (f1 - f0) * i / 4;
      pano('frente', x - 0.012, x + 0.012, y0, y1 - 0.06, d - 0.01, 'liso', 0x3d3f43);
    }
  };

  // ---------- Front: three office storeys ----------
  sills.forEach((y, n) => {
    const yt = y + ALTO;
    // left window
    partida('frente', 1.1, 4.1, y, yt, 0, [0.16, 0.6, 0.24], 0xa5b0b3);
    solido(1.0, 4.2, y - 0.11, y, -0.16, 0, 'liso', OSC);
    // small louvred service window
    const v0 = 4.45, v1 = 5.65, b = yt - 0.72;
    pano('frente', v0, v1, yt - 0.34, yt, -0.01, 'liso', 0x55585a);
    for (let k = 0; k < 4; k++) {
      caja(v0, v1, yt - 0.32 + k * 0.085, yt - 0.28 + k * 0.085, -0.06, 0, 'metal', 0xb9bcba);
    }
    ventana('frente', v0, v1, b, yt - 0.34, 0, { vidrio: 0x6d7a80, marco: MARCO, grosor: 0.05, nx: 3 });
    solido(v0 - 0.06, v1 + 0.06, b - 0.09, b, -0.14, 0, 'liso', OSC);
    // two projecting bays with their glazing
    antepecho(5.75, 9.85, y - 1.1, y);
    partida('frente', 5.95, 9.7, y + 0.02, yt, 0, [0.11, 0.42, 0.32, 0.15], n === 2 ? 0x5e666c : VID);
    antepecho(13.5, 17.5, y - 1.1, y);
    partida('frente', 13.65, 17.35, y + 0.02, yt, 0, [0.13, 0.72, 0.15], VID);
    // flush window between the bays
    partida('frente', 9.95, 13.3, y, yt, 0, [0.1, 0.72, 0.18], 0x84949b);
    solido(9.9, 13.38, y - 0.11, y, -0.16, 0, 'liso', OSC);
  });
  // security grilles on the first office floor
  for (const [a, b] of [[10.0, 10.25], [12.75, 13.25]]) {
    for (let k = 0; k < 4; k++) {
      const y0 = 4.87 + k * 0.36, y1 = y0 + 0.36;
      cuad([a, y0, -0.07], [a + 0.025, y0, -0.07], [b, y1, -0.07], [b - 0.025, y1, -0.07], 'metal', 0xd0d2d0);
      cuad([b - 0.025, y0, -0.07], [b, y0, -0.07], [a + 0.025, y1, -0.07], [a, y1, -0.07], 'metal', 0xd0d2d0);
    }
  }
  aviso('frente', 10.85, 12.0, 5.05, 5.75, -0.08, 'SE ARRIENDA OFICINA', { fondo: 0xf2f2ee, tinta: 0x1c1c1c });
  solido(12.78, 13.2, 5.98, 6.36, -0.28, 0, 'metal', 0xc9cbc8);
  pano('frente', 12.86, 13.12, 6.04, 6.3, -0.29, 'liso', 0x303236);
  // small lamps on the parapets
  solido(7.72, 7.88, 4.2, 4.32, -0.84, -0.7, 'metal', 0x222326);
  solido(7.72, 7.88, 9.62, 9.74, -0.84, -0.7, 'metal', 0x222326);
  // street plate at the corner
  aviso('frente', 0.6, 1.05, 3.88, 4.08, -0.02, 'CL 97', { fondo: 0x1d6a45, tinta: 0xffffff });

  // ---------- Ground floor, front (recessed) ----------
  const G = 1.0;
  ventana('frente', 1.4, 2.0, P, 3.1, G, { vidrio: 0x4b4a42, marco: ORO, nx: 3, ny: 2 });
  ventana('frente', 2.0, 3.85, P, 3.1, G, { vidrio: 0x2a2420, marco: ORO, nx: 2 });
  aviso('frente', 1.75, 3.7, 3.13, 3.62, G - 0.08, 'FRUVER', { fondo: 0x26301f, tinta: 0x63c640 });
  ventana('frente', 3.95, 5.95, 1.15, 3.1, G, { vidrio: 0x5d5b50, marco: ORO, nx: 8, ny: 2 });
  ventana('frente', 6.25, 7.4, P, 3.15, G, { vidrio: 0x4a4e4e, marco: BLANCO, grosor: 0.13 });
  aviso('frente', 6.42, 7.23, 2.05, 2.5, G - 0.08, 'ARRIENDA', { fondo: 0xd5d3cd, tinta: 0x5a2f2f });
  aviso('frente', 6.42, 7.23, 1.65, 1.95, G - 0.08, '315 612 9688', { fondo: 0xf0f0ec, tinta: 0x151515 });
  ventana('frente', 7.6, 9.6, P, 3.05, G, { vidrio: 0x35332e, marco: ORO, nx: 7, ny: 5, grosor: 0.05 });
  aviso('frente', 7.6, 9.65, 3.08, 3.62, G - 0.09, 'Servi Lácteos', { fondo: 0xe6e8ea, tinta: 0x1f4c92 });
  ventana('frente', 9.9, 11.75, 1.35, 3.05, G, { vidrio: 0x3c4240, marco: 0x4a4a42, nx: 2 });
  aviso('frente', 9.85, 11.75, 3.08, 3.62, G - 0.09, '9 am lunch', { fondo: 0x1e3029, tinta: 0xe5dc9a });
  ventana('frente', 11.95, 13.25, P, 3.1, G, { vidrio: 0x26221f, marco: ORO, nx: 2 });
  ventana('frente', 13.6, 18.2, 1.2, 3.25, G, { vidrio: 0x32302e, marco: 0x3a3632, nx: 4 });
  // stone pilasters
  for (const x of [6.1, 7.5, 9.75, 11.85, 13.42, 18.4]) {
    caja(x - 0.08, x + 0.08, P, S - 0.02, G - 0.07, G, 'liso', 0x8c725c);
  }

  // ---------- Right wing, slightly set back ----------
  const W = 0.8;
  for (let n = 0; n < 4; n++) {
    const y = 4.8 + n * H;
    partida('frente', 18.8, 20.65, y, y + 1.55, W, [0.17, 0.66, 0.17], VID);
    solido(18.72, 20.75, y - 0.11, y, W - 0.14, W, 'liso', OSC);
  }
  pano('frente', 18.75, 20.7, 0, 2.55, W - 0.02, 'liso', 0x17181b);
  for (let k = 0; k < 4; k++) {
    pano('frente', 18.75 + k * 0.64, 18.79 + k * 0.64, 0, 2.55, W - 0.04, 'metal', 0x34363a);
  }
  aviso('frente', 18.66, 20.76, 2.58, 3.15, W - 0.05, 'PARQUEATE', { fondo: 0x2450b4, tinta: 0xffffff });
  aviso('frente', 18.66, 20.76, 3.18, 3.95, W - 0.05, 'TATTOO', { fondo: 0x30235c, tinta: 0xb7a6e8 });
  caja(XR, 20.8, 15.2, 15.28, 0.72, 13.3, 'liso', 0x7c7d82);

  // ---------- Left side: stacked projecting parapets ----------
  sills.forEach((y) => {
    for (const [a, b] of [[4.2, 7.9], [8.7, 12.4]]) {
      solido(0.02, XL, y - 1.1, y, a, b, 'liso', GRIS);
      solido(0, XL, y - 0.06, y + 0.02, a - 0.04, b + 0.04, 'liso', OSC);
      for (let i = 1; i < 4; i++) {
        const z = a + (b - a) * i / 4;
        pano('izq', z - 0.012, z + 0.012, y - 1.1, y - 0.06, 0.01, 'liso', 0x3d3f43);
      }
      partida('izq', a + 0.15, b - 0.15, y + 0.03, y + ALTO, XL, [0.14, 0.7, 0.16], VID);
    }
  });
  // left side at street level
  ventana('izq', 1.4, 2.5, 1.0, 3.1, 1.3, { vidrio: 0x4b4a42, marco: ORO, nx: 3, ny: 2 });
  ventana('izq', 3.0, 4.2, 1.0, 3.1, 1.3, { vidrio: 0x3a3832, marco: ORO, nx: 2 });
  ventana('izq', 5.0, 7.2, 1.3, 3.1, 1.3, { vidrio: 0x3a3832, marco: ORO, nx: 3 });
  ventana('izq', 8.0, 9.2, P, 3.1, 1.3, { vidrio: 0x2d2a28, marco: BLANCO });
  ventana('izq', 9.9, 12.2, 1.3, 3.1, 1.3, { vidrio: 0x3a3832, marco: ORO, nx: 3 });

  // ---------- Back ----------
  sills.forEach((y) => {
    for (const [a, b, z] of [[1.8, 4.6, 16.75], [5.7, 8.5, 16.75], [10.2, 13.0, 13.3], [14.4, 17.2, 13.3]]) {
      ventana('fondo', a, b, y, y + 1.5, z, { vidrio: VID, marco: MARCO, nx: 3 });
      caja(a - 0.08, b + 0.08, y - 0.1, y, z, z + 0.1, 'liso', OSC);
    }
    ventana('fondo', 19.0, 20.4, y, y + 1.4, 13.3, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  ventana('fondo', 10.5, 12.5, 1.2, 2.8, 13.3, { vidrio: 0x4e5a60, marco: MARCO, nx: 2 });
  caja(14.8, 15.8, 0, 2.2, 13.3, 13.36, 'metal', 0x55585c);

  // ---------- Glazed crown around the front and left edges ----------
  const C0 = T + 0.08, C1 = 13.95;
  const LECHE = 0xb9c0bd;
  caja(XL - 0.05, XR, T, C0, -0.05, 0.25, 'liso', 0x77797e);
  caja(XL - 0.05, 0.75, T, C0, 0.25, 12.8, 'liso', 0x77797e);
  caja(0.62, 18.5, T, C1, 0.12, 4.5, 'vidrio', LECHE);
  caja(0.62, 4.2, T, C1, 4.5, 12.65, 'vidrio', LECHE);
  // translucent roof with light aluminium edges
  caja(0.55, 18.55, C1, C1 + 0.08, 0.04, 4.55, 'metal', 0xd2d3cc);
  caja(0.55, 4.25, C1, C1 + 0.08, 4.55, 12.7, 'metal', 0xd2d3cc);
  techo(0.75, 18.35, 0.25, 4.35, C1 + 0.09, 'liso', 0xc3c0b0);
  techo(0.75, 4.05, 4.35, 12.5, C1 + 0.09, 'liso', 0xc3c0b0);
  const NF = 16;
  for (let i = 0; i <= NF; i++) {
    const x = 0.62 + (17.88 - 0.07) * i / NF;
    caja(x, x + 0.07, T, C1, 0.05, 0.12, 'metal', MARCO);
  }
  caja(0.62, 18.5, C0, C0 + 0.06, 0.06, 0.12, 'metal', MARCO);
  const NL = 11;
  for (let i = 0; i <= NL; i++) {
    const z = 0.12 + (12.53 - 0.07) * i / NL;
    caja(0.55, 0.62, T, C1, z, z + 0.07, 'metal', MARCO);
  }
  caja(0.56, 0.62, C0, C0 + 0.06, 0.12, 12.65, 'metal', MARCO);
  // roof ribs
  for (let i = 1; i < 12; i++) {
    const x = 0.62 + 17.88 * i / 12;
    caja(x - 0.03, x + 0.03, C1 + 0.08, C1 + 0.13, 0.1, 4.45, 'metal', 0xdedfda);
  }

  // ---------- Rear roof ----------
  techo(4.2, XR, 4.5, 13.3, T + 0.02, 'concreto', 0x86847f);
  techo(1.2, 9.2, 12.8, 16.7, T + 0.02, 'concreto', 0x86847f);
  caja(1.15, 9.2, T, 13.3, 16.6, 16.75, 'liso', MURO);
  caja(1.15, 1.3, T, 13.3, 12.8, 16.6, 'liso', MURO);
  caja(9.05, 9.2, T, 13.3, 13.3, 16.6, 'liso', MURO);
  caja(9.05, XR, T, 13.3, 13.15, 13.3, 'liso', MURO);
  caja(11, 14.2, T, 15.1, 7, 10.5, 'liso', MURO2);
  caja(10.9, 14.3, 15.1, 15.2, 6.9, 10.6, 'liso', 0x7c7d82);
  caja(12.1, 13.0, T, 14.9, 6.95, 7, 'metal', 0x5b5e62);

  // ---------- Telecom antennas ----------
  const R = C1 + 0.08, AN = 0xc9cccd;
  for (const x of [3.7, 4.6, 5.6]) {
    caja(x - 0.035, x + 0.035, R, 15.75, 1.5, 1.57, 'metal', AN);
  }
  solido(3.7, 5.6, 14.85, 14.91, 1.5, 1.56, 'metal', AN);
  cuad([3.7, 15.5, 1.53], [3.7, 15.56, 1.53], [4.6, 14.93, 1.53], [4.6, 14.87, 1.53], 'metal', AN);
  cuad([4.6, 14.87, 1.53], [4.6, 14.93, 1.53], [5.6, 14.3, 1.53], [5.6, 14.24, 1.53], 'metal', AN);
  solido(3.6, 3.8, 14.95, 16, 1.36, 1.5, 'liso', 0xdcdedd);
  solido(3.61, 3.79, 14.2, 14.8, 1.38, 1.5, 'liso', 0xdcdedd);
  solido(5.42, 5.78, 15.15, 15.9, 1.34, 1.5, 'liso', 0xdcdedd);
}
