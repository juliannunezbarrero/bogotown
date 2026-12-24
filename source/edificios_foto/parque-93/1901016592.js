export const medidas = { ancho: 19, fondo: 27.7, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc4c2bc, MURO2 = 0xb4b2ac, JUNTA = 0x85837e, MARCO = 0x17191c, OSC = 0x22262b;
  const XL = 0.7, XR = 17.9, R = 1.2, ZN = 1.5, ZB = 27.5, N = 8;
  const CL = XL + R, CR = XR - R;

  // Plan profile of the front: null = that end turns the rounded corner
  function perfil(a, b, off){
    const p = [];
    if (a === null){
      p.push([XL + off, ZN]);
      for (let i = 0; i <= N; i++){
        const t = i / N * Math.PI / 2;
        p.push([CL - (R - off) * Math.cos(t), R - (R - off) * Math.sin(t)]);
      }
    } else p.push([a, off]);
    if (b === null){
      for (let i = 0; i <= N; i++){
        const t = i / N * Math.PI / 2;
        p.push([CR + (R - off) * Math.sin(t), R - (R - off) * Math.cos(t)]);
      }
      p.push([XR - off, ZN]);
    } else p.push([b, off]);
    return p;
  }
  function muro(a, b, y0, y1, off, mat, col){
    const p = perfil(a, b, off);
    for (let i = 0; i < p.length - 1; i++){
      const u = p[i], v = p[i + 1];
      cuad([u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], mat, col);
    }
  }
  function anillo(a, b, y, o1, o2, mat, col){
    const p = perfil(a, b, o1), q = perfil(a, b, o2);
    for (let i = 0; i < p.length - 1; i++)
      cuad([p[i][0], y, p[i][1]], [p[i + 1][0], y, p[i + 1][1]], [q[i + 1][0], y, q[i + 1][1]], [q[i][0], y, q[i][1]], mat, col);
  }
  function tapa(a, b, y, off, mat, col){
    const p = perfil(a, b, off);
    const c = x => Math.max(CL, Math.min(CR, x));
    for (let i = 0; i < p.length - 1; i++){
      const u = p[i], v = p[i + 1];
      cuad([u[0], y, u[1]], [v[0], y, v[1]], [c(v[0]), y, ZN], [c(u[0]), y, ZN], mat, col);
    }
  }

  // ---------- Main volumes ----------
  caja(0, 19, 2.9, 13.5, ZN, ZB, 'concreto', MURO2);
  caja(0, 10.9, 0, 2.9, ZN, ZB, 'concreto', MURO2);
  caja(17.4, 19, 0, 2.9, ZN, ZB, 'concreto', MURO2);
  caja(10.9, 17.4, 0, 2.9, 8, ZB, 'concreto', 0x3a3a39);
  // cores behind the glass
  caja(CL, CR, 6.1, 13.45, 0.12, ZN, 'liso', OSC);
  caja(CL, 4.2, 2.95, 6.1, 0.12, ZN, 'liso', OSC);
  caja(11.3, CR, 2.95, 6.1, 0.12, ZN, 'liso', OSC);
  // solid piers beside the entrance
  caja(4.2, 5.0, 0, 6.1, 0, ZN, 'concreto', MURO);
  caja(10.3, 10.9, 0, 6.1, 0, ZN, 'concreto', MURO);
  caja(10.9, 11.3, 2.9, 6.1, 0, ZN, 'concreto', MURO);

  // ---------- Curved concrete bands ----------
  muro(null, 4.2, 2.9, 4.5, 0, 'concreto', MURO);
  muro(11.3, null, 2.9, 4.5, 0, 'concreto', MURO);
  muro(null, null, 6.1, 7.7, 0, 'concreto', MURO);
  muro(null, null, 9.3, 10.9, 0, 'concreto', MURO);
  muro(null, null, 12.5, 14.0, 0, 'concreto', MURO);
  // panel joints
  const junta = (a, b, y) => muro(a, b, y, y + 0.025, -0.008, 'liso', JUNTA);
  junta(null, 5.0, 3.55); junta(10.3, null, 3.55);
  junta(null, null, 6.75); junta(null, null, 9.95); junta(null, null, 13.2);
  for (const x of [4.2, 6.35, 8.35, 10.6, 12.3, 14.5, 16.7])
    for (const b of [[6.1, 7.7], [9.3, 10.9], [12.5, 14.0]])
      pano('frente', x - 0.01, x + 0.01, b[0], b[1], -0.008, 'liso', JUNTA);
  for (const x of [12.3, 14.5, 16.7, 2.7])
    pano('frente', x - 0.01, x + 0.01, 2.9, 4.5, -0.008, 'liso', JUNTA);
  for (const y of [1.0, 2.1, 4.6, 5.4]){
    pano('frente', 4.2, 5.0, y, y + 0.025, -0.008, 'liso', JUNTA);
    pano('frente', 10.3, y > 2.9 ? 11.3 : 10.9, y, y + 0.025, -0.008, 'liso', JUNTA);
  }
  // recessed neck walls against the neighbours
  for (let y = 1.0; y < 13.3; y += 1.07){
    pano('frente', XR, 19, y, y + 0.025, ZN - 0.008, 'liso', JUNTA);
    pano('frente', 0, XL, y, y + 0.025, ZN - 0.008, 'liso', JUNTA);
  }

  // ---------- Ribbon windows ----------
  const VID = [0x2b3b4e, 0x34475c, 0x263340, 0x3a4c5e];
  function cinta(a, b, y0, y1, cortes, claros, oscuros){
    const g = 0.06;
    const s = a === null ? CL : a, e = b === null ? CR : b;
    const xs = [s].concat(cortes, [e]);
    for (let i = 0; i < xs.length - 1; i++){
      let c = VID[(i * 3 + Math.round(y0)) % 4];
      if (claros.indexOf(i) >= 0) c = 0x9aa5ab;
      if (oscuros.indexOf(i) >= 0) c = 0x14171a;
      pano('frente', xs[i], xs[i + 1], y0, y1, g, 'vidrio', c);
    }
    for (const x of xs)
      caja(x - 0.03, x + 0.03, y0, y1, -0.03, 0.12, 'metal', MARCO);
    // curved glass at the corners
    const p = perfil(a, b, g);
    for (let i = 0; i < p.length - 1; i++){
      const u = p[i], v = p[i + 1];
      if (u[0] >= CL - 0.001 && v[0] <= CR + 0.001) continue;
      cuad([u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], 'vidrio', 0x5d6f78);
    }
    if (a === null) caja(XL - 0.02, XL + 0.08, y0, y1, ZN - 0.08, ZN, 'metal', MARCO);
    if (b === null) caja(XR - 0.08, XR + 0.02, y0, y1, ZN - 0.08, ZN, 'metal', MARCO);
    // continuous sill and head
    for (const r of [[y0, y0 + 0.09], [y1 - 0.09, y1]]){
      muro(a, b, r[0], r[1], -0.05, 'metal', MARCO);
      anillo(a, b, r[0], -0.05, g, 'metal', MARCO);
      anillo(a, b, r[1], -0.05, g, 'metal', MARCO);
    }
  }
  cinta(null, 4.2, 4.5, 6.1, [2.7, 3.45], [], []);
  cinta(11.3, null, 4.5, 6.1, [12.35, 13.3, 14.5, 15.6], [], [2]);
  cinta(null, null, 7.7, 9.3,
    [2.8, 3.7, 4.6, 5.6, 6.35, 7.4, 8.35, 9.1, 9.9, 10.5, 11.0, 11.87, 12.76, 13.73, 14.76, 15.67],
    [3, 15, 16], [9]);
  cinta(null, null, 10.9, 12.5,
    [2.8, 3.7, 4.6, 5.05, 5.4, 5.9, 6.35, 7.05, 7.3, 7.86, 8.35, 8.85, 9.73, 10.6, 11.36, 11.77, 12.3, 13.17, 14.04, 14.95, 15.85],
    [7, 12], [6, 15]);

  // ---------- Entrance: rounded jambs, sloped head ----------
  const M = 7;
  for (let i = 0; i < M; i++){
    const t0 = i / M * Math.PI / 2, t1 = (i + 1) / M * Math.PI / 2;
    const d0 = Math.sin(t0), d1 = Math.sin(t1);
    const z0 = 1.3 * (1 - Math.cos(t0)), z1 = 1.3 * (1 - Math.cos(t1));
    const xa = 5 + 1.2 * d0, xb = 5 + 1.2 * d1, xc = 10.3 - d0, xd = 10.3 - d1;
    cuad([xa, 0, z0], [xb, 0, z1], [xb, 6.1, z1], [xa, 6.1, z0], 'concreto', MURO);
    cuad([xc, 0, z0], [xd, 0, z1], [xd, 6.1, z1], [xc, 6.1, z0], 'concreto', MURO);
    for (const y of [1.0, 2.1, 3.55, 4.6]){
      cuad([xa, y, z0 - 0.01], [xb, y, z1 - 0.01], [xb, y + 0.025, z1 - 0.01], [xa, y + 0.025, z0 - 0.01], 'liso', JUNTA);
      cuad([xc, y, z0 - 0.01], [xd, y, z1 - 0.01], [xd, y + 0.025, z1 - 0.01], [xc, y + 0.025, z0 - 0.01], 'liso', JUNTA);
    }
  }
  cuad([5, 6.1, 0], [10.3, 6.1, 0], [9.3, 5.5, 1.3], [6.2, 5.5, 1.3], 'concreto', 0xa9a6a0);
  cuad([5, 6.1, 0], [6.2, 5.5, 1.3], [6.2, 6.1, 1.3], [5, 6.1, 1.3], 'concreto', 0xa9a6a0);
  cuad([10.3, 6.1, 0], [9.3, 5.5, 1.3], [9.3, 6.1, 1.3], [10.3, 6.1, 1.3], 'concreto', 0xa9a6a0);
  caja(6.2, 9.3, 0, 5.6, 1.3, ZN, 'liso', 0x1b1f25);
  for (const y of [0.8, 1.6, 2.4, 3.2, 4.0, 4.8])
    pano('frente', 6.2, 9.3, y, y + 0.02, 1.293, 'liso', 0x3a4048);
  aviso('frente', 7.0, 8.6, 4.88, 5.38, 1.28, '93A-52', {fondo: 0x1b1f25, tinta: 0xc9a75a});
  caja(6.75, 9.25, 3.3, 4.72, 1.12, 1.3, 'metal', 0x8a7038);
  for (let i = 1; i < 14; i++){
    const x = 6.75 + i * 2.5 / 14;
    pano('frente', x - 0.012, x + 0.012, 3.3, 4.72, 1.112, 'metal', 0x5f4c24);
  }
  ventana('frente', 7.1, 9.2, 0.03, 3.25, 1.29, {vidrio: 0x1d242a, marco: 0x101214, nx: 3, ny: 1});
  pano('frente', 6.45, 6.7, 2.2, 2.4, 1.285, 'metal', 0xb59a58);

  // ---------- Left ground floor: FLORENSE shop ----------
  tapa(null, 4.2, 2.9, 0, 'concreto', 0x9d9b95);
  caja(XL, 1.3, 0, 2.9, 0.5, ZN, 'concreto', MURO);
  caja(1.3, 4.2, 0, 2.9, 0.55, ZN, 'liso', OSC);
  ventana('frente', 1.3, 4.2, 0.85, 2.85, 0.54, {vidrio: 0x1f2a33, marco: MARCO, nx: 3, ny: 1});
  aviso('frente', 1.5, 3.2, 2.2, 2.6, 0.46, 'FLORENSE', {fondo: 0x1f2a33, tinta: 0xd8dcde});
  muro(null, 4.2, 0, 0.8, 0, 'concreto', 0xcbc9c3);
  tapa(null, 4.2, 0.78, 0, 'liso', 0x4b5a35);

  // ---------- Right ground floor: garage and ramp access ----------
  tapa(10.9, null, 2.9, 0, 'concreto', 0x8f8d88);
  cuad([10.9, 2.895, ZN], [17.4, 2.895, ZN], [17.4, 2.895, 8], [10.9, 2.895, 8], 'concreto', 0x55544f);
  caja(10.9, 13.1, 0, 0.12, 0.05, 8, 'concreto', 0x8c7f74);
  caja(13.1, 17.4, 0, 0.03, 0.05, 8, 'concreto', 0x4a4945);
  pano('izq', ZN, 8, 0.03, 2.9, 17.39, 'concreto', 0x5b5a56);
  pano('frente', 13.6, 17.0, 0.03, 2.5, 7.98, 'metal', 0x141618);
  pano('frente', 11.2, 12.4, 0.12, 2.4, 7.98, 'liso', 0x1c1d1f);
  function columna(cx, cz, r){
    const K = 12;
    for (let i = 0; i < K; i++){
      const a = i / K * 2 * Math.PI, b = (i + 1) / K * 2 * Math.PI;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
      cuad([x0, 0.1, z0], [x1, 0.1, z1], [x1, 2.9, z1], [x0, 2.9, z0], 'concreto', 0xd0cdc5);
    }
  }
  columna(12.3, 1.3, 0.3);
  columna(12.5, 4.8, 0.3);
  baranda('frente', 10.95, 13.0, 0.12, 0.15, {alto: 1.0, color: 0x15171a, cada: 0.7});
  baranda('der', 0.15, 7.8, 0.12, 13.0, {alto: 1.0, color: 0x15171a, cada: 1.1});

  // ---------- Roof ----------
  tapa(null, null, 13.5, 0.02, 'concreto', 0x8d8b86);
  muro(null, null, 13.45, 14.0, 0.22, 'concreto', MURO2);
  anillo(null, null, 14.0, -0.03, 0.22, 'metal', 0x4a4e54);
  muro(null, null, 13.94, 14.0, -0.03, 'metal', 0x4a4e54);
  techo(0.2, 18.8, 1.7, 27.3, 13.51, 'concreto', 0x85837e);
  caja(0, 0.95, 13.5, 13.9, ZN, 1.72, 'concreto', MURO2);
  caja(17.65, 19, 13.5, 13.9, ZN, 1.72, 'concreto', MURO2);
  caja(0, 0.2, 13.5, 13.9, 1.72, ZB, 'concreto', MURO2);
  caja(18.8, 19, 13.5, 13.9, 1.72, ZB, 'concreto', MURO2);
  caja(0.2, 18.8, 13.5, 13.9, 27.3, ZB, 'concreto', MURO2);
  caja(7.2, 11.6, 13.5, 15.4, 13, 18, 'concreto', MURO2);
  caja(7.1, 11.7, 15.4, 15.5, 12.9, 18.1, 'concreto', 0x8d8b86);
  pano('frente', 8.0, 8.9, 13.52, 15.2, 12.99, 'metal', 0x4b4f54);
  caja(13.5, 15.0, 13.5, 14.4, 15, 16.2, 'metal', 0xa5a8aa);
  caja(13.5, 15.0, 13.5, 14.4, 17, 18.2, 'metal', 0xa5a8aa);

  // ---------- Party walls: blank with panel joints ----------
  for (const y of [2.9, 6.1, 9.3, 12.5]){
    pano('izq', ZN, ZB, y, y + 0.03, -0.0 + 0.0, 'liso', JUNTA);
    pano('der', ZN, ZB, y, y + 0.03, 19, 'liso', JUNTA);
  }

  // ---------- Back facade ----------
  for (const y of [4.5, 7.7, 10.9]){
    ventana('fondo', 1.2, 8.8, y, y + 1.6, ZB, {vidrio: 0x2e3d4c, marco: MARCO, nx: 8, ny: 1});
    ventana('fondo', 10.2, 17.8, y, y + 1.6, ZB, {vidrio: 0x2e3d4c, marco: MARCO, nx: 8, ny: 1});
    pano('fondo', 0, 19, y - 0.8, y - 0.775, ZB + 0.008, 'liso', JUNTA);
  }
  ventana('fondo', 1.2, 6.2, 0.9, 2.5, ZB, {vidrio: 0x2e3d4c, marco: MARCO, nx: 5, ny: 1});
  ventana('fondo', 12.8, 17.8, 0.9, 2.5, ZB, {vidrio: 0x2e3d4c, marco: MARCO, nx: 5, ny: 1});
  pano('fondo', 9.0, 10.1, 0, 2.3, ZB + 0.02, 'metal', 0x3c4046);
}
