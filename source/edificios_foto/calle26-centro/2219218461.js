export const medidas = { ancho: 9.8, fondo: 26.4, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, ZB = 26.2, SEAM = 3.65;
  const AZUL = 0x1d3a66, AZUL2 = 0x24568c, NOCHE = 0x1c2440, ORO = 0xb99a4a, BLANCO = 0xc9cad0;
  const LAD = 0x94684f, LAD2 = 0xa87a5e, NEGRO = 0x1d1c1e;
  const h = x => 4.3 + 0.9 * x / W; // roof line rises to the right

  // ---------- low front building ----------
  caja(0, W, 0, SEAM, 0, ZB, 'concreto', AZUL);
  cuad([0,SEAM,0],[W,SEAM,0],[W,h(W),0],[0,h(0),0],'concreto',0x1b3158);
  cuad([0,SEAM,ZB],[W,SEAM,ZB],[W,h(W),ZB],[0,h(0),ZB],'ladrillo',LAD);
  pano('izq', 0, ZB, SEAM, h(0), 0, 'ladrillo', LAD);
  pano('der', 0, ZB, SEAM, h(W), W, 'ladrillo', LAD);
  // party walls and back in bare brick
  cuad([0.004,0,ZB+0.01],[W-0.004,0,ZB+0.01],[W-0.004,SEAM,ZB+0.01],[0.004,SEAM,ZB+0.01],'ladrillo',LAD);

  // corrugated sheet roof, sloping sideways
  const n = 44, z0 = -0.22, z1 = 26.3;
  for (let i = 0; i < n; i++) {
    const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
    const c = i % 7 === 3 ? 0x7d6a5c : (i % 2 ? 0x77777a : 0x66666a);
    cuad([0,h(0)+0.06,a],[W,h(W)+0.06,a],[W,h(W)+0.06,b],[0,h(0)+0.06,b],'metal',c);
  }
  // dark eave: fascia and soffit
  cuad([0,h(0)-0.12,z0],[W,h(W)-0.12,z0],[W,h(W)+0.06,z0],[0,h(0)+0.06,z0],'metal',NEGRO);
  cuad([0,h(0)-0.12,z0],[W,h(W)-0.12,z0],[W,h(W)-0.12,0],[0,h(0)-0.12,0],'metal',NEGRO);
  cuad([0,h(0)-0.05,z1],[W,h(W)-0.05,z1],[W,h(W)+0.06,z1],[0,h(0)+0.06,z1],'metal',NEGRO);
  for (const x of [0, W]) {
    cuad([x,h(x)-0.12,z0],[x,h(x)-0.12,0],[x,h(x)+0.06,0],[x,h(x)+0.06,z0],'metal',NEGRO);
    cuad([x,h(x)-0.02,0],[x,h(x)-0.02,z1],[x,h(x)+0.06,z1],[x,h(x)+0.06,0],'metal',NEGRO);
  }

  // ---------- mural background ----------
  const F = -0.012;
  cuad([1.4,SEAM,F],[4.3,SEAM,F],[3.1,0.3,F],[3.0,0.3,F],'liso',AZUL2);
  pano('frente', 4.7, 8.0, 0, SEAM, -0.006, 'liso', 0x1e2f56);
  pano('frente', 8.0, W, 0, SEAM, -0.006, 'liso', NOCHE);
  pano('frente', 0, W, 0, 0.12, -0.009, 'concreto', 0x23262f);
  // paint drips on the upper band
  for (let i = 0; i < 46; i++) {
    const x = 0.1 + i * 0.21, l = 0.15 + ((i * 7) % 5) * 0.08;
    const top = h(x) - 0.12;
    pano('frente', x, x + 0.07, top - l, top, -0.008, 'liso', i % 3 ? 0x141d33 : 0x2b5a8c);
  }
  // block joints
  for (const y of [0.95, 1.85, 2.75]) pano('frente', 0, W, y, y + 0.02, -0.014, 'liso', 0x16233f);
  // projecting horizontal ledge
  caja(0, W, SEAM - 0.03, SEAM + 0.03, -0.045, 0, 'concreto', 0x1a2744);

  // ---------- calligraphic letters ----------
  const P = -0.02, Q = -0.03;
  // trapezoid letter stroke: bottom edge [bl,br] at y0, top edge [tl,tr] at y1
  function trazo(bl, br, tl, tr, y0, y1, color, tinta, seed) {
    cuad([bl,y0,P],[br,y0,P],[tr,y1,P],[tl,y1,P],'liso',color);
    const filas = Math.max(1, Math.round((y1 - y0) / 0.3));
    const dy = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      const ya = y0 + j * dy + 0.035, yb = y0 + (j + 1) * dy - 0.035;
      const L = y => bl + (tl - bl) * (y - y0) / (y1 - y0);
      const R = y => br + (tr - br) * (y - y0) / (y1 - y0);
      const nx = Math.max(1, Math.round((R(ya) - L(ya)) / 0.19));
      const X = (t, y) => L(y) + (R(y) - L(y)) * Math.min(0.98, Math.max(0.02, t));
      for (let i = 0; i < nx; i++) {
        const k = (i * 7 + j * 11 + i * j * 3 + seed) % 5;
        const t = (i + 0.25) / nx, g = 0.3 / nx;
        const d = (k - 2) * 0.2 / nx;
        const ym = k === 1 ? ya + (yb - ya) * 0.35 : ya;
        const yt = k === 3 ? yb - (yb - ya) * 0.3 : yb;
        cuad([X(t - d, ym),ym,Q],[X(t - d + g, ym),ym,Q],[X(t + d + g, yt),yt,Q],[X(t + d, yt),yt,Q],'liso',tinta);
        if (k % 2 === 0) {
          const yc = k === 0 ? ya : yb - 0.05;
          cuad([X(t, yc),yc,Q],[X(t + 0.75 / nx, yc),yc,Q],[X(t + 0.75 / nx, yc + 0.05),yc + 0.05,Q],[X(t, yc + 0.05),yc + 0.05,Q],'liso',tinta);
        }
      }
    }
  }
  const TV = 0x2b3340, TI = 0x3a4056;
  // V
  trazo(0.1, 1.0, 0.05, 0.85, 1.2, 3.0, ORO, TV, 2);
  trazo(1.5, 3.1, 0.05, 1.4, 0.12, 4.12, ORO, TV, 0);
  trazo(3.1, 4.65, 4.25, 5.9, 0.12, 4.5, ORO, TV, 1);
  // I
  trazo(6.1, 7.5, 6.1, 7.5, 0.3, 4.66, BLANCO, TI, 3);
  trazo(5.3, 8.2, 5.75, 7.85, 0.08, 0.3, BLANCO, TI, 1);
  // D (its bowl continues on the neighbouring wall)
  trazo(9.15, 9.78, 9.15, 9.78, 0.55, 4.55, ORO, TV, 4);
  cuad([8.75,0.55,P],[9.15,0.55,P],[9.15,0.8,P],[8.75,0.62,P],'liso',ORO);
  cuad([8.75,4.48,P],[9.15,4.3,P],[9.15,4.55,P],[8.75,4.55,P],'liso',ORO);
  // small white tag
  for (let i = 0; i < 5; i++) {
    const x = 8.32 + i * 0.09, y = 1.55 + (i % 2) * 0.06;
    cuad([x,y,P],[x+0.03,y,P],[x+0.09,y+0.2,P],[x+0.06,y+0.2,P],'liso',0x7a86a6);
  }

  // ---------- rear brick tower ----------
  const TX = 7.3, TZ = 12, TF = 20, TH = 11.2;
  caja(TX, W, 0, TH, TZ, TF, 'ladrillo', LAD);
  caja(TX, W, TH, TH + 0.12, TZ - 0.12, TF + 0.12, 'concreto', 0x6e665f);
  caja(TX + 0.3, W - 0.3, TH + 0.12, 11.5, TZ + 0.4, TF - 0.4, 'metal', 0x77736e);
  // lighter pier and concrete floor bands
  caja(TX, TX + 0.8, 4.9, TH, TZ - 0.06, TZ, 'ladrillo', LAD2);
  for (const y of [6.75, 9.4]) {
    caja(TX + 0.8, W, y, y + 0.18, TZ - 0.04, TZ, 'concreto', 0x8f857a);
    pano('izq', TZ, TF, y, y + 0.18, TX - 0.01, 'concreto', 0x8f857a);
    pano('fondo', TX, W, y, y + 0.18, TF + 0.01, 'concreto', 0x8f857a);
  }
  const V = { vidrio: 0x3c4850, marco: 0x4a4744, nx: 2, ny: 2 };
  ventana('frente', 8.25, 9.65, 5.4, 6.55, TZ, V);
  ventana('frente', 8.25, 9.65, 7.3, 9.1, TZ, V);
  ventana('frente', 8.25, 9.65, 9.75, 10.95, TZ, V);
  for (const y of [5.6, 7.9, 9.8]) {
    ventana('fondo', 7.9, 9.2, y, y + 1.1, TF, { vidrio: 0x3c4850, marco: 0xb8b8b4, nx: 2 });
  }

  // ---------- back of the low building ----------
  ventana('fondo', 1.2, 2.8, 1.2, 2.5, ZB + 0.01, { vidrio: 0x3c4850, marco: 0x5a5a5a, nx: 2 });
  ventana('fondo', 6.6, 8.2, 1.2, 2.5, ZB + 0.01, { vidrio: 0x3c4850, marco: 0x5a5a5a, nx: 2 });
  caja(4.3, 5.3, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x4a4f55);
}
