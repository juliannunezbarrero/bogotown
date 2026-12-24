export const medidas = { ancho: 12.4, fondo: 18.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, BLANCO2 = 0xcfcfca, GRIS = 0x77736d, NEGRO = 0x1d1d20;
  const OCRE = 0xc79a45, MADERA = 0xa8742f, VIDRIO = 0x2b3436, LAMINA = 0xa9abab, TEJA = 0x756a60;

  // ---------- MASSING ----------
  // right body (shop): ground floor set back behind the shopfront, solid upper floor
  caja(6.9, 12.1, 0, 3.3, 1.1, 11.65, 'liso', BLANCO2);
  caja(6.9, 12.1, 3.3, 6.2, 0, 11.65, 'concreto', BLANCO);
  caja(6.9, 7.08, 0, 3.3, 0, 1.75, 'liso', BLANCO);
  // grey party pier against the right neighbour
  caja(12.1, 12.4, 0, 6.8, 0, 11.65, 'concreto', GRIS);
  // left body, set back from the shop
  caja(4.4, 6.9, 0, 6.2, 1.72, 11.65, 'concreto', BLANCO);
  // rear body, full lot width
  caja(0.22, 12.4, 0, 5.3, 11.65, 17.78, 'concreto', BLANCO2);

  // ---------- PARAPETS ----------
  caja(6.9, 12.1, 6.2, 6.6, 0, 0.2, 'concreto', BLANCO);
  caja(6.9, 12.1, 6.6, 6.67, -0.05, 0.24, 'concreto', 0x6d6a64);
  caja(4.4, 6.9, 6.2, 6.5, 1.72, 1.92, 'concreto', BLANCO);
  caja(4.4, 4.6, 6.2, 6.5, 1.92, 11.65, 'concreto', BLANCO);
  caja(4.36, 6.9, 6.5, 6.56, 1.68, 1.95, 'concreto', 0x6d6a64);
  caja(4.36, 4.63, 6.5, 6.56, 1.95, 11.65, 'concreto', 0x6d6a64);
  caja(6.9, 7.05, 6.2, 6.6, 0.2, 1.75, 'concreto', BLANCO);
  techo(4.6, 6.9, 1.92, 11.65, 6.22, 'concreto', 0x85817a);

  // ---------- TILED GABLE ROOF ----------
  const n = 20, w = 5.2 / n;
  for (let i = 0; i < n; i++) {
    const a = 6.9 + i * w, c = i % 2 ? TEJA : 0x5c534c;
    inclinado(a, a + w, 6.25, 0.2, 7.05, 5.9, 'liso', c);
    inclinado(a, a + w, 7.05, 5.9, 6.2, 11.65, 'liso', c);
  }
  caja(6.9, 12.1, 6.98, 7.1, 5.8, 6.0, 'liso', 0x6b5e54);
  cuad([6.9, 6.2, 0.2], [6.9, 7.05, 5.9], [6.9, 6.2, 11.65], [6.9, 6.2, 5.9], 'concreto', BLANCO2);
  cuad([12.1, 6.2, 0.2], [12.1, 7.05, 5.9], [12.1, 6.2, 11.65], [12.1, 6.2, 5.9], 'concreto', GRIS);

  // black water tank on its base
  caja(8.4, 9.8, 6.2, 6.9, 8.3, 9.7, 'concreto', 0x6a625b);
  caja(8.5, 9.7, 6.9, 7.8, 8.75, 9.25, 'liso', NEGRO);
  caja(8.85, 9.35, 6.9, 7.8, 8.4, 9.6, 'liso', NEGRO);
  caja(8.65, 9.55, 6.9, 7.8, 8.55, 9.45, 'liso', NEGRO);
  caja(8.85, 9.35, 7.8, 7.95, 8.75, 9.25, 'liso', 0x2a2a2d);

  // rear roof
  caja(0.22, 12.4, 5.3, 5.6, 17.6, 17.78, 'concreto', BLANCO2);
  caja(0.22, 0.4, 5.3, 5.6, 11.65, 17.6, 'concreto', BLANCO2);
  caja(12.22, 12.4, 5.3, 5.6, 11.65, 17.6, 'concreto', GRIS);
  caja(0.4, 4.4, 5.3, 5.6, 11.65, 11.83, 'concreto', BLANCO2);
  techo(0.4, 12.22, 11.83, 17.6, 5.33, 'concreto', 0x7f7b74);

  // ---------- SHOPFRONT ----------
  // glazed bays either side of the recessed entrance
  caja(7.08, 8.8, 0, 3.3, 0.18, 1.1, 'liso', NEGRO);
  caja(10.8, 12.1, 0, 3.3, 0.18, 1.1, 'liso', NEGRO);
  ventana('frente', 7.16, 8.7, 0.75, 3.0, 0.18, { vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 10.92, 12.02, 0.2, 3.0, 0.18, { vidrio: VIDRIO, marco: NEGRO, nx: 1, ny: 1 });
  ventana('frente', 8.86, 10.74, 0.05, 3.0, 1.1, { vidrio: 0x3a2c22, marco: MADERA, nx: 2, ny: 1 });
  // entrance: wooden counter and menu boards
  caja(9.6, 10.7, 0, 1.0, 0.9, 1.1, 'liso', 0x8d5c33);
  pano('frente', 9.0, 9.5, 0.6, 2.4, 1.02, 'liso', 0x4c3a2d);
  for (let i = 0; i < 4; i++) pano('frente', 9.05, 9.45, 0.7 + i * 0.42, 1.0 + i * 0.42, 1.0, 'liso', 0xa58d70);
  // timber posts
  caja(7.02, 7.14, 0, 3.05, 0.02, 0.2, 'liso', MADERA);
  caja(8.74, 8.86, 0, 3.05, 0.02, 0.2, 'liso', MADERA);
  caja(10.74, 10.86, 0, 3.05, 0.02, 0.2, 'liso', MADERA);
  caja(11.99, 12.1, 0, 3.05, 0.02, 0.2, 'liso', MADERA);
  // posters
  pano('frente', 7.27, 7.88, 0.95, 2.9, 0.1, 'liso', 0xe6e8dc);
  pano('frente', 7.32, 7.83, 2.55, 2.82, 0.09, 'liso', 0x6d9c4b);
  pano('frente', 7.34, 7.58, 1.95, 2.4, 0.09, 'liso', 0xd99a45);
  pano('frente', 7.6, 7.81, 1.5, 2.1, 0.09, 'liso', 0x79a95a);
  pano('frente', 7.34, 7.6, 1.1, 1.55, 0.09, 'liso', 0xc7773a);
  pano('frente', 8.3, 8.62, 2.3, 2.65, 0.1, 'liso', 0xe9dfb8);
  pano('frente', 8.36, 8.62, 1.85, 2.12, 0.1, 'liso', 0x35a08c);
  pano('frente', 11.0, 11.55, 0.95, 2.9, 0.1, 'liso', 0xd99c4c);
  pano('frente', 11.06, 11.49, 2.2, 2.7, 0.09, 'liso', 0xf0d9a6);
  pano('frente', 11.06, 11.49, 1.2, 1.9, 0.09, 'liso', 0xeec27a);
  pano('frente', 11.65, 11.95, 1.4, 2.8, 0.1, 'liso', 0xc98036);
  // black bench and plinth
  caja(6.95, 8.8, 0, 0.72, -0.35, 0.2, 'liso', 0x25262b);
  caja(6.92, 8.83, 0.72, 0.79, -0.4, 0.2, 'liso', NEGRO);
  caja(8.8, 10.8, 0, 0.06, 0.1, 1.1, 'concreto', 0x55524e);

  // black awning
  caja(6.7, 12.1, 3.05, 3.55, -0.8, 0.18, 'liso', NEGRO);
  caja(6.7, 12.1, 3.0, 3.06, -0.83, -0.74, 'metal', 0x3a3a3d);
  cuad([6.9, 3.13, -0.83], [7.06, 3.29, -0.83], [6.9, 3.45, -0.83], [6.74, 3.29, -0.83], 'liso', 0xc9c23c);
  // floodlights on the awning
  for (const x of [8.1, 10.9]) caja(x, x + 0.2, 3.55, 3.7, -0.72, -0.55, 'metal', 0x2b2b2e);

  // corrugated metal fascia with the sign
  caja(6.9, 12.1, 3.55, 4.68, -0.1, 0, 'metal', LAMINA);
  const nr = 40, r = 5.2 / nr;
  for (let i = 0; i < nr; i++) {
    caja(6.9 + i * r, 6.9 + (i + 0.45) * r, 3.55, 4.68, -0.14, -0.1, 'metal', 0xbdbfbf);
  }
  aviso('frente', 8.0, 11.5, 3.93, 4.62, -0.16, "TOSTAO'", { fondo: LAMINA, tinta: 0x211d1b });
  aviso('frente', 9.15, 10.35, 3.66, 3.92, -0.16, 'Café & Pan', { fondo: LAMINA, tinta: 0x211d1b });

  // ---------- UPPER WINDOW OVER THE SHOP ----------
  ventana('frente', 9.05, 11.05, 4.8, 6.05, 0, { vidrio: 0x353c3e, marco: 0xc4c4be, nx: 4, ny: 1 });
  caja(8.98, 11.12, 4.72, 4.8, -0.12, 0, 'concreto', 0xb7b5ae);
  for (let i = 0; i <= 14; i++) {
    const x = 9.12 + i * 0.13;
    caja(x, x + 0.025, 4.8, 6.05, -0.1, -0.04, 'metal', NEGRO);
  }
  caja(9.05, 11.05, 5.12, 5.15, -0.11, -0.04, 'metal', NEGRO);
  caja(9.05, 11.05, 5.75, 5.78, -0.11, -0.04, 'metal', NEGRO);
  caja(9.48, 10.72, 5.0, 5.88, -0.13, -0.09, 'liso', 0xeeeeea);
  aviso('frente', 9.5, 10.7, 5.44, 5.86, -0.14, 'VENDE', { fondo: 0xeeeeea, tinta: 0x2b3a55 });
  aviso('frente', 9.5, 10.7, 5.02, 5.44, -0.14, '3214910400', { fondo: 0xeeeeea, tinta: 0x22252c });

  // ---------- LEFT BODY, FRONT ----------
  pano('frente', 4.4, 6.9, 0, 0.6, 1.7, 'liso', OCRE);
  ventana('frente', 4.72, 6.0, 4.55, 5.8, 1.72, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 3, ny: 1 });
  for (let i = 0; i < 9; i++) {
    const x = 4.8 + i * 0.138;
    caja(x, x + 0.02, 4.55, 5.8, 1.62, 1.68, 'metal', 0x4a4b4c);
  }
  // white grilled door
  caja(4.8, 5.6, 0, 2.3, 1.66, 1.72, 'metal', 0xc9cac6);
  for (let i = 0; i < 7; i++) pano('frente', 4.88, 5.52, 0.95 + i * 0.18, 1.03 + i * 0.18, 1.65, 'liso', 0x6f7373);
  // street plate
  aviso('frente', 5.75, 6.45, 3.12, 3.42, 1.69, 'Calle', { fondo: 0x2c6647, tinta: 0xf0f0ea });
  // joints in the render
  pano('frente', 4.4, 6.9, 3.6, 3.63, 1.705, 'liso', 0xa9a7a1);

  // ---------- LEFT SIDE ----------
  pano('izq', 1.72, 4.2, 0, 0.6, 4.38, 'liso', OCRE);
  for (const z of [3.6, 8.0]) {
    ventana('izq', z, z + 1.4, 4.55, 5.8, 4.4, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 3, ny: 1 });
  }
  ventana('izq', 4.5, 7.4, 0.25, 2.7, 4.4, { vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1 });
  ventana('izq', 7.8, 11.2, 0.25, 2.7, 4.4, { vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1 });
  caja(4.18, 4.4, 2.9, 3.5, 4.3, 11.5, 'liso', NEGRO);
  aviso('izq', 5.2, 10.6, 2.98, 3.42, 4.16, 'GROOMING SALON', { fondo: NEGRO, tinta: 0xe4e4e0 });

  // ---------- REAR BODY ----------
  ventana('frente', 0.6, 3.7, 0.2, 2.6, 11.65, { vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1 });
  caja(0.3, 4.15, 2.8, 3.4, 11.45, 11.65, 'liso', NEGRO);
  aviso('frente', 0.6, 3.8, 2.88, 3.32, 11.43, 'PELUQUERIA', { fondo: NEGRO, tinta: 0xe4e4e0 });
  ventana('frente', 1.3, 2.8, 3.8, 4.8, 11.65, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 2, ny: 1 });
  for (const z of [12.8, 15.5]) {
    ventana('izq', z, z + 1.3, 3.6, 4.7, 0.22, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 2, ny: 1 });
  }
  for (const x of [1.5, 5.3, 9.3]) {
    ventana('fondo', x, x + 1.4, 3.6, 4.7, 17.78, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.4, 1.1, 2.3, 17.78, { vidrio: 0x434b4d, marco: 0xb9bab5, nx: 2, ny: 1 });
  }
}
