export const medidas = { ancho: 15.8, fondo: 26.2, alto: 14.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e8, BLANCO2 = 0xd8dbdd, OSCURO = 0x43362f, MARCO = 0x3a302b;
  const VID = 0x4a4643, GRIS = 0x9a9b99, JUNTA = 0xb4b8ba;
  const W = 15.8, D = 26.2, PB = 2.3, H = 13.95, PISO = 2.6;
  const ZP = 0.2;   // plane of the white panels
  const ZC = 0.45;  // recessed dark plane with the windows
  const ZG = 1.1;   // set-back ground floor
  const yb = k => 3.45 + PISO * k;
  const yt = k => 4.87 + PISO * k;

  // ---------- Massing ----------
  caja(0.05, 15.35, 0, PB, ZG, 26.05, 'liso', BLANCO);
  caja(0.06, 15.73, PB, 13.65, ZC, 1.6, 'liso', OSCURO);
  caja(0.06, 15.73, PB, 13.65, 1.6, 26.1, 'liso', BLANCO2);
  // underside of the overhang
  cuad([0.06, PB - 0.01, ZP], [15.73, PB - 0.01, ZP], [15.73, PB - 0.01, ZG + 0.05], [0.06, PB - 0.01, ZG + 0.05], 'liso', GRIS);
  cuad([15.3, PB - 0.01, ZG], [15.73, PB - 0.01, ZG], [15.73, PB - 0.01, 26.1], [15.3, PB - 0.01, 26.1], 'liso', GRIS);
  // dark plinth
  pano('frente', 0.05, 15.35, 0, 0.1, ZG - 0.02, 'liso', 0x55504c);

  // ---------- Full-height white elements ----------
  caja(0, 1.0, PB, H, ZP, 1.7, 'liso', BLANCO);
  caja(4.75, 6.15, PB, 14.42, 0.03, 2.2, 'liso', BLANCO);
  caja(11.2, 11.95, PB, H, ZP, 1.7, 'liso', BLANCO);
  caja(11.9, 13.3, PB, 14.45, 0.03, 2.2, 'liso', BLANCO);
  // vertical joints
  pano('frente', 11.52, 11.56, PB, H, ZP - 0.012, 'liso', JUNTA);
  pano('frente', 5.98, 6.01, PB, H, 0.018, 'liso', JUNTA);
  // caps on the two tall piers
  caja(4.75, 6.15, 14.38, 14.44, 0.01, 2.2, 'liso', GRIS);

  // ---------- White panels, floor by floor ----------
  for (let k = 0; k <= 4; k++) {
    const y0 = k === 0 ? PB : yt(k - 1);
    const y1 = k === 4 ? H : yb(k);
    caja(1.45, 4.3, y0, y1, ZP, 0.6, 'liso', BLANCO);
    caja(8.8, 11.25, y0, y1, ZP, 0.6, 'liso', BLANCO);
    caja(13.8, 15.8, y0, y1, ZP, 1.6, 'liso', BLANCO);
    // tall panels under the strip windows
    caja(6.1, 8.3, y0, k === 4 ? H : yt(k) - 0.42, ZP, 0.6, 'liso', BLANCO);
  }

  // ---------- Upper windows ----------
  for (let k = 0; k < 4; k++) {
    const a = yb(k), b = yt(k);
    const cortina = k === 1 ? 0x81766a : VID;
    ventana('frente', 1.02, 4.73, a, b, ZC, {vidrio: k === 0 ? 0x5d4c42 : VID, marco: MARCO, nx: 4, ny: 1});
    ventana('frente', 6.17, 8.3, b - 0.42, b, ZC, {vidrio: 0x35322f, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
    ventana('frente', 8.32, 11.18, a, b, ZC, {vidrio: cortina, marco: MARCO, nx: 4, ny: 1});
    ventana('frente', 13.32, 15.7, a, b, ZC, {vidrio: k === 1 ? 0x6e655c : VID, marco: MARCO, nx: 3, ny: 1});
    // corner return on the right side
    ventana('der', 0.5, 1.58, a, b, 15.73, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  }
  // reddish notice hung in the first upper floor window
  pano('frente', 9.12, 9.72, 4.0, 4.6, ZC - 0.04, 'liso', 0x8c5a55);

  // ---------- Ground floor ----------
  // left window with dark legs framing a white panel
  pano('frente', 1.2, 1.65, 0, 0.85, ZG - 0.03, 'liso', OSCURO);
  pano('frente', 4.45, 4.9, 0, 0.85, ZG - 0.03, 'liso', OSCURO);
  ventana('frente', 1.2, 4.9, 0.8, 2.25, ZG, {vidrio: 0x5b5b5a, marco: MARCO, nx: 4, ny: 1});
  // pale vertical blinds seen in the left half
  for (let i = 0; i < 7; i++) {
    const x = 1.32 + i * 0.23;
    pano('frente', x, x + 0.06, 0.92, 2.13, ZG - 0.025, 'liso', 0x8b8c8a);
  }
  // centre window with dark strip below
  pano('frente', 8.3, 8.8, 0, 0.75, ZG - 0.03, 'liso', OSCURO);
  ventana('frente', 7.15, 11.0, 0.7, 2.2, ZG, {vidrio: 0x3d3b38, marco: MARCO, nx: 5, ny: 1});
  // right window
  pano('frente', 13.3, 13.75, 0, 0.75, ZG - 0.03, 'liso', OSCURO);
  ventana('frente', 12.95, 14.2, 0.7, 2.2, ZG, {vidrio: 0x5a5140, marco: MARCO, nx: 2, ny: 1});

  // ---------- Right side (inferred, along the gated passage) ----------
  const lados = [[4.0, 6.6], [9.0, 11.6], [15.0, 17.6], [20.4, 23.0]];
  for (let k = 0; k < 4; k++) {
    for (const [a, b] of lados) {
      ventana('der', a, b, yb(k), yt(k), 15.73, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }
  for (const z of [7.6, 18.9]) {
    pano('der', z, z + 0.5, PB, 13.65, 15.745, 'liso', OSCURO);
  }
  ventana('der', 4.0, 6.6, 0.8, 2.15, 15.35, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 9.2, 11.0, 0.05, 2.2, 15.35, {vidrio: 0x3d3b38, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 15.0, 17.6, 0.8, 2.15, 15.35, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Back (inferred, same rhythm) ----------
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 1.2, 4.4, yb(k), yt(k), 26.1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    ventana('fondo', 6.6, 8.8, yt(k) - 0.6, yt(k), 26.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 11.0, 14.4, yb(k), yt(k), 26.1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
  ventana('fondo', 1.2, 4.4, 0.8, 2.15, 26.05, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('fondo', 11.0, 14.4, 0.8, 2.15, 26.05, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});

  // ---------- Roof: slab, parapets, flashing ----------
  techo(0.2, 15.6, 0.6, 25.95, 13.67, 'concreto', 0x8d8c88);
  caja(0.06, 0.26, 13.6, H, 1.7, 26.1, 'liso', BLANCO2);
  caja(15.54, 15.74, 13.6, H, 1.6, 26.1, 'liso', BLANCO2);
  caja(0.26, 15.54, 13.6, H, 25.9, 26.1, 'liso', BLANCO2);
  // dark recessed strips continue to the roofline
  for (const [a, b] of [[1.0, 1.45], [4.3, 4.75], [8.3, 8.8], [13.3, 13.8]]) {
    caja(a, b, 13.6, H - 0.03, ZC, 0.65, 'liso', OSCURO);
  }
  // thin metal flashing on the front parapet
  for (const [a, b] of [[0, 4.75], [6.15, 11.9], [13.3, 15.8]]) {
    caja(a, b, H - 0.02, H + 0.04, ZP - 0.02, 0.66, 'metal', 0x8b8e90);
  }
  // low stair and tank housing, set well back
  caja(5.6, 9.6, 13.6, 14.4, 12.0, 16.5, 'liso', BLANCO2);
}
