export const medidas = { ancho: 17.0, fondo: 28.1, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Exposed concrete frame under construction: two full-width slabs,
  // four set-back slabs with a rounded corner, and a rear rooftop volume.
  const W = 17, D = 28.1, Z0 = 1.0, XR = 12.9, R = 1.5, ZB = 15;
  const CON = 0xaaa497, CON2 = 0x958f83, CON3 = 0x7f7a70, OSC = 0x4c4a46;
  const NAR = 0xc9663c, ACERO = 0xc9c8c0, NEGRO = 0x1d1f22, MURO = 0x938b7b;
  const TH = 0.4;
  const niveles = [6.6, 9.8, 12.9, 16.0, 19.1, 22.2];
  const colX = [0.35, 6.0, 11.4, 16.65];
  const colZ = [3.0, 8.0, 13.0, 18.0, 23.0, 27.6];

  // thin strip between two points
  function linea(p, q, g, mat, col){
    const dx = Math.abs(p[0] - q[0]), dy = Math.abs(p[1] - q[1]);
    if (dy > dx) cuad(p, [p[0] + g, p[1], p[2]], [q[0] + g, q[1], q[2]], q, mat, col);
    else cuad(p, [p[0], p[1] + g, p[2]], [q[0], q[1] + g, q[2]], q, mat, col);
  }

  // ---------- Slabs ----------
  function losaCompleta(y){
    caja(0, W, y - TH, y, Z0, D, 'concreto', CON);
  }
  function losaAlta(y){
    const cx = XR - R, cz = Z0 + R, n = 6;
    caja(0, cx, y - TH, y, Z0, D, 'concreto', CON);
    caja(cx, XR, y - TH, y, cz, D, 'concreto', CON);
    caja(XR, W, y - TH, y, ZB, D, 'concreto', CON);
    const pt = (k, h) => {
      const a = k / (2 * n) * Math.PI / 2;
      return [cx + R * Math.sin(a), h, cz - R * Math.cos(a)];
    };
    for (let i = 0; i < n; i++){
      const a = 2 * i, b = a + 1, c = a + 2;
      cuad([cx, y, cz], pt(a, y), pt(b, y), pt(c, y), 'concreto', CON);
      cuad([cx, y - TH, cz], pt(a, y - TH), pt(b, y - TH), pt(c, y - TH), 'concreto', CON2);
      cuad(pt(a, y - TH), pt(b, y - TH), pt(b, y), pt(a, y), 'concreto', CON);
      cuad(pt(b, y - TH), pt(c, y - TH), pt(c, y), pt(b, y), 'concreto', CON);
    }
  }
  caja(0, W, 2.85, 3.2, 1.7, D, 'concreto', CON2); // podium slab
  niveles.forEach((y, i) => { if (i < 2) losaCompleta(y); else losaAlta(y); });

  // ---------- Columns, beams and lattice joists ----------
  const bases = [3.2, 6.6, 9.8, 12.9, 16.0, 19.1];
  for (const x of colX) for (const z of colZ)
    caja(x - 0.35, x + 0.35, 0, 2.85, z - 0.35, z + 0.35, 'concreto', CON3);

  niveles.forEach((yt, i) => {
    const alta = i >= 2, y0 = bases[i], y1 = yt - TH;
    colX.forEach((x, k) => {
      const w = (k === 0 || k === 3) ? 0.28 : (i === 0 ? 0.42 : 0.32);
      for (const z of colZ){
        if (alta && k === 3 && z < ZB) continue;
        caja(x - w, x + w, y0, y1, z - 0.35, z + 0.35, 'concreto', CON2);
      }
      const zi = (alta && k === 3) ? ZB + 0.1 : 2.1;
      caja(x - 0.22, x + 0.22, y1 - 0.42, y1, zi, D - 0.2, 'concreto', CON2);
      if (!(alta && k === 3))
        caja(x - 0.22, x + 0.22, y1 - 0.2, y1, Z0 + 0.35, 2.1, 'concreto', CON2);
    });
    const vanos = alta ? 2 : 3;
    for (let b = 0; b < vanos; b++){
      const a0 = colX[b] + 0.3, a1 = colX[b + 1] - 0.3;
      for (const z of [2.0, 4.6, 6.6]){
        caja(a0, a1, y1 - 0.4, y1 - 0.33, z - 0.06, z + 0.06, 'metal', ACERO);
        const n = 10, s = (a1 - a0 - 0.06) / n;
        for (let j = 0; j < n; j++){
          const up = j % 2 === 0;
          const xa = a0 + j * s, xb = xa + s;
          const ya = up ? y1 - 0.36 : y1 - 0.03, yb = up ? y1 - 0.03 : y1 - 0.36;
          cuad([xa, ya, z], [xa + 0.05, ya, z], [xb + 0.05, yb, z], [xb, yb, z], 'metal', ACERO);
        }
      }
    }
  });

  // ---------- Dark interior depth, with deeply recessed glazing ----------
  caja(1.5, 15.5, 0, 2.85, 5.0, 27.7, 'liso', OSC);
  niveles.forEach((yt, i) => {
    const y0 = bases[i], y1 = yt - TH, x1 = i < 2 ? 15.2 : 11.1;
    caja(2.6, x1, y0, y1, 10, 27.7, 'concreto', OSC);
    const n = i < 2 ? 4 : 3;
    rejilla(2.7, x1 - 0.1, y0 + 0.1, y1 - 0.45, n, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, 10, {vidrio: 0x2d3438, marco: 0x5d5a54, nx: 2});
    }, {margenX: 0.15, margenY: 0.05});
  });

  // ---------- Party wall, rear block and back facade ----------
  caja(16.65, 16.9, 0, 9.4, 8.0, 27.7, 'concreto', CON3);
  caja(0.3, 16.7, 0, 2.85, 27.7, 27.95, 'concreto', CON3);
  niveles.forEach((yt, i) => {
    const y0 = bases[i], y1 = yt - TH;
    caja(0.3, 16.7, y0, y1, 27.7, 27.95, 'concreto', CON3);
    for (let b = 0; b < 3; b++){
      const a0 = colX[b] + 0.8, a1 = colX[b + 1] - 0.8;
      ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.45, 27.95, {vidrio: 0x46545c, marco: 0x55534e, nx: 3});
    }
    if (i >= 2){
      caja(16.65, 16.9, y0, y1, ZB + 0.4, 27.7, 'concreto', CON2);
      for (const z of [15.9, 18.8, 23.7])
        ventana('der', z, z + 2.6, y0 + 0.9, y1 - 0.45, 16.9, {vidrio: 0x46545c, marco: 0x55534e, nx: 2});
      caja(XR + 0.5, 16.4, y0, y1, ZB + 0.8, ZB + 1.0, 'concreto', CON3);
      ventana('frente', XR + 0.9, 16.0, y0 + 0.2, y1 - 0.5, ZB + 0.8, {vidrio: 0x3a4650, marco: 0x6a675f, nx: 2});
    }
  });
  // blue tarpaulin on the rear block
  pano('frente', XR + 0.6, XR + 1.8, 9.8, 12.3, ZB + 0.7, 'liso', 0x3f78b0);
  caja(XR + 0.6, XR + 1.8, 9.8, 9.9, ZB + 0.68, ZB + 0.8, 'liso', 0x3f78b0);

  // ---------- Orange safety mesh ----------
  function malla(cara, a0, a1, y, p, paso){
    baranda(cara, a0, a1, y, p, {alto: 1.0, color: NAR, cada: paso});
    for (const h of [0.2, 0.4, 0.6, 0.8])
      pano(cara, a0, a1, y + h, y + h + 0.035, p, 'liso', NAR);
  }
  malla('frente', 11.9, 16.3, 3.2, 2.4, 0.25);
  malla('frente', 5.2, 16.7, 6.6, 1.9, 0.25);
  malla('frente', 0.3, 16.7, 9.8, 1.9, 0.25);
  malla('der', 2.0, 14.9, 9.8, 16.7, 0.5);
  for (let i = 2; i < 5; i++){
    malla('frente', 0.3, 11.7, niveles[i], 2.2, 0.25);
    malla('der', 2.4, 14.9, niveles[i], 12.3, 0.5);
  }
  for (let i = 0; i < 5; i++)
    baranda('izq', 2.0, 27.2, niveles[i], 0.25, {alto: 1.0, color: NAR, cada: 1.0});

  // ---------- Main roof: light rail with pennants ----------
  const yr = 22.2;
  baranda('frente', 0.15, XR - R, yr, Z0 + 0.15, {alto: 0.95, color: 0x9b8f86, cada: 1.4});
  baranda('der', Z0 + R, ZB, yr, XR - 0.15, {alto: 0.95, color: 0x9b8f86, cada: 1.8});
  baranda('izq', Z0 + 0.15, 27.8, yr, 0.15, {alto: 0.95, color: 0x9b8f86, cada: 2.0});
  linea([XR - R, yr + 0.9, Z0 + 0.15], [XR - 0.6, yr + 0.9, Z0 + 0.6], 0.05, 'liso', 0xe8623a);
  linea([XR - 0.6, yr + 0.9, Z0 + 0.6], [XR - 0.15, yr + 0.9, Z0 + R], 0.05, 'liso', 0xe8623a);
  for (let k = 0; k < 28; k++){
    const x = 0.25 + k * 0.39, z = Z0 + 0.13;
    cuad([x, yr + 0.95, z], [x + 0.28, yr + 0.95, z], [x + 0.16, yr + 0.62, z], [x + 0.12, yr + 0.62, z], 'liso', 0xf0622f);
  }
  for (let k = 0; k < 24; k++){
    const z = Z0 + R + 0.1 + k * 0.5, x = XR - 0.13;
    cuad([x, yr + 0.95, z], [x, yr + 0.95, z + 0.28], [x, yr + 0.62, z + 0.16], [x, yr + 0.62, z + 0.12], 'liso', 0xf0622f);
  }

  // ---------- Rear rooftop volume ----------
  const yp = 25.4;
  caja(8.6, W, yp - 0.35, yp, ZB, D, 'concreto', CON);
  for (const x of [8.95, 12.8, 16.65]) for (const z of [15.4, 19.5, 23.6, 27.7])
    caja(x - 0.25, x + 0.25, yr, yp - 0.35, z - 0.25, z + 0.25, 'concreto', CON2);
  caja(10.2, 16.5, yr, yp - 0.35, 18.0, 27.6, 'concreto', CON3);
  ventana('frente', 10.5, 12.4, yr + 0.1, yp - 0.7, 18.0, {vidrio: 0x3a4650, marco: 0x6a675f, nx: 2});
  ventana('frente', 13.2, 16.2, yr + 0.1, yp - 0.7, 18.0, {vidrio: 0x3a4650, marco: 0x6a675f, nx: 3});
  caja(12.2, 15.8, yp, 25.6, 20.5, 25.5, 'concreto', CON2);

  // ---------- MAS | DEVELOPERS billboard ----------
  caja(0.15, 5.05, 6.45, 9.65, 0.86, 1.02, 'liso', 0x2a2e34);
  aviso('frente', 1.35, 4.8, 7.85, 8.4, 0.84, 'MAS | DEVELOPERS', {fondo: 0x2a2e34, tinta: 0xf0eeee});
  aviso('frente', 0.45, 1.75, 6.6, 6.82, 0.84, 'mas.developers', {fondo: 0x2a2e34, tinta: 0xe0e0e0});
  // wireframe cube logo
  for (const c of [[0.72, 7.85], [0.5, 8.02], [0.94, 8.02], [0.72, 8.19]]){
    const x = c[0], y = c[1], s = 0.22, g = 0.022, p = 0.835;
    pano('frente', x, x + s, y, y + g, p, 'liso', 0xb9bcc0);
    pano('frente', x, x + s, y + s - g, y + s, p, 'liso', 0xb9bcc0);
    pano('frente', x, x + g, y, y + s, p, 'liso', 0xb9bcc0);
    pano('frente', x + s - g, x + s, y, y + s, p, 'liso', 0xb9bcc0);
  }
  // QR code
  pano('frente', 4.3, 4.85, 6.6, 7.15, 0.84, 'liso', 0xe9e9e9);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++)
    if ((i * 3 + j * 5 + i * j) % 3 !== 0)
      pano('frente', 4.34 + i * 0.08, 4.41 + i * 0.08, 6.64 + j * 0.08, 6.71 + j * 0.08, 0.83, 'liso', 0x24272c);

  // ---------- Debris catch net on green poles ----------
  const pies = [[7.6, 6.45, 1.0], [10.4, 6.45, 1.0], [13.6, 6.45, 1.0], [16.4, 6.45, 1.0]];
  const puntas = [[5.9, 8.2, -1.3], [9.3, 8.9, -1.4], [13.2, 8.0, -1.4], [16.8, 8.9, -1.4]];
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  for (let k = 0; k < 4; k++) if (k !== 2){
    linea(pies[k], puntas[k], 0.1, 'metal', 0x2f7a45);
    const p = pies[k], q = puntas[k];
    cuad(p, [p[0], p[1], p[2] - 0.1], [q[0], q[1] + 0.05, q[2]], [q[0], q[1] + 0.1, q[2]], 'metal', 0x2f7a45);
  }
  const RED = 0xb79b72;
  for (let k = 0; k < 3; k++){
    const punto = (u, v) => {
      const p = mezcla(mezcla(pies[k], pies[k + 1], u), mezcla(puntas[k], puntas[k + 1], u), v);
      p[1] -= 0.55 * v * 4 * u * (1 - u);
      return p;
    };
    const nu = 14, nv = 9;
    for (let i = 0; i <= nu; i++) for (let s = 0; s < 2; s++)
      linea(punto(i / nu, s / 2), punto(i / nu, (s + 1) / 2), 0.025, 'liso', RED);
    for (let j = 0; j <= nv; j++) for (let s = 0; s < 6; s++)
      linea(punto(s / 6, j / nv), punto((s + 1) / 6, j / nv), 0.025, 'liso', RED);
  }

  // ---------- Street enclosure: wall and gates ----------
  caja(0, 0.2, 0, 2.95, 0.05, 2.7, 'concreto', MURO);
  caja(3.9, 10.4, 0, 3.1, 0, 0.3, 'concreto', MURO);
  caja(3.9, 4.15, 0, 3.1, 0.3, 2.7, 'concreto', MURO);
  caja(10.15, 10.4, 0, 3.1, 0.3, 2.7, 'concreto', MURO);
  caja(15.7, 16.25, 0, 3.5, 0, 2.7, 'concreto', 0xa39b8b);
  caja(10.4, 15.7, 3.05, 3.5, 1.5, 1.9, 'concreto', CON);
  // black metal gates
  function porton(a0, a1, n){
    caja(a0, a1, 0, 2.85, 0.1, 0.2, 'metal', NEGRO);
    const s = (a1 - a0) / n;
    for (let i = 0; i <= n; i++){
      const x = Math.min(a1 - 0.05, a0 + i * s);
      caja(x, x + 0.05, 0, 2.85, 0.06, 0.1, 'metal', 0x2b2d30);
    }
    caja(a0, a1, 2.78, 2.9, 0.05, 0.22, 'metal', 0x2b2d30);
  }
  porton(0.2, 3.9, 3);
  porton(10.4, 15.7, 4);
  caja(12.6, 13.9, 2.05, 2.09, 0.07, 0.1, 'metal', 0x34363a);
  // notices on the left gate
  pano('frente', 0.45, 1.15, 1.55, 2.3, 0.05, 'liso', 0xd8d3c3);
  pano('frente', 1.4, 1.7, 1.8, 2.15, 0.05, 'liso', 0xa9a9a6);
  pano('frente', 1.95, 2.75, 1.8, 2.45, 0.05, 'liso', 0xe6e8ea);
  aviso('frente', 1.97, 2.73, 2.26, 2.43, 0.045, 'USO OBLIGATORIO DE EPP', {fondo: 0x23356e, tinta: 0xffffff});
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++)
    pano('frente', 2.02 + i * 0.14, 2.12 + i * 0.14, 1.9 + j * 0.16, 2.01 + j * 0.16, 0.044, 'liso', 0x2b468f);
  // murals and panels
  function marco(a0, a1){
    pano('frente', a0 - 0.12, a1 + 0.12, 1.08, 2.24, -0.01, 'concreto', 0x6f695d);
  }
  marco(4.4, 6.0);
  pano('frente', 4.4, 6.0, 1.2, 2.1, -0.02, 'liso', 0x3b8db0);
  pano('frente', 4.6, 5.7, 1.35, 1.98, -0.03, 'liso', 0xe2b95a);
  pano('frente', 4.65, 4.9, 1.45, 1.9, -0.04, 'liso', 0xd8574f);
  pano('frente', 5.0, 5.2, 1.3, 1.62, -0.04, 'liso', 0x23284a);
  pano('frente', 5.3, 5.8, 1.35, 1.7, -0.04, 'liso', 0xb45a86);
  pano('frente', 5.45, 5.65, 1.7, 1.95, -0.04, 'liso', 0xc7473b);
  marco(6.4, 7.7);
  pano('frente', 6.4, 7.7, 1.2, 2.1, -0.02, 'liso', 0xe4e5e2);
  aviso('frente', 6.5, 7.35, 1.3, 1.45, -0.03, 'MAS | DEVELOPERS', {fondo: 0xe4e5e2, tinta: 0x3a3d40});
  pano('frente', 7.4, 7.58, 1.75, 1.93, -0.03, 'liso', 0x2f6b55);
  pano('frente', 7.45, 7.58, 1.79, 1.89, -0.04, 'liso', 0xe4e5e2);
  pano('frente', 7.9, 8.2, 0.5, 2.2, -0.01, 'metal', 0x3b3a37);
  for (let i = 0; i < 4; i++) caja(7.9 + i * 0.09, 7.93 + i * 0.09, 0.5, 2.2, -0.04, 0, 'metal', 0x6d6a63);
  marco(8.45, 10.1);
  pano('frente', 8.45, 10.1, 1.2, 2.1, -0.02, 'liso', 0xc77f92);
  const tonos = [0x4f8fb5, 0xe0b44e, 0xd0584b, 0x7d5a96, 0x5da287, 0xe7d8c0];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++)
    pano('frente', 8.5 + i * 0.15, 8.62 + i * 0.15, 1.27 + j * 0.26, 1.47 + j * 0.26, -0.03, 'liso', tonos[(i * 2 + j * 3 + i * j) % 6]);
  pano('frente', 9.42, 10.02, 1.5, 1.72, -0.03, 'liso', 0x23253a);
  pano('frente', 9.55, 9.92, 1.72, 1.92, -0.03, 'liso', 0x23253a);
  pano('frente', 9.6, 9.87, 1.75, 1.87, -0.04, 'liso', 0xb9c9d6);
  for (const x of [9.45, 9.65, 9.85]) pano('frente', x, x + 0.15, 1.38, 1.53, -0.04, 'liso', 0xe7e3ea);

  // razor wire coils on the wall
  for (let k = 0; k < 14; k++){
    const cx = 4.35 + k * 0.42, r = 0.24, cy = 3.1 + r - 0.03;
    for (let s = 0; s < 10; s++){
      const a = s / 10 * Math.PI * 2, b = (s + 1) / 10 * Math.PI * 2;
      const e = r - 0.02;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 0.15],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.15],
           [cx + e * Math.cos(b), cy + e * Math.sin(b), 0.15],
           [cx + e * Math.cos(a), cy + e * Math.sin(a), 0.15], 'metal', 0xa5a7a6);
    }
  }

  // black tarpaulin draped at the right boundary
  caja(16.25, 17, 0, 2.6, 0.5, 0.65, 'liso', 0x25272a);
  for (let i = 0; i < 5; i++){
    const xa = 16.25 + i * 0.15, xb = xa + 0.15;
    const za = i % 2 ? 0.3 : 0.48, zb = i % 2 ? 0.48 : 0.3;
    cuad([xa, 1.1, za], [xb, 1.0, zb], [xb, 3.3 - (i + 1) * 0.12, zb], [xa, 3.3 - i * 0.12, za], 'liso', 0x303236);
  }
}
