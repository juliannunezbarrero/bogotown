export const medidas = { ancho: 47.7, fondo: 19.1, alto: 35.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9ebed, W2 = 0xf4f5f5, SH = 0xcdd2d6, GL = 0x36434a, VERDE = 0x93a676, VERDE2 = 0x889c6c;
  const SP = 0x41676a, SP2 = 0x345659, OSC = 0x2b3336, BR = 0x7a6248, PL = 0xc9c9c4;
  const CZ = 9.55, EAVE = 16, RIDGE = 22.5;

  const tri = (a, b, c, m, col) => {
    const q = [(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2];
    cuad(q, b, c, a, m, col);
  };
  // wall frames: (a along wall, y, d outward) -> point
  const marcoCara = (cara, p) => {
    if (cara === 'frente') return (a, y, d) => [a, y, p - d];
    if (cara === 'fondo') return (a, y, d) => [a, y, p + d];
    if (cara === 'izq') return (a, y, d) => [p - d, y, a];
    return (a, y, d) => [p + d, y, a];
  };
  // arch profile from right springing to left springing
  const perfil = (c, hw, ys, yt, punta) => {
    const r = [], N = 5;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      if (punta) {
        const th = t * Math.PI / 3;
        r.push([-hw + 2*hw*Math.cos(th), ys + (yt-ys)*Math.sin(th)/Math.sin(Math.PI/3)]);
      } else {
        const th = t * Math.PI / 2;
        r.push([hw*Math.cos(th), ys + (yt-ys)*Math.sin(th)]);
      }
    }
    const out = r.map(q => [c + q[0], q[1]]);
    for (let i = N - 1; i >= 0; i--) out.push([c - r[i][0], r[i][1]]);
    return out;
  };
  const cabeza = (F, c, hw, ys, yt, d, mat, col, punta) => {
    const q = perfil(c, hw, ys, yt, punta);
    for (let i = 0; i < q.length - 1; i++)
      tri(F(q[i][0], q[i][1], d), F(q[i+1][0], q[i+1][1], d), F(c, ys, d), mat, col);
  };
  const anillo = (F, c, hw, y0, ys, yt, g, d, col, punta) => {
    const a = perfil(c, hw, ys, yt, punta), b = perfil(c, hw + g, ys, yt + g*1.4, punta);
    a.unshift([c + hw, y0]); b.unshift([c + hw + g, y0]);
    a.push([c - hw, y0]); b.push([c - hw - g, y0]);
    for (let i = 0; i < a.length - 1; i++) {
      cuad(F(a[i][0],a[i][1],d), F(b[i][0],b[i][1],d), F(b[i+1][0],b[i+1][1],d), F(a[i+1][0],a[i+1][1],d), 'liso', col);
      cuad(F(b[i][0],b[i][1],0), F(b[i][0],b[i][1],d), F(b[i+1][0],b[i+1][1],d), F(b[i+1][0],b[i+1][1],0), 'liso', SH);
      cuad(F(a[i][0],a[i][1],0), F(a[i][0],a[i][1],d), F(a[i+1][0],a[i+1][1],d), F(a[i+1][0],a[i+1][1],0), 'liso', SH);
    }
  };
  const ojiva = (cara, c, hw, y0, ys, yt, p, nx, ny) => {
    const F = marcoCara(cara, p);
    ventana(cara, c - hw, c + hw, y0, ys, p, {vidrio: GL, marco: PL, grosor: 0.06, saliente: 0.06, nx: nx, ny: ny});
    cabeza(F, c, hw, ys, yt, 0.04, 'vidrio', GL, true);
    if (nx > 1) cuad(F(c-0.04,ys,0.07), F(c+0.04,ys,0.07), F(c+0.04,yt-0.15,0.07), F(c-0.04,yt-0.15,0.07), 'liso', PL);
    anillo(F, c, hw, y0, ys, yt, 0.2, 0.16, W2, true);
    cuad(F(c-hw-0.3,y0-0.18,0.18), F(c+hw+0.3,y0-0.18,0.18), F(c+hw+0.3,y0,0.18), F(c-hw-0.3,y0,0.18), 'liso', W2);
    cuad(F(c-hw-0.3,y0,0), F(c+hw+0.3,y0,0), F(c+hw+0.3,y0,0.18), F(c-hw-0.3,y0,0.18), 'liso', W2);
  };
  const puerta = (cara, c, hw, ys, yt, p, punta) => {
    const F = marcoCara(cara, p);
    cuad(F(c-hw,0,0.04), F(c+hw,0,0.04), F(c+hw,ys,0.04), F(c-hw,ys,0.04), 'liso', 0x3a2418);
    cabeza(F, c, hw, ys, yt, 0.04, 'liso', 0x9a5a32, punta);
    for (const s of [-0.5, 0.5])
      cuad(F(c+s*hw-hw*0.36,0.3,0.07), F(c+s*hw+hw*0.36,0.3,0.07), F(c+s*hw+hw*0.36,ys-0.2,0.07), F(c+s*hw-hw*0.36,ys-0.2,0.07), 'liso', 0x53331f);
    anillo(F, c, hw, 0, ys, yt, 0.2, 0.18, W2, punta);
  };
  // relief panel with diamond lattice
  const celosia = (cara, a0, a1, y0, y1, p, n) => {
    const F = marcoCara(cara, p), g = 0.09;
    pano(cara, a0, a1, y0, y1, cara === 'frente' || cara === 'izq' ? p - 0.03 : p + 0.03, 'liso', SH);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const l = a0 + i*w, r = l + w;
      cuad(F(l,y0,0.08), F(l+g*1.5,y0,0.08), F(r,y1,0.08), F(r-g*1.5,y1,0.08), 'liso', W2);
      cuad(F(r-g*1.5,y0,0.09), F(r,y0,0.09), F(l+g*1.5,y1,0.09), F(l,y1,0.09), 'liso', W2);
    }
    for (const y of [y0 - 0.1, y1])
      cuad(F(a0-0.1,y,0.1), F(a1+0.1,y,0.1), F(a1+0.1,y+0.1,0.1), F(a0-0.1,y+0.1,0.1), 'liso', W2);
  };

  // ---------- NAVE ----------
  const X0 = 8, XT = 41.2, N0 = 1.8, N1 = 17.3;
  caja(X0, XT, 0, EAVE, N0, N1, 'liso', W);
  caja(X0, XT, EAVE - 0.45, EAVE, N0 - 0.2, N1 + 0.2, 'liso', W2);
  const yR = z => EAVE + (RIDGE - EAVE) * (z - N0) / (CZ - N0);
  const filas = 14;
  for (let i = 0; i < filas; i++) {
    const za = (N0 - 0.35) + (CZ - N0 + 0.35) * i / filas, zb = (N0 - 0.35) + (CZ - N0 + 0.35) * (i+1) / filas;
    const col = i % 2 ? VERDE : VERDE2;
    inclinado(X0, XT, yR(za), za, yR(zb), zb, 'liso', col);
    inclinado(X0, XT, yR(za), 2*CZ - za, yR(zb), 2*CZ - zb, 'liso', col);
  }
  caja(X0, 46.5, RIDGE - 0.12, RIDGE + 0.12, CZ - 0.15, CZ + 0.15, 'liso', 0x7c8f62);
  tri([XT, EAVE, N0], [XT, EAVE, N1], [XT, RIDGE, CZ], 'liso', W);

  // side aisles with green lean-to roofs
  const A0 = 0.5, A1 = 18.6, YA = 8.4, YB = 9.6;
  caja(X0, XT, 0, YA, A0, N0, 'liso', W);
  caja(X0, XT, 0, YA, N1, A1, 'liso', W);
  inclinado(X0, XT, YA, A0 - 0.12, YB, N0, 'liso', VERDE);
  inclinado(X0, XT, YA, A1 + 0.12, YB, N1, 'liso', VERDE);
  caja(X0, XT, YA - 0.25, YA, A0 - 0.12, A0, 'liso', W2);
  caja(X0, XT, YA - 0.25, YA, A1, A1 + 0.12, 'liso', W2);
  caja(X0, 28.7, 0, 0.5, A0 - 0.08, A0, 'liso', SH);
  caja(31.3, XT, 0, 0.5, A0 - 0.08, A0, 'liso', SH);

  // clerestory lancets: mostly hidden by trees in the photos, so their number is inferred;
  // drawn somewhat wider than the visible one to give the street side enough glass
  for (let i = 0; i < 10; i++) {
    const x = 9.7 + i * 3.3;
    ojiva('frente', x, 1.05, 10.0, 13.4, 15.2, N0, 2, 6);
    ojiva('fondo', x, 1.05, 10.0, 13.4, 15.2, N1, 1, 5);
  }
  puerta('frente', 30, 0.9, 2.9, 3.8, A0, false);
  caja(28.8, 31.2, 0, 0.12, A0 - 0.5, A0, 'concreto', 0xb5afa3);

  // ---------- APSE (left end) ----------
  const bajo = [[8,A0],[5.9,1.0],[1.9,4.7],[0.5,10.3],[2.4,15.4],[6.3,A1],[8,A1]];
  const alto = [[8,N0],[6.6,2.3],[3.4,5.4],[2.3,10.0],[3.8,14.2],[7,N1],[8,N1]];
  for (let i = 0; i < 6; i++) {
    const a = bajo[i], b = bajo[i+1], c = alto[i], d = alto[i+1];
    cuad([a[0],0,a[1]], [b[0],0,b[1]], [b[0],YA,b[1]], [a[0],YA,a[1]], 'liso', W);
    cuad([a[0],YA,a[1]], [b[0],YA,b[1]], [d[0],YB,d[1]], [c[0],YB,c[1]], 'liso', VERDE);
    cuad([c[0],YA,c[1]], [d[0],YA,d[1]], [d[0],EAVE,d[1]], [c[0],EAVE,c[1]], 'liso', W);
    tri([c[0],EAVE,c[1]], [d[0],EAVE,d[1]], [8,RIDGE,CZ], 'liso', i % 2 ? VERDE : VERDE2);
    const dx = d[0]-c[0], dz = d[1]-c[1], L = Math.sqrt(dx*dx + dz*dz);
    if (L > 3) {
      const ux = dx/L, uz = dz/L;
      const F = (s, y, o) => [c[0] + ux*s - uz*o, y, c[1] + uz*s + ux*o];
      // outward normal must point away from the apse centre
      const t = F(L/2, 0, 1), m = F(L/2, 0, 0);
      const e = (t[0]-8)*(t[0]-8)+(t[2]-CZ)*(t[2]-CZ) > (m[0]-8)*(m[0]-8)+(m[2]-CZ)*(m[2]-CZ) ? 1 : -1;
      const G = (s, y, o) => F(s, y, o*e);
      cuad(G(L/2-0.7,10.3,0.05), G(L/2+0.7,10.3,0.05), G(L/2+0.7,13.2,0.05), G(L/2-0.7,13.2,0.05), 'vidrio', GL);
      cabeza(G, L/2, 0.7, 13.2, 14.6, 0.05, 'vidrio', GL, true);
      anillo(G, L/2, 0.7, 10.3, 13.2, 14.6, 0.2, 0.15, W2, true);
      cuad(G(0,EAVE-0.45,0.1), G(L,EAVE-0.45,0.1), G(L,EAVE,0.1), G(0,EAVE,0.1), 'liso', W2);
    }
  }

  // ---------- CENTRAL FACADE BETWEEN THE TOWERS (right side street) ----------
  const C0 = 6.4, C1 = 12.7, XF = 46.5, yC = yR(C0);
  caja(XT, XF, 0, yC, C0, C1, 'liso', W);
  tri([XF, yC, C0], [XF, yC, C1], [XF, RIDGE, CZ], 'liso', W);
  inclinado(XT, XF + 0.1, yC, C0, RIDGE, CZ, 'liso', VERDE);
  inclinado(XT, XF + 0.1, yC, C1, RIDGE, CZ, 'liso', VERDE);
  puerta('der', CZ, 1.5, 3.6, 5.9, XF, true);
  anillo(marcoCara('der', XF), CZ, 1.8, 0, 3.6, 6.4, 0.3, 0.32, W, true);
  ojiva('der', CZ, 1.5, 9.4, 13.4, 16, XF, 4, 6);
  caja(XF, XF + 0.25, 7.6, 7.9, C0, C1, 'liso', W2);
  caja(XF, XF + 0.25, 17.8, 18.1, C0, C1, 'liso', W2);
  caja(XF, 47.2, 0, 0.15, C0 + 0.8, C1 - 0.8, 'concreto', 0xb5afa3);

  // ---------- TWIN TOWERS ----------
  const T0 = 41.2, T1 = 46.9, TX = (T0 + T1) / 2, TOP = 19.3;
  const torre = (z0, z1, cara) => {
    const cz = (z0 + z1) / 2, pz = cara === 'frente' ? z0 : z1;
    caja(T0, T1, 0, TOP, z0, z1, 'liso', W);
    // stepped corner buttresses
    for (const nivel of [[0, 6.2, 1.15, 0.36], [6.2, 10.1, 1.0, 0.27], [10.1, 17, 0.8, 0.17]]) {
      const [ya, yb, w, s] = nivel;
      for (const x of [T0 - s, T1 + s - w]) for (const z of [z0 - s, z1 + s - w])
        caja(x, x + w, ya, yb, z, z + w, 'liso', W);
    }
    caja(T0 - 0.38, T1 + 0.4, 0, 0.55, z0 - 0.4, z1 + 0.4, 'liso', SH);
    for (const q of [[6.2, 0.4], [10.1, 0.3], [16.9, 0.26], [19.05, 0.34]])
      caja(T0 - q[1], T1 + q[1], q[0], q[0] + 0.24, z0 - q[1], z1 + q[1], 'liso', W2);

    celosia(cara, TX - 1.6, TX + 1.6, 8.7, 9.7, pz, 4);
    celosia('der', cz - 1.6, cz + 1.6, 8.7, 9.7, T1, 4);
    ojiva(cara, TX, 1.1, 11.1, 13.6, 15.3, pz, 2, 4);
    ojiva('der', cz, 1.1, 11.1, 13.6, 15.3, T1, 2, 4);
    anillo(marcoCara(cara, pz), TX, 1.35, 13.4, 13.7, 15.9, 0.16, 0.22, W2, true);
    anillo(marcoCara('der', T1), cz, 1.35, 13.4, 13.7, 15.9, 0.16, 0.22, W2, true);
    celosia(cara, TX - 2.4, TX + 2.4, 17.5, 18.7, pz, 5);
    celosia('der', cz - 2.4, cz + 2.4, 17.5, 18.7, T1, 5);
    celosia('izq', cz - 2.4, cz + 2.4, 17.5, 18.7, T0, 5);

    // corner pinnacles
    for (const x of [T0 + 0.35, T1 - 0.35]) for (const z of [z0 + 0.35, z1 - 0.35]) {
      const h = 0.4;
      caja(x - h, x + h, TOP, 20.5, z - h, z + h, 'liso', W2);
      const b = [[x-h,20.5,z-h],[x+h,20.5,z-h],[x+h,20.5,z+h],[x-h,20.5,z+h]];
      for (let i = 0; i < 4; i++) tri(b[i], b[(i+1)%4], [x, 21.5, z], 'liso', W2);
    }

    // octagonal belfry
    const v = (i, r, y) => {
      const t = Math.PI/8 + i*Math.PI/4;
      return [TX + r*Math.cos(t), y, cz + r*Math.sin(t)];
    };
    const mix = (a, b, t, y, k) => [
      TX + (a[0] + (b[0]-a[0])*t - TX)*k, y, cz + (a[2] + (b[2]-a[2])*t - cz)*k];
    const B0 = TOP, B1 = 22.2, RB = 2.6;
    for (let i = 0; i < 8; i++) {
      const a = v(i, RB, 0), b = v(i+1, RB, 0);
      cuad(v(i,RB,B0), v(i+1,RB,B0), v(i+1,RB,B1), v(i,RB,B1), 'liso', W);
      cuad(mix(a,b,0.2,B0+0.4,1.015), mix(a,b,0.8,B0+0.4,1.015), mix(a,b,0.8,B1,1.015), mix(a,b,0.2,B1,1.015), 'liso', OSC);
      for (let k = 0; k < 6; k++) {
        const y = B0 + 0.55 + k*0.38;
        cuad(mix(a,b,0.2,y,1.05), mix(a,b,0.8,y,1.05), mix(a,b,0.8,y+0.17,1.02), mix(a,b,0.2,y+0.17,1.02), 'liso', 0x74807f);
      }
      caja(a[0]-0.24, a[0]+0.24, B0, B1 + 0.1, a[2]-0.24, a[2]+0.24, 'liso', W2);
    }

    // spire with flared skirt, gablets and crockets
    const R0 = 2.95, R1 = 2.1, R2 = 0.07, Y0 = 22.1, Y1 = 24.3, Y2 = 34.2;
    for (let i = 0; i < 8; i++) {
      cuad(v(i,R0,Y0), v(i+1,R0,Y0), v(i+1,R1,Y1), v(i,R1,Y1), 'liso', SP2);
      cuad(v(i,R1,Y1), v(i+1,R1,Y1), v(i+1,R2,Y2), v(i,R2,Y2), 'liso', i % 2 ? SP : 0x3c6063);
      tri(v(i,R0,Y0), v(i+1,R0,Y0), [TX, Y0, cz], 'liso', SP2);
      const a = v(i,R0,0), b = v(i+1,R0,0);
      const pico = mix(a, b, 0.5, Y1, 1.0), atras = mix(a, b, 0.5, Y1 + 0.1, 0.66);
      tri(v(i,R0,Y0), v(i+1,R0,Y0), pico, 'liso', SP);
      tri(v(i,R0,Y0), pico, atras, 'liso', SP2);
      tri(v(i+1,R0,Y0), pico, atras, 'liso', SP2);
      for (let k = 0; k < 10; k++) {
        const t = (k + 0.5) / 10.5, r = R1 + (R2 - R1)*t, y = Y1 + (Y2 - Y1)*t, q = v(i, r, y), s = 0.1 - 0.04*t;
        caja(q[0]-s, q[0]+s, y-s, y+s, q[2]-s, q[2]+s, 'liso', SP2);
      }
    }
    // cross
    caja(TX-0.05, TX+0.05, Y2-0.3, 35.75, cz-0.05, cz+0.05, 'metal', 0x4a5557);
    caja(TX-0.05, TX+0.05, 35.15, 35.27, cz-0.4, cz+0.4, 'metal', 0x4a5557);
    caja(TX-0.4, TX+0.4, 35.15, 35.27, cz-0.05, cz+0.05, 'metal', 0x4a5557);
  };
  torre(0.5, 6.4, 'frente');
  torre(12.7, 18.6, 'fondo');

  // bronze plaques at the foot of the street tower
  caja(42.5, 44.3, 0.8, 2.3, 0.42, 0.5, 'liso', SH);
  pano('frente', 42.62, 44.18, 0.92, 2.18, 0.4, 'metal', BR);
  caja(44.75, 45.45, 1.1, 2.1, 0.42, 0.5, 'liso', SH);
  pano('frente', 44.83, 45.37, 1.18, 2.02, 0.4, 'metal', 0x6d7474);
  caja(46.9, 46.98, 0.8, 2.4, 2.5, 4.4, 'liso', SH);
  pano('der', 2.62, 4.28, 0.92, 2.28, 47.0, 'metal', BR);
}
