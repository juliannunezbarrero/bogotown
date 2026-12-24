export const medidas = { ancho: 27.8, fondo: 20, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x985a40, W = 0xd6d6d1, CO = 0xc2bbae, DK = 0x2b2d2f;
  const GL = 0x3d4a52, FR = 0x34332f, ROOF = 0x8d8a84;
  const PB = 3, H = 2.85, N = 5, R = PB + H * N; // roof slab at 17.25
  const g = { vidrio: GL, marco: FR };

  // ---------- main volumes ----------
  caja(7.2, 21.5, 0, R, 0, 15.9, 'ladrillo', BR);          // front brick block
  caja(2.3, 7.2, 0, R, 4.1, 15.9, 'liso', W);              // white balcony block
  caja(0.95, 3.3, 0, R, 11.4, 19.8, 'ladrillo', BR);       // rear left wing
  caja(11.7, 21.5, 0, R, 15.9, 19.8, 'ladrillo', BR);      // rear right wing
  caja(21.5, 27.6, 0, 4.9, 0, 19.8, 'ladrillo', BR);       // low podium with terrace
  caja(7.12, 7.2, 0, R + 0.7, 0.02, 4.1, 'liso', W);       // white blank side panel

  // roof finishes
  techo(7.4, 21.3, 0.2, 15.9, R + 0.02, 'concreto', ROOF);
  techo(2.5, 7.4, 4.3, 15.7, R + 0.02, 'concreto', ROOF);
  techo(11.9, 21.3, 15.9, 19.6, R + 0.02, 'concreto', ROOF);
  techo(1.1, 3.1, 11.6, 19.6, R + 0.02, 'concreto', ROOF);
  techo(21.5, 27.4, 0.2, 19.6, 4.92, 'ladrillo', 0x9a7260);

  // ---------- parapets with pale coping ----------
  const par = (x0, x1, z0, z1, mat, c) => {
    caja(x0, x1, R, R + 0.7, z0, z1, mat, c);
    caja(x0 - 0.03, x1 + 0.03, R + 0.7, R + 0.82, z0 - 0.03, z1 + 0.03, 'concreto', CO);
  };
  par(7.2, 21.5, 0, 0.2, 'ladrillo', BR);
  par(21.3, 21.5, 0.2, 19.6, 'ladrillo', BR);
  par(11.7, 21.5, 19.6, 19.8, 'ladrillo', BR);
  par(11.7, 11.9, 15.9, 19.6, 'ladrillo', BR);
  par(3.3, 11.7, 15.7, 15.9, 'ladrillo', BR);
  par(3.1, 3.3, 15.9, 19.6, 'ladrillo', BR);
  par(0.95, 3.3, 19.6, 19.8, 'ladrillo', BR);
  par(0.95, 1.15, 11.6, 19.6, 'ladrillo', BR);
  par(0.95, 2.5, 11.4, 11.6, 'ladrillo', BR);
  par(2.3, 2.5, 4.3, 11.4, 'liso', W);
  par(2.3, 7.2, 4.1, 4.3, 'liso', W);
  par(7.2, 7.4, 0.2, 4.1, 'ladrillo', BR);

  // ---------- rooftop volumes ----------
  caja(3.4, 8.2, R, 20.2, 10.2, 15.2, 'ladrillo', BR);
  caja(3.3, 8.3, 20.2, 20.4, 10.1, 15.3, 'concreto', CO);
  caja(10.2, 16.2, R, 19.6, 2.6, 8.8, 'ladrillo', BR);
  caja(10.1, 16.3, 19.6, 19.76, 2.5, 8.9, 'concreto', CO);
  caja(16.2, 19.2, R, 18.9, 3.6, 8.2, 'ladrillo', BR2);
  caja(16.2, 19.3, 18.9, 19.02, 3.5, 8.3, 'concreto', CO);
  caja(10.8, 11.8, 19.76, 20.4, 3.2, 4.2, 'ladrillo', BR);
  caja(10.7, 11.9, 20.4, 20.5, 3.1, 4.3, 'concreto', CO);
  ventana('frente', 12.4, 14.6, 18.2, 19.2, 2.6, g);
  ventana('izq', 11.4, 13.8, 18.3, 19.5, 3.4, { ...g, nx: 2 });

  // ---------- typical floors ----------
  for (let i = 0; i < N; i++) {
    const y = PB + H * i;

    // main brick facade: wide window plus smaller window, blank brick at the corner
    ventana('frente', 12.2, 14.8, y + 0.85, y + 2.35, 0, { ...g, nx: 2 });
    ventana('frente', 17.7, 19.5, y + 0.85, y + 2.25, 0, { ...g, nx: 2 });
    caja(12.1, 14.9, y + 0.7, y + 0.8, -0.1, 0, 'concreto', CO);
    caja(17.6, 19.6, y + 0.7, y + 0.8, -0.1, 0, 'concreto', CO);

    // white recessed bay facing the front
    ventana('frente', 3.1, 6.3, y + 0.5, y + 2.4, 4.1, { ...g, nx: 3 });

    // projecting balconies on the left side
    caja(1.0, 2.3, y - 0.16, y + 0.12, 4.12, 11.4, 'liso', W);
    baranda('izq', 4.2, 11.35, y + 0.12, 1.07, { alto: 0.95, color: DK, cada: 0.22 });
    baranda('frente', 1.07, 2.3, y + 0.12, 4.18, { alto: 0.95, color: DK, cada: 0.22 });
    ventana('izq', 4.9, 10.7, y + 0.15, y + 2.4, 2.3, { ...g, nx: 4 });

    // rear left wing
    ventana('izq', 12.6, 14.6, y + 0.85, y + 2.3, 0.95, { ...g, nx: 2 });
    ventana('izq', 16.6, 18.4, y + 0.85, y + 2.3, 0.95, { ...g, nx: 2 });

    // back
    ventana('fondo', 1.4, 2.8, y + 0.9, y + 2.3, 19.8, g);
    ventana('fondo', 4.4, 6.8, y + 0.85, y + 2.3, 15.9, { ...g, nx: 2 });
    ventana('fondo', 8.2, 10.6, y + 0.85, y + 2.3, 15.9, { ...g, nx: 2 });
    ventana('fondo', 12.8, 15.4, y + 0.85, y + 2.3, 19.8, { ...g, nx: 2 });
    ventana('fondo', 17.6, 20.2, y + 0.85, y + 2.3, 19.8, { ...g, nx: 2 });

    // right side, above the podium
    if (i > 0) {
      ventana('der', 2.6, 4.6, y + 0.85, y + 2.3, 21.5, { ...g, nx: 2 });
      ventana('der', 8.2, 10.6, y + 0.85, y + 2.3, 21.5, { ...g, nx: 2 });
      ventana('der', 14.4, 16.8, y + 0.85, y + 2.3, 21.5, { ...g, nx: 2 });
    }
  }
  // top cover over the last balcony
  caja(1.0, 2.3, R - 0.16, R + 0.1, 4.12, 11.4, 'liso', W);
  // white edge pier framing the balconies
  caja(1.0, 2.3, 0, R - 0.16, 11.12, 11.4, 'liso', W);

  // ---------- ground floor ----------
  // entrance and canopy
  ventana('frente', 8.2, 11.2, 0.05, 2.45, 0, { ...g, nx: 3 });
  caja(7.9, 11.5, 2.6, 2.8, -1.1, 0, 'concreto', CO);
  // garage door with slats
  caja(12.6, 17.0, 0, 2.5, -0.06, 0, 'metal', 0x4a4844);
  for (let k = 1; k < 8; k++) caja(12.6, 17.0, k * 0.31, k * 0.31 + 0.04, -0.09, -0.06, 'metal', 0x353431);
  caja(12.4, 17.2, 2.5, 2.7, -0.12, 0, 'concreto', CO);
  ventana('frente', 18.2, 20.4, 1.7, 2.6, 0, { ...g, nx: 2 });
  // left bay and wings
  ventana('frente', 3.1, 6.3, 0.5, 2.5, 4.1, { ...g, nx: 3 });
  ventana('izq', 4.9, 10.7, 0.1, 2.5, 2.3, { ...g, nx: 4 });
  ventana('izq', 12.6, 14.6, 0.9, 2.4, 0.95, { ...g, nx: 2 });
  ventana('izq', 16.6, 18.4, 0.9, 2.4, 0.95, { ...g, nx: 2 });
  ventana('fondo', 4.4, 6.8, 0.9, 2.4, 15.9, { ...g, nx: 2 });
  ventana('fondo', 12.8, 15.4, 0.9, 2.4, 19.8, { ...g, nx: 2 });
  caja(8.6, 9.7, 0, 2.2, 15.9, 15.95, 'metal', 0x4a4844);

  // ---------- podium ----------
  ventana('frente', 22.4, 23.7, 2.1, 3.7, 0, { ...g, nx: 2 });
  ventana('frente', 25.2, 26.5, 2.1, 3.7, 0, { ...g, nx: 2 });
  ventana('fondo', 23, 25.6, 1.2, 2.8, 19.8, { ...g, nx: 2 });
  caja(21.5, 27.63, 4.9, 5.05, -0.04, 0.2, 'concreto', CO);
  caja(27.4, 27.63, 4.9, 5.05, 0.2, 19.6, 'concreto', CO);
  caja(21.5, 27.63, 4.9, 5.05, 19.6, 19.83, 'concreto', CO);
  // pale slatted terrace railing
  baranda('frente', 21.55, 27.5, 5.05, 0.08, { alto: 1.3, color: 0xcfc8ba, cada: 0.2 });
  baranda('der', 0.08, 19.7, 5.05, 27.5, { alto: 1.3, color: 0xcfc8ba, cada: 0.3 });
  // terrace doors
  ventana('der', 2.6, 5.4, 5.0, 7.3, 21.5, { ...g, nx: 2 });
  ventana('der', 8.2, 10.6, 5.0, 7.3, 21.5, { ...g, nx: 2 });

  // brick planter in front of the podium
  caja(20.8, 27.6, 0, 1.55, -1.2, 0, 'ladrillo', BR2);
  caja(20.75, 27.65, 1.55, 1.7, -1.25, 0, 'concreto', CO);
  techo(21.0, 27.4, -1.05, -0.15, 1.72, 'liso', 0x465a35);
}
