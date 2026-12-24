export const medidas = { ancho: 11.3, fondo: 6.7, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VO = 0x4f7a4c, VC = 0x8fa88a, BL = 0xe4e6df, GR = 0xa9adb0, OSC = 0x2b2e2f, ROJO = 0xb5302c;
  const W = 11.3, D = 6.7, XT = 8.3, X0 = 0.2, XB = 0.8;

  // ---------- Main volumes ----------
  caja(XB, W, 0, 3.25, 0, D, 'liso', VO);
  caja(X0, W, 3.25, 5.9, 0, D, 'liso', VC);
  caja(XT, W, 5.9, 8.1, 0, D, 'liso', VC);
  cuad([X0,3.25,0],[XB,3.25,0],[XB,3.25,D],[X0,3.25,D], 'liso', 0xc9ccc4);
  techo(X0 + 0.18, XT, 0.18, D - 0.18, 5.92, 'concreto', 0x8d8b84);
  techo(XT, W, 0, D, 8.12, 'concreto', 0x8d8b84);
  // parapets
  caja(X0, XT, 5.9, 6.45, 0, 0.18, 'liso', VC);
  caja(X0, X0 + 0.18, 5.9, 6.45, 0.18, D, 'liso', VC);
  caja(X0 + 0.18, XT, 5.9, 6.45, D - 0.18, D, 'liso', VC);
  // coping of the tall section
  caja(XT, W, 8.1, 8.2, 0, 0.15, 'concreto', 0x9aa595);

  // ---------- Main facade ----------
  caja(X0, W, 3.25, 3.5, -0.05, 0, 'liso', BL);
  caja(X0, W, 5.5, 5.75, -0.05, 0, 'liso', BL);
  caja(XB, W, 0, 0.18, -0.03, 0, 'liso', 0x3e6340);
  for (const x of [2.6, 4.5, 6.4, 8.3, 10.1]) pano('frente', x, x + 0.04, 0.18, 3.25, -0.01, 'liso', 0x416843);
  for (const x of [4.7, 6.8, 9.0]) {
    ventana('frente', x, x + 0.5, 2.6, 3.0, 0, {vidrio: 0x26302c, marco: 0x3b5a3b, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  }
  // Inferred glazing: this wall is almost blind in the photos; these three windows
  // are added to meet the minimum street-facing glass, in the style of the left facade.
  ventana('frente', 1.0, 2.5, 0.3, 2.5, 0, {vidrio: 0x3a3c38, marco: 0x3b5a3b, nx: 2, ny: 2});
  ventana('frente', 0.5, 2.8, 3.75, 5.3, 0, {vidrio: 0x71828a, marco: 0xe6e8e4, nx: 4, ny: 2});
  ventana('frente', 9.55, 11.05, 3.75, 5.3, 0, {vidrio: 0x71828a, marco: 0xe6e8e4, nx: 3, ny: 2});
  // large advertising sign
  caja(3.0, 9.3, 3.45, 6.2, -0.14, 0, 'metal', 0xcfd2d0);
  pano('frente', 3.0, 9.3, 3.45, 6.2, -0.15, 'liso', 0xd9dfdf);
  aviso('frente', 3.0, 9.3, 5.5, 6.2, -0.16, 'REVISIÓN TÉCNICO MECÁNICA', {fondo: 0xc23a35, tinta: 0xf5e9a8});
  aviso('frente', 3.0, 9.3, 3.45, 3.95, -0.16, 'PARQUEADERO DEL SÓTANO DEL ÉXITO NORTE', {fondo: 0xc23a35, tinta: 0xffffff});
  aviso('frente', 6.7, 8.5, 4.35, 4.85, -0.16, 'Diagnosti', {fondo: 0xd9dfdf, tinta: 0x7c2d35});
  const zs = -0.165;
  cuad([8.5,4.9,zs],[8.65,4.9,zs],[8.95,4.35,zs],[8.8,4.35,zs], 'liso', 0xc23a35);
  cuad([8.95,4.9,zs],[9.1,4.9,zs],[8.75,4.2,zs],[8.6,4.2,zs], 'liso', 0xd8b13a);
  // vehicles printed on the sign
  const auto = (x, y, w, h, c) => {
    cuad([x,y+h*0.2,zs],[x+w,y+h*0.2,zs],[x+w*0.95,y+h*0.6,zs],[x+w*0.05,y+h*0.6,zs], 'liso', c);
    cuad([x+w*0.15,y+h*0.6,zs],[x+w*0.85,y+h*0.6,zs],[x+w*0.68,y+h,zs],[x+w*0.3,y+h,zs], 'liso', 0x47525a);
    for (const f of [0.15, 0.7]) pano('frente', x+w*f, x+w*(f+0.15), y, y+h*0.32, zs-0.006, 'liso', OSC);
  };
  auto(3.15, 4.35, 1.3, 0.85, 0xf3f4f2);
  auto(4.3, 4.15, 1.6, 0.75, 0xb9c0c4);
  auto(5.8, 4.1, 0.8, 0.6, 0x5a5f63);

  // ---------- Left facade: cafe and bakery ----------
  caja(X0 - 0.05, X0, 5.5, 5.75, 0, D, 'liso', BL);
  caja(X0 - 0.05, X0, 3.25, 3.4, 0, D, 'liso', BL);
  ventana('izq', 4.2, 6.2, 4.05, 5.3, X0, {vidrio: 0x71828a, marco: 0xe6e8e4, nx: 4, ny: 2});
  ventana('izq', 1.7, 3.7, 4.05, 5.3, X0, {vidrio: 0x71828a, marco: 0xe6e8e4, nx: 4, ny: 2});
  ventana('izq', 0.4, 1.2, 4.05, 5.3, X0, {vidrio: 0x71828a, marco: 0xe6e8e4, nx: 2, ny: 2});
  const cartel = (a, b, t, f, k) => {
    caja(0.06, X0, 3.0, 3.75, a, b, 'metal', 0x8c8f90);
    aviso('izq', a, b, 3.0, 3.75, 0.05, t, {fondo: f, tinta: k});
  };
  cartel(0.1, 2.35, 'CAFETERÍA Y PANADERÍA', 0x9f2a2c, 0xffffff);
  cartel(2.45, 4.1, 'CAFETERÍA', 0x9f2a2c, 0xffffff);
  cartel(4.5, 6.5, 'PELUQUERÍA', 0xdfe1e3, 0x39405a);
  // ground floor
  pano('izq', 4.35, D, 0, 3.0, XB - 0.01, 'liso', 0xd2d4ce);
  ventana('izq', 5.4, 6.3, 0.03, 2.4, XB - 0.01, {vidrio: 0x4d5a60, marco: 0xf0f0ec, nx: 2, ny: 3});
  ventana('izq', 4.45, 5.2, 0.9, 2.4, XB - 0.01, {vidrio: 0x4d5a60, marco: 0xf0f0ec, nx: 2, ny: 2});
  pano('izq', 2.75, 4.2, 0, 2.7, XB - 0.01, 'liso', 0x33302c);
  ventana('izq', 2.85, 4.1, 0.8, 2.5, XB - 0.02, {vidrio: 0x3a3c38, marco: 0x6b2b28, nx: 3, ny: 1});
  caja(0.6, XB, 0, 2.75, 2.3, 2.75, 'liso', ROJO);
  for (let i = 0; i < 4; i++) pano('izq', 2.35, 2.7, 0.3 + i*0.6, 0.72 + i*0.6, 0.59, 'liso', i % 2 ? 0xe3c65b : 0xe9e4da);
  pano('izq', 0.3, 2.3, 0, 2.7, XB - 0.01, 'liso', 0x282522);
  ventana('izq', 1.2, 2.2, 0.03, 2.5, XB - 0.02, {vidrio: 0x37393a, marco: 0x777a78, nx: 2, ny: 1});
  caja(0.55, XB, 0, 1.3, 0.35, 1.05, 'liso', 0xc89a35);
  caja(X0, XB, 2.75, 3.0, 0, 2.3, 'liso', 0xd9b24a);

  // ---------- Right and rear walls (mostly blind) ----------
  pano('der', 0, D, 3.25, 3.5, W - 0.0, 'liso', BL);
  ventana('fondo', 2, 3.2, 4.1, 5.2, D - 0.06, {vidrio: 0x66757b, marco: 0xd8dad5, nx: 2, saliente: 0.05});
  ventana('fondo', 5, 6.2, 4.1, 5.2, D - 0.06, {vidrio: 0x66757b, marco: 0xd8dad5, nx: 2, saliente: 0.05});

  // ---------- Roof terrace ----------
  // light rooftop room with a corrugated metal roof
  caja(5.3, XT, 5.9, 7.35, 2.3, 5.9, 'concreto', 0x9b9789);
  inclinado(5.0, XT, 7.4, 1.9, 7.8, 6.1, 'metal', 0x8a8278);
  cuad([5.3,7.35,2.3],[5.3,7.44,2.3],[5.3,7.78,5.9],[5.3,7.35,5.9], 'metal', 0x8a8278);
  ventana('frente', 5.45, 8.15, 6.05, 7.25, 2.3, {vidrio: 0x5d6b70, marco: 0xb8bab4, nx: 4});
  // equipment cabinets
  caja(3.7, 4.7, 5.9, 7.1, 2.6, 3.4, 'metal', 0xc6c8c4);
  pano('frente', 3.82, 4.58, 6.2, 6.95, 2.59, 'liso', 0x70767a);
  caja(2.2, 2.9, 5.9, 6.9, 4.5, 5.1, 'metal', 0xb4b7b4);
  // antenna masts
  const antena = (x, z, h, y0, y1) => {
    caja(x-0.04, x+0.04, 5.9, h, z-0.04, z+0.04, 'metal', GR);
    if (y1) caja(x-0.16, x+0.16, y0, y1, z-0.2, z-0.02, 'liso', 0xd9d9d2);
  };
  antena(0.8, 1.2, 9.6, 7.7, 9.5);
  antena(1.3, 4.8, 10.0, 8.1, 9.8);
  antena(2.7, 1.6, 12.3);
  antena(4.9, 1.3, 9.2, 7.3, 7.9);
  antena(5.0, 4.4, 10.4, 8.6, 10.3);
  antena(3.4, 5.2, 9.8);
  caja(0.76, 2.74, 7.2, 7.26, 1.22, 1.28, 'metal', GR);
  caja(2.66, 2.74, 7.2, 7.26, 1.22, 1.62, 'metal', GR);

  // ---------- Billboard mast ----------
  const MX = 8.8, MZ = 4.6, BY = 13;
  const viga = (a, b, r, col) => {
    const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2], L = Math.sqrt(dx*dx+dy*dy+dz*dz), h = Math.sqrt(dx*dx+dz*dz);
    const s = h > 0.001 ? [-dz/h, 0, dx/h] : [1, 0, 0];
    const t = [(dy*s[2])/L, (dz*s[0]-dx*s[2])/L, (-dy*s[0])/L];
    const q = (p, i, j) => [p[0]+r*(i*s[0]+j*t[0]), p[1]+r*(i*s[1]+j*t[1]), p[2]+r*(i*s[2]+j*t[2])];
    const c = [[-1,-1],[1,-1],[1,1],[-1,1]];
    for (let k = 0; k < 4; k++) {
      const m = c[k], n = c[(k+1)%4];
      cuad(q(a,m[0],m[1]), q(a,n[0],n[1]), q(b,n[0],n[1]), q(b,m[0],m[1]), 'metal', col);
    }
  };
  const cil = (r, y0, y1, col) => {
    for (let i = 0; i < 10; i++) {
      const a = i*Math.PI/5, b = (i+1)*Math.PI/5;
      const xa = MX+r*Math.cos(a), za = MZ+r*Math.sin(a), xb = MX+r*Math.cos(b), zb = MZ+r*Math.sin(b);
      cuad([xa,y0,za],[xb,y0,zb],[xb,y1,zb],[xa,y1,za], 'metal', col);
      cuad([MX,y1,MZ],[xa,y1,za],[xb,y1,zb],[MX,y1,MZ], 'metal', col);
    }
  };
  caja(MX-0.6, MX+0.6, 8.1, 8.35, MZ-0.6, MZ+0.6, 'concreto', 0x96958f);
  cil(0.36, 8.1, 13.3, 0xb3b7b8);
  cil(0.46, 10.0, 10.12, 0x92989b);
  cil(0.46, 11.7, 11.82, 0x92989b);
  caja(MX-0.35, MX+0.35, 8.9, 9.8, MZ-0.62, MZ-0.3, 'liso', 0xd3d5d1);
  caja(MX-0.28, MX+0.28, 10.3, 11.1, MZ-0.6, MZ-0.3, 'liso', 0xd3d5d1);
  // crossarms and small antennas on the mast
  for (const y of [11.3, 11.9]) {
    caja(MX-1.3, MX+1.3, y, y+0.08, MZ-0.42, MZ-0.32, 'metal', 0x868c90);
    caja(MX-0.05, MX+0.05, y, y+0.08, MZ-1.2, MZ+1.2, 'metal', 0x868c90);
  }
  for (const d of [-1.25, -0.7, 0.7, 1.25]) caja(MX+d-0.05, MX+d+0.05, 11.1, 12.3, MZ-0.45, MZ-0.31, 'metal', 0x747b80);

  // 5x5 lettering for the oblique panels
  const F = {
    L:['10000','10000','10000','10000','11111'], O:['01110','10001','10001','10001','01110'],
    P:['11110','10001','11110','10000','10000'], E:['11111','10000','11110','10000','11111'],
    Z:['11111','00010','00100','01000','11111'], U:['10001','10001','10001','10001','01110'],
    B:['11110','10001','11110','10001','11110'], I:['01110','00100','00100','00100','01110'],
    C:['01111','10000','10000','10000','01111'], D:['11110','10001','10001','10001','11110'],
    A:['01110','10001','11111','10001','10001'], S:['01111','10000','01110','00001','11110'],
    N:['10001','11001','10101','10011','10001'], T:['11111','00100','00100','00100','00100'],
    F:['11111','10000','11110','10000','10000'], M:['10001','11011','10101','10001','10001']
  };
  const valla = (x0, z0, x1, z1, h, fondo) => {
    const dx = x1-x0, dz = z1-z0, L = Math.sqrt(dx*dx+dz*dz), ux = dx/L, uz = dz/L;
    const P = (u, v, o) => [x0+ux*u+uz*o, BY+v, z0+uz*u-ux*o];
    const rec = (u0, u1, v0, v1, o, c) => cuad(P(u0,v0,o), P(u1,v0,o), P(u1,v1,o), P(u0,v1,o), 'liso', c);
    const texto = (t, u, v, w, hh, c) => {
      const paso = w / (t.length*6 - 1), fil = hh/5;
      for (let n = 0; n < t.length; n++) {
        const g = F[t[n]];
        if (!g) continue;
        for (let r = 0; r < 5; r++) {
          let k = 0;
          while (k < 5) {
            if (g[r][k] === '1') {
              const s = k;
              while (k < 5 && g[r][k] === '1') k++;
              rec(u+(n*6+s)*paso, u+(n*6+k)*paso, v+hh-(r+1)*fil, v+hh-r*fil, 0.03, c);
            } else k++;
          }
        }
      }
    };
    rec(0, L, 0, h, 0, fondo);
    rec(0, L, 0, h, -0.07, 0x9a9fa2);
    cuad(P(0,h,0), P(L,h,0), P(L,h,-0.07), P(0,h,-0.07), 'metal', GR);
    cuad(P(0,0,0), P(0,h,0), P(0,h,-0.07), P(0,0,-0.07), 'metal', GR);
    cuad(P(L,0,0), P(L,h,0), P(L,h,-0.07), P(L,0,-0.07), 'metal', GR);
    // rear lattice and base beam
    viga(P(0,-0.25,-0.3), P(L,-0.25,-0.3), 0.15, 0xbfc3c4);
    const N = 6;
    for (let i = 0; i <= N; i++) {
      const u = 0.08 + (L-0.16)*i/N;
      viga(P(u,-0.3,-0.1), P(u,h,-0.1), 0.035, GR);
      viga(P(u,-0.3,-0.5), P(u,h-0.2,-0.5), 0.03, GR);
      viga(P(u,-0.25,-0.05), P(u,-0.25,-0.55), 0.03, GR);
      for (const v of [1.2, 2.6, h-0.25]) viga(P(u,v,-0.05), P(u,v,-0.52), 0.025, GR);
      if (i < N) {
        const w = 0.08 + (L-0.16)*(i+1)/N;
        viga(P(u,i%2?2.6:0,-0.5), P(w,i%2?0:2.6,-0.5), 0.022, GR);
      }
    }
    for (const v of [1.2, 2.6, h-0.25]) viga(P(0.08,v,-0.5), P(L-0.08,v,-0.5), 0.025, GR);
    return {P, rec, texto, L};
  };

  // left billboard: López Publicidad
  const a = valla(0.7, 6.0, 5.7, 0.9, 4.4, 0xf0f0f2);
  a.rec(0, a.L*0.42, 0, 0.65, 0.015, 0xe3d27c);
  a.rec(a.L*0.42, a.L, 0, 0.65, 0.015, 0x4b3a86);
  a.texto('LOPEZ', 0.45, 2.3, 1.9, 0.55, 0x43357c);
  a.texto('UBLICIDAD', 3.25, 2.3, 3.45, 0.55, 0x43357c);
  a.rec(2.62, 3.08, 2.4, 2.95, 0.03, 0xe0cd72);
  a.rec(2.76, 2.94, 2.05, 2.4, 0.03, 0xe0cd72);
  a.rec(4.6, 6.6, 1.93, 2.03, 0.03, 0x8d8a9c);
  a.rec(0.3, 2.6, 0.27, 0.39, 0.03, 0x5a5140);
  a.rec(3.4, 6.7, 0.27, 0.39, 0.03, 0xe8e6f2);

  // right billboard: Santafé
  const b = valla(7.0, 0.7, 10.8, 5.6, 4.0, 0x272e38);
  const oro = 0xd9b777;
  b.texto('SANTAFE', 2.4, 2.05, 3.4, 0.8, oro);
  b.texto('MI MUNDO', 2.9, 1.45, 2.4, 0.33, oro);
  b.rec(2.6, 4.6, 3.15, 3.27, 0.03, 0xe8e4da);
  b.rec(0.7, 2.2, 0.62, 0.84, 0.03, 0xe8d9b4);
  b.rec(2.5, 5.7, 0.62, 0.84, 0.03, 0xe8d9b4);
  // butterfly / flower logo
  const petalo = (ang, l, w) => {
    const c = Math.cos(ang), s = Math.sin(ang), u = 1.35, v = 1.65;
    cuad(b.P(u,v,0.03), b.P(u+c*l*0.6-s*w, v+s*l*0.6+c*w, 0.03), b.P(u+c*l, v+s*l, 0.03), b.P(u+c*l*0.6+s*w, v+s*l*0.6-c*w, 0.03), 'liso', oro);
  };
  petalo(1.1, 1.5, 0.25); petalo(2.0, 1.5, 0.25); petalo(0.35, 0.95, 0.18); petalo(2.8, 0.95, 0.18);

  // arms joining the mast to both billboards
  const centro = [MX, BY-0.25, MZ];
  viga(centro, a.P(a.L*0.5, -0.25, -0.3), 0.2, 0xaeb3b5);
  viga(centro, a.P(a.L*0.88, -0.25, -0.3), 0.13, 0xaeb3b5);
  viga(centro, b.P(b.L*0.5, -0.25, -0.3), 0.2, 0xaeb3b5);
  viga(centro, b.P(b.L*0.15, -0.25, -0.3), 0.13, 0xaeb3b5);
  // floodlights in front of the panels
  for (const [q, us] of [[a, [1.3, 3.6, 5.9]], [b, [1.2, 3.1, 5.0]]]) {
    for (const u of us) {
      viga(q.P(u,-0.25,-0.3), q.P(u,-0.3,0.65), 0.025, 0x777d80);
      viga(q.P(u-0.15,-0.25,0.62), q.P(u+0.15,-0.25,0.62), 0.08, 0x30343a);
    }
  }
  // panel antenna and lightning rod behind the left billboard
  viga(a.P(a.L-0.08,0.5,-0.5), a.P(a.L-0.08,2.3,-0.5), 0.15, 0xdcdcd6);
  viga(a.P(0.08,0.3,-0.5), a.P(0.08,1.9,-0.5), 0.13, 0xdcdcd6);
  viga(a.P(a.L-0.08,4.1,-0.5), a.P(a.L-0.08,5,-0.5), 0.02, 0x777d80);
  // hanging cables
  const cable = (p, q, c) => {
    let ant = p;
    for (let i = 1; i <= 7; i++) {
      const t = i/7, s = 4*c*t*(1-t);
      const n = [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t-s, p[2]+(q[2]-p[2])*t];
      viga(ant, n, 0.018, 0x24282c);
      ant = n;
    }
  };
  cable(a.P(0.4,-0.25,-0.3), [MX,11.75,MZ], 1.0);
  cable(a.P(1.6,-0.25,-0.3), [MX,11.5,MZ], 0.7);
  cable(b.P(b.L-0.8,-0.25,-0.3), [MX,11.9,MZ], 0.5);
}
