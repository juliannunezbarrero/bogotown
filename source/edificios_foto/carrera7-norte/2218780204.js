export const medidas = { ancho: 12.4, fondo: 16.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xeeeeea, sombra = 0xd9d9d4, gris = 0x8b8d8d;
  const vid = 0x35424a, marco = 0x55595a, piedra = 0xc9c3b2;
  const xm = 4.4, xr = 11.7, zi = 0.4, zf = 0.95, zb = 15.95;
  const yb = 5.6, yt = 7.0;

  // Main volumes: left wing with sloping roof, taller flat-roofed body
  caja(0.05, xm, 0, yb, zi, zb, 'liso', blanco);
  caja(xm, xr, 0, yt, zf, zb, 'liso', blanco);

  // Left wing: walls below the slope, and roof rising to the right
  cuad([0.05, yb, zi], [xm, yb, zi], [xm, yt, zi], [0.05, yb + 0.1, zi], 'liso', blanco);
  cuad([0.05, yb, zb], [xm, yb, zb], [xm, yt, zb], [0.05, yb + 0.1, zb], 'liso', blanco);
  pano('izq', zi, zb, yb, yb + 0.1, 0.05, 'liso', blanco);
  pano('der', zi, zf, yb, yt, xm, 'liso', blanco);
  cuad([0.05, yb + 0.1, zi], [xm, yt, zi], [xm, yt, zb], [0.05, yb + 0.1, zb], 'metal', gris);
  // Edge trim along the slope
  cuad([0.05, yb - 0.06, zi - 0.03], [xm, yt - 0.16, zi - 0.03], [xm, yt, zi - 0.03], [0.05, yb + 0.1, zi - 0.03], 'metal', gris);
  cuad([0.05, yb + 0.1, zi - 0.03], [xm, yt, zi - 0.03], [xm, yt, zi], [0.05, yb + 0.1, zi], 'metal', gris);

  // Flat roof and parapet
  techo(xm, xr, zf, zb, yt + 0.02, 'concreto', 0x9c9c97);
  caja(xm, xr, yt, yt + 0.3, zf, zf + 0.18, 'liso', blanco);
  caja(xm, xr, yt, yt + 0.3, zb - 0.18, zb, 'liso', blanco);
  caja(xm, xm + 0.18, yt, yt + 0.3, zf + 0.18, zb - 0.18, 'liso', blanco);
  caja(xr - 0.18, xr, yt, yt + 0.3, zf + 0.18, zb - 0.18, 'liso', blanco);
  caja(xm, xr, yt + 0.3, yt + 0.36, zf - 0.04, zf + 0.2, 'metal', gris);
  caja(8.4, 10.0, yt, 7.6, 10.5, 12.3, 'liso', sombra);

  // Pale stone plinth
  caja(0.05, xm, 0, 0.5, zi - 0.05, zi, 'concreto', piedra);
  caja(xm, 5.3, 0, 0.5, zf - 0.05, zf, 'concreto', piedra);
  caja(7.9, xr, 0, 0.5, zf - 0.05, zf, 'concreto', piedra);

  // Front, left wing: large gridded windows
  ventana('frente', 1.2, 3.3, 3.5, 5.0, zi, {vidrio: vid, marco: marco, nx: 4, ny: 3});
  ventana('frente', 1.2, 3.3, 0.95, 2.4, zi, {vidrio: vid, marco: marco, nx: 4, ny: 3});
  caja(1.1, 3.4, 3.38, 3.46, zi - 0.1, zi, 'liso', sombra);
  caja(1.1, 3.4, 0.83, 0.91, zi - 0.1, zi, 'liso', sombra);

  // Front, main body: upper windows
  const altas = [[5.5, 6.9], [8.1, 9.2], [10.0, 11.1]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 4.2, 5.6, zf, {vidrio: vid, marco: marco, nx: 2, ny: 2});
    caja(a - 0.08, b + 0.08, 4.08, 4.16, zf - 0.1, zf, 'liso', sombra);
  }

  // Entrance: dark opening framed by projecting jambs and canopy
  pano('frente', 5.4, 7.8, 0, 2.65, zf - 0.01, 'liso', 0x4a4d4e);
  caja(5.3, 5.45, 0, 2.7, zf - 0.22, zf, 'liso', blanco);
  caja(7.75, 7.9, 0, 2.7, zf - 0.22, zf, 'liso', blanco);
  caja(5.2, 8.0, 2.7, 2.88, zf - 0.3, zf, 'concreto', 0xb9b9b4);
  ventana('frente', 5.55, 6.55, 0.05, 2.5, zf - 0.02, {vidrio: 0x2b3539, marco: marco, nx: 1, ny: 2});
  ventana('frente', 6.65, 7.65, 0.05, 2.5, zf - 0.02, {vidrio: 0x2b3539, marco: marco, nx: 1, ny: 2});

  // Ground-floor windows on the right
  ventana('frente', 8.4, 9.5, 0.95, 2.4, zf, {vidrio: vid, marco: marco, nx: 2, ny: 2});
  ventana('frente', 10.0, 11.1, 0.95, 2.4, zf, {vidrio: vid, marco: marco, nx: 2, ny: 2});

  // Right side: regular window rhythm
  for (let i = 0; i < 4; i++) {
    const z = 2.3 + i * 3.5;
    ventana('der', z, z + 1.4, 4.2, 5.6, xr, {vidrio: vid, marco: marco, nx: 2, ny: 2});
    ventana('der', z, z + 1.4, 0.95, 2.4, xr, {vidrio: vid, marco: marco, nx: 2, ny: 2});
  }

  // Left side: a few smaller windows, kept within the lot
  for (let i = 0; i < 3; i++) {
    const z = 2.8 + i * 4.4;
    ventana('izq', z, z + 1.3, 3.6, 4.8, 0.05, {vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 2});
  }

  // Back facade: windows and service door
  const atras = [[1.3, 2.9], [5.4, 6.8], [8.8, 10.2]];
  for (const [a, b] of atras) {
    ventana('fondo', a, b, 3.9, 5.1, zb, {vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 1});
  }
  ventana('fondo', 1.3, 2.9, 1.0, 2.3, zb, {vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 8.8, 10.2, 1.0, 2.3, zb, {vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 1});
  pano('fondo', 5.6, 6.6, 0, 2.2, zb + 0.02, 'metal', 0x6c7072);
}
