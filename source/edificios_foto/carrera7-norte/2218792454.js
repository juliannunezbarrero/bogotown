export const medidas = { ancho: 19.6, fondo: 14.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694d, BR2 = 0x96583f, TEJA = 0xa8583f, TEJA2 = 0xc0745a;
  const CREMA = 0xcdbf94, VERDE = 0x25382f, BLANCO = 0xdedcd4, ESTUCO = 0x9a8e74;
  const CONC = 0xa39c8e, NEGRO = 0x24262a, VID = 0x5c6a70;

  // Clay tile slope: a->b is the eave, d->c the ridge (d above a); ribs run up the slope
  const tejado = (a, b, c, d) => {
    cuad(a, b, c, d, 'liso', TEJA);
    const L = Math.hypot(b[0]-a[0], b[1]-a[1], b[2]-a[2]);
    const u = [0,1,2].map(k => (b[k]-a[k]) / L);
    const dot = q => (q[0]-a[0])*u[0] + (q[1]-a[1])*u[1] + (q[2]-a[2])*u[2];
    const sd = dot(d), sc = dot(c);
    const H = [0,1,2].map(k => d[k]-a[k]-u[k]*sd);
    const n = Math.floor(L / 0.25), w = L / n;
    for (let i = 0; i < n; i++) {
      const pt = (s, up, top) => {
        let f = 0;
        if (top) {
          f = 1;
          if (sd > 0.01) f = Math.min(f, s / sd);
          if (sc < L - 0.01) f = Math.min(f, (L - s) / (L - sc));
          f = Math.max(0.02, f);
        }
        return [a[0]+u[0]*s+H[0]*f, a[1]+u[1]*s+H[1]*f+up, a[2]+u[2]*s+H[2]*f];
      };
      const s0 = (i+0.2)*w, s1 = (i+0.5)*w, s2 = (i+0.8)*w;
      cuad(pt(s0,0.01,0), pt(s1,0.07,0), pt(s1,0.07,1), pt(s0,0.01,1), 'liso', TEJA2);
      cuad(pt(s1,0.07,0), pt(s2,0.01,0), pt(s2,0.01,1), pt(s1,0.07,1), 'liso', TEJA);
    }
  };

  // Painted lettering on a front-facing wall
  const graf = (x0, x1, y0, y1, z, borde, fondo, tinta, n) => {
    const w = (x1 - x0) / n, g = 0.06;
    for (let i = 0; i < n; i++) {
      const j = ((i*37+11) % 5) * 0.045, k = ((i*23+7) % 4) * 0.05;
      const a = x0 + i*w + g, b = x0 + (i+1)*w - g*0.4, lo = y0 + k + g, hi = y1 - j - g;
      cuad([a-g,lo-g,z],[b+g,lo+j-g,z],[b+g-k*0.5,hi+g,z],[a-g+j*0.5,hi-k+g,z],'liso',borde);
      cuad([a,lo,z-0.008],[b,lo+j,z-0.008],[b-k*0.5,hi,z-0.008],[a+j*0.5,hi-k,z-0.008],'liso',fondo);
      const m = (a+b)/2, h = hi-lo;
      cuad([m-0.05,lo+h*0.18,z-0.014],[m+0.03,lo+h*0.18,z-0.014],[m+0.09,lo+h*0.5,z-0.014],[m,lo+h*0.5,z-0.014],'liso',tinta);
      cuad([m-w*0.2,lo+h*0.62,z-0.014],[m+w*0.2,lo+h*0.66,z-0.014],[m+w*0.18,lo+h*0.73,z-0.014],[m-w*0.2,lo+h*0.7,z-0.014],'liso',tinta);
    }
  };

  // Low slabs joining the garden wall to the house
  caja(5.55, 15, 0, 0.1, 4.55, 5.7, 'concreto', 0x858075);
  caja(5.55, 6, 0, 0.1, 5, 10.4, 'concreto', 0x858075);
  caja(0.15, 6, 0, 0.1, 9.65, 10.4, 'concreto', 0x858075);

  // ---------- Right volume: brick gable flush with the street ----------
  const RX = 19.42;
  const yr = x => 5.05 + (x - 14.75) * 0.332;
  caja(15, RX, 0, 5.1, 0, 14.8, 'ladrillo', BR);
  for (const z of [0, 14.8])
    cuad([15,5.1,z],[RX,5.1,z],[RX,yr(RX),z],[15,yr(15),z],'ladrillo',BR);
  cuad([RX,5.1,0],[RX,5.1,14.8],[RX,yr(RX),14.8],[RX,yr(RX),0],'concreto',ESTUCO);
  pano('der', 0, 14.8, 3.1, 5.1, RX+0.01, 'concreto', ESTUCO);
  tejado([14.75,yr(14.75),0],[14.75,yr(14.75),14.8],[RX,yr(RX),14.8],[RX,yr(RX),0]);
  caja(RX-0.14, RX+0.03, 6.45, 6.72, 0, 14.8, 'concreto', 0x6f5a49);
  // White sloping fascia
  cuad([14.8,yr(14.8)-0.32,-0.04],[RX,yr(RX)-0.32,-0.04],[RX,yr(RX)+0.03,-0.04],[14.8,yr(14.8)+0.03,-0.04],'liso',BLANCO);
  cuad([14.8,yr(14.8)+0.03,-0.04],[RX,yr(RX)+0.03,-0.04],[RX,yr(RX)+0.03,0.06],[14.8,yr(14.8)+0.03,0.06],'liso',TEJA);
  cuad([14.8,yr(14.8)-0.32,-0.04],[RX,yr(RX)-0.32,-0.04],[RX,yr(RX)-0.32,0],[14.8,yr(14.8)-0.32,0],'liso',BLANCO);
  // Street-front windows
  ventana('frente', 16.45, 18.05, 3.2, 4.1, 0, {vidrio: 0x4b5352, marco: BLANCO, nx: 5, ny: 2});
  caja(16.38, 18.12, 3.1, 3.2, -0.08, 0.02, 'concreto', 0xb98a70);
  ventana('frente', 18.3, 18.85, 4.7, 5.25, 0, {vidrio: 0x333a3b, marco: 0x5a4538, nx: 3, ny: 2});
  graf(15.15, 19.25, 0.4, 2.25, -0.01, 0x79bdd2, 0xaaa7a2, 0x34363a, 4);
  // Three barred windows facing the garden, with cream band
  for (const [a, b] of [[0.4,1.5],[1.8,2.95],[3.25,4.2]]) {
    ventana('izq', a, b, 2.7, 3.6, 15, {vidrio: 0x3d4547, marco: 0x3a352f, nx: 6, ny: 2});
    caja(14.93, 15.02, 2.6, 2.7, a-0.05, b+0.05, 'ladrillo', BR2);
  }
  caja(14.95, 15.02, 3.82, 4.02, 0, 4.5, 'liso', CREMA);
  caja(14.8, 15.02, 4.92, 5.06, 0, 14.8, 'liso', 0x4a3a30);
  // Small triangular dormer
  cuad([15.5,5.28,1.25],[15.5,5.28,2.55],[15.5,5.95,1.92],[15.5,5.95,1.88],'liso',0x2b2622);
  cuad([15.35,5.2,1.1],[15.35,6.02,1.9],[17.65,6.02,1.9],[15.5,5.28,1.1],'liso',TEJA2);
  cuad([15.35,5.2,2.7],[15.35,6.02,1.9],[17.65,6.02,1.9],[15.5,5.28,2.7],'liso',TEJA);
  // Right side and back details
  ventana('der', 2.4, 3.5, 0.6, 1.5, RX, {vidrio: 0x33383a, marco: 0x4b4a46, nx: 6, ny: 1});
  ventana('der', 7, 8.6, 1, 2.2, RX, {vidrio: VID, marco: 0x4b4a46, nx: 3, ny: 1});
  ventana('fondo', 16.3, 18, 3.1, 4.2, 14.8, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});

  // ---------- Central single-storey volume with hipped roof ----------
  caja(9.5, 15, 0, 3.7, 5.3, 14.8, 'ladrillo', BR);
  caja(10.8, 14.3, 0, 3.5, 4.88, 5.3, 'ladrillo', BR);
  ventana('frente', 10.85, 14.25, 1.1, 3.45, 4.88, {vidrio: 0x59615e, marco: VERDE, nx: 5, ny: 1});
  ventana('izq', 4.92, 5.27, 1.1, 3.45, 10.8, {vidrio: 0x59615e, marco: VERDE});
  ventana('der', 4.92, 5.27, 1.1, 3.45, 14.3, {vidrio: 0x59615e, marco: VERDE});
  ventana('frente', 9.7, 10.65, 0.1, 3.3, 5.3, {vidrio: 0x3b4442, marco: VERDE, nx: 2, ny: 3});
  caja(9.55, 14.98, 3.48, 3.7, 4.78, 5.32, 'liso', CREMA);
  tejado([9.5,3.7,4.6],[15,3.7,4.6],[12.27,5.2,7.4],[12.23,5.2,7.4]);
  tejado([9.5,3.7,14.8],[9.5,3.7,4.6],[12.25,5.2,7.4],[12.25,5.2,14.8]);
  tejado([15,3.7,4.6],[15,3.7,14.8],[12.25,5.2,14.8],[12.25,5.2,7.4]);
  cuad([9.5,3.7,14.8],[15,3.7,14.8],[12.27,5.2,14.8],[12.23,5.2,14.8],'ladrillo',BR);
  caja(12.15, 12.35, 5.12, 5.28, 7.35, 14.8, 'liso', TEJA2);
  cuad([9.5,3.77,4.6],[9.66,3.77,4.6],[12.33,5.28,7.4],[12.17,5.28,7.4],'liso',TEJA2);
  cuad([14.84,3.77,4.6],[15,3.77,4.6],[12.33,5.28,7.4],[12.17,5.28,7.4],'liso',TEJA2);
  ventana('fondo', 10.2, 11.8, 1, 2.6, 14.8, {vidrio: VID, marco: VERDE, nx: 3, ny: 1});
  ventana('fondo', 12.7, 14.3, 0.1, 2.6, 14.8, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});

  // ---------- Two-storey volume with steep roof ----------
  caja(5.9, 7.3, 0, 5.1, 5.05, 14.8, 'ladrillo', BR);
  caja(7.3, 9.5, 0, 6.1, 5.6, 14.8, 'ladrillo', BR);
  for (const z of [5.05, 14.8])
    cuad([5.9,5.09,z],[7.3,5.09,z],[7.3,6.125,z],[5.9,5.105,z],'ladrillo',BR);
  for (const z of [5.6, 14.8])
    cuad([7.3,6.09,z],[9.5,6.09,z],[9.5,6.25,z],[8.5,7,z],'ladrillo',BR);
  cuad([7.3,5.1,5.05],[7.3,5.1,5.6],[7.3,6.125,5.6],[7.3,6.125,5.05],'ladrillo',BR2);
  cuad([9.5,6.1,5.6],[9.5,6.1,14.8],[9.5,6.25,14.8],[9.5,6.25,5.6],'ladrillo',BR);
  tejado([5.55,4.85,14.8],[5.55,4.85,4.75],[8.5,7,4.75],[8.5,7,14.8]);
  tejado([9.7,6.1,4.75],[9.7,6.1,14.8],[8.5,7,14.8],[8.5,7,4.75]);
  caja(8.4, 8.6, 6.93, 7.09, 4.75, 14.8, 'liso', TEJA2);
  // Cream verge boards
  cuad([5.55,4.67,4.74],[8.5,6.82,4.74],[8.5,7,4.74],[5.55,4.85,4.74],'liso',CREMA);
  cuad([8.5,6.82,4.74],[9.7,5.92,4.74],[9.7,6.1,4.74],[8.5,7,4.74],'liso',CREMA);
  // Projecting green-framed upper window
  caja(7.3, 9.3, 3.85, 5.75, 5.05, 5.6, 'liso', VERDE);
  ventana('frente', 7.36, 9.26, 4.05, 5.7, 5.05, {vidrio: 0x77858a, marco: VERDE, nx: 4, ny: 2});
  ventana('der', 5.1, 5.56, 4.05, 5.7, 9.3, {vidrio: 0x77858a, marco: VERDE, nx: 1, ny: 2});
  for (let i = 0; i < 5; i++)
    caja(7.45+i*0.42, 7.55+i*0.42, 3.7, 3.86, 5.12, 5.62, 'liso', 0x33271f);
  ventana('frente', 7.7, 9.1, 0.1, 2.9, 5.6, {vidrio: 0x3b4442, marco: VERDE, nx: 2, ny: 3});
  ventana('izq', 6.8, 8.3, 2.9, 4.2, 5.9, {vidrio: VID, marco: VERDE, nx: 3, ny: 1});
  rejilla(6.2, 9.3, 0.8, 5.4, 2, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 14.8, {vidrio: VID, marco: VERDE, nx: 2, ny: 1}), {margenX: 0.2, margenY: 0.45});

  // ---------- Left wing with cream bay window ----------
  caja(0.15, 5.9, 0, 4.64, 10.3, 14.8, 'ladrillo', BR);
  for (const x of [0.15, 5.9])
    cuad([x,4.63,10.3],[x,4.63,14.8],[x,6,12.52],[x,6,12.48],'ladrillo',BR);
  tejado([0.1,4.35,9.7],[5.9,4.35,9.7],[5.9,6,12.5],[0.1,6,12.5]);
  tejado([5.9,4.62,14.84],[0.1,4.62,14.84],[0.1,6,12.5],[5.9,6,12.5]);
  caja(0.1, 5.9, 5.93, 6.09, 12.4, 12.6, 'liso', TEJA2);
  caja(2.4, 5.4, 2.45, 4.42, 9.9, 10.3, 'liso', CREMA);
  ventana('frente', 2.55, 5.3, 2.9, 4.15, 9.9, {vidrio: 0x8b979b, marco: VERDE, nx: 4, ny: 1});
  ventana('der', 9.93, 10.27, 2.9, 4.15, 5.4, {vidrio: 0x8b979b, marco: VERDE});
  ventana('izq', 9.93, 10.27, 2.9, 4.15, 2.4, {vidrio: 0x8b979b, marco: VERDE});
  ventana('frente', 0.6, 1.8, 2.9, 4, 10.3, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 0.9, 2.3, 2.9, 4, 14.8, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
  ventana('fondo', 3.4, 4.8, 2.9, 4, 14.8, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
  ventana('fondo', 2.2, 4.2, 0.1, 2.3, 14.8, {vidrio: VID, marco: VERDE, nx: 3, ny: 1});
  // Brick chimneys
  for (const [x, h] of [[1.0, 6.95], [3.3, 7.25]]) {
    caja(x, x+0.55, 4.6, h, 12.7, 13.25, 'ladrillo', BR);
    caja(x-0.05, x+0.6, h, h+0.08, 12.65, 13.3, 'concreto', CONC);
  }

  // ---------- Brick garden wall, kept on the cadastral outline ----------
  const HM = 2.3;
  caja(5.53, 15, 0, HM, 4.55, 4.75, 'ladrillo', BR);
  caja(5.53, 15, HM, HM+0.08, 4.52, 4.78, 'ladrillo', BR2);
  caja(5.53, 5.73, 0, HM, 4.75, 9.85, 'ladrillo', BR);
  caja(5.51, 5.76, HM, HM+0.08, 4.78, 9.85, 'ladrillo', BR2);
  caja(2.2, 5.53, 0, HM, 9.65, 9.85, 'ladrillo', BR);
  caja(2.2, 5.53, HM, HM+0.08, 9.62, 9.88, 'ladrillo', BR2);
  caja(0.15, 0.95, 0, HM, 9.65, 9.85, 'ladrillo', BR);
  caja(0.15, 2.2, HM, HM+0.08, 9.62, 9.88, 'concreto', CONC);
  caja(0.15, 0.35, 0, HM, 9.85, 10.3, 'ladrillo', BR);
  // Concrete posts
  for (const x of [8.65, 11.55]) caja(x, x+0.26, 0, HM+0.14, 4.51, 4.78, 'concreto', CONC);
  // Recessed black metal entrance gate
  caja(0.95, 2.2, 0, HM, 9.76, 9.82, 'metal', NEGRO);
  for (let i = 0; i < 9; i++)
    caja(1.0+i*0.14, 1.04+i*0.14, 0.05, HM-0.05, 9.72, 9.77, 'metal', 0x3a3d40);
  // Meter box and letter slot
  caja(2.65, 3.1, 1.05, 1.85, 9.61, 9.67, 'liso', BLANCO);
  rejilla(2.68, 3.07, 1.1, 1.8, 2, 3, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, 9.605, 'liso', 0x77756e), {margenX: 0.02, margenY: 0.03});
  pano('frente', 2.3, 2.55, 0.95, 1.08, 9.64, 'metal', NEGRO);
  // Green street plate
  pano('frente', 11.95, 12.35, 1.98, 2.2, 4.535, 'liso', 0x2f6b55);
  pano('frente', 12.0, 12.28, 2.08, 2.12, 4.53, 'liso', BLANCO);

  // Graffiti along the garden wall
  graf(5.75, 8.5, 0.4, 1.95, 4.54, 0x4fa3b5, 0xc9c9c6, 0x5c8fb0, 4);
  graf(9.05, 11.4, 0.55, 1.75, 4.54, 0x24262e, 0xb4b1b0, 0x24262e, 5);
  graf(9.0, 10.7, 0.12, 0.48, 4.54, 0xc3bd83, BR, 0xc3bd83, 5);
  graf(11.95, 13.1, 1.08, 1.88, 4.54, 0x8d8a87, 0x303136, 0x77757a, 3);
  graf(11.9, 13.1, 0.2, 1.0, 4.54, 0x8d8a87, 0x303136, 0x77757a, 4);
  graf(13.2, 13.95, 0.45, 1.9, 4.54, 0x35373b, 0x8f8a88, 0x303136, 2);
  graf(14.05, 14.85, 0.35, 1.95, 4.54, 0x79b843, 0xc765a8, 0x4a2142, 2);
}
