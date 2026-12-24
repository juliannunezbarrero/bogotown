export const medidas = { ancho: 10.1, fondo: 24.9, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdddd, FASCIA = 0xd3d5d8, SOMBRA = 0xb4b7ba, MARCO = 0xe4e5e5;
  const VID = 0x4b565a, VID2 = 0x3f494c, GRIS = 0x8d9092;
  const W = 10.1, D = 24.9;
  const X0 = 0.35, X1 = 9.75, Z0 = 0.4, Z1 = 24.6;
  const YF = 5.1, YR = 6.75, YT = 7.1;

  // main body, set back beneath the fascia
  caja(X0, X1, 0, YF, Z0, Z1, 'liso', BLANCO);

  // projecting white fascia and parapet
  const a = 0.02, b = W - 0.02;
  caja(a, b, YF, YR, 0, D, 'liso', FASCIA);
  caja(a, b, YR, YT, 0, 0.22, 'liso', FASCIA);
  caja(a, b, YR, YT, D - 0.22, D, 'liso', FASCIA);
  caja(a, a + 0.22, YR, YT, 0.22, D - 0.22, 'liso', FASCIA);
  caja(b - 0.22, b, YR, YT, 0.22, D - 0.22, 'liso', FASCIA);
  techo(a + 0.22, b - 0.22, 0.22, D - 0.22, YR + 0.015, 'concreto', 0x9b9c99);
  // horizontal panel joint in the fascia
  pano('frente', a, b, 6.07, 6.095, -0.01, 'liso', SOMBRA);
  pano('izq', 0, D, 6.07, 6.095, 0.01, 'liso', SOMBRA);
  pano('der', 0, D, 6.07, 6.095, W - 0.01, 'liso', SOMBRA);

  // corner columns
  caja(0.2, 0.62, 0, YF, 0.2, 0.62, 'liso', BLANCO);
  caja(9.48, 9.9, 0, YF, 0.2, 0.62, 'liso', BLANCO);

  // main facade: four equal bays, transom band at mid height
  const fx0 = 0.62, fx1 = 9.48, n = 4, bw = (fx1 - fx0) / n;
  caja(fx0, fx1, 0, 0.12, 0.28, Z0, 'concreto', GRIS);
  caja(fx0, fx1, 2.62, 2.86, 0.24, Z0, 'liso', MARCO);
  caja(fx0, fx1, 4.98, YF, 0.3, Z0, 'metal', MARCO);
  for (let i = 0; i < n; i++) {
    const x0 = fx0 + i * bw, x1 = x0 + bw;
    ventana('frente', x0, x1, 2.86, 4.98, Z0, {vidrio: VID, marco: MARCO, grosor: 0.05});
    if (i !== 2) {
      ventana('frente', x0, x1, 0.12, 2.62, Z0, {vidrio: VID2, marco: MARCO, grosor: 0.06, nx: 2});
    }
  }
  // double glass entrance door
  const dx = fx0 + 2 * bw, dm = dx + bw / 2;
  ventana('frente', dx, dm, 0.12, 2.62, Z0, {vidrio: VID2, marco: MARCO, grosor: 0.1, saliente: 0.08});
  ventana('frente', dm, dx + bw, 0.12, 2.62, Z0, {vidrio: VID2, marco: MARCO, grosor: 0.1, saliente: 0.08});
  caja(dm - 0.16, dm - 0.12, 0.9, 1.6, 0.27, Z0, 'metal', GRIS);
  caja(dm + 0.12, dm + 0.16, 0.9, 1.6, 0.27, Z0, 'metal', GRIS);
  // yellow posters behind the transom line
  caja(0.95, 1.95, 1.9, 2.5, 0.31, Z0, 'liso', 0xd6cf45);
  caja(3.55, 4.5, 1.9, 2.5, 0.31, Z0, 'liso', 0xd6cf45);

  // right side: glazing continues around the corner
  const m = 4, sz0 = 0.62, sz1 = 10.2, sw = (sz1 - sz0) / m;
  caja(X1, 9.87, 0, 0.12, sz0, sz1, 'concreto', GRIS);
  caja(X1, 9.91, 2.62, 2.86, sz0, sz1, 'liso', MARCO);
  caja(X1, 9.85, 4.98, YF, sz0, sz1, 'metal', MARCO);
  for (let i = 0; i < m; i++) {
    const z0 = sz0 + i * sw, z1 = z0 + sw;
    ventana('der', z0, z1, 2.86, 4.98, X1, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('der', z0, z1, 0.12, 2.62, X1, {vidrio: VID2, marco: MARCO, grosor: 0.06, nx: 2});
  }
  caja(X1, 9.9, 0, YF, 10.2, 10.6, 'liso', BLANCO);
  // rear half of the right side: plain wall with high windows
  for (let i = 0; i < 3; i++) {
    const z = 11.6 + i * 4.4;
    ventana('der', z, z + 2.4, 3.5, 4.5, X1, {vidrio: VID, marco: MARCO, nx: 2});
    caja(X1, 9.87, 0, YF, z + 3.25, z + 3.55, 'liso', BLANCO);
  }

  // left side: blank wall with shallow pilasters
  for (let i = 1; i <= 5; i++) {
    const z = 0.4 + i * 4.75;
    caja(0.23, X0, 0, YF, z - 0.15, z + 0.15, 'liso', BLANCO);
  }
  caja(0.31, X0, 0, 0.25, 0.62, Z1, 'concreto', GRIS);

  // back: service door and high windows
  caja(4.4, 5.6, 0, 2.3, Z1, Z1 + 0.05, 'metal', GRIS);
  ventana('fondo', 1.3, 3.5, 3.4, 4.5, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.8, 3.4, 4.5, Z1, {vidrio: VID, marco: MARCO, nx: 2});

  // small light on the left corner column
  caja(0.3, 0.46, 4.72, 4.9, 0.06, 0.2, 'metal', 0x55585a);

  // low rooftop equipment, kept below the parapet
  caja(6.9, 8.5, YR, 7.08, 13, 14.6, 'metal', 0xb9b6ab);
}
