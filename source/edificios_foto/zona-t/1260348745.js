export const medidas = { ancho: 10, fondo: 13.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdad4, W2 = 0xc9c8c3, G = 0x8d8d8a, DK = 0x25272a, AL = 0xb9bcbd;
  const F = 0.3, R = 0.55; // facade planes: left body / right body

  // ---------- main volumes (L-shaped lot) ----------
  caja(0.1, 10, 0, 6.6, 1.5, 7.85, 'liso', W2);
  caja(4.65, 10, 0, 6.2, 7.85, 13.55, 'liso', W2);
  // upper floor, over the recessed shopfronts
  caja(0.1, 7.1, 2.85, 6.6, F, 1.5, 'liso', W);
  caja(7.1, 10, 2.85, 6.6, R, 1.5, 'liso', W);

  // ---------- parapets and roof ----------
  caja(0.1, 7.1, 6.6, 7.3, F, F + 0.25, 'liso', W);
  caja(0.1, 7.1, 7.3, 7.4, F - 0.06, F + 0.3, 'concreto', 0xb5b3ad);
  caja(0.1, 7.1, 6.88, 6.94, F - 0.05, F, 'liso', W2);
  caja(7.1, 10, 6.6, 6.98, R, R + 0.25, 'liso', W);
  caja(7.1, 10, 6.98, 7.08, R - 0.06, R + 0.3, 'concreto', 0xb5b3ad);
  caja(0.1, 0.25, 6.6, 7.0, F + 0.25, 7.85, 'concreto', 0xb3b1ab);
  caja(9.85, 10, 6.6, 7.0, R + 0.25, 7.85, 'concreto', 0xb3b1ab);
  caja(0.25, 9.85, 6.6, 6.75, 7.7, 7.85, 'concreto', 0xb3b1ab);
  inclinado(0.25, 9.85, 6.95, 0.8, 6.68, 7.7, 'metal', 0x92969a);
  caja(0.25, 9.85, 6.6, 6.95, 0.72, 0.8, 'concreto', 0xa5a39d);
  for (let i = 1; i < 12; i++) {
    const x = 0.25 + i * 0.8;
    inclinado(x - 0.03, x + 0.03, 6.98, 0.8, 6.71, 7.7, 'metal', 0x777b7e);
  }
  // rear roof
  techo(4.65, 10, 7.85, 13.55, 6.22, 'concreto', 0x85847f);
  caja(4.65, 4.8, 6.2, 6.5, 7.85, 13.55, 'concreto', 0xb3b1ab);
  caja(9.85, 10, 6.2, 6.5, 7.85, 13.55, 'concreto', 0xb3b1ab);
  caja(4.8, 9.85, 6.2, 6.5, 13.4, 13.55, 'concreto', 0xb3b1ab);
  caja(7.6, 8.8, 6.2, 7.1, 10, 11.2, 'liso', 0x2f3437);

  // ---------- ground floor piers ----------
  caja(0.1, 0.4, 0, 2.85, F, 1.5, 'liso', W);
  caja(2.62, 2.78, 0, 2.85, F + 0.1, F + 0.3, 'liso', W);
  caja(4.2, 4.6, 0, 2.85, F, 1.5, 'liso', W);
  caja(5.75, 7.1, 0, 2.85, F, 1.5, 'liso', W);
  caja(7.1, 7.3, 0, 2.85, R, 1.5, 'liso', W);
  caja(9.3, 10, 0, 2.85, R, 1.5, 'liso', W);
  caja(9.3, 10, 0, 0.3, R - 0.03, R, 'concreto', G);
  caja(5.75, 7.1, 0, 0.25, F - 0.03, F, 'concreto', G);

  // ---------- drugstore, recessed ----------
  caja(0.4, 4.2, 0, 0.12, F + 0.05, 1.5, 'concreto', 0x9b9993);
  pano('frente', 0.4, 4.2, 0.12, 2.85, 1.48, 'liso', DK);
  caja(0.4, 4.2, 2.55, 2.85, F + 0.1, F + 0.4, 'metal', 0x6d7072);
  caja(0.4, 1.05, 0.12, 2.3, 1.15, 1.48, 'liso', 0xb52a2c);
  aviso('frente', 0.45, 1.0, 1.75, 2.2, 1.13, 'Coca-Cola', {fondo: 0xc3232a, tinta: 0xffffff});
  ventana('frente', 1.1, 2.6, 0.12, 2.5, 1.44, {vidrio: 0x34383a, marco: 0x6d5a4c, nx: 2, ny: 1});
  ventana('frente', 2.8, 4.15, 0.95, 2.5, 1.44, {vidrio: 0x50555a, marco: AL, nx: 2, ny: 3});
  caja(2.8, 4.15, 0.12, 0.95, 1.05, 1.48, 'liso', 0xd9d9d6);
  aviso('frente', 2.9, 3.5, 0.3, 0.8, 1.03, 'Scott', {fondo: 0xf0eeee, tinta: 0xc62a35});
  aviso('frente', 3.55, 4.1, 0.3, 0.8, 1.03, 'Familia', {fondo: 0xf0eeee, tinta: 0x2456a5});

  // ---------- upstairs entrance ----------
  caja(4.6, 5.75, 0, 0.15, F + 0.05, 1.5, 'concreto', 0x9b9993);
  pano('frente', 4.6, 5.75, 0.15, 2.85, 1.48, 'liso', 0xaaaba9);
  caja(4.72, 5.62, 0.15, 2.35, 1.4, 1.48, 'metal', 0x81878a);
  ventana('frente', 4.85, 5.5, 1.2, 2.2, 1.4, {vidrio: 0x4c5559, marco: 0x9da2a4, grosor: 0.05, nx: 1, ny: 2});
  // poster of services beside the door
  caja(5.82, 7.02, 0.65, 2.75, F - 0.05, F, 'liso', 0xf0b51e);
  aviso('frente', 5.85, 6.99, 2.35, 2.72, F - 0.07, 'BORDADOS', {fondo: 0x26262a, tinta: 0xf6c62b});
  aviso('frente', 5.85, 6.99, 1.95, 2.32, F - 0.07, 'ESTAMPADOS', {fondo: 0xf3bd22, tinta: 0x222222});
  aviso('frente', 5.85, 6.99, 1.6, 1.9, F - 0.07, 'SUBLIMACION', {fondo: 0xf3bd22, tinta: 0xc02c26});
  aviso('frente', 5.85, 6.99, 1.25, 1.55, F - 0.07, 'IMPRESIONES', {fondo: 0xf3bd22, tinta: 0xc02c26});
  aviso('frente', 5.85, 6.99, 0.7, 1.1, F - 0.07, '315 236 8074', {fondo: 0x2b67b0, tinta: 0xffffff});

  // ---------- print shop entrance ----------
  caja(7.3, 9.3, 0, 0.12, R + 0.05, 1.5, 'concreto', 0x9b9993);
  pano('frente', 7.3, 9.3, 0.12, 2.85, 1.48, 'liso', DK);
  caja(7.3, 9.3, 2.55, 2.85, R + 0.1, R + 0.4, 'metal', 0x6d7072);
  ventana('frente', 7.35, 8.3, 0.12, 2.5, 1.44, {vidrio: 0x343a3c, marco: 0x55595b, nx: 1, ny: 2});
  ventana('frente', 8.35, 9.25, 0.12, 2.5, 1.44, {vidrio: 0x454c4e, marco: 0x55595b, nx: 1, ny: 1});
  aviso('frente', 7.45, 8.2, 0.5, 1.2, 1.36, 'COPIAS', {fondo: 0xe5be2b, tinta: 0x222222});
  caja(9.4, 9.88, 0.5, 1.8, R - 0.04, R, 'liso', 0xc79ab4);
  aviso('frente', 9.42, 9.86, 1.35, 1.75, R - 0.06, 'PLOTTER', {fondo: 0xd5aac2, tinta: 0x613253});
  // projecting tricolour FOTOCOPIAS sign
  caja(9.3, 9.37, 1.9, 2.75, R - 0.42, R, 'liso', 0xe8bd24);
  caja(9.3, 9.37, 1.3, 1.9, R - 0.42, R, 'liso', 0x24479a);
  caja(9.3, 9.37, 0.75, 1.3, R - 0.42, R, 'liso', 0xb92a2d);
  aviso('der', R - 0.4, R - 0.02, 2.1, 2.5, 9.39, 'FOTO', {fondo: 0xe8bd24, tinta: 0x222222});
  aviso('der', R - 0.4, R - 0.02, 1.4, 1.8, 9.39, 'COPIAS', {fondo: 0x24479a, tinta: 0xffffff});

  // ---------- drugstore sign band ----------
  caja(0.12, 7.2, 2.8, 3.58, F - 0.28, F, 'liso', 0x1d4fa0);
  aviso('frente', 0.95, 5.3, 3.12, 3.56, F - 0.3, 'Drogueria Famisalud', {fondo: 0x1f58ae, tinta: 0x7fc241});
  aviso('frente', 0.95, 3.0, 2.82, 3.12, F - 0.3, 'Mini Market', {fondo: 0x1f58ae, tinta: 0xf2df2e});
  aviso('frente', 3.1, 6.4, 2.82, 3.12, F - 0.3, '314 513 8442 / 314 834 8415', {fondo: 0x1a4690, tinta: 0xffffff});
  // yellow lightning logo and green cross
  const zs = F - 0.31;
  cuad([0.55, 3.5, zs], [0.72, 3.5, zs], [0.6, 3.2, zs], [0.42, 3.2, zs], 'liso', 0xf2df2e);
  cuad([0.55, 3.24, zs], [0.72, 3.24, zs], [0.5, 2.88, zs], [0.45, 2.88, zs], 'liso', 0xf2df2e);
  pano('frente', 6.7, 6.84, 2.98, 3.42, zs, 'liso', 0x7fc241);
  pano('frente', 6.55, 6.99, 3.13, 3.27, zs - 0.005, 'liso', 0x7fc241);

  // ---------- red print shop sign, right body ----------
  caja(7.22, 9.95, 2.75, 3.5, R - 0.25, R, 'liso', 0xb5262a);
  aviso('frente', 7.75, 9.92, 3.1, 3.47, R - 0.27, 'CENTRO DE', {fondo: 0xc02a2c, tinta: 0xffffff});
  aviso('frente', 7.75, 9.92, 2.78, 3.1, R - 0.27, 'IMPRESIONES.com', {fondo: 0x2a2022, tinta: 0xffffff});

  // ---------- upper windows ----------
  ventana('frente', 0.4, 4.15, 3.62, 5.3, F, {vidrio: 0x98a196, marco: AL, nx: 2, ny: 1, saliente: 0.08});
  // curtain folds
  for (let i = 0; i < 15; i++) {
    const x = 0.62 + i * 0.225;
    if (Math.abs(x - 2.275) > 0.1) pano('frente', x, x + 0.06, 3.72, 5.2, F - 0.03, 'vidrio', 0xb8bdaf);
  }
  ventana('frente', 0.4, 2.27, 5.3, 5.62, F, {vidrio: 0xa58b5b, marco: AL, saliente: 0.08});
  ventana('frente', 2.27, 4.15, 5.3, 5.62, F, {vidrio: 0x304f91, marco: AL, saliente: 0.08});
  caja(0.3, 4.25, 5.62, 5.7, F - 0.12, F, 'concreto', 0xbab8b2);

  ventana('frente', 4.65, 6.9, 3.62, 5.62, F, {vidrio: 0x6d7a80, marco: AL, nx: 3, ny: 1});
  // advertising panels over the second window
  caja(4.8, 6.85, 3.62, 5.02, F - 0.2, F, 'liso', 0x8fc5cb);
  aviso('frente', 4.85, 6.8, 4.45, 4.95, F - 0.22, 'Bajamos', {fondo: 0x9bd0d4, tinta: 0x673a8e});
  aviso('frente', 4.85, 6.8, 3.98, 4.45, F - 0.22, 'tu ritmo', {fondo: 0x9bd0d4, tinta: 0xc83579});
  pano('frente', 4.85, 6.8, 3.67, 3.98, F - 0.22, 'liso', 0xd9b8cf);
  caja(4.8, 6.85, 5.08, 5.5, F - 0.12, F, 'liso', 0xe4e0dc);
  aviso('frente', 4.83, 6.82, 5.1, 5.48, F - 0.14, '315 236 8074', {fondo: 0xe9e5e1, tinta: 0xb92c30});
  // blue blade sign
  caja(4.35, 4.5, 3.6, 5.15, F - 0.6, F, 'liso', 0x1c4b80);
  aviso('izq', F - 0.57, F - 0.03, 4.45, 5.05, 4.33, 'FAMI', {fondo: 0x205c96, tinta: 0x9ed4e6});
  aviso('izq', F - 0.57, F - 0.03, 3.75, 4.35, 4.33, 'SALUD', {fondo: 0x205c96, tinta: 0x9ed4e6});
  aviso('der', F - 0.57, F - 0.03, 3.9, 4.9, 4.52, 'DROGAS', {fondo: 0x205c96, tinta: 0x9ed4e6});

  ventana('frente', 7.5, 9.6, 3.6, 5.2, R, {vidrio: 0x4d585b, marco: AL, nx: 2, ny: 1});
  ventana('frente', 7.5, 9.6, 5.2, 5.6, R, {vidrio: 0x68777b, marco: AL, nx: 2, ny: 1});
  caja(7.42, 9.68, 5.6, 5.67, R - 0.1, R, 'concreto', 0xbab8b2);

  // ---------- big red sign at the top ----------
  caja(1.2, 6.95, 6.0, 6.76, F - 0.25, F, 'liso', 0xb8272b);
  aviso('frente', 2.1, 6.4, 6.04, 6.72, F - 0.27, 'Centro de impresiones', {fondo: 0xc52b2f, tinta: 0xffffff});
  aviso('frente', 6.42, 6.92, 6.2, 6.56, F - 0.27, '.com', {fondo: 0xc52b2f, tinta: 0xffffff});
  const cx = 1.67, cy = 6.38, zl = F - 0.27;
  const cols = [0xe5a52b, 0xd9472b, 0x8b3d8d, 0x2e64ad, 0x38a3b5, 0x65ad45];
  const pt = (k, r, z) => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), z];
  for (let i = 0; i < 6; i++) {
    cuad([cx, cy, zl], pt(i * 2, 0.33, zl), pt(i * 2 + 1, 0.33, zl), pt(i * 2 + 2, 0.33, zl), 'liso', cols[i]);
    cuad([cx, cy, zl - 0.01], pt(i * 2, 0.12, zl - 0.01), pt(i * 2 + 1, 0.12, zl - 0.01), pt(i * 2 + 2, 0.12, zl - 0.01), 'liso', 0x292d5b);
  }

  // joint between both bodies and downpipe
  caja(7.12, 7.2, 3.58, 6.6, R - 0.08, R, 'metal', 0xa9aaa8);

  // ---------- back and inner courtyard ----------
  rejilla(4.9, 9.8, 0.5, 6.0, 3, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && y0 < 2) {
      caja(a0 + 0.3, a1 - 0.3, 0, 2.2, 13.55, 13.6, 'metal', 0x6f7476);
    } else {
      ventana('fondo', a0 + 0.2, a1 - 0.2, y0 + 0.7, y0 + 2.1, 13.55, {vidrio: 0x56646a, marco: AL, nx: 2, ny: 1});
    }
  }, {margenX: 0.1, margenY: 0.1});
  ventana('fondo', 0.8, 2.2, 3.9, 5.3, 7.85, {vidrio: 0x56646a, marco: AL, nx: 2});
  ventana('fondo', 2.7, 4.1, 3.9, 5.3, 7.85, {vidrio: 0x56646a, marco: AL, nx: 2});
  ventana('fondo', 0.8, 2.2, 1.0, 2.3, 7.85, {vidrio: 0x56646a, marco: AL, nx: 2});
  caja(2.9, 3.8, 0, 2.15, 7.85, 7.9, 'metal', 0x6f7476);
  ventana('izq', 9.0, 10.6, 3.9, 5.3, 4.65, {vidrio: 0x56646a, marco: AL, nx: 2});
  ventana('izq', 11.4, 12.8, 3.9, 5.3, 4.65, {vidrio: 0x56646a, marco: AL, nx: 2});
  ventana('izq', 9.0, 10.6, 1.0, 2.3, 4.65, {vidrio: 0x56646a, marco: AL, nx: 2});
}
