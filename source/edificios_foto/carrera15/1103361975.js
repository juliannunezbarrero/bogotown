export const medidas = { ancho: 15.3, fondo: 17.8, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAUPE = 0x857a75, TAUPE2 = 0x786d68, PARDO = 0x5f5450, OSC = 0x2b2523, LAMA = 0x4d423e;
  const CONC = 0xa39b92, CONC2 = 0x8f877e, NEGRO = 0x1d1d1f, CARBON = 0x2c2b2d;
  const VID = 0x35424a, VOSC = 0x1c2226, REJA = 0xc9c3a6, TECHO = 0x6f6c68;
  const S = 8.8; // joint between the low volume and the 3-storey volume
  const HB = 6.9, HA = 8.9;

  // ================= LOW VOLUME (2 storeys) =================
  // left bay, set back
  caja(0, 2.4, 0, 6.6, 1.2, 17.8, 'liso', TAUPE);
  // main body: upper floor and ground floor with recessed entrance
  caja(2.4, S, 2.85, 6.6, 0.35, 17.8, 'liso', TAUPE);
  caja(2.4, S, 0, 2.85, 1.3, 17.8, 'liso', PARDO);
  caja(2.4, 5.05, 0, 2.85, 0.35, 1.3, 'liso', PARDO);
  caja(7.4, S, 0, 2.85, 0.35, 1.3, 'liso', PARDO);
  // oblique wall joining the set-back bay with the main body
  cuad([1.9, 0, 1.2], [2.4, 0, 0.35], [2.4, HB, 0.35], [1.9, HB, 1.2], 'liso', TAUPE2);
  cuad([1.9, HB, 1.2], [2.4, HB, 0.35], [2.4, HB, 1.35], [1.9, HB, 1.35], 'liso', OSC);
  // projecting upper panel
  caja(2.75, 8.4, 4.7, 6.45, 0.1, 0.35, 'liso', TAUPE);
  pano('frente', 2.75, 8.4, 4.66, 4.71, 0.09, 'liso', 0x4b423f);

  // slatted dark cladding
  const lamasF = (x0, x1, y0, y1, z) => {
    caja(x0, x1, y0, y1, z, z + 0.3, 'liso', OSC);
    const n = Math.max(1, Math.round((y1 - y0) / 0.16));
    const d = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0, x1, y0 + i * d + 0.04, y0 + (i + 1) * d - 0.02, z - 0.06, z, 'liso', LAMA);
    }
  };
  lamasF(2.4, 8.8, 6.45, HB, 0.07);
  lamasF(2.4, 2.78, 2.85, 6.45, 0.07);
  lamasF(8.4, 8.8, 2.85, 6.45, 0.07);
  lamasF(0, 1.95, 6.45, HB, 1.0);
  lamasF(0, 0.38, 2.85, 6.45, 1.0);
  lamasF(0.38, 1.95, 2.8, 3.1, 1.0);
  // slatted return on the left side of the main body
  for (let i = 0; i < 25; i++) {
    const y = 2.89 + i * 0.16;
    caja(2.34, 2.4, y, y + 0.1, 0.03, 0.37, 'liso', LAMA);
  }

  // window grilles, geometric staggered pattern
  const reja = (x0, x1, y0, y1, z, n) => {
    const d = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(x1 - 0.025, Math.max(x0, x0 + i * d - 0.012));
      caja(x, x + 0.025, y0, y1, z - 0.1, z, 'metal', REJA);
    }
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 4; k++) {
        const y = y0 + (y1 - y0) * (k + (i % 2 ? 0.3 : 0.7)) / 4;
        pano('frente', x0 + i * d, x0 + (i + 1) * d, y, y + 0.03, z - 0.09, 'metal', REJA);
      }
    }
  };
  ventana('frente', 5.0, 7.9, 3.05, 4.64, 0.35, {vidrio: VID, marco: 0x3a322c, nx: 4, ny: 1});
  reja(5.05, 7.85, 3.1, 4.6, 0.33, 14);
  ventana('frente', 0.55, 1.85, 3.25, 4.55, 1.2, {vidrio: VID, marco: 0x4a3d2c, nx: 2, ny: 1});
  reja(0.6, 1.8, 3.3, 4.5, 1.18, 7);

  // ground floor, left bay: curtained shop window
  caja(0, 0.2, 0, 2.8, 1.0, 1.2, 'liso', PARDO);
  caja(0.2, 1.9, 0, 0.45, 1.1, 1.2, 'liso', PARDO);
  ventana('frente', 0.2, 1.88, 0.45, 2.65, 1.2, {vidrio: 0x8a8984, marco: 0x4a3d2c, nx: 3, ny: 1});

  // dark metal door
  caja(2.68, 3.55, 0, 2.3, 0.3, 0.35, 'metal', 0x211e1f);
  for (let i = 0; i < 4; i++) pano('frente', 2.78 + i * 0.2, 2.8 + i * 0.2, 0.1, 2.2, 0.29, 'metal', 0x46403e);
  // AC unit in front of the wall
  caja(3.5, 4.12, 0, 1.0, 0.02, 0.35, 'metal', 0x9b968a);
  for (let i = 0; i < 7; i++) pano('frente', 3.55, 4.07, 0.14 + i * 0.11, 0.18 + i * 0.11, 0.01, 'metal', 0x625e57);
  // white poster panel by the entrance
  caja(4.22, 5.05, 0.05, 2.12, 0.29, 0.35, 'liso', 0xe4e6e8);
  pano('frente', 4.4, 4.87, 1.45, 1.85, 0.28, 'liso', 0x8e979d);
  pano('frente', 4.4, 4.87, 0.85, 1.2, 0.28, 'liso', 0x555e66);
  pano('frente', 4.4, 4.87, 0.25, 0.65, 0.28, 'liso', 0xaab0b4);
  // recessed shop entrance
  ventana('frente', 5.08, 7.37, 0.03, 2.6, 1.3, {vidrio: VOSC, marco: 0x55585a, nx: 3, ny: 1});
  caja(6.75, 7.38, 0.1, 2.1, 0.8, 1.3, 'liso', 0xc23a28);
  aviso('frente', 6.77, 7.36, 1.2, 1.9, 0.78, 'OFERTA', {fondo: 0xd8452c, tinta: 0xfff2c0});
  // shop sign
  caja(4.2, 7.75, 2.15, 2.85, 0.1, 0.36, 'metal', 0xe9ebee);
  aviso('frente', 4.85, 7.0, 2.36, 2.82, 0.08, 'Electro', {fondo: 0xeef0f3, tinta: 0x1d3478});
  aviso('frente', 4.85, 7.0, 2.18, 2.36, 0.08, 'VENTAS & SERVICIOS', {fondo: 0xeef0f3, tinta: 0x2a3a70});
  aviso('frente', 4.25, 4.8, 2.22, 2.8, 0.08, 'LS', {fondo: 0xc22a30, tinta: 0xffffff});
  aviso('frente', 7.05, 7.7, 2.45, 2.8, 0.08, 'Oster', {fondo: 0x22356e, tinta: 0xffffff});
  // red vertical banner
  aviso('frente', 8.3, 8.68, 0.35, 2.25, 0.32, 'SALE', {fondo: 0xc92a22, tinta: 0xf6d34a});

  // roof and parapets
  techo(0.2, S, 1.4, 17.6, 6.62, 'concreto', TECHO);
  caja(0, 0.2, 6.6, HB, 1.3, 17.8, 'liso', PARDO);
  caja(0.2, S, 6.6, HB, 17.6, 17.8, 'liso', PARDO);
  caja(3.4, 5.4, 6.6, 6.85, 7, 9, 'metal', 0x8f9496);
  techo(3.5, 5.3, 7.1, 8.9, 6.87, 'vidrio', 0x71828a);

  // ================= THREE-STOREY VOLUME =================
  caja(S, 15.3, 2.4, 8.6, 0.3, 17.8, 'concreto', CONC2);
  caja(S, 15.3, 0, 2.4, 1.5, 17.8, 'concreto', CONC2);
  caja(S, 11.3, 0, 2.4, 0.3, 1.5, 'liso', CARBON);
  caja(12.7, 15.3, 0, 2.4, 0.15, 1.5, 'liso', 0x3b302b);

  // facade frame: piers and fascia, windows remain recessed
  caja(S, 9.25, 2.2, 7.4, 0, 0.3, 'concreto', CONC);
  caja(11.6, 12.2, 2.2, HA, -0.05, 0.3, 'concreto', CONC);
  caja(15.05, 15.3, 2.2, 7.4, 0, 0.3, 'concreto', CONC);
  caja(S, 11.6, 7.4, HA, 0, 0.3, 'concreto', CONC);
  caja(12.2, 15.3, 7.4, HA, 0, 0.3, 'concreto', CONC);
  // panel joints
  for (const x of [9.25, 10.4, 13.65, 15.05]) pano('frente', x - 0.01, x + 0.01, 7.45, 8.85, -0.01, 'liso', 0x6f6861);
  for (const y of [4.93, 6.2, 7.4]) pano('frente', 11.6, 12.2, y, y + 0.02, -0.06, 'liso', 0x6f6861);
  // metal coping
  caja(S, 15.3, HA, 8.95, -0.08, 0.32, 'metal', 0x5d5854);

  for (const [a, b] of [[9.25, 11.6], [12.2, 15.05]]) {
    // third floor window with heavy black frame
    caja(a, a + 0.12, 5.5, 7.4, 0.03, 0.3, 'metal', NEGRO);
    caja(b - 0.12, b, 5.5, 7.4, 0.03, 0.3, 'metal', NEGRO);
    caja(a, b, 7.28, 7.4, 0.03, 0.3, 'metal', NEGRO);
    caja(a, b, 5.48, 5.6, -0.04, 0.3, 'metal', NEGRO);
    ventana('frente', a + 0.12, b - 0.12, 5.6, 7.28, 0.29, {vidrio: 0x566568, marco: NEGRO, nx: 3, ny: 1});
    // ribbed spandrel
    caja(a, b, 4.95, 5.48, 0.08, 0.3, 'liso', 0x6c645b);
    const n = Math.round((b - a) / 0.11), d = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * d + 0.02, a + (i + 1) * d - 0.02, 4.97, 5.46, 0.02, 0.08, 'liso', 0xaaa196);
    }
    // second floor window
    caja(a, a + 0.1, 3.55, 4.95, 0.03, 0.3, 'metal', NEGRO);
    caja(b - 0.1, b, 3.55, 4.95, 0.03, 0.3, 'metal', NEGRO);
    caja(a, b, 4.85, 4.95, 0.01, 0.3, 'metal', NEGRO);
    ventana('frente', a + 0.1, b - 0.1, 3.58, 4.85, 0.29, {vidrio: 0x46544f, marco: NEGRO, nx: 3, ny: 1});
  }

  // restaurant sign fascia
  caja(S + 0.05, 15.3, 2.55, 3.55, -0.15, 0.3, 'liso', CARBON);
  aviso('frente', 9.1, 11.2, 2.68, 3.42, -0.17, 'Antonelly', {fondo: CARBON, tinta: 0xf4f2ec});
  aviso('frente', 11.3, 12.75, 2.88, 3.14, -0.17, 'RESTAURANTE', {fondo: CARBON, tinta: 0xe6e2da});
  aviso('frente', 13.5, 14.85, 2.88, 3.14, -0.17, 'PASTELERÍA', {fondo: CARBON, tinta: 0xe6e2da});
  cuad([13.0, 3.01, -0.17], [13.08, 2.95, -0.17], [13.16, 3.01, -0.17], [13.08, 3.07, -0.17], 'liso', 0xe6e2da);
  caja(S, 15.3, 2.2, 2.55, -0.02, 0.3, 'concreto', CONC);

  // ground floor: left shop glass, recessed entrance, right display
  caja(S, 9.0, 0, 2.2, 0, 0.3, 'concreto', CONC2);
  ventana('frente', 9.02, 11.28, 0.12, 2.18, 0.3, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  aviso('frente', 9.15, 9.5, 1.6, 1.95, 0.22, 'A', {fondo: 0xd89a35, tinta: 0x2b2523});
  ventana('frente', 11.32, 12.68, 0.03, 2.35, 1.5, {vidrio: VOSC, marco: 0x3a3532, nx: 2, ny: 1});
  // open glass door leaf with steel handle
  caja(11.3, 11.35, 0.03, 2.2, 0.1, 1.3, 'vidrio', 0x55636a);
  caja(11.35, 11.4, 0.5, 1.7, 0.2, 0.25, 'metal', 0xc9c9c7);
  // ribbed dark cladding around the display window
  const nr = 26;
  for (let i = 0; i < nr; i++) {
    const x = 12.72 + i * 0.098;
    const lado = x < 13.05 || x > 14.98;
    caja(x, x + 0.06, 0.03, lado ? 2.2 : 0.7, 0.09, 0.15, 'liso', 0x51433c);
  }
  ventana('frente', 13.1, 15.0, 0.75, 2.12, 0.15, {vidrio: 0x3e4442, marco: NEGRO, nx: 3, ny: 1});

  // roof, parapets, floodlights
  techo(9.0, 15.1, 0.3, 17.6, 8.62, 'concreto', TECHO);
  caja(S, 9.0, 8.6, HA, 0.3, 17.8, 'concreto', CONC2);
  caja(15.1, 15.3, 8.6, HA, 0.3, 17.8, 'concreto', CONC2);
  caja(9.0, 15.1, 8.6, HA, 17.6, 17.8, 'concreto', CONC2);
  for (const x of [8.95, 11.8, 14.95]) caja(x, x + 0.24, 8.94, 9.1, -0.2, 0.12, 'metal', NEGRO);
  caja(10.2, 11.4, 8.6, 9.05, 9, 10.2, 'metal', 0x9a9d9d);
  caja(12.6, 13.6, 8.6, 9.0, 12, 13, 'metal', 0x8b8f90);

  // ================= SIDES AND BACK =================
  // party walls: slab lines only
  pano('izq', 1.3, 17.8, 3.0, 3.12, -0.0, 'liso', PARDO);
  pano('der', 0.4, 17.8, 3.3, 3.42, 15.3, 'liso', 0x7c756d);
  pano('der', 0.4, 17.8, 5.9, 6.02, 15.3, 'liso', 0x7c756d);
  // rear windows, kept inside the lot
  const atras = {vidrio: VID, marco: 0x3a3836, saliente: 0, nx: 2, ny: 1};
  rejilla(0.6, 8.4, 3.6, 5.4, 3, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 17.8, atras), {margenX: 0.35, margenY: 0.1});
  rejilla(9.1, 15.0, 3.6, 8.2, 2, 2, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 17.8, atras), {margenX: 0.35, margenY: 0.4});
  pano('fondo', 3.8, 4.8, 0, 2.2, 17.8, 'metal', 0x3b3a3a);
  pano('fondo', 11.5, 12.5, 0, 2.2, 17.8, 'metal', 0x3b3a3a);
}
