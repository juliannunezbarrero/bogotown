export const medidas = { ancho: 28.3, fondo: 24.8, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e5de, LISO = 0xf3f2ee, SOMBRA = 0xbdb9b1, OSCURO = 0x55524e;
  const MADERA = 0x8a5638, MADERA2 = 0x6b4029, CRUZ = 0x9a5a34, LETRA = 0x6a3f30, ZOCALO = 0x7b5f54;
  const ROOF = 0x9b9a96, PISO = 0xb9b0a2;

  // Oblique plan lines: sign wall (zM) and left smooth wall (zL)
  const zM = x => 12.9 - (x - 4.2) * (12.8 / 24.05);
  const zL = x => 15.7 - (x - 0.5) * (4.5 / 7.9);

  // Oblique wall following line f, thickness t towards the back
  function muro(f, xa, xb, off, t, y0, y1, mat, col){
    const a = f(xa) + off, b = f(xb) + off;
    cuad([xa,y0,a],[xb,y0,b],[xb,y1,b],[xa,y1,a],mat,col);
    cuad([xb,y0,b+t],[xa,y0,a+t],[xa,y1,a+t],[xb,y1,b+t],mat,col);
    cuad([xa,y1,a],[xb,y1,b],[xb,y1,b+t],[xa,y1,a+t],mat,col);
    cuad([xa,y0,a],[xb,y0,b],[xb,y0,b+t],[xa,y0,a+t],mat,col);
    cuad([xa,y0,a+t],[xa,y0,a],[xa,y1,a],[xa,y1,a+t],mat,col);
    cuad([xb,y0,b],[xb,y0,b+t],[xb,y1,b+t],[xb,y1,b],mat,col);
  }

  // ---------- Tall left block ----------
  caja(0.5, 8.4, 0, 10.2, 15.7, 24.05, 'ladrillo', BLANCO);
  cuad([0.5,0,15.7],[8.4,0,11.2],[8.4,10.2,11.2],[0.5,10.2,15.7],'liso',LISO);
  cuad([0.5,10.2,15.7],[8.4,10.2,11.2],[8.4,10.2,15.7],[4.45,10.2,15.7],'concreto',ROOF);
  pano('der', 11.2, 15.7, 8.9, 10.2, 8.4, 'ladrillo', BLANCO);
  muro(zL, 0.5, 8.4, -0.04, 0.25, 10.2, 10.3, 'metal', OSCURO);
  caja(0.46, 0.7, 10.2, 10.3, 15.7, 24.05, 'metal', OSCURO);
  caja(8.2, 8.44, 10.2, 10.3, 11.4, 24.05, 'metal', OSCURO);
  caja(0.7, 8.2, 10.2, 10.3, 23.85, 24.05, 'metal', OSCURO);

  // ---------- Main hall ----------
  caja(8.4, 28.25, 0, 8.95, 13.6, 24.05, 'ladrillo', BLANCO);
  cuad([4.2,8.95,12.95],[28.25,8.95,0.15],[28.25,8.95,13.6],[4.2,8.95,13.6],'concreto',ROOF);
  pano('der', 0.35, 13.6, 0, 8.95, 28.25, 'ladrillo', BLANCO);
  // sign wall: upper part flies over the entrance, right part reaches the ground
  muro(zM, 4.2, 28.25, 0, 0.25, 4.5, 9.3, 'ladrillo', BLANCO);
  muro(zM, 18, 28.25, 0, 0.25, 0, 4.5, 'ladrillo', BLANCO);
  pano('izq', 12.9, 13.62, 4.5, 9.3, 4.2, 'ladrillo', BLANCO);
  // parapets and dark coping
  caja(28.05, 28.25, 8.95, 9.3, 0.45, 24.05, 'ladrillo', BLANCO);
  caja(8.4, 28.05, 8.95, 9.3, 23.85, 24.05, 'ladrillo', BLANCO);
  muro(zM, 4.2, 28.25, -0.04, 0.33, 9.3, 9.38, 'metal', OSCURO);
  caja(28.02, 28.27, 9.3, 9.38, 0.45, 24.05, 'metal', OSCURO);
  caja(8.4, 28.02, 9.3, 9.38, 23.82, 24.05, 'metal', OSCURO);

  // ---------- Recessed entrance ----------
  cuad([4.2,4.5,zM(4.2)],[8.4,4.5,zM(8.4)],[8.4,4.5,11.2],[4.2,4.5,zL(4.2)],'liso',SOMBRA);
  cuad([8.4,4.5,zM(8.4)],[18,4.5,zM(18)],[18,4.5,11.2],[8.4,4.5,11.2],'liso',SOMBRA);
  pano('frente', 8.4, 18, 0, 3.55, 11.2, 'ladrillo', BLANCO);
  pano('frente', 8.4, 18, 3.55, 4.5, 11.2, 'liso', SOMBRA);
  pano('izq', zM(18), 11.2, 0, 4.5, 18, 'ladrillo', BLANCO);
  // glazed transom band in the shade of the overhang
  ventana('frente', 8.5, 17.9, 3.62, 4.44, 11.2, {vidrio: 0x6d716f, marco: 0x8d8a84, grosor: 0.05, saliente: 0.05, nx: 7, ny: 1});

  // steps and landing
  muro(zM, 8.4, 18, 0.0, 0.4, 0, 0.15, 'concreto', PISO);
  muro(zM, 8.4, 18, 0.35, 0.4, 0, 0.30, 'concreto', PISO);
  muro(zM, 8.4, 18, 0.70, 0.4, 0, 0.45, 'concreto', PISO);
  cuad([8.9,0.455,11.2],[18,0.455,zM(18)+0.7],[18,0.455,11.2],[13.45,0.455,11.2],'concreto',PISO);

  // two double wooden doors, each leaf glazed: wood-tinted panes with a dark central figure
  for (const [d0, d1] of [[8.55, 11.25], [15.2, 17.9]]) {
    caja(d0, d1, 0.45, 3.5, 11.08, 11.2, 'liso', MADERA);
    caja(d0, d0+0.1, 0.45, 3.55, 11.0, 11.2, 'liso', MADERA2);
    caja(d1-0.1, d1, 0.45, 3.55, 11.0, 11.2, 'liso', MADERA2);
    caja(d0, d1, 3.45, 3.57, 11.0, 11.2, 'liso', MADERA2);
    const m = (d0 + d1) / 2;
    caja(m-0.025, m+0.025, 0.45, 3.45, 11.04, 11.09, 'liso', 0x3d2519);
    for (const [h0, h1] of [[d0+0.1, m], [m, d1-0.1]]) {
      const a = h0 + 0.05, b = h1 - 0.05;
      ventana('frente', a, b, 0.52, 1.2, 11.08, {vidrio: MADERA, marco: MADERA2, grosor: 0.05, saliente: 0.04});
      ventana('frente', a, b, 1.2, 2.95, 11.08, {vidrio: 0x2f3a40, marco: MADERA2, grosor: 0.05, saliente: 0.04, nx: 1, ny: 2});
      ventana('frente', a, b, 2.95, 3.43, 11.08, {vidrio: MADERA, marco: MADERA2, grosor: 0.05, saliente: 0.04});
    }
    caja(m-0.12, m-0.07, 1.3, 2.1, 10.98, 11.09, 'metal', 0x2e2a27);
    caja(m+0.07, m+0.12, 1.3, 2.1, 10.98, 11.09, 'metal', 0x2e2a27);
  }

  // stair handrails
  for (const x of [11.9, 14.5]) {
    const z = zM(x);
    caja(x-0.025, x+0.025, 0, 1.05, z+0.1, z+0.15, 'metal', 0x3c3a38);
    caja(x-0.025, x+0.025, 0, 1.35, z+1.15, z+1.2, 'metal', 0x3c3a38);
    cuad([x,1.0,z+0.1],[x,1.3,z+1.2],[x,1.36,z+1.2],[x,1.06,z+0.1],'metal',0x3c3a38);
    cuad([x,0.6,z+0.1],[x,0.9,z+1.2],[x,0.94,z+1.2],[x,0.64,z+0.1],'metal',0x3c3a38);
  }

  // low brown plinth
  muro(zM, 18, 28.25, -0.04, 0.1, 0, 0.35, 'ladrillo', ZOCALO);
  muro(zL, 0.5, 8.4, -0.06, 0.1, 0, 0.3, 'ladrillo', ZOCALO);

  // ---------- Lettering, drawn stroke by stroke on the oblique walls ----------
  const F = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.38,.8,.38]],
    B: [[0,0,0,1],[0,1,.85,1],[.85,1,.85,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    E: [[1,1,0,1],[0,1,0,0],[0,0,1,0],[0,.5,.8,.5]],
    G: [[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.45],[1,.45,.55,.45]],
    I: [[.5,0,.5,1]],
    K: [[0,0,0,1],[0,.45,1,1],[.25,.55,1,0]],
    L: [[0,1,0,0],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    T: [[0,1,1,1],[.5,1,.5,0]],
    9: [[1,0,1,1],[1,1,0,1],[0,1,0,.5],[0,.5,1,.5]]
  };
  function texto(f, s, x0, y0, paso, w, h, g, col){
    for (let i = 0; i < s.length; i++) {
      const L = F[s[i]];
      if (!L) continue;
      const ox = x0 + i * paso;
      for (const [u1, v1, u2, v2] of L) {
        let ax = ox+u1*w, ay = y0+v1*h, bx = ox+u2*w, by = y0+v2*h;
        const l = Math.sqrt((bx-ax)*(bx-ax)+(by-ay)*(by-ay));
        const dx = (bx-ax)/l*g/2, dy = (by-ay)/l*g/2;
        ax -= dx; ay -= dy; bx += dx; by += dy;
        const P = (x, y) => [x, y, f(x)-0.04];
        cuad(P(ax-dy,ay+dx), P(bx-dy,by+dx), P(bx+dy,by-dx), P(ax+dy,ay-dx), 'liso', col);
      }
    }
  }
  texto(zM, 'CASA SOBRE LA ROCA', 9.75, 5.85, 0.41, 0.27, 0.55, 0.085, LETRA);
  texto(zM, 'IGLESIA CRISTIANA INTEGRAL', 10.95, 5.3, 0.235, 0.15, 0.26, 0.04, LETRA);
  texto(zL, 'AK 9', 5.4, 3.2, 0.3, 0.18, 0.28, 0.05, 0x4a4543);

  // round logo
  const cx = 9.05, cy = 5.95, R = 0.5, N = 8;
  for (let i = 0; i < N; i++) {
    const t0 = -Math.PI/2 + Math.PI*i/N, t1 = -Math.PI/2 + Math.PI*(i+1)/N;
    const y0 = cy+R*Math.sin(t0), y1 = cy+R*Math.sin(t1);
    const r0 = Math.max(0.02, R*Math.cos(t0)), r1 = Math.max(0.02, R*Math.cos(t1));
    const P = (x, y) => [x, y, zM(x)-0.04];
    cuad(P(cx-r0,y0), P(cx+r0,y0), P(cx+r1,y1), P(cx-r1,y1), 'liso', LETRA);
  }
  {
    const P = (x, y) => [x, y, zM(x)-0.06];
    cuad(P(cx-0.04,cy-0.38), P(cx+0.04,cy-0.38), P(cx+0.04,cy+0.34), P(cx-0.04,cy+0.34), 'liso', BLANCO);
    cuad(P(cx-0.24,cy+0.06), P(cx+0.24,cy+0.06), P(cx+0.24,cy+0.13), P(cx-0.24,cy+0.13), 'liso', BLANCO);
  }

  // small wall lamp to the right of the sign
  muro(zM, 17.75, 17.9, -0.15, 0.17, 6.9, 7.1, 'metal', 0x4a4846);

  // ---------- Large wooden cross at the left corner ----------
  muro(zL, 1.4, 1.8, -0.5, 0.52, 6.5, 13.7, 'liso', CRUZ);
  muro(zL, 0.25, 2.95, -0.48, 0.4, 12.2, 12.62, 'liso', CRUZ);

  // ---------- Back (inferred) ----------
  rejilla(10, 27, 5.8, 7.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.05, {vidrio: 0x5c6d78, marco: 0x4a4a4a, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  caja(12, 13.8, 0, 2.4, 24.05, 24.12, 'metal', 0x77756f);

  // ---------- Roof equipment (inferred) ----------
  caja(20, 22, 8.95, 9.9, 17, 18.6, 'metal', 0xb4b4b0);
  caja(23.2, 24.8, 8.95, 9.8, 17, 18.6, 'metal', 0xa9aaa7);
  for (let i = 0; i < 3; i++)
    caja(11+i*2.6, 12.6+i*2.6, 8.95, 9.2, 15.5, 20.5, 'vidrio', 0x8fa3ad);
}
