export const medidas = { ancho: 22.5, fondo: 18.5, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdedf, GRIS = 0x74777a, OSCURO = 0x3b3d40, ROJO = 0xb3291f;
  const BLOQUE = 0x9d9584, JUNTA = 0x857e70, REMATE = 0xb0aa9c, REJA = 0xa4aaad, LAMINA = 0x9aa0a2;
  const VID = 0x2c3840;

  // ---------- White tower ----------
  caja(0.4, 5.0, 0, 8.6, 0, 9, 'liso', BLANCO);
  // parapet coping
  caja(0.35, 5.05, 8.6, 8.8, 0, 0.25, 'liso', 0xc6c9ca);
  caja(0.35, 5.05, 8.6, 8.8, 8.75, 9, 'liso', 0xc6c9ca);
  caja(0.35, 0.6, 8.6, 8.8, 0.25, 8.75, 'liso', 0xc6c9ca);
  caja(4.8, 5.05, 8.6, 8.8, 0.25, 8.75, 'liso', 0xc6c9ca);
  techo(0.6, 4.8, 0.25, 8.75, 8.62, 'concreto', 0x8b8b88);
  // slanted grey lower part beside the bay
  cuad([2.9, 0, -0.03], [5.0, 0, -0.03], [5.0, 5.6, -0.03], [4.3, 5.6, -0.03], 'liso', GRIS);
  // facade joints
  pano('frente', 0.4, 4.3, 5.6, 5.65, -0.02, 'liso', 0xb4b8ba);
  pano('frente', 0.4, 2.9, 0, 0.35, -0.02, 'liso', GRIS);
  // entrance and small stacked windows
  ventana('frente', 0.9, 2.3, 0.1, 2.5, 0, {vidrio: VID, marco: 0x55585a, nx: 2});
  caja(0.7, 2.5, 2.65, 2.8, -0.6, 0, 'liso', ROJO);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 4.3, 4.7, 6.1 + i * 0.72, 6.55 + i * 0.72, 0, {vidrio: VID, marco: 0x8d9193, grosor: 0.05});
    ventana('der', 0.5, 0.95, 6.1 + i * 0.72, 6.55 + i * 0.72, 5.0, {vidrio: VID, marco: 0x8d9193, grosor: 0.05});
  }
  // planters by the entrance
  caja(2.5, 3.4, 0, 0.45, -0.5, 0, 'ladrillo', 0x8a4a3a);
  caja(2.55, 3.35, 0.45, 0.8, -0.45, -0.05, 'liso', 0x40592f);

  // ---------- Lubrication bay ----------
  caja(5.0, 9.4, 0, 5.6, 7, 13.2, 'liso', GRIS);
  caja(9.05, 9.4, 0, 5.6, 0, 7, 'liso', GRIS);
  caja(5.0, 9.05, 4.1, 5.6, 0, 7, 'liso', GRIS);
  techo(5.0, 9.05, 0, 7, 0.03, 'concreto', 0x66645f);
  pano('der', 0.05, 7, 0.03, 4.1, 5.02, 'liso', 0x55585b);
  pano('izq', 0.05, 7, 0.03, 4.1, 9.03, 'liso', 0x55585b);
  pano('frente', 5.0, 9.05, 0.03, 4.1, 6.97, 'liso', OSCURO);
  ventana('frente', 5.4, 8.7, 0.3, 3.3, 6.97, {vidrio: VID, marco: 0x6c7073, nx: 4, ny: 2});
  // red sign fascia
  caja(4.9, 9.4, 4.2, 5.45, -0.3, 0, 'liso', ROJO);
  aviso('frente', 5.3, 9.0, 4.4, 5.25, -0.32, 'Lubricación', {fondo: ROJO, tinta: 0xffffff});
  caja(4.9, 9.4, 4.05, 4.2, -0.3, 0, 'liso', 0x2b2c2e);
  caja(5.0, 9.4, 5.6, 5.8, 0, 0.2, 'liso', 0x5f6265);
  caja(9.2, 9.4, 5.6, 5.8, 0.2, 13.2, 'liso', 0x5f6265);
  techo(5.0, 9.2, 0.2, 13.2, 5.62, 'concreto', 0x85847f);

  // ---------- Volume behind the tower ----------
  caja(0.85, 5.0, 0, 5.0, 9, 13.2, 'liso', 0xc9cbca);
  techo(0.85, 5.0, 9, 13.2, 5.02, 'concreto', 0x85847f);
  ventana('fondo', 1.5, 2.9, 1.2, 2.5, 13.2, {vidrio: VID, marco: 0x8d9193, nx: 2});
  ventana('fondo', 3.4, 4.6, 0.05, 2.3, 13.2, {vidrio: VID, marco: 0x8d9193});

  // ---------- Concrete block warehouse ----------
  const X0 = 9.4, X1 = 22.4, Z0 = 4.6, Z1 = 18.2, H = 6.0;
  caja(X0, X1, 0, 5.4, Z0, Z1, 'concreto', BLOQUE);
  caja(6.7, X0, 0, 5.4, 13.2, Z1, 'concreto', BLOQUE);
  techo(6.7, X0, 13.2, Z1, 5.42, 'metal', LAMINA);
  // parapets
  caja(X0, X1, 5.4, H, Z0, Z0 + 0.2, 'concreto', BLOQUE);
  caja(X0, X1, 5.4, H, Z1 - 0.2, Z1, 'concreto', BLOQUE);
  caja(X0, X0 + 0.2, 5.4, H, Z0 + 0.2, Z1 - 0.2, 'concreto', BLOQUE);
  caja(X1 - 0.2, X1, 5.4, H, Z0 + 0.2, Z1 - 0.2, 'concreto', BLOQUE);
  caja(X0, X1 + 0.05, H, H + 0.1, Z0 - 0.05, Z0 + 0.25, 'concreto', REMATE);
  caja(X1 - 0.25, X1 + 0.05, H, H + 0.1, Z0 + 0.25, Z1, 'concreto', REMATE);
  // low gabled sheet roof behind the parapet
  const xm = X1 - 0.2, zm = (Z0 + Z1) / 2;
  inclinado(X0 + 0.2, xm, 5.42, Z0 + 0.2, 5.95, zm, 'metal', LAMINA);
  inclinado(X0 + 0.2, xm, 5.95, zm, 5.42, Z1 - 0.2, 'metal', LAMINA);
  // block courses
  for (let y = 0.4; y < 5.95; y += 0.4) {
    pano('frente', X0, X1, y, y + 0.025, Z0 - 0.012, 'liso', JUNTA);
    pano('der', Z0, Z1, y, y + 0.025, X1 + 0.012, 'liso', JUNTA);
  }
  // concrete columns and tie beam
  for (let i = 0; i <= 3; i++) {
    const x = X0 + i * (X1 - X0 - 0.3) / 3;
    caja(x, x + 0.3, 0, H, Z0 - 0.05, Z0, 'concreto', REMATE);
    const z = Z0 + i * (Z1 - Z0 - 0.3) / 3;
    caja(X1, X1 + 0.05, 0, H, z, z + 0.3, 'concreto', REMATE);
  }
  pano('frente', X0, X1, 3.0, 3.2, Z0 - 0.03, 'concreto', REMATE);
  pano('der', Z0, Z1, 3.0, 3.2, X1 + 0.03, 'concreto', REMATE);
  // rear openings
  rejilla(10.5, 21.5, 3.6, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: 0x7d8284, nx: 3});
  }, {margenX: 0.5, margenY: 0.05});

  // white rooftop room and water tank
  caja(10.0, 14.2, 5.4, 7.2, 12.5, 17.2, 'liso', 0xd3d5d3);
  caja(9.85, 14.35, 7.2, 7.32, 12.35, 17.35, 'metal', LAMINA);
  ventana('frente', 10.8, 12.0, 6.15, 6.95, 12.5, {vidrio: VID, marco: 0x8d9193, nx: 2});
  caja(17.4, 18.8, 5.4, 6.2, 9.5, 10.9, 'concreto', REMATE);
  caja(17.55, 18.65, 6.2, 7.3, 9.65, 10.75, 'liso', 0x2b2d30);

  // ---------- Grey metal gate and fence in front of the warehouse ----------
  const F = 3.05;
  caja(X0, 22.4, 0, 0.35, F, F + 0.15, 'concreto', 0x8f8c84);
  const n = 8, paso = (22.4 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, b = a + paso;
    caja(a, a + 0.12, 0.35, 2.6, F, F + 0.12, 'metal', 0x7f8588);
    if (i < 2) {
      // solid gate leaves
      caja(a + 0.12, b, 0.35, 2.5, F + 0.03, F + 0.09, 'metal', 0x747a7e);
      for (let k = 1; k < 5; k++) {
        const x = a + 0.12 + k * (paso - 0.12) / 5;
        pano('frente', x, x + 0.04, 0.4, 2.45, F + 0.015, 'metal', 0x5e6467);
      }
    } else {
      caja(a + 0.12, b, 0.35, 1.3, F + 0.03, F + 0.09, 'metal', REJA);
      baranda('frente', a + 0.12, b, 1.3, F + 0.06, {alto: 1.2, color: 0xb4babd, cada: 0.2});
    }
  }
  caja(22.28, 22.4, 0, 2.6, F, F + 0.12, 'metal', 0x7f8588);
  // fence return to the warehouse
  caja(22.3, 22.4, 0, 2.4, F + 0.12, Z0, 'metal', REJA);
}
