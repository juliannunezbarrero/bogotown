export const medidas = { ancho: 8.3, fondo: 18, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.3, G = 0.4, H1 = 2.45, HR = 8.5, HP = 8.9, ZB = 14.5;
  const CREMA = 0xcdbb98, CLARO = 0xd8c9ab, LAMA = 0xcbb9a0, JUNTA = 0x988672;
  const OCRE = 0xb8955f, GRIS = 0x8f897c, BLANCO = 0xe6e6e3, MARCO = 0xd5d3ca;
  const MURO = 0xb5a88f, OSCURO = 0x20242a, VID = 0x58667c;

  // ---- main volumes ----
  caja(0, W, 0, H1, G, 18, 'concreto', MURO);
  caja(0, W, H1, HR, 0, ZB, 'concreto', CREMA);
  techo(0, W, 0, ZB, HR + 0.01, 'concreto', 0x85827b);
  techo(0, W, ZB, 18, H1 + 0.01, 'concreto', 0x85827b);

  // parapets and stained copings
  caja(0, W, HR, HP - 0.07, 0, 0.18, 'concreto', CREMA);
  caja(0, W, HR, HP - 0.07, ZB - 0.18, ZB, 'concreto', MURO);
  caja(0, 0.18, HR, HP - 0.07, 0.18, ZB - 0.18, 'concreto', MURO);
  caja(W - 0.18, W, HR, HP - 0.07, 0.18, ZB - 0.18, 'concreto', MURO);
  caja(0, W, HP - 0.07, HP, -0.06, 0.22, 'concreto', GRIS);
  caja(0, W, HP - 0.07, HP, ZB - 0.22, ZB, 'concreto', GRIS);
  caja(0, 0.22, HP - 0.07, HP, 0.22, ZB - 0.22, 'concreto', GRIS);
  caja(W - 0.22, W, HP - 0.07, HP, 0.22, ZB - 0.22, 'concreto', GRIS);
  // rear patio walls
  caja(0, 0.15, H1, H1 + 1.1, ZB, 18, 'concreto', MURO);
  caja(W - 0.15, W, H1, H1 + 1.1, ZB, 18, 'concreto', MURO);
  caja(0.15, W - 0.15, H1, H1 + 1.1, 17.85, 18, 'concreto', MURO);

  // ---- horizontal cladding ----
  function lamas(a0, a1, y0, y1, p, n){
    pano('frente', a0, a1, y0, y1, p - 0.008, 'liso', JUNTA);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++){
      caja(a0, a1, y0 + i * h + 0.012, y0 + (i + 1) * h - 0.012, p - 0.035, p + 0.01,
        'liso', i % 3 === 1 ? 0xc3b096 : LAMA);
    }
  }
  const L0 = 0.3, L1 = 3.35, R0 = 4.35, R1 = 7.9;
  lamas(L0, L1, 7.95, 8.72, 0, 7);
  lamas(R0, R1, 7.95, 8.72, 0, 7);
  lamas(L0, L1, 5.42, 6.2, 0, 7);
  lamas(R0, R1, 5.35, 5.95, 0, 5);

  // left bay: projecting clad apron over the garage
  caja(0.12, 3.4, H1, 3.5, -0.22, 0, 'concreto', CLARO);
  lamas(0.17, 3.35, H1 + 0.05, 3.42, -0.22, 8);
  caja(0.08, 3.44, 3.5, 3.57, -0.27, 0, 'concreto', OCRE);
  caja(0.22, 3.43, 6.24, 6.32, -0.1, 0, 'concreto', GRIS);

  // right bay: projecting ledges under both windows
  caja(4.08, 8.15, 5.98, 6.28, -0.42, 0, 'concreto', CLARO);
  caja(4.06, 8.17, 6.28, 6.33, -0.45, 0, 'concreto', GRIS);
  caja(4.08, 8.15, 3.4, 3.65, -0.42, 0, 'concreto', CLARO);
  caja(4.06, 8.17, 3.65, 3.7, -0.45, 0, 'concreto', GRIS);
  caja(4.15, 8.1, H1, 3.4, -0.15, 0, 'concreto', CREMA);
  lamas(4.2, 8.05, H1 + 0.05, 3.34, -0.15, 7);

  // weathered ochre trims around the windows
  caja(L0, L1, 7.78, 7.88, -0.05, 0, 'concreto', OCRE);
  caja(R0, R1, 7.78, 7.88, -0.05, 0, 'concreto', OCRE);
  caja(L0, L1, 5.18, 5.27, -0.05, 0, 'concreto', OCRE);
  caja(R0, R1, 5.18, 5.27, -0.05, 0, 'concreto', OCRE);
  pano('frente', 0.02, 0.17, 3.6, 8.7, -0.006, 'concreto', OCRE);
  pano('frente', 3.5, 3.85, 6.5, 7.7, -0.006, 'concreto', 0xc3a572);

  // ---- upper windows: narrow / wide / wide / narrow, with a transom ----
  function ventanal(a0, a1, y0, y1, vidrio, reja){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.07});
    const w = a1 - a0;
    [0.15, 0.49, 0.84].forEach(function(f){
      const x = a0 + w * f;
      caja(x - 0.03, x + 0.03, y0, y1, -0.07, 0.01, 'metal', MARCO);
    });
    const yt = y1 - (y1 - y0) * 0.28;
    caja(a0, a1, yt - 0.022, yt + 0.022, -0.065, 0.01, 'metal', MARCO);
    if (reja){
      const n = Math.round(w / 0.145);
      for (let i = 1; i < n; i++){
        const x = a0 + w * i / n;
        caja(x - 0.008, x + 0.008, y0, y1, -0.085, -0.06, 'metal', 0xc9c8c0);
      }
      for (let j = 1; j < 4; j++){
        const y = y0 + (y1 - y0) * j / 4;
        caja(a0, a1, y - 0.008, y + 0.008, -0.085, -0.06, 'metal', 0xc9c8c0);
      }
    }
  }
  ventanal(L0, L1, 6.34, 7.76, 0x64749a, false);
  ventanal(R0, R1, 6.34, 7.76, 0xa3a9ac, false);
  ventanal(L0, L1, 3.72, 5.16, VID, true);
  ventanal(R0, R1, 3.72, 5.16, VID, true);

  // rental signs on the right second-floor window
  caja(5.0, 6.12, 3.78, 4.76, -0.11, 0, 'liso', 0xf1f1ef);
  aviso('frente', 5.03, 6.09, 4.48, 4.73, -0.118, 'ARRENDAMOS', {fondo: 0xf1f1ef, tinta: 0x292929});
  aviso('frente', 5.03, 6.09, 4.22, 4.48, -0.118, 'LOCAL', {fondo: 0xf1f1ef, tinta: 0xc9362d});
  aviso('frente', 5.03, 6.09, 3.99, 4.22, -0.118, 'PRIMER PISO', {fondo: 0xf1f1ef, tinta: 0x202020});
  aviso('frente', 5.03, 6.09, 3.8, 3.99, -0.118, '↓', {fondo: 0xf1f1ef, tinta: 0xc9362d});
  caja(5.1, 6.1, 4.84, 5.1, -0.11, 0, 'liso', 0xe8ece6);
  aviso('frente', 5.12, 6.08, 4.86, 5.08, -0.118, '316 618 8451', {fondo: 0xe8ece6, tinta: 0x303a35});

  // ---- recessed ground floor ----
  lamas(0.03, 0.28, 0.12, 2.4, G, 18);
  lamas(3.28, 3.53, 0.12, 1.62, G, 12);
  lamas(4.52, 4.78, 0.12, 1.55, G, 12);
  caja(0, W, 0, 0.1, G - 0.06, G, 'concreto', 0x77726a);

  // white metal door leaf with barred slots
  function hoja(a0, a1){
    const z = G - 0.07, w = a1 - a0;
    caja(a0, a1, 0.03, 2.4, z, G, 'metal', BLANCO);
    const s0 = a0 + w * 0.17, s1 = a1 - w * 0.17, n = 5, paso = (s1 - s0) / n;
    pano('frente', s0, s1, 1.27, 2.2, z - 0.005, 'vidrio', OSCURO);
    for (let i = 0; i <= n; i++){
      const x = s0 + i * paso;
      caja(x - 0.03, x + 0.03, 1.25, 2.22, z - 0.025, z + 0.01, 'metal', BLANCO);
    }
    caja(s0 - 0.03, s1 + 0.03, 1.22, 1.27, z - 0.025, z + 0.01, 'metal', BLANCO);
    caja(s0 - 0.03, s1 + 0.03, 2.2, 2.25, z - 0.025, z + 0.01, 'metal', BLANCO);
    // pressed ribs in the lower panel
    for (let i = 1; i < 7; i++){
      const x = a0 + w * i / 7;
      pano('frente', x - 0.006, x + 0.006, 0.12, 1.15, z - 0.004, 'liso', 0xc4c5c3);
    }
    // leaf joints
    pano('frente', a0, a0 + 0.018, 0.03, 2.4, z - 0.006, 'liso', 0x85878a);
    pano('frente', a1 - 0.018, a1, 0.03, 2.4, z - 0.006, 'liso', 0x85878a);
  }
  function porton(a0, a1, n){
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) hoja(a0 + i * w, a0 + (i + 1) * w);
  }
  porton(0.3, 3.26, 3);
  porton(3.56, 4.5, 1);
  porton(4.8, 7.5, 3);
  // locks and handle
  caja(2.34, 2.4, 0.95, 1.12, G - 0.12, G - 0.06, 'metal', 0x73767a);
  caja(3.63, 3.68, 0.95, 1.12, G - 0.12, G - 0.06, 'metal', 0x73767a);
  caja(6.66, 6.72, 0.95, 1.12, G - 0.12, G - 0.06, 'metal', 0x73767a);

  // pale tiled wall at the right end
  caja(7.55, 8.27, 0.1, 2.4, G - 0.04, G, 'liso', 0xdddcd6);
  for (let j = 1; j < 9; j++)
    pano('frente', 7.55, 8.27, 0.1 + j * 0.255, 0.112 + j * 0.255, G - 0.045, 'liso', 0xb9b8b1);
  for (let i = 1; i < 3; i++)
    pano('frente', 7.55 + i * 0.24, 7.562 + i * 0.24, 0.1, 2.4, G - 0.045, 'liso', 0xb9b8b1);

  // small vertical signs on the door piers
  caja(3.28, 3.54, 1.65, 2.42, G - 0.1, G, 'liso', 0xa71f27);
  pano('frente', 3.34, 3.48, 2.2, 2.3, G - 0.106, 'liso', 0xd9b7a5);
  caja(4.52, 4.78, 1.58, 2.42, G - 0.1, G, 'liso', 0x17231f);
  pano('frente', 4.57, 4.73, 2.16, 2.34, G - 0.106, 'liso', 0xc5a944);
  pano('frente', 4.57, 4.73, 1.9, 2.06, G - 0.106, 'liso', 0x348a68);
  pano('frente', 4.57, 4.73, 1.66, 1.8, G - 0.106, 'liso', 0x3b7f9b);

  // ---- rooftop room with corrugated roof ----
  const c0 = 2.1, c1 = 4.9, d0 = 1.0, d1 = 4.8;
  caja(c0, c1, HR, 9.3, d0, d1, 'concreto', 0xd3d0c5);
  cuad([c0, 9.3, d0], [c0, 9.3, d1], [c0, 9.62, d1], [c0, 9.36, d0], 'concreto', 0xd3d0c5);
  cuad([c1, 9.3, d0], [c1, 9.3, d1], [c1, 9.62, d1], [c1, 9.36, d0], 'concreto', 0xd3d0c5);
  pano('fondo', c0, c1, 9.3, 9.62, d1, 'concreto', 0xd3d0c5);
  pano('frente', c0, c1, 9.3, 9.36, d0, 'concreto', 0xd3d0c5);
  const no = 32, e0 = c0 - 0.2, pasoO = (c1 - c0 + 0.4) / no;
  for (let i = 0; i < no; i++){
    const x0 = e0 + i * pasoO, x1 = x0 + pasoO;
    const h0 = i % 2 ? 0.06 : 0, h1 = i % 2 ? 0 : 0.06;
    cuad([x0, 9.33 + h0, d0 - 0.25], [x1, 9.33 + h1, d0 - 0.25],
         [x1, 9.63 + h1, d1 + 0.15], [x0, 9.63 + h0, d1 + 0.15],
         'metal', i % 2 ? 0x8d8a80 : 0xa19d91);
  }
  ventana('fondo', 2.5, 3.3, 8.75, 9.2, d1, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.7, 4.4, HR, 9.25, d1, d1 + 0.04, 'metal', 0x8b8d8d);

  // ---- rear facade ----
  [3.72, 6.34].forEach(function(y){
    ventana('fondo', 0.8, 3.2, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', 5.1, 7.5, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', 3.85, 4.45, y + 0.65, y + 1.35, ZB, {vidrio: 0x8b979b, marco: MARCO});
    caja(0.7, 3.3, y - 0.1, y, ZB, ZB + 0.1, 'concreto', GRIS);
    caja(5.0, 7.6, y - 0.1, y, ZB, ZB + 0.1, 'concreto', GRIS);
  });

  // blank party walls: exposed floor slab lines
  [2.5, 5.4, 8.25].forEach(function(y){
    pano('izq', 0.02, ZB, y, y + 0.2, 0, 'concreto', 0x9d9482);
    pano('der', 0.02, ZB, y, y + 0.2, W, 'concreto', 0x9d9482);
  });
}
