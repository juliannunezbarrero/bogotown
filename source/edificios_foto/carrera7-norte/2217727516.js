export const medidas = { ancho: 13.3, fondo: 9.4, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0xa65f47, BROWN = 0x8c7763, PLASTER = 0x8f887a, WHITE = 0xc6c5be;
  const CONC = 0xa39c8e, DARK = 0x4a443d, TILE = 0xb08a68;

  // Roofline profile and oblique facade line
  const prof = [[0,5.9],[1.2,6.2],[9.4,5.6],[11.1,5.45],[11.6,5.6],[13.3,6.0]];
  const top = (x) => {
    for (let i = 0; i < prof.length - 1; i++) {
      const a = prof[i], b = prof[i+1];
      if (x <= b[0]) return a[1] + (b[1]-a[1]) * (x-a[0]) / (b[0]-a[0]);
    }
    return 6.0;
  };
  const zL = (x) => 0.56 - 0.5 * x / 9.4;
  const zR = (x) => 2.56 + 0.2 * (x - 9.4) / 3.9;
  const xb = (x) => 0.6 + x / 13.3 * 12.4;

  // Panel on the facade; the top may slope
  const panel = (z, x0, x1, y0, ya, yb, off, mat, col) =>
    cuad([x0,y0,z(x0)-off],[x1,y0,z(x1)-off],[x1,yb,z(x1)-off],[x0,ya,z(x0)-off],mat,col);
  // Painted stroke on the facade
  const stroke = (z, pts, w, col, off) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i+1];
      const dx = b[0]-a[0], dy = b[1]-a[1], l = Math.sqrt(dx*dx+dy*dy);
      const nx = -dy/l*w/2, ny = dx/l*w/2;
      const P = (x, y) => [x, y, z(x)-off];
      cuad(P(a[0]+nx,a[1]+ny),P(b[0]+nx,b[1]+ny),P(b[0]-nx,b[1]-ny),P(a[0]-nx,a[1]-ny),'liso',col);
    }
  };
  const letters = (z, list, x, y, sx, sy, w, col, off) => {
    for (const l of list) stroke(z, l.map(p => [x+p[0]*sx, y+p[1]*sy]), w, col, off);
  };

  // Massing
  caja(0.65, 9.35, 0, 4.8, 0.6, 9.35, 'ladrillo', BROWN);
  caja(9.3, 12.95, 0, 4.8, 2.8, 9.35, 'ladrillo', BROWN);

  // Front walls
  panel(zL, 0, 1.2, 0, top(0), top(1.2), 0, 'ladrillo', RED);
  panel(zL, 1.2, 4.3, 0, top(1.2), top(4.3), 0, 'ladrillo', RED);
  panel(zL, 4.3, 6.4, 0, top(4.3), top(6.4), 0, 'concreto', PLASTER);
  panel(zL, 6.4, 9.4, 0, top(6.4), top(9.4), 0, 'ladrillo', BROWN);
  panel(zR, 9.4, 11.1, 0, top(9.4), top(11.1), 0, 'ladrillo', BROWN);
  panel(zR, 11.1, 11.6, 0, top(11.1), top(11.6), 0, 'ladrillo', BROWN);
  panel(zR, 11.6, 13.3, 0, top(11.6), top(13.3), 0, 'ladrillo', BROWN);

  // Return wall at the step, party walls and back wall
  cuad([9.4,0,0.06],[9.4,0,2.56],[9.4,5.47,2.56],[9.4,5.6,0.06],'ladrillo',BROWN);
  cuad([0,0,0.56],[0.6,0,9.4],[0.6,5.4,9.4],[0,5.9,0.56],'concreto',PLASTER);
  cuad([13.3,0,2.76],[13,0,9.4],[13,5.5,9.4],[13.3,6,2.76],'ladrillo',RED);
  for (let i = 0; i < prof.length - 1; i++) {
    const a = prof[i], b = prof[i+1];
    cuad([xb(a[0]),0,9.4],[xb(b[0]),0,9.4],[xb(b[0]),b[1]-0.5,9.4],[xb(a[0]),a[1]-0.5,9.4],'ladrillo',BROWN);
  }

  // Corrugated roof with alternating sheets and a dark front edge
  const roof = (z, x0, x1) => {
    const n = Math.max(1, Math.round((x1-x0)/0.55));
    for (let i = 0; i < n; i++) {
      const a = x0+(x1-x0)*i/n, b = x0+(x1-x0)*(i+1)/n;
      const ya = top(a)+0.03, yb = top(b)+0.03;
      cuad([a,ya,z(a)-0.12],[b,yb,z(b)-0.12],[xb(b),yb-0.5,9.4],[xb(a),ya-0.5,9.4],'metal',i%2 ? 0x7d766c : 0x6d665e);
      cuad([a,ya-0.1,z(a)-0.12],[b,yb-0.1,z(b)-0.12],[b,yb,z(b)-0.12],[a,ya,z(a)-0.12],'liso',DARK);
      cuad([a,ya-0.1,z(a)-0.12],[b,yb-0.1,z(b)-0.12],[b,yb-0.1,z(b)],[a,ya-0.1,z(a)],'liso',DARK);
    }
  };
  roof(zL, 0, 1.2); roof(zL, 1.2, 9.4);
  roof(zR, 9.4, 11.1); roof(zR, 11.1, 11.6); roof(zR, 11.6, 13.3);

  // Concrete end column and brick pier rising over the roofline
  caja(0.02, 0.3, 0, 6.3, 0.5, 0.85, 'concreto', CONC);
  caja(11.1, 11.58, 0, 5.85, 2.62, 3.05, 'ladrillo', 0x80503f);
  caja(11.05, 11.63, 5.85, 5.95, 2.61, 3.1, 'concreto', 0x6c6258);

  // Newer red brick courses along the top
  panel(zL, 6.4, 9.4, 4.95, top(6.4)-0.08, top(9.4)-0.08, 0.012, 'ladrillo', RED);
  panel(zR, 9.4, 11.1, 4.85, top(9.4)-0.08, top(11.1)-0.08, 0.012, 'ladrillo', RED);
  panel(zR, 11.6, 13.3, 4.85, top(11.6)-0.08, top(13.3)-0.08, 0.012, 'ladrillo', RED);

  // Stained plaster
  panel(zL, 4.3, 4.5, 2.75, 5.8, 5.8, 0.015, 'concreto', 0x514a42);
  panel(zL, 5.2, 6.4, 2.75, 3.5, 3.2, 0.012, 'concreto', 0x69625a);
  panel(zL, 5.5, 5.85, 3.3, 5.6, 5.5, 0.014, 'concreto', 0x70685e);
  panel(zL, 6.1, 6.4, 3.2, 5.1, 5.3, 0.014, 'concreto', 0xa29b8c);
  for (let i = 0; i < 6; i++) {
    const x = 6.9 + i * 0.4;
    panel(zL, x, x+0.18, 2.75, 3.1+(i%3)*0.2, 3.0+(i%2)*0.2, 0.008, 'ladrillo', 0x665649);
  }

  // Ground band: concrete patch, tile infill, whitewashed wall
  panel(zL, 0.3, 1.4, 0, 1.65, 1.6, 0.015, 'concreto', 0x9d988d);
  panel(zL, 1.4, 5.6, 0, 2.7, 2.7, 0.02, 'ladrillo', TILE);
  panel(zL, 5.6, 9.4, 0, 2.65, 2.65, 0.02, 'liso', WHITE);
  panel(zR, 9.4, 11.1, 0, 2.65, 2.65, 0.02, 'liso', WHITE);
  panel(zR, 11.58, 13.3, 0, 2.65, 2.65, 0.02, 'liso', WHITE);
  cuad([9.41,0,0.06],[9.41,0,2.54],[9.41,2.65,2.54],[9.41,2.65,0.06],'liso',WHITE);
  panel(zL, 1.4, 9.4, 2.65, 2.77, 2.77, 0.03, 'concreto', 0x7b7266);
  panel(zR, 9.4, 11.1, 2.65, 2.77, 2.77, 0.03, 'concreto', 0x7b7266);
  panel(zL, 5.52, 5.66, 0, 2.7, 2.7, 0.03, 'concreto', CONC);
  panel(zL, 0.3, 5.5, 0, 0.25, 0.2, 0.035, 'concreto', 0x6e6a58);

  // Large yellow and blue graffiti
  panel(zL, 0.45, 4.2, 2.8, 4.35, 4.6, 0.02, 'liso', 0xb7ba8b);
  panel(zL, 4.2, 4.95, 2.85, 4.1, 3.9, 0.022, 'liso', 0x66908b);
  const big = [
    [[0,1],[0.05,0.15],[0.5,0],[0.65,0.9]],
    [[0.75,0.95],[1.55,1.05]], [[1.15,1],[1.05,0]],
    [[1.5,0],[2,1.1],[2.3,0]], [[1.7,0.4],[2.25,0.4]],
    [[2.6,0],[2.6,1],[3.15,0.85],[2.65,0.5],[3.25,0]],
    [[4,0.8],[3.5,0.75],[3.5,0.1],[4,0.05]], [[3.5,0.45],[3.9,0.45]]
  ];
  letters(zL, big, 0.65, 2.95, 1, 1.4, 0.26, 0x343f6e, 0.03);
  letters(zL, big, 0.65, 2.98, 1, 1.4, 0.1, 0x7f96b5, 0.038);
  stroke(zL, [[0.5,3.3],[0.7,3.0],[0.9,3.3],[1.1,3.0]], 0.05, 0x5b4384, 0.045);

  // Blue bubble graffiti on the tile panel
  const N = 10;
  for (let i = 0; i < N; i++) {
    const t0 = -1+2*i/N, t1 = -1+2*(i+1)/N;
    const h0 = 0.95*Math.sqrt(Math.max(0.02,1-t0*t0)), h1 = 0.95*Math.sqrt(Math.max(0.02,1-t1*t1));
    const a = 3.08+1.42*t0, b = 3.08+1.42*t1;
    cuad([a,1.45-h0,zL(a)-0.03],[b,1.45-h1,zL(b)-0.03],[b,1.45+h1,zL(b)-0.03],[a,1.45+h0,zL(a)-0.03],'liso',0x91b9c6);
  }
  const ogd = [
    [[0.25,0],[0,0.3],[0,0.75],[0.25,1],[0.55,0.75],[0.55,0.3],[0.25,0]],
    [[1.35,0.85],[1,1],[0.75,0.7],[0.75,0.25],[1.05,0],[1.35,0.2],[1.35,0.5],[1.1,0.5]],
    [[1.6,0],[1.6,1],[2.05,0.8],[2.15,0.4],[1.95,0.05],[1.6,0]]
  ];
  letters(zL, ogd, 2.0, 0.9, 1, 1.12, 0.09, 0x26364f, 0.04);
  stroke(zL, [[1.9,0.72],[2.2,0.85],[2.5,0.7],[2.8,0.82]], 0.05, 0x26364f, 0.042);
  stroke(zL, [[3.5,0.8],[3.75,0.68],[4.0,0.82]], 0.05, 0x26364f, 0.042);

  // Green gothic letters on the upper brick
  const goth = [
    [[0,1],[0.12,0.85],[0.12,0.1],[0.4,0]],
    [[0.85,0.9],[0.55,1],[0.5,0.1],[0.75,0],[0.88,0.15],[0.88,0.5],[0.68,0.5]],
    [[1.08,1],[1.2,0.88],[1.2,0.12],[1.35,0]]
  ];
  letters(zL, goth, 6.7, 3.65, 1, 1.65, 0.24, 0x263c31, 0.025);
  letters(zL, goth, 6.7, 3.65, 1, 1.65, 0.13, 0x769c7f, 0.035);

  // Lower wall graffiti: green, purple, then black
  const wild = [
    [[0,1],[0,0],[0.45,0.1]],
    [[0.65,0],[0.85,1],[1.1,0]],
    [[1.3,0],[1.3,1],[1.75,0.7],[1.35,0.45],[1.8,0]],
    [[2.4,1],[2,0.9],[2.35,0.45],[1.95,0.05]],
    [[2.65,0],[2.65,1],[3.1,0.1],[3.1,1]]
  ];
  letters(zL, wild, 5.95, 0.6, 1, 1.5, 0.3, 0x2d4c45, 0.03);
  letters(zL, wild, 5.95, 0.6, 1, 1.5, 0.15, 0x6da18e, 0.04);
  letters(zR, wild.slice(0,3), 9.6, 0.7, 0.72, 1.25, 0.3, 0x3a2b60, 0.03);
  letters(zR, wild.slice(0,3), 9.6, 0.7, 0.72, 1.25, 0.14, 0x8a78bc, 0.04);
  letters(zR, wild.slice(1,4), 11.45, 0.5, 0.68, 1.1, 0.2, 0x292a30, 0.03);

  // Dusty industrial glazing. The photos show an almost blind wall: these openings are
  // inferred to meet the game's glass requirement, and placed clear of the main graffiti.
  const old = {vidrio: 0x3c4549, marco: 0x5c554b, grosor: 0.05, saliente: 0.04};
  ventana('frente', 4.5, 5.2, 4.2, 5.3, 0.265, {...old, nx: 2, ny: 3});
  ventana('frente', 4.65, 5.45, 0.3, 2.45, 0.245, {...old, nx: 2, ny: 4});
  ventana('frente', 8.2, 9.3, 2.95, 5.2, 0.05, {...old, nx: 3, ny: 4});
  ventana('frente', 9.6, 10.95, 2.95, 4.75, 2.55, {...old, nx: 4, ny: 3});
  ventana('frente', 11.75, 13.1, 2.95, 4.75, 2.66, {...old, nx: 4, ny: 3});

  // Raised brick volume at the back
  caja(8.0, 10.3, 0, 6.85, 6.2, 9.0, 'ladrillo', 0xad6b50);
  inclinado(7.9, 10.4, 7.12, 6.05, 6.88, 9.15, 'metal', 0x777069);
  pano('frente', 7.9, 10.4, 6.85, 7.12, 6.12, 'concreto', 0x81786c);
  caja(7.9, 10.4, 6.8, 6.87, 6.1, 9.1, 'concreto', 0x81786c);
  ventana('frente', 8.15, 9.1, 5.55, 6.7, 6.2, {...old, nx: 2, ny: 2});
  ventana('frente', 9.2, 10.15, 5.55, 6.7, 6.2, {...old, nx: 2, ny: 2});
}
