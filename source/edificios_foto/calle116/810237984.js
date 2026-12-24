export const medidas = { ancho: 20, fondo: 33.6, alto: 17 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e8ea, W2 = 0xd9dcdf, O = 0x9b8b64, OD = 0x5f553f, MARCO = 0x3a302a;
  const HIERRO = 0x5e3d30, GRIS = 0x8b8a86, ALAMBRE = 0xb4b8bc;
  const vidrios = [0x7f8b94, 0x5d6870, 0x9aa3a8, 0x6d7880, 0x8b959b];
  const PISO = 2.6, B0 = 3.5, HB = 1.1, G = 0.4;

  // ---------- main volumes ----------
  caja(0.02, 19.98, 0, 14.6, G, 15, 'concreto', W);
  caja(2, 18, 0, 14.6, 15, 29, 'concreto', W);
  caja(2, 18, 0, 3, 29, 33.4, 'concreto', W2);
  techo(0.2, 19.8, 0.7, 15, 14.62, 'concreto', GRIS);
  techo(2.2, 17.8, 15, 28.8, 14.62, 'concreto', GRIS);
  techo(2.1, 17.9, 29, 33.3, 3.02, 'concreto', GRIS);
  // roof parapets
  caja(0, 0.2, 14.6, 15.1, 0.42, 15, 'concreto', W);
  caja(19.8, 20, 14.6, 15.1, 0.42, 15, 'concreto', W);
  caja(0.2, 2.2, 14.6, 15.1, 14.8, 15, 'concreto', W);
  caja(17.8, 19.8, 14.6, 15.1, 14.8, 15, 'concreto', W);
  caja(2, 2.2, 14.6, 15.1, 15, 29, 'concreto', W);
  caja(17.8, 18, 14.6, 15.1, 15, 29, 'concreto', W);
  caja(2.2, 17.8, 14.6, 15.1, 28.8, 29, 'concreto', W);
  // ochre strip on the exposed left party wall
  pano('izq', 0.42, 3.4, 0, 14.6, 0, 'concreto', O);

  // ---------- main facade: symmetrical halves ----------
  for (let s = 0; s < 2; s++) {
    const X = (a, b) => s === 0 ? [a, b] : [20 - b, 20 - a];
    const bloque = (a, b, y0, y1, z0, z1, col) => {
      const q = X(a, b);
      caja(q[0], q[1], y0, y1, z0, z1, 'concreto', col);
    };
    const vent = (a, b, y0, y1, v, o) => {
      const q = X(a, b);
      const op = { vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.06 };
      if (o) { op.nx = o[0]; op.ny = o[1]; op.marco = o[2]; }
      ventana('frente', q[0], q[1], y0, y1, G, op);
    };
    // end tower
    bloque(16.9, 17.3, 0, 15.5, 0, 0.6, W);
    bloque(19.6, 20, 0, 15.5, 0, 0.6, W);
    bloque(17.3, 19.6, 13.9, 15.5, 0, 0.6, W);
    bloque(17.3, 19.6, 0, 1.4, 0, 0.42, W);
    bloque(16.86, 20, 15.5, 15.56, -0.04, 0.64, GRIS);
    // recessed vertical strip
    bloque(16.05, 16.9, 0, 15.2, 0.25, 0.6, W2);
    bloque(16.05, 16.9, 15.2, 15.25, 0.22, 0.62, GRIS);
    // white bay next to the centre
    bloque(15.4, 16.05, 0, 15.5, 0, 0.6, W);
    bloque(13.4, 15.4, 13.9, 15.5, 0, 0.6, W);
    bloque(13.1, 13.4, 0, 15.5, 0, 0.6, W);
    bloque(13.06, 16.09, 15.5, 15.56, -0.04, 0.64, GRIS);
    bloque(10.5, 13.1, 0, 1.4, 0.05, 0.42, W);
    bloque(13.4, 15.4, 0, 1.4, 0.05, 0.42, W);
    // tower sill bands
    for (let k = 0; k < 4; k++) {
      const y = B0 + k * PISO;
      bloque(17.02, 19.82, y, y + HB - 0.06, -0.27, 0.42, O);
      bloque(16.98, 19.86, y + HB - 0.06, y + HB, -0.32, 0.42, OD);
    }
    // upper windows
    for (let k = 0; k < 4; k++) {
      const y0 = B0 + HB + k * PISO, y1 = y0 + PISO - HB;
      const v = i => vidrios[(k * 2 + i + s * 3) % 5];
      vent(17.3, 17.72, y0, y1, v(1));
      vent(17.72, 19.6, y0, y1, v(0));
      vent(13.4, 13.78, y0, y1, v(3));
      vent(13.78, 15.4, y0, y1, v(2));
      vent(10.5, 10.88, y0, y1, v(1));
      vent(10.88, 12.72, y0, y1, v(4));
      vent(12.72, 13.1, y0, y1, v(1));
    }
    // ground floor windows with grilles
    vent(17.3, 19.6, 1.4, 3.5, 0x56626a, [8, 4, 0xc9cbc9]);
    vent(13.4, 15.4, 1.4, 3.5, 0x5d6870, [7, 4, 0xc9cbc9]);
    if (s === 0) vent(10.5, 13.1, 1.4, 3.5, 0x6d7880, [8, 4, 0xc9cbc9]);
    else vent(11.4, 13.1, 1.4, 3.5, 0x6d7880, [6, 4, 0xc9cbc9]);
  }

  // central pier
  caja(9.5, 10.5, 0, 13.9, 0, 0.42, 'concreto', W);
  // long central bands
  for (let k = 0; k < 4; k++) {
    const y = B0 + k * PISO;
    caja(4.25, 15.75, y, y + HB - 0.06, -0.27, 0.42, 'concreto', O);
    caja(4.2, 15.8, y + HB - 0.06, y + HB, -0.32, 0.42, 'concreto', OD);
  }
  // ochre central parapet
  caja(6.9, 13.1, 13.9, 15.0, -0.1, 0.6, 'concreto', O);
  caja(6.9, 13.1, 15.0, 15.06, -0.14, 0.64, 'concreto', OD);

  // ---------- entrance: door, landing and stair parapet ----------
  caja(8.6, 8.8, 1.2, 3.5, 0.05, 0.42, 'concreto', W);
  ventana('frente', 8.8, 9.5, 1.3, 3.4, G, { vidrio: 0x8b959b, marco: 0xe2e2de, grosor: 0.1, nx: 2, ny: 5 });
  caja(8.5, 9.8, 1.1, 1.35, -1.0, 0.1, 'concreto', W2);
  cuad([5.6, 1.1, -0.95], [8.5, 1.1, -0.95], [8.5, 3.15, -0.95], [5.6, 1.6, -0.95], 'concreto', W);
  cuad([5.6, 1.1, -0.8], [8.5, 1.1, -0.8], [8.5, 3.15, -0.8], [5.6, 1.6, -0.8], 'concreto', W);
  cuad([5.6, 1.6, -0.95], [8.5, 3.15, -0.95], [8.5, 3.15, -0.8], [5.6, 1.6, -0.8], 'concreto', W);
  cuad([8.5, 1.1, -0.95], [8.5, 1.1, -0.8], [8.5, 3.15, -0.8], [8.5, 3.15, -0.95], 'concreto', W);

  // meter box with its small canopy on the right white pier
  caja(15.55, 16.0, 2.2, 3.05, -0.14, 0.02, 'metal', 0xd5d7d6);
  caja(15.4, 16.15, 3.2, 3.3, -0.25, 0.3, 'concreto', W);

  // ---------- raised front terrace and perimeter wall ----------
  caja(0.05, 19.95, 0, 1.1, -1.27, 0.1, 'concreto', 0x9a9a92);
  caja(0, 20, 0, 2.2, -1.45, -1.25, 'concreto', O);
  caja(0, 1.3, 2.2, 2.6, -1.45, -1.25, 'concreto', O);
  caja(18.7, 20, 2.2, 2.6, -1.45, -1.25, 'concreto', O);
  caja(0, 0.18, 0, 2.6, -1.25, 0, 'concreto', W);
  caja(19.82, 20, 0, 2.6, -1.25, 0, 'concreto', W);
  // basement ventilation slots at the foot of the wall
  const huecos = [[1.6, 5.2], [6.4, 9.2], [10.2, 15.8], [17.6, 19.2]];
  for (const h of huecos) {
    pano('frente', h[0], h[1], 0.03, 0.24, -1.46, 'liso', 0x1d1b19);
    for (let x = h[0] + 0.2; x < h[1]; x += 0.4)
      pano('frente', x, x + 0.04, 0.03, 0.24, -1.47, 'metal', 0x4a3b33);
  }

  // iron fence
  const yT = 3.7;
  caja(1.3, 18.7, 2.27, 2.38, -1.39, -1.31, 'metal', HIERRO);
  caja(0, 1.3, 2.67, 2.78, -1.39, -1.31, 'metal', HIERRO);
  caja(18.7, 20, 2.67, 2.78, -1.39, -1.31, 'metal', HIERRO);
  caja(0, 20, yT, yT + 0.12, -1.39, -1.31, 'metal', HIERRO);
  const NB = 118;
  for (let i = 0; i <= NB; i++) {
    const x = 0.03 + i * (19.92 / NB);
    const y0 = (x < 1.3 || x > 18.68) ? 2.58 : 2.18;
    const g = i % 20 === 0 ? 0.04 : 0.02;
    const xa = Math.min(x, 20 - g);
    caja(xa, xa + g, y0, yT + 0.2, -1.36, -1.34, 'metal', HIERRO);
  }
  for (let s = 0; s < 2; s++) {
    const x0 = s === 0 ? 0.04 : 19.9;
    caja(x0, x0 + 0.06, yT, yT + 0.12, -1.33, 0.02, 'metal', HIERRO);
    caja(x0, x0 + 0.06, 2.62, 2.73, -1.33, 0.02, 'metal', HIERRO);
    for (let j = 1; j < 8; j++) {
      const z = -1.34 + j * 0.165;
      caja(x0 + 0.02, x0 + 0.04, 2.58, yT + 0.2, z, z + 0.02, 'metal', HIERRO);
    }
  }
  // razor wire coils resting on the top rail
  const NR = 36, NS = 8, R = 0.31, r = 0.285;
  for (let i = 0; i < NR; i++) {
    const cx = 0.4 + i * (19.2 / (NR - 1)), cy = yT + 0.38;
    for (let j = 0; j < NS; j++) {
      const a = j / NS * Math.PI * 2, b = (j + 1) / NS * Math.PI * 2;
      cuad(
        [cx + R * Math.cos(a), cy + R * Math.sin(a), -1.35],
        [cx + R * Math.cos(b), cy + R * Math.sin(b), -1.35],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), -1.35],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), -1.35],
        'metal', ALAMBRE);
    }
  }

  // ---------- roof elements ----------
  // ochre wedge visible above the central parapet
  const wx0 = 10.7, wx1 = 12.1, wz0 = 1.5, wz1 = 4.5, wy = 14.6;
  cuad([wx0, wy, wz0], [wx1, wy, wz0], [wx1, 15.2, wz0], [wx0, 16.8, wz0], 'concreto', O);
  cuad([wx0, wy, wz1], [wx1, wy, wz1], [wx1, 15.2, wz1], [wx0, 16.8, wz1], 'concreto', O);
  cuad([wx0, wy, wz0], [wx0, wy, wz1], [wx0, 16.8, wz1], [wx0, 16.8, wz0], 'concreto', O);
  cuad([wx1, wy, wz0], [wx1, wy, wz1], [wx1, 15.2, wz1], [wx1, 15.2, wz0], 'concreto', O);
  cuad([wx0, 16.8, wz0], [wx1, 15.2, wz0], [wx1, 15.2, wz1], [wx0, 16.8, wz1], 'concreto', O);
  // stair and lift core
  caja(8, 12, 14.6, 16.9, 8, 13, 'concreto', W);
  caja(7.9, 12.1, 16.9, 17, 7.9, 13.1, 'concreto', GRIS);
  // small fin at the right party wall
  caja(19.8, 20, 15.5, 16.2, 0.1, 0.6, 'concreto', GRIS);

  // ---------- back and side courtyards ----------
  for (let k = 0; k < 5; k++) {
    const y0 = 2.0 + k * PISO, y1 = y0 + 1.4;
    if (k > 0) {
      for (let i = 0; i < 5; i++) {
        const a = 2.8 + i * 3;
        ventana('fondo', a, a + 2.2, y0, y1, 29, { vidrio: vidrios[(i + k) % 5], marco: MARCO, nx: 2 });
      }
      caja(2, 18, y0 - 0.95, y0 - 0.15, 28.95, 29.1, 'concreto', O);
    }
    for (let i = 0; i < 4; i++) {
      const a = 16.2 + i * 3.2;
      ventana('izq', a, a + 1.8, y0, y1, 2, { vidrio: vidrios[(i + k) % 5], marco: MARCO, nx: 2 });
      ventana('der', a, a + 1.8, y0, y1, 18, { vidrio: vidrios[(i + k + 2) % 5], marco: MARCO, nx: 2 });
    }
  }
  for (let i = 0; i < 3; i++) {
    const a = 3.5 + i * 4.8;
    ventana('fondo', a, a + 3, 0.4, 2.5, 33.4, { vidrio: 0x5d6870, marco: MARCO, nx: 3 });
  }
}
