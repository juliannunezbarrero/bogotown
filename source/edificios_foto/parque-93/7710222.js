export const medidas = { ancho: 8.0, fondo: 8.5, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, MARCO = 0x141518, BLANCO = 0xe4e4e0, GRIS = 0xa9afb1;
  const VID = 0x2b353a, CLARO = 0xb9c4c8, OSC = 0x15120f;
  const X0 = 0.2, X1 = 6.5, Z0 = 0.2, Z1 = 8.0, YB = 0.6, YT = 3.4;

  // Plinth and pavilion body
  caja(0.08, 6.6, 0, YB - 0.08, 0.06, 8.12, 'liso', NEGRO);
  caja(0.04, 6.62, YB - 0.08, YB, 0.02, 8.16, 'metal', 0x292a2d);
  caja(X0, X1, YB, YT, Z0, Z1, 'liso', MARCO);

  // Roof: deep black fascia with a sunken deck
  caja(0, 6.75, YT, 3.72, 0, 8.25, 'liso', NEGRO);
  caja(0, 6.75, 3.72, 4.0, 0, 0.2, 'liso', NEGRO);
  caja(0, 6.75, 3.72, 4.0, 8.05, 8.25, 'liso', NEGRO);
  caja(0, 0.2, 3.72, 4.0, 0.2, 8.05, 'liso', NEGRO);
  caja(6.55, 6.75, 3.72, 4.0, 0.2, 8.05, 'liso', NEGRO);
  techo(0.2, 6.55, 0.2, 8.05, 3.735, 'concreto', 0x5b5d5e);
  caja(4.3, 5.3, 3.72, 3.95, 5.6, 6.6, 'metal', 0x85898b);
  // Fascia panel joints
  for (let i = 1; i < 4; i++) {
    const x = 6.75 * i / 4, z = 8.25 * i / 4;
    pano('frente', x - 0.012, x + 0.012, YT, 4.0, -0.006, 'liso', 0x08090a);
    pano('izq', z - 0.012, z + 0.012, YT, 4.0, -0.006, 'liso', 0x08090a);
    pano('der', z - 0.012, z + 0.012, YT, 4.0, 6.756, 'liso', 0x08090a);
  }

  // Black corner posts
  const postes = [[0.12, 0.12], [6.4, 0.12], [0.12, 7.9], [6.4, 7.9]];
  for (const [x, z] of postes) caja(x, x + 0.18, YB, YT, z, z + 0.18, 'metal', MARCO);

  // Main facade: tall glazing, pale panel visible in the upper part
  const fx = [0.3, 1.85, 3.4, 4.95];
  for (let i = 0; i < 3; i++) {
    ventana('frente', fx[i], fx[i + 1], YB, 1.55, Z0,
      {vidrio: VID, marco: MARCO, grosor: 0.025, saliente: 0.03});
    ventana('frente', fx[i], fx[i + 1], 1.55, YT, Z0,
      {vidrio: i === 0 ? 0x52626a : CLARO, marco: MARCO, grosor: 0.025, saliente: 0.03});
  }
  // Dark end bay with blue graphic strip
  ventana('frente', 4.95, 5.85, YB, YT, Z0,
    {vidrio: OSC, marco: MARCO, grosor: 0.04, saliente: 0.04});
  caja(5.85, 6.4, YB, YT, 0.16, Z0, 'liso', OSC);
  pano('frente', 5.91, 6.34, 1.1, 3.2, 0.15, 'liso', 0x2f86c4);
  for (let i = 0; i < 5; i++) {
    const y = 1.35 + i * 0.34;
    pano('frente', 5.97, 6.28, y, y + 0.1, 0.144, 'liso', 0xd5e6f0);
  }

  // Left side: large frameless-looking panes, one glass door
  const zs = [0.3, 2.2, 4.1, 6.0, 7.9];
  for (let i = 0; i < 4; i++) {
    if (i === 2) {
      ventana('izq', 4.1, 5.05, YB, 2.8, X0,
        {vidrio: 0x34444b, marco: MARCO, grosor: 0.06, saliente: 0.05});
      ventana('izq', 5.05, 6.0, YB, 2.8, X0,
        {vidrio: 0x34444b, marco: MARCO, grosor: 0.06, saliente: 0.05});
      ventana('izq', 4.1, 6.0, 2.8, YT, X0,
        {vidrio: VID, marco: MARCO, grosor: 0.03, saliente: 0.03});
      caja(0.11, 0.15, 1.4, 2.2, 4.9, 4.94, 'metal', 0xb8bcbe);
      caja(0.11, 0.2, 1.4, 1.45, 4.9, 4.94, 'metal', 0xb8bcbe);
      caja(0.11, 0.2, 2.15, 2.2, 4.9, 4.94, 'metal', 0xb8bcbe);
    } else {
      ventana('izq', zs[i], zs[i + 1], YB, YT, X0,
        {vidrio: i === 3 ? OSC : VID, marco: MARCO, grosor: 0.03, saliente: 0.03});
    }
  }

  // Low white annex along the right side
  caja(6.5, 7.95, 0, 1.3, 0.3, 8.2, 'liso', BLANCO);
  caja(6.5, 8.0, 1.3, 1.38, 0.24, 8.2, 'concreto', 0xd2d2cd);
  caja(6.5, 8.0, 0, 2.15, 8.1, 8.5, 'liso', BLANCO);
  pano('der', 0.3, 8.1, 0, 0.14, 7.957, 'concreto', 0x9a9a95);

  // Black louvred front of the annex, with its white end pier
  caja(6.6, 7.6, 0.05, 1.28, 0.24, 0.3, 'metal', 0x111214);
  for (let i = 0; i < 9; i++) {
    const y = 0.12 + i * 0.125;
    caja(6.65, 7.55, y, y + 0.045, 0.2, 0.24, 'metal', 0x303236);
  }

  // Ventilation grille in the white side wall
  pano('der', 1.0, 3.5, 0.28, 1.12, 7.956, 'metal', 0x17181a);
  caja(7.95, 7.99, 1.09, 1.15, 0.95, 3.55, 'metal', 0x26282a);
  caja(7.95, 7.99, 0.25, 0.31, 0.95, 3.55, 'metal', 0x26282a);
  for (let i = 0; i <= 4; i++) {
    const z = 0.95 + i * 0.6375;
    caja(7.95, 7.99, 0.25, 1.15, z, z + 0.05, 'metal', 0x26282a);
  }
  for (let i = 0; i < 7; i++) {
    const y = 0.37 + i * 0.1;
    caja(7.95, 7.98, y, y + 0.03, 1.0, 3.5, 'metal', 0x4a4841);
  }

  // Right side: long frosted glazing above the annex
  ventana('der', 0.3, 4.1, 1.38, 3.25, X1,
    {vidrio: GRIS, marco: MARCO, grosor: 0.06, saliente: 0.05});
  ventana('der', 4.1, 7.1, 1.38, 3.25, X1,
    {vidrio: GRIS, marco: MARCO, grosor: 0.06, saliente: 0.05});
  ventana('der', 7.1, 7.9, 1.38, 3.25, X1,
    {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});

  // Back: dark panelled service wall with a door and high window
  for (let i = 1; i < 6; i++) {
    const x = X0 + (X1 - X0) * i / 6;
    pano('fondo', x - 0.012, x + 0.012, YB, YT, Z1 + 0.008, 'liso', 0x35373a);
  }
  caja(1.35, 2.25, YB, 2.75, 8.0, 8.05, 'metal', 0x303236);
  ventana('fondo', 3.5, 5.3, 2.3, 3.1, Z1,
    {vidrio: VID, marco: MARCO, nx: 2});
}
