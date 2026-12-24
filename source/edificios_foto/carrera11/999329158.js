export const medidas = { ancho: 37, fondo: 16.5, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MAR = 0x594a48, MAR2 = 0x5c443a, JUNTA = 0x332a29, VERDE = 0x74cc45, CREMA = 0xe6dcc4;
  const GRIS = 0x8d9698, REMATE = 0x4b4745, VID = 0x64706f, BLANCO = 0xe4e4de, TEJA = 0x9a6d55;
  const LADR = 0x9c5f49, OSC = 0x3a3f41;

  // flat disc / ellipse facing the street
  function disco(cx, cy, rx, ry, z, mat, col, n){
    for (let i = 0; i < n; i++){
      const a = Math.PI * 2 * i / n, b = Math.PI * 2 * (i + 1) / n, m = (a + b) / 2;
      cuad([cx, cy, z], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(m), cy + ry * Math.sin(m), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z], mat, col);
    }
  }
  // thick stroke on a street-facing plane
  function trazo(x0, y0, x1, y1, g, z, mat, col){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.001) return;
    const ux = dx / l, uy = dy / l, e = g * 0.25, h = g / 2;
    const ax = x0 - ux * e, ay = y0 - uy * e, bx = x1 + ux * e, by = y1 + uy * e;
    cuad([ax - uy * h, ay + ux * h, z], [bx - uy * h, by + ux * h, z],
      [bx + uy * h, by - ux * h, z], [ax + uy * h, ay - ux * h, z], mat, col);
  }
  // branch pattern printed on the glass
  function ramas(x0, x1, y0, y1, z, col){
    const w = x1 - x0, h = y1 - y0;
    const L = [[.1, 0, .3, 1], [.2, .5, .02, .85], [.24, .7, .62, 1], [.55, 0, .7, 1], [.6, .35, .28, .72],
      [.64, .6, .96, .95], [.9, 0, .84, .55], [.84, .55, .98, .8], [.84, .55, .67, .8]];
    for (const s of L) trazo(x0 + s[0] * w, y0 + s[1] * h, x0 + s[2] * w, y0 + s[3] * h, 0.045, z, 'liso', col);
  }

  // ---------- LOW WING, main section (x 0.1 - 20.3) ----------
  caja(0.1, 20.3, 0, 4.75, 0.6, 16.4, 'liso', CREMA);
  caja(0.1, 20.3, 2.7, 4.75, 0, 0.6, 'liso', MAR);
  caja(0.1, 12.1, 0, 2.7, 0, 0.6, 'liso', CREMA);
  caja(14.4, 16.7, 0, 2.7, 0, 0.6, 'liso', CREMA);
  caja(17.95, 20.3, 0, 2.7, 0, 0.6, 'liso', CREMA);
  caja(0.02, 20.38, 2.72, 3.28, -0.08, 0.3, 'liso', VERDE);
  caja(0, 20.38, 4.72, 4.9, -0.1, 0.25, 'metal', REMATE);
  for (let i = 1; i < 14; i++) pano('frente', i * 1.45 - 0.015, i * 1.45 + 0.015, 3.28, 4.72, -0.012, 'liso', JUNTA);
  techo(0.1, 20.3, 0.25, 16.4, 4.77, 'concreto', 0x7d7a75);

  // ---------- LOW WING, set-back section (x 20.3 - 28.5) ----------
  caja(20.3, 28.5, 0, 4.75, 1.3, 16.4, 'liso', CREMA);
  caja(20.3, 26.8, 0, 2.7, 0.7, 1.3, 'liso', CREMA);
  caja(20.3, 26.8, 2.7, 4.75, 0.7, 1.3, 'liso', MAR);
  caja(26.8, 28.5, 2.7, 4.75, 0.85, 1.3, 'liso', MAR);
  caja(20.3, 26.85, 2.72, 3.28, 0.62, 1, 'liso', VERDE);
  caja(26.85, 28.5, 2.72, 3.28, 0.77, 1, 'liso', VERDE);
  caja(20.3, 26.88, 4.72, 4.9, 0.6, 1, 'metal', REMATE);
  caja(26.88, 28.5, 4.72, 4.9, 0.75, 1.1, 'metal', REMATE);
  for (let i = 1; i < 5; i++) pano('frente', 20.3 + i * 1.4 - 0.015, 20.3 + i * 1.4 + 0.015, 3.28, 4.72, 0.688, 'liso', JUNTA);
  techo(20.3, 28.5, 1, 16.4, 4.77, 'concreto', 0x7d7a75);

  // ---------- Four shuttered display windows on the left ----------
  for (let i = 0; i < 4; i++){
    const a = 0.35 + i * 2.1, b = a + 2.04;
    ventana('frente', a, b, 0.42, 2.38, 0, {vidrio: VID, marco: GRIS, grosor: 0.08});
    const x0 = a + 0.09, x1 = b - 0.09;
    if (i === 0){
      pano('frente', x0, x1, 0.51, 2.29, -0.035, 'liso', 0xd98350);
      const F = [[.7, 1.35, .55], [1.45, .95, .4], [.35, .8, .27], [1.4, 1.85, .3]];
      for (const f of F){
        disco(a + f[0], f[1], f[2], f[2], -0.042, 'liso', 0xe8722c, 10);
        disco(a + f[0], f[1], f[2] * 0.8, f[2] * 0.8, -0.049, 'liso', 0xf2a468, 10);
      }
    } else if (i === 2){
      pano('frente', x0, x1, 0.51, 2.29, -0.035, 'liso', 0x9c1f25);
      const F = [[.5, 1.75, .36], [1.35, 1.7, .42], [.6, .95, .38], [1.45, .92, .36]];
      for (const f of F){
        disco(a + f[0], f[1], f[2], f[2] * 1.08, -0.042, 'liso', 0xd32f33, 10);
        disco(a + f[0], f[1] + f[2] * 0.85, f[2] * 0.4, 0.07, -0.049, 'liso', 0x5b9a3c, 6);
      }
    } else ramas(x0, x1, 0.51, 2.29, -0.04, 0x46514f);
  }
  caja(0.3, 8.75, 2.38, 2.7, -0.13, 0, 'metal', 0x99a2a6);
  for (let k = 1; k < 4; k++) pano('frente', 0.3, 8.75, 2.38 + k * 0.08, 2.395 + k * 0.08, -0.137, 'liso', 0x6d7578);
  aviso('frente', 0.35, 1.25, 3.33, 3.6, -0.03, 'Carrera 11', {fondo: 0x24503f, tinta: 0xffffff});

  // ---------- Pink banner ----------
  caja(10.2, 11.75, 0.25, 2.68, -0.05, 0, 'liso', 0xd23a50);
  disco(10.72, 2.4, 0.24, 0.13, -0.06, 'liso', 0x62b52a, 12);
  const platos = [[11.38, 2.2, .3], [10.62, 1.88, .27], [11.42, 1.45, .25]];
  for (const p of platos){
    disco(p[0], p[1], p[2], p[2], -0.06, 'liso', 0x35343a, 12);
    disco(p[0], p[1], p[2] * 0.78, p[2] * 0.78, -0.068, 'liso', 0xd99a3e, 10);
  }
  aviso('frente', 10.25, 11.1, 1.15, 1.5, -0.06, '80 años', {fondo: 0xd23a50, tinta: 0xffffff});
  aviso('frente', 10.22, 11.73, 0.3, 0.95, -0.06, 'Mejores ofertas que ya conoces', {fondo: 0xe2dfb0, tinta: 0xb52a3c});
  caja(11.78, 12.1, 0, 2.7, -0.03, 0, 'metal', 0x666c6c);

  // ---------- Two recessed entrances with open leaves ----------
  function entrada(a, b, hojas){
    pano('frente', a, b, 0, 2.7, 0.585, 'liso', OSC);
    ventana('frente', a + 0.05, b - 0.05, 0.03, 2.3, 0.58, {vidrio: 0x3c4444, marco: GRIS, nx: hojas, ny: 1});
    ventana('frente', a + 0.05, b - 0.05, 2.32, 2.68, 0.58, {vidrio: 0x3c4444, marco: GRIS, nx: 1, ny: 1});
    caja(a, a + 0.08, 0, 2.7, -0.03, 0.6, 'metal', GRIS);
    caja(b - 0.08, b, 0, 2.7, -0.03, 0.6, 'metal', GRIS);
    caja(a, b, 2.38, 2.7, -0.02, 0.12, 'metal', 0x6d7474);
    const H = [[a + 0.05, a + 0.27], [b - 0.05, b - 0.27]];
    for (const h of H){
      const xm = h[0], xn = h[1], zf = -0.65;
      cuad([xm, 0.05, 0], [xn, 0.05, zf], [xn, 2.35, zf], [xm, 2.35, 0], 'vidrio', 0x8b9999);
      cuad([xm, 0, -0.005], [xn, 0, zf], [xn, 0.14, zf], [xm, 0.14, -0.005], 'metal', 0xa9b0b1);
      cuad([xm, 2.28, -0.005], [xn, 2.28, zf], [xn, 2.38, zf], [xm, 2.38, -0.005], 'metal', 0xa9b0b1);
      caja(Math.min(xn, xn + 0.04), Math.max(xn, xn + 0.04), 0, 2.38, zf - 0.03, zf + 0.03, 'metal', 0xa9b0b1);
    }
  }
  entrada(12.1, 14.4, 2);
  entrada(16.7, 17.95, 2);

  // ---------- Bienvenidos display ----------
  caja(14.4, 16.7, 0, 0.42, -0.12, 0, 'liso', CREMA);
  ventana('frente', 14.45, 16.65, 0.42, 2.7, 0, {vidrio: 0x56625f, marco: GRIS, grosor: 0.08});
  aviso('frente', 14.75, 16.35, 2.15, 2.5, -0.045, 'Bienvenidos', {fondo: 0x56625f, tinta: 0xffffff});
  rejilla(14.6, 16.5, 0.52, 1.5, 6, 4, (a, b, y0, y1, i, j) => {
    if (j === 3 && (i === 0 || i === 5)) return;
    pano('frente', a, b, y0, y1, -0.04, 'liso', 0xe6ebf0);
    pano('frente', a + 0.04, b - 0.04, y0 + 0.05, y0 + 0.15, -0.047, 'liso', 0x3f76bd);
  }, {margenX: 0.012, margenY: 0.012});

  // ---------- Purple loyalty banner ----------
  caja(18.02, 20.25, 0.12, 2.68, -0.08, 0, 'liso', 0xe3e4e2);
  aviso('frente', 18.06, 20.21, 1.9, 2.65, -0.09, 'La vida es más fresca cuando tus Puntos se convierten en ese antojo', {fondo: 0x43277c, tinta: 0xffffff});
  pano('frente', 18.06, 20.21, 1.02, 1.9, -0.09, 'liso', 0x4c5b72);
  const bol = [[18.4, 1.35, .27], [19.05, 1.27, .23], [19.62, 1.5, .25], [19.95, 1.2, .2], [18.62, 1.72, .15]];
  for (const p of bol){
    disco(p[0], p[1], p[2], p[2] * 0.8, -0.098, 'liso', 0xe9e6da, 12);
    disco(p[0], p[1], p[2] * 0.8, p[2] * 0.62, -0.106, 'liso', 0xc7a53a, 10);
  }
  disco(19.13, 1.75, 0.25, 0.25, -0.112, 'liso', 0xffffff, 14);
  disco(19.13, 1.75, 0.2, 0.2, -0.12, 'liso', 0x5b3aa0, 14);
  aviso('frente', 18.3, 20, 0.75, 0.98, -0.09, 'Es así de fácil:', {fondo: 0xe3e4e2, tinta: 0x43277c});
  aviso('frente', 18.15, 20.15, 0.48, 0.7, -0.09, '1  Acumula Puntos Colombia', {fondo: 0xe3e4e2, tinta: 0x43277c});
  aviso('frente', 18.15, 20.15, 0.22, 0.44, -0.09, '2  Redímelos', {fondo: 0xe3e4e2, tinta: 0x43277c});

  // ---------- Branch-pattern window, three panes ----------
  const vx = [20.6, 21.65, 23.45, 25.2];
  for (let i = 0; i < 3; i++){
    ventana('frente', vx[i], vx[i + 1], 0.45, 2.7, 0.7, {vidrio: 0x7a8580, marco: GRIS, grosor: 0.06});
    ramas(vx[i] + 0.07, vx[i + 1] - 0.07, 1.35, 2.62, 0.66, 0x303735);
    pano('frente', vx[i] + 0.07, vx[i + 1] - 0.07, 0.52, 1.35, 0.665, 'liso', 0x8b9692);
  }
  caja(20.3, 26.8, 0, 0.4, 0.64, 0.7, 'liso', 0xd8cdb2);

  // ---------- Side door with steps ----------
  caja(26.9, 28.5, 0, 0.17, 0.25, 1.3, 'concreto', 0x8f8a80);
  caja(26.9, 28.5, 0.17, 0.34, 0.6, 1.3, 'concreto', 0x9a958a);
  ventana('frente', 26.85, 27.75, 0.34, 2.7, 1.3, {vidrio: 0x55646a, marco: 0xa5afb3, grosor: 0.1});
  ventana('frente', 27.75, 28.48, 0.34, 2.7, 1.3, {vidrio: 0x2f3638, marco: 0xa5afb3, grosor: 0.05});
  for (let i = 1; i < 6; i++) caja(27.75 + i * 0.12, 27.77 + i * 0.12, 0.34, 2.68, 1.22, 1.3, 'metal', 0x24282a);

  // ---------- SIGN TOWER ----------
  caja(28.5, 36.97, 0, 6.95, 0.06, 1.4, 'liso', JUNTA);
  const tx = [28.5, 31.2, 34.1, 37], ty = [0.06, 1.5, 2.9, 4.3, 5.62, 6.95];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++)
    caja(tx[i] + (i ? 0.025 : 0), tx[i + 1] - (i < 2 ? 0.025 : 0), ty[j] + 0.025, ty[j + 1] - 0.025, 0, 0.1, 'liso', j < 2 ? MAR2 : MAR);
  for (let j = 0; j < 5; j++){
    pano('der', 0.1, 1.4, ty[j] + 0.025, ty[j + 1] - 0.025, 36.985, 'liso', j < 2 ? MAR2 : MAR);
    pano('izq', 0.1, 1.4, ty[j] + 0.025, ty[j + 1] - 0.025, 28.485, 'liso', j < 2 ? MAR2 : MAR);
  }
  caja(28.42, 37, 6.93, 7.12, -0.1, 1.45, 'metal', REMATE);
  // brick body behind the sign slab
  caja(28.5, 36.9, 0, 6.3, 1.4, 16.4, 'ladrillo', LADR);
  caja(28.5, 36.95, 6.3, 6.45, 1.4, 16.45, 'concreto', 0x8a817a);
  // roof lamp arm
  caja(33.4, 33.46, 7.1, 7.45, 0.5, 0.56, 'metal', 0x3c3c3c);
  caja(32.3, 33.46, 7.41, 7.46, 0.5, 0.56, 'metal', 0x3c3c3c);

  // ---------- Carulla oval ----------
  const cx = 32.75, cy = 5.32, rx = 2.25, ry = 0.98, N = 40, zf = -0.2;
  disco(cx, cy, rx, ry, zf, 'liso', 0x63b81c, N);
  for (let i = 0; i < N; i++){
    const a = Math.PI * 2 * i / N, b = Math.PI * 2 * (i + 1) / N;
    const xa = cx + rx * Math.cos(a), ya = cy + ry * Math.sin(a), xb = cx + rx * Math.cos(b), yb = cy + ry * Math.sin(b);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 0.02], [xa, ya, 0.02], 'liso', 0x3f7d17);
  }
  const letras = [
    [[700,470],[703,463],[697,460],[686,462],[675,473],[671,487],[676,499],[686,503],[697,499],[707,489]],
    [[724,482],[716,479],[708,485],[707,495],[713,500],[721,495],[725,481],[724,494],[729,499],[735,492],
      [740,480],[743,484],[749,483],[748,495],[753,499],[758,493],[760,481],[759,494],[764,499],[772,494],
      [775,481],[775,494],[780,499],[788,492],[796,475],[797,461],[791,457],[786,466],[785,485],[789,501],
      [798,507],[808,500],[815,482],[817,465],[811,457],[805,465],[805,482],[809,496],[817,500],[827,493]],
    [[845,484],[836,481],[828,487],[828,496],[834,500],[842,495],[846,483],[845,494],[849,498],[855,492]]
  ];
  for (const t of letras) for (let i = 0; i + 1 < t.length; i++){
    const xa = cx + (t[i][0] - 762) * 0.0212, ya = cy - (t[i][1] - 483) * 0.0195;
    const xb = cx + (t[i + 1][0] - 762) * 0.0212, yb = cy - (t[i + 1][1] - 483) * 0.0195;
    trazo(xa + 0.02, ya - 0.025, xb + 0.02, yb - 0.025, 0.12, zf - 0.015, 'liso', 0x9aa39a);
    trazo(xa, ya, xb, yb, 0.11, zf - 0.035, 'liso', 0xf4f4f0);
  }

  // ---------- Old white house with hipped tile roof behind ----------
  const hx0 = 14.5, hx1 = 28.4, hz0 = 4.2, hz1 = 16.1;
  caja(hx0, hx1, 4.7, 6.7, hz0, hz1, 'liso', BLANCO);
  caja(hx0 - 0.12, hx1 + 0.1, 6.45, 6.62, hz0 - 0.15, hz1 + 0.12, 'liso', 0xcfd0ca);
  const ex0 = 14.15, ex1 = 28.75, ez0 = 3.85, ez1 = 16.45, ey = 6.62, ry1 = 8.45, zm = 10.15, hip = 4;
  caja(ex0, ex1, 6.56, 6.63, ez0, ez1, 'liso', 0x7d5a48);
  cuad([ex0, ey, ez0], [ex1, ey, ez0], [ex1 - hip, ry1, zm], [ex0 + hip, ry1, zm], 'liso', TEJA);
  cuad([ex1, ey, ez1], [ex0, ey, ez1], [ex0 + hip, ry1, zm], [ex1 - hip, ry1, zm], 'liso', TEJA);
  cuad([ex0, ey, zm], [ex0, ey, ez0], [ex0 + hip, ry1, zm], [ex0, ey, ez1], 'liso', TEJA);
  cuad([ex1, ey, zm], [ex1, ey, ez1], [ex1 - hip, ry1, zm], [ex1, ey, ez0], 'liso', TEJA);
  caja(ex0 + hip, ex1 - hip, 8.4, 8.58, zm - 0.12, zm + 0.12, 'liso', 0x85604d);
  // rows of clay tiles
  for (let x = ex0 + 0.2; x < ex1 - 0.15; x += 0.3){
    const t = Math.min(1, (x - ex0) / hip, (ex1 - x) / hip);
    const y1 = ey + (ry1 - ey) * t + 0.035;
    cuad([x - 0.06, ey + 0.035, ez0], [x + 0.06, ey + 0.035, ez0], [x + 0.06, y1, ez0 + (zm - ez0) * t], [x - 0.06, y1, ez0 + (zm - ez0) * t], 'liso', 0xb98d72);
    cuad([x - 0.06, ey + 0.035, ez1], [x + 0.06, ey + 0.035, ez1], [x + 0.06, y1, ez1 - (ez1 - zm) * t], [x - 0.06, y1, ez1 - (ez1 - zm) * t], 'liso', 0xb98d72);
  }
  for (let z = ez0 + 0.3; z < ez1 - 0.2; z += 0.4){
    const t = Math.min((z - ez0) / (zm - ez0), (ez1 - z) / (ez1 - zm), 1);
    const y1 = ey + (ry1 - ey) * t + 0.035;
    cuad([ex0, ey + 0.035, z - 0.07], [ex0, ey + 0.035, z + 0.07], [ex0 + hip * t, y1, z + 0.07], [ex0 + hip * t, y1, z - 0.07], 'liso', 0xb98d72);
  }
  const hw = [16.4, 19, 21.4, 23.8, 27.2];
  for (const x of hw) ventana('frente', x, x + 0.85, 5.75, 6.3, hz0, {vidrio: 0x4b5557, marco: 0xf0f0ea, grosor: 0.06, nx: 2, ny: 1});
  for (let i = 0; i < 3; i++) ventana('izq', 6 + i * 3.2, 7 + i * 3.2, 5.5, 6.25, hx0, {vidrio: 0x4b5557, marco: 0xf0f0ea, nx: 2, ny: 1});

  // ---------- Left side ----------
  pano('izq', 0, 16.4, 3.28, 4.75, 0.08, 'liso', MAR);
  caja(0.02, 0.1, 2.72, 3.28, 0.3, 16.4, 'liso', VERDE);
  caja(0, 0.25, 4.72, 4.9, 0.25, 16.4, 'metal', REMATE);
  for (let i = 1; i < 11; i++) pano('izq', i * 1.48 - 0.015, i * 1.48 + 0.015, 3.28, 4.72, 0.07, 'liso', JUNTA);
  for (let i = 0; i < 4; i++) ventana('izq', 0.8 + i * 2.15, 2.88 + i * 2.15, 0.42, 2.6, 0.1, {vidrio: VID, marco: GRIS, grosor: 0.08});

  // ---------- Back (inferred) ----------
  for (let i = 0; i < 6; i++) ventana('fondo', 2 + i * 4.2, 3.6 + i * 4.2, 2.6, 3.6, 16.4, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  pano('fondo', 30.5, 33.5, 0, 3, 16.42, 'metal', 0x767c7d);
  for (let k = 1; k < 10; k++) pano('fondo', 30.5, 33.5, k * 0.3, k * 0.3 + 0.03, 16.43, 'liso', 0x555b5c);
}
