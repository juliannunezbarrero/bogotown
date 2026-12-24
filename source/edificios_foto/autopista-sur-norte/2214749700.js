export const medidas = { ancho: 46, fondo: 38, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = [0xa5a49e, 0xa09f99, 0xaaa9a3, 0x9c9c97];
  const JUNTA = 0x858580, FRANJA = 0xa3a8ae, FRANJA_OSC = 0x858b92;
  const AZUL = 0x2b3d78, CLARO = 0xe6e4dc, VIDRIO = 0x2c3840, MARCO = 0x55595c;
  const H = 9.6, YF = 8.3, YR = 9.25, INS = 0.35;

  // Outline: back-left -> front -> back-right, with softened front corners
  let borde = [[8.8,38],[8.8,33],[0,13.1],[0.2,7.6],[2.9,2.8],[7.7,0],
               [38.6,0],[43.3,2.8],[46,7.5],[46,12.9],[36.7,33],[36.7,38]];
  const suavizar = (pts, corte) => {
    const n = pts.length, r = [pts[0], pts[1]];
    for (let i = 2; i < n - 2; i++) {
      const p = pts[i];
      for (const q of [pts[i-1], pts[i+1]]) {
        const l = Math.hypot(q[0]-p[0], q[1]-p[1]);
        const t = Math.min(0.25, corte / l);
        r.push([p[0] + (q[0]-p[0])*t, p[1] + (q[1]-p[1])*t]);
      }
    }
    r.push(pts[n-2], pts[n-1]);
    return r;
  };
  borde = suavizar(suavizar(borde, 0.9), 0.4);
  const N = borde.length;

  const normal = (a, b) => {
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]);
    return [(b[1]-a[1])/l, -(b[0]-a[0])/l];
  };
  const meter = (pts, d) => pts.map((p, i) => {
    const n1 = normal(pts[(i+N-1)%N], p), n2 = normal(p, pts[(i+1)%N]);
    const k = d / (1 + n1[0]*n2[0] + n1[1]*n2[1]);
    return [p[0] - (n1[0]+n2[0])*k, p[1] - (n1[1]+n2[1])*k];
  });
  const muro = meter(borde, INS);
  const dentro = meter(borde, 0.3);

  // Vertical rectangle on a segment a-b, between distances s0 and s1
  const placa = (a, b, s0, s1, y0, y1, sale, mat, col) => {
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]);
    const n = normal(a, b), ux = (b[0]-a[0])/l, uz = (b[1]-a[1])/l;
    const p = (s, y) => [a[0]+ux*s+n[0]*sale, y, a[1]+uz*s+n[1]*sale];
    cuad(p(s0,y0), p(s1,y0), p(s1,y1), p(s0,y1), mat, col);
  };

  // Solid core
  caja(9.3, 36.2, 0, 9.2, 0.6, 37.4, 'concreto', MURO[0]);

  // Curved concrete wall, panel by panel, with joints
  const filas = [0, 2.3, 4.3, 6.3, YF + 0.1];
  let acum = 0;
  for (let i = 0; i < N; i++) {
    const a = muro[i], b = muro[(i+1)%N];
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]);
    const k = Math.max(1, Math.round(l / 2.4));
    for (let c = 0; c < k; c++) {
      const s0 = l*c/k, s1 = l*(c+1)/k;
      for (let f = 0; f < 4; f++) {
        placa(a, b, s0, s1, filas[f], filas[f+1], 0, 'concreto', MURO[(i*3 + c*5 + f*7 + c*f) % 4]);
      }
      acum += s1 - s0;
      if (acum > 1.9 && l > 0.1) {
        placa(a, b, s1 - 0.035, s1, 0, YF, 0.012, 'liso', JUNTA);
        acum = 0;
      }
    }
    for (let f = 1; f < 4; f++) placa(a, b, 0, l, filas[f]-0.015, filas[f]+0.015, 0.012, 'liso', JUNTA);
  }

  // Projecting metal fascia, soffit, coping and inner parapet
  acum = 0;
  for (let i = 0; i < N; i++) {
    const j = (i+1)%N, a = borde[i], b = borde[j], c = muro[i], d = muro[j];
    const e = dentro[i], g = dentro[j];
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]);
    placa(a, b, 0, l, YF, H, 0, 'liso', FRANJA);
    cuad([a[0],YF,a[1]], [b[0],YF,b[1]], [d[0],YF,d[1]], [c[0],YF,c[1]], 'liso', 0x6d7174);
    cuad([a[0],H,a[1]], [b[0],H,b[1]], [g[0],H,g[1]], [e[0],H,e[1]], 'metal', 0xb4b8bc);
    cuad([e[0],YR-0.05,e[1]], [g[0],YR-0.05,g[1]], [g[0],H,g[1]], [e[0],H,e[1]], 'liso', FRANJA_OSC);
    placa(a, b, 0, l, YF, YF + 0.07, 0.01, 'liso', FRANJA_OSC);
    const k = Math.max(1, Math.round(l / 3));
    for (let q = 0; q < k; q++) {
      acum += l / k;
      if (acum > 2.4) {
        const s = l*(q+1)/k;
        placa(a, b, s - 0.025, s, YF, H, 0.01, 'liso', FRANJA_OSC);
        acum = 0;
      }
    }
  }

  // Roof: strips between the left and right halves of the outline
  for (let i = 0; i < N/2 - 1; i++) {
    const a = dentro[i], b = dentro[i+1], c = dentro[N-2-i], d = dentro[N-1-i];
    cuad([a[0],YR,a[1]], [b[0],YR,b[1]], [c[0],YR,c[1]], [d[0],YR,d[1]], 'metal', 0x8f9498);
  }
  for (let x = 10; x < 36; x += 1.6) {
    caja(x, x + 0.06, YR - 0.05, YR + 0.07, 1, 37.2, 'metal', 0x858a8e);
  }

  // Low window strip on the front, mostly hidden by the hedge in the photos
  const ZF = INS;
  for (let i = 0; i < 8; i++) {
    const x = 10.72 + i*3;
    ventana('frente', x + 0.25, x + 2.75, 0.5, 2.1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  }

  // Low windows on the two long oblique side walls
  for (let i = 0; i < N; i++) {
    const a = muro[i], b = muro[(i+1)%N];
    const l = Math.hypot(b[0]-a[0], b[1]-a[1]);
    if (l < 15 || Math.abs(b[1]-a[1]) < 5) continue;
    const n = Math.floor((l - 2) / 3), ini = (l - n*3) / 2;
    for (let q = 0; q < n; q++) {
      const s = ini + q*3;
      placa(a, b, s + 0.25, s + 2.75, 0.5, 2.1, 0.03, 'liso', MARCO);
      for (let m = 0; m < 3; m++) {
        placa(a, b, s + 0.32 + m*0.8, s + 1.07 + m*0.8, 0.57, 2.03, 0.05, 'vidrio', VIDRIO);
      }
    }
  }

  // Small high opening on the left curve
  let mejor = 0, dist = 1e9;
  for (let i = 0; i < N - 1; i++) {
    const a = muro[i], b = muro[i+1];
    const q = Math.hypot((a[0]+b[0])/2 - 1.8, (a[1]+b[1])/2 - 5.3);
    if (q < dist) { dist = q; mejor = i; }
  }
  {
    const a = muro[mejor], b = muro[mejor+1];
    const m = Math.hypot(b[0]-a[0], b[1]-a[1]) / 2;
    placa(a, b, m - 0.4, m + 0.4, 4.6, 5.7, 0.03, 'liso', 0x7b7c78);
    placa(a, b, m - 0.32, m + 0.32, 4.68, 5.62, 0.05, 'liso', 0xb9b9b2);
  }

  // Downpipes, short spouts and surface conduit
  caja(25.64, 25.8, 0, YF, ZF - 0.16, ZF + 0.02, 'liso', 0xd9dad7);
  caja(26.1, 26.26, 7.75, YF, ZF - 0.16, ZF + 0.02, 'liso', 0xd9dad7);
  caja(22.1, 22.26, 7.75, YF, ZF - 0.16, ZF + 0.02, 'liso', 0xd9dad7);
  caja(9.4, 25.64, 4.66, 4.7, ZF - 0.04, ZF + 0.02, 'metal', 0x73736f);

  // Lettering on the fascia
  aviso('frente', 25.8, 37.2, 8.52, 9.42, -0.03, 'COLEGIO TERESIANO - TEL. 601 9156065', {fondo: FRANJA, tinta: AZUL});

  // School crest
  const escudo = (cx, w, y0, ym, y1, z, col) => {
    cuad([cx-w,ym,z], [cx+w,ym,z], [cx+w*0.88,y1,z], [cx-w*0.88,y1,z], 'liso', col);
    const yq = y0 + (ym - y0)*0.4;
    cuad([cx-w*0.68,yq,z], [cx+w*0.68,yq,z], [cx+w,ym,z], [cx-w,ym,z], 'liso', col);
    cuad([cx-0.04,y0,z], [cx+0.04,y0,z], [cx+w*0.68,yq,z], [cx-w*0.68,yq,z], 'liso', col);
  };
  const EX = 31.75;
  caja(EX - 0.4, EX + 0.4, 5.5, 6.7, ZF - 0.07, ZF + 0.02, 'liso', CLARO);
  escudo(EX, 0.76, 4.75, 5.8, 6.85, ZF - 0.08, CLARO);
  escudo(EX, 0.68, 4.86, 5.82, 6.77, ZF - 0.10, 0x3d5488);
  escudo(EX, 0.56, 5.03, 5.84, 6.65, ZF - 0.12, 0xd3d6d8);
  // crest crown points
  for (const dx of [-0.42, 0, 0.42]) {
    cuad([EX+dx-0.17,6.8,ZF-0.09], [EX+dx+0.17,6.8,ZF-0.09], [EX+dx+0.04,7.06,ZF-0.09], [EX+dx-0.04,7.06,ZF-0.09], 'liso', 0x3d5488);
  }
  // blue chevron and small emblems
  const ZE = ZF - 0.14;
  cuad([EX-0.5,5.62,ZE], [EX-0.5,5.8,ZE], [EX,6.34,ZE], [EX,6.12,ZE], 'liso', AZUL);
  cuad([EX+0.5,5.62,ZE], [EX+0.5,5.8,ZE], [EX,6.34,ZE], [EX,6.12,ZE], 'liso', AZUL);
  for (const [dx, y] of [[-0.3,6.38],[0.3,6.38],[0,5.5]]) {
    cuad([EX+dx-0.1,y,ZE], [EX+dx,y-0.12,ZE], [EX+dx+0.1,y,ZE], [EX+dx,y+0.12,ZE], 'liso', AZUL);
  }
  // interlaced monogram overlapping the crest on its left
  const trazo = (x0, y0, x1, y1) => {
    cuad([x0,y0,ZE-0.02], [x0+0.09,y0,ZE-0.02], [x1+0.09,y1,ZE-0.02], [x1,y1,ZE-0.02], 'liso', 0xe1e3e4);
  };
  trazo(EX-0.95, 5.25, EX-0.5, 6.05);
  trazo(EX-0.5, 5.2, EX-0.85, 6.0);
  trazo(EX-0.7, 5.05, EX-0.25, 5.75);

  // Name beside the crest
  aviso('frente', 32.85, 37.1, 6.3, 6.85, ZF - 0.04, 'COLEGIO TERESIANO', {fondo: MURO[0], tinta: 0xefebdf});
  aviso('frente', 34.1, 35.9, 5.82, 6.26, ZF - 0.04, 'BOGOTÁ', {fondo: MURO[0], tinta: AZUL});
  caja(32.75, 37.15, 5.27, 5.75, ZF - 0.07, ZF + 0.02, 'liso', 0xd2d1ca);
  aviso('frente', 32.8, 37.1, 5.3, 5.72, ZF - 0.09, 'Compañía de Santa Teresa de Jesús', {fondo: 0xd2d1ca, tinta: 0x3e4658});

  // Rear: inferred service doors and high windows
  const ZB = 38 - INS;
  caja(20.6, 25, 0, 3, ZB - 0.1, ZB + 0.08, 'metal', 0x5d6468);
  pano('fondo', 20.75, 22.75, 0.05, 2.88, ZB + 0.1, 'metal', 0x79828a);
  pano('fondo', 22.85, 24.85, 0.05, 2.88, ZB + 0.1, 'metal', 0x79828a);
  caja(20.2, 25.4, 3.05, 3.2, ZB - 0.1, 37.98, 'concreto', 0x8f8f8a);
  for (const x of [10.5, 14, 17, 26.4, 29.5, 33]) {
    ventana('fondo', x, x + 2.4, 5, 6.1, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  }
}
