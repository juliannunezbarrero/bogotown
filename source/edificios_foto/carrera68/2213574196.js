export const medidas = { ancho: 8.7, fondo: 18.2, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.7, D = 18.2, ZB = 15, R = 0.85, H1 = 2.75, HT = 8.85;
  const TAN = 0xa08d78, TAN2 = 0x8f7c68, OSC = 0x4a4540, NARANJA = 0x9a6245;
  const GRIS = 0x99948b, MARCO = 0x57524b, CORT = 0x747c80;

  // ---------- Massing ----------
  caja(0, W, 0, H1, R, ZB, 'concreto', GRIS);
  caja(0, W, H1, HT, 0.3, ZB, 'concreto', GRIS);
  caja(0, W, H1, 9.1, 0, 0.3, 'ladrillo', TAN);
  caja(0, W, 0, 3.0, ZB, D, 'concreto', 0x918c84);

  // ---------- Roof, parapets and coping ----------
  techo(0.15, W - 0.15, 0.3, ZB - 0.15, HT + 0.01, 'concreto', 0x77736d);
  caja(0, 0.15, HT, 9.1, 0.3, ZB, 'ladrillo', TAN2);
  caja(W - 0.15, W, HT, 9.1, 0.3, ZB, 'ladrillo', TAN2);
  caja(0.15, W - 0.15, HT, 9.1, ZB - 0.15, ZB, 'ladrillo', TAN2);
  caja(0, W, 9.1, 9.17, -0.05, 0.33, 'concreto', 0x6a6056);
  techo(0.12, W - 0.12, ZB, D - 0.12, 3.01, 'concreto', 0x7b7771);
  caja(0, W, 3.0, 3.3, D - 0.12, D, 'ladrillo', TAN2);
  caja(0, 0.12, 3.0, 3.3, ZB, D - 0.12, 'ladrillo', TAN2);
  caja(W - 0.12, W, 3.0, 3.3, ZB, D - 0.12, 'ladrillo', TAN2);
  // low stair hatch, set back out of street view
  caja(5.6, 7.8, HT, 10.1, 9.5, 12, 'ladrillo', TAN2);
  caja(5.5, 7.9, 10.1, 10.2, 9.4, 12.1, 'concreto', 0x807b74);
  pano('fondo', 6.2, 7.0, HT + 0.05, 9.95, 12.02, 'metal', 0x5b5a56);

  // ---------- Upper windows ----------
  const pisos = [[4.0, 5.5], [6.7, 8.2]];
  const vanos = [[2.05, 4.45, 4], [5.5, 8.25, 5]];
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    for (let v = 0; v < 2; v++) {
      const a = vanos[v][0], b = vanos[v][1], n = vanos[v][2];
      ventana('frente', a, b, y0, y1, 0, {vidrio: CORT, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: n, ny: 1});
      caja(a - 0.08, b + 0.08, y0 - 0.1, y0, -0.13, 0, 'concreto', 0x71665a);
      caja(a - 0.08, b + 0.08, y1, y1 + 0.07, -0.12, 0, 'concreto', 0x665b50);
      if (f === 0) {
        // security bars on the second floor
        const m = n * 3;
        for (let i = 0; i <= m; i++) {
          const x = a + (b - a) * i / m;
          caja(Math.max(a, x - 0.012), Math.min(b, x + 0.012), y0, y1, -0.11, -0.085, 'metal', OSC);
        }
        caja(a, b, 4.72, 4.75, -0.115, -0.08, 'metal', OSC);
      }
    }
  }
  // projecting brick panel between the left windows
  caja(1.9, 4.6, 5.57, 6.6, -0.22, 0, 'ladrillo', 0x967f69);
  caja(1.87, 4.63, 6.54, 6.6, -0.25, 0, 'concreto', 0x5f554b);
  // downpipe and service cables on the facade
  caja(4.76, 4.82, 3.8, 8.6, -0.06, 0, 'metal', 0x50483f);
  caja(8.42, 8.45, 3.0, 6.3, -0.04, 0, 'metal', 0x38342f);
  caja(8.32, 8.55, 5.9, 6.2, -0.12, 0, 'metal', 0x55514b);
  // slab edge of the overhang
  caja(0, W, H1 - 0.08, H1, 0, R, 'concreto', 0x5f5a54);

  // ---------- Church sign ----------
  caja(0.1, 6.15, 2.72, 3.78, -0.2, 0, 'liso', 0xdfe1e0);
  aviso('frente', 1.35, 5.45, 3.26, 3.68, -0.215, 'CENTRO CRISTIANO', {fondo: 0xdfe1e0, tinta: 0x25262b});
  aviso('frente', 0.95, 5.95, 2.79, 3.25, -0.215, 'NUEVA GENERACION', {fondo: 0xdfe1e0, tinta: 0x1c2f6b});
  // flame logo
  const zl = -0.215;
  cuad([0.5, 2.98, zl], [0.72, 3.2, zl], [0.55, 3.68, zl], [0.32, 3.2, zl], 'liso', 0xc9732f);
  cuad([0.51, 3.02, zl - 0.006], [0.62, 3.17, zl - 0.006], [0.53, 3.42, zl - 0.006], [0.43, 3.17, zl - 0.006], 'liso', 0xe9bd62);
  caja(0.28, 0.76, 2.87, 2.94, -0.21, -0.2, 'liso', 0x7a4a2c);

  // ---------- Recessed ground floor ----------
  const zp = R - 0.18;
  const pilares = [[0, 0.4], [2.6, 3.1], [5.25, 5.7], [8.42, 8.7]];
  for (const q of pilares) caja(q[0], q[1], 0, H1 - 0.08, zp, R, 'ladrillo', NARANJA);
  caja(0.4, 2.6, 2.4, H1 - 0.08, zp + 0.03, R, 'concreto', 0x5d5750);
  caja(3.1, 5.25, 2.4, H1 - 0.08, zp + 0.03, R, 'concreto', 0x5d5750);

  // rolling shutters
  const persiana = (a, b, color, linea) => {
    caja(a, b, 0, 2.4, R - 0.06, R, 'metal', color);
    for (let i = 1; i < 16; i++) {
      const y = i * 0.15;
      caja(a, b, y - 0.012, y + 0.012, R - 0.072, R - 0.06, 'metal', linea);
    }
    caja(a, b, 0, 0.08, R - 0.09, R - 0.06, 'metal', 0x4d504d);
  };
  persiana(0.4, 2.6, 0x7b857f, 0x646d68);
  persiana(3.1, 5.25, 0x858580, 0x6c6c68);

  // graffiti strokes
  const trazo = (pts, g, color) => {
    const z = R - 0.08;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z],
           [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', color);
    }
  };
  trazo([[1.0, 1.2], [0.9, 1.6], [1.1, 2.0], [1.3, 1.85], [1.65, 1.87], [1.9, 2.02], [2.05, 1.6], [1.9, 1.2], [1.5, 1.02], [1.0, 1.2]], 0.045, 0x34473f);
  trazo([[1.15, 1.6], [1.3, 1.7], [1.42, 1.56]], 0.04, 0x34473f);
  trazo([[1.6, 1.56], [1.72, 1.7], [1.86, 1.6]], 0.04, 0x34473f);
  trazo([[1.2, 1.34], [1.35, 1.24], [1.5, 1.36], [1.65, 1.24], [1.8, 1.36]], 0.04, 0x34473f);
  trazo([[4.45, 0.85], [4.1, 1.0], [3.8, 1.4], [3.85, 1.75], [4.1, 1.85], [4.3, 1.6], [4.35, 1.2], [4.6, 1.0], [4.75, 0.7], [4.55, 0.5], [4.2, 0.6], [3.9, 0.35], [3.65, 0.4], [3.7, 0.65], [4.1, 0.75], [4.45, 0.85]], 0.065, 0x653a3c);

  // metal entrance gate: four leaves with narrow glazed slots
  caja(5.7, 8.42, 0, 2.3, R - 0.08, R, 'metal', 0x77756a);
  const hoja = 2.72 / 4;
  for (let i = 0; i < 4; i++) {
    const a = 5.7 + i * hoja, b = a + hoja;
    caja(a, a + 0.05, 0, 2.3, R - 0.12, R - 0.08, 'metal', 0x5e5c53);
    caja(b - 0.05, b, 0, 2.3, R - 0.12, R - 0.08, 'metal', 0x5e5c53);
    for (let k = 0; k < 3; k++) {
      const c = a + 0.1 + k * 0.17;
      pano('frente', c, c + 0.1, 0.9, 2.12, R - 0.09, 'vidrio', 0x292d2e);
      caja(c, c + 0.1, 0.18, 0.75, R - 0.1, R - 0.08, 'metal', 0x828074);
    }
    caja(a + 0.05, b - 0.05, 0.79, 0.85, R - 0.11, R - 0.08, 'metal', 0x5e5c53);
  }
  caja(7.0, 7.03, 1.0, 1.25, R - 0.16, R - 0.12, 'metal', 0xb0aca0);
  // barred transom above the gate
  pano('frente', 5.7, 8.42, 2.3, H1 - 0.08, R - 0.02, 'vidrio', 0x25282a);
  caja(5.7, 8.42, 2.28, 2.34, R - 0.13, R, 'metal', 0x5e5c53);
  for (let i = 0; i <= 16; i++) {
    const x = 5.72 + i * 2.66 / 16;
    caja(x, x + 0.025, 2.34, H1 - 0.08, R - 0.09, R - 0.02, 'metal', 0x69665c);
  }

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0] + 0.1, y1 = pisos[f][1];
    ventana('fondo', 1.0, 3.0, y0, y1, ZB, {vidrio: CORT, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 5.4, 7.6, y0, y1, ZB, {vidrio: CORT, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 4.0, 4.6, y0 + 0.7, y1, ZB, {vidrio: 0x687074, marco: MARCO});
  }
  pano('fondo', 1.2, 2.2, 0, 2.15, D - 0.0 + 0, 'metal', 0x65645e);
  ventana('fondo', 4.2, 6.4, 1.0, 2.2, D - 0.06, {vidrio: CORT, marco: MARCO, nx: 3});

  // ---------- Satellite dishes and antenna ----------
  const antena = (cx, cy, cz, r, giro) => {
    caja(cx - 0.03, cx + 0.03, HT, cy, cz - 0.03, cz + 0.03, 'metal', 0x6d6d69);
    // dish axis points forward, sideways and up
    const l = Math.sqrt(giro * giro + 1 + 0.49);
    const n = [giro / l, 0.7 / l, -1 / l];
    const h = Math.sqrt(n[0] * n[0] + n[2] * n[2]);
    const u = [-n[2] / h, 0, n[0] / h];
    const v = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
    const pt = (rad, t, d) => {
      const c = Math.cos(t) * rad, s = Math.sin(t) * rad;
      return [cx + u[0] * c + v[0] * s + n[0] * d,
              cy + u[1] * c + v[1] * s + n[1] * d,
              cz + u[2] * c + v[2] * s + n[2] * d];
    };
    const N = 12;
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
      cuad(pt(r * 0.5, t0, 0.04), pt(r * 0.5, t1, 0.04), pt(r, t1, 0.15), pt(r, t0, 0.15), 'metal', 0x9b9c98);
      cuad(pt(0.02, t0, 0), pt(0.02, t1, 0), pt(r * 0.5, t1, 0.04), pt(r * 0.5, t0, 0.04), 'metal', 0x8f908c);
    }
    // feed arm
    const a = pt(r, -Math.PI / 2, 0.15), b = pt(0.05, 0, r * 0.9);
    cuad(a, [a[0] + 0.03, a[1], a[2]], [b[0] + 0.03, b[1], b[2]], b, 'metal', 0x4c4c4a);
  };
  antena(0.85, 9.5, 1.1, 0.42, -0.5);
  antena(1.85, 9.6, 1.4, 0.42, 0.6);
  caja(7.4, 7.43, HT, 10.6, 1.2, 1.23, 'metal', 0x77756f);
  caja(7.2, 7.63, 10.2, 10.22, 1.2, 1.23, 'metal', 0x77756f);
}
