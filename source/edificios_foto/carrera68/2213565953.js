export const medidas = { ancho: 12.3, fondo: 39.4, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a69c, GRIS2 = 0x8b887f, NARANJA = 0xb47a3c, BLANCO = 0xe6e5df;
  const TEJA = 0x35565c, TEJA2 = 0x2f4d54, TEJAO = 0x263f46, CUBIERTA = 0x4a5a5c;
  const MARCO = 0x2b2d2f, VID = 0x37424a;
  const YE = 7.5, YT = 10.3, PISO = 2.5;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05 };

  // Mansard roof: flared eave, shingled slopes and flat cap
  function mansarda(x0, x1, z0, z1, yT, il, ir, fr, bk){
    caja(x0, x1, YE - 0.12, YE + 0.06, z0, z1, 'liso', TEJAO);
    cuad([x0, YE - 0.125, z0], [x1, YE - 0.125, z0], [x1, YE - 0.125, z1], [x0, YE - 0.125, z1], 'liso', GRIS2);
    const n = 8, b = YE + 0.06;
    for (let i = 0; i < n; i++){
      const t = i / n, u = (i + 1) / n;
      const ya = b + (yT - b) * t, yb = b + (yT - b) * u;
      const c = i % 2 ? TEJA2 : TEJA;
      const A = [x0 + il * t, x1 - ir * t, z0 + fr * t, z1 - bk * t];
      const B = [x0 + il * u, x1 - ir * u, z0 + fr * u, z1 - bk * u];
      cuad([A[0], ya, A[2]], [A[1], ya, A[2]], [B[1], yb, B[2]], [B[0], yb, B[2]], 'liso', c);
      cuad([A[1], ya, A[3]], [A[0], ya, A[3]], [B[0], yb, B[3]], [B[1], yb, B[3]], 'liso', c);
      cuad([A[0], ya, A[3]], [A[0], ya, A[2]], [B[0], yb, B[2]], [B[0], yb, B[3]], 'liso', c);
      cuad([A[1], ya, A[2]], [A[1], ya, A[3]], [B[1], yb, B[3]], [B[1], yb, B[2]], 'liso', c);
    }
    techo(x0 + il, x1 - ir, z0 + fr, z1 - bk, yT, 'liso', CUBIERTA);
  }

  // Narrow dormer embedded in the slope; e = eave plane of that face
  const D0 = 8.35, D1 = 9.55;
  function buharda(cara, c, e){
    const w = 0.42;
    const s = (cara === 'frente' || cara === 'izq') ? 1 : -1;
    const p = e + s * 0.26, q = e + s * 1.0;
    const a = Math.min(p, q), b = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') {
      caja(c - w, c + w, D0 - 0.1, D1, a, b, 'liso', TEJAO);
    } else {
      caja(a, b, D0 - 0.1, D1, c - w, c + w, 'liso', TEJAO);
    }
    ventana(cara, c - w + 0.08, c + w - 0.08, D0, D1 - 0.1, p, op);
  }

  function vent(cara, c, w, f, p, alto, nx){
    const top = f * PISO + 2.3;
    ventana(cara, c - w / 2, c + w / 2, top - alto, top, p,
      { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: 1 });
  }

  // ---------- Main volumes ----------
  caja(0.6, 10.4, 0, YE, 1.3, 13.0, 'ladrillo', GRIS);
  caja(4.2, 8.6, 0, YE, 0.75, 5.0, 'ladrillo', NARANJA);
  caja(8.6, 10.42, 0, YE, 0.98, 5.0, 'ladrillo', GRIS);
  caja(1.1, 10.4, 0, YE, 12.9, 37.8, 'ladrillo', GRIS);
  caja(2.8, 6.2, 0, YE, 37.0, 38.7, 'ladrillo', NARANJA);

  // Plinths
  caja(0.55, 4.2, 0, 0.35, 1.25, 13.05, 'concreto', GRIS2);
  caja(4.16, 8.64, 0, 0.35, 0.7, 2.0, 'concreto', GRIS2);
  caja(8.6, 10.46, 0, 0.35, 0.93, 4.6, 'concreto', GRIS2);
  caja(1.05, 3.0, 0, 0.35, 13.0, 37.85, 'concreto', GRIS2);

  // ---------- Mansard roofs ----------
  mansarda(0.25, 10.75, 0.95, 13.3, YT, 1.0, 1.0, 1.0, 0.3);
  mansarda(4.0, 10.8, 0.45, 6.5, YT + 0.04, 0.35, 1.0, 1.0, 0.3);
  mansarda(0.75, 10.75, 12.9, 38.25, YT - 0.2, 1.0, 1.0, 0.2, 1.0);
  mansarda(2.5, 6.5, 36.0, 39.05, YT - 0.16, 0.4, 0.4, 1.0, 1.0);

  // ---------- Main facade ----------
  for (let f = 0; f < 3; f++){
    vent('frente', 3.3, 0.65, f, 1.3, 1.0);
    vent('frente', 5.2, 0.6, f, 0.75, 0.9);
    // window with white side shutters
    vent('frente', 7.2, 0.75, f, 0.75, 1.6);
    const y1 = f * PISO + 2.33, y0 = y1 - 1.66;
    caja(6.36, 6.8, y0, y1, 0.67, 0.78, 'liso', BLANCO);
    caja(7.6, 8.04, y0, y1, 0.67, 0.78, 'liso', BLANCO);
    vent('frente', 9.35, 0.6, f, 0.98, 0.95);
  }
  buharda('frente', 3.05, 0.95);
  buharda('frente', 5.2, 0.45);
  buharda('frente', 7.2, 0.45);
  buharda('frente', 9.0, 0.45);

  // ---------- Left side: front block ----------
  for (const z of [4.2, 8.8]){
    for (let f = 0; f < 3; f++) vent('izq', z, 1.5, f, 0.6, 1.6, 2);
    buharda('izq', z, 0.25);
  }
  for (let f = 0; f < 3; f++) vent('izq', 11.5, 0.6, f, 0.6, 0.9);

  // ---------- Left side: rear block ----------
  const zs = [15.2, 18.4, 21.6, 25.6, 28.8, 32.0, 35.4];
  for (let i = 0; i < zs.length; i++){
    const w = i % 3 === 2 ? 0.8 : 1.4;
    for (let f = 0; f < 3; f++) vent('izq', zs[i], w, f, 1.1, 1.5, w > 1 ? 2 : 1);
    buharda('izq', zs[i], 0.75);
  }
  // Entrance and its small canopy
  caja(1.0, 1.2, 0, 2.25, 22.95, 24.25, 'liso', BLANCO);
  ventana('izq', 23.05, 24.15, 0.05, 2.15, 1.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(0.35, 1.2, 2.3, 2.42, 22.7, 24.5, 'concreto', GRIS2);

  // Downpipes
  caja(0.52, 0.62, 0, YE - 0.1, 12.6, 12.7, 'metal', 0x77756e);
  caja(1.02, 1.12, 0, YE - 0.1, 27.15, 27.25, 'metal', 0x77756e);

  // ---------- Right side: oblique projecting bays ----------
  function cuerpo(muro, alero, alto, yT){
    const n = muro.length;
    for (let i = 0; i < n - 1; i++){
      const a = muro[i], b = muro[i + 1];
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], YE, b[1]], [a[0], YE, a[1]], 'ladrillo', GRIS);
      const c = alero[i], d = alero[i + 1], e = alto[i], g = alto[i + 1];
      cuad([c[0], YE - 0.12, c[1]], [d[0], YE - 0.12, d[1]], [d[0], YE + 0.06, d[1]], [c[0], YE + 0.06, c[1]], 'liso', TEJAO);
      cuad([a[0], YE - 0.12, a[1]], [b[0], YE - 0.12, b[1]], [d[0], YE - 0.12, d[1]], [c[0], YE - 0.12, c[1]], 'liso', GRIS2);
      cuad([c[0], YE + 0.06, c[1]], [d[0], YE + 0.06, d[1]], [g[0], yT, g[1]], [e[0], yT, e[1]], 'liso', TEJA);
      // glazing on the long oblique walls
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
      if (L > 3){
        const nx = dz / L * 0.025, nz = -dx / L * 0.025;
        const m = Math.max(1, Math.floor(L / 2.9));
        for (let k = 0; k < m; k++){
          const c0 = (k + 0.5) / m;
          for (let f = 0; f < 3; f++){
            const y1 = f * PISO + 2.3;
            for (const q of [[0.68, 0.06, MARCO, 'liso', 0.6], [0.6, 0, VID, 'vidrio', 1]]){
              const t0 = c0 - q[0] / L, t1 = c0 + q[0] / L;
              const X0 = a[0] + dx * t0 + nx * q[4], Z0 = a[1] + dz * t0 + nz * q[4];
              const X1 = a[0] + dx * t1 + nx * q[4], Z1 = a[1] + dz * t1 + nz * q[4];
              cuad([X0, y1 - 1.4 - q[1], Z0], [X1, y1 - 1.4 - q[1], Z1], [X1, y1 + q[1], Z1], [X0, y1 + q[1], Z0], q[3], q[2]);
            }
          }
        }
      }
    }
    const p = alto;
    if (n === 3) {
      cuad([p[0][0], yT, p[0][1]], [p[1][0], yT, p[1][1]], [p[2][0], yT, p[2][1]], [p[0][0] - 0.1, yT, (p[0][1] + p[2][1]) / 2], 'liso', CUBIERTA);
    } else {
      cuad([p[0][0], yT, p[0][1]], [p[1][0], yT, p[1][1]], [p[2][0], yT, p[2][1]], [p[3][0], yT, p[3][1]], 'liso', CUBIERTA);
    }
  }
  cuerpo(
    [[10.38, 5.5], [11.8, 6.4], [10.38, 15.4]],
    [[10.7, 4.95], [12.15, 5.95], [10.7, 15.7]],
    [[9.6, 5.9], [11.1, 7.0], [9.6, 14.8]], YT - 0.08);
  cuerpo(
    [[10.38, 24.3], [11.7, 25.4], [11.0, 30.7], [10.38, 34.0]],
    [[10.7, 24.0], [12.05, 25.2], [11.35, 30.8], [10.7, 34.4]],
    [[9.6, 24.9], [11.05, 26.1], [10.4, 30.4], [9.6, 33.5]], YT - 0.14);

  // Windows on the straight stretches of the right side
  for (const z of [3.0, 17.6, 20.0, 22.4, 35.9]){
    const p = z < 5 ? 10.42 : 10.4;
    for (let f = 0; f < 3; f++) vent('der', z, 1.1, f, p, 1.4, 2);
    buharda('der', z, z < 5 ? 10.8 : 10.75);
  }

  // ---------- Back ----------
  for (let f = 0; f < 3; f++){
    vent('fondo', 1.95, 0.7, f, 37.8, 1.0);
    vent('fondo', 4.5, 0.8, f, 38.7, 1.6);
    const y1 = f * PISO + 2.33, y0 = y1 - 1.66;
    caja(3.62, 4.06, y0, y1, 38.67, 38.78, 'liso', BLANCO);
    caja(4.94, 5.38, y0, y1, 38.67, 38.78, 'liso', BLANCO);
    vent('fondo', 7.5, 1.1, f, 37.8, 1.4, 2);
    vent('fondo', 9.4, 0.6, f, 37.8, 0.95);
  }
  buharda('fondo', 4.5, 39.05);
  buharda('fondo', 7.6, 38.25);
  buharda('fondo', 9.1, 38.25);

  // ---------- Rooftop: TV antenna and small dish ----------
  caja(3.2, 3.25, YT - 0.05, 11.4, 4.0, 4.05, 'metal', 0x6d7072);
  caja(2.7, 3.75, 11.2, 11.24, 4.0, 4.04, 'metal', 0x6d7072);
  caja(2.85, 2.89, 11.18, 11.26, 3.75, 4.3, 'metal', 0x6d7072);
  caja(3.5, 3.54, 11.18, 11.26, 3.8, 4.25, 'metal', 0x6d7072);
  caja(6.6, 6.66, YT, 10.85, 2.6, 2.66, 'metal', 0x6d7072);
  cuad([6.3, 10.6, 2.58], [6.95, 10.6, 2.58], [6.95, 11.05, 2.75], [6.3, 11.05, 2.75], 'metal', 0x8d9092);
}
