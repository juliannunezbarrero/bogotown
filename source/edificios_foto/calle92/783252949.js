export const medidas = { ancho: 23.8, fondo: 26.4, alto: 37.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c8668, LAD2 = 0x8c775b, ROJO = 0xb8624a, NEGRO = 0x23262c, SILL = 0xc9c8c0;
  const CONC = 0x99968c, MARCO = 0x34383d, SOF = 0xc4c4be, OSC = 0x2b2a29;
  const VID = [0x8ea4b5, 0xb9c4c8, 0x7890a6, 0x566670, 0xa5b5bd, 0x6c859b, 0xc6cccb];
  const N = 9, H = 3.1, S0 = 4.9, HV = 2.05, YS = 3.3;
  const yTop = S0 + (N - 1) * H + HV; // top of the last window row
  const yRoof = yTop + 1.05;
  const yCor = yRoof + 2.5;

  // horizontal underside, visible from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- main volumes ----------
  caja(0.8, 23.0, YS, yRoof, 0.4, 12.3, 'ladrillo', LAD);
  caja(2.2, 23.0, YS, yRoof, 12.3, 14.6, 'ladrillo', LAD);
  caja(0.8, 23.0, YS, yRoof, 14.6, 21.0, 'ladrillo', LAD);
  caja(2.0, 22.0, 0, yRoof, 21.0, 26.2, 'ladrillo', LAD);
  bajo(0.4, 23.4, 0, 21.0, YS - 0.01, 'liso', SOF);

  // full-height brick piers on the sides
  caja(0, 1.1, 0, yCor, 1.3, 4.2, 'ladrillo', LAD);
  caja(0, 1.1, 0, yCor, 11.0, 12.3, 'ladrillo', LAD);
  caja(0.1, 1.1, 0, yCor, 19.6, 21.0, 'ladrillo', LAD);
  caja(22.7, 23.8, 0, yCor, 1.3, 4.2, 'ladrillo', LAD);
  caja(22.7, 23.8, 0, yRoof, 11.0, 12.3, 'ladrillo', LAD);
  caja(22.7, 23.7, 0, yRoof, 19.6, 21.0, 'ladrillo', LAD);

  // ---------- brick bands ----------
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? YS : S0 + (i - 1) * H + HV;
    const y1 = i === N ? yRoof : S0 + i * H;
    // front band, returning around both corners
    caja(0.4, 23.4, y0, y1 - 0.07, 0, 1.32, 'ladrillo', LAD);
    bajo(0.4, 23.4, 0, 1.32, y0, 'ladrillo', LAD2);
    caja(0.36, 23.44, y1 - 0.07, y1, -0.04, 1.32, 'concreto', SILL);
    pano('frente', 0.4, 23.4, y1 - 0.24, y1 - 0.07, -0.012, 'metal', NEGRO);
    pano('izq', 0, 1.3, y1 - 0.24, y1 - 0.07, 0.388, 'metal', NEGRO);
    pano('der', 0, 1.3, y1 - 0.24, y1 - 0.07, 23.412, 'metal', NEGRO);
    // side bands
    const tramos = [[4.2, 11.0], [14.6, 19.6]];
    for (const [a, b] of tramos) {
      caja(0.35, 0.85, y0, y1 - 0.06, a, b, 'ladrillo', LAD);
      bajo(0.35, 0.85, a, b, y0, 'ladrillo', LAD2);
      caja(0.31, 0.85, y1 - 0.06, y1, a, b, 'concreto', SILL);
      pano('izq', a, b, y1 - 0.2, y1 - 0.06, 0.338, 'metal', NEGRO);
      caja(22.95, 23.45, y0, y1 - 0.06, a, b, 'ladrillo', LAD);
      bajo(22.95, 23.45, a, b, y0, 'ladrillo', LAD2);
      caja(22.95, 23.49, y1 - 0.06, y1, a, b, 'concreto', SILL);
    }
    // left balcony slabs
    const yb = i === N ? y1 : y1 - 0.45;
    caja(0.35, 2.25, y0, yb, 12.3, 14.6, 'ladrillo', LAD);
    bajo(0.35, 2.25, 12.3, 14.6, y0, 'concreto', CONC);
    if (i < N) baranda('izq', 12.3, 14.6, yb, 0.42, { alto: 1.0, color: 0x2d2d2d, cada: 0.16 });
  }

  // ---------- typical floors ----------
  const izqX = [0.8, 1.9, 3.75, 5.6, 7.45, 9.3];
  const derX = [15.4, 17.05, 18.7, 20.35, 22.0, 23.0];
  const persiana = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 0.37, 'metal', 0x17191f);
    const n = 15, d = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      const y = y0 + k * d;
      cuad([a, y + 0.02, 0.17], [b, y + 0.02, 0.17], [b, y + d * 0.8, 0.37], [a, y + d * 0.8, 0.37], 'metal', 0x30343e);
    }
  };
  for (let i = 0; i < N; i++) {
    const y0 = S0 + i * H, y1 = y0 + HV;
    // front glazing
    for (let k = 0; k < 5; k++) {
      const c1 = i === 0 ? [6, 6, 6, 3, 4][k] : VID[(i * 3 + k * 2) % 7];
      ventana('frente', izqX[k], izqX[k + 1], y0, y1, 0.38,
        { vidrio: i === 0 ? VID[c1] : c1, marco: MARCO, grosor: 0.05 });
      ventana('frente', derX[k], derX[k + 1], y0, y1, 0.38,
        { vidrio: VID[(i * 2 + k * 3 + 2) % 7], marco: MARCO, grosor: 0.05 });
    }
    // louvres and terracotta panel
    persiana(9.3, 11.4, y0, y1);
    persiana(13.3, 15.4, y0, y1);
    caja(11.4, 13.3, y0, y1, 0.28, 0.42, 'liso', ROJO);
    for (let k = 1; k < 4; k++) {
      const yj = y0 + k * HV / 4;
      pano('frente', 11.4, 13.3, yj - 0.012, yj + 0.012, 0.27, 'liso', 0x7c3f2f);
    }
    // glazed corner returns
    ventana('izq', 0.4, 1.3, y0, y1, 0.78, { vidrio: VID[(i + 1) % 7], marco: MARCO, grosor: 0.05 });
    ventana('der', 0.4, 1.3, y0, y1, 23.02, { vidrio: VID[(i + 3) % 7], marco: MARCO, grosor: 0.05 });

    // left side
    caja(0.62, 0.82, y0, y1, 4.2, 5.6, 'liso', ROJO);
    for (let k = 1; k < 3; k++) {
      const yj = y0 + k * HV / 3;
      pano('izq', 4.2, 5.6, yj - 0.012, yj + 0.012, 0.61, 'liso', 0x7c3f2f);
    }
    ventana('izq', 5.6, 6.2, y0, y1, 0.78, { vidrio: VID[3], marco: MARCO, grosor: 0.06 });
    ventana('izq', 6.2, 8.6, y0, y1, 0.78, { vidrio: VID[(i * 2 + 1) % 7], marco: MARCO, grosor: 0.06 });
    ventana('izq', 8.6, 11.0, y0, y1, 0.78, { vidrio: VID[(i * 3 + 4) % 7], marco: MARCO, grosor: 0.06 });
    // balcony recess
    const yb = y0 - 0.45;
    pano('izq', 12.3, 14.6, yb, y1, 2.18, 'liso', ROJO);
    ventana('izq', 12.6, 13.7, yb, y1 - 0.15, 2.16, { vidrio: VID[3], marco: MARCO });
    pano('frente', 0.8, 2.2, yb, y1, 14.59, 'liso', ROJO);
    ventana('izq', 14.6, 19.6, y0, y1, 0.78, { vidrio: VID[(i * 2 + 4) % 7], marco: MARCO, nx: 3 });
    ventana('izq', 22.4, 23.8, y0 + 0.2, y1, 1.98, { vidrio: VID[(i + 2) % 7], marco: MARCO });

    // right side
    caja(22.98, 23.18, y0, y1, 4.2, 5.6, 'liso', ROJO);
    ventana('der', 5.6, 11.0, y0, y1, 23.02, { vidrio: VID[(i * 2 + 2) % 7], marco: MARCO, nx: 3 });
    ventana('der', 14.6, 19.6, y0, y1, 23.02, { vidrio: VID[(i + 5) % 7], marco: MARCO, nx: 3 });
    ventana('der', 22.4, 23.8, y0 + 0.2, y1, 22.02, { vidrio: VID[(i + 4) % 7], marco: MARCO });

    // back
    ventana('fondo', 3.0, 8.0, y0, y1, 26.22, { vidrio: VID[(i + 1) % 7], marco: MARCO, nx: 3 });
    pano('fondo', 8.0, 9.4, y0, y1, 26.23, 'liso', ROJO);
    ventana('fondo', 10.8, 13.2, y0 + 0.5, y1, 26.22, { vidrio: VID[3], marco: MARCO, nx: 2 });
    pano('fondo', 14.6, 16.0, y0, y1, 26.23, 'liso', ROJO);
    ventana('fondo', 16.0, 21.0, y0, y1, 26.22, { vidrio: VID[(i + 3) % 7], marco: MARCO, nx: 3 });
  }

  // ---------- recessed top level, crown and roof ----------
  const yc = yCor - 1.1;
  caja(0.8, 22.2, yRoof, yCor - 0.35, 1.3, 21.0, 'ladrillo', LAD2);
  ventana('frente', 1.2, 10.4, yRoof + 0.1, yc, 1.28, { vidrio: VID[3], marco: MARCO, nx: 6 });
  pano('frente', 11.4, 13.3, yRoof, yc, 1.27, 'liso', ROJO);
  ventana('frente', 14.2, 21.8, yRoof + 0.1, yc, 1.28, { vidrio: VID[3], marco: MARCO, nx: 5 });
  ventana('izq', 5.6, 11.0, yRoof + 0.1, yc, 0.78, { vidrio: VID[3], marco: MARCO, nx: 3 });
  ventana('izq', 14.6, 19.6, yRoof + 0.1, yc, 0.78, { vidrio: VID[3], marco: MARCO, nx: 3 });
  // crown beam
  caja(0.4, 22.4, yc, yCor, 0.1, 1.5, 'ladrillo', LAD);
  bajo(0.4, 22.4, 0.1, 1.5, yc, 'ladrillo', LAD2);
  caja(0.36, 22.44, yCor, yCor + 0.07, 0.06, 1.5, 'concreto', SILL);
  caja(0.35, 1.0, yc, yCor, 1.5, 21.0, 'ladrillo', LAD);
  bajo(0.35, 1.0, 1.5, 21.0, yc, 'ladrillo', LAD2);
  caja(22.0, 22.4, yc, yCor, 1.5, 21.0, 'ladrillo', LAD);
  bajo(22.0, 22.4, 1.5, 21.0, yc, 'ladrillo', LAD2);
  caja(0.8, 22.4, yc, yCor, 20.7, 21.0, 'ladrillo', LAD);
  techo(1.0, 22.0, 1.5, 20.7, yCor - 0.33, 'concreto', 0x85837d);
  // machine room and rooftop equipment
  caja(9.5, 15.5, yCor - 0.4, 37.4, 9.0, 15.0, 'ladrillo', LAD);
  techo(9.6, 15.4, 9.1, 14.9, 37.39, 'concreto', 0x85837d);
  caja(17.0, 19.0, yCor - 0.4, yCor + 0.6, 10.0, 12.0, 'metal', 0x9a9d9f);
  caja(4.5, 6.5, yCor - 0.4, yCor + 0.5, 12.0, 14.0, 'metal', 0x9a9d9f);
  // low rear roof parapet
  caja(2.0, 22.0, yRoof, yRoof + 0.8, 26.0, 26.2, 'ladrillo', LAD);
  caja(2.0, 2.2, yRoof, yRoof + 0.8, 21.0, 26.0, 'ladrillo', LAD);
  caja(21.8, 22.0, yRoof, yRoof + 0.8, 21.0, 26.0, 'ladrillo', LAD);
  techo(2.2, 21.8, 21.0, 26.0, yRoof + 0.02, 'concreto', 0x85837d);

  // ---------- open ground floor ----------
  caja(0.8, 23.0, 0, YS, 12.3, 21.0, 'ladrillo', LAD2);
  caja(3.0, 8.5, 0, YS, 9.0, 12.3, 'liso', OSC);
  caja(8.5, 23.0, 0, YS, 5.0, 12.3, 'ladrillo', LAD2);
  caja(0.4, 23.4, 0, 0.05, 0.6, 12.3, 'concreto', 0x77756f);
  // walls and exposed concrete columns
  caja(8.0, 9.0, 0, YS, 2.4, 5.0, 'ladrillo', LAD2);
  caja(9.1, 9.9, 0, YS, 0.9, 1.8, 'concreto', CONC);
  caja(14.6, 15.4, 0, YS, 0.9, 1.8, 'concreto', CONC);
  caja(20.4, 22.8, 0, YS, 2.4, 5.0, 'ladrillo', LAD2);
  caja(1.1, 1.7, 0, YS, 7.2, 7.8, 'concreto', CONC);
  // vehicle gate with terracotta slats
  caja(1.05, 8.05, 0.12, 0.24, 4.0, 4.12, 'metal', NEGRO);
  caja(1.05, 8.05, 2.1, 2.22, 4.0, 4.12, 'metal', NEGRO);
  for (const x of [1.1, 3.0, 6.9, 7.9]) caja(x, x + 0.1, 0, 2.22, 3.98, 4.14, 'metal', NEGRO);
  for (let k = 0; k < 38; k++) {
    const x = 1.24 + k * 0.176;
    pano('frente', x, x + 0.12, 0.2, 2.14, 3.99, 'liso', 0xa34a33);
  }
  cuad([3.1, 0.24, 4.05], [3.25, 0.24, 4.05], [6.9, 2.1, 4.05], [6.75, 2.1, 4.05], 'metal', NEGRO);
  // lobby
  ventana('frente', 9.9, 12.0, 0.05, 2.9, 4.98, { vidrio: 0x3d474c, marco: NEGRO, nx: 2 });
  ventana('frente', 12.0, 13.8, 0.05, 2.9, 4.98, { vidrio: 0x4b565b, marco: NEGRO, nx: 2 });
  ventana('frente', 13.8, 15.9, 0.05, 2.9, 4.98, { vidrio: 0x3d474c, marco: NEGRO, nx: 2 });
  // secondary terracotta gate
  pano('frente', 16.4, 20.3, 0.1, 2.2, 4.97, 'liso', 0x6e3021);
  for (let k = 0; k < 20; k++) {
    const x = 16.42 + k * 0.194;
    pano('frente', x, x + 0.13, 0.1, 2.2, 4.94, 'liso', 0xa34a33);
  }
  // stone plaque on the first brick band
  caja(7.6, 8.5, 3.6, 3.98, -0.03, 0.02, 'concreto', 0xc2b7a3);
  // rear door
  pano('fondo', 11.2, 12.8, 0, 2.3, 26.22, 'metal', 0x3a3d40);
}
