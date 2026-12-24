export const medidas = { ancho: 9.5, fondo: 10.9, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const gris = 0xb4b6b8, junta = 0x96999c, zocalo = 0x85888a, remate = 0xc6c8c9;
  const verde = 0x1f6b48, verdeOsc = 0x174f37, verdeTecho = 0x3b7a5c;
  const vid = 0x33424a, marco = 0x4a5053;
  const X0 = 0.1, X1 = 9.4, Z0 = 0, Z1 = 10.75, H = 4.95;

  // Main single-storey volume
  caja(X0, X1, 0, H, Z0, Z1, 'liso', gris);
  techo(X0, X1, Z0, Z1, H + 0.01, 'metal', 0x8d9294);

  // Parapet with light coping
  caja(X0, X1, H, 5.2, Z0, 0.2, 'liso', gris);
  caja(X0, X1, H, 5.2, Z1 - 0.2, Z1, 'liso', gris);
  caja(X0, X0 + 0.2, H, 5.2, 0.2, Z1 - 0.2, 'liso', gris);
  caja(X1 - 0.2, X1, H, 5.2, 0.2, Z1 - 0.2, 'liso', gris);
  caja(X0, X1, 5.2, 5.27, -0.06, 0.24, 'metal', remate);
  caja(X0, X1, 5.2, 5.27, Z1 - 0.24, Z1 + 0.04, 'metal', remate);
  caja(X0 - 0.04, X0 + 0.24, 5.2, 5.27, 0.24, Z1 - 0.24, 'metal', remate);
  caja(X1 - 0.24, X1 + 0.04, 5.2, 5.27, 0.24, Z1 - 0.24, 'metal', remate);

  // Plinth
  pano('frente', X0, X1, 0, 0.4, -0.015, 'concreto', zocalo);
  pano('fondo', X0, X1, 0, 0.4, Z1 + 0.015, 'concreto', zocalo);
  pano('izq', Z0, Z1, 0, 0.4, X0 - 0.015, 'concreto', zocalo);
  pano('der', Z0, Z1, 0, 0.4, X1 + 0.015, 'concreto', zocalo);

  // Horizontal panel joints
  for (const y of [2.95, 3.6, 4.25, 4.85]) {
    pano('frente', X0, X1, y, y + 0.035, -0.015, 'liso', junta);
    pano('fondo', X0, X1, y, y + 0.035, Z1 + 0.015, 'liso', junta);
    pano('izq', Z0, Z1, y, y + 0.035, X0 - 0.015, 'liso', junta);
    pano('der', Z0, Z1, y, y + 0.035, X1 + 0.015, 'liso', junta);
  }
  // Vertical joints on the upper wall
  for (let i = 1; i < 4; i++) {
    const x = X0 + (X1 - X0) * i / 4;
    pano('frente', x - 0.015, x + 0.015, 2.95, 5.2, -0.02, 'liso', junta);
    pano('fondo', x - 0.015, x + 0.015, 0.4, 5.2, Z1 + 0.02, 'liso', junta);
    const z = Z1 * i / 4;
    pano('izq', z - 0.015, z + 0.015, 0.4, 5.2, X0 - 0.02, 'liso', junta);
    pano('der', z - 0.015, z + 0.015, 0.4, 5.2, X1 + 0.02, 'liso', junta);
  }

  // Ground floor: low glazing and entrance, mostly hidden behind the cars
  ventana('frente', 0.6, 3.5, 0.75, 2.45, 0, {vidrio: vid, marco: marco, nx: 3});
  ventana('frente', 4.0, 5.5, 0.05, 2.45, 0, {vidrio: vid, marco: verdeOsc, nx: 2});
  ventana('frente', 6.0, 8.9, 0.75, 2.45, 0, {vidrio: vid, marco: marco, nx: 3});
  caja(3.8, 5.7, 2.55, 2.7, -0.75, 0, 'metal', verde);

  // Wall floodlights
  for (const x of [2.4, 7.1]) {
    caja(x - 0.04, x + 0.04, 4.02, 4.1, -0.22, 0, 'metal', 0x55595b);
    caja(x - 0.2, x + 0.2, 3.92, 4.18, -0.32, -0.2, 'metal', 0x3c4042);
    pano('frente', x - 0.16, x + 0.16, 3.96, 4.14, -0.33, 'liso', 0xd9dcda);
  }

  // Green volume with sloping roof, rising to the right behind the wall
  const a = 4.4, b = 9.15, zf = 2.6, zb = 10.4, ya = 5.3, yb = 6.12;
  cuad([a, H, zf], [b, H, zf], [b, yb, zf], [a, ya, zf], 'liso', verde);
  cuad([b, H, zb], [a, H, zb], [a, ya, zb], [b, yb, zb], 'liso', verde);
  cuad([a, H, zb], [a, H, zf], [a, ya, zf], [a, ya, zb], 'liso', verde);
  cuad([b, H, zf], [b, H, zb], [b, yb, zb], [b, yb, zf], 'liso', verde);
  cuad([a, ya, zf], [b, yb, zf], [b, yb, zb], [a, ya, zb], 'metal', verdeTecho);
  // Edge trim and cladding seams
  cuad([a, ya - 0.1, zf - 0.02], [b, yb - 0.1, zf - 0.02], [b, yb, zf - 0.02], [a, ya, zf - 0.02], 'metal', verdeOsc);
  cuad([a, ya - 0.1, zb + 0.02], [b, yb - 0.1, zb + 0.02], [b, yb, zb + 0.02], [a, ya, zb + 0.02], 'metal', verdeOsc);
  for (let i = 1; i < 6; i++) {
    const t = i / 6, x = a + (b - a) * t, y = ya + (yb - ya) * t;
    pano('frente', x - 0.015, x + 0.015, H, y - 0.08, zf - 0.015, 'liso', verdeOsc);
    cuad([x - 0.02, y + 0.015, zf], [x + 0.02, y + 0.02, zf], [x + 0.02, y + 0.02, zb], [x - 0.02, y + 0.015, zb], 'metal', verdeOsc);
  }

  // Rear service door and high windows
  pano('fondo', 1.0, 2.1, 0, 2.2, Z1 + 0.03, 'metal', verdeOsc);
  ventana('fondo', 3.6, 5.4, 1.7, 2.6, Z1, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 6.4, 8.2, 1.7, 2.6, Z1, {vidrio: vid, marco: marco, nx: 2});
}
