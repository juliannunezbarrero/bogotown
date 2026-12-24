export const medidas = { ancho: 20.4, fondo: 21.2, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.4, D = 21.2, H = 16, YG = 4.25, NC = 14, NR = 6;
  const cw = W / NC, rh = (H - YG) / NR, YR = 15.4;
  const OSC = 0x3f3b39, OSC2 = 0x292726, ACERO = 0x2b3135, BLANCO = 0xd3d9d8;
  const MURO = 0xb9bab7, MADERA = 0x7d5638, VID = 0x2f373b;

  // ---------- Solid volumes ----------
  caja(0, W, 0, 4, 2, D, 'concreto', 0x8d8b86);
  caja(0, 8.8, 0, 4, 0.9, 2, 'liso', OSC);
  caja(11.2, W, 0, 4, 0.9, 2, 'liso', OSC);
  caja(8.8, 11.2, 2.95, 4, 0.9, 2, 'liso', OSC);
  caja(0, 20.25, 4, YR, 0.1, D, 'concreto', MURO);
  // side skin behind the glazed corner
  caja(20.25, W, 4, H, 2.95, D, 'liso', 0xc6c7c5);
  // parapets
  caja(0, 20.25, YR, H, 0.1, 0.3, 'liso', 0x9aa2a5);
  caja(0, 0.2, YR, H, 0.3, D, 'concreto', MURO);
  caja(0.2, 20.25, YR, H, D - 0.2, D, 'concreto', MURO);
  caja(20.05, 20.25, YR, H, 0.3, D - 0.2, 'liso', 0xc6c7c5);
  techo(0.2, 20.05, 0.3, D - 0.2, YR + 0.02, 'concreto', 0x85857f);

  // light beam and soffit under the glass box
  caja(0, W, 4, 4.2, 0, 0.12, 'liso', 0xaaa59a);
  caja(20.25, W, 4, 4.2, 0.12, 2.95, 'liso', 0xaaa59a);

  // ---------- Front curtain wall ----------
  const tonos = [0x76858b, 0x6d7c83, 0x7d8c92, 0x687780, 0x728189];
  for (let j = 0; j < NR; j++) {
    for (let i = 0; i < NC; i++) {
      const c = tonos[(i * 3 + j * 2 + ((i * j) % 3)) % 5];
      pano('frente', i * cw, (i + 1) * cw, YG + j * rh, YG + (j + 1) * rh, 0.04, 'vidrio', c);
    }
  }
  // pale slab edges seen at every storey
  for (let f = 0; f < 3; f++) {
    const y = YG + f * 2 * rh, h = f === 0 ? 0.48 : 0.24;
    pano('frente', 0, W, y, y + h, 0.02, 'liso', BLANCO);
    pano('der', 0.05, 2.95, y, y + h, 20.35, 'liso', BLANCO);
  }

  // Giant three-stripe motif, in mullion units (k) and metres (y)
  const franjas = [
    [[2.1, 7.7], [3.45, 8.6], [4.2, 6.65], [2.1, 6.65]],
    [[3.8, 9.9], [5.4, 11.0], [7.1, 6.65], [5.05, 6.65]],
    [[6.0, 12.4], [7.15, 13.4], [9.75, 6.65], [8.15, 6.65]]
  ];
  const dentro = (q, x, y, m) => {
    for (let n = 0; n < 4; n++) {
      const a = q[n], b = q[(n + 1) % 4];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      if ((dy * (x - a[0]) - dx * (y - a[1])) / L < m) return false;
    }
    return true;
  };
  for (const f of franjas) {
    const q = f.map(p => [p[0] * cw, p[1]]);
    cuad([q[0][0], q[0][1], 0], [q[1][0], q[1][1], 0], [q[2][0], q[2][1], 0], [q[3][0], q[3][1], 0], 'vidrio', 0xb4bfc3);
    for (let r = 0; r < 18; r++) {
      for (let c = 0; c < 32; c++) {
        const x = 3 + c * 0.38 + (r % 2) * 0.19, y = 6.85 + r * 0.38;
        if (!dentro(q, x, y, 0.17)) continue;
        cuad([x - 0.13, y - 0.05, -0.02], [x + 0.13, y - 0.05, -0.02], [x + 0.04, y + 0.06, -0.02], [x - 0.04, y + 0.06, -0.02], 'liso', 0xe2e6e6);
      }
    }
  }

  // mullions, transoms and lower brackets
  for (let i = 0; i <= NC; i++) {
    const x = Math.min(W - 0.03, Math.max(0.03, i * cw));
    caja(x - 0.03, x + 0.03, YG - 0.05, H, -0.08, 0.1, 'metal', ACERO);
    const b = Math.min(W - 0.06, Math.max(0.06, x));
    caja(b - 0.06, b + 0.06, YG - 0.02, YG + 0.3, -0.12, 0.1, 'metal', ACERO);
  }
  for (let j = 0; j <= NR; j++) {
    const y = Math.min(H - 0.03, YG + j * rh), g = j === 0 ? 0.06 : 0.027;
    caja(0, W, y - g, y + g, -0.06, 0.1, 'metal', ACERO);
    caja(20.25, W, y - g, y + g, 0.1, 2.95, 'metal', ACERO);
  }

  // ---------- Glazed return on the right side ----------
  for (let j = 0; j < NR; j++) {
    for (let i = 0; i < 2; i++) {
      pano('der', 0.05 + i * 1.45, 1.5 + i * 1.45, YG + j * rh, YG + (j + 1) * rh, 20.32, 'vidrio', tonos[(i + j * 2) % 5]);
    }
  }
  caja(20.25, W, YG, H, 1.47, 1.53, 'metal', ACERO);
  caja(20.25, W, YG, H, 2.88, 2.96, 'metal', ACERO);

  // slim rail on the roof edge
  baranda('frente', 0.1, 20.2, H, 0.2, {alto: 0.4, color: 0x5b6265, cada: 1.457});

  // ---------- Ground floor ----------
  const panel = (a, b) => {
    caja(a, b, 0, 4, 0.5, 0.9, 'liso', OSC);
    const n = Math.max(1, Math.round((b - a) / 0.22));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 0.05, 3.98, 0.48, 'liso', OSC2);
    }
  };
  panel(0, 2.6);
  panel(6.4, 7.2);
  panel(12.8, 13.6);
  panel(17.2, 20.05);
  caja(20.05, W, 0, 4, 0.45, 0.9, 'liso', 0x24272b);

  // timber-slatted transom above the shopfronts
  const celosia = (a, b) => {
    pano('frente', a, b, 3.05, 3.98, 0.87, 'liso', 0x3a2a20);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      pano('frente', x - 0.06, x + 0.06, 3.1, 3.93, 0.85, 'liso', i % 3 === 0 ? 0x8d6443 : MADERA);
    }
    caja(a, b, 2.97, 3.07, 0.78, 0.9, 'metal', ACERO);
    caja(a, b, 3.91, 4, 0.78, 0.9, 'metal', ACERO);
    caja(a, a + 0.07, 3, 4, 0.78, 0.9, 'metal', ACERO);
    caja(b - 0.07, b, 3, 4, 0.78, 0.9, 'metal', ACERO);
  };
  celosia(2.6, 6.4);
  celosia(7.2, 12.8);
  celosia(13.6, 17.2);

  // left shop window with its display graphics
  caja(2.6, 6.4, 0, 0.12, 0.75, 0.9, 'metal', ACERO);
  ventana('frente', 2.6, 6.4, 0.1, 3.0, 0.9, {vidrio: VID, marco: ACERO, grosor: 0.08});
  pano('frente', 2.85, 3.8, 1.95, 2.6, 0.82, 'liso', 0x8c7470);
  pano('frente', 4.15, 4.85, 1.8, 2.8, 0.82, 'liso', 0x77777a);
  pano('frente', 5.05, 6.05, 1.95, 2.6, 0.82, 'liso', 0xa08f86);
  aviso('frente', 3.6, 5.8, 1.28, 1.6, 0.81, 'ESTÁS CUBIERTA', {fondo: VID, tinta: 0xffffff});
  aviso('frente', 4.0, 5.2, 0.92, 1.22, 0.81, 'OPTIME', {fondo: VID, tinta: 0xffffff});
  pano('frente', 2.75, 3.75, 0.19, 0.45, 0.82, 'liso', 0xb8352f);
  pano('frente', 3.85, 4.65, 0.19, 0.42, 0.82, 'liso', 0xd6d6d4);
  pano('frente', 4.75, 6.2, 0.19, 0.45, 0.82, 'liso', 0xb8352f);

  // right shop window
  caja(13.6, 17.2, 0, 0.12, 0.75, 0.9, 'metal', ACERO);
  ventana('frente', 13.6, 17.2, 0.1, 3.0, 0.9, {vidrio: VID, marco: ACERO, grosor: 0.08});
  pano('frente', 15.75, 16.15, 1.85, 2.7, 0.82, 'liso', 0x7a3035);
  aviso('frente', 15.0, 15.9, 0.2, 0.48, 0.82, 'adidas', {fondo: 0x1b1c1e, tinta: 0xffffff});

  // entrance: fixed glazing and recessed doorway
  ventana('frente', 7.2, 8.8, 0.05, 2.97, 0.9, {vidrio: VID, marco: ACERO, nx: 2});
  ventana('frente', 11.2, 12.8, 0.05, 2.97, 0.9, {vidrio: 0x3b4549, marco: ACERO, nx: 2});
  ventana('frente', 8.8, 11.2, 0.03, 2.93, 2, {vidrio: 0x26292b, marco: ACERO, nx: 2});
  techo(8.8, 11.2, 0.9, 2, 0.02, 'liso', 0x8f8d88);
  for (const x of [8.95, 10.65]) {
    caja(x, x + 0.06, 0, 1.75, 1.0, 1.08, 'liso', 0xe4e6e6);
    caja(x + 0.34, x + 0.4, 0, 1.75, 1.0, 1.08, 'liso', 0xe4e6e6);
    caja(x + 0.06, x + 0.34, 1.68, 1.75, 1.0, 1.08, 'liso', 0xe4e6e6);
    caja(x + 0.06, x + 0.34, 0, 0.12, 1.0, 1.08, 'liso', 0xe4e6e6);
  }
  aviso('frente', 8.3, 8.7, 2.68, 2.84, 0.81, 'SALIDA', {fondo: 0x2f9a55, tinta: 0xffffff});

  // three-stripe logo
  const logo = (x0, y0, w, h, z) => {
    const s = [
      [[0, 0.22], [0.17, 0.36], [0.33, 0], [0.1, 0]],
      [[0.2, 0.52], [0.38, 0.66], [0.67, 0], [0.43, 0]],
      [[0.39, 0.84], [0.56, 1], [1, 0], [0.76, 0]]
    ];
    for (const q of s) {
      const p = q.map(v => [x0 + v[0] * w, y0 + v[1] * h, z]);
      cuad(p[0], p[1], p[2], p[3], 'liso', 0xf2f2f0);
    }
  };
  logo(9.45, 3.12, 1.15, 0.76, 0.8);
  logo(0.5, 1.5, 1.6, 1.1, 0.46);

  // ---------- Right side: party wall with dark upper sign panel ----------
  for (let f = 1; f < 3; f++) {
    const y = YG + f * 2 * rh;
    pano('der', 9.2, D, y - 0.03, y + 0.03, W - 0.001, 'liso', 0xa3a5a3);
  }
  caja(19.9, W, YR, 18.2, 3.1, 9, 'liso', 0x25272b);
  pano('der', 3.1, 9, 12.6, H, W - 0.001, 'liso', 0x25272b);

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = YG + f * 2 * rh;
    rejilla(0.8, 19.6, y + 0.9, y + 3.0, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x64737a, marco: ACERO, saliente: 0, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 2, 5, 0, 3, D, 'metal', 0x55595b);
  pano('fondo', 15.5, 16.6, 0, 2.3, D, 'metal', 0x45494b);

  // ---------- Roof structures ----------
  caja(14.6, 19.9, YR, 18.2, 3.3, 9, 'metal', 0x7f8587);
  caja(14.4, W, 18.2, 18.4, 3.0, 9.2, 'metal', 0x565b5e);
  for (let i = 0; i < 9; i++) {
    const y = 16.2 + i * 0.2;
    pano('frente', 15, 19.5, y, y + 0.07, 3.27, 'metal', 0x5d6365);
  }
  caja(4, 8.2, YR, 17.5, 4.5, 8.5, 'liso', 0xaaa594);
  caja(3.85, 8.35, 17.5, 17.65, 4.35, 8.65, 'liso', 0x8e8a7d);
  caja(10, 11.8, YR, 16.5, 12, 13.6, 'metal', 0x9a9e9f);
  caja(12.6, 14.4, YR, 16.5, 12, 13.6, 'metal', 0x9a9e9f);
}
