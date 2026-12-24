export const medidas = { ancho: 19.0, fondo: 32.9, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, NEGRO2 = 0x1b1c1f, GRIS = 0x303338, BLANCO = 0xe9e9e6;
  const MURO = 0x8d8b85, TEJA = 0x7d8083, VID = 0x2b3338;
  const W = 0.6;    // shopfront plane
  const H = 3.7;    // body height
  const TOP = 4.35; // fascia top

  // horizontal face seen from below
  function sofito(x0, x1, z0, z1, y, col){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }

  // ---------- MASSING ----------
  caja(0, 6.75, 0, H, W, 20, 'concreto', GRIS);
  caja(6.75, 11.35, 0, H, 1.6, 20, 'concreto', MURO);
  caja(6.75, 11.35, 2.4, H, 0.5, 1.6, 'liso', NEGRO2);
  sofito(6.75, 11.35, 0.5, 1.6, 2.39, 0xc9c9c4);
  caja(11.35, 19, 0, H, W, 20, 'concreto', NEGRO);
  caja(0, 5, 0, H, 20, 32.6, 'concreto', MURO);
  caja(5, 8, 0, H, 20, 23.8, 'concreto', MURO);
  caja(9.95, 19, 0, H, 20, 32.7, 'concreto', MURO);

  // ---------- ROOF ----------
  function alturaTecho(z){ return 4.05 - 0.3 * (z - 0.7) / 32; }
  function cubierta(x0, x1, z1){
    inclinado(x0, x1, alturaTecho(0.7), 0.7, alturaTecho(z1), z1, 'metal', TEJA);
  }
  cubierta(0.1, 5, 32.5);
  cubierta(5, 8, 23.7);
  cubierta(8, 9.95, 19.9);
  cubierta(9.95, 18.9, 32.6);
  // sheet joints
  for (let i = 0; i < 19; i++) {
    const x = 0.7 + i * 0.97;
    const z1 = x < 4.9 ? 32.4 : x < 7.9 ? 23.6 : x < 9.95 ? 19.8 : 32.5;
    inclinado(x, x + 0.07, alturaTecho(0.7) + 0.02, 0.7, alturaTecho(z1) + 0.02, z1, 'metal', 0x65686b);
  }
  // translucent roof strips
  [[1.8, 2.5, 8, 14], [1.8, 2.5, 20, 26], [6.6, 7.3, 8, 14], [12.5, 13.2, 8, 14], [16.4, 17.1, 8, 14], [14.4, 15.1, 20, 27]].forEach(function(s){
    inclinado(s[0], s[1], alturaTecho(s[2]) + 0.03, s[2], alturaTecho(s[3]) + 0.03, s[3], 'vidrio', 0xb9c4c6);
  });
  // low parapets around the perimeter and the rear patio
  const PY = 4.1;
  caja(0, 0.14, H - 0.1, PY, 0.7, 32.6, 'concreto', MURO);
  caja(18.86, 19, H - 0.1, PY, 0.7, 32.7, 'concreto', MURO);
  caja(0, 5, H - 0.1, PY, 32.46, 32.6, 'concreto', MURO);
  caja(9.95, 19, H - 0.1, PY, 32.56, 32.7, 'concreto', MURO);
  caja(4.86, 5, H - 0.1, PY, 23.8, 32.6, 'concreto', MURO);
  caja(5, 8, H - 0.1, PY, 23.66, 23.8, 'concreto', MURO);
  caja(7.86, 8, H - 0.1, PY, 20, 23.8, 'concreto', MURO);
  caja(8, 9.95, H - 0.1, PY, 19.86, 20, 'concreto', MURO);
  caja(9.95, 10.09, H - 0.1, PY, 20, 32.7, 'concreto', MURO);

  // ---------- FASCIAS ----------
  // Blackbox
  caja(0, 4.6, 2.65, TOP, -0.1, 0.72, 'liso', 0x2b2e33);
  sofito(0, 4.6, -0.1, 0.72, 2.65, NEGRO2);
  pano('frente', 2.28, 2.3, 2.65, TOP, -0.105, 'liso', 0x1d1f22);
  // CellTech
  caja(4.6, 11.35, 2.62, TOP - 0.03, 0, 0.72, 'liso', NEGRO);
  sofito(4.6, 11.35, 0, 0.72, 2.62, NEGRO2);
  [6.85, 9.1].forEach(function(x){
    pano('frente', x, x + 0.02, 2.62, TOP - 0.03, -0.006, 'liso', 0x191a1c);
  });
  // Galeria Moda / Blazer Femme
  caja(11.35, 19, 2.6, TOP, -0.05, 0.72, 'liso', 0x17181b);
  sofito(11.35, 19, -0.05, 0.72, 2.6, NEGRO2);
  for (let i = 1; i < 5; i++) {
    pano('frente', 11.35, 19, 2.6 + i * 0.35, 2.615 + i * 0.35, -0.055, 'liso', 0x25272b);
  }
  // cap flashings
  caja(0, 4.6, TOP, TOP + 0.04, -0.12, 0.74, 'metal', 0x3a3d42);
  caja(4.6, 11.35, TOP - 0.03, TOP + 0.01, -0.02, 0.74, 'metal', 0x36393d);
  caja(11.35, 19, TOP, TOP + 0.04, -0.07, 0.74, 'metal', 0x2a2c30);
  // white conduit and small lamp between the shops
  caja(11.31, 11.37, 2.5, 4.8, -0.12, -0.04, 'metal', 0xd9dad8);
  caja(11.37, 11.72, 3.42, 3.62, -0.2, -0.04, 'liso', 0xd5d5d0);

  // ---------- SIGNS ----------
  aviso('frente', 0.85, 2.6, 3.24, 3.72, -0.13, 'BLACK', {fondo: 0x2b2e33, tinta: 0xf2f2f2});
  aviso('frente', 2.6, 3.82, 3.24, 3.72, -0.13, 'BOX', {fondo: 0x2b2e33, tinta: 0x62b4c6});
  aviso('frente', 1.6, 2.95, 3.04, 3.2, -0.13, 'FITNESS STUDIO', {fondo: 0x2b2e33, tinta: 0xd8dadb});

  caja(7.38, 10.38, 3.24, 3.74, -0.12, 0, 'metal', 0xb9b5ae);
  aviso('frente', 7.43, 10.33, 3.29, 3.69, -0.13, 'CellTech FM', {fondo: 0xd9683a, tinta: 0xf7efe8});

  aviso('frente', 11.78, 14.55, 3.08, 3.62, -0.075, 'Galería Moda', {fondo: 0x17181b, tinta: 0xf2f2f4});
  aviso('frente', 11.8, 13.9, 2.7, 3.02, -0.075, 'Bespoke Tailors', {fondo: 0x17181b, tinta: 0xe6e6e8});
  aviso('frente', 14.2, 14.8, 2.7, 2.9, -0.075, '88-37', {fondo: 0x17181b, tinta: 0xe6e6e8});
  aviso('frente', 15.2, 18.02, 3.08, 3.62, -0.075, 'Blazer Femme', {fondo: 0x17181b, tinta: 0xf2f2f4});
  aviso('frente', 18.3, 18.92, 2.7, 2.9, -0.075, '88-39', {fondo: 0x17181b, tinta: 0xe6e6e8});
  // shield logo
  pano('frente', 18.26, 18.7, 3.25, 3.52, -0.075, 'liso', 0xd6d8da);
  cuad([18.26, 3.25, -0.075], [18.7, 3.25, -0.075], [18.52, 3.04, -0.075], [18.44, 3.04, -0.075], 'liso', 0xd6d8da);
  for (let i = 0; i < 3; i++) {
    pano('frente', 18.31, 18.65, 3.22 + i * 0.1, 3.26 + i * 0.1, -0.082, 'liso', 0x24262a);
  }

  // ---------- BLACKBOX GROUND FLOOR ----------
  caja(0, 0.6, 0, 2.65, 0.35, W, 'liso', GRIS);
  caja(0.6, 4.4, 0, 0.14, 0.42, W, 'liso', 0x3c3f43);
  caja(0.6, 4.4, 2.2, 2.65, 0.42, W, 'liso', NEGRO);
  ventana('frente', 0.62, 4.38, 0.14, 2.2, 0.56, {vidrio: VID, marco: 0x17181a, grosor: 0.06, nx: 2, ny: 1});
  aviso('frente', 2.85, 4.2, 0.42, 0.56, 0.47, 'Dance · Muay thai · Fuerza', {fondo: 0x20262a, tinta: 0xe8e8e8});
  aviso('frente', 2.85, 4.2, 0.26, 0.4, 0.47, 'Running · Pilates · Yoga', {fondo: 0x20262a, tinta: 0xe8e8e8});
  aviso('frente', 0.75, 1.5, 0.28, 0.5, 0.47, '@blackbox_fs', {fondo: 0x20262a, tinta: 0xe8e8e8});
  // triangular "A" logo on the glass
  function trazo(xa, ya, xb, yb){
    cuad([xa, ya, 0.47], [xa + 0.045, ya, 0.47], [xb + 0.045, yb, 0.47], [xb, yb, 0.47], 'liso', 0xe4e6e6);
  }
  trazo(3.45, 1.22, 3.7, 1.8);
  trazo(3.97, 1.22, 3.72, 1.8);
  pano('frente', 3.45, 4.01, 1.2, 1.24, 0.47, 'liso', 0xe4e6e6);
  pano('frente', 3.57, 3.88, 1.42, 1.46, 0.47, 'liso', 0xe4e6e6);
  // directory pillar
  caja(4.4, 4.98, 0, 2.65, 0.35, W, 'liso', NEGRO);
  for (let i = 0; i < 7; i++) {
    pano('frente', 4.5, 4.88, 0.72 + i * 0.15, 0.82 + i * 0.15, 0.34, 'liso', i % 3 === 1 ? 0x7d4b48 : 0x777d82);
  }
  // roller shutter
  pano('frente', 4.98, 6.45, 0, 2.3, 0.57, 'metal', 0x33363b);
  for (let i = 0; i < 19; i++) {
    caja(4.98, 6.45, 0.05 + i * 0.12, 0.11 + i * 0.12, 0.53, 0.58, 'metal', 0x45494f);
  }
  caja(4.98, 6.45, 2.3, 2.65, 0.4, W, 'liso', NEGRO2);
  aviso('frente', 5.35, 6.05, 2.38, 2.52, 0.385, 'BLACKBOX', {fondo: 0x1b1c1f, tinta: 0xc9cccd});
  caja(6.45, 6.78, 0, 2.65, 0.35, W, 'liso', NEGRO);

  // ---------- CELLTECH GROUND FLOOR (recessed open shopfront) ----------
  caja(6.72, 6.8, 0, 2.62, 0.4, 1.6, 'liso', 0xd4d4cf);
  caja(6.8, 11.2, 0, 0.05, 0.4, 1.6, 'liso', 0xb9b3a5);
  caja(6.78, 11.35, 2.2, 2.62, 0.38, 0.75, 'metal', 0x2b2d30);
  for (let i = 0; i < 3; i++) {
    pano('frente', 6.78, 11.35, 2.27 + i * 0.12, 2.3 + i * 0.12, 0.372, 'liso', 0x15171a);
  }
  ventana('frente', 6.85, 8.75, 0.05, 2.38, 1.57, {vidrio: 0x8b9291, marco: 0xd6d6d2, nx: 2, ny: 1});
  ventana('frente', 8.9, 10.55, 0.05, 2.38, 1.57, {vidrio: 0x8b9291, marco: 0xd6d6d2, nx: 2, ny: 1});
  caja(8.77, 8.87, 0, 2.3, 0.42, 0.55, 'metal', 0x1d1e20);
  // counters
  caja(7.0, 8.3, 0.05, 1.0, 1.2, 1.55, 'liso', 0xdcdbd4);
  caja(8.95, 9.35, 0.05, 1.05, 0.95, 1.4, 'liso', 0xe4e3de);
  // side display case with light strips
  caja(10.6, 11.2, 0.05, 2.4, 0.75, 1.6, 'liso', 0xdedfdb);
  ventana('izq', 0.85, 1.52, 0.9, 2.2, 10.6, {vidrio: 0xaebabd, marco: 0xf4f6f6, nx: 1, ny: 3});
  ventana('frente', 10.65, 11.15, 0.9, 2.15, 0.75, {vidrio: 0x9aa5a8, marco: 0xf0f1ef, nx: 1, ny: 3});
  aviso('frente', 10.72, 11.08, 0.95, 1.2, 0.67, 'CLARO', {fondo: 0xc8322d, tinta: 0xffffff});
  caja(11.2, 11.5, 0, 2.62, 0.35, 1.6, 'liso', NEGRO2);

  // ---------- TAILORS GROUND FLOOR ----------
  caja(11.35, 19, 2.18, 2.6, 0.3, W, 'liso', 0x1f1d1c);
  aviso('frente', 11.7, 13.15, 2.24, 2.52, 0.285, 'Suit Experts', {fondo: 0x1f1d1c, tinta: 0xb9ab95});
  caja(11.5, 18.45, 0, 0.16, 0.38, W, 'liso', BLANCO);
  caja(11.5, 18.45, 2.08, 2.18, 0.4, W, 'liso', BLANCO);
  [[11.5, 0.09], [13.46, 0.1], [14.74, 0.14], [17.15, 0.1], [18.36, 0.09]].forEach(function(m){
    caja(m[0], m[0] + m[1], 0, 2.18, 0.4, W, 'liso', BLANCO);
  });
  ventana('frente', 11.59, 13.46, 0.16, 2.08, 0.56, {vidrio: 0x4a4036, marco: BLANCO, grosor: 0.06});
  ventana('frente', 14.88, 17.15, 0.16, 2.08, 0.56, {vidrio: 0x4a4036, marco: BLANCO, grosor: 0.06});
  aviso('frente', 12.05, 12.8, 1.08, 1.2, 0.48, 'Bespoke Suits', {fondo: 0x3a332c, tinta: 0xf0f0ee});
  aviso('frente', 12.05, 12.9, 0.68, 0.8, 0.48, 'Tailored Trousers', {fondo: 0x3a332c, tinta: 0xf0f0ee});
  aviso('frente', 16.45, 17.0, 0.42, 0.58, 0.48, 'Blazer', {fondo: 0x3a332c, tinta: 0xf0f0ee});
  aviso('frente', 13.18, 13.38, 0.25, 0.48, 0.48, 'VISA', {fondo: 0x3b6fae, tinta: 0xffffff});

  // glazed doors behind white grilles with scrollwork
  function aro(cx, cy, r, z){
    const n = 8, g = 0.028;
    for (let k = 0; k < n; k++) {
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, cy + r * sa, z], [cx + r * cb, cy + r * sb, z],
           [cx + (r - g) * cb, cy + (r - g) * sb, z], [cx + (r - g) * ca, cy + (r - g) * sa, z], 'liso', BLANCO);
    }
  }
  function puertaReja(x0, x1){
    ventana('frente', x0, x1, 0.16, 2.08, 0.57, {vidrio: 0x413a33, marco: BLANCO, grosor: 0.05});
    const n = 9, paso = (x1 - x0) / n;
    for (let i = 1; i < n; i++) {
      const x = x0 + i * paso;
      caja(x - 0.013, x + 0.013, 0.1, 2.1, 0.42, 0.45, 'metal', BLANCO);
    }
    [0.2, 0.72, 1.24, 1.98].forEach(function(y){
      caja(x0, x1, y, y + 0.04, 0.41, 0.46, 'metal', BLANCO);
    });
    const p = (x1 - x0) / 4;
    for (let i = 0; i < 4; i++) {
      aro(x0 + (i + 0.5) * p, 0.88, 0.13, 0.405);
      aro(x0 + (i + 0.5) * p, 1.12, 0.12, 0.405);
    }
  }
  puertaReja(13.56, 14.74);
  puertaReja(17.25, 18.36);
  // right end pier
  caja(18.45, 19, 0, 2.6, 0.32, W, 'liso', NEGRO2);

  // ---------- SIDES ----------
  // party walls: slim painted return at the front, concrete joints behind
  pano('izq', 0.6, 3.2, 0, H, -0.0, 'liso', GRIS);
  for (let i = 0; i < 6; i++) {
    const z = 5 + i * 5;
    caja(0, 0.04, 0, PY + 0.02, z, z + 0.25, 'concreto', 0x7b7973);
    caja(18.96, 19, 0, PY + 0.02, z, z + 0.25, 'concreto', 0x7b7973);
  }

  // ---------- BACK AND PATIO (inferred) ----------
  const op = {vidrio: 0x54636a, marco: 0xb8bab8, nx: 2, ny: 1};
  ventana('fondo', 0.6, 2.2, 1.1, 2.5, 32.6, op);
  caja(3.2, 4.2, 0, 2.2, 32.58, 32.64, 'metal', 0x4b4f53);
  ventana('fondo', 10.9, 12.7, 1.1, 2.5, 32.7, op);
  ventana('fondo', 13.7, 15.5, 1.1, 2.5, 32.7, op);
  caja(16.6, 17.7, 0, 2.2, 32.68, 32.74, 'metal', 0x4b4f53);
  ventana('fondo', 5.6, 7.4, 1.0, 2.5, 23.8, op);
  ventana('fondo', 8.5, 9.5, 1.0, 2.5, 20, {vidrio: 0x54636a, marco: 0xb8bab8});
  for (let i = 0; i < 2; i++) {
    ventana('der', 25 + i * 3.6, 26.8 + i * 3.6, 1.0, 2.5, 5, op);
  }
  for (let i = 0; i < 3; i++) {
    ventana('izq', 21.6 + i * 3.6, 23.4 + i * 3.6, 1.0, 2.5, 9.95, op);
  }
}
