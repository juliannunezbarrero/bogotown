export const medidas = { ancho: 20.0, fondo: 38.6, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xa3a097, CONC2 = 0x8b8780, COL = 0x7d6e61, ACERO = 0x3d4043, GRIS = 0x858b90;
  const ORO = 0x8c7048, VID = 0x28323b, OXIDO = 0x74483a, AZUL = 0x6c7985, FROST = 0x858e92;

  // prismatic bar between two points
  function barra(p, q, r, n, mat, color){
    let d = [q[0]-p[0], q[1]-p[1], q[2]-p[2]];
    const L = Math.sqrt(d[0]*d[0] + d[1]*d[1] + d[2]*d[2]);
    d = d.map(c => c / L);
    const ref = Math.abs(d[1]) > 0.9 ? [1,0,0] : [0,1,0];
    let u = [d[1]*ref[2]-d[2]*ref[1], d[2]*ref[0]-d[0]*ref[2], d[0]*ref[1]-d[1]*ref[0]];
    const m = Math.sqrt(u[0]*u[0] + u[1]*u[1] + u[2]*u[2]);
    u = u.map(c => c / m);
    const v = [d[1]*u[2]-d[2]*u[1], d[2]*u[0]-d[0]*u[2], d[0]*u[1]-d[1]*u[0]];
    const pt = (b, k) => {
      const a = (k + 0.5) * 2 * Math.PI / n, c = Math.cos(a) * r, s = Math.sin(a) * r;
      return [b[0]+u[0]*c+v[0]*s, b[1]+u[1]*c+v[1]*s, b[2]+u[2]*c+v[2]*s];
    };
    for (let k = 0; k < n; k++) cuad(pt(p,k), pt(p,k+1), pt(q,k+1), pt(q,k), mat, color);
  }

  // ---------- MASSING ----------
  caja(0, 3.4, 0, 3.3, 1.2, 38.6, 'ladrillo', AZUL);
  caja(3.4, 20, 0, 3.3, 0, 38.6, 'liso', 0x4a4c4e);
  caja(1.0, 19.3, 3.3, 7.1, 0, 26, 'concreto', CONC2);
  cuad([1,3.3,0], [3.4,3.3,0], [3.4,3.3,1.2], [1,3.3,1.2], 'liso', 0x35373a);
  caja(0, 20, 3.3, 6.4, 26, 38.6, 'ladrillo', 0x8d5f49);
  caja(0, 20, 6.4, 6.65, 25.9, 38.6, 'concreto', CONC);
  techo(0.3, 19.7, 26.2, 38.3, 6.67, 'concreto', 0x77756f);

  // ---------- ROOF SLAB ----------
  caja(0, 20, 7.1, 7.85, -0.7, 26, 'concreto', CONC);
  cuad([0,7.09,-0.7], [20,7.09,-0.7], [20,7.09,26], [0,7.09,26], 'concreto', 0x77736c);
  techo(0.35, 19.65, -0.35, 25.7, 7.87, 'concreto', 0x73726d);
  pano('frente', 0, 20, 7.76, 7.85, -0.71, 'concreto', 0x7d7b74);
  for (let i = 1; i < 10; i++) {
    pano('frente', i*2, i*2 + 0.025, 7.1, 7.76, -0.71, 'concreto', 0x77746d);
    pano('frente', i*2 - 0.7, i*2 - 0.5, 7.5, 7.76, -0.708, 'concreto', 0x8e8b83);
  }
  for (let i = 0; i < 3; i++) {
    caja(4 + i*4.5, 6.2 + i*4.5, 7.85, 8.2, 9, 14, 'metal', 0x8f9496);
    techo(4.1 + i*4.5, 6.1 + i*4.5, 9.1, 13.9, 8.22, 'vidrio', 0x6f8590);
  }
  caja(13, 15, 7.85, 8.8, 19, 21, 'metal', 0xa2a5a5);
  caja(5, 6.6, 7.85, 8.7, 19, 20.5, 'metal', 0xa2a5a5);

  // ---------- UPPER FLOOR, MAIN FACADE ----------
  const cols = [1.15, 3.3, 7.37, 11.37, 15.2, 19.1];
  const zc = -0.08, rc = 0.2;
  caja(1.0, 19.3, 3.4, 3.55, -0.12, 0, 'metal', 0x54524e);
  for (const x of cols) barra([x,3.38,zc], [x,7.1,zc], rc, 10, 'concreto', COL);
  for (let b = 0; b < 5; b++) {
    const a = cols[b] + 0.17, c = cols[b+1] - 0.17, n = b === 0 ? 3 : 5;
    const o = {vidrio: VID, marco: ORO, grosor: 0.05, saliente: 0.05, nx: n, ny: 1};
    ventana('frente', a, c, 3.55, 4.05, 0, {vidrio: FROST, marco: ORO, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
    ventana('frente', a, c, 4.05, 5.5, 0, o);
    ventana('frente', a, c, 5.5, 6.1, 0, o);
    ventana('frente', a, c, 6.22, 7.08, 0, {vidrio: 0x3a4853, marco: 0x5d5344, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
    barra([a - 0.05, 6.15, -0.16], [c + 0.05, 6.15, -0.16], 0.09, 8, 'metal', OXIDO);
    // open hopper windows along the bottom row
    const w = (c - a) / n;
    for (let k = 0; k < n; k++) {
      const abierta = b === 2 || (b === 1 && k === 0) || (b === 3 && k < 2) || (b === 4 && k % 2 === 0);
      if (!abierta) continue;
      const x0 = a + k*w + 0.04, x1 = a + (k+1)*w - 0.04;
      cuad([x0,4.02,-0.05], [x1,4.02,-0.05], [x1,3.63,-0.32], [x0,3.63,-0.32], 'liso', b === 2 ? 0xc6cbca : 0x9aa2a4);
    }
  }

  // ---------- UPPER FLOOR, SIDES AND BACK ----------
  for (const lado of ['izq', 'der']) {
    const p = lado === 'izq' ? 1.0 : 19.3;
    const xc = lado === 'izq' ? 0.97 : 19.33;
    for (let i = 0; i <= 6; i++) {
      const z = 0.25 + i * 4.25;
      if (i > 0) barra([xc,3.3,z], [xc,7.1,z], 0.2, 8, 'concreto', COL);
      if (i < 4) {
        const o = {vidrio: VID, marco: ORO, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1};
        ventana(lado, z + 0.22, z + 4.03, 3.55, 4.05, p, {vidrio: FROST, marco: ORO, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1});
        ventana(lado, z + 0.22, z + 4.03, 4.05, 6.1, p, {vidrio: VID, marco: ORO, grosor: 0.05, saliente: 0.05, nx: 5, ny: 2});
        ventana(lado, z + 0.22, z + 4.03, 6.22, 7.08, p, o);
      }
    }
  }
  rejilla(1, 19, 0.7, 6.1, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 2) ventana('fondo', a0, a1, 0.02, 2.5, 38.6, {vidrio: VID, marco: ACERO, nx: 2, ny: 1});
    else ventana('fondo', a0, a1, y0 + 0.4, y1, 38.6, {vidrio: VID, marco: 0x5d5344, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.2});
  pano('fondo', 0, 20, 3.2, 3.4, 38.6, 'concreto', CONC);

  // ---------- STEEL AWNING ----------
  caja(1.2, 20, 3.2, 3.42, -1.45, 0, 'metal', ACERO);
  cuad([1.2,3.19,-1.45], [20,3.19,-1.45], [20,3.19,0], [1.2,3.19,0], 'metal', 0x26282a);
  caja(1.2, 20, 3.38, 3.45, -1.48, -1.38, 'metal', 0x5d6165);
  for (let i = 0; i < 13; i++) {
    const x = 1.6 + i * 1.5;
    pano('frente', x, x + 0.04, 3.2, 3.38, -1.46, 'metal', 0x25272a);
  }
  for (let i = 0; i < 9; i++) caja(3.9 + i*1.9, 4.0 + i*1.9, 3.08, 3.2, -0.75, -0.65, 'liso', 0xffd48a);

  // diagonal struts from the rusted tube down to the awning edge
  const sup = [3.6, 6.9, 10.05, 13.1, 16.2];
  const pies = [[-0.55, -0.35], [-0.05, 0.12], [0.1, 0.95], [0.35, 1.55], [0.4, 1.7]];
  for (let i = 0; i < 5; i++) for (const dx of pies[i])
    barra([sup[i],6.12,-0.2], [sup[i] + dx,3.4,-1.36], 0.045, 6, 'metal', i > 2 ? 0x50565c : GRIS);

  // ---------- GROUND FLOOR ----------
  const gx = [3.4, 7.37, 11.37, 15.2, 20];
  for (let i = 0; i < 4; i++)
    ventana('frente', gx[i] + 0.03, gx[i+1] - 0.03, 0.05, 3.12, 0, {vidrio: 0x20272b, marco: 0x2b2d2f, nx: 4, ny: 1});
  // glazed terrace screen under the awning
  const postes = [3.45, 6.75, 10.05, 13.35, 16.65, 19.93];
  for (const x of postes) caja(x - 0.05, x + 0.05, 0, 3.2, -1.3, -1.2, 'metal', 0x303336);
  caja(2.2, 2.32, 0, 3.2, -1.31, -1.19, 'metal', 0x4b4f53);
  for (let i = 0; i < 5; i++) {
    const a = postes[i] + 0.05, c = postes[i+1] - 0.05;
    caja(a, c, 0, 0.35, -1.29, -1.21, 'liso', 0x3b3a37);
    ventana('frente', a, c, 0.35, 2.65, -1.25, {vidrio: 0x2d373b, marco: 0x303336, grosor: 0.04, saliente: 0.03, nx: 3, ny: 1});
    pano('fondo', a, c, 0.35, 2.65, -1.24, 'vidrio', 0x2d373b);
  }
  for (const x of [3.45, 19.93])
    cuad([x,0,-1.25], [x,0,0], [x,2.65,0], [x,2.65,-1.25], 'vidrio', 0x39464b);

  // recessed left end: blue brick, white lettered panel, entrance
  caja(0.25, 2.15, 0.5, 2.75, 1.12, 1.2, 'liso', 0xc3cace);
  aviso('frente', 0.35, 2.05, 1.15, 1.95, 1.11, 'Bagatelle', {fondo: 0xc3cace, tinta: 0x25282a});
  aviso('frente', 0.8, 1.4, 2.2, 2.6, 1.1, '93A-45', {fondo: 0x25241c, tinta: 0xf0d23c});
  ventana('frente', 2.3, 3.3, 0.02, 2.5, 1.2, {vidrio: 0x27302f, marco: 0x34302b, nx: 2, ny: 1});
  // left side ground floor
  for (let i = 0; i < 4; i++)
    ventana('izq', 5 + i*5, 7.2 + i*5, 1.9, 2.8, 0, {vidrio: VID, marco: ACERO, nx: 3, ny: 1});

  // ---------- "Bagatelle" metal script on the awning ----------
  const B = [[[0,0],[.08,.65],[.3,.6],[.28,.42],[.06,.34],[.32,.26],[.3,.05],[0,0]]];
  const A = [[[.28,.3],[.05,.25],[.03,.02],[.25,.06],[.28,.3],[.33,0]]];
  const G = [[[.28,.3],[.05,.25],[.05,.03],[.27,.05],[.28,.3],[.22,-.25],[.05,-.2]]];
  const T = [[[.12,.6],[.1,.02],[.28,.02]], [[0,.38],[.27,.42]]];
  const E = [[[.04,.15],[.28,.2],[.2,.32],[.06,.25],[.05,.02],[.3,.05]]];
  const Ll = [[[.05,.65],[.05,.02],[.2,.02]]];
  let lx = 15.15;
  for (const [letra, ancho] of [[B,.42],[A,.37],[G,.37],[A,.37],[T,.33],[E,.35],[Ll,.25],[Ll,.25],[E,.35]]) {
    for (const trazo of letra) for (let k = 0; k < trazo.length - 1; k++)
      barra([lx + trazo[k][0], 3.43 + trazo[k][1], -1.455], [lx + trazo[k+1][0], 3.43 + trazo[k+1][1], -1.455], 0.032, 4, 'metal', 0xc9d2cb);
    lx += ancho;
  }

  // ---------- ROOFTOP GYM SIGN ----------
  const SG = 0x3b3c41, zs = -0.42;
  caja(6.8, 11.9, 7.85, 9.1, -0.4, -0.15, 'metal', SG);
  for (const x of [7.2, 9.35, 11.5]) barra([x,8.9,-0.15], [x,7.86,0.9], 0.04, 4, 'metal', 0x66696c);
  aviso('frente', 8.2, 9.88, 8.55, 8.93, zs, 'SPINNING', {fondo: SG, tinta: 0xc9cbd0});
  aviso('frente', 8.2, 9.88, 8.15, 8.55, zs, 'CENTER', {fondo: SG, tinta: 0xf4f4f4});
  aviso('frente', 9.95, 11.55, 8.12, 8.88, zs, 'GYM', {fondo: SG, tinta: 0xe5cf45});
  const logo = (pts, color) => {
    const q = pts.map(p => [7.25 + p[0]*0.88, 8.05 + p[1]*0.92, zs]);
    cuad(q[0], q[1], q[2], q[3], 'liso', color);
  };
  logo([[1,1],[.28,.72],[.28,.56],[.94,.83]], 0xd3d5d9);
  logo([[.28,.72],[.42,.72],[.42,.46],[.28,.46]], 0xd3d5d9);
  logo([[.28,.58],[.92,.58],[.82,.46],[.28,.46]], 0xd3d5d9);
  logo([[.92,.42],[.66,.42],[0,0],[.22,.02]], 0xe0c93c);
  logo([[0,0],[.68,.08],[.86,.24],[.2,.14]], 0xe0c93c);
}
