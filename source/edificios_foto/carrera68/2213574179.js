export const medidas = { ancho: 9.0, fondo: 13.9, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, AZUL = 0x293f86, GRIS = 0xa9a69e, LADR = 0x8a5648;
  const VID = 0x2b2a2c, MARCO = 0x3a3431, PUERTA = 0xdedfda, SOMBRA = 0x8d9091;
  const R = 11.1, TOP = 11.6, S = 2.6;

  // ---------- Massing ----------
  caja(0, 9, 0, S, 0.9, 4.7, 'liso', 0xd9d9d4);        // recessed ground floor
  caja(0, 9, S, R, 0.3, 4.7, 'liso', BLANCO);          // projecting upper floors
  caja(2, 9, 0, R, 4.7, 6.8, 'concreto', GRIS);        // beside the light well
  caja(0, 9, 0, R, 6.8, 10.5, 'concreto', GRIS);
  caja(0, 5.3, 0, R, 10.5, 12.1, 'concreto', GRIS);
  caja(0, 4, 0, R, 12.1, 13.8, 'concreto', GRIS);

  // ---------- Upper facade: relief skin ----------
  const vx = [[0.3, 2.15, 2], [2.6, 5.65, 3], [6.1, 8.6, 2]];
  const vy = [[3.85, 5.3], [6.5, 7.95], [9.15, 10.6]];
  // projecting horizontal white bands
  const bandas = [[2.95, 3.85], [5.3, 6.5], [7.95, 9.15], [10.6, R]];
  for (const [a, b] of bandas) caja(0.2, 8.76, a, b, 0.05, 0.3, 'liso', BLANCO);
  // piers between windows, a little further back
  for (const [y0, y1] of vy) {
    caja(0.2, 0.3, y0, y1, 0.12, 0.3, 'liso', BLANCO);
    caja(2.15, 2.6, y0, y1, 0.12, 0.3, 'liso', BLANCO);
    caja(5.65, 6.1, y0, y1, 0.12, 0.3, 'liso', BLANCO);
    caja(8.6, 8.76, y0, y1, 0.12, 0.3, 'liso', BLANCO);
    for (const [x0, x1, n] of vx) {
      ventana('frente', x0, x1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: n, ny: 1});
      caja(x0, x1, y0 - 0.02, y0 + 0.03, 0.03, 0.3, 'liso', 0xd2d2ce);
    }
  }
  // blue surround
  caja(0, 0.2, 2.95, R, 0.02, 0.3, 'liso', AZUL);
  caja(8.76, 9, 2.95, R, 0.02, 0.3, 'liso', AZUL);
  caja(0, 9, S, 2.95, 0, 0.3, 'liso', AZUL);
  caja(0, 9, R, TOP, 0, 0.3, 'liso', AZUL);
  // house number plate on the lower blue band
  caja(4.45, 4.8, 2.69, 2.86, -0.02, 0, 'liso', 0xcfd3da);

  // ---------- Ground floor (recessed plane z = 0.9) ----------
  const G = 0.9;
  caja(0, 0.2, 0, S, 0.3, G, 'liso', 0xd0cfca);
  caja(8.8, 9, 0, S, 0.3, G, 'liso', 0xd0cfca);
  caja(0.2, 8.8, 0, 0.12, 0.84, G, 'concreto', 0x9a9890);

  // left white louvred double door
  caja(0.4, 2.1, 0.05, 2.3, 0.84, G, 'metal', PUERTA);
  for (let i = 0; i < 2; i++) {
    const a = 0.48 + i * 0.82;
    pano('frente', a, a + 0.72, 0.2, 1.05, 0.83, 'metal', 0xcfd1cc);
    for (let k = 0; k < 7; k++)
      pano('frente', a + 0.06, a + 0.66, 1.2 + k * 0.14, 1.26 + k * 0.14, 0.83, 'liso', SOMBRA);
  }
  pano('frente', 1.24, 1.26, 0.05, 2.3, 0.825, 'liso', 0x777a7a);

  // plaque with city emblem
  caja(2.42, 3.2, 0.95, 1.95, 0.85, G, 'liso', 0xeeeeea);
  pano('frente', 2.62, 3.0, 1.38, 1.83, 0.84, 'liso', 0xd0a526);
  pano('frente', 2.71, 2.91, 1.46, 1.74, 0.83, 'liso', 0x35363a);
  pano('frente', 2.54, 3.08, 1.2, 1.26, 0.84, 'liso', 0x55565a);
  pano('frente', 2.62, 3.0, 1.09, 1.13, 0.84, 'liso', 0x77787a);

  // grey entrance door with glazed upper part
  caja(3.7, 5.6, 0.05, 2.35, 0.84, G, 'metal', 0x8d9296);
  ventana('frente', 3.8, 4.62, 1.0, 2.25, 0.84, {vidrio: 0x6d757b, marco: 0x7c8185, grosor: 0.05, saliente: 0.03});
  ventana('frente', 4.68, 5.5, 1.0, 2.25, 0.84, {vidrio: 0x6d757b, marco: 0x7c8185, grosor: 0.05, saliente: 0.03});
  pano('frente', 3.82, 4.6, 0.15, 0.9, 0.83, 'metal', 0x9ba0a3);
  pano('frente', 4.7, 5.48, 0.15, 0.9, 0.83, 'metal', 0x9ba0a3);
  caja(4.56, 4.6, 0.9, 1.2, 0.79, 0.84, 'metal', 0x444648);
  pano('frente', 4.86, 5.2, 1.5, 1.75, 0.8, 'liso', 0xe9e9e6);

  // white garage door with grille along the top
  caja(6.1, 8.5, 0.05, 2.35, 0.84, G, 'metal', 0xe9e9e5);
  pano('frente', 6.2, 8.4, 1.75, 2.25, 0.83, 'liso', 0x4a4b4c);
  for (let i = 0; i <= 14; i++) {
    const x = 6.2 + i * (2.2 - 0.05) / 14;
    pano('frente', x, x + 0.05, 1.75, 2.25, 0.82, 'metal', 0xededea);
  }
  pano('frente', 6.2, 8.4, 1.98, 2.02, 0.815, 'metal', 0xededea);
  for (let i = 1; i < 4; i++) {
    const x = 6.1 + i * 0.6;
    pano('frente', x - 0.01, x + 0.01, 0.05, 1.72, 0.83, 'liso', 0xa9aba9);
  }
  for (const y of [0.45, 1.12]) {
    pano('frente', 7.08, 7.52, y, y + 0.38, 0.825, 'liso', 0xb4b6b2);
    for (let k = 0; k < 4; k++)
      pano('frente', 7.12, 7.48, y + 0.05 + k * 0.085, y + 0.085 + k * 0.085, 0.815, 'liso', 0x808381);
  }

  // ---------- Party walls and rear ----------
  pano('izq', 0.9, 4.7, 0, S, -0.004 + 0.002, 'ladrillo', LADR);
  pano('izq', 6.8, 13.8, 0, R, -0.002, 'ladrillo', LADR);
  pano('der', 0.9, 10.5, 0, S, 9.002, 'ladrillo', LADR);
  pano('der', 4.7, 10.5, S, R, 9.002, 'ladrillo', LADR);

  const pisos = [0.95, 3.85, 6.5, 9.15];
  const op = {vidrio: 0x39424a, marco: 0xd0d0cc, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1};
  for (let i = 0; i < 4; i++) {
    const y = pisos[i];
    ventana('fondo', 0.9, 3.1, y, y + 1.35, 13.8, op);
    ventana('fondo', 4.3, 5.0, y + 0.45, y + 1.35, 12.1, {vidrio: 0x55606a, marco: 0xd0d0cc, grosor: 0.05, saliente: 0.04});
    ventana('fondo', 5.9, 8.4, y, y + 1.35, 10.5, op);
    ventana('izq', 5.1, 6.4, y, y + 1.35, 2, op);
    if (i > 0) {
      caja(0, 4, y - 1.02, y - 0.9, 13.8, 13.84, 'concreto', 0x8f8c85);
      caja(5.4, 9, y - 1.02, y - 0.9, 10.5, 10.55, 'concreto', 0x8f8c85);
    }
  }

  // ---------- Roof and parapets ----------
  const RC = 0x8c8981, PC = 0xb5b2aa;
  techo(0.15, 8.85, 0.3, 4.6, R + 0.01, 'concreto', RC);
  techo(2.1, 8.85, 4.6, 6.9, R + 0.01, 'concreto', RC);
  techo(0.15, 8.85, 6.9, 10.4, R + 0.01, 'concreto', RC);
  techo(0.15, 5.2, 10.4, 12, R + 0.01, 'concreto', RC);
  techo(0.15, 3.9, 12, 13.7, R + 0.01, 'concreto', RC);
  // front returns of the parapet are blue
  caja(0, 0.15, R, TOP, 0.3, 1.5, 'liso', AZUL);
  caja(8.85, 9, R, TOP, 0.3, 1.5, 'liso', AZUL);
  caja(0, 0.15, R, TOP, 1.5, 4.7, 'concreto', PC);
  caja(8.85, 9, R, TOP, 1.5, 10.5, 'concreto', PC);
  caja(0.15, 2.15, R, TOP, 4.55, 4.7, 'concreto', PC);
  caja(2, 2.15, R, TOP, 4.7, 6.8, 'concreto', PC);
  caja(0, 2.15, R, TOP, 6.8, 6.95, 'concreto', PC);
  caja(0, 0.15, R, TOP, 6.95, 13.8, 'concreto', PC);
  caja(5.3, 8.85, R, TOP, 10.35, 10.5, 'concreto', PC);
  caja(5.15, 5.3, R, TOP, 10.35, 12.1, 'concreto', PC);
  caja(4, 5.15, R, TOP, 11.95, 12.1, 'concreto', PC);
  caja(3.85, 4, R, TOP, 11.95, 13.8, 'concreto', PC);
  caja(0.15, 3.85, R, TOP, 13.65, 13.8, 'concreto', PC);

  // stair penthouse with thin projecting slab
  caja(2.5, 5, R, 13.0, 4.3, 7.4, 'liso', 0xcfcabd);
  caja(2.35, 5.15, 13.0, 13.14, 4.15, 7.55, 'concreto', 0x96928a);
  ventana('frente', 3.7, 4.7, 12.1, 12.75, 4.3, {vidrio: 0x434b52, marco: 0xb9b8b2, grosor: 0.05, saliente: 0.04, nx: 2});
  pano('der', 5.4, 6.3, R, 12.9, 5.01, 'metal', 0x7d8082);

  // dark-blue plastic water tanks, on low plinths
  function anillo(cx, cz, r, y) {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.push([cx + r * Math.cos(a), y, cz + r * Math.sin(a)]);
    }
    return p;
  }
  function tapa(p, col) {
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[11 - i], 'liso', col);
  }
  function tanque(cx, cz, r, h) {
    const b = R + 0.3;
    caja(cx - r * 0.85, cx + r * 0.85, R, b, cz - r * 0.85, cz + r * 0.85, 'concreto', 0x99958c);
    const niveles = [
      [r * 0.86, b, 0x222c42], [r * 0.97, b + h * 0.8, 0x222c42],
      [r * 1.04, b + h * 0.8, 0x2d3954], [r * 1.04, b + h * 0.88, 0x2d3954],
      [r * 0.6, b + h, 0x28334b]
    ];
    tapa(anillo(cx, cz, niveles[0][0], b), 0x1d2537);
    for (let k = 0; k < niveles.length - 1; k++) {
      const p = anillo(cx, cz, niveles[k][0], niveles[k][1]);
      const q = anillo(cx, cz, niveles[k + 1][0], niveles[k + 1][1]);
      for (let i = 0; i < 12; i++) {
        const j = (i + 1) % 12;
        cuad(p[i], p[j], q[j], q[i], 'liso', niveles[k + 1][2]);
      }
    }
    tapa(anillo(cx, cz, niveles[4][0], b + h), 0x303c58);
  }
  tanque(1.15, 2.2, 0.85, 1.95);
  tanque(3.1, 2.8, 0.75, 1.6);
}
