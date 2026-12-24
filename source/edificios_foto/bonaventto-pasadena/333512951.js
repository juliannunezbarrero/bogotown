export const medidas = { ancho: 6.6, fondo: 8.1, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.6, D = 8.1, HG = 3.7, HR = 4.1, HT = 4.6;
  const VID = 0x46555a, JUNTA = 0xb9c0bd, ACERO = 0x3b4148, BLANCO = 0xe9e8e4, NEGRO = 0x17171a;

  // ---------- Main volumes ----------
  caja(0, W, 0, 0.12, 0, D, 'concreto', 0x8f8e89);              // plinth
  caja(0.06, W - 0.06, 0.12, HG, 0.08, D - 0.2, 'liso', 0x3c4142); // core behind the glass
  caja(0, W, HG, HR, 0, D, 'liso', 0x4a4e53);                   // roof slab / edge beam
  caja(0, 0.1, 0.12, HG, 0.3, D, 'liso', 0xd9d7d0);             // left party wall
  caja(0, W, 0.12, HG, D - 0.2, D, 'liso', 0xd9d7d0);           // back wall

  // ---------- Main facade: frameless glass with thin joints ----------
  const ejes = [0, 0.3, 2.4, 4.5, 6.36];
  for (let i = 0; i < ejes.length - 1; i++) {
    ventana('frente', ejes[i], ejes[i + 1], 0.12, HG, 0.06,
      {vidrio: VID, marco: JUNTA, grosor: 0.03, saliente: 0.03});
  }
  caja(0, W, 0.1, 0.17, 0, 0.09, 'metal', 0x9a9e9e);            // bottom rail
  caja(0, W, HG - 0.07, HG, 0, 0.09, 'metal', 0x6d7276);        // top rail
  [0.3, 2.4, 4.5].forEach(x => {
    caja(x - 0.025, x + 0.025, 0.12, HG, 0, 0.09, 'metal', JUNTA);
    caja(x - 0.1, x + 0.1, 0.17, 0.25, 0, 0.09, 'metal', 0xc3c6c4); // glass clamps
  });

  // Dark steel corner posts
  caja(W - 0.24, W, 0, HG, 0, 0.2, 'metal', ACERO);
  caja(W - 0.16, W, 0, HG, D - 0.2, D, 'metal', ACERO);
  caja(0, 0.1, 0, HG, 0, 0.3, 'metal', ACERO);

  // ---------- Right side: glass bays ----------
  const n = 5, z0 = 0.2, z1 = D - 0.2, dz = (z1 - z0) / n;
  for (let i = 0; i < n; i++) {
    const a = z0 + i * dz;
    ventana('der', a, a + dz, 0.12, HG, W - 0.06,
      {vidrio: VID, marco: JUNTA, grosor: 0.04, saliente: 0.04});
    if (i > 0) caja(W - 0.08, W, 0.12, HG, a - 0.03, a + 0.03, 'metal', 0x8e9596);
  }
  caja(W - 0.08, W, 0.1, 0.18, z0, z1, 'metal', 0x9a9e9e);

  // ---------- Back: service door and high window ----------
  caja(0.9, 1.9, 0.12, 2.3, D - 0.03, D, 'metal', 0x6b7074);
  pano('fondo', 0.95, 1.85, 0.15, 2.25, D, 'metal', 0x565b60);
  pano('fondo', 3.2, 5.4, 2.3, 3.1, D, 'vidrio', VID);

  // ---------- Roof ----------
  techo(0.12, W - 0.12, 0.05, D - 0.12, HR + 0.01, 'concreto', 0x8b8c8a);
  caja(0, 0.12, HR, HR + 0.12, 0, D, 'liso', 0x5a5e62);
  caja(W - 0.12, W, HR, HR + 0.12, 0, D, 'liso', 0x4a4e53);
  caja(0, W, HR, HR + 0.12, D - 0.12, D, 'liso', 0x5a5e62);

  // ---------- Painted fascia ----------
  const F = -0.25, XF = 6.0;
  caja(0, W, HG, HR, F, 0, 'liso', BLANCO);
  caja(0, XF, HR, HT, F, 0.05, 'liso', BLANCO);
  caja(0, XF, 4.06, 4.12, F - 0.03, F, 'liso', 0xd2d2d0);       // ledge between both bands
  pano('der', F, 0, HG, HR, W, 'liso', 0x2c2e32);
  caja(XF, W, HR, HR + 0.08, F, 0, 'liso', 0x2c2e32);

  const w = 0xeeede8, a = 0x3f6fc4, o = 0xf0943a, l = 0x9cc63c, y = 0xf0cf4a,
        p = 0x7a4fae, g = 0x4f9a4a, r = 0xd9483b, k = 0xd66bb0, c = 0x86b4e4;
  const arriba = [
    [l,y],[g,w],[p,k],[w,p],[a,o],[o,c],[w,l],[l,g],[y,l],[p,y],
    [o,p],[a,g],[p,k],[a,p],[w,c],[o,y],[y,o],[c,p],[o,r],[g,l]
  ];
  const abajo = [k,w,y,w,k,p,w,y,a,o,r,w,w,w,a,c,w,p,k,w];
  const dx = XF / 20, zc = F - 0.012;
  for (let i = 0; i < 20; i++) {
    const x = i * dx;
    pano('frente', x, x + dx, 4.36, HT, zc, 'liso', arriba[i][0]);
    pano('frente', x, x + dx, 4.12, 4.36, zc, 'liso', arriba[i][1]);
    if (abajo[i] !== w) {
      const s = (i % 3) * 0.05;
      pano('frente', x, x + dx, HG + 0.02 + s, HG + 0.24 + s, zc, 'liso', abajo[i]);
    }
  }

  // Black brush-stroke figures
  const zt = F - 0.024;
  const trazo = (x0, y0, x1, y1, g2, z, col) => {
    const ex = x1 - x0, ey = y1 - y0, L = Math.sqrt(ex * ex + ey * ey);
    const nx = -ey / L * g2 / 2, ny = ex / L * g2 / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z],
         [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  // strokes in a 0..1 cell
  const figuras = [
    [[.5,.7,.5,.35],[.5,.6,.15,.8],[.5,.6,.85,.8],[.5,.35,.2,.08],[.5,.35,.8,.08],[.42,.86,.58,.86]],
    [[.2,.1,.2,.85],[.2,.5,.7,.5],[.7,.5,.7,.1],[.7,.7,.85,.9]],
    [[.5,.7,.45,.35],[.5,.6,.15,.45],[.5,.6,.85,.7],[.45,.35,.15,.25],[.45,.35,.75,.1],[.45,.86,.65,.86]],
    [[.15,.8,.5,.5],[.85,.8,.5,.5],[.5,.5,.5,.1],[.3,.3,.7,.3]],
    [[.2,.2,.5,.8],[.5,.8,.8,.2],[.35,.45,.65,.45],[.5,.8,.5,.92]],
    [[.2,.85,.75,.85],[.75,.85,.3,.5],[.3,.5,.75,.4],[.75,.4,.25,.1]]
  ];
  const dibuja = (f, x, yy, an, al, gr) => figuras[f].forEach(t =>
    trazo(x + t[0] * an, yy + t[1] * al, x + t[2] * an, yy + t[3] * al, gr, zt, NEGRO));
  const sec = [0,3,2,0,5,1,2,0,4,2,5,0,2,0,3];
  for (let i = 0; i < 15; i++) dibuja(sec[i], 0.03 + i * 0.4, 4.13, 0.34, 0.45, 0.045);
  for (let i = 0; i < 20; i++) dibuja((i * 5 + (i % 4)) % 6, 0.02 + i * 0.3, HG + 0.03, 0.25, 0.31, 0.035);

  // Black sign at the right end
  aviso('frente', XF, W, HG, HR, F - 0.015, 'CONTRONIES', {fondo: 0x1b1b1e, tinta: 0xffffff});

  // ---------- White lettering on the glass: "Con" ----------
  const zl = -0.008, T = 0xe6ebea;
  const cx = 4.93, cy = 2.42, R = 0.32, ri = 0.25;
  for (let i = 0; i < 14; i++) {
    const t0 = (48 + i * 264 / 14) * Math.PI / 180, t1 = (48 + (i + 1) * 264 / 14) * Math.PI / 180;
    cuad([cx + R * Math.cos(t0), cy + R * Math.sin(t0), zl], [cx + R * Math.cos(t1), cy + R * Math.sin(t1), zl],
         [cx + ri * Math.cos(t1), cy + ri * Math.sin(t1), zl], [cx + ri * Math.cos(t0), cy + ri * Math.sin(t0), zl], 'liso', T);
  }
  const ox = 5.5, oy = 2.33, ro = 0.23;
  for (let i = 0; i < 8; i++) {
    const t0 = i * Math.PI / 8, t1 = (i + 1) * Math.PI / 8;
    cuad([ox + ro * Math.cos(t0), oy + ro * Math.sin(t0), zl], [ox + ro * Math.cos(t1), oy + ro * Math.sin(t1), zl],
         [ox + ro * Math.cos(t1), oy - ro * Math.sin(t1), zl], [ox + ro * Math.cos(t0), oy - ro * Math.sin(t0), zl], 'liso', T);
  }
  pano('frente', 5.84, 5.91, 2.1, 2.56, zl, 'liso', T);
  pano('frente', 6.17, 6.24, 2.1, 2.46, zl, 'liso', T);
  trazo(5.91, 2.45, 6.02, 2.53, 0.07, zl, T);
  trazo(6.02, 2.53, 6.12, 2.53, 0.07, zl, T);
  trazo(6.12, 2.53, 6.21, 2.44, 0.07, zl, T);
  for (let i = 0; i < 3; i++)
    pano('frente', 4.62, 4.9, 2.86 + i * 0.12, 2.9 + i * 0.12, zl, 'liso', T);
}
