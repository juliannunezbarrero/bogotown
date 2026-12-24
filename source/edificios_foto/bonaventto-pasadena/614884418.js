export const medidas = { ancho: 4.0, fondo: 7.1, alto: 3.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, LOSA = 0xd3d5d4, BORDE = 0xeeeeec, ZOCALO = 0xa9aaa6;
  const MARCO = 0xdcdedd, LAMA = 0xc9cccc, SOMBRA = 0x6f7476, CUBIERTA = 0x9c9b95;
  const X0 = 0.2, X1 = 3.75, Z0 = 0, Z1 = 6.55, H = 3.02;

  // Single-storey white volume
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);

  // Low weathered plinth
  caja(X0 - 0.03, X1 + 0.03, 0, 0.18, Z0 - 0.03, Z1 + 0.03, 'concreto', ZOCALO);

  // Thin flat roof slab, overhanging mostly at the back
  caja(0, 4.0, H, 3.22, -0.25, 7.1, 'liso', LOSA);
  techo(0.1, 3.9, -0.15, 7.0, 3.225, 'concreto', CUBIERTA);
  // Raised drip edge around the roof
  caja(0, 4.0, 3.2, 3.3, -0.25, -0.15, 'liso', BORDE);
  caja(0, 4.0, 3.2, 3.3, 7.0, 7.1, 'liso', BORDE);
  caja(0, 0.1, 3.2, 3.3, -0.15, 7.0, 'liso', BORDE);
  caja(3.9, 4.0, 3.2, 3.3, -0.15, 7.0, 'liso', BORDE);

  // White louvred panel on a side wall
  function persiana(lado, z0, z1, y0, y1) {
    const der = lado === 'der';
    const p = der ? X1 : X0;
    const bloque = (a, b, c, d, s, mat, col) =>
      der ? caja(p - 0.02, p + s, c, d, a, b, mat, col)
          : caja(p - s, p + 0.02, c, d, a, b, mat, col);
    const g = 0.06;
    pano(lado, z0, z1, y0, y1, der ? p + 0.01 : p - 0.01, 'liso', SOMBRA);
    bloque(z0, z0 + g, y0, y1, 0.07, 'metal', MARCO);
    bloque(z1 - g, z1, y0, y1, 0.07, 'metal', MARCO);
    bloque(z0 + g, z1 - g, y0, y0 + g, 0.07, 'metal', MARCO);
    bloque(z0 + g, z1 - g, y1 - g, y1, 0.07, 'metal', MARCO);
    const n = 19, paso = (y1 - y0 - 2 * g) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + g + i * paso;
      bloque(z0 + g, z1 - g, y + paso * 0.25, y + paso * 0.85, 0.045, 'metal', LAMA);
    }
  }

  // Right side, visible from the street: a pair plus a separate single louvre
  persiana('der', 3.2, 4.02, 0.55, 2.4);
  persiana('der', 4.06, 4.88, 0.55, 2.4);
  persiana('der', 5.3, 6.12, 0.55, 2.4);

  // Main facade, hidden by the shrub: inferred door and window
  ventana('frente', 0.6, 1.5, 0.18, 2.4, Z0,
    { vidrio: 0x53626a, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 1, ny: 2 });
  caja(0.5, 1.6, 0, 0.16, -0.25, 0.02, 'concreto', ZOCALO);
  ventana('frente', 1.95, 3.35, 0.95, 2.4, Z0,
    { vidrio: 0x5b6b74, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
  caja(1.88, 3.42, 0.86, 0.95, -0.1, 0.02, 'liso', LOSA);

  // Left side: mostly blank, one inferred louvre
  persiana('izq', 4.06, 4.88, 0.55, 2.4);

  // Back: plain service door and small high window
  caja(0.7, 1.6, 0.18, 2.3, Z1 - 0.02, Z1 + 0.05, 'metal', LAMA);
  caja(1.46, 1.52, 1.15, 1.27, Z1 + 0.04, Z1 + 0.09, 'metal', SOMBRA);
  ventana('fondo', 2.2, 3.2, 1.65, 2.35, Z1,
    { vidrio: 0x5b6b74, marco: MARCO, nx: 2, ny: 1 });
}
