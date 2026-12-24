export const medidas = { ancho: 7.8, fondo: 6.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5795a, LADL = 0xb8654a, CREMA = 0xcfc4ae, CONC = 0xa39c90;
  const ROJO = 0xc23a35, AZUL = 0x2b5fae, VERDE = 0x2f7a55, BLANCO = 0xe8e6e0;
  const OSC = 0x3a3b3d, MARCO = 0xd9d4c6, VID = 0x3b4a52;
  const V = 0.6; // upper floor overhang

  // Points along the oblique side walls
  const izq = t => [2.1 * t, 6.2 * t];
  const der = t => [7.2 + 0.6 * t, 6.2 * t];
  const muro = (f, t0, t1, y0, y1, m, c) => {
    const a = f(t0), b = f(t1);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };

  // Solid core
  caja(2.1, 7.2, 0, 5.68, 0.05, 6.15, 'ladrillo', LAD);

  // Oblique side walls: brick infill between concrete columns and slabs
  for (const f of [izq, der]) {
    const c = f === der ? LADL : LAD;
    const cols = [0, 0.05, 0.48, 0.53, 0.95, 1];
    for (let i = 0; i < 5; i++) {
      const esCol = i % 2 === 0;
      muro(f, cols[i], cols[i + 1], 0, 2.95, esCol ? 'concreto' : 'ladrillo', esCol ? CONC : c);
      muro(f, cols[i], cols[i + 1], 3.2, 5.5, esCol ? 'concreto' : 'ladrillo', esCol ? CONC : c);
    }
    muro(f, 0, 1, 2.95, 3.2, 'concreto', CONC);
    muro(f, 0, 1, 5.5, 5.7, 'concreto', CONC);
  }

  // Back
  pano('fondo', 2.1, 7.8, 0, 5.7, 6.2, 'ladrillo', LAD);
  ventana('fondo', 3.1, 4.1, 4.1, 5.1, 6.2, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
  ventana('fondo', 5.7, 6.7, 4.1, 5.1, 6.2, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});

  // Roof
  cuad([0, 5.7, 0], [7.2, 5.7, 0], [7.8, 5.7, 6.2], [2.1, 5.7, 6.2], 'concreto', 0x99938a);

  // Ground floor
  pano('frente', 0, 7.2, 0, 3.2, 0, 'liso', CREMA);
  for (const x of [0, 2.45, 4.75, 6.92]) caja(x, x + 0.28, 0, 3.2, -0.1, 0.02, 'liso', 0xddd5c3);
  caja(0, 7.2, 0, 0.25, -0.06, 0.02, 'concreto', 0x77736c);

  // Left bay: roller shutter
  pano('frente', 0.45, 2.3, 0.25, 2.4, -0.03, 'metal', 0x8d9192);
  for (let i = 0; i < 9; i++) {
    const y = 0.35 + i * 0.23;
    caja(0.45, 2.3, y, y + 0.05, -0.06, 0.01, 'metal', 0x73787a);
  }
  // Middle bay: shopfront and door
  ventana('frente', 2.9, 3.75, 0.8, 2.35, -0.01, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 3.85, 4.6, 0.25, 2.35, -0.01, {vidrio: VID, marco: OSC, ny: 2});
  // Right bay: metal door and barred window
  caja(5.15, 5.95, 0.05, 2.3, -0.07, 0.01, 'metal', 0x5b4a40);
  caja(5.78, 5.84, 1.05, 1.25, -0.11, -0.06, 'metal', 0xc0c0c0);
  ventana('frente', 6.1, 6.8, 1.05, 2.3, -0.01, {vidrio: VID, marco: MARCO, nx: 3});

  // Overhanging upper floor
  caja(0, 7.2, 3.0, 5.7, -V, 0.04, 'ladrillo', LAD);
  caja(0, 7.2, 2.9, 3.05, -V - 0.04, 0.02, 'concreto', CONC);
  for (const x of [0, 3.45, 6.95]) caja(x, x + 0.25, 3.5, 5.6, -V - 0.04, -V + 0.02, 'concreto', 0xb9ad9b);
  caja(0, 7.2, 5.55, 5.75, -V - 0.15, 0.04, 'concreto', 0xb8b0a3);

  // Coloured fascia panels
  const colores = [ROJO, VERDE, ROJO, BLANCO, AZUL, ROJO, BLANCO, AZUL];
  const w = 7.2 / colores.length;
  for (let i = 0; i < colores.length; i++) {
    caja(i * w, (i + 1) * w, 2.55, 3.55, -V - 0.14, -V + 0.02, 'liso', colores[i]);
  }
  caja(0, 7.2, 3.55, 3.62, -V - 0.18, -V + 0.02, 'metal', 0xc9c6bd);

  // Two wide upper windows with cream surrounds
  for (const [a, b] of [[0.75, 2.95], [4.2, 6.4]]) {
    caja(a - 0.14, b + 0.14, 3.85, 5.3, -V - 0.05, -V + 0.02, 'liso', CREMA);
    ventana('frente', a, b, 4.0, 5.18, -V - 0.055, {vidrio: VID, marco: MARCO, nx: 4});
    caja(a - 0.2, b + 0.2, 3.8, 3.9, -V - 0.15, -V + 0.02, 'concreto', 0xc2b9a8);
  }

  // Unfinished rooftop: uneven brick parapets and column stubs
  caja(0, 3.4, 5.72, 6.2, -V, -V + 0.14, 'ladrillo', LADL);
  caja(3.4, 5.3, 5.72, 6.45, -V, -V + 0.14, 'ladrillo', LADL);
  caja(5.3, 7.2, 5.72, 6.3, -V, -V + 0.14, 'ladrillo', LADL);
  for (const x of [0, 3.35, 6.96]) caja(x, x + 0.24, 5.7, 6.65, -V, -V + 0.24, 'concreto', CONC);
  caja(7.06, 7.2, 5.7, 6.3, -V, 0.05, 'ladrillo', LADL);
  caja(0, 0.14, 5.7, 6.2, -V, 0.05, 'ladrillo', LADL);
  muro(izq, 0, 1, 5.7, 6.2, 'ladrillo', LAD);
  muro(der, 0, 0.5, 5.7, 6.3, 'ladrillo', LADL);
  muro(der, 0.5, 1, 5.7, 6.6, 'ladrillo', LADL);
  caja(2.1, 7.75, 5.68, 6.3, 6.05, 6.19, 'ladrillo', LAD);

  // Rooftop shed with a rusty red tin roof
  caja(3.0, 5.6, 5.68, 6.45, 2.6, 5.2, 'ladrillo', LADL);
  inclinado(2.85, 5.75, 6.46, 2.4, 6.85, 5.35, 'metal', 0xa8443a);
  cuad([3, 6.44, 2.6], [3, 6.44, 5.2], [3, 6.83, 5.2], [3, 6.48, 2.6], 'ladrillo', LADL);
  cuad([5.6, 6.44, 2.6], [5.6, 6.44, 5.2], [5.6, 6.83, 5.2], [5.6, 6.48, 2.6], 'ladrillo', LADL);
  pano('fondo', 3.0, 5.6, 6.44, 6.83, 5.2, 'ladrillo', LADL);
  caja(3.4, 4.15, 5.7, 6.4, 2.56, 2.62, 'metal', 0x6b5548);

  // Stored materials on the terrace
  caja(1.2, 2.5, 5.68, 6.05, 0.6, 1.5, 'ladrillo', 0xa84f3c);
  caja(5.9, 6.8, 5.68, 6.15, 0.9, 1.9, 'liso', 0xb9b2a6);
}
