export const medidas = { ancho: 39.9, fondo: 11.8, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.7, X1 = 38.9, ZF = 0.2, ZB = 10.5, ZR = 1.1;
  const H1 = 2.25, HE = 10.0, HM = 10.2, HT = 12.7;
  const BAJO = 0x858680, ALTO = 0xb4b3ab, TEJA = 0x4b4d4c, TEJA2 = 0x3b3d3c;
  const POSTIGO = 0x4d544f, LAMA = 0x3a403c, MARCO = 0x34373a, VID = 0x5b6870;
  const REJA = 0xd6d6d0, OSCURO = 0x2c2e2f;

  // ---------- Volumes: three brick bodies and two recessed stair bays ----------
  const bays = [[7.9, 10.4], [26.6, 29.6]];
  const cuerpos = [[X0, 7.9], [10.4, 26.6], [29.6, X1]];
  for (const [a, b] of cuerpos) {
    caja(a, b, 0, H1, ZF, ZB, 'ladrillo', BAJO);
    caja(a, b, H1, HE, ZF, ZB, 'ladrillo', ALTO);
    // string course and the pipe running along it
    caja(a, b, H1 - 0.05, H1 + 0.05, ZF - 0.06, ZF + 0.02, 'concreto', 0x9a9b94);
    caja(a, b, H1 + 0.08, H1 + 0.12, ZF - 0.05, ZF + 0.01, 'liso', 0x55665c);
    // plinth
    caja(a, b, 0, 0.1, ZF - 0.05, ZF + 0.02, 'concreto', 0x6d6e69);
  }
  for (const [a, b] of bays) {
    caja(a, b, 0, H1, ZR, ZB, 'ladrillo', BAJO);
    caja(a, b, H1, HE, ZR, ZB, 'ladrillo', ALTO);
  }

  // Rear stair projections
  const salientes = [[6.2, 10.8, 11.0], [25.2, 30.5, 11.1]];
  for (const [a, b, z] of salientes) {
    caja(a, b, 0, H1, ZB - 0.05, z, 'ladrillo', BAJO);
    caja(a, b, H1, HE, ZB - 0.05, z, 'ladrillo', ALTO);
    techo(a, b, ZB - 0.05, z, HE + 0.01, 'concreto', 0x777974);
    const c = (a + b) / 2;
    for (let k = 0; k < 3; k++) {
      ventana('fondo', c - 0.7, c + 0.7, 3.5 + k * 2.55, 4.5 + k * 2.55, z, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('fondo', c - 0.5, c + 0.5, 0.05, 2.0, z, {vidrio: 0x3c464b, marco: MARCO, nx: 2});
  }

  // ---------- Mansard storey ----------
  const ZE = -0.25, ZT = 0.35, ZBT = 10.0;
  caja(X0, X1, HE, HM, ZE, ZB, 'liso', OSCURO);
  caja(X0 + 0.05, X1 - 0.05, HM, HT, ZT, ZBT, 'ladrillo', TEJA);
  inclinado(X0, X1, HM, ZE, HT, ZT, 'ladrillo', TEJA);
  cuad([X0, HM, ZB], [X1, HM, ZB], [X1, HT, ZBT], [X0, HT, ZBT], 'ladrillo', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, HM, ZE], [x, HT, ZT], [x, HT, ZBT], [x, HM, ZB], 'ladrillo', TEJA);
  }
  // shingle courses
  for (let k = 1; k < 9; k++) {
    const y = HM + k * 0.275;
    const z = ZE + (ZT - ZE) * (y - HM) / (HT - HM);
    caja(X0, X1, y, y + 0.025, z - 0.015, z + 0.06, 'liso', TEJA2);
  }
  // top edge and flat roof
  techo(X0, X1, ZT, ZBT, HT + 0.01, 'concreto', 0x73756f);
  caja(X0, X1, HT - 0.06, HT + 0.12, ZT - 0.08, ZT + 0.12, 'metal', 0x606361);
  caja(X0, X1, HT - 0.06, HT + 0.12, ZBT - 0.12, ZBT + 0.08, 'metal', 0x606361);
  caja(X0, X0 + 0.2, HT - 0.06, HT + 0.12, ZT, ZBT, 'metal', 0x606361);
  caja(X1 - 0.2, X1, HT - 0.06, HT + 0.12, ZT, ZBT, 'metal', 0x606361);
  for (const [a, b] of bays) {
    caja(a, b, HT, 13.25, 6.2, 8.8, 'concreto', 0x8b8c86);
    techo(a, b, 6.2, 8.8, 13.27, 'concreto', 0x6d6f6b);
  }

  // ---------- Main facade windows with louvred shutters ----------
  const cols = [2.3, 5.2, 13.4, 16.3, 19.2, 22.2, 33.3, 37.0];
  const pisos = [[0.15, 1.78], [2.85, 4.3], [5.4, 6.85], [7.95, 9.4]];
  const W = 0.52, S = 0.42;

  function postigo(a, b, y0, y1) {
    caja(a, b, y0, y1, ZF - 0.06, ZF + 0.02, 'liso', POSTIGO);
    const n = 7, dy = (y1 - y0 - 0.16) / n;
    for (let k = 0; k < n; k++) {
      const y = y0 + 0.08 + k * dy;
      pano('frente', a + 0.06, b - 0.06, y + dy * 0.55, y + dy * 0.9, ZF - 0.068, 'liso', LAMA);
    }
  }

  cols.forEach((c, i) => {
    pisos.forEach(([y0, y1], f) => {
      ventana('frente', c - W, c + W, y0, y1, ZF, {vidrio: f === 0 ? 0x8b9599 : VID, marco: f === 0 ? 0xc9c9c3 : MARCO, grosor: 0.06, nx: 2, ny: f === 0 ? 1 : 2});
      postigo(c - W - S, c - W, y0 - 0.03, y1 + 0.03);
      postigo(c + W, c + W + S, y0 - 0.03, y1 + 0.03);
      caja(c - W - 0.04, c + W + 0.04, y0 - 0.08, y0, ZF - 0.1, ZF + 0.02, 'concreto', 0x8f908a);

      if (f === 0 && i < 2) {
        // diamond lattice on the two leftmost windows
        const z = ZF - 0.09, t = 0.035, nx = 4, ny = 6;
        const dx = 2 * W / nx, dy = (y1 - y0) / ny;
        for (let p = 0; p < nx; p++) for (let q = 0; q < ny; q++) {
          const xa = c - W + p * dx, xb = xa + dx, ya = y0 + q * dy, yb = ya + dy;
          if ((p + q) % 2 === 0) {
            cuad([xa, ya, z], [xa + t, ya, z], [xb, yb, z], [xb - t, yb, z], 'metal', REJA);
          } else {
            cuad([xb - t, ya, z], [xb, ya, z], [xa + t, yb, z], [xa, yb, z], 'metal', REJA);
          }
        }
        caja(c - W, c + W, y0, y0 + 0.04, z - 0.01, ZF, 'metal', REJA);
        caja(c - W, c + W, y1 - 0.04, y1, z - 0.01, ZF, 'metal', REJA);
      } else if (f === 0) {
        // white security bars
        baranda('frente', c - W, c + W, y0, ZF - 0.08, {alto: y1 - y0, color: REJA, cada: 0.15});
        for (let k = 1; k < 4; k++) {
          const y = y0 + (y1 - y0) * k / 4;
          caja(c - W, c + W, y - 0.015, y + 0.015, ZF - 0.1, ZF - 0.04, 'metal', REJA);
        }
      } else if (f === 1 && i > 1 && i < 6) {
        baranda('frente', c - W, c + W, y0, ZF - 0.08, {alto: y1 - y0, color: 0x3a3c3c, cada: 0.17});
      }
    });
    // windows set into the mansard
    caja(c - 0.62, c + 0.62, 10.62, 12.3, -0.16, 0.5, 'liso', OSCURO);
    ventana('frente', c - 0.54, c + 0.54, 10.7, 12.22, -0.16, {vidrio: 0x74828a, marco: MARCO, nx: 2});
  });

  // ---------- Recessed entrance bays with full-width grilles ----------
  bays.forEach(([a, b]) => {
    const c = (a + b) / 2;
    ventana('frente', c - 0.75, c + 0.75, 0.05, 2.05, ZR, {vidrio: 0x39444a, marco: MARCO, nx: 2});
    baranda('frente', a, b, 0, ZF + 0.08, {alto: 2.15, color: REJA, cada: 0.14});
    for (const y of [0.1, 0.75, 1.4, 2.1]) {
      caja(a, b, y - 0.025, y + 0.025, ZF + 0.05, ZF + 0.1, 'metal', REJA);
    }
    for (const x of [a + 0.03, c, b - 0.03]) {
      caja(x - 0.03, x + 0.03, 0, 2.15, ZF + 0.04, ZF + 0.11, 'metal', REJA);
    }
    // slab over the entrance
    caja(a, b, 2.15, 2.35, ZF + 0.02, ZR + 0.05, 'concreto', 0x9a9b94);
    for (let f = 1; f < 4; f++) {
      const [y0, y1] = pisos[f];
      ventana('frente', c - 0.8, c + 0.8, y0, y1, ZR, {vidrio: VID, marco: MARCO, nx: 3});
      caja(c - 0.86, c + 0.86, y0 - 0.08, y0, ZR - 0.1, ZR + 0.02, 'concreto', 0x8f908a);
    }
    caja(c - 0.62, c + 0.62, 10.62, 12.3, -0.16, 0.5, 'liso', OSCURO);
    ventana('frente', c - 0.54, c + 0.54, 10.7, 12.22, -0.16, {vidrio: 0x74828a, marco: MARCO, nx: 2});
  });

  // Graffiti beside the left entrance
  aviso('frente', 6.35, 7.75, 0.5, 1.3, ZF - 0.02, 'SLEING', {fondo: BAJO, tinta: 0x4b6b3c});

  // Downpipes
  for (const x of [11.7, 17.75, 24.6, 30.6]) {
    caja(x - 0.04, x + 0.04, 0, HE, ZF - 0.08, ZF + 0.01, 'metal', 0xa3a39c);
  }

  // ---------- Back facade ----------
  const colsB = [2.6, 13.4, 16.3, 19.2, 22.2, 33.0, 36.6];
  for (const c of colsB) {
    for (const [y0, y1] of pisos) {
      ventana('fondo', c - 0.6, c + 0.6, y0 + 0.1, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }
    caja(c - 0.62, c + 0.62, 10.62, 12.2, 9.9, 10.45, 'liso', OSCURO);
    ventana('fondo', c - 0.54, c + 0.54, 10.7, 12.12, 10.45, {vidrio: 0x74828a, marco: MARCO, saliente: 0.04, nx: 2});
  }

  // ---------- Side facades: mostly blank, one column of small windows ----------
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    for (let f = 1; f < 4; f++) {
      const [y0, y1] = pisos[f];
      ventana(cara, 5.0, 5.9, y0 + 0.25, y1, p, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2});
    }
    pano(cara, ZF, ZB, H1 - 0.05, H1 + 0.05, cara === 'izq' ? p - 0.01 : p + 0.01, 'concreto', 0x9a9b94);
  }
}
