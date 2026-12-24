export const medidas = { ancho: 6.9, fondo: 12.8, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.9, F = 12.6;
  const blanco = 0xe4e3dc, blanco2 = 0xf0efea, gris = 0xb4b3ad, zocalo = 0x8d8b85;
  const reja = 0xf2f2ee, teja = 0x77706a, vidrio = 0x36434c, oscuro = 0x5a5550;

  // ---- Volumes: recessed ground floor, full upper floor ----
  caja(0, W, 0, 2.75, 1.3, F, 'liso', blanco);
  caja(0, W, 2.75, 5.6, 0, F, 'liso', blanco);
  // side walls and central pier of the porch / garage
  caja(0, 0.25, 0, 2.75, 0, 1.3, 'liso', blanco);
  caja(W - 0.25, W, 0, 2.75, 0, 1.3, 'liso', blanco);
  caja(4.45, 4.7, 0, 2.75, 0, 0.25, 'liso', blanco);
  // porch floor
  caja(0.25, W - 0.25, 0, 0.08, 0, 1.3, 'concreto', gris);

  // ---- Recessed ground floor wall ----
  ventana('frente', 0.6, 2.9, 0.9, 2.35, 1.3, {vidrio: vidrio, marco: blanco2, nx: 3, ny: 1});
  caja(3.25, 4.2, 0.08, 2.3, 1.24, 1.3, 'liso', 0xd8d7d0);
  caja(4.95, 5.95, 0.08, 2.25, 1.23, 1.3, 'liso', oscuro);
  ventana('frente', 6.05, 6.5, 0.9, 2.25, 1.3, {vidrio: vidrio, marco: blanco2, ny: 2});

  // ---- White vertical-bar gates ----
  const tramo = (a, b, n) => {
    for (const y of [0.08, 1.25, 2.3, 2.67]) {
      caja(a, b, y, y + 0.08, 0.06, 0.13, 'metal', reja);
    }
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.05) * i / n;
      caja(x, x + 0.05, 0.08, 2.75, 0.07, 0.12, 'metal', reja);
    }
  };
  tramo(0.25, 4.45, 28);
  tramo(4.7, W - 0.25, 13);
  // gate leaf posts
  caja(2.3, 2.4, 0.08, 2.75, 0.04, 0.15, 'metal', reja);
  caja(5.75, 5.83, 0.08, 2.75, 0.04, 0.15, 'metal', reja);

  // ---- Slab band and upper floor ----
  caja(0, W, 2.7, 2.92, -0.18, 0, 'liso', blanco2);
  const vent = [[0.65, 3.05], [3.85, 6.25]];
  for (const v of vent) {
    ventana('frente', v[0], v[1], 3.75, 5.1, 0, {vidrio: vidrio, marco: blanco2, nx: 4, ny: 2});
    caja(v[0] - 0.1, v[1] + 0.1, 3.62, 3.72, -0.14, 0, 'liso', blanco2);
    caja(v[0] - 0.1, v[1] + 0.1, 5.14, 5.24, -0.12, 0, 'liso', blanco2);
  }

  // ---- Pitched roof, ridge parallel to the street ----
  const zc = 6.3, yr = 6.95, ya = 5.7, zf = -0.5, zb = 12.8;
  caja(0, W, 5.55, ya, zf, zb, 'liso', blanco2);
  cuad([0, ya, zf], [W, ya, zf], [W, yr, zc], [0, yr, zc], 'liso', teja);
  cuad([W, ya, zb], [0, ya, zb], [0, yr, zc], [W, yr, zc], 'liso', teja);
  cuad([0, ya, zf], [0, yr, zc], [0, ya, zb], [0, ya, zc], 'liso', blanco);
  cuad([W, ya, zf], [W, yr, zc], [W, ya, zb], [W, ya, zc], 'liso', blanco);
  caja(0, W, 6.88, 7.0, zc - 0.12, zc + 0.12, 'liso', 0x68625d);
  // gutter
  caja(0, W, 5.58, 5.7, zf - 0.08, zf, 'metal', gris);

  // ---- Back facade ----
  ventana('fondo', 0.8, 2.6, 3.8, 5.0, F, {vidrio: vidrio, marco: blanco2, nx: 2});
  ventana('fondo', 4.2, 6.0, 3.8, 5.0, F, {vidrio: vidrio, marco: blanco2, nx: 2});
  ventana('fondo', 0.8, 3.0, 0.9, 2.3, F, {vidrio: vidrio, marco: blanco2, nx: 3});
  caja(4.4, 5.3, 0, 2.2, F, F + 0.05, 'liso', oscuro);

  // ---- Party walls: plinth and floor line, otherwise blank ----
  pano('izq', 1.3, F, 0, 0.35, 0, 'concreto', zocalo);
  pano('der', 1.3, F, 0, 0.35, W, 'concreto', zocalo);
  pano('izq', 0, F, 2.72, 2.88, 0, 'concreto', gris);
  pano('der', 0, F, 2.72, 2.88, W, 'concreto', gris);
}
