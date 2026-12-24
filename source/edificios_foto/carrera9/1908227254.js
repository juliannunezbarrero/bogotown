export const medidas = { ancho: 14.8, fondo: 10.6, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5540, LAD2 = 0x85452f, LADR = 0xa8654c, CONC = 0xa9a49a, BLANCO = 0xd9d6cc;
  const VID = 0x39434a, CORT = 0x8f8f88, MARCO = 0x4a3a33, TEJA = 0x9c5240;
  const NEGRO = 0x15171c, VERDE = 0x7fa04a, LAMINA = 0xc9ccc6;

  // ground slab of the lot
  caja(0, 14.75, 0, 0.08, 0.05, 10.4, 'concreto', 0x8d877c);

  // ===== three-storey brick volume, set back =====
  const F = 6.1, B = 10.3, H = 9.2;
  caja(0, 6.2, 0, H, F, B, 'ladrillo', LAD);
  caja(6.2, 8.1, 0, H - 0.1, F + 0.3, B, 'ladrillo', LAD);
  // slab lines
  for (const y of [3.05, 6.1]) {
    caja(0, 3.0, y, y + 0.16, F - 0.05, F + 0.05, 'ladrillo', LAD2);
    caja(6.2, 8.1, y, y + 0.16, F + 0.25, F + 0.35, 'ladrillo', LAD2);
  }
  // brick piers
  caja(0, 0.25, 0, H, F - 0.12, F + 0.05, 'ladrillo', LAD2);
  caja(2.85, 3.1, 0, H, F - 0.12, F + 0.05, 'ladrillo', LAD2);
  // tall pier rising above the roof
  caja(5.25, 6.2, 0, 10.1, F - 0.35, F + 0.65, 'ladrillo', LADR);
  caja(5.18, 6.27, 10.1, 10.2, F - 0.42, F + 0.72, 'concreto', 0x8a7f74);

  // left bay
  ventana('frente', 0.4, 2.7, 7.35, 8.75, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 0.4, 2.7, 4.2, 5.65, F, {vidrio: CORT, marco: MARCO, nx: 3, ny: 1});
  // large central glazing
  ventana('frente', 3.2, 5.15, 6.3, 8.85, F, {vidrio: 0x59636a, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 3.2, 5.15, 3.7, 6.1, F, {vidrio: CORT, marco: MARCO, nx: 3, ny: 2});
  // right bay
  ventana('frente', 6.4, 7.95, 7.5, 8.75, F + 0.3, {vidrio: 0x7d8588, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 6.4, 7.95, 4.3, 5.65, F + 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // ground floor
  ventana('frente', 3.3, 4.1, 0.9, 2.5, F, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  caja(4.25, 5.1, 0.08, 2.4, F - 0.05, F + 0.05, 'metal', 0x4b4540);
  ventana('frente', 6.4, 7.95, 0.9, 2.5, F + 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // old tiled lean-to in front of the left bay
  caja(0.05, 2.8, 0, 3.0, 4.6, F, 'ladrillo', LADR);
  inclinado(0, 2.85, 3.0, 4.45, 3.85, F, 'ladrillo', TEJA);
  for (const x of [0.05, 2.8]) cuad([x, 3.0, 4.6], [x, 3.0, F], [x, 3.85, F], [x, 3.08, 4.6], 'ladrillo', LAD2);
  ventana('frente', 0.7, 2.1, 1.0, 2.3, 4.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // back
  rejilla(0.2, 7.9, 0.4, 9.0, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.7});
  // right side: small windows; left side: blank party wall
  for (const y of [4.4, 7.4])
    ventana('der', 7.7, 8.8, y, y + 1.1, 8.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  for (const y of [3.05, 6.1]) pano('izq', F + 0.1, B, y, y + 0.18, -0 + 0.0, 'concreto', CONC);

  // light sheet roof with fascia
  caja(0, 5.25, H, H + 0.16, F - 0.25, B, 'liso', BLANCO);
  caja(5.25, 8.1, H - 0.1, H + 0.16, F + 0.6, B, 'liso', BLANCO);
  caja(6.2, 8.15, H - 0.1, H + 0.1, F + 0.1, F + 0.7, 'liso', BLANCO);
  inclinado(0.1, 8.0, H + 0.17, F + 0.8, H + 0.45, B - 0.1, 'metal', 0xc4c6c4);
  cuad([0.1, H + 0.1, B - 0.1], [8.0, H + 0.1, B - 0.1], [8.0, H + 0.45, B - 0.1], [0.1, H + 0.45, B - 0.1], 'metal', 0xaeb0ae);
  for (const x of [0.1, 8.0])
    cuad([x, H + 0.1, F + 0.8], [x, H + 0.1, B - 0.1], [x, H + 0.45, B - 0.1], [x, H + 0.17, F + 0.8], 'metal', 0xaeb0ae);
  // chimney and vents
  caja(1.1, 1.75, H, 10.0, 7.2, 7.8, 'ladrillo', LAD2);
  caja(1.2, 1.32, 10.0, 10.9, 7.4, 7.52, 'metal', 0x6d6660);
  caja(1.5, 1.62, 10.0, 10.6, 7.4, 7.52, 'metal', 0x6d6660);
  caja(3.0, 3.9, H, 9.75, 7.4, 8.2, 'concreto', 0xb9b5ab);
  // TV antenna
  caja(5.85, 5.9, 10.2, 11.35, 6.1, 6.15, 'metal', 0x77797a);
  caja(5.4, 6.35, 11.1, 11.14, 6.1, 6.15, 'metal', 0x77797a);
  caja(5.6, 6.15, 10.9, 10.94, 6.1, 6.15, 'metal', 0x77797a);

  // ===== partly demolished section on the right =====
  // broken brick wall linking both parts
  const roto = [3.9, 3.4, 3.7, 2.9, 3.2, 4.1];
  for (let i = 0; i < 6; i++)
    caja(8.1 + i * 0.6, 8.1 + (i + 1) * 0.6, 0, roto[i], 6.4, 6.65, 'ladrillo', i % 2 ? LAD : LADR);
  // low front body and its slab
  caja(11.7, 14.7, 0, 2.7, 0.15, 5.0, 'concreto', 0xc9c5ba);
  caja(11.62, 14.75, 2.7, 2.85, 0.0, 5.0, 'ladrillo', TEJA);
  // rubble on the slab
  for (let i = 0; i < 9; i++) {
    const x = 11.8 + i * 0.31, h = 0.2 + ((i * 5) % 4) * 0.12, z = 0.7 + ((i * 7) % 5) * 0.3;
    caja(x, x + 0.38, 2.85, 2.85 + h, z, z + 0.7, 'concreto', i % 3 ? 0xb7a68c : 0xa06a52);
  }
  // standing white rear wall with a broken top
  const alto = [4.9, 5.5, 5.9, 5.9, 6.1];
  for (let i = 0; i < 5; i++)
    caja(11.7 + i * 0.6, 11.7 + (i + 1) * 0.6, 0, alto[i], 5.0, 5.25, 'concreto', 0xd3cfc2);
  caja(12.9, 14.7, 5.9, 6.0, 4.95, 5.3, 'ladrillo', TEJA);
  // stepped party wall on the right
  caja(14.5, 14.75, 0, 6.1, 2.2, 7.4, 'concreto', 0xcbc6b9);
  caja(14.5, 14.75, 0, 4.6, 0.9, 2.2, 'concreto', 0xcbc6b9);
  caja(14.5, 14.75, 0, 3.4, 7.4, 10.3, 'ladrillo', LAD);
  caja(14.46, 14.78, 6.1, 6.2, 2.15, 7.45, 'ladrillo', TEJA);
  // rear yard wall
  caja(8.1, 14.6, 0, 2.6, 10.1, 10.3, 'ladrillo', LAD);

  // painted wall: metal door with frame
  caja(13.25, 14.35, 0.08, 2.3, 0.08, 0.2, 'metal', 0x8f9a9c);
  caja(13.17, 13.25, 0.08, 2.38, 0.05, 0.2, 'metal', 0x5d6466);
  caja(14.35, 14.43, 0.08, 2.38, 0.05, 0.2, 'metal', 0x5d6466);
  caja(13.17, 14.43, 2.3, 2.38, 0.05, 0.2, 'metal', 0x5d6466);
  caja(13.78, 13.82, 0.08, 2.3, 0.06, 0.1, 'metal', 0x5d6466);
  ventana('frente', 13.35, 13.72, 1.45, 2.1, 0.08, {vidrio: 0x5f7076, marco: 0x5d6466, grosor: 0.04, saliente: 0.03});
  ventana('frente', 13.88, 14.25, 1.45, 2.1, 0.08, {vidrio: 0x5f7076, marco: 0x5d6466, grosor: 0.04, saliente: 0.03});

  // ===== corrugated site hoarding =====
  caja(0, 11.7, 0, 1.55, 0.12, 0.2, 'metal', VERDE);
  caja(0, 11.7, 1.55, 3.0, 0.12, 0.2, 'metal', LAMINA);
  for (let i = 0; i < 11; i++) {
    const y = 0.2 + i * 0.27;
    caja(0, 11.7, y, y + 0.05, 0.09, 0.13, 'metal', y < 1.5 ? 0x6b8b3d : 0xb1b5b0);
  }
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(i * 2.33, 11.6);
    caja(x, x + 0.08, 0, 3.02, 0.18, 0.28, 'metal', 0x85898a);
  }

  // graffiti: angular letters, pale outline + black fill + pale strokes
  const q = (x, y, w, h, s, z, c) =>
    cuad([x, y, z], [x + w, y + s * 0.4, z], [x + w + s, y + h, z], [x + s, y + h - s * 0.3, z], 'liso', c);
  const letra = (x, y, w, h, s, tinta) => {
    q(x - 0.06, y - 0.06, w + 0.12, h + 0.12, s, 0.075, 0xdfe3e0);
    q(x, y, w, h, s, 0.06, tinta);
    q(x + w * 0.3, y + h * 0.22, w * 0.42, h * 0.14, s * 0.2, 0.045, 0xdfe3e0);
    q(x + w * 0.32, y + h * 0.6, w * 0.38, h * 0.13, s * 0.2, 0.045, 0xdfe3e0);
  };
  const inc = [0.2, -0.15, 0.25, -0.2, 0.1, -0.1];
  for (let i = 0; i < 5; i++)
    letra(0.4 + i * 0.9, 0.35 + (i % 2) * 0.15, 0.68, 1.6 - (i % 3) * 0.2, inc[i], NEGRO);
  for (let i = 0; i < 6; i++)
    letra(5.8 + i * 0.94, 0.5 + (i % 2) * 0.1, 0.72, 1.25 - (i % 3) * 0.12, inc[5 - i], NEGRO);
  // graffiti on the white wall beside the door
  for (let i = 0; i < 3; i++)
    letra(11.92 + i * 0.41, 0.6 + (i % 2) * 0.12, 0.28, 1.35, inc[i] * 0.4, i === 1 ? 0x6d8792 : 0x2a2e35);
}
