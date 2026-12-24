export const medidas = { ancho: 28.2, fondo: 25.6, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CAFE = 0x624a47, OSC = 0x44322f, PIEDRA = 0x705653, LISO = 0x5b4441;
  const VERDE = 0x76d957, VIDRIO = 0x3b4a50, MARCO = 0x3a302e, GRIS = 0x9b9a94;
  const XL = 0.75, ZF = 25.3;
  // Oblique right facade: x of the wall at depth z
  const R = z => 17.5 + 0.396 * z;

  // Six-sided block between two x functions
  function bloque(z0, z1, fa, fb, y0, y1, mat, col){
    const a0 = fa(z0), a1 = fa(z1), b0 = fb(z0), b1 = fb(z1);
    cuad([a0,y0,z0],[b0,y0,z0],[b0,y1,z0],[a0,y1,z0],mat,col);
    cuad([b0,y0,z0],[b1,y0,z1],[b1,y1,z1],[b0,y1,z0],mat,col);
    cuad([b1,y0,z1],[a1,y0,z1],[a1,y1,z1],[b1,y1,z1],mat,col);
    cuad([a1,y0,z1],[a0,y0,z0],[a0,y1,z0],[a1,y1,z1],mat,col);
    cuad([a0,y1,z0],[b0,y1,z0],[b1,y1,z1],[a1,y1,z1],mat,col);
    cuad([a0,y0,z0],[a1,y0,z1],[b1,y0,z1],[b0,y0,z0],mat,col);
  }
  // Strip attached to the oblique facade, from offset d0 to d1
  const franja = (z0, z1, y0, y1, d0, d1, mat, col) =>
    bloque(z0, z1, z => R(z) + d0, z => R(z) + d1, y0, y1, mat, col);
  function ventLado(z0, z1, y0, y1, n){
    franja(z0, z1, y0, y1, -0.05, 0.06, 'liso', MARCO);
    const w = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const a = z0 + i * w + 0.06, b = z0 + (i + 1) * w - 0.06;
      cuad([R(a)+0.08,y0+0.07,a],[R(b)+0.08,y0+0.07,b],[R(b)+0.08,y1-0.07,b],[R(a)+0.08,y1-0.07,a],'vidrio',VIDRIO);
    }
  }

  // ---------- MASSING ----------
  // Low commercial volume
  bloque(0, 12, () => XL, R, 0, 4.6, 'liso', CAFE);
  // Tall textured block
  caja(XL, 13, 0, 8.8, 8, ZF, 'liso', CAFE);
  // Intermediate block, slightly taller
  caja(13, 16.8, 0, 9.0, 12, ZF, 'liso', CAFE);
  // Right-hand block following the oblique side street
  bloque(12, ZF, () => 16.8, R, 0, 7.7, 'liso', CAFE);

  // ---------- LOW FRONT: fascia, green band, shopfront ----------
  caja(XL, 17.5, 4.05, 5.0, -0.15, 0.25, 'liso', CAFE);
  caja(XL, 17.62, 5.0, 5.12, -0.25, 0.32, 'liso', OSC);
  caja(XL, 17.5, 4.0, 4.1, -0.2, 0.05, 'liso', OSC);
  caja(XL, 17.5, 3.1, 4.0, -0.08, 0.05, 'liso', VERDE);
  caja(XL, 17.5, 0, 0.4, -0.06, 0.05, 'concreto', 0x6d6661);
  const vanos = 5, x0 = 1.1, paso = 3.26;
  for (let i = 0; i < vanos; i++){
    const a = x0 + i * paso + 0.3, b = x0 + (i + 1) * paso - 0.3;
    if (i === 3){
      caja(a - 0.12, b + 0.12, 0, 2.85, -0.07, 0.05, 'liso', OSC);
      ventana('frente', a, b, 0.05, 2.7, -0.08, {vidrio: VIDRIO, marco: 0x8c8f90, nx: 2, ny: 1});
      caja(a - 0.2, b + 0.2, 2.8, 2.95, -0.8, 0.02, 'liso', OSC);
    } else {
      ventana('frente', a, b, 0.5, 2.7, -0.02, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
    }
  }
  for (let i = 0; i <= vanos; i++){
    const c = x0 + i * paso;
    caja(Math.max(XL, c - 0.2), Math.min(17.5, c + 0.2), 0, 3.1, -0.13, 0.05, 'liso', LISO);
  }

  // ---------- LOW VOLUME, OBLIQUE RIGHT SIDE ----------
  franja(0, 12, 4.05, 5.0, -0.3, 0.12, 'liso', CAFE);
  franja(0, 12, 5.0, 5.12, -0.36, 0.22, 'liso', OSC);
  franja(0, 12, 3.1, 4.05, -0.05, 0.07, 'liso', VERDE);
  franja(0, 12, 0, 0.4, -0.05, 0.06, 'concreto', 0x6d6661);
  [0.05, 3.9, 7.7, 11.4].forEach(z => franja(z, z + 0.55, 0, 4.6, -0.05, 0.15, 'liso', LISO));
  [[0.85, 3.65], [4.7, 7.45], [8.5, 11.15]].forEach(([a, b], i) => {
    ventLado(a, b, i === 1 ? 0.05 : 0.6, 2.75, 3);
    // Sloping brown awnings
    const p = [R(a), 3.2, a], q = [R(b), 3.2, b];
    const r = [R(b) + 0.5, 2.45, b], s = [R(a) + 0.5, 2.45, a];
    cuad(p, q, r, s, 'liso', 0x503630);
    cuad(s, r, [r[0], 2.25, b], [s[0], 2.25, a], 'liso', OSC);
  });

  // Round green logo on the side street facade
  function disco(zc, yc, r, d, col){
    const n = 10, pt = t => {
      const z = zc + r * Math.cos(t);
      return [R(z) + d, yc + r * Math.sin(t), z];
    };
    for (let i = 0; i < n; i++){
      const t = i * 2 * Math.PI / n, h = Math.PI / n;
      cuad([R(zc) + d, yc, zc], pt(t), pt(t + h), pt(t + 2 * h), 'liso', col);
    }
  }
  franja(8.7, 10.9, 3.0, 4.9, -0.05, 0.16, 'liso', LISO);
  disco(9.8, 3.95, 0.92, 0.19, VERDE);
  disco(9.8, 3.95, 0.76, 0.22, 0x2d3d2b);
  const hoja = (z, y, dz, dy) => cuad(
    [R(z) + 0.25, y, z],
    [R(z + dz * 0.35) + 0.25, y + dy * 0.7, z + dz * 0.35],
    [R(z + dz) + 0.25, y + dy, z + dz],
    [R(z + dz * 0.8) + 0.25, y + dy * 0.3, z + dz * 0.8], 'liso', VERDE);
  hoja(9.8, 3.6, 0.5, 0.75);
  hoja(9.8, 3.6, -0.5, 0.75);
  hoja(9.8, 3.6, 0.5, -0.25);
  hoja(9.8, 3.6, -0.5, -0.25);

  // ---------- LEFT SIDE, LOW PART ----------
  caja(XL - 0.05, XL + 0.25, 4.05, 5.0, 0, 8, 'liso', CAFE);
  caja(XL - 0.05, XL + 0.32, 5.0, 5.12, 0, 8, 'liso', OSC);
  pano('izq', 0, 8, 3.1, 4.05, XL - 0.03, 'liso', VERDE);

  // ---------- CORRUGATED LOW ROOF ----------
  for (let i = 0; i < 34; i++){
    const a = 1 + i * 0.6, m = a + 0.3, b = a + 0.6;
    const zs = x => Math.max(0.25, (x + 0.35 - 17.5) / 0.396);
    const ze = i < 20 ? 8 : 12;
    const lo = z => 4.62 + z * 0.012, hi = z => lo(z) + 0.19;
    cuad([a,lo(zs(a)),zs(a)],[m,hi(zs(m)),zs(m)],[m,hi(ze),ze],[a,lo(ze),ze],'metal',GRIS);
    cuad([m,hi(zs(m)),zs(m)],[b,lo(zs(b)),zs(b)],[b,lo(ze),ze],[m,hi(ze),ze],'metal',0x85847f);
  }
  // Flashing where the roof meets the taller blocks
  caja(XL, 13, 4.6, 4.98, 7.88, 8.02, 'liso', OSC);
  caja(13, 21.9, 4.6, 4.98, 11.88, 12.02, 'liso', OSC);

  // ---------- TALL BLOCK: rough stone cladding ----------
  caja(XL, 13, 4.98, 8.45, 7.9, 8.02, 'ladrillo', PIEDRA);
  const tonos = [0x7a5f5b, 0x674e4b, 0x735955, 0x604845];
  for (let j = 0; j < 11; j++){
    for (let i = 0; i < 20; i++){
      const k = (i * 7 + j * 11 + i * j * 3) % 10;
      if (k > 5) continue;
      const a = XL + 0.05 + i * 0.6 + (j % 2) * 0.12, y = 5.05 + j * 0.305;
      if (y < 6.6 && a > 2.2 && a < 8.7) continue;
      caja(a, Math.min(12.95, a + 0.5), y, y + 0.24, 7.84 - (k % 3) * 0.02, 7.92, 'liso', tonos[k % 4]);
    }
  }
  // Stepped smooth panel at the foot of the stone wall
  caja(2.8, 8.6, 4.9, 6.5, 7.76, 7.95, 'liso', LISO);
  caja(2.7, 8.7, 6.5, 6.6, 7.72, 7.95, 'liso', OSC);
  caja(8.6, 13, 4.9, 5.35, 7.76, 7.95, 'liso', LISO);

  // Left wall
  pano('izq', 8, ZF, 4.6, 8.45, XL - 0.03, 'ladrillo', PIEDRA);
  for (let i = 0; i < 4; i++){
    const z = 9.6 + i * 4;
    ventana('izq', z, z + 1.6, 6.2, 7.2, XL - 0.03, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }
  // Short return beside the metal roof
  ventana('der', 9.2, 10.7, 5.6, 6.9, 13, {vidrio: VIDRIO, marco: 0xb9b5ae, nx: 2, ny: 2});

  // Parapets and coping of the tall block
  caja(XL, 13.08, 8.45, 9.0, 7.82, 8.1, 'liso', CAFE);
  caja(XL, 13.12, 9.0, 9.13, 7.72, 8.2, 'liso', OSC);
  caja(XL - 0.05, XL + 0.25, 8.45, 9.0, 8, ZF, 'liso', CAFE);
  caja(XL - 0.1, XL + 0.3, 9.0, 9.13, 7.8, ZF, 'liso', OSC);
  caja(12.8, 13.08, 8.45, 9.0, 8, ZF, 'liso', CAFE);
  caja(12.75, 13.12, 9.0, 9.13, 8, ZF, 'liso', OSC);
  caja(XL, 13.08, 8.45, 9.0, ZF - 0.25, ZF + 0.03, 'liso', CAFE);
  caja(XL, 13.12, 9.0, 9.13, ZF - 0.3, ZF + 0.08, 'liso', OSC);
  techo(XL + 0.25, 12.8, 8.1, ZF - 0.25, 8.83, 'concreto', 0x858078);

  // ---------- INTERMEDIATE BLOCK ----------
  caja(13, 16.85, 9.0, 9.25, 11.9, 12.15, 'liso', CAFE);
  caja(13, 16.9, 9.25, 9.38, 11.82, 12.22, 'liso', OSC);
  caja(16.6, 16.85, 9.0, 9.25, 12, ZF, 'liso', CAFE);
  caja(16.55, 16.9, 9.25, 9.38, 12, ZF, 'liso', OSC);
  caja(13, 13.25, 9.0, 9.25, 12, ZF, 'liso', CAFE);
  caja(13, 13.3, 9.25, 9.38, 12, ZF, 'liso', OSC);
  caja(13, 16.85, 9.0, 9.25, ZF - 0.25, ZF, 'liso', CAFE);
  caja(13, 16.9, 9.25, 9.38, ZF - 0.3, ZF + 0.05, 'liso', OSC);
  techo(13.25, 16.6, 12.15, ZF - 0.25, 9.03, 'concreto', 0x858078);
  caja(13, 16.8, 6.75, 6.87, 11.93, 12.02, 'liso', OSC);
  ventana('frente', 14.9, 16.3, 5.75, 6.3, 12, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});

  // ---------- RIGHT BLOCK ----------
  const xr = R(12);
  caja(16.8, xr, 7.7, 8.0, 11.92, 12.2, 'liso', CAFE);
  caja(16.8, xr + 0.08, 8.0, 8.12, 11.84, 12.28, 'liso', OSC);
  franja(12, ZF, 7.7, 8.0, -0.28, 0.05, 'liso', CAFE);
  franja(12, ZF, 8.0, 8.12, -0.34, 0.13, 'liso', OSC);
  caja(16.8, R(ZF) - 0.1, 7.7, 8.0, ZF - 0.25, ZF, 'liso', CAFE);
  caja(16.8, R(ZF) - 0.1, 8.0, 8.12, ZF - 0.3, ZF + 0.05, 'liso', OSC);
  bloque(12.2, ZF - 0.25, () => 16.85, z => R(z) - 0.28, 7.68, 7.73, 'concreto', 0x858078);
  caja(16.8, xr, 6.75, 6.87, 11.93, 12.02, 'liso', OSC);
  ventana('frente', 17.2, 18.5, 5.75, 6.3, 12, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 20.0, 21.1, 5.5, 6.5, 12, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});

  // Side street wall of the right block
  franja(12, ZF, 4.5, 4.65, -0.05, 0.1, 'liso', OSC);
  franja(12, ZF, 0, 0.4, -0.05, 0.06, 'concreto', 0x6d6661);
  for (let i = 0; i < 4; i++){
    const z = 13 + i * 3.1;
    ventLado(z, z + 1.5, 5.4, 6.6, 2);
    if (i !== 2) ventLado(z, z + 1.7, 1.2, 2.7, 2);
  }
  franja(19.1, 21.3, 0, 2.9, -0.05, 0.08, 'metal', 0x4d4845);
  for (let k = 1; k < 7; k++) franja(19.2, 21.2, k * 0.4, k * 0.4 + 0.05, 0.05, 0.11, 'metal', 0x6a6460);

  // ---------- BACK ----------
  caja(XL, R(ZF) - 0.1, 4.5, 4.65, ZF - 0.05, ZF + 0.08, 'liso', OSC);
  for (let i = 0; i < 6; i++){
    const a = 2.4 + i * 4.1;
    ventana('fondo', a, a + 1.6, 5.7, 6.8, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    if (i !== 2) ventana('fondo', a, a + 1.6, 1.4, 2.6, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }
  caja(10.4, 12.6, 0, 2.7, ZF - 0.05, ZF + 0.06, 'metal', 0x4d4845);

  // ---------- ROOFTOP EQUIPMENT ----------
  caja(21.6, 24.6, 7.7, 9.1, 20.5, 23.5, 'liso', CAFE);
  caja(21.5, 24.7, 9.1, 9.22, 20.4, 23.6, 'liso', OSC);
  [[17.6, 13.4], [19.2, 13.6], [17.7, 16.2], [19.5, 16.4]].forEach(([x, z], i) => {
    const h = 8.7 + (i % 2) * 0.2;
    caja(x, x + 1.1, 7.7, h, z, z + 0.9, 'metal', 0xc9c9c4);
    pano('frente', x + 0.15, x + 0.95, 7.95, h - 0.12, z - 0.02, 'liso', 0x6f7371);
  });
  caja(17.6, 20.4, 7.7, 7.95, 15.2, 15.5, 'metal', 0xb5b5b0);
}
