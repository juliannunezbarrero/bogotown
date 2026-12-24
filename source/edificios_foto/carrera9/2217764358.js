export const medidas = { ancho: 18.8, fondo: 29.7, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5644c, LAD2 = 0x9c5c46, LOSA = 0x8b8780, REM = 0x8a5341;
  const MARCO = 0x2b2826, VID = 0x46535f, AZUL = 0x3d5068, CLARO = 0xa9afb0;
  const H = 16.0, SL = 15.4, BASE = 1.3, PISO = 2.75, N = 5;
  const op = (vidrio, nx, ny) => ({ vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: ny });

  // ---------- Main volumes: two staggered brick blocks ----------
  caja(0, 9.4, 0, SL, 6.75, 28.5, 'ladrillo', LAD);
  caja(9.4, 17.9, 0, SL, 1.2, 20, 'ladrillo', LAD);
  // blank projecting front body
  caja(9.4, 14.4, 0, H, 0.45, 1.2, 'ladrillo', LAD2);
  // projecting bay and blank pier on the right side
  caja(17.9, 18.35, 0, H + 0.45, 6.5, 11.4, 'ladrillo', LAD2);
  caja(14.6, 17.9, SL, H + 0.45, 6.5, 11.4, 'ladrillo', LAD2);
  caja(17.9, 18.5, 0, H, 16.6, 20, 'ladrillo', LAD);

  // ---------- Flat roofs and parapets ----------
  techo(0.2, 9.2, 6.95, 28.3, SL + 0.02, 'concreto', LOSA);
  techo(9.6, 17.7, 1.4, 19.8, SL + 0.02, 'concreto', LOSA);
  const t = 0.2;
  // left block
  caja(0, 9.4, SL, H, 6.75, 6.75 + t, 'ladrillo', LAD);
  caja(0, 9.4, SL, H, 28.5 - t, 28.5, 'ladrillo', LAD);
  caja(0, t, SL, H, 6.75 + t, 28.5 - t, 'ladrillo', LAD);
  caja(9.4 - t, 9.4, SL, H, 6.75 + t, 28.5 - t, 'ladrillo', LAD);
  // right block
  caja(9.4, 17.9, SL, H, 1.2, 1.2 + t, 'ladrillo', LAD);
  caja(9.4, 17.9, SL, H, 20 - t, 20, 'ladrillo', LAD);
  caja(9.4, 9.4 + t, SL, H, 1.2 + t, 6.75, 'ladrillo', LAD);
  caja(17.9 - t, 17.9, SL, H, 1.2 + t, 6.5, 'ladrillo', LAD);
  caja(17.9 - t, 17.9, SL, H, 11.4, 20 - t, 'ladrillo', LAD);
  // thin dark copings
  const y1 = H + 0.05;
  caja(0, 9.4, H, y1, 6.75, 6.75 + t, 'concreto', REM);
  caja(0, t, H, y1, 6.75 + t, 28.5, 'concreto', REM);
  caja(9.4, 14.4, H, y1, 0.45, 1.2, 'concreto', REM);
  caja(14.4, 17.9, H, y1, 1.2, 1.2 + t, 'concreto', REM);
  caja(17.9 - t, 17.9, H, y1, 1.2 + t, 6.5, 'concreto', REM);
  caja(17.9 - t, 17.9, H, y1, 11.4, 16.6, 'concreto', REM);
  caja(17.7, 18.5, H, y1, 16.6, 20, 'concreto', REM);
  // stair / lift core on the roof
  caja(10.6, 14.6, SL, 17.1, 7.6, 12.2, 'ladrillo', LAD2);
  techo(10.6, 14.6, 7.6, 12.2, 17.12, 'concreto', LOSA);
  ventana('der', 11.5, 12.1, 16.2, 16.9, 14.6, op(VID, 1, 1));

  // ---------- Windows, storey by storey ----------
  for (let i = 0; i < N; i++) {
    const f = BASE + i * PISO;
    const top = f + 2.3;
    const bajo = i === 0;

    // FRONT, recessed left block: small + tall window
    ventana('frente', 5.5, 6.2, top - 0.75, top - 0.15, 6.75, op(VID, 1, 1));
    ventana('frente', 7.1, 8.1, top - 1.45, top, 6.75, op(i % 2 ? CLARO : VID, 2, 1));

    // FRONT, projecting body: pair of narrow windows
    ventana('frente', 12.75, 13.2, top - 0.85, top, 0.45, op(VID, 1, 1));
    ventana('frente', 13.45, 13.95, top - 0.95, top, 0.45, op(VID, 1, 1));

    // FRONT, set-back right part
    ventana('frente', 14.65, 15.0, top - 0.6, top - 0.1, 1.2, op(VID, 1, 1));
    ventana('frente', 15.75, 16.15, top - 0.7, top, 1.2, op(VID, 1, 1));
    ventana('frente', 16.75, 17.7, top - 1.6, top, 1.2, op(i > 2 ? CLARO : VID, 2, 1));

    // RIGHT SIDE, first section
    ventana('der', 1.45, 2.6, top - 1.4, top, 17.9, op(CLARO, bajo ? 5 : 2, 1));
    ventana('der', 4.1, 5.6, top - 1.4, top, 17.9, op(AZUL, bajo ? 6 : 1, bajo ? 1 : 2));

    // RIGHT SIDE, bay with corner window
    ventana('der', 6.56, 8.8, top - 1.75, top + 0.15, 18.35, op(AZUL, bajo ? 8 : 2, 1));
    ventana('frente', 17.95, 18.33, top - 1.75, top + 0.15, 6.5, op(AZUL, 1, 1));
    if (!bajo) {
      caja(18.35, 18.4, top - 1.32, top - 1.26, 6.56, 8.8, 'metal', MARCO);
    }

    // RIGHT SIDE, recessed section between bay and pier
    ventana('der', 11.6, 13.1, top - 1.8, top, 17.9, op(i === 3 ? AZUL : CLARO, bajo ? 7 : 2, 1));
    if (!bajo) {
      caja(17.9, 17.97, top - 1.36, top - 1.3, 11.6, 13.1, 'metal', MARCO);
      // blinds seen as horizontal bands
      if (i === 2 || i === 4) {
        for (let k = 0; k < 4; k++) {
          const yb = top - 0.25 - k * 0.27;
          pano('der', 11.7, 13.0, yb - 0.1, yb, 17.94, 'liso', 0xd6d4ce);
        }
      }
    }
    ventana('der', 14.9, 16.35, top - 1.45, top, 17.9, op(i === 1 ? VID : CLARO, bajo ? 7 : 2, 1));
    if (i === 2) {
      for (let k = 0; k < 5; k++) {
        const yb = top - 0.12 - k * 0.27;
        pano('der', 15.0, 16.25, yb - 0.11, yb, 17.94, 'liso', 0xd6d4ce);
      }
    }

    // RIGHT SIDE of the rear block
    ventana('der', 21.2, 22.6, top - 1.35, top, 9.4, op(VID, 2, 1));
    ventana('der', 24.5, 26.0, top - 1.35, top, 9.4, op(CLARO, 2, 1));

    // LEFT SIDE (inferred, same rhythm)
    ventana('izq', 9.4, 10.9, top - 1.4, top, 0, op(VID, 2, 1));
    ventana('izq', 13.0, 14.5, top - 1.4, top, 0, op(CLARO, 2, 1));
    ventana('izq', 17.0, 17.7, top - 0.75, top - 0.1, 0, op(VID, 1, 1));
    ventana('izq', 20.2, 21.7, top - 1.4, top, 0, op(VID, 2, 1));
    ventana('izq', 24.2, 25.7, top - 1.4, top, 0, op(CLARO, 2, 1));

    // BACK (inferred)
    ventana('fondo', 1.4, 3.0, top - 1.4, top, 28.5, op(VID, 2, 1));
    ventana('fondo', 4.4, 5.0, top - 0.75, top - 0.1, 28.5, op(VID, 1, 1));
    ventana('fondo', 6.4, 8.0, top - 1.4, top, 28.5, op(CLARO, 2, 1));
    if (!bajo) ventana('fondo', 11.0, 12.5, top - 1.4, top, 20, op(VID, 2, 1));
    ventana('fondo', 14.8, 16.3, top - 1.4, top, 20, op(CLARO, 2, 1));
  }

  // ---------- Rear entrance (inferred) ----------
  caja(10.8, 12.8, 2.45, 2.6, 19.9, 20.08, 'concreto', LOSA);
  ventana('fondo', 11.0, 12.6, 0.05, 2.4, 20, op(VID, 2, 1));

  // ---------- Small yellow plates on the brickwork ----------
  caja(3.7, 4.35, 6.0, 6.32, 6.71, 6.75, 'liso', 0xb9ac3a);
  caja(18.5, 18.54, 6.0, 6.32, 19.1, 19.75, 'liso', 0xc2a53c);
}
