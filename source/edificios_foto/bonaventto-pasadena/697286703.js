export const medidas = { ancho: 10.1, fondo: 15.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9fa4, GRIS2 = 0xa6abb0, OSC = 0x2b2c31, JUNTA = 0x7d8287;
  const MARCO = 0x2a211e, VID = 0x37424a, BLANCO = 0xdcdedd, TEJA = 0x7b7a76, PARTY = 0xb3b1aa;

  // ---------- Ground floor (recessed under the upper storey) ----------
  caja(0, 6.7, 0, 2.6, 1.6, 7.7, 'liso', GRIS);
  caja(6.7, 10.1, 0, 2.6, 2.4, 7.7, 'liso', GRIS);
  caja(9.95, 10.1, 0, 2.6, 0.25, 2.4, 'liso', BLANCO);
  caja(0, 0.15, 0, 2.6, 0.6, 1.6, 'liso', GRIS);
  caja(0, 6.7, 0, 0.18, 1.48, 1.6, 'concreto', 0x77797a);

  // ---------- Rear volumes following the lot ----------
  caja(0, 6.4, 0, 4.95, 7.7, 9.2, 'liso', PARTY);
  caja(0, 7.4, 0, 4.95, 9.2, 14.3, 'liso', PARTY);
  caja(3.7, 7.4, 0, 4.95, 14.3, 14.8, 'liso', PARTY);

  // ---------- Upper storey: main body ----------
  caja(0, 6.0, 2.6, 4.95, 2.0, 7.7, 'liso', GRIS);
  caja(6.0, 10.1, 2.6, 5.2, 2.0, 7.7, 'liso', GRIS);

  // left wing, with the long window
  caja(0, 4.3, 2.6, 4.95, 0.6, 2.0, 'liso', GRIS);
  // recessed balcony: slab and solid parapet
  caja(4.3, 6.0, 2.6, 2.8, 0.6, 2.0, 'liso', GRIS);
  caja(4.3, 6.0, 2.6, 3.7, 0.6, 0.74, 'liso', GRIS);
  // right wing, slightly forward
  caja(6.0, 7.9, 2.6, 2.8, 0.25, 2.0, 'liso', GRIS2);
  caja(6.0, 7.9, 2.6, 3.8, 0.25, 0.4, 'liso', GRIS2);
  caja(6.0, 6.14, 2.6, 3.8, 0.4, 0.74, 'liso', GRIS2);
  caja(7.9, 10.1, 2.6, 5.2, 0.25, 2.0, 'liso', GRIS2);
  caja(6.5, 7.9, 2.8, 3.8, 0.4, 2.0, 'liso', GRIS2);

  // glazed corner
  caja(6.5, 7.9, 3.8, 5.2, 0.35, 2.0, 'liso', 0x24272b);
  ventana('frente', 6.5, 7.9, 3.8, 5.2, 0.35, {vidrio: VID, marco: 0x1d1e21, nx: 2, ny: 1, grosor: 0.06});
  ventana('izq', 0.4, 1.95, 3.8, 5.15, 6.5, {vidrio: VID, marco: 0x1d1e21, nx: 2, ny: 1, grosor: 0.06});

  // dark back of the balcony
  caja(4.3, 6.5, 2.8, 4.95, 1.94, 2.0, 'liso', 0x33363c);
  ventana('frente', 4.5, 6.3, 2.85, 4.75, 1.94, {vidrio: 0x2c353c, marco: 0x1d1e21, nx: 2, ny: 1});
  caja(4.3, 4.36, 3.7, 4.95, 0.62, 1.94, 'liso', 0x3a332f);

  // long window with dark brown frames
  ventana('frente', 1.2, 4.25, 3.7, 4.93, 0.6, {vidrio: 0x4a4a45, marco: MARCO, nx: 3, ny: 1, grosor: 0.09, saliente: 0.07});

  // ---------- Roof slabs with dark fascias ----------
  caja(0, 6.0, 4.95, 5.3, 0.22, 7.7, 'liso', OSC);
  caja(6.0, 10.1, 5.2, 5.6, -0.1, 7.7, 'liso', OSC);
  caja(5.8, 6.0, 4.95, 5.6, 0.1, 7.7, 'liso', OSC);
  caja(0, 6.4, 4.95, 5.2, 7.7, 9.2, 'liso', 0x55565a);
  caja(0, 7.4, 4.95, 5.2, 9.2, 14.3, 'liso', 0x55565a);
  caja(3.7, 7.4, 4.95, 5.2, 14.3, 14.8, 'liso', 0x55565a);
  // metal drip edges
  caja(0, 5.8, 5.3, 5.34, 0.2, 0.32, 'metal', 0x4a4c52);
  caja(5.8, 10.1, 5.6, 5.64, -0.12, 0.0, 'metal', 0x4a4c52);
  // roof coverings
  techo(0.1, 5.75, 0.4, 7.65, 5.32, 'concreto', TEJA);
  techo(6.1, 10.0, 0.1, 7.6, 5.62, 'concreto', TEJA);
  techo(0.1, 6.3, 7.75, 9.2, 5.22, 'concreto', TEJA);
  techo(0.1, 7.3, 9.2, 14.2, 5.22, 'concreto', TEJA);
  for (let i = 1; i < 10; i++) {
    caja(i * 0.58 - 0.02, i * 0.58 + 0.02, 5.3, 5.36, 0.45, 7.6, 'concreto', 0x6c6b68);
  }

  // ---------- Facade panel joints ----------
  caja(0, 6.0, 3.14, 3.16, 0.59, 0.6, 'liso', JUNTA);
  for (const x of [1.2, 2.75, 4.3]) caja(x - 0.01, x + 0.01, 2.6, 3.68, 0.59, 0.6, 'liso', JUNTA);
  caja(6.0, 7.9, 3.19, 3.21, 0.24, 0.25, 'liso', JUNTA);
  caja(7.89, 7.91, 2.6, 5.2, 0.24, 0.25, 'liso', JUNTA);
  caja(9.0, 9.02, 2.6, 5.2, 0.24, 0.25, 'liso', JUNTA);
  // dark lower edges
  caja(0, 6.0, 2.54, 2.62, 0.58, 0.72, 'liso', 0x4b4d51);
  caja(6.0, 10.1, 2.54, 2.62, 0.23, 0.37, 'liso', 0x4b4d51);

  // address and lamp above it
  aviso('frente', 4.4, 5.75, 2.88, 3.08, 0.57, 'CRA 45ª No 164ª-22', {fondo: GRIS, tinta: 0x17181a});
  caja(4.75, 5.0, 3.36, 3.44, 0.45, 0.6, 'metal', 0x26272a);

  // ---------- Ground floor openings ----------
  // windows with white security grids
  ventana('frente', 0.7, 3.7, 0.65, 2.4, 1.6, {vidrio: 0x2b3336, marco: BLANCO, nx: 12, ny: 7, grosor: 0.04, saliente: 0.07});
  ventana('frente', 5.1, 6.45, 0.65, 2.4, 1.6, {vidrio: 0x2b3336, marco: BLANCO, nx: 6, ny: 7, grosor: 0.04, saliente: 0.07});
  caja(0.6, 3.8, 0.53, 0.65, 1.45, 1.6, 'liso', 0xc3c7c9);
  caja(5.0, 6.55, 0.53, 0.65, 1.45, 1.6, 'liso', 0xc3c7c9);
  // entrance door
  caja(3.95, 4.85, 0.18, 2.35, 1.54, 1.6, 'liso', 0x34302e);
  ventana('frente', 4.55, 4.78, 0.5, 2.2, 1.54, {vidrio: VID, marco: 0x1d1e21, grosor: 0.03, saliente: 0.03});
  caja(4.05, 4.09, 1.05, 1.35, 1.48, 1.54, 'metal', 0xb8b8b4);

  // garage: dark panelled gate, light pickets above
  caja(6.8, 9.9, 0, 2.25, 2.3, 2.4, 'metal', 0x303238);
  for (let i = 0; i <= 4; i++) {
    const x = 6.83 + i * 0.76;
    caja(x - 0.03, x + 0.03, 0, 2.25, 2.26, 2.3, 'metal', 0x1f2024);
  }
  for (let j = 1; j < 5; j++) caja(6.8, 9.9, j * 0.45 - 0.012, j * 0.45 + 0.012, 2.28, 2.3, 'metal', 0x1f2024);
  for (let i = 0; i < 20; i++) {
    const x = 6.88 + i * 0.155;
    caja(x - 0.03, x + 0.03, 2.25, 2.55, 2.34, 2.4, 'liso', BLANCO);
  }
  // light blocks along the garage's left jamb
  for (let j = 0; j < 4; j++) caja(6.68, 6.74, 0.45 + j * 0.5, 0.67 + j * 0.5, 1.75, 1.97, 'liso', BLANCO);
  caja(6.55, 6.7, 0, 2.6, 1.5, 1.6, 'liso', BLANCO);

  // white downpipe at the right boundary
  caja(9.98, 10.07, 0.1, 5.2, 0.15, 0.25, 'metal', 0xe6e6e2);
  caja(9.8, 10.07, 0.08, 0.17, 0.15, 0.27, 'metal', 0xe6e6e2);

  // ---------- Rear facades and patio ----------
  for (const y of [0.95, 3.6]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.15, 14.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.5, 6.5, y, y + 1.15, 14.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 7.4, 9.2, y, y + 1.15, 7.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 10.4, 12.0, y, y + 1.15, 7.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(9.3, 10.0, 0, 2.1, 7.62, 7.7, 'liso', 0x4a3f38);

  // ---------- Rooftop: chimney ----------
  caja(3.0, 3.9, 5.2, 6.15, 4.2, 4.9, 'concreto', 0xb9ae98);
  caja(2.92, 3.98, 6.15, 6.25, 4.12, 4.98, 'concreto', 0xa1967f);
  caja(3.15, 3.4, 6.25, 6.45, 4.4, 4.7, 'concreto', 0xc7bda7);
  caja(3.5, 3.75, 6.25, 6.45, 4.4, 4.7, 'concreto', 0xc7bda7);

  // ---------- Rooftop: black water tank on its base ----------
  caja(0.3, 1.8, 5.2, 5.75, 5.0, 6.5, 'concreto', 0xaaa79f);
  const cx = 1.05, cz = 5.75, n = 12;
  const anillo = (r0, y0, r1, y1, color) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', color);
    }
  };
  anillo(0.5, 5.75, 0.62, 6.7, 0x232427);
  anillo(0.66, 6.7, 0.66, 6.78, 0x1a1b1d);
  anillo(0.62, 6.7, 0.66, 6.7, 0x1a1b1d);
  anillo(0.66, 6.78, 0.2, 6.95, 0x2b2c30);
  caja(cx - 0.2, cx + 0.2, 6.9, 7.0, cz - 0.2, cz + 0.2, 'liso', 0x1a1b1d);
}
