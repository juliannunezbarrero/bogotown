export const medidas = { ancho: 5.9, fondo: 15.0, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8a3530, ROJO2 = 0x7c2e2a, AZUL = 0x1f3470, AZUL2 = 0x182850;
  const BLANCO = 0xe4e4de, VID = 0x4a4c4e, OSC = 0x17181c, GRIS = 0x77736c;
  const X1 = 5.8, Z1 = 14.92;

  // ---------- main volumes ----------
  caja(0.05, X1, 0, 2.85, 0.8, Z1, 'liso', ROJO2);          // ground floor, recessed shopfront
  caja(0.05, X1, 2.75, 4.85, 0, Z1, 'liso', ROJO);          // red spandrel band
  caja(0.05, X1, 4.85, 6.05, 0.04, Z1, 'liso', 0x6b3430);   // window storey
  caja(0, 5.9, 6.0, 6.8, -0.12, 15, 'liso', ROJO);          // projecting top band
  // parapet and roof
  caja(0, 5.9, 6.8, 7.0, -0.12, 0.06, 'liso', ROJO);
  caja(0, 5.9, 6.8, 7.0, 14.82, 15, 'liso', ROJO);
  caja(0, 0.18, 6.8, 7.0, 0.06, 14.82, 'liso', ROJO);
  caja(5.72, 5.9, 6.8, 7.0, 0.06, 14.82, 'liso', ROJO);
  techo(0.18, 5.72, 0.06, 14.82, 6.82, 'concreto', 0x8b8880);
  // worn coping
  caja(0, 5.9, 7.0, 7.04, -0.12, 0.08, 'concreto', 0x6d4a44);
  caja(5.7, 5.9, 7.0, 7.04, 0.08, 15, 'concreto', 0x6d4a44);
  caja(0, 0.2, 7.0, 7.04, 0.08, 15, 'concreto', 0x6d4a44);

  // ---------- front, upper window strip ----------
  const y0 = 4.88, y1 = 5.98;
  const estrechas = [[0.15, 0.68], [2.55, 3.08], [4.95, 5.48]];
  for (const [a, b] of estrechas)
    ventana('frente', a, b, y0, y1, 0.04, {vidrio: 0x62666a, marco: BLANCO, grosor: 0.07, saliente: 0.08});
  ventana('frente', 0.7, 2.53, y0, y1, 0.04, {vidrio: VID, marco: 0x55504c, grosor: 0.04, saliente: 0.03, nx: 3, ny: 1});
  ventana('frente', 3.1, 4.93, y0, y1, 0.04, {vidrio: VID, marco: 0x55504c, grosor: 0.04, saliente: 0.03, nx: 3, ny: 1});
  ventana('frente', 5.5, 5.77, y0, y1, 0.04, {vidrio: VID, marco: 0x55504c, grosor: 0.03, saliente: 0.03});
  caja(0.05, X1, 4.8, 4.88, -0.05, 0.05, 'liso', ROJO2);

  // ---------- right side, long window strip ----------
  const n = 6, paso = 14.5 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.2 + i * paso;
    ventana('der', a, a + 0.5, y0, y1, X1, {vidrio: 0x62666a, marco: BLANCO, grosor: 0.06, saliente: 0.07});
    ventana('der', a + 0.52, a + paso - 0.03, y0, y1, X1, {vidrio: VID, marco: 0x6a5c56, grosor: 0.04, saliente: 0.04, nx: 3, ny: 1});
  }
  caja(X1 - 0.02, 5.87, 4.8, 4.88, 0, Z1, 'liso', ROJO2);
  caja(X1 - 0.02, 5.84, 2.7, 2.84, 0.8, Z1, 'liso', 0x6d2925);
  caja(X1 - 0.02, 5.83, 0, 0.35, 0.8, Z1, 'concreto', 0x7d7770);

  // ---------- ground floor shopfront ----------
  pano('frente', 0.05, X1, 0, 2.75, 0.79, 'liso', AZUL2);
  // blue piers up to the facade plane
  for (const [a, b] of [[0.05, 0.4], [2.05, 2.45], [5.05, 5.8]])
    caja(a, b, 0, 2.76, 0.02, 0.82, 'liso', AZUL);
  // lintel with rolled-up shutter boxes
  caja(0.05, X1, 2.4, 2.78, 0.05, 0.82, 'liso', AZUL);
  // left bay: open shop and half-lowered shutter
  pano('frente', 0.4, 2.05, 0, 2.4, 0.77, 'liso', OSC);
  for (let k = 0; k < 6; k++)
    caja(0.4, 2.05, 1.82 + k * 0.1, 1.9 + k * 0.1, 0.4, 0.8, 'metal', 0x2a4384);
  ventana('frente', 0.5, 1.25, 0.1, 1.75, 0.76, {vidrio: 0x34383c, marco: AZUL, nx: 1, ny: 3});
  // right bay: entrance and display cabinets
  pano('frente', 2.45, 5.05, 0, 2.4, 0.77, 'liso', OSC);
  caja(2.45, 5.05, 2.1, 2.42, 0.3, 0.8, 'metal', 0x2a4384);
  caja(3.55, 4.95, 0, 0.75, 0.42, 0.8, 'liso', 0xa9a79f);
  ventana('frente', 3.55, 4.95, 0.75, 1.95, 0.6, {vidrio: 0x9aa5a6, marco: 0xc9c9c2, grosor: 0.05, nx: 2, ny: 3});
  caja(3.55, 4.95, 0.75, 1.95, 0.61, 0.8, 'liso', 0x8c8d88);
  caja(3.42, 3.55, 0, 2.1, 0.3, 0.8, 'liso', AZUL);
  // blue return at the right corner
  pano('der', 0.8, 1.7, 0.35, 2.7, X1 + 0.012, 'liso', AZUL);
  // house number plate
  caja(2.13, 2.37, 2.05, 2.2, 0, 0.03, 'liso', 0x20242c);

  // ---------- corrugated canopy ----------
  const zA = -1.42, yA = 2.52, yB = 2.86;
  inclinado(0, 5.9, yA, zA, yB, 0.02, 'metal', GRIS);
  const ondas = 24, w = 5.9 / ondas;
  for (let i = 0; i < ondas; i++) {
    const a = i * w, c = a + w / 2, b = a + w;
    cuad([a, yA, zA], [c, yA + 0.06, zA], [c, yB + 0.06, 0.02], [a, yB, 0.02], 'metal', 0x8a867e);
    cuad([c, yA + 0.06, zA], [b, yA, zA], [b, yB, 0.02], [c, yB + 0.06, 0.02], 'metal', 0x625e58);
  }
  caja(0.02, 5.88, 2.42, 2.54, -1.36, -1.26, 'liso', AZUL2);
  for (const x of [0.08, 2.95, 5.68]) {
    caja(x, x + 0.13, 0, 2.5, -1.37, -1.24, 'liso', AZUL);
    caja(x + 0.02, x + 0.11, 2.42, 2.54, -1.3, 0.1, 'liso', AZUL2);
  }

  // hanging card-payment banner
  caja(3.0, 5.75, 1.92, 2.46, -1.42, -1.37, 'liso', 0x22477e);
  aviso('frente', 3.5, 5.3, 2.19, 2.43, -1.43, 'RECIBIMOS TODAS', {fondo: 0x22477e, tinta: 0xf0efe6});
  aviso('frente', 3.5, 5.3, 1.95, 2.19, -1.43, 'LAS TARJETAS', {fondo: 0x22477e, tinta: 0xf0e04a});
  pano('frente', 3.08, 3.28, 2.08, 2.28, -1.432, 'liso', 0xd03a2a);
  pano('frente', 3.25, 3.45, 2.08, 2.28, -1.434, 'liso', 0xe8a02c);
  pano('frente', 5.36, 5.68, 2.02, 2.36, -1.432, 'liso', 0x3f6f62);

  // ---------- main sign ----------
  caja(0.02, 5.88, 2.95, 3.9, -0.3, 0.02, 'liso', 0xb52f35);
  aviso('frente', 0.05, 5.85, 3.2, 3.87, -0.312, 'HUGO MOTOS', {fondo: 0xb8323a, tinta: 0xf0d84a});
  aviso('frente', 0.05, 5.85, 2.97, 3.2, -0.312, 'SERVICIO TECNICO DE MOTOS', {fondo: 0xcf7078, tinta: 0x25285c});

  // ---------- back ----------
  rejilla(0.4, 5.4, 4.88, 5.95, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, Z1, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0.03});
  caja(0.8, 1.75, 0, 2.1, Z1 - 0.02, 14.97, 'metal', AZUL2);
  ventana('fondo', 3.2, 4.8, 1.1, 2.1, Z1, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2, ny: 1});

  // ---------- roof details ----------
  // rusty column stub
  caja(1.5, 1.62, 6.8, 7.75, 0.3, 0.42, 'concreto', 0x4c3b37);
  caja(1.46, 1.54, 7.45, 7.6, 0.32, 0.4, 'concreto', 0x4c3b37);
  // TV antenna
  caja(4.7, 4.74, 6.8, 8.28, 0.5, 0.54, 'metal', 0x4a4a4a);
  caja(4.35, 5.1, 7.95, 7.98, 0.505, 0.535, 'metal', 0x5a5a5a);
  caja(4.45, 5.0, 7.7, 7.73, 0.505, 0.535, 'metal', 0x5a5a5a);
  for (let i = 0; i < 4; i++) {
    const x = 4.38 + i * 0.22;
    caja(x, x + 0.02, 7.955, 7.975, 0.3, 0.74, 'metal', 0x5a5a5a);
  }
  // rebar at the right corner
  for (let i = 0; i < 3; i++)
    caja(5.76 + i * 0.04, 5.775 + i * 0.04, 6.95, 7.3 + i * 0.06, 0.2 + i * 0.08, 0.215 + i * 0.08, 'metal', 0x5b4038);
}
