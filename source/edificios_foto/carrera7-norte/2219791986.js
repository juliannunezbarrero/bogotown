export const medidas = { ancho: 21.7, fondo: 29.0, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x50555b, GRIS_OSC = 0x3d4146, BLANCO = 0xd3d6dc, JUNTA = 0xb2b6bd;
  const VID = 0x20282d, ACERO = 0xa9afb3, MURO = 0x8d9092, ROJO = 0xb3262b;
  const MADERA = 0xb38d62, REJA = 0x737b84;
  const X0 = 0.2, X1 = 21.1, ZF = 1.2, ZB = 21.9, HR = 8.2, HP = 8.7, HT = 9.2;
  const AX = 11.3, AZ = 28.6;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, HR, ZF, ZB, 'concreto', MURO);
  // Oblique rear volume following the lot
  cuad([X0,0,ZB], [AX,0,AZ], [AX,HP,AZ], [X0,HP,ZB], 'concreto', MURO);
  cuad([AX,0,AZ], [X1,0,ZB], [X1,HP,ZB], [AX,HP,AZ], 'concreto', MURO);
  cuad([X0,HR,ZB], [AX,HR,AZ], [X1,HR,ZB], [AX,HR,ZB], 'concreto', 0x7c7f80);

  // Rear openings, on the oblique walls
  const trasera = (ax, az, bx, bz) => {
    const dx = bx - ax, dz = bz - az, len = Math.sqrt(dx*dx + dz*dz);
    const nx = -dz/len, nz = dx/len;
    const q = (s0, s1, y0, y1, o, mat, col) => {
      const P = (s, y) => [ax + dx*s/len + nx*o, y, az + dz*s/len + nz*o];
      cuad(P(s0,y0), P(s1,y0), P(s1,y1), P(s0,y1), mat, col);
    };
    for (let i = 0; i < 4; i++) {
      const s = 1.4 + i*2.7;
      q(s - 0.08, s + 1.88, 4.92, 6.38, 0.02, 'metal', GRIS_OSC);
      q(s, s + 0.86, 5, 6.3, 0.04, 'vidrio', VID);
      q(s + 0.94, s + 1.8, 5, 6.3, 0.04, 'vidrio', VID);
    }
    q(4.4, 6.8, 0, 2.6, 0.03, 'metal', 0x666d73);
  };
  trasera(X0, ZB, AX, AZ);
  trasera(AX, AZ, X1, ZB);

  // Side parapets and copings
  caja(X0, X0 + 0.25, HR, HP, ZF, ZB, 'concreto', MURO);
  caja(X1 - 0.25, X1, HR, HP, ZF, ZB, 'concreto', MURO);
  caja(X0, X0 + 0.3, HP, HP + 0.06, ZF, ZB, 'metal', GRIS);
  caja(X1 - 0.3, X1, HP, HP + 0.06, ZF, ZB, 'metal', GRIS);

  // Low pitched metal roof behind the parapet
  const zr0 = 2.4, zr1 = 21.4, zm = 11.9, rx0 = 0.6, rx1 = 20.7, yr = 8.95;
  inclinado(rx0, rx1, HR + 0.03, zr0, yr, zm, 'metal', 0x8f9699);
  inclinado(rx0, rx1, yr, zm, HR + 0.03, zr1, 'metal', 0x8f9699);
  for (const x of [rx0, rx1]) {
    cuad([x,HR,zr0], [x,HR,zr1], [x,yr,zm], [x,HR+0.03,zr0], 'metal', 0x7b8285);
  }
  for (let i = 0; i < 4; i++) {
    const x = 3 + i*4.6, k = (yr - HR - 0.03)/(zm - zr0);
    const h = z => HR + 0.06 + k*(z - zr0);
    inclinado(x, x + 1.1, h(4), 4, h(10.5), 10.5, 'vidrio', 0x9fb0b5);
  }
  caja(4.5, 6.3, HR, 9.1, 22.1, 23.3, 'metal', 0xa7abab);
  caja(14.5, 16.3, HR, 9.1, 22.1, 23.3, 'metal', 0xa7abab);

  // ---------- Dark grey portal frame ----------
  caja(X0, 1.0, 0, 8.4, 0, ZF, 'liso', GRIS);
  caja(20.3, X1, 0, 8.4, 0, ZF, 'liso', GRIS);
  caja(X0, X1, 8.4, HT, 0, 1.5, 'liso', GRIS);
  caja(X0, X1, HT, HT + 0.04, 0, 1.5, 'metal', 0x63686e);
  pano('izq', ZF, 2.2, 0, HP, X0 - 0.01, 'liso', GRIS);
  pano('der', ZF, 2.2, 0, HP, X1 + 0.01, 'liso', GRIS);

  // ---------- White fascia ----------
  const YB = 6.45;
  caja(1.0, 20.3, YB, 8.4, 0.35, ZF, 'liso', BLANCO);
  for (let i = 1; i < 10; i++) {
    const x = 1.0 + i*1.93;
    pano('frente', x - 0.01, x + 0.01, YB, 8.4, 0.343, 'liso', JUNTA);
  }
  pano('frente', 1.0, 20.3, YB + 0.12, YB + 0.14, 0.342, 'liso', JUNTA);
  pano('frente', 1.0, 20.3, 8.33, 8.4, 0.341, 'liso', 0x8c9096);

  // ---------- Raised lettering ----------
  const ZL = 0.22, ZW = 0.36;
  const prisma = (pts, col, lado, zf) => {
    const f = zf === undefined ? ZL : zf;
    cuad([pts[0][0],pts[0][1],f], [pts[1][0],pts[1][1],f], [pts[2][0],pts[2][1],f], [pts[3][0],pts[3][1],f], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0],a[1],f], [b[0],b[1],f], [b[0],b[1],ZW], [a[0],a[1],ZW], 'liso', lado);
    }
  };
  const LY = 7.05, LH = 0.8, ROJO2 = 0x8c1c21;
  const letra = (x, w) => {
    const pt = (u, v) => [x + u*w, LY + v*LH];
    const poli = (a, b, c, d) => prisma([pt(...a), pt(...b), pt(...c), pt(...d)], ROJO, ROJO2);
    const rect = (u0, u1, v0, v1) => poli([u0,v0], [u1,v0], [u1,v1], [u0,v1]);
    const arco = (cu, ru, ri, vi, t0, t1, n) => {
      for (let i = 0; i < n; i++) {
        const a = t0 + (t1 - t0)*i/n, b = t0 + (t1 - t0)*(i + 1)/n;
        const o = t => [cu + ru*Math.cos(t), 0.5 + 0.5*Math.sin(t)];
        const e = t => [cu + ri*Math.cos(t), 0.5 + vi*Math.sin(t)];
        poli(o(a), o(b), e(b), e(a));
      }
    };
    return { poli, rect, arco };
  };
  // H
  let l = letra(3.4, 1.16);
  l.rect(0.1, 0.34, 0.2, 0.8); l.rect(0.66, 0.9, 0.2, 0.8);
  l.rect(0.34, 0.66, 0.4, 0.6);
  for (const u of [0, 0.56]) { l.rect(u, u + 0.44, 0, 0.2); l.rect(u, u + 0.44, 0.8, 1); }
  // O
  l = letra(4.63, 1.06);
  l.arco(0.5, 0.5, 0.25, 0.29, 0, Math.PI*2, 18);
  // N
  l = letra(5.76, 1.16);
  l.rect(0.1, 0.27, 0.2, 0.8); l.rect(0.73, 0.9, 0.2, 0.8);
  l.rect(0, 0.38, 0, 0.2); l.rect(0, 0.36, 0.8, 1); l.rect(0.6, 1, 0.8, 1);
  l.poli([0.27,0.8], [0.36,1], [0.9,0], [0.66,0]);
  l.rect(0.73, 0.9, 0, 0.2);
  // D
  l = letra(6.98, 1.02);
  l.rect(0.1, 0.34, 0.2, 0.8); l.rect(0, 0.5, 0, 0.2); l.rect(0, 0.5, 0.8, 1);
  l.arco(0.5, 0.5, 0.24, 0.3, -Math.PI/2, Math.PI/2, 10);
  // A
  l = letra(8.03, 1.17);
  l.poli([0.08,0.18], [0.27,0.18], [0.53,0.82], [0.38,1]);
  l.poli([0.66,0.18], [0.93,0.18], [0.63,1], [0.38,1]);
  l.rect(0.3, 0.7, 0.28, 0.43);
  l.rect(0, 0.38, 0, 0.18); l.rect(0.56, 1, 0, 0.18);

  // Honda emblem: rounded trapezoidal ring with flared H
  const PL = 0xe4e7ea, PL2 = 0x6d737a, cx = 2.62, cy = 7.45;
  const ext = [[-0.42,-0.5],[0.42,-0.5],[0.52,-0.38],[0.58,0.34],[0.46,0.5],[-0.46,0.5],[-0.58,0.34],[-0.52,-0.38]];
  const inn = [[-0.36,-0.42],[0.36,-0.42],[0.43,-0.33],[0.49,0.31],[0.4,0.42],[-0.4,0.42],[-0.49,0.31],[-0.43,-0.33]];
  const E = p => [cx + p[0], cy + p[1]];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    prisma([E(ext[i]), E(ext[j]), E(inn[j]), E(inn[i])], PL, PL2);
  }
  for (const s of [-1, 1]) {
    prisma([E([s*0.31,-0.43]), E([s*0.15,-0.43]), E([s*0.2,0.43]), E([s*0.38,0.43])], PL, PL2);
    prisma([E([s*0.15,-0.43]), E([s*0.1,-0.43]), E([s*0.13,-0.14]), E([s*0.17,-0.1])], PL, PL2);
  }
  prisma([E([-0.17,-0.15]), E([0.17,-0.15]), E([0.19,0.05]), E([-0.19,0.05])], PL, PL2);

  // ---------- Double-height showroom glazing ----------
  const G0 = 1.0, G1 = 16.45, ZG = 1.16;
  caja(1.0, 17.7, 0, 0.16, 0.1, ZF, 'concreto', 0xb5b6b4);
  caja(G0, 9.0, 0.16, 0.45, 1.05, ZF, 'liso', 0xb9bdc0);
  caja(11.85, G1, 0.16, 0.45, 1.05, ZF, 'liso', 0xb9bdc0);
  const cortes = [G0, 2.75, 4.5, 6.75, 9.0, 11.85, 14.2, G1];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1], y0 = i === 4 ? 0.16 : 0.45;
    pano('frente', a, b, y0, YB, ZG, 'vidrio', VID);
    if (i > 0) {
      const g = i === 1 ? 0.012 : 0.025;
      caja(a - g, a + g, y0, YB, 1.09, ZF, 'metal', ACERO);
      if (i > 1) for (const y of [1.6, 3.5, 4.9]) {
        caja(a - 0.13, a + 0.13, y - 0.02, y + 0.02, 1.06, ZF, 'metal', 0xc3c8ca);
      }
    }
  }
  caja(G0, G1, YB - 0.1, YB, 1.06, ZF, 'metal', GRIS_OSC);
  // Transom and automatic sliding door
  caja(6.75, 14.2, 2.7, 2.8, 1.04, ZF, 'metal', 0xc5cacc);
  caja(9.0, 11.85, 0.16, 0.24, 1.07, ZF, 'metal', ACERO);
  for (const x of [9.7, 10.42, 11.15]) caja(x - 0.02, x + 0.02, 0.24, 2.7, 1.1, ZF, 'metal', 0x8e9599);
  for (const x of [10.3, 10.54]) caja(x - 0.018, x + 0.018, 0.95, 1.65, 1.04, ZF, 'metal', 0xd5d8d9);
  aviso('frente', 9.7, 11.15, 2.2, 2.4, 1.085, 'PUERTA AUTOMATICA', {fondo: 0xc9d2cf, tinta: 0x30383a});
  aviso('frente', 9.1, 10.28, 1.42, 1.58, 1.08, 'HONDA', {fondo: 0xb9c0c1, tinta: 0x3b4144});
  aviso('frente', 10.56, 11.75, 1.42, 1.58, 1.08, 'HONDA', {fondo: 0xb9c0c1, tinta: 0x3b4144});
  pano('frente', 9.03, 9.42, 3.05, 3.65, 1.08, 'liso', 0xb7bdc0);

  // Round beige column at the left end
  const cc = 1.55, cz = 0.76, r = 0.21;
  for (let i = 0; i < 12; i++) {
    const a = i*Math.PI/6, b = (i + 1)*Math.PI/6;
    const p = [cc + r*Math.cos(a), cz + r*Math.sin(a)], q = [cc + r*Math.cos(b), cz + r*Math.sin(b)];
    cuad([p[0],0.1,p[1]], [q[0],0.1,q[1]], [q[0],YB,q[1]], [p[0],YB,p[1]], 'concreto', 0xb5b0a3);
  }

  // White pier between glazing and timber bay
  caja(G1, 17.15, 0.16, YB, 0.55, ZF, 'liso', 0xc6cad0);

  // ---------- Timber-look cladding ----------
  const W0 = 17.15, W1 = 20.3, WY = 2.65, ZM = 0.75;
  caja(W0, W1, WY, YB, ZM, ZF, 'liso', MADERA);
  const tonos = [0xa27b51, 0xc09b70, 0x9a744c, 0xb99468, 0xa9835a];
  for (let i = 0; i < 38; i++) {
    const y = WY + 0.03 + i*0.1, h = 0.025 + 0.012*(i % 3);
    pano('frente', W0, 18.72, y, y + h, ZM - 0.008, 'liso', tonos[(i*3) % 5]);
    pano('frente', 18.72, W1, y, y + h, ZM - 0.008, 'liso', tonos[(i*2 + 1) % 5]);
  }
  pano('frente', 18.71, 18.735, WY, YB, ZM - 0.016, 'liso', 0x5f452c);
  for (let i = 1; i < 4; i++) {
    const y = WY + i*(YB - WY)/4;
    pano('frente', W0, W1, y - 0.01, y + 0.01, ZM - 0.016, 'liso', 0x6d5135);
  }

  // ---------- Louvred service gate ----------
  pano('frente', W0, W1, 0, WY, 1.17, 'liso', 0x23272b);
  caja(W0, W1, 2.53, WY, 0.9, ZF, 'metal', REJA);
  caja(W0, W1, 0.03, 0.12, 0.95, ZF, 'metal', REJA);
  for (const x of [W0, 18.67, 20.22]) caja(x, x + 0.08, 0, 2.55, 0.93, ZF, 'metal', REJA);
  for (let i = 0; i < 17; i++) {
    const y = 0.19 + i*0.138;
    caja(W0 + 0.08, 20.22, y, y + 0.065, 1.0, ZF, 'metal', REJA);
  }
  const gx = 18.71, zd = 0.97, DI = 0x8a929b;
  for (const s of [-1, 1]) {
    cuad([gx + s*0.03,0.1,zd], [gx + s*0.5,0.1,zd], [gx + s*0.9,1.32,zd], [gx + s*0.03,1.32,zd], 'metal', DI);
    cuad([gx + s*0.03,1.32,zd], [gx + s*0.9,1.32,zd], [gx + s*0.5,2.55,zd], [gx + s*0.03,2.55,zd], 'metal', DI);
  }
  caja(18.6, 18.84, 1.28, 1.36, 0.89, 1.0, 'metal', 0xc9cdd0);

  // Party walls: faint construction joints
  for (let i = 1; i < 5; i++) {
    const z = 2.2 + i*3.94;
    pano('izq', z, z + 0.04, 0, HP, X0 - 0.01, 'liso', 0x77797a);
    pano('der', z, z + 0.04, 0, HP, X1 + 0.01, 'liso', 0x77797a);
  }
}
