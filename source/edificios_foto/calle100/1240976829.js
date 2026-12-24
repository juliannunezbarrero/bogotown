export const medidas = { ancho: 36.8, fondo: 128.1, alto: 37.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5540, BR2 = 0x95604a, BR3 = 0x74442f, REM = 0x6b4435;
  const VID = 0x3c4a50, VID2 = 0x59666a, MAR = 0x3a2a24, AZUL = 0x17307e;
  const N = 8, H = 3.4, Y0 = 6.4, HV = 2.1;
  const TOP = 34;

  // Volume with a flat gravel roof, parapet and coping
  function bloque(x0, x1, z0, z1, h, color){
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', color);
    const t = 0.35, a = h + 0.8;
    caja(x0, x1, h, a, z0, z0 + t, 'ladrillo', color);
    caja(x0, x1, h, a, z1 - t, z1, 'ladrillo', color);
    caja(x0, x0 + t, h, a, z0 + t, z1 - t, 'ladrillo', color);
    caja(x1 - t, x1, h, a, z0 + t, z1 - t, 'ladrillo', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, h + 0.03, 'concreto', 0x77736c);
  }
  // Inexpensive framed window for the faces that are hardly seen
  function simple(cara, a0, a1, y0, y1, p){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MAR);
    pano(cara, a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, p + s * 0.04, 'vidrio', VID);
  }
  function malla(cara, a0, a1, n, w, p, desde){
    const paso = (a1 - a0) / n;
    for (let j = desde; j < N; j++) for (let i = 0; i < n; i++){
      const c = a0 + paso * (i + 0.5), y = Y0 + j * H;
      simple(cara, c - w / 2, c + w / 2, y, y + HV, p);
    }
  }

  // ===== FRONT BUILDING =====
  bloque(11, 36.6, 11.5, 53.9, TOP, BR);

  // Left side: regular grid of narrow punched windows
  {
    const n = 11, a0 = 12.6, paso = (53.2 - a0) / n;
    for (let i = 0; i < n; i++){
      const c = a0 + paso * (i + 0.5);
      for (let j = 0; j < N; j++){
        const y = Y0 + j * H;
        ventana('izq', c - 0.85, c + 0.85, y - 0.1, y + HV + 0.1, 11,
          {vidrio: (i * 3 + j * 5) % 4 === 0 ? VID : 0x8d9896, marco: MAR, grosor: 0.12, saliente: 0.08});
      }
      simple('izq', c - 0.85, c + 0.85, 1.8, 4.2, 11);
    }
  }
  // Right side: wider windows
  {
    const n = 11, a0 = 11.6, paso = (53.2 - a0) / n;
    for (let i = 0; i < n; i++){
      const c = a0 + paso * (i + 0.5);
      for (let j = 0; j < N; j++){
        const y = Y0 + j * H;
        ventana('der', c - 1.2, c + 1.2, y, y + HV, 36.6,
          {vidrio: VID2, marco: MAR, grosor: 0.09, nx: 2});
      }
      simple('der', c - 1.2, c + 1.2, 1.2, 4.2, 36.6);
    }
  }
  malla('fondo', 11.8, 36, 6, 2.2, 53.9, 3);

  // ===== CORNER BAY: brick bands with recessed ribbon windows =====
  caja(13.85, 23.8, 5, TOP, 7.85, 11.6, 'liso', MAR);
  for (let j = 0; j <= N; j++){
    const y0 = j === 0 ? 5 : Y0 + (j - 1) * H + HV;
    const y1 = j === N ? TOP + 0.5 : Y0 + j * H;
    caja(13.5, 23.8, y0, y1, 7.5, 11.6, 'ladrillo', BR2);
    // Darker brick courses at the edges of each band
    pano('frente', 13.5, 23.6, y0, y0 + 0.12, 7.48, 'ladrillo', BR3);
    pano('izq', 7.5, 11.5, y0, y0 + 0.12, 13.48, 'ladrillo', BR3);
    pano('frente', 13.5, 23.6, y1 - 0.12, y1, 7.48, 'ladrillo', REM);
    pano('izq', 7.5, 11.5, y1 - 0.12, y1, 13.48, 'ladrillo', REM);
    if (j < N){
      const w0 = Y0 + j * H, w1 = w0 + HV;
      ventana('frente', 14.1, 17.0, w0, w1, 7.85, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', 17.0, 20.4, w0, w1, 7.85, {vidrio: VID2, marco: MAR, nx: 2});
      ventana('frente', 20.4, 23.55, w0, w1, 7.85, {vidrio: VID, marco: MAR, nx: 2});
      ventana('izq', 8.1, 11.45, w0, w1, 13.85, {vidrio: VID, marco: MAR, nx: 3});
      caja(13.65, 14.05, w0, w1, 7.65, 8.05, 'ladrillo', BR3);
    }
  }
  techo(13.8, 23.6, 7.8, 11.5, TOP + 0.53, 'concreto', 0x77736c);

  // Bank ground floor, recessed below the bay
  caja(14.2, 23.8, 0, 5, 8.7, 11.6, 'ladrillo', 0x603c31);
  caja(13.5, 19.6, 0, 1, 7.6, 11.6, 'ladrillo', BR2);
  caja(13.5, 19.6, 1, 1.1, 7.55, 11.6, 'concreto', 0x9b9389);
  ventana('frente', 14.4, 19.4, 1.1, 3.15, 8.7, {vidrio: VID2, marco: 0x8b9296, nx: 4});
  ventana('frente', 14.4, 19.4, 3.9, 5, 8.7, {vidrio: VID, marco: 0x8b9296, nx: 4});
  ventana('izq', 8.9, 11.4, 1.1, 3.15, 14.2, {vidrio: VID2, marco: 0x8b9296, nx: 2});
  ventana('izq', 8.9, 11.4, 3.9, 5, 14.2, {vidrio: VID, marco: 0x8b9296, nx: 2});
  caja(13.6, 19.7, 3.1, 3.95, 7.75, 11.55, 'liso', AZUL);
  aviso('frente', 15.2, 18.2, 3.15, 3.9, 7.72, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  aviso('izq', 8.2, 11, 3.15, 3.9, 13.57, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  pano('frente', 16.95, 18.05, 1.3, 2.9, 8.58, 'liso', 0x3a9ac4);
  pano('frente', 18.2, 19.2, 1.3, 2.9, 8.58, 'liso', 0x2d7fb4);
  // Corner support
  caja(13.6, 14.1, 1, 5, 7.6, 8.1, 'ladrillo', BR3);

  // Entrance steps next to the tower
  for (let i = 0; i < 6; i++)
    caja(19.6, 23.7, 0, (i + 1) * 0.166, 5.2 + i * 0.35, 8.8, 'concreto', 0x7f7a73);
  ventana('frente', 20.6, 23, 1, 3.7, 8.7, {vidrio: 0x20282b, marco: MAR, nx: 2});
  baranda('izq', 7.1, 8.6, 1, 19.75, {alto: 0.9, color: 0xa5a8a8, cada: 0.5});

  // ===== BRICK TOWER WITH THE CITI SIGN =====
  caja(23.6, 29.5, 0, 37.2, 5.2, 14.5, 'ladrillo', BR);
  caja(23.55, 29.55, 37.2, 37.5, 5.15, 14.55, 'ladrillo', BR3);
  techo(23.8, 29.3, 5.4, 14.3, 37.53, 'concreto', 0x77736c);
  // Construction joints
  for (let j = 0; j <= N; j++){
    const y = 5 + j * H;
    pano('frente', 23.6, 29.5, y, y + 0.06, 5.18, 'ladrillo', BR3);
    pano('izq', 5.2, 7.5, y, y + 0.06, 23.58, 'ladrillo', BR3);
  }
  aviso('frente', 25, 28.4, 34.7, 36.7, 5.16, 'citi', {fondo: BR, tinta: 0xf2f2f2});
  // Side door in the tower
  pano('izq', 7.25, 8.45, 1, 3.5, 23.57, 'metal', 0x211c1a);

  // ===== RIGHT FRONT WING, SET BACK =====
  caja(29.4, 36.6, 0, TOP + 0.8, 10, 11.6, 'ladrillo', BR);
  for (let j = 0; j < N; j++){
    const y = Y0 + j * H;
    ventana('frente', 30.1, 35.9, y, y + HV, 10, {vidrio: j % 3 === 1 ? VID2 : VID, marco: MAR, grosor: 0.1, nx: 4});
    pano('frente', 29.5, 36.6, y - 0.2, y - 0.08, 9.98, 'ladrillo', BR3);
  }
  ventana('frente', 30.1, 35.9, 0.9, 3.4, 10, {vidrio: VID2, marco: 0x8b9296, nx: 4});
  caja(29.9, 36.1, 3.5, 4.4, 9.7, 10.1, 'liso', AZUL);
  aviso('frente', 31.4, 34.6, 3.55, 4.35, 9.67, 'BBVA', {fondo: AZUL, tinta: 0xffffff});

  // ===== LOW CONNECTING BODY =====
  bloque(12, 30, 53.8, 73.1, 14, BR);
  for (let j = 0; j < 3; j++){
    const y = 2 + j * 4;
    for (let i = 0; i < 4; i++){
      const c = 56.3 + i * 4.6;
      simple('izq', c - 1, c + 1, y, y + 2.1, 12);
      simple('der', c - 1, c + 1, y, y + 2.1, 30);
    }
  }

  // ===== REAR BUILDING =====
  bloque(7.1, 36.6, 73, 117.5, TOP, BR);
  malla('izq', 73.8, 116.8, 11, 1.7, 7.1, 0);
  malla('der', 73.8, 116.8, 11, 2.4, 36.6, 0);
  malla('frente', 7.8, 36, 7, 2.2, 73, 3);
  for (let i = 0; i < 11; i++){
    const c = 73.8 + (43 / 11) * (i + 0.5);
    simple('izq', c - 0.85, c + 0.85, 1.8, 4.2, 7.1);
    simple('der', c - 1.2, c + 1.2, 1.2, 4.2, 36.6);
  }
  // Rear projecting bay with ribbon windows
  bloque(9, 26.5, 117.4, 121.4, TOP - 0.4, BR2);
  for (let j = 0; j < N; j++){
    const y = Y0 + j * H;
    ventana('fondo', 9.8, 25.7, y, y + HV, 121.4, {vidrio: VID, marco: MAR, nx: 6});
    simple('fondo', 28.5, 34.8, y, y + HV, 117.5);
  }
  ventana('fondo', 14, 21, 0.2, 3.6, 121.4, {vidrio: VID2, marco: MAR, nx: 4});

  // ===== ROOFTOP PLANT =====
  caja(17, 29, TOP, 36.8, 26, 36, 'ladrillo', BR3);
  techo(17.1, 28.9, 26.1, 35.9, 36.83, 'concreto', 0x77736c);
  caja(15, 28, TOP, 36.8, 88, 100, 'ladrillo', BR3);
  techo(15.1, 27.9, 88.1, 99.9, 36.83, 'concreto', 0x77736c);
  for (let i = 0; i < 3; i++){
    caja(18 + i * 3.6, 20.4 + i * 3.6, TOP, 35.5, 42, 44.5, 'metal', 0x9a9d9c);
    caja(16 + i * 3.6, 18.4 + i * 3.6, TOP, 35.5, 106, 108.5, 'metal', 0x9a9d9c);
  }
}
