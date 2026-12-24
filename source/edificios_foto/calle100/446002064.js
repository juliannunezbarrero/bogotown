export const medidas = { ancho: 20.0, fondo: 25.4, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd6d5d0, LADO = 0xc2c1bd, CORN = 0x9c9b96, LOSA = 0x85847f;
  const LAD = 0x9a5a42, PISO = 0xa4553f, NEGRO = 0x25262a, VID = 0x46525c, MARCO = 0x5a5650;
  const X0 = 0.15, XM = 7.4, X1 = 15.5, X2 = 19.9, ZF = 25.2;
  const PB = 3.9, TOP = 12.4;

  // ---------- main volumes ----------
  caja(X0, X2, 0, PB, 1.4, ZF, 'concreto', MURO);
  caja(X0, XM, PB, TOP, 0, 14, 'concreto', MURO);
  caja(XM, X1, PB, TOP, 0.3, 14, 'concreto', MURO);
  caja(X0, X1, PB, 11.6, 14, ZF, 'concreto', LADO);
  caja(X1, X2, PB, 9.6, 14, ZF, 'concreto', LADO);
  // roof edges
  caja(0, 15.75, TOP, 12.62, -0.35, 1.3, 'concreto', CORN);
  caja(0, 15.65, TOP, 12.55, 1.3, 14.2, 'concreto', LOSA);
  caja(0, 15.65, 11.6, 11.78, 14, 25.35, 'concreto', LOSA);
  caja(X1, 20, 9.6, 9.75, 14, 25.35, 'concreto', LOSA);
  caja(X1, X2, PB, 4.0, 1.4, 14, 'concreto', LOSA);

  // ---------- raised attic with a gently sloping roof ----------
  const ax = 4, az0 = 1.3, az1 = 14, yA = 12.95, yB = 13.65;
  cuad([ax,TOP,az0],[X1,TOP,az0],[X1,yB,az0],[ax,yA,az0],'concreto',MURO);
  cuad([ax,TOP,az1],[X1,TOP,az1],[X1,yB,az1],[ax,yA,az1],'concreto',LADO);
  cuad([X1,TOP,az0],[X1,TOP,az1],[X1,yB,az1],[X1,yB,az0],'concreto',LADO);
  cuad([ax,TOP,az0],[ax,TOP,az1],[ax,yA,az1],[ax,yA,az0],'concreto',LADO);
  const rx0 = 3.6, rx1 = 16.0, rz0 = 0.8, rz1 = 14.4, g = 0.24;
  const ya = 12.93, yb = 13.68;
  cuad([rx0,ya+g,rz0],[rx1,yb+g,rz0],[rx1,yb+g,rz1],[rx0,ya+g,rz1],'concreto',LOSA);
  cuad([rx0,ya,rz0],[rx1,yb,rz0],[rx1,yb,rz1],[rx0,ya,rz1],'concreto',CORN);
  cuad([rx0,ya,rz0],[rx1,yb,rz0],[rx1,yb+g,rz0],[rx0,ya+g,rz0],'concreto',CORN);
  cuad([rx0,ya,rz1],[rx1,yb,rz1],[rx1,yb+g,rz1],[rx0,ya+g,rz1],'concreto',CORN);
  cuad([rx1,yb,rz0],[rx1,yb,rz1],[rx1,yb+g,rz1],[rx1,yb+g,rz0],'concreto',CORN);
  cuad([rx0,ya,rz0],[rx0,ya,rz1],[rx0,ya+g,rz1],[rx0,ya+g,rz0],'concreto',CORN);

  // ---------- upper windows on the main facade: 4 columns x 3 floors ----------
  const pisos = [3.9, 6.75, 9.6];
  const cols = [2.0, 5.4, 9.4, 13.0];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 4; i++) {
      const p = i < 2 ? 0 : 0.3, c = cols[i], y = pisos[j] + 1.0;
      const v = (j === 0 && i === 1) ? 0x6a4630 : ((i + j) % 3 === 0 ? 0x596670 : VID);
      ventana('frente', c - 0.98, c + 0.98, y, y + 1.5, p, {vidrio: v, marco: MARCO, nx: 2});
      caja(c - 1.1, c + 1.1, y - 0.14, y, p - 0.16, p + 0.02, 'concreto', 0xb5b4af);
      caja(c - 1.08, c + 1.08, y + 1.5, y + 1.6, p - 0.1, p + 0.02, 'concreto', 0xc4c3be);
    }
  }
  // pier at the right corner, with its capital
  caja(15.02, 15.58, PB, 11.75, 0.02, 0.75, 'concreto', MURO);
  caja(14.94, 15.68, 11.75, 11.95, -0.06, 0.85, 'concreto', CORN);
  // lower edge of the overhang
  caja(X0, XM, 3.78, PB + 0.05, -0.05, 1.45, 'concreto', 0xc9c8c3);
  caja(XM, X1, 3.78, PB + 0.05, 0.25, 1.45, 'concreto', 0xc9c8c3);

  // ---------- raised brick platform and steps ----------
  const SA = 6.0, SB = 8.6, PX = 18.8;
  const zP = -1.45;
  const plataforma = (a, b) => {
    caja(a, b, 0, 0.88, zP, 1.42, 'ladrillo', LAD);
    caja(a, b, 0.88, 0.97, -1.5, 1.42, 'concreto', 0x5b4740);
    techo(a, b, -1.42, 1.4, 0.985, 'liso', PISO);
    const n = Math.floor((b - a - 0.5) / 0.62);
    for (let k = 0; k < n; k++) {
      const x = a + 0.4 + k * 0.62;
      pano('frente', x, x + 0.2, 0.22, 0.74, zP - 0.012, 'liso', 0x2b2320);
    }
  };
  plataforma(X0, SA);
  plataforma(SB, PX);
  caja(SA, SB, 0, 0.97, 0, 1.42, 'ladrillo', LAD);
  techo(SA, SB, 0, 1.4, 0.985, 'liso', PISO);
  for (let i = 0; i < 5; i++) {
    const z = -1.5 + i * 0.3, y = 0.194 * (i + 1);
    caja(SA, SB, 0, y, z, 0.02, 'ladrillo', 0x8a4a38);
    techo(SA, SB, z, z + 0.3, y + 0.006, 'liso', PISO);
  }
  // platform railings
  baranda('frente', X0 + 0.05, SA, 0.97, -1.38, {alto: 0.95, color: NEGRO, cada: 1.5});
  baranda('frente', SB, PX - 0.05, 0.97, -1.38, {alto: 0.95, color: NEGRO, cada: 1.5});
  caja(X0 + 0.05, SA, 1.42, 1.46, -1.4, -1.36, 'metal', NEGRO);
  caja(SB, PX - 0.05, 1.42, 1.46, -1.4, -1.36, 'metal', NEGRO);
  baranda('der', -1.38, 0.85, 0.97, PX - 0.08, {alto: 0.95, color: NEGRO, cada: 1.1});
  // stair handrails
  for (const x of [SA + 0.08, SB - 0.12]) {
    caja(x, x + 0.05, 0, 1.12, -1.46, -1.41, 'metal', NEGRO);
    caja(x, x + 0.05, 0.9, 1.94, -0.05, 0, 'metal', NEGRO);
    for (const d of [0, -0.42]) {
      cuad([x,1.07+d,-1.45],[x,1.89+d,-0.02],[x,1.94+d,-0.02],[x,1.12+d,-1.45],'metal',NEGRO);
      cuad([x,1.12+d,-1.45],[x+0.05,1.12+d,-1.45],[x+0.05,1.94+d,-0.02],[x,1.94+d,-0.02],'metal',NEGRO);
    }
  }

  // ---------- recessed ground floor ----------
  const L = 1.4;
  pano('frente', X0, PX, 0.98, 3.78, L - 0.015, 'ladrillo', 0x94573f);
  // flared piers carrying the overhang
  for (const x of [0.2, 2.75, 5.75, 8.75, 11.4, 15.1]) {
    const w = 0.36, z0 = x < 7 ? 0 : 0.3, zc = 0.8;
    caja(x, x + w, 0.95, 3.8, zc, L + 0.02, 'concreto', 0xc4c3bd);
    inclinado(x, x + w, 2.5, zc, 3.55, z0, 'concreto', 0xc4c3bd);
    pano('frente', x, x + w, 3.55, 3.8, z0, 'concreto', 0xc4c3bd);
    for (const s of [x, x + w])
      cuad([s,2.5,zc],[s,3.8,zc],[s,3.8,z0],[s,3.55,z0],'concreto',0xb9b8b2);
  }
  const vitrina = (a, b, y0, nx, ny) =>
    ventana('frente', a, b, y0, 3.55, L - 0.03, {vidrio: 0x34404a, marco: NEGRO, nx: nx, ny: ny});
  const puerta = (a, b) => {
    ventana('frente', a, b, 1.0, 3.55, L - 0.03, {vidrio: 0x2a3036, marco: NEGRO, grosor: 0.09, nx: 2});
    for (let x = a + 0.2; x < b - 0.1; x += 0.2)
      caja(x, x + 0.025, 1.05, 3.5, L - 0.09, L - 0.02, 'metal', 0x3a3a3c);
  };
  vitrina(0.75, 2.55, 1.65, 4, 3);
  vitrina(3.25, 4.35, 1.4, 1, 1);
  puerta(4.5, 5.6);
  puerta(6.3, 7.3);
  vitrina(7.45, 8.6, 1.5, 1, 2);
  vitrina(9.25, 11.25, 1.6, 3, 1);
  puerta(11.95, 13.0);
  puerta(13.5, 14.9);
  vitrina(15.65, 18.55, 1.6, 2, 1);
  pano('frente', 15.65, 18.55, 1.0, 1.5, L - 0.03, 'ladrillo', LAD);

  // posters and signs
  aviso('frente', 3.35, 4.25, 2.55, 3.4, L - 0.12, 'DOMICILIOS', {fondo: 0x8c2836, tinta: 0xf4e04a});
  pano('frente', 3.35, 4.25, 1.5, 2.5, L - 0.12, 'liso', 0xc87582);
  aviso('frente', 9.35, 11.15, 2.15, 2.62, L - 0.12, '318 388 8782', {fondo: 0x223a78, tinta: 0xffffff});
  aviso('frente', 9.35, 11.15, 1.7, 2.15, L - 0.12, '601 805 0216', {fondo: 0x223a78, tinta: 0xffffff});
  pano('frente', 16.5, 17.7, 1.9, 3.2, L - 0.12, 'liso', 0x35435e);
  caja(7.9, 10.3, 3.72, 4.62, 0.14, 0.32, 'metal', 0x14202c);
  aviso('frente', 7.94, 10.26, 3.76, 4.58, 0.125, 'barquín', {fondo: 0x14202c, tinta: 0x55b9e6});
  caja(10.6, 13.0, 3.72, 4.62, 0.14, 0.32, 'metal', 0x174a78);
  aviso('frente', 10.64, 12.96, 3.76, 4.58, 0.125, 'ins', {fondo: 0x174a78, tinta: 0x7fd0f2});
  // right-hand shop fascia
  caja(15.55, PX, 3.6, 4.3, 0.85, 1.5, 'liso', 0xe2e3e2);
  pano('frente', 15.8, 18.6, 3.68, 3.78, 0.835, 'liso', 0x2d62a8);
  // white wall next to the brick neighbour
  caja(PX, X2, 0, 0.55, 0.8, 1.45, 'ladrillo', 0x7d4f3f);
  caja(PX, X2, 0.55, 4.3, 0.85, 1.45, 'concreto', 0xd9dad6);

  // ---------- terrace over the right-hand shop ----------
  baranda('frente', 15.6, X2, 4.0, 1.44, {alto: 2.0, color: 0x3a3b3d, cada: 0.17});
  baranda('der', 1.44, 13.9, 4.0, X2 - 0.05, {alto: 2.0, color: 0x3a3b3d, cada: 0.35});
  ventana('der', 4.0, 5.8, 4.8, 6.3, X1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 8.4, 9.4, 4.0, 6.2, X1, {vidrio: 0x353d44, marco: NEGRO});

  // ---------- right side: small windows and downpipe ----------
  for (const y of [4.9, 7.75, 10.6]) {
    ventana('der', 10.9, 12.3, y, y + 1.1, X1, {vidrio: 0x333c44, marco: 0x4a4540, nx: 2});
    caja(X1 - 0.02, X1 + 0.12, y - 0.1, y, 10.8, 12.4, 'concreto', 0xa9a8a3);
  }
  caja(X1 - 0.02, X1 + 0.28, 4.0, 13.4, 13.3, 13.95, 'concreto', 0xb4b4b0);
  caja(X1 - 0.02, X1 + 0.1, 4.0, 13.5, 13.0, 13.1, 'metal', 0x9a9b9b);
  ventana('der', 17, 19, 10.2, 11.1, X1, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- left side: horizontal windows ----------
  for (let j = 0; j < 3; j++) {
    const y = pisos[j] + 1.1;
    for (const z of [2.2, 6.2, 10.2, 15.4, 19.0, 22.2]) {
      const alto = z > 14 ? 0.85 : 1.15;
      ventana('izq', z, z + 2.2, y, y + alto, X0, {vidrio: VID, marco: MARCO, nx: 3});
    }
    if (j > 0) caja(0.06, X0 + 0.02, pisos[j] - 0.08, pisos[j] + 0.08, 0, ZF, 'concreto', CORN);
  }
  for (const z of [3, 8, 13, 18])
    ventana('izq', z, z + 1.6, 2.2, 3.1, X0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- back ----------
  for (let j = 0; j < 3; j++) {
    const y = pisos[j] + (j === 2 ? 0.6 : 1.0);
    for (const x of [1.2, 4.8, 8.4, 12.0])
      ventana('fondo', x, x + 1.9, y, y + 1.2, ZF, {vidrio: VID, marco: MARCO, nx: 2});
    if (j < 2) ventana('fondo', 16.8, 18.5, y, y + 1.2, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 2, 3.1, 0.05, 2.2, ZF, {vidrio: 0x30363b, marco: NEGRO});
  ventana('fondo', 6, 8, 1.2, 2.6, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11, 13, 1.2, 2.6, ZF, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- rooftop: inverted-pyramid water tank, stair head, chimney ----------
  const tx = 3.4, tz = 21.6, r = 0.5, R = 1.65, t0 = 12.5, t1 = 13.5, t2 = 14.7;
  caja(tx - r, tx + r, 11.7, t0 + 0.02, tz - r, tz + r, 'concreto', 0x8f8e89);
  const q = [[-1,-1],[1,-1],[1,1],[-1,1]];
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4];
    cuad([tx+a[0]*r,t0,tz+a[1]*r],[tx+b[0]*r,t0,tz+b[1]*r],
         [tx+b[0]*R,t1,tz+b[1]*R],[tx+a[0]*R,t1,tz+a[1]*R],'concreto',0x85847f);
  }
  caja(tx - R, tx + R, t1, t2, tz - R, tz + R, 'concreto', 0xa3a29d);
  caja(tx - R - 0.08, tx + R + 0.08, t2, t2 + 0.1, tz - R - 0.08, tz + R + 0.08, 'concreto', LOSA);
  caja(7.2, 10.4, 11.7, 13.5, 16.2, 19.4, 'concreto', 0xb7b6b1);
  caja(7.05, 10.55, 13.5, 13.65, 16.05, 19.55, 'concreto', LOSA);
  ventana('izq', 17, 18.4, 12.4, 13.1, 7.2, {vidrio: VID, marco: MARCO});
  caja(1.2, 1.9, 12.5, 13.9, 9.2, 9.9, 'concreto', 0xcfcec9);
  caja(1.1, 2.0, 13.9, 14.02, 9.1, 10.0, 'concreto', CORN);
  // antenna
  caja(14.6, 14.65, 13.5, 15.6, 8.0, 8.05, 'metal', 0x55575a);
}
