export const medidas = { ancho: 22.0, fondo: 31.6, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c573f, BR2 = 0x8f4e39, BRL = 0xa65f46;
  const LOSA = 0x77736c, NEGRO = 0x25262a, AZUL = 0x202c48;
  const VID = 0x8f9ca3, VOSC = 0x46545e;
  const filas = [4.5, 7.1, 9.7, 12.3, 14.9];
  const H = 16.8, HB = 16.1, PR = 0.45, T = 0.18;

  // Brick volume with a sunken flat roof; lados = sides that carry a parapet
  function bloque(x0, x1, z0, z1, h, lados, color) {
    const t = h - PR;
    caja(x0, x1, 0, t, z0, z1, 'ladrillo', color);
    techo(x0, x1, z0, z1, t + 0.02, 'concreto', LOSA);
    if (lados.includes('f')) caja(x0, x1, t, h, z0, z0 + T, 'ladrillo', color);
    if (lados.includes('b')) caja(x0, x1, t, h, z1 - T, z1, 'ladrillo', color);
    if (lados.includes('i')) caja(x0, x0 + T, t, h, z0, z1, 'ladrillo', color);
    if (lados.includes('d')) caja(x1 - T, x1, t, h, z0, z1, 'ladrillo', color);
  }
  // Column of identical windows, one per storey
  function columna(cara, a0, a1, p, alto, o) {
    for (const c of filas) ventana(cara, a0, a1, c - alto / 2, c + alto / 2, p, o);
  }
  const normal = { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 };
  const chica = { vidrio: VOSC, marco: NEGRO, grosor: 0.06 };
  const azul = { vidrio: VID, marco: AZUL, nx: 2, ny: 1 };

  // ---------- FRONT TOWER ----------
  bloque(14.05, 19, 0.5, 10, H, 'fbi', BR);
  bloque(19, 20.3, 1.2, 10, H, 'fb', BR);
  bloque(20.3, 21.75, 3, 5, H, 'd', BR);
  bloque(20.3, 21.9, 5, 10, H, 'bd', BR);
  // parapet return where the front part stands ahead of the right part
  caja(19 - T, 19, H - PR, H, 0.5, 1.2, 'ladrillo', BR);

  // Chamfered right corner
  const ax = 20.3, az = 1.2, bx = 21.75, bz = 3;
  cuad([ax, 0, az], [bx, 0, bz], [bx, H, bz], [ax, H, az], 'ladrillo', BRL);
  cuad([ax, H - PR + 0.02, az], [bx, H - PR + 0.02, bz], [ax, H - PR + 0.02, bz],
       [ax, H - PR + 0.02, (az + bz) / 2], 'concreto', LOSA);
  const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
  const dx = (bx - ax) / L, dz = (bz - az) / L;
  function oblicuo(s0, s1, y0, y1, sep, mat, col) {
    const ox = dz * sep, oz = -dx * sep;
    cuad([ax + dx * s0 + ox, y0, az + dz * s0 + oz],
         [ax + dx * s1 + ox, y0, az + dz * s1 + oz],
         [ax + dx * s1 + ox, y1, az + dz * s1 + oz],
         [ax + dx * s0 + ox, y1, az + dz * s0 + oz], mat, col);
  }
  for (const c of filas) {
    oblicuo(0.8, 1.5, c - 0.4, c + 0.4, 0.025, 'metal', NEGRO);
    oblicuo(0.87, 1.43, c - 0.33, c + 0.33, 0.05, 'vidrio', VOSC);
  }

  // Tower front: single window on the left, corner window with projecting brick bays
  columna('frente', 14.9, 16.15, 0.5, 1.25, normal);
  for (let i = 0; i < filas.length; i++) {
    const c = filas[i];
    ventana('frente', 17.75, 18.97, c - 0.65, c + 0.65, 0.5, normal);
    ventana('der', 0.55, 1.15, c - 0.65, c + 0.65, 19, { vidrio: VID, marco: NEGRO });
    const abajo = i === 0 ? 0 : filas[i - 1] + 0.65;
    caja(17.6, 19, abajo, c - 0.65, 0.12, 0.5, 'ladrillo', BR2);
    pano('frente', 17.6, 19, c - 0.72, c - 0.65, 0.11, 'concreto', 0x7d5a4b);
    techo(17.6, 19, 0.12, 0.5, c - 0.64, 'concreto', 0x7d5a4b);
  }
  // Small windows on the set-back front strip and on the right side
  columna('frente', 19.4, 20.0, 1.2, 0.8, chica);
  columna('der', 3.7, 4.5, 21.75, 0.8, chica);
  // Tower back face, visible beside the recess
  columna('fondo', 20.85, 21.55, 10, 1.1, chica);
  // Tower left side
  columna('izq', 2.2, 3.5, 14.05, 1.25, normal);
  columna('izq', 6.2, 7.0, 14.05, 0.8, chica);

  // ---------- REAR RIGHT BLOCK (slightly lower) ----------
  bloque(14.05, 20.6, 10, 13.6, HB, 'd', BR2);
  bloque(14.05, 21.9, 13.6, 24.4, HB, 'fbd', BR);
  caja(14.05, 14.05 + T, HB - PR, HB, 21.4, 24.4, 'ladrillo', BR);
  columna('der', 11.5, 12.6, 20.6, 1.3, normal);
  columna('der', 15.0, 15.8, 21.9, 0.7, chica);
  columna('fondo', 15.2, 16.6, 24.4, 1.25, normal);
  columna('fondo', 19.2, 20.6, 24.4, 1.25, normal);
  columna('izq', 22.4, 23.2, 14.05, 0.8, chica);

  // ---------- SET-BACK LEFT WING ----------
  bloque(2.1, 14.05, 10.25, 21.4, HB, 'fi', BR);
  caja(10.85, 14.05, HB - PR, HB, 21.4 - T, 21.4, 'ladrillo', BR);
  columna('frente', 2.9, 4.1, 10.25, 1.25, azul);
  columna('frente', 5.6, 7.0, 10.25, 1.25, azul);
  // Projecting window bay (white curtains, dark blue frames) held between brick bands
  for (let i = 0; i < filas.length; i++) {
    const c = filas[i];
    ventana('frente', 9.5, 12.0, c - 0.65, c + 0.65, 10.25,
      { vidrio: 0xa3aaad, marco: AZUL, nx: 4, ny: 1 });
    const abajo = i === 0 ? 2.75 : filas[i - 1] + 0.65;
    caja(9.4, 12.1, abajo, c - 0.65, 10.12, 10.25, 'ladrillo', BR2);
  }
  // Courtyard entrance
  ventana('frente', 7.7, 9.1, 0, 2.3, 10.25, { vidrio: VOSC, marco: AZUL, nx: 2, ny: 1 });
  caja(7.5, 9.3, 2.4, 2.55, 10.1, 10.25, 'concreto', 0x8b8074);
  columna('izq', 12.5, 13.8, 2.1, 1.25, normal);
  columna('izq', 16.6, 17.4, 2.1, 0.8, chica);
  columna('fondo', 12.0, 13.1, 21.4, 1.1, chica);

  // ---------- REAR LEFT BLOCK ----------
  bloque(2.15, 10.85, 21.4, 31.45, HB, 'bid', BR);
  bloque(0.1, 2.15, 20.1, 23.9, HB, 'fbi', BR2);
  columna('izq', 21.4, 22.6, 0.1, 1.25, normal);
  columna('izq', 26.0, 27.3, 2.15, 1.25, normal);
  columna('izq', 29.2, 30.0, 2.15, 0.8, chica);
  columna('der', 24.0, 25.3, 10.85, 1.25, normal);
  columna('der', 28.2, 29.0, 10.85, 0.8, chica);
  columna('fondo', 3.4, 4.8, 31.45, 1.25, normal);
  columna('fondo', 6.1, 6.8, 31.45, 0.8, chica);
  columna('fondo', 8.2, 9.6, 31.45, 1.25, normal);

  // ---------- SEMI-BASEMENT VENTS ----------
  const rej = { vidrio: 0x25292c, marco: NEGRO, nx: 6, ny: 1, grosor: 0.05 };
  ventana('frente', 14.8, 16.6, 1.5, 2.0, 0.5, rej);
  ventana('frente', 3.6, 5.4, 1.5, 2.0, 10.25, rej);
  ventana('der', 6.4, 8.2, 1.5, 2.0, 21.9, rej);
  ventana('der', 17.6, 19.4, 1.5, 2.0, 21.9, rej);

  // Low roof hatches, hidden from the street by the parapets
  caja(16, 17.4, H - PR, H - 0.05, 5.5, 6.9, 'concreto', 0x8a857c);
  caja(6.5, 7.9, HB - PR, HB - 0.05, 15, 16.4, 'concreto', 0x8a857c);
  caja(17, 18.4, HB - PR, HB - 0.05, 18, 19.4, 'concreto', 0x8a857c);
}
