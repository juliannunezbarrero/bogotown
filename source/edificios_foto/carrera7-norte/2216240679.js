export const medidas = { ancho: 17.0, fondo: 29.3, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d5ca, SUCIO = 0xc2bdb0, ROJO = 0x8a4638, MADERA = 0x5e3329;
  const PIEDRA = 0xb8a67c, VID = 0x2b3236, OSCURO = 0x35302c;
  const TEJAS = [0x8d8078, 0xa1958b, 0x756860, 0x94705c, 0xaca298, 0x83766e];
  const PIEDRAS = [0xc4b288, 0xab976c, 0xb9a47a, 0xcdbd96, 0xa08e68];

  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  // tiled slope: A-B is the eave, D-C the ridge
  function faldon(A, B, C, D, cols, filas){
    for (let r = 0; r < filas; r++){
      const t0 = r/filas, t1 = (r+1)/filas;
      const a = mix(A, D, t0), b = mix(B, C, t0), c = mix(B, C, t1), d = mix(A, D, t1);
      a[1] += 0.06; b[1] += 0.06;
      for (let i = 0; i < cols; i++){
        const k = (i*7 + r*11 + ((i*i + r*3) % 5)) % TEJAS.length;
        cuad(mix(a, b, i/cols), mix(a, b, (i+1)/cols), mix(d, c, (i+1)/cols), mix(d, c, i/cols), 'concreto', TEJAS[k]);
      }
    }
  }
  // roof abutting or gabled at its left end, hipped at its right end
  function techoMedio(x0, x1, z0, z1, y, h, run){
    const zm = (z0+z1)/2, xr = x1-run, Y = y+h, e = 0.02;
    caja(x0, x1, y-0.2, y, z0, z1, 'liso', ROJO);
    const nx = Math.round((x1-x0)/0.36), nz = Math.round((z1-z0)/0.45);
    faldon([x0,y,z0], [x1,y,z0], [xr,Y,zm], [x0,Y,zm], nx, 8);
    faldon([x0,y,z1], [x1,y,z1], [xr,Y,zm], [x0,Y,zm], nx, 5);
    faldon([x1,y,z0], [x1,y,z1], [xr,Y,zm+e], [xr,Y,zm-e], nz, 7);
    cuad([x0,y,z0], [x0,y,z1], [x0,Y,zm+e], [x0,Y,zm-e], 'liso', BLANCO);
    caja(x0, xr+0.08, Y-0.06, Y+0.1, zm-0.1, zm+0.1, 'concreto', 0x8a776b);
  }
  function reja(a0, a1, y0, y1, z){
    const n = Math.max(3, Math.round((a1-a0)/0.16));
    for (let i = 1; i < n; i++){
      const x = a0 + (a1-a0)*i/n;
      caja(x-0.012, x+0.012, y0, y1, z-0.07, z, 'metal', 0x2d2b29);
    }
    for (let j = 0; j < 3; j++){
      const y = y0 + (y1-y0)*(0.1+0.4*j);
      caja(a0, a1, y-0.015, y+0.015, z-0.075, z, 'metal', 0x2d2b29);
    }
  }

  // ---------- three-storey white tower ----------
  caja(0.4, 3.6, 0, 8.75, 0, 6.5, 'liso', BLANCO);
  pano('frente', 0.4, 3.6, 0, 0.35, -0.012, 'concreto', SUCIO);
  pano('izq', 0, 6.5, 0, 0.35, 0.388, 'concreto', SUCIO);
  caja(0, 4.0, 8.7, 8.9, -0.5, 7.0, 'liso', ROJO);
  {
    const y = 8.9, Y = 9.8, e = 0.02;
    faldon([0,y,-0.5], [4,y,-0.5], [2+e,Y,1.5], [2-e,Y,1.5], 11, 6);
    faldon([0,y,7], [4,y,7], [2+e,Y,5], [2-e,Y,5], 11, 5);
    faldon([0,y,-0.5], [0,y,7], [2,Y,5], [2,Y,1.5], 20, 6);
    faldon([4,y,-0.5], [4,y,7], [2,Y,5], [2,Y,1.5], 20, 6);
    caja(1.9, 2.1, Y-0.06, Y+0.1, 1.4, 5.1, 'concreto', 0x8a776b);
  }
  // paired narrow windows with timber shutters
  const pares = [[7.3, 8.4], [4.1, 5.8]];
  for (const [y0, y1] of pares){
    ventana('frente', 1.15, 1.62, y0, y1, 0, {vidrio: VID, marco: MADERA, ny: 2});
    ventana('frente', 1.78, 2.27, y0, y1, 0, {vidrio: VID, marco: MADERA, ny: 2});
    caja(1.99, 2.25, y0+0.04, y1-0.04, -0.08, 0, 'liso', 0x6d4034);
    caja(1.1, 2.32, y0-0.08, y0, -0.09, 0, 'concreto', SUCIO);
  }
  ventana('frente', 1.2, 2.25, 1.0, 2.7, 0, {vidrio: VID, marco: 0x3a302b, nx: 3, ny: 3});
  reja(1.2, 2.25, 1.0, 2.7, -0.02);
  caja(1.12, 2.33, 0.92, 1.0, -0.1, 0, 'concreto', SUCIO);
  for (const [y0, y1] of [[1.0, 2.5], [4.2, 5.7], [7.3, 8.4]]){
    ventana('izq', 2.6, 3.8, y0, y1, 0.4, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }
  ventana('fondo', 1.4, 2.5, 7.3, 8.4, 6.5, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 1.4, 2.5, 4.4, 5.6, 6.5, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- two-storey main body ----------
  caja(3.6, 8.8, 0, 5.55, 2.5, 14.5, 'liso', BLANCO);
  techoMedio(3.6, 9.3, 2.0, 15.0, 5.7, 1.6, 3.0);
  // upper windows
  ventana('frente', 3.72, 4.62, 3.75, 4.9, 2.5, {vidrio: VID, marco: MADERA, nx: 2});
  caja(3.76, 4.14, 3.8, 4.85, 2.42, 2.5, 'liso', 0x6d4034);
  ventana('frente', 5.9, 7.6, 3.68, 4.8, 2.5, {vidrio: VID, marco: MADERA, nx: 4});
  caja(5.95, 6.32, 3.73, 4.75, 2.42, 2.5, 'liso', 0x6d4034);
  caja(6.78, 7.16, 3.73, 4.75, 2.42, 2.5, 'liso', 0x744538);
  caja(5.83, 7.67, 3.6, 3.68, 2.4, 2.5, 'concreto', SUCIO);
  caja(7.2, 7.23, 4.87, 5.5, 2.46, 2.5, 'liso', 0x5b5148);
  // band between the storeys
  caja(3.6, 8.8, 2.55, 2.75, 2.3, 2.5, 'concreto', 0x8f8778);
  // ground floor: door and recess-dark timber frame
  ventana('frente', 3.75, 4.7, 0.02, 2.3, 2.5, {vidrio: VID, marco: 0x4a2c24, nx: 2, ny: 3, grosor: 0.09});
  caja(3.84, 4.61, 0.02, 0.8, 2.43, 2.5, 'liso', MADERA);
  ventana('frente', 4.95, 5.75, 0.8, 2.2, 2.5, {vidrio: VID, marco: OSCURO, nx: 2, ny: 2});

  // ---------- single-storey stone-fronted volume ----------
  caja(8.8, 11.5, 0, 2.6, 2.5, 9.0, 'liso', BLANCO);
  techoMedio(8.8, 12.0, 2.05, 9.5, 2.78, 1.05, 2.6);
  // yellow stone facing, running under the upper floor
  caja(6.0, 11.5, 0, 2.56, 2.42, 2.5, 'concreto', PIEDRA);
  const piedras = (x0, x1, y0, y1, nx, ny) => {
    const w = (x1-x0)/nx, h = (y1-y0)/ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const d = (j % 2) * w * 0.25;
      const a = x0 + i*w + 0.02 + (i > 0 ? d : 0);
      const b = x0 + (i+1)*w - 0.02 + (i < nx-1 ? d : 0);
      pano('frente', a, b, y0+j*h+0.015, y0+(j+1)*h-0.015, 2.405, 'concreto', PIEDRAS[(i*3 + j*7 + i*j) % 5]);
    }
  };
  piedras(10.1, 11.5, 0, 2.54, 4, 11);
  piedras(6.0, 6.88, 0, 2.54, 3, 11);
  piedras(6.95, 10.05, 0, 0.6, 9, 3);
  ventana('frente', 6.95, 7.9, 0.7, 2.25, 2.42, {vidrio: VID, marco: OSCURO, nx: 2, ny: 2});
  reja(6.95, 7.9, 0.7, 2.25, 2.4);
  ventana('frente', 8.05, 10.0, 0.7, 2.25, 2.42, {vidrio: VID, marco: OSCURO, nx: 4, ny: 2});
  reja(8.05, 10.0, 0.7, 2.25, 2.4);
  caja(6.9, 10.05, 0.62, 0.7, 2.32, 2.42, 'concreto', SUCIO);
  // stone returns around the right corner
  for (let j = 0; j < 11; j++){
    const h = 2.54/11;
    pano('der', 2.42, 2.95 + (j % 2)*0.2, j*h+0.015, (j+1)*h-0.015, 11.512, 'concreto', PIEDRAS[(j*3) % 5]);
  }
  ventana('der', 4.6, 6.2, 0.9, 2.2, 11.5, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 9.4, 10.8, 0.9, 2.2, 9.0, {vidrio: VID, marco: MADERA, nx: 2});

  // right side of the main body
  ventana('der', 4.6, 5.8, 4.1, 5.1, 8.8, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('der', 7.6, 8.8, 4.1, 5.1, 8.8, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('der', 11.0, 12.4, 3.75, 4.9, 8.8, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('der', 10.6, 12.6, 0.8, 2.2, 8.8, {vidrio: VID, marco: MADERA, nx: 3});
  // rear upper windows
  ventana('fondo', 4.4, 5.6, 4.1, 5.1, 14.5, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 6.8, 8.0, 4.1, 5.1, 14.5, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- low lean-to behind the tower ----------
  caja(0.4, 3.6, 0, 2.6, 6.5, 14.5, 'liso', BLANCO);
  caja(0, 3.6, 2.55, 2.75, 6.5, 14.9, 'liso', ROJO);
  faldon([0,2.75,6.5], [0,2.75,14.9], [3.6,3.7,14.9], [3.6,3.7,6.5], 20, 6);
  cuad([0,2.75,14.9], [3.6,2.75,14.9], [3.6,3.7,14.9], [0.02,2.77,14.9], 'liso', BLANCO);
  ventana('izq', 8.0, 9.4, 0.9, 2.2, 0.4, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 11.2, 12.6, 0.9, 2.2, 0.4, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 8.6, 9.8, 4.1, 5.1, 3.6, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 11.6, 12.8, 4.1, 5.1, 3.6, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- single-storey rear wing, filling the wide back of the lot ----------
  caja(3.6, 11.5, 0, 2.7, 14.5, 15.3, 'liso', BLANCO); // link to the main body
  caja(3.6, 16.5, 0, 2.6, 15.3, 28.5, 'liso', BLANCO);
  techoMedio(3.6, 17.0, 15.05, 28.95, 2.78, 2.0, 5.0);
  // front of the part that sticks out to the right
  ventana('frente', 12.6, 14.0, 0.9, 2.2, 15.3, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('frente', 14.7, 16.1, 0.9, 2.2, 15.3, {vidrio: VID, marco: MADERA, nx: 2});
  for (let i = 0; i < 4; i++){
    const x = 4.6 + i*3.1;
    ventana('fondo', x, x+1.4, 0.9, 2.2, 28.5, {vidrio: VID, marco: MADERA, nx: 2});
    const z = 16.6 + i*3.1;
    ventana('der', z, z+1.4, 0.9, 2.2, 16.5, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('izq', z, z+1.4, 0.9, 2.2, 3.6, {vidrio: VID, marco: MADERA, nx: 2});
  }
}
