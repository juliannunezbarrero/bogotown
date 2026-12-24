export const medidas = { ancho: 14.9, fondo: 22.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.75;
  const BEIGE = 0xc3b18c, BANDA = 0xcdbd98, PIER = 0xb9a680, OSC = 0x4a453d;
  const PIEDRA = 0x686256, LOSA = 0xa89c83, BLANCO = 0xdcdcd5, MURO = 0xb8ad98;
  const VERDE = 0x4f6536, HR = 11.2, HP = 11.6;

  // ---------- Massing ----------
  caja(0, W, 2.6, HR, 0, 9.3, 'liso', BEIGE);
  caja(0, W, 0, 2.6, 0.55, 9.3, 'liso', BEIGE);
  caja(0, 12.2, 0, HR, 9.3, 11.7, 'liso', MURO);
  caja(0, 14.7, 0, HR, 11.7, 18.2, 'liso', MURO);
  caja(0, 3.3, 0, HR, 18.2, 22.45, 'liso', MURO);
  caja(7.8, 14.65, 0, HR, 18.2, 22.65, 'liso', MURO);

  // Ground floor piers beside the recess
  caja(0, 0.22, 0, 2.6, 0, 0.55, 'liso', PIER);
  caja(7.2, 7.7, 0, 2.6, 0, 0.55, 'liso', PIER);
  caja(W - 0.22, W, 0, 2.6, 0, 0.55, 'liso', PIER);

  // ---------- Roof ----------
  const ROOF = 0x77736a, yr = HR + 0.02;
  techo(0, W, 0, 9.3, yr, 'concreto', ROOF);
  techo(0, 12.2, 9.3, 11.7, yr, 'concreto', ROOF);
  techo(0, 14.7, 11.7, 18.2, yr, 'concreto', ROOF);
  techo(0, 3.3, 18.2, 22.45, yr, 'concreto', ROOF);
  techo(7.8, 14.65, 18.2, 22.65, yr, 'concreto', ROOF);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, HR, HP, z0, z1, 'liso', MURO);
  caja(0, W, HR, HP, 0, 0.2, 'liso', BANDA);
  pret(0, 0.18, 0.2, 22.45);
  pret(W - 0.18, W, 0.2, 9.3);
  pret(12.2, W - 0.18, 9.12, 9.3);
  pret(12.02, 12.2, 9.12, 11.88);
  pret(12.2, 14.7, 11.7, 11.88);
  pret(14.47, 14.65, 11.88, 22.65);
  pret(0.18, 3.3, 22.27, 22.45);
  pret(3.12, 3.3, 18.02, 22.27);
  pret(3.3, 7.98, 18.02, 18.2);
  pret(7.8, 7.98, 18.2, 22.65);
  pret(7.98, 14.47, 22.47, 22.65);
  // Dark projecting roof edge
  caja(0, W, HP, 11.75, -0.28, 0.28, 'liso', OSC);

  // Water tank block
  caja(4.0, 5.6, HR, 12.25, 2.2, 3.8, 'concreto', 0x6b655b);
  caja(3.9, 5.7, 12.25, 12.35, 2.1, 3.9, 'concreto', 0x55514a);
  // Stair head at the rear
  caja(8.6, 11.4, HR, 12.9, 13, 16.2, 'liso', MURO);
  caja(8.5, 11.5, 12.9, 13.02, 12.9, 16.3, 'concreto', 0x6b655b);
  pano('izq', 14, 14.9, HR + 0.05, 12.7, 8.58, 'metal', 0x6f7170);

  // Antennas
  const GR = 0x8d9092;
  const mastil = (x, z, y0, y1) => caja(x - 0.025, x + 0.025, y0, y1, z - 0.025, z + 0.025, 'metal', GR);
  mastil(7.3, 1.5, HR, 15.15);
  caja(7.27, 7.85, 15.0, 15.04, 1.48, 1.52, 'metal', GR);
  const yagi = (x, z, y0, y1, l) => {
    mastil(x, z, y0, y1);
    caja(x - l, x + l, y1 - 0.12, y1 - 0.08, z - 0.02, z + 0.02, 'metal', GR);
    for (let k = -2; k <= 2; k++) {
      const c = x + k * l * 0.45;
      caja(c - 0.012, c + 0.012, y1 - 0.3, y1 + 0.08, z - 0.015, z + 0.015, 'metal', GR);
    }
  };
  yagi(4.4, 2.7, 12.35, 13.5, 0.6);
  yagi(5.1, 3.2, 12.35, 13.2, 0.55);
  yagi(1.0, 2.0, HR, 12.7, 0.4);

  // ---------- Main facade ----------
  // Projecting piers and horizontal bands leave the ribbon windows recessed
  caja(0, 0.28, 2.75, HP, -0.14, 0, 'liso', PIER);
  caja(7.2, 7.7, 2.75, HP, -0.14, 0, 'liso', PIER);
  caja(W - 0.28, W, 2.75, HP, -0.14, 0, 'liso', PIER);
  const bandas = [[2.75, 3.5], [5.5, 6.4], [8.35, 9.15], [10.98, HP]];
  const bays = [[0.28, 7.2], [7.7, W - 0.28]];
  for (const [y0, y1] of bandas)
    for (const [a, b] of bays)
      caja(a, b, y0, y1, -0.11, 0, 'liso', BANDA);
  // Vertical joints of the panelled bands
  for (const [y0, y1] of bandas)
    for (const [a, b] of bays)
      for (let k = 1; k < 5; k++) {
        const x = a + (b - a) * k / 5;
        pano('frente', x - 0.012, x + 0.012, y0, y1, -0.115, 'liso', 0x9f906f);
      }

  // Ribbon windows: tall panes below, clerestory row above
  const ritmoI = [0, 0.13, 0.3, 0.42, 0.64, 0.8, 1];
  const ritmoD = [0, 0.18, 0.34, 0.43, 0.67, 0.82, 1];
  const pisos = [[3.5, 5.5], [6.4, 8.35], [9.15, 10.98]];
  pisos.forEach(([y0, y1], f) => {
    bays.forEach(([a, b], s) => {
      const r = s ? ritmoD : ritmoI, L = b - a, ym = y1 - 0.5;
      const oscuro = s === 1 && f === 2;
      for (let i = 0; i < r.length - 1; i++) {
        const x0 = a + L * r[i], x1 = a + L * r[i + 1];
        let v = oscuro ? 0x4b4a4b : ((i + f) % 3 === 1 ? 0x969b9b : 0xa9adab);
        if (s === 1 && f === 0) v = i < 3 ? 0x7d9791 : 0x929b98;
        const reja = s === 1 && f === 0 && i > 3;
        ventana('frente', x0, x1, y0, ym, 0, {
          vidrio: v, marco: BLANCO, grosor: 0.05, saliente: 0.06,
          nx: reja ? 5 : 1, ny: reja ? 6 : 1
        });
        ventana('frente', x0, x1, ym, y1, 0, {
          vidrio: oscuro ? 0x5d6164 : 0x7f888b, marco: BLANCO, grosor: 0.05, saliente: 0.06
        });
      }
      // Sill
      caja(a, b, y0 - 0.06, y0, -0.17, 0, 'liso', 0xd6c9a8);
    });
  });

  // Central stone planters
  const jard = [[2.95, 3.35, 3.1, 11.8], [5.75, 6.2, 3.6, 11.6], [8.5, 8.98, 3.6, 11.5]];
  jard.forEach(([y0, y1, a, b], f) => {
    caja(a, b, y0, y1, -0.75, 0, 'concreto', PIEDRA);
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0, -0.82, 0, 'concreto', LOSA);
    pano('frente', a, b, (y0 + y1) / 2 - 0.012, (y0 + y1) / 2 + 0.012, -0.755, 'liso', 0x48443c);
    for (let k = 0; k < 15; k++) {
      const x = a + 0.2 + k * (b - a - 0.75) / 14;
      const h = 0.06 + ((k * 7 + f * 5) % 6) * 0.035;
      caja(x, x + 0.38, y1, y1 + h, -0.65, -0.25, 'liso', k % 3 ? VERDE : 0x6b6f43);
    }
  });
  // Larger plants
  caja(8.4, 9.7, 8.98, 9.55, -0.65, -0.2, 'liso', VERDE);
  caja(8.7, 9.4, 9.55, 9.85, -0.55, -0.25, 'liso', 0x5a713d);
  caja(4.0, 5.1, 6.2, 6.5, -0.6, -0.2, 'liso', 0x65703f);
  caja(9.6, 10.8, 3.35, 3.6, -0.6, -0.2, 'liso', 0x59693b);

  // Slab over the ground floor
  caja(0, W, 2.55, 2.75, -0.45, 0.1, 'concreto', LOSA);

  // ---------- Ground floor ----------
  const g = 0.55;
  // Shop 1
  caja(0.22, 2.55, 2.1, 2.55, g - 0.12, g, 'liso', 0x37363a);
  pano('frente', 0.9, 2.3, 2.17, 2.48, g - 0.13, 'liso', 0x8c3a35);
  ventana('frente', 0.22, 1.1, 0, 2.1, g, {vidrio: 0x26282b, marco: 0x55565a, ny: 2});
  ventana('frente', 1.1, 2.55, 0.35, 2.1, g, {vidrio: 0x3b4a5a, marco: 0x55565a, nx: 2, ny: 2});
  caja(1.1, 2.55, 0, 0.35, g - 0.08, g, 'liso', 0x5a4f4b);
  caja(2.55, 2.8, 0, 2.55, g - 0.2, g, 'liso', PIER);
  // Shop 2
  caja(2.8, 5.45, 2.1, 2.55, g - 0.12, g, 'liso', 0x6c7a78);
  pano('frente', 3.0, 5.2, 2.17, 2.48, g - 0.13, 'liso', 0xb9bfb8);
  ventana('frente', 2.8, 4.15, 0.75, 2.1, g, {vidrio: 0x5f6f6c, marco: 0x8b8d8b, nx: 2, ny: 3});
  caja(2.8, 4.15, 0, 0.75, g - 0.15, g, 'liso', 0x7c4a40);
  ventana('frente', 4.15, 5.45, 0, 2.1, g, {vidrio: 0x1e2022, marco: 0x55565a, nx: 2});
  // Tiled strip and white entrance
  caja(5.45, 6.0, 0, 2.55, g - 0.1, g, 'liso', 0x8c8a80);
  for (let k = 1; k < 6; k++)
    pano('frente', 5.45, 6.0, k * 0.42, k * 0.42 + 0.02, g - 0.105, 'liso', 0x65635c);
  caja(6.0, 7.2, 0, 2.55, g - 0.08, g, 'liso', 0xd5d3cb);
  pano('frente', 6.2, 7.05, 0.03, 2.1, g - 0.09, 'metal', 0xe2e1da);
  pano('frente', 6.61, 6.63, 0.03, 2.1, g - 0.1, 'liso', 0x8e8d87);
  caja(6.68, 6.73, 0.95, 1.2, g - 0.15, g - 0.08, 'metal', 0x6a6a68);

  // Five gridded shop windows between white posts
  const c0 = 7.7, c1 = 13.45, paso = (c1 - c0) / 5;
  caja(c0, c1, 0, 0.2, g - 0.14, g, 'liso', 0xbdb7a6);
  caja(c0, c1, 2.3, 2.55, g - 0.14, g, 'liso', 0xd9d6cb);
  for (let i = 0; i < 5; i++) {
    const a = c0 + i * paso;
    ventana('frente', a + 0.12, a + paso - 0.12, 0.2, 2.3, g, {
      vidrio: 0x4c5148, marco: 0xc9c7b4, grosor: 0.05, saliente: 0.05, nx: 4, ny: 7
    });
  }
  for (let i = 0; i <= 5; i++) {
    const x = c0 + i * paso;
    caja(Math.max(c0, x - 0.12), Math.min(c1, x + 0.12), 0, 2.55, g - 0.2, g, 'liso', 0xe0ded5);
  }
  // Residential door on the right
  ventana('frente', 13.55, 14.45, 0, 2.2, g, {vidrio: 0x55585a, marco: 0xa9a28f, nx: 3, ny: 5});

  // ---------- Rear and light well ----------
  const nivel = [0.9, 3.7, 6.55, 9.3];
  nivel.forEach((y, f) => {
    const o = {vidrio: 0x77828a, marco: 0xc9c9c2, nx: 2};
    const o3 = {vidrio: 0x77828a, marco: 0xc9c9c2, nx: 3};
    ventana('fondo', 0.7, 2.6, y, y + 1.4, 22.45, o);
    if (f) ventana('fondo', 4.3, 6.9, y, y + 1.4, 18.2, o3);
    ventana('fondo', 8.5, 10.7, y, y + 1.4, 22.65, o3);
    ventana('fondo', 11.7, 13.9, y, y + 1.4, 22.65, o3);
    ventana('der', 19.4, 21.2, y, y + 1.4, 3.3, o);
    ventana('izq', 19.4, 21.2, y, y + 1.4, 7.8, o);
    ventana('der', 9.9, 11.1, y, y + 1.3, 12.2, o);
  });
  // Rear courtyard door
  pano('fondo', 5.1, 6.1, 0, 2.1, 18.22, 'metal', 0x6d6f6e);
  // Slab lines on the rear
  for (const y of [2.7, 5.55, 8.4]) {
    caja(0, 3.3, y, y + 0.15, 22.45, 22.5, 'concreto', 0xa39a88);
    caja(7.8, 14.65, y, y + 0.15, 22.65, 22.7, 'concreto', 0xa39a88);
  }
}
