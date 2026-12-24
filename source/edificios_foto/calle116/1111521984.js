export const medidas = { ancho: 13.9, fondo: 24.4, alto: 22.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x985f49, LAD2 = 0x84503e, GRIS = 0x9d9c9e, GRISO = 0x77787a;
  const TECHO = 0x3a414c, MARCO = 0x2a2b2e, VID = 0x84939e, CORT = 0xb4bab8;
  const PB = 3.2, H = 2.7, N = 6, TOP = PB + H * N, CORN = TOP + 0.8;

  // ---------- Volumes ----------
  // ground floor, slightly recessed at the front and right side
  caja(0.15, 13.2, 0, PB, 0.55, 6.4, 'ladrillo', LAD);
  caja(5.8, 13.2, 0, PB, 6.4, 24.2, 'ladrillo', LAD);
  caja(0.2, 5.8, 0, PB, 13.65, 18.0, 'ladrillo', LAD2);
  // upper storeys
  caja(0.15, 13.55, PB, TOP, 0.25, 6.4, 'ladrillo', LAD);
  caja(5.8, 13.55, PB, TOP, 6.4, 24.2, 'ladrillo', LAD);
  caja(0.2, 5.8, PB, TOP, 13.65, 18.0, 'ladrillo', LAD2);
  // concrete edge beam above the ground floor
  caja(0.15, 8.8, 2.95, PB + 0.1, 0.18, 0.6, 'concreto', GRIS);
  caja(13.1, 13.62, 2.95, PB + 0.1, 1.8, 24.2, 'concreto', GRIS);
  // projecting corner bay
  caja(8.8, 13.8, 3.0, TOP, -0.2, 1.8, 'ladrillo', LAD);
  // grey vertical bands
  caja(7.2, 8.8, PB, TOP, 0.1, 0.3, 'concreto', GRIS);
  caja(0.15, 0.42, PB, TOP, 0.15, 0.3, 'concreto', GRIS);
  const bandas = [[1.8, 3.4], [7.8, 8.9], [12.9, 14.0], [18.1, 19.2]];
  for (const [a, b] of bandas) caja(13.5, 13.67, PB, TOP, a, b, 'concreto', GRIS);

  // ---------- Dark roof fascia and roof ----------
  caja(0.15, 13.85, TOP, CORN, -0.3, 6.4, 'liso', TECHO);
  caja(5.8, 13.85, TOP, CORN, 6.4, 24.25, 'liso', TECHO);
  caja(0.2, 5.8, TOP, CORN, 13.65, 18.0, 'liso', TECHO);
  techo(0.4, 13.6, 0.0, 6.2, CORN + 0.015, 'concreto', 0x86857f);
  techo(6.05, 13.6, 6.2, 24.0, CORN + 0.015, 'concreto', 0x86857f);
  techo(0.45, 6.05, 13.9, 17.75, CORN + 0.015, 'concreto', 0x86857f);
  // stair and lift head, set back from the street
  caja(7.0, 10.2, CORN, 22.2, 10.5, 15.0, 'ladrillo', LAD2);
  caja(6.9, 10.3, 22.1, 22.3, 10.4, 15.1, 'concreto', GRISO);
  pano('frente', 8.1, 9.0, CORN + 0.02, CORN + 1.1, 10.48, 'metal', 0x55585c);

  // ---------- Upper storeys ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H, a = y + 0.9, b = y + 2.3;
    const alt = f % 2 ? CORT : VID;
    const otro = f % 2 ? VID : CORT;
    const top = f === N - 1;

    // main facade, left part
    ventana('frente', 0.6, 3.0, a, b, 0.25, {vidrio: CORT, marco: MARCO, nx: 3, ny: 1});
    ventana('frente', 3.3, 3.85, a + 0.75, b, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05});
    pano('frente', 3.88, 4.4, a + 0.75, b, 0.23, 'metal', 0x4a4340);
    for (let k = 0; k < 4; k++) {
      const yy = a + 0.83 + k * 0.15;
      caja(3.88, 4.4, yy, yy + 0.05, 0.18, 0.26, 'metal', 0x6a5f59);
    }
    ventana('frente', 4.65, 6.95, a, b, 0.25, {vidrio: alt, marco: MARCO, nx: 3, ny: 1});

    // corner bay: glass wraps around the corner except on the top storey
    if (!top) {
      ventana('frente', 9.05, 13.78, a, b, -0.2, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 4, ny: 1});
      pano('frente', f % 2 ? 9.15 : 11.5, f % 2 ? 11.35 : 12.52, a + 0.09, b - 0.09, -0.225, 'vidrio', 0xc3c7c3);
      ventana('der', -0.18, 1.6, a, b, 13.8, {vidrio: otro, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
      // low safety rail across the glass
      caja(9.05, 13.8, a + 0.2, a + 0.24, -0.26, -0.19, 'metal', MARCO);
      caja(13.79, 13.86, a + 0.2, a + 0.24, -0.2, 1.6, 'metal', MARCO);
    } else {
      ventana('frente', 9.05, 13.1, a, b, -0.2, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
      ventana('der', 0.3, 1.5, a, b, 13.8, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
    }

    // right side facade
    const cols = [[3.65, 4.9, 1], [5.8, 7.6, 2], [9.2, 11.0, 2], [11.6, 12.6, 1],
                  [14.3, 16.1, 2], [16.7, 17.8, 1], [19.5, 21.3, 2], [22.0, 23.4, 2]];
    cols.forEach(([c, d, n], i) => {
      ventana('der', c, d, a, b, 13.55, {vidrio: (i + f) % 3 === 0 ? CORT : VID, marco: MARCO, nx: n, ny: 1});
    });

    // back facade
    ventana('fondo', 6.5, 8.7, a, b, 24.2, {vidrio: alt, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 9.5, 10.4, a + 0.6, b, 24.2, {vidrio: VID, marco: MARCO});
    ventana('fondo', 11.0, 13.0, a, b, 24.2, {vidrio: otro, marco: MARCO, nx: 2, ny: 1});

    // light wells on the left
    ventana('fondo', 1.2, 3.0, a, b, 6.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.8, 4.8, a + 0.5, b, 6.4, {vidrio: VID, marco: MARCO});
    ventana('izq', 7.4, 9.0, a, b, 5.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 10.6, 12.2, a, b, 5.8, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 1.6, 3.6, a, b, 13.65, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 1.6, 3.6, a, b, 18.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 19.6, 21.6, a, b, 5.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- Ground floor, main facade ----------
  // garage entrance with grey surround
  caja(0.15, 0.55, 0, 2.95, 0.25, 0.6, 'concreto', GRIS);
  caja(2.9, 3.2, 0, 2.95, 0.25, 0.6, 'concreto', GRIS);
  pano('frente', 0.55, 2.9, 0, 2.6, 0.53, 'liso', 0x1c1d20);
  for (let i = 0; i <= 12; i++) {
    const x = 0.58 + i * 0.185;
    caja(x, x + 0.045, 0, 2.6, 0.46, 0.56, 'metal', 0x34363a);
  }
  caja(0.55, 2.9, 1.25, 1.33, 0.45, 0.56, 'metal', 0x34363a);
  caja(0.55, 2.9, 2.55, 2.95, 0.4, 0.56, 'concreto', GRIS);

  // white and blue shop
  caja(3.25, 6.95, 2.4, 2.92, 0.36, 0.56, 'liso', 0xe3e5e6);
  pano('frente', 3.25, 6.95, 2.4, 2.5, 0.34, 'liso', 0x2d4f8f);
  ventana('frente', 3.35, 5.45, 0.5, 2.35, 0.55, {vidrio: 0x74879a, marco: 0xd5d8da, nx: 3, ny: 1});
  pano('frente', 5.52, 5.98, 0.3, 2.35, 0.52, 'liso', 0x3560ac);
  ventana('frente', 6.05, 6.9, 0, 2.35, 0.55, {vidrio: 0x39434c, marco: 0xc9ccce, nx: 1, ny: 1});

  // red vertical hairdresser banner, one letter per panel
  caja(7.05, 7.45, 0.55, 2.9, 0.38, 0.56, 'liso', 0xb23a30);
  const txt = 'PELUQUERIA';
  for (let i = 0; i < txt.length; i++) {
    const t = 2.86 - i * 0.227;
    aviso('frente', 7.09, 7.41, t - 0.22, t, 0.365, txt[i], {fondo: 0xb23a30, tinta: 0xf4ece6});
  }

  // Viva corner shop: folding gate, door, display window
  pano('frente', 7.65, 9.55, 0, 2.35, 0.53, 'metal', 0x4d5a52);
  for (let i = 0; i <= 10; i++) {
    const x = 7.65 + i * 0.185;
    caja(x, x + 0.05, 0, 2.35, 0.47, 0.56, 'metal', 0x37423c);
  }
  ventana('frente', 9.65, 10.35, 0, 2.35, 0.55, {vidrio: 0x2c3438, marco: MARCO});
  ventana('frente', 10.45, 13.1, 0.75, 2.35, 0.55, {vidrio: 0x4c5f62, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 10.6, 11.7, 1.85, 2.2, 0.47, 'SALUDABLE', {fondo: 0x25382f, tinta: 0xf0f2ea});
  pano('frente', 12.0, 12.95, 0.9, 2.25, 0.47, 'liso', 0xcfd3cd);
  aviso('frente', 12.08, 12.87, 1.75, 2.1, 0.45, 'MENU', {fondo: 0xcfd3cd, tinta: 0x35523f});

  // camouflage fascia wrapping the corner
  caja(7.6, 13.45, 2.38, 3.0, 0.2, 0.56, 'liso', 0x2f3d36);
  caja(13.15, 13.45, 2.38, 3.0, 0.5, 2.9, 'liso', 0x2f3d36);
  const manchas = [[7.7, 8.4, 0x50665a], [8.7, 9.2, 0x1f2925], [11.15, 11.6, 0x50665a], [13.0, 13.4, 0x1f2925]];
  for (const [c, d, col] of manchas) {
    cuad([c, 2.45, 0.18], [d, 2.42, 0.18], [d - 0.12, 2.92, 0.18], [c + 0.2, 2.82, 0.18], 'liso', col);
  }
  aviso('frente', 9.4, 11.0, 2.42, 2.96, 0.17, 'Viva', {fondo: 0x2f3d36, tinta: 0xf5f5ef});
  aviso('frente', 11.7, 12.95, 2.7, 2.96, 0.17, 'PROTEIN', {fondo: 0x2f3d36, tinta: 0xf0eee6});
  aviso('frente', 11.7, 12.95, 2.42, 2.69, 0.17, 'LOUNGE', {fondo: 0x2f3d36, tinta: 0xf0eee6});
  aviso('der', 0.8, 2.3, 2.44, 2.94, 13.48, 'Viva', {fondo: 0x2f3d36, tinta: 0xf5f5ef});

  // ---------- Ground floor, right side ----------
  ventana('der', 0.8, 2.7, 0.75, 2.35, 13.2, {vidrio: 0x5a6a6c, marco: MARCO, nx: 2, ny: 1});
  for (const z of [3.2, 7.9, 13.0, 18.2, 23.7]) {
    caja(13.15, 13.55, 0, 3.0, z, z + 0.4, 'concreto', GRIS);
  }
  ventana('der', 4.2, 6.8, 1.0, 2.5, 13.2, {vidrio: 0x55626a, marco: MARCO, nx: 3, ny: 1});
  // residential entrance: steps, glazed door, canopy
  caja(13.15, 13.85, 0, 0.16, 9.0, 11.6, 'concreto', GRISO);
  caja(13.15, 13.55, 0.16, 0.32, 9.0, 11.6, 'concreto', GRISO);
  ventana('der', 9.3, 11.3, 0.32, 2.6, 13.2, {vidrio: 0x414c53, marco: MARCO, nx: 2, ny: 1});
  caja(13.15, 13.87, 2.7, 2.85, 8.9, 11.7, 'metal', 0x3b3e42);
  ventana('der', 14.2, 17.0, 1.0, 2.5, 13.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 19.4, 22.4, 1.0, 2.5, 13.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Ground floor, back ----------
  ventana('fondo', 6.6, 8.8, 1.0, 2.5, 24.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 10.2, 11.2, 0, 2.2, 24.22, 'metal', 0x4a4d50);
}
