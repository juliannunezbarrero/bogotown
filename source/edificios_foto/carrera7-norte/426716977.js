export const medidas = { ancho: 13.6, fondo: 22.9, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa65f43, BR2 = 0x8f4f38, CR = 0xd2c6a4, CO = 0xb5aa94;
  const VI = 0x4a5a62, MA = 0xe0d8c4, OS = 0x2b2a28, RO = 0x8b8379;
  const P = 2.75, N = 4, H = P * N, T = H + 0.5;

  // Main volumes, following the stepped lot outline
  caja(7.1, 11.6, 0, H, 0.25, 5.1, 'ladrillo', BR);
  caja(0.9, 7.1, 0, H, 1.5, 5.1, 'ladrillo', BR);
  caja(0.1, 13.5, 0, H, 5.1, 18, 'ladrillo', BR);
  caja(1.2, 11.9, 0, H, 18, 21.8, 'ladrillo', BR);
  caja(7.9, 11.9, 0, H, 21.8, 22.8, 'ladrillo', BR);

  // Oblique front-left and back-left walls
  cuad([0.9, 0, 1.5], [0.1, 0, 5.1], [0.1, T, 5.1], [0.9, T, 1.5], 'ladrillo', BR);
  cuad([0.9, H, 1.5], [0.1, H, 5.1], [0.5, H, 5.1], [0.9, H, 5.1], 'concreto', RO);
  cuad([0.1, 0, 18], [1.2, 0, 21.8], [1.2, T, 21.8], [0.1, T, 18], 'ladrillo', BR);
  cuad([0.1, H, 18], [1.2, H, 21.8], [1.2, H, 20], [1.2, H, 18], 'concreto', RO);

  // Roof surfaces
  techo(7.1, 11.6, 0.25, 5.1, H + 0.02, 'concreto', RO);
  techo(0.9, 7.1, 1.5, 5.1, H + 0.02, 'concreto', RO);
  techo(0.1, 13.5, 5.1, 18, H + 0.02, 'concreto', RO);
  techo(1.2, 11.9, 18, 21.8, H + 0.02, 'concreto', RO);
  techo(7.9, 11.9, 21.8, 22.8, H + 0.02, 'concreto', RO);

  // Parapets with pale coping
  const parapeto = (x0, x1, z0, z1) => {
    caja(x0, x1, H, T - 0.1, z0, z1, 'ladrillo', BR);
    caja(x0, x1, T - 0.1, T, z0, z1, 'concreto', CO);
  };
  const g = 0.16;
  parapeto(7.1, 11.6, 0.25, 0.25 + g);
  parapeto(7.1, 7.1 + g, 0.25 + g, 1.5);
  parapeto(0.9, 7.1 + g, 1.5, 1.5 + g);
  parapeto(11.6 - g, 11.6, 0.25 + g, 5.1);
  parapeto(11.6 - g, 13.5, 5.1, 5.1 + g);
  parapeto(13.5 - g, 13.5, 5.1 + g, 18);
  parapeto(0.1, 0.1 + g, 5.1, 18);
  parapeto(11.9 - g, 13.5 - g, 18 - g, 18);
  parapeto(11.9 - g, 11.9, 18, 22.8);
  parapeto(7.9, 11.9 - g, 22.8 - g, 22.8);
  parapeto(7.9, 7.9 + g, 21.8, 22.8 - g);
  parapeto(1.2, 7.9 + g, 21.8 - g, 21.8);

  // Stair and tank room on the roof
  caja(5.2, 9, H, 12.85, 10, 14, 'ladrillo', BR2);
  caja(5.05, 9.15, 12.85, 13, 9.85, 14.15, 'concreto', CO);
  ventana('frente', 6.3, 7.9, 11.7, 12.4, 10, {vidrio: VI, marco: MA});
  pano('fondo', 6.6, 7.5, H, 12.7, 14.02, 'metal', OS);

  // Floor-line bands
  for (let f = 1; f < N; f++) {
    const a = f * P - 0.12, b = f * P + 0.1;
    pano('frente', 7.1, 11.6, a, b, 0.23, 'concreto', CO);
    pano('frente', 0.9, 7.1, a, b, 1.48, 'concreto', CO);
    pano('frente', 11.6, 13.5, a, b, 5.08, 'concreto', CO);
    pano('izq', 5.1, 18, a, b, 0.08, 'concreto', CO);
    pano('izq', 0.25, 1.5, a, b, 7.08, 'concreto', CO);
    pano('der', 0.25, 5.1, a, b, 11.62, 'concreto', CO);
    pano('der', 5.1, 18, a, b, 13.52, 'concreto', CO);
    pano('der', 18, 22.8, a, b, 11.92, 'concreto', CO);
    pano('fondo', 1.2, 7.9, a, b, 21.82, 'concreto', CO);
    pano('fondo', 7.9, 11.9, a, b, 22.82, 'concreto', CO);
  }

  // Window with a pale sill
  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VI, marco: MA, nx: nx, ny: 1});
    const s = 0.08;
    if (cara === 'frente') caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - s, p + 0.02, 'concreto', CO);
    if (cara === 'fondo') caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - 0.02, p + s, 'concreto', CO);
    if (cara === 'izq') caja(p - s, p + 0.02, y0 - 0.1, y0, a0 - 0.1, a1 + 0.1, 'concreto', CO);
    if (cara === 'der') caja(p - 0.02, p + s, y0 - 0.1, y0, a0 - 0.1, a1 + 0.1, 'concreto', CO);
  };

  // Upper floors, main facade
  for (let f = 1; f < N; f++) {
    const y = f * P;
    vent('frente', 7.75, 10.95, y + 0.75, y + 2.3, 0.25, 4);
    vent('frente', 1.4, 3.5, y + 0.85, y + 2.3, 1.5, 2);
    vent('frente', 4.4, 6.5, y + 0.85, y + 2.3, 1.5, 2);
    vent('frente', 12.1, 13.0, y + 1.0, y + 2.3, 5.1, 1);
  }

  // Ground floor: cream plinth, entrance, garage, windows
  pano('frente', 0.9, 7.1, 0, 0.6, 1.47, 'liso', CR);
  pano('frente', 11.6, 13.5, 0, 0.6, 5.07, 'liso', CR);
  pano('izq', 5.1, 18, 0, 0.6, 0.07, 'liso', CR);
  pano('der', 0.25, 5.1, 0, 0.6, 11.63, 'liso', CR);
  pano('der', 5.1, 18, 0, 0.6, 13.53, 'liso', CR);
  vent('frente', 1.4, 3.5, 0.95, 2.25, 1.5, 2);
  caja(4.5, 4.7, 0, 2.4, 1.35, 1.52, 'liso', CR);
  caja(6.3, 6.5, 0, 2.4, 1.35, 1.52, 'liso', CR);
  caja(4.7, 6.3, 2.2, 2.4, 1.35, 1.52, 'liso', CR);
  pano('frente', 4.7, 5.7, 0, 2.2, 1.45, 'metal', OS);
  ventana('frente', 5.7, 6.3, 0.05, 2.2, 1.46, {vidrio: VI, marco: OS, nx: 1, ny: 3});
  caja(4.3, 6.7, 2.4, 2.54, 0.6, 1.52, 'concreto', CR);
  caja(7.5, 7.7, 0, 2.45, 0.15, 0.27, 'liso', CR);
  caja(11.0, 11.2, 0, 2.45, 0.15, 0.27, 'liso', CR);
  caja(7.7, 11.0, 2.25, 2.45, 0.15, 0.27, 'liso', CR);
  pano('frente', 7.7, 11.0, 0, 2.25, 0.22, 'metal', 0x4a4038);
  for (let i = 1; i < 6; i++)
    caja(7.7, 11.0, i * 0.375 - 0.02, i * 0.375 + 0.02, 0.18, 0.26, 'metal', OS);
  vent('frente', 12.1, 13.0, 1.0, 2.25, 5.1, 1);

  // Sides and back
  for (let f = 0; f < N; f++) {
    const y = f * P;
    vent('der', 1.7, 3.6, y + 0.95, y + 2.25, 11.6, 2);
    for (const z of [6.4, 9.6, 12.8, 15.7]) {
      const w = z === 9.6 ? 0.9 : 1.6;
      vent('der', z, z + w, y + 0.95, y + 2.25, 13.5, w > 1 ? 2 : 1);
      vent('izq', z, z + w, y + 0.95, y + 2.25, 0.1, w > 1 ? 2 : 1);
    }
    vent('der', 19.4, 21.0, y + 0.95, y + 2.25, 11.9, 2);
    vent('fondo', 1.9, 3.7, y + 0.95, y + 2.25, 21.8, 2);
    vent('fondo', 8.8, 11.0, y + 0.95, y + 2.25, 22.8, 3);
    if (f > 0) vent('fondo', 5.0, 6.8, y + 0.95, y + 2.25, 21.8, 2);
  }
  pano('fondo', 5.3, 6.3, 0, 2.15, 21.83, 'metal', OS);
}
