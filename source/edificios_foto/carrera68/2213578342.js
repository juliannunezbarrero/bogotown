export const medidas = { ancho: 6.3, fondo: 5.1, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, LOSA = 0xd6d6d3, BORDE = 0xb9bab8, LAMA = 0xdcdddb;
  const OSCURO = 0x2b3136, MARCO = 0xe9e9e7, ZOCALO = 0xc9cccd, GRIS = 0xa9adaf;
  const X0 = 0.35, X1 = 6.2, Z0 = 0, Z1 = 5.0, H = 3.62;

  // Main volume and roof slab, which overhangs on the left
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(0, 6.3, H, 3.84, -0.06, 5.1, 'concreto', LOSA);
  // Raised roof edge and waterproofed deck
  caja(0, 6.3, 3.84, 3.9, -0.06, 0.1, 'concreto', LOSA);
  caja(0, 6.3, 3.84, 3.9, 4.94, 5.1, 'concreto', LOSA);
  caja(0, 0.16, 3.84, 3.9, 0.1, 4.94, 'concreto', LOSA);
  caja(6.14, 6.3, 3.84, 3.9, 0.1, 4.94, 'concreto', LOSA);
  techo(0.16, 6.14, 0.1, 4.94, 3.855, 'concreto', 0x9c9d9a);
  // Drip line below the overhang
  caja(0.03, 0.09, 3.58, H, 0, 5.0, 'concreto', BORDE);

  // Horizontal slat attached to a wall
  function lama(cara, a0, a1, y0, y1, p, s, color){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, 'metal', color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, 'metal', color);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, 'metal', color);
    else caja(p, p + s, y0, y1, a0, a1, 'metal', color);
  }
  // Louvred opening: dark glass behind white slats
  function persiana(cara, a0, a1, y0, y1, p, n){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: OSCURO, marco: MARCO, grosor: 0.04, saliente: 0.06});
    const paso = (y1 - y0 - 0.08) / n;
    for (let i = 0; i < n; i++){
      const y = y0 + 0.04 + paso * (i + 0.28);
      lama(cara, a0 + 0.03, a1 - 0.03, y, y + paso * 0.5, p, 0.05, LAMA);
    }
  }

  // Main facade: two high louvre strips, three panels each
  rejilla(0.68, 3.12, 2.76, 3.24, 3, 1, (a0, a1, y0, y1) => {
    persiana('frente', a0 + 0.015, a1 - 0.015, y0, y1, 0, 6);
  });
  rejilla(3.5, 5.94, 2.76, 3.24, 3, 1, (a0, a1, y0, y1) => {
    persiana('frente', a0 + 0.015, a1 - 0.015, y0, y1, 0, 6);
  });
  caja(0.64, 3.16, 2.70, 2.76, -0.07, 0, 'concreto', LOSA);
  caja(3.46, 5.98, 2.70, 2.76, -0.07, 0, 'concreto', LOSA);

  // Louvred metal door at the right
  pano('frente', 4.6, 5.6, 0, 2.2, -0.01, 'metal', 0x6f7577);
  caja(4.54, 4.62, 0, 2.26, -0.07, 0, 'metal', MARCO);
  caja(5.58, 5.66, 0, 2.26, -0.07, 0, 'metal', MARCO);
  caja(4.62, 5.58, 2.18, 2.26, -0.07, 0, 'metal', MARCO);
  caja(5.07, 5.13, 0, 2.18, -0.06, 0, 'metal', MARCO);
  for (let i = 0; i < 18; i++){
    const y = 0.1 + i * 0.115;
    lama('frente', 4.62, 5.07, y, y + 0.06, 0, 0.045, LAMA);
    lama('frente', 5.13, 5.58, y, y + 0.06, 0, 0.045, LAMA);
  }
  caja(5.15, 5.19, 1.0, 1.16, -0.1, 0, 'metal', 0x55595b);

  // Utility meter cabinet near the left corner
  caja(0.68, 1.28, 1.2, 1.95, -0.08, 0, 'metal', 0xdededa);
  caja(0.72, 1.24, 1.24, 1.91, -0.1, -0.08, 'metal', 0xebebe8);
  pano('frente', 0.8, 0.99, 1.62, 1.81, -0.105, 'vidrio', 0x202427);
  caja(1.15, 1.18, 1.5, 1.6, -0.12, -0.1, 'metal', 0x606466);

  // Left side: high row alternating louvres and dark windows
  const y0 = 2.72, y1 = 3.24;
  persiana('izq', 0.3, 1.0, y0, y1, X0, 6);
  ventana('izq', 1.04, 1.68, y0, y1, X0, {vidrio: OSCURO, marco: MARCO, grosor: 0.04});
  persiana('izq', 1.72, 2.4, y0, y1, X0, 6);
  ventana('izq', 2.8, 3.42, y0, y1, X0, {vidrio: OSCURO, marco: MARCO, grosor: 0.04});
  persiana('izq', 3.46, 4.08, y0, y1, X0, 6);
  persiana('izq', 4.12, 4.74, y0, y1, X0, 6);
  caja(X0 - 0.07, X0, y0 - 0.06, y0, 0.26, 2.44, 'concreto', LOSA);
  caja(X0 - 0.07, X0, y0 - 0.06, y0, 2.76, 4.78, 'concreto', LOSA);

  // Right side: matching ventilation strip (inferred)
  rejilla(1.3, 3.7, 2.76, 3.24, 3, 1, (a0, a1, b0, b1) => {
    persiana('der', a0 + 0.015, a1 - 0.015, b0, b1, X1, 6);
  });
  // Back: mostly blank, with one strip (inferred)
  rejilla(2.0, 4.4, 2.76, 3.24, 3, 1, (a0, a1, b0, b1) => {
    persiana('fondo', a0 + 0.015, a1 - 0.015, b0, b1, Z1, 6);
  });

  // Low weathered plinth
  caja(X0 - 0.02, 4.54, 0, 0.22, -0.02, 0, 'concreto', ZOCALO);
  caja(5.66, X1 + 0.02, 0, 0.22, -0.02, 0, 'concreto', ZOCALO);
  caja(X0 - 0.02, X0, 0, 0.22, 0, Z1, 'concreto', ZOCALO);
  caja(X1, X1 + 0.02, 0, 0.22, 0, Z1, 'concreto', ZOCALO);
  caja(X0 - 0.02, X1 + 0.02, 0, 0.22, Z1, Z1 + 0.02, 'concreto', ZOCALO);

  // Rainwater downpipe at the back of the right side
  caja(X1, X1 + 0.07, 0, H, 4.75, 4.83, 'metal', GRIS);
}
