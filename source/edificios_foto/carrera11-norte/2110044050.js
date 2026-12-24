export const medidas = { ancho: 10, fondo: 21.6, alto: 3.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f6a55, LAD2 = 0x7d5b4a, GRIS = 0xa39f94, GRIS2 = 0x7f7b72;
  const AZUL = 0x3f5fc0, AZUL2 = 0x2f4aa0, LAMINA = 0xa9aca3, OSC = 0x25262a, CONC = 0x99938a;
  const H = 2.6, ZR = 10.5;
  // ---------- Volumes ----------
  caja(0.02, 4.42, 0, H, 0.12, 21.45, 'ladrillo', LAD);
  caja(4.42, 8.86, 0, H, 2.8, 21.45, 'ladrillo', LAD);
  caja(8.86, 9.86, 0, H, 2.8, 6.55, 'ladrillo', LAD);
  // right front wall, around a recessed dark bay
  caja(4.42, 7.4, 0, H, 1.65, 2.8, 'ladrillo', LAD);
  caja(9.55, 9.86, 0, H, 1.65, 2.8, 'ladrillo', LAD);
  caja(7.4, 9.55, 2.2, H, 1.65, 2.8, 'metal', 0x4a4a4a);

  // ---------- Roof profiles ----------
  const yl = z => z <= ZR ? 2.76 + (z + 0.15) * 0.74 / 10.65 : 3.5 - (z - ZR) * 0.74 / 11;
  const yr = z => z <= ZR ? 2.92 + (z - 1.45) * 0.78 / 9.05 : 3.7 - (z - ZR) * 0.85 / 11;
  const lado = (x, f, z0, z1, mat, col) =>
    cuad([x, H - 0.02, z0], [x, H - 0.02, z1], [x, f(z1), z1], [x, f(z0), z0], mat, col);

  // gable infills
  lado(0.02, yl, 0.12, ZR, 'ladrillo', LAD);
  lado(0.02, yl, ZR, 21.45, 'ladrillo', LAD);
  lado(4.42, yl, 0.12, 1.65, 'ladrillo', LAD);
  lado(4.42, yr, 1.65, ZR, 'metal', LAMINA);
  lado(4.42, yr, ZR, 21.45, 'metal', LAMINA);
  lado(9.86, yr, 1.65, 6.55, 'ladrillo', LAD);
  lado(8.86, yr, 6.55, ZR, 'ladrillo', LAD);
  lado(8.86, yr, ZR, 21.45, 'ladrillo', LAD);
  pano('frente', 0.02, 4.42, H - 0.02, yl(0.12), 0.12, 'metal', LAMINA);
  pano('frente', 4.42, 9.86, H - 0.02, yr(1.65), 1.65, 'metal', LAMINA);
  pano('fondo', 0.02, 4.42, H - 0.02, yl(21.45), 21.45, 'ladrillo', LAD);
  pano('fondo', 4.42, 8.86, H - 0.02, yr(21.45), 21.45, 'ladrillo', LAD);
  pano('fondo', 8.86, 9.86, H - 0.02, yr(6.55), 6.55, 'ladrillo', LAD);

  // corrugated sheets, folded geometry
  const chapa = (x0, x1, n, f, z0, z1, mat, c1, c2) => {
    const w = (x1 - x0) / n, r = 0.05;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const p = f(z0), q = f(z1);
      cuad([a, p, z0], [m, p + r, z0], [m, q + r, z1], [a, q, z1], mat, c1);
      cuad([m, p + r, z0], [b, p, z0], [b, q, z1], [m, q + r, z1], mat, c2);
    }
  };
  chapa(0, 4.45, 18, yl, -0.15, ZR, 'concreto', GRIS, GRIS2);
  chapa(0, 4.45, 18, yl, ZR, 21.5, 'concreto', GRIS, GRIS2);
  chapa(4.4, 8.88, 18, yr, 1.45, ZR, 'metal', AZUL, AZUL2);
  chapa(4.4, 8.88, 18, yr, ZR, 21.45, 'metal', AZUL, AZUL2);
  chapa(8.88, 9.9, 4, yr, 1.45, 6.55, 'metal', AZUL, AZUL2);
  // ridge caps
  caja(0, 4.45, 3.47, 3.58, ZR - 0.15, ZR + 0.15, 'concreto', GRIS2);
  caja(4.4, 8.88, 3.67, 3.78, ZR - 0.15, ZR + 0.15, 'metal', AZUL2);
  // eave beams
  caja(0.02, 4.42, 2.62, 2.74, -0.08, 0.14, 'metal', 0x5c5750);
  caja(4.45, 9.86, 2.78, 2.9, 1.52, 1.67, 'metal', 0x5c5750);

  // ---------- Left front ----------
  // pale sheet band under the eave
  caja(0.02, 4.42, 2.08, 2.62, 0.06, 0.13, 'metal', LAMINA);
  for (let i = 0; i <= 11; i++) {
    const x = 0.04 + i * 0.39;
    caja(x, x + 0.04, 2.08, 2.62, 0.03, 0.07, 'metal', 0x85887f);
  }
  // concrete footing and piers
  caja(0.02, 4.42, 0, 0.22, 0.07, 0.13, 'concreto', CONC);
  caja(0.02, 0.24, 0, 2.08, 0.06, 0.13, 'concreto', CONC);
  caja(4.2, 4.42, 0, 2.08, 0.06, 0.13, 'concreto', CONC);
  ventana('frente', 0.5, 1.6, 1.15, 1.95, 0.12, {vidrio: 0x3c464c, marco: 0x55534e, nx: 3, ny: 1});
  ventana('frente', 2.95, 4.0, 1.15, 1.95, 0.12, {vidrio: 0x3c464c, marco: 0x55534e, nx: 3, ny: 1});

  // ---------- Graffiti: outlined block letters ----------
  const trazo = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const letras = [
    [[0, 0.2, 0.2, 0], [0.2, 0, 0.8, 0], [0.8, 0, 1, 0.3], [1, 0.3, 0.9, 0.9], [0.9, 0.9, 0.3, 1], [0.3, 1, 0, 0.7], [0, 0.7, 0, 0.2]],
    [[0, 1, 0.1, 0.2], [0.1, 0.2, 0.5, 0], [0.5, 0, 0.9, 0.2], [0.9, 0.2, 1, 1]],
    [[0, 0, 0.1, 1], [0.1, 1, 0.9, 0.1], [0.9, 0.1, 1, 1]],
    [[1, 1, 0.1, 0.9], [0.1, 0.9, 0, 0.1], [0, 0.1, 1, 0], [0.05, 0.5, 0.8, 0.55]]
  ];
  const graf = (x, y, w, h, z, k) => {
    for (const s of letras[k]) {
      trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, 0.15, z, 0xc9c6bf);
      trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, 0.07, z - 0.01, 0x24242a);
    }
  };
  for (let i = 0; i < 4; i++) graf(0.42 + i * 0.95, 0.36, 0.7, 0.55, 0.105, i);
  for (let i = 0; i < 3; i++) graf(4.75 + i * 0.52, 0.4, 0.38, 0.6, 1.635, i);

  // ---------- Right front, set back ----------
  caja(4.42, 7.4, 0, 0.22, 1.6, 1.66, 'concreto', CONC);
  caja(7.2, 7.42, 0, H, 1.59, 1.67, 'concreto', CONC);
  caja(9.55, 9.86, 0, H, 1.61, 1.67, 'concreto', CONC);
  ventana('frente', 4.75, 6.05, 1.25, 2.15, 1.65, {vidrio: 0x3c464c, marco: 0x55534e, nx: 3, ny: 1});
  // metal door
  caja(6.25, 7.1, 0, 2.1, 1.6, 1.66, 'metal', 0x4c5a68);
  caja(6.33, 7.02, 0.12, 0.98, 1.57, 1.61, 'metal', 0x5d6c7a);
  caja(6.33, 7.02, 1.1, 1.98, 1.57, 1.61, 'metal', 0x5d6c7a);
  caja(6.95, 7.0, 1.0, 1.08, 1.54, 1.61, 'metal', 0xb0b0aa);
  // recessed dark bay
  pano('frente', 7.4, 9.55, 0, 2.2, 2.78, 'liso', OSC);
  ventana('frente', 7.65, 8.5, 0.95, 1.95, 2.77, {vidrio: 0x30383d, marco: 0x3b3b3b, nx: 2, ny: 1});
  caja(8.65, 9.4, 0, 2.05, 2.71, 2.79, 'metal', 0x3d4348);
  // dark tarpaulin valance over the bay
  inclinado(7.4, 9.55, 2.1, 1.56, 2.6, 1.64, 'liso', 0x2b2d33);
  caja(7.4, 9.55, 2.08, 2.22, 1.56, 1.67, 'liso', 0x2b2d33);

  // ---------- Sides ----------
  for (let i = 0; i <= 6; i++) {
    const z = 0.2 + i * 3.48;
    caja(0, 0.05, 0, H, z, z + 0.25, 'concreto', CONC);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 6.7 + i * 3.6;
    caja(8.84, 8.89, 0, H, z, z + 0.25, 'concreto', CONC);
  }
  caja(9.84, 9.89, 0, H, 3.9, 4.15, 'concreto', CONC);
  caja(0, 0.05, 2.42, 2.6, 0.12, 21.45, 'concreto', CONC);
  caja(8.84, 8.89, 2.42, 2.6, 6.55, 21.45, 'concreto', CONC);
  for (let i = 0; i < 3; i++) {
    const z = 8.0 + i * 3.6;
    ventana('der', z, z + 1.3, 1.5, 2.2, 8.86, {vidrio: 0x3c464c, marco: 0x55534e, saliente: 0.03, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  ventana('fondo', 0.8, 2.0, 1.2, 2.1, 21.45, {vidrio: 0x3c464c, marco: 0x55534e, nx: 2, ny: 1});
  ventana('fondo', 6.6, 7.8, 1.2, 2.1, 21.45, {vidrio: 0x3c464c, marco: 0x55534e, nx: 2, ny: 1});
  caja(3.4, 4.3, 0, 2.1, 21.42, 21.5, 'metal', 0x4c5a68);
  pano('fondo', 4.42, 8.86, 0, 0.22, 21.47, 'concreto', LAD2);
}
