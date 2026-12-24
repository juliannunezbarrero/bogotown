export const medidas = { ancho: 77.5, fondo: 23, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0x94704f, OCRE2 = 0x8a6a4c, CREMA = 0xc9c4ac, OSCURO = 0x2a2522;
  const VID = 0x39424a, VIDT = 0x2f3640, MARCO = 0x3a2f29, CLARO = 0x8d9290, METAL = 0x2c2c2e;
  const cols = [1.93, 10.8, 19.75, 28.7, 37.75, 45.2, 52.6, 60.0, 67.8, 75.47];
  // lower walls and columns run up into the top storey so both volumes interlock
  const EMPOTRE = 11.35;

  // ---------- Lower volume (recessed core, three storeys) ----------
  caja(1.75, 75.65, 3.85, 11.0, 2.6, 20.4, 'liso', OSCURO);
  caja(1.75, 37.9, 0, 3.85, 2.6, 20.4, 'liso', OSCURO);
  caja(45.1, 75.65, 0, 3.85, 2.6, 20.4, 'liso', OSCURO);
  caja(37.9, 45.1, 0, 3.85, 4.5, 20.4, 'liso', 0x4a3d33);

  // glazed strip for one bay, on front or back
  const tira = (cara, a, b, y0, y1, p, n, seed, vid) => {
    const s = cara === 'frente' ? -1 : 1;
    ventana(cara, a, b, y0, y1, p, {vidrio: vid, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: n, ny: 1});
    const w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      // narrow opening vent beside alternate mullions
      if ((k + seed) % 2 === 0) {
        const xm = a + k * w + w * 0.27;
        pano(cara, xm - 0.03, xm + 0.03, y0 + 0.05, y1 - 0.05, p + s * 0.05, 'metal', MARCO);
      }
      // drawn blinds behind some panes
      if ((k * 3 + seed * 5) % 11 === 1) {
        pano(cara, a + k * w + 0.08, a + (k + 1) * w - 0.08, y0 + 0.1, y1 - 0.1, p + s * 0.035, 'vidrio', CLARO);
      }
    }
  };

  for (let f = 0; f < 2; f++) {
    const cara = f === 0 ? 'frente' : 'fondo';
    const p = f === 0 ? 2.6 : 20.4;
    const z = (d0, d1) => f === 0 ? [p - d1, p - d0] : [p + d0, p + d1];
    const banda = (a, b, y0, y1, d, c) => {
      const q = z(0, d);
      caja(a, b, y0, y1, q[0], q[1], 'liso', c);
    };
    banda(1.65, 75.75, 3.85, 6.2, 0.25, OCRE);
    banda(1.65, 75.75, 7.65, 9.35, 0.25, OCRE);
    banda(1.65, 75.75, 10.85, EMPOTRE, 0.25, OCRE2);
    for (let i = 0; i < 9; i++) {
      const a = cols[i] + 0.32, b = cols[i + 1] - 0.32;
      tira(cara, a, b, 6.2, 7.65, p, 4, i + 1 + f, VID);
      tira(cara, a, b, 9.35, 10.85, p, 4, i + 4 + f, VID);
      if (f === 0 && i === 4) continue;
      tira(cara, a, b, 1.25, 3.85, p, 5, i + 2 + f, 0x343a3d);
      const tr = f === 0 ? p - 0.05 : p + 0.05;
      pano(cara, a, b, 3.02, 3.09, tr, 'metal', MARCO);
      banda(a, b, 0.55, 1.25, 0.55, OCRE);
      pano(cara, a, b, 0.55, 0.62, f === 0 ? p - 0.56 : p + 0.56, 'liso', 0x6d503a);
    }
    // cream columns, slightly wider towards the foot
    for (let i = 0; i < 10; i++) {
      const c = cols[i], q = z(0, 0.8), r = z(0, 0.88);
      caja(c - 0.31, c + 0.31, 3.6, EMPOTRE, q[0], q[1], 'concreto', CREMA);
      caja(c - 0.36, c + 0.36, 0, 3.6, r[0], r[1], 'concreto', CREMA);
    }
  }

  // ---------- Lower side facades: panels, pilasters and vertical slits ----------
  const cortes = [4.3, 7.0, 9.7, 12.4, 15.1, 17.8];
  for (let s = 0; s < 2; s++) {
    const cara = s === 0 ? 'izq' : 'der';
    const xi = s === 0 ? 1.55 : 75.65, xe = s === 0 ? 1.75 : 75.85;
    const plano = s === 0 ? 1.75 : 75.65;
    let ini = 2.6;
    for (let k = 0; k <= cortes.length; k++) {
      const fin = k < cortes.length ? cortes[k] - 0.3 : 20.4;
      caja(xi, xe, 0.4, EMPOTRE, ini, fin, 'liso', OCRE);
      if (k < cortes.length) {
        ventana(cara, fin, fin + 0.6, 1.25, 10.8, plano, {vidrio: VID, marco: MARCO, nx: 1, ny: 6});
        caja(xi, xe, 0.4, 1.25, fin, fin + 0.6, 'liso', OCRE);
        ini = fin + 0.6;
        // cream pilaster beside the slit
        const px0 = s === 0 ? 1.35 : 75.85, px1 = s === 0 ? 1.55 : 76.05;
        caja(px0, px1, 0, EMPOTRE, ini + 0.02, ini + 0.4, 'concreto', CREMA);
      }
    }
    // deep cream corner piers
    const c0 = s === 0 ? 1.45 : 75.7, c1 = s === 0 ? 1.8 : 75.95;
    caja(c0, c1, 0, EMPOTRE, 1.75, 3.2, 'concreto', CREMA);
    caja(c0, c1, 0, EMPOTRE, 19.8, 21.2, 'concreto', CREMA);
  }

  // ---------- Soffit of the overhang: joins the lower core to the top storey ----------
  const Y = 11.0;
  const sofito = (a, b, c, d) => cuad([a[0], Y, a[1]], [b[0], Y, b[1]], [c[0], Y, c[1]], [d[0], Y, d[1]], 'liso', OCRE2);
  // ring from the core's top corners out to the top storey's bottom corners
  sofito([0.25, 1.15], [77.35, 1.15], [75.65, 2.6], [1.75, 2.6]);
  sofito([0.25, 21.85], [77.35, 21.85], [75.65, 20.4], [1.75, 20.4]);
  sofito([0.25, 1.15], [1.75, 2.6], [1.75, 20.4], [0.25, 21.85]);
  sofito([77.35, 1.15], [75.65, 2.6], [75.65, 20.4], [77.35, 21.85]);
  // edge strips under the spandrels and the projecting centre
  sofito([0.12, 1.0], [77.48, 1.0], [77.48, 1.15], [0.12, 1.15]);
  sofito([0.12, 21.85], [77.48, 21.85], [77.48, 22.0], [0.12, 22.0]);
  sofito([37.4, 0.0], [60.3, 0.0], [60.3, 1.0], [37.4, 1.0]);
  sofito([35.4, 22.0], [58.3, 22.0], [58.3, 23.0], [35.4, 23.0]);

  // ---------- Cantilevered top storey ----------
  caja(0.25, 77.35, 11.0, 14.5, 1.15, 21.85, 'liso', OCRE);
  caja(37.5, 60.2, 11.0, 14.5, 0.15, 1.2, 'liso', OCRE);
  caja(35.5, 58.2, 11.0, 14.5, 21.8, 22.85, 'liso', OCRE);

  // continuous spandrel and parapet, stepped in plan: [x0, x1, z0, z1]
  const tramos = [
    [2.1, 37.4, 1.0, 1.2], [37.4, 60.3, 0.0, 0.2], [60.3, 75.6, 1.0, 1.2],
    [2.1, 35.4, 21.8, 22.0], [35.4, 58.3, 22.8, 23.0], [58.3, 75.6, 21.8, 22.0]
  ];
  for (const t of tramos) {
    caja(t[0], t[1], 11.0, 12.75, t[2], t[3], 'liso', OCRE);
    caja(t[0], t[1], 14.15, 14.9, t[2], t[3], 'liso', OCRE);
    caja(t[0], t[1], 14.9, 14.96, t[2], t[3], 'metal', 0x4a4038);
  }
  // lower spandrel at the glazed corners
  for (const e of [[0.12, 2.1], [75.6, 77.48]]) {
    for (const q of [[1.0, 1.2], [21.8, 22.0]]) {
      caja(e[0], e[1], 11.0, 12.45, q[0], q[1], 'liso', OCRE);
      caja(e[0], e[1], 14.15, 14.9, q[0], q[1], 'liso', OCRE);
      caja(e[0], e[1], 14.9, 14.96, q[0], q[1], 'metal', 0x4a4038);
    }
    ventana('frente', e[0] + 0.14, e[1] - 0.12, 12.45, 14.15, 1.15, {vidrio: VIDT, marco: MARCO, nx: 1, ny: 1});
    ventana('fondo', e[0] + 0.14, e[1] - 0.12, 12.45, 14.15, 21.85, {vidrio: VIDT, marco: MARCO, nx: 1, ny: 1});
  }
  // side parapets and returns of the projecting centre
  caja(0.12, 0.32, 14.15, 14.96, 1.2, 21.8, 'liso', OCRE);
  caja(77.28, 77.48, 14.15, 14.96, 1.2, 21.8, 'liso', OCRE);
  caja(37.4, 37.6, 14.15, 14.96, 0.2, 1.2, 'liso', OCRE);
  caja(60.1, 60.3, 14.15, 14.96, 0.2, 1.2, 'liso', OCRE);
  caja(35.4, 35.6, 14.15, 14.96, 21.8, 22.8, 'liso', OCRE);
  caja(58.1, 58.3, 14.15, 14.96, 21.8, 22.8, 'liso', OCRE);

  // ribbon windows
  const cinta = (cara, a, b, p, modulos, seed) => {
    const w = (b - a) / modulos;
    for (let i = 0; i < modulos; i++) {
      tira(cara, a + i * w, a + (i + 1) * w, 12.75, 14.15, p, 4, seed + i * 2, VIDT);
    }
  };
  cinta('frente', 2.1, 37.4, 1.15, 4, 2);
  cinta('frente', 37.5, 60.2, 0.15, 3, 4);
  cinta('frente', 60.3, 75.6, 1.15, 2, 6);
  cinta('fondo', 2.1, 35.4, 21.85, 4, 3);
  cinta('fondo', 35.5, 58.2, 22.85, 3, 5);
  cinta('fondo', 58.3, 75.6, 21.85, 2, 1);

  // side windows of the top storey
  for (const s of [['izq', 0.25], ['der', 77.35]]) {
    ventana(s[0], 1.25, 3.3, 12.45, 14.15, s[1], {vidrio: VIDT, marco: MARCO, nx: 2, ny: 1});
    ventana(s[0], 6.2, 7.0, 12.3, 14.1, s[1], {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
    ventana(s[0], 10.4, 11.3, 11.4, 13.9, s[1], {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
    ventana(s[0], 15.5, 16.3, 12.3, 14.1, s[1], {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  }

  // service balcony on the right side, beneath the overhang
  caja(75.8, 77.4, 8.0, 8.12, 11.0, 17.0, 'metal', METAL);
  baranda('der', 11.0, 17.0, 8.12, 77.35, {alto: 1.05, color: METAL, cada: 0.4});
  baranda('frente', 75.85, 77.35, 8.12, 11.05, {alto: 1.05, color: METAL, cada: 0.4});
  baranda('fondo', 75.85, 77.35, 8.12, 16.95, {alto: 1.05, color: METAL, cada: 0.4});

  // ---------- Entrance: stairs, portico and recessed doors ----------
  const LOSA = 0xa79a88;
  for (let i = 0; i < 8; i++) {
    caja(37.9, 44.3, i * 0.157, (i + 1) * 0.157, -1.3 + i * 0.3, 1.2, 'concreto', LOSA);
  }
  caja(37.5, 45.3, 0, 1.256, 1.1, 4.5, 'concreto', LOSA);
  // stair cheeks
  caja(36.9, 37.9, 0, 1.3, -1.3, 2.6, 'concreto', CREMA);
  caja(44.3, 45.3, 0, 1.3, -1.3, 2.6, 'concreto', CREMA);
  caja(45.3, 46.1, 0, 1.25, 0.4, 2.6, 'liso', OCRE);
  // portico pillars
  for (const x of [37.4, 44.8]) {
    caja(x - 0.36, x + 0.36, 1.3, 4.3, -1.1, -0.4, 'concreto', CREMA);
  }
  // canopy
  caja(36.0, 45.5, 4.3, 4.78, -1.44, 2.5, 'concreto', CREMA);
  caja(35.95, 45.55, 4.78, 4.86, -1.48, 2.5, 'liso', 0x65503f);
  inclinado(36.1, 45.4, 4.86, -1.4, 5.15, 2.35, 'liso', 0x65503f);
  cuad([36.1, 4.86, -1.4], [36.1, 4.86, 2.35], [36.1, 5.15, 2.35], [36.1, 4.86, -1.4], 'liso', 0x65503f);
  cuad([45.4, 4.86, -1.4], [45.4, 4.86, 2.35], [45.4, 5.15, 2.35], [45.4, 4.86, -1.4], 'liso', 0x65503f);
  aviso('frente', 41.2, 43.2, 4.35, 4.75, -1.46, '97-51', {fondo: CREMA, tinta: 0x231f1c});
  // recessed doors
  ventana('frente', 38.1, 40.2, 1.256, 3.8, 4.5, {vidrio: 0x2c3236, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 40.2, 42.8, 1.256, 3.8, 4.5, {vidrio: 0x394248, marco: 0x57504a, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 42.8, 44.9, 1.256, 3.8, 4.5, {vidrio: 0x2c3236, marco: MARCO, nx: 2, ny: 1});
  // central stair handrails
  for (const x of [41.5, 41.75]) {
    for (let i = 0; i < 4; i++) {
      const k = i * 2, y = (k + 1) * 0.157, z = -1.15 + k * 0.3;
      caja(x - 0.025, x + 0.025, y, y + 0.95, z - 0.025, z + 0.025, 'metal', METAL);
    }
    cuad([x - 0.03, 1.09, -1.18], [x + 0.03, 1.09, -1.18], [x + 0.03, 2.06, 0.68], [x - 0.03, 2.06, 0.68], 'metal', METAL);
    cuad([x, 1.02, -1.18], [x, 1.1, -1.18], [x, 2.07, 0.68], [x, 1.99, 0.68], 'metal', METAL);
  }

  // ---------- Roof ----------
  const TECHO = 0x77736c;
  techo(0.3, 77.3, 1.2, 21.8, 14.53, 'concreto', TECHO);
  techo(37.6, 60.1, 0.2, 1.2, 14.53, 'concreto', TECHO);
  techo(35.6, 58.1, 21.8, 22.8, 14.53, 'concreto', TECHO);

  // antenna masts with short crossbars
  const mastil = (x, z, h, r) => {
    caja(x - 0.3, x + 0.3, 14.5, 14.75, z - 0.3, z + 0.3, 'concreto', 0x807b73);
    caja(x - r, x + r, 14.7, h, z - r, z + r, 'metal', 0x55565a);
    for (let y = 16; y < h - 0.3; y += 0.9) {
      caja(x - r - 0.14, x + r + 0.14, y, y + 0.05, z - 0.03, z + 0.03, 'metal', 0x55565a);
    }
  };
  mastil(45.6, 11.0, 22.6, 0.07);
  mastil(45.0, 11.8, 20.3, 0.06);
  mastil(40.0, 11.0, 20.0, 0.04);
  mastil(37.8, 11.5, 16.4, 0.06);
  mastil(37.4, 11.5, 16.1, 0.05);
}
