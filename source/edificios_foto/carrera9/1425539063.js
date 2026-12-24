export const medidas = { ancho: 28.3, fondo: 28.9, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674c, BR2 = 0x98593f, BE = 0xc9b99c, ST = 0xb5a88c;
  const VI = 0x4d5d66, OS = 0x20262a, MA = 0x4b4640, ME = 0x9a9c9a;
  const F = [3.1, 6.1, 9.1, 12.1];
  const H = 15.2;

  // ---------- Main volumes ----------
  caja(9.6, 22.6, 0, H, 3.6, 26, 'ladrillo', BR);
  caja(0.6, 7.6, 0, H, 3.6, 24, 'ladrillo', BR);
  caja(7.6, 9.6, 0, H, 5, 24, 'ladrillo', BR2);
  caja(11, 20, 0, 12.1, 26, 28, 'ladrillo', BR);
  // blank brick corner and pier, in front of the glazed bay
  caja(18.5, 22.6, 0, H, 2.5, 3.6, 'ladrillo', BR);
  caja(9.6, 11, 0, H, 2.5, 3.6, 'ladrillo', BR);
  // projecting brick volume at the rear of the right side
  caja(22.6, 24, 0, H, 19, 24, 'ladrillo', BR);

  // ---------- Main balcony bay ----------
  ventana('frente', 11.2, 18.3, 1.3, 2.4, 3.6, {vidrio: OS, marco: MA, nx: 6, ny: 1});
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    const z = i === 3 ? 0.9 : 1.2;
    caja(11, 18.5, y - 0.6, y, z, 3.6, 'concreto', BE);
    ventana('frente', 11.15, 18.35, y + 0.05, y + 2.3, 3.6, {vidrio: VI, marco: MA, nx: 4, ny: 1});
    baranda('frente', 11.05, 18.45, y, z + 0.08, {alto: 0.95, color: ME, cada: 0.3});
    baranda('izq', z + 0.08, 2.5, y, 11.05, {alto: 0.95, color: ME, cada: 0.3});
    baranda('der', z + 0.08, 2.5, y, 18.45, {alto: 0.95, color: ME, cada: 0.3});
  }

  // ---------- Recessed bay with small balconies ----------
  ventana('frente', 7.8, 9.4, 0.9, 2.4, 5, {vidrio: OS, marco: MA, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    caja(7.6, 9.6, y - 0.4, y, 3.3, 5, 'concreto', BE);
    ventana('frente', 7.8, 9.4, y + 0.05, y + 2.3, 5, {vidrio: OS, marco: MA, nx: 2, ny: 1});
    baranda('frente', 7.6, 9.6, y, 3.4, {alto: 0.95, color: MA, cada: 0.25});
  }

  // ---------- Left wing ----------
  ventana('frente', 1.2, 4.4, 1.0, 2.4, 3.6, {vidrio: OS, marco: MA, nx: 3, ny: 1});
  ventana('frente', 5.3, 7.1, 1.0, 2.4, 3.6, {vidrio: OS, marco: MA, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    ventana('frente', 1.1, 4.5, y + 0.05, y + 2.3, 3.6, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    ventana('frente', 5.3, 7.1, y + 0.7, y + 2.3, 3.6, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    if (i === 0) {
      // long brick-fronted balcony
      caja(0.8, 7.5, y - 0.5, y, 2.0, 3.6, 'concreto', BE);
      caja(0.8, 7.5, y, y + 0.85, 2.0, 2.2, 'ladrillo', BR);
      caja(0.8, 1.0, y, y + 0.85, 2.2, 3.6, 'ladrillo', BR);
      caja(7.3, 7.5, y, y + 0.85, 2.2, 3.6, 'ladrillo', BR);
    } else {
      caja(0.8, 4.8, y - 0.6, y, 1.9, 3.6, 'concreto', BE);
      baranda('frente', 0.85, 4.75, y, 1.98, {alto: 0.95, color: ME, cada: 0.3});
      baranda('izq', 1.98, 3.6, y, 0.85, {alto: 0.95, color: ME, cada: 0.3});
      baranda('der', 1.98, 3.6, y, 4.75, {alto: 0.95, color: ME, cada: 0.3});
    }
  }

  // ---------- Right side: beige window strip and rear windows ----------
  caja(22.6, 22.68, 4.6, H, 7.3, 8.8, 'concreto', BE);
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    if (i > 0) {
      ventana('der', 7.45, 8.65, y + 0.3, y + 2.3, 22.68, {vidrio: VI, marco: MA, nx: 2, ny: 5});
    }
    if (i > 0) {
      ventana('der', 11.6, 13.2, y + 0.6, y + 2.3, 22.6, {vidrio: VI, marco: MA, nx: 2, ny: 1});
      ventana('der', 15.4, 17.2, y + 0.6, y + 2.3, 22.6, {vidrio: VI, marco: MA, nx: 2, ny: 1});
      ventana('der', 20.6, 22.4, y + 0.6, y + 2.3, 24, {vidrio: VI, marco: MA, nx: 2, ny: 1});
      ventana('frente', 22.85, 23.75, y + 0.6, y + 2.3, 19, {vidrio: VI, marco: MA});
    }
  }
  // tall brick pier beside the driveway
  caja(22.6, 24, 0, 7.8, 9, 10.5, 'ladrillo', BR);
  caja(22.6, 24.05, 7.8, 7.95, 8.95, 10.55, 'ladrillo', BR2);

  // ---------- Bridge over the driveway ----------
  caja(22.6, 28.1, 3.4, 5.5, 10.5, 24, 'concreto', BE);
  for (let k = 1; k < 4; k++) {
    caja(24, 28.1, 3.4 + k * 0.525, 3.42 + k * 0.525, 10.48, 10.5, 'concreto', 0x9f927a);
  }
  baranda('frente', 24, 28.05, 5.5, 10.6, {alto: 1.05, color: ME, vidrio: 0x9fb8b4});
  baranda('der', 10.6, 23.9, 5.5, 28.0, {alto: 1.05, color: ME, vidrio: 0x9fb8b4});
  // recessed entrance under the bridge
  caja(22.6, 28.1, 0, 3.4, 17, 24, 'ladrillo', BR2);
  ventana('frente', 24.2, 27.9, 1.95, 3.3, 17, {vidrio: OS, marco: MA, nx: 3, ny: 1});
  caja(24, 28.1, 1.45, 1.9, 16.9, 17, 'concreto', BE);
  pano('frente', 24.2, 27.9, 0, 1.45, 16.97, 'metal', 0x25262a);
  caja(22.6, 22.75, 0.9, 3.4, 12.2, 14.6, 'concreto', BE);

  // ---------- Garden walls and planter ----------
  caja(23.6, 24, 0, 3.4, 0, 9, 'ladrillo', BR);
  caja(22.9, 23.6, 0, 3.4, 0, 0.4, 'ladrillo', BR);
  caja(23.55, 24.05, 3.4, 3.52, 0, 9, 'ladrillo', BR2);
  caja(22.85, 23.55, 3.4, 3.52, 0, 0.45, 'ladrillo', BR2);
  caja(22.6, 23.6, 0, 3.9, 7, 9, 'ladrillo', BR);
  techo(22.7, 23.55, 7.1, 8.9, 3.92, 'liso', 0x596b3a);
  caja(23.0, 23.25, 3.52, 3.9, 0.1, 0.35, 'liso', 0xb8b5aa);
  caja(23.1, 23.15, 3.9, 5.2, 0.2, 0.25, 'metal', 0x2c2c2c);
  caja(0.6, 22.9, 0, 0.55, 0, 0.35, 'ladrillo', BR);
  caja(0.6, 22.9, 0.55, 0.67, -0.04, 0.4, 'concreto', BE);
  caja(0.6, 22.9, 0, 0.45, 0.35, 3.6, 'liso', 0x4a4a30);
  // beige stone wall in courses
  caja(19.4, 23.6, 0, 2.5, 1.4, 1.7, 'concreto', ST);
  for (let k = 1; k < 4; k++) {
    caja(19.4, 22.9, 0.45 + k * 0.51, 0.47 + k * 0.51, 1.38, 1.4, 'concreto', 0x877c65);
  }
  caja(1, 8, 0.4, 1.7, 1.55, 1.75, 'concreto', BE);
  baranda('frente', 8, 19.4, 0.45, 1.6, {alto: 1.75, color: 0xa9aaa0, cada: 0.22});

  // ---------- Left side ----------
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    for (let k = 0; k < 4; k++) {
      const z = 6 + k * 4.4;
      ventana('izq', z, z + 1.7, y + 0.7, y + 2.3, 0.6, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    }
  }

  // ---------- Back ----------
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    ventana('fondo', 1.4, 3.6, y + 0.7, y + 2.3, 24, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('fondo', 5, 7.2, y + 0.7, y + 2.3, 24, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    for (let k = 0; k < 3; k++) {
      const x = 11.7 + k * 2.8;
      ventana('fondo', x, x + 2, y + 0.7, y + 2.3, i === 3 ? 26 : 28, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    }
  }
  caja(10.9, 20.1, 12.1, 12.3, 26, 28.1, 'concreto', BE);

  // ---------- Roof: beige cornice, parapets, tower ----------
  techo(0.6, 22.6, 5, 24, H + 0.03, 'concreto', 0x8f8a80);
  caja(9.5, 22.8, H, H + 0.75, 2.2, 2.6, 'concreto', BE);
  caja(9.6, 22.6, H - 0.12, H, 2.4, 3.7, 'concreto', BE);
  caja(22.4, 22.8, H, H + 0.75, 2.6, 19, 'concreto', BE);
  caja(22.4, 24.1, H, H + 0.75, 18.8, 19.1, 'concreto', BE);
  caja(23.8, 24.1, H, H + 0.75, 19.1, 24.1, 'concreto', BE);
  caja(22.4, 23.8, H, H + 0.75, 23.8, 24.1, 'concreto', BE);
  caja(22.4, 22.7, H, H + 0.75, 24.1, 26.1, 'concreto', BE);
  caja(9.5, 22.4, H, H + 0.75, 25.8, 26.1, 'concreto', BE);
  caja(9.5, 9.8, H, H + 0.75, 23.7, 25.8, 'concreto', BE);
  caja(0.5, 9.5, H, H + 0.6, 23.8, 24.1, 'concreto', BE);
  caja(0.5, 0.8, H, H + 0.6, 3.4, 23.8, 'concreto', BE);
  caja(0.8, 7.7, H, H + 0.6, 3.4, 3.7, 'concreto', BE);
  caja(7.4, 9.8, H - 0.3, H + 0.6, 3.4, 5.1, 'concreto', BE);
  baranda('frente', 11, 22.4, H + 0.75, 2.4, {alto: 0.5, color: ME, cada: 0.6});
  baranda('der', 2.6, 18.8, H + 0.75, 22.6, {alto: 0.5, color: ME, cada: 0.6});
  // beige tower standing above the roofline
  caja(7.7, 10, H, 17.6, 5.2, 8.6, 'concreto', BE);
  caja(7.6, 10.1, 17.6, 17.8, 5.1, 8.7, 'concreto', ST);
  // stair and lift housing
  caja(12.5, 17.5, H, 17.4, 14, 19, 'ladrillo', BR2);
  caja(12.4, 17.6, 17.4, 17.55, 13.9, 19.1, 'concreto', BE);
}
