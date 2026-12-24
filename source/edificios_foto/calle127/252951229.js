export const medidas = { ancho: 32, fondo: 32.3, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc39c6e, BR2 = 0xb58d62, GRIS = 0xa7aaae, PIZ = 0x3b3d41, NEG = 0x1d1e20;
  const MARCO = 0xc3c7ca, CLARO = 0xb9c5cb, MEDIO = 0x7f929d, OSC = 0x34424c;
  const VERDE = 0x4f6a30;
  const F = [4.6, 7.55, 10.5, 13.45, 16.4];
  const VH = 2.35, PASO = 2.95, TOP = 19.35, ZB = 28;

  // ---------- Ground floor volumes ----------
  caja(0.15, 13.6, 0, 3.75, 1.0, 32, 'ladrillo', BR);
  caja(13.6, 18.5, 0, 3.75, 3.4, 32, 'ladrillo', BR);
  caja(18.5, 31.85, 0, 3.75, 1.0, 32, 'ladrillo', BR);
  techo(0.4, 31.6, 28.1, 31.8, 3.77, 'concreto', 0x8d8a84);

  // ---------- Upper volumes ----------
  caja(7.8, 24.2, 3.75, 16.4, 2.2, ZB, 'ladrillo', BR);
  // brick band that closes the frame at the bottom
  caja(2.1, 29.9, 3.75, 4.6, 0, 2.5, 'ladrillo', BR2);
  // top beam of the frame
  caja(7.8, 24.2, 18.5, TOP, 0, 0.7, 'ladrillo', BR2);

  // set-back penthouse
  caja(7.8, 24.2, 16.4, 18.9, 6, ZB, 'ladrillo', BR);
  caja(12.6, 18.6, 16.4, 18.9, 3.2, 6, 'ladrillo', BR);
  techo(8, 24, 6.2, 27.8, 18.92, 'concreto', 0x918f8a);
  techo(7.8, 24.2, 2.5, 6, 16.42, 'concreto', 0x9a8f82);
  caja(15.75, 16.25, 16.4, 18.5, 0.15, 0.65, 'concreto', PIZ);
  caja(15.75, 16.25, 18.5, 18.9, 0.7, 3.2, 'concreto', PIZ);
  ventana('frente', 7.9, 12.5, 16.45, 18.6, 6, {vidrio: CLARO, marco: MARCO, nx: 3});
  ventana('frente', 18.7, 24.1, 16.45, 18.6, 6, {vidrio: MEDIO, marco: MARCO, nx: 4});
  ventana('frente', 13.0, 15.5, 16.45, 18.3, 3.2, {vidrio: CLARO, marco: MARCO, nx: 2});
  ventana('frente', 16.4, 18.2, 16.45, 18.3, 3.2, {vidrio: OSC, marco: MARCO, nx: 2});
  // machine room
  caja(13.5, 18.5, 18.9, 20.2, 14, 19, 'ladrillo', BR2);

  // ---------- Side wings (mirrored) ----------
  for (let m = 0; m < 2; m++) {
    const X = (a, b) => m ? [32 - b, 32 - a] : [a, b];
    const box = (a, b, y0, y1, z0, z1, mat, col) => {
      const r = X(a, b); caja(r[0], r[1], y0, y1, z0, z1, mat, col);
    };
    const win = (a, b, y0, y1, p, o) => {
      const r = X(a, b); ventana('frente', r[0], r[1], y0, y1, p, o);
    };
    const lado = m ? 'der' : 'izq';
    const pl = m ? 31.85 : 0.15;

    box(2.1, 7.8, 3.75, TOP, 0.25, ZB, 'ladrillo', BR);
    box(2.1, 4.1, 4.6, TOP, 0, 0.25, 'ladrillo', BR);
    box(5.9, 7.8, 4.6, TOP, 0, 0.25, 'ladrillo', BR);
    box(4.1, 5.9, 18.75, TOP, 0, 0.25, 'ladrillo', BR);
    // glazed corner core and brick side body
    box(0.15, 2.1, 3.75, 18.95, 0.15, 2.6, 'liso', GRIS);
    box(0.15, 2.1, 3.75, 19.1, 2.6, ZB, 'ladrillo', BR);
    box(0.05, 2.1, 3.75, 4.6, 0.05, 2.6, 'liso', GRIS);

    const r1 = X(2.4, 7.5);
    techo(r1[0], r1[1], 0.6, 27.7, TOP + 0.02, 'concreto', 0x918f8a);

    for (let i = 0; i < 5; i++) {
      const y = F[i];
      const oscuro = m ? i === 1 : i === 3;
      const arriba = oscuro ? OSC : CLARO;
      const abajo = oscuro ? MEDIO : ((i + m) % 2 ? 0x9fb0b8 : 0xaab8be);
      // window strip between brick piers
      win(4.1, 5.4, y + 0.72, y + VH, 0.25, {vidrio: arriba, marco: MARCO, grosor: 0.05});
      win(5.4, 5.9, y + 0.72, y + VH, 0.25, {vidrio: arriba, marco: MARCO, grosor: 0.06, saliente: 0.1});
      win(4.1, 5.9, y, y + 0.72, 0.25, {vidrio: abajo, marco: MARCO, grosor: 0.05});
      if (i < 4) box(4.1, 5.9, y + VH, y + PASO, 0.08, 0.25, 'liso', GRIS);
      // glazed corner
      win(0.17, 2.08, y + 0.8, y + VH, 0.15, {vidrio: arriba, marco: MARCO, grosor: 0.05});
      win(0.17, 2.08, y, y + 0.8, 0.15, {vidrio: abajo, marco: MARCO, grosor: 0.05});
      ventana(lado, 0.17, 2.55, y + 0.8, y + VH, pl, {vidrio: arriba, marco: MARCO, grosor: 0.05, nx: 2});
      ventana(lado, 0.17, 2.55, y, y + 0.8, pl, {vidrio: abajo, marco: MARCO, grosor: 0.05, nx: 2});
      box(0.05, 2.1, y + VH, i < 4 ? y + PASO : 19.1, 0.05, 2.6, 'liso', GRIS);
      // side facade windows
      const zs = [[6.5, 8.5], [12, 14], [17.5, 19.5], [23, 25]];
      for (let k = 0; k < zs.length; k++) {
        ventana(lado, zs[k][0], zs[k][1], y + 0.6, y + 2.2, pl,
          {vidrio: (i + k) % 3 === 0 ? OSC : MEDIO, marco: MARCO, nx: 2});
      }
    }

    // rooftop railings over the corners
    const r2 = X(0.3, 2.0);
    baranda('frente', r2[0], r2[1], 19.1, 2.8, {alto: 0.9, color: NEG, cada: 0.3});
    baranda(lado, 2.8, 9, 19.1, m ? 31.7 : 0.3, {alto: 0.9, color: NEG, cada: 0.4});

    // ground-floor garage louvres
    const g = X(0.15, 6.0);
    pano('frente', g[0], g[1], 0, 3.75, 0.98, 'metal', 0x17181a);
    for (let j = 0; j < 21; j++) {
      const y = 0.1 + j * 0.172;
      caja(g[0], g[1], y, y + 0.09, 0.82, 1.0, 'metal', 0x2a2b2e);
    }
    const postes = m ? [0.15, 3.0, 5.88] : [0.15, 2.0, 5.2, 5.88];
    for (let k = 0; k < postes.length; k++) {
      box(postes[k], postes[k] + 0.12, 0, 3.75, 0.76, 1.0, 'metal', NEG);
    }
  }
  // vehicle gate head and warning plate (left garage)
  caja(2.0, 5.32, 3.2, 3.32, 0.76, 1.0, 'metal', NEG);
  caja(3.3, 4.1, 1.75, 2.0, 0.74, 0.84, 'liso', 0xe0cf3a);

  // ---------- Central balconies ----------
  const baranda5 = (y) => {
    for (let k = 0; k < 5; k++) {
      const h = y + 0.2 + k * 0.19;
      const e = k === 4 ? 0.05 : 0.025;
      caja(7.8, 24.2, h, h + e, 0.12, 0.12 + e, 'metal', NEG);
    }
    for (let k = 0; k <= 12; k++) {
      const x = 7.82 + k * 1.36;
      caja(x, x + 0.04, y, y + 0.98, 0.12, 0.17, 'metal', NEG);
    }
  };
  for (let i = 0; i < 5; i++) {
    const y = F[i];
    if (i > 0) caja(7.8, 24.2, y - 0.6, y, 0.04, 2.5, 'liso', GRIS);
    baranda5(y);
    if (i === 4) continue;
    const y1 = y + VH;
    // slate columns
    caja(13.1, 13.5, y, y1, 0.85, 2.2, 'concreto', PIZ);
    caja(18.8, 19.2, y, y1, 0.85, 2.2, 'concreto', PIZ);
    // projecting glazed bays
    const bays = [[10.6, 13.1], [13.5, 16.1], [21.6, 24.2]];
    for (let k = 0; k < 3; k++) {
      const a = bays[k][0], b = bays[k][1];
      const col = (k === 2 && (i === 2 || i === 3)) ? OSC : ((i + k) % 3 === 2 ? 0xa3b3bb : CLARO);
      caja(a, b, y, y1, 1.2, 2.2, 'liso', 0x9ba1a5);
      ventana('frente', a, b, y + 0.02, y1 - 0.02, 1.2, {vidrio: col, marco: MARCO, grosor: 0.06});
      if (k === 1) ventana('der', 1.22, 2.18, y + 0.02, y1 - 0.02, b, {vidrio: MEDIO, marco: MARCO, grosor: 0.05});
      else ventana('izq', 1.22, 2.18, y + 0.02, y1 - 0.02, a, {vidrio: MEDIO, marco: MARCO, grosor: 0.05});
    }
    // recessed sliding doors
    ventana('frente', 7.8, 9.2, y + 0.02, y1 - 0.02, 2.2, {vidrio: CLARO, marco: MARCO});
    ventana('frente', 9.2, 10.6, y + 0.02, y1 - 0.02, 2.2, {vidrio: i === 1 ? CLARO : OSC, marco: MARCO});
    ventana('frente', 16.1, 18.8, y + 0.02, y1 - 0.02, 2.2, {vidrio: i === 0 ? OSC : MEDIO, marco: MARCO, nx: 2});
    ventana('frente', 19.2, 20.4, y + 0.02, y1 - 0.02, 2.2, {vidrio: i === 0 ? OSC : CLARO, marco: MARCO});
    ventana('frente', 20.4, 21.6, y + 0.02, y1 - 0.02, 2.2, {vidrio: OSC, marco: MARCO});
  }
  // planters behind the railings
  caja(8.1, 12.8, 16.4, 17.05, 0.25, 0.6, 'liso', VERDE);
  caja(18.6, 23.8, 16.4, 16.9, 0.25, 0.6, 'liso', 0x5b6a3c);
  caja(13.2, 16.0, 4.6, 5.3, 0.25, 0.6, 'liso', 0x55703a);

  // ---------- Ground floor details ----------
  // left window: transom lights over large panes
  ventana('frente', 8.6, 12.4, 2.7, 3.2, 1.0, {vidrio: MEDIO, marco: MARCO, nx: 3});
  ventana('frente', 8.6, 12.4, 0.95, 2.7, 1.0, {vidrio: 0x8c9ba3, marco: MARCO});
  // right window
  ventana('frente', 20.7, 22.9, 2.65, 3.15, 1.0, {vidrio: MEDIO, marco: MARCO, nx: 2});
  ventana('frente', 20.7, 22.9, 1.1, 2.65, 1.0, {vidrio: 0x9caab1, marco: MARCO, nx: 2});
  ventana('frente', 20.7, 22.9, 0.45, 1.1, 1.0, {vidrio: OSC, marco: MARCO, nx: 2});

  // recessed glazed entrance
  caja(13.6, 14.7, 0, 3.75, 3.1, 3.4, 'concreto', 0x2b2c2f);
  ventana('frente', 14.7, 18.5, 0.03, 3.7, 3.4, {vidrio: 0x27323a, marco: 0x4a4d50, grosor: 0.04, nx: 4});
  caja(14.7, 18.5, 1.2, 1.27, 3.3, 3.4, 'metal', 0xb9bdc0);
  caja(16.1, 16.3, 1.02, 1.14, 3.3, 3.4, 'metal', 0xd5d8da);
  // splayed brick reveal on the left of the entrance
  cuad([13.6, 0, 1.0], [14.0, 0, 3.1], [14.0, 3.75, 3.1], [13.6, 3.75, 1.0], 'ladrillo', BR2);

  // black slatted planters against the wall
  const jardinera = (a, b) => {
    caja(a, b, 0, 0.5, 0.15, 1.0, 'metal', NEG);
    for (let k = 0; k < 4; k++) {
      caja(a, b, 0.04 + k * 0.12, 0.11 + k * 0.12, 0.1, 0.15, 'metal', 0x303135);
    }
  };
  jardinera(6.2, 13.3);
  jardinera(19.5, 26.0);
  caja(6.4, 9.6, 0.5, 1.0, 0.25, 0.92, 'liso', VERDE);
  caja(9.6, 13.0, 0.5, 0.95, 0.25, 0.92, 'liso', 0x8f8f35);
  caja(19.7, 23.4, 0.5, 0.68, 0.25, 0.92, 'liso', 0x6a5a48);
  caja(23.7, 25.8, 0.5, 1.7, 0.22, 0.95, 'liso', 0x55602f);

  // [SOHO] 127 totem
  caja(6.3, 7.9, 0, 1.5, -0.12, 0.1, 'concreto', 0x2b2c2f);
  aviso('frente', 6.4, 7.8, 0.75, 1.4, -0.14, '[SOHO] 127', {fondo: 0x2b2c2f, tinta: 0xd8d2c4});

  // ---------- Back facade ----------
  for (let i = 0; i < 5; i++) {
    rejilla(1.2, 30.8, F[i] + 0.7, F[i] + 2.2, 8, 1, (a0, a1, y0, y1, c) => {
      const mid = (a0 + a1) / 2;
      ventana('fondo', mid - 1.05, mid + 1.05, y0, y1, ZB,
        {vidrio: (i + c) % 3 === 0 ? OSC : MEDIO, marco: MARCO, nx: 2});
    }, {margenX: 0, margenY: 0});
  }
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 3.5 + k * 7, 6.5 + k * 7, 0.9, 2.8, 32, {vidrio: OSC, marco: MARCO, nx: 3});
  }
}
