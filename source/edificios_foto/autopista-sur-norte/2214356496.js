export const medidas = { ancho: 18.5, fondo: 37.8, alto: 7.3 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, GRIS = 0x4a4d51, NEGRO = 0x1d1e21, AMARILLO = 0xe0a32a;
  const MURO = 0xb9b8b3, CUBIERTA = 0x9a9fa2, LETRA = 0xf4f4f2, MARCO = 0x2a2c2f;
  const H = 6.45, ZB = 37.5;

  // Oblique outline of the lot
  const zf = x => (x - 4.5) / 14;            // front line
  const xl = z => 4.5 * (1 - z / 37.8);      // left line

  // Box that follows the oblique front line
  function obl(x0, x1, y0, y1, d0, d1, mat, col){
    const a = zf(x0) + d0, b = zf(x1) + d0, c = zf(x1) + d1, d = zf(x0) + d1;
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a],mat,col);
    cuad([x1,y0,c],[x0,y0,d],[x0,y1,d],[x1,y1,c],mat,col);
    cuad([x0,y0,d],[x0,y0,a],[x0,y1,a],[x0,y1,d],mat,col);
    cuad([x1,y0,b],[x1,y0,c],[x1,y1,c],[x1,y1,b],mat,col);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,c],[x0,y1,d],mat,col);
    cuad([x0,y0,d],[x1,y0,c],[x1,y0,b],[x0,y0,a],mat,col);
  }

  // ---------- Main shell: party walls and back ----------
  cuad([4.5,0,0],[xl(ZB),0,ZB],[xl(ZB),H,ZB],[4.5,H,0],'concreto',MURO);
  cuad([18.5,0,1],[18.5,0,ZB],[18.5,H,ZB],[18.5,H,1],'concreto',MURO);
  pano('fondo', xl(ZB), 18.5, 0, H, ZB, 'concreto', MURO);
  // inner faces and caps of the parapets
  cuad([4.7,H,0.2],[xl(ZB)+0.2,H,ZB],[xl(ZB)+0.2,5.7,ZB],[4.7,5.7,0.2],'concreto',MURO);
  cuad([4.5,H,0],[4.7,H,0.2],[xl(ZB)+0.2,H,ZB],[xl(ZB),H,ZB],'concreto',0xcfcecb);
  cuad([18.3,H,1.1],[18.3,H,ZB],[18.3,5.7,ZB],[18.3,5.7,1.1],'concreto',MURO);
  techo(18.3, 18.5, 1.05, ZB, H, 'concreto', 0xcfcecb);
  caja(xl(ZB)+0.05, 18.5, 5.7, H, ZB-0.2, ZB-0.01, 'concreto', MURO);

  // ---------- Low gabled metal roof, hidden behind the parapets ----------
  const N = 12, XC = 11.2, YE = 5.8, YC = 6.35;
  const zk = (x, k) => { const s = zf(x) + 0.2; return s + (ZB - 0.1 - s) * k / N; };
  for (let k = 0; k < N; k++){
    const l0 = zk(4.5, k), l1 = zk(4.5, k + 1), c0 = zk(XC, k), c1 = zk(XC, k + 1);
    const r0 = zk(18.5, k), r1 = zk(18.5, k + 1);
    const col = k % 2 ? CUBIERTA : 0x92979a;
    cuad([xl(l0),YE,l0],[XC,YC,c0],[XC,YC,c1],[xl(l1),YE,l1],'metal',col);
    cuad([XC,YC,c0],[18.5,YE,r0],[18.5,YE,r1],[XC,YC,c1],'metal',col);
    if (k % 2 === 1){
      // translucent skylight strips
      const yAt = x => YC - (YC - YE) * (x - XC) / (18.5 - XC) + 0.04;
      cuad([12.8,yAt(12.8),c0+0.7],[16.4,yAt(16.4),c0+0.7],[16.4,yAt(16.4),c0+1.9],[12.8,yAt(12.8),c0+1.9],'liso',0xd5dcdc);
      const xi = xl(c0 + 0.7);
      const yL = x => YE + (YC - YE) * (x - xi) / (XC - xi) + 0.05;
      cuad([6.4,yL(6.4),c0+0.7],[9.8,yL(9.8),c0+0.7],[9.8,yL(9.8),c0+1.9],[6.4,yL(6.4),c0+1.9],'liso',0xd5dcdc);
    }
  }
  caja(XC-0.2, XC+0.2, YC-0.05, YC+0.06, 1.2, ZB-0.2, 'metal', 0x858a8d);
  for (let i = 0; i < 3; i++) caja(XC-0.4, XC+0.4, YC-0.1, YC+0.4, 9+i*9, 9.8+i*9, 'metal', 0xa8acae);

  // ---------- Left section: white wall with workshop entrance ----------
  obl(4.5, 10, 5.1, 6.65, 0, 0.25, 'liso', BLANCO);
  obl(4.5, 10, 6.65, 6.73, -0.08, 0.3, 'metal', 0xc9cbca);
  obl(4.5, 10, 6.4, 6.47, -0.03, 0.02, 'metal', 0x303236);
  for (let x = 5.6; x < 9.9; x += 1.1)
    cuad([x,5.1,zf(x)-0.015],[x+0.02,5.1,zf(x+0.02)-0.015],[x+0.02,6.4,zf(x+0.02)-0.015],[x,6.4,zf(x)-0.015],'liso',0xcacac7);
  obl(4.5, 10, 4.1, 5.1, -0.06, 0.25, 'liso', GRIS);
  obl(4.5, 4.9, 0, 4.1, 0, 0.25, 'liso', BLANCO);
  obl(8.3, 10, 0, 4.1, 0, 0.25, 'liso', BLANCO);
  obl(8.35, 9.05, 0, 4.1, -0.08, 0.1, 'liso', AMARILLO);
  aviso('frente', 4.72, 5.15, 4.25, 4.95, zf(4.72)-0.085, '1', {fondo: GRIS, tinta: 0xf0f0f0});
  aviso('frente', 6.9, 8.2, 4.3, 4.9, zf(6.9)-0.085, 'Recepción Taller', {fondo: GRIS, tinta: 0xf0f0f0});

  // recessed workshop bay
  const ZR = 8;
  cuad([4.9,0,0.2],[4.9,0,ZR],[4.9,4.1,ZR],[4.9,4.1,0.2],'liso',0xc4c2bb);
  cuad([8.3,0,0.4],[8.3,0,ZR],[8.3,4.1,ZR],[8.3,4.1,0.4],'liso',0xa9a8a3);
  cuad([4.9,4.1,0.1],[8.3,4.1,0.3],[8.3,4.1,ZR],[4.9,4.1,ZR],'metal',0x55585a);
  cuad([4.9,0.02,0.03],[8.3,0.02,0.27],[8.3,0.02,ZR],[4.9,0.02,ZR],'concreto',0x8f9192);
  pano('frente', 4.9, 8.3, 0, 4.1, ZR, 'liso', 0x25272a);
  for (let i = 0; i < 6; i++) caja(4.9, 8.3, 3.92, 4.1, 1+i*1.2, 1.1+i*1.2, 'metal', 0xb4b6b5);
  // rolled-up shutter and its guides
  caja(4.9, 8.3, 3.7, 4.1, 0.35, 0.7, 'metal', 0x6a6d70);
  caja(4.9, 4.98, 0, 3.75, 0.35, 0.47, 'metal', 0x3a3c3f);
  caja(8.22, 8.3, 0, 3.75, 0.4, 0.52, 'metal', 0x3a3c3f);
  // wall ladder seen inside
  caja(4.9, 4.97, 0, 3.9, 3.0, 3.06, 'metal', 0x2c2d2f);
  caja(4.9, 4.97, 0, 3.9, 3.45, 3.51, 'metal', 0x2c2d2f);
  for (let i = 0; i < 11; i++) caja(4.9, 4.95, 0.3+i*0.33, 0.34+i*0.33, 3.0, 3.5, 'metal', 0x2c2d2f);

  // ---------- Right section: black RENAULT fascia ----------
  obl(10, 18.5, 4.1, 6.85, -0.15, 0.3, 'liso', NEGRO);
  obl(10, 18.5, 6.85, 6.9, -0.18, 0.33, 'metal', 0x3a3c40);
  for (let i = 1; i < 6; i++){
    const x = 10 + i * 8.5 / 6;
    cuad([x,4.1,zf(x)-0.162],[x+0.025,4.1,zf(x)-0.162],[x+0.025,6.85,zf(x)-0.162],[x,6.85,zf(x)-0.162],'liso',0x303237);
  }
  for (const y of [4.78, 5.47, 6.16])
    cuad([10,y,zf(10)-0.162],[18.5,y,zf(18.5)-0.162],[18.5,y+0.02,zf(18.5)-0.162],[10,y+0.02,zf(10)-0.162],'liso',0x303237);

  // Sign lettering, drawn on the oblique fascia
  const P = (x, y) => [x, y, zf(x) - 0.185];
  function trazo(xa, ya, xb, yb, t){
    const L = Math.sqrt((xb-xa)*(xb-xa) + (yb-ya)*(yb-ya));
    const nx = -(yb-ya)/L*t/2, ny = (xb-xa)/L*t/2;
    cuad(P(xa+nx,ya+ny),P(xb+nx,yb+ny),P(xb-nx,yb-ny),P(xa-nx,ya-ny),'liso',LETRA);
  }
  function rombo(cx, cy, w, h, w2, h2){
    const o = [[0,h],[w,0],[0,-h],[-w,0]], n = [[0,h2],[w2,0],[0,-h2],[-w2,0]];
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(P(cx+o[i][0],cy+o[i][1]),P(cx+o[j][0],cy+o[j][1]),P(cx+n[j][0],cy+n[j][1]),P(cx+n[i][0],cy+n[i][1]),'liso',LETRA);
    }
  }
  rombo(11.4, 5.5, 0.56, 1.0, 0.43, 0.77);
  rombo(11.4, 5.5, 0.33, 0.59, 0.2, 0.36);

  // strokes in a 0..1 by 0..1 letter cell
  const letras = {
    R: [[0,-0.09,0,1.09],[0,1,0.9,1],[0,0.45,0.9,0.45],[0.95,0.4,0.95,1.05],[0.5,0.45,1,-0.07]],
    E: [[0,-0.09,0,1.09],[0,1,1,1],[0,0.5,0.9,0.5],[0,0,1,0]],
    N: [[0,-0.09,0,1.09],[1,-0.09,1,1.09],[0,1,1,0]],
    A: [[0,-0.07,0.5,1.05],[1,-0.07,0.5,1.05],[0.22,0.3,0.78,0.3]],
    U: [[0,0,0,1.09],[1,0,1,1.09],[-0.12,0,1.12,0]],
    L: [[0,-0.09,0,1.09],[0,0,1,0]],
    T: [[0.5,0,0.5,1],[-0.1,1,1.1,1]]
  };
  const palabra = ['R','E','N','A','U','L','T'];
  for (let i = 0; i < palabra.length; i++){
    const x = 12.62 + i * 0.77;
    for (const s of letras[palabra[i]])
      trazo(x+s[0]*0.46, 5.2+s[1]*0.6, x+s[2]*0.46, 5.2+s[3]*0.6, 0.12);
  }

  // ---------- Showroom glazing, stepped to follow the oblique front ----------
  caja(10, 18.5, 0, 4.1, 1.35, 1.5, 'liso', 0x2b2d30);
  obl(10, 17.6, 0, 0.12, -0.02, 0.3, 'concreto', 0x7d7e7d);
  const G0 = 10.1, GW = 1.5;
  for (let i = 0; i < 5; i++){
    const a = G0 + i * GW, b = a + GW, p = zf(b) + 0.1;
    const puerta = i === 2;
    ventana('frente', a+0.05, b-0.05, 0.12, 2.4, p, {vidrio: 0x39444a, marco: MARCO, grosor: 0.06, nx: puerta ? 2 : 1, ny: 1});
    ventana('frente', a+0.05, b-0.05, 2.4, 4.1, p, {vidrio: i === 0 ? 0x9aa3a4 : 0x465258, marco: MARCO, grosor: 0.06});
    caja(a-0.05, a+0.05, 0, 4.1, zf(a)+0.02, 1.35, 'metal', MARCO);
    if (puerta){
      caja(a+0.64, a+0.68, 0.9, 1.5, p-0.12, p, 'metal', 0xc8cacb);
      caja(a+0.82, a+0.86, 0.9, 1.5, p-0.12, p, 'metal', 0xc8cacb);
    }
  }
  obl(17.55, 18.5, 0, 4.1, 0, 0.35, 'liso', BLANCO);

  // Projecting black blade sign beside the workshop entrance
  caja(10.02, 10.12, 2.85, 4.02, -0.6, 0.45, 'liso', NEGRO);
  aviso('izq', -0.5, 0.3, 3.0, 3.9, 10.0, 'E', {fondo: NEGRO, tinta: LETRA});
  aviso('der', -0.5, 0.3, 3.0, 3.9, 10.14, 'E', {fondo: NEGRO, tinta: LETRA});

  // ---------- Security posts and wires on the parapet ----------
  for (let i = 0; i < 10; i++){
    const x = 4.7 + i * 1.51, y = x < 10 ? 6.7 : 6.87, z = zf(x) + 0.1;
    caja(x, x+0.04, y, y+0.4, z, z+0.04, 'metal', 0x5b5d5f);
  }
  for (const h of [0.2, 0.36]){
    obl(4.7, 9.3, 6.7+h, 6.715+h, 0.11, 0.125, 'metal', 0x4a4c4e);
    obl(10.74, 18.33, 6.87+h, 6.885+h, 0.11, 0.125, 'metal', 0x4a4c4e);
  }

  // ---------- Back facade ----------
  rejilla(1.2, 17.6, 3.9, 5.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4a565c, marco: 0x6b6e70, nx: 3});
  }, {margenX: 0.4, margenY: 0.1});
  pano('fondo', 7.2, 11.2, 0, 3.4, ZB+0.03, 'metal', 0x7c8083);
  for (let i = 1; i < 10; i++) pano('fondo', 7.2, 11.2, i*0.34, i*0.34+0.03, ZB+0.045, 'metal', 0x5f6366);
  pano('fondo', 14, 15, 0, 2.2, ZB+0.03, 'metal', 0x55595c);
}
