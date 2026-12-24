export const medidas = { ancho: 6, fondo: 14, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d3c6, LADR = 0x8a4f3c, TEJA = 0xa65f43, TEJA2 = 0x8c4c36;
  const OSC = 0x3a2c26, MARCO = 0xe8e5dc, VID = 0x3d4a50, ZOC = 0x77716a;
  const H = 5.2, R = 7.0, ZR = 7.0;

  // Main volumes (L-shaped plan)
  caja(3.02, 5.98, 0, H, 0.12, 11.0, 'liso', MURO);
  caja(0.12, 3.02, 0, H, 3.5, 11.0, 'liso', MURO);
  caja(0.12, 3.96, 0, H, 11.0, 13.88, 'liso', MURO);

  // Ground floor brick cladding and plinths
  pano('frente', 3.02, 5.98, 0.25, 2.55, 0.105, 'ladrillo', LADR);
  pano('frente', 0.12, 3.02, 0.25, 2.55, 3.485, 'ladrillo', LADR);
  pano('izq', 0.12, 3.5, 0.25, 2.55, 3.005, 'ladrillo', LADR);
  caja(3.02, 5.98, 0, 0.25, 0.07, 0.12, 'concreto', ZOC);
  caja(0.12, 3.02, 0, 0.25, 3.44, 3.5, 'concreto', ZOC);

  // Slab band between floors
  caja(3.02, 5.98, 2.55, 2.75, -0.08, 0.12, 'concreto', 0xc9c2b4);
  caja(0.12, 3.02, 2.55, 2.75, 3.38, 3.5, 'concreto', 0xc9c2b4);

  // Garage door on the front wing
  caja(3.3, 5.7, 0, 2.3, 0.05, 0.12, 'metal', OSC);
  for (let i = 0; i <= 8; i++) {
    const x = 3.3 + i * 0.29;
    caja(x, x + 0.05, 0.05, 2.25, 0.01, 0.05, 'metal', 0x4d3b32);
  }
  caja(3.22, 5.78, 2.3, 2.42, 0.0, 0.12, 'concreto', MARCO);

  // Entrance and window on the set-back wing
  caja(1.95, 2.85, 0, 2.15, 3.42, 3.5, 'liso', 0x4a2f22);
  caja(2.72, 2.77, 0.95, 1.15, 3.38, 3.42, 'metal', 0xb8b0a0);
  caja(1.8, 3.0, 2.2, 2.3, 3.05, 3.5, 'concreto', MARCO);
  caja(1.9, 2.9, 0, 0.12, 3.4, 3.5, 'concreto', ZOC);
  ventana('frente', 0.4, 1.65, 0.95, 2.15, 3.48, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  for (let i = 1; i < 8; i++) {
    const x = 0.4 + i * 1.25 / 8;
    caja(x - 0.01, x + 0.01, 0.95, 2.15, 3.41, 3.49, 'metal', 0x2c2927);
  }

  // Upper floor windows, street side
  ventana('frente', 3.45, 5.55, 3.25, 4.65, 0.12, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(3.35, 5.65, 3.13, 3.23, 0.0, 0.12, 'concreto', 0xc9c2b4);
  ventana('frente', 0.7, 2.4, 3.25, 4.65, 3.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.6, 2.5, 3.13, 3.23, 3.38, 3.5, 'concreto', 0xc9c2b4);
  ventana('izq', 1.4, 2.2, 3.5, 4.5, 3.02, {vidrio: VID, marco: MARCO});

  // Rear openings
  ventana('fondo', 0.6, 2.0, 3.25, 4.6, 13.88, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  ventana('fondo', 0.6, 1.8, 1.0, 2.2, 13.88, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  caja(2.6, 3.5, 0, 2.15, 13.88, 13.92, 'metal', 0x5b4a3e);
  ventana('fondo', 4.4, 5.6, 3.25, 4.5, 11.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  ventana('fondo', 4.4, 5.6, 1.0, 2.2, 11.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});

  // Eaves and gutters
  caja(3.02, 5.98, H - 0.1, H, -0.25, 0.12, 'liso', 0x6b4a38);
  caja(0.12, 3.02, H - 0.1, H, 3.42, 3.5, 'liso', 0x6b4a38);
  caja(3.02, 5.98, H - 0.12, H + 0.02, -0.31, -0.25, 'metal', 0xcfc9bd);

  // Clay tile roof: street and rear slopes
  inclinado(3.02, 5.98, H, -0.25, R, ZR, 'liso', TEJA);
  inclinado(0.12, 3.02, H, 3.42, R, ZR, 'liso', TEJA);
  inclinado(3.96, 5.98, H, 11.0, R, ZR, 'liso', TEJA);
  inclinado(0.12, 3.96, H, 13.88, R, ZR, 'liso', TEJA);

  // Gable walls and the steps between roof slopes
  const tri = (x, za, zb, zc, color) =>
    cuad([x, H, za], [x, R, zb], [x, H, zc], [x, H, (za + zc) / 2], 'liso', color);
  tri(0.12, 3.42, ZR, 13.88, MURO);
  tri(5.98, -0.25, ZR, 11.0, MURO);
  tri(3.02, -0.25, ZR, 3.42, MURO);
  tri(3.96, 11.0, ZR, 13.88, MURO);

  // Raised tile rows
  const hilera = (x, z0) => {
    const w = 0.05, h = 0.05;
    cuad([x - w, H, z0], [x, H + h, z0], [x, R + h, ZR], [x - w, R, ZR], 'liso', TEJA2);
    cuad([x, H + h, z0], [x + w, H, z0], [x + w, R, ZR], [x, R + h, ZR], 'liso', TEJA);
  };
  for (let i = 0; i < 12; i++) hilera(3.15 + i * 0.245, -0.25);
  for (let i = 0; i < 12; i++) hilera(0.24 + i * 0.24, 3.42);
  for (let i = 0; i < 8; i++) hilera(4.1 + i * 0.25, 11.0);
  for (let i = 0; i < 15; i++) hilera(0.24 + i * 0.255, 13.88);

  // Ridge cap
  caja(0.12, 5.98, R - 0.06, R + 0.08, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);

  // Downpipe on the front corner
  caja(5.86, 5.94, 0, H - 0.1, 0.03, 0.12, 'metal', 0xcfc9bd);
}
