export const medidas = { ancho: 13.6, fondo: 11.0, alto: 6.7 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1c1d, LISTON = 0x2b2829, MARCO = 0x3a3a3c;
  const BLANCO = 0xd6d5cd, BLANCO2 = 0xb9b8b0, ZOCALO = 0x7c818b, PISO = 0x9b9890;
  const ACERO = 0xb4b8ba, VID = 0x55636a, HUELLA = 0x7a5e57, CONTRA = 0x4b3b39;
  const T = 0.9;      // terrace level
  const F = 3.2;      // recessed facade plane
  const H = 3.75;     // underside of the roof slab
  const R = 4.1;      // top of the roof slab

  // ---------- raised terrace ----------
  caja(2.95, 12.5, 0, T, 0.1, F, 'concreto', ZOCALO);
  caja(0.05, 2.95, 0, T, 1.5, F, 'concreto', ZOCALO);
  techo(2.95, 12.5, 0.1, F, T + 0.01, 'concreto', PISO);
  techo(0.05, 2.95, 1.5, F, T + 0.01, 'concreto', PISO);
  // plinth coping and joints
  caja(2.95, 12.5, T - 0.07, T + 0.02, 0.06, 0.24, 'concreto', 0x8f939a);
  for (const x of [5.65, 7.0, 9.4]) caja(x, x + 0.025, 0, T - 0.07, 0.085, 0.12, 'liso', 0x555a62);
  // dark sunken panel in the plinth
  pano('frente', 3.2, 5.35, 0.06, 0.7, 0.09, 'liso', 0x3b3f47);
  caja(3.12, 5.43, 0.7, 0.76, 0.05, 0.12, 'concreto', 0x8a8e96);
  caja(3.12, 3.2, 0, 0.7, 0.05, 0.12, 'concreto', ZOCALO);
  caja(5.35, 5.43, 0, 0.7, 0.05, 0.12, 'concreto', ZOCALO);

  // ---------- entrance steps (left) ----------
  for (let i = 0; i < 4; i++) {
    const z = 0.1 + i * 0.35, y = 0.18 * (i + 1), x = 0.02 + i * 0.12;
    caja(x, 2.95, 0, y - 0.05, z + 0.03, 1.5, 'concreto', CONTRA);
    caja(x, 2.95, y - 0.05, y, z, 1.5, 'concreto', HUELLA);
  }
  caja(0.4, 2.95, T - 0.05, T + 0.02, 1.46, 1.8, 'concreto', HUELLA);

  // ---------- main enclosed volume and rear wings ----------
  caja(0.6, 12.5, 0, H, F, 6.55, 'liso', NEGRO);
  caja(0.05, 2.45, 0, H, 6.5, 10.85, 'concreto', 0x8d8b86);
  caja(0.05, 0.65, 0, H, 5.6, 6.55, 'concreto', 0x8d8b86);
  caja(12.45, 13.45, 0, H, 4.4, 8.85, 'concreto', 0x8d8b86);

  // ---------- flat white roof ----------
  caja(0.02, 12.55, H + 0.08, R, -0.35, 6.55, 'liso', BLANCO);
  caja(0.1, 12.47, H, H + 0.08, -0.25, 6.5, 'liso', BLANCO2);
  // upper lip of the fascia
  caja(0.02, 12.55, R - 0.07, R + 0.04, -0.4, -0.3, 'metal', 0xe3e2da);
  caja(0.01, 0.09, R - 0.07, R + 0.04, -0.4, 6.55, 'metal', 0xe3e2da);
  caja(12.5, 12.58, R - 0.07, R + 0.04, -0.4, 4.4, 'metal', 0xe3e2da);
  techo(0.09, 12.5, -0.3, 6.5, R + 0.01, 'concreto', 0xa5a49d);
  // fascia joints
  for (let i = 1; i < 6; i++) {
    const x = 0.02 + i * 2.088;
    pano('frente', x - 0.012, x + 0.012, H + 0.08, R - 0.07, -0.355, 'liso', 0x8f8e87);
  }
  // beams under the canopy
  for (let i = 0; i < 9; i++) {
    const x = 0.25 + i * 1.49;
    caja(x, x + 0.08, H - 0.1, H + 0.01, -0.2, F, 'metal', BLANCO2);
  }
  caja(0.2, 12.4, H - 0.13, H + 0.01, 0.2, 0.3, 'metal', BLANCO2);
  // rear wing roofs
  caja(0.02, 2.48, H, R - 0.1, 6.55, 10.88, 'concreto', BLANCO2);
  techo(0.1, 2.4, 6.6, 10.8, R - 0.09, 'concreto', 0x96958f);
  caja(12.5, 13.48, H, R - 0.1, 4.4, 8.87, 'concreto', BLANCO2);
  techo(12.6, 13.4, 4.5, 8.8, R - 0.09, 'concreto', 0x96958f);

  // ---------- slim white canopy columns ----------
  for (const x of [0.35, 4.45, 10.25, 12.3]) {
    const z = x < 1 ? 1.6 : 0.3;
    caja(x - 0.04, x + 0.04, T, H + 0.02, z - 0.04, z + 0.04, 'metal', 0xd9dad6);
  }

  // ---------- black masts rising through the roof ----------
  for (const x of [0.85, 5.1, 11.4]) {
    caja(x - 0.09, x + 0.09, T, 6.65, F - 0.17, F + 0.03, 'metal', 0x18191b);
    caja(x - 0.11, x + 0.11, 6.62, 6.7, F - 0.19, F + 0.05, 'metal', 0x18191b);
    caja(x - 0.17, x + 0.17, R, R + 0.1, F - 0.25, F + 0.11, 'metal', 0x6d6d69);
  }

  // ---------- recessed facade: dark slats and glazing ----------
  const listones = (a, b) => {
    const n = Math.round((b - a) / 0.16), s = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * s + 0.025, a + (i + 1) * s - 0.025, T, H - 0.02, F - 0.05, F + 0.02, 'liso', LISTON);
  };
  listones(0.6, 5.2);
  listones(10.55, 12.5);
  caja(5.2, 10.55, 3.42, H, F - 0.07, F + 0.02, 'liso', 0x262527);
  caja(5.2, 10.55, T, T + 0.1, F - 0.07, F + 0.02, 'liso', 0x262527);
  // glazed door
  ventana('frente', 5.25, 5.88, T + 0.1, 3.42, F, { vidrio: 0x3c474c, marco: NEGRO, grosor: 0.07, saliente: 0.06 });
  caja(5.75, 5.79, 1.7, 2.3, F - 0.12, F + 0.01, 'metal', ACERO);
  // large shop windows
  const vx = [5.92, 7.06, 8.22, 9.34, 10.5];
  for (let i = 0; i < 4; i++)
    ventana('frente', vx[i], vx[i + 1] - 0.05, T + 0.1, 3.42, F, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06 });

  // white louvred cabinet beside the steps
  caja(0.98, 1.85, T, 3.0, 2.8, F, 'liso', 0xcfd0ca);
  for (let i = 0; i < 12; i++)
    caja(1.03, 1.8, 1.1 + i * 0.15, 1.19 + i * 0.15, 2.76, 2.82, 'liso', 0xe2e2dc);
  caja(0.93, 1.9, 3.0, 3.07, 2.72, F, 'liso', 0xe2e2dc);

  // ---------- tall frameless glass screen ----------
  const postes = [3.05, 4.55, 6.0, 7.5, 8.95, 10.45, 12.4];
  baranda('frente', 3.05, 12.4, T, 0.16, { alto: 1.8, color: ACERO, vidrio: 0xa9bcc0 });
  for (const x of postes)
    caja(x - 0.025, x + 0.025, T - 0.1, T + 1.87, 0.11, 0.17, 'metal', ACERO);
  baranda('der', 0.16, F, T, 12.42, { alto: 1.8, color: ACERO, vidrio: 0xa9bcc0 });
  baranda('izq', 1.55, F, T, 0.14, { alto: 1.8, color: ACERO, vidrio: 0xa9bcc0 });
  for (const z of [1.65, 2.4, 3.1]) {
    caja(0.11, 0.16, T, T + 1.87, z - 0.025, z + 0.025, 'metal', ACERO);
    caja(12.4, 12.45, T, T + 1.87, z - 0.025, z + 0.025, 'metal', ACERO);
  }
  // yellow and blue notices on the glass
  caja(3.52, 3.84, 2.2, 2.62, 0.09, 0.17, 'liso', 0xd9a93c);
  caja(3.87, 4.17, 2.2, 2.65, 0.09, 0.17, 'liso', 0x24365e);
  pano('frente', 3.56, 3.8, 2.46, 2.57, 0.085, 'liso', 0x3a3a36);
  pano('frente', 3.91, 4.13, 2.48, 2.56, 0.085, 'liso', 0xd5dae2);

  // ---------- built-in concrete planters on the terrace ----------
  const jardinera = (a, b, z) => {
    caja(a, b, T, T + 0.42, z, z + 0.42, 'concreto', 0x8e8a80);
    techo(a + 0.05, b - 0.05, z + 0.05, z + 0.37, T + 0.425, 'liso', 0x3d4a2b);
  };
  jardinera(1.55, 2.22, 1.95);
  jardinera(2.26, 2.93, 1.95);
  jardinera(8.0, 9.6, 0.75);

  // ---------- left side ----------
  for (let i = 0; i < 14; i++) {
    const z = F + 0.03 + i * 0.165;
    caja(0.55, 0.62, 0.1, H - 0.02, z, z + 0.115, 'liso', LISTON);
  }
  for (const z of [7.2, 9.1])
    ventana('izq', z, z + 1.1, 2.1, 3.1, 0.05, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04 });

  // ---------- right side ----------
  for (let i = 0; i < 7; i++) {
    const z = F + 0.03 + i * 0.165;
    caja(12.48, 12.55, 0.1, H - 0.02, z, z + 0.115, 'liso', LISTON);
  }
  ventana('der', 5.6, 7.4, 2.1, 3.1, 13.45, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04 });

  // ---------- back, facing the rear court ----------
  pano('fondo', 2.45, 12.45, 0, H, 6.56, 'concreto', 0x86847f);
  rejilla(3.0, 11.9, 1.0, 3.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 6.56, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  }, { margenX: 0.25, margenY: 0.05 });
  pano('fondo', 0.8, 1.7, 0, 2.2, 10.86, 'metal', 0x4a4b4d);
  pano('der', 7.4, 8.3, 0, 2.2, 2.46, 'metal', 0x4a4b4d);
}
