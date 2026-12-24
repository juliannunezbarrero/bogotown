export const medidas = { ancho: 5.0, fondo: 78.7, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xc3c8cd, JUNTA = 0x959ca3, BLANCO = 0xe4e6e6, CHAPA = 0xb4bcc4, NERVIO = 0xcbd1d7;
  const OSCURO = 0x454a50, AZUL = 0x2c62ad, LADR = 0x9a5f4b, LADR2 = 0x864f3e, GRIS = 0x8b8f92;
  const VID = 0x3c5560, VERDE = 0x4f7476, MARCO = 0xd9dcdd, NEGRO = 0x2b2f33;

  // ---------- 1. FRONT PANELLED VOLUME (z 0.15 - 14) ----------
  const H = 9.5, S = 4.8;
  caja(0.1, 3.7, S, H, 0.15, 14, 'liso', PANEL);
  caja(1.0, 3.7, 0, S, 1.1, 14, 'liso', 0x9ba1a6);
  // soffit above the recessed ground floor
  cuad([0.1, S - 0.01, 0.15], [3.7, S - 0.01, 0.15], [3.7, S - 0.01, 14], [0.1, S - 0.01, 14], 'liso', 0x777d82);
  // corner and side piers
  caja(0.1, 0.65, 0, S, 0.15, 0.75, 'liso', PANEL);
  caja(3.2, 3.7, 0, S, 0.15, 1.1, 'liso', PANEL);
  caja(0.1, 0.6, 0, S, 6.7, 7.3, 'liso', PANEL);
  caja(0.1, 1.0, 0, S, 13.0, 14, 'liso', PANEL);
  // panel joints
  for (let y = S + 0.94; y < H - 0.3; y += 0.94) {
    pano('frente', 0.1, 3.7, y - 0.02, y + 0.02, 0.135, 'liso', JUNTA);
    pano('izq', 0.15, 14, y - 0.02, y + 0.02, 0.085, 'liso', JUNTA);
  }
  for (let y = 0.94; y < H - 0.3; y += 0.94)
    pano('der', 1.1, 38.4, y - 0.02, y + 0.02, 3.715, 'liso', JUNTA);
  for (let i = 1; i < 3; i++)
    pano('frente', 0.1 + i * 1.2 - 0.02, 0.1 + i * 1.2 + 0.02, S, H, 0.135, 'liso', JUNTA);
  for (let z = 1.55; z < 13.9; z += 1.4)
    pano('izq', z - 0.02, z + 0.02, S, H, 0.085, 'liso', JUNTA);
  for (let z = 2.5; z < 38; z += 1.8)
    pano('der', z - 0.02, z + 0.02, 0.3, 9.2, 3.715, 'liso', JUNTA);
  // recessed showroom glazing: front and left side
  ventana('frente', 1.05, 3.15, 0.1, 2.9, 1.1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 1.05, 3.15, 3.0, 4.65, 1.1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  rejilla(1.2, 12.9, 0.1, 4.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, 2.9, 1.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    ventana('izq', a0, a1, 3.0, y1, 1.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0});
  // parapet cap
  caja(0.06, 3.74, H, H + 0.12, 0.1, 0.35, 'metal', BLANCO);
  caja(0.06, 0.3, H, H + 0.12, 0.35, 14, 'metal', BLANCO);
  caja(3.5, 3.74, H, H + 0.12, 0.35, 14, 'metal', BLANCO);
  techo(0.3, 3.5, 0.35, 14, H + 0.02, 'concreto', GRIS);

  // Portal frame rising above the roof line
  caja(1.3, 1.85, S, 11.4, -0.6, 0.7, 'liso', 0xd3d7da);
  caja(3.2, 3.75, 0, 11.4, -0.6, 0.7, 'liso', 0xd3d7da);
  caja(1.85, 3.2, 10.75, 11.4, -0.6, 0.7, 'liso', 0xd3d7da);
  caja(1.3, 3.2, S, S + 0.55, -0.6, 0.15, 'liso', 0xd3d7da);
  cuad([1.3, S - 0.01, -0.6], [3.2, S - 0.01, -0.6], [3.2, S - 0.01, 0.15], [1.3, S - 0.01, 0.15], 'liso', 0x8b9196);
  for (let y = 6.2; y < 11; y += 1.1) {
    pano('frente', 1.3, 1.85, y - 0.02, y + 0.02, -0.615, 'liso', JUNTA);
    pano('frente', 3.2, 3.75, y - 0.02, y + 0.02, -0.615, 'liso', JUNTA);
  }

  // ---------- 2. DARK SIGN TOWER ----------
  caja(0.04, 1.2, 0, 7.3, 14, 17.2, 'liso', OSCURO);
  for (let y = 1.2; y < 7; y += 1.2)
    pano('izq', 14, 17.2, y - 0.015, y + 0.015, 0.025, 'liso', 0x30343a);
  aviso('izq', 14.3, 16.9, 5.5, 6.2, 0.02, 'Mercedes-Benz', {fondo: OSCURO, tinta: 0xd5d9dc});

  // ---------- 3. SHOWROOM WITH RIBBED METAL TOP (z 14 - 38.5) ----------
  caja(1.0, 3.7, 0, 5.7, 14, 38.5, 'liso', BLANCO);
  caja(0.6, 3.7, 5.7, 9.3, 14, 38.5, 'metal', CHAPA);
  cuad([0.6, 5.69, 14], [1.0, 5.69, 14], [1.0, 5.69, 38.5], [0.6, 5.69, 38.5], 'liso', GRIS);
  for (let z = 14.2; z < 38.3; z += 0.4)
    caja(0.54, 0.6, 5.75, 9.25, z, z + 0.13, 'metal', NERVIO);
  for (let x = 0.7; x < 3.6; x += 0.4)
    pano('fondo', x, x + 0.13, 5.8, 9.2, 38.515, 'metal', NERVIO);
  caja(0.5, 0.75, 9.3, 9.45, 14, 38.5, 'metal', 0xd0d5d9);
  caja(3.5, 3.74, 9.3, 9.45, 14, 38.5, 'metal', 0xd0d5d9);
  caja(0.75, 3.5, 9.3, 9.45, 38.25, 38.5, 'metal', 0xd0d5d9);
  techo(0.75, 3.5, 14, 38.25, 9.33, 'metal', 0x9aa1a6);
  // blue sloping eave with fascia
  cuad([0.05, 5.15, 17.2], [0.05, 5.15, 38.5], [0.6, 5.75, 38.5], [0.6, 5.75, 17.2], 'metal', AZUL);
  caja(0.05, 1.0, 5.0, 5.15, 17.2, 38.5, 'metal', AZUL);
  // upper storey: continuous greenish ribbon glazing
  rejilla(17.4, 38.3, 3.55, 4.9, 9, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.0, {vidrio: VERDE, marco: MARCO, nx: 3, ny: 2});
  }, {margenX: 0.08, margenY: 0});
  // white canopy between storeys
  caja(0.1, 1.0, 2.95, 3.4, 17.2, 38.5, 'liso', 0xf0f1f0);
  aviso('izq', 19, 22.5, 3.0, 3.35, 0.08, 'FREIGHTLINER', {fondo: 0xf0f1f0, tinta: 0x30343a});
  aviso('izq', 25, 27.5, 3.0, 3.35, 0.08, 'FUSO', {fondo: 0xf0f1f0, tinta: 0xc02038});
  // ground floor shopfront
  rejilla(17.4, 38.3, 0.12, 2.85, 9, 1, (a0, a1, y0, y1, i) => {
    if (i === 4) {
      ventana('izq', a0, a1, 0.05, 2.3, 1.0, {vidrio: 0x2f444c, marco: NEGRO, grosor: 0.1, nx: 2, ny: 1});
      ventana('izq', a0, a1, 2.35, y1, 1.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    } else {
      ventana('izq', a0, a1, y0, y1, 1.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    }
  }, {margenX: 0.1, margenY: 0});
  for (let i = 0; i < 6; i++) {
    const z = 17.4 + i * 4.16;
    caja(0.18, 0.36, 0, 2.95, z, z + 0.18, 'metal', 0xe8eaea);
  }
  // small blue entrance awning
  cuad([0.03, 2.45, 26.4], [0.03, 2.45, 29.3], [1.0, 2.94, 29.3], [1.0, 2.94, 26.4], 'metal', AZUL);
  // right side: sparse high windows
  for (let z = 17.5; z < 37; z += 4)
    ventana('der', z, z + 2, 3.9, 5.1, 3.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- 4. REAR BRICK WORKSHOPS (z 38.65 - 78.4) ----------
  const Z0 = 38.5, Z1 = 78.4, HB = 5.9;
  caja(1.0, 4.9, 0, HB, Z0 + 0.15, Z1, 'ladrillo', LADR);
  caja(1.0, 3.7, 0, 5.6, Z0, Z0 + 0.15, 'ladrillo', LADR);
  // concrete coping around the roof
  caja(0.92, 1.2, HB, HB + 0.18, Z0 + 0.15, Z1 + 0.05, 'concreto', 0xc9c5bc);
  caja(4.7, 4.96, HB, HB + 0.18, Z0 + 0.15, Z1 + 0.05, 'concreto', 0xc9c5bc);
  caja(1.2, 4.7, HB, HB + 0.18, Z1 - 0.2, Z1 + 0.05, 'concreto', 0xc9c5bc);
  caja(1.2, 4.7, HB, HB + 0.18, Z0 + 0.15, Z0 + 0.4, 'concreto', 0xc9c5bc);
  // low double pitch metal roof
  const ZA = Z0 + 0.4, ZB = Z1 - 0.2;
  cuad([1.2, HB + 0.05, ZA], [1.2, HB + 0.05, ZB], [2.95, HB + 0.5, ZB], [2.95, HB + 0.5, ZA], 'metal', 0x8f989e);
  cuad([4.7, HB + 0.05, ZA], [4.7, HB + 0.05, ZB], [2.95, HB + 0.5, ZB], [2.95, HB + 0.5, ZA], 'metal', 0x8f989e);
  cuad([1.2, HB + 0.04, ZA], [4.7, HB + 0.04, ZA], [2.95, HB + 0.5, ZA], [2.95, HB + 0.5, ZA], 'metal', 0x7f888e);
  cuad([1.2, HB + 0.04, ZB], [4.7, HB + 0.04, ZB], [2.95, HB + 0.5, ZB], [2.95, HB + 0.5, ZB], 'metal', 0x7f888e);

  const N = 10, paso = (Z1 - Z0 - 0.15) / N;
  for (let i = 0; i < N; i++) {
    const a = Z0 + 0.15 + i * paso, b = a + paso;
    // brick pilasters
    caja(0.88, 1.0, 0, HB, a, a + 0.35, 'ladrillo', LADR2);
    caja(4.9, 4.97, 0, HB, a, a + 0.35, 'ladrillo', LADR2);
    // paired upper windows with white surrounds
    ventana('izq', a + 0.75, a + 1.85, 4.25, 5.35, 1.0, {vidrio: VID, marco: 0xeeeeea, grosor: 0.12, nx: 2, ny: 1});
    ventana('izq', a + 2.3, a + 3.4, 4.25, 5.35, 1.0, {vidrio: VID, marco: 0xeeeeea, grosor: 0.12, nx: 2, ny: 1});
    ventana('der', a + 1.1, a + 3.1, 4.2, 5.2, 4.9, {vidrio: VID, marco: 0xeeeeea, nx: 2, ny: 1});
    // ground floor: workshop doors alternating with glazing
    if (i % 3 === 1) {
      caja(0.95, 1.0, 0, 2.8, a + 0.6, b - 0.25, 'metal', 0xa9afb3);
      for (let y = 0.35; y < 2.7; y += 0.35)
        pano('izq', a + 0.6, b - 0.25, y - 0.015, y + 0.015, 0.935, 'metal', 0x7f868b);
    } else {
      pano('izq', a + 0.35, b, 0, 2.95, 0.985, 'liso', 0xdfe0dd);
      ventana('izq', a + 0.7, b - 0.35, 0.9, 2.6, 0.98, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
    // canopy posts
    caja(0.15, 0.31, 0, 3.0, a + 0.1, a + 0.26, 'metal', 0xe8eaea);
  }
  caja(0.88, 1.0, 0, HB, Z1 - 0.3, Z1, 'ladrillo', LADR2);
  // white canopy fascia, with the blue stretch next to the showroom
  caja(0.08, 1.0, 3.0, 3.85, 48.5, Z1, 'liso', 0xe9ebea);
  caja(0.08, 1.0, 3.0, 3.85, Z0, 48.5, 'metal', AZUL);
  for (let z = 50; z < Z1; z += 1.5)
    pano('izq', z - 0.015, z + 0.015, 3.0, 3.85, 0.065, 'liso', 0xb9bdbf);
  // brick string courses
  caja(0.95, 1.0, 5.5, 5.62, Z0 + 0.15, Z1, 'ladrillo', LADR2);
  // back facade
  ventana('fondo', 1.5, 2.6, 4.1, 5.2, Z1, {vidrio: VID, marco: 0xeeeeea, nx: 2, ny: 1});
  ventana('fondo', 3.3, 4.4, 4.1, 5.2, Z1, {vidrio: VID, marco: 0xeeeeea, nx: 2, ny: 1});
  caja(1.7, 4.2, 0, 3.0, Z1, Z1 + 0.06, 'metal', 0xa9afb3);
  for (let y = 0.4; y < 2.9; y += 0.4)
    pano('fondo', 1.7, 4.2, y - 0.015, y + 0.015, Z1 + 0.075, 'metal', 0x7f868b);

  // ---------- 5. ROOF EQUIPMENT ----------
  caja(1.6, 2.8, 9.3, 10.2, 22, 24, 'metal', 0xb5babd);
  caja(1.6, 2.8, 9.3, 10.0, 30, 31.6, 'metal', 0xb5babd);
  // concrete plinths
  caja(0.95, 1.0, 0, 0.12, 17.2, 38.5, 'concreto', 0x8a8a86);
  caja(3.7, 3.74, 0, 0.3, 1.1, 38.5, 'concreto', 0x8a8a86);
}
