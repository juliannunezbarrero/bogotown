export const medidas = { ancho: 13.7, fondo: 25.2, alto: 9.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9296, GRIS2 = 0x7e8286, NEGRO = 0x26272b, ROJO = 0xd8232a;
  const BLANCO = 0xe9eaea, LONA = 0xb9c8d1, TINTA = 0x2b3038, ESMERIL = 0xb4c0bc;
  const ZB = 24.8;

  // ---------- helpers ----------
  const soffit = (x0, x1, y, z0, z1, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const arco = (cx, cy, r0, r1, z, col, a0, a1, n) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  // steering wheel logo
  const volante = (cx, cy, r, z, aro, centro) => {
    if (centro !== null) arco(cx, cy, 0.01, r * 0.8, z, centro, 0, Math.PI * 2, 20);
    arco(cx, cy, r * 0.74, r, z - 0.015, aro, 0, Math.PI * 2, 24);
    arco(cx, cy, 0.01, r * 0.27, z - 0.015, aro, 0, Math.PI * 2, 12);
    const angs = [Math.PI * 0.86, Math.PI * 0.14, Math.PI * 1.5];
    for (const a of angs) {
      const c = Math.cos(a), s = Math.sin(a), w = r * 0.14, w2 = r * 0.24;
      const r0 = r * 0.15, r1 = r * 0.8;
      cuad([cx + c * r0 - s * w, cy + s * r0 + c * w, z - 0.015],
           [cx + c * r1 - s * w2, cy + s * r1 + c * w2, z - 0.015],
           [cx + c * r1 + s * w2, cy + s * r1 - c * w2, z - 0.015],
           [cx + c * r0 + s * w, cy + s * r0 - c * w, z - 0.015], 'liso', aro);
    }
  };

  // ---------- main masses ----------
  caja(0, 13.6, 3.0, 8.2, 1.2, ZB, 'concreto', GRIS);
  caja(3.5, 13.6, 0, 3.0, 1.2, ZB, 'concreto', GRIS);
  caja(0, 3.5, 0, 3.0, 5, ZB, 'concreto', 0x54575b);
  caja(0, 0.9, 0, 3.0, 1.2, 5, 'concreto', GRIS);
  // dark right flank, grey further back
  caja(13.6, 13.7, 0, 8.75, 1.2, 9, 'liso', NEGRO);
  caja(13.6, 13.7, 0, 8.2, 9, ZB, 'concreto', GRIS2);

  // ---------- left grey portal ----------
  caja(0, 0.9, 0, 9.1, 0, 1.2, 'liso', GRIS);
  caja(0.9, 3.5, 6.5, 9.1, 0, 1.2, 'liso', GRIS);
  caja(3.5, 4.9, 8.75, 9.1, 0, 1.2, 'liso', GRIS);
  soffit(0.9, 3.5, 6.5, 0, 0.7, 'liso', GRIS2);
  caja(0.9, 3.5, 3.0, 6.5, 0.7, 1.2, 'liso', GRIS2);
  soffit(0.9, 3.5, 3.0, 0.7, 5, 'liso', 0x4a4d51);
  // left banner
  pano('frente', 0.95, 3.45, 3.6, 5.85, 0.67, 'liso', LONA);
  cuad([0.95, 5.85, 0.65], [1.12, 5.85, 0.65], [1.5, 3.6, 0.65], [0.95, 3.6, 0.65], 'liso', ROJO);
  aviso('frente', 1.5, 3.05, 5.35, 5.6, 0.65, 'SOLUCIONES', {fondo: LONA, tinta: TINTA});
  aviso('frente', 1.5, 3.05, 5.1, 5.33, 0.65, 'TECNOLÓGICAS', {fondo: LONA, tinta: ROJO});
  aviso('frente', 1.5, 2.1, 4.87, 5.08, 0.65, 'PARA', {fondo: LONA, tinta: TINTA});
  rejilla(1.6, 3.35, 3.75, 4.75, 2, 3, (a0, a1, y0, y1) => {
    const ym = (y0 + y1) / 2;
    arco(a0 + 0.12, ym, 0.06, 0.09, 0.65, 0x6d7c88, 0, Math.PI * 2, 8);
    pano('frente', a0 + 0.27, a1 - 0.1, ym + 0.02, ym + 0.05, 0.65, 'liso', 0x6d7c88);
    pano('frente', a0 + 0.27, a1 - 0.25, ym - 0.06, ym - 0.03, 0.65, 'liso', 0x6d7c88);
  });
  // garage: louvred gate leaf with door, dark passage behind
  caja(0.9, 1.95, 0, 3.0, 0.95, 1.05, 'metal', 0x74787c);
  for (let i = 0; i < 17; i++) {
    const y = 0.15 + i * 0.165;
    caja(0.96, 1.89, y, y + 0.07, 0.91, 0.95, 'metal', 0x93979b);
  }
  caja(1.42, 1.46, 0.1, 2.95, 0.89, 0.95, 'metal', 0x5a5e62);
  pano('frente', 1.0, 3.45, 0.02, 2.95, 4.97, 'liso', 0x35373a);
  pano('frente', 0.25, 0.65, 0.9, 1.5, -0.02, 'metal', 0x606468);

  // ---------- right volume: front piers and walls ----------
  caja(3.5, 4.3, 0, 3.1, 0, 1.2, 'liso', GRIS);
  caja(3.5, 9.3, 3.1, 6.6, 0, 1.2, 'liso', GRIS);
  caja(9.3, 10.0, 0, 6.6, 0, 1.2, 'liso', GRIS);
  caja(3.5, 13.25, 6.6, 8.75, 0, 1.2, 'liso', NEGRO);
  caja(10.0, 13.25, 3.1, 6.6, 0.7, 1.2, 'liso', GRIS);
  soffit(10.0, 13.25, 6.6, -0.25, 0.7, 'liso', GRIS2);
  soffit(4.3, 9.3, 3.1, 0, 0.6, 'liso', GRIS2);
  soffit(10.0, 13.25, 3.1, 0.6, 0.75, 'liso', GRIS2);

  // projecting black frame
  caja(3.5, 4.3, 3.1, 8.75, -0.4, 0, 'liso', NEGRO);
  caja(4.3, 13.25, 8.25, 8.75, -0.4, 0, 'liso', NEGRO);
  caja(13.25, 13.7, 0, 8.75, -0.4, 1.2, 'liso', NEGRO);
  caja(4.3, 9.9, 3.1, 3.65, -0.4, 0, 'liso', NEGRO);
  soffit(3.5, 9.9, 3.1, -0.4, 0, 'liso', NEGRO);
  soffit(4.3, 13.25, 8.25, -0.4, -0.25, 'liso', NEGRO);

  // ---------- main red sign ----------
  caja(4.3, 13.25, 6.6, 8.25, -0.25, 0, 'liso', ROJO);
  soffit(4.3, 10.0, 6.6, -0.25, 0, 'liso', 0xa81b21);
  volante(6.4, 7.68, 0.43, -0.28, 0xd3d6d9, 0x55585d);
  aviso('frente', 6.9, 11.45, 7.3, 8.08, -0.28, 'detektor', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.9, 10.7, 6.82, 7.15, -0.28, 'Soluciones para tu tranquilidad', {fondo: ROJO, tinta: 0xffffff});

  // vents under the sign
  const rej = [[6.4, 7.05], [7.2, 7.88], [8.05, 8.75]];
  for (const [a, b] of rej) {
    pano('frente', a, b, 6.32, 6.5, -0.02, 'metal', 0x3a3d40);
    for (let k = 0; k < 3; k++)
      pano('frente', a, b, 6.345 + k * 0.05, 6.365 + k * 0.05, -0.035, 'metal', 0x85898d);
  }

  // ---------- central billboard ----------
  caja(4.4, 9.25, 3.7, 6.02, -0.06, 0, 'liso', LONA);
  const zb = -0.08;
  const linea = (a0, a1, y0, y1, t, tinta) =>
    aviso('frente', a0, a1, y0, y1, zb, t, {fondo: LONA, tinta});
  linea(5.0, 6.35, 5.5, 5.74, 'MONITOREO', TINTA);
  linea(5.0, 6.35, 5.25, 5.48, 'RASTREO Y', ROJO);
  linea(5.0, 6.85, 5.0, 5.23, 'LOCALIZACIÓN', TINTA);
  linea(5.0, 7.0, 4.81, 4.97, 'DE VEHÍCULOS Y FLOTAS', TINTA);
  linea(5.0, 7.1, 4.63, 4.79, 'AL ALCANCE DE TU MANO', TINTA);
  linea(5.1, 8.15, 4.1, 4.32, 'HEMOS LOCALIZADO MÁS DE', ROJO);
  linea(5.1, 8.3, 3.86, 4.08, '120.000 VEHÍCULOS ROBADOS.', ROJO);
  // red dial and SUV
  arco(8.35, 5.12, 0.01, 0.55, zb, 0xe0564f, 0, Math.PI, 14);
  arco(8.35, 5.12, 0.6, 0.74, zb, ROJO, 0, Math.PI, 16);
  const q = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([7.45, 4.72], [9.1, 4.8], [9.1, 5.1], [7.48, 5.03], -0.1, 0x9f1f22);
  q([7.8, 5.03], [9.08, 5.08], [8.9, 5.36], [8.1, 5.36], -0.1, 0x2a2527);
  q([7.92, 5.07], [8.4, 5.09], [8.4, 5.31], [8.13, 5.31], -0.115, 0x71818c);
  q([8.46, 5.09], [8.95, 5.1], [8.84, 5.31], [8.46, 5.31], -0.115, 0x71818c);
  q([7.47, 4.7], [8.0, 4.7], [8.0, 4.88], [7.47, 4.88], -0.115, 0x25262a);
  for (const wx of [8.12, 8.93]) {
    arco(wx, 4.76, 0.08, 0.16, -0.12, 0x17181a, 0, Math.PI * 2, 12);
    arco(wx, 4.76, 0.01, 0.08, -0.12, 0xa3a7aa, 0, Math.PI * 2, 8);
  }
  // dotted corner pattern
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6 - i; j++) {
    const s = 0.045 - 0.004 * (i + j);
    pano('frente', 4.45 + i * 0.09, 4.45 + i * 0.09 + s, 3.76 + j * 0.09, 3.76 + j * 0.09 + s, zb, 'liso', 0x55636f);
  }

  // ---------- right recessed banner ----------
  pano('frente', 10.08, 13.2, 3.6, 5.85, 0.67, 'liso', LONA);
  cuad([12.9, 5.85, 0.65], [13.2, 5.85, 0.65], [13.2, 3.6, 0.65], [12.4, 3.6, 0.65], 'liso', ROJO);
  aviso('frente', 10.35, 11.7, 5.32, 5.58, 0.65, 'SOMOS LA', {fondo: LONA, tinta: TINTA});
  aviso('frente', 10.35, 12.15, 5.04, 5.3, 0.65, 'COMPAÑÍA #1', {fondo: LONA, tinta: ROJO});
  aviso('frente', 10.35, 11.8, 4.87, 5.01, 0.65, 'EN SEGUIMIENTO Y', {fondo: LONA, tinta: TINTA});
  aviso('frente', 10.35, 11.85, 4.71, 4.85, 0.65, 'GESTIÓN DE ACTIVOS', {fondo: LONA, tinta: TINTA});
  for (let i = 0; i < 4; i++) {
    const cx = 10.8 + i * 0.44;
    arco(cx, 4.38, 0.01, 0.17, 0.65, ROJO, 0, Math.PI * 2, 14);
    pano('frente', cx - 0.07, cx + 0.07, 4.33, 4.43, 0.63, 'liso', 0xf2dcdc);
    pano('frente', cx - 0.13, cx + 0.13, 4.09, 4.12, 0.65, 'liso', 0x55636f);
  }

  // ---------- ground floor shopfronts ----------
  caja(4.3, 9.3, 0, 3.1, 0.6, 1.2, 'liso', BLANCO);
  caja(10.0, 13.25, 0, 3.1, 0.6, 1.2, 'liso', BLANCO);
  // rolling shutter boxes
  caja(4.3, 9.3, 2.68, 3.05, 0.4, 0.6, 'metal', BLANCO);
  caja(10.0, 13.25, 2.68, 3.05, 0.4, 0.6, 'metal', BLANCO);
  soffit(4.3, 9.3, 2.68, 0.4, 0.6, 'metal', 0xbfc2c3);
  soffit(10.0, 13.25, 2.68, 0.4, 0.6, 'metal', 0xbfc2c3);
  // white posts
  for (const [a, b] of [[4.3, 4.45], [6.8, 7.03], [9.15, 9.3], [10.0, 10.15], [13.1, 13.25]])
    caja(a, b, 0, 2.68, 0.42, 0.6, 'metal', BLANCO);
  const local = (a0, a1, nx) => {
    ventana('frente', a0, a1, 0.08, 2.66, 0.6, {vidrio: 0x586661, marco: 0xc9cdce, grosor: 0.05, saliente: 0.05, nx});
    // frosted film, one strip per glass leaf
    rejilla(a0 + 0.05, a1 - 0.05, 0.3, 2.1, nx, 1, (x0, x1, y0, y1) => {
      pano('frente', x0 + 0.03, x1 - 0.03, y0, y1, 0.565, 'vidrio', ESMERIL);
    });
  };
  local(4.45, 6.8, 3);
  local(7.03, 9.15, 3);
  local(10.15, 13.1, 4);
  // logos on the glass
  volante(6.92, 1.62, 0.46, 0.4, 0x26292b, null);
  aviso('frente', 5.95, 7.9, 0.62, 0.98, 0.39, 'detektor', {fondo: ESMERIL, tinta: 0x26292b});
  volante(11.62, 1.6, 0.42, 0.53, 0x26292b, ROJO);
  aviso('frente', 10.85, 12.4, 0.65, 0.98, 0.52, 'detektor', {fondo: ESMERIL, tinta: 0x26292b});
  // door handles
  for (const x of [11.52, 11.72]) caja(x - 0.02, x + 0.02, 0.35, 0.6, 0.5, 0.6, 'metal', 0xd5d8da);
  // small yellow plate beside the shopfront
  pano('frente', 4.0, 4.22, 2.72, 2.95, -0.02, 'liso', 0xd9a52b);

  // ---------- roof ----------
  techo(0.2, 13.5, 1.2, ZB - 0.2, 8.22, 'metal', 0x9a9d9f);
  caja(0, 0.2, 8.2, 8.75, 1.2, ZB, 'concreto', GRIS2);
  caja(13.4, 13.6, 8.2, 8.75, 1.2, ZB, 'concreto', GRIS2);
  caja(13.6, 13.7, 8.2, 8.75, 9, ZB, 'concreto', GRIS2);
  caja(0.2, 13.4, 8.2, 8.75, ZB - 0.2, ZB, 'concreto', GRIS2);
  // roof sheet ribs and translucent strips
  for (let i = 1; i < 14; i++)
    caja(0.2 + i * 0.94, 0.26 + i * 0.94, 8.22, 8.28, 1.2, ZB - 0.2, 'metal', 0x86898c);
  for (const x of [3.12, 6.88, 10.64])
    for (const z of [6, 14])
      caja(x, x + 0.72, 8.2, 8.3, z, z + 4, 'vidrio', 0xaebcc2);

  // ---------- back facade (inferred) ----------
  rejilla(0.6, 13.1, 4.6, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, ZB, {vidrio: 0x4c5a62, marco: 0x3a3d40, nx: 3});
  });
  ventana('fondo', 1.1, 3.2, 1.0, 2.4, ZB, {vidrio: 0x4c5a62, marco: 0x3a3d40, nx: 2});
  ventana('fondo', 7.4, 9.5, 1.0, 2.4, ZB, {vidrio: 0x4c5a62, marco: 0x3a3d40, nx: 2});
  pano('fondo', 5.0, 6.0, 0, 2.2, ZB + 0.03, 'metal', 0x5a5e62);
}
