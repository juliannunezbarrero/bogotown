export const medidas = { ancho: 5.5, fondo: 15.8, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x2b292d, HIERRO = 0x35333a, LAMINA = 0xa9b1bd, VERDE = 0x77806a;
  const PIEDRA = 0xb09c7e, PUERTA = 0x3b3037, MADERA = 0x9a6a45;

  // ---------- Open shed (left): floor, party wall, back wall ----------
  caja(0, 3.7, 0, 0.06, 0, 9, 'concreto', 0x5d5852);
  caja(0, 0.12, 0, 5.1, 0.2, 9, 'ladrillo', 0x8a6550);
  caja(0.12, 3.7, 0, 5.1, 8.8, 9, 'concreto', 0x4b4644);
  // side closures under the sloping roof
  cuad([0.02, 5.05, 0], [0.02, 5.05, 9], [0.02, 5.6, 9], [0.02, 5.27, 0], 'metal', 0x77777a);
  cuad([3.7, 5.05, 0], [3.7, 5.05, 9], [3.7, 5.6, 9], [3.7, 5.27, 0], 'metal', 0x77777a);

  // shed roof, front fascia and gutter
  cuad([0, 5.26, -0.6], [3.8, 5.26, -0.6], [3.8, 5.6, 9], [0, 5.6, 9], 'metal', 0x858587);
  caja(0, 3.8, 5.08, 5.3, -0.66, -0.58, 'metal', LAMINA);
  caja(0, 3.8, 5.02, 5.1, -0.62, -0.5, 'metal', 0x6d737d);
  // roof corrugations
  for (let i = 0; i <= 12; i++) {
    const x = 0.05 + i * 0.3;
    cuad([x, 5.3, -0.6], [x + 0.06, 5.3, -0.6], [x + 0.06, 5.64, 9], [x, 5.64, 9], 'metal', 0x98989a);
  }
  // purlins and side beams
  for (let i = 0; i < 9; i++) {
    const z = 0.1 + i * 1.05;
    caja(0, 3.75, 5.0, 5.29 + z * 0.033, z, z + 0.08, 'metal', 0x4a4340);
  }
  caja(0.02, 0.14, 4.88, 5.06, -0.6, 8.9, 'metal', HIERRO);
  caja(3.56, 3.7, 4.88, 5.06, -0.6, 8.9, 'metal', HIERRO);

  // front and inner columns
  caja(0, 0.15, 0, 5.05, 0, 0.16, 'metal', OSC);
  caja(3.36, 3.49, 0, 5.05, 0, 0.16, 'metal', OSC);
  caja(3.58, 3.74, 0, 5.05, -0.04, 0.16, 'metal', OSC);
  caja(0.12, 0.26, 0, 5.05, 4.4, 4.54, 'metal', OSC);
  caja(3.5, 3.64, 0, 5.05, 4.4, 4.54, 'metal', OSC);

  // metal rack behind the fence, right side of the shed
  for (const x of [2.65, 3.2]) for (const z of [1.3, 2.3])
    caja(x, x + 0.06, 0, 4.7, z, z + 0.06, 'metal', 0x55515a);
  for (let i = 0; i < 6; i++) {
    const y = 0.7 + i * 0.75;
    caja(2.65, 3.26, y, y + 0.05, 1.3, 2.36, 'metal', 0x5f5b62);
  }
  // stored boards leaning at the back
  caja(0.5, 1.3, 0, 2.4, 8.6, 8.8, 'liso', MADERA);
  caja(1.5, 2.2, 0, 2.1, 8.65, 8.8, 'liso', 0x8b8f92);

  // picket fence
  for (let i = 0; i < 20; i++) {
    const x = 0.2 + i * 0.16;
    const h = 2.65 + (i % 2) * 0.1;
    caja(x, x + 0.06, 0, h, 0.05, 0.09, 'metal', HIERRO);
  }
  for (const y of [0.25, 1.35, 2.3]) caja(0.1, 3.4, y, y + 0.07, 0.08, 0.13, 'metal', HIERRO);
  // grey sheet panels against the fence
  caja(0.16, 3.1, 0, 1.92, -0.03, 0.05, 'metal', 0x8f9296);
  for (let i = 1; i < 6; i++) caja(0.16 + i * 0.49, 0.18 + i * 0.49, 0, 1.92, -0.045, -0.03, 'metal', 0x7b7e83);

  // ---------- Right body: stone pier and garage door ----------
  caja(3.7, 5.5, 0, 3.4, 0.15, 9, 'concreto', 0x4d484a);
  caja(3.74, 4.0, 0, 3.15, 0.06, 0.15, 'metal', OSC);
  caja(4.0, 4.95, 0, 3.12, 0, 0.15, 'concreto', PIEDRA);
  // irregular stone facing
  for (let j = 0; j < 8; j++) {
    const y = 0.04 + j * 0.385;
    const s = 4.36 + (j % 3) * 0.13;
    const c = [0xb8a585, 0xa8916f, 0xc0ae90][j % 3];
    const d = [0xa38d6d, 0xbba98a, 0xad9877][j % 3];
    caja(4.02, s - 0.02, y, y + 0.35, -0.03, 0, 'concreto', c);
    caja(s + 0.02, 4.93, y, y + 0.35, -0.04, 0, 'concreto', d);
  }
  caja(4.24, 4.7, 2.4, 2.88, -0.14, 0, 'concreto', 0xa58c67);
  caja(4.18, 4.76, 2.36, 2.46, -0.17, 0, 'concreto', 0xb79f7a);
  // plywood sheets at the foot of the pier
  caja(3.5, 4.6, 0, 1.82, -0.13, -0.04, 'liso', MADERA);
  caja(3.62, 3.66, 0, 1.82, -0.15, -0.12, 'liso', 0x7d5232);
  // dark ribbed door
  caja(4.95, 5.5, 0, 3.12, 0.08, 0.15, 'metal', PUERTA);
  for (let i = 0; i < 5; i++) {
    const x = 4.97 + i * 0.107;
    caja(x, x + 0.075, 0.05, 3.08, 0.045, 0.08, 'metal', 0x443840);
  }
  // lintel
  caja(3.7, 5.5, 3.12, 3.4, -0.05, 0.15, 'metal', 0x302c31);
  for (const x of [4.45, 4.85, 5.25]) caja(x, x + 0.07, 3.2, 3.27, -0.09, -0.05, 'metal', 0xb8b8b8);

  // low sheet canopy in front of the upper storey
  cuad([3.72, 3.42, -0.3], [5.5, 3.42, -0.3], [5.5, 3.64, 0.95], [3.72, 3.64, 0.95], 'metal', 0xb9bbbd);
  caja(3.72, 5.5, 3.36, 3.44, -0.32, -0.24, 'metal', 0x8d9094);
  caja(3.72, 5.5, 3.36, 3.42, -0.3, 0.2, 'metal', 0x57545a);

  // ---------- Recessed glazed upper storey ----------
  caja(3.7, 5.5, 3.4, 5.1, 0.9, 9, 'concreto', 0x55535a);
  ventana('frente', 3.76, 5.48, 3.7, 5.02, 0.9, {vidrio: 0x46546a, marco: 0x3a3b42, grosor: 0.06, nx: 6, ny: 1});
  caja(3.76, 5.48, 4.72, 4.76, 0.84, 0.9, 'metal', 0x3a3b42);
  baranda('frente', 4.75, 5.48, 3.52, 0.3, {alto: 1.1, color: 0x6c7078, cada: 0.12});
  caja(4.75, 4.8, 3.4, 4.62, 0.28, 0.33, 'metal', 0x6c7078);
  caja(5.43, 5.48, 3.4, 4.62, 0.28, 0.33, 'metal', 0x6c7078);
  // its roof and pale fascia
  caja(3.7, 5.5, 5.1, 5.22, 0.3, 9, 'metal', 0x8b8d90);
  caja(3.7, 5.5, 5.07, 5.27, 0.22, 0.3, 'metal', 0xb4bac3);
  for (let i = 0; i < 6; i++) caja(3.85 + i * 0.29, 3.9 + i * 0.29, 5.22, 5.26, 0.3, 9, 'metal', 0x9b9da0);

  // ---------- Rear green house, higher up the slope ----------
  caja(1.4, 5.5, 0, 7.7, 9, 15.6, 'liso', VERDE);
  caja(1.25, 5.5, 7.7, 7.84, 8.6, 15.8, 'concreto', 0x6a665c);
  cuad([1.25, 7.85, 8.6], [5.5, 7.85, 8.6], [5.5, 7.99, 15.8], [1.25, 7.99, 15.8], 'metal', 0x77736a);
  caja(1.25, 5.5, 7.84, 7.98, 15.7, 15.8, 'concreto', 0x6a665c);
  caja(1.4, 1.55, 5.4, 7.7, 8.95, 9, 'liso', 0xa9aa98);
  ventana('frente', 1.9, 3.5, 6.15, 7.3, 9, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 4});
  ventana('frente', 3.95, 5.3, 6.15, 7.3, 9, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 3});

  // low rear annex on the left
  caja(0, 1.4, 0, 5.6, 9, 15.6, 'ladrillo', 0x8d6853);
  caja(0, 1.4, 5.6, 5.7, 9, 15.7, 'concreto', 0x77736c);
  ventana('izq', 11, 12.2, 6.2, 7.2, 1.4, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 2});

  // back facade
  ventana('fondo', 2.0, 3.3, 5.0, 6.3, 15.6, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 2});
  ventana('fondo', 3.9, 5.1, 5.0, 6.3, 15.6, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 2});
  ventana('fondo', 3.9, 5.1, 1.1, 2.3, 15.6, {vidrio: 0x55657c, marco: 0x4a4d50, nx: 2});
  caja(2.1, 3.0, 0, 2.15, 15.6, 15.66, 'metal', 0x4b4442);
}
