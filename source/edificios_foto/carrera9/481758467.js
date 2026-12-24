export const medidas = { ancho: 27.8, fondo: 34.2, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e1d9, CREMA = 0xd3cfc3, ZOCALO = 0x8d8a83, JUNTA = 0xc4c1b8;
  const VID = 0x59646b, MARCO = 0x8b8f90, OSCURO = 0x3f4548, LOSA = 0x9b9a95;
  const H = 13.8, TEJ = 13.2;
  const pisos = [0, 3.4, 6.6, 9.8];

  // Footprint, slightly inset from the irregular lot
  const FL = [0.2, 0], FR = [27.5, 0], BR = [14.2, 19.9], BL = [2.0, 33.6];

  // Inner core and main envelope
  caja(2.2, 13.8, 0, TEJ - 0.05, 0.5, 19.3, 'liso', CREMA);
  pano('frente', FL[0], FR[0], 0, H, 0, 'liso', BLANCO);

  // Oblique wall helper: u metres along the wall, d metres outwards
  function muro(A, B, sx, sz) {
    const dx = B[0] - A[0], dz = B[1] - A[1];
    const L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if (nx * sx + nz * sz < 0) { nx = -nx; nz = -nz; }
    const p = (u, y, d) => [A[0] + ux * u + nx * d, y, A[1] + uz * u + nz * d];
    const q = (u0, u1, y0, y1, d, mat, col) =>
      cuad(p(u0, y0, d), p(u1, y0, d), p(u1, y1, d), p(u0, y1, d), mat, col);
    q(0, L, 0, H, 0, 'liso', BLANCO);
    q(0, L, 0, 0.6, 0.03, 'concreto', ZOCALO);
    for (let k = 1; k < 4; k++) q(0, L, pisos[k] - 0.1, pisos[k] + 0.1, 0.03, 'liso', JUNTA);
    q(0, L, H - 0.3, H, 0.03, 'liso', CREMA);
    cuad(p(0, H, 0.03), p(L, H, 0.03), p(L, H, -0.25), p(0, H, -0.25), 'concreto', LOSA);
    return { L, q };
  }
  function vent(m, u0, u1, y0, y1, n) {
    m.q(u0 - 0.08, u1 + 0.08, y0 - 0.08, y1 + 0.08, 0.04, 'metal', MARCO);
    m.q(u0, u1, y0, y1, 0.06, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const u = u0 + (u1 - u0) * i / n;
      m.q(u - 0.03, u + 0.03, y0, y1, 0.08, 'metal', MARCO);
    }
  }

  const izq = muro(FL, BL, -1, 0);
  const der = muro(FR, BR, 1, 0.6);
  const fon = muro(BR, BL, 0.7, 0.7);

  // Left side: mostly blank at the front, regular windows further back
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 6; i++) {
      const c = 7.4 + i * 4.4;
      vent(izq, c - 1.3, c + 1.3, pisos[k] + 1.1, pisos[k] + 2.55, 3);
    }
  }
  // Right side
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 5; i++) {
      const c = 3.6 + i * 4.1;
      vent(der, c - 1.35, c + 1.35, pisos[k] + 1.1, pisos[k] + 2.55, 3);
    }
  }
  // Back: smaller service windows and a door
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 4; i++) {
      if (k === 0 && i === 1) continue;
      const c = 2.8 + i * 4.4;
      vent(fon, c - 0.9, c + 0.9, pisos[k] + 1.3, pisos[k] + 2.5, 2);
    }
  }
  fon.q(6.4, 8.0, 0, 2.4, 0.05, 'metal', OSCURO);

  // Main facade: wide windows separated by plain white piers
  const centros = [1.95, 5.8, 9.7, 13.7, 17.8, 21.9];
  for (let k = 1; k < 4; k++) {
    const y0 = pisos[k] + 1.05, y1 = pisos[k] + 2.6;
    for (let i = 0; i < centros.length; i++) {
      const c = centros[i], w = i === 0 ? 1.15 : 1.4;
      ventana('frente', c - w, c + w, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
      caja(c - w - 0.12, c + w + 0.12, y0 - 0.17, y0 - 0.07, -0.14, 0.02, 'concreto', JUNTA);
    }
    ventana('frente', 24.5, 25.9, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    caja(24.38, 26.02, y0 - 0.17, y0 - 0.07, -0.14, 0.02, 'concreto', JUNTA);
    // floor line
    caja(0.2, 27.5, pisos[k] - 0.12, pisos[k] + 0.12, -0.06, 0.02, 'liso', JUNTA);
  }

  // Ground floor: darker, wide glazing, entrance with canopy
  for (let i = 0; i < centros.length; i++) {
    const c = centros[i], w = i === 0 ? 1.25 : 1.6;
    if (i === 3) continue;
    ventana('frente', c - w, c + w, 0.9, 2.75, 0, { vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1 });
  }
  ventana('frente', 24.4, 26.0, 0.9, 2.75, 0, { vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1 });
  caja(0.2, 12.0, 0, 0.6, -0.08, 0.02, 'concreto', ZOCALO);
  caja(15.4, 27.5, 0, 0.6, -0.08, 0.02, 'concreto', ZOCALO);
  ventana('frente', 12.2, 15.2, 0.08, 2.75, 0, { vidrio: OSCURO, marco: 0x55595b, nx: 4, ny: 1, grosor: 0.09 });
  caja(12.0, 15.4, 0, 0.08, -0.7, 0.02, 'concreto', LOSA);
  caja(11.7, 15.7, 2.95, 3.15, -1.2, 0.02, 'concreto', CREMA);

  // Parapet coping
  caja(0.2, 27.5, H - 0.3, H, -0.08, 0.02, 'liso', CREMA);
  techo(0.4, 27.2, 0, 0.25, H, 'concreto', LOSA);

  // Flat roof following the irregular footprint
  cuad([FL[0], TEJ, FL[1]], [FR[0], TEJ, FR[1]], [BR[0], TEJ, BR[1]], [BL[0], TEJ, BL[1]], 'concreto', LOSA);

  // Stair and machine room
  caja(5.5, 10.5, TEJ - 0.1, 15.5, 9, 14, 'liso', CREMA);
  caja(5.35, 10.65, 15.5, 15.7, 8.85, 14.15, 'concreto', LOSA);
  pano('frente', 6.2, 7.1, TEJ, 15.2, 8.96, 'metal', MARCO);
  ventana('frente', 8.1, 9.8, 14.2, 15.0, 9, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  // Rooftop equipment
  caja(14.0, 15.8, TEJ - 0.05, 14.3, 7, 8.4, 'metal', 0xa7aaa9);
  caja(16.6, 18.4, TEJ - 0.05, 14.3, 7, 8.4, 'metal', 0xa7aaa9);
  caja(5.0, 7.0, TEJ - 0.05, 14.4, 20, 22, 'concreto', 0xb2b0a9);
}
