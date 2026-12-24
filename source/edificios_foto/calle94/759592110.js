export const medidas = { ancho: 36, fondo: 17.8, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9c99, CLARO = 0xc9cbca, BLANCO = 0xe4e4e0, OSC = 0x2b2d2f;
  const MADERA = 0x7a4029, BRONCE = 0x81745f, PLATA = 0xb4b8ba, VID = 0x4d5d69, AMA = 0xe3a02c;
  const ZB = 17.7, ZC = 4.2, ZI = 0.6, ZG = 1.6;

  // ---------- main volumes ----------
  caja(4.5, 23.9, 0, 2.9, 1.8, ZB, 'concreto', 0x6f6f6b);
  caja(23.9, 31, 0, 3.5, 2.9, ZB, 'liso', BLANCO);
  caja(31, 36, 0, 3.5, 4.1, ZB, 'concreto', GRIS);
  caja(4.5, 30.4, 2.9, 9.2, ZC, ZB, 'concreto', GRIS);
  caja(7, 30.4, 9.2, 13.2, ZC, ZB, 'liso', CLARO);
  // first floor slab, balcony and right-hand terrace band
  caja(4.5, 28, 2.9, 3.6, 0.5, 4.3, 'concreto', 0x8b8c88);
  caja(12.4, 23.4, 2.9, 3.6, 0, 1.6, 'concreto', 0x8f908c);
  caja(23.4, 27.6, 3.5, 4.85, 1.4, 4.3, 'liso', BLANCO);
  caja(27.6, 36, 3.5, 4.85, 1.4, ZB, 'concreto', GRIS);
  techo(30.4, 36, 1.5, ZB, 4.87, 'concreto', 0x85857f);

  // ---------- curved timber shell ----------
  const P = [[2.8,9.2],[4.5,9.55],[7.45,9.95],[10.4,10.25],[12.85,10.37],[15.8,10.37],[18.7,10.22],
    [21.2,9.88],[23.1,9.35],[25.1,8.6],[26.6,7.8],[27.8,6.75],[28.5,5.7],[28.8,4.85],[28.35,3.95],[27.4,3.52],[26.3,3.5]];
  const ext = [];
  const cr = (a, b, c, d, t) => 0.5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t*t*t);
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i-1)], b = P[i], c = P[i+1], d = P[Math.min(P.length-1, i+2)];
    for (let k = 0; k < 3; k++) ext.push([cr(a[0],b[0],c[0],d[0],k/3), cr(a[1],b[1],c[1],d[1],k/3)]);
  }
  ext.push(P[P.length-1]);
  const inn = ext.map((p, i) => {
    const a = ext[Math.max(0, i-1)], b = ext[Math.min(ext.length-1, i+1)];
    const dx = b[0]-a[0], dy = b[1]-a[1], l = Math.sqrt(dx*dx + dy*dy);
    return [p[0] + dy/l*0.3, p[1] - dx/l*0.3];
  });
  const ZF = -0.5;
  for (let i = 0; i < ext.length - 1; i++) {
    const a = ext[i], b = ext[i+1], c = inn[i+1], d = inn[i];
    const zb = b[0] <= 7.5 && i < 10 ? 12.8 : 4.3;
    cuad([a[0],a[1],ZF],[b[0],b[1],ZF],[c[0],c[1],ZF],[d[0],d[1],ZF], 'metal', 0x55534f);
    cuad([a[0],a[1],ZF],[b[0],b[1],ZF],[b[0],b[1],zb],[a[0],a[1],zb], 'liso', 0x77787a);
    cuad([d[0],d[1],ZF],[c[0],c[1],ZF],[c[0],c[1],zb],[d[0],d[1],zb], 'liso', i % 2 ? MADERA : 0x844730);
    cuad([a[0],a[1],zb],[b[0],b[1],zb],[c[0],c[1],zb],[d[0],d[1],zb], 'metal', 0x55534f);
  }
  const e0 = ext[0], i0 = inn[0], e1 = ext[ext.length-1], i1 = inn[inn.length-1];
  cuad([e0[0],e0[1],ZF],[e0[0],e0[1],12.8],[i0[0],i0[1],12.8],[i0[0],i0[1],ZF], 'metal', 0x55534f);
  cuad([e1[0],e1[1],ZF],[e1[0],e1[1],4.3],[i1[0],i1[1],4.3],[i1[0],i1[1],ZF], 'metal', 0x55534f);

  // underside height of the shell at x
  const tope = (x) => {
    for (let i = 0; i < inn.length - 1; i++) {
      const a = inn[i], b = inn[i+1];
      if (b[0] > a[0] && x >= a[0] && x <= b[0]) return a[1] + (b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
    }
    return 7;
  };

  // ---------- large curtain wall under the shell ----------
  const filas = [4.7, 5.75, 6.7, 7.75, 8.75];
  const muro = (x0, x1, y0, z, cols) => {
    const n = Math.ceil((x1-x0)/0.6);
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1-x0)*i/n, b = x0 + (x1-x0)*(i+1)/n;
      cuad([a,y0,z],[b,y0,z],[b,tope(b)+0.02,z],[a,tope(a)+0.02,z], 'vidrio', VID);
    }
    for (let i = 0; i <= cols; i++) {
      const x = x0 + (x1-x0)*i/cols;
      const a = Math.max(x0, x-0.035), b = Math.min(x1, x+0.035);
      caja(a, b, y0, Math.min(tope(a), tope(b))+0.03, z-0.09, z+0.03, 'metal', PLATA);
    }
    for (const y of filas) {
      if (y <= y0 + 0.1) continue;
      let a = x0, b = x1;
      while (a < x1 && tope(a) < y+0.05) a += 0.1;
      while (b > a && tope(b) < y+0.05) b -= 0.1;
      if (b - a > 0.3) caja(a, b, y-0.03, y+0.03, z-0.08, z+0.03, 'metal', PLATA);
    }
    caja(x0, x1, y0, y0+0.09, z-0.09, z+0.03, 'metal', PLATA);
  };
  muro(4.6, 12.4, 3.6, ZI, 3);
  muro(12.8, 19.4, 3.6, ZG, 4);
  muro(19.8, 26.9, 3.6, ZG, 4);
  // drawn blinds in the left bay
  for (let i = 0; i < 3; i++) {
    const a = 4.6 + 2.6*i;
    pano('frente', a+0.05, a+2.55, 3.7, 4.67, ZI-0.02, 'liso', 0xa5a497);
    pano('frente', a+0.05, a+2.55, 4.73, 5.72, ZI-0.02, 'liso', 0xaeada1);
    if (i < 2) pano('frente', a+0.05, a+2.55, 6.73, 7.72, ZI-0.02, 'vidrio', 0x7e8b91);
  }
  // white pier closing the right end
  caja(26.9, 27.35, 4.8, 7, ZG-0.05, ZC, 'liso', BLANCO);
  // posts
  caja(4.4, 4.62, 0, tope(4.5)+0.03, 0.4, 0.64, 'metal', PLATA);
  for (const x of [12.4, 19.4]) {
    caja(x, x+0.16, 3.6, tope(x)+0.03, 0.35, 1.7, 'metal', BRONCE);
    caja(x+0.24, x+0.4, 3.6, tope(x)+0.03, 0.35, 1.7, 'metal', BRONCE);
    caja(x+0.14, x+0.26, 3.6, tope(x)+0.03, 0.5, 1.7, 'metal', 0x5d5548);
  }

  // left side glazing
  ventana('izq', 0.64, 4.2, 3.6, 9.2, 4.5, {vidrio: VID, marco: PLATA, nx: 2, ny: 5});
  ventana('izq', 4.3, 8.4, 3.6, 9.1, 4.5, {vidrio: VID, marco: PLATA, nx: 2, ny: 5});
  ventana('izq', 8.5, 12.6, 3.6, 9.1, 4.5, {vidrio: VID, marco: PLATA, nx: 2, ny: 5});
  ventana('izq', 2.2, 7, 0.3, 2.7, 4.5, {vidrio: 0x30383d, marco: OSC, nx: 4});
  ventana('izq', 7.4, 12.4, 0.3, 2.7, 4.5, {vidrio: 0x30383d, marco: OSC, nx: 4});

  // ---------- balcony: railing, pots and plants ----------
  baranda('frente', 12.6, 23.4, 3.6, 0.1, {alto: 0.95, color: 0x55585a, cada: 0.6});
  for (let i = 0; i < 12; i++) {
    const x = 13.05 + i*0.9, h = 0.65 + 0.2*((i*7)%4)/3;
    caja(x-0.24, x+0.24, 3.6, 4.1, 0.25, 0.7, 'concreto', 0x9a9b94);
    for (let k = 0; k < 6; k++) {
      const s = (k-2.5)/2.5, z = 0.35 + 0.05*k, t = h*(1-0.4*s*s);
      cuad([x-0.05,4.08,z],[x+0.05,4.08,z],[x+s*0.4+0.12,4.1+t*0.7,z-0.05],[x+s*0.5,4.1+t,z],
        'liso', k % 2 ? 0x4d6e34 : 0x64843f);
    }
  }

  // ---------- Karen's Pizza sign ----------
  const trazo = (x0, y0, x1, y1, w, z, color) => {
    const dx = x1-x0, dy = y1-y0, l = Math.sqrt(dx*dx+dy*dy), nx = -dy/l*w/2, ny = dx/l*w/2;
    const a = [x0+nx,y0+ny], b = [x1+nx,y1+ny], c = [x1-nx,y1-ny], d = [x0-nx,y0-ny];
    cuad([a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z],[d[0],d[1],z], 'liso', color);
    cuad([a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],1.6],[a[0],a[1],1.6], 'liso', 0xa87420);
    cuad([d[0],d[1],z],[c[0],c[1],z],[c[0],c[1],1.6],[d[0],d[1],1.6], 'liso', 0xa87420);
  };
  const cx = 16.1, cy = 7.6, R = 1.6;
  for (let i = 0; i < 36; i++) {
    const a = i*Math.PI/18, b = (i+1)*Math.PI/18;
    if (Math.abs(Math.sin((a+b)/2)) < 0.42) continue;
    trazo(cx+R*Math.cos(a), cy+R*Math.sin(a), cx+R*Math.cos(b), cy+R*Math.sin(b), 0.2, 1.42, AMA);
  }
  trazo(13.6, 8.1, 18.6, 9.0, 0.17, 1.36, AMA);
  trazo(13.6, 6.25, 18.6, 7.15, 0.17, 1.36, AMA);
  const L = {
    K: [[0.1,0,0.1,1.6],[0.1,0.65,0.95,1.6],[0.35,0.95,1,0]],
    a: [[0.1,1,0.9,1],[0.85,1,0.85,0],[0.9,0.05,0.1,0.05],[0.15,0,0.15,0.55],[0.1,0.55,0.9,0.55]],
    r: [[0.15,0,0.15,1],[0.15,0.9,0.85,1]],
    e: [[0.9,0.05,0.1,0.05],[0.15,0,0.15,1],[0.1,1,0.9,1],[0.85,1,0.85,0.5],[0.9,0.5,0.1,0.5]],
    n: [[0.15,0,0.15,1.05],[0.1,1,0.9,1],[0.85,1,0.85,0]],
    q: [[0.2,1.15,0.35,1.6]],
    s: [[0.9,1,0.1,1],[0.15,1,0.15,0.5],[0.1,0.52,0.9,0.52],[0.85,0.5,0.85,0],[0.9,0.05,0.1,0.05]],
    P: [[0.15,0,0.15,1],[0.1,0.95,0.9,0.95],[0.85,1,0.85,0.45],[0.9,0.48,0.1,0.48]],
    I: [[0.5,0,0.5,1]],
    Z: [[0.1,0.95,0.9,0.95],[0.85,0.95,0.15,0.05],[0.1,0.05,0.9,0.05]],
    A: [[0.05,0,0.5,1],[0.5,1,0.95,0],[0.25,0.38,0.75,0.38]]
  };
  const letra = (c, x, y, w, h, g) => {
    const px = (u, v) => x + u*w + v*h*0.12;
    const py = (u, v) => y + v*h + 0.18*(x + u*w - cx);
    for (const s of L[c]) trazo(px(s[0],s[1]), py(s[0],s[1]), px(s[2],s[3]), py(s[2],s[3]), g, 1.3, AMA);
  };
  letra('K', 14.2, 7.18, 0.8, 0.8, 0.21);
  const nom = ['a','r','e','n','q','s'], xs = [15.02, 15.6, 16.1, 16.68, 17.26, 17.5];
  for (let i = 0; i < 6; i++) letra(nom[i], xs[i], 7.42, i === 4 ? 0.3 : 0.52, 0.64, 0.13);
  const piz = ['P','I','Z','Z','A'];
  for (let i = 0; i < 5; i++) letra(piz[i], 16.2 + i*0.39, 6.92, 0.34, 0.33, 0.075);

  // ---------- ground floor, left: recessed restaurant front and pergola ----------
  rejilla(4.8, 23.6, 0.25, 2.7, 9, 1, (a0, a1, y0, y1, i) => {
    if (i === 5) {
      ventana('frente', a0, a1, 0.05, y1, 1.8, {vidrio: 0x262d31, marco: 0x4c4138, grosor: 0.1, nx: 2});
    } else {
      ventana('frente', a0, a1, y0, y1, 1.8, {vidrio: 0x30383d, marco: OSC, nx: 2, ny: 2});
    }
  }, {margenX: 0.08, margenY: 0});
  caja(3, 23.6, 0, 0.12, -0.9, 1.8, 'liso', 0x6b5743);
  caja(3, 23.6, 0.1, 0.5, -1.1, -0.8, 'liso', 0x856446);
  caja(3, 23.6, 0, 0.1, -1.1, -0.8, 'liso', 0x4d3a2a);
  caja(2.8, 23.4, 2.78, 2.92, -1.1, -1, 'metal', 0x4a4b4b);
  caja(2.8, 23.4, 2.84, 2.96, 0.35, 0.5, 'metal', 0x4a4b4b);
  for (let i = 0; i < 6; i++) caja(2.8, 23.4, 2.87, 2.91, -0.9+i*0.22, -0.78+i*0.22, 'metal', 0x858783);
  for (let i = 0; i <= 8; i++) {
    const x = 3 + i*2.53;
    caja(x-0.04, x+0.04, 2.78, 2.9, -1.05, 1.85, 'metal', 0x4a4b4b);
    caja(x-0.04, x+0.04, 0, 2.8, -1.05, -0.97, 'metal', 0x3a3b3b);
  }
  // side return of the pergola
  caja(2.8, 4.55, 2.84, 2.93, 0.5, 8, 'metal', 0x777975);
  for (const z of [4.2, 7.9]) caja(2.85, 2.95, 0, 2.86, z-0.05, z+0.05, 'metal', 0x3a3b3b);

  // ---------- ground floor, right ----------
  for (const x of [24.1, 27.5, 30.9]) {
    caja(x-0.04, x+0.04, 0, 3.05, 1.7, 1.78, 'metal', OSC);
    caja(x-0.04, x+0.04, 2.97, 3.05, 1.7, 2.95, 'metal', OSC);
  }
  caja(24.06, 30.94, 2.97, 3.05, 1.7, 1.78, 'metal', OSC);
  for (const x of [25.7, 27.5, 29.3]) caja(x-0.015, x+0.015, 0.1, 3.4, 2.87, 2.92, 'liso', 0xb9b9b5);
  pano('frente', 23.9, 31, 0, 0.35, 2.88, 'concreto', 0x81827d);
  ventana('frente', 31.4, 33.6, 0.1, 2.75, 4.1, {vidrio: 0x2f383d, marco: OSC, nx: 2});
  ventana('frente', 33.75, 35.7, 0.1, 2.75, 4.1, {vidrio: 0x2f383d, marco: OSC, nx: 2});
  caja(31.2, 35.9, 2.82, 2.94, 2.4, 4.15, 'metal', 0x3b3d3e);
  caja(35.7, 36, 0, 3.5, 1.5, 4.15, 'concreto', GRIS);
  // terrace glass balustrade
  baranda('frente', 28.9, 35.9, 4.85, 1.55, {alto: 1.2, color: PLATA, vidrio: 0x9fb4b4});
  baranda('der', 1.6, 17.5, 4.85, 35.9, {alto: 1.2, color: PLATA, vidrio: 0x9fb4b4});

  // ---------- set-back top storey ----------
  const PER = 0xb6b6aa;
  ventana('frente', 7.3, 11.8, 10.2, 12.6, ZC, {vidrio: PER, marco: PLATA, nx: 2});
  for (let i = 0; i < 6; i++) pano('frente', 12.2, 14.8, 10.15+i*0.42, 10.54+i*0.42, ZC-0.03, 'liso', 0xd9dcdd);
  ventana('frente', 14.95, 19.25, 10.2, 12.6, ZC, {vidrio: 0x98a3a8, marco: PLATA, nx: 3});
  ventana('frente', 19.6, 24.1, 10.1, 12.6, ZC, {vidrio: 0xa9b1b2, marco: PLATA, nx: 2});
  ventana('frente', 25.2, 27.8, 10.8, 12.7, ZC, {vidrio: 0xa9b1b2, marco: PLATA, nx: 3});
  for (const x of [7, 11.9, 19.3, 24.2]) {
    caja(x, x + (x > 24 ? 0.85 : 0.25), 9.2, 13, ZC-0.25, ZC+0.05, 'liso', CLARO);
  }
  caja(6.8, 24.9, 12.85, 13.5, 3.7, ZC+0.3, 'liso', 0xd3d5d4);
  caja(24.9, 30.4, 13, 13.4, ZC-0.15, ZC+0.3, 'liso', CLARO);
  // tall louvred bay
  pano('frente', 28.1, 30.3, 4.9, 13, ZC-0.02, 'liso', 0x3b3d3e);
  for (let i = 0; i < 24; i++) caja(28.1, 30.35, 5+i*0.335, 5.17+i*0.335, ZC-0.18, ZC+0.02, 'metal', 0xc3c5c3);
  caja(28, 28.12, 4.85, 13, ZC-0.2, ZC+0.02, 'metal', CLARO);
  caja(30.3, 30.4, 4.85, 13, ZC-0.2, ZC+0.02, 'metal', CLARO);
  // sides of the top storey
  ventana('izq', 4.7, 8.5, 10.1, 12.6, 7, {vidrio: PER, marco: PLATA, nx: 2});
  ventana('izq', 9, 12.8, 10.1, 12.6, 7, {vidrio: 0x98a3a8, marco: PLATA, nx: 2});
  for (let i = 0; i < 3; i++) {
    ventana('der', 6+i*3.8, 8.6+i*3.8, 10.3, 12.4, 30.4, {vidrio: 0x7f8d94, marco: PLATA, nx: 2});
    ventana('der', 6+i*3.8, 8.6+i*3.8, 5.2, 7.6, 30.4, {vidrio: 0x5d6b73, marco: PLATA, nx: 2});
  }

  // ---------- rear ----------
  rejilla(7.4, 30, 9.9, 12.5, 6, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x7f8d94, marco: PLATA, nx: 2}), {margenX: 0.5, margenY: 0.1});
  rejilla(5, 30, 4.3, 8.3, 6, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x5d6b73, marco: PLATA, nx: 2}), {margenX: 0.6, margenY: 0.3});
  ventana('fondo', 9, 10.2, 0.05, 2.3, ZB, {vidrio: 0x3a4246, marco: OSC});

  // ---------- roof ----------
  techo(7.2, 30.2, 4.4, ZB-0.2, 13.22, 'concreto', 0x8a8b87);
  caja(6.8, 7.1, 12.85, 13.5, 3.7, ZB, 'liso', 0xd3d5d4);
  caja(30.15, 30.4, 13.1, 13.4, ZC, ZB, 'liso', CLARO);
  caja(6.8, 30.4, 13.1, 13.5, ZB-0.25, ZB, 'liso', CLARO);
  caja(19, 23, 13.15, 14.3, 10, 14, 'concreto', 0xa9aaa6);
  caja(25.5, 27, 13.15, 14, 9, 10.5, 'metal', 0x9da1a2);
  caja(11, 14, 13.15, 13.6, 9, 12, 'metal', PLATA);
  techo(11.15, 13.85, 9.15, 11.85, 13.62, 'vidrio', 0x7f929b);
  caja(13.55, 18.85, 7.63, 7.69, 1.28, 1.64, 'metal', 0xa87420);
}
