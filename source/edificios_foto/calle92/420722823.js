export const medidas = { ancho: 19.5, fondo: 26.9, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 'concreto', C = 0xb7b3a4, C2 = 0xaaa697, BL = 0xe6e5de, OSC = 0x4a443e;
  const V = 0x5d6a70, CORT = 0x77776f, MOR = 0x2c2840;
  const ZB = 26.6;

  // ---------- helpers ----------
  // triangular wedge that closes the splayed side walls
  function cuna(xa, za, xb, zb, y0, y1, col){
    const xm = (xa + xb) / 2, zm = (za + zb) / 2;
    cuad([xa,y0,za],[xb,y0,zb],[xb,y1,zb],[xa,y1,za], M, col);
    for (const y of [y0, y1])
      cuad([xm,y,zm],[xb,y,zb],[xa,y,zb],[xa,y,za], M, col);
  }
  // window on a splayed wall, t0..t1 = fraction along the wall
  function vObl(xa, za, xb, zb, s, t0, t1, y0, y1, n){
    const dx = xb - xa, dz = zb - za, l = Math.hypot(dx, dz);
    const nx = s * dz / l, nz = -s * dx / l;
    const q = (a, b, ya, yb, o, mat, col) => {
      const p = (t, y) => [xa + dx*t + nx*o, y, za + dz*t + nz*o];
      cuad(p(a,ya), p(b,ya), p(b,yb), p(a,yb), mat, col);
    };
    const g = 0.08 / l;
    q(t0, t1, y0, y1, 0.02, 'liso', BL);
    const w = (t1 - t0 - g) / n;
    for (let i = 0; i < n; i++)
      q(t0 + g + i*w, t0 + (i+1)*w, y0 + 0.08, y1 - 0.08, 0.045, 'vidrio', V);
    q(t0, t1, y0 - 0.09, y0, 0.05, 'liso', OSC);
  }
  // window with uneven panes
  function vent(cara, a0, a1, y0, y1, p, fr, vidrio){
    let a = a0;
    for (const f of fr){
      const b = a + (a1 - a0) * f;
      ventana(cara, a, b, y0, y1, p, {vidrio, marco: BL, grosor: 0.06});
      a = b;
    }
  }

  // ---------- ground floor ----------
  caja(0.1, 12.4, 0, 5.1, 0.6, ZB, M, C);
  caja(12.4, 16.2, 0, 5.1, 2.75, ZB, M, C);
  caja(15.1, 16.2, 0, 5.1, 1.3, 2.75, M, C);
  vent('frente', 0.35, 2.4, 3.6, 4.98, 0.6, [0.2, 0.6, 0.2], CORT);
  vent('frente', 2.9, 4.8, 3.6, 4.98, 0.6, [0.18, 0.82], CORT);
  vent('frente', 5.05, 7.8, 3.6, 4.98, 0.6, [0.13, 0.7, 0.17], CORT);
  vent('frente', 8.2, 12.2, 3.6, 4.98, 0.6, [0.1, 0.8, 0.1], CORT);
  caja(0.2, 12.3, 3.5, 3.6, 0.52, 0.62, M, C2);

  // ---------- entrance: stair, landing, gate ----------
  caja(12.4, 15.1, 0, 2.4, 1.9, 2.75, M, C2);
  const n = 12, hu = 3.4 / n, al = 2.4 / n;
  for (let i = 0; i < n; i++){
    const z = -1.5 + i * hu;
    caja(12.6, 15.1, 0, (i + 1) * al - 0.06, z + 0.03, 1.9, 'liso', 0x2b2b2b);
    caja(12.6, 15.1, (i + 1) * al - 0.06, (i + 1) * al, z, z + hu + 0.03, 'liso', 0xd9d7cd);
  }
  // sloping left stair wall and handrail
  for (const x of [12.38, 12.6])
    cuad([x,0,-1.5],[x,0,1.9],[x,2.95,1.9],[x,0.5,-1.5], M, C);
  inclinado(12.38, 12.6, 0.5, -1.5, 2.95, 1.9, M, C);
  pano('frente', 12.38, 12.6, 0, 0.5, -1.5, M, C);
  pano('fondo', 12.38, 12.6, 0, 2.95, 1.9, M, C);
  for (let i = 0; i < 4; i++){
    const z = -1.35 + i * 1.03, y = 0.5 + (z + 1.5) * 2.45 / 3.4;
    caja(12.47, 12.51, y - 0.1, y + 0.32, z, z + 0.04, 'metal', 0x2a2a2a);
  }
  cuad([12.49,0.84,-1.4],[12.49,3.2,1.88],[12.49,3.27,1.88],[12.49,0.91,-1.4], 'metal', 0x2a2a2a);
  inclinado(12.46, 12.53, 0.91, -1.4, 3.27, 1.88, 'metal', 0x2a2a2a);
  // stepped planters right of the stair
  caja(15.1, 16.2, 0, 1.4, -1.5, -0.4, M, C);
  caja(15.1, 16.2, 0, 2.5, -0.4, 1.3, M, C);
  for (let i = 0; i < 4; i++){
    caja(15.2 + i*0.23, 15.38 + i*0.23, 1.38, 1.58 + (i%2)*0.08, -1.35, -0.55, 'liso', i%2 ? 0x8f3a35 : 0x4c6335);
    caja(15.2 + i*0.23, 15.4 + i*0.23, 2.48, 2.72 + (i%3)*0.09, -0.2, 1.1, 'liso', 0x4c6335);
  }
  // cream barred gate
  ventana('frente', 13.0, 15.05, 2.4, 4.95, 2.75, {vidrio: 0x3a3428, marco: 0xd6c596, grosor: 0.08, nx: 2, ny: 1});
  for (let i = 1; i < 12; i++){
    const x = 13.02 + i * 0.167;
    caja(x - 0.02, x + 0.02, 2.45, 4.9, 2.68, 2.76, 'metal', 0xd6c596);
  }
  for (const y of [3.0, 3.6, 4.3]) caja(13.0, 15.05, y, y + 0.04, 2.67, 2.76, 'metal', 0xd6c596);
  // number and slatted vent
  aviso('frente', 15.2, 15.95, 3.85, 4.15, 1.27, '# 9-03', {fondo: 0x26262a, tinta: 0xf2f2ee});
  pano('frente', 15.3, 16.05, 4.4, 4.9, 1.28, 'liso', 0x2c2b28);
  for (let i = 0; i < 5; i++) caja(15.3 + i*0.165, 15.38 + i*0.165, 4.4, 4.9, 1.22, 1.31, 'liso', BL);

  // ---------- garage wing (set back, right) ----------
  caja(16.2, 19.4, 0, 6.5, 2.8, ZB, M, C);
  caja(16.42, 19.4, 6.5, 6.58, 2.76, 3.0, 'liso', OSC);
  vent('frente', 17.35, 19.15, 3.6, 5.0, 2.8, [0.2, 0.6, 0.2], CORT);
  caja(17.3, 19.2, 3.5, 3.6, 2.72, 2.82, M, C2);
  pano('frente', 16.5, 19.1, 0, 2.3, 2.785, 'liso', 0x2a2c2b);
  for (const [a, b] of [[16.5, 17.78], [17.82, 19.1]]){
    caja(a, b, 0, 0.3, 2.72, 2.81, 'metal', BL);
    caja(a, b, 2.18, 2.3, 2.72, 2.81, 'metal', BL);
    for (let i = 0; i <= 8; i++){
      const x = a + i * (b - a - 0.07) / 8;
      caja(x, x + 0.07, 0.3, 2.18, 2.72, 2.81, 'metal', BL);
    }
  }
  caja(17.7, 17.88, 2.75, 2.95, 2.68, 2.82, 'metal', 0x333333);

  // ---------- upper body, floors 2 to 4 ----------
  const Y0 = 5.1, Y1 = 14.9;
  caja(2.8, 16.2, Y0, Y1, 2, ZB, M, C);
  caja(2.8, 8.8, Y0, Y1, 0, 2, M, C);
  caja(0.1, 2.8, Y0, Y1, 6.5, ZB, M, C);
  caja(16.2, 18.4, Y0, Y1, 7, ZB, M, C);
  cuna(2.8, 0, 0.1, 6.5, Y0, Y1, C);
  cuna(16.2, 2.75, 18.4, 7, Y0, Y1, C);
  // balcony bands
  for (const [a, b] of [[5.1, 6.6], [8.1, 9.65], [11.0, 12.4], [13.75, 14.9]]){
    caja(8.8, 16.2, a, b, 0, 2, M, C);
    for (const x of [9.7, 12.6, 15.5]){
      const y = a + (b - a) * 0.55;
      caja(x - 0.04, x + 0.04, y, y + 0.08, -0.16, 0.02, 'metal', 0x4a4a46);
      caja(x - 0.11, x + 0.11, y - 0.12, y + 0.04, -0.3, -0.12, 'metal', 0x5a5850);
    }
  }
  const pisos = [
    {y0: 6.6, y1: 8.1, d: 0.7, v: MOR},
    {y0: 9.65, y1: 11.0, d: 0.9, v: V},
    {y0: 12.4, y1: 13.75, d: 1.6, v: 0x46504e}
  ];
  pisos.forEach((f, k) => {
    // recessed glazing turning the right corner
    caja(8.8, 15.9, f.y0, f.y1, f.d, 2, M, C2);
    cuad([8.8,f.y0,0],[9.35,f.y0,f.d],[9.35,f.y1,f.d],[8.8,f.y1,0], 'liso', BL);
    vent('frente', 9.4, 15.9, f.y0 + 0.05, f.y1, f.d, [0.06, 0.36, 0.06, 0.06, 0.36, 0.1], f.v);
    ventana('der', f.d, 2, f.y0 + 0.05, f.y1, 15.9, {vidrio: f.v, marco: BL});
    // dark coping
    caja(8.75, 16.24, f.y0, f.y0 + 0.07, -0.04, 0.14, 'liso', OSC);
    caja(16.08, 16.24, f.y0, f.y0 + 0.07, 0.14, 2, 'liso', OSC);
    // corner windows, left
    vent('frente', 2.84, 5.8, f.y0 + 0.02, f.y1, 0, [0.15, 0.13, 0.57, 0.15], V);
    caja(2.8, 5.88, f.y0 - 0.09, f.y0 + 0.01, -0.07, 0.02, 'liso', OSC);
    // splayed side walls
    vObl(2.8, 0, 0.1, 6.5, -1, 0.01, 0.2, f.y0 + 0.02, f.y1, 2);
    vObl(2.8, 0, 0.1, 6.5, -1, 0.43, 0.52, f.y0 + 0.4, f.y1 - 0.1, 1);
    vObl(2.8, 0, 0.1, 6.5, -1, 0.7, 0.92, f.y0 + 0.02, f.y1, 2);
    vObl(16.2, 2.75, 18.4, 7, 1, 0.45, 0.85, f.y0 + 0.1, f.y1, 2);
    // straight side walls
    for (let i = 0; i < 4; i++){
      const z = 8 + i * 4.6;
      ventana('izq', z, z + 2, f.y0 + 0.02, f.y1, 0.1, {vidrio: V, marco: BL, nx: 3});
      ventana('der', z + 0.3, z + 2.3, f.y0 + 0.1, f.y1, 18.4, {vidrio: V, marco: BL, nx: 3});
    }
    // back
    for (let i = 0; i < 5; i++){
      const x = 1.1 + i * 3.5;
      ventana('fondo', x, x + 2.3, f.y0, f.y1, ZB, {vidrio: V, marco: BL, nx: 3});
    }
    // planters
    const np = [7, 20, 30][k];
    for (let i = 0; i < np; i++){
      const w = 6.6 / np, x = 9.4 + i * w;
      const h = k === 2 ? 0.55 + ((i * 7) % 5) * 0.07 : 0.14 + ((i * 7) % 4) * 0.06;
      const verdes = [0x3f5a2a, 0x4d6a33, 0x35502a];
      caja(x, x + w * (k === 2 ? 1 : 0.55), f.y0 - 0.02, f.y0 + h,
        0.16 + (i % 3) * 0.05, (k === 2 ? 0.75 : 0.38) + (i % 2) * 0.08, 'liso', verdes[i % 3]);
    }
  });
  for (let i = 0; i < 5; i++){
    const x = 1.1 + i * 3.5;
    ventana('fondo', x, x + 2.3, 3.3, 4.8, ZB, {vidrio: V, marco: BL, nx: 3});
  }
  // parapet coping
  caja(2.76, 16.24, 14.9, 14.98, -0.04, 0.16, 'liso', OSC);
  caja(16.08, 16.24, 14.9, 14.98, 0.16, 2.75, 'liso', OSC);

  // ---------- set-back penthouse ----------
  caja(3.6, 15.9, 14.9, 16.3, 1.4, 26.1, M, 0xc9c5b8);
  caja(0.7, 3.6, 14.9, 16.3, 7.4, 26.1, M, C);
  caja(15.9, 17.9, 14.9, 16.3, 7.4, 26.1, M, C);
  cuna(3.6, 1.4, 0.7, 7.4, 14.9, 16.3, C);
  cuna(15.9, 3.2, 17.9, 7.4, 14.9, 16.3, C);
  for (const [a, b, m] of [[3.9, 8.2, 7], [9.0, 12.4, 6], [12.8, 15.7, 5]]){
    ventana('frente', a, b, 14.98, 15.75, 1.4, {vidrio: CORT, marco: BL, nx: m});
    ventana('frente', a, b, 15.75, 16.25, 1.4, {vidrio: V, marco: BL, nx: m});
  }
  vObl(3.6, 1.4, 0.7, 7.4, -1, 0.1, 0.4, 15.05, 16.2, 3);
  vObl(3.6, 1.4, 0.7, 7.4, -1, 0.6, 0.85, 15.05, 16.2, 2);
  for (let i = 0; i < 4; i++){
    const z = 8.6 + i * 4.4;
    ventana('izq', z, z + 2, 15.05, 16.2, 0.7, {vidrio: V, marco: BL, nx: 3});
    ventana('der', z, z + 2, 15.05, 16.2, 17.9, {vidrio: V, marco: BL, nx: 3});
  }
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.8 + i*4, 4.6 + i*4, 15.05, 16.2, 26.1, {vidrio: V, marco: BL, nx: 3});

  // ---------- deep roof fascia ----------
  caja(3.3, 16.1, 16.3, 17.2, 0.6, 26.4, M, C);
  caja(0.4, 3.3, 16.3, 17.2, 7, 26.4, M, C);
  caja(16.1, 18.2, 16.3, 17.2, 7.1, 26.4, M, C);
  cuna(3.3, 0.6, 0.4, 7, 16.3, 17.2, C);
  cuna(16.1, 2.85, 18.2, 7.1, 16.3, 17.2, C);
  caja(3.26, 16.14, 17.2, 17.28, 0.56, 0.8, 'liso', OSC);
  caja(15.94, 16.14, 17.2, 17.28, 0.8, 2.85, 'liso', OSC);
  techo(3.4, 16.0, 0.8, 26.3, 17.22, M, 0x8b887f);
  // rooftop elements
  caja(9.2, 12.0, 17.2, 18.2, 13, 16.5, M, C2);
  caja(9.1, 12.1, 18.2, 18.28, 12.9, 16.6, 'liso', OSC);
  caja(5.5, 6.3, 17.2, 17.9, 9, 9.8, M, C2);
  caja(9.0, 9.04, 17.2, 18.9, 4, 4.04, 'metal', 0x55585a);
  for (let i = 0; i < 3; i++)
    caja(8.7 + i*0.07, 9.34 - i*0.07, 18.2 + i*0.22, 18.23 + i*0.22, 4.0, 4.04, 'metal', 0x55585a);
}
