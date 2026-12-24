export const medidas = { ancho: 55.2, fondo: 22.7, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674a, BR2 = 0xb27052, BRL = 0x9c5e44, CON = 0xa89c8c, COP = 0x3f3d3b;
  const MAR = 0xa3a8a4, VID = 0x2f393c, TEC = 0x77736c;
  const H = 8.88, HR = 8.5, ZB = 14.5, X0 = 0.1, X1 = 55.1, REC = 0.25;

  // facade rhythm, left to right: p = pier, w = wide windows, s = small, t = tall
  const segs = [
    [1.6,'p'],[5,'w',4],[1.6,'p'],[2,'s'],[3.2,'p'],[2,'t'],[2.4,'p'],
    [6.2,'w',6,1],[3,'p',0,1],[6.2,'w',6],[3,'p'],[6.4,'w',6],[0.7,'p',0,1],
    [2,'t'],[3.4,'p'],[2,'s'],[2.2,'p'],[5,'w',5],[1.3,'p']
  ];
  let total = 0;
  for (const s of segs) total += s[0];
  const k = (X1 - X0) / total;
  const cx = X0 + 30.1 * k;
  // gently convex front: the ends fall back from the street
  const zf = x => 3.4 * Math.pow((x - cx) / 27.6, 2);

  function tramo(xa, xb){
    const za = zf(xa), zb = zf(xb);
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const tx = dx / L, tz = dz / L;
    const P = (s, y, o) => [xa + tx * s + tz * o, y, za + tz * s - tx * o];
    const plano = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0,y0,o), P(s1,y0,o), P(s1,y1,o), P(s0,y1,o), m, c);
    const barra = (s0, s1, y0, y1, o0, o1, m, c) => {
      plano(s0, s1, y0, y1, o1, m, c);
      cuad(P(s0,y1,o0), P(s1,y1,o0), P(s1,y1,o1), P(s0,y1,o1), m, c);
      cuad(P(s0,y0,o0), P(s1,y0,o0), P(s1,y0,o1), P(s0,y0,o1), m, c);
      cuad(P(s0,y0,o0), P(s0,y0,o1), P(s0,y1,o1), P(s0,y1,o0), m, c);
      cuad(P(s1,y0,o0), P(s1,y0,o1), P(s1,y1,o1), P(s1,y1,o0), m, c);
    };
    const vent = (s0, s1, y0, y1, n) => {
      const o = -REC, g = 0.07;
      plano(s0, s1, y0, y1, o + 0.02, 'vidrio', VID);
      barra(s0, s1, y0, y0 + g, o, o + 0.08, 'metal', MAR);
      barra(s0, s1, y1 - g, y1, o, o + 0.08, 'metal', MAR);
      for (let i = 0; i <= n; i++) {
        const c = s0 + g / 2 + (s1 - s0 - g) * i / n;
        barra(c - g / 2, c + g / 2, y0 + g, y1 - g, o, o + 0.07, 'metal', MAR);
      }
    };
    return { P, L, za, zb, plano, barra, vent };
  }

  let x = X0;
  segs.forEach((sg, idx) => {
    const xa = x, xb = x + sg[0] * k;
    x = xb;
    const T = tramo(xa, xb), L = T.L, tipo = sg[1];
    const zc = Math.max(T.za, T.zb) + 0.36;

    // solid body behind this stretch of facade, and its roof edge
    caja(xa, xb, 0, HR, zc, ZB, 'ladrillo', BR);
    techo(xa, xb, zc, ZB, HR + 0.015, 'concreto', TEC);
    cuad(T.P(0,HR,-0.02), T.P(L,HR,-0.02), [xb,HR,zc], [xa,HR,zc], 'concreto', TEC);

    if (tipo === 'p') {
      T.plano(0, L, 0, H, 0, 'ladrillo', BR2);
      T.plano(0, L, 0, 0.45, 0.015, 'concreto', CON);
      if (sg[3]) T.barra(L * 0.5 - 0.04, L * 0.5 + 0.04, 0.3, H, 0, 0.06, 'metal', 0xb9a596);
    } else {
      T.plano(0, L, 0, H, -REC, 'ladrillo', BR);
      T.plano(0, L, 0, 0.45, -REC + 0.015, 'concreto', CON);
      for (const s of [0, L])
        cuad(T.P(s,0,-REC), T.P(s,0,0), T.P(s,H,0), T.P(s,H,-REC), 'ladrillo', BRL);
    }

    if (tipo === 'w') {
      const a = 0.12, b = L - 0.12;
      T.vent(a, b, 4.95, 6.7, sg[2]);
      T.vent(a, b, 1.0, 2.75, sg[2]);
      T.barra(a, b, 4.83, 4.95, -REC, -0.12, 'concreto', CON);
      T.barra(0, L, 3.95, 4.07, -REC, -0.06, 'concreto', CON);
      T.barra(a, b, 0.88, 1.0, -REC, -0.12, 'concreto', CON);
      if (sg[3]) {
        // paper flowers stuck on the classroom glass
        const col = [0xe58f9b, 0xe9a08a, 0xd98a7c, 0xeab3a4, 0xc79ad0, 0xe8bd62];
        const n = sg[2], o = -REC + 0.035;
        for (let i = 0; i < n; i++) {
          const c = a + (b - a) * (i + 0.5) / n, y = 5.72 + (i % 2) * 0.14, r = 0.3, q = 0.2;
          T.plano(c - 0.025, c + 0.025, 5.05, y, o, 'liso', 0x5f8a4c);
          cuad(T.P(c-r,y,o+0.005), T.P(c,y-r,o+0.005), T.P(c+r,y,o+0.005), T.P(c,y+r,o+0.005), 'liso', col[i]);
          T.plano(c - q, c + q, y - q, y + q, o + 0.01, 'liso', col[i]);
          T.plano(c - 0.09, c + 0.09, y - 0.09, y + 0.09, o + 0.018, 'liso', 0xf0d989);
        }
      }
    }
    if (tipo === 't') {
      T.vent(0.08, L - 0.08, 6.65, 8.35, 2);
      T.vent(0.08, L - 0.08, 2.95, 4.6, 2);
      T.barra(0, L, 6.53, 6.65, -REC, -0.08, 'concreto', CON);
      T.barra(0, L, 2.83, 2.95, -REC, -0.08, 'concreto', CON);
    }
    if (tipo === 's') {
      T.vent(0.06, L - 0.06, 7.75, 8.4, 1);
      T.vent(0.06, L - 0.06, 4.05, 4.7, 1);
      T.barra(0, L, 6.35, 6.45, -REC, -0.08, 'concreto', CON);
      T.barra(0, L, 3.93, 4.05, -REC, -0.08, 'concreto', CON);
    }

    // low pale slab with glazed openings at the left stair block
    if (idx >= 3 && idx <= 5) {
      T.barra(0, L, 2.0, 2.25, -REC, 0.35, 'concreto', 0xd4d0c6);
      if (tipo !== 'p') T.vent(0.08, L - 0.08, 0.1, 2.0, 2);
      else {
        T.plano(0.3, L - 0.3, 0.45, 1.95, 0.02, 'vidrio', VID);
        T.barra(L / 2 - 0.04, L / 2 + 0.04, 0.45, 1.95, 0, 0.06, 'metal', MAR);
      }
    }

    // thin dark coping following the curve
    T.barra(0, L, H - 0.02, 9.0, -0.35, 0.06, 'metal', COP);

    // close the building ends
    if (idx === 0)
      cuad([X0,0,T.za], [X0,0,zc], [X0,H,zc], [X0,H,T.za], 'ladrillo', BR);
    if (idx === segs.length - 1)
      cuad([X1,0,T.zb], [X1,0,zc], [X1,H,zc], [X1,H,T.zb], 'ladrillo', BR);
  });

  // rear wing
  const W0 = 17, W1 = 38, ZW = 22.5;
  caja(W0, W1, 0, HR, ZB, ZW, 'ladrillo', BR);
  techo(W0, W1, ZB, ZW, HR + 0.015, 'concreto', TEC);

  // parapets and copings, sides and back
  const pret = (a, b, c, d) => {
    caja(a, b, HR, H, c, d, 'ladrillo', BR);
    caja(a, b, H, 9.0, c, d, 'metal', COP);
  };
  const zi = zf(X0) + 0.3, zd = zf(X1) + 0.3;
  pret(X0, X0 + 0.25, zi, ZB);
  pret(X1 - 0.25, X1, zd, ZB);
  pret(X0 + 0.25, W0, ZB - 0.25, ZB);
  pret(W1, X1 - 0.25, ZB - 0.25, ZB);
  pret(W0, W0 + 0.25, ZB, ZW);
  pret(W1 - 0.25, W1, ZB, ZW);
  pret(W0 + 0.25, W1 - 0.25, ZW - 0.25, ZW);

  const op = (n) => ({ vidrio: VID, marco: MAR, nx: n, ny: 1 });

  // side facades
  for (const [c, p] of [['izq', X0], ['der', X1]]) {
    for (const z of [5.4, 10.2]) {
      ventana(c, z, z + 2.8, 4.95, 6.7, p, op(3));
      ventana(c, z, z + 2.8, 1.0, 2.75, p, op(3));
    }
    pano(c, 4, ZB, 3.95, 4.07, c === 'izq' ? p - 0.02 : p + 0.02, 'concreto', CON);
  }

  // back facades
  const fila = (a, b, n, p) => {
    rejilla(a, b, 0, 1, n, 1, (u0, u1) => {
      const m = (u1 - u0) * 0.15;
      ventana('fondo', u0 + m, u1 - m, 4.95, 6.7, p, op(5));
      ventana('fondo', u0 + m, u1 - m, 1.0, 2.75, p, op(5));
    });
    pano('fondo', a, b, 3.95, 4.07, p + 0.02, 'concreto', CON);
  };
  fila(X0, W0, 2, ZB);
  fila(W0, W1, 3, ZW);
  fila(W1, X1, 2, ZB);
  for (const [c, p] of [['izq', W0], ['der', W1]]) {
    ventana(c, 17, 20, 4.95, 6.7, p, op(3));
    ventana(c, 17, 20, 1.0, 2.75, p, op(3));
  }

  // rooftop brick chimneys and vents
  caja(11.2, 12.2, HR, 10.2, 5.0, 6.0, 'ladrillo', BR2);
  caja(12.2, 13.2, HR, 9.75, 5.0, 6.0, 'ladrillo', BR);
  caja(13.4, 14.1, HR, 10.35, 5.0, 5.8, 'ladrillo', BR2);
  caja(11.1, 12.3, 10.2, 10.3, 4.9, 6.1, 'concreto', CON);
  caja(13.3, 14.2, 10.35, 10.45, 4.9, 5.9, 'concreto', CON);
  caja(23.6, 24.2, HR, 9.5, 3.0, 3.6, 'ladrillo', BR2);
  caja(25.1, 25.7, HR, 9.45, 3.0, 3.6, 'ladrillo', BR2);
  // slim lightning rods
  for (const a of [12.9, 22.8, 25.9, 37.2])
    caja(a, a + 0.04, HR, 10.6, 4.4, 4.44, 'metal', 0x8a8a88);
}
