((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AK,AL,AM,AN,AO,AP,AQ,AR,Z,AS,AT,A3,G,L,AU,AV,AW,A_,Ae,A4,A5,Af,AX,AY,AZ,B_,B0,A6,B1,K,B2,Ag,N,Ah,B3,B4,Ai,B5,O,A7,B6,Aj,Ak,B={
f6b(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.ay(A.f8("RGB conversion from rgbaFloat32 data is not implemented"))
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
r=A.ic(0,l,D.m.hF(d.byteLength,s),l,l)*s
if(D.m.a3(r,4)!==0)A.ay(A.d3("The number of bytes to view must be a multiple of 4",l))
q=J.e71(D.bn.gcT(d),d.byteOffset+0*s,D.m.ag(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.Ae(J.np(D.en.gcT(t)),!0,l,l)},
bDy:function bDy(d,e){this.a=d
this.b=e},
bsh:function bsh(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
e7U(d){var w,v,u,t,s,r,q,p,o="exemplo",n="imagem_url",m=new B.bgx(),l=d.h(0,"titulo")
l=D.b.p(A.n(l==null?"":l))
w=d.h(0,"ideia_central")
w=D.b.p(A.n(w==null?"":w))
v=d.h(0,"complemento")
v=D.b.p(A.n(v==null?"":v))
u=m.$1(d.h(0,"explicacao"))
t=m.$1(d.h(0,o))
s=A.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.af(r==null?D.d8:r)
while(r.t()){q=r.gC(r)
if(D.b.p(A.n(q)).length!==0)s.push(D.b.p(A.n(q)))}r=d.h(0,n)
if(r==null)r=d.h(0,"imagem")
if(r==null){r=x.f
if(r.b(d.h(0,o))){p=J.t(r.a(d.h(0,o)),n)
r=p==null?J.t(r.a(d.h(0,o)),"imagem"):p
if(r==null)r=""}else r=""}r=A.nn(A.n(r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
A.nn(A.n(p==null?"":p))
return new B.IC(l,w,v,u,t,s,r)},
bgy(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.Q(d)
v=B.B4(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.af(t==null?D.d8:t)
while(t.t())u.push(B.B4(t.gC(t)))
t=x.bm
s=A.I(new A.X(u,new B.bgz(v),t),t.i("N.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new E.aKk(D.b.p(A.n(w==null?"":w)),v,s)},
B4(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.af(d==null?D.d8:d)
while(w.t()){v=w.gC(w)
if(D.b.p(A.n(v)).length!==0)u.push(D.b.p(A.n(v)))}return u},
exI(d){var w=D.b.cF(D.b.cF(D.b.p(d),A.V("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.V("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.p(w.length!==0?w[0].toUpperCase()+D.b.az(w,1):w)},
Hz(d,e){var w,v=D.b.p(d)
v=A.a4(v.toLowerCase(),"artigo","")
v=A.a4(v,"art.","")
v=A.a4(v,"\xba","")
w=D.b.p(A.a4(v,"\xb0",""))
v=A.V("\\s+",!0,!1,!1,!1)
w=A.a4(w,v,"")
if(w.length===0)return""
if(e&&!D.b.R(w,"adct-"))return"adct-"+w
return w},
ee7(d,e){var w
if(D.b.p(d).toLowerCase()!=="cpc")return null
switch(B.Hz(e,!1)){case"1":w=C.d8s
break
case"2":w=C.d6A
break
case"3":w=C.d8z
break
case"4":w=C.d8x
break
case"5":w=C.d8l
break
case"6":w=C.d8r
break
case"7":w=C.d8y
break
case"8":w=C.d8C
break
case"9":w=C.d8v
break
case"10":w=C.d8e
break
case"11":w=C.d8u
break
case"12":w=C.d8t
break
case"13":w=C.d8j
break
case"14":w=C.d8q
break
case"15":w=C.d8i
break
case"16":w=C.d8c
break
case"17":w=C.d8f
break
case"18":w=C.d8h
break
case"19":w=C.d8A
break
case"20":w=C.d8o
break
case"21":w=C.d8n
break
case"22":w=C.d8k
break
case"23":w=C.d8d
break
case"24":w=C.d8B
break
case"25":w=C.d8m
break
case"26":w=C.d8g
break
case"27":w=C.d8p
break
case"28":w=C.d8w
break
default:w=null
break}if(w==null)return null
return B.e7U(A.bP(w,x.N,x.z))},
edP(d,e,f){var w=0,v=A.m(x.o),u,t,s,r,q
var $async$edP=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=D.b.p(f).toLowerCase()
q=B.Hz(d,e)
if(r.length===0||q.length===0){u=B.ee7(r,d)
w=1
break}t=r+"|"+q
s=$.ecf.h(0,t)
if(s!=null){u=s
w=1
break}u=$.esC.bj(0,t,new B.dXA(r,q,t,d))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$edP,v)},
auq(d,e){return B.eYA(d,e)},
eYA(d,e){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$auq=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
l=m.gaP().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a1("artigo_estudo_conteudo").jW(0).a8("lei_slug",d).a8("artigo_numero",e).a8("ativo",!0).ec().aw(0,D.ee),$async$auq)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bP(r,x.N,x.z)
p=B.e7U(q)
if(!p.gnU()){u=null
w=1
break}$.ecf.n(0,d+"|"+e,p)
w=8
return A.b(M.wc("artigo_estudo_conteudo/"+d+"/"+e,q),$async$auq)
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
return A.l($async$auq,v)},
evV(d,e,f){var w,v,u
if(D.b.p(f).length!==0)return A.nn(f)
w=D.b.p(d).toLowerCase()
v=B.Hz(e,!1)
u=w==="cp"
if(u&&v==="1")return A.nn(y.B)
if(u&&v==="2")return A.nn(y.f)
if(C.dUk.k(0,w)){u=A.V("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.nn("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
IC:function IC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgx:function bgx(){},
bgA:function bgA(){},
bgB:function bgB(){},
bgz:function bgz(d){this.a=d},
dXA:function dXA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
az2:function az2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a6X:function a6X(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aT1:function aT1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQQ:function aQQ(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aR2:function aR2(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aVX:function aVX(d,e,f){this.c=d
this.d=e
this.a=f},
cFL:function cFL(d){this.a=d},
f8D(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.nn(w)},
PO:function PO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bsu:function bsu(d,e){this.a=d
this.b=e},
c0y(d){var w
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
eTl(d){var w="rosa"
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
agU(d){var w
switch(d.a){case 0:w=D.c0
break
case 1:w=AI.qy
break
case 2:w=AF.iJ
break
case 3:w=F.u7
break
case 4:w=AI.CN
break
case 5:w=F.u7
break
default:w=null}return w},
e99(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
ey5(d){var w=A.V("\\d+",!0,!1,!1,!1).bq(d),v=w==null?null:w.b[0]
v=A.be(v==null?"":v,null)
return v==null?0:v},
ezw(d,e){var w=B.ey5(e),v=D.b.p(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dT1.k(0,v)&&w>=1},
f31(d){var w
A:{if("termo-chave"===d){w=C.cw
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.cm
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eV
break A}if("efeito"===d){w=C.lU
break A}if("alcance"===d){w=C.eA
break A}w=C.c6
break A}return w},
ess(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.J(x.N,x.oJ)
for(w=new A.bu(e,A.M(e).i("bu<1,2>")).gT(0),v=x.ad,u=v.i("N.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=A.a([],s)
for(m=J.af(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.Q(l)
j=k.h(l,"termo")
j=A.n(j==null?"":j)
i=k.h(l,"tipo")
i=B.f31(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.av:C.bI
k=k.h(l,"anotacao")
n.push(new B.bg(j,i,h,A.n(k==null?"":k)))}}n=A.I(new A.X(n,new B.dPs(),v),u)
g.n(0,o,n)}if(g.a!==0)$.ed9.n(0,d,g)},
ave(a6){var w=0,v=A.m(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$ave=A.i(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cy6:A.a([D.b.p(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.al(r)===0||$.ed9.W(0,r)){w=3
break}if(!$.etP.E(0,r)){w=3
break}u=6
w=9
return A.b(M.y8("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$ave)
case 9:q=a8
if(e.b(q))B.ess(r,A.bP(q,g,f))
a0=$.b3().b
a0===$&&A.e()
a0=a0.gaP().e.a
if((a0==null?null:a0.r)==null){s=[3]
w=7
break}w=10
return A.b(A.ha(new B.dYC(r),null,400),$async$ave)
case 10:p=a8
o=A.J(g,f)
for(a0=J.du(p,i),a1=A.M(a0),a0=new A.b8(a0,a0.gD(a0),a1.i("b8<b6.E>")),a1=a1.i("b6.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.t(n,"grifo_pronto")
if(h.b(m)&&J.bT(m))J.bC(o,A.n(J.t(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.ess(r,o)
w=13
return A.b(M.wc("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$ave)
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
$.etP.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.L)(a4),++d
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$ave,v)},
f9M(d,e){var w,v,u,t,s
if(!B.ezw(d,e))return C.Gd
w=B.ey5(e)
v=D.b.p(d).toLowerCase()
u=$.ed9.h(0,v)
if(u==null)t=null
else{s=D.b.p(e)
s=A.a4(s.toLowerCase(),"art.","")
s=A.a4(s,"\xba","")
t=u.h(0,A.a4(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.d5h.h(0,w)
if(u==null)u=C.Gd
break
case"cpc":u=C.d0T.h(0,w)
if(u==null)u=C.Gd
break
default:u=C.Gd
break}return u},
fbQ(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.f9M(a0,e),f=J.Q(g)
if(f.gae(g))return C.adG
w=R.Vy(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.L)(w),++s)u.push(B.a5H(w[s].a))
r=A.a([],x.gA)
for(f=f.gT(g);f.t();){t=f.gC(f)
q=t.a
p=q.length
o=t.b
n=t.d
m=t.c
l=0
k=!1
j=0
for(;;){if(!(j<u.length&&!k))break
for(i=0;;){h=D.b.j9(u[j],q,i)
if(h<0)break
if(l===0){r.push(new B.Jc(t,new B.kG(j,h,h+p,B.eTl(o),q,"pronto",n,A.a([B.c0y(o),B.e99(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
b6i(d,e){var w=null,v=e.j(0.16),u=A.r(999),t=A.ai(e.j(0.55),1)
return A.w(w,A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.u(v,w,t,u,w,w,D.l),w,w,w,w,F.NL,w,w,w)},
evF(d,e){var w=null
return A.dL(C.aYX,w,new B.dVy(e.a),w,d,!0,!0,!0,C.dPJ,w,w,!1,!1,x.H)},
GE:function GE(d,e){this.a=d
this.b=e},
aCV:function aCV(d,e){this.a=d
this.b=e},
bg:function bg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jc:function Jc(d,e){this.a=d
this.b=e},
dPs:function dPs(){},
dYC:function dYC(d){this.a=d},
aD5:function aD5(d,e,f){this.c=d
this.d=e
this.a=f},
aDJ:function aDJ(d,e,f){this.c=d
this.d=e
this.a=f},
bu9:function bu9(d,e){this.a=d
this.b=e},
dVy:function dVy(d){this.a=d},
dVx:function dVx(d){this.a=d},
er1(d,e,f,g,h,i,j,k){return new B.aU5(f,j,k,i,g,h,d,null)},
equ(d,e,f){return new B.aiM(d,f,e,null)},
az5:function az5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aT0:function aT0(d,e,f){this.c=d
this.d=e
this.a=f},
aNV:function aNV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
akf:function akf(d,e,f){this.c=d
this.d=e
this.a=f},
aR1:function aR1(d,e,f){this.c=d
this.d=e
this.a=f},
aU5:function aU5(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aQ0:function aQ0(d,e,f){this.c=d
this.d=e
this.a=f},
aOD:function aOD(d,e,f){this.c=d
this.d=e
this.a=f},
aiF:function aiF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
al8:function al8(d,e){this.c=d
this.a=e},
cqF:function cqF(d){this.a=d},
aiM:function aiM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQR:function aQR(d,e){this.c=d
this.a=e},
ce8:function ce8(){},
Tm(d,e,f,g,h,i,j,k,l){return new B.aOE(g,h,l,j,f,k,i,e,d,null)},
lF(d,e,f,g,h){return new B.aNZ(e,f,d,h,g,null)},
az3:function az3(d,e,f){this.c=d
this.d=e
this.a=f},
az4:function az4(d,e,f){this.c=d
this.d=e
this.a=f},
lH:function lH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aT3:function aT3(d,e){this.c=d
this.a=e},
akh:function akh(d,e){this.c=d
this.a=e},
aR4:function aR4(d,e){this.c=d
this.a=e},
aqT:function aqT(d,e){this.c=d
this.a=e},
aQ2:function aQ2(d,e){this.c=d
this.a=e},
aVZ:function aVZ(d,e){this.c=d
this.a=e},
aT2:function aT2(d,e){this.c=d
this.a=e},
aiN:function aiN(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akg:function akg(d,e){this.c=d
this.a=e},
aR3:function aR3(d,e){this.c=d
this.a=e},
aVY:function aVY(d,e){this.c=d
this.a=e},
aqS:function aqS(d,e){this.c=d
this.a=e},
aQ1:function aQ1(d,e){this.c=d
this.a=e},
aOE:function aOE(d,e,f,g,h,i,j,k,l,m){var _=this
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
c97:function c97(d){this.a=d},
alG:function alG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3t:function b3t(d){this.a=d},
MA:function MA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
U2:function U2(d,e){this.c=d
this.a=e},
cqL:function cqL(d){this.a=d},
aNZ:function aNZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ak4:function ak4(d,e){this.c=d
this.a=e},
ce9:function ce9(){},
a18:function a18(d,e){this.a=d
this.b=e},
Sx:function Sx(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1N:function b1N(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dF7:function dF7(d){this.a=d},
dF8:function dF8(){},
dF6:function dF6(d,e){this.a=d
this.b=e},
dF5:function dF5(d,e){this.a=d
this.b=e},
aZl:function aZl(d,e,f){this.c=d
this.d=e
this.a=f},
aZn:function aZn(d,e,f){this.c=d
this.d=e
this.a=f},
aZm:function aZm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cMs:function cMs(d){this.a=d},
aTY:function aTY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Nh:function Nh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aih:function aih(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2c:function a2c(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
evR(d){var w=new A.ab(A.a(d.split("\n"),x.s),new B.dWx(),x.gQ).bI(0,new B.dWy())
return!w.gae(0)&&w.cH(0,new B.dWz())},
ekQ(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.mL.W(0,m))w=m
else{n=C.RC.gc3(C.RC)
w=n.eW(n,new B.bqQ(d),new B.bqR(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bqS(u)
if(x.j.b(v))for(n=J.af(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=A.c8(d.h(0,"lineIndex"))
n=n==null?null:D.k.ab(n)
if(n==null)n=0
s=A.c8(d.h(0,"startOffset"))
s=s==null?null:D.k.ab(s)
if(s==null)s=0
r=A.c8(d.h(0,"endOffset"))
r=r==null?null:D.k.ab(r)
if(r==null)r=0
q=d.h(0,"text")
q=A.n(q==null?"":q)
p=d.h(0,"origem")
p=A.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new B.kG(n,s,r,w,q,p,A.n(o==null?"":o),u)},
f3v(d,e){return BG.HK(D.D.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dVE(e),new B.dVF(),D.js,x.pe)},
dTO(d){var w,v,u,t,s,r,q,p=new A.eC(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.d15.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.V("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cU(q," ")){q=D.b.Z(q,0,q.length-1)
o.pop()}return new A.aXU(o,q)},
f1A(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.V("[a-z0-9]+",!0,!1,!1,!1).hg(0,d),w=new A.o0(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aYi(e[r+t[0].length-1]+1,q,s))}return p},
f9z(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=R.Vy(b0,b2)
if(a9.length===0||D.b.p(b1).length===0)return C.dOO
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.L)(a9),++t)v.push(B.a5H(a9[t].a))
s=B.dTO(b1).b
a8.a=null
for(u=J.af(C.mL.gcb(C.mL));u.t();){r=u.gC(u)
q=A.V("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.V("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a4(s,u," ")
s=p
break}}u=D.b.cF(s,A.V("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.V("\\s+",!0,!1,!1,!1)
s=D.b.p(A.a4(u,r," "))
if(s.length===0)return new B.Fj(C.lD,a8.a)
o=new B.e2c(a8,v)
n=new B.e2a(v)
m=A.V("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bq(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.p(u))
if(l!=null){w=l.a
return new B.Fj(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.V("^de (.+?) ate (.+)$",!0,!1,!1,!1).bq(s)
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
return new B.Fj(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Fj(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.I(new A.X(A.a(s.split(" "),w),new B.e2b(),u),u.i("N.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dTO(v[a1])
a3=B.f1A(a2.b,a2.a)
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
if(a0<3)if(!(a0>=2&&a7>=0.5))w=a0===1&&w===1&&D.c.gM(g).length>=5
else w=v
else w=v}else w=!1
if(w)return new B.Fj(o.$4(f,e,f,d),a8.a)
return new B.Fj(C.lD,a8.a)},
a5H(d){var w=Ab.efw(d,D.bV)
return new A.ab(w,new B.e6_(),A.a5(w).i("ab<1,c>")).hz(0)},
ets(d){var w,v,u,t,s=new A.eC("")
for(w=new A.aeE(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.fg(v)
t=C.d51.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(w.charCodeAt(0)==0?w:w,t," "))},
fam(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.ets(a2),a0=d.length
if(a0===0)return C.QL
w=A.a([],x.oG)
v=R.Vy(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a5H(v[t].a)
r=new A.eC("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.aeE(s),n=0;o.t();n=l){m=A.fg(o.d)
l=n+m.length
k=D.b.p(m).length===0?" ":B.ets(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cU(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.j9(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.aEN(t,q[e],p[f-1]))}}return w},
efx(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Ab.efw(a0,a1),f=new A.ab(g,new B.e5C(),A.a5(g).i("ab<1,c>")).hz(0),e=A.a5(a2).i("X<1>"),d=A.I(new A.X(a2,new B.e5D(f),e),e.i("N.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.L)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.e5E(g)
r=new B.e5F()
e=f.length
t=A.dS([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.L)(d),++u){p=d[u]
t.E(0,D.m.K(p.b,0,e))
t.E(0,D.m.K(p.c,0,e))}o=A.I(t,t.$ti.c)
D.c.er(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.L)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.E(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.Z(f,k,j)
if(i==null)t=h
else{t=C.mL.h(0,i.d)
if(t==null)t=C.Mh}t=s.$2(k,t)
n.push(new A.bq(e,h,h,D.a4,h,h,h,h,h,h,t))}return n},
f9r(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=R.Vy(d,f),l=m.length
if(l===0)return-1
if(l===1)return 0
l=h.length
if(l!==0){w=l-1
for(v=w,u=0;u<=v;){t=D.m.ag(u+v,2)
if(g<h[t].a){v=t-1
w=t}else u=t+1}s=(w+0.5)/l}else s=D.k.K(e,0,1)
l=A.a([],x.t)
for(r=m.length,q=0;q<m.length;m.length===r||(0,A.L)(m),++q)l.push(D.b.p(B.a5H(m[q].a)).length+8)
p=D.c.c4(l,0,new B.e1L())
for(r=m.length,o=0,n=0;n<r;++n){o+=l[n]
if(s<=o/p)return n}return r-1},
dWx:function dWx(){},
dWy:function dWy(){},
dWz:function dWz(){},
kG:function kG(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bqQ:function bqQ(d){this.a=d},
bqR:function bqR(d){this.a=d},
bqS:function bqS(d){this.a=d},
awr:function awr(d,e){this.a=d
this.b=e},
aet:function aet(d,e){this.a=d
this.b=e},
dVE:function dVE(d){this.a=d},
dVF:function dVF(){},
Py:function Py(d,e){this.c=d
this.a=e},
al_:function al_(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
cqe:function cqe(d){this.a=d},
cqf:function cqf(d,e){this.a=d
this.b=e},
cqj:function cqj(d){this.a=d},
cqk:function cqk(d,e){this.a=d
this.b=e},
cqi:function cqi(d,e){this.a=d
this.b=e},
cql:function cql(d,e){this.a=d
this.b=e},
cqh:function cqh(d,e){this.a=d
this.b=e},
cqg:function cqg(d){this.a=d},
cqm:function cqm(d){this.a=d},
cqn:function cqn(d){this.a=d},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqp:function cqp(d,e){this.a=d
this.b=e},
cqq:function cqq(d){this.a=d},
cqr:function cqr(d,e){this.a=d
this.b=e},
Fj:function Fj(d,e){this.a=d
this.b=e},
e2c:function e2c(d,e){this.a=d
this.b=e},
e2a:function e2a(d){this.a=d},
e2b:function e2b(){},
e6_:function e6_(){},
aEN:function aEN(d,e,f){this.a=d
this.b=e
this.c=f},
e5C:function e5C(){},
e5D:function e5D(d){this.a=d},
e5E:function e5E(d){this.a=d},
e5F:function e5F(){},
e1L:function e1L(){},
agK:function agK(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
ar2:function ar2(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dLd:function dLd(d){this.a=d},
dLe:function dLe(){},
dL3:function dL3(d,e,f){this.a=d
this.b=e
this.c=f},
dL4:function dL4(d,e,f){this.a=d
this.b=e
this.c=f},
dL6:function dL6(d,e,f){this.a=d
this.b=e
this.c=f},
dL7:function dL7(d){this.a=d},
dL5:function dL5(d){this.a=d},
dL2:function dL2(){},
dL1:function dL1(d,e,f){this.a=d
this.b=e
this.c=f},
dL0:function dL0(d,e,f){this.a=d
this.b=e
this.c=f},
dLj:function dLj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dLi:function dLi(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dLf:function dLf(d){this.a=d},
dLg:function dLg(d){this.a=d},
dLh:function dLh(d){this.a=d},
dLc:function dLc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dL9:function dL9(d){this.a=d},
dLa:function dLa(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dL8:function dL8(d){this.a=d},
dLb:function dLb(){},
aaF:function aaF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aW4:function aW4(d,e,f){this.b=d
this.c=e
this.a=f},
cFT:function cFT(d,e){this.a=d
this.b=e},
vR(d,e){var w,v,u,t,s
for(w=e.length,v=J.Q(d),u=0;u<e.length;e.length===w||(0,A.L)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.p(t):""
if(s.length!==0)return s}return""},
edd(d,e,f){var w,v=x.s,u=B.vR(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.vR(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.vR(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.QB(B.vR(d,A.a(["titulo","nome"],v)),B.vR(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.vR(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nn(u),A.nn(B.vR(d,A.a(["audio_url","audio"],v))))},
f0a(d){var w,v,u,t,s,r=x.N,q=A.J(r,r)
if(x.j.b(d))for(r=J.af(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.vR(u,A.a(["cena","id"],v))
s=B.vR(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.n(0,t,s)}}return q},
b61(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.p(a0).length!==0)try{a0=D.R.bx(0,a0,null)}catch(w){return C.lZ}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.af(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.edd(s,D.cz,""))}u=x.iE
r=A.I(new A.X(v,new B.dSt(),u),u.i("N.E"))
return new B.AE("",r,"")}u=x.f
if(!u.b(a0))return C.lZ
t=a0
q=x.s
p=B.vR(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.c9(a3,n,n)
m=J.Q(t)
n.v(0,B.f0a(m.h(t,"imagens")))
l=A.nn(B.vR(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.b61(h,a2,n,o)
if(g.gnU()){f=B.vR(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.AE(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.af(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.edd(s,n,o))}v=x.iE
r=A.I(new A.X(m,new B.dSu(),v),v.i("N.E"))
if(r.length===0&&B.vR(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.edd(t,n,o))
return new B.AE(B.vR(t,A.a(["titulo","nome"],q)),r,l)},
f4Y(d,e){var w
if(D.b.p(d).toLowerCase()!=="cp")return""
w=A.be(B.Hz(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
f4B(d,e,f){var w,v,u=D.b.p(f).toLowerCase(),t=B.Hz(d,e)
if(u.length===0||t.length===0)return A.dm(C.lZ,x.T)
w=u+"|"+t
v=$.dPX.h(0,w)
if(v!=null)return A.dm(v,x.T)
return $.esB.bj(0,w,new B.dXt(u,t,w,d))},
f3j(d){var w
switch(d){case"cp":w=C.cL3
break
case"codigo-penal":w=C.cCc
break
default:w=A.a([d],x.s)
break}return w},
f3i(d){var w=A.be(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
V6(d,e){return B.eYz(d,e)},
eYz(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$V6=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b3().b
j===$&&A.e()
w=7
return A.b(j.a1("aulas_artigo").jW(0).h9("lei_slug",B.f3j(d)).h9("artigo_numero",B.f3i(e)).a8("ativo",!0).c0(1).ec().aw(0,D.ee),$async$V6)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.b61(r,"supabase",D.cz,"")
w=q.gnU()?10:11
break
case 10:$.dPX.n(0,d+"|"+e,q)
w=12
return A.b(M.wc("aulas_artigo/"+d+"/"+e,r),$async$V6)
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
j=$.b3().b
j===$&&A.e()
h=j.gaP().e.a
if((h==null?null:h.r)==null){u=C.lZ
w=1
break}w=17
return A.b(j.a1("artigo_estudo_conteudo").jW(0).a8("lei_slug",d).a8("artigo_numero",e).a8("ativo",!0).ec().aw(0,D.ee),$async$V6)
case 17:n=a1
if(n==null){u=C.lZ
w=1
break}m=B.b61(n,"supabase",D.cz,"")
if(!m.gnU()){u=C.lZ
w=1
break}$.dPX.n(0,d+"|"+e,m)
w=18
return A.b(M.wc("aulas_artigo/"+d+"/"+e,n),$async$V6)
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
u=C.lZ
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V6,v)},
b5z(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$b5z=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.f4Y(d,e)
if(J.al(o)===0){u=C.lZ
w=1
break}t=4
w=7
return A.b($.oS().uw(o),$async$b5z)
case 7:r=g
q=B.b61(r,"local",D.cz,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lZ
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b5z,v)},
QB:function QB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
AE:function AE(d,e,f){this.a=d
this.b=e
this.c=f},
bbP:function bbP(){},
dSt:function dSt(){},
dSu:function dSu(){},
dXt:function dXt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
S1:function S1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
apE:function apE(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
d1u:function d1u(d){this.a=d},
d1v:function d1v(d,e){this.a=d
this.b=e},
d1w:function d1w(){},
d1x:function d1x(d,e){this.a=d
this.b=e},
d1y:function d1y(d){this.a=d},
d1z:function d1z(d){this.a=d},
d1A:function d1A(d){this.a=d},
d1C:function d1C(d){this.a=d},
d1E:function d1E(d){this.a=d},
d1B:function d1B(d,e){this.a=d
this.b=e},
d1D:function d1D(d,e,f){this.a=d
this.b=e
this.c=f},
J6:function J6(d,e,f){this.a=d
this.b=e
this.c=f},
SD:function SD(d,e,f){this.c=d
this.d=e
this.a=f},
b1X:function b1X(){this.c=this.a=null},
dK9:function dK9(d){this.a=d},
dKa:function dKa(d){this.a=d},
b7S(d,e,f){return B.fdX(d,e,f)},
fdX(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b7S=A.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=Y.nl()
i=j
if(i==null)p=null
else{i=i.gaP().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=D.b.p(A.a4(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a1("artigos_favoritos")
n=Ci.efB(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hU(A.a7(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b7S)
case 10:w=8
break
case 9:w=11
return A.b(j.a1("artigos_favoritos").hw(0).a8("user_id",r).a8("tabela_codigo",i).a8("numero_artigo",q),$async$b7S)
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
return A.l($async$b7S,v)},
dWv(d,e){return B.f3Z(d,e)},
f3Z(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dWv=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=Y.nl()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a1("artigos_favoritos").ar(0,"id").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(m.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ec(),$async$dWv)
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
return A.l($async$dWv,v)},
dWw(d,e){return B.f4_(d,e)},
f4_(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dWw=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=Y.nl()
l=m
if(l==null)o=null
else{l=l.gaP().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a1("artigos_grifos").ar(0,"highlights").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(l.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ec(),$async$dWw)
case 7:q=g
l=q
p=l==null?null:J.t(l,"highlights")
l=x.j.b(p)&&J.bT(p)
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
return A.l($async$dWw,v)},
a5D(d,e,f){return B.fdY(d,e,f)},
fdY(a4,a5,a6){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a5D=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=Y.nl()
a2=a1
if(a2==null)g=null
else{a2=a2.gaP().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=D.b.p(A.a4(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return A.b(a1.a1("artigos_grifos").ar(0,"highlights").a8("user_id",r).a8("tabela_codigo",a2).a8("numero_artigo",q).ec(),$async$a5D)
case 7:p=a8
f=p
o=f==null?null:J.t(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.af(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.t(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.b9(n,m)}l=n
k=[]
for(j=0,n=J.Q(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.J(f,e)
J.bC(i,"id",d+A.n(q)+"::"+A.n(j))
J.ea(i,n.h(a6,j).M2())
J.b9(k,i)}J.ea(k,l)
h=k
w=J.al(h)===0?8:10
break
case 8:w=11
return A.b(a1.a1("artigos_grifos").hw(0).a8("user_id",r).a8("tabela_codigo",a2).a8("numero_artigo",q),$async$a5D)
case 11:w=9
break
case 10:w=12
return A.b(a1.a1("artigos_grifos").hU(A.a7(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aF(Date.now(),0,!1).de().ck()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a5D)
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
return A.l($async$a5D,v)},
e1I(d,e){return B.f9q(d,e)},
f9q(d,e){var w=0,v=A.m(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$e1I=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=Y.nl()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a1("artigos_grifos").ar(0,"highlights").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(g.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ec(),$async$e1I)
case 7:q=a1
g=q
p=g==null?null:J.t(g,"highlights")
if(!x.j.b(p)){u=C.lD
w=1
break}o=A.a([],x.Z)
for(g=J.af(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.b9(o,B.ekQ(A.bP(n,k,j)))}o=o
g=A.a5(o).i("X<1>")
o=A.I(new A.X(o,new B.e1J(),g),g.i("N.E"))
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
return A.l($async$e1I,v)},
e1J:function e1J(){},
axG:function axG(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
axI:function axI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
euI(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.an_.W(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.an_.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.d20.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d94.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.d0U.h(0,t)
if(p!=null)return"leis/"+p}return null},
esU(d){var w,v,u,t=null,s=A.a4(d,"\xba",""),r=A.hb(A.a4(s,"\xb0",""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dQj(),t),q=A.V("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bq(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.be(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eZd(d){var w,v,u,t,s,r=null,q=A.jX(d),p=q==null?r:q.gf_(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.V("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a4(q.toLowerCase(),w,"")
q=A.V("_\\d{10,}$",!0,!1,!1,!1)
v=A.hb(A.a4(v,q,""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dQi(),r)
u=A.V("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bq(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.be(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
feS(d,e,f,g){var w,v,u,t=B.euI(e,g,d),s=B.esU(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eS(D.c.gM(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aV(D.m.q(v),4,"0")+u+".mp3")},
fbR(d,e,f,g,h){var w,v=A.ll(f),u=B.esU(g),t=B.euI(e,h,d),s=A.jX(v),r=s==null?null:s.gf_(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.R(v,"https://")||D.b.R(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eZd(v)===u&&w)return v
return B.feS(d,e,g,h)},
dQj:function dQj(){},
dQi:function dQi(){},
eXf(){return A.e5("artigo_praticar_cp","")},
eY2(){return A.e5("praticar_artigo","")},
a0F:function a0F(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bWh:function bWh(d){this.a=d},
a0J:function a0J(d,e){this.c=d
this.a=e},
bXu:function bXu(d){this.a=d},
LX:function LX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXv:function bXv(d){this.a=d},
eSm(d,e,f,g){return new B.LS(f,g,e,d,null)},
eRk(d,e,f){return new B.L4(f,d,e,null)},
C3:function C3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
MC:function MC(d){this.a=d},
aO1:function aO1(d,e){var _=this
_.d=$
_.ct$=d
_.aD$=e
_.c=_.a=null},
LS:function LS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqr:function aqr(d,e,f,g,h){var _=this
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
dvB:function dvB(d){this.a=d},
dvA:function dvA(d){this.a=d},
duR:function duR(){},
duS:function duS(){},
duF:function duF(d,e){this.a=d
this.b=e},
duO:function duO(d){this.a=d},
duP:function duP(d,e){this.a=d
this.b=e},
duQ:function duQ(d){this.a=d},
duH:function duH(){},
duG:function duG(d,e){this.a=d
this.b=e},
dv7:function dv7(d,e){this.a=d
this.b=e},
dvf:function dvf(d){this.a=d},
dv4:function dv4(){},
dv3:function dv3(d){this.a=d},
duZ:function duZ(d,e){this.a=d
this.b=e},
dv_:function dv_(d,e){this.a=d
this.b=e},
dv1:function dv1(d){this.a=d},
dv0:function dv0(d,e){this.a=d
this.b=e},
dv2:function dv2(d){this.a=d},
dv5:function dv5(){},
dv6:function dv6(d){this.a=d},
duY:function duY(d){this.a=d},
duX:function duX(d){this.a=d},
duW:function duW(d,e){this.a=d
this.b=e},
duT:function duT(d){this.a=d},
duU:function duU(d){this.a=d},
duV:function duV(d,e){this.a=d
this.b=e},
dvc:function dvc(d){this.a=d},
dvb:function dvb(d,e){this.a=d
this.b=e},
dvd:function dvd(d,e){this.a=d
this.b=e},
dva:function dva(d,e){this.a=d
this.b=e},
dve:function dve(d){this.a=d},
dv9:function dv9(d,e){this.a=d
this.b=e},
dv8:function dv8(){},
duJ:function duJ(d){this.a=d},
duK:function duK(d){this.a=d},
duL:function duL(d){this.a=d},
duM:function duM(d){this.a=d},
duN:function duN(d){this.a=d},
duI:function duI(d){this.a=d},
dvk:function dvk(d){this.a=d},
dvl:function dvl(d){this.a=d},
dvj:function dvj(d){this.a=d},
dvm:function dvm(d){this.a=d},
dvi:function dvi(d){this.a=d},
dvs:function dvs(d){this.a=d},
dvt:function dvt(d){this.a=d},
dvu:function dvu(d){this.a=d},
dvh:function dvh(d,e){this.a=d
this.b=e},
dvv:function dvv(d){this.a=d},
dvw:function dvw(d){this.a=d},
dvx:function dvx(d){this.a=d},
dvy:function dvy(d){this.a=d},
dvz:function dvz(d){this.a=d},
dvn:function dvn(d){this.a=d},
dvg:function dvg(d,e){this.a=d
this.b=e},
dvo:function dvo(d){this.a=d},
dvp:function dvp(d){this.a=d},
dvq:function dvq(d){this.a=d},
dvr:function dvr(d){this.a=d},
L4:function L4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apy:function apy(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cWt:function cWt(d){this.a=d},
cWu:function cWu(){},
cWa:function cWa(d){this.a=d},
cWb:function cWb(d,e){this.a=d
this.b=e},
cWc:function cWc(d){this.a=d},
cWh:function cWh(){},
cVY:function cVY(d,e){this.a=d
this.b=e},
cVe:function cVe(d){this.a=d},
cVf:function cVf(d){this.a=d},
cWv:function cWv(d){this.a=d},
cWg:function cWg(d,e){this.a=d
this.b=e},
cWz:function cWz(d,e){this.a=d
this.b=e},
cWC:function cWC(d){this.a=d},
cVZ:function cVZ(d,e){this.a=d
this.b=e},
cW_:function cW_(d){this.a=d},
cX2:function cX2(d){this.a=d},
cWf:function cWf(d,e){this.a=d
this.b=e},
cWk:function cWk(d){this.a=d},
cWj:function cWj(){},
cWl:function cWl(d,e,f){this.a=d
this.b=e
this.c=f},
cWi:function cWi(){},
cWm:function cWm(d,e,f){this.a=d
this.b=e
this.c=f},
cWn:function cWn(d,e){this.a=d
this.b=e},
cWo:function cWo(d,e){this.a=d
this.b=e},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWp:function cWp(d){this.a=d},
cWq:function cWq(d,e){this.a=d
this.b=e},
cWs:function cWs(d,e){this.a=d
this.b=e},
cVx:function cVx(d,e){this.a=d
this.b=e},
cVn:function cVn(d){this.a=d},
cVo:function cVo(d,e,f){this.a=d
this.b=e
this.c=f},
cVp:function cVp(d,e){this.a=d
this.b=e},
cVm:function cVm(d){this.a=d},
cVq:function cVq(d,e){this.a=d
this.b=e},
cVl:function cVl(d){this.a=d},
cVr:function cVr(d,e){this.a=d
this.b=e},
cVs:function cVs(d,e){this.a=d
this.b=e},
cVk:function cVk(d){this.a=d},
cVt:function cVt(d,e){this.a=d
this.b=e},
cVj:function cVj(d){this.a=d},
cVg:function cVg(){},
cVu:function cVu(d,e){this.a=d
this.b=e},
cVi:function cVi(d){this.a=d},
cVv:function cVv(d,e){this.a=d
this.b=e},
cVh:function cVh(d){this.a=d},
cVw:function cVw(d,e){this.a=d
this.b=e},
cVW:function cVW(d){this.a=d},
cVX:function cVX(d){this.a=d},
cVS:function cVS(d){this.a=d},
cVT:function cVT(d,e){this.a=d
this.b=e},
cVR:function cVR(d){this.a=d},
cVU:function cVU(d,e){this.a=d
this.b=e},
cVQ:function cVQ(d){this.a=d},
cVV:function cVV(d,e){this.a=d
this.b=e},
cVP:function cVP(d){this.a=d},
cWA:function cWA(d){this.a=d},
cWD:function cWD(d,e){this.a=d
this.b=e},
cVy:function cVy(d,e){this.a=d
this.b=e},
cVz:function cVz(d,e){this.a=d
this.b=e},
cWx:function cWx(d){this.a=d},
cWy:function cWy(){},
cWd:function cWd(d,e,f){this.a=d
this.b=e
this.c=f},
cWe:function cWe(d,e,f){this.a=d
this.b=e
this.c=f},
cW3:function cW3(d){this.a=d},
cW4:function cW4(d){this.a=d},
cW7:function cW7(d){this.a=d},
cW0:function cW0(d,e){this.a=d
this.b=e},
cW6:function cW6(d){this.a=d},
cW1:function cW1(d,e){this.a=d
this.b=e},
cW5:function cW5(d){this.a=d},
cW2:function cW2(d){this.a=d},
cW8:function cW8(d){this.a=d},
cW9:function cW9(d){this.a=d},
cWB:function cWB(d,e){this.a=d
this.b=e},
cWw:function cWw(d){this.a=d},
cVO:function cVO(d,e,f){this.a=d
this.b=e
this.c=f},
cVF:function cVF(d,e){this.a=d
this.b=e},
cVE:function cVE(d){this.a=d},
cVG:function cVG(d,e){this.a=d
this.b=e},
cVH:function cVH(d,e){this.a=d
this.b=e},
cVD:function cVD(d,e){this.a=d
this.b=e},
cVI:function cVI(){},
cVJ:function cVJ(d,e,f){this.a=d
this.b=e
this.c=f},
cVC:function cVC(d,e){this.a=d
this.b=e},
cVK:function cVK(d,e,f){this.a=d
this.b=e
this.c=f},
cVB:function cVB(d){this.a=d},
cVL:function cVL(){},
cVM:function cVM(d,e,f){this.a=d
this.b=e
this.c=f},
cVA:function cVA(d){this.a=d},
cVN:function cVN(d,e){this.a=d
this.b=e},
cWO:function cWO(d){this.a=d},
cWL:function cWL(d,e){this.a=d
this.b=e},
cWM:function cWM(d,e){this.a=d
this.b=e},
cWN:function cWN(d,e){this.a=d
this.b=e},
cWP:function cWP(d){this.a=d},
cWK:function cWK(d){this.a=d},
cWQ:function cWQ(d){this.a=d},
cWV:function cWV(d,e){this.a=d
this.b=e},
cWJ:function cWJ(d,e){this.a=d
this.b=e},
cWW:function cWW(d){this.a=d},
cWX:function cWX(d){this.a=d},
cWY:function cWY(d){this.a=d},
cWI:function cWI(d){this.a=d},
cX1:function cX1(d){this.a=d},
cWH:function cWH(d){this.a=d},
cWZ:function cWZ(d){this.a=d},
cX_:function cX_(d){this.a=d},
cX0:function cX0(d){this.a=d},
cWR:function cWR(d){this.a=d},
cWS:function cWS(d){this.a=d},
cWT:function cWT(d){this.a=d},
cWG:function cWG(d){this.a=d},
cWU:function cWU(d,e){this.a=d
this.b=e},
cWE:function cWE(d,e){this.a=d
this.b=e},
cWF:function cWF(d){this.a=d},
asm:function asm(){},
aBJ:function aBJ(d,e){this.c=d
this.a=e},
eq3(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Nu(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Nu(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.Q(u),s=0;s<3;++s){r=t.h(u,C.cEX[s])
if(n.b(r)){q=J.t(r,"url")
q=q==null?null:D.b.p(J.a0(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.t(r,"url")
v=n==null?null:D.b.p(J.a0(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.ecz(B.Nu(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.ecz(B.Nu(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.etW(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.eu(B.Nu(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.ng(w,n,t,v,q,p,B.etW(o==null?d.h(0,"views"):o))},
Nu(d){var w=d==null?null:D.b.p(J.a0(d))
return w==null?"":w},
etW(d){var w,v
if(typeof d=="number")return D.k.ab(d)
w=B.Nu(d)
v=A.V("[^0-9-]",!0,!1,!1,!1)
w=A.be(A.a4(w,v,""),null)
return w==null?0:w},
ecz(d){var w,v=A.a4(d,"&quot;",'"')
v=A.a4(v,"&#39;","'")
v=A.a4(v,"&apos;","'")
v=A.a4(v,"&lt;","<")
v=A.a4(v,"&gt;",">")
v=A.a4(v,"&amp;","&")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
a5w(d){var w,v={}
v.a=d.toLowerCase()
C.d2y.au(0,new B.e3c(v))
v=v.a
w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a4(v,w," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
avP(d,e){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=B.a5w(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dTu.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
auQ(d){var w=B.ecz(d),v=A.V("\\s+",!0,!1,!1,!1)
w=A.a4(w,v," ")
v=A.V("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.p(A.a4(w,v,""))},
ef5(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a5w(d.b),o=B.a5w(d.c),n=B.a5w(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.avP(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
if(A.df(p,t,0))m+=9
if(A.df(o,t,0))m+=2}w=A.V("\\d+",!0,!1,!1,!1).bq(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.V("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a5w(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a5w(h)
if(q.length>=2){w=A.V("(^| )"+A.Aj(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
ezn(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.J(x.N,r)
for(w=J.af(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bj(0,u,new B.e5i(v))}w=q.$ti.i("bp<2>")
w=A.I(new A.bp(q,w),w.i("N.E"))
w=new A.tw(w,A.a5(w).i("tw<1>"))
t=w.gc3(w).by(0)
D.c.bi(t,new B.e5j(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.L)(t),++s){u=t[s].b
if(B.ef5(u,e,f,g,i,j)>=h)w.push(u)}return A.bQ(w,0,A.cu(3,"count",x.S),r).i6(0,!1)},
etg(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
esV(d){var w,v,u,t
for(w=new A.k4(B.a5w(d)),v=x.gS,w=new A.b8(w,w.gD(0),v.i("b8<b6.E>")),v=v.i("b6.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.n6(u,16)},
dSE(d){return B.f0V(d)},
f0V(a0){var w=0,v=A.m(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dSE=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$dSE)
case 7:r=a2
i=B.esV(a0)
q=A.bh(J.t(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bx(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.eu(B.Nu(J.t(p,"salvoEm")))
n=B.Nu(J.t(p,"fonte"))
m=J.E(n,"youtube_api")?D.MV:D.a0A
if(o==null||new A.aF(Date.now(),0,!1).c6(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.t(p,"videos")
if(x.j.b(k))for(h=J.af(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.b9(l,B.eq3(A.bP(j,g,f)))}if(J.al(l)===0){u=null
w=1
break}i=l
i=A.bQ(i,0,A.cu(3,"count",x.S),A.a5(i).c).i6(0,!1)
h=J.al(n)===0?"catalogo":n
g=B.Nu(J.t(p,"aviso"))
u=new B.Rj(i,a0,h,g)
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
return A.l($async$dSE,v)},
auX(d){return B.f2p(d)},
f2p(d){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$auX=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$auX)
case 6:s=f
p=B.esV(d.b)
o=new A.aF(Date.now(),0,!1).ck()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.L)(n),++l){q=n[l]
J.b9(r,q.aJ())}w=7
return A.b(s.aN("String",p,D.R.bn(A.a7(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$auX)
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
return A.l($async$auX,v)},
f3k(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bx(0,o,null)}catch(w){return C.pF}v=x.f
u=v.b(o)?J.t(o,"videos"):o
if(!x.j.b(u))return C.pF
t=A.a([],x.R)
for(s=J.af(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.eq3(A.bP(p,r,q)))}v=x.ci
v=A.I(new A.X(t,new B.dV9(),v),v.i("N.E"))
return v},
dPO(d,e,f,g,h,i){var w=0,v=A.m(x.L),u,t,s,r,q,p,o
var $async$dPO=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:r=B.etg()
q=r==null
p=q?null:r.gaP().e.a
if(q||p==null){u=C.pF
w=1
break}q=r.ax
q===$&&A.e()
t=x.N
s=A.a7(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.ky("videoaula-artigo-youtube",A.a7(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aw(0,D.uv),$async$dPO)
case 3:u=o.f3k(k.a)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dPO,v)},
f2Y(d){var w,v=A.V("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a4(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
dPH(d,e){var w=0,v=A.m(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dPH=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=B.etg()
if(l==null){u=C.pF
w=1
break}t=x.N
s=A.cs(B.avP(e,5),t)
s.v(0,B.avP(d,5))
r=A.M(s).i("kS<1,c>")
q=r.i("X<N.E>")
p=A.kb(new A.X(new A.kS(s,B.ff2(),r),new B.dPI(),q),5,q.i("N.E"))
if(!p.gT(0).t()){u=C.pF
w=1
break}o=new B.dPK(l,A.eN(p,new B.dPJ(),A.M(p).i("N.E"),t).a5(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(U.px[n]))
w=3
return A.b(A.dQ(t,!1,x.L),$async$dPH)
case 3:m=g
t=A.a([],x.R)
for(s=J.af(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dPH,v)},
dPL(){var w=0,v=A.m(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dPL=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.oS().uw("assets/videoaulas/catalogo_reserva.json"),$async$dPL)
case 7:r=e
q=D.R.bx(0,r,null)
if(!x.j.b(q)){u=C.pF
w=1
break}p=A.a([],x.R)
for(n=J.af(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=T.bbQ("",A.bP(o,l,k))
J.b9(p,new B.ng(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=C.pF
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dPL,v)},
Nx(d,e,f,g,h,i,j){return B.f4S(d,e,f,g,h,i,j)},
f4S(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.m(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Nx=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.auQ(b1)
if(a3.length===0||B.avP(a3,8).length===0)a3=B.auQ(a5)
if(a3.length===0||B.avP(a3,8).length===0)a3=D.c.a5(B.avP(b0,6)," ")
k=B.auQ(a8)
j=B.auQ(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a5(i," ")
h=A.V("\\s+",!0,!1,!1,!1)
r=D.b.p(A.a4(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dSE(r),$async$Nx)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dPO(a5,r,a7,a8,a9,b1),$async$Nx)
case 10:p=b3
o=B.ezn(p,r,a7,a8,-1000,a9,b1)
w=J.al(o)!==0?11:12
break
case 11:n=new B.Rj(o,r,"youtube_api","")
w=13
return A.b(B.auX(n),$async$Nx)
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
case 9:e=B.dPH(r,b1)
d=B.dPL()
w=14
return A.b(e,$async$Nx)
case 14:a0=b3
w=15
return A.b(d,$async$Nx)
case 15:a1=b3
i=A.I(a0,x.eg)
D.c.v(i,a1)
a2=B.ezn(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Rj(a2,r,"catalogo",i)
w=18
return A.b(B.auX(n),$async$Nx)
case 18:u=n
w=1
break
case 17:throw A.y(C.aPd)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Nx,v)},
ng:function ng(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Rj:function Rj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahw:function ahw(){},
e3c:function e3c(d){this.a=d},
e5i:function e5i(d){this.a=d},
e5j:function e5j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dV9:function dV9(){},
dPI:function dPI(){},
dPJ:function dPJ(){},
dPK:function dPK(d,e){this.a=d
this.b=e},
SC:function SC(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1W:function b1W(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dJg:function dJg(d){this.a=d},
dJh:function dJh(d,e){this.a=d
this.b=e},
dJi:function dJi(d,e){this.a=d
this.b=e},
dJd:function dJd(d){this.a=d},
dJf:function dJf(d,e){this.a=d
this.b=e},
dJe:function dJe(){},
dJj:function dJj(d){this.a=d},
dJk:function dJk(d){this.a=d},
dJl:function dJl(d){this.a=d},
dJm:function dJm(d){this.a=d},
Cn:function Cn(){},
aph:function aph(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cRH:function cRH(d){this.a=d},
cRG:function cRG(d,e){this.a=d
this.b=e},
cRJ:function cRJ(d){this.a=d},
cRE:function cRE(d,e,f){this.a=d
this.b=e
this.c=f},
cRI:function cRI(d){this.a=d},
cRF:function cRF(d){this.a=d},
afY:function afY(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
a7g:function a7g(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
aNo:function aNo(d,e,f,g){var _=this
_.d=$
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},
c5m:function c5m(d){this.a=d},
aZr:function aZr(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cMv:function cMv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
as9:function as9(){},
eqS(d){var w,v,u,t,s=new A.bj($.as().r,D.a7,null,null,A.a([],x.v)),r=d*0.42
s.I(new A.c6(0,r))
w=-d
v=d*0.02
u=w*0.42
s.I(new A.hf(w*0.62,v,w*0.5,u,w*0.23,u))
t=w*0.33
s.I(new A.hf(w*0.1,u,w*0.02,t,0,w*0.25))
s.I(new A.hf(v,t,d*0.1,u,d*0.23,u))
s.I(new A.hf(d*0.5,u,d*0.62,v,0,r))
s.I(new A.dk())
return s},
abn:function abn(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.y=i
_.a=j},
aTP:function aTP(d,e,f,g){var _=this
_.d=$
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},
cu4:function cu4(d){this.a=d},
aSx:function aSx(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
at9:function at9(){},
csn:function csn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
cso:function cso(d){this.a=d},
aD1:function aD1(d,e,f){this.d=d
this.z=e
this.a=f},
f3f(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.J(q,q)
q=p.$ti.i("bn<1>")
w=A.I(new A.bn(p,q),q.i("N.E"))
D.c.er(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xl.bL(D.cU.bL(D.R.bn(q,null)))
return new B.EX(d.q(0),A.fM(["uri",!1,A.auI(r.a)],x.X))},
EX:function EX(d,e){this.a=d
this.b=e},
rr:function rr(){},
bCc:function bCc(){},
bCd:function bCd(d){this.a=d},
aFC:function aFC(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFB:function aFB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
K_:function K_(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bCa:function bCa(d,e,f){this.a=d
this.b=e
this.c=f},
bC9:function bC9(d,e,f){this.a=d
this.b=e
this.c=f},
bC8:function bC8(d,e){this.a=d
this.b=e},
K0:function K0(d,e,f){this.a=d
this.b=e
this.c=f},
a5x(){var w=0,v=A.m(x.H),u,t
var $async$a5x=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if($.eu1){w=1
break}if($.aM==null)A.aLV()
$.aM.toString
t=$.eDt()
A.VD("Setting PdfrxEntryFunctions instance: "+t.q(0))
if($.b8d()!==t)$.euZ=$.euZ+1
$.eO8=t
if($.emE==null)$.emE=new B.e3Q()
w=3
return A.b(B.e3Z(),$async$a5x)
case 3:$.eu1=!0
case 1:return A.k(u,v)}})
return A.l($async$a5x,v)},
Zz(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.eO0(d,e,f,g,h,i,j,k,l,m,n,o,p)},
eO0(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.m(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$Zz=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.fec(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bCo(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$Zz)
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
o=l?B.f6f(p):null
k=o
w=7
return A.b(k==null?B.acR(p,q):k,$async$Zz)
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
return A.l($async$Zz,v)},
acR(d,e){return B.eNZ(d,e)},
eNZ(d,e){var w=0,v=A.m(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$acR=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.aaI(m==null?A.ay(A.aW("Display-only images have no raw pixel buffer.")):m),$async$acR)
case 3:l=g
k=null
t=4
p=new B.bsh(d.a,d.b,C.dzd)
p.a=l.a
k=p
w=7
return A.b(k.ar3(n,o),$async$acR)
case 7:q=g
t=8
w=11
return A.b(q.jt(),$async$acR)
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
return A.l($async$acR,v)},
ZD(d,e,f){var w=e.gmo(),v=d.at4(0,w.a,e),u=f.b/e.gbf(e)
return new A.ac(v.a*u,(e.gbf(e)-v.b)*u,v.c*u,(e.gbf(e)-v.d)*u)},
bCG(d,e,f){var w=f.a,v=f.b
return B.ZD(d,e,new A.am(f.c-w,f.d-v)).nW(0,w,v)},
emD(d,e,f){var w=d.at4(0,e.gmo().a,e),v=f.b,u=(f.d-v)/e.gbf(e)
return new A.q(w.a*u+f.a,(e.gbf(e)-w.b)*u+v)},
bAG(d,e,f){var w=e.gbf(e)/f.b,v=e.gbf(e),u=e.gmo()
return new B.yT(d.a*w,v-d.b*w).chV(u.a,e)},
e3Q:function e3Q(){},
bCo:function bCo(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
e3Z(){var w=0,v=A.m(x.H)
var $async$e3Z=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.e3(new B.e4_()))
w=2
return A.b($.b8d().Fc(),$async$e3Z)
case 2:return A.k(null,v)}})
return A.l($async$e3Z,v)},
f6f(d){var w=d.d
d.d=null
if(w==null)return null
return B.dQL(w)},
dQL(d){return B.eZI(d)},
eZI(d){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dQL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.iv(d,"ImageBitmap")
if(!r)A.ay(A.d3("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.as()
q=d.width
p=d.height
o=A.e98(d)
r=A.dq(A.a9k(r.apr(o),q,p,o),x.B)
w=7
return A.b(r,$async$dQL)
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
return A.l($async$dQL,v)},
e4_:function e4_(){},
Ab(d,e){var w=0,v=A.m(x.Y),u,t,s,r,q
var $async$Ab=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bO(e)
r=x.Y
q=A
w=3
return A.b(A.fQ(t.sendCommand(d,s,null),x.X),$async$Ab)
case 3:u=r.a(q.NA(g))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Ab,v)},
dUp(d,e,f,g){return B.f2B(d,e,f,g,g.i("+(S<T?,@>,0?)"))},
f2B(d,e,f,g,h){var w=0,v=A.m(h),u,t,s,r
var $async$dUp=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bO(f)
w=3
return A.b(A.fQ(s.sendCommand(d,r,null),x.X),$async$dUp)
case 3:s=j
s.toString
A.iG(s)
t=s[e]
delete s[e]
u=new A.W(x.Y.a(A.NA(s)),t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dUp,v)},
e9P(d){var w,v=$.e9R
if(v!=null)return B.e9Q(d,B.e9Q(v,null))
w=$.Dc
return B.e9Q(w.v4("packages/pdfrx/assets/"+d),null)},
e9Q(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.dj(v==null?w.window.location.href:v,0,null).Mo(A.dj(d,0,null)).q(0)},
era(d){var w=J.Q(d),v=w.h(d,"title"),u=B.f1O(w.h(d,"dest"))
w=J.bI(x.j.a(w.h(d,"children")),new B.cD_(),x.eZ)
w=A.I(w,w.$ti.i("at.E"))
return new B.yR(v,u,w)},
eVg(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cD5(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eVh(d){var w=J.Q(d),v=D.k.ab(A.i3(w.h(d,"permissions"))),u=D.k.ab(A.i3(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.aFJ(v,u)
else return null},
ebm(d,e){var w=J.bI(e,new B.cDc(d),x.oh)
w=A.I(w,w.$ti.i("at.E"))
return w},
fec(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.aB(d)===C.fcd||A.aB(d)===C.fce))break
d=w.a(d).a}if(!(d instanceof B.MX))return!1
return!0},
f1O(d){var w,v,u,t
if(d==null)return null
w=J.Q(d)
v=x.j.a(w.h(d,"params"))
u=D.k.ab(A.i3(w.h(d,"pageIndex")))
w=B.eNY(A.bl(w.h(d,"command")))
t=J.bI(v,new B.dTX(),x.i)
t=A.I(t,t.$ti.i("at.E"))
return new B.aFz(u+1,w,t)},
cFK:function cFK(d,e){this.a=d
this.b=e},
bD0:function bD0(){this.a=!1},
bD3:function bD3(d){this.a=d},
bD1:function bD1(d){this.a=d},
bD2:function bD2(d){this.a=d},
bD4:function bD4(d,e){this.a=d
this.b=e},
bD5:function bD5(d){this.a=d},
bD6:function bD6(d){this.a=d},
bD7:function bD7(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aVI:function aVI(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cD6:function cD6(d){this.a=d},
cD7:function cD7(){},
cD_:function cD_(){},
cDb:function cDb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cD8:function cD8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cD9:function cD9(){},
cDa:function cDa(){},
cD5:function cD5(d,e,f){this.a=d
this.b=e
this.c=f},
cD3:function cD3(d,e,f){this.a=d
this.b=e
this.c=f},
cD0:function cD0(d,e){this.a=d
this.b=e},
cD1:function cD1(){},
cD2:function cD2(d,e){this.a=d
this.b=e},
cD4:function cD4(d){this.a=d},
cDc:function cDc(d){this.a=d},
aVK:function aVK(d){this.a=!1
this.b=d},
MX:function MX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cDs:function cDs(d){this.a=d},
cDt:function cDt(d){this.a=d},
cDu:function cDu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cDv:function cDv(){},
acS:function acS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dTX:function dTX(){},
b4o:function b4o(){},
bsX(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.an(0,e)
v=f.an(0,e)
return e.ak(0,v.p_(A.aH(w.uc(v)/s,0,1)))},
eLK(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.an(0,p),n=e.b,m=n.an(0,p),l=e.d,k=l.an(0,p),j=o.uc(m),i=m.uc(m),h=o.uc(k),g=k.uc(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bsX(d,p,n),B.bsX(d,n,w),B.bsX(d,w,l),B.bsX(d,l,p)]
u=A.eq()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bs()},
eLI(d,e,f,g,h){return g},
etM(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
etO(d){var w=d.Bb().a
return new A.q(w[0],w[1])},
evy(d,e){var w,v,u,t,s,r,q=new A.d8(new Float64Array(16))
q.bZ(d)
q.kY(q)
w=e.a
v=e.b
u=new A.dX(new Float64Array(3))
u.ey(w,v,0)
u=q.ld(u)
t=e.c
s=new A.dX(new Float64Array(3))
s.ey(t,v,0)
s=q.ld(s)
v=e.d
r=new A.dX(new Float64Array(3))
r.ey(t,v,0)
r=q.ld(r)
t=new A.dX(new Float64Array(3))
t.ey(w,v,0)
t=q.ld(t)
w=new A.dX(new Float64Array(3))
w.bZ(u)
v=new A.dX(new Float64Array(3))
v.bZ(s)
u=new A.dX(new Float64Array(3))
u.bZ(r)
s=new A.dX(new Float64Array(3))
s.bZ(t)
return new A8.R2(w,v,u,s)},
etz(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.G,v=0;v<4;++v){u=q[v]
t=B.eLK(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.q(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.q(w.a,s)}return new A.q(B.Ee(w.a),B.Ee(w.b))},
ec7(d,e){var w
switch(e.a){case 0:w=new A.q(d.a,0)
break
case 1:w=new A.q(0,d.b)
break
default:w=null}return w},
f_T(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.a9:D.C},
erB(d){return new A.ac(B.Ee(d.a),B.Ee(d.b),B.Ee(d.c),B.Ee(d.d))},
aaW:function aaW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
Ys:function Ys(d,e,f,g){var _=this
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
bsV:function bsV(){},
aTs:function aTs(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
al4:function al4(d,e){this.a=d
this.b=e},
alz:function alz(){},
ezS(d,e){if(A.eK(d,D.bR,x.aD)!=null)return e
return Ba.eMl(e,d,C.ccD,null)},
aRb:function aRb(){},
bAZ:function bAZ(d,e){this.a=d
this.b=$
this.c=e},
bB3:function bB3(d,e){this.a=d
this.b=e},
bB4:function bB4(d,e,f){this.a=d
this.b=e
this.c=f},
bB1:function bB1(d,e){this.a=d
this.b=e},
bB2:function bB2(d,e,f){this.a=d
this.b=e
this.c=f},
bB0:function bB0(d,e,f){this.a=d
this.b=e
this.c=f},
bB5:function bB5(d){this.a=d},
bB6:function bB6(d,e,f){this.a=d
this.b=e
this.c=f},
bB_:function bB_(d,e){this.a=d
this.b=e},
a3o:function a3o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bB7:function bB7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bB8:function bB8(){},
bB9:function bB9(d){this.a=d},
bBa:function bBa(d){this.a=d},
fdG(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gLA(0))return null
w=d.a
v=w*e
u=d.b
t=u*e
s=(d.c-w)*e
r=(d.d-u)*e
if(!isFinite(v)||!isFinite(t)||!isFinite(s)||!isFinite(r))return null
w=D.k.ab(v)
u=D.k.ab(t)
q=D.k.ab(s)
return new A.aYu([D.k.ab(r),q,w,u])},
eyf(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nW(0,-a2,-a3),a5=B.fdG(a4,a8)
if(a5==null)return null
w=a5.a
v=w[2]
u=w[3]
t=w[1]
s=w[0]
r=new B.vd(a6,a7,a8,v,u,t,s)
if(t<1||s<1||a9<=t*s)return r
q=(a6.c-a2)*a8
p=(a6.d-a3)*a8
if(!isFinite(q)||!isFinite(p))return null
o=D.k.dl(a4.a*a8)
n=D.k.dl(a4.b*a8)
m=D.k.eu(a4.c*a8)
l=D.k.eu(a4.d*a8)
k=D.k.eu(q)
j=D.k.eu(p)
i=new B.e3C(k,m,o,j,l,n)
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
return new B.vd(a6,new A.ac(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
vd:function vd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e3C:function e3C(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
faF(d,e,f){var w=null
return B.ezS(d,A.w(w,A.aO(A.x(A.a([new B.al2(new B.e3F(e,f,!0),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,w,w),D.h,D.zL,w,w,w,w,w,w,w,w,w,w))},
e3F:function e3F(d,e,f){this.a=d
this.b=e
this.c=f},
e3E:function e3E(){},
al2:function al2(d,e){this.c=d
this.a=e},
al3:function al3(d){this.d=d
this.c=this.a=null},
acX:function acX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aVM:function aVM(d){this.d=d
this.c=this.a=null},
cDD:function cDD(d){this.a=d},
cDC:function cDC(d){this.a=d},
cDE:function cDE(d){this.a=d},
a12:function a12(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
c_X:function c_X(d,e,f){this.a=d
this.b=e
this.c=f},
c_W:function c_W(d,e){this.a=d
this.b=e},
c_Y:function c_Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c_U:function c_U(d){this.c=d
this.d=0},
c_V:function c_V(d,e){this.a=d
this.b=e},
bCP:function bCP(d){this.c=d
this.d=0},
bCQ:function bCQ(d,e){this.a=d
this.b=e},
Ms:function Ms(d,e,f){this.c=d
this.d=e
this.a=f},
b3D:function b3D(){this.c=this.a=this.d=null},
dOt:function dOt(d,e){this.a=d
this.b=e},
dOs:function dOs(){},
aaf:function aaf(d){this.a=d},
acO:function acO(d,e){this.a=d
this.b=e},
bCq:function bCq(){},
bCp:function bCp(d,e,f){this.a=d
this.b=e
this.d=f},
ZB:function ZB(d,e){this.a=d
this.b=e},
bCv:function bCv(d){this.a=d},
bC3:function bC3(d,e){this.a=d
this.b=e},
aIQ:function aIQ(d,e,f){this.a=d
this.b=e
this.c=f},
bOE:function bOE(d){this.a=d},
bOF:function bOF(d){this.a=d},
emz(d){var w=$.az()
return new B.acP(d,A.ar(x.cl),w)},
acP:function acP(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
bCe:function bCe(d){this.a=d},
bCf:function bCf(d,e,f){this.a=d
this.b=e
this.c=f},
acQ:function acQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
er2(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.Uc(null,v+(w==null?0:w),d,e,f.i("Uc<0>"))},
eVf(d){return d.length===0},
f0v(d,e){return d===e},
eYr(d,e,f){var w=d.a6Y(0,e,!0)
return w},
aFK:function aFK(d,e,f,g,h,i,j,k,l){var _=this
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
A1:function A1(){},
cDB:function cDB(d,e){this.a=d
this.b=e},
cDw:function cDw(d,e){this.a=d
this.b=e},
cDy:function cDy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDx:function cDx(d){this.a=d},
cDA:function cDA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDz:function cDz(d,e){this.a=d
this.b=e},
xq:function xq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
Uc:function Uc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aZV:function aZV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
erb(){var w=x.S
return new B.cDe(A.ar(w),A.J(w,x.m),A.J(w,x.hU),A.J(w,x.cu),A.J(w,x.kV),A.J(w,x.lf),A.J(w,x.gd),A.J(w,x.n5),A.J(w,x.dd))},
erd(d){var w
d.a.toString
w=d.cI
if(w!=null)w.V(0)
d.d5=!1
d.eU=null
return},
ebr(d,e,f){d.a.toString
return e},
eVt(d){var w=d.x
d.eU=null
if(w!=null)d.a.toString
return},
eVx(d){return new B.cDT(d)},
eVs(d,e){d.dh=d.eH=null
d.a.toString
return!1},
erc(d,e,f){d.a.toString
return!1},
eVA(d){return new B.cDW(d)},
eVv(d){return new B.cDR(d)},
eVw(d){return new B.cDS(d)},
eVp(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vG.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.Hc(d,t,D.ds,w-1)
return!0}if(D.vF.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.Hc(d,t,D.ds,w+1)
return!0}if(D.Rg.u(0,f)){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
u=new A.bp(w,v).k(0,D.lH)||new A.bp(w,v).k(0,D.mK)?-1:1
w=d.S
if(w==null){w=d.ax
w.toString}B.Hc(d,t,D.ds,w+u)
return!0}if(D.pJ.u(0,f)){B.Hc(d,t,D.ds,1)
return!0}if(D.pI.u(0,f)){w=d.w.Q
w===$&&A.e()
w=w.length
d.a.toString
B.Hc(d,C.Hz,D.ds,w)
return!0}if(D.am7.u(0,f)){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.o_)||new A.bp(w,v).k(0,D.pK))){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kW)||new A.bp(w,v).k(0,D.lG)}else w=!0
if(w){B.erf(d,D.ds,!1,t)
return!0}break A}if(D.Rj.u(0,f)){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.o_)||new A.bp(w,v).k(0,D.pK))){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kW)||new A.bp(w,v).k(0,D.lG)}else w=!0
if(w){B.ere(d,D.ds,!1,t)
return!0}break A}if(D.lE.u(0,f)){B.aVO(d,new B.cDL(d))
return!0}if(D.lF.u(0,f)){B.aVO(d,new B.cDM(d))
return!0}if(D.kU.u(0,f)){B.aVO(d,new B.cDN(d))
return!0}if(D.kV.u(0,f)){B.aVO(d,new B.cDO(d))
return!0}if(D.GU.u(0,f)){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.o_)||new A.bp(w,v).k(0,D.pK))){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kW)||new A.bp(w,v).k(0,D.lG)}else w=!0
if(w){d.Go()
return!0}break A}if(D.GV.u(0,f)){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.o_)||new A.bp(w,v).k(0,D.pK))){w=$.hv.dh$
w===$&&A.e()
w=w.a
v=A.M(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kW)||new A.bp(w,v).k(0,D.lG)}else w=!0
if(w){d.PI()
return!0}}}return!1},
eVy(d){return new B.cDU(d)},
aVO(d,e){var w=d.gel(),v=w.a,u=new A.d8(new Float64Array(16))
u.bZ(v)
e.$1(u)
w.cn(0,B.A2(w.ax,B.A2(d,u,null,!0),null,!1))},
eVu(d){return new B.cDQ(d)},
eVr(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.hv.dh$
k===$&&A.e()
k=k.a
m=A.M(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kW)||new A.bp(k,m).k(0,D.lG))d.a.toString
d.akO()
try{k=$.hv.dh$
k===$&&A.e()
k=k.a
m=A.M(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kW)||new A.bp(k,m).k(0,D.lG)){w=-(e.gjf().a+e.gjf().b)/120
v=Math.pow(1.2,w)
d.a.toString
u=1
t=(v-1)*u+1
k=d.a4
if(k!=null){m=d.d
m.toString
l=e.gbF(e)
m=m.a
m.toString
l=B.ebq(m,l)
l.toString
m=d.at
m===$&&A.e()
k.b_x(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.gjf().a
q=-e.gjf().b
k=$.hv.dh$
k===$&&A.e()
k=k.a
m=A.M(k).i("bp<2>")
if((new A.bp(k,m).k(0,D.lH)||new A.bp(k,m).k(0,D.mK))&&!J.E(q,0)&&J.E(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.q(p,o)
if(B.erc(d,J.E(s,0)?n:J.eFr(n,s),!1))return
k=d.a4
if(k!=null){m=n
l=d.at
l===$&&A.e()
k.cev(0,m,l)}}finally{d.amL()}},
eVB(d){return new B.cDX(d)},
eVq(d,e){var w,v,u,t,s
d.a.toString
d.akO()
try{d.a.toString
w=1
v=(e.giq(e)-1)*w+1
u=d.a4
if(u!=null){t=e.gem()
s=d.at
s===$&&A.e()
u.b_x(0,v,t,s)}}finally{d.amL()}},
eVz(d){return new B.cDV(d)},
A2(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.ag0(e,f,w)},
ebn(d,e,f,g){var w,v,u,t=new A.dX(new Float64Array(3))
t.ey(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bFs()
v=new Float64Array(3)
new A.dX(v).ey(g,g,g)
u=new A.d8(new Float64Array(16))
u.adN(t,w)
u.ko(v[0],v[1],v[2],1)
return u},
ebo(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.gel().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbt()
v=d.as
v.toString
return B.ebn(d,w,v,u)},
eVm(d,e,f,g){var w=d.as.fA(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ac(u,p,u+t,p+m)
case 1:return new A.ac(u,p,u+r,p+o)
case 2:v-=r
return new A.ac(v,p,v+r,p+o)
case 3:v=q-m
return new A.ac(u,v,u+t,v+m)
case 4:return new A.ac(u,p,u+s,p+n)
case 5:v=f.gaZZ().a-r/2
return new A.ac(v,p,v+s,p+n)
case 6:v-=r
return new A.ac(v,p,v+s,p+n)
case 7:v=f.gbt().b-m/2
return new A.ac(u,v,u+s,v+n)
case 8:return A.e8(f.gbt(),m,r)
case 9:v-=r
u=f.gbt().b-m/2
return new A.ac(v,u,v+s,u+n)
case 10:v=q-m
return new A.ac(u,v,u+s,v+n)
case 11:v=f.gbt().a-r/2
q-=m
return new A.ac(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.ac(v,q,v+s,q+n)
case 13:return f}},
erg(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eVk(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.So}else w=e
v=d.x.a[f-1].d8(B.erg(d))
if(w===C.dww){r=v.gbt()
u=d.as
u.toString
return B.ebn(d,r,u,g)}if(r)t=d.X
else{d.a.toString
t=D.W}s=B.eJA(t,v)
return B.ebo(d,B.eVm(d,w,s,g),null,g)},
a3r(d,e,f){var w=0,v=A.m(x.H)
var $async$a3r=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aVN(d,e,null,f,null),$async$a3r)
case 2:return A.k(null,v)}})
return A.l($async$a3r,v)},
aVN(d,e,f,g,h){return B.eVj(d,e,f,g,h)},
eVj(a0,a1,a2,a3,a4){var w=0,v=A.m(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aVN=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cDH(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eU=null
a0.amM();++a0.r
k=a0.f
k===$&&A.e()
k.sB(0,k.a);--a0.r
a0.cQ=null
o=B.A2(a0,a1,a2,!0)
if(a3.a===0){a0.gel().cn(0,o)
u=!0
r=[1]
w=5
break}n=new A.JH(a0.gel().a,o)
j=n
e.a=new A.aZ(k,j,A.M(j).i("aZ<br.T>"))
k.ai(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aXC(B.C_(o,h,0).gbt())
i=h}}l=i
g=new B.cDF(e,a0,n,m,a4,l,a2)
q=g
a0.cQ=g
k.z=D.dA
w=7
return A.b(k.iO(1,D.dC,a3).gWZ(),$async$aVN)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a2(d) instanceof A.SN){u=!1
r=[1]
w=5
break}else throw d
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
e=e.a
if(e!=null)e.a.U(0,p)
if(q!=null){e=a0.cQ
k=q
k=e==null?k==null:e===k
e=k}else e=!1
if(e)a0.cQ=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVN,v)},
eVl(d,e,f){var w,v,u,t,s,r=d.gel(),q=r.a,p=d.as
p.toString
w=B.C_(q,p,f)
q=e.a
p=e.b
if(w.k(0,new A.q(q,p))&&w.k(0,new A.q(e.c,e.d)))return r.a
v=e.c
u=w.c
t=w.a
s=u-t
if(v-q<=s&&e.d-p<w.d-w.b){if(!(q<t))q=v<u?t:t+v-u
v=w.b
if(!(p<v)){p=e.d
u=w.d
p=p<u?v:v+p-u}return B.ebo(d,new A.ac(q,p,q+s,p+(w.d-v)).d8(f/r.a.a[0]),null,null)}return B.ebo(d,e,f,null)},
eVn(d,e,f,g){var w=B.eVl(d,e,g)
if(w===d.gel().a)return B.a3r(d,w,f)
return B.a3r(d,B.ebr(d,w,null),f)},
Hc(d,e,f,g){return B.eVo(d,e,f,g)},
eVo(d,e,f,g){var w=0,v=A.m(x.H),u,t,s
var $async$Hc=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.e()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.Hz}g=t}else s.b=g
d.S=g
u=new B.cDI(s,d,d.gel().a.a[0])
w=2
return A.b(B.aVN(d,u.$0(),s.a,f,u),$async$Hc)
case 2:if(i)d.amh(s.b)
return A.k(null,v)}})
return A.l($async$Hc,v)},
cDJ(d,e,f,g){var w=0,v=A.m(x.H),u,t,s,r
var $async$cDJ=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=new A.dX(new Float64Array(3))
r.ey(-e.a*g,-e.b*g,0)
u=A.bFs()
t=new Float64Array(3)
new A.dX(t).ey(g,g,g)
s=new A.d8(new Float64Array(16))
s.adN(r,u)
s.ko(t[0],t[1],t[2],1)
r=d.as
r.toString
d.ZW(r,g)
r=d.as
r.toString
w=2
return A.b(B.a3r(d,d.ag_(s,r),f),$async$cDJ)
case 2:return A.k(null,v)}})
return A.l($async$cDJ,v)},
cDP(d,e,f,g){var w=d.as
w.toString
d.ZW(w,f)
w=d.as
w.toString
return B.a3r(d,B.ebr(d,B.ebn(d,e,w,f),null),g)},
erf(d,e,f,g){var w=d.gel(),v=w.a,u=d.as
u.toString
u=B.e9M(v,u)
return B.cDP(d,u,d.aEg(w.a.a[0],!1,!0),e)},
ere(d,e,f,g){var w=d.gel(),v=w.a,u=d.as
u.toString
u=B.e9M(v,u)
return B.cDP(d,u,d.aEg(w.a.a[0],!1,!1),e)},
ebs(d){var w=d.c.gaC()
if(!(w instanceof A.ax))return null
return w},
ebq(d,e){var w,v,u
try{w=B.ebs(d)
if(w==null)return null
v=w.fs(e)
return v}catch(u){return null}},
cDK(d,e){var w,v,u
try{w=B.ebs(d)
if(w==null)return null
v=A.e2(w.bV(0,null),e)
return v}catch(u){return null}},
MY(d,e){var w,v,u,t=B.ebq(d,e)
if(t==null)return null
w=d.gel().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.q((t.a+-u)*v,(t.b+-w)*v)},
ebp(d,e){var w=d.gel().a.a,v=w[0]
return new A.q(e.a*v+w[12],e.b*v+w[13])},
eZR(d,e,f,g){return B.faF(d,e,f)},
eri(d){var w,v=d.gel().a,u=d.as
u.toString
w=B.C_(v,u,0)
u=d.a.f
return B.ePf(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bH)},
aVQ(d,e,f){var w,v=B.cDK(d,B.ebp(d,new A.q(e.a,e.b)))
if(v==null)return null
w=B.cDK(d,B.ebp(d,new A.q(e.c,e.d)))
if(w==null)return null
return A.wZ(f.fs(v),f.fs(w))},
eVH(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.ebw(d,!0,!0)
r=d.gel()
w=r.a
v=d.as
v.toString
u=B.C_(w,v,0)
t=d.dG
if(t==null||d.fU!==r.a.a[0]){d.dG=u.gbt()
d.fU=r.a.a[0]}else if(u.gbt().an(0,t).gdz()*r.a.a[0]>=8){d.mQ=u.gbt().an(0,t)
d.dG=u.gbt()}w=d.a.f
v=B.eri(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ad(s,null,x.w).w
d.a.toString
B.erj(d,e,d.id,v,!0,D.r5,w.xr,r*s.b,u)},
eVN(d){return new B.cEp(d)},
cEn(d){return new B.cEo(d)},
ebw(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.gel().a
u=d.as
u.toString
t=w.Lx(B.C_(v,u,0))}else t=D.cX
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fF(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aYj(q,p,t)
w=A.ar(x.S)
for(v=J.af(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.ciQ(w)},
erj(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a3s(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tU.kj()
r.b=D.az
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.J(x.S,x.fL):d6
p=x.S
o=J.bI(d7.y.Lx(e5),new B.cE5(),p).dn(0)
d9.b=o
n=o.c4(0,0,new B.cE6(d7,e5))
for(o=d9.b,o=A.cc(o,o.r,A.M(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.HA)j.b.V(0)}o=d9.w
m=A.M(o).i("bn<1>")
m=A.I(new A.bn(o,m),m.i("N.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.L)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.V(0)
k.b.V(0)}}}g=d7.y.Lx(e0)
if(w){d7.a.toString
w=d7.gHs()
o=A.a([],x.G)
for(m=J.af(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.e()
o.push(k[l])}o=w.gajK()
w.a.a.toString
o.chJ(C.cBA)
f=w.e
if(f!=null)o=o.b.h(0,f.gc5())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a4}}w=J.cW(g)
e=w.e3(g,new B.cE7(),p).dn(0)
d=new B.cE4(e5,new B.cEg(e5),new B.cEf(e5,d7))
o=d9.c
m=A.M(o)
l=m.i("bu<1,2>")
a0=A.I(new A.bu(o,l),l.i("N.E"))
D.c.bi(a0,new B.cE8(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.L)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.acL(e.k(0,a2),a3)}}l=d9.e
k=A.M(l)
a2=k.i("bu<1,2>")
a2=A.I(new A.bu(l,a2),a2.i("N.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.L)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.acL(a4,a4)}for(a2=A.cs(d9.gase(),p),a3=d9.x,a2.v(0,new A.bn(a3,A.M(a3).i("bn<1>"))),a3=d9.y,a2.v(0,new A.bn(a3,A.M(a3).i("bn<1>"))),a2=A.cc(a2,a2.r,A.M(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Uv(a5)
d9.a7G(a5)}}p=A.cs(new A.bn(o,m.i("bn<1>")),p)
p.v(0,new A.bn(l,k.i("bn<1>")))
D.c.v(v,new A.X(p,new B.cE9(e),A.M(p).i("X<1>")))
d7.a.toString
for(w=w.gT(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.e()
a9=a5[a3]
if(a7==null)a7=a9.gc5()
a6=a9.gc5()
if(!a9.gja())t.push(a9.gc5())
b0=o.h(0,a9.gc5())
b1=l.h(0,a9.gc5())
b2=d7.a.f.RG
if(b2==null)b2=new B.cEa(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bp.f)
b4=B.ebt(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9)*d9.b.a)
if(m){d7.a.toString
d8.cM(new A.ac(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc5())
a5=!a3
if(a5){b5=b0.a
$.as()
b6=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
b6.z=e2
d8.rm(b5,new A.ac(0,0,b5.c,b5.d),a8,b6)}else{$.as()
b5=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
b5.r=A.dB(d7.gakD()).gB(0)
d8.cM(a8,b5)}b7=a9.gdj(a9)>0&&a9.gbf(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gdj(a9),(a8.d-a8.b)/a9.gbf(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.ebt(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9))?b8:b4
if(!a9.gja())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aYo(a9,a8,b4))
a3=b7>b9
c1=a3?B.eVJ(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bF(k.save())
k.clipRect(A.hz(a8),$.lL()[1],!0)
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
a3=c8}b5=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
b5.z=e2
d8.rm(a5,new A.ac(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc5())){a3=a9.gc5()
q.n(0,a3,B.eVE(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc5()
d7.a.toString
c9=B.amQ(d7,h,!0,new B.cEb(d9,h,d7))
if(c9!=null){d0=d7.bGN(a9.gc5())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aw(a3).Y.b
if(a5==null){a3=a3.a0(a2)
a3=(a3==null?D.ny:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.CE
for(a3=new A.oM(d0.aUx().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.ZD(B.ZE(c5.a.c,c6+c4.c,c6+c7),a9,new A.am(b5,c3))
c6=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
c6.r=d1.gB(0)
d8.cM(new A.ac(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gHs().a.a.toString
a3=d7.a.f.aH
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.bi(u,new B.cEc(d))
if(D.c.aO(u,new B.cEd(d9))){w=d9.gase()
w=A.I(w,A.M(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.L)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aSs(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.L)(u),++i){d3=u[i]
d2=B.eVI(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.e()
d5=w[d4-1]
d9.cgU(v,e3,d5,new B.cEe(d7,d5))}}d7.a.toString
if(p){d7.eO=new B.cCO(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDX().f8(0)}},
eVE(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.gja())return new B.Uh(l,C.fxi,v,0,D.cC)
if(i!=null){w=i.a?h:v
return new B.Uh(l,C.fxk,w,i.c,i.b)}if(g.gdj(g)*k<1||g.gbf(g)*k<1)return new B.Uh(l,C.fxh,v,0,D.cC)
return new B.Uh(l,C.fxj,f?v:j,k,D.cC)},
eVF(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.Sr
w=a3.a
if(!w.c.b.u(0,a3.ix))return C.rY
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.rY
w=a3.gel().a
t=a3.as
t.toString
s=B.C_(w,t,0)
r=u.Lx(s)
w=J.Q(r)
if(w.gae(r))return C.dwK
q=a3.eO
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.rY
p=a3.id
A:for(w=w.gT(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.rY
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.e()
if(!d[h].gja()&&j.W(0,g)){i=e
continue A}return C.rY
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.rY
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.rY}}return i?C.dwL:C.dwM},
eVP(d){d.a.toString
return!1},
eVK(d,e){var w=A.aw(e).Y.b
if(w==null){w=e.a0(x.bE)
w=(w==null?D.ny:w).x}return w==null?D.CE:w},
amQ(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.e()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.e()
if(!t[e-1].gja())return v
t=d.p4
w=t==null?v:t.h2(0,e)
if(w!=null)return w
B.aVR(d,e,!1,g==null&&f?B.eVM(d):g)
return v},
aVR(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cE3(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.e()
q=e>q.length}if(q)return A.dm(null,x.Q)
q=t.Q
q===$&&A.e()
if(!q[e-1].gja())return A.dm(null,x.Q)
w=s.h2(0,e)
if(w!=null)return A.dm(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.eq()
u.sfd(B.aKf(d,new B.cE1(r,e,t,s,g,d),x.Q).eQ(new B.cE2(d,e,u)))
r=u.bs()
q.n(0,e,r)
return r},
eVG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.aB!==C.Ke&&B.aVU(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.ap0(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.e()
q=r[t]
p=B.amQ(d,q.gc5(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.b8(r,r.gD(0),o.i("b8<b6.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b6.E");r.t();){j=r.d
j=B.ZD((j==null?o.a(j):j).d,q,new A.am(m,k))
if(new A.ac(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eVL(d){return new B.cEl(d)},
ke(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.gel().a)
w=d.d
if(w!=null)w.gDX().f8(0)},
eVM(d){return new B.cEm(d)},
erh(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
ebt(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ag(Math.min(d.gkO().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
erk(d,e,f,g,h,i){var w,v
if(!B.a3s(d,e)){g.m()
return!1}w=g.a
v=h.c2r(0,!0,e.b.k(0,f),new B.cEk(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.m()
return!1}g.c=v
return!0},
eVI(d,e,f,g,h){var w,v,u,t
if(!B.a3s(d,e))return!1
w=f.gdj(f)*g
v=f.gbf(f)*g
if(w<1||v<1)return!1
if(!B.ebu(d,e.x,f.gc5(),g))return!1
if(!e.c.W(0,f.gc5()))u=!h||e.b.k(0,f.gc5())
else u=!1
if(u){B.aVP(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc5())
if(t!=null)t.V(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.n(0,f.gc5(),A.cx(d.a.f.cI.e,new B.cEh(d,e,f,w,v,g)))
return!0},
aVP(d,e,f,g,h,i){return B.eVC(d,e,f,g,h,i)},
eVC(d,e,f,g,a0,a1){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aVP=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a3s(d,e)){w=1
break}if(!B.ebu(d,e.x,f.gc5(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc5())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a87()
o=e.b.k(0,f.gc5())?C.Sp:C.HA
if(!e.c15(f.gc5(),p,o)){w=1
break}e.c_I(f.gc5(),p)
n=null
m=0
t=3
w=6
return A.b(A.e8Y(new B.cDY(h,d,p,n,f,e,o,q,m),x.H),$async$aVP)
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
if(!i)J.ln(j,p)
i=i?null:J.bA(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.ke(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDX().f8(0)}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVP,v)},
eVJ(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a3s(d,a0))return f
w=d.x.a[a1.gc5()-1]
v=w.ha(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.ebt(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.eyf(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkO().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.k.dl(p/12*o))
u=new B.cEj(e,n,w,v)
m=a0.e.h(0,a1.gc5())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aSr(a1.gc5())
return new A.a3I(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc5())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a3I(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc5())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.eyf(w,v,e.a,Math.min(n,D.m.ag(d.gkO().chr(),12)))
if(j==null)return f
i=new A.a3I(!1,j.b,e.a)
if(!B.ebu(d,r,a1.gc5(),j))return i
e=t.h(0,a1.gc5())
if(e!=null){e.a.V(0)
e.b.V(0)}h=a1.a87()
g=A.eq()
g.sfd(new B.aVL(A.cx(d.a.f.cI.f,new B.cEi(a0,a1,g,d,h,j)),h,j))
t.n(0,a1.gc5(),g.bs())
return i},
cDZ(d,e,f,g,h){return B.eVD(d,e,f,g,h)},
eVD(a3,a4,a5,a6,a7){var w=0,v=A.m(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cDZ=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cE_(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cE0(a3,a7,a4,a5,a6)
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
h=f.ciI(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gakD()
a3.a.toString
w=7
return A.b(B.Zz(a5,C.vR,f,a7,null,j,o,p,k,C.Sp,l,n,m),$async$cDZ)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.MW(a6,i,e,A.n(a5.gdj(a5))+"x"+A.n(a5.gbf(a5))+"/"+a5.gmo().a)
i=null
if(!a1.$0()){g.m()
u=null
r=[1]
w=5
break}if(!B.erk(a3,a4,a5.gc5(),g,h,!0)){u=null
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
return A.l($async$cDZ,v)},
ebu(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.E(v.c,g))return v.a<3&&!v.gaqR()
w=e.H(0,f)
if(w!=null)w.m()
return!0},
ebv(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.E(w.c,g)){if(!v)w.m()
w=new B.rU(g,h.i("rU<0>"))
e.n(0,f,w)}w.cgq(B.eVO(d))},
eVO(d){return new B.cEq(d)},
ert(d,e,f){d.bo=e
d.b9=f
B.ke(d,!1)},
eVV(d,e){if(d.bS&&d.br!==D.fX)return
d.aB=C.Ke
d.aH=!1
d.bo=null
d.x1=B.a3t(d,B.MY(d,e.a))
d.x2=null
B.MZ(d,!0)
d.a3Z()},
eW2(d){return new B.cFE(d)},
eW3(d){return new B.cFF(d)},
eW1(d){return new B.cFD(d)},
err(d,e){var w
if(d.aB!==C.Ke)return
w=B.a3t(d,e)
if(w!=null){d.x2=w
B.MZ(d,!0)}},
MZ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gWn()
w=d.x1
v=d.x2
if(w==null||v==null)d.ac=d.af=null
else{u=w.a
t=u.a
s=v.a.a
if(t===s){s=d.w.Q
s===$&&A.e();--t
r=s[t]
q=d.x.a[t]
t=w.b
s=v.b
p=u.Ge(t,s)
o=u.c
n=B.bCG(o[p.b],r,q)
m=p.gaV4()
m=m==null?i:m.f
d.ac=new B.nO(n,m==null?C.mR:m,C.vS,u,t)
t=B.bCG(o[p.c-1],r,q)
o=p.gaX4()
o=o==null?i:o.f
d.af=new B.nO(t,o==null?C.mR:o,C.Sq,u,s)}else{u=t<s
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
m=B.bCG(s,n[m],d.x.a[m])
o=new B.qk(u,t,o).gaV4()
s=o==null?i:o.f
d.ac=new B.nO(m,s==null?C.mR:s,C.vS,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.e()
n=u.a-1
n=B.bCG(s,o[n],d.x.a[n])
o=new B.qk(u,0,t+1).gaX4()
s=o==null?i:o.f
d.af=new B.nO(n,s==null?C.mR:s,C.Sq,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aJd()
B.ke(d,!1)}},
a3t(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.ap0(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.L)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.e()
n=o[q]
m=B.amQ(d,q+1,!0,new B.cFa(d))
if(m==null)continue
o=p.a
l=p.b
k=B.bAG(new A.q(u+-o,t+-l),n,new A.am(p.c-o,p.d-l))
j=s.aVk(m).aXD(m.c,k,8)
if(j!=null)return new B.K2(m,j)}return null},
aVU(d){var w
d.a.toString
w=d.br
return w===D.dp},
a3s(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.uj}return w},
amS(d,e){var w,v,u,t
if(d.uj===e)return
d.uj=e
if(e)return
w=d.k1
w.Uu()
w.aoK()
w.b.a9(0)
d.md=d.mR=null
v=w.c
v=A.I(new A.bp(v,A.M(v).i("bp<2>")),x.m)
w=w.e
D.c.v(v,new A.bp(w,A.M(w).i("bp<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.L)(v),++u){t=v[u].c
if(t!=null)t.acL(!1,!1)}},
eVW(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.cFt(c2,c3),c0=new B.cFs(b9,c2,c3),c1=B.ebs(c2)
c2.a.toString
c2.gWn()
w=c1==null||c2.ac==null||c2.af==null
if(w){B.amS(c2,!1)
return c0.$0()}v=B.aVQ(c2,c2.ac.a,c1)
u=B.aVQ(c2,c2.af.a,c1)
if(v==null||u==null){B.amS(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aVU(c2)||c2.b4===D.dp)&&c2.aB!==C.Ke){c2.a.toString
l=B.eVZ(c2)
w=c2.ac
if(w!=null){if(c2.aB===C.hN)k=C.aox
else k=c2.hO===C.hN?C.aow:C.aov
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.af
if(w!=null){if(c2.aB===C.i4)k=C.aox
else k=c2.hO===C.i4?C.aow:C.aov
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.i0=c2.jN=null
w=c2.aB
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auH(0,j)?C.hN:C.i4
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auH(0,j)?C.i4:C.hN
break
default:break}i=new B.cFu()
h=new B.cFv(c4)
g=new B.cFb(c4,h)
c2.a.toString
j=w===C.hN
f=!j
e=!f||w===C.i4
d=b8
if(e){if(j){e=c2.ac
e.toString
a0=e}else if(w===C.i4){e=c2.af
e.toString
a0=e}else{if(c2.aA===C.hN){e=c2.ac
e.toString}else{e=c2.af
e.toString}a0=e}e=c2.b4
if(e===D.dp){e=B.eW5(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.C5)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.i0
j.toString
a4=j}else{j=c2.jN
j.toString
a4=j}j=c2.md
j=j==null?b8:new A.am(j.c-j.a,j.d-j.b)
a5=g.$8$margin$marginOnBottom$marginOnTop(j,a3,a4,a0,c2.bO,10,80,20)
if(a5==null)a5=D.G
a6=c2.bO
j=c2.md
j=j==null?b8:new A.am(j.c-j.a,j.d-j.b)
if(j!=null){e=a6.a
a6=new A.q(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eW0(c2)
a7=j.$3(a0,C.C5,a6)
a8=B.eVS(c2,c3,a7,C.C5)
l=B.eW_(c2)
d=l.$7(c3,a0,C.C5,a8,new A.am(a7.c-a7.a,a7.d-a7.b),c2.bO,a5)
if(d!=null&&!i.$1(d)){j=c2.mR!=null?D.ds:D.a_
d=A.awH(b8,new B.Ms(d,new B.cFc(c2,c3),new A.z("magnifier",x.O)),D.ad,j,C.fmn,a5.a,b8,a5.b,b8)
c2.mR=c2.md}}else c2.md=c2.mR=null}j=d!=null
B.amS(c2,j)
c2.a.toString
e=c2.b4
a1=c2.bo
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dp&&c2.ac!=null&&c2.af!=null&&c2.aB===C.l7
if(b1)c2.b9=C.aos}e=!1
if(b1)if(c2.aB===C.l7){if(a9){e=c2.aA
e=e===C.hN||e===C.i4||c2.aH}else e=!0
e=e&&c5}if(e){b2=b0?c2.aXM(c3,a1):b8
e=c2.aU
if(!e&&b2!=null)b3=b2
else{if(e){c2.aU=!1
e=c2.jN
b3=e==null?b8:new A.q(e.c,e.d)
if(b3==null){e=c2.i0
b3=e==null?b8:e.gbt()}}else b3=b8
if(b3==null)b3=c2.bO
e=c2.i0
if(e!=null&&c2.jN!=null){a1=c2.ac
switch(a1==null?b8:a1.b){case C.mR:if(e.d8(16).k(0,b3))b3=new A.q(v.a+0,v.d+8)
b4=v.jI(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jN
b3=new A.q(e.c,e.d)}e=c2.jN
if(e.d8(16).k(0,b3))b3=new A.q(e.c,e.d)
break
case C.HB:case C.zV:b5=b3.an(0,e.gbt()).gpU()
a1=c2.jN
b3=b5<b3.an(0,a1.gbt()).gpU()?new A.q(e.a+8,e.d+8):new A.q(a1.c+8,a1.b+8)
break}c2.bo=c2.ccO(c3,b3)}}b6=b9.$3(b3,b8,c2.b9)
if(b6!=null&&!i.$1(b6)){e=c2.aA
a1=e===C.hN
if(a1)a0=c2.ac
else a0=e===C.i4?c2.af:b8
a3=a1?v:u
a4=a1?c2.i0:c2.jN
e=c2.A8
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.am(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.am(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bO)
b7=e==null?D.G:e}b6=A.ba(b8,new B.Ms(b6,new B.cFd(c2,c3),new A.z("contextMenu",x.O)),b8,C.fmm,b7.a,b8,b7.b,b8)}else c2.A8=null}else b6=b8
if(!f||w===C.i4)c2.aA=w
w=A.a([],x.p)
if(n!=null){f=c2.aB===C.hN?C.avE:C.avD
w.push(A.ba(r,A.kI(A.ce(b8,new B.Ms(n,new B.cFe(c2,c3),new A.z("anchorA",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.ers(c2),b8,new B.cFk(c2),new B.cFl(c2),new B.cFm(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cFn(c2),new B.cFo(c2),new B.cFp(c2),!0),b8,C.fmk,t,s,b8,b8))}if(m!=null){f=c2.aB===C.i4?C.avE:C.avD
w.push(A.ba(b8,A.kI(A.ce(b8,new B.Ms(m,new B.cFq(c2,c3),new A.z("anchorB",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.ers(c2),b8,new B.cFr(c2),new B.cFf(c2),new B.cFg(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cFh(c2),new B.cFi(c2),new B.cFj(c2),!0),b8,C.fml,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eW5(d){return new B.cFH(d)},
aVS(d,e,f,g){var w,v=null,u={},t=B.eVK(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.W(t.j(0.7),!0)
break
case 2:w=new A.W(t.j(1),!1)
break
case 1:w=new A.W(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.cD(v,v,v,new B.a2q(new B.cF5(u,f),new B.cF6(),v),new A.am(30,30))},
eVR(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vS){w=new A.bj($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.c6(30,0))
w.I(new A.aY(30,30))
w.I(new A.aY(0,30))
w.I(new A.dk())
return B.aVS(d,e,w,g)}else{w=new A.bj($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.c6(0,0))
w.I(new A.aY(30,0))
w.I(new A.aY(0,30))
w.I(new A.dk())
return B.aVS(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vS){w=new A.bj($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.c6(0,30))
w.I(new A.aY(30,30))
w.I(new A.aY(0,0))
w.I(new A.dk())
return B.aVS(d,e,w,g)}else{w=new A.bj($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.c6(0,0))
w.I(new A.aY(30,0))
w.I(new A.aY(30,30))
w.I(new A.dk())
return B.aVS(d,e,w,g)}case 3:w=new A.bj($.as().r,D.a7,v,v,A.a([],x.v))
w.I(new A.c6(0,0))
w.I(new A.aY(30,0))
w.I(new A.aY(30,30))
w.I(new A.aY(0,30))
w.I(new A.dk())
return B.aVS(d,e,w,g)}},
eVZ(d){return new B.cFz(d)},
eVU(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.e()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gmo().a&1){case 0:s=new A.W(w,v)
break
default:s=new A.W(v,w)
break}u=e.b
A:{if(C.mR===u||C.HB===u||C.HC===u){s=new A.aK(s.b,2,0.2)
break A}if(C.zV===u){s=new A.aK(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ac(q.a-w,q.b-s,q.c+w,q.d+s)},
eW0(d){return new B.cFC(d)},
eVS(d,e,f,g){return A.db(new B.cF8(f,d))},
eW_(d){return new B.cFA(d)},
eVQ(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.j3(new B.cF3(f),D.D7,s,s))
p=f.f.aH
if(!p)q.push(new A.j3(new B.cF4(f),D.D8,s,s))
d.a.toString
if(q.length===0)return s
w=A.eK(e,D.bR,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.L)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eVT(d,o==null?u.gdN(0).b:o,w)
t=u.gdN(0)
r.push(new A.j3(u.a,s,t,o))}else r.push(u)}return new A.bM(D.aN,s,s,B.ezS(e,new A.W0(r,new A.SI(f.b,f.c),s)),s)},
eVY(d){return new B.cFy(d)},
eVT(d,e,f){var w,v=null,u="Select all",t="Search Web"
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
aVT(d){var w=d.bW
if(w!=null)w.aR(0)
d.bH=null
d.aB=C.l7
d.a.toString
B.amS(d,!1)},
ers(d){return new B.cFB(d)},
ebx(d){var w=d.bH
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.erq(d,B.MY(d,w))},
eVX(d,e){var w,v,u,t,s,r=D.k.K((e.a-d.L.a)/1e6,0,0.05)
d.L=e
w=d.bH
v=d.as
if(w==null||v==null)return
u=B.ebq(d,w)
if(u==null)return
t=new B.cFx()
s=new A.q(t.$2(u.a,v.a),t.$2(u.b,v.b)).aY(0,r)
if(!s.u(0,D.G))B.aVO(d,new B.cFw(s,d))
B.ebx(d)},
eW4(d){return new B.cFG(d)},
erm(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a3t(d,e)
if(l!=null)return l
w=d.y.aXC(e)
v=d.x.a
if(w==null)return m
u=B.amQ(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.an(0,new A.q(s,r))
p=d.w.Q
p===$&&A.e()
o=B.bAG(q,p[w],new A.am(t.c-s,t.d-r))
n=d.p2.aVk(u).ccD(u.c,o)
return n==null?m:new B.K2(u,n)},
ero(d,e,f){var w,v,u,t,s,r,q
if(d.bS&&d.bd==null)return
w=f.a
v=B.MY(d,w)
u=e===C.hN
t=u?d.ac:d.af
if(v==null||t==null)return
s=t.a
r=B.a3t(d,s.gbt())
if(r==null)return
q=d.bd
if(q!=null)q.V(0)
d.bd=null
d.bS=!1
B.aVT(d)
d.aB=e
d.aH=!1
d.bo=null
if(u){d.y2=new A.q(s.a,s.b).an(0,v)
d.x1=r}else{d.y2=new A.q(s.c,s.d).an(0,v)
d.x2=r}d.bH=w
d.L=D.a_
w=d.bW;(w==null?d.bW=d.mO(B.eW4(d)):w).fL(0)
B.MZ(d,!0)
d.a3Z()
d.a.toString},
erq(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.aB
if(w===C.hN){w=d.y2
w.toString
v=B.erm(d,e.ak(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.E(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i4){w=d.y2
w.toString
u=B.erm(d,e.ak(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.E(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.MZ(d,!0)
return!0},
erp(d,e,f){if(d.bS)return
if(d.bH==null)return
d.bH=f.a
d.bo=null
B.ebx(d)
if((e===C.hN?d.ac:d.af)!=null)d.a.toString},
ern(d,e,f){if(d.bH==null)return
B.erq(d,B.MY(d,f.a))
B.aVT(d)
if((e===C.hN?d.ac:d.af)!=null)d.a.toString
d.aB=C.l7
d.aH=!1
B.MZ(d,!0)},
cF9(d,e){B.aVT(d)
B.amS(d,!1)
d.bo=d.ac=d.af=d.x1=d.x2=null
d.aH=!1
B.MZ(d,e)},
e9M(d,e){var w=d.a
return new A.q(e.a/2-w[12],e.b/2-w[13]).fA(0,w[0])},
C_(d,e,f){var w=B.e9M(d,e),v=f*2,u=d.a[0]
return A.e8(w,(e.b-v)/u,(e.a-v)/u)},
ePf(d,e,f){return new A.ac(d.a-e,d.b-f,d.c+e,d.d+f)},
exv(d){var w,v
if(d==null)return
w=A.aB(d)
v=d.a
if(w===C.fcg){v.toString
B.ke(v,!1)}else{v.toString
B.ke(v,!0)}},
f7q(d,e){var w,v=d.a,u=v==null?null:v.cQ
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
EZ:function EZ(d,e){this.a=d
this.b=e},
aVW:function aVW(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
cFJ:function cFJ(d){this.a=d},
C0:function C0(d){this.a=null
this.b=d
this.c=$},
bCR:function bCR(d){this.a=d},
cDe:function cDe(d,e,f,g,h,i,j,k,l){var _=this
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
cDh:function cDh(){},
cDi:function cDi(){},
cDj:function cDj(){},
cDk:function cDk(){},
cDf:function cDf(){},
cDl:function cDl(d){this.a=d},
cDr:function cDr(){},
cDq:function cDq(d,e,f){this.a=d
this.b=e
this.c=f},
cDg:function cDg(d){this.a=d},
cDm:function cDm(d){this.a=d},
cDp:function cDp(){},
cDn:function cDn(d){this.a=d},
cDo:function cDo(d){this.a=d},
rU:function rU(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
aoh:function aoh(){},
aVL:function aVL(d,e,f){this.a=d
this.b=e
this.c=f},
a4D:function a4D(d,e){this.a=d
this.b=e},
Uh:function Uh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCO:function cCO(d,e,f){this.a=d
this.b=e
this.c=f},
qM:function qM(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
MW:function MW(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
cds:function cds(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cDT:function cDT(d){this.a=d},
cDW:function cDW(d){this.a=d},
cDR:function cDR(d){this.a=d},
cDS:function cDS(d){this.a=d},
cDU:function cDU(d){this.a=d},
cDL:function cDL(d){this.a=d},
cDM:function cDM(d){this.a=d},
cDN:function cDN(d){this.a=d},
cDO:function cDO(d){this.a=d},
cDQ:function cDQ(d){this.a=d},
cDX:function cDX(d){this.a=d},
cDV:function cDV(d){this.a=d},
cDH:function cDH(d,e){this.a=d
this.b=e},
cDF:function cDF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cDG:function cDG(d,e){this.a=d
this.b=e},
cDI:function cDI(d,e,f){this.a=d
this.b=e
this.c=f},
bCg:function bCg(d,e){this.a=d
this.c=e},
cDd:function cDd(d){this.a=d},
aVJ:function aVJ(d,e,f){this.f=d
this.b=e
this.a=f},
a2q:function a2q(d,e,f){this.b=d
this.c=e
this.a=f},
c79:function c79(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
c7a:function c7a(d){this.a=d},
cEp:function cEp(d){this.a=d},
cEo:function cEo(d){this.a=d},
cE5:function cE5(){},
cE6:function cE6(d,e){this.a=d
this.b=e},
cE7:function cE7(){},
cEf:function cEf(d,e){this.a=d
this.b=e},
cEg:function cEg(d){this.a=d},
cE4:function cE4(d,e,f){this.a=d
this.b=e
this.c=f},
cE8:function cE8(d,e){this.a=d
this.b=e},
cE9:function cE9(d){this.a=d},
cEa:function cEa(d){this.a=d},
cEb:function cEb(d,e,f){this.a=d
this.b=e
this.c=f},
cEc:function cEc(d){this.a=d},
cEd:function cEd(d){this.a=d},
cEe:function cEe(d,e){this.a=d
this.b=e},
cE3:function cE3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cE1:function cE1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cE2:function cE2(d,e,f){this.a=d
this.b=e
this.c=f},
cEl:function cEl(d){this.a=d},
cEm:function cEm(d){this.a=d},
cEk:function cEk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cEh:function cEh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cDY:function cDY(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cEj:function cEj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEi:function cEi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cE_:function cE_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cE0:function cE0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cEq:function cEq(d){this.a=d},
cFE:function cFE(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFD:function cFD(d){this.a=d},
cFa:function cFa(d){this.a=d},
cFt:function cFt(d,e){this.a=d
this.b=e},
cFs:function cFs(d,e,f){this.a=d
this.b=e
this.c=f},
cFu:function cFu(){},
cFv:function cFv(d){this.a=d},
cFb:function cFb(d,e){this.a=d
this.b=e},
cFc:function cFc(d,e){this.a=d
this.b=e},
cFd:function cFd(d,e){this.a=d
this.b=e},
cFn:function cFn(d){this.a=d},
cFo:function cFo(d){this.a=d},
cFp:function cFp(d){this.a=d},
cFl:function cFl(d){this.a=d},
cFm:function cFm(d){this.a=d},
cFk:function cFk(d){this.a=d},
cFe:function cFe(d,e){this.a=d
this.b=e},
cFh:function cFh(d){this.a=d},
cFi:function cFi(d){this.a=d},
cFj:function cFj(d){this.a=d},
cFf:function cFf(d){this.a=d},
cFg:function cFg(d){this.a=d},
cFr:function cFr(d){this.a=d},
cFq:function cFq(d,e){this.a=d
this.b=e},
cFH:function cFH(d){this.a=d},
cF5:function cF5(d,e){this.a=d
this.b=e},
cF6:function cF6(){},
cFz:function cFz(d){this.a=d},
cFC:function cFC(d){this.a=d},
cF8:function cF8(d,e){this.a=d
this.b=e},
cF7:function cF7(d,e,f){this.a=d
this.b=e
this.c=f},
cFA:function cFA(d){this.a=d},
cFy:function cFy(d){this.a=d},
cF3:function cF3(d){this.a=d},
cF4:function cF4(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFG:function cFG(d){this.a=d},
cFx:function cFx(){},
cFw:function cFw(d,e){this.a=d
this.b=e},
aVV:function aVV(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
cFI:function cFI(d){this.a=d},
a4o:function a4o(d,e){this.a=d
this.b=e},
a43:function a43(d,e){this.a=d
this.b=e},
K2:function K2(d,e){this.a=d
this.b=e},
nO:function nO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFL:function aFL(d,e){this.a=d
this.b=e},
ZA:function ZA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
bCr:function bCr(d){this.a=d},
bCs:function bCs(){},
aFG:function aFG(d,e){this.a=d
this.b=e},
ZF:function ZF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
amR:function amR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.bW=_.bH=_.y2=null
_.L=n
_.af=_.ac=null
_.aB=o
_.aA=p
_.aU=_.aH=!1
_.bo=_.b4=null
_.b9=q
_.bd=null
_.bS=!1
_.cI=null
_.d5=!1
_.cY=null
_.bO=r
_.br=null
_.X=s
_.bc=_.bp=_.a4=null
_.bz=t
_.eI=_.eU=_.dh=_.eH=null
_.eV=!1
_.aE=_.Y=_.h7=null
_.bk=0
_.b_=_.ix=_.eO=_.cQ=_.S=null
_.mQ=u
_.mR=_.md=_.jN=_.i0=_.fU=_.dG=null
_.uj=!1
_.A8=null
_.hO=v
_.pZ=$
_.a9d=null
_.eF$=w
_.bY$=a0
_.c=_.a=null},
cED:function cED(){},
cEE:function cEE(){},
cEz:function cEz(d,e,f){this.a=d
this.b=e
this.c=f},
cEv:function cEv(d){this.a=d},
cEw:function cEw(d){this.a=d},
cEx:function cEx(d,e){this.a=d
this.b=e},
cEy:function cEy(){},
cEC:function cEC(d){this.a=d},
cEF:function cEF(d,e){this.a=d
this.b=e},
cEB:function cEB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cF_:function cF_(d){this.a=d},
cF0:function cF0(d){this.a=d},
cEZ:function cEZ(d){this.a=d},
cEV:function cEV(d){this.a=d},
cEX:function cEX(d){this.a=d},
cEY:function cEY(d){this.a=d},
cEW:function cEW(d){this.a=d},
cEU:function cEU(d){this.a=d},
cES:function cES(d){this.a=d},
cET:function cET(d){this.a=d},
cER:function cER(d){this.a=d},
cEJ:function cEJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEK:function cEK(d,e){this.a=d
this.b=e},
cEL:function cEL(d,e,f){this.a=d
this.b=e
this.c=f},
cEM:function cEM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cEN:function cEN(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cEI:function cEI(d){this.a=d},
cEH:function cEH(d){this.a=d},
cEs:function cEs(){},
cEt:function cEt(){},
cEu:function cEu(){},
cEG:function cEG(d){this.a=d},
cEA:function cEA(d){this.a=d},
cEO:function cEO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEP:function cEP(d,e){this.a=d
this.b=e},
cEQ:function cEQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cF1:function cF1(d){this.a=d},
cF2:function cF2(d){this.a=d},
atq:function atq(){},
bCS:function bCS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCT:function bCT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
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
_.aB=v
_.aH=w
_.cI=a0
_.X=a1},
acW:function acW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
QH:function QH(d,e){this.a=d
this.b=e},
QI:function QI(d,e){this.a=d
this.b=e},
C1:function C1(){},
rs:function rs(d,e){this.a=d
this.b=e},
acY:function acY(){},
ZG:function ZG(d,e){this.a=d
this.b=e},
aFM:function aFM(d,e,f){this.a=d
this.e=e
this.f=f},
bCU:function bCU(){},
aFN:function aFN(){},
cEr:function cEr(){this.a=null},
fdQ(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
bCW:function bCW(){},
acZ:function acZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ad_:function ad_(d,e){this.a=d
this.d=e},
bCV:function bCV(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
bCY:function bCY(){},
aFO:function aFO(){},
bCX:function bCX(){},
bD_:function bD_(){},
bRN:function bRN(){this.a=""},
eNX(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.hK(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.k.a6(u*510)}return new B.acN(D.Hb.c0O(t))},
acN:function acN(d){this.a=d
this.b=$},
bC4:function bC4(){},
bC5:function bC5(d,e,f){this.a=d
this.b=e
this.c=f},
eNY(d){return D.c.eW(C.cpd,new B.bC6(d.toLowerCase()),new B.bC7())},
aFz:function aFz(d,e,f){this.a=d
this.b=e
this.c=f},
qj:function qj(d,e,f){this.c=d
this.a=e
this.b=f},
bC6:function bC6(d){this.a=d},
bC7:function bC7(){},
bCb(d,e){var w=0,v=A.m(x.H),u
var $async$bCb=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a4F(e,!0),$async$bCb)
case 3:w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bCb,v)},
tB:function tB(){},
QD:function QD(){},
wQ:function wQ(d,e){this.a=d
this.b=e},
aFA:function aFA(d){this.b=d},
aFD:function aFD(){},
aFI:function aFI(){},
aFE:function aFE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ou:function ou(d,e,f){this.c=d
this.a=e
this.b=f},
QE:function QE(){},
yR:function yR(d,e,f){this.a=d
this.b=e
this.c=f},
e9N(d,e){var w=0,v=A.m(x.a),u
var $async$e9N=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:u=B.bCO(d,d.gc5())
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e9N,v)},
eO_(d){var w=d.ga8B(d).y,v=w.$ti.i("ec<1>"),u=v.i("pJ<ca.T>")
return new A.eD(new B.bCh(d),new A.pJ(new B.bCi(d),new A.ec(w,v),u),u.i("eD<ca.T,yS>"))},
aFF(d,e){var w=0,v=A.m(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aFF=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga8B(d).Q
l===$&&A.e()
n=l[d.gc5()-1]
if(n.gja()){u=n
w=1
break}q=new A.bK(new A.b0($.bc,x.oj),x.ck)
l=new B.bCm(q)
m=new B.bCn(q)
p=B.eO_(d).hl(new B.bCj(l),new B.bCk(l),m)
o=null
if(e!=null)e.cO(new B.bCl(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$aFF)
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
if(l!=null)J.a5U(l)
w=7
return A.b(J.a5U(p),$async$aFF)
case 7:w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aFF,v)},
eO3(d,e){if(e===d.gc5())return d
return B.eO2(d,e)},
h8:function h8(){},
bCt:function bCt(){},
bCi:function bCi(d){this.a=d},
bCh:function bCh(d){this.a=d},
bCm:function bCm(d){this.a=d},
bCn:function bCn(d){this.a=d},
bCj:function bCj(d){this.a=d},
bCk:function bCk(d){this.a=d},
bCl:function bCl(d){this.a=d},
QG:function QG(d,e){this.a=d
this.b=e},
bC2:function bC2(d,e){this.a=d
this.b=e},
EY:function EY(){},
acT:function acT(d,e){this.a=d
this.b=e},
bCu(d,e){if(e.b(d))return d
if(d instanceof B.K1)return B.bCu(d.a,e)
return null},
eO1(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.K1)w=w.a
else return null}},
eO2(d,e){var w=B.eO1(d,new B.bCw())
w.toString
return new B.K1(w,e)},
K1:function K1(d,e){this.a=d
this.b=e},
bCw:function bCw(){},
yS:function yS(){},
acU:function acU(d,e){this.a=d
this.b=e},
ZC:function ZC(d,e){this.a=d
this.b=e},
emC(d){var w,v=$.eBB()
A.h4(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.aFH(A.J(w,x.a),A.J(w,x.gE),A.J(w,w),A.ar(w),new A.W(!1,!1))
w.bIT(0,d)
v.n(0,d,w)
v=w}else v=w
return v},
emB(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.c4(w,0,new B.bCB())},
aFH:function aFH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
bCC:function bCC(d){this.a=d},
bCD:function bCD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCE:function bCE(d,e,f){this.a=d
this.b=e
this.c=f},
bCz:function bCz(d){this.a=d},
bCA:function bCA(d){this.a=d},
bCB:function bCB(){},
bCy:function bCy(d,e){this.a=d
this.b=e},
bCx:function bCx(d,e){this.a=d
this.b=e},
aFJ:function aFJ(d,e){this.a=d
this.b=e},
yT:function yT(d,e){this.a=d
this.b=e},
ZE(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.al(d)
for(w=J.DB(d,f).iJ(0,e-f),v=w.$ti,w=new A.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aW("No rects"))
return new B.jr(u,t,s,r)},
jr:function jr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QF:function QF(d,e){this.a=d
this.b=e},
kr:function kr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCF:function bCF(){},
lY:function lY(d,e){this.a=d
this.b=e},
rt:function rt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
qk:function qk(d,e,f){this.a=d
this.b=e
this.c=f},
acV:function acV(d,e,f){this.a=d
this.b=e
this.c=f},
bCO(d,e){var w=0,v=A.m(x.a),u,t,s
var $async$bCO=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.LM(),$async$bCO)
case 3:t=g
s=t==null?new B.QF("",C.adP):t
u=B.eO7(s,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bCO,v)},
eO7(d,e){var w,v,u,t,s,r,q,p,o,n=B.eO6(d,!0),m=A.a([],x.jf),l=n.a,k=new B.kr(e,n.c,l,new B7.m4(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.ahl(l,t,p-t,u)
m.push(new B.rt(k,t,q,B.ZE(o,null,null),o,r.a))}return k},
eO6(d,e){var w,v,u,t,s,r,q,p,o=B.eO5(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bRN(),j=A.a([],x.d),i=new B.bCN(),h=new B.bCH(k,n,!0,j,m,l),g=new B.bCL(new B.bCK(i,n),new B.bCM(new B.bCJ(n),i),n,new B.bCI(l,m,h),h)
for(w=$.egh().hg(0,m),w=new A.o0(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.jr(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aY9(j,l,k.a)},
eO5(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.egh().hg(0,l),j=A.I(k,A.M(k).i("N.E"))
for(k=d.b,w=0,v=0,u="";v<j.length;w=r){t=j[v].b
s=t.index
u+=D.b.Z(l,w,s)
D.c.v(m,D.c.e0(k,w,s))
r=s+t[0].length;++v
if(v<j.length){q=j[v]
if(s-w===1&&q.b.index-r===1){p=k[w]
o=k[r]
n=(o.a+o.c)/2
if(p.a<n&&n<p.c&&p.b>o.b)continue}}u+=D.b.Z(l,s,r)
D.c.v(m,D.c.e0(k,s,r))}if(w<l.length){l=u+D.b.az(l,w)
D.c.v(m,D.c.ft(k,w))}else l=u
return new B.QF(l.charCodeAt(0)==0?l:l,m)},
bCN:function bCN(){},
bCK:function bCK(d,e){this.a=d
this.b=e},
bCH:function bCH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bCI:function bCI(d,e,f){this.a=d
this.b=e
this.c=f},
bCJ:function bCJ(d){this.a=d},
bCM:function bCM(d,e){this.a=d
this.b=e},
bCL:function bCL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bCZ:function bCZ(){},
ahl:function ahl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
e3h(d,e,f,g){return B.faj(d,e,f,g,g)},
faj(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q,p,o
var $async$e3h=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.edQ.h(0,d)
if(o==null){o=new A.Ig()
$.edQ.n(0,d,o)}q=o
t=3
w=6
return A.b(q.xU(new B.e3i(e,g),f,g),$async$e3h)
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
if(q.a==null)$.edQ.H(0,d)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e3h,v)},
e3i:function e3i(d,e){this.a=d
this.b=e},
f9E(d,e,f,g){var w,v,u,t=d.a,s=J.Q(t),r=A.ic(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.ig(w-v,1)
if(f.$2(e.$1(s.cW(t,u)),q)<0)v=u+1
else w=u}return v},
exq(d){return d},
b7R(d,e,f){return B.fdW(d,e,f)},
fdW(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b7R=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b3().b
l===$&&A.e()
r=l
l=r.gaP().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=D.b.p(A.a4(e.a,"Art.",""))
t=4
l=d.r
w=7
return A.b(r.a1("artigos_anotacoes").hw(0).a8("user_id",q).a8("tabela_codigo",l).a8("numero_artigo",p),$async$b7R)
case 7:o=D.b.p(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a1("artigos_anotacoes").eP(0,A.a7(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b7R)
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
return A.l($async$b7R,v)},
e1t(d,e){return B.f9p(d,e)},
f9p(d,e){var w=0,v=A.m(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$e1t=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b3().b
l===$&&A.e()
r=l
l=r.gaP().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=D.b.p(A.a4(e.a,"Art.",""))
t=4
w=7
return A.b(r.a1("artigos_anotacoes").ar(0,"anotacao").a8("user_id",q).a8("tabela_codigo",d.r).a8("numero_artigo",p).bh(0,"updated_at",!1).c0(1),$async$e1t)
case 7:o=g
n=o
if(J.bA(n)){u=null
w=1
break}l=J.t(x.f.a(J.eE(n)),"anotacao")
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
return A.l($async$e1t,v)},
a9G(d){var w=0,v=A.m(x.gi),u,t
var $async$a9G=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(AC.XY(),$async$a9G)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(BP.Ah("favoritos",t.by(0),null,null),$async$a9G)
case 4:w=5
return A.b(BQ.NH("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a9G)
case 5:u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9G,v)},
ewI(d,e){return e>0&&d>1&&d<=e},
f6T(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Ee(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.k.a6(d*1024)/1024},
e8n(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eJA(d,e){if(B.e8n(d))return e
return d.Ah(e)},
avw(d,e){var w,v=J.Q(d),u=v.gD(d),t=J.Q(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.E(v.h(d,w),t.h(e,w)))return!1
return!0},
aKf(d,e,f){return B.e3h(d,e,null,f)},
eeE(d){var w=0,v=A.m(x.y),u
var $async$eeE=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u=$.egs().Fm(d,new A.YE(A.ewq(D.rp),new A.aaJ(!0,!0,D.cz),null))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$eeE,v)}},C,B7,P,T,U,B8,A8,A9,B9,Al,Ba,Am,Bb,Bc,E,F,Bd,An,Ao,Be,Q,Aa,Bf,Bg,Bh,Bi,Bj,Ap,Aq,Bk,Bl,Ar,Bm,Bn,Bo,As,Bp,Bq,Br,Bs,Ab,H,Bt,R,A0,Bu,Bv,Bw,Bx,By,M,At,Au,Bz,BA,BB,BC,Av,BD,BE,Aw,BF,BG,BH,V,BI,W,BJ,Ax,BK,BL,BM,Ay,BN,BO,Az,BP,BQ,AA,BR,AB,BS,BT,I,AC,BU,X,BV,Y,BW,BX,BY,BZ,A1,Ac,C_,Ad,AD,AE,C0,C1,C2,C3,C4,C5,C6,S,AF,C7,C8,AG,C9,Ca,Cb,A2,AH,Cc,Cd,Ce,Cf,Cg,AI,Ch,Ci,Cj,Ck,Cl,AJ
J=c[1]
A=c[0]
D=c[2]
AK=c[753]
AL=c[535]
AM=c[1020]
AN=c[619]
AO=c[327]
AP=c[930]
AQ=c[803]
AR=c[450]
Z=c[477]
AS=c[295]
AT=c[302]
A3=c[706]
G=c[293]
L=c[308]
AU=c[301]
AV=c[429]
AW=c[1034]
A_=c[319]
Ae=c[759]
A4=c[514]
A5=c[874]
Af=c[634]
AX=c[650]
AY=c[673]
AZ=c[994]
B_=c[315]
B0=c[418]
A6=c[252]
B1=c[1028]
K=c[734]
B2=c[448]
Ag=c[471]
N=c[352]
Ah=c[498]
B3=c[445]
B4=c[655]
Ai=c[476]
B5=c[463]
O=c[353]
A7=c[414]
B6=c[621]
Aj=c[876]
Ak=c[338]
B=a.updateHolder(c[60],B)
C=c[1015]
B7=c[119]
P=c[995]
T=c[125]
U=c[1024]
B8=c[800]
A8=c[111]
A9=c[815]
B9=c[587]
Al=c[413]
Ba=c[122]
Am=c[558]
Bb=c[221]
Bc=c[1029]
E=c[147]
F=c[758]
Bd=c[761]
An=c[560]
Ao=c[318]
Be=c[796]
Q=c[202]
Aa=c[1026]
Bf=c[910]
Bg=c[1008]
Bh=c[674]
Bi=c[1025]
Bj=c[742]
Ap=c[317]
Aq=c[89]
Bk=c[87]
Bl=c[895]
Ar=c[504]
Bm=c[423]
Bn=c[527]
Bo=c[9]
As=c[316]
Bp=c[681]
Bq=c[492]
Br=c[550]
Bs=c[314]
Ab=c[123]
H=c[977]
Bt=c[739]
R=c[176]
A0=c[978]
Bu=c[378]
Bv=c[572]
Bw=c[798]
Bx=c[920]
By=c[743]
M=c[287]
At=c[909]
Au=c[367]
Bz=c[401]
BA=c[636]
BB=c[932]
BC=c[583]
Av=c[214]
BD=c[258]
BE=c[425]
Aw=c[300]
BF=c[638]
BG=c[279]
BH=c[245]
V=c[351]
BI=c[394]
W=c[511]
BJ=c[665]
Ax=c[507]
BK=c[467]
BL=c[654]
BM=c[669]
Ay=c[670]
BN=c[845]
BO=c[82]
Az=c[284]
BP=c[278]
BQ=c[277]
AA=c[442]
BR=c[1035]
AB=c[419]
BS=c[83]
BT=c[984]
I=c[253]
AC=c[161]
BU=c[183]
X=c[889]
BV=c[1032]
Y=c[229]
BW=c[399]
BX=c[581]
BY=c[131]
BZ=c[86]
A1=c[280]
Ac=c[458]
C_=c[130]
Ad=c[1021]
AD=c[776]
AE=c[787]
C0=c[186]
C1=c[1022]
C2=c[1023]
C3=c[495]
C4=c[922]
C5=c[880]
C6=c[242]
S=c[546]
AF=c[544]
C7=c[1031]
C8=c[609]
AG=c[772]
C9=c[784]
Ca=c[1027]
Cb=c[188]
A2=c[1030]
AH=c[405]
Cc=c[1017]
Cd=c[391]
Ce=c[1018]
Cf=c[404]
Cg=c[1019]
AI=c[545]
Ch=c[1016]
Ci=c[205]
Cj=c[520]
Ck=c[266]
Cl=c[380]
AJ=c[1033]
B.bDy.prototype={
P(){return"PixelFormat."+this.b}}
B.bsh.prototype={
gdj(d){return this.b},
ar3(d,e){return this.cal(d,e)},
cal(d,e){var w=0,v=A.m(x.b6),u,t=this,s,r,q
var $async$ar3=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aW("Object is disposed"))
s=t.gdj(0)
r=t.gdj(0)
u=B.f6b(q,s,t.c,r,t.e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ar3,v)}}
B.IC.prototype={
gnU(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbA(w)){u=v.e
u=u.gbA(u)||v.f.length!==0}}return u},
gaUH(){var w=this.d.h(0,"titulo")
return D.b.p(A.n(w==null?"":w))},
gaqd(){var w=this.d.h(0,"resumo")
return D.b.p(A.n(w==null?"":w))},
gaUG(){var w=this.d.h(0,"contexto")
return D.b.p(A.n(w==null?"":w))},
gcgb(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.af(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.Q(v)
t=u.h(v,"titulo")
t=D.b.p(A.n(t==null?"":t))
s=B.B4(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aYl(s,D.b.p(A.n(u==null?"":u)),t))}}q=x.m1
r=A.I(new A.X(r,new B.bgA(),q),q.i("N.E"))
return r},
gaZM(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.af(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.Q(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.p(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.anC(D.b.p(A.n(u==null?"":u)),t))}else if(D.b.p(A.n(v)).length!==0)r.push(new A.anC(D.b.p(A.n(v)),""))}q=x.kq
r=A.I(new A.X(r,new B.bgB(),q),q.i("N.E"))
return r},
gaUD(){var w=this.e.h(0,"titulo")
return B.exI(A.n(w==null?"":w))},
gaq(){return this.a}}
B.az2.prototype={
gaM3(){var w=D.b.p(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.R(w.toLowerCase(),"art")?w:"Art. "+w},
gaMU(){if(this.x)return"ADCT"
var w=B.Hz(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaIU(){var w=A.V("^[0-9]+",!0,!1,!1,!1).bq(B.Hz(this.w,this.x))
w=w==null?null:w.b[0]
w=A.be(w==null?"":w,null)
return w==null?0:w},
A(d){var w,v,u,t=this,s=null,r=D.k.K(t.e,15,20)
switch(t.d){case"Ideia":w=new B.aT1(t.c,r,D.b.p(t.f).toLowerCase()+"-art"+B.Hz(t.w,t.x),s)
break
case"Entenda":w=t.c
v=t.f
u=t.w
u=new B.aQQ(w,r,t.r,t.gaM3(),t.gaMU(),t.gaIU(),B.evV(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.Hz(u,t.x),s)
w=u
break
case"Exemplo":w=t.c
v=t.f
u=t.w
u=new B.aR2(w,r,t.r,t.gaM3(),t.gaMU(),t.gaIU(),B.evV(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.Hz(u,t.x),s)
w=u
break
case"Pegadinhas":w=new B.aVX(t.c,r,s)
break
default:w=D.ba
break}return w}}
B.a6X.prototype={
A(d){var w=null,v=D.k.K(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.ecj,w,w,w),D.J],t)
if(this.d)D.c.v(s,A.a([C.dX8,D.a8,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.x(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.j)}}
B.aT1.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ad(d,D.Y,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.k.K(n+m,18,l),j=D.k.K(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),H.lf],x.W)
m=A.r(22)
l=A.ai(D.o.j(0.42),1)
w=A.cM(0,A.Im(90,!0,!1,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A4.pe:C.Nx
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.r(14)
q=x.p
u=A.G(A.a([A.w(p,A.an(W.mn,D.bV,p,p,p,o?23:21),D.h,p,p,new A.u(s,p,p,r,p,p,D.l),p,t,p,p,p,p,p,u),D.U,C.baw],q),D.i,p,D.d,D.e,0,p)
t=o?16:14
s=this.c
t=A.a([u,new A.aa(p,t,p,p),G.jL(s.b,p,p,A.ae(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,G.jL(u,p,p,A.ae(p,p,K.kz,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.w(p,new A.aL(D.Q,p,D.X,D.u,A.a([w,new A.B(v,A.x(t,D.n,p,D.d,D.e,0,D.j),p)],q),p),D.a1,p,p,new A.u(p,p,l,m,p,new A.b1(D.aN,D.b5,D.P,n,p,p),D.l),p,p,C.ff6,p,p,p,p,p)}}
B.aQQ.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaUH().length!==0?l.gaUH():l.a,j=l.gaqd().length!==0&&l.gaqd()!==l.c?l.gaqd():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new E.hu("Central",l.b,l.c,D.t,"",D.fx,B.B4(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaUG().length!==0)g.push(new E.hu("Contexto","Onde este artigo mora",l.gaUG(),D.t,"",D.aV,D.t,n,D.t))
if(B.B4(h.h(0,"passos")).length!==0)g.push(new E.hu("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.B4(h.h(0,"passos")),"",Au.lv,D.t,n,B.B4(h.h(0,"fluxo"))))
if(B.bgy(h.h(0,m))!=null)g.push(new E.hu("Tabela r\xe1pida",B.bgy(h.h(0,m)).a,"",D.t,"",D.yY,D.t,B.bgy(h.h(0,m)),D.t))
for(w=l.gcgb(),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
s=t.a
r=J.Q(s)
q=r.gae(s)?"":r.gM(s)
s=r.gD(s)<=1?D.t:r.ft(s,1)
g.push(new E.hu(t.c,q,t.b,s,"",n,D.t,n,D.t))}if(B.B4(h.h(0,"partes")).length!==0)g.push(new E.hu("Partes do artigo","Cada parte no seu papel","",B.B4(h.h(0,"partes")),"",D.hY,D.t,n,D.t))
if(l.gaZM().length!==0){h=A.a([],x.s)
for(l=l.gaZM(),w=l.length,u=0;u<l.length;l.length===w||(0,A.L)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new E.hu("Palavras do artigo","Sem juridiqu\xeas",y.j,h,"",S.lu,D.t,n,D.t))}return E.J4(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aR2.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaUD().length!==0?q.gaUD():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return E.J4(v,r.d,"Exemplo",u,new B.PO(o,p,v,w,u,null),r.e,!1,o,A.a([new E.hu("Cena",p,B.exI(A.n(s==null?"":s)),D.t,"",D.dv,B.B4(t.h(0,"destaques")),null,B.B4(t.h(0,"fluxo"))),new E.hu("Como o artigo decide",q.b,q.c,D.t,"",D.cb,D.t,B.bgy(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aVX.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a6X("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),H.lf],x.W)
v=A.r(22)
u=A.ai(D.o.j(0.42),1)
t=x.p
return A.x(A.a([A.w(s,A.x(A.a([A.G(A.a([A.w(s,C.bv_,D.h,s,s,new A.u(D.o.j(0.18),s,s,A.r(14),s,s,D.l),s,42,s,s,s,s,s,42),D.U,C.bc7],t),D.i,s,D.d,D.e,0,s),D.a8,C.em8,D.M,C.exa],t),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.u(s,s,u,v,s,new A.b1(D.aN,D.b5,D.P,w,s,s),D.l),s,s,s,s,D.e5,s,s,s),D.J,A.db(new B.cFL(this))],t),D.as,C.flD,D.d,D.e,0,D.j)}}
B.PO.prototype={
gQX(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaM2(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.f8D(m.c)
w=m.gaM2()
v=m.d
u=m.gQX()
t=x.O
s=A.r(24)
r=A.ai(D.bV.j(0.48),1.2)
q=A.a([new A.bw(0,D.am,D.D.j(0.34),D.hI,26),new A.bw(0,D.am,D.o.j(0.13),D.hh,30)],x.V)
p=m.gQX()
o=A.r(17)
n=x.p
return A.b5(l,l,l,A.w(l,A.w(l,A.x(A.a([A.db(new B.bsu(m,k)),new E.r6(A.w(l,A.G(A.a([A.w(D.v,C.bth,D.h,l,l,new A.u(D.o.j(0.16),l,l,A.r(12),l,l,D.l),l,38,l,l,l,l,l,38),D.U,A.a1(A.x(A.a([A.d(v,l,l,l,l,l,C.e6w,l,l,l),D.cu,C.evM],n),D.n,l,D.d,D.e,0,D.j),1)],n),D.n,l,D.d,D.e,0,l),D.h,l,l,C.aLj,l,l,l,l,C.b7Q,l,l,l),1,l)],n),D.as,l,D.d,D.e,0,D.j),D.a1,l,l,new A.u(D.L,l,l,o,l,l,D.l),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.u(D.x,l,r,s,q,l,D.l),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dS,l,l,l),!1,l,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.S,l)},
gaq(){return this.d}}
B.GE.prototype={
P(){return"TipoGrifoPronto."+this.b}}
B.aCV.prototype={
P(){return"ImportanciaGrifoPronto."+this.b}}
B.bg.prototype={}
B.Jc.prototype={}
B.aD5.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.c0:D.f,n=A.ad(d,D.al,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.c0.j(0.16):D.xN,k=A.r(999),j=A.r(999),i=A.r(999),h=A.ai(p?D.c0.j(0.75):D.f.j(0.12),1),g=p?C.a3j:D.nQ
g=A.an(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.y,q,q,A.ae(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.a_:Z.dR
u=p?D.c0:D.f.j(0.18)
t=A.r(999)
s=n?D.a_:Z.dR
r=p?D.aE:D.a2
return A.b5(q,!0,q,A.b4(!1,D.H,!0,k,A.aG(!1,j,!0,A.w(q,A.G(A.a([g,D.j1,new A.bU(1,D.ar,w,q),A3.j2,A.i6(q,Ck.b9t(r,A.w(q,q,D.h,q,q,new A.u(p?C.a_2:D.f,q,q,q,q,q,D.ac),q,18,q,q,q,q,q,18),D.aw,s),D.h,q,D.aw,new A.u(u,q,q,t,q,q,D.l),v,q,24,C.fhO,q,Bt.NE,q,42)],x.p),D.i,q,D.d,D.F,0,q),D.h,q,Bz.oE,new A.u(q,q,h,i,q,q,D.l),q,q,q,q,C.b6s,q,q,q),q,!0,q,q,q,q,C.fhX,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.T),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.S,q)}}
B.aDJ.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.ba
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.L)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.G(A.a([C.bxC,A3.j2,A.a1(A.d("Grifo pronto ("+t+")",j,j,j,j,j,Ah.dZ,j,j,j),1)],v),D.i,j,D.d,D.e,0,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ae(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.L)(w),++u){p=w[u]
r.push(B.b6i(B.c0y(p),B.agU(p)))}t=A.a([t,D.ez,s,D.z,A.cG(D.aG,r,D.aW,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ao(16,16)
q=i[o].a.b
n=new A.ao(999,999)
n=A.w(j,j,D.h,j,j,new A.u(B.agU(q),j,j,new A.aC(n,n,n,n),j,j,D.l),j,48,j,j,j,j,j,5)
q=A.a([B.b6i(B.c0y(q),B.agU(q)),B.b6i(B.e99(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,Ch.ax7,j,j,j)
k=D.f.j(0.74)
t.push(A.aG(!1,new A.aC(r,r,r,r),!0,new A.B(D.mh,A.G(A.a([n,D.U,new A.aR(1,D.O,A.x(A.a([new A.o_(D.aG,6,6,D.aW,q,j),D.ez,l,D.aa,A.d(m.d,j,j,j,j,j,new A.v(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.j),j)],v),D.n,j,D.d,D.e,0,j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.bu9(this,o),j,j,j,j,j,j,j))}return A.x(t,D.n,C.fmZ,D.d,D.e,0,D.j)}}
B.az5.prototype={
A(d){var w,v,u,t,s=this,r=null,q=E.b7F(s.c),p=D.k.K(s.e,15,20)
if(q===1)return new B.az3(s.d,p,r)
if(q===7)return new B.az4(s.d,p,r)
w=F.amU.h(0,q)
if(w==null)return D.ba
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aT0(w,p,r)
break
case"Entenda":t=new B.akf(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.akf(w,p,r)
break
case"Exemplo":t=new B.aR1(w,p,r)
break
case"Termos":t=B.er1("termos-piloto-cp-art"+v,w,p,S.lu,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aQ0(w,p,r)
break
case"Pegadinhas":t=B.er1("pegadinhas-piloto-cp-art"+v,w,p,C.ES,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.ba
break}return new B.aQR(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aT0.prototype={
A(d){var w=this.c
return new B.aNV(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aNV.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ad(d,D.Y,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.k.K(k+j,18,i),g=D.k.K(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),H.lf],x.W)
w=A.r(22)
v=A.ai(D.o.j(0.42),1)
u=A.cM(0,A.Im(90,!0,!1,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A4.pe:C.Nx
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.r(14)
o=x.p
s=A.G(A.a([A.w(m,A.an(W.mn,D.bV,m,m,m,l?23:21),D.h,m,m,new A.u(q,m,m,p,m,m,D.l),m,r,m,m,m,m,m,s),D.U,A.a1(A.d(n.f,m,m,m,m,m,C.wH,m,m,m),1)],o),D.i,m,D.d,D.e,0,m)
r=l?16:14
return A.w(m,new A.aL(D.Q,m,D.X,D.u,A.a([u,new A.B(t,A.x(A.a([s,new A.aa(m,r,m,m),G.jL(n.r,m,m,A.ae(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,G.jL(n.w,m,m,A.ae(m,m,K.kz,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.j),m)],o),m),D.a1,m,m,new A.u(m,m,v,w,m,new A.b1(D.aN,D.b5,D.P,i,m,m),D.l),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.akf.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new E.hu("Central",o.c,o.d,D.t,"",D.fx,D.t,p,D.t),new E.hu("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,"",Au.lv,D.t,p,D.t),new E.hu("Desmontando o artigo",o.x,o.y,w,"",D.jC,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new E.hu(r.a,r.b,r.c,D.t,"",p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new E.hu("Palavras do artigo","Sem juridiqu\xeas",y.j,n,"",S.lu,D.t,p,D.t))
return E.J4(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aR1.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return E.J4(s,this.d,"Exemplo",s,new B.PO(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new E.hu("Cena",p,r.as,D.t,"",D.dv,D.t,s,D.t),new E.hu("Como o artigo decide",r.c,r.d,D.t,"",D.cb,D.t,s,D.t),new E.hu("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,"",D.hY,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aU5.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.aiM(u,s.a,s.b,null))}return A.x(A.a([new B.aiF(r.w,r.e,r.f,r.r,null),D.J,new B.al8(p,null)],q),D.as,new A.z(r.y,x.O),D.d,D.e,0,D.j)},
gaq(){return this.f}}
B.aQ0.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fqA,D.J],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aOD(w[u],v,null),D.a8],s))
return A.x(r,D.as,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.j)}}
B.aOD.prototype={
A(d){var w=null,v=A.r(22),u=A.ai(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.w(w,A.x(A.a([A.d(t.a,w,w,w,w,w,C.axE,w,w,w),D.a8,new B.al8(A.a([B.equ(s,r.b,r.a),B.equ(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ae(w,w,K.kz,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.as,w,D.d,D.e,0,D.j),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.l),w,w,w,w,D.e5,w,w,w)}}
B.aiF.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lf],x.W),t=A.r(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.r(14),p=x.p
return A.w(v,A.x(A.a([A.G(A.a([A.w(v,A.an(w.c,D.bV,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wH,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UG,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awQ,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.u(v,v,s,t,v,new A.b1(D.aN,D.b5,D.P,u,v,v),D.l),v,v,v,v,D.e5,v,v,v)},
gaq(){return this.e}}
B.al8.prototype={
A(d){return A.db(new B.cqF(this))}}
B.aiM.prototype={
A(d){var w=null,v=A.r(20),u=D.f.j(0.09)
u=A.ai(u,1)
return A.w(w,A.x(A.a([A.d(this.d,w,w,w,w,w,C.axe,w,w,w),D.M,G.jL(this.e,w,w,A.ae(w,w,K.kz,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.u(H.lf,w,u,v,w,w,D.l),w,w,w,w,D.e5,w,w,w)},
gaq(){return this.d}}
B.aQR.prototype={
A(d){if(A.ad(d,D.al,x.w).w.ax)return this.c
return A.fp(new B.ce8(),this.c,D.aw,D.eI,null,null,new A.aN(0,1,x.b),x.i)}}
B.az3.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aT2(u,v)
break
case"Entenda":w=new B.akg(u,v)
break
case"Explica\xe7\xe3o":w=new B.akg(u,v)
break
case"Exemplo":w=new B.aR3(u,v)
break
case"Termos":w=new B.aqS(u,v)
break
case"Diferen\xe7as":w=new B.aQ1(u,v)
break
case"Pegadinhas":w=new B.aVY(u,v)
break
default:w=D.ba
break}return new B.ak4(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.az4.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aT3(u,v)
break
case"Entenda":w=new B.akh(u,v)
break
case"Explica\xe7\xe3o":w=new B.akh(u,v)
break
case"Exemplo":w=new B.aR4(u,v)
break
case"Termos":w=new B.aqT(u,v)
break
case"Diferen\xe7as":w=new B.aQ2(u,v)
break
case"Pegadinhas":w=new B.aVZ(u,v)
break
default:w=D.ba
break}return new B.ak4(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lH.prototype={}
B.aT3.prototype={
A(d){var w=D.c.gM(C.a72)
return new B.aiN(this.c,C.fl2,C.ffZ,w.c,w.d,"IDEIA CENTRAL",null)}}
B.akh.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a72[v]
r.push(new E.hu(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),"",t,D.t,t,D.t))}r.push(C.dBr)
return E.J4(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.aqT(s,t),t,t,"Extraterritorialidade")}}
B.aR4.prototype={
A(d){var w=null
return E.J4(w,this.c,"Exemplo",w,C.bC_,"C\xf3digo Penal",!1,7,C.csQ,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.aqT.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqG,D.J,new B.U2(A.a([B.lF(D.bV,w,D.pm,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lF(D.c_,w,D.k6,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lF(D.cq,w,Bu.Pd,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lF(O.jn,w,D.v4,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lF(N.bE,w,AL.rn,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lF(V.ib,w,C.a3Z,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lF(D.bV,w,C.brN,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lF(D.c_,w,C.brZ,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.as,C.fmg,D.d,D.e,0,D.j)}}
B.aQ2.prototype={
A(d){var w=this.c
return A.x(A.a([C.aAM,D.J,B.Tm("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.c_,D.bV,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.Tm("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",N.bE,D.cq,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.Tm("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",O.jn,D.bV,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.Tm("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",D.cq,V.ib,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.as,C.fnE,D.d,D.e,0,D.j)}}
B.aVZ.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqI,D.J,new B.U2(A.a([B.lF(O.jn,w,C.bsh,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lF(D.bV,w,C.brD,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lF(D.cq,w,D.cn,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lF(N.bE,w,C.a3K,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lF(V.ib,w,C.a3T,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lF(D.c_,w,D.v4,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.as,C.fiv,D.d,D.e,0,D.j)}}
B.aT2.prototype={
A(d){return new B.aiN(this.c,C.ffQ,C.ffz,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.aiN.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,D.Y,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.k.K(m+l,18,k),i=D.k.K(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),H.lf],x.W)
l=A.r(22)
k=A.ai(D.o.j(0.42),1)
w=A.cM(0,A.Im(90,!0,!1,o,p.e,!1,!1),o,0,0,0)
v=n?A4.pe:C.Nx
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.r(14)
q=x.p
u=A.G(A.a([A.w(o,A.an(W.mn,D.bV,o,o,o,n?23:21),D.h,o,o,new A.u(s,o,o,r,o,o,D.l),o,t,o,o,o,o,o,u),D.U,A.a1(A.d(p.w,o,o,o,o,o,C.wH,o,o,o),1)],q),D.i,o,D.d,D.e,0,o)
t=n?16:14
return A.w(o,new A.aL(D.Q,o,D.X,D.u,A.a([w,new A.B(v,A.x(A.a([u,new A.aa(o,t,o,o),G.jL(p.f,o,o,A.ae(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,G.jL(p.r,o,o,A.ae(o,o,K.kz,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.j),o)],q),o),D.a1,o,o,new A.u(o,o,k,l,o,new A.b1(D.aN,D.b5,D.P,m,o,o),D.l),o,o,p.d,o,o,o,o,o)}}
B.akg.prototype={
A(d){var w=null,v=this.c
return E.J4(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.csy,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.aqS(v,w),w,w,"Anterioridade da lei")}}
B.aR3.prototype={
A(d){var w=null
return E.J4(w,this.c,"Exemplo",w,C.bBZ,"C\xf3digo Penal",!1,1,C.cSJ,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aVY.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqF,D.J,new B.U2(A.a([B.lF(O.jn,w,D.cn,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lF(D.bV,w,Af.nU,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lF(D.cq,w,D.v4,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lF(N.bE,w,C.a3Z,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.as,C.fiw,D.d,D.e,0,D.j)}}
B.aqS.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqH,D.J,new B.U2(A.a([B.lF(D.bV,w,D.cb,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lF(D.c_,w,D.kM,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lF(D.cq,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lF(N.bE,w,C.brA,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lF(V.ib,w,D.k6,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lF(O.jn,w,D.cn,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.as,C.fmh,D.d,D.e,0,D.j)}}
B.aQ1.prototype={
A(d){var w="Anterioridade",v=this.c
return A.x(A.a([C.aAM,D.J,B.Tm("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.c_,D.bV,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.Tm("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",N.bE,D.cq,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.Tm("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bV,D.c_,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.Tm("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",V.ib,O.jn,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.as,C.fnF,D.d,D.e,0,D.j)}}
B.aOE.prototype={
A(d){var w=this,v=null,u=A.r(20),t=A.ai(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.axe,v,v,v),r=A.db(new B.c97(w)),q=D.o.j(0.12),p=A.r(14),o=A.ai(D.o.j(0.38),1),n=x.p
return A.w(v,A.x(A.a([s,D.z,r,D.z,A.w(v,A.G(A.a([C.btR,A3.j2,A.a1(G.jL(w.z,v,v,A.ae(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v),D.h,v,v,new A.u(q,v,o,p,v,v,D.l),v,v,v,v,D.uB,v,v,v)],n),D.as,v,D.d,D.e,0,D.j),D.h,v,v,new A.u(D.x,v,t,u,v,v,D.l),v,v,v,v,D.af,v,v,v)}}
B.alG.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.r(16),r=A.ai(u.j(0.38),1)
return A.w(v,A.x(A.a([A.d(w.d,v,v,v,v,v,A.ae(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.ez,G.jL(w.e,v,v,A.ae(v,v,K.kz,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.u(t,v,r,s,v,v,D.l),v,v,v,v,D.b9,v,v,v)},
gaq(){return this.d}}
B.b3t.prototype={
A(d){var w=null
return A.w(D.v,C.eug,D.h,w,w,new A.u(D.x,w,A.ai(D.f.j(0.16),1),w,w,w,D.ac),w,38,w,w,w,w,w,38)}}
B.MA.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lf],x.W),t=A.r(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.r(14),p=x.p
return A.w(v,A.x(A.a([A.G(A.a([A.w(v,A.an(w.c,D.bV,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wH,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UG,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awQ,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.u(v,v,s,t,v,new A.b1(D.aN,D.b5,D.P,u,v,v),D.l),v,v,v,v,D.e5,v,v,v)},
gaq(){return this.e}}
B.U2.prototype={
A(d){return A.db(new B.cqL(this))}}
B.aNZ.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.r(20),p=D.f.j(0.09)
p=A.ai(p,1)
w=s.e
v=w.j(0.16)
u=A.r(12)
t=x.p
return A.w(r,A.x(A.a([A.G(A.a([A.w(r,A.an(s.d,w,r,r,r,21),D.h,r,r,new A.u(v,r,r,u,r,r,D.l),r,38,r,r,r,r,r,38),By.pY,A.a1(new A.B(F.nG,A.d(s.f,r,r,r,r,r,C.e4Q,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r),Bx.Iu,G.jL(s.r,r,r,A.ae(r,r,K.kz,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.j),D.h,r,r,new A.u(H.lf,r,p,q,r,r,D.l),r,r,r,r,D.af,r,r,r)},
gaq(){return this.f}}
B.ak4.prototype={
A(d){if(A.ad(d,D.al,x.w).w.ax)return this.c
return A.fp(new B.ce9(),this.c,D.aw,D.eI,null,null,new A.aN(0,1,x.b),x.i)}}
B.a18.prototype={
P(){return"TipoResumoArtigo."+this.b}}
B.Sx.prototype={
J(){return new B.b1N(C.azm)}}
B.b1N.prototype={
ga_h(){var w=this.a.e,v=D.b.p(A.a4(w,"Art.",""))
return D.b.R(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=E.exT(w.r,v,t,u,w.w,s)
p.e!==$&&A.aX()
p.e=r
n=r}w=x.p
v=A.a1(A.x(A.a([C.eiA,D.cu,A.d(p.a.c+" \xb7 "+p.ga_h(),o,1,D.y,o,o,D.hn,o,o,o)],w),D.n,o,D.d,D.e,0,D.j),2)
u=D.f.j(0.06)
t=A.r(999)
s=A.ai(D.f.j(0.12),1)
t=A.G(A.a([new A.dN(new B.dF7(d),"Voltar",o),v,new A.bU(1,D.ar,A.w(o,A.d(n.z,o,1,D.y,o,o,C9.AQ,o,o,o),D.h,o,o,new A.u(u,o,s,t,o,o,D.l),o,o,o,o,AG.fs,o,o,o),o)],w),D.i,o,D.d,D.e,0,o)
s=A.dp(A.G(A.a([p.ago(C.azm,D.hY,"Conceitual","Conceito e partes",D.cF),D.N,p.ago(C.exU,D.lt,"Feynman","Explique simples",D.aq),D.N,p.ago(C.exV,D.yZ,"Cornell","Perguntas e notas",D.bh)],w),D.i,o,D.d,D.e,0,o),o,D.E,o,o,o,o,!1,D.a9)
v=A.ad(d,D.al,x.w).w.ax?D.a_:D.js
u=p.d
switch(u.a){case 0:q=new B.aZl(n,p.ga_h(),o)
break
case 1:q=new B.aZn(n,p.ga_h(),o)
break
case 2:q=new B.aZm(n,p.a.c,p.ga_h(),o)
break
default:q=o}return A.bB(o,D.L,A.ck(!0,A.x(A.a([new A.B(C.a25,t,o),new A.B(C.b6Z,s,o),A.a1(new A.fc(new A.hr(q,new A.z(u,x.hy)),v,o,D.aw,D.hu,new B.dF8(),A.hV(),o),1)],w),D.i,o,D.d,D.e,0,D.j),D.W,!0),o,o,o)},
ago(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.r(18),p=this.c
p.toString
p=A.ad(p,D.al,x.w).w.ax?D.a_:Z.dR
w=r?h:H.lf
v=A.r(18)
u=A.ai(r?h:D.f.j(0.1),1)
t=x.p
return A.b5(s,!0,s,A.aG(!1,q,!0,A.i6(s,A.G(A.a([A.an(e,D.f,s,s,s,20),D.N,A.x(A.a([A.d(f,s,s,s,s,s,C.eeN,s,s,s),D.aP,A.d(g,s,s,s,s,s,A.ae(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.j)],t),D.i,s,D.d,D.F,0,s),D.h,s,D.aw,new A.u(w,s,u,v,s,s,D.l),p,s,s,s,s,C.b6j,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.dF6(this,d),s,s,s,s,s,s,s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s,D.S,s)}}
B.aZl.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.r(26),n=A.ai(D.cF.j(0.55),1),m=this.c,l=x.p
o=A.a([new E.r6(A.w(p,A.x(A.a([C.ekZ,D.Z,A.d(m.a,p,p,p,p,p,C.e86,p,p,p),D.ai,A.d(this.d,p,p,p,p,p,C.ebQ,p,p,p),D.bx,A.d(m.b,p,p,p,p,p,C.e4M,p,p,p),D.Z,A.d(m.c,p,p,p,p,p,A.ae(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.u(p,p,n,o,p,C.c3D,D.l),p,p,p,p,D.ao,p,p,p),0,p),D.cS,C.fwU,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new E.r6(new B.aih(v,n[w],D.cF,p),w,p),D.Z],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fwV,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.L)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a2c(r.a,r.b,D.cF,p),D.Z],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fwX,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.L)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a2c(q.a,q.b,D.aq,p),D.Z],l))}D.c.v(o,m)}return A.by(!0,p,o,p,C.fgM,C.a1r,p,p,D.C,!1)}}
B.aZn.prototype={
A(d){var w,v,u,t,s=null,r=A.r(8),q=A.ai(D.a0,1),p=x.p,o=A.G(A.a([A.w(s,C.epI,D.h,s,s,new A.u(D.bk,s,s,A.r(999),s,s,D.l),s,s,s,s,A7.kI,s,s,s),D.bJ,A.d(this.d,s,s,s,s,s,H.axc,s,s,s)],p),D.i,s,D.d,D.e,0,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e9p,s,s,s),l=A.r(18),k=A.ai(D.a0,1)
r=A.a([new E.r6(A.w(s,A.x(A.a([o,D.bx,m,D.J,A.w(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.e5w,s,s,s),D.h,s,s,new A.u(A0.jY,s,k,l,s,s,D.l),s,s,s,s,D.af,s,s,1/0),D.a8,A.d(n.c,s,s,s,s,s,C.e2Q,s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.u(D.x,s,q,r,C.cVD,s,D.l),s,s,s,s,D.ao,s,s,s),0,s),D.cS,C.fwW,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new E.r6(new B.aih(v,q[w],D.aq,s),w,s),D.Z],p))}r.push(D.z)
q=A.r(22)
o=A.ai(D.aq.j(0.45),1)
r.push(A.w(s,A.x(A.a([C.dQF,D.z,A.d(n.x,s,s,s,s,s,C.e56,s,s,s),D.ai,A.d(n.y,s,s,s,s,s,A.ae(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.u(C.aYr,s,o,q,s,s,D.l),s,s,s,s,D.e5,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.cS,C.fwT,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.L)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a2c(t.a,t.b,D.aq,s),D.Z],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.w(s,C.eoB,D.h,s,s,new A.u(F.xy,s,s,A.r(18),s,s,D.l),s,s,s,s,D.af,s,s,s))
return A.by(!0,s,r,s,C.fnG,C.a1r,s,s,D.C,!1)}}
B.aZm.prototype={
A(d){var w,v,u=this,t=null,s=A.ba(0,A.w(t,t,D.h,C8.ma.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.w(t,C.esw,D.h,t,t,new A.u(D.jW,t,t,A.r(6),t,t,D.l),t,t,t,t,A7.kI,t,t,t),q=A.r(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.a1(A.x(A.a([A.w(t,A.d(p.a,t,t,t,t,t,C.e32,t,t,t),D.h,t,t,new A.u(D.cO,t,t,q,t,t,D.l),t,t,t,t,C.b7M,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e91,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.e7s,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1)
w=A.r(999)
v=A.ai(D.jW,1)
q=A.G(A.a([q,D.U,A.w(D.v,A.d(D.b.p(A.a4(n,"Art.","")),t,1,t,t,t,C.e97,t,t,t),D.h,t,t,new A.u(At.jk,t,v,w,t,t,D.l),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t)
n=A.db(new B.cMs(u))
w=A.r(14)
v=A.ai(D.a0,1)
return A.by(!0,t,A.a([new E.r6(A.w(t,new A.aL(D.Q,t,D.X,D.u,A.a([s,new A.B(C.b9l,A.x(A.a([new A.bM(D.a2,t,t,r,t),D.J,q,D.cS,Ax.k2,D.a8,n,Ax.k2,D.J,A.w(t,A.x(A.a([C.ejB,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.e4A,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),D.h,t,t,new A.u(A0.jY,t,v,w,t,t,D.l),t,t,t,t,D.af,t,t,t)],m),D.as,t,D.d,D.e,0,D.j),t)],m),t),D.h,t,t,C.aLX,t,t,C.flH,t,t,t,t,1/0),0,t)],m),t,C.ffw,C.b5Y,t,t,D.C,!1)}}
B.aTY.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.G(A.a([A.w(D.v,A.d(""+this.c,w,w,w,w,w,C.e5v,w,w,w),D.h,w,w,At.tT,w,24,w,w,w,w,w,24),D.N,A.a1(A.d(v.a,w,w,w,w,w,C.efL,w,w,w),1)],u),D.n,w,D.d,D.e,0,w),s=A.d(v.b,w,w,w,w,w,C.e9B,w,w,w)
return A.w(w,this.e?A.G(A.a([A.a1(t,4),Ai.tc,A.a1(s,8)],u),D.n,w,D.d,D.e,0,w):A.x(A.a([t,D.ez,new A.B(C.b9h,s,w)],u),D.n,w,D.d,D.e,0,D.j),D.h,w,w,BF.BV,w,w,w,w,D.ch,w,w,w)}}
B.Nh.prototype={
A(d){var w=null
return A.G(A.a([A.an(this.c,this.e,w,w,w,21),D.N,A.a1(A.d(this.d,w,w,w,w,w,C.e7F,w,w,w),1)],x.p),D.i,w,D.d,D.e,0,w)},
gaq(){return this.d}}
B.aih.prototype={
A(d){var w=null,v=A.r(20),u=A.ai(D.f.j(0.08),1),t=this.d,s=x.p
return A.w(w,A.G(A.a([A.w(D.v,A.d(""+this.c,w,w,w,w,w,D.h3,w,w,w),D.h,w,w,new A.u(this.e,w,w,w,w,w,D.ac),w,34,w,w,w,w,w,34),D.U,A.a1(A.x(A.a([A.d(t.a,w,w,w,w,w,BC.J7,w,w,w),D.ai,A.d(t.b,w,w,w,w,w,A.ae(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.j),1)],s),D.n,w,D.d,D.e,0,w),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.l),w,w,w,w,D.af,w,w,w)}}
B.a2c.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.r(18),s=A.ai(v.j(0.32),1)
return A.w(w,A.x(A.a([A.d(this.c,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ai,A.d(this.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.u(u,w,s,t,w,w,D.l),w,w,w,w,D.af,w,w,1/0)},
gaq(){return this.c}}
B.kG.prototype={
aT2(d,e,f){var w=this,v=e==null?w.d:e
return new B.kG(w.a,w.b,w.c,v,w.e,w.f,d,f)},
c3e(d,e){return this.aT2(d,null,e)},
M2(){var w,v=this,u=v.d,t=C.RC.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a7(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.awr.prototype={
P(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.aet.prototype={}
B.Py.prototype={
J(){return new B.al_(new A.cq(D.aZ,$.az()))}}
B.al_.prototype={
gafe(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.eo(w.r,D.dG,D.cv),$.az())}return v},
gaCf(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJW(){var w,v=this.r
if(v===$){w=A.I(this.a.c.w,x.N)
this.r=w
v=w}return v},
m(){var w=this.gafe(),v=$.az()
w.a4$=v
w.X$=0
w=this.e
w.a4$=v
w.X$=0
this.a_()},
a2Z(d){var w,v,u,t,s=this,r=A.I(s.gJW(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.p(w[u])
if(t.length!==0&&!D.c.aO(r,new B.cqe(t)))r.push(t)}s.l(new B.cqf(s,r))
s.e.cn(0,D.bO)},
gaDi(){var w=this,v=w.a.c,u=w.gaCf()
return v.aT2(D.b.p(w.gafe().a.a),u,w.gJW())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ad(a2,D.Y,e).w.a.a,a0=d<430?d*0.94:430,a1=C.mL.h(0,g.gaCf())
if(a1==null)a1=C.Mh
w=x.p
v=A.G(A.a([A.w(f,C.buT,D.h,f,f,new A.u(a1.j(0.9),f,f,A.r(13),f,f,D.l),f,42,f,f,f,f,f,42),D.U,C.baR,A.bd(f,f,f,f,D.hA,f,f,new B.cqj(a2),f,f,f,"Fechar",f)],w),D.i,f,D.d,D.e,0,f)
u=A.r(16)
t=A.ai(D.f.j(0.14),1)
s=D.b.p(g.a.c.e)
u=A.w(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.e6Z,f,f,f),D.h,f,f,new A.u(a1,f,t,u,f,f,D.l),f,f,f,f,D.b9,f,f,f)
t=A.a([],w)
for(s=C.mL.gc3(C.mL),s=s.gT(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.av(m,n===p?3:1,D.B,-1)
m=l===p?C.bwE:f
t.push(new A.B(Cc.a0H,A.aG(!1,f,!0,A.w(f,m,D.h,f,f,new A.u(o,f,new A.bs(k,k,k,k),f,f,f,D.ac),f,40,f,f,f,f,f,40),D.b8,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cqk(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aK,C.eqw,D.Z,A.G(t,D.i,f,D.d,D.e,0,f),D.cS,C.ayX,D.Z,A.d2(f,D.t,!0,f,!0,D.u,f,A.d4(),g.gafe(),f,f,f,f,f,2,A.er(f,new A.cf(4,A.r(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.cf(4,A.r(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.feg,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.ao,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,C.e0h,f,f,f,f),D.cS,C.ejm,D.Z],w)
if(g.gJW().length!==0){t=A.a([],w)
for(s=g.gJW(),r=s.length,j=0;j<s.length;s.length===r||(0,A.L)(s),++j){i=s[j]
t.push(new B.aD1(A.d(i,f,f,f,f,f,f,f,f,f),new B.cql(g,i),f))}D.c.v(u,A.a([A.cG(D.aG,t,D.aW,f,8,8),D.z],w))}u.push(A.G(A.a([A.a1(A.d2(f,D.t,!1,f,!0,D.u,f,A.d4(),g.e,f,f,f,f,f,2,A.er(f,new A.cf(4,A.r(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.cf(4,A.r(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bzi,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fji,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbF0(),f,!1,f,f,!1,f,!0,f,D.ao,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,D.b0,f,D.AF,f,f),1),D.ag,Cb.Bt(Cd.EX,C.fge,new B.cqm(g),"Adicionar tag",f)],w),D.i,f,D.d,D.e,0,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cwr[j]
if(!D.c.aO(g.gJW(),new B.cqn(h)))t.push(BH.I0(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cqo(g,h),f,f,f))}u.push(A.cG(D.aG,t,D.aW,f,8,8))
u=A.a1(A.by(!0,f,u,f,f,B4.NB,f,f,D.C,!1),1)
e=A.ad(a2,D.fm,e).w
t=D.f.j(0.1)
return new A.bM(D.aE,f,f,A.b4(!1,D.H,!0,C.aIh,new A.aa(a0,1/0,A.ck(!0,A.x(A.a([new A.B(C.b8i,v,f),u,A.w(f,A.G(A.a([new A.bU(1,D.ar,new A.cT(D.b1,D.a2,D.h,A.nc(Ce.EZ,C.fed,C.elF,new B.cqp(g,a2),A.i2(f,f,f,f,f,f,f,f,f,f,f,D.cZ,f,f,f,f,f,D.ft,f,f,f,f,f,f,f,f)),f),f),D.bJ,new A.bU(1,D.ar,new A.cT(D.b1,D.v,D.h,A.dC(Cg.Vx,f,f,f,new B.cqq(a2),f,A.i2(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.ft,f,f,f,f,f,f,f,f)),f),f),D.N,new A.bU(1,D.ar,new A.cT(D.b1,D.aE,D.h,A_.di(Bf.nV,C.fh6,BL.Jx,new B.cqr(g,a2),f),f),f)],w),D.i,f,D.d,D.e,0,f),D.h,f,f,new A.u(f,f,new A.bs(new A.av(t,1,D.B,-1),D.A,D.A,D.A),f,f,f,D.l),f,f,f,f,new A.P(16,12,16,14+e.f.d),f,f,f)],w),D.i,f,D.d,D.e,0,D.j),D.W,!0),f),D.a1,D.L,24,C.fmj,f,f,f,f,D.T),f)}}
B.Fj.prototype={}
B.aEN.prototype={}
B.agK.prototype={
J(){return new B.ar2(A.a([],x.fR),A0.adv,C.cBc)}}
B.ar2.prototype={
agi(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.ci(null,v))
return w[d]},
aI(d){var w=this
w.aS(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
m(){var w=this.Q
if(w!=null)w.V(0)
this.a_()},
aKj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.agi(s)
r=$.aM.b_$.x.h(0,r)
q=v.a(r==null?i:r.gaC())
if(q==null||q.fy==null)continue
r=A.e2(q.bV(0,i),D.G)
p=q.fy
if(p==null)p=A.ay(A.aW("RenderBox was not laid out: "+A.aB(q).q(0)+"#"+A.dE(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a5H(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bE(i,i,i,i,i,i,i,i,i,C.UE,j.a.d),C.awu],v))
v=j.e[h.a]
p=j.a.r
l=A.a5(p).i("X<1>")
p=A.I(new A.X(p,new B.dLd(h),l),l.i("N.E"))
D.c.v(r,B.efx(v.a,D.bV,p))
w=A.bE(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a0(x.in).w
r=j.c
r.toString
r=A.bN(r,D.br)
r=r==null?i:r.gbX()
k=A.lc(i,D.c4,i,i,i,w,D.ah,v,i,r==null?D.aM:r,D.bD)
k.Fn(u.gO(0).a)
return new A.aXH(D.m.K(k.fK(u.fs(d)).a-m,0,n.length),h.a)},
aPm(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.cBd
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.dLe()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a5H(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.p(D.b.Z(m,l,k)).length!==0)r.push(new A.anM([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bNT(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aPm(),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u].a
s.push(new B.kG(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bG2(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bm3(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aKj(d.gbF(d))
if(w==null)return
v.l(new B.dL3(v,d,w))},
bm5(d){var w,v,u,t=this
if(d.gcq()!==t.x)return
w=t.y
v=w!=null&&d.gbF(d).an(0,w).gdz()>10
u=t.aKj(d.gbF(d))
if(u==null&&!v)return
t.l(new B.dL4(t,v,u))},
bm7(d){var w,v,u,t=this
if(d.gcq()!==t.x)return
w=t.aPm()
v=t.z
t.l(t.gaHM())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gM(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bm1(d){if(d.gcq()!==this.x)return
this.l(this.gaHM())},
a2O(d,e){return this.bEm(d,e)},
bEm(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a2O=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.agi(e)
r=$.aM.b_$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dL6(t,d,e))
s=t.Q
if(s!=null)s.V(0)
t.Q=A.cx(D.qR,new B.dL7(t))
s=t.c.qj(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.tL(r,0.18,D.ix,D.aw,s===!0?D.a_:D.dK),$async$a2O)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a2O,v)},
ay6(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.aa(u,36,B_.h_(!0,u,u,new B.dL1(t,this,d),d.length,u,u,D.h6,u,D.a9,new B.dL2(),!1),C.fgH)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=R.Vy(a1,a4),a9=new B.dLj(a8,A.ae(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bNT()
a0=x.p
u=A.a([],a0)
if(B.evR(a1)){t=D.bU.j(0.2)
s=A.r(999)
if(B.evR(a1)){r=A.V("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.w(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.eeB,d,d,d),D.h,d,d,new A.u(t,d,d,s,d,d,D.l),d,d,d,d,A7.kI,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
else l=a8[w].b===A0.azl?D.o.j(0.3):D.K
p=!p||w===e.as?3:2
k=e.agi(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.P(q,r,0,0),A.i6(d,new A.hr(e.bGn(b0,w,j.a,j.b,s,a9.$1(w),new A.em(new B.dLi(e,a9,w,a2,a8,a5,v),d)),k),D.h,d,D.ce,new A.u(n,d,new A.bs(D.A,D.A,D.A,new A.av(l,p,D.B,-1)),new A.aC(m,m,m,m),d,d,D.l),D.f1,d,d,o,d,D.nL,d,d),t))}i=A.x(u,D.n,d,D.d,D.e,0,D.j)
h=E.eye(a1,a4)
g=h.length===0?i:A.x(A.a([e.ay6(h),D.bx,i],a0),D.n,d,D.d,D.e,0,D.j)
u=e.a.w
if(!u)return g
f=A.b5(d,d,d,A.qf(D.ii,i,C.fg_,e.gbm0(),e.gbm2(),d,e.gbm4(),d,d,e.gbm6()),!1,d,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.S,d)
if(h.length===0)return f
return A.x(A.a([e.ay6(h),D.bx,f],a0),D.n,d,D.d,D.e,0,D.j)},
bGn(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.db(new B.dLc(w,this,f,h,i,e,j))}}
B.aaF.prototype={
A(d){var w=null,v=this.d
return new A.aa(v,v,A.cD(w,w,w,new B.aW4(this.c,this.e,w),D.ay),w)}}
B.aW4.prototype={
ah(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.li(0,q,q)
w=$.as()
v=A.aD()
v.r=this.c.gB(0)
v.b=D.aB
v.c=2
v.d=D.b7
v.e=D.c5
u=new B.cFT(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.aX(AM.rW,w[s],v)
break
case"volume":w=new A.bj(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.c6(11,5))
w.I(new A.aY(6,9))
w.I(new A.aY(2,9))
w.I(new A.aY(2,15))
w.I(new A.aY(6,15))
w.I(new A.aY(11,19))
w.I(new A.dk())
d.b0(w,v)
d.dr(C.dOa,-1.1,2.2,!1,v)
d.dr(C.dO9,-1.1,2.2,!1,v)
break
case"nota":w=new A.bj(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.c6(16,3))
w.I(new A.aY(5,3))
w.I(new A.ee(3,3,3,5))
w.I(new A.aY(3,19))
w.I(new A.ee(3,21,5,21))
w.I(new A.aY(19,21))
w.I(new A.aY(21,19))
w.I(new A.aY(21,8))
w.I(new A.dk())
w.I(new A.c6(15,3))
w.I(new A.aY(15,8))
w.I(new A.aY(21,8))
d.b0(w,v)
break
case"pena":w=new A.bj(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.c6(20.24,12.24))
w.aRM(C.dl4,!1,BJ.HP)
w.I(new A.aY(5,10.5))
w.I(new A.aY(5,19))
w.I(new A.aY(13.5,19))
w.I(new A.dk())
w.I(new A.c6(16,8))
w.I(new A.aY(2,22))
w.I(new A.c6(17.5,15))
w.I(new A.aY(9,15))
d.b0(w,v)
break}},
bl(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.QB.prototype={
gnU(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.AE.prototype={
gnU(){return D.c.aO(this.b,new B.bbP())},
gaq(){return this.a}}
B.S1.prototype={
J(){return new B.apE(A.ET(0,1))}}
B.apE.prototype={
a2(){this.a7()
this.a_t()},
m(){this.d.m()
this.a_()},
a_t(){return this.bmx()},
bmx(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_t=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.d1u(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$a_t)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a2(l)
o=A.ak(l)
m.a=C.lZ
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.d1v(m,r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_t,v)},
aHc(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ad(w,D.al,x.w).w.ax?D.a_:D.eI
this.d.zK(d,D.aw,w)},
bLm(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cH()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+I.fX(v)
r=this.a
q=r.c
w.kH(A.a([A1.p4(p,p,p,D.o,Ac.fg,p,p,!1,p,p,D.co,"aula-artigo:"+u+":"+v+":"+(t+1),!1,!0,p,p,I.fX(r.e),"Aula do artigo, "+q,D.em,s,D.el,p,o)],x.I))},
btI(){var w=null,v=new B.d1w()
return A.by(!0,w,A.a([v.$1(28),D.a8,v.$1(180),D.a8,v.$1(120)],x.p),w,C.fo1,Ae.r_,w,w,D.C,!1)},
bLl(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cH()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+I.fX(v)
q=this.a
t=q.c
w.kH(A.a([A1.p4(s,s,s,D.o,Ac.fg,s,s,!1,s,s,D.co,"aula-artigo:"+u+":"+v,!1,!0,s,s,I.fX(q.e),"Aula do artigo, "+t,D.em,r,D.el,s,p)],x.I))},
bLv(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.AR,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.ebC,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.J,new A.bM(D.a2,q,q,A_.di(AA.lw,C.feu,C.en9,r.gbLk(),A.c7(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.r(20)
u=r.c
u.toString
t=x.w
u=A.ad(u,D.Y,t).w
s=r.c
s.toString
t=D.m.K(D.k.a6(u.a.a*A.ad(s,D.f9,t).w.b),720,1600)
D.c.v(m,A.a([D.J,A.dU(v,new Aw.jn(1.6,new A.op(w,D.b2,D.v,t,D.b4,k?"Imagem da aula do "+I.fX(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.r(16)
w=A.ai(D.a0,1)
D.c.v(m,A.a([D.J,A.w(q,G.jL(l,q,q,C.e7C,q),D.h,q,q,new A.u(D.x,q,w,k,q,q,D.l),q,q,q,q,D.af,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.J,G.jL(l,q,q,C.eeV,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aK,new A.bM(D.a2,q,q,A_.di(AA.lw,new A.z("aula-artigo-ouvir-"+p,o),C.eh7,new B.d1x(r,d),A.c7(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.by(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),Ae.r_,D.h6,q,D.C,!1)},
bRd(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.r(999)
p=A.dU(p,A.fZ(D.x,s,s,s,6,d===0?0:(r+1)/d,AD.WP),D.a1,s)
w=A.a1(A.f2(C.em4,C.fj9,r===0?s:new B.d1y(t),s),1)
v=A.c7(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.d1z(t):new B.d1A(t)
u=x.p
return A.ck(!0,new A.B(Ad.Nk,A.x(A.a([p,D.z,A.G(A.a([w,D.U,A.a1(A.cF(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.fhV,r,v),1)],u),D.i,s,D.d,D.e,0,s)],u),D.i,s,D.d,D.F,0,D.j),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+I.fX(t.a.e)
v=L.dW(d)?64:s
u=L.dW(d)?A.fi(s,new B.d1C(d)):s
v=A.eY(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.y,s,s,C.e3S,s,s,s),s)
if(t.f)u=t.btI()
else u=!q||!r.gnU()?A.aO(new A.B(D.mk,A.x(A.a([C.bxb,D.J,A.d("Aula do "+I.fX(t.a.e)+" em preparo",s,s,s,s,s,C.e6e,D.I,s,s),D.Z,C.eqo],x.p),D.i,s,D.d,D.F,0,D.j),s),s,C.fkI,s):A.QA(!1,D.u,t.d,new B.d1D(t,r,p),p,C.fdO,new B.d1E(t),!0,D.a9)
return A.bB(v,D.L,u,!t.f&&q&&r.gnU()?t.bRd(p):s,s,s)}}
B.J6.prototype={}
B.SD.prototype={
J(){return new B.b1X()},
gaq(){return this.d}}
B.b1X.prototype={
A(d){var w=null,v=L.dW(d)?64:w,u=L.dW(d)?A.fi(w,new B.dK9(d)):w,t=A.d(this.a.d,w,1,D.y,w,w,w,w,w,w),s=x.p
t=A.eY(A.a([A.bd(w,w,w,w,C1.Pu,w,w,new B.dKa(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.bB(t,D.L,A.aO(new A.b7(C2.XC,A.by(!0,w,A.a([new T.ZN(u,v,w),new A.B(D.af,A.d(v,w,w,w,w,w,B2.fE,w,w,w),w)],s),w,w,w,w,w,D.C,!1),w),w,w,w),w,w,w)}}
B.axG.prototype={
A(d){var w=this.c,v=w?"Remover dos favoritos":"Favoritar"
return new B.abn(w,this.d,26,D.de,this.r,v,null)}}
B.axI.prototype={
A(d){var w=this
return new B.a7g(w.c,w.d,24,w.f,w.r,null)}}
B.a0F.prototype={
A(d){return new A.cO("Jurisprudencia",A.efi(),new B.bWh(this),null)}}
B.a0J.prototype={
A(d){return new A.cO("Praticar o artigo",B.fcK(),new B.bXu(this),null)}}
B.LX.prototype={
A(d){return new A.cO("Praticar o artigo",B.fd9(),new B.bXv(this),null)}}
B.C3.prototype={
gaq(){return this.b}}
B.MC.prototype={
J(){return new B.aO1(null,null)}}
B.aO1.prototype={
ga5Q(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,BK.di,null,1,null,v)
v.d!==$&&A.aX()
v.d=w
u=w}return u},
aj(){var w,v,u=this
u.b6()
w=u.c
w.toString
if(A.ad(w,D.al,x.w).w.ax){w=u.ga5Q()
w.aR(0)
w.sB(0,0.5)}else{w=u.ga5Q()
v=w.r
if(!(v!=null&&v.a!=null))w.uQ(0,!0)}},
m(){this.ga5Q().m()
this.b9i()},
A(d){var w=null,v=x.b,u=A.ds(D.dC,this.ga5Q(),w)
return A.aO(new A.B(Br.k4,A.x(A.a([A.lz(D.v,A.w(w,C.bA4,D.h,w,w,new A.u(D.o.j(0.14),w,w,A.r(26),w,w,D.l),w,92,w,w,w,w,w,92),w,new A.aZ(u,new A.aN(0.92,1.08,v),v.i("aZ<br.T>"))),D.cS,C.euQ,D.M,C.ehk,D.bx,C.dWZ],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)}}
B.LS.prototype={
J(){var w=A.a([],x.f7)
return new B.aqr(new B.C0(w),C.adO,new A.cq(D.aZ,$.az()),A.J(x.S,x.c4),B.emz(268435456))},
gaq(){return this.c}}
B.aqr.prototype={
gt8(){var w,v=this,u=v.fr
if(u===$){w=new B.aFK(v.d,D.ds,!1,null,new B.xq(0,null,P.rA,x.jp),C.QT,A.ar(x.S),new A.bK(new A.b0($.bc,x.D),x.h),A.a([],x.f7))
w.aKZ()
v.fr!==$&&A.aX()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.gt8().ai(0,v.gayq())
w=v.OZ()
v.ay!==$&&A.bR()
v.ay=w
w.b1(new B.dvB(v),x.H)},
OZ(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$OZ=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=A.bi()
n=D.b.R(A.ll(t.a.d),"http")?$.At().MG(A.ll(t.a.d)).jT(0,D.p6,new B.duR()).bQ(new B.duS()):A.dm(null,x.jv)
w=3
return A.b(o,$async$OZ)
case 3:m=e
w=4
return A.b(n,$async$OZ)
case 4:l=e
if(t.c==null){w=1
break}s=t.a.d
r=m.a
q=J.Q(r)
p=A.el(q.h(r,"pdf_pagina_"+s))
if(p==null)p=1
t.ch=l
s=A.el(q.h(r,"pdf_marcador_"+t.a.d))
t.w=s==null?0:s
t.x=p
s=p>1
t.y=s
if(s)t.Q=new A.bK(new A.b0($.bc,x.g5),x.jV)
case 1:return A.k(u,v)}})
return A.l($async$OZ,v)},
m(){var w,v,u=this,t=u.gt8(),s=t.k2
D.c.H(s,u.gayq())
t.ax=!0
w=t.fy
if(w!=null)w.V(0)
D.c.a9(s)
t.aLp(!1)
t=u.fx
t.a4$=$.az()
t.X$=0
t=u.go
t.y=!0
t.eR()
if(u.dx)T.agd(U.avG)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cV(0,!1)
u.a_()},
bxM(){return},
bgb(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.hh(D.hW,new B.duF(w,v),x.H)},
a01(d){return this.bmT(d)},
bmT(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$a01=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.aat(),$async$a01)
case 6:r=f
q=A.a([],x.bR)
p=new B.duO(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.duP(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.duQ(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a01,v)},
bho(){if(this.c!=null)this.l(new B.duH())},
a_9(){var w=0,v=A.m(x.H),u=this,t
var $async$a_9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.duG(u,t))
w=2
return A.b(T.agd(t?U.dZE:U.avG),$async$a_9)
case 2:return A.k(null,v)}})
return A.l($async$a_9,v)},
bVU(d){return this.fy.bj(0,d,new B.dv7(this,d))},
Di(d){return this.bQE(d)},
bQE(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$Di=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.dvf(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cV(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.v8(t.x),$async$Di)
case 6:w=4
break
case 5:w=8
return A.b(A.bi(),$async$Di)
case 8:w=7
return A.b(f.aN("Int","pdf_pagina_"+t.a.d,t.f),$async$Di)
case 7:t.x=t.f
case 4:case 1:return A.k(u,v)}})
return A.l($async$Di,v)},
gaJx(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bFv(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fqO
w=d?D.a9:D.C
v=A.a([p.gt8().gcen()],x.i5)
u=d?A9.doK:A9.doL
t=new B.bCT(D.L,new B.aIQ(w,12,12),u,4096,C.aWE,Bd.a_U,0.000008,new B.dv1(p),new B.dv2(p),new B.dv3(p),new B.dv4(),1,80,268435456,p.go,0.35,0.35,new B.dv5(),new B.dv6(p),v,C.dwD,C.dwI)
s=p.ch
if(s==null)s=A.ll(p.a.d)
if(D.b.R(s,"file://")){w=A.dj(s,0,o).FX()
v=p.CW
u=p.gaJx()
r=A.fM(D.kS,x.X)
return new B.ZF(new B.aFB(w,o,!0,!0,!0,new B.EX(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.dj(s,0,o)
v=p.CW
u=p.gaJx()
r=v===0
q=B.f3f(w,o,!1)
return new B.ZF(new B.aFC(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Ts(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Ts=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.az()
q=new A.cq(new A.eo(""+s,D.dG,D.cv),r)
s=u.c
s.toString
w=2
return A.b(A.md(null,null,!0,null,new B.duW(u,q),s,null,!0,x.S),$async$Ts)
case 2:t=e
q.a4$=r
q.X$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.v8(t),$async$Ts)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Ts,v)},
gbmd(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bLF(){var w,v=this,u=null,t=v.gbmd(),s=v.cy
if(s==null)s=0
w=x.S
w=Q.ea9(!1,new B.dvc(v),C.caK,A.dS([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dnv:A.iX(!0,u,u,new B.dvd(v,t),s,u,u,u,u,u,u,D.C)}else s=A.iX(!0,u,u,new B.dve(v),v.r,u,u,u,C.b7I,u,u,D.C)
return A.w(u,A.x(A.a([new A.B(Bg.a16,w,u),A.a1(s,1)],x.p),D.i,u,D.d,D.e,0,D.j),D.h,D.ni,u,u,u,u,C.fjr,u,u,u,u,300)},
bju(){var w,v,u=this,t=null,s=u.gt8(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.a1(A.d2(t,D.t,!0,t,!0,D.u,t,A.d4(),u.fx,t,t,t,t,t,2,C.bCH,D.E,!0,t,t,!0,t,!1,t,D.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.duJ(u),t,new B.duK(u),t,!1,t,t,!1,t,!0,t,D.ao,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ah,t,D.b0,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.bd(t,t,t,t,Bi.a4r,t,t,q?t:new B.duL(u),t,t,t,"Resultado anterior",t)
return A.w(t,A.G(A.a([w,D.N,s,v,A.bd(t,t,t,t,C.btn,t,t,q?t:new B.duM(u),t,t,t,"Pr\xf3ximo resultado",t),A.bd(t,t,t,t,D.hA,t,t,new B.duN(u),t,t,t,"Fechar busca",t)],x.p),D.i,t,D.d,D.e,0,t),D.h,D.ni,t,t,t,t,C.fks,t,C.b7L,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ad(d,D.Y,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=L.dW(d)?64:l
v=L.dW(d)?A.fi(l,new B.dvk(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.aa(28,40,new Aq.tb(r,s==null?Aq.Ap("detalhe",r):s,4,l),l),D.ag],u))}t.push(A.a1(A.d(m.a.c,l,1,D.y,l,l,l,l,l,l),1))
t=A.G(t,D.i,l,D.d,D.e,0,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.bd(l,l,l,l,C.bzj,l,C.fkC,new B.dvl(m),l,l,l,s,l))}u.push(A.bd(l,l,l,l,D.kN,l,C.fhn,new B.dvm(m),l,l,l,"Buscar no livro",l))
u.push(A.bd(l,l,l,l,C.a4J,l,l,new B.dvs(m),l,l,l,k,l))
u.push(A.bd(l,l,l,l,C.a55,l,l,new B.dvt(m),l,l,l,j,l))
if(g){s=x.y
u.push(Q.ea9(!1,new B.dvu(m),C.chZ,A.dS([m.e],s),!0,l,s))}u.push(A.bd(l,l,l,l,C.bAA,l,C.flf,m.gay8(),l,l,l,"Tela cheia",l))
u.push(D.U)
w=A.eY(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.bju())
t=A.a([],v)
if(e)t.push(m.bLF())
s=g&&!m.dx?860:1/0
t.push(A.a1(A.aO(new A.b7(new A.aE(0,s,0,1/0),m.bFv(f),l),l,l,l),1))
u.push(A.a1(A.G(t,D.i,l,D.d,D.e,0,l),1))
u=A.a([A.x(u,D.i,l,D.d,D.e,0,D.j)],v)
if(m.dx)u.push(A.ba(l,A6.yw(l,C.btw,C.fmK,m.gay8(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.ba(0,A.aO(A6.yw(l,C.a57,l,s<=1?l:new B.dvv(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.ba(0,A.aO(A6.yw(l,D.kO,l,r>0&&s>=r?l:new B.dvw(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.ewI(m.x,m.r)){t=A.ai(D.f.j(0.15),1)
s=A.r(24)
u.push(A.ba(104,A.aO(new A.b7(Ar.tQ,A.w(l,A.x(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,Ah.dZ,l,l,l),D.aa,C.ewo,D.z,A.G(A.a([A.a1(A.f2(C.enW,l,new B.dvx(m),l),1),D.ag,A.a1(A.cF(Bn.Bd,l,new B.dvy(m),l),1)],v),D.i,l,D.d,D.e,0,l)],v),D.n,l,D.d,D.F,0,D.j),D.h,l,l,new A.u(D.ni,l,t,s,C.abV,l,D.l),l,l,l,l,Aa.a1j,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ai(D.f.j(0.15),1)
s=A.r(28)
r=m.r
q=r>0
p=A.a1(new Bk.a72(q?m.f/r:0,D.o,l),1)
o=m.f
n=""+o
r=A.G(A.a([p,D.ag,A.d(q?"P\xe1gina "+n+" de "+r+", "+D.k.a6(o*100/r)+"%":"P\xe1gina "+n,l,l,l,l,l,AX.oj,l,l,l)],v),D.i,l,D.d,D.e,0,l)
q=m.f
p=A.bd(l,l,l,l,C.a57,l,l,q<=1?l:new B.dvz(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
o=A.a([p,new B.axI(q,new B.dvn(m),D.o,o,l)],v)
q=m.w
if(q>0&&q!==m.f)o.push(A.bd(l,l,l,l,C.bu6,l,l,new B.dvo(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
o.push(A.bd(l,l,l,l,C.buU,l,l,m.gbVT(),l,l,l,"Ir para p\xe1gina",l))
o.push(A.bd(l,l,l,l,C.a4J,l,l,new B.dvp(m),l,l,l,k,l))
o.push(A.bd(l,l,l,l,C.a55,l,l,new B.dvq(m),l,l,l,j,l))
q=m.r
o.push(A.bd(l,l,l,l,D.kO,l,l,q>0&&m.f>=q?l:new B.dvr(m),l,l,l,h,l))
u.push(A.ba(12,A.aO(new A.b7(Ar.tQ,A.w(l,A.x(A.a([new A.B(C.b9G,r,l),A.G(o,D.i,l,D.zH,D.e,0,l)],v),D.i,l,D.d,D.F,0,D.j),D.h,l,l,new A.u(D.ni,l,t,s,C.abV,l,D.l),l,l,l,l,A9.a23,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.bB(w,l,new A.aL(D.Q,l,D.X,D.u,u,l),l,l,l)}}
B.L4.prototype={
J(){var w=null,v=x.N,u=$.b8g(),t=$.az(),s=x.C
return new B.apy(A.ar(v),A.ar(v),C.lD,C.lD,new Av.XB(u),new A.cq(D.aZ,t),A.jF(!0,w,!0,!0,w,w,!1),new A.ci(w,s),C.QL,new A.dy(!1,t),A.iD(0,!0,w,w),new A.ci(w,s),C.cBb)}}
B.apy.prototype={
gcu(){var w=this.d
return w===$?this.d=this.a.d:w},
gPY(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cW(w)
v=t.kd(w,new B.cWt(this))
u=t.kd(w,new B.cWu())
return v>=0&&u>=0&&v>u},
gIw(){var w=this.a.c,v=this.gPY()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcu().a},
gQY(){return"pilula-artigo:"+this.a.c.r+":"+this.gcu().a},
aNJ(){var w,v=this,u=$.cH(),t=u.geZ(),s=!1
if(!v.gmF())if(t!=null){w=t.a
w=w===v.gIw()||w===v.gQY()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aXK()
else{u.arK(v.p3)
v.p3=null}},
ayv(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aNJ()
w=$.cH()
v=w.geZ()
if(v==null||v.a!==o.gIw()){if(o.p1!==-1)o.l(new B.cWa(o))
return}u=w.at
t=u==null?null:D.m.ag(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ag(w.as.a,1000)/t:0
u=o.gcu()
r=D.m.ag(w.as.a,1000)
q=o.R8
p=B.f9r(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cWb(o,p))
if(w.r&&o.w==="Artigo")$.aM.p1$.push(new B.cWc(o))},
a_X(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a_X=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)A:switch(w){case 0:a2=r.R8.length
if(a2!==0){w=1
break}t=4
a2=r.a.c
h=a2.r
g=A.V("_.*$",!0,!1,!1,!1)
f=x.N
e=A.dS([h.toLowerCase(),a2.d.toLowerCase(),a2.e.toLowerCase(),A.a4(h.toLowerCase(),g,"")],f)
e.H(0,"")
q=e
g=r.gcu()
h=A.V("^Art\\.?\\s*",!1,!1,!1,!1)
p=D.b.p(A.a4(g.a,h,""))
a2=r.gcu()
d=A.dS([a2.a,p,A.a4(p,".",""),"Art. "+A.n(p),"Art."+A.n(p),A.n(p)+"\xba"],f)
d.H(0,"")
o=d
a2=$.b3().b
a2===$&&A.e()
a2=a2.a1("narracoes_artigos").ar(0,"word_timings, artigo_numero, tabela_nome")
h=q
h=A.I(h,A.M(h).c)
a2=a2.h9("tabela_nome",h)
h=o
h=A.I(h,A.M(h).c)
w=7
return A.b(a2.h9("artigo_numero",h).c0(8),$async$a_X)
case 7:n=a5
m=new B.cWh()
for(a2=J.af(n),h=x.f;a2.t();){l=a2.gC(a2)
if(!h.b(l))continue
g=J.t(l,"artigo_numero")
g=m.$1(A.n(g==null?"":g))
a0=r.d
if(a0===$)a0=r.d=r.a.d
if(!J.E(g,m.$1(a0.a)))continue
k=J.t(l,"word_timings")
if(x.j.b(k)&&J.bT(k)){j=A.a([],x.gC)
for(a2=J.af(k);a2.t();){i=a2.gC(a2)
if(h.b(i)){g=A.c8(J.t(i,"start"))
if(g==null)g=null
if(g==null)g=0
f=A.c8(J.t(i,"end"))
if(f==null)f=null
if(f==null)f=0
J.b9(j,new A.aXL(f,g))}}r.R8=j
r.ayv()}w=1
break A}t=2
w=6
break
case 4:t=3
a3=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_X,v)},
m(){var w,v=this,u=$.cH()
u.U(0,v.gayu())
if(v.p2){v.p2=!1
u.arK(v.p3)
v.p3=null}v.db.i4()
u=v.k3
if(u!=null)u.V(0)
u=v.fy
w=$.az()
u.a4$=w
u.X$=0
v.go.m()
u=v.k4
u.a4$=w
u.X$=0
v.ok.m()
v.a_()},
H2(d){return this.bgd(d)},
bgd(d){var w=0,v=A.m(x.H),u=this,t
var $async$H2=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=D.k.K(u.f+d,9,23)
u.l(new B.cVY(u,t))
w=3
return A.b(A.bi(),$async$H2)
case 3:w=2
return A.b(f.aN("Double","fonte_leitura",t),$async$H2)
case 2:return A.k(null,v)}})
return A.l($async$H2,v)},
gbrQ(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kG(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
bdL(){this.l(new B.cVe(this))
$.aM.p1$.push(new B.cVf(this))},
buM(){var w=this,v=w.k3
if(v!=null)v.V(0)
w.go.hc()
w.l(new B.cWv(w))},
bll(d){var w,v=this,u=B.fam(v.gcu().c,d,v.dx)
v.l(new B.cWg(v,u))
w=v.k3
if(w!=null)w.V(0)
if(u.length!==0)v.k3=A.cx(D.hV,v.gbRo())},
akd(d){var w=this
if(w.k1.length===0)return
w.l(new B.cWz(w,d))
w.aM_()},
aM_(){$.aM.p1$.push(new B.cWC(this))},
gagh(){return"anotacao_"+this.a.c.r+"_"+this.gcu().a},
gmF(){var w=this.a.c
return BU.e_g(w.d,w.e,w.r)},
gaED(){return this.a.c.e.toUpperCase()==="CP"&&C.amy.W(0,E.b7F(this.gcu().a))},
gait(){var w,v,u,t=this
if(!t.gmF()&&t.dy){w=t.a.c
v=t.gcu()
u=t.gcu()
u=B.fbQ(t.dx,v.a,w.e,u.c)
w=u}else w=C.adG
return w},
H5(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$H5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cVZ(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.i4(),$async$H5)
case 4:if(u.c!=null)u.l(new B.cW_(u))
case 3:w=6
return A.b(A.bi(),$async$H5)
case 6:w=5
return A.b(e.aN("Bool","grifo_pronto_ativo",r),$async$H5)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}return A.k(null,v)}})
return A.l($async$H5,v)},
gaK5(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.cPQ[w]
u=A.fb(v.a)
t=s.d
if(u===A.fb((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cH().ai(0,w.gayu())
w.aNJ()
w.ok.ai(0,new B.cX2(w))
w.ol()},
a_T(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a_T=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.gmF()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.edP(t.gcu().a,t.gPY(),s.d),$async$a_T)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cWf(t,r))
case 1:return A.k(u,v)}})
return A.l($async$a_T,v)},
ol(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ol=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(!t.gmF())B.ave(t.a.c.d).b1(new B.cWk(t),x.H)
t.a_T()
w=3
return A.b(AC.XY(),$async$ol)
case 3:s=e
w=4
return A.b(A.bi(),$async$ol)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cWl(t,s,r))
w=5
return A.b(B.dWv(t.a.c,t.gcu()),$async$ol)
case 5:q=e
w=6
return A.b(B.dWw(t.a.c,t.gcu()),$async$ol)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cWm(t,q,p))
w=7
return A.b(B.e1I(t.a.c,t.gcu()),$async$ol)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.Q(n)
w=o.gae(n)&&J.bT(t.Q)?10:12
break
case 10:w=13
return A.b(B.a5D(t.a.c,t.gcu(),t.Q),$async$ol)
case 13:w=11
break
case 12:t.l(new B.cWn(t,n))
m=t.a.c
l=t.gcu()
k=A.a([],x.c)
for(j=o.gT(n);j.t();)k.push(j.gC(j).M2())
w=14
return A.b(r.aN("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bn(k,null)),$async$ol)
case 14:w=15
return A.b(r.aN("Bool","grifo_"+t.a.c.r+"_"+t.gcu().a,o.gbA(n)),$async$ol)
case 15:case 11:case 9:w=16
return A.b(B.e1t(t.a.c,t.gcu()),$async$ol)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cWo(t,i))
w=19
return A.b(r.aN("String",t.gagh(),i),$async$ol)
case 19:case 18:case 1:return A.k(u,v)}})
return A.l($async$ol,v)},
PE(d,e){return this.bqb(d,e)},
bqb(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$PE=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oi(new A.mY(d)),$async$PE)
case 2:t=u.c
if(t!=null)t.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$PE,v)},
Ch(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Ch=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.az()
n=new A.cq(new A.eo(p,D.dG,D.cv),o)
p=t.c
p.toString
w=3
return A.b(A.dL(null,null,new B.cWr(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$Ch)
case 3:s=e
r=D.b.p(n.a.a)
n.a4$=o
n.X$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bi(),$async$Ch)
case 5:w=4
return A.b(e.aN("String",t.gagh(),r),$async$Ch)
case 4:w=6
return A.b(B.b7R(t.a.c,t.gcu(),r),$async$Ch)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cWs(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(u,v)}})
return A.l($async$Ch,v)},
nr(d,e,f,g,h){var w=null,v=A.r(16),u=A.r(16),t=A.r(16),s=A.ai(D.f.j(0.07),1),r=x.p
return A.b4(!1,D.H,!0,v,A.aG(!1,u,!0,A.w(w,A.G(A.a([A.an(d,g,w,w,w,24),D.ey,A.a1(A.x(A.a([A.d(e,w,1,D.y,w,w,B6.wt,w,w,w),D.aP,A.d(f,w,1,D.y,w,w,A.ae(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.ap,D.e,0,D.j),1),A.an(BX.Pe,D.f.j(0.35),w,w,w,20)],r),D.i,w,D.d,D.e,0,w),D.h,w,w,new A.u(w,w,s,t,w,w,D.l),w,72,w,w,D.ci,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.x,0,w,w,w,w,w,D.T)},
bem(){var w,v,u=this,t=null
if(u.gmF())return
w=u.gaK5()
v=u.c
v.toString
A.dL(D.K,t,new B.cVx(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
beV(){var w,v,u,t=this,s=null
if(t.gmF())return
w=t.gcu()
v=A.V("Art\\.?",!1,!1,!1,!1)
w=A.a4(w.a,v,"")
u=A.be(D.b.p(A.a4(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bo(new B.cVW(u),s,x.z)
A.ag(w,!1).al(v)
return}w=t.c
w.toString
A.dL(D.K,s,new B.cVX(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bLh(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmF())return
w=$.cH()
v=w.geZ()
if(v!=null){u=v.a
u=u===n.gIw()||u===n.gQY()}else u=!1
if(u){w.kt()
return}n.gcu()
u=n.a.c
t=n.gcu()
s=B.fbR(n.gPY(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cWA(n))
n.a_X()
u=n.gIw()
t=n.gcu()
r=n.a.c
w.kH(A.a([A1.p4(m,m,m,D.o,Ac.fg,m,m,!1,m,m,D.eK,u,!1,!0,m,m,I.fX(n.gcu().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.em,t.a+" \xb7 "+r.a,D.el,m,s)],x.I))
return}q=n.gaK5()
if(q==null)n.c.a0(x.q).f.aQ(A.cZ(m,m,m,m,m,D.u,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.ab,m,m,m,m,m,m,m,m,m,m))
else{u=n.gQY()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kH(A.a([A1.p4(m,m,m,D.o,A.a([new C_.au(q.d,q.e)],x.eV),m,m,!1,m,m,BE.eL,u,!1,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.em,t+" \xb7 "+r,D.el,m,o)],x.I))}},
tF(d,e,f){return this.bS7(d,e,f)},
T9(d,e){return this.tF(d,e,!0)},
bS7(d,e,f){var w=0,v=A.m(x.y),u,t=this,s,r,q,p,o,n,m
var $async$tF=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$tF)
case 3:p=h
o=t.a.c
n=t.gcu()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.L)(d),++r)m.push(d[r].M2())
w=4
return A.b(p.aN("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bn(m,null)),$async$tF)
case 4:w=5
return A.b(p.aN("Bool","grifo_"+t.a.c.r+"_"+t.gcu().a,d.length!==0),$async$tF)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cWD(t,d))
w=6
return A.b(B.a5D(t.a.c,t.gcu(),d),$async$tF)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tF,v)},
bHM(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
akZ(d){var w,v,u,t,s,r
for(w=J.af(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.c3e(s.r,s.w)}return d},
vi(d){return this.beo(d)},
beo(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$vi=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.f3v(m,d),$async$vi)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.WE?4:5
break
case 4:m=J.c_(t.Q,new B.cVy(t,s))
m=A.I(m,m.$ti.i("N.E"))
w=6
return A.b(t.T9(m,"Grifo removido"),$async$vi)
case 6:w=1
break
case 5:t.l(new B.cVz(t,s))
m=A.a([],x.Z)
for(r=J.af(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.T9(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$vi)
case 7:case 1:return A.k(u,v)}})
return A.l($async$vi,v)},
ak5(d){var w,v,u=A.a([],x.Z)
for(w=J.af(this.Q);w.t();){v=w.gC(w)
if(!D.c.aO(d,new B.cWx(v)))u.push(v)}D.c.v(u,d)
D.c.bi(u,new B.cWy())
return u},
H9(d,e){return this.bhW(d,e)},
bhV(d){return this.H9(d,!0)},
bhW(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$H9=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.p(q.a[3]).length===0){w=1
break}s=q.a
r=t.akZ(new B.kG(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.tF(t.ak5(A.a([r],x.Z)),"Trecho grifado",!1),$async$H9)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.vi(r),$async$H9)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$H9,v)},
a_e(d){return this.bhY(d)},
bhY(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$a_e=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.L)(d),++r){q=d[r].a
p=q[3]
if(D.b.p(p).length!==0)o.push(t.akZ(new B.kG(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.tF(t.ak5(o),"Trecho grifado",!1),$async$a_e)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a_e,v)},
Ha(d,e){return this.bhZ(d,e)},
bhZ(d,e){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$Ha=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.L)(d),++s){r=d[s]
o.push(u.akZ(new B.kG(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ak5(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.tF(t,p,!q),$async$Ha)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.vi(D.c.gd1(o)),$async$Ha)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Ha,v)},
bhI(d,e,f,g){var w,v,u=this,t=J.c_(u.Q,new B.cWd(d,e,f))
if(!t.gae(0)){u.vi(t.gM(0))
return}if(u.dy&&!u.at){w=u.gait()
v=new A.X(w,new B.cWe(d,e,f),A.a5(w).i("X<1>"))
if(!v.gae(0)){w=u.c
w.toString
B.evF(w,v.gM(0))
return}}if(!u.at)return
u.as=new A.anM([f,e,d,g])
u.H9(u.CW,!1)},
H7(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$H7=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.i4(),$async$H7)
case 5:if(r.c!=null)r.l(new B.cW3(r))
w=1
break
case 4:r.l(new B.cW4(r))
t=7
w=10
return A.b(r.db.wd(new B.cW5(r),new B.cW6(r),new B.cW7(r)),$async$H7)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a2(n)
if(o instanceof Av.T5){q=o
if(r.c==null){w=1
break}r.l(new B.cW8(r))
q.toString
r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cW9(r))
r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$H7,v)},
bO_(d){var w,v=this,u=null,t=B.f9z(v.gcu().c,d,v.dx),s=t.a
if(s.length===0){v.c.a0(x.q).f.aQ(A.cZ(u,u,u,u,u,D.u,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cWB(v,t))
v.c.a0(x.q).f.aQ(A.cZ(u,u,u,u,u,D.u,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}v.Ha(s,w)},
aDW(){var w=this
if(w.ay)w.db.i4()
w.l(new B.cWw(w))},
beq(){var w=null,v=this.gait(),u=this.c
u.toString
A.dL(D.x,w,new B.cVO(this,v,u),w,u,!0,!0,!0,AV.dO,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcu().a),a5=a2.gait(),a6=x.w,a7=A.ad(a9,D.Y,a6).w,a8=a2.gmF()?"Artigo":a2.w
if(!a2.gmF())w=(a2.x!=null||E.eeh(a2.a.c.e,a2.gcu().a))&&C.dUl.k(0,a8)
else w=!1
v=A.cM(0,new A.dR(!0,A.aO(A.e1("assets/images/brasao-republica.webp",D.v,a3,480,a3,a3,a3,!1,D.b4,D.cT,!1,240,C.fhq,C.aCT,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.w(a3,a3,D.h,a3,a3,new A.u(D.f.j(0.28),a3,a3,A.r(999),a3,a3,D.l),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.d9:D.h6
s=a2.dx
r=s?D.rj:D.v8
r=A.an(r,s?D.o:D.a3,a3,a3,a3,26)
s=s?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
q=x.p
s=A.G(A.a([new B.axG(a4,new B.cWO(a2),D.a3,a3),A.bd(a3,a3,a3,a3,r,a3,a3,new B.cWP(a2),a3,a3,a3,s,a3),D.bJ,C.dWK],q),D.i,a3,D.d,D.e,0,a3)
r=A.a([A.a1(A.d(I.fX(a2.gcu().a),a3,a3,a3,a3,a3,C.e47,a3,a3,a3),1)],q)
if(!a2.gmF()&&B.ezw(a2.a.c.e,a2.gcu().a))r.push(new B.aD5(a2.dy,a2.gbgP(),a3))
else if(a2.a.c.w.length!==0){p=A.r(999)
o=A.r(999)
r.push(A.aG(!1,p,!0,A.w(a3,C.dQT,D.h,a3,a3,new A.u(D.x,a3,A.ai(D.f.j(0.12),1),o,a3,a3,D.l),a3,a3,a3,a3,C.b6Q,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cWQ(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a25,s,a3),new A.B(C.b8x,A.G(r,D.i,a3,D.d,D.e,0,a3),a3)],q)
if(!a2.gmF()){r=A.a([],q)
p=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaED())p.push("F\xf3rmula")
else p.push("Pegadinhas")
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.L)(p),++n){m=p[n]
l=new A.ao(12,12)
k=a2.w===m
j=k?D.o:D.K
i=new A.ao(12,12)
k=k?D.f:D.a3
r.push(new A.B(Bl.a0K,A.aG(!1,new A.aC(l,l,l,l),!0,A.w(D.v,A.d(m,a3,a3,a3,a3,a3,new A.v(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.u(j,a3,a3,new A.aC(i,i,i,i),a3,a3,D.l),a3,a3,a3,a3,D.ci,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cWV(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.w(a3,A.by(!0,a3,r,a3,a3,D.f2,a3,a3,D.a9,!1),D.h,a3,a3,C.aK0,a3,44,a3,D.DW,a3,a3,a3,a3))}r=w?0:20
p=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmF()?104:140
else l=84
if(o){k=A.a([],q)
if(a2.gcu().b.length!==0)D.c.v(k,A.a([A.d(a2.gcu().b.toUpperCase(),a3,a3,a3,a3,a3,C.e2J,a3,a3,a3),D.a8,A.w(a3,a3,D.h,a3,a3,new A.u(a3,a3,a3,a3,a3,new A.b1(D.a2,D.aE,D.P,A.a([D.o.j(0.35),D.o.j(0.08),D.K],x.W),a3,a3),D.l),a3,1,a3,a3,a3,a3,a3,a3),B0.lL],q))
j=a2.gcu()
i=I.fX(a2.gcu().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.L)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbrQ()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.agK(j.c,i,h+1,g,f,a2.at,a2.gbhH(),a2.CW,a2.gbhX(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bo,A.uz(A.iy(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bAU,a3,a3,a3,a3,a2.gaDj(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.ayX,a3,a3),a3,a3,a3,a3)],q))
k=A.x(k,D.n,a3,D.d,D.e,0,D.j)}else if(a8==="F\xf3rmula"&&a2.gaED()){k=C.amy.h(0,E.b7F(a2.gcu().a))
k.toString
k=new B.aBJ(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.az2(k,a8,j+1,i.d,i.a,a2.gcu().a,a2.gPY(),a3)
k=i}else k=E.eeh(a2.a.c.e,a2.gcu().a)&&C.dT4.k(0,a8)?new B.az5(a2.gcu().a,a8,a2.f+1,a3):new B.a6X(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.P(r,24,p,l),k,a3))
t=A.a1(A.by(!0,a3,s,a2.ok,a3,D.W,t,a3,D.C,!1),1)
s=A.ad(a9,D.al,a6).w.ax?D.a_:D.f1
if(o){r=A.ai(D.f.j(0.15),1)
p=A.r(32)
l=A.a([],q)
if(!a2.gmF()){k=A.a1(a2.afM("grade","Fun\xe7\xf5es",a2.gbel()),1)
j=A.a1(a2.afM("alvo","Praticar",a2.gbeU()),1)
i=A.r(999)
h=$.cH()
D.c.v(l,A.a([k,j,A.a1(A.aG(!1,i,!0,new A.aa(76,58,new A.aL(D.v,a3,D.X,D.h,A.a([A.ba(a3,new A.qe(new B.cWW(a2),A.w(a3,C.aSp,D.h,a3,a3,new A.u(a3,a3,A.ai(D.x,4),a3,A.a([new A.bw(0,D.am,D.o.j(0.45),D.iu,20)],x.V),C.c46,D.ac),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.dAm],q),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbLg(),a3,a3,a3,a3,a3,a3,a3),1)],q))}l.push(A.a1(a2.afM("nota","Anota\xe7\xf5es",a2.gaDj()),1))
k=a2.at||J.bT(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcu().a)
l.push(A.a1(a2.azw("pena","Grifar",a2.gaxh(),k,J.al(a2.Q)+a5.length),1))
p=new A.B(D.DL,new A.bM(D.v,a3,1,new A.b7(D.BS,A.w(a3,A.ck(!0,A.G(l,D.d6,a3,D.d,D.e,0,a3),D.W,!1),D.h,a3,a3,new A.u(D.ni,a3,r,p,D.R7,a3,D.l),a3,a3,C.fgc,a3,D.dS,a3,a3,a3),a3),a3),a3)
r=p}else r=C.dXg
s=A.x(A.a([D.z,u,t,A.AA(D.aU,r,D.u,D.aw,s,a3)],q),D.i,a3,D.d,D.e,0,D.j)
r=D.o.j(0.45)
r=A.ba(a3,A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dXI,D.b8,!0,a3,a3,a3,a3,C.fiH,a3,a3,a3,a3,a3,a3,new B.cWX(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.b8,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.ba(u,new A.qe(new B.cWY(a2),a3,$.cH(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmF()&&a2.p1>=0?188:108
else t=24
p=a2.fx?A.ad(a9,D.fm,a6).w.f.d:0
l=A.ad(a9,D.al,a6).w.ax?D.a_:D.js
if(a2.fx){a6=D.k.K(A.ad(a9,D.Y,a6).w.a.a-32,280,420)
k=A.r(999)
j=A.ai(D.bV.j(0.55),1)
i=a2.fy
h=A.a1(A.d2(a3,D.t,!0,a3,!0,D.u,a3,A.d4(),i,a3,a3,a3,a3,a3,2,C.bCi,D.E,!0,a3,a3,!0,a3,!1,a2.go,D.aT,a3,a3,a3,C.ff9,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gblk(),a3,new B.cWZ(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.ao,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,AN.Vh,!0,D.ah,a3,D.b0,a3,D.kf,a3,a3),1)
if(D.b.p(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.fdG,a3,a3,a3,a3,AO.to,a3,a3,a3)
g=a2.k1.length===0
f=A.bd(a3,a3,a3,a3,C.bwG,a3,C.fmv,g?a3:new B.cX_(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dH)
a6=A.w(a3,A.G(A.a([C.bxt,D.N,h,i,f,A.bd(a3,a3,a3,a3,F.a4u,a3,C.fdu,g?a3:new B.cX0(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dH),A.bd(a3,a3,a3,a3,D.PC,a3,C.fgq,a2.gbuL(),a3,a3,a3,"Fechar busca",D.dH)],q),D.i,a3,D.d,D.e,0,a3),D.h,a3,a3,new A.u(D.x,a3,j,k,Ad.Qi,a3,D.l),a3,a3,C.fmw,a3,C.b6r,a3,a3,a6)}else{a6=D.bV.j(0.55)
a6=A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dX7,D.b8,!0,a3,a3,a3,a3,C.fgS,a3,a3,a3,a3,a3,a3,a2.gbdK(),a3,a3,a3,a3,a3,a3,a3),D.h,D.x,6,a3,a3,new A.hB(0,new A.av(a6,1,D.B,-1)),a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3)}l=A.a([new A.es(a2.k4,new B.cX1(a2),a3,a3,x.eu),A.AA(D.aE,a6,D.u,D.aw,l,a3),D.Z],q)
if(a2.fr){a6=A.r(18)
k=A.ai(D.f.j(0.12),1)
D.c.v(l,A.a([A.w(a3,A.x(A.a([A.bd(a3,a3,a3,a3,C.byL,a3,C.fg5,new B.cWR(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.k.a6(a2.f+1)+"px",a3,a3,a3,a3,a3,Ag.fi,a3,a3,a3),A.bd(a3,a3,a3,a3,C.btb,a3,C.flk,new B.cWS(a2),a3,a3,a3,"Diminuir fonte",a3)],q),D.i,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.u(D.x,a3,k,a6,Ad.Qi,a3,D.l),a3,a3,a3,a3,AP.NH,a3,a3,a3),D.Z],q))}a6=D.o.j(0.5)
l.push(A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dXc,D.b8,!0,a3,a3,a3,a3,C.fkT,a3,a3,a3,a3,a3,a3,new B.cWT(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.b8,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3))
l=A.a([v,s,r,u,A.ba(t+p,A.x(l,D.d6,a3,D.d,D.F,0,D.j),a3,a3,a3,16,a3,a3)],q)
if(a2.at&&o){a6=A.r(22)
v=A.r(22)
u=A.ai(D.aq.j(0.55),1)
t=a2.ax
s=A.an(t?Ay.pj:D.nQ,D.aq,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.G(A.a([s,D.N,A.a1(A.d(t,a3,a3,a3,a3,a3,D.lQ,a3,a3,a3),1),A.bd(a3,a3,a3,a3,AR.Px,a3,a3,a2.gbuN(),a3,a3,a3,"Fechar grifo",a3)],q),D.i,a3,D.d,D.e,0,a3)],q)
if(a2.ay)t.push(C.dnj)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bN,A.d('"'+s+'"',a3,2,D.y,a3,a3,D.hn,a3,a3,a3),a3))
s=A.a([],q)
for(r=C.mL.gc3(C.mL),r=r.gT(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.av(j,i?3:1,D.B,-1)
j=i?C.bz5:a3
s.push(new A.B(D.cP,A.aG(!1,a3,!0,A.w(a3,j,D.h,a3,a3,new A.u(k,a3,new A.bs(a1,a1,a1,a1),a3,a3,a3,D.ac),a3,36,a3,a3,a3,a3,a3,36),D.b8,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cWU(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bJ)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.br0:Ay.pj
s.push(A.bd(a3,a3,a3,a3,A.an(p,r?D.cx:D.aq,a3,a3,a3,a3),a3,a3,a2.gbh_(),a3,a3,a3,q,a3))
if(J.bT(a2.Q))s.push(A.bd(a3,a3,a3,a3,C.a5n,a3,a3,a2.gaxh(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.G(s,D.i,a3,D.d,D.e,0,a3))
l.push(A.ba(104,A.b4(!1,D.H,!0,a6,A.w(a3,A.x(t,D.n,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.u(a3,a3,u,v,a3,a3,D.l),a3,a3,a3,a3,D.a1c,a3,a3,a3),D.h,D.x,12,a3,a3,a3,a3,a3,D.T),a3,a3,12,12,a3,a3))}return new A.bM(D.aU,a3,a3,A.b4(!1,D.H,!0,D.jV,new A.aa(a3,a7.a.b*0.9,new A.aL(D.Q,a3,D.X,D.h,l,a3),a3),D.a1,D.x,0,a3,a3,a3,a3,a3,D.T),a3)},
azw(d,e,f,g,h){var w,v,u=null,t=A.r(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.aaF(d,28,s,u)],r)
if(h>0){w=A.r(999)
v=A.ai(D.x,2)
s.push(A.ba(u,A.w(D.v,A.d(""+h,u,u,u,u,u,C.eam,u,u,u),D.h,u,C.aJy,new A.u(D.c0,u,v,w,u,u,D.l),u,u,C.fgC,u,U.a1Z,u,u,u),u,u,u,-11,-7,u))}return A.aG(!1,t,!0,new A.B(BA.kH,A.x(A.a([new A.aL(D.Q,u,D.X,D.h,s,u),D.ai,A.d(e,u,1,u,u,u,A.ae(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.i,u,D.d,D.F,0,D.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
afM(d,e,f){return this.azw(d,e,f,!1,0)}}
B.asm.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
B.aBJ.prototype={
A(d){var w=this.c
return new Ab.Y6(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.fno)}}
B.ng.prototype={
gdA(){var w,v,u,t=this.e
if(t<=0)return""
w=D.m.ag(t,3600)
v=D.m.ag(D.m.a3(t,3600),60)
u=D.m.a3(t,60)
if(w>0)return""+w+":"+D.b.aV(D.m.q(v),2,"0")+":"+D.b.aV(D.m.q(u),2,"0")
return""+v+":"+D.b.aV(D.m.q(u),2,"0")},
aJ(){var w=this,v=w.f
v=v==null?null:v.ck()
return A.a7(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
B.Rj.prototype={}
B.ahw.prototype={
q(d){return y.l},
$ibG:1}
B.SC.prototype={
J(){return new B.b1W()}}
B.b1W.prototype={
gbZj(){var w,v=B.auQ(this.a.f)
if(v.length!==0)return v
w=B.auQ(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bZi()
var w=this.a
Az.Ak("videoaula_artigo",w.d+":"+w.e,0)},
DU(d){return this.bmL(d)},
bZi(){return this.DU(!1)},
bmL(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$DU=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dJg(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Nx(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$DU)
case 7:q=f
if(r.c==null||!J.E(h,r.r)){w=1
break}r.l(new B.dJh(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
o=A.ak(g)
if(r.c==null||!J.E(h,r.r)){w=1
break}r.l(new B.dJi(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DU,v)},
biz(d){var w,v
Az.Ak("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bo(new B.dJd(d),null,x.H)
A.ag(w,!1).al(v)},
aQR(d,e){var w=null,v=A.r(999),u=A.ai(AE.eF,1)
return A.w(w,A.G(A.a([A.an(d,D.bV,w,w,w,16),D.aY,A.d(e,w,w,w,w,w,C4.Vl,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.l),w,w,w,w,C3.Nc,w,w,w)},
bmp(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gdA().length!==0)m.push(d.gdA())
l=d.f
if(l!=null)m.push(""+A.d9(l))
w=D.c.a5(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.r(20)
u=d.a
t=A.r(20)
s=A.ai(AE.eF,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.i_(r,D.v,720,new B.dJe(),D.b2,!1,n,n,n,n,n,D.cl,n)
q=A.aO(A.w(n,C.bxN,D.h,n,n,D.i9,n,58,n,n,n,n,n,58),n,n,n)
p=A.r(999)
o=x.p
p=A.a([r,C.b_w,q,A.ba(n,A.w(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,Ag.fi,n,n,n),D.h,n,n,new A.u(C.aUi,n,n,p,n,n,D.l),n,n,n,n,F.NL,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.y,n,n,C.axE,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.ez,A.d(w,n,2,D.y,n,n,C.edR,n,n,n)],o))
q.push(D.a8)
q.push(C.dQz)
return A.b5(n,!0,n,A.b4(!1,D.H,!0,v,A.aG(!1,n,!0,A.w(n,A.x(A.a([new Aw.jn(1.7777777777777777,new A.aL(D.Q,n,D.bL,D.u,p,n),n),new A.B(Bw.pd,A.x(q,D.n,n,D.d,D.e,0,D.j),n)],o),D.n,n,D.d,D.e,0,D.j),D.h,n,n,new A.u(n,n,s,t,n,n,D.l),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dJf(this,d),n,n,n,n,n,n,n),D.a1,D.x,0,n,n,n,n,n,D.T),!1,n,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.S,n)},
btK(){var w=null
return new A.B(C.b5X,A.x(A.a([C.buN,D.J,A.d(this.e instanceof B.ahw?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.e5l,D.I,w,w),D.bx,A_.di(Ak.iT,C.fja,D.cL,new B.dJj(this),A.c7(D.o,w,w,w,w,D.f,w,w,C.b8e,w,w,w,w,w))],x.p),D.i,w,D.d,D.e,0,D.j),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=L.dW(d)?64:r,o=L.dW(d)?A.fi(r,new B.dJk(d)):r,n=x.p
p=A.eY(A.a([A.bd(r,r,r,r,Ak.iT,r,r,s.f?r:new B.dJl(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.ere,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.ebB,r,r,r),D.ai,A.d(s.gbZj(),r,r,r,r,r,C.e5B,r,r,r),D.M,C.erc],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.P8:C.bsA
u=A.a([D.a8,A.cG(D.aG,A.a([s.aQR(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aQR(C.bqA,""+q.a.length+" op\xe7\xf5es")],n),D.aW,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.Z,A.d(v,r,r,r,r,r,B8.ayr,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.x(o,D.n,r,D.d,D.e,0,D.j),D.cS],n)
if(s.f)o.push(C.dmY)
else if(s.e!=null)o.push(s.btK())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.bmp(w[t],t)],n)
if(t<w.length-1)v.push(D.J)
D.c.v(o,v)}return A.bB(p,D.L,A.ck(!0,A.aO(new A.b7(D.i8,C6.aGS(A.by(!0,r,o,r,r,C.b78,D.h6,r,D.C,!1),D.o,new B.dJm(s)),r),r,r,r),D.W,!1),r,r,C.fgj)}}
B.Cn.prototype={
J(){return new B.aph(this.$ti.i("aph<Cn.T,Cn.S>"))}}
B.aph.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.ehY(w.$ti.c)
v.e=w
v.Oq()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){if(v.d!=null){v.ayU()
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fJ(D.Mr,w.b,w.c,w.d,w.$ti)}v.Oq()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.e()
return v.pG(d,w)},
m(){this.ayU()
this.a_()},
Oq(){var w,v=this
v.d=v.a.c.hl(new B.cRH(v),new B.cRI(v),new B.cRJ(v))
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fJ(D.uq,w.b,w.c,w.d,w.$ti)},
ayU(){var w=this.d
if(w!=null){w.V(0)
this.d=null}}}
B.afY.prototype={
pG(d,e){return this.e.$2(d,e)}}
B.a7g.prototype={
J(){return new B.aNo(A.ar(x.jx),null,1,!1)},
ke(d){return this.d.$1(d)}}
B.aNo.prototype={
gafL(){var w,v,u=this,t=u.d
if(t===$){w=u.a.c?1:0
v=A.bJ(null,C.a0z,new A.aP(252e3),1,w,u)
u.d!==$&&A.aX()
u.d=v
t=v}return t},
aI(d){var w,v,u=this
u.aS(d)
w=u.gafL()
v=u.a
v.toString
w.e=C.a0z
if(d.c===v.c)return
v=u.c
v.toString
v=A.bN(v,D.al)
v=v==null?null:v.ax
if(v===!0)w.sB(0,u.a.c?1:0)
else if(u.a.c)w.kb(0,0)
else w.dt(0)},
m(){this.gafL().m()
this.b94()},
A(d){var w,v,u,t,s=this,r=null,q=A.aw(d).ax,p=s.a,o=p.c,n=p.x
p=p.e
w=Math.max(48,p*1.2)
v=s.gafL()
u=s.a.f
t=q.rx
if(t==null)t=q.k3
return A.b5(r,!0,r,A.ce(D.bs,A.tQ(A.aO(A.cD(r,r,r,new B.aZr(v,u,t,v),new A.am(p,p)),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.c5m(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,D.S,r)}}
B.aZr.prototype={
ah(d,e){var w,v,u,t,s,r,q,p,o,n=this.b,m=n.x
m===$&&A.e()
w=e.gdv()
n=n.Q
n===$&&A.e()
v=n===D.fn
n=e.a/2
u=w*0.29
u=new B.cMv(e.b/2-w*0.42,w*0.84,w,n-u,n+u,e)
t=v?0:Math.sin(C.bD3.aa(0,m)*3.141592653589793)*w*0.07
d.c.translate(0,t)
s=v?D.ed.aa(0,m):C.bDt.aa(0,m)
if(s<1){n=u.$2(1,1)
$.as()
r=A.aD()
r.b=D.aB
r.c=w*0.075
r.e=D.c5
r.r=this.d.gB(0)
d.b0(n,r)}if(s<=0)return
q=v?1:C.bDs.aa(0,m)
n=Math.max(0.13,s*(v?1:1+Math.sin(C.bD7.aa(0,m)*3.141592653589793)*0.1))
m=q*s
r=u.$2(n,m)
$.as()
p=A.aD()
o=this.c
p.r=o.gB(o)
p.b=D.az
d.b0(r,p)
m=u.$2(n,m)
n=A.aD()
n.r=o.gB(o)
n.b=D.aB
n.e=D.c5
n.c=w*0.075
d.b0(m,n)},
bl(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.as9.prototype={
aT(){var w=this
w.bb()
w.dT()
w.b5$.au(0,w.gdU())},
aj(){var w,v,u,t,s=this
s.b6()
w=s.c
w.toString
s.bT$=Ao.fo(w)
w=s.c
w.toString
v=Ap.fv(w)
if(s.b7$&&!v)for(w=s.b5$,w=A.cc(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b7$=v},
m(){var w=this,v=w.b3$
if(v!=null)v.U(0,w.gdJ())
w.b3$=null
w.a_()}}
B.abn.prototype={
J(){return new B.aTP(A.ar(x.jx),null,1,!1)},
ke(d){return this.d.$1(d)}}
B.aTP.prototype={
gajA(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,H.MY,D.jr,1,v.a.c?1:0,v)
v.d!==$&&A.aX()
v.d=w
u=w}return u},
aI(d){var w,v,u=this
u.aS(d)
w=u.gajA()
v=u.a
v.toString
w.e=H.MY
v=v.c
if(d.c===v)return
if(v){v=u.c
v.toString
AT.os(v,w)}else w.sB(0,0)},
m(){this.gajA().m()
this.baf()},
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=q.y
q=q.e
w=Math.max(48,q*1.2)
v=s.gajA()
u=s.a
t=u.f
u=u.r
return A.b5(r,!0,r,A.ce(D.bs,A.tQ(A.aO(new A.da(A.cD(r,r,r,new B.aSx(v,t,u,C.cM5,v),new A.am(q,q)),r),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.cu4(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,D.S,r)}}
B.aSx.prototype={
ah(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=a4.b.x
a5===$&&A.e()
w=a7.gdv()
v=a6.c
v.translate(a7.a/2,a7.b/2)
u=1-C.bDn.aa(0,a5)
if(u>0){J.bF(v.save())
a6.b2(0,0.6+0.4*u)
t=B.eqS(w)
$.as()
s=A.aD()
s.b=D.aB
s.c=w*0.075
s.e=D.c5
r=a4.d
s.r=r.j(r.a*u).gB(0)
a6.b0(t,s)
v.restore()}if(a5===0)return
q=C.bDk.aa(0,a5)
p=C.bD5.aa(0,a5)
if(p<1){o=w*0.68*q
n=o*(1-p)
$.as()
v=A.aD()
v.b=D.aB
v.c=n
v.r=A.aI(a4.c,a4.e[1],p).gB(0)
a6.aX(D.G,o-n/2,v)}m=C.bD2.aa(0,a5)
if(m>0&&m<1){l=1-C.bDx.aa(0,m)
for(v=a4.e,k=0;k<8;k=i){j=k*3.141592653589793/4-1.5707963267948966
for(i=k+1,t=[new A.d6([0,1.02,0.055,k]),new A.d6([0.24,0.84,0.035,i])],s=t.length,h=0;h<s;++h){r=t[h].a
g=r[0]
f=r[1]
e=r[2]
d=r[3]
r=j+g
a0=w*(0.5+(f-0.5)*m)
a1=Math.cos(r)
r=Math.sin(r)
$.as()
a2=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
a2.r=v[D.m.a3(d,4)].gB(0)
a6.aX(new A.q(a0*a1,a0*r),w*e*l,a2)}}}a3=C.bDu.aa(0,a5)
if(a3>0){a6.b2(0,a3)
a5=B.eqS(w)
$.as()
v=A.aD()
v.r=a4.c.gB(0)
a6.b0(a5,v)}},
bl(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)||d.e!==this.e}}
B.at9.prototype={
aT(){var w=this
w.bb()
w.dT()
w.b5$.au(0,w.gdU())},
aj(){var w,v,u,t,s=this
s.b6()
w=s.c
w.toString
s.bT$=Ao.fo(w)
w=s.c
w.toString
v=Ap.fv(w)
if(s.b7$&&!v)for(w=s.b5$,w=A.cc(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b7$=v},
m(){var w=this,v=w.b3$
if(v!=null)v.U(0,w.gdJ())
w.b3$=null
w.a_()}}
B.csn.prototype={
gCI(){var w,v=this,u=v.go
if(u===$){w=A.aw(v.fr)
v.go!==$&&A.aX()
u=v.go=w.ax}return u},
gi3(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aw(t.fr)
t.id!==$&&A.aX()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCI()
u=v.rx
v=u==null?v.k3:u
v=w.cd(v)
w=v}return w},
gdq(d){return new A.cg(new B.cso(this),x.hR)},
gce(d){return D.K},
gcr(){return D.K},
gwr(){var w=this.gCI(),v=w.rx
w=v==null?w.k3:v
return w},
gwz(){var w=this.gCI(),v=w.rx
w=v==null?w.k3:v
return w},
gf9(){var w=this.gCI(),v=w.to
if(v==null){v=w.L
w=v==null?w.k3:v}else w=v
w=new A.av(w,1,D.B,-1)
return w},
giy(){var w=null,v=this.gCI(),u=v.rx
v=u==null?v.k3:u
return new A.ia(18,w,w,w,w,v,w,w,w)},
gcR(d){return D.dS},
gwX(){var w=this.gi3(),v=w==null?null:w.r
if(v==null)v=14
w=A.bN(this.fr,D.br)
w=w==null?null:w.gbX()
w=A.wm(D.ft,D.cP,A.aH((w==null?D.aM:w).b2(0,v)/14-1,0,1))
w.toString
return w}}
B.aD1.prototype={
A(d){var w=null
A.aw(d)
A.aw(d)
return Bs.aGF(!1,w,D.b8,w,w,w,w,D.h,w,new B.csn(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.fC,w,w,w,0,w,w,w,w),w,Ca.a4N,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.EX.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.EX&&this.a===e.a&&A.fF(this.b,e.b)},
gG(d){return A.aU(this.a,C.c5j.jn(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"PdfDocumentRefKey("+this.a+")"}}
B.rr.prototype={
FP(){return $.e6v().bj(0,this,new B.bCd(this))}}
B.aFC.prototype={
uv(d){var w=0,v=A.m(x.x),u,t=this
var $async$uv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5x(),$async$uv)
case 3:w=4
return A.b($.b8d().LY(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$uv)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uv,v)}}
B.aFB.prototype={
uv(d){var w=0,v=A.m(x.x),u,t=this
var $async$uv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5x(),$async$uv)
case 3:w=4
return A.b($.b8d().aY4(t.c,!0,t.d,!0),$async$uv)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uv,v)}}
B.K_.prototype={
aar(d,e){return this.cbz(0,e)},
mg(d){return this.aar(0,!1)},
cbz(d,e){var w=0,v=A.m(x.ld),u,t=this,s,r
var $async$aar=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.x8()
$.xT()
r.fL(0)
w=3
return A.b(B.aKf(t,new B.bCa(t,e,r),x.ld),$async$aar)
case 3:u=g
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aar,v)},
ai(d,e){this.b.E(0,e)
return new B.bC8(this,e)},
U(d,e){this.b.H(0,e)
this.SQ()},
SQ(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.e6v()
v=u.a
if(w.h(0,v)===u)w.H(0,v)
w=u.c
if(w!=null)w.m()
u.e=u.d=u.c=null
u.r=u.f=0
u.w=null}},
av(){var w,v=this.b,u=A.I(v,A.M(v).c),t=u.length,s=0
for(;s<u.length;u.length===t||(0,A.L)(u),++s){w=u[s]
if(v.k(0,w))w.$0()}},
XS(d,e,f,g){return this.cj2(d,e,!0,g,g.i("0?"))},
cj2(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q=this,p
var $async$XS=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.mg(0)],x.en)
w=6
return A.b(A.e8Z(p,x.z),$async$XS)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a3<0>").b(p)?p:A.dq(p,g),$async$XS)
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
q.SQ()
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$XS,v)},
b2Y(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.m()
w.e=w.d=null;++w.f
w.av()
return!0}}
B.K0.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.K0)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
apc(d){return new B.K0(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.cFK.prototype={}
B.bD0.prototype={
Fc(){var w=0,v=A.m(x.H),u,t=this
var $async$Fc=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aKf(t,new B.bD3(t),x.P),$async$Fc)
case 3:case 1:return A.k(u,v)}})
return A.l($async$Fc,v)},
aY4(d,e,f,g){return this.D0(new B.bD4(d,g),!0,null,f,"file%"+d,g)},
LY(d,e,f,g,h,i,j,k,l){return this.cea(d,!0,f,g,h,i,j,k,!1)},
cea(d,e,f,g,h,i,j,k,a0){var w=0,v=A.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$LY=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.bD5(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Fc(),$async$LY)
case 9:p=A.dRt(new B.bD6(i))
o=b.G
m.a=new B.cFK(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.D0(new B.bD7(m,d,k,h,f,!1),!0,q,g,"uri%"+d.q(0),k),$async$LY)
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
return A.l($async$LY,v)},
D0(d,e,f,g,h,i){return this.bLa(d,!0,f,g,h,i)},
bLa(d,e,f,g,h,i){var w=0,v=A.m(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$D0=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Fc(),$async$D0)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.b0($.bc,s)
p.a=8
w=10
return A.b(p,$async$D0)
case 10:q=k
if(q==null)throw A.y(C.aOJ)
case 8:w=11
return A.b(d.$1(q),$async$D0)
case 11:o=k
p=J.Q(o)
n=A.c8(p.h(o,"errorCode"))
m=n==null?null:D.k.ab(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aW("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.DW(null,null,x.bU)
n=new B.aVI(o,f,s,B.eVh(o))
n.Q=B.ebm(n,x.j.a(p.h(o,"pages")))
n.XN(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.QD()
if(s.c)A.ay(A.aW(y.r))
l=s.b
if((l.c&4)===0)s.x8(p)
if(!l.gnu())A.ay(l.ni())
l.lW(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.k(u,v)}})
return A.l($async$D0,v)}}
B.aVI.prototype={
gTY(){var w="docHandle",v="documentId",u=A.J(x.N,x.z),t=this.b,s=J.Q(t)
u.n(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.n(0,v,s.h(t,v))
return u},
T3(d,e,f){return this.bRJ(d,e,f,f.i("0?"))},
a57(d,e){return this.T3(d,null,e)},
bRJ(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r=this,q,p,o
var $async$T3=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$T3)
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
return A.l($async$T3,v)},
m(){var w=this.e
return w==null?this.e=this.a4_():w},
a4_(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$a4_=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aM(0)
u=2
w=5
return A.b(B.Ab("closeDocument",r.b),$async$a4_)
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
return A.l($async$a4_,v)},
aat(){var w=0,v=A.m(x.fA),u,t=this,s,r
var $async$aat=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a57(new B.cD6(t),x.Y),$async$aat)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bI(x.j.a(J.t(r,"outline")),new B.cD7(),x.eZ)
s=A.I(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aat,v)},
aau(d,e,f){return this.cbH(d,e,f)},
cbG(d,e,f){return this.aau(d,e,f,x.z)},
cbH(d,e,f){var w=0,v=A.m(x.H),u,t=this
var $async$aau=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aKf(t,new B.cDb(t,f,D.fd,e,d),x.P),$async$aau)
case 3:case 1:return A.k(u,v)}})
return A.l($async$aau,v)},
a4F(d,e){return this.bPH(d,e)},
bPH(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$a4F=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.yA(d.slice(0),A.a5(d).c)
w=3
return A.b(B.aKf(t,new B.cD3(t,e,s),x.P),$async$a4F)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a4F,v)},
aNe(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.e()
w=g.length
v=A.a([],x.G)
u=A.J(x.S,x.ni)
t=A.H6(new B.cD4(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.L)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.bCu(p,r)==null)throw A.y(A.d3("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.eO3(p,m)
v.push(l)
k=J.t(t.hK(),p)
if(k==null)k=-1
if(k!==-1)u.n(0,m,new B.acU(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.bCu(n[m-1],r)
i=B.bCu(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.n(0,m,new B.ZC(l,o))}}h.Q=A.fM(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wQ(h,u))}},
XN(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bA(d))return
w=A.a([],x.nS)
for(v=J.dr(d),v=v.gT(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.Q(t)
r=A.bl(s.h(t,"face"))
q=D.k.ab(A.i3(s.h(t,"weight")))
p=A.kM(s.h(t,"italic"))
o=D.k.ab(A.i3(s.h(t,"charset")))
o=$.eBA().h(0,o)
o.toString
w.push(new B.aFE(r,q,p,o,D.k.ab(A.i3(s.h(t,"pitchFamily")))))}this.y.E(0,new B.aFA(w))}}
B.aVK.prototype={
V(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$V=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.I(q,A.M(q).c)
w=7
return A.b(B.Ab("cancelRender",A.a7(["renderIds",q],x.X,x.z)),$async$V)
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
B.MX.prototype={
a87(){return new B.aVK(A.ar(x.S))},
LM(){var w=0,v=A.m(x.cq),u,t=this,s,r,q,p,o
var $async$LM=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a57(new B.cDs(t),x.Y),$async$LM)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.Q(s)
q=J.bI(x.j.a(r.h(s,"charRects")),new B.cDt(t),x.jP)
p=A.I(q,q.$ti.i("at.E"))
o.XN(r.h(s,"missingFonts"))
u=new B.QF(A.bl(r.h(s,"fullText")),p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$LM,v)},
Mh(d,e,f,g,h,i,j,k,l,m,n,o){return this.chc(d,e,f,g,h,i,j,k,l,m,n,o)},
chc(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.m(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mh=A.i(function(b8,b9){if(b8===1){s.push(b9)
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
if(b4==null)a4.a=D.k.ab(e)
if(b1==null)a4.b=D.k.ab(d)
o=(a8&131072)!==0
if((a8&65536)!==0&&!o){e=$.bc.h(0,C.fcc)
a0=e==null?$.eBz():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.ciB(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.E($.bc.h(0,C.dZu),!0)
if(b2==null)a4.e=a2?C.HA:C.Sp
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.T3(new B.cDu(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cDv(),x.kg),$async$Mh)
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
if(!J.E(J.t(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.XN(J.t(j,"missingFonts"))
g=x.go.a(J.t(j,"imageData"))
if(g==null){if(i==null){a4=A.aW("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.acS(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.o8(g,0,null)
d=i
u=new B.acS(f,a4,e,d)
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
return A.l($async$Mh,v)},
ga8B(d){return this.a},
gc5(){return this.c},
gdj(d){return this.d},
gbf(d){return this.e},
gmo(){return this.f},
gja(){return this.r}}
B.acS.prototype={}
B.b4o.prototype={}
B.aaW.prototype={
J(){var w=null,v=x.C
return new B.Ys(new A.ci(w,v),new A.ci(w,v),w,w)}}
B.Ys.prototype={
gfa(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gR0(){var w,v=$.aM.b_$.x.h(0,this.f).gaC()
v.toString
w=x.r.a(v).gO(0)
return this.a.f.Ah(new A.ac(0,0,0+w.a,0+w.b))},
gR3(){var w=$.aM.b_$.x.h(0,this.r).gaC()
w.toString
w=x.r.a(w).gO(0)
return new A.ac(0,0,0+w.a,0+w.b)},
IB(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.G)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.d8(new Float64Array(16))
w.bZ(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wT){switch(a2.a.e.a){case 0:w=B.ec7(a4,D.a9)
break
case 1:w=B.ec7(a4,D.C)
break
case 2:w=B.ec7(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.d8(new Float64Array(16))
u.bZ(a3)
u.dH(v.a,v.b,0,1)
t=B.evy(u,a2.gR3())
if(a2.gR0().gaa5(0))return u
a2.a.toString
w=a2.gR0()
s=a2.CW
r=A.hE()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dH(o/2,m/2,0,1)
r.qa(s)
r.dH(-o/2,-m/2,0,1)
s=new A.dX(new Float64Array(3))
s.ey(p,w,0)
s=r.ld(s)
o=new A.dX(new Float64Array(3))
o.ey(q,w,0)
o=r.ld(o)
w=new A.dX(new Float64Array(3))
w.ey(q,n,0)
w=r.ld(w)
q=new A.dX(new Float64Array(3))
q.ey(p,n,0)
q=r.ld(q)
p=new Float64Array(3)
new A.dX(p).bZ(s)
s=new Float64Array(3)
new A.dX(s).bZ(o)
o=new Float64Array(3)
new A.dX(o).bZ(w)
w=new Float64Array(3)
new A.dX(w).bZ(q)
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
w=new A.dX(new Float64Array(3))
w.ey(k,j,0)
s=new A.dX(new Float64Array(3))
s.ey(i,j,0)
q=new A.dX(new Float64Array(3))
q.ey(i,h,0)
p=new A.dX(new Float64Array(3))
p.ey(k,h,0)
o=new A.dX(new Float64Array(3))
o.bZ(w)
w=new A.dX(new Float64Array(3))
w.bZ(s)
s=new A.dX(new Float64Array(3))
s.bZ(q)
q=new A.dX(new Float64Array(3))
q.bZ(p)
g=new A8.R2(o,w,s,q)
f=B.etz(g,t)
if(f.u(0,D.G))return u
e=B.etO(u)
d=a3.nZ()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.d8(new Float64Array(16))
a0.bZ(a3)
q=new A.dX(new Float64Array(3))
q.ey(w,s,0)
a0.Ni(q)
a1=B.etz(g,B.evy(a0,a2.gR3()))
if(a1.u(0,D.G))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.d8(new Float64Array(16))
w.bZ(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.d8(new Float64Array(16))
q.bZ(a3)
p=new A.dX(new Float64Array(3))
p.ey(w,s,0)
q.Ni(p)
return q},
mG(d){var w,v,u
try{w=this.gfa().a.a8o()
if(J.E(w,0)||!isFinite(w))return d
v=this.gfa().n7(d)
return v}catch(u){if(A.a2(u) instanceof A.od)return d
else throw u}},
aji(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.d8(new Float64Array(16))
w.bZ(d)
return w}if(e<=0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.bZ(d)
return w}o.a.toString
v=o.gfa().a.nZ()
if(v<=0||!isFinite(v)){w=new A.d8(new Float64Array(16))
w.bZ(d)
return w}w=o.gR0()
u=w.c-w.a
w=o.gR0()
t=w.d-w.b
if(u>0&&t>0){w=o.gR3()
s=o.gR3()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aH(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.d8(new Float64Array(16))
w.bZ(d)
return w}w=new A.d8(new Float64Array(16))
w.bZ(d)
w.ko(p,p,p,1)
return w},
bE2(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.bZ(d)
return w}v=this.mG(f)
w=new A.d8(new Float64Array(16))
w.bZ(d)
u=v.a
t=v.b
w.dH(u,t,0,1)
w.qa(-e)
w.dH(-u,-t,0,1)
return w},
a2M(d){var w
A:{w=!0
if(C.aB9===d){w=!1
break A}if(C.Br===d){this.a.toString
break A}if(C.wT===d||d==null){this.a.toString
break A}w=null}return w},
aH0(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.Br
else return C.wT},
bE6(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.U(0,s.gR1())
s.w=null}w=s.Q
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.U(0,s.gR2())
s.x=null}s.as=s.cx=null
u=s.gfa().a.nZ()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mG(w)
v=s.gfa().a
t=new A.d8(new Float64Array(16))
t.bZ(v)
s.ax=t
s.dy=w
s.ch=s.CW},
bE8(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bOW()
w=f.gfa().a.nZ()
v=f.y=a0.c
u=f.mG(v)
t=f.cx
if(t===C.wT)t=f.cx=f.aH0(a0)
else if(t==null){t=f.aH0(a0)
f.cx=t}if(!f.a2M(t)){f.a.dy.$1(a0)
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
if(m>0&&isFinite(m)&&m!==1)f.gfa().sB(0,f.aji(f.gfa().a,m))
l=f.mG(v)
k=f.at
if(k==null)k=l
f.gfa().sB(0,f.IB(f.gfa().a,l.an(0,k)))
j=f.mG(v)
d=f.at
if(d==null||!new A.q(B.Ee(d.a),B.Ee(d.b)).u(0,new A.q(B.Ee(j.a),B.Ee(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.gfa().sB(0,f.bE2(f.gfa().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.f_T(h,u)
g=u.an(0,h)
f.gfa().sB(0,f.IB(f.gfa().a,g))
f.at=f.mG(v)
break}d=f.gfa().a
v=new A.d8(new Float64Array(16))
v.bZ(d)
f.ax=v
f.a.dy.$1(a0)},
bOW(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.gfa().a))return
u.at=u.mG(A.e2(s,t))
w=u.gfa().a
v=new A.d8(new Float64Array(16))
v.bZ(w)
u.ax=v},
bE4(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.U(0,l.gR1())
w=l.x
if(w!=null)w.a.U(0,l.gR2())
w=l.z
w===$&&A.e()
w.sB(0,w.a)
w=l.Q
w===$&&A.e()
w.sB(0,w.a)
w=l.cx
if(!l.a2M(w)){l.as=null
return}switch(w){case C.wT:l.a.toString
w=d.a.a
if(w.gdz()<50){l.as=null
return}v=l.gfa().a.Bb().a
u=v[0]
v=v[1]
t=A.Y8(l.a.cy,u,w.a,0)
s=A.Y8(l.a.cy,v,w.b,0)
r=B.etM(w.gdz(),l.a.cy,0.5)
w=t.gA9()
q=s.gA9()
p=x.e
o=A.ds(D.nc,l.z,null)
l.w=new A.aZ(o,new A.aN(new A.q(u,v),new A.q(w,q),p),p.i("aZ<br.T>"))
l.z.e=A.cL(0,0,D.k.a6(r*1000),0,0)
o.ai(0,l.gR1())
l.z.ca(0)
break
case C.Br:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.gfa().a.nZ()
m=A.Y8(l.a.cy*200,n,w/10,0)
r=B.etM(v,l.a.cy,0.1)
w=m.je(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eLI(u,v.ch,q,w,n)
q=x.b
v=A.ds(D.nc,l.Q,null)
l.x=new A.aZ(v,new A.aN(n,w,q),q.i("aZ<br.T>"))
l.Q.e=A.cL(0,0,D.k.a6(r*1000),0,0)
v.ai(0,l.gR2())
l.Q.ca(0)
break
case C.aB9:case null:case void 0:break}},
bK6(d){if(x.mI.b(d)){if(this.bDg(d))return
$.nD.cI$.asL(0,d,this.gbE9())}else this.aH1(d)},
bDg(d){var w=d.gdN(d)===D.fZ
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.gjf().b===0},
aH1(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.gem(),m=d.gbF(d),l=null
if(x.mI.b(d)){u=d.gdN(d)===D.fZ
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.E(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.zd(t,s==null?t:s,0,o))
u=J.b8s(m,d.gjf())
t=d.gjf()
r=A.K5(d.gee(d),o,t,u)
if(!p.a2M(C.wT)){p.a.dy.$1(A.aHZ(J.VM(m,d.gjf()),new A.q(-r.a,-r.b),1,J.VM(n,d.gjf()),0,0,1,o,1))
p.a.db.$1(new A.tJ(D.jb,0,0))
return}w=p.mG(n)
q=p.mG(J.VM(n,r))
p.gfa().sB(0,p.aIk(p.IB(p.gfa().a,q.an(0,w))))
p.a.dy.$1(A.aHZ(J.VM(m,d.gjf()),new A.q(-r.a,-r.b),1,J.VM(n,r),0,0,1,o,1))
p.a.db.$1(new A.tJ(D.jb,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.gjf().b===0)return
u=d.gjf()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.zd(t,s==null?t:s,0,o))
if(!p.a2M(C.Br)){p.a.dy.$1(A.aHZ(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tJ(D.jb,0,0))
return}p.cx=C.Br
try{w=p.mG(n)
p.gfa().sB(0,p.aji(p.gfa().a,l))
v=p.mG(n)
p.gfa().sB(0,p.aIk(p.IB(p.gfa().a,J.VM(v,w))))
p.a.dy.$1(A.aHZ(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tJ(D.jb,0,0))}finally{p.cx=null}},
bE_(){var w,v,u,t=this,s=t.z
s===$&&A.e()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.U(0,t.gR1())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.gfa().a.Bb().a
w=t.mG(new A.q(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mG(v.aa(0,s.gB(s))).an(0,w)
t.gfa().sB(0,t.IB(t.gfa().a,u))},
bom(){var w=$.aM.b_$.x.h(0,this.f).gaC()
w.toString
return x.r.a(w).gO(0)},
bpn(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gR0().gaa5(0))return C.dOn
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
return B.erB(new A.ac(n,l,m,p?l:w+r))}w=j.bom()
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
return B.erB(new A.ac(n,l,m,u?l:-(d.d*f+o)+r))},
aIk(d){var w,v,u,t,s,r,q,p=B.etO(d),o=d.nZ(),n=this.gR3(),m=this.bpn(this.a.f,!1,o,new A.am(n.c-n.a,n.d-n.b))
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
n=new A.d8(new Float64Array(16))
n.bZ(d)
w=new A.dX(new Float64Array(3))
w.ey(r,q,0)
n.Ni(w)
return n},
bK4(d){this.a.toString},
gc9k(){var w,v=this.z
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
b4R(){var w,v=this,u=v.z
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.U(0,v.gR1())
v.w=null}u=v.Q
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.U(0,v.gR2())
v.x=null}u=v.cy
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
bE0(){var w,v,u,t,s=this,r=s.Q
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.U(0,s.gR2())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.aa(0,r.gB(r))
r=s.gfa().a.nZ()
w=s.y
w===$&&A.e()
u=s.mG(w)
s.gfa().sB(0,s.aji(s.gfa().a,v/r))
t=s.mG(s.y)
s.gfa().sB(0,s.IB(s.gfa().a,t.an(0,u)))},
bE1(){this.l(new B.bsV())},
a2(){var w=this,v=null
w.a7()
w.z=A.bJ(v,v,v,1,v,w)
w.Q=A.bJ(v,v,v,1,v,w)
w.cy=A.bJ(v,D.fd,v,1,v,w)
w.gfa().ai(0,w.gajh())},
aI(d){var w,v,u,t=this
t.aS(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gajh()
t.gfa().U(0,w)
t.e=u
t.gfa().ai(0,w)},
m(){var w=this,v=w.z
v===$&&A.e()
v.m()
v=w.Q
v===$&&A.e()
v.m()
v=w.cy
v===$&&A.e()
v.m()
w.gfa().U(0,w.gajh())
w.a.toString
w.b81()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.gfa().a
v=t.a.y
u=new B.aTs(v,t.f,D.u,!1,w,s,s)
return A.qf(D.ih,A.ce(D.bs,u,D.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbE3(),t.gbE5(),t.gbE7(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.q(0,-0.005)),t.r,s,t.gbK3(),s,s,s,t.gbK5(),s)}}
B.aTs.prototype={
A(d){var w=this,v=null,u=A.JU(D.aN,A.qC(w.w,new A.hr(w.c,w.d),v,v,w.r,!0),v,1/0,1/0,0,0)
return A.kD(u,w.e,v)}}
B.al4.prototype={
P(){return"_GestureType."+this.b}}
B.alz.prototype={
aT(){this.bb()
this.c1()
this.h5()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfY())
w.bY$=null
w.a_()}}
B.aRb.prototype={
aa9(d){return!0},
eB(d,e){return new A.jb(D.Y2,x.cF)},
Z5(d){return!1}}
B.bAZ.prototype={
bcA(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iw(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.akE(w)}this.b!==$&&A.bR()
this.b=u},
arA(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
Lx(d){return this.c.bj(0,d,new B.bB3(this,d))},
cav(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bB2(this,new B.bB1(e,d),w).$1(v)
D.c.er(w)
return w},
ap0(d){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bB0(this,d,w).$1(v)
D.c.er(w)
return w},
aXC(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.e()
if(w!=null)new B.bB6(v,this,new B.bB5(d)).$1(w)
return v.a},
akE(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gM(d)]
for(w=A.bQ(d,1,r,A.a5(d).c),v=w.$ti,w=new A.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jI(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a3o(p,r,r,d)
D.c.bi(d,new B.bB_(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a3o(p,s.akE(D.c.e0(d,0,t)),s.akE(D.c.ft(d,t)),r)}}
B.a3o.prototype={}
B.bB7.prototype={
chJ(d){var w=this,v=w.b
v.a9(0)
v.U3(v,new A.ab(d,new B.bB8(),A.a5(d).i("ab<1,b2<p,h8>>")))
v=w.c
v.cS(v,new B.bB9(w))
v=w.d
v.cS(v,new B.bBa(w))}}
B.vd.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.vd&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.al2.prototype={
J(){return new B.al3(A.a([],x.hV))},
pG(d,e){return this.c.$2(d,e)}}
B.al3.prototype={
m(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u)w[u].m()
this.a_()},
bHi(d){this.d.push(d)
return d},
A(d){return this.a.pG(d,this.gbHh())}}
B.acX.prototype={
J(){return new B.aVM(A.ar(x.ik))},
cds(d,e,f){return this.c.$3(d,e,f)}}
B.aVM.prototype={
A(d){var w=null,v=new A.em(new B.cDD(this),w),u=this.a
return A.uR(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cDE(this),w,w)}}
B.a12.prototype={
bcO(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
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
e.d=s}r=e.e=D.m.hF(w+s-1,s)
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
aXD(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.c_X(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.c_W(t,e)
new B.c_Y(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
ccC(d,e){return this.aXD(d,e,1/0)},
ccD(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.ccC(d,e)
return v==null?0:v}}
B.c_U.prototype={
gD(d){return this.c.length},
aVk(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iG(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iG(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a12(u.length,q)
p.bcO(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iG(w,0).a.f.byteLength)}w.push(new A.aYk(p,t,new A.oN(new ($.HR())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Fh(d){D.c.cS(this.c,new B.c_V(this,d))}}
B.bCP.prototype={
cbl(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.n(0,e,o)
return o}w=q.aDD(e)
w=A.I(w,w.$ti.i("N.E"))
w.$flags=1
v=w
w=e.b.length
if(w>262144)return v
u=p.$ti.i("bn<1>")
for(;;){t=p.a
if(t!==0)t=t>=16||q.d+w>262144
else t=!1
if(!t)break
s=new A.bn(p,u).gT(0)
if(!s.t())A.ay(A.d7())
r=s.gC(0)
q.d=q.d-r.b.length
p.H(0,r)}p.n(0,e,v)
q.d+=w
return v},
caw(d){var w=this.c
w.cS(w,new B.bCQ(this,d))},
aDD(d){return new A.jz(this.btq(d),x.kK)},
btq(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aDD(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.p(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.ZE(q,o,p)
l=w.aue(p)
l=l==null?null:l.f
v=9
return e.b=new A.aY7(m,l==null?C.mR:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Ms.prototype={
J(){return new B.b3D()}}
B.b3D.prototype={
A(d){$.aM.p1$.push(new B.dOt(this,d))
return new A.JS(this.d==null,this.a.c,null)}}
B.aaf.prototype={
acH(d){var w=d.gaC(),v=this.a
v=A.wZ(w.fs(new A.q(v.a,v.b)),w.fs(new A.q(v.c,v.d)))
return v}}
B.acO.prototype={
P(){return"PdfFitMode."+this.b}}
B.bCq.prototype={}
B.bCp.prototype={}
B.ZB.prototype={
gD(d){return this.b-this.a+1},
gcem(){return A.e9f(this.b-this.a+1,new B.bCv(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.ZB&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bC3.prototype={
P(){return"PdfCrossAxisAlignment."+this.b}}
B.aIQ.prototype={
ao(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.C,a4=new B.bOE(a3),a5=new B.bOF(a3),a6=e.c,a7=e.bF7(a0,e.aJt(a0,a1,a4,a5,C.zU,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aJt(a0,a1,a4,a5,C.zU,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gdj(v)
u=b0[w]
t=a0[w]
a6.push(new A.am(v*u,t.gbf(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.L)(a6),++r){q=a6[r]
s=Math.max(s,A.mK(a4.$2(q.a,q.b)))}v=a1.a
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
return new B.ZA(m,a3?new A.am(a6,l):new A.am(l,a6),a8,C.zU,a2)},
bF7(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gdj(t)
s=d[u]
r=t*s.gbf(s)
if(r>v){w=e[u]
v=r}}return w},
aJt(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.dc(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.dc(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.L)(d),++t){s=d[t]
v.push(w/f.$2(s.gdj(s),s.gbf(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.dc(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.L)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gdj(s),s.gbf(s)),q/g.$2(s.gdj(s),s.gbf(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aIQ)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aU(this.a,this.b,this.c,C.zU,C.dw2,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acP.prototype={
b_2(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.hK(d,"bytes",u))
w=!e
if(w&&d>v.acs(f))return u
v.aDM(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aKQ()
return new B.bCf(v,f,d)},
ciI(d,e){return this.b_2(d,e,!1)},
acs(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
chr(){return this.acs(!1)},
ZX(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aDM(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.M(u).c,s=A.cc(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.cc(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.L)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.m()
v.push(o)}n.bIC(v)},
bu1(d){return this.aDM(d,!1)},
bIC(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.L)(d),++s){w=d[s]
try{w.bJy()}catch(r){v=A.a2(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.mp(t,q)}},
aKQ(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
am1(){var w=this
if(w.x||w.y)return
w.x=!0
A.k1(new B.bCe(w))},
m(){this.y=!0
this.eR()}}
B.bCf.prototype={
c2r(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.hK(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aW("Image reservation has already been released"))
this.m()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.acQ(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.ZX(v,h)
w.aKQ()
return v},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.am1()}}
B.acQ.prototype={
acL(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.ZX(t,-v)
t.c=w
t.d=d
s.ZX(t,v)
if(u)s.am1()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.bu1(0)},
cix(d){return this.acL(d,null)},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.ZX(v,-w)
u.am1()},
bJy(){return this.b.$0()}}
B.aFK.prototype={}
B.A1.prototype={
av(){var w,v,u,t,s=this.a
B.exv(s.gmW()?s:null)
s=this.k2
w=A.I(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
avC(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aKZ()
w=t.e
if(w!=null)w.V(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.f0v(v.a,d)
if(w){t.as=h
w=new B.aZV(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aZV(d,!0,f,h,g)
t.y=u
t.e=A.cx(D.jt,new B.cDB(t,u))},
b4K(d,e){return this.avC(d,!0,!0,null,e)},
bjw(d){var w,v=this
v.bm_()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.xq(0,null,P.rA,A.M(v).i("xq<A1.T>"))
v.w=C.QT
v.Q=0
v.as=d.d
v.id.a9(0)
v.ch=v.ay=null
if(B.eVf(d.a)){v.a4P()
return}w=v.f
v.a5C(d,w,!1).bQ(new B.cDw(v,w))},
alC(d,e){var w=this,v=!d
w.aAp(v)
w.r=new B.xq(0,null,P.rA,A.M(w).i("xq<A1.T>"))
w.w=C.QT
w.id.a9(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.av()},
aLp(d){return this.alC(!1,d)},
bQ8(d){return this.alC(d,!0)},
a4P(){return this.alC(!1,!0)},
aAp(d){var w,v=this
if(d){w=v.e
if(w!=null)w.V(0)}v.k1.e5(0)
v.k1=new A.bK(new A.b0($.bc,x.D),x.h);++v.f},
bm_(){return this.aAp(!0)},
a5C(d,e,f){return this.bUU(d,e,!1)},
bUU(d,e,f){var w=0,v=A.m(x.H),u=this,t
var $async$a5C=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmW()?t:null)!=null
t=t.gmW()?t:null
t=t==null?null:t.b_h(new B.cDy(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.dq(t,x.P),$async$a5C)
case 2:return A.k(null,v)}})
return A.l($async$a5C,v)},
aIE(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aLI()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a3(w+v,t)
if(!s[u])return d[u]}return null},
aKZ(){var w,v=this,u=v.a
u=u.gmW()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aLp(!1)
u=v.fy
if(u!=null)u.V(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.ec(u,u.$ti.i("ec<1>")).cZ(new B.cDx(v))}v.fy=u},
aLI(){var w,v,u,t,s=this
if(s.y!=null){s.bQ8(!0)
return}w=s.x
s.a4P()
if(w!=null){v=w.a
u=w.c
t=w.d
s.avC(v,!0,u,w.e,t)}},
aav(d){return this.cbK(d)},
cbK(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q
var $async$aav=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmW()?q:null
s=q==null?null:q.b_h(new B.cDA(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.dq(s,x.Q),$async$aav)
case 3:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aav,v)},
N6(){var w=0,v=A.m(x.S),u,t=this,s
var $async$N6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xG(t.r.gD(0)-1),$async$N6)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xG(s),$async$N6)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$N6,v)},
Gi(){var w=0,v=A.m(x.S),u,t=this,s
var $async$Gi=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xG(0),$async$Gi)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xG(s),$async$Gi)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gi,v)},
Yt(d){var w=0,v=A.m(x.H),u=this
var $async$Yt=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a3H(d),$async$Yt)
case 2:return A.k(null,v)}})
return A.l($async$Yt,v)},
a3H(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a3H=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmW()?l:null
t.ch=d
w=k!=null?3:4
break
case 3:s=d.a
r=d.gzM(0)
q=k.a
p=q.w.Q
p===$&&A.e()
s=s.a-1
o=p[s]
n=q.x.a[s]
s=n.a
p=n.b
w=5
return A.b(B.eVn(q,B.ZD(r,o,new A.am(n.c-s,n.d-p)).nW(0,s,p),D.H,50),$async$a3H)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmW()?l:null
if(s!=null){r=d.a
s.a.amh(r.a)}B.exv(l.gmW()?l:null)
t.av()
case 1:return A.k(u,v)}})
return A.l($async$a3H,v)},
b1b(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aI8(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.ant(u+t.length,u)},
xG(d){return this.b1I(d)},
b1I(d){var w=0,v=A.m(x.S),u,t=this
var $async$xG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.Yt(t.r.h(0,d)),$async$xG)
case 3:u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$xG,v)},
ceo(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.b1b(f.gc5())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmW()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bX(127,C.H8.N()>>>16&255,C.H8.N()>>>8&255,C.H8.N()&255)
w=w.gmW()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bX(127,C.RG.N()>>>16&255,C.RG.N()>>>8&255,C.RG.N()&255)
for(w=j.r.B9(0,h.b,h.a),v=w.$ti,w=new A.b8(w,w.gD(0),v.i("b8<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.ZE(n.c,o.c,m)],l=0;l<1;++l){n=B.ZD(m[l],f,new A.am(r,p))
$.as()
k=new A.cI(D.aH,D.az,D.aQ,D.aS,D.aJ)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.cM(new A.ac(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
ai(d,e){this.k2.push(e)
return new B.cDz(this,e)},
U(d,e){return D.c.H(this.k2,e)}}
B.xq.prototype={
ajf(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.Uc(h,h.length,s,s,t.$ti.i("Uc<1>"))
w=D.m.ag(e+f,2)
if(g<w){v=d==null
u=t.ajf(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.er2(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.er2(u,t.ajf(v?s:d.d,w,f,g,h),t.$ti.c)},
aI8(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ag(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=P.rA
if(t.length!==0){s.c=t
s.d=o}return new A.aY0(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.ay(A.bW("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.aCW(e,w,r,null,null)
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
B9(d,e,f){var w=this,v=w.d,u=e-v,t=f-v
if(u>=0&&t>=u&&t<=w.c.length){v=w.c
A.ic(u,t,v.length,null,null)
return A.bQ(v,u,t,A.a5(v).c)}return w.b5Q(w,e,f)},
gT(d){return new A.oM(this.ajp().a())},
ajp(){return new A.jz(this.bEX(),this.$ti.i("jz<1>"))},
bEX(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$ajp(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("o<Uc<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.w8(q)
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
i6(d,e){var w=this.ajp(),v=w.$ti.i("N.E")
if(e)w=A.I(w,v)
else{w=A.I(w,v)
w.$flags=1
w=w}return w},
by(d){return this.i6(0,!0)},
n(d,e,f){return A.ay(A.bW("Search results are read-only."))}}
B.Uc.prototype={
gjF(d){return this.b}}
B.aZV.prototype={}
B.EZ.prototype={
P(){return"PdfVisibleRenderState."+this.b}}
B.aVW.prototype={
ai(d,e){var w=this
if(w.X$<=0)w.b=w.a.$0()
w.avO(0,e)},
f8(d){var w,v,u=this
if(u.X$<=0)return
w=$.eH
if(w.p4$===D.lJ){if(u.c)return
u.c=!0
w.p1$.push(new B.cFJ(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.av()}}
B.C0.prototype={
gDX(){var w=this.c
return w===$?this.c=new B.aVW(new B.bCR(this),C.Sr,$.az()):w},
aJZ(d){var w=this,v=w.a
if(v!=null)v.gel().U(0,w.gaK_())
w.a=d
if(d!=null)d.gel().ai(0,w.gaK_())
w.gDX().f8(0)},
bMq(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u)w[u].$0()},
gmW(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.e()}}return w!=null},
b_h(d,e){return this.a.a.c.FP().XS(d,null,!0,e)},
ai(d,e){return this.b.push(e)},
U(d,e){return D.c.H(this.b,e)},
v8(d){var w=this.a
w.toString
return B.Hc(w,null,D.H,d)},
b_z(){var w=this.a
w.toString
return B.erf(w,D.H,!1,null)},
b_y(){var w=this.a
w.toString
return B.ere(w,D.H,!1,null)},
ad9(d,e,f){return this.cjq(d,e,f)},
cjq(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$ad9=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.f0(D.G).an(0,e).fA(0,f)
q=q.d
t=q.a
t.toString
t=B.cDK(t,e)
t.toString
q=q.a
q.toString
s=B.MY(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cDP(r,new A.q(t+p.a,q+p.b),f,d),$async$ad9)
case 2:return A.k(null,v)}})
return A.l($async$ad9,v)}}
B.cDe.prototype={
a7G(d){var w=this.x.H(0,d)
if(w!=null)w.m()
w=this.y.H(0,d)
if(w!=null)w.m()},
aoK(){var w,v,u,t
for(w=this.x,v=new A.ff(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}for(v=this.y,u=new A.ff(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.V(0)}w.a9(0)
v.a9(0)},
gase(){var w,v,u=this,t=u.d
t=A.cs(new A.bn(t,A.M(t).i("bn<1>")),x.S)
w=u.f
t.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=u.w
t.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=u.x
v=A.M(w).i("bu<1,2>")
t.v(0,new A.eU(new A.X(new A.bu(w,v),new B.cDh(),v.i("X<N.E>")),new B.cDi(),v.i("eU<N.E,p>")))
v=u.y
w=A.M(v).i("bu<1,2>")
t.v(0,new A.eU(new A.X(new A.bu(v,w),new B.cDj(),w.i("X<N.E>")),new B.cDk(),w.i("eU<N.E,p>")))
return t},
c_I(d,e){J.b9(this.f.bj(0,d,new B.cDf()),e)},
c15(d,e,f){var w=this.r
if(w.W(0,d))return!1
w.n(0,d,new A.aXZ(f,e))
return!0},
AH(){var w,v,u,t,s=this
s.Uu()
for(w=s.d,v=new A.ff(w,w.r,w.e);v.t();)v.d.V(0)
w.a9(0)
for(w=s.w,v=new A.ff(w,w.r,w.e);v.t();){u=v.d
u.a.V(0)
u.b.V(0)}w.a9(0)
for(w=s.c,v=new A.ff(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
for(w=s.e,v=new A.ff(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
s.aoK()},
aZ2(d){return this.aL8(new B.cDl(d))},
aL8(d){var w,v,u,t,s=this,r=s.c,q=A.cs(new A.bn(r,A.M(r).i("bn<1>")),x.S),p=s.e
q.v(0,new A.bn(p,A.M(p).i("bn<1>")))
w=s.d
q.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=s.f
q.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=s.w
q.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=s.x
q.v(0,new A.bn(w,A.M(w).i("bn<1>")))
w=s.y
q.v(0,new A.bn(w,A.M(w).i("bn<1>")))
for(q=A.cc(q,q.r,A.M(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.Uv(v)
u=r.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}u=p.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}s.a7G(v)}},
aSr(d){var w=this.w.H(0,d)
if(w!=null){w.a.V(0)
w.b.V(0)}},
aSs(d,e){var w,v,u=this,t=u.d.H(0,d)
if(t!=null)t.V(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.m()
t=u.y.h(0,d)
if(t!=null)t.m()}u.aSr(d)
w=u.f.H(0,d)
if(w!=null){for(t=J.cW(w),v=t.gT(w);v.t();)v.gC(v).V(0)
t.a9(w)}},
Uv(d){return this.aSs(d,!0)},
Uu(){var w,v,u,t=this
t.a=!1
w=t.gase()
w=A.I(w,A.M(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.L)(w),++u)t.Uv(w[u])
t.f.a9(0)},
chI(d){var w,v,u,t=this
t.Uu()
t.aoK()
t.aL8(new B.cDq(t,d,new B.cDr()))
w=t.c
w=A.I(new A.bp(w,A.M(w).i("bp<2>")),x.m)
v=t.e
D.c.v(w,new A.bp(v,A.M(v).i("bp<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aXm(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.H(0,d)
if(w!=null)w.m()
v=s.e.H(0,d)
if(v!=null)v.m()
s.a7G(d)
return}v=new B.cDg(A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gmo().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a7G(d)},
cgU(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.bi(d,new B.cDm(g))
w=new B.cDp()
v=this.c
u=this.e
t=new A.bp(v,A.M(v).i("bp<2>")).c4(0,0,new B.cDn(w))+new A.bp(u,A.M(u).i("bp<2>")).c4(0,0,new B.cDo(w))
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.L)(d),++r){q=d[r]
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
B.rU.prototype={}
B.aoh.prototype={
gaqR(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
cgq(d){var w=this.b
if(w!=null)w.V(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cx(A.cL(0,0,w===1?250:1000,0,0),d)},
m(){var w=this.b
return w==null?null:w.V(0)}}
B.aVL.prototype={}
B.a4D.prototype={
P(){return"_VisiblePageImageKind."+this.b}}
B.Uh.prototype={}
B.cCO.prototype={}
B.qM.prototype={
m(){var w=this.c
if(w!=null)w.m()
this.a.m()}}
B.MW.prototype={}
B.cds.prototype={
aSM(){var w=this.b
this.b=null
if(w!=null)w.e5(0)},
c26(){var w,v,u
for(w=this.d,v=new A.ff(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}w.a9(0)}}
B.bCg.prototype={}
B.cDd.prototype={
aW1(d){return new A.jz(this.c9F(d),x.mr)},
c9F(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aW1(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.M(q).i("bp<2>")
q=A.I(new A.bp(q,p),p.i("N.E"))
p=A.a5(q).i("e0<1>")
q=new A.e0(q,p)
q=new A.b8(q,q.gD(0),p.i("b8<at.E>"))
p=p.i("at.E")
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
B.aVJ.prototype={
dP(d){return this.f!==d.f}}
B.a2q.prototype={
ah(d,e){return this.b.$2(d,e)},
bl(d){return!0},
Lr(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.c79.prototype={
gajK(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bB7(new B.c7a(this),A.J(w,x.jy),A.J(w,x.jM),A.J(w,x.ll))}return v},
chs(){var w,v=this
v.c=D.a4
v.e=v.d=null
w=v.gajK()
w.b.a9(0)
w.c.a9(0)
w.d.a9(0)}}
B.aVV.prototype={
sB(d,e){this.cn(0,B.A2(this.ax,e,null,!1))},
av(){if(this.ay){this.ch=!0
return}this.aea()},
aZF(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.J8(new B.cFI(w),x.P)}}
B.a4o.prototype={
P(){return"_TextSelectionPart."+this.b}}
B.a43.prototype={
P(){return"_SelectedTextVisitResult."+this.b}}
B.K2.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.K2))return!1
return this.a.u(0,e.a)&&this.b===e.b},
auH(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
auG(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
q(d){return C.fcf.q(0)+"(text: "+this.a.q(0)+", index: "+this.b+")"}}
B.nO.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.nO))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aU(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.hn(w.b)^A.hn(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.aFL.prototype={
P(){return"PdfTextSelectionAnchorType."+this.b}}
B.ZA.prototype={
gaUm(){return this.e},
gavA(){var w,v=this,u=v.r
if(u===$){w=v.blF()
v.r!==$&&A.aX()
v.r=w
u=w}return u},
blF(){var w,v,u,t,s,r=this.gaUm()===D.C,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.ZB(D.c.gam(q).a,u+1)
v=v.jI(t)
continue}s=u+1
q.push(new B.ZB(s,s))
v=t}return q},
gb4B(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gavA(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.L)(v),++s)w.push(v[s].gcem().e3(0,new B.bCr(r),t).i5(0,new B.bCs()))
r.w!==$&&A.aX()
r.w=w
q=w}return q},
b4C(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gavA()
v=w.length-1
for(u=0;u<=v;){t=D.m.ig(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.ZA))return!1
return A.fF(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fF(null,null)},
gG(d){var w=this,v=A.e7(w.a)
return A.aU(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aFG.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFG&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.hn(this.a)^D.k.gG(w.a)^D.k.gG(w.b))>>>0}}
B.ZF.prototype={
J(){var w=null,v=x.S
return new B.amR(new B.cds(A.ar(v),A.J(v,x.eb)),new A.ci(w,x.at),C.c62,B.erb(),B.erb(),A.DW(w,w,x.md),new B.c_U(A.a([],x.m0)),new B.bCP(new A.rj(x.fO)),A.J(v,x.hh),A.ar(x.ez),D.a_,C.l7,C.l7,C.aou,D.G,D.W,new B.cDd(A.J(x.K,x.m8)),D.G,C.l7,w,w)}}
B.amR.prototype={
gel(){var w,v,u=this,t=u.e
if(t===$){w=A.hE()
v=$.az()
u.e!==$&&A.aX()
t=u.e=new B.aVV(u,w,v)}return t},
gajL(){var w=this.k2
return w===$?this.k2=B.emz(9007199254740991):w},
gkO(){var w=this.a.f.y1
return w==null?this.gajL():w},
gHs(){var w=this.ok
return w===$?this.ok=new B.c79(this,D.a4):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gkO().a
v.gkO().ai(0,B.cEn(v))
$.ze.gtG().ai(0,v.gaJe())
w=$.erl+1
$.erl=w
v.pZ!==$&&A.bR()
v.pZ=w
B.a5x()
w=A.bJ(u,D.H,u,1,u,v)
v.f!==$&&A.bR()
v.f=w
v.TW(u)
v.bYf()
v.aQu()
v.bYW()
v.alg()},
gakD(){this.a.toString
return 4294967295},
aI(d){var w,v,u,t=this
t.aS(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gajL():u
w.U(0,B.cEn(t))
t.k3=t.gkO().a
t.k4=!1
t.gkO().ai(0,B.cEn(t))
t.id.AH()
t.k1.AH()}t.a.toString
t.TW(d)
w=t.a
if(!J.E(w.f.X,v.X))t.aQu()
t.a.toString
w=t.d
if(w!=null)w.gDX().f8(0)},
bYf(){var w,v=this,u=v.a4
if(u!=null)u.a=null
v.a.toString
u=new B.cEr()
v.a4=u
w=v.d
if(w!=null)u.a=w},
aQu(){var w,v=this,u=v.bp
if(u!=null)u.a=null
u=v.a.f.X
if(u==null)u=C.dwJ
u=new B.bCV(u.a,0.1,!0,null,u.d)
v.bp=u
w=v.d
if(w!=null)u.a=w},
bYW(){this.a.toString
this.bc=new B.bCX()},
TW(d){return this.c_3(d)},
c_3(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$TW=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.E(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.E(r.ch,o.ch))if(J.E(r.CW,o.CW))if(C.tU.u(0,C.tU))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bH===o.bH){o=J.E(r.X,o.X)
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
o=s?null:C.vR
if(C.vR!==o){t.id.AH()
t.k1.AH()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.FP()
o.b.H(0,t.gaku())
o.SQ()}p=t.a.c
w=6
return A.b(B.a5x(),$async$TW)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.FP()
o.ai(0,t.gaku())
o.mg(0)
case 4:t.a3L()
case 1:return A.k(u,v)}})
return A.l($async$TW,v)},
a3L(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a3L=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=t.a.c.FP().c
m=t.w
if(m!=null&&n===m){if(!J.E(t.ix,t.a.c.b)){t.ix=t.a.c.b
m=t.d
if(m!=null)m.gDX().f8(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.E(t.ix,t.a.c.b))if(t.w!=null){m=x.l6.a($.bc.h(0,$.eDv()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.HC(n,m)}else q=null
t.aOC(!1,n)
t.ay=q
p=t.a.c.FP()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cED())
t.aIO()
if(p.d!=null)t.J1(!1)
w=1
break}t.w=o
t.ix=t.a.c.b
m=B.emC(o)
t.p4=m
t.R8=new B.bCx(m,A.ar(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aJZ(t)
t.gel().ai(0,t.gaJ8())
m=o.y
t.dy=new A.ec(m,m.$ti.i("ec<1>")).cZ(t.gbJl())
m=t.a4
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bp
if(m!=null){r=t.d
r.toString
m.a=r}t.bY5()
if(t.c!=null)t.l(new B.cEE())
t.aIO()
t.vI()
case 1:return A.k(u,v)}})
return A.l($async$a3L,v)},
aOC(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.V(0)
t.dy=null
t.boA()
w=t.ry
if(w!=null)w.V(0)
t.ry=null
t.bOD()
if(d){w=t.id
w.Uu()
v=t.k1
v.Uu()
w.AH()
v.AH()}else t.bPG(e)
t.eO=null
t.gHs().chs()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aLj(w.b,D.Tl)
w.b=A.ar(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a9(0)
w.d=0
w=t.p2
D.c.a9(w.c)
w.d=0
t.rx.a9(0)
if(d){t.xr=null
t.y1.a9(0)}else B.cF9(t,!1)
w=t.CW
w.c.a9(0)
w.c26()
w.aSM()
w.a=!1
t.S=t.ax=t.ay=null
t.ch=!1
t.gel().U(0,t.gaJ8())
w=t.d
if(w!=null)w.aJZ(null)
t.w=null},
bVF(d){return this.aOC(d,null)},
bPG(d){var w,v,u,t=this
t.k1.AH()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.E(t.ix,t.a.c.b)){v=d.Q
v===$&&A.e()
v=v.length
u=w.Q
u===$&&A.e()
u=v!==u.length
v=u}if(v){t.id.AH()
return}t.id.chI(d)},
vI(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vI=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.cEz(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.e()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aM.gVv(),$async$vI)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.dq(o,x.H),$async$vI)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.HC(i,o)
o=x.fT
m=o.i("X<N.E>")
l=A.I(new A.X(new A.X(A.a([n-1,n,n+1],x.t),new B.cEv(i),o),new B.cEw(i),m),m.i("N.E"))
q=l
w=J.al(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.bCb(i,q),$async$vI)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a2(g)
A.HJ().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.hh(r.a.f.cI.a,null,x.z),$async$vI)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.x8()
$.xT()
j.fL(0)
o=r.ay
if(o==null)o=r.a.r
n=r.HC(i,o)
w=15
return A.b(i.cbG(r.w,new B.cEx(h,j),n),$async$vI)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.e()
w=D.c.cH(h,new B.cEy())?16:17
break
case 16:w=18
return A.b(r.J1(!0),$async$vI)
case 18:case 17:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vI,v)},
aIO(){if(this.a.f.k4!=null)A.J8(new B.cEC(this),x.H)},
m(){var w,v=this
v.gkO().U(0,B.cEn(v))
$.ze.gtG().U(0,v.gaJe())
$.dRg.H(0,v)
w=v.a.c.FP()
w.b.H(0,v.gaku())
w.SQ()
v.bVF(!0)
w=v.gajL()
w.y=!0
w.eR()
w=v.bW
if(w!=null){w.x.eF$.H(0,w)
w.Zr()}w=v.a4
if(w!=null)w.a=null
w=v.bp
if(w!=null)w.a=null
w=v.f
w===$&&A.e()
w.m()
w=v.gel()
w.a4$=$.az()
w.X$=0
v.baw()},
bKl(){return B.ke(this,!1)},
bJU(){var w=this
B.ebx(w)
if(w.d5)B.erd(w)
w.a.toString
B.ke(w,!1)},
bY5(){this.a.toString
return},
boA(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.V(0)}this.fx=this.fr=null},
bJm(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wQ){for(w=d.y1,w=A.cc(w,w.r,A.M(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.e()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a9(v.c)
v.d=0
d.id.aZ2(t)
d.k1.aZ2(t)}v=d.z=!0
for(s=a0.b,r=A.M(s),q=new A.bu(s,r.i("bu<1,2>")).gT(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.Uv(k)
n.Uv(k)
j=l.b
i=j instanceof B.ZC&&!j.b
m.aXm(k,i?j.a:null)
n.aXm(k,i?j.a:null)
h=d.gHs()
g=h.gajK()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gc5())===k){h.d=h.e=null
h.c=D.a4}h=d.p4
if(h!=null)h.Fh(k)
p.Fh(k)
o.caw(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bn(s,r.i("bn<1>")).aO(0,new B.cEF(f,e)):v)B.cF9(d,!1)}B.ke(d,!1)}else if(a0 instanceof B.QD)d.J1(!0)},
J1(d){return this.bIB(d)},
bIB(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$J1=A.i(function(e,f){if(e===1)return A.j(f,v)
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
case 3:w=!t.aHh()&&!t.gaGY()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bK(new A.b0($.bc,x.D),x.h):m).a,$async$J1)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaGY())l.a=!1
case 4:A.J8(new B.cEB(l,t,q,p,o.b),x.P)
case 1:return A.k(u,v)}})
return A.l($async$J1,v)},
aHh(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.HC(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaGY(){var w,v=this,u=v.w,t=!0
if(B.eVP(v))if(u!=null){t=u.Q
t===$&&A.e()
t=t.length===0}if(t)return!1
t=v.ay
w=v.HC(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.e()
if(!t[w-1].gja()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
aBI(){var w=this.CW
if(w.b==null||!this.aHh())return
w.aSM()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.FP(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.aB
if(u==null)u=B.faI()
return A.w(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.af
w=w==null?s:w.$3(d,r.r,r.w)
return A.w(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.w(s,new B.acX(B.eVy(t),new B.cF_(t),C.C4,new B.afY(new B.cF0(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
blD(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.X
if(B.e8n(m))return D.G
w=n.x
w.toString
v=B.C_(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.eU!=null)n.a.toString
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
return new A.q(p,o)},
ag0(d,e,f){var w,v=this.as
v.toString
this.axN(v,d.a[0],e)
w=this.blD(d,f)
if(w.u(0,D.G))return d
v=new A.d8(new Float64Array(16))
v.bZ(d)
v.dH(-w.a,-w.b,0,1)
return v},
ag_(d,e){return this.ag0(d,null,e)},
bYg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bxP()
u=k.as
if(u==null)u=D.ay
t=k.x
s=k.at
s===$&&A.e()
r=new B.acZ(u,t,s.a,s.c,s.d)
if(k.ch){u=k.gel().a
s=k.as
s.toString
q=B.C_(u,s,0)}else q=D.cC
p=k.as
u=J.E(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bPF()
if(k.cQ!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.e()
t.aR(0)
k.cQ=null}k.alg()
k.go=k.bc.au6(k.at)
t=k.at
s=k.gel()
k.ZW(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.acZ(d,t,m.a,m.c,m.d)
m=new B.cEJ(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aZF(new B.cEK(k,d))
A.J8(new B.cEL(k,w,m),x.P)}else if(n&&u)s.aZF(new B.cEM(k,r,l,q,v))
else if(n||o)A.J8(new B.cEN(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.amh(v)},
aAH(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
amM(){var w=this.fy,v=w.gaG()
if((v==null?null:v.gc9k())===!0){w=w.gaG()
if(w!=null)w.b4R()}},
bQm(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a2(s)
A.HJ().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.HC(u,w)},
HC(d,e){var w=d.Q
w===$&&A.e()
w=w.length
return w===0?e:D.m.K(e,1,w)},
bwG(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bIP(new A.q(t,s),e,q)
if(p!=null)return p.a}}return null},
bD0(d,e,f){var w,v,u,t,s=null,r=this.w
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
return new B.aFG(u,B.bAG(f.an(0,new A.q(r,t)),u,new A.am(v.c-r,v.d-t)))}else return s},
bIP(d,e,f){var w,v,u,t,s=1/this.gel().a.a[0]
for(w=d,v=D.G,u=0;u<500;++u){t=this.bD0(e,f,w)
if(t!=null)return new A.aXN(t,v)
v=new A.q(v.a+s,v.b+0)
w=new A.q(w.a+s,w.b+0)}return null},
akO(){var w=this,v=w.bd
if(v!=null)v.V(0)
w.bd=null
w.bS=!0
v=w.cI
if(v!=null)v.V(0)
w.a.toString
w.d5=!1},
bOD(){var w,v,u=this
B.aVT(u)
B.amS(u,!1)
w=u.f
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null)w.aR(0)
u.cQ=null
w=u.bd
if(w!=null)w.V(0)
u.bd=null
u.bS=!1
w=u.cI
if(w!=null)w.V(0)
u.cI=null
u.d5=!1
w=u.h7
if(w!=null)w.V(0)
u.h7=null
w=u.a9d
if(w!=null)w.V(0)
u.a9d=null},
amL(){var w=this,v=w.bd
if(v!=null)v.V(0)
if(w.c==null)return
w.bd=A.cx(D.cR,new B.cEI(w))},
amh(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.J8(new B.cEH(w),x.H)}},
blE(d,e,f){var w,v,u,t,s,r,q,p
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
bxP(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
if(a5.x==null||a5.as==null)return null
a5.a.toString
w=a5.gel().a
v=a5.as
v.toString
u=B.C_(w,v,0)
t=a5.x
v=t.b
w=v.a
v=v.b
s=w>v
r=a5.Q
q=A.J(x.S,x.i)
for(p=a5.y.cav(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.L)(p),++m){l=p[m]
k=a5.blE(n[l],u,s)
if(k>0)q.n(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bu<1,2>")
i=o.i("eU<N.E,p>")
h=A.I(new A.eU(new A.X(new A.bu(q,o),new B.cEs(),o.i("X<N.E>")),new B.cEt(),i),i.i("N.E"))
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
return D.m.K(D.k.dl(d*n.length)+1,1,n.length)}if(j!=null){a0=q.h(0,j)
if((a0==null?0:a0)>=1){if(D.c.k(h,1)&&j!==1)return 1
if(D.c.k(h,n.length)&&j!==n.length)return n.length
return j}a1=new A.bn(q,p.i("bn<1>")).gM(0)
for(w=new A.bu(q,o).gT(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.bu(q,o).i5(0,new B.cEu()).a},
bEJ(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bPF(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.e()
v=r.as
if(v==null)v=D.ay
u=w.c.ao(new B.bCp(p,v,!1))
r.z=!1
p=r.x
p=p==null?q:p.b
w=u.b
v=!1
if(J.E(p,w)){p=r.x
t=p==null
s=t?q:p.c
if(s===u.c){s=t?q:p.d
if(s===u.d){p=t?q:p.e
if(p===u.e){p=r.y
p=(p==null?q:p.arA(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.bAZ(A.fM(p,v),A.J(v,x.f4))
v.bcA(p)
r.y=v
r.eI=null
r.eV=!1
r.Q=r.bEJ(p,w.a>w.b)
return!0},
alg(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.S
w=s.bp
w.toString
v=s.as
if(v==null)v=D.ay
u=s.x
t=B.erg(s)
s.a.toString
s.at=w.c1u(null,u,t,r,v)},
aEg(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gM(w)
return w}},
axN(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.e8n(D.W)){n.X=D.W
return}w=D.W.aWi(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aNY(s,q)
o=n.aNZ(r,q)
n.X=D.W.ak(0,new A.P(p.a,o.a,p.b,o.b))},
ZW(d,e){return this.axN(d,e,null)},
aNY(d,e){var w
A:{if(C.dwr===e||C.aoq===e||C.dwv===e||C.aoo===e){w=0
break A}if(C.dwt===e||C.aor===e||C.dwx===e||C.aop===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
aNZ(d,e){var w
A:{if(C.So===e||C.aoq===e||C.dwu===e||C.aor===e){w=0
break A}if(C.Hz===e||C.aoo===e||C.dws===e||C.aop===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
bkE(d){var w,v,u=this,t=d.gaC(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.eri(u)
u.a.toString
for(s=J.af(u.y.Lx(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.e()
if(B.aVQ(u,v,t)!=null)u.a.toString}s=A.I(r,x.l9)
D.c.v(s,q)
return s},
bkF(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gaC()
A.eK(b1,C.fch,x.kz)
w=x.p
v=A.a([],w)
u=a8.gel().a
t=a8.as
t.toString
s=B.C_(u,t,0)
for(u=J.af(a8.y.Lx(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.e()
n=o[q]
m=B.aVQ(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.amQ(a8,n.gc5(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.af(r.cbl(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.ZD(d.a,n,new A.am(h,f))
a1=B.aVQ(a8,new A.ac(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc5()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bWv(d.b)
l.push(A.bEG(new A.uQ(a9,new A.ks(new A.oC(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.yL(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.i_,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ac(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc5()
o=n.gc5()
j=n.gc5()
v.push(A.bEG(new A.ks(new A.oC(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.yL(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aL(D.Q,a9,D.bL,D.u,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bWv(d){var w
A:{if(C.HB===d){w=D.dY
break A}if(C.mR===d||C.zV===d||C.HC===d){w=D.bC
break A}w=null}return w},
aJd(){var w,v=this
B.ebw(v,!0,!0)
w=v.ry
if(w!=null)w.V(0)
v.ry=A.cx(D.cR,new B.cEG(v))},
aEZ(){var w=this.cY
if(w==null||w.e==null)return null
return A.aBA(w,!0,!1)},
a3Z(){var w=this.aEZ()
if(w!=null)w.h1()},
a3Y(d,e,f){var w=this
w.bO=e
if(w.br!==f){w.br=f
B.ke(w,!1)}},
bL0(d){var w,v,u=B.a3t(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.auG(0,u)&&u.auG(0,v)}else w=!1
if(w)return C.aos
return C.aot}return C.aou},
a2m(d,e){var w,v,u,t=this
if(t.bAx(d,e))return
w=B.MY(t,d)
w.toString
v=t.bL0(w)
t.a3Z()
t.a.toString
switch(e.a){case 0:B.cF9(t,!0)
break
case 2:u=v===C.aot
if(u)t.gWn()
if(u)t.YE(w,t.br)
else B.ert(t,w,v)
break
case 3:B.ert(t,w,v)
break}},
bAx(d,e){var w,v,u,t,s
for(w=new A.oM(this.bz.aW1(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.cjZ(new B.bCg(e,new A.q(v-t.a,u-t.b))))return!0}return!1},
bGN(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Ge(n.b,m.b)
if(s===d)return new B.qk(v,u.b,v.c.length)
if(q===d)return new B.qk(r,0,t.b+1)
if(s<d&&d<q){p=B.amQ(o,d,!0,new B.cEA(o))
if(p==null)return null
return new B.qk(p,0,p.b.length)}return null},
a6q(d,e,f){return this.bZv(d,e,f)},
bZv(a0,a1,a2){var w=0,v=A.m(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a6q=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.BA
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.cEO(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.cEQ(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Ge(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Ge(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.BA
r=[1]
w=4
break}w=12
return A.b(B.aVR(q,k,!0,null),$async$a6q)
case 12:j=a4
if(!l.$0()){u=C.BA
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Ge(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Ge(0,o.b))
case 7:if(!l.$0()){u=C.BA
r=[1]
w=4
break}i=n?C.aBw:C.fwj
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
return A.l($async$a6q,v)},
Ym(){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m
var $async$Ym=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.ebw(t,!0,!0)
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
return A.b(t.a6q(s,r,new B.cF1(o)),$async$Ym)
case 3:n=e
if(n===C.BA){u=""
w=1
break}m=D.c.hz(o)
if(n===C.aBw&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aY2(s,r,m)
u=m
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Ym,v)},
gWn(){this.a.toString
return!0},
Go(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Go=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.e()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.e()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aVR(t,r,!1,null),$async$Go)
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
return A.b(B.aVR(t,r,!1,null),$async$Go)
case 10:q=e
if(q==null||q.b.length===0){w=9
break}p=q
w=8
break
case 9:--r
w=7
break
case 8:if(s!=null&&p!=null){m=D.c.gM(s.c).gbt()
o=t.w.Q
o===$&&A.e()
n=s.a-1
t.x1=B.a3t(t,B.emD(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbt()
o=t.w.Q
o===$&&A.e()
m=p.a-1
t.x2=B.a3t(t,B.emD(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.bo=t.ac=t.af=null
t.aA=C.l7
t.aH=!0
B.MZ(t,!0)
case 1:return A.k(u,v)}})
return A.l($async$Go,v)},
YE(d,e){return this.b2w(d,e)},
b2w(d,a0){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$YE=A.i(function(a1,a2){if(a1===1)return A.j(a2,v)
for(;;)switch(w){case 0:t=u.y.ap0(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aVR(u,o+1,!1,null),$async$YE)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.e()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.bAG(new A.q(r+-l,q+-j),k,new A.am(i,h))
f=A.PU(m.d,new B.cF2(g))
if(f==null){w=3
break}t=f.b
h=B.ZD(f.d,k,new A.am(i,h))
e=new A.ac(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.K2(m,t)
u.x2=new B.K2(m,t+f.c-1)
t=m.aue(t)
t=t==null?null:t.f
if(t==null)t=C.mR
u.ac=new B.nO(e,t,C.vS,m,u.x1.b)
s=u.x2.b
u.af=new B.nO(e,t,C.Sq,m,s)
t=u.gel().a.a
s=t[12]
r=t[0]
u.y2=new A.q(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.L)(t),++p
w=2
break
case 4:u.aB=C.l7
u.aA=C.i4
u.aH=!1
u.b4=a0
u.bo=null
u.aU=!0
u.aJd()
B.ke(u,!1)
return A.k(null,v)}})
return A.l($async$YE,v)},
PI(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$PI=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.Ym(),$async$PI)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$PI,v)},
a7T(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$a7T=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.PI(),$async$a7T)
case 3:q=e
if(q&&t.c!=null&&J.E(s,t.x1)&&J.E(r,t.x2))B.cF9(t,!0)
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a7T,v)},
aXM(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gaC())
if(w==null)return null
v=B.cDK(this,B.ebp(this,e))
if(v==null)return null
return w.fs(v)},
ccO(d,e){var w=d.gaC()
return B.MY(this,A.e2(w.bV(0,null),e))}}
B.atq.prototype={
aT(){this.bb()
this.c1()
this.h5()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfY())
w.bY$=null
w.a_()}}
B.bCS.prototype={}
B.bCT.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.E(e.ch,t.ch))if(J.E(e.CW,t.CW))if(C.tU.u(0,C.tU))if(e.k1===t.k1)if(J.E(e.k4,t.k4))if(J.E(e.ok,t.ok))if(J.E(e.R8,t.R8))if(J.E(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bH===t.bH)if(J.E(e.af,t.af))if(J.E(e.aB,t.aB)){v=e.aH
u=t.aH
if(v==null?u==null:v===u)if(C.C4.u(0,C.C4))if(e.cI.u(0,t.cI))w=J.E(e.X,t.X)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aS(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cB.gG(d2)
u=A.hn(d1.f)
t=D.cB.gG(d2)
s=A.hn(C.vR)
r=D.cB.gG(d2)
q=A.hn(C.So)
p=D.cB.gG(d2)
o=A.hn(C.Hz)
n=D.k.gG(d1.at)
m=D.cB.gG(d2)
l=J.aS(d1.ch)
k=J.aS(d1.CW)
j=C.tU.gG(0)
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
a4=J.aS(d1.k4)
a5=J.aS(d1.ok)
a6=D.cB.gG(d2)
a7=D.cB.gG(d2)
a8=D.cB.gG(d2)
a9=D.cB.gG(d2)
b0=J.aS(d1.R8)
b1=J.aS(d1.RG)
b2=D.k.gG(d1.rx)
b3=D.m.gG(1)
b4=D.m.gG(d1.x2)
b5=D.k.gG(d1.y2)
b6=D.k.gG(d1.bH)
b7=D.cB.gG(d2)
b8=D.cB.gG(d2)
b9=D.cB.gG(d2)
c0=J.aS(d1.af)
c1=J.aS(d1.aB)
c2=D.cB.gG(d2)
c3=J.aS(d1.aH)
c4=D.cB.gG(d2)
c5=D.cB.gG(d2)
c6=D.cB.gG(d2)
c7=D.cB.gG(d2)
c8=D.cB.gG(d2)
c9=C.C4.gG(0)
d0=d1.cI.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cB.gG(d2)^D.cB.gG(d2)^A.hn(A.aB(C.aOK))^J.aS(d1.X)^A.hn(A.aB(C.aOL)))>>>0}}
B.acW.prototype={}
B.QH.prototype={
P(){return"PdfViewerPart."+this.b}}
B.QI.prototype={
P(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.C1.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.C1},
gG(d){var w=null
return D.cB.gG(w)^D.m.gG(72)^D.cB.gG(w)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(262144)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(1e5)}}
B.rs.prototype={
P(){return"PdfPageAnchor."+this.b}}
B.acY.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cB.gG(null)^D.cB.gG(null)}}
B.ZG.prototype={
P(){return"PdfViewerGeneralTapType."+this.b}}
B.aFM.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.aFM){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.bCU.prototype={}
B.aFN.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFN},
gG(d){return A.hn(A.aB(this))}}
B.cEr.prototype={
cev(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmW())return
w=s.a.gel().a
v=new A.d8(new Float64Array(16))
v.bZ(w)
v.dH(e.a,e.b,0,1)
w=s.a
w.toString
w=B.A2(w,v,null,!0)
u=s.a.gel()
t=s.a
t.toString
u.cn(0,B.A2(u.ax,B.A2(t,w,null,!0),null,!1))},
b_x(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmW())return
w=u.a.gel().a.a[0]
v=D.k.K(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.ad9(D.a_,f,v)}}
B.bCW.prototype={}
B.acZ.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.acZ&&v.a.u(0,e.a)&&J.E(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.ad_.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.ad_)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aU(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.bCV.prototype={
c1u(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.dwc||w===C.dwb)t=e.gaUm()===D.C?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b4C(g)
r=s>=0?e.gb4B()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zU:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.bCS(Math.min(A.mK(o),m),m,t,p)},
aXV(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.fdQ(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.f7q(e,w))return
if(w!=null&&d!=null){t=e.a.bwG(d,w,a5)
s=t==null?f:t.a.gc5()
if(s==null)s=d
u=s-1
r=w.a[u]
q=a3.b.a[u]
u=r.a
p=r.b
o=new A.q(a5.a,a5.b).an(0,new A.q(u,p))
n=q.a
m=q.b
l=e.a
l.toString
B.cDJ(l,new A.q(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.a_,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.gel().a.a
p=u[12]
u=u[0]
n=e.a.gel().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dX(l)
j.ey(p/u,m/n,0)
i=A.hE()
i.dH(l[0],l[1],l[2],1)
i.ko(k,k,k,1)
u=new Float64Array(3)
p=new A.dX(u)
p.bZ(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.p_(1/k).a
i.dH(p[0],p[1],p[2],1)
p=e.a.gel().a
h=i.LQ(p)
g=e.a.ag_(h,a3.a)
e.a.amM()
u=e.a.gel()
p=e.a
p.toString
u.cn(0,B.A2(u.ax,B.A2(p,g,f,!0),f,!1))}else{u=u.gel().a
g=e.a.ag_(u,a3.a)
e.a.amM()
u=e.a.gel()
p=e.a
p.toString
u.cn(0,B.A2(u.ax,B.A2(p,g,f,!0),f,!1))}}}
B.bCY.prototype={}
B.aFO.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFO},
gG(d){return A.hn(A.aB(this))}}
B.bCX.prototype={
au6(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
if(u!=null&&!(Math.abs(u-t)<0.01))if(u<t){v.push(u)
w=t}else{v.push(t)
w=u}else w=t
if(w<0.0078125){v.push(1)
return v}while(w<r){v.push(w)
w*=2}if(!(Math.abs(w-r)<0.01))v.push(r)
w=D.c.gM(v)
while(w>s){w/=2
D.c.ew(v,0,w)}if(!(Math.abs(w-s)<0.01))D.c.ew(v,0,s)
return v}}
B.bD_.prototype={
atp(){throw A.y(A.f8("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Fc(){return this.atp()},
aY4(d,e,f,g){return this.atp()},
LY(d,e,f,g,h,i,j,k,l){return this.atp()}}
B.bRN.prototype={
qi(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
q(d){return this.a}}
B.acN.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e7(v.a)
v.b!==$&&A.aX()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.acN)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
ciB(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bC5(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.aFz.prototype={
q(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.q(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aFz&&e.a===w.a&&e.b===w.b&&B.avw(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.hn(this.b)^A.hn(this.c))>>>0}}
B.qj.prototype={
P(){return"PdfDestCommand."+this.b},
gbJ(d){return this.c}}
B.tB.prototype={}
B.QD.prototype={$iyQ:1}
B.wQ.prototype={$iyQ:1}
B.aFA.prototype={$iyQ:1}
B.aFD.prototype={
q(d){return"PdfException: No password supplied by PasswordProvider."},
$ibG:1}
B.aFI.prototype={}
B.aFE.prototype={
q(d){var w=this,v=w.d.q(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a5(t,",")+"])"}}
B.ou.prototype={
P(){return"PdfFontCharset."+this.b},
q(d){return this.b+"("+this.c+")"}}
B.QE.prototype={}
B.yR.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.yR&&e.a===w.a&&J.E(e.b,w.b)&&B.avw(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aS(this.b)^A.hn(this.c))>>>0}}
B.h8.prototype={}
B.bCt.prototype={}
B.QG.prototype={
P(){return"PdfPageRotation."+this.b}}
B.bC2.prototype={
P(){return"PdfAnnotationRenderingMode."+this.b}}
B.EY.prototype={}
B.acT.prototype={
P(){return"PdfPageRenderPriority."+this.b}}
B.K1.prototype={
a87(){return this.a.a87()},
ga8B(d){var w=this.a
return w.ga8B(w)},
gmo(){return this.a.gmo()},
gdj(d){var w=this.a
return w.gdj(w)},
gbf(d){var w=this.a
return w.gbf(w)},
gja(){return this.a.gja()},
LM(){return this.a.LM()},
Mh(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Mh(d,e,f,g,h,i,j,k,l,m,n,o)},
$ih8:1,
$ie9O:1,
gc5(){return this.b}}
B.yS.prototype={}
B.acU.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.acU&&e.b===this.b},
q(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
glH(d){return this.a}}
B.ZC.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.ZC&&e.b===this.b},
q(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
glH(d){return this.a}}
B.aFH.prototype={
gD(d){return this.c.a},
h2(d,e){var w,v,u=this,t=new A.W(!1,!1)
if(!u.w.u(0,t)){u.a9(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.n(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eB(d,e){var w,v,u,t,s,r,q=this,p=q.h2(0,e.gc5())
if(p!=null)return A.dm(p,x.a)
w=q.d
v=w.h(0,e.gc5())
if(v!=null)return v
u=q.w
t=A.eq()
s=x.a
t.sfd(A.e8Y(new B.bCC(e),s).cO(new B.bCD(q,e,t,u),new B.bCE(q,e,t),s))
s=e.gc5()
r=t.bs()
w.n(0,s,r)
return r},
Fh(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.emB(v)
w.d.H(0,d)},
p(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.ay(A.aW("No elements"))
v.Fh(w.a)}},
aLj(d,e){var w,v,u,t,s,r,q=this
for(w=d.gT(d),v=q.e,u=!1;w.t();){t=w.gC(w)
if(e.k(0,t))continue
s=v.h(0,t)
s.toString
if(s===1){v.H(0,t)
u=!0}else v.n(0,t,s-1)}for(w=e.gT(e);w.t();){t=w.gC(w)
if(d.k(0,t))continue
r=v.h(0,t)
if(r==null)r=0
v.n(0,t,r+1)
if(r===0)u=!0}if(!u)return
w=q.f
w.a9(0)
v=q.c
t=A.M(v).i("bn<1>")
w.v(0,new A.X(new A.bn(v,t),new B.bCz(q),t.i("X<N.E>")))
q.p(0)},
aSE(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.I(w,A.M(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.L)(w),++u)t.Fh(w[u])
w=t.d
w.cS(w,new B.bCA(t))
return}t.c.a9(0)
t.f.a9(0)
t.d.a9(0)
t.r=0},
a9(d){return this.aSE(0,!1)},
bIT(d,e){var w={},v=e.Q
v===$&&A.e()
w.a=v.length
v=e.y
new A.ec(v,v.$ti.i("ec<1>")).Fs(new B.bCy(w,this),this.gzO(this))}}
B.bCx.prototype={
ciQ(d){var w,v=this.a
if(v==null)return
w=d.dn(0)
v.aLj(this.b,w)
this.b=w}}
B.aFJ.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFJ&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.yT.prototype={
aU4(d){var w=new A.rP(new Float64Array(2))
w.avl(d.a-this.a,d.b-this.b)
return w},
q(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.yT&&e.a===this.a&&e.b===this.b},
gG(d){return D.k.gG(this.a)^D.k.gG(this.b)},
at4(d,e,f){var w=this,v=(f.gmo().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.yT(w.b,u-w.a)
case 2:return new B.yT(u-w.a,t-w.b)
case 3:return new B.yT(t-w.b,w.a)}},
chV(d,e){var w=this,v=(e.gmo().a&1)===1,u=v?e.gbf(e):e.gdj(e),t=v?e.gdj(e):e.gbf(e)
switch(d&3){case 0:return w
case 1:return new B.yT(u-w.b,w.a)
case 2:return new B.yT(u-w.a,t-w.b)
case 3:return new B.yT(w.b,t-w.a)}}}
B.jr.prototype={
gbt(){var w=this
return new B.yT((w.a+w.c)/2,(w.b+w.d)/2)},
aSX(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c6N(d){var w,v,u=this,t=d.a,s=d.b
if(u.aSX(t,s,0))return 0
w=D.k.K(t,u.a,u.c)-t
v=D.k.K(s,u.d,u.b)-s
return w*w+v*v},
at4(d,e,f){var w=this,v=(f.gmo().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.jr(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.jr(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.jr(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.jr&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.k.gG(w.a)^D.k.gG(w.b)^D.k.gG(w.c)^D.k.gG(w.d)},
q(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.QF.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.QF&&e.a===this.a&&B.avw(e.b,this.b)},
gG(d){return A.aU(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.kr.prototype={
MR(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.al(r.d.a)
w=r.d
v=B.f9E(w,A.e14(B.feV(),x.mq),new B.bCF(),new B.rt(r,d,0,C.dwC,C.adP,C.HC))
u=w.a
t=J.Q(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cW(u,v).b)return v-1
return v},
aue(d){var w=this.MR(d)
if(w<0||w>=J.al(this.d.a))return null
return J.oT(this.d.a,w)},
a6Y(d,e,f){return this.c02(0,e,!0)},
c02(d,e,f){var $async$a6Y=A.i(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.hg(e,p)
n=new A.b0f(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.iH(A.vG(new B.qk(q,l,k)),$async$a6Y,v)
case 5:w=3
break
case 4:case 1:return A.iH(null,0,v)
case 2:return A.iH(s.at(-1),1,v)}})
var w=0,v=A.b67($async$a6Y,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.b6l(v)},
Ge(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.jt("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.qk(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.kr&&e.a===w.a&&e.b===w.b&&B.avw(e.c,w.c)&&B.avw(e.d,w.d)},
gG(d){var w=this
return A.aU(w.a,w.b,w.c.length,J.al(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lY.prototype={
P(){return"PdfTextDirection."+this.b}}
B.rt.prototype={
gd9(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.avw(e.e,w.e)&&e.gd9(0)===w.gd9(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd9(0))},
gD(d){return this.c}}
B.qk.prototype={
gzM(d){return B.ZE(this.a.c,this.c,this.b)},
gaV4(){var w=this.a,v=w.MR(this.b)
if(v<0||v>=J.al(w.d.a))return null
return J.oT(w.d.a,v)},
gaX4(){var w=this.a,v=w.MR(this.c-1)
if(v<0||v>=J.al(w.d.a))return null
return J.oT(w.d.a,v)},
aUx(){return new A.jz(this.c7f(),x.be)},
c7f(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aUx(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.MR(m)
k=w.c
j=n.MR(k-1)
n=n.d.a,s=J.cW(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cW(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.acV(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.qk&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.acV.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.acV&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.bCZ.prototype={}
B.ahl.prototype={
sD(d,e){A.ay(A.bW("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
n(d,e,f){return A.ay(A.bW("Cannot modify an unmodifiable list"))},
gT(d){var w=this.a,v=this.b,u=v+this.c
A.ic(v,u,w.length,null,null)
w=A.bQ(w,v,u,A.a5(w).c)
return new A.b8(w,w.gD(0),w.$ti.i("b8<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kG)","a3<~>()","C(h8)","~(a3o)","bv(aaf)","C(QB)","LX(A)","~(yQ)","a3<@>()","~(c)","~(yX)","a3<AE>()","O(A,h8,C0,O)","yR(@)","~(n6)","C(ng)","C(bg)","~(K<yR>,p)","K<kG>(p,p,p,p)","~(tB?)","~(rr,C)","MC(A,p,p?)","cS(A,T,dx?,rr)","ii(A)","a3<~>(K<+fim,inicio,linha,trecho(p,p,p,c)>)","~(p,p,p,c)","S1(A)","SC(A)","Sx(A)","a0F(A)","a0J(A)","~(yY)","p(kG,kG)","C(Jc)","~(Jc)","c(kG)","ng()","p(b2<p,ng>,b2<p,ng>)","a3<IC?>()","a3<K<ng>>(oX)","SD(A)","EX(rr)","K_()","a3<K0?>()","a3<QE?>()","~(yZ)","~(yW)","S<h8,p>()","MX(@)","jr(@)","~(zd)","~(Fl)","~(tJ)","Py(A,cb<O>,cb<O>)","p(kG)","b2<p,h8>(h8)","C(p,+autoDetect,links,page(C,K<emA>,h8))","C(p,er0)","Rr(A,hP(hP))","hP(hP)","C(+index,pageNumber,text(a12,p,CU<kr>))","C(kr,K<+bounds,direction,text(jr,lY,c)>)","~(wd,ac,h8)","a3<bv>(tB)","Lw()","a3<kr?>(tB)","EZ()","C(b2<p,rU<O>>)","p(b2<p,rU<O>>)","C(b2<p,rU<vd>>)","p(b2<p,rU<vd>>)","K<EY>()","C(qM?,h8)","C(qM)","p(p,qM)","fW(fW,MW)","0^(0^)<T?>","~(ZA)","p(b2<p,qM>,b2<p,qM>)","p(+page,rect,scale(h8,ac,O),+page,rect,scale(h8,ac,O))","C(+page,rect,scale(h8,ac,O))","a3<kr?>()","C(vd)","h?(q?,q?,QH)","q?(am?,ac,ac?,nO?,q{margin:O,marginOnBottom:O?,marginOnTop:O?})","Sl()","C(nO,C0,C1)","h?(A,nO,QI)","ac(nO,C1,q)","h(A,nO,C1,h,am,q,q)","h?(A,acW)","C(p,p,tB?)","~(wQ)","~(qk)","C(rt)","C(qj)","qj()","C(yQ)","yS(yQ)","~(h8?)","~(yS)","~({keepPinned:C})","a3<kr>()","kr(kr)","C(p,a3<kr>)","p(p,rt)","p(rt,rt)","lY(rP)","lY(p,p)","~(p,p,lY,jr{isNewLine:C,isSpace:C})","p(p,p,lY,jr)","K<+dir,end,start(lY,p,p)>(p,p)","Sk()","c(c)","h(A,T,dx?,rr)","C(acY,aq,C)"])
B.bgx.prototype={
$1(d){return x.f.b(d)?A.bP(d,x.N,x.z):D.bK},
$S:540}
B.bgA.prototype={
$1(d){return d.c.length!==0||J.bT(d.a)},
$S:1197}
B.bgB.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1198}
B.bgz.prototype={
$1(d){return J.al(d)===this.a.length},
$S:176}
B.dXA.prototype={
$0(){var w=0,v=A.m(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.y8("artigo_estudo_conteudo/"+k+"/"+j),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.e7U(A.bP(p,x.N,x.z))
if(o.gnU()){$.ecf.n(0,q.c,o)
B.auq(k,j)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.auq(k,j),$async$$0)
case 8:n=e
j=n
k=j==null?B.ee7(k,q.d):j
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
k=B.ee7(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.esC.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+39}
B.cFL.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.bN(d,D.br)
k=k==null?l:k.gbX()
w=(k==null?D.aM:k).b2(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
o=new A.ao(20,20)
n=new A.av(D.f.j(0.09),1,D.B,-1)
u.push(A.w(l,G.jL(p,l,l,new A.v(!0,K.kz,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.u(D.x,l,new A.bs(n,n,n,n),new A.aC(o,o,o,o),l,l,D.l),l,l,l,l,D.e5,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.x(t,D.as,l,D.d,D.e,0,D.j)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.L)(u),++q)t.push(new A.aa(k,l,u[q],l))
return A.cG(D.aG,t,D.aW,l,12,12)},
$S:541}
B.bsu.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.k.K(t*0.74,220,360),r=this.a,q=r.gQX(),p=x.O,o=this.b
if(o.length===0){r=r.gQX()
r=A.aO(A.x(A.a([F.a4H,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.ebR,D.I,u,u)],x.p),D.i,u,D.d,D.F,0,D.j),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gQX()
w=new E.ahY(new A.op(o,D.cT,D.v,D.m.K(D.k.a6(t*2),480,1080),D.jx,"Cena que representa o exemplo do "+r.gaM2(),u,F.YQ,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.uj.j(0.88)
w=A.r(999)
v=x.p
return new A.aa(u,s,new A.aL(D.Q,u,D.bL,D.u,A.a([new A.ft(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b6b,r,u),A.ba(u,new E.r6(A.w(u,A.G(A.a([new E.a_9(A.an(BB.mr,D.f,u,u,u,15),u),new A.aa(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ae(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.V,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.i,u,D.d,D.F,0,u),D.h,u,u,new A.u(o,u,u,w,u,u,D.l),u,u,u,u,AG.fs,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:184}
B.dPs.prototype={
$1(d){return d.a.length!==0},
$S:z+17}
B.dYC.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("artigo_estudo_conteudo").ar(0,"artigo_numero, grifo_pronto").a8("lei_slug",this.a).a8("ativo",!0).bh(0,"artigo_numero",!0).cP(d,e).aw(0,D.bc)},
$S:109}
B.bu9.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dVy.prototype={
$1(d){var w=null,v=x.p,u=A.G(A.a([C.bbn,A.bd(w,w,w,w,B3.ev,w,C.fiM,new B.dVx(d),w,w,w,"Fechar",w)],v),D.i,w,D.d,D.e,0,w),t=this.a,s=t.b,r=A.cG(D.aG,A.a([B.b6i(B.c0y(s),B.agU(s)),B.b6i("Import\xe2ncia "+B.e99(t.c).toLowerCase(),D.f)],v),D.aW,w,7,7),q=B.agU(s).j(0.18),p=A.r(16)
s=A.ai(B.agU(s).j(0.55),1)
return A.ck(!0,A.dp(new A.B(C.b8f,A.x(A.a([u,r,D.a8,A.w(w,A.d(t.a,w,w,w,w,w,C.edH,w,w,w),D.h,w,w,new A.u(q,w,s,p,w,w,D.l),w,w,w,w,D.hw,w,w,1/0),D.a8,A.d(t.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a8,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ae(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.F,0,D.j),w),w,D.E,w,w,w,w,!1,D.C),D.W,!1)},
$S:59}
B.dVx.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cqF.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.bN(d,D.br)
p=p==null?q:p.gbX()
w=(p==null?D.aM:p).b2(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.as,q,D.d,D.e,0,D.j)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.L)(u),++r)v.push(new A.aa(p,q,u[r],q))
return A.cG(D.aG,v,D.aW,q,12,12)},
$S:541}
B.ce8.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,10*(1-e))),null,e)},
$S:90}
B.c97.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.bN(d,D.br)
w=w==null?r:w.gbX()
v=(w==null?D.aM:w).b2(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.alG(u,w.e,w.f,w.r,r)
s=new B.alG(u,w.w,w.x,w.y,r)
if(v)return A.x(A.a([t,C.dmE,s],x.p),D.as,r,D.d,D.e,0,D.j)
return A.G(A.a([A.a1(t,1),C.dof,A.a1(s,1)],x.p),D.n,r,D.d,D.e,0,r)},
$S:134}
B.cqL.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.bN(d,D.br)
o=o==null?p:o.gbX()
w=(o==null?D.aM:o).b2(0,1)>1.3
if(e.b<560||w){o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],o)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.as,p,D.d,D.e,0,D.j)}o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=A.a([],o)
if(t>0)s.push(D.z)
r=u[t]
q=t+1
q=q<u.length?u[q]:D.ba
s.push(A.G(A.a([new A.aR(1,D.O,r,p),D.U,new A.aR(1,D.O,q,p)],o),D.n,p,D.d,D.e,0,p))
D.c.v(v,s)}return A.x(v,D.i,p,D.d,D.e,0,D.j)},
$S:130}
B.ce9.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,10*(1-e))),null,e)},
$S:90}
B.dF7.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dF8.prototype={
$2(d,e){var w=x.e
return new A.dI(e,!1,A.hj(d,new A.aZ(e,new A.aN(C.dlj,D.G,w),w.i("aZ<br.T>")),null,!0),null)},
$S:71}
B.dF6.prototype={
$0(){var w=this.a
return w.l(new B.dF5(w,this.b))},
$S:0}
B.dF5.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cMs.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.a1(C.ehr,s?4:1)],r)
if(s)D.c.v(q,A.a([Ai.tc,C.baI],r))
q=A.a([A.G(q,D.i,t,D.d,D.e,0,t),D.Z],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aTY(u,w[v],s,t),D.z],r))}return A.x(q,D.i,t,D.d,D.e,0,D.j)},
$S:130}
B.dWx.prototype={
$1(d){return D.b.p(d)},
$S:6}
B.dWy.prototype={
$1(d){return d.length!==0},
$S:1}
B.dWz.prototype={
$1(d){return!R.evd(d)},
$S:1}
B.bqQ.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:302}
B.bqR.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.d0P.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.b2(w,"",x.gc)},
$S:1205}
B.bqS.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.p(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:21}
B.dVE.prototype={
$3(d,e,f){return new B.Py(this.a,null)},
$C:"$3",
$R:3,
$S:z+54}
B.dVF.prototype={
$4(d,e,f,g){var w=x.e
return A.hj(g,new A.aZ(A.ds(D.aw,e,null),new A.aN(D.kX,D.G,w),w.i("aZ<br.T>")),null,!0)},
$S:110}
B.cqe.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cqf.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cqj.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cqk.prototype={
$0(){var w=this.a
return w.l(new B.cqi(w,this.b))},
$S:0}
B.cqi.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cql.prototype={
$0(){var w=this.a
return w.l(new B.cqh(w,this.b))},
$S:0}
B.cqh.prototype={
$0(){var w=this.a,v=w.gJW(),u=A.a5(v).i("X<1>")
v=A.I(new A.X(v,new B.cqg(this.b),u),u.i("N.E"))
return w.r=v},
$S:0}
B.cqg.prototype={
$1(d){return d!==this.a},
$S:1}
B.cqm.prototype={
$0(){var w=this.a
return w.a2Z(w.e.a.a)},
$S:0}
B.cqn.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cqo.prototype={
$0(){return this.a.a2Z(this.b)},
$S:0}
B.cqp.prototype={
$0(){var w=this.a.gaDi()
A.ag(this.b,!1).aK(new B.aet(C.WE,w))
return null},
$S:0}
B.cqq.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cqr.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.p(v).length!==0)w.a2Z(v)
w=w.gaDi()
A.ag(this.b,!1).aK(new B.aet(C.aC2,w))},
$S:0}
B.e2c.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kG(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+19}
B.e2a.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dTO(w[v])
t=D.b.cc(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.anL([w[t+i-1]+1,s,v,v])}}r=B.dTO(D.c.a5(w," "))
q=D.b.cc(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.K(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.anL([D.m.K(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1206}
B.e2b.prototype={
$1(d){return d.length!==0},
$S:1}
B.e6_.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:543}
B.e5C.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:543}
B.e5D.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.e5E.prototype={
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
return A.ae(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1208}
B.e5F.prototype={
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
$S:z+55}
B.e1L.prototype={
$2(d,e){return d+e},
$S:43}
B.dLd.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dLe.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dL3.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcq()
w.y=v.gbF(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.dL4.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dL6.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.dL7.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.dL5(w))},
$S:0}
B.dL5.prototype={
$0(){return this.a.as=-1},
$S:0}
B.dL2.prototype={
$2(d,e){return D.aY},
$S:11}
B.dL1.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.r(999),r=v.b,q=r.a.w?u:new B.dL0(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.r(999),n=A.ai(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aG(!1,s,!0,A.i6(D.v,A.d(m.b,u,u,u,u,u,A.ae(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),D.h,u,D.ce,new A.u(p,u,n,o,u,u,D.l),Z.dR,u,u,u,u,D.nI,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:267}
B.dL0.prototype={
$0(){var w=this.b
return this.a.a2O(w,this.c[w].a)},
$S:0}
B.dLj.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.c5a(D.bU.j(0.2),Aj.ne,v.c-1,D.bF)
w=v.d
if(w>=0&&d!==w)return v.b.cd(D.f.j(0.48))
return v.b},
$S:1209}
B.dLi.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bE(s,s,s,s,s,s,s,s,s,C.UE,t.d),A.bE(s,s,s,s,s,s,s,s,s,A.ae(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.I(new A.X(w,new B.dLf(q),A.a5(w).i("X<1>")),x.dm)
v=t.r
D.c.v(w,new A.X(v,new B.dLg(q),A.a5(v).i("X<1>")))
v=t.a.a.at
D.c.v(w,new A.X(v,new B.dLh(q),A.a5(v).i("X<1>")))
D.c.v(n,B.efx(o.a,D.bV,w))
u=A.bE(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fng:s
return A.eP(u,p,s,s,r.$1(q),s)},
$S:1210}
B.dLf.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLg.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLh.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLc.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.qf(D.ii,w.r,v,v,new B.dL9(u),v,v,v,v,new B.dLa(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:544}
B.dL9.prototype={
$1(d){var w=this.a
w.b=d.gem()
w.a=new A.aF(Date.now(),0,!1)},
$S:68}
B.dLa.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.gem().an(0,d).gdz()>14)return
if(D.m.ag(new A.aF(Date.now(),0,!1).c6(a0).a,1000)>450)return
e=g.c
w=B.a5H(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bE(f,f,f,f,f,f,f,f,f,C.UE,v),C.awu],s))
v=g.b
u=v.a.r
s=g.f
q=A.a5(u).i("X<1>")
u=A.I(new A.X(u,new B.dL8(s),q),q.i("N.E"))
D.c.v(r,B.efx(e,D.bV,u))
e=A.bE(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a0(x.in).w
u=A.bN(u,D.br)
u=u==null?f:u.gbX()
p=A.lc(f,D.c4,f,f,f,e,D.ah,r,f,u==null?D.aM:u,D.bD)
p.Fn(g.w.b)
e=w.length
o=D.m.K(p.fK(a1.gem()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dLb()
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
$S:124}
B.dL8.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLb.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.cFT.prototype={
$4(d,e,f,g){return this.a.b8(A.d1(new A.ac(d,e,d+f,e+g),D.SK),this.b)},
$S:1212}
B.bbP.prototype={
$1(d){return d.gnU()},
$S:z+6}
B.dSt.prototype={
$1(d){return d.gnU()},
$S:z+6}
B.dSu.prototype={
$1(d){return d.gnU()},
$S:z+6}
B.dXt.prototype={
$0(){var w=0,v=A.m(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.y8("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.b61(p,"cache",D.cz,"")
if(o.gnU()){$.dPX.n(0,q.c,o)
B.V6(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.V6(k,j),$async$$0)
case 8:n=e
if(n.gnU()){u=n
r=[1]
w=5
break}w=9
return A.b(B.b5z(k,q.d),$async$$0)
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
k=B.b5z(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.esB.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+12}
B.d1u.prototype={
$0(){var w=this.a.a,v=w.d
return B.f4B(w.e,w.r,v)},
$S:z+12}
B.d1v.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.d1w.prototype={
$1(d){var w=null,v=A.r(16)
return A.w(w,w,D.h,w,w,new A.u(D.x,w,A.ai(D.a0,1),v,w,w,D.l),w,d,w,w,w,w,w,w)},
$S:1213}
B.d1x.prototype={
$0(){return this.a.bLm(this.b)},
$S:0}
B.d1y.prototype={
$0(){var w=this.a
return w.aHc(w.r-1)},
$S:0}
B.d1z.prototype={
$0(){var w=this.a.c
w.toString
return A.dt(w)},
$S:0}
B.d1A.prototype={
$0(){var w=this.a
return w.aHc(w.r+1)},
$S:0}
B.d1C.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.d1E.prototype={
$1(d){var w=this.a
return w.l(new B.d1B(w,d))},
$S:27}
B.d1B.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d1D.prototype={
$2(d,e){return this.a.bLv(this.b.b[e],e,this.c)},
$S:28}
B.dK9.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dKa.prototype={
$0(){var w=this.a.a
return C0.Ry(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.e1J.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dQj.prototype={
$1(d){return A.n(d.dC(1))+A.n(d.dC(2))},
$S:14}
B.dQi.prototype={
$1(d){return A.n(d.dC(1))+A.n(d.dC(2))},
$S:14}
B.bWh.prototype={
$0(){A.cw("jurisprudencia_profunda")
var w=this.a
return Bo.eRZ(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+65}
B.bXu.prototype={
$0(){A.cw("artigo_praticar_cp")
return BO.eSs(this.a.c)},
$S:z+86}
B.bXv.prototype={
$0(){var w,v="praticar_artigo"
A.cw(v)
w=this.a
A.cw(v)
return BS.eSr(w.d,w.c,BT.aO3[w.e])},
$S:z+113}
B.dvB.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.dvA(w))},
$S:24}
B.dvA.prototype={
$0(){return this.a.at=!0},
$S:0}
B.duR.prototype={
$0(){return null},
$S:12}
B.duS.prototype={
$1(d){return null},
$S:13}
B.duF.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.e()
if(v.length<=80)u.bxM()
u.a01(w)},
$S:12}
B.duO.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.af(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.p(w.a).length!==0&&v>=1)q.a.push(new A.aYn(e,v,D.b.p(w.a)))
q.$2(w.c,t)}},
$S:z+18}
B.duP.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.duQ.prototype={
$0(){return this.a.dy=C.adO},
$S:0}
B.duH.prototype={
$0(){},
$S:0}
B.duG.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dv7.prototype={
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
p=D.k.a6(384*J.eFI(q)/J.eFO(q))
w=7
return A.b(B.Zz(q,C.vR,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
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
$S:1214}
B.dvf.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.dv4.prototype={
$4(d,e,f,g){var w=e.gdj(e)
return B.f6T(e.gbf(e),g,w)},
$C:"$4",
$R:4,
$S:z+13}
B.dv3.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.duZ(w,d))
if(!w.y){w.x=d
A.bi().b1(new B.dv_(w,d),x.y)}}},
$S:117}
B.duZ.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dv_.prototype={
$1(d){return d.aN("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:258}
B.dv1.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.e()
if(!B.ewI(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cV(0,!1)}t.l(new B.dv0(t,d))},
$S:z+20}
B.dv0.prototype={
$0(){var w=this.b.Q
w===$&&A.e()
return this.a.r=w.length},
$S:0}
B.dv2.prototype={
$2(d,e){if(e)this.a.bgb()},
$S:z+21}
B.dv5.prototype={
$3(d,e,f){return new B.MC(null)},
$C:"$3",
$R:3,
$S:z+22}
B.dv6.prototype={
$4(d,e,f,g){var w=null
return A.aO(new A.B(D.c1,A.x(A.a([C.bu_,D.a8,C.esB,D.M,C.egY,D.J,A.cF(D.cL,w,new B.duY(this.a),w)],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+23}
B.duY.prototype={
$0(){var w=this.a
return w.l(new B.duX(w))},
$S:0}
B.duX.prototype={
$0(){return this.a.CW++},
$S:0}
B.duW.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.d2(w,D.t,!0,w,!0,D.u,w,A.d4(),v,w,w,w,w,w,2,A.er(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,D.iA,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.duT(d),w,!1,w,w,!1,w,!0,w,D.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b0,w,w,w,w)
return AU.o9(A.a([A.dC(Be.on,w,w,w,new B.duU(d),w,w),A.cF(C.emM,w,new B.duV(d,v),w)],x.p),w,u,w,w,C.en6)},
$S:z+24}
B.duT.prototype={
$1(d){var w=A.be(d,null)
A.ag(this.a,!1).aK(w)
return null},
$S:2}
B.duU.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.duV.prototype={
$0(){var w=A.be(this.b.a.a,null)
A.ag(this.a,!1).aK(w)
return null},
$S:0}
B.dvc.prototype={
$1(d){var w=this.a
return w.l(new B.dvb(w,d))},
$S:1216}
B.dvb.prototype={
$0(){var w=this.b
return this.a.cy=w.gM(w)},
$S:0}
B.dvd.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.bb
return A.iy(!1,new A.P(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dva(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.y,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,B1.awE,w,w,w),w)},
$S:210}
B.dva.prototype={
$0(){return this.a.d.v8(this.b.b)},
$S:0}
B.dve.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.r(8),q=t?D.o:B5.eG
q=A.ai(q,t?3:1)
r=A.w(w,A.rc(new B.dv8(),u.bVU(v),x.cw),D.a1,w,C.aJo,new A.u(D.f,w,q,r,w,w,D.l),w,w,w,w,w,w,w,160)
q=t?D.f:D.nq
return new A.B(D.fP,A.ce(w,A.x(A.a([r,D.ai,A.d("P\xe1gina "+s,w,w,w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.i,w,D.d,D.e,0,D.j),D.E,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.dv9(u,v),w,w,w,w,w,w,w,w,w,w,w,!1,D.at),w)},
$S:72}
B.dv9.prototype={
$0(){return this.a.d.v8(this.b)},
$S:0}
B.dv8.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dXa
return A.en6(D.v,w,w,w,w,D.jx,D.cT,w,v,!1,!1,!1,w,D.mw,1,w)},
$S:1218}
B.duJ.prototype={
$1(d){var w=D.b.p(d),v=this.a
if(w.length===0)v.gt8().a4P()
else v.gt8().b4K(w,v.f)},
$S:2}
B.duK.prototype={
$1(d){return this.a.gt8().Gi()},
$S:2}
B.duL.prototype={
$0(){return this.a.gt8().N6()},
$S:0}
B.duM.prototype={
$0(){return this.a.gt8().Gi()},
$S:0}
B.duN.prototype={
$0(){var w=this.a
return w.l(new B.duI(w))},
$S:0}
B.duI.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cn(0,D.bO)
w.gt8().a4P()},
$S:0}
B.dvk.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dvl.prototype={
$0(){var w=this.a
return w.l(new B.dvj(w))},
$S:0}
B.dvj.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.dvm.prototype={
$0(){var w=this.a
return w.l(new B.dvi(w))},
$S:0}
B.dvi.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.dvs.prototype={
$0(){return this.a.d.b_y()},
$S:0}
B.dvt.prototype={
$0(){return this.a.d.b_z()},
$S:0}
B.dvu.prototype={
$1(d){var w=this.a
return w.l(new B.dvh(w,d))},
$S:545}
B.dvh.prototype={
$0(){var w=this.b
return this.a.e=w.gM(w)},
$S:0}
B.dvv.prototype={
$0(){var w=this.a
return w.d.v8(w.f-1)},
$S:0}
B.dvw.prototype={
$0(){var w=this.a
return w.d.v8(w.f+1)},
$S:0}
B.dvx.prototype={
$0(){return this.a.Di(!1)},
$S:0}
B.dvy.prototype={
$0(){return this.a.Di(!0)},
$S:0}
B.dvz.prototype={
$0(){var w=this.a
return w.d.v8(w.f-1)},
$S:0}
B.dvn.prototype={
$1(d){return this.b0k(d)},
b0k(d){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d?u.a.f:0
r=u.a
r.l(new B.dvg(r,s))
w=2
return A.b(A.bi(),$async$$1)
case 2:t=f
r=r.a
w=s===0?3:5
break
case 3:w=6
return A.b(t.H(0,"pdf_marcador_"+r.d),$async$$1)
case 6:w=4
break
case 5:w=7
return A.b(t.aN("Int","pdf_marcador_"+r.d,s),$async$$1)
case 7:case 4:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:256}
B.dvg.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dvo.prototype={
$0(){var w=this.a
return w.d.v8(w.w)},
$S:0}
B.dvp.prototype={
$0(){return this.a.d.b_y()},
$S:0}
B.dvq.prototype={
$0(){return this.a.d.b_z()},
$S:0}
B.dvr.prototype={
$0(){var w=this.a
return w.d.v8(w.f+1)},
$S:0}
B.cWt.prototype={
$1(d){return d===this.a.gcu()},
$S:127}
B.cWu.prototype={
$1(d){return d.a==="Art. 250"},
$S:127}
B.cWa.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cWb.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cWc.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.tL(v,0.32,D.ix,D.ce,D.dK)},
$S:4}
B.cWh.prototype={
$1(d){var w=A.V("[^a-z0-9]",!0,!1,!1,!1)
return A.a4(d.toLowerCase(),w,"")},
$S:6}
B.cVY.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cVe.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cVf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.h1()},
$S:4}
B.cWv.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cn(0,D.bO)
w.k1=C.QL
w.k2=-1},
$S:0}
B.cWg.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cWz.prototype={
$0(){var w=this.a
w.k2=D.m.a3(w.k2+this.b,w.k1.length)},
$S:0}
B.cWC.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.tL(v,0.3,D.ix,D.aw,A.ad(w,D.al,x.w).w.ax?D.a_:D.dK)},
$S:4}
B.cVZ.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lD
w.cx=""}},
$S:0}
B.cW_.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cX2.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbF(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cWf.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cWk.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cWj())},
$S:24}
B.cWj.prototype={
$0(){},
$S:0}
B.cWl.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.Q(r)
p=A.rX(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bh(q.h(r,m.gagh()))
m.r=p==null?"":p
p=A.jf(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.jf(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcu().a))
if(p===!0)m.z=A.dS([m.gcu().a],x.N)
w=A.bh(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcu().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.af(x.j.a(D.R.bx(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.b9(v,B.ekQ(A.bP(u,p,o)))}v=v
r=A.a5(v).i("X<1>")
v=A.I(new A.X(v,new B.cWi(),r),r.i("N.E"))
m.Q=v
if(D.c.gbA(v))m.z=A.dS([m.gcu().a],p)}catch(n){t=A.a2(n)
s=A.ak(n)}},
$S:0}
B.cWi.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cWm.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.cs(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcu().a)
w.e=v}if(t===!1){t=u.a
w=A.cs(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcu().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dS([w.gcu().a],x.N)}if(t===!1)u.a.z=A.ar(x.N)},
$S:0}
B.cWn.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bA(u)?A.ar(w):A.dS([v.gcu().a],w)},
$S:0}
B.cWo.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cWr.prototype={
$1(d){var w=null,v=A.ad(d,D.fm,x.w).w,u=this.b,t=A.a([C.etf,D.z,A.d2(w,D.t,!0,w,!0,D.u,w,A.d4(),u,w,w,w,w,w,2,C.bCv,D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b0,w,w,w,w),D.z,A.cF(BW.ayY,w,new B.cWp(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.dC(C.eiC,w,w,w,new B.cWq(u,d),w,w))
return new A.B(new A.P(16,16,16,v.f.d+16),A.x(t,D.i,w,D.d,D.F,0,D.j),w)},
$S:164}
B.cWp.prototype={
$0(){A.ag(this.a,!1).aK(!0)
return null},
$S:0}
B.cWq.prototype={
$0(){this.a.cn(0,D.bO)
A.ag(this.b,!1).aK(!0)},
$S:0}
B.cWs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVx.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aO(A.w(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.r(999),w,w,D.l),w,4,w,D.fP,w,w,w,40),w,w,w),A.G(A.a([A.a1(A.x(A.a([C.exc,A.d(I.fX(v.gcu().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.hn,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4A,w,w,new B.cVn(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.i,w,D.d,D.e,0,w),D.J],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.nr(D.du,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cVo(v,d,s)),D.Z],u))
t.push(v.nr(D.co,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.an,new B.cVp(v,d)))
t.push(D.Z)
t.push(v.nr(C.P8,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cVq(v,d)))
t.push(D.Z)
t.push(v.nr(D.fU,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bU,new B.cVr(v,d)))
t.push(D.Z)
t.push(v.nr(D.v7,"Resumo","Conceitual, Feynman e Cornell",D.aq,new B.cVs(v,d)))
t.push(D.Z)
t.push(v.nr(D.fS,"Perguntar","Tire d\xfavidas com a IA",D.bU,new B.cVt(v,d)))
t.push(D.Z)
t.push(v.nr(D.cn,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aUA,new B.cVu(v,d)))
t.push(D.Z)
t.push(v.nr(D.fx,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.an,new B.cVv(v,d)))
t.push(D.Z)
t.push(v.nr(Bp.mq,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cF,new B.cVw(v,d)))
return A.rb(D.v,A.w(w,A.ck(!0,A.by(!0,w,t,w,w,AB.DO,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XU,w,w,C.fjH,w,w,w,w,w),0.9,w)},
$S:270}
B.cVn.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cVo.prototype={
$0(){var w,v,u
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
u=this.c
BY.a59(v,BZ.ekb(null,D.o,D.yR,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cVp.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVm(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVm.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcu()
w.gcu()
return new B.S1(v.a,v.d,u.a,w.gPY(),null)},
$S:z+27}
B.cVq.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVl(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVl.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.SC(v.a,v.e,w.gcu().a,w.gcu().b,w.gcu().d,w.gcu().c,null)},
$S:z+28}
B.cVr.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aK(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.b6A(s,t.a.c.d,t.gcu().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.u,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.cVs.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVk(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVk.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Sx(v.a,v.e,w.gcu().a,w.gcu().b,w.gcu().d,w.gcu().c,null)},
$S:z+29}
B.cVt.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
A.vV(v,new B.cVj(w),"")},
$S:0}
B.cVj.prototype={
$0(){var w=this.a.c
w.toString
return A.ag(w,!1).al(A.bo(new B.cVg(),null,x.z))},
$S:0}
B.cVg.prototype={
$1(d){return D.h1},
$S:61}
B.cVu.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVi(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVi.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcu()
w=w.a.c
return new B.a0F(v.r,u.a,w.a,w.e,w.d,A.HC(w),null)},
$S:z+30}
B.cVv.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVh(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVh.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcu()
v=A.a([],x.ka)
t=t.a.e
t=J.af(t)
while(t.t()){u=t.gC(t)
v.push(new A.aXW(u.a,u.c))}return new A.CA(r,s.r,s.a,w.a,v,null)},
$S:547}
B.cVw.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.PE(w.gcu().a+" "+w.gcu().c,"Artigo copiado.")},
$S:0}
B.cVW.prototype={
$1(d){return new B.a0J(this.a,null)},
$S:z+31}
B.cVX.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.rb(D.v,A.w(w,A.ck(!0,A.by(!0,w,A.a([A.aO(A.w(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.r(999),w,w,D.l),w,4,w,D.fP,w,w,w,40),w,w,w),A.G(A.a([A.a1(A.x(A.a([C.ekX,A.d(I.fX(v.gcu().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.hn,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4A,w,w,new B.cVS(d),w,w,w,"Fechar praticar",w)],u),D.i,w,D.d,D.e,0,w),D.J,v.nr(D.nS,"Quest\xf5es","S\xf3 quest\xf5es deste artigo",D.o,new B.cVT(v,d)),D.Z,v.nr(D.mu,"Flashcards","S\xf3 cards deste artigo",D.cq,new B.cVU(v,d)),D.Z,v.nr(D.co,"Li\xe7\xf5es","Aula guiada s\xf3 deste artigo",D.an,new B.cVV(v,d))],u),w,w,AB.DO,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XU,w,w,w,w,w,w,w,w),0.9,w)},
$S:270}
B.cVS.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cVT.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVR(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVR.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),0,null)},
$S:z+7}
B.cVU.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVQ(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVQ.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),1,null)},
$S:z+7}
B.cVV.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bo(new B.cVP(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cVP.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),2,null)},
$S:z+7}
B.cWA.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cWD.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.ar(w):A.dS([v.gcu().a],w)
v.as=null},
$S:0}
B.cVy.prototype={
$1(d){return!this.a.bHM(d,this.b.b)},
$S:z+1}
B.cVz.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cWx.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cWy.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ad(w,v):D.m.ad(d.b,e.b)},
$S:z+33}
B.cWd.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cWe.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+34}
B.cW3.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cW4.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lD},
$S:0}
B.cW7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cW0(w,d))},
$S:2}
B.cW0.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cW6.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cW1(w,d))
w.bO_(d)},
$S:2}
B.cW1.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cW5.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cW2(v))
v.c.a0(x.q).f.aQ(A.cZ(w,w,w,w,w,D.u,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.ab,w,w,w,w,w,w,w,w,w,w))},
$S:2}
B.cW2.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cW8.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cW9.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cWB.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cWw.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lD
w.cx=""},
$S:0}
B.cVO.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ad(d,D.Y,x.w).w,m=this.a,l=x.p,k=A.a([C.eni,D.a8,m.nr(D.nQ,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.ha,new B.cVF(m,d)),D.Z,m.nr(AZ.v5,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.aq,new B.cVG(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bx,new B.aDJ(j,new B.cVH(d,this.c),o)],l))
if(J.bT(m.Q)){j=A.d("Grifos deste artigo ("+J.al(m.Q)+")",o,o,o,o,o,D.bl,o,o,o)
w=A.a([],l)
for(v=J.af(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.mL.h(0,t.d)
s=A.w(o,o,D.h,o,o,new A.u(s==null?o:s.j(0.95),o,o,o,o,o,D.ac),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.y,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.ab(p,new B.cVI(),A.a5(p).i("ab<1,c>")).a5(0," "))
w.push(A.iy(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cVJ(m,d,t),!1,o,o,o,o,o,A.d(D.c.a5(q," \xb7 "),o,2,D.y,o,o,o,o,o,o),o,r,A.bd(o,o,o,o,C.a5n,o,o,new B.cVK(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.by(!0,o,w,o,o,o,o,o,D.C,!0)
v=A.a([],l)
for(u=J.bI(m.Q,new B.cVL(),x.N).dn(0),u=A.cc(u,u.r,A.M(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.dC(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cVM(m,d,s),o,o))}v.push(A.dC(C.es4,o,o,o,new B.cVN(m,d),o,o))
D.c.v(k,A.a([D.J,new A.bM(D.a2,o,o,j,o),D.M,new A.b7(C.aJk,w,o),A.cG(D.aG,v,D.aW,o,0,8)],l))}return A.ck(!0,new A.b7(new A.aE(0,1/0,0,n.a.b*0.86),A.dp(new A.B(C.b7k,A.x(k,D.i,o,D.d,D.F,0,D.j),o),o,D.E,o,o,o,o,!1,D.C),o),D.W,!0)},
$S:59}
B.cVF.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.l(new B.cVE(w))},
$S:0}
B.cVE.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cVG.prototype={
$0(){A.ag(this.b,!1).aK(null)
this.a.H7()},
$S:0}
B.cVH.prototype={
$1(d){A.ag(this.a,!1).aK(null)
A.J8(new B.cVD(this.b,d),x.P)},
$S:z+35}
B.cVD.prototype={
$0(){var w=this.a
if(w.e!=null)B.evF(w,this.b)},
$S:12}
B.cVI.prototype={
$1(d){return"#"+d},
$S:6}
B.cVJ.prototype={
$0(){A.ag(this.b,!1).aK(null)
A.J8(new B.cVC(this.a,this.c),x.H)},
$S:0}
B.cVC.prototype={
$0(){return this.a.vi(this.b)},
$S:3}
B.cVK.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=J.c_(w.Q,new B.cVB(this.c))
v=A.I(v,v.$ti.i("N.E"))
w.T9(v,"Grifo removido")},
$S:0}
B.cVB.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cVL.prototype={
$1(d){return d.d},
$S:z+36}
B.cVM.prototype={
$0(){var w,v,u
A.ag(this.b,!1).aK(null)
w=this.a
v=this.c
u=J.c_(w.Q,new B.cVA(v))
u=A.I(u,u.$ti.i("N.E"))
w.T9(u,"Grifos "+v+" apagados")},
$S:0}
B.cVA.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cVN.prototype={
$0(){A.ag(this.b,!1).aK(null)
this.a.T9(C.lD,"Grifos apagados")},
$S:0}
B.cWO.prototype={
$1(d){return this.b0b(d)},
b0b(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$$1=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.a
o=p.e
n=A.cs(o,x.N)
if(!n.H(0,p.a.c.a+"-"+p.gcu().a))n.E(0,p.a.c.a+"-"+p.gcu().a)
p.l(new B.cWL(p,n))
u=3
w=6
return A.b(B.a9G(p.a.c.a+"-"+p.gcu().a),$async$$1)
case 6:r=f
if(p.c!=null)p.l(new B.cWM(p,r))
w=7
return A.b(B.b7S(p.a.c,p.gcu(),J.lN(r,p.a.c.a+"-"+p.gcu().a)),$async$$1)
case 7:u=1
w=5
break
case 3:u=2
m=t.pop()
if(p.c!=null)p.l(new B.cWN(p,o))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$1,v)},
$S:256}
B.cWL.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cWM.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cWN.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cWP.prototype={
$0(){var w=this.a
return w.l(new B.cWK(w))},
$S:0}
B.cWK.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cWQ.prototype={
$0(){var w=this.a
return w.PE(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cWV.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aDW()
w=v.a
w.l(new B.cWJ(w,u))},
$S:0}
B.cWJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cWW.prototype={
$2(d,e){var w,v,u=$.cH(),t=u.geZ(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gIw()||w===v.gQY()){w=u.r||u.w
s=w}}e.toString
return new A.ER(e,s,D.o,72,null)},
$S:1223}
B.cWX.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cWY.prototype={
$2(d,e){var w=$.cH().geZ(),v=this.a,u=!0
if(!v.gmF())if(w!=null){u=w.a
u=u!==v.gIw()&&u!==v.gQY()}if(u)return D.ba
return A.e9w(new B.cWI(v),null,null,!0,null)},
$S:58}
B.cWI.prototype={
$0(){var w=$.aM.b_$.x.h(0,this.a.p4)
if(w!=null)A.tL(w,0.32,D.ix,D.ce,D.dK)},
$S:0}
B.cX1.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bV.j(0.55)
w=A.x(A.a([A.b4(!1,D.H,!0,v,A.bd(v,v,v,v,C.bvY,v,v,new B.cWH(this.a),v,v,v,"Voltar ao topo",v),D.h,D.x,6,v,v,new A.hB(0,new A.av(w,1,D.B,-1)),v,v,D.T),D.Z],x.p),D.d6,v,D.d,D.F,0,D.j)}else w=D.ba
return w},
$S:1224}
B.cWH.prototype={
$0(){return this.a.ok.fm(0,D.ce,D.dK)},
$S:0}
B.cWZ.prototype={
$1(d){return this.a.akd(1)},
$S:2}
B.cX_.prototype={
$0(){return this.a.akd(-1)},
$S:0}
B.cX0.prototype={
$0(){return this.a.akd(1)},
$S:0}
B.cWR.prototype={
$0(){return this.a.H2(1)},
$S:0}
B.cWS.prototype={
$0(){return this.a.H2(-1)},
$S:0}
B.cWT.prototype={
$0(){var w=this.a
return w.l(new B.cWG(w))},
$S:0}
B.cWG.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cWU.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cWE(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cWF(v))
v.Ha(w,u.a)}else if(v.as!=null&&!v.ax)v.bhV(u.a)},
$S:0}
B.cWE.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cWF.prototype={
$0(){return this.a.cy=C.lD},
$S:0}
B.e3c.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a4(v,d,e)},
$S:32}
B.e5i.prototype={
$0(){return this.a},
$S:z+37}
B.e5j.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.ef5(d.b,v,t,u,s,r),p=D.m.ad(B.ef5(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ad(d.a,e.a)},
$S:z+38}
B.dV9.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
B.dPI.prototype={
$1(d){return d.length>=4},
$S:1}
B.dPJ.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:6}
B.dPK.prototype={
b0o(d){var w=0,v=A.m(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a5(f,",")
t=4
w=7
return A.b(r.a.a1(d.d).ar(0,q).iY(r.b).c0(120).aw(0,D.bc),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.af(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=T.bbQ(g,A.bP(n,k,j))
J.b9(o,new B.ng(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a2(e)
l=A.ak(e)
u=C.pF
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b0o(d)},
$S:z+40}
B.dJg.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dJh.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dJi.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dJd.prototype={
$1(d){var w=this.a
return new B.SD(w.a,w.b,null)},
$S:z+41}
B.dJf.prototype={
$0(){return this.a.biz(this.b)},
$S:0}
B.dJe.prototype={
$3(d,e,f){return C.b_E},
$S:75}
B.dJj.prototype={
$0(){return this.a.DU(!0)},
$S:0}
B.dJk.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dJl.prototype={
$0(){return this.a.DU(!0)},
$S:0}
B.dJm.prototype={
$0(){return this.a.DU(!0)},
$S:3}
B.cRH.prototype={
$1(d){var w=this.a
w.l(new B.cRG(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cRG.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.fJ(C.a03,this.b,null,null,v.$ti.i("fJ<1>"))},
$S:0}
B.cRJ.prototype={
$2(d,e){var w=this.a
w.l(new B.cRE(w,d,e))},
$S:18}
B.cRE.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.fJ(C.a03,null,this.b,this.c,v.$ti.i("fJ<1>"))},
$S:0}
B.cRI.prototype={
$0(){var w=this.a
w.l(new B.cRF(w))},
$S:0}
B.cRF.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fJ(D.nw,w.b,w.c,w.d,w.$ti)},
$S:0}
B.c5m.prototype={
$0(){var w=this.a.a
return w.ke(!w.c)},
$S:0}
B.cMv.prototype={
$2(d,e){var w,v=this,u=v.a,t=u+v.b*d,s=v.c,r=s*0.1,q=new A.ao(r,r),p=new A.bj($.as().r,D.a7,null,null,A.a([],x.v)),o=v.d,n=u+r
p.I(new A.c6(o,n))
p.iR(new A.q(o+r,u),q)
w=v.e
p.I(new A.aY(w-r,u))
p.iR(new A.q(w,n),q)
p.I(new A.aY(w,t))
p.I(new A.aY(v.f.a/2,t-s*0.2*e))
p.I(new A.aY(o,t))
p.I(new A.dk())
return p},
$S:307}
B.cu4.prototype={
$0(){var w=this.a.a
return w.ke(!w.c)},
$S:0}
B.cso.prototype={
$1(d){var w,v
if(d.k(0,D.aI)&&d.k(0,D.aL)){w=this.a.gCI().k3
return A.bX(31,w.N()>>>16&255,w.N()>>>8&255,w.N()&255)}if(d.k(0,D.aL))return null
if(d.k(0,D.aI)){w=this.a.gCI()
v=w.Q
return v==null?w.y:v}return null},
$S:30}
B.bCc.prototype={
$1(d){return d.b},
$S:z+42}
B.bCd.prototype={
$0(){return new B.K_(this.a,A.ar(x.cj))},
$S:z+43}
B.bCa.prototype={
$0(){return this.b_R()},
b_R(){var w=0,v=A.m(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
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
return A.b(m.uv(new B.bC9(j,n,l)),$async$$0)
case 7:q=e
A.HJ().$1("PdfDocument initial load: "+m.b.q(0)+" ("+l.gwE()+" ms)")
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
n.av()
j=j.a
j=j==null?null:j.apc(A.cL(0,r.c.gEJ(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.e6v().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.m(),$async$$0)
case 10:j=j.a
u=j==null?null:j.apc(A.cL(0,r.c.gEJ(),0,0,0))
w=1
break
case 9:n.b2Y(q)
j=j.a
u=j==null?null:j.apc(A.cL(0,r.c.gEJ(),0,0,0))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+44}
B.bC9.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.av()
this.a.a=new B.K0(d,e,A.cL(0,this.c.gEJ(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1226}
B.bC8.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.SQ()
return null},
$S:0}
B.e3Q.prototype={
$1(d){return this.b0y(d)},
b0y(d){var w=0,v=A.m(x.ev),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=J
s=D.en
w=3
return A.b($.oS().eB(0,d),$async$$1)
case 3:u=t.np(s.gcT(f))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1227}
B.bCo.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Mh(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+45}
B.e4_.prototype={
$1(d){if($.dRg.a!==0){A.HJ().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.HJ().$1("pdfrx: Context menu event allowed.")},
$S:15}
B.bD3.prototype={
$0(){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.e9R==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.e9R=k==null?null:k.content}j=b.G
i=B.e9P("pdfium_worker.js")
h=B.e9P("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bO(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.e9P("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bK(new A.b0($.bc,x.j_),x.jk)
j=x.gX.c
n=A.H0(p,"load",new B.bD1(o),!1,j)
m=A.H0(p,"error",new B.bD2(o),!1,j)
t=4
w=7
return A.b(o.a,$async$$0)
case 7:r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
l=A.a2(a0)
j=A.aW("Failed to load pdfium_client.js from "+A.n(A.b_(p,"src"))+": "+A.n(l))
throw A.y(j)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=8
return A.b(J.a5U(n),$async$$0)
case 8:w=9
return A.b(J.a5U(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.J(x.X,x.z)
j.n(0,"withCredentials",!1)
w=10
return A.b(B.Ab("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:25}
B.bD1.prototype={
$1(d){return this.a.e5(0)},
$S:8}
B.bD2.prototype={
$1(d){return this.a.iv(d)},
$S:8}
B.bD4.prototype={
$1(d){return B.Ab("loadDocumentFromUrl",A.a7(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:548}
B.bD5.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.bD6.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:154}
B.bD7.prototype={
$1(d){var w,v,u,t=this,s=A.J(x.X,x.z)
J.bC(s,"url",t.b.q(0))
J.bC(s,"password",d)
J.bC(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bC(s,"progressCallbackId",u.a)
J.bC(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bC(s,w,v)
J.bC(s,"withCredentials",t.f)
return B.Ab("loadDocumentFromUrl",s)},
$S:548}
B.cD6.prototype={
$0(){return B.Ab("loadOutline",this.a.gTY())},
$S:254}
B.cD7.prototype={
$1(d){return B.era(d)},
$S:z+14}
B.cD_.prototype={
$1(d){return B.era(d)},
$S:z+14}
B.cDb.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.i(function(a8,a9){if(a8===1)return A.j(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.e()
g=B.eVg(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QD()
if(s.c)A.ay(A.aW(y.r))
q=s.b
if((q.c&4)===0)s.x8(r)
if(!q.gnu())A.ay(q.ni())
q.lW(r)}w=1
break}h=q.Q
f=D.c.i5(g,C.aNF)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].gja())e.push(d)
w=5
return A.b(q.a57(new B.cD8(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.Q(a0)
a1=B.ebm(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a5(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.L)(a1),++a4){a5=a1[a4]
a6=a5.gc5()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aNe(a3,!1)
q.XN(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.X(h,new B.cD9(),A.a5(h).i("X<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.b0($.bc,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cH(q.Q,new B.cDa()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QD()
if(s.c)A.ay(A.aW(y.r))
q=s.b
if((q.c&4)===0)s.x8(r)
if(!q.gnu())A.ay(q.ni())
q.lW(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:25}
B.cD8.prototype={
$0(){var w=this,v=A.c9(w.a.gTY(),x.X,x.z)
v.n(0,"firstPageIndex",w.b)
v.n(0,"loadedPageIndices",w.c)
v.n(0,"pageIndices",w.d)
v.n(0,"loadUnitDuration",D.m.ag(w.e.a,1000))
return B.Ab("loadPagesProgressively",v)},
$S:254}
B.cD9.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cDa.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cD5.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].gja())this.c.push(d)},
$S:27}
B.cD3.prototype={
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
else{p=A.a5(q)
o=p.i("eU<1,p>")
o=A.cs(new A.eU(new A.X(q,new B.cD0(r,s),p.i("X<1>")),new B.cD1(),o),o.i("N.E"))
l=A.I(o,A.M(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a57(new B.cD2(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.Q(k)
j=B.ebm(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a5(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.L)(j),++n){h=j[n]
g=h.gc5()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aNe(i,!r)
f.XN(q.h(k,"missingFonts"))
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:25}
B.cD0.prototype={
$1(d){return!this.a||!this.b[d-1].gja()},
$S:35}
B.cD1.prototype={
$1(d){return d-1},
$S:65}
B.cD2.prototype={
$0(){var w=this.a,v=A.c9(w.gTY(),x.X,x.z),u=this.b
if(u!=null)v.n(0,"pageIndices",u)
w=w.Q
w===$&&A.e()
v.n(0,"currentPagesCount",w.length)
return B.Ab("reloadPages",v)},
$S:254}
B.cD4.prototype={
$0(){var w,v=new A.rj(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.e()
if(!(r<w.length))break
u.push(new A.b2(w[r],r,s));++r}v.U3(v,u)
return v},
$S:z+48}
B.cDc.prototype={
$1(d){var w=J.Q(d),v=D.k.ab(A.i3(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.k.ab(A.i3(w.h(d,"rotation"))),r=A.jf(w.h(d,"isLoaded")),q=A.i3(w.h(d,"bbLeft"))
w=A.i3(w.h(d,"bbBottom"))
return new B.MX(this.a,v+1,u,t,C.cwU[s],r===!0,q,w)},
$S:z+49}
B.cDs.prototype={
$0(){var w=this.a,v=A.c9(w.a.gTY(),x.X,x.z)
v.n(0,"pageIndex",w.c-1)
return B.Ab("loadText",v)},
$S:254}
B.cDt.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.Q(d)
v=this.a
u=v.w
v=v.x
return new B.jr(A.fq(w.h(d,0))-u,A.fq(w.h(d,1))-v,A.fq(w.h(d,2))-u,A.fq(w.h(d,3))-v)},
$S:z+50}
B.cDu.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.c9(s.gTY(),x.X,x.z)
J.bC(r,"renderId",v.c)
w=v.a
J.bC(r,"priority",w.e.a)
J.bC(r,"pageIndex",t.c-1)
J.bC(r,"x",v.d)
J.bC(r,"y",v.e)
J.bC(r,"width",w.a)
J.bC(r,"height",w.b)
J.bC(r,"fullWidth",w.c)
J.bC(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bC(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bC(r,"toneCurve",new Uint16Array(A.jg(w.a)))
w=v.x
J.bC(r,"preserveVectorArtwork",(w&262144)!==0)
J.bC(r,"invert",t)
J.bC(r,"rotation",0)
J.bC(r,"annotationRenderingMode",v.z.a)
J.bC(r,"flags",w)
J.bC(r,u,J.t(s.b,u))
return B.dUp("renderPage","imageBitmap",r,x.bp)},
$S:1230}
B.cDv.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1231}
B.dTX.prototype={
$1(d){return A.fq(d)},
$S:451}
B.bsV.prototype={
$0(){},
$S:0}
B.bB3.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bn(u,A.M(u).i("bn<1>")).gM(0))
w=A.a([],x.t)
u=v.b
u===$&&A.e()
if(u!=null)new B.bB4(v,this.b,w).$1(u)
D.c.er(w)
return A.fM(w,x.S)},
$S:1232}
B.bB4.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.iC(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.L)(w),++s){r=w[s]
q=u[r].ha(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+4}
B.bB1.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:235}
B.bB2.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!p.$1(d.a))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.L)(w),++s){r=w[s]
if(p.$1(u[r]))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+4}
B.bB0.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!d.a.k(0,p))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.L)(w),++s){r=w[s]
if(u[r].k(0,p))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+4}
B.bB5.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:550}
B.bB6.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.c,n=p.a
if(o.$1(d.a)>n.b)return
w=d.d
if(w!=null)for(v=w.length,u=p.b.a,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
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
$S:z+4}
B.bB_.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbt(),t=v[e].gbt()
v=this.b
w=v?u.a:u.b
return D.k.ad(w,v?t.a:t.b)},
$S:43}
B.bB8.prototype={
$1(d){return new A.b2(d.gc5(),d,x.p4)},
$S:z+56}
B.bB9.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+57}
B.bBa.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+58}
B.e3C.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:65}
B.e3F.prototype={
$2(d,e){var w=null,v=A.a([C.foH,A.bE(w,w,w,w,w,w,w,w,w,D.bu," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bE(w,w,w,w,w,w,w,w,w,D.tn,u.q(0)))
u=A.Cr(A.pN(),w,-1,-1,w)
u.af=new B.e3E()
v.push(A.bE(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return Bb.eaa(A.eP(A.bE(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.eeQ,w))},
$S:z+59}
B.e3E.prototype={
$0(){B.eeE("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cDD.prototype={
$1(d){var w=A.aBA(d,!0,!1)
if(w==null)return this.a.a.f
return new A.qe(new B.cDC(this.a),null,w,null)},
$S:23}
B.cDC.prototype={
$2(d,e){return this.a.a.f},
$S:58}
B.cDE.prototype={
$2(d,e){var w,v,u,t=e instanceof A.wy
if(t||e instanceof A.BB){w=this.a
v=w.a
u=e.b
if(v.cds(v.e,u,t)){w.d.E(0,u)
return D.pu}}else if(e instanceof A.Jw)if(this.a.d.H(0,e.b))return D.pu
return D.pv},
$S:354}
B.c_X.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c6N(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:154}
B.c_W.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:165}
B.c_Y.prototype={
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
$S:1235}
B.c_V.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+61}
B.bCQ.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+62}
B.dOt.prototype={
$1(d){return this.b0m(d)},
b0m(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gaC()
if(!(s instanceof A.ax)){w=1
break}r=A.e2(s.bV(0,null),D.G)
q=s.gO(0)
p=s.gO(0)
o=A.wZ(r,A.e2(s.bV(0,null),new A.q(q.a,p.b)))
w=!J.E(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.aaf(o))
w=5
return A.b(x.p8.b(r)?r:A.dq(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dOs())
case 4:case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:552}
B.dOs.prototype={
$0(){},
$S:0}
B.bCv.prototype={
$1(d){return this.a.a+d},
$S:65}
B.bOE.prototype={
$2(d,e){return this.a?d:e},
$S:89}
B.bOF.prototype={
$2(d,e){return this.a?e:d},
$S:89}
B.bCe.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.av()},
$S:0}
B.cDB.prototype={
$0(){return this.a.bjw(this.b)},
$S:0}
B.cDw.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.av()},
$S:36}
B.cDy.prototype={
$1(d){return this.b09(d)},
b09(b1){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.x8()
$.xT()
j.fL(0)
b0.cy=!0
i=b1.Q
i===$&&A.e()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.xq(h,null,P.rA,A.M(b0).i("xq<A1.T>"))
b0.w=A.dc(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a9(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.av()
w=1
break}g=b0.aIE(b1.Q),i=b0.id,f=A.M(b0).i("o<A1.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc5()
b0.as=g.gc5()
if(a9!==b0.f){w=1
break}if(g.gja())i.E(0,g.gc5())
p=null
w=6
return A.b(b0.aav(g.gc5()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gc5())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eYr(p,a1,!0)
a4=new A.vK(a4)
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
a5=a5+J.al(o)>=l}else a5=!1
if(a5){n=!0
w=13
break}J.b9(o,m)
w=D.m.a3(J.al(o),128)===0?15:16
break
case 15:w=17
return A.b(A.hh(D.a_,null,a0),$async$$1)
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
if(J.al(o)!==0){a7=b0.r.aI8(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.al(o)
a4=b0.r
a5=a4.a
b0.r=new B.xq(a5,a4.ajf(a4.b,0,a5,a6,o),P.rA,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bt(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc5()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gEJ()>=a2}else a4=a5
else a4=a5
if(a4){b0.av()
a4=j.b
j.a=a4==null?$.adp.$0():a4}if(a9!==b0.f){w=1
break}if(J.al(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xG(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aIE(b1.Q)
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:z+64}
B.cDx.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wQ)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.e()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bn(v,A.M(v).i("bn<1>")).aO(0,u.gdW(u))
v=u}else v=!0
if(v)w.aLI()},
$S:z+8}
B.cDA.prototype={
$1(d){return this.b0a(d)},
b0a(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.b
n=t.a
if(o!==n.f){u=null
w=1
break}s=d.Q
s===$&&A.e()
r=t.c
q=s[r-1]
w=q.gja()?3:5
break
case 3:f=q
w=4
break
case 5:w=6
return A.b(B.aFF(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.emC(d).eB(0,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+66}
B.cDz.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.cFJ.prototype={
$1(d){var w=this.a
w.c=!1
w.f8(0)},
$S:4}
B.bCR.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eVF(w)
return w==null?C.Sr:w},
$S:z+67}
B.cDh.prototype={
$1(d){return d.b.gaqR()},
$S:z+68}
B.cDi.prototype={
$1(d){return d.a},
$S:z+69}
B.cDj.prototype={
$1(d){return d.b.gaqR()},
$S:z+70}
B.cDk.prototype={
$1(d){return d.a},
$S:z+71}
B.cDf.prototype={
$0(){return A.a([],x.nN)},
$S:z+72}
B.cDl.prototype={
$1(d){return d>this.a},
$S:35}
B.cDr.prototype={
$2(d,e){return d==null||!e.gja()||d.d===A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gmo().a},
$S:z+73}
B.cDq.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.e()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:35}
B.cDg.prototype={
$1(d){return d.d===this.a},
$S:z+74}
B.cDm.prototype={
$2(d,e){var w=this.a
return J.qU(w.$1(e),w.$1(d))},
$S:43}
B.cDp.prototype={
$1(d){var w=D.m.ab(d.c*d.d*4)
return w},
$S:1237}
B.cDn.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cDo.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+76}
B.cDT.prototype={
$1(d){this.a.a.toString
return null},
$S:536}
B.cDW.prototype={
$1(d){var w=d.gjf()
return B.erc(this.a,new A.q(-w.a,-w.b),!0)},
$S:553}
B.cDR.prototype={
$1(d){var w=this.a
w.a.toString
B.eVs(w,d)
w.eV=w.eI!=null&&d.c>0
w.amL()
w.a.toString
return null},
$S:1239}
B.cDS.prototype={
$1(d){var w,v,u,t=this.a
t.akO()
if(!t.eV){w=t.gel().a.a[0]
v=t.at
v===$&&A.e()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eI=null
if(t.as!=null){w=t.gel()
v=w.a
u=t.as
u.toString
t.eH=B.C_(v,u,0)
t.dh=w.a.a[0]
B.eVt(t)}w=t.aEZ()
if((w==null?null:w.gd7())!==!0)t.a3Z()
t.a.toString
return null},
$S:535}
B.cDU.prototype={
$3(d,e,f){return B.eVp(this.a,d,e,f)},
$S:z+116}
B.cDL.prototype={
$1(d){return d.dH(0,-this.a.a.f.x2,0,1)},
$S:203}
B.cDM.prototype={
$1(d){return d.dH(0,this.a.a.f.x2,0,1)},
$S:203}
B.cDN.prototype={
$1(d){return d.dH(this.a.a.f.x2,0,0,1)},
$S:203}
B.cDO.prototype={
$1(d){return d.dH(-this.a.a.f.x2,0,0,1)},
$S:203}
B.cDQ.prototype={
$1(d){var w,v=$.hv.dh$
v===$&&A.e()
v=v.a
w=A.M(v).i("bp<2>")
if(new A.bp(v,w).k(0,D.kW)||new A.bp(v,w).k(0,D.lG))this.a.a.toString
return!1},
$S:553}
B.cDX.prototype={
$1(d){return B.eVr(this.a,d)},
$S:1552}
B.cDV.prototype={
$1(d){return B.eVq(this.a,d)},
$S:1242}
B.cDH.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.gel()
w=this.a.a
v=w.b
w=w.a
u.cn(0,v.aa(0,w.gB(w)))},
$S:0}
B.cDF.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cDG(d,s),q=t.c,p=q.a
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
return}q.b=B.A2(s,w,t.r,!0)
s=s.gel()
q=t.a.a
p=q.b
q=q.a
s.cn(0,p.aa(0,q.gB(q)))},
$S:z+78}
B.cDG.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.q(u.a,u.b).an(0,new A.q(v.a,v.b))
v=new A.d8(new Float64Array(16))
v.bZ(d)
v.dH(-w.a,-w.b,0,1)
return v},
$S:1243}
B.cDI.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.ebr(v,B.eVk(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.ag0(t,u.a,w)},
$S:1244}
B.c7a.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.cEp.prototype={
$2(d,e){return B.eVH(this.a,d,e)},
$S:311}
B.cEo.prototype={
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
if(w)B.ke(v,!1)
return null},
$S:0}
B.cE5.prototype={
$1(d){return d+1},
$S:65}
B.cE6.prototype={
$2(d,e){var w=this.a.x.a[e-1].ha(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1246}
B.cE7.prototype={
$1(d){return d+1},
$S:65}
B.cEf.prototype={
$1(d){var w=d.gbt().an(0,this.a.gbt()),v=this.b.mQ
return w.a*v.a+w.b*v.b>0},
$S:235}
B.cEg.prototype={
$1(d){var w=d.ha(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:550}
B.cE4.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.iC(t)
if(s!==e.iC(t))return s?-1:1
if(s){w=this.b
v=J.qU(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.k.ad(B.erh(d,t),B.erh(e,t))},
$S:1247}
B.cE8.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+79}
B.cE9.prototype={
$1(d){return!this.a.k(0,d)},
$S:35}
B.cEa.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gdj(e)>w||e.gbf(e)>w)return Math.min(w/e.gdj(e),w/e.gbf(e))
return g},
$S:z+13}
B.cEb.prototype={
$0(){if(this.a.b.k(0,this.b))B.ke(this.c,!1)},
$S:0}
B.cEc.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+80}
B.cEd.prototype={
$1(d){return this.a.b.k(0,d.a.gc5())},
$S:z+81}
B.cEe.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbt().an(0,w[this.b.gc5()-1].gbt()).gpU()},
$S:165}
B.cE3.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:40}
B.cE1.prototype={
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
q=s.h2(0,r)
if(q!=null){k=t.e
if(k!=null)k.$0()
u=q
w=1
break}p=t.c
o=p.Q
o===$&&A.e()
n=r-1
m=o[n]
if(!m.gja()){u=null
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
$S:z+82}
B.cE2.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bs()
if(u==null?t==null:u===t)w.H(0,v)},
$S:12}
B.cEl.prototype={
$1(d){return B.eVG(this.a,d)},
$S:555}
B.cEm.prototype={
$1$relayout(d){return B.ke(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1249}
B.cEk.prototype={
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
B.cEh.prototype={
$0(){var w=this
return B.aVP(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cDY.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$$0=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=q.b
if(b0.c!=null){b0.a.toString
f=q.c.a}else f=!0
if(f){if(q.d!=null){b0.pZ===$&&A.e()
q.e.gc5()}w=1
break}f=q.f
e=f.c
d=q.e
p=e.h(0,d.gc5())
if(p!=null&&!p.e&&p.b===q.a.c){w=1
break}a0=q.a
o=D.k.ab(Math.max(1,D.k.ab(a0.a))*Math.max(1,D.k.ab(a0.b))*12)
a1=q.r
a2=a1===C.HA
if(a2){a3=b0.gkO().acs(!0)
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
o=D.k.ab(Math.max(1,D.k.ab(a5))*Math.max(1,D.k.ab(a6))*12)}if(o>b0.gkO().acs(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.cix(!1)}}}a3=b0.gkO()
a4=o
l=a3.b_2(a4,f.b.k(0,d.gc5())&&b0.gkO().e<=b0.gkO().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gakD()
b0.a.toString
a7=q.c
w=7
return A.b(B.Zz(d,C.vR,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.ebv(b0,f.x,d.gc5(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.pZ===$&&A.e()
d.gc5()
A.n(j)
e.gwE()}r=[1]
w=5
break}i=new B.qM(k,a0.c,A.n(d.gdj(d))+"x"+A.n(d.gbf(d))+"/"+d.gmo().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.m()
r=[1]
w=5
break}if(!B.erk(b0,f,d.gc5(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc5())
if(a1!=null)a1.m()
e.n(0,d.gc5(),i)
e=f.x.H(0,d.gc5())
if(e!=null)e.m()
if(f===b0.id)b0.aBI()
e=q.d
if(e!=null){h=0-q.x
b0.pZ===$&&A.e()
d.gc5()
D.k.a6(a0.a)
D.k.a6(a0.b)
e.gwE()
if(h>0)D.k.aZ(h/1024,0)}B.ke(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a2(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.ebv(b0,f.x,d.gc5(),q.w,x.i)
f=q.d
if(f!=null){b0.pZ===$&&A.e()
d.gc5()
f.gwE()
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
B.cEj.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+83}
B.cEi.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gc5())
j=q.c
i=j.bs()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a3s(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.cDZ(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gc5())
o=j.bs()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.H(0,l.gc5())
if(o!=null)o.m()
i.n(0,l.gc5(),p)
i=n.y.H(0,l.gc5())
if(i!=null)i.m()
if(n===k.id)k.aBI()
B.ke(k,!1)}else{k=p
if(k!=null)k.m()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gc5())
j=j.bs()
if(k==null?j==null:k===j){m.H(0,l.gc5())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDX().f8(0)}}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.cE_.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a3s(u,v.b))if(!v.c.a){t=v.d
w=t.gc5()
u=u.x.a
u=w<=u.length&&u[t.gc5()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:40}
B.cE0.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.ebv(u,v.c.y,v.d.gc5(),v.e,x.ay)},
$S:0}
B.cEq.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.ke(w,!1)
return null},
$S:0}
B.cFE.prototype={
$1(d){return B.eVV(this.a,d)},
$S:55}
B.cFF.prototype={
$1(d){var w=this.a
B.err(w,B.MY(w,d.a))
w.b4=w.br
return null},
$S:31}
B.cFD.prototype={
$1(d){var w=this.a
B.err(w,B.MY(w,d.a))
w.aB=C.l7
w.aH=!1
B.ke(w,!1)
return null},
$S:38}
B.cFa.prototype={
$0(){return B.MZ(this.a,!0)},
$S:0}
B.cFt.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eVY(w)
w.gWn()
return v.$2(this.b,new B.acW(!0,d,e,w))},
$S:z+84}
B.cFs.prototype={
$0(){var w=this.b,v=this.a.$3(w.aXM(this.c,w.bo),null,w.b9)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1250}
B.cFu.prototype={
$1(d){var w=d instanceof A.dA||d instanceof A.bM
return w},
$S:1251}
B.cFv.prototype={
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
return new A.q(w,v<f?f:v)},
$2(d,e){return this.$3$margin(d,e,8)},
$S:1252}
B.cFb.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.eq()
v=A.eq()
u=e.gbt()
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
if(w.bs()<i)w.b=i
else{o=n.a.a
if(w.bs()+t+i>o)w.b=o-t-i}t=d.b
o=k==null?i:k
v.b=s-t-o
if(v.bs()<i)v.b=r+(j==null?i:j)
break
case 2:if(g.c===C.vS){w.b=p+i
t=w.bs()
o=d.a
if(t+o+i>n.a.a)w.b=q-o-i}else{w.b=q-d.a-i
if(w.bs()<i)w.b=p+i}t=d.b
v.b=u.b-t/2
if(v.bs()<i)v.b=i
else{o=n.a.b
if(v.bs()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.q(w.bs(),v.bs()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+85}
B.cFc.prototype={
$1(d){var w=this.a
w.md=d.acH(this.b)
B.ke(w,!1)},
$S:z+5}
B.cFd.prototype={
$1(d){var w=this.a
w.A8=d.acH(this.b)
B.ke(w,!1)},
$S:z+5}
B.cFn.prototype={
$1(d){var w=this.a
w.hO=C.hN
B.ke(w,!1)
return null},
$S:70}
B.cFo.prototype={
$1(d){var w=this.a
w.hO=C.l7
B.ke(w,!1)
return null},
$S:54}
B.cFp.prototype={
$1(d){var w=this.a
w.hO=C.hN
B.ke(w,!1)
return null},
$S:199}
B.cFl.prototype={
$1(d){return B.ero(this.a,C.hN,d)},
$S:55}
B.cFm.prototype={
$1(d){return B.erp(this.a,C.hN,d)},
$S:31}
B.cFk.prototype={
$1(d){return B.ern(this.a,C.hN,d)},
$S:38}
B.cFe.prototype={
$1(d){var w=this.a
w.i0=d.acH(this.b)
B.ke(w,!1)},
$S:z+5}
B.cFh.prototype={
$1(d){var w=this.a
w.hO=C.i4
B.ke(w,!1)
return null},
$S:70}
B.cFi.prototype={
$1(d){var w=this.a
w.hO=C.l7
B.ke(w,!1)
return null},
$S:54}
B.cFj.prototype={
$1(d){var w=this.a
w.hO=C.i4
B.ke(w,!1)
return null},
$S:199}
B.cFf.prototype={
$1(d){return B.ero(this.a,C.i4,d)},
$S:55}
B.cFg.prototype={
$1(d){return B.erp(this.a,C.i4,d)},
$S:31}
B.cFr.prototype={
$1(d){return B.ern(this.a,C.i4,d)},
$S:38}
B.cFq.prototype={
$1(d){var w=this.a
w.jN=d.acH(this.b)
B.ke(w,!1)},
$S:z+5}
B.cFH.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zV?w.c-w.a:w.d-w.b
return v*this.a.gel().a.a[0]<72},
$S:z+87}
B.cF5.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.EI(this.b,D.D,4,!0)
$.as()
w=A.aD()
w.r=v.b.gB(0)
w.b=D.az
d.b0(this.b,w)},
$S:311}
B.cF6.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:555}
B.cFz.prototype={
$3(d,e,f){return B.eVR(this.a,d,e,f)},
$S:z+88}
B.cFC.prototype={
$3(d,e,f){return B.eVU(this.a,d,e,f)},
$S:z+89}
B.cF8.prototype={
$2(d,e){var w=null
return A.kD(A.cD(w,w,w,new B.a2q(new B.cF7(this.a,this.b,d),w,w),new A.am(e.b,e.d)),D.a1,w)},
$S:1253}
B.cF7.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bF(s.save())
d.b2(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.erj(u,d,u.k1,null,!0,D.r5,262144,t*A.ad(this.c,null,x.w).w.b,w)
s.restore()},
$S:311}
B.cFA.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.r(30),r=A.a([new A.bw(2,D.am,Am.LG,D.G,8)],x.V)
return A.w(w,A.dU(A.r(30),new A.aa(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.u(w,w,w,s,r,w,D.l),w,w,w,w,w,w,w,w)},
$S:z+90}
B.cFy.prototype={
$2(d,e){return B.eVQ(this.a,d,e)},
$S:z+91}
B.cF3.prototype={
$0(){return this.a.f.a7T()},
$S:0}
B.cF4.prototype={
$0(){return this.a.f.Go()},
$S:0}
B.cFB.prototype={
$0(){var w=this.a
B.aVT(w)
B.MZ(w,!0)
return null},
$S:0}
B.cFG.prototype={
$1(d){return B.eVX(this.a,d)},
$S:4}
B.cFx.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.k.K((w-d)/w,0,1)
if(d>e-w)return 600*D.k.K((d-e+w)/w,0,1)
return 0},
$S:89}
B.cFw.prototype={
$1(d){var w=this.a,v=this.b.gel().a.a[0]
return d.dH(-w.a/v,-w.b/v,0,1)},
$S:203}
B.cFI.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.av()},
$S:12}
B.bCr.prototype={
$1(d){return this.a.a[d-1]},
$S:556}
B.bCs.prototype={
$2(d,e){return d.jI(e)},
$S:1255}
B.cED.prototype={
$0(){},
$S:0}
B.cEE.prototype={
$0(){},
$S:0}
B.cEz.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:40}
B.cEv.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.e()
w=d<=w.length}else w=!1
return w},
$S:35}
B.cEw.prototype={
$1(d){var w=this.a.Q
w===$&&A.e()
return!w[d-1].gja()},
$S:35}
B.cEx.prototype={
$3(d,e,f){if(this.a.$0()){A.HJ().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gwE()+" ms")
return!0}return!1},
$S:z+92}
B.cEy.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cEC.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.cEF.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:35}
B.cEB.prototype={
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
$S:25}
B.cF_.prototype={
$1(d){var w=this.a
if(d)$.dRg.E(0,w)
else $.dRg.H(0,w)
return null},
$S:7}
B.cF0.prototype={
$2(d,e){var w=this.a
w.cY=d
return A.db(new B.cEZ(w))},
$S:1256}
B.cEZ.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.am(a2.b,a2.d)
d.a.toString
v=$.ze.gtG().a
v=v
d.bYg(w)
if(d.x==null)return D.ba
d.a.toString
u=d.gel()
t=d.a
t.toString
s=B.eVA(d)
r=d.at
r===$&&A.e()
t=t.f
q=B.eVv(d)
p=B.eVw(d)
o=B.eVx(d)
n=B.eVB(d)
m=B.eVu(d)
l=B.eVz(d)
if(A.cr()!==D.e9)if(A.cr()!==D.fD)A.cr()
k=d.aNY(2,e)
j=d.aNZ(2,e)
d.gWn()
i=B.aVU(d)?e:B.eW2(d)
h=B.aVU(d)?e:B.eW3(d)
g=B.aVU(d)?e:B.eW1(d)
f=A.dS([D.fX,D.fY],x.hm)
d.a.toString
f.E(0,D.jN)
i=A.kI(A.ce(e,A.cD(e,e,e,new B.a2q(B.eVN(d),B.eVL(d),e),d.x.b),D.qP,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.at),D.IG,D.ih,e,e,e,e,!0)
j=A.a([new A.ew(v,new B.aaW(t.f,C.b9R,e,s,A.ce(D.bs,A.ce(D.ii,i,D.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,new B.cER(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,Bc.auo,!1,D.at),D.E,!1,e,e,new B.cES(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.cET(d),e,e,e,new B.cEU(d),e,e,e,e,e,e,e,e,!1,D.at),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.ez(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bkF(a1))
if(d.ch)d.gHs().a.a.toString
if(d.ch)D.c.v(j,d.bkE(a1))
if(d.ch)d.gHs().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eVW(d,a1,w,a0!==!1))
return A.qf(D.ih,new B.aVJ(d.bz,new A.aL(D.Q,e,D.X,D.u,j,e),e),e,e,new B.cEV(d),new B.cEW(d),new B.cEX(d),e,e,new B.cEY(d))},
$S:312}
B.cEV.prototype={
$1(d){return this.a.a3Y(d,d.gem(),d.gdN(d))},
$S:68}
B.cEX.prototype={
$1(d){return this.a.a3Y(d,d.gem(),d.gdN(d))},
$S:232}
B.cEY.prototype={
$1(d){return this.a.a3Y(d,d.gem(),d.gdN(d))},
$S:124}
B.cEW.prototype={
$1(d){return this.a.a3Y(d,d.gem(),d.gdN(d))},
$S:199}
B.cEU.prototype={
$1(d){return this.a.a2m(d.a,C.dwE)},
$S:62}
B.cES.prototype={
$1(d){return this.a.a2m(d.a,C.dwF)},
$S:50}
B.cET.prototype={
$1(d){return this.a.a2m(d.a,C.dwH)},
$S:62}
B.cER.prototype={
$1(d){return this.a.a2m(d.a,C.dwG)},
$S:238}
B.cEJ.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.cEK.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.S=t.bQm()
t.alg()
w=t.bc
w.toString
v=t.at
v===$&&A.e()
t.go=w.au6(v)
v=t.bp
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
B.cDP(u,D.G,v,D.a_)}t.ZW(this.b,Math.max(t.at.a,t.gel().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.Hc(t,null,D.a_,w)},
$S:0}
B.cEL.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmW())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.cEM.prototype={
$0(){var w=this,v=w.a,u=v.bp
if(u!=null)u.aXV(w.e,v.gel().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cQ==null)v.aAH(w.e)},
$S:0}
B.cEN.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmW())!==!0}if(u)return
u=v.bp
if(u!=null)u.aXV(w.f,v.gel().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.aAH(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmW())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.cEI.prototype={
$0(){var w=this.a
w.bS=!1
if(w.d5)B.erd(w)
B.ke(w,!1)},
$S:0}
B.cEH.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.cEs.prototype={
$1(d){return d.b>=1},
$S:1258}
B.cEt.prototype={
$1(d){return d.a},
$S:1259}
B.cEu.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1260}
B.cEG.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.cEA.prototype={
$0(){return B.ke(this.a,!1)},
$S:0}
B.cEO.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.e()
if(v.a.a<=u.length){u=d.b
v=new A.bn(u,A.M(u).i("bn<1>")).aO(0,new B.cEP(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+93}
B.cEP.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:35}
B.cEQ.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.e()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:40}
B.cF1.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+94}
B.cF2.prototype={
$1(d){var w=this.a
return d.d.aSX(w.a,w.b,0)},
$S:z+95}
B.bC4.prototype={
$1(d){return 1-d},
$S:5}
B.bC5.prototype={
$1(d){return D.m.K(D.k.a6((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:65}
B.bC6.prototype={
$1(d){return d.c===this.a},
$S:z+96}
B.bC7.prototype={
$0(){return C.aon},
$S:z+97}
B.bCi.prototype={
$1(d){return d instanceof B.wQ&&d.b.W(0,this.a.gc5())},
$S:z+98}
B.bCh.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc5())
w.toString
return w},
$S:z+99}
B.bCm.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cV(0,d)},
$S:z+100}
B.bCn.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.j5(d,e)},
$S:34}
B.bCj.prototype={
$1(d){if(d.glH(d).gja())this.a.$1(d.glH(d))},
$S:z+101}
B.bCk.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.bCl.prototype={
$1(d){return this.a.$1(null)},
$S:172}
B.bCw.prototype={
$1(d){return!(d instanceof B.K1)},
$S:z+3}
B.bCC.prototype={
$0(){return B.e9N(this.a,!1)},
$S:z+103}
B.bCD.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc5()),r=w.c.bs()
if(s==null?r==null:s===r){u.H(0,t.gc5())
if(t.gja()&&w.d.u(0,new A.W(!1,!1))){v.c.n(0,t.gc5(),d)
if(!v.e.W(0,t.gc5()))v.f.E(0,t.gc5())
v.r=v.r+B.emB(d)
v.p(0)}}return d},
$S:z+104}
B.bCE.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc5()),t=this.c.bs()
if(u==null?t==null:u===t)w.H(0,v.gc5())
A.mp(d,e)},
$S:181}
B.bCz.prototype={
$1(d){return!this.a.e.W(0,d)},
$S:35}
B.bCA.prototype={
$2(d,e){return!this.a.e.W(0,d)},
$S:z+105}
B.bCB.prototype={
$2(d,e){return d+96+J.al(e.e)*8},
$S:z+106}
B.bCy.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wQ){w=d.a.Q
w===$&&A.e()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.cs(new A.bn(t,A.M(t).i("bn<1>")),x.S),s=u.d,t.v(0,new A.bn(s,A.M(s).i("bn<1>"))),t=A.cc(t,t.r,A.M(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Fh(r)}w.a=v
for(w=d.b,w=new A.ix(w,w.r,w.e),u=this.b;w.t();)u.Fh(w.d)}},
$S:z+8}
B.bCF.prototype={
$2(d,e){return d.b-e.b},
$S:z+107}
B.bCN.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mR:C.HB
else return C.zV},
$S:z+108}
B.bCK.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.HC
w=this.b
return this.a.$1(w[d].gbt().aU4(w[e-1].gbt()))},
$S:z+109}
B.bCH.prototype={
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
g.d.push(new B.jr(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.jr(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.jr(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.qi(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.jr(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.jr(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.jr(a0.a,u,a0.c,u))
break}w.qi(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.jr(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.jr(i,p.b,h,p.d))}break}w.qi(0,D.b.Z(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aXJ(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+110}
B.bCI.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.eBC().hg(0,D.b.Z(this.b,d,e))
for(w=new A.o0(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+111}
B.bCJ.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbt().aU4(w.gbt())},
$S:1261}
B.bCM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.rP(new Float64Array(2))
l.avl(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.c0n(t)>1.5){s=v+1
o.push(new A.anF(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.rP(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.anF(l.$1(w),e,u))
return o},
$S:z+112}
B.bCL.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a5(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.ZE(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.ZE(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1262}
B.e3i.prototype={
$0(){return this.b0x(this.b)},
b0x(d){var w=0,v=A.m(d),u,t=this,s,r,q
var $async$$0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("a3<0>").b(s)?s:A.dq(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S(){return this.b.i("a3<0>()")}};(function aliases(){var w=B.asm.prototype
w.b9i=w.m
w=B.as9.prototype
w.b94=w.m
w=B.at9.prototype
w.baf=w.m
w=B.alz.prototype
w.b81=w.m
w=B.atq.prototype
w.baw=w.m})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.al_.prototype,"gbF0","a2Z",10)
var q
v(q=B.ar2.prototype,"gaHM","bG2",0)
w(q,"gbm2","bm3",11)
w(q,"gbm4","bm5",32)
w(q,"gbm6","bm7",46)
w(q,"gbm0","bm1",47)
v(B.apE.prototype,"gbLk","bLl",0)
u(B,"fcK","eXf",9)
u(B,"fd9","eY2",9)
v(q=B.aqr.prototype,"gayq","bho",0)
v(q,"gay8","a_9",2)
v(q,"gbVT","Ts",2)
v(q=B.apy.prototype,"gayu","ayv",0)
v(q,"gbdK","bdL",0)
v(q,"gbuL","buM",0)
w(q,"gblk","bll",10)
v(q,"gbRo","aM_",0)
v(q,"gbgP","H5",2)
v(q,"gaDj","Ch",2)
v(q,"gbel","bem",0)
v(q,"gbeU","beV",0)
v(q,"gbLg","bLh",0)
w(q,"gbhX","a_e",25)
t(q,"gbhH",0,4,null,["$4"],["bhI"],26,0,0)
v(q,"gbh_","H7",2)
v(q,"gbuN","aDW",0)
v(q,"gaxh","beq",0)
s(B,"ff2","f2Y",114)
w(q=B.Ys.prototype,"gbE5","bE6",51)
w(q,"gbE7","bE8",52)
w(q,"gbE3","bE4",53)
w(q,"gbK5","bK6",15)
w(q,"gbE9","aH1",15)
v(q,"gR1","bE_",0)
w(q,"gbK3","bK4",11)
v(q,"gR2","bE0",0)
v(q,"gajh","bE1",0)
w(B.al3.prototype,"gbHh","bHi",60)
v(B.acP.prototype,"gev","m",0)
t(B.A1.prototype,"gcen",0,3,null,["$3"],["ceo"],63,0,0)
r(B,"faI",4,null,["$4"],["eZR"],115,0)
v(B.C0.prototype,"gaK_","bMq",0)
v(q=B.amR.prototype,"gaku","a3L",0)
v(q,"gaJe","bKl",0)
v(q,"gaJ8","bJU",0)
w(q,"gbJl","bJm",8)
t(B.aFH.prototype,"gzO",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aSE","a9"],102,0,0)
r(B,"feV",1,null,["$1$1","$1"],["exq",function(d){return B.exq(d,x.z)}],77,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.eR,[B.bDy,B.GE,B.aCV,B.a18,B.awr,B.al4,B.acO,B.bC3,B.EZ,B.a4D,B.a4o,B.a43,B.aFL,B.QH,B.QI,B.rs,B.ZG,B.qj,B.ou,B.QG,B.bC2,B.acT,B.lY])
u(A.T,[B.bsh,B.IC,B.bg,B.Jc,B.lH,B.kG,B.aet,B.Fj,B.aEN,B.QB,B.AE,B.J6,B.C3,B.ng,B.Rj,B.ahw,B.EX,B.rr,B.K0,B.cFK,B.bCZ,B.tB,B.EY,B.h8,B.QE,B.bAZ,B.a3o,B.bB7,B.vd,B.a12,B.c_U,B.bCP,B.aaf,B.bCq,B.bCp,B.ZB,B.bCf,B.acQ,B.Uc,B.aZV,B.cDe,B.aoh,B.aVL,B.Uh,B.cCO,B.qM,B.cds,B.bCg,B.cDd,B.c79,B.K2,B.nO,B.ZA,B.aFG,B.bCS,B.bCT,B.acW,B.C1,B.acY,B.aFM,B.bCU,B.cEr,B.bCW,B.acZ,B.bCV,B.bCY,B.bCX,B.bD_,B.bRN,B.acN,B.aFz,B.QD,B.wQ,B.aFA,B.aFD,B.aFE,B.yR,B.bCt,B.K1,B.yS,B.aFH,B.bCx,B.aFJ,B.yT,B.jr,B.QF,B.kr,B.rt,B.qk,B.acV])
u(A.bD,[B.bgx,B.bgA,B.bgB,B.bgz,B.dPs,B.dVy,B.ce8,B.ce9,B.dWx,B.dWy,B.dWz,B.bqQ,B.bqS,B.dVE,B.dVF,B.cqe,B.cqg,B.cqn,B.e2c,B.e2a,B.e2b,B.e6_,B.e5C,B.e5D,B.e5F,B.dLd,B.dLe,B.dLj,B.dLi,B.dLf,B.dLg,B.dLh,B.dL9,B.dLa,B.dL8,B.dLb,B.cFT,B.bbP,B.dSt,B.dSu,B.d1w,B.d1E,B.e1J,B.dQj,B.dQi,B.dvB,B.duS,B.dv4,B.dv3,B.dv_,B.dv1,B.dv5,B.dv6,B.duW,B.duT,B.dvc,B.duJ,B.duK,B.dvu,B.dvn,B.cWt,B.cWu,B.cWc,B.cWh,B.cVf,B.cWC,B.cWk,B.cWi,B.cWr,B.cVx,B.cVm,B.cVl,B.cVk,B.cVg,B.cVi,B.cVh,B.cVW,B.cVX,B.cVR,B.cVQ,B.cVP,B.cVy,B.cWx,B.cWd,B.cWe,B.cW7,B.cW6,B.cW5,B.cVO,B.cVH,B.cVI,B.cVB,B.cVL,B.cVA,B.cWO,B.cX1,B.cWZ,B.dV9,B.dPI,B.dPJ,B.dPK,B.dJd,B.dJe,B.cRH,B.cso,B.bCc,B.bC9,B.e3Q,B.e4_,B.bD1,B.bD2,B.bD4,B.bD7,B.cD7,B.cD_,B.cD9,B.cDa,B.cD5,B.cD0,B.cD1,B.cDc,B.cDt,B.cDv,B.dTX,B.bB4,B.bB1,B.bB2,B.bB0,B.bB5,B.bB6,B.bB8,B.e3C,B.cDD,B.c_W,B.c_Y,B.c_V,B.dOt,B.bCv,B.cDw,B.cDy,B.cDx,B.cDA,B.cFJ,B.cDh,B.cDi,B.cDj,B.cDk,B.cDl,B.cDq,B.cDg,B.cDp,B.cDT,B.cDW,B.cDR,B.cDS,B.cDU,B.cDL,B.cDM,B.cDN,B.cDO,B.cDQ,B.cDX,B.cDV,B.cDF,B.cE5,B.cE7,B.cEf,B.cEg,B.cE9,B.cEa,B.cEd,B.cEe,B.cEl,B.cEm,B.cEj,B.cFE,B.cFF,B.cFD,B.cFt,B.cFu,B.cFv,B.cFb,B.cFc,B.cFd,B.cFn,B.cFo,B.cFp,B.cFl,B.cFm,B.cFk,B.cFe,B.cFh,B.cFi,B.cFj,B.cFf,B.cFg,B.cFr,B.cFq,B.cFH,B.cF6,B.cFz,B.cFC,B.cFA,B.cFG,B.cFw,B.bCr,B.cEv,B.cEw,B.cEx,B.cEy,B.cEF,B.cF_,B.cEV,B.cEX,B.cEY,B.cEW,B.cEU,B.cES,B.cET,B.cER,B.cEs,B.cEt,B.cEO,B.cEP,B.cF1,B.cF2,B.bC4,B.bC5,B.bC6,B.bCi,B.bCh,B.bCm,B.bCj,B.bCl,B.bCw,B.bCD,B.bCz,B.bCy,B.bCN,B.bCH,B.bCI,B.bCL])
u(A.c3,[B.dXA,B.bu9,B.dVx,B.dF7,B.dF6,B.dF5,B.bqR,B.cqf,B.cqj,B.cqk,B.cqi,B.cql,B.cqh,B.cqm,B.cqo,B.cqp,B.cqq,B.cqr,B.dL3,B.dL4,B.dL6,B.dL7,B.dL5,B.dL0,B.dXt,B.d1u,B.d1v,B.d1x,B.d1y,B.d1z,B.d1A,B.d1C,B.d1B,B.dK9,B.dKa,B.bWh,B.bXu,B.bXv,B.dvA,B.duR,B.duF,B.duP,B.duQ,B.duH,B.duG,B.dv7,B.dvf,B.duZ,B.dv0,B.duY,B.duX,B.duU,B.duV,B.dvb,B.dva,B.dv9,B.duL,B.duM,B.duN,B.duI,B.dvk,B.dvl,B.dvj,B.dvm,B.dvi,B.dvs,B.dvt,B.dvh,B.dvv,B.dvw,B.dvx,B.dvy,B.dvz,B.dvg,B.dvo,B.dvp,B.dvq,B.dvr,B.cWa,B.cWb,B.cVY,B.cVe,B.cWv,B.cWg,B.cWz,B.cVZ,B.cW_,B.cX2,B.cWf,B.cWj,B.cWl,B.cWm,B.cWn,B.cWo,B.cWp,B.cWq,B.cWs,B.cVn,B.cVo,B.cVp,B.cVq,B.cVr,B.cVs,B.cVt,B.cVj,B.cVu,B.cVv,B.cVw,B.cVS,B.cVT,B.cVU,B.cVV,B.cWA,B.cWD,B.cVz,B.cW3,B.cW4,B.cW0,B.cW1,B.cW2,B.cW8,B.cW9,B.cWB,B.cWw,B.cVF,B.cVE,B.cVG,B.cVD,B.cVJ,B.cVC,B.cVK,B.cVM,B.cVN,B.cWL,B.cWM,B.cWN,B.cWP,B.cWK,B.cWQ,B.cWV,B.cWJ,B.cWX,B.cWI,B.cWH,B.cX_,B.cX0,B.cWR,B.cWS,B.cWT,B.cWG,B.cWU,B.cWE,B.cWF,B.e5i,B.dJg,B.dJh,B.dJi,B.dJf,B.dJj,B.dJk,B.dJl,B.dJm,B.cRG,B.cRE,B.cRI,B.cRF,B.c5m,B.cu4,B.bCd,B.bCa,B.bC8,B.bCo,B.bD3,B.bD5,B.cD6,B.cDb,B.cD8,B.cD3,B.cD2,B.cD4,B.cDs,B.cDu,B.bsV,B.bB3,B.e3E,B.dOs,B.bCe,B.cDB,B.cDz,B.bCR,B.cDf,B.cDH,B.cDI,B.c7a,B.cEo,B.cEb,B.cE3,B.cE1,B.cE2,B.cEk,B.cEh,B.cDY,B.cEi,B.cE_,B.cE0,B.cEq,B.cFa,B.cFs,B.cF3,B.cF4,B.cFB,B.cFI,B.cED,B.cEE,B.cEz,B.cEC,B.cEB,B.cEJ,B.cEK,B.cEL,B.cEM,B.cEN,B.cEI,B.cEH,B.cEG,B.cEA,B.cEQ,B.bC7,B.bCk,B.bCC,B.e3i])
u(A.U,[B.az2,B.a6X,B.aT1,B.aQQ,B.aR2,B.aVX,B.PO,B.aD5,B.aDJ,B.az5,B.aT0,B.aNV,B.akf,B.aR1,B.aU5,B.aQ0,B.aOD,B.aiF,B.al8,B.aiM,B.aQR,B.az3,B.az4,B.aT3,B.akh,B.aR4,B.aqT,B.aQ2,B.aVZ,B.aT2,B.aiN,B.akg,B.aR3,B.aVY,B.aqS,B.aQ1,B.aOE,B.alG,B.b3t,B.MA,B.U2,B.aNZ,B.ak4,B.aZl,B.aZn,B.aZm,B.aTY,B.Nh,B.aih,B.a2c,B.aaF,B.axG,B.axI,B.a0F,B.a0J,B.LX,B.aBJ,B.aD1,B.aTs])
u(A.cn,[B.cFL,B.bsu,B.dYC,B.cqF,B.c97,B.cqL,B.dF8,B.cMs,B.e5E,B.e1L,B.dL2,B.dL1,B.dLc,B.d1D,B.duO,B.dv2,B.dvd,B.dve,B.dv8,B.cWy,B.cWW,B.cWY,B.e3c,B.e5j,B.cRJ,B.cMv,B.bD6,B.bB_,B.bB9,B.bBa,B.e3F,B.cDC,B.cDE,B.c_X,B.bCQ,B.bOE,B.bOF,B.cDr,B.cDm,B.cDn,B.cDo,B.cDG,B.cEp,B.cE6,B.cE4,B.cE8,B.cEc,B.cF5,B.cF8,B.cF7,B.cFy,B.cFx,B.bCs,B.cF0,B.cEZ,B.cEu,B.bCn,B.bCE,B.bCA,B.bCB,B.bCF,B.bCK,B.bCJ,B.bCM])
u(A.R,[B.Sx,B.Py,B.agK,B.S1,B.SD,B.MC,B.LS,B.L4,B.SC,B.Cn,B.a7g,B.abn,B.aaW,B.al2,B.acX,B.Ms,B.ZF])
u(A.Z,[B.b1N,B.al_,B.ar2,B.apE,B.b1X,B.asm,B.aqr,B.apy,B.b1W,B.aph,B.as9,B.at9,B.alz,B.al3,B.aVM,B.b3D,B.atq])
u(A.bx,[B.aW4,B.aZr,B.aSx,B.a2q])
t(B.aO1,B.asm)
t(B.afY,B.Cn)
t(B.aNo,B.as9)
t(B.aTP,B.at9)
t(B.csn,A.AV)
u(B.rr,[B.aFC,B.aFB])
u(A.aQ,[B.K_,B.A1])
t(B.bD0,B.bCZ)
t(B.aVI,B.tB)
t(B.aVK,B.EY)
t(B.b4o,B.h8)
t(B.MX,B.b4o)
t(B.acS,B.QE)
t(B.Ys,B.alz)
t(B.aRb,A.n2)
t(B.aIQ,B.bCq)
u(A.mX,[B.acP,B.aVW])
t(B.aFK,B.A1)
u(A.b6,[B.xq,B.ahl])
t(B.C0,A.ahs)
t(B.rU,B.aoh)
t(B.MW,B.qM)
t(B.aVJ,A.cU)
t(B.aVV,A8.ahb)
t(B.amR,B.atq)
t(B.aFN,B.bCU)
t(B.ad_,B.bCW)
t(B.aFO,B.bCY)
t(B.aFI,B.aFD)
u(B.yS,[B.acU,B.ZC])
w(B.asm,A.eB)
w(B.as9,As.f6)
w(B.at9,As.f6)
v(B.b4o,B.bCt)
w(B.alz,A.iO)
w(B.atq,A.iO)})()
A.bm(b.typeUniverse,JSON.parse('{"az2":{"U":[],"h":[]},"a6X":{"U":[],"h":[]},"aT1":{"U":[],"h":[]},"aQQ":{"U":[],"h":[]},"aR2":{"U":[],"h":[]},"aVX":{"U":[],"h":[]},"PO":{"U":[],"h":[]},"aD5":{"U":[],"h":[]},"aDJ":{"U":[],"h":[]},"az5":{"U":[],"h":[]},"aT0":{"U":[],"h":[]},"aNV":{"U":[],"h":[]},"akf":{"U":[],"h":[]},"aR1":{"U":[],"h":[]},"aU5":{"U":[],"h":[]},"aQ0":{"U":[],"h":[]},"aOD":{"U":[],"h":[]},"aiF":{"U":[],"h":[]},"al8":{"U":[],"h":[]},"aiM":{"U":[],"h":[]},"aQR":{"U":[],"h":[]},"az3":{"U":[],"h":[]},"az4":{"U":[],"h":[]},"aT3":{"U":[],"h":[]},"akh":{"U":[],"h":[]},"aR4":{"U":[],"h":[]},"aqT":{"U":[],"h":[]},"aQ2":{"U":[],"h":[]},"aVZ":{"U":[],"h":[]},"aT2":{"U":[],"h":[]},"aiN":{"U":[],"h":[]},"akg":{"U":[],"h":[]},"aR3":{"U":[],"h":[]},"aVY":{"U":[],"h":[]},"aqS":{"U":[],"h":[]},"aQ1":{"U":[],"h":[]},"aOE":{"U":[],"h":[]},"alG":{"U":[],"h":[]},"b3t":{"U":[],"h":[]},"MA":{"U":[],"h":[]},"U2":{"U":[],"h":[]},"aNZ":{"U":[],"h":[]},"ak4":{"U":[],"h":[]},"Sx":{"R":[],"h":[]},"b1N":{"Z":["Sx"]},"aZl":{"U":[],"h":[]},"aZn":{"U":[],"h":[]},"aZm":{"U":[],"h":[]},"aTY":{"U":[],"h":[]},"Nh":{"U":[],"h":[]},"aih":{"U":[],"h":[]},"a2c":{"U":[],"h":[]},"Py":{"R":[],"h":[]},"agK":{"R":[],"h":[]},"al_":{"Z":["Py"]},"ar2":{"Z":["agK"]},"aaF":{"U":[],"h":[]},"aW4":{"bx":[],"aQ":[]},"S1":{"R":[],"h":[]},"apE":{"Z":["S1"]},"SD":{"R":[],"h":[]},"b1X":{"Z":["SD"]},"axG":{"U":[],"h":[]},"axI":{"U":[],"h":[]},"a0F":{"U":[],"h":[]},"a0J":{"U":[],"h":[]},"LX":{"U":[],"h":[]},"MC":{"R":[],"h":[]},"aO1":{"Z":["MC"]},"LS":{"R":[],"h":[]},"aqr":{"Z":["LS"]},"L4":{"R":[],"h":[]},"apy":{"Z":["L4"]},"aBJ":{"U":[],"h":[]},"SC":{"R":[],"h":[]},"ahw":{"bG":[]},"b1W":{"Z":["SC"]},"Cn":{"R":[],"h":[]},"aph":{"Z":["Cn<1,2>"]},"afY":{"Cn":["1","fJ<1>"],"R":[],"h":[],"Cn.T":"1","Cn.S":"fJ<1>"},"a7g":{"R":[],"h":[]},"aNo":{"Z":["a7g"]},"aZr":{"bx":[],"aQ":[]},"abn":{"R":[],"h":[]},"aTP":{"Z":["abn"]},"aSx":{"bx":[],"aQ":[]},"aD1":{"U":[],"h":[]},"K_":{"aQ":[]},"aFC":{"rr":[]},"aFB":{"rr":[]},"MX":{"h8":[]},"aVI":{"tB":[]},"aVK":{"EY":[]},"acS":{"QE":[]},"aaW":{"R":[],"h":[]},"Ys":{"Z":["aaW"]},"aTs":{"U":[],"h":[]},"aRb":{"n2":["n3"],"n2.T":"n3"},"al2":{"R":[],"h":[]},"al3":{"Z":["al2"]},"acX":{"R":[],"h":[]},"aVM":{"Z":["acX"]},"Ms":{"R":[],"h":[]},"b3D":{"Z":["Ms"]},"acP":{"aQ":[]},"aFK":{"A1":["qk"],"aQ":[],"A1.T":"qk"},"A1":{"aQ":[]},"xq":{"b6":["1"],"K":["1"],"cj":["1"],"N":["1"],"b6.E":"1","N.E":"1"},"C0":{"aQ":[]},"rU":{"aoh":[]},"MW":{"qM":[]},"ZF":{"R":[],"h":[]},"aVW":{"aQ":[]},"aVJ":{"cU":[],"cY":[],"h":[]},"a2q":{"bx":[],"aQ":[]},"aVV":{"dy":["d8"],"aQ":[]},"amR":{"Z":["ZF"]},"wQ":{"yQ":[]},"QD":{"yQ":[]},"aFA":{"yQ":[]},"aFD":{"bG":[]},"aFI":{"bG":[]},"K1":{"e9O":[],"h8":[]},"eO4":{"e9O":[],"h8":[]},"acU":{"yS":[]},"ZC":{"yS":[]},"ahl":{"b6":["1"],"K":["1"],"cj":["1"],"N":["1"],"b6.E":"1","N.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.D
return{T:w("AE"),fg:w("oW<C>"),jS:w("oW<p>"),gS:w("k4"),b6:w("uC"),M:w("a6<c,T>"),l:w("a6<c,c>"),_:w("c1<c>"),bE:w("B7"),in:w("k6"),mj:w("a3<bv>"),gE:w("a3<kr>"),g6:w("a3<C>"),g7:w("a3<@>"),c4:w("a3<on?>"),hh:w("a3<kr?>"),p8:w("a3<~>"),g4:w("dz<p,F>"),mv:w("dz<p,K<bg>>"),dm:w("kG"),B:w("on"),V:w("o<bw>"),W:w("o<F>"),mo:w("o<mZ>"),lu:w("o<j3>"),I:w("o<j6>"),lE:w("o<a3<K<ng>>>"),en:w("o<a3<@>>"),hV:w("o<hP>"),fR:w("o<iV<Z<R>>>"),gA:w("o<Jc>"),Z:w("o<kG>"),k:w("o<fS>"),E:w("o<K<c>>"),mN:w("o<K<c?>>"),nD:w("o<b2<h8,p>>"),J:w("o<S<c,T>>"),c:w("o<S<c,@>>"),n:w("o<bg>"),oG:w("o<aEN>"),A:w("o<QB>"),eV:w("o<au>"),v:w("o<dJ>"),nS:w("o<aFE>"),jz:w("o<acQ>"),hs:w("o<yR>"),G:w("o<h8>"),bG:w("o<ZB>"),nN:w("o<EY>"),jf:w("o<rt>"),d:w("o<jr>"),U:w("o<hu>"),jn:w("o<+direction,length(lY,p)>"),ka:w("o<+numero,texto(c,c)>"),oP:w("o<+texto,titulo(c,c)>"),gC:w("o<+fim,inicio(O,O)>"),if:w("o<+itens,nota,titulo(K<c>,c,c)>"),jm:w("o<+page,rect,scale(h8,ac,O)>"),o3:w("o<+dir,end,start(lY,p,p)>"),m0:w("o<+index,pageNumber,text(a12,p,CU<kr>)>"),db:w("o<+fim,inicio,palavra(p,p,c)>"),bR:w("o<+nivel,pagina,titulo(p,p,c)>"),aF:w("o<+fim,inicio,linha,trecho(p,p,p,c)>"),oR:w("o<ac>"),fh:w("o<am>"),s:w("o<c>"),mH:w("o<bq>"),dg:w("o<v>"),lg:w("o<GE>"),R:w("o<ng>"),p:w("o<h>"),u:w("o<O>"),t:w("o<p>"),dM:w("o<T?>"),mf:w("o<c?>"),f7:w("o<~()>"),i5:w("o<~(wd,ac,h8)>"),bp:w("aV"),eM:w("rj<h8,p>"),fO:w("rj<kr,K<+bounds,direction,text(jr,lY,c)>>"),at:w("ci<Ys>"),C:w("ci<Z<R>>"),oJ:w("K<bg>"),fA:w("K<yR>"),kV:w("K<EY>"),L:w("K<ng>"),j:w("K<@>"),f4:w("K<p>"),ik:w("aq"),bF:w("b2<h8,p>"),gc:w("b2<c,c>"),p4:w("b2<p,h8>"),ea:w("S<c,@>"),f:w("S<@,@>"),Y:w("S<T?,@>"),gQ:w("ab<c,c>"),aD:w("n3"),md:w("d8"),w:w("de"),P:w("bv"),K:w("T"),ay:w("vd"),x:w("tB"),bU:w("yQ"),gk:w("wQ"),cl:w("acQ"),eZ:w("yR"),jy:w("h8"),g0:w("e9O"),ni:w("yS"),a:w("kr"),mq:w("rt"),pc:w("qk"),jP:w("jr"),kz:w("eO9"),hm:w("nP"),ec:w("C6"),mI:w("vg"),kg:w("+(S<T?,@>,aV?)"),lf:w("+priority,token(acT,EY)"),jM:w("+autoDetect,links,page(C,K<emA>,h8)"),mW:w("ac"),F:w("ow"),r:w("ax"),pe:w("aet"),ip:w("Rj"),gi:w("cv<c>"),p6:w("afY<d8>"),N:w("c"),cF:w("jb<n3>"),hU:w("agT"),e:w("aN<q>"),b:w("aN<O>"),ev:w("iE"),b4:w("m4<rt>"),hO:w("ahl<jr>"),O:w("z<c>"),hy:w("z<a18>"),eu:w("es<C>"),eg:w("ng"),bm:w("X<K<c>>"),ad:w("X<bg>"),iE:w("X<QB>"),kq:w("X<+texto,titulo(c,c)>"),m1:w("X<+itens,nota,titulo(K<c>,c,c)>"),nn:w("X<c>"),ci:w("X<ng>"),fT:w("X<p>"),l9:w("h"),jV:w("bK<C>"),jk:w("bK<@>"),ck:w("bK<h8?>"),h:w("bK<~>"),gX:w("ak3<aV>"),g5:w("b0<C>"),j_:w("b0<@>"),oj:w("b0<h8?>"),aq:w("b0<c?>"),D:w("b0<~>"),ll:w("er0"),jp:w("xq<qk>"),fL:w("Uh"),dd:w("rU<vd>"),n5:w("rU<O>"),m:w("qM"),cu:w("MW"),m8:w("eVi"),oh:w("MX"),gd:w("aVL"),eb:w("aoh"),q:w("fE"),jx:w("hH"),fv:w("a43"),be:w("jz<acV>"),kK:w("jz<+bounds,direction,text(jr,lY,c)>"),mr:w("jz<eVi>"),gT:w("oN<kr>"),hR:w("cg<F?>"),y:w("C"),i:w("O"),z:w("@"),S:w("p"),go:w("y7?"),o:w("IC?"),cw:w("on?"),iq:w("K<kG>?"),g:w("K<@>?"),X:w("T?"),ld:w("K0?"),ds:w("QE?"),jK:w("h8?"),cq:w("QF?"),Q:w("kr?"),gx:w("ax?"),ju:w("Rj?"),jv:w("c?"),l6:w("CU<tB>?"),eG:w("MW?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wQ)")}})();(function constants(){var w=a.makeConstList
C.aC2=new B.awr(0,"salvar")
C.WE=new B.awr(1,"remover")
C.aCT=new A.fl(0.07,A.D("fl<O>"))
C.cB4=w([],x.A)
C.lZ=new B.AE("",C.cB4,"")
C.aIh=new A.aC(A2.pQ,D.aD,A2.pQ,D.aD)
C.aJk=new A.aE(0,1/0,0,220)
C.aJo=new A.aE(0,1/0,200,1/0)
C.aJy=new A.aE(19,1/0,19,1/0)
C.aK0=new A.u(D.x,null,null,Bq.x9,null,null,D.l)
C.aIW=new A.bs(F.KG,D.A,D.A,D.A)
C.aLj=new A.u(D.L,null,C.aIW,null,null,null,D.l)
C.b_4=new A.F(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.XU=new A.u(C.b_4,null,null,D.jV,null,null,D.l)
C.aLX=new A.u(D.x,null,C7.Xm,null,null,null,D.l)
C.djo=new A.q(2,2)
C.tU=new A.bw(2,D.am,D.cI,C.djo,4)
C.aNF=new A.q9(A.exO(),A.D("q9<p>"))
C.aOJ=new B.aFI()
C.C4=new B.acY()
C.aOK=new B.aFN()
C.C5=new B.C1()
C.aOL=new B.aFO()
C.aPd=new B.ahw()
C.bBx=new B.aaF("volume",32,D.f,null)
C.aSp=new A.cS(D.v,null,null,C.bBx,null)
C.aUi=new A.F(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aUA=new A.F(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aWE=new A.F(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.a_2=new A.F(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aYr=new A.F(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aYX=new A.F(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Mh=new A.F(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.b_w=new A.ft(D.oP,!0,null,null)
C.P8=new A.ah(62374,"MaterialIcons",!1)
C.bA2=new A.a9(C.P8,44,D.m7,null,null,null)
C.aRp=new A.cS(D.v,null,null,C.bA2,null)
C.b_E=new A.ft(C5.nu,!0,C.aRp,null)
C.a03=new A.Xh(2,"active")
C.a0z=new A.aP(72e4)
C.b5X=new A.P(0,42,0,42)
C.b5Y=new A.P(0,4,0,36)
C.b6b=new A.P(10,10,10,6)
C.b6j=new A.P(12,10,14,10)
C.b6r=new A.P(12,6,4,6)
C.b6s=new A.P(12,7,8,7)
C.b6Q=new A.P(14,9,16,9)
C.b6Z=new A.P(16,10,16,12)
C.b78=new A.P(16,12,16,36)
C.b7k=new A.P(16,16,16,20)
C.a1r=new A.P(16,4,16,36)
C.b7I=new A.P(16,8,16,110)
C.b7L=new A.P(16,8,8,8)
C.b7M=new A.P(16,9,16,9)
C.b7Q=new A.P(18,13,18,16)
C.Nx=new A.P(18,20,18,20)
C.b8e=new A.P(20,14,20,14)
C.b8f=new A.P(20,14,20,22)
C.b8i=new A.P(20,16,10,8)
C.b8x=new A.P(20,8,16,12)
C.b9h=new A.P(32,0,0,0)
C.b9l=new A.P(46,20,18,24)
C.b9G=new A.P(8,2,8,4)
C.a25=new A.P(8,8,16,4)
C.b9R=new A.P(1/0,1/0,1/0,1/0)
C.wH=new A.v(!0,D.bV,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.etB=new A.H("IDEIA CENTRAL",null,C.wH,null,null,null,null,null,null,null,null)
C.baw=new A.aR(1,D.O,C.etB,null)
C.axg=new A.v(!0,D.cO,null,null,null,null,11,D.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehE=new A.H("ANOTA\xc7\xd5ES",null,C.axg,null,null,null,null,null,null,null,null)
C.baI=new A.aR(8,D.O,C.ehE,null)
C.ewU=new A.H("Anota\xe7\xe3o do grifo",null,Al.wC,null,null,null,null,null,null,null,null)
C.aVM=new A.F(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.e2Z=new A.v(!0,C.aVM,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ep0=new A.H("Salva junto do trecho, na sua conta.",null,C.e2Z,null,null,null,null,null,null,null,null)
C.cp2=w([C.ewU,C.ep0],x.p)
C.b0n=new A.eg(D.C,D.d,D.e,D.n,null,D.j,null,0,C.cp2,null)
C.baR=new A.aR(1,D.O,C.b0n,null)
C.e8W=new A.v(!0,D.c0,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.epB=new A.H("Grifo pronto",null,C.e8W,null,null,null,null,null,null,null,null)
C.bbn=new A.aR(1,D.O,C.epB,null)
C.ena=new A.H("PEGADINHAS DO ARTIGO",null,C.wH,null,null,null,null,null,null,null,null)
C.bc7=new A.aR(1,D.O,C.ena,null)
C.bqA=new A.ah(58041,"MaterialIcons",!1)
C.a3j=new A.ah(58128,"MaterialIcons",!1)
C.br0=new A.ah(58887,"MaterialIcons",!1)
C.a3K=new A.ah(61378,"MaterialIcons",!1)
C.brA=new A.ah(61487,"MaterialIcons",!1)
C.brD=new A.ah(61572,"MaterialIcons",!0)
C.brN=new A.ah(61713,"MaterialIcons",!1)
C.brZ=new A.ah(61877,"MaterialIcons",!1)
C.a3T=new A.ah(62080,"MaterialIcons",!1)
C.bsh=new A.ah(62163,"MaterialIcons",!1)
C.a3Z=new A.ah(62472,"MaterialIcons",!1)
C.bsA=new A.ah(62600,"MaterialIcons",!1)
C.ES=new A.ah(984862,"MaterialIcons",!1)
C.btb=new A.a9(AQ.OM,20,D.f,null,null,null)
C.bth=new A.a9(D.dv,21,D.bV,null,null,null)
C.btn=new A.a9(Bv.lr,null,null,null,null,null)
C.bqD=new A.ah(58060,"MaterialIcons",!1)
C.btw=new A.a9(C.bqD,null,null,null,null,null)
C.btR=new A.a9(W.mn,20,D.bV,null,null,null)
C.bu_=new A.a9(An.v6,56,D.o,null,null,null)
C.brc=new A.ah(61153,"MaterialIcons",!1)
C.bu6=new A.a9(C.brc,null,null,null,null,null)
C.buN=new A.a9(D.mp,46,D.bV,null,null,null)
C.buT=new A.a9(AH.po,null,A5.Cq,null,null,null)
C.brP=new A.ah(61737,"MaterialIcons",!0)
C.buU=new A.a9(C.brP,null,null,null,null,null)
C.bv_=new A.a9(C.ES,23,D.bV,null,null,null)
C.a4A=new A.a9(D.cQ,26,null,null,null,null)
C.bsI=new A.ah(62686,"MaterialIcons",!1)
C.a4J=new A.a9(C.bsI,null,null,null,null,null)
C.bvY=new A.a9(D.r9,20,D.bV,null,null,null)
C.bwE=new A.a9(D.dL,20,A5.Cq,null,null,null)
C.bwG=new A.a9(Bj.ra,22,D.f,null,null,null)
C.bxb=new A.a9(D.co,44,D.a3,null,null,null)
C.bxt=new A.a9(D.cW,20,D.bV,null,null,null)
C.bxC=new A.a9(C.a3j,20,D.c0,null,null,null)
C.bxN=new A.a9(D.du,34,D.f,null,null,null)
C.bsH=new A.ah(62684,"MaterialIcons",!1)
C.a55=new A.a9(C.bsH,null,null,null,null,null)
C.a57=new A.a9(D.uX,null,null,null,null,null)
C.byL=new A.a9(BM.nM,20,D.f,null,null,null)
C.bz5=new A.a9(D.dL,18,A5.Cq,null,null,null)
C.bzi=new A.a9(BV.P6,null,null,null,null,null)
C.bzj=new A.a9(D.a40,null,null,null,null,null)
C.bA4=new A.a9(B9.z1,52,D.o,null,null,null)
C.bqC=new A.ah(58059,"MaterialIcons",!1)
C.bAA=new A.a9(C.bqC,null,null,null,null,null)
C.a5n=new A.a9(Cf.jz,null,D.cZ,null,null,null)
C.bAU=new A.a9(AH.po,null,D.cq,null,null,null)
C.bBZ=new B.PO(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.bC_=new B.PO(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.av=new B.aCV(0,"essencial")
C.bI=new B.aCV(1,"alta")
C.bCi=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cg,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.mh,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.jU,!0,null,null,null,null,null)
C.bCv=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.bCH=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Bh.zT,!0,null,null,null,null,null)
C.bD2=new A.cz(0.22,0.95,D.aw)
C.bD3=new A.cz(0,0.5,D.ad)
C.bD5=new A.cz(0.12,0.42,D.ce)
C.bD7=new A.cz(0.35,0.75,D.ad)
C.bDk=new A.cz(0,0.3,D.aw)
C.bDn=new A.cz(0,0.12,D.ad)
C.dZa=new AS.vq(0.32)
C.bDs=new A.cz(0.34,1,C.dZa)
C.bDt=new A.cz(0.08,0.5,D.fc)
C.bDu=new A.cz(0.16,0.9,Cj.TZ)
C.bDx=new A.cz(0.55,1,D.ad)
C.c9J=w([D.oT,H.lf],x.W)
C.c3D=new A.b1(D.aN,D.b5,D.P,C.c9J,null,null)
C.aWv=new A.F(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cpl=w([D.m4,D.o,C.aWv],x.W)
C.c46=new A.b1(D.aN,D.b5,D.P,C.cpl,null,null)
C.c5j=new A.Q4(D.ql,A.D("Q4<@>"))
C.c62=w([1],x.u)
C.fvA=new B.lH("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.fvx=new B.lH("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.fvp=new B.lH("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.fvo=new B.lH("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.fvy=new B.lH("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.fvw=new B.lH("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.fvG=new B.lH("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.fvu=new B.lH("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.fvB=new B.lH("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.fvF=new B.lH("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.fvE=new B.lH("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.fvv=new B.lH("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.fvt=new B.lH("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.fvz=new B.lH("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.fvr=new B.lH("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.fvq=new B.lH("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.fvn=new B.lH("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.fvC=new B.lH("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.fvs=new B.lH("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.fvD=new B.lH("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a72=w([C.fvA,C.fvx,C.fvp,C.fvo,C.fvy,C.fvw,C.fvG,C.fvu,C.fvB,C.fvF,C.fvE,C.fvv,C.fvt,C.fvz,C.fvr,C.fvq,C.fvn,C.fvC,C.fvs,C.fvD],A.D("o<lH>"))
C.bqz=new A.ah(58040,"MaterialIcons",!0)
C.bv7=new A.a9(C.bqz,16,null,null,null,null)
C.euN=new A.H("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aNu=new Q.oW(0,C.bv7,C.euN,x.jS)
C.bxO=new A.a9(Am.EE,16,null,null,null,null)
C.eh_=new A.H("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aNw=new Q.oW(1,C.bxO,C.eh_,x.jS)
C.caK=w([C.aNu,C.aNw],A.D("o<oW<p>>"))
C.aPs=new B.aRb()
C.ccD=w([C.aPs],A.D("o<n2<@>>"))
C.es1=new A.H("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aNx=new Q.oW(!0,null,C.es1,x.fg)
C.ehM=new A.H("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aNz=new Q.oW(!1,null,C.ehM,x.fg)
C.chZ=w([C.aNx,C.aNz],A.D("o<oW<C>>"))
C.aon=new B.qj("unknown",0,"unknown")
C.dwa=new B.qj("xyz",1,"xyz")
C.dw3=new B.qj("fit",2,"fit")
C.dw7=new B.qj("fith",3,"fitH")
C.dw9=new B.qj("fitv",4,"fitV")
C.dw8=new B.qj("fitr",5,"fitR")
C.dw4=new B.qj("fitb",6,"fitB")
C.dw5=new B.qj("fitbh",7,"fitBH")
C.dw6=new B.qj("fitbv",8,"fitBV")
C.cpd=w([C.aon,C.dwa,C.dw3,C.dw7,C.dw9,C.dw8,C.dw4,C.dw5,C.dw6],A.D("o<qj>"))
C.aMh=new A.bw(0,D.am,D.xX,D.hI,32)
C.abV=w([C.aMh],x.V)
C.cXZ=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dBm=new E.hu("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cXZ,"",Cl.a3F,D.t,null,D.t)
C.cCh=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dBt=new E.hu("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cCh,"",D.cb,D.t,null,D.t)
C.cm5=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dBp=new E.hu("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.cm5,"",D.k7,D.t,null,D.t)
C.cA8=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dBl=new E.hu("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.cA8,"",D.yI,D.t,null,D.t)
C.brM=new A.ah(61698,"MaterialIcons",!1)
C.dBk=new E.hu("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,"",C.brM,D.t,null,D.t)
C.dBq=new E.hu("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,"",AJ.EH,D.t,null,D.t)
C.csy=w([C.dBm,C.dBt,C.dBp,C.dBl,C.dBk,C.dBq],x.U)
C.brE=new A.ah(61574,"MaterialIcons",!0)
C.dBv=new E.hu("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,"",C.brE,D.t,null,D.t)
C.dBi=new E.hu("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,"",D.eu,D.t,null,D.t)
C.dBn=new E.hu("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,"",C.a3T,D.t,null,D.t)
C.dBh=new E.hu("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,"",C.a3K,D.t,null,D.t)
C.br7=new A.ah(61041,"MaterialIcons",!1)
C.dBg=new E.hu("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,"",C.br7,D.t,null,D.t)
C.csQ=w([C.dBv,C.dBi,C.dBn,C.dBh,C.dBg],x.U)
C.cwr=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.dwy=new B.QG(0,"none")
C.dwz=new B.QG(1,"clockwise90")
C.dwA=new B.QG(2,"clockwise180")
C.dwB=new B.QG(3,"clockwise270")
C.cwU=w([C.dwy,C.dwz,C.dwA,C.dwB],A.D("o<QG>"))
C.cy6=w(["cpc","cp"],x.s)
C.adG=w([],x.gA)
C.lD=w([],x.Z)
C.Gd=w([],x.n)
C.QL=w([],x.oG)
C.cBA=w([],x.G)
C.adP=w([],x.d)
C.cBc=w([],x.dg)
C.pF=w([],x.R)
C.QT=w([],A.D("o<C>"))
C.cBb=w([],x.gC)
C.adO=w([],x.bR)
C.cBd=w([],x.aF)
C.cCc=w(["codigo-penal","cp"],x.s)
C.cEX=w(["high","medium","default"],x.s)
C.dwd=new B.ou(0,0,"ansi")
C.dwm=new B.ou(1,1,"default_")
C.dwq=new B.ou(2,2,"symbol")
C.dwe=new B.ou(128,3,"shiftJis")
C.dwf=new B.ou(129,4,"hangul")
C.dwg=new B.ou(134,5,"gb2312")
C.dwh=new B.ou(136,6,"chineseBig5")
C.dwi=new B.ou(161,7,"greek")
C.dwj=new B.ou(163,8,"vietnamese")
C.dwk=new B.ou(177,9,"hebrew")
C.dwl=new B.ou(178,10,"arabic")
C.dwn=new B.ou(204,11,"cyrillic")
C.dwo=new B.ou(222,12,"thai")
C.dwp=new B.ou(238,13,"easternEuropean")
C.cF3=w([C.dwd,C.dwm,C.dwq,C.dwe,C.dwf,C.dwg,C.dwh,C.dwi,C.dwj,C.dwk,C.dwl,C.dwn,C.dwo,C.dwp],A.D("o<ou>"))
C.cL3=w(["cp","codigo-penal"],x.s)
C.aZW=new A.F(1,0.9411764705882353,0.2196078431372549,0.3607843137254902,D.p)
C.aZx=new A.F(1,1,0.6901960784313725,0.1803921568627451,D.p)
C.aZz=new A.F(1,0.49019607843137253,0.4196078431372549,0.9490196078431372,D.p)
C.cM5=w([C.aZW,C.aZx,AW.a_W,C.aZz],x.W)
C.dzb=new B.C3("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dz9=new B.C3("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dz7=new B.C3("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dz6=new B.C3("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dza=new B.C3("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dz8=new B.C3("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dzc=new B.C3("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.cPQ=w([C.dzb,C.dz9,C.dz7,C.dz6,C.dza,C.dz8,C.dzc],A.D("o<C3>"))
C.crl=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.bsw=new A.ah(62532,"MaterialIcons",!1)
C.dBj=new E.hu("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.crl,"",C.bsw,D.t,null,D.t)
C.brz=new A.ah(61485,"MaterialIcons",!1)
C.dBu=new E.hu("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,"",C.brz,D.t,null,D.t)
C.dBo=new E.hu("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,"",AK.EC,D.t,null,D.t)
C.dBs=new E.hu("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,"",F.Pa,D.t,null,D.t)
C.cSJ=w([C.dBj,C.dBu,C.dBo,C.dBs],x.U)
C.aMy=new A.bw(0,D.am,D.iG,D.hI,24)
C.cVD=w([C.aMy],x.V)
C.deE={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.d0P=new A.a6(C.deE,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c6=new B.GE(1,"regra")
C.db3=new B.bg("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c6,C.av,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.cm=new B.GE(2,"condicao")
C.dbL=new B.bg("conforme os valores e as normas fundamentais",C.cm,C.av,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.cw=new B.GE(0,"termoChave")
C.dbH=new B.bg("normas fundamentais",C.cw,C.bI,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.daU=new B.bg("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.cw,C.av,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.eA=new B.GE(5,"alcance")
C.dc4=new B.bg("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.eA,C.bI,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.cfm=w([C.db3,C.dbL,C.dbH,C.daU,C.dc4],x.n)
C.dbh=new B.bg("processo come\xe7a",C.c6,C.av,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.dac=new B.bg("iniciativa da parte",C.cw,C.av,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lU=new B.GE(4,"efeito")
C.dcd=new B.bg("se desenvolve",C.lU,C.bI,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d9D=new B.bg("impulso oficial",C.cw,C.av,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eV=new B.GE(3,"excecao")
C.d9z=new B.bg("salvo as exce\xe7\xf5es previstas em lei",C.eV,C.av,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d9I=new B.bg("exce\xe7\xf5es previstas em lei",C.cm,C.bI,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cLN=w([C.dbh,C.dac,C.dcd,C.d9D,C.d9z,C.d9I],x.n)
C.da_=new B.bg("N\xe3o se excluir\xe1",C.c6,C.av,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.daX=new B.bg("aprecia\xe7\xe3o jurisdicional",C.cw,C.av,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d9K=new B.bg("amea\xe7a ou les\xe3o a direito",C.cm,C.av,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.daP=new B.bg("permitida a arbitragem",C.c6,C.bI,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.dbE=new B.bg("na forma da lei",C.cm,C.bI,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.da0=new B.bg("Estado promover\xe1",C.c6,C.bI,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.dbn=new B.bg("sempre que poss\xedvel",C.cm,C.bI,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.dbS=new B.bg("solu\xe7\xe3o consensual dos conflitos",C.cw,C.av,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d9E=new B.bg("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.cw,C.bI,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d99=new B.bg("dever\xe3o ser estimulados",C.c6,C.bI,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.da3=new B.bg("inclusive no curso do processo judicial",C.eA,C.av,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.cyy=w([C.da_,C.daX,C.d9K,C.daP,C.dbE,C.da0,C.dbn,C.dbS,C.d9E,C.d99,C.da3],x.n)
C.dc8=new B.bg("partes t\xeam o direito de obter",C.c6,C.av,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.dav=new B.bg("prazo razo\xe1vel",C.cw,C.av,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d9r=new B.bg("solu\xe7\xe3o integral do m\xe9rito",C.cw,C.av,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.daM=new B.bg("inclu\xedda a atividade satisfativa",C.lU,C.av,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.dbI=new B.bg("atividade satisfativa",C.cm,C.bI,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.coj=w([C.dc8,C.dav,C.d9r,C.daM,C.dbI],x.n)
C.dbc=new B.bg("Aquele que de qualquer forma participa do processo",C.eA,C.av,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.daV=new B.bg("deve comportar-se",C.c6,C.av,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d9L=new B.bg("de acordo com a boa-f\xe9",C.cw,C.av,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.dc0=new B.bg("boa-f\xe9",C.lU,C.bI,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.cbf=w([C.dbc,C.daV,C.d9L,C.dc0],x.n)
C.d9d=new B.bg("Todos os sujeitos do processo",C.eA,C.av,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d9w=new B.bg("devem cooperar entre si",C.c6,C.av,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.dab=new B.bg("tempo razo\xe1vel",C.cm,C.av,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.dbV=new B.bg("decis\xe3o de m\xe9rito",C.cw,C.av,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.dbm=new B.bg("justa e efetiva",C.lU,C.av,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cP5=w([C.d9d,C.d9w,C.dab,C.dbV,C.dbm],x.n)
C.dc_=new B.bg("\xc9 assegurada \xe0s partes",C.c6,C.av,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d9N=new B.bg("paridade de tratamento",C.cw,C.av,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d9p=new B.bg("exerc\xedcio de direitos e faculdades processuais",C.eA,C.bI,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.daS=new B.bg("meios de defesa",C.eA,C.av,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.dbr=new B.bg("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.eA,C.bI,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.dba=new B.bg("competindo ao juiz zelar",C.c6,C.av,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.daZ=new B.bg("efetivo contradit\xf3rio",C.cw,C.av,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.ctX=w([C.dc_,C.d9N,C.d9p,C.daS,C.dbr,C.dba,C.daZ],x.n)
C.dc1=new B.bg("Ao aplicar o ordenamento jur\xeddico",C.cm,C.bI,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d9s=new B.bg("o juiz atender\xe1",C.c6,C.av,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.db6=new B.bg("fins sociais",C.cw,C.av,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d9x=new B.bg("exig\xeancias do bem comum",C.cw,C.bI,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.dah=new B.bg("resguardando e promovendo a dignidade da pessoa humana",C.c6,C.av,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.daE=new B.bg("proporcionalidade",C.cm,C.av,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d9t=new B.bg("razoabilidade",C.cm,C.bI,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.dbo=new B.bg("legalidade",C.cm,C.av,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.dbv=new B.bg("publicidade",C.cm,C.bI,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.dap=new B.bg("efici\xeancia",C.lU,C.bI,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.crv=w([C.dc1,C.d9s,C.db6,C.d9x,C.dah,C.daE,C.d9t,C.dbo,C.dbv,C.dap],x.n)
C.daf=new B.bg("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c6,C.av,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.daY=new B.bg("sem que ela seja previamente ouvida",C.cm,C.av,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d9B=new B.bg("O disposto no caput n\xe3o se aplica",C.eV,C.av,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.db8=new B.bg("\xe0 tutela provis\xf3ria de urg\xeancia",C.eV,C.av,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d9n=new B.bg("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eV,C.av,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.da2=new B.bg("\xe0 decis\xe3o prevista no art. 701",C.eV,C.av,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c5U=w([C.daf,C.daY,C.d9B,C.db8,C.d9n,C.da2],x.n)
C.d9F=new B.bg("O juiz n\xe3o pode decidir",C.c6,C.av,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.dat=new B.bg("em grau algum de jurisdi\xe7\xe3o",C.eA,C.av,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.dbd=new B.bg("com base em fundamento",C.cw,C.av,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.da8=new B.bg("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.cm,C.av,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d9R=new B.bg("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.eA,C.av,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.cg2=w([C.d9F,C.dat,C.dbd,C.da8,C.d9R],x.n)
C.d9A=new B.bg("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c6,C.av,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.dbj=new B.bg("fundamentadas todas as decis\xf5es",C.c6,C.av,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.dbF=new B.bg("sob pena de nulidade",C.lU,C.av,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.daw=new B.bg("Nos casos de segredo de justi\xe7a",C.eV,C.av,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.dag=new B.bg("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.eA,C.bI,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cJz=w([C.d9A,C.dbj,C.dbF,C.daw,C.dag],x.n)
C.d9S=new B.bg("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c6,C.av,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.dbt=new B.bg("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.eA,C.bI,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.dbX=new B.bg("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c6,C.av,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.dbw=new B.bg("Est\xe3o exclu\xeddos da regra do caput",C.eV,C.av,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.dae=new B.bg("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eV,C.bI,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d9i=new B.bg("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eV,C.bI,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.dc6=new B.bg("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eV,C.bI,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.dao=new B.bg("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eV,C.bI,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d9P=new B.bg("o julgamento de embargos de declara\xe7\xe3o",C.eV,C.bI,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.dad=new B.bg("o julgamento de agravo interno",C.eV,C.bI,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.daq=new B.bg("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eV,C.av,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.daQ=new B.bg("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eV,C.bI,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.db0=new B.bg("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eV,C.av,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.daW=new B.bg("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c6,C.bI,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.db5=new B.bg("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c6,C.av,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.db7=new B.bg("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eV,C.bI,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.db_=new B.bg("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lU,C.av,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.dca=new B.bg("Ocupar\xe1 o primeiro lugar na lista",C.lU,C.av,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.dc9=new B.bg("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.cm,C.bI,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.da9=new B.bg("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.cm,C.bI,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c6y=w([C.d9S,C.dbt,C.dbX,C.dbw,C.dae,C.d9i,C.dc6,C.dao,C.d9P,C.dad,C.daq,C.daQ,C.db0,C.daW,C.db5,C.db7,C.db_,C.dca,C.dc9,C.da9],x.n)
C.d9m=new B.bg("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c6,C.av,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.dce=new B.bg("pelas normas processuais brasileiras",C.cw,C.av,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.dbe=new B.bg("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eV,C.av,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d9T=new B.bg("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.cm,C.bI,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.daO=new B.bg("de que o Brasil seja parte",C.cm,C.av,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cut=w([C.d9m,C.dce,C.dbe,C.d9T,C.daO],x.n)
C.d9q=new B.bg("A norma processual n\xe3o retroagir\xe1",C.c6,C.av,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.db9=new B.bg("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c6,C.av,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.dbq=new B.bg("respeitados os atos processuais praticados",C.cm,C.av,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d9g=new B.bg("as situa\xe7\xf5es jur\xeddicas consolidadas",C.cw,C.bI,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d9a=new B.bg("sob a vig\xeancia da norma revogada",C.eA,C.bI,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c6t=w([C.d9q,C.db9,C.dbq,C.d9g,C.d9a],x.n)
C.dbB=new B.bg("Na aus\xeancia de normas",C.cm,C.av,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d9o=new B.bg("que regulem processos eleitorais, trabalhistas ou administrativos",C.eA,C.av,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.daa=new B.bg("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c6,C.bI,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.das=new B.bg("supletiva e subsidiariamente",C.cw,C.av,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.crq=w([C.dbB,C.d9o,C.daa,C.das],x.n)
C.d9u=new B.bg("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c6,C.av,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.dbu=new B.bg("pelos ju\xedzes e pelos tribunais",C.cw,C.av,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.dbZ=new B.bg("em todo o territ\xf3rio nacional",C.eA,C.av,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.dai=new B.bg("conforme as disposi\xe7\xf5es deste C\xf3digo",C.cm,C.bI,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c6o=w([C.d9u,C.dbu,C.dbZ,C.dai],x.n)
C.dbK=new B.bg("Para postular em ju\xedzo",C.c6,C.av,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.dal=new B.bg("\xe9 necess\xe1rio ter interesse",C.cw,C.av,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d9J=new B.bg("e legitimidade",C.cw,C.av,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cPj=w([C.dbK,C.dal,C.d9J],x.n)
C.db2=new B.bg("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c6,C.av,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.daG=new B.bg("salvo quando autorizado pelo ordenamento jur\xeddico",C.eV,C.av,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d9W=new B.bg("Havendo substitui\xe7\xe3o processual",C.cm,C.av,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d9Q=new B.bg("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.eA,C.bI,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cV0=w([C.db2,C.daG,C.d9W,C.d9Q],x.n)
C.daR=new B.bg("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c6,C.av,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.daN=new B.bg("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.cw,C.av,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.dau=new B.bg("da autenticidade ou da falsidade de documento",C.cw,C.av,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.cgR=w([C.daR,C.daN,C.dau],x.n)
C.dcb=new B.bg("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c6,C.av,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.dbg=new B.bg("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.eA,C.av,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cWt=w([C.dcb,C.dbg],x.n)
C.daj=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira",C.c6,C.av,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.daC=new B.bg("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.cm,C.av,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.dbl=new B.bg("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.cm,C.av,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.dbk=new B.bg("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.cm,C.av,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.daT=new B.bg("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c6,C.bI,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.dbY=new B.bg("ag\xeancia, filial ou sucursal",C.cw,C.bI,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.cc2=w([C.daj,C.daC,C.dbl,C.dbk,C.daT,C.dbY],x.n)
C.dbT=new B.bg("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c6,C.av,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d98=new B.bg("de alimentos",C.cw,C.av,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d9Z=new B.bg("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.cm,C.av,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d9O=new B.bg("o r\xe9u mantiver v\xednculos no Brasil",C.cm,C.bI,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d9f=new B.bg("decorrentes de rela\xe7\xf5es de consumo",C.cw,C.av,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.dbQ=new B.bg("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.cm,C.av,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.daA=new B.bg("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.cm,C.bI,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cLE=w([C.dbT,C.d98,C.d9Z,C.d9O,C.d9f,C.dbQ,C.daA],x.n)
C.d9e=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c6,C.av,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d9Y=new B.bg("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.cw,C.av,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.da4=new B.bg("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.cw,C.bI,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.dbU=new B.bg("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c6,C.av,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.dbW=new B.bg("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.cm,C.bI,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.dbC=new B.bg("ainda que o titular seja de nacionalidade estrangeira",C.eA,C.bI,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.cGP=w([C.d9e,C.d9Y,C.da4,C.dbU,C.dbW,C.dbC],x.n)
C.dbO=new B.bg("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c6,C.av,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.dbA=new B.bg("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c6,C.av,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d9v=new B.bg("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eV,C.av,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d9c=new B.bg("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.eA,C.bI,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.cop=w([C.dbO,C.dbA,C.d9v,C.d9c],x.n)
C.dak=new B.bg("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c6,C.av,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.dbp=new B.bg("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.cw,C.av,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.day=new B.bg("em contrato internacional",C.cm,C.av,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d97=new B.bg("arguida pelo r\xe9u na contesta\xe7\xe3o",C.cm,C.av,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.dc2=new B.bg("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eV,C.av,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cqb=w([C.dak,C.dbp,C.day,C.d97,C.dc2],x.n)
C.dc5=new B.bg("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c6,C.av,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.dar=new B.bg("respeito \xe0s garantias do devido processo legal",C.cw,C.av,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d9y=new B.bg("igualdade de tratamento entre nacionais e estrangeiros",C.cw,C.av,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.dc3=new B.bg("assist\xeancia judici\xe1ria aos necessitados",C.eA,C.bI,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.da7=new B.bg("publicidade processual",C.c6,C.bI,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d9X=new B.bg("exist\xeancia de autoridade central",C.cw,C.av,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.dbz=new B.bg("poder\xe1 realizar-se com base em reciprocidade",C.cm,C.bI,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d9h=new B.bg("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c6,C.bI,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cDp=w([C.dc5,C.dar,C.d9y,C.dc3,C.da7,C.d9X,C.dbz,C.d9h],x.n)
C.daI=new B.bg("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c6,C.av,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.daK=new B.bg("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c6,C.av,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d9b=new B.bg("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.cw,C.av,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.dbb=new B.bg("concess\xe3o de medida judicial de urg\xeancia",C.cw,C.av,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.dan=new B.bg("assist\xeancia jur\xeddica internacional",C.eA,C.bI,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.daJ=new B.bg("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.eA,C.av,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cn8=w([C.daI,C.daK,C.d9b,C.dbb,C.dan,C.daJ],x.n)
C.d9M=new B.bg("Cabe aux\xedlio direto",C.c6,C.av,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.dam=new B.bg("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.cm,C.av,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.dbR=new B.bg("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.cw,C.av,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d9C=new B.bg("ju\xedzo de deliba\xe7\xe3o",C.cw,C.bI,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.ccY=w([C.d9M,C.dam,C.dbR,C.d9C],x.n)
C.d0T=new A.dz([1,C.cfm,2,C.cLN,3,C.cyy,4,C.coj,5,C.cbf,6,C.cP5,7,C.ctX,8,C.crv,9,C.c5U,10,C.cg2,11,C.cJz,12,C.c6y,13,C.cut,14,C.c6t,15,C.crq,16,C.c6o,17,C.cPj,18,C.cV0,19,C.cgR,20,C.cWt,21,C.cc2,22,C.cLE,23,C.cGP,24,C.cop,25,C.cqb,26,C.cDp,27,C.cn8,28,C.ccY],x.mv)
C.dhR={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.d0U=new A.a6(C.dhR,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.dg4={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.d15=new A.a6(C.dg4,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.dgi={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.d20=new A.a6(C.dgi,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.dee={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.d2y=new A.a6(C.dee,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.dep={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aXB=new A.F(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aVC=new A.F(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aVk=new A.F(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aUD=new A.F(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aU5=new A.F(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aYw=new A.F(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.mL=new A.a6(C.dep,[C.Mh,C.aXB,C.aVC,C.aVk,C.aUD,C.aU5,C.aYw],A.D("a6<c,F>"))
C.dfR={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.d51=new A.a6(C.dfR,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.bdT=new B.J6("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",X.a70)
C.bdU=new B.J6("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",X.ag5)
C.bdS=new B.J6("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",X.aec)
C.bdV=new B.J6("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",X.agp)
C.bdW=new B.J6("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",X.a6x)
C.amy=new A.dz([1,C.bdT,2,C.bdU,3,C.bdS,4,C.bdV,5,C.bdW],A.D("dz<p,J6>"))
C.da5=new B.bg("N\xe3o h\xe1 crime",C.c6,C.av,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d9G=new B.bg("lei anterior",C.cw,C.av,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.daD=new B.bg("que o defina",C.cm,C.bI,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.dbf=new B.bg("N\xe3o h\xe1 pena",C.c6,C.av,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.dc7=new B.bg("pr\xe9via comina\xe7\xe3o legal",C.cw,C.av,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.cbQ=w([C.da5,C.d9G,C.daD,C.dbf,C.dc7],x.n)
C.d9H=new B.bg("Ningu\xe9m pode ser punido",C.c6,C.av,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.daF=new B.bg("lei posterior",C.cw,C.av,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.dbi=new B.bg("deixa de considerar crime",C.cm,C.av,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.dbs=new B.bg("cessando",C.lU,C.bI,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.daL=new B.bg("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lU,C.av,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.dbx=new B.bg("de qualquer modo favorecer o agente",C.cm,C.av,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.dcf=new B.bg("aplica-se aos fatos anteriores",C.c6,C.av,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.daH=new B.bg("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.eA,C.av,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c9h=w([C.d9H,C.daF,C.dbi,C.dbs,C.daL,C.dbx,C.dcf,C.daH],x.n)
C.d9U=new B.bg("lei excepcional ou tempor\xe1ria",C.cw,C.av,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.dbM=new B.bg("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.cm,C.bI,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.daB=new B.bg("cessadas as circunst\xe2ncias que a determinaram",C.cm,C.bI,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.db1=new B.bg("aplica-se ao fato praticado durante sua vig\xeancia",C.c6,C.av,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.da6=new B.bg("durante sua vig\xeancia",C.eA,C.av,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.chK=w([C.d9U,C.dbM,C.daB,C.db1,C.da6],x.n)
C.daz=new B.bg("Considera-se praticado o crime",C.c6,C.av,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.dcc=new B.bg("momento da a\xe7\xe3o ou omiss\xe3o",C.cw,C.av,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.dbP=new B.bg("ainda que outro seja o momento do resultado",C.eV,C.av,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cJE=w([C.daz,C.dcc,C.dbP],x.n)
C.da1=new B.bg("Aplica-se a lei brasileira",C.c6,C.av,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d9k=new B.bg("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eV,C.bI,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.dbN=new B.bg("crime cometido no territ\xf3rio nacional",C.cm,C.av,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.db4=new B.bg("extens\xe3o do territ\xf3rio nacional",C.cw,C.av,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d9V=new B.bg("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.cm,C.bI,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.dax=new B.bg("onde quer que se encontrem",C.eA,C.av,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.dby=new B.bg("mercantes ou de propriedade privada",C.cm,C.bI,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.dbD=new B.bg("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.cm,C.av,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.dbJ=new B.bg("tamb\xe9m aplic\xe1vel a lei brasileira",C.c6,C.bI,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d9l=new B.bg("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.cm,C.av,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d9j=new B.bg("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.cm,C.bI,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.dbG=new B.bg("porto ou mar territorial do Brasil",C.cm,C.bI,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.ccr=w([C.da1,C.d9k,C.dbN,C.db4,C.d9V,C.dax,C.dby,C.dbD,C.dbJ,C.d9l,C.d9j,C.dbG],x.n)
C.d5h=new A.dz([1,C.cbQ,2,C.c9h,3,C.chK,4,C.cJE,5,C.ccr],x.mv)
C.dfo={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.Hl={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c8k=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.cg_=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.cbS=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.cyX=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.cpF=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.bZ={titulo:0,colunas:1,linhas:2}
C.cUQ=w(["Momento","Quem age"],x.s)
C.cIP=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cC_=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.coS=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cjW=w([C.cIP,C.cC_,C.coS],x.E)
C.d5z=new A.a6(C.bZ,["Quem faz o qu\xea",C.cUQ,C.cjW],x.M)
C.bP={titulo:0,itens:1,nota:2}
C.cDU=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.d4e=new A.a6(C.bP,["Quem come\xe7a",C.cDU,"Sem pedido, sem processo."],x.M)
C.cGt=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.d3G=new A.a6(C.bP,["Quem toca",C.cGt,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.cvY=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.d3E=new A.a6(C.bP,["Exce\xe7\xe3o da lei",C.cvY,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cFG=w([C.d4e,C.d3G,C.d3E],x.J)
C.d7V=new A.a6(C.Hl,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c8k,C.cg_,y.d,C.cbS,C.cyX,C.cpF,C.d5z,C.cFG],x.M)
C.Hn={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.csr=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.cm0=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cYl=w(["Parte","Papel no caso"],x.s)
C.cmD=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.ckK=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.coa=w(["Juiz","Toca as etapas e decide"],x.s)
C.cBQ=w([C.cmD,C.ckK,C.coa],x.E)
C.d5s=new A.a6(C.bZ,["No caso da Marina",C.cYl,C.cBQ],x.M)
C.d70=new A.a6(C.Hn,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.csr,C.cm0,C.d5s],x.M)
C.cRx=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.d6A=new A.a6(C.dfo,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d7V,C.d70,C.cRx,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.deo={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.RC=new A.a6(C.deo,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.e8={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fW={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cqW=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.co4=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c8K=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cMc=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.d3S=new A.a6(C.bP,["Quem exerce",C.cMc,"Dois andares do mesmo poder de julgar."],x.M)
C.cdQ=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.d3D=new A.a6(C.bP,["Onde exerce",C.cdQ,"O pa\xeds inteiro coberto."],x.M)
C.cme=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.d3V=new A.a6(C.bP,["Como exerce",C.cme,"Poder com regra, n\xe3o vontade solta."],x.M)
C.coD=w([C.d3S,C.d3D,C.d3V],x.J)
C.cLh=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cPw=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cqL=w(["Quem","O que faz"],x.s)
C.cT5=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cSI=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cDm=w(["Os dois","Exercem conforme o CPC"],x.s)
C.ch0=w([C.cT5,C.cSI,C.cDm],x.E)
C.d60=new A.a6(C.bZ,["Juiz e tribunal",C.cqL,C.ch0],x.M)
C.d1m=new A.a6(C.fW,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cqW,C.co4,y.p,C.c8K,C.coD,C.cLh,C.cPw,C.d60],x.M)
C.eP={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.cHb=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cmH=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.ceL=w(["Etapa","Quem exerceu"],x.s)
C.csm=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c6V=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cZj=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.cz8=w([C.csm,C.c6V,C.cZj],x.E)
C.d6_=new A.a6(C.bZ,["No caso do seu Ant\xf4nio",C.ceL,C.cz8],x.M)
C.d2r=new A.a6(C.eP,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.cHb,C.cmH,C.d6_],x.M)
C.chG=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d8c=new A.a6(C.e8,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.d1m,C.d2r,C.chG,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.clf=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cuH=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.chT=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cUi=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.d3X=new A.a6(C.bP,["Im\xf3vel aqui",C.cUi,"A terra manda no foro."],x.M)
C.clE=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.d3N=new A.a6(C.bP,["Heran\xe7a aqui",C.clE,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c6Z=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.d3H=new A.a6(C.bP,["Partilha aqui",C.c6Z,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cPH=w([C.d3X,C.d3N,C.d3H],x.J)
C.cEB=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cPA=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.c5y=w(["Mat\xe9ria","Regra"],x.s)
C.cPf=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cXI=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.cc8=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c6X=w([C.cPf,C.cXI,C.cc8],x.E)
C.d5C=new A.a6(C.bZ,["Compet\xeancia exclusiva do art. 23",C.c5y,C.c6X],x.M)
C.d1j=new A.a6(C.fW,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.clf,C.cuH,y.o,C.chT,C.cPH,C.cEB,C.cPA,C.d5C],x.M)
C.cdc=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cKd=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.acP=w(["Fato","Consequ\xeancia"],x.s)
C.cJv=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c6q=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cXf=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.cbY=w([C.cJv,C.c6q,C.cXf],x.E)
C.d5N=new A.a6(C.bZ,["No caso da Beatriz",C.acP,C.cbY],x.M)
C.d2l=new A.a6(C.eP,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.cdc,C.cKd,C.d5N],x.M)
C.cA5=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d8d=new A.a6(C.e8,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.d1j,C.d2l,C.cA5,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.Hm={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.cGQ=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cEy=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eQ={itens:0,nota:1,titulo:2}
C.cXg=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.d4G=new A.a6(C.eQ,[C.cXg,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cTZ=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.d4V=new A.a6(C.eQ,[C.cTZ,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.coq=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.d4C=new A.a6(C.eQ,[C.coq,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.ccE=w([C.d4G,C.d4V,C.d4C],x.J)
C.cwV=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.cpZ=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.cab=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.aaD=w(["Ponto","Regra"],x.s)
C.ca2=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cQu=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.ceF=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.cia=w([C.ca2,C.cQu,C.ceF],x.E)
C.d6a=new A.a6(C.bZ,["Surpresa proibida",C.aaD,C.cia],x.M)
C.d24=new A.a6(C.Hm,[y.d,C.cGQ,C.cEy,C.ccE,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cwV,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.cpZ,C.cab,C.d6a],x.M)
C.chW=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.ch6=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cur=w(["Momento","O que aconteceu"],x.s)
C.chh=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cnq=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.ccd=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cVY=w([C.chh,C.cnq,C.ccd],x.E)
C.d5G=new A.a6(C.bZ,["No sal\xe3o do Roberto",C.cur,C.cVY],x.M)
C.d2q=new A.a6(C.eP,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.chW,C.ch6,C.d5G],x.M)
C.c8Y=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d8e=new A.a6(C.e8,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.d24,C.d2q,C.c8Y,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.ckS=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cmz=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cMJ=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cqs=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.d4i=new A.a6(C.bP,["Interesse",C.cqs,"Processo precisa servir para alguma coisa."],x.M)
C.cPK=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.d4u=new A.a6(C.bP,["Legitimidade",C.cPK,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.cyN=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.d3T=new A.a6(C.bP,["Sem um dos dois",C.cyN,"A porta fecha na entrada."],x.M)
C.ctG=w([C.d4i,C.d4u,C.d3T],x.J)
C.cLt=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.coU=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cSU=w(["Requisito","Pergunta que responde"],x.s)
C.cfX=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c7m=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cHE=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.cl1=w([C.cfX,C.c7m,C.cHE],x.E)
C.d5R=new A.a6(C.bZ,["Interesse e legitimidade",C.cSU,C.cl1],x.M)
C.d1f=new A.a6(C.fW,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.ckS,C.cmz,y.p,C.cMJ,C.ctG,C.cLt,C.coU,C.d5R],x.M)
C.cpw=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.ctd=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.caT=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c69=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cYy=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cJc=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cET=w([C.c69,C.cYy,C.cJc],x.E)
C.d5W=new A.a6(C.bZ,["No caso da Renata",C.caT,C.cET],x.M)
C.d2m=new A.a6(C.eP,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cpw,C.ctd,C.d5W],x.M)
C.ckj=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d8f=new A.a6(C.e8,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.d1f,C.d2m,C.ckj,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cEN=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cDO=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.cgv=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.cbG=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.d3R=new A.a6(C.bP,["As garantias",C.cbG,"Cooperar n\xe3o atropela direitos."],x.M)
C.cua=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.d47=new A.a6(C.bP,["O canal",C.cua,"Pedido tem caminho oficial."],x.M)
C.cYb=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.d43=new A.a6(C.bP,["Os limites",C.cYb,"A ponte tem regras e fronteira."],x.M)
C.cPa=w([C.d3R,C.d47,C.d43],x.J)
C.cSb=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c7c=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cWJ=w(["Base","Como funciona"],x.s)
C.cpg=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cRC=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cXW=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cr3=w([C.cpg,C.cRC,C.cXW],x.E)
C.d5m=new A.a6(C.bZ,["As bases do art. 26",C.cWJ,C.cr3],x.M)
C.d1g=new A.a6(C.fW,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cEN,C.cDO,y.k,C.cgv,C.cPa,C.cSb,C.c7c,C.d5m],x.M)
C.cf9=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.cq_=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cFt=w(["Garantia","Onde aparece"],x.s)
C.cfZ=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.ckD=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cUI=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c79=w([C.cfZ,C.ckD,C.cUI],x.E)
C.d5H=new A.a6(C.bZ,["No caso do Paulo",C.cFt,C.c79],x.M)
C.d2j=new A.a6(C.eP,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.cf9,C.cq_,C.d5H],x.M)
C.csb=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d8g=new A.a6(C.e8,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.d1g,C.d2j,C.csb,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cYU=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cHL=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.c5p=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cqa=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.d3P=new A.a6(C.bP,["Regra",C.cqa,"O dono decide pelo direito dele."],x.M)
C.cM6=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.d4g=new A.a6(C.bP,["Exce\xe7\xe3o",C.cM6,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c5Z=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.d4p=new A.a6(C.bP,["Substitu\xeddo",C.c5Z,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cD6=w([C.d3P,C.d4g,C.d4p],x.J)
C.cY1=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cny=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.ck9=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.caQ=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.cre=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c9b=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.ctA=w([C.caQ,C.cre,C.c9b],x.E)
C.d68=new A.a6(C.bZ,["Regra e exce\xe7\xe3o",C.ck9,C.ctA],x.M)
C.d1e=new A.a6(C.fW,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cYU,C.cHL,y.p,C.c5p,C.cD6,C.cY1,C.cny,C.d68],x.M)
C.cn_=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.cgK=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.cfF=w(["Quem","Papel no processo"],x.s)
C.c97=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cVO=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cya=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cQ6=w([C.c97,C.cVO,C.cya],x.E)
C.d5w=new A.a6(C.bZ,["No caso do Jorge",C.cfF,C.cQ6],x.M)
C.d2p=new A.a6(C.eP,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cn_,C.cgK,C.d5w],x.M)
C.cYr=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d8h=new A.a6(C.e8,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.d1e,C.d2p,C.cYr,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.caO=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.cgI=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cHJ=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cll=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.d3O=new A.a6(C.bP,["Onde entra",C.cll,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cqB=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.d3J=new A.a6(C.bP,["Como entra",C.cqB,"Reserva que completa, n\xe3o substitui."],x.M)
C.c9K=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.d3I=new A.a6(C.bP,["Limite",C.c9K,"Ajuda s\xf3 onde cabe."],x.M)
C.cqz=w([C.d3O,C.d3J,C.d3I],x.J)
C.ctc=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.cjV=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.cbF=w(["Jeito","O que faz"],x.s)
C.chp=w(["Supletiva","Completa a regra que falta"],x.s)
C.cF_=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cWG=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.csB=w([C.chp,C.cF_,C.cWG],x.E)
C.d5r=new A.a6(C.bZ,["Supletiva e subsidi\xe1ria",C.cbF,C.csB],x.M)
C.d1k=new A.a6(C.fW,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.caO,C.cgI,y.g,C.cHJ,C.cqz,C.ctc,C.cjV,C.d5r],x.M)
C.cDT=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.cmc=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.agz=w(["Ponto","Regra aplicada"],x.s)
C.czE=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.chx=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cMw=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cmu=w([C.czE,C.chx,C.cMw],x.E)
C.d5L=new A.a6(C.bZ,["No caso da S\xf4nia",C.agz,C.cmu],x.M)
C.d2b=new A.a6(C.eP,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cDT,C.cmc,C.d5L],x.M)
C.cwk=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d8i=new A.a6(C.e8,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.d1k,C.d2b,C.cwk,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c7F=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.cfg=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cJu=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cGy=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.d4l=new A.a6(C.bP,["Regra geral",C.cGy,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.ct7=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.d3M=new A.a6(C.bP,["Exce\xe7\xe3o",C.ct7,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cuk=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.d4k=new A.a6(C.bP,["N\xe3o afasta",C.cuk,"Contrato n\xe3o vira tratado."],x.M)
C.cmB=w([C.d4l,C.d3M,C.d4k],x.J)
C.c6s=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.chd=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cWS=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.cfb=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.clD=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cqx=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.ci3=w([C.cfb,C.clD,C.cqx],x.E)
C.d5T=new A.a6(C.bZ,["Regra e exce\xe7\xe3o",C.cWS,C.ci3],x.M)
C.d16=new A.a6(C.fW,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c7F,C.cfg,y.g,C.cJu,C.cmB,C.c6s,C.chd,C.d5T],x.M)
C.cVu=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.cep=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.cvU=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cyJ=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cvK=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cMH=w([C.cvU,C.cyJ,C.cvK],x.E)
C.d5x=new A.a6(C.bZ,["No caso da Beatriz",C.agz,C.cMH],x.M)
C.d2k=new A.a6(C.eP,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cVu,C.cep,C.d5x],x.M)
C.cV4=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d8j=new A.a6(C.e8,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.d16,C.d2k,C.cV4,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cFD=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.cpa=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.cu8=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.cbO=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.d40=new A.a6(C.bP,["Alimentos",C.cbO,"Quem precisa receber fica protegido."],x.M)
C.cM7=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.d4c=new A.a6(C.bP,["Consumo",C.cM7,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cJN=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.d3W=new A.a6(C.bP,["Submiss\xe3o",C.cJN,"Quem aceita, responde aqui."],x.M)
C.cQt=w([C.d40,C.d4c,C.d3W],x.J)
C.cnj=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cC3=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cMb=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cHN=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c9i=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.ce3=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c6_=w([C.cHN,C.c9i,C.ce3],x.E)
C.d5M=new A.a6(C.bZ,["As tr\xeas frentes do art. 22",C.cMb,C.c6_],x.M)
C.d1l=new A.a6(C.fW,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cFD,C.cpa,y.o,C.cu8,C.cQt,C.cnj,C.cC3,C.d5M],x.M)
C.cok=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cOC=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cws=w(["Porta do art. 22","Como se abre"],x.s)
C.ctj=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.ci0=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cSO=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.csa=w([C.ctj,C.ci0,C.cSO],x.E)
C.d65=new A.a6(C.bZ,["No caso da Juliana",C.cws,C.csa],x.M)
C.d2g=new A.a6(C.eP,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.cok,C.cOC,C.d65],x.M)
C.cal=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d8k=new A.a6(C.e8,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.d1l,C.d2g,C.cal,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cfy=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cCi=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.czA=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cTL=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.d4N=new A.a6(C.eQ,[C.cTL,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cSP=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.d4P=new A.a6(C.eQ,[C.cSP,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.ctU=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.d4F=new A.a6(C.eQ,[C.ctU,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.cbb=w([C.d4N,C.d4P,C.d4F],x.J)
C.ciQ=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.cbm=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.ces=w(["Conduta","Resultado"],x.s)
C.c9R=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.cex=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.cgH=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.ccp=w([C.c9R,C.cex,C.cgH],x.E)
C.d5q=new A.a6(C.bZ,["Jogo limpo e jogo sujo",C.ces,C.ccp],x.M)
C.d1a=new A.a6(C.fW,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.cfy,C.cCi,y.d,C.czA,C.cbb,C.ciQ,C.cbm,C.d5q],x.M)
C.cZ2=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.cj0=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.cos=w(["Pe\xe7a","O que provou"],x.s)
C.ctu=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.cbn=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cJG=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.coF=w([C.ctu,C.cbn,C.cJG],x.E)
C.d5X=new A.a6(C.bZ,["No caso da Renata",C.cos,C.coF],x.M)
C.d2s=new A.a6(C.eP,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cZ2,C.cj0,C.d5X],x.M)
C.czJ=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d8l=new A.a6(C.e8,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.d1a,C.d2s,C.czJ,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.ccv=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.c5s=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.cfP=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.cvW=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.d3U=new A.a6(C.bP,["A cl\xe1usula",C.cvW,"O combinado aponta para fora."],x.M)
C.csi=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.d4s=new A.a6(C.bP,["O momento",C.csi,"A defesa precisa levantar o ponto."],x.M)
C.cWc=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.d3C=new A.a6(C.bP,["O limite",C.cWc,"Nem toda causa pode ser exportada."],x.M)
C.cUo=w([C.d3U,C.d4s,C.d3C],x.J)
C.ciP=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.cbx=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.coK=w(["Requisito","Efeito"],x.s)
C.c6p=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.cH8=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.ckk=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cQV=w([C.c6p,C.cH8,C.ckk],x.E)
C.d64=new A.a6(C.bZ,["Quando o Brasil sai da causa",C.coK,C.cQV],x.M)
C.d1h=new A.a6(C.fW,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.ccv,C.c5s,y.o,C.cfP,C.cUo,C.ciP,C.cbx,C.d64],x.M)
C.cnl=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.cfA=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.ch2=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.cgM=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.cdu=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cx0=w([C.ch2,C.cgM,C.cdu],x.E)
C.d5j=new A.a6(C.bZ,["No caso da Helena",C.acP,C.cx0],x.M)
C.d2o=new A.a6(C.eP,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cnl,C.cfA,C.d5j],x.M)
C.cPt=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d8m=new A.a6(C.e8,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.d1h,C.d2o,C.cPt,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c9W=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.cu5=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c6g=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.ckC=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.d4j=new A.a6(C.bP,["R\xe9u aqui",C.ckC,"A pessoa responde onde mora ou se instala."],x.M)
C.ctC=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.d4x=new A.a6(C.bP,["Obriga\xe7\xe3o aqui",C.ctC,"O cumprimento puxa o processo."],x.M)
C.cGj=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.d4_=new A.a6(C.bP,["Fato ou ato aqui",C.cGj,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cP2=w([C.d4j,C.d4x,C.d4_],x.J)
C.cnF=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cNV=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cIc=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.cl9=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c6N=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.clo=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.cud=w([C.cl9,C.c6N,C.clo],x.E)
C.d5i=new A.a6(C.bZ,["As tr\xeas liga\xe7\xf5es do art. 21",C.cIc,C.cud],x.M)
C.d19=new A.a6(C.fW,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c9W,C.cu5,y.o,C.c6g,C.cP2,C.cnF,C.cNV,C.d5i],x.M)
C.cfB=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c60=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cOB=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cFO=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cC6=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cUe=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.ce1=w([C.cFO,C.cC6,C.cUe],x.E)
C.d5B=new A.a6(C.bZ,["No caso da Camila",C.cOB,C.ce1],x.M)
C.d2h=new A.a6(C.eP,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.cfB,C.c60,C.d5B],x.M)
C.ceg=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d8n=new A.a6(C.e8,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.d19,C.d2h,C.ceg,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cHu=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.cks=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cqe=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.cso=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.d4q=new A.a6(C.bP,["Regra",C.cso,"A porta n\xe3o fecha com o dano."],x.M)
C.cSy=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.d3Y=new A.a6(C.bP,["Utilidade",C.cSy,"Declarar continua servindo."],x.M)
C.cRH=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.d4o=new A.a6(C.bP,["N\xe3o confunda",C.cRH,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cEp=w([C.d4q,C.d3Y,C.d4o],x.J)
C.cwZ=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cYS=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.cdM=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.ccT=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cZh=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.cw5=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cYq=w([C.ccT,C.cZh,C.cw5],x.E)
C.d66=new A.a6(C.bZ,["Antes e depois da viola\xe7\xe3o",C.cdM,C.cYq],x.M)
C.d18=new A.a6(C.fW,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.cHu,C.cks,y.p,C.cqe,C.cEp,C.cwZ,C.cYS,C.d66],x.M)
C.ciV=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cpi=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.cgi=w(["Fato","Efeito"],x.s)
C.cYk=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cRB=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cPE=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.ccA=w([C.cYk,C.cRB,C.cPE],x.E)
C.d5Z=new A.a6(C.bZ,["No caso do Thiago",C.cgi,C.ccA],x.M)
C.d2d=new A.a6(C.eP,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.ciV,C.cpi,C.d5Z],x.M)
C.czY=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d8o=new A.a6(C.e8,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.d18,C.d2d,C.czY,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cTI=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.cpx=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.cA6=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c9V=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.d4t=new A.a6(C.bP,["Comunicar e provar",C.c9V,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c5W=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.d4h=new A.a6(C.bP,["Decidir e cumprir",C.c5W,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cJy=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.d3Z=new A.a6(C.bP,["Apoiar e completar",C.cJy,"A lista fecha sem abrir para o proibido."],x.M)
C.cVM=w([C.d4t,C.d4h,C.d3Z],x.J)
C.cSD=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cEV=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cmv=w(["Objeto","Exemplo"],x.s)
C.cNn=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.cgr=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cuh=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.clG=w([C.cNn,C.cgr,C.cuh],x.E)
C.d5E=new A.a6(C.bZ,["Os objetos do art. 27",C.cmv,C.clG],x.M)
C.d1n=new A.a6(C.fW,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cTI,C.cpx,y.k,C.cA6,C.cVM,C.cSD,C.cEV,C.d5E],x.M)
C.cpO=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.ccw=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.cu9=w(["Objeto","Como aparece"],x.s)
C.ctK=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cSG=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.cfN=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cr9=w([C.ctK,C.cSG,C.cfN],x.E)
C.d5v=new A.a6(C.bZ,["No caso da L\xedvia",C.cu9,C.cr9],x.M)
C.d2c=new A.a6(C.eP,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.cpO,C.ccw,C.d5v],x.M)
C.cTR=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d8p=new A.a6(C.e8,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.d1n,C.d2c,C.cTR,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cLp=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cnr=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.cdn=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.cad=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.d49=new A.a6(C.bP,["Passado",C.cad,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.cdB=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.d3L=new A.a6(C.bP,["Futuro",C.cdB,"Processo velho, regra nova daqui para frente."],x.M)
C.cgV=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.d4v=new A.a6(C.bP,["Cuidado",C.cgV,"Isolamento dos atos processuais."],x.M)
C.cvf=w([C.d49,C.d3L,C.d4v],x.J)
C.cng=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cZr=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cns=w(["Momento","Regra que vale"],x.s)
C.cVG=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cIC=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cYA=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.cgY=w([C.cVG,C.cIC,C.cYA],x.E)
C.d5S=new A.a6(C.bZ,["Antes e depois da regra nova",C.cns,C.cgY],x.M)
C.d1i=new A.a6(C.fW,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cLp,C.cnr,y.g,C.cdn,C.cvf,C.cng,C.cZr,C.d5S],x.M)
C.c7e=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.ceb=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.cd5=w(["Ato","Destino"],x.s)
C.cLe=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.cl2=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cQO=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cun=w([C.cLe,C.cl2,C.cQO],x.E)
C.d5p=new A.a6(C.bZ,["No caso do Andr\xe9",C.cd5,C.cun],x.M)
C.d2i=new A.a6(C.eP,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c7e,C.ceb,C.d5p],x.M)
C.cpD=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d8q=new A.a6(C.e8,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.d1i,C.d2i,C.cpD,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ccX=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.cpP=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cOX=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c7w=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.d4L=new A.a6(C.eQ,[C.c7w,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.chU=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.d4T=new A.a6(C.eQ,[C.chU,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.ckp=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.d4U=new A.a6(C.eQ,[C.ckp,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cFo=w([C.d4L,C.d4T,C.d4U],x.J)
C.cX8=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cRZ=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.crH=w(["Quem","Como coopera"],x.s)
C.c7i=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cn7=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.cAg=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.cgg=w([C.c7i,C.cn7,C.cAg],x.E)
C.d5K=new A.a6(C.bZ,["Cada um faz a sua parte",C.crH,C.cgg],x.M)
C.d1c=new A.a6(C.fW,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.ccX,C.cpP,y.d,C.cOX,C.cFo,C.cX8,C.cRZ,C.d5K],x.M)
C.cqV=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.cdr=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cCN=w(["Lado","O que entregou"],x.s)
C.coY=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.cfC=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cpo=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cPb=w([C.coY,C.cfC,C.cpo],x.E)
C.d69=new A.a6(C.bZ,["No caso da Paula",C.cCN,C.cPb],x.M)
C.d2v=new A.a6(C.eP,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cqV,C.cdr,C.d69],x.M)
C.cxA=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d8r=new A.a6(C.e8,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.d1c,C.d2v,C.cxA,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.cbE=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.cd4=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.ckG=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cYm=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cDn=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cnh=w(["Pe\xe7a","Papel"],x.s)
C.cty=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.cyE=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cqX=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.cax=w([C.cty,C.cyE,C.cqX],x.E)
C.d5k=new A.a6(C.bZ,["A r\xe9gua e o caminho",C.cnh,C.cax],x.M)
C.cTd=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.d41=new A.a6(C.bP,["A r\xe9gua",C.cTd,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c7d=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.d4a=new A.a6(C.bP,["Direitos no caminho",C.c7d,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.ck3=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.d4r=new A.a6(C.bP,["Se ferir",C.ck3,"Processo injusto n\xe3o se sustenta."],x.M)
C.cX3=w([C.d41,C.d4a,C.d4r],x.J)
C.d7W=new A.a6(C.Hl,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.cbE,C.cd4,y.d,C.ckG,C.cYm,C.cDn,C.d5k,C.cX3],x.M)
C.ciY=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c9k=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.ckh=w(["Lado","Direito"],x.s)
C.cbU=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cqg=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.cem=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cRc=w([C.cbU,C.cqg,C.cem],x.E)
C.d5P=new A.a6(C.bZ,["Na audi\xeancia da L\xfacia",C.ckh,C.cRc],x.M)
C.d71=new A.a6(C.Hn,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.ciY,C.c9k,C.d5P],x.M)
C.cxQ=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d8s=new A.a6(C.e8,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d7W,C.d71,C.cxQ,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.cbT=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cPu=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cD5=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.d4E=new A.a6(C.eQ,[C.cD5,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cFx=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.d4K=new A.a6(C.eQ,[C.cFx,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cM0=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.d4Y=new A.a6(C.eQ,[C.cM0,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.csH=w([C.d4E,C.d4K,C.d4Y],x.J)
C.cOM=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cE9=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cFT=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.chB=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c70=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cVt=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.cea=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.cdE=w([C.c70,C.cVt,C.cea],x.E)
C.d5l=new A.a6(C.bZ,["A fila da senten\xe7a",C.chB,C.cdE],x.M)
C.d23=new A.a6(C.Hm,[y.d,C.cbT,C.cPu,C.csH,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cOM,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cE9,C.cFT,C.d5l],x.M)
C.ca5=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c9T=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cLx=w(["Momento","Posi\xe7\xe3o"],x.s)
C.ccJ=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.cg1=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cHQ=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cD8=w([C.ccJ,C.cg1,C.cHQ],x.E)
C.d5F=new A.a6(C.bZ,["Na fila do Carlos",C.cLx,C.cD8],x.M)
C.d2f=new A.a6(C.eP,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.ca5,C.c9T,C.d5F],x.M)
C.ckE=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d8t=new A.a6(C.e8,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.d23,C.d2f,C.ckE,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cc7=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c9m=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cEu=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.d4O=new A.a6(C.eQ,[C.cEu,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cyt=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.d4S=new A.a6(C.eQ,[C.cyt,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.ck1=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.d4I=new A.a6(C.eQ,[C.ck1,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.cA2=w([C.d4O,C.d4S,C.d4I],x.J)
C.ch1=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c71=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.cGT=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.coJ=w(["Regra","Efeito"],x.s)
C.cwu=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cmp=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.ceO=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.cfa=w([C.cwu,C.cmp,C.ceO],x.E)
C.d5V=new A.a6(C.bZ,["Porta e motivo",C.coJ,C.cfa],x.M)
C.d25=new A.a6(C.Hm,[y.d,C.cc7,C.c9m,C.cA2,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.ch1,"Entenda o art. 11: porta aberta e motivo escrito",C.c71,C.cGT,C.d5V],x.M)
C.cTj=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c5Q=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cwH=w(["Caso","Como foi"],x.s)
C.cIE=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.cjo=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cuu=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cZl=w([C.cIE,C.cjo,C.cuu],x.E)
C.d5t=new A.a6(C.bZ,["Nos dois julgamentos",C.cwH,C.cZl],x.M)
C.d2t=new A.a6(C.eP,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cTj,C.c5Q,C.d5t],x.M)
C.cm_=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d8u=new A.a6(C.e8,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.d25,C.d2t,C.cm_,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cOW=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.cgG=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cIq=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.d4J=new A.a6(C.eQ,[C.cIq,"Primeiro ouve, depois decide.","A regra"],x.M)
C.co1=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.d4M=new A.a6(C.eQ,[C.co1,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cuR=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.d4H=new A.a6(C.eQ,[C.cuR,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.ckR=w([C.d4J,C.d4M,C.d4H],x.J)
C.cry=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.ccO=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.ccx=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cPD=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cLl=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cCR=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cuQ=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.cdd=w([C.cLl,C.cCR,C.cuQ],x.E)
C.d5D=new A.a6(C.bZ,["Regra e exce\xe7\xf5es",C.cPD,C.cdd],x.M)
C.d22=new A.a6(C.Hm,[y.d,C.cOW,C.cgG,C.ckR,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.cry,"Entenda o art. 9: primeiro ouve, depois decide contra",C.ccO,C.ccx,C.d5D],x.M)
C.cVn=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cSt=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cNa=w(["Caso","Ordem da oitiva"],x.s)
C.cL7=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cGd=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cID=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c9c=w([C.cL7,C.cGd,C.cID],x.E)
C.d62=new A.a6(C.bZ,["Na semana da Camila",C.cNa,C.c9c],x.M)
C.d2w=new A.a6(C.eP,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cVn,C.cSt,C.d62],x.M)
C.cgj=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d8v=new A.a6(C.e8,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.d22,C.d2w,C.cgj,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cFq=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cTJ=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cHK=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cEQ=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.d46=new A.a6(C.bP,["O pedido",C.cEQ,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.cw2=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.d44=new A.a6(C.bP,["O que n\xe3o existe",C.cw2,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.ckf=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.d4y=new A.a6(C.bP,["O caminho",C.ckf,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cZm=w([C.d46,C.d44,C.d4y],x.J)
C.cbL=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c9w=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.ca7=w(["Situa\xe7\xe3o","Via"],x.s)
C.cqI=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.cpB=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cHF=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cwM=w([C.cqI,C.cpB,C.cHF],x.E)
C.d5Y=new A.a6(C.bZ,["Aux\xedlio direto ou homologa\xe7\xe3o",C.ca7,C.cwM],x.M)
C.d1d=new A.a6(C.fW,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cFq,C.cTJ,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cHK,C.cZm,C.cbL,C.c9w,C.d5Y],x.M)
C.cpM=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.ct1=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.ch9=w(["Elemento","Consequ\xeancia"],x.s)
C.cD2=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.clp=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cq7=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cUx=w([C.cD2,C.clp,C.cq7],x.E)
C.d5O=new A.a6(C.bZ,["No caso da testemunha",C.ch9,C.cUx],x.M)
C.d2u=new A.a6(C.eP,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.cpM,C.ct1,C.d5O],x.M)
C.cD3=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d8w=new A.a6(C.e8,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.d1d,C.d2u,C.cD3,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cnz=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cY8=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cFp=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cHS=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cWM=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cqj=w(["Etapa","O que entrega"],x.s)
C.cYn=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.cfT=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cV5=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.cci=w([C.cYn,C.cfT,C.cV5],x.E)
C.d5o=new A.a6(C.bZ,["Ganhar de verdade",C.cqj,C.cci],x.M)
C.cht=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.d3K=new A.a6(C.bP,["Completa",C.cht,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.cbK=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.d48=new A.a6(C.bP,["No tempo justo",C.cbK,"Nem atropelo, nem eternidade."],x.M)
C.cld=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.d4b=new A.a6(C.bP,["De verdade",C.cld,"Ganhar \xe9 receber."],x.M)
C.czh=w([C.d3K,C.d48,C.d4b],x.J)
C.d7X=new A.a6(C.Hl,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cnz,C.cY8,y.d,C.cFp,C.cHS,C.cWM,C.d5o,C.czh],x.M)
C.cig=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c5M=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.cfJ=w(["Etapa","Resultado"],x.s)
C.cs4=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cwP=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cHz=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cqT=w([C.cs4,C.cwP,C.cHz],x.E)
C.d5y=new A.a6(C.bZ,["No caso da dona Cleusa",C.cfJ,C.cqT],x.M)
C.d7_=new A.a6(C.Hn,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.cig,C.c5M,C.d5y],x.M)
C.cau=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d8x=new A.a6(C.e8,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d7X,C.d7_,C.cau,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.cyC=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.cfM=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cLy=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cqh=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.d4B=new A.a6(C.eQ,[C.cqh,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.ch3=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.d4D=new A.a6(C.eQ,[C.ch3,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cM2=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.d4Q=new A.a6(C.eQ,[C.cM2,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cM8=w([C.d4B,C.d4D,C.d4Q],x.J)
C.ckH=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.cAj=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c8u=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.coA=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.ccj=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cMI=w([C.c8u,C.coA,C.ccj],x.E)
C.d61=new A.a6(C.bZ,["Mesmas chances",C.aaD,C.cMI],x.M)
C.d17=new A.a6(C.fW,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.cyC,C.cfM,y.d,C.cLy,C.cM8,C.ckH,C.cAj,C.d61],x.M)
C.chn=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cly=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cQU=w(["Momento","Direito garantido"],x.s)
C.csJ=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cOa=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cYw=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.cf7=w([C.csJ,C.cOa,C.cYw],x.E)
C.d5U=new A.a6(C.bZ,["Na causa da S\xf4nia",C.cQU,C.cf7],x.M)
C.d29=new A.a6(C.eP,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.chn,C.cly,C.d5U],x.M)
C.ccM=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d8y=new A.a6(C.e8,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.d17,C.d29,C.ccM,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5O=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cml=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cYM=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cqG=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cIw=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cqM=w(["Caminho","Como funciona"],x.s)
C.cPW=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cQn=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c5J=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.cck=w([C.cPW,C.cQn,C.c5J],x.E)
C.d63=new A.a6(C.bZ,["Caminhos de solu\xe7\xe3o",C.cqM,C.cck],x.M)
C.cwb=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.d4d=new A.a6(C.bP,["Porta aberta",C.cwb,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cOL=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.d45=new A.a6(C.bP,["Sem briga",C.cOL,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cul=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.d3F=new A.a6(C.bP,["Arbitragem",C.cul,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cX5=w([C.d4d,C.d45,C.d3F],x.J)
C.d7Y=new A.a6(C.Hl,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c5O,C.cml,y.d,C.cYM,C.cqG,C.cIw,C.d63,C.cX5],x.M)
C.cq6=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.caR=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cVK=w(["Momento","O que vale"],x.s)
C.cWH=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cLP=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cWa=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.cas=w([C.cWH,C.cLP,C.cWa],x.E)
C.d67=new A.a6(C.bZ,["No caso do muro",C.cVK,C.cas],x.M)
C.d6Z=new A.a6(C.Hn,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.cq6,C.caR,C.d67],x.M)
C.c9X=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d8z=new A.a6(C.e8,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d7Y,C.d6Z,C.c9X,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.cq2=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cUO=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.czg=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cL6=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.d4n=new A.a6(C.bP,["Rela\xe7\xe3o jur\xeddica",C.cL6,"O juiz diz como as coisas s\xe3o."],x.M)
C.cJR=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.d4f=new A.a6(C.bP,["Documento",C.cJR,"Verdadeiro ou falso, declarado."],x.M)
C.c6e=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.d4w=new A.a6(C.bP,["Efeito",C.c6e,"Declarar j\xe1 resolve."],x.M)
C.cNr=w([C.d4n,C.d4f,C.d4w],x.J)
C.cvZ=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cG1=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cqY=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cOV=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cLD=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cxz=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.ceX=w([C.cOV,C.cLD,C.cxz],x.E)
C.d5A=new A.a6(C.bZ,["O que pode ser declarado",C.cqY,C.ceX],x.M)
C.d1p=new A.a6(C.fW,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.cq2,C.cUO,y.p,C.czg,C.cNr,C.cvZ,C.cG1,C.d5A],x.M)
C.cfO=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cEZ=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cnd=w(["Pedido","Resultado"],x.s)
C.crf=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.caw=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.cm4=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cwX=w([C.crf,C.caw,C.cm4],x.E)
C.d5u=new A.a6(C.bZ,["No caso da Camila",C.cnd,C.cwX],x.M)
C.d2e=new A.a6(C.eP,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.cfO,C.cEZ,C.d5u],x.M)
C.cvv=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d8A=new A.a6(C.e8,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.d1p,C.d2e,C.cvv,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cuB=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cje=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cXa=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cON=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.d4m=new A.a6(C.bP,["Processo l\xe1 fora",C.cON,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cNc=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.d42=new A.a6(C.bP,["Ressalva",C.cNc,"O tratado pode mudar a regra."],x.M)
C.csp=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.d3Q=new A.a6(C.bP,["Homologa\xe7\xe3o",C.csp,"Os dois caminhos coexistem."],x.M)
C.crD=w([C.d4m,C.d42,C.d3Q],x.J)
C.cp5=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cZ9=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cYL=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cWK=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cGv=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cJF=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.cd2=w([C.cWK,C.cGv,C.cJF],x.E)
C.d5I=new A.a6(C.bZ,["Processo fora e processo aqui",C.cYL,C.cd2],x.M)
C.d1o=new A.a6(C.fW,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cuB,C.cje,y.o,C.cXa,C.crD,C.cp5,C.cZ9,C.d5I],x.M)
C.c6W=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.cf5=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.cc1=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.coh=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cjt=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c8s=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cYj=w([C.coh,C.cjt,C.c8s],x.E)
C.d5Q=new A.a6(C.bZ,["No caso do Ricardo",C.cc1,C.cYj],x.M)
C.d2a=new A.a6(C.eP,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c6W,C.cf5,C.d5Q],x.M)
C.cuj=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d8B=new A.a6(C.e8,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.d1o,C.d2a,C.cuj,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cKc=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.cfh=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cJm=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.ch4=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.d4X=new A.a6(C.eQ,[C.ch4,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cF1=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.d4R=new A.a6(C.eQ,[C.cF1,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.crm=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.d4W=new A.a6(C.eQ,[C.crm,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.cAl=w([C.d4X,C.d4R,C.d4W],x.J)
C.cA_=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cL9=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.cby=w(["Cuidado","O que manda"],x.s)
C.cn5=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cLm=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.cs8=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cIa=w([C.cn5,C.cLm,C.cs8],x.E)
C.d5n=new A.a6(C.bZ,["Os cuidados do juiz",C.cby,C.cIa],x.M)
C.d1b=new A.a6(C.fW,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cKc,C.cfh,y.d,C.cJm,C.cAl,C.cA_,C.cL9,C.d5n],x.M)
C.cmV=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.caL=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cna=w(["Parte","Resultado"],x.s)
C.cek=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cql=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cYg=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cnp=w([C.cek,C.cql,C.cYg],x.E)
C.d5J=new A.a6(C.bZ,["No caso do Andr\xe9",C.cna,C.cnp],x.M)
C.d2n=new A.a6(C.eP,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cmV,C.caL,C.d5J],x.M)
C.c5X=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d8C=new A.a6(C.e8,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.d1b,C.d2n,C.c5X,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.dg1={cf88:0,cf:1,"cf88-adct":2}
C.an_=new A.a6(C.dg1,["cf88","cf88","cf88-adct"],x.l)
C.dgX={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d94=new A.a6(C.dgX,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aVP=new A.F(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aYz=new A.F(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.b_s=new A.F(1,1,0.8,0.5019607843137255,D.p)
C.aTU=new A.F(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aWP=new A.F(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aYd=new A.F(1,1,0.596078431372549,0,D.p)
C.aZ3=new A.F(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aWn=new A.F(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aYW=new A.F(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.d8M=new A.dz([50,C.aVP,100,C.aYz,200,C.b_s,300,C.aTU,400,C.aWP,500,C.aYd,600,C.aZ3,700,C.aWn,800,C.aYW,900,D.Zk],x.g4)
C.RG=new A.YW(C.d8M,1,1,0.596078431372549,0,D.p)
C.aWA=new A.F(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.b_q=new A.F(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aXR=new A.F(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aZe=new A.F(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.b_m=new A.F(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aTL=new A.F(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aZw=new A.F(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aXp=new A.F(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aXk=new A.F(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aWl=new A.F(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d8L=new A.dz([50,C.aWA,100,C.b_q,200,C.aXR,300,C.aZe,400,C.b_m,500,C.aTL,600,C.aZw,700,C.aXp,800,C.aXk,900,C.aWl],x.g4)
C.H8=new A.YW(C.d8L,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.dl4=new A.q(11.75,3.75)
C.dlj=new A.q(0,0.025)
C.aBH=new B.b3t(null)
C.aRJ=new A.cS(D.v,null,null,C.aBH,null)
C.dmE=new A.B(BI.k3,C.aRJ,null)
C.evo=new A.H("Buscando tr\xeas videoaulas deste tema...",null,D.Vg,D.I,null,null,null,null,null,null,null)
C.e58=new A.v(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.esX=new A.H("A primeira busca pode levar alguns segundos.",null,C.e58,D.I,null,null,null,null,null,null,null)
C.cZk=w([D.u5,D.bx,C.evo,D.ai,C.esX],x.p)
C.b_U=new A.eg(D.C,D.d,D.e,D.i,null,D.j,null,0,C.cZk,null)
C.dmY=new A.B(BN.a0U,C.b_U,null)
C.ddl=new BD.EK(D.aq,"Ouvindo o grifo por voz",null)
C.dnj=new A.B(D.bN,C.ddl,null)
C.evu=new A.H("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.j6,null,null,null,null,null,null,null,null)
C.dnv=new A.B(D.ao,C.evu,null)
C.b6d=new A.P(10,18,10,0)
C.dof=new A.B(C.b6d,C.aBH,null)
C.vR=new B.bC2(2,"annotationAndForms")
C.dw2=new B.bC3(1,"center")
C.dwb=new B.acO(0,"fit")
C.dwc=new B.acO(1,"fill")
C.zU=new B.acO(3,"none")
C.So=new B.rs(0,"top")
C.dwr=new B.rs(1,"left")
C.aoo=new B.rs(10,"bottomLeft")
C.dws=new B.rs(11,"bottomCenter")
C.aop=new B.rs(12,"bottomRight")
C.dwt=new B.rs(2,"right")
C.Hz=new B.rs(3,"bottom")
C.aoq=new B.rs(4,"topLeft")
C.dwu=new B.rs(5,"topCenter")
C.aor=new B.rs(6,"topRight")
C.dwv=new B.rs(7,"centerLeft")
C.dww=new B.rs(8,"center")
C.dwx=new B.rs(9,"centerRight")
C.Sp=new B.acT(0,"high")
C.HA=new B.acT(2,"low")
C.dwC=new B.jr(0,0,0,0)
C.mR=new B.lY(0,"ltr")
C.HB=new B.lY(1,"rtl")
C.zV=new B.lY(2,"vrtl")
C.HC=new B.lY(3,"unknown")
C.vS=new B.aFL(0,"a")
C.Sq=new B.aFL(1,"b")
C.b5f=new A.aP(6e4)
C.dwD=new B.aFM(D.iL,D.Dj,C.b5f)
C.dwE=new B.ZG(0,"tap")
C.dwF=new B.ZG(1,"doubleTap")
C.dwG=new B.ZG(2,"longPress")
C.dwH=new B.ZG(3,"secondaryTap")
C.aos=new B.QH(0,"selectedText")
C.aot=new B.QH(1,"nonSelectedText")
C.aou=new B.QH(2,"background")
C.dwI=new B.ad_(12,2.5)
C.dwJ=new B.ad_(8,2.7777777777777777)
C.aov=new B.QI(0,"normal")
C.aow=new B.QI(1,"hover")
C.aox=new B.QI(2,"dragging")
C.Sr=new B.EZ(0,"detached")
C.dwK=new B.EZ(2,"noVisiblePages")
C.rY=new B.EZ(3,"pending")
C.dwL=new B.EZ(4,"failed")
C.dwM=new B.EZ(5,"ready")
C.dzd=new B.bDy(1,"bgra8888")
C.e9w=new A.v(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehx=new A.H("Ouvir",null,C.e9w,null,null,null,null,null,null,null,null)
C.dAm=new A.dA(null,null,null,0,null,null,C.ehx,null)
C.dBr=new E.hu("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,"",AJ.EH,D.t,null,D.t)
C.dO9=new A.ac(11,5,22,19)
C.dOa=new A.ac(11,9,17,15)
C.dOn=new A.ac(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dOO=new B.Fj(C.lD,null)
C.aIm=new A.aC(A2.pQ,A2.pQ,D.aD,D.aD)
C.dPJ=new A.bk(C.aIm,D.A)
C.bwP=new A.a9(D.dv,20,D.bV,null,null,null)
C.e4q=new A.v(!0,D.bV,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.evP=new A.H("Assistir agora",null,C.e4q,null,null,null,null,null,null,null,null)
C.crZ=w([C.bwP,D.j1,C.evP],x.p)
C.dQz=new A.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.crZ,null)
C.bwX=new A.a9(W.mn,22,D.bk,null,null,null)
C.ejT=new A.H("Um exemplo para testar se entendeu",null,D.iC,null,null,null,null,null,null,null,null)
C.bbB=new A.aR(1,D.O,C.ejT,null)
C.cch=w([C.bwX,D.N,C.bbB],x.p)
C.dQF=new A.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.cch,null)
C.bA7=new A.a9(AY.hy,16,D.f,null,null,null)
C.emN=new A.H("Ver no Planalto",null,D.iB,null,null,null,null,null,null,null,null)
C.cey=w([C.bA7,D.N,C.emN],x.p)
C.dQT=new A.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,C.cey,null)
C.dh5={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dT1=new A.c1(C.dh5,16,x._)
C.df2={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dT4=new A.c1(C.df2,4,x._)
C.dfb={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dTu=new A.c1(C.dfb,35,x._)
C.dfI={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dUk=new A.c1(C.dfI,5,x._)
C.deT={Entenda:0,Exemplo:1}
C.dUl=new A.c1(C.deT,2,x._)
C.dWK=new A.aa(44,44,null,null)
C.aIt=new A.aC(D.mT,D.mT,D.mT,D.mT)
C.c4U=new A.BF(4,C.aIt,null,null,D.o,null,null,null,null)
C.dWZ=new A.aa(180,null,C.c4U,null)
C.bzF=new A.a9(D.cW,21,D.bV,null,null,null)
C.dX7=new A.aa(44,44,C.bzF,null)
C.aSL=new A.ij(2.4,null,null,null,null,D.o,null,null,null,null)
C.dX8=new A.aa(22,22,C.aSL,null)
C.bto=new A.a9(An.v6,null,D.a_o,null,null,null)
C.aS2=new A.cS(D.v,null,null,C.bto,null)
C.dXa=new A.aa(null,200,C.aS2,null)
C.erU=new A.H("T",null,D.awN,null,null,null,null,null,null,null,null)
C.aSd=new A.cS(D.v,null,null,C.erU,null)
C.dXc=new A.aa(44,44,C.aSd,null)
C.fmS=new A.z("rodape-artigo-oculto",x.O)
C.dXg=new A.aa(0,0,null,C.fmS)
C.bAC=new A.a9(D.cQ,22,D.f,null,null,null)
C.dXI=new A.aa(44,44,C.bAC,null)
C.dZu=new A.mA("pdfrx.backgroundWork")
C.avD=new A.xa("move")
C.avE=new A.xa("none")
C.e0h=new A.a0W(1,"sentences")
C.awu=new A.bq(" \u2014 ",null,null,D.a4,null,null,null,null,null,null,null)
C.e2J=new A.v(!0,D.o,null,null,null,null,20,D.ak,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2Q=new A.v(!0,D.a3,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e32=new A.v(!0,D.f,null,null,null,null,19,D.ak,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UE=new A.v(!0,D.bV,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3S=new A.v(!0,D.a5,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e47=new A.v(!0,D.f,null,"PlusJakartaSans",null,null,30,D.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UG=new A.v(!0,D.f,null,null,null,null,23,D.ak,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awQ=new A.v(!0,K.kz,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4A=new A.v(!0,D.a5,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4M=new A.v(!0,D.f,null,null,null,null,19,D.ak,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4Q=new A.v(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e56=new A.v(!0,D.c0,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5l=new A.v(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5v=new A.v(!0,AD.ZM,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5w=new A.v(!0,D.a5,null,null,null,null,19,D.ak,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5B=new A.v(!0,D.f,null,null,null,null,26,D.ak,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6e=new A.v(!0,D.a5,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6w=new A.v(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6Z=new A.v(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.axe=new A.v(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7s=new A.v(!0,D.cO,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7C=new A.v(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7F=new A.v(!0,D.f,null,null,null,null,18,D.ak,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e86=new A.v(!0,D.f,null,null,null,null,28,D.V,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e91=new A.v(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e97=new A.v(!0,D.jW,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9p=new A.v(!0,D.a5,null,null,null,null,27,D.V,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9B=new A.v(!0,D.a5,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.axE=new A.v(!0,D.f,null,null,null,null,17,D.ak,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eam=new A.v(!0,C.a_2,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebB=new A.v(!0,D.bV,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebC=new A.v(!0,D.a5,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebQ=new A.v(!0,D.li,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebR=new A.v(!0,D.a3,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecj=new A.v(!0,D.o,null,null,null,null,20,D.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edH=new A.v(!0,D.f,null,null,null,null,18,D.ak,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edR=new A.v(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeB=new A.v(!0,Aj.ne,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeN=new A.v(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeQ=new A.v(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeV=new A.v(!0,D.a5,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efL=new A.v(!0,AF.iJ,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egY=new A.H("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.eh7=new A.H("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.ehk=new A.H("Preparando as primeiras p\xe1ginas",null,D.tn,null,null,null,null,null,null,null,null)
C.ehr=new A.H("PERGUNTAS E PISTAS",null,C.axg,null,null,null,null,null,null,null,null)
C.e4g=new A.v(!0,D.f,null,null,null,null,26,D.V,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eiA=new A.H("Resumo",null,C.e4g,null,null,null,null,null,null,null,null)
C.axs=new A.v(!0,D.cZ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eiC=new A.H("Apagar anota\xe7\xe3o",null,C.axs,null,null,null,null,null,null,null,null)
C.ejm=new A.H("Tags",null,D.bl,null,null,null,null,null,null,null,null)
C.ed7=new A.v(!0,D.cO,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ejB=new A.H("RESUMO DO RODAP\xc9",null,C.ed7,null,null,null,null,null,null,null,null)
C.ekX=new A.H("Praticar",null,Aa.Js,null,null,null,null,null,null,null,null)
C.egx=new A.v(!0,D.li,null,null,null,null,11,D.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekZ=new A.H("RESUMO CONCEITUAL",null,C.egx,null,null,null,null,null,null,null,null)
C.elF=new A.H("Remover",null,null,null,null,null,null,null,null,null,null)
C.em4=new A.H("Anterior",null,null,null,null,null,null,null,null,null,null)
C.em8=new A.H("Onde a banca tenta confundir",null,C.UG,null,null,null,null,null,null,null,null)
C.emM=new A.H("Ir",null,null,null,null,null,null,null,null,null,null)
C.en6=new A.H("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.en9=new A.H("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.eni=new A.H("Grifar",null,D.hm,null,null,null,null,null,null,null,null)
C.enW=new A.H("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e8J=new A.v(!0,D.c0,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eoB=new A.H("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e8J,null,null,null,null,null,null,null,null)
C.ec3=new A.v(!0,D.f,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.epI=new A.H("M\xc9TODO FEYNMAN",null,C.ec3,null,null,null,null,null,null,null,null)
C.efa=new A.v(!0,D.a3,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eqo=new A.H("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.efa,D.I,null,null,null,null,null,null,null)
C.eqw=new A.H("Cor do grifo",null,D.bl,null,null,null,null,null,null,null,null)
C.e3x=new A.v(!0,D.ca,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.erc=new A.H("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.e3x,null,null,null,null,null,null,null,null)
C.ere=new A.H("Videoaula",null,D.bl,null,null,null,null,null,null,null,null)
C.es4=new A.H("Apagar todos",null,C.axs,null,null,null,null,null,null,null,null)
C.esw=new A.H("M\xc9TODO CORNELL",null,F.ayl,null,null,null,null,null,null,null,null)
C.esB=new A.H("N\xe3o foi poss\xedvel abrir este PDF agora.",null,F.Vf,D.I,null,null,null,null,null,null,null)
C.ayX=new A.H("Sua anota\xe7\xe3o",null,D.bl,null,null,null,null,null,null,null,null)
C.etf=new A.H("Anota\xe7\xe3o do artigo",null,D.hm,null,null,null,null,null,null,null,null)
C.egt=new A.v(!0,D.f,null,null,null,null,18,D.ak,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eug=new A.H("\xd7",null,C.egt,null,null,null,null,null,null,null,null)
C.euQ=new A.H("Abrindo o livro",null,Al.wC,null,null,null,null,null,null,null,null)
C.evM=new A.H("A cena do caso, antes da decis\xe3o.",null,BR.V6,null,null,null,null,null,null,null,null)
C.ewo=new A.H("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,Bm.axn,null,null,null,null,null,null,null,null)
C.eba=new A.v(!0,K.kz,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.exa=new A.H("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.eba,null,null,null,null,null,null,null,null)
C.exc=new A.H("Fun\xe7\xf5es",null,Aa.Js,null,null,null,null,null,null,null,null)
C.azm=new B.a18(0,"conceitual")
C.exU=new B.a18(1,"feynman")
C.exV=new B.a18(2,"cornell")
C.fcc=A.cX("acN")
C.fcd=A.cX("K1")
C.fce=A.cX("eO4")
C.fcf=A.cX("K2")
C.fcg=A.cX("C0")
C.fch=A.cX("eO9")
C.fdu=new A.z("busca-artigo-proxima",x.O)
C.fdG=new A.z("contagem-busca-artigo",x.O)
C.fdO=new A.z("aula-artigo-paginas",x.O)
C.fed=new A.z("remover-grifo-gaveta",x.O)
C.feg=new A.z("campo-anotacao-grifo",x.O)
C.feu=new A.z("aula-artigo-ouvir-inteira",x.O)
C.ff6=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.ff9=new A.z("campo-busca-artigo",x.O)
C.ffw=new A.z("resumo-artigo-cornell",x.O)
C.ffz=new A.z("ideia-brilho-painel-inicio",x.O)
C.ffQ=new A.z("ideia-card-unico-vermelho",x.O)
C.ffZ=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.fg_=new A.z("caneta-grifo-artigo",x.O)
C.fg5=new A.z("fonte-mais",x.O)
C.fgc=new A.z("menu-rodape-artigo",x.O)
C.fge=new A.z("adicionar-tag-grifo",x.O)
C.fgj=new A.z("videoaula-artigo-tela",x.O)
C.fgq=new A.z("busca-artigo-fechar",x.O)
C.fgC=new A.z("selo-grifar-quantidade",x.O)
C.fgH=new A.z("alternancia-partes-artigo",x.O)
C.fgM=new A.z("resumo-artigo-conceitual",x.O)
C.fgS=new A.z("botao-busca-artigo",x.O)
C.fh6=new A.z("salvar-grifo-gaveta",x.O)
C.fhn=new A.z("pdf-botao-busca",x.O)
C.fhq=new A.z("brasao-fixo-artigo",x.O)
C.fhO=new A.z("chavinha-grifo-pronto",x.O)
C.fhV=new A.z("aula-artigo-proxima",x.O)
C.fhX=new A.z("interruptor-grifo-pronto",x.O)
C.fiw=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.fiv=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.fiH=new A.z("botao-fechar-artigo-flutuante",x.O)
C.fiM=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.fj9=new A.z("aula-artigo-anterior",x.O)
C.fja=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.fji=new A.z("campo-tag-grifo",x.O)
C.fjr=new A.z("pdf-painel-esquerdo",x.O)
C.fjH=new A.z("funcoes-artigo-tela-toda",x.O)
C.fks=new A.z("pdf-barra-busca",x.O)
C.fkC=new A.z("pdf-botao-painel",x.O)
C.fkI=new A.z("aula-artigo-vazia",x.O)
C.fkT=new A.z("botao-fonte-artigo",x.O)
C.fl2=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.flf=new A.z("pdf-botao-tela-cheia",x.O)
C.flk=new A.z("fonte-menos",x.O)
C.flD=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.flH=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fmh=new A.z("termos-piloto-cp-art1",x.O)
C.fmg=new A.z("termos-piloto-cp-art7",x.O)
C.fmj=new A.z("gaveta-anotacao-grifo",x.O)
C.fmk=new A.z("pdfrxAnchorAPositioned",x.O)
C.fml=new A.z("pdfrxAnchorBPositioned",x.O)
C.fmm=new A.z("pdfrxContextMenuPositioned",x.O)
C.fmn=new A.z("pdfrxMagnifierPositioned",x.O)
C.fmv=new A.z("busca-artigo-anterior",x.O)
C.fmw=new A.z("barra-busca-artigo",x.O)
C.fmK=new A.z("pdf-sair-tela-cheia",x.O)
C.fmZ=new A.z("lista-grifo-pronto",x.O)
C.fng=new A.z("texto-artigo",x.O)
C.fno=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fnF=new A.z("diferencas-piloto-cp-art1",x.O)
C.fnE=new A.z("diferencas-piloto-cp-art7",x.O)
C.fnG=new A.z("resumo-artigo-feynman",x.O)
C.fo1=new A.z("aula-artigo-carregando",x.O)
C.bqx=new A.ah(57911,"MaterialIcons",!1)
C.bBu=new A.a9(C.bqx,50,C.H8,null,null,null)
C.foH=new A.u_(C.bBu,D.HF,null,null)
C.a3J=new A.ah(61296,"MaterialIcons",!1)
C.fqA=new B.aiF(C.a3J,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.aAM=new B.MA(C.a3J,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fqF=new B.MA(C.ES,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fqG=new B.MA(S.lu,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fqH=new B.MA(S.lu,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fqI=new B.MA(C.ES,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fqO=new B.MC(null)
C.wT=new B.al4(0,"pan")
C.Br=new B.al4(1,"scale")
C.aB9=new B.al4(2,"rotate")
C.BA=new B.a43(0,"invalid")
C.fwj=new B.a43(1,"incomplete")
C.aBw=new B.a43(2,"complete")
C.l7=new B.a4o(0,"none")
C.Ke=new B.a4o(1,"free")
C.hN=new B.a4o(2,"a")
C.i4=new B.a4o(3,"b")
C.bt9=new A.ah(985265,"MaterialIcons",!1)
C.fwT=new B.Nh(C.bt9,"Onde a explica\xe7\xe3o costuma travar",D.aq,null)
C.fwU=new B.Nh(D.hY,"O conceito, parte por parte",D.cF,null)
C.fwV=new B.Nh(S.lu,"Palavras que sustentam o conceito",D.cF,null)
C.fwW=new B.Nh(D.lt,"Agora conte em passos simples",D.aq,null)
C.fwX=new B.Nh(Af.nU,"N\xe3o confunda",D.aq,null)
C.fxh=new B.a4D(0,"none")
C.fxi=new B.a4D(1,"unmeasured")
C.fxj=new B.a4D(2,"preview")
C.fxk=new B.a4D(3,"partial")})();(function staticFields(){$.ecf=A.J(x.N,A.D("IC"))
$.esC=A.J(x.N,A.D("a3<IC?>"))
$.ed9=A.J(x.N,A.D("S<c,K<bg>>"))
$.etP=A.ar(x.N)
$.dPX=A.J(x.N,x.T)
$.esB=A.J(x.N,A.D("a3<AE>"))
$.eu1=!1
$.dRg=A.ar(x.K)
$.erl=0
$.euZ=0
$.e9R=null
$.emE=null
$.edQ=A.J(x.K,A.D("Ig"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fiB","e6v",()=>new A.fm(new B.bCc(),A.J(A.D("EX"),A.D("b2<rr,K_>")),A.D("fm<EX,rr,K_>")))
w($,"flV","eDt",()=>new B.bD0())
w($,"flY","eDv",()=>new A.T())
w($,"fiA","eBz",()=>B.eNX(new B.bC4()))
w($,"fiC","eBA",()=>{var u,t,s=A.J(x.S,A.D("ou"))
for(u=0;u<14;++u){t=C.cF3[u]
s.n(0,t.c,t)}return s})
w($,"fiD","eBB",()=>A.kT(null))
w($,"fiF","eBC",()=>A.V("(\\s+)",!0,!1,!1,!0))
w($,"fiE","egh",()=>A.V("\\r?\\n",!0,!1,!1,!0))
v($,"eO8","b8d",()=>new B.bD_())})()};
(a=>{a["xPl+sMwBa+rORw1h7ZJ/gpnSDwE="]=a.current})($__dart_deferred_initializers__);