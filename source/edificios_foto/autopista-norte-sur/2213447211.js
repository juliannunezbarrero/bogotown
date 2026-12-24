export const medidas = { ancho: 16.9, fondo: 9.2, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c7bf, BLANCO = 0xdad9d3, GRIS = 0xb3b0a6, MANCHA = 0x77756c;
  const LOSA = 0xe2e1dc, MARCO = 0x4a372d, VID = 0x39424a, ZOC = 0x77756f;
  const TECHO = 0x8b8982, MADERA = 0x5a3d2c, REJA = 0x2c2c2c;
  const F = 0.35;       // front wall plane
  const B = 9.1;        // back wall plane
  const H1 = 8.9, H2 = 8.3, H3 = 7.6;

  // ---- Massing ----
  caja(1.15, 8.6, 0, H1, F, B, 'concreto', MURO);
  caja(8.6, 13.4, 0, H2, F, B, 'concreto', BLANCO);
  caja(13.4, 16.8, 0, H3, 3.85, B, 'concreto', BLANCO);
  caja(0.1, 1.15, 0, 5.6, 6.1, B, 'concreto', GRIS);

  // ---- Roofs and parapets ----
  techo(1.3, 8.45, F + 0.15, B - 0.15, H1 + 0.02, 'concreto', TECHO);
  techo(8.75, 13.25, F + 0.15, B - 0.15, H2 + 0.02, 'concreto', TECHO);
  techo(13.5, 16.65, 4.0, B - 0.15, H3 + 0.02, 'concreto', TECHO);
  const pretil = (x0, x1, z0, z1, y, h, c) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.15, 'concreto', c);
    caja(x0, x1, y, y + h, z1 - 0.15, z1, 'concreto', c);
    caja(x0, x0 + 0.15, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
    caja(x1 - 0.15, x1, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
  };
  pretil(1.15, 8.6, F, B, H1, 0.3, GRIS);
  pretil(8.6, 13.4, F, B, H2, 0.25, BLANCO);
  pretil(13.4, 16.8, 3.85, B, H3, 0.25, BLANCO);
  techo(0.1, 1.15, 6.1, B, 5.62, 'concreto', TECHO);

  // Stair head / water tank room and antenna
  caja(1.5, 4.3, H1, 10.0, 5.6, 8.6, 'concreto', GRIS);
  caja(1.4, 4.4, 10.0, 10.12, 5.5, 8.7, 'concreto', MANCHA);
  ventana('der', 6.4, 7.4, 9.2, 9.8, 4.3, {vidrio: VID, marco: MARCO});
  caja(3.7, 3.75, 10.1, 11.2, 7.0, 7.05, 'metal', 0x555555);
  caja(3.2, 4.25, 11.0, 11.04, 7.0, 7.04, 'metal', 0x555555);
  caja(3.4, 4.05, 10.75, 10.79, 7.0, 7.04, 'metal', 0x555555);

  // ---- Projecting slabs on the front ----
  for (const y of [2.8, 5.65]) {
    caja(1.15, 13.4, y, y + 0.18, 0.13, F, 'concreto', LOSA);
    caja(13.4, 16.8, y, y + 0.18, 3.75, 3.85, 'concreto', LOSA);
  }
  caja(1.15, 8.6, H1 - 0.2, H1, 0.13, F, 'concreto', LOSA);
  caja(8.6, 13.4, H2 - 0.18, H2, 0.13, F, 'concreto', LOSA);
  // Vertical fins between dwellings
  caja(1.15, 1.35, 0, H1 - 0.2, 0.15, F, 'concreto', BLANCO);
  caja(8.5, 8.7, 0, H2 - 0.18, 0.15, F, 'concreto', BLANCO);
  caja(13.2, 13.4, 0, H2 - 0.18, 0.15, F, 'concreto', BLANCO);

  // ---- Front windows, upper floors ----
  const op = nx => ({vidrio: VID, marco: MARCO, grosor: 0.09, nx: nx, ny: 1});
  const vanos = [[1.8, 4.5, 3], [5.3, 8.0, 3], [9.2, 12.7, 4]];
  for (const y of [3.75, 6.55]) {
    for (const v of vanos) {
      ventana('frente', v[0], v[1], y, y + 1.45, F, op(v[2]));
      caja(v[0] - 0.1, v[1] + 0.1, y - 0.12, y, 0.22, F, 'concreto', LOSA);
    }
    ventana('frente', 14.0, 16.2, y, Math.min(y + 1.3, 7.3), 3.85, op(2));
  }

  // ---- Ground floor ----
  pano('frente', 1.35, 8.5, 0, 0.4, F - 0.012, 'concreto', ZOC);
  pano('frente', 8.7, 13.2, 0, 0.4, F - 0.012, 'concreto', ZOC);
  ventana('frente', 1.8, 4.2, 0.95, 2.35, F, op(3));
  caja(4.8, 5.8, 0, 2.25, F - 0.06, F, 'liso', MADERA);
  ventana('frente', 5.0, 5.6, 1.4, 2.05, F - 0.06, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.3, 8.1, 0.95, 2.35, F, op(2));
  caja(9.1, 11.6, 0, 2.35, F - 0.06, F, 'metal', MADERA);
  for (let i = 1; i < 6; i++) {
    const x = 9.1 + i * 2.5 / 6;
    caja(x - 0.02, x + 0.02, 0.05, 2.3, F - 0.09, F - 0.06, 'metal', REJA);
  }
  caja(12.0, 12.9, 0, 2.25, F - 0.06, F, 'liso', MADERA);
  ventana('frente', 14.0, 16.2, 0.95, 2.3, 3.85, op(2));
  // Window bars
  for (const r of [[1.8, 4.2], [6.3, 8.1]]) {
    const n = Math.round((r[1] - r[0]) / 0.3);
    for (let i = 0; i <= n; i++) {
      const x = r[0] + (r[1] - r[0]) * i / n;
      caja(x - 0.012, x + 0.012, 0.9, 2.4, F - 0.11, F, 'metal', REJA);
    }
  }

  // ---- Right side ----
  for (const y of [0.95, 3.75, 6.4]) {
    ventana('der', 1.1, 3.0, y, y + 1.35, 13.4, op(2));
    if (y < 6) ventana('der', 5.3, 7.4, y, y + 1.35, 16.8, op(2));
  }

  // ---- Left side: blank weathered party wall ----
  for (const y of [2.85, 5.7]) {
    pano('izq', F, 6.1, y, y + 0.08, 1.138, 'concreto', GRIS);
  }
  const caidas = [0.7, 1.1, 0.5, 1.4, 0.8, 1.7, 0.6, 1.2, 0.9, 1.5, 0.55, 1.0];
  const paso = (B - F) / caidas.length;
  for (let i = 0; i < caidas.length; i++) {
    const a = F + i * paso;
    pano('izq', a, a + paso, H1 + 0.3 - caidas[i] * 0.6, H1 + 0.3, 1.135, 'concreto', MANCHA);
    pano('izq', a + paso * 0.25, a + paso * 0.6, H1 + 0.3 - caidas[i] * 1.3,
      H1 + 0.3 - caidas[i] * 0.6, 1.135, 'concreto', 0x98958b);
  }
  // Light staining on the front parapet
  for (let i = 0; i < 9; i++) {
    const a = 1.3 + i * 0.8;
    pano('frente', a, a + 0.5, H1 + 0.3 - 0.1 - (i * 7 % 4) * 0.05, H1 + 0.3,
      F - 0.012, 'concreto', MANCHA);
  }

  // ---- Back ----
  for (const y of [0.95, 3.75, 6.55]) {
    ventana('fondo', 2.2, 4.0, y, y + 1.25, B, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
    ventana('fondo', 5.7, 7.5, y, y + 1.25, B, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
    ventana('fondo', 9.8, 12.2, y, y + 1.25, B, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
    if (y < 6) ventana('fondo', 14.3, 15.9, y, y + 1.25, B, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }
}
