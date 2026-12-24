export const medidas = { ancho: 22, fondo: 32.2, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22, D = 32.2;
  const PANEL = 0xaeb2b8, JUNTA = 0x4c5056, BLANCO = 0xe9eaea, ROJO = 0xc3222b;
  const VID = 0x27332f, MARCO = 0x3b3f42, PLATA = 0xc9ccd0, MURO = 0xbfc0bd, OSCURO = 0x1d2022;
  const zG = 0.5; // glazing plane, recessed under the fascia

  // ---------- Main volumes ----------
  caja(0, W, 0, 8.1, zG, D, 'concreto', MURO);
  caja(0, W, 4.2, 8.6, 0, zG, 'liso', PANEL);
  caja(0, W, 8.6, 8.68, 0, zG + 0.05, 'metal', 0xd3d6d9);
  // side and rear parapets
  caja(0, 0.25, 8.1, 8.5, zG, D, 'concreto', MURO);
  caja(W - 0.25, W, 8.1, 8.5, zG, D, 'concreto', MURO);
  caja(0.25, W - 0.25, 8.1, 8.5, D - 0.25, D, 'concreto', MURO);
  techo(0.25, W - 0.25, zG + 0.05, D - 0.25, 8.12, 'concreto', 0x8b8d8c);

  // ---------- Fascia panel joints: 3 rows ----------
  const juntas = [0.25, 3.2, 6.2, 9.3, 12.2, 15.1, 17.8, 20.5];
  for (const x of juntas) pano('frente', x - 0.02, x + 0.02, 4.2, 8.6, -0.012, 'liso', JUNTA);
  for (const y of [5.66, 7.13]) pano('frente', 0, W, y - 0.02, y + 0.02, -0.014, 'liso', JUNTA);
  pano('frente', 0, W, 4.2, 4.27, -0.016, 'liso', 0x83878c);

  // ---------- Ground floor: plinth, columns, glazing ----------
  caja(0, 1.0, 0, 0.25, 0.3, zG, 'concreto', 0x9a9a96);
  caja(9.0, 20.1, 0, 0.25, 0.3, zG, 'concreto', 0x9a9a96);
  ventana('frente', 0.05, 1.0, 0.25, 4.2, zG, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 9.0, 12.2, 0.25, 4.2, zG, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 13.2, 19.45, 0.25, 4.2, zG, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3});
  caja(12.2, 13.2, 0, 4.2, 0.05, zG, 'liso', BLANCO);
  caja(19.45, 20.1, 0, 4.2, 0.05, zG, 'liso', BLANCO);

  // Entrance 21-41: white-framed green glass
  caja(20.1, 20.25, 0, 4.2, 0, zG, 'metal', 0xe2e5e5);
  caja(21.4, 21.6, 0, 4.2, 0, zG, 'metal', 0xe2e5e5);
  caja(20.25, 21.4, 4.0, 4.2, 0, zG, 'metal', 0xe2e5e5);
  ventana('frente', 20.25, 21.4, 0.03, 3.4, 0.4 + 0.1, {vidrio: 0x5d857a, marco: 0xdfe3e3, grosor: 0.08, nx: 2});
  ventana('frente', 20.25, 21.4, 3.4, 4.0, zG, {vidrio: 0x476459, marco: 0xdfe3e3, grosor: 0.05});
  aviso('frente', 20.45, 21.2, 3.5, 3.9, 0.42, '21-41', {fondo: 0x476459, tinta: 0xffffff});
  // start of the garage opening at the right end
  pano('frente', 21.6, W, 0, 4.2, zG - 0.02, 'liso', OSCURO);
  pano('frente', 21.6, W, 3.75, 4.2, zG - 0.03, 'liso', 0x6f7376);

  // ---------- Toyota portal ----------
  const pz = -0.5;
  caja(1.0, 2.4, 0, 5.0, pz, zG, 'liso', ROJO);
  caja(7.45, 9.0, 0, 5.0, pz, zG, 'liso', ROJO);
  caja(2.4, 7.45, 3.0, 5.0, pz - 0.06, zG, 'liso', 0xeeeff0);
  for (const y of [1.65, 3.3]) {
    pano('frente', 1.0, 2.4, y - 0.012, y + 0.012, pz - 0.01, 'liso', 0x8d161d);
    pano('frente', 7.45, 9.0, y - 0.012, y + 0.012, pz - 0.01, 'liso', 0x8d161d);
  }
  pano('frente', 8.9, 9.0, 0, 5.0, pz - 0.012, 'metal', 0xb9bcc0);
  pano('frente', 1.0, 1.1, 0, 5.0, pz - 0.012, 'metal', 0xb9bcc0);
  // recessed showroom doors
  ventana('frente', 2.4, 7.45, 0.03, 3.0, zG, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 4});
  for (const x of [4.8, 5.05]) caja(x - 0.02, x + 0.02, 0.9, 1.7, zG - 0.1, zG, 'metal', 0xd0d3d5);

  // Toyota emblem from three elliptical rings
  function anillo(cx, cy, rx, ry, g, z, col, n) {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ix = rx - g, iy = ry - g * 0.8;
      cuad(
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
        [cx + ix * Math.cos(b), cy + iy * Math.sin(b), z],
        [cx + ix * Math.cos(a), cy + iy * Math.sin(a), z],
        'metal', col);
    }
  }
  function emblema(cx, cy, s, z, col) {
    anillo(cx, cy, 0.95 * s, 0.6 * s, 0.13 * s, z, col, 32);
    anillo(cx, cy + 0.25 * s, 0.68 * s, 0.27 * s, 0.1 * s, z - 0.008, col, 28);
    anillo(cx, cy - 0.02 * s, 0.29 * s, 0.52 * s, 0.1 * s, z - 0.016, col, 28);
  }
  emblema(4.92, 4.3, 1, pz - 0.08, 0x858a90);
  aviso('frente', 3.65, 6.2, 3.12, 3.62, pz - 0.08, 'TOYOTA', {fondo: 0xeeeff0, tinta: ROJO});

  // opening hours and QR on the right red pillar
  aviso('frente', 7.75, 8.7, 2.3, 2.5, pz - 0.02, 'Sala de Ventas', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.75, 8.7, 1.8, 2.0, pz - 0.02, 'Taller de Servicio', {fondo: ROJO, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) {
    pano('frente', 7.95, 8.5, 2.08 + i * 0.07, 2.1 + i * 0.07, pz - 0.02, 'liso', 0xe8b9bb);
    pano('frente', 7.95, 8.5, 1.56 + i * 0.07, 1.58 + i * 0.07, pz - 0.02, 'liso', 0xe8b9bb);
  }
  pano('frente', 8.05, 8.4, 1.0, 1.35, pz - 0.02, 'liso', 0xf0f0f0);
  rejilla(8.08, 8.37, 1.03, 1.32, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, pz - 0.03, 'liso', ROJO);
  });

  // ---------- Fascia signs ----------
  caja(2.6, 9.6, 5.85, 7.2, -0.3, 0, 'metal', PLATA);
  pano('frente', 2.65, 9.55, 5.9, 7.15, -0.31, 'liso', 0xd5d7da);
  emblema(3.75, 6.52, 0.88, -0.33, 0x74797f);
  aviso('frente', 4.8, 9.3, 6.08, 6.98, -0.33, 'TOYOTA', {fondo: 0xd5d7da, tinta: ROJO});

  caja(16.1, 21.9, 5.72, 7.15, -0.3, 0, 'metal', PLATA);
  pano('frente', 16.15, 21.85, 5.77, 7.1, -0.31, 'liso', 0xcfd1d4);
  aviso('frente', 17.75, 20.4, 6.1, 6.8, -0.33, 'Toyonorte', {fondo: 0xcfd1d4, tinta: 0x4d5156});

  // ---------- Metal gabled roofs behind the parapet ----------
  function nave(x0, x1, z0, z1, yb, ye, yr) {
    const c = (x0 + x1) / 2, h = 0.15, col = 0x9ea3a5;
    caja(x0, x1, yb, ye, z0, z1, 'liso', 0xb4b6b5);
    for (const z of [z0, z1])
      cuad([x0, ye, z], [x1, ye, z], [c + h, yr, z], [c - h, yr, z], 'liso', 0xa9aaa5);
    cuad([x0, ye, z0], [c - h, yr, z0], [c - h, yr, z1], [x0, ye, z1], 'metal', col);
    cuad([c + h, yr, z0], [x1, ye, z0], [x1, ye, z1], [c + h, yr, z1], 'metal', col);
    techo(c - h, c + h, z0, z1, yr, 'metal', 0x858a8c);
    // translucent roof strips
    const pt = (s, t, z) => {
      const xe = s < 0 ? x0 : x1, xr = c + s * h;
      return [xe + (xr - xe) * t, ye + (yr - ye) * t + 0.03, z];
    };
    for (let k = 0; k < 4; k++) {
      const z = z0 + 3 + k * (z1 - z0 - 5) / 3.4;
      for (const s of [-1, 1])
        cuad(pt(s, 0.2, z), pt(s, 0.85, z), pt(s, 0.85, z + 1), pt(s, 0.2, z + 1), 'liso', 0xd4dad8);
    }
  }
  nave(0.8, 9.8, 4, 31.4, 8.1, 8.3, 10.2);
  nave(10.8, 21.2, 4, 31.4, 8.1, 8.3, 9.4);

  // small rooftop equipment
  caja(12.8, 13.5, 8.1, 8.95, 1.2, 1.9, 'metal', 0x6d7174);
  caja(19.0, 19.8, 8.1, 8.9, 1.4, 2.1, 'metal', 0x6d7174);

  // ---------- Side party walls: structural joints ----------
  for (let i = 1; i < 6; i++) {
    const z = i * D / 6;
    pano('izq', z - 0.03, z + 0.03, 0, 8.1, -0.01, 'liso', 0x9b9c99);
    pano('der', z - 0.03, z + 0.03, 0, 8.1, W + 0.01, 'liso', 0x9b9c99);
  }
  pano('izq', 0.5, D, 4.17, 4.23, -0.012, 'liso', 0x9b9c99);
  pano('der', 0.5, D, 4.17, 4.23, W + 0.012, 'liso', 0x9b9c99);

  // ---------- Back: workshop shutter, door and high windows ----------
  pano('fondo', 3, 8, 0, 4, D + 0.01, 'metal', 0x8f9496);
  for (let i = 1; i < 10; i++)
    pano('fondo', 3, 8, i * 0.4 - 0.015, i * 0.4 + 0.015, D + 0.02, 'liso', 0x686d70);
  pano('fondo', 10.2, 11.2, 0, 2.2, D + 0.01, 'metal', 0x6b7073);
  rejilla(1.5, 20.5, 5.2, 6.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x3a464b, marco: 0x8a8e90, nx: 3});
  }, {margenX: 0.35, margenY: 0.05});
  rejilla(13, 20.5, 1.2, 2.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x3a464b, marco: 0x8a8e90, nx: 3});
  }, {margenX: 0.35, margenY: 0.05});
}
