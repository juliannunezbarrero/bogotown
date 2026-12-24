export const medidas = { ancho: 25.7, fondo: 40.5, alto: 31.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb0a493, CON2 = 0xa59a8a, BLANCO = 0xdcdcdd, AZUL = 0x2f56a6, MOVI = 0x1746b8;
  const VID = [0x5f9490, 0x578b88, 0x6a9d98, 0x4f827f], OSC = 0x2c3f41, MET = 0xb9bdbd;
  const Y1 = 3.5, Y2 = 5.4, Y3 = 26.3, Y4 = 28.4, ZB = 26.85;

  // ---------- curved facade: outer envelope, kept inside the lot line ----------
  const V = [[4.0,0.25],[6.4,1.1],[9.4,2.75],[12.4,4.75],[15.3,6.85],[17.9,9.0],[20,11.3],[21.6,13.6],[22.9,16.3],[23.9,19.2],[24.35,22.9]];
  const seg = [];
  for (let i = 0; i < V.length - 1; i++) {
    const dx = V[i+1][0] - V[i][0], dz = V[i+1][1] - V[i][1], l = Math.sqrt(dx*dx + dz*dz);
    seg.push({ l, nx: -dz / l, nz: dx / l });
  }
  const vn = V.map((v, i) => {
    const a = seg[Math.max(0, i - 1)], b = seg[Math.min(seg.length - 1, i)];
    const x = a.nx + b.nx, z = a.nz + b.nz, l = Math.sqrt(x*x + z*z);
    return [x / l, z / l];
  });
  const N = [];
  let acc = 0;
  for (let i = 0; i < seg.length; i++) {
    const n = Math.round(seg[i].l / 1.15);
    for (let k = 0; k < n; k++) {
      const t = k / n;
      N.push({ x: V[i][0] + (V[i+1][0] - V[i][0]) * t, z: V[i][1] + (V[i+1][1] - V[i][1]) * t,
        ox: vn[i][0] + (vn[i+1][0] - vn[i][0]) * t, oz: vn[i][1] + (vn[i+1][1] - vn[i][1]) * t, s: acc + seg[i].l * t });
    }
    acc += seg[i].l;
  }
  const u = V.length - 1;
  N.push({ x: V[u][0], z: V[u][1], ox: vn[u][0], oz: vn[u][1], s: acc });
  const NB = N.length - 1;
  const P = (i, d) => [N[i].x + N[i].ox * d, N[i].z + N[i].oz * d];
  const at = (s, d) => {
    let i = 0;
    while (i < NB - 1 && s > N[i+1].s) i++;
    const t = (s - N[i].s) / (N[i+1].s - N[i].s), a = P(i, d), b = P(i + 1, d);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const curva = (i0, i1, d, y0, y1, mat, col) => {
    for (let i = i0; i < i1; i++) muro(P(i, d), P(i + 1, d), y0, y1, mat, col);
  };
  const repisa = (i0, i1, d0, d1, y, mat, col) => {
    for (let i = i0; i < i1; i++) {
      const a = P(i, d0), b = P(i + 1, d0), c = P(i + 1, d1), e = P(i, d1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [e[0], y, e[1]], mat, col);
    }
  };
  const Q = (s0, s1, y0, y1, d, mat, col) => muro(at(s0, d), at(s1, d), y0, y1, mat, col);

  // ---------- stroke lettering (follows the curve) ----------
  const G = {
    C: [[[1,.82],[.75,1],[.25,1],[0,.75],[0,.25],[.25,0],[.75,0],[1,.18]]],
    G: [[[1,.82],[.75,1],[.25,1],[0,.75],[0,.25],[.25,0],[.75,0],[1,.2],[1,.5],[.5,.5]]],
    O: [[[.25,0],[0,.25],[0,.75],[.25,1],[.75,1],[1,.75],[1,.25],[.75,0],[.25,0]]],
    A: [[[0,0],[.5,1],[1,0]],[[.2,.33],[.8,.33]]],
    S: [[[1,.85],[.75,1],[.2,1],[0,.78],[.2,.55],[.8,.45],[1,.22],[.8,0],[.2,0],[0,.15]]],
    M: [[[0,0],[.12,1],[.5,.3],[.88,1],[1,0]]],
    E: [[[1,1],[0,1],[0,0],[1,0]],[[0,.5],[.85,.5]]],
    D: [[[0,0],[0,1],[.65,1],[1,.7],[1,.3],[.65,0],[0,0]]],
    V: [[[0,1],[.5,0],[1,1]]],
    I: [[[.5,0],[.5,1]]],
    T: [[[0,1],[1,1]],[[.5,1],[.5,0]]],
    R: [[[0,0],[0,1],[.75,1],[1,.78],[.75,.5],[0,.5]],[[.5,.5],[1,0]]],
    L: [[[0,1],[0,0],[1,0]]],
    m: [[[0,0],[0,.7]],[[0,.55],[.2,.7],[.4,.7],[.5,.55],[.5,0]],[[.5,.55],[.65,.7],[.85,.7],[1,.55],[1,0]]],
    o: [[[.25,0],[0,.2],[0,.5],[.25,.7],[.75,.7],[1,.5],[1,.2],[.75,0],[.25,0]]],
    v: [[[0,.7],[.5,0],[1,.7]]],
    i: [[[.5,0],[.5,.7]],[[.5,.88],[.5,1]]],
    s: [[[1,.62],[.7,.7],[.2,.7],[.05,.5],[.9,.25],[.8,0],[.2,0],[0,.1]]],
    t: [[[.4,1],[.4,.15],[.6,0],[.9,0]],[[.05,.7],[.9,.7]]],
    a: [[[.1,.65],[.7,.7],[.95,.5],[.95,0],[.25,0],[0,.18],[.2,.38],[.95,.38]]],
    r: [[[.15,0],[.15,.7]],[[.15,.45],[.45,.7],[.9,.7]]],
    '~': [[[.1,0],[.03,.55],[.1,.88],[.22,.95],[.34,.75],[.44,.25],[.52,.1],[.62,.2],[.72,.65],[.82,.95],[.93,.9],[.98,.6],[1,.15]]]
  };
  const trazo = (map, a, b, w, col) => {
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.sqrt(dx*dx + dy*dy) || 1;
    dx /= l; dy /= l;
    const e = w * 0.25, px = -dy * w / 2, py = dx * w / 2;
    cuad(map(a[0] - dx*e + px, a[1] - dy*e + py), map(a[0] - dx*e - px, a[1] - dy*e - py),
      map(b[0] + dx*e - px, b[1] + dy*e - py), map(b[0] + dx*e + px, b[1] + dy*e + py), 'liso', col);
  };
  const texto = (str, map, u0, v0, ancho, alto, paso, w, col) => {
    for (let k = 0; k < str.length; k++) {
      const g = G[str[k]];
      if (!g) continue;
      for (const linea of g) for (let j = 0; j < linea.length - 1; j++)
        trazo(map, [u0 + k*paso + linea[j][0]*ancho, v0 + linea[j][1]*alto],
          [u0 + k*paso + linea[j+1][0]*ancho, v0 + linea[j+1][1]*alto], w, col);
    }
  };
  const enCurva = d => (s, y) => { const p = at(s, d); return [p[0], y, p[1]]; };

  // ---------- side and back wings: concrete bands with recessed glass ----------
  const banda = (y0, y1) => {
    caja(0.8, 3.2, y0, y1, 3.6, 35.6, 'concreto', CON);
    caja(3.2, 25.65, y0, y1, ZB, 40, 'concreto', CON);
  };
  banda(0, 5.5);
  for (let k = 0; k < 7; k++) banda(7.0 + 3.1*k, k === 6 ? 26.7 : 8.6 + 3.1*k);
  caja(1.05, 3.5, 5.3, 26, 3.85, 35.35, 'vidrio', 0x6d8c8a);
  caja(3.45, 25.4, 5.3, 26, 27.1, 39.75, 'vidrio', 0x4f7573);
  // blind concrete tower beside the left corner windows
  caja(1.5, 3.2, 0, 27.6, 3.58, 6.4, 'concreto', CON);
  for (let i = 1; i < 20; i++) {
    const z = 3.6 + i * 1.6;
    caja(0.93, 1.1, 5.4, 25.8, z - 0.04, z + 0.04, 'metal', MET);
  }
  for (let i = 1; i < 8; i++) {
    const z = ZB + i * 1.644, g = i % 2 ? 0.03 : 0.07;
    caja(25.35, 25.52, 5.4, 25.8, z - g, z + g, 'metal', 0x8f9694);
  }
  for (let i = 1; i < 14; i++) {
    const x = 3.2 + i * 1.6;
    caja(x - 0.04, x + 0.04, 5.4, 25.8, 39.7, 39.87, 'metal', MET);
  }
  caja(3.22, 5.2, 5.4, 25.8, 38.5, 39.98, 'concreto', CON2);
  caja(12.4, 16, 5.4, 25.8, 38.5, 39.98, 'concreto', CON2);

  // ground floor of the wings
  for (let i = 0; i < 4; i++)
    ventana('izq', 7 + i*3.3, 10 + i*3.3, 0.5, 3.4, 0.8, { vidrio: OSC, marco: 0x8b8f8e, nx: 3, ny: 1 });
  ventana('izq', 21.5, 24, 0, 2.8, 0.8, { vidrio: 0x3a4647, marco: 0x6b6f6f, nx: 2 });
  for (let i = 0; i < 3; i++)
    ventana('izq', 25.5 + i*3.2, 28.2 + i*3.2, 1.2, 3.2, 0.8, { vidrio: OSC, marco: 0x8b8f8e, nx: 2 });
  for (let i = 0; i < 3; i++)
    ventana('der', 28 + i*4, 31 + i*4, 1.0, 3.3, 25.65, { vidrio: OSC, marco: 0x8b8f8e, nx: 2, saliente: 0.04 });
  for (let i = 0; i < 4; i++)
    ventana('fondo', 5.8 + i*5, 8.8 + i*5, 0.9, 3.2, 40, { vidrio: OSC, marco: 0x8b8f8e, nx: 3 });

  // ---------- concrete piers framing the curved curtain wall ----------
  muro([3.2, 0.1], [4.0, 0.25], 0, Y4, 'concreto', CON);
  muro([3.2, 0.1], [3.2, 3.6], 0, Y4, 'concreto', CON2);
  muro([3.2, 3.6], [3.2, ZB], 26.5, Y4, 'concreto', CON);
  muro([24.35, 22.9], [24.65, ZB], 0, Y4, 'concreto', CON);
  muro([3.2, ZB], [24.65, ZB], 26.5, Y4, 'concreto', CON);
  muro(P(0, 0), P(0, 1.0), 0, Y3, 'concreto', CON2);
  muro(P(NB, 0), P(NB, 1.0), 0, Y3, 'concreto', CON2);

  // ---------- curtain wall ----------
  const DG = 0.25;
  for (let k = 0; k < 7; k++) {
    const y0 = Y2 + k * (Y3 - Y2) / 7, y1 = Y2 + (k + 1) * (Y3 - Y2) / 7, ym = y0 + 1.15;
    for (let i = 0; i < NB; i++) {
      const c = VID[(i*7 + k*5 + ((i*k) % 3)) % 4];
      const c2 = VID[(i*3 + k*11 + 1) % 4];
      muro(P(i, DG), P(i + 1, DG), y0, ym, 'vidrio', c2);
      muro(P(i, DG), P(i + 1, DG), ym, y1, 'vidrio', c);
      // tilted vents seen as dark slots
      if ((i*5 + k*7) % 17 === 0) {
        muro(P(i, DG - 0.05), P(i + 1, DG - 0.05), y1 - 0.2, y1 - 0.04, 'liso', 0x17201f);
        muro(P(i, DG - 0.05), P(i + 1, DG - 0.05), ym + 0.02, ym + 0.07, 'metal', 0x7d8886);
      }
    }
    curva(0, NB, DG - 0.02, ym - 0.02, ym + 0.02, 'metal', 0x3c5956);
    if (k > 0) curva(0, NB, DG - 0.02, y0 - 0.025, y0 + 0.025, 'metal', 0x3c5956);
  }
  for (let i = 0; i <= NB; i++) {
    const s = N[i].s, a = Math.max(0, s - 0.045), b = Math.min(acc, s + 0.045);
    const p = at(a, 0.03), q = at(b, 0.03);
    muro(p, q, Y2, Y3, 'metal', 0xc3c7c6);
    muro(p, at(a, DG), Y2, Y3, 'metal', 0x9ba19f);
    muro(q, at(b, DG), Y2, Y3, 'metal', 0x9ba19f);
  }

  // ---------- white fascia ----------
  curva(0, NB, 0, Y1, Y2, 'liso', BLANCO);
  repisa(0, NB, 0, DG, Y2, 'liso', BLANCO);
  repisa(0, NB, 0, 0.9, Y1, 'liso', 0xc4c4c4);
  for (let i = 1; i < NB; i++) Q(N[i].s - 0.012, N[i].s + 0.012, Y1, Y2, -0.012, 'liso', 0xb4b5b7);
  curva(0, NB, -0.015, Y1, Y1 + 0.09, 'metal', 0x9a9c9e);

  // ---------- recessed shopfront ----------
  const DS = 0.9;
  curva(0, NB, DS, 0, 0.25, 'concreto', 0x8f8c86);
  for (let i = 0; i < NB; i++)
    muro(P(i, DS), P(i + 1, DS), 0.25, Y1, 'vidrio', i % 3 ? 0x34484b : 0x415a5d);
  curva(0, NB, DS - 0.05, 2.65, 2.75, 'metal', 0xc9cccc);
  curva(0, NB, DS - 0.05, 3.35, Y1, 'metal', 0xc9cccc);
  for (let i = 0; i <= NB; i++) {
    const g = i % 3 === 2 ? 0.13 : 0.035, s = N[i].s;
    const a = Math.max(0, s - g), b = Math.min(acc, s + g);
    Q(a, b, 0, Y1, DS - 0.08, 'metal', 0xc9cccc);
    if (i % 3 === 2) {
      muro(at(a, DS - 0.08), at(a, DS), 0, Y1, 'metal', 0xa9acac);
      muro(at(b, DS - 0.08), at(b, DS), 0, Y1, 'metal', 0xa9acac);
    }
  }
  // blue Movistar billboard at the left end
  for (let i = 0; i < 5; i++) muro(P(i, DS - 0.11), P(i + 1, DS - 0.11), 0.25, 3.35, 'liso', 0x1d3f9c);
  const ad = enCurva(DS - 0.15), ad2 = enCurva(DS - 0.13);
  const globo = [0xe8c62e, 0xd9b32a, 0xe07a2c, 0xc9382f, 0x7a2f7e];
  for (let j = 0; j < 5; j++) {
    const y = 2.75 - j * 0.42;
    trazo(ad2, [3.5 - j*0.06, y - 0.35], [4.3, y], 0.4, globo[j]);
    trazo(ad2, [4.3, y], [5.35, y + 0.12], 0.4, globo[j]);
  }
  texto('MOVISTAR', ad, 0.25, 2.0, 0.17, 0.26, 0.23, 0.05, 0xffffff);
  texto('TOTAL', ad, 2.2, 2.0, 0.17, 0.26, 0.23, 0.05, 0xffffff);
  Q(0.25, 2.5, 1.55, 1.75, DS - 0.15, 'liso', 0xe9eefb);
  Q(0.25, 2.8, 1.12, 1.32, DS - 0.15, 'liso', 0xe9eefb);
  Q(0.7, 2.2, 0.7, 0.78, DS - 0.15, 'liso', 0xb9c8f0);
  texto('~', ad, 0.25, 2.85, 0.45, 0.32, 1, 0.08, 0xffffff);
  // posters and door
  const cartel = (i, y0, y1, col, col2) => {
    const a = N[i].s + 0.17, b = N[i+1].s - 0.17;
    Q(a, b, y0, y1, DS - 0.04, 'liso', col);
    Q(a + 0.12, b - 0.12, y0 + (y1 - y0)*0.55, y1 - 0.15, DS - 0.06, 'liso', col2);
  };
  cartel(5, 1.4, 2.4, 0x6fb4dc, 0xffffff);
  cartel(6, 1.5, 2.3, 0x3f8fd0, 0xe9f3fb);
  Q(N[7].s + 0.05, N[9].s - 0.05, 0.02, 2.62, DS - 0.03, 'vidrio', 0x141b1d);
  Q((N[7].s + N[9].s)/2 - 0.03, (N[7].s + N[9].s)/2 + 0.03, 0, 2.65, DS - 0.06, 'metal', 0xc9cccc);
  cartel(10, 1.4, 2.4, 0x6fb4dc, 0xffffff);
  cartel(12, 0.5, 2.4, 0xe4e6e8, 0xb77f6d);
  cartel(14, 0.4, 2.5, 0x2f6fd0, 0xffffff);
  cartel(15, 0.4, 2.5, 0x2459b8, 0x9cc4f0);
  cartel(17, 0.5, 2.4, 0xdfe5e8, 0x4b9ed0);
  Q(N[20].s + 0.05, N[22].s - 0.05, 0.02, 2.62, DS - 0.03, 'vidrio', 0x141b1d);

  // ---------- top concrete band ----------
  curva(0, NB, 0, Y3, Y4, 'concreto', CON);
  repisa(0, NB, 0, DG, Y3, 'concreto', CON2);
  repisa(0, NB, 0, 0.3, Y4, 'concreto', 0xbcb1a1);
  curva(0, NB, 0.3, 28, Y4, 'concreto', CON2);
  const GRIS = 0x8d8a84;
  const cubierta = (i0, i1, d, zb, y) => {
    for (let i = i0; i < i1; i++) {
      const a = P(i, d), b = P(i + 1, d);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, zb], [a[0], y, zb], 'concreto', GRIS);
    }
  };
  cubierta(0, NB, 0.3, ZB, 28);
  const p0 = P(0, 0.3), pn = P(NB, 0.3);
  cuad([3.2, 28, 0.1], [4.0, 28, 0.25], [p0[0], 28, ZB], [3.2, 28, ZB], 'concreto', GRIS);
  cuad([pn[0], 28, pn[1]], [24.35, 28, 22.9], [24.65, 28, ZB], [pn[0], 28, ZB], 'concreto', GRIS);

  // raised inner band, stepped back behind the parapet
  const T0 = 5, T1 = 22, DT = 1.1, YT = 29.2, ZT = 24;
  curva(T0, T1, DT, 28, YT, 'concreto', 0xb5aa9a);
  cubierta(T0, T1, DT, ZT, YT);
  const ta = P(T0, DT), tb = P(T1, DT);
  muro(ta, [ta[0], ZT], 28, YT, 'concreto', CON);
  muro(tb, [tb[0], ZT], 28, YT, 'concreto', CON);
  muro([ta[0], ZT], [tb[0], ZT], 28, YT, 'concreto', CON);

  // set-back top storey over the rear wing
  caja(5, 24.9, 26.6, 28.3, ZB, 37.5, 'concreto', CON);
  ventana('der', 27.4, 37, 26.95, 27.9, 24.9, { vidrio: 0x3d5553, marco: 0x8f9694, nx: 6 });
  ventana('fondo', 6, 24, 26.95, 27.9, 37.5, { vidrio: 0x3d5553, marco: 0x8f9694, nx: 10 });
  ventana('izq', 7.5, 25.5, 26.95, 27.9, 3.2, { vidrio: 0x56706e, marco: 0x8f9694, nx: 10 });

  // rooftop glazed pavilion with a low metal gable
  caja(9.5, 18.5, YT, 30.8, 12, 22, 'vidrio', 0x5c6d6c);
  for (let i = 0; i <= 8; i++) {
    const x = 9.5 + i * 1.125;
    caja(x - 0.04, x + 0.04, YT, 30.8, 11.93, 12.02, 'metal', 0x6e6a64);
  }
  for (let i = 1; i < 8; i++) {
    const z = 12 + i * 1.25;
    caja(18.48, 18.57, YT, 30.8, z - 0.04, z + 0.04, 'metal', 0x6e6a64);
    caja(9.43, 9.52, YT, 30.8, z - 0.04, z + 0.04, 'metal', 0x6e6a64);
  }
  caja(9, 19, 30.8, 30.95, 11.5, 22.5, 'metal', 0x6b655e);
  inclinado(9, 19, 30.95, 11.5, 31.5, 17, 'metal', 0x857f77);
  inclinado(9, 19, 31.5, 17, 30.95, 22.5, 'metal', 0x857f77);
  for (const x of [9, 19])
    cuad([x, 30.95, 11.5], [x, 30.95, 17], [x, 30.95, 22.5], [x, 31.5, 17], 'metal', 0x6b655e);

  // roof equipment and antenna
  caja(8, 12, 28.3, 29.7, 29, 33, 'concreto', CON2);
  caja(22.8, 22.9, 28.2, 31.8, 28, 28.1, 'metal', 0x55585a);
  caja(22.65, 23.05, 30.6, 31.1, 27.95, 28.15, 'metal', 0x55585a);

  // ---------- signs ----------
  const sup = enCurva(-0.05);
  texto('GA', sup, 12.5, 26.7, 0.85, 1.3, 0.92, 0.27, AZUL);
  texto('COASMEDAS', sup, 14.75, 26.75, 0.93, 1.15, 1.2, 0.26, AZUL);
  texto('~', sup, 3.7, 3.68, 2.4, 1.55, 1, 0.42, MOVI);
  texto('movistar', sup, 16, 4.0, 0.42, 0.95, 0.55, 0.14, MOVI);
  // vertical sign reading downwards on the left tower
  const vert = (a, b) => [2.15 + b, 26.3 - a, 3.54];
  texto('GACOASMEDAS', vert, 0, 0, 0.48, 0.6, 0.63, 0.13, AZUL);
}
