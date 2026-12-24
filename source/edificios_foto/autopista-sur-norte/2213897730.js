export const medidas = { ancho: 10, fondo: 39.8, alto: 9.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcbc9c2, NEGRO = 0x1b1b1e, PERF = 0x56565a, HUECO = 0x19191c;
  const ROJO = 0xc23a3c, AZUL = 0x1f2f73, AMARILLO = 0xf2d21f, LADR = 0xb0694a;
  const P = 0.3;      // main facade plane
  const H = 8.7;      // side wall height
  const HF = 9.5;     // facade height

  // oblique right wall (follows the lot, slightly inside it)
  const R = z => (z < 32.3 ? 8.6 + 1.4 * (z - 0.3) / 32 : 10) - 0.06;
  const B = x => 39.4 + 0.03 * x;
  const lado = (z0, z1, y0, y1, off, mat, col) =>
    cuad([R(z0) + off, y0, z0], [R(z1) + off, y0, z1], [R(z1) + off, y1, z1], [R(z0) + off, y1, z0], mat, col);
  const hash = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- massing ----------
  caja(0.05, 8.4, 0, 7.9, 0.66, 39.3, 'concreto', BLANCO);
  lado(0.6, 32.3, 0, H, 0, 'concreto', BLANCO);
  lado(32.3, B(10), 0, H, 0, 'concreto', BLANCO);
  pano('izq', 0.6, 39.4, 0, H, 0, 'concreto', 0xb9b6ae);
  cuad([0, 0, B(0)], [R(39), 0, B(10)], [R(39), H, B(10)], [0, H, B(0)], 'concreto', 0xbdbab2);

  // parapets: inner faces and copings
  const t = 0.2, COP = 0x8f8b81;
  pano('der', 0.6, 39.3, 7.8, H, t, 'concreto', 0xa9a69d);
  techo(0, t, 0.6, 39.4, H, 'concreto', COP);
  const tramos = [[0.6, 32.3], [32.3, B(10)]];
  for (const [a, b] of tramos) {
    lado(a, b, 7.8, H, -t, 'concreto', 0xa9a69d);
    cuad([R(a) - t, H, a], [R(a) + 0.03, H, a], [R(b) + 0.03, H, b], [R(b) - t, H, b], 'concreto', COP);
    lado(a, b, H - 0.13, H, 0.03, 'concreto', COP);
  }
  cuad([0, 7.8, B(0) - t], [9.94, 7.8, B(10) - t], [9.94, H, B(10) - t], [0, H, B(0) - t], 'concreto', 0xa9a69d);
  cuad([0, H, B(0) - t], [9.94, H, B(10) - t], [9.94, H, B(10)], [0, H, B(0)], 'concreto', COP);

  // low metal roof hidden behind the parapets
  const cub = 0x9a9c9b, rx = 4.6, ye = 8.0, yr = 8.55;
  cuad([t, ye, 0.6], [rx, yr, 0.6], [rx, yr, 39.4], [t, ye, 39.25], 'metal', cub);
  cuad([rx, yr, 0.6], [R(0.6) - t, ye, 0.6], [R(32.3) - t, ye, 32.3], [rx, yr, 32.3], 'metal', cub);
  cuad([rx, yr, 32.3], [9.74, ye, 32.3], [9.74, ye, 39.45], [rx, yr, 39.4], 'metal', cub);
  caja(rx - 0.15, rx + 0.15, yr - 0.08, yr + 0.05, 0.6, 39.3, 'metal', 0x858786);
  for (let i = 0; i < 5; i++) {
    const z = 5 + i * 7;
    cuad([1.0, 8.13, z], [4.0, 8.5, z], [4.0, 8.5, z + 1], [1.0, 8.13, z + 1], 'liso', 0xd3dbd8);
  }

  // ---------- main facade ----------
  caja(0, 8.6, 7.1, HF, P, 0.65, 'liso', NEGRO);
  caja(0, 8.6, HF, 9.55, P, 0.67, 'metal', 0x2b2b2e);
  for (let i = 1; i < 7; i++) pano('frente', i * 8.6 / 7 - 0.01, i * 8.6 / 7 + 0.01, 7.1, HF, P - 0.006, 'liso', 0x121214);
  caja(0, 8.6, 4.5, 7.1, P, 0.7, 'liso', PERF);
  caja(0, 0.75, 0, 4.5, P, 0.7, 'liso', PERF);
  caja(7.75, 8.6, 0, 4.5, P, 0.7, 'liso', PERF);
  pano('frente', 0, 8.6, 7.06, 7.12, P - 0.012, 'metal', 0x2a2a2d);

  // perforated cladding
  let n = 0;
  const punto = (x, y) => {
    n++;
    const r = 0.035 + 0.05 * hash(n), a = hash(n + 500) * 1.57;
    const cx = x + (hash(n + 1000) - 0.5) * 0.07, cy = y + (hash(n + 2000) - 0.5) * 0.07;
    const c = Math.cos(a) * r, s = Math.sin(a) * r, z = P - 0.008;
    cuad([cx + c, cy + s, z], [cx - s, cy + c, z], [cx - c, cy - s, z], [cx + s, cy - c, z], 'liso', HUECO);
  };
  const campo = (x0, x1, y0, y1) => {
    const nx = Math.round((x1 - x0) / 0.175), ny = Math.round((y1 - y0) / 0.175);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = x0 + (i + 0.5) * (x1 - x0) / nx, y = y0 + (j + 0.5) * (y1 - y0) / ny;
      if (x > 0.3 && x < 3.5 && y > 4.9 && y < 6.1) continue;
      if (x > 4.9 && x < 7.8 && y > 5.35 && y < 5.82) continue;
      punto(x, y);
    }
  };
  campo(0.05, 8.55, 4.85, 7.03);
  campo(0.04, 0.72, 0.05, 4.5);
  campo(7.78, 8.56, 0.05, 4.5);

  // RIMAX light box
  caja(0.3, 3.5, 4.92, 6.08, 0.08, P, 'liso', 0xe8e6e2);
  pano('frente', 0.35, 3.45, 4.97, 6.03, 0.072, 'liso', 0xc4262e);
  pano('frente', 0.4, 3.4, 5.02, 5.98, 0.064, 'liso', 0xf0eeea);
  aviso('frente', 0.46, 3.34, 5.08, 5.92, 0.055, 'RIMAX', {fondo: AZUL, tinta: AMARILLO});

  // HOGAR EN VIVO lettering
  aviso('frente', 4.9, 7.8, 5.35, 5.82, P - 0.03, 'HOGAR EN VIVO', {fondo: 0x3d3d40, tinta: 0xf4f4f2});

  // blue band with yellow section
  caja(0.45, 7.95, 4.5, 4.8, 0.14, P + 0.05, 'liso', AZUL);
  pano('frente', 1.55, 2.75, 4.5, 4.8, 0.13, 'liso', AMARILLO);

  // small cameras
  caja(3.3, 3.42, 6.98, 7.1, 0.1, P, 'liso', 0xd8d8d6);
  caja(8.25, 8.37, 6.0, 6.1, 0.1, P, 'liso', 0xd8d8d6);

  // printed banner above the shopfront
  const pb = 0.45;
  caja(0.75, 7.75, 2.92, 4.5, pb, 0.7, 'liso', 0xd3c9cb);
  aviso('frente', 0.95, 2.45, 4.02, 4.28, pb - 0.01, 'RINCONES MÁGICOS', {fondo: 0x27509a, tinta: 0xffffff});
  aviso('frente', 0.95, 2.6, 3.66, 3.99, pb - 0.01, 'PARA JUGAR', {fondo: 0xd3c9cb, tinta: 0xcf3350});
  aviso('frente', 0.95, 2.6, 3.32, 3.65, pb - 0.01, 'Y APRENDER', {fondo: 0xd3c9cb, tinta: 0xcf3350});
  pano('frente', 2.8, 5.35, 3.0, 4.42, pb - 0.006, 'liso', 0xbfa99c);
  pano('frente', 2.8, 5.35, 3.0, 3.3, pb - 0.01, 'liso', 0xa98d7c);
  const mueble = (x, w, y, h, c1, c2) => {
    for (let k = 0; k < 4; k++)
      pano('frente', x, x + w, y + k * h / 4 + 0.015, y + (k + 1) * h / 4 - 0.015, pb - 0.016, 'liso', k % 2 ? c1 : c2);
  };
  mueble(2.95, 0.5, 3.25, 0.95, 0xb52d58, 0xa3264c);
  mueble(3.65, 0.35, 3.35, 0.6, 0xf0eeee, 0xc94773);
  mueble(4.55, 0.55, 3.15, 0.95, 0x4aa7a9, 0xe9e6e6);
  pano('frente', 4.1, 4.45, 3.5, 3.56, pb - 0.016, 'liso', 0xf0eeee);
  pano('frente', 4.12, 4.16, 3.2, 3.5, pb - 0.016, 'liso', 0xf0eeee);
  pano('frente', 4.39, 4.43, 3.2, 3.5, pb - 0.016, 'liso', 0xf0eeee);
  pano('frente', 5.5, 7.75, 3.42, 4.16, pb - 0.008, 'liso', 0xd43a68);
  aviso('frente', 5.58, 7.68, 3.77, 4.1, pb - 0.016, 'ENTRA Y DESCUBRE', {fondo: 0xd43a68, tinta: 0xffffff});
  aviso('frente', 5.58, 7.68, 3.5, 3.73, pb - 0.016, 'SOLUCIONES PARA ESTUDIAR', {fondo: 0xd43a68, tinta: 0xffffff});

  // recessed glass shopfront
  caja(0.75, 7.75, 0, 0.12, 0.42, 0.7, 'concreto', 0x77756f);
  const ej = [0.75, 1.95, 3.2, 5.05, 6.4, 7.75];
  for (let i = 0; i < 5; i++)
    ventana('frente', ej[i], ej[i + 1], 0.12, 2.92, 0.62, {vidrio: 0x4d5a5e, marco: 0x8d9192, grosor: 0.04, saliente: 0.05});
  pano('frente', 4.11, 4.14, 0.14, 2.9, 0.605, 'metal', 0x9a9e9f);
  for (const x of [3.98, 4.24]) caja(x, x + 0.04, 0.9, 1.6, 0.55, 0.64, 'metal', 0xc4c6c6);
  aviso('frente', 4.45, 4.75, 1.5, 1.72, 0.6, 'ABIERTO', {fondo: 0xe8e8e6, tinta: 0xb83040});

  // ---------- right side wall ----------
  // bricked-up openings and concrete frame
  lado(0.7, 3.9, 0, 4.8, 0.012, 'ladrillo', LADR);
  lado(4.5, 8.8, 0, 4.8, 0.012, 'ladrillo', LADR);
  lado(0.66, 8.95, 4.8, 4.95, 0.03, 'concreto', 0xd6d3cb);
  lado(3.95, 4.45, 0, 4.8, 0.03, 'concreto', 0xd6d3cb);
  lado(4.16, 4.24, 0, 4.9, 0.045, 'liso', 0xb4b1a8);

  // big red sign
  lado(0.62, 5.0, 5.0, 8.5, 0.04, 'liso', ROJO);
  lado(1.55, 4.0, 6.6, 8.5, 0.048, 'liso', 0x3a393d);
  const w = z => R(z) + 0.048;
  cuad([w(1.1), 6.62, 1.1], [w(4.5), 6.62, 4.5], [w(2.8), 5.78, 2.8], [w(2.8), 5.78, 2.8 - 0.01], 'liso', 0x3a393d);
  aviso('der', 1.7, 3.85, 7.72, 8.3, R(3.85) + 0.06, 'AQUÍ ES', {fondo: 0x3a393d, tinta: 0xf2f0ee});
  lado(1.72, 3.88, 7.0, 7.66, 0.052, 'liso', AMARILLO);
  aviso('der', 1.79, 3.81, 7.06, 7.6, R(3.81) + 0.065, 'RIMAX', {fondo: 0x2b2b30, tinta: AMARILLO});
  aviso('der', 1.65, 3.92, 6.64, 6.94, R(3.92) + 0.06, 'HOGAR EN VIVO', {fondo: 0x3a393d, tinta: 0xf2f0ee});
  aviso('der', 1.4, 4.2, 5.44, 5.76, R(4.2) + 0.055, 'ENTRA Y VIVE', {fondo: ROJO, tinta: 0xf7eeee});
  aviso('der', 1.2, 4.4, 5.1, 5.42, R(4.4) + 0.055, 'LA EXPERIENCIA', {fondo: ROJO, tinta: 0xf7eeee});

  // weathering under the coping and faint panel joints
  for (let i = 0; i < 46; i++) {
    const z = 5.2 + i * 0.73 + hash(i + 60) * 0.4;
    const h = 0.12 + 0.55 * hash(i + 90) * hash(i + 130) + (i < 5 ? 0.35 : 0);
    lado(z, z + 0.15 + 0.4 * hash(i + 30), H - 0.13 - h, H - 0.13, 0.008, 'concreto', i % 3 ? 0xaaa79e : 0x98958b);
  }
  for (let i = 0; i < 6; i++) {
    const z = 9.0 + i * 4.8;
    lado(z, z + 0.05, 0, H - 0.13, 0.01, 'concreto', 0xb7b4ab);
  }
  // cable run with small brackets
  lado(5.2, 36, 4.98, 5.01, 0.02, 'liso', 0x77756f);
  for (let i = 0; i < 9; i++) {
    const z = 9.5 + i * 2.8;
    lado(z, z + 0.14, 4.94, 5.12, 0.03, 'liso', 0x55534e);
  }

  // ---------- back ----------
  for (const x of [1.6, 6.4])
    ventana('fondo', x, x + 1.8, 5.2, 6.3, B(x + 1.8), {vidrio: 0x55636a, marco: 0x6f7273, nx: 3});
  caja(3.9, 6.1, 0, 2.6, 39.3, 39.62, 'metal', 0x6d7274);
}
