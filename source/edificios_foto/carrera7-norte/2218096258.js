export const medidas = { ancho: 10.7, fondo: 14.4, alto: 8.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd7, BL2 = 0xd6d4ce, CREMA = 0xd3cdbb, SOF = 0xb8b19c;
  const MAR = 0x5b4437, CORT = 0xa9aeae, OSC = 0x3d5263, NEG = 0x1c1d20;
  const GRIS = 0x8f8d88, LAD = 0x8d7f70;

  // ---------- main volumes ----------
  caja(0.6, 8.7, 0, 2.4, 0.6, 6.75, 'concreto', CREMA);
  caja(0.25, 8.7, 2.4, 4.85, 0.1, 6.75, 'concreto', BL);
  caja(0, 9.0, 4.85, 5.15, -0.2, 6.75, 'concreto', BL2);
  caja(0.65, 10.65, 0, 5.15, 6.75, 14.35, 'concreto', CREMA);
  techo(0.15, 2.9, -0.05, 6.75, 5.165, 'concreto', GRIS);
  techo(0.8, 10.5, 6.75, 14.2, 5.165, 'concreto', GRIS);
  // stained drip edges under both overhangs
  caja(0.25, 8.7, 2.36, 2.42, 0.08, 0.6, 'concreto', SOF);
  caja(0, 9.0, 4.81, 4.87, -0.21, 0.1, 'concreto', SOF);

  // ---------- terrace parapets with pierced blocks ----------
  function bloque(cara, a0, a1, y0, y1, p, g, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + g, 'concreto', col);
    else caja(p, p + g, y0, y1, a0, a1, 'concreto', col);
  }
  function celosia(cara, a0, a1, y0, y1, p, nx, ny){
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, t = 0.018, q = p + 0.07;
    const P = (a, y) => cara === 'frente' ? [a, y, q] : [q, y, a];
    for (let i = 0; i <= nx; i++)
      bloque(cara, a0 + i * w - t, a0 + i * w + t, y0, y1, p + 0.02, 0.1, BL);
    for (let j = 0; j <= ny; j++)
      bloque(cara, a0, a1, y0 + j * h - t, y0 + j * h + t, p + 0.02, 0.1, BL);
    const d = 0.026;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){
      const l = a0 + i * w, r = l + w, b = y0 + j * h, u = b + h;
      cuad(P(l, b + d), P(l + d, b), P(r, u - d), P(r - d, u), 'concreto', BL2);
      cuad(P(l, u - d), P(l + d, u), P(r, b + d), P(r - d, b), 'concreto', BL2);
    }
  }
  function parapeto(cara, a0, a1, p, huecos){
    const g = 0.15, yb = 5.32, yt = 6.03;
    bloque(cara, a0, a1, 5.15, yb, p, g, BL2);
    bloque(cara, a0, a1, yt, 6.15, p, g, BL2);
    let a = a0;
    for (const v of huecos){
      bloque(cara, a, v[0], yb, yt, p, g, BL2);
      celosia(cara, v[0], v[1], yb, yt, p, v[2], 4);
      a = v[1];
    }
    bloque(cara, a, a1, yb, yt, p, g, BL2);
  }
  parapeto('frente', 0, 2.9, -0.2, [[0.45, 1.4, 5], [1.9, 2.86, 6]]);
  parapeto('izq', -0.05, 6.62, 0, [[1.2, 3.4, 11], [4.3, 6.3, 10]]);
  caja(0, 0.8, 5.15, 6.15, 6.6, 6.75, 'concreto', BL2);
  parapeto('izq', 6.75, 10.4, 0.65, [[7.6, 9.7, 10]]);
  caja(0.65, 0.8, 5.15, 6.3, 10.4, 14.35, 'ladrillo', LAD);
  caja(0.8, 10.65, 5.15, 6.1, 14.2, 14.35, 'ladrillo', LAD);
  caja(10.5, 10.65, 5.15, 6.1, 6.75, 14.2, 'concreto', BL2);
  caja(9.0, 10.5, 5.15, 6.1, 6.75, 6.9, 'concreto', BL2);

  // ---------- third storey with corrugated shed roof ----------
  caja(2.9, 9.0, 5.15, 6.8, -0.2, 6.75, 'concreto', BL);
  caja(2.9, 9.0, 6.8, 7.45, -0.2, -0.05, 'concreto', BL);
  caja(2.9, 9.0, 6.8, 6.9, 6.6, 6.75, 'concreto', BL);
  for (const x of [2.9, 9.0])
    cuad([x, 6.8, -0.2], [x, 7.45, -0.2], [x, 6.9, 6.75], [x, 6.8, 6.75], 'concreto', BL);
  inclinado(2.6, 9.0, 7.5, -0.32, 6.93, 6.8, 'metal', 0x85827d);
  cuad([2.6, 7.47, -0.32], [9.0, 7.47, -0.32], [9.0, 6.9, 6.8], [2.6, 6.9, 6.8], 'liso', 0x4a4542);
  cuad([2.6, 7.27, -0.32], [2.6, 7.5, -0.32], [2.6, 6.93, 6.8], [2.6, 6.7, 6.8], 'liso', 0x4a403c);
  cuad([2.6, 7.27, -0.32], [2.9, 7.2, -0.2], [2.9, 6.65, 6.75], [2.6, 6.7, 6.8], 'liso', 0x3c3633);
  caja(2.6, 9.0, 7.44, 7.49, -0.33, -0.2, 'metal', 0x4c4946);
  for (let i = 0; i < 40; i++){
    const x = 2.6 + i * 0.16;
    caja(x, x + 0.08, 7.47, 7.53, -0.34, -0.18, 'metal', 0x67635f);
    cuad([x, 7.515, -0.3], [x + 0.07, 7.515, -0.3], [x + 0.07, 6.945, 6.8], [x, 6.945, 6.8], 'metal', 0x6e6b67);
  }

  // ---------- upper storey windows, main facade ----------
  pano('frente', 4.25, 4.5, 4.88, 6.1, -0.207, 'concreto', 0xaaa8a2);
  pano('frente', 4.32, 4.42, 4.88, 6.1, -0.212, 'concreto', 0x85837e);
  pano('frente', 7.3, 7.65, 5.35, 5.75, -0.207, 'concreto', 0xcbc9c3);
  ventana('frente', 4.1, 5.6, 6.1, 7.1, -0.2, {vidrio: OSC, marco: 0x75695b, grosor: 0.05, nx: 2, ny: 1});

  function triple(cortes, y0, y1, p, cara){
    for (let i = 0; i < 3; i++)
      ventana(cara, cortes[i], cortes[i + 1], y0, y1, p, {vidrio: CORT, marco: MAR, grosor: 0.04});
  }
  triple([1.25, 1.62, 2.72, 3.1], 3.74, 4.8, 0.1, 'frente');
  triple([5.5, 5.95, 7.08, 7.6], 3.74, 4.8, 0.1, 'frente');
  // curtain folds suggested on the glass
  for (const v of [[1.7, 2.66], [6.03, 7.02]])
    for (let x = v[0]; x < v[1]; x += 0.12)
      pano('frente', x, x + 0.025, 3.8, 4.74, 0.065, 'liso', 0xc6c8c5);

  // ---------- signs ----------
  caja(7.3, 8.66, 2.48, 3.12, 0.06, 0.1, 'liso', 0xe4e4e0);
  pano('frente', 7.35, 8.62, 2.52, 3.08, 0.052, 'liso', 0x17191b);
  pano('frente', 7.52, 7.82, 2.8, 3.04, 0.046, 'liso', 0x75bd35);
  pano('frente', 7.59, 7.7, 2.86, 2.98, 0.041, 'liso', 0x17191b);
  aviso('frente', 7.38, 7.98, 2.65, 2.79, 0.043, 'THE DOCTOR', {fondo: 0x17191b, tinta: 0xf2f2f2});
  aviso('frente', 7.45, 7.9, 2.54, 2.64, 0.043, 'MOTOS', {fondo: 0x17191b, tinta: 0x86d23c});
  const servicios = ['MANTENIMIENTO', 'SINCRONIZACIÓN', 'REPUESTOS', 'MECÁNICA'];
  for (let i = 0; i < 4; i++)
    aviso('frente', 8.08, 8.5, 2.975 - i * 0.085, 3.05 - i * 0.085, 0.043, servicios[i], {fondo: 0x17191b, tinta: 0x86d23c});
  aviso('frente', 8.02, 8.6, 2.54, 2.68, 0.043, '316 196 7800', {fondo: 0x17191b, tinta: 0xffffff});
  for (let i = 0; i < 3; i++)
    pano('frente', 8.53, 8.59, 2.97 - i * 0.1, 3.03 - i * 0.1, 0.043, 'liso', [0xd94136, 0x3b82c4, 0xd94136][i]);

  caja(0.33, 0.88, 3.08, 3.37, 0.075, 0.1, 'liso', 0x2f6d5c);
  aviso('frente', 0.35, 0.86, 3.23, 3.35, 0.069, 'AV CARRERA 7', {fondo: 0x2f6d5c, tinta: 0xffffff});
  aviso('frente', 0.35, 0.86, 3.1, 3.22, 0.069, 'AV CALLE 101', {fondo: 0x2f6d5c, tinta: 0xffffff});

  // ---------- ground floor ----------
  const Z = 0.6;
  function reja(a0, a1, y0, y1, n, m){
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, Z - 0.1, Z, 'metal', 0x4b4b4c);
    }
    for (let j = 0; j <= m; j++){
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.013, y + 0.013, Z - 0.105, Z, 'metal', 0x4b4b4c);
    }
  }
  // accessories shop window
  ventana('frente', 1.0, 3.3, 0.7, 2.34, Z, {vidrio: 0x272c30, marco: 0x3b3835, grosor: 0.06, nx: 3, ny: 1});
  aviso('frente', 1.15, 2.4, 1.72, 1.98, Z - 0.075, 'LUJOS Y ACCESORIOS', {fondo: 0x2b2a2b, tinta: 0xb9a79f});
  reja(1.0, 3.3, 0.7, 2.34, 18, 4);
  // roller shutter
  caja(3.55, 4.55, 2.1, 2.36, Z - 0.08, Z, 'metal', 0x352a2a);
  pano('frente', 3.6, 4.5, 0, 2.1, Z - 0.015, 'metal', 0x92959a);
  for (let i = 0; i < 21; i++)
    caja(3.6, 4.5, i * 0.1, i * 0.1 + 0.035, Z - 0.035, Z, 'metal', 0x7c8085);
  caja(3.55, 3.6, 0, 2.1, Z - 0.06, Z, 'metal', 0x55575a);
  caja(4.5, 4.55, 0, 2.1, Z - 0.06, Z, 'metal', 0x55575a);
  pano('frente', 3.75, 4.3, 1.78, 1.93, Z - 0.042, 'liso', 0x9b5752);
  // graffiti line on the shutter
  const gr = [[3.7, 0.95], [3.78, 1.4], [4.02, 1.6], [4.2, 1.42], [4.05, 1.15], [3.82, 1.0], [4.1, 0.75], [4.38, 0.9], [4.3, 1.2], [4.12, 1.0], [4.4, 0.6]];
  for (let i = 0; i < gr.length - 1; i++){
    const a = gr[i], b = gr[i + 1], z = Z - 0.045;
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const ux = -dy / l * 0.012, uy = dx / l * 0.012;
    cuad([a[0] - ux, a[1] - uy, z], [a[0] + ux, a[1] + uy, z], [b[0] + ux, b[1] + uy, z], [b[0] - ux, b[1] - uy, z], 'liso', 0x303136);
  }
  // paneled metal doors
  function puerta(a0, a1, y1, nx, ny){
    caja(a0, a1, 0, y1, Z - 0.04, Z, 'metal', NEG);
    caja(a0, a0 + 0.05, 0, y1, Z - 0.08, Z, 'metal', 0x2d2d30);
    caja(a1 - 0.05, a1, 0, y1, Z - 0.08, Z, 'metal', 0x2d2d30);
    caja(a0, a1, y1 - 0.05, y1, Z - 0.08, Z, 'metal', 0x2d2d30);
    rejilla(a0 + 0.07, a1 - 0.07, 0.08, y1 - 0.08, nx, ny, (b0, b1, c0, c1) => {
      caja(b0, b1, c0, c1, Z - 0.065, Z - 0.03, 'metal', 0x292a2e);
      const mx = (b1 - b0) * 0.25, my = (c1 - c0) * 0.25;
      pano('frente', b0 + mx, b1 - mx, c0 + my, c1 - my, Z - 0.07, 'metal', 0x121315);
    }, {margenX: 0.04, margenY: 0.04});
  }
  puerta(4.85, 5.9, 2.34, 3, 5);
  puerta(7.12, 8.45, 2.34, 4, 5);
  caja(7.765, 7.805, 0, 2.3, Z - 0.085, Z, 'metal', 0x39393c);
  caja(7.68, 7.74, 1.0, 1.16, Z - 0.1, Z, 'metal', 0x8b8b88);
  // barred window with posters
  ventana('frente', 6.17, 7.05, 0.7, 2.34, Z, {vidrio: 0x30363a, marco: 0x4a4541, grosor: 0.05, nx: 2, ny: 1});
  reja(6.17, 7.05, 0.7, 2.34, 8, 5);
  caja(6.25, 6.9, 1.12, 2.0, Z - 0.12, Z - 0.09, 'liso', 0xe9eef0);
  const zp = Z - 0.127;
  pano('frente', 6.3, 6.52, 1.82, 1.94, zp, 'liso', 0x20437c);
  pano('frente', 6.55, 6.87, 1.55, 1.8, zp, 'liso', 0x2b72b8);
  pano('frente', 6.29, 6.6, 1.38, 1.53, zp, 'liso', 0x55616a);
  pano('frente', 6.6, 6.86, 1.32, 1.46, zp, 'liso', 0x3f8d4a);
  pano('frente', 6.27, 6.88, 1.16, 1.28, zp, 'liso', 0x7ec850);
  // worn plinth on masonry piers
  for (const v of [[0.6, 3.52], [4.58, 4.82], [5.93, 7.09], [8.48, 8.7]])
    caja(v[0], v[1], 0, 0.22, Z - 0.015, Z, 'concreto', 0xa39c8d);

  // ---------- left side ----------
  triple([1.3, 2.2, 3.4, 4.3], 3.65, 4.75, 0.25, 'izq');
  triple([8.2, 9.0, 10.0, 10.8], 3.65, 4.75, 0.65, 'izq');

  // ---------- right side ----------
  ventana('der', 4.6, 5.6, 6.05, 6.62, 9.0, {vidrio: OSC, marco: MAR, grosor: 0.05, nx: 2, ny: 1});

  // ---------- back ----------
  for (const x of [1.7, 4.8, 7.9]){
    ventana('fondo', x, x + 1.5, 3.5, 4.65, 14.35, {vidrio: 0x66757c, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    ventana('fondo', x + 0.2, x + 1.3, 1.1, 2.1, 14.35, {vidrio: 0x55636a, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  }

  // ---------- rooftop room and water tank ----------
  caja(1.6, 6.4, 5.15, 6.9, 9.6, 14.2, 'ladrillo', LAD);
  caja(1.35, 6.6, 6.9, 7.0, 9.3, 14.3, 'metal', 0x9a9b98);
  for (let z = 9.4; z < 14.2; z += 0.3)
    caja(1.35, 6.6, 7.0, 7.025, z, z + 0.1, 'metal', 0x848581);
  ventana('izq', 10.0, 13.7, 5.95, 6.8, 1.6, {vidrio: 0x59666c, marco: 0x77736c, grosor: 0.05, nx: 5, ny: 1});
  ventana('frente', 2.1, 3.6, 5.95, 6.8, 9.6, {vidrio: 0x59666c, marco: 0x77736c, grosor: 0.05, nx: 2, ny: 1});
  pano('frente', 4.4, 5.3, 5.17, 6.8, 9.585, 'metal', 0x4d4a47);
  caja(2.5, 3.7, 7.0, 7.15, 10.9, 12.1, 'concreto', GRIS);
  const cx = 3.1, cz = 11.5, N = 12;
  function anillo(r0, r1, y0, y1, col){
    for (let i = 0; i < N; i++){
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  }
  anillo(0.47, 0.55, 7.15, 7.95, 0x202225);
  anillo(0.58, 0.58, 7.93, 8.02, 0x2b2d30);
  anillo(0.58, 0.16, 8.02, 8.15, 0x26282b);
  caja(cx - 0.16, cx + 0.16, 8.08, 8.2, cz - 0.16, cz + 0.16, 'liso', 0x202225);
}
