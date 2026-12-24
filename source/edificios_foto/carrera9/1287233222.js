export const medidas = { ancho: 12.1, fondo: 24.9, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d4c6, CREMA = 0xc9c1ae, SOMBRA = 0x8d877b;
  const NEGRO = 0x24211f, MADERA = 0x5a3529, VID = 0x2b3238, MARCO = 0x3a2d27;
  const TEJAS = [0x9a6250, 0x8a5546, 0xa66f5a, 0x7d5044, 0x94604f];

  // clay barrel-tile slope: eave (y0,z0) up to ridge (y1,z1)
  function teja(x0, x1, y0, z0, y1, z1, filas){
    cuad([x0,y0-0.06,z0],[x1,y0-0.06,z0],[x1,y1-0.06,z1],[x0,y1-0.06,z1],'liso',0x6b4538);
    const n = Math.max(1, Math.round((x1-x0)/0.3)), w = (x1-x0)/n;
    for (let j = 0; j < filas; j++){
      const t0 = j/filas, t1 = (j+1)/filas;
      const ya = y0+(y1-y0)*t0, yb = y0+(y1-y0)*t1;
      const za = z0+(z1-z0)*t0, zb = z0+(z1-z0)*t1;
      for (let i = 0; i < n; i++){
        const a = x0+i*w, m = a+w/2, b = a+w;
        const c = TEJAS[(i*3+j*2+((i*j)%4))%5];
        cuad([a,ya,za],[m,ya+0.09,za],[m,yb+0.09,zb],[a,yb,zb],'liso',c);
        cuad([m,ya+0.09,za],[b,ya,za],[b,yb,zb],[m,yb+0.09,zb],'liso',c);
      }
    }
  }
  // triangular gable wall on plane x
  function hastial(x, yb, yc, z0, zc, z1, color){
    cuad([x,yc,zc],[x,yb,z1],[x,yb,zc],[x,yb,z0],'liso',color);
  }
  function reja(x0, x1, y0, y1, z, paso){
    const n = Math.round((x1-x0)/paso);
    for (let i = 0; i <= n; i++){
      const x = x0+0.02+(x1-x0-0.04)*i/n;
      caja(x-0.018, x+0.018, y0, y1, z, z+0.036, 'metal', NEGRO);
    }
    caja(x0, x1, y0, y0+0.07, z-0.01, z+0.05, 'metal', NEGRO);
    caja(x0, x1, y1-0.07, y1, z-0.01, z+0.05, 'metal', NEGRO);
    const ym = y0+(y1-y0)*0.55;
    caja(x0, x1, ym, ym+0.06, z-0.01, z+0.05, 'metal', NEGRO);
  }

  // ---------- main two-storey house (left) ----------
  caja(0.05, 6.4, 0, 6.2, 5.7, 14.0, 'liso', BLANCO);
  caja(3.8, 6.4, 0, 6.2, 5.2, 5.7, 'liso', BLANCO);
  caja(0.3, 0.5, 0, 6.2, 5.2, 5.7, 'liso', BLANCO);
  caja(0.5, 3.8, 0, 4.2, 5.2, 5.7, 'liso', BLANCO);
  caja(0.5, 3.8, 5.9, 6.2, 5.2, 5.7, 'liso', BLANCO);
  // raised party wall on the left edge
  caja(0.02, 0.32, 0, 7.4, 4.9, 6.6, 'liso', BLANCO);
  // big recessed upper window and timber panel below
  ventana('frente', 0.5, 3.8, 4.2, 5.9, 5.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(0.45, 3.85, 3.45, 4.22, 5.1, 5.2, 'liso', MADERA);
  // small high window
  ventana('frente', 4.4, 5.7, 5.25, 5.9, 5.2, {vidrio: VID, marco: MARCO, nx: 2});
  // ground floor behind the fence
  ventana('frente', 0.7, 2.6, 0.7, 2.6, 5.2, {vidrio: VID, marco: MARCO, nx: 3});
  caja(3.0, 3.9, 0, 2.3, 5.14, 5.2, 'liso', MADERA);
  // roof
  teja(0.33, 6.6, 6.1, 4.8, 8.45, 9.6, 6);
  teja(0.05, 6.6, 6.1, 14.4, 8.45, 9.6, 4);
  caja(0.05, 6.6, 8.38, 8.63, 9.48, 9.72, 'liso', 0x8a5546);
  caja(0.33, 6.6, 5.98, 6.1, 4.8, 4.88, 'liso', 0x5b4036);
  caja(0.05, 6.6, 5.98, 6.1, 14.32, 14.4, 'liso', 0x5b4036);
  hastial(0.06, 6.18, 8.4, 5.0, 9.6, 14.2, BLANCO);
  hastial(6.4, 6.18, 8.4, 5.0, 9.6, 14.2, BLANCO);

  // ---------- lower set-back wing (centre) ----------
  caja(6.4, 8.8, 0, 5.8, 5.6, 12.6, 'liso', CREMA);
  ventana('frente', 6.75, 8.4, 5.08, 5.6, 5.6, {vidrio: VID, marco: MARCO, nx: 3});
  teja(6.42, 8.88, 5.72, 5.25, 7.4, 9.1, 5);
  teja(6.42, 8.88, 5.72, 12.95, 7.4, 9.1, 3);
  caja(6.42, 8.88, 7.33, 7.56, 9.0, 9.2, 'liso', 0x8a5546);
  caja(6.42, 8.88, 5.6, 5.72, 5.25, 5.32, 'liso', 0x5b4036);
  hastial(8.8, 5.78, 7.35, 5.4, 9.1, 12.8, CREMA);
  ventana('der', 9.0, 10.6, 3.9, 5.2, 8.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 9.0, 11.6, 0.3, 2.4, 8.8, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- garage / carport (right, on the street line) ----------
  caja(6.72, 7.0, 0, 3.2, 0.1, 5.6, 'liso', BLANCO);
  caja(11.45, 12.05, 0, 3.2, 0.12, 0.7, 'liso', BLANCO);
  caja(11.8, 12.05, 0, 3.2, 0.7, 5.6, 'liso', BLANCO);
  caja(7.0, 11.45, 2.85, 3.2, 0.15, 0.45, 'liso', BLANCO);
  caja(8.8, 12.05, 0, 3.3, 5.6, 8.25, 'liso', CREMA);
  // dark back of the carport with timber door
  caja(7.0, 11.8, 0, 4.7, 5.5, 5.6, 'liso', SOMBRA);
  caja(7.3, 9.9, 0, 2.4, 5.44, 5.5, 'liso', MADERA);
  ventana('frente', 10.2, 11.5, 1.0, 2.3, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
  // black street gate in two leaves
  reja(7.0, 9.2, 0.08, 2.85, 0.25, 0.14);
  reja(9.25, 11.45, 0.08, 2.85, 0.25, 0.14);
  caja(9.17, 9.28, 0, 2.86, 0.22, 0.32, 'metal', NEGRO);
  caja(7.0, 7.08, 0, 2.86, 0.22, 0.32, 'metal', NEGRO);
  caja(11.37, 11.46, 0, 2.86, 0.22, 0.32, 'metal', NEGRO);
  // garage roof
  teja(6.72, 12.08, 3.2, -0.2, 4.9, 5.6, 6);
  teja(8.88, 12.08, 3.3, 8.28, 4.9, 5.6, 3);
  caja(8.8, 12.08, 4.84, 5.04, 5.5, 5.7, 'liso', 0x8a5546);
  caja(6.72, 12.08, 3.06, 3.2, -0.2, -0.12, 'liso', 0x5b4036);
  caja(6.72, 12.08, 3.06, 3.14, -0.14, 0.2, 'liso', 0x6b4538);
  for (const x of [6.74, 12.04])
    cuad([x,3.15,0.1],[x,3.27,0.1],[x,4.86,5.6],[x,3.15,5.6],'liso',BLANCO);
  cuad([12.04,3.28,5.6],[12.04,4.86,5.6],[12.04,3.34,8.2],[12.04,3.28,8.2],'liso',BLANCO);

  // ---------- entrance porch, left of the garage ----------
  caja(4.3, 4.65, 0, 3.2, 3.0, 3.35, 'liso', BLANCO);
  caja(4.3, 4.5, 0, 3.2, 3.35, 5.2, 'liso', BLANCO);
  caja(4.65, 6.74, 2.85, 3.2, 3.02, 3.3, 'liso', BLANCO);
  reja(4.65, 6.72, 0.08, 2.85, 3.1, 0.14);
  caja(4.65, 6.72, 0, 0.1, 3.08, 3.2, 'concreto', SOMBRA);
  caja(5.0, 6.0, 0, 2.3, 5.14, 5.2, 'liso', MADERA);
  teja(4.1, 6.72, 3.2, 2.93, 4.9, 5.2, 4);
  caja(4.1, 6.72, 3.06, 3.2, 2.93, 3.02, 'liso', 0x5b4036);
  cuad([4.32,3.15,3.0],[4.32,3.24,3.0],[4.32,4.86,5.2],[4.32,3.15,5.2],'liso',BLANCO);

  // ---------- front garden fence ----------
  caja(0.02, 4.3, 0, 1.0, 2.95, 3.15, 'liso', BLANCO);
  caja(0.02, 0.3, 0, 2.9, 2.94, 3.2, 'liso', BLANCO);
  caja(2.1, 2.35, 0, 2.9, 2.94, 3.2, 'liso', BLANCO);
  reja(0.3, 2.1, 1.0, 2.8, 3.03, 0.14);
  reja(2.35, 4.3, 1.0, 2.8, 3.03, 0.14);
  caja(0.02, 0.2, 0, 2.6, 3.15, 5.2, 'liso', BLANCO);

  // ---------- rear low volumes ----------
  caja(0.05, 3.35, 0, 3.2, 14.0, 18.05, 'liso', CREMA);
  caja(3.35, 7.1, 0, 3.2, 14.0, 19.7, 'liso', CREMA);
  caja(6.4, 7.1, 0, 3.2, 12.6, 14.0, 'liso', CREMA);
  caja(7.1, 12.05, 0, 3.2, 12.6, 24.75, 'liso', CREMA);
  caja(8.95, 12.05, 0, 3.2, 12.35, 12.6, 'liso', CREMA);
  techo(0.05, 3.35, 14.0, 18.05, 3.22, 'concreto', 0x8f8a80);
  techo(3.35, 7.1, 14.0, 19.7, 3.22, 'concreto', 0x8f8a80);
  techo(7.1, 12.05, 12.6, 24.75, 3.22, 'concreto', 0x8f8a80);
  caja(7.1, 12.05, 3.2, 3.45, 24.6, 24.75, 'liso', BLANCO);
  caja(11.9, 12.05, 3.2, 3.45, 12.6, 24.6, 'liso', BLANCO);
  caja(3.35, 7.1, 3.2, 3.45, 19.55, 19.7, 'liso', BLANCO);
  caja(0.05, 3.35, 3.2, 3.45, 17.9, 18.05, 'liso', BLANCO);
  caja(0.05, 0.2, 3.2, 3.45, 14.0, 17.9, 'liso', BLANCO);

  // back windows
  ventana('fondo', 0.7, 2.7, 0.9, 2.3, 18.05, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.1, 6.3, 0.2, 2.4, 19.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.8, 9.4, 0.9, 2.3, 24.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.0, 11.5, 0.9, 2.3, 24.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 2.8, 4.2, 5.5, 14.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 3.7, 5.7, 4.2, 5.5, 14.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.0, 8.3, 4.1, 5.2, 12.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.6, 11.3, 0.9, 2.3, 8.25, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 9.5, 11.5, 0.3, 2.4, 12.35, {vidrio: VID, marco: MARCO, nx: 3});
}
