export const medidas = { ancho: 10, fondo: 18.2, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd6d7d5, PANEL = 0xc6c8c7, GRIS = 0x8d9294;
  const VID = 0x66988c, VID2 = 0x79a99c, OSC = 0x596467, MUL = 0x47685f;
  const B = 17.4;   // back plane
  const F = -0.56;  // curtain wall volume plane

  // ---------- Massing ----------
  caja(0, 10, 0, 3.7, 0.8, B, 'liso', W);          // ground floor, behind the recess
  caja(0, 2.75, 0, 3.7, 0, 0.8, 'liso', W);        // left ground bay
  caja(5.9, 10, 0, 3.7, 0, 0.8, 'liso', W);        // garage bay
  caja(2.75, 5.9, 3.2, 3.7, 0, 0.8, 'liso', W);    // lintel over entrances
  caja(4.1, 4.5, 0, 3.2, 0, 0.8, 'liso', W);       // pillar between entrances
  caja(0, 10, 3.7, 16.5, 0, B, 'liso', W);         // upper floors
  caja(4.05, 10, 3.5, 16.6, F, 0, 'liso', W);      // projecting curtain wall volume

  // ---------- Roof and parapets ----------
  techo(0.2, 9.8, 0.2, B - 0.2, 16.53, 'concreto', 0x9a9a95);
  caja(0, 4.05, 16.5, 17.3, 0, 0.2, 'liso', W);
  caja(0, 0.2, 16.5, 17.3, 0.2, B, 'liso', W);
  caja(9.8, 10, 16.5, 17.3, 3, B, 'liso', W);
  caja(0.2, 9.8, 16.5, 17.3, B - 0.2, B, 'liso', W);
  // tall panelled crown over the glass
  caja(4.05, 10, 16.6, 18.6, F, F + 0.2, 'liso', W2);
  caja(4.05, 4.25, 16.5, 18.6, F + 0.2, 3, 'liso', W2);
  caja(9.8, 10, 16.5, 18.6, F + 0.2, 3, 'liso', W2);
  rejilla(4.15, 9.9, 16.75, 18.5, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.015, 'liso', PANEL);
    // faint perforation bands
    for (let k = 1; k < 5; k++) {
      const y = y0 + (y1 - y0) * k / 5;
      pano('frente', a0 + 0.12, a1 - 0.12, y - 0.02, y + 0.02, F - 0.025, 'liso', 0xb2b5b5);
    }
  }, { margenX: 0.05, margenY: 0.05 });
  // stair / machine room at the rear
  caja(0.8, 4.2, 16.5, 18.5, 11.5, 15.5, 'liso', W2);
  ventana('der', 12.6, 13.5, 16.6, 18.3, 4.2, { vidrio: OSC, marco: GRIS });
  caja(6.2, 7.6, 16.5, 17.5, 9, 10.4, 'metal', 0xa4a8a9);

  // ---------- Left bays: stairwell windows ----------
  const filas = [[4.0, 6.75], [7.25, 10.6], [11.1, 13.4], [13.9, 16.0]];
  for (const [y0, y1] of filas) {
    ventana('frente', 0.35, 2.6, y0, y1, 0, { vidrio: OSC, marco: 0xc9cccb, nx: 2, ny: 2, grosor: 0.06 });
    ventana('frente', 2.85, 4.0, y0, y1, 0, { vidrio: OSC, marco: 0xc9cccb, nx: 1, ny: 5, grosor: 0.05 });
    // safety rails across the openings
    for (const h of [0.45, 0.9]) {
      caja(0.4, 2.55, y0 + h, y0 + h + 0.035, -0.045, 0, 'metal', 0xb9bdbd);
    }
  }
  // ground floor window
  ventana('frente', 0.35, 2.6, 1.7, 3.2, 0, { vidrio: OSC, marco: 0xc9cccb, nx: 3, ny: 2, grosor: 0.06 });
  caja(0, 2.75, 0, 0.25, -0.03, 0, 'concreto', 0xa7a8a4);

  // ---------- Green glass curtain wall ----------
  const gx0 = 4.17, gx1 = 9.45;
  const ys = [4.0, 5.4, 7.0, 8.9, 11.0, 13.1, 14.5, 16.5];
  const n = 4, dx = (gx1 - gx0) / n;
  for (let j = 0; j < ys.length - 1; j++) {
    for (let i = 0; i < n; i++) {
      const c = (i * 2 + j * 3) % 5 === 0 ? VID2 : VID;
      pano('frente', gx0 + i * dx, gx0 + (i + 1) * dx, ys[j], ys[j + 1], F - 0.02, 'vidrio', c);
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = gx0 + i * dx;
    caja(x - 0.022, x + 0.022, 4.0, 16.5, F - 0.05, F, 'metal', MUL);
  }
  for (const y of ys) {
    caja(gx0, gx1, y - 0.022, y + 0.022, F - 0.045, F, 'metal', MUL);
  }
  // glazed return on the left flank of the projection
  pano('izq', F + 0.06, -0.08, 4.0, 16.5, 4.035, 'vidrio', VID);

  // ---------- Entrances (recessed) ----------
  ventana('frente', 2.8, 4.08, 0.05, 3.15, 0.8, { vidrio: 0x6d7f7c, marco: 0xb4b9b9, nx: 2, ny: 2 });
  ventana('frente', 4.55, 5.85, 0.05, 2.5, 0.8, { vidrio: 0x56635f, marco: 0xb4b9b9, nx: 2, ny: 1 });
  aviso('frente', 4.6, 5.8, 2.6, 3.1, 0.76, 'IGLESIA ADVENTISTA', { fondo: 0x6f7678, tinta: 0xffffff });
  caja(3.41, 3.45, 0.9, 1.6, 0.72, 0.8, 'metal', 0xd0d3d3);
  caja(5.1, 5.14, 0.9, 1.6, 0.72, 0.8, 'metal', 0xd0d3d3);

  // ---------- Garage door ----------
  pano('frente', 6.1, 9.6, 0.05, 2.9, -0.015, 'liso', 0xeeeeea);
  for (let k = 0; k <= 9; k++) {
    const y = 0.08 + k * 0.31;
    caja(6.1, 9.6, y - 0.015, y + 0.015, -0.035, 0, 'liso', 0xb9bbb8);
  }
  caja(6.02, 6.1, 0, 2.96, -0.06, 0, 'metal', 0xc4c7c6);
  caja(9.6, 9.68, 0, 2.96, -0.06, 0, 'metal', 0xc4c7c6);
  caja(6.02, 9.68, 2.9, 2.98, -0.06, 0, 'metal', 0xc4c7c6);

  // ---------- Back facade ----------
  for (const [y0, y1] of filas) {
    const s = y0 + 0.7, t = Math.min(y1, s + 1.7);
    rejilla(0.6, 9.4, s, t, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: OSC, marco: 0xc9cccb, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
  }
  ventana('fondo', 1.0, 2.1, 0.05, 2.4, B, { vidrio: OSC, marco: GRIS });
  ventana('fondo', 4.0, 6.0, 1.1, 2.6, B, { vidrio: OSC, marco: 0xc9cccb, nx: 2 });
  ventana('fondo', 7.0, 9.0, 1.1, 2.6, B, { vidrio: OSC, marco: 0xc9cccb, nx: 2 });
}
