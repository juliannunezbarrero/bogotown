export const medidas = { ancho: 15.0, fondo: 29.3, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e7e6, BL2 = 0xd6d8d8, GRIS = 0x9b9d9c, OSC = 0x25282b, VERDE = 0x2f7044;
  const VID = 0x35444d, AZUL = 0x3d5a94, NEGRO = 0x1b1c1e, REJA = 0xeeeeec, TECHO = 0x8d908f;
  const X1 = 14.98, ZB = 21.15;

  // round water tank
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 10, p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    const ym = y1 - 0.15, k = 0.6;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[i + 1];
      const a2 = [cx + (a[0] - cx) * k, cz + (a[1] - cz) * k];
      const b2 = [cx + (b[0] - cx) * k, cz + (b[1] - cz) * k];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], ym, b[1]], [a[0], ym, a[1]], 'liso', NEGRO);
      cuad([a[0], ym, a[1]], [b[0], ym, b[1]], [b2[0], y1, b2[1]], [a2[0], y1, a2[1]], 'liso', 0x292a2c);
    }
    techo(cx - r * 0.5, cx + r * 0.5, cz - r * 0.5, cz + r * 0.5, y1 - 0.01, 'liso', 0x292a2c);
  };

  // ---------- YARD SLABS ----------
  caja(0.12, 5.35, 0, 0.1, 6.13, 10.05, 'concreto', 0xa39f98);
  caja(5.35, 7.9, 0, 0.1, 0.1, 3.05, 'concreto', 0xa39f98);

  // ---------- REAR TWO-STOREY WHITE VOLUME (Zonamedica) ----------
  caja(0.12, 7.9, 0, 6.2, 10, ZB, 'liso', BL);
  techo(0.3, 7.7, 10.2, ZB - 0.2, 6.22, 'metal', TECHO);
  caja(0.12, 7.9, 6.2, 6.42, 9.85, 10.15, 'liso', BL2);
  caja(0.12, 0.3, 6.2, 6.42, 10.15, ZB, 'liso', BL2);
  caja(7.72, 7.9, 6.2, 6.42, 10.15, ZB, 'liso', BL2);
  caja(0.3, 7.72, 6.2, 6.42, ZB - 0.18, ZB, 'liso', BL2);
  for (let i = 1; i < 12; i++) caja(0.3 + i * 0.617, 0.35 + i * 0.617, 6.2, 6.27, 10.15, ZB - 0.18, 'metal', 0xa5a8a7);
  // upper windows
  ventana('frente', 0.6, 2.0, 4.5, 5.6, 10, {vidrio: VID, marco: 0xf2f2f0, nx: 2});
  ventana('frente', 2.8, 4.2, 4.5, 5.6, 10, {vidrio: VID, marco: 0xf2f2f0, nx: 2});
  ventana('frente', 5.0, 6.5, 4.6, 5.7, 10, {vidrio: VID, marco: 0xf2f2f0, nx: 2, ny: 5});
  caja(0.12, 5.3, 3.2, 3.3, 9.92, 10, 'liso', BL2);
  // ground floor on the yard
  caja(0.12, 5.3, 0.1, 0.8, 9.95, 10, 'liso', VERDE);
  ventana('frente', 0.5, 2.2, 1.0, 2.5, 9.95, {vidrio: VID, marco: VERDE, nx: 3});
  ventana('frente', 2.6, 3.7, 0.1, 2.5, 9.95, {vidrio: VID, marco: VERDE, nx: 2, saliente: 0.08});
  ventana('frente', 4.0, 5.1, 1.0, 2.5, 9.95, {vidrio: VID, marco: VERDE, nx: 2});
  tanque(6.95, 11.3, 0.58, 6.2, 7.35);
  tanque(5.6, 11.4, 0.5, 6.2, 7.2);

  // ---------- LOW LINK VOLUME ----------
  caja(5.35, 7.9, 0, 3.9, 3, 10, 'liso', BL);
  techo(5.4, 7.88, 3.15, 9.95, 3.92, 'concreto', TECHO);
  caja(5.35, 7.9, 3.9, 4.05, 2.95, 3.12, 'liso', BL2);
  ventana('frente', 5.7, 6.5, 0.1, 2.3, 3, {vidrio: VID, marco: VERDE});
  ventana('frente', 6.8, 7.6, 1.1, 2.3, 3, {vidrio: VID, marco: 0xf2f2f0, ny: 3});
  ventana('izq', 7.0, 8.4, 1.1, 2.4, 5.35, {vidrio: VID, marco: 0xf2f2f0, nx: 2});
  // satellite dish
  {
    const cx = 7.35, cy = 4.75, cz = 3.35, r = 0.45, n = 12;
    caja(cx - 0.03, cx + 0.03, 3.9, cy, cz, cz + 0.06, 'metal', 0x55585a);
    const q = i => {
      const a = i / n * Math.PI * 2;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), cz - 0.12 - 0.1 * Math.sin(a)];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, cz], q(i), q(i + 1), q(i + 2), 'metal', 0x77797a);
  }

  // ---------- ZONAMEDICA FENCE, PIER AND SIGN ----------
  caja(0.12, 0.28, 0.1, 2.3, 6.3, 10, 'liso', BL2);
  baranda('frente', 0.15, 4.2, 0.1, 6.2, {alto: 2.3, color: REJA, cada: 0.17});
  for (const x of [0.15, 1.45, 2.8, 4.06]) caja(x, x + 0.12, 0, 2.55, 6.14, 6.26, 'metal', REJA);
  caja(0.15, 4.2, 0.3, 0.38, 6.16, 6.24, 'metal', REJA);
  caja(0.15, 4.2, 1.95, 2.02, 6.16, 6.24, 'metal', REJA);
  caja(4.2, 5.28, 0, 2.5, 6.13, 6.55, 'concreto', 0xc3c3bf);
  caja(4.18, 5.3, 0, 0.9, 6.12, 6.57, 'liso', VERDE);
  // sign box on posts
  for (const x of [0.6, 2.6, 4.75]) caja(x, x + 0.13, 0, 4.2, 6.6, 6.73, 'metal', 0x3a3d40);
  caja(0.2, 5.25, 4.1, 6.8, 6.5, 6.85, 'liso', 0xdfe1e1);
  aviso('frente', 0.35, 5.1, 5.15, 6.05, 6.48, 'ZONAMEDICA', {fondo: 0xdfe1e1, tinta: 0x2b50ae});
  aviso('frente', 0.9, 5.1, 4.65, 5.05, 6.48, 'EXÁMENES OCUPACIONALES', {fondo: 0xdfe1e1, tinta: 0x26282b});
  pano('frente', 0.2, 5.25, 6.2, 6.22, 6.485, 'liso', 0xa9acac);
  for (const x of [1.85, 3.55]) pano('frente', x, x + 0.02, 6.22, 6.8, 6.485, 'liso', 0xa9acac);

  // ---------- FENCE OF THE SIDE PASSAGE ----------
  baranda('frente', 5.4, 7.88, 0.1, 0.17, {alto: 2.4, color: 0xd9d8d2, cada: 0.15});
  for (const x of [5.4, 6.6, 7.78]) caja(x, x + 0.08, 0, 2.75, 0.12, 0.2, 'metal', 0x4a4643);
  caja(5.4, 7.9, 2.68, 2.76, 0.12, 0.2, 'metal', 0x4a4643);

  // ---------- DE-LEITE 105 ----------
  caja(7.9, 11.5, 0, 4.7, 1.5, ZB, 'liso', BL);
  caja(7.9, 11.5, 2.35, 5.0, 0.1, 1.5, 'liso', BL);
  caja(7.9, 8.15, 0, 2.35, 0.1, 1.5, 'liso', BL2);
  caja(11.2, 11.5, 0, 2.35, 0.1, 1.5, 'liso', BL2);
  techo(7.95, 11.45, 1.55, ZB - 0.05, 4.72, 'metal', TECHO);
  caja(7.88, 11.52, 5.0, 5.1, 0.04, 1.55, 'liso', BL2);
  // dark recessed shopfront
  pano('frente', 8.15, 11.2, 0, 2.35, 1.48, 'liso', OSC);
  ventana('frente', 8.2, 9.9, 0.9, 2.25, 1.46, {vidrio: 0x2b3439, marco: 0x4b4f52, nx: 3});
  ventana('frente', 10.0, 11.15, 0, 2.25, 1.46, {vidrio: 0x2b3439, marco: 0x4b4f52, nx: 2});
  caja(8.15, 9.8, 0, 0.95, 0.75, 1.2, 'metal', 0xa9adae);
  ventana('frente', 8.2, 9.75, 0.35, 0.9, 0.75, {vidrio: 0x56666c, marco: 0xc4c7c8, nx: 2, saliente: 0.03});
  // rolled shutter box, fascia, ledge
  caja(7.95, 11.45, 2.35, 2.68, -0.04, 0.1, 'liso', 0x3b414d);
  aviso('frente', 8.9, 11.3, 2.4, 2.63, -0.06, 'DE-LEITE', {fondo: 0x3b414d, tinta: 0xd5d8dc});
  caja(7.9, 11.5, 3.08, 3.18, -0.08, 0.1, 'liso', BL2);
  // Pepsi sign
  caja(7.95, 11.2, 3.3, 4.4, -0.14, 0.1, 'metal', 0x59677f);
  pano('frente', 8.0, 11.15, 3.35, 4.35, -0.15, 'liso', AZUL);
  aviso('frente', 8.85, 9.6, 3.68, 3.98, -0.165, 'pepsi', {fondo: AZUL, tinta: 0xf0f2f5});
  aviso('frente', 9.7, 11.05, 4.0, 4.28, -0.165, 'DE-LEITE', {fondo: AZUL, tinta: 0xe6e9ef});
  aviso('frente', 9.7, 11.05, 3.4, 3.98, -0.165, '105', {fondo: AZUL, tinta: 0xf0f2f5});
  {
    // round logo: red top, white band, blue bottom
    const cx = 8.47, cy = 3.84, r = 0.27, z = -0.17, n = 6;
    const w = y => Math.sqrt(Math.max(0, r * r - y * y));
    for (let i = 0; i < n; i++) {
      const a = -r + 2 * r * i / n, b = -r + 2 * r * (i + 1) / n;
      const c = i < 2 ? 0x1d57a8 : (i < 4 ? 0xf4f4f4 : 0xd23b34);
      cuad([cx - w(a), cy + a, z], [cx + w(a), cy + a, z], [cx + w(b), cy + b, z], [cx - w(b), cy + b, z], 'liso', c);
    }
  }
  tanque(10.7, 2.5, 0.55, 4.7, 5.65);

  // sloping canvas awning
  cuad([5.5, 3.2, -1.3], [11.4, 3.0, -1.3], [11.4, 2.72, 0.1], [5.5, 2.72, 0.1], 'liso', 0xb5ab9b);
  cuad([5.5, 3.2, -1.3], [11.4, 3.0, -1.3], [11.4, 2.8, -1.32], [5.5, 3.0, -1.32], 'liso', 0x8f877b);
  for (const x of [5.5, 7.85]) caja(x, x + 0.06, 0, 3.1, -1.3, -1.24, 'metal', 0x4a4643);
  caja(5.5, 5.56, 2.66, 2.74, -1.3, 0.2, 'metal', 0x4a4643);
  caja(7.85, 7.91, 2.66, 2.74, -1.3, 0.2, 'metal', 0x4a4643);
  caja(11.34, 11.4, 2.66, 2.74, -1.3, 0.1, 'metal', 0x4a4643);
  caja(11.34, 11.4, 2.66, 3.0, -1.3, -1.24, 'metal', 0x4a4643);

  // ---------- COLORES ----------
  caja(11.5, X1, 0, 4.0, 1.3, ZB, 'liso', BL2);
  caja(11.5, X1, 2.5, 4.35, 0.1, 1.3, 'liso', 0xdcdcd9);
  caja(11.5, 13.6, 0, 2.5, 0.1, 1.3, 'liso', 0xd2d3d1);
  caja(14.86, X1, 0, 2.5, 0.1, 1.3, 'liso', 0xd2d3d1);
  caja(11.5, X1, 4.35, 4.43, 0.04, 1.35, 'concreto', 0xb9b9b5);
  techo(11.55, X1 - 0.05, 1.4, ZB - 0.05, 4.02, 'metal', TECHO);
  // multicoloured lettering
  {
    const t = 'COLORES';
    const col = [0xc93a35, 0xe08a25, 0x4f9b3e, 0x2c8fa8, 0xd8a51e, 0x3566b5, 0x7d3f98];
    const a = 11.68, w = (14.88 - a) / 7;
    for (let i = 0; i < 7; i++) {
      aviso('frente', a + i * w, a + (i + 1) * w, 3.2, 4.27, 0.07, t[i], {fondo: 0xdcdcd9, tinta: col[i]});
    }
  }
  aviso('frente', 12.5, 14.85, 2.84, 3.08, 0.07, 'PAPELERÍA E IMPRESIÓN', {fondo: 0xdcdcd9, tinta: 0x2a2b2d});
  caja(11.5, X1, 2.62, 2.72, -0.02, 0.1, 'liso', 0xc4c5c2);
  // louvred grey shutter strip
  caja(11.58, 11.86, 0, 2.5, 0.05, 0.1, 'metal', GRIS);
  for (let i = 0; i < 16; i++) caja(11.58, 11.86, 0.1 + i * 0.15, 0.15 + i * 0.15, 0.02, 0.05, 'metal', 0xb9bcbc);
  // barred high window and poster
  ventana('frente', 11.95, 13.5, 2.02, 2.48, 0.1, {vidrio: VID, marco: 0xc9cbca, nx: 6});
  caja(11.95, 13.5, 0.6, 1.95, 0.04, 0.1, 'liso', 0xe0b12e);
  aviso('frente', 12.0, 13.45, 1.63, 1.92, 0.02, 'IMPRESIÓN DIGITAL', {fondo: 0xa92d3a, tinta: 0xf6e04a});
  pano('frente', 12.6, 13.42, 1.15, 1.58, 0.025, 'liso', 0x5b2f6e);
  pano('frente', 12.03, 12.5, 1.1, 1.55, 0.025, 'liso', 0xc65a2e);
  aviso('frente', 12.05, 13.4, 0.68, 1.02, 0.02, 'COPIAS · PLOTTER', {fondo: 0xe0b12e, tinta: 0x4a2a62});
  caja(11.88, 13.6, 0, 0.3, 0.06, 0.1, 'concreto', 0x8d8b87);
  // recessed entrance
  pano('frente', 13.6, 14.86, 0, 2.5, 1.28, 'liso', OSC);
  ventana('frente', 13.65, 14.8, 0, 2.4, 1.26, {vidrio: 0x2f3a40, marco: 0x6a4a38, nx: 2});
  caja(13.58, 13.66, 0, 2.5, 0.05, 0.1, 'metal', 0x6d6f70);
  caja(14.82, 14.9, 0, 2.5, 0.05, 0.1, 'metal', 0x6d6f70);
  caja(13.58, 14.9, 2.42, 2.52, 0.05, 0.1, 'metal', 0x6d6f70);

  // roof ridges on both shops
  for (let i = 1; i < 7; i++) caja(7.9 + i * 0.5, 7.95 + i * 0.5, 4.7, 4.77, 3.3, ZB, 'metal', 0xa5a8a7);
  for (let i = 1; i < 7; i++) caja(11.5 + i * 0.5, 11.55 + i * 0.5, 4.0, 4.07, 1.4, ZB, 'metal', 0xa5a8a7);

  // ---------- REAR WING ----------
  caja(0.12, 3.45, 0, 3.2, ZB, 29.2, 'liso', BL2);
  techo(0.15, 3.42, ZB + 0.02, 29.15, 3.22, 'metal', TECHO);
  caja(0.12, 3.45, 3.2, 3.35, 29.05, 29.2, 'liso', BL);
  ventana('fondo', 0.8, 2.6, 1.0, 2.3, 29.2, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.04});
  ventana('der', 22.6, 24.0, 1.0, 2.3, 3.45, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});
  ventana('der', 25.6, 27.0, 1.0, 2.3, 3.45, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});

  // ---------- BACK FACADES ----------
  for (const x of [0.9, 3.4, 5.9]) ventana('fondo', x, x + 1.3, 4.3, 5.5, ZB, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});
  ventana('fondo', 4.4, 5.3, 0, 2.2, ZB, {vidrio: VID, marco: VERDE, saliente: 0.03});
  ventana('fondo', 6.0, 7.3, 1.0, 2.3, ZB, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});
  ventana('fondo', 9.0, 10.4, 1.2, 2.4, ZB, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});
  ventana('fondo', 12.5, 13.9, 1.2, 2.4, ZB, {vidrio: VID, marco: 0xf2f2f0, nx: 2, saliente: 0.03});
}
