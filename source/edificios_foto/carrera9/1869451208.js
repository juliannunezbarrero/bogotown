export const medidas = { ancho: 16.5, fondo: 22.2, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5745, LAD2 = 0x84503f, TECHO = 0xb3b1a7, REMATE = 0x6f4537;
  const VID = 0x3c4a55, MARCO = 0x2b2826, CLARO = 0xc9c7bf, CONC = 0x9a948a;
  const PISO = 2.8;

  // Brick volume with a sloped top profile, extruded in depth
  function volumen(z0, z1, pts, color){
    const base = Math.min(...pts.map(p => p[1])) - 0.4;
    const n = pts.length, a = pts[0], b = pts[n - 1];
    caja(a[0], b[0], 0, base, z0, z1, 'ladrillo', color);
    for (let i = 0; i < n - 1; i++){
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      for (const z of [z0, z1])
        cuad([xa, base, z], [xb, base, z], [xb, yb, z], [xa, ya, z], 'ladrillo', color);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', TECHO);
      // dark coping along the front and back edges
      for (const [z, s] of [[z0, -0.05], [z1, 0.05]])
        cuad([xa, ya - 0.16, z + s], [xb, yb - 0.16, z + s], [xb, yb, z + s], [xa, ya, z + s], 'liso', REMATE);
      for (const [z, s] of [[z0, -0.05], [z1, 0.05]])
        cuad([xa, ya, z], [xb, yb, z], [xb, yb, z + s], [xa, ya, z + s], 'liso', REMATE);
    }
    for (const p of [a, b])
      cuad([p[0], base, z0], [p[0], base, z1], [p[0], p[1], z1], [p[0], p[1], z0], 'ladrillo', color);
  }
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx || 1, ny: ny || 1 });

  // ---- Massing: staggered brick bodies with slanted tops ----
  volumen(1.0, 15.0, [[0.1, 13.6], [0.7, 14.2], [2.8, 11.9]], LAD);
  volumen(3.2, 15.0, [[2.8, 11.3], [5.0, 12.1]], LAD2);
  volumen(1.8, 22.1, [[5.0, 12.0], [8.0, 13.3]], LAD);
  volumen(2.4, 22.1, [[8.0, 12.2], [11.2, 13.5]], LAD2);
  volumen(0.0, 18.0, [[11.2, 12.7], [13.9, 14.0]], LAD);
  volumen(0.6, 18.0, [[13.9, 13.7], [15.0, 13.8], [15.8, 12.8], [16.4, 11.4]], LAD);

  // Chimneys
  caja(0.5, 1.2, 13.4, 14.85, 4.0, 4.9, 'ladrillo', LAD2);
  caja(0.42, 1.28, 14.85, 15.0, 3.92, 4.98, 'concreto', CONC);
  caja(14.2, 15.0, 13.4, 14.5, 9.0, 10.0, 'ladrillo', LAD2);
  caja(14.12, 15.08, 14.5, 14.62, 8.92, 10.08, 'concreto', CONC);

  // Rooftop frame beside the right-hand gable
  caja(9.6, 9.85, 12.4, 14.1, 3.0, 3.3, 'ladrillo', LAD2);
  caja(9.6, 11.25, 13.85, 14.1, 3.0, 3.3, 'ladrillo', LAD2);
  caja(9.6, 9.85, 12.4, 14.1, 6.0, 6.3, 'ladrillo', LAD2);
  caja(9.6, 11.25, 13.85, 14.1, 6.0, 6.3, 'ladrillo', LAD2);
  caja(9.6, 9.85, 13.85, 14.1, 3.3, 6.0, 'ladrillo', LAD2);

  // ---- Main facade ----
  // Attic window in the left gable, light frame
  ventana('frente', 0.35, 1.65, 11.6, 12.6, 1.0, { vidrio: VID, marco: CLARO, nx: 2 });
  for (let f = 0; f < 4; f++){
    const y = f * PISO;
    // left wing: dark horizontal opening and narrow slit
    ventana('frente', 0.35, 1.65, y + 0.9, y + 2.3, 1.0, op(2));
    ventana('frente', 2.1, 2.45, y + 0.9, y + 2.3, 1.0, op());
    // recessed link: wide window
    ventana('frente', 3.05, 4.8, y + 0.8, y + 2.35, 3.2, op(2));
    // right gable: large picture window
    ventana('frente', 11.5, 13.5, y + 0.7, y + 2.3, 0.0, op(3));
    // far right body: slit and picture window
    ventana('frente', 14.15, 14.5, y + 0.7, y + 2.3, 0.6, op());
    ventana('frente', 14.85, 16.15, y + 0.6, y + 2.1, 0.6, op(2));
    // central bodies
    if (f > 0){
      ventana('frente', 5.4, 7.5, y + 0.7, y + 2.3, 1.8, op(3));
      ventana('frente', 8.5, 10.7, y + 0.1, y + 2.3, 2.4, op(3));
      caja(8.2, 11.2, y - 0.15, y + 0.05, 1.4, 2.45, 'concreto', CONC);
      baranda('frente', 8.2, 11.2, y + 0.05, 1.45, { alto: 0.95, color: MARCO, cada: 0.3 });
    }
  }
  // Entrance
  ventana('frente', 5.4, 7.5, 0.05, 2.35, 1.8, op(3));
  caja(5.1, 7.8, 2.5, 2.68, 0.7, 1.85, 'concreto', CONC);
  ventana('frente', 8.5, 10.7, 0.7, 2.3, 2.4, op(3));

  // ---- Side facades ----
  for (let f = 0; f < 4; f++){
    const y = f * PISO;
    for (const z of [2.4, 6.4, 10.4])
      ventana('izq', z, z + 1.8, y + 0.8, y + 2.3, 0.1, op(2));
    ventana('izq', 13.1, 13.6, y + 0.8, y + 2.3, 0.1, op());
    for (const z of [2.2, 6.6, 11.0])
      ventana('der', z, z + 2.0, y + 0.8, y + 2.3, 16.4, op(2));
    ventana('der', 14.6, 15.1, y + 0.8, y + 2.3, 16.4, op());
    ventana('izq', 17.2, 19.2, y + 0.8, y + 2.3, 5.0, op(2));

    // ---- Back facade ----
    ventana('fondo', 0.5, 2.3, y + 0.8, y + 2.3, 15.0, op(2));
    ventana('fondo', 3.2, 4.6, y + 0.8, y + 2.3, 15.0, op(2));
    ventana('fondo', 5.5, 7.5, y + 0.8, y + 2.3, 22.1, op(2));
    ventana('fondo', 8.6, 10.6, y + 0.8, y + 2.3, 22.1, op(2));
    ventana('fondo', 11.7, 13.4, y + 0.8, y + 2.3, 18.0, op(2));
    ventana('fondo', 14.4, 16.0, y + 0.8, y + 2.3, 18.0, op(2));
  }
}
