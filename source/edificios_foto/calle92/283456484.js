export const medidas = { ancho: 14.5, fondo: 24.0, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdee0, SOMBRA = 0xc6c8c9, JUNTA = 0xbfc3c6;
  const NEGRO = 0x24282a, ALERO = 0x2b3330, CUBIERTA = 0x4b504e;
  const VIDRIO = 0x3b474d, MARCO = 0xd4d5d2, ZOCALO = 0x77766f;
  const X0 = 0.5, X1 = 14.0, ZF = 23.4, ZR = 1.2;
  const Y1 = 3.0, Y2 = 7.1;

  // horizontal underside
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(X0, X1, 0, Y1, ZR, ZF, 'liso', SOMBRA);      // recessed ground floor
  caja(X0, X1, Y1, Y2, 0, ZF, 'liso', BLANCO);      // blank white upper box
  sofito(X0, X1, 0, ZR, Y1 - 0.005, 0x8f9190);
  caja(X0, X1, 0, 0.12, 0, ZR, 'concreto', 0x9a9890); // entrance platform

  // ---------- roof: dark slab with overhanging eaves ----------
  caja(0.05, 14.45, Y2, Y2 + 0.36, -0.65, 23.95, 'liso', ALERO);
  sofito(0.05, 14.45, -0.65, 23.95, Y2 - 0.005, 0x55595a);
  caja(0.0, 14.5, Y2 + 0.3, Y2 + 0.42, -0.72, 24.0, 'metal', NEGRO);
  // very low pitched covering
  const yb = Y2 + 0.42, yc = Y2 + 0.8, zm = 11.7;
  inclinado(0.35, 14.15, yb, -0.35, yc, zm, 'metal', CUBIERTA);
  inclinado(0.35, 14.15, yc, zm, yb, 23.65, 'metal', CUBIERTA);
  for (const x of [0.35, 14.15]) {
    cuad([x, yb, -0.35], [x, yc, zm], [x, yb, 23.65], [x, yb, zm], 'liso', ALERO);
  }
  // small roof services, set back
  caja(8.6, 11.4, yb, 8.5, 15.5, 18.5, 'concreto', 0xb4b6b4);
  caja(8.45, 11.55, 8.5, 8.6, 15.35, 18.65, 'liso', 0x6c706f);
  ventana('frente', 9.0, 11.0, 7.95, 8.35, 15.5, {vidrio: VIDRIO, marco: MARCO, nx: 3});

  // ---------- upper front: blank wall, faint panel joints ----------
  for (let i = 1; i < 6; i++) {
    const x = X0 + i * (X1 - X0) / 6;
    pano('frente', x - 0.012, x + 0.012, Y1 + 0.3, Y2, -0.012, 'liso', JUNTA);
  }
  pano('frente', X0, X1, Y2 - 0.14, Y2, -0.015, 'liso', 0x8d9293);

  // ---------- dark canopy between the floors ----------
  caja(0.25, 14.25, Y1 - 0.08, Y1 + 0.27, -1.0, 0.05, 'liso', NEGRO);
  sofito(0.25, 14.25, -1.0, 0.05, Y1 - 0.085, 0x3a3e3f);
  caja(0.22, 14.28, Y1 + 0.22, Y1 + 0.3, -1.04, 0.05, 'metal', 0x3b4144);

  // ---------- ground floor front: glazing between white piers ----------
  const n = 8, paso = (X1 - X0) / n;
  for (let i = 0; i <= n; i++) {
    const x = X0 + i * paso;
    const a = Math.max(X0, x - 0.14), b = Math.min(X1, x + 0.14);
    caja(a, b, 0.12, Y1, 0.85, ZR + 0.02, 'liso', BLANCO);
  }
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso + 0.16, b = X0 + (i + 1) * paso - 0.16;
    if (i === 5) {
      ventana('frente', a, b, 0.14, 2.3, ZR, {vidrio: 0x2d373c, marco: 0x33383a, nx: 2, grosor: 0.08});
      ventana('frente', a, b, 2.34, 2.88, ZR, {vidrio: VIDRIO, marco: 0x33383a});
      caja(a - 0.02, b + 0.02, 0, 0.06, -0.35, 0, 'concreto', 0x8f8d86);
      for (const s of [-0.09, 0.09]) {
        const c = (a + b) / 2 + s;
        caja(c - 0.015, c + 0.015, 0.9, 1.5, ZR - 0.1, ZR, 'metal', 0xb8bcbd);
      }
    } else {
      caja(a - 0.02, b + 0.02, 0.12, 0.6, ZR - 0.1, ZR + 0.02, 'liso', SOMBRA);
      ventana('frente', a, b, 0.62, 2.88, ZR, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2, grosor: 0.06});
    }
  }

  // ---------- the two tall slender masts in front ----------
  for (const x of [4.3, 13.0]) {
    caja(x - 0.12, x + 0.12, 0, 0.1, -1.2, -0.96, 'concreto', 0x85847e);
    caja(x - 0.04, x + 0.04, 0, 10.3, -1.11, -1.03, 'metal', 0x2a2d2f);
    caja(x - 0.06, x + 0.06, Y1 + 0.05, Y1 + 0.17, -1.13, -0.98, 'metal', NEGRO);
    caja(x - 0.04, x + 0.04, Y2 + 0.1, Y2 + 0.18, -1.08, -0.6, 'metal', NEGRO);
  }

  // ---------- side facades ----------
  for (const cara of ['izq', 'der']) {
    const izq = cara === 'izq';
    const p = izq ? X0 : X1;
    const saliente = (d, z0, z1, y0, y1, mat, col) =>
      izq ? caja(p - d, p + 0.02, y0, y1, z0, z1, mat, col)
          : caja(p - 0.02, p + d, y0, y1, z0, z1, mat, col);
    // plinth and floor band
    saliente(0.05, ZR, ZF, 0, 0.35, 'concreto', ZOCALO);
    saliente(0.1, 0, ZF, Y1 - 0.02, Y1 + 0.24, 'liso', 0x3a3f40);
    // blank white stretch near the street, then a regular run of bays
    const z0 = 4.2, m = 7, dz = (ZF - 0.4 - z0) / m;
    for (let i = 0; i <= m; i++) {
      const z = z0 + i * dz;
      saliente(0.12, z - 0.11, z + 0.11, 0.35, Y2, 'liso', SOMBRA);
    }
    for (let i = 0; i < m; i++) {
      const a = z0 + i * dz + 0.25, b = z0 + (i + 1) * dz - 0.25;
      if (izq) {
        // high strip glazing seen behind the garden
        ventana(cara, a, b, 4.9, 6.75, p, {vidrio: VIDRIO, marco: MARCO, nx: 3});
        ventana(cara, a, b, 0.95, 2.65, p, {vidrio: VIDRIO, marco: MARCO, nx: 2});
      } else {
        ventana(cara, a, b, 5.5, 6.7, p, {vidrio: VIDRIO, marco: MARCO, nx: 2});
        if (i % 2 === 0) {
          ventana(cara, a, b, 1.3, 2.6, p, {vidrio: VIDRIO, marco: MARCO, nx: 2});
        }
      }
    }
    // downpipe
    saliente(0.09, 3.3, 3.4, 0.35, Y2, 'metal', 0xa9adae);
  }

  // ---------- back ----------
  caja(X0, X1, 0, 0.35, ZF - 0.02, ZF + 0.05, 'concreto', ZOCALO);
  caja(X0, X1, Y1 - 0.02, Y1 + 0.24, ZF - 0.02, ZF + 0.1, 'liso', 0x3a3f40);
  rejilla(X0 + 0.4, X1 - 0.4, 4.2, 6.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  rejilla(X0 + 0.4, X1 - 0.4, 0.9, 2.7, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('fondo', a0 + 0.3, a1 - 0.3, 0.02, 2.4, ZF + 0.07, 'metal', 0x4a4f51);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.35, margenY: 0.1});
}
