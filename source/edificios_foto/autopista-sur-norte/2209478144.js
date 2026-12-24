export const medidas = { ancho: 12.1, fondo: 50, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbbf98, MADERA = 0x7d6a4c, TECHO = 0xd3d5d0, JUNTA = 0xb4b8b4;
  const ZOCALO = 0x8b877c, VIDRIO = 0x56636a, MARCO = 0x6b5c45, PORTON = 0x8d8468;
  const X0 = 0.3, X1 = 11.8, XC = 6.05, Z0 = 0, Z1 = 49.7;
  const RZ0 = -0.3, RZ1 = 50, ALERO = 2.85, CUMBRE = 4.35, MURO = 2.9;
  const yTecho = (x) => ALERO + (CUMBRE - ALERO) * (1 - Math.abs(x - XC) / XC);

  // Long, low single-storey shed
  caja(X0, X1, 0, MURO, Z0, Z1, 'liso', CREMA);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.35, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOCALO);

  // Front and back gables
  for (const z of [Z0, Z1]) {
    cuad([X0, MURO, z], [XC, MURO, z], [XC, CUMBRE, z], [X0, yTecho(X0), z], 'liso', CREMA);
    cuad([XC, MURO, z], [X1, MURO, z], [X1, yTecho(X1), z], [XC, CUMBRE, z], 'liso', CREMA);
  }

  // Pale gabled roof with eaves
  cuad([0, ALERO, RZ0], [XC, CUMBRE, RZ0], [XC, CUMBRE, RZ1], [0, ALERO, RZ1], 'metal', TECHO);
  cuad([XC, CUMBRE, RZ0], [12.1, ALERO, RZ0], [12.1, ALERO, RZ1], [XC, CUMBRE, RZ1], 'metal', TECHO);
  caja(XC - 0.18, XC + 0.18, CUMBRE - 0.06, CUMBRE + 0.07, RZ0, RZ1, 'metal', JUNTA);

  // Roof sheet joints
  for (let i = 1; i < 50; i++) {
    const z = i;
    cuad([0, ALERO + 0.02, z - 0.035], [XC, CUMBRE + 0.02, z - 0.035],
         [XC, CUMBRE + 0.02, z + 0.035], [0, ALERO + 0.02, z + 0.035], 'metal', JUNTA);
    cuad([XC, CUMBRE + 0.02, z - 0.035], [12.1, ALERO + 0.02, z - 0.035],
         [12.1, ALERO + 0.02, z + 0.035], [XC, CUMBRE + 0.02, z + 0.035], 'metal', JUNTA);
  }

  // Bargeboards and eave edges
  for (const z of [RZ0, RZ1]) {
    cuad([0, ALERO - 0.16, z], [XC, CUMBRE - 0.16, z], [XC, CUMBRE + 0.03, z], [0, ALERO + 0.03, z], 'liso', 0xe0ddd0);
    cuad([XC, CUMBRE - 0.16, z], [12.1, ALERO - 0.16, z], [12.1, ALERO + 0.03, z], [XC, CUMBRE + 0.03, z], 'liso', 0xe0ddd0);
  }
  caja(0, 0.08, ALERO - 0.14, ALERO + 0.02, RZ0, RZ1, 'metal', JUNTA);
  caja(12.02, 12.1, ALERO - 0.14, ALERO + 0.02, RZ0, RZ1, 'metal', JUNTA);

  // Exposed framing on both gable ends
  const ejes = [0.38, 2.3, 4.2, 6.05, 7.9, 9.8, 11.72];
  for (const x of ejes) {
    const y = yTecho(x) - 0.08;
    caja(x - 0.07, x + 0.07, 0.35, y, Z0 - 0.07, Z0 + 0.02, 'liso', MADERA);
    caja(x - 0.07, x + 0.07, 0.35, y, Z1 - 0.02, Z1 + 0.07, 'liso', MADERA);
  }
  caja(X0, X1, 2.68, 2.82, Z0 - 0.08, Z0 + 0.02, 'liso', MADERA);
  caja(X0, X1, 2.68, 2.82, Z1 - 0.02, Z1 + 0.08, 'liso', MADERA);

  // Main facade: central double door flanked by windows
  caja(4.27, 5.98, 0, 2.55, -0.06, 0.02, 'liso', PORTON);
  caja(6.12, 7.83, 0, 2.55, -0.06, 0.02, 'liso', PORTON);
  ventana('frente', 4.55, 5.75, 1.35, 2.3, -0.06, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('frente', 6.35, 7.55, 1.35, 2.3, -0.06, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(5.82, 5.88, 0.95, 1.25, -0.12, -0.05, 'metal', 0x55544e);
  caja(6.22, 6.28, 0.95, 1.25, -0.12, -0.05, 'metal', 0x55544e);
  for (const [a, b] of [[0.6, 2.1], [2.5, 4.0], [8.1, 9.6], [10.0, 11.5]]) {
    ventana('frente', a, b, 1.05, 2.45, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2});
    caja(a - 0.05, b + 0.05, 0.94, 1.03, -0.1, 0.02, 'concreto', ZOCALO);
  }

  // Side facades: regular structural bays and high windows
  const n = 12, paso = (Z1 - Z0) / n;
  for (let i = 0; i <= n; i++) {
    const z = Math.min(Z1 - 0.08, Math.max(Z0 + 0.08, i * paso));
    caja(X0 - 0.07, X0 + 0.02, 0.35, 2.82, z - 0.08, z + 0.08, 'liso', MADERA);
    caja(X1 - 0.02, X1 + 0.07, 0.35, 2.82, z - 0.08, z + 0.08, 'liso', MADERA);
    if (i < n) {
      const a = i * paso + 0.85, b = (i + 1) * paso - 0.85;
      ventana('izq', a, b, 1.35, 2.4, X0, {vidrio: VIDRIO, marco: MARCO, nx: 3});
      ventana('der', a, b, 1.35, 2.4, X1, {vidrio: VIDRIO, marco: MARCO, nx: 3});
    }
  }

  // Rear facade: service door and two windows
  caja(5.3, 6.8, 0, 2.3, Z1 - 0.02, Z1 + 0.09, 'metal', PORTON);
  ventana('fondo', 2.5, 4.0, 1.2, 2.4, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 8.1, 9.6, 1.2, 2.4, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
}
