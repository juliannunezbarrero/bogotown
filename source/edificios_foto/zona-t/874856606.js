export const medidas = { ancho: 10.1, fondo: 13.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f48, LAD2 = 0x874f3c, CREMA = 0xc9b996, CONC = 0xb5ab9b;
  const MARCO = 0x4c382b, VID = 0x35404a, REJA = 0x94835f, TERR = 0xa9604e, BLANCO = 0xd8d3c8;
  const F = 0.6; // recessed main wall plane

  // ---- main massing ----
  caja(0.1, 10.1, 0, 3.15, F, 13.1, 'ladrillo', LAD);
  caja(0.1, 10.1, 3.15, 6.5, F, 13.1, 'ladrillo', LAD);

  // projecting upper brick volume (right) and side pier (left)
  caja(6.5, 10.1, 3.1, 6.9, 0.32, F, 'ladrillo', LAD);
  caja(0.12, 1.4, 0, 6.9, 0.32, F, 'ladrillo', LAD2);
  caja(9.75, 10.1, 0, 3.1, 0.32, F, 'ladrillo', LAD2);

  // ground floor cream render between the brick piers
  caja(1.4, 9.75, 0.45, 3.0, 0.54, F, 'liso', CREMA);

  // slab bands
  caja(1.4, 6.5, 3.0, 3.3, 0.42, F, 'concreto', CONC);
  caja(6.5, 10.1, 3.0, 3.2, 0.26, F, 'concreto', CONC);
  caja(1.4, 6.5, 6.2, 6.4, 0.46, F, 'concreto', CONC);

  // ---- parapets and copings ----
  caja(0.1, 10.1, 6.5, 6.9, F, 0.8, 'ladrillo', LAD);
  caja(0.1, 10.1, 6.5, 6.9, 12.9, 13.1, 'ladrillo', LAD);
  caja(0.1, 0.3, 6.5, 6.9, 0.8, 12.9, 'ladrillo', LAD);
  caja(9.9, 10.1, 6.5, 6.9, 0.8, 12.9, 'ladrillo', LAD);
  caja(1.4, 6.5, 6.9, 7.0, 0.52, 0.84, 'concreto', CONC);
  caja(6.5, 10.1, 6.9, 7.0, 0.28, 0.84, 'concreto', CONC);
  caja(0.1, 1.4, 6.9, 7.0, 0.3, 0.84, 'concreto', CONC);
  caja(0.1, 10.1, 6.9, 7.0, 12.88, 13.1, 'concreto', CONC);
  caja(0.1, 0.34, 6.9, 7.0, 0.84, 12.88, 'concreto', CONC);
  caja(9.86, 10.1, 6.9, 7.0, 0.84, 12.88, 'concreto', CONC);

  // ---- roof ----
  techo(0.3, 9.9, 0.8, 12.9, 6.53, 'concreto', 0x8b8780);
  caja(1.0, 3.6, 6.5, 7.8, 8.6, 11.6, 'ladrillo', LAD2);
  caja(0.9, 3.7, 7.8, 7.9, 8.5, 11.7, 'concreto', CONC);
  pano('frente', 1.6, 2.45, 6.55, 7.7, 8.58, 'metal', 0x6b6a66);
  caja(5.4, 7.4, 6.5, 6.75, 6.2, 8.2, 'concreto', CONC);
  techo(5.5, 7.3, 6.3, 8.1, 6.77, 'vidrio', 0x7d8e96);

  // ---- upper floor windows ----
  ventana('frente', 7.0, 9.6, 3.95, 6.1, 0.32, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 4, ny: 2});
  caja(6.9, 9.7, 3.82, 3.95, 0.22, 0.32, 'concreto', CONC);
  caja(6.9, 9.7, 6.1, 6.24, 0.24, 0.32, 'concreto', CONC);

  rejilla(1.6, 6.3, 4.1, 6.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, 0.5, F, 'concreto', CONC);
  }, {margenX: 0.2, margenY: 0});

  // ---- ground floor ----
  ventana('frente', 1.75, 4.0, 1.2, 2.75, 0.54, {vidrio: 0x2b3238, marco: MARCO, nx: 4, ny: 2});
  caja(1.65, 4.1, 1.08, 1.2, 0.45, 0.54, 'concreto', CONC);
  // entrance
  caja(4.55, 5.95, 0.45, 2.8, 0.48, 0.54, 'liso', MARCO);
  pano('frente', 4.65, 5.45, 0.5, 2.7, 0.465, 'liso', 0x70472f);
  pano('frente', 5.52, 5.87, 0.55, 2.7, 0.465, 'vidrio', VID);
  caja(5.32, 5.37, 1.3, 1.65, 0.42, 0.48, 'metal', 0xb8a878);
  // large right window
  ventana('frente', 6.75, 9.4, 1.0, 2.75, 0.54, {vidrio: 0x2b3238, marco: MARCO, nx: 4, ny: 2});
  caja(6.65, 9.5, 0.88, 1.0, 0.45, 0.54, 'concreto', CONC);
  // round yellow plaque beside the door
  {
    const cx = 6.33, cy = 2.15, r = 0.17, z = 0.52, n = 8;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * Math.PI / 4), cy + r * Math.sin(k * Math.PI / 4), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', 0xd9a932);
    }
  }

  // ---- raised red-tile terrace and steps ----
  caja(0.1, 10.1, 0, 0.12, -1.45, F, 'concreto', 0x9b9488);
  caja(0.1, 10.1, 0.12, 0.45, -0.5, F, 'ladrillo', TERR);
  techo(1.4, 9.75, -0.5, 0.54, 0.46, 'liso', TERR);
  caja(4.0, 6.5, 0.12, 0.28, -0.85, -0.5, 'ladrillo', TERR);

  // ---- street fence with gate ----
  const zf = -1.38;
  const postes = [0.16, 2.2, 4.35, 6.05, 8.0, 9.94];
  for (const x of postes) {
    caja(x - 0.055, x + 0.055, 0.12, 2.35, zf - 0.055, zf + 0.055, 'metal', REJA);
  }
  for (let i = 0; i < postes.length - 1; i++) {
    const a = postes[i] + 0.055, b = postes[i + 1] - 0.055;
    baranda('frente', a, b, 0.12, zf, {alto: 2.0, color: REJA, cada: 0.14});
    caja(a, b, 0.3, 0.35, zf - 0.02, zf + 0.02, 'metal', REJA);
    caja(a, b, 1.75, 1.8, zf - 0.02, zf + 0.02, 'metal', REJA);
  }
  caja(5.9, 5.99, 1.0, 1.25, zf - 0.05, zf + 0.05, 'metal', 0x6d6148);

  // ---- back facade ----
  rejilla(0.5, 9.7, 3.9, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.1, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  }, {margenX: 0.55, margenY: 0.1});
  ventana('fondo', 1.0, 3.0, 1.1, 2.5, 13.1, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  ventana('fondo', 6.8, 9.0, 1.1, 2.5, 13.1, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  pano('fondo', 4.4, 5.4, 0, 2.3, 13.12, 'metal', 0x6b5a48);
  pano('fondo', 0.1, 10.1, 3.05, 3.25, 13.12, 'concreto', CONC);

  // ---- party walls: exposed slab lines ----
  pano('der', 0.6, 13.1, 3.05, 3.25, 10.1, 'concreto', CONC);
  pano('izq', 0.6, 13.1, 3.05, 3.25, 0.09, 'concreto', CONC);
}
