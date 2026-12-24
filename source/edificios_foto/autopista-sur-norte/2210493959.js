export const medidas = { ancho: 18, fondo: 6.3, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MAD = 0x4b4538, MADOSC = 0x352f28, POSTE = 0x74745f;
  const BAJO = 0x54332f, NERVIO = 0x35231f, CUB = 0x4a4540, BORDE = 0x37332e;
  const AMAR = 0xe0a021, GRIS = 0xb3b0a6, CHAPA = 0x4d4c49;

  // Round or square member between two points
  function tubo(p, q, r, n, mat, col){
    const d = [q[0]-p[0], q[1]-p[1], q[2]-p[2]];
    const L = Math.sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);
    const w = [d[0]/L, d[1]/L, d[2]/L];
    const a = Math.abs(w[1]) > 0.9 ? [1,0,0] : [0,1,0];
    let u = [w[1]*a[2]-w[2]*a[1], w[2]*a[0]-w[0]*a[2], w[0]*a[1]-w[1]*a[0]];
    const m = Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2]);
    u = [u[0]/m, u[1]/m, u[2]/m];
    const v = [w[1]*u[2]-w[2]*u[1], w[2]*u[0]-w[0]*u[2], w[0]*u[1]-w[1]*u[0]];
    const pt = (o, i) => {
      const t = (i+0.5)*2*Math.PI/n, c = Math.cos(t)*r, s = Math.sin(t)*r;
      return [o[0]+u[0]*c+v[0]*s, o[1]+u[1]*c+v[1]*s, o[2]+u[2]*c+v[2]*s];
    };
    for (let i = 0; i < n; i++) cuad(pt(p,i), pt(p,i+1), pt(q,i+1), pt(q,i), mat, col);
  }

  // ---------- Main roof: high at the street, curving down to the back ----------
  const Z = [0, 2.0, 4.2, 6.3], H = [6.1, 5.75, 5.1, 4.2], T = 0.14;
  const h = z => {
    for (let i = 0; i < 3; i++)
      if (z <= Z[i+1]) return H[i] + (H[i+1]-H[i])*(z-Z[i])/(Z[i+1]-Z[i]);
    return H[3];
  };
  for (let i = 0; i < 3; i++){
    const z0 = Z[i], z1 = Z[i+1], y0 = H[i], y1 = H[i+1];
    inclinado(0, 18, y0, z0, y1, z1, 'metal', CUB);
    cuad([0,y0-T,z0],[18,y0-T,z0],[18,y1-T,z1],[0,y1-T,z1], 'liso', BAJO);
    for (const x of [0, 18])
      cuad([x,y0-T,z0],[x,y0,z0],[x,y1,z1],[x,y1-T,z1], 'liso', BORDE);
    // ribs of the corrugated underside
    for (let k = 0; k <= 44; k++){
      const x = 0.1 + k*17.8/44;
      cuad([x-0.05,y0-T-0.05,z0+0.01],[x+0.05,y0-T-0.05,z0+0.01],[x+0.05,y1-T-0.05,z1-0.01],[x-0.05,y1-T-0.05,z1-0.01], 'liso', NERVIO);
      cuad([x-0.05,y0-T,z0+0.01],[x-0.05,y0-T-0.05,z0+0.01],[x-0.05,y1-T-0.05,z1-0.01],[x-0.05,y1-T,z1-0.01], 'liso', NERVIO);
      cuad([x+0.05,y0-T,z0+0.01],[x+0.05,y0-T-0.05,z0+0.01],[x+0.05,y1-T-0.05,z1-0.01],[x+0.05,y1-T,z1-0.01], 'liso', NERVIO);
    }
    // standing seams on top
    for (let k = 0; k <= 30; k++){
      const x = 0.15 + k*17.7/30;
      cuad([x,y0-0.01,z0],[x,y0+0.05,z0],[x,y1+0.05,z1],[x,y1-0.01,z1], 'metal', BORDE);
    }
  }
  caja(0, 18, 5.93, 6.11, 0, 0.07, 'liso', BORDE);
  caja(0, 18, 4.04, 4.21, 6.23, 6.3, 'liso', BORDE);
  // purlins
  for (const z of [0.9, 2.6, 3.8, 5.6])
    caja(0.15, 17.85, h(z)-T-0.2, h(z)-T, z-0.06, z+0.06, 'liso', MADOSC);

  // ---------- Longitudinal beams ----------
  const ZF = 1.6, ZB = 5.0;
  caja(0.9, 17.2, 4.65, 4.85, ZF-0.08, ZF+0.08, 'liso', MADOSC);
  caja(0.9, 17.2, 4.25, 4.45, ZB-0.08, ZB+0.08, 'liso', MADOSC);

  // ---------- Columns ----------
  function columna(x, z, r){
    caja(x-0.2, x+0.2, 0, 0.2, z-0.2, z+0.2, 'concreto', 0x8a867c);
    tubo([x,0.1,z],[x,h(z)-T,z], r, 8, 'liso', MAD);
  }
  function tornapuntas(x, z, y){
    for (const s of [-1, 1])
      tubo([x,y-0.75,z],[x+s*1.15,h(z)-T-0.03,z], 0.07, 4, 'liso', MADOSC);
    for (const s of [-1, 1]){
      const zz = z + s*1.05;
      tubo([x,y-0.6,z],[x,h(zz)-T-0.06,zz], 0.07, 4, 'liso', MADOSC);
    }
  }
  const frente = [1.5, 6.2, 10.5, 16.7], atras = [1.5, 6.2, 11.1, 16.7];
  for (const x of frente){ columna(x, ZF, 0.14); tornapuntas(x, ZF, 4.85); }
  for (const x of atras){ columna(x, ZB, 0.13); tornapuntas(x, ZB, 4.45); }
  // transverse ties and leaning end posts
  for (let i = 0; i < 4; i++)
    tubo([frente[i],4.55,ZF],[atras[i],4.35,ZB], 0.09, 4, 'liso', MADOSC);
  for (const x of [1.5, 16.7]){
    caja(x-0.18, x+0.18, 0, 0.2, 2.1, 2.5, 'concreto', 0x8a867c);
    tubo([x,0.12,2.3],[x,h(3.8)-T-0.1,3.8], 0.11, 8, 'liso', MAD);
  }

  // ---------- Two tall masts piercing the roof ----------
  const mastiles = [[6.2, 10.35], [10.5, 10.6]];
  for (const [x, top] of mastiles){
    tubo([x,h(ZF)-0.3,ZF],[x,top,ZF], 0.15, 10, 'liso', POSTE);
    techo(x-0.105, x+0.105, ZF-0.105, ZF+0.105, top, 'liso', 0x8b8a75);
    caja(x-0.21, x+0.21, h(ZF)-0.08, h(ZF)+0.12, ZF-0.21, ZF+0.21, 'metal', BORDE);
  }

  // ---------- Hanging lane signs ----------
  caja(3.4, 5.2, 4.4, 4.8, 1.44, 1.53, 'liso', 0x6e2520);
  aviso('frente', 3.43, 5.17, 4.43, 4.77, 1.425, 'NO PASE', {fondo: 0x8e2f29, tinta: 0xe9ded2});
  caja(12.9, 15.0, 4.4, 4.8, 1.44, 1.53, 'liso', 0x6b5128);
  aviso('frente', 12.93, 14.97, 4.43, 4.77, 1.425, 'ENTRADA', {fondo: 0xb58a3c, tinta: 0x2c241a});

  // ---------- Island ----------
  caja(4.0, 12.4, 0, 0.14, 1.0, 5.6, 'concreto', 0x9a8d80);
  caja(3.9, 12.5, 0, 0.1, 0.9, 5.7, 'concreto', 0x8b8880);

  // ---------- Ticket booth ----------
  const bx0 = 6.4, bx1 = 10.7, bz0 = 2.2, bz1 = 4.5;
  caja(bx0, bx1, 0.1, 2.7, bz0, bz1, 'liso', GRIS);
  // sill band (interrupted at the glazed doors)
  caja(bx0-0.04, 9.4, 0.8, 0.88, bz0-0.05, bz0+0.02, 'metal', 0x8d8c86);
  caja(bx0-0.04, bx0+0.02, 0.8, 0.88, bz0, bz1, 'metal', 0x8d8c86);
  caja(bx0-0.04, bx1+0.04, 0.8, 0.88, bz1-0.02, bz1+0.05, 'metal', 0x8d8c86);
  caja(bx0-0.02, bx1+0.02, 0.1, 0.26, bz0-0.02, bz1+0.02, 'concreto', 0x77736a);
  const vid = {vidrio: 0x7c8f94, marco: 0xd2d0c8, grosor: 0.06};
  // street side: wide ticket window plus full-height glazed door
  ventana('frente', 6.46, 9.35, 0.9, 2.66, bz0, {...vid, nx: 3});
  ventana('frente', 9.45, 10.64, 0.28, 2.66, bz0, {...vid, nx: 2});
  ventana('izq', 2.28, 4.42, 0.9, 2.66, bx0, {...vid, nx: 2});
  ventana('fondo', 6.46, 10.64, 0.9, 2.66, bz1, {...vid, nx: 4});
  ventana('der', 2.28, 3.3, 0.9, 2.66, bx1, vid);
  ventana('der', 3.42, 4.38, 0.28, 2.6, bx1, {vidrio: 0x46525a, marco: 0x2f3032, grosor: 0.09, ny: 2});
  // joints of the light panels below the windows
  for (const x of [7.42, 8.39, 9.38])
    pano('frente', x-0.012, x+0.012, 0.27, 0.79, bz0-0.012, 'liso', 0x85827a);
  // yellow fascia
  caja(6.25, 10.85, 2.7, 3.02, 1.85, 4.8, 'liso', AMAR);
  caja(6.23, 10.87, 3.0, 3.06, 1.83, 4.82, 'metal', 0x5a4a2a);
  aviso('frente', 9.75, 10.6, 2.75, 2.97, 1.835, 'CAJA', {fondo: AMAR, tinta: 0x2a2520});

  // ---------- Glazed poster case beside the booth ----------
  for (const x of [11.09, 12.23])
    caja(x, x+0.08, 0.1, 0.95, 4.61, 4.69, 'metal', 0x2f2c2e);
  caja(11.03, 12.37, 0.92, 2.3, 4.6, 4.7, 'liso', 0x3a2c3c);
  ventana('frente', 11.05, 12.35, 0.95, 2.25, 4.6, {vidrio: 0x584a60, marco: 0x2f2c2e, grosor: 0.06});

  // ---------- Wavy canopy above the booth ----------
  const wx = [4.3, 5.1, 5.9, 6.7, 7.5, 8.2, 8.8, 9.4, 10.0, 10.6, 11.3];
  const wy = [4.15, 4.12, 4.0, 3.78, 3.48, 3.28, 3.3, 3.55, 3.85, 3.88, 3.6];
  const wz0 = 1.2, wz1 = 5.15, wt = 0.09;
  for (let i = 0; i < wx.length-1; i++){
    const a = wx[i], b = wx[i+1], ya = wy[i], yb = wy[i+1];
    cuad([a,ya,wz0],[b,yb,wz0],[b,yb,wz1],[a,ya,wz1], 'metal', 0x6a6863);
    cuad([a,ya-wt,wz0],[b,yb-wt,wz0],[b,yb-wt,wz1],[a,ya-wt,wz1], 'metal', CHAPA);
    for (const z of [wz0, wz1])
      cuad([a,ya-wt,z],[b,yb-wt,z],[b,yb,z],[a,ya,z], 'metal', 0x3c3a37);
    // corrugation and curved carriers
    for (let k = 0; k < 3; k++){
      const t = (k+0.5)/3, x = a+(b-a)*t, y = ya+(yb-ya)*t;
      cuad([x,y-0.02,wz0],[x,y+0.04,wz0],[x,y+0.04,wz1],[x,y-0.02,wz1], 'metal', 0x4c4a46);
      cuad([x,y-wt-0.05,wz0],[x,y-wt+0.01,wz0],[x,y-wt+0.01,wz1],[x,y-wt-0.05,wz1], 'metal', 0x373532);
    }
    for (const z of [ZF, ZB])
      tubo([a,ya-wt-0.05,z],[b,yb-wt-0.05,z], 0.06, 4, 'metal', 0x33302c);
  }
  for (const i of [0, wx.length-1])
    cuad([wx[i],wy[i]-wt,wz0],[wx[i],wy[i],wz0],[wx[i],wy[i],wz1],[wx[i],wy[i]-wt,wz1], 'metal', 0x3c3a37);
  // hangers and props
  for (const z of [ZF, ZB]){
    const yb = z === ZF ? 4.7 : 4.3;
    for (const x of [4.35, 8.2])
      tubo([x, x < 5 ? 4.1 : 3.25, z],[x, yb, z], 0.035, 4, 'metal', 0x33302c);
  }
  for (const x of [7.3, 9.7])
    for (const z of [2.4, 4.3])
      caja(x-0.04, x+0.04, 3.0, x < 8 ? 3.5 : 3.66, z-0.04, z+0.04, 'metal', 0x33302c);

  // ---------- Timber guard panels ----------
  for (let k = 0; k < 4; k++){
    const y = 0.42 + k*0.18;
    caja(4.25, 6.15, y, y+0.155, 1.54, 1.64, 'liso', k % 2 ? 0x574536 : 0x4d3d30);
    caja(11.15, 12.25, y-0.15, y+0.005, 4.92, 5.02, 'liso', k % 2 ? 0x6a5340 : 0x5c4737);
  }
  caja(4.35, 4.45, 0.1, 1.12, 1.64, 1.72, 'liso', MADOSC);
  caja(12.1, 12.2, 0.1, 0.98, 5.02, 5.1, 'liso', MADOSC);
  // left lane timber fence between the end posts
  for (let k = 0; k < 14; k++){
    const z = 1.72 + k*0.235;
    caja(1.45, 1.53, 0.1, 1.15, z, z+0.17, 'liso', k % 2 ? 0x4f3f32 : 0x59483a);
  }
  caja(1.43, 1.55, 0.8, 0.9, ZF, ZB, 'liso', MADOSC);

  // ---------- Small floodlights on the front beam ----------
  for (const x of [5.75, 11.3]){
    caja(x-0.12, x+0.12, 4.5, 4.66, 1.4, 1.6, 'metal', 0xc9c8c2);
    pano('frente', x-0.09, x+0.09, 4.52, 4.64, 1.39, 'liso', 0xf1eee0);
  }
}
