export const medidas = { ancho: 12, fondo: 22.6, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 22.6;
  const CREMA = 0xcfc3a6, CLARO = 0xd9cfb6, LADO = 0xc2b698, BLANCO = 0xe9e7e1;
  const VERDE = 0x7f9a90, OSCURO = 0x2b3335, NEGRO = 0x24241f, TECHO = 0x8b877d;

  // ---- Massing ----
  const G = 0.7;    // ground floor wall, set back under the upper storey
  const U = 0.45;   // upper glazing plane, behind the grille
  const B = 18.4;   // back of the two-storey volume
  caja(0, W, 0, 2.9, G, B, 'concreto', CREMA);
  caja(0, W, 2.9, 4.2, 0, B, 'concreto', CREMA);
  caja(0, W, 4.2, 6.0, U, B, 'concreto', LADO);
  caja(0, W, 6.0, 6.45, 0, B, 'concreto', CREMA);
  // piers closing the ends of the upper band
  caja(0, 0.4, 4.2, 6.0, 0, U, 'concreto', CREMA);
  caja(11.6, W, 4.2, 6.0, 0, U, 'concreto', CREMA);
  // single-storey rear volume
  caja(0, W, 0, 3.1, B, D, 'concreto', LADO);
  techo(0.15, W - 0.15, B, D - 0.15, 3.12, 'concreto', TECHO);
  caja(0, W, 3.1, 3.4, D - 0.15, D, 'concreto', LADO);
  caja(0, 0.15, 3.1, 3.4, B, D - 0.15, 'concreto', LADO);
  caja(W - 0.15, W, 3.1, 3.4, B, D - 0.15, 'concreto', LADO);

  // ---- Roof and parapets ----
  techo(0.18, W - 0.18, 0.2, B - 0.18, 6.47, 'concreto', TECHO);
  caja(0, W, 6.45, 6.87, 0, 0.2, 'concreto', CREMA);
  caja(0, W, 6.45, 6.87, B - 0.18, B, 'concreto', LADO);
  caja(0, 0.18, 6.45, 6.87, 0.2, B - 0.18, 'concreto', LADO);
  caja(W - 0.18, W, 6.45, 6.87, 0.2, B - 0.18, 'concreto', LADO);
  caja(0, W, 6.87, 6.95, -0.06, 0.24, 'concreto', CLARO);
  caja(0, W, 6.87, 6.95, B - 0.2, B, 'concreto', CLARO);
  caja(0, 0.2, 6.87, 6.95, 0.24, B - 0.2, 'concreto', CLARO);
  caja(W - 0.2, W, 6.87, 6.95, 0.24, B - 0.2, 'concreto', CLARO);
  // low skylight
  caja(4.8, 7.2, 6.45, 6.72, 9, 12, 'concreto', CLARO);
  techo(4.95, 7.05, 9.15, 11.85, 6.74, 'vidrio', 0x8fa3a6);

  // ---- Staggered security grille ----
  function reja(a0, a1, y0, y1, z, n, m, t){
    const paso = (a1 - a0) / n, h = (y1 - y0) / m;
    for (let i = 0; i <= n; i++){
      const x = Math.min(a1 - t, Math.max(a0, a0 + i * paso - t / 2));
      caja(x, x + t, y0, y1, z, z + 0.035, 'metal', BLANCO);
    }
    const fase = [0.2, 0.7, 0.45];
    for (let i = 0; i < n; i++){
      for (let j = 0; j < m; j++){
        const y = y0 + (j + fase[i % 3]) * h;
        caja(a0 + i * paso, a0 + (i + 1) * paso, y, y + t, z + 0.004, z + 0.031, 'metal', BLANCO);
      }
    }
    caja(a0, a1, y0, y0 + 0.04, z - 0.005, z + 0.04, 'metal', BLANCO);
    caja(a0, a1, y1 - 0.04, y1, z - 0.005, z + 0.04, 'metal', BLANCO);
  }

  // ---- Upper storey ----
  ventana('frente', 0.4, 4.6, 4.2, 6.0, U, {vidrio: OSCURO, marco: 0xd8d5cc, nx: 4, ny: 1});
  ventana('frente', 4.85, 8.0, 4.2, 6.0, U, {vidrio: 0x4b5251, marco: 0xd8d5cc, nx: 3, ny: 1});
  ventana('frente', 8.25, 11.6, 4.2, 6.0, U, {vidrio: OSCURO, marco: 0xd8d5cc, nx: 3, ny: 1});
  caja(4.6, 4.85, 4.2, 6.0, 0.12, U, 'concreto', CREMA);
  caja(8.0, 8.25, 4.2, 6.0, 0.12, U, 'concreto', CREMA);
  reja(0.4, 11.6, 4.2, 6.0, 0.03, 60, 3, 0.028);
  // sill and the projecting ledges beneath it
  caja(0.3, 11.7, 4.12, 4.2, -0.05, 0, 'concreto', CLARO);
  caja(0.4, 4.9, 3.78, 4.12, -0.16, 0, 'concreto', CLARO);
  caja(9.2, 11.7, 3.78, 4.12, -0.16, 0, 'concreto', CLARO);

  // ---- Ground floor ----
  // pillars
  caja(0, 0.5, 0, 2.9, 0.3, G, 'concreto', CREMA);
  caja(6.0, 6.5, 0, 2.9, 0.3, G, 'concreto', CREMA);
  caja(8.3, 8.7, 0, 2.9, 0.3, G, 'concreto', CREMA);
  caja(11.5, W, 0, 2.9, 0.3, G, 'concreto', CREMA);
  // large greenish shopfront behind the grille
  caja(0.5, 6.0, 0, 0.25, 0.45, G, 'concreto', CLARO);
  ventana('frente', 0.5, 2.3, 0.25, 2.9, G, {vidrio: VERDE, marco: 0xc9cfca, nx: 2, ny: 1});
  ventana('frente', 2.3, 4.6, 0.25, 2.9, G, {vidrio: 0x35403e, marco: 0xc9cfca, nx: 3, ny: 1});
  ventana('frente', 4.6, 6.0, 0.25, 2.9, G, {vidrio: VERDE, marco: 0xc9cfca, nx: 1, ny: 1});
  reja(0.5, 6.0, 0.25, 2.9, 0.54, 24, 4, 0.032);
  // paper notices and corner stickers fixed to the grille
  caja(2.55, 2.85, 1.55, 1.82, 0.52, 0.545, 'liso', 0xf0f0ec);
  caja(3.6, 3.95, 1.75, 2.0, 0.52, 0.545, 'liso', 0xf0f0ec);
  caja(0.54, 0.76, 2.68, 2.86, 0.52, 0.545, 'liso', 0xc79a35);
  caja(5.68, 5.92, 2.68, 2.86, 0.52, 0.545, 'liso', 0xc79a35);

  // entrance gate
  caja(6.5, 8.3, 0, 0.12, 0.4, G, 'concreto', 0xaaa28f);
  ventana('frente', 6.5, 8.3, 0.12, 2.9, G, {vidrio: 0x777b78, marco: 0xd8d5cc, nx: 2, ny: 1});
  reja(6.5, 8.3, 0.12, 2.9, 0.54, 12, 6, 0.032);
  caja(7.96, 8.03, 0.12, 2.9, 0.52, 0.58, 'metal', BLANCO);
  caja(7.75, 7.97, 1.15, 1.4, 0.5, 0.58, 'metal', 0x9a9890);
  caja(7.1, 7.5, 1.5, 1.75, 0.52, 0.545, 'liso', 0xe4e2da);

  // right-hand dark window
  caja(8.7, 11.5, 0, 0.55, 0.5, G, 'concreto', CREMA);
  caja(8.7, 11.5, 0.55, 0.62, 0.45, G, 'concreto', CLARO);
  ventana('frente', 8.7, 11.5, 0.62, 2.8, G, {vidrio: 0x26383a, marco: NEGRO, grosor: 0.08, nx: 2, ny: 1});
  caja(10.0, 10.4, 1.6, 1.85, 0.62, G, 'liso', 0xeceae4);

  // ---- Back (inferred) ----
  rejilla(0.8, 11.2, 4.2, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: OSCURO, marco: 0xd8d5cc, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1.2, 4.2, 1.0, 2.4, D, {vidrio: OSCURO, marco: 0xd8d5cc, nx: 3, ny: 1});
  ventana('fondo', 7.8, 10.8, 1.0, 2.4, D, {vidrio: OSCURO, marco: 0xd8d5cc, nx: 3, ny: 1});
  caja(5.5, 6.5, 0, 2.2, D - 0.03, D, 'metal', 0x8d8b84);
  pano('fondo', 5.5, 6.5, 0, 2.2, D, 'metal', 0x8d8b84);
}
