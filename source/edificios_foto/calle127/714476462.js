export const medidas = { ancho: 12.9, fondo: 19.2, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a4a38, LAD2 = 0x74402f, BLANCO = 0xdcdad3, CREMA = 0xcfc8ba;
  const MARCO = 0xe4e4e0, VID = 0x5d6b72, OSC = 0x24262a, TEJA = 0x8f5a45, GRIS = 0xb9b5ac;
  const X0 = 0.1, X1 = 12.9, R = 0.7;
  const C0 = 3.25, C1 = 9.85;
  const YV = 5.0, YT = 10.45, YC = 2.6;

  // ---------- Volumes ----------
  caja(X0, X1, YV, YT, 0, 7.7, 'ladrillo', LAD);
  caja(X0, X1, 0, YV, R, 7.7, 'liso', BLANCO);
  caja(C0, C1, YC, YV, 0, R, 'ladrillo', LAD);
  caja(C0, C0 + 0.3, 0, YC, 0, R, 'ladrillo', LAD);
  caja(C1 - 0.3, C1, 0, YC, 0, R, 'ladrillo', LAD);
  caja(2.7, 10.7, 0, YT, 7.7, 10, 'concreto', CREMA);
  caja(X0, X1, 0, YT, 10, 19.1, 'concreto', CREMA);

  // ---------- Scalloped arches below the overhangs ----------
  function arcos(a0, a1, y, n) {
    const z = -0.1, w = (a1 - a0) / n, S = 8;
    caja(a0, a1, y, y + 0.1, -0.14, 0, 'concreto', GRIS);
    for (let i = 0; i < n; i++) {
      const s = a0 + i * w;
      const f = t => y - 0.27 + 0.2 * Math.sin(Math.PI * t);
      for (let k = 0; k < S; k++) {
        const t0 = k / S, t1 = (k + 1) / S;
        const xa = s + t0 * w, xb = s + t1 * w;
        cuad([xa, f(t0), z], [xb, f(t1), z], [xb, y + 0.02, z], [xa, y + 0.02, z], 'ladrillo', LAD2);
        cuad([xa, f(t0), z], [xb, f(t1), z], [xb, f(t1), 0.12], [xa, f(t0), 0.12], 'concreto', GRIS);
      }
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - 0.06, Math.max(a0 + 0.06, a0 + i * w));
      caja(c - 0.06, c + 0.06, y - 0.29, y, -0.11, 0.12, 'ladrillo', LAD2);
    }
  }
  arcos(X0, C0, YV, 4);
  arcos(C1, X1, YV, 4);
  arcos(C0 + 0.3, C1 - 0.3, YC, 6);

  // ---------- Main facade: two upper storeys ----------
  const op = (nx) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx, ny: 1 });
  for (const y of [6.0, 8.65]) {
    ventana('frente', 0.45, 2.85, y, y + 1.28, 0, op(3));
    ventana('frente', 4.4, 8.45, y, y + 1.28, 0, op(5));
    ventana('frente', 9.98, 12.3, y, y + 1.28, 0, op(3));
    caja(0.4, 2.9, y - 0.08, y, -0.08, 0, 'ladrillo', LAD2);
    caja(4.35, 8.5, y - 0.08, y, -0.08, 0, 'ladrillo', LAD2);
    caja(9.93, 12.35, y - 0.08, y, -0.08, 0, 'ladrillo', LAD2);
  }

  // ---------- Main facade: raised first storey ----------
  ventana('frente', 0.5, 2.9, 3.3, 4.62, R, op(3));
  ventana('frente', 10.1, 12.5, 3.3, 4.62, R, op(3));
  ventana('frente', 4.55, 6.25, 3.3, 4.55, 0, op(2));
  ventana('frente', 6.45, 8.4, 3.3, 4.55, 0, op(2));
  caja(4.5, 8.45, 3.22, 3.3, -0.08, 0, 'ladrillo', LAD2);
  caja(0.45, 2.95, 3.22, 3.3, R - 0.08, R, 'liso', BLANCO);
  caja(10.05, 12.55, 3.22, 3.3, R - 0.08, R, 'liso', BLANCO);
  // white security grilles
  for (let k = 1; k < 7; k++) {
    const y = 3.3 + k * 0.185;
    caja(0.52, 2.88, y, y + 0.04, R - 0.09, R, 'metal', MARCO);
    if (k < 6) caja(4.57, 6.23, y, y + 0.04, -0.09, 0, 'metal', MARCO);
  }
  for (let k = 1; k < 10; k++) {
    const x = 10.1 + k * 0.24;
    caja(x, x + 0.025, 3.35, 4.57, R - 0.08, R, 'metal', 0xc9c6bd);
  }

  // ---------- Semi-basement / entrance / garage ----------
  ventana('frente', 1.0, 3.1, 1.35, 2.05, R, { vidrio: OSC, marco: 0x3a3b3d, nx: 3 });
  ventana('frente', 3.7, 5.1, 1.35, 2.05, R, { vidrio: OSC, marco: 0x3a3b3d, nx: 2 });
  ventana('frente', 5.5, 6.5, 0.15, 2.15, R, { vidrio: OSC, marco: 0x4a2c20, nx: 2 });
  caja(6.6, 7.6, 0, 2.2, R - 0.08, R, 'liso', 0x3b2219);
  caja(6.68, 7.52, 0.05, 2.12, R - 0.12, R - 0.08, 'liso', 0x5e3424);
  caja(7.4, 7.45, 0.95, 1.15, R - 0.16, R - 0.12, 'metal', 0xb8a878);
  ventana('frente', 7.7, 9.3, 0.15, 2.15, R, { vidrio: OSC, marco: 0x4a2c20, nx: 2 });
  // slatted wooden garage door
  pano('frente', 10.0, 12.75, 0, 2.3, R - 0.02, 'liso', 0x231a16);
  for (let k = 0; k < 8; k++) {
    const y = 0.06 + k * 0.28;
    caja(10.05, 12.7, y, y + 0.19, R - 0.08, R, 'liso', 0x66432f);
  }
  for (const x of [9.97, 11.33, 12.7]) caja(x, x + 0.08, 0, 2.32, R - 0.1, R, 'metal', 0x2c2826);
  // globe lamp and its bracket on the brick wall
  caja(6.3, 6.36, 2.98, 3.03, -0.2, 0, 'metal', 0x2c2c2c);
  caja(6.22, 6.44, 2.76, 2.98, -0.28, -0.06, 'liso', 0xf2f0e8);

  // ---------- Eaves and tiled roofs ----------
  caja(X0, X1, 10.18, YT, -0.45, 0, 'liso', 0xe0ded8);
  caja(X0, X1, 10.34, 10.47, -0.52, -0.45, 'metal', 0xa9aaa8);

  function tejado(z0, zr, z1, yr, colGable) {
    inclinado(X0, X1, YT, z0, yr, zr, 'ladrillo', TEJA);
    inclinado(X0, X1, yr, zr, YT, z1, 'ladrillo', TEJA);
    for (const x of [X0, X1])
      cuad([x, YT, z0], [x, yr, zr], [x, YT, z1], [x, YT - 0.15, zr], 'ladrillo', colGable);
    caja(X0, X1, yr - 0.08, yr + 0.07, zr - 0.12, zr + 0.12, 'ladrillo', 0x7d4c3a);
  }
  tejado(-0.45, 3.9, 7.7, 11.9, LAD);
  tejado(10, 14.6, 19.1, 11.9, CREMA);
  techo(2.7, 10.7, 7.7, 10, YT + 0.01, 'concreto', 0x8d8a84);

  // ---------- Chimneys ----------
  caja(4.9, 6.1, 10.5, 13.4, 2.5, 3.4, 'ladrillo', LAD);
  caja(4.8, 6.2, 13.4, 13.55, 2.4, 3.5, 'ladrillo', LAD2);
  caja(4.9, 6.1, 13.55, 13.7, 2.5, 3.4, 'ladrillo', LAD2);
  caja(4.84, 6.16, 12.4, 12.48, 2.44, 3.46, 'ladrillo', LAD2);
  pano('frente', 5.15, 5.85, 12.75, 13.15, 2.48, 'liso', 0x1c1816);
  pano('fondo', 5.15, 5.85, 12.75, 13.15, 3.42, 'liso', 0x1c1816);
  pano('izq', 2.7, 3.2, 12.75, 13.15, 4.88, 'liso', 0x1c1816);
  pano('der', 2.7, 3.2, 12.75, 13.15, 6.12, 'liso', 0x1c1816);
  caja(9.6, 10.3, 10.5, 12.7, 12.6, 13.2, 'ladrillo', LAD);
  caja(9.52, 10.38, 12.7, 12.85, 12.52, 13.28, 'ladrillo', LAD2);

  // ---------- Light wells and back facade (inferred) ----------
  for (const y of [3.3, 6.0, 8.65]) {
    ventana('izq', 8.2, 9.5, y, y + 1.2, 2.7, op(2));
    ventana('der', 8.2, 9.5, y, y + 1.2, 10.7, op(2));
    ventana('fondo', 0.7, 3.1, y, y + 1.28, 19.1, op(3));
    ventana('fondo', 4.6, 8.4, y, y + 1.28, 19.1, op(4));
    ventana('fondo', 9.9, 12.3, y, y + 1.28, 19.1, op(3));
  }
  ventana('fondo', 0.7, 3.1, 0.9, 2.1, 19.1, op(3));
  ventana('fondo', 5.2, 7.8, 0.1, 2.2, 19.1, op(3));
  ventana('fondo', 9.9, 12.3, 0.9, 2.1, 19.1, op(3));
}
