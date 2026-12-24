export const medidas = { ancho: 22.6, fondo: 19.8, alto: 58.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 2.5, NL = 21, NR = 22;
  const HL = NL * F + 1, HR = NR * F + 1;
  const GRIS = 0x8b8f96, GRIS2 = 0x74787f, JUNTA = 0xa3a7ac, LAD = 0xb5643f;
  const NEGRO = 0x2a2c31, LOSA = 0x5b5e63, REJA = 0x1d1f22, MARCO = 0xc9ccd0, ROOF = 0x77766f;
  const VID = [0x9aa5ab, 0x7f8c94, 0xb4bbbd, 0x5f6b73, 0xa9b0b2, 0x8b989f, 0x46525a];
  const vid = (i, j) => VID[(i * 5 + j * 3 + ((i * i) % 4)) % VID.length];

  // ---------- side wings (stepped grey fronts, brick side facades) ----------
  function ala(der){
    const H = der ? HR : HL, n = der ? NR : NL;
    const m = x => der ? 22.3 - x : x;
    const out = der ? 'der' : 'izq', inn = der ? 'izq' : 'der';
    const box = (a, b, y0, y1, z0, z1, mat, c) =>
      caja(Math.min(m(a), m(b)), Math.max(m(a), m(b)), y0, y1, z0, z1, mat, c);
    const pan = (cara, a, b, y0, y1, p, mat, c) =>
      pano(cara, Math.min(m(a), m(b)), Math.max(m(a), m(b)), y0, y1, p, mat, c);

    box(2.8, 6.2, 0, H, 0, 19.8, 'concreto', GRIS);
    box(1.32, 2.8, 0, H, 1.4, 18.4, 'ladrillo', LAD);
    box(0.12, 1.32, 0, H, 1.4, 5.2, 'ladrillo', LAD);
    box(0.12, 1.32, 0, H, 7.6, 9.2, 'ladrillo', LAD);
    box(0.12, 1.32, 0, H, 9.2, 10.6, 'concreto', GRIS);
    box(0.12, 1.32, 0, H, 10.6, 12.2, 'ladrillo', LAD);
    box(0.12, 1.32, 0, H, 14.6, 18.4, 'ladrillo', LAD);
    box(0.12, 1.32, H - 1, H, 5.2, 7.6, 'ladrillo', LAD);
    box(0.12, 1.32, H - 1, H, 12.2, 14.6, 'ladrillo', LAD);

    // outer grey panels, leaving a brick edge at the corner
    pan('frente', 0.3, 2.8, 0, H - 0.8, 1.36, 'concreto', GRIS);
    pan('fondo', 0.3, 2.8, 0, H - 0.8, 18.44, 'concreto', GRIS);
    // brick returns of the step, corner lines and top bands
    pano(out, 0, 1.4, 0, H, m(2.76), 'ladrillo', LAD);
    pano(out, 18.4, 19.8, 0, H, m(2.76), 'ladrillo', LAD);
    pan('frente', 2.8, 2.93, 0, H, -0.04, 'ladrillo', LAD);
    pan('fondo', 2.8, 2.93, 0, H, 19.8, 'ladrillo', LAD);
    pan('frente', 2.93, 6.2, H - 0.8, H, -0.04, 'ladrillo', LAD);
    pano(inn, 0, 2.5, H - 0.8, H, m(6.24), 'ladrillo', LAD);
    pano(inn, 17.4, 19.8, H - 0.8, H, m(6.24), 'ladrillo', LAD);
    // roof
    techo(Math.min(m(3.05), m(5.95)), Math.max(m(3.05), m(5.95)), 0.25, 19.55, H + 0.04, 'concreto', ROOF);
    techo(Math.min(m(0.37), m(3.05)), Math.max(m(0.37), m(3.05)), 1.65, 18.15, H + 0.04, 'concreto', ROOF);

    const grande = (z0, z1, y0, y1, x, c) => {
      pano(out, z0, z1, y0, y1, m(x - 0.03), 'metal', MARCO);
      pano(out, z0 + 0.06, z1 - 0.06, y0 + 0.06, y1 - 0.06, m(x - 0.06), 'vidrio', c);
      const c0 = (z0 + z1) / 2;
      pano(out, c0 - 0.03, c0 + 0.03, y0 + 0.06, y1 - 0.06, m(x - 0.09), 'metal', MARCO);
    };
    const chica = (z0, z1, y0, y1, x, c) => {
      pano(out, z0, z1, y0, y1, m(x - 0.03), 'metal', MARCO);
      pano(out, z0 + 0.06, z1 - 0.06, y0 + 0.06, y1 - 0.06, m(x - 0.07), 'vidrio', c);
    };

    for (let i = 0; i < n; i++){
      const y = i * F;
      grande(1.9, 3.25, y + 0.9, y + 2.15, 0.12, vid(i, 0));
      grande(3.85, 4.75, y + 0.9, y + 2.15, 0.12, vid(i, 1));
      grande(15.05, 15.95, y + 0.9, y + 2.15, 0.12, vid(i, 2));
      grande(16.55, 17.9, y + 0.9, y + 2.15, 0.12, vid(i, 3));
      chica(8.1, 8.7, y + 1.1, y + 2.1, 0.12, vid(i, 4));
      chica(11.1, 11.7, y + 1.1, y + 2.1, 0.12, vid(i, 5));
      // stepped return windows
      chica(0.35, 1.05, y + 0.95, y + 2.1, 2.76, vid(i, 6));
      chica(18.75, 19.45, y + 0.95, y + 2.1, 2.76, vid(i, 2));
      // recessed balconies
      for (let k = 0; k < 2; k++){
        const z0 = k ? 12.2 : 5.2, z1 = z0 + 2.4;
        grande(z0 + 0.15, z1 - 0.15, y + 0.08, y + 2.2, 1.32, vid(i, k + 3));
        if (i > 0){
          box(0.04, 1.32, y - 0.16, y + 0.04, z0, z1, 'concreto', LOSA);
          pano(out, z0, z1, y + 0.94, y + 1.0, m(0.04), 'metal', REJA);
          for (let b = 0; b < 5; b++){
            const zz = z0 + 0.03 + b * (2.3 / 4);
            pano(out, zz, zz + 0.04, y + 0.04, y + 0.94, m(0.04), 'metal', REJA);
          }
        }
      }
      // pour joints on the grey walls
      if (i > 0){
        pan('frente', 2.93, 6.2, y - 0.025, y + 0.025, -0.03, 'liso', JUNTA);
        pan('frente', 0.3, 2.8, y - 0.025, y + 0.025, 1.32, 'liso', JUNTA);
        pan('fondo', 2.93, 6.2, y - 0.025, y + 0.025, 19.8, 'liso', JUNTA);
        pan('fondo', 0.3, 2.8, y - 0.025, y + 0.025, 18.48, 'liso', JUNTA);
      }
    }
  }
  ala(false);
  ala(true);

  // ---------- central body ----------
  const ZF = 2.5, ZB = 17.4;
  caja(6.2, 7.4, 0, HL, 5.3, 14.6, 'concreto', GRIS2);
  caja(7.4, 12, 0, HL, ZF, ZB, 'ladrillo', LAD);
  caja(12, 14.4, 0, HR, ZF + 0.6, ZB - 0.6, 'ladrillo', LAD);
  caja(14.4, 16.1, 0, HR, ZF, ZB, 'ladrillo', LAD);
  caja(12, 14.4, HR - 1, HR, ZF, ZF + 0.6, 'ladrillo', LAD);
  caja(12, 14.4, HR - 1, HR, ZB - 0.6, ZB, 'ladrillo', LAD);

  // deep dark notch beside the left wing
  cuad([6.2, 0, 5.3], [7.4, 0, ZF], [7.4, HL, ZF], [6.2, HL, 5.3], 'liso', NEGRO);
  cuad([6.2, 0, 14.6], [7.4, 0, ZB], [7.4, HL, ZB], [6.2, HL, 14.6], 'liso', NEGRO);
  cuad([6.2, HL, 5.3], [6.8, HL, 3.9], [7.4, HL, ZF], [7.4, HL, 5.3], 'concreto', ROOF);
  cuad([6.2, HL, 14.6], [6.8, HL, 16], [7.4, HL, ZB], [7.4, HL, 14.6], 'concreto', ROOF);

  // grey vertical strips
  pano('frente', 7.4, 8.5, 0, HL - 0.8, ZF - 0.04, 'concreto', GRIS);
  pano('fondo', 7.4, 8.5, 0, HL - 0.8, ZB + 0.04, 'concreto', GRIS);
  pano('frente', 14.4, 15, 0, HR - 0.8, ZF - 0.04, 'concreto', GRIS2);
  pano('fondo', 14.4, 15, 0, HR - 0.8, ZB + 0.04, 'concreto', GRIS2);

  // roof and machine room
  techo(6.4, 11.8, 5.4, 14.5, HL + 0.04, 'concreto', ROOF);
  techo(12.25, 15.9, 3.3, 16.6, HR + 0.04, 'concreto', ROOF);
  caja(12.4, 17.2, HR, HR + 2.3, 7.4, 12.4, 'ladrillo', LAD);
  caja(12.3, 17.3, HR + 2.2, HR + 2.4, 7.3, 12.5, 'concreto', ROOF);

  const atras = (a, b, y0, y1, p, c, div) => {
    pano('fondo', a, b, y0, y1, p + 0.03, 'metal', MARCO);
    pano('fondo', a + 0.06, b - 0.06, y0 + 0.06, y1 - 0.06, p + 0.07, 'vidrio', c);
    if (div) pano('fondo', (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, y0 + 0.06, y1 - 0.06, p + 0.1, 'metal', MARCO);
  };

  for (let i = 0; i < NR; i++){
    const y = i * F;
    if (i < NL){
      // coloured curtains seen on the lower floors
      const c1 = i === 2 ? 0xb39a4e : vid(i, 1);
      const c2 = i === 2 ? 0xa8324a : vid(i, 2);
      ventana('frente', 8.85, 10.2, y + 0.9, y + 2.15, ZF, {vidrio: c1, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
      ventana('frente', 10.65, 11.7, y + 0.9, y + 2.15, ZF, {vidrio: c2, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
      atras(8.85, 10.2, y + 0.9, y + 2.15, ZB, vid(i, 3), true);
      atras(10.65, 11.7, y + 0.9, y + 2.15, ZB, vid(i, 4), true);
      // small windows inside the notch
      pano('der', 4.2, 4.8, y + 1.2, y + 2, 6.24, 'vidrio', 0x46525a);
    }
    ventana('frente', 12.12, 14.28, y + 0.06, y + 2.2, ZF + 0.6, {vidrio: vid(i, 5), marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
    ventana('frente', 15.25, 15.85, y + 1.05, y + 2.15, ZF, {vidrio: vid(i, 6), marco: MARCO, grosor: 0.05});
    atras(12.12, 14.28, y + 0.06, y + 2.2, ZB - 0.6, vid(i, 0), true);
    atras(15.25, 15.85, y + 1.05, y + 2.15, ZB, vid(i, 1), false);

    if (i > 0){
      // front balcony: projecting slab and dark bar railing
      const zf = ZF - 0.7;
      caja(12, 14.4, y - 0.18, y + 0.04, zf, ZF + 0.6, 'concreto', LOSA);
      caja(12, 14.4, y + 0.95, y + 1.01, zf, zf + 0.05, 'metal', REJA);
      pano('frente', 12, 14.4, y + 0.12, y + 0.16, zf, 'metal', REJA);
      for (let b = 0; b < 9; b++){
        const xx = 12.01 + b * (2.34 / 8);
        pano('frente', xx, xx + 0.035, y + 0.04, y + 0.95, zf, 'metal', REJA);
      }
      cuad([12.02, y + 0.95, zf], [12.02, y + 0.95, ZF], [12.02, y + 1.01, ZF], [12.02, y + 1.01, zf], 'metal', REJA);
      cuad([14.38, y + 0.95, zf], [14.38, y + 0.95, ZF], [14.38, y + 1.01, ZF], [14.38, y + 1.01, zf], 'metal', REJA);

      // back balcony
      const zb = ZB + 0.6;
      caja(12, 14.4, y - 0.18, y + 0.04, ZB - 0.6, zb, 'concreto', LOSA);
      pano('fondo', 12, 14.4, y + 0.94, y + 1, zb, 'metal', REJA);
      for (let b = 0; b < 5; b++){
        const xx = 12.02 + b * (2.3 / 4);
        pano('fondo', xx, xx + 0.04, y + 0.04, y + 0.94, zb, 'metal', REJA);
      }
    }
  }
}
