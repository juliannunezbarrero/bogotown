export const medidas = { ancho: 8.9, fondo: 24.3, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf0f0ec, W2 = 0xdcdcd6, NEG = 0x1d1e21, ORN = 0x3a3b40, VID = 0x59666c, MAR = 0xb9bfc0;
  const TEJA = 0x8a4a36, TEJA2 = 0x6e3829, GRIS = 0xa9a9a3, AZ = 0x3d5f8c;
  // oblique frontage line
  const zf = x => 0.7 * (8.9 - x) / 8.8;
  const ob = (x0, x1, y0, y1, d0, d1, mat, col) => {
    const a = zf(x0), b = zf(x1);
    const p = (x, y, z) => [x, y, z];
    cuad(p(x0,y0,a+d0), p(x1,y0,b+d0), p(x1,y1,b+d0), p(x0,y1,a+d0), mat, col);
    cuad(p(x1,y0,b+d1), p(x0,y0,a+d1), p(x0,y1,a+d1), p(x1,y1,b+d1), mat, col);
    cuad(p(x0,y0,a+d1), p(x0,y0,a+d0), p(x0,y1,a+d0), p(x0,y1,a+d1), mat, col);
    cuad(p(x1,y0,b+d0), p(x1,y0,b+d1), p(x1,y1,b+d1), p(x1,y1,b+d0), mat, col);
    cuad(p(x0,y1,a+d0), p(x1,y1,b+d0), p(x1,y1,b+d1), p(x0,y1,a+d1), mat, col);
    cuad(p(x0,y0,a+d1), p(x1,y0,b+d1), p(x1,y0,b+d0), p(x0,y0,a+d0), mat, col);
  };
  const plano = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0,y0,zf(x0)+d], [x1,y0,zf(x1)+d], [x1,y1,zf(x1)+d], [x0,y1,zf(x0)+d], mat, col);
  // flat ring, z given by a function of x
  const anillo = (cx, cy, rx, ry, g, n, fz, mat, col) => {
    for (let k = 0; k < n; k++) {
      const a = 2*Math.PI*k/n, b = 2*Math.PI*(k+1)/n;
      const q = (t, f) => {
        const x = cx + Math.cos(t)*(rx - f);
        return [x, cy + Math.sin(t)*(ry - f), fz(x)];
      };
      cuad(q(a,0), q(b,0), q(b,g), q(a,g), mat, col);
    }
  };

  // ---------- MAIN HOUSE ----------
  caja(0.1, 4.3, 0, 6.2, 4.9, 15.2, 'liso', W);
  caja(4.3, 8.9, 0, 6.2, 5.6, 15.2, 'liso', W);
  // projecting right-hand volume with recessed balcony
  caja(4.2, 8.9, 2.9, 4.65, 4.4, 5.6, 'liso', W);
  caja(7.77, 8.9, 4.65, 6.2, 4.4, 5.6, 'liso', W);
  caja(4.2, 7.77, 5.87, 6.2, 4.4, 5.6, 'liso', W);
  // roof fascias
  caja(0.1, 4.15, 6.13, 6.42, 4.4, 5.1, 'concreto', 0xe2e2dc);
  caja(4.15, 8.9, 6.13, 6.68, 4.15, 5.0, 'concreto', 0xe8e8e2);
  caja(4.13, 8.9, 6.64, 6.72, 4.12, 5.03, 'concreto', 0xc4c4bc);
  caja(0.1, 4.13, 6.4, 6.46, 4.37, 5.13, 'concreto', 0xc4c4bc);
  // roof and parapets
  techo(0.1, 8.9, 4.9, 15.2, 6.22, 'concreto', GRIS);
  caja(0.1, 0.25, 6.2, 6.42, 5.1, 15.2, 'liso', W2);
  caja(8.75, 8.9, 6.2, 6.5, 5.0, 20.8, 'liso', W2);
  caja(0.1, 5.35, 6.2, 6.42, 15.05, 15.2, 'liso', W2);
  caja(3.2, 4.7, 6.2, 6.6, 9, 10.6, 'liso', W2);
  techo(3.3, 4.6, 9.1, 10.5, 6.62, 'vidrio', 0x7d8d94);

  // large window, 3 x 3 with low upper lights
  ventana('frente', 1.05, 4.2, 4.64, 5.87, 4.9, {vidrio: VID, marco: MAR, nx: 3, ny: 3});
  caja(1.0, 4.2, 4.57, 4.64, 4.82, 4.9, 'liso', W2);
  // balcony interior wall
  ventana('frente', 5.6, 7.7, 4.75, 5.68, 5.6, {vidrio: 0x30383c, marco: 0x4b4038, nx: 3, ny: 1});
  ventana('frente', 4.5, 5.35, 4.67, 5.75, 5.6, {vidrio: 0x7a8486, marco: 0xd5d5cf, nx: 2, ny: 1});
  // wrought-iron grille
  baranda('frente', 4.23, 7.77, 4.65, 4.45, {alto: 1.22, color: NEG, cada: 0.13});
  baranda('izq', 4.45, 4.9, 4.65, 4.24, {alto: 1.22, color: NEG, cada: 0.12});
  caja(4.23, 7.77, 4.72, 4.75, 4.43, 4.47, 'metal', NEG);
  caja(4.23, 7.77, 5.72, 5.75, 4.43, 4.47, 'metal', NEG);
  for (const cx of [4.45, 5.3, 6.15, 7.0]) {
    caja(cx - 0.015, cx + 0.015, 4.65, 5.87, 4.42, 4.46, 'metal', NEG);
    for (const [dx, y, r] of [[-0.13,5.55,0.13],[0.13,5.55,0.13],[-0.1,5.22,0.1],[0.1,5.22,0.1],[0,4.92,0.13]])
      anillo(cx + dx, y, r, r, 0.025, 8, () => 4.425, 'metal', NEG);
  }
  // downpipes
  caja(0.13, 0.21, 0, 6.2, 4.8, 4.9, 'liso', W2);
  caja(8.78, 8.86, 2.6, 6.2, 4.32, 4.4, 'liso', W2);

  // ground floor facing the front patio
  ventana('frente', 0.7, 2.7, 0.9, 2.3, 4.9, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(3.2, 4.1, 0, 2.15, 4.84, 4.9, 'liso', 0x5a3b28);
  ventana('frente', 5.2, 7.8, 0.9, 2.2, 5.6, {vidrio: VID, marco: MAR, nx: 3, ny: 1});

  // ---------- REAR WING, PATIO AND BACK VOLUME ----------
  caja(5.2, 8.9, 0, 6.2, 15.2, 20.8, 'liso', W2);
  techo(5.2, 8.9, 15.2, 20.8, 6.22, 'concreto', GRIS);
  caja(5.2, 5.35, 6.2, 6.42, 15.2, 20.8, 'liso', W2);
  caja(5.2, 8.9, 6.2, 6.42, 20.65, 20.8, 'liso', W2);
  caja(0.1, 8.9, 0, 3.1, 20.8, 24.2, 'liso', W2);
  techo(0.1, 8.9, 20.8, 24.2, 3.12, 'concreto', GRIS);
  caja(0.1, 8.9, 3.1, 3.3, 24.05, 24.2, 'liso', W2);
  caja(0.1, 0.25, 3.1, 3.3, 20.8, 24.05, 'liso', W2);
  caja(8.75, 8.9, 3.1, 3.3, 20.8, 24.05, 'liso', W2);
  for (const y of [0.9, 3.9]) {
    ventana('fondo', 0.8, 2.3, y, y + 1.3, 15.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 3.0, 4.5, y, y + 1.3, 15.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 16.0, 17.6, y, y + 1.3, 5.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 18.4, 20.0, y, y + 1.3, 5.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  ventana('fondo', 6.1, 8.0, 4.0, 5.3, 20.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 1.2, 2.8, 1.1, 2.3, 24.2, {vidrio: VID, marco: MAR, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 5.8, 7.4, 1.1, 2.3, 24.2, {vidrio: VID, marco: MAR, saliente: 0.04, nx: 2, ny: 1});
  ventana('frente', 1.0, 2.6, 0.9, 2.2, 20.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- FRONT YARD ENCLOSURE ----------
  caja(0.1, 0.25, 0, 2.6, 0.72, 4.9, 'liso', W);
  caja(8.75, 8.9, 0, 2.6, 0.05, 5.6, 'liso', W);
  caja(4.45, 8.9, 2.45, 2.6, 0.38, 5.6, 'concreto', 0xcfcfc8); // garage slab
  ob(0.1, 2.85, 0, 1.26, 0, 0.2, 'liso', W);
  ob(0.1, 0.3, 1.26, 2.45, 0, 0.2, 'liso', W);
  ob(2.78, 3.4, 0, 2.45, 0, 0.25, 'liso', W);
  ob(4.45, 4.6, 0, 2.45, -0.03, 0.25, 'liso', W);
  ob(7.55, 8.9, 0, 2.45, 0, 0.2, 'liso', W);
  ob(0.1, 8.9, 2.42, 2.66, -0.04, 0.4, 'liso', W);
  ob(3.4, 4.45, 0, 0.28, 0, 0.25, 'liso', W2);

  // planted grille on the left
  ob(0.3, 2.78, 1.26, 2.42, 0.1, 0.2, 'liso', 0x26371d);
  for (let i = 0; i < 15; i++) for (let j = 0; j < 7; j++) {
    const x = 0.34 + i*0.16 + (j%2)*0.05, y = 1.3 + j*0.155, z = zf(x) + 0.085;
    cuad([x,y+0.04,z], [x+0.07,y,z-0.02], [x+0.13,y+0.08,z], [x+0.05,y+0.13,z-0.02], 'liso',
      [0x3c5527, 0x304820, 0x4a642f][(i*2+j*5)%3]);
  }
  for (let i = 0; i <= 8; i++) plano(0.32 + i*0.3, 0.335 + i*0.3, 1.26, 2.42, 0.04, 'metal', NEG);
  plano(0.3, 2.78, 2.36, 2.42, 0.035, 'metal', NEG);
  plano(0.3, 2.78, 1.26, 1.3, 0.035, 'metal', NEG);

  // blue and white tiles
  plano(2.8, 3.37, 1.37, 1.94, -0.012, 'liso', 0xe6e9ea);
  rejilla(2.8, 3.37, 1.37, 1.94, 3, 3, (a0, a1, y0, y1) => {
    const cx = (a0+a1)/2, cy = (y0+y1)/2;
    anillo(cx, cy, 0.085, 0.085, 0.028, 6, x => zf(x) - 0.018, 'liso', AZ);
    plano(cx-0.02, cx+0.02, cy-0.02, cy+0.02, -0.018, 'liso', AZ);
  }, {margenX: 0, margenY: 0});
  ob(3.0, 3.2, 1.54, 1.78, -0.05, 0, 'metal', 0x2b2d30);
  plano(3.04, 3.16, 1.64, 1.74, -0.055, 'liso', 0x9aa0a2);
  plano(2.6, 4.45, 0.08, 0.26, -0.012, 'liso', 0xe6e9ea);
  for (let i = 0; i < 10; i++) {
    const x = 2.62 + i*0.183, c = x + 0.08;
    cuad([x,0.17,zf(x)-0.018], [c,0.1,zf(c)-0.018], [x+0.16,0.17,zf(x+0.16)-0.018], [c,0.24,zf(c)-0.018], 'liso', AZ);
    plano(c-0.025, c+0.025, 0.145, 0.195, -0.024, 'liso', 0xe6e9ea);
  }

  // black iron door and garage gate with scrollwork
  const hoja = (x0, x1, y0, y1, d, nx, ny) => {
    ob(x0, x1, y0, y1, d, d + 0.06, 'metal', NEG);
    const m = 0.07;
    ob(x0, x0+m, y0, y1, d-0.03, d, 'metal', 0x141518);
    ob(x1-m, x1, y0, y1, d-0.03, d, 'metal', 0x141518);
    ob(x0+m, x1-m, y1-m, y1, d-0.03, d, 'metal', 0x141518);
    ob(x0+m, x1-m, y0, y0+0.14, d-0.03, d, 'metal', 0x141518);
    const w = (x1-x0-2*m)/nx, h = (y1-y0-m-0.14)/ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
      anillo(x0+m+w*(i+0.5), y0+0.14+h*(j+0.5), w*0.48, h*0.48, 0.028, 6, x => zf(x)+d-0.012, 'metal', ORN);
  };
  hoja(3.4, 4.45, 0.28, 2.42, 0.12, 4, 8);
  hoja(4.6, 6.07, 0.06, 2.34, 0.05, 5, 8);
  hoja(6.08, 7.55, 0.06, 2.34, 0.05, 5, 8);
  ob(4.6, 7.55, 2.34, 2.42, 0.02, 0.12, 'metal', 0x141518);
  ob(4.6, 7.55, 0, 0.06, 0.04, 0.12, 'metal', 0x141518);
  ob(4.28, 4.34, 1.14, 1.2, 0.03, 0.1, 'metal', 0xb8975a);

  // signs
  ob(5.91, 6.21, 1.56, 1.97, -0.005, 0.03, 'liso', 0xd8dad8);
  aviso('frente', 5.92, 6.2, 1.7, 1.85, zf(5.92) - 0.035, 'PROHIBIDO PARQUEAR', {fondo: 0xe4e5e2, tinta: 0x1a1a1a});
  aviso('frente', 5.92, 6.2, 1.57, 1.68, zf(5.92) - 0.035, 'GARAJE EN USO', {fondo: 0x1a1a1a, tinta: 0xf0f0f0});
  aviso('frente', 5.99, 6.13, 1.86, 1.96, zf(5.99) - 0.035, 'P', {fondo: 0xe4e5e2, tinta: 0x1a1a1a});
  ob(3.82, 4.06, 2.48, 2.58, -0.06, -0.04, 'liso', 0x17382c);
  aviso('frente', 3.82, 4.06, 2.48, 2.58, zf(4.06) - 0.07, '104-75', {fondo: 0x17382c, tinta: 0xf2f2f2});

  // clay tile coping
  ob(0.1, 8.9, 2.64, 2.72, -0.12, 0.42, 'liso', TEJA2);
  const nt = 44, wt = 8.8/nt;
  for (let i = 0; i < nt; i++) {
    const a = 0.1 + i*wt, b = a + wt, c = (a+b)/2, col = i%3 ? TEJA : 0x9a5740;
    const f = x => zf(x) - 0.22, g = x => zf(x) + 0.12;
    cuad([a,2.62,f(a)], [c,2.71,f(c)], [c,2.82,g(c)], [a,2.72,g(a)], 'liso', col);
    cuad([c,2.71,f(c)], [b,2.62,f(b)], [b,2.72,g(b)], [c,2.82,g(c)], 'liso', col);
    cuad([a,2.62,f(a)], [b,2.62,f(b)], [b,2.65,zf(b)-0.1], [a,2.65,zf(a)-0.1], 'liso', TEJA2);
  }

  // hedge growing along the top of the front wall
  const V = [0x3f5a2a, 0x33491f, 0x55703a, 0x6b7f42, 0x2c401c];
  const nh = 22, wh = 8.8/nh;
  for (let i = 0; i < nh; i++) {
    const a = 0.1 + i*wh, h = 3.45 + 0.09*Math.sin(i*2.3) + 0.05*Math.sin(i*5.1);
    ob(a, a + wh, 2.7, h, -0.06 + 0.04*Math.sin(i*3.7), 0.65, 'liso', V[i%2 ? 1 : 4]);
  }
  for (let i = 0; i < 52; i++) for (let j = 0; j < 7; j++) {
    const s = Math.sin(i*12.9 + j*7.3), t = Math.sin(i*4.1 + j*17.7);
    const x = 0.17 + i*0.164 + 0.03*s, y = 2.78 + j*0.103 + 0.03*t, z = zf(x) - 0.11;
    cuad([x,y,z+0.03], [x+0.09,y-0.03,z-0.03], [x+0.15,y+0.07,z+0.03], [x+0.05,y+0.12,z-0.02],
      'liso', V[(i*3 + j*7 + (s > 0 ? 1 : 0)) % 5]);
  }
  for (const [x, y] of [[1.45, 3.1], [5.1, 3.3], [7.9, 3.05]])
    cuad([x,y,zf(x)-0.15], [x+0.07,y-0.05,zf(x)-0.15], [x+0.14,y+0.02,zf(x)-0.15], [x+0.07,y+0.09,zf(x)-0.15], 'liso', 0xe0a94a);
}
