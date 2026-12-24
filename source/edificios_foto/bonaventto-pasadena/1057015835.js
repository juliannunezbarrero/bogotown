export const medidas = { ancho: 12.3, fondo: 19.7, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd6d7d5, BR = 0x96503c, GL = 0x46525a, FR = 0xd9d9d4,
        DK = 0x3a332e, GR = 0x8b8c8a, BAR = 0xe2e2de, BEI = 0xcfc8b8;

  // Vertical security bars plus horizontal rails in front of a window
  function reja(a0, a1, y0, y1, p, paso, rails){
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.08, p, 'metal', BAR);
    }
    for (const r of rails){
      const y = y0 + (y1 - y0) * r;
      caja(a0, a1, y - 0.011, y + 0.011, p - 0.085, p, 'metal', BAR);
    }
  }

  // ---------- Main volumes ----------
  caja(0.2, 12.3, 0, 5.3, 1.4, 15.5, 'concreto', W);
  caja(6.92, 12.3, 0, 5.3, 15.5, 19.55, 'concreto', W);

  // Upper right volume, over the garage
  caja(7.0, 12.3, 2.6, 5.3, 0.3, 1.4, 'concreto', W);
  // Garage body and piers
  caja(7.1, 12.3, 0, 2.6, 0.9, 1.4, 'concreto', W);
  caja(11.95, 12.3, 0, 2.6, 0.3, 0.9, 'concreto', W);
  caja(6.6, 7.1, 0, 2.6, 0.3, 1.4, 'ladrillo', BR);

  // Recessed balcony: slab, solid parapet, left pier with brick return
  caja(0.03, 7.0, 2.6, 2.8, 0.02, 1.4, 'concreto', W2);
  caja(0.03, 6.95, 2.6, 3.82, 0, 0.16, 'concreto', W);
  caja(0.03, 6.95, 3.82, 3.88, 0, 0.2, 'liso', W2);
  caja(0.03, 0.6, 2.8, 5.3, 0.16, 1.4, 'concreto', W);
  pano('der', 0.2, 1.4, 2.8, 5.3, 0.615, 'ladrillo', BR);
  caja(6.95, 7.38, 2.8, 5.3, 0.16, 0.35, 'concreto', W);
  caja(6.96, 7.03, 2.6, 5.3, 0.1, 0.17, 'metal', GR);

  // ---------- Roof ----------
  caja(0.03, 12.3, 5.3, 5.5, 0.06, 1.6, 'liso', W2);
  caja(0.03, 12.3, 5.5, 5.74, 0, 0.3, 'liso', W);
  caja(0.03, 12.3, 5.74, 5.8, 0, 0.34, 'liso', GR);
  caja(0.2, 12.3, 5.3, 5.5, 1.6, 15.5, 'concreto', W2);
  caja(6.92, 12.3, 5.3, 5.5, 15.5, 19.55, 'concreto', W2);
  techo(0.2, 12.3, 0.3, 15.5, 5.515, 'concreto', 0x8f8d88);
  techo(6.92, 12.3, 15.5, 19.55, 5.515, 'concreto', 0x8f8d88);
  caja(0.2, 0.38, 5.5, 5.72, 0.3, 15.5, 'concreto', W2);
  caja(12.12, 12.3, 5.5, 5.72, 0.3, 19.55, 'concreto', W2);
  caja(0.38, 6.92, 5.5, 5.72, 15.32, 15.5, 'concreto', W2);
  caja(6.92, 7.1, 5.5, 5.72, 15.5, 19.55, 'concreto', W2);
  caja(7.1, 12.12, 5.5, 5.72, 19.37, 19.55, 'concreto', W2);
  // Low skylight over the stairs
  caja(5.2, 6.8, 5.5, 5.7, 7.0, 8.8, 'concreto', BEI);
  techo(5.3, 6.7, 7.1, 8.7, 5.71, 'vidrio', 0x7f929b);

  // ---------- Upper floor, main facade ----------
  // Balcony: large window and door
  ventana('frente', 0.95, 3.3, 3.2, 5.2, 1.4, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  reja(0.95, 3.3, 3.2, 5.2, 1.4, 0.24, [0.35, 0.7]);
  ventana('frente', 3.4, 4.05, 2.82, 5.2, 1.4, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  reja(3.4, 4.05, 2.82, 5.2, 1.4, 0.2, [0.5]);
  // Wall lamp
  caja(4.48, 4.62, 4.75, 5.0, 1.27, 1.4, 'metal', DK);
  // Second balcony window with sale sign
  ventana('frente', 5.05, 6.9, 3.2, 5.2, 1.4, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  reja(5.05, 6.9, 3.2, 5.2, 1.4, 0.2, [0.35, 0.7]);
  aviso('frente', 5.65, 6.7, 4.45, 4.8, 1.3, 'SE VENDE', {fondo: 0xe8e4de, tinta: 0xc8322b});
  aviso('frente', 5.65, 6.7, 4.12, 4.45, 1.3, '315-357-4179', {fondo: 0xe8e4de, tinta: 0x222222});
  caja(5.65, 6.7, 4.12, 4.8, 1.305, 1.4, 'liso', 0xe8e4de);

  // Right window: three parts, bars and sill
  ventana('frente', 7.42, 11.2, 3.92, 5.24, 0.3, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  reja(7.42, 11.2, 3.92, 5.24, 0.3, 0.19, [0.3, 0.68]);
  caja(7.35, 11.28, 3.83, 3.92, 0.18, 0.3, 'liso', W2);
  caja(8.8, 9.78, 4.2, 5.0, 0.205, 0.3, 'liso', 0xf0f0ec);
  aviso('frente', 8.8, 9.78, 4.75, 5.0, 0.2, 'VENDO', {fondo: 0xf0f0ec, tinta: 0xb0685c});
  aviso('frente', 8.8, 9.78, 4.48, 4.75, 0.2, '311', {fondo: 0xf0f0ec, tinta: 0x222222});
  aviso('frente', 8.8, 9.78, 4.2, 4.48, 0.2, '4496054', {fondo: 0xf0f0ec, tinta: 0x222222});

  // Exterior spotlights
  caja(0.95, 1.1, 2.8, 2.92, -0.14, 0, 'metal', W2);
  caja(5.35, 5.5, 2.85, 2.97, -0.14, 0, 'metal', W2);
  caja(9.52, 9.66, 3.0, 3.3, 0.14, 0.3, 'metal', GR);

  // ---------- Ground floor ----------
  // Living room bay: brick base, window band, chamfered end
  caja(0.2, 4.7, 0, 0.95, 0.9, 1.4, 'ladrillo', BR);
  caja(0.2, 4.7, 0.95, 2.6, 0.95, 1.4, 'concreto', W);
  caja(0.2, 4.75, 0.95, 1.03, 0.84, 1.4, 'liso', W2);
  ventana('frente', 0.35, 4.65, 1.05, 2.4, 0.95, {vidrio: GL, marco: FR, nx: 5, ny: 1});
  reja(0.35, 4.65, 1.05, 2.4, 0.95, 0.22, [0.5]);
  cuad([4.7, 0, 0.9], [5.2, 0, 1.4], [5.2, 0.95, 1.4], [4.7, 0.95, 0.9], 'ladrillo', BR);
  cuad([4.7, 0.95, 0.95], [5.2, 0.95, 1.4], [5.2, 2.4, 1.4], [4.7, 2.4, 0.95], 'vidrio', GL);
  cuad([4.7, 2.4, 0.95], [5.2, 2.4, 1.4], [5.2, 2.6, 1.4], [4.7, 2.6, 0.95], 'liso', W);

  // Main entrance
  caja(5.25, 6.6, 0, 0.15, 0.75, 1.4, 'concreto', 0x9a5a48);
  pano('frente', 5.2, 6.6, 0.15, 2.6, 1.385, 'ladrillo', BR);
  caja(5.42, 6.42, 0.15, 2.3, 1.32, 1.4, 'liso', DK);
  ventana('frente', 6.12, 6.38, 0.35, 2.2, 1.32, {vidrio: GL, marco: DK, grosor: 0.04, saliente: 0.03});
  caja(5.52, 5.57, 1.05, 1.3, 1.27, 1.32, 'metal', 0xb9a46a);

  // White garage door with vertical ribs and glazed upper strip
  caja(7.15, 11.92, 0.03, 2.42, 0.83, 0.9, 'metal', 0xe4e5e3);
  const hojas = 4, g0 = 7.2, gw = (11.87 - 7.2) / hojas;
  for (let i = 0; i < hojas; i++){
    const a = g0 + i * gw, b = a + gw;
    ventana('frente', a + 0.05, b - 0.05, 1.05, 2.33, 0.83, {vidrio: GL, marco: 0xe4e5e3, grosor: 0.05, saliente: 0.04, nx: 5, ny: 1});
    for (let k = 1; k < 6; k++){
      const x = a + gw * k / 6;
      caja(x - 0.015, x + 0.015, 0.1, 1.0, 0.8, 0.83, 'metal', W2);
    }
    if (i > 0) caja(a - 0.02, a + 0.02, 0.05, 2.4, 0.78, 0.83, 'metal', GR);
  }
  caja(9.45, 9.49, 0.95, 1.2, 0.74, 0.83, 'metal', DK);

  // ---------- Rear facade (inferred) ----------
  ventana('fondo', 0.9, 3.0, 3.6, 4.9, 15.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  ventana('fondo', 3.9, 6.0, 3.6, 4.9, 15.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  ventana('fondo', 0.9, 3.7, 0.15, 2.3, 15.5, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  ventana('fondo', 4.6, 5.9, 1.0, 2.3, 15.5, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 7.7, 9.3, 3.6, 4.9, 19.55, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 10.0, 11.6, 3.6, 4.9, 19.55, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 7.7, 9.3, 1.0, 2.3, 19.55, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  caja(10.3, 11.2, 0.03, 2.15, 19.55, 19.6, 'metal', W2);
  // Rear wing side facing the patio; the outer sides are blank party walls
  ventana('izq', 16.6, 18.2, 3.6, 4.9, 6.92, {vidrio: GL, marco: FR, saliente: 0.03, nx: 2, ny: 1});
  ventana('izq', 16.6, 18.2, 1.0, 2.3, 6.92, {vidrio: GL, marco: FR, saliente: 0.03, nx: 2, ny: 1});
}
