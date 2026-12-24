export const medidas = { ancho: 11.9, fondo: 32.0, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24272c, NEGRO2 = 0x292d33, NEGRO3 = 0x1f2226, JUNTA = 0x15171a;
  const GRIS = 0xb9bcbd, GRISOSC = 0x7d8285, ACERO = 0xaab5b3, BLANCO = 0xe6e8e8;
  const H = 9.5, YF = 5.9, YT = 3.2, YR = 9.0;

  // ---------- curved street front, as a faceted line ----------
  const V = [[6.0,0.0],[9.5,5.3],[11.1,9.7],[11.9,15.1],[11.4,21.0],[9.2,27.0],[6.0,32.0]];
  const N = V.length - 1;
  const normales = [], largos = [];
  for (let i = 0; i < N; i++) {
    const dx = V[i+1][0] - V[i][0], dz = V[i+1][1] - V[i][1];
    const L = Math.sqrt(dx*dx + dz*dz);
    largos.push(L);
    normales.push([dz/L, -dx/L]);
  }
  // outline moved inwards by d metres
  const anillo = (d) => V.map((v, i) => {
    const a = normales[Math.max(0, i-1)], b = normales[Math.min(N-1, i)];
    let mx = a[0] + b[0], mz = a[1] + b[1];
    const m = Math.sqrt(mx*mx + mz*mz);
    mx /= m; mz /= m;
    const k = d / (mx*b[0] + mz*b[1]);
    return [v[0] - mx*k, v[1] - mz*k];
  });
  const punto = (R, s, t) => [
    R[s][0] + (R[s+1][0] - R[s][0])*t,
    R[s][1] + (R[s+1][1] - R[s][1])*t
  ];
  const muro = (R, s, t0, t1, y0, y1, mat, col) => {
    const a = punto(R, s, t0), b = punto(R, s, t1);
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], mat, col);
  };
  const plano = (R, Q, s, y, mat, col) => {
    cuad([R[s][0],y,R[s][1]], [R[s+1][0],y,R[s+1][1]],
         [Q[s+1][0],y,Q[s+1][1]], [Q[s][0],y,Q[s][1]], mat, col);
  };

  const RF = anillo(0.12);   // black fascia
  const RJ = anillo(0.105);  // panel joints
  const RL = anillo(0.08);   // lettering
  const RB = anillo(0.2);    // transom, outer face
  const RP = anillo(0.25);   // plinth
  const RC = anillo(0.28);   // columns
  const RM = anillo(0.325);  // thin mullions
  const RG = anillo(0.35);   // glass

  // ---------- main volumes ----------
  caja(0.05, 6, 0, 8.9, 3.2, 31.9, 'liso', GRIS);
  caja(0.05, 5.9, YF, 8.9, 0.4, 3.2, 'liso', GRIS);
  caja(0, 0.5, 0, YF, 0.1, 3.2, 'liso', GRIS);
  caja(5.5, 6, 0, YF, 0.1, 3.2, 'liso', GRIS);
  caja(0.5, 5.5, 4.35, YF, 0.12, 3.2, 'liso', NEGRO);
  caja(0, 5.9, YF, H, 0.07, 0.4, 'liso', NEGRO);

  // ---------- "Servicio" front ----------
  const tonos = [NEGRO, NEGRO2, NEGRO3, NEGRO2, NEGRO];
  rejilla(0, 5.9, YF, H, 4, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.055, 'liso', tonos[(i*2 + j) % 5]);
  }, {margenX: 0, margenY: 0});
  for (let i = 1; i < 4; i++) {
    pano('frente', 5.9*i/4 - 0.015, 5.9*i/4 + 0.015, YF, H, 0.04, 'liso', JUNTA);
  }
  for (let j = 1; j < 3; j++) {
    const y = YF + (H - YF)*j/3;
    pano('frente', 0, 5.9, y - 0.015, y + 0.015, 0.04, 'liso', JUNTA);
  }
  // white louvres
  pano('frente', 0.5, 5.5, 5.25, YF, 0.11, 'liso', 0x85898b);
  for (let i = 0; i < 6; i++) {
    const y = 5.27 + i*0.105;
    caja(0.5, 5.5, y, y + 0.065, 0.05, 0.13, 'metal', 0xd9dcdc);
  }
  // sign band and black portal
  caja(0.5, 5.5, 4.35, 5.25, 0.06, 0.13, 'liso', NEGRO3);
  aviso('frente', 1.5, 4.5, 4.42, 5.18, 0.04, 'Servicio', {fondo: NEGRO3, tinta: 0xf2f2f2});
  caja(0.5, 0.74, 0, 4.35, 0.04, 0.4, 'liso', NEGRO3);
  caja(5.26, 5.5, 0, 4.35, 0.04, 0.4, 'liso', NEGRO3);
  // recessed back of the portal: ribbed sheet and showroom glass
  pano('frente', 0.5, 2.2, 0, 4.35, 3.18, 'metal', 0x969b9e);
  for (let i = 0; i < 9; i++) {
    const x = 0.55 + i*0.185;
    caja(x, x + 0.07, 0, 4.35, 3.12, 3.2, 'metal', 0xa7acae);
  }
  ventana('frente', 2.25, 5.45, 0.08, 4.3, 3.2, {vidrio: 0x5f7072, marco: ACERO, nx: 4, ny: 2});
  inclinado(2.25, 5.48, 2.95, 2.1, 3.3, 3.2, 'metal', 0x8d9395);
  caja(2.25, 5.5, 2.88, 2.96, 2.06, 2.14, 'metal', GRISOSC);
  for (const x of [2.3, 5.38]) caja(x, x + 0.08, 0, 2.92, 2.06, 2.14, 'metal', ACERO);
  pano('izq', 0.45, 3.15, 0.1, 4.3, 5.48, 'vidrio', 0x5f7072);

  // ---------- curved showroom ----------
  for (let s = 0; s < N; s++) {
    // plinth
    muro(RP, s, 0, 1, 0, 0.3, 'liso', 0x2b2d2f);
    plano(RP, RG, s, 0.3, 'liso', 0x2b2d2f);
    // glass, with the terracotta strip seen under the transom
    muro(RG, s, 0, 1, 0.3, 2.55, 'vidrio', 0x3c494c);
    muro(RG, s, 0, 1, 2.55, YT, 'vidrio', 0x754936);
    muro(RG, s, 0, 1, YT, YF, 'vidrio', 0x687a7b);
    // fine glass joints
    for (let k = 1; k < 4; k++) {
      const w = 0.018 / largos[s];
      muro(RM, s, k/4 - w, k/4 + w, 0.3, YF, 'metal', 0x7f8b8b);
    }
    muro(RM, s, 0, 1, 0.3, 0.38, 'metal', ACERO);
    muro(RM, s, 0, 1, YF - 0.1, YF, 'metal', 0x596264);
    // steel transom
    muro(RB, s, 0, 1, YT - 0.07, YT + 0.07, 'metal', ACERO);
    plano(RB, RG, s, YT + 0.07, 'metal', ACERO);
    plano(RB, RG, s, YT - 0.07, 'metal', ACERO);
    // soffit under the fascia
    plano(RF, RG, s, YF, 'liso', NEGRO3);
    // fascia panels
    const nc = 4;
    for (let i = 0; i < nc; i++) {
      for (let j = 0; j < 3; j++) {
        muro(RF, s, i/nc, (i+1)/nc, YF + (H-YF)*j/3, YF + (H-YF)*(j+1)/3,
             'liso', tonos[(s*3 + i*2 + j) % 5]);
      }
      const w = 0.014 / largos[s];
      if (i > 0) muro(RJ, s, i/nc - w, i/nc + w, YF, H, 'liso', JUNTA);
    }
    for (let j = 1; j < 3; j++) {
      const y = YF + (H-YF)*j/3;
      muro(RJ, s, 0, 1, y - 0.014, y + 0.014, 'liso', JUNTA);
    }
    // parapet: inner face and coping
    muro(RG, s, 0, 1, YR, H, 'liso', 0x4a4e52);
    plano(RF, RG, s, H, 'metal', 0x34383c);
    // roof deck, up to the curved edge
    cuad([0.05,YR,RF[s][1]], [RF[s][0],YR,RF[s][1]],
         [RF[s+1][0],YR,RF[s+1][1]], [0.05,YR,RF[s+1][1]], 'concreto', 0x8c8e8d);
  }
  // steel columns at every bay line
  for (let i = 0; i <= N; i++) {
    const x = RC[i][0], z = RC[i][1];
    caja(x - 0.09, x + 0.09, 0, YF, z - 0.09, z + 0.09, 'metal', ACERO);
  }

  // ---------- lettering on the curved fascia ----------
  const PLATA = 0xdfe2e3;
  const letra = (s, m0, yb, esc, pts, col) => {
    const q = pts.map(([u, v]) => {
      const p = punto(RL, s, (m0 + u*esc) / largos[s]);
      return [p[0], yb + v*esc, p[1]];
    });
    cuad(q[0], q[1], q[2], q[3], 'liso', col);
  };
  // KIA logo, third bay
  const kia = [
    [[0,0],[0.34,0],[0.34,1],[0,1]],
    [[0.34,0.15],[1.75,1],[1.2,1],[0.34,0.48]],
    [[0.85,0.46],[1.2,0.67],[2.0,0],[1.45,0]],
    [[2.0,0],[2.34,0],[2.34,1],[2.0,1]],
    [[2.34,0],[2.8,0],[3.76,0.78],[3.55,1]],
    [[3.76,0],[4.1,0],[4.1,1],[3.55,1]]
  ];
  for (const p of kia) letra(2, 0.6, 7.2, 1.05, p, PLATA);

  // "Metrokia", fifth bay
  const glifos = [
    [1.05, [[0,0,0,1],[0,1,0.4,0.3],[0.4,0.3,0.8,1],[0.8,1,0.8,0]]],
    [0.75, [[0,0,0,0.7],[0,0.7,0.5,0.7],[0.5,0.7,0.5,0.35],[0.5,0.35,0,0.35],[0,0,0.5,0]]],
    [0.6,  [[0.15,0,0.15,0.95],[0,0.7,0.35,0.7],[0.15,0,0.35,0]]],
    [0.55, [[0,0,0,0.7],[0,0.7,0.3,0.7]]],
    [0.75, [[0,0,0,0.7],[0,0.7,0.5,0.7],[0.5,0.7,0.5,0],[0.5,0,0,0]]],
    [0.7,  [[0,0,0,1],[0,0.3,0.42,0.7],[0.15,0.42,0.45,0]]],
    [0.25, [[0,0,0,0.7],[0,0.9,0,1]]],
    [0.5,  [[0,0.7,0.5,0.7],[0.5,0.7,0.5,0],[0,0.38,0.5,0.38],[0,0,0.5,0],[0,0,0,0.38]]]
  ];
  let cursor = 0;
  for (const [avance, trazos] of glifos) {
    for (const [x0, y0, x1, y1] of trazos) {
      const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx*dx + dy*dy);
      const ux = dx/L*0.065, uy = dy/L*0.065;
      letra(4, 1.75, 7.45, 0.55, [
        [cursor + x0 - ux + uy, y0 - uy - ux],
        [cursor + x1 + ux + uy, y1 + uy - ux],
        [cursor + x1 + ux - uy, y1 + uy + ux],
        [cursor + x0 - ux - uy, y0 - uy + ux]
      ], 0xf2f2f2);
    }
    cursor += avance;
  }

  // ---------- left party wall ----------
  for (let i = 0; i < 6; i++) {
    const z = 3.2 + i*5.65;
    caja(0, 0.1, 0, 8.9, z, z + 0.3, 'concreto', 0xa6a9aa);
  }
  caja(0, 0.25, 8.8, H, 0.4, 31.9, 'liso', 0x4a4e52);

  // ---------- back ----------
  caja(0, 5.9, YF, H, 31.7, 31.93, 'liso', NEGRO);
  caja(0.6, 1.7, 0, 2.3, 31.85, 31.95, 'metal', GRISOSC);
  for (let i = 0; i < 2; i++) {
    ventana('fondo', 2.4 + i*1.7, 3.8 + i*1.7, 3.5, 4.9, 31.9,
            {vidrio: 0x566466, marco: 0x4a4e52, nx: 2});
  }

  // ---------- rooftop equipment, below the parapet ----------
  caja(2.0, 3.6, 8.95, 9.42, 12, 13.4, 'metal', 0xa9adae);
  caja(2.0, 3.6, 8.95, 9.42, 14.2, 15.6, 'metal', 0xa9adae);
  caja(5.2, 6.8, 8.95, 9.35, 20, 21.6, 'metal', 0x9da2a3);
}
