export const medidas = { ancho: 11.8, fondo: 7.5, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const V = 0x4f927e, V2 = 0x5a9d88, VO = 0x3f7867, BL = 0xd9d8d0, OSC = 0x34332f;
  const GRIS = 0x59666b, CORT = 0xb9b2a5, D = 7.5, XL = 0.08, XT = 3.9, XR = 11.8;

  // ---- Volumes ----
  caja(0.62, XR, 0, 2.72, 0, D, 'concreto', V);
  caja(XL, XR, 2.72, 5.05, 0, D, 'concreto', V);
  caja(XT, XR, 5.05, 7.6, 0, D, 'concreto', V);

  // Top of the third floor, rising gently to the right
  cuad([XT,7.6,0],[XR,7.6,0],[XR,8.06,0],[XT,7.62,0],'concreto',V);
  cuad([XT,7.6,D],[XR,7.6,D],[XR,8.06,D],[XT,7.62,D],'concreto',V);
  cuad([XR,7.6,0],[XR,7.6,D],[XR,8.06,D],[XR,8.06,0],'concreto',V);
  cuad([XT-0.07,7.67,-0.08],[XR,8.12,-0.08],[XR,8.12,D],[XT-0.07,7.67,D],'metal',0x77766f);
  cuad([XT-0.07,7.59,-0.08],[XR,8.04,-0.08],[XR,8.12,-0.08],[XT-0.07,7.67,-0.08],'liso',OSC);
  cuad([XT-0.07,7.59,-0.08],[XR,8.04,-0.08],[XR,8.04,0],[XT-0.07,7.59,0],'liso',OSC);
  cuad([XT-0.07,7.58,-0.08],[XT-0.07,7.58,D],[XT-0.07,7.67,D],[XT-0.07,7.67,-0.08],'liso',OSC);
  cuad([XT-0.07,7.58,-0.08],[XT-0.07,7.58,D],[XT,7.58,D],[XT,7.58,-0.08],'liso',OSC);

  // Low roof over the left part
  caja(0.01, XT, 5.03, 5.12, -0.06, D, 'liso', V2);
  techo(0.03, XT, 0, D, 5.125, 'concreto', 0x85857e);
  cuad([2.0,5.14,-0.1],[4.25,5.4,-0.1],[4.25,5.4,0],[2.0,5.14,0],'metal',0x6b6962);
  cuad([2.0,5.14,0],[XT,5.36,0],[XT,5.36,D],[2.0,5.14,D],'metal',0x6b6962);
  cuad([2.0,5.09,-0.1],[4.25,5.32,-0.1],[4.25,5.4,-0.1],[2.0,5.14,-0.1],'liso',OSC);
  cuad([2.0,5.1,-0.02],[XT,5.1,-0.02],[XT,5.36,-0.02],[2.0,5.14,-0.02],'liso',0x4b4840);
  caja(3.85, 4.27, 5.2, 5.33, -0.09, 0, 'ladrillo', 0x6c5848);
  // Small green canopy over the left window
  caja(1.78, 3.38, 4.98, 5.08, -0.16, 0, 'liso', V2);

  // Pilaster and subtle construction joints
  caja(4.25, 4.56, 2.82, 5.06, -0.09, 0, 'concreto', V2);
  caja(4.56, XR, 5.1, 5.14, -0.02, 0, 'concreto', VO);
  pano('frente', 7.9, XR, 5.14, 5.55, -0.012, 'concreto', V2);
  caja(8.32, 8.35, 5.5, 7.6, -0.015, 0, 'concreto', VO);
  caja(XL, 0.62, 2.68, 2.72, 0, D, 'liso', 0x786a57);

  // ---- Main facade windows ----
  function vent(a0, a1, y0, y1, vid, mull){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vid, marco: BL, grosor: 0.06, saliente: 0.06});
    for (const m of mull) caja(m-0.03, m+0.03, y0+0.03, y1-0.03, -0.065, 0, 'metal', BL);
    caja(a0-0.05, a1+0.05, y0-0.06, y0, -0.09, 0, 'concreto', 0x9a9a8b);
    caja(a0-0.04, a1+0.04, y1, y1+0.04, -0.07, 0, 'liso', VO);
  }
  // Second floor
  vent(1.9, 3.3, 3.65, 4.92, GRIS, [2.28]);
  pano('frente', 2.32, 3.23, 4.62, 4.86, -0.045, 'liso', 0xbcbcb5);
  vent(6.15, 7.8, 3.65, 5.0, CORT, [7.38]);
  // Third floor
  vent(5.8, 7.35, 6.1, 7.27, GRIS, [6.36]);
  caja(5.86, 6.34, 7.03, 7.07, -0.065, 0, 'metal', BL);
  pano('frente', 5.87, 6.05, 6.17, 7.03, -0.045, 'liso', 0x35527c);
  pano('frente', 6.06, 6.33, 6.17, 7.03, -0.045, 'vidrio', 0x1d2022);
  vent(9.35, 11.1, 6.1, 7.32, GRIS, [10.4]);
  pano('frente', 9.42, 10.37, 6.17, 7.25, -0.045, 'liso', 0xaaa9aa);
  pano('frente', 10.43, 11.03, 6.17, 6.98, -0.045, 'vidrio', 0x1d2022);
  caja(10.42, 11.05, 6.98, 7.02, -0.065, 0, 'metal', BL);
  // Open vent and open casement
  cuad([10.43,7.27,-0.06],[11.05,7.27,-0.06],[11.05,7.1,-0.32],[10.43,7.1,-0.32],'vidrio',0x9fb0b2);
  caja(10.43, 11.05, 7.08, 7.12, -0.34, -0.3, 'metal', BL);
  cuad([11.07,6.15,-0.06],[11.6,6.15,-0.45],[11.6,6.98,-0.45],[11.07,6.98,-0.06],'vidrio',0x9dbdb5);
  cuad([11.07,6.12,-0.06],[11.6,6.12,-0.45],[11.6,6.17,-0.45],[11.07,6.17,-0.06],'metal',BL);
  cuad([11.07,6.96,-0.06],[11.6,6.96,-0.45],[11.6,7.01,-0.45],[11.07,7.01,-0.06],'metal',BL);
  caja(11.58, 11.62, 6.12, 7.01, -0.47, -0.43, 'metal', BL);

  // Diamond security grilles
  function malla(a0, a1, y0, y1, p, sx, sy){
    const k = sy / sx, h = y1 - y0, w = a1 - a0, run = h / k, t = 0.011;
    for (let c = -Math.ceil(run / sx) * sx; c < w; c += sx) {
      const u0 = Math.max(0, c), u1 = Math.min(w, c + run);
      if (u1 - u0 < 0.02) continue;
      const v0 = (u0 - c) * k, v1 = (u1 - c) * k;
      cuad([a0+u0-t,y0+v0,p],[a0+u0+t,y0+v0,p],[a0+u1+t,y0+v1,p],[a0+u1-t,y0+v1,p],'liso',0xe6e5df);
      cuad([a1-u0-t,y0+v0,p],[a1-u0+t,y0+v0,p],[a1-u1+t,y0+v1,p],[a1-u1-t,y0+v1,p],'liso',0xe6e5df);
    }
  }
  function reja(a0, a1, y0, y1, bars){
    const z0 = -0.14, z1 = 0;
    caja(a0-0.03, a0+0.02, y0, y1, z0, z1, 'metal', BL);
    caja(a1-0.02, a1+0.03, y0, y1, z0, z1, 'metal', BL);
    caja(a0-0.03, a1+0.03, y0-0.02, y0+0.02, z0, z1, 'metal', BL);
    caja(a0-0.03, a1+0.03, y1-0.02, y1+0.02, z0, z1, 'metal', BL);
    for (const b of bars) caja(b-0.025, b+0.025, y0, y1, z0, -0.1, 'metal', BL);
    malla(a0, a1, y0, y1, -0.12, 0.2, 0.27);
  }
  vent(1.42, 3.3, 0.95, 2.3, 0xa4a6a4, [1.9, 2.86]);
  reja(1.42, 3.3, 0.95, 2.3, [1.9, 2.86]);
  vent(9.1, 10.62, 0.95, 2.3, 0xa4a6a4, [10.18]);
  reja(9.1, 10.62, 0.95, 2.3, [10.18, 10.4]);
  // Small inner grilles on the third floor
  malla(6.06, 6.33, 6.16, 6.46, -0.055, 0.13, 0.15);
  malla(10.43, 11.04, 6.16, 6.5, -0.055, 0.15, 0.17);

  // ---- Small details ----
  caja(1.03, 1.23, 3.22, 3.31, -0.02, 0, 'liso', 0x25302d); // number plate
  caja(0.1, 0.2, 3.42, 3.5, -0.12, 0, 'metal', 0xd0d0ca);   // camera
  cuad([0.2,3.43,-0.01],[0.5,3.25,-0.01],[0.5,3.23,-0.01],[0.2,3.41,-0.01],'liso',VO);
  cuad([0.5,3.25,-0.01],[0.62,2.75,-0.01],[0.6,2.75,-0.01],[0.48,3.24,-0.01],'liso',VO);
  caja(11.35, 11.55, 2.4, 2.6, -0.02, 0, 'metal', 0x4d6f65); // vent grille

  // Peeled paint: x, y, width, height
  const pel = [
    [2.3,2.56,.16,.13],[3.12,2.5,.2,.1],[2.85,2.5,.08,.06],[4.8,2.35,.07,.08],
    [5.62,1.9,.1,.1],[5.9,2.02,.1,.2],[5.98,1.82,.08,.14],[5.88,1.48,.18,.12],
    [5.0,1.55,.08,.07],[4.95,1.18,.14,.1],[5.15,1.15,.13,.13],[5.6,1.2,.1,.08],
    [5.8,1.06,.12,.1],[6.4,1.12,.1,.12],[7.2,1.5,.11,.12],[7.42,1.48,.1,.18],
    [7.15,1.02,.08,.1],[6.3,2.7,.07,.12],[8.3,2.68,.08,.06],[8.5,2.62,.06,.05],
    [4.2,1.75,.06,.07],[5.3,2.1,.05,.08],[8.45,1.68,.07,.06],[4.55,1.2,.07,.06]
  ];
  for (let i = 0; i < pel.length; i++) {
    const [x, y, w, h] = pel[i], s = (i % 3) * 0.2;
    cuad([x+w*s,y,-0.01],[x+w,y+h*0.25,-0.01],[x+w*(0.9-s),y+h,-0.01],[x,y+h*0.6,-0.01],'liso', i % 2 ? 0xa9bdb8 : 0x92aaa5);
  }

  // ---- Left side ----
  caja(0.56, 0.62, 0, 2.15, 1.0, 1.95, 'metal', 0x4a4f4d);
  caja(0.54, 0.62, 2.15, 2.22, 0.95, 2.0, 'metal', BL);
  caja(0.53, 0.57, 1.0, 1.08, 1.8, 1.86, 'metal', BL);
  ventana('izq', 2.7, 4.2, 0.95, 2.25, 0.62, {vidrio: 0xa4a6a4, marco: BL, nx: 3});
  ventana('izq', 5.1, 6.6, 0.95, 2.25, 0.62, {vidrio: 0xa4a6a4, marco: BL, nx: 3});
  ventana('izq', 1.0, 2.7, 3.65, 4.9, XL, {vidrio: GRIS, marco: BL, nx: 2});
  ventana('izq', 4.6, 6.3, 3.65, 4.9, XL, {vidrio: GRIS, marco: BL, nx: 2});
  ventana('izq', 1.0, 2.6, 6.0, 7.1, XT, {vidrio: GRIS, marco: BL, nx: 2});
  ventana('izq', 4.6, 6.2, 6.0, 7.1, XT, {vidrio: GRIS, marco: BL, nx: 2});
  // Projecting steel frame and pale corrugated flashing visible in profile
  caja(3.66, 3.7, 5.95, 6.65, 0.3, 0.34, 'metal', OSC);
  caja(3.66, XT, 6.61, 6.65, 0.3, 0.34, 'metal', OSC);
  caja(3.66, XT, 5.95, 5.99, 0.3, 0.34, 'metal', OSC);
  caja(3.75, XT, 5.7, 5.9, 0.2, 0.8, 'concreto', 0x665d50);
  for (let i = 0; i < 5; i++) caja(3.8 + (i % 2) * 0.03, XT, 6.85 + i*0.12, 6.97 + i*0.12, 0.1, 0.8, 'metal', 0xc9cbc5);

  // ---- Back (inferred) ----
  ventana('fondo', 1.8, 3.2, 3.7, 4.9, D - 0.0, {vidrio: GRIS, marco: BL, nx: 2, saliente: 0.0});
  ventana('fondo', 6.0, 7.5, 3.7, 4.9, D - 0.0, {vidrio: GRIS, marco: BL, nx: 2, saliente: 0.0});
  ventana('fondo', 6.0, 7.5, 6.1, 7.2, D - 0.0, {vidrio: GRIS, marco: BL, nx: 2, saliente: 0.0});
  ventana('fondo', 9.3, 10.8, 6.1, 7.2, D - 0.0, {vidrio: GRIS, marco: BL, nx: 2, saliente: 0.0});
}
