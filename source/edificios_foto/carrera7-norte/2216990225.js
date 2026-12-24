export const medidas = { ancho: 20.1, fondo: 53.0, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6e7168, BASE = 0x7e8279, CREMA = 0xb6ab88, LAD = 0xa9654e;
  const LOSA = 0x797c72, MARCO = 0xc6cac8, VID = 0x8b9dab, VID2 = 0xa9b4b8;
  const RIEL = 0xb4babd, ROOF = 0x66665f, JUNTA = 0x5b5e56;
  const XI = 0.6, XD = 19.5, YB = 3.95, YR = 18.3, YT = 18.9;
  const piso = k => 4.5 + 2.6 * k;

  // s = 0: right half as measured; s = 1: mirrored left half
  const mx = (s, a, b) => s ? [20.1 - b, 20.1 - a] : [a, b];
  const box = (s, a, b, y0, y1, z0, z1, mat, col) => {
    const r = mx(s, a, b);
    caja(r[0], r[1], y0, y1, z0, z1, mat, col);
  };
  const win = (s, cara, a, b, y0, y1, p, o) => {
    const r = mx(s, a, b);
    ventana(cara, r[0], r[1], y0, y1, p, o);
  };

  // ---------- Blank base ----------
  caja(XI, XD, 0, YB, 1.6, 47.4, 'concreto', BASE);
  caja(XI, 7.6, 0, YB, 47.4, 51.7, 'concreto', BASE);
  caja(12.6, XD, 0, YB, 47.4, 51.7, 'concreto', BASE);

  // ---------- Central body ----------
  caja(XI, XD, YB, YR, 7.6, 47.4, 'concreto', GRIS);
  techo(XI + 0.2, XD - 0.2, 7.6, 47.4, YR + 0.02, 'concreto', ROOF);

  // Floor of the recess, behind the street grille
  caja(8.8, 11.3, YB, 4.45, 1.6, 7.6, 'concreto', GRIS);
  baranda('frente', 8.8, 11.3, 4.45, 1.66, { alto: 2.35, color: 0xc3c7c6, cada: 0.16 });
  caja(8.8, 11.3, 6.72, 6.78, 1.63, 1.69, 'metal', 0xc3c7c6);
  caja(8.8, 11.3, 5.55, 5.6, 1.63, 1.69, 'metal', 0xc3c7c6);

  // Back wall of the recess: cream with a wide and a narrow window per storey
  caja(8.8, 11.3, 4.45, 17.25, 7.55, 7.6, 'concreto', CREMA);
  for (let k = 0; k < 5; k++) {
    const y = piso(k);
    ventana('frente', 8.95, 10.2, y + 0.45, y + 2.15, 7.55, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 10.32, 11.15, y + 0.45, y + 2.15, 7.55, { vidrio: VID2, marco: MARCO });
  }
  caja(8.8, 11.3, YR, YT, 7.6, 7.8, 'concreto', GRIS);

  for (let s = 0; s < 2; s++) {
    // ---------- Front wings ----------
    box(s, 11.3, 16.95, YB, YR, 1.6, 7.6, 'concreto', GRIS);
    box(s, 16.95, 19.5, YB, YR, 2.2, 7.6, 'concreto', GRIS);
    const t = mx(s, 11.5, 19.3);
    techo(t[0], t[1], 2.4, 7.6, YR + 0.02, 'concreto', ROOF);

    // Front parapets and recess return
    box(s, 11.3, 16.95, YR, YT, 1.6, 1.8, 'concreto', GRIS);
    box(s, 16.95, 19.5, YR, YT, 2.2, 2.4, 'concreto', GRIS);
    box(s, 11.3, 11.5, YR, YT, 1.8, 7.8, 'concreto', GRIS);
    // Side parapet
    box(s, 19.3, 19.5, YR, YT, 2.4, 51.7, 'concreto', GRIS);

    // Cream field with paired windows
    box(s, 12.75, 16.4, 5.2, 17.1, 1.55, 1.6, 'concreto', CREMA);
    for (let k = 0; k < 5; k++) {
      const y = piso(k);
      const v = (k + s) % 2 ? VID : VID2;
      win(s, 'frente', 12.82, 14.24, y + 0.73, y + 2.12, 1.55, { vidrio: VID, marco: MARCO, nx: 2 });
      win(s, 'frente', 14.38, 15.8, y + 0.73, y + 2.12, 1.55, { vidrio: v, marco: MARCO, nx: 2 });
      // Thin construction joint at each slab
      if (k > 0) {
        const j = mx(s, 12.75, 16.4);
        pano('frente', j[0], j[1], y - 0.02, y + 0.02, 1.54, 'liso', 0x9c9273);
      }
    }
    const jb = mx(s, 11.3, 16.4);
    pano('frente', jb[0], jb[1], YB - 0.03, YB + 0.02, 1.585, 'liso', JUNTA);

    // ---------- Projecting brick balcony frame ----------
    box(s, 16.4, 16.95, YB, YT, 0.75, 1.6, 'ladrillo', LAD);
    box(s, 16.95, 17.0, 4.6, YR, 1.6, 2.2, 'ladrillo', LAD);
    box(s, 16.95, 19.5, YB, 4.6, 0.75, 2.2, 'ladrillo', LAD);
    // Concrete divider shared with the adjoining bay
    box(s, 19.28, 19.5, 4.6, 18.5, 0.85, 2.2, 'concreto', LOSA);
    // Top slab
    box(s, 16.95, 19.5, 18.5, YT, 0.8, 2.2, 'concreto', LOSA);

    for (let k = 0; k < 5; k++) {
      const y = piso(k) + 0.1;
      if (k > 0) box(s, 16.95, 19.28, y - 0.55, y, 0.82, 2.2, 'concreto', LOSA);
      // Sliding glass doors
      win(s, 'frente', 17.05, 19.22, y + 0.02, y + 2.0, 2.2, { vidrio: k % 2 ? VID : VID2, marco: MARCO, nx: 2 });
      // Railing with horizontal bars
      for (let r = 0; r < 4; r++) {
        const h = y + 0.25 + r * 0.24;
        const g = r === 3 ? 0.05 : 0.025;
        box(s, 16.95, 19.28, h, h + g, 0.88, 0.88 + g, 'metal', RIEL);
      }
      for (let q = 0; q < 4; q++) {
        const px = 17.0 + q * 0.74;
        box(s, px, px + 0.04, y, y + 1.0, 0.87, 0.91, 'metal', RIEL);
      }
    }

    // ---------- Rear wings ----------
    box(s, 12.6, 19.5, YB, YR, 47.4, 51.7, 'concreto', GRIS);
    const b = mx(s, 12.8, 19.3);
    techo(b[0], b[1], 47.4, 51.5, YR + 0.02, 'concreto', ROOF);
    box(s, 12.6, 19.3, YR, YT, 51.5, 51.7, 'concreto', GRIS);
    box(s, 12.6, 12.8, YR, YT, 47.4, 51.5, 'concreto', GRIS);
    box(s, 13.2, 18.9, 5.2, 17.1, 51.7, 51.75, 'concreto', CREMA);
    for (let k = 0; k < 5; k++) {
      const y = piso(k);
      win(s, 'fondo', 13.3, 14.72, y + 0.73, y + 2.12, 51.75, { vidrio: VID, marco: MARCO, nx: 2 });
      win(s, 'fondo', 14.86, 16.28, y + 0.73, y + 2.12, 51.75, { vidrio: VID2, marco: MARCO, nx: 2 });
      win(s, 'fondo', 17.2, 18.7, y + 0.73, y + 2.12, 51.75, { vidrio: VID, marco: MARCO, nx: 2 });
    }

    // ---------- Side walls: mostly blank, with cream window strips ----------
    const cara = s ? 'izq' : 'der';
    const p = s ? XI : XD;
    const pc = s ? XI - 0.02 : XD + 0.02;
    const grupos = [17, 25.5, 36, 42];
    for (let g = 0; g < grupos.length; g++) {
      const z = grupos[g];
      pano(cara, z - 0.2, z + 3.2, 5.2, 17.1, pc, 'concreto', CREMA);
      for (let k = 0; k < 5; k++) {
        const y = piso(k);
        ventana(cara, z, z + 1.42, y + 0.73, y + 2.12, pc, { vidrio: VID, marco: MARCO, nx: 2 });
        ventana(cara, z + 1.58, z + 3.0, y + 0.73, y + 2.12, pc, { vidrio: VID2, marco: MARCO, nx: 2 });
      }
    }
    pano(cara, 1.6, 51.7, YB - 0.03, YB + 0.02, s ? p - 0.01 : p + 0.01, 'liso', JUNTA);
  }

  // ---------- Rear recess ----------
  caja(7.4, 12.8, YR, YT, 47.2, 47.4, 'concreto', GRIS);
  caja(8.2, 11.9, 5.2, 17.1, 47.4, 47.45, 'concreto', CREMA);
  for (let k = 0; k < 5; k++) {
    const y = piso(k);
    ventana('fondo', 8.4, 9.9, y + 0.73, y + 2.12, 47.45, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 10.2, 11.7, y + 0.73, y + 2.12, 47.45, { vidrio: VID2, marco: MARCO, nx: 2 });
  }

  // Low roof hatches, hidden behind the parapet
  caja(8.8, 11.3, YR, 18.85, 20, 23, 'concreto', LOSA);
  caja(8.8, 11.3, YR, 18.85, 34, 37, 'concreto', LOSA);
}
