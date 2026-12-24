export const medidas = { ancho: 28.5, fondo: 30.7, alto: 31.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 4.2, NR = 26, H = 25.2, T = B + H, R = H / NR;
  const GLASS = 0x647382, PANE = 0x7b8a99, DARK = 0x14181c, LINE = 0x20262c, WHITE = 0xe9e8e4;
  const XR = 27.4, XL = 0.04, XN = 23.5, ZB = 30.65, REC = 0.16;

  const punto = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  const dentro = (cara) => (cara === 'frente' || cara === 'izq') ? 1 : -1;
  const azar = (i, j, s) => {
    const v = Math.sin(i * 12.9898 + j * 78.233 + s * 37.719) * 43758.5453;
    return v - Math.floor(v);
  };
  const campana = (u, v, cu, cv, su, sv, m) =>
    m * Math.exp(-Math.pow((u - cu) / su, 2) - Math.pow((v - cv) / sv, 2));

  // Curtain wall: flush panes, really recessed panes with dark reveals, joint grid
  function fachada(cara, a0, a1, p, nc, dens, seed, j0) {
    const w = (a1 - a0) / nc, s = dentro(cara), q = p + s * REC, f = p - s * 0.015;
    const yb = B + j0 * R;
    if (!dens) {
      pano(cara, a0, a1, yb, T, p, 'vidrio', GLASS);
    } else {
      for (let j = j0; j < NR; j++) {
        const y0 = B + j * R, y1 = y0 + R;
        const abierto = (i) => azar(i, j, seed) < dens((i + 0.5) / nc, (j + 0.5) / NR);
        let i = 0;
        while (i < nc) {
          const o = abierto(i);
          let k = i + 1;
          while (k < nc && abierto(k) === o) k++;
          const b0 = a0 + i * w, b1 = a0 + k * w;
          if (!o) {
            pano(cara, b0, b1, y0, y1, p, 'vidrio', GLASS);
          } else {
            cuad(punto(cara, b0, y1, p), punto(cara, b1, y1, p), punto(cara, b1, y1 - 0.1, q), punto(cara, b0, y1 - 0.1, q), 'liso', DARK);
            for (let m = i; m <= k; m++) {
              const b = a0 + m * w;
              cuad(punto(cara, b, y0, p), punto(cara, b, y1, p), punto(cara, b, y1, q), punto(cara, b, y0, q), 'liso', DARK);
            }
          }
          i = k;
        }
      }
    }
    for (let i = 0; i <= nc; i++) {
      const c = Math.min(a1 - 0.02, Math.max(a0 + 0.02, a0 + i * w));
      pano(cara, c - 0.018, c + 0.018, yb, T, f, 'liso', LINE);
    }
    for (let j = j0; j <= NR; j++) {
      const c = Math.min(T - 0.02, Math.max(yb + 0.02, B + j * R));
      pano(cara, a0, a1, c - 0.018, c + 0.018, f, 'liso', LINE);
    }
  }

  // Tilted awning windows
  function batiente(cara, a0, a1, nc, p, i, j) {
    const w = (a1 - a0) / nc, s = dentro(cara), b0 = a0 + i * w, b1 = b0 + w;
    const y0 = B + j * R, y1 = y0 + R, o = p - s * 0.02, e = p - s * 0.42;
    pano(cara, b0, b1, y0, y1, o, 'liso', DARK);
    cuad(punto(cara, b0, y1, o), punto(cara, b1, y1, o), punto(cara, b1, y0 + 0.15, e), punto(cara, b0, y0 + 0.15, e), 'vidrio', 0x4a5661);
  }

  // ---------- TOWER ----------
  caja(XL + REC, XN - REC, B, T, 2.4 + REC, ZB - REC, 'vidrio', PANE);
  caja(2.6 + REC, XR - REC, B, T, REC, 25.8 - REC, 'vidrio', PANE);

  const dFrente = (u, v) => (v < 0.2 || u > 0.96) ? 0 : campana(u, v, 0.36, 0.72, 0.42, 0.32, 0.8);
  const dDer = (u, v) => (v < 0.24 || u < 0.09) ? 0 : campana(u, v, 0.68, 0.8, 0.36, 0.33, 0.85);
  const dIzq = (u, v) => v < 0.25 ? 0 : campana(u, v, 0.4, 0.7, 0.4, 0.3, 0.42);
  const dChico = (u, v) => v < 0.18 ? 0 : 0.3;

  fachada('frente', 2.6, XR, 0, 20, dFrente, 1, 0);
  fachada('der', 0, 25.8, XR, 25, dDer, 2, 0);
  fachada('izq', 0, 2.4, 2.6, 2, dChico, 3, 0);
  fachada('frente', XL, 2.6, 2.4, 2, dChico, 4, 0);
  fachada('izq', 2.4, ZB, XL, 23, dIzq, 5, 0);
  fachada('fondo', XL, XN, ZB, 19, null, 6, 0);
  fachada('fondo', XN, XR, 25.8, 4, dChico, 7, 0);
  fachada('der', 25.8, ZB, XN, 5, dChico, 8, 3);

  [[3, 18], [5, 16], [7, 17], [5, 13], [12, 11], [16, 12]].forEach(c => batiente('frente', 2.6, XR, 20, 0, c[0], c[1]));
  [[7, 14], [9, 14], [11, 14], [15, 14], [18, 9], [9, 20], [11, 17], [22, 5]].forEach(c => batiente('der', 0, 25.8, 25, XR, c[0], c[1]));

  // Set-back terrace at the rear right corner
  caja(XN - 0.2, XN, B + 3 * R - 0.2, B + 3 * R, 25.8, ZB, 'metal', 0x2a2e32);
  for (let i = 0; i < 3; i++) {
    const z = 25.9 + i * 1.56;
    ventana('der', z, z + 1.5, B + 0.05, B + 2.7, XN - REC, { vidrio: 0x8b999f, marco: 0x2a2e32 });
  }
  baranda('der', 25.85, 30.5, B, 24.35, { alto: 1.1, color: 0x9aa2a6, vidrio: 0xa9bcc2 });
  baranda('fondo', XN, 24.35, B, 30.5, { alto: 1.1, color: 0x9aa2a6, vidrio: 0xa9bcc2 });

  // ---------- ROOF ----------
  const GR = 0x8c8d8a, PAR = 0x353c43, P1 = T + 0.4;
  techo(XL, 2.6, 2.4, ZB, T, 'concreto', GR);
  techo(2.6, XN, 0, ZB, T, 'concreto', GR);
  techo(XN, XR, 0, 25.8, T, 'concreto', GR);
  caja(2.6, XR, T, P1, 0, 0.2, 'metal', PAR);
  caja(XR - 0.2, XR, T, P1, 0.2, 25.6, 'metal', PAR);
  caja(XN - 0.2, XR, T, P1, 25.6, 25.8, 'metal', PAR);
  caja(XN - 0.2, XN, T, P1, 25.8, ZB, 'metal', PAR);
  caja(XL, XN - 0.2, T, P1, ZB - 0.2, ZB, 'metal', PAR);
  caja(XL, XL + 0.2, T, P1, 2.4, ZB - 0.2, 'metal', PAR);
  caja(XL + 0.2, 2.8, T, P1, 2.4, 2.6, 'metal', PAR);
  caja(2.6, 2.8, T, P1, 0.2, 2.4, 'metal', PAR);
  caja(8.5, 16.5, T, 31.4, 12, 19, 'concreto', 0xa3a49f);
  pano('frente', 9.5, 10.5, T, T + 1.8, 11.97, 'metal', 0x4b5054);
  for (let i = 0; i < 3; i++) caja(18.5, 20.5, T, T + 1.1, 10 + i * 3, 12 + i * 3, 'metal', 0xb4b8b9);

  // ---------- SANTANDER SIGNS ----------
  const ROJO = 0xd3222a;
  function llama(cara, c, y, p) {
    const q = (a, b) => punto(cara, c + a, y + b, p);
    cuad(q(-1.0, 0.4), q(-0.6, 0.08), q(0.6, 0.08), q(1.0, 0.4), 'liso', ROJO);
    cuad(q(-1.0, 0.4), q(-0.65, 0.72), q(0.65, 0.72), q(1.0, 0.4), 'liso', ROJO);
    cuad(q(-0.5, 0.7), q(-0.42, 1.15), q(-0.1, 1.0), q(0.1, 0.7), 'liso', ROJO);
    cuad(q(-0.15, 0.7), q(-0.08, 1.6), q(0.4, 1.05), q(0.5, 0.7), 'liso', ROJO);
  }
  llama('der', 2.1, T - 1.75, XR + 0.06);
  aviso('der', 3.4, 11.6, T - 1.6, T - 0.3, XR + 0.05, 'Santander', { fondo: 0x596673, tinta: ROJO });
  llama('frente', 25.2, T - 1.85, -0.06);

  // ---------- GROUND FLOOR VOLUMES ----------
  const NEG = 0x1b1c1e;
  caja(XL, 2.6, 0, B, 2.4, 30.6, 'liso', WHITE);
  caja(2.6, 7, 0, B, 3.4, 30.6, 'liso', 0x34373a);
  caja(7, 9.8, 0, B, 1.0, 30.6, 'liso', WHITE);
  caja(9.8, 18.6, 0, B, 1.0, 30.6, 'liso', 0x55504a);
  caja(18.6, 26.2, 0, B, 1.5, 25.6, 'liso', NEG);
  caja(18.6, 23.4, 0, B, 25.6, 30.6, 'liso', 0x3a3532);

  // White slab and soffit under the tower
  caja(2.6, 18, 4.02, B, 0, 3.4, 'liso', WHITE);
  cuad([2.6, 4.01, 0], [18, 4.01, 0], [18, 4.01, 3.4], [2.6, 4.01, 3.4], 'liso', WHITE);
  pano('frente', 2.6, 18, 4.08, B, -0.02, 'metal', 0x3a3f43);
  // Entrance platform
  caja(2.6, 18.6, 0, 0.15, 0.3, 3.4, 'concreto', 0x8f8e8a);

  // Wrap-around canopy
  const C0 = 3.86, XC = 28.4;
  caja(18, XC, C0, B, -1.5, 1.5, 'liso', WHITE);
  caja(26.2, XC, C0, B, 1.5, 25.8, 'liso', WHITE);
  caja(23.4, 24.45, C0, B, 25.6, 30.6, 'liso', WHITE);
  cuad([18, C0 - 0.01, -1.5], [XC, C0 - 0.01, -1.5], [XC, C0 - 0.01, 1.5], [18, C0 - 0.01, 1.5], 'liso', 0xdedcd6);
  cuad([26.2, C0 - 0.01, 1.5], [XC, C0 - 0.01, 1.5], [XC, C0 - 0.01, 25.8], [26.2, C0 - 0.01, 25.8], 'liso', 0xdedcd6);
  cuad([23.4, C0 - 0.01, 25.6], [24.45, C0 - 0.01, 25.6], [24.45, C0 - 0.01, 30.6], [23.4, C0 - 0.01, 30.6], 'liso', 0xdedcd6);
  pano('der', -1.5, 25.8, B - 0.07, B, XC + 0.02, 'metal', 0x8e9498);
  pano('frente', 18, XC, B - 0.07, B, -1.5, 'metal', 0x8e9498);
  for (let i = 0; i < 8; i++) {
    const z = 2.5 + i * 3;
    cuad([27.1, C0 - 0.03, z], [27.4, C0 - 0.03, z], [27.4, C0 - 0.03, z + 0.3], [27.1, C0 - 0.03, z + 0.3], 'liso', 0xfff6dc);
  }

  // ---------- FRONT: entrance and shops ----------
  aviso('frente', 0.5, 2.5, 2.0, 2.35, 2.37, 'Calle 93A 13-24', { fondo: WHITE, tinta: 0x3a3a3a });
  ventana('frente', 2.7, 6.9, 2.95, 4.0, 3.4, { vidrio: 0x46525a, marco: 0x1d2022, nx: 4 });
  ventana('frente', 2.7, 4.7, 0.15, 2.85, 3.4, { vidrio: 0x38434a, marco: 0x1d2022, nx: 2 });
  ventana('frente', 4.8, 6.9, 0.15, 2.85, 3.4, { vidrio: 0x56646b, marco: 0x8c9396, nx: 2 });

  caja(9.8, 14.2, 2.95, 4.02, 0.8, 1.0, 'liso', 0xa8825c);
  aviso('frente', 10.0, 14.0, 3.05, 3.95, 0.77, 'Medipiel', { fondo: 0xa8825c, tinta: 0xffffff });
  caja(9.8, 10.0, 0.15, 2.95, 0.8, 1.0, 'liso', 0xa8825c);
  caja(14.0, 14.2, 0.15, 2.95, 0.8, 1.0, 'liso', 0xa8825c);
  ventana('frente', 10.05, 11.3, 0.15, 2.9, 1.0, { vidrio: 0x4a4540, marco: 0x222222 });
  ventana('frente', 11.35, 13.95, 0.15, 2.9, 1.0, { vidrio: 0x5b544c, marco: 0x222222, nx: 2 });
  ventana('frente', 14.3, 18.5, 0.15, 2.3, 1.0, { vidrio: 0x8d8a78, marco: 0x6d6a62, nx: 3 });
  ventana('frente', 14.3, 18.5, 2.35, 3.95, 1.0, { vidrio: 0x5e4850, marco: 0x3a3032, nx: 3 });

  for (let i = 0; i < 4; i++) {
    const x = 18.75 + i * 1.86;
    ventana('frente', x, x + 1.8, 0.25, 3.05, 1.5, { vidrio: 0x333d43, marco: 0x111214 });
  }
  aviso('frente', 21.8, 25.6, 3.1, 3.8, 1.46, 'Mac Center', { fondo: 0x111214, tinta: 0xf0f0f0 });

  // Raised terrace with glass screens around the corner
  caja(19, XC, 0, 0.25, -1.4, 1.5, 'concreto', 0x8b8a85);
  caja(26.2, XC, 0, 0.15, 1.5, 25.6, 'concreto', 0x98938a);
  baranda('frente', 19.1, 28.3, 0.25, -1.3, { alto: 1.3, color: 0x7f888c, vidrio: 0x9fb0b4 });
  baranda('der', -1.3, 1.5, 0.25, 28.3, { alto: 1.3, color: 0x7f888c, vidrio: 0x9fb0b4 });
  baranda('der', 8.6, 17, 0.15, 28.3, { alto: 1.4, color: 0x7f888c, vidrio: 0x9fb0b4 });

  // ---------- RIGHT SIDE: shops under the canopy ----------
  const G = 26.2;
  // Mac Center
  ventana('der', 1.9, 4.4, 0.15, 3.05, G, { vidrio: 0x9b9384, marco: 0x55585a, nx: 2 });
  ventana('der', 4.45, 6.6, 0.15, 3.05, G, { vidrio: 0x6f665a, marco: 0x55585a, nx: 2 });
  ventana('der', 6.65, 8.8, 0.15, 3.05, G, { vidrio: 0x9b9384, marco: 0x55585a, nx: 2 });
  aviso('der', 3.9, 8.3, 3.1, 3.83, G + 0.12, 'Mac Center', { fondo: 0x111214, tinta: 0xf2f2f2 });
  // Starbucks
  for (let i = 0; i < 4; i++) {
    const z = 9.3 + i * 1.95;
    ventana('der', z, z + 1.88, 0.15, 3.15, G, { vidrio: 0x2d3437, marco: 0x101112 });
  }
  aviso('der', 12.6, 16.2, 3.25, 3.75, G + 0.08, 'STARBUCKS COFFEE', { fondo: 0x111214, tinta: 0xffffff });
  // IQOS
  pano('der', 17.2, 21.4, 0.15, 3.85, G + 0.02, 'liso', 0x5e4128);
  ventana('der', 17.4, 19.2, 0.15, 3.2, G + 0.02, { vidrio: 0x6e4e30, marco: 0x1c1a18, nx: 2 });
  ventana('der', 19.3, 21.3, 0.15, 3.2, G + 0.02, { vidrio: 0x8f7a5c, marco: 0x1c1a18, nx: 2 });
  aviso('der', 18.5, 21.0, 3.45, 4.12, XC + 0.06, 'IQOS', { fondo: 0x596067, tinta: 0xffffff });
  // Cinepolitana
  ventana('der', 21.5, 23.7, 0.15, 3.3, G, { vidrio: 0x9a8058, marco: 0x1c1a18, nx: 3 });
  pano('der', 23.8, 25.5, 0.15, 3.3, G + 0.02, 'liso', 0x6b3f22);
  ventana('der', 24.0, 25.3, 0.15, 2.7, G + 0.02, { vidrio: 0x2b211b, marco: 0x4a2c18, nx: 2 });
  aviso('der', 23.0, 25.4, 3.35, 4.12, XC + 0.06, 'CINEPOLITANA', { fondo: 0xf1efe9, tinta: 0xc3272d });
  // Set-back rear bay
  ventana('der', 26.0, 30.3, 0.15, 3.4, 23.4, { vidrio: 0x3b3a34, marco: 0x1c1a18, nx: 4 });

  // ---------- LEFT SIDE: garage louvres ----------
  pano('izq', 9, 20, 0, 3.4, 0.025, 'metal', 0x23272a);
  for (let i = 0; i < 10; i++) pano('izq', 9.1, 19.9, 0.5 + i * 0.28, 0.58 + i * 0.28, 0.01, 'metal', 0x565d61);
  for (let i = 0; i < 3; i++) {
    const z = 21.5 + i * 2.8;
    pano('izq', z, z + 1.8, 2.3, 3.4, 0.02, 'vidrio', 0x3d474d);
  }

  // ---------- BACK: service floor ----------
  for (let i = 0; i < 6; i++) {
    const x = 1.2 + i * 3.6;
    if (i === 3) pano('fondo', x, x + 2.6, 0, 2.9, 30.63, 'metal', 0x5b6063);
    else ventana('fondo', x, x + 2.6, 1.2, 3.2, 30.6, { vidrio: 0x46525a, marco: 0x2a2e31, nx: 2, saliente: 0.05 });
  }
}
