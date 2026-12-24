export const medidas = { ancho: 15.5, fondo: 23.2, alto: 5.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xd6d8da, ROJO = 0xa51f33, AMARILLO = 0xe0ab2c;
  const NEGRO = 0x1d1f21, VIDRIO = 0x26302f, PIEDRA = 0x77736a, GRIS = 0x8b8d8d, PASO = 0x8d897c;
  const XD = 14.7, XN = 14.4, ZP = 9.5;

  // ---------- helpers: walls with real openings [a0, a1, y0, y1] ----------
  function muroFrente(x0, x1, alto, huecos){
    let x = x0;
    for (const h of huecos){
      if (h[0] > x) caja(x, h[0], 0, alto, 0, 0.3, 'liso', BLANCO);
      caja(h[0], h[1], 0, h[2], 0, 0.3, 'liso', BLANCO);
      caja(h[0], h[1], h[3], alto, 0, 0.3, 'liso', BLANCO);
      x = h[1];
    }
    if (x < x1) caja(x, x1, 0, alto, 0, 0.3, 'liso', BLANCO);
  }
  function muroDer(z0, z1, alto, huecos, mat, color){
    let z = z0;
    for (const h of huecos){
      if (h[0] > z) caja(XN, XD, 0, alto, z, h[0], mat, color);
      caja(XN, XD, 0, h[2], h[0], h[1], mat, color);
      caja(XN, XD, h[3], alto, h[0], h[1], mat, color);
      z = h[1];
    }
    if (z < z1) caja(XN, XD, 0, alto, z, z1, mat, color);
  }
  // pizza logo: disc on the front or the right face
  function disco(cara, c, y, p, r, color){
    const n = 16;
    const pt = (i) => {
      const t = i / n * Math.PI * 2;
      const a = c + Math.cos(t) * r, b = y + Math.sin(t) * r;
      return cara === 'frente' ? [a, b, p] : [p, b, a];
    };
    const o = cara === 'frente' ? [c, y, p] : [p, y, c];
    for (let i = 0; i < n; i += 2) cuad(o, pt(i), pt(i + 1), pt(i + 2), 'liso', color);
  }
  function logo(cara, a0, a1, y0, y1, p, s){
    const c = (a0 + a1) / 2, y = (y0 + y1) / 2;
    pano(cara, a0, a1, y0, y1, p, 'liso', AMARILLO);
    disco(cara, c, y, p + s * 0.01, 0.39, ROJO);
    disco(cara, c, y, p + s * 0.02, 0.35, 0xf0e3c0);
    aviso(cara, c - 0.33, c + 0.33, y - 0.06, y + 0.22, p + s * 0.03, 'Pizza', {fondo: 0xf0e3c0, tinta: ROJO});
    pano(cara, c - 0.23, c + 0.23, y - 0.24, y - 0.11, p + s * 0.03, 'liso', ROJO);
  }

  // ---------- main massing ----------
  caja(0, XN, 0, 4.3, 0.3, 23.2, 'liso', BLANCO2);
  techo(0.25, XN, 0.3, 23, 4.32, 'concreto', 0x85868a);

  // left wing (lower) and main corner volume
  muroFrente(0, 4.55, 4.85, [[0.3, 2.05, 1.0, 3.25], [2.6, 4.5, 1.8, 3.3]]);
  muroFrente(4.55, XD, 5.0, [[5.35, 8.9, 1.0, 3.35], [10.45, 13.3, 1.0, 3.4]]);
  caja(5.2, 14.6, 5.0, 5.35, 0.02, 0.3, 'liso', BLANCO);
  caja(4.55, 4.9, 0.95, 4.98, -0.12, 0, 'liso', BLANCO);
  caja(4.5, 4.92, 3.5, 3.58, -0.16, 0, 'liso', BLANCO2);

  // parapets
  caja(0, 0.25, 4.3, 4.85, 0.3, 23.2, 'liso', BLANCO2);
  caja(0.25, XN, 4.3, 4.8, 22.95, 23.2, 'liso', BLANCO2);
  caja(4.55, 4.8, 4.3, 5.0, 0.3, ZP, 'liso', BLANCO2);
  caja(0.25, XN, 4.3, 4.85, ZP - 0.2, ZP, 'liso', BLANCO2);
  caja(0, 4.55, 4.85, 4.9, -0.03, 0.3, 'liso', 0xc4c6c8);

  // ---------- front: entrance door ----------
  pano('frente', 0.3, 2.05, 1.0, 3.25, 0.28, 'metal', NEGRO);
  for (let i = 0; i < 9; i++) caja(0.34, 2.01, 1.12 + i * 0.235, 1.15 + i * 0.235, 0.24, 0.3, 'metal', 0x34373a);
  caja(1.16, 1.2, 1.0, 3.25, 0.22, 0.3, 'metal', 0x3c4043);
  // white wing wall left of the steps
  caja(0, 0.25, 0, 3.2, -0.45, 0, 'liso', BLANCO);
  caja(0, 0.25, 0, 2.4, -0.95, -0.45, 'liso', BLANCO);
  cuad([0, 2.4, -0.95], [0.25, 2.4, -0.95], [0.25, 3.2, -0.45], [0, 3.2, -0.45], 'liso', BLANCO);
  cuad([0, 2.4, -0.95], [0, 3.2, -0.45], [0, 2.4, -0.45], [0, 2.4, -0.95], 'liso', BLANCO);
  cuad([0.25, 2.4, -0.95], [0.25, 3.2, -0.45], [0.25, 2.4, -0.45], [0.25, 2.4, -0.95], 'liso', BLANCO);
  caja(0.05, 0.2, 1.6, 2.1, -0.99, -0.95, 'metal', 0x9a9da0);
  caja(0, 0.25, 0, 0.8, -1.48, -0.95, 'concreto', PIEDRA);
  // front steps
  for (let i = 0; i < 6; i++){
    caja(0.25, 2.05, i / 6, (i + 1) / 6, -1.48 + i * 0.24, 0, 'concreto', PASO);
    caja(0.25, 2.05, (i + 1) / 6 - 0.03, (i + 1) / 6 + 0.005, -1.5 + i * 0.24, -1.44 + i * 0.24, 'concreto', 0xa7a395);
  }

  // ---------- front: windows with rolled shutters and lettered band ----------
  function persiana(a0, a1, y1){
    caja(a0, a1, y1 - 0.32, y1, 0.12, 0.3, 'metal', 0x2b2e30);
    for (let i = 0; i < 3; i++) caja(a0, a1, y1 - 0.28 + i * 0.1, y1 - 0.25 + i * 0.1, 0.1, 0.12, 'metal', 0x505456);
  }
  const banda = {fondo: 0xa9b6b0, tinta: 0x1f2523};
  ventana('frente', 2.6, 4.5, 1.8, 2.98, 0.3, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1});
  persiana(2.6, 4.5, 3.3);
  aviso('frente', 2.68, 4.42, 1.92, 2.17, 0.23, "Pan Pa' Ya!", banda);
  caja(2.55, 4.52, 0.9, 1.72, -0.35, 0, 'liso', BLANCO);
  caja(2.5, 4.55, 1.72, 1.8, -0.4, 0, 'liso', 0xf0f0ef);

  ventana('frente', 5.35, 8.05, 1.0, 3.03, 0.3, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1});
  persiana(5.35, 8.05, 3.35);
  aviso('frente', 5.43, 6.66, 1.85, 2.1, 0.23, "Pan Pa' Ya!", banda);
  aviso('frente', 6.74, 7.97, 1.85, 2.1, 0.23, "Pan Pa' Ya!", banda);
  caja(8.05, 8.9, 1.0, 3.35, 0.1, 0.3, 'liso', BLANCO2);

  caja(10.45, 11.2, 1.0, 3.4, 0.1, 0.3, 'liso', BLANCO2);
  ventana('frente', 11.2, 13.3, 1.0, 3.08, 0.3, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1});
  persiana(11.2, 13.3, 3.4);
  aviso('frente', 11.28, 13.22, 1.85, 2.1, 0.23, "Pan Pa' Ya!", banda);

  // camera, floodlight, junction box
  caja(9.76, 9.86, 3.55, 3.65, -0.16, 0, 'metal', NEGRO);
  caja(5.45, 5.75, 5.35, 5.55, 0.05, 0.25, 'metal', NEGRO);
  caja(13.0, 13.3, 4.6, 4.8, -0.12, 0, 'metal', 0xb5b7b8);
  // drain pipe at the left end
  caja(0.06, 0.13, 3.2, 4.8, -0.07, 0, 'metal', 0xb9bbbd);

  // ---------- signs ----------
  caja(1.2, 3.3, 3.88, 4.27, -0.14, 0, 'metal', 0x7d1826);
  pano('frente', 1.23, 3.27, 3.91, 4.24, -0.15, 'liso', 0xe9d9dc);
  aviso('frente', 1.26, 3.24, 3.94, 4.21, -0.16, "Pan Pa' Ya!", {fondo: ROJO, tinta: 0xffffff});

  caja(6.2, 15.0, 4.9, 5.85, -0.3, 0, 'metal', 0x9a7a3a);
  caja(XD, 15.0, 4.9, 5.85, 0, 9.3, 'metal', 0x9a7a3a);
  logo('frente', 6.24, 7.18, 4.94, 5.81, -0.31, -1);
  logo('frente', 14.02, 14.96, 4.94, 5.81, -0.31, -1);
  pano('frente', 7.2, 14.0, 4.94, 5.81, -0.31, 'liso', 0xe8d5d6);
  pano('frente', 7.26, 13.94, 5.0, 5.75, -0.32, 'liso', ROJO);
  aviso('frente', 8.7, 12.3, 5.04, 5.71, -0.33, "Pan Pa' Ya!", {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 13.1, 13.85, 5.04, 5.24, -0.33, 'Coca-Cola', {fondo: ROJO, tinta: 0xffffff});

  logo('der', -0.24, 0.7, 4.94, 5.81, 15.01, 1);
  logo('der', 8.32, 9.26, 4.94, 5.81, 15.01, 1);
  pano('der', 0.74, 8.28, 4.94, 5.81, 15.01, 'liso', 0xe8d5d6);
  pano('der', 0.8, 8.22, 5.0, 5.75, 15.02, 'liso', ROJO);
  aviso('der', 2.5, 6.4, 5.04, 5.71, 15.03, "Pan Pa' Ya!", {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 7.3, 8.1, 5.04, 5.24, 15.03, 'Coca-Cola', {fondo: ROJO, tinta: 0xffffff});

  // ---------- stone plinth / planter ----------
  caja(2.05, 15.48, 0, 0.92, -1.46, 0, 'concreto', 0x5c5952);
  techo(2.3, 15.3, -1.25, -0.02, 0.935, 'liso', 0x59623a);
  caja(2.05, 15.48, 0.92, 0.97, -1.48, -1.25, 'concreto', 0x858075);
  const tonos = [0x77736a, 0x6b675f, 0x837e73, 0x716c60, 0x7c786f];
  rejilla(2.05, 15.48, 0, 0.92, 26, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -1.48, 'concreto', tonos[(i * 7 + j * 3 + i * j) % 5]);
  }, {margenX: 0.02, margenY: 0.015});
  caja(XD, 15.48, 0, 0.92, 0, 0.8, 'concreto', PIEDRA);
  techo(XD, 15.4, 0, 0.8, 0.935, 'liso', 0x59623a);

  // ---------- right side: Pan Pa' Ya! corner volume ----------
  muroDer(0.3, ZP, 5.0, [[0.9, 4.4, 1.0, 3.4], [5.9, 8.6, 1.25, 3.4]], 'liso', BLANCO);
  caja(XN, XD - 0.02, 5.0, 5.35, 0.3, 9.3, 'liso', BLANCO);
  ventana('der', 0.9, 4.4, 1.0, 3.1, XN, {vidrio: VIDRIO, marco: NEGRO, nx: 4, ny: 1});
  caja(XN, 14.58, 3.1, 3.4, 0.9, 4.4, 'metal', 0x2b2e30);
  caja(XN, 14.5, 1.0, 3.1, 2.61, 2.69, 'metal', NEGRO);
  caja(14.46, 14.53, 1.8, 2.3, 2.45, 2.5, 'metal', 0xc0c3c5);
  caja(14.46, 14.53, 1.8, 2.3, 2.8, 2.85, 'metal', 0xc0c3c5);
  ventana('der', 5.9, 8.6, 1.25, 3.1, XN, {vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1});
  caja(XN, 14.58, 3.1, 3.4, 5.9, 8.6, 'metal', 0x2b2e30);
  aviso('der', 6.0, 8.5, 1.9, 2.15, 14.47, "Pan Pa' Ya!", banda);
  // side entrance steps
  for (let i = 0; i < 5; i++)
    caja(XD, 15.48 - i * 0.15, i * 0.2, (i + 1) * 0.2, 0.8, 5.0, 'concreto', i % 2 ? PASO : 0x98948a);
  caja(XD, 15.3, 0, 0.6, 5.0, ZP, 'concreto', PIEDRA);
  baranda('der', 5.05, 9.3, 0.6, 15.25, {alto: 0.8, color: 0x3a3d3f, cada: 0.4});

  // ---------- right side: small shops behind ----------
  // A: white arched gable with green shopfront
  const VERDE = 0x67b52f;
  muroDer(ZP, 13, 4.5, [[9.95, 12.55, 0.15, 3.0]], 'liso', BLANCO);
  const zc = 11.25, R = 1.45, H = 1.15, N = 14;
  const arco = (i, x) => {
    const t = Math.PI * i / N;
    return [x, 4.5 + Math.sin(t) * H, zc - Math.cos(t) * R];
  };
  for (let i = 0; i < N; i++){
    if (i % 2 === 0){
      cuad([XD, 4.5, zc], arco(i, XD), arco(i + 1, XD), arco(i + 2, XD), 'liso', BLANCO);
      cuad([XN, 4.5, zc], arco(i, XN), arco(i + 1, XN), arco(i + 2, XN), 'liso', BLANCO2);
    }
    cuad(arco(i, XN), arco(i, XD), arco(i + 1, XD), arco(i + 1, XN), 'liso', 0xc9cbcd);
  }
  ventana('der', 9.95, 11.3, 0.15, 3.0, XN, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1});
  ventana('der', 11.3, 12.55, 0.15, 3.0, XN, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, nx: 2});
  caja(XD, 14.76, 0, 3.0, 9.65, 9.95, 'liso', VERDE);
  caja(XD, 14.76, 0, 3.0, 12.55, 12.85, 'liso', VERDE);
  caja(XD, 14.82, 3.0, 3.5, 9.65, 12.85, 'liso', VERDE);

  // B: stone-clad shop with pale blue sign
  muroDer(13, 16.3, 4.7, [[13.4, 14.5, 0.15, 2.7], [14.9, 15.9, 1.0, 2.7]], 'concreto', 0xa39c8e);
  ventana('der', 13.4, 14.5, 0.15, 2.7, XN, {vidrio: VIDRIO, marco: 0x4a4038});
  ventana('der', 14.9, 15.9, 1.0, 2.7, XN, {vidrio: VIDRIO, marco: 0xe5e5e2, nx: 2, ny: 2});
  caja(XD, 14.85, 3.2, 4.2, 13.3, 16.0, 'metal', 0xd9dde4);
  pano('der', 13.35, 15.95, 3.25, 4.15, 14.86, 'liso', 0xb9c8e6);
  pano('der', 13.35, 15.95, 3.25, 3.45, 14.87, 'liso', 0x4860a8);

  // C: red timber shopfront with stepped crown
  const ROJO2 = 0xb3262b;
  muroDer(16.3, 20, 4.4, [[16.75, 17.75, 0.15, 2.7], [18.05, 19.55, 0.8, 2.7]], 'liso', ROJO2);
  ventana('der', 16.75, 17.75, 0.15, 2.7, XN, {vidrio: VIDRIO, marco: 0xeee6da, nx: 2, ny: 1});
  ventana('der', 18.05, 19.55, 0.8, 2.7, XN, {vidrio: VIDRIO, marco: 0xeee6da, nx: 3, ny: 2});
  for (let i = 0; i < 4; i++) caja(XD, 14.73, 0.12 + i * 0.17, 0.16 + i * 0.17, 17.9, 19.9, 'liso', 0x8a1b20);
  cuad([XD, 4.4, 16.6], [XD, 4.95, 17.5], [XD, 4.95, 18.8], [XD, 4.4, 19.7], 'liso', ROJO2);
  cuad([XN, 4.4, 16.6], [XN, 4.95, 17.5], [XN, 4.95, 18.8], [XN, 4.4, 19.7], 'liso', ROJO2);
  cuad([XN, 4.4, 16.6], [XD, 4.4, 16.6], [XD, 4.95, 17.5], [XN, 4.95, 17.5], 'liso', 0x8a1b20);
  cuad([XN, 4.95, 17.5], [XD, 4.95, 17.5], [XD, 4.95, 18.8], [XN, 4.95, 18.8], 'liso', 0x8a1b20);
  cuad([XN, 4.95, 18.8], [XD, 4.95, 18.8], [XD, 4.4, 19.7], [XN, 4.4, 19.7], 'liso', 0x8a1b20);
  caja(XD, 14.82, 3.15, 3.85, 16.9, 19.4, 'liso', 0x2a2322);
  pano('der', 16.98, 19.32, 3.22, 3.78, 14.83, 'liso', 0xe9dfd0);
  pano('der', 17.05, 19.25, 3.29, 3.71, 14.84, 'liso', ROJO2);

  // D: plain white end shop
  muroDer(20, 23.2, 4.8, [[20.4, 21.4, 0.15, 2.7], [21.7, 22.8, 1.0, 2.7]], 'liso', BLANCO);
  ventana('der', 20.4, 21.4, 0.15, 2.7, XN, {vidrio: VIDRIO, marco: 0x3a3d3f});
  ventana('der', 21.7, 22.8, 1.0, 2.7, XN, {vidrio: VIDRIO, marco: 0x3a3d3f, nx: 2});
  caja(XD, 15.15, 2.95, 3.05, 20.2, 23.0, 'metal', 0x55585a);

  // ---------- back: service wall with small high windows ----------
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.6 + i * 3.2, 2.9 + i * 3.2, 2.2, 3.1, 23.2 - 0.06, {vidrio: 0x44504f, marco: 0x6a6d6f, nx: 2});
  pano('izq', 0.3, 23.2, 0, 0.5, -0 + 0, 'liso', 0xb9bbbc);

  // ---------- roof: skylights and kitchen equipment ----------
  caja(7.2, 9.4, 4.3, 4.6, 4.5, 6.3, 'liso', 0xb8babb);
  techo(7.3, 9.3, 4.6, 6.2, 4.62, 'vidrio', 0x8fa3aa);
  caja(11.2, 12.4, 4.3, 5.1, 6.6, 7.7, 'metal', 0xa5a8aa);
  caja(2.0, 2.5, 4.3, 5.2, 6.8, 7.3, 'metal', GRIS);
  caja(4.6, 6.4, 4.3, 4.6, 14.5, 17, 'liso', 0xb8babb);
  techo(4.7, 6.3, 14.6, 16.9, 4.62, 'vidrio', 0x8fa3aa);
  for (const z of [12.9, 16.2, 19.9]) caja(0.25, XN, 4.3, 4.6, z, z + 0.18, 'liso', BLANCO2);
}
