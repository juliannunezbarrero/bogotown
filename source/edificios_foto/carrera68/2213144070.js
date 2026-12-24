export const medidas = { ancho: 30.7, fondo: 19.5, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9653f, LAD2 = 0x935636, GRIS = 0x9b9c98, GRISC = 0xb3b2ab;
  const CLARO = 0xd0ccc0, CUB = 0x77766f, MARCO = 0xd9dad6, VID = 0x46525a, OSC = 0x55504a;
  const H = 7.4;

  // ---- Main volumes ----
  caja(0, 15.2, 0, H, 0, 8, 'ladrillo', LAD);            // large blank brick block
  caja(15.2, 20.9, 0, H - 0.15, 0.4, 8, 'concreto', GRIS); // recessed glazed bay
  caja(20.9, 23, 0, H, 0, 8, 'ladrillo', LAD);           // brick end pier
  caja(8.2, 30.5, 0, H, 8, 19.2, 'ladrillo', LAD);       // rear block
  caja(23, 25, 0, H, 7.1, 8, 'ladrillo', LAD);
  caja(25, 30.5, 0, H, 6, 8, 'ladrillo', LAD);

  // ---- Glazed bay on the main facade ----
  const p = 0.4;
  caja(15.2, 20.9, 6.25, H, 0.05, p, 'concreto', GRISC);  // top fascia
  caja(15.2, 20.9, 3.2, 4.6, 0.12, p, 'concreto', GRIS);  // slab between floors
  caja(15.2, 20.9, 0, 0.95, 0.12, p, 'concreto', GRIS);   // plinth
  caja(17.95, 18.3, 0.95, 3.2, 0.12, p, 'concreto', GRISC);
  caja(17.95, 18.3, 4.6, 6.25, 0.12, p, 'concreto', GRISC);
  caja(15.2, 15.4, 0.95, 6.25, 0.12, p, 'concreto', GRISC);
  caja(20.7, 20.9, 0.95, 6.25, 0.12, p, 'concreto', GRISC);
  const w = {vidrio: VID, marco: MARCO, nx: 3, ny: 1};
  ventana('frente', 15.4, 17.95, 4.6, 6.25, p, w);
  ventana('frente', 18.3, 20.7, 4.6, 6.25, p, w);
  ventana('frente', 15.4, 17.95, 0.95, 3.2, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 18.3, 20.7, 0.95, 3.2, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});

  // ---- Brick details: base course and parapet course ----
  caja(0, 15.2, 0, 0.3, -0.04, 0, 'ladrillo', LAD2);
  caja(20.9, 23, 0, 0.3, -0.04, 0, 'ladrillo', LAD2);
  caja(0, 15.2, H - 0.14, H, -0.04, 0, 'ladrillo', LAD2);
  caja(20.9, 23, H - 0.14, H, -0.04, 0, 'ladrillo', LAD2);
  pano('izq', 0, 8, H - 0.14, H, -0.005, 'ladrillo', LAD2);
  pano('izq', 0, 8, 0, 0.3, -0.005, 'ladrillo', LAD2);

  // ---- Set-back right wing ----
  ventana('frente', 25.6, 29.9, 4.6, 6.25, 6, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 25.6, 29.9, 0.95, 3.2, 6, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  pano('frente', 25.6, 29.9, 3.2, 4.6, 5.98, 'concreto', GRIS);
  // side entrance in the inner corner
  ventana('frente', 23.3, 24.7, 0, 2.5, 7.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  caja(23, 25, 2.65, 2.85, 6.2, 7.1, 'concreto', GRISC);
  ventana('frente', 23.4, 24.6, 4.6, 6.25, 7.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---- Right side ----
  rejilla(8.2, 18.2, 0, 6.6, 3, 2, (a0, a1, y0, y1, i, j) => {
    ventana('der', a0, a1, y0 + 1.2, y0 + 2.8, 30.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});

  // ---- Back ----
  rejilla(9.2, 29.8, 0, 6.6, 6, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 2) {
      ventana('fondo', a0 + 0.3, a1 - 0.3, 0, 2.4, 19.2, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    } else {
      ventana('fondo', a0, a1, y0 + 1.2, y0 + 2.8, 19.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }, {margenX: 0.6, margenY: 0});

  // ---- Roof: flat decks and the pale set-back upper band ----
  techo(0.25, 15.2, 0.25, 8, H + 0.02, 'concreto', CUB);
  techo(15.2, 22.75, 0.6, 8, H + 0.02, 'concreto', CUB);
  techo(8.45, 30.25, 8, 18.95, H + 0.02, 'concreto', CUB);
  techo(25.2, 30.25, 6.25, 8, H + 0.02, 'concreto', CUB);
  caja(1.8, 19.2, H, 8.2, 1.6, 7.4, 'liso', CLARO);
  caja(1.65, 19.35, 8.2, 8.36, 1.45, 7.5, 'liso', 0xdedacf);
  caja(10, 28.5, H, 8.2, 7.4, 17.2, 'liso', CLARO);
  caja(9.85, 28.65, 8.2, 8.36, 7.5, 17.35, 'liso', 0xdedacf);
  techo(1.9, 19.1, 1.7, 7.4, 8.38, 'concreto', 0x9a978e);
  techo(10.1, 28.4, 7.6, 17.1, 8.38, 'concreto', 0x9a978e);
  // small rooftop vents
  caja(8.2, 8.55, 8.36, 8.75, 2.4, 2.75, 'liso', 0xb5583a);
  caja(14, 14.8, 8.36, 8.8, 11, 11.8, 'metal', 0xa8aaa8);

  // ---- Satellite dish above the right pier ----
  const cx = 21.7, cy = 8.15, cz = 1.5, r = 0.68;
  caja(cx - 0.05, cx + 0.05, H, cy, cz - 0.02, cz + 0.08, 'metal', 0x8c8f90);
  const pt = (k) => {
    const t = k * Math.PI / 6;
    const u = Math.cos(t) * r, v = Math.sin(t) * r;
    return [cx + u, cy + v * 0.93, cz - 0.22 + v * 0.36];
  };
  for (let k = 0; k < 12; k += 2) {
    cuad([cx, cy, cz], pt(k), pt(k + 1), pt(k + 2), 'liso', 0xd4d6d5);
  }
  caja(cx - 0.02, cx + 0.02, cy - 0.02, cy + 0.02, cz - 0.6, cz + 0.02, 'metal', 0x8c8f90);
}
