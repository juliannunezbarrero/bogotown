export const medidas = { ancho: 20.1, fondo: 35.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1;
  const BLANCO = 0xd9dbdc, PANEL = 0xcfd2d4, JUNTA = 0x9da1a4, MURO = 0xd6d6d2;
  const GRIS = 0x8b9093, OSCURO = 0x1c1f21, VID = 0x4f6664, REJ = 0x8f9497, NEGRO = 0x26272a;
  const ZB = 28;

  // ---------- main volumes ----------
  caja(0.05, 20.05, 3.75, 7.3, 0.9, ZB, 'liso', MURO);
  caja(0.05, 9.5, 0, 3.75, 0.9, ZB, 'liso', MURO);
  caja(13.1, 20.05, 0, 3.75, 0.9, ZB, 'liso', MURO);
  caja(9.5, 13.1, 0, 3.75, 3.6, ZB, 'liso', OSCURO);
  // low rear volume
  caja(0.05, 20.05, 0, 3.5, ZB, 35.5, 'concreto', 0xc4c3bd);
  techo(0.25, 19.85, ZB, 35.3, 3.52, 'concreto', 0x8f8f8b);
  caja(0.05, 0.25, 3.5, 3.8, ZB, 35.5, 'liso', MURO);
  caja(19.85, 20.05, 3.5, 3.8, ZB, 35.5, 'liso', MURO);
  caja(0.25, 19.85, 3.5, 3.8, 35.3, 35.5, 'liso', MURO);

  // ---------- front cladding frame ----------
  caja(0, W, 7.2, 9.1, 0, 0.9, 'liso', PANEL);
  caja(0, 1.1, 4.85, 7.2, 0, 0.9, 'liso', PANEL);
  caja(19.0, W, 4.85, 7.2, 0, 0.9, 'liso', PANEL);
  caja(0, 19.2, 3.75, 4.85, 0, 0.9, 'liso', BLANCO);
  caja(19.2, W, 0, 4.85, 0, 0.9, 'concreto', 0x85898c);

  // panel joints on the parapet
  const jz = -0.012;
  for (const y of [7.85, 8.5]) pano('frente', 0, W, y - 0.012, y + 0.012, jz, 'liso', JUNTA);
  for (let i = 1; i < 14; i++) {
    const x = i * W / 14;
    pano('frente', x - 0.012, x + 0.012, 7.2, 9.1, jz, 'liso', JUNTA);
  }
  for (const y of [5.6, 6.4, 7.2]) {
    pano('frente', 0, 1.1, y - 0.012, y + 0.012, jz, 'liso', JUNTA);
    pano('frente', 19.0, W, y - 0.012, y + 0.012, jz, 'liso', JUNTA);
  }
  pano('frente', 0, 19.2, 4.8, 4.83, jz, 'liso', JUNTA);
  for (const y of [1.2, 2.4, 3.6]) pano('frente', 19.2, W, y - 0.012, y + 0.012, jz, 'liso', 0x6c7073);

  // ---------- upper ribbon window ----------
  caja(1.1, 19.0, 4.85, 7.2, 0.18, 0.9, 'liso', 0x2c3837);
  const tonos = [0x4f6664, 0x566e6b, 0x4a605f];
  const nP = 14, paso = 17.9 / nP;
  for (let i = 0; i < nP; i++) {
    const a = 1.1 + i * paso;
    pano('frente', a, a + paso, 4.85, 7.2, 0.16, 'vidrio', tonos[(i * 2 + (i % 4)) % 3]);
    if (i > 0) caja(a - 0.015, a + 0.015, 4.85, 7.2, 0.13, 0.18, 'metal', 0x31403f);
  }
  caja(1.1, 19.0, 4.85, 4.91, 0.08, 0.18, 'metal', 0x6f7778);
  caja(1.1, 19.0, 7.14, 7.2, 0.08, 0.18, 'metal', 0x3b4646);
  // white-framed opening sash on the left
  caja(3.7, 3.78, 4.85, 7.2, 0.07, 0.18, 'metal', 0xd4d7d8);
  caja(4.24, 4.32, 4.85, 7.2, 0.07, 0.18, 'metal', 0xd4d7d8);

  // ---------- ventilation louvres ----------
  const louvre = (x0, x1, y0, y1, n, filas) => {
    pano('frente', x0, x1, y0, y1, -0.02, 'metal', 0x565b5e);
    const h = (y1 - y0) / filas;
    for (let k = 0; k < filas; k++)
      caja(x0, x1, y0 + k * h + h * 0.35, y0 + (k + 1) * h, -0.05, 0, 'metal', 0xb4b8ba);
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n;
      caja(x - 0.03, x + 0.03, y0 - 0.02, y1 + 0.02, -0.06, 0, 'metal', PANEL);
    }
  };
  louvre(6.8, 13.4, 8.02, 8.42, 6, 5);
  louvre(1.6, 9.1, 3.86, 4.2, 5, 4);

  // ---------- ground floor, left part ----------
  caja(0, 1.2, 0, 3.75, 0, 0.9, 'liso', BLANCO);
  caja(1.2, 3.9, 0, 3.75, 0.32, 0.9, 'liso', 0x33393a);
  caja(1.2, 3.9, 0, 0.35, 0.15, 0.32, 'liso', GRIS);
  ventana('frente', 1.2, 3.9, 0.35, 3.7, 0.32, {vidrio: VID, marco: 0x4a4f51, nx: 2, ny: 1});
  // recessed dark glazed entrance
  ventana('frente', 3.95, 5.85, 0, 3.0, 0.9, {vidrio: 0x2a3535, marco: NEGRO, nx: 2, ny: 1});
  pano('frente', 3.9, 5.9, 3.0, 3.75, 0.88, 'liso', NEGRO);
  caja(5.9, 6.4, 0, 3.75, 0.15, 0.9, 'liso', 0x3a3d3f);
  caja(6.4, 7.1, 0, 3.75, 0.08, 0.9, 'liso', 0x8f9b9a);
  caja(7.1, 9.1, 0, 3.75, 0.02, 0.9, 'liso', 0xe0e2e2);
  pano('frente', 8.08, 8.1, 2.4, 3.75, 0.008, 'liso', JUNTA);
  // notice cabinet and small plates
  caja(7.9, 8.8, 1.4, 2.35, -0.04, 0.02, 'metal', 0x9a9fa1);
  pano('frente', 7.96, 8.74, 1.46, 2.29, -0.05, 'liso', 0xdfe3e2);
  pano('frente', 7.4, 7.65, 1.9, 2.15, 0.005, 'liso', 0x86a98a);
  pano('frente', 7.4, 7.65, 1.5, 1.75, 0.005, 'liso', 0xb9c4b4);

  // ---------- garage entrance ----------
  caja(9.1, 9.5, 0, 3.75, 0, 0.9, 'liso', 0x7f8a8b);
  pano('frente', 9.2, 9.42, 1.9, 2.5, -0.012, 'liso', 0xe4e6e4);
  caja(9.5, 13.1, 3.3, 3.75, 0.3, 0.9, 'metal', 0x3a3d40);
  pano('der', 0.9, 3.6, 0, 3.75, 9.515, 'liso', 0x3a3c3d);
  pano('izq', 0.9, 3.6, 0, 3.75, 13.085, 'liso', 0x3a3c3d);
  caja(9.5, 13.1, 0, 0.03, 0, 3.6, 'concreto', 0x55565a);
  caja(13.1, 13.4, 0, 3.75, 0, 0.9, 'liso', BLANCO);
  // gathered white folding gate
  for (let k = 0; k < 4; k++)
    caja(12.72 + k * 0.1, 12.76 + k * 0.1, 0, 3.3, 0.4, 0.46, 'metal', 0xd8dadb);

  // black awning
  const ax0 = 9.35, ax1 = 13.35;
  inclinado(ax0, ax1, 3.02, -1.3, 3.98, 0, 'liso', 0x292a2e);
  cuad([ax0, 3.0, -1.29], [ax1, 3.0, -1.29], [ax1, 3.95, 0], [ax0, 3.95, 0], 'liso', 0x1d1e21);
  caja(ax0, ax1, 2.75, 3.02, -1.32, -1.29, 'liso', 0x232428);
  caja(ax0, ax1, 3.0, 3.04, -1.34, -1.28, 'metal', 0x8d9193);
  for (const x of [ax0, ax1])
    cuad([x, 3.98, 0], [x, 3.02, -1.3], [x, 2.75, -1.3], [x, 3.6, 0], 'liso', 0x232428);
  caja(ax0, ax1, 3.95, 4.06, -0.1, 0, 'metal', 0x303236);

  // ---------- ground floor, right shopfront ----------
  caja(13.4, 17.3, 0, 3.75, 0.32, 0.9, 'liso', 0x33393a);
  caja(18.0, 19.2, 0, 3.75, 0.32, 0.9, 'liso', 0x33393a);
  ventana('frente', 13.4, 17.3, 0.12, 3.7, 0.32, {vidrio: 0x66797a, marco: 0xb9bdbe, nx: 3, ny: 1});
  ventana('frente', 18.0, 19.2, 0.12, 3.7, 0.32, {vidrio: 0x66797a, marco: 0xb9bdbe, nx: 1, ny: 1});
  ventana('frente', 17.32, 17.98, 0, 3.7, 0.9, {vidrio: 0x20292a, marco: NEGRO});

  // letting banner
  caja(14.1, 17.45, 1.85, 3.4, 0.06, 0.32, 'liso', 0xf0efea);
  aviso('frente', 15.05, 17.4, 2.98, 3.36, 0.045, 'ARRIENDA', {fondo: 0xc65f2a, tinta: 0xffffff});
  aviso('frente', 14.15, 15.0, 2.2, 2.95, 0.045, 'H&M', {fondo: 0xe39a3c, tinta: 0xffffff});
  aviso('frente', 15.05, 17.4, 2.62, 2.96, 0.045, '601 677 7730', {fondo: 0xf0efea, tinta: 0x222222});
  aviso('frente', 15.05, 17.4, 2.26, 2.6, 0.045, '321 497 3870', {fondo: 0xf0efea, tinta: 0x222222});
  aviso('frente', 15.05, 17.4, 1.9, 2.24, 0.045, '312 595 0126', {fondo: 0xf0efea, tinta: 0x222222});

  // ---------- floodlights and camera ----------
  for (const x of [3.3, 11.1]) {
    caja(x - 0.04, x + 0.04, 4.42, 4.5, -0.22, 0, 'metal', 0x4a4d50);
    caja(x - 0.19, x + 0.19, 4.38, 4.6, -0.32, -0.2, 'metal', 0x3b3e41);
  }
  caja(9.2, 9.28, 4.15, 4.65, -0.06, 0, 'metal', NEGRO);
  caja(9.16, 9.32, 4.05, 4.18, -0.3, 0, 'metal', 0xe2e4e5);

  // ---------- white front railings ----------
  const REJA = 0xe6e8e9, zf = -1.4;
  const cerca = (x0, x1, postes) => {
    baranda('frente', x0, x1, 0, zf, {alto: 1.9, color: REJA, cada: 0.17});
    baranda('izq', zf, 0, 0, x0, {alto: 1.9, color: REJA, cada: 0.17});
    baranda('der', zf, 0, 0, x1, {alto: 1.9, color: REJA, cada: 0.17});
    for (const y of [0.2, 1.65]) {
      caja(x0, x1, y, y + 0.05, zf - 0.03, zf + 0.03, 'metal', REJA);
      caja(x0 - 0.03, x0 + 0.03, y, y + 0.05, zf, 0.02, 'metal', REJA);
      caja(x1 - 0.03, x1 + 0.03, y, y + 0.05, zf, 0.02, 'metal', REJA);
    }
    for (let k = 0; k <= postes; k++) {
      const x = x0 + (x1 - x0) * k / postes;
      caja(x - 0.05, x + 0.05, 0, 2.0, zf - 0.05, zf + 0.05, 'metal', REJA);
    }
  };
  cerca(1.0, 9.0, 3);
  cerca(13.6, 20.0, 2);

  // ---------- left party wall: old plaster traces and flashing ----------
  pano('izq', 0.9, 11, 0, 3.3, 0.03, 'concreto', 0xb9ad97);
  pano('izq', 11, 19, 0, 2.7, 0.03, 'concreto', 0xb3a48b);
  pano('izq', 19, ZB, 0, 2.2, 0.03, 'concreto', 0xbcb3a2);
  cuad([0.03, 3.3, 0.9], [0.03, 3.3, 11], [0.03, 3.6, 7], [0.03, 4.1, 0.9], 'concreto', 0xc3b9a6);
  for (let z = 5.5; z < ZB; z += 5.5)
    pano('izq', z - 0.015, z + 0.015, 3.8, 7.2, 0.035, 'liso', 0xb9bab7);
  caja(0, 0.3, 7.2, 7.42, 0.9, ZB, 'metal', 0x8b979f);
  caja(19.8, W, 7.2, 7.42, 0.9, ZB, 'metal', 0x8b979f);

  // ---------- low-pitched metal roof behind the parapet ----------
  const c = W / 2, ye = 7.38, yr = 8.45, TEJA = 0x9aa2a6;
  cuad([0.2, ye, 0.9], [c, yr, 0.9], [c, yr, ZB], [0.2, ye, ZB], 'metal', TEJA);
  cuad([c, yr, 0.9], [19.9, ye, 0.9], [19.9, ye, ZB], [c, yr, ZB], 'metal', TEJA);
  cuad([0.2, 7.28, ZB], [c, 7.28, ZB], [19.9, 7.28, ZB], [c, yr, ZB], 'liso', MURO);
  caja(c - 0.2, c + 0.2, yr - 0.06, yr + 0.06, 0.9, ZB, 'metal', 0x858d91);
  const alt = x => ye + (yr - ye) * (x < c ? (x - 0.2) : (19.9 - x)) / (c - 0.2);
  // roof seams and translucent strips
  for (let z = 3; z < ZB; z += 2.5) {
    cuad([0.2, ye + 0.02, z], [c, yr + 0.02, z], [c, yr + 0.02, z + 0.06], [0.2, ye + 0.02, z + 0.06], 'metal', 0x7f888c);
    cuad([c, yr + 0.02, z], [19.9, ye + 0.02, z], [19.9, ye + 0.02, z + 0.06], [c, yr + 0.02, z + 0.06], 'metal', 0x7f888c);
  }
  for (const z of [8.7, 16.2, 23.7]) {
    for (const s of [[3, 7.5], [12.6, 17.1]]) {
      cuad([s[0], alt(s[0]) + 0.03, z], [s[1], alt(s[1]) + 0.03, z],
           [s[1], alt(s[1]) + 0.03, z + 1], [s[0], alt(s[0]) + 0.03, z + 1], 'vidrio', 0xa9b8ba);
    }
  }

  // ---------- rear elevation (inferred) ----------
  rejilla(1.2, 18.9, 4.6, 6.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x6f7678, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 2, 5, 1.2, 2.6, 35.5, {vidrio: VID, marco: 0x6f7678, nx: 3, ny: 1});
  ventana('fondo', 14.5, 17.5, 1.2, 2.6, 35.5, {vidrio: VID, marco: 0x6f7678, nx: 3, ny: 1});
  pano('fondo', 9, 11.2, 0, 2.5, 35.5, 'metal', 0x7b8387);
}
