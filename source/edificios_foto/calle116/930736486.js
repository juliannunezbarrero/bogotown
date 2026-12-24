export const medidas = { ancho: 16.3, fondo: 7.8, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.3, D = 7.8, Y0 = 4.7, Y1 = 5.7, R = 0.6, YR = 5.5;
  const AMA = 0xeaa81f, VER = 0x15804a, VERO = 0x0f4a35, BLA = 0xe3e3df, GRIS = 0xb4b5b3,
        SOF = 0xcfcdc5, AZUL = 0x27408f;

  // ---------- Canopy: solid core, rounded white ends ----------
  caja(R, W - R, Y0, YR, 0.02, D - 0.02, 'liso', SOF);
  techo(R, W - R, 0.1, D - 0.1, YR + 0.01, 'concreto', 0xa9a8a2);
  // soffit: closes the canopy from below and ties it to the columns
  cuad([R, Y0 - 0.004, 0], [W - R, Y0 - 0.004, 0], [W - R, Y0 - 0.004, D], [R, Y0 - 0.004, D], 'liso', SOF);
  const N = 6;
  for (let s = 0; s < 2; s++) {
    const X = v => s === 0 ? v : W - v;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI / 2;
      pts.push([R - R * Math.cos(a), R - R * Math.sin(a)]);
    }
    for (let i = 0; i < N; i++) {
      const xa = X(pts[i][0]), za = pts[i][1], xb = X(pts[i + 1][0]), zb = pts[i + 1][1];
      cuad([xa, Y0, za], [xb, Y0, zb], [xb, Y1, zb], [xa, Y1, za], 'liso', BLA);
      cuad([xa, Y0, D - za], [xb, Y0, D - zb], [xb, Y1, D - zb], [xa, Y1, D - za], 'liso', BLA);
      cuad([xa, Y0, za], [xb, Y0, zb], [xb, Y0, D - zb], [xa, Y0, D - za], 'liso', SOF);
      cuad([xa, YR, za], [xb, YR, zb], [xb, YR, D - zb], [xa, YR, D - za], 'concreto', 0xa9a8a2);
    }
    cuad([X(0), Y0, R], [X(0), Y0, D - R], [X(0), Y1, D - R], [X(0), Y1, R], 'liso', BLA);
    // panel joints on the end faces
    for (let k = 1; k < 5; k++) {
      const z = R + (D - 2 * R) * k / 5;
      const xj = s === 0 ? 0.0 : W - 0.012;
      caja(xj, xj + 0.012, Y0 + 0.02, Y1 - 0.02, z - 0.012, z + 0.012, 'liso', 0xa5a6a4);
    }
  }
  // front and back fascias, rising above the roof as a parapet
  caja(R, W - R, Y0, Y1, 0, 0.12, 'liso', AMA);
  caja(R, W - R, Y0, Y1, D - 0.12, D, 'liso', AMA);
  caja(R, W - R, Y1, Y1 + 0.04, 0, 0.14, 'metal', 0xc9c5b4);
  caja(R, W - R, Y1, Y1 + 0.04, D - 0.14, D, 'metal', 0xc9c5b4);

  // white swoosh and green band
  const curva = (x, x0, x1, h) => {
    const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0)));
    return h * Math.sin(t * Math.PI / 2);
  };
  const bandaFrente = (x0, x1, h, p, color) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      cuad([a, Y0, -p], [b, Y0, -p], [b, Y0 + curva(b, x0, x1, h), -p], [a, Y0 + curva(a, x0, x1, h), -p], 'liso', color);
    }
    cuad([x1, Y0, -p], [W - R, Y0, -p], [W - R, Y0 + h, -p], [x1, Y0 + h, -p], 'liso', color);
  };
  bandaFrente(5.3, 7.7, 0.76, 0.015, 0xeeeeea);
  bandaFrente(6.2, 8.4, 0.62, 0.03, VER);
  // thin shadow line under the fascia
  caja(R, W - R, Y0 - 0.03, Y0 + 0.02, 0, 0.08, 'metal', 0xb9b6aa);
  // logo
  aviso('frente', 0.95, 5.0, Y0 + 0.2, Y0 + 0.86, -0.02, 'PETROBRAS', {fondo: AMA, tinta: AZUL});

  // ---------- Soffit: oval trims and light fittings ----------
  const islas = [4.9, 11.6];
  for (const c of islas) {
    const n = 28, ys = Y0 - 0.012;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const P = (t, k) => [c + (2.7 + k) * Math.cos(t), ys, D / 2 + (3.0 + k) * Math.sin(t)];
      cuad(P(a, 0), P(b, 0), P(b, 0.13), P(a, 0.13), 'liso', 0x9d9a90);
    }
  }
  for (const x of [1.6, 8.25, 14.8]) {
    for (const z of [1.7, 6.0]) {
      caja(x - 0.3, x + 0.3, Y0 - 0.07, Y0, z - 0.3, z + 0.3, 'metal', 0x9fa09d);
      caja(x - 0.2, x + 0.2, Y0 - 0.1, Y0 - 0.06, z - 0.2, z + 0.2, 'liso', 0xf3f1e4);
    }
  }

  // ---------- Pump islands, perpendicular to the street ----------
  islas.forEach((c, k) => {
    // kerb
    caja(c - 0.72, c + 0.72, 0, 0.16, 0.45, 7.35, 'concreto', 0x4a4b4b);
    caja(c - 0.74, c + 0.74, 0.1, 0.17, 0.43, 0.6, 'liso', AMA);

    // two wide panelled columns, running up through the canopy to just above its roof
    for (const z of [2.75, 5.35]) {
      caja(c - 0.32, c + 0.32, 0.16, YR + 0.05, z, z + 0.85, 'metal', GRIS);
      caja(c - 0.38, c + 0.38, 0.16, 0.34, z - 0.05, z + 0.9, 'metal', 0x86888a);
      caja(c - 0.325, c + 0.325, 0.34, Y0, z + 0.415, z + 0.435, 'liso', 0x8d8f8f);
    }
    aviso('izq', 2.95, 3.4, 3.2, 3.7, c - 0.335, k === 0 ? '3' : '1', {fondo: GRIS, tinta: 0x2b3032});
    aviso('der', 2.95, 3.4, 3.2, 3.7, c + 0.335, k === 0 ? '4' : '2', {fondo: GRIS, tinta: 0x2b3032});

    // glazed product cabinet between and around the columns
    caja(c - 0.58, c + 0.58, 0.16, 2.72, 3.6, 5.35, 'metal', 0xc4c6c4);
    ventana('izq', 3.75, 4.6, 0.6, 2.3, c - 0.58, {vidrio: 0x4d6460, marco: 0xe2e3df, nx: 1, ny: 4});
    ventana('der', 3.75, 4.6, 0.6, 2.3, c + 0.58, {vidrio: 0x4d6460, marco: 0xe2e3df, nx: 1, ny: 4});
    aviso('izq', 4.72, 5.22, 0.95, 2.1, c - 0.6, 'LUBRICANTES', {fondo: 0xe78a2b, tinta: 0xffffff});
    aviso('der', 4.72, 5.22, 0.95, 2.1, c + 0.6, 'LUBRICANTES', {fondo: 0xe78a2b, tinta: 0xffffff});
    aviso('izq', 3.8, 4.55, 2.36, 2.62, c - 0.6, 'Lubrax', {fondo: 0xe8ebe4, tinta: VER});

    // glazed display on the street side of the front column
    caja(c - 0.6, c + 0.6, 0.16, 2.72, 2.45, 2.78, 'metal', 0xc4c6c4);
    ventana('frente', c - 0.54, c + 0.54, 0.4, 2.62, 2.45, {vidrio: 0x566d6b, marco: 0xe2e3df, nx: 2, ny: 4});
    // rear glazing
    caja(c - 0.6, c + 0.6, 0.16, 2.72, 6.15, 6.45, 'metal', 0xc4c6c4);
    ventana('fondo', c - 0.52, c + 0.52, 0.5, 2.5, 6.45, {vidrio: 0x566d6b, marco: 0xe2e3df, nx: 2, ny: 3});

    // dark green beam with the fuel names
    caja(c - 0.64, c + 0.64, 2.72, 2.96, 0.7, 6.5, 'liso', VERO);
    aviso('izq', 0.85, 2.7, 2.75, 2.93, c - 0.655, 'Diesel  Corriente  Super', {fondo: VERO, tinta: 0xffffff});
    aviso('der', 0.85, 2.7, 2.75, 2.93, c + 0.655, 'Diesel  Corriente  Super', {fondo: VERO, tinta: 0xffffff});

    // front totem carrying the beam
    caja(c - 0.42, c + 0.42, 0.16, 3.0, 0.7, 0.95, 'liso', k === 0 ? VER : 0x5b3a98);
    caja(c - 0.44, c + 0.44, 2.96, 3.22, 0.68, 0.97, 'liso', 0xdfe2dc);
    aviso('frente', c - 0.38, c + 0.38, 2.99, 3.19, 0.665, 'PETROBRAS', {fondo: 0xdfe2dc, tinta: VER});
    if (k === 0) {
      aviso('frente', c - 0.38, c + 0.38, 1.35, 2.0, 0.685, 'COMBUSTIBLE', {fondo: VER, tinta: 0xffffff});
      aviso('frente', c - 0.38, c + 0.38, 0.8, 1.3, 0.685, 'VERIFICADO', {fondo: 0x27a35c, tinta: 0xffffff});
    } else {
      pano('frente', c - 0.36, c + 0.36, 0.5, 2.6, 0.685, 'liso', 0xe9e4ef);
      aviso('frente', c - 0.31, c + 0.31, 1.6, 2.5, 0.67, 'PROMO', {fondo: 0x5b3a98, tinta: 0xffffff});
      pano('frente', c - 0.31, c + 0.31, 0.6, 1.5, 0.67, 'liso', 0x7a58b5);
    }

    // fuel dispenser
    caja(c - 0.46, c + 0.46, 0.16, 0.85, 1.2, 2.25, 'liso', VER);
    caja(c - 0.46, c + 0.46, 0.85, 1.95, 1.2, 2.25, 'liso', 0xdcded9);
    caja(c - 0.48, c + 0.48, 0.82, 0.9, 1.18, 2.27, 'liso', 0xe8c62e);
    caja(c - 0.4, c + 0.4, 1.95, 2.72, 1.3, 1.42, 'metal', 0x8b8d8d);
    caja(c - 0.4, c + 0.4, 1.95, 2.72, 2.03, 2.15, 'metal', 0x8b8d8d);
    for (const s of [-1, 1]) {
      const cara = s < 0 ? 'izq' : 'der';
      ventana(cara, 1.42, 2.03, 1.42, 1.85, c + s * 0.46, {vidrio: 0x26343a, marco: 0x5a5f60, grosor: 0.04, saliente: 0.03});
      const cols = [0x222425, 0xb7352b, 0x222425];
      for (let i = 0; i < 3; i++) {
        const z = 1.32 + i * 0.37;
        const xa = c + s * 0.46, xb = c + s * 0.56;
        // nozzle, and hose from the beam down to it
        caja(Math.min(xa, xb), Math.max(xa, xb), 1.0, 1.28, z, z + 0.09, 'liso', cols[i]);
        const xh = c + s * 0.54;
        caja(xh - 0.018, xh + 0.018, 1.2, 2.74, z + 0.025, z + 0.06, 'liso', 0x1d1e1f);
      }
    }

    // yellow U-shaped guards at both ends
    for (const z of [0.5, 7.15]) {
      caja(c - 0.62, c - 0.52, 0.1, 1.05, z, z + 0.1, 'metal', 0xe5b322);
      caja(c + 0.52, c + 0.62, 0.1, 1.05, z, z + 0.1, 'metal', 0xe5b322);
      caja(c - 0.62, c + 0.62, 0.97, 1.07, z, z + 0.1, 'metal', 0xe5b322);
    }
    // bin beside the rear column
    caja(c - 0.3, c + 0.3, 0.16, 0.85, 6.55, 7.0, 'liso', 0x1f5a3c);
  });

  // ---------- Promotional banner hung from the soffit ----------
  const bx0 = 6.7, bx1 = 10.2, bz = 0.75, nb = 10;
  for (let i = 0; i < nb; i++) {
    const a = bx0 + (bx1 - bx0) * i / nb, b = bx0 + (bx1 - bx0) * (i + 1) / nb;
    const f = x => Y0 - 0.2 - 0.5 * Math.sin((x - bx0) / (bx1 - bx0) * Math.PI);
    cuad([a, f(a), bz], [b, f(b), bz], [b, Y0, bz], [a, Y0, bz], 'liso', 0xe79a2c);
  }
  aviso('frente', 7.3, 8.2, Y0 - 0.45, Y0 - 0.05, bz - 0.015, '10', {fondo: 0xe79a2c, tinta: 0x1d7a3e});

  // ---------- Roof: ribs and drain boxes ----------
  for (let i = 1; i < 8; i++) {
    const x = R + (W - 2 * R) * i / 8;
    caja(x - 0.03, x + 0.03, YR, YR + 0.06, 0.12, D - 0.12, 'metal', 0x969690);
  }
  for (const c of islas) {
    caja(c - 0.2, c + 0.2, YR, YR + 0.12, 3.7, 4.1, 'metal', 0x7f8180);
  }
}
