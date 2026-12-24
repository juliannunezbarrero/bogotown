export const medidas = { ancho: 33.8, fondo: 15.1, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9583c, BR2 = 0x8f4630, BEIGE = 0xcdb98f, ROJO = 0x7a2229;
  const MARCO = 0xd9d9d4, LOSA = 0xb9b4a8, TEJA = 0xa3a199, TUBO = 0xc9b7a4;
  const X0 = 0.1, X1 = 33.7, ZF = 0.6, ZB = 14.5, ZM = 7.55;
  const H = 14.9, P = 2.45, N = 6, BASE = 0.1;
  const VID = [0x39434a, 0x8f979a, 0x59656c, 0xa9adab, 0x2f383e, 0x74807f, 0x4c6a70];
  const vid = (i, j) => VID[(i * 5 + j * 3 + i * j) % VID.length];

  // ---------- massing ----------
  caja(X0, X1, 0, H, 1.9, ZB, 'ladrillo', BR);
  const cuerpos = [[X0, 0.7], [2.5, 9.0], [11.2, 18.6], [20.3, 25.6], [27.9, X1]];
  for (const [a, b] of cuerpos) caja(a, b, 0, H, ZF, 1.95, 'ladrillo', BR);
  // cream vertical strips, slightly recessed
  const cremas = [[9.0, 11.2], [25.6, 27.9]];
  for (const [a, b] of cremas) caja(a, b, 0, H, 0.78, 1.95, 'liso', BEIGE);
  // plinth
  for (const [a, b] of cuerpos) caja(a, b, 0, 0.3, ZF - 0.04, ZF + 0.02, 'concreto', 0x8f8a80);

  // ---------- main facade windows ----------
  // [x0, x1, vertical divisions]
  const cols = [
    [3.8, 5.15, 2], [6.1, 7.9, 3],
    [12.3, 14.0, 3], [15.0, 16.4, 2],
    [20.7, 22.05, 2], [23.0, 24.8, 3],
    [29.2, 30.9, 3], [32.0, 33.3, 2]
  ];
  // dark red panels: column -> storey (0 = ground), with panel extents
  const rojos = { 1: [3, 5.85, 8.98], 2: [1, 11.85, 15.0 - 0.12], 5: [4, 22.5, 25.58], 6: [2, 28.65, 31.85] };
  for (let f = 0; f < N; f++) {
    const y = BASE + f * P, s = y + 0.85, t = y + 2.28;
    for (let c = 0; c < cols.length; c++) {
      const [a, b, n] = cols[c];
      const r = rojos[c];
      let p = ZF;
      if (r && r[0] === f) {
        p = ZF - 0.12;
        caja(r[1], r[2], y + 0.12, y + 2.5, p, ZF + 0.02, 'liso', ROJO);
      }
      ventana('frente', a, b, s, t, p, { vidrio: vid(f, c), marco: MARCO, nx: n, ny: 2, grosor: 0.06 });
      caja(a - 0.06, b + 0.06, s - 0.09, s, p - 0.09, p + 0.02, 'concreto', LOSA);
    }
    for (let k = 0; k < cremas.length; k++) {
      const [a, b] = cremas[k];
      ventana('frente', a + 0.08, a + 0.78, s, t, 0.78, { vidrio: vid(f + 2, k), marco: MARCO, nx: 1, ny: 2, grosor: 0.06 });
      ventana('frente', a + 0.86, b - 0.08, s, t, 0.78, { vidrio: vid(f, k + 4), marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
      caja(a, b, s - 0.08, s, 0.72, 0.8, 'concreto', LOSA);
    }
  }

  // ---------- recessed stair bays ----------
  const huecos = [[0.7, 2.5], [18.6, 20.3]];
  for (const [a, b] of huecos) {
    const m = (a + b) / 2;
    pano('frente', a, b, 0, H, 1.89, 'ladrillo', BR2);
    for (let f = 1; f < N; f++) {
      const y = BASE + f * P;
      ventana('frente', m - 0.32, m + 0.32, y + 1.0, y + 1.8, 1.89, { vidrio: 0x2f383e, marco: MARCO, grosor: 0.05 });
    }
    // entrance door and small canopy
    ventana('frente', m - 0.6, m + 0.6, 0.02, 2.2, 1.89, { vidrio: 0x39434a, marco: 0x5a5a58, nx: 2, ny: 2, grosor: 0.08 });
    caja(a, b, 2.4, 2.52, 0.65, 1.95, 'concreto', LOSA);
  }

  // rainwater pipes
  for (const x of [2.62, 18.45, 20.42]) {
    caja(x - 0.05, x + 0.05, 0, H, ZF - 0.1, ZF + 0.01, 'liso', TUBO);
  }

  // ---------- rear facade: same rhythm ----------
  for (let f = 0; f < N; f++) {
    const y = BASE + f * P, s = y + 0.85, t = y + 2.28;
    for (let c = 0; c < cols.length; c++) {
      const [a, b] = cols[c];
      ventana('fondo', a, b, s, t, ZB, { vidrio: vid(f + 1, c), marco: MARCO, nx: 2 });
    }
    for (let k = 0; k < cremas.length; k++) {
      const [a, b] = cremas[k];
      ventana('fondo', a + 0.1, b - 0.1, s, t, ZB + 0.04, { vidrio: vid(f + 3, k), marco: MARCO, nx: 3 });
    }
  }
  for (const [a, b] of cremas) caja(a, b, 0, H, ZB - 0.02, ZB + 0.04, 'liso', BEIGE);

  // ---------- side walls: mostly blank brick, one column of small windows ----------
  for (let f = 0; f < N; f++) {
    const y = BASE + f * P;
    ventana('der', 7.1, 8.0, y + 1.1, y + 2.2, X1, { vidrio: vid(f, 2), marco: MARCO });
    ventana('izq', 7.1, 8.0, y + 1.1, y + 2.2, X0, { vidrio: vid(f, 5), marco: MARCO });
  }

  // ---------- roof ----------
  // eaves slab and pale gutter line
  caja(X0, X1, H, 15.05, 0.42, 14.68, 'concreto', 0xc4c1b6);
  caja(X0, X1, 14.93, 15.1, 0.36, 0.46, 'metal', 0xd2d0c8);
  // two low slopes with ridge parallel to the street
  inclinado(X0, X1, 15.06, 0.42, 16.25, ZM, 'concreto', TEJA);
  cuad([X0, 15.06, 14.68], [X1, 15.06, 14.68], [X1, 16.25, ZM], [X0, 16.25, ZM], 'concreto', TEJA);
  caja(X0, X1, 16.15, 16.31, ZM - 0.15, ZM + 0.15, 'concreto', 0x8f8d86);

  // brick gable parapets rising above the roof at both ends
  for (const [a, b] of [[X0, X0 + 0.25], [X1 - 0.25, X1]]) {
    for (const ze of [0.6, 14.5]) {
      for (const x of [a, b]) {
        cuad([x, H, ze], [x, H, ZM], [x, 16.55, ZM], [x, 15.35, ze], 'ladrillo', BR2);
      }
      cuad([a, 15.35, ze], [b, 15.35, ze], [b, 16.55, ZM], [a, 16.55, ZM], 'concreto', LOSA);
      cuad([a, H, ze], [b, H, ze], [b, 15.35, ze], [a, 15.35, ze], 'ladrillo', BR2);
    }
  }

  // satellite dishes near the front eave
  for (const x of [10.4, 26.2]) {
    caja(x - 0.03, x + 0.03, 15.0, 15.65, 1.0, 1.06, 'metal', 0x8a8d90);
    cuad([x - 0.38, 15.42, 0.94], [x + 0.38, 15.42, 0.94], [x + 0.3, 15.85, 1.14], [x - 0.3, 15.85, 1.14], 'metal', 0xc9ccce);
  }
}
