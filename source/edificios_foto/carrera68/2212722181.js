export const medidas = { ancho: 19.3, fondo: 8.5, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdde1e6, JUNTA = 0xb4bac2, AZUL = 0x2142a6, AZUL_OSC = 0x18317f;
  const ZOCALO = 0x8d9196, GRIS = 0xa9adb1, VIDRIO = 0x4a5a68, MARCO = 0xe9ebee;
  const X0 = 0.2, X1 = 19.1, Z0 = 0.2, Z1 = 8.3;
  const B0 = 3.1, B1 = 4.15; // blue parapet band

  // Main single-storey volume
  caja(X0, X1, 0, 3.65, Z0, Z1, 'liso', BLANCO);

  // Plinth
  caja(X0 - 0.04, X1 + 0.04, 0, 0.25, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);

  // Blue parapet around the perimeter
  const e = 0.08, t = 0.2;
  caja(X0 - e, X1 + e, B0, B1, Z0 - e, Z0 + t, 'liso', AZUL);
  caja(X0 - e, X1 + e, B0, B1, Z1 - t, Z1 + e, 'liso', AZUL);
  caja(X0 - e, X0 + t, B0, B1, Z0 + t, Z1 - t, 'liso', AZUL);
  caja(X1 - t, X1 + e, B0, B1, Z0 + t, Z1 - t, 'liso', AZUL);

  // Metal coping
  const c = 0.12, y2 = B1 + 0.06;
  caja(X0 - c, X1 + c, B1, y2, Z0 - c, Z0 + t + 0.04, 'metal', AZUL_OSC);
  caja(X0 - c, X1 + c, B1, y2, Z1 - t - 0.04, Z1 + c, 'metal', AZUL_OSC);
  caja(X0 - c, X0 + t + 0.04, B1, y2, Z0 + t + 0.04, Z1 - t - 0.04, 'metal', AZUL_OSC);
  caja(X1 - t - 0.04, X1 + c, B1, y2, Z0 + t + 0.04, Z1 - t - 0.04, 'metal', AZUL_OSC);

  // Light sheet roof behind the parapet, slightly pitched, with ribs
  const zm = (Z0 + Z1) / 2;
  inclinado(X0 + t, X1 - t, 3.68, Z0 + t, 3.95, zm, 'metal', 0xc3c8cc);
  inclinado(X0 + t, X1 - t, 3.95, zm, 3.68, Z1 - t, 'metal', 0xc3c8cc);
  for (let i = 1; i < 18; i++) {
    const x = X0 + t + i * (X1 - X0 - 2 * t) / 18;
    inclinado(x - 0.03, x + 0.03, 3.71, Z0 + t, 3.98, zm, 'metal', 0x9fa6ac);
    inclinado(x - 0.03, x + 0.03, 3.98, zm, 3.71, Z1 - t, 'metal', 0x9fa6ac);
  }

  // Raised roof volume with blue fascia
  caja(3.2, 8.2, 3.6, 4.3, 3.0, 6.6, 'liso', BLANCO);
  caja(3.12, 8.28, 4.3, 4.7, 2.92, 6.68, 'liso', AZUL);
  techo(3.3, 8.1, 3.1, 6.5, 4.7, 'metal', 0xb9bec3);

  // Rooftop equipment
  caja(12.2, 13.3, 3.6, 4.5, 4.4, 5.3, 'metal', GRIS);
  caja(14.0, 15.1, 3.6, 4.5, 4.4, 5.3, 'metal', GRIS);
  pano('frente', 12.35, 13.15, 4.02, 4.42, 4.38, 'metal', 0x565c62);
  pano('frente', 14.15, 14.95, 4.02, 4.42, 4.38, 'metal', 0x565c62);

  // Wall panel joints
  const n = 9, paso = (X1 - X0) / n;
  for (let i = 1; i < n; i++) {
    const x = X0 + i * paso;
    pano('frente', x - 0.02, x + 0.02, 0.25, B0, Z0 - 0.012, 'liso', JUNTA);
    pano('fondo', x - 0.02, x + 0.02, 0.25, B0, Z1 + 0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 4; i++) {
    const z = Z0 + i * (Z1 - Z0) / 4;
    pano('izq', z - 0.02, z + 0.02, 0.25, B0, X0 - 0.012, 'liso', JUNTA);
    pano('der', z - 0.02, z + 0.02, 0.25, B0, X1 + 0.012, 'liso', JUNTA);
  }

  // Main facade: windows per panel, glazed entrance, service door
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 };
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    if (i === 4) {
      ventana('frente', a + 0.15, a + paso - 0.15, 0.25, 2.55, Z0,
        { vidrio: VIDRIO, marco: 0xc4c9ce, nx: 2, ny: 1 });
      caja(a + 0.93, a + 0.97, 1.0, 1.5, Z0 - 0.12, Z0, 'metal', 0x6d7378);
      caja(a + 1.13, a + 1.17, 1.0, 1.5, Z0 - 0.12, Z0, 'metal', 0x6d7378);
      caja(a - 0.05, a + paso + 0.05, 2.7, 2.84, -0.9, Z0, 'metal', AZUL);
      caja(a, a + paso, 0, 0.12, -0.5, Z0, 'concreto', 0x9a9c9c);
    } else if (i === 8) {
      caja(a + 0.5, a + 1.5, 0.05, 2.3, Z0 - 0.07, Z0, 'metal', 0xc6cbd0);
      caja(a + 1.32, a + 1.4, 1.05, 1.17, Z0 - 0.12, Z0 - 0.07, 'metal', 0x4c5157);
      // dark ventilation louvre above the door
      for (let k = 0; k < 4; k++)
        caja(a + 0.5, a + 1.5, 2.45 + k * 0.1, 2.51 + k * 0.1, Z0 - 0.05, Z0, 'metal', 0x596069);
    } else {
      ventana('frente', a + 0.3, a + paso - 0.3, 1.25, 2.5, Z0, op);
      caja(a + 0.25, a + paso - 0.25, 1.17, 1.24, Z0 - 0.09, Z0, 'concreto', GRIS);
    }
  }

  // Side facades: mostly blank with small high windows
  ventana('izq', 1.0, 2.5, 1.7, 2.5, X0, op);
  ventana('izq', 5.0, 6.5, 1.7, 2.5, X0, op);
  ventana('der', 1.0, 2.5, 1.7, 2.5, X1, op);
  caja(X1, X1 + 0.06, 0.05, 2.25, 5.0, 6.0, 'metal', 0xc6cbd0);
  for (let k = 0; k < 4; k++)
    caja(X1, X1 + 0.05, 2.42 + k * 0.1, 2.48 + k * 0.1, 5.0, 6.0, 'metal', 0x596069);

  // Back facade: high strip windows and a service door
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    if (i === 2) {
      caja(a + 0.5, a + 1.5, 0.05, 2.25, Z1, Z1 + 0.06, 'metal', 0xc6cbd0);
    } else if (i % 2 === 1) {
      ventana('fondo', a + 0.35, a + paso - 0.35, 1.75, 2.5, Z1, op);
    }
  }

  // Rainwater downpipes
  for (const x of [X0 + 0.12, X1 - 0.2]) {
    caja(x, x + 0.08, 0, B0, Z0 - 0.1, Z0, 'metal', 0xc9ced3);
    caja(x, x + 0.08, 0, B0, Z1, Z1 + 0.1, 'metal', 0xc9ced3);
  }
}
