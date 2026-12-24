export const medidas = { ancho: 17.4, fondo: 14.6, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, LADR = 0x5c5350, LADR2 = 0x77706b, NEGRO = 0x24211f;
  const CUB = 0x8d8a84, REMATE = 0xd2d0ca, VID = 0x2f3336, VIDC = 0x6a5238;
  const ZM = 1.2;      // recessed long white wall
  const XR = 16.3;     // right wall of the building
  const ZB = 14.5;     // back wall
  const H = 4.7, HP = 5.0, HT = 5.65;

  // ---------- Long white single-storey body ----------
  caja(6, XR, 0, H, ZM, ZB, 'liso', BLANCO);
  caja(6, XR, H, HP, ZM, ZM + 0.2, 'liso', BLANCO);
  caja(6, XR, H, HP, ZB - 0.2, ZB, 'liso', BLANCO);
  caja(XR - 0.2, XR, H, HP, ZM + 0.2, ZB - 0.2, 'liso', BLANCO);
  techo(6, XR - 0.2, ZM + 0.2, ZB - 0.2, H + 0.02, 'concreto', CUB);
  // thin coping
  caja(6, XR + 0.03, HP, HP + 0.05, ZM - 0.03, ZM + 0.22, 'concreto', REMATE);
  caja(XR - 0.22, XR + 0.03, HP, HP + 0.05, ZM + 0.22, ZB, 'concreto', REMATE);
  // small dark pieces on the parapet near the right corner
  for (let i = 0; i < 4; i++) {
    const x = 12.7 + i * 0.95;
    caja(x, x + 0.4, HP + 0.05, HP + 0.2, ZM + 0.02, ZM + 0.2, 'concreto', 0x5b5650);
  }

  // ---------- Taller projecting left volume ----------
  const ZT = 6.5;
  caja(0, 3.6, 0, HT, 0, ZT, 'ladrillo', LADR);
  caja(3.6, 5.55, 0, HT, 0.05, ZT, 'liso', 0xf0efec);
  caja(5.55, 6, 0, HT, -0.05, ZT, 'ladrillo', LADR);
  techo(0.15, 5.85, 0.2, ZT - 0.15, HT + 0.02, 'concreto', CUB);
  // coping
  caja(0, 3.6, HT, HT + 0.08, 0, 0.18, 'concreto', 0x6b6460);
  caja(3.6, 5.55, HT, HT + 0.08, 0.05, 0.2, 'concreto', REMATE);
  caja(5.55, 6, HT, HT + 0.08, -0.05, 0.18, 'concreto', 0x6b6460);
  caja(0, 0.15, HT, HT + 0.08, 0.18, ZT, 'concreto', 0x6b6460);
  caja(5.85, 6, HT, HT + 0.08, 0.18, ZT, 'concreto', 0x6b6460);
  caja(0.15, 5.85, HT, HT + 0.08, ZT - 0.15, ZT, 'concreto', 0x6b6460);
  // low back part behind the brick volume
  caja(0, 6, 0, H, ZT, ZB, 'liso', 0xdedcd6);
  caja(0, 0.2, H, HP, ZT, ZB, 'liso', 0xdedcd6);
  caja(0.2, 6, H, HP, ZB - 0.2, ZB, 'liso', 0xdedcd6);
  techo(0.2, 6, ZT, ZB - 0.2, H + 0.02, 'concreto', CUB);

  // low opening in the white panel
  ventana('frente', 4.05, 5.0, 0.05, 2.0, 0.05, {vidrio: 0x3a3532, marco: 0x4a4440, grosor: 0.06, saliente: 0.04});

  // ---------- Five tall windows, regular rhythm ----------
  for (let i = 0; i < 5; i++) {
    const c = 6.95 + i * 1.95, a = c - 0.48, b = c + 0.48;
    const y0 = i === 0 ? 0.95 : 1.15;
    ventana('frente', a, b, y0, 2.62, ZM, {vidrio: i === 0 ? VID : VIDC, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: i === 0 ? 1 : 2, ny: 1});
    ventana('frente', a, b, 2.62, 3.45, ZM, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.06});
    caja(a - 0.04, b + 0.04, y0 - 0.07, y0, ZM - 0.1, ZM, 'concreto', 0xb9b5ad);
  }
  // white notice on the first window
  caja(6.58, 7.32, 2.72, 3.32, ZM - 0.09, ZM, 'liso', 0xd9dad8);

  // ---------- Right side: mostly blank, with unfinished render ----------
  pano('der', ZM + 0.5, 6.4, 1.75, 2.0, XR + 0.01, 'concreto', 0xb8a88c);
  pano('der', 9.2, 12.4, 0.05, 1.5, XR + 0.01, 'concreto', 0xc4bcae);
  ventana('der', 12.9, 13.8, 1.2, 3.3, XR, {vidrio: VID, marco: NEGRO, grosor: 0.08, ny: 2});

  // ---------- Back ----------
  for (let i = 0; i < 4; i++) {
    const c = 2.4 + i * 3.7;
    ventana('fondo', c - 0.6, c + 0.6, 1.3, 3.1, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  }

  // ---------- Front yard, low brick wall and black railings ----------
  const ZF = -1.35, XF = 17.3;
  caja(0, XF, 0, 0.05, ZF - 0.08, ZM, 'concreto', 0xa39a8c);
  caja(XR, XF, 0, 0.05, ZM, ZB, 'concreto', 0x8f8a78);
  const MH = 0.6, FH = 2.2;
  caja(10.2, XF, 0.05, MH, ZF - 0.07, ZF + 0.13, 'ladrillo', LADR2);
  caja(XF - 0.2, XF, 0.05, MH, ZF + 0.13, ZB, 'ladrillo', LADR2);

  const rejaX = (x0, x1, y0) => {
    caja(x0, x1, y0 + 0.12, y0 + 0.17, ZF, ZF + 0.05, 'metal', NEGRO);
    caja(x0, x1, FH - 0.25, FH - 0.2, ZF, ZF + 0.05, 'metal', NEGRO);
    const n = Math.round((x1 - x0) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.02, x + 0.02, y0, FH, ZF + 0.005, ZF + 0.045, 'metal', NEGRO);
    }
  };
  const posteX = (x, y0) => caja(x - 0.06, x + 0.06, y0, FH + 0.1, ZF - 0.04, ZF + 0.08, 'metal', NEGRO);
  // left railing and gate leaf, down to the ground
  rejaX(0.1, 4.7, 0.05);
  rejaX(4.7, 9.3, 0.05);
  [0.1, 4.7, 9.3].forEach(x => posteX(x, 0.05));
  // right railing on top of the brick wall
  rejaX(10.3, 13.75, MH);
  rejaX(13.75, 17.2, MH);
  [10.3, 13.75, 17.2].forEach(x => posteX(x, MH));

  // side railing along the side street
  const px = XF - 0.12, z0 = ZF + 0.08, z1 = ZB - 0.06;
  caja(px, px + 0.05, MH + 0.12, MH + 0.17, z0, z1, 'metal', NEGRO);
  caja(px, px + 0.05, FH - 0.25, FH - 0.2, z0, z1, 'metal', NEGRO);
  const ns = 88;
  for (let i = 1; i < ns; i++) {
    const z = z0 + (z1 - z0) * i / ns;
    if (i % 22 === 0) caja(px - 0.04, px + 0.08, MH, FH + 0.1, z - 0.06, z + 0.06, 'metal', NEGRO);
    else caja(px + 0.005, px + 0.045, MH, FH, z - 0.02, z + 0.02, 'metal', NEGRO);
  }
  caja(px - 0.04, px + 0.08, MH, FH + 0.1, z1 - 0.06, z1 + 0.06, 'metal', NEGRO);
  // rear closure between the building and the side railing
  caja(XR, XF - 0.2, 0.05, 2.1, ZB - 0.15, ZB, 'ladrillo', LADR2);
}
