export const medidas = { ancho: 13.5, fondo: 30.2, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x98948c, CREMA = 0xd3cfc4, BLANCO = 0xc9c5bb, LATERAL = 0x8f8c86;
  const ROJO = 0xb5291f, OSCURO = 0x24262a, VID = 0x9fb4b8, VIDOSC = 0x2d3438, MARCO = 0x4a4e50;
  const TECHO = 0x34353a, GRIS = 0x6d6f72;
  const W = 13.5, ZT = 22, H1 = 5.65, HT = 21.4;

  // ---------- massing ----------
  caja(0, W, 0, 4.9, 2.6, ZT, 'concreto', LATERAL);
  caja(0, W, 4.9, HT, 0.3, ZT, 'concreto', LATERAL);
  // lower rear volumes following the lot
  caja(0, 7, 0, 10.4, ZT, 26.75, 'concreto', LATERAL);
  caja(7, W, 0, 10.4, ZT, 30.05, 'concreto', LATERAL);
  techo(0.2, 6.9, ZT, 26.55, 10.42, 'concreto', 0x7d7b77);
  techo(7.1, 13.3, ZT, 29.85, 10.42, 'concreto', 0x7d7b77);
  caja(0, 7, 10.4, 11, 26.6, 26.75, 'concreto', LATERAL);
  caja(7, W, 10.4, 11, 29.9, 30.05, 'concreto', LATERAL);
  caja(0, 0.15, 10.4, 11, ZT, 26.6, 'concreto', LATERAL);
  caja(13.35, W, 10.4, 11, ZT, 29.9, 'concreto', LATERAL);
  caja(6.95, 7.1, 10.4, 11, 26.6, 29.9, 'concreto', LATERAL);

  // ---------- stone facade skin with real openings ----------
  const huecos = [
    [0.5, 8.95, 6.5, 8.85],
    [10.2, 11.85, 6.6, 8.1],
    [5.8, 9.1, 10.4, 12.5],
    [9.1, 13.0, 10.4, HT],
    [5.8, 7.7, 14.05, 19.95],
    [8.15, 8.85, 17.3, 17.95],
    [8.15, 8.85, 14.75, 15.4],
    [4.85, 5.4, 17.1, 17.7],
    [3.95, 4.5, 17.1, 17.7],
    [4.85, 5.4, 14.6, 15.2],
    [3.95, 4.5, 14.6, 15.2]
  ];
  const orden = (a) => a.sort((p, q) => p - q).filter((v, i, r) => i === 0 || v - r[i - 1] > 0.001);
  const xs = orden([0, W].concat(...huecos.map(h => [h[0], h[1]])));
  const ys = orden([H1, HT].concat(...huecos.map(h => [h[2], h[3]])));
  for (let j = 0; j < ys.length - 1; j++) {
    const ym = (ys[j] + ys[j + 1]) / 2;
    let ini = -1;
    for (let i = 0; i < xs.length; i++) {
      let lleno = false;
      if (i < xs.length - 1) {
        const xm = (xs[i] + xs[i + 1]) / 2;
        lleno = !huecos.some(h => xm > h[0] && xm < h[1] && ym > h[2] && ym < h[3]);
      }
      if (lleno && ini < 0) ini = xs[i];
      if (!lleno && ini >= 0) {
        caja(ini, xs[i], ys[j], ys[j + 1], 0, 0.3, 'ladrillo', PIEDRA);
        ini = -1;
      }
    }
  }

  // ---------- upper glazing ----------
  const fino = { vidrio: VID, marco: 0x6f7778, grosor: 0.05, saliente: 0.04 };
  ventana('frente', 0.5, 8.95, 6.5, 8.85, 0.24, { vidrio: 0x5d6e70, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1 });
  ventana('frente', 9.1, 13.0, 10.4, HT, 0.1, { ...fino, nx: 4, ny: 6 });
  ventana('frente', 5.8, 9.1, 10.4, 12.5, 0.1, { ...fino, nx: 3, ny: 1 });
  ventana('frente', 5.8, 7.7, 14.05, 19.95, 0.2, { ...fino, nx: 2, ny: 5 });
  for (const h of huecos.slice(5))
    ventana('frente', h[0], h[1], h[2], h[3], 0.2, { vidrio: 0x7f9296, marco: MARCO, grosor: 0.05, saliente: 0.04 });

  // sills
  caja(0.45, 9.0, 6.42, 6.5, -0.05, 0.2, 'concreto', BLANCO);
  caja(5.75, 13.05, 10.32, 10.4, -0.05, 0.2, 'concreto', BLANCO);
  caja(5.75, 7.75, 13.98, 14.05, -0.05, 0.2, 'concreto', BLANCO);

  // open awning sash in the tall window
  cuad([5.85, 17.5, 0.14], [6.72, 17.5, 0.14], [6.72, 16.55, -0.6], [5.85, 16.55, -0.6], 'metal', 0xe2e6e6);
  pano('frente', 5.87, 6.7, 16.35, 17.45, 0.13, 'liso', 0x202528);

  // projecting concrete window boxes
  const cajon = (x0, x1, y0, y1, a0, a1, b0, b1) => {
    const z0 = -0.5, z1 = 0.3;
    caja(x0, a0, y0, y1, z0, z1, 'concreto', BLANCO);
    caja(a1, x1, y0, y1, z0, z1, 'concreto', BLANCO);
    caja(a0, a1, y0, b0, z0, z1, 'concreto', BLANCO);
    caja(a0, a1, b1, y1, z0, z1, 'concreto', BLANCO);
    ventana('frente', a0, a1, b0, b1, 0.0, { vidrio: 0x8a9b9e, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 2 });
  };
  cajon(9.9, 12.2, 6.1, 8.6, 10.25, 11.8, 6.6, 8.1);
  cajon(10.0, 12.2, 15.7, 18.1, 10.35, 11.85, 16.3, 17.5);

  // small vents in the stone
  for (const v of [[8.0, 9.75], [8.05, 5.95], [3.2, 5.95]]) {
    pano('frente', v[0], v[0] + 0.25, v[1], v[1] + 0.2, -0.01, 'metal', 0x5a5a58);
  }

  // ---------- slab band over the ground floor ----------
  caja(0, W, 4.9, H1, -0.15, 2.7, 'concreto', CREMA);
  caja(0, W, H1, H1 + 0.06, -0.2, 0.05, 'concreto', 0xb9b5ab);

  // ---------- ground floor: left entrance (Confecoop) ----------
  caja(0, 2.7, 2.2, 4.9, 0.5, 2.6, 'concreto', CREMA);
  caja(0, 0.45, 0, 4.9, 0.1, 2.6, 'concreto', GRIS);
  caja(2.45, 2.7, 0, 2.2, 0.5, 2.6, 'concreto', GRIS);
  ventana('frente', 0.45, 2.7, 2.95, 4.9, 0.48, { vidrio: 0xa5b1ae, marco: 0x8a8d8c, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  caja(0.45, 2.7, 2.2, 2.95, 0.35, 0.55, 'concreto', CREMA);
  aviso('frente', 0.75, 2.4, 2.62, 2.88, 0.33, 'Edificio Confecoop', { fondo: CREMA, tinta: 0x2a2a2a });
  aviso('frente', 0.75, 2.4, 2.3, 2.56, 0.33, 'CRA 15 97-40', { fondo: CREMA, tinta: 0x2a2a2a });
  caja(0.45, 2.45, 0, 2.2, 1.3, 2.6, 'liso', OSCURO);
  ventana('frente', 0.45, 2.45, 0.05, 2.2, 1.28, { vidrio: VIDOSC, marco: 0x1c1d1f, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1 });
  for (let i = 0; i < 9; i++) {
    const x = 0.55 + i * 0.225;
    caja(x, x + 0.03, 0, 2.2, 1.12, 1.16, 'metal', 0x2a2a2c);
  }

  // ---------- ground floor: red portal with shop ----------
  caja(2.7, 3.12, 0, 4.9, -0.05, 2.6, 'liso', ROJO);
  caja(7.62, 8.05, 0, 4.9, -0.05, 2.6, 'liso', ROJO);
  caja(3.12, 7.62, 4.5, 4.9, -0.05, 2.6, 'liso', ROJO);
  caja(3.12, 5.6, 0, 4.5, 0.45, 2.6, 'liso', OSCURO);
  ventana('frente', 3.12, 5.6, 0.1, 4.5, 0.42, { vidrio: VIDOSC, marco: 0x1b1c1e, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2 });
  // entrance stairs inside the portal
  const N = 9;
  for (let i = 0; i < N; i++)
    caja(5.6, 7.62, i * 0.18, (i + 1) * 0.18, 0.25 + i * 0.2, 2.6, 'concreto', i % 2 ? 0xb4b4ae : 0xc0c0ba);
  ventana('frente', 5.6, 7.62, 1.62, 4.5, 2.5, { vidrio: VIDOSC, marco: 0x55595b, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  // glass transom above the stairs
  ventana('frente', 5.6, 7.62, 2.85, 4.5, 0.42, { vidrio: VIDOSC, marco: 0x1b1c1e, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  // shop sign with red triangular logo
  caja(3.15, 5.95, 2.88, 3.72, 0.28, 0.45, 'liso', 0x111214);
  aviso('frente', 3.95, 5.85, 3.25, 3.65, 0.26, 'elemento', { fondo: 0x111214, tinta: 0xf2f2f2 });
  aviso('frente', 3.95, 5.85, 2.98, 3.22, 0.26, 'arquitectónico', { fondo: 0x111214, tinta: 0xd8d8d8 });
  cuad([3.22, 3.2, 0.26], [3.9, 3.2, 0.26], [3.9, 3.62, 0.26], [3.78, 3.62, 0.26], 'liso', 0xd3271f);
  aviso('frente', 3.17, 4.2, 2.28, 2.52, 0.33, 'ARRIENDA', { fondo: 0xf0eeea, tinta: 0xc0271f });
  aviso('frente', 3.17, 4.2, 2.04, 2.28, 0.33, '317 3700766', { fondo: 0xc0271f, tinta: 0xffffff });
  aviso('frente', 3.17, 4.2, 1.8, 2.04, 0.33, '320 4665203', { fondo: 0xc0271f, tinta: 0xffffff });
  aviso('frente', 3.17, 4.2, 1.56, 1.8, 0.33, 'VENDE', { fondo: 0xf0eeea, tinta: 0xc0271f });

  // ---------- ground floor: right shop window and garage ----------
  caja(8.05, W, 2.15, 4.9, 0.5, 2.6, 'concreto', CREMA);
  caja(8.05, 12.95, 0, 2.15, 0.9, 2.6, 'liso', 0x1d1c1d);
  caja(12.95, W, 0, 4.9, 0, 2.6, 'concreto', GRIS);
  ventana('frente', 8.05, 12.95, 2.95, 4.9, 0.48, { vidrio: 0xa5b1ae, marco: 0x8a8d8c, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1 });
  caja(8.05, 12.95, 2.15, 2.95, 0.3, 0.55, 'concreto', CREMA);
  aviso('frente', 10.0, 10.85, 2.42, 2.72, 0.28, '97 34', { fondo: CREMA, tinta: 0x2a2a2a });
  aviso('frente', 11.0, 11.25, 2.4, 2.74, 0.28, 'P', { fondo: 0xe6dfc0, tinta: 0x2a2a2a });
  aviso('frente', 10.1, 11.05, 3.6, 4.3, 0.4, 'SE VENDE', { fondo: 0xe6cf2e, tinta: 0x1a1a1a });
  for (let i = 0; i <= 26; i++) {
    const x = 8.09 + i * 0.185;
    caja(x, x + 0.04, 0.05, 2.15, 0.5, 0.54, 'metal', 0x2b2829);
  }
  for (const y of [0.05, 0.75, 1.45, 2.07])
    caja(8.05, 12.95, y, y + 0.07, 0.48, 0.56, 'metal', 0x2b2829);
  caja(10.43, 10.55, 0, 2.15, 0.45, 0.57, 'metal', 0x232122);
  // security camera on the right corner
  caja(12.9, 13.3, 5.05, 5.18, -0.45, -0.14, 'metal', 0xd9d9d6);

  // ---------- glazed top strip ----------
  caja(0.1, 13.4, HT, 22.0, 0.2, 21.8, 'concreto', 0x77777a);
  ventana('frente', 0.1, 13.4, HT, 22.0, 0.17, { vidrio: 0x7d8d92, marco: 0x45484b, grosor: 0.05, saliente: 0.05, nx: 14, ny: 1 });
  ventana('der', 0.3, 7.5, HT, 22.0, 13.42, { vidrio: 0x7d8d92, marco: 0x45484b, grosor: 0.05, saliente: 0.04, nx: 7, ny: 1 });

  // ---------- gently curved dark roof ----------
  const S = 18, zf = -0.4, zb = ZT, yb = 21.95;
  const alt = (x) => {
    const t = Math.min(1, x / 10.5);
    return 22.3 + 1.0 * Math.sin(t * Math.PI / 2);
  };
  for (let i = 0; i < S; i++) {
    const a = W * i / S, b = W * (i + 1) / S, ya = alt(a), yc = alt(b);
    cuad([a, ya, zf], [b, yc, zf], [b, yc, zb], [a, ya, zb], 'metal', TECHO);
    cuad([a, yb, zf], [b, yb, zf], [b, yc, zf], [a, ya, zf], 'metal', 0x2c2d33);
    cuad([a, yb, zb], [b, yb, zb], [b, yc, zb], [a, ya, zb], 'metal', TECHO);
  }
  cuad([0, yb, zf], [W, yb, zf], [W, yb, zb], [0, yb, zb], 'liso', 0x4b4b4e);
  cuad([0, yb, zf], [0, yb, zb], [0, alt(0), zb], [0, alt(0), zf], 'metal', TECHO);
  cuad([W, yb, zf], [W, yb, zb], [W, alt(W), zb], [W, alt(W), zf], 'metal', TECHO);

  // ---------- rear facades ----------
  const tras = { vidrio: 0x7f9296, marco: MARCO, nx: 2, ny: 1 };
  rejilla(0.6, 12.9, 11.2, 21.2, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT, tras);
  }, { margenX: 0.5, margenY: 0.8 });
  rejilla(0.4, 6.6, 5.6, 10.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.75, tras);
  }, { margenX: 0.5, margenY: 1.2 });
  rejilla(7.4, 13.1, 5.6, 10.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.05, tras);
  }, { margenX: 0.5, margenY: 1.2 });
  ventana('fondo', 8.2, 12.3, 1.2, 3.4, 30.05, { vidrio: 0x7f9296, marco: MARCO, nx: 4, ny: 1 });
  pano('fondo', 1.2, 2.3, 0, 2.2, 26.77, 'metal', 0x4a4c4e);
  ventana('fondo', 3.2, 6.2, 1.2, 3.2, 26.75, { vidrio: 0x7f9296, marco: MARCO, nx: 3, ny: 1 });
}
