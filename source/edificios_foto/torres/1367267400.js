export const medidas = { ancho: 30.9, fondo: 21.6, alto: 49.5 };
export default function edificio({caja, pano, cuad, ventana}){
  const BLA = 0xbbbab6, LAD = 0x9b5b41, VID = 0x55646c, MAR = 0x2d2b2a, OSC = 0x4a4644, GRI = 0x8a8987;
  const Y0 = 3.6, H = 2.85, N = 15, YT = Y0 + N * H, YP = YT + 0.7;
  // Tramo de muro entre dos puntos de la planta (recorrida con el exterior a la izquierda del avance), separado o metros
  const muro = (A, B, o, y0, y1, mat, col, t0 = 0, t1 = 1) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), nx = dz / l * o, nz = -dx / l * o;
    const a = [A[0] + dx * t0 + nx, A[1] + dz * t0 + nz], b = [A[0] + dx * t1 + nx, A[1] + dz * t1 + nz];
    cuad([a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], mat, col);
  };
  const tapa = (P, c, y, mat, col) => { for (let i = 0; i < P.length; i += 2) {
    const a = P[i], b = P[(i + 1) % P.length], d = P[(i + 2) % P.length];
    if (i + 1 < P.length) cuad([c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], mat, col);
    else cuad([c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, b[1]], mat, col);
  } };
  // Planta abanicada: b = franjas blancas y vidrio (con cuántos paños), l = ladrillo
  const P = [[0.2, 10.6], [3.4, 9], [3, 7.9], [6.9, 5.7], [6.5, 4.7], [8.2, 3.6], [8.2, 1.1], [14.3, 1.2], [14.6, 0.2], [20.4, 0.2],
    [21.8, 0.2], [21.7, 2.2], [26.9, 6.4], [26.5, 7.5], [30.7, 10.2], [26.5, 19], [15.7, 16.9], [5.1, 21.4]];
  const T = ['b1', 'l', 'l', 'l', 'l', 'l', 'b2', 'l', 'b2', 'l', 'v', 'b2', 'l', 'b2', 'b2', 'b2', 'b2', 'b2'];
  P.forEach((A, k) => {
    const B = P[(k + 1) % P.length], t = T[k];
    if (t === 'l' || t === 'v') {
      muro(A, B, 0, 0, YP, 'ladrillo', LAD);
      if (t === 'v') for (let i = 0; i < N; i++) muro(A, B, 0.05, Y0 + i * H + 1, Y0 + i * H + 2.3, 'vidrio', VID, 0.2, 0.8);
      return;
    }
    const n = +t[1], e = 0.2 / Math.hypot(B[0] - A[0], B[1] - A[1]);   // e: solape en las esquinas
    muro(A, B, 0, 0, YP, 'vidrio', VID);
    for (let j = 0; j < n; j++) {
      const t0 = j / n, t1 = (j + 1) / n, o = j ? 0.12 : 0.26, w = t1 - t0;
      // Un antepecho blanco por piso y paño; el segundo paño va más adentro
      for (let i = 0; i <= N; i++) muro(A, B, o, Y0 + i * H - 0.4, i < N ? Y0 + i * H + 0.95 : YP, 'liso', BLA, j ? t0 : -e, j < n - 1 ? t1 : 1 + e);
      muro(A, B, 0.06, Y0, YT, 'liso', BLA, t0 + w * 0.32, t0 + w * 0.36);
      muro(A, B, 0.06, Y0, YT, 'liso', BLA, t0 + w * 0.68, t0 + w * 0.72);
    }
    // Borde de ladrillo y primer piso retraído a la vista
    muro(A, B, 0.08, 0, Y0 - 0.4, 'liso', OSC, 0, 0.12); muro(A, B, 0.08, 0, Y0 - 0.4, 'liso', OSC, 0.88, 1);
    muro(A, B, 0.06, 0, 0.7, 'ladrillo', LAD);
  });
  tapa(P, [15.2, 10], YP - 0.05, 'concreto', GRI);
  // Entrada con marquesina blanca
  ventana('frente', 15.4, 19.8, 0.05, 2.9, 0.1, { vidrio: 0x2b353b, marco: MAR, nx: 4 });
  caja(14.6, 21.4, 2.9, 3.5, -1, 0.3, 'liso', BLA);
  caja(15, 15.5, 0, 2.9, -0.9, -0.4, 'liso', OSC); caja(20.5, 21, 0, 2.9, -0.9, -0.4, 'liso', OSC);
  // Remate: cuartos de ladrillo
  caja(9, 15.4, YP - 0.1, 49.5, 5, 11, 'ladrillo', LAD); caja(17.5, 21.5, YP - 0.1, 48.6, 5, 10, 'ladrillo', LAD);
}
