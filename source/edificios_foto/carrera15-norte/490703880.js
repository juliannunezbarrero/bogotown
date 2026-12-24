export const medidas = { ancho: 24.6, fondo: 18.0, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf1f1ee, W2 = 0xe4e4e0, LINEA = 0xc4c5c3, MARCO = 0xe9e9e6;
  const VID = 0x9fb0ae, VOSC = 0x56625f, PIEDRA = 0x8d7b68, PIEDRA2 = 0x75675a;
  const ESC = 0xcfc0a6, GRAVA = 0xdedbd2, VERDE = 0x5f7f3c, VERDE2 = 0x3f5a2a;
  const LONA = 0xe3e3cc, GRIS = 0x8b8d8c, METAL = 0x9a9c9c, OSC = 0x33383a;
  const G = 0.9;       // ground floor plane, set back under the overhang
  const Y1 = 4.85;     // underside of the overhang
  const YR = 14.5;     // roof slab
  const YP = 14.9;     // parapet top

  // ---------- Ground floor volumes ----------
  caja(3.8, 9.2, 0, Y1, G, 18, 'liso', W);
  caja(9.2, 12.9, 0, Y1, 2.6, 18, 'liso', W);
  caja(12.9, 20.5, 0, Y1, G, 18, 'liso', W);
  caja(20.5, 24.6, 2.0, Y1, G, 2.5, 'liso', W);
  caja(24.05, 24.6, 0, 2.0, G, 2.5, 'liso', W);
  caja(20.5, 24.6, 0, Y1, 2.5, 18, 'liso', W);

  // ---------- Left single-storey wing ----------
  caja(0.1, 3.8, 0, 6.1, G, 18, 'liso', W);
  caja(0.1, 3.8, 6.1, 6.45, G, G + 0.2, 'liso', W);
  caja(0.1, 0.3, 6.1, 6.45, G + 0.2, 18, 'liso', W);
  caja(0.3, 3.8, 6.1, 6.45, 17.8, 18, 'liso', W);
  techo(0.3, 3.8, G + 0.2, 17.8, 6.12, 'concreto', GRIS);
  pano('frente', 0.1, 3.8, 5.3, 5.33, G - 0.012, 'liso', LINEA);

  // ---------- Upper three storeys ----------
  caja(3.8, 8.0, Y1, YR, 0, 7, 'liso', W);
  caja(8.0, 8.6, Y1, YR, 0.4, 7, 'liso', W2);
  caja(8.6, 24.6, Y1, YR, 0, 7, 'liso', W);
  caja(3.8, 23.0, Y1, YR, 7, 11, 'liso', W);
  caja(3.8, 24.6, Y1, YR, 11, 16, 'liso', W);

  // Parapets
  caja(3.8, 8.0, YR, YP, 0, 0.2, 'liso', W);
  caja(8.0, 8.6, YR, YP, 0.4, 0.6, 'liso', W2);
  caja(8.6, 24.6, YR, YP, 0, 0.2, 'liso', W);
  caja(3.8, 4.0, YR, YP, 0.2, 15.8, 'liso', W);
  caja(24.4, 24.6, YR, YP, 0.2, 7, 'liso', W);
  caja(23.0, 24.4, YR, YP, 6.8, 7, 'liso', W);
  caja(22.8, 23.0, YR, YP, 7, 11, 'liso', W);
  caja(23.0, 24.4, YR, YP, 11, 11.2, 'liso', W);
  caja(24.4, 24.6, YR, YP, 11, 15.8, 'liso', W);
  caja(3.8, 24.6, YR, YP, 15.8, 16, 'liso', W);
  techo(4.0, 24.4, 0.6, 6.8, YR + 0.02, 'concreto', GRIS);
  techo(4.0, 22.8, 6.8, 11.2, YR + 0.02, 'concreto', GRIS);
  techo(4.0, 24.4, 11.2, 15.8, YR + 0.02, 'concreto', GRIS);

  // ---------- Roof attic, pale cream covering ----------
  const ax0 = 8.7, ax1 = 22.0;
  caja(ax0, ax1, YR, 17.0, 2.2, 12.5, 'liso', LONA);
  inclinado(ax0, ax1, YP, 0.2, 17.0, 2.2, 'liso', LONA);
  for (const x of [ax0, ax1]) {
    cuad([x, YR, 0.2], [x, YP, 0.2], [x, 17.0, 2.2], [x, YR, 2.2], 'liso', LONA);
  }
  caja(ax0, ax1, 17.0, 17.1, 2.2, 12.5, 'liso', 0xd4d4bf);
  caja(5.0, 7.4, YR, 16.4, 8.5, 11.5, 'liso', W2);

  // ---------- Window helper with irregular mullions ----------
  const win = (a0, a1, y0, y1, p, cortes, vidrios, cara = 'frente') => {
    const c = [0, ...cortes, 1];
    for (let i = 0; i < c.length - 1; i++) {
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        { vidrio: vidrios[i % vidrios.length], marco: MARCO, grosor: 0.06, saliente: 0.05 });
    }
  };

  // ---------- Main facade, floors 2 to 4 ----------
  const pisos = [[6.25, 7.95], [9.45, 11.15], [12.6, 14.2]];
  const vanos = [
    [4.55, 7.7, [0.17, 0.8]],
    [9.0, 12.85, [0.14, 0.75]],
    [14.3, 16.6, [0.42, 0.8]],
    [17.1, 20.25, [0.14, 0.87]],
    [20.7, 23.65, [0.16]]
  ];
  pisos.forEach(([y0, y1], f) => {
    vanos.forEach(([a0, a1, cortes], k) => {
      const oscuro = (k === 2 && f === 0) || (k === 4 && f === 1);
      win(a0, a1, y0, y1, 0, cortes, oscuro ? [VOSC, 0x71807d] : [VID, 0xaebdb9]);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, -0.08, 0.02, 'liso', W2);
    });
  });
  // Scored joints across the render
  for (const y of [5.65, 8.7, 11.85, 14.4]) {
    pano('frente', 3.8, 8.0, y, y + 0.03, -0.012, 'liso', LINEA);
    pano('frente', 8.6, 24.6, y, y + 0.03, -0.012, 'liso', LINEA);
  }
  // Drip edge under the overhang
  caja(3.8, 8.0, Y1 - 0.06, Y1, 0, 0.12, 'liso', W2);
  caja(8.6, 24.6, Y1 - 0.06, Y1, 0, 0.12, 'liso', W2);

  // ---------- Ground floor windows ----------
  const rejas = (a0, a1, y0, y1, paso) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, G - 0.09, G - 0.04, 'metal', 0xdcdcd8);
    }
    for (const t of [0.04, 0.5, 0.96]) {
      const y = y0 + (y1 - y0) * t;
      caja(a0, a1, y - 0.015, y + 0.015, G - 0.09, G, 'metal', 0xdcdcd8);
    }
  };
  win(0.7, 3.25, 2.9, 4.65, G, [0.5], [VID]);
  rejas(0.7, 3.25, 2.9, 4.65, 0.19);
  win(4.9, 7.85, 2.9, 4.65, G, [0.15, 0.82], [0x87928f]);
  rejas(4.9, 7.85, 2.9, 4.65, 0.19);
  win(13.75, 15.75, 2.75, 4.65, G, [0.2, 0.75], [VOSC, 0x46524d]);
  win(17.05, 23.2, 2.9, 4.65, G, [0.07, 0.53, 0.76, 0.91],
    [0x8d9489, 0xb3b1a3, 0xb3b1a3, 0x3c3f42, 0x9c9d92]);
  rejas(17.05, 20.3, 2.9, 4.65, 0.22);

  // Basement ventilation strips
  for (const [a0, a1] of [[1.0, 3.0], [5.2, 7.4], [14.0, 15.6], [17.7, 19.8]]) {
    pano('frente', a0, a1, 1.0, 1.28, G - 0.015, 'metal', OSC);
    for (let x = a0 + 0.2; x < a1 - 0.05; x += 0.2) {
      pano('frente', x, x + 0.03, 1.0, 1.28, G - 0.025, 'metal', 0x777b7a);
    }
  }
  // Paint sample patches beneath the large window
  pano('frente', 17.85, 18.5, 1.85, 2.6, G - 0.012, 'liso', 0xe3e5e8);
  pano('frente', 18.6, 19.2, 1.85, 2.6, G - 0.012, 'liso', 0xdedad3);

  // ---------- Recessed entrance and stairs ----------
  const YE = 1.9;
  caja(9.2, 12.9, 0, YE, 0.9, 2.6, 'concreto', ESC);
  const N = 10;
  for (let i = 0; i < N - 1; i++) {
    const z0 = -1.5 + 2.4 * i / (N - 1);
    const z1 = -1.5 + 2.4 * (i + 1) / (N - 1);
    caja(9.2, 12.9, 0, YE * (i + 1) / N, z0, z1, 'concreto', i % 2 ? ESC : 0xc6b699);
  }
  ventana('frente', 9.3, 11.5, YE, 4.7, 2.6, { vidrio: 0xa5b8b0, marco: 0xc9cecb, nx: 2, ny: 1 });
  ventana('frente', 11.5, 12.8, YE, 4.7, 2.6, { vidrio: OSC, marco: 0xc9cecb, nx: 1, ny: 1 });
  caja(11.62, 11.67, 2.6, 3.5, 2.5, 2.6, 'metal', METAL);
  pano('frente', 8.75, 8.95, 3.2, 3.75, G - 0.015, 'metal', 0x55595a);

  // Sloping stone cheek walls with handrails
  const mejilla = (x0, x1) => {
    const za = -1.5, zb = G, ya = 0.6, yb = 2.45;
    cuad([x0, 0, za], [x0, ya, za], [x0, yb, zb], [x0, 0, zb], 'concreto', PIEDRA);
    cuad([x1, 0, za], [x1, ya, za], [x1, yb, zb], [x1, 0, zb], 'concreto', PIEDRA);
    cuad([x0, 0, za], [x1, 0, za], [x1, ya, za], [x0, ya, za], 'concreto', PIEDRA);
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'concreto', PIEDRA2);
    const xm = (x0 + x1) / 2;
    for (let i = 0; i < 4; i++) {
      const t = 0.04 + 0.3 * i;
      const z = za + (zb - za) * t, y = ya + (yb - ya) * t;
      caja(xm - 0.02, xm + 0.02, y - 0.05, y + 0.6, z - 0.02, z + 0.02, 'metal', METAL);
    }
    for (const h of [0.55, 0.3]) {
      cuad([xm, ya + h, za], [xm, ya + h + 0.05, za], [xm, yb + h + 0.05, zb], [xm, yb + h, zb], 'metal', METAL);
    }
    cuad([xm - 0.03, ya + 0.6, za], [xm + 0.03, ya + 0.6, za],
      [xm + 0.03, yb + 0.6, zb], [xm - 0.03, yb + 0.6, zb], 'metal', METAL);
  };
  mejilla(8.8, 9.2);
  mejilla(12.9, 13.3);

  // ---------- Stone planters on the frontage ----------
  const jardinera = (x0, x1) => {
    caja(x0, x1, 0, 0.35, -1.5, -0.6, 'concreto', PIEDRA);
    techo(x0 + 0.15, x1 - 0.15, -1.35, -0.6, 0.365, 'concreto', GRAVA);
    caja(x0, x1, 0, 0.8, -0.6, G, 'concreto', PIEDRA);
    techo(x0 + 0.15, x1 - 0.15, -0.45, G, 0.815, 'concreto', GRAVA);
    for (let x = x0 + 0.9; x < x1 - 0.2; x += 0.9) {
      pano('frente', x, x + 0.015, 0, 0.35, -1.51, 'liso', PIEDRA2);
      pano('frente', x, x + 0.015, 0.35, 0.8, -0.61, 'liso', PIEDRA2);
    }
  };
  jardinera(3.9, 8.8);
  jardinera(13.3, 20.4);

  // ---------- Garage ----------
  pano('frente', 20.5, 24.05, 0, 2.0, 2.48, 'metal', VERDE2);
  for (let i = 0; i < 15; i++) {
    const y = 0.04 + i * 0.13;
    caja(20.5, 24.05, y, y + 0.085, 2.42, 2.5, 'metal', VERDE);
  }
  techo(20.5, 24.05, G, 2.5, 0.02, 'concreto', 0xb5a68e);
  caja(22.2, 22.4, 2.4, 2.58, G - 0.1, G, 'liso', 0xc9c9c2);

  // ---------- Left side, above the low wing ----------
  for (const [y0, y1] of pisos) {
    if (y0 > 6.5) {
      for (const z of [8.2, 12.6]) {
        ventana('izq', z, z + 1.3, y0 + 0.3, y1, 3.8, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      }
    }
    pano('izq', 0, 16, y1 + 0.7, y1 + 0.73, 3.788, 'liso', LINEA);
  }

  // ---------- Right side: party wall with a light well ----------
  for (const [y0, y1] of pisos) {
    ventana('der', 7.6, 8.8, y0 + 0.2, y1, 23.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('der', 9.3, 10.5, y0 + 0.2, y1, 23.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- Back facade ----------
  for (const [y0, y1] of pisos) {
    for (const [a0, a1] of [[4.8, 7.6], [9.0, 12.2], [13.4, 15.2], [16.4, 19.6], [20.8, 23.6]]) {
      ventana('fondo', a0, a1, y0, y1, 16, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    }
    pano('fondo', 3.8, 24.6, y0 - 0.6, y0 - 0.57, 16.012, 'liso', LINEA);
  }
  techo(3.8, 24.6, 16, 18, Y1 + 0.02, 'concreto', GRIS);

  // ---------- Attic windows facing the back ----------
  for (const a of [10.0, 13.6, 17.2]) {
    ventana('fondo', a, a + 2.4, 15.2, 16.6, 12.5, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
}
