export const medidas = { ancho: 53.9, fondo: 19.6, alto: 52.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0562f, GR = 0x6f6d69, GRO = 0x4c4b4a, LOSA = 0x99968d, VID = 0x8795a0, OSC = 0x343b42, MAR = 0xb9bbb8;
  const W = 53.9, F = 19.6, Y0 = 5, N = 16, H = 2.75, T = Y0 + N * H, Z = 1.5;
  const s = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  // zócalo de ladrillo
  caja(0, W, 0, Y0, 0, F, 'ladrillo', LAD);
  // cuerpo: dos barras unidas por el centro, con rendija en cada costado
  caja(0.6, W - 0.6, Y0, T, Z, 8.4, 'concreto', GR);
  caja(6, W - 6, Y0, T, 8.4, 11.4, 'liso', GR);
  caja(0.6, W - 0.6, Y0, T, 11.4, F - Z, 'concreto', GR);
  // paño de ladrillo con ventana corrida por piso
  const corrida = (c, a0, a1, p, div) => {
    const o = s(c);
    pano(c, a0 + 0.35, a1 - 0.35, Y0, T - 0.3, p + o * 0.04, 'vidrio', VID);
    for (let i = 0; i <= N; i++) pano(c, a0, a1, i ? Y0 + i * H - 0.35 : Y0, i < N ? Y0 + i * H + 0.85 : T + 1, p + o * 0.12, 'ladrillo', LAD);
    for (let k = 1; k < div; k++) { const a = a0 + (a1 - a0) * k / div; pano(c, a - 0.09, a + 0.09, Y0, T, p + o * 0.08, 'metal', MAR); }
  };
  const chicas = (c, a0, a1, p) => {
    const o = s(c);
    pano(c, a0, a1, Y0, T - 0.4, p + o * 0.04, 'vidrio', OSC);
    for (let i = 0; i <= N; i++) pano(c, a0 - 0.05, a1 + 0.05, i ? Y0 + i * H - 0.8 : Y0, i < N ? Y0 + i * H + 1 : T, p + o * 0.12, 'ladrillo', LAD);
  };
  for (const c of ['frente', 'fondo']) {
    const p = c === 'frente' ? 0 : F, q = c === 'frente' ? Z : F - Z, z0 = Math.min(p, q), z1 = Math.max(p, q);
    for (const X of [x => x, x => W - x]) {
      const cj = (a, b, y0, y1, m, k, d = 0) => caja(X(a), X(b), y0, y1, c === 'frente' ? z0 + d : z0, c === 'frente' ? z1 : z1 - d, m, k);
      const v = (a, b) => [Math.min(X(a), X(b)), Math.max(X(a), X(b))];
      // bloque de esquina, y mirador junto al eje
      cj(0, 8.6, Y0, T + 1, 'ladrillo', LAD);
      corrida(c, ...v(0.5, 8.1), p, 4);
      cj(20.2, 25, Y0, T + 1, 'ladrillo', LAD, 0.35);
      corrida(c, ...v(20.3, 24.9), c === 'frente' ? 0.35 : F - 0.35, 3);
      // pantalla gris entre las dos columnas de balcones
      cj(13.8, 14.8, Y0, T + 3, 'concreto', GR);
      for (const [a, b, alto] of [[8.6, 13.8, 0], [14.8, 20.2, 5]]) {
        pano(c, ...v(a + 0.3, b - 0.3), Y0, T - 0.4, q + s(c) * 0.04, 'vidrio', OSC);
        for (let i = 0; i < N; i++) {
          const la = i >= N - alto;
          cj(a, b, Y0 + i * H - 0.2, Y0 + i * H + (la ? 0.95 : 0.12), la ? 'ladrillo' : 'liso', la ? LAD : LOSA, 0.15);
          if (!la) pano(c, ...v(a, b), Y0 + i * H + 0.55, Y0 + i * H + 0.95, c === 'frente' ? 0.2 : F - 0.2, 'metal', 0x55585a);
        }
        cj(a, b, T - 0.3, T + 0.2, 'concreto', GR);
      }
      // pórtico gris del remate
      cj(8.6, 20.2, T + 2.4, T + 3, 'concreto', GR, 0.2);
      cj(8.6, 9.2, T, T + 3, 'concreto', GR, 0.2);
    }
    // pantalla oscura del eje
    caja(25, 28.9, Y0, T + 1.6, c === 'frente' ? -0.3 : z0, c === 'frente' ? z1 : F + 0.3, 'concreto', GRO);
  }
  // costados: esquina de ladrillo con ventana chica, muros grises ciegos y rendija con ventanas
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0 : W, q = c === 'izq' ? 0.6 : W - 0.6;
    const lo = Math.min(p, q), hi = Math.max(p, q);
    caja(lo, hi, Y0, T + 1, 3.2, 8.4, 'concreto', GR);
    caja(lo, hi, Y0, T + 1, 11.4, F - 3.2, 'concreto', GR);
    for (const [a, b] of [[Z, 3.2], [F - 3.2, F - Z]]) { caja(lo, hi, Y0, T + 1, a, b, 'ladrillo', LAD); chicas(c, a + 0.4, b - 0.4, p); }
    corrida(c, 8.5, 11.3, c === 'izq' ? 6 : W - 6, 2);
    // respiraderos cuadrados del zócalo
    for (let k = 0; k < 8; k++) pano(c, 1.6 + k * 2.2, 2.3 + k * 2.2, 3.2, 3.8, p + s(c) * 0.04, 'liso', OSC);
  }
  // acceso
  ventana('frente', 24.2, 29.7, 0.2, 3, 0, { vidrio: OSC, marco: 0x3a3c3e, nx: 4 });
  caja(23.6, 30.3, 3.1, 3.5, -1.2, 0.1, 'concreto', GR);
  for (const x of [3, 11, 37, 45]) ventana('frente', x, x + 5.5, 2, 3.6, 0, { vidrio: OSC, marco: 0x3a3c3e, nx: 3 });
  // ático retirado y cuartos de máquinas
  caja(10, 22, T, T + 2.8, 4.5, 15.5, 'ladrillo', LAD);
  caja(32, 44, T, T + 2.8, 4.5, 15.5, 'ladrillo', LAD);
  caja(24, 30, T, 52.5, 6, 14, 'concreto', GR);
  techo(0.7, W - 0.7, Z, F - Z, T + 0.05, 'concreto', 0x8d8a82);
}
