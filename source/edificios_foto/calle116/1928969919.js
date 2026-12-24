export const medidas = { ancho: 60, fondo: 37.7, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdad8d0, CORNISA = 0xc6c4bb, NEGRO = 0x1d1e21, PIEDRA = 0x8c7258;
  const MARCO = 0x17181a, ESCAL = 0x222326, GRIS = 0x8b8b86;
  const ZF = 14;          // depth of the main bar
  const Y1 = 2.95;        // underside of the upper floors
  const YC = 14.0;        // underside of the cornice
  const YR = 14.6;        // roof level
  const YP = 15.3;        // parapet top
  const PB = 1.0;         // recessed ground floor plane
  const PISO = 2.65, SILL = 4.0, HV = 1.62;
  const tonos = [0xb4b9b9, 0x5d676d, 0xc6c7c2, 0x8d9699, 0xa9afb0, 0x4c565c, 0xbcc0bd];
  const tono = (a, b) => tonos[(a * 3 + b * 5 + a * b) % tonos.length];

  // ---------- main volumes ----------
  caja(0.5, 59.5, 0, Y1, PB, ZF, 'liso', BLANCO);
  caja(0.1, 59.9, Y1, YC, 0, ZF, 'liso', BLANCO);
  caja(0, 60, YC, YR, -1.2, ZF, 'liso', CORNISA);
  // soffits
  cuad([0.1, Y1 - 0.01, 0], [59.9, Y1 - 0.01, 0], [59.9, Y1 - 0.01, PB], [0.1, Y1 - 0.01, PB], 'liso', 0x2a2b2d);
  cuad([0, YC - 0.01, -1.2], [60, YC - 0.01, -1.2], [60, YC - 0.01, 0], [0, YC - 0.01, 0], 'liso', 0xaaa8a0);
  // parapets and metal cap
  caja(0, 60, YR, YP, -1.2, -0.95, 'liso', CORNISA);
  caja(0, 60, YR, YP, ZF - 0.25, ZF, 'liso', CORNISA);
  caja(0, 0.25, YR, YP, -0.95, ZF - 0.25, 'liso', CORNISA);
  caja(59.75, 60, YR, YP, -0.95, ZF - 0.25, 'liso', NEGRO);
  caja(0, 60, YP, YP + 0.06, -1.2, -0.9, 'metal', 0x565b66);
  techo(0.25, 59.75, -0.95, ZF - 0.25, YR + 0.01, 'concreto', GRIS);
  pano('frente', 29.98, 30.02, YC, YP, -1.205, 'liso', 0x8f8d86);

  // stone fins at both ends
  caja(0, 0.5, 0, YC, -1.2, 1.3, 'ladrillo', PIEDRA);
  caja(59.5, 60, 0, YC, -1.2, 1.3, 'ladrillo', PIEDRA);

  // right side wall: black, with one small window per floor
  pano('der', 0, ZF, Y1, YC, 59.92, 'liso', NEGRO);
  pano('der', 1.3, ZF, 0, Y1, 59.52, 'liso', NEGRO);
  cuad([59.5, Y1 - 0.01, PB], [59.92, Y1 - 0.01, PB], [59.92, Y1 - 0.01, ZF], [59.5, Y1 - 0.01, ZF], 'liso', NEGRO);
  for (let f = 0; f < 4; f++) {
    const y = SILL + f * PISO;
    ventana('der', 7.4, 8.2, y + 0.5, y + 1.3, 59.92, { vidrio: 0x7d878c, marco: 0x55585a, saliente: 0.04 });
    ventana('izq', 7.4, 8.2, y + 0.5, y + 1.3, 0.1, { vidrio: 0x7d878c, marco: MARCO, saliente: 0.04 });
  }

  // ---------- upper facade ----------
  const negros = [[8.2, 11.85], [19.55, 26.15], [33.85, 40.45], [48.15, 51.8]];
  for (const [a, b] of negros) caja(a, b, Y1, YC, -0.04, 0.1, 'liso', NEGRO);

  // [x0, x1, plane, type, side of narrow vent pane]
  const P = -0.04;
  const vanos = [
    [1.45, 3.65, 0, 'c', -1], [4.75, 8.15, 0, 'g', -1],
    [8.4, 11.65, P, 'g', 1],
    [13.1, 15.2, 0, 'c', -1], [16.2, 18.3, 0, 'c', 1],
    [19.7, 22.75, P, 'g', 1], [22.98, 26.0, P, 'g', 1],
    [27.4, 29.5, 0, 'c', -1], [30.5, 32.6, 0, 'c', 1],
    [34.0, 37.02, P, 'g', 1], [37.25, 40.3, P, 'g', -1],
    [41.7, 43.8, 0, 'c', -1], [44.8, 46.9, 0, 'c', 1],
    [48.35, 51.6, P, 'g', -1],
    [51.85, 55.25, 0, 'g', 1], [56.35, 58.55, 0, 'c', 1]
  ];
  for (let f = 0; f < 4; f++) {
    const y0 = SILL + f * PISO, y1 = y0 + HV;
    vanos.forEach(([a, b, p, t, s], i) => {
      ventana('frente', a, b, y0, y1, p, { vidrio: tono(i + 1, f), marco: MARCO, nx: t === 'g' ? 2 : 1, ny: 1 });
      const x = s < 0 ? a + 0.33 : b - 0.33;
      caja(x - 0.03, x + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
      if (t === 'g') {
        const x2 = s < 0 ? b - 0.2 : a + 0.2;
        caja(x2 - 0.02, x2 + 0.02, y0, y1, p - 0.045, p, 'metal', MARCO);
      }
    });
  }

  // first-floor security bars (right side) and diamond lattice (left side)
  const barras = (a, b, p, color) => {
    const n = Math.round((b - a) / 0.17);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, SILL, SILL + HV, p - 0.065, 'metal', color);
    }
    pano('frente', a, b, SILL + 0.8, SILL + 0.83, p - 0.066, 'metal', color);
  };
  barras(44.8, 46.9, 0, 0xc9cac6);
  barras(48.35, 51.6, P, 0xc9cac6);
  barras(51.85, 55.25, 0, 0xb5b6b2);
  const rombos = (a, b) => {
    const y0 = SILL, y1 = SILL + HV, z = -0.066, d = 0.27, w = 0.025;
    const n = Math.floor((b - a + HV) / d);
    for (let k = 1; k <= n; k++) {
      const c = a - HV + k * d;
      const s0 = Math.max(0, a - c), s1 = Math.min(HV, b - c);
      if (s1 - s0 < 0.06) continue;
      cuad([c + s0, y0 + s0, z], [c + s1, y0 + s1, z], [c + s1, y0 + s1 - w, z], [c + s0, y0 + s0 - w, z], 'metal', 0xb9b2a6);
      const m = a + b;
      cuad([m - c - s0, y0 + s0, z], [m - c - s1, y0 + s1, z], [m - c - s1, y0 + s1 - w, z], [m - c - s0, y0 + s0 - w, z], 'metal', 0xb9b2a6);
    }
  };
  rombos(1.45, 3.65);
  rombos(4.75, 8.15);

  // for-sale poster and street plate
  aviso('frente', 24.7, 25.6, SILL + 2 * PISO + 0.75, SILL + 2 * PISO + 1.35, P - 0.07, 'VENDO', { fondo: 0xf0eeea, tinta: 0xc23030 });
  pano('frente', 57.9, 58.5, 3.35, 3.65, -0.02, 'liso', 0x1f6b45);

  // ---------- ground floor ----------
  const V0 = 0.95, V1 = 2.75, OSC = 0x343c40;
  const local = (a, b, nx, vidrio, y1) => ventana('frente', a, b, V0, y1 || V1, PB, { vidrio, marco: MARCO, nx, ny: 1 });
  const puerta = (a, b, nx, vidrio) => ventana('frente', a, b, 0.8, V1, PB, { vidrio, marco: MARCO, nx, ny: 1 });
  const reja = (a, b) => {
    const n = Math.round((b - a) / 0.2);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, V0, V1, PB - 0.065, 'metal', 0xd0d0cb);
    }
    for (let j = 1; j < 4; j++) pano('frente', a, b, V0 + j * 0.45, V0 + j * 0.45 + 0.02, PB - 0.066, 'metal', 0xd0d0cb);
  };

  // dental office
  local(1.0, 6.7, 3, 0xaab2bd);
  aviso('frente', 1.05, 6.6, 2.42, 2.74, PB - 0.08, 'Dental Office', { fondo: 0x20264a, tinta: 0xe6e8f0 });
  aviso('frente', 1.9, 5.9, 1.3, 2.25, PB - 0.08, 'Dr. Robert Rocha', { fondo: 0xb3bac6, tinta: 0x1d2550 });
  // entrance 1
  pano('frente', 6.75, 10.0, 0.8, 2.9, PB - 0.01, 'liso', NEGRO);
  puerta(6.9, 8.2, 2, OSC);
  puerta(8.35, 9.3, 1, OSC);
  for (let k = 0; k < 6; k++) pano('frente', 9.35 + k * 0.11, 9.38 + k * 0.11, 0.8, V1, PB - 0.04, 'metal', 0xd8d8d4);
  // Mac Pollo
  local(10.1, 15.4, 3, 0x7f8685, 2.1);
  aviso('frente', 10.1, 15.4, 2.1, 2.88, PB - 0.08, 'Mac Pollo', { fondo: 0x17150f, tinta: 0xc9a552 });
  aviso('frente', 11.2, 11.9, 1.05, 1.7, PB - 0.08, 'MENU', { fondo: 0xe9e4e6, tinta: 0x7a2f50 });
  // barred shop
  local(15.7, 20.8, 4, 0x59656a);
  reja(15.7, 20.8);
  // entrance 2
  puerta(20.95, 22.1, 1, 0x7a2430);
  pano('frente', 22.6, 23.95, 0.8, 2.9, PB - 0.01, 'liso', NEGRO);
  puerta(22.65, 23.9, 2, OSC);
  local(24.1, 29.5, 3, 0x2b2f33);
  local(30.0, 34.6, 3, 0x4a5558);
  // green shop
  local(35.0, 38.6, 3, 0x66716f, 2.35);
  reja(35.0, 38.6);
  caja(35.0, 38.6, 2.35, 2.85, PB - 0.09, PB, 'liso', 0x1f5a4a);
  // entrance 3
  puerta(38.68, 39.3, 1, OSC);
  puerta(39.85, 40.5, 1, OSC);
  // hairdresser
  local(40.6, 45.3, 4, 0x5e6a6a);
  reja(40.6, 45.3);
  aviso('frente', 42.3, 44.0, 2.3, 2.7, PB - 0.08, 'Peluquería', { fondo: 0xd9dcd8, tinta: 0xc42434 });
  // dark premises for sale
  local(45.8, 50.3, 3, OSC);
  aviso('frente', 47.6, 48.9, 1.95, 2.4, PB - 0.08, 'SE VENDE', { fondo: 0xeeeeea, tinta: 0xc93a3a });
  // entrance 4
  caja(50.4, 51.75, 0.8, V1, PB - 0.05, PB, 'liso', 0x3b2a22);
  pano('frente', 51.06, 51.09, 0.8, V1, PB - 0.06, 'liso', 0x15100d);
  puerta(52.2, 53.05, 1, OSC);
  local(53.15, 58.7, 4, OSC);
  aviso('frente', 54.3, 55.1, 2.0, 2.4, PB - 0.08, 'VENDE', { fondo: 0xeeeeea, tinta: 0xc93a3a });
  aviso('frente', 57.0, 57.7, 2.0, 2.4, PB - 0.08, 'VENDE', { fondo: 0xeeeeea, tinta: 0xc93a3a });

  // entrance stairs: central landing with lateral flights
  const ZE = -0.2, H = 0.8;
  const escalera = (x0, l0, l1, x1) => {
    caja(l0, l1, 0, H, ZE, PB, 'concreto', ESCAL);
    baranda('frente', l0, l1, H, ZE + 0.05, { alto: 0.9, color: MARCO, cada: 0.5 });
    const n = 5;
    const tramo = (e, l) => {
      const d = (l - e) / n;
      for (let k = 0; k < n; k++) {
        const a = e + d * k, b = e + d * (k + 1), h = H * (k + 1) / (n + 1);
        caja(Math.min(a, b), Math.max(a, b), 0, h, ZE, PB, 'concreto', ESCAL);
        const m = (a + b) / 2;
        const t = 0.9 + H * (k + 0.5) / n;
        caja(m - 0.02, m + 0.02, h, t, ZE + 0.03, ZE + 0.07, 'metal', MARCO);
      }
      for (const o of [0, -0.4]) {
        cuad([e, 0.92 + o, ZE + 0.05], [l, 0.92 + H + o, ZE + 0.05], [l, 0.86 + H + o, ZE + 0.05], [e, 0.86 + o, ZE + 0.05], 'metal', MARCO);
      }
    };
    tramo(x0, l0);
    tramo(x1, l1);
  };
  escalera(3.6, 6.7, 10.0, 11.6);
  escalera(19.3, 20.9, 24.0, 25.8);
  escalera(36.4, 38.4, 40.6, 42.2);
  escalera(48.8, 50.3, 53.1, 54.8);

  // ---------- main roof ----------
  // glass balustrade on the left half terrace
  baranda('frente', 0.1, 30, YP + 0.06, -1.05, { alto: 0.65, color: 0xb8bec0, vidrio: 0xcfdcdd });
  baranda('izq', -1.0, ZF - 0.3, YP, 0.12, { alto: 0.65, color: 0xb8bec0, vidrio: 0xcfdcdd });
  // chimneys
  for (const x of [22, 32, 38.5, 45, 56.5]) {
    caja(x, x + 0.8, YR, 16.35, 3.2, 4.0, 'liso', 0xd2d0c8);
    caja(x - 0.1, x + 0.9, 16.35, 16.5, 3.1, 4.1, 'concreto', 0x8f8d88);
  }
  // stair heads
  for (const x of [8.5, 21.5, 38, 49.5]) {
    caja(x, x + 3, YR, 16.7, 9, 12.5, 'liso', CORNISA);
    techo(x, x + 3, 9, 12.5, 16.71, 'concreto', GRIS);
  }
  // pergola near the right end
  for (const x of [52, 55.6]) for (const z of [2, 5.5]) caja(x, x + 0.12, YR, 16.4, z, z + 0.12, 'metal', 0x3a3b3d);
  inclinado(51.8, 55.9, 16.4, 1.8, 16.4, 5.8, 'metal', 0x55585b);
  for (let k = 0; k < 6; k++) caja(51.8 + k * 0.79, 51.9 + k * 0.79, 16.38, 16.48, 1.8, 5.8, 'metal', 0x3a3b3d);

  // ---------- rear volumes (inferred) ----------
  caja(24, 36, 0, YC, ZF, 23.5, 'liso', BLANCO);
  techo(24, 36, ZF, 23.5, YC + 0.01, 'concreto', GRIS);
  caja(6, 54, 0, YR, 23.5, 36, 'liso', BLANCO);
  caja(6, 54, YR, 15.0, 23.5, 23.75, 'liso', CORNISA);
  caja(6, 54, YR, 15.0, 35.75, 36, 'liso', CORNISA);
  caja(6, 6.25, YR, 15.0, 23.75, 35.75, 'liso', CORNISA);
  caja(53.75, 54, YR, 15.0, 23.75, 35.75, 'liso', CORNISA);
  techo(6.25, 53.75, 23.75, 35.75, YR + 0.01, 'concreto', GRIS);
  for (const x of [16, 41]) caja(x, x + 3, YR, 16.4, 28, 31.5, 'liso', CORNISA);

  // courtyard and rear windows
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 1.1 : SILL + (f - 1) * PISO;
    const y1 = y0 + 1.45;
    for (let i = 0; i < 6; i++) {
      const a = 2 + i * 3.6;
      ventana('fondo', a, a + 2.2, y0, y1, ZF, { vidrio: tono(i + 2, f), marco: MARCO, nx: 2 });
      ventana('fondo', 60 - a - 2.2, 60 - a, y0, y1, ZF, { vidrio: tono(i + 4, f), marco: MARCO, nx: 2 });
    }
    for (let i = 0; i < 4; i++) {
      const a = 7.4 + i * 4.1;
      ventana('frente', a, a + 2.4, y0, y1, 23.5, { vidrio: tono(i + 1, f), marco: MARCO, nx: 2 });
      ventana('frente', 60 - a - 2.4, 60 - a, y0, y1, 23.5, { vidrio: tono(i + 3, f), marco: MARCO, nx: 2 });
    }
    rejilla(6.6, 53.4, y0, y1, 12, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 36, { vidrio: tono(i + 1, f), marco: MARCO, nx: 2 });
    }, { margenX: 0.7, margenY: 0 });
    for (const z of [26, 31.5]) {
      ventana('izq', z, z + 1.6, y0, y1, 6, { vidrio: 0x7d878c, marco: MARCO });
      ventana('der', z, z + 1.6, y0, y1, 54, { vidrio: 0x7d878c, marco: MARCO });
    }
  }
}
