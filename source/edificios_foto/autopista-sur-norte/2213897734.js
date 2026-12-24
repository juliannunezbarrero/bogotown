export const medidas = { ancho: 21.7, fondo: 19.8, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const HOR = 0x91897d, HOR2 = 0x7d766b, OSC = 0x5c574f, BEI = 0xa39b8e, NEG = 0x26282a;
  const VID = 0x4a555c, PERS = 0xaeb5b1, MET = 0x9a958a;
  const S = 2.8, R = 10.3, T = 10.8;            // soffit, roof deck, parapet top
  const fz = x => x * 0.7 / 21.3;               // oblique front line
  const lx = z => 0.1 + z * 0.3 / 14;           // oblique left line
  const F = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, fz(x0) + d], [x1, y0, fz(x1) + d], [x1, y1, fz(x1) + d], [x0, y1, fz(x0) + d], m, c);

  // ---------- main volumes ----------
  caja(1.5, 21.28, 0, S, 1.9, 14, 'concreto', HOR2);
  caja(0.42, 21.28, S, R, 1.4, 14, 'concreto', HOR);
  caja(2.42, 21.28, 0, R, 14, 19.68, 'concreto', HOR);

  // front skin, with the opening of the big recessed window
  const ox0 = 6.0, ox1 = 15.1, oy0 = 6.85, oy1 = 9.35;
  F(0.1, ox0, S, T, 0, 'concreto', HOR);
  F(ox0, ox1, S, oy0, 0, 'concreto', HOR);
  F(ox0, ox1, oy1, T, 0, 'concreto', HOR);
  F(ox1, 21.3, S, T, 0, 'concreto', HOR);
  // left, right and rear skins
  cuad([lx(0), S, 0], [lx(14), S, 14], [lx(14), T, 14], [lx(0), T, 0], 'concreto', HOR);
  cuad([21.3, 0, 0.7], [21.67, 0, 19.7], [21.67, T, 19.7], [21.3, T, 0.7], 'concreto', HOR2);
  cuad([2.42, 0, 19.7], [21.67, 0, 19.7], [21.67, T, 19.7], [2.42, T, 19.7], 'concreto', HOR);

  // soffit of the overhang
  cuad([0.1, S, 0.003], [21.3, S, 0.7], [21.3, S, 1.95], [0.14, S, 1.95], 'liso', 0x6b665e);
  cuad([0.14, S, 1.95], [1.55, S, 1.95], [1.55, S, 14], [0.4, S, 14], 'liso', 0x6b665e);

  // roof deck
  cuad([0.1, R + 0.02, 0], [21.3, R + 0.02, 0.7], [21.55, R + 0.02, 14], [0.4, R + 0.02, 14], 'concreto', 0x77736b);
  cuad([2.42, R + 0.02, 14], [21.55, R + 0.02, 14], [21.67, R + 0.02, 19.7], [2.42, R + 0.02, 19.7], 'concreto', 0x77736b);

  // parapets: inner faces and caps
  F(0.1, 21.3, R, T, 0.25, 'concreto', HOR2);
  cuad([0.1, T, 0], [21.3, T, 0.7], [21.3, T, 0.95], [0.1, T, 0.25], 'concreto', OSC);
  cuad([0.35, R, 0], [0.65, R, 14], [0.65, T, 14], [0.35, T, 0], 'concreto', HOR2);
  cuad([0.1, T, 0], [0.35, T, 0], [0.65, T, 14], [0.4, T, 14], 'concreto', OSC);
  cuad([21.05, R, 0.7], [21.42, R, 19.7], [21.42, T, 19.7], [21.05, T, 0.7], 'concreto', HOR2);
  cuad([21.05, T, 0.7], [21.3, T, 0.7], [21.67, T, 19.7], [21.42, T, 19.7], 'concreto', OSC);
  caja(0.42, 2.42, R, T, 13.75, 14, 'concreto', HOR2);
  caja(2.42, 2.67, R, T, 13.75, 19.68, 'concreto', HOR2);
  caja(2.42, 21.4, R, T, 19.45, 19.68, 'concreto', HOR2);

  // ---------- top floor: recessed splayed window ----------
  const gx0 = 6.45, gx1 = 14.65, gy0 = 7.0, gy1 = 8.7, gz = 1.36;
  cuad([ox0, oy1, fz(ox0)], [ox1, oy1, fz(ox1)], [gx1, gy1, gz], [gx0, gy1, gz], 'concreto', OSC);
  cuad([ox0, oy0, fz(ox0)], [ox1, oy0, fz(ox1)], [gx1, gy0, gz], [gx0, gy0, gz], 'concreto', 0xaaa294);
  cuad([ox0, oy0, fz(ox0)], [gx0, gy0, gz], [gx0, gy1, gz], [ox0, oy1, fz(ox0)], 'concreto', HOR2);
  cuad([ox1, oy0, fz(ox1)], [gx1, gy0, gz], [gx1, gy1, gz], [ox1, oy1, fz(ox1)], 'concreto', HOR2);
  const cortes = [6.45, 8.65, 11.07, 12.75, 14.65];
  for (let i = 0; i < 4; i++) {
    ventana('frente', cortes[i], cortes[i + 1], gy0, gy1, gz, {vidrio: VID, marco: NEG, grosor: 0.05});
    pano('frente', cortes[i] + 0.06, cortes[i + 1] - 0.06, i < 2 ? 8.3 : 8.15, gy1 - 0.06, gz - 0.045, 'liso', 0xb9bfbd);
  }
  pano('frente', 10.6, 11.0, gy0 + 0.06, 8.3, gz - 0.045, 'liso', 0xaeb4b2);

  // ---------- first floor: corner ribbon window ----------
  const fx0 = 0.12, fw = (8.6 - fx0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = fx0 + i * fw;
    ventana('frente', a, a + fw, 3.75, 5.7, fz(a) - 0.02,
      {vidrio: (i === 0 || i === 4) ? VID : PERS, marco: NEG, grosor: 0.05});
  }
  const lw = 6.7 / 5;
  for (let i = 0; i < 5; i++) {
    const a = 0.02 + i * lw;
    ventana('izq', a, a + lw, 3.75, 5.7, lx(a) - 0.02,
      {vidrio: i < 1 ? VID : PERS, marco: NEG, grosor: 0.05});
  }

  // left facade: slits, small window, banner
  for (let i = 0; i < 7; i++) {
    const a = 2.6 + i * 1.4;
    ventana('izq', a, a + 1.4, 8.5, 8.85, lx(a) - 0.01, {vidrio: 0x30373b, marco: NEG, grosor: 0.04});
  }
  for (let i = 0; i < 3; i++) {
    const a = 7.1 + i * 1.45;
    ventana('izq', a, a + 1.45, 5.35, 5.65, lx(a) - 0.01, {vidrio: 0x30373b, marco: NEG, grosor: 0.04});
  }
  ventana('izq', 11.9, 13.5, 3.75, 5.65, lx(11.9) - 0.01, {vidrio: PERS, marco: NEG, nx: 2});
  caja(lx(2.6) - 0.09, lx(4.1) + 0.02, 7.15, 8.7, 2.6, 4.1, 'liso', 0xd8d5d0);
  aviso('izq', 2.6, 4.1, 7.15, 8.7, lx(2.6) - 0.1, 'ARRIENDO', {fondo: 0xd8d5d0, tinta: 0xb8322a});

  // rear windows (inferred)
  rejilla(4, 20, 3.3, 9.9, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.7, {vidrio: VID, marco: NEG, nx: 3, saliente: 0.05});
  }, {margenX: 0.7, margenY: 0.8});
  ventana('fondo', 9.5, 12.5, 0, 2.5, 19.7, {vidrio: 0x3a3f42, marco: MET, nx: 3, saliente: 0.05});

  // ---------- projecting sign ----------
  caja(9.25, 12.5, 3.3, 4.2, 0.15, 0.5, 'liso', 0xc9ccd2);
  aviso('frente', 9.25, 11.25, 3.3, 4.2, 0.14, 'ENTREGA DE MEDICAMENTOS', {fondo: 0x233f94, tinta: 0xffffff});
  aviso('frente', 11.25, 12.5, 3.3, 4.2, 0.14, 'evedisa', {fondo: 0xc9ccd8, tinta: 0x4f7f35});
  cuad([11.0, 3.31, 0.13], [11.5, 3.31, 0.13], [11.65, 3.55, 0.13], [11.2, 3.6, 0.13], 'liso', 0x6fa53a);
  cuad([11.8, 3.9, 0.13], [12.1, 3.86, 0.13], [12.15, 4.05, 0.13], [11.9, 4.1, 0.13], 'liso', 0x6fa53a);

  // ---------- ground floor, main street ----------
  const P = 1.9;
  const reja = (x0, x1, y0, y1, z, paso, c) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z, z + 0.03, 'metal', c);
    }
    [y0 + 0.08, (y0 + y1) / 2, y1 - 0.05].forEach(y =>
      caja(x0, x1, y, y + 0.05, z - 0.01, z + 0.04, 'metal', c));
  };
  // beige fascia and pillars
  caja(1.5, 16.7, 2.3, S, 1.7, P, 'liso', BEI);
  [[1.5, 1.95], [6.1, 6.5], [10.9, 11.35], [12.9, 13.2], [16.2, 16.7]].forEach(c =>
    caja(c[0], c[1], 0, 2.3, 1.62, P, 'concreto', 0x7f7a70));
  caja(20.95, 21.28, 0, S, 0.75, P, 'concreto', 0x7f7a70);
  // left gates
  pano('frente', 1.95, 6.1, 0, 2.3, P - 0.01, 'vidrio', 0x33393c);
  reja(1.95, 4.0, 0, 2.3, 1.78, 0.16, 0x2b2d2f);
  reja(4.0, 6.1, 0, 2.3, 1.78, 0.16, 0x2b2d2f);
  // bank glazing and entrance
  ventana('frente', 6.5, 9.7, 0.1, 2.3, P, {vidrio: 0x59645f, marco: 0x4a4d4e, nx: 3});
  reja(6.5, 9.7, 0.05, 1.5, 1.76, 0.18, 0x6d706f);
  ventana('frente', 9.7, 10.9, 0, 2.3, P, {vidrio: 0x1f2426, marco: 0x3a3d3e, nx: 2});
  ventana('frente', 11.35, 12.9, 0.1, 2.3, P, {vidrio: 0x4d5856, marco: 0xc9cbc8});
  reja(11.4, 12.85, 0.1, 2.25, 1.76, 0.17, 0xc4c7c4);
  ventana('frente', 13.2, 14.2, 0, 2.25, P, {vidrio: 0x56605f, marco: 0xd8dad8});
  ventana('frente', 14.2, 15.2, 0, 2.25, P, {vidrio: 0x56605f, marco: 0xd8dad8});
  ventana('frente', 15.2, 16.2, 0, 2.25, P, {vidrio: 0x56605f, marco: 0xd8dad8});
  pano('frente', 13.28, 14.12, 0.12, 0.75, P - 0.05, 'liso', 0x8d2f30);
  pano('frente', 15.28, 16.12, 0.12, 0.75, P - 0.05, 'liso', 0x8d2f30);
  caja(15.08, 15.12, 0.8, 1.4, P - 0.12, P, 'metal', 0xd0d2d0);
  // bank lettering
  aviso('frente', 9.1, 13.7, 2.32, 2.78, 1.69, 'DAVIVIENDA', {fondo: BEI, tinta: 0xa3202a});
  pano('frente', 8.58, 8.98, 2.36, 2.58, 1.69, 'liso', 0xa3202a);
  cuad([8.48, 2.58, 1.69], [9.08, 2.58, 1.69], [8.88, 2.76, 1.69], [8.68, 2.76, 1.69], 'liso', 0xa3202a);
  aviso('frente', 2.2, 4.0, 2.35, 2.75, 1.69, 'DaviMovil', {fondo: BEI, tinta: 0xa3202a});
  // right gates (premises for rent)
  pano('frente', 16.7, 20.95, 0, S, P - 0.01, 'vidrio', 0x2e3436);
  caja(16.7, 20.95, 2.25, 2.33, 1.72, P, 'metal', 0x3a3d3c);
  reja(16.7, 20.95, 2.33, S, 1.78, 0.2, 0x4b4e4b);
  reja(16.7, 19.3, 0, 2.25, 1.76, 0.16, 0x3f4342);
  caja(19.35, 19.95, 0, 2.25, 1.75, P, 'liso', 0xb9b8b2);
  reja(20.0, 20.95, 0, 2.25, 1.76, 0.16, 0x3f4342);
  caja(17.3, 18.6, 1.35, 2.0, 1.71, 1.78, 'liso', 0xd5d4cf);
  aviso('frente', 17.3, 18.6, 1.35, 2.0, 1.7, 'ARRIENDO 301 562 3402', {fondo: 0xd5d4cf, tinta: 0x444444});

  // ---------- ground floor, left side ----------
  caja(1.32, 1.5, 2.3, S, 1.7, 13.9, 'liso', BEI);
  [1.9, 4.4, 6.9, 9.3, 11.6, 13.5].forEach(z =>
    caja(1.25, 1.5, 0, 2.3, z, z + 0.4, 'concreto', 0x7f7a70));
  ventana('izq', 2.3, 4.4, 0.1, 2.3, 1.5, {vidrio: 0x3c4547, marco: 0x4a4d4e, nx: 2});
  ventana('izq', 4.8, 6.9, 0.1, 2.3, 1.5, {vidrio: 0x3c4547, marco: 0x4a4d4e, nx: 2});
  ventana('izq', 7.3, 9.3, 0, 2.3, 1.5, {vidrio: 0x2c3234, marco: 0x3a3d3e, nx: 2});
  ventana('izq', 9.7, 11.6, 0, 2.3, 1.5, {vidrio: 0x2c3234, marco: 0x3a3d3e, nx: 2});
  ventana('izq', 12.0, 13.5, 0, 2.3, 1.5, {vidrio: 0x2c3234, marco: 0x3a3d3e});
  aviso('izq', 2.4, 5.6, 2.32, 2.78, 1.31, 'DAVIVIENDA', {fondo: BEI, tinta: 0xa3202a});

  // ---------- set-back rooftop storey ----------
  caja(1.2, 6.5, R, 12.7, 2.0, 9, 'concreto', HOR2);
  caja(6.5, 15.6, R, 12.7, 4.6, 12, 'liso', 0x3b3a38);
  caja(1.0, 16.2, 12.7, 12.92, 1.6, 12.2, 'metal', 0x45443f);
  cuad([1.0, 12.69, 1.6], [16.2, 12.69, 1.6], [16.2, 12.69, 12.2], [1.0, 12.69, 12.2], 'liso', 0x35332f);
  caja(0.75, 6.5, R, 13.1, 7.6, 13.7, 'concreto', HOR);
  caja(15.4, 16.1, R, 12.7, 2.6, 5.2, 'concreto', 0x8b857a);
  ventana('izq', 2.0, 7.6, 10.5, 12.65, 1.2, {vidrio: 0x66747c, marco: 0x3b3d3e, nx: 6});
  ventana('frente', 1.2, 6.5, 10.5, 12.65, 2.0, {vidrio: 0x66747c, marco: 0x3b3d3e, nx: 5});
  ventana('frente', 7.2, 9.6, 10.5, 12.4, 4.6, {vidrio: 0x3f494e, marco: 0x55534e, nx: 2});
  [6.6, 9.7, 12.8, 15.9].forEach(x => caja(x, x + 0.12, R, 12.7, 1.7, 1.82, 'metal', 0x6a655c));

  // stair / tank block with exposed rebar
  caja(17.6, 21.0, R, 13.2, 6, 9.5, 'concreto', 0x9b968c);
  caja(19.2, 20.8, 13.2, 13.8, 7, 8.6, 'concreto', 0x857b6e);
  [[17.8, 14.6], [18.0, 14.9], [18.2, 14.5], [18.6, 14.8], [20.5, 14.7], [20.7, 14.4]].forEach((v, i) =>
    caja(v[0], v[0] + 0.04, 13.1, v[1], 6.2 + (i % 2) * 0.3, 6.24 + (i % 2) * 0.3, 'metal', 0x5a4c42));

  // ---------- steel railing along the front parapet ----------
  const n = 12, bx0 = 0.3, bx1 = 21.2, paso = (bx1 - bx0) / n, H = 11.95;
  const riel = (xa, ya, xb, yb, e) =>
    cuad([xa, ya, fz(xa) + 0.12], [xb, yb, fz(xb) + 0.12], [xb, yb + e, fz(xb) + 0.12], [xa, ya + e, fz(xa) + 0.12], 'metal', MET);
  for (let i = 0; i <= n; i++) {
    const x = bx0 + i * paso;
    caja(x - 0.03, x + 0.03, T - 0.05, H, fz(x) + 0.09, fz(x) + 0.15, 'metal', MET);
    if (i < n) {
      riel(x, H - 0.05, x + paso, H - 0.05, 0.05);
      riel(x, 11.35, x + paso, 11.35, 0.03);
      if (i > 6) {
        if (i % 2) riel(x, T, x + paso, H - 0.05, 0.03);
        else riel(x, H - 0.05, x + paso, T, 0.03);
      }
    }
  }
  // return of the railing on the right side
  for (let i = 0; i < 4; i++) {
    const z = 0.9 + i * 1.7;
    caja(21.12, 21.18, T - 0.5, H, z, z + 0.06, 'metal', MET);
  }
  caja(21.12, 21.18, H - 0.05, H, 0.82, 6.06, 'metal', MET);

  // rental banner tied to the railing
  caja(2.3, 6.7, T - 0.02, 12.1, 0.12, 0.34, 'liso', 0xcfccc6);
  aviso('frente', 2.3, 6.7, 11.4, 12.1, 0.11, 'ARRIENDO', {fondo: 0xcfccc6, tinta: 0xb8322a});
  aviso('frente', 2.3, 6.7, 10.9, 11.4, 0.11, '301 562 3402 - 350 318 9980', {fondo: 0xcfccc6, tinta: 0x444444});
  pano('frente', 2.3, 6.7, 10.81, 10.9, 0.11, 'liso', 0x7fa63c);
}
