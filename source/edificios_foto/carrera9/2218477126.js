export const medidas = { ancho: 13.2, fondo: 22.4, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb47d66, LAD2 = 0x9c5a44, GRIS = 0x9ba59e, GRIS2 = 0x6f7875;
  const BLANCO = 0xe4e6e6, OSC = 0x33363b, LAMA = 0x4a4e54, VID = 0x5d7480, PERS = 0xcfd5d6;
  const MARCO = 0xd9dcda, LOSA = 0x8b8984;
  const X0 = 0.12, X1 = 13.0, ZB = 22.2;
  const YR = 15.1, YP = 15.8, YB = 3.55;

  // ---------- main volumes (H-shaped plan with two light wells) ----------
  caja(X0, X1, 0, YB, 0.7, 7.95, 'ladrillo', LAD);
  caja(X0, X1, YB, YR, 0, 7.95, 'ladrillo', LAD);
  caja(3.85, 9.25, 0, YR, 7.95, 12.0, 'ladrillo', LAD);
  caja(X0, X1, 0, YR, 12.0, ZB, 'ladrillo', LAD);

  // roof surfaces
  techo(X0, X1, 0, 7.95, YR + 0.02, 'concreto', LOSA);
  techo(3.85, 9.25, 7.95, 12.0, YR + 0.02, 'concreto', LOSA);
  techo(X0, X1, 12.0, ZB, YR + 0.02, 'concreto', LOSA);

  // parapets with darker brick coping
  const g = 0.2;
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, YR, YP - 0.12, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, YP - 0.12, YP, z0, z1, 'ladrillo', LAD2);
  };
  pretil(X0, X1, 0, g);
  pretil(X0, X0 + g, g, 7.95);
  pretil(X1 - g, X1, g, 7.95);
  pretil(X0 + g, 3.85, 7.95 - g, 7.95);
  pretil(9.25, X1 - g, 7.95 - g, 7.95);
  pretil(3.85, 3.85 + g, 7.95, 12.0);
  pretil(9.25 - g, 9.25, 7.95, 12.0);
  pretil(X0 + g, 3.85, 12.0, 12.0 + g);
  pretil(9.25, X1 - g, 12.0, 12.0 + g);
  pretil(X0, X0 + g, 12.0 + g, ZB);
  pretil(X1 - g, X1, 12.0 + g, ZB);
  pretil(X0 + g, X1 - g, ZB - g, ZB);
  caja(X0, X1, YP - 0.14, YP + 0.02, -0.1, 0, 'ladrillo', LAD2);

  // white rooftop volume (stair / lift / tank)
  caja(4.2, 8.5, YR, 18.2, 2.4, 8.6, 'liso', BLANCO);
  caja(4.12, 8.58, 18.2, 18.35, 2.32, 8.68, 'ladrillo', LAD2);
  caja(6.02, 6.08, YP, 18.2, 2.36, 2.4, 'liso', 0xb9bdbd);
  pano('fondo', 5.8, 6.7, YR + 0.05, 17.2, 8.62, 'metal', GRIS2);
  ventana('der', 4.6, 5.8, 16.4, 17.3, 8.5, {vidrio: VID, marco: MARCO});
  // vent pipes
  caja(0.75, 0.87, YR, 16.5, 1.2, 1.32, 'metal', 0x777777);
  caja(10.8, 10.92, YR, 16.4, 3.2, 3.32, 'metal', 0x777777);

  // ---------- main facade, storeys 2 to 5 ----------
  const W = (a, b, y0, y1, nx, col) =>
    ventana('frente', a, b, y0, y1, 0, {vidrio: col || VID, marco: MARCO, nx: nx || 1});
  const sills = [5.1, 7.95, 10.6, 13.15];

  // central grey-green concrete frame: bands, column and tall glazing
  for (const y of [6.95, 9.6, 12.2]) {
    caja(5.75, 8.95, y, y + 0.38, -0.16, 0, 'concreto', GRIS);
  }
  caja(7.12, 7.36, 4.4, 12.2, -0.12, 0, 'concreto', GRIS2);

  // storey 5
  W(2.0, 2.75, 13.35, 14.3, 1);
  W(3.7, 5.15, sills[3], 14.35, 3, PERS);
  W(6.15, 6.95, 13.4, 14.3, 2);
  W(7.45, 8.7, 12.75, 14.4, 2);
  W(10.3, 12.2, sills[3], 14.35, 3);
  // storeys 4 and 3
  for (const k of [2, 1]) {
    const y = sills[k];
    W(0.95, 2.75, y, y + 1.3, 2);
    W(3.7, 5.15, y, y + 1.3, 3);
    W(6.15, 7.0, y + 0.15, y + 1.2, 2);
    W(7.45, 8.7, y - 0.5, y + 1.4, 2);
    W(10.3, 12.2, y, y + 1.3, 3);
  }
  // storey 2: wide windows with white blinds
  W(0.7, 2.9, sills[0], 6.45, 3, PERS);
  W(3.6, 5.3, sills[0], 6.45, 2, PERS);
  W(6.05, 6.95, sills[0], 6.4, 2);
  W(7.5, 9.6, sills[0], 6.45, 3, PERS);
  W(10.35, 12.6, sills[0], 6.45, 3, PERS);
  for (const s of [[0.6, 3.0], [3.5, 5.4], [7.42, 9.7], [10.25, 12.7]]) {
    caja(s[0], s[1], 4.93, 5.03, -0.1, 0, 'concreto', 0xc9c8c0);
  }
  // pale strip and projecting ledge above the ground floor
  caja(X0, X1, 3.95, 4.3, -0.08, 0, 'liso', 0xd8d5cd);
  caja(X0, X1, 3.5, 3.72, -0.5, 0, 'concreto', 0xc4b8aa);
  inclinado(X0, X1, 3.72, -0.5, 3.95, 0, 'ladrillo', LAD2);

  // ---------- recessed ground floor ----------
  for (const c of [[X0, 0.42], [3.82, 4.2], [5.65, 6.6], [8.75, 9.2], [12.78, X1]]) {
    caja(c[0], c[1], 0, YB, 0, 0.7, 'ladrillo', LAD);
  }
  // dark slatted garage doors
  const garaje = (a, b) => {
    caja(a, b, 0, 2.85, 0.55, 0.7, 'metal', OSC);
    for (let i = 0; i < 9; i++) {
      const y = 0.12 + i * 0.3;
      caja(a + 0.04, b - 0.04, y, y + 0.2, 0.5, 0.55, 'metal', LAMA);
    }
    const m = (a + b) / 2;
    caja(m - 0.04, m + 0.04, 0, 2.85, 0.46, 0.55, 'metal', OSC);
    caja(a, b, 2.85, YB, 0.35, 0.7, 'liso', 0xd6d2ca);
    pano('frente', m + 0.35, m + 0.75, 1.85, 2.1, 0.48, 'liso', 0xe8e6d8);
  };
  garaje(0.42, 3.82);
  garaje(9.2, 12.78);

  // pedestrian entrance: glass door behind a barred gate
  ventana('frente', 4.3, 5.55, 0.12, 2.6, 0.7, {vidrio: 0x3c474c, marco: 0x5a4a40, nx: 2});
  caja(4.2, 5.65, 0, 0.12, 0.1, 0.7, 'concreto', 0xa9a49a);
  caja(4.2, 5.65, 2.75, YB, 0.2, 0.7, 'ladrillo', LAD);
  for (let i = 0; i <= 9; i++) {
    const x = 4.24 + i * 0.148;
    caja(x, x + 0.035, 0.12, 2.75, 0.24, 0.28, 'metal', 0x54453d);
  }
  caja(4.2, 5.65, 1.25, 1.33, 0.22, 0.3, 'metal', 0x54453d);
  caja(4.2, 5.65, 2.3, 2.38, 0.22, 0.3, 'metal', 0x54453d);

  // lobby window and brick planter
  ventana('frente', 6.75, 8.6, 1.0, 2.75, 0.7, {vidrio: 0x42525a, marco: 0x4b4f52, nx: 3});
  caja(6.6, 8.75, 0, 0.7, 0, 0.7, 'ladrillo', LAD2);
  techo(6.7, 8.65, 0.08, 0.6, 0.72, 'liso', 0x4c5a35);

  // ---------- light wells ----------
  for (let k = 0; k < 4; k++) {
    const y = sills[k];
    const o = {vidrio: VID, marco: MARCO, nx: 2};
    ventana('fondo', 1.1, 2.7, y, y + 1.2, 7.95, o);
    ventana('fondo', 10.4, 12.0, y, y + 1.2, 7.95, o);
    ventana('frente', 1.1, 2.7, y, y + 1.2, 12.0, o);
    ventana('frente', 10.4, 12.0, y, y + 1.2, 12.0, o);
    ventana('izq', 9.3, 10.6, y, y + 1.1, 3.85, o);
    ventana('der', 9.3, 10.6, y, y + 1.1, 9.25, o);
  }

  // ---------- party walls: exposed slab edges, otherwise blank ----------
  for (const y of [4.0, 6.95, 9.6, 12.2]) {
    for (const z of [[0.05, 7.9], [12.05, ZB - 0.05]]) {
      pano('izq', z[0], z[1], y, y + 0.28, X0 - 0.015, 'concreto', GRIS);
      pano('der', z[0], z[1], y, y + 0.28, X1 + 0.015, 'concreto', GRIS);
    }
    pano('fondo', X0, X1, y, y + 0.28, ZB + 0.02, 'concreto', GRIS);
  }

  // ---------- back facade ----------
  for (let k = 0; k < 4; k++) {
    const y = sills[k];
    rejilla(0.6, 12.5, y, y + 1.35, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 1.2, 4.2, 0.9, 2.6, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 8.9, 11.9, 0.9, 2.6, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 5.7, 7.4, 0.05, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 2});
}
