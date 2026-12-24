export const medidas = { ancho: 10.4, fondo: 18.6, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORADO = 0x54267f, MORADO_OSC = 0x34184f, JUNTA = 0x8d6fae;
  const BLANCO = 0xe6e8ea, VIDRIO = 0x151e2b, NEGRO = 0x15171b, LADO = 0x34383e;
  const PANEL = 0xc6d0cc, MURO = 0xb9bab6, ACERO = 0xa9adb0;
  const H = 15.5, ZG = 0.6, ZB = 18.5;

  // Curved profiles: [height, x]
  const aleta = [[0,0.75],[1.3,1.5],[2.4,2.17],[3.5,2.63],[4.55,3.04],[5.65,3.35],[6.7,3.58],[7.8,3.73],
    [8.9,3.8],[10,3.83],[11.1,3.7],[12.2,3.42],[13.3,3.0],[14.3,2.45],[15.4,1.7],[16.5,0.98],[18.3,0.25]];
  const borde = [[0,6.9],[1.2,7.4],[1.6,7.6],[2.2,7.8],[2.6,8.1],[3.2,8.7],[3.8,8.9],[4.5,9.15],[5.6,9.5],
    [6.7,9.8],[7.8,10.03],[8.9,10.22],[10,10.34],[11.7,10.4],[13.7,10.37],[15.5,10.2]];
  const en = (t, y) => {
    if (y <= t[0][0]) return t[0][1];
    for (let i = 1; i < t.length; i++) {
      if (y <= t[i][0]) {
        const a = t[i-1], b = t[i];
        return a[1] + (b[1]-a[1]) * (y-a[0]) / (b[0]-a[0]);
      }
    }
    return t[t.length-1][1];
  };
  const F = y => en(aleta, y), R = y => en(borde, y);

  // ---- Solid core and recessed ground-floor volume ----
  caja(0.03, 6.88, 0, H - 0.03, 0.7, ZB - 0.05, 'liso', MURO);
  caja(6.8, 9.1, 4.5, H - 0.03, 0.7, ZB - 0.05, 'liso', LADO);
  caja(6.7, 8.9, 0, 3.75, 2.5, ZB, 'liso', 0x24272c);

  // ---- Curved body: glass front, right side, back ----
  const N = 31;
  for (let i = 0; i < N; i++) {
    const y0 = H*i/N, y1 = H*(i+1)/N, r0 = R(y0), r1 = R(y1);
    cuad([0,y0,ZG],[r0,y0,ZG],[r1,y1,ZG],[0,y1,ZG], 'vidrio', VIDRIO);
    cuad([r0,y0,ZG],[r0,y0,ZB],[r1,y1,ZB],[r1,y1,ZG], 'liso', LADO);
    cuad([0,y0,ZB],[r0,y0,ZB],[r1,y1,ZB],[0,y1,ZB], 'liso', MURO);
  }
  // left party wall
  pano('izq', ZG, ZB, 0, H, 0, 'concreto', 0xc4c5c1);

  // fine vertical joints of the curtain wall
  for (const x of [4.3, 6.2, 8.1]) caja(x, x+0.04, 3.1, H, ZG-0.04, ZG+0.02, 'metal', 0x303844);

  // ---- White horizontal louvres ----
  const NL = 24, L0 = 3.05, L1 = 15.42;
  for (let i = 0; i <= NL; i++) {
    const y = L0 + (L1-L0)*i/NL;
    caja(F(y)+0.06, R(y), y-0.06, y+0.06, 0.35, ZG+0.02, 'metal', BLANCO);
  }
  // ground-floor louvres, on both sides of the entrance
  for (const y of [0.35, 0.9, 1.45, 2.0, 2.55]) {
    caja(F(y)+0.06, 5.1, y-0.05, y+0.05, 0.4, ZG+0.02, 'metal', BLANCO);
    if (y > 0.8) caja(6.75, R(y), y-0.05, y+0.05, 0.4, ZG+0.02, 'metal', BLANCO);
  }

  // ---- Entrance ----
  caja(5.02, 5.12, 0.1, 3.0, 0.38, ZG+0.02, 'metal', BLANCO);
  caja(6.42, 6.52, 0.1, 3.0, 0.38, ZG+0.02, 'metal', BLANCO);
  caja(6.66, 6.78, 0.1, 3.0, 0.38, ZG+0.02, 'metal', BLANCO);
  ventana('frente', 5.14, 6.4, 0.2, 2.6, 0.58, {vidrio: 0x1d2430, marco: 0x24272b, grosor: 0.06, nx: 2});
  caja(6.2, 6.24, 0.9, 1.9, 0.46, 0.6, 'metal', ACERO);
  aviso('frente', 5.5, 6.05, 2.7, 2.9, 0.56, '103 B - 15', {fondo: 0xe9e6da, tinta: 0x222222});
  caja(5.0, 7.2, 0, 0.2, -0.3, 0.7, 'concreto', 0x3a3b3e);

  // recessed side entrance under the curve
  ventana('frente', 7.85, 8.75, 0.12, 2.35, 2.5, {vidrio: 0x27323d, marco: 0x9a9ea2});
  for (const y of [2.55, 2.95, 3.35]) caja(7.0, 8.9, y-0.04, y+0.04, 2.38, 2.52, 'metal', BLANCO);

  // ---- Purple curved fin ----
  const M = 36, HF = 18.3;
  for (let i = 0; i < M; i++) {
    const y0 = HF*i/M, y1 = HF*(i+1)/M, a = F(y0), b = F(y1);
    cuad([0,y0,0],[a,y0,0],[b,y1,0],[0,y1,0], 'liso', MORADO);
    cuad([a,y0,0],[a,y0,ZG],[b,y1,ZG],[b,y1,0], 'liso', MORADO_OSC);
    if (y0 >= H-0.3) cuad([0,y0,ZG],[a,y0,ZG],[b,y1,ZG],[0,y1,ZG], 'liso', MORADO_OSC);
  }
  for (let y = 1.75; y < 17.5; y += 1.72) {
    caja(0, F(y)-0.02, y-0.012, y+0.012, -0.012, 0.02, 'liso', JUNTA);
  }
  caja(1.75, 1.775, 1.75, 15.2, -0.012, 0.02, 'liso', JUNTA);

  // pale panelled return of the fin, rising above the roof
  caja(0.03, 0.25, 0, HF-0.02, 0.02, 3.2, 'liso', PANEL);
  for (let y = 12.3; y < 18.2; y += 1.45) caja(0, 0.05, y-0.02, y+0.02, 0.02, 3.2, 'metal', 0x8f9997);
  for (const z of [0.02, 1.6, 3.14]) caja(0, 0.05, 11, HF-0.02, z, z+0.05, 'metal', 0x8f9997);

  // ---- Oval logo ----
  const cx = 5.55, cy = 14.1, S = 32, z0 = 0.2, z1 = 0.4;
  const pt = (k, rx, ry, z) => {
    const t = 2*Math.PI*k/S, c = Math.cos(t)*rx, s = Math.sin(t)*ry;
    return [cx + c, cy + s + c*0.06, z];
  };
  for (let k = 0; k < S; k++) {
    cuad(pt(k,1.9,0.97,z0), pt(k+1,1.9,0.97,z0), pt(k+1,1.7,0.79,z0), pt(k,1.7,0.79,z0), 'liso', 0xf4f5f6);
    cuad(pt(k,1.9,0.97,z0), pt(k+1,1.9,0.97,z0), pt(k+1,1.9,0.97,z1), pt(k,1.9,0.97,z1), 'liso', 0xcfd2d5);
    cuad(pt(k,1.7,0.79,z0), pt(k+1,1.7,0.79,z0), pt(k+1,1.7,0.79,z1), pt(k,1.7,0.79,z1), 'liso', 0xcfd2d5);
  }
  caja(4.55, 6.55, 13.56, 14.64, 0.32, 0.5, 'liso', VIDRIO);
  aviso('frente', 4.6, 6.5, 14.1, 14.64, 0.3, 'duvy', {fondo: VIDRIO, tinta: 0xffffff});
  aviso('frente', 4.6, 6.5, 13.56, 14.1, 0.3, 'class', {fondo: VIDRIO, tinta: 0xffffff});
  // PROFESSIONAL sign
  caja(3.65, 7.45, 12.42, 13.0, 0.27, 0.5, 'liso', 0x2a3039);
  aviso('frente', 3.68, 7.42, 12.48, 12.98, 0.25, 'PROFESSIONAL', {fondo: 0x2a3039, tinta: 0xffffff});
  caja(3.62, 7.48, 12.38, 12.47, 0.2, 0.5, 'metal', 0xf0f1f2);
  caja(3.62, 7.48, 12.98, 13.03, 0.2, 0.5, 'metal', 0xf0f1f2);

  // ---- Roof ----
  techo(0, 10.2, ZG, ZB, H, 'concreto', 0x85868a);
  caja(0.25, 10.2, H-0.05, H+0.12, 0.5, 0.75, 'metal', 0x4a4f56);
  caja(9.98, 10.18, H-0.05, H+0.35, 0.75, ZB, 'liso', LADO);
  caja(0, 0.2, H-0.05, H+0.35, 3.2, ZB, 'liso', MURO);
  caja(0.2, 9.98, H-0.05, H+0.35, ZB-0.2, ZB, 'liso', MURO);
  caja(2.2, 5.4, H-0.05, H+1.6, 11, 15, 'liso', MURO);
  caja(2.1, 5.5, H+1.6, H+1.7, 10.9, 15.1, 'concreto', 0x77787a);
  caja(6.8, 8.2, H-0.05, H+0.9, 12, 13.4, 'metal', 0x9b9fa2);

  // ---- Back facade ----
  rejilla(0.8, 8.8, 3.4, 15.2, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x2b3846, marco: 0xd0d2d2, nx: 2});
  }, {margenX: 0.45, margenY: 0.7});
  pano('fondo', 1.2, 2.3, 0, 2.3, ZB+0.03, 'metal', 0x50555a);

  // ---- Front terrace, dark kerb and steel fence ----
  caja(0, 9.6, 0, 0.12, -1.3, 2.55, 'concreto', 0xa3968a);
  caja(0, 7.6, 0, 0.26, -1.42, -1.25, 'liso', 0x2b2b2e);
  for (const x of [0.02, 1.9, 3.8, 5.7, 7.55, 9.5]) {
    caja(x, x+0.06, 0, 2.0, -1.37, -1.31, 'metal', ACERO);
  }
  caja(0.02, 7.6, 1.92, 1.95, -1.35, -1.32, 'metal', ACERO);
  caja(7.55, 9.56, 1.94, 2.0, -1.36, -1.31, 'metal', ACERO);
  caja(7.55, 9.56, 0.12, 0.18, -1.36, -1.31, 'metal', ACERO);
  caja(9.25, 9.29, 0.15, 1.96, -1.36, -1.31, 'metal', ACERO);
  caja(8.2, 8.8, 1.7, 1.96, -1.36, -1.33, 'liso', 0xd9a878);
  aviso('frente', 8.2, 8.8, 1.7, 1.94, -1.38, '103 B - 15', {fondo: 0xe0b184, tinta: 0x7a1f18});
}
