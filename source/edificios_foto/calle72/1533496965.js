export const medidas = { ancho: 13.3, fondo: 37.3, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x8c5545, L2 = 0x96604e, LD = 0x74453a;
  const MARCO = 0x2e2724, BEIGE = 0xa8977c, GRIS = 0x8d8f8e;
  const V = 0x414c52, VC = 0x7c8783, VT = 0xb3b19c;
  const XI = 4.3, XD = 13.2, ZF = 0.6, ZM = 29.45, H = 14.6;

  // ---------- main volumes (kept inside the cadastral outline) ----------
  caja(XI, XD, 0, 14.2, ZF, ZM, 'ladrillo', L);
  caja(4.8, XD, 3.3, H, 0.15, ZF, 'ladrillo', L);
  // chamfered front-left corner and soffit of the overhang
  cuad([XI, 3.3, ZF], [4.8, 3.3, 0.15], [4.8, H, 0.15], [XI, H, ZF], 'ladrillo', L);
  cuad([XI, H, ZF], [4.8, H, 0.15], [4.8, H, ZF], [XI, H, ZF], 'ladrillo', L2);
  cuad([XI, 3.3, ZF], [4.8, 3.3, 0.15], [XD, 3.3, 0.15], [XD, 3.3, ZF], 'concreto', 0x7d6a60);

  // lower rear wings
  const HR = 11.7;
  caja(0.1, XD, 0, HR, 29.5, 31.3, 'ladrillo', L);
  caja(0.1, 3.9, 0, HR, 31.3, 37.05, 'ladrillo', L);
  caja(5.6, XD, 0, HR, 31.3, 34.7, 'ladrillo', L);
  caja(8.2, XD, 0, HR, 34.7, 37.1, 'ladrillo', L);
  caja(XI, XD, 0, HR, ZM, 29.5, 'ladrillo', L);
  techo(0.15, 3.85, 29.55, 37, HR + 0.02, 'concreto', GRIS);
  techo(3.85, 13.15, 29.55, 31.25, HR + 0.02, 'concreto', GRIS);
  techo(5.65, 13.15, 31.25, 34.65, HR + 0.02, 'concreto', GRIS);
  techo(8.25, 13.15, 34.65, 37.05, HR + 0.02, 'concreto', GRIS);

  // ---------- roof and parapets ----------
  techo(XI + 0.1, XD - 0.1, ZF, ZM - 0.1, 14.22, 'concreto', 0x85837f);
  caja(XI, XI + 0.25, 14.2, H, ZF, ZM, 'ladrillo', L);
  caja(XD - 0.25, XD, 14.2, H, ZF, ZM, 'ladrillo', L);
  caja(XI, XD, 14.2, H, ZM - 0.25, ZM, 'ladrillo', L);
  caja(9.6, 12.4, 14.2, 15.3, 18, 21.5, 'ladrillo', L2);
  techo(9.6, 12.4, 18, 21.5, 15.32, 'concreto', GRIS);

  // vaulted glass roof showing above the front parapet
  const N = 10, cx = 6.65, rx = 1.7, zb0 = 0.8, zb1 = 6.2, yb = 14.2, ry = 0.85;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const xa = cx - rx * Math.cos(t0), xb = cx - rx * Math.cos(t1);
    const ya = yb + ry * Math.sin(t0), yc = yb + ry * Math.sin(t1);
    cuad([xa, ya, zb0], [xb, yc, zb0], [xb, yc, zb1], [xa, ya, zb1], 'vidrio', VT);
    for (const z of [zb0, zb1])
      cuad([xa, yb, z], [xb, yb, z], [xb, yc, z], [xa, ya, z], z === zb0 ? 'ladrillo' : 'vidrio', z === zb0 ? L : VT);
    for (let k = 0; k <= 4; k++) {
      const z = zb0 + k * (zb1 - zb0 - 0.08) / 4;
      cuad([xa, ya + 0.02, z], [xb, yc + 0.02, z], [xb, yc + 0.02, z + 0.08], [xa, ya + 0.02, z + 0.08], 'metal', MARCO);
    }
  }

  // ---------- main facade, upper floors ----------
  // four-point plan prism [x, z]
  const prisma = (p, y0, y1, color) => {
    for (let i = 0; i < 3; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', color);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'ladrillo', L2);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], 'ladrillo', LD);
  };
  const antep = [[3.3, 4.35], [6.05, 7.25], [8.95, 10.15], [11.85, 13.0]];
  for (const [y0, y1] of antep) {
    prisma([[4.2, 0.6], [4.65, -0.3], [7.5, -0.3], [7.68, 0.15]], y0, y1, L);
    prisma([[7.88, 0.15], [8.04, -0.3], [9.16, -0.3], [9.32, 0.15]], y0, y1, L);
    prisma([[9.5, 0.15], [9.66, -0.3], [11.8, -0.3], [11.8, 0.15]], y0, y1, L);
  }
  // pilasters between bays, top band, tall right-hand pier
  caja(7.6, 7.96, 3.3, H, 0, 0.15, 'ladrillo', L);
  caja(9.24, 9.58, 3.3, H, 0, 0.15, 'ladrillo', L);
  caja(4.8, 11.8, 14.2, H, 0, 0.15, 'ladrillo', L);
  caja(11.8, XD, 0, 14.95, -0.35, ZF, 'ladrillo', L2);
  techo(11.8, XD, -0.35, ZF, 14.96, 'concreto', 0x8a7468);

  const pisos = [[4.35, 6.05], [7.25, 8.95], [10.15, 11.85], [13.0, 14.2]];
  pisos.forEach(([y0, y1], f) => {
    const top = f === 3;
    const g = top ? VT : (f === 0 ? VC : V);
    const o = (nx, ny) => ({ vidrio: g, marco: MARCO, grosor: 0.06, saliente: 0.06, nx, ny });
    // slanted corner pane that continues the left bay window
    const e = 0.03;
    cuad([4.36 - e, y0, 0.546 - e], [4.8 - e, y0, 0.15 - e], [4.8 - e, y1, 0.15 - e], [4.36 - e, y1, 0.546 - e], 'vidrio', top ? VT : 0x8b989a);
    caja(4.77, 4.86, y0, y1, 0.07, 0.17, 'metal', MARCO);
    if (top) {
      ventana('frente', 4.86, 7.58, y0, y1, 0.15, o(5, 2));
      ventana('frente', 7.98, 9.22, y0, y1, 0.15, o(3, 2));
      ventana('frente', 9.6, 11.78, y0, y1, 0.15, o(5, 2));
    } else {
      ventana('frente', 4.86, 7.08, y0, y1, 0.15, o(2, 1));
      ventana('frente', 7.08, 7.58, y0, y1, 0.15, o(1, 2));
      ventana('frente', 7.98, 8.8, y0, y1, 0.15, o(1, 1));
      ventana('frente', 8.8, 9.22, y0, y1, 0.15, o(1, 2));
      ventana('frente', 9.6, 11.3, y0, y1, 0.15, o(2, 1));
      ventana('frente', 11.3, 11.78, y0, y1, 0.15, o(1, 2));
    }
  });

  // ---------- main facade, ground floor ----------
  caja(XI, 4.85, 0, 3.3, 0.42, ZF, 'ladrillo', L2);
  caja(6.2, 6.5, 0, 3.3, 0.3, ZF, 'ladrillo', L2);
  caja(4.85, 6.2, 0, 0.12, 0.3, ZF, 'concreto', 0x8b7a6e);
  // residential entrance with barred glass door
  ventana('frente', 4.95, 5.65, 0.12, 2.55, ZF, { vidrio: 0x2f3433, marco: 0x4a3b31, nx: 3, ny: 5 });
  ventana('frente', 5.65, 6.12, 0.12, 2.55, ZF, { vidrio: 0x2f3433, marco: 0x4a3b31, nx: 2, ny: 5 });
  pano('frente', 4.4, 4.72, 1.75, 2.0, 0.41, 'liso', 0xd6d0c4);
  // brick planter beside the entrance
  caja(6.05, 6.6, 0, 0.5, -0.1, 0.3, 'ladrillo', L2);
  caja(6.1, 6.55, 0.5, 1.0, -0.05, 0.27, 'liso', 0x3f5532);
  // shopfront
  caja(6.5, 11.8, 0, 0.35, 0.3, ZF, 'ladrillo', LD);
  caja(6.5, 11.8, 2.95, 3.3, 0.25, ZF, 'liso', BEIGE);
  caja(6.5, 6.65, 0.35, 2.95, 0.25, ZF, 'liso', BEIGE);
  caja(11.65, 11.8, 0.35, 2.95, 0.25, ZF, 'liso', BEIGE);
  ventana('frente', 6.65, 8.7, 0.35, 2.95, 0.5, { vidrio: 0x353d3c, marco: MARCO, nx: 2 });
  ventana('frente', 8.7, 9.65, 0.35, 2.95, 0.58, { vidrio: 0x232927, marco: MARCO, nx: 2 });
  ventana('frente', 9.65, 11.65, 0.35, 2.95, 0.5, { vidrio: 0x353d3c, marco: MARCO, nx: 2 });
  caja(8.45, 10.35, 2.8, 3.2, 0.1, 0.27, 'liso', 0x4a4641);
  aviso('frente', 8.5, 10.3, 2.84, 3.16, 0.08, 'Agostado Vargas', { fondo: 0xd9d5ca, tinta: 0x3a3430 });

  // ---------- left side facade ----------
  const pil = [[0.6, 1.1, H], [5.6, 6.4, 15.05], [9.95, 10.4, H], [13.3, 13.75, H],
               [18.6, 19.05, H], [24.4, 24.85, H], [27.9, 29.4, 15.5]];
  for (const [z0, z1, h] of pil) caja(4.14, h > H ? 5.0 : XI + 0.05, 0, h, z0, z1, 'ladrillo', L2);
  // [z0, z1, mullions, appears on the top floor]
  const vs = [[4.5, 5.1, 1, false], [7.1, 9.3, 3, true], [11.1, 12.6, 2, true],
              [14.3, 14.9, 1, false], [15.8, 17.8, 3, true], [19.6, 20.15, 1, false],
              [21.0, 22.5, 2, true], [23.3, 23.85, 1, false], [25.5, 27.1, 2, true]];
  pisos.forEach(([y0, y1], f) => {
    for (const [z0, z1, nx, arriba] of vs) {
      if (f === 3 && !arriba) continue;
      const chica = nx === 1;
      ventana('izq', z0, z1, chica ? y0 + 0.35 : y0, y1, XI,
        { vidrio: f === 3 ? 0x8f9a9c : V, marco: MARCO, grosor: 0.06, nx, ny: 1 });
      if (!chica) caja(4.18, XI, y0 - 0.65, y0, z0 - 0.12, z1 + 0.12, 'ladrillo', L);
    }
  });
  // ground floor along the driveway
  for (const [z0, z1] of [[7.1, 9.3], [11.1, 12.6], [15.8, 17.8], [21.0, 22.5]])
    ventana('izq', z0, z1, 1.1, 2.6, XI, { vidrio: V, marco: MARCO, nx: 2 });
  pano('izq', 25.6, 26.7, 0, 2.3, XI - 0.03, 'metal', 0x4b4742);

  // ---------- rear-left wing: garage door at the end of the driveway ----------
  pano('frente', 0.5, 3.5, 0, 2.7, 29.47, 'metal', 0x9a9b98);
  for (let i = 0; i < 9; i++)
    caja(0.5, 3.5, 0.2 + i * 0.28, 0.25 + i * 0.28, 29.44, 29.5, 'metal', 0x747672);
  for (let f = 0; f < 3; f++) {
    const y0 = pisos[f][0], y1 = f === 2 ? 11.4 : pisos[f][1];
    const o = { vidrio: V, marco: MARCO, nx: 2 };
    ventana('frente', 1.2, 2.8, y0, y1, 29.5, o);
    ventana('izq', 31.5, 33, y0, y1, 0.1, { vidrio: V, marco: MARCO, nx: 2, saliente: 0.05 });
    ventana('izq', 34.4, 35.9, y0, y1, 0.1, { vidrio: V, marco: MARCO, nx: 2, saliente: 0.05 });
    ventana('fondo', 1.2, 2.8, y0, y1, 37.05, o);
    ventana('fondo', 6.1, 7.6, y0, y1, 34.7, { vidrio: V, marco: MARCO, nx: 2, saliente: 0.05 });
    ventana('fondo', 8.8, 10.3, y0, y1, 37.1, o);
    ventana('fondo', 11.1, 12.6, y0, y1, 37.1, o);
  }
  pano('fondo', 9.0, 10.0, 0, 2.2, 37.13, 'metal', 0x4b4742);
  ventana('fondo', 11.1, 12.6, 1.1, 2.5, 37.1, { vidrio: V, marco: MARCO, nx: 2 });

  // top storey of the main block, seen above the rear wings
  rejilla(5.2, 12.8, 12.75, 14.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, { vidrio: 0x8f9a9c, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });

  // the right side is a blank brick party wall against the neighbour
}
