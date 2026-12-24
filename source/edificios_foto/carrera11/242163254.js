export const medidas = { ancho: 15.4, fondo: 26.9, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cfb3, CREMA2 = 0xd0c5a6, BLANCO = 0xe9e7df, SOFITO = 0xb5aa8d;
  const BORDE = 0x6b665c, ALF = 0x6e5a48, MARCO = 0xe4e4de, VID = 0x56697a, VIDP = 0x8d9490, OSC = 0x2f3133;
  const XR = 14.2; // right-hand wall of the upper floors

  // ---------- massing ----------
  caja(1.2, XR, 0, 12.95, 1.3, 26.7, 'concreto', CREMA);
  // ground floor, set back under the projecting upper floors
  caja(0.7, 6.4, 0, 3.9, 1.25, 5.6, 'concreto', CREMA);
  caja(6.4, XR, 0, 3.9, 1.1, 2.0, 'concreto', CREMA);
  // projecting upper volumes: left corner and right front
  caja(0.4, 6.6, 3.8, 11.9, 1.1, 5.8, 'concreto', CREMA);
  caja(6.4, XR, 3.8, 11.9, 0.3, 2.0, 'concreto', CREMA);
  // lower edge bands of the overhangs
  caja(0.38, 6.4, 3.74, 3.86, 1.08, 5.8, 'liso', SOFITO);
  caja(6.38, XR + 0.02, 3.74, 3.86, 0.28, 2.0, 'liso', SOFITO);

  // tall top fascia, projecting beyond the walls
  caja(0.05, 6.4, 11.8, 13.1, 0.75, 5.95, 'concreto', CREMA);
  caja(6.1, XR + 0.3, 11.8, 13.1, -0.2, 2.2, 'concreto', CREMA);
  caja(1.05, 1.6, 11.8, 13.1, 5.9, 26.8, 'concreto', CREMA);
  // roof edge flashing and eaves
  caja(0.02, 6.4, 13.1, 13.2, 0.71, 5.99, 'liso', BORDE);
  caja(6.06, XR + 0.34, 13.1, 13.2, -0.25, 2.24, 'liso', BORDE);
  caja(1.02, 1.7, 13.1, 13.2, 5.95, 26.84, 'liso', BORDE);
  caja(1.3, XR + 0.32, 12.85, 13.05, 2.1, 26.82, 'liso', CREMA2);
  caja(XR + 0.18, XR + 0.35, 13.05, 13.15, 2.2, 26.84, 'liso', BORDE);
  caja(1.3, XR + 0.35, 13.05, 13.15, 26.68, 26.84, 'liso', BORDE);
  techo(1.6, XR + 0.2, 2.2, 26.7, 13.07, 'concreto', 0x8b877d);

  // white painted side and rear walls
  pano('der', 2.0, 26.7, 0, 12.85, XR + 0.015, 'concreto', BLANCO);
  pano('fondo', 1.2, XR, 0, 12.85, 26.715, 'concreto', BLANCO);

  // ---------- window with upper transom and brown sill ----------
  function vent(cara, a0, a1, y0, y1, p, nx, vidrio, transom) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio, marco: MARCO, nx: nx, ny: 1, grosor: 0.06 });
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    const q0 = Math.min(p - s * 0.02, p + s * 0.06), q1 = Math.max(p - s * 0.02, p + s * 0.06);
    const r0 = Math.min(p - s * 0.02, p + s * 0.1), r1 = Math.max(p - s * 0.02, p + s * 0.1);
    const yt = y0 + (y1 - y0) * 0.68;
    if (cara === 'frente' || cara === 'fondo') {
      if (transom) caja(a0, a1, yt, yt + 0.05, q0, q1, 'metal', MARCO);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, r0, r1, 'liso', ALF);
    } else {
      if (transom) caja(q0, q1, yt, yt + 0.05, a0, a1, 'metal', MARCO);
      caja(r0, r1, y0 - 0.08, y0, a0 - 0.05, a1 + 0.05, 'liso', ALF);
    }
  }

  const pisos = [[4.9, 6.35], [7.6, 9.05], [10.3, 11.7]];

  // ---------- main facade ----------
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    const v = i === 0 ? 0x76858a : VID;
    vent('frente', 0.48, 1.4, y0, y1, 1.1, 1, v, false);
    vent('frente', 2.5, 5.6, y0, y1, 1.1, 3, v, true);
    vent('frente', 6.8, 8.3, y0, y1, 0.3, 2, v, true);
    vent('frente', 8.42, 10.05, y0, y1, 0.3, 2, v, true);
    vent('frente', 10.55, 13.6, y0, y1, 0.3, 3, v, true);
  }
  vent('frente', 0.85, 1.5, 1.8, 3.35, 1.25, 1, VIDP, false);
  vent('frente', 2.0, 5.9, 1.8, 3.35, 1.25, 4, VIDP, true);
  vent('frente', 6.9, 8.5, 1.9, 3.4, 1.1, 2, VIDP, true);
  vent('frente', 8.62, 10.2, 1.9, 3.4, 1.1, 2, VIDP, true);
  vent('frente', 10.6, 13.6, 1.9, 3.4, 1.1, 3, VIDP, true);
  // semi-basement louvred door
  pano('frente', 6.95, 8.7, 0.05, 1.35, 1.08, 'metal', OSC);
  for (let i = 0; i <= 10; i++) {
    const x = 6.95 + i * 0.17;
    caja(x, x + 0.05, 0.05, 1.35, 1.03, 1.11, 'metal', 0x8b8c88);
  }
  // pier between the two ground-floor sections
  caja(6.25, 6.6, 0, 3.85, 1.0, 1.4, 'concreto', CREMA);

  // ---------- left facade (side street, entrance) ----------
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    vent('izq', 1.2, 5.5, y0, y1, 0.4, 2, VID, false);
    vent('izq', 6.3, 8.9, y0, y1, 1.2, 3, VID, true);
    vent('izq', 15.6, 18.8, y0, y1, 1.2, 3, VID, true);
    vent('izq', 21.3, 24.6, y0, y1, 1.2, 3, VID, true);
  }
  vent('izq', 1.5, 5.4, 1.8, 3.35, 0.7, 4, VIDP, true);
  vent('izq', 6.2, 9.0, 1.8, 3.35, 1.2, 3, VIDP, true);
  vent('izq', 15.6, 18.8, 1.8, 3.35, 1.2, 3, VIDP, true);
  vent('izq', 21.3, 24.6, 1.8, 3.35, 1.2, 3, VIDP, true);
  // blank stair panel; the entrance is recessed below it
  caja(1.0, 1.3, 3.1, 11.85, 9.6, 14.6, 'concreto', CREMA);
  caja(1.0, 1.3, 0, 3.1, 9.6, 10.2, 'concreto', CREMA);
  caja(1.0, 1.3, 0, 3.1, 13.4, 14.6, 'concreto', CREMA);
  caja(0.94, 1.1, 3.1, 11.85, 9.5, 9.7, 'concreto', CREMA2);
  caja(1.0, 1.3, 0, 0.35, 10.2, 13.4, 'concreto', 0x9a9488);
  ventana('izq', 10.25, 13.35, 0.35, 3.05, 1.19, { vidrio: 0x39444a, marco: 0x5a5c5a, nx: 4, ny: 2, saliente: 0.04 });
  caja(1.08, 1.2, 1.2, 1.7, 11.75, 11.82, 'metal', 0xb09a5a);

  // ---------- right facade ----------
  const cols = [[3.0, 4.1, 1], [4.7, 7.4, 3], [7.8, 9.6, 2], [13.2, 14.5, 1], [18.0, 20.6, 2], [21.3, 23.0, 2]];
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < cols.length; k++) {
      vent('der', cols[k][0], cols[k][1], pisos[i][0], pisos[i][1], XR + 0.015, cols[k][2], VID, cols[k][2] > 1);
    }
  }
  // small windows directly under the eaves
  const altas = [[3.8, 6.2, 2], [7.5, 8.9, 2], [12.3, 13.5, 1], [17.1, 18.9, 2], [20.0, 21.2, 1]];
  for (let k = 0; k < altas.length; k++) {
    vent('der', altas[k][0], altas[k][1], 11.95, 12.75, XR + 0.015, altas[k][2], VID, false);
  }
  // open casement
  caja(XR, XR + 0.5, 11.97, 12.73, 3.8, 3.85, 'metal', MARCO);
  // pilaster and downpipes
  caja(XR - 0.05, XR + 0.16, 3.5, 12.9, 10.7, 11.2, 'concreto', BLANCO);
  caja(XR - 0.02, XR + 0.12, 3.5, 12.9, 15.6, 15.72, 'liso', 0xd8d5cb);
  caja(XR - 0.02, XR + 0.1, 3.5, 11.9, 2.2, 2.3, 'liso', 0xd8d5cb);
  caja(XR - 0.05, XR + 0.28, 10.9, 12.0, 15.2, 15.6, 'ladrillo', 0xa9745c);

  // ---------- low side extension with spiked fence ----------
  caja(XR, 15.36, 0, 3.6, 1.2, 26.7, 'concreto', BLANCO);
  caja(XR - 0.05, 15.38, 0, 3.9, 1.0, 1.25, 'concreto', CREMA);
  caja(XR - 0.05, 15.4, 3.9, 3.97, 0.96, 1.29, 'liso', CREMA2);
  techo(XR, 15.36, 1.25, 26.7, 3.61, 'concreto', 0x8f8b82);
  baranda('frente', XR + 0.05, 15.33, 3.97, 1.12, { alto: 1.6, color: OSC, cada: 0.13 });
  baranda('der', 1.3, 26.6, 3.6, 15.3, { alto: 1.7, color: OSC, cada: 0.3 });

  // ---------- rear facade ----------
  const pf = [[1.9, 3.35], pisos[0], pisos[1], pisos[2]];
  for (let i = 0; i < 4; i++) {
    vent('fondo', 2.2, 4.8, pf[i][0], pf[i][1], 26.715, 3, VID, true);
    vent('fondo', 6.7, 8.1, pf[i][0], pf[i][1], 26.715, 2, VID, false);
    vent('fondo', 10.2, 12.8, pf[i][0], pf[i][1], 26.715, 3, VID, true);
  }
}
