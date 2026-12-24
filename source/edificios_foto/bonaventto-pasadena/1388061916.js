export const medidas = { ancho: 21.2, fondo: 9.0, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6e8, SM = 0xeceeef, FR = 0xf1f2f3, AL = 0xc9cdd0, DK = 0x353b3e;
  const ROOF = 0xa9aaa6, GR = 0x8d9091, WIRE = 0x74797c, IRON = 0x2f3234;
  const XH = 4.9, XR = 21.2, AP = 15.5, YB = 5.0, ZB = 8.8, R = 0.2, TH = 0.32;
  const top = x => 6.7 - 0.127 * Math.abs(x - AP);

  // front wall skin with real openings [x0,x1,y0,y1]
  function muro(xa, xb, h, ops){
    const xs = [xa, xb];
    ops.forEach(o => { xs.push(o[0], o[1]); });
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++){
      const a = xs[i], b = xs[i + 1];
      if (b - a < 0.005) continue;
      const m = (a + b) / 2;
      const c = ops.filter(o => o[0] < m && o[1] > m).sort((p, q) => p[2] - q[2]);
      let y = 0;
      c.forEach(o => {
        if (o[2] - y > 0.005) caja(a, b, y, o[2], 0, R, 'concreto', W);
        y = o[3];
      });
      if (h - y > 0.005) caja(a, b, y, h, 0, R, 'concreto', W);
    }
  }

  // thin ring in the xy plane
  function aro(cx, cy, r, g, z, n, col){
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, q = r - g;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z],
           [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'metal', col);
    }
  }

  // ---------- openings ----------
  const G1 = [9.85, 12.3, 0, 2.65], G2 = [12.7, 15.3, 0, 2.65], D = [15.65, 16.65, 0, 2.65];
  const V1 = [5.9, 7.95, 1.1, 2.65], V2 = [17.8, 20.5, 1.1, 2.65];
  const U1 = [6.05, 8.05, 3.8, 4.92], U2 = [9.35, 11.15, 3.8, 4.92];
  const U3 = [12.55, 14.95, 3.8, 4.95], U4 = [15.9, 18.1, 3.85, 5.0];
  const LG = [0.8, 3.4, 0, 2.5], LP = [3.65, 4.6, 0, 2.5];

  // ---------- main gabled house ----------
  muro(XH, XR, YB, [G1, G2, D, V1, V2, U1, U2, U3, U4]);
  [[XH, 9.1, ZB], [9.1, 14.9, 5.6], [14.9, AP, ZB], [AP, XR, ZB]].forEach(b => {
    const a = b[0], c = b[1], z = b[2], ta = top(a), tc = top(c);
    caja(a, c, 0, YB, R, z, 'concreto', W);
    cuad([a, YB, 0], [c, YB, 0], [c, tc - 0.02, 0], [a, ta - 0.02, 0], 'concreto', W);
    cuad([a, YB, z], [c, YB, z], [c, tc, z], [a, ta, z], 'concreto', W);
    pano('izq', 0, z, YB, ta, a, 'concreto', W);
    pano('der', 0, z, YB, tc, c, 'concreto', W);
    cuad([a, ta, -0.3], [c, tc, -0.3], [c, tc, z], [a, ta, z], 'concreto', ROOF);
  });
  // sloping white fascia, soffit and thin capping
  [[XH, AP], [AP, XR]].forEach(s => {
    const a = s[0], b = s[1], ta = top(a), tb = top(b);
    cuad([a, ta - TH, -0.3], [b, tb - TH, -0.3], [b, tb, -0.3], [a, ta, -0.3], 'liso', SM);
    cuad([a, ta - TH, -0.3], [b, tb - TH, -0.3], [b, tb - TH, 0], [a, ta - TH, 0], 'liso', 0xd3d6d8);
    cuad([a, ta - 0.05, -0.33], [b, tb - 0.05, -0.33], [b, tb + 0.02, -0.33], [a, ta + 0.02, -0.33], 'concreto', 0xb9bbb9);
    cuad([a, ta + 0.02, -0.33], [b, tb + 0.02, -0.33], [b, tb + 0.02, -0.12], [a, ta + 0.02, -0.12], 'concreto', 0xb9bbb9);
    cuad([a, ta - 0.05, -0.33], [b, tb - 0.05, -0.33], [b, tb - 0.05, -0.3], [a, ta - 0.05, -0.3], 'concreto', GR);
  });
  pano('izq', -0.3, 0, top(XH) - TH, top(XH), XH, 'liso', SM);
  pano('der', -0.3, 0, top(XR) - TH, top(XR), XR, 'liso', SM);

  // ---------- windows ----------
  function alfeizar(o){
    caja(o[0] - 0.12, o[1] + 0.12, o[2] - 0.1, o[2], -0.12, R, 'liso', SM);
  }
  function vent(o, cortes, vidrio){
    const w = o[1] - o[0];
    for (let i = 0; i < cortes.length - 1; i++)
      ventana('frente', o[0] + w * cortes[i], o[0] + w * cortes[i + 1], o[2], o[3], R,
        {vidrio: vidrio, marco: AL, grosor: 0.045, saliente: 0.07});
    alfeizar(o);
  }
  vent(U1, [0, 0.25, 0.5, 0.75, 1], 0x8b8a84);
  vent(U2, [0, 0.25, 0.5, 0.75, 1], 0xa0a6a7);
  vent(U3, [0, 0.26, 0.51, 0.76, 1], 0xadb3b4);
  vent(U4, [0, 0.24, 0.73, 1], 0x7f878c);
  vent(V1, [0, 0.25, 0.75, 1], 0x87918f);
  // open casement of the upper right window
  {
    const x0 = 17.51, x1 = 18.0, z0 = 0.14, z1 = -0.16, y0 = 3.9, y1 = 4.96;
    const P = (t, y) => [x0 + (x1 - x0) * t, y, z0 + (z1 - z0) * t];
    cuad(P(0.08, y0 + 0.04), P(0.92, y0 + 0.04), P(0.92, y1 - 0.04), P(0.08, y1 - 0.04), 'vidrio', 0x8d969b);
    cuad(P(0, y0), P(0.09, y0), P(0.09, y1), P(0, y1), 'metal', AL);
    cuad(P(0.91, y0), P(1, y0), P(1, y1), P(0.91, y1), 'metal', AL);
    cuad(P(0, y0), P(1, y0), P(1, y0 + 0.045), P(0, y0 + 0.045), 'metal', AL);
    cuad(P(0, y1 - 0.045), P(1, y1 - 0.045), P(1, y1), P(0, y1), 'metal', AL);
    caja(x0 - 0.03, x0 + 0.02, y0, y1, 0.1, R, 'metal', AL);
  }
  // big ground floor window: side lights with upper vents
  {
    const o = V2, w = o[1] - o[0], a = o[0] + w * 0.2, b = o[0] + w * 0.77, ym = 2.1;
    const op = {vidrio: 0x7f8d91, marco: AL, grosor: 0.05, saliente: 0.08};
    ventana('frente', a, b, o[2], o[3], R, op);
    [[o[0], a], [b, o[1]]].forEach(s => {
      ventana('frente', s[0], s[1], o[2], ym, R, op);
      ventana('frente', s[0], s[1], ym, o[3], R, op);
    });
    alfeizar(o);
  }

  // ---------- slatted metal garage doors ----------
  function garaje(o, hojas, n, nt, yt, medio, cortina){
    const x0 = o[0], x1 = o[1], h = o[3], f = 0.06;
    pano('frente', x0, x1, 0.5, h, 0.19, 'vidrio', DK);
    if (cortina){
      const l = (x1 - x0) / 3;
      pano('frente', x0, x0 + l, 0.5, 1.3, 0.18, 'liso', 0xb9c2b0);
      pano('frente', x0 + l, x0 + 2 * l, 0.5, 1.2, 0.18, 'liso', 0xb4c4c8);
      cuad([x0 + 2 * l, 0.5, 0.18], [x1, 0.5, 0.18], [x1, 1.15, 0.18], [x0 + 2 * l, 1.4, 0.18], 'liso', 0xcfc29c);
    }
    caja(x0, x0 + f, 0, h, 0.05, R, 'metal', FR);
    caja(x1 - f, x1, 0, h, 0.05, R, 'metal', FR);
    caja(x0 + f, x1 - f, h - 0.05, h, 0.05, R, 'metal', FR);
    caja(x0 + f, x1 - f, yt - 0.05, yt + 0.04, 0.05, R, 'metal', FR);
    const ta = x0 + f, tw = x1 - x0 - 2 * f;
    for (let i = 1; i < nt; i++){
      const c = ta + tw * i / nt;
      caja(c - 0.025, c + 0.025, yt + 0.04, h - 0.05, 0.09, 0.15, 'metal', FR);
    }
    const lw = tw / hojas;
    for (let k = 0; k < hojas; k++){
      const a = ta + k * lw + 0.008, b = ta + (k + 1) * lw - 0.008, m = 0.075, yh = yt - 0.05;
      caja(a, a + m, 0.03, yh, 0.07, R, 'metal', FR);
      caja(b - m, b, 0.03, yh, 0.07, R, 'metal', FR);
      caja(a + m, b - m, yh - 0.08, yh, 0.07, R, 'metal', FR);
      caja(a + m, b - m, 0.03, 0.55, 0.12, R, 'metal', 0xe3e5e6);
      if (medio) caja(a + m, b - m, 1.28, 1.34, 0.1, R, 'metal', FR);
      for (let i = 1; i <= n; i++){
        const c = a + m + (b - a - 2 * m) * i / (n + 1);
        caja(c - 0.024, c + 0.024, 0.1, yh - 0.08, 0.08, 0.14, 'metal', FR);
      }
    }
    const lx = ta + lw * (hojas - 1) - 0.05;
    caja(lx - 0.025, lx + 0.025, 1.2, 1.26, 0.04, 0.08, 'metal', 0x6d7072);
  }
  garaje(G1, 3, 5, 15, 2.1, true, false);
  garaje(G2, 3, 5, 15, 2.1, false, true);

  // ---------- entrance door with iron gate ----------
  {
    const x0 = D[0], x1 = D[1];
    pano('frente', x0, x1, 0, 2.12, 0.19, 'liso', 0xd9dbda);
    pano('frente', x0, x1, 2.12, 2.65, 0.19, 'vidrio', 0x272c2f);
    for (let i = 1; i < 5; i++){
      const c = x0 + i * 0.2;
      caja(c - 0.025, c + 0.025, 2.12, 2.65, 0.15, R, 'liso', FR);
    }
    caja(x0, x0 + 0.05, 0, 2.65, 0.03, R, 'metal', FR);
    caja(x1 - 0.05, x1, 0, 2.65, 0.03, R, 'metal', FR);
    caja(x0 + 0.05, x1 - 0.05, 2.6, 2.65, 0.03, R, 'metal', FR);
    caja(x0 + 0.05, x1 - 0.05, 2.12, 2.17, 0.03, 0.09, 'metal', FR);
    caja(x0 + 0.05, x1 - 0.05, 1.98, 2.01, 0.03, 0.09, 'metal', FR);
    caja(x0 + 0.05, x1 - 0.05, 0.04, 0.1, 0.03, 0.09, 'metal', FR);
    caja(x0 + 0.05, x1 - 0.05, 0.95, 1.25, 0.03, 0.08, 'metal', FR);
    for (let i = 1; i <= 8; i++){
      const c = x0 + 0.05 + 0.9 * i / 9;
      caja(c - 0.009, c + 0.009, 0.1, 2.6, 0.05, 0.07, 'metal', FR);
    }
    for (let i = 0; i < 4; i++) aro(x0 + 0.17 + i * 0.22, 2.065, 0.057, 0.014, 0.045, 10, FR);
    caja(x1 - 0.16, x1 - 0.11, 1.07, 1.13, 0.0, 0.03, 'metal', 0x555a5c);
    caja(x1 - 0.13, x1 - 0.06, 1.5, 1.66, 0.12, R, 'metal', 0x55595b);
  }

  // ---------- facade details ----------
  caja(16.02, 16.28, 2.82, 2.93, -0.02, 0, 'metal', 0x1f4a3c);
  aviso('frente', 16.03, 16.27, 2.83, 2.92, -0.025, '104C 41', {fondo: 0x1f4a3c, tinta: 0xf2f4f2});
  caja(14.4, 14.66, 3.1, 3.27, -0.015, 0, 'liso', 0xf3f4f4);
  caja(16.76, 16.86, 2.98, 3.03, -0.1, 0, 'metal', IRON);
  caja(17.0, 17.012, 2.85, 3.75, -0.012, 0, 'liso', 0x9a9d9f);
  caja(XH, 9.8, 0, 0.14, -0.02, 0, 'liso', 0x8f4a3a);
  caja(9.3, 9.6, 0.3, 0.75, -0.03, 0, 'metal', 0xc3c6c6);
  rejilla(9.32, 9.58, 0.32, 0.73, 2, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, -0.035, 'metal', 0x858a8c);
  }, {margenX: 0.03, margenY: 0.03});

  // satellite dish on the left slope
  {
    const cx = 7.85, cy = 6.12, z = -0.22, r = 0.3, n = 12;
    caja(8.0, 8.04, top(8.02) - 0.1, 6.12, -0.2, -0.16, 'metal', GR);
    caja(7.8, 8.04, 6.08, 6.12, -0.22, -0.16, 'metal', GR);
    for (let i = 0; i < n; i += 2){
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z - 0.06];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'metal', 0x7c8285);
    }
    caja(cx - 0.012, cx + 0.012, cy - 0.012, cy + 0.012, -0.5, z, 'metal', GR);
  }

  // ---------- low one-storey wing on the left ----------
  const HL = 3.3;
  muro(0, XH, HL, [LG, LP]);
  caja(0, XH, 0, HL - 0.15, R, ZB, 'concreto', W);
  techo(0.15, XH, R, ZB - 0.15, HL - 0.14, 'concreto', 0x9d9d98);
  caja(0, 0.15, HL - 0.15, HL, R, ZB, 'concreto', W);
  caja(0.15, XH, HL - 0.15, HL, ZB - 0.15, ZB, 'concreto', W);
  caja(0, XH, HL, HL + 0.07, -0.05, 0.25, 'concreto', 0xc4c6c5);
  garaje(LG, 2, 6, 14, 1.98, false, false);
  // pedestrian gate
  {
    const x0 = LP[0], x1 = LP[1];
    pano('frente', x0, x1, 0, 2.5, 0.19, 'vidrio', 0x4a5051);
    caja(x0, x0 + 0.06, 0, 2.5, 0.05, R, 'metal', FR);
    caja(x1 - 0.06, x1, 0, 2.5, 0.05, R, 'metal', FR);
    [[0.03, 0.5], [1.05, 1.15], [1.95, 2.04], [2.44, 2.5]].forEach(s =>
      caja(x0 + 0.06, x1 - 0.06, s[0], s[1], 0.08, R, 'metal', FR));
    for (let i = 1; i <= 6; i++){
      const c = x0 + 0.06 + (x1 - x0 - 0.12) * i / 7;
      caja(c - 0.018, c + 0.018, 0.5, 2.44, 0.09, 0.14, 'metal', FR);
    }
  }
  // security spikes and razor wire
  {
    const y = HL + 0.07;
    caja(0.03, XH, y, y + 0.04, 0.08, 0.12, 'metal', IRON);
    caja(0.03, XH, y + 0.24, y + 0.255, 0.09, 0.105, 'metal', WIRE);
    for (let i = 0; i < 20; i++){
      const x = 0.12 + i * 0.245;
      caja(x - 0.01, x + 0.01, y, y + 0.27, 0.09, 0.11, 'metal', IRON);
      cuad([x - 0.012, y + 0.26, 0.1], [x + 0.012, y + 0.26, 0.1],
           [x + 0.085, y + 0.42, 0.04], [x + 0.065, y + 0.42, 0.04], 'metal', IRON);
    }
    for (let i = 0; i < 15; i++) aro(0.31 + i * 0.305, y + 0.28, 0.25, 0.014, 0.1 + (i % 2) * 0.012, 12, WIRE);
    // camera pole
    caja(0.22, 0.27, y, y + 0.72, 0.1, 0.15, 'metal', IRON);
    cuad([0.22, y + 0.68, 0.12], [0.27, y + 0.64, 0.12], [0.45, y + 0.92, 0.12], [0.4, y + 0.95, 0.12], 'metal', IRON);
    caja(0.36, 0.72, y + 0.9, y + 0.94, 0.02, 0.22, 'metal', IRON);
    caja(0.36, 0.52, y + 0.94, y + 1.08, 0.04, 0.2, 'metal', 0x8a8b78);
    caja(0.55, 0.62, y + 0.83, y + 0.9, -0.12, 0.1, 'liso', FR);
    caja(0.7, 0.88, y + 0.89, y + 0.96, 0.02, 0.09, 'liso', FR);
  }

  // ---------- back (inferred) ----------
  const bk = {vidrio: 0x7f8a8e, marco: AL, grosor: 0.05, saliente: 0.05, nx: 3};
  ventana('fondo', 5.9, 8.0, 3.8, 4.85, ZB, bk);
  ventana('fondo', 5.9, 8.0, 1.1, 2.4, ZB, bk);
  ventana('fondo', 10.2, 13.8, 3.8, 4.9, 5.6, {vidrio: 0x7f8a8e, marco: AL, grosor: 0.05, saliente: 0.05, nx: 4});
  ventana('fondo', 10.2, 11.9, 1.1, 2.4, 5.6, bk);
  ventana('fondo', 12.6, 13.6, 0.05, 2.4, 5.6, {vidrio: 0x6f7a7e, marco: FR, grosor: 0.07, saliente: 0.05, ny: 2});
  ventana('fondo', 15.7, 17.6, 3.8, 4.9, ZB, bk);
  ventana('fondo', 18.5, 20.4, 3.8, 4.9, ZB, bk);
  ventana('fondo', 15.7, 17.6, 1.1, 2.4, ZB, bk);
  ventana('fondo', 18.5, 20.4, 1.1, 2.4, ZB, bk);
  ventana('fondo', 1.2, 3.2, 1.1, 2.4, ZB, bk);
}
