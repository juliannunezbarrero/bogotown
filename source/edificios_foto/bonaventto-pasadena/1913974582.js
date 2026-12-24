export const medidas = { ancho: 9.0, fondo: 23.7, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b949b, GRISCL = 0xa3a9ac, HIERRO = 0x2f2b2c, PANEL = 0x3d393b;
  const LADR = 0xa8694f, BLANCO = 0xe4e2dc, CREMA = 0xcfccc4, PARTY = 0xa9a59d;
  const ROJOS = [0xa2534f, 0xae625c, 0x984a48, 0xb56e66];
  const TEJAS = [0xb9775a, 0xc79a7c, 0xa8674e, 0xc9b09a, 0xb58468, 0x9c5f4a, 0xd0bba6];

  // ---------- MAIN HOUSE: volumes ----------
  // left two-storey body, brick above
  caja(0.03, 5.0, 0, 2.7, 4.9, 13, 'liso', CREMA);
  caja(0.03, 5.0, 2.7, 5.6, 4.9, 13, 'ladrillo', LADR);
  // right body, below the long roof slope
  caja(3.9, 8.9, 0, 3.45, 3.0, 4.9, 'liso', CREMA);
  caja(5.0, 8.9, 0, 3.45, 4.9, 13, 'liso', CREMA);
  caja(5.0, 8.9, 3.45, 5.6, 6.7, 13, 'ladrillo', LADR);
  // side walls up to the roof line
  cuad([0.02,0,4.9],[0.02,0,9],[0.02,7.03,9],[0.02,5.78,4.9],'concreto',PARTY);
  cuad([0.02,0,9],[0.02,0,13],[0.02,5.8,13],[0.02,7.03,9],'concreto',PARTY);
  cuad([8.92,0,3],[8.92,0,9],[8.92,7.03,9],[8.92,3.6,3],'concreto',PARTY);
  cuad([8.92,0,9],[8.92,0,13],[8.92,5.8,13],[8.92,7.03,9],'concreto',PARTY);
  cuad([3.89,0,3],[3.89,0,4.9],[3.89,4.69,4.9],[3.89,3.6,3],'liso',CREMA);
  cuad([5.01,4.6,4.9],[5.01,6.9,8.8],[5.01,6.97,8.8],[5.01,5.79,4.9],'ladrillo',LADR);

  // ---------- ROOFS: red corrugated sheets ----------
  const faldon = (xa, xb, za, ya, zb, yb, filas) => {
    for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
      cuad([xa,y0,z0],[xb,y0,z0],[xb,y1,z1],[xa,y1,z1],'liso',ROJOS[j % 2]);
      const n = Math.max(2, Math.round((xb - xa) / 0.3)), w = (xb - xa) / n;
      for (let i = 0; i < n; i++) {
        const a = xa + i * w + w * 0.2, b = a + w * 0.6, m = (a + b) / 2;
        const c = ROJOS[(i * 3 + j * 5 + (i * j) % 3) % 4];
        cuad([a,y0,z0],[m,y0+0.07,z0],[m,y1+0.05,z1],[a,y1,z1],'liso',c);
        cuad([m,y0+0.07,z0],[b,y0,z0],[b,y1,z1],[m,y1+0.05,z1],'liso',c);
      }
    }
  };
  faldon(0, 5.15, 4.4, 5.65, 9, 7.05, 3);
  faldon(5.15, 8.97, 2.7, 3.45, 9, 7.05, 5);
  faldon(3.75, 5.15, 2.7, 3.45, 4.9, 4.707, 2);
  faldon(0, 8.97, 13.4, 5.7, 9, 7.05, 3);
  caja(0, 8.97, 7.0, 7.13, 8.88, 9.12, 'liso', 0x9a5550);
  // white fascias and eaves
  caja(0, 5.15, 5.42, 5.65, 4.4, 4.95, 'liso', BLANCO);
  caja(3.75, 8.97, 3.25, 3.45, 2.7, 3.05, 'liso', BLANCO);
  caja(0, 8.97, 5.45, 5.7, 12.95, 13.4, 'liso', BLANCO);
  // light flashing where the low roof meets the brick
  caja(3.8, 5.05, 4.64, 4.78, 4.8, 4.92, 'liso', 0xb9aaa2);

  // ---------- HOUSE FRONT ----------
  ventana('frente', 1.5, 3.45, 4.35, 5.32, 4.9, {vidrio:0x59656c, marco:0x2c2a2a, nx:4, ny:1});
  caja(1.42, 3.53, 4.25, 4.35, 4.8, 4.92, 'concreto', 0x6d6a68);
  ventana('frente', 3.85, 4.7, 4.82, 5.35, 4.9, {vidrio:0x4b5257, marco:0x2c2a2a, nx:1, ny:4});
  // dark garage door at the end of the patio
  caja(0.8, 3.3, 0, 2.4, 4.83, 4.92, 'metal', 0x352e2d);
  for (let i = 0; i < 9; i++) caja(0.86 + i*0.27, 0.9 + i*0.27, 0.1, 2.3, 4.79, 4.84, 'metal', 0x4a4140);
  // ground floor behind the front garden
  caja(4.4, 5.35, 0, 2.3, 2.95, 3.02, 'liso', 0x4b342a);
  ventana('frente', 5.9, 8.5, 0.85, 2.35, 3.0, {vidrio:0x56636a, marco:0x2f2b2c, nx:4, ny:1});

  // ---------- PATIO ----------
  caja(0.02, 8.92, 0, 0.05, 0.05, 4.95, 'liso', 0x9d5244);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) {
    const x = 0.7 + i * 0.55, z = 0.65 + j * 0.54, r = 0.21;
    cuad([x-r,0.06,z],[x,0.06,z-r],[x+r,0.06,z],[x,0.06,z+r],'liso',(i+j)%3 ? 0xddd5c8 : 0xc9bcae);
  }
  caja(0.02, 0.17, 0, 2.5, 0.2, 4.95, 'concreto', 0xc4c3bf);
  caja(8.77, 8.92, 0, 2.5, 0.2, 3.05, 'concreto', 0xc4c3bf);
  caja(0.17, 0.4, 0, 0.25, 0.4, 4.6, 'concreto', 0x55663c);
  caja(5.6, 8.6, 0, 0.35, 0.5, 1.5, 'concreto', 0x50653a);

  // ---------- FRONT ENCLOSURE ----------
  const m = (a, b, y0, y1) => caja(a, b, y0, y1, 0, 0.25, 'concreto', GRIS);
  m(0.02, 0.4, 0, 2.8);
  m(0.4, 3.75, 2.55, 2.8);
  m(3.75, 4.05, 0, 2.8);
  m(4.05, 5.0, 2.55, 2.8);
  m(5.0, 6.2, 0, 2.75);
  m(6.2, 8.75, 0, 0.92);
  m(6.2, 8.75, 2.38, 2.75);
  m(7.38, 7.75, 0.92, 2.38);
  m(8.75, 8.97, 0, 2.75);
  // projecting pilasters
  caja(3.78, 4.02, 0, 2.76, -0.06, 0.02, 'concreto', GRISCL);
  caja(5.04, 5.3, 0, 2.76, -0.06, 0.02, 'concreto', 0x939ba1);

  // bars with forged ornaments
  const rejas = (a, b, y0, y1, n) => {
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.012, x + 0.012, y0, y1, 0.1, 0.125, 'metal', HIERRO);
      const h = y1 - y0;
      const y = y0 + h * (i % 2 ? 0.72 : 0.42);
      caja(x - 0.03, x + 0.03, y - 0.05, y + 0.05, 0.09, 0.135, 'metal', HIERRO);
    }
  };
  const marco = (a, b, y0, y1, g) => {
    caja(a, a + g, y0, y1, 0.07, 0.16, 'metal', HIERRO);
    caja(b - g, b, y0, y1, 0.07, 0.16, 'metal', HIERRO);
    caja(a, b, y1 - g, y1, 0.07, 0.16, 'metal', HIERRO);
    caja(a, b, y0, y0 + g, 0.07, 0.16, 'metal', HIERRO);
  };
  // garage gate
  marco(0.4, 3.75, 0.03, 2.55, 0.08);
  caja(0.45, 3.7, 0.06, 0.9, 0.09, 0.14, 'metal', PANEL);
  caja(0.45, 3.7, 0.88, 0.95, 0.07, 0.16, 'metal', HIERRO);
  for (let i = 0; i < 24; i++) {
    const x = 0.55 + i * 0.133;
    caja(x, x + 0.035, 0.14, 0.82, 0.065, 0.1, 'metal', 0x4a4648);
  }
  rejas(0.48, 3.67, 0.93, 2.49, 25);
  caja(2.05, 2.11, 0.05, 2.5, 0.07, 0.16, 'metal', HIERRO);
  // pedestrian door
  marco(4.05, 5.0, 0.03, 2.55, 0.08);
  caja(4.1, 4.95, 0.06, 0.9, 0.09, 0.14, 'metal', PANEL);
  caja(4.1, 4.95, 0.86, 0.94, 0.07, 0.16, 'metal', HIERRO);
  for (let i = 0; i < 5; i++) caja(4.2 + i*0.15, 4.24 + i*0.15, 0.14, 0.8, 0.065, 0.1, 'metal', 0x4a4648);
  rejas(4.13, 4.92, 0.93, 2.49, 7);
  caja(4.84, 4.9, 1.0, 1.18, 0.04, 0.1, 'metal', 0x77736e);
  caja(4.05, 5.0, 0, 0.06, -0.12, 0.2, 'liso', 0x9d5244);
  // openings with grilles and rounded corners
  for (const [a, b] of [[6.2, 7.38], [7.75, 8.75]]) {
    marco(a, b, 0.92, 2.38, 0.045);
    rejas(a + 0.04, b - 0.04, 0.95, 2.35, 9);
    const r = 0.11;
    for (const [x, s] of [[a, 1], [b, -1]]) for (const [y, t] of [[0.92, 1], [2.38, -1]])
      cuad([x,y,0.01],[x+s*r,y,0.01],[x+s*r*0.3,y+t*r*0.3,0.01],[x,y+t*r,0.01],'concreto',GRIS);
  }
  // utility meters and address plate
  caja(5.5, 5.82, 1.22, 1.92, -0.1, 0.02, 'liso', 0xc9c7bd);
  caja(5.58, 5.74, 1.6, 1.82, -0.115, -0.09, 'liso', 0x3c4143);
  caja(5.62, 5.7, 1.65, 1.76, -0.122, -0.11, 'liso', 0xa7aaa2);
  caja(5.9, 6.06, 1.25, 1.93, -0.08, 0.02, 'liso', 0xc3c2ba);
  caja(5.95, 6.01, 1.62, 1.76, -0.09, -0.07, 'liso', 0x55595a);
  caja(5.46, 5.66, 2.25, 2.37, -0.03, 0.02, 'liso', 0xd9d8d2);

  // ---------- CLAY BARREL TILES ----------
  const tejas = (xa, xb, n, filas, z0, y0, z1, y1, s) => {
    cuad([xa,y0,z0],[xb,y0,z0],[xb,y1,z1],[xa,y1,z1],'liso',0x6d5145);
    const w = (xb - xa) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
      const a = xa + i * w + w * 0.04, b = xa + (i + 1) * w - w * 0.04;
      const p = a + w * 0.24, q = b - w * 0.24, h = 0.115, k = 0.065;
      const c = TEJAS[(i * 5 + j * 3 + (i * i + j) % 4 + s) % 7];
      cuad([a,ya,za],[p,ya+h,za],[p,yb+k,zb],[a,yb,zb],'liso',c);
      cuad([p,ya+h,za],[q,ya+h,za],[q,yb+k,zb],[p,yb+k,zb],'liso',c);
      cuad([q,ya+h,za],[b,ya,za],[b,yb,zb],[q,yb+k,zb],'liso',c);
      cuad([a,ya,za],[b,ya,za],[q,ya+h,za],[p,ya+h,za],'liso',0x8a5a48);
    }
  };
  // large canopy over gate and door
  caja(0.02, 5.4, 2.74, 2.86, -0.42, 0.78, 'concreto', 0x8d8b86);
  tejas(0.02, 5.45, 20, 3, -0.52, 2.82, 0.3, 3.32, 0);
  tejas(0.02, 5.45, 20, 2, 0.95, 2.88, 0.3, 3.32, 2);
  cuad([0.03,2.8,-0.5],[0.03,2.8,0.93],[0.03,3.32,0.34],[0.03,3.32,0.26],'concreto',0x9a938a);
  cuad([5.62,2.8,-0.5],[5.62,2.8,0.93],[5.42,3.36,0.34],[5.42,3.36,0.26],'liso',0xa8674e);
  cuad([5.45,2.82,-0.52],[5.62,2.8,-0.5],[5.42,3.36,0.26],[5.42,3.32,0.3],'liso',0xb9775a);
  for (let i = 0; i < 14; i++)
    caja(0.03 + i*0.387, 0.4 + i*0.387, 3.3, 3.44, 0.2, 0.4, 'liso', TEJAS[(i * 3) % 7]);
  // lower coping over the garden wall
  caja(5.4, 8.97, 2.65, 2.75, -0.15, 0.4, 'concreto', 0x7d7f80);
  tejas(5.55, 8.97, 13, 2, -0.27, 2.7, 0.14, 2.92, 1);
  tejas(5.55, 8.97, 13, 1, 0.52, 2.7, 0.14, 2.92, 4);
  caja(5.5, 8.97, 2.9, 3.01, 0.06, 0.22, 'liso', 0xa06a54);

  // ---------- REAR VOLUMES ----------
  caja(0.03, 3.05, 0, 2.95, 13, 23.6, 'concreto', PARTY);
  caja(3.05, 8.9, 0, 2.95, 13, 18.2, 'concreto', 0xb8b3a9);
  techo(0.03, 3.05, 13, 23.6, 2.97, 'concreto', 0x8c8a84);
  techo(3.05, 8.9, 13, 18.2, 2.97, 'concreto', 0x8c8a84);
  // parapets
  caja(0.03, 0.18, 2.95, 3.25, 13, 23.6, 'concreto', PARTY);
  caja(0.18, 3.05, 2.95, 3.25, 23.45, 23.6, 'concreto', PARTY);
  caja(2.9, 3.05, 2.95, 3.25, 18.2, 23.45, 'concreto', PARTY);
  caja(2.9, 8.9, 2.95, 3.25, 18.05, 18.2, 'concreto', PARTY);
  caja(8.75, 8.9, 2.95, 3.25, 13, 18.05, 'concreto', PARTY);
  // rear windows and doors
  ventana('fondo', 0.9, 2.5, 4.0, 5.2, 13, {vidrio:0x59656c, marco:0x3a3836, nx:3, ny:1});
  ventana('fondo', 3.8, 5.2, 4.0, 5.2, 13, {vidrio:0x59656c, marco:0x3a3836, nx:2, ny:1});
  ventana('fondo', 6.4, 8.0, 4.0, 5.2, 13, {vidrio:0x59656c, marco:0x3a3836, nx:3, ny:1});
  ventana('fondo', 0.8, 2.3, 1.0, 2.2, 23.6, {vidrio:0x59656c, marco:0x3a3836, nx:2, ny:1});
  ventana('fondo', 5.6, 8.0, 0.9, 2.3, 18.2, {vidrio:0x59656c, marco:0x3a3836, nx:4, ny:1});
  caja(3.8, 4.7, 0, 2.2, 18.18, 18.25, 'metal', 0x4a4442);

  // ---------- ROOFTOP DETAILS ----------
  // TV antenna
  caja(0.88, 0.92, 7.0, 8.88, 8.98, 9.02, 'metal', 0x6d6f70);
  caja(0.55, 1.3, 8.6, 8.63, 8.985, 9.015, 'metal', 0x77797a);
  for (let i = 0; i < 6; i++) {
    const x = 0.58 + i * 0.135, l = 0.18 + i * 0.035;
    caja(x, x + 0.015, 8.6, 8.625, 9 - l, 9 + l, 'metal', 0x77797a);
  }
  // satellite dish beside the brick step
  caja(5.33, 5.38, 5.15, 5.95, 5.98, 6.03, 'metal', 0x5f5f60);
  const D = [];
  for (let i = 0; i < 8; i++) {
    const t = Math.PI * (i + 0.5) / 4;
    D.push([5.4 + 0.31 * Math.cos(t), 5.92 + 0.28 * Math.sin(t), 5.97 + 0.12 * Math.sin(t)]);
  }
  cuad(D[0], D[1], D[2], D[3], 'metal', 0x77706d);
  cuad(D[0], D[3], D[4], D[7], 'metal', 0x77706d);
  cuad(D[4], D[5], D[6], D[7], 'metal', 0x77706d);
  caja(5.37, 5.4, 5.7, 5.73, 5.6, 5.99, 'metal', 0x5f5f60);
  // service pipe rising in front of the right-hand slope
  caja(6.35, 6.43, 3.2, 5.0, 2.66, 2.74, 'metal', 0x85898a);
  caja(6.15, 6.5, 4.92, 4.97, 2.67, 2.73, 'metal', 0x6c6f70);
}
