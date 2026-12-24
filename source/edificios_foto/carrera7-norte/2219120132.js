export const medidas = { ancho: 7.5, fondo: 10, alto: 6.92 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos mostly show the ashlar stone wall and a glimpse of terracotta roof;
  // the openings, upper storey and hidden sides are inferred.
  const piedra = 0x8f8370;
  const tonos = [0x9a8d78, 0x887b68, 0xa39680, 0x7d7262, 0x938671];
  const muro = 0xb5a58c;
  const teja = 0x8a4b38;
  const tejaClara = 0x9c5a44;
  const madera = 0x4a3528;
  const vidrio = 0x34434a;

  // Main volumes
  caja(0.2, 7.3, 0, 3.4, 0, 9.8, 'concreto', piedra);
  caja(0.3, 7.2, 3.4, 5.28, 0.1, 9.7, 'concreto', muro);
  // Stone coping between storeys
  caja(0.14, 7.36, 3.36, 3.54, -0.08, 9.88, 'concreto', 0x9d927f);

  // Staggered ashlar blocks
  function sillares(cara, ini, fin, p){
    const filas = 8, alto = 3.36 / filas, largo = 0.78, junta = 0.02;
    for (let j = 0; j < filas; j++) {
      let a = ini - (j % 2) * largo * 0.5;
      let i = 0;
      while (a < fin - 0.03) {
        const b = a + largo + ((i * 3 + j * 5) % 4 - 1.5) * 0.08;
        const u = Math.max(a, ini) + junta;
        const v = Math.min(b, fin) - junta;
        if (v - u > 0.05) {
          pano(cara, u, v, j * alto + junta, (j + 1) * alto - junta, p,
            'concreto', tonos[(i * 2 + j * 3) % tonos.length]);
        }
        a = b;
        i++;
      }
    }
  }
  sillares('frente', 0.2, 7.3, -0.012);
  sillares('fondo', 0.2, 7.3, 9.812);
  sillares('izq', 0, 9.8, 0.188);
  sillares('der', 0, 9.8, 7.312);

  // Ground floor, main facade
  const f = { vidrio: vidrio, marco: madera, grosor: 0.08, nx: 2, ny: 2 };
  ventana('frente', 0.9, 2.5, 1.0, 2.5, -0.025, f);
  ventana('frente', 5.0, 6.6, 1.0, 2.5, -0.025, f);
  for (const x of [0.9, 5.0]) {
    caja(x - 0.12, x + 1.72, 0.86, 1.0, -0.14, 0.02, 'concreto', 0xa79c88);
    caja(x - 0.15, x + 1.75, 2.5, 2.76, -0.08, 0.02, 'concreto', 0xa79c88);
  }

  // Entrance
  caja(3.05, 4.45, 0, 0.16, -0.7, 0.02, 'concreto', 0x858078);
  caja(3.15, 4.35, 0.16, 2.5, -0.07, 0.02, 'liso', madera);
  caja(3.26, 4.24, 0.18, 2.4, -0.1, -0.06, 'liso', 0x654733);
  ventana('frente', 3.45, 4.05, 1.5, 2.2, -0.105,
    { vidrio: vidrio, marco: madera, grosor: 0.05, saliente: 0.03 });
  caja(4.08, 4.13, 1.05, 1.3, -0.15, -0.09, 'metal', 0xb0aa9c);
  caja(3.0, 4.5, 2.5, 2.76, -0.1, 0.02, 'concreto', 0xa79c88);

  // Upper floor, main and rear facades
  rejilla(0.6, 6.9, 3.85, 4.95, 3, 1, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    const w = { vidrio: vidrio, marco: madera, nx: 2 };
    ventana('frente', m - 0.68, m + 0.68, y0, y1, 0.09, w);
    caja(m - 0.78, m + 0.78, y0 - 0.1, y0, 0, 0.12, 'concreto', 0x9d927f);
    ventana('fondo', m - 0.6, m + 0.6, y0, y1, 9.71, w);
  });

  // Ground floor, back
  ventana('fondo', 0.9, 2.5, 1.0, 2.4, 9.825, f);
  caja(5.0, 6.0, 0, 2.3, 9.78, 9.86, 'liso', madera);

  // Side windows
  for (const z of [2.0, 6.6]) {
    ventana('izq', z, z + 1.2, 3.9, 4.9, 0.29, { vidrio: vidrio, marco: madera, nx: 2 });
    ventana('der', z, z + 1.2, 3.9, 4.9, 7.21, { vidrio: vidrio, marco: madera, nx: 2 });
  }

  // Gable ends
  for (const x of [0.3, 7.2]) {
    cuad([x, 5.28, 0.1], [x, 5.28, 9.7], [x, 6.015, 7.25], [x, 6.75, 4.8], 'concreto', muro);
  }

  // Terracotta gable roof with overhanging eaves
  const zf = -0.4, zc = 4.8, zb = 10, ya = 5.2, yc = 6.8;
  cuad([0, ya, zf], [7.5, ya, zf], [7.5, yc, zc], [0, yc, zc], 'ladrillo', teja);
  cuad([7.5, ya, zb], [0, ya, zb], [0, yc, zc], [7.5, yc, zc], 'ladrillo', teja);

  // Raised rows of tile
  const n = 25, paso = 7.5 / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.06, b = a + 0.17, m = (a + b) / 2;
    for (const z of [zf, zb]) {
      cuad([a, ya + 0.005, z], [m, ya + 0.07, z], [m, yc + 0.07, zc], [a, yc + 0.005, zc],
        'liso', tejaClara);
      cuad([m, ya + 0.07, z], [b, ya + 0.005, z], [b, yc + 0.005, zc], [m, yc + 0.07, zc],
        'liso', teja);
    }
  }

  // Ridge and eave boards
  caja(0, 7.5, 6.74, 6.92, 4.67, 4.93, 'liso', teja);
  caja(0, 7.5, 5.08, 5.22, -0.4, -0.32, 'liso', madera);
  caja(0, 7.5, 5.08, 5.22, 9.92, 10, 'liso', madera);

  // Exposed rafters under the front eave
  for (let i = 0; i < 10; i++) {
    const x = 0.4 + i * 0.735;
    caja(x, x + 0.08, 5.09, 5.2, -0.34, 0.12, 'liso', madera);
  }
}
