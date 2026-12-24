export const medidas = { ancho: 8.6, fondo: 19.5, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadb, GRIS = 0x8b8a85, OSC = 0x45484c, OSC2 = 0x34373b,
        NEGRO = 0x1d1f22, VID = 0x35424a, METAL = 0xa9adaf, LOSA = 0x77777a;

  // ---------- Main volumes ----------
  caja(0, 6.2, 3.1, 9.5, 0, 9, 'liso', BLANCO);          // white upper floors
  caja(0, 6.2, 0, 3.1, 0.35, 9, 'liso', 0x55534f);       // recessed ground floor
  caja(6.2, 8.6, 0, 3.25, 1.0, 9, 'liso', 0x3a3a3b);     // side passage background
  caja(5.3, 8.6, 3.25, 9.85, -0.65, 5, 'liso', OSC);     // dark projecting volume
  caja(6.2, 8.6, 3.25, 8.6, 5, 9, 'liso', GRIS);         // rear part behind it

  // ---------- Main roof and parapets ----------
  techo(0.15, 5.3, 0.15, 8.85, 9.52, 'concreto', LOSA);
  caja(0, 5.3, 9.5, 9.62, -0.05, 0.15, 'metal', 0x606468);
  caja(0, 0.15, 9.5, 9.62, 0.15, 9, 'liso', BLANCO);
  caja(0, 6.2, 9.5, 9.62, 8.85, 9, 'liso', BLANCO);
  caja(5.3, 8.6, 9.85, 9.9, -0.67, -0.5, 'metal', 0xb4b8ba);
  caja(8.45, 8.6, 9.85, 9.9, -0.5, 5, 'metal', 0x6a6e72);
  techo(5.3, 8.45, -0.5, 5, 9.86, 'concreto', 0x5c5e60);
  techo(6.2, 8.6, 5, 9, 8.61, 'concreto', LOSA);

  // ---------- White facade: windows ----------
  ventana('frente', 0.4, 5.1, 6.95, 8.55, 0, {vidrio: VID, marco: 0x24272a, nx: 4, ny: 1, grosor: 0.07});
  ventana('frente', 0.4, 2.3, 4.8, 6.0, 0, {vidrio: 0x2b3338, marco: 0x202326, nx: 2, ny: 1});
  ventana('frente', 3.15, 5.05, 4.8, 6.0, 0, {vidrio: 0x2b3338, marco: 0x202326, nx: 2, ny: 1});
  caja(0.35, 5.15, 6.87, 6.94, -0.07, 0, 'liso', 0xc4c5c5);
  caja(0.35, 2.35, 4.73, 4.8, -0.06, 0, 'liso', 0xc4c5c5);
  caja(3.1, 5.1, 4.73, 4.8, -0.06, 0, 'liso', 0xc4c5c5);
  // panel joints
  for (const y of [4.62, 6.08, 6.72, 8.66]) pano('frente', 0, 5.3, y, y + 0.02, -0.008, 'liso', 0xadafb0);
  for (const x of [1.35, 2.72, 4.1]) {
    pano('frente', x, x + 0.02, 3.15, 4.7, -0.008, 'liso', 0xb9bbbc);
    pano('frente', x, x + 0.02, 8.68, 9.48, -0.008, 'liso', 0xb9bbbc);
  }
  // peeling paint: [x, y, width, height, colour]
  const manchas = [
    [0.5, 9.0, 0.45, 0.14, 0xaaa9a5], [1.2, 8.85, 0.3, 0.2, 0xb5b3ae], [2.0, 8.9, 0.12, 0.42, 0x4d4d4c],
    [2.35, 9.05, 0.35, 0.16, 0x8d8b87], [3.1, 9.08, 0.4, 0.2, 0x5b5a58], [3.6, 8.8, 0.35, 0.28, 0x8b8985],
    [4.3, 9.0, 0.3, 0.12, 0xb4b2ad], [1.4, 6.55, 0.5, 0.09, 0x5e5c59], [3.3, 6.5, 0.75, 0.13, 0x55524f],
    [3.6, 6.3, 0.3, 0.2, 0x6b6763], [2.6, 5.7, 0.2, 0.4, 0xb8b6b1], [2.75, 5.0, 0.16, 0.35, 0xb1afaa],
    [0.8, 4.2, 0.5, 0.14, 0xb3b1ac], [1.7, 3.75, 0.35, 0.2, 0xbab8b3], [2.9, 4.1, 0.25, 0.4, 0xa9a7a2],
    [3.5, 3.6, 0.55, 0.16, 0xaeaca7], [4.3, 4.2, 0.3, 0.24, 0xb9b7b2], [4.7, 3.5, 0.35, 0.12, 0xa5a39e]
  ];
  for (const [x, y, w, h, c] of manchas) {
    cuad([x, y + h * 0.3, -0.012], [x + w * 0.6, y, -0.012], [x + w, y + h * 0.65, -0.012], [x + w * 0.3, y + h, -0.012], 'liso', c);
  }

  // ---------- Dark volume: vertical cladding and faded sign ----------
  for (let i = 1; i < 9; i++) {
    const x = 5.3 + i * 3.3 / 9;
    pano('frente', x - 0.012, x + 0.012, 3.27, 9.83, -0.66, 'liso', OSC2);
  }
  for (let i = 1; i < 14; i++) {
    const z = -0.65 + i * 5.65 / 14;
    pano('der', z - 0.012, z + 0.012, 3.27, 9.83, 8.598, 'liso', OSC2);
  }
  pano('izq', -0.65, 0, 3.25, 9.85, 5.292, 'liso', 0x292c30);
  aviso('frente', 5.75, 8.15, 7.95, 8.75, -0.672, 'Rosalito', {fondo: OSC, tinta: 0x303338});
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (1 - i / 10), b = Math.PI * (1 - (i + 1) / 10);
    const p = (t, r) => [6.95 + Math.cos(t) * r, 8.76 + Math.sin(t) * r * 0.5, -0.67];
    cuad(p(a, 0.95), p(b, 0.95), p(b, 1.07), p(a, 1.07), 'liso', 0x35383c);
  }
  caja(5.3, 8.6, 3.2, 3.27, -0.67, -0.55, 'metal', 0x25282b);

  // ---------- Ground floor: shop on the left ----------
  caja(0, 0.12, 0, 3.1, 0, 0.35, 'liso', 0x4a4038);
  ventana('frente', 0.12, 1.0, 0.1, 2.75, 0.3, {vidrio: 0x3a4648, marco: 0x2a2927, nx: 1, ny: 2});
  aviso('frente', 0.2, 0.92, 2.05, 2.35, 0.2, 'STORE', {fondo: 0x2b2c2b, tinta: 0xd8d5c8});
  caja(0.2, 0.92, 2.05, 2.35, 0.21, 0.35, 'liso', 0x2b2c2b);
  caja(1.0, 1.25, 0, 3.1, 0, 0.35, 'liso', 0x5a4b40);
  caja(0, 1.5, 2.8, 3.12, -1.1, 0.05, 'liso', NEGRO);

  // ---------- Ground floor: roller grille ----------
  caja(1.25, 6.2, 2.85, 3.12, -0.03, 0.35, 'liso', 0xcfd0d0);
  caja(6.05, 6.2, 0, 2.85, -0.03, 0.35, 'liso', 0xd2d3d3);
  pano('frente', 1.25, 6.05, 0, 2.85, 0.33, 'liso', 0x25282a);
  pano('frente', 1.4, 2.5, 1.85, 2.7, 0.31, 'liso', 0xb5c936);
  pano('frente', 1.75, 2.1, 1.85, 2.7, 0.3, 'liso', 0xd9dcd2);
  pano('frente', 2.8, 4.3, 1.8, 2.65, 0.31, 'vidrio', 0x59646a);
  for (let i = 0; i < 6; i++) {
    caja(1.25, 6.05, i * 0.1, i * 0.1 + 0.085, 0.1, 0.16, 'metal', METAL);
  }
  for (let i = 0; i < 24; i++) {
    const y = 0.64 + i * 0.092;
    pano('frente', 1.25, 6.05, y, y + 0.028, 0.12, 'metal', 0x9da1a2);
  }
  for (let i = 0; i <= 16; i++) {
    const x = 1.25 + i * 4.76 / 16;
    pano('frente', x, x + 0.025, 0.6, 2.85, 0.13, 'metal', 0x7c8082);
  }
  aviso('frente', 5.75, 6.02, 2.9, 3.06, -0.04, '22', {fondo: 0x2a2c2e, tinta: 0xe5e5e5});

  // ---------- Recessed barred gate below the dark volume ----------
  caja(8.48, 8.6, 0, 3.25, 0.3, 1.0, 'liso', 0x303234);
  caja(6.2, 6.28, 0, 3.25, 0.35, 0.45, 'metal', NEGRO);
  for (const y of [0.05, 1.05, 2.3, 3.15]) caja(6.2, 8.5, y, y + 0.08, 0.36, 0.44, 'metal', NEGRO);
  for (let i = 1; i < 17; i++) {
    const x = 6.24 + i * 2.24 / 17;
    caja(x - 0.02, x + 0.02, 0, 3.25, 0.38, 0.42, 'metal', 0x25272a);
  }
  pano('frente', 6.28, 8.48, 0.1, 1.08, 0.43, 'metal', 0x2b2d30);

  // ---------- Low rear shed ----------
  caja(0, 8.3, 0, 5.6, 9, 19.5, 'concreto', GRIS);
  inclinado(0, 8.3, 5.8, 19.5, 7.0, 9, 'metal', 0x74777a);
  cuad([8.3, 5.6, 9], [8.3, 5.6, 19.5], [8.3, 5.8, 19.5], [8.3, 7.0, 9], 'concreto', GRIS);
  cuad([0, 5.6, 9], [0, 5.6, 19.5], [0, 5.8, 19.5], [0, 7.0, 9], 'concreto', GRIS);
  pano('fondo', 0, 8.3, 5.6, 5.8, 19.5, 'concreto', GRIS);
  // curved vent ducts on the right side
  for (const z of [10.6, 12.8, 15.0, 17.2]) {
    caja(8.3, 8.56, 4.95, 5.2, z, z + 0.32, 'metal', 0xb9bcbc);
    caja(8.36, 8.58, 4.4, 4.98, z + 0.02, z + 0.3, 'metal', 0xa5a9aa);
  }

  // ---------- Rear openings ----------
  ventana('fondo', 0.8, 2.8, 7.4, 8.5, 9, {vidrio: VID, marco: 0x303336, nx: 2, ny: 1});
  ventana('fondo', 3.5, 5.5, 7.4, 8.5, 9, {vidrio: VID, marco: 0x303336, nx: 2, ny: 1});
  ventana('fondo', 1.0, 3.0, 3.4, 4.5, 19.5, {vidrio: VID, marco: 0x303336, nx: 2, ny: 1});
  ventana('fondo', 5.2, 7.2, 3.4, 4.5, 19.5, {vidrio: VID, marco: 0x303336, nx: 2, ny: 1});
  pano('fondo', 3.6, 4.6, 0, 2.2, 19.49, 'metal', 0x44474a);
}
