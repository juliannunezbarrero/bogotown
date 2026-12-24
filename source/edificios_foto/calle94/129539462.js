export const medidas = { ancho: 16.7, fondo: 35.2, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, NUCLEO = 0x393330, LADRILLO = 0x9a523c, MARCO = 0x4a3a30;
  const CUBIERTA = 0x8d8b86, GRIS = 0xc9c8c3, NEGRO = 0x25272a, PIEDRA = 0xa8957c;
  const vidrios = [0x4a4643, 0x3a3a3c, 0x5c544b, 0x34363a, 0x6d6355, 0x423e3b, 0x4d4a48];
  const PASO = 2.85, V0 = 4.0, HV = 1.65;

  // Row of panes with a given rhythm of relative widths
  const fila = (cara, a0, a1, p, ritmo, piso) => {
    let total = 0;
    for (const r of ritmo) total += r;
    let a = a0;
    const y0 = V0 + piso * PASO;
    for (let i = 0; i < ritmo.length; i++) {
      const b = i === ritmo.length - 1 ? a1 : a + (a1 - a0) * ritmo[i] / total;
      ventana(cara, a, b, y0, y0 + HV, p, {
        vidrio: vidrios[(i * 3 + piso * 2 + (i * piso) % 3) % vidrios.length],
        marco: MARCO, grosor: 0.05, saliente: 0.05
      });
      a = b;
    }
  };

  const rFrente = [47, 15, 14, 103, 12, 63, 13, 63, 61, 17, 16, 50];
  const rIzq = [1.3, 0.42, 0.42, 1.7, 1.7, 0.42, 1.6, 0.42, 1.6, 1.6, 0.42, 0.42, 1.5];
  const rDer = [1.3, 0.42, 0.42, 1.6, 1.6, 0.42, 1.6, 0.42, 1.6, 1.6, 0.42, 0.42,
    1.6, 1.6, 0.42, 1.6, 0.42, 1.6, 1.6, 0.42, 0.42, 1.6, 1.6, 0.42, 1.5];
  const rDerAtico = rDer.slice(0, 21);
  const rTras = [1.4, 0.42, 0.42, 1.7, 1.7, 0.42, 1.7, 0.42, 0.42, 1.5];

  // ---------- Ground floor, recessed ----------
  caja(5.0, 15.3, 0, 2.7, 1.8, 28.5, 'ladrillo', LADRILLO);
  caja(2.4, 5.0, 0, 2.7, 18, 28.5, 'ladrillo', LADRILLO);
  // Low brick wing on the left
  caja(0.05, 5.0, 0, 3.6, 6.8, 15.0, 'ladrillo', LADRILLO);
  caja(0.02, 3.0, 3.6, 3.75, 6.75, 15.0, 'concreto', PIEDRA);
  ventana('frente', 0.5, 2.8, 0.95, 2.6, 6.8, {vidrio: 0x24282b, marco: NEGRO, nx: 2});
  ventana('izq', 7.6, 10.6, 0.95, 2.6, 0.08, {vidrio: 0x24282b, marco: NEGRO, nx: 3, saliente: 0.03});
  pano('izq', 11.6, 14.4, 0, 2.5, 0.03, 'metal', 0x5b5d5e);
  // White pillar and side entrance
  caja(3.25, 3.7, 0, 2.7, 5.9, 6.4, 'liso', BLANCO);
  ventana('izq', 3.2, 5.2, 0, 2.4, 5.0, {vidrio: 0x2b2522, marco: MARCO, nx: 2});
  // Main front: brick on the left, shopfront on the right
  ventana('frente', 5.6, 7.0, 0, 2.4, 1.8, {vidrio: 0x2b2a29, marco: MARCO, nx: 2});
  rejilla(9.0, 15.2, 0.15, 2.55, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.8, {vidrio: 0x2a3336, marco: NEGRO}), {margenX: 0.03, margenY: 0});
  // Shopfronts on the avenue
  for (let i = 0; i < 6; i++) {
    const z = 2.0 + i * 4.4;
    ventana('der', z, z + 3.7, 0.12, 2.5, 15.3, {vidrio: 0x2a3336, marco: NEGRO, nx: 3});
  }
  // Columns, running up into the first white band
  for (let i = 0; i < 6; i++) {
    const z = 0.5 + i * 5.45;
    caja(15.75, 16.15, 0, 2.9, z, z + 0.45, 'concreto', GRIS);
  }
  caja(4.4, 4.8, 0, 2.9, 0.3, 0.95, 'concreto', GRIS);

  // Front planter with hedge and dark picket fence
  caja(4.4, 15.3, 0, 0.4, -1.4, 0.4, 'ladrillo', LADRILLO);
  // Brick return joining the planter to the recessed ground-floor wall
  caja(7.2, 8.8, 0, 0.38, 0.3, 1.9, 'ladrillo', LADRILLO);
  caja(4.4, 15.3, 0.4, 0.48, -1.45, -1.2, 'concreto', 0x8f8578);
  caja(4.6, 15.1, 0.4, 0.85, -1.15, -0.55, 'liso', 0xa79b2c);
  caja(4.6, 15.1, 0.4, 1.15, -0.55, 0.3, 'liso', 0x48632f);
  baranda('frente', 4.4, 15.3, 0.48, -1.38, {alto: 0.75, color: 0x2e2825, cada: 0.28});

  // ---------- Dark core behind the window strips ----------
  caja(4.32, 16.38, 3.9, 12.55, 0.12, 28.88, 'liso', NUCLEO);
  caja(4.32, 16.38, 12.55, 14.3, 0.12, 24.88, 'liso', NUCLEO);
  caja(2.32, 4.4, 3.9, 12.55, 17.9, 28.88, 'liso', NUCLEO);
  caja(2.32, 4.4, 12.55, 14.3, 17.9, 24.88, 'liso', NUCLEO);

  // ---------- White bands ----------
  // First band projects to the left over the entrance
  caja(3.0, 16.5, 2.7, 4.0, 0, 15, 'liso', BLANCO);
  caja(4.2, 16.5, 2.7, 4.0, 15, 29, 'liso', BLANCO);
  caja(2.2, 4.2, 2.7, 4.0, 18, 29, 'liso', BLANCO);
  for (let k = 0; k < 3; k++) {
    const y0 = V0 + HV + k * PASO, y1 = V0 + (k + 1) * PASO;
    caja(4.2, 16.5, y0, y1, 0, 29, 'liso', BLANCO);
    caja(2.2, 4.2, y0, y1, 18, 29, 'liso', BLANCO);
  }
  caja(4.2, 16.5, 14.2, 15.3, 0, 25, 'liso', BLANCO);
  caja(2.2, 4.2, 14.2, 15.3, 18, 25, 'liso', BLANCO);

  // ---------- Windows ----------
  for (let k = 0; k < 4; k++) {
    const zf = k === 3 ? 24.88 : 28.88;
    fila('frente', 4.32, 16.38, 0.12, rFrente, k);
    fila('izq', 0.12, 15.0, 4.32, rIzq, k);
    fila('der', 0.12, zf, 16.38, k === 3 ? rDerAtico : rDer, k);
    fila('izq', 18.0, zf, 2.32, k === 3 ? rTras.slice(0, 7) : rTras, k);
    fila('fondo', 2.32, 16.38, zf, rFrente, k);
  }

  // ---------- Stair tower on the left side ----------
  caja(2.0, 5.6, 0, 17.8, 15, 18, 'liso', BLANCO);
  caja(1.92, 5.68, 17.8, 17.95, 14.92, 18.08, 'liso', GRIS);
  for (let k = 0; k < 5; k++) {
    const y = 3.9 + k * PASO;
    ventana('izq', 17.1, 17.6, y, y + 2.3, 2.0, {vidrio: 0x34363a, marco: MARCO, grosor: 0.05, ny: 2});
  }
  ventana('frente', 3.0, 3.8, 16.4, 17.1, 15, {vidrio: 0x34363a, marco: MARCO});

  // ---------- Roof ----------
  techo(4.5, 16.2, 0.3, 24.7, 15.32, 'concreto', CUBIERTA);
  techo(2.5, 4.5, 18.3, 24.7, 15.32, 'concreto', CUBIERTA);
  techo(2.5, 16.2, 25.1, 28.7, 12.57, 'concreto', CUBIERTA);
  const reja = {alto: 1.0, color: NEGRO, cada: 0.2};
  baranda('frente', 4.3, 16.4, 15.3, 0.12, reja);
  baranda('izq', 0.12, 15.0, 15.3, 4.32, reja);
  baranda('der', 0.12, 24.9, 15.3, 16.38, {alto: 1.0, color: NEGRO, cada: 0.25});
  baranda('fondo', 2.3, 16.4, 12.55, 28.88, {alto: 1.0, color: NEGRO, cada: 0.3});
  baranda('der', 25, 28.88, 12.55, 16.38, {alto: 1.0, color: NEGRO, cada: 0.25});
  baranda('izq', 25, 28.88, 12.55, 2.32, {alto: 1.0, color: NEGRO, cada: 0.25});

  // Set-back penthouse with sloped roof
  const px0 = 6.5, px1 = 14.5, pz0 = 10, pzm = 15, pz1 = 21;
  caja(px0, px1, 15.3, 17.4, pz0, pz1, 'liso', BLANCO);
  inclinado(px0, px1, 17.4, pz0, 18.35, pzm, 'concreto', GRIS);
  inclinado(px0, px1, 18.35, pzm, 17.4, pz1, 'concreto', GRIS);
  for (const x of [px0, px1]) {
    cuad([x, 17.4, pz0], [x, 17.4, pz1], [x, 18.35, pzm], [x, 18.35, pzm], 'liso', BLANCO);
  }
  rejilla(pz0 + 0.4, pz1 - 0.4, 15.7, 17.1, 5, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, px1, {vidrio: 0x3a3a3c, marco: MARCO, nx: 2}), {margenX: 0.2, margenY: 0});
  rejilla(px0 + 0.4, px1 - 0.4, 15.4, 17.2, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, pz0, {vidrio: 0x3a3a3c, marco: MARCO, nx: 2}), {margenX: 0.15, margenY: 0});

  // Terrace canopy and planter on the left edge
  caja(4.5, 6.6, 17.1, 17.25, 9.6, 13.4, 'metal', 0x4b3d36);
  caja(4.6, 4.7, 15.3, 17.1, 9.8, 9.9, 'metal', NEGRO);
  caja(4.6, 4.7, 15.3, 17.1, 13.1, 13.2, 'metal', NEGRO);
  caja(4.6, 5.2, 15.3, 15.7, 10.2, 12.8, 'concreto', GRIS);
  caja(4.65, 5.15, 15.7, 16.3, 10.3, 12.7, 'liso', 0x48632f);

  // ---------- Low rear annex ----------
  caja(0.2, 5.5, 0, 3.0, 28.4, 35.0, 'ladrillo', LADRILLO);
  caja(0.15, 5.55, 3.0, 3.15, 29.0, 35.05, 'concreto', GRIS);
  ventana('fondo', 1.0, 4.6, 1.0, 2.4, 35.0, {vidrio: 0x34363a, marco: MARCO, nx: 3});
  ventana('fondo', 8.0, 14.0, 0.9, 2.4, 28.5, {vidrio: 0x34363a, marco: MARCO, nx: 5});

  // ---------- Signs and facade fittings ----------
  aviso('frente', 3.3, 5.1, 3.0, 3.3, -0.02, 'CALLE 84  Nº 11-20', {fondo: BLANCO, tinta: 0x77736c});
  aviso('frente', 15.7, 16.3, 3.6, 3.9, -0.02, 'CARRERA 11', {fondo: 0x1f5a43, tinta: 0xffffff});
  caja(4.1, 4.2, 3.75, 3.9, -0.3, 0, 'metal', NEGRO);
  caja(16.1, 16.2, 3.92, 4.02, -0.35, 0.05, 'metal', 0xdddddd);
}
