((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AM,AN,AO,AP,U,A0,AQ,Ah,V,AR,AS,I,Ai,AT,Aj,A1,A4,AU,A5,Ak,Al,AV,AW,AX,AY,AZ,B_,N,B0,B1,Am,B2,B3,B4,B5,An,B6,Ao,B7,B8,B9,Ap,Ba,Bb,Bc,Bd,Be,Bf,Bg,Bh,A6,Bi,F,K,Bj,Bk,Bl,W,Aq,A7,Ar,Bm,Bn,A8,Bo,Bp,Bq,A9,Br,Bs,L,Bt,As,O,At,Bu,Bv,Au,Bw,P,Aa,Bx,Av,Aw,B={
f2O(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.az(A.f9("RGB conversion from rgbaFloat32 data is not implemented"))
break
default:w=l}v=e*f
u=122+v*4
t=new DataView(new ArrayBuffer(u))
t.setUint16(0,16973,!1)
t.setUint32(2,u,!0)
t.setUint32(10,122,!0)
t.setUint32(14,108,!0)
t.setUint32(18,e,!0)
t.setUint32(22,f,!0)
t.setUint16(26,1,!0)
t.setUint16(28,32,!0)
t.setUint32(30,3,!0)
t.setUint32(34,v,!0)
t.setUint32(38,e,!0)
t.setUint32(42,f,!0)
t.setUint32(46,0,!0)
t.setUint32(50,0,!0)
t.setUint32(54,w?16711680:255,!0)
t.setUint32(58,65280,!0)
t.setUint32(62,w?255:16711680,!0)
t.setUint32(66,4278190080,!0)
s=d.BYTES_PER_ELEMENT
r=A.ia(0,l,D.m.hH(d.byteLength,s),l,l)*s
if(D.m.a3(r,4)!==0)A.az(A.d4("The number of bytes to view must be a multiple of 4",l))
q=J.e4y(D.bn.gcS(d),d.byteOffset+0*s,D.m.ag(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.A4(J.ng(D.el.gcS(t)),!0,l,l)},
bDd:function bDd(d,e){this.a=d
this.b=e},
brV:function brV(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
e5r(d){var w,v,u,t,s,r,q,p,o="exemplo",n="imagem_url",m=new B.bgd(),l=d.h(0,"titulo")
l=D.b.p(A.n(l==null?"":l))
w=d.h(0,"ideia_central")
w=D.b.p(A.n(w==null?"":w))
v=d.h(0,"complemento")
v=D.b.p(A.n(v==null?"":v))
u=m.$1(d.h(0,"explicacao"))
t=m.$1(d.h(0,o))
s=A.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.ag(r==null?D.d8:r)
while(r.t()){q=r.gC(r)
if(D.b.p(A.n(q)).length!==0)s.push(D.b.p(A.n(q)))}r=d.h(0,n)
if(r==null)r=d.h(0,"imagem")
if(r==null){r=x.f
if(r.b(d.h(0,o))){p=J.v(r.a(d.h(0,o)),n)
r=p==null?J.v(r.a(d.h(0,o)),"imagem"):p
if(r==null)r=""}else r=""}r=A.ne(A.n(r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
A.ne(A.n(p==null?"":p))
return new B.Iw(l,w,v,u,t,s,r)},
bge(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.R(d)
v=B.AY(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.ag(t==null?D.d8:t)
while(t.t())u.push(B.AY(t.gC(t)))
t=x.bm
s=A.I(new A.W(u,new B.bgf(v),t),t.i("L.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new E.aJV(D.b.p(A.n(w==null?"":w)),v,s)},
AY(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.ag(d==null?D.d8:d)
while(w.t()){v=w.gC(w)
if(D.b.p(A.n(v)).length!==0)u.push(D.b.p(A.n(v)))}return u},
euE(d){var w=D.b.cD(D.b.cD(D.b.p(d),A.V("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.V("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.p(w.length!==0?w[0].toUpperCase()+D.b.aw(w,1):w)},
Hv(d,e){var w,v=D.b.p(d)
v=A.a5(v.toLowerCase(),"artigo","")
v=A.a5(v,"art.","")
v=A.a5(v,"\xba","")
w=D.b.p(A.a5(v,"\xb0",""))
v=A.V("\\s+",!0,!1,!1,!1)
w=A.a5(w,v,"")
if(w.length===0)return""
if(e&&!D.b.R(w,"adct-"))return"adct-"+w
return w},
ebD(d,e){var w
if(D.b.p(d).toLowerCase()!=="cpc")return null
switch(B.Hv(e,!1)){case"1":w=C.d8a
break
case"2":w=C.d6j
break
case"3":w=C.d8h
break
case"4":w=C.d8f
break
case"5":w=C.d83
break
case"6":w=C.d89
break
case"7":w=C.d8g
break
case"8":w=C.d8k
break
case"9":w=C.d8d
break
case"10":w=C.d7X
break
case"11":w=C.d8c
break
case"12":w=C.d8b
break
case"13":w=C.d81
break
case"14":w=C.d88
break
case"15":w=C.d80
break
case"16":w=C.d7V
break
case"17":w=C.d7Y
break
case"18":w=C.d8_
break
case"19":w=C.d8i
break
case"20":w=C.d86
break
case"21":w=C.d85
break
case"22":w=C.d82
break
case"23":w=C.d7W
break
case"24":w=C.d8j
break
case"25":w=C.d84
break
case"26":w=C.d7Z
break
case"27":w=C.d87
break
case"28":w=C.d8e
break
default:w=null
break}if(w==null)return null
return B.e5r(A.bV(w,x.N,x.z))},
ebi(d,e,f){var w=0,v=A.m(x.o),u,t,s,r,q
var $async$ebi=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=D.b.p(f).toLowerCase()
q=B.Hv(d,e)
if(r.length===0||q.length===0){u=B.ebD(r,d)
w=1
break}t=r+"|"+q
s=$.e9K.h(0,t)
if(s!=null){u=s
w=1
break}u=$.epP.bv(0,t,new B.dVk(r,q,t,d))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ebi,v)},
au8(d,e){return B.eVp(d,e)},
eVp(d,e){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$au8=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b4().b
m===$&&A.e()
l=m.gaP().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a1("artigo_estudo_conteudo").iX(0).ab("lei_slug",d).ab("artigo_numero",e).ab("ativo",!0).ew().aH(0,D.fg),$async$au8)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bV(r,x.N,x.z)
p=B.e5r(q)
if(!p.gnW()){u=null
w=1
break}$.e9K.n(0,d+"|"+e,p)
w=8
return A.b(M.AG("artigo_estudo_conteudo/"+d+"/"+e,q),$async$au8)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a2(j)
n=A.ak(j)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$au8,v)},
esU(d,e,f){var w,v,u
if(D.b.p(f).length!==0)return A.ne(f)
w=D.b.p(d).toLowerCase()
v=B.Hv(e,!1)
u=w==="cp"
if(u&&v==="1")return A.ne(y.B)
if(u&&v==="2")return A.ne(y.f)
if(C.dSh.k(0,w)){u=A.V("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.ne("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
Iw:function Iw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgd:function bgd(){},
bgg:function bgg(){},
bgh:function bgh(){},
bgf:function bgf(d){this.a=d},
dVk:function dVk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayB:function ayB(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a6H:function a6H(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSA:function aSA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQp:function aQp(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aQC:function aQC(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aVu:function aVu(d,e,f){this.c=d
this.d=e
this.a=f},
cEl:function cEl(d){this.a=d},
f5e(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.ne(w)},
PN:function PN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bs7:function bs7(d,e){this.a=d
this.b=e},
c_W(d){var w
switch(d.a){case 0:w="Termo-chave"
break
case 1:w="Regra"
break
case 2:w="Condi\xe7\xe3o"
break
case 3:w="Exce\xe7\xe3o"
break
case 4:w="Efeito"
break
case 5:w="Alcance"
break
default:w=null}return w},
eQb(d){var w="rosa"
switch(d.a){case 0:w="amarelo"
break
case 1:w="verde"
break
case 2:w="azul"
break
case 3:break
case 4:w="laranja"
break
case 5:break
default:w=null}return w},
agH(d){var w
switch(d.a){case 0:w=D.c_
break
case 1:w=Ao.qD
break
case 2:w=AL.iN
break
case 3:w=G.ub
break
case 4:w=Ao.CF
break
case 5:w=G.ub
break
default:w=null}return w},
e6H(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
ev2(d){var w=A.V("\\d+",!0,!1,!1,!1).bs(d),v=w==null?null:w.b[0]
v=A.b8(v==null?"":v,null)
return v==null?0:v},
ewr(d,e){var w=B.ev2(e),v=D.b.p(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dQW.k(0,v)&&w>=1},
f_L(d){var w
A:{if("termo-chave"===d){w=C.cw
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.ck
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eV
break A}if("efeito"===d){w=C.lT
break A}if("alcance"===d){w=C.eA
break A}w=C.c3
break A}return w},
epG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.K(x.N,x.oJ)
for(w=new A.bw(e,A.M(e).i("bw<1,2>")).gU(0),v=x.ad,u=v.i("L.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=A.a([],s)
for(m=J.ag(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.R(l)
j=k.h(l,"termo")
j=A.n(j==null?"":j)
i=k.h(l,"tipo")
i=B.f_L(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.av:C.bI
k=k.h(l,"anotacao")
n.push(new B.bg(j,i,h,A.n(k==null?"":k)))}}n=A.I(new A.W(n,new B.dNB(),v),u)
g.n(0,o,n)}if(g.a!==0)$.eaB.n(0,d,g)},
auS(a6){var w=0,v=A.m(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$auS=A.i(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cxR:A.a([D.b.p(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.eaB.W(0,r)){w=3
break}if(!$.eqY.E(0,r)){w=3
break}u=6
w=9
return A.b(M.DY("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$auS)
case 9:q=a8
if(e.b(q))B.epG(r,A.bV(q,g,f))
a0=$.b4().b
a0===$&&A.e()
a0=a0.gaP().e.a
if((a0==null?null:a0.r)==null){s=[3]
w=7
break}w=10
return A.b(A.fW(new B.dWc(r),null,400),$async$auS)
case 10:p=a8
o=A.K(g,f)
for(a0=J.dE(p,i),a1=A.M(a0),a0=new A.ba(a0,a0.gD(a0),a1.i("ba<b7.E>")),a1=a1.i("b7.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.v(n,"grifo_pronto")
if(h.b(m)&&J.c5(m))J.bp(o,A.n(J.v(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.epG(r,o)
w=13
return A.b(M.AG("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$auS)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=A.a2(a5)
k=A.ak(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.eqY.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.J)(a4),++d
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$auS,v)},
f6n(d,e){var w,v,u,t,s
if(!B.ewr(d,e))return C.G4
w=B.ev2(e)
v=D.b.p(d).toLowerCase()
u=$.eaB.h(0,v)
if(u==null)t=null
else{s=D.b.p(e)
s=A.a5(s.toLowerCase(),"art.","")
s=A.a5(s,"\xba","")
t=u.h(0,A.a5(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.d50.h(0,w)
if(u==null)u=C.G4
break
case"cpc":u=C.d0C.h(0,w)
if(u==null)u=C.G4
break
default:u=C.G4
break}return u},
f8p(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.f6n(a0,e),f=J.R(g)
if(f.gae(g))return C.adu
w=S.Vt(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.J)(w),++s)u.push(B.a5t(w[s].a))
r=A.a([],x.gA)
for(f=f.gU(g);f.t();){t=f.gC(f)
q=t.a
p=q.length
o=t.b
n=t.d
m=t.c
l=0
k=!1
j=0
for(;;){if(!(j<u.length&&!k))break
for(i=0;;){h=D.b.j7(u[j],q,i)
if(h<0)break
if(l===0){r.push(new B.J7(t,new B.kF(j,h,h+p,B.eQb(o),q,"pronto",n,A.a([B.c_W(o),B.e6H(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
b5L(d,e){var w=null,v=e.j(0.16),u=A.q(999),t=A.ah(e.j(0.55),1)
return A.u(w,A.d(d,w,w,w,w,w,A.ad(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.r(v,w,t,u,w,w,D.l),w,w,w,w,G.NE,w,w,w)},
esE(d,e){var w=null
return A.dL(C.aYD,w,new B.dTm(e.a),w,d,!0,!0,!0,C.dND,w,w,!1,!1,x.H)},
Gy:function Gy(d,e){this.a=d
this.b=e},
aCu:function aCu(d,e){this.a=d
this.b=e},
bg:function bg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
J7:function J7(d,e){this.a=d
this.b=e},
dNB:function dNB(){},
dWc:function dWc(d){this.a=d},
aCF:function aCF(d,e,f){this.c=d
this.d=e
this.a=f},
aDj:function aDj(d,e,f){this.c=d
this.d=e
this.a=f},
btL:function btL(d,e){this.a=d
this.b=e},
dTm:function dTm(d){this.a=d},
dTl:function dTl(d){this.a=d},
eoo(d,e,f,g,h,i,j,k){return new B.aTE(f,j,k,i,g,h,d,null)},
enR(d,e,f){return new B.aiy(d,f,e,null)},
ayE:function ayE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSz:function aSz(d,e,f){this.c=d
this.d=e
this.a=f},
aNs:function aNs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
ak_:function ak_(d,e,f){this.c=d
this.d=e
this.a=f},
aQB:function aQB(d,e,f){this.c=d
this.d=e
this.a=f},
aTE:function aTE(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aPB:function aPB(d,e,f){this.c=d
this.d=e
this.a=f},
aOc:function aOc(d,e,f){this.c=d
this.d=e
this.a=f},
air:function air(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akS:function akS(d,e){this.c=d
this.a=e},
cps:function cps(d){this.a=d},
aiy:function aiy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQq:function aQq(d,e){this.c=d
this.a=e},
cdi:function cdi(){},
Ti(d,e,f,g,h,i,j,k,l){return new B.aOd(g,h,l,j,f,k,i,e,d,null)},
lG(d,e,f,g,h){return new B.aNw(e,f,d,h,g,null)},
ayC:function ayC(d,e,f){this.c=d
this.d=e
this.a=f},
ayD:function ayD(d,e,f){this.c=d
this.d=e
this.a=f},
lI:function lI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aSC:function aSC(d,e){this.c=d
this.a=e},
ak1:function ak1(d,e){this.c=d
this.a=e},
aQE:function aQE(d,e){this.c=d
this.a=e},
aqA:function aqA(d,e){this.c=d
this.a=e},
aPD:function aPD(d,e){this.c=d
this.a=e},
aVw:function aVw(d,e){this.c=d
this.a=e},
aSB:function aSB(d,e){this.c=d
this.a=e},
aiz:function aiz(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ak0:function ak0(d,e){this.c=d
this.a=e},
aQD:function aQD(d,e){this.c=d
this.a=e},
aVv:function aVv(d,e){this.c=d
this.a=e},
aqz:function aqz(d,e){this.c=d
this.a=e},
aPC:function aPC(d,e){this.c=d
this.a=e},
aOd:function aOd(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
c8n:function c8n(d){this.a=d},
alp:function alp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b2Z:function b2Z(d){this.a=d},
Mu:function Mu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
TZ:function TZ(d,e){this.c=d
this.a=e},
cpy:function cpy(d){this.a=d},
aNw:function aNw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajQ:function ajQ(d,e){this.c=d
this.a=e},
cdj:function cdj(){},
a10:function a10(d,e){this.a=d
this.b=e},
Sw:function Sw(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1i:function b1i(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dDg:function dDg(d){this.a=d},
dDh:function dDh(){},
dDf:function dDf(d,e){this.a=d
this.b=e},
dDe:function dDe(d,e){this.a=d
this.b=e},
aYQ:function aYQ(d,e,f){this.c=d
this.d=e
this.a=f},
aYS:function aYS(d,e,f){this.c=d
this.d=e
this.a=f},
aYR:function aYR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cKW:function cKW(d){this.a=d},
aTw:function aTw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Nc:function Nc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ai4:function ai4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a25:function a25(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
esQ(d){var w=new A.ab(A.a(d.split("\n"),x.s),new B.dUl(),x.gQ).bI(0,new B.dUm())
return!w.gae(0)&&w.cG(0,new B.dUn())},
eif(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.mK.W(0,m))w=m
else{n=C.Rx.gc3(C.Rx)
w=n.eV(n,new B.bqt(d),new B.bqu(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bqv(u)
if(x.j.b(v))for(n=J.ag(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=A.c6(d.h(0,"lineIndex"))
n=n==null?null:D.k.aa(n)
if(n==null)n=0
s=A.c6(d.h(0,"startOffset"))
s=s==null?null:D.k.aa(s)
if(s==null)s=0
r=A.c6(d.h(0,"endOffset"))
r=r==null?null:D.k.aa(r)
if(r==null)r=0
q=d.h(0,"text")
q=A.n(q==null?"":q)
p=d.h(0,"origem")
p=A.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new B.kF(n,s,r,w,q,p,A.n(o==null?"":o),u)},
f0e(d,e){return C7.HG(D.D.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dTs(e),new B.dTt(),D.js,x.pe)},
dRE(d){var w,v,u,t,s,r,q,p=new A.ey(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.d0P.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.V("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cT(q," ")){q=D.b.Z(q,0,q.length-1)
o.pop()}return new A.aXp(o,q)},
eZj(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.V("[a-z0-9]+",!0,!1,!1,!1).hf(0,d),w=new A.nW(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aXN(e[r+t[0].length-1]+1,q,s))}return p},
f6a(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.Vt(b0,b2)
if(a9.length===0||D.b.p(b1).length===0)return C.dMI
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.J)(a9),++t)v.push(B.a5t(a9[t].a))
s=B.dRE(b1).b
a8.a=null
for(u=J.ag(C.mK.gc4(C.mK));u.t();){r=u.gC(u)
q=A.V("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.V("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a5(s,u," ")
s=p
break}}u=D.b.cD(s,A.V("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.V("\\s+",!0,!1,!1,!1)
s=D.b.p(A.a5(u,r," "))
if(s.length===0)return new B.Fe(C.lB,a8.a)
o=new B.e_O(a8,v)
n=new B.e_M(v)
m=A.V("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bs(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.p(u))
if(l!=null){w=l.a
return new B.Fe(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.V("^de (.+?) ate (.+)$",!0,!1,!1,!1).bs(s)
if(k!=null){u=k.b
r=u[1]
r.toString
j=n.$1(D.b.p(r))
u=u[2]
u.toString
l=n.$1(D.b.p(u))
u=!1
if(j!=null)if(l!=null){u=l.a
r=u[3]
q=j.a
i=q[2]
if(r<=i)u=r===i&&u[0]>q[1]
else u=!0}if(u){w=j.a
v=w[2]
w=w[1]
u=l.a
return new B.Fe(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Fe(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.I(new A.W(A.a(s.split(" "),w),new B.e_N(),u),u.i("L.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dRE(v[a1])
a3=B.eZj(a2.b,a2.a)
for(w=a3.length,u=g.length,a4=0;a4<w;++a4)for(a5=0;a5<u;++a5){a6=0
for(;;){r=a4+a6
if(r<w){q=a5+a6
q=q<u&&a3[r].c===g[q]}else q=!1
if(!q)break;++a6}if(a6>a0){e=a3[a4].b
d=a3[r-1].a
a0=a6
f=a1}}}w=g.length
a7=w===0?0:a0/w
if(f>=0){v=!0
if(a0<3)if(!(a0>=2&&a7>=0.5))w=a0===1&&w===1&&D.c.gN(g).length>=5
else w=v
else w=v}else w=!1
if(w)return new B.Fe(o.$4(f,e,f,d),a8.a)
return new B.Fe(C.lB,a8.a)},
a5t(d){var w=Af.ed0(d,D.bV)
return new A.ab(w,new B.e3y(),A.a3(w).i("ab<1,c>")).hz(0)},
eqB(d){var w,v,u,t,s=new A.ey("")
for(w=new A.aer(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.ff(v)
t=C.d4L.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a5(w.charCodeAt(0)==0?w:w,t," "))},
f6X(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.eqB(a2),a0=d.length
if(a0===0)return C.QG
w=A.a([],x.oG)
v=S.Vt(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a5t(v[t].a)
r=new A.ey("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.aer(s),n=0;o.t();n=l){m=A.ff(o.d)
l=n+m.length
k=D.b.p(m).length===0?" ":B.eqB(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cT(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.j7(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.aEn(t,q[e],p[f-1]))}}return w},
ed1(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Af.ed0(a0,a1),f=new A.ab(g,new B.e3c(),A.a3(g).i("ab<1,c>")).hz(0),e=A.a3(a2).i("W<1>"),d=A.I(new A.W(a2,new B.e3d(f),e),e.i("L.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.J)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.e3e(g)
r=new B.e3f()
e=f.length
t=A.dZ([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.J)(d),++u){p=d[u]
t.E(0,D.m.K(p.b,0,e))
t.E(0,D.m.K(p.c,0,e))}o=A.I(t,t.$ti.c)
D.c.el(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.J)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.D(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.Z(f,k,j)
if(i==null)t=h
else{t=C.mK.h(0,i.d)
if(t==null)t=C.Ma}t=s.$2(k,t)
n.push(new A.bn(e,h,h,D.a3,h,h,h,h,h,h,t))}return n},
f62(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.Vt(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=D.k.K(e,0,1)
o=A.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,A.J)(p),++s)o.push(D.b.p(B.a5t(p[s].a)).length+8)
r=D.c.bZ(o,0,new B.e_k())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dUl:function dUl(){},
dUm:function dUm(){},
dUn:function dUn(){},
kF:function kF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bqt:function bqt(d){this.a=d},
bqu:function bqu(d){this.a=d},
bqv:function bqv(d){this.a=d},
aw_:function aw_(d,e){this.a=d
this.b=e},
aeg:function aeg(d,e){this.a=d
this.b=e},
dTs:function dTs(d){this.a=d},
dTt:function dTt(){},
Px:function Px(d,e){this.c=d
this.a=e},
akJ:function akJ(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
cp2:function cp2(d){this.a=d},
cp3:function cp3(d,e){this.a=d
this.b=e},
cp7:function cp7(d){this.a=d},
cp8:function cp8(d,e){this.a=d
this.b=e},
cp6:function cp6(d,e){this.a=d
this.b=e},
cp9:function cp9(d,e){this.a=d
this.b=e},
cp5:function cp5(d,e){this.a=d
this.b=e},
cp4:function cp4(d){this.a=d},
cpa:function cpa(d){this.a=d},
cpb:function cpb(d){this.a=d},
cpc:function cpc(d,e){this.a=d
this.b=e},
cpd:function cpd(d,e){this.a=d
this.b=e},
cpe:function cpe(d){this.a=d},
cpf:function cpf(d,e){this.a=d
this.b=e},
Fe:function Fe(d,e){this.a=d
this.b=e},
e_O:function e_O(d,e){this.a=d
this.b=e},
e_M:function e_M(d){this.a=d},
e_N:function e_N(){},
e3y:function e3y(){},
aEn:function aEn(d,e,f){this.a=d
this.b=e
this.c=f},
e3c:function e3c(){},
e3d:function e3d(d){this.a=d},
e3e:function e3e(d){this.a=d},
e3f:function e3f(){},
e_k:function e_k(){},
agx:function agx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.a=r},
aqK:function aqK(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dJm:function dJm(d){this.a=d},
dJn:function dJn(){},
dJc:function dJc(d,e,f){this.a=d
this.b=e
this.c=f},
dJd:function dJd(d,e,f){this.a=d
this.b=e
this.c=f},
dJf:function dJf(d,e,f){this.a=d
this.b=e
this.c=f},
dJg:function dJg(d){this.a=d},
dJe:function dJe(d){this.a=d},
dJb:function dJb(){},
dJa:function dJa(d,e,f){this.a=d
this.b=e
this.c=f},
dJ9:function dJ9(d,e,f){this.a=d
this.b=e
this.c=f},
dJs:function dJs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJr:function dJr(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dJo:function dJo(d){this.a=d},
dJp:function dJp(d){this.a=d},
dJq:function dJq(d){this.a=d},
dJl:function dJl(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dJi:function dJi(d){this.a=d},
dJj:function dJj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dJh:function dJh(d){this.a=d},
dJk:function dJk(){},
aar:function aar(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aVC:function aVC(d,e,f){this.b=d
this.c=e
this.a=f},
cEt:function cEt(d,e){this.a=d
this.b=e},
vH(d,e){var w,v,u,t,s
for(w=e.length,v=J.R(d),u=0;u<e.length;e.length===w||(0,A.J)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.p(t):""
if(s.length!==0)return s}return""},
eaG(d,e,f){var w,v=x.s,u=B.vH(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.vH(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.vH(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.QA(B.vH(d,A.a(["titulo","nome"],v)),B.vH(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.vH(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.ne(u),A.ne(B.vH(d,A.a(["audio_url","audio"],v))))},
eXV(d){var w,v,u,t,s,r=x.N,q=A.K(r,r)
if(x.j.b(d))for(r=J.ag(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.vH(u,A.a(["cena","id"],v))
s=B.vH(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.n(0,t,s)}}return q},
b5s(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.p(a0).length!==0)try{a0=D.R.bw(0,a0,null)}catch(w){return C.lY}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.ag(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.eaG(s,D.cz,""))}u=x.iE
r=A.I(new A.W(v,new B.dQo(),u),u.i("L.E"))
return new B.Aw("",r,"")}u=x.f
if(!u.b(a0))return C.lY
t=a0
q=x.s
p=B.vH(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.ca(a3,n,n)
m=J.R(t)
n.v(0,B.eXV(m.h(t,"imagens")))
l=A.ne(B.vH(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.b5s(h,a2,n,o)
if(g.gnW()){f=B.vH(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.Aw(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.ag(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.eaG(s,n,o))}v=x.iE
r=A.I(new A.W(m,new B.dQp(),v),v.i("L.E"))
if(r.length===0&&B.vH(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.eaG(t,n,o))
return new B.Aw(B.vH(t,A.a(["titulo","nome"],q)),r,l)},
f1C(d,e){var w
if(D.b.p(d).toLowerCase()!=="cp")return""
w=A.b8(B.Hv(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
f1i(d,e,f){var w,v,u=D.b.p(f).toLowerCase(),t=B.Hv(d,e)
if(u.length===0||t.length===0)return A.dx(C.lY,x.T)
w=u+"|"+t
v=$.dO_.h(0,w)
if(v!=null)return A.dx(v,x.T)
return $.epO.bv(0,w,new B.dVd(u,t,w,d))},
f02(d){var w
switch(d){case"cp":w=C.cKP
break
case"codigo-penal":w=C.cC0
break
default:w=A.a([d],x.s)
break}return w},
f01(d){var w=A.b8(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
V1(d,e){return B.eVo(d,e)},
eVo(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$V1=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b4().b
j===$&&A.e()
w=7
return A.b(j.a1("aulas_artigo").iX(0).i0("lei_slug",B.f02(d)).i0("artigo_numero",B.f01(e)).ab("ativo",!0).co(1).ew().aH(0,D.fg),$async$V1)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.b5s(r,"supabase",D.cz,"")
w=q.gnW()?10:11
break
case 10:$.dO_.n(0,d+"|"+e,q)
w=12
return A.b(M.AG("aulas_artigo/"+d+"/"+e,r),$async$V1)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
o=A.ak(g)
w=6
break
case 3:w=2
break
case 6:t=14
j=$.b4().b
j===$&&A.e()
h=j.gaP().e.a
if((h==null?null:h.r)==null){u=C.lY
w=1
break}w=17
return A.b(j.a1("artigo_estudo_conteudo").iX(0).ab("lei_slug",d).ab("artigo_numero",e).ab("ativo",!0).ew().aH(0,D.fg),$async$V1)
case 17:n=a1
if(n==null){u=C.lY
w=1
break}m=B.b5s(n,"supabase",D.cz,"")
if(!m.gnW()){u=C.lY
w=1
break}$.dO_.n(0,d+"|"+e,m)
w=18
return A.b(M.AG("aulas_artigo/"+d+"/"+e,n),$async$V1)
case 18:u=m
w=1
break
t=2
w=16
break
case 14:t=13
f=s.pop()
l=A.a2(f)
k=A.ak(f)
u=C.lY
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V1,v)},
b53(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$b53=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.f1C(d,e)
if(J.aq(o)===0){u=C.lY
w=1
break}t=4
w=7
return A.b($.oK().ux(o),$async$b53)
case 7:r=g
q=B.b5s(r,"local",D.cz,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lY
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b53,v)},
QA:function QA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Aw:function Aw(d,e,f){this.a=d
this.b=e
this.c=f},
bbu:function bbu(){},
dQo:function dQo(){},
dQp:function dQp(){},
dVd:function dVd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
S0:function S0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
apm:function apm(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
d_Q:function d_Q(d){this.a=d},
d_R:function d_R(d,e){this.a=d
this.b=e},
d_S:function d_S(){},
d_T:function d_T(d,e){this.a=d
this.b=e},
d_U:function d_U(d){this.a=d},
d_V:function d_V(d){this.a=d},
d_W:function d_W(d){this.a=d},
d_Y:function d_Y(d){this.a=d},
d0_:function d0_(d){this.a=d},
d_X:function d_X(d,e){this.a=d
this.b=e},
d_Z:function d_Z(d,e,f){this.a=d
this.b=e
this.c=f},
J0:function J0(d,e,f){this.a=d
this.b=e
this.c=f},
SB:function SB(d,e,f){this.c=d
this.d=e
this.a=f},
b1s:function b1s(){this.c=this.a=null},
dIi:function dIi(d){this.a=d},
dIj:function dIj(d){this.a=d},
b7u(d,e,f){return B.faw(d,e,f)},
faw(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b7u=A.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=V.nc()
i=j
if(i==null)p=null
else{i=i.gaP().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=D.b.p(A.a5(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a1("artigos_favoritos")
n=B7.b7z(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hD(A.a6(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b7u)
case 10:w=8
break
case 9:w=11
return A.b(j.a1("artigos_favoritos").hw(0).ab("user_id",r).ab("tabela_codigo",i).ab("numero_artigo",q),$async$b7u)
case 11:case 8:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b7u,v)},
dUj(d,e){return B.f0H(d,e)},
f0H(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dUj=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=V.nc()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a1("artigos_favoritos").aB(0,"id").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(m.ab("numero_artigo",D.b.p(A.a5(e.a,"Art.",""))).ew(),$async$dUj)
case 7:q=g
u=q!=null
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dUj,v)},
dUk(d,e){return B.f0I(d,e)},
f0I(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dUk=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=V.nc()
l=m
if(l==null)o=null
else{l=l.gaP().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a1("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(l.ab("numero_artigo",D.b.p(A.a5(e.a,"Art.",""))).ew(),$async$dUk)
case 7:q=g
l=q
p=l==null?null:J.v(l,"highlights")
l=x.j.b(p)&&J.c5(p)
u=l
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dUk,v)},
a5q(d,e,f){return B.fax(d,e,f)},
fax(a4,a5,a6){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a5q=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=V.nc()
a2=a1
if(a2==null)g=null
else{a2=a2.gaP().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=D.b.p(A.a5(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return A.b(a1.a1("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",a2).ab("numero_artigo",q).ew(),$async$a5q)
case 7:p=a8
f=p
o=f==null?null:J.v(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.ag(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.v(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.be(n,m)}l=n
k=[]
for(j=0,n=J.R(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.K(f,e)
J.bp(i,"id",d+A.n(q)+"::"+A.n(j))
J.ef(i,n.h(a6,j).M3())
J.be(k,i)}J.ef(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return A.b(a1.a1("artigos_grifos").hw(0).ab("user_id",r).ab("tabela_codigo",a2).ab("numero_artigo",q),$async$a5q)
case 11:w=9
break
case 10:w=12
return A.b(a1.a1("artigos_grifos").hD(A.a6(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aL(Date.now(),0,!1).d5().cc()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a5q)
case 12:case 9:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5q,v)},
e_d(d,e){return B.f60(d,e)},
f60(d,e){var w=0,v=A.m(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$e_d=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=V.nc()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a1("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(g.ab("numero_artigo",D.b.p(A.a5(e.a,"Art.",""))).ew(),$async$e_d)
case 7:q=a1
g=q
p=g==null?null:J.v(g,"highlights")
if(!x.j.b(p)){u=C.lB
w=1
break}o=A.a([],x.Z)
for(g=J.ag(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.be(o,B.eif(A.bV(n,k,j)))}o=o
g=A.a3(o).i("W<1>")
o=A.I(new A.W(o,new B.e_e(),g),g.i("L.E"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e_d,v)},
e_e:function e_e(){},
axe:function axe(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
axg:function axg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
erK(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.amR.W(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.amR.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.d1K.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d8N.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.d0D.h(0,t)
if(p!=null)return"leis/"+p}return null},
eq6(d){var w,v,u,t=null,s=A.a5(d,"\xba",""),r=A.h6(A.a5(s,"\xb0",""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dOk(),t),q=A.V("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bs(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.b8(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eVZ(d){var w,v,u,t,s,r=null,q=A.jV(d),p=q==null?r:q.geZ(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.V("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a5(q.toLowerCase(),w,"")
q=A.V("_\\d{10,}$",!0,!1,!1,!1)
v=A.h6(A.a5(v,q,""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dOj(),r)
u=A.V("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bs(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.b8(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
fbr(d,e,f,g){var w,v,u,t=B.erK(e,g,d),s=B.eq6(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eP(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aO(D.m.q(v),4,"0")+u+".mp3")},
f8q(d,e,f,g,h){var w,v=A.lh(f),u=B.eq6(g),t=B.erK(e,h,d),s=A.jV(v),r=s==null?null:s.geZ(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.R(v,"https://")||D.b.R(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eVZ(v)===u&&w)return v
return B.fbr(d,e,g,h)},
dOk:function dOk(){},
dOj:function dOj(){},
eU5(){return A.e6("artigo_praticar_cp","")},
a0x:function a0x(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bVG:function bVG(d){this.a=d},
a0B:function a0B(d,e){this.c=d
this.a=e},
bWT:function bWT(d){this.a=d},
ePd(d,e,f,g){return new B.LP(f,g,e,d,null)},
eOb(d,e,f){return new B.L2(f,d,e,null)},
BX:function BX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Mw:function Mw(d){this.a=d},
aNz:function aNz(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
LP:function LP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aq9:function aq9(d,e,f,g,h){var _=this
_.d=d
_.e=!0
_.f=1
_.w=_.r=0
_.x=1
_.z=_.y=!1
_.as=_.Q=null
_.ax=_.at=!1
_.ay=$
_.ch=null
_.CW=0
_.cx=!0
_.cy=null
_.dx=_.db=!1
_.dy=e
_.fr=$
_.fx=f
_.fy=g
_.go=h
_.id=!1
_.c=_.a=null},
du5:function du5(d){this.a=d},
du4:function du4(d){this.a=d},
dtl:function dtl(){},
dtm:function dtm(){},
dt9:function dt9(d,e){this.a=d
this.b=e},
dti:function dti(d){this.a=d},
dtj:function dtj(d,e){this.a=d
this.b=e},
dtk:function dtk(d){this.a=d},
dtb:function dtb(){},
dta:function dta(d,e){this.a=d
this.b=e},
dtC:function dtC(d,e){this.a=d
this.b=e},
dtK:function dtK(d){this.a=d},
dtz:function dtz(){},
dty:function dty(d){this.a=d},
dtt:function dtt(d,e){this.a=d
this.b=e},
dtu:function dtu(d,e){this.a=d
this.b=e},
dtw:function dtw(d){this.a=d},
dtv:function dtv(d,e){this.a=d
this.b=e},
dtx:function dtx(d){this.a=d},
dtA:function dtA(){},
dtB:function dtB(d){this.a=d},
dts:function dts(d){this.a=d},
dtr:function dtr(d){this.a=d},
dtq:function dtq(d,e){this.a=d
this.b=e},
dtn:function dtn(d){this.a=d},
dto:function dto(d){this.a=d},
dtp:function dtp(d,e){this.a=d
this.b=e},
dtH:function dtH(d){this.a=d},
dtG:function dtG(d,e){this.a=d
this.b=e},
dtI:function dtI(d,e){this.a=d
this.b=e},
dtF:function dtF(d,e){this.a=d
this.b=e},
dtJ:function dtJ(d){this.a=d},
dtE:function dtE(d,e){this.a=d
this.b=e},
dtD:function dtD(){},
dtd:function dtd(d){this.a=d},
dte:function dte(d){this.a=d},
dtf:function dtf(d){this.a=d},
dtg:function dtg(d){this.a=d},
dth:function dth(d){this.a=d},
dtc:function dtc(d){this.a=d},
dtP:function dtP(d){this.a=d},
dtQ:function dtQ(d){this.a=d},
dtO:function dtO(d){this.a=d},
dtR:function dtR(d){this.a=d},
dtN:function dtN(d){this.a=d},
dtX:function dtX(d){this.a=d},
dtY:function dtY(d){this.a=d},
dtZ:function dtZ(d){this.a=d},
dtM:function dtM(d,e){this.a=d
this.b=e},
du_:function du_(d){this.a=d},
du0:function du0(d){this.a=d},
du1:function du1(d){this.a=d},
du2:function du2(d){this.a=d},
du3:function du3(d){this.a=d},
dtS:function dtS(d){this.a=d},
dtL:function dtL(d,e){this.a=d
this.b=e},
dtT:function dtT(d){this.a=d},
dtU:function dtU(d){this.a=d},
dtV:function dtV(d){this.a=d},
dtW:function dtW(d){this.a=d},
L2:function L2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apg:function apg(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d=$
_.e=d
_.f=17
_.r=""
_.w="Artigo"
_.x=null
_.y=!0
_.z=e
_.Q=f
_.as=null
_.ch=_.ay=_.ax=_.at=!1
_.CW="amarelo"
_.cx=""
_.cy=g
_.db=h
_.fx=_.fr=_.dy=_.dx=!1
_.fy=i
_.go=j
_.id=k
_.k1=l
_.k2=-1
_.k3=null
_.k4=m
_.ok=n
_.p1=-1
_.p2=!1
_.p3=null
_.p4=o
_.R8=p
_.c=_.a=null},
cUS:function cUS(d){this.a=d},
cUT:function cUT(){},
cUz:function cUz(d){this.a=d},
cUA:function cUA(d,e){this.a=d
this.b=e},
cUB:function cUB(d){this.a=d},
cUG:function cUG(){},
cUm:function cUm(d,e){this.a=d
this.b=e},
cTD:function cTD(d){this.a=d},
cTE:function cTE(d){this.a=d},
cUU:function cUU(d){this.a=d},
cUF:function cUF(d,e){this.a=d
this.b=e},
cUY:function cUY(d,e){this.a=d
this.b=e},
cV0:function cV0(d){this.a=d},
cUn:function cUn(d,e){this.a=d
this.b=e},
cUo:function cUo(d){this.a=d},
cVr:function cVr(d){this.a=d},
cUE:function cUE(d,e){this.a=d
this.b=e},
cUJ:function cUJ(d){this.a=d},
cUI:function cUI(){},
cUK:function cUK(d,e,f){this.a=d
this.b=e
this.c=f},
cUH:function cUH(){},
cUL:function cUL(d,e,f){this.a=d
this.b=e
this.c=f},
cUM:function cUM(d,e){this.a=d
this.b=e},
cUN:function cUN(d,e){this.a=d
this.b=e},
cUQ:function cUQ(d,e){this.a=d
this.b=e},
cUO:function cUO(d){this.a=d},
cUP:function cUP(d,e){this.a=d
this.b=e},
cUR:function cUR(d,e){this.a=d
this.b=e},
cTW:function cTW(d,e){this.a=d
this.b=e},
cTM:function cTM(d){this.a=d},
cTN:function cTN(d,e,f){this.a=d
this.b=e
this.c=f},
cTO:function cTO(d,e){this.a=d
this.b=e},
cTL:function cTL(d){this.a=d},
cTP:function cTP(d,e){this.a=d
this.b=e},
cTK:function cTK(d){this.a=d},
cTQ:function cTQ(d,e){this.a=d
this.b=e},
cTR:function cTR(d,e){this.a=d
this.b=e},
cTJ:function cTJ(d){this.a=d},
cTS:function cTS(d,e){this.a=d
this.b=e},
cTI:function cTI(d){this.a=d},
cTF:function cTF(){},
cTT:function cTT(d,e){this.a=d
this.b=e},
cTH:function cTH(d){this.a=d},
cTU:function cTU(d,e){this.a=d
this.b=e},
cTG:function cTG(d){this.a=d},
cTV:function cTV(d,e){this.a=d
this.b=e},
cUk:function cUk(d){this.a=d},
cUl:function cUl(d){this.a=d},
cUg:function cUg(d){this.a=d},
cUh:function cUh(d,e){this.a=d
this.b=e},
cUf:function cUf(){},
cUi:function cUi(d,e){this.a=d
this.b=e},
cUe:function cUe(){},
cUj:function cUj(d,e){this.a=d
this.b=e},
cUd:function cUd(d){this.a=d},
cUZ:function cUZ(d){this.a=d},
cV1:function cV1(d,e){this.a=d
this.b=e},
cTX:function cTX(d,e){this.a=d
this.b=e},
cTY:function cTY(d,e){this.a=d
this.b=e},
cUW:function cUW(d){this.a=d},
cUX:function cUX(){},
cUC:function cUC(d,e,f){this.a=d
this.b=e
this.c=f},
cUD:function cUD(d,e,f){this.a=d
this.b=e
this.c=f},
cUs:function cUs(d){this.a=d},
cUt:function cUt(d){this.a=d},
cUw:function cUw(d){this.a=d},
cUp:function cUp(d,e){this.a=d
this.b=e},
cUv:function cUv(d){this.a=d},
cUq:function cUq(d,e){this.a=d
this.b=e},
cUu:function cUu(d){this.a=d},
cUr:function cUr(d){this.a=d},
cUx:function cUx(d){this.a=d},
cUy:function cUy(d){this.a=d},
cV_:function cV_(d,e){this.a=d
this.b=e},
cUV:function cUV(d){this.a=d},
cUc:function cUc(d,e,f){this.a=d
this.b=e
this.c=f},
cU3:function cU3(d,e){this.a=d
this.b=e},
cU2:function cU2(d){this.a=d},
cU4:function cU4(d,e){this.a=d
this.b=e},
cU5:function cU5(d,e){this.a=d
this.b=e},
cU1:function cU1(d,e){this.a=d
this.b=e},
cU6:function cU6(){},
cU7:function cU7(d,e,f){this.a=d
this.b=e
this.c=f},
cU0:function cU0(d,e){this.a=d
this.b=e},
cU8:function cU8(d,e,f){this.a=d
this.b=e
this.c=f},
cU_:function cU_(d){this.a=d},
cU9:function cU9(){},
cUa:function cUa(d,e,f){this.a=d
this.b=e
this.c=f},
cTZ:function cTZ(d){this.a=d},
cUb:function cUb(d,e){this.a=d
this.b=e},
cVc:function cVc(d){this.a=d},
cV9:function cV9(d,e){this.a=d
this.b=e},
cVa:function cVa(d,e){this.a=d
this.b=e},
cVb:function cVb(d,e){this.a=d
this.b=e},
cVd:function cVd(d){this.a=d},
cV8:function cV8(d){this.a=d},
cVe:function cVe(d){this.a=d},
cVj:function cVj(d,e){this.a=d
this.b=e},
cV7:function cV7(d,e){this.a=d
this.b=e},
cVk:function cVk(d){this.a=d},
cVl:function cVl(d){this.a=d},
cVm:function cVm(d){this.a=d},
cV6:function cV6(d){this.a=d},
cVq:function cVq(d){this.a=d},
cV5:function cV5(d){this.a=d},
cVn:function cVn(d){this.a=d},
cVo:function cVo(d){this.a=d},
cVp:function cVp(d){this.a=d},
cVf:function cVf(d){this.a=d},
cVg:function cVg(d){this.a=d},
cVh:function cVh(d){this.a=d},
cV4:function cV4(d){this.a=d},
cVi:function cVi(d,e){this.a=d
this.b=e},
cV2:function cV2(d,e){this.a=d
this.b=e},
cV3:function cV3(d){this.a=d},
S_:function S_(d,e,f){this.c=d
this.d=e
this.a=f},
b0x:function b0x(){this.c=this.a=null},
d00:function d00(d){this.a=d},
d01:function d01(d,e,f){this.a=d
this.b=e
this.c=f},
as4:function as4(){},
aBi:function aBi(d,e){this.c=d
this.a=e},
enq(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Nq(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Nq(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.R(u),s=0;s<3;++s){r=t.h(u,C.cEL[s])
if(n.b(r)){q=J.v(r,"url")
q=q==null?null:D.b.p(J.a_(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.v(r,"url")
v=n==null?null:D.b.p(J.a_(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.ea2(B.Nq(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.ea2(B.Nq(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.er4(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.ei(B.Nq(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.n7(w,n,t,v,q,p,B.er4(o==null?d.h(0,"views"):o))},
Nq(d){var w=d==null?null:D.b.p(J.a_(d))
return w==null?"":w},
er4(d){var w,v
if(typeof d=="number")return D.k.aa(d)
w=B.Nq(d)
v=A.V("[^0-9-]",!0,!1,!1,!1)
w=A.b8(A.a5(w,v,""),null)
return w==null?0:w},
ea2(d){var w,v=A.a5(d,"&quot;",'"')
v=A.a5(v,"&#39;","'")
v=A.a5(v,"&apos;","'")
v=A.a5(v,"&lt;","<")
v=A.a5(v,"&gt;",">")
v=A.a5(v,"&amp;","&")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a5(v,w," "))},
a5i(d){var w,v={}
v.a=d.toLowerCase()
C.d2h.ar(0,new B.e0N(v))
v=v.a
w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a5(v,w," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a5(v,w," "))},
avo(d,e){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=B.a5i(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dRp.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
aux(d){var w=B.ea2(d),v=A.V("\\s+",!0,!1,!1,!1)
w=A.a5(w,v," ")
v=A.V("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.p(A.a5(w,v,""))},
ecB(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a5i(d.b),o=B.a5i(d.c),n=B.a5i(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.avo(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(A.dm(p,t,0))m+=9
if(A.dm(o,t,0))m+=2}w=A.V("\\d+",!0,!1,!1,!1).bs(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.V("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a5i(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a5i(h)
if(q.length>=2){w=A.V("(^| )"+A.Aa(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
ewj(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.K(x.N,r)
for(w=J.ag(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bv(0,u,new B.e2R(v))}w=q.$ti.i("bs<2>")
w=A.I(new A.bs(q,w),w.i("L.E"))
w=new A.tp(w,A.a3(w).i("tp<1>"))
t=w.gc3(w).bA(0)
D.c.bg(t,new B.e2S(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.J)(t),++s){u=t[s].b
if(B.ecB(u,e,f,g,i,j)>=h)w.push(u)}return A.bX(w,0,A.cv(3,"count",x.S),r).i5(0,!1)},
eqr(){var w,v
try{w=$.b4().b
w===$&&A.e()
return w}catch(v){return null}},
eq7(d){var w,v,u,t
for(w=new A.k3(B.a5i(d)),v=x.gS,w=new A.ba(w,w.gD(0),v.i("ba<b7.E>")),v=v.i("b7.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.n5(u,16)},
dQz(d){return B.eYF(d)},
eYF(a0){var w=0,v=A.m(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dQz=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$dQz)
case 7:r=a2
i=B.eq7(a0)
q=A.bh(J.v(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bw(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.ei(B.Nq(J.v(p,"salvoEm")))
n=B.Nq(J.v(p,"fonte"))
m=J.D(n,"youtube_api")?D.MP:D.a0v
if(o==null||new A.aL(Date.now(),0,!1).cL(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.v(p,"videos")
if(x.j.b(k))for(h=J.ag(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.be(l,B.enq(A.bV(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=A.bX(i,0,A.cv(3,"count",x.S),A.a3(i).c).i5(0,!1)
h=J.aq(n)===0?"catalogo":n
g=B.Nq(J.v(p,"aviso"))
u=new B.Rh(i,a0,h,g)
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dQz,v)},
auD(d){return B.f_8(d)},
f_8(d){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$auD=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$auD)
case 6:s=f
p=B.eq7(d.b)
o=new A.aL(Date.now(),0,!1).cc()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.J)(n),++l){q=n[l]
J.be(r,q.aJ())}w=7
return A.b(s.aW("String",p,D.R.bo(A.a6(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$auD)
case 7:u=1
w=5
break
case 3:u=2
j=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$auD,v)},
f03(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bw(0,o,null)}catch(w){return C.pH}v=x.f
u=v.b(o)?J.v(o,"videos"):o
if(!x.j.b(u))return C.pH
t=A.a([],x.R)
for(s=J.ag(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.enq(A.bV(p,r,q)))}v=x.ci
v=A.I(new A.W(t,new B.dSY(),v),v.i("L.E"))
return v},
dNU(d,e,f,g,h,i){var w=0,v=A.m(x.L),u,t,s,r,q,p,o
var $async$dNU=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:r=B.eqr()
q=r==null
p=q?null:r.gaP().e.a
if(q||p==null){u=C.pH
w=1
break}q=r.ax
q===$&&A.e()
t=x.N
s=A.a6(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.kw("videoaula-artigo-youtube",A.a6(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aH(0,D.Dd),$async$dNU)
case 3:u=o.f03(k.a)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dNU,v)},
f_H(d){var w,v=A.V("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a5(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a5(v,w," "))},
dNP(d,e){var w=0,v=A.m(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dNP=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=B.eqr()
if(l==null){u=C.pH
w=1
break}t=x.N
s=A.cs(B.avo(e,5),t)
s.v(0,B.avo(d,5))
r=A.M(s).i("kQ<1,c>")
q=r.i("W<L.E>")
p=A.ka(new A.W(new A.kQ(s,B.fbC(),r),new B.dNQ(),q),5,q.i("L.E"))
if(!p.gU(0).t()){u=C.pH
w=1
break}o=new B.dNS(l,A.eQ(p,new B.dNR(),A.M(p).i("L.E"),t).a5(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(Y.py[n]))
w=3
return A.b(A.er(t,!1,x.L),$async$dNP)
case 3:m=g
t=A.a([],x.R)
for(s=J.ag(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dNP,v)},
dNT(){var w=0,v=A.m(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dNT=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.oK().ux("assets/videoaulas/catalogo_reserva.json"),$async$dNT)
case 7:r=e
q=D.R.bw(0,r,null)
if(!x.j.b(q)){u=C.pH
w=1
break}p=A.a([],x.R)
for(n=J.ag(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=X.bbv("",A.bV(o,l,k))
J.be(p,new B.n7(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=C.pH
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dNT,v)},
Ns(d,e,f,g,h,i,j){return B.f1x(d,e,f,g,h,i,j)},
f1x(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.m(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ns=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.aux(b1)
if(a3.length===0||B.avo(a3,8).length===0)a3=B.aux(a5)
if(a3.length===0||B.avo(a3,8).length===0)a3=D.c.a5(B.avo(b0,6)," ")
k=B.aux(a8)
j=B.aux(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a5(i," ")
h=A.V("\\s+",!0,!1,!1,!1)
r=D.b.p(A.a5(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dQz(r),$async$Ns)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dNU(a5,r,a7,a8,a9,b1),$async$Ns)
case 10:p=b3
o=B.ewj(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new B.Rh(o,r,"youtube_api","")
w=13
return A.b(B.auD(n),$async$Ns)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=A.a2(a4)
l=A.ak(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=B.dNP(r,b1)
d=B.dNT()
w=14
return A.b(e,$async$Ns)
case 14:a0=b3
w=15
return A.b(d,$async$Ns)
case 15:a1=b3
i=A.I(a0,x.eg)
D.c.v(i,a1)
a2=B.ewj(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Rh(a2,r,"catalogo",i)
w=18
return A.b(B.auD(n),$async$Ns)
case 18:u=n
w=1
break
case 17:throw A.y(C.aOU)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ns,v)},
n7:function n7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Rh:function Rh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahj:function ahj(){},
e0N:function e0N(d){this.a=d},
e2R:function e2R(d){this.a=d},
e2S:function e2S(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dSY:function dSY(){},
dNQ:function dNQ(){},
dNR:function dNR(){},
dNS:function dNS(d,e){this.a=d
this.b=e},
SA:function SA(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1r:function b1r(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dHp:function dHp(d){this.a=d},
dHq:function dHq(d,e){this.a=d
this.b=e},
dHr:function dHr(d,e){this.a=d
this.b=e},
dHm:function dHm(d){this.a=d},
dHo:function dHo(d,e){this.a=d
this.b=e},
dHn:function dHn(){},
dHs:function dHs(d){this.a=d},
dHt:function dHt(d){this.a=d},
dHu:function dHu(d){this.a=d},
dHv:function dHv(d){this.a=d},
Ch:function Ch(){},
ap_:function ap_(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cQ6:function cQ6(d){this.a=d},
cQ5:function cQ5(d,e){this.a=d
this.b=e},
cQ8:function cQ8(d){this.a=d},
cQ3:function cQ3(d,e,f){this.a=d
this.b=e
this.c=f},
cQ7:function cQ7(d){this.a=d},
cQ4:function cQ4(d){this.a=d},
afL:function afL(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
a70:function a70(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
aMW:function aMW(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
c4A:function c4A(d){this.a=d},
aYW:function aYW(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cKZ:function cKZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
arR:function arR(){},
eoe(d){var w,v,u,t,s=new A.bo($.as().r,D.a8,null,null,A.a([],x.v)),r=d*0.42
s.I(new A.ci(0,r))
w=-d
v=d*0.02
u=w*0.42
s.I(new A.hc(w*0.62,v,w*0.5,u,w*0.23,u))
t=w*0.33
s.I(new A.hc(w*0.1,u,w*0.02,t,0,w*0.25))
s.I(new A.hc(v,t,d*0.1,u,d*0.23,u))
s.I(new A.hc(d*0.5,u,d*0.62,v,0,r))
s.I(new A.du())
return s},
aba:function aba(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.y=i
_.a=j},
aTn:function aTn(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
csS:function csS(d){this.a=d},
aS6:function aS6(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asS:function asS(){},
cra:function cra(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
_.fr=d
_.fx=e
_.fy=f
_.id=_.go=$
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k
_.f=l
_.r=m
_.w=n
_.x=o
_.y=p
_.z=q
_.Q=r
_.as=s
_.at=t
_.ax=u
_.ay=v
_.ch=w
_.CW=a0
_.cx=a1
_.cy=a2
_.db=a3
_.dx=a4
_.dy=a5},
crb:function crb(d){this.a=d},
aCB:function aCB(d,e,f){this.d=d
this.z=e
this.a=f},
f_Z(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.K(q,q)
q=p.$ti.i("bz<1>")
w=A.I(new A.bz(p,q),q.i("L.E"))
D.c.el(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xl.bL(D.cU.bL(D.R.bo(q,null)))
return new B.ES(d.q(0),A.fY(["uri",!1,A.aup(r.a)],x.X))},
ES:function ES(d,e){this.a=d
this.b=e},
rg:function rg(){},
bBS:function bBS(){},
bBT:function bBT(d){this.a=d},
aFc:function aFc(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l
_.b=m},
aFb:function aFb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
JV:function JV(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bBQ:function bBQ(d,e,f){this.a=d
this.b=e
this.c=f},
bBP:function bBP(d,e,f){this.a=d
this.b=e
this.c=f},
bBO:function bBO(d,e){this.a=d
this.b=e},
JW:function JW(d,e,f){this.a=d
this.b=e
this.c=f},
a5j(){var w=0,v=A.m(x.H),u,t
var $async$a5j=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if($.era){w=1
break}if($.aO==null)A.aLu()
$.aO.toString
t=$.eAj()
A.Vx("Setting PdfrxEntryFunctions instance: "+t.q(0))
if($.b7S()!==t)$.erZ=$.erZ+1
$.eL_=t
if($.ek3==null)$.ek3=new B.e1q()
w=3
return A.b(B.e1y(),$async$a5j)
case 3:$.era=!0
case 1:return A.k(u,v)}})
return A.l($async$a5j,v)},
Zq(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.eKS(d,e,f,g,h,i,j,k,l,m,n,o,p)},
eKS(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.m(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$Zq=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.faM(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bC3(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$Zq)
case 3:p=a8
if(p==null){u=null
w=1
break}t=4
j=g==null
l=j?null:g.a
if(l===!0){u=null
r=[1]
w=5
break}if(q!=null)l=p.a<=q&&p.b<=q
else l=!0
o=l?B.f2S(p):null
k=o
w=7
return A.b(k==null?B.acE(p,q):k,$async$Zq)
case 7:n=a8
j=j?null:g.a
if(j===!0){n.m()
u=null
r=[1]
w=5
break}u=n
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:r=[2]
case 5:t=2
j=p
l=j.d
if(l!=null)l.close()
j.d=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Zq,v)},
acE(d,e){return B.eKQ(d,e)},
eKQ(d,e){var w=0,v=A.m(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$acE=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.aau(m==null?A.az(A.aX("Display-only images have no raw pixel buffer.")):m),$async$acE)
case 3:l=g
k=null
t=4
p=new B.brV(d.a,d.b,C.dxq)
p.a=l.a
k=p
w=7
return A.b(k.aqE(n,o),$async$acE)
case 7:q=g
t=8
w=11
return A.b(q.jt(),$async$acE)
case 11:m=g.b
u=m
r=[1,5]
w=9
break
r.push(10)
w=9
break
case 8:r=[4]
case 9:t=4
q.m()
w=r.pop()
break
case 10:r.push(6)
w=5
break
case 4:r=[2]
case 5:t=2
m=k
if(m!=null)m.a=null
l.a=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acE,v)},
Zu(d,e,f){var w=e.gmk(),v=d.asE(0,w.a,e),u=f.b/e.gbf(e)
return new A.ac(v.a*u,(e.gbf(e)-v.b)*u,v.c*u,(e.gbf(e)-v.d)*u)},
bCl(d,e,f){var w=f.a,v=f.b
return B.Zu(d,e,new A.al(f.c-w,f.d-v)).nY(0,w,v)},
ek2(d,e,f){var w=d.asE(0,e.gmk().a,e),v=f.b,u=(f.d-v)/e.gbf(e)
return new A.x(w.a*u+f.a,(e.gbf(e)-w.b)*u+v)},
bAh(d,e,f){var w=e.gbf(e)/f.b,v=e.gbf(e),u=e.gmk()
return new B.yH(d.a*w,v-d.b*w).cgQ(u.a,e)},
e1q:function e1q(){},
bC3:function bC3(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q},
e1y(){var w=0,v=A.m(x.H)
var $async$e1y=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.e1(new B.e1z()))
w=2
return A.b($.b7S().Fd(),$async$e1y)
case 2:return A.k(null,v)}})
return A.l($async$e1y,v)},
f2S(d){var w=d.d
d.d=null
if(w==null)return null
return B.dOJ(w)},
dOJ(d){return B.eWt(d)},
eWt(d){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dOJ=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.it(d,"ImageBitmap")
if(!r)A.az(A.d4("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.as()
q=d.width
p=d.height
o=A.e6G(d)
r=A.dp(A.a96(r.ap1(o),q,p,o),x.B)
w=7
return A.b(r,$async$dOJ)
case 7:r=f
u=r
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
d.close()
throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dOJ,v)},
e1z:function e1z(){},
A1(d,e){var w=0,v=A.m(x.Y),u,t,s,r,q
var $async$A1=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bP(e)
r=x.Y
q=A
w=3
return A.b(A.fN(t.sendCommand(d,s,null),x.X),$async$A1)
case 3:u=r.a(q.Nv(g))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$A1,v)},
dSf(d,e,f,g){return B.f_k(d,e,f,g,g.i("+(U<T?,@>,0?)"))},
f_k(d,e,f,g,h){var w=0,v=A.m(h),u,t,s,r
var $async$dSf=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bP(f)
w=3
return A.b(A.fN(s.sendCommand(d,r,null),x.X),$async$dSf)
case 3:s=j
s.toString
A.iD(s)
t=s[e]
delete s[e]
u=new A.X(x.Y.a(A.Nv(s)),t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dSf,v)},
e7m(d){var w,v=$.e7o
if(v!=null)return B.e7n(d,B.e7n(v,null))
w=$.D5
return B.e7n(w.v4("packages/pdfrx/assets/"+d),null)},
e7n(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.di(v==null?w.window.location.href:v,0,null).Mp(A.di(d,0,null)).q(0)},
eox(d){var w=J.R(d),v=w.h(d,"title"),u=B.eZx(w.h(d,"dest"))
w=J.bI(x.j.a(w.h(d,"children")),new B.cBA(),x.eZ)
w=A.I(w,w.$ti.i("au.E"))
return new B.yF(v,u,w)},
eS6(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cBG(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eS7(d){var w=J.R(d),v=D.k.aa(A.i2(w.h(d,"permissions"))),u=D.k.aa(A.i2(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.aFj(v,u)
else return null},
e8V(d,e){var w=J.bI(e,new B.cBN(d),x.oh)
w=A.I(w,w.$ti.i("au.E"))
return w},
faM(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.aA(d)===C.fac||A.aA(d)===C.fad))break
d=w.a(d).a}if(!(d instanceof B.MR))return!1
return!0},
eZx(d){var w,v,u,t
if(d==null)return null
w=J.R(d)
v=x.j.a(w.h(d,"params"))
u=D.k.aa(A.i2(w.h(d,"pageIndex")))
w=B.eKP(A.bk(w.h(d,"command")))
t=J.bI(v,new B.dRN(),x.i)
t=A.I(t,t.$ti.i("au.E"))
return new B.aF9(u+1,w,t)},
cEk:function cEk(d,e){this.a=d
this.b=e},
bCG:function bCG(){this.a=!1},
bCJ:function bCJ(d){this.a=d},
bCH:function bCH(d){this.a=d},
bCI:function bCI(d){this.a=d},
bCK:function bCK(d,e){this.a=d
this.b=e},
bCL:function bCL(d){this.a=d},
bCM:function bCM(d){this.a=d},
bCN:function bCN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aVf:function aVf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cBH:function cBH(d){this.a=d},
cBI:function cBI(){},
cBA:function cBA(){},
cBM:function cBM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBJ:function cBJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBK:function cBK(){},
cBL:function cBL(){},
cBG:function cBG(d,e,f){this.a=d
this.b=e
this.c=f},
cBE:function cBE(d,e,f){this.a=d
this.b=e
this.c=f},
cBB:function cBB(d,e){this.a=d
this.b=e},
cBC:function cBC(){},
cBD:function cBD(d,e){this.a=d
this.b=e},
cBF:function cBF(d){this.a=d},
cBN:function cBN(d){this.a=d},
aVh:function aVh(d){this.a=!1
this.b=d},
MR:function MR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cC2:function cC2(d){this.a=d},
cC3:function cC3(d){this.a=d},
cC4:function cC4(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
cC5:function cC5(){},
acF:function acF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dRN:function dRN(){},
b3T:function b3T(){},
bsA(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.an(0,e)
v=f.an(0,e)
return e.ak(0,v.p0(A.aF(w.ud(v)/s,0,1)))},
eIA(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.an(0,p),n=e.b,m=n.an(0,p),l=e.d,k=l.an(0,p),j=o.ud(m),i=m.ud(m),h=o.ud(k),g=k.ud(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bsA(d,p,n),B.bsA(d,n,w),B.bsA(d,w,l),B.bsA(d,l,p)]
u=A.el()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bq()},
eIy(d,e,f,g,h){return g},
eqV(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
eqX(d){var w=d.B8().a
return new A.x(w[0],w[1])},
esx(d,e){var w,v,u,t,s,r,q=new A.d7(new Float64Array(16))
q.c_(d)
q.kY(q)
w=e.a
v=e.b
u=new A.dT(new Float64Array(3))
u.ey(w,v,0)
u=q.ld(u)
t=e.c
s=new A.dT(new Float64Array(3))
s.ey(t,v,0)
s=q.ld(s)
v=e.d
r=new A.dT(new Float64Array(3))
r.ey(t,v,0)
r=q.ld(r)
t=new A.dT(new Float64Array(3))
t.ey(w,v,0)
t=q.ld(t)
w=new A.dT(new Float64Array(3))
w.c_(u)
v=new A.dT(new Float64Array(3))
v.c_(s)
u=new A.dT(new Float64Array(3))
u.c_(r)
s=new A.dT(new Float64Array(3))
s.c_(t)
return new Ab.R1(w,v,u,s)},
eqI(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.G,v=0;v<4;++v){u=q[v]
t=B.eIA(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.x(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.x(w.a,s)}return new A.x(B.Ec(w.a),B.Ec(w.b))},
e9C(d,e){var w
switch(e.a){case 0:w=new A.x(d.a,0)
break
case 1:w=new A.x(0,d.b)
break
default:w=null}return w},
eXD(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.a9:D.C},
eoZ(d){return new A.ac(B.Ec(d.a),B.Ec(d.b),B.Ec(d.c),B.Ec(d.d))},
aaI:function aaI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h
_.z=i
_.Q=j
_.as=k
_.at=l
_.ch=m
_.CW=n
_.cx=o
_.cy=p
_.db=q
_.dx=r
_.dy=s
_.fr=t
_.fx=u
_.fy=v
_.go=w
_.id=a0
_.k1=a1
_.k2=a2
_.k3=a3
_.k4=a4
_.a=a5},
Yk:function Yk(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.Q=_.z=_.y=$
_.ay=_.ax=_.at=_.as=null
_.CW=_.ch=0
_.cx=null
_.db=_.cy=$
_.dx=null
_.dy=$
_.fr=1
_.go=_.fy=_.fx=null
_.eF$=f
_.bY$=g
_.c=_.a=null},
bsy:function bsy(){},
aT0:function aT0(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akO:function akO(d,e){this.a=d
this.b=e},
ali:function ali(){},
ewM(d,e){if(A.eJ(d,D.bR,x.aD)!=null)return e
return BB.eJb(e,d,C.ccn,null)},
aQL:function aQL(){},
bAA:function bAA(d,e){this.a=d
this.b=$
this.c=e},
bAF:function bAF(d,e){this.a=d
this.b=e},
bAG:function bAG(d,e,f){this.a=d
this.b=e
this.c=f},
bAD:function bAD(d,e){this.a=d
this.b=e},
bAE:function bAE(d,e,f){this.a=d
this.b=e
this.c=f},
bAC:function bAC(d,e,f){this.a=d
this.b=e
this.c=f},
bAH:function bAH(d){this.a=d},
bAI:function bAI(d,e,f){this.a=d
this.b=e
this.c=f},
bAB:function bAB(d,e){this.a=d
this.b=e},
a3g:function a3g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bAJ:function bAJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bAK:function bAK(){},
bAL:function bAL(d){this.a=d},
bAM:function bAM(d){this.a=d},
faf(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gLA(0))return null
w=d.a
v=w*e
u=d.b
t=u*e
s=(d.c-w)*e
r=(d.d-u)*e
if(!isFinite(v)||!isFinite(t)||!isFinite(s)||!isFinite(r))return null
w=D.k.aa(v)
u=D.k.aa(t)
q=D.k.aa(s)
return new A.aXZ([D.k.aa(r),q,w,u])},
evd(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nY(0,-a2,-a3),a5=B.faf(a4,a8)
if(a5==null)return null
w=a5.a
v=w[2]
u=w[3]
t=w[1]
s=w[0]
r=new B.v1(a6,a7,a8,v,u,t,s)
if(t<1||s<1||a9<=t*s)return r
q=(a6.c-a2)*a8
p=(a6.d-a3)*a8
if(!isFinite(q)||!isFinite(p))return null
o=D.k.dr(a4.a*a8)
n=D.k.dr(a4.b*a8)
m=D.k.eu(a4.c*a8)
l=D.k.eu(a4.d*a8)
k=D.k.eu(q)
j=D.k.eu(p)
i=new B.e1c(k,m,o,j,l,n)
if(i.$1(0)>a9)return r
h=Math.min(64,D.k.ag(Math.min(w[1],w[0]),8))
for(g=0;g<h;){f=D.m.ag(g+h+1,2)
if(i.$1(f)<=a9)g=f
else h=f-1}e=Math.max(0,o-g)
d=Math.max(0,n-g)
a0=Math.min(k,m+g)-e
a1=Math.min(j,l+g)-d
a2+=e/a8
a3+=d/a8
return new B.v1(a6,new A.ac(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
v1:function v1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e1c:function e1c(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f7f(d,e,f){var w=null
return B.ewM(d,A.u(w,A.aR(A.w(A.a([new B.akM(new B.e1f(e,f,!0),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,w,w),D.h,D.zG,w,w,w,w,w,w,w,w,w,w))},
e1f:function e1f(d,e,f){this.a=d
this.b=e
this.c=f},
e1e:function e1e(){},
akM:function akM(d,e){this.c=d
this.a=e},
akN:function akN(d){this.d=d
this.c=this.a=null},
acK:function acK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aVj:function aVj(d){this.d=d
this.c=this.a=null},
cCd:function cCd(d){this.a=d},
cCc:function cCc(d){this.a=d},
cCe:function cCe(d){this.a=d},
a0V:function a0V(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
c_k:function c_k(d,e,f){this.a=d
this.b=e
this.c=f},
c_j:function c_j(d,e){this.a=d
this.b=e},
c_l:function c_l(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c_h:function c_h(d){this.c=d
this.d=0},
c_i:function c_i(d,e){this.a=d
this.b=e},
bCu:function bCu(d){this.c=d
this.d=0},
bCv:function bCv(d,e){this.a=d
this.b=e},
Mo:function Mo(d,e,f){this.c=d
this.d=e
this.a=f},
b38:function b38(){this.c=this.a=this.d=null},
dMC:function dMC(d,e){this.a=d
this.b=e},
dMB:function dMB(){},
aa1:function aa1(d){this.a=d},
acB:function acB(d,e){this.a=d
this.b=e},
bC5:function bC5(){},
bC4:function bC4(d,e,f){this.a=d
this.b=e
this.d=f},
Zs:function Zs(d,e){this.a=d
this.b=e},
bCa:function bCa(d){this.a=d},
bBJ:function bBJ(d,e){this.a=d
this.b=e},
aIq:function aIq(d,e,f){this.a=d
this.b=e
this.c=f},
bOg:function bOg(d){this.a=d},
bOh:function bOh(d){this.a=d},
ejZ(d){var w=$.aB()
return new B.acC(d,A.ar(x.cl),w)},
acC:function acC(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.Y$=0
_.a4$=f
_.bc$=_.bn$=0},
bBU:function bBU(d){this.a=d},
bBV:function bBV(d,e,f){this.a=d
this.b=e
this.c=f},
acD:function acD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eop(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.U8(null,v+(w==null?0:w),d,e,f.i("U8<0>"))},
eS5(d){return d.length===0},
eYf(d,e){return d===e},
eVg(d,e,f){var w=d.a6O(0,e,!0)
return w},
aFk:function aFk(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=0
_.r=h
_.w=i
_.z=_.y=_.x=null
_.Q=0
_.as=1
_.ax=!1
_.cx=_.ch=_.ay=null
_.dy=_.cy=!1
_.go=_.fy=_.fx=null
_.id=j
_.k1=k
_.k2=l},
zT:function zT(){},
cCb:function cCb(d,e){this.a=d
this.b=e},
cC6:function cC6(d,e){this.a=d
this.b=e},
cC8:function cC8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cC7:function cC7(d){this.a=d},
cCa:function cCa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cC9:function cC9(d,e){this.a=d
this.b=e},
xe:function xe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
U8:function U8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aZp:function aZp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eoy(){var w=x.S
return new B.cBP(A.ar(w),A.K(w,x.m),A.K(w,x.hU),A.K(w,x.cu),A.K(w,x.kV),A.K(w,x.lf),A.K(w,x.gd),A.K(w,x.n5),A.K(w,x.dd))},
eoA(d){var w
d.a.toString
w=d.cH
if(w!=null)w.V(0)
d.d4=!1
d.eT=null
return},
e9_(d,e,f){d.a.toString
return e},
eSj(d){var w=d.x
d.eT=null
if(w!=null)d.a.toString
return},
eSn(d){return new B.cCt(d)},
eSi(d,e){d.dg=d.eH=null
d.a.toString
return!1},
eoz(d,e,f){d.a.toString
return!1},
eSq(d){return new B.cCw(d)},
eSl(d){return new B.cCr(d)},
eSm(d){return new B.cCs(d)},
eSf(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vI.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dr,w-1)
return!0}if(D.vH.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dr,w+1)
return!0}if(D.Rb.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
u=new A.bs(w,v).k(0,D.lF)||new A.bs(w,v).k(0,D.mJ)?-1:1
w=d.S
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dr,w+u)
return!0}if(D.pL.u(0,f)){B.H7(d,t,D.dr,1)
return!0}if(D.pK.u(0,f)){w=d.w.Q
w===$&&A.e()
w=w.length
d.a.toString
B.H7(d,C.Hp,D.dr,w)
return!0}if(D.am_.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nX)||new A.bs(w,v).k(0,D.pM))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kY)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){B.eoC(d,D.dr,!1,t)
return!0}break A}if(D.Re.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nX)||new A.bs(w,v).k(0,D.pM))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kY)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){B.eoB(d,D.dr,!1,t)
return!0}break A}if(D.lC.u(0,f)){B.aVl(d,new B.cCl(d))
return!0}if(D.lD.u(0,f)){B.aVl(d,new B.cCm(d))
return!0}if(D.kW.u(0,f)){B.aVl(d,new B.cCn(d))
return!0}if(D.kX.u(0,f)){B.aVl(d,new B.cCo(d))
return!0}if(D.GK.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nX)||new A.bs(w,v).k(0,D.pM))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kY)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){d.Gp()
return!0}break A}if(D.GL.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nX)||new A.bs(w,v).k(0,D.pM))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.M(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kY)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){d.PK()
return!0}}}return!1},
eSo(d){return new B.cCu(d)},
aVl(d,e){var w=d.gem(),v=w.a,u=new A.d7(new Float64Array(16))
u.c_(v)
e.$1(u)
w.cl(0,B.zU(w.ax,B.zU(d,u,null,!0),null,!1))},
eSk(d){return new B.cCq(d)},
eSh(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.M(k).i("bs<2>")
if(new A.bs(k,m).k(0,D.kY)||new A.bs(k,m).k(0,D.lE))d.a.toString
d.akq()
try{k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.M(k).i("bs<2>")
if(new A.bs(k,m).k(0,D.kY)||new A.bs(k,m).k(0,D.lE)){w=-(e.gjd().a+e.gjd().b)/120
v=Math.pow(1.2,w)
d.a.toString
u=1
t=(v-1)*u+1
k=d.a4
if(k!=null){m=d.d
m.toString
l=e.gbE(e)
m=m.a
m.toString
l=B.e8Z(m,l)
l.toString
m=d.at
m===$&&A.e()
k.aZX(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.gjd().a
q=-e.gjd().b
k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.M(k).i("bs<2>")
if((new A.bs(k,m).k(0,D.lF)||new A.bs(k,m).k(0,D.mJ))&&!J.D(q,0)&&J.D(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.x(p,o)
if(B.eoz(d,J.D(s,0)?n:J.eCh(n,s),!1))return
k=d.a4
if(k!=null){m=n
l=d.at
l===$&&A.e()
k.cdr(0,m,l)}}finally{d.amn()}},
eSr(d){return new B.cCx(d)},
eSg(d,e){var w,v,u,t,s
d.a.toString
d.akq()
try{d.a.toString
w=1
v=(e.gio(e)-1)*w+1
u=d.a4
if(u!=null){t=e.gen()
s=d.at
s===$&&A.e()
u.aZX(0,v,t,s)}}finally{d.amn()}},
eSp(d){return new B.cCv(d)},
zU(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.afJ(e,f,w)},
e8W(d,e,f,g){var w,v,u,t=new A.dT(new Float64Array(3))
t.ey(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bF7()
v=new Float64Array(3)
new A.dT(v).ey(g,g,g)
u=new A.d7(new Float64Array(16))
u.adC(t,w)
u.kl(v[0],v[1],v[2],1)
return u},
e8X(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.gem().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbr()
v=d.as
v.toString
return B.e8W(d,w,v,u)},
eSc(d,e,f,g){var w=d.as.fz(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ac(u,p,u+t,p+m)
case 1:return new A.ac(u,p,u+r,p+o)
case 2:v-=r
return new A.ac(v,p,v+r,p+o)
case 3:v=q-m
return new A.ac(u,v,u+t,v+m)
case 4:return new A.ac(u,p,u+s,p+n)
case 5:v=f.gaZo().a-r/2
return new A.ac(v,p,v+s,p+n)
case 6:v-=r
return new A.ac(v,p,v+s,p+n)
case 7:v=f.gbr().b-m/2
return new A.ac(u,v,u+s,v+n)
case 8:return A.en(f.gbr(),m,r)
case 9:v-=r
u=f.gbr().b-m/2
return new A.ac(v,u,v+s,u+n)
case 10:v=q-m
return new A.ac(u,v,u+s,v+n)
case 11:v=f.gbr().a-r/2
q-=m
return new A.ac(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.ac(v,q,v+s,q+n)
case 13:return f}},
eoD(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eSa(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.Sh}else w=e
v=d.x.a[f-1].d9(B.eoD(d))
if(w===C.duJ){r=v.gbr()
u=d.as
u.toString
return B.e8W(d,r,u,g)}if(r)t=d.Y
else{d.a.toString
t=D.W}s=B.eGq(t,v)
return B.e8X(d,B.eSc(d,w,s,g),null,g)},
a3j(d,e,f){var w=0,v=A.m(x.H)
var $async$a3j=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aVk(d,e,null,f,null),$async$a3j)
case 2:return A.k(null,v)}})
return A.l($async$a3j,v)},
aVk(d,e,f,g,h){return B.eS9(d,e,f,g,h)},
eS9(a0,a1,a2,a3,a4){var w=0,v=A.m(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aVk=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cCh(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eT=null
a0.amo();++a0.r
k=a0.f
k===$&&A.e()
k.sB(0,k.a);--a0.r
a0.cP=null
o=B.zU(a0,a1,a2,!0)
if(a3.a===0){a0.gem().cl(0,o)
u=!0
r=[1]
w=5
break}n=new A.JC(a0.gem().a,o)
j=n
e.a=new A.aZ(k,j,A.M(j).i("aZ<bq.T>"))
k.ai(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aX0(B.BT(o,h,0).gbr())
i=h}}l=i
g=new B.cCf(e,a0,n,m,a4,l,a2)
q=g
a0.cP=g
k.z=D.dz
w=7
return A.b(k.iJ(1,D.dB,a3).gWX(),$async$aVk)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a2(d) instanceof A.SL){u=!1
r=[1]
w=5
break}else throw d
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
e=e.a
if(e!=null)e.a.T(0,p)
if(q!=null){e=a0.cP
k=q
k=e==null?k==null:e===k
e=k}else e=!1
if(e)a0.cP=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVk,v)},
eSb(d,e,f){var w,v,u,t,s,r=d.gem(),q=r.a,p=d.as
p.toString
w=B.BT(q,p,f)
q=e.a
p=e.b
if(w.k(0,new A.x(q,p))&&w.k(0,new A.x(e.c,e.d)))return r.a
v=e.c
u=w.c
t=w.a
s=u-t
if(v-q<=s&&e.d-p<w.d-w.b){if(!(q<t))q=v<u?t:t+v-u
v=w.b
if(!(p<v)){p=e.d
u=w.d
p=p<u?v:v+p-u}return B.e8X(d,new A.ac(q,p,q+s,p+(w.d-v)).d9(f/r.a.a[0]),null,null)}return B.e8X(d,e,f,null)},
eSd(d,e,f,g){var w=B.eSb(d,e,g)
if(w===d.gem().a)return B.a3j(d,w,f)
return B.a3j(d,B.e9_(d,w,null),f)},
H7(d,e,f,g){return B.eSe(d,e,f,g)},
eSe(d,e,f,g){var w=0,v=A.m(x.H),u,t,s
var $async$H7=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.e()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.Hp}g=t}else s.b=g
d.S=g
u=new B.cCi(s,d,d.gem().a.a[0])
w=2
return A.b(B.aVk(d,u.$0(),s.a,f,u),$async$H7)
case 2:if(i)d.alU(s.b)
return A.k(null,v)}})
return A.l($async$H7,v)},
cCj(d,e,f,g){var w=0,v=A.m(x.H),u,t,s,r
var $async$cCj=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=new A.dT(new Float64Array(3))
r.ey(-e.a*g,-e.b*g,0)
u=A.bF7()
t=new Float64Array(3)
new A.dT(t).ey(g,g,g)
s=new A.d7(new Float64Array(16))
s.adC(r,u)
s.kl(t[0],t[1],t[2],1)
r=d.as
r.toString
d.ZT(r,g)
r=d.as
r.toString
w=2
return A.b(B.a3j(d,d.afI(s,r),f),$async$cCj)
case 2:return A.k(null,v)}})
return A.l($async$cCj,v)},
cCp(d,e,f,g){var w=d.as
w.toString
d.ZT(w,f)
w=d.as
w.toString
return B.a3j(d,B.e9_(d,B.e8W(d,e,w,f),null),g)},
eoC(d,e,f,g){var w=d.gem(),v=w.a,u=d.as
u.toString
u=B.e7j(v,u)
return B.cCp(d,u,d.aDM(w.a.a[0],!1,!0),e)},
eoB(d,e,f,g){var w=d.gem(),v=w.a,u=d.as
u.toString
u=B.e7j(v,u)
return B.cCp(d,u,d.aDM(w.a.a[0],!1,!1),e)},
e90(d){var w=d.c.gaC()
if(!(w instanceof A.ax))return null
return w},
e8Z(d,e){var w,v,u
try{w=B.e90(d)
if(w==null)return null
v=w.fs(e)
return v}catch(u){return null}},
cCk(d,e){var w,v,u
try{w=B.e90(d)
if(w==null)return null
v=A.e_(w.bW(0,null),e)
return v}catch(u){return null}},
MS(d,e){var w,v,u,t=B.e8Z(d,e)
if(t==null)return null
w=d.gem().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.x((t.a+-u)*v,(t.b+-w)*v)},
e8Y(d,e){var w=d.gem().a.a,v=w[0]
return new A.x(e.a*v+w[12],e.b*v+w[13])},
eWC(d,e,f,g){return B.f7f(d,e,f)},
eoF(d){var w,v=d.gem().a,u=d.as
u.toString
w=B.BT(v,u,0)
u=d.a.f
return B.eM6(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bH)},
aVn(d,e,f){var w,v=B.cCk(d,B.e8Y(d,new A.x(e.a,e.b)))
if(v==null)return null
w=B.cCk(d,B.e8Y(d,new A.x(e.c,e.d)))
if(w==null)return null
return A.wQ(f.fs(v),f.fs(w))},
eSx(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.e94(d,!0,!0)
r=d.gem()
w=r.a
v=d.as
v.toString
u=B.BT(w,v,0)
t=d.dL
if(t==null||d.fS!==r.a.a[0]){d.dL=u.gbr()
d.fS=r.a.a[0]}else if(u.gbr().an(0,t).gdw()*r.a.a[0]>=8){d.mO=u.gbr().an(0,t)
d.dL=u.gbr()}w=d.a.f
v=B.eoF(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ae(s,null,x.w).w
d.a.toString
B.eoG(d,e,d.id,v,!0,D.r9,w.xr,r*s.b,u)},
eSD(d){return new B.cD_(d)},
cCY(d){return new B.cCZ(d)},
e94(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.gem().a
u=d.as
u.toString
t=w.Lx(B.BT(v,u,0))}else t=D.d3
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fD(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aXO(q,p,t)
w=A.ar(x.S)
for(v=J.ag(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.chL(w)},
eoG(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a3k(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tY.kg()
r.b=D.ay
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.K(x.S,x.fL):d6
p=x.S
o=J.bI(d7.y.Lx(e5),new B.cCG(),p).di(0)
d9.b=o
n=o.bZ(0,0,new B.cCH(d7,e5))
for(o=d9.b,o=A.ce(o,o.r,A.M(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.Hq)j.b.V(0)}o=d9.w
m=A.M(o).i("bz<1>")
m=A.I(new A.bz(o,m),m.i("L.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.J)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.V(0)
k.b.V(0)}}}g=d7.y.Lx(e0)
if(w){d7.a.toString
w=d7.gHt()
o=A.a([],x.G)
for(m=J.ag(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.e()
o.push(k[l])}o=w.gajl()
w.a.a.toString
o.cgE(C.cBo)
f=w.e
if(f!=null)o=o.b.h(0,f.gc5())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a3}}w=J.d2(g)
e=w.e2(g,new B.cCI(),p).di(0)
d=new B.cCF(e5,new B.cCR(e5),new B.cCQ(e5,d7))
o=d9.c
m=A.M(o)
l=m.i("bw<1,2>")
a0=A.I(new A.bw(o,l),l.i("L.E"))
D.c.bg(a0,new B.cCJ(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.J)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.acz(e.k(0,a2),a3)}}l=d9.e
k=A.M(l)
a2=k.i("bw<1,2>")
a2=A.I(new A.bw(l,a2),a2.i("L.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.J)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.acz(a4,a4)}for(a2=A.cs(d9.garO(),p),a3=d9.x,a2.v(0,new A.bz(a3,A.M(a3).i("bz<1>"))),a3=d9.y,a2.v(0,new A.bz(a3,A.M(a3).i("bz<1>"))),a2=A.ce(a2,a2.r,A.M(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Us(a5)
d9.a7w(a5)}}p=A.cs(new A.bz(o,m.i("bz<1>")),p)
p.v(0,new A.bz(l,k.i("bz<1>")))
D.c.v(v,new A.W(p,new B.cCK(e),A.M(p).i("W<1>")))
d7.a.toString
for(w=w.gU(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.e()
a9=a5[a3]
if(a7==null)a7=a9.gc5()
a6=a9.gc5()
if(!a9.gj8())t.push(a9.gc5())
b0=o.h(0,a9.gc5())
b1=l.h(0,a9.gc5())
b2=d7.a.f.RG
if(b2==null)b2=new B.cCL(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bn.f)
b4=B.e91(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9)*d9.b.a)
if(m){d7.a.toString
d8.cM(new A.ac(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc5())
a5=!a3
if(a5){b5=b0.a
$.as()
b6=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
b6.z=e2
d8.ri(b5,new A.ac(0,0,b5.c,b5.d),a8,b6)}else{$.as()
b5=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
b5.r=A.dB(d7.gakf()).gB(0)
d8.cM(a8,b5)}b7=a9.gdj(a9)>0&&a9.gbf(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gdj(a9),(a8.d-a8.b)/a9.gbf(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.e91(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9))?b8:b4
if(!a9.gj8())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aXT(a9,a8,b4))
a3=b7>b9
c1=a3?B.eSz(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bF(k.save())
k.clipRect(A.hx(a8),$.lM()[1],!0)
a5=b1.a
a3=a3.b
if(!a8.u(0,c2)){b5=a8.a
b6=c2.a
c3=a8.c-b5
c4=c2.c-b6
c5=a8.b
c6=c2.b
c7=a8.d-c5
c8=c2.d-c6
c8=new A.ac(b5+(a3.a-b6)*c3/c4,c5+(a3.b-c6)*c7/c8,b5+(a3.c-b6)*c3/c4,c5+(a3.d-c6)*c7/c8)
a3=c8}b5=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
b5.z=e2
d8.ri(a5,new A.ac(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc5())){a3=a9.gc5()
q.n(0,a3,B.eSu(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc5()
d7.a.toString
c9=B.amy(d7,h,!0,new B.cCM(d9,h,d7))
if(c9!=null){d0=d7.bFU(a9.gc5())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aw(a3).X.b
if(a5==null){a3=a3.a0(a2)
a3=(a3==null?D.nw:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.Cw
for(a3=new A.oE(d0.aTW().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.Zu(B.Zv(c5.a.c,c6+c4.c,c6+c7),a9,new A.al(b5,c3))
c6=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
c6.r=d1.gB(0)
d8.cM(new A.ac(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gHt().a.a.toString
a3=d7.a.f.aG
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.bg(u,new B.cCN(d))
if(D.c.aN(u,new B.cCO(d9))){w=d9.garO()
w=A.I(w,A.M(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.J)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aRQ(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.J)(u),++i){d3=u[i]
d2=B.eSy(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.e()
d5=w[d4-1]
d9.cfP(v,e3,d5,new B.cCP(d7,d5))}}d7.a.toString
if(p){d7.eN=new B.cBo(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDY().f7(0)}},
eSu(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.gj8())return new B.Ud(l,C.fvr,v,0,D.cC)
if(i!=null){w=i.a?h:v
return new B.Ud(l,C.fvt,w,i.c,i.b)}if(g.gdj(g)*k<1||g.gbf(g)*k<1)return new B.Ud(l,C.fvq,v,0,D.cC)
return new B.Ud(l,C.fvs,f?v:j,k,D.cC)},
eSv(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.Sk
w=a3.a
if(!w.c.b.u(0,a3.iv))return C.t2
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.t2
w=a3.gem().a
t=a3.as
t.toString
s=B.BT(w,t,0)
r=u.Lx(s)
w=J.R(r)
if(w.gae(r))return C.duX
q=a3.eN
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.t2
p=a3.id
A:for(w=w.gU(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.t2
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.e()
if(!d[h].gj8()&&j.W(0,g)){i=e
continue A}return C.t2
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.t2
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.t2}}return i?C.duY:C.duZ},
eSF(d){d.a.toString
return!1},
eSA(d,e){var w=A.aw(e).X.b
if(w==null){w=e.a0(x.bE)
w=(w==null?D.nw:w).x}return w==null?D.Cw:w},
amy(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.e()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.e()
if(!t[e-1].gj8())return v
t=d.p4
w=t==null?v:t.h_(0,e)
if(w!=null)return w
B.aVo(d,e,!1,g==null&&f?B.eSC(d):g)
return v},
aVo(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cCE(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.e()
q=e>q.length}if(q)return A.dx(null,x.Q)
q=t.Q
q===$&&A.e()
if(!q[e-1].gj8())return A.dx(null,x.Q)
w=s.h_(0,e)
if(w!=null)return A.dx(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.el()
u.sfc(B.aJQ(d,new B.cCC(r,e,t,s,g,d),x.Q).fe(new B.cCD(d,e,u)))
r=u.bq()
q.n(0,e,r)
return r},
eSw(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.az!==C.K6&&B.aVr(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.aoB(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.e()
q=r[t]
p=B.amy(d,q.gc5(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.ba(r,r.gD(0),o.i("ba<b7.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b7.E");r.t();){j=r.d
j=B.Zu((j==null?o.a(j):j).d,q,new A.al(m,k))
if(new A.ac(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eSB(d){return new B.cCW(d)},
kd(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.gem().a)
w=d.d
if(w!=null)w.gDY().f7(0)},
eSC(d){return new B.cCX(d)},
eoE(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
e91(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ag(Math.min(d.gkO().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
eoH(d,e,f,g,h,i){var w,v
if(!B.a3k(d,e)){g.m()
return!1}w=g.a
v=h.c1o(0,!0,e.b.k(0,f),new B.cCV(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.m()
return!1}g.c=v
return!0},
eSy(d,e,f,g,h){var w,v,u,t
if(!B.a3k(d,e))return!1
w=f.gdj(f)*g
v=f.gbf(f)*g
if(w<1||v<1)return!1
if(!B.e92(d,e.x,f.gc5(),g))return!1
if(!e.c.W(0,f.gc5()))u=!h||e.b.k(0,f.gc5())
else u=!1
if(u){B.aVm(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc5())
if(t!=null)t.V(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.n(0,f.gc5(),A.cD(d.a.f.cH.e,new B.cCS(d,e,f,w,v,g)))
return!0},
aVm(d,e,f,g,h,i){return B.eSs(d,e,f,g,h,i)},
eSs(d,e,f,g,a0,a1){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aVm=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a3k(d,e)){w=1
break}if(!B.e92(d,e.x,f.gc5(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc5())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a7Z()
o=e.b.k(0,f.gc5())?C.Si:C.Hq
if(!e.c04(f.gc5(),p,o)){w=1
break}e.bZG(f.gc5(),p)
n=null
m=0
t=3
w=6
return A.b(A.e6v(new B.cCy(h,d,p,n,f,e,o,q,m),x.H),$async$aVm)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
h=f.gc5()
e.r.H(0,h)
k=e.f
j=k.h(0,h)
i=j==null
if(!i)J.ll(j,p)
i=i?null:J.bE(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.kd(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDY().f7(0)}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVm,v)},
eSz(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a3k(d,a0))return f
w=d.x.a[a1.gc5()-1]
v=w.h6(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.e91(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.evd(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkO().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.k.dr(p/12*o))
u=new B.cCU(e,n,w,v)
m=a0.e.h(0,a1.gc5())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aRP(a1.gc5())
return new A.a3A(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc5())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a3A(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc5())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.evd(w,v,e.a,Math.min(n,D.m.ag(d.gkO().cgm(),12)))
if(j==null)return f
i=new A.a3A(!1,j.b,e.a)
if(!B.e92(d,r,a1.gc5(),j))return i
e=t.h(0,a1.gc5())
if(e!=null){e.a.V(0)
e.b.V(0)}h=a1.a7Z()
g=A.el()
g.sfc(new B.aVi(A.cD(d.a.f.cH.f,new B.cCT(a0,a1,g,d,h,j)),h,j))
t.n(0,a1.gc5(),g.bq())
return i},
cCz(d,e,f,g,h){return B.eSt(d,e,f,g,h)},
eSt(a3,a4,a5,a6,a7){var w=0,v=A.m(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cCz=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cCA(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cCB(a3,a7,a4,a5,a6)
f=a6.a
e=a6.c
p=(f.c-f.a)*e
o=(f.d-f.b)*e
if(!isFinite(p)||!isFinite(o)){q.$0()
u=null
w=1
break}n=a6.d
m=a6.e
l=a6.f
k=a6.r
if(l<1||k<1){u=null
w=1
break}j=0
a3.a.toString
j=(j|512)>>>0
i=null
f=a3.gkO()
d=a4.b.k(0,a5.gc5())&&a3.gkO().e<=a3.gkO().f
h=f.chD(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gakf()
a3.a.toString
w=7
return A.b(B.Zq(a5,C.vT,f,a7,null,j,o,p,k,C.Si,l,n,m),$async$cCz)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.MQ(a6,i,e,A.n(a5.gdj(a5))+"x"+A.n(a5.gbf(a5))+"/"+a5.gmk().a)
i=null
if(!a1.$0()){g.m()
u=null
r=[1]
w=5
break}if(!B.eoH(a3,a4,a5.gc5(),g,h,!0)){u=null
r=[1]
w=5
break}u=g
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
a2=s.pop()
if(!a7.a)q.$0()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
f=i
if(f!=null)f.m()
h.m()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$cCz,v)},
e92(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.D(v.c,g))return v.a<3&&!v.gaqr()
w=e.H(0,f)
if(w!=null)w.m()
return!0},
e93(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.D(w.c,g)){if(!v)w.m()
w=new B.rK(g,h.i("rK<0>"))
e.n(0,f,w)}w.cfl(B.eSE(d))},
eSE(d){return new B.cD0(d)},
eoQ(d,e,f){d.bm=e
d.b7=f
B.kd(d,!1)},
eSL(d,e){if(d.bQ&&d.bp!==D.h_)return
d.az=C.K6
d.aG=!1
d.bm=null
d.x1=B.a3l(d,B.MS(d,e.a))
d.x2=null
B.MT(d,!0)
d.a3R()},
eST(d){return new B.cEe(d)},
eSU(d){return new B.cEf(d)},
eSS(d){return new B.cEd(d)},
eoO(d,e){var w
if(d.az!==C.K6)return
w=B.a3l(d,e)
if(w!=null){d.x2=w
B.MT(d,!0)}},
MT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gWk()
w=d.x1
v=d.x2
if(w==null||v==null)d.ad=d.af=null
else{u=w.a
t=u.a
s=v.a.a
if(t===s){s=d.w.Q
s===$&&A.e();--t
r=s[t]
q=d.x.a[t]
t=w.b
s=v.b
p=u.Gg(t,s)
o=u.c
n=B.bCl(o[p.b],r,q)
m=p.gaUt()
m=m==null?i:m.f
d.ad=new B.nG(n,m==null?C.mQ:m,C.vU,u,t)
t=B.bCl(o[p.c-1],r,q)
o=p.gaWt()
o=o==null?i:o.f
d.af=new B.nG(t,o==null?C.mQ:o,C.Sj,u,s)}else{u=t<s
l=u?w:v
k=u?v:w
u=l.a
t=l.b
s=u.c
o=s.length
s=s[t]
n=d.w.Q
n===$&&A.e()
m=u.a-1
m=B.bCl(s,n[m],d.x.a[m])
o=new B.qb(u,t,o).gaUt()
s=o==null?i:o.f
d.ad=new B.nG(m,s==null?C.mQ:s,C.vU,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.e()
n=u.a-1
n=B.bCl(s,o[n],d.x.a[n])
o=new B.qb(u,0,t+1).gaWt()
s=o==null?i:o.f
d.af=new B.nG(n,s==null?C.mQ:s,C.Sj,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aIG()
B.kd(d,!1)}},
a3l(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.aoB(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.J)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.e()
n=o[q]
m=B.amy(d,q+1,!0,new B.cDL(d))
if(m==null)continue
o=p.a
l=p.b
k=B.bAh(new A.x(u+-o,t+-l),n,new A.al(p.c-o,p.d-l))
j=s.aUJ(m).aX1(m.c,k,8)
if(j!=null)return new B.JY(m,j)}return null},
aVr(d){var w
d.a.toString
w=d.bp
return w===D.dn},
a3k(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.uk}return w},
amA(d,e){var w,v,u,t
if(d.uk===e)return
d.uk=e
if(e)return
w=d.k1
w.Ur()
w.aok()
w.b.a9(0)
d.mb=d.mP=null
v=w.c
v=A.I(new A.bs(v,A.M(v).i("bs<2>")),x.m)
w=w.e
D.c.v(v,new A.bs(w,A.M(w).i("bs<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.J)(v),++u){t=v[u].c
if(t!=null)t.acz(!1,!1)}},
eSM(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.cE3(c2,c3),c0=new B.cE2(b9,c2,c3),c1=B.e90(c2)
c2.a.toString
c2.gWk()
w=c1==null||c2.ad==null||c2.af==null
if(w){B.amA(c2,!1)
return c0.$0()}v=B.aVn(c2,c2.ad.a,c1)
u=B.aVn(c2,c2.af.a,c1)
if(v==null||u==null){B.amA(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aVr(c2)||c2.b2===D.dn)&&c2.az!==C.K6){c2.a.toString
l=B.eSP(c2)
w=c2.ad
if(w!=null){if(c2.az===C.hN)k=C.aoe
else k=c2.hP===C.hN?C.aod:C.aoc
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.af
if(w!=null){if(c2.az===C.i3)k=C.aoe
else k=c2.hP===C.i3?C.aod:C.aoc
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.hZ=c2.jM=null
w=c2.az
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auf(0,j)?C.hN:C.i3
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auf(0,j)?C.i3:C.hN
break
default:break}i=new B.cE4()
h=new B.cE5(c4)
g=new B.cDM(c4,h)
c2.a.toString
j=w===C.hN
f=!j
e=!f||w===C.i3
d=b8
if(e){if(j){e=c2.ad
e.toString
a0=e}else if(w===C.i3){e=c2.af
e.toString
a0=e}else{if(c2.av===C.hN){e=c2.ad
e.toString}else{e=c2.af
e.toString}a0=e}e=c2.b2
if(e===D.dn){e=B.eSW(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.BX)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.hZ
j.toString
a4=j}else{j=c2.jM
j.toString
a4=j}j=c2.mb
j=j==null?b8:new A.al(j.c-j.a,j.d-j.b)
a5=g.$8$margin$marginOnBottom$marginOnTop(j,a3,a4,a0,c2.bO,10,80,20)
if(a5==null)a5=D.G
a6=c2.bO
j=c2.mb
j=j==null?b8:new A.al(j.c-j.a,j.d-j.b)
if(j!=null){e=a6.a
a6=new A.x(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eSR(c2)
a7=j.$3(a0,C.BX,a6)
a8=B.eSI(c2,c3,a7,C.BX)
l=B.eSQ(c2)
d=l.$7(c3,a0,C.BX,a8,new A.al(a7.c-a7.a,a7.d-a7.b),c2.bO,a5)
if(d!=null&&!i.$1(d)){j=c2.mP!=null?D.dr:D.a_
d=A.awf(b8,new B.Mo(d,new B.cDN(c2,c3),new A.z("magnifier",x.O)),D.ac,j,C.fkr,a5.a,b8,a5.b,b8)
c2.mP=c2.mb}}else c2.mb=c2.mP=null}j=d!=null
B.amA(c2,j)
c2.a.toString
e=c2.b2
a1=c2.bm
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dn&&c2.ad!=null&&c2.af!=null&&c2.az===C.l9
if(b1)c2.b7=C.ao9}e=!1
if(b1)if(c2.az===C.l9){if(a9){e=c2.av
e=e===C.hN||e===C.i3||c2.aG}else e=!0
e=e&&c5}if(e){b2=b0?c2.aXb(c3,a1):b8
e=c2.aU
if(!e&&b2!=null)b3=b2
else{if(e){c2.aU=!1
e=c2.jM
b3=e==null?b8:new A.x(e.c,e.d)
if(b3==null){e=c2.hZ
b3=e==null?b8:e.gbr()}}else b3=b8
if(b3==null)b3=c2.bO
e=c2.hZ
if(e!=null&&c2.jM!=null){a1=c2.ad
switch(a1==null?b8:a1.b){case C.mQ:if(e.d9(16).k(0,b3))b3=new A.x(v.a+0,v.d+8)
b4=v.jH(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jM
b3=new A.x(e.c,e.d)}e=c2.jM
if(e.d9(16).k(0,b3))b3=new A.x(e.c,e.d)
break
case C.Hr:case C.zQ:b5=b3.an(0,e.gbr()).gpV()
a1=c2.jM
b3=b5<b3.an(0,a1.gbr()).gpV()?new A.x(e.a+8,e.d+8):new A.x(a1.c+8,a1.b+8)
break}c2.bm=c2.cbJ(c3,b3)}}b6=b9.$3(b3,b8,c2.b7)
if(b6!=null&&!i.$1(b6)){e=c2.av
a1=e===C.hN
if(a1)a0=c2.ad
else a0=e===C.i3?c2.af:b8
a3=a1?v:u
a4=a1?c2.hZ:c2.jM
e=c2.A9
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.al(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.al(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bO)
b7=e==null?D.G:e}b6=A.b9(b8,new B.Mo(b6,new B.cDO(c2,c3),new A.z("contextMenu",x.O)),b8,C.fkq,b7.a,b8,b7.b,b8)}else c2.A9=null}else b6=b8
if(!f||w===C.i3)c2.av=w
w=A.a([],x.p)
if(n!=null){f=c2.az===C.hN?C.avj:C.avi
w.push(A.b9(r,A.kH(A.cb(b8,new B.Mo(n,new B.cDP(c2,c3),new A.z("anchorA",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eoP(c2),b8,new B.cDV(c2),new B.cDW(c2),new B.cDX(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cDY(c2),new B.cDZ(c2),new B.cE_(c2),!0),b8,C.fko,t,s,b8,b8))}if(m!=null){f=c2.az===C.i3?C.avj:C.avi
w.push(A.b9(b8,A.kH(A.cb(b8,new B.Mo(m,new B.cE0(c2,c3),new A.z("anchorB",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eoP(c2),b8,new B.cE1(c2),new B.cDQ(c2),new B.cDR(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cDS(c2),new B.cDT(c2),new B.cDU(c2),!0),b8,C.fkp,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eSW(d){return new B.cEh(d)},
aVp(d,e,f,g){var w,v=null,u={},t=B.eSA(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.X(t.j(0.7),!0)
break
case 2:w=new A.X(t.j(1),!1)
break
case 1:w=new A.X(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.cF(v,v,v,new B.a2h(new B.cDG(u,f),new B.cDH(),v),new A.al(30,30))},
eSH(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vU){w=new A.bo($.as().r,D.a8,v,v,A.a([],w))
w.I(new A.ci(30,0))
w.I(new A.b2(30,30))
w.I(new A.b2(0,30))
w.I(new A.du())
return B.aVp(d,e,w,g)}else{w=new A.bo($.as().r,D.a8,v,v,A.a([],w))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(0,30))
w.I(new A.du())
return B.aVp(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vU){w=new A.bo($.as().r,D.a8,v,v,A.a([],w))
w.I(new A.ci(0,30))
w.I(new A.b2(30,30))
w.I(new A.b2(0,0))
w.I(new A.du())
return B.aVp(d,e,w,g)}else{w=new A.bo($.as().r,D.a8,v,v,A.a([],w))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(30,30))
w.I(new A.du())
return B.aVp(d,e,w,g)}case 3:w=new A.bo($.as().r,D.a8,v,v,A.a([],x.v))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(30,30))
w.I(new A.b2(0,30))
w.I(new A.du())
return B.aVp(d,e,w,g)}},
eSP(d){return new B.cE9(d)},
eSK(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.e()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gmk().a&1){case 0:s=new A.X(w,v)
break
default:s=new A.X(v,w)
break}u=e.b
A:{if(C.mQ===u||C.Hr===u||C.Hs===u){s=new A.aJ(s.b,2,0.2)
break A}if(C.zQ===u){s=new A.aJ(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ac(q.a-w,q.b-s,q.c+w,q.d+s)},
eSR(d){return new B.cEc(d)},
eSI(d,e,f,g){return A.d8(new B.cDJ(f,d))},
eSQ(d){return new B.cEa(d)},
eSG(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.j1(new B.cDE(f),D.D_,s,s))
p=f.f.aG
if(!p)q.push(new A.j1(new B.cDF(f),D.D0,s,s))
d.a.toString
if(q.length===0)return s
w=A.eJ(e,D.bR,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.J)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eSJ(d,o==null?u.gdM(0).b:o,w)
t=u.gdM(0)
r.push(new A.j1(u.a,s,t,o))}else r.push(u)}return new A.bM(D.aI,s,s,B.ewM(e,new A.VV(r,new A.SG(f.b,f.c),s)),s)},
eSO(d){return new B.cE8(d)},
eSJ(d,e,f){var w,v=null,u="Select all",t="Search Web"
switch(e.a){case 0:w=f==null?v:"Cut"
if(w==null)w="Cut"
break
case 1:w=f==null?v:"Copy"
if(w==null)w="Copy"
break
case 2:w=f==null?v:"Paste"
if(w==null)w="Paste"
break
case 3:w=f==null?v:u
if(w==null)w=u
break
case 4:w=f==null?v:"Delete"
if(w==null)w="Delete"
break
case 5:w=f==null?v:"Look Up"
if(w==null)w="Look Up"
break
case 6:w=f==null?v:t
if(w==null)w=t
break
case 7:w=f==null?v:"Share"
if(w==null)w="Share"
break
case 8:w=f==null?v:"Scan text"
if(w==null)w="Scan Text"
break
case 9:w=""
break
default:w=v}return w},
aVq(d){var w=d.bX
if(w!=null)w.aR(0)
d.bH=null
d.az=C.l9
d.a.toString
B.amA(d,!1)},
eoP(d){return new B.cEb(d)},
e95(d){var w=d.bH
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.eoN(d,B.MS(d,w))},
eSN(d,e){var w,v,u,t,s,r=D.k.K((e.a-d.L.a)/1e6,0,0.05)
d.L=e
w=d.bH
v=d.as
if(w==null||v==null)return
u=B.e8Z(d,w)
if(u==null)return
t=new B.cE7()
s=new A.x(t.$2(u.a,v.a),t.$2(u.b,v.b)).aY(0,r)
if(!s.u(0,D.G))B.aVl(d,new B.cE6(s,d))
B.e95(d)},
eSV(d){return new B.cEg(d)},
eoJ(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a3l(d,e)
if(l!=null)return l
w=d.y.aX0(e)
v=d.x.a
if(w==null)return m
u=B.amy(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.an(0,new A.x(s,r))
p=d.w.Q
p===$&&A.e()
o=B.bAh(q,p[w],new A.al(t.c-s,t.d-r))
n=d.p2.aUJ(u).cby(u.c,o)
return n==null?m:new B.JY(u,n)},
eoL(d,e,f){var w,v,u,t,s,r,q
if(d.bQ&&d.bd==null)return
w=f.a
v=B.MS(d,w)
u=e===C.hN
t=u?d.ad:d.af
if(v==null||t==null)return
s=t.a
r=B.a3l(d,s.gbr())
if(r==null)return
q=d.bd
if(q!=null)q.V(0)
d.bd=null
d.bQ=!1
B.aVq(d)
d.az=e
d.aG=!1
d.bm=null
if(u){d.y2=new A.x(s.a,s.b).an(0,v)
d.x1=r}else{d.y2=new A.x(s.c,s.d).an(0,v)
d.x2=r}d.bH=w
d.L=D.a_
w=d.bX;(w==null?d.bX=d.mM(B.eSV(d)):w).hc(0)
B.MT(d,!0)
d.a3R()
d.a.toString},
eoN(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.az
if(w===C.hN){w=d.y2
w.toString
v=B.eoJ(d,e.ak(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.D(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i3){w=d.y2
w.toString
u=B.eoJ(d,e.ak(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.D(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.MT(d,!0)
return!0},
eoM(d,e,f){if(d.bQ)return
if(d.bH==null)return
d.bH=f.a
d.bm=null
B.e95(d)
if((e===C.hN?d.ad:d.af)!=null)d.a.toString},
eoK(d,e,f){if(d.bH==null)return
B.eoN(d,B.MS(d,f.a))
B.aVq(d)
if((e===C.hN?d.ad:d.af)!=null)d.a.toString
d.az=C.l9
d.aG=!1
B.MT(d,!0)},
cDK(d,e){B.aVq(d)
B.amA(d,!1)
d.bm=d.ad=d.af=d.x1=d.x2=null
d.aG=!1
B.MT(d,e)},
e7j(d,e){var w=d.a
return new A.x(e.a/2-w[12],e.b/2-w[13]).fz(0,w[0])},
BT(d,e,f){var w=B.e7j(d,e),v=f*2,u=d.a[0]
return A.en(w,(e.b-v)/u,(e.a-v)/u)},
eM6(d,e,f){return new A.ac(d.a-e,d.b-f,d.c+e,d.d+f)},
eur(d){var w,v
if(d==null)return
w=A.aA(d)
v=d.a
if(w===C.faf){v.toString
B.kd(v,!1)}else{v.toString
B.kd(v,!0)}},
f42(d,e){var w,v=d.a,u=v==null?null:v.cP
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
EU:function EU(d,e){this.a=d
this.b=e},
aVt:function aVt(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.Y$=0
_.a4$=f
_.bc$=_.bn$=0},
cEj:function cEj(d){this.a=d},
BU:function BU(d){this.a=null
this.b=d
this.c=$},
bCw:function bCw(d){this.a=d},
cBP:function cBP(d,e,f,g,h,i,j,k,l){var _=this
_.a=!1
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l},
cBS:function cBS(){},
cBT:function cBT(){},
cBU:function cBU(){},
cBV:function cBV(){},
cBQ:function cBQ(){},
cBW:function cBW(d){this.a=d},
cC1:function cC1(){},
cC0:function cC0(d,e,f){this.a=d
this.b=e
this.c=f},
cBR:function cBR(d){this.a=d},
cBX:function cBX(d){this.a=d},
cC_:function cC_(){},
cBY:function cBY(d){this.a=d},
cBZ:function cBZ(d){this.a=d},
rK:function rK(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
ao_:function ao_(){},
aVi:function aVi(d,e,f){this.a=d
this.b=e
this.c=f},
a4u:function a4u(d,e){this.a=d
this.b=e},
Ud:function Ud(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBo:function cBo(d,e,f){this.a=d
this.b=e
this.c=f},
qE:function qE(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
MQ:function MQ(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
ccJ:function ccJ(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cCt:function cCt(d){this.a=d},
cCw:function cCw(d){this.a=d},
cCr:function cCr(d){this.a=d},
cCs:function cCs(d){this.a=d},
cCu:function cCu(d){this.a=d},
cCl:function cCl(d){this.a=d},
cCm:function cCm(d){this.a=d},
cCn:function cCn(d){this.a=d},
cCo:function cCo(d){this.a=d},
cCq:function cCq(d){this.a=d},
cCx:function cCx(d){this.a=d},
cCv:function cCv(d){this.a=d},
cCh:function cCh(d,e){this.a=d
this.b=e},
cCf:function cCf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cCg:function cCg(d,e){this.a=d
this.b=e},
cCi:function cCi(d,e,f){this.a=d
this.b=e
this.c=f},
bBW:function bBW(d,e){this.a=d
this.c=e},
cBO:function cBO(d){this.a=d},
aVg:function aVg(d,e,f){this.f=d
this.b=e
this.a=f},
a2h:function a2h(d,e,f){this.b=d
this.c=e
this.a=f},
c6o:function c6o(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
c6p:function c6p(d){this.a=d},
cD_:function cD_(d){this.a=d},
cCZ:function cCZ(d){this.a=d},
cCG:function cCG(){},
cCH:function cCH(d,e){this.a=d
this.b=e},
cCI:function cCI(){},
cCQ:function cCQ(d,e){this.a=d
this.b=e},
cCR:function cCR(d){this.a=d},
cCF:function cCF(d,e,f){this.a=d
this.b=e
this.c=f},
cCJ:function cCJ(d,e){this.a=d
this.b=e},
cCK:function cCK(d){this.a=d},
cCL:function cCL(d){this.a=d},
cCM:function cCM(d,e,f){this.a=d
this.b=e
this.c=f},
cCN:function cCN(d){this.a=d},
cCO:function cCO(d){this.a=d},
cCP:function cCP(d,e){this.a=d
this.b=e},
cCE:function cCE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCC:function cCC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCD:function cCD(d,e,f){this.a=d
this.b=e
this.c=f},
cCW:function cCW(d){this.a=d},
cCX:function cCX(d){this.a=d},
cCV:function cCV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCS:function cCS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCy:function cCy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cCU:function cCU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCT:function cCT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCA:function cCA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCB:function cCB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cD0:function cD0(d){this.a=d},
cEe:function cEe(d){this.a=d},
cEf:function cEf(d){this.a=d},
cEd:function cEd(d){this.a=d},
cDL:function cDL(d){this.a=d},
cE3:function cE3(d,e){this.a=d
this.b=e},
cE2:function cE2(d,e,f){this.a=d
this.b=e
this.c=f},
cE4:function cE4(){},
cE5:function cE5(d){this.a=d},
cDM:function cDM(d,e){this.a=d
this.b=e},
cDN:function cDN(d,e){this.a=d
this.b=e},
cDO:function cDO(d,e){this.a=d
this.b=e},
cDY:function cDY(d){this.a=d},
cDZ:function cDZ(d){this.a=d},
cE_:function cE_(d){this.a=d},
cDW:function cDW(d){this.a=d},
cDX:function cDX(d){this.a=d},
cDV:function cDV(d){this.a=d},
cDP:function cDP(d,e){this.a=d
this.b=e},
cDS:function cDS(d){this.a=d},
cDT:function cDT(d){this.a=d},
cDU:function cDU(d){this.a=d},
cDQ:function cDQ(d){this.a=d},
cDR:function cDR(d){this.a=d},
cE1:function cE1(d){this.a=d},
cE0:function cE0(d,e){this.a=d
this.b=e},
cEh:function cEh(d){this.a=d},
cDG:function cDG(d,e){this.a=d
this.b=e},
cDH:function cDH(){},
cE9:function cE9(d){this.a=d},
cEc:function cEc(d){this.a=d},
cDJ:function cDJ(d,e){this.a=d
this.b=e},
cDI:function cDI(d,e,f){this.a=d
this.b=e
this.c=f},
cEa:function cEa(d){this.a=d},
cE8:function cE8(d){this.a=d},
cDE:function cDE(d){this.a=d},
cDF:function cDF(d){this.a=d},
cEb:function cEb(d){this.a=d},
cEg:function cEg(d){this.a=d},
cE7:function cE7(){},
cE6:function cE6(d,e){this.a=d
this.b=e},
aVs:function aVs(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.Y$=0
_.a4$=f
_.bc$=_.bn$=0},
cEi:function cEi(d){this.a=d},
a4g:function a4g(d,e){this.a=d
this.b=e},
a3W:function a3W(d,e){this.a=d
this.b=e},
JY:function JY(d,e){this.a=d
this.b=e},
nG:function nG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFl:function aFl(d,e){this.a=d
this.b=e},
Zr:function Zr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
bC6:function bC6(d){this.a=d},
bC7:function bC7(){},
aFg:function aFg(d,e){this.a=d
this.b=e},
Zw:function Zw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
amz:function amz(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
_.d=null
_.f=_.e=$
_.r=0
_.y=_.x=_.w=null
_.Q=_.z=!0
_.as=null
_.at=$
_.ay=_.ax=null
_.ch=!1
_.CW=d
_.db=_.cy=_.cx=0
_.dx=!1
_.fx=_.fr=_.dy=null
_.fy=e
_.go=f
_.id=g
_.k1=h
_.k3=_.k2=$
_.k4=!1
_.ok=$
_.p1=i
_.p2=j
_.p3=k
_.RG=_.R8=_.p4=null
_.rx=l
_.xr=_.x2=_.x1=_.ry=null
_.y1=m
_.bX=_.bH=_.y2=null
_.L=n
_.af=_.ad=null
_.az=o
_.av=p
_.aU=_.aG=!1
_.bm=_.b2=null
_.b7=q
_.bd=null
_.bQ=!1
_.cH=null
_.d4=!1
_.cZ=null
_.bO=r
_.bp=null
_.Y=s
_.bc=_.bn=_.a4=null
_.by=t
_.eI=_.eT=_.dg=_.eH=null
_.eU=!1
_.aD=_.X=_.h4=null
_.bj=0
_.b_=_.iv=_.eN=_.cP=_.S=null
_.mO=u
_.mP=_.mb=_.jM=_.hZ=_.fS=_.dL=null
_.uk=!1
_.A9=null
_.hP=v
_.q_=$
_.a94=null
_.eF$=w
_.bY$=a0
_.c=_.a=null},
cDd:function cDd(){},
cDe:function cDe(){},
cD9:function cD9(d,e,f){this.a=d
this.b=e
this.c=f},
cD5:function cD5(d){this.a=d},
cD6:function cD6(d){this.a=d},
cD7:function cD7(d,e){this.a=d
this.b=e},
cD8:function cD8(){},
cDc:function cDc(d){this.a=d},
cDf:function cDf(d,e){this.a=d
this.b=e},
cDb:function cDb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDA:function cDA(d){this.a=d},
cDB:function cDB(d){this.a=d},
cDz:function cDz(d){this.a=d},
cDv:function cDv(d){this.a=d},
cDx:function cDx(d){this.a=d},
cDy:function cDy(d){this.a=d},
cDw:function cDw(d){this.a=d},
cDu:function cDu(d){this.a=d},
cDs:function cDs(d){this.a=d},
cDt:function cDt(d){this.a=d},
cDr:function cDr(d){this.a=d},
cDj:function cDj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDk:function cDk(d,e){this.a=d
this.b=e},
cDl:function cDl(d,e,f){this.a=d
this.b=e
this.c=f},
cDm:function cDm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDn:function cDn(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cDi:function cDi(d){this.a=d},
cDh:function cDh(d){this.a=d},
cD2:function cD2(){},
cD3:function cD3(){},
cD4:function cD4(){},
cDg:function cDg(d){this.a=d},
cDa:function cDa(d){this.a=d},
cDo:function cDo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDp:function cDp(d,e){this.a=d
this.b=e},
cDq:function cDq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDC:function cDC(d){this.a=d},
cDD:function cDD(d){this.a=d},
at8:function at8(){},
bCx:function bCx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCy:function bCy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
_.b=d
_.c=e
_.f=f
_.at=g
_.ch=h
_.CW=i
_.k1=j
_.k4=k
_.ok=l
_.R8=m
_.RG=n
_.rx=o
_.x2=p
_.xr=q
_.y1=r
_.y2=s
_.bH=t
_.af=u
_.az=v
_.aG=w
_.cH=a0
_.Y=a1},
acJ:function acJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
QG:function QG(d,e){this.a=d
this.b=e},
QH:function QH(d,e){this.a=d
this.b=e},
BV:function BV(){},
rh:function rh(d,e){this.a=d
this.b=e},
acL:function acL(){},
Zx:function Zx(d,e){this.a=d
this.b=e},
aFm:function aFm(d,e,f){this.a=d
this.e=e
this.f=f},
bCz:function bCz(){},
aFn:function aFn(){},
cD1:function cD1(){this.a=null},
fap(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
bCB:function bCB(){},
acM:function acM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
acN:function acN(d,e){this.a=d
this.d=e},
bCA:function bCA(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
bCD:function bCD(){},
aFo:function aFo(){},
bCC:function bCC(){},
bCF:function bCF(){},
bRk:function bRk(){this.a=""},
eKO(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.hK(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.k.a6(u*510)}return new B.acA(D.H2.c_M(t))},
acA:function acA(d){this.a=d
this.b=$},
bBK:function bBK(){},
bBL:function bBL(d,e,f){this.a=d
this.b=e
this.c=f},
eKP(d){return D.c.eV(C.coX,new B.bBM(d.toLowerCase()),new B.bBN())},
aF9:function aF9(d,e,f){this.a=d
this.b=e
this.c=f},
qa:function qa(d,e,f){this.c=d
this.a=e
this.b=f},
bBM:function bBM(d){this.a=d},
bBN:function bBN(){},
bBR(d,e){var w=0,v=A.m(x.H),u
var $async$bBR=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a4y(e,!0),$async$bBR)
case 3:w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bBR,v)},
tt:function tt(){},
QC:function QC(){},
wH:function wH(d,e){this.a=d
this.b=e},
aFa:function aFa(d){this.b=d},
aFd:function aFd(){},
aFi:function aFi(){},
aFe:function aFe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
oo:function oo(d,e,f){this.c=d
this.a=e
this.b=f},
QD:function QD(){},
yF:function yF(d,e,f){this.a=d
this.b=e
this.c=f},
e7k(d,e){var w=0,v=A.m(x.a),u
var $async$e7k=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:u=B.bCt(d,d.gc5())
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e7k,v)},
eKR(d){var w=d.ga8s(d).y,v=w.$ti.i("e8<1>"),u=v.i("pB<cd.T>")
return new A.ez(new B.bBX(d),new A.pB(new B.bBY(d),new A.e8(w,v),u),u.i("ez<cd.T,yG>"))},
aFf(d,e){var w=0,v=A.m(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aFf=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga8s(d).Q
l===$&&A.e()
n=l[d.gc5()-1]
if(n.gj8()){u=n
w=1
break}q=new A.bL(new A.b0($.bc,x.oj),x.ck)
l=new B.bC1(q)
m=new B.bC2(q)
p=B.eKR(d).hl(new B.bBZ(l),new B.bC_(l),m)
o=null
if(e!=null)e.d2(new B.bC0(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$aFf)
case 6:l=g
u=l
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
l=o
if(l!=null)J.a5F(l)
w=7
return A.b(J.a5F(p),$async$aFf)
case 7:w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aFf,v)},
eKV(d,e){if(e===d.gc5())return d
return B.eKU(d,e)},
h4:function h4(){},
bC8:function bC8(){},
bBY:function bBY(d){this.a=d},
bBX:function bBX(d){this.a=d},
bC1:function bC1(d){this.a=d},
bC2:function bC2(d){this.a=d},
bBZ:function bBZ(d){this.a=d},
bC_:function bC_(d){this.a=d},
bC0:function bC0(d){this.a=d},
QF:function QF(d,e){this.a=d
this.b=e},
bBI:function bBI(d,e){this.a=d
this.b=e},
ET:function ET(){},
acG:function acG(d,e){this.a=d
this.b=e},
bC9(d,e){if(e.b(d))return d
if(d instanceof B.JX)return B.bC9(d.a,e)
return null},
eKT(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.JX)w=w.a
else return null}},
eKU(d,e){var w=B.eKT(d,new B.bCb())
w.toString
return new B.JX(w,e)},
JX:function JX(d,e){this.a=d
this.b=e},
bCb:function bCb(){},
yG:function yG(){},
acH:function acH(d,e){this.a=d
this.b=e},
Zt:function Zt(d,e){this.a=d
this.b=e},
ek1(d){var w,v=$.eyv()
A.ho(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.aFh(A.K(w,x.a),A.K(w,x.gE),A.K(w,w),A.ar(w),new A.X(!1,!1))
w.bI_(0,d)
v.n(0,d,w)
v=w}else v=w
return v},
ek0(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.bZ(w,0,new B.bCg())},
aFh:function aFh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
bCh:function bCh(d){this.a=d},
bCi:function bCi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCj:function bCj(d,e,f){this.a=d
this.b=e
this.c=f},
bCe:function bCe(d){this.a=d},
bCf:function bCf(d){this.a=d},
bCg:function bCg(){},
bCd:function bCd(d,e){this.a=d
this.b=e},
bCc:function bCc(d,e){this.a=d
this.b=e},
aFj:function aFj(d,e){this.a=d
this.b=e},
yH:function yH(d,e){this.a=d
this.b=e},
Zv(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.aq(d)
for(w=J.Dv(d,f).jr(0,e-f),v=w.$ti,w=new A.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aX("No rects"))
return new B.jp(u,t,s,r)},
jp:function jp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QE:function QE(d,e){this.a=d
this.b=e},
kp:function kp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCk:function bCk(){},
lY:function lY(d,e){this.a=d
this.b=e},
ri:function ri(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
qb:function qb(d,e,f){this.a=d
this.b=e
this.c=f},
acI:function acI(d,e,f){this.a=d
this.b=e
this.c=f},
bCt(d,e){var w=0,v=A.m(x.a),u,t,s
var $async$bCt=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.LN(),$async$bCt)
case 3:t=g
s=t==null?new B.QE("",C.adD):t
u=B.eKZ(s,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bCt,v)},
eKZ(d,e){var w,v,u,t,s,r,q,p,o,n=B.eKY(d,!0),m=A.a([],x.jf),l=n.a,k=new B.kp(e,n.c,l,new By.m4(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.ah8(l,t,p-t,u)
m.push(new B.ri(k,t,q,B.Zv(o,null,null),o,r.a))}return k},
eKY(d,e){var w,v,u,t,s,r,q,p,o=B.eKX(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bRk(),j=A.a([],x.d),i=new B.bCs(),h=new B.bCm(k,n,!0,j,m,l),g=new B.bCq(new B.bCp(i,n),new B.bCr(new B.bCo(n),i),n,new B.bCn(l,m,h),h)
for(w=$.edL().hf(0,m),w=new A.nW(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.jp(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aXE(j,l,k.a)},
eKX(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.edL().hf(0,l),j=A.I(k,A.M(k).i("L.E"))
for(k=d.b,w=0,v=0,u="";v<j.length;w=r){t=j[v].b
s=t.index
u+=D.b.Z(l,w,s)
D.c.v(m,D.c.dZ(k,w,s))
r=s+t[0].length;++v
if(v<j.length){q=j[v]
if(s-w===1&&q.b.index-r===1){p=k[w]
o=k[r]
n=(o.a+o.c)/2
if(p.a<n&&n<p.c&&p.b>o.b)continue}}u+=D.b.Z(l,s,r)
D.c.v(m,D.c.dZ(k,s,r))}if(w<l.length){l=u+D.b.aw(l,w)
D.c.v(m,D.c.ft(k,w))}else l=u
return new B.QE(l.charCodeAt(0)==0?l:l,m)},
bCs:function bCs(){},
bCp:function bCp(d,e){this.a=d
this.b=e},
bCm:function bCm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bCn:function bCn(d,e,f){this.a=d
this.b=e
this.c=f},
bCo:function bCo(d){this.a=d},
bCr:function bCr(d,e){this.a=d
this.b=e},
bCq:function bCq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bCE:function bCE(){},
ah8:function ah8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
e0S(d,e,f,g){return B.f6U(d,e,f,g,g)},
f6U(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q,p,o
var $async$e0S=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.ebj.h(0,d)
if(o==null){o=new A.Ia()
$.ebj.n(0,d,o)}q=o
t=3
w=6
return A.b(q.xX(new B.e0T(e,g),f,g),$async$e0S)
case 6:p=j
u=p
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.a==null)$.ebj.H(0,d)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e0S,v)},
e0T:function e0T(d,e){this.a=d
this.b=e},
f6f(d,e,f,g){var w,v,u,t=d.a,s=J.R(t),r=A.ia(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.ic(w-v,1)
if(f.$2(e.$1(s.cX(t,u)),q)<0)v=u+1
else w=u}return v},
eum(d){return d},
b7t(d,e,f){return B.fav(d,e,f)},
fav(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b7t=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b4().b
l===$&&A.e()
r=l
l=r.gaP().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=D.b.p(A.a5(e.a,"Art.",""))
t=4
l=d.r
w=7
return A.b(r.a1("artigos_anotacoes").hw(0).ab("user_id",q).ab("tabela_codigo",l).ab("numero_artigo",p),$async$b7t)
case 7:o=D.b.p(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a1("artigos_anotacoes").eO(0,A.a6(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b7t)
case 10:case 9:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b7t,v)},
dZZ(d,e){return B.f6_(d,e)},
f6_(d,e){var w=0,v=A.m(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dZZ=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b4().b
l===$&&A.e()
r=l
l=r.gaP().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=D.b.p(A.a5(e.a,"Art.",""))
t=4
w=7
return A.b(r.a1("artigos_anotacoes").aB(0,"anotacao").ab("user_id",q).ab("tabela_codigo",d.r).ab("numero_artigo",p).bi(0,"updated_at",!1).co(1),$async$dZZ)
case 7:o=g
n=o
if(J.bE(n)){u=null
w=1
break}l=J.v(x.f.a(J.eH(n)),"anotacao")
l=A.n(l==null?"":l)
u=l
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dZZ,v)},
a9t(d){var w=0,v=A.m(x.gi),u,t
var $async$a9t=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(Ah.XQ(),$async$a9t)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(Ch.A7("favoritos",t.bA(0),null,null),$async$a9t)
case 4:w=5
return A.b(Ci.NC("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a9t)
case 5:u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9t,v)},
etG(d,e){return e>0&&d>1&&d<=e},
f3v(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Ec(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.k.a6(d*1024)/1024},
e5U(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eGq(d,e){if(B.e5U(d))return e
return d.Ah(e)},
av9(d,e){var w,v=J.R(d),u=v.gD(d),t=J.R(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.D(v.h(d,w),t.h(e,w)))return!1
return!0},
aJQ(d,e,f){return B.e0S(d,e,null,f)},
eca(d){var w=0,v=A.m(x.y),u
var $async$eca=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u=$.edW().Fn(d,new A.Yw(A.eto(D.ru),new A.aav(!0,!0,D.cz),null))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$eca,v)}},C,By,Q,X,Y,Bz,Ab,Ac,BA,Ad,BB,BC,BD,BE,E,G,BF,Ax,BG,R,Ae,BH,BI,BJ,BK,Ay,BL,Az,BM,BN,AA,BO,AB,BP,BQ,AC,BR,BS,BT,BU,S,Z,Af,H,BV,BW,BX,BY,BZ,C_,M,AD,A2,AE,C0,C1,C2,C3,AF,C4,C5,AG,C6,C7,C8,A_,C9,Ca,T,Cb,AH,Cc,Cd,Ce,AI,Cf,Cg,AJ,Ch,Ci,Ag,Cj,AK,A3,AL,Ck,Cl,Cm,Cn,Co,Cp
J=c[1]
A=c[0]
D=c[2]
AM=c[1024]
AN=c[1017]
AO=c[1014]
AP=c[177]
U=c[887]
A0=c[470]
AQ=c[1029]
Ah=c[157]
V=c[224]
AR=c[392]
AS=c[575]
I=c[236]
Ai=c[128]
AT=c[293]
Aj=c[83]
A1=c[273]
A4=c[451]
AU=c[127]
A5=c[1018]
Ak=c[773]
Al=c[786]
AV=c[180]
AW=c[1019]
AX=c[1020]
AY=c[921]
AZ=c[878]
B_=c[240]
N=c[540]
B0=c[1028]
B1=c[605]
Am=c[769]
B2=c[782]
B3=c[962]
B4=c[1023]
B5=c[182]
An=c[398]
B6=c[1016]
Ao=c[539]
B7=c[199]
B8=c[513]
B9=c[373]
Ap=c[1030]
Ba=c[749]
Bb=c[529]
Bc=c[615]
Bd=c[320]
Be=c[929]
Bf=c[802]
Bg=c[443]
Bh=c[297]
A6=c[704]
Bi=c[370]
F=c[288]
K=c[302]
Bj=c[292]
Bk=c[422]
Bl=c[1031]
W=c[312]
Aq=c[755]
A7=c[507]
Ar=c[631]
Bm=c[646]
Bn=c[670]
A8=c[872]
Bo=c[991]
Bp=c[308]
Bq=c[411]
A9=c[249]
Br=c[1025]
Bs=c[766]
L=c[732]
Bt=c[441]
As=c[464]
O=c[345]
At=c[491]
Bu=c[438]
Bv=c[652]
Au=c[469]
Bw=c[456]
P=c[346]
Aa=c[407]
Bx=c[617]
Av=c[331]
Aw=c[874]
B=a.updateHolder(c[60],B)
C=c[1012]
By=c[116]
Q=c[992]
X=c[122]
Y=c[1021]
Bz=c[799]
Ab=c[108]
Ac=c[815]
BA=c[582]
Ad=c[406]
BB=c[119]
BC=c[581]
BD=c[216]
BE=c[1026]
E=c[144]
G=c[754]
BF=c[757]
Ax=c[554]
BG=c[795]
R=c[196]
Ae=c[1022]
BH=c[909]
BI=c[1005]
BJ=c[552]
BK=c[671]
Ay=c[311]
BL=c[740]
Az=c[86]
BM=c[84]
BN=c[893]
AA=c[497]
BO=c[416]
AB=c[310]
BP=c[520]
BQ=c[9]
AC=c[309]
BR=c[679]
BS=c[485]
BT=c[544]
BU=c[306]
S=c[170]
Z=c[980]
Af=c[120]
H=c[979]
BV=c[737]
BW=c[371]
BX=c[797]
BY=c[566]
BZ=c[919]
C_=c[741]
M=c[283]
AD=c[908]
A2=c[599]
AE=c[360]
C0=c[394]
C1=c[633]
C2=c[931]
C3=c[577]
AF=c[209]
C4=c[253]
C5=c[418]
AG=c[294]
C6=c[635]
C7=c[272]
C8=c[242]
A_=c[344]
C9=c[387]
Ca=c[522]
T=c[504]
Cb=c[662]
AH=c[500]
Cc=c[460]
Cd=c[651]
Ce=c[666]
AI=c[667]
Cf=c[844]
Cg=c[80]
AJ=c[274]
Ch=c[271]
Ci=c[270]
Ag=c[435]
Cj=c[1032]
AK=c[412]
A3=c[1027]
AL=c[538]
Ck=c[488]
Cl=c[384]
Cm=c[1015]
Cn=c[397]
Co=c[260]
Cp=c[1013]
B.bDd.prototype={
P(){return"PixelFormat."+this.b}}
B.brV.prototype={
gdj(d){return this.b},
aqE(d,e){return this.c9h(d,e)},
c9h(d,e){var w=0,v=A.m(x.b6),u,t=this,s,r,q
var $async$aqE=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aX("Object is disposed"))
s=t.gdj(0)
r=t.gdj(0)
u=B.f2O(q,s,t.c,r,t.e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aqE,v)}}
B.Iw.prototype={
gnW(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbF(w)){u=v.e
u=u.gbF(u)||v.f.length!==0}}return u},
gaU5(){var w=this.d.h(0,"titulo")
return D.b.p(A.n(w==null?"":w))},
gapO(){var w=this.d.h(0,"resumo")
return D.b.p(A.n(w==null?"":w))},
gaU4(){var w=this.d.h(0,"contexto")
return D.b.p(A.n(w==null?"":w))},
gcf6(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.ag(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.R(v)
t=u.h(v,"titulo")
t=D.b.p(A.n(t==null?"":t))
s=B.AY(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aXQ(s,D.b.p(A.n(u==null?"":u)),t))}}q=x.m1
r=A.I(new A.W(r,new B.bgg(),q),q.i("L.E"))
return r},
gaZb(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.ag(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.R(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.p(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.ank(D.b.p(A.n(u==null?"":u)),t))}else if(D.b.p(A.n(v)).length!==0)r.push(new A.ank(D.b.p(A.n(v)),""))}q=x.kq
r=A.I(new A.W(r,new B.bgh(),q),q.i("L.E"))
return r},
gaU1(){var w=this.e.h(0,"titulo")
return B.euE(A.n(w==null?"":w))},
gaq(){return this.a}}
B.ayB.prototype={
gaLs(){var w=D.b.p(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.R(w.toLowerCase(),"art")?w:"Art. "+w},
gaMj(){if(this.x)return"ADCT"
var w=B.Hv(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaIm(){var w=A.V("^[0-9]+",!0,!1,!1,!1).bs(B.Hv(this.w,this.x))
w=w==null?null:w.b[0]
w=A.b8(w==null?"":w,null)
return w==null?0:w},
A(d){var w,v,u,t=this,s=null,r=D.k.K(t.e,15,20)
switch(t.d){case"Ideia":w=new B.aSA(t.c,r,D.b.p(t.f).toLowerCase()+"-art"+B.Hv(t.w,t.x),s)
break
case"Entenda":w=t.c
v=t.f
u=t.w
u=new B.aQp(w,r,t.r,t.gaLs(),t.gaMj(),t.gaIm(),B.esU(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.Hv(u,t.x),s)
w=u
break
case"Exemplo":w=t.c
v=t.f
u=t.w
u=new B.aQC(w,r,t.r,t.gaLs(),t.gaMj(),t.gaIm(),B.esU(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.Hv(u,t.x),s)
w=u
break
case"Pegadinhas":w=new B.aVu(t.c,r,s)
break
default:w=D.ba
break}return w}}
B.a6H.prototype={
A(d){var w=null,v=D.k.K(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.eab,w,w,w),D.J],t)
if(this.d)D.c.v(s,A.a([C.dV5,D.a7,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ad(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ad(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.w(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.j)}}
B.aSA.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ae(d,D.Y,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.k.K(n+m,18,l),j=D.k.K(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),H.lh],x.W)
m=A.q(22)
l=A.ah(D.o.j(0.42),1)
w=A.cN(0,A.Ig(90,!0,!1,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A7.r3:C.Np
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.q(14)
q=x.p
u=A.F(A.a([A.u(p,A.am(T.lt,D.bV,p,p,p,o?23:21),D.h,p,p,new A.r(s,p,p,r,p,p,D.l),p,t,p,p,p,p,p,u),D.V,C.bad],q),D.i,p,D.d,D.e,0,p)
t=o?16:14
s=this.c
t=A.a([u,new A.aa(p,t,p,p),F.jv(s.b,p,p,A.ad(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,F.jv(u,p,p,A.ad(p,p,L.kB,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.u(p,new A.aK(D.Q,p,D.X,D.u,A.a([w,new A.B(v,A.w(t,D.n,p,D.d,D.e,0,D.j),p)],q),p),D.a1,p,p,new A.r(p,p,l,m,p,new A.aY(D.aI,D.b2,D.O,n,p,p),D.l),p,p,C.fd8,p,p,p,p,p)}}
B.aQp.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaU5().length!==0?l.gaU5():l.a,j=l.gapO().length!==0&&l.gapO()!==l.c?l.gapO():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new E.hr("Central",l.b,l.c,D.t,"",D.fX,B.AY(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaU4().length!==0)g.push(new E.hr("Contexto","Onde este artigo mora",l.gaU4(),D.t,"",D.aV,D.t,n,D.t))
if(B.AY(h.h(0,"passos")).length!==0)g.push(new E.hr("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.AY(h.h(0,"passos")),"",AE.lw,D.t,n,B.AY(h.h(0,"fluxo"))))
if(B.bge(h.h(0,m))!=null)g.push(new E.hr("Tabela r\xe1pida",B.bge(h.h(0,m)).a,"",D.t,"",Ca.EF,D.t,B.bge(h.h(0,m)),D.t))
for(w=l.gcf6(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.a
r=J.R(s)
q=r.gae(s)?"":r.gN(s)
s=r.gD(s)<=1?D.t:r.ft(s,1)
g.push(new E.hr(t.c,q,t.b,s,"",n,D.t,n,D.t))}if(B.AY(h.h(0,"partes")).length!==0)g.push(new E.hr("Partes do artigo","Cada parte no seu papel","",B.AY(h.h(0,"partes")),"",A2.im,D.t,n,D.t))
if(l.gaZb().length!==0){h=A.a([],x.s)
for(l=l.gaZb(),w=l.length,u=0;u<l.length;l.length===w||(0,A.J)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new E.hr("Palavras do artigo","Sem juridiqu\xeas",y.j,h,"",N.lv,D.t,n,D.t))}return E.IZ(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aQC.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaU1().length!==0?q.gaU1():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return E.IZ(v,r.d,"Exemplo",u,new B.PN(o,p,v,w,u,null),r.e,!1,o,A.a([new E.hr("Cena",p,B.euE(A.n(s==null?"":s)),D.t,"",D.dv,B.AY(t.h(0,"destaques")),null,B.AY(t.h(0,"fluxo"))),new E.hr("Como o artigo decide",q.b,q.c,D.t,"",D.cb,D.t,B.bge(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aVu.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a6H("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),H.lh],x.W)
v=A.q(22)
u=A.ah(D.o.j(0.42),1)
t=x.p
return A.w(A.a([A.u(s,A.w(A.a([A.F(A.a([A.u(s,C.buH,D.h,s,s,new A.r(D.o.j(0.18),s,s,A.q(14),s,s,D.l),s,42,s,s,s,s,s,42),D.V,C.bbQ],t),D.i,s,D.d,D.e,0,s),D.a7,C.ek3,D.L,C.ev9],t),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.r(s,s,u,v,s,new A.aY(D.aI,D.b2,D.O,w,s,s),D.l),s,s,s,s,D.ee,s,s,s),D.J,A.d8(new B.cEl(this))],t),D.as,C.fjG,D.d,D.e,0,D.j)}}
B.PN.prototype={
gQX(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaLr(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.f5e(m.c)
w=m.gaLr()
v=m.d
u=m.gQX()
t=x.O
s=A.q(24)
r=A.ah(D.bV.j(0.48),1.2)
q=A.a([new A.bu(0,D.am,D.D.j(0.34),D.hI,26),new A.bu(0,D.am,D.o.j(0.13),D.fB,30)],x.V)
p=m.gQX()
o=A.q(17)
n=x.p
return A.b5(l,l,l,A.u(l,A.u(l,A.w(A.a([A.d8(new B.bs7(m,k)),new E.qY(A.u(l,A.F(A.a([A.u(D.v,C.bt_,D.h,l,l,new A.r(D.o.j(0.16),l,l,A.q(12),l,l,D.l),l,38,l,l,l,l,l,38),D.V,A.a1(A.w(A.a([A.d(v,l,l,l,l,l,C.e4r,l,l,l),D.cu,C.etL],n),D.n,l,D.d,D.e,0,D.j),1)],n),D.n,l,D.d,D.e,0,l),D.h,l,l,C.aL0,l,l,l,l,C.b7y,l,l,l),1,l)],n),D.as,l,D.d,D.e,0,D.j),D.a1,l,l,new A.r(D.M,l,l,o,l,l,D.l),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.r(D.y,l,r,s,q,l,D.l),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dT,l,l,l),!1,l,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.S,l)},
gaq(){return this.d}}
B.Gy.prototype={
P(){return"TipoGrifoPronto."+this.b}}
B.aCu.prototype={
P(){return"ImportanciaGrifoPronto."+this.b}}
B.bg.prototype={}
B.J7.prototype={}
B.aCF.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.c_:D.f,n=A.ae(d,D.ak,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.c_.j(0.16):D.xN,k=A.q(999),j=A.q(999),i=A.q(999),h=A.ah(p?D.c_.j(0.75):D.f.j(0.12),1),g=p?C.a3d:D.nO
g=A.am(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.x,q,q,A.ad(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.a_:A0.dS
u=p?D.c_:D.f.j(0.18)
t=A.q(999)
s=n?D.a_:A0.dS
r=p?D.aE:D.a2
return A.b5(q,!0,q,A.b3(!1,D.H,!0,k,A.aG(!1,j,!0,A.u(q,A.F(A.a([g,D.iB,new A.bR(1,D.ap,w,q),A6.j4,A.i3(q,Co.b98(r,A.u(q,q,D.h,q,q,new A.r(p?C.ZX:D.f,q,q,q,q,q,D.af),q,18,q,q,q,q,q,18),D.ax,s),D.h,q,D.ax,new A.r(u,q,q,t,q,q,D.l),v,q,24,C.ffT,q,BV.Nx,q,42)],x.p),D.i,q,D.d,D.F,0,q),D.h,q,C0.oA,new A.r(q,q,h,i,q,q,D.l),q,q,q,q,C.b69,q,q,q),q,!0,q,q,q,q,C.fg1,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.U),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.S,q)}}
B.aDj.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.ba
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.J)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.F(A.a([C.bxl,A6.j4,A.a1(A.d("Grifo pronto ("+t+")",j,j,j,j,j,At.dM,j,j,j),1)],v),D.i,j,D.d,D.e,0,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ad(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.J)(w),++u){p=w[u]
r.push(B.b5L(B.c_W(p),B.agH(p)))}t=A.a([t,D.dL,s,D.z,A.cE(D.aG,r,D.aX,j,7,7),D.L],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ao(16,16)
q=i[o].a.b
n=new A.ao(999,999)
n=A.u(j,j,D.h,j,j,new A.r(B.agH(q),j,j,new A.aC(n,n,n,n),j,j,D.l),j,48,j,j,j,j,j,5)
q=A.a([B.b5L(B.c_W(q),B.agH(q)),B.b5L(B.e6H(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,Cp.awR,j,j,j)
k=D.f.j(0.74)
t.push(A.aG(!1,new A.aC(r,r,r,r),!0,new A.B(D.mh,A.F(A.a([n,D.V,new A.aN(1,D.P,A.w(A.a([new A.nV(D.aG,6,6,D.aX,q,j),D.dL,l,D.aa,A.d(m.d,j,j,j,j,j,new A.t(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.j),j)],v),D.n,j,D.d,D.e,0,j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.btL(this,o),j,j,j,j,j,j,j))}return A.w(t,D.n,C.fl2,D.d,D.e,0,D.j)}}
B.ayE.prototype={
A(d){var w,v,u,t,s=this,r=null,q=E.b7f(s.c),p=D.k.K(s.e,15,20)
if(q===1)return new B.ayC(s.d,p,r)
if(q===7)return new B.ayD(s.d,p,r)
w=G.amL.h(0,q)
if(w==null)return D.ba
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aSz(w,p,r)
break
case"Entenda":t=new B.ak_(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.ak_(w,p,r)
break
case"Exemplo":t=new B.aQB(w,p,r)
break
case"Termos":t=B.eoo("termos-piloto-cp-art"+v,w,p,N.lv,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aPB(w,p,r)
break
case"Pegadinhas":t=B.eoo("pegadinhas-piloto-cp-art"+v,w,p,C.EK,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.ba
break}return new B.aQq(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aSz.prototype={
A(d){var w=this.c
return new B.aNs(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aNs.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ae(d,D.Y,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.k.K(k+j,18,i),g=D.k.K(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),H.lh],x.W)
w=A.q(22)
v=A.ah(D.o.j(0.42),1)
u=A.cN(0,A.Ig(90,!0,!1,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A7.r3:C.Np
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.q(14)
o=x.p
s=A.F(A.a([A.u(m,A.am(T.lt,D.bV,m,m,m,l?23:21),D.h,m,m,new A.r(q,m,m,p,m,m,D.l),m,r,m,m,m,m,m,s),D.V,A.a1(A.d(n.f,m,m,m,m,m,C.wH,m,m,m),1)],o),D.i,m,D.d,D.e,0,m)
r=l?16:14
return A.u(m,new A.aK(D.Q,m,D.X,D.u,A.a([u,new A.B(t,A.w(A.a([s,new A.aa(m,r,m,m),F.jv(n.r,m,m,A.ad(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,F.jv(n.w,m,m,A.ad(m,m,L.kB,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.j),m)],o),m),D.a1,m,m,new A.r(m,m,v,w,m,new A.aY(D.aI,D.b2,D.O,i,m,m),D.l),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.ak_.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new E.hr("Central",o.c,o.d,D.t,"",D.fX,D.t,p,D.t),new E.hr("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,"",AE.lw,D.t,p,D.t),new E.hr("Desmontando o artigo",o.x,o.y,w,"",D.jD,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new E.hr(r.a,r.b,r.c,D.t,"",p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new E.hr("Palavras do artigo","Sem juridiqu\xeas",y.j,n,"",N.lv,D.t,p,D.t))
return E.IZ(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aQB.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return E.IZ(s,this.d,"Exemplo",s,new B.PN(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new E.hr("Cena",p,r.as,D.t,"",D.dv,D.t,s,D.t),new E.hr("Como o artigo decide",r.c,r.d,D.t,"",D.cb,D.t,s,D.t),new E.hr("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,"",A2.im,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aTE.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.aiy(u,s.a,s.b,null))}return A.w(A.a([new B.air(r.w,r.e,r.f,r.r,null),D.J,new B.akS(p,null)],q),D.as,new A.z(r.y,x.O),D.d,D.e,0,D.j)},
gaq(){return this.f}}
B.aPB.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.foI,D.J],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aOc(w[u],v,null),D.a7],s))
return A.w(r,D.as,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.j)}}
B.aOc.prototype={
A(d){var w=null,v=A.q(22),u=A.ah(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.u(w,A.w(A.a([A.d(t.a,w,w,w,w,w,C.axp,w,w,w),D.a7,new B.akS(A.a([B.enR(s,r.b,r.a),B.enR(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ad(w,w,L.kB,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.as,w,D.d,D.e,0,D.j),D.h,w,w,new A.r(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)}}
B.air.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lh],x.W),t=A.q(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.q(14),p=x.p
return A.u(v,A.w(A.a([A.F(A.a([A.u(v,A.am(w.c,D.bV,v,v,v,23),D.h,v,v,new A.r(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.V,A.a1(A.d(w.d,v,v,v,v,v,C.wH,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a7,A.d(w.e,v,v,v,v,v,C.UA,v,v,v),D.L,A.d(w.f,v,v,v,v,v,C.awz,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.r(v,v,s,t,v,new A.aY(D.aI,D.b2,D.O,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.akS.prototype={
A(d){return A.d8(new B.cps(this))}}
B.aiy.prototype={
A(d){var w=null,v=A.q(20),u=D.f.j(0.09)
u=A.ah(u,1)
return A.u(w,A.w(A.a([A.d(this.d,w,w,w,w,w,C.awY,w,w,w),D.L,F.jv(this.e,w,w,A.ad(w,w,L.kB,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.r(H.lh,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)},
gaq(){return this.d}}
B.aQq.prototype={
A(d){if(A.ae(d,D.ak,x.w).w.ax)return this.c
return A.fp(new B.cdi(),this.c,D.ax,D.eI,null,null,new A.aM(0,1,x.b),x.i)}}
B.ayC.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aSB(u,v)
break
case"Entenda":w=new B.ak0(u,v)
break
case"Explica\xe7\xe3o":w=new B.ak0(u,v)
break
case"Exemplo":w=new B.aQD(u,v)
break
case"Termos":w=new B.aqz(u,v)
break
case"Diferen\xe7as":w=new B.aPC(u,v)
break
case"Pegadinhas":w=new B.aVv(u,v)
break
default:w=D.ba
break}return new B.ajQ(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.ayD.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aSC(u,v)
break
case"Entenda":w=new B.ak1(u,v)
break
case"Explica\xe7\xe3o":w=new B.ak1(u,v)
break
case"Exemplo":w=new B.aQE(u,v)
break
case"Termos":w=new B.aqA(u,v)
break
case"Diferen\xe7as":w=new B.aPD(u,v)
break
case"Pegadinhas":w=new B.aVw(u,v)
break
default:w=D.ba
break}return new B.ajQ(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lI.prototype={}
B.aSC.prototype={
A(d){var w=D.c.gN(C.a6V)
return new B.aiz(this.c,C.fj6,C.fe2,w.c,w.d,"IDEIA CENTRAL",null)}}
B.ak1.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a6V[v]
r.push(new E.hr(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),"",t,D.t,t,D.t))}r.push(C.dzE)
return E.IZ(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.aqA(s,t),t,t,"Extraterritorialidade")}}
B.aQE.prototype={
A(d){var w=null
return E.IZ(w,this.c,"Exemplo",w,C.bBJ,"C\xf3digo Penal",!1,7,C.csz,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.aqA.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.foO,D.J,new B.TZ(A.a([B.lG(D.bV,w,D.pm,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lG(D.bZ,w,D.k8,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lG(D.cq,w,BW.P7,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lG(P.jo,w,D.v6,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lG(O.bF,w,Bb.rs,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lG(A_.ib,w,C.a3T,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lG(D.bV,w,C.bru,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lG(D.bZ,w,C.brF,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.as,C.fkk,D.d,D.e,0,D.j)}}
B.aPD.prototype={
A(d){var w=this.c
return A.w(A.a([C.aAv,D.J,B.Ti("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.bZ,D.bV,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.Ti("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",O.bF,D.cq,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.Ti("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",P.jo,D.bV,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.Ti("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",D.cq,A_.ib,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.as,C.flL,D.d,D.e,0,D.j)}}
B.aVw.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.foQ,D.J,new B.TZ(A.a([B.lG(P.jo,w,C.brY,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lG(D.bV,w,C.brk,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lG(D.cq,w,D.cn,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lG(O.bF,w,C.a3E,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lG(A_.ib,w,C.a3N,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lG(D.bZ,w,D.v6,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.as,C.fgA,D.d,D.e,0,D.j)}}
B.aSB.prototype={
A(d){return new B.aiz(this.c,C.fdU,C.fdC,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.aiz.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ae(d,D.Y,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.k.K(m+l,18,k),i=D.k.K(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),H.lh],x.W)
l=A.q(22)
k=A.ah(D.o.j(0.42),1)
w=A.cN(0,A.Ig(90,!0,!1,o,p.e,!1,!1),o,0,0,0)
v=n?A7.r3:C.Np
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.q(14)
q=x.p
u=A.F(A.a([A.u(o,A.am(T.lt,D.bV,o,o,o,n?23:21),D.h,o,o,new A.r(s,o,o,r,o,o,D.l),o,t,o,o,o,o,o,u),D.V,A.a1(A.d(p.w,o,o,o,o,o,C.wH,o,o,o),1)],q),D.i,o,D.d,D.e,0,o)
t=n?16:14
return A.u(o,new A.aK(D.Q,o,D.X,D.u,A.a([w,new A.B(v,A.w(A.a([u,new A.aa(o,t,o,o),F.jv(p.f,o,o,A.ad(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,F.jv(p.r,o,o,A.ad(o,o,L.kB,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.j),o)],q),o),D.a1,o,o,new A.r(o,o,k,l,o,new A.aY(D.aI,D.b2,D.O,m,o,o),D.l),o,o,p.d,o,o,o,o,o)}}
B.ak0.prototype={
A(d){var w=null,v=this.c
return E.IZ(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.csh,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.aqz(v,w),w,w,"Anterioridade da lei")}}
B.aQD.prototype={
A(d){var w=null
return E.IZ(w,this.c,"Exemplo",w,C.bBI,"C\xf3digo Penal",!1,1,C.cSu,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aVv.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.foN,D.J,new B.TZ(A.a([B.lG(P.jo,w,D.cn,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lG(D.bV,w,Ar.nS,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lG(D.cq,w,D.v6,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lG(O.bF,w,C.a3T,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.as,C.fgB,D.d,D.e,0,D.j)}}
B.aqz.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.foP,D.J,new B.TZ(A.a([B.lG(D.bV,w,D.cb,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lG(D.bZ,w,D.kO,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lG(D.cq,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lG(O.bF,w,C.brh,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lG(A_.ib,w,D.k8,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lG(P.jo,w,D.cn,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.as,C.fkl,D.d,D.e,0,D.j)}}
B.aPC.prototype={
A(d){var w="Anterioridade",v=this.c
return A.w(A.a([C.aAv,D.J,B.Ti("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.bZ,D.bV,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.Ti("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",O.bF,D.cq,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.Ti("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bV,D.bZ,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.Ti("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",A_.ib,P.jo,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.as,C.flM,D.d,D.e,0,D.j)}}
B.aOd.prototype={
A(d){var w=this,v=null,u=A.q(20),t=A.ah(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.awY,v,v,v),r=A.d8(new B.c8n(w)),q=D.o.j(0.12),p=A.q(14),o=A.ah(D.o.j(0.38),1),n=x.p
return A.u(v,A.w(A.a([s,D.z,r,D.z,A.u(v,A.F(A.a([C.btz,A6.j4,A.a1(F.jv(w.z,v,v,A.ad(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v),D.h,v,v,new A.r(q,v,o,p,v,v,D.l),v,v,v,v,D.uD,v,v,v)],n),D.as,v,D.d,D.e,0,D.j),D.h,v,v,new A.r(D.y,v,t,u,v,v,D.l),v,v,v,v,D.ad,v,v,v)}}
B.alp.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.q(16),r=A.ah(u.j(0.38),1)
return A.u(v,A.w(A.a([A.d(w.d,v,v,v,v,v,A.ad(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.dL,F.jv(w.e,v,v,A.ad(v,v,L.kB,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.r(t,v,r,s,v,v,D.l),v,v,v,v,D.b9,v,v,v)},
gaq(){return this.d}}
B.b2Z.prototype={
A(d){var w=null
return A.u(D.v,C.esg,D.h,w,w,new A.r(D.y,w,A.ah(D.f.j(0.16),1),w,w,w,D.af),w,38,w,w,w,w,w,38)}}
B.Mu.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lh],x.W),t=A.q(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.q(14),p=x.p
return A.u(v,A.w(A.a([A.F(A.a([A.u(v,A.am(w.c,D.bV,v,v,v,23),D.h,v,v,new A.r(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.V,A.a1(A.d(w.d,v,v,v,v,v,C.wH,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a7,A.d(w.e,v,v,v,v,v,C.UA,v,v,v),D.L,A.d(w.f,v,v,v,v,v,C.awz,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.r(v,v,s,t,v,new A.aY(D.aI,D.b2,D.O,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.TZ.prototype={
A(d){return A.d8(new B.cpy(this))}}
B.aNw.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.q(20),p=D.f.j(0.09)
p=A.ah(p,1)
w=s.e
v=w.j(0.16)
u=A.q(12)
t=x.p
return A.u(r,A.w(A.a([A.F(A.a([A.u(r,A.am(s.d,w,r,r,r,21),D.h,r,r,new A.r(v,r,r,u,r,r,D.l),r,38,r,r,r,r,r,38),C_.q0,A.a1(new A.B(G.nE,A.d(s.f,r,r,r,r,r,C.e2O,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r),BZ.Ij,F.jv(s.r,r,r,A.ad(r,r,L.kB,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.j),D.h,r,r,new A.r(H.lh,r,p,q,r,r,D.l),r,r,r,r,D.ad,r,r,r)},
gaq(){return this.f}}
B.ajQ.prototype={
A(d){if(A.ae(d,D.ak,x.w).w.ax)return this.c
return A.fp(new B.cdj(),this.c,D.ax,D.eI,null,null,new A.aM(0,1,x.b),x.i)}}
B.a10.prototype={
P(){return"TipoResumoArtigo."+this.b}}
B.Sw.prototype={
J(){return new B.b1i(C.az3)}}
B.b1i.prototype={
ga_d(){var w=this.a.e,v=D.b.p(A.a5(w,"Art.",""))
return D.b.R(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=E.euP(w.r,v,t,u,w.w,s)
p.e!==$&&A.aW()
p.e=r
n=r}w=x.p
v=A.a1(A.w(A.a([C.egt,D.cu,A.d(p.a.c+" \xb7 "+p.ga_d(),o,1,D.x,o,o,D.hZ,o,o,o)],w),D.n,o,D.d,D.e,0,D.j),2)
u=D.f.j(0.06)
t=A.q(999)
s=A.ah(D.f.j(0.12),1)
t=A.F(A.a([new A.dV(new B.dDg(d),"Voltar",o),v,new A.bR(1,D.ap,A.u(o,A.d(n.z,o,1,D.x,o,o,B2.AJ,o,o,o),D.h,o,o,new A.r(u,o,s,t,o,o,D.l),o,o,o,o,Am.fv,o,o,o),o)],w),D.i,o,D.d,D.e,0,o)
s=A.dn(A.F(A.a([p.ag5(C.az3,A2.im,"Conceitual","Conceito e partes",D.cF),D.N,p.ag5(C.evT,D.mq,"Feynman","Explique simples",D.ar),D.N,p.ag5(C.evU,Z.EG,"Cornell","Perguntas e notas",D.bk)],w),D.i,o,D.d,D.e,0,o),o,D.E,o,o,o,o,!1,D.a9)
v=A.ae(d,D.ak,x.w).w.ax?D.a_:D.js
u=p.d
switch(u.a){case 0:q=new B.aYQ(n,p.ga_d(),o)
break
case 1:q=new B.aYS(n,p.ga_d(),o)
break
case 2:q=new B.aYR(n,p.a.c,p.ga_d(),o)
break
default:q=o}return A.bC(o,D.M,A.cp(!0,A.w(A.a([new A.B(C.a2_,t,o),new A.B(C.b6F,s,o),A.a1(new A.fc(new A.hR(q,new A.z(u,x.hy)),v,o,D.ax,D.hw,new B.dDh(),A.hW(),o),1)],w),D.i,o,D.d,D.e,0,D.j),D.W,!0),o,o,o)},
ag5(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.q(18),p=this.c
p.toString
p=A.ae(p,D.ak,x.w).w.ax?D.a_:A0.dS
w=r?h:H.lh
v=A.q(18)
u=A.ah(r?h:D.f.j(0.1),1)
t=x.p
return A.b5(s,!0,s,A.aG(!1,q,!0,A.i3(s,A.F(A.a([A.am(e,D.f,s,s,s,20),D.N,A.w(A.a([A.d(f,s,s,s,s,s,C.ecH,s,s,s),D.aN,A.d(g,s,s,s,s,s,A.ad(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.j)],t),D.i,s,D.d,D.F,0,s),D.h,s,D.ax,new A.r(w,s,u,v,s,s,D.l),p,s,s,s,s,C.b60,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.dDf(this,d),s,s,s,s,s,s,s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s,D.S,s)}}
B.aYQ.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.q(26),n=A.ah(D.cF.j(0.55),1),m=this.c,l=x.p
o=A.a([new E.qY(A.u(p,A.w(A.a([C.eiT,D.Z,A.d(m.a,p,p,p,p,p,C.e62,p,p,p),D.ai,A.d(this.d,p,p,p,p,p,C.e9J,p,p,p),D.bz,A.d(m.b,p,p,p,p,p,C.e2K,p,p,p),D.Z,A.d(m.c,p,p,p,p,p,A.ad(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.r(p,p,n,o,p,C.c3m,D.l),p,p,p,p,D.an,p,p,p),0,p),D.cS,C.fv2,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new E.qY(new B.ai4(v,n[w],D.cF,p),w,p),D.Z],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fv3,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.J)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a25(r.a,r.b,D.cF,p),D.Z],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fv5,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.J)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a25(q.a,q.b,D.ar,p),D.Z],l))}D.c.v(o,m)}return A.bv(!0,p,o,p,C.feS,C.a1n,p,p,D.C,!1)}}
B.aYS.prototype={
A(d){var w,v,u,t,s=null,r=A.q(8),q=A.ah(D.a0,1),p=x.p,o=A.F(A.a([A.u(s,C.enC,D.h,s,s,new A.r(D.bg,s,s,A.q(999),s,s,D.l),s,s,s,s,Aa.kK,s,s,s),D.bJ,A.d(this.d,s,s,s,s,s,H.awW,s,s,s)],p),D.i,s,D.d,D.e,0,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e7k,s,s,s),l=A.q(18),k=A.ah(D.a0,1)
r=A.a([new E.qY(A.u(s,A.w(A.a([o,D.bz,m,D.J,A.u(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.e3t,s,s,s),D.h,s,s,new A.r(Z.k_,s,k,l,s,s,D.l),s,s,s,s,D.ad,s,s,1/0),D.a7,A.d(n.c,s,s,s,s,s,C.e0O,s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.r(D.y,s,q,r,C.cVm,s,D.l),s,s,s,s,D.an,s,s,s),0,s),D.cS,C.fv4,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new E.qY(new B.ai4(v,q[w],D.ar,s),w,s),D.Z],p))}r.push(D.z)
q=A.q(22)
o=A.ah(D.ar.j(0.45),1)
r.push(A.u(s,A.w(A.a([C.dOz,D.z,A.d(n.x,s,s,s,s,s,C.e34,s,s,s),D.ai,A.d(n.y,s,s,s,s,s,A.ad(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.r(C.aY7,s,o,q,s,s,D.l),s,s,s,s,D.ee,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.cS,C.fv1,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a25(t.a,t.b,D.ar,s),D.Z],p))}D.c.v(r,o)}r.push(D.L)
r.push(A.u(s,C.emx,D.h,s,s,new A.r(G.xy,s,s,A.q(18),s,s,D.l),s,s,s,s,D.ad,s,s,s))
return A.bv(!0,s,r,s,C.flN,C.a1n,s,s,D.C,!1)}}
B.aYR.prototype={
A(d){var w,v,u=this,t=null,s=A.b9(0,A.u(t,t,D.h,B1.m9.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.u(t,C.eqs,D.h,t,t,new A.r(D.jY,t,t,A.q(6),t,t,D.l),t,t,t,t,Aa.kK,t,t,t),q=A.q(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.a1(A.w(A.a([A.u(t,A.d(p.a,t,t,t,t,t,C.e10,t,t,t),D.h,t,t,new A.r(D.cO,t,t,q,t,t,D.l),t,t,t,t,C.b7u,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e6X,t,t,t),D.L,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.e5p,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1)
w=A.q(999)
v=A.ah(D.jY,1)
q=A.F(A.a([q,D.V,A.u(D.v,A.d(D.b.p(A.a5(n,"Art.","")),t,1,t,t,t,C.e72,t,t,t),D.h,t,t,new A.r(AD.jl,t,v,w,t,t,D.l),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t)
n=A.d8(new B.cKW(u))
w=A.q(14)
v=A.ah(D.a0,1)
return A.bv(!0,t,A.a([new E.qY(A.u(t,new A.aK(D.Q,t,D.X,D.u,A.a([s,new A.B(C.b95,A.w(A.a([new A.bM(D.a2,t,t,r,t),D.J,q,D.cS,AH.k4,D.a7,n,AH.k4,D.J,A.u(t,A.w(A.a([C.ehu,D.L,A.d(o+" "+p.c,t,t,t,t,t,C.e2y,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),D.h,t,t,new A.r(Z.k_,t,v,w,t,t,D.l),t,t,t,t,D.ad,t,t,t)],m),D.as,t,D.d,D.e,0,D.j),t)],m),t),D.h,t,t,C.aLE,t,t,C.fjK,t,t,t,t,1/0),0,t)],m),t,C.fdz,C.b5G,t,t,D.C,!1)}}
B.aTw.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.F(A.a([A.u(D.v,A.d(""+this.c,w,w,w,w,w,C.e3s,w,w,w),D.h,w,w,AD.tX,w,24,w,w,w,w,w,24),D.N,A.a1(A.d(v.a,w,w,w,w,w,C.edE,w,w,w),1)],u),D.n,w,D.d,D.e,0,w),s=A.d(v.b,w,w,w,w,w,C.e7w,w,w,w)
return A.u(w,this.e?A.F(A.a([A.a1(t,4),Au.tg,A.a1(s,8)],u),D.n,w,D.d,D.e,0,w):A.w(A.a([t,D.dL,new A.B(C.b90,s,w)],u),D.n,w,D.d,D.e,0,D.j),D.h,w,w,C6.BM,w,w,w,w,D.cm,w,w,w)}}
B.Nc.prototype={
A(d){var w=null
return A.F(A.a([A.am(this.c,this.e,w,w,w,21),D.N,A.a1(A.d(this.d,w,w,w,w,w,C.e5C,w,w,w),1)],x.p),D.i,w,D.d,D.e,0,w)},
gaq(){return this.d}}
B.ai4.prototype={
A(d){var w=null,v=A.q(20),u=A.ah(D.f.j(0.08),1),t=this.d,s=x.p
return A.u(w,A.F(A.a([A.u(D.v,A.d(""+this.c,w,w,w,w,w,D.h4,w,w,w),D.h,w,w,new A.r(this.e,w,w,w,w,w,D.af),w,34,w,w,w,w,w,34),D.V,A.a1(A.w(A.a([A.d(t.a,w,w,w,w,w,C3.IZ,w,w,w),D.ai,A.d(t.b,w,w,w,w,w,A.ad(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.j),1)],s),D.n,w,D.d,D.e,0,w),D.h,w,w,new A.r(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ad,w,w,w)}}
B.a25.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.q(18),s=A.ah(v.j(0.32),1)
return A.u(w,A.w(A.a([A.d(this.c,w,w,w,w,w,A.ad(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ai,A.d(this.d,w,w,w,w,w,A.ad(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.r(u,w,s,t,w,w,D.l),w,w,w,w,D.ad,w,w,1/0)},
gaq(){return this.c}}
B.kF.prototype={
aSq(d,e,f){var w=this,v=e==null?w.d:e
return new B.kF(w.a,w.b,w.c,v,w.e,w.f,d,f)},
c2b(d,e){return this.aSq(d,null,e)},
M3(){var w,v=this,u=v.d,t=C.Rx.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a6(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.aw_.prototype={
P(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.aeg.prototype={}
B.Px.prototype={
J(){return new B.akJ(new A.cq(D.b_,$.aB()))}}
B.akJ.prototype={
gaf3(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.ej(w.r,D.dF,D.cv),$.aB())}return v},
gaBK(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJW(){var w,v=this.r
if(v===$){w=A.I(this.a.c.w,x.N)
this.r=w
v=w}return v},
m(){var w=this.gaf3(),v=$.aB()
w.a4$=v
w.Y$=0
w=this.e
w.a4$=v
w.Y$=0
this.a_()},
a2Q(d){var w,v,u,t,s=this,r=A.I(s.gJW(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.p(w[u])
if(t.length!==0&&!D.c.aN(r,new B.cp2(t)))r.push(t)}s.l(new B.cp3(s,r))
s.e.cl(0,D.bO)},
gaCN(){var w=this,v=w.a.c,u=w.gaBK()
return v.aSq(D.b.p(w.gaf3().a.a),u,w.gJW())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ae(a2,D.Y,e).w.a.a,a0=d<430?d*0.94:430,a1=C.mK.h(0,g.gaBK())
if(a1==null)a1=C.Ma
w=x.p
v=A.F(A.a([A.u(f,C.buA,D.h,f,f,new A.r(a1.j(0.9),f,f,A.q(13),f,f,D.l),f,42,f,f,f,f,f,42),D.V,C.bay,A.bd(f,f,f,f,D.hV,f,f,new B.cp7(a2),f,f,f,"Fechar",f)],w),D.i,f,D.d,D.e,0,f)
u=A.q(16)
t=A.ah(D.f.j(0.14),1)
s=D.b.p(g.a.c.e)
u=A.u(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.e4V,f,f,f),D.h,f,f,new A.r(a1,f,t,u,f,f,D.l),f,f,f,f,D.b9,f,f,f)
t=A.a([],w)
for(s=C.mK.gc3(C.mK),s=s.gU(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.at(m,n===p?3:1,D.B,-1)
m=l===p?C.bwl:f
t.push(new A.B(AO.a0C,A.aG(!1,f,!0,A.u(f,m,D.h,f,f,new A.r(o,f,new A.br(k,k,k,k),f,f,f,D.af),f,40,f,f,f,f,f,40),D.bb,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cp8(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aR,C.eor,D.Z,A.F(t,D.i,f,D.d,D.e,0,f),D.cS,C.ayE,D.Z,A.d3(f,D.t,!0,f,!0,D.u,f,A.d5(),g.gaf3(),f,f,f,f,f,2,A.em(f,new A.cc(4,A.q(16),new A.at(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.cc(4,A.q(16),new A.at(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fci,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,C.dZf,f,f,f,f),D.cS,C.ehf,D.Z],w)
if(g.gJW().length!==0){t=A.a([],w)
for(s=g.gJW(),r=s.length,j=0;j<s.length;s.length===r||(0,A.J)(s),++j){i=s[j]
t.push(new B.aCB(A.d(i,f,f,f,f,f,f,f,f,f),new B.cp9(g,i),f))}D.c.v(u,A.a([A.cE(D.aG,t,D.aX,f,8,8),D.z],w))}u.push(A.F(A.a([A.a1(A.d3(f,D.t,!1,f,!0,D.u,f,A.d5(),g.e,f,f,f,f,f,2,A.em(f,new A.cc(4,A.q(16),new A.at(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.cc(4,A.q(16),new A.at(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bz3,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fhm,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbE7(),f,!1,f,f,!1,f,!0,f,D.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,D.b1,f,D.Ay,f,f),1),D.ag,B5.Bl(Cl.EP,C.fek,new B.cpa(g),"Adicionar tag",f)],w),D.i,f,D.d,D.e,0,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cwa[j]
if(!D.c.aN(g.gJW(),new B.cpb(h)))t.push(C8.HX(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cpc(g,h),f,f,f))}u.push(A.cE(D.aG,t,D.aX,f,8,8))
u=A.a1(A.bv(!0,f,u,f,f,Bv.Nu,f,f,D.C,!1),1)
e=A.ae(a2,D.fp,e).w
t=D.f.j(0.1)
return new A.bM(D.aE,f,f,A.b3(!1,D.H,!0,C.aI1,new A.aa(a0,1/0,A.cp(!0,A.w(A.a([new A.B(C.b82,v,f),u,A.u(f,A.F(A.a([new A.bR(1,D.ap,new A.cJ(D.aU,D.a2,D.h,A.n5(Cm.ER,C.fcf,C.ejA,new B.cpd(g,a2),A.hE(f,f,f,f,f,f,f,f,f,f,f,D.cY,f,f,f,f,f,D.f4,f,f,f,f,f,f,f,f)),f),f),D.bJ,new A.bR(1,D.ap,new A.cJ(D.aU,D.v,D.h,A.dr(B6.Vt,f,f,f,new B.cpe(a2),f,A.hE(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.f4,f,f,f,f,f,f,f,f)),f),f),D.N,new A.bR(1,D.ap,new A.cJ(D.aU,D.aE,D.h,W.dd(BH.ps,C.ffc,Cd.Jp,new B.cpf(g,a2),f),f),f)],w),D.i,f,D.d,D.e,0,f),D.h,f,f,new A.r(f,f,new A.br(new A.at(t,1,D.B,-1),D.A,D.A,D.A),f,f,f,D.l),f,f,f,f,new A.P(16,12,16,14+e.f.d),f,f,f)],w),D.i,f,D.d,D.e,0,D.j),D.W,!0),f),D.a1,D.M,24,C.fkn,f,f,f,f,D.U),f)}}
B.Fe.prototype={}
B.aEn.prototype={}
B.agx.prototype={
J(){return new B.aqK(A.a([],x.fR),Z.adl,C.cB1)}}
B.aqK.prototype={
ag_(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.ch(null,v))
return w[d]},
aI(d){var w=this
w.aS(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
m(){var w=this.Q
if(w!=null)w.V(0)
this.a_()},
aJK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ag_(s)
r=$.aO.b_$.x.h(0,r)
q=v.a(r==null?i:r.gaC())
if(q==null||q.fy==null)continue
r=A.e_(q.bW(0,i),D.G)
p=q.fy
if(p==null)p=A.az(A.aX("RenderBox was not laid out: "+A.aA(q).q(0)+"#"+A.dD(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a5t(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bB(i,i,i,i,i,i,i,i,i,C.Uy,j.a.d),C.awb],v))
v=j.e[h.a]
p=j.a.r
l=A.a3(p).i("W<1>")
p=A.I(new A.W(p,new B.dJm(h),l),l.i("L.E"))
D.c.v(r,B.ed1(v.a,D.bV,p))
w=A.bB(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a0(x.in).w
r=j.c
r.toString
r=A.bO(r,D.bq)
r=r==null?i:r.gbV()
k=A.lE(i,D.c6,i,i,i,w,D.ah,v,i,r==null?D.aM:r,D.bE)
k.Fo(u.gO(0).a)
return new A.aXc(D.m.K(k.fJ(u.fs(d)).a-m,0,n.length),h.a)},
aOM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.cB2
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.dJn()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a5t(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.p(D.b.Z(m,l,k)).length!==0)r.push(new A.anu([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bMY(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aOM(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u].a
s.push(new B.kF(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bF9(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
blm(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aJK(d.gbE(d))
if(w==null)return
v.l(new B.dJc(v,d,w))},
blo(d){var w,v,u,t=this
if(d.gcp()!==t.x)return
w=t.y
v=w!=null&&d.gbE(d).an(0,w).gdw()>10
u=t.aJK(d.gbE(d))
if(u==null&&!v)return
t.l(new B.dJd(t,v,u))},
blq(d){var w,v,u,t=this
if(d.gcp()!==t.x)return
w=t.aOM()
v=t.z
t.l(t.gaHe())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
blk(d){if(d.gcp()!==this.x)return
this.l(this.gaHe())},
a2F(d,e){return this.bDt(d,e)},
bDt(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a2F=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.ag_(e)
r=$.aO.b_$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dJf(t,d,e))
s=t.Q
if(s!=null)s.V(0)
t.Q=A.cD(D.qU,new B.dJg(t))
s=t.c.qk(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.tC(r,0.18,D.iz,D.ax,s===!0?D.a_:D.er),$async$a2F)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a2F,v)},
axF(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.aa(u,36,Bp.fX(!0,u,u,new B.dJa(t,this,d),d.length,u,u,D.fH,u,D.a9,new B.dJb(),!1),C.feN)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.Vt(a1,a4),a9=new B.dJs(a8,A.ad(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bMY()
a0=x.p
u=A.a([],a0)
if(B.esQ(a1)){t=D.bU.j(0.2)
s=A.q(999)
if(B.esQ(a1)){r=A.V("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.u(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.ecv,d,d,d),D.h,d,d,new A.r(t,d,d,s,d,d,D.l),d,d,d,d,Aa.kK,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
t=w===t.ax?t.ay:d
s=w===0
if(s)r=0
else{r=10
switch(a8[w].b.a){case 1:break
case 2:r=6
break
case 3:r=14
break
default:break}}switch(a8[w].b.a){case 1:q=16
break
case 2:q=32
break
default:q=0
break}p=w===a6
o=p?a7:d
p=!p
n=!p||w===e.as?D.o.j(0.18):D.K
m=new A.ao(12,12)
if(!p||w===e.as)l=D.o
else l=a8[w].b===Z.az2?D.o.j(0.3):D.K
p=!p||w===e.as?3:2
k=e.ag_(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.P(q,r,0,0),A.i3(d,new A.hR(e.bFu(b0,w,j.a,j.b,s,a9.$1(w),new A.eg(new B.dJr(e,a9,w,a2,a8,a5,v),d)),k),D.h,d,D.ce,new A.r(n,d,new A.br(D.A,D.A,D.A,new A.at(l,p,D.B,-1)),new A.aC(m,m,m,m),d,d,D.l),D.f2,d,d,o,d,D.nJ,d,d),t))}i=A.w(u,D.n,d,D.d,D.e,0,D.j)
h=E.evc(a1,a4)
g=h.length===0?i:A.w(A.a([e.axF(h),D.bz,i],a0),D.n,d,D.d,D.e,0,D.j)
u=e.a.w
if(!u)return g
f=A.b5(d,d,d,A.q5(D.ij,i,C.fe3,e.gblj(),e.gbll(),d,e.gbln(),d,d,e.gblp()),!1,d,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.S,d)
if(h.length===0)return f
return A.w(A.a([e.axF(h),D.bz,f],a0),D.n,d,D.d,D.e,0,D.j)},
bFu(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.d8(new B.dJl(w,this,f,h,i,e,j))}}
B.aar.prototype={
A(d){var w=null,v=this.d
return new A.aa(v,v,A.cF(w,w,w,new B.aVC(this.c,this.e,w),D.aA),w)}}
B.aVC.prototype={
aj(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.mo(0,q,q)
w=$.as()
v=A.aD()
v.r=this.c.gB(0)
v.b=D.aC
v.c=2
v.d=D.b7
v.e=D.c8
u=new B.cEt(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.aX(AN.t0,w[s],v)
break
case"volume":w=new A.bo(w.r,D.a8,r,r,A.a([],x.v))
w.I(new A.ci(11,5))
w.I(new A.b2(6,9))
w.I(new A.b2(2,9))
w.I(new A.b2(2,15))
w.I(new A.b2(6,15))
w.I(new A.b2(11,19))
w.I(new A.du())
d.b6(w,v)
d.dI(C.dM7,-1.1,2.2,!1,v)
d.dI(C.dM6,-1.1,2.2,!1,v)
break
case"nota":w=new A.bo(w.r,D.a8,r,r,A.a([],x.v))
w.I(new A.ci(16,3))
w.I(new A.b2(5,3))
w.I(new A.eC(3,3,3,5))
w.I(new A.b2(3,19))
w.I(new A.eC(3,21,5,21))
w.I(new A.b2(19,21))
w.I(new A.b2(21,19))
w.I(new A.b2(21,8))
w.I(new A.du())
w.I(new A.ci(15,3))
w.I(new A.b2(15,8))
w.I(new A.b2(21,8))
d.b6(w,v)
break
case"pena":w=new A.bo(w.r,D.a8,r,r,A.a([],x.v))
w.I(new A.ci(20.24,12.24))
w.aRa(C.djk,!1,Cb.HF)
w.I(new A.b2(5,10.5))
w.I(new A.b2(5,19))
w.I(new A.b2(13.5,19))
w.I(new A.du())
w.I(new A.ci(16,8))
w.I(new A.b2(2,22))
w.I(new A.ci(17.5,15))
w.I(new A.b2(9,15))
d.b6(w,v)
break}},
bl(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.QA.prototype={
gnW(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.Aw.prototype={
gnW(){return D.c.aN(this.b,new B.bbu())},
gaq(){return this.a}}
B.S0.prototype={
J(){return new B.apm(A.Qy(0,1))}}
B.apm.prototype={
a2(){this.a7()
this.a_n()},
m(){this.d.m()
this.a_()},
a_n(){return this.blQ()},
blQ(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_n=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.d_Q(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$a_n)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a2(l)
o=A.ak(l)
m.a=C.lY
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.d_R(m,r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_n,v)},
aGE(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ae(w,D.ak,x.w).w.ax?D.a_:D.eI
this.d.zL(d,D.ax,w)},
bKs(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cR()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+I.h_(v)
r=this.a
q=r.c
w.kG(A.a([A1.oX(p,p,p,D.o,A4.f8,p,p,!1,p,p,D.co,"aula-artigo:"+u+":"+v+":"+(t+1),!1,!0,p,p,I.h_(r.e),"Aula do artigo, "+q,D.ew,s,D.eu,p,o)],x.I))},
bt_(){var w=null,v=new B.d_S()
return A.bv(!0,w,A.a([v.$1(28),D.a7,v.$1(180),D.a7,v.$1(120)],x.p),w,C.fm9,Aq.r2,w,w,D.C,!1)},
bKr(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cR()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+I.h_(v)
q=this.a
t=q.c
w.kG(A.a([A1.oX(s,s,s,D.o,A4.f8,s,s,!1,s,s,D.co,"aula-artigo:"+u+":"+v,!1,!0,s,s,I.h_(q.e),"Aula do artigo, "+t,D.ew,r,D.eu,s,p)],x.I))},
bio(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.AK,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.L,A.d(l,q,q,q,q,q,C.e9w,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.J,new A.bM(D.a2,q,q,W.dd(Ag.ka,C.fcw,C.el5,r.gbKq(),A.c_(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.q(20)
u=r.c
u.toString
t=x.w
u=A.ae(u,D.Y,t).w
s=r.c
s.toString
t=D.m.K(D.k.a6(u.a.a*A.ae(s,D.fc,t).w.b),720,1600)
D.c.v(m,A.a([D.J,A.dR(v,new AG.jk(1.6,new A.ol(w,D.b3,D.v,t,D.b5,k?"Imagem da aula do "+I.h_(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.q(16)
w=A.ah(D.a0,1)
D.c.v(m,A.a([D.J,A.u(q,F.jv(l,q,q,C.e5z,q),D.h,q,q,new A.r(D.y,q,w,k,q,q,D.l),q,q,q,q,D.ad,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.J,F.jv(l,q,q,C.ecP,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aR,new A.bM(D.a2,q,q,W.dd(Ag.ka,new A.z("aula-artigo-ouvir-"+p,o),C.ef1,new B.d_T(r,d),A.c_(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bv(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),Aq.r2,D.fH,q,D.C,!1)},
bQe(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.q(999)
p=A.dR(p,A.fR(D.y,s,s,s,6,d===0?0:(r+1)/d,Ak.WK),D.a1,s)
w=A.a1(A.fv(C.ek_,C.fhe,r===0?s:new B.d_U(t),s),1)
v=A.c_(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.d_V(t):new B.d_W(t)
u=x.p
return A.cp(!0,new A.B(A5.Nd,A.w(A.a([p,D.z,A.F(A.a([w,D.V,A.a1(A.cM(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.fg_,r,v),1)],u),D.i,s,D.d,D.e,0,s)],u),D.i,s,D.d,D.F,0,D.j),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+I.h_(t.a.e)
v=K.dK(d)?64:s
u=K.dK(d)?A.f6(s,new B.d_Y(d)):s
v=A.eT(s,D.M,s,s,s,s,s,u,v,s,A.d(w,s,1,D.x,s,s,C.e1R,s,s,s),s)
if(t.f)u=t.bt_()
else u=!q||!r.gnW()?A.aR(new A.B(D.lq,A.w(A.a([C.bwU,D.J,A.d("Aula do "+I.h_(t.a.e)+" em preparo",s,s,s,s,s,C.e49,D.I,s,s),D.Z,C.eok],x.p),D.i,s,D.d,D.F,0,D.j),s),s,C.fiN,s):A.Zj(D.u,t.d,new B.d_Z(t,r,p),p,C.fbO,new B.d0_(t),D.a9)
return A.bC(v,D.M,u,!t.f&&q&&r.gnW()?t.bQe(p):s,s,s)}}
B.J0.prototype={}
B.SB.prototype={
J(){return new B.b1s()},
gaq(){return this.d}}
B.b1s.prototype={
A(d){var w=null,v=K.dK(d)?64:w,u=K.dK(d)?A.f6(w,new B.dIi(d)):w,t=A.d(this.a.d,w,1,D.x,w,w,w,w,w,w),s=x.p
t=A.eT(A.a([A.bd(w,w,w,w,AW.Po,w,w,new B.dIj(this),w,w,w,"Compartilhar aula",w)],s),D.M,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.bC(t,D.M,A.aR(new A.b6(AX.Xx,A.bv(!0,w,A.a([new X.ZE(u,v,w),new A.B(D.ad,A.d(v,w,w,w,w,w,Bt.fF,w,w,w),w)],s),w,w,w,w,w,D.C,!1),w),w,w,w),w,w,w)}}
B.axe.prototype={
A(d){var w=this.c,v=w?"Remover dos favoritos":"Favoritar"
return new B.aba(w,this.d,26,D.dd,this.r,v,null)}}
B.axg.prototype={
A(d){var w=this
return new B.a70(w.c,w.d,24,w.f,w.r,null)}}
B.a0x.prototype={
A(d){return new A.cS("Jurisprudencia",A.ecO(),new B.bVG(this),null)}}
B.a0B.prototype={
A(d){return new A.cS("Praticar o artigo",B.f9j(),new B.bWT(this),null)}}
B.BX.prototype={
gaq(){return this.b}}
B.Mw.prototype={
J(){return new B.aNz(null,null)}}
B.aNz.prototype={
ga5G(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,Cc.dh,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(A.ae(w,D.ak,x.w).w.ax){w=u.ga5G()
w.aR(0)
w.sB(0,0.5)}else{w=u.ga5G()
v=w.r
if(!(v!=null&&v.a!=null))w.uR(0,!0)}},
m(){this.ga5G().m()
this.b8H()},
A(d){var w=null,v=x.b,u=A.dq(D.dB,this.ga5G(),w)
return A.aR(new A.B(BT.jx,A.w(A.a([A.ly(D.v,A.u(w,C.bzP,D.h,w,w,new A.r(D.o.j(0.14),w,w,A.q(26),w,w,D.l),w,92,w,w,w,w,w,92),w,new A.aZ(u,new A.aM(0.92,1.08,v),v.i("aZ<bq.T>"))),D.cS,C.esP,D.L,C.eff,D.bz,C.dUW],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)}}
B.LP.prototype={
J(){var w=A.a([],x.f7)
return new B.aq9(new B.BU(w),C.adC,new A.cq(D.b_,$.aB()),A.K(x.S,x.c4),B.ejZ(268435456))},
gaq(){return this.c}}
B.aq9.prototype={
gt8(){var w,v=this,u=v.fr
if(u===$){w=new B.aFk(v.d,D.dr,!1,null,new B.xe(0,null,Q.rE,x.jp),C.QN,A.ar(x.S),new A.bL(new A.b0($.bc,x.D),x.h),A.a([],x.f7))
w.aKr()
v.fr!==$&&A.aW()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.gt8().ai(0,v.gaxZ())
w=v.P1()
v.ay!==$&&A.bQ()
v.ay=w
w.b8(new B.du5(v),x.H)},
P1(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$P1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=A.bj()
n=D.b.R(A.lh(t.a.d),"http")?$.Ak().MH(A.lh(t.a.d)).lJ(0,D.p6,new B.dtl()).bU(new B.dtm()):A.dx(null,x.jv)
w=3
return A.b(o,$async$P1)
case 3:m=e
w=4
return A.b(n,$async$P1)
case 4:l=e
if(t.c==null){w=1
break}s=t.a.d
r=m.a
q=J.R(r)
p=A.eE(q.h(r,"pdf_pagina_"+s))
if(p==null)p=1
t.ch=l
s=A.eE(q.h(r,"pdf_marcador_"+t.a.d))
t.w=s==null?0:s
t.x=p
s=p>1
t.y=s
if(s)t.Q=new A.bL(new A.b0($.bc,x.g5),x.jV)
case 1:return A.k(u,v)}})
return A.l($async$P1,v)},
m(){var w,v,u=this,t=u.gt8(),s=t.k2
D.c.H(s,u.gaxZ())
t.ax=!0
w=t.fy
if(w!=null)w.V(0)
D.c.a9(s)
t.aKQ(!1)
t=u.fx
t.a4$=$.aB()
t.Y$=0
t=u.go
t.y=!0
t.eX()
if(u.dx)X.ag0(Y.avl)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cW(0,!1)
u.a_()},
bwU(){return},
bfB(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.fO(D.ig,new B.dt9(w,v),x.H)},
a_X(d){return this.bma(d)},
bma(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$a_X=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.aaj(),$async$a_X)
case 6:r=f
q=A.a([],x.bR)
p=new B.dti(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.dtj(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.dtk(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_X,v)},
bgO(){if(this.c!=null)this.l(new B.dtb())},
a_5(){var w=0,v=A.m(x.H),u=this,t
var $async$a_5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.dta(u,t))
w=2
return A.b(X.ag0(t?Y.dXD:Y.avl),$async$a_5)
case 2:return A.k(null,v)}})
return A.l($async$a_5,v)},
bUU(d){return this.fy.bv(0,d,new B.dtC(this,d))},
Dk(d){return this.bPI(d)},
bPI(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$Dk=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.dtK(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cW(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.v8(t.x),$async$Dk)
case 6:w=4
break
case 5:w=8
return A.b(A.bj(),$async$Dk)
case 8:w=7
return A.b(f.aW("Int","pdf_pagina_"+t.a.d,t.f),$async$Dk)
case 7:t.x=t.f
case 4:case 1:return A.k(u,v)}})
return A.l($async$Dk,v)},
gaJ_(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bEB(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.foW
w=d?D.a9:D.C
v=A.a([p.gt8().gcdj()],x.i5)
u=d?Ac.dmX:Ac.dmY
t=new B.bCy(D.M,new B.aIq(w,12,12),u,4096,C.aWk,BF.a_O,0.000008,new B.dtw(p),new B.dtx(p),new B.dty(p),new B.dtz(),1,80,268435456,p.go,0.35,0.35,new B.dtA(),new B.dtB(p),v,C.duQ,C.duV)
s=p.ch
if(s==null)s=A.lh(p.a.d)
if(D.b.R(s,"file://")){w=A.di(s,0,o).FZ()
v=p.CW
u=p.gaJ_()
r=A.fY(D.kU,x.X)
return new B.Zw(new B.aFb(w,o,!0,!0,!0,new B.ES(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.di(s,0,o)
v=p.CW
u=p.gaJ_()
r=v===0
q=B.f_Z(w,o,!1)
return new B.Zw(new B.aFc(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Tq(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Tq=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aB()
q=new A.cq(new A.ej(""+s,D.dF,D.cv),r)
s=u.c
s.toString
w=2
return A.b(A.li(null,null,!0,null,new B.dtq(u,q),s,null,!0,x.S),$async$Tq)
case 2:t=e
q.a4$=r
q.Y$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.v8(t),$async$Tq)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Tq,v)},
gblw(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bKK(){var w,v=this,u=null,t=v.gblw(),s=v.cy
if(s==null)s=0
w=x.S
w=R.e7I(!1,new B.dtH(v),C.car,A.dZ([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dlH:A.jR(!0,u,u,new B.dtI(v,t),s,u,u,u,u,u,u,D.C)}else s=A.jR(!0,u,u,new B.dtJ(v),v.r,u,u,u,C.b7q,u,u,D.C)
return A.u(u,A.w(A.a([new A.B(BI.a12,w,u),A.a1(s,1)],x.p),D.i,u,D.d,D.e,0,D.j),D.h,D.nh,u,u,u,u,C.fhv,u,u,u,u,300)},
biS(){var w,v,u=this,t=null,s=u.gt8(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.a1(A.d3(t,D.t,!0,t,!0,D.u,t,A.d5(),u.fx,t,t,t,t,t,2,C.bCq,D.E,!0,t,t,!0,t,!1,t,D.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dtd(u),t,new B.dte(u),t,!1,t,t,!1,t,!0,t,D.an,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ah,t,D.b1,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.bd(t,t,t,t,Ad.a4k,t,t,q?t:new B.dtf(u),t,t,t,"Resultado anterior",t)
return A.u(t,A.F(A.a([w,D.N,s,v,A.bd(t,t,t,t,C.bt5,t,t,q?t:new B.dtg(u),t,t,t,"Pr\xf3ximo resultado",t),A.bd(t,t,t,t,D.hV,t,t,new B.dth(u),t,t,t,"Fechar busca",t)],x.p),D.i,t,D.d,D.e,0,t),D.h,D.nh,t,t,t,t,C.fix,t,C.b7t,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ae(d,D.Y,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=K.dK(d)?64:l
v=K.dK(d)?A.f6(l,new B.dtP(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.aa(28,40,new Az.t2(r,s==null?Az.Ag("detalhe",r):s,4,l),l),D.ag],u))}t.push(A.a1(A.d(m.a.c,l,1,D.x,l,l,l,l,l,l),1))
t=A.F(t,D.i,l,D.d,D.e,0,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.bd(l,l,l,l,C.bz4,l,C.fiH,new B.dtQ(m),l,l,l,s,l))}u.push(A.bd(l,l,l,l,D.kP,l,C.fft,new B.dtR(m),l,l,l,"Buscar no livro",l))
u.push(A.bd(l,l,l,l,C.a4B,l,l,new B.dtX(m),l,l,l,k,l))
u.push(A.bd(l,l,l,l,C.a4X,l,l,new B.dtY(m),l,l,l,j,l))
if(g){s=x.y
u.push(R.e7I(!1,new B.dtZ(m),C.chJ,A.dZ([m.e],s),!0,l,s))}u.push(A.bd(l,l,l,l,C.bAk,l,C.fjj,m.gaxH(),l,l,l,"Tela cheia",l))
u.push(D.V)
w=A.eT(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.biS())
t=A.a([],v)
if(e)t.push(m.bKK())
s=g&&!m.dx?860:1/0
t.push(A.a1(A.aR(new A.b6(new A.aE(0,s,0,1/0),m.bEB(f),l),l,l,l),1))
u.push(A.a1(A.F(t,D.i,l,D.d,D.e,0,l),1))
u=A.a([A.w(u,D.i,l,D.d,D.e,0,D.j)],v)
if(m.dx)u.push(A.b9(l,A9.yj(l,C.bte,C.fkO,m.gaxH(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.b9(0,A.aR(A9.yj(l,C.a4Z,l,s<=1?l:new B.du_(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.b9(0,A.aR(A9.yj(l,D.kQ,l,r>0&&s>=r?l:new B.du0(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.etG(m.x,m.r)){t=A.ah(D.f.j(0.15),1)
s=A.q(24)
u.push(A.b9(104,A.aR(new A.b6(AA.tU,A.u(l,A.w(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,At.dM,l,l,l),D.aa,C.eun,D.z,A.F(A.a([A.a1(A.fv(C.elS,l,new B.du1(m),l),1),D.ag,A.a1(A.cM(BP.B4,l,new B.du2(m),l),1)],v),D.i,l,D.d,D.e,0,l)],v),D.n,l,D.d,D.F,0,D.j),D.h,l,l,new A.r(D.nh,l,t,s,C.abM,l,D.l),l,l,l,l,Ae.a1f,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ah(D.f.j(0.15),1)
s=A.q(28)
r=m.r
q=r>0
p=A.a1(new BM.a6N(q?m.f/r:0,D.o,l),1)
o=m.f
n=""+o
r=A.F(A.a([p,D.ag,A.d(q?"P\xe1gina "+n+" de "+r+", "+D.k.a6(o*100/r)+"%":"P\xe1gina "+n,l,l,l,l,l,Bm.mV,l,l,l)],v),D.i,l,D.d,D.e,0,l)
q=m.f
p=A.bd(l,l,l,l,C.a4Z,l,l,q<=1?l:new B.du3(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
o=A.a([p,new B.axg(q,new B.dtS(m),D.o,o,l)],v)
q=m.w
if(q>0&&q!==m.f)o.push(A.bd(l,l,l,l,C.btP,l,l,new B.dtT(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
o.push(A.bd(l,l,l,l,C.buB,l,l,m.gbUT(),l,l,l,"Ir para p\xe1gina",l))
o.push(A.bd(l,l,l,l,C.a4B,l,l,new B.dtU(m),l,l,l,k,l))
o.push(A.bd(l,l,l,l,C.a4X,l,l,new B.dtV(m),l,l,l,j,l))
q=m.r
o.push(A.bd(l,l,l,l,D.kQ,l,l,q>0&&m.f>=q?l:new B.dtW(m),l,l,l,h,l))
u.push(A.b9(12,A.aR(new A.b6(AA.tU,A.u(l,A.w(A.a([new A.B(C.b9p,r,l),A.F(o,D.i,l,D.zD,D.e,0,l)],v),D.i,l,D.d,D.F,0,D.j),D.h,l,l,new A.r(D.nh,l,t,s,C.abM,l,D.l),l,l,l,l,Ac.a1Y,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.bC(w,l,new A.aK(D.Q,l,D.X,D.u,u,l),l,l,l)}}
B.L2.prototype={
J(){var w=null,v=x.N,u=$.b7V(),t=$.aB(),s=x.C
return new B.apg(A.ar(v),A.ar(v),C.lB,C.lB,new AF.Xv(u),new A.cq(D.b_,t),A.jF(!0,w,!0,!0,w,w,!1),new A.ch(w,s),C.QG,new A.dP(!1,t),A.iA(0,!0,w,w),new A.ch(w,s),C.cB0)}}
B.apg.prototype={
gcE(){var w=this.d
return w===$?this.d=this.a.d:w},
gQ1(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.d2(w)
v=t.kv(w,new B.cUS(this))
u=t.kv(w,new B.cUT())
return v>=0&&u>=0&&v>u},
gIw(){var w=this.a.c,v=this.gQ1()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcE().a},
gQY(){return"pilula-artigo:"+this.a.c.r+":"+this.gcE().a},
aN8(){var w,v=this,u=$.cR(),t=u.gfg(),s=!1
if(!v.gmD())if(t!=null){w=t.a
w=w===v.gIw()||w===v.gQY()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aX9()
else{u.arj(v.p3)
v.p3=null}},
ay3(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aN8()
w=$.cR()
v=w.gfg()
if(v==null||v.a!==o.gIw()){if(o.p1!==-1)o.l(new B.cUz(o))
return}u=w.at
t=u==null?null:D.m.ag(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ag(w.as.a,1000)/t:0
u=o.gcE()
r=D.m.ag(w.as.a,1000)
q=o.R8
p=B.f62(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cUA(o,p))
if(w.r&&o.w==="Artigo")$.aO.p1$.push(new B.cUB(o))},
a_S(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$a_S=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=A.V("_.*$",!0,!1,!1,!1)
h=A.dZ([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),A.a5(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.b4().b
d===$&&A.e()
d=d.a1("narracoes_artigos").aB(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=A.I(j,A.M(j).c)
w=7
return A.b(d.i0("tabela_nome",j).co(60),$async$a_S)
case 7:p=a2
o=new B.cUG()
for(d=J.ag(p),j=x.f;d.t();){n=d.gC(d)
if(!j.b(n))continue
i=J.v(n,"artigo_numero")
i=o.$1(A.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.D(i,o.$1(g.a)))continue
m=J.v(n,"word_timings")
if(x.j.b(m)&&J.c5(m)){l=A.a([],x.gC)
for(d=J.ag(m);d.t();){k=d.gC(d)
if(j.b(k)){i=A.c6(J.v(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=A.c6(J.v(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.be(l,new A.aXg(f,i))}}r.R8=l
r.ay3()}w=1
break A}t=2
w=6
break
case 4:t=3
a0=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_S,v)},
m(){var w,v=this,u=$.cR()
u.T(0,v.gay2())
if(v.p2){v.p2=!1
u.arj(v.p3)
v.p3=null}v.db.i3()
u=v.k3
if(u!=null)u.V(0)
u=v.fy
w=$.aB()
u.a4$=w
u.Y$=0
v.go.m()
u=v.k4
u.a4$=w
u.Y$=0
v.ok.m()
v.a_()},
H3(d){return this.bfD(d)},
bfD(d){var w=0,v=A.m(x.H),u=this,t
var $async$H3=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=D.k.K(u.f+d,9,23)
u.l(new B.cUm(u,t))
w=3
return A.b(A.bj(),$async$H3)
case 3:w=2
return A.b(f.aW("Double","fonte_leitura",t),$async$H3)
case 2:return A.k(null,v)}})
return A.l($async$H3,v)},
gbr6(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kF(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
bd8(){this.l(new B.cTD(this))
$.aO.p1$.push(new B.cTE(this))},
bu1(){var w=this,v=w.k3
if(v!=null)v.V(0)
w.go.ha()
w.l(new B.cUU(w))},
bkI(d){var w,v=this,u=B.f6X(v.gcE().c,d,v.dx)
v.l(new B.cUF(v,u))
w=v.k3
if(w!=null)w.V(0)
if(u.length!==0)v.k3=A.cD(D.hS,v.gbQo())},
ajQ(d){var w=this
if(w.k1.length===0)return
w.l(new B.cUY(w,d))
w.aLo()},
aLo(){$.aO.p1$.push(new B.cV0(this))},
gafZ(){return"anotacao_"+this.a.c.r+"_"+this.gcE().a},
gmD(){var w=this.a.c
return AP.dXR(w.d,w.e,w.r)},
gaE7(){return this.a.c.e.toUpperCase()==="CP"&&C.amq.W(0,E.b7f(this.gcE().a))},
gai8(){var w,v,u,t=this
if(!t.gmD()&&t.dy){w=t.a.c
v=t.gcE()
u=t.gcE()
u=B.f8p(t.dx,v.a,w.e,u.c)
w=u}else w=C.adu
return w},
H6(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$H6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cUn(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.i3(),$async$H6)
case 4:if(u.c!=null)u.l(new B.cUo(u))
case 3:w=6
return A.b(A.bj(),$async$H6)
case 6:w=5
return A.b(e.aW("Bool","grifo_pronto_ativo",r),$async$H6)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}return A.k(null,v)}})
return A.l($async$H6,v)},
ga40(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.afW[w]
u=A.fh(v.a)
t=s.d
if(u===A.fh((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cR().ai(0,w.gay2())
w.aN8()
w.ok.ai(0,new B.cVr(w))
w.oo()},
a_P(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a_P=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.gmD()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.ebi(t.gcE().a,t.gQ1(),s.d),$async$a_P)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cUE(t,r))
case 1:return A.k(u,v)}})
return A.l($async$a_P,v)},
oo(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$oo=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(!t.gmD())B.auS(t.a.c.d).b8(new B.cUJ(t),x.H)
t.a_P()
w=3
return A.b(Ah.XQ(),$async$oo)
case 3:s=e
w=4
return A.b(A.bj(),$async$oo)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cUK(t,s,r))
w=5
return A.b(B.dUj(t.a.c,t.gcE()),$async$oo)
case 5:q=e
w=6
return A.b(B.dUk(t.a.c,t.gcE()),$async$oo)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cUL(t,q,p))
w=7
return A.b(B.e_d(t.a.c,t.gcE()),$async$oo)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.R(n)
w=o.gae(n)&&J.c5(t.Q)?10:12
break
case 10:w=13
return A.b(B.a5q(t.a.c,t.gcE(),t.Q),$async$oo)
case 13:w=11
break
case 12:t.l(new B.cUM(t,n))
m=t.a.c
l=t.gcE()
k=A.a([],x.c)
for(j=o.gU(n);j.t();)k.push(j.gC(j).M3())
w=14
return A.b(r.aW("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bo(k,null)),$async$oo)
case 14:w=15
return A.b(r.aW("Bool","grifo_"+t.a.c.r+"_"+t.gcE().a,o.gbF(n)),$async$oo)
case 15:case 11:case 9:w=16
return A.b(B.dZZ(t.a.c,t.gcE()),$async$oo)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cUN(t,i))
w=19
return A.b(r.aW("String",t.gafZ(),i),$async$oo)
case 19:case 18:case 1:return A.k(u,v)}})
return A.l($async$oo,v)},
PG(d,e){return this.bpt(d,e)},
bpt(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$PG=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oc(new A.mS(d)),$async$PG)
case 2:t=u.c
if(t!=null)t.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$PG,v)},
Ci(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Ci=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aB()
n=new A.cq(new A.ej(p,D.dF,D.cv),o)
p=t.c
p.toString
w=3
return A.b(A.dL(null,null,new B.cUQ(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$Ci)
case 3:s=e
r=D.b.p(n.a.a)
n.a4$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bj(),$async$Ci)
case 5:w=4
return A.b(e.aW("String",t.gafZ(),r),$async$Ci)
case 4:w=6
return A.b(B.b7t(t.a.c,t.gcE(),r),$async$Ci)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cUR(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(u,v)}})
return A.l($async$Ci,v)},
ns(d,e,f,g,h){var w=null,v=A.q(16),u=A.q(16),t=A.q(16),s=A.ah(D.f.j(0.07),1),r=x.p
return A.b3(!1,D.H,!0,v,A.aG(!1,u,!0,A.u(w,A.F(A.a([A.am(d,g,w,w,w,24),D.ez,A.a1(A.w(A.a([A.d(e,w,1,D.x,w,w,Bx.wt,w,w,w),D.aN,A.d(f,w,1,D.x,w,w,A.ad(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.aq,D.e,0,D.j),1),A.am(AS.P8,D.f.j(0.35),w,w,w,20)],r),D.i,w,D.d,D.e,0,w),D.h,w,w,new A.r(w,w,s,t,w,w,D.l),w,72,w,w,D.cg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.y,0,w,w,w,w,w,D.U)},
bdK(){var w,v,u=this,t=null
if(u.gmD())return
w=u.ga40()
v=u.c
v.toString
A.dL(D.K,t,new B.cTW(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
bei(){var w,v,u,t=this,s=null
if(t.gmD())return
w=t.gcE()
v=A.V("Art\\.?",!1,!1,!1,!1)
w=A.a5(w.a,v,"")
u=A.b8(D.b.p(A.a5(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bm(new B.cUk(u),s,x.z)
A.af(w,!1).al(v)
return}w=t.c
w.toString
A.dL(D.K,s,new B.cUl(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bKn(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmD())return
w=$.cR()
v=w.gfg()
if(v!=null){u=v.a
u=u===n.gIw()||u===n.gQY()}else u=!1
if(u){w.kq()
return}n.gcE()
u=n.a.c
t=n.gcE()
s=B.f8q(n.gQ1(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cUZ(n))
n.a_S()
u=n.gIw()
t=n.gcE()
r=n.a.c
w.kG(A.a([A1.oX(m,m,m,D.o,A4.f8,m,m,!1,m,m,D.eK,u,!1,!0,m,m,I.h_(n.gcE().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.ew,t.a+" \xb7 "+r.a,D.eu,m,s)],x.I))
return}q=n.ga40()
if(q==null)n.c.a0(x.q).f.aQ(A.cX(m,m,m,m,m,D.u,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.ab,m,m,m,m,m,m,m,m,m,m))
else{u=n.gQY()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kG(A.a([A1.oX(m,m,m,D.o,A.a([new AU.av(q.d,q.e)],x.eV),m,m,!1,m,m,C5.eL,u,!1,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.ew,t+" \xb7 "+r,D.eu,m,o)],x.I))}},
tF(d,e,f){return this.bR6(d,e,f)},
T6(d,e){return this.tF(d,e,!0)},
bR6(d,e,f){var w=0,v=A.m(x.y),u,t=this,s,r,q,p,o,n,m
var $async$tF=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$tF)
case 3:p=h
o=t.a.c
n=t.gcE()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r)m.push(d[r].M3())
w=4
return A.b(p.aW("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bo(m,null)),$async$tF)
case 4:w=5
return A.b(p.aW("Bool","grifo_"+t.a.c.r+"_"+t.gcE().a,d.length!==0),$async$tF)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cV1(t,d))
w=6
return A.b(B.a5q(t.a.c,t.gcE(),d),$async$tF)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tF,v)},
bGT(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
akB(d){var w,v,u,t,s,r
for(w=J.ag(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.c2b(s.r,s.w)}return d},
vi(d){return this.bdM(d)},
bdM(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$vi=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.f0e(m,d),$async$vi)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.WA?4:5
break
case 4:m=J.bK(t.Q,new B.cTX(t,s))
m=A.I(m,m.$ti.i("L.E"))
w=6
return A.b(t.T6(m,"Grifo removido"),$async$vi)
case 6:w=1
break
case 5:t.l(new B.cTY(t,s))
m=A.a([],x.Z)
for(r=J.ag(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.T6(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$vi)
case 7:case 1:return A.k(u,v)}})
return A.l($async$vi,v)},
ajI(d){var w,v,u=A.a([],x.Z)
for(w=J.ag(this.Q);w.t();){v=w.gC(w)
if(!D.c.aN(d,new B.cUW(v)))u.push(v)}D.c.v(u,d)
D.c.bg(u,new B.cUX())
return u},
Ha(d,e){return this.bhl(d,e)},
bhk(d){return this.Ha(d,!0)},
bhl(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Ha=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.p(q.a[3]).length===0){w=1
break}s=q.a
r=t.akB(new B.kF(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.tF(t.ajI(A.a([r],x.Z)),"Trecho grifado",!1),$async$Ha)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.vi(r),$async$Ha)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$Ha,v)},
a_a(d){return this.bhn(d)},
bhn(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$a_a=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r){q=d[r].a
p=q[3]
if(D.b.p(p).length!==0)o.push(t.akB(new B.kF(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.tF(t.ajI(o),"Trecho grifado",!1),$async$a_a)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a_a,v)},
Hb(d,e){return this.bho(d,e)},
bho(d,e){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$Hb=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
o.push(u.akB(new B.kF(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ajI(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.tF(t,p,!q),$async$Hb)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.vi(D.c.gdm(o)),$async$Hb)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Hb,v)},
bh7(d,e,f,g){var w,v,u=this,t=J.bK(u.Q,new B.cUC(d,e,f))
if(!t.gae(0)){u.vi(t.gN(0))
return}if(u.dy&&!u.at){w=u.gai8()
v=new A.W(w,new B.cUD(d,e,f),A.a3(w).i("W<1>"))
if(!v.gae(0)){w=u.c
w.toString
B.esE(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.anu([f,e,d,g])
u.Ha(u.CW,!1)},
H8(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$H8=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.i3(),$async$H8)
case 5:if(r.c!=null)r.l(new B.cUs(r))
w=1
break
case 4:r.l(new B.cUt(r))
t=7
w=10
return A.b(r.db.wf(new B.cUu(r),new B.cUv(r),new B.cUw(r)),$async$H8)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a2(n)
if(o instanceof AF.T2){q=o
if(r.c==null){w=1
break}r.l(new B.cUx(r))
q.toString
r.c.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cUy(r))
r.c.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$H8,v)},
bN4(d){var w,v=this,u=null,t=B.f6a(v.gcE().c,d,v.dx),s=t.a
if(s.length===0){v.c.a0(x.q).f.aQ(A.cX(u,u,u,u,u,D.u,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cV_(v,t))
v.c.a0(x.q).f.aQ(A.cX(u,u,u,u,u,D.u,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}v.Hb(s,w)},
aDs(){var w=this
if(w.ay)w.db.i3()
w.l(new B.cUV(w))},
bdO(){var w=null,v=this.gai8(),u=this.c
u.toString
A.dL(D.y,w,new B.cUc(this,v,u),w,u,!0,!0,!0,Bk.dK,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcE().a),a5=a2.gai8(),a6=x.w,a7=A.ae(a9,D.Y,a6).w,a8=a2.gmD()?"Artigo":a2.w
if(!a2.gmD())w=(a2.x!=null||E.ebN(a2.a.c.e,a2.gcE().a))&&C.dSi.k(0,a8)
else w=!1
v=A.cN(0,new A.dS(!0,A.aR(A.dY("assets/images/brasao-republica.webp",D.v,a3,480,a3,a3,a3,!1,D.b5,D.cT,!1,240,C.ffw,C.aCD,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.u(a3,a3,D.h,a3,a3,new A.r(D.f.j(0.28),a3,a3,A.q(999),a3,a3,D.l),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.d6:D.fH
s=a2.dx
r=s?D.ro:D.vb
r=A.am(r,s?D.o:D.a6,a3,a3,a3,26)
s=s?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
q=x.p
s=A.F(A.a([new B.axe(a4,new B.cVc(a2),D.a6,a3),A.bd(a3,a3,a3,a3,r,a3,a3,new B.cVd(a2),a3,a3,a3,s,a3),D.bJ,C.dUH],q),D.i,a3,D.d,D.e,0,a3)
r=A.a([A.a1(A.d(I.h_(a2.gcE().a),a3,a3,a3,a3,a3,C.e26,a3,a3,a3),1)],q)
if(!a2.gmD()&&B.ewr(a2.a.c.e,a2.gcE().a))r.push(new B.aCF(a2.dy,a2.gbge(),a3))
else if(a2.a.c.w.length!==0){p=A.q(999)
o=A.q(999)
r.push(A.aG(!1,p,!0,A.u(a3,C.dON,D.h,a3,a3,new A.r(D.y,a3,A.ah(D.f.j(0.12),1),o,a3,a3,D.l),a3,a3,a3,a3,C.b6w,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cVe(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a2_,s,a3),new A.B(C.b8h,A.F(r,D.i,a3,D.d,D.e,0,a3),a3)],q)
if(!a2.gmD()){r=A.a([],q)
p=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaE7())p.push("F\xf3rmula")
else p.push("Pegadinhas")
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.J)(p),++n){m=p[n]
l=new A.ao(12,12)
k=a2.w===m
j=k?D.o:D.K
i=new A.ao(12,12)
k=k?D.f:D.a6
r.push(new A.B(BN.a0F,A.aG(!1,new A.aC(l,l,l,l),!0,A.u(D.v,A.d(m,a3,a3,a3,a3,a3,new A.t(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.r(j,a3,a3,new A.aC(i,i,i,i),a3,a3,D.l),a3,a3,a3,a3,D.cg,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cVj(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.u(a3,A.bv(!0,a3,r,a3,a3,D.f3,a3,a3,D.a9,!1),D.h,a3,a3,C.aJI,a3,44,a3,D.DO,a3,a3,a3,a3))}r=w?0:20
p=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmD()?104:140
else l=84
if(o){k=A.a([],q)
if(a2.gcE().b.length!==0)D.c.v(k,A.a([A.d(a2.gcE().b.toUpperCase(),a3,a3,a3,a3,a3,C.e0H,a3,a3,a3),D.a7,A.u(a3,a3,D.h,a3,a3,new A.r(a3,a3,a3,a3,a3,new A.aY(D.a2,D.aE,D.O,A.a([D.o.j(0.35),D.o.j(0.08),D.K],x.W),a3,a3),D.l),a3,1,a3,a3,a3,a3,a3,a3),Bq.lJ],q))
j=a2.gcE()
i=I.h_(a2.gcE().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.J)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbr6()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.agx(j.c,i,h+1,g,f,a2.at,a2.gbh6(),a2.CW,a2.gbhm(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bp,A.t3(A.iv(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bAE,a3,a3,a3,a3,a2.gaCO(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.ayE,a3,a3),a3,a3,a3,a3)],q))
k=A.w(k,D.n,a3,D.d,D.e,0,D.j)}else if(a8==="F\xf3rmula"&&a2.gaE7()){k=C.amq.h(0,E.b7f(a2.gcE().a))
k.toString
k=new B.aBi(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.ayB(k,a8,j+1,i.d,i.a,a2.gcE().a,a2.gQ1(),a3)
k=i}else k=E.ebN(a2.a.c.e,a2.gcE().a)&&C.dR_.k(0,a8)?new B.ayE(a2.gcE().a,a8,a2.f+1,a3):new B.a6H(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.P(r,24,p,l),k,a3))
t=A.a1(A.bv(!0,a3,s,a2.ok,a3,D.W,t,a3,D.C,!1),1)
s=A.ae(a9,D.ak,a6).w.ax?D.a_:D.f2
if(o){r=A.ah(D.f.j(0.15),1)
p=A.q(32)
l=A.a([],q)
if(!a2.gmD()){k=A.a1(a2.afv("grade","Fun\xe7\xf5es",a2.gbdJ()),1)
j=A.a1(a2.afv("alvo","Praticar",a2.gbeh()),1)
i=A.q(999)
h=$.cR()
D.c.v(l,A.a([k,j,A.a1(A.aG(!1,i,!0,new A.aa(76,58,new A.aK(D.v,a3,D.X,D.h,A.a([A.b9(a3,new A.q4(new B.cVk(a2),A.u(a3,C.aS6,D.h,a3,a3,new A.r(a3,a3,A.ah(D.y,4),a3,A.a([new A.bu(0,D.am,D.o.j(0.45),D.iw,20)],x.V),C.c3Q,D.af),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.dyz],q),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbKm(),a3,a3,a3,a3,a3,a3,a3),1)],q))}l.push(A.a1(a2.afv("nota","Anota\xe7\xf5es",a2.gaCO()),1))
k=a2.at||J.c5(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcE().a)
l.push(A.a1(a2.az1("pena","Grifar",a2.gawQ(),k,J.aq(a2.Q)+a5.length),1))
p=new A.B(D.DE,new A.bM(D.v,a3,1,new A.b6(D.BJ,A.u(a3,A.cp(!0,A.F(l,D.dg,a3,D.d,D.e,0,a3),D.W,!1),D.h,a3,a3,new A.r(D.nh,a3,r,p,D.R2,a3,D.l),a3,a3,C.fei,a3,D.dT,a3,a3,a3),a3),a3),a3)
r=p}else r=C.dVd
s=A.w(A.a([D.z,u,t,A.DC(D.aY,r,D.u,D.ax,s,a3)],q),D.i,a3,D.d,D.e,0,D.j)
r=D.o.j(0.45)
r=A.b9(a3,A.b5(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dVF,D.bb,!0,a3,a3,a3,a3,C.fgN,a3,a3,a3,a3,a3,a3,new B.cVl(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.bb,a3,a3,D.U),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.b9(u,new A.q4(new B.cVm(a2),a3,$.cR(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmD()&&a2.p1>=0?188:108
else t=24
p=a2.fx?A.ae(a9,D.fp,a6).w.f.d:0
l=A.ae(a9,D.ak,a6).w.ax?D.a_:D.js
if(a2.fx){a6=D.k.K(A.ae(a9,D.Y,a6).w.a.a-32,280,420)
k=A.q(999)
j=A.ah(D.bV.j(0.55),1)
i=a2.fy
h=A.a1(A.d3(a3,D.t,!0,a3,!0,D.u,a3,A.d5(),i,a3,a3,a3,a3,a3,2,C.bC1,D.E,!0,a3,a3,!0,a3,!1,a2.go,D.aT,a3,a3,a3,C.fdb,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbkH(),a3,new B.cVn(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.an,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,Bc.Vd,!0,D.ah,a3,D.b1,a3,D.kj,a3,a3),1)
if(D.b.p(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.fbF,a3,a3,a3,a3,Bd.q9,a3,a3,a3)
g=a2.k1.length===0
f=A.bd(a3,a3,a3,a3,C.bwn,a3,C.fkz,g?a3:new B.cVo(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dN)
a6=A.u(a3,A.F(A.a([C.bxc,D.N,h,i,f,A.bd(a3,a3,a3,a3,G.a4n,a3,C.fbt,g?a3:new B.cVp(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dN),A.bd(a3,a3,a3,a3,D.Pw,a3,C.few,a2.gbu0(),a3,a3,a3,"Fechar busca",D.dN)],q),D.i,a3,D.d,D.e,0,a3),D.h,a3,a3,new A.r(D.y,a3,j,k,A5.Qc,a3,D.l),a3,a3,C.fkA,a3,C.b68,a3,a3,a6)}else{a6=D.bV.j(0.55)
a6=A.b5(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dV4,D.bb,!0,a3,a3,a3,a3,C.feY,a3,a3,a3,a3,a3,a3,a2.gbd7(),a3,a3,a3,a3,a3,a3,a3),D.h,D.y,6,a3,a3,new A.hz(0,new A.at(a6,1,D.B,-1)),a3,a3,D.U),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3)}l=A.a([new A.f2(a2.k4,new B.cVq(a2),a3,a3,x.eu),A.DC(D.aE,a6,D.u,D.ax,l,a3),D.Z],q)
if(a2.fr){a6=A.q(18)
k=A.ah(D.f.j(0.12),1)
D.c.v(l,A.a([A.u(a3,A.w(A.a([A.bd(a3,a3,a3,a3,C.byv,a3,C.fe9,new B.cVf(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.k.a6(a2.f+1)+"px",a3,a3,a3,a3,a3,As.fl,a3,a3,a3),A.bd(a3,a3,a3,a3,C.bsU,a3,C.fjo,new B.cVg(a2),a3,a3,a3,"Diminuir fonte",a3)],q),D.i,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.r(D.y,a3,k,a6,A5.Qc,a3,D.l),a3,a3,a3,a3,Be.NA,a3,a3,a3),D.Z],q))}a6=D.o.j(0.5)
l.push(A.b5(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dV9,D.bb,!0,a3,a3,a3,a3,C.fiY,a3,a3,a3,a3,a3,a3,new B.cVh(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.bb,a3,a3,D.U),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3))
l=A.a([v,s,r,u,A.b9(t+p,A.w(l,D.dg,a3,D.d,D.F,0,D.j),a3,a3,a3,16,a3,a3)],q)
if(a2.at&&o){a6=A.q(22)
v=A.q(22)
u=A.ah(D.ar.j(0.55),1)
t=a2.ax
s=A.am(t?AI.pj:D.nO,D.ar,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.F(A.a([s,D.N,A.a1(A.d(t,a3,a3,a3,a3,a3,D.lP,a3,a3,a3),1),A.bd(a3,a3,a3,a3,Bg.Pr,a3,a3,a2.gbu3(),a3,a3,a3,"Fechar grifo",a3)],q),D.i,a3,D.d,D.e,0,a3)],q)
if(a2.ay)t.push(C.dlv)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bM,A.d('"'+s+'"',a3,2,D.x,a3,a3,D.hZ,a3,a3,a3),a3))
s=A.a([],q)
for(r=C.mK.gc3(C.mK),r=r.gU(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.at(j,i?3:1,D.B,-1)
j=i?C.byR:a3
s.push(new A.B(D.cP,A.aG(!1,a3,!0,A.u(a3,j,D.h,a3,a3,new A.r(k,a3,new A.br(a1,a1,a1,a1),a3,a3,a3,D.af),a3,36,a3,a3,a3,a3,a3,36),D.bb,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cVi(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bJ)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bqI:AI.pj
s.push(A.bd(a3,a3,a3,a3,A.am(p,r?D.cx:D.ar,a3,a3,a3,a3),a3,a3,a2.gbgp(),a3,a3,a3,q,a3))
if(J.c5(a2.Q))s.push(A.bd(a3,a3,a3,a3,C.a5f,a3,a3,a2.gawQ(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.F(s,D.i,a3,D.d,D.e,0,a3))
l.push(A.b9(104,A.b3(!1,D.H,!0,a6,A.u(a3,A.w(t,D.n,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.r(a3,a3,u,v,a3,a3,D.l),a3,a3,a3,a3,D.a18,a3,a3,a3),D.h,D.y,12,a3,a3,a3,a3,a3,D.U),a3,a3,12,12,a3,a3))}return new A.bM(D.aY,a3,a3,A.b3(!1,D.H,!0,D.jX,new A.aa(a3,a7.a.b*0.9,new A.aK(D.Q,a3,D.X,D.h,l,a3),a3),D.a1,D.y,0,a3,a3,a3,a3,a3,D.U),a3)},
az1(d,e,f,g,h){var w,v,u=null,t=A.q(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.aar(d,28,s,u)],r)
if(h>0){w=A.q(999)
v=A.ah(D.y,2)
s.push(A.b9(u,A.u(D.v,A.d(""+h,u,u,u,u,u,C.e8g,u,u,u),D.h,u,C.aJh,new A.r(D.c_,u,v,w,u,u,D.l),u,u,C.feJ,u,Y.a1T,u,u,u),u,u,u,-11,-7,u))}return A.aG(!1,t,!0,new A.B(C1.kJ,A.w(A.a([new A.aK(D.Q,u,D.X,D.h,s,u),D.ai,A.d(e,u,1,u,u,u,A.ad(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.i,u,D.d,D.F,0,D.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
afv(d,e,f){return this.az1(d,e,f,!1,0)}}
B.S_.prototype={
J(){return new B.b0x()}}
B.b0x.prototype={
ga40(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.afW[w]
if(v.a===u.d.a)return v}return null},
a_A(d,e,f){var w=null,v=x.p
return A.t3(new A.B(D.ad,A.w(A.a([A.F(A.a([A.am(f,D.o,w,w,w,22),D.N,A.a1(A.d(d,w,w,w,w,w,B3.ax0,w,w,w),1)],v),D.i,w,D.d,D.e,0,w),D.Z,F.jv(e,w,w,C.e0g,w)],v),D.n,w,D.d,D.e,0,D.j),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga40(),n=K.dK(d)?64:p,m=K.dK(d)?A.f6(p,new B.d00(d)):p,l=q.a
l=A.eT(p,p,p,p,p,p,p,m,n,p,A.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=A.a([A.eh(q.a.c.y,-0.15),A.eh(q.a.c.y,-0.62)],x.W)
m=A.d(q.a.d.a,p,p,p,p,p,A.ad(p,p,D.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,D.T,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=A.a([m,D.L,A.d(v.length===0?w.c.a:v,p,p,p,p,p,B4.awj,p,p,p),D.L,A.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,A.ad(p,p,D.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)D.c.v(v,A.a([D.bz,W.dd(Ag.ka,p,C.ej0,new B.d01(q,d,o),A.c_(D.f,p,p,p,p,D.o,p,p,p,p,p,p,p,p))],u))
n=A.u(p,A.w(v,D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.r(p,p,p,D.fd,p,new A.aY(D.aI,D.b2,D.O,n,p,p),D.l),p,p,p,p,C.b79,p,p,1/0)
w=m?p:o.d
w=q.a_A("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,D.uZ)
v=q.a_A("Artigo na \xedntegra",q.a.d.c,D.aV)
m=m?p:o.e
m=q.a_A("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,T.lt)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return A.bC(l,p,A.bv(!0,p,A.a([n,new A.B(Bi.hz,A.w(A.a([w,D.a7,v,D.a7,m,D.a7,q.a_A("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",D.d1)],u),D.i,p,D.d,D.e,0,D.j),p)],u),p,p,D.W,D.fH,p,D.C,!1),p,p,p)}}
B.as4.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
B.aBi.prototype={
A(d){var w=this.c
return new Af.XZ(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.flu)}}
B.n7.prototype={
gdz(){var w,v,u,t=this.e
if(t<=0)return""
w=D.m.ag(t,3600)
v=D.m.ag(D.m.a3(t,3600),60)
u=D.m.a3(t,60)
if(w>0)return""+w+":"+D.b.aO(D.m.q(v),2,"0")+":"+D.b.aO(D.m.q(u),2,"0")
return""+v+":"+D.b.aO(D.m.q(u),2,"0")},
aJ(){var w=this,v=w.f
v=v==null?null:v.cc()
return A.a6(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
B.Rh.prototype={}
B.ahj.prototype={
q(d){return y.l},
$ibD:1}
B.SA.prototype={
J(){return new B.b1r()}}
B.b1r.prototype={
gbYh(){var w,v=B.aux(this.a.f)
if(v.length!==0)return v
w=B.aux(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bYg()
var w=this.a
AJ.Ab("videoaula_artigo",w.d+":"+w.e,0)},
DV(d){return this.bm1(d)},
bYg(){return this.DV(!1)},
bm1(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$DV=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dHp(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Ns(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$DV)
case 7:q=f
if(r.c==null||!J.D(h,r.r)){w=1
break}r.l(new B.dHq(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
o=A.ak(g)
if(r.c==null||!J.D(h,r.r)){w=1
break}r.l(new B.dHr(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DV,v)},
bhY(d){var w,v
AJ.Ab("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bm(new B.dHm(d),null,x.H)
A.af(w,!1).al(v)},
aQd(d,e){var w=null,v=A.q(999),u=A.ah(Al.eF,1)
return A.u(w,A.F(A.a([A.am(d,D.bV,w,w,w,16),D.aW,A.d(e,w,w,w,w,w,AY.Vh,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,new A.r(D.y,w,u,v,w,w,D.l),w,w,w,w,Ck.N4,w,w,w)},
blI(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gdz().length!==0)m.push(d.gdz())
l=d.f
if(l!=null)m.push(""+A.cO(l))
w=D.c.a5(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.q(20)
u=d.a
t=A.q(20)
s=A.ah(Al.eF,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.i_(r,D.v,720,new B.dHn(),D.b3,!1,n,n,n,n,n,D.cl,n)
q=A.aR(A.u(n,C.bxx,D.h,n,n,D.i8,n,58,n,n,n,n,n,58),n,n,n)
p=A.q(999)
o=x.p
p=A.a([r,C.b_c,q,A.b9(n,A.u(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,As.fl,n,n,n),D.h,n,n,new A.r(C.aTY,n,n,p,n,n,D.l),n,n,n,n,G.NE,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.x,n,n,C.axp,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.dL,A.d(w,n,2,D.x,n,n,C.ebK,n,n,n)],o))
q.push(D.a7)
q.push(C.dOt)
return A.b5(n,!0,n,A.b3(!1,D.H,!0,v,A.aG(!1,n,!0,A.u(n,A.w(A.a([new AG.jk(1.7777777777777777,new A.aK(D.Q,n,D.bK,D.u,p,n),n),new A.B(BX.pd,A.w(q,D.n,n,D.d,D.e,0,D.j),n)],o),D.n,n,D.d,D.e,0,D.j),D.h,n,n,new A.r(n,n,s,t,n,n,D.l),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dHo(this,d),n,n,n,n,n,n,n),D.a1,D.y,0,n,n,n,n,n,D.U),!1,n,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.S,n)},
bt1(){var w=null
return new A.B(C.b5F,A.w(A.a([C.buu,D.J,A.d(this.e instanceof B.ahj?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.e3j,D.I,w,w),D.bz,W.dd(Av.iX,C.fhf,D.cN,new B.dHs(this),A.c_(D.o,w,w,w,w,D.f,w,w,C.b7Z,w,w,w,w,w))],x.p),D.i,w,D.d,D.e,0,D.j),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=K.dK(d)?64:r,o=K.dK(d)?A.f6(r,new B.dHt(d)):r,n=x.p
p=A.eT(A.a([A.bd(r,r,r,r,Av.iX,r,r,s.f?r:new B.dHu(s),r,r,r,"Atualizar videoaulas",r)],n),D.M,r,r,0,D.f,r,o,p,r,C.ep9,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.e9v,r,r,r),D.ai,A.d(s.gbYh(),r,r,r,r,r,C.e3y,r,r,r),D.L,C.ep7],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.P2:C.bsh
u=A.a([D.a7,A.cE(D.aG,A.a([s.aQd(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aQd(C.bqh,""+q.a.length+" op\xe7\xf5es")],n),D.aX,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.Z,A.d(v,r,r,r,r,r,Bz.ay8,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.w(o,D.n,r,D.d,D.e,0,D.j),D.cS],n)
if(s.f)o.push(C.dl9)
else if(s.e!=null)o.push(s.bt1())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.blI(w[t],t)],n)
if(t<w.length-1)v.push(D.J)
D.c.v(o,v)}return A.bC(p,D.M,A.cp(!0,A.aR(new A.b6(D.i7,B_.aGs(A.bv(!0,r,o,r,r,C.b6P,D.fH,r,D.C,!1),D.o,new B.dHv(s)),r),r,r,r),D.W,!1),r,r,C.fep)}}
B.Ch.prototype={
J(){return new B.ap_(this.$ti.i("ap_<Ch.T,Ch.S>"))}}
B.ap_.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.efp(w.$ti.c)
v.e=w
v.Or()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){if(v.d!=null){v.ays()
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.h8(D.Mk,w.b,w.c,w.d,w.$ti)}v.Or()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.e()
return v.pG(d,w)},
m(){this.ays()
this.a_()},
Or(){var w,v=this
v.d=v.a.c.hl(new B.cQ6(v),new B.cQ7(v),new B.cQ8(v))
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.h8(D.uu,w.b,w.c,w.d,w.$ti)},
ays(){var w=this.d
if(w!=null){w.V(0)
this.d=null}}}
B.afL.prototype={
pG(d,e){return this.e.$2(d,e)}}
B.a70.prototype={
J(){return new B.aMW(A.ar(x.jx),null,1,!1)},
kc(d){return this.d.$1(d)}}
B.aMW.prototype={
gafu(){var w,v,u=this,t=u.d
if(t===$){w=u.a.c?1:0
v=A.bJ(null,C.a0u,new A.aS(252e3),1,w,u)
u.d!==$&&A.aW()
u.d=v
t=v}return t},
aI(d){var w,v,u=this
u.aS(d)
w=u.gafu()
v=u.a
v.toString
w.e=C.a0u
if(d.c===v.c)return
v=u.c
v.toString
v=A.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0)w.sB(0,u.a.c?1:0)
else if(u.a.c)w.k9(0,0)
else w.ds(0)},
m(){this.gafu().m()
this.b8s()},
A(d){var w,v,u,t,s=this,r=null,q=A.aw(d).ax,p=s.a,o=p.c,n=p.x
p=p.e
w=Math.max(48,p*1.2)
v=s.gafu()
u=s.a.f
t=q.rx
if(t==null)t=q.k3
return A.b5(r,!0,r,A.cb(D.bs,A.tH(A.aR(A.cF(r,r,r,new B.aYW(v,u,t,v),new A.al(p,p)),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.c4A(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,D.S,r)}}
B.aYW.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n=this.b,m=n.x
m===$&&A.e()
w=e.gdu()
n=n.Q
n===$&&A.e()
v=n===D.fq
n=e.a/2
u=w*0.29
u=new B.cKZ(e.b/2-w*0.42,w*0.84,w,n-u,n+u,e)
t=v?0:Math.sin(C.bCN.a8(0,m)*3.141592653589793)*w*0.07
d.c.translate(0,t)
s=v?D.ec.a8(0,m):C.bDc.a8(0,m)
if(s<1){n=u.$2(1,1)
$.as()
r=A.aD()
r.b=D.aC
r.c=w*0.075
r.e=D.c8
r.r=this.d.gB(0)
d.b6(n,r)}if(s<=0)return
q=v?1:C.bDb.a8(0,m)
n=Math.max(0.13,s*(v?1:1+Math.sin(C.bCR.a8(0,m)*3.141592653589793)*0.1))
m=q*s
r=u.$2(n,m)
$.as()
p=A.aD()
o=this.c
p.r=o.gB(o)
p.b=D.ay
d.b6(r,p)
m=u.$2(n,m)
n=A.aD()
n.r=o.gB(o)
n.b=D.aC
n.e=D.c8
n.c=w*0.075
d.b6(m,n)},
bl(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.arR.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=Ay.fn(w)
w=s.c
w.toString
v=AB.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
B.aba.prototype={
J(){return new B.aTn(A.ar(x.jx),null,1,!1)},
kc(d){return this.d.$1(d)}}
B.aTn.prototype={
gajb(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,H.MR,D.k5,1,v.a.c?1:0,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aI(d){var w,v,u=this
u.aS(d)
w=u.gajb()
v=u.a
v.toString
w.e=H.MR
v=v.c
if(d.c===v)return
if(v){v=u.c
v.toString
Bh.on(v,w)}else w.sB(0,0)},
m(){this.gajb().m()
this.b9E()},
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=q.y
q=q.e
w=Math.max(48,q*1.2)
v=s.gajb()
u=s.a
t=u.f
u=u.r
return A.b5(r,!0,r,A.cb(D.bs,A.tH(A.aR(new A.da(A.cF(r,r,r,new B.aS6(v,t,u,C.cLR,v),new A.al(q,q)),r),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.csS(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,D.S,r)}}
B.aS6.prototype={
aj(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=a4.b.x
a5===$&&A.e()
w=a7.gdu()
v=a6.c
v.translate(a7.a/2,a7.b/2)
u=1-C.bD6.a8(0,a5)
if(u>0){J.bF(v.save())
a6.b0(0,0.6+0.4*u)
t=B.eoe(w)
$.as()
s=A.aD()
s.b=D.aC
s.c=w*0.075
s.e=D.c8
r=a4.d
s.r=r.j(r.a*u).gB(0)
a6.b6(t,s)
v.restore()}if(a5===0)return
q=C.bD3.a8(0,a5)
p=C.bCP.a8(0,a5)
if(p<1){o=w*0.68*q
n=o*(1-p)
$.as()
v=A.aD()
v.b=D.aC
v.c=n
v.r=A.aH(a4.c,a4.e[1],p).gB(0)
a6.aX(D.G,o-n/2,v)}m=C.bCM.a8(0,a5)
if(m>0&&m<1){l=1-C.bDg.a8(0,m)
for(v=a4.e,k=0;k<8;k=i){j=k*3.141592653589793/4-1.5707963267948966
for(i=k+1,t=[new A.d9([0,1.02,0.055,k]),new A.d9([0.24,0.84,0.035,i])],s=t.length,h=0;h<s;++h){r=t[h].a
g=r[0]
f=r[1]
e=r[2]
d=r[3]
r=j+g
a0=w*(0.5+(f-0.5)*m)
a1=Math.cos(r)
r=Math.sin(r)
$.as()
a2=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
a2.r=v[D.m.a3(d,4)].gB(0)
a6.aX(new A.x(a0*a1,a0*r),w*e*l,a2)}}}a3=C.bDd.a8(0,a5)
if(a3>0){a6.b0(0,a3)
a5=B.eoe(w)
$.as()
v=A.aD()
v.r=a4.c.gB(0)
a6.b6(a5,v)}},
bl(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)||d.e!==this.e}}
B.asS.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=Ay.fn(w)
w=s.c
w.toString
v=AB.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
B.cra.prototype={
gCJ(){var w,v=this,u=v.go
if(u===$){w=A.aw(v.fr)
v.go!==$&&A.aW()
u=v.go=w.ax}return u},
gi2(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aw(t.fr)
t.id!==$&&A.aW()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCJ()
u=v.rx
v=u==null?v.k3:u
v=w.cb(v)
w=v}return w},
gdn(d){return new A.cf(new B.crb(this),x.hR)},
gce(d){return D.K},
gcq(){return D.K},
gwt(){var w=this.gCJ(),v=w.rx
w=v==null?w.k3:v
return w},
gwB(){var w=this.gCJ(),v=w.rx
w=v==null?w.k3:v
return w},
gf8(){var w=this.gCJ(),v=w.to
if(v==null){v=w.L
w=v==null?w.k3:v}else w=v
w=new A.at(w,1,D.B,-1)
return w},
giw(){var w=null,v=this.gCJ(),u=v.rx
v=u==null?v.k3:u
return new A.i8(18,w,w,w,w,v,w,w,w)},
gcQ(d){return D.dT},
gwY(){var w=this.gi2(),v=w==null?null:w.r
if(v==null)v=14
w=A.bO(this.fr,D.bq)
w=w==null?null:w.gbV()
w=A.wb(D.f4,D.cP,A.aF((w==null?D.aM:w).b0(0,v)/14-1,0,1))
w.toString
return w}}
B.aCB.prototype={
A(d){var w=null
A.aw(d)
A.aw(d)
return BU.aGf(!1,w,D.bb,w,w,w,w,D.h,w,new B.cra(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.fD,w,w,w,0,w,w,w,w),w,AM.a4F,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.ES.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.ES&&this.a===e.a&&A.fD(this.b,e.b)},
gG(d){return A.aU(this.a,C.c52.jm(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"PdfDocumentRefKey("+this.a+")"}}
B.rg.prototype={
FQ(){return $.e42().bv(0,this,new B.bBT(this))}}
B.aFc.prototype={
uw(d){var w=0,v=A.m(x.x),u,t=this
var $async$uw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5j(),$async$uw)
case 3:w=4
return A.b($.b7S().LZ(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$uw)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uw,v)}}
B.aFb.prototype={
uw(d){var w=0,v=A.m(x.x),u,t=this
var $async$uw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5j(),$async$uw)
case 3:w=4
return A.b($.b7S().aXu(t.c,!0,t.d,!0),$async$uw)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uw,v)}}
B.JV.prototype={
aah(d,e){return this.cau(0,e)},
me(d){return this.aah(0,!1)},
cau(d,e){var w=0,v=A.m(x.ld),u,t=this,s,r
var $async$aah=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.z8()
$.Al()
r.hc(0)
w=3
return A.b(B.aJQ(t,new B.bBQ(t,e,r),x.ld),$async$aah)
case 3:u=g
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aah,v)},
ai(d,e){this.b.E(0,e)
return new B.bBO(this,e)},
T(d,e){this.b.H(0,e)
this.SM()},
SM(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.e42()
v=u.a
if(w.h(0,v)===u)w.H(0,v)
w=u.c
if(w!=null)w.m()
u.e=u.d=u.c=null
u.r=u.f=0
u.w=null}},
au(){var w,v=this.b,u=A.I(v,A.M(v).c),t=u.length,s=0
for(;s<u.length;u.length===t||(0,A.J)(u),++s){w=u[s]
if(v.k(0,w))w.$0()}},
XQ(d,e,f,g){return this.chY(d,e,!0,g,g.i("0?"))},
chY(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q=this,p
var $async$XQ=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.me(0)],x.en)
w=6
return A.b(A.e6w(p,x.z),$async$XQ)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a9<0>").b(p)?p:A.dp(p,g),$async$XQ)
case 10:p=j
w=8
break
case 9:p=null
case 8:u=p
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2;--q.x
q.SM()
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$XQ,v)},
b2l(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.m()
w.e=w.d=null;++w.f
w.au()
return!0}}
B.JW.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.JW)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
aoN(d){return new B.JW(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.cEk.prototype={}
B.bCG.prototype={
Fd(){var w=0,v=A.m(x.H),u,t=this
var $async$Fd=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aJQ(t,new B.bCJ(t),x.P),$async$Fd)
case 3:case 1:return A.k(u,v)}})
return A.l($async$Fd,v)},
aXu(d,e,f,g){return this.D1(new B.bCK(d,g),!0,null,f,"file%"+d,g)},
LZ(d,e,f,g,h,i,j,k,l){return this.cd6(d,!0,f,g,h,i,j,k,!1)},
cd6(d,e,f,g,h,i,j,k,a0){var w=0,v=A.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$LZ=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.bCL(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Fd(),$async$LZ)
case 9:p=A.dPr(new B.bCM(i))
o=b.G
m.a=new B.cEk(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.D1(new B.bCN(m,d,k,h,f,!1),!0,q,g,"uri%"+d.q(0),k),$async$LZ)
case 10:m=a2
u=m
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q.$0()
throw l
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$LZ,v)},
D1(d,e,f,g,h,i){return this.bKg(d,!0,f,g,h,i)},
bKg(d,e,f,g,h,i){var w=0,v=A.m(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$D1=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Fd(),$async$D1)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.b0($.bc,s)
p.a=8
w=10
return A.b(p,$async$D1)
case 10:q=k
if(q==null)throw A.y(C.aOp)
case 8:w=11
return A.b(d.$1(q),$async$D1)
case 11:o=k
p=J.R(o)
n=A.c6(p.h(o,"errorCode"))
m=n==null?null:D.k.aa(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aX("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.DR(null,null,x.bU)
n=new B.aVf(o,f,s,B.eS7(o))
n.Q=B.e8V(n,x.j.a(p.h(o,"pages")))
n.XL(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.QC()
if(s.c)A.az(A.aX(y.r))
l=s.b
if((l.c&4)===0)s.x9(p)
if(!l.gnv())A.az(l.nj())
l.lU(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.k(u,v)}})
return A.l($async$D1,v)}}
B.aVf.prototype={
gTV(){var w="docHandle",v="documentId",u=A.K(x.N,x.z),t=this.b,s=J.R(t)
u.n(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.n(0,v,s.h(t,v))
return u},
T_(d,e,f){return this.bQJ(d,e,f,f.i("0?"))},
a4Y(d,e){return this.T_(d,null,e)},
bQJ(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r=this,q,p,o
var $async$T_=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$T_)
case 7:q=i
if(r.d){if(e!=null)e.$1(q)
u=null
w=1
break}u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.d){u=null
w=1
break}throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$T_,v)},
m(){var w=this.e
return w==null?this.e=this.a3S():w},
a3S(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$a3S=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aM(0)
u=2
w=5
return A.b(B.A1("closeDocument",r.b),$async$a3S)
case 5:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.c
if(q!=null)q.$0()
w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a3S,v)},
aaj(){var w=0,v=A.m(x.fA),u,t=this,s,r
var $async$aaj=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a4Y(new B.cBH(t),x.Y),$async$aaj)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bI(x.j.a(J.v(r,"outline")),new B.cBI(),x.eZ)
s=A.I(s,s.$ti.i("au.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aaj,v)},
aak(d,e,f){return this.caC(d,e,f)},
caB(d,e,f){return this.aak(d,e,f,x.z)},
caC(d,e,f){var w=0,v=A.m(x.H),u,t=this
var $async$aak=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aJQ(t,new B.cBM(t,f,D.ha,e,d),x.P),$async$aak)
case 3:case 1:return A.k(u,v)}})
return A.l($async$aak,v)},
a4y(d,e){return this.bOL(d,e)},
bOL(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$a4y=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.yo(d.slice(0),A.a3(d).c)
w=3
return A.b(B.aJQ(t,new B.cBE(t,e,s),x.P),$async$a4y)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a4y,v)},
aME(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.e()
w=g.length
v=A.a([],x.G)
u=A.K(x.S,x.ni)
t=A.H1(new B.cBF(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.J)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.bC9(p,r)==null)throw A.y(A.d4("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.eKV(p,m)
v.push(l)
k=J.v(t.hL(),p)
if(k==null)k=-1
if(k!==-1)u.n(0,m,new B.acH(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.bC9(n[m-1],r)
i=B.bC9(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.n(0,m,new B.Zt(l,o))}}h.Q=A.fY(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wH(h,u))}},
XL(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bE(d))return
w=A.a([],x.nS)
for(v=J.ds(d),v=v.gU(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.R(t)
r=A.bk(s.h(t,"face"))
q=D.k.aa(A.i2(s.h(t,"weight")))
p=A.kL(s.h(t,"italic"))
o=D.k.aa(A.i2(s.h(t,"charset")))
o=$.eyu().h(0,o)
o.toString
w.push(new B.aFe(r,q,p,o,D.k.aa(A.i2(s.h(t,"pitchFamily")))))}this.y.E(0,new B.aFa(w))}}
B.aVh.prototype={
V(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$V=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.I(q,A.M(q).c)
w=7
return A.b(B.A1("cancelRender",A.a6(["renderIds",q],x.X,x.z)),$async$V)
case 7:t=2
w=6
break
case 4:t=3
o=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V,v)}}
B.MR.prototype={
a7Z(){return new B.aVh(A.ar(x.S))},
LN(){var w=0,v=A.m(x.cq),u,t=this,s,r,q,p,o
var $async$LN=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a4Y(new B.cC2(t),x.Y),$async$LN)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.R(s)
q=J.bI(x.j.a(r.h(s,"charRects")),new B.cC3(t),x.jP)
p=A.I(q,q.$ti.i("au.E"))
o.XL(r.h(s,"missingFonts"))
u=new B.QE(A.bk(r.h(s,"fullText")),p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$LN,v)},
Mi(d,e,f,g,h,i,j,k,l,m,n,o){return this.cg7(d,e,f,g,h,i,j,k,l,m,n,o)},
cg7(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.m(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mi=A.i(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:a4={}
a4.a=b4
a4.b=b1
a4.c=b0
a4.d=a9
a4.e=b2
p=a7
f=q.a
if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}else e=!0
if(e){u=null
w=1
break}e=b0==null?a4.c=q.d:b0
d=a9==null?a4.d=q.e:a9
if(b4==null)a4.a=D.k.aa(e)
if(b1==null)a4.b=D.k.aa(d)
o=(a8&131072)!==0
if((a8&65536)!==0&&!o){e=$.bc.h(0,C.fab)
a0=e==null?$.eyt():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.chw(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.D($.bc.h(0,C.dXt),!0)
if(b2==null)a4.e=a2?C.Hq:C.Si
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.T_(new B.cC4(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cC5(),x.kg),$async$Mi)
case 6:k=b9
if(k==null){u=null
r=[1]
w=4
break}j=null
i=null
h=k
j=h.a
i=h.b
e=!0
if(!J.D(J.v(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.XL(J.v(j,"missingFonts"))
g=x.go.a(J.v(j,"imageData"))
if(g==null){if(i==null){a4=A.aX("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.acF(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.o3(g,0,null)
d=i
u=new B.acF(f,a4,e,d)
r=[1]
w=4
break}catch(b7){a4=i
if(a4!=null)a4.close()
throw b7}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
a4=p
if(a4!=null)a4.b.H(0,l)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Mi,v)},
ga8s(d){return this.a},
gc5(){return this.c},
gdj(d){return this.d},
gbf(d){return this.e},
gmk(){return this.f},
gj8(){return this.r}}
B.acF.prototype={}
B.b3T.prototype={}
B.aaI.prototype={
J(){var w=null,v=x.C
return new B.Yk(new A.ch(w,v),new A.ch(w,v),w,w)}}
B.Yk.prototype={
gf9(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gR0(){var w,v=$.aO.b_$.x.h(0,this.f).gaC()
v.toString
w=x.r.a(v).gO(0)
return this.a.f.Ah(new A.ac(0,0,0+w.a,0+w.b))},
gR3(){var w=$.aO.b_$.x.h(0,this.r).gaC()
w.toString
w=x.r.a(w).gO(0)
return new A.ac(0,0,0+w.a,0+w.b)},
IB(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.G)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.d7(new Float64Array(16))
w.c_(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wT){switch(a2.a.e.a){case 0:w=B.e9C(a4,D.a9)
break
case 1:w=B.e9C(a4,D.C)
break
case 2:w=B.e9C(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.d7(new Float64Array(16))
u.c_(a3)
u.dF(v.a,v.b,0,1)
t=B.esx(u,a2.gR3())
if(a2.gR0().ga9X(0))return u
a2.a.toString
w=a2.gR0()
s=a2.CW
r=A.hD()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dF(o/2,m/2,0,1)
r.qb(s)
r.dF(-o/2,-m/2,0,1)
s=new A.dT(new Float64Array(3))
s.ey(p,w,0)
s=r.ld(s)
o=new A.dT(new Float64Array(3))
o.ey(q,w,0)
o=r.ld(o)
w=new A.dT(new Float64Array(3))
w.ey(q,n,0)
w=r.ld(w)
q=new A.dT(new Float64Array(3))
q.ey(p,n,0)
q=r.ld(q)
p=new Float64Array(3)
new A.dT(p).c_(s)
s=new Float64Array(3)
new A.dT(s).c_(o)
o=new Float64Array(3)
new A.dT(o).c_(w)
w=new Float64Array(3)
new A.dT(w).c_(q)
q=p[0]
n=s[0]
m=o[0]
l=w[0]
k=Math.min(q,Math.min(n,Math.min(m,l)))
p=p[1]
s=s[1]
o=o[1]
w=w[1]
j=Math.min(p,Math.min(s,Math.min(o,w)))
i=Math.max(q,Math.max(n,Math.max(m,l)))
h=Math.max(p,Math.max(s,Math.max(o,w)))
w=new A.dT(new Float64Array(3))
w.ey(k,j,0)
s=new A.dT(new Float64Array(3))
s.ey(i,j,0)
q=new A.dT(new Float64Array(3))
q.ey(i,h,0)
p=new A.dT(new Float64Array(3))
p.ey(k,h,0)
o=new A.dT(new Float64Array(3))
o.c_(w)
w=new A.dT(new Float64Array(3))
w.c_(s)
s=new A.dT(new Float64Array(3))
s.c_(q)
q=new A.dT(new Float64Array(3))
q.c_(p)
g=new Ab.R1(o,w,s,q)
f=B.eqI(g,t)
if(f.u(0,D.G))return u
e=B.eqX(u)
d=a3.o0()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.d7(new Float64Array(16))
a0.c_(a3)
q=new A.dT(new Float64Array(3))
q.ey(w,s,0)
a0.Nk(q)
a1=B.eqI(g,B.esx(a0,a2.gR3()))
if(a1.u(0,D.G))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.d7(new Float64Array(16))
w.c_(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.d7(new Float64Array(16))
q.c_(a3)
p=new A.dT(new Float64Array(3))
p.ey(w,s,0)
q.Nk(p)
return q},
mE(d){var w,v,u
try{w=this.gf9().a.a8f()
if(J.D(w,0)||!isFinite(w))return d
v=this.gf9().n6(d)
return v}catch(u){if(A.a2(u) instanceof A.o7)return d
else throw u}},
aiX(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.d7(new Float64Array(16))
w.c_(d)
return w}if(e<=0||!isFinite(e)){w=new A.d7(new Float64Array(16))
w.c_(d)
return w}o.a.toString
v=o.gf9().a.o0()
if(v<=0||!isFinite(v)){w=new A.d7(new Float64Array(16))
w.c_(d)
return w}w=o.gR0()
u=w.c-w.a
w=o.gR0()
t=w.d-w.b
if(u>0&&t>0){w=o.gR3()
s=o.gR3()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aF(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.d7(new Float64Array(16))
w.c_(d)
return w}w=new A.d7(new Float64Array(16))
w.c_(d)
w.kl(p,p,p,1)
return w},
bDa(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.d7(new Float64Array(16))
w.c_(d)
return w}v=this.mE(f)
w=new A.d7(new Float64Array(16))
w.c_(d)
u=v.a
t=v.b
w.dF(u,t,0,1)
w.qb(-e)
w.dF(-u,-t,0,1)
return w},
a2D(d){var w
A:{w=!0
if(C.aAT===d){w=!1
break A}if(C.Bi===d){this.a.toString
break A}if(C.wT===d||d==null){this.a.toString
break A}w=null}return w},
aGu(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.Bi
else return C.wT},
bDe(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.T(0,s.gR1())
s.w=null}w=s.Q
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.T(0,s.gR2())
s.x=null}s.as=s.cx=null
u=s.gf9().a.o0()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mE(w)
v=s.gf9().a
t=new A.d7(new Float64Array(16))
t.c_(v)
s.ax=t
s.dy=w
s.ch=s.CW},
bDg(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bO_()
w=f.gf9().a.o0()
v=f.y=a0.c
u=f.mE(v)
t=f.cx
if(t===C.wT)t=f.cx=f.aGu(a0)
else if(t==null){t=f.aGu(a0)
f.cx=t}if(!f.a2D(t)){f.a.dy.$1(a0)
return}switch(t.a){case 1:s=f.ay
s=s!=null&&s>0&&isFinite(s)?s:1
r=w>0&&isFinite(w)?w:s
t=e>0
q=t&&d?e:1
p=f.a.at
if(p===1)o=q
else o=t&&d?Math.pow(e,p):1
n=s*o
m=n>0&&isFinite(n)&&r>0?n/r:1
f.dy=v
if(m>0&&isFinite(m)&&m!==1)f.gf9().sB(0,f.aiX(f.gf9().a,m))
l=f.mE(v)
k=f.at
if(k==null)k=l
f.gf9().sB(0,f.IB(f.gf9().a,l.an(0,k)))
j=f.mE(v)
d=f.at
if(d==null||!new A.x(B.Ec(d.a),B.Ec(d.b)).u(0,new A.x(B.Ec(j.a),B.Ec(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.gf9().sB(0,f.bDa(f.gf9().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eXD(h,u)
g=u.an(0,h)
f.gf9().sB(0,f.IB(f.gf9().a,g))
f.at=f.mE(v)
break}d=f.gf9().a
v=new A.d7(new Float64Array(16))
v.c_(d)
f.ax=v
f.a.dy.$1(a0)},
bO_(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.gf9().a))return
u.at=u.mE(A.e_(s,t))
w=u.gf9().a
v=new A.d7(new Float64Array(16))
v.c_(w)
u.ax=v},
bDc(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.T(0,l.gR1())
w=l.x
if(w!=null)w.a.T(0,l.gR2())
w=l.z
w===$&&A.e()
w.sB(0,w.a)
w=l.Q
w===$&&A.e()
w.sB(0,w.a)
w=l.cx
if(!l.a2D(w)){l.as=null
return}switch(w){case C.wT:l.a.toString
w=d.a.a
if(w.gdw()<50){l.as=null
return}v=l.gf9().a.B8().a
u=v[0]
v=v[1]
t=A.Y0(l.a.cy,u,w.a,0)
s=A.Y0(l.a.cy,v,w.b,0)
r=B.eqV(w.gdw(),l.a.cy,0.5)
w=t.gAa()
q=s.gAa()
p=x.e
o=A.dq(D.nb,l.z,null)
l.w=new A.aZ(o,new A.aM(new A.x(u,v),new A.x(w,q),p),p.i("aZ<bq.T>"))
l.z.e=A.cH(0,0,D.k.a6(r*1000),0,0)
o.ai(0,l.gR1())
l.z.c9(0)
break
case C.Bi:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.gf9().a.o0()
m=A.Y0(l.a.cy*200,n,w/10,0)
r=B.eqV(v,l.a.cy,0.1)
w=m.jc(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eIy(u,v.ch,q,w,n)
q=x.b
v=A.dq(D.nb,l.Q,null)
l.x=new A.aZ(v,new A.aM(n,w,q),q.i("aZ<bq.T>"))
l.Q.e=A.cH(0,0,D.k.a6(r*1000),0,0)
v.ai(0,l.gR2())
l.Q.c9(0)
break
case C.aAT:case null:case void 0:break}},
bJe(d){if(x.mI.b(d)){if(this.bCo(d))return
$.nv.cH$.ask(0,d,this.gbDh())}else this.aGv(d)},
bCo(d){var w=d.gdM(d)===D.h1
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.gjd().b===0},
aGv(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.gen(),m=d.gbE(d),l=null
if(x.mI.b(d)){u=d.gdM(d)===D.h1
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.D(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.z1(t,s==null?t:s,0,o))
u=J.b86(m,d.gjd())
t=d.gjd()
r=A.K0(d.ged(d),o,t,u)
if(!p.a2D(C.wT)){p.a.dy.$1(A.aHz(J.VH(m,d.gjd()),new A.x(-r.a,-r.b),1,J.VH(n,d.gjd()),0,0,1,o,1))
p.a.db.$1(new A.tA(D.jc,0,0))
return}w=p.mE(n)
q=p.mE(J.VH(n,r))
p.gf9().sB(0,p.aHO(p.IB(p.gf9().a,q.an(0,w))))
p.a.dy.$1(A.aHz(J.VH(m,d.gjd()),new A.x(-r.a,-r.b),1,J.VH(n,r),0,0,1,o,1))
p.a.db.$1(new A.tA(D.jc,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.gjd().b===0)return
u=d.gjd()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.z1(t,s==null?t:s,0,o))
if(!p.a2D(C.Bi)){p.a.dy.$1(A.aHz(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tA(D.jc,0,0))
return}p.cx=C.Bi
try{w=p.mE(n)
p.gf9().sB(0,p.aiX(p.gf9().a,l))
v=p.mE(n)
p.gf9().sB(0,p.aHO(p.IB(p.gf9().a,J.VH(v,w))))
p.a.dy.$1(A.aHz(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tA(D.jc,0,0))}finally{p.cx=null}},
bD7(){var w,v,u,t=this,s=t.z
s===$&&A.e()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.T(0,t.gR1())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.gf9().a.B8().a
w=t.mE(new A.x(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mE(v.a8(0,s.gB(s))).an(0,w)
t.gf9().sB(0,t.IB(t.gf9().a,u))},
bnE(){var w=$.aO.b_$.x.h(0,this.f).gaC()
w.toString
return x.r.a(w).gO(0)},
boF(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gR0().ga9X(0))return C.dMh
w=j.a.r
v=w==null?null:w.$0()
if(v!=null){w=v.c
u=v.a
t=(w-u)*f-g.a
w=v.d
s=v.b
r=(w-s)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
p=r<-0.1
o=p?Math.abs(r)*(j.a.k4.b+1)/2:0
u*=f
n=u-q
m=w?n:u+t
w=s*f
l=w-o
return B.eoZ(new A.ac(n,l,m,p?l:w+r))}w=j.bnE()
k=d.Ah(new A.ac(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.eoZ(new A.ac(n,l,m,u?l:-(d.d*f+o)+r))},
aHO(d){var w,v,u,t,s,r,q,p=B.eqX(d),o=d.o0(),n=this.gR3(),m=this.boF(this.a.f,!1,o,new A.al(n.c-n.a,n.d-n.b))
n=-m.a
w=-m.c
v=Math.min(n,w)
u=Math.max(n,w)
w=-m.b
n=-m.d
t=Math.min(w,n)
s=Math.max(w,n)
r=D.k.K(p.a,v,u)
q=D.k.K(p.b,t,s)
n=new A.d7(new Float64Array(16))
n.c_(d)
w=new A.dT(new Float64Array(3))
w.ey(r,q,0)
n.Nk(w)
return n},
bJc(d){this.a.toString},
gc8h(){var w,v=this.z
v===$&&A.e()
v=v.r
w=!0
if(!(v!=null&&v.a!=null)){v=this.Q
v===$&&A.e()
v=v.r
if(!(v!=null&&v.a!=null)){v=this.cy
v===$&&A.e()
v=v.r
v=v!=null&&v.a!=null}else v=w}else v=w
return v},
b4e(){var w,v=this,u=v.z
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.T(0,v.gR1())
v.w=null}u=v.Q
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.T(0,v.gR2())
v.x=null}u=v.cy
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
bD8(){var w,v,u,t,s=this,r=s.Q
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.T(0,s.gR2())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.a8(0,r.gB(r))
r=s.gf9().a.o0()
w=s.y
w===$&&A.e()
u=s.mE(w)
s.gf9().sB(0,s.aiX(s.gf9().a,v/r))
t=s.mE(s.y)
s.gf9().sB(0,s.IB(s.gf9().a,t.an(0,u)))},
bD9(){this.l(new B.bsy())},
a2(){var w=this,v=null
w.a7()
w.z=A.bJ(v,v,v,1,v,w)
w.Q=A.bJ(v,v,v,1,v,w)
w.cy=A.bJ(v,D.ha,v,1,v,w)
w.gf9().ai(0,w.gaiW())},
aI(d){var w,v,u,t=this
t.aS(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gaiW()
t.gf9().T(0,w)
t.e=u
t.gf9().ai(0,w)},
m(){var w=this,v=w.z
v===$&&A.e()
v.m()
v=w.Q
v===$&&A.e()
v.m()
v=w.cy
v===$&&A.e()
v.m()
w.gf9().T(0,w.gaiW())
w.a.toString
w.b7p()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.gf9().a
v=t.a.y
u=new B.aT0(v,t.f,D.u,!1,w,s,s)
return A.q5(D.ii,A.cb(D.bs,u,D.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbDb(),t.gbDd(),t.gbDf(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.x(0,-0.005)),t.r,s,t.gbJb(),s,s,s,t.gbJd(),s)}}
B.aT0.prototype={
A(d){var w=this,v=null,u=A.JP(D.aI,A.qt(w.w,new A.hR(w.c,w.d),v,v,w.r,!0),v,1/0,1/0,0,0)
return A.kC(u,w.e,v)}}
B.akO.prototype={
P(){return"_GestureType."+this.b}}
B.ali.prototype={
aT(){this.ba()
this.c1()
this.h2()},
m(){var w=this,v=w.bY$
if(v!=null)v.T(0,w.gfV())
w.bY$=null
w.a_()}}
B.aQL.prototype={
aa0(d){return!0},
eB(d,e){return new A.j8(D.XY,x.cF)},
Z3(d){return!1}}
B.bAA.prototype={
bbY(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iu(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.akg(w)}this.b!==$&&A.bQ()
this.b=u},
ar8(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
Lx(d){return this.c.bv(0,d,new B.bAF(this,d))},
c9r(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bAE(this,new B.bAD(e,d),w).$1(v)
D.c.el(w)
return w},
aoB(d){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bAC(this,d,w).$1(v)
D.c.el(w)
return w},
aX0(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.e()
if(w!=null)new B.bAI(v,this,new B.bAH(d)).$1(w)
return v.a},
akg(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.bX(d,1,r,A.a3(d).c),v=w.$ti,w=new A.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E");w.t();){u=w.d
p=p.jH(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a3g(p,r,r,d)
D.c.bg(d,new B.bAB(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a3g(p,s.akg(D.c.dZ(d,0,t)),s.akg(D.c.ft(d,t)),r)}}
B.a3g.prototype={}
B.bAJ.prototype={
cgE(d){var w=this,v=w.b
v.a9(0)
v.U_(v,new A.ab(d,new B.bAK(),A.a3(d).i("ab<1,b1<p,h4>>")))
v=w.c
v.cR(v,new B.bAL(w))
v=w.d
v.cR(v,new B.bAM(w))}}
B.v1.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.v1&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.akM.prototype={
J(){return new B.akN(A.a([],x.hV))},
pG(d,e){return this.c.$2(d,e)}}
B.akN.prototype={
m(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)w[u].m()
this.a_()},
bGq(d){this.d.push(d)
return d},
A(d){return this.a.pG(d,this.gbGp())}}
B.acK.prototype={
J(){return new B.aVj(A.ar(x.ik))},
cco(d,e,f){return this.c.$3(d,e,f)}}
B.aVj.prototype={
A(d){var w=null,v=new A.eg(new B.cCd(this),w),u=this.a
return A.uD(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cCe(this),w,w)}}
B.a0V.prototype={
bcb(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u]
s=t.b
e.b=Math.max(e.b,s)
r=t.d
e.c=Math.min(e.c,r)
v=v&&isFinite(t.a)&&isFinite(s)&&isFinite(t.c)&&isFinite(r)}if(!v||w<=32||a0<192)return
q=D.m.ag(a0-128,64)
e.d=1
s=1
for(;;){if(!(s*32<w&&s*2<=q))break
s*=2
e.d=s}r=e.e=D.m.hH(w+s-1,s)
p=e.f=new Float64Array(s*8)
for(o=0;o<s;++o){n=o*r
m=Math.min(n+r,w)
for(l=n,k=1/0,j=-1/0,i=-1/0,h=1/0;l<m;++l){t=d[l]
k=Math.min(k,t.a)
j=Math.max(j,t.b)
i=Math.max(i,t.c)
h=Math.min(h,t.d)}g=(s+o)*4
p[g]=k
p[g+1]=j
p[g+2]=i
p[g+3]=h}for(f=s-1;f>0;--f){g=f*4
k=f*8
i=k+4
p[g]=Math.min(p[k],p[i])
p[g+1]=Math.max(p[k+1],p[i+1])
p[g+2]=Math.max(p[k+2],p[i+2])
p[g+3]=Math.min(p[k+3],p[i+3])}},
aX1(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.c_k(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.c_j(t,e)
new B.c_l(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
cbx(d,e){return this.aX1(d,e,1/0)},
cby(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.cbx(d,e)
return v==null?0:v}}
B.c_h.prototype={
gD(d){return this.c.length},
aUJ(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iC(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iC(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a0V(u.length,q)
p.bcb(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iC(w,0).a.f.byteLength)}w.push(new A.aXP(p,t,new A.oF(new ($.HN())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Fi(d){D.c.cR(this.c,new B.c_i(this,d))}}
B.bCu.prototype={
cag(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.n(0,e,o)
return o}w=q.aD7(e)
w=A.I(w,w.$ti.i("L.E"))
w.$flags=1
v=w
w=e.b.length
if(w>262144)return v
u=p.$ti.i("bz<1>")
for(;;){t=p.a
if(t!==0)t=t>=16||q.d+w>262144
else t=!1
if(!t)break
s=new A.bz(p,u).gU(0)
if(!s.t())A.az(A.df())
r=s.gC(0)
q.d=q.d-r.b.length
p.H(0,r)}p.n(0,e,v)
q.d+=w
return v},
c9s(d){var w=this.c
w.cR(w,new B.bCv(this,d))},
aD7(d){return new A.jz(this.bsI(d),x.kK)},
bsI(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aD7(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.p(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.Zv(q,o,p)
l=w.atN(p)
l=l==null?null:l.f
v=9
return e.b=new A.aXC(m,l==null?C.mQ:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Mo.prototype={
J(){return new B.b38()}}
B.b38.prototype={
A(d){$.aO.p1$.push(new B.dMC(this,d))
return new A.JN(this.d==null,this.a.c,null)}}
B.aa1.prototype={
acv(d){var w=d.gaC(),v=this.a
v=A.wQ(w.fs(new A.x(v.a,v.b)),w.fs(new A.x(v.c,v.d)))
return v}}
B.acB.prototype={
P(){return"PdfFitMode."+this.b}}
B.bC5.prototype={}
B.bC4.prototype={}
B.Zs.prototype={
gD(d){return this.b-this.a+1},
gcdi(){return A.e6N(this.b-this.a+1,new B.bCa(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.Zs&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bBJ.prototype={
P(){return"PdfCrossAxisAlignment."+this.b}}
B.aIq.prototype={
ao(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.C,a4=new B.bOg(a3),a5=new B.bOh(a3),a6=e.c,a7=e.bEe(a0,e.aIX(a0,a1,a4,a5,C.zP,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aIX(a0,a1,a4,a5,C.zP,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gdj(v)
u=b0[w]
t=a0[w]
a6.push(new A.al(v*u,t.gbf(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.J)(a6),++r){q=a6[r]
s=Math.max(s,A.mD(a4.$2(q.a,q.b)))}v=a1.a
u=a1.b
a4.$2(v,u)
A:{break A}p=a4.$2(v,u)
o=a5.$2(v,u)
n=d&&p>0?o*(s+a8*2)/p:0
m=A.a([],x.oR)
l=d?0:a8
for(v=a8*2,w=0;w<a6.length;++w){q=a6[w]
u=q.a
t=q.b
k=a4.$2(u,t)
switch(1){case 1:j=(s-k)/2
break}i=a8+j
h=a5.$2(u,t)
g=d?Math.max(h+v,n):0
f=d?l+(g-h)/2:l
m.push(a3?new A.ac(i,f,i+u,f+t):new A.ac(f,i,f+u,i+t))
if(d)l+=g
else{l+=h
if(w<a6.length-1)l+=a9}}if(!d)l+=a8
a6=s+v
return new B.Zr(m,a3?new A.al(a6,l):new A.al(l,a6),a8,C.zP,a2)},
bEe(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gdj(t)
s=d[u]
r=t*s.gbf(s)
if(r>v){w=e[u]
v=r}}return w},
aIX(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.db(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.J)(d),++t){s=d[t]
v.push(w/f.$2(s.gdj(s),s.gbf(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.J)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gdj(s),s.gbf(s)),q/g.$2(s.gdj(s),s.gbf(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aIq)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aU(this.a,this.b,this.c,C.zP,C.duf,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acC.prototype={
aZs(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.hK(d,"bytes",u))
w=!e
if(w&&d>v.ach(f))return u
v.aDi(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aKi()
return new B.bBV(v,f,d)},
chD(d,e){return this.aZs(d,e,!1)},
ach(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
cgm(){return this.ach(!1)},
ZU(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aDi(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.M(u).c,s=A.ce(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.ce(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.J)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.m()
v.push(o)}n.bHJ(v)},
bth(d){return this.aDi(d,!1)},
bHJ(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){w=d[s]
try{w.bIG()}catch(r){v=A.a2(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.mn(t,q)}},
aKi(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
alE(){var w=this
if(w.x||w.y)return
w.x=!0
A.k_(new B.bBU(w))},
m(){this.y=!0
this.eX()}}
B.bBV.prototype={
c1o(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.hK(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aX("Image reservation has already been released"))
this.m()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.acD(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.ZU(v,h)
w.aKi()
return v},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.alE()}}
B.acD.prototype={
acz(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.ZU(t,-v)
t.c=w
t.d=d
s.ZU(t,v)
if(u)s.alE()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.bth(0)},
chs(d){return this.acz(d,null)},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.ZU(v,-w)
u.alE()},
bIG(){return this.b.$0()}}
B.aFk.prototype={}
B.zT.prototype={
au(){var w,v,u,t,s=this.a
B.eur(s.gmU()?s:null)
s=this.k2
w=A.I(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
av9(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aKr()
w=t.e
if(w!=null)w.V(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.eYf(v.a,d)
if(w){t.as=h
w=new B.aZp(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aZp(d,!0,f,h,g)
t.y=u
t.e=A.cD(D.jt,new B.cCb(t,u))},
b47(d,e){return this.av9(d,!0,!0,null,e)},
biU(d){var w,v=this
v.bli()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.xe(0,null,Q.rE,A.M(v).i("xe<zT.T>"))
v.w=C.QN
v.Q=0
v.as=d.d
v.id.a9(0)
v.ch=v.ay=null
if(B.eS5(d.a)){v.a4I()
return}w=v.f
v.a5s(d,w,!1).bU(new B.cC6(v,w))},
ala(d,e){var w=this,v=!d
w.azU(v)
w.r=new B.xe(0,null,Q.rE,A.M(w).i("xe<zT.T>"))
w.w=C.QN
w.id.a9(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.au()},
aKQ(d){return this.ala(!1,d)},
bPc(d){return this.ala(d,!0)},
a4I(){return this.ala(!1,!0)},
azU(d){var w,v=this
if(d){w=v.e
if(w!=null)w.V(0)}v.k1.e4(0)
v.k1=new A.bL(new A.b0($.bc,x.D),x.h);++v.f},
bli(){return this.azU(!0)},
a5s(d,e,f){return this.bTV(d,e,!1)},
bTV(d,e,f){var w=0,v=A.m(x.H),u=this,t
var $async$a5s=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmU()?t:null)!=null
t=t.gmU()?t:null
t=t==null?null:t.aZH(new B.cC8(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.dp(t,x.P),$async$a5s)
case 2:return A.k(null,v)}})
return A.l($async$a5s,v)},
aI7(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aL8()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a3(w+v,t)
if(!s[u])return d[u]}return null},
aKr(){var w,v=this,u=v.a
u=u.gmU()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aKQ(!1)
u=v.fy
if(u!=null)u.V(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.e8(u,u.$ti.i("e8<1>")).d_(new B.cC7(v))}v.fy=u},
aL8(){var w,v,u,t,s=this
if(s.y!=null){s.bPc(!0)
return}w=s.x
s.a4I()
if(w!=null){v=w.a
u=w.c
t=w.d
s.av9(v,!0,u,w.e,t)}},
aal(d){return this.caF(d)},
caF(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q
var $async$aal=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmU()?q:null
s=q==null?null:q.aZH(new B.cCa(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.dp(s,x.Q),$async$aal)
case 3:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aal,v)},
N7(){var w=0,v=A.m(x.S),u,t=this,s
var $async$N7=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xJ(t.r.gD(0)-1),$async$N7)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xJ(s),$async$N7)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$N7,v)},
Gk(){var w=0,v=A.m(x.S),u,t=this,s
var $async$Gk=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xJ(0),$async$Gk)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xJ(s),$async$Gk)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gk,v)},
Yr(d){var w=0,v=A.m(x.H),u=this
var $async$Yr=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a3z(d),$async$Yr)
case 2:return A.k(null,v)}})
return A.l($async$Yr,v)},
a3z(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a3z=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmU()?l:null
t.ch=d
w=k!=null?3:4
break
case 3:s=d.a
r=d.gzN(0)
q=k.a
p=q.w.Q
p===$&&A.e()
s=s.a-1
o=p[s]
n=q.x.a[s]
s=n.a
p=n.b
w=5
return A.b(B.eSd(q,B.Zu(r,o,new A.al(n.c-s,n.d-p)).nY(0,s,p),D.H,50),$async$a3z)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmU()?l:null
if(s!=null){r=d.a
s.a.alU(r.a)}B.eur(l.gmU()?l:null)
t.au()
case 1:return A.k(u,v)}})
return A.l($async$a3z,v)},
b0z(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aHC(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.anb(u+t.length,u)},
xJ(d){return this.b15(d)},
b15(d){var w=0,v=A.m(x.S),u,t=this
var $async$xJ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.Yr(t.r.h(0,d)),$async$xJ)
case 3:u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$xJ,v)},
cdk(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.b0z(f.gc5())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmU()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bW(127,C.H_.M()>>>16&255,C.H_.M()>>>8&255,C.H_.M()&255)
w=w.gmU()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bW(127,C.RB.M()>>>16&255,C.RB.M()>>>8&255,C.RB.M()&255)
for(w=j.r.B6(0,h.b,h.a),v=w.$ti,w=new A.ba(w,w.gD(0),v.i("ba<au.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("au.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.Zv(n.c,o.c,m)],l=0;l<1;++l){n=B.Zu(m[l],f,new A.al(r,p))
$.as()
k=new A.cG(D.aH,D.ay,D.aP,D.aS,D.aK)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.cM(new A.ac(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
ai(d,e){this.k2.push(e)
return new B.cC9(this,e)},
T(d,e){return D.c.H(this.k2,e)}}
B.xe.prototype={
aiU(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.U8(h,h.length,s,s,t.$ti.i("U8<1>"))
w=D.m.ag(e+f,2)
if(g<w){v=d==null
u=t.aiU(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.eop(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.eop(u,t.aiU(v?s:d.d,w,f,g,h),t.$ti.c)},
aHC(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ag(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=Q.rE
if(t.length!==0){s.c=t
s.d=o}return new A.aXw(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.az(A.bU("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.aCv(e,w,r,null,null)
v=r.b
v.toString
for(u=e,t=v;v=t.a,v==null;){v=t.c
s=v==null?null:v.b
if(s==null)s=0
if(u<s){v.toString
t=v}else{u-=s
v=t.d
v.toString
t=v}}v.toString
r.c=v
r.d=e-u
return v[u]},
B6(d,e,f){var w=this,v=w.d,u=e-v,t=f-v
if(u>=0&&t>=u&&t<=w.c.length){v=w.c
A.ia(u,t,v.length,null,null)
return A.bX(v,u,t,A.a3(v).c)}return w.b5d(w,e,f)},
gU(d){return new A.oE(this.aj2().a())},
aj2(){return new A.jz(this.bE3(),this.$ti.i("jz<1>"))},
bE3(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$aj2(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("o<U8<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.wa(q)
case 8:v=6
break
case 7:p=r.d
if(p!=null)s.push(p)
o=r.c
if(o!=null)s.push(o)
case 6:v=3
break
case 4:case 1:return 0
case 2:return d.c=t.at(-1),3}}}},
i5(d,e){var w=this.aj2(),v=w.$ti.i("L.E")
if(e)w=A.I(w,v)
else{w=A.I(w,v)
w.$flags=1
w=w}return w},
bA(d){return this.i5(0,!0)},
n(d,e,f){return A.az(A.bU("Search results are read-only."))}}
B.U8.prototype={
gjF(d){return this.b}}
B.aZp.prototype={}
B.EU.prototype={
P(){return"PdfVisibleRenderState."+this.b}}
B.aVt.prototype={
ai(d,e){var w=this
if(w.Y$<=0)w.b=w.a.$0()
w.avm(0,e)},
f7(d){var w,v,u=this
if(u.Y$<=0)return
w=$.eD
if(w.p4$===D.lH){if(u.c)return
u.c=!0
w.p1$.push(new B.cEj(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.au()}}
B.BU.prototype={
gDY(){var w=this.c
return w===$?this.c=new B.aVt(new B.bCw(this),C.Sk,$.aB()):w},
aJr(d){var w=this,v=w.a
if(v!=null)v.gem().T(0,w.gaJs())
w.a=d
if(d!=null)d.gem().ai(0,w.gaJs())
w.gDY().f7(0)},
bLv(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)w[u].$0()},
gmU(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.e()}}return w!=null},
aZH(d,e){return this.a.a.c.FQ().XQ(d,null,!0,e)},
ai(d,e){return this.b.push(e)},
T(d,e){return D.c.H(this.b,e)},
v8(d){var w=this.a
w.toString
return B.H7(w,null,D.H,d)},
aZZ(){var w=this.a
w.toString
return B.eoC(w,D.H,!1,null)},
aZY(){var w=this.a
w.toString
return B.eoB(w,D.H,!1,null)},
acZ(d,e,f){return this.cil(d,e,f)},
cil(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$acZ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.f_(D.G).an(0,e).fz(0,f)
q=q.d
t=q.a
t.toString
t=B.cCk(t,e)
t.toString
q=q.a
q.toString
s=B.MS(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cCp(r,new A.x(t+p.a,q+p.b),f,d),$async$acZ)
case 2:return A.k(null,v)}})
return A.l($async$acZ,v)}}
B.cBP.prototype={
a7w(d){var w=this.x.H(0,d)
if(w!=null)w.m()
w=this.y.H(0,d)
if(w!=null)w.m()},
aok(){var w,v,u,t
for(w=this.x,v=new A.fe(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}for(v=this.y,u=new A.fe(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.V(0)}w.a9(0)
v.a9(0)},
garO(){var w,v,u=this,t=u.d
t=A.cs(new A.bz(t,A.M(t).i("bz<1>")),x.S)
w=u.f
t.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=u.w
t.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=u.x
v=A.M(w).i("bw<1,2>")
t.v(0,new A.eU(new A.W(new A.bw(w,v),new B.cBS(),v.i("W<L.E>")),new B.cBT(),v.i("eU<L.E,p>")))
v=u.y
w=A.M(v).i("bw<1,2>")
t.v(0,new A.eU(new A.W(new A.bw(v,w),new B.cBU(),w.i("W<L.E>")),new B.cBV(),w.i("eU<L.E,p>")))
return t},
bZG(d,e){J.be(this.f.bv(0,d,new B.cBQ()),e)},
c04(d,e,f){var w=this.r
if(w.W(0,d))return!1
w.n(0,d,new A.aXu(f,e))
return!0},
AG(){var w,v,u,t,s=this
s.Ur()
for(w=s.d,v=new A.fe(w,w.r,w.e);v.t();)v.d.V(0)
w.a9(0)
for(w=s.w,v=new A.fe(w,w.r,w.e);v.t();){u=v.d
u.a.V(0)
u.b.V(0)}w.a9(0)
for(w=s.c,v=new A.fe(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
for(w=s.e,v=new A.fe(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
s.aok()},
aYs(d){return this.aKz(new B.cBW(d))},
aKz(d){var w,v,u,t,s=this,r=s.c,q=A.cs(new A.bz(r,A.M(r).i("bz<1>")),x.S),p=s.e
q.v(0,new A.bz(p,A.M(p).i("bz<1>")))
w=s.d
q.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=s.f
q.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=s.w
q.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=s.x
q.v(0,new A.bz(w,A.M(w).i("bz<1>")))
w=s.y
q.v(0,new A.bz(w,A.M(w).i("bz<1>")))
for(q=A.ce(q,q.r,A.M(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.Us(v)
u=r.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}u=p.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}s.a7w(v)}},
aRP(d){var w=this.w.H(0,d)
if(w!=null){w.a.V(0)
w.b.V(0)}},
aRQ(d,e){var w,v,u=this,t=u.d.H(0,d)
if(t!=null)t.V(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.m()
t=u.y.h(0,d)
if(t!=null)t.m()}u.aRP(d)
w=u.f.H(0,d)
if(w!=null){for(t=J.d2(w),v=t.gU(w);v.t();)v.gC(v).V(0)
t.a9(w)}},
Us(d){return this.aRQ(d,!0)},
Ur(){var w,v,u,t=this
t.a=!1
w=t.garO()
w=A.I(w,A.M(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u)t.Us(w[u])
t.f.a9(0)},
cgD(d){var w,v,u,t=this
t.Ur()
t.aok()
t.aKz(new B.cC0(t,d,new B.cC1()))
w=t.c
w=A.I(new A.bs(w,A.M(w).i("bs<2>")),x.m)
v=t.e
D.c.v(w,new A.bs(v,A.M(v).i("bs<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aWL(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.H(0,d)
if(w!=null)w.m()
v=s.e.H(0,d)
if(v!=null)v.m()
s.a7w(d)
return}v=new B.cBR(A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gmk().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a7w(d)},
cfP(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.bg(d,new B.cBX(g))
w=new B.cC_()
v=this.c
u=this.e
t=new A.bs(v,A.M(v).i("bs<2>")).bZ(0,0,new B.cBY(w))+new A.bs(u,A.M(u).i("bs<2>")).bZ(0,0,new B.cBZ(w))
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r){q=d[r]
if(t<=e)break
p=v.H(0,q)
if(p!=null){o=p.a
t-=w.$1(o)
n=p.c
if(n!=null)n.m()
o.m()}m=u.H(0,q)
if(m!=null){o=m.a
t-=w.$1(o)
n=m.c
if(n!=null)n.m()
o.m()}}}}
B.rK.prototype={}
B.ao_.prototype={
gaqr(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
cfl(d){var w=this.b
if(w!=null)w.V(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cD(A.cH(0,0,w===1?250:1000,0,0),d)},
m(){var w=this.b
return w==null?null:w.V(0)}}
B.aVi.prototype={}
B.a4u.prototype={
P(){return"_VisiblePageImageKind."+this.b}}
B.Ud.prototype={}
B.cBo.prototype={}
B.qE.prototype={
m(){var w=this.c
if(w!=null)w.m()
this.a.m()}}
B.MQ.prototype={}
B.ccJ.prototype={
aS9(){var w=this.b
this.b=null
if(w!=null)w.e4(0)},
c13(){var w,v,u
for(w=this.d,v=new A.fe(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}w.a9(0)}}
B.bBW.prototype={}
B.cBO.prototype={
aVq(d){return new A.jz(this.c8C(d),x.mr)},
c8C(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aVq(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.M(q).i("bs<2>")
q=A.I(new A.bs(q,p),p.i("L.E"))
p=A.a3(q).i("e0<1>")
q=new A.e0(q,p)
q=new A.ba(q,q.gD(0),p.i("ba<au.E>"))
p=p.i("au.E")
case 2:if(!q.t()){u=3
break}r=q.d
if(r==null)r=p.a(r)
u=r.a.k(0,v)?4:5
break
case 4:u=6
return e.b=r,1
case 6:case 5:u=2
break
case 3:return 0
case 1:return e.c=s.at(-1),3}}}}}
B.aVg.prototype={
dN(d){return this.f!==d.f}}
B.a2h.prototype={
aj(d,e){return this.b.$2(d,e)},
bl(d){return!0},
Lq(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.c6o.prototype={
gajl(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bAJ(new B.c6p(this),A.K(w,x.jy),A.K(w,x.jM),A.K(w,x.ll))}return v},
cgn(){var w,v=this
v.c=D.a3
v.e=v.d=null
w=v.gajl()
w.b.a9(0)
w.c.a9(0)
w.d.a9(0)}}
B.aVs.prototype={
sB(d,e){this.cl(0,B.zU(this.ax,e,null,!1))},
au(){if(this.ay){this.ch=!0
return}this.ae_()},
aZ4(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.J3(new B.cEi(w),x.P)}}
B.a4g.prototype={
P(){return"_TextSelectionPart."+this.b}}
B.a3W.prototype={
P(){return"_SelectedTextVisitResult."+this.b}}
B.JY.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.JY))return!1
return this.a.u(0,e.a)&&this.b===e.b},
auf(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
aue(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
q(d){return C.fae.q(0)+"(text: "+this.a.q(0)+", index: "+this.b+")"}}
B.nG.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.nG))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aU(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.hk(w.b)^A.hk(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.aFl.prototype={
P(){return"PdfTextSelectionAnchorType."+this.b}}
B.Zr.prototype={
gaTL(){return this.e},
gav7(){var w,v=this,u=v.r
if(u===$){w=v.bl_()
v.r!==$&&A.aW()
v.r=w
u=w}return u},
bl_(){var w,v,u,t,s,r=this.gaTL()===D.C,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.Zs(D.c.gam(q).a,u+1)
v=v.jH(t)
continue}s=u+1
q.push(new B.Zs(s,s))
v=t}return q},
gb3Z(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gav7(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.J)(v),++s)w.push(v[s].gcdi().e2(0,new B.bC6(r),t).i4(0,new B.bC7()))
r.w!==$&&A.aW()
r.w=w
q=w}return q},
b4_(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gav7()
v=w.length-1
for(u=0;u<=v;){t=D.m.ic(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.Zr))return!1
return A.fD(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fD(null,null)},
gG(d){var w=this,v=A.e4(w.a)
return A.aU(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aFg.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFg&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.hk(this.a)^D.k.gG(w.a)^D.k.gG(w.b))>>>0}}
B.Zw.prototype={
J(){var w=null,v=x.S
return new B.amz(new B.ccJ(A.ar(v),A.K(v,x.eb)),new A.ch(w,x.at),C.c5M,B.eoy(),B.eoy(),A.DR(w,w,x.md),new B.c_h(A.a([],x.m0)),new B.bCu(new A.r7(x.fO)),A.K(v,x.hh),A.ar(x.ez),D.a_,C.l9,C.l9,C.aob,D.G,D.W,new B.cBO(A.K(x.K,x.m8)),D.G,C.l9,w,w)}}
B.amz.prototype={
gem(){var w,v,u=this,t=u.e
if(t===$){w=A.hD()
v=$.aB()
u.e!==$&&A.aW()
t=u.e=new B.aVs(u,w,v)}return t},
gajm(){var w=this.k2
return w===$?this.k2=B.ejZ(9007199254740991):w},
gkO(){var w=this.a.f.y1
return w==null?this.gajm():w},
gHt(){var w=this.ok
return w===$?this.ok=new B.c6o(this,D.a3):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gkO().a
v.gkO().ai(0,B.cCY(v))
$.z2.gtG().ai(0,v.gaIH())
w=$.eoI+1
$.eoI=w
v.q_!==$&&A.bQ()
v.q_=w
B.a5j()
w=A.bJ(u,D.H,u,1,u,v)
v.f!==$&&A.bQ()
v.f=w
v.TT(u)
v.bXc()
v.aPS()
v.bXT()
v.akR()},
gakf(){this.a.toString
return 4294967295},
aI(d){var w,v,u,t=this
t.aS(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gajm():u
w.T(0,B.cCY(t))
t.k3=t.gkO().a
t.k4=!1
t.gkO().ai(0,B.cCY(t))
t.id.AG()
t.k1.AG()}t.a.toString
t.TT(d)
w=t.a
if(!J.D(w.f.Y,v.Y))t.aPS()
t.a.toString
w=t.d
if(w!=null)w.gDY().f7(0)},
bXc(){var w,v=this,u=v.a4
if(u!=null)u.a=null
v.a.toString
u=new B.cD1()
v.a4=u
w=v.d
if(w!=null)u.a=w},
aPS(){var w,v=this,u=v.bn
if(u!=null)u.a=null
u=v.a.f.Y
if(u==null)u=C.duW
u=new B.bCA(u.a,0.1,!0,null,u.d)
v.bn=u
w=v.d
if(w!=null)u.a=w},
bXT(){this.a.toString
this.bc=new B.bCC()},
TT(d){return this.bZ1(d)},
bZ1(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$TT=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.D(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.D(r.ch,o.ch))if(J.D(r.CW,o.CW))if(C.tY.u(0,C.tY))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bH===o.bH){o=J.D(r.Y,o.Y)
o=!o}else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
if(o){t.a.toString
o=s?null:C.vT
if(C.vT!==o){t.id.AG()
t.k1.AG()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.FQ()
o.b.H(0,t.gak6())
o.SM()}p=t.a.c
w=6
return A.b(B.a5j(),$async$TT)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.FQ()
o.ai(0,t.gak6())
o.me(0)
case 4:t.a3D()
case 1:return A.k(u,v)}})
return A.l($async$TT,v)},
a3D(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a3D=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=t.a.c.FQ().c
m=t.w
if(m!=null&&n===m){if(!J.D(t.iv,t.a.c.b)){t.iv=t.a.c.b
m=t.d
if(m!=null)m.gDY().f7(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.D(t.iv,t.a.c.b))if(t.w!=null){m=x.l6.a($.bc.h(0,$.eAl()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.HD(n,m)}else q=null
t.aO1(!1,n)
t.ay=q
p=t.a.c.FQ()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cDd())
t.aIh()
if(p.d!=null)t.J0(!1)
w=1
break}t.w=o
t.iv=t.a.c.b
m=B.ek1(o)
t.p4=m
t.R8=new B.bCc(m,A.ar(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aJr(t)
t.gem().ai(0,t.gaIB())
m=o.y
t.dy=new A.e8(m,m.$ti.i("e8<1>")).d_(t.gbIt())
m=t.a4
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bn
if(m!=null){r=t.d
r.toString
m.a=r}t.bX2()
if(t.c!=null)t.l(new B.cDe())
t.aIh()
t.vH()
case 1:return A.k(u,v)}})
return A.l($async$a3D,v)},
aO1(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.V(0)
t.dy=null
t.bnS()
w=t.ry
if(w!=null)w.V(0)
t.ry=null
t.bNG()
if(d){w=t.id
w.Ur()
v=t.k1
v.Ur()
w.AG()
v.AG()}else t.bOK(e)
t.eN=null
t.gHt().cgn()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aKK(w.b,D.Te)
w.b=A.ar(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a9(0)
w.d=0
w=t.p2
D.c.a9(w.c)
w.d=0
t.rx.a9(0)
if(d){t.xr=null
t.y1.a9(0)}else B.cDK(t,!1)
w=t.CW
w.c.a9(0)
w.c13()
w.aS9()
w.a=!1
t.S=t.ax=t.ay=null
t.ch=!1
t.gem().T(0,t.gaIB())
w=t.d
if(w!=null)w.aJr(null)
t.w=null},
bUF(d){return this.aO1(d,null)},
bOK(d){var w,v,u,t=this
t.k1.AG()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.D(t.iv,t.a.c.b)){v=d.Q
v===$&&A.e()
v=v.length
u=w.Q
u===$&&A.e()
u=v!==u.length
v=u}if(v){t.id.AG()
return}t.id.cgD(d)},
vH(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vH=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.cD9(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.e()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aO.gVs(),$async$vH)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.dp(o,x.H),$async$vH)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.HD(i,o)
o=x.fT
m=o.i("W<L.E>")
l=A.I(new A.W(new A.W(A.a([n-1,n,n+1],x.t),new B.cD5(i),o),new B.cD6(i),m),m.i("L.E"))
q=l
w=J.aq(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.bBR(i,q),$async$vH)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a2(g)
A.HF().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.fO(r.a.f.cH.a,null,x.z),$async$vH)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.z8()
$.Al()
j.hc(0)
o=r.ay
if(o==null)o=r.a.r
n=r.HD(i,o)
w=15
return A.b(i.caB(r.w,new B.cD7(h,j),n),$async$vH)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.e()
w=D.c.cG(h,new B.cD8())?16:17
break
case 16:w=18
return A.b(r.J0(!0),$async$vH)
case 18:case 17:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vH,v)},
aIh(){if(this.a.f.k4!=null)A.J3(new B.cDc(this),x.H)},
m(){var w,v=this
v.gkO().T(0,B.cCY(v))
$.z2.gtG().T(0,v.gaIH())
$.dPe.H(0,v)
w=v.a.c.FQ()
w.b.H(0,v.gak6())
w.SM()
v.bUF(!0)
w=v.gajm()
w.y=!0
w.eX()
w=v.bX
if(w!=null){w.x.eF$.H(0,w)
w.Zp()}w=v.a4
if(w!=null)w.a=null
w=v.bn
if(w!=null)w.a=null
w=v.f
w===$&&A.e()
w.m()
w=v.gem()
w.a4$=$.aB()
w.Y$=0
v.b9V()},
bJt(){return B.kd(this,!1)},
bJ1(){var w=this
B.e95(w)
if(w.d4)B.eoA(w)
w.a.toString
B.kd(w,!1)},
bX2(){this.a.toString
return},
bnS(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.V(0)}this.fx=this.fr=null},
bIu(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wH){for(w=d.y1,w=A.ce(w,w.r,A.M(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.e()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a9(v.c)
v.d=0
d.id.aYs(t)
d.k1.aYs(t)}v=d.z=!0
for(s=a0.b,r=A.M(s),q=new A.bw(s,r.i("bw<1,2>")).gU(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.Us(k)
n.Us(k)
j=l.b
i=j instanceof B.Zt&&!j.b
m.aWL(k,i?j.a:null)
n.aWL(k,i?j.a:null)
h=d.gHt()
g=h.gajl()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gc5())===k){h.d=h.e=null
h.c=D.a3}h=d.p4
if(h!=null)h.Fi(k)
p.Fi(k)
o.c9s(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bz(s,r.i("bz<1>")).aN(0,new B.cDf(f,e)):v)B.cDK(d,!1)}B.kd(d,!1)}else if(a0 instanceof B.QC)d.J0(!0)},
J0(d){return this.bHI(d)},
bHI(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$J0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:l={}
l.a=d
s=t.CW
if(s.a){w=1
break}r=s.a=!0
q=t.w
p=t.cy
o=t.a.c
n=!1
if(d)if(q!=null){n=q.Q
n===$&&A.e()
n=n.length!==0}w=n?3:4
break
case 3:w=!t.aGJ()&&!t.gaGr()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bL(new A.b0($.bc,x.D),x.h):m).a,$async$J0)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaGr())l.a=!1
case 4:A.J3(new B.cDb(l,t,q,p,o.b),x.P)
case 1:return A.k(u,v)}})
return A.l($async$J0,v)},
aGJ(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.HD(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaGr(){var w,v=this,u=v.w,t=!0
if(B.eSF(v))if(u!=null){t=u.Q
t===$&&A.e()
t=t.length===0}if(t)return!1
t=v.ay
w=v.HD(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.e()
if(!t[w-1].gj8()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
aBa(){var w=this.CW
if(w.b==null||!this.aGJ())return
w.aS9()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.FQ(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.az
if(u==null)u=B.f7i()
return A.u(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.af
w=w==null?s:w.$3(d,r.r,r.w)
return A.u(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.u(s,new B.acK(B.eSo(t),new B.cDA(t),C.BW,new B.afL(new B.cDB(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
bkY(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.Y
if(B.e5U(m))return D.G
w=n.x
w.toString
v=B.BT(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.eT!=null)n.a.toString
w=v.c
q=v.a
if(t-u<=w-q)p=(u+t-q-w)/2
else if(q<u)p=u-q
else p=w>t?t-w:0
w=v.d
q=v.b
if(r-s<=w-q)o=(s+r-q-w)/2
else if(q<s)o=s-q
else o=w>r?r-w:0
return new A.x(p,o)},
afJ(d,e,f){var w,v=this.as
v.toString
this.axl(v,d.a[0],e)
w=this.bkY(d,f)
if(w.u(0,D.G))return d
v=new A.d7(new Float64Array(16))
v.c_(d)
v.dF(-w.a,-w.b,0,1)
return v},
afI(d,e){return this.afJ(d,null,e)},
bXd(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bwX()
u=k.as
if(u==null)u=D.aA
t=k.x
s=k.at
s===$&&A.e()
r=new B.acM(u,t,s.a,s.c,s.d)
if(k.ch){u=k.gem().a
s=k.as
s.toString
q=B.BT(u,s,0)}else q=D.cC
p=k.as
u=J.D(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bOI()
if(k.cP!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.e()
t.aR(0)
k.cP=null}k.akR()
k.go=k.bc.atF(k.at)
t=k.at
s=k.gem()
k.ZT(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.acM(d,t,m.a,m.c,m.d)
m=new B.cDj(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aZ4(new B.cDk(k,d))
A.J3(new B.cDl(k,w,m),x.P)}else if(n&&u)s.aZ4(new B.cDm(k,r,l,q,v))
else if(n||o)A.J3(new B.cDn(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.alU(v)},
aA9(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
amo(){var w=this.fy,v=w.gaF()
if((v==null?null:v.gc8h())===!0){w=w.gaF()
if(w!=null)w.b4e()}},
bPq(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a2(s)
A.HF().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.HD(u,w)},
HD(d,e){var w=d.Q
w===$&&A.e()
w=w.length
return w===0?e:D.m.K(e,1,w)},
bvO(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bHW(new A.x(t,s),e,q)
if(p!=null)return p.a}}return null},
bC8(d,e,f){var w,v,u,t,s=null,r=this.w
if(r==null)w=s
else{r=r.Q
r===$&&A.e()
w=r}if(w==null)return s
r=d.a
if(e>=r.length)return s
v=r[e]
if(v.k(0,f)){u=w[e]
r=v.a
t=v.b
return new B.aFg(u,B.bAh(f.an(0,new A.x(r,t)),u,new A.al(v.c-r,v.d-t)))}else return s},
bHW(d,e,f){var w,v,u,t,s=1/this.gem().a.a[0]
for(w=d,v=D.G,u=0;u<500;++u){t=this.bC8(e,f,w)
if(t!=null)return new A.aXi(t,v)
v=new A.x(v.a+s,v.b+0)
w=new A.x(w.a+s,w.b+0)}return null},
akq(){var w=this,v=w.bd
if(v!=null)v.V(0)
w.bd=null
w.bQ=!0
v=w.cH
if(v!=null)v.V(0)
w.a.toString
w.d4=!1},
bNG(){var w,v,u=this
B.aVq(u)
B.amA(u,!1)
w=u.f
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null)w.aR(0)
u.cP=null
w=u.bd
if(w!=null)w.V(0)
u.bd=null
u.bQ=!1
w=u.cH
if(w!=null)w.V(0)
u.cH=null
u.d4=!1
w=u.h4
if(w!=null)w.V(0)
u.h4=null
w=u.a94
if(w!=null)w.V(0)
u.a94=null},
amn(){var w=this,v=w.bd
if(v!=null)v.V(0)
if(w.c==null)return
w.bd=A.cD(D.cR,new B.cDi(w))},
alU(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.J3(new B.cDh(w),x.H)}},
bkZ(d,e,f){var w,v,u,t,s,r,q,p
if(f){w=d.c
v=e.a
if(w<=v||d.a>=e.c)return 0
u=d.a
v=u<v?v:u
t=e.c
return D.k.K(((w>t?t:w)-v)/(w-u),0,1)}else{s=d.d
r=e.b
if(s<=r||d.b>=e.d)return 0
q=d.b
r=q<r?r:q
p=e.d
return D.k.K(((s>p?p:s)-r)/(s-q),0,1)}},
bwX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
if(a5.x==null||a5.as==null)return null
a5.a.toString
w=a5.gem().a
v=a5.as
v.toString
u=B.BT(w,v,0)
t=a5.x
v=t.b
w=v.a
v=v.b
s=w>v
r=a5.Q
q=A.K(x.S,x.i)
for(p=a5.y.c9r(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.J)(p),++m){l=p[m]
k=a5.bkZ(n[l],u,s)
if(k>0)q.n(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bw<1,2>")
i=o.i("eU<L.E,p>")
h=A.I(new A.eU(new A.W(new A.bw(q,o),new B.cD2(),o.i("W<L.E>")),new B.cD3(),i),i.i("L.E"))
if(a5.dx){if(h.length<2&&r)a5.dx=!1}else if(h.length>=3||!r)a5.dx=!0
g=q.h(0,a5.S)
if((g==null?0:g)>=0.5)return a5.S
if(a5.S!=null){i=a5.f
i===$&&A.e()
i=i.r
i=!(i!=null&&i.a!=null)}else i=!1
if(i)a5.S=null
if(a5.dx){f=s?u.a:u.b
w=s?w:v
e=w-(s?u.c-u.a:u.d-u.b)
d=e>0?D.k.K(f/e,0,1):0
return D.m.K(D.k.dr(d*n.length)+1,1,n.length)}if(j!=null){a0=q.h(0,j)
if((a0==null?0:a0)>=1){if(D.c.k(h,1)&&j!==1)return 1
if(D.c.k(h,n.length)&&j!==n.length)return n.length
return j}a1=new A.bz(q,p.i("bz<1>")).gN(0)
for(w=new A.bw(q,o).gU(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.bw(q,o).i4(0,new B.cD4()).a},
bDQ(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bOI(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.e()
v=r.as
if(v==null)v=D.aA
u=w.c.ao(new B.bC4(p,v,!1))
r.z=!1
p=r.x
p=p==null?q:p.b
w=u.b
v=!1
if(J.D(p,w)){p=r.x
t=p==null
s=t?q:p.c
if(s===u.c){s=t?q:p.d
if(s===u.d){p=t?q:p.e
if(p===u.e){p=r.y
p=(p==null?q:p.ar8(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.bAA(A.fY(p,v),A.K(v,x.f4))
v.bbY(p)
r.y=v
r.eI=null
r.eU=!1
r.Q=r.bDQ(p,w.a>w.b)
return!0},
akR(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.S
w=s.bn
w.toString
v=s.as
if(v==null)v=D.aA
u=s.x
t=B.eoD(s)
s.a.toString
s.at=w.c0r(null,u,t,r,v)},
aDM(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
axl(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.e5U(D.W)){n.Y=D.W
return}w=D.W.aVH(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aNn(s,q)
o=n.aNo(r,q)
n.Y=D.W.ak(0,new A.P(p.a,o.a,p.b,o.b))},
ZT(d,e){return this.axl(d,e,null)},
aNn(d,e){var w
A:{if(C.duE===e||C.ao7===e||C.duI===e||C.ao5===e){w=0
break A}if(C.duG===e||C.ao8===e||C.duK===e||C.ao6===e){w=1
break A}w=0.5
break A}return new A.X(d*w,d*(1-w))},
aNo(d,e){var w
A:{if(C.Sh===e||C.ao7===e||C.duH===e||C.ao8===e){w=0
break A}if(C.Hp===e||C.ao5===e||C.duF===e||C.ao6===e){w=1
break A}w=0.5
break A}return new A.X(d*w,d*(1-w))},
bk2(d){var w,v,u=this,t=d.gaC(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.eoF(u)
u.a.toString
for(s=J.ag(u.y.Lx(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.e()
if(B.aVn(u,v,t)!=null)u.a.toString}s=A.I(r,x.l9)
D.c.v(s,q)
return s},
bk3(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gaC()
A.eJ(b1,C.fag,x.kz)
w=x.p
v=A.a([],w)
u=a8.gem().a
t=a8.as
t.toString
s=B.BT(u,t,0)
for(u=J.ag(a8.y.Lx(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.e()
n=o[q]
m=B.aVn(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.amy(a8,n.gc5(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.ag(r.cag(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.Zu(d.a,n,new A.al(h,f))
a1=B.aVn(a8,new A.ac(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc5()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bVu(d.b)
l.push(A.bEl(new A.uC(a9,new A.kr(new A.ov(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.yz(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.hY,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ac(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc5()
o=n.gc5()
j=n.gc5()
v.push(A.bEl(new A.kr(new A.ov(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.yz(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aK(D.Q,a9,D.bK,D.u,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bVu(d){var w
A:{if(C.Hr===d){w=D.e_
break A}if(C.mQ===d||C.zQ===d||C.Hs===d){w=D.bD
break A}w=null}return w},
aIG(){var w,v=this
B.e94(v,!0,!0)
w=v.ry
if(w!=null)w.V(0)
v.ry=A.cD(D.cR,new B.cDg(v))},
aEs(){var w=this.cZ
if(w==null||w.e==null)return null
return A.aB9(w,!0,!1)},
a3R(){var w=this.aEs()
if(w!=null)w.fZ()},
a3Q(d,e,f){var w=this
w.bO=e
if(w.bp!==f){w.bp=f
B.kd(w,!1)}},
bK8(d){var w,v,u=B.a3l(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.aue(0,u)&&u.aue(0,v)}else w=!1
if(w)return C.ao9
return C.aoa}return C.aob},
a2d(d,e){var w,v,u,t=this
if(t.bzF(d,e))return
w=B.MS(t,d)
w.toString
v=t.bK8(w)
t.a3R()
t.a.toString
switch(e.a){case 0:B.cDK(t,!0)
break
case 2:u=v===C.aoa
if(u)t.gWk()
if(u)t.YC(w,t.bp)
else B.eoQ(t,w,v)
break
case 3:B.eoQ(t,w,v)
break}},
bzF(d,e){var w,v,u,t,s
for(w=new A.oE(this.by.aVq(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.ciU(new B.bBW(e,new A.x(v-t.a,u-t.b))))return!0}return!1},
bFU(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Gg(n.b,m.b)
if(s===d)return new B.qb(v,u.b,v.c.length)
if(q===d)return new B.qb(r,0,t.b+1)
if(s<d&&d<q){p=B.amy(o,d,!0,new B.cDa(o))
if(p==null)return null
return new B.qb(p,0,p.b.length)}return null},
a6g(d,e,f){return this.bYt(d,e,f)},
bYt(a0,a1,a2){var w=0,v=A.m(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a6g=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.Br
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.cDo(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.cDq(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Gg(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Gg(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.Br
r=[1]
w=4
break}w=12
return A.b(B.aVo(q,k,!0,null),$async$a6g)
case 12:j=a4
if(!l.$0()){u=C.Br
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Gg(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Gg(0,o.b))
case 7:if(!l.$0()){u=C.Br
r=[1]
w=4
break}i=n?C.aBf:C.fur
u=i
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
g.H(0,m)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a6g,v)},
Yk(){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m
var $async$Yk=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.e94(t,!0,!0)
s=t.x1
r=t.x2
if(s==null||r==null){u=""
w=1
break}q=t.xr
if(q!=null&&q.a.u(0,s)&&q.b.u(0,r)){u=q.c
w=1
break}p=t.cy
o=A.a([],x.s)
w=3
return A.b(t.a6g(s,r,new B.cDC(o)),$async$Yk)
case 3:n=e
if(n===C.Br){u=""
w=1
break}m=D.c.hz(o)
if(n===C.aBf&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aXx(s,r,m)
u=m
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Yk,v)},
gWk(){this.a.toString
return!0},
Gp(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gp=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.e()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.e()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aVo(t,r,!1,null),$async$Gp)
case 6:q=e
if(q==null||q.b.length===0){w=5
break}s=q
w=4
break
case 5:++r
w=3
break
case 4:m=t.w.Q
m===$&&A.e()
r=m.length
case 7:if(!(r>=1)){p=null
w=8
break}w=10
return A.b(B.aVo(t,r,!1,null),$async$Gp)
case 10:q=e
if(q==null||q.b.length===0){w=9
break}p=q
w=8
break
case 9:--r
w=7
break
case 8:if(s!=null&&p!=null){m=D.c.gN(s.c).gbr()
o=t.w.Q
o===$&&A.e()
n=s.a-1
t.x1=B.a3l(t,B.ek2(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbr()
o=t.w.Q
o===$&&A.e()
m=p.a-1
t.x2=B.a3l(t,B.ek2(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.bm=t.ad=t.af=null
t.av=C.l9
t.aG=!0
B.MT(t,!0)
case 1:return A.k(u,v)}})
return A.l($async$Gp,v)},
YC(d,e){return this.b1U(d,e)},
b1U(d,a0){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$YC=A.i(function(a1,a2){if(a1===1)return A.j(a2,v)
for(;;)switch(w){case 0:t=u.y.aoB(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aVo(u,o+1,!1,null),$async$YC)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.e()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.bAh(new A.x(r+-l,q+-j),k,new A.al(i,h))
f=A.PT(m.d,new B.cDD(g))
if(f==null){w=3
break}t=f.b
h=B.Zu(f.d,k,new A.al(i,h))
e=new A.ac(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.JY(m,t)
u.x2=new B.JY(m,t+f.c-1)
t=m.atN(t)
t=t==null?null:t.f
if(t==null)t=C.mQ
u.ad=new B.nG(e,t,C.vU,m,u.x1.b)
s=u.x2.b
u.af=new B.nG(e,t,C.Sj,m,s)
t=u.gem().a.a
s=t[12]
r=t[0]
u.y2=new A.x(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.J)(t),++p
w=2
break
case 4:u.az=C.l9
u.av=C.i3
u.aG=!1
u.b2=a0
u.bm=null
u.aU=!0
u.aIG()
B.kd(u,!1)
return A.k(null,v)}})
return A.l($async$YC,v)},
PK(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$PK=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.Yk(),$async$PK)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$PK,v)},
a7K(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$a7K=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.PK(),$async$a7K)
case 3:q=e
if(q&&t.c!=null&&J.D(s,t.x1)&&J.D(r,t.x2))B.cDK(t,!0)
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a7K,v)},
aXb(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gaC())
if(w==null)return null
v=B.cCk(this,B.e8Y(this,e))
if(v==null)return null
return w.fs(v)},
cbJ(d,e){var w=d.gaC()
return B.MS(this,A.e_(w.bW(0,null),e))}}
B.at8.prototype={
aT(){this.ba()
this.c1()
this.h2()},
m(){var w=this,v=w.bY$
if(v!=null)v.T(0,w.gfV())
w.bY$=null
w.a_()}}
B.bCx.prototype={}
B.bCy.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.D(e.ch,t.ch))if(J.D(e.CW,t.CW))if(C.tY.u(0,C.tY))if(e.k1===t.k1)if(J.D(e.k4,t.k4))if(J.D(e.ok,t.ok))if(J.D(e.R8,t.R8))if(J.D(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bH===t.bH)if(J.D(e.af,t.af))if(J.D(e.az,t.az)){v=e.aG
u=t.aG
if(v==null?u==null:v===u)if(C.BW.u(0,C.BW))if(e.cH.u(0,t.cH))w=J.D(e.Y,t.Y)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aQ(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cB.gG(d2)
u=A.hk(d1.f)
t=D.cB.gG(d2)
s=A.hk(C.vT)
r=D.cB.gG(d2)
q=A.hk(C.Sh)
p=D.cB.gG(d2)
o=A.hk(C.Hp)
n=D.k.gG(d1.at)
m=D.cB.gG(d2)
l=J.aQ(d1.ch)
k=J.aQ(d1.CW)
j=C.tY.gG(0)
i=D.cB.gG(d2)
h=D.cB.gG(d2)
g=D.m.gG(1)
f=D.cB.gG(d2)
e=D.cB.gG(d2)
d=D.cB.gG(d2)
a0=D.cB.gG(d2)
a1=D.k.gG(d1.k1)
a2=D.cB.gG(d2)
a3=D.cB.gG(d2)
a4=J.aQ(d1.k4)
a5=J.aQ(d1.ok)
a6=D.cB.gG(d2)
a7=D.cB.gG(d2)
a8=D.cB.gG(d2)
a9=D.cB.gG(d2)
b0=J.aQ(d1.R8)
b1=J.aQ(d1.RG)
b2=D.k.gG(d1.rx)
b3=D.m.gG(1)
b4=D.m.gG(d1.x2)
b5=D.k.gG(d1.y2)
b6=D.k.gG(d1.bH)
b7=D.cB.gG(d2)
b8=D.cB.gG(d2)
b9=D.cB.gG(d2)
c0=J.aQ(d1.af)
c1=J.aQ(d1.az)
c2=D.cB.gG(d2)
c3=J.aQ(d1.aG)
c4=D.cB.gG(d2)
c5=D.cB.gG(d2)
c6=D.cB.gG(d2)
c7=D.cB.gG(d2)
c8=D.cB.gG(d2)
c9=C.BW.gG(0)
d0=d1.cH.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cB.gG(d2)^D.cB.gG(d2)^A.hk(A.aA(C.aOq))^J.aQ(d1.Y)^A.hk(A.aA(C.aOr)))>>>0}}
B.acJ.prototype={}
B.QG.prototype={
P(){return"PdfViewerPart."+this.b}}
B.QH.prototype={
P(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.BV.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.BV},
gG(d){var w=null
return D.cB.gG(w)^D.m.gG(72)^D.cB.gG(w)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(262144)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(1e5)}}
B.rh.prototype={
P(){return"PdfPageAnchor."+this.b}}
B.acL.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cB.gG(null)^D.cB.gG(null)}}
B.Zx.prototype={
P(){return"PdfViewerGeneralTapType."+this.b}}
B.aFm.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.aFm){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.bCz.prototype={}
B.aFn.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFn},
gG(d){return A.hk(A.aA(this))}}
B.cD1.prototype={
cdr(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmU())return
w=s.a.gem().a
v=new A.d7(new Float64Array(16))
v.c_(w)
v.dF(e.a,e.b,0,1)
w=s.a
w.toString
w=B.zU(w,v,null,!0)
u=s.a.gem()
t=s.a
t.toString
u.cl(0,B.zU(u.ax,B.zU(t,w,null,!0),null,!1))},
aZX(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmU())return
w=u.a.gem().a.a[0]
v=D.k.K(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.acZ(D.a_,f,v)}}
B.bCB.prototype={}
B.acM.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.acM&&v.a.u(0,e.a)&&J.D(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acN.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.acN)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aU(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.bCA.prototype={
c0r(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.dup||w===C.duo)t=e.gaTL()===D.C?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b4_(g)
r=s>=0?e.gb3Z()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zP:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.bCx(Math.min(A.mD(o),m),m,t,p)},
aXk(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.fap(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.f42(e,w))return
if(w!=null&&d!=null){t=e.a.bvO(d,w,a5)
s=t==null?f:t.a.gc5()
if(s==null)s=d
u=s-1
r=w.a[u]
q=a3.b.a[u]
u=r.a
p=r.b
o=new A.x(a5.a,a5.b).an(0,new A.x(u,p))
n=q.a
m=q.b
l=e.a
l.toString
B.cCj(l,new A.x(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.a_,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.gem().a.a
p=u[12]
u=u[0]
n=e.a.gem().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dT(l)
j.ey(p/u,m/n,0)
i=A.hD()
i.dF(l[0],l[1],l[2],1)
i.kl(k,k,k,1)
u=new Float64Array(3)
p=new A.dT(u)
p.c_(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.p0(1/k).a
i.dF(p[0],p[1],p[2],1)
p=e.a.gem().a
h=i.LR(p)
g=e.a.afI(h,a3.a)
e.a.amo()
u=e.a.gem()
p=e.a
p.toString
u.cl(0,B.zU(u.ax,B.zU(p,g,f,!0),f,!1))}else{u=u.gem().a
g=e.a.afI(u,a3.a)
e.a.amo()
u=e.a.gem()
p=e.a
p.toString
u.cl(0,B.zU(u.ax,B.zU(p,g,f,!0),f,!1))}}}
B.bCD.prototype={}
B.aFo.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFo},
gG(d){return A.hk(A.aA(this))}}
B.bCC.prototype={
atF(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
if(u!=null&&!(Math.abs(u-t)<0.01))if(u<t){v.push(u)
w=t}else{v.push(t)
w=u}else w=t
if(w<0.0078125){v.push(1)
return v}while(w<r){v.push(w)
w*=2}if(!(Math.abs(w-r)<0.01))v.push(r)
w=D.c.gN(v)
while(w>s){w/=2
D.c.ev(v,0,w)}if(!(Math.abs(w-s)<0.01))D.c.ev(v,0,s)
return v}}
B.bCF.prototype={
asY(){throw A.y(A.f9("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Fd(){return this.asY()},
aXu(d,e,f,g){return this.asY()},
LZ(d,e,f,g,h,i,j,k,l){return this.asY()}}
B.bRk.prototype={
qj(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
q(d){return this.a}}
B.acA.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e4(v.a)
v.b!==$&&A.aW()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.acA)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
chw(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bBL(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.aF9.prototype={
q(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.q(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aF9&&e.a===w.a&&e.b===w.b&&B.av9(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.hk(this.b)^A.hk(this.c))>>>0}}
B.qa.prototype={
P(){return"PdfDestCommand."+this.b},
gbJ(d){return this.c}}
B.tt.prototype={}
B.QC.prototype={$iyE:1}
B.wH.prototype={$iyE:1}
B.aFa.prototype={$iyE:1}
B.aFd.prototype={
q(d){return"PdfException: No password supplied by PasswordProvider."},
$ibD:1}
B.aFi.prototype={}
B.aFe.prototype={
q(d){var w=this,v=w.d.q(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a5(t,",")+"])"}}
B.oo.prototype={
P(){return"PdfFontCharset."+this.b},
q(d){return this.b+"("+this.c+")"}}
B.QD.prototype={}
B.yF.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.yF&&e.a===w.a&&J.D(e.b,w.b)&&B.av9(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aQ(this.b)^A.hk(this.c))>>>0}}
B.h4.prototype={}
B.bC8.prototype={}
B.QF.prototype={
P(){return"PdfPageRotation."+this.b}}
B.bBI.prototype={
P(){return"PdfAnnotationRenderingMode."+this.b}}
B.ET.prototype={}
B.acG.prototype={
P(){return"PdfPageRenderPriority."+this.b}}
B.JX.prototype={
a7Z(){return this.a.a7Z()},
ga8s(d){var w=this.a
return w.ga8s(w)},
gmk(){return this.a.gmk()},
gdj(d){var w=this.a
return w.gdj(w)},
gbf(d){var w=this.a
return w.gbf(w)},
gj8(){return this.a.gj8()},
LN(){return this.a.LN()},
Mi(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Mi(d,e,f,g,h,i,j,k,l,m,n,o)},
$ih4:1,
$ie7l:1,
gc5(){return this.b}}
B.yG.prototype={}
B.acH.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.acH&&e.b===this.b},
q(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
gmX(d){return this.a}}
B.Zt.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Zt&&e.b===this.b},
q(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
gmX(d){return this.a}}
B.aFh.prototype={
gD(d){return this.c.a},
h_(d,e){var w,v,u=this,t=new A.X(!1,!1)
if(!u.w.u(0,t)){u.a9(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.n(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eB(d,e){var w,v,u,t,s,r,q=this,p=q.h_(0,e.gc5())
if(p!=null)return A.dx(p,x.a)
w=q.d
v=w.h(0,e.gc5())
if(v!=null)return v
u=q.w
t=A.el()
s=x.a
t.sfc(A.e6v(new B.bCh(e),s).d2(new B.bCi(q,e,t,u),new B.bCj(q,e,t),s))
s=e.gc5()
r=t.bq()
w.n(0,s,r)
return r},
Fi(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.ek0(v)
w.d.H(0,d)},
p(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.az(A.aX("No elements"))
v.Fi(w.a)}},
aKK(d,e){var w,v,u,t,s,r,q=this
for(w=d.gU(d),v=q.e,u=!1;w.t();){t=w.gC(w)
if(e.k(0,t))continue
s=v.h(0,t)
s.toString
if(s===1){v.H(0,t)
u=!0}else v.n(0,t,s-1)}for(w=e.gU(e);w.t();){t=w.gC(w)
if(d.k(0,t))continue
r=v.h(0,t)
if(r==null)r=0
v.n(0,t,r+1)
if(r===0)u=!0}if(!u)return
w=q.f
w.a9(0)
v=q.c
t=A.M(v).i("bz<1>")
w.v(0,new A.W(new A.bz(v,t),new B.bCe(q),t.i("W<L.E>")))
q.p(0)},
aS1(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.I(w,A.M(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u)t.Fi(w[u])
w=t.d
w.cR(w,new B.bCf(t))
return}t.c.a9(0)
t.f.a9(0)
t.d.a9(0)
t.r=0},
a9(d){return this.aS1(0,!1)},
bI_(d,e){var w={},v=e.Q
v===$&&A.e()
w.a=v.length
v=e.y
new A.e8(v,v.$ti.i("e8<1>")).Ft(new B.bCd(w,this),this.gzP(this))}}
B.bCc.prototype={
chL(d){var w,v=this.a
if(v==null)return
w=d.di(0)
v.aKK(this.b,w)
this.b=w}}
B.aFj.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFj&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.yH.prototype={
aTt(d){var w=new A.rF(new Float64Array(2))
w.auT(d.a-this.a,d.b-this.b)
return w},
q(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.yH&&e.a===this.a&&e.b===this.b},
gG(d){return D.k.gG(this.a)^D.k.gG(this.b)},
asE(d,e,f){var w=this,v=(f.gmk().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.yH(w.b,u-w.a)
case 2:return new B.yH(u-w.a,t-w.b)
case 3:return new B.yH(t-w.b,w.a)}},
cgQ(d,e){var w=this,v=(e.gmk().a&1)===1,u=v?e.gbf(e):e.gdj(e),t=v?e.gdj(e):e.gbf(e)
switch(d&3){case 0:return w
case 1:return new B.yH(u-w.b,w.a)
case 2:return new B.yH(u-w.a,t-w.b)
case 3:return new B.yH(w.b,t-w.a)}}}
B.jp.prototype={
gbr(){var w=this
return new B.yH((w.a+w.c)/2,(w.b+w.d)/2)},
aSk(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c5K(d){var w,v,u=this,t=d.a,s=d.b
if(u.aSk(t,s,0))return 0
w=D.k.K(t,u.a,u.c)-t
v=D.k.K(s,u.d,u.b)-s
return w*w+v*v},
asE(d,e,f){var w=this,v=(f.gmk().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.jp(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.jp(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.jp(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.jp&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.k.gG(w.a)^D.k.gG(w.b)^D.k.gG(w.c)^D.k.gG(w.d)},
q(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.QE.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.QE&&e.a===this.a&&B.av9(e.b,this.b)},
gG(d){return A.aU(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.kp.prototype={
MS(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.aq(r.d.a)
w=r.d
v=B.f6f(w,A.dZA(B.fbu(),x.mq),new B.bCk(),new B.ri(r,d,0,C.duP,C.adD,C.Hs))
u=w.a
t=J.R(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cX(u,v).b)return v-1
return v},
atN(d){var w=this.MS(d)
if(w<0||w>=J.aq(this.d.a))return null
return J.oL(this.d.a,w)},
a6O(d,e,f){return this.c_0(0,e,!0)},
c_0(d,e,f){var $async$a6O=A.i(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.hf(e,p)
n=new A.b_K(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.iE(A.vv(new B.qb(q,l,k)),$async$a6O,v)
case 5:w=3
break
case 4:case 1:return A.iE(null,0,v)
case 2:return A.iE(s.at(-1),1,v)}})
var w=0,v=A.b5y($async$a6O,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.b5O(v)},
Gg(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.js("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.qb(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.kp&&e.a===w.a&&e.b===w.b&&B.av9(e.c,w.c)&&B.av9(e.d,w.d)},
gG(d){var w=this
return A.aU(w.a,w.b,w.c.length,J.aq(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lY.prototype={
P(){return"PdfTextDirection."+this.b}}
B.ri.prototype={
gd8(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.av9(e.e,w.e)&&e.gd8(0)===w.gd8(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd8(0))},
gD(d){return this.c}}
B.qb.prototype={
gzN(d){return B.Zv(this.a.c,this.c,this.b)},
gaUt(){var w=this.a,v=w.MS(this.b)
if(v<0||v>=J.aq(w.d.a))return null
return J.oL(w.d.a,v)},
gaWt(){var w=this.a,v=w.MS(this.c-1)
if(v<0||v>=J.aq(w.d.a))return null
return J.oL(w.d.a,v)},
aTW(){return new A.jz(this.c6c(),x.be)},
c6c(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aTW(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.MS(m)
k=w.c
j=n.MS(k-1)
n=n.d.a,s=J.d2(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cX(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.acI(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.qb&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.acI.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.acI&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.bCE.prototype={}
B.ah8.prototype={
sD(d,e){A.az(A.bU("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
n(d,e,f){return A.az(A.bU("Cannot modify an unmodifiable list"))},
gU(d){var w=this.a,v=this.b,u=v+this.c
A.ia(v,u,w.length,null,null)
w=A.bX(w,v,u,A.a3(w).c)
return new A.ba(w,w.gD(0),w.$ti.i("ba<au.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kF)","a9<~>()","bH(aa1)","C(h4)","~(a3g)","C(QA)","~(yE)","~(c)","~(yL)","a9<Aw>()","O(A,h4,BU,O)","yF(@)","~(mZ)","C(n7)","Sk()","C(bg)","~(N<yF>,p)","N<kF>(p,p,p,p)","~(tt?)","~(rg,C)","Mw(A,p,p?)","cZ(A,T,dH?,rg)","ie(A)","a9<~>(N<+fim,inicio,linha,trecho(p,p,p,c)>)","~(p,p,p,c)","S0(A)","SA(A)","Sw(A)","a0x(A)","a0B(A)","S_(A)","p(kF,kF)","C(J7)","~(J7)","c(kF)","n7()","p(b1<p,n7>,b1<p,n7>)","a9<Iw?>()","a9<N<n7>>(oP)","SB(A)","ES(rg)","JV()","a9<JW?>()","a9<QD?>()","~(yM)","~(yN)","U<h4,p>()","MR(@)","jp(@)","~(z1)","~(Fg)","~(tA)","~(yK)","Px(A,c8<O>,c8<O>)","b1<p,h4>(h4)","C(p,+autoDetect,links,page(C,N<ek_>,h4))","C(p,eon)","Rp(A,hP(hP))","hP(hP)","C(+index,pageNumber,text(a0V,p,CO<kp>))","C(kp,N<+bounds,direction,text(jp,lY,c)>)","~(w2,ac,h4)","a9<bH>(tt)","p(kF)","a9<kp?>(tt)","EU()","C(b1<p,rK<O>>)","p(b1<p,rK<O>>)","C(b1<p,rK<v1>>)","p(b1<p,rK<v1>>)","N<ET>()","C(qE?,h4)","C(qE)","p(p,qE)","fV(fV,MQ)","0^(0^)<T?>","~(Zr)","p(b1<p,qE>,b1<p,qE>)","p(+page,rect,scale(h4,ac,O),+page,rect,scale(h4,ac,O))","C(+page,rect,scale(h4,ac,O))","a9<kp?>()","C(v1)","h?(x?,x?,QG)","x?(al?,ac,ac?,nG?,x{margin:O,marginOnBottom:O?,marginOnTop:O?})","Lu()","C(nG,BU,BV)","h?(A,nG,QH)","ac(nG,BV,x)","h(A,nG,BV,h,al,x,x)","h?(A,acJ)","C(p,p,tt?)","~(wH)","~(qb)","C(ri)","C(qa)","qa()","C(yE)","yG(yE)","~(h4?)","~(yG)","~({keepPinned:C})","a9<kp>()","kp(kp)","C(p,a9<kp>)","p(p,ri)","p(ri,ri)","lY(rF)","lY(p,p)","~(p,p,lY,jp{isNewLine:C,isSpace:C})","p(p,p,lY,jp)","N<+dir,end,start(lY,p,p)>(p,p)","a9<@>()","c(c)","h(A,T,dH?,rg)","C(acL,ap,C)"])
B.bgd.prototype={
$1(d){return x.f.b(d)?A.bV(d,x.N,x.z):D.bN},
$S:537}
B.bgg.prototype={
$1(d){return d.c.length!==0||J.c5(d.a)},
$S:1185}
B.bgh.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1186}
B.bgf.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:153}
B.dVk.prototype={
$0(){var w=0,v=A.m(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.DY("artigo_estudo_conteudo/"+k+"/"+j),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.e5r(A.bV(p,x.N,x.z))
if(o.gnW()){$.e9K.n(0,q.c,o)
B.au8(k,j)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.au8(k,j),$async$$0)
case 8:n=e
j=n
k=j==null?B.ebD(k,q.d):j
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
h=s.pop()
m=A.a2(h)
l=A.ak(h)
k=B.ebD(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.epP.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+38}
B.cEl.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.bO(d,D.bq)
k=k==null?l:k.gbV()
w=(k==null?D.aM:k).b0(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
o=new A.ao(20,20)
n=new A.at(D.f.j(0.09),1,D.B,-1)
u.push(A.u(l,F.jv(p,l,l,new A.t(!0,L.kB,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.r(D.y,l,new A.br(n,n,n,n),new A.aC(o,o,o,o),l,l,D.l),l,l,l,l,D.ee,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.w(t,D.as,l,D.d,D.e,0,D.j)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.J)(u),++q)t.push(new A.aa(k,l,u[q],l))
return A.cE(D.aG,t,D.aX,l,12,12)},
$S:538}
B.bs7.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.k.K(t*0.74,220,360),r=this.a,q=r.gQX(),p=x.O,o=this.b
if(o.length===0){r=r.gQX()
r=A.aR(A.w(A.a([G.a4z,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.e9K,D.I,u,u)],x.p),D.i,u,D.d,D.F,0,D.j),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gQX()
w=new E.ahL(new A.ol(o,D.cT,D.v,D.m.K(D.k.a6(t*2),480,1080),D.jy,"Cena que representa o exemplo do "+r.gaLr(),u,G.YK,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.un.j(0.88)
w=A.q(999)
v=x.p
return new A.aa(u,s,new A.aK(D.Q,u,D.bK,D.u,A.a([new A.fs(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b5T,r,u),A.b9(u,new E.qY(A.u(u,A.F(A.a([new E.a_0(A.am(C2.mp,D.f,u,u,u,15),u),new A.aa(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ad(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.T,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.i,u,D.d,D.F,0,u),D.h,u,u,new A.r(o,u,u,w,u,u,D.l),u,u,u,u,Am.fv,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:157}
B.dNB.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
B.dWc.prototype={
$2(d,e){var w=$.b4().b
w===$&&A.e()
return w.a1("artigo_estudo_conteudo").aB(0,"artigo_numero, grifo_pronto").ab("lei_slug",this.a).ab("ativo",!0).bi(0,"artigo_numero",!0).cO(d,e).aH(0,D.bh)},
$S:110}
B.btL.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dTm.prototype={
$1(d){var w=null,v=x.p,u=A.F(A.a([C.bb4,A.bd(w,w,w,w,Bu.et,w,C.fgS,new B.dTl(d),w,w,w,"Fechar",w)],v),D.i,w,D.d,D.e,0,w),t=this.a,s=t.b,r=A.cE(D.aG,A.a([B.b5L(B.c_W(s),B.agH(s)),B.b5L("Import\xe2ncia "+B.e6H(t.c).toLowerCase(),D.f)],v),D.aX,w,7,7),q=B.agH(s).j(0.18),p=A.q(16)
s=A.ah(B.agH(s).j(0.55),1)
return A.cp(!0,A.dn(new A.B(C.b8_,A.w(A.a([u,r,D.a7,A.u(w,A.d(t.a,w,w,w,w,w,C.ebA,w,w,w),D.h,w,w,new A.r(q,w,s,p,w,w,D.l),w,w,w,w,D.hy,w,w,1/0),D.a7,A.d(t.d,w,w,w,w,w,A.ad(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a7,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ad(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.F,0,D.j),w),w,D.E,w,w,w,w,!1,D.C),D.W,!1)},
$S:53}
B.dTl.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cps.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.bO(d,D.bq)
p=p==null?q:p.gbV()
w=(p==null?D.aM:p).b0(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.w(v,D.as,q,D.d,D.e,0,D.j)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.J)(u),++r)v.push(new A.aa(p,q,u[r],q))
return A.cE(D.aG,v,D.aX,q,12,12)},
$S:538}
B.cdi.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,10*(1-e))),null,e)},
$S:89}
B.c8n.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.bO(d,D.bq)
w=w==null?r:w.gbV()
v=(w==null?D.aM:w).b0(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.alp(u,w.e,w.f,w.r,r)
s=new B.alp(u,w.w,w.x,w.y,r)
if(v)return A.w(A.a([t,C.dkR,s],x.p),D.as,r,D.d,D.e,0,D.j)
return A.F(A.a([A.a1(t,1),C.dms,A.a1(s,1)],x.p),D.n,r,D.d,D.e,0,r)},
$S:136}
B.cpy.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.bO(d,D.bq)
o=o==null?p:o.gbV()
w=(o==null?D.aM:o).b0(0,1)>1.3
if(e.b<560||w){o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],o)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.w(v,D.as,p,D.d,D.e,0,D.j)}o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=A.a([],o)
if(t>0)s.push(D.z)
r=u[t]
q=t+1
q=q<u.length?u[q]:D.ba
s.push(A.F(A.a([new A.aN(1,D.P,r,p),D.V,new A.aN(1,D.P,q,p)],o),D.n,p,D.d,D.e,0,p))
D.c.v(v,s)}return A.w(v,D.i,p,D.d,D.e,0,D.j)},
$S:109}
B.cdj.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,10*(1-e))),null,e)},
$S:89}
B.dDg.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.dDh.prototype={
$2(d,e){var w=x.e
return new A.dJ(e,!1,A.hg(d,new A.aZ(e,new A.aM(C.djy,D.G,w),w.i("aZ<bq.T>")),null,!0),null)},
$S:64}
B.dDf.prototype={
$0(){var w=this.a
return w.l(new B.dDe(w,this.b))},
$S:0}
B.dDe.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cKW.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.a1(C.efm,s?4:1)],r)
if(s)D.c.v(q,A.a([Au.tg,C.bap],r))
q=A.a([A.F(q,D.i,t,D.d,D.e,0,t),D.Z],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aTw(u,w[v],s,t),D.z],r))}return A.w(q,D.i,t,D.d,D.e,0,D.j)},
$S:109}
B.dUl.prototype={
$1(d){return D.b.p(d)},
$S:6}
B.dUm.prototype={
$1(d){return d.length!==0},
$S:1}
B.dUn.prototype={
$1(d){return!S.esd(d)},
$S:1}
B.bqt.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:302}
B.bqu.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.d0y.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.b1(w,"",x.gc)},
$S:1193}
B.bqv.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.p(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dTs.prototype={
$3(d,e,f){return new B.Px(this.a,null)},
$C:"$3",
$R:3,
$S:z+54}
B.dTt.prototype={
$4(d,e,f,g){var w=x.e
return A.hg(g,new A.aZ(A.dq(D.ax,e,null),new A.aM(D.kZ,D.G,w),w.i("aZ<bq.T>")),null,!0)},
$S:106}
B.cp2.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cp3.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cp7.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cp8.prototype={
$0(){var w=this.a
return w.l(new B.cp6(w,this.b))},
$S:0}
B.cp6.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cp9.prototype={
$0(){var w=this.a
return w.l(new B.cp5(w,this.b))},
$S:0}
B.cp5.prototype={
$0(){var w=this.a,v=w.gJW(),u=A.a3(v).i("W<1>")
v=A.I(new A.W(v,new B.cp4(this.b),u),u.i("L.E"))
return w.r=v},
$S:0}
B.cp4.prototype={
$1(d){return d!==this.a},
$S:1}
B.cpa.prototype={
$0(){var w=this.a
return w.a2Q(w.e.a.a)},
$S:0}
B.cpb.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cpc.prototype={
$0(){return this.a.a2Q(this.b)},
$S:0}
B.cpd.prototype={
$0(){var w=this.a.gaCN()
A.af(this.b,!1).aK(new B.aeg(C.WA,w))
return null},
$S:0}
B.cpe.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cpf.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.p(v).length!==0)w.a2Q(v)
w=w.gaCN()
A.af(this.b,!1).aK(new B.aeg(C.aBM,w))},
$S:0}
B.e_O.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kF(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+18}
B.e_M.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dRE(w[v])
t=D.b.ca(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.ant([w[t+i-1]+1,s,v,v])}}r=B.dRE(D.c.a5(w," "))
q=D.b.ca(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.K(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.ant([D.m.K(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1194}
B.e_N.prototype={
$1(d){return d.length!==0},
$S:1}
B.e3y.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:542}
B.e3c.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:542}
B.e3d.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.e3e.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.length,p=0,o=0
for(;;){if(!(o<q)){w=s
break}v=r[o]
u=v.b
t=p+(u==null?"":u).length
if(d>=p&&d<t){w=v.a
break}++o
p=t}r=w==null
q=r?s:w.w
if(q==null)q=D.q
if(e!=null)r=D.f
else r=r?s:w.b
return A.ad(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1196}
B.e3f.prototype={
$1(d){var w=2
switch(d.f){case"busca-atual":w=5
break
case"busca":w=4
break
case"manual":w=3
break
case"voz":break
case"pronto":w=1
break
default:break}return w},
$S:z+64}
B.e_k.prototype={
$2(d,e){return d+e},
$S:44}
B.dJm.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dJn.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dJc.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcp()
w.y=v.gbE(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.dJd.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dJf.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.dJg.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.dJe(w))},
$S:0}
B.dJe.prototype={
$0(){return this.a.as=-1},
$S:0}
B.dJb.prototype={
$2(d,e){return D.aW},
$S:11}
B.dJa.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.q(999),r=v.b,q=r.a.w?u:new B.dJ9(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.q(999),n=A.ah(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aG(!1,s,!0,A.i3(D.v,A.d(m.b,u,u,u,u,u,A.ad(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),D.h,u,D.ce,new A.r(p,u,n,o,u,u,D.l),A0.dS,u,u,u,u,D.nG,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:223}
B.dJ9.prototype={
$0(){var w=this.b
return this.a.a2F(w,this.c[w].a)},
$S:0}
B.dJs.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.c47(D.bU.j(0.2),Aw.nd,v.c-1,D.bG)
w=v.d
if(w>=0&&d!==w)return v.b.cb(D.f.j(0.48))
return v.b},
$S:1197}
B.dJr.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bB(s,s,s,s,s,s,s,s,s,C.Uy,t.d),A.bB(s,s,s,s,s,s,s,s,s,A.ad(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.I(new A.W(w,new B.dJo(q),A.a3(w).i("W<1>")),x.dm)
v=t.r
D.c.v(w,new A.W(v,new B.dJp(q),A.a3(v).i("W<1>")))
v=t.a.a.at
D.c.v(w,new A.W(v,new B.dJq(q),A.a3(v).i("W<1>")))
D.c.v(n,B.ed1(o.a,D.bV,w))
u=A.bB(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fll:s
return A.eO(u,p,s,s,r.$1(q),s)},
$S:1198}
B.dJo.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dJp.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dJq.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dJl.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.q5(D.ij,w.r,v,v,new B.dJi(u),v,v,v,v,new B.dJj(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:543}
B.dJi.prototype={
$1(d){var w=this.a
w.b=d.gen()
w.a=new A.aL(Date.now(),0,!1)},
$S:74}
B.dJj.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.gen().an(0,d).gdw()>14)return
if(D.m.ag(new A.aL(Date.now(),0,!1).cL(a0).a,1000)>450)return
e=g.c
w=B.a5t(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bB(f,f,f,f,f,f,f,f,f,C.Uy,v),C.awb],s))
v=g.b
u=v.a.r
s=g.f
q=A.a3(u).i("W<1>")
u=A.I(new A.W(u,new B.dJh(s),q),q.i("L.E"))
D.c.v(r,B.ed1(e,D.bV,u))
e=A.bB(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a0(x.in).w
u=A.bO(u,D.bq)
u=u==null?f:u.gbV()
p=A.lE(f,D.c6,f,f,f,e,D.ah,r,f,u==null?D.aM:u,D.bE)
p.Fo(g.w.b)
e=w.length
o=D.m.K(p.fJ(a1.gen()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dJk()
if(!n.$1(w[o])){m=!1
l=1
for(;;){if(!(l<=2&&!m))break
k=o+l
j=!0
if(k<e&&n.$1(w[k])){m=j
o=k}else{k=o-l
if(k>=0&&n.$1(w[k])){m=j
o=k}}++l}if(!m)return
i=o
h=i}else{i=o
h=i}for(;;){if(!(h>0&&n.$1(w[h-1])))break;--h}for(;;){if(!(i<e&&n.$1(w[i])))break;++i}if(i<=h)return
v.a.x.$4(s,h,i,D.b.Z(w,h,i))},
$S:133}
B.dJh.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dJk.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.cEt.prototype={
$4(d,e,f,g){return this.a.b9(A.d6(new A.ac(d,e,d+f,e+g),D.SD),this.b)},
$S:1200}
B.bbu.prototype={
$1(d){return d.gnW()},
$S:z+6}
B.dQo.prototype={
$1(d){return d.gnW()},
$S:z+6}
B.dQp.prototype={
$1(d){return d.gnW()},
$S:z+6}
B.dVd.prototype={
$0(){var w=0,v=A.m(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.DY("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.b5s(p,"cache",D.cz,"")
if(o.gnW()){$.dO_.n(0,q.c,o)
B.V1(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.V1(k,j),$async$$0)
case 8:n=e
if(n.gnW()){u=n
r=[1]
w=5
break}w=9
return A.b(B.b53(k,q.d),$async$$0)
case 9:k=e
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
h=s.pop()
m=A.a2(h)
l=A.ak(h)
k=B.b53(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.epO.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+10}
B.d_Q.prototype={
$0(){var w=this.a.a,v=w.d
return B.f1i(w.e,w.r,v)},
$S:z+10}
B.d_R.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.d_S.prototype={
$1(d){var w=null,v=A.q(16)
return A.u(w,w,D.h,w,w,new A.r(D.y,w,A.ah(D.a0,1),v,w,w,D.l),w,d,w,w,w,w,w,w)},
$S:1201}
B.d_T.prototype={
$0(){return this.a.bKs(this.b)},
$S:0}
B.d_U.prototype={
$0(){var w=this.a
return w.aGE(w.r-1)},
$S:0}
B.d_V.prototype={
$0(){var w=this.a.c
w.toString
return A.dz(w)},
$S:0}
B.d_W.prototype={
$0(){var w=this.a
return w.aGE(w.r+1)},
$S:0}
B.d_Y.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.d0_.prototype={
$1(d){var w=this.a
return w.l(new B.d_X(w,d))},
$S:27}
B.d_X.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d_Z.prototype={
$2(d,e){return this.a.bio(this.b.b[e],e,this.c)},
$S:26}
B.dIi.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.dIj.prototype={
$0(){var w=this.a.a
return AV.Rw(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.e_e.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dOk.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:14}
B.dOj.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:14}
B.bVG.prototype={
$0(){A.cw("jurisprudencia_profunda")
var w=this.a
return BQ.eOQ(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+85}
B.bWT.prototype={
$0(){A.cw("artigo_praticar_cp")
return Cg.ePi(this.a.c)},
$S:z+15}
B.du5.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.du4(w))},
$S:24}
B.du4.prototype={
$0(){return this.a.at=!0},
$S:0}
B.dtl.prototype={
$0(){return null},
$S:12}
B.dtm.prototype={
$1(d){return null},
$S:13}
B.dt9.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.e()
if(v.length<=80)u.bwU()
u.a_X(w)},
$S:12}
B.dti.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.ag(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.p(w.a).length!==0&&v>=1)q.a.push(new A.aXS(e,v,D.b.p(w.a)))
q.$2(w.c,t)}},
$S:z+17}
B.dtj.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.dtk.prototype={
$0(){return this.a.dy=C.adC},
$S:0}
B.dtb.prototype={
$0(){},
$S:0}
B.dta.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dtC.prototype={
$0(){var w=0,v=A.m(x.cw),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.a.as
l=!0
if(m!=null){o=r.b
if(o>=1){l=m.Q
l===$&&A.e()
l=o>l.length}}if(l){u=null
w=1
break}t=4
l=m.Q
l===$&&A.e()
q=l[r.b-1]
p=D.k.a6(384*J.eCy(q)/J.eCE(q))
w=7
return A.b(B.Zq(q,C.vT,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
case 7:l=e
u=l
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:1202}
B.dtK.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.dtz.prototype={
$4(d,e,f,g){var w=e.gdj(e)
return B.f3v(e.gbf(e),g,w)},
$C:"$4",
$R:4,
$S:z+11}
B.dty.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.dtt(w,d))
if(!w.y){w.x=d
A.bj().b8(new B.dtu(w,d),x.y)}}},
$S:116}
B.dtt.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dtu.prototype={
$1(d){return d.aW("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:544}
B.dtw.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.e()
if(!B.etG(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cW(0,!1)}t.l(new B.dtv(t,d))},
$S:z+19}
B.dtv.prototype={
$0(){var w=this.b.Q
w===$&&A.e()
return this.a.r=w.length},
$S:0}
B.dtx.prototype={
$2(d,e){if(e)this.a.bfB()},
$S:z+20}
B.dtA.prototype={
$3(d,e,f){return new B.Mw(null)},
$C:"$3",
$R:3,
$S:z+21}
B.dtB.prototype={
$4(d,e,f,g){var w=null
return A.aR(new A.B(D.c5,A.w(A.a([C.btI,D.a7,C.eqy,D.L,C.eeS,D.J,A.cM(D.cN,w,new B.dts(this.a),w)],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+22}
B.dts.prototype={
$0(){var w=this.a
return w.l(new B.dtr(w))},
$S:0}
B.dtr.prototype={
$0(){return this.a.CW++},
$S:0}
B.dtq.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.d3(w,D.t,!0,w,!0,D.u,w,A.d5(),v,w,w,w,w,w,2,A.em(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,D.iD,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.dtn(d),w,!1,w,w,!1,w,!0,w,D.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b1,w,w,w,w)
return Bj.mJ(A.a([A.dr(BG.oj,w,w,w,new B.dto(d),w,w),A.cM(C.ekH,w,new B.dtp(d,v),w)],x.p),w,u,w,w,C.el2)},
$S:z+23}
B.dtn.prototype={
$1(d){var w=A.b8(d,null)
A.af(this.a,!1).aK(w)
return null},
$S:2}
B.dto.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.dtp.prototype={
$0(){var w=A.b8(this.b.a.a,null)
A.af(this.a,!1).aK(w)
return null},
$S:0}
B.dtH.prototype={
$1(d){var w=this.a
return w.l(new B.dtG(w,d))},
$S:1204}
B.dtG.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.dtI.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b8
return A.iv(!1,new A.P(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dtF(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.x,w,w,A.ad(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,Br.awn,w,w,w),w)},
$S:273}
B.dtF.prototype={
$0(){return this.a.d.v8(this.b.b)},
$S:0}
B.dtJ.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.q(8),q=t?D.o:Bw.dR
q=A.ah(q,t?3:1)
r=A.u(w,A.uH(new B.dtD(),u.bUU(v),x.cw),D.a1,w,C.aJ8,new A.r(D.f,w,q,r,w,w,D.l),w,w,w,w,w,w,w,160)
q=t?D.f:D.nq
return new A.B(D.fS,A.cb(w,A.w(A.a([r,D.ai,A.d("P\xe1gina "+s,w,w,w,w,w,A.ad(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.i,w,D.d,D.e,0,D.j),D.E,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.dtE(u,v),w,w,w,w,w,w,w,w,w,w,w,!1,D.at),w)},
$S:90}
B.dtE.prototype={
$0(){return this.a.d.v8(this.b)},
$S:0}
B.dtD.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dV7
return A.ekw(D.v,w,w,w,w,D.jy,D.cT,w,v,!1,!1,!1,w,D.mv,1,w)},
$S:1206}
B.dtd.prototype={
$1(d){var w=D.b.p(d),v=this.a
if(w.length===0)v.gt8().a4I()
else v.gt8().b47(w,v.f)},
$S:2}
B.dte.prototype={
$1(d){return this.a.gt8().Gk()},
$S:2}
B.dtf.prototype={
$0(){return this.a.gt8().N7()},
$S:0}
B.dtg.prototype={
$0(){return this.a.gt8().Gk()},
$S:0}
B.dth.prototype={
$0(){var w=this.a
return w.l(new B.dtc(w))},
$S:0}
B.dtc.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cl(0,D.bO)
w.gt8().a4I()},
$S:0}
B.dtP.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.dtQ.prototype={
$0(){var w=this.a
return w.l(new B.dtO(w))},
$S:0}
B.dtO.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.dtR.prototype={
$0(){var w=this.a
return w.l(new B.dtN(w))},
$S:0}
B.dtN.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.dtX.prototype={
$0(){return this.a.d.aZY()},
$S:0}
B.dtY.prototype={
$0(){return this.a.d.aZZ()},
$S:0}
B.dtZ.prototype={
$1(d){var w=this.a
return w.l(new B.dtM(w,d))},
$S:545}
B.dtM.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.du_.prototype={
$0(){var w=this.a
return w.d.v8(w.f-1)},
$S:0}
B.du0.prototype={
$0(){var w=this.a
return w.d.v8(w.f+1)},
$S:0}
B.du1.prototype={
$0(){return this.a.Dk(!1)},
$S:0}
B.du2.prototype={
$0(){return this.a.Dk(!0)},
$S:0}
B.du3.prototype={
$0(){var w=this.a
return w.d.v8(w.f-1)},
$S:0}
B.dtS.prototype={
$1(d){return this.b_I(d)},
b_I(d){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d?u.a.f:0
r=u.a
r.l(new B.dtL(r,s))
w=2
return A.b(A.bj(),$async$$1)
case 2:t=f
r=r.a
w=s===0?3:5
break
case 3:w=6
return A.b(t.H(0,"pdf_marcador_"+r.d),$async$$1)
case 6:w=4
break
case 5:w=7
return A.b(t.aW("Int","pdf_marcador_"+r.d,s),$async$$1)
case 7:case 4:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:267}
B.dtL.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dtT.prototype={
$0(){var w=this.a
return w.d.v8(w.w)},
$S:0}
B.dtU.prototype={
$0(){return this.a.d.aZY()},
$S:0}
B.dtV.prototype={
$0(){return this.a.d.aZZ()},
$S:0}
B.dtW.prototype={
$0(){var w=this.a
return w.d.v8(w.f+1)},
$S:0}
B.cUS.prototype={
$1(d){return d===this.a.gcE()},
$S:76}
B.cUT.prototype={
$1(d){return d.a==="Art. 250"},
$S:76}
B.cUz.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cUA.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cUB.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.tC(v,0.32,D.iz,D.ce,D.er)},
$S:5}
B.cUG.prototype={
$1(d){var w=A.V("[^a-z0-9]",!0,!1,!1,!1)
return A.a5(d.toLowerCase(),w,"")},
$S:6}
B.cUm.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cTD.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cTE.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fZ()},
$S:5}
B.cUU.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cl(0,D.bO)
w.k1=C.QG
w.k2=-1},
$S:0}
B.cUF.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cUY.prototype={
$0(){var w=this.a
w.k2=D.m.a3(w.k2+this.b,w.k1.length)},
$S:0}
B.cV0.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.tC(v,0.3,D.iz,D.ax,A.ae(w,D.ak,x.w).w.ax?D.a_:D.er)},
$S:5}
B.cUn.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lB
w.cx=""}},
$S:0}
B.cUo.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cVr.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbE(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cUE.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cUJ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cUI())},
$S:24}
B.cUI.prototype={
$0(){},
$S:0}
B.cUK.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.R(r)
p=A.rN(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bh(q.h(r,m.gafZ()))
m.r=p==null?"":p
p=A.jb(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.jb(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcE().a))
if(p===!0)m.z=A.dZ([m.gcE().a],x.N)
w=A.bh(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcE().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.ag(x.j.a(D.R.bw(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.be(v,B.eif(A.bV(u,p,o)))}v=v
r=A.a3(v).i("W<1>")
v=A.I(new A.W(v,new B.cUH(),r),r.i("L.E"))
m.Q=v
if(D.c.gbF(v))m.z=A.dZ([m.gcE().a],p)}catch(n){t=A.a2(n)
s=A.ak(n)}},
$S:0}
B.cUH.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cUL.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.cs(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcE().a)
w.e=v}if(t===!1){t=u.a
w=A.cs(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcE().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dZ([w.gcE().a],x.N)}if(t===!1)u.a.z=A.ar(x.N)},
$S:0}
B.cUM.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bE(u)?A.ar(w):A.dZ([v.gcE().a],w)},
$S:0}
B.cUN.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cUQ.prototype={
$1(d){var w=null,v=A.ae(d,D.fp,x.w).w,u=this.b,t=A.a([C.erc,D.z,A.d3(w,D.t,!0,w,!0,D.u,w,A.d5(),u,w,w,w,w,w,2,C.bCe,D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b1,w,w,w,w),D.z,A.cM(AR.ayF,w,new B.cUO(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.dr(C.egv,w,w,w,new B.cUP(u,d),w,w))
return new A.B(new A.P(16,16,16,v.f.d+16),A.w(t,D.i,w,D.d,D.F,0,D.j),w)},
$S:150}
B.cUO.prototype={
$0(){A.af(this.a,!1).aK(!0)
return null},
$S:0}
B.cUP.prototype={
$0(){this.a.cl(0,D.bO)
A.af(this.b,!1).aK(!0)},
$S:0}
B.cUR.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cTW.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aR(A.u(w,w,D.h,w,w,new A.r(D.f.j(0.22),w,w,A.q(999),w,w,D.l),w,4,w,D.fS,w,w,w,40),w,w,w),A.F(A.a([A.a1(A.w(A.a([C.evb,A.d(I.h_(v.gcE().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.hZ,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4s,w,w,new B.cTM(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.i,w,D.d,D.e,0,w),D.J],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.ns(D.du,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cTN(v,d,s)),D.Z],u))
t.push(v.ns(D.co,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.ao,new B.cTO(v,d)))
t.push(D.Z)
t.push(v.ns(C.P2,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cTP(v,d)))
t.push(D.Z)
t.push(v.ns(D.fW,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bU,new B.cTQ(v,d)))
t.push(D.Z)
t.push(v.ns(D.va,"Resumo","Conceitual, Feynman e Cornell",D.ar,new B.cTR(v,d)))
t.push(D.Z)
t.push(v.ns(D.fU,"Perguntar","Tire d\xfavidas com a IA",D.bU,new B.cTS(v,d)))
t.push(D.Z)
t.push(v.ns(D.cn,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aUf,new B.cTT(v,d)))
t.push(D.Z)
t.push(v.ns(D.fX,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.ao,new B.cTU(v,d)))
t.push(D.Z)
t.push(v.ns(BR.mo,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cF,new B.cTV(v,d)))
return A.r0(D.v,A.u(w,A.cp(!0,A.bv(!0,w,t,w,w,AK.DG,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XP,w,w,C.fhN,w,w,w,w,w),0.9,w)},
$S:270}
B.cTM.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cTN.prototype={
$0(){var w,v,u
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
u=this.c
Ai.Vg(v,Aj.e65(null,D.o,D.v7,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cTO.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cTL(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTL.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcE()
w.gcE()
return new B.S0(v.a,v.d,u.a,w.gQ1(),null)},
$S:z+26}
B.cTP.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cTK(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTK.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.SA(v.a,v.e,w.gcE().a,w.gcE().b,w.gcE().d,w.gcE().c,null)},
$S:z+27}
B.cTQ.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.af(u.b,!1).aK(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.b62(s,t.a.c.d,t.gcE().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a0(x.q).f.aQ(A.cX(null,null,null,null,null,D.u,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.cTR.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cTJ(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTJ.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Sw(v.a,v.e,w.gcE().a,w.gcE().b,w.gcE().d,w.gcE().c,null)},
$S:z+28}
B.cTS.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
A.xx(v,new B.cTI(w),"")},
$S:0}
B.cTI.prototype={
$0(){var w=this.a.c
w.toString
return A.af(w,!1).al(A.bm(new B.cTF(),null,x.z))},
$S:0}
B.cTF.prototype={
$1(d){return D.hk},
$S:65}
B.cTT.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cTH(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTH.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcE()
w=w.a.c
return new B.a0x(v.r,u.a,w.a,w.e,w.d,A.Hy(w),null)},
$S:z+29}
B.cTU.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cTG(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTG.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcE()
v=A.a([],x.ka)
t=t.a.e
t=J.ag(t)
while(t.t()){u=t.gC(t)
v.push(new A.aXr(u.a,u.c))}return new A.Cu(r,s.r,s.a,w.a,v,null)},
$S:547}
B.cTV.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.PG(w.gcE().a+" "+w.gcE().c,"Artigo copiado.")},
$S:0}
B.cUk.prototype={
$1(d){return new B.a0B(this.a,null)},
$S:z+30}
B.cUl.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.r0(D.v,A.u(w,A.cp(!0,A.bv(!0,w,A.a([A.aR(A.u(w,w,D.h,w,w,new A.r(D.f.j(0.22),w,w,A.q(999),w,w,D.l),w,4,w,D.fS,w,w,w,40),w,w,w),A.F(A.a([A.a1(A.w(A.a([C.eiR,A.d(I.h_(v.gcE().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.hZ,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4s,w,w,new B.cUg(d),w,w,w,"Fechar praticar",w)],u),D.i,w,D.d,D.e,0,w),D.J,v.ns(D.nQ,"Quest\xf5es","Treine com quest\xf5es deste tema",D.o,new B.cUh(v,d)),D.Z,v.ns(D.mt,"Flashcards","Memorize com revis\xe3o r\xe1pida",D.cq,new B.cUi(v,d)),D.Z,v.ns(D.co,"Li\xe7\xf5es","Estude a aula guiada do artigo",D.ao,new B.cUj(v,d))],u),w,w,AK.DG,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XP,w,w,w,w,w,w,w,w),0.9,w)},
$S:270}
B.cUg.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cUh.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a.c
w.toString
v=A.bm(new B.cUf(),null,x.z)
A.af(w,!1).al(v)},
$S:0}
B.cUf.prototype={
$1(d){return D.aw_},
$S:548}
B.cUi.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a.c
w.toString
v=A.bm(new B.cUe(),null,x.z)
A.af(w,!1).al(v)},
$S:0}
B.cUe.prototype={
$1(d){return D.IA},
$S:549}
B.cUj.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUd(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cUd.prototype={
$1(d){var w=this.a
return new B.S_(w.a.c,w.gcE(),null)},
$S:z+31}
B.cUZ.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cV1.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.ar(w):A.dZ([v.gcE().a],w)
v.as=null},
$S:0}
B.cTX.prototype={
$1(d){return!this.a.bGT(d,this.b.b)},
$S:z+1}
B.cTY.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cUW.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cUX.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+32}
B.cUC.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cUD.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+33}
B.cUs.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUt.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lB},
$S:0}
B.cUw.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cUp(w,d))},
$S:2}
B.cUp.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cUv.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cUq(w,d))
w.bN4(d)},
$S:2}
B.cUq.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cUu.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cUr(v))
v.c.a0(x.q).f.aQ(A.cX(w,w,w,w,w,D.u,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.ab,w,w,w,w,w,w,w,w,w,w))},
$S:2}
B.cUr.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUx.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUy.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cV_.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cUV.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lB
w.cx=""},
$S:0}
B.cUc.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ae(d,D.Y,x.w).w,m=this.a,l=x.p,k=A.a([C.ele,D.a7,m.ns(D.nO,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.h8,new B.cU3(m,d)),D.Z,m.ns(Bo.v8,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ar,new B.cU4(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bz,new B.aDj(j,new B.cU5(d,this.c),o)],l))
if(J.c5(m.Q)){j=A.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,D.bj,o,o,o)
w=A.a([],l)
for(v=J.ag(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.mK.h(0,t.d)
s=A.u(o,o,D.h,o,o,new A.r(s==null?o:s.j(0.95),o,o,o,o,o,D.af),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.x,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.ab(p,new B.cU6(),A.a3(p).i("ab<1,c>")).a5(0," "))
w.push(A.iv(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cU7(m,d,t),!1,o,o,o,o,o,A.d(D.c.a5(q," \xb7 "),o,2,D.x,o,o,o,o,o,o),o,r,A.bd(o,o,o,o,C.a5f,o,o,new B.cU8(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bv(!0,o,w,o,o,o,o,o,D.C,!0)
v=A.a([],l)
for(u=J.bI(m.Q,new B.cU9(),x.N).di(0),u=A.ce(u,u.r,A.M(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.dr(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cUa(m,d,s),o,o))}v.push(A.dr(C.eq0,o,o,o,new B.cUb(m,d),o,o))
D.c.v(k,A.a([D.J,new A.bM(D.a2,o,o,j,o),D.L,new A.b6(C.aJ4,w,o),A.cE(D.aG,v,D.aX,o,0,8)],l))}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,n.a.b*0.86),A.dn(new A.B(C.b70,A.w(k,D.i,o,D.d,D.F,0,D.j),o),o,D.E,o,o,o,o,!1,D.C),o),D.W,!0)},
$S:53}
B.cU3.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.l(new B.cU2(w))},
$S:0}
B.cU2.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cU4.prototype={
$0(){A.af(this.b,!1).aK(null)
this.a.H8()},
$S:0}
B.cU5.prototype={
$1(d){A.af(this.a,!1).aK(null)
A.J3(new B.cU1(this.b,d),x.P)},
$S:z+34}
B.cU1.prototype={
$0(){var w=this.a
if(w.e!=null)B.esE(w,this.b)},
$S:12}
B.cU6.prototype={
$1(d){return"#"+d},
$S:6}
B.cU7.prototype={
$0(){A.af(this.b,!1).aK(null)
A.J3(new B.cU0(this.a,this.c),x.H)},
$S:0}
B.cU0.prototype={
$0(){return this.a.vi(this.b)},
$S:3}
B.cU8.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=J.bK(w.Q,new B.cU_(this.c))
v=A.I(v,v.$ti.i("L.E"))
w.T6(v,"Grifo removido")},
$S:0}
B.cU_.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cU9.prototype={
$1(d){return d.d},
$S:z+35}
B.cUa.prototype={
$0(){var w,v,u
A.af(this.b,!1).aK(null)
w=this.a
v=this.c
u=J.bK(w.Q,new B.cTZ(v))
u=A.I(u,u.$ti.i("L.E"))
w.T6(u,"Grifos "+v+" apagados")},
$S:0}
B.cTZ.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cUb.prototype={
$0(){A.af(this.b,!1).aK(null)
this.a.T6(C.lB,"Grifos apagados")},
$S:0}
B.cVc.prototype={
$1(d){return this.b_z(d)},
b_z(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$$1=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.a
o=p.e
n=A.cs(o,x.N)
if(!n.H(0,p.a.c.a+"-"+p.gcE().a))n.E(0,p.a.c.a+"-"+p.gcE().a)
p.l(new B.cV9(p,n))
u=3
w=6
return A.b(B.a9t(p.a.c.a+"-"+p.gcE().a),$async$$1)
case 6:r=f
if(p.c!=null)p.l(new B.cVa(p,r))
w=7
return A.b(B.b7u(p.a.c,p.gcE(),J.lk(r,p.a.c.a+"-"+p.gcE().a)),$async$$1)
case 7:u=1
w=5
break
case 3:u=2
m=t.pop()
if(p.c!=null)p.l(new B.cVb(p,o))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$1,v)},
$S:267}
B.cV9.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVa.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVb.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVd.prototype={
$0(){var w=this.a
return w.l(new B.cV8(w))},
$S:0}
B.cV8.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cVe.prototype={
$0(){var w=this.a
return w.PG(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cVj.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aDs()
w=v.a
w.l(new B.cV7(w,u))},
$S:0}
B.cV7.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cVk.prototype={
$2(d,e){var w,v,u=$.cR(),t=u.gfg(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gIw()||w===v.gQY()){w=u.r||u.w
s=w}}e.toString
return new A.EN(e,s,D.o,72,null)},
$S:1213}
B.cVl.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cVm.prototype={
$2(d,e){var w=$.cR().gfg(),v=this.a,u=!0
if(!v.gmD())if(w!=null){u=w.a
u=u!==v.gIw()&&u!==v.gQY()}if(u)return D.ba
return A.e73(new B.cV6(v),null,null,!0,null)},
$S:54}
B.cV6.prototype={
$0(){var w=$.aO.b_$.x.h(0,this.a.p4)
if(w!=null)A.tC(w,0.32,D.iz,D.ce,D.er)},
$S:0}
B.cVq.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bV.j(0.55)
w=A.w(A.a([A.b3(!1,D.H,!0,v,A.bd(v,v,v,v,C.bvF,v,v,new B.cV5(this.a),v,v,v,"Voltar ao topo",v),D.h,D.y,6,v,v,new A.hz(0,new A.at(w,1,D.B,-1)),v,v,D.U),D.Z],x.p),D.dg,v,D.d,D.F,0,D.j)}else w=D.ba
return w},
$S:1214}
B.cV5.prototype={
$0(){return this.a.ok.fn(0,D.ce,D.er)},
$S:0}
B.cVn.prototype={
$1(d){return this.a.ajQ(1)},
$S:2}
B.cVo.prototype={
$0(){return this.a.ajQ(-1)},
$S:0}
B.cVp.prototype={
$0(){return this.a.ajQ(1)},
$S:0}
B.cVf.prototype={
$0(){return this.a.H3(1)},
$S:0}
B.cVg.prototype={
$0(){return this.a.H3(-1)},
$S:0}
B.cVh.prototype={
$0(){var w=this.a
return w.l(new B.cV4(w))},
$S:0}
B.cV4.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cVi.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cV2(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cV3(v))
v.Hb(w,u.a)}else if(v.as!=null&&!v.ax)v.bhk(u.a)},
$S:0}
B.cV2.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cV3.prototype={
$0(){return this.a.cy=C.lB},
$S:0}
B.d00.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.d01.prototype={
$0(){var w=this.c
return Ai.Vg(this.b,Aj.e65(null,D.o,D.v7,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
B.e0N.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a5(v,d,e)},
$S:34}
B.e2R.prototype={
$0(){return this.a},
$S:z+36}
B.e2S.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.ecB(d.b,v,t,u,s,r),p=D.m.ac(B.ecB(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ac(d.a,e.a)},
$S:z+37}
B.dSY.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
B.dNQ.prototype={
$1(d){return d.length>=4},
$S:1}
B.dNR.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:6}
B.dNS.prototype={
b_M(d){var w=0,v=A.m(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a5(f,",")
t=4
w=7
return A.b(r.a.a1(d.d).aB(0,q).jq(r.b).co(120).aH(0,D.bh),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.ag(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=X.bbv(g,A.bV(n,k,j))
J.be(o,new B.n7(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a2(e)
l=A.ak(e)
u=C.pH
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_M(d)},
$S:z+39}
B.dHp.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dHq.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dHr.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dHm.prototype={
$1(d){var w=this.a
return new B.SB(w.a,w.b,null)},
$S:z+40}
B.dHo.prototype={
$0(){return this.a.bhY(this.b)},
$S:0}
B.dHn.prototype={
$3(d,e,f){return C.b_k},
$S:75}
B.dHs.prototype={
$0(){return this.a.DV(!0)},
$S:0}
B.dHt.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.dHu.prototype={
$0(){return this.a.DV(!0)},
$S:0}
B.dHv.prototype={
$0(){return this.a.DV(!0)},
$S:3}
B.cQ6.prototype={
$1(d){var w=this.a
w.l(new B.cQ5(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cQ5.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.h8(C.a_Y,this.b,null,null,v.$ti.i("h8<1>"))},
$S:0}
B.cQ8.prototype={
$2(d,e){var w=this.a
w.l(new B.cQ3(w,d,e))},
$S:22}
B.cQ3.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.h8(C.a_Y,null,this.b,this.c,v.$ti.i("h8<1>"))},
$S:0}
B.cQ7.prototype={
$0(){var w=this.a
w.l(new B.cQ4(w))},
$S:0}
B.cQ4.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.h8(D.p1,w.b,w.c,w.d,w.$ti)},
$S:0}
B.c4A.prototype={
$0(){var w=this.a.a
return w.kc(!w.c)},
$S:0}
B.cKZ.prototype={
$2(d,e){var w,v=this,u=v.a,t=u+v.b*d,s=v.c,r=s*0.1,q=new A.ao(r,r),p=new A.bo($.as().r,D.a8,null,null,A.a([],x.v)),o=v.d,n=u+r
p.I(new A.ci(o,n))
p.j1(new A.x(o+r,u),q)
w=v.e
p.I(new A.b2(w-r,u))
p.j1(new A.x(w,n),q)
p.I(new A.b2(w,t))
p.I(new A.b2(v.f.a/2,t-s*0.2*e))
p.I(new A.b2(o,t))
p.I(new A.du())
return p},
$S:306}
B.csS.prototype={
$0(){var w=this.a.a
return w.kc(!w.c)},
$S:0}
B.crb.prototype={
$1(d){var w,v
if(d.k(0,D.aJ)&&d.k(0,D.aL)){w=this.a.gCJ().k3
return A.bW(31,w.M()>>>16&255,w.M()>>>8&255,w.M()&255)}if(d.k(0,D.aL))return null
if(d.k(0,D.aJ)){w=this.a.gCJ()
v=w.Q
return v==null?w.y:v}return null},
$S:30}
B.bBS.prototype={
$1(d){return d.b},
$S:z+41}
B.bBT.prototype={
$0(){return new B.JV(this.a,A.ar(x.cj))},
$S:z+42}
B.bBQ.prototype={
$0(){return this.b_g()},
b_g(){var w=0,v=A.m(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j={}
if(!r.b){n=r.a
n=n.c!=null||n.d!=null}else n=!1
if(n){u=null
w=1
break}q=null
j.a=null
t=4
n=r.a
m=n.a
l=r.c
w=7
return A.b(m.uw(new B.bBP(j,n,l)),$async$$0)
case 7:q=e
A.HF().$1("PdfDocument initial load: "+m.b.q(0)+" ("+l.gA1()+" ms)")
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.a2(i)
o=A.ak(i)
n=r.a
n.d=p
n.e=o
m=n.c
if(m!=null)m.m()
n.c=null;++n.f
n.au()
j=j.a
j=j==null?null:j.aoN(A.cH(0,r.c.gEK(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.e42().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.m(),$async$$0)
case 10:j=j.a
u=j==null?null:j.aoN(A.cH(0,r.c.gEK(),0,0,0))
w=1
break
case 9:n.b2l(q)
j=j.a
u=j==null?null:j.aoN(A.cH(0,r.c.gEK(),0,0,0))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+43}
B.bBP.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.au()
this.a.a=new B.JW(d,e,A.cH(0,this.c.gEK(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1216}
B.bBO.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.SM()
return null},
$S:0}
B.e1q.prototype={
$1(d){return this.b_V(d)},
b_V(d){var w=0,v=A.m(x.ev),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=J
s=D.el
w=3
return A.b($.oK().eB(0,d),$async$$1)
case 3:u=t.ng(s.gcS(f))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1217}
B.bC3.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Mi(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+44}
B.e1z.prototype={
$1(d){if($.dPe.a!==0){A.HF().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.HF().$1("pdfrx: Context menu event allowed.")},
$S:15}
B.bCJ.prototype={
$0(){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.e7o==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.e7o=k==null?null:k.content}j=b.G
i=B.e7m("pdfium_worker.js")
h=B.e7m("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bP(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.e7m("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bL(new A.b0($.bc,x.j_),x.jk)
j=x.gX.c
n=A.GW(p,"load",new B.bCH(o),!1,j)
m=A.GW(p,"error",new B.bCI(o),!1,j)
t=4
w=7
return A.b(o.a,$async$$0)
case 7:r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
l=A.a2(a0)
j=A.aX("Failed to load pdfium_client.js from "+A.n(A.b_(p,"src"))+": "+A.n(l))
throw A.y(j)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=8
return A.b(J.a5F(n),$async$$0)
case 8:w=9
return A.b(J.a5F(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.K(x.X,x.z)
j.n(0,"withCredentials",!1)
w=10
return A.b(B.A1("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
B.bCH.prototype={
$1(d){return this.a.e4(0)},
$S:8}
B.bCI.prototype={
$1(d){return this.a.it(d)},
$S:8}
B.bCK.prototype={
$1(d){return B.A1("loadDocumentFromUrl",A.a6(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:551}
B.bCL.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.bCM.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:149}
B.bCN.prototype={
$1(d){var w,v,u,t=this,s=A.K(x.X,x.z)
J.bp(s,"url",t.b.q(0))
J.bp(s,"password",d)
J.bp(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bp(s,"progressCallbackId",u.a)
J.bp(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bp(s,w,v)
J.bp(s,"withCredentials",t.f)
return B.A1("loadDocumentFromUrl",s)},
$S:551}
B.cBH.prototype={
$0(){return B.A1("loadOutline",this.a.gTV())},
$S:260}
B.cBI.prototype={
$1(d){return B.eox(d)},
$S:z+12}
B.cBA.prototype={
$1(d){return B.eox(d)},
$S:z+12}
B.cBM.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.i(function(a8,a9){if(a8===1)return A.j(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.e()
g=B.eS6(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QC()
if(s.c)A.az(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.x9(r)
if(!q.gnv())A.az(q.nj())
q.lU(r)}w=1
break}h=q.Q
f=D.c.i4(g,C.aNm)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].gj8())e.push(d)
w=5
return A.b(q.a4Y(new B.cBJ(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.R(a0)
a1=B.e8V(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a3(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.J)(a1),++a4){a5=a1[a4]
a6=a5.gc5()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aME(a3,!1)
q.XL(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.W(h,new B.cBK(),A.a3(h).i("W<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.b0($.bc,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cG(q.Q,new B.cBL()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QC()
if(s.c)A.az(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.x9(r)
if(!q.gnv())A.az(q.nj())
q.lU(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:29}
B.cBJ.prototype={
$0(){var w=this,v=A.ca(w.a.gTV(),x.X,x.z)
v.n(0,"firstPageIndex",w.b)
v.n(0,"loadedPageIndices",w.c)
v.n(0,"pageIndices",w.d)
v.n(0,"loadUnitDuration",D.m.ag(w.e.a,1000))
return B.A1("loadPagesProgressively",v)},
$S:260}
B.cBK.prototype={
$1(d){return d.gj8()},
$S:z+4}
B.cBL.prototype={
$1(d){return d.gj8()},
$S:z+4}
B.cBG.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].gj8())this.c.push(d)},
$S:27}
B.cBE.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:f=t.a
if(f.d){w=1
break}s=f.Q
s===$&&A.e()
r=t.b
if(r)for(q=t.c,p=q.length,o=s.length,n=0;n<p;++n){m=q[n]
if(m<1||m>o)throw A.y(A.hK(m,"pageNumbers","Page number is outside the document"))}q=t.c
if(q==null)l=null
else{p=A.a3(q)
o=p.i("eU<1,p>")
o=A.cs(new A.eU(new A.W(q,new B.cBB(r,s),p.i("W<1>")),new B.cBC(),o),o.i("L.E"))
l=A.I(o,A.M(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a4Y(new B.cBD(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.R(k)
j=B.e8V(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a3(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.J)(j),++n){h=j[n]
g=h.gc5()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aME(i,!r)
f.XL(q.h(k,"missingFonts"))
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:29}
B.cBB.prototype={
$1(d){return!this.a||!this.b[d-1].gj8()},
$S:35}
B.cBC.prototype={
$1(d){return d-1},
$S:68}
B.cBD.prototype={
$0(){var w=this.a,v=A.ca(w.gTV(),x.X,x.z),u=this.b
if(u!=null)v.n(0,"pageIndices",u)
w=w.Q
w===$&&A.e()
v.n(0,"currentPagesCount",w.length)
return B.A1("reloadPages",v)},
$S:260}
B.cBF.prototype={
$0(){var w,v=new A.r7(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.e()
if(!(r<w.length))break
u.push(new A.b1(w[r],r,s));++r}v.U_(v,u)
return v},
$S:z+47}
B.cBN.prototype={
$1(d){var w=J.R(d),v=D.k.aa(A.i2(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.k.aa(A.i2(w.h(d,"rotation"))),r=A.jb(w.h(d,"isLoaded")),q=A.i2(w.h(d,"bbLeft"))
w=A.i2(w.h(d,"bbBottom"))
return new B.MR(this.a,v+1,u,t,C.cwE[s],r===!0,q,w)},
$S:z+48}
B.cC2.prototype={
$0(){var w=this.a,v=A.ca(w.a.gTV(),x.X,x.z)
v.n(0,"pageIndex",w.c-1)
return B.A1("loadText",v)},
$S:260}
B.cC3.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.R(d)
v=this.a
u=v.w
v=v.x
return new B.jp(A.fq(w.h(d,0))-u,A.fq(w.h(d,1))-v,A.fq(w.h(d,2))-u,A.fq(w.h(d,3))-v)},
$S:z+49}
B.cC4.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.ca(s.gTV(),x.X,x.z)
J.bp(r,"renderId",v.c)
w=v.a
J.bp(r,"priority",w.e.a)
J.bp(r,"pageIndex",t.c-1)
J.bp(r,"x",v.d)
J.bp(r,"y",v.e)
J.bp(r,"width",w.a)
J.bp(r,"height",w.b)
J.bp(r,"fullWidth",w.c)
J.bp(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bp(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bp(r,"toneCurve",new Uint16Array(A.jc(w.a)))
w=v.x
J.bp(r,"preserveVectorArtwork",(w&262144)!==0)
J.bp(r,"invert",t)
J.bp(r,"rotation",0)
J.bp(r,"annotationRenderingMode",v.z.a)
J.bp(r,"flags",w)
J.bp(r,u,J.v(s.b,u))
return B.dSf("renderPage","imageBitmap",r,x.bp)},
$S:1220}
B.cC5.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1527}
B.dRN.prototype={
$1(d){return A.fq(d)},
$S:454}
B.bsy.prototype={
$0(){},
$S:0}
B.bAF.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bz(u,A.M(u).i("bz<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.e()
if(u!=null)new B.bAG(v,this.b,w).$1(u)
D.c.el(w)
return A.fY(w,x.S)},
$S:1222}
B.bAG.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.iT(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
q=u[r].h6(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+5}
B.bAD.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:226}
B.bAE.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!p.$1(d.a))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
if(p.$1(u[r]))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bAC.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!d.a.k(0,p))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
if(u[r].k(0,p))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bAH.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:552}
B.bAI.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.c,n=p.a
if(o.$1(d.a)>n.b)return
w=d.d
if(w!=null)for(v=w.length,u=p.b.a,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=o.$1(u[s])
q=n.b
if(!(r<q))if(r===q){q=n.a
q=q==null||s<q}else q=!1
else q=!0
if(q){n.a=s
n.b=r}}else{n=d.b
n.toString
v=d.c
v.toString
if(o.$1(n.a)<=o.$1(v.a)){p.$1(n)
p.$1(v)}else{p.$1(v)
p.$1(n)}}},
$S:z+5}
B.bAB.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbr(),t=v[e].gbr()
v=this.b
w=v?u.a:u.b
return D.k.ac(w,v?t.a:t.b)},
$S:44}
B.bAK.prototype={
$1(d){return new A.b1(d.gc5(),d,x.p4)},
$S:z+55}
B.bAL.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+56}
B.bAM.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+57}
B.e1c.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:68}
B.e1f.prototype={
$2(d,e){var w=null,v=A.a([C.fmO,A.bB(w,w,w,w,w,w,w,w,w,D.bu," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bB(w,w,w,w,w,w,w,w,w,D.ts,u.q(0)))
u=A.Cl(A.pD(),w,-1,-1,w)
u.af=new B.e1e()
v.push(A.bB(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return BD.e7J(A.eO(A.bB(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.ecK,w))},
$S:z+58}
B.e1e.prototype={
$0(){B.eca("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cCd.prototype={
$1(d){var w=A.aB9(d,!0,!1)
if(w==null)return this.a.a.f
return new A.q4(new B.cCc(this.a),null,w,null)},
$S:23}
B.cCc.prototype={
$2(d,e){return this.a.a.f},
$S:54}
B.cCe.prototype={
$2(d,e){var w,v,u,t=e instanceof A.wp
if(t||e instanceof A.Bt){w=this.a
v=w.a
u=e.b
if(v.cco(v.e,u,t)){w.d.E(0,u)
return D.pv}}else if(e instanceof A.Jr)if(this.a.d.H(0,e.b))return D.pv
return D.pw},
$S:376}
B.c_k.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c5K(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:149}
B.c_j.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:154}
B.c_l.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=p.b,n=o.a,m=!0
if(e<n){w=p.a
v=w.a
if(!(g>v))if(g===v){m=w.b
m=m!=null&&e>=m}else m=!1}if(m)return
if(d>=o.d){p.c.$2(e,Math.min(e+f,n))
return}u=D.m.ag(f,2)
t=d*2
s=t+1
o=p.d
r=o.$1(t)
q=o.$1(s)
o=e+u
if(r<=q){p.$4(t,e,u,r)
p.$4(s,o,u,q)}else{p.$4(s,o,u,q)
p.$4(t,e,u,r)}},
$S:1225}
B.c_i.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+60}
B.bCv.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+61}
B.dMC.prototype={
$1(d){return this.b_K(d)},
b_K(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gaC()
if(!(s instanceof A.ax)){w=1
break}r=A.e_(s.bW(0,null),D.G)
q=s.gO(0)
p=s.gO(0)
o=A.wQ(r,A.e_(s.bW(0,null),new A.x(q.a,p.b)))
w=!J.D(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.aa1(o))
w=5
return A.b(x.p8.b(r)?r:A.dp(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dMB())
case 4:case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:553}
B.dMB.prototype={
$0(){},
$S:0}
B.bCa.prototype={
$1(d){return this.a.a+d},
$S:68}
B.bOg.prototype={
$2(d,e){return this.a?d:e},
$S:96}
B.bOh.prototype={
$2(d,e){return this.a?e:d},
$S:96}
B.bBU.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.au()},
$S:0}
B.cCb.prototype={
$0(){return this.a.biU(this.b)},
$S:0}
B.cC6.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.au()},
$S:39}
B.cC8.prototype={
$1(d){return this.b_x(d)},
b_x(b1){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.z8()
$.Al()
j.hc(0)
b0.cy=!0
i=b1.Q
i===$&&A.e()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.xe(h,null,Q.rE,A.M(b0).i("xe<zT.T>"))
b0.w=A.db(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a9(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.au()
w=1
break}g=b0.aI7(b1.Q),i=b0.id,f=A.M(b0).i("o<zT.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc5()
b0.as=g.gc5()
if(a9!==b0.f){w=1
break}if(g.gj8())i.E(0,g.gc5())
p=null
w=6
return A.b(b0.aal(g.gc5()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gc5())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eVg(p,a1,!0)
a4=new A.vz(a4)
t=9
case 12:w=14
return A.b(a4.t(),$async$$1)
case 14:if(!b3){w=13
break}m=a4.gC(0)
if(a9!==b0.f){r=[1]
w=10
break}l=d
if(l!=null){a5=b0.r.b
a5=a5==null?null:a5.b
if(a5==null)a5=0
a5=a5+J.aq(o)>=l}else a5=!1
if(a5){n=!0
w=13
break}J.be(o,m)
w=D.m.a3(J.aq(o),128)===0?15:16
break
case 15:w=17
return A.b(A.fO(D.a_,null,a0),$async$$1)
case 17:if(a9!==b0.f){r=[1]
w=10
break}case 16:w=12
break
case 13:r.push(11)
w=10
break
case 9:r=[2]
case 10:t=2
w=18
return A.b(a4.V(0),$async$$1)
case 18:w=r.pop()
break
case 11:case 8:if(a9!==b0.f){w=1
break}a6=g.gc5()-1
if(J.aq(o)!==0){a7=b0.r.aHC(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.aq(o)
a4=b0.r
a5=a4.a
b0.r=new B.xe(a5,a4.aiU(a4.b,0,a5,a6,o),Q.rE,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bt(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc5()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gEK()>=a2}else a4=a5
else a4=a5
if(a4){b0.au()
a4=j.b
j.a=a4==null?$.adc.$0():a4}if(a9!==b0.f){w=1
break}if(J.aq(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xJ(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aI7(b1.Q)
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:z+63}
B.cC7.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wH)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.e()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bz(v,A.M(v).i("bz<1>")).aN(0,u.ge_(u))
v=u}else v=!0
if(v)w.aL8()},
$S:z+7}
B.cCa.prototype={
$1(d){return this.b_y(d)},
b_y(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.b
n=t.a
if(o!==n.f){u=null
w=1
break}s=d.Q
s===$&&A.e()
r=t.c
q=s[r-1]
w=q.gj8()?3:5
break
case 3:f=q
w=4
break
case 5:w=6
return A.b(B.aFf(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.ek1(d).eB(0,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+65}
B.cC9.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.cEj.prototype={
$1(d){var w=this.a
w.c=!1
w.f7(0)},
$S:5}
B.bCw.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eSv(w)
return w==null?C.Sk:w},
$S:z+66}
B.cBS.prototype={
$1(d){return d.b.gaqr()},
$S:z+67}
B.cBT.prototype={
$1(d){return d.a},
$S:z+68}
B.cBU.prototype={
$1(d){return d.b.gaqr()},
$S:z+69}
B.cBV.prototype={
$1(d){return d.a},
$S:z+70}
B.cBQ.prototype={
$0(){return A.a([],x.nN)},
$S:z+71}
B.cBW.prototype={
$1(d){return d>this.a},
$S:35}
B.cC1.prototype={
$2(d,e){return d==null||!e.gj8()||d.d===A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gmk().a},
$S:z+72}
B.cC0.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.e()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:35}
B.cBR.prototype={
$1(d){return d.d===this.a},
$S:z+73}
B.cBX.prototype={
$2(d,e){var w=this.a
return J.qM(w.$1(e),w.$1(d))},
$S:44}
B.cC_.prototype={
$1(d){var w=D.m.aa(d.c*d.d*4)
return w},
$S:1227}
B.cBY.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+74}
B.cBZ.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cCt.prototype={
$1(d){this.a.a.toString
return null},
$S:531}
B.cCw.prototype={
$1(d){var w=d.gjd()
return B.eoz(this.a,new A.x(-w.a,-w.b),!0)},
$S:554}
B.cCr.prototype={
$1(d){var w=this.a
w.a.toString
B.eSi(w,d)
w.eU=w.eI!=null&&d.c>0
w.amn()
w.a.toString
return null},
$S:1229}
B.cCs.prototype={
$1(d){var w,v,u,t=this.a
t.akq()
if(!t.eU){w=t.gem().a.a[0]
v=t.at
v===$&&A.e()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eI=null
if(t.as!=null){w=t.gem()
v=w.a
u=t.as
u.toString
t.eH=B.BT(v,u,0)
t.dg=w.a.a[0]
B.eSj(t)}w=t.aEs()
if((w==null?null:w.gd7())!==!0)t.a3R()
t.a.toString
return null},
$S:530}
B.cCu.prototype={
$3(d,e,f){return B.eSf(this.a,d,e,f)},
$S:z+115}
B.cCl.prototype={
$1(d){return d.dF(0,-this.a.a.f.x2,0,1)},
$S:192}
B.cCm.prototype={
$1(d){return d.dF(0,this.a.a.f.x2,0,1)},
$S:192}
B.cCn.prototype={
$1(d){return d.dF(this.a.a.f.x2,0,0,1)},
$S:192}
B.cCo.prototype={
$1(d){return d.dF(-this.a.a.f.x2,0,0,1)},
$S:192}
B.cCq.prototype={
$1(d){var w,v=$.hs.dg$
v===$&&A.e()
v=v.a
w=A.M(v).i("bs<2>")
if(new A.bs(v,w).k(0,D.kY)||new A.bs(v,w).k(0,D.lE))this.a.a.toString
return!1},
$S:554}
B.cCx.prototype={
$1(d){return B.eSh(this.a,d)},
$S:1231}
B.cCv.prototype={
$1(d){return B.eSg(this.a,d)},
$S:1232}
B.cCh.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.gem()
w=this.a.a
v=w.b
w=w.a
u.cl(0,v.a8(0,w.gB(w)))},
$S:0}
B.cCf.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cCg(d,s),q=t.c,p=q.a
p.toString
q.a=r.$2(p,t.d)
p=t.e
if(p!=null)v=p.$0()
else{p=q.b
p.toString
u=t.f
u=u==null?null:u+1
v=r.$2(p,u)}w=v
if(w==null){s=s.f
s===$&&A.e()
s.aR(0)
return}q.b=B.zU(s,w,t.r,!0)
s=s.gem()
q=t.a.a
p=q.b
q=q.a
s.cl(0,p.a8(0,q.gB(q)))},
$S:z+77}
B.cCg.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.x(u.a,u.b).an(0,new A.x(v.a,v.b))
v=new A.d7(new Float64Array(16))
v.c_(d)
v.dF(-w.a,-w.b,0,1)
return v},
$S:1233}
B.cCi.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.e9_(v,B.eSa(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.afJ(t,u.a,w)},
$S:1234}
B.c6p.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.cD_.prototype={
$2(d,e){return B.eSx(this.a,d,e)},
$S:310}
B.cCZ.prototype={
$0(){var w,v=this.a,u=v.gkO().a,t=!0
if(!v.k4)if(!v.id.a){if(!v.k1.a){w=v.k3
w===$&&A.e()
w=u!==w}else w=t
t=w}v.k3=u
v.k4=!1
v.id.a=!1
v.k1.a=!1
if(t){w=v.c!=null
if(w)v.a.toString}else w=!1
if(w)B.kd(v,!1)
return null},
$S:0}
B.cCG.prototype={
$1(d){return d+1},
$S:68}
B.cCH.prototype={
$2(d,e){var w=this.a.x.a[e-1].h6(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1236}
B.cCI.prototype={
$1(d){return d+1},
$S:68}
B.cCQ.prototype={
$1(d){var w=d.gbr().an(0,this.a.gbr()),v=this.b.mO
return w.a*v.a+w.b*v.b>0},
$S:226}
B.cCR.prototype={
$1(d){var w=d.h6(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:552}
B.cCF.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.iT(t)
if(s!==e.iT(t))return s?-1:1
if(s){w=this.b
v=J.qM(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.k.ac(B.eoE(d,t),B.eoE(e,t))},
$S:1237}
B.cCJ.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+78}
B.cCK.prototype={
$1(d){return!this.a.k(0,d)},
$S:35}
B.cCL.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gdj(e)>w||e.gbf(e)>w)return Math.min(w/e.gdj(e),w/e.gbf(e))
return g},
$S:z+11}
B.cCM.prototype={
$0(){if(this.a.b.k(0,this.b))B.kd(this.c,!1)},
$S:0}
B.cCN.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+79}
B.cCO.prototype={
$1(d){return this.a.b.k(0,d.a.gc5())},
$S:z+80}
B.cCP.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbr().an(0,w[this.b.gc5()-1].gbr()).gpV()},
$S:154}
B.cCE.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:42}
B.cCC.prototype={
$0(){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=t.a
if(k.$0()){s=t.c.Q
s===$&&A.e()
s=t.b>s.length}else s=!0
if(s){u=null
w=1
break}s=t.d
r=t.b
q=s.h_(0,r)
if(q!=null){k=t.e
if(k!=null)k.$0()
u=q
w=1
break}p=t.c
o=p.Q
o===$&&A.e()
n=r-1
m=o[n]
if(!m.gj8()){u=null
w=1
break}w=3
return A.b(s.eB(0,m),$async$$0)
case 3:l=e
if(k.$0()){k=p.Q
k=r>k.length||m!==k[n]}else k=!0
if(k){u=null
w=1
break}k=t.e
if(k!=null)k.$0()
u=l
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+81}
B.cCD.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bq()
if(u==null?t==null:u===t)w.H(0,v)},
$S:12}
B.cCW.prototype={
$1(d){return B.eSw(this.a,d)},
$S:556}
B.cCX.prototype={
$1$relayout(d){return B.kd(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1239}
B.cCV.prototype={
$0(){var w,v,u,t=this
t.a.k4=!0
if(t.b){w=t.c.e
v=t.d
u=t.e
if(w.h(0,v)===u)w.H(0,v)
w=u}else{w=t.c.c
v=t.d
u=t.e
if(w.h(0,v)===u)w.H(0,v)
w=u}w.m()},
$S:0}
B.cCS.prototype={
$0(){var w=this
return B.aVm(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cCy.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$$0=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=q.b
if(b0.c!=null){b0.a.toString
f=q.c.a}else f=!0
if(f){if(q.d!=null){b0.q_===$&&A.e()
q.e.gc5()}w=1
break}f=q.f
e=f.c
d=q.e
p=e.h(0,d.gc5())
if(p!=null&&!p.e&&p.b===q.a.c){w=1
break}a0=q.a
o=D.k.aa(Math.max(1,D.k.aa(a0.a))*Math.max(1,D.k.aa(a0.b))*12)
a1=q.r
a2=a1===C.Hq
if(a2){a3=b0.gkO().ach(!0)
a4=p
if(a4==null)a4=null
else{a4=a4.c
a4=a4==null?null:a4.e}n=a3+(a4==null?0:a4)
m=o<=n?1:Math.sqrt(n/(a0.a*a0.b*12))
if(m<1)a3=m<0.5||b0.gkO().e>0
else a3=!1
if(a3){f.a=!0
w=1
break}a3=!1
if(m<1)if(p!=null)if(!p.e){a3=p.b
a4=a0.c
a3=a3<=a4&&a4*m<p.b*1.1}if(a3){f.a=!0
w=1
break}if(m<1){a5=a0.a*m
a0.a=a5
a6=a0.b*m
a0.b=a6
a0.c=a0.c*m
o=D.k.aa(Math.max(1,D.k.aa(a5))*Math.max(1,D.k.aa(a6))*12)}if(o>b0.gkO().ach(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.chs(!1)}}}a3=b0.gkO()
a4=o
l=a3.aZs(a4,f.b.k(0,d.gc5())&&b0.gkO().e<=b0.gkO().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gakf()
b0.a.toString
a7=q.c
w=7
return A.b(B.Zq(d,C.vT,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.e93(b0,f.x,d.gc5(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.q_===$&&A.e()
d.gc5()
A.n(j)
e.gA1()}r=[1]
w=5
break}i=new B.qE(k,a0.c,A.n(d.gdj(d))+"x"+A.n(d.gbf(d))+"/"+d.gmk().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.m()
r=[1]
w=5
break}if(!B.eoH(b0,f,d.gc5(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc5())
if(a1!=null)a1.m()
e.n(0,d.gc5(),i)
e=f.x.H(0,d.gc5())
if(e!=null)e.m()
if(f===b0.id)b0.aBa()
e=q.d
if(e!=null){h=0-q.x
b0.q_===$&&A.e()
d.gc5()
D.k.a6(a0.a)
D.k.a6(a0.b)
e.gA1()
if(h>0)D.k.aZ(h/1024,0)}B.kd(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a2(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.e93(b0,f.x,d.gc5(),q.w,x.i)
f=q.d
if(f!=null){b0.q_===$&&A.e()
d.gc5()
f.gA1()
A.n(g)}r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
b0=k
if(b0!=null)b0.m()
l.m()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.cCU.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+82}
B.cCT.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gc5())
j=q.c
i=j.bq()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a3k(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.cCz(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gc5())
o=j.bq()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.H(0,l.gc5())
if(o!=null)o.m()
i.n(0,l.gc5(),p)
i=n.y.H(0,l.gc5())
if(i!=null)i.m()
if(n===k.id)k.aBa()
B.kd(k,!1)}else{k=p
if(k!=null)k.m()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gc5())
j=j.bq()
if(k==null?j==null:k===j){m.H(0,l.gc5())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDY().f7(0)}}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.cCA.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a3k(u,v.b))if(!v.c.a){t=v.d
w=t.gc5()
u=u.x.a
u=w<=u.length&&u[t.gc5()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:42}
B.cCB.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.e93(u,v.c.y,v.d.gc5(),v.e,x.ay)},
$S:0}
B.cD0.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.kd(w,!1)
return null},
$S:0}
B.cEe.prototype={
$1(d){return B.eSL(this.a,d)},
$S:56}
B.cEf.prototype={
$1(d){var w=this.a
B.eoO(w,B.MS(w,d.a))
w.b2=w.bp
return null},
$S:31}
B.cEd.prototype={
$1(d){var w=this.a
B.eoO(w,B.MS(w,d.a))
w.az=C.l9
w.aG=!1
B.kd(w,!1)
return null},
$S:38}
B.cDL.prototype={
$0(){return B.MT(this.a,!0)},
$S:0}
B.cE3.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eSO(w)
w.gWk()
return v.$2(this.b,new B.acJ(!0,d,e,w))},
$S:z+83}
B.cE2.prototype={
$0(){var w=this.b,v=this.a.$3(w.aXb(this.c,w.bm),null,w.b7)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1240}
B.cE4.prototype={
$1(d){var w=d instanceof A.dA||d instanceof A.bM
return w},
$S:1241}
B.cE5.prototype={
$3$margin(d,e,f){var w,v,u,t,s
if(e==null)return d
w=d.a
v=d.b
u=e.a
t=this.a
s=t.a
if(w+u+f>s)w=s-u-f
if(w<f)w=f
u=e.b
t=t.b
if(v+u+f>t)v=t-u-f
return new A.x(w,v<f?f:v)},
$2(d,e){return this.$3$margin(d,e,8)},
$S:1242}
B.cDM.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.el()
v=A.el()
u=e.gbr()
t=f==null
s=e.b
s=t?s:Math.min(s,f.b)
r=e.d
r=t?r:Math.max(r,f.d)
q=e.a
q=t?q:Math.min(q,f.a)
p=e.c
p=t?p:Math.max(p,f.c)
switch(g.b.a){case 0:case 1:case 3:t=d.a
w.b=u.a-t/2+i
if(w.bq()<i)w.b=i
else{o=n.a.a
if(w.bq()+t+i>o)w.b=o-t-i}t=d.b
o=k==null?i:k
v.b=s-t-o
if(v.bq()<i)v.b=r+(j==null?i:j)
break
case 2:if(g.c===C.vU){w.b=p+i
t=w.bq()
o=d.a
if(t+o+i>n.a.a)w.b=q-o-i}else{w.b=q-d.a-i
if(w.bq()<i)w.b=p+i}t=d.b
v.b=u.b-t/2
if(v.bq()<i)v.b=i
else{o=n.a.b
if(v.bq()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.x(w.bq(),v.bq()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+84}
B.cDN.prototype={
$1(d){var w=this.a
w.mb=d.acv(this.b)
B.kd(w,!1)},
$S:z+3}
B.cDO.prototype={
$1(d){var w=this.a
w.A9=d.acv(this.b)
B.kd(w,!1)},
$S:z+3}
B.cDY.prototype={
$1(d){var w=this.a
w.hP=C.hN
B.kd(w,!1)
return null},
$S:67}
B.cDZ.prototype={
$1(d){var w=this.a
w.hP=C.l9
B.kd(w,!1)
return null},
$S:55}
B.cE_.prototype={
$1(d){var w=this.a
w.hP=C.hN
B.kd(w,!1)
return null},
$S:180}
B.cDW.prototype={
$1(d){return B.eoL(this.a,C.hN,d)},
$S:56}
B.cDX.prototype={
$1(d){return B.eoM(this.a,C.hN,d)},
$S:31}
B.cDV.prototype={
$1(d){return B.eoK(this.a,C.hN,d)},
$S:38}
B.cDP.prototype={
$1(d){var w=this.a
w.hZ=d.acv(this.b)
B.kd(w,!1)},
$S:z+3}
B.cDS.prototype={
$1(d){var w=this.a
w.hP=C.i3
B.kd(w,!1)
return null},
$S:67}
B.cDT.prototype={
$1(d){var w=this.a
w.hP=C.l9
B.kd(w,!1)
return null},
$S:55}
B.cDU.prototype={
$1(d){var w=this.a
w.hP=C.i3
B.kd(w,!1)
return null},
$S:180}
B.cDQ.prototype={
$1(d){return B.eoL(this.a,C.i3,d)},
$S:56}
B.cDR.prototype={
$1(d){return B.eoM(this.a,C.i3,d)},
$S:31}
B.cE1.prototype={
$1(d){return B.eoK(this.a,C.i3,d)},
$S:38}
B.cE0.prototype={
$1(d){var w=this.a
w.jM=d.acv(this.b)
B.kd(w,!1)},
$S:z+3}
B.cEh.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zQ?w.c-w.a:w.d-w.b
return v*this.a.gem().a.a[0]<72},
$S:z+86}
B.cDG.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.EJ(this.b,D.D,4,!0)
$.as()
w=A.aD()
w.r=v.b.gB(0)
w.b=D.ay
d.b6(this.b,w)},
$S:310}
B.cDH.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:556}
B.cE9.prototype={
$3(d,e,f){return B.eSH(this.a,d,e,f)},
$S:z+87}
B.cEc.prototype={
$3(d,e,f){return B.eSK(this.a,d,e,f)},
$S:z+88}
B.cDJ.prototype={
$2(d,e){var w=null
return A.kC(A.cF(w,w,w,new B.a2h(new B.cDI(this.a,this.b,d),w,w),new A.al(e.b,e.d)),D.a1,w)},
$S:1243}
B.cDI.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bF(s.save())
d.b0(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.eoG(u,d,u.k1,null,!0,D.r9,262144,t*A.ae(this.c,null,x.w).w.b,w)
s.restore()},
$S:310}
B.cEa.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.q(30),r=A.a([new A.bu(2,D.am,BC.Cv,D.G,8)],x.V)
return A.u(w,A.dR(A.q(30),new A.aa(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.r(w,w,w,s,r,w,D.l),w,w,w,w,w,w,w,w)},
$S:z+89}
B.cE8.prototype={
$2(d,e){return B.eSG(this.a,d,e)},
$S:z+90}
B.cDE.prototype={
$0(){return this.a.f.a7K()},
$S:0}
B.cDF.prototype={
$0(){return this.a.f.Gp()},
$S:0}
B.cEb.prototype={
$0(){var w=this.a
B.aVq(w)
B.MT(w,!0)
return null},
$S:0}
B.cEg.prototype={
$1(d){return B.eSN(this.a,d)},
$S:5}
B.cE7.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.k.K((w-d)/w,0,1)
if(d>e-w)return 600*D.k.K((d-e+w)/w,0,1)
return 0},
$S:96}
B.cE6.prototype={
$1(d){var w=this.a,v=this.b.gem().a.a[0]
return d.dF(-w.a/v,-w.b/v,0,1)},
$S:192}
B.cEi.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.au()},
$S:12}
B.bC6.prototype={
$1(d){return this.a.a[d-1]},
$S:557}
B.bC7.prototype={
$2(d,e){return d.jH(e)},
$S:1245}
B.cDd.prototype={
$0(){},
$S:0}
B.cDe.prototype={
$0(){},
$S:0}
B.cD9.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:42}
B.cD5.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.e()
w=d<=w.length}else w=!1
return w},
$S:35}
B.cD6.prototype={
$1(d){var w=this.a.Q
w===$&&A.e()
return!w[d-1].gj8()},
$S:35}
B.cD7.prototype={
$3(d,e,f){if(this.a.$0()){A.HF().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gA1()+" ms")
return!0}return!1},
$S:z+91}
B.cD8.prototype={
$1(d){return d.gj8()},
$S:z+4}
B.cDc.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.cDf.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:35}
B.cDb.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.b
if(q.c==null){w=1
break}s=t.a.a
if(s&&t.c==q.w){q=q.a
s=q.f.ok
if(s!=null)s.$2(q.c,!0)}else{r=!1
if(!s)if(t.d===q.cy){s=t.c
s=s!=null?s===q.w:q.a.c.b.u(0,t.e)}else s=r
else s=r
if(s){q=q.a
s=q.f.ok
if(s!=null)s.$2(q.c,!1)}}case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:29}
B.cDA.prototype={
$1(d){var w=this.a
if(d)$.dPe.E(0,w)
else $.dPe.H(0,w)
return null},
$S:7}
B.cDB.prototype={
$2(d,e){var w=this.a
w.cZ=d
return A.d8(new B.cDz(w))},
$S:1246}
B.cDz.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.al(a2.b,a2.d)
d.a.toString
v=$.z2.gtG().a
v=v
d.bXd(w)
if(d.x==null)return D.ba
d.a.toString
u=d.gem()
t=d.a
t.toString
s=B.eSq(d)
r=d.at
r===$&&A.e()
t=t.f
q=B.eSl(d)
p=B.eSm(d)
o=B.eSn(d)
n=B.eSr(d)
m=B.eSk(d)
l=B.eSp(d)
if(A.cr()!==D.e8)if(A.cr()!==D.fE)A.cr()
k=d.aNn(2,e)
j=d.aNo(2,e)
d.gWk()
i=B.aVr(d)?e:B.eST(d)
h=B.aVr(d)?e:B.eSU(d)
g=B.aVr(d)?e:B.eSS(d)
f=A.dZ([D.h_,D.h0],x.hm)
d.a.toString
f.E(0,D.jO)
i=A.kH(A.cb(e,A.cF(e,e,e,new B.a2h(B.eSD(d),B.eSB(d),e),d.x.b),D.qS,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.at),D.Iu,D.ii,e,e,e,e,!0)
j=A.a([new A.eL(v,new B.aaI(t.f,C.b9z,e,s,A.cb(D.bs,A.cb(D.ij,i,D.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,new B.cDr(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,BE.au5,!1,D.at),D.E,!1,e,e,new B.cDs(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.cDt(d),e,e,e,new B.cDu(d),e,e,e,e,e,e,e,e,!1,D.at),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.ep(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bk3(a1))
if(d.ch)d.gHt().a.a.toString
if(d.ch)D.c.v(j,d.bk2(a1))
if(d.ch)d.gHt().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eSM(d,a1,w,a0!==!1))
return A.q5(D.ii,new B.aVg(d.by,new A.aK(D.Q,e,D.X,D.u,j,e),e),e,e,new B.cDv(d),new B.cDw(d),new B.cDx(d),e,e,new B.cDy(d))},
$S:311}
B.cDv.prototype={
$1(d){return this.a.a3Q(d,d.gen(),d.gdM(d))},
$S:74}
B.cDx.prototype={
$1(d){return this.a.a3Q(d,d.gen(),d.gdM(d))},
$S:237}
B.cDy.prototype={
$1(d){return this.a.a3Q(d,d.gen(),d.gdM(d))},
$S:133}
B.cDw.prototype={
$1(d){return this.a.a3Q(d,d.gen(),d.gdM(d))},
$S:180}
B.cDu.prototype={
$1(d){return this.a.a2d(d.a,C.duR)},
$S:59}
B.cDs.prototype={
$1(d){return this.a.a2d(d.a,C.duS)},
$S:50}
B.cDt.prototype={
$1(d){return this.a.a2d(d.a,C.duU)},
$S:59}
B.cDr.prototype={
$1(d){return this.a.a2d(d.a,C.duT)},
$S:229}
B.cDj.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.cDk.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.S=t.bPq()
t.akR()
w=t.bc
w.toString
v=t.at
v===$&&A.e()
t.go=w.atF(v)
v=t.bn
if(v!=null){t.as.toString
w=t.at
t.ax.toString
t.x.toString
t.w.toString
u=v.a
u.toString
v=D.k.K(w.c,w.a,v.b)
u=u.a
u.toString
B.cCp(u,D.G,v,D.a_)}t.ZT(this.b,Math.max(t.at.a,t.gem().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.H7(t,null,D.a_,w)},
$S:0}
B.cDl.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmU())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.cDm.prototype={
$0(){var w=this,v=w.a,u=v.bn
if(u!=null)u.aXk(w.e,v.gem().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cP==null)v.aA9(w.e)},
$S:0}
B.cDn.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmU())!==!0}if(u)return
u=v.bn
if(u!=null)u.aXk(w.f,v.gem().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.aA9(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmU())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.cDi.prototype={
$0(){var w=this.a
w.bQ=!1
if(w.d4)B.eoA(w)
B.kd(w,!1)},
$S:0}
B.cDh.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.cD2.prototype={
$1(d){return d.b>=1},
$S:1248}
B.cD3.prototype={
$1(d){return d.a},
$S:1249}
B.cD4.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1250}
B.cDg.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.cDa.prototype={
$0(){return B.kd(this.a,!1)},
$S:0}
B.cDo.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.e()
if(v.a.a<=u.length){u=d.b
v=new A.bz(u,A.M(u).i("bz<1>")).aN(0,new B.cDp(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+92}
B.cDp.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:35}
B.cDq.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.e()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:42}
B.cDC.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+93}
B.cDD.prototype={
$1(d){var w=this.a
return d.d.aSk(w.a,w.b,0)},
$S:z+94}
B.bBK.prototype={
$1(d){return 1-d},
$S:4}
B.bBL.prototype={
$1(d){return D.m.K(D.k.a6((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:68}
B.bBM.prototype={
$1(d){return d.c===this.a},
$S:z+95}
B.bBN.prototype={
$0(){return C.ao4},
$S:z+96}
B.bBY.prototype={
$1(d){return d instanceof B.wH&&d.b.W(0,this.a.gc5())},
$S:z+97}
B.bBX.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc5())
w.toString
return w},
$S:z+98}
B.bC1.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cW(0,d)},
$S:z+99}
B.bC2.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.j2(d,e)},
$S:33}
B.bBZ.prototype={
$1(d){if(d.gmX(d).gj8())this.a.$1(d.gmX(d))},
$S:z+100}
B.bC_.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.bC0.prototype={
$1(d){return this.a.$1(null)},
$S:165}
B.bCb.prototype={
$1(d){return!(d instanceof B.JX)},
$S:z+4}
B.bCh.prototype={
$0(){return B.e7k(this.a,!1)},
$S:z+102}
B.bCi.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc5()),r=w.c.bq()
if(s==null?r==null:s===r){u.H(0,t.gc5())
if(t.gj8()&&w.d.u(0,new A.X(!1,!1))){v.c.n(0,t.gc5(),d)
if(!v.e.W(0,t.gc5()))v.f.E(0,t.gc5())
v.r=v.r+B.ek0(d)
v.p(0)}}return d},
$S:z+103}
B.bCj.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc5()),t=this.c.bq()
if(u==null?t==null:u===t)w.H(0,v.gc5())
A.mn(d,e)},
$S:186}
B.bCe.prototype={
$1(d){return!this.a.e.W(0,d)},
$S:35}
B.bCf.prototype={
$2(d,e){return!this.a.e.W(0,d)},
$S:z+104}
B.bCg.prototype={
$2(d,e){return d+96+J.aq(e.e)*8},
$S:z+105}
B.bCd.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wH){w=d.a.Q
w===$&&A.e()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.cs(new A.bz(t,A.M(t).i("bz<1>")),x.S),s=u.d,t.v(0,new A.bz(s,A.M(s).i("bz<1>"))),t=A.ce(t,t.r,A.M(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Fi(r)}w.a=v
for(w=d.b,w=new A.ii(w,w.r,w.e),u=this.b;w.t();)u.Fi(w.d)}},
$S:z+7}
B.bCk.prototype={
$2(d,e){return d.b-e.b},
$S:z+106}
B.bCs.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mQ:C.Hr
else return C.zQ},
$S:z+107}
B.bCp.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.Hs
w=this.b
return this.a.$1(w[d].gbr().aTt(w[e-1].gbr()))},
$S:z+108}
B.bCm.prototype={
$6$isNewLine$isSpace(d,e,f,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d<e){w=g.a
v=w.a.length
if(a2){if(d>0&&e<g.b.length){u=g.b
t=u[d-1]
s=u[e]
q=d
for(;;){if(!(q<e)){r=!0
break}p=u[q]
if(p.c-p.a>0||p.b-p.d>0){r=!1
break}++q}o=r?0.25:1.5
switch(f.a){case 0:case 3:u=a0.b
n=a0.d
m=t.c
l=s.a
l=m<l?l:m
g.d.push(new B.jp(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.jp(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.jp(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.qj(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.jp(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.jp(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.jp(a0.a,u,a0.c,u))
break}w.qj(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.jp(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.jp(i,p.b,h,p.d))}break}w.qj(0,D.b.Z(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aXe(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+109}
B.bCn.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.eyw().hf(0,D.b.Z(this.b,d,e))
for(w=new A.nW(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+110}
B.bCo.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbr().aTt(w.gbr())},
$S:1251}
B.bCr.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.rF(new Float64Array(2))
l.auT(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.c_l(t)>1.5){s=v+1
o.push(new A.ann(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.rF(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.ann(l.$1(w),e,u))
return o},
$S:z+111}
B.bCq.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a3(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.Zv(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.Zv(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1252}
B.e0T.prototype={
$0(){return this.b_U(this.b)},
b_U(d){var w=0,v=A.m(d),u,t=this,s,r,q
var $async$$0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("a9<0>").b(s)?s:A.dp(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S(){return this.b.i("a9<0>()")}};(function aliases(){var w=B.as4.prototype
w.b8H=w.m
w=B.arR.prototype
w.b8s=w.m
w=B.asS.prototype
w.b9E=w.m
w=B.ali.prototype
w.b7p=w.m
w=B.at8.prototype
w.b9V=w.m})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.akJ.prototype,"gbE7","a2Q",8)
var q
v(q=B.aqK.prototype,"gaHe","bF9",0)
w(q,"gbll","blm",9)
w(q,"gbln","blo",45)
w(q,"gblp","blq",46)
w(q,"gblj","blk",53)
v(B.apm.prototype,"gbKq","bKr",0)
u(B,"f9j","eU5",112)
v(q=B.aq9.prototype,"gaxZ","bgO",0)
v(q,"gaxH","a_5",2)
v(q,"gbUT","Tq",2)
v(q=B.apg.prototype,"gay2","ay3",0)
v(q,"gbd7","bd8",0)
v(q,"gbu0","bu1",0)
w(q,"gbkH","bkI",8)
v(q,"gbQo","aLo",0)
v(q,"gbge","H6",2)
v(q,"gaCO","Ci",2)
v(q,"gbdJ","bdK",0)
v(q,"gbeh","bei",0)
v(q,"gbKm","bKn",0)
w(q,"gbhm","a_a",24)
t(q,"gbh6",0,4,null,["$4"],["bh7"],25,0,0)
v(q,"gbgp","H8",2)
v(q,"gbu3","aDs",0)
v(q,"gawQ","bdO",0)
s(B,"fbC","f_H",113)
w(q=B.Yk.prototype,"gbDd","bDe",50)
w(q,"gbDf","bDg",51)
w(q,"gbDb","bDc",52)
w(q,"gbJd","bJe",13)
w(q,"gbDh","aGv",13)
v(q,"gR1","bD7",0)
w(q,"gbJb","bJc",9)
v(q,"gR2","bD8",0)
v(q,"gaiW","bD9",0)
w(B.akN.prototype,"gbGp","bGq",59)
v(B.acC.prototype,"gez","m",0)
t(B.zT.prototype,"gcdj",0,3,null,["$3"],["cdk"],62,0,0)
r(B,"f7i",4,null,["$4"],["eWC"],114,0)
v(B.BU.prototype,"gaJs","bLv",0)
v(q=B.amz.prototype,"gak6","a3D",0)
v(q,"gaIH","bJt",0)
v(q,"gaIB","bJ1",0)
w(q,"gbIt","bIu",7)
t(B.aFh.prototype,"gzP",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aS1","a9"],101,0,0)
r(B,"fbu",1,null,["$1$1","$1"],["eum",function(d){return B.eum(d,x.z)}],76,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.eR,[B.bDd,B.Gy,B.aCu,B.a10,B.aw_,B.akO,B.acB,B.bBJ,B.EU,B.a4u,B.a4g,B.a3W,B.aFl,B.QG,B.QH,B.rh,B.Zx,B.qa,B.oo,B.QF,B.bBI,B.acG,B.lY])
u(A.T,[B.brV,B.Iw,B.bg,B.J7,B.lI,B.kF,B.aeg,B.Fe,B.aEn,B.QA,B.Aw,B.J0,B.BX,B.n7,B.Rh,B.ahj,B.ES,B.rg,B.JW,B.cEk,B.bCE,B.tt,B.ET,B.h4,B.QD,B.bAA,B.a3g,B.bAJ,B.v1,B.a0V,B.c_h,B.bCu,B.aa1,B.bC5,B.bC4,B.Zs,B.bBV,B.acD,B.U8,B.aZp,B.cBP,B.ao_,B.aVi,B.Ud,B.cBo,B.qE,B.ccJ,B.bBW,B.cBO,B.c6o,B.JY,B.nG,B.Zr,B.aFg,B.bCx,B.bCy,B.acJ,B.BV,B.acL,B.aFm,B.bCz,B.cD1,B.bCB,B.acM,B.bCA,B.bCD,B.bCC,B.bCF,B.bRk,B.acA,B.aF9,B.QC,B.wH,B.aFa,B.aFd,B.aFe,B.yF,B.bC8,B.JX,B.yG,B.aFh,B.bCc,B.aFj,B.yH,B.jp,B.QE,B.kp,B.ri,B.qb,B.acI])
u(A.bA,[B.bgd,B.bgg,B.bgh,B.bgf,B.dNB,B.dTm,B.cdi,B.cdj,B.dUl,B.dUm,B.dUn,B.bqt,B.bqv,B.dTs,B.dTt,B.cp2,B.cp4,B.cpb,B.e_O,B.e_M,B.e_N,B.e3y,B.e3c,B.e3d,B.e3f,B.dJm,B.dJn,B.dJs,B.dJr,B.dJo,B.dJp,B.dJq,B.dJi,B.dJj,B.dJh,B.dJk,B.cEt,B.bbu,B.dQo,B.dQp,B.d_S,B.d0_,B.e_e,B.dOk,B.dOj,B.du5,B.dtm,B.dtz,B.dty,B.dtu,B.dtw,B.dtA,B.dtB,B.dtq,B.dtn,B.dtH,B.dtd,B.dte,B.dtZ,B.dtS,B.cUS,B.cUT,B.cUB,B.cUG,B.cTE,B.cV0,B.cUJ,B.cUH,B.cUQ,B.cTW,B.cTL,B.cTK,B.cTJ,B.cTF,B.cTH,B.cTG,B.cUk,B.cUl,B.cUf,B.cUe,B.cUd,B.cTX,B.cUW,B.cUC,B.cUD,B.cUw,B.cUv,B.cUu,B.cUc,B.cU5,B.cU6,B.cU_,B.cU9,B.cTZ,B.cVc,B.cVq,B.cVn,B.dSY,B.dNQ,B.dNR,B.dNS,B.dHm,B.dHn,B.cQ6,B.crb,B.bBS,B.bBP,B.e1q,B.e1z,B.bCH,B.bCI,B.bCK,B.bCN,B.cBI,B.cBA,B.cBK,B.cBL,B.cBG,B.cBB,B.cBC,B.cBN,B.cC3,B.cC5,B.dRN,B.bAG,B.bAD,B.bAE,B.bAC,B.bAH,B.bAI,B.bAK,B.e1c,B.cCd,B.c_j,B.c_l,B.c_i,B.dMC,B.bCa,B.cC6,B.cC8,B.cC7,B.cCa,B.cEj,B.cBS,B.cBT,B.cBU,B.cBV,B.cBW,B.cC0,B.cBR,B.cC_,B.cCt,B.cCw,B.cCr,B.cCs,B.cCu,B.cCl,B.cCm,B.cCn,B.cCo,B.cCq,B.cCx,B.cCv,B.cCf,B.cCG,B.cCI,B.cCQ,B.cCR,B.cCK,B.cCL,B.cCO,B.cCP,B.cCW,B.cCX,B.cCU,B.cEe,B.cEf,B.cEd,B.cE3,B.cE4,B.cE5,B.cDM,B.cDN,B.cDO,B.cDY,B.cDZ,B.cE_,B.cDW,B.cDX,B.cDV,B.cDP,B.cDS,B.cDT,B.cDU,B.cDQ,B.cDR,B.cE1,B.cE0,B.cEh,B.cDH,B.cE9,B.cEc,B.cEa,B.cEg,B.cE6,B.bC6,B.cD5,B.cD6,B.cD7,B.cD8,B.cDf,B.cDA,B.cDv,B.cDx,B.cDy,B.cDw,B.cDu,B.cDs,B.cDt,B.cDr,B.cD2,B.cD3,B.cDo,B.cDp,B.cDC,B.cDD,B.bBK,B.bBL,B.bBM,B.bBY,B.bBX,B.bC1,B.bBZ,B.bC0,B.bCb,B.bCi,B.bCe,B.bCd,B.bCs,B.bCm,B.bCn,B.bCq])
u(A.c7,[B.dVk,B.btL,B.dTl,B.dDg,B.dDf,B.dDe,B.bqu,B.cp3,B.cp7,B.cp8,B.cp6,B.cp9,B.cp5,B.cpa,B.cpc,B.cpd,B.cpe,B.cpf,B.dJc,B.dJd,B.dJf,B.dJg,B.dJe,B.dJ9,B.dVd,B.d_Q,B.d_R,B.d_T,B.d_U,B.d_V,B.d_W,B.d_Y,B.d_X,B.dIi,B.dIj,B.bVG,B.bWT,B.du4,B.dtl,B.dt9,B.dtj,B.dtk,B.dtb,B.dta,B.dtC,B.dtK,B.dtt,B.dtv,B.dts,B.dtr,B.dto,B.dtp,B.dtG,B.dtF,B.dtE,B.dtf,B.dtg,B.dth,B.dtc,B.dtP,B.dtQ,B.dtO,B.dtR,B.dtN,B.dtX,B.dtY,B.dtM,B.du_,B.du0,B.du1,B.du2,B.du3,B.dtL,B.dtT,B.dtU,B.dtV,B.dtW,B.cUz,B.cUA,B.cUm,B.cTD,B.cUU,B.cUF,B.cUY,B.cUn,B.cUo,B.cVr,B.cUE,B.cUI,B.cUK,B.cUL,B.cUM,B.cUN,B.cUO,B.cUP,B.cUR,B.cTM,B.cTN,B.cTO,B.cTP,B.cTQ,B.cTR,B.cTS,B.cTI,B.cTT,B.cTU,B.cTV,B.cUg,B.cUh,B.cUi,B.cUj,B.cUZ,B.cV1,B.cTY,B.cUs,B.cUt,B.cUp,B.cUq,B.cUr,B.cUx,B.cUy,B.cV_,B.cUV,B.cU3,B.cU2,B.cU4,B.cU1,B.cU7,B.cU0,B.cU8,B.cUa,B.cUb,B.cV9,B.cVa,B.cVb,B.cVd,B.cV8,B.cVe,B.cVj,B.cV7,B.cVl,B.cV6,B.cV5,B.cVo,B.cVp,B.cVf,B.cVg,B.cVh,B.cV4,B.cVi,B.cV2,B.cV3,B.d00,B.d01,B.e2R,B.dHp,B.dHq,B.dHr,B.dHo,B.dHs,B.dHt,B.dHu,B.dHv,B.cQ5,B.cQ3,B.cQ7,B.cQ4,B.c4A,B.csS,B.bBT,B.bBQ,B.bBO,B.bC3,B.bCJ,B.bCL,B.cBH,B.cBM,B.cBJ,B.cBE,B.cBD,B.cBF,B.cC2,B.cC4,B.bsy,B.bAF,B.e1e,B.dMB,B.bBU,B.cCb,B.cC9,B.bCw,B.cBQ,B.cCh,B.cCi,B.c6p,B.cCZ,B.cCM,B.cCE,B.cCC,B.cCD,B.cCV,B.cCS,B.cCy,B.cCT,B.cCA,B.cCB,B.cD0,B.cDL,B.cE2,B.cDE,B.cDF,B.cEb,B.cEi,B.cDd,B.cDe,B.cD9,B.cDc,B.cDb,B.cDj,B.cDk,B.cDl,B.cDm,B.cDn,B.cDi,B.cDh,B.cDg,B.cDa,B.cDq,B.bBN,B.bC_,B.bCh,B.e0T])
u(A.S,[B.ayB,B.a6H,B.aSA,B.aQp,B.aQC,B.aVu,B.PN,B.aCF,B.aDj,B.ayE,B.aSz,B.aNs,B.ak_,B.aQB,B.aTE,B.aPB,B.aOc,B.air,B.akS,B.aiy,B.aQq,B.ayC,B.ayD,B.aSC,B.ak1,B.aQE,B.aqA,B.aPD,B.aVw,B.aSB,B.aiz,B.ak0,B.aQD,B.aVv,B.aqz,B.aPC,B.aOd,B.alp,B.b2Z,B.Mu,B.TZ,B.aNw,B.ajQ,B.aYQ,B.aYS,B.aYR,B.aTw,B.Nc,B.ai4,B.a25,B.aar,B.axe,B.axg,B.a0x,B.a0B,B.aBi,B.aCB,B.aT0])
u(A.cn,[B.cEl,B.bs7,B.dWc,B.cps,B.c8n,B.cpy,B.dDh,B.cKW,B.e3e,B.e_k,B.dJb,B.dJa,B.dJl,B.d_Z,B.dti,B.dtx,B.dtI,B.dtJ,B.dtD,B.cUX,B.cVk,B.cVm,B.e0N,B.e2S,B.cQ8,B.cKZ,B.bCM,B.bAB,B.bAL,B.bAM,B.e1f,B.cCc,B.cCe,B.c_k,B.bCv,B.bOg,B.bOh,B.cC1,B.cBX,B.cBY,B.cBZ,B.cCg,B.cD_,B.cCH,B.cCF,B.cCJ,B.cCN,B.cDG,B.cDJ,B.cDI,B.cE8,B.cE7,B.bC7,B.cDB,B.cDz,B.cD4,B.bC2,B.bCj,B.bCf,B.bCg,B.bCk,B.bCp,B.bCo,B.bCr])
u(A.Q,[B.Sw,B.Px,B.agx,B.S0,B.SB,B.Mw,B.LP,B.L2,B.S_,B.SA,B.Ch,B.a70,B.aba,B.aaI,B.akM,B.acK,B.Mo,B.Zw])
u(A.Z,[B.b1i,B.akJ,B.aqK,B.apm,B.b1s,B.as4,B.aq9,B.apg,B.b0x,B.b1r,B.ap_,B.arR,B.asS,B.ali,B.akN,B.aVj,B.b38,B.at8])
u(A.bx,[B.aVC,B.aYW,B.aS6,B.a2h])
t(B.aNz,B.as4)
t(B.afL,B.Ch)
t(B.aMW,B.arR)
t(B.aTn,B.asS)
t(B.cra,A.AO)
u(B.rg,[B.aFc,B.aFb])
u(A.aP,[B.JV,B.zT])
t(B.bCG,B.bCE)
t(B.aVf,B.tt)
t(B.aVh,B.ET)
t(B.b3T,B.h4)
t(B.MR,B.b3T)
t(B.acF,B.QD)
t(B.Yk,B.ali)
t(B.aQL,A.mW)
t(B.aIq,B.bC5)
u(A.mR,[B.acC,B.aVt])
t(B.aFk,B.zT)
u(A.b7,[B.xe,B.ah8])
t(B.BU,A.ahf)
t(B.rK,B.ao_)
t(B.MQ,B.qE)
t(B.aVg,A.cV)
t(B.aVs,Ab.agZ)
t(B.amz,B.at8)
t(B.aFn,B.bCz)
t(B.acN,B.bCB)
t(B.aFo,B.bCD)
t(B.aFi,B.aFd)
u(B.yG,[B.acH,B.Zt])
w(B.as4,A.et)
w(B.arR,AC.f7)
w(B.asS,AC.f7)
v(B.b3T,B.bC8)
w(B.ali,A.iM)
w(B.at8,A.iM)})()
A.bl(b.typeUniverse,JSON.parse('{"ayB":{"S":[],"h":[]},"a6H":{"S":[],"h":[]},"aSA":{"S":[],"h":[]},"aQp":{"S":[],"h":[]},"aQC":{"S":[],"h":[]},"aVu":{"S":[],"h":[]},"PN":{"S":[],"h":[]},"aCF":{"S":[],"h":[]},"aDj":{"S":[],"h":[]},"ayE":{"S":[],"h":[]},"aSz":{"S":[],"h":[]},"aNs":{"S":[],"h":[]},"ak_":{"S":[],"h":[]},"aQB":{"S":[],"h":[]},"aTE":{"S":[],"h":[]},"aPB":{"S":[],"h":[]},"aOc":{"S":[],"h":[]},"air":{"S":[],"h":[]},"akS":{"S":[],"h":[]},"aiy":{"S":[],"h":[]},"aQq":{"S":[],"h":[]},"ayC":{"S":[],"h":[]},"ayD":{"S":[],"h":[]},"aSC":{"S":[],"h":[]},"ak1":{"S":[],"h":[]},"aQE":{"S":[],"h":[]},"aqA":{"S":[],"h":[]},"aPD":{"S":[],"h":[]},"aVw":{"S":[],"h":[]},"aSB":{"S":[],"h":[]},"aiz":{"S":[],"h":[]},"ak0":{"S":[],"h":[]},"aQD":{"S":[],"h":[]},"aVv":{"S":[],"h":[]},"aqz":{"S":[],"h":[]},"aPC":{"S":[],"h":[]},"aOd":{"S":[],"h":[]},"alp":{"S":[],"h":[]},"b2Z":{"S":[],"h":[]},"Mu":{"S":[],"h":[]},"TZ":{"S":[],"h":[]},"aNw":{"S":[],"h":[]},"ajQ":{"S":[],"h":[]},"Sw":{"Q":[],"h":[]},"b1i":{"Z":["Sw"]},"aYQ":{"S":[],"h":[]},"aYS":{"S":[],"h":[]},"aYR":{"S":[],"h":[]},"aTw":{"S":[],"h":[]},"Nc":{"S":[],"h":[]},"ai4":{"S":[],"h":[]},"a25":{"S":[],"h":[]},"Px":{"Q":[],"h":[]},"agx":{"Q":[],"h":[]},"akJ":{"Z":["Px"]},"aqK":{"Z":["agx"]},"aar":{"S":[],"h":[]},"aVC":{"bx":[],"aP":[]},"S0":{"Q":[],"h":[]},"apm":{"Z":["S0"]},"SB":{"Q":[],"h":[]},"b1s":{"Z":["SB"]},"axe":{"S":[],"h":[]},"axg":{"S":[],"h":[]},"a0x":{"S":[],"h":[]},"a0B":{"S":[],"h":[]},"Mw":{"Q":[],"h":[]},"S_":{"Q":[],"h":[]},"aNz":{"Z":["Mw"]},"LP":{"Q":[],"h":[]},"aq9":{"Z":["LP"]},"L2":{"Q":[],"h":[]},"apg":{"Z":["L2"]},"b0x":{"Z":["S_"]},"aBi":{"S":[],"h":[]},"SA":{"Q":[],"h":[]},"ahj":{"bD":[]},"b1r":{"Z":["SA"]},"Ch":{"Q":[],"h":[]},"ap_":{"Z":["Ch<1,2>"]},"afL":{"Ch":["1","h8<1>"],"Q":[],"h":[],"Ch.T":"1","Ch.S":"h8<1>"},"a70":{"Q":[],"h":[]},"aMW":{"Z":["a70"]},"aYW":{"bx":[],"aP":[]},"aba":{"Q":[],"h":[]},"aTn":{"Z":["aba"]},"aS6":{"bx":[],"aP":[]},"aCB":{"S":[],"h":[]},"JV":{"aP":[]},"aFc":{"rg":[]},"aFb":{"rg":[]},"MR":{"h4":[]},"aVf":{"tt":[]},"aVh":{"ET":[]},"acF":{"QD":[]},"aaI":{"Q":[],"h":[]},"Yk":{"Z":["aaI"]},"aT0":{"S":[],"h":[]},"aQL":{"mW":["mX"],"mW.T":"mX"},"akM":{"Q":[],"h":[]},"akN":{"Z":["akM"]},"acK":{"Q":[],"h":[]},"aVj":{"Z":["acK"]},"Mo":{"Q":[],"h":[]},"b38":{"Z":["Mo"]},"acC":{"aP":[]},"aFk":{"zT":["qb"],"aP":[],"zT.T":"qb"},"zT":{"aP":[]},"xe":{"b7":["1"],"N":["1"],"cj":["1"],"L":["1"],"b7.E":"1","L.E":"1"},"BU":{"aP":[]},"rK":{"ao_":[]},"MQ":{"qE":[]},"Zw":{"Q":[],"h":[]},"aVt":{"aP":[]},"aVg":{"cV":[],"d_":[],"h":[]},"a2h":{"bx":[],"aP":[]},"aVs":{"dP":["d7"],"aP":[]},"amz":{"Z":["Zw"]},"wH":{"yE":[]},"QC":{"yE":[]},"aFa":{"yE":[]},"aFd":{"bD":[]},"aFi":{"bD":[]},"JX":{"e7l":[],"h4":[]},"eKW":{"e7l":[],"h4":[]},"acH":{"yG":[]},"Zt":{"yG":[]},"ah8":{"b7":["1"],"N":["1"],"cj":["1"],"L":["1"],"b7.E":"1","L.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.G
return{T:w("Aw"),fg:w("oO<C>"),jS:w("oO<p>"),gS:w("k3"),b6:w("up"),M:w("a4<c,T>"),l:w("a4<c,c>"),_:w("c0<c>"),bE:w("B0"),in:w("k5"),mj:w("a9<bH>"),gE:w("a9<kp>"),g6:w("a9<C>"),g7:w("a9<@>"),c4:w("a9<oj?>"),hh:w("a9<kp?>"),p8:w("a9<~>"),g4:w("dy<p,E>"),mv:w("dy<p,N<bg>>"),dm:w("kF"),B:w("oj"),V:w("o<bu>"),W:w("o<E>"),mo:w("o<mT>"),lu:w("o<j1>"),I:w("o<jm>"),lE:w("o<a9<N<n7>>>"),en:w("o<a9<@>>"),hV:w("o<hP>"),fR:w("o<iT<Z<Q>>>"),gA:w("o<J7>"),Z:w("o<kF>"),k:w("o<fQ>"),E:w("o<N<c>>"),mN:w("o<N<c?>>"),nD:w("o<b1<h4,p>>"),J:w("o<U<c,T>>"),c:w("o<U<c,@>>"),n:w("o<bg>"),oG:w("o<aEn>"),A:w("o<QA>"),eV:w("o<av>"),v:w("o<dG>"),nS:w("o<aFe>"),jz:w("o<acD>"),hs:w("o<yF>"),G:w("o<h4>"),bG:w("o<Zs>"),nN:w("o<ET>"),jf:w("o<ri>"),d:w("o<jp>"),U:w("o<hr>"),jn:w("o<+direction,length(lY,p)>"),ka:w("o<+numero,texto(c,c)>"),oP:w("o<+texto,titulo(c,c)>"),gC:w("o<+fim,inicio(O,O)>"),if:w("o<+itens,nota,titulo(N<c>,c,c)>"),jm:w("o<+page,rect,scale(h4,ac,O)>"),o3:w("o<+dir,end,start(lY,p,p)>"),m0:w("o<+index,pageNumber,text(a0V,p,CO<kp>)>"),db:w("o<+fim,inicio,palavra(p,p,c)>"),bR:w("o<+nivel,pagina,titulo(p,p,c)>"),aF:w("o<+fim,inicio,linha,trecho(p,p,p,c)>"),oR:w("o<ac>"),fh:w("o<al>"),s:w("o<c>"),mH:w("o<bn>"),dg:w("o<t>"),lg:w("o<Gy>"),R:w("o<n7>"),p:w("o<h>"),u:w("o<O>"),t:w("o<p>"),dM:w("o<T?>"),mf:w("o<c?>"),f7:w("o<~()>"),i5:w("o<~(w2,ac,h4)>"),bp:w("aV"),eM:w("r7<h4,p>"),fO:w("r7<kp,N<+bounds,direction,text(jp,lY,c)>>"),at:w("ch<Yk>"),C:w("ch<Z<Q>>"),oJ:w("N<bg>"),fA:w("N<yF>"),kV:w("N<ET>"),L:w("N<n7>"),j:w("N<@>"),f4:w("N<p>"),ik:w("ap"),bF:w("b1<h4,p>"),gc:w("b1<c,c>"),p4:w("b1<p,h4>"),ea:w("U<c,@>"),f:w("U<@,@>"),Y:w("U<T?,@>"),gQ:w("ab<c,c>"),aD:w("mX"),md:w("d7"),w:w("dc"),P:w("bH"),K:w("T"),ay:w("v1"),x:w("tt"),bU:w("yE"),gk:w("wH"),cl:w("acD"),eZ:w("yF"),jy:w("h4"),g0:w("e7l"),ni:w("yG"),a:w("kp"),mq:w("ri"),pc:w("qb"),jP:w("jp"),kz:w("eL0"),hm:w("nH"),ec:w("C_"),mI:w("v4"),kg:w("+(U<T?,@>,aV?)"),lf:w("+priority,token(acG,ET)"),jM:w("+autoDetect,links,page(C,N<ek_>,h4)"),mW:w("ac"),F:w("op"),r:w("ax"),pe:w("aeg"),ip:w("Rh"),gi:w("ct<c>"),p6:w("afL<d7>"),N:w("c"),cF:w("j8<mX>"),hU:w("agG"),e:w("aM<x>"),b:w("aM<O>"),ev:w("iB"),b4:w("m4<ri>"),hO:w("ah8<jp>"),O:w("z<c>"),hy:w("z<a10>"),eu:w("f2<C>"),eg:w("n7"),bm:w("W<N<c>>"),ad:w("W<bg>"),iE:w("W<QA>"),kq:w("W<+texto,titulo(c,c)>"),m1:w("W<+itens,nota,titulo(N<c>,c,c)>"),nn:w("W<c>"),ci:w("W<n7>"),fT:w("W<p>"),l9:w("h"),jV:w("bL<C>"),jk:w("bL<@>"),ck:w("bL<h4?>"),h:w("bL<~>"),gX:w("ajP<aV>"),g5:w("b0<C>"),j_:w("b0<@>"),oj:w("b0<h4?>"),aq:w("b0<c?>"),D:w("b0<~>"),ll:w("eon"),jp:w("xe<qb>"),fL:w("Ud"),dd:w("rK<v1>"),n5:w("rK<O>"),m:w("qE"),cu:w("MQ"),m8:w("eS8"),oh:w("MR"),gd:w("aVi"),eb:w("ao_"),q:w("fC"),jx:w("hw"),fv:w("a3W"),be:w("jz<acI>"),kK:w("jz<+bounds,direction,text(jp,lY,c)>"),mr:w("jz<eS8>"),gT:w("oF<kp>"),hR:w("cf<E?>"),y:w("C"),i:w("O"),z:w("@"),S:w("p"),go:w("xV?"),o:w("Iw?"),cw:w("oj?"),iq:w("N<kF>?"),g:w("N<@>?"),X:w("T?"),ld:w("JW?"),ds:w("QD?"),jK:w("h4?"),cq:w("QE?"),Q:w("kp?"),gx:w("ax?"),ju:w("Rh?"),jv:w("c?"),l6:w("CO<tt>?"),eG:w("MQ?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wH)")}})();(function constants(){var w=a.makeConstList
C.aBM=new B.aw_(0,"salvar")
C.WA=new B.aw_(1,"remover")
C.aCD=new A.fk(0.07,A.G("fk<O>"))
C.cAT=w([],x.A)
C.lY=new B.Aw("",C.cAT,"")
C.aI1=new A.aC(A3.pS,D.aD,A3.pS,D.aD)
C.aJ4=new A.aE(0,1/0,0,220)
C.aJ8=new A.aE(0,1/0,200,1/0)
C.aJh=new A.aE(19,1/0,19,1/0)
C.aJI=new A.r(D.y,null,null,BS.x9,null,null,D.l)
C.aIG=new A.br(G.Ky,D.A,D.A,D.A)
C.aL0=new A.r(D.M,null,C.aIG,null,null,null,D.l)
C.aZL=new A.E(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.XP=new A.r(C.aZL,null,null,D.jX,null,null,D.l)
C.aLE=new A.r(D.y,null,B0.Xh,null,null,null,D.l)
C.diK=new A.x(2,2)
C.tY=new A.bu(2,D.am,D.cH,C.diK,4)
C.aNm=new A.pZ(A.euK(),A.G("pZ<p>"))
C.aOp=new B.aFi()
C.BW=new B.acL()
C.aOq=new B.aFn()
C.BX=new B.BV()
C.aOr=new B.aFo()
C.aOU=new B.ahj()
C.bBg=new B.aar("volume",32,D.f,null)
C.aS6=new A.cZ(D.v,null,null,C.bBg,null)
C.aTY=new A.E(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aUf=new A.E(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aWk=new A.E(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.ZX=new A.E(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aY7=new A.E(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aYD=new A.E(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Ma=new A.E(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.b_c=new A.fs(D.oL,!0,null,null)
C.P2=new A.ai(62374,"MaterialIcons",!1)
C.bzN=new A.a7(C.P2,44,D.m6,null,null,null)
C.aR6=new A.cZ(D.v,null,null,C.bzN,null)
C.b_k=new A.fs(AZ.nt,!0,C.aR6,null)
C.a_Y=new A.Xb(2,"active")
C.a0u=new A.aS(72e4)
C.b5F=new A.P(0,42,0,42)
C.b5G=new A.P(0,4,0,36)
C.b5T=new A.P(10,10,10,6)
C.b60=new A.P(12,10,14,10)
C.b68=new A.P(12,6,4,6)
C.b69=new A.P(12,7,8,7)
C.b6w=new A.P(14,9,16,9)
C.b6F=new A.P(16,10,16,12)
C.b6P=new A.P(16,12,16,36)
C.b70=new A.P(16,16,16,20)
C.b79=new A.P(16,24,16,28)
C.a1n=new A.P(16,4,16,36)
C.b7q=new A.P(16,8,16,110)
C.b7t=new A.P(16,8,8,8)
C.b7u=new A.P(16,9,16,9)
C.b7y=new A.P(18,13,18,16)
C.Np=new A.P(18,20,18,20)
C.b7Z=new A.P(20,14,20,14)
C.b8_=new A.P(20,14,20,22)
C.b82=new A.P(20,16,10,8)
C.b8h=new A.P(20,8,16,12)
C.b90=new A.P(32,0,0,0)
C.b95=new A.P(46,20,18,24)
C.b9p=new A.P(8,2,8,4)
C.a2_=new A.P(8,8,16,4)
C.b9z=new A.P(1/0,1/0,1/0,1/0)
C.wH=new A.t(!0,D.bV,null,null,null,null,12,D.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ery=new A.H("IDEIA CENTRAL",null,C.wH,null,null,null,null,null,null,null,null)
C.bad=new A.aN(1,D.P,C.ery,null)
C.ax_=new A.t(!0,D.cO,null,null,null,null,11,D.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efz=new A.H("ANOTA\xc7\xd5ES",null,C.ax_,null,null,null,null,null,null,null,null)
C.bap=new A.aN(8,D.P,C.efz,null)
C.euT=new A.H("Anota\xe7\xe3o do grifo",null,Ad.wD,null,null,null,null,null,null,null,null)
C.aVs=new A.E(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.e0X=new A.t(!0,C.aVs,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emW=new A.H("Salva junto do trecho, na sua conta.",null,C.e0X,null,null,null,null,null,null,null,null)
C.coM=w([C.euT,C.emW],x.p)
C.b05=new A.eb(D.C,D.d,D.e,D.n,null,D.j,null,0,C.coM,null)
C.bay=new A.aN(1,D.P,C.b05,null)
C.e6S=new A.t(!0,D.c_,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.env=new A.H("Grifo pronto",null,C.e6S,null,null,null,null,null,null,null,null)
C.bb4=new A.aN(1,D.P,C.env,null)
C.el6=new A.H("PEGADINHAS DO ARTIGO",null,C.wH,null,null,null,null,null,null,null,null)
C.bbQ=new A.aN(1,D.P,C.el6,null)
C.bqh=new A.ai(58041,"MaterialIcons",!1)
C.a3d=new A.ai(58128,"MaterialIcons",!1)
C.bqI=new A.ai(58887,"MaterialIcons",!1)
C.a3E=new A.ai(61378,"MaterialIcons",!1)
C.brh=new A.ai(61487,"MaterialIcons",!1)
C.brk=new A.ai(61572,"MaterialIcons",!0)
C.bru=new A.ai(61713,"MaterialIcons",!1)
C.brF=new A.ai(61877,"MaterialIcons",!1)
C.a3N=new A.ai(62080,"MaterialIcons",!1)
C.brY=new A.ai(62163,"MaterialIcons",!1)
C.a3T=new A.ai(62472,"MaterialIcons",!1)
C.bsh=new A.ai(62600,"MaterialIcons",!1)
C.EK=new A.ai(984862,"MaterialIcons",!1)
C.bsU=new A.a7(Bf.OG,20,D.f,null,null,null)
C.bt_=new A.a7(D.dv,21,D.bV,null,null,null)
C.bt5=new A.a7(BY.ls,null,null,null,null,null)
C.bqk=new A.ai(58060,"MaterialIcons",!1)
C.bte=new A.a7(C.bqk,null,null,null,null,null)
C.btz=new A.a7(T.lt,20,D.bV,null,null,null)
C.btI=new A.a7(Ax.v9,56,D.o,null,null,null)
C.bqU=new A.ai(61153,"MaterialIcons",!1)
C.btP=new A.a7(C.bqU,null,null,null,null,null)
C.buu=new A.a7(D.mn,46,D.bV,null,null,null)
C.buA=new A.a7(An.po,null,A8.Ch,null,null,null)
C.brv=new A.ai(61737,"MaterialIcons",!0)
C.buB=new A.a7(C.brv,null,null,null,null,null)
C.buH=new A.a7(C.EK,23,D.bV,null,null,null)
C.a4s=new A.a7(D.cQ,26,null,null,null,null)
C.bsp=new A.ai(62686,"MaterialIcons",!1)
C.a4B=new A.a7(C.bsp,null,null,null,null,null)
C.bvF=new A.a7(D.rc,20,D.bV,null,null,null)
C.bwl=new A.a7(D.dI,20,A8.Ch,null,null,null)
C.bwn=new A.a7(BL.rd,22,D.f,null,null,null)
C.bwU=new A.a7(D.co,44,D.a6,null,null,null)
C.bxc=new A.a7(D.cW,20,D.bV,null,null,null)
C.bxl=new A.a7(C.a3d,20,D.c_,null,null,null)
C.bxx=new A.a7(D.du,34,D.f,null,null,null)
C.bso=new A.ai(62684,"MaterialIcons",!1)
C.a4X=new A.a7(C.bso,null,null,null,null,null)
C.a4Z=new A.a7(Bs.yF,null,null,null,null,null)
C.byv=new A.a7(Ce.nK,20,D.f,null,null,null)
C.byR=new A.a7(D.dI,18,A8.Ch,null,null,null)
C.bz3=new A.a7(AQ.P0,null,null,null,null,null)
C.bz4=new A.a7(D.a3U,null,null,null,null,null)
C.bzP=new A.a7(BA.yY,52,D.o,null,null,null)
C.bqj=new A.ai(58059,"MaterialIcons",!1)
C.bAk=new A.a7(C.bqj,null,null,null,null,null)
C.a5f=new A.a7(Cn.jA,null,D.cY,null,null,null)
C.bAE=new A.a7(An.po,null,D.cq,null,null,null)
C.bBI=new B.PN(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.bBJ=new B.PN(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.av=new B.aCu(0,"essencial")
C.bI=new B.aCu(1,"alta")
C.bC1=new A.he(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.ci,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.mh,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.jW,!0,null,null,null,null,null)
C.bCe=new A.he(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.bCq=new A.he(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,BK.zO,!0,null,null,null,null,null)
C.bCM=new A.cx(0.22,0.95,D.ax)
C.bCN=new A.cx(0,0.5,D.ac)
C.bCP=new A.cx(0.12,0.42,D.ce)
C.bCR=new A.cx(0.35,0.75,D.ac)
C.bD3=new A.cx(0,0.3,D.ax)
C.bD6=new A.cx(0,0.12,D.ac)
C.dX9=new AT.ve(0.32)
C.bDb=new A.cx(0.34,1,C.dX9)
C.bDc=new A.cx(0.08,0.5,D.ff)
C.bDd=new A.cx(0.16,0.9,B8.TV)
C.bDg=new A.cx(0.55,1,D.ac)
C.c9r=w([D.oP,H.lh],x.W)
C.c3m=new A.aY(D.aI,D.b2,D.O,C.c9r,null,null)
C.aWb=new A.E(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cp3=w([D.m3,D.o,C.aWb],x.W)
C.c3Q=new A.aY(D.aI,D.b2,D.O,C.cp3,null,null)
C.c52=new A.Q3(D.qq,A.G("Q3<@>"))
C.c5M=w([1],x.u)
C.ftI=new B.lI("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.ftF=new B.lI("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.ftx=new B.lI("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.ftw=new B.lI("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.ftG=new B.lI("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.ftE=new B.lI("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.ftO=new B.lI("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.ftC=new B.lI("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.ftJ=new B.lI("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.ftN=new B.lI("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.ftM=new B.lI("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.ftD=new B.lI("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.ftB=new B.lI("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.ftH=new B.lI("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.ftz=new B.lI("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.fty=new B.lI("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.ftv=new B.lI("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.ftK=new B.lI("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.ftA=new B.lI("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.ftL=new B.lI("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a6V=w([C.ftI,C.ftF,C.ftx,C.ftw,C.ftG,C.ftE,C.ftO,C.ftC,C.ftJ,C.ftN,C.ftM,C.ftD,C.ftB,C.ftH,C.ftz,C.fty,C.ftv,C.ftK,C.ftA,C.ftL],A.G("o<lI>"))
C.bqg=new A.ai(58040,"MaterialIcons",!0)
C.buP=new A.a7(C.bqg,16,null,null,null,null)
C.esM=new A.H("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aNb=new R.oO(0,C.buP,C.esM,x.jS)
C.bxy=new A.a7(BJ.Eu,16,null,null,null,null)
C.eeV=new A.H("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aNd=new R.oO(1,C.bxy,C.eeV,x.jS)
C.car=w([C.aNb,C.aNd],A.G("o<oO<p>>"))
C.aP8=new B.aQL()
C.ccn=w([C.aP8],A.G("o<mW<@>>"))
C.epY=new A.H("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aNe=new R.oO(!0,null,C.epY,x.fg)
C.efH=new A.H("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aNg=new R.oO(!1,null,C.efH,x.fg)
C.chJ=w([C.aNe,C.aNg],A.G("o<oO<C>>"))
C.ao4=new B.qa("unknown",0,"unknown")
C.dun=new B.qa("xyz",1,"xyz")
C.dug=new B.qa("fit",2,"fit")
C.duk=new B.qa("fith",3,"fitH")
C.dum=new B.qa("fitv",4,"fitV")
C.dul=new B.qa("fitr",5,"fitR")
C.duh=new B.qa("fitb",6,"fitB")
C.dui=new B.qa("fitbh",7,"fitBH")
C.duj=new B.qa("fitbv",8,"fitBV")
C.coX=w([C.ao4,C.dun,C.dug,C.duk,C.dum,C.dul,C.duh,C.dui,C.duj],A.G("o<qa>"))
C.aLZ=new A.bu(0,D.am,D.xY,D.hI,32)
C.abM=w([C.aLZ],x.V)
C.cXI=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dzz=new E.hr("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cXI,"",B9.a3z,D.t,null,D.t)
C.cC5=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dzG=new E.hr("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cC5,"",D.cb,D.t,null,D.t)
C.clP=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dzC=new E.hr("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.clP,"",D.k9,D.t,null,D.t)
C.czV=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dzy=new E.hr("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.czV,"",D.uZ,D.t,null,D.t)
C.brt=new A.ai(61698,"MaterialIcons",!1)
C.dzx=new E.hr("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,"",C.brt,D.t,null,D.t)
C.dzD=new E.hr("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,"",Ap.Ex,D.t,null,D.t)
C.csh=w([C.dzz,C.dzG,C.dzC,C.dzy,C.dzx,C.dzD],x.U)
C.brl=new A.ai(61574,"MaterialIcons",!0)
C.dzI=new E.hr("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,"",C.brl,D.t,null,D.t)
C.dzv=new E.hr("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,"",D.es,D.t,null,D.t)
C.dzA=new E.hr("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,"",C.a3N,D.t,null,D.t)
C.dzu=new E.hr("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,"",C.a3E,D.t,null,D.t)
C.bqP=new A.ai(61041,"MaterialIcons",!1)
C.dzt=new E.hr("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,"",C.bqP,D.t,null,D.t)
C.csz=w([C.dzI,C.dzv,C.dzA,C.dzu,C.dzt],x.U)
C.cwa=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.duL=new B.QF(0,"none")
C.duM=new B.QF(1,"clockwise90")
C.duN=new B.QF(2,"clockwise180")
C.duO=new B.QF(3,"clockwise270")
C.cwE=w([C.duL,C.duM,C.duN,C.duO],A.G("o<QF>"))
C.cxR=w(["cpc","cp"],x.s)
C.adu=w([],x.gA)
C.lB=w([],x.Z)
C.G4=w([],x.n)
C.QG=w([],x.oG)
C.cBo=w([],x.G)
C.adD=w([],x.d)
C.cB1=w([],x.dg)
C.pH=w([],x.R)
C.QN=w([],A.G("o<C>"))
C.cB0=w([],x.gC)
C.adC=w([],x.bR)
C.cB2=w([],x.aF)
C.cC0=w(["codigo-penal","cp"],x.s)
C.cEL=w(["high","medium","default"],x.s)
C.duq=new B.oo(0,0,"ansi")
C.duz=new B.oo(1,1,"default_")
C.duD=new B.oo(2,2,"symbol")
C.dur=new B.oo(128,3,"shiftJis")
C.dus=new B.oo(129,4,"hangul")
C.dut=new B.oo(134,5,"gb2312")
C.duu=new B.oo(136,6,"chineseBig5")
C.duv=new B.oo(161,7,"greek")
C.duw=new B.oo(163,8,"vietnamese")
C.dux=new B.oo(177,9,"hebrew")
C.duy=new B.oo(178,10,"arabic")
C.duA=new B.oo(204,11,"cyrillic")
C.duB=new B.oo(222,12,"thai")
C.duC=new B.oo(238,13,"easternEuropean")
C.cES=w([C.duq,C.duz,C.duD,C.dur,C.dus,C.dut,C.duu,C.duv,C.duw,C.dux,C.duy,C.duA,C.duB,C.duC],A.G("o<oo>"))
C.cKP=w(["cp","codigo-penal"],x.s)
C.aZC=new A.E(1,0.9411764705882353,0.2196078431372549,0.3607843137254902,D.p)
C.aZd=new A.E(1,1,0.6901960784313725,0.1803921568627451,D.p)
C.aZf=new A.E(1,0.49019607843137253,0.4196078431372549,0.9490196078431372,D.p)
C.cLR=w([C.aZC,C.aZd,Bl.a_Q,C.aZf],x.W)
C.dxo=new B.BX("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dxm=new B.BX("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dxk=new B.BX("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dxj=new B.BX("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dxn=new B.BX("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dxl=new B.BX("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dxp=new B.BX("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.afW=w([C.dxo,C.dxm,C.dxk,C.dxj,C.dxn,C.dxl,C.dxp],A.G("o<BX>"))
C.cr4=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.bsc=new A.ai(62532,"MaterialIcons",!1)
C.dzw=new E.hr("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.cr4,"",C.bsc,D.t,null,D.t)
C.brg=new A.ai(61485,"MaterialIcons",!1)
C.dzH=new E.hr("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,"",C.brg,D.t,null,D.t)
C.dzB=new E.hr("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,"",Ba.Et,D.t,null,D.t)
C.dzF=new E.hr("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,"",G.P4,D.t,null,D.t)
C.cSu=w([C.dzw,C.dzH,C.dzB,C.dzF],x.U)
C.aMf=new A.bu(0,D.am,D.iK,D.hI,24)
C.cVm=w([C.aMf],x.V)
C.dem={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.d0y=new A.a4(C.dem,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c3=new B.Gy(1,"regra")
C.daM=new B.bg("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c3,C.av,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.ck=new B.Gy(2,"condicao")
C.dbt=new B.bg("conforme os valores e as normas fundamentais",C.ck,C.av,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.cw=new B.Gy(0,"termoChave")
C.dbp=new B.bg("normas fundamentais",C.cw,C.bI,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.daC=new B.bg("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.cw,C.av,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.eA=new B.Gy(5,"alcance")
C.dbN=new B.bg("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.eA,C.bI,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.cf6=w([C.daM,C.dbt,C.dbp,C.daC,C.dbN],x.n)
C.db_=new B.bg("processo come\xe7a",C.c3,C.av,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.d9V=new B.bg("iniciativa da parte",C.cw,C.av,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lT=new B.Gy(4,"efeito")
C.dbW=new B.bg("se desenvolve",C.lT,C.bI,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d9l=new B.bg("impulso oficial",C.cw,C.av,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eV=new B.Gy(3,"excecao")
C.d9h=new B.bg("salvo as exce\xe7\xf5es previstas em lei",C.eV,C.av,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d9q=new B.bg("exce\xe7\xf5es previstas em lei",C.ck,C.bI,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cLy=w([C.db_,C.d9V,C.dbW,C.d9l,C.d9h,C.d9q],x.n)
C.d9I=new B.bg("N\xe3o se excluir\xe1",C.c3,C.av,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.daF=new B.bg("aprecia\xe7\xe3o jurisdicional",C.cw,C.av,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d9s=new B.bg("amea\xe7a ou les\xe3o a direito",C.ck,C.av,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.dax=new B.bg("permitida a arbitragem",C.c3,C.bI,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.dbm=new B.bg("na forma da lei",C.ck,C.bI,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d9J=new B.bg("Estado promover\xe1",C.c3,C.bI,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.db5=new B.bg("sempre que poss\xedvel",C.ck,C.bI,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.dbA=new B.bg("solu\xe7\xe3o consensual dos conflitos",C.cw,C.av,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d9m=new B.bg("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.cw,C.bI,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d8S=new B.bg("dever\xe3o ser estimulados",C.c3,C.bI,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d9M=new B.bg("inclusive no curso do processo judicial",C.eA,C.av,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.cyi=w([C.d9I,C.daF,C.d9s,C.dax,C.dbm,C.d9J,C.db5,C.dbA,C.d9m,C.d8S,C.d9M],x.n)
C.dbR=new B.bg("partes t\xeam o direito de obter",C.c3,C.av,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.dad=new B.bg("prazo razo\xe1vel",C.cw,C.av,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d99=new B.bg("solu\xe7\xe3o integral do m\xe9rito",C.cw,C.av,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.dau=new B.bg("inclu\xedda a atividade satisfativa",C.lT,C.av,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.dbq=new B.bg("atividade satisfativa",C.ck,C.bI,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.co2=w([C.dbR,C.dad,C.d99,C.dau,C.dbq],x.n)
C.daV=new B.bg("Aquele que de qualquer forma participa do processo",C.eA,C.av,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.daD=new B.bg("deve comportar-se",C.c3,C.av,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d9t=new B.bg("de acordo com a boa-f\xe9",C.cw,C.av,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.dbJ=new B.bg("boa-f\xe9",C.lT,C.bI,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.caY=w([C.daV,C.daD,C.d9t,C.dbJ],x.n)
C.d8W=new B.bg("Todos os sujeitos do processo",C.eA,C.av,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d9e=new B.bg("devem cooperar entre si",C.c3,C.av,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.d9U=new B.bg("tempo razo\xe1vel",C.ck,C.av,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.dbD=new B.bg("decis\xe3o de m\xe9rito",C.cw,C.av,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.db4=new B.bg("justa e efetiva",C.lT,C.av,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cOR=w([C.d8W,C.d9e,C.d9U,C.dbD,C.db4],x.n)
C.dbI=new B.bg("\xc9 assegurada \xe0s partes",C.c3,C.av,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d9v=new B.bg("paridade de tratamento",C.cw,C.av,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d97=new B.bg("exerc\xedcio de direitos e faculdades processuais",C.eA,C.bI,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.daA=new B.bg("meios de defesa",C.eA,C.av,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.db9=new B.bg("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.eA,C.bI,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.daT=new B.bg("competindo ao juiz zelar",C.c3,C.av,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.daH=new B.bg("efetivo contradit\xf3rio",C.cw,C.av,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.ctG=w([C.dbI,C.d9v,C.d97,C.daA,C.db9,C.daT,C.daH],x.n)
C.dbK=new B.bg("Ao aplicar o ordenamento jur\xeddico",C.ck,C.bI,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d9a=new B.bg("o juiz atender\xe1",C.c3,C.av,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.daP=new B.bg("fins sociais",C.cw,C.av,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d9f=new B.bg("exig\xeancias do bem comum",C.cw,C.bI,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.da_=new B.bg("resguardando e promovendo a dignidade da pessoa humana",C.c3,C.av,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.dam=new B.bg("proporcionalidade",C.ck,C.av,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d9b=new B.bg("razoabilidade",C.ck,C.bI,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.db6=new B.bg("legalidade",C.ck,C.av,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.dbd=new B.bg("publicidade",C.ck,C.bI,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.da7=new B.bg("efici\xeancia",C.lT,C.bI,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.cre=w([C.dbK,C.d9a,C.daP,C.d9f,C.da_,C.dam,C.d9b,C.db6,C.dbd,C.da7],x.n)
C.d9Y=new B.bg("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c3,C.av,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.daG=new B.bg("sem que ela seja previamente ouvida",C.ck,C.av,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d9j=new B.bg("O disposto no caput n\xe3o se aplica",C.eV,C.av,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.daR=new B.bg("\xe0 tutela provis\xf3ria de urg\xeancia",C.eV,C.av,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d95=new B.bg("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eV,C.av,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d9L=new B.bg("\xe0 decis\xe3o prevista no art. 701",C.eV,C.av,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c5D=w([C.d9Y,C.daG,C.d9j,C.daR,C.d95,C.d9L],x.n)
C.d9n=new B.bg("O juiz n\xe3o pode decidir",C.c3,C.av,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.dab=new B.bg("em grau algum de jurisdi\xe7\xe3o",C.eA,C.av,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.daW=new B.bg("com base em fundamento",C.cw,C.av,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.d9R=new B.bg("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.ck,C.av,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d9z=new B.bg("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.eA,C.av,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.cfN=w([C.d9n,C.dab,C.daW,C.d9R,C.d9z],x.n)
C.d9i=new B.bg("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c3,C.av,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.db1=new B.bg("fundamentadas todas as decis\xf5es",C.c3,C.av,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.dbn=new B.bg("sob pena de nulidade",C.lT,C.av,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.dae=new B.bg("Nos casos de segredo de justi\xe7a",C.eV,C.av,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.d9Z=new B.bg("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.eA,C.bI,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cJl=w([C.d9i,C.db1,C.dbn,C.dae,C.d9Z],x.n)
C.d9A=new B.bg("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c3,C.av,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.dbb=new B.bg("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.eA,C.bI,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.dbF=new B.bg("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c3,C.av,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.dbe=new B.bg("Est\xe3o exclu\xeddos da regra do caput",C.eV,C.av,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.d9X=new B.bg("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eV,C.bI,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d90=new B.bg("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eV,C.bI,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.dbP=new B.bg("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eV,C.bI,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.da6=new B.bg("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eV,C.bI,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d9x=new B.bg("o julgamento de embargos de declara\xe7\xe3o",C.eV,C.bI,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.d9W=new B.bg("o julgamento de agravo interno",C.eV,C.bI,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.da8=new B.bg("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eV,C.av,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.day=new B.bg("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eV,C.bI,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.daJ=new B.bg("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eV,C.av,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.daE=new B.bg("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c3,C.bI,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.daO=new B.bg("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c3,C.av,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.daQ=new B.bg("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eV,C.bI,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.daI=new B.bg("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lT,C.av,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.dbT=new B.bg("Ocupar\xe1 o primeiro lugar na lista",C.lT,C.av,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.dbS=new B.bg("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.ck,C.bI,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.d9S=new B.bg("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.ck,C.bI,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c6h=w([C.d9A,C.dbb,C.dbF,C.dbe,C.d9X,C.d90,C.dbP,C.da6,C.d9x,C.d9W,C.da8,C.day,C.daJ,C.daE,C.daO,C.daQ,C.daI,C.dbT,C.dbS,C.d9S],x.n)
C.d94=new B.bg("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c3,C.av,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.dbX=new B.bg("pelas normas processuais brasileiras",C.cw,C.av,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.daX=new B.bg("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eV,C.av,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d9B=new B.bg("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.ck,C.bI,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.daw=new B.bg("de que o Brasil seja parte",C.ck,C.av,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cuc=w([C.d94,C.dbX,C.daX,C.d9B,C.daw],x.n)
C.d98=new B.bg("A norma processual n\xe3o retroagir\xe1",C.c3,C.av,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.daS=new B.bg("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c3,C.av,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.db8=new B.bg("respeitados os atos processuais praticados",C.ck,C.av,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d8Z=new B.bg("as situa\xe7\xf5es jur\xeddicas consolidadas",C.cw,C.bI,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d8T=new B.bg("sob a vig\xeancia da norma revogada",C.eA,C.bI,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c6c=w([C.d98,C.daS,C.db8,C.d8Z,C.d8T],x.n)
C.dbj=new B.bg("Na aus\xeancia de normas",C.ck,C.av,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d96=new B.bg("que regulem processos eleitorais, trabalhistas ou administrativos",C.eA,C.av,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.d9T=new B.bg("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c3,C.bI,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.daa=new B.bg("supletiva e subsidiariamente",C.cw,C.av,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.cr9=w([C.dbj,C.d96,C.d9T,C.daa],x.n)
C.d9c=new B.bg("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c3,C.av,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.dbc=new B.bg("pelos ju\xedzes e pelos tribunais",C.cw,C.av,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.dbH=new B.bg("em todo o territ\xf3rio nacional",C.eA,C.av,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.da0=new B.bg("conforme as disposi\xe7\xf5es deste C\xf3digo",C.ck,C.bI,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c67=w([C.d9c,C.dbc,C.dbH,C.da0],x.n)
C.dbs=new B.bg("Para postular em ju\xedzo",C.c3,C.av,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.da3=new B.bg("\xe9 necess\xe1rio ter interesse",C.cw,C.av,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d9r=new B.bg("e legitimidade",C.cw,C.av,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cP4=w([C.dbs,C.da3,C.d9r],x.n)
C.daL=new B.bg("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c3,C.av,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.dao=new B.bg("salvo quando autorizado pelo ordenamento jur\xeddico",C.eV,C.av,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d9E=new B.bg("Havendo substitui\xe7\xe3o processual",C.ck,C.av,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d9y=new B.bg("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.eA,C.bI,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cUL=w([C.daL,C.dao,C.d9E,C.d9y],x.n)
C.daz=new B.bg("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c3,C.av,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.dav=new B.bg("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.cw,C.av,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.dac=new B.bg("da autenticidade ou da falsidade de documento",C.cw,C.av,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.cgB=w([C.daz,C.dav,C.dac],x.n)
C.dbU=new B.bg("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c3,C.av,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.daZ=new B.bg("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.eA,C.av,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cWc=w([C.dbU,C.daZ],x.n)
C.da1=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira",C.c3,C.av,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.dak=new B.bg("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.ck,C.av,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.db3=new B.bg("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.ck,C.av,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.db2=new B.bg("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.ck,C.av,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.daB=new B.bg("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c3,C.bI,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.dbG=new B.bg("ag\xeancia, filial ou sucursal",C.cw,C.bI,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.cbL=w([C.da1,C.dak,C.db3,C.db2,C.daB,C.dbG],x.n)
C.dbB=new B.bg("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c3,C.av,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d8R=new B.bg("de alimentos",C.cw,C.av,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d9H=new B.bg("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.ck,C.av,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d9w=new B.bg("o r\xe9u mantiver v\xednculos no Brasil",C.ck,C.bI,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d8Y=new B.bg("decorrentes de rela\xe7\xf5es de consumo",C.cw,C.av,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.dby=new B.bg("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.ck,C.av,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.dai=new B.bg("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.ck,C.bI,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cLp=w([C.dbB,C.d8R,C.d9H,C.d9w,C.d8Y,C.dby,C.dai],x.n)
C.d8X=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c3,C.av,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d9G=new B.bg("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.cw,C.av,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d9N=new B.bg("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.cw,C.bI,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.dbC=new B.bg("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c3,C.av,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.dbE=new B.bg("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.ck,C.bI,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.dbk=new B.bg("ainda que o titular seja de nacionalidade estrangeira",C.eA,C.bI,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.cGB=w([C.d8X,C.d9G,C.d9N,C.dbC,C.dbE,C.dbk],x.n)
C.dbw=new B.bg("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c3,C.av,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.dbi=new B.bg("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c3,C.av,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d9d=new B.bg("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eV,C.av,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d8V=new B.bg("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.eA,C.bI,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.co8=w([C.dbw,C.dbi,C.d9d,C.d8V],x.n)
C.da2=new B.bg("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c3,C.av,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.db7=new B.bg("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.cw,C.av,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.dag=new B.bg("em contrato internacional",C.ck,C.av,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d8Q=new B.bg("arguida pelo r\xe9u na contesta\xe7\xe3o",C.ck,C.av,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.dbL=new B.bg("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eV,C.av,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cpV=w([C.da2,C.db7,C.dag,C.d8Q,C.dbL],x.n)
C.dbO=new B.bg("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c3,C.av,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.da9=new B.bg("respeito \xe0s garantias do devido processo legal",C.cw,C.av,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d9g=new B.bg("igualdade de tratamento entre nacionais e estrangeiros",C.cw,C.av,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.dbM=new B.bg("assist\xeancia judici\xe1ria aos necessitados",C.eA,C.bI,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.d9Q=new B.bg("publicidade processual",C.c3,C.bI,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d9F=new B.bg("exist\xeancia de autoridade central",C.cw,C.av,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.dbh=new B.bg("poder\xe1 realizar-se com base em reciprocidade",C.ck,C.bI,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d9_=new B.bg("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c3,C.bI,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cDd=w([C.dbO,C.da9,C.d9g,C.dbM,C.d9Q,C.d9F,C.dbh,C.d9_],x.n)
C.daq=new B.bg("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c3,C.av,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.das=new B.bg("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c3,C.av,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d8U=new B.bg("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.cw,C.av,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.daU=new B.bg("concess\xe3o de medida judicial de urg\xeancia",C.cw,C.av,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.da5=new B.bg("assist\xeancia jur\xeddica internacional",C.eA,C.bI,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.dar=new B.bg("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.eA,C.av,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cmS=w([C.daq,C.das,C.d8U,C.daU,C.da5,C.dar],x.n)
C.d9u=new B.bg("Cabe aux\xedlio direto",C.c3,C.av,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.da4=new B.bg("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.ck,C.av,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.dbz=new B.bg("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.cw,C.av,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d9k=new B.bg("ju\xedzo de deliba\xe7\xe3o",C.cw,C.bI,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.ccI=w([C.d9u,C.da4,C.dbz,C.d9k],x.n)
C.d0C=new A.dy([1,C.cf6,2,C.cLy,3,C.cyi,4,C.co2,5,C.caY,6,C.cOR,7,C.ctG,8,C.cre,9,C.c5D,10,C.cfN,11,C.cJl,12,C.c6h,13,C.cuc,14,C.c6c,15,C.cr9,16,C.c67,17,C.cP4,18,C.cUL,19,C.cgB,20,C.cWc,21,C.cbL,22,C.cLp,23,C.cGB,24,C.co8,25,C.cpV,26,C.cDd,27,C.cmS,28,C.ccI],x.mv)
C.dhA={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.d0D=new A.a4(C.dhA,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.dfO={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.d0P=new A.a4(C.dfO,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.dg1={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.d1K=new A.a4(C.dg1,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.ddX={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.d2h=new A.a4(C.ddX,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.de7={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aXh=new A.E(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aVi=new A.E(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aV0=new A.E(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aUi=new A.E(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aTL=new A.E(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aYc=new A.E(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.mK=new A.a4(C.de7,[C.Ma,C.aXh,C.aVi,C.aV0,C.aUi,C.aTL,C.aYc],A.G("a4<c,E>"))
C.dfA={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.d4L=new A.a4(C.dfA,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.bdA=new B.J0("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",U.a6T)
C.bdB=new B.J0("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",U.afY)
C.bdz=new B.J0("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",U.ae1)
C.bdC=new B.J0("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",U.agh)
C.bdD=new B.J0("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",U.a6p)
C.amq=new A.dy([1,C.bdA,2,C.bdB,3,C.bdz,4,C.bdC,5,C.bdD],A.G("dy<p,J0>"))
C.d9O=new B.bg("N\xe3o h\xe1 crime",C.c3,C.av,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d9o=new B.bg("lei anterior",C.cw,C.av,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.dal=new B.bg("que o defina",C.ck,C.bI,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.daY=new B.bg("N\xe3o h\xe1 pena",C.c3,C.av,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.dbQ=new B.bg("pr\xe9via comina\xe7\xe3o legal",C.cw,C.av,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.cby=w([C.d9O,C.d9o,C.dal,C.daY,C.dbQ],x.n)
C.d9p=new B.bg("Ningu\xe9m pode ser punido",C.c3,C.av,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.dan=new B.bg("lei posterior",C.cw,C.av,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.db0=new B.bg("deixa de considerar crime",C.ck,C.av,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.dba=new B.bg("cessando",C.lT,C.bI,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.dat=new B.bg("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lT,C.av,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.dbf=new B.bg("de qualquer modo favorecer o agente",C.ck,C.av,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.dbY=new B.bg("aplica-se aos fatos anteriores",C.c3,C.av,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.dap=new B.bg("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.eA,C.av,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c9_=w([C.d9p,C.dan,C.db0,C.dba,C.dat,C.dbf,C.dbY,C.dap],x.n)
C.d9C=new B.bg("lei excepcional ou tempor\xe1ria",C.cw,C.av,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.dbu=new B.bg("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.ck,C.bI,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.daj=new B.bg("cessadas as circunst\xe2ncias que a determinaram",C.ck,C.bI,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.daK=new B.bg("aplica-se ao fato praticado durante sua vig\xeancia",C.c3,C.av,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d9P=new B.bg("durante sua vig\xeancia",C.eA,C.av,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.chu=w([C.d9C,C.dbu,C.daj,C.daK,C.d9P],x.n)
C.dah=new B.bg("Considera-se praticado o crime",C.c3,C.av,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.dbV=new B.bg("momento da a\xe7\xe3o ou omiss\xe3o",C.cw,C.av,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.dbx=new B.bg("ainda que outro seja o momento do resultado",C.eV,C.av,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cJq=w([C.dah,C.dbV,C.dbx],x.n)
C.d9K=new B.bg("Aplica-se a lei brasileira",C.c3,C.av,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d92=new B.bg("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eV,C.bI,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.dbv=new B.bg("crime cometido no territ\xf3rio nacional",C.ck,C.av,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.daN=new B.bg("extens\xe3o do territ\xf3rio nacional",C.cw,C.av,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d9D=new B.bg("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.ck,C.bI,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.daf=new B.bg("onde quer que se encontrem",C.eA,C.av,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.dbg=new B.bg("mercantes ou de propriedade privada",C.ck,C.bI,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.dbl=new B.bg("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.ck,C.av,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.dbr=new B.bg("tamb\xe9m aplic\xe1vel a lei brasileira",C.c3,C.bI,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d93=new B.bg("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.ck,C.av,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d91=new B.bg("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.ck,C.bI,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.dbo=new B.bg("porto ou mar territorial do Brasil",C.ck,C.bI,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.ccb=w([C.d9K,C.d92,C.dbv,C.daN,C.d9D,C.daf,C.dbg,C.dbl,C.dbr,C.d93,C.d91,C.dbo],x.n)
C.d50=new A.dy([1,C.cby,2,C.c9_,3,C.chu,4,C.cJq,5,C.ccb],x.mv)
C.df7={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.Hc={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c82=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.cfK=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.cbA=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.cyJ=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.cpn=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.c0={titulo:0,colunas:1,linhas:2}
C.cUA=w(["Momento","Quem age"],x.s)
C.cIB=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cBO=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.coB=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cjG=w([C.cIB,C.cBO,C.coB],x.E)
C.d5i=new A.a4(C.c0,["Quem faz o qu\xea",C.cUA,C.cjG],x.M)
C.bP={titulo:0,itens:1,nota:2}
C.cDI=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.d3Y=new A.a4(C.bP,["Quem come\xe7a",C.cDI,"Sem pedido, sem processo."],x.M)
C.cGg=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.d3p=new A.a4(C.bP,["Quem toca",C.cGg,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.cvH=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.d3n=new A.a4(C.bP,["Exce\xe7\xe3o da lei",C.cvH,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cFt=w([C.d3Y,C.d3p,C.d3n],x.J)
C.d7D=new A.a4(C.Hc,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c82,C.cfK,y.d,C.cbA,C.cyJ,C.cpn,C.d5i,C.cFt],x.M)
C.He={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.csa=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.clK=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cY4=w(["Parte","Papel no caso"],x.s)
C.cmm=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.cku=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.cnU=w(["Juiz","Toca as etapas e decide"],x.s)
C.cBE=w([C.cmm,C.cku,C.cnU],x.E)
C.d5b=new A.a4(C.c0,["No caso da Marina",C.cY4,C.cBE],x.M)
C.d6J=new A.a4(C.He,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.csa,C.clK,C.d5b],x.M)
C.cRi=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.d6j=new A.a4(C.df7,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d7D,C.d6J,C.cRi,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.de6={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.Rx=new A.a4(C.de6,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.e7={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fZ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cqF=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.cnO=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c8s=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cLY=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.d3B=new A.a4(C.bP,["Quem exerce",C.cLY,"Dois andares do mesmo poder de julgar."],x.M)
C.cdz=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.d3m=new A.a4(C.bP,["Onde exerce",C.cdz,"O pa\xeds inteiro coberto."],x.M)
C.clY=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.d3E=new A.a4(C.bP,["Como exerce",C.clY,"Poder com regra, n\xe3o vontade solta."],x.M)
C.com=w([C.d3B,C.d3m,C.d3E],x.J)
C.cL2=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cPh=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cqu=w(["Quem","O que faz"],x.s)
C.cSQ=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cSt=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cDa=w(["Os dois","Exercem conforme o CPC"],x.s)
C.cgL=w([C.cSQ,C.cSt,C.cDa],x.E)
C.d5K=new A.a4(C.c0,["Juiz e tribunal",C.cqu,C.cgL],x.M)
C.d15=new A.a4(C.fZ,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cqF,C.cnO,y.p,C.c8s,C.com,C.cL2,C.cPh,C.d5K],x.M)
C.eP={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.cGY=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cmq=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.ceu=w(["Etapa","Quem exerceu"],x.s)
C.cs5=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c6E=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cZ2=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.cyV=w([C.cs5,C.c6E,C.cZ2],x.E)
C.d5J=new A.a4(C.c0,["No caso do seu Ant\xf4nio",C.ceu,C.cyV],x.M)
C.d2a=new A.a4(C.eP,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.cGY,C.cmq,C.d5J],x.M)
C.chq=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d7V=new A.a4(C.e7,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.d15,C.d2a,C.chq,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cl_=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cuq=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.chD=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cU2=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.d3G=new A.a4(C.bP,["Im\xf3vel aqui",C.cU2,"A terra manda no foro."],x.M)
C.cln=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.d3w=new A.a4(C.bP,["Heran\xe7a aqui",C.cln,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c6I=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.d3q=new A.a4(C.bP,["Partilha aqui",C.c6I,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cPs=w([C.d3G,C.d3w,C.d3q],x.J)
C.cEp=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cPl=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.c5h=w(["Mat\xe9ria","Regra"],x.s)
C.cP0=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cXr=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.cbT=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c6G=w([C.cP0,C.cXr,C.cbT],x.E)
C.d5l=new A.a4(C.c0,["Compet\xeancia exclusiva do art. 23",C.c5h,C.c6G],x.M)
C.d12=new A.a4(C.fZ,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.cl_,C.cuq,y.o,C.chD,C.cPs,C.cEp,C.cPl,C.d5l],x.M)
C.ccX=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cK_=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.acG=w(["Fato","Consequ\xeancia"],x.s)
C.cJh=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c69=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cWZ=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.cbG=w([C.cJh,C.c69,C.cWZ],x.E)
C.d5w=new A.a4(C.c0,["No caso da Beatriz",C.acG,C.cbG],x.M)
C.d24=new A.a4(C.eP,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.ccX,C.cK_,C.d5w],x.M)
C.czS=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d7W=new A.a4(C.e7,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.d12,C.d24,C.czS,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.Hd={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.cGC=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cEm=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eQ={itens:0,nota:1,titulo:2}
C.cX_=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.d4p=new A.a4(C.eQ,[C.cX_,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cTJ=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.d4E=new A.a4(C.eQ,[C.cTJ,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.co9=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.d4l=new A.a4(C.eQ,[C.co9,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.cco=w([C.d4p,C.d4E,C.d4l],x.J)
C.cwF=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.cpI=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.c9U=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.aau=w(["Ponto","Regra"],x.s)
C.c9L=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cQe=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.ceo=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.chV=w([C.c9L,C.cQe,C.ceo],x.E)
C.d5U=new A.a4(C.c0,["Surpresa proibida",C.aau,C.chV],x.M)
C.d1O=new A.a4(C.Hd,[y.d,C.cGC,C.cEm,C.cco,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cwF,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.cpI,C.c9U,C.d5U],x.M)
C.chG=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.cgR=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cua=w(["Momento","O que aconteceu"],x.s)
C.ch1=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cn9=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.cbY=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cVH=w([C.ch1,C.cn9,C.cbY],x.E)
C.d5p=new A.a4(C.c0,["No sal\xe3o do Roberto",C.cua,C.cVH],x.M)
C.d29=new A.a4(C.eP,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.chG,C.cgR,C.d5p],x.M)
C.c8G=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d7X=new A.a4(C.e7,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.d1O,C.d29,C.c8G,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.ckC=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cmi=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cMu=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cqb=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.d41=new A.a4(C.bP,["Interesse",C.cqb,"Processo precisa servir para alguma coisa."],x.M)
C.cPv=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.d4d=new A.a4(C.bP,["Legitimidade",C.cPv,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.cyy=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.d3C=new A.a4(C.bP,["Sem um dos dois",C.cyy,"A porta fecha na entrada."],x.M)
C.ctp=w([C.d41,C.d4d,C.d3C],x.J)
C.cLe=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.coD=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cSE=w(["Requisito","Pergunta que responde"],x.s)
C.cfH=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c75=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cHq=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.ckM=w([C.cfH,C.c75,C.cHq],x.E)
C.d5A=new A.a4(C.c0,["Interesse e legitimidade",C.cSE,C.ckM],x.M)
C.d0Z=new A.a4(C.fZ,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.ckC,C.cmi,y.p,C.cMu,C.ctp,C.cLe,C.coD,C.d5A],x.M)
C.cpe=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.csX=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.caA=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c5T=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cYh=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cIZ=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cEH=w([C.c5T,C.cYh,C.cIZ],x.E)
C.d5F=new A.a4(C.c0,["No caso da Renata",C.caA,C.cEH],x.M)
C.d25=new A.a4(C.eP,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cpe,C.csX,C.d5F],x.M)
C.ck3=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d7Y=new A.a4(C.e7,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.d0Z,C.d25,C.ck3,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cEB=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cDC=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.cgf=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.cbo=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.d3A=new A.a4(C.bP,["As garantias",C.cbo,"Cooperar n\xe3o atropela direitos."],x.M)
C.ctU=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.d3R=new A.a4(C.bP,["O canal",C.ctU,"Pedido tem caminho oficial."],x.M)
C.cXV=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.d3N=new A.a4(C.bP,["Os limites",C.cXV,"A ponte tem regras e fronteira."],x.M)
C.cOW=w([C.d3A,C.d3R,C.d3N],x.J)
C.cRX=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c6W=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cWs=w(["Base","Como funciona"],x.s)
C.coZ=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cRn=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cXF=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cqN=w([C.coZ,C.cRn,C.cXF],x.E)
C.d55=new A.a4(C.c0,["As bases do art. 26",C.cWs,C.cqN],x.M)
C.d1_=new A.a4(C.fZ,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cEB,C.cDC,y.k,C.cgf,C.cOW,C.cRX,C.c6W,C.d55],x.M)
C.ceU=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.cpJ=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cFg=w(["Garantia","Onde aparece"],x.s)
C.cfJ=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.ckn=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cUs=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c6T=w([C.cfJ,C.ckn,C.cUs],x.E)
C.d5q=new A.a4(C.c0,["No caso do Paulo",C.cFg,C.c6T],x.M)
C.d22=new A.a4(C.eP,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.ceU,C.cpJ,C.d5q],x.M)
C.crV=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d7Z=new A.a4(C.e7,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.d1_,C.d22,C.crV,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cYD=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cHx=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.c58=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cpU=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.d3y=new A.a4(C.bP,["Regra",C.cpU,"O dono decide pelo direito dele."],x.M)
C.cLS=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.d4_=new A.a4(C.bP,["Exce\xe7\xe3o",C.cLS,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c5I=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.d48=new A.a4(C.bP,["Substitu\xeddo",C.c5I,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cCV=w([C.d3y,C.d4_,C.d48],x.J)
C.cXL=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cnh=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.cjU=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.cax=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.cqY=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c8U=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.ctj=w([C.cax,C.cqY,C.c8U],x.E)
C.d5S=new A.a4(C.c0,["Regra e exce\xe7\xe3o",C.cjU,C.ctj],x.M)
C.d0Y=new A.a4(C.fZ,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cYD,C.cHx,y.p,C.c58,C.cCV,C.cXL,C.cnh,C.d5S],x.M)
C.cmJ=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.cgu=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.cfp=w(["Quem","Papel no processo"],x.s)
C.c8Q=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cVx=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cxV=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cPR=w([C.c8Q,C.cVx,C.cxV],x.E)
C.d5f=new A.a4(C.c0,["No caso do Jorge",C.cfp,C.cPR],x.M)
C.d28=new A.a4(C.eP,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cmJ,C.cgu,C.d5f],x.M)
C.cYa=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d8_=new A.a4(C.e7,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.d0Y,C.d28,C.cYa,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cav=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.cgs=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cHv=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cl5=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.d3x=new A.a4(C.bP,["Onde entra",C.cl5,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cqk=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.d3s=new A.a4(C.bP,["Como entra",C.cqk,"Reserva que completa, n\xe3o substitui."],x.M)
C.c9s=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.d3r=new A.a4(C.bP,["Limite",C.c9s,"Ajuda s\xf3 onde cabe."],x.M)
C.cqi=w([C.d3x,C.d3s,C.d3r],x.J)
C.csW=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.cjF=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.cbn=w(["Jeito","O que faz"],x.s)
C.ch9=w(["Supletiva","Completa a regra que falta"],x.s)
C.cEO=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cWp=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.csk=w([C.ch9,C.cEO,C.cWp],x.E)
C.d5a=new A.a4(C.c0,["Supletiva e subsidi\xe1ria",C.cbn,C.csk],x.M)
C.d13=new A.a4(C.fZ,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.cav,C.cgs,y.g,C.cHv,C.cqi,C.csW,C.cjF,C.d5a],x.M)
C.cDH=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.clW=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.agr=w(["Ponto","Regra aplicada"],x.s)
C.czq=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.chh=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cMh=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cmd=w([C.czq,C.chh,C.cMh],x.E)
C.d5u=new A.a4(C.c0,["No caso da S\xf4nia",C.agr,C.cmd],x.M)
C.d1V=new A.a4(C.eP,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cDH,C.clW,C.d5u],x.M)
C.cw3=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d80=new A.a4(C.e7,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.d13,C.d1V,C.cw3,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c7n=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.cf0=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cJg=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cGl=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.d44=new A.a4(C.bP,["Regra geral",C.cGl,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.csR=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.d3v=new A.a4(C.bP,["Exce\xe7\xe3o",C.csR,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cu3=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.d43=new A.a4(C.bP,["N\xe3o afasta",C.cu3,"Contrato n\xe3o vira tratado."],x.M)
C.cmk=w([C.d44,C.d3v,C.d43],x.J)
C.c6b=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.cgY=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cWB=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.ceW=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.clm=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cqg=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.chO=w([C.ceW,C.clm,C.cqg],x.E)
C.d5C=new A.a4(C.c0,["Regra e exce\xe7\xe3o",C.cWB,C.chO],x.M)
C.d0Q=new A.a4(C.fZ,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c7n,C.cf0,y.g,C.cJg,C.cmk,C.c6b,C.cgY,C.d5C],x.M)
C.cVd=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.ce8=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.cvD=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cyt=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cvt=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cMs=w([C.cvD,C.cyt,C.cvt],x.E)
C.d5g=new A.a4(C.c0,["No caso da Beatriz",C.agr,C.cMs],x.M)
C.d23=new A.a4(C.eP,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cVd,C.ce8,C.d5g],x.M)
C.cUP=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d81=new A.a4(C.e7,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.d0Q,C.d23,C.cUP,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cFq=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.coU=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.ctS=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.cbw=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.d3K=new A.a4(C.bP,["Alimentos",C.cbw,"Quem precisa receber fica protegido."],x.M)
C.cLT=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.d3W=new A.a4(C.bP,["Consumo",C.cLT,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cJz=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.d3F=new A.a4(C.bP,["Submiss\xe3o",C.cJz,"Quem aceita, responde aqui."],x.M)
C.cQd=w([C.d3K,C.d3W,C.d3F],x.J)
C.cn2=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cBS=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cLX=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cHz=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c90=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.cdN=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c5J=w([C.cHz,C.c90,C.cdN],x.E)
C.d5v=new A.a4(C.c0,["As tr\xeas frentes do art. 22",C.cLX,C.c5J],x.M)
C.d14=new A.a4(C.fZ,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cFq,C.coU,y.o,C.ctS,C.cQd,C.cn2,C.cBS,C.d5v],x.M)
C.co3=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cOn=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cwb=w(["Porta do art. 22","Como se abre"],x.s)
C.ct2=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.chL=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cSz=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.crU=w([C.ct2,C.chL,C.cSz],x.E)
C.d5P=new A.a4(C.c0,["No caso da Juliana",C.cwb,C.crU],x.M)
C.d2_=new A.a4(C.eP,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.co3,C.cOn,C.d5P],x.M)
C.ca2=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d82=new A.a4(C.e7,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.d14,C.d2_,C.ca2,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cfi=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cC6=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.czm=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cTv=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.d4w=new A.a4(C.eQ,[C.cTv,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cSA=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.d4y=new A.a4(C.eQ,[C.cSA,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.ctD=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.d4o=new A.a4(C.eQ,[C.ctD,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.caU=w([C.d4w,C.d4y,C.d4o],x.J)
C.ciA=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.cb4=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.ceb=w(["Conduta","Resultado"],x.s)
C.c9z=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.ceg=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.cgr=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.cc9=w([C.c9z,C.ceg,C.cgr],x.E)
C.d59=new A.a4(C.c0,["Jogo limpo e jogo sujo",C.ceb,C.cc9],x.M)
C.d0U=new A.a4(C.fZ,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.cfi,C.cC6,y.d,C.czm,C.caU,C.ciA,C.cb4,C.d59],x.M)
C.cYM=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.ciL=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.cob=w(["Pe\xe7a","O que provou"],x.s)
C.ctd=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.cb5=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cJs=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.coo=w([C.ctd,C.cb5,C.cJs],x.E)
C.d5G=new A.a4(C.c0,["No caso da Renata",C.cob,C.coo],x.M)
C.d2b=new A.a4(C.eP,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cYM,C.ciL,C.d5G],x.M)
C.czv=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d83=new A.a4(C.e7,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.d0U,C.d2b,C.czv,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.ccf=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.c5b=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.cfz=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.cvF=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.d3D=new A.a4(C.bP,["A cl\xe1usula",C.cvF,"O combinado aponta para fora."],x.M)
C.cs1=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.d4b=new A.a4(C.bP,["O momento",C.cs1,"A defesa precisa levantar o ponto."],x.M)
C.cVW=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.d3l=new A.a4(C.bP,["O limite",C.cVW,"Nem toda causa pode ser exportada."],x.M)
C.cU8=w([C.d3D,C.d4b,C.d3l],x.J)
C.ciz=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.cbf=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.cot=w(["Requisito","Efeito"],x.s)
C.c68=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.cGV=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.ck4=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cQG=w([C.c68,C.cGV,C.ck4],x.E)
C.d5O=new A.a4(C.c0,["Quando o Brasil sai da causa",C.cot,C.cQG],x.M)
C.d10=new A.a4(C.fZ,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.ccf,C.c5b,y.o,C.cfz,C.cU8,C.ciz,C.cbf,C.d5O],x.M)
C.cn4=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.cfk=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.cgN=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.cgw=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.cde=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cwL=w([C.cgN,C.cgw,C.cde],x.E)
C.d52=new A.a4(C.c0,["No caso da Helena",C.acG,C.cwL],x.M)
C.d27=new A.a4(C.eP,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cn4,C.cfk,C.d52],x.M)
C.cPe=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d84=new A.a4(C.e7,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.d10,C.d27,C.cPe,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c9E=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.ctP=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c6_=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.ckm=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.d42=new A.a4(C.bP,["R\xe9u aqui",C.ckm,"A pessoa responde onde mora ou se instala."],x.M)
C.ctl=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.d4g=new A.a4(C.bP,["Obriga\xe7\xe3o aqui",C.ctl,"O cumprimento puxa o processo."],x.M)
C.cG6=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.d3J=new A.a4(C.bP,["Fato ou ato aqui",C.cG6,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cOO=w([C.d42,C.d4g,C.d3J],x.J)
C.cno=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cNG=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cHZ=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.ckU=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c6w=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.cl8=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.ctX=w([C.ckU,C.c6w,C.cl8],x.E)
C.d51=new A.a4(C.c0,["As tr\xeas liga\xe7\xf5es do art. 21",C.cHZ,C.ctX],x.M)
C.d0T=new A.a4(C.fZ,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c9E,C.ctP,y.o,C.c6_,C.cOO,C.cno,C.cNG,C.d51],x.M)
C.cfl=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c5K=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cOm=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cFB=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cBV=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cTZ=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.cdL=w([C.cFB,C.cBV,C.cTZ],x.E)
C.d5k=new A.a4(C.c0,["No caso da Camila",C.cOm,C.cdL],x.M)
C.d20=new A.a4(C.eP,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.cfl,C.c5K,C.d5k],x.M)
C.ce_=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d85=new A.a4(C.e7,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.d0T,C.d20,C.ce_,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cHg=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.ckc=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cpY=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.cs7=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.d49=new A.a4(C.bP,["Regra",C.cs7,"A porta n\xe3o fecha com o dano."],x.M)
C.cSj=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.d3H=new A.a4(C.bP,["Utilidade",C.cSj,"Declarar continua servindo."],x.M)
C.cRs=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.d47=new A.a4(C.bP,["N\xe3o confunda",C.cRs,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cEd=w([C.d49,C.d3H,C.d47],x.J)
C.cwJ=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cYB=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.cdw=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.ccD=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cZ0=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.cvP=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cY9=w([C.ccD,C.cZ0,C.cvP],x.E)
C.d5Q=new A.a4(C.c0,["Antes e depois da viola\xe7\xe3o",C.cdw,C.cY9],x.M)
C.d0S=new A.a4(C.fZ,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.cHg,C.ckc,y.p,C.cpY,C.cEd,C.cwJ,C.cYB,C.d5Q],x.M)
C.ciF=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cp0=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.cg2=w(["Fato","Efeito"],x.s)
C.cY3=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cRm=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cPp=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.cck=w([C.cY3,C.cRm,C.cPp],x.E)
C.d5I=new A.a4(C.c0,["No caso do Thiago",C.cg2,C.cck],x.M)
C.d1X=new A.a4(C.eP,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.ciF,C.cp0,C.d5I],x.M)
C.czK=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d86=new A.a4(C.e7,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.d0S,C.d1X,C.czK,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cTs=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.cpf=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.czT=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c9D=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.d4c=new A.a4(C.bP,["Comunicar e provar",C.c9D,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c5F=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.d40=new A.a4(C.bP,["Decidir e cumprir",C.c5F,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cJk=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.d3I=new A.a4(C.bP,["Apoiar e completar",C.cJk,"A lista fecha sem abrir para o proibido."],x.M)
C.cVv=w([C.d4c,C.d40,C.d3I],x.J)
C.cSo=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cEJ=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cme=w(["Objeto","Exemplo"],x.s)
C.cN8=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.cga=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cu0=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.clp=w([C.cN8,C.cga,C.cu0],x.E)
C.d5n=new A.a4(C.c0,["Os objetos do art. 27",C.cme,C.clp],x.M)
C.d16=new A.a4(C.fZ,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cTs,C.cpf,y.k,C.czT,C.cVv,C.cSo,C.cEJ,C.d5n],x.M)
C.cpw=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.ccg=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.ctT=w(["Objeto","Como aparece"],x.s)
C.ctt=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cSr=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.cfx=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cqT=w([C.ctt,C.cSr,C.cfx],x.E)
C.d5e=new A.a4(C.c0,["No caso da L\xedvia",C.ctT,C.cqT],x.M)
C.d1W=new A.a4(C.eP,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.cpw,C.ccg,C.d5e],x.M)
C.cTB=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d87=new A.a4(C.e7,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.d16,C.d1W,C.cTB,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cLa=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cna=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.cd7=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.c9W=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.d3T=new A.a4(C.bP,["Passado",C.c9W,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.cdl=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.d3u=new A.a4(C.bP,["Futuro",C.cdl,"Processo velho, regra nova daqui para frente."],x.M)
C.cgF=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.d4e=new A.a4(C.bP,["Cuidado",C.cgF,"Isolamento dos atos processuais."],x.M)
C.cuZ=w([C.d3T,C.d3u,C.d4e],x.J)
C.cn_=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cZa=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cnb=w(["Momento","Regra que vale"],x.s)
C.cVp=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cIo=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cYj=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.cgI=w([C.cVp,C.cIo,C.cYj],x.E)
C.d5B=new A.a4(C.c0,["Antes e depois da regra nova",C.cnb,C.cgI],x.M)
C.d11=new A.a4(C.fZ,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cLa,C.cna,y.g,C.cd7,C.cuZ,C.cn_,C.cZa,C.d5B],x.M)
C.c6Y=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.cdV=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.ccQ=w(["Ato","Destino"],x.s)
C.cL_=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.ckN=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cQz=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cu6=w([C.cL_,C.ckN,C.cQz],x.E)
C.d58=new A.a4(C.c0,["No caso do Andr\xe9",C.ccQ,C.cu6],x.M)
C.d21=new A.a4(C.eP,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c6Y,C.cdV,C.d58],x.M)
C.cpl=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d88=new A.a4(C.e7,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.d11,C.d21,C.cpl,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ccH=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.cpx=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cOI=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c7e=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.d4u=new A.a4(C.eQ,[C.c7e,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.chE=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.d4C=new A.a4(C.eQ,[C.chE,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.ck9=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.d4D=new A.a4(C.eQ,[C.ck9,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cFb=w([C.d4u,C.d4C,C.d4D],x.J)
C.cWS=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cRK=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.crq=w(["Quem","Como coopera"],x.s)
C.c71=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cmR=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.cA2=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.cg0=w([C.c71,C.cmR,C.cA2],x.E)
C.d5t=new A.a4(C.c0,["Cada um faz a sua parte",C.crq,C.cg0],x.M)
C.d0W=new A.a4(C.fZ,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.ccH,C.cpx,y.d,C.cOI,C.cFb,C.cWS,C.cRK,C.d5t],x.M)
C.cqE=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.cdb=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cCB=w(["Lado","O que entregou"],x.s)
C.coH=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.cfm=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cp6=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cOX=w([C.coH,C.cfm,C.cp6],x.E)
C.d5T=new A.a4(C.c0,["No caso da Paula",C.cCB,C.cOX],x.M)
C.d2e=new A.a4(C.eP,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cqE,C.cdb,C.d5T],x.M)
C.cxk=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d89=new A.a4(C.e7,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.d0W,C.d2e,C.cxk,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.cbm=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.ccP=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.ckq=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cY5=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cDb=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cn0=w(["Pe\xe7a","Papel"],x.s)
C.cth=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.cyo=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cqG=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.cae=w([C.cth,C.cyo,C.cqG],x.E)
C.d53=new A.a4(C.c0,["A r\xe9gua e o caminho",C.cn0,C.cae],x.M)
C.cSY=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.d3L=new A.a4(C.bP,["A r\xe9gua",C.cSY,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c6X=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.d3U=new A.a4(C.bP,["Direitos no caminho",C.c6X,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.cjO=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.d4a=new A.a4(C.bP,["Se ferir",C.cjO,"Processo injusto n\xe3o se sustenta."],x.M)
C.cWN=w([C.d3L,C.d3U,C.d4a],x.J)
C.d7E=new A.a4(C.Hc,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.cbm,C.ccP,y.d,C.ckq,C.cY5,C.cDb,C.d53,C.cWN],x.M)
C.ciI=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c92=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.ck1=w(["Lado","Direito"],x.s)
C.cbC=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cq_=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.ce5=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cQY=w([C.cbC,C.cq_,C.ce5],x.E)
C.d5y=new A.a4(C.c0,["Na audi\xeancia da L\xfacia",C.ck1,C.cQY],x.M)
C.d6K=new A.a4(C.He,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.ciI,C.c92,C.d5y],x.M)
C.cxA=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d8a=new A.a4(C.e7,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d7E,C.d6K,C.cxA,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.cbB=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cPf=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cCU=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.d4n=new A.a4(C.eQ,[C.cCU,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cFk=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.d4t=new A.a4(C.eQ,[C.cFk,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cLM=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.d4H=new A.a4(C.eQ,[C.cLM,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.csq=w([C.d4n,C.d4t,C.d4H],x.J)
C.cOx=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cDY=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cFG=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.chl=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c6K=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cVc=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.cdU=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.cdo=w([C.c6K,C.cVc,C.cdU],x.E)
C.d54=new A.a4(C.c0,["A fila da senten\xe7a",C.chl,C.cdo],x.M)
C.d1N=new A.a4(C.Hd,[y.d,C.cbB,C.cPf,C.csq,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cOx,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cDY,C.cFG,C.d54],x.M)
C.c9O=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c9B=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cLi=w(["Momento","Posi\xe7\xe3o"],x.s)
C.cct=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.cfM=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cHC=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cCX=w([C.cct,C.cfM,C.cHC],x.E)
C.d5o=new A.a4(C.c0,["Na fila do Carlos",C.cLi,C.cCX],x.M)
C.d1Z=new A.a4(C.eP,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c9O,C.c9B,C.d5o],x.M)
C.cko=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d8b=new A.a4(C.e7,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.d1N,C.d1Z,C.cko,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cbS=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c94=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cEi=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.d4x=new A.a4(C.eQ,[C.cEi,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cyd=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.d4B=new A.a4(C.eQ,[C.cyd,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.cjM=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.d4r=new A.a4(C.eQ,[C.cjM,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.czP=w([C.d4x,C.d4B,C.d4r],x.J)
C.cgM=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c6L=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.cGF=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.cos=w(["Regra","Efeito"],x.s)
C.cwd=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cm8=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.cex=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.ceV=w([C.cwd,C.cm8,C.cex],x.E)
C.d5E=new A.a4(C.c0,["Porta e motivo",C.cos,C.ceV],x.M)
C.d1P=new A.a4(C.Hd,[y.d,C.cbS,C.c94,C.czP,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.cgM,"Entenda o art. 11: porta aberta e motivo escrito",C.c6L,C.cGF,C.d5E],x.M)
C.cT3=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c5z=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cwq=w(["Caso","Como foi"],x.s)
C.cIq=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.cj9=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cud=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cZ4=w([C.cIq,C.cj9,C.cud],x.E)
C.d5c=new A.a4(C.c0,["Nos dois julgamentos",C.cwq,C.cZ4],x.M)
C.d2c=new A.a4(C.eP,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cT3,C.c5z,C.d5c],x.M)
C.clJ=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d8c=new A.a4(C.e7,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.d1P,C.d2c,C.clJ,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cOH=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.cgq=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cIc=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.d4s=new A.a4(C.eQ,[C.cIc,"Primeiro ouve, depois decide.","A regra"],x.M)
C.cnL=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.d4v=new A.a4(C.eQ,[C.cnL,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cuA=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.d4q=new A.a4(C.eQ,[C.cuA,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.ckB=w([C.d4s,C.d4v,C.d4q],x.J)
C.crh=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.ccy=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.cch=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cPo=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cL6=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cCF=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cuz=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.ccY=w([C.cL6,C.cCF,C.cuz],x.E)
C.d5m=new A.a4(C.c0,["Regra e exce\xe7\xf5es",C.cPo,C.ccY],x.M)
C.d1M=new A.a4(C.Hd,[y.d,C.cOH,C.cgq,C.ckB,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.crh,"Entenda o art. 9: primeiro ouve, depois decide contra",C.ccy,C.cch,C.d5m],x.M)
C.cV6=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cSe=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cMW=w(["Caso","Ordem da oitiva"],x.s)
C.cKT=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cG0=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cIp=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c8V=w([C.cKT,C.cG0,C.cIp],x.E)
C.d5M=new A.a4(C.c0,["Na semana da Camila",C.cMW,C.c8V],x.M)
C.d2f=new A.a4(C.eP,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cV6,C.cSe,C.d5M],x.M)
C.cg3=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d8d=new A.a4(C.e7,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.d1M,C.d2f,C.cg3,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cFd=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cTt=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cHw=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cEE=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.d3Q=new A.a4(C.bP,["O pedido",C.cEE,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.cvM=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.d3O=new A.a4(C.bP,["O que n\xe3o existe",C.cvM,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.ck_=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.d4h=new A.a4(C.bP,["O caminho",C.ck_,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cZ5=w([C.d3Q,C.d3O,C.d4h],x.J)
C.cbt=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c9e=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.c9Q=w(["Situa\xe7\xe3o","Via"],x.s)
C.cqr=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.cpj=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cHr=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cwv=w([C.cqr,C.cpj,C.cHr],x.E)
C.d5H=new A.a4(C.c0,["Aux\xedlio direto ou homologa\xe7\xe3o",C.c9Q,C.cwv],x.M)
C.d0X=new A.a4(C.fZ,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cFd,C.cTt,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cHw,C.cZ5,C.cbt,C.c9e,C.d5H],x.M)
C.cpu=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.csL=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.cgU=w(["Elemento","Consequ\xeancia"],x.s)
C.cCR=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.cl9=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cpR=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cUh=w([C.cCR,C.cl9,C.cpR],x.E)
C.d5x=new A.a4(C.c0,["No caso da testemunha",C.cgU,C.cUh],x.M)
C.d2d=new A.a4(C.eP,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.cpu,C.csL,C.d5x],x.M)
C.cCS=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d8e=new A.a4(C.e7,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.d0X,C.d2d,C.cCS,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cni=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cXS=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cFc=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cHE=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cWv=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cq2=w(["Etapa","O que entrega"],x.s)
C.cY6=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.cfD=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cUQ=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.cc2=w([C.cY6,C.cfD,C.cUQ],x.E)
C.d57=new A.a4(C.c0,["Ganhar de verdade",C.cq2,C.cc2],x.M)
C.chd=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.d3t=new A.a4(C.bP,["Completa",C.chd,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.cbs=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.d3S=new A.a4(C.bP,["No tempo justo",C.cbs,"Nem atropelo, nem eternidade."],x.M)
C.ckY=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.d3V=new A.a4(C.bP,["De verdade",C.ckY,"Ganhar \xe9 receber."],x.M)
C.cz3=w([C.d3t,C.d3S,C.d3V],x.J)
C.d7F=new A.a4(C.Hc,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cni,C.cXS,y.d,C.cFc,C.cHE,C.cWv,C.d57,C.cz3],x.M)
C.ci0=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c5v=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.cft=w(["Etapa","Resultado"],x.s)
C.crO=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cwy=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cHl=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cqC=w([C.crO,C.cwy,C.cHl],x.E)
C.d5h=new A.a4(C.c0,["No caso da dona Cleusa",C.cft,C.cqC],x.M)
C.d6I=new A.a4(C.He,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.ci0,C.c5v,C.d5h],x.M)
C.cab=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d8f=new A.a4(C.e7,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d7F,C.d6I,C.cab,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.cym=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.cfw=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cLj=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cq0=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.d4k=new A.a4(C.eQ,[C.cq0,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.cgO=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.d4m=new A.a4(C.eQ,[C.cgO,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cLO=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.d4z=new A.a4(C.eQ,[C.cLO,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cLU=w([C.d4k,C.d4m,C.d4z],x.J)
C.ckr=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.cA5=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c8c=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.coj=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.cc3=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cMt=w([C.c8c,C.coj,C.cc3],x.E)
C.d5L=new A.a4(C.c0,["Mesmas chances",C.aau,C.cMt],x.M)
C.d0R=new A.a4(C.fZ,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.cym,C.cfw,y.d,C.cLj,C.cLU,C.ckr,C.cA5,C.d5L],x.M)
C.ch7=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cli=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cQF=w(["Momento","Direito garantido"],x.s)
C.css=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cNW=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cYf=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.ceS=w([C.css,C.cNW,C.cYf],x.E)
C.d5D=new A.a4(C.c0,["Na causa da S\xf4nia",C.cQF,C.ceS],x.M)
C.d1T=new A.a4(C.eP,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.ch7,C.cli,C.d5D],x.M)
C.ccw=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d8g=new A.a4(C.e7,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.d0R,C.d1T,C.ccw,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5x=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cm4=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cYv=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cqp=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cIi=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cqv=w(["Caminho","Como funciona"],x.s)
C.cPG=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cQ7=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c5s=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.cc4=w([C.cPG,C.cQ7,C.c5s],x.E)
C.d5N=new A.a4(C.c0,["Caminhos de solu\xe7\xe3o",C.cqv,C.cc4],x.M)
C.cvV=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.d3X=new A.a4(C.bP,["Porta aberta",C.cvV,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cOw=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.d3P=new A.a4(C.bP,["Sem briga",C.cOw,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cu4=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.d3o=new A.a4(C.bP,["Arbitragem",C.cu4,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cWP=w([C.d3X,C.d3P,C.d3o],x.J)
C.d7G=new A.a4(C.Hc,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c5x,C.cm4,y.d,C.cYv,C.cqp,C.cIi,C.d5N,C.cWP],x.M)
C.cpQ=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.cay=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cVt=w(["Momento","O que vale"],x.s)
C.cWq=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cLA=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cVU=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.ca9=w([C.cWq,C.cLA,C.cVU],x.E)
C.d5R=new A.a4(C.c0,["No caso do muro",C.cVt,C.ca9],x.M)
C.d6H=new A.a4(C.He,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.cpQ,C.cay,C.d5R],x.M)
C.c9F=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d8h=new A.a4(C.e7,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d7G,C.d6H,C.c9F,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.cpM=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cUy=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.cz2=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cKS=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.d46=new A.a4(C.bP,["Rela\xe7\xe3o jur\xeddica",C.cKS,"O juiz diz como as coisas s\xe3o."],x.M)
C.cJD=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.d3Z=new A.a4(C.bP,["Documento",C.cJD,"Verdadeiro ou falso, declarado."],x.M)
C.c5Y=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.d4f=new A.a4(C.bP,["Efeito",C.c5Y,"Declarar j\xe1 resolve."],x.M)
C.cNc=w([C.d46,C.d3Z,C.d4f],x.J)
C.cvI=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cFP=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cqH=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cOG=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cLo=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cxj=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.ceG=w([C.cOG,C.cLo,C.cxj],x.E)
C.d5j=new A.a4(C.c0,["O que pode ser declarado",C.cqH,C.ceG],x.M)
C.d18=new A.a4(C.fZ,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.cpM,C.cUy,y.p,C.cz2,C.cNc,C.cvI,C.cFP,C.d5j],x.M)
C.cfy=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cEN=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cmX=w(["Pedido","Resultado"],x.s)
C.cqZ=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.cad=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.clO=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cwH=w([C.cqZ,C.cad,C.clO],x.E)
C.d5d=new A.a4(C.c0,["No caso da Camila",C.cmX,C.cwH],x.M)
C.d1Y=new A.a4(C.eP,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.cfy,C.cEN,C.d5d],x.M)
C.cve=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d8i=new A.a4(C.e7,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.d18,C.d1Y,C.cve,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cuk=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.ciZ=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cWU=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cOy=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.d45=new A.a4(C.bP,["Processo l\xe1 fora",C.cOy,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cMY=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.d3M=new A.a4(C.bP,["Ressalva",C.cMY,"O tratado pode mudar a regra."],x.M)
C.cs8=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.d3z=new A.a4(C.bP,["Homologa\xe7\xe3o",C.cs8,"Os dois caminhos coexistem."],x.M)
C.crm=w([C.d45,C.d3M,C.d3z],x.J)
C.coP=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cYT=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cYu=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cWt=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cGi=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cJr=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.ccN=w([C.cWt,C.cGi,C.cJr],x.E)
C.d5r=new A.a4(C.c0,["Processo fora e processo aqui",C.cYu,C.ccN],x.M)
C.d17=new A.a4(C.fZ,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cuk,C.ciZ,y.o,C.cWU,C.crm,C.coP,C.cYT,C.d5r],x.M)
C.c6F=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.ceQ=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.cbK=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.co0=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cje=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c8a=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cY2=w([C.co0,C.cje,C.c8a],x.E)
C.d5z=new A.a4(C.c0,["No caso do Ricardo",C.cbK,C.cY2],x.M)
C.d1U=new A.a4(C.eP,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c6F,C.ceQ,C.d5z],x.M)
C.cu2=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d8j=new A.a4(C.e7,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.d17,C.d1U,C.cu2,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cJZ=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.cf1=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cJ8=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.cgP=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.d4G=new A.a4(C.eQ,[C.cgP,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cEQ=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.d4A=new A.a4(C.eQ,[C.cEQ,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.cr5=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.d4F=new A.a4(C.eQ,[C.cr5,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.cA7=w([C.d4G,C.d4A,C.d4F],x.J)
C.czM=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cKV=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.cbg=w(["Cuidado","O que manda"],x.s)
C.cmP=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cL7=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.crS=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cHX=w([C.cmP,C.cL7,C.crS],x.E)
C.d56=new A.a4(C.c0,["Os cuidados do juiz",C.cbg,C.cHX],x.M)
C.d0V=new A.a4(C.fZ,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cJZ,C.cf1,y.d,C.cJ8,C.cA7,C.czM,C.cKV,C.d56],x.M)
C.cmE=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.cas=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cmU=w(["Parte","Resultado"],x.s)
C.ce3=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cq4=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cY_=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cn8=w([C.ce3,C.cq4,C.cY_],x.E)
C.d5s=new A.a4(C.c0,["No caso do Andr\xe9",C.cmU,C.cn8],x.M)
C.d26=new A.a4(C.eP,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cmE,C.cas,C.d5s],x.M)
C.c5G=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d8k=new A.a4(C.e7,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.d0V,C.d26,C.c5G,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.dfL={cf88:0,cf:1,"cf88-adct":2}
C.amR=new A.a4(C.dfL,["cf88","cf88","cf88-adct"],x.l)
C.dgG={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d8N=new A.a4(C.dgG,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aVv=new A.E(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aYf=new A.E(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.b_8=new A.E(1,1,0.8,0.5019607843137255,D.p)
C.aTz=new A.E(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aWv=new A.E(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aXU=new A.E(1,1,0.596078431372549,0,D.p)
C.aYK=new A.E(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aW3=new A.E(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aYC=new A.E(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.d8u=new A.dy([50,C.aVv,100,C.aYf,200,C.b_8,300,C.aTz,400,C.aWv,500,C.aXU,600,C.aYK,700,C.aW3,800,C.aYC,900,D.Ze],x.g4)
C.RB=new A.YN(C.d8u,1,1,0.596078431372549,0,D.p)
C.aWg=new A.E(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.b_6=new A.E(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aXx=new A.E(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aYV=new A.E(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.b_2=new A.E(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aTq=new A.E(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aZc=new A.E(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aX5=new A.E(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aX0=new A.E(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aW1=new A.E(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d8t=new A.dy([50,C.aWg,100,C.b_6,200,C.aXx,300,C.aYV,400,C.b_2,500,C.aTq,600,C.aZc,700,C.aX5,800,C.aX0,900,C.aW1],x.g4)
C.H_=new A.YN(C.d8t,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.djk=new A.x(11.75,3.75)
C.djy=new A.x(0,0.025)
C.aBq=new B.b2Z(null)
C.aRq=new A.cZ(D.v,null,null,C.aBq,null)
C.dkR=new A.B(C9.k6,C.aRq,null)
C.etn=new A.H("Buscando tr\xeas videoaulas deste tema...",null,D.Vc,D.I,null,null,null,null,null,null,null)
C.e36=new A.t(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eqU=new A.H("A primeira busca pode levar alguns segundos.",null,C.e36,D.I,null,null,null,null,null,null,null)
C.cZ3=w([D.u9,D.bz,C.etn,D.ai,C.eqU],x.p)
C.b_C=new A.eb(D.C,D.d,D.e,D.i,null,D.j,null,0,C.cZ3,null)
C.dl9=new A.B(Cf.a0Q,C.b_C,null)
C.dd3=new C4.EG(D.ar,"Ouvindo o grifo por voz",null)
C.dlv=new A.B(D.bM,C.dd3,null)
C.ett=new A.H("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.j8,null,null,null,null,null,null,null,null)
C.dlH=new A.B(D.an,C.ett,null)
C.b5V=new A.P(10,18,10,0)
C.dms=new A.B(C.b5V,C.aBq,null)
C.vT=new B.bBI(2,"annotationAndForms")
C.duf=new B.bBJ(1,"center")
C.duo=new B.acB(0,"fit")
C.dup=new B.acB(1,"fill")
C.zP=new B.acB(3,"none")
C.Sh=new B.rh(0,"top")
C.duE=new B.rh(1,"left")
C.ao5=new B.rh(10,"bottomLeft")
C.duF=new B.rh(11,"bottomCenter")
C.ao6=new B.rh(12,"bottomRight")
C.duG=new B.rh(2,"right")
C.Hp=new B.rh(3,"bottom")
C.ao7=new B.rh(4,"topLeft")
C.duH=new B.rh(5,"topCenter")
C.ao8=new B.rh(6,"topRight")
C.duI=new B.rh(7,"centerLeft")
C.duJ=new B.rh(8,"center")
C.duK=new B.rh(9,"centerRight")
C.Si=new B.acG(0,"high")
C.Hq=new B.acG(2,"low")
C.duP=new B.jp(0,0,0,0)
C.mQ=new B.lY(0,"ltr")
C.Hr=new B.lY(1,"rtl")
C.zQ=new B.lY(2,"vrtl")
C.Hs=new B.lY(3,"unknown")
C.vU=new B.aFl(0,"a")
C.Sj=new B.aFl(1,"b")
C.b4Z=new A.aS(6e4)
C.duQ=new B.aFm(D.iP,D.Db,C.b4Z)
C.duR=new B.Zx(0,"tap")
C.duS=new B.Zx(1,"doubleTap")
C.duT=new B.Zx(2,"longPress")
C.duU=new B.Zx(3,"secondaryTap")
C.ao9=new B.QG(0,"selectedText")
C.aoa=new B.QG(1,"nonSelectedText")
C.aob=new B.QG(2,"background")
C.duV=new B.acN(12,2.5)
C.duW=new B.acN(8,2.7777777777777777)
C.aoc=new B.QH(0,"normal")
C.aod=new B.QH(1,"hover")
C.aoe=new B.QH(2,"dragging")
C.Sk=new B.EU(0,"detached")
C.duX=new B.EU(2,"noVisiblePages")
C.t2=new B.EU(3,"pending")
C.duY=new B.EU(4,"failed")
C.duZ=new B.EU(5,"ready")
C.dxq=new B.bDd(1,"bgra8888")
C.e7r=new A.t(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efs=new A.H("Ouvir",null,C.e7r,null,null,null,null,null,null,null,null)
C.dyz=new A.dA(null,null,null,0,null,null,C.efs,null)
C.dzE=new E.hr("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,"",Ap.Ex,D.t,null,D.t)
C.dM6=new A.ac(11,5,22,19)
C.dM7=new A.ac(11,9,17,15)
C.dMh=new A.ac(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dMI=new B.Fe(C.lB,null)
C.aI6=new A.aC(A3.pS,A3.pS,D.aD,D.aD)
C.dND=new A.bi(C.aI6,D.A)
C.bww=new A.a7(D.dv,20,D.bV,null,null,null)
C.e2o=new A.t(!0,D.bV,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.etO=new A.H("Assistir agora",null,C.e2o,null,null,null,null,null,null,null,null)
C.crI=w([C.bww,D.iB,C.etO],x.p)
C.dOt=new A.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.crI,null)
C.bwE=new A.a7(T.lt,22,D.bg,null,null,null)
C.ehM=new A.H("Um exemplo para testar se entendeu",null,D.iG,null,null,null,null,null,null,null,null)
C.bbj=new A.aN(1,D.P,C.ehM,null)
C.cc1=w([C.bwE,D.N,C.bbj],x.p)
C.dOz=new A.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.cc1,null)
C.bzS=new A.a7(Bn.hA,16,D.f,null,null,null)
C.ekI=new A.H("Ver no Planalto",null,D.iE,null,null,null,null,null,null,null,null)
C.ceh=w([C.bzS,D.N,C.ekI],x.p)
C.dON=new A.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,C.ceh,null)
C.dgP={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dQW=new A.c0(C.dgP,16,x._)
C.deM={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dR_=new A.c0(C.deM,4,x._)
C.deV={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dRp=new A.c0(C.deV,35,x._)
C.dfr={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dSh=new A.c0(C.dfr,5,x._)
C.deC={Entenda:0,Exemplo:1}
C.dSi=new A.c0(C.deC,2,x._)
C.dUH=new A.aa(44,44,null,null)
C.aId=new A.aC(D.mS,D.mS,D.mS,D.mS)
C.c4D=new A.Bx(4,C.aId,null,null,D.o,null,null,null,null)
C.dUW=new A.aa(180,null,C.c4D,null)
C.bzp=new A.a7(D.cW,21,D.bV,null,null,null)
C.dV4=new A.aa(44,44,C.bzp,null)
C.aSq=new A.i4(2.4,null,null,null,null,D.o,null,null,null,null)
C.dV5=new A.aa(22,22,C.aSq,null)
C.bt6=new A.a7(Ax.v9,null,D.a_i,null,null,null)
C.aRK=new A.cZ(D.v,null,null,C.bt6,null)
C.dV7=new A.aa(null,200,C.aRK,null)
C.epQ=new A.H("T",null,D.awx,null,null,null,null,null,null,null,null)
C.aRV=new A.cZ(D.v,null,null,C.epQ,null)
C.dV9=new A.aa(44,44,C.aRV,null)
C.fkW=new A.z("rodape-artigo-oculto",x.O)
C.dVd=new A.aa(0,0,null,C.fkW)
C.bAm=new A.a7(D.cQ,22,D.f,null,null,null)
C.dVF=new A.aa(44,44,C.bAm,null)
C.dXt=new A.mt("pdfrx.backgroundWork")
C.avi=new A.wZ("move")
C.avj=new A.wZ("none")
C.dZf=new A.a0O(1,"sentences")
C.awb=new A.bn(" \u2014 ",null,null,D.a3,null,null,null,null,null,null,null)
C.e0g=new A.t(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0H=new A.t(!0,D.o,null,null,null,null,20,D.al,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0O=new A.t(!0,D.a6,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e10=new A.t(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Uy=new A.t(!0,D.bV,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e1R=new A.t(!0,D.a5,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e26=new A.t(!0,D.f,null,"PlusJakartaSans",null,null,30,D.d5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UA=new A.t(!0,D.f,null,null,null,null,23,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awz=new A.t(!0,L.kB,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2y=new A.t(!0,D.a5,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2K=new A.t(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2O=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e34=new A.t(!0,D.c_,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3j=new A.t(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3s=new A.t(!0,Ak.ZG,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3t=new A.t(!0,D.a5,null,null,null,null,19,D.al,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3y=new A.t(!0,D.f,null,null,null,null,26,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e49=new A.t(!0,D.a5,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4r=new A.t(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4V=new A.t(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awY=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5p=new A.t(!0,D.cO,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5z=new A.t(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5C=new A.t(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e62=new A.t(!0,D.f,null,null,null,null,28,D.T,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6X=new A.t(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e72=new A.t(!0,D.jY,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7k=new A.t(!0,D.a5,null,null,null,null,27,D.T,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7w=new A.t(!0,D.a5,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.axp=new A.t(!0,D.f,null,null,null,null,17,D.al,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8g=new A.t(!0,C.ZX,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9v=new A.t(!0,D.bV,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9w=new A.t(!0,D.a5,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9J=new A.t(!0,D.lk,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9K=new A.t(!0,D.a6,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eab=new A.t(!0,D.o,null,null,null,null,20,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebA=new A.t(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebK=new A.t(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecv=new A.t(!0,Aw.nd,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecH=new A.t(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecK=new A.t(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecP=new A.t(!0,D.a5,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edE=new A.t(!0,AL.iN,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeS=new A.H("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.ef1=new A.H("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.eff=new A.H("Preparando as primeiras p\xe1ginas",null,D.ts,null,null,null,null,null,null,null,null)
C.efm=new A.H("PERGUNTAS E PISTAS",null,C.ax_,null,null,null,null,null,null,null,null)
C.e2e=new A.t(!0,D.f,null,null,null,null,26,D.T,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egt=new A.H("Resumo",null,C.e2e,null,null,null,null,null,null,null,null)
C.axc=new A.t(!0,D.cY,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egv=new A.H("Apagar anota\xe7\xe3o",null,C.axc,null,null,null,null,null,null,null,null)
C.ehf=new A.H("Tags",null,D.bj,null,null,null,null,null,null,null,null)
C.eb_=new A.t(!0,D.cO,null,null,null,null,11,D.T,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehu=new A.H("RESUMO DO RODAP\xc9",null,C.eb_,null,null,null,null,null,null,null,null)
C.eiR=new A.H("Praticar",null,Ae.Jk,null,null,null,null,null,null,null,null)
C.eer=new A.t(!0,D.lk,null,null,null,null,11,D.T,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eiT=new A.H("RESUMO CONCEITUAL",null,C.eer,null,null,null,null,null,null,null,null)
C.ej0=new A.H("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
C.ejA=new A.H("Remover",null,null,null,null,null,null,null,null,null,null)
C.ek_=new A.H("Anterior",null,null,null,null,null,null,null,null,null,null)
C.ek3=new A.H("Onde a banca tenta confundir",null,C.UA,null,null,null,null,null,null,null,null)
C.ekH=new A.H("Ir",null,null,null,null,null,null,null,null,null,null)
C.el2=new A.H("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.el5=new A.H("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.ele=new A.H("Grifar",null,D.hm,null,null,null,null,null,null,null,null)
C.elS=new A.H("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e6F=new A.t(!0,D.c_,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emx=new A.H("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e6F,null,null,null,null,null,null,null,null)
C.e9W=new A.t(!0,D.f,null,null,null,null,11,D.T,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enC=new A.H("M\xc9TODO FEYNMAN",null,C.e9W,null,null,null,null,null,null,null,null)
C.ed2=new A.t(!0,D.a6,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eok=new A.H("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.ed2,D.I,null,null,null,null,null,null,null)
C.eor=new A.H("Cor do grifo",null,D.bj,null,null,null,null,null,null,null,null)
C.e1w=new A.t(!0,D.ca,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ep7=new A.H("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.e1w,null,null,null,null,null,null,null,null)
C.ep9=new A.H("Videoaula",null,D.bj,null,null,null,null,null,null,null,null)
C.eq0=new A.H("Apagar todos",null,C.axc,null,null,null,null,null,null,null,null)
C.eqs=new A.H("M\xc9TODO CORNELL",null,G.ay2,null,null,null,null,null,null,null,null)
C.eqy=new A.H("N\xe3o foi poss\xedvel abrir este PDF agora.",null,G.Vb,D.I,null,null,null,null,null,null,null)
C.ayE=new A.H("Sua anota\xe7\xe3o",null,D.bj,null,null,null,null,null,null,null,null)
C.erc=new A.H("Anota\xe7\xe3o do artigo",null,D.hm,null,null,null,null,null,null,null,null)
C.eem=new A.t(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.esg=new A.H("\xd7",null,C.eem,null,null,null,null,null,null,null,null)
C.esP=new A.H("Abrindo o livro",null,Ad.wD,null,null,null,null,null,null,null,null)
C.etL=new A.H("A cena do caso, antes da decis\xe3o.",null,Cj.V0,null,null,null,null,null,null,null,null)
C.eun=new A.H("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,BO.ax7,null,null,null,null,null,null,null,null)
C.e94=new A.t(!0,L.kB,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ev9=new A.H("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.e94,null,null,null,null,null,null,null,null)
C.evb=new A.H("Fun\xe7\xf5es",null,Ae.Jk,null,null,null,null,null,null,null,null)
C.az3=new B.a10(0,"conceitual")
C.evT=new B.a10(1,"feynman")
C.evU=new B.a10(2,"cornell")
C.fab=A.cY("acA")
C.fac=A.cY("JX")
C.fad=A.cY("eKW")
C.fae=A.cY("JY")
C.faf=A.cY("BU")
C.fag=A.cY("eL0")
C.fbt=new A.z("busca-artigo-proxima",x.O)
C.fbF=new A.z("contagem-busca-artigo",x.O)
C.fbO=new A.z("aula-artigo-paginas",x.O)
C.fcf=new A.z("remover-grifo-gaveta",x.O)
C.fci=new A.z("campo-anotacao-grifo",x.O)
C.fcw=new A.z("aula-artigo-ouvir-inteira",x.O)
C.fd8=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.fdb=new A.z("campo-busca-artigo",x.O)
C.fdz=new A.z("resumo-artigo-cornell",x.O)
C.fdC=new A.z("ideia-brilho-painel-inicio",x.O)
C.fdU=new A.z("ideia-card-unico-vermelho",x.O)
C.fe2=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.fe3=new A.z("caneta-grifo-artigo",x.O)
C.fe9=new A.z("fonte-mais",x.O)
C.fei=new A.z("menu-rodape-artigo",x.O)
C.fek=new A.z("adicionar-tag-grifo",x.O)
C.fep=new A.z("videoaula-artigo-tela",x.O)
C.few=new A.z("busca-artigo-fechar",x.O)
C.feJ=new A.z("selo-grifar-quantidade",x.O)
C.feN=new A.z("alternancia-partes-artigo",x.O)
C.feS=new A.z("resumo-artigo-conceitual",x.O)
C.feY=new A.z("botao-busca-artigo",x.O)
C.ffc=new A.z("salvar-grifo-gaveta",x.O)
C.fft=new A.z("pdf-botao-busca",x.O)
C.ffw=new A.z("brasao-fixo-artigo",x.O)
C.ffT=new A.z("chavinha-grifo-pronto",x.O)
C.fg_=new A.z("aula-artigo-proxima",x.O)
C.fg1=new A.z("interruptor-grifo-pronto",x.O)
C.fgB=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.fgA=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.fgN=new A.z("botao-fechar-artigo-flutuante",x.O)
C.fgS=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.fhe=new A.z("aula-artigo-anterior",x.O)
C.fhf=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.fhm=new A.z("campo-tag-grifo",x.O)
C.fhv=new A.z("pdf-painel-esquerdo",x.O)
C.fhN=new A.z("funcoes-artigo-tela-toda",x.O)
C.fix=new A.z("pdf-barra-busca",x.O)
C.fiH=new A.z("pdf-botao-painel",x.O)
C.fiN=new A.z("aula-artigo-vazia",x.O)
C.fiY=new A.z("botao-fonte-artigo",x.O)
C.fj6=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fjj=new A.z("pdf-botao-tela-cheia",x.O)
C.fjo=new A.z("fonte-menos",x.O)
C.fjG=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.fjK=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fkl=new A.z("termos-piloto-cp-art1",x.O)
C.fkk=new A.z("termos-piloto-cp-art7",x.O)
C.fkn=new A.z("gaveta-anotacao-grifo",x.O)
C.fko=new A.z("pdfrxAnchorAPositioned",x.O)
C.fkp=new A.z("pdfrxAnchorBPositioned",x.O)
C.fkq=new A.z("pdfrxContextMenuPositioned",x.O)
C.fkr=new A.z("pdfrxMagnifierPositioned",x.O)
C.fkz=new A.z("busca-artigo-anterior",x.O)
C.fkA=new A.z("barra-busca-artigo",x.O)
C.fkO=new A.z("pdf-sair-tela-cheia",x.O)
C.fl2=new A.z("lista-grifo-pronto",x.O)
C.fll=new A.z("texto-artigo",x.O)
C.flu=new A.z("formula-vade-mecum-cp1a5",x.O)
C.flM=new A.z("diferencas-piloto-cp-art1",x.O)
C.flL=new A.z("diferencas-piloto-cp-art7",x.O)
C.flN=new A.z("resumo-artigo-feynman",x.O)
C.fm9=new A.z("aula-artigo-carregando",x.O)
C.bqe=new A.ai(57911,"MaterialIcons",!1)
C.bBd=new A.a7(C.bqe,50,C.H_,null,null,null)
C.fmO=new A.tQ(C.bBd,D.Hv,null,null)
C.a3D=new A.ai(61296,"MaterialIcons",!1)
C.foI=new B.air(C.a3D,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.aAv=new B.Mu(C.a3D,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.foN=new B.Mu(C.EK,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.foO=new B.Mu(N.lv,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.foP=new B.Mu(N.lv,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.foQ=new B.Mu(C.EK,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.foW=new B.Mw(null)
C.wT=new B.akO(0,"pan")
C.Bi=new B.akO(1,"scale")
C.aAT=new B.akO(2,"rotate")
C.Br=new B.a3W(0,"invalid")
C.fur=new B.a3W(1,"incomplete")
C.aBf=new B.a3W(2,"complete")
C.l9=new B.a4g(0,"none")
C.K6=new B.a4g(1,"free")
C.hN=new B.a4g(2,"a")
C.i3=new B.a4g(3,"b")
C.bsS=new A.ai(985265,"MaterialIcons",!1)
C.fv1=new B.Nc(C.bsS,"Onde a explica\xe7\xe3o costuma travar",D.ar,null)
C.fv2=new B.Nc(A2.im,"O conceito, parte por parte",D.cF,null)
C.fv3=new B.Nc(N.lv,"Palavras que sustentam o conceito",D.cF,null)
C.fv4=new B.Nc(D.mq,"Agora conte em passos simples",D.ar,null)
C.fv5=new B.Nc(Ar.nS,"N\xe3o confunda",D.ar,null)
C.fvq=new B.a4u(0,"none")
C.fvr=new B.a4u(1,"unmeasured")
C.fvs=new B.a4u(2,"preview")
C.fvt=new B.a4u(3,"partial")})();(function staticFields(){$.e9K=A.K(x.N,A.G("Iw"))
$.epP=A.K(x.N,A.G("a9<Iw?>"))
$.eaB=A.K(x.N,A.G("U<c,N<bg>>"))
$.eqY=A.ar(x.N)
$.dO_=A.K(x.N,x.T)
$.epO=A.K(x.N,A.G("a9<Aw>"))
$.era=!1
$.dPe=A.ar(x.K)
$.eoI=0
$.erZ=0
$.e7o=null
$.ek3=null
$.ebj=A.K(x.K,A.G("Ia"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"ffa","e42",()=>new A.fl(new B.bBS(),A.K(A.G("ES"),A.G("b1<rg,JV>")),A.G("fl<ES,rg,JV>")))
w($,"fiq","eAj",()=>new B.bCG())
w($,"fit","eAl",()=>new A.T())
w($,"ff9","eyt",()=>B.eKO(new B.bBK()))
w($,"ffb","eyu",()=>{var u,t,s=A.K(x.S,A.G("oo"))
for(u=0;u<14;++u){t=C.cES[u]
s.n(0,t.c,t)}return s})
w($,"ffc","eyv",()=>A.ls(null))
w($,"ffe","eyw",()=>A.V("(\\s+)",!0,!1,!1,!0))
w($,"ffd","edL",()=>A.V("\\r?\\n",!0,!1,!1,!0))
v($,"eL_","b7S",()=>new B.bCF())})()};
(a=>{a["iuZXWuvVmJfhUfktE/qVGAj4MaU="]=a.current})($__dart_deferred_initializers__);