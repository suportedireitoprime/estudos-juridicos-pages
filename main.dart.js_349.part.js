((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AK,AL,AM,Af,AN,AO,AP,AQ,AR,AS,AT,AU,A_,AV,AW,A4,G,L,AX,AY,AZ,A0,Ag,A5,A6,Ah,B_,B0,B1,B2,B3,A7,B4,B5,K,B6,Ai,N,Aj,B7,B8,Ak,B9,O,A8,Ba,Al,Am,B={
f59(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.ay(A.f9("RGB conversion from rgbaFloat32 data is not implemented"))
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
r=A.ib(0,l,D.m.hH(d.byteLength,s),l,l)*s
if(D.m.a3(r,4)!==0)A.ay(A.d4("The number of bytes to view must be a multiple of 4",l))
q=J.e6b(D.bn.gcT(d),d.byteOffset+0*s,D.m.af(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.Ad(J.nj(D.en.gcT(t)),!0,l,l)},
bDx:function bDx(d,e){this.a=d
this.b=e},
bsc:function bsc(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
e73(d){var w,v,u,t,s,r,q,p,o="exemplo",n="imagem_url",m=new B.bgw(),l=d.h(0,"titulo")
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
if(r.b(d.h(0,o))){p=J.r(r.a(d.h(0,o)),n)
r=p==null?J.r(r.a(d.h(0,o)),"imagem"):p
if(r==null)r=""}else r=""}r=A.nh(A.n(r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
A.nh(A.n(p==null?"":p))
return new B.IC(l,w,v,u,t,s,r)},
bgx(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.Q(d)
v=B.B4(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.af(t==null?D.d8:t)
while(t.t())u.push(B.B4(t.gC(t)))
t=x.bm
s=A.I(new A.X(u,new B.bgy(v),t),t.i("M.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new E.aKk(D.b.p(A.n(w==null?"":w)),v,s)},
B4(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.af(d==null?D.d8:d)
while(w.t()){v=w.gC(w)
if(D.b.p(A.n(v)).length!==0)u.push(D.b.p(A.n(v)))}return u},
ewJ(d){var w=D.b.cF(D.b.cF(D.b.p(d),A.V("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.V("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.p(w.length!==0?w[0].toUpperCase()+D.b.aw(w,1):w)},
HB(d,e){var w,v=D.b.p(d)
v=A.a4(v.toLowerCase(),"artigo","")
v=A.a4(v,"art.","")
v=A.a4(v,"\xba","")
w=D.b.p(A.a4(v,"\xb0",""))
v=A.V("\\s+",!0,!1,!1,!1)
w=A.a4(w,v,"")
if(w.length===0)return""
if(e&&!D.b.R(w,"adct-"))return"adct-"+w
return w},
edh(d,e){var w
if(D.b.p(d).toLowerCase()!=="cpc")return null
switch(B.HB(e,!1)){case"1":w=C.d8k
break
case"2":w=C.d6t
break
case"3":w=C.d8r
break
case"4":w=C.d8p
break
case"5":w=C.d8d
break
case"6":w=C.d8j
break
case"7":w=C.d8q
break
case"8":w=C.d8u
break
case"9":w=C.d8n
break
case"10":w=C.d86
break
case"11":w=C.d8m
break
case"12":w=C.d8l
break
case"13":w=C.d8b
break
case"14":w=C.d8i
break
case"15":w=C.d8a
break
case"16":w=C.d84
break
case"17":w=C.d87
break
case"18":w=C.d89
break
case"19":w=C.d8s
break
case"20":w=C.d8g
break
case"21":w=C.d8f
break
case"22":w=C.d8c
break
case"23":w=C.d85
break
case"24":w=C.d8t
break
case"25":w=C.d8e
break
case"26":w=C.d88
break
case"27":w=C.d8h
break
case"28":w=C.d8o
break
default:w=null
break}if(w==null)return null
return B.e73(A.bQ(w,x.N,x.z))},
ecY(d,e,f){var w=0,v=A.m(x.o),u,t,s,r,q
var $async$ecY=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:r=D.b.p(f).toLowerCase()
q=B.HB(d,e)
if(r.length===0||q.length===0){u=B.edh(r,d)
w=1
break}t=r+"|"+q
s=$.ebo.h(0,t)
if(s!=null){u=s
w=1
break}u=$.erI.bl(0,t,new B.dWI(r,q,t,d))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ecY,v)},
auq(d,e){return B.eXB(d,e)},
eXB(d,e){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$auq=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
l=m.gaP().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a1("artigo_estudo_conteudo").iZ(0).a8("lei_slug",d).a8("artigo_numero",e).a8("ativo",!0).ej().aB(0,D.eK),$async$auq)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bQ(r,x.N,x.z)
p=B.e73(q)
if(!p.gnV()){u=null
w=1
break}$.ebo.n(0,d+"|"+e,p)
w=8
return A.b(M.y5("artigo_estudo_conteudo/"+d+"/"+e,q),$async$auq)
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
euZ(d,e,f){var w,v,u
if(D.b.p(f).length!==0)return A.nh(f)
w=D.b.p(d).toLowerCase()
v=B.HB(e,!1)
u=w==="cp"
if(u&&v==="1")return A.nh(y.B)
if(u&&v==="2")return A.nh(y.f)
if(C.dSl.k(0,w)){u=A.V("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.nh("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
IC:function IC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgw:function bgw(){},
bgz:function bgz(){},
bgA:function bgA(){},
bgy:function bgy(d){this.a=d},
dWI:function dWI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
az3:function az3(d,e,f,g,h,i,j,k){var _=this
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
aT0:function aT0(d,e,f,g){var _=this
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
aVV:function aVV(d,e,f){this.c=d
this.d=e
this.a=f},
cEU:function cEU(d){this.a=d},
f7B(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.nh(w)},
PO:function PO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bsp:function bsp(d,e){this.a=d
this.b=e},
c0s(d){var w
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
eSm(d){var w="rosa"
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
agX(d){var w
switch(d.a){case 0:w=D.bZ
break
case 1:w=AJ.qC
break
case 2:w=AG.iN
break
case 3:w=F.ub
break
case 4:w=AJ.CK
break
case 5:w=F.ub
break
default:w=null}return w},
e8i(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
ex6(d){var w=A.V("\\d+",!0,!1,!1,!1).bq(d),v=w==null?null:w.b[0]
v=A.ba(v==null?"":v,null)
return v==null?0:v},
eyx(d,e){var w=B.ex6(e),v=D.b.p(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dR1.k(0,v)&&w>=1},
f20(d){var w
A:{if("termo-chave"===d){w=C.cw
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.ck
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eX
break A}if("efeito"===d){w=C.lQ
break A}if("alcance"===d){w=C.eB
break A}w=C.c4
break A}return w},
ery(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.J(x.N,x.oJ)
for(w=new A.bx(e,A.N(e).i("bx<1,2>")).gT(0),v=x.ad,u=v.i("M.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=A.a([],s)
for(m=J.af(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.Q(l)
j=k.h(l,"termo")
j=A.n(j==null?"":j)
i=k.h(l,"tipo")
i=B.f20(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.av:C.bI
k=k.h(l,"anotacao")
n.push(new B.bg(j,i,h,A.n(k==null?"":k)))}}n=A.I(new A.X(n,new B.dOD(),v),u)
g.n(0,o,n)}if(g.a!==0)$.eci.n(0,d,g)},
ave(a6){var w=0,v=A.m(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$ave=A.i(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cy1:A.a([D.b.p(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.am(r)===0||$.eci.W(0,r)){w=3
break}if(!$.esV.E(0,r)){w=3
break}u=6
w=9
return A.b(M.AN("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$ave)
case 9:q=a8
if(e.b(q))B.ery(r,A.bQ(q,g,f))
a0=$.b3().b
a0===$&&A.e()
a0=a0.gaP().e.a
if((a0==null?null:a0.r)==null){s=[3]
w=7
break}w=10
return A.b(A.h9(new B.dXI(r),null,400),$async$ave)
case 10:p=a8
o=A.J(g,f)
for(a0=J.dA(p,i),a1=A.N(a0),a0=new A.b9(a0,a0.gD(a0),a1.i("b9<b7.E>")),a1=a1.i("b7.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.r(n,"grifo_pronto")
if(h.b(m)&&J.c_(m))J.bn(o,A.n(J.r(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.ery(r,o)
w=13
return A.b(M.y5("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$ave)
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
$.esV.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.K)(a4),++d
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$ave,v)},
f8K(d,e){var w,v,u,t,s
if(!B.eyx(d,e))return C.G8
w=B.ex6(e)
v=D.b.p(d).toLowerCase()
u=$.eci.h(0,v)
if(u==null)t=null
else{s=D.b.p(e)
s=A.a4(s.toLowerCase(),"art.","")
s=A.a4(s,"\xba","")
t=u.h(0,A.a4(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.d5a.h(0,w)
if(u==null)u=C.G8
break
case"cpc":u=C.d0M.h(0,w)
if(u==null)u=C.G8
break
default:u=C.G8
break}return u},
faO(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.f8K(a0,e),f=J.Q(g)
if(f.gae(g))return C.adA
w=R.Vw(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.K)(w),++s)u.push(B.a5H(w[s].a))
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
if(l===0){r.push(new B.Jd(t,new B.kF(j,h,h+p,B.eSm(o),q,"pronto",n,A.a([B.c0s(o),B.e8i(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
b6f(d,e){var w=null,v=e.j(0.16),u=A.q(999),t=A.ai(e.j(0.55),1)
return A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.t(v,w,t,u,w,w,D.l),w,w,w,w,F.NG,w,w,w)},
euJ(d,e){var w=null
return A.dL(C.aYN,w,new B.dUG(e.a),w,d,!0,!0,!0,C.dNJ,w,w,!1,!1,x.H)},
GE:function GE(d,e){this.a=d
this.b=e},
aCV:function aCV(d,e){this.a=d
this.b=e},
bg:function bg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jd:function Jd(d,e){this.a=d
this.b=e},
dOD:function dOD(){},
dXI:function dXI(d){this.a=d},
aD5:function aD5(d,e,f){this.c=d
this.d=e
this.a=f},
aDJ:function aDJ(d,e,f){this.c=d
this.d=e
this.a=f},
bu4:function bu4(d,e){this.a=d
this.b=e},
dUG:function dUG(d){this.a=d},
dUF:function dUF(d){this.a=d},
eqa(d,e,f,g,h,i,j,k){return new B.aU4(f,j,k,i,g,h,d,null)},
epD(d,e,f){return new B.aiO(d,f,e,null)},
az6:function az6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aT_:function aT_(d,e,f){this.c=d
this.d=e
this.a=f},
aNT:function aNT(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
akg:function akg(d,e,f){this.c=d
this.d=e
this.a=f},
aR1:function aR1(d,e,f){this.c=d
this.d=e
this.a=f},
aU4:function aU4(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aQ1:function aQ1(d,e,f){this.c=d
this.d=e
this.a=f},
aOD:function aOD(d,e,f){this.c=d
this.d=e
this.a=f},
aiH:function aiH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
al8:function al8(d,e){this.c=d
this.a=e},
cq0:function cq0(d){this.a=d},
aiO:function aiO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQR:function aQR(d,e){this.c=d
this.a=e},
cdQ:function cdQ(){},
Tk(d,e,f,g,h,i,j,k,l){return new B.aOE(g,h,l,j,f,k,i,e,d,null)},
lF(d,e,f,g,h){return new B.aNX(e,f,d,h,g,null)},
az4:function az4(d,e,f){this.c=d
this.d=e
this.a=f},
az5:function az5(d,e,f){this.c=d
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
aT2:function aT2(d,e){this.c=d
this.a=e},
aki:function aki(d,e){this.c=d
this.a=e},
aR4:function aR4(d,e){this.c=d
this.a=e},
aqS:function aqS(d,e){this.c=d
this.a=e},
aQ3:function aQ3(d,e){this.c=d
this.a=e},
aVX:function aVX(d,e){this.c=d
this.a=e},
aT1:function aT1(d,e){this.c=d
this.a=e},
aiP:function aiP(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akh:function akh(d,e){this.c=d
this.a=e},
aR3:function aR3(d,e){this.c=d
this.a=e},
aVW:function aVW(d,e){this.c=d
this.a=e},
aqR:function aqR(d,e){this.c=d
this.a=e},
aQ2:function aQ2(d,e){this.c=d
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
c8U:function c8U(d){this.a=d},
alG:function alG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3r:function b3r(d){this.a=d},
My:function My(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
U0:function U0(d,e){this.c=d
this.a=e},
cq6:function cq6(d){this.a=d},
aNX:function aNX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ak6:function ak6(d,e){this.c=d
this.a=e},
cdR:function cdR(){},
a17:function a17(d,e){this.a=d
this.b=e},
Sy:function Sy(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1L:function b1L(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dEi:function dEi(d){this.a=d},
dEj:function dEj(){},
dEh:function dEh(d,e){this.a=d
this.b=e},
dEg:function dEg(d,e){this.a=d
this.b=e},
aZj:function aZj(d,e,f){this.c=d
this.d=e
this.a=f},
aZl:function aZl(d,e,f){this.c=d
this.d=e
this.a=f},
aZk:function aZk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cLv:function cLv(d){this.a=d},
aTX:function aTX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ng:function Ng(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aik:function aik(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2c:function a2c(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
euV(d){var w=new A.ab(A.a(d.split("\n"),x.s),new B.dVF(),x.gQ).bI(0,new B.dVG())
return!w.gae(0)&&w.cH(0,new B.dVH())},
ek_(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.mI.W(0,m))w=m
else{n=C.Rx.gc3(C.Rx)
w=n.eW(n,new B.bqL(d),new B.bqM(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bqN(u)
if(x.j.b(v))for(n=J.af(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=A.c7(d.h(0,"lineIndex"))
n=n==null?null:D.k.ab(n)
if(n==null)n=0
s=A.c7(d.h(0,"startOffset"))
s=s==null?null:D.k.ab(s)
if(s==null)s=0
r=A.c7(d.h(0,"endOffset"))
r=r==null?null:D.k.ab(r)
if(r==null)r=0
q=d.h(0,"text")
q=A.n(q==null?"":q)
p=d.h(0,"origem")
p=A.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new B.kF(n,s,r,w,q,p,A.n(o==null?"":o),u)},
f2u(d,e){return BM.HM(D.D.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dUM(e),new B.dUN(),D.jt,x.pe)},
dSW(d){var w,v,u,t,s,r,q,p=new A.eB(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.d0Z.h(0,t)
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
o.pop()}return new A.aXS(o,q)},
f0z(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.V("[a-z0-9]+",!0,!1,!1,!1).hf(0,d),w=new A.nZ(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aYg(e[r+t[0].length-1]+1,q,s))}return p},
f8x(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=R.Vw(b0,b2)
if(a9.length===0||D.b.p(b1).length===0)return C.dMO
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.K)(a9),++t)v.push(B.a5H(a9[t].a))
s=B.dSW(b1).b
a8.a=null
for(u=J.af(C.mI.gcb(C.mI));u.t();){r=u.gC(u)
q=A.V("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.V("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a4(s,u," ")
s=p
break}}u=D.b.cF(s,A.V("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.V("\\s+",!0,!1,!1,!1)
s=D.b.p(A.a4(u,r," "))
if(s.length===0)return new B.Fi(C.lz,a8.a)
o=new B.e1m(a8,v)
n=new B.e1k(v)
m=A.V("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bq(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.p(u))
if(l!=null){w=l.a
return new B.Fi(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.V("^de (.+?) ate (.+)$",!0,!1,!1,!1).bq(s)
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
return new B.Fi(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Fi(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.I(new A.X(A.a(s.split(" "),w),new B.e1l(),u),u.i("M.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dSW(v[a1])
a3=B.f0z(a2.b,a2.a)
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
if(w)return new B.Fi(o.$4(f,e,f,d),a8.a)
return new B.Fi(C.lz,a8.a)},
a5H(d){var w=Ac.eeG(d,D.bV)
return new A.ab(w,new B.e59(),A.a3(w).i("ab<1,c>")).hz(0)},
esy(d){var w,v,u,t,s=new A.eB("")
for(w=new A.aeH(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.fi(v)
t=C.d4V.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(w.charCodeAt(0)==0?w:w,t," "))},
f9k(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.esy(a2),a0=d.length
if(a0===0)return C.QG
w=A.a([],x.oG)
v=R.Vw(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a5H(v[t].a)
r=new A.eB("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.aeH(s),n=0;o.t();n=l){m=A.fi(o.d)
l=n+m.length
k=D.b.p(m).length===0?" ":B.esy(m)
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
eeH(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Ac.eeG(a0,a1),f=new A.ab(g,new B.e4M(),A.a3(g).i("ab<1,c>")).hz(0),e=A.a3(a2).i("X<1>"),d=A.I(new A.X(a2,new B.e4N(f),e),e.i("M.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.K)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.e4O(g)
r=new B.e4P()
e=f.length
t=A.dX([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.K)(d),++u){p=d[u]
t.E(0,D.m.K(p.b,0,e))
t.E(0,D.m.K(p.c,0,e))}o=A.I(t,t.$ti.c)
D.c.em(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.K)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.E(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.Z(f,k,j)
if(i==null)t=h
else{t=C.mI.h(0,i.d)
if(t==null)t=C.Ma}t=s.$2(k,t)
n.push(new A.bq(e,h,h,D.a4,h,h,h,h,h,h,t))}return n},
f8p(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=R.Vw(d,f),l=m.length
if(l===0)return-1
if(l===1)return 0
l=h.length
if(l!==0){w=l-1
for(v=w,u=0;u<=v;){t=D.m.af(u+v,2)
if(g<h[t].a){v=t-1
w=t}else u=t+1}s=(w+0.5)/l}else s=D.k.K(e,0,1)
l=A.a([],x.t)
for(r=m.length,q=0;q<m.length;m.length===r||(0,A.K)(m),++q)l.push(D.b.p(B.a5H(m[q].a)).length+8)
p=D.c.bZ(l,0,new B.e0V())
for(r=m.length,o=0,n=0;n<r;++n){o+=l[n]
if(s<=o/p)return n}return r-1},
dVF:function dVF(){},
dVG:function dVG(){},
dVH:function dVH(){},
kF:function kF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bqL:function bqL(d){this.a=d},
bqM:function bqM(d){this.a=d},
bqN:function bqN(d){this.a=d},
awr:function awr(d,e){this.a=d
this.b=e},
aew:function aew(d,e){this.a=d
this.b=e},
dUM:function dUM(d){this.a=d},
dUN:function dUN(){},
Py:function Py(d,e){this.c=d
this.a=e},
al_:function al_(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
cpB:function cpB(d){this.a=d},
cpC:function cpC(d,e){this.a=d
this.b=e},
cpG:function cpG(d){this.a=d},
cpH:function cpH(d,e){this.a=d
this.b=e},
cpF:function cpF(d,e){this.a=d
this.b=e},
cpI:function cpI(d,e){this.a=d
this.b=e},
cpE:function cpE(d,e){this.a=d
this.b=e},
cpD:function cpD(d){this.a=d},
cpJ:function cpJ(d){this.a=d},
cpK:function cpK(d){this.a=d},
cpL:function cpL(d,e){this.a=d
this.b=e},
cpM:function cpM(d,e){this.a=d
this.b=e},
cpN:function cpN(d){this.a=d},
cpO:function cpO(d,e){this.a=d
this.b=e},
Fi:function Fi(d,e){this.a=d
this.b=e},
e1m:function e1m(d,e){this.a=d
this.b=e},
e1k:function e1k(d){this.a=d},
e1l:function e1l(){},
e59:function e59(){},
aEN:function aEN(d,e,f){this.a=d
this.b=e
this.c=f},
e4M:function e4M(){},
e4N:function e4N(d){this.a=d},
e4O:function e4O(d){this.a=d},
e4P:function e4P(){},
e0V:function e0V(){},
agN:function agN(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
ar1:function ar1(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dKo:function dKo(d){this.a=d},
dKp:function dKp(){},
dKe:function dKe(d,e,f){this.a=d
this.b=e
this.c=f},
dKf:function dKf(d,e,f){this.a=d
this.b=e
this.c=f},
dKh:function dKh(d,e,f){this.a=d
this.b=e
this.c=f},
dKi:function dKi(d){this.a=d},
dKg:function dKg(d){this.a=d},
dKd:function dKd(){},
dKc:function dKc(d,e,f){this.a=d
this.b=e
this.c=f},
dKb:function dKb(d,e,f){this.a=d
this.b=e
this.c=f},
dKu:function dKu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dKt:function dKt(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dKq:function dKq(d){this.a=d},
dKr:function dKr(d){this.a=d},
dKs:function dKs(d){this.a=d},
dKn:function dKn(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dKk:function dKk(d){this.a=d},
dKl:function dKl(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dKj:function dKj(d){this.a=d},
dKm:function dKm(){},
aaI:function aaI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aW2:function aW2(d,e,f){this.b=d
this.c=e
this.a=f},
cF1:function cF1(d,e){this.a=d
this.b=e},
vN(d,e){var w,v,u,t,s
for(w=e.length,v=J.Q(d),u=0;u<e.length;e.length===w||(0,A.K)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.p(t):""
if(s.length!==0)return s}return""},
ecm(d,e,f){var w,v=x.s,u=B.vN(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.vN(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.vN(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.QC(B.vN(d,A.a(["titulo","nome"],v)),B.vN(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.vN(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nh(u),A.nh(B.vN(d,A.a(["audio_url","audio"],v))))},
f_a(d){var w,v,u,t,s,r=x.N,q=A.J(r,r)
if(x.j.b(d))for(r=J.af(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.vN(u,A.a(["cena","id"],v))
s=B.vN(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.n(0,t,s)}}return q},
b5Z(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.p(a0).length!==0)try{a0=D.R.bw(0,a0,null)}catch(w){return C.lV}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.af(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.ecm(s,D.cz,""))}u=x.iE
r=A.I(new A.X(v,new B.dRE(),u),u.i("M.E"))
return new B.AD("",r,"")}u=x.f
if(!u.b(a0))return C.lV
t=a0
q=x.s
p=B.vN(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.c8(a3,n,n)
m=J.Q(t)
n.v(0,B.f_a(m.h(t,"imagens")))
l=A.nh(B.vN(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.b5Z(h,a2,n,o)
if(g.gnV()){f=B.vN(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.AD(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.af(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.ecm(s,n,o))}v=x.iE
r=A.I(new A.X(m,new B.dRF(),v),v.i("M.E"))
if(r.length===0&&B.vN(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.ecm(t,n,o))
return new B.AD(B.vN(t,A.a(["titulo","nome"],q)),r,l)},
f3X(d,e){var w
if(D.b.p(d).toLowerCase()!=="cp")return""
w=A.ba(B.HB(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
f3A(d,e,f){var w,v,u=D.b.p(f).toLowerCase(),t=B.HB(d,e)
if(u.length===0||t.length===0)return A.dl(C.lV,x.T)
w=u+"|"+t
v=$.dP7.h(0,w)
if(v!=null)return A.dl(v,x.T)
return $.erH.bl(0,w,new B.dWB(u,t,w,d))},
f2i(d){var w
switch(d){case"cp":w=C.cKY
break
case"codigo-penal":w=C.cC8
break
default:w=A.a([d],x.s)
break}return w},
f2h(d){var w=A.ba(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
V4(d,e){return B.eXA(d,e)},
eXA(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$V4=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b3().b
j===$&&A.e()
w=7
return A.b(j.a1("aulas_artigo").iZ(0).hy("lei_slug",B.f2i(d)).hy("artigo_numero",B.f2h(e)).a8("ativo",!0).c4(1).ej().aB(0,D.eK),$async$V4)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.b5Z(r,"supabase",D.cz,"")
w=q.gnV()?10:11
break
case 10:$.dP7.n(0,d+"|"+e,q)
w=12
return A.b(M.y5("aulas_artigo/"+d+"/"+e,r),$async$V4)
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
if((h==null?null:h.r)==null){u=C.lV
w=1
break}w=17
return A.b(j.a1("artigo_estudo_conteudo").iZ(0).a8("lei_slug",d).a8("artigo_numero",e).a8("ativo",!0).ej().aB(0,D.eK),$async$V4)
case 17:n=a1
if(n==null){u=C.lV
w=1
break}m=B.b5Z(n,"supabase",D.cz,"")
if(!m.gnV()){u=C.lV
w=1
break}$.dP7.n(0,d+"|"+e,m)
w=18
return A.b(M.y5("aulas_artigo/"+d+"/"+e,n),$async$V4)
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
u=C.lV
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V4,v)},
b5w(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$b5w=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.f3X(d,e)
if(J.am(o)===0){u=C.lV
w=1
break}t=4
w=7
return A.b($.oP().uA(o),$async$b5w)
case 7:r=g
q=B.b5Z(r,"local",D.cz,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lV
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b5w,v)},
QC:function QC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
AD:function AD(d,e,f){this.a=d
this.b=e
this.c=f},
bbN:function bbN(){},
dRE:function dRE(){},
dRF:function dRF(){},
dWB:function dWB(d,e,f,g){var _=this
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
apD:function apD(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
d0u:function d0u(d){this.a=d},
d0v:function d0v(d,e){this.a=d
this.b=e},
d0w:function d0w(){},
d0x:function d0x(d,e){this.a=d
this.b=e},
d0y:function d0y(d){this.a=d},
d0z:function d0z(d){this.a=d},
d0A:function d0A(d){this.a=d},
d0C:function d0C(d){this.a=d},
d0E:function d0E(d){this.a=d},
d0B:function d0B(d,e){this.a=d
this.b=e},
d0D:function d0D(d,e,f){this.a=d
this.b=e
this.c=f},
J6:function J6(d,e,f){this.a=d
this.b=e
this.c=f},
SD:function SD(d,e,f){this.c=d
this.d=e
this.a=f},
b1V:function b1V(){this.c=this.a=null},
dJk:function dJk(d){this.a=d},
dJl:function dJl(d){this.a=d},
b7Q(d,e,f){return B.fcV(d,e,f)},
fcV(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b7Q=A.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=Z.nf()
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
n=Cp.eeL(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hD(A.a7(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b7Q)
case 10:w=8
break
case 9:w=11
return A.b(j.a1("artigos_favoritos").hv(0).a8("user_id",r).a8("tabela_codigo",i).a8("numero_artigo",q),$async$b7Q)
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
return A.l($async$b7Q,v)},
dVD(d,e){return B.f2Y(d,e)},
f2Y(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dVD=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=Z.nf()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a1("artigos_favoritos").av(0,"id").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(m.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ej(),$async$dVD)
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
return A.l($async$dVD,v)},
dVE(d,e){return B.f2Z(d,e)},
f2Z(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dVE=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=Z.nf()
l=m
if(l==null)o=null
else{l=l.gaP().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a1("artigos_grifos").av(0,"highlights").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(l.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ej(),$async$dVE)
case 7:q=g
l=q
p=l==null?null:J.r(l,"highlights")
l=x.j.b(p)&&J.c_(p)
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
return A.l($async$dVE,v)},
a5E(d,e,f){return B.fcW(d,e,f)},
fcW(a4,a5,a6){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a5E=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=Z.nf()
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
return A.b(a1.a1("artigos_grifos").av(0,"highlights").a8("user_id",r).a8("tabela_codigo",a2).a8("numero_artigo",q).ej(),$async$a5E)
case 7:p=a8
f=p
o=f==null?null:J.r(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.af(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.r(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.b6(n,m)}l=n
k=[]
for(j=0,n=J.Q(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.J(f,e)
J.bn(i,"id",d+A.n(q)+"::"+A.n(j))
J.e0(i,n.h(a6,j).M2())
J.b6(k,i)}J.e0(k,l)
h=k
w=J.am(h)===0?8:10
break
case 8:w=11
return A.b(a1.a1("artigos_grifos").hv(0).a8("user_id",r).a8("tabela_codigo",a2).a8("numero_artigo",q),$async$a5E)
case 11:w=9
break
case 10:w=12
return A.b(a1.a1("artigos_grifos").hD(A.a7(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aD(Date.now(),0,!1).d5().ce()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a5E)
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
return A.l($async$a5E,v)},
e0O(d,e){return B.f8o(d,e)},
f8o(d,e){var w=0,v=A.m(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$e0O=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=Z.nf()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a1("artigos_grifos").av(0,"highlights").a8("user_id",r).a8("tabela_codigo",d.r)
w=7
return A.b(g.a8("numero_artigo",D.b.p(A.a4(e.a,"Art.",""))).ej(),$async$e0O)
case 7:q=a1
g=q
p=g==null?null:J.r(g,"highlights")
if(!x.j.b(p)){u=C.lz
w=1
break}o=A.a([],x.Z)
for(g=J.af(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.b6(o,B.ek_(A.bQ(n,k,j)))}o=o
g=A.a3(o).i("X<1>")
o=A.I(new A.X(o,new B.e0P(),g),g.i("M.E"))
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
return A.l($async$e0O,v)},
e0P:function e0P(){},
axH:function axH(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
axJ:function axJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
etN(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.amW.W(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.amW.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.d1U.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d8X.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.d0N.h(0,t)
if(p!=null)return"leis/"+p}return null},
es_(d){var w,v,u,t=null,s=A.a4(d,"\xba",""),r=A.ha(A.a4(s,"\xb0",""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dPu(),t),q=A.V("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bq(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.ba(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eYe(d){var w,v,u,t,s,r=null,q=A.jW(d),p=q==null?r:q.gf0(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.V("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a4(q.toLowerCase(),w,"")
q=A.V("_\\d{10,}$",!0,!1,!1,!1)
v=A.ha(A.a4(v,q,""),A.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dPt(),r)
u=A.V("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bq(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.ba(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
fdQ(d,e,f,g){var w,v,u,t=B.etN(e,g,d),s=B.es_(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eS(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aQ(D.m.q(v),4,"0")+u+".mp3")},
faP(d,e,f,g,h){var w,v=A.lk(f),u=B.es_(g),t=B.etN(e,h,d),s=A.jW(v),r=s==null?null:s.gf0(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.R(v,"https://")||D.b.R(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eYe(v)===u&&w)return v
return B.fdQ(d,e,g,h)},
dPu:function dPu(){},
dPt:function dPt(){},
eWg(){return A.e5("artigo_praticar_cp","")},
eX3(){return A.e5("praticar_artigo","")},
a0E:function a0E(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bWb:function bWb(d){this.a=d},
a0I:function a0I(d,e){this.c=d
this.a=e},
bXo:function bXo(d){this.a=d},
LX:function LX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXp:function bXp(d){this.a=d},
eRn(d,e,f,g){return new B.LS(f,g,e,d,null)},
eQl(d,e,f){return new B.L5(f,d,e,null)},
C3:function C3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
MA:function MA(d){this.a=d},
aO_:function aO_(d,e){var _=this
_.d=$
_.cs$=d
_.aC$=e
_.c=_.a=null},
LS:function LS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqq:function aqq(d,e,f,g,h){var _=this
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
duM:function duM(d){this.a=d},
duL:function duL(d){this.a=d},
du1:function du1(){},
du2:function du2(){},
dtQ:function dtQ(d,e){this.a=d
this.b=e},
dtZ:function dtZ(d){this.a=d},
du_:function du_(d,e){this.a=d
this.b=e},
du0:function du0(d){this.a=d},
dtS:function dtS(){},
dtR:function dtR(d,e){this.a=d
this.b=e},
dui:function dui(d,e){this.a=d
this.b=e},
duq:function duq(d){this.a=d},
duf:function duf(){},
due:function due(d){this.a=d},
du9:function du9(d,e){this.a=d
this.b=e},
dua:function dua(d,e){this.a=d
this.b=e},
duc:function duc(d){this.a=d},
dub:function dub(d,e){this.a=d
this.b=e},
dud:function dud(d){this.a=d},
dug:function dug(){},
duh:function duh(d){this.a=d},
du8:function du8(d){this.a=d},
du7:function du7(d){this.a=d},
du6:function du6(d,e){this.a=d
this.b=e},
du3:function du3(d){this.a=d},
du4:function du4(d){this.a=d},
du5:function du5(d,e){this.a=d
this.b=e},
dun:function dun(d){this.a=d},
dum:function dum(d,e){this.a=d
this.b=e},
duo:function duo(d,e){this.a=d
this.b=e},
dul:function dul(d,e){this.a=d
this.b=e},
dup:function dup(d){this.a=d},
duk:function duk(d,e){this.a=d
this.b=e},
duj:function duj(){},
dtU:function dtU(d){this.a=d},
dtV:function dtV(d){this.a=d},
dtW:function dtW(d){this.a=d},
dtX:function dtX(d){this.a=d},
dtY:function dtY(d){this.a=d},
dtT:function dtT(d){this.a=d},
duv:function duv(d){this.a=d},
duw:function duw(d){this.a=d},
duu:function duu(d){this.a=d},
dux:function dux(d){this.a=d},
dut:function dut(d){this.a=d},
duD:function duD(d){this.a=d},
duE:function duE(d){this.a=d},
duF:function duF(d){this.a=d},
dus:function dus(d,e){this.a=d
this.b=e},
duG:function duG(d){this.a=d},
duH:function duH(d){this.a=d},
duI:function duI(d){this.a=d},
duJ:function duJ(d){this.a=d},
duK:function duK(d){this.a=d},
duy:function duy(d){this.a=d},
dur:function dur(d,e){this.a=d
this.b=e},
duz:function duz(d){this.a=d},
duA:function duA(d){this.a=d},
duB:function duB(d){this.a=d},
duC:function duC(d){this.a=d},
L5:function L5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apx:function apx(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cVt:function cVt(d){this.a=d},
cVu:function cVu(){},
cVa:function cVa(d){this.a=d},
cVb:function cVb(d,e){this.a=d
this.b=e},
cVc:function cVc(d){this.a=d},
cVh:function cVh(){},
cUY:function cUY(d,e){this.a=d
this.b=e},
cUe:function cUe(d){this.a=d},
cUf:function cUf(d){this.a=d},
cVv:function cVv(d){this.a=d},
cVg:function cVg(d,e){this.a=d
this.b=e},
cVz:function cVz(d,e){this.a=d
this.b=e},
cVC:function cVC(d){this.a=d},
cUZ:function cUZ(d,e){this.a=d
this.b=e},
cV_:function cV_(d){this.a=d},
cW2:function cW2(d){this.a=d},
cVf:function cVf(d,e){this.a=d
this.b=e},
cVk:function cVk(d){this.a=d},
cVj:function cVj(){},
cVl:function cVl(d,e,f){this.a=d
this.b=e
this.c=f},
cVi:function cVi(){},
cVm:function cVm(d,e,f){this.a=d
this.b=e
this.c=f},
cVn:function cVn(d,e){this.a=d
this.b=e},
cVo:function cVo(d,e){this.a=d
this.b=e},
cVr:function cVr(d,e){this.a=d
this.b=e},
cVp:function cVp(d){this.a=d},
cVq:function cVq(d,e){this.a=d
this.b=e},
cVs:function cVs(d,e){this.a=d
this.b=e},
cUx:function cUx(d,e){this.a=d
this.b=e},
cUn:function cUn(d){this.a=d},
cUo:function cUo(d,e,f){this.a=d
this.b=e
this.c=f},
cUp:function cUp(d,e){this.a=d
this.b=e},
cUm:function cUm(d){this.a=d},
cUq:function cUq(d,e){this.a=d
this.b=e},
cUl:function cUl(d){this.a=d},
cUr:function cUr(d,e){this.a=d
this.b=e},
cUs:function cUs(d,e){this.a=d
this.b=e},
cUk:function cUk(d){this.a=d},
cUt:function cUt(d,e){this.a=d
this.b=e},
cUj:function cUj(d){this.a=d},
cUg:function cUg(){},
cUu:function cUu(d,e){this.a=d
this.b=e},
cUi:function cUi(d){this.a=d},
cUv:function cUv(d,e){this.a=d
this.b=e},
cUh:function cUh(d){this.a=d},
cUw:function cUw(d,e){this.a=d
this.b=e},
cUW:function cUW(d){this.a=d},
cUX:function cUX(d){this.a=d},
cUS:function cUS(d){this.a=d},
cUT:function cUT(d,e){this.a=d
this.b=e},
cUR:function cUR(d){this.a=d},
cUU:function cUU(d,e){this.a=d
this.b=e},
cUQ:function cUQ(d){this.a=d},
cUV:function cUV(d,e){this.a=d
this.b=e},
cUP:function cUP(d){this.a=d},
cVA:function cVA(d){this.a=d},
cVD:function cVD(d,e){this.a=d
this.b=e},
cUy:function cUy(d,e){this.a=d
this.b=e},
cUz:function cUz(d,e){this.a=d
this.b=e},
cVx:function cVx(d){this.a=d},
cVy:function cVy(){},
cVd:function cVd(d,e,f){this.a=d
this.b=e
this.c=f},
cVe:function cVe(d,e,f){this.a=d
this.b=e
this.c=f},
cV3:function cV3(d){this.a=d},
cV4:function cV4(d){this.a=d},
cV7:function cV7(d){this.a=d},
cV0:function cV0(d,e){this.a=d
this.b=e},
cV6:function cV6(d){this.a=d},
cV1:function cV1(d,e){this.a=d
this.b=e},
cV5:function cV5(d){this.a=d},
cV2:function cV2(d){this.a=d},
cV8:function cV8(d){this.a=d},
cV9:function cV9(d){this.a=d},
cVB:function cVB(d,e){this.a=d
this.b=e},
cVw:function cVw(d){this.a=d},
cUO:function cUO(d,e,f){this.a=d
this.b=e
this.c=f},
cUF:function cUF(d,e){this.a=d
this.b=e},
cUE:function cUE(d){this.a=d},
cUG:function cUG(d,e){this.a=d
this.b=e},
cUH:function cUH(d,e){this.a=d
this.b=e},
cUD:function cUD(d,e){this.a=d
this.b=e},
cUI:function cUI(){},
cUJ:function cUJ(d,e,f){this.a=d
this.b=e
this.c=f},
cUC:function cUC(d,e){this.a=d
this.b=e},
cUK:function cUK(d,e,f){this.a=d
this.b=e
this.c=f},
cUB:function cUB(d){this.a=d},
cUL:function cUL(){},
cUM:function cUM(d,e,f){this.a=d
this.b=e
this.c=f},
cUA:function cUA(d){this.a=d},
cUN:function cUN(d,e){this.a=d
this.b=e},
cVO:function cVO(d){this.a=d},
cVL:function cVL(d,e){this.a=d
this.b=e},
cVM:function cVM(d,e){this.a=d
this.b=e},
cVN:function cVN(d,e){this.a=d
this.b=e},
cVP:function cVP(d){this.a=d},
cVK:function cVK(d){this.a=d},
cVQ:function cVQ(d){this.a=d},
cVV:function cVV(d,e){this.a=d
this.b=e},
cVJ:function cVJ(d,e){this.a=d
this.b=e},
cVW:function cVW(d){this.a=d},
cVX:function cVX(d){this.a=d},
cVY:function cVY(d){this.a=d},
cVI:function cVI(d){this.a=d},
cW1:function cW1(d){this.a=d},
cVH:function cVH(d){this.a=d},
cVZ:function cVZ(d){this.a=d},
cW_:function cW_(d){this.a=d},
cW0:function cW0(d){this.a=d},
cVR:function cVR(d){this.a=d},
cVS:function cVS(d){this.a=d},
cVT:function cVT(d){this.a=d},
cVG:function cVG(d){this.a=d},
cVU:function cVU(d,e){this.a=d
this.b=e},
cVE:function cVE(d,e){this.a=d
this.b=e},
cVF:function cVF(d){this.a=d},
asm:function asm(){},
aBJ:function aBJ(d,e){this.c=d
this.a=e},
epc(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Nt(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Nt(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.Q(u),s=0;s<3;++s){r=t.h(u,C.cET[s])
if(n.b(r)){q=J.r(r,"url")
q=q==null?null:D.b.p(J.a_(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.r(r,"url")
v=n==null?null:D.b.p(J.a_(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.ebI(B.Nt(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.ebI(B.Nt(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.et1(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.em(B.Nt(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.na(w,n,t,v,q,p,B.et1(o==null?d.h(0,"views"):o))},
Nt(d){var w=d==null?null:D.b.p(J.a_(d))
return w==null?"":w},
et1(d){var w,v
if(typeof d=="number")return D.k.ab(d)
w=B.Nt(d)
v=A.V("[^0-9-]",!0,!1,!1,!1)
w=A.ba(A.a4(w,v,""),null)
return w==null?0:w},
ebI(d){var w,v=A.a4(d,"&quot;",'"')
v=A.a4(v,"&#39;","'")
v=A.a4(v,"&apos;","'")
v=A.a4(v,"&lt;","<")
v=A.a4(v,"&gt;",">")
v=A.a4(v,"&amp;","&")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
a5w(d){var w,v={}
v.a=d.toLowerCase()
C.d2r.ar(0,new B.e2m(v))
v=v.a
w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a4(v,w," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
avP(d,e){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=B.a5w(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dRu.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
auQ(d){var w=B.ebI(d),v=A.V("\\s+",!0,!1,!1,!1)
w=A.a4(w,v," ")
v=A.V("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.p(A.a4(w,v,""))},
eef(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a5w(d.b),o=B.a5w(d.c),n=B.a5w(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.avP(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
if(A.dg(p,t,0))m+=9
if(A.dg(o,t,0))m+=2}w=A.V("\\d+",!0,!1,!1,!1).bq(g)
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
eyp(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.J(x.N,r)
for(w=J.af(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bl(0,u,new B.e4r(v))}w=q.$ti.i("bp<2>")
w=A.I(new A.bp(q,w),w.i("M.E"))
w=new A.tu(w,A.a3(w).i("tu<1>"))
t=w.gc3(w).bx(0)
D.c.bg(t,new B.e4s(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.K)(t),++s){u=t[s].b
if(B.eef(u,e,f,g,i,j)>=h)w.push(u)}return A.bV(w,0,A.cv(3,"count",x.S),r).i6(0,!1)},
esm(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
es0(d){var w,v,u,t
for(w=new A.k4(B.a5w(d)),v=x.gS,w=new A.b9(w,w.gD(0),v.i("b9<b7.E>")),v=v.i("b7.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.n7(u,16)},
dRP(d){return B.f_V(d)},
f_V(a0){var w=0,v=A.m(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dRP=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$dRP)
case 7:r=a2
i=B.es0(a0)
q=A.bh(J.r(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bw(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.em(B.Nt(J.r(p,"salvoEm")))
n=B.Nt(J.r(p,"fonte"))
m=J.E(n,"youtube_api")?D.MP:D.a0x
if(o==null||new A.aD(Date.now(),0,!1).c7(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.r(p,"videos")
if(x.j.b(k))for(h=J.af(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.b6(l,B.epc(A.bQ(j,g,f)))}if(J.am(l)===0){u=null
w=1
break}i=l
i=A.bV(i,0,A.cv(3,"count",x.S),A.a3(i).c).i6(0,!1)
h=J.am(n)===0?"catalogo":n
g=B.Nt(J.r(p,"aviso"))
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
return A.l($async$dRP,v)},
auX(d){return B.f1o(d)},
f1o(d){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$auX=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$auX)
case 6:s=f
p=B.es0(d.b)
o=new A.aD(Date.now(),0,!1).ce()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.K)(n),++l){q=n[l]
J.b6(r,q.aJ())}w=7
return A.b(s.aN("String",p,D.R.bo(A.a7(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$auX)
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
f2j(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bw(0,o,null)}catch(w){return C.pH}v=x.f
u=v.b(o)?J.r(o,"videos"):o
if(!x.j.b(u))return C.pH
t=A.a([],x.R)
for(s=J.af(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.epc(A.bQ(p,r,q)))}v=x.ci
v=A.I(new A.X(t,new B.dUh(),v),v.i("M.E"))
return v},
dOZ(d,e,f,g,h,i){var w=0,v=A.m(x.L),u,t,s,r,q,p,o
var $async$dOZ=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:r=B.esm()
q=r==null
p=q?null:r.gaP().e.a
if(q||p==null){u=C.pH
w=1
break}q=r.ax
q===$&&A.e()
t=x.N
s=A.a7(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.kx("videoaula-artigo-youtube",A.a7(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aB(0,D.uy),$async$dOZ)
case 3:u=o.f2j(k.a)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dOZ,v)},
f1X(d){var w,v=A.V("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a4(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return D.b.p(A.a4(v,w," "))},
dOS(d,e){var w=0,v=A.m(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dOS=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=B.esm()
if(l==null){u=C.pH
w=1
break}t=x.N
s=A.ct(B.avP(e,5),t)
s.v(0,B.avP(d,5))
r=A.N(s).i("kQ<1,c>")
q=r.i("X<M.E>")
p=A.kb(new A.X(new A.kQ(s,B.fe0(),r),new B.dOT(),q),5,q.i("M.E"))
if(!p.gT(0).t()){u=C.pH
w=1
break}o=new B.dOV(l,A.eO(p,new B.dOU(),A.N(p).i("M.E"),t).a5(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(U.pz[n]))
w=3
return A.b(A.e_(t,!1,x.L),$async$dOS)
case 3:m=g
t=A.a([],x.R)
for(s=J.af(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dOS,v)},
dOW(){var w=0,v=A.m(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dOW=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.oP().uA("assets/videoaulas/catalogo_reserva.json"),$async$dOW)
case 7:r=e
q=D.R.bw(0,r,null)
if(!x.j.b(q)){u=C.pH
w=1
break}p=A.a([],x.R)
for(n=J.af(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=T.bbO("",A.bQ(o,l,k))
J.b6(p,new B.na(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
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
return A.l($async$dOW,v)},
Nv(d,e,f,g,h,i,j){return B.f3R(d,e,f,g,h,i,j)},
f3R(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.m(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Nv=A.i(function(b2,b3){if(b2===1){s.push(b3)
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
return A.b(B.dRP(r),$async$Nv)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dOZ(a5,r,a7,a8,a9,b1),$async$Nv)
case 10:p=b3
o=B.eyp(p,r,a7,a8,-1000,a9,b1)
w=J.am(o)!==0?11:12
break
case 11:n=new B.Rj(o,r,"youtube_api","")
w=13
return A.b(B.auX(n),$async$Nv)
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
case 9:e=B.dOS(r,b1)
d=B.dOW()
w=14
return A.b(e,$async$Nv)
case 14:a0=b3
w=15
return A.b(d,$async$Nv)
case 15:a1=b3
i=A.I(a0,x.eg)
D.c.v(i,a1)
a2=B.eyp(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Rj(a2,r,"catalogo",i)
w=18
return A.b(B.auX(n),$async$Nv)
case 18:u=n
w=1
break
case 17:throw A.y(C.aP1)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Nv,v)},
na:function na(d,e,f,g,h,i,j){var _=this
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
ahz:function ahz(){},
e2m:function e2m(d){this.a=d},
e4r:function e4r(d){this.a=d},
e4s:function e4s(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dUh:function dUh(){},
dOT:function dOT(){},
dOU:function dOU(){},
dOV:function dOV(d,e){this.a=d
this.b=e},
SC:function SC(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1U:function b1U(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dIr:function dIr(d){this.a=d},
dIs:function dIs(d,e){this.a=d
this.b=e},
dIt:function dIt(d,e){this.a=d
this.b=e},
dIo:function dIo(d){this.a=d},
dIq:function dIq(d,e){this.a=d
this.b=e},
dIp:function dIp(){},
dIu:function dIu(d){this.a=d},
dIv:function dIv(d){this.a=d},
dIw:function dIw(d){this.a=d},
dIx:function dIx(d){this.a=d},
Cn:function Cn(){},
apg:function apg(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cQH:function cQH(d){this.a=d},
cQG:function cQG(d,e){this.a=d
this.b=e},
cQJ:function cQJ(d){this.a=d},
cQE:function cQE(d,e,f){this.a=d
this.b=e
this.c=f},
cQI:function cQI(d){this.a=d},
cQF:function cQF(d){this.a=d},
ag0:function ag0(d,e,f,g){var _=this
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
aNm:function aNm(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
c56:function c56(d){this.a=d},
aZp:function aZp(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cLy:function cLy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
as8:function as8(){},
eq0(d){var w,v,u,t,s=new A.bs($.as().r,D.a7,null,null,A.a([],x.v)),r=d*0.42
s.I(new A.ci(0,r))
w=-d
v=d*0.02
u=w*0.42
s.I(new A.hf(w*0.62,v,w*0.5,u,w*0.23,u))
t=w*0.33
s.I(new A.hf(w*0.1,u,w*0.02,t,0,w*0.25))
s.I(new A.hf(v,t,d*0.1,u,d*0.23,u))
s.I(new A.hf(d*0.5,u,d*0.62,v,0,r))
s.I(new A.dw())
return s},
abq:function abq(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.y=i
_.a=j},
aTO:function aTO(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
ctq:function ctq(d){this.a=d},
aSx:function aSx(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
at9:function at9(){},
crJ:function crJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
crK:function crK(d){this.a=d},
aD1:function aD1(d,e,f){this.d=d
this.z=e
this.a=f},
f2e(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.J(q,q)
q=p.$ti.i("bo<1>")
w=A.I(new A.bo(p,q),q.i("M.E"))
D.c.em(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xj.bL(D.cU.bL(D.R.bo(q,null)))
return new B.EW(d.q(0),A.fM(["uri",!1,A.auI(r.a)],x.X))},
EW:function EW(d,e){this.a=d
this.b=e},
rm:function rm(){},
bCb:function bCb(){},
bCc:function bCc(d){this.a=d},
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
K0:function K0(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bC9:function bC9(d,e,f){this.a=d
this.b=e
this.c=f},
bC8:function bC8(d,e,f){this.a=d
this.b=e
this.c=f},
bC7:function bC7(d,e){this.a=d
this.b=e},
K1:function K1(d,e,f){this.a=d
this.b=e
this.c=f},
a5x(){var w=0,v=A.m(x.H),u,t
var $async$a5x=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if($.et7){w=1
break}if($.aO==null)A.aLV()
$.aO.toString
t=$.eCt()
A.VA("Setting PdfrxEntryFunctions instance: "+t.q(0))
if($.b8b()!==t)$.eu3=$.eu3+1
$.eN9=t
if($.elO==null)$.elO=new B.e3_()
w=3
return A.b(B.e38(),$async$a5x)
case 3:$.et7=!0
case 1:return A.k(u,v)}})
return A.l($async$a5x,v)},
Zx(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.eN1(d,e,f,g,h,i,j,k,l,m,n,o,p)},
eN1(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.m(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$Zx=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.fda(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bCn(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$Zx)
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
o=l?B.f5d(p):null
k=o
w=7
return A.b(k==null?B.acU(p,q):k,$async$Zx)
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
return A.l($async$Zx,v)},
acU(d,e){return B.eN_(d,e)},
eN_(d,e){var w=0,v=A.m(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$acU=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.aaL(m==null?A.ay(A.aX("Display-only images have no raw pixel buffer.")):m),$async$acU)
case 3:l=g
k=null
t=4
p=new B.bsc(d.a,d.b,C.dxw)
p.a=l.a
k=p
w=7
return A.b(k.aqT(n,o),$async$acU)
case 7:q=g
t=8
w=11
return A.b(q.jt(),$async$acU)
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
return A.l($async$acU,v)},
ZB(d,e,f){var w=e.gmm(),v=d.asU(0,w.a,e),u=f.b/e.gbf(e)
return new A.ac(v.a*u,(e.gbf(e)-v.b)*u,v.c*u,(e.gbf(e)-v.d)*u)},
bCF(d,e,f){var w=f.a,v=f.b
return B.ZB(d,e,new A.al(f.c-w,f.d-v)).nX(0,w,v)},
elN(d,e,f){var w=d.asU(0,e.gmm().a,e),v=f.b,u=(f.d-v)/e.gbf(e)
return new A.x(w.a*u+f.a,(e.gbf(e)-w.b)*u+v)},
bAB(d,e,f){var w=e.gbf(e)/f.b,v=e.gbf(e),u=e.gmm()
return new B.yR(d.a*w,v-d.b*w).chz(u.a,e)},
e3_:function e3_(){},
bCn:function bCn(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
e38(){var w=0,v=A.m(x.H)
var $async$e38=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.e3(new B.e39()))
w=2
return A.b($.b8b().Fg(),$async$e38)
case 2:return A.k(null,v)}})
return A.l($async$e38,v)},
f5d(d){var w=d.d
d.d=null
if(w==null)return null
return B.dPW(w)},
dPW(d){return B.eYJ(d)},
eYJ(d){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dPW=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.iu(d,"ImageBitmap")
if(!r)A.ay(A.d4("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.as()
q=d.width
p=d.height
o=A.e8h(d)
r=A.dq(A.a9m(r.apg(o),q,p,o),x.B)
w=7
return A.b(r,$async$dPW)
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
return A.l($async$dPW,v)},
e39:function e39(){},
Aa(d,e){var w=0,v=A.m(x.Y),u,t,s,r,q
var $async$Aa=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bP(e)
r=x.Y
q=A
w=3
return A.b(A.fQ(t.sendCommand(d,s,null),x.X),$async$Aa)
case 3:u=r.a(q.Ny(g))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Aa,v)},
dTx(d,e,f,g){return B.f1A(d,e,f,g,g.i("+(U<S?,@>,0?)"))},
f1A(d,e,f,g,h){var w=0,v=A.m(h),u,t,s,r
var $async$dTx=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bP(f)
w=3
return A.b(A.fQ(s.sendCommand(d,r,null),x.X),$async$dTx)
case 3:s=j
s.toString
A.iH(s)
t=s[e]
delete s[e]
u=new A.W(x.Y.a(A.Ny(s)),t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dTx,v)},
e8Y(d){var w,v=$.e9_
if(v!=null)return B.e8Z(d,B.e8Z(v,null))
w=$.Db
return B.e8Z(w.v7("packages/pdfrx/assets/"+d),null)},
e8Z(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.di(v==null?w.window.location.href:v,0,null).Mo(A.di(d,0,null)).q(0)},
eqj(d){var w=J.Q(d),v=w.h(d,"title"),u=B.f0N(w.h(d,"dest"))
w=J.bI(x.j.a(w.h(d,"children")),new B.cC8(),x.eZ)
w=A.I(w,w.$ti.i("at.E"))
return new B.yP(v,u,w)},
eUh(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cCe(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eUi(d){var w=J.Q(d),v=D.k.ab(A.i3(w.h(d,"permissions"))),u=D.k.ab(A.i3(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.aFJ(v,u)
else return null},
eaw(d,e){var w=J.bI(e,new B.cCl(d),x.oh)
w=A.I(w,w.$ti.i("at.E"))
return w},
fda(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.aC(d)===C.fap||A.aC(d)===C.faq))break
d=w.a(d).a}if(!(d instanceof B.MV))return!1
return!0},
f0N(d){var w,v,u,t
if(d==null)return null
w=J.Q(d)
v=x.j.a(w.h(d,"params"))
u=D.k.ab(A.i3(w.h(d,"pageIndex")))
w=B.eMZ(A.bl(w.h(d,"command")))
t=J.bI(v,new B.dT4(),x.i)
t=A.I(t,t.$ti.i("at.E"))
return new B.aFz(u+1,w,t)},
cET:function cET(d,e){this.a=d
this.b=e},
bD_:function bD_(){this.a=!1},
bD2:function bD2(d){this.a=d},
bD0:function bD0(d){this.a=d},
bD1:function bD1(d){this.a=d},
bD3:function bD3(d,e){this.a=d
this.b=e},
bD4:function bD4(d){this.a=d},
bD5:function bD5(d){this.a=d},
bD6:function bD6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aVG:function aVG(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cCf:function cCf(d){this.a=d},
cCg:function cCg(){},
cC8:function cC8(){},
cCk:function cCk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCh:function cCh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCi:function cCi(){},
cCj:function cCj(){},
cCe:function cCe(d,e,f){this.a=d
this.b=e
this.c=f},
cCc:function cCc(d,e,f){this.a=d
this.b=e
this.c=f},
cC9:function cC9(d,e){this.a=d
this.b=e},
cCa:function cCa(){},
cCb:function cCb(d,e){this.a=d
this.b=e},
cCd:function cCd(d){this.a=d},
cCl:function cCl(d){this.a=d},
aVI:function aVI(d){this.a=!1
this.b=d},
MV:function MV(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cCB:function cCB(d){this.a=d},
cCC:function cCC(d){this.a=d},
cCD:function cCD(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cCE:function cCE(){},
acV:function acV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dT4:function dT4(){},
b4l:function b4l(){},
bsS(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.an(0,e)
v=f.an(0,e)
return e.ak(0,v.p0(A.aH(w.ug(v)/s,0,1)))},
eKL(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.an(0,p),n=e.b,m=n.an(0,p),l=e.d,k=l.an(0,p),j=o.ug(m),i=m.ug(m),h=o.ug(k),g=k.ug(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bsS(d,p,n),B.bsS(d,n,w),B.bsS(d,w,l),B.bsS(d,l,p)]
u=A.ep()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bs()},
eKJ(d,e,f,g,h){return g},
esS(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
esU(d){var w=d.Bf().a
return new A.x(w[0],w[1])},
euC(d,e){var w,v,u,t,s,r,q=new A.d8(new Float64Array(16))
q.c_(d)
q.kZ(q)
w=e.a
v=e.b
u=new A.dU(new Float64Array(3))
u.ey(w,v,0)
u=q.le(u)
t=e.c
s=new A.dU(new Float64Array(3))
s.ey(t,v,0)
s=q.le(s)
v=e.d
r=new A.dU(new Float64Array(3))
r.ey(t,v,0)
r=q.le(r)
t=new A.dU(new Float64Array(3))
t.ey(w,v,0)
t=q.le(t)
w=new A.dU(new Float64Array(3))
w.c_(u)
v=new A.dU(new Float64Array(3))
v.c_(s)
u=new A.dU(new Float64Array(3))
u.c_(r)
s=new A.dU(new Float64Array(3))
s.c_(t)
return new A9.R3(w,v,u,s)},
esF(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.G,v=0;v<4;++v){u=q[v]
t=B.eKL(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.x(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.x(w.a,s)}return new A.x(B.Ef(w.a),B.Ef(w.b))},
ebg(d,e){var w
switch(e.a){case 0:w=new A.x(d.a,0)
break
case 1:w=new A.x(0,d.b)
break
default:w=null}return w},
eZT(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.a9:D.C},
eqK(d){return new A.ac(B.Ef(d.a),B.Ef(d.b),B.Ef(d.c),B.Ef(d.d))},
aaZ:function aaZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
Yp:function Yp(d,e,f,g){var _=this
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
_.eG$=f
_.bY$=g
_.c=_.a=null},
bsQ:function bsQ(){},
aTr:function aTr(d,e,f,g,h,i,j){var _=this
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
eyT(d,e){if(A.eK(d,D.bR,x.aD)!=null)return e
return Be.eLm(e,d,C.ccx,null)},
aRb:function aRb(){},
bAU:function bAU(d,e){this.a=d
this.b=$
this.c=e},
bAZ:function bAZ(d,e){this.a=d
this.b=e},
bB_:function bB_(d,e,f){this.a=d
this.b=e
this.c=f},
bAX:function bAX(d,e){this.a=d
this.b=e},
bAY:function bAY(d,e,f){this.a=d
this.b=e
this.c=f},
bAW:function bAW(d,e,f){this.a=d
this.b=e
this.c=f},
bB0:function bB0(d){this.a=d},
bB1:function bB1(d,e,f){this.a=d
this.b=e
this.c=f},
bAV:function bAV(d,e){this.a=d
this.b=e},
a3o:function a3o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bB2:function bB2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bB3:function bB3(){},
bB4:function bB4(d){this.a=d},
bB5:function bB5(d){this.a=d},
fcE(d,e){var w,v,u,t,s,r,q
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
return new A.aYs([D.k.ab(r),q,w,u])},
exh(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nX(0,-a2,-a3),a5=B.fcE(a4,a8)
if(a5==null)return null
w=a5.a
v=w[2]
u=w[3]
t=w[1]
s=w[0]
r=new B.v7(a6,a7,a8,v,u,t,s)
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
i=new B.e2M(k,m,o,j,l,n)
if(i.$1(0)>a9)return r
h=Math.min(64,D.k.af(Math.min(w[1],w[0]),8))
for(g=0;g<h;){f=D.m.af(g+h+1,2)
if(i.$1(f)<=a9)g=f
else h=f-1}e=Math.max(0,o-g)
d=Math.max(0,n-g)
a0=Math.min(k,m+g)-e
a1=Math.min(j,l+g)-d
a2+=e/a8
a3+=d/a8
return new B.v7(a6,new A.ac(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
v7:function v7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e2M:function e2M(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f9D(d,e,f){var w=null
return B.eyT(d,A.v(w,A.aQ(A.w(A.a([new B.al2(new B.e2P(e,f,!0),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,w,w),D.h,D.zL,w,w,w,w,w,w,w,w,w,w))},
e2P:function e2P(d,e,f){this.a=d
this.b=e
this.c=f},
e2O:function e2O(){},
al2:function al2(d,e){this.c=d
this.a=e},
al3:function al3(d){this.d=d
this.c=this.a=null},
ad_:function ad_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aVK:function aVK(d){this.d=d
this.c=this.a=null},
cCM:function cCM(d){this.a=d},
cCL:function cCL(d){this.a=d},
cCN:function cCN(d){this.a=d},
a11:function a11(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
c_R:function c_R(d,e,f){this.a=d
this.b=e
this.c=f},
c_Q:function c_Q(d,e){this.a=d
this.b=e},
c_S:function c_S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c_O:function c_O(d){this.c=d
this.d=0},
c_P:function c_P(d,e){this.a=d
this.b=e},
bCO:function bCO(d){this.c=d
this.d=0},
bCP:function bCP(d,e){this.a=d
this.b=e},
Ms:function Ms(d,e,f){this.c=d
this.d=e
this.a=f},
b3B:function b3B(){this.c=this.a=this.d=null},
dNE:function dNE(d,e){this.a=d
this.b=e},
dND:function dND(){},
aai:function aai(d){this.a=d},
acR:function acR(d,e){this.a=d
this.b=e},
bCp:function bCp(){},
bCo:function bCo(d,e,f){this.a=d
this.b=e
this.d=f},
Zz:function Zz(d,e){this.a=d
this.b=e},
bCu:function bCu(d){this.a=d},
bC2:function bC2(d,e){this.a=d
this.b=e},
aIQ:function aIQ(d,e,f){this.a=d
this.b=e
this.c=f},
bOA:function bOA(d){this.a=d},
bOB:function bOB(d){this.a=d},
elJ(d){var w=$.aA()
return new B.acS(d,A.ar(x.cl),w)},
acS:function acS(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
bCd:function bCd(d){this.a=d},
bCe:function bCe(d,e,f){this.a=d
this.b=e
this.c=f},
acT:function acT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eqb(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.Ua(null,v+(w==null?0:w),d,e,f.i("Ua<0>"))},
eUg(d){return d.length===0},
f_v(d,e){return d===e},
eXs(d,e,f){var w=d.a6U(0,e,!0)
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
A0:function A0(){},
cCK:function cCK(d,e){this.a=d
this.b=e},
cCF:function cCF(d,e){this.a=d
this.b=e},
cCH:function cCH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCG:function cCG(d){this.a=d},
cCJ:function cCJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCI:function cCI(d,e){this.a=d
this.b=e},
xl:function xl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
Ua:function Ua(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aZT:function aZT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eqk(){var w=x.S
return new B.cCn(A.ar(w),A.J(w,x.m),A.J(w,x.hU),A.J(w,x.cu),A.J(w,x.kV),A.J(w,x.lf),A.J(w,x.gd),A.J(w,x.n5),A.J(w,x.dd))},
eqm(d){var w
d.a.toString
w=d.cI
if(w!=null)w.V(0)
d.d4=!1
d.eU=null
return},
eaB(d,e,f){d.a.toString
return e},
eUu(d){var w=d.x
d.eU=null
if(w!=null)d.a.toString
return},
eUy(d){return new B.cD1(d)},
eUt(d,e){d.dh=d.eI=null
d.a.toString
return!1},
eql(d,e,f){d.a.toString
return!1},
eUB(d){return new B.cD4(d)},
eUw(d){return new B.cD_(d)},
eUx(d){return new B.cD0(d)},
eUq(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vG.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.Hd(d,t,D.dr,w-1)
return!0}if(D.vF.u(0,f)){w=d.S
if(w==null){w=d.ax
w.toString}B.Hd(d,t,D.dr,w+1)
return!0}if(D.Rb.u(0,f)){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
u=new A.bp(w,v).k(0,D.lD)||new A.bp(w,v).k(0,D.mH)?-1:1
w=d.S
if(w==null){w=d.ax
w.toString}B.Hd(d,t,D.dr,w+u)
return!0}if(D.pL.u(0,f)){B.Hd(d,t,D.dr,1)
return!0}if(D.pK.u(0,f)){w=d.w.Q
w===$&&A.e()
w=w.length
d.a.toString
B.Hd(d,C.Hs,D.dr,w)
return!0}if(D.am3.u(0,f)){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nZ)||new A.bp(w,v).k(0,D.pM))){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kZ)||new A.bp(w,v).k(0,D.lC)}else w=!0
if(w){B.eqo(d,D.dr,!1,t)
return!0}break A}if(D.Re.u(0,f)){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nZ)||new A.bp(w,v).k(0,D.pM))){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kZ)||new A.bp(w,v).k(0,D.lC)}else w=!0
if(w){B.eqn(d,D.dr,!1,t)
return!0}break A}if(D.lA.u(0,f)){B.aVM(d,new B.cCU(d))
return!0}if(D.lB.u(0,f)){B.aVM(d,new B.cCV(d))
return!0}if(D.kX.u(0,f)){B.aVM(d,new B.cCW(d))
return!0}if(D.kY.u(0,f)){B.aVM(d,new B.cCX(d))
return!0}if(D.GO.u(0,f)){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nZ)||new A.bp(w,v).k(0,D.pM))){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kZ)||new A.bp(w,v).k(0,D.lC)}else w=!0
if(w){d.Gr()
return!0}break A}if(D.GP.u(0,f)){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nZ)||new A.bp(w,v).k(0,D.pM))){w=$.ht.dh$
w===$&&A.e()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kZ)||new A.bp(w,v).k(0,D.lC)}else w=!0
if(w){d.PJ()
return!0}}}return!1},
eUz(d){return new B.cD2(d)},
aVM(d,e){var w=d.gen(),v=w.a,u=new A.d8(new Float64Array(16))
u.c_(v)
e.$1(u)
w.cn(0,B.A1(w.ax,B.A1(d,u,null,!0),null,!1))},
eUv(d){return new B.cCZ(d)},
eUs(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.ht.dh$
k===$&&A.e()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kZ)||new A.bp(k,m).k(0,D.lC))d.a.toString
d.akF()
try{k=$.ht.dh$
k===$&&A.e()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kZ)||new A.bp(k,m).k(0,D.lC)){w=-(e.gjg().a+e.gjg().b)/120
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
l=B.eaA(m,l)
l.toString
m=d.at
m===$&&A.e()
k.b_j(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.gjg().a
q=-e.gjg().b
k=$.ht.dh$
k===$&&A.e()
k=k.a
m=A.N(k).i("bp<2>")
if((new A.bp(k,m).k(0,D.lD)||new A.bp(k,m).k(0,D.mH))&&!J.E(q,0)&&J.E(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.x(p,o)
if(B.eql(d,J.E(s,0)?n:J.eEs(n,s),!1))return
k=d.a4
if(k!=null){m=n
l=d.at
l===$&&A.e()
k.cea(0,m,l)}}finally{d.amE()}},
eUC(d){return new B.cD5(d)},
eUr(d,e){var w,v,u,t,s
d.a.toString
d.akF()
try{d.a.toString
w=1
v=(e.gip(e)-1)*w+1
u=d.a4
if(u!=null){t=e.geo()
s=d.at
s===$&&A.e()
u.b_j(0,v,t,s)}}finally{d.amE()}},
eUA(d){return new B.cD3(d)},
A1(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.afR(e,f,w)},
eax(d,e,f,g){var w,v,u,t=new A.dU(new Float64Array(3))
t.ey(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bFr()
v=new Float64Array(3)
new A.dU(v).ey(g,g,g)
u=new A.d8(new Float64Array(16))
u.adI(t,w)
u.kn(v[0],v[1],v[2],1)
return u},
eay(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.gen().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbt()
v=d.as
v.toString
return B.eax(d,w,v,u)},
eUn(d,e,f,g){var w=d.as.fz(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ac(u,p,u+t,p+m)
case 1:return new A.ac(u,p,u+r,p+o)
case 2:v-=r
return new A.ac(v,p,v+r,p+o)
case 3:v=q-m
return new A.ac(u,v,u+t,v+m)
case 4:return new A.ac(u,p,u+s,p+n)
case 5:v=f.gaZL().a-r/2
return new A.ac(v,p,v+s,p+n)
case 6:v-=r
return new A.ac(v,p,v+s,p+n)
case 7:v=f.gbt().b-m/2
return new A.ac(u,v,u+s,v+n)
case 8:return A.er(f.gbt(),m,r)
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
eqp(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eUl(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.Si}else w=e
v=d.x.a[f-1].d9(B.eqp(d))
if(w===C.duP){r=v.gbt()
u=d.as
u.toString
return B.eax(d,r,u,g)}if(r)t=d.X
else{d.a.toString
t=D.W}s=B.eIB(t,v)
return B.eay(d,B.eUn(d,w,s,g),null,g)},
a3r(d,e,f){var w=0,v=A.m(x.H)
var $async$a3r=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aVL(d,e,null,f,null),$async$a3r)
case 2:return A.k(null,v)}})
return A.l($async$a3r,v)},
aVL(d,e,f,g,h){return B.eUk(d,e,f,g,h)},
eUk(a0,a1,a2,a3,a4){var w=0,v=A.m(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aVL=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cCQ(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eU=null
a0.amF();++a0.r
k=a0.f
k===$&&A.e()
k.sB(0,k.a);--a0.r
a0.cP=null
o=B.A1(a0,a1,a2,!0)
if(a3.a===0){a0.gen().cn(0,o)
u=!0
r=[1]
w=5
break}n=new A.JI(a0.gen().a,o)
j=n
e.a=new A.aY(k,j,A.N(j).i("aY<bt.T>"))
k.ai(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aXn(B.C_(o,h,0).gbt())
i=h}}l=i
g=new B.cCO(e,a0,n,m,a4,l,a2)
q=g
a0.cP=g
k.z=D.dA
w=7
return A.b(k.iM(1,D.dC,a3).gX1(),$async$aVL)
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
if(q!=null){e=a0.cP
k=q
k=e==null?k==null:e===k
e=k}else e=!1
if(e)a0.cP=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVL,v)},
eUm(d,e,f){var w,v,u,t,s,r=d.gen(),q=r.a,p=d.as
p.toString
w=B.C_(q,p,f)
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
p=p<u?v:v+p-u}return B.eay(d,new A.ac(q,p,q+s,p+(w.d-v)).d9(f/r.a.a[0]),null,null)}return B.eay(d,e,f,null)},
eUo(d,e,f,g){var w=B.eUm(d,e,g)
if(w===d.gen().a)return B.a3r(d,w,f)
return B.a3r(d,B.eaB(d,w,null),f)},
Hd(d,e,f,g){return B.eUp(d,e,f,g)},
eUp(d,e,f,g){var w=0,v=A.m(x.H),u,t,s
var $async$Hd=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.e()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.Hs}g=t}else s.b=g
d.S=g
u=new B.cCR(s,d,d.gen().a.a[0])
w=2
return A.b(B.aVL(d,u.$0(),s.a,f,u),$async$Hd)
case 2:if(i)d.ama(s.b)
return A.k(null,v)}})
return A.l($async$Hd,v)},
cCS(d,e,f,g){var w=0,v=A.m(x.H),u,t,s,r
var $async$cCS=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=new A.dU(new Float64Array(3))
r.ey(-e.a*g,-e.b*g,0)
u=A.bFr()
t=new Float64Array(3)
new A.dU(t).ey(g,g,g)
s=new A.d8(new Float64Array(16))
s.adI(r,u)
s.kn(t[0],t[1],t[2],1)
r=d.as
r.toString
d.ZX(r,g)
r=d.as
r.toString
w=2
return A.b(B.a3r(d,d.afQ(s,r),f),$async$cCS)
case 2:return A.k(null,v)}})
return A.l($async$cCS,v)},
cCY(d,e,f,g){var w=d.as
w.toString
d.ZX(w,f)
w=d.as
w.toString
return B.a3r(d,B.eaB(d,B.eax(d,e,w,f),null),g)},
eqo(d,e,f,g){var w=d.gen(),v=w.a,u=d.as
u.toString
u=B.e8V(v,u)
return B.cCY(d,u,d.aE5(w.a.a[0],!1,!0),e)},
eqn(d,e,f,g){var w=d.gen(),v=w.a,u=d.as
u.toString
u=B.e8V(v,u)
return B.cCY(d,u,d.aE5(w.a.a[0],!1,!1),e)},
eaC(d){var w=d.c.gaD()
if(!(w instanceof A.ax))return null
return w},
eaA(d,e){var w,v,u
try{w=B.eaC(d)
if(w==null)return null
v=w.fs(e)
return v}catch(u){return null}},
cCT(d,e){var w,v,u
try{w=B.eaC(d)
if(w==null)return null
v=A.e2(w.bW(0,null),e)
return v}catch(u){return null}},
MW(d,e){var w,v,u,t=B.eaA(d,e)
if(t==null)return null
w=d.gen().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.x((t.a+-u)*v,(t.b+-w)*v)},
eaz(d,e){var w=d.gen().a.a,v=w[0]
return new A.x(e.a*v+w[12],e.b*v+w[13])},
eYS(d,e,f,g){return B.f9D(d,e,f)},
eqr(d){var w,v=d.gen().a,u=d.as
u.toString
w=B.C_(v,u,0)
u=d.a.f
return B.eOg(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bH)},
aVO(d,e,f){var w,v=B.cCT(d,B.eaz(d,new A.x(e.a,e.b)))
if(v==null)return null
w=B.cCT(d,B.eaz(d,new A.x(e.c,e.d)))
if(w==null)return null
return A.wU(f.fs(v),f.fs(w))},
eUI(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.eaG(d,!0,!0)
r=d.gen()
w=r.a
v=d.as
v.toString
u=B.C_(w,v,0)
t=d.dM
if(t==null||d.fT!==r.a.a[0]){d.dM=u.gbt()
d.fT=r.a.a[0]}else if(u.gbt().an(0,t).gdw()*r.a.a[0]>=8){d.mQ=u.gbt().an(0,t)
d.dM=u.gbt()}w=d.a.f
v=B.eqr(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ad(s,null,x.w).w
d.a.toString
B.eqs(d,e,d.id,v,!0,D.r6,w.xr,r*s.b,u)},
eUO(d){return new B.cDy(d)},
cDw(d){return new B.cDx(d)},
eaG(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.gen().a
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
d.RG=new A.aYh(q,p,t)
w=A.ar(x.S)
for(v=J.af(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.ciu(w)},
eqs(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a3s(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tY.ki()
r.b=D.ay
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.J(x.S,x.fL):d6
p=x.S
o=J.bI(d7.y.Lx(e5),new B.cDe(),p).dj(0)
d9.b=o
n=o.bZ(0,0,new B.cDf(d7,e5))
for(o=d9.b,o=A.cc(o,o.r,A.N(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.Ht)j.b.V(0)}o=d9.w
m=A.N(o).i("bo<1>")
m=A.I(new A.bo(o,m),m.i("M.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.K)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.V(0)
k.b.V(0)}}}g=d7.y.Lx(e0)
if(w){d7.a.toString
w=d7.gHu()
o=A.a([],x.G)
for(m=J.af(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.e()
o.push(k[l])}o=w.gajA()
w.a.a.toString
o.chn(C.cBw)
f=w.e
if(f!=null)o=o.b.h(0,f.gc5())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a4}}w=J.d0(g)
e=w.e3(g,new B.cDg(),p).dj(0)
d=new B.cDd(e5,new B.cDp(e5),new B.cDo(e5,d7))
o=d9.c
m=A.N(o)
l=m.i("bx<1,2>")
a0=A.I(new A.bx(o,l),l.i("M.E"))
D.c.bg(a0,new B.cDh(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.K)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.acF(e.k(0,a2),a3)}}l=d9.e
k=A.N(l)
a2=k.i("bx<1,2>")
a2=A.I(new A.bx(l,a2),a2.i("M.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.K)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.acF(a4,a4)}for(a2=A.ct(d9.gas3(),p),a3=d9.x,a2.v(0,new A.bo(a3,A.N(a3).i("bo<1>"))),a3=d9.y,a2.v(0,new A.bo(a3,A.N(a3).i("bo<1>"))),a2=A.cc(a2,a2.r,A.N(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Ux(a5)
d9.a7C(a5)}}p=A.ct(new A.bo(o,m.i("bo<1>")),p)
p.v(0,new A.bo(l,k.i("bo<1>")))
D.c.v(v,new A.X(p,new B.cDi(e),A.N(p).i("X<1>")))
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
if(b2==null)b2=new B.cDj(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bp.f)
b4=B.eaD(d7,b3,a9.gdk(a9),a9.gbf(a9),a9.gdk(a9)*a9.gbf(a9)*d9.b.a)
if(m){d7.a.toString
d8.cM(new A.ac(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc5())
a5=!a3
if(a5){b5=b0.a
$.as()
b6=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
b6.z=e2
d8.ro(b5,new A.ac(0,0,b5.c,b5.d),a8,b6)}else{$.as()
b5=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
b5.r=A.dD(d7.gaku()).gB(0)
d8.cM(a8,b5)}b7=a9.gdk(a9)>0&&a9.gbf(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gdk(a9),(a8.d-a8.b)/a9.gbf(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.eaD(d7,b3,a9.gdk(a9),a9.gbf(a9),a9.gdk(a9)*a9.gbf(a9))?b8:b4
if(!a9.gja())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aYm(a9,a8,b4))
a3=b7>b9
c1=a3?B.eUK(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bG(k.save())
k.clipRect(A.hy(a8),$.lL()[1],!0)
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
a3=c8}b5=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
b5.z=e2
d8.ro(a5,new A.ac(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc5())){a3=a9.gc5()
q.n(0,a3,B.eUF(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc5()
d7.a.toString
c9=B.amP(d7,h,!0,new B.cDk(d9,h,d7))
if(c9!=null){d0=d7.bGv(a9.gc5())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aw(a3).Y.b
if(a5==null){a3=a3.a0(a2)
a3=(a3==null?D.nu:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.CB
for(a3=new A.oJ(d0.aUi().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.ZB(B.ZC(c5.a.c,c6+c4.c,c6+c7),a9,new A.al(b5,c3))
c6=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
c6.r=d1.gB(0)
d8.cM(new A.ac(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gHu().a.a.toString
a3=d7.a.f.aH
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.bg(u,new B.cDl(d))
if(D.c.aO(u,new B.cDm(d9))){w=d9.gas3()
w=A.I(w,A.N(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.K)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aSd(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.K)(u),++i){d3=u[i]
d2=B.eUJ(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.e()
d5=w[d4-1]
d9.cgy(v,e3,d5,new B.cDn(d7,d5))}}d7.a.toString
if(p){d7.eO=new B.cBX(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gE0().f9(0)}},
eUF(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.gja())return new B.Uf(l,C.fvJ,v,0,D.cC)
if(i!=null){w=i.a?h:v
return new B.Uf(l,C.fvL,w,i.c,i.b)}if(g.gdk(g)*k<1||g.gbf(g)*k<1)return new B.Uf(l,C.fvI,v,0,D.cC)
return new B.Uf(l,C.fvK,f?v:j,k,D.cC)},
eUG(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.Sl
w=a3.a
if(!w.c.b.u(0,a3.iw))return C.t1
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.t1
w=a3.gen().a
t=a3.as
t.toString
s=B.C_(w,t,0)
r=u.Lx(s)
w=J.Q(r)
if(w.gae(r))return C.dv2
q=a3.eO
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.t1
p=a3.id
A:for(w=w.gT(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.t1
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.e()
if(!d[h].gja()&&j.W(0,g)){i=e
continue A}return C.t1
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.t1
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.t1}}return i?C.dv3:C.dv4},
eUQ(d){d.a.toString
return!1},
eUL(d,e){var w=A.aw(e).Y.b
if(w==null){w=e.a0(x.bE)
w=(w==null?D.nu:w).x}return w==null?D.CB:w},
amP(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.e()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.e()
if(!t[e-1].gja())return v
t=d.p4
w=t==null?v:t.h1(0,e)
if(w!=null)return w
B.aVP(d,e,!1,g==null&&f?B.eUN(d):g)
return v},
aVP(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cDc(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.e()
q=e>q.length}if(q)return A.dl(null,x.Q)
q=t.Q
q===$&&A.e()
if(!q[e-1].gja())return A.dl(null,x.Q)
w=s.h1(0,e)
if(w!=null)return A.dl(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.ep()
u.sfe(B.aKf(d,new B.cDa(r,e,t,s,g,d),x.Q).eQ(new B.cDb(d,e,u)))
r=u.bs()
q.n(0,e,r)
return r},
eUH(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.aA!==C.K8&&B.aVS(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.aoQ(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.e()
q=r[t]
p=B.amP(d,q.gc5(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.b9(r,r.gD(0),o.i("b9<b7.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b7.E");r.t();){j=r.d
j=B.ZB((j==null?o.a(j):j).d,q,new A.al(m,k))
if(new A.ac(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eUM(d){return new B.cDu(d)},
ke(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.gen().a)
w=d.d
if(w!=null)w.gE0().f9(0)},
eUN(d){return new B.cDv(d)},
eqq(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
eaD(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.af(Math.min(d.gkP().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
eqt(d,e,f,g,h,i){var w,v
if(!B.a3s(d,e)){g.m()
return!1}w=g.a
v=h.c25(0,!0,e.b.k(0,f),new B.cDt(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.m()
return!1}g.c=v
return!0},
eUJ(d,e,f,g,h){var w,v,u,t
if(!B.a3s(d,e))return!1
w=f.gdk(f)*g
v=f.gbf(f)*g
if(w<1||v<1)return!1
if(!B.eaE(d,e.x,f.gc5(),g))return!1
if(!e.c.W(0,f.gc5()))u=!h||e.b.k(0,f.gc5())
else u=!1
if(u){B.aVN(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc5())
if(t!=null)t.V(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.n(0,f.gc5(),A.cD(d.a.f.cI.e,new B.cDq(d,e,f,w,v,g)))
return!0},
aVN(d,e,f,g,h,i){return B.eUD(d,e,f,g,h,i)},
eUD(d,e,f,g,a0,a1){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aVN=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a3s(d,e)){w=1
break}if(!B.eaE(d,e.x,f.gc5(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc5())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a83()
o=e.b.k(0,f.gc5())?C.Sj:C.Ht
if(!e.c0M(f.gc5(),p,o)){w=1
break}e.c_o(f.gc5(),p)
n=null
m=0
t=3
w=6
return A.b(A.e86(new B.cD6(h,d,p,n,f,e,o,q,m),x.H),$async$aVN)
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
i=i?null:J.bB(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.ke(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gE0().f9(0)}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVN,v)},
eUK(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a3s(d,a0))return f
w=d.x.a[a1.gc5()-1]
v=w.h8(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.eaD(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.exh(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkP().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.k.dr(p/12*o))
u=new B.cDs(e,n,w,v)
m=a0.e.h(0,a1.gc5())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aSc(a1.gc5())
return new A.a3I(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc5())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a3I(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc5())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.exh(w,v,e.a,Math.min(n,D.m.af(d.gkP().ch5(),12)))
if(j==null)return f
i=new A.a3I(!1,j.b,e.a)
if(!B.eaE(d,r,a1.gc5(),j))return i
e=t.h(0,a1.gc5())
if(e!=null){e.a.V(0)
e.b.V(0)}h=a1.a83()
g=A.ep()
g.sfe(new B.aVJ(A.cD(d.a.f.cI.f,new B.cDr(a0,a1,g,d,h,j)),h,j))
t.n(0,a1.gc5(),g.bs())
return i},
cD7(d,e,f,g,h){return B.eUE(d,e,f,g,h)},
eUE(a3,a4,a5,a6,a7){var w=0,v=A.m(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cD7=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cD8(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cD9(a3,a7,a4,a5,a6)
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
f=a3.gkP()
d=a4.b.k(0,a5.gc5())&&a3.gkP().e<=a3.gkP().f
h=f.cim(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gaku()
a3.a.toString
w=7
return A.b(B.Zx(a5,C.vR,f,a7,null,j,o,p,k,C.Sj,l,n,m),$async$cD7)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.MU(a6,i,e,A.n(a5.gdk(a5))+"x"+A.n(a5.gbf(a5))+"/"+a5.gmm().a)
i=null
if(!a1.$0()){g.m()
u=null
r=[1]
w=5
break}if(!B.eqt(a3,a4,a5.gc5(),g,h,!0)){u=null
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
return A.l($async$cD7,v)},
eaE(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.E(v.c,g))return v.a<3&&!v.gaqG()
w=e.H(0,f)
if(w!=null)w.m()
return!0},
eaF(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.E(w.c,g)){if(!v)w.m()
w=new B.rQ(g,h.i("rQ<0>"))
e.n(0,f,w)}w.cg4(B.eUP(d))},
eUP(d){return new B.cDz(d)},
eqC(d,e,f){d.bn=e
d.b8=f
B.ke(d,!1)},
eUW(d,e){if(d.bQ&&d.br!==D.h_)return
d.aA=C.K8
d.aH=!1
d.bn=null
d.x1=B.a3t(d,B.MW(d,e.a))
d.x2=null
B.MX(d,!0)
d.a3X()},
eV3(d){return new B.cEN(d)},
eV4(d){return new B.cEO(d)},
eV2(d){return new B.cEM(d)},
eqA(d,e){var w
if(d.aA!==C.K8)return
w=B.a3t(d,e)
if(w!=null){d.x2=w
B.MX(d,!0)}},
MX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gWp()
w=d.x1
v=d.x2
if(w==null||v==null)d.ad=d.ag=null
else{u=w.a
t=u.a
s=v.a.a
if(t===s){s=d.w.Q
s===$&&A.e();--t
r=s[t]
q=d.x.a[t]
t=w.b
s=v.b
p=u.Gi(t,s)
o=u.c
n=B.bCF(o[p.b],r,q)
m=p.gaUQ()
m=m==null?i:m.f
d.ad=new B.nJ(n,m==null?C.mO:m,C.vS,u,t)
t=B.bCF(o[p.c-1],r,q)
o=p.gaWQ()
o=o==null?i:o.f
d.ag=new B.nJ(t,o==null?C.mO:o,C.Sk,u,s)}else{u=t<s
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
m=B.bCF(s,n[m],d.x.a[m])
o=new B.qg(u,t,o).gaUQ()
s=o==null?i:o.f
d.ad=new B.nJ(m,s==null?C.mO:s,C.vS,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.e()
n=u.a-1
n=B.bCF(s,o[n],d.x.a[n])
o=new B.qg(u,0,t+1).gaWQ()
s=o==null?i:o.f
d.ag=new B.nJ(n,s==null?C.mO:s,C.Sk,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aJ2()
B.ke(d,!1)}},
a3t(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.aoQ(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.K)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.e()
n=o[q]
m=B.amP(d,q+1,!0,new B.cEj(d))
if(m==null)continue
o=p.a
l=p.b
k=B.bAB(new A.x(u+-o,t+-l),n,new A.al(p.c-o,p.d-l))
j=s.aV5(m).aXo(m.c,k,8)
if(j!=null)return new B.K3(m,j)}return null},
aVS(d){var w
d.a.toString
w=d.br
return w===D.dn},
a3s(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.un}return w},
amR(d,e){var w,v,u,t
if(d.un===e)return
d.un=e
if(e)return
w=d.k1
w.Uw()
w.aoz()
w.b.a9(0)
d.mb=d.mR=null
v=w.c
v=A.I(new A.bp(v,A.N(v).i("bp<2>")),x.m)
w=w.e
D.c.v(v,new A.bp(w,A.N(w).i("bp<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.K)(v),++u){t=v[u].c
if(t!=null)t.acF(!1,!1)}},
eUX(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.cEC(c2,c3),c0=new B.cEB(b9,c2,c3),c1=B.eaC(c2)
c2.a.toString
c2.gWp()
w=c1==null||c2.ad==null||c2.ag==null
if(w){B.amR(c2,!1)
return c0.$0()}v=B.aVO(c2,c2.ad.a,c1)
u=B.aVO(c2,c2.ag.a,c1)
if(v==null||u==null){B.amR(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aVS(c2)||c2.b2===D.dn)&&c2.aA!==C.K8){c2.a.toString
l=B.eV_(c2)
w=c2.ad
if(w!=null){if(c2.aA===C.hP)k=C.aok
else k=c2.hP===C.hP?C.aoj:C.aoi
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.ag
if(w!=null){if(c2.aA===C.i3)k=C.aok
else k=c2.hP===C.i3?C.aoj:C.aoi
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
w=c2.aA
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auv(0,j)?C.hP:C.i3
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.auv(0,j)?C.i3:C.hP
break
default:break}i=new B.cED()
h=new B.cEE(c4)
g=new B.cEk(c4,h)
c2.a.toString
j=w===C.hP
f=!j
e=!f||w===C.i3
d=b8
if(e){if(j){e=c2.ad
e.toString
a0=e}else if(w===C.i3){e=c2.ag
e.toString
a0=e}else{if(c2.az===C.hP){e=c2.ad
e.toString}else{e=c2.ag
e.toString}a0=e}e=c2.b2
if(e===D.dn){e=B.eV6(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.C1)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.i0
j.toString
a4=j}else{j=c2.jN
j.toString
a4=j}j=c2.mb
j=j==null?b8:new A.al(j.c-j.a,j.d-j.b)
a5=g.$8$margin$marginOnBottom$marginOnTop(j,a3,a4,a0,c2.bO,10,80,20)
if(a5==null)a5=D.G
a6=c2.bO
j=c2.mb
j=j==null?b8:new A.al(j.c-j.a,j.d-j.b)
if(j!=null){e=a6.a
a6=new A.x(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eV1(c2)
a7=j.$3(a0,C.C1,a6)
a8=B.eUT(c2,c3,a7,C.C1)
l=B.eV0(c2)
d=l.$7(c3,a0,C.C1,a8,new A.al(a7.c-a7.a,a7.d-a7.b),c2.bO,a5)
if(d!=null&&!i.$1(d)){j=c2.mR!=null?D.dr:D.a_
d=A.awH(b8,new B.Ms(d,new B.cEl(c2,c3),new A.z("magnifier",x.O)),D.ad,j,C.fkI,a5.a,b8,a5.b,b8)
c2.mR=c2.mb}}else c2.mb=c2.mR=null}j=d!=null
B.amR(c2,j)
c2.a.toString
e=c2.b2
a1=c2.bn
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dn&&c2.ad!=null&&c2.ag!=null&&c2.aA===C.la
if(b1)c2.b8=C.aof}e=!1
if(b1)if(c2.aA===C.la){if(a9){e=c2.az
e=e===C.hP||e===C.i3||c2.aH}else e=!0
e=e&&c5}if(e){b2=b0?c2.aXy(c3,a1):b8
e=c2.aV
if(!e&&b2!=null)b3=b2
else{if(e){c2.aV=!1
e=c2.jN
b3=e==null?b8:new A.x(e.c,e.d)
if(b3==null){e=c2.i0
b3=e==null?b8:e.gbt()}}else b3=b8
if(b3==null)b3=c2.bO
e=c2.i0
if(e!=null&&c2.jN!=null){a1=c2.ad
switch(a1==null?b8:a1.b){case C.mO:if(e.d9(16).k(0,b3))b3=new A.x(v.a+0,v.d+8)
b4=v.jI(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jN
b3=new A.x(e.c,e.d)}e=c2.jN
if(e.d9(16).k(0,b3))b3=new A.x(e.c,e.d)
break
case C.Hu:case C.zV:b5=b3.an(0,e.gbt()).gpV()
a1=c2.jN
b3=b5<b3.an(0,a1.gbt()).gpV()?new A.x(e.a+8,e.d+8):new A.x(a1.c+8,a1.b+8)
break}c2.bn=c2.ccs(c3,b3)}}b6=b9.$3(b3,b8,c2.b8)
if(b6!=null&&!i.$1(b6)){e=c2.az
a1=e===C.hP
if(a1)a0=c2.ad
else a0=e===C.i3?c2.ag:b8
a3=a1?v:u
a4=a1?c2.i0:c2.jN
e=c2.Ac
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.al(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.al(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bO)
b7=e==null?D.G:e}b6=A.bb(b8,new B.Ms(b6,new B.cEm(c2,c3),new A.z("contextMenu",x.O)),b8,C.fkH,b7.a,b8,b7.b,b8)}else c2.Ac=null}else b6=b8
if(!f||w===C.i3)c2.az=w
w=A.a([],x.p)
if(n!=null){f=c2.aA===C.hP?C.avq:C.avp
w.push(A.bb(r,A.kH(A.cd(b8,new B.Ms(n,new B.cEn(c2,c3),new A.z("anchorA",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eqB(c2),b8,new B.cEt(c2),new B.cEu(c2),new B.cEv(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cEw(c2),new B.cEx(c2),new B.cEy(c2),!0),b8,C.fkF,t,s,b8,b8))}if(m!=null){f=c2.aA===C.i3?C.avq:C.avp
w.push(A.bb(b8,A.kH(A.cd(b8,new B.Ms(m,new B.cEz(c2,c3),new A.z("anchorB",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eqB(c2),b8,new B.cEA(c2),new B.cEo(c2),new B.cEp(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cEq(c2),new B.cEr(c2),new B.cEs(c2),!0),b8,C.fkG,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eV6(d){return new B.cEQ(d)},
aVQ(d,e,f,g){var w,v=null,u={},t=B.eUL(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.W(t.j(0.7),!0)
break
case 2:w=new A.W(t.j(1),!1)
break
case 1:w=new A.W(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.cH(v,v,v,new B.a2p(new B.cEe(u,f),new B.cEf(),v),new A.al(30,30))},
eUS(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vS){w=new A.bs($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.ci(30,0))
w.I(new A.b2(30,30))
w.I(new A.b2(0,30))
w.I(new A.dw())
return B.aVQ(d,e,w,g)}else{w=new A.bs($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(0,30))
w.I(new A.dw())
return B.aVQ(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vS){w=new A.bs($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.ci(0,30))
w.I(new A.b2(30,30))
w.I(new A.b2(0,0))
w.I(new A.dw())
return B.aVQ(d,e,w,g)}else{w=new A.bs($.as().r,D.a7,v,v,A.a([],w))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(30,30))
w.I(new A.dw())
return B.aVQ(d,e,w,g)}case 3:w=new A.bs($.as().r,D.a7,v,v,A.a([],x.v))
w.I(new A.ci(0,0))
w.I(new A.b2(30,0))
w.I(new A.b2(30,30))
w.I(new A.b2(0,30))
w.I(new A.dw())
return B.aVQ(d,e,w,g)}},
eV_(d){return new B.cEI(d)},
eUV(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.e()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gmm().a&1){case 0:s=new A.W(w,v)
break
default:s=new A.W(v,w)
break}u=e.b
A:{if(C.mO===u||C.Hu===u||C.Hv===u){s=new A.aK(s.b,2,0.2)
break A}if(C.zV===u){s=new A.aK(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ac(q.a-w,q.b-s,q.c+w,q.d+s)},
eV1(d){return new B.cEL(d)},
eUT(d,e,f,g){return A.d9(new B.cEh(f,d))},
eV0(d){return new B.cEJ(d)},
eUR(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.j2(new B.cEc(f),D.D4,s,s))
p=f.f.aH
if(!p)q.push(new A.j2(new B.cEd(f),D.D5,s,s))
d.a.toString
if(q.length===0)return s
w=A.eK(e,D.bR,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.K)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eUU(d,o==null?u.gdN(0).b:o,w)
t=u.gdN(0)
r.push(new A.j2(u.a,s,t,o))}else r.push(u)}return new A.bL(D.aJ,s,s,B.eyT(e,new A.VY(r,new A.SI(f.b,f.c),s)),s)},
eUZ(d){return new B.cEH(d)},
eUU(d,e,f){var w,v=null,u="Select all",t="Search Web"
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
aVR(d){var w=d.bX
if(w!=null)w.aS(0)
d.bH=null
d.aA=C.la
d.a.toString
B.amR(d,!1)},
eqB(d){return new B.cEK(d)},
eaH(d){var w=d.bH
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.eqz(d,B.MW(d,w))},
eUY(d,e){var w,v,u,t,s,r=D.k.K((e.a-d.L.a)/1e6,0,0.05)
d.L=e
w=d.bH
v=d.as
if(w==null||v==null)return
u=B.eaA(d,w)
if(u==null)return
t=new B.cEG()
s=new A.x(t.$2(u.a,v.a),t.$2(u.b,v.b)).aY(0,r)
if(!s.u(0,D.G))B.aVM(d,new B.cEF(s,d))
B.eaH(d)},
eV5(d){return new B.cEP(d)},
eqv(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a3t(d,e)
if(l!=null)return l
w=d.y.aXn(e)
v=d.x.a
if(w==null)return m
u=B.amP(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.an(0,new A.x(s,r))
p=d.w.Q
p===$&&A.e()
o=B.bAB(q,p[w],new A.al(t.c-s,t.d-r))
n=d.p2.aV5(u).cch(u.c,o)
return n==null?m:new B.K3(u,n)},
eqx(d,e,f){var w,v,u,t,s,r,q
if(d.bQ&&d.bd==null)return
w=f.a
v=B.MW(d,w)
u=e===C.hP
t=u?d.ad:d.ag
if(v==null||t==null)return
s=t.a
r=B.a3t(d,s.gbt())
if(r==null)return
q=d.bd
if(q!=null)q.V(0)
d.bd=null
d.bQ=!1
B.aVR(d)
d.aA=e
d.aH=!1
d.bn=null
if(u){d.y2=new A.x(s.a,s.b).an(0,v)
d.x1=r}else{d.y2=new A.x(s.c,s.d).an(0,v)
d.x2=r}d.bH=w
d.L=D.a_
w=d.bX;(w==null?d.bX=d.mO(B.eV5(d)):w).fK(0)
B.MX(d,!0)
d.a3X()
d.a.toString},
eqz(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.aA
if(w===C.hP){w=d.y2
w.toString
v=B.eqv(d,e.ak(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.E(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i3){w=d.y2
w.toString
u=B.eqv(d,e.ak(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.E(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.MX(d,!0)
return!0},
eqy(d,e,f){if(d.bQ)return
if(d.bH==null)return
d.bH=f.a
d.bn=null
B.eaH(d)
if((e===C.hP?d.ad:d.ag)!=null)d.a.toString},
eqw(d,e,f){if(d.bH==null)return
B.eqz(d,B.MW(d,f.a))
B.aVR(d)
if((e===C.hP?d.ad:d.ag)!=null)d.a.toString
d.aA=C.la
d.aH=!1
B.MX(d,!0)},
cEi(d,e){B.aVR(d)
B.amR(d,!1)
d.bn=d.ad=d.ag=d.x1=d.x2=null
d.aH=!1
B.MX(d,e)},
e8V(d,e){var w=d.a
return new A.x(e.a/2-w[12],e.b/2-w[13]).fz(0,w[0])},
C_(d,e,f){var w=B.e8V(d,e),v=f*2,u=d.a[0]
return A.er(w,(e.b-v)/u,(e.a-v)/u)},
eOg(d,e,f){return new A.ac(d.a-e,d.b-f,d.c+e,d.d+f)},
eww(d){var w,v
if(d==null)return
w=A.aC(d)
v=d.a
if(w===C.fas){v.toString
B.ke(v,!1)}else{v.toString
B.ke(v,!0)}},
f6o(d,e){var w,v=d.a,u=v==null?null:v.cP
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
EY:function EY(d,e){this.a=d
this.b=e},
aVU:function aVU(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
cES:function cES(d){this.a=d},
C0:function C0(d){this.a=null
this.b=d
this.c=$},
bCQ:function bCQ(d){this.a=d},
cCn:function cCn(d,e,f,g,h,i,j,k,l){var _=this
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
cCq:function cCq(){},
cCr:function cCr(){},
cCs:function cCs(){},
cCt:function cCt(){},
cCo:function cCo(){},
cCu:function cCu(d){this.a=d},
cCA:function cCA(){},
cCz:function cCz(d,e,f){this.a=d
this.b=e
this.c=f},
cCp:function cCp(d){this.a=d},
cCv:function cCv(d){this.a=d},
cCy:function cCy(){},
cCw:function cCw(d){this.a=d},
cCx:function cCx(d){this.a=d},
rQ:function rQ(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
aog:function aog(){},
aVJ:function aVJ(d,e,f){this.a=d
this.b=e
this.c=f},
a4D:function a4D(d,e){this.a=d
this.b=e},
Uf:function Uf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBX:function cBX(d,e,f){this.a=d
this.b=e
this.c=f},
qI:function qI(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
MU:function MU(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
cdg:function cdg(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cD1:function cD1(d){this.a=d},
cD4:function cD4(d){this.a=d},
cD_:function cD_(d){this.a=d},
cD0:function cD0(d){this.a=d},
cD2:function cD2(d){this.a=d},
cCU:function cCU(d){this.a=d},
cCV:function cCV(d){this.a=d},
cCW:function cCW(d){this.a=d},
cCX:function cCX(d){this.a=d},
cCZ:function cCZ(d){this.a=d},
cD5:function cD5(d){this.a=d},
cD3:function cD3(d){this.a=d},
cCQ:function cCQ(d,e){this.a=d
this.b=e},
cCO:function cCO(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cCP:function cCP(d,e){this.a=d
this.b=e},
cCR:function cCR(d,e,f){this.a=d
this.b=e
this.c=f},
bCf:function bCf(d,e){this.a=d
this.c=e},
cCm:function cCm(d){this.a=d},
aVH:function aVH(d,e,f){this.f=d
this.b=e
this.a=f},
a2p:function a2p(d,e,f){this.b=d
this.c=e
this.a=f},
c6V:function c6V(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
c6W:function c6W(d){this.a=d},
cDy:function cDy(d){this.a=d},
cDx:function cDx(d){this.a=d},
cDe:function cDe(){},
cDf:function cDf(d,e){this.a=d
this.b=e},
cDg:function cDg(){},
cDo:function cDo(d,e){this.a=d
this.b=e},
cDp:function cDp(d){this.a=d},
cDd:function cDd(d,e,f){this.a=d
this.b=e
this.c=f},
cDh:function cDh(d,e){this.a=d
this.b=e},
cDi:function cDi(d){this.a=d},
cDj:function cDj(d){this.a=d},
cDk:function cDk(d,e,f){this.a=d
this.b=e
this.c=f},
cDl:function cDl(d){this.a=d},
cDm:function cDm(d){this.a=d},
cDn:function cDn(d,e){this.a=d
this.b=e},
cDc:function cDc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDa:function cDa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cDb:function cDb(d,e,f){this.a=d
this.b=e
this.c=f},
cDu:function cDu(d){this.a=d},
cDv:function cDv(d){this.a=d},
cDt:function cDt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDq:function cDq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cD6:function cD6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cDs:function cDs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDr:function cDr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cD8:function cD8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cD9:function cD9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDz:function cDz(d){this.a=d},
cEN:function cEN(d){this.a=d},
cEO:function cEO(d){this.a=d},
cEM:function cEM(d){this.a=d},
cEj:function cEj(d){this.a=d},
cEC:function cEC(d,e){this.a=d
this.b=e},
cEB:function cEB(d,e,f){this.a=d
this.b=e
this.c=f},
cED:function cED(){},
cEE:function cEE(d){this.a=d},
cEk:function cEk(d,e){this.a=d
this.b=e},
cEl:function cEl(d,e){this.a=d
this.b=e},
cEm:function cEm(d,e){this.a=d
this.b=e},
cEw:function cEw(d){this.a=d},
cEx:function cEx(d){this.a=d},
cEy:function cEy(d){this.a=d},
cEu:function cEu(d){this.a=d},
cEv:function cEv(d){this.a=d},
cEt:function cEt(d){this.a=d},
cEn:function cEn(d,e){this.a=d
this.b=e},
cEq:function cEq(d){this.a=d},
cEr:function cEr(d){this.a=d},
cEs:function cEs(d){this.a=d},
cEo:function cEo(d){this.a=d},
cEp:function cEp(d){this.a=d},
cEA:function cEA(d){this.a=d},
cEz:function cEz(d,e){this.a=d
this.b=e},
cEQ:function cEQ(d){this.a=d},
cEe:function cEe(d,e){this.a=d
this.b=e},
cEf:function cEf(){},
cEI:function cEI(d){this.a=d},
cEL:function cEL(d){this.a=d},
cEh:function cEh(d,e){this.a=d
this.b=e},
cEg:function cEg(d,e,f){this.a=d
this.b=e
this.c=f},
cEJ:function cEJ(d){this.a=d},
cEH:function cEH(d){this.a=d},
cEc:function cEc(d){this.a=d},
cEd:function cEd(d){this.a=d},
cEK:function cEK(d){this.a=d},
cEP:function cEP(d){this.a=d},
cEG:function cEG(){},
cEF:function cEF(d,e){this.a=d
this.b=e},
aVT:function aVT(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.X$=0
_.a4$=f
_.bc$=_.bp$=0},
cER:function cER(d){this.a=d},
a4p:function a4p(d,e){this.a=d
this.b=e},
a43:function a43(d,e){this.a=d
this.b=e},
K3:function K3(d,e){this.a=d
this.b=e},
nJ:function nJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFL:function aFL(d,e){this.a=d
this.b=e},
Zy:function Zy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
bCq:function bCq(d){this.a=d},
bCr:function bCr(){},
aFG:function aFG(d,e){this.a=d
this.b=e},
ZD:function ZD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
amQ:function amQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.ag=_.ad=null
_.aA=o
_.az=p
_.aV=_.aH=!1
_.bn=_.b2=null
_.b8=q
_.bd=null
_.bQ=!1
_.cI=null
_.d4=!1
_.d_=null
_.bO=r
_.br=null
_.X=s
_.bc=_.bp=_.a4=null
_.bz=t
_.eJ=_.eU=_.dh=_.eI=null
_.eV=!1
_.aE=_.Y=_.h6=null
_.bj=0
_.b_=_.iw=_.eO=_.cP=_.S=null
_.mQ=u
_.mR=_.mb=_.jN=_.i0=_.fT=_.dM=null
_.un=!1
_.Ac=null
_.hP=v
_.q_=$
_.a99=null
_.eG$=w
_.bY$=a0
_.c=_.a=null},
cDM:function cDM(){},
cDN:function cDN(){},
cDI:function cDI(d,e,f){this.a=d
this.b=e
this.c=f},
cDE:function cDE(d){this.a=d},
cDF:function cDF(d){this.a=d},
cDG:function cDG(d,e){this.a=d
this.b=e},
cDH:function cDH(){},
cDL:function cDL(d){this.a=d},
cDO:function cDO(d,e){this.a=d
this.b=e},
cDK:function cDK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cE8:function cE8(d){this.a=d},
cE9:function cE9(d){this.a=d},
cE7:function cE7(d){this.a=d},
cE3:function cE3(d){this.a=d},
cE5:function cE5(d){this.a=d},
cE6:function cE6(d){this.a=d},
cE4:function cE4(d){this.a=d},
cE2:function cE2(d){this.a=d},
cE0:function cE0(d){this.a=d},
cE1:function cE1(d){this.a=d},
cE_:function cE_(d){this.a=d},
cDS:function cDS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDT:function cDT(d,e){this.a=d
this.b=e},
cDU:function cDU(d,e,f){this.a=d
this.b=e
this.c=f},
cDV:function cDV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDW:function cDW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cDR:function cDR(d){this.a=d},
cDQ:function cDQ(d){this.a=d},
cDB:function cDB(){},
cDC:function cDC(){},
cDD:function cDD(){},
cDP:function cDP(d){this.a=d},
cDJ:function cDJ(d){this.a=d},
cDX:function cDX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDY:function cDY(d,e){this.a=d
this.b=e},
cDZ:function cDZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cEa:function cEa(d){this.a=d},
cEb:function cEb(d){this.a=d},
atq:function atq(){},
bCR:function bCR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCS:function bCS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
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
_.ag=u
_.aA=v
_.aH=w
_.cI=a0
_.X=a1},
acZ:function acZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
QI:function QI(d,e){this.a=d
this.b=e},
QJ:function QJ(d,e){this.a=d
this.b=e},
C1:function C1(){},
rn:function rn(d,e){this.a=d
this.b=e},
ad0:function ad0(){},
ZE:function ZE(d,e){this.a=d
this.b=e},
aFM:function aFM(d,e,f){this.a=d
this.e=e
this.f=f},
bCT:function bCT(){},
aFN:function aFN(){},
cDA:function cDA(){this.a=null},
fcO(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
bCV:function bCV(){},
ad1:function ad1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ad2:function ad2(d,e){this.a=d
this.d=e},
bCU:function bCU(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
bCX:function bCX(){},
aFO:function aFO(){},
bCW:function bCW(){},
bCZ:function bCZ(){},
bRJ:function bRJ(){this.a=""},
eMY(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.hK(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.k.a6(u*510)}return new B.acQ(D.H5.c0u(t))},
acQ:function acQ(d){this.a=d
this.b=$},
bC3:function bC3(){},
bC4:function bC4(d,e,f){this.a=d
this.b=e
this.c=f},
eMZ(d){return D.c.eW(C.cp7,new B.bC5(d.toLowerCase()),new B.bC6())},
aFz:function aFz(d,e,f){this.a=d
this.b=e
this.c=f},
qf:function qf(d,e,f){this.c=d
this.a=e
this.b=f},
bC5:function bC5(d){this.a=d},
bC6:function bC6(){},
bCa(d,e){var w=0,v=A.m(x.H),u
var $async$bCa=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a4E(e,!0),$async$bCa)
case 3:w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bCa,v)},
tz:function tz(){},
QE:function QE(){},
wL:function wL(d,e){this.a=d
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
os:function os(d,e,f){this.c=d
this.a=e
this.b=f},
QF:function QF(){},
yP:function yP(d,e,f){this.a=d
this.b=e
this.c=f},
e8W(d,e){var w=0,v=A.m(x.a),u
var $async$e8W=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:u=B.bCN(d,d.gc5())
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e8W,v)},
eN0(d){var w=d.ga8x(d).y,v=w.$ti.i("ea<1>"),u=v.i("pG<c9.T>")
return new A.eC(new B.bCg(d),new A.pG(new B.bCh(d),new A.ea(w,v),u),u.i("eC<c9.T,yQ>"))},
aFF(d,e){var w=0,v=A.m(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aFF=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga8x(d).Q
l===$&&A.e()
n=l[d.gc5()-1]
if(n.gja()){u=n
w=1
break}q=new A.bK(new A.b0($.bd,x.oj),x.ck)
l=new B.bCl(q)
m=new B.bCm(q)
p=B.eN0(d).hk(new B.bCi(l),new B.bCj(l),m)
o=null
if(e!=null)e.cS(new B.bCk(l),m,x.H)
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
eN4(d,e){if(e===d.gc5())return d
return B.eN3(d,e)},
h6:function h6(){},
bCs:function bCs(){},
bCh:function bCh(d){this.a=d},
bCg:function bCg(d){this.a=d},
bCl:function bCl(d){this.a=d},
bCm:function bCm(d){this.a=d},
bCi:function bCi(d){this.a=d},
bCj:function bCj(d){this.a=d},
bCk:function bCk(d){this.a=d},
QH:function QH(d,e){this.a=d
this.b=e},
bC1:function bC1(d,e){this.a=d
this.b=e},
EX:function EX(){},
acW:function acW(d,e){this.a=d
this.b=e},
bCt(d,e){if(e.b(d))return d
if(d instanceof B.K2)return B.bCt(d.a,e)
return null},
eN2(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.K2)w=w.a
else return null}},
eN3(d,e){var w=B.eN2(d,new B.bCv())
w.toString
return new B.K2(w,e)},
K2:function K2(d,e){this.a=d
this.b=e},
bCv:function bCv(){},
yQ:function yQ(){},
acX:function acX(d,e){this.a=d
this.b=e},
ZA:function ZA(d,e){this.a=d
this.b=e},
elM(d){var w,v=$.eAC()
A.h2(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.aFH(A.J(w,x.a),A.J(w,x.gE),A.J(w,w),A.ar(w),new A.W(!1,!1))
w.bIA(0,d)
v.n(0,d,w)
v=w}else v=w
return v},
elL(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.bZ(w,0,new B.bCA())},
aFH:function aFH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
bCB:function bCB(d){this.a=d},
bCC:function bCC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCD:function bCD(d,e,f){this.a=d
this.b=e
this.c=f},
bCy:function bCy(d){this.a=d},
bCz:function bCz(d){this.a=d},
bCA:function bCA(){},
bCx:function bCx(d,e){this.a=d
this.b=e},
bCw:function bCw(d,e){this.a=d
this.b=e},
aFJ:function aFJ(d,e){this.a=d
this.b=e},
yR:function yR(d,e){this.a=d
this.b=e},
ZC(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.am(d)
for(w=J.DA(d,f).iH(0,e-f),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aX("No rects"))
return new B.jq(u,t,s,r)},
jq:function jq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QG:function QG(d,e){this.a=d
this.b=e},
kq:function kq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCE:function bCE(){},
lY:function lY(d,e){this.a=d
this.b=e},
ro:function ro(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
qg:function qg(d,e,f){this.a=d
this.b=e
this.c=f},
acY:function acY(d,e,f){this.a=d
this.b=e
this.c=f},
bCN(d,e){var w=0,v=A.m(x.a),u,t,s
var $async$bCN=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.LM(),$async$bCN)
case 3:t=g
s=t==null?new B.QG("",C.adJ):t
u=B.eN8(s,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bCN,v)},
eN8(d,e){var w,v,u,t,s,r,q,p,o,n=B.eN7(d,!0),m=A.a([],x.jf),l=n.a,k=new B.kq(e,n.c,l,new Bb.m4(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.aho(l,t,p-t,u)
m.push(new B.ro(k,t,q,B.ZC(o,null,null),o,r.a))}return k},
eN7(d,e){var w,v,u,t,s,r,q,p,o=B.eN6(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bRJ(),j=A.a([],x.d),i=new B.bCM(),h=new B.bCG(k,n,!0,j,m,l),g=new B.bCK(new B.bCJ(i,n),new B.bCL(new B.bCI(n),i),n,new B.bCH(l,m,h),h)
for(w=$.efr().hf(0,m),w=new A.nZ(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.jq(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aY7(j,l,k.a)},
eN6(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.efr().hf(0,l),j=A.I(k,A.N(k).i("M.E"))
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
D.c.v(m,D.c.e0(k,s,r))}if(w<l.length){l=u+D.b.aw(l,w)
D.c.v(m,D.c.ft(k,w))}else l=u
return new B.QG(l.charCodeAt(0)==0?l:l,m)},
bCM:function bCM(){},
bCJ:function bCJ(d,e){this.a=d
this.b=e},
bCG:function bCG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bCH:function bCH(d,e,f){this.a=d
this.b=e
this.c=f},
bCI:function bCI(d){this.a=d},
bCL:function bCL(d,e){this.a=d
this.b=e},
bCK:function bCK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bCY:function bCY(){},
aho:function aho(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
e2r(d,e,f,g){return B.f9h(d,e,f,g,g)},
f9h(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q,p,o
var $async$e2r=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.ecZ.h(0,d)
if(o==null){o=new A.Ig()
$.ecZ.n(0,d,o)}q=o
t=3
w=6
return A.b(q.y_(new B.e2s(e,g),f,g),$async$e2r)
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
if(q.a==null)$.ecZ.H(0,d)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e2r,v)},
e2s:function e2s(d,e){this.a=d
this.b=e},
f8C(d,e,f,g){var w,v,u,t=d.a,s=J.Q(t),r=A.ib(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.ie(w-v,1)
if(f.$2(e.$1(s.cY(t,u)),q)<0)v=u+1
else w=u}return v},
ewr(d){return d},
b7P(d,e,f){return B.fcU(d,e,f)},
fcU(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b7P=A.i(function(g,h){if(g===1){s.push(h)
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
return A.b(r.a1("artigos_anotacoes").hv(0).a8("user_id",q).a8("tabela_codigo",l).a8("numero_artigo",p),$async$b7P)
case 7:o=D.b.p(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a1("artigos_anotacoes").eP(0,A.a7(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b7P)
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
return A.l($async$b7P,v)},
e0z(d,e){return B.f8n(d,e)},
f8n(d,e){var w=0,v=A.m(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$e0z=A.i(function(f,g){if(f===1){s.push(g)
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
return A.b(r.a1("artigos_anotacoes").av(0,"anotacao").a8("user_id",q).a8("tabela_codigo",d.r).a8("numero_artigo",p).bi(0,"updated_at",!1).c4(1),$async$e0z)
case 7:o=g
n=o
if(J.bB(n)){u=null
w=1
break}l=J.r(x.f.a(J.ek(n)),"anotacao")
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
return A.l($async$e0z,v)},
a9K(d){var w=0,v=A.m(x.gi),u,t
var $async$a9K=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(AD.XV(),$async$a9K)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(BW.Ag("favoritos",t.bx(0),null,null),$async$a9K)
case 4:w=5
return A.b(BX.NF("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a9K)
case 5:u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9K,v)},
evL(d,e){return e>0&&d>1&&d<=e},
f5R(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Ef(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.k.a6(d*1024)/1024},
e7w(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eIB(d,e){if(B.e7w(d))return e
return d.Al(e)},
avw(d,e){var w,v=J.Q(d),u=v.gD(d),t=J.Q(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.E(v.h(d,w),t.h(e,w)))return!1
return!0},
aKf(d,e,f){return B.e2r(d,e,null,f)},
edP(d){var w=0,v=A.m(x.y),u
var $async$edP=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u=$.efC().Fq(d,new A.YB(A.evt(D.rt),new A.aaM(!0,!0,D.cz),null))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$edP,v)}},C,Bb,P,T,U,Bc,A9,Aa,Bd,An,Be,Bf,Bg,Bh,E,F,Bi,Ao,Ap,Bj,Q,Ab,Bk,Bl,Bm,Bn,Bo,Aq,Bp,Ar,Bq,Br,As,Bs,At,Bt,Bu,Bv,Bw,Bx,By,R,V,Ac,H,Bz,BA,BB,BC,BD,BE,M,Au,A1,Av,BF,BG,BH,BI,Aw,BJ,BK,Ax,BL,BM,BN,W,BO,BP,BQ,X,BR,Ay,BS,BT,Az,BU,BV,AA,BW,BX,AB,BY,AC,BZ,C_,I,AD,C0,Y,C1,Z,C2,C3,C4,C5,A2,Ad,C6,Ae,AE,AF,C7,C8,C9,Ca,Cb,Cc,Cd,S,AG,Ce,Cf,AH,Cg,Ch,Ci,A3,AI,Cj,Ck,Cl,Cm,Cn,AJ,Co,Cp
J=c[1]
A=c[0]
D=c[2]
AK=c[522]
AL=c[268]
AM=c[382]
Af=c[1044]
AN=c[758]
AO=c[538]
AP=c[1031]
AQ=c[624]
AR=c[329]
AS=c[939]
AT=c[811]
AU=c[452]
A_=c[479]
AV=c[301]
AW=c[306]
A4=c[711]
G=c[297]
L=c[310]
AX=c[303]
AY=c[431]
AZ=c[1045]
A0=c[321]
Ag=c[764]
A5=c[516]
A6=c[882]
Ah=c[640]
B_=c[655]
B0=c[678]
B1=c[1005]
B2=c[317]
B3=c[420]
A7=c[255]
B4=c[1039]
B5=c[775]
K=c[739]
B6=c[450]
Ai=c[473]
N=c[354]
Aj=c[500]
B7=c[447]
B8=c[660]
Ak=c[478]
B9=c[465]
O=c[355]
A8=c[416]
Ba=c[626]
Al=c[884]
Am=c[340]
B=a.updateHolder(c[60],B)
C=c[1026]
Bb=c[119]
P=c[1006]
T=c[125]
U=c[1035]
Bc=c[808]
A9=c[111]
Aa=c[823]
Bd=c[591]
An=c[415]
Be=c[122]
Bf=c[590]
Bg=c[221]
Bh=c[1040]
E=c[147]
F=c[763]
Bi=c[766]
Ao=c[320]
Ap=c[563]
Bj=c[804]
Q=c[202]
Ab=c[1037]
Bk=c[919]
Bl=c[1019]
Bm=c[561]
Bn=c[679]
Bo=c[1036]
Aq=c[319]
Bp=c[747]
Ar=c[89]
Bq=c[87]
Br=c[903]
As=c[506]
Bs=c[425]
At=c[318]
Bt=c[529]
Bu=c[9]
Bv=c[686]
Bw=c[494]
Bx=c[553]
By=c[315]
R=c[176]
V=c[989]
Ac=c[123]
H=c[988]
Bz=c[744]
BA=c[380]
BB=c[575]
BC=c[806]
BD=c[929]
BE=c[748]
M=c[290]
Au=c[918]
A1=c[608]
Av=c[369]
BF=c[403]
BG=c[642]
BH=c[941]
BI=c[586]
Aw=c[214]
BJ=c[261]
BK=c[427]
Ax=c[302]
BL=c[644]
BM=c[281]
BN=c[248]
W=c[353]
BO=c[396]
BP=c[531]
BQ=c[469]
X=c[513]
BR=c[670]
Ay=c[509]
BS=c[659]
BT=c[674]
Az=c[675]
BU=c[853]
BV=c[82]
AA=c[286]
BW=c[280]
BX=c[279]
AB=c[444]
BY=c[1046]
AC=c[421]
BZ=c[83]
C_=c[995]
I=c[256]
AD=c[161]
C0=c[183]
Y=c[897]
C1=c[1043]
Z=c[229]
C2=c[401]
C3=c[584]
C4=c[131]
C5=c[86]
A2=c[282]
Ad=c[460]
C6=c[130]
Ae=c[1032]
AE=c[782]
AF=c[795]
C7=c[186]
C8=c[1033]
C9=c[1034]
Ca=c[497]
Cb=c[931]
Cc=c[888]
Cd=c[245]
S=c[549]
AG=c[547]
Ce=c[1042]
Cf=c[614]
AH=c[778]
Cg=c[791]
Ch=c[1038]
Ci=c[188]
A3=c[1041]
AI=c[407]
Cj=c[1028]
Ck=c[393]
Cl=c[1029]
Cm=c[406]
Cn=c[1030]
AJ=c[548]
Co=c[1027]
Cp=c[205]
B.bDx.prototype={
P(){return"PixelFormat."+this.b}}
B.bsc.prototype={
gdk(d){return this.b},
aqT(d,e){return this.ca_(d,e)},
ca_(d,e){var w=0,v=A.m(x.b6),u,t=this,s,r,q
var $async$aqT=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aX("Object is disposed"))
s=t.gdk(0)
r=t.gdk(0)
u=B.f59(q,s,t.c,r,t.e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aqT,v)}}
B.IC.prototype={
gnV(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbA(w)){u=v.e
u=u.gbA(u)||v.f.length!==0}}return u},
gaUs(){var w=this.d.h(0,"titulo")
return D.b.p(A.n(w==null?"":w))},
gaq2(){var w=this.d.h(0,"resumo")
return D.b.p(A.n(w==null?"":w))},
gaUr(){var w=this.d.h(0,"contexto")
return D.b.p(A.n(w==null?"":w))},
gcfQ(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.af(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.Q(v)
t=u.h(v,"titulo")
t=D.b.p(A.n(t==null?"":t))
s=B.B4(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aYj(s,D.b.p(A.n(u==null?"":u)),t))}}q=x.m1
r=A.I(new A.X(r,new B.bgz(),q),q.i("M.E"))
return r},
gaZy(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.af(q==null?D.d8:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.Q(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.p(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.anB(D.b.p(A.n(u==null?"":u)),t))}else if(D.b.p(A.n(v)).length!==0)r.push(new A.anB(D.b.p(A.n(v)),""))}q=x.kq
r=A.I(new A.X(r,new B.bgA(),q),q.i("M.E"))
return r},
gaUo(){var w=this.e.h(0,"titulo")
return B.ewJ(A.n(w==null?"":w))},
gaq(){return this.a}}
B.az3.prototype={
gaLP(){var w=D.b.p(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.R(w.toLowerCase(),"art")?w:"Art. "+w},
gaMF(){if(this.x)return"ADCT"
var w=B.HB(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaIJ(){var w=A.V("^[0-9]+",!0,!1,!1,!1).bq(B.HB(this.w,this.x))
w=w==null?null:w.b[0]
w=A.ba(w==null?"":w,null)
return w==null?0:w},
A(d){var w,v,u,t=this,s=null,r=D.k.K(t.e,15,20)
switch(t.d){case"Ideia":w=new B.aT0(t.c,r,D.b.p(t.f).toLowerCase()+"-art"+B.HB(t.w,t.x),s)
break
case"Entenda":w=t.c
v=t.f
u=t.w
u=new B.aQQ(w,r,t.r,t.gaLP(),t.gaMF(),t.gaIJ(),B.euZ(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.HB(u,t.x),s)
w=u
break
case"Exemplo":w=t.c
v=t.f
u=t.w
u=new B.aR2(w,r,t.r,t.gaLP(),t.gaMF(),t.gaIJ(),B.euZ(v,u,w.r),D.b.p(v).toLowerCase()+"-art"+B.HB(u,t.x),s)
w=u
break
case"Pegadinhas":w=new B.aVV(t.c,r,s)
break
default:w=D.ba
break}return w}}
B.a6X.prototype={
A(d){var w=null,v=D.k.K(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.ean,w,w,w),D.J],t)
if(this.d)D.c.v(s,A.a([C.dV9,D.a8,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.w(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.j)}}
B.aT0.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ad(d,D.Y,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.k.K(n+m,18,l),j=D.k.K(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),H.li],x.W)
m=A.q(22)
l=A.ai(D.o.j(0.42),1)
w=A.cO(0,A.Im(90,!0,!1,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A5.ph:C.Nr
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.q(14)
q=x.p
u=A.G(A.a([A.v(p,A.an(X.mj,D.bV,p,p,p,o?23:21),D.h,p,p,new A.t(s,p,p,r,p,p,D.l),p,t,p,p,p,p,p,u),D.U,C.baj],q),D.i,p,D.d,D.e,0,p)
t=o?16:14
s=this.c
t=A.a([u,new A.aa(p,t,p,p),G.jK(s.b,p,p,A.ae(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,G.jK(u,p,p,A.ae(p,p,K.kB,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.v(p,new A.aL(D.Q,p,D.X,D.u,A.a([w,new A.B(v,A.w(t,D.n,p,D.d,D.e,0,D.j),p)],q),p),D.a1,p,p,new A.t(p,p,l,m,p,new A.aZ(D.aJ,D.b2,D.P,n,p,p),D.l),p,p,C.fdl,p,p,p,p,p)}}
B.aQQ.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaUs().length!==0?l.gaUs():l.a,j=l.gaq2().length!==0&&l.gaq2()!==l.c?l.gaq2():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new E.hs("Central",l.b,l.c,D.t,"",D.fX,B.B4(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaUr().length!==0)g.push(new E.hs("Contexto","Onde este artigo mora",l.gaUr(),D.t,"",D.aV,D.t,n,D.t))
if(B.B4(h.h(0,"passos")).length!==0)g.push(new E.hs("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.B4(h.h(0,"passos")),"",Av.lu,D.t,n,B.B4(h.h(0,"fluxo"))))
if(B.bgx(h.h(0,m))!=null)g.push(new E.hs("Tabela r\xe1pida",B.bgx(h.h(0,m)).a,"",D.t,"",BP.EI,D.t,B.bgx(h.h(0,m)),D.t))
for(w=l.gcfQ(),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
s=t.a
r=J.Q(s)
q=r.gae(s)?"":r.gN(s)
s=r.gD(s)<=1?D.t:r.ft(s,1)
g.push(new E.hs(t.c,q,t.b,s,"",n,D.t,n,D.t))}if(B.B4(h.h(0,"partes")).length!==0)g.push(new E.hs("Partes do artigo","Cada parte no seu papel","",B.B4(h.h(0,"partes")),"",A1.im,D.t,n,D.t))
if(l.gaZy().length!==0){h=A.a([],x.s)
for(l=l.gaZy(),w=l.length,u=0;u<l.length;l.length===w||(0,A.K)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new E.hs("Palavras do artigo","Sem juridiqu\xeas",y.j,h,"",S.lt,D.t,n,D.t))}return E.J4(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aR2.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaUo().length!==0?q.gaUo():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return E.J4(v,r.d,"Exemplo",u,new B.PO(o,p,v,w,u,null),r.e,!1,o,A.a([new E.hs("Cena",p,B.ewJ(A.n(s==null?"":s)),D.t,"",D.dv,B.B4(t.h(0,"destaques")),null,B.B4(t.h(0,"fluxo"))),new E.hs("Como o artigo decide",q.b,q.c,D.t,"",D.cb,D.t,B.bgx(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aVV.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a6X("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),H.li],x.W)
v=A.q(22)
u=A.ai(D.o.j(0.42),1)
t=x.p
return A.w(A.a([A.v(s,A.w(A.a([A.G(A.a([A.v(s,C.buQ,D.h,s,s,new A.t(D.o.j(0.18),s,s,A.q(14),s,s,D.l),s,42,s,s,s,s,s,42),D.U,C.bbW],t),D.i,s,D.d,D.e,0,s),D.a8,C.eki,D.M,C.evm],t),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(s,s,u,v,s,new A.aZ(D.aJ,D.b2,D.P,w,s,s),D.l),s,s,s,s,D.ee,s,s,s),D.J,A.d9(new B.cEU(this))],t),D.as,C.fjX,D.d,D.e,0,D.j)}}
B.PO.prototype={
gR_(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaLO(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.f7B(m.c)
w=m.gaLO()
v=m.d
u=m.gR_()
t=x.O
s=A.q(24)
r=A.ai(D.bV.j(0.48),1.2)
q=A.a([new A.bv(0,D.am,D.D.j(0.34),D.hK,26),new A.bv(0,D.am,D.o.j(0.13),D.fB,30)],x.V)
p=m.gR_()
o=A.q(17)
n=x.p
return A.b5(l,l,l,A.v(l,A.v(l,A.w(A.a([A.d9(new B.bsp(m,k)),new E.r3(A.v(l,A.G(A.a([A.v(D.v,C.bt6,D.h,l,l,new A.t(D.o.j(0.16),l,l,A.q(12),l,l,D.l),l,38,l,l,l,l,l,38),D.U,A.a1(A.w(A.a([A.d(v,l,l,l,l,l,C.e4z,l,l,l),D.cu,C.etY],n),D.n,l,D.d,D.e,0,D.j),1)],n),D.n,l,D.d,D.e,0,l),D.h,l,l,C.aL7,l,l,l,l,C.b7E,l,l,l),1,l)],n),D.as,l,D.d,D.e,0,D.j),D.a1,l,l,new A.t(D.L,l,l,o,l,l,D.l),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.t(D.y,l,r,s,q,l,D.l),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dT,l,l,l),!1,l,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.S,l)},
gaq(){return this.d}}
B.GE.prototype={
P(){return"TipoGrifoPronto."+this.b}}
B.aCV.prototype={
P(){return"ImportanciaGrifoPronto."+this.b}}
B.bg.prototype={}
B.Jd.prototype={}
B.aD5.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.bZ:D.f,n=A.ad(d,D.ak,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.bZ.j(0.16):D.xL,k=A.q(999),j=A.q(999),i=A.q(999),h=A.ai(p?D.bZ.j(0.75):D.f.j(0.12),1),g=p?C.a3f:D.nO
g=A.an(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.x,q,q,A.ae(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.a_:A_.dS
u=p?D.bZ:D.f.j(0.18)
t=A.q(999)
s=n?D.a_:A_.dS
r=p?D.aE:D.a2
return A.b5(q,!0,q,A.b4(!1,D.H,!0,k,A.aG(!1,j,!0,A.v(q,A.G(A.a([g,D.iB,new A.bS(1,D.aq,w,q),A4.j4,A.i5(q,AL.b9r(r,A.v(q,q,D.h,q,q,new A.t(p?C.a__:D.f,q,q,q,q,q,D.ag),q,18,q,q,q,q,q,18),D.ax,s),D.h,q,D.ax,new A.t(u,q,q,t,q,q,D.l),v,q,24,C.fg6,q,Bz.Nz,q,42)],x.p),D.i,q,D.d,D.F,0,q),D.h,q,BF.oD,new A.t(q,q,h,i,q,q,D.l),q,q,q,q,C.b6h,q,q,q),q,!0,q,q,q,q,C.fgf,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.T),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.S,q)}}
B.aDJ.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.ba
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.K)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.G(A.a([C.bxu,A4.j4,A.a1(A.d("Grifo pronto ("+t+")",j,j,j,j,j,Aj.dM,j,j,j),1)],v),D.i,j,D.d,D.e,0,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ae(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.K)(w),++u){p=w[u]
r.push(B.b6f(B.c0s(p),B.agX(p)))}t=A.a([t,D.dL,s,D.z,A.cF(D.aG,r,D.aX,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ao(16,16)
q=i[o].a.b
n=new A.ao(999,999)
n=A.v(j,j,D.h,j,j,new A.t(B.agX(q),j,j,new A.aB(n,n,n,n),j,j,D.l),j,48,j,j,j,j,j,5)
q=A.a([B.b6f(B.c0s(q),B.agX(q)),B.b6f(B.e8i(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,Co.awW,j,j,j)
k=D.f.j(0.74)
t.push(A.aG(!1,new A.aB(r,r,r,r),!0,new A.B(D.md,A.G(A.a([n,D.U,new A.aN(1,D.O,A.w(A.a([new A.nY(D.aG,6,6,D.aX,q,j),D.dL,l,D.aa,A.d(m.d,j,j,j,j,j,new A.u(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.j),j)],v),D.n,j,D.d,D.e,0,j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.bu4(this,o),j,j,j,j,j,j,j))}return A.w(t,D.n,C.flj,D.d,D.e,0,D.j)}}
B.az6.prototype={
A(d){var w,v,u,t,s=this,r=null,q=E.b7C(s.c),p=D.k.K(s.e,15,20)
if(q===1)return new B.az4(s.d,p,r)
if(q===7)return new B.az5(s.d,p,r)
w=F.amQ.h(0,q)
if(w==null)return D.ba
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aT_(w,p,r)
break
case"Entenda":t=new B.akg(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.akg(w,p,r)
break
case"Exemplo":t=new B.aR1(w,p,r)
break
case"Termos":t=B.eqa("termos-piloto-cp-art"+v,w,p,S.lt,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aQ1(w,p,r)
break
case"Pegadinhas":t=B.eqa("pegadinhas-piloto-cp-art"+v,w,p,C.EN,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.ba
break}return new B.aQR(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aT_.prototype={
A(d){var w=this.c
return new B.aNT(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aNT.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ad(d,D.Y,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.k.K(k+j,18,i),g=D.k.K(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),H.li],x.W)
w=A.q(22)
v=A.ai(D.o.j(0.42),1)
u=A.cO(0,A.Im(90,!0,!1,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A5.ph:C.Nr
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.q(14)
o=x.p
s=A.G(A.a([A.v(m,A.an(X.mj,D.bV,m,m,m,l?23:21),D.h,m,m,new A.t(q,m,m,p,m,m,D.l),m,r,m,m,m,m,m,s),D.U,A.a1(A.d(n.f,m,m,m,m,m,C.wF,m,m,m),1)],o),D.i,m,D.d,D.e,0,m)
r=l?16:14
return A.v(m,new A.aL(D.Q,m,D.X,D.u,A.a([u,new A.B(t,A.w(A.a([s,new A.aa(m,r,m,m),G.jK(n.r,m,m,A.ae(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,G.jK(n.w,m,m,A.ae(m,m,K.kB,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.j),m)],o),m),D.a1,m,m,new A.t(m,m,v,w,m,new A.aZ(D.aJ,D.b2,D.P,i,m,m),D.l),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.akg.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new E.hs("Central",o.c,o.d,D.t,"",D.fX,D.t,p,D.t),new E.hs("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,"",Av.lu,D.t,p,D.t),new E.hs("Desmontando o artigo",o.x,o.y,w,"",D.jD,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new E.hs(r.a,r.b,r.c,D.t,"",p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new E.hs("Palavras do artigo","Sem juridiqu\xeas",y.j,n,"",S.lt,D.t,p,D.t))
return E.J4(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aR1.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return E.J4(s,this.d,"Exemplo",s,new B.PO(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new E.hs("Cena",p,r.as,D.t,"",D.dv,D.t,s,D.t),new E.hs("Como o artigo decide",r.c,r.d,D.t,"",D.cb,D.t,s,D.t),new E.hs("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,"",A1.im,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aU4.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.aiO(u,s.a,s.b,null))}return A.w(A.a([new B.aiH(r.w,r.e,r.f,r.r,null),D.J,new B.al8(p,null)],q),D.as,new A.z(r.y,x.O),D.d,D.e,0,D.j)},
gaq(){return this.f}}
B.aQ1.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fp_,D.J],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aOD(w[u],v,null),D.a8],s))
return A.w(r,D.as,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.j)}}
B.aOD.prototype={
A(d){var w=null,v=A.q(22),u=A.ai(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.v(w,A.w(A.a([A.d(t.a,w,w,w,w,w,C.axt,w,w,w),D.a8,new B.al8(A.a([B.epD(s,r.b,r.a),B.epD(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ae(w,w,K.kB,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.as,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)}}
B.aiH.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.li],x.W),t=A.q(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.q(14),p=x.p
return A.v(v,A.w(A.a([A.G(A.a([A.v(v,A.an(w.c,D.bV,v,v,v,23),D.h,v,v,new A.t(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wF,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UC,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awE,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(v,v,s,t,v,new A.aZ(D.aJ,D.b2,D.P,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.al8.prototype={
A(d){return A.d9(new B.cq0(this))}}
B.aiO.prototype={
A(d){var w=null,v=A.q(20),u=D.f.j(0.09)
u=A.ai(u,1)
return A.v(w,A.w(A.a([A.d(this.d,w,w,w,w,w,C.ax2,w,w,w),D.M,G.jK(this.e,w,w,A.ae(w,w,K.kB,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(H.li,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)},
gaq(){return this.d}}
B.aQR.prototype={
A(d){if(A.ad(d,D.ak,x.w).w.ax)return this.c
return A.fq(new B.cdQ(),this.c,D.ax,D.eJ,null,null,new A.aM(0,1,x.b),x.i)}}
B.az4.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aT1(u,v)
break
case"Entenda":w=new B.akh(u,v)
break
case"Explica\xe7\xe3o":w=new B.akh(u,v)
break
case"Exemplo":w=new B.aR3(u,v)
break
case"Termos":w=new B.aqR(u,v)
break
case"Diferen\xe7as":w=new B.aQ2(u,v)
break
case"Pegadinhas":w=new B.aVW(u,v)
break
default:w=D.ba
break}return new B.ak6(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.az5.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aT2(u,v)
break
case"Entenda":w=new B.aki(u,v)
break
case"Explica\xe7\xe3o":w=new B.aki(u,v)
break
case"Exemplo":w=new B.aR4(u,v)
break
case"Termos":w=new B.aqS(u,v)
break
case"Diferen\xe7as":w=new B.aQ3(u,v)
break
case"Pegadinhas":w=new B.aVX(u,v)
break
default:w=D.ba
break}return new B.ak6(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lH.prototype={}
B.aT2.prototype={
A(d){var w=D.c.gN(C.a6Y)
return new B.aiP(this.c,C.fjm,C.fef,w.c,w.d,"IDEIA CENTRAL",null)}}
B.aki.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a6Y[v]
r.push(new E.hs(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),"",t,D.t,t,D.t))}r.push(C.dzK)
return E.J4(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.aqS(s,t),t,t,"Extraterritorialidade")}}
B.aR4.prototype={
A(d){var w=null
return E.J4(w,this.c,"Exemplo",w,C.bBS,"C\xf3digo Penal",!1,7,C.csK,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.aqS.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.fp5,D.J,new B.U0(A.a([B.lF(D.bV,w,D.pp,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lF(D.c0,w,D.ka,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lF(D.cq,w,BA.P8,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lF(O.jo,w,D.v6,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lF(N.bF,w,AO.rr,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lF(W.ib,w,C.a3V,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lF(D.bV,w,C.brA,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lF(D.c0,w,C.brM,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.as,C.fkB,D.d,D.e,0,D.j)}}
B.aQ3.prototype={
A(d){var w=this.c
return A.w(A.a([C.aAC,D.J,B.Tk("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.c0,D.bV,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.Tk("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",N.bF,D.cq,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.Tk("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",O.jo,D.bV,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.Tk("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",D.cq,W.ib,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.as,C.fm1,D.d,D.e,0,D.j)}}
B.aVX.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.fp7,D.J,new B.U0(A.a([B.lF(O.jo,w,C.bs4,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lF(D.bV,w,C.brq,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lF(D.cq,w,D.cn,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lF(N.bF,w,C.a3G,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lF(W.ib,w,C.a3P,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lF(D.c0,w,D.v6,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.as,C.fgO,D.d,D.e,0,D.j)}}
B.aT1.prototype={
A(d){return new B.aiP(this.c,C.fe6,C.fdP,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.aiP.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,D.Y,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.k.K(m+l,18,k),i=D.k.K(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),H.li],x.W)
l=A.q(22)
k=A.ai(D.o.j(0.42),1)
w=A.cO(0,A.Im(90,!0,!1,o,p.e,!1,!1),o,0,0,0)
v=n?A5.ph:C.Nr
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.q(14)
q=x.p
u=A.G(A.a([A.v(o,A.an(X.mj,D.bV,o,o,o,n?23:21),D.h,o,o,new A.t(s,o,o,r,o,o,D.l),o,t,o,o,o,o,o,u),D.U,A.a1(A.d(p.w,o,o,o,o,o,C.wF,o,o,o),1)],q),D.i,o,D.d,D.e,0,o)
t=n?16:14
return A.v(o,new A.aL(D.Q,o,D.X,D.u,A.a([w,new A.B(v,A.w(A.a([u,new A.aa(o,t,o,o),G.jK(p.f,o,o,A.ae(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,G.jK(p.r,o,o,A.ae(o,o,K.kB,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.j),o)],q),o),D.a1,o,o,new A.t(o,o,k,l,o,new A.aZ(D.aJ,D.b2,D.P,m,o,o),D.l),o,o,p.d,o,o,o,o,o)}}
B.akh.prototype={
A(d){var w=null,v=this.c
return E.J4(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.css,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.aqR(v,w),w,w,"Anterioridade da lei")}}
B.aR3.prototype={
A(d){var w=null
return E.J4(w,this.c,"Exemplo",w,C.bBR,"C\xf3digo Penal",!1,1,C.cSD,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aVW.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.fp4,D.J,new B.U0(A.a([B.lF(O.jo,w,D.cn,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lF(D.bV,w,Ah.nS,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lF(D.cq,w,D.v6,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lF(N.bF,w,C.a3V,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.as,C.fgP,D.d,D.e,0,D.j)}}
B.aqR.prototype={
A(d){var w=this.c,v=x.p
return A.w(A.a([C.fp6,D.J,new B.U0(A.a([B.lF(D.bV,w,D.cb,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lF(D.c0,w,D.kO,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lF(D.cq,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lF(N.bF,w,C.brn,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lF(W.ib,w,D.ka,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lF(O.jo,w,D.cn,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.as,C.fkC,D.d,D.e,0,D.j)}}
B.aQ2.prototype={
A(d){var w="Anterioridade",v=this.c
return A.w(A.a([C.aAC,D.J,B.Tk("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.c0,D.bV,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.Tk("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",N.bF,D.cq,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.Tk("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bV,D.c0,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.Tk("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",W.ib,O.jo,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.as,C.fm2,D.d,D.e,0,D.j)}}
B.aOE.prototype={
A(d){var w=this,v=null,u=A.q(20),t=A.ai(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.ax2,v,v,v),r=A.d9(new B.c8U(w)),q=D.o.j(0.12),p=A.q(14),o=A.ai(D.o.j(0.38),1),n=x.p
return A.v(v,A.w(A.a([s,D.z,r,D.z,A.v(v,A.G(A.a([C.btG,A4.j4,A.a1(G.jK(w.z,v,v,A.ae(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v),D.h,v,v,new A.t(q,v,o,p,v,v,D.l),v,v,v,v,D.uF,v,v,v)],n),D.as,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(D.y,v,t,u,v,v,D.l),v,v,v,v,D.ac,v,v,v)}}
B.alG.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.q(16),r=A.ai(u.j(0.38),1)
return A.v(v,A.w(A.a([A.d(w.d,v,v,v,v,v,A.ae(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.dL,G.jK(w.e,v,v,A.ae(v,v,K.kB,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(t,v,r,s,v,v,D.l),v,v,v,v,D.b7,v,v,v)},
gaq(){return this.d}}
B.b3r.prototype={
A(d){var w=null
return A.v(D.v,C.est,D.h,w,w,new A.t(D.y,w,A.ai(D.f.j(0.16),1),w,w,w,D.ag),w,38,w,w,w,w,w,38)}}
B.My.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.li],x.W),t=A.q(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.q(14),p=x.p
return A.v(v,A.w(A.a([A.G(A.a([A.v(v,A.an(w.c,D.bV,v,v,v,23),D.h,v,v,new A.t(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wF,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UC,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awE,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(v,v,s,t,v,new A.aZ(D.aJ,D.b2,D.P,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.U0.prototype={
A(d){return A.d9(new B.cq6(this))}}
B.aNX.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.q(20),p=D.f.j(0.09)
p=A.ai(p,1)
w=s.e
v=w.j(0.16)
u=A.q(12)
t=x.p
return A.v(r,A.w(A.a([A.G(A.a([A.v(r,A.an(s.d,w,r,r,r,21),D.h,r,r,new A.t(v,r,r,u,r,r,D.l),r,38,r,r,r,r,r,38),BE.q0,A.a1(new A.B(F.nD,A.d(s.f,r,r,r,r,r,C.e2U,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r),BD.Im,G.jK(s.r,r,r,A.ae(r,r,K.kB,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.j),D.h,r,r,new A.t(H.li,r,p,q,r,r,D.l),r,r,r,r,D.ac,r,r,r)},
gaq(){return this.f}}
B.ak6.prototype={
A(d){if(A.ad(d,D.ak,x.w).w.ax)return this.c
return A.fq(new B.cdR(),this.c,D.ax,D.eJ,null,null,new A.aM(0,1,x.b),x.i)}}
B.a17.prototype={
P(){return"TipoResumoArtigo."+this.b}}
B.Sy.prototype={
J(){return new B.b1L(C.aza)}}
B.b1L.prototype={
ga_h(){var w=this.a.e,v=D.b.p(A.a4(w,"Art.",""))
return D.b.R(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=E.ewU(w.r,v,t,u,w.w,s)
p.e!==$&&A.aW()
p.e=r
n=r}w=x.p
v=A.a1(A.w(A.a([C.egI,D.cu,A.d(p.a.c+" \xb7 "+p.ga_h(),o,1,D.x,o,o,D.ho,o,o,o)],w),D.n,o,D.d,D.e,0,D.j),2)
u=D.f.j(0.06)
t=A.q(999)
s=A.ai(D.f.j(0.12),1)
t=A.G(A.a([new A.dQ(new B.dEi(d),"Voltar",o),v,new A.bS(1,D.aq,A.v(o,A.d(n.z,o,1,D.x,o,o,Cg.AO,o,o,o),D.h,o,o,new A.t(u,o,s,t,o,o,D.l),o,o,o,o,AH.fv,o,o,o),o)],w),D.i,o,D.d,D.e,0,o)
s=A.dp(A.G(A.a([p.age(C.aza,A1.im,"Conceitual","Conceito e partes",D.cF),D.N,p.age(C.ew5,D.mo,"Feynman","Explique simples",D.ar),D.N,p.age(C.ew6,V.EJ,"Cornell","Perguntas e notas",D.bl)],w),D.i,o,D.d,D.e,0,o),o,D.E,o,o,o,o,!1,D.a9)
v=A.ad(d,D.ak,x.w).w.ax?D.a_:D.jt
u=p.d
switch(u.a){case 0:q=new B.aZj(n,p.ga_h(),o)
break
case 1:q=new B.aZl(n,p.ga_h(),o)
break
case 2:q=new B.aZk(n,p.a.c,p.ga_h(),o)
break
default:q=o}return A.bE(o,D.L,A.cp(!0,A.w(A.a([new A.B(C.a21,t,o),new A.B(C.b6N,s,o),A.a1(new A.fe(new A.hR(q,new A.z(u,x.hy)),v,o,D.ax,D.hx,new B.dEj(),A.hW(),o),1)],w),D.i,o,D.d,D.e,0,D.j),D.W,!0),o,o,o)},
age(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.q(18),p=this.c
p.toString
p=A.ad(p,D.ak,x.w).w.ax?D.a_:A_.dS
w=r?h:H.li
v=A.q(18)
u=A.ai(r?h:D.f.j(0.1),1)
t=x.p
return A.b5(s,!0,s,A.aG(!1,q,!0,A.i5(s,A.G(A.a([A.an(e,D.f,s,s,s,20),D.N,A.w(A.a([A.d(f,s,s,s,s,s,C.ecU,s,s,s),D.aN,A.d(g,s,s,s,s,s,A.ae(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.j)],t),D.i,s,D.d,D.F,0,s),D.h,s,D.ax,new A.t(w,s,u,v,s,s,D.l),p,s,s,s,s,C.b68,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.dEh(this,d),s,s,s,s,s,s,s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s,D.S,s)}}
B.aZj.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.q(26),n=A.ai(D.cF.j(0.55),1),m=this.c,l=x.p
o=A.a([new E.r3(A.v(p,A.w(A.a([C.ej7,D.Z,A.d(m.a,p,p,p,p,p,C.e6b,p,p,p),D.ai,A.d(this.d,p,p,p,p,p,C.e9V,p,p,p),D.bx,A.d(m.b,p,p,p,p,p,C.e2Q,p,p,p),D.Z,A.d(m.c,p,p,p,p,p,A.ae(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.t(p,p,n,o,p,C.c3v,D.l),p,p,p,p,D.an,p,p,p),0,p),D.cS,C.fvk,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new E.r3(new B.aik(v,n[w],D.cF,p),w,p),D.Z],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fvl,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.K)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a2c(r.a,r.b,D.cF,p),D.Z],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fvn,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.K)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a2c(q.a,q.b,D.ar,p),D.Z],l))}D.c.v(o,m)}return A.bw(!0,p,o,p,C.ff5,C.a1p,p,p,D.C,!1)}}
B.aZl.prototype={
A(d){var w,v,u,t,s=null,r=A.q(8),q=A.ai(D.a0,1),p=x.p,o=A.G(A.a([A.v(s,C.enS,D.h,s,s,new A.t(D.bh,s,s,A.q(999),s,s,D.l),s,s,s,s,A8.kK,s,s,s),D.bK,A.d(this.d,s,s,s,s,s,H.ax0,s,s,s)],p),D.i,s,D.d,D.e,0,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e7t,s,s,s),l=A.q(18),k=A.ai(D.a0,1)
r=A.a([new E.r3(A.v(s,A.w(A.a([o,D.bx,m,D.J,A.v(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.e3z,s,s,s),D.h,s,s,new A.t(V.k0,s,k,l,s,s,D.l),s,s,s,s,D.ac,s,s,1/0),D.a8,A.d(n.c,s,s,s,s,s,C.e0T,s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(D.y,s,q,r,C.cVw,s,D.l),s,s,s,s,D.an,s,s,s),0,s),D.cS,C.fvm,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new E.r3(new B.aik(v,q[w],D.ar,s),w,s),D.Z],p))}r.push(D.z)
q=A.q(22)
o=A.ai(D.ar.j(0.45),1)
r.push(A.v(s,A.w(A.a([C.dOF,D.z,A.d(n.x,s,s,s,s,s,C.e3a,s,s,s),D.ai,A.d(n.y,s,s,s,s,s,A.ae(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(C.aYh,s,o,q,s,s,D.l),s,s,s,s,D.ee,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.cS,C.fvj,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.K)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a2c(t.a,t.b,D.ar,s),D.Z],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.v(s,C.emN,D.h,s,s,new A.t(F.xw,s,s,A.q(18),s,s,D.l),s,s,s,s,D.ac,s,s,s))
return A.bw(!0,s,r,s,C.fm3,C.a1p,s,s,D.C,!1)}}
B.aZk.prototype={
A(d){var w,v,u=this,t=null,s=A.bb(0,A.v(t,t,D.h,Cf.m6.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.v(t,C.eqI,D.h,t,t,new A.t(D.jZ,t,t,A.q(6),t,t,D.l),t,t,t,t,A8.kK,t,t,t),q=A.q(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.a1(A.w(A.a([A.v(t,A.d(p.a,t,t,t,t,t,C.e15,t,t,t),D.h,t,t,new A.t(D.cO,t,t,q,t,t,D.l),t,t,t,t,C.b7A,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e75,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.e5y,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1)
w=A.q(999)
v=A.ai(D.jZ,1)
q=A.G(A.a([q,D.U,A.v(D.v,A.d(D.b.p(A.a4(n,"Art.","")),t,1,t,t,t,C.e7b,t,t,t),D.h,t,t,new A.t(Au.jl,t,v,w,t,t,D.l),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t)
n=A.d9(new B.cLv(u))
w=A.q(14)
v=A.ai(D.a0,1)
return A.bw(!0,t,A.a([new E.r3(A.v(t,new A.aL(D.Q,t,D.X,D.u,A.a([s,new A.B(C.b9a,A.w(A.a([new A.bL(D.a2,t,t,r,t),D.J,q,D.cS,Ay.k6,D.a8,n,Ay.k6,D.J,A.v(t,A.w(A.a([C.ehJ,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.e2E,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),D.h,t,t,new A.t(V.k0,t,v,w,t,t,D.l),t,t,t,t,D.ac,t,t,t)],m),D.as,t,D.d,D.e,0,D.j),t)],m),t),D.h,t,t,C.aLL,t,t,C.fk0,t,t,t,t,1/0),0,t)],m),t,C.fdM,C.b5O,t,t,D.C,!1)}}
B.aTX.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.G(A.a([A.v(D.v,A.d(""+this.c,w,w,w,w,w,C.e3y,w,w,w),D.h,w,w,Au.tX,w,24,w,w,w,w,w,24),D.N,A.a1(A.d(v.a,w,w,w,w,w,C.edR,w,w,w),1)],u),D.n,w,D.d,D.e,0,w),s=A.d(v.b,w,w,w,w,w,C.e7F,w,w,w)
return A.v(w,this.e?A.G(A.a([A.a1(t,4),Ak.tf,A.a1(s,8)],u),D.n,w,D.d,D.e,0,w):A.w(A.a([t,D.dL,new A.B(C.b96,s,w)],u),D.n,w,D.d,D.e,0,D.j),D.h,w,w,BL.BR,w,w,w,w,D.cm,w,w,w)}}
B.Ng.prototype={
A(d){var w=null
return A.G(A.a([A.an(this.c,this.e,w,w,w,21),D.N,A.a1(A.d(this.d,w,w,w,w,w,C.e5L,w,w,w),1)],x.p),D.i,w,D.d,D.e,0,w)},
gaq(){return this.d}}
B.aik.prototype={
A(d){var w=null,v=A.q(20),u=A.ai(D.f.j(0.08),1),t=this.d,s=x.p
return A.v(w,A.G(A.a([A.v(D.v,A.d(""+this.c,w,w,w,w,w,D.h4,w,w,w),D.h,w,w,new A.t(this.e,w,w,w,w,w,D.ag),w,34,w,w,w,w,w,34),D.U,A.a1(A.w(A.a([A.d(t.a,w,w,w,w,w,BI.J0,w,w,w),D.ai,A.d(t.b,w,w,w,w,w,A.ae(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.j),1)],s),D.n,w,D.d,D.e,0,w),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ac,w,w,w)}}
B.a2c.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.q(18),s=A.ai(v.j(0.32),1)
return A.v(w,A.w(A.a([A.d(this.c,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ai,A.d(this.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(u,w,s,t,w,w,D.l),w,w,w,w,D.ac,w,w,1/0)},
gaq(){return this.c}}
B.kF.prototype={
aSO(d,e,f){var w=this,v=e==null?w.d:e
return new B.kF(w.a,w.b,w.c,v,w.e,w.f,d,f)},
c2T(d,e){return this.aSO(d,null,e)},
M2(){var w,v=this,u=v.d,t=C.Rx.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a7(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.awr.prototype={
P(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.aew.prototype={}
B.Py.prototype={
J(){return new B.al_(new A.cq(D.b_,$.aA()))}}
B.al_.prototype={
gaf9(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.en(w.r,D.dG,D.cv),$.aA())}return v},
gaC3(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJX(){var w,v=this.r
if(v===$){w=A.I(this.a.c.w,x.N)
this.r=w
v=w}return v},
m(){var w=this.gaf9(),v=$.aA()
w.a4$=v
w.X$=0
w=this.e
w.a4$=v
w.X$=0
this.a_()},
a2X(d){var w,v,u,t,s=this,r=A.I(s.gJX(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.p(w[u])
if(t.length!==0&&!D.c.aO(r,new B.cpB(t)))r.push(t)}s.l(new B.cpC(s,r))
s.e.cn(0,D.bO)},
gaD7(){var w=this,v=w.a.c,u=w.gaC3()
return v.aSO(D.b.p(w.gaf9().a.a),u,w.gJX())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ad(a2,D.Y,e).w.a.a,a0=d<430?d*0.94:430,a1=C.mI.h(0,g.gaC3())
if(a1==null)a1=C.Ma
w=x.p
v=A.G(A.a([A.v(f,C.buJ,D.h,f,f,new A.t(a1.j(0.9),f,f,A.q(13),f,f,D.l),f,42,f,f,f,f,f,42),D.U,C.baE,A.be(f,f,f,f,D.hC,f,f,new B.cpG(a2),f,f,f,"Fechar",f)],w),D.i,f,D.d,D.e,0,f)
u=A.q(16)
t=A.ai(D.f.j(0.14),1)
s=D.b.p(g.a.c.e)
u=A.v(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.e52,f,f,f),D.h,f,f,new A.t(a1,f,t,u,f,f,D.l),f,f,f,f,D.b7,f,f,f)
t=A.a([],w)
for(s=C.mI.gc3(C.mI),s=s.gT(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.av(m,n===p?3:1,D.B,-1)
m=l===p?C.bwu:f
t.push(new A.B(Cj.a0E,A.aG(!1,f,!0,A.v(f,m,D.h,f,f,new A.t(o,f,new A.br(k,k,k,k),f,f,f,D.ag),f,40,f,f,f,f,f,40),D.bb,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cpH(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aR,C.eoH,D.Z,A.G(t,D.i,f,D.d,D.e,0,f),D.cS,C.ayL,D.Z,A.d3(f,D.t,!0,f,!0,D.u,f,A.d5(),g.gaf9(),f,f,f,f,f,2,A.eq(f,new A.ce(4,A.q(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.ce(4,A.q(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fcv,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,C.dZk,f,f,f,f),D.cS,C.ehu,D.Z],w)
if(g.gJX().length!==0){t=A.a([],w)
for(s=g.gJX(),r=s.length,j=0;j<s.length;s.length===r||(0,A.K)(s),++j){i=s[j]
t.push(new B.aD1(A.d(i,f,f,f,f,f,f,f,f,f),new B.cpI(g,i),f))}D.c.v(u,A.a([A.cF(D.aG,t,D.aX,f,8,8),D.z],w))}u.push(A.G(A.a([A.a1(A.d3(f,D.t,!1,f,!0,D.u,f,A.d5(),g.e,f,f,f,f,f,2,A.eq(f,new A.ce(4,A.q(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,f,!0,new A.ce(4,A.q(16),new A.av(D.f.j(0.14),1,D.B,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bzb,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fhB,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbEJ(),f,!1,f,f,!1,f,!0,f,D.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ah,f,D.b1,f,D.AD,f,f),1),D.ae,Ci.Bs(Ck.ES,C.fex,new B.cpJ(g),"Adicionar tag",f)],w),D.i,f,D.d,D.e,0,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cwl[j]
if(!D.c.aO(g.gJX(),new B.cpK(h)))t.push(BN.I2(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cpL(g,h),f,f,f))}u.push(A.cF(D.aG,t,D.aX,f,8,8))
u=A.a1(A.bw(!0,f,u,f,f,B8.Nw,f,f,D.C,!1),1)
e=A.ad(a2,D.fp,e).w
t=D.f.j(0.1)
return new A.bL(D.aE,f,f,A.b4(!1,D.H,!0,C.aI7,new A.aa(a0,1/0,A.cp(!0,A.w(A.a([new A.B(C.b88,v,f),u,A.v(f,A.G(A.a([new A.bS(1,D.aq,new A.cN(D.aU,D.a2,D.h,A.n8(Cl.EU,C.fcs,C.ejP,new B.cpM(g,a2),A.hE(f,f,f,f,f,f,f,f,f,f,f,D.cZ,f,f,f,f,f,D.f5,f,f,f,f,f,f,f,f)),f),f),D.bK,new A.bS(1,D.aq,new A.cN(D.aU,D.v,D.h,A.du(Cn.Vv,f,f,f,new B.cpN(a2),f,A.hE(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.f5,f,f,f,f,f,f,f,f)),f),f),D.N,new A.bS(1,D.aq,new A.cN(D.aU,D.aE,D.h,A0.de(Bk.nU,C.ffq,BS.Jr,new B.cpO(g,a2),f),f),f)],w),D.i,f,D.d,D.e,0,f),D.h,f,f,new A.t(f,f,new A.br(new A.av(t,1,D.B,-1),D.A,D.A,D.A),f,f,f,D.l),f,f,f,f,new A.P(16,12,16,14+e.f.d),f,f,f)],w),D.i,f,D.d,D.e,0,D.j),D.W,!0),f),D.a1,D.L,24,C.fkE,f,f,f,f,D.T),f)}}
B.Fi.prototype={}
B.aEN.prototype={}
B.agN.prototype={
J(){return new B.ar1(A.a([],x.fR),V.adp,C.cB9)}}
B.ar1.prototype={
ag8(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.ch(null,v))
return w[d]},
aI(d){var w=this
w.aT(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
m(){var w=this.Q
if(w!=null)w.V(0)
this.a_()},
aK7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ag8(s)
r=$.aO.b_$.x.h(0,r)
q=v.a(r==null?i:r.gaD())
if(q==null||q.fy==null)continue
r=A.e2(q.bW(0,i),D.G)
p=q.fy
if(p==null)p=A.ay(A.aX("RenderBox was not laid out: "+A.aC(q).q(0)+"#"+A.dG(q)))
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
if(h.a===0)D.c.v(r,A.a([A.bD(i,i,i,i,i,i,i,i,i,C.UA,j.a.d),C.awh],v))
v=j.e[h.a]
p=j.a.r
l=A.a3(p).i("X<1>")
p=A.I(new A.X(p,new B.dKo(h),l),l.i("M.E"))
D.c.v(r,B.eeH(v.a,D.bV,p))
w=A.bD(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a0(x.in).w
r=j.c
r.toString
r=A.bO(r,D.bq)
r=r==null?i:r.gbV()
k=A.lD(i,D.c6,i,i,i,w,D.ah,v,i,r==null?D.aM:r,D.bE)
k.Fr(u.gO(0).a)
return new A.aXF(D.m.K(k.fJ(u.fs(d)).a-m,0,n.length),h.a)},
aP6(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.cBa
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.dKp()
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
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.p(D.b.Z(m,l,k)).length!==0)r.push(new A.anL([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bNA(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aP6(),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u].a
s.push(new B.kF(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bFL(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
blO(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aK7(d.gbF(d))
if(w==null)return
v.l(new B.dKe(v,d,w))},
blQ(d){var w,v,u,t=this
if(d.gcq()!==t.x)return
w=t.y
v=w!=null&&d.gbF(d).an(0,w).gdw()>10
u=t.aK7(d.gbF(d))
if(u==null&&!v)return
t.l(new B.dKf(t,v,u))},
blS(d){var w,v,u,t=this
if(d.gcq()!==t.x)return
w=t.aP6()
v=t.z
t.l(t.gaHB())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
blM(d){if(d.gcq()!==this.x)return
this.l(this.gaHB())},
a2M(d,e){return this.bE4(d,e)},
bE4(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a2M=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.ag8(e)
r=$.aO.b_$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dKh(t,d,e))
s=t.Q
if(s!=null)s.V(0)
t.Q=A.cD(D.qT,new B.dKi(t))
s=t.c.qm(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.tJ(r,0.18,D.iz,D.ax,s===!0?D.a_:D.eu),$async$a2M)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a2M,v)},
axV(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.aa(u,36,B2.fZ(!0,u,u,new B.dKc(t,this,d),d.length,u,u,D.h6,u,D.a9,new B.dKd(),!1),C.ff0)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=R.Vw(a1,a4),a9=new B.dKu(a8,A.ae(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bNA()
a0=x.p
u=A.a([],a0)
if(B.euV(a1)){t=D.bU.j(0.2)
s=A.q(999)
if(B.euV(a1)){r=A.V("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.v(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.ecI,d,d,d),D.h,d,d,new A.t(t,d,d,s,d,d,D.l),d,d,d,d,A8.kK,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
else l=a8[w].b===V.az9?D.o.j(0.3):D.K
p=!p||w===e.as?3:2
k=e.ag8(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.P(q,r,0,0),A.i5(d,new A.hR(e.bG5(b0,w,j.a,j.b,s,a9.$1(w),new A.eh(new B.dKt(e,a9,w,a2,a8,a5,v),d)),k),D.h,d,D.ce,new A.t(n,d,new A.br(D.A,D.A,D.A,new A.av(l,p,D.B,-1)),new A.aB(m,m,m,m),d,d,D.l),D.f3,d,d,o,d,D.nJ,d,d),t))}i=A.w(u,D.n,d,D.d,D.e,0,D.j)
h=E.exg(a1,a4)
g=h.length===0?i:A.w(A.a([e.axV(h),D.bx,i],a0),D.n,d,D.d,D.e,0,D.j)
u=e.a.w
if(!u)return g
f=A.b5(d,d,d,A.qa(D.ij,i,C.feg,e.gblL(),e.gblN(),d,e.gblP(),d,d,e.gblR()),!1,d,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.S,d)
if(h.length===0)return f
return A.w(A.a([e.axV(h),D.bx,f],a0),D.n,d,D.d,D.e,0,D.j)},
bG5(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.d9(new B.dKn(w,this,f,h,i,e,j))}}
B.aaI.prototype={
A(d){var w=null,v=this.d
return new A.aa(v,v,A.cH(w,w,w,new B.aW2(this.c,this.e,w),D.aA),w)}}
B.aW2.prototype={
aj(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.mq(0,q,q)
w=$.as()
v=A.aE()
v.r=this.c.gB(0)
v.b=D.aC
v.c=2
v.d=D.b8
v.e=D.c8
u=new B.cF1(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.aX(AP.t_,w[s],v)
break
case"volume":w=new A.bs(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.ci(11,5))
w.I(new A.b2(6,9))
w.I(new A.b2(2,9))
w.I(new A.b2(2,15))
w.I(new A.b2(6,15))
w.I(new A.b2(11,19))
w.I(new A.dw())
d.b7(w,v)
d.dJ(C.dMd,-1.1,2.2,!1,v)
d.dJ(C.dMc,-1.1,2.2,!1,v)
break
case"nota":w=new A.bs(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.ci(16,3))
w.I(new A.b2(5,3))
w.I(new A.eF(3,3,3,5))
w.I(new A.b2(3,19))
w.I(new A.eF(3,21,5,21))
w.I(new A.b2(19,21))
w.I(new A.b2(21,19))
w.I(new A.b2(21,8))
w.I(new A.dw())
w.I(new A.ci(15,3))
w.I(new A.b2(15,8))
w.I(new A.b2(21,8))
d.b7(w,v)
break
case"pena":w=new A.bs(w.r,D.a7,r,r,A.a([],x.v))
w.I(new A.ci(20.24,12.24))
w.aRy(C.djt,!1,BR.HI)
w.I(new A.b2(5,10.5))
w.I(new A.b2(5,19))
w.I(new A.b2(13.5,19))
w.I(new A.dw())
w.I(new A.ci(16,8))
w.I(new A.b2(2,22))
w.I(new A.ci(17.5,15))
w.I(new A.b2(9,15))
d.b7(w,v)
break}},
bm(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.QC.prototype={
gnV(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.AD.prototype={
gnV(){return D.c.aO(this.b,new B.bbN())},
gaq(){return this.a}}
B.S1.prototype={
J(){return new B.apD(A.QA(0,1))}}
B.apD.prototype={
a2(){this.a7()
this.a_s()},
m(){this.d.m()
this.a_()},
a_s(){return this.bmh()},
bmh(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_s=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.d0u(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$a_s)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a2(l)
o=A.ak(l)
m.a=C.lV
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.d0v(m,r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_s,v)},
aH0(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ad(w,D.ak,x.w).w.ax?D.a_:D.eJ
this.d.zO(d,D.ax,w)},
bL3(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cG()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+I.fX(v)
r=this.a
q=r.c
w.kH(A.a([A2.p1(p,p,p,D.o,Ad.fi,p,p,!1,p,p,D.co,"aula-artigo:"+u+":"+v+":"+(t+1),!1,!0,p,p,I.fX(r.e),"Aula do artigo, "+q,D.em,s,D.el,p,o)],x.I))},
btt(){var w=null,v=new B.d0w()
return A.bw(!0,w,A.a([v.$1(28),D.a8,v.$1(180),D.a8,v.$1(120)],x.p),w,C.fmr,Ag.r0,w,w,D.C,!1)},
bL2(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cG()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+I.fX(v)
q=this.a
t=q.c
w.kH(A.a([A2.p1(s,s,s,D.o,Ad.fi,s,s,!1,s,s,D.co,"aula-artigo:"+u+":"+v,!1,!0,s,s,I.fX(q.e),"Aula do artigo, "+t,D.em,r,D.el,s,p)],x.I))},
bLc(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.AP,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.e9G,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.J,new A.bL(D.a2,q,q,A0.de(AB.kQ,C.fcJ,C.elk,r.gbL1(),A.c1(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.q(20)
u=r.c
u.toString
t=x.w
u=A.ad(u,D.Y,t).w
s=r.c
s.toString
t=D.m.K(D.k.a6(u.a.a*A.ad(s,D.fc,t).w.b),720,1600)
D.c.v(m,A.a([D.J,A.dR(v,new Ax.jm(1.6,new A.oo(w,D.b3,D.v,t,D.b5,k?"Imagem da aula do "+I.fX(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.q(16)
w=A.ai(D.a0,1)
D.c.v(m,A.a([D.J,A.v(q,G.jK(l,q,q,C.e5I,q),D.h,q,q,new A.t(D.y,q,w,k,q,q,D.l),q,q,q,q,D.ac,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.J,G.jK(l,q,q,C.ed1,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aR,new A.bL(D.a2,q,q,A0.de(AB.kQ,new A.z("aula-artigo-ouvir-"+p,o),C.eff,new B.d0x(r,d),A.c1(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bw(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),Ag.r0,D.h6,q,D.C,!1)},
bQV(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.q(999)
p=A.dR(p,A.fL(D.y,s,s,s,6,d===0?0:(r+1)/d,AE.WN),D.a1,s)
w=A.a1(A.f7(C.eke,C.fht,r===0?s:new B.d0y(t),s),1)
v=A.c1(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.d0z(t):new B.d0A(t)
u=x.p
return A.cp(!0,new A.B(Ae.Ne,A.w(A.a([p,D.z,A.G(A.a([w,D.U,A.a1(A.cE(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.fgd,r,v),1)],u),D.i,s,D.d,D.e,0,s)],u),D.i,s,D.d,D.F,0,D.j),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+I.fX(t.a.e)
v=L.dT(d)?64:s
u=L.dT(d)?A.fc(s,new B.d0C(d)):s
v=A.eX(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.x,s,s,C.e1W,s,s,s),s)
if(t.f)u=t.btt()
else u=!q||!r.gnV()?A.aQ(new A.B(D.mg,A.w(A.a([C.bx2,D.J,A.d("Aula do "+I.fX(t.a.e)+" em preparo",s,s,s,s,s,C.e4h,D.I,s,s),D.Z,C.eoz],x.p),D.i,s,D.d,D.F,0,D.j),s),s,C.fj2,s):A.Zq(D.u,t.d,new B.d0D(t,r,p),p,C.fc0,new B.d0E(t),D.a9)
return A.bE(v,D.L,u,!t.f&&q&&r.gnV()?t.bQV(p):s,s,s)}}
B.J6.prototype={}
B.SD.prototype={
J(){return new B.b1V()},
gaq(){return this.d}}
B.b1V.prototype={
A(d){var w=null,v=L.dT(d)?64:w,u=L.dT(d)?A.fc(w,new B.dJk(d)):w,t=A.d(this.a.d,w,1,D.x,w,w,w,w,w,w),s=x.p
t=A.eX(A.a([A.be(w,w,w,w,C8.Pp,w,w,new B.dJl(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.bE(t,D.L,A.aQ(new A.b8(C9.XA,A.bw(!0,w,A.a([new T.ZL(u,v,w),new A.B(D.ac,A.d(v,w,w,w,w,w,B6.fF,w,w,w),w)],s),w,w,w,w,w,D.C,!1),w),w,w,w),w,w,w)}}
B.axH.prototype={
A(d){var w=this.c,v=w?"Remover dos favoritos":"Favoritar"
return new B.abq(w,this.d,26,D.dd,this.r,v,null)}}
B.axJ.prototype={
A(d){var w=this
return new B.a7g(w.c,w.d,24,w.f,w.r,null)}}
B.a0E.prototype={
A(d){return new A.cR("Jurisprudencia",A.eet(),new B.bWb(this),null)}}
B.a0I.prototype={
A(d){return new A.cR("Praticar o artigo",B.fbI(),new B.bXo(this),null)}}
B.LX.prototype={
A(d){return new A.cR("Praticar o artigo",B.fc7(),new B.bXp(this),null)}}
B.C3.prototype={
gaq(){return this.b}}
B.MA.prototype={
J(){return new B.aO_(null,null)}}
B.aO_.prototype={
ga5M(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,BQ.dh,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(A.ad(w,D.ak,x.w).w.ax){w=u.ga5M()
w.aS(0)
w.sB(0,0.5)}else{w=u.ga5M()
v=w.r
if(!(v!=null&&v.a!=null))w.uU(0,!0)}},
m(){this.ga5M().m()
this.b95()},
A(d){var w=null,v=x.b,u=A.ds(D.dC,this.ga5M(),w)
return A.aQ(new A.B(Bx.k8,A.w(A.a([A.ly(D.v,A.v(w,C.bzX,D.h,w,w,new A.t(D.o.j(0.14),w,w,A.q(26),w,w,D.l),w,92,w,w,w,w,w,92),w,new A.aY(u,new A.aM(0.92,1.08,v),v.i("aY<bt.T>"))),D.cS,C.et1,D.M,C.eft,D.bx,C.dV_],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)}}
B.LS.prototype={
J(){var w=A.a([],x.f7)
return new B.aqq(new B.C0(w),C.adI,new A.cq(D.b_,$.aA()),A.J(x.S,x.c4),B.elJ(268435456))},
gaq(){return this.c}}
B.aqq.prototype={
gtb(){var w,v=this,u=v.fr
if(u===$){w=new B.aFK(v.d,D.dr,!1,null,new B.xl(0,null,P.rD,x.jp),C.QN,A.ar(x.S),new A.bK(new A.b0($.bd,x.D),x.h),A.a([],x.f7))
w.aKO()
v.fr!==$&&A.aW()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.gtb().ai(0,v.gaye())
w=v.P_()
v.ay!==$&&A.bR()
v.ay=w
w.b6(new B.duM(v),x.H)},
P_(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$P_=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=A.bi()
n=D.b.R(A.lk(t.a.d),"http")?$.At().MG(A.lk(t.a.d)).jT(0,D.p9,new B.du1()).bT(new B.du2()):A.dl(null,x.jv)
w=3
return A.b(o,$async$P_)
case 3:m=e
w=4
return A.b(n,$async$P_)
case 4:l=e
if(t.c==null){w=1
break}s=t.a.d
r=m.a
q=J.Q(r)
p=A.ej(q.h(r,"pdf_pagina_"+s))
if(p==null)p=1
t.ch=l
s=A.ej(q.h(r,"pdf_marcador_"+t.a.d))
t.w=s==null?0:s
t.x=p
s=p>1
t.y=s
if(s)t.Q=new A.bK(new A.b0($.bd,x.g5),x.jV)
case 1:return A.k(u,v)}})
return A.l($async$P_,v)},
m(){var w,v,u=this,t=u.gtb(),s=t.k2
D.c.H(s,u.gaye())
t.ax=!0
w=t.fy
if(w!=null)w.V(0)
D.c.a9(s)
t.aLc(!1)
t=u.fx
t.a4$=$.aA()
t.X$=0
t=u.go
t.y=!0
t.eY()
if(u.dx)T.agg(U.avs)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cX(0,!1)
u.a_()},
bxv(){return},
bg0(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.hh(D.ig,new B.dtQ(w,v),x.H)},
a01(d){return this.bmC(d)},
bmC(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$a01=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.aao(),$async$a01)
case 6:r=f
q=A.a([],x.bR)
p=new B.dtZ(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.du_(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.du0(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a01,v)},
bhd(){if(this.c!=null)this.l(new B.dtS())},
a_9(){var w=0,v=A.m(x.H),u=this,t
var $async$a_9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.dtR(u,t))
w=2
return A.b(T.agg(t?U.dXH:U.avs),$async$a_9)
case 2:return A.k(null,v)}})
return A.l($async$a_9,v)},
bVA(d){return this.fy.bl(0,d,new B.dui(this,d))},
Dl(d){return this.bQl(d)},
bQl(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$Dl=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.duq(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cX(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.vb(t.x),$async$Dl)
case 6:w=4
break
case 5:w=8
return A.b(A.bi(),$async$Dl)
case 8:w=7
return A.b(f.aN("Int","pdf_pagina_"+t.a.d,t.f),$async$Dl)
case 7:t.x=t.f
case 4:case 1:return A.k(u,v)}})
return A.l($async$Dl,v)},
gaJm(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bFd(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fpd
w=d?D.a9:D.C
v=A.a([p.gtb().gce2()],x.i5)
u=d?Aa.dn2:Aa.dn3
t=new B.bCS(D.L,new B.aIQ(w,12,12),u,4096,C.aWu,Bi.a_R,0.000008,new B.duc(p),new B.dud(p),new B.due(p),new B.duf(),1,80,268435456,p.go,0.35,0.35,new B.dug(),new B.duh(p),v,C.duW,C.dv0)
s=p.ch
if(s==null)s=A.lk(p.a.d)
if(D.b.R(s,"file://")){w=A.di(s,0,o).G0()
v=p.CW
u=p.gaJm()
r=A.fM(D.kV,x.X)
return new B.ZD(new B.aFB(w,o,!0,!0,!0,new B.EW(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.di(s,0,o)
v=p.CW
u=p.gaJm()
r=v===0
q=B.f2e(w,o,!1)
return new B.ZD(new B.aFC(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Tu(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Tu=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aA()
q=new A.cq(new A.en(""+s,D.dG,D.cv),r)
s=u.c
s.toString
w=2
return A.b(A.ll(null,null,!0,null,new B.du6(u,q),s,null,!0,x.S),$async$Tu)
case 2:t=e
q.a4$=r
q.X$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.vb(t),$async$Tu)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Tu,v)},
gblY(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bLm(){var w,v=this,u=null,t=v.gblY(),s=v.cy
if(s==null)s=0
w=x.S
w=Q.e9j(!1,new B.dun(v),C.caC,A.dX([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dlP:A.jR(!0,u,u,new B.duo(v,t),s,u,u,u,u,u,u,D.C)}else s=A.jR(!0,u,u,new B.dup(v),v.r,u,u,u,C.b7w,u,u,D.C)
return A.v(u,A.w(A.a([new A.B(Bl.a14,w,u),A.a1(s,1)],x.p),D.i,u,D.d,D.e,0,D.j),D.h,D.nf,u,u,u,u,C.fhK,u,u,u,u,300)},
bji(){var w,v,u=this,t=null,s=u.gtb(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.a1(A.d3(t,D.t,!0,t,!0,D.u,t,A.d5(),u.fx,t,t,t,t,t,2,C.bCz,D.E,!0,t,t,!0,t,!1,t,D.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dtU(u),t,new B.dtV(u),t,!1,t,t,!1,t,!0,t,D.an,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ah,t,D.b1,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.be(t,t,t,t,Bo.a4m,t,t,q?t:new B.dtW(u),t,t,t,"Resultado anterior",t)
return A.v(t,A.G(A.a([w,D.N,s,v,A.be(t,t,t,t,C.btc,t,t,q?t:new B.dtX(u),t,t,t,"Pr\xf3ximo resultado",t),A.be(t,t,t,t,D.hC,t,t,new B.dtY(u),t,t,t,"Fechar busca",t)],x.p),D.i,t,D.d,D.e,0,t),D.h,D.nf,t,t,t,t,C.fiN,t,C.b7z,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ad(d,D.Y,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=L.dT(d)?64:l
v=L.dT(d)?A.fc(l,new B.duv(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.aa(28,40,new Ar.t8(r,s==null?Ar.Ap("detalhe",r):s,4,l),l),D.ae],u))}t.push(A.a1(A.d(m.a.c,l,1,D.x,l,l,l,l,l,l),1))
t=A.G(t,D.i,l,D.d,D.e,0,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.be(l,l,l,l,C.bzc,l,C.fiX,new B.duw(m),l,l,l,s,l))}u.push(A.be(l,l,l,l,D.kP,l,C.ffH,new B.dux(m),l,l,l,"Buscar no livro",l))
u.push(A.be(l,l,l,l,C.a4D,l,l,new B.duD(m),l,l,l,k,l))
u.push(A.be(l,l,l,l,C.a5_,l,l,new B.duE(m),l,l,l,j,l))
if(g){s=x.y
u.push(Q.e9j(!1,new B.duF(m),C.chU,A.dX([m.e],s),!0,l,s))}u.push(A.be(l,l,l,l,C.bAs,l,C.fjz,m.gaxX(),l,l,l,"Tela cheia",l))
u.push(D.U)
w=A.eX(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.bji())
t=A.a([],v)
if(e)t.push(m.bLm())
s=g&&!m.dx?860:1/0
t.push(A.a1(A.aQ(new A.b8(new A.aF(0,s,0,1/0),m.bFd(f),l),l,l,l),1))
u.push(A.a1(A.G(t,D.i,l,D.d,D.e,0,l),1))
u=A.a([A.w(u,D.i,l,D.d,D.e,0,D.j)],v)
if(m.dx)u.push(A.bb(l,A7.yt(l,C.btl,C.fl4,m.gaxX(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.bb(0,A.aQ(A7.yt(l,C.a51,l,s<=1?l:new B.duG(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.bb(0,A.aQ(A7.yt(l,D.kR,l,r>0&&s>=r?l:new B.duH(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.evL(m.x,m.r)){t=A.ai(D.f.j(0.15),1)
s=A.q(24)
u.push(A.bb(104,A.aQ(new A.b8(As.tU,A.v(l,A.w(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,Aj.dM,l,l,l),D.aa,C.euA,D.z,A.G(A.a([A.a1(A.f7(C.em6,l,new B.duI(m),l),1),D.ae,A.a1(A.cE(Bt.B9,l,new B.duJ(m),l),1)],v),D.i,l,D.d,D.e,0,l)],v),D.n,l,D.d,D.F,0,D.j),D.h,l,l,new A.t(D.nf,l,t,s,C.abQ,l,D.l),l,l,l,l,Ab.a1h,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ai(D.f.j(0.15),1)
s=A.q(28)
r=m.r
q=r>0
p=A.a1(new Bq.a72(q?m.f/r:0,D.o,l),1)
o=m.f
n=""+o
r=A.G(A.a([p,D.ae,A.d(q?"P\xe1gina "+n+" de "+r+", "+D.k.a6(o*100/r)+"%":"P\xe1gina "+n,l,l,l,l,l,B_.mT,l,l,l)],v),D.i,l,D.d,D.e,0,l)
q=m.f
p=A.be(l,l,l,l,C.a51,l,l,q<=1?l:new B.duK(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
o=A.a([p,new B.axJ(q,new B.duy(m),D.o,o,l)],v)
q=m.w
if(q>0&&q!==m.f)o.push(A.be(l,l,l,l,C.btW,l,l,new B.duz(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
o.push(A.be(l,l,l,l,C.buK,l,l,m.gbVz(),l,l,l,"Ir para p\xe1gina",l))
o.push(A.be(l,l,l,l,C.a4D,l,l,new B.duA(m),l,l,l,k,l))
o.push(A.be(l,l,l,l,C.a5_,l,l,new B.duB(m),l,l,l,j,l))
q=m.r
o.push(A.be(l,l,l,l,D.kR,l,l,q>0&&m.f>=q?l:new B.duC(m),l,l,l,h,l))
u.push(A.bb(12,A.aQ(new A.b8(As.tU,A.v(l,A.w(A.a([new A.B(C.b9u,r,l),A.G(o,D.i,l,D.zH,D.e,0,l)],v),D.i,l,D.d,D.F,0,D.j),D.h,l,l,new A.t(D.nf,l,t,s,C.abQ,l,D.l),l,l,l,l,Aa.a2_,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.bE(w,l,new A.aL(D.Q,l,D.X,D.u,u,l),l,l,l)}}
B.L5.prototype={
J(){var w=null,v=x.N,u=$.b8e(),t=$.aA(),s=x.C
return new B.apx(A.ar(v),A.ar(v),C.lz,C.lz,new Aw.Xz(u),new A.cq(D.b_,t),A.jF(!0,w,!0,!0,w,w,!1),new A.ch(w,s),C.QG,new A.dz(!1,t),A.iD(0,!0,w,w),new A.ch(w,s),C.cB8)}}
B.apx.prototype={
gcu(){var w=this.d
return w===$?this.d=this.a.d:w},
gQ_(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.d0(w)
v=t.kc(w,new B.cVt(this))
u=t.kc(w,new B.cVu())
return v>=0&&u>=0&&v>u},
gIz(){var w=this.a.c,v=this.gQ_()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcu().a},
gR0(){return"pilula-artigo:"+this.a.c.r+":"+this.gcu().a},
aNt(){var w,v=this,u=$.cG(),t=u.gf_(),s=!1
if(!v.gmF())if(t!=null){w=t.a
w=w===v.gIz()||w===v.gR0()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aXw()
else{u.arz(v.p3)
v.p3=null}},
ayj(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aNt()
w=$.cG()
v=w.gf_()
if(v==null||v.a!==o.gIz()){if(o.p1!==-1)o.l(new B.cVa(o))
return}u=w.at
t=u==null?null:D.m.af(u.a,1000)
if(t==null)t=0
s=t>0?D.m.af(w.as.a,1000)/t:0
u=o.gcu()
r=D.m.af(w.as.a,1000)
q=o.R8
p=B.f8p(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cVb(o,p))
if(w.r&&o.w==="Artigo")$.aO.p1$.push(new B.cVc(o))},
a_X(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a_X=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)A:switch(w){case 0:a2=r.R8.length
if(a2!==0){w=1
break}t=4
a2=r.a.c
h=a2.r
g=A.V("_.*$",!0,!1,!1,!1)
f=x.N
e=A.dX([h.toLowerCase(),a2.d.toLowerCase(),a2.e.toLowerCase(),A.a4(h.toLowerCase(),g,"")],f)
e.H(0,"")
q=e
g=r.gcu()
h=A.V("^Art\\.?\\s*",!1,!1,!1,!1)
p=D.b.p(A.a4(g.a,h,""))
a2=r.gcu()
d=A.dX([a2.a,p,A.a4(p,".",""),"Art. "+A.n(p),"Art."+A.n(p),A.n(p)+"\xba"],f)
d.H(0,"")
o=d
a2=$.b3().b
a2===$&&A.e()
a2=a2.a1("narracoes_artigos").av(0,"word_timings, artigo_numero, tabela_nome")
h=q
h=A.I(h,A.N(h).c)
a2=a2.hy("tabela_nome",h)
h=o
h=A.I(h,A.N(h).c)
w=7
return A.b(a2.hy("artigo_numero",h).c4(8),$async$a_X)
case 7:n=a5
m=new B.cVh()
for(a2=J.af(n),h=x.f;a2.t();){l=a2.gC(a2)
if(!h.b(l))continue
g=J.r(l,"artigo_numero")
g=m.$1(A.n(g==null?"":g))
a0=r.d
if(a0===$)a0=r.d=r.a.d
if(!J.E(g,m.$1(a0.a)))continue
k=J.r(l,"word_timings")
if(x.j.b(k)&&J.c_(k)){j=A.a([],x.gC)
for(a2=J.af(k);a2.t();){i=a2.gC(a2)
if(h.b(i)){g=A.c7(J.r(i,"start"))
if(g==null)g=null
if(g==null)g=0
f=A.c7(J.r(i,"end"))
if(f==null)f=null
if(f==null)f=0
J.b6(j,new A.aXJ(f,g))}}r.R8=j
r.ayj()}w=1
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
m(){var w,v=this,u=$.cG()
u.U(0,v.gayi())
if(v.p2){v.p2=!1
u.arz(v.p3)
v.p3=null}v.db.i4()
u=v.k3
if(u!=null)u.V(0)
u=v.fy
w=$.aA()
u.a4$=w
u.X$=0
v.go.m()
u=v.k4
u.a4$=w
u.X$=0
v.ok.m()
v.a_()},
H5(d){return this.bg2(d)},
bg2(d){var w=0,v=A.m(x.H),u=this,t
var $async$H5=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=D.k.K(u.f+d,9,23)
u.l(new B.cUY(u,t))
w=3
return A.b(A.bi(),$async$H5)
case 3:w=2
return A.b(f.aN("Double","fonte_leitura",t),$async$H5)
case 2:return A.k(null,v)}})
return A.l($async$H5,v)},
gbrA(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kF(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
bdy(){this.l(new B.cUe(this))
$.aO.p1$.push(new B.cUf(this))},
buw(){var w=this,v=w.k3
if(v!=null)v.V(0)
w.go.hb()
w.l(new B.cVv(w))},
bl8(d){var w,v=this,u=B.f9k(v.gcu().c,d,v.dx)
v.l(new B.cVg(v,u))
w=v.k3
if(w!=null)w.V(0)
if(u.length!==0)v.k3=A.cD(D.hV,v.gbR4())},
ak4(d){var w=this
if(w.k1.length===0)return
w.l(new B.cVz(w,d))
w.aLL()},
aLL(){$.aO.p1$.push(new B.cVC(this))},
gag7(){return"anotacao_"+this.a.c.r+"_"+this.gcu().a},
gmF(){var w=this.a.c
return C0.dZn(w.d,w.e,w.r)},
gaEt(){return this.a.c.e.toUpperCase()==="CP"&&C.amu.W(0,E.b7C(this.gcu().a))},
gaik(){var w,v,u,t=this
if(!t.gmF()&&t.dy){w=t.a.c
v=t.gcu()
u=t.gcu()
u=B.faO(t.dx,v.a,w.e,u.c)
w=u}else w=C.adA
return w},
H8(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$H8=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cUZ(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.i4(),$async$H8)
case 4:if(u.c!=null)u.l(new B.cV_(u))
case 3:w=6
return A.b(A.bi(),$async$H8)
case 6:w=5
return A.b(e.aN("Bool","grifo_pronto_ativo",r),$async$H8)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}return A.k(null,v)}})
return A.l($async$H8,v)},
gaJV(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.cPK[w]
u=A.fd(v.a)
t=s.d
if(u===A.fd((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cG().ai(0,w.gayi())
w.aNt()
w.ok.ai(0,new B.cW2(w))
w.oo()},
a_T(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a_T=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.gmF()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.ecY(t.gcu().a,t.gQ_(),s.d),$async$a_T)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cVf(t,r))
case 1:return A.k(u,v)}})
return A.l($async$a_T,v)},
oo(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$oo=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(!t.gmF())B.ave(t.a.c.d).b6(new B.cVk(t),x.H)
t.a_T()
w=3
return A.b(AD.XV(),$async$oo)
case 3:s=e
w=4
return A.b(A.bi(),$async$oo)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cVl(t,s,r))
w=5
return A.b(B.dVD(t.a.c,t.gcu()),$async$oo)
case 5:q=e
w=6
return A.b(B.dVE(t.a.c,t.gcu()),$async$oo)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cVm(t,q,p))
w=7
return A.b(B.e0O(t.a.c,t.gcu()),$async$oo)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.Q(n)
w=o.gae(n)&&J.c_(t.Q)?10:12
break
case 10:w=13
return A.b(B.a5E(t.a.c,t.gcu(),t.Q),$async$oo)
case 13:w=11
break
case 12:t.l(new B.cVn(t,n))
m=t.a.c
l=t.gcu()
k=A.a([],x.c)
for(j=o.gT(n);j.t();)k.push(j.gC(j).M2())
w=14
return A.b(r.aN("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bo(k,null)),$async$oo)
case 14:w=15
return A.b(r.aN("Bool","grifo_"+t.a.c.r+"_"+t.gcu().a,o.gbA(n)),$async$oo)
case 15:case 11:case 9:w=16
return A.b(B.e0z(t.a.c,t.gcu()),$async$oo)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cVo(t,i))
w=19
return A.b(r.aN("String",t.gag7(),i),$async$oo)
case 19:case 18:case 1:return A.k(u,v)}})
return A.l($async$oo,v)},
PF(d,e){return this.bpX(d,e)},
bpX(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$PF=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.of(new A.mV(d)),$async$PF)
case 2:t=u.c
if(t!=null)t.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$PF,v)},
Ck(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Ck=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aA()
n=new A.cq(new A.en(p,D.dG,D.cv),o)
p=t.c
p.toString
w=3
return A.b(A.dL(null,null,new B.cVr(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$Ck)
case 3:s=e
r=D.b.p(n.a.a)
n.a4$=o
n.X$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bi(),$async$Ck)
case 5:w=4
return A.b(e.aN("String",t.gag7(),r),$async$Ck)
case 4:w=6
return A.b(B.b7P(t.a.c,t.gcu(),r),$async$Ck)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cVs(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(u,v)}})
return A.l($async$Ck,v)},
ns(d,e,f,g,h){var w=null,v=A.q(16),u=A.q(16),t=A.q(16),s=A.ai(D.f.j(0.07),1),r=x.p
return A.b4(!1,D.H,!0,v,A.aG(!1,u,!0,A.v(w,A.G(A.a([A.an(d,g,w,w,w,24),D.eA,A.a1(A.w(A.a([A.d(e,w,1,D.x,w,w,Ba.wr,w,w,w),D.aN,A.d(f,w,1,D.x,w,w,A.ae(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.ap,D.e,0,D.j),1),A.an(C3.P9,D.f.j(0.35),w,w,w,20)],r),D.i,w,D.d,D.e,0,w),D.h,w,w,new A.t(w,w,s,t,w,w,D.l),w,72,w,w,D.ch,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.y,0,w,w,w,w,w,D.T)},
be9(){var w,v,u=this,t=null
if(u.gmF())return
w=u.gaJV()
v=u.c
v.toString
A.dL(D.K,t,new B.cUx(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
beI(){var w,v,u,t=this,s=null
if(t.gmF())return
w=t.gcu()
v=A.V("Art\\.?",!1,!1,!1,!1)
w=A.a4(w.a,v,"")
u=A.ba(D.b.p(A.a4(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bm(new B.cUW(u),s,x.z)
A.ag(w,!1).al(v)
return}w=t.c
w.toString
A.dL(D.K,s,new B.cUX(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bKZ(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmF())return
w=$.cG()
v=w.gf_()
if(v!=null){u=v.a
u=u===n.gIz()||u===n.gR0()}else u=!1
if(u){w.ks()
return}n.gcu()
u=n.a.c
t=n.gcu()
s=B.faP(n.gQ_(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cVA(n))
n.a_X()
u=n.gIz()
t=n.gcu()
r=n.a.c
w.kH(A.a([A2.p1(m,m,m,D.o,Ad.fi,m,m,!1,m,m,D.eM,u,!1,!0,m,m,I.fX(n.gcu().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.em,t.a+" \xb7 "+r.a,D.el,m,s)],x.I))
return}q=n.gaJV()
if(q==null)n.c.a0(x.q).f.aR(A.cX(m,m,m,m,m,D.u,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.ab,m,m,m,m,m,m,m,m,m,m))
else{u=n.gR0()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kH(A.a([A2.p1(m,m,m,D.o,A.a([new C6.au(q.d,q.e)],x.eV),m,m,!1,m,m,BK.eN,u,!1,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.em,t+" \xb7 "+r,D.el,m,o)],x.I))}},
tJ(d,e,f){return this.bRO(d,e,f)},
Tb(d,e){return this.tJ(d,e,!0)},
bRO(d,e,f){var w=0,v=A.m(x.y),u,t=this,s,r,q,p,o,n,m
var $async$tJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$tJ)
case 3:p=h
o=t.a.c
n=t.gcu()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.K)(d),++r)m.push(d[r].M2())
w=4
return A.b(p.aN("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bo(m,null)),$async$tJ)
case 4:w=5
return A.b(p.aN("Bool","grifo_"+t.a.c.r+"_"+t.gcu().a,d.length!==0),$async$tJ)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cVD(t,d))
w=6
return A.b(B.a5E(t.a.c,t.gcu(),d),$async$tJ)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tJ,v)},
bHt(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
akQ(d){var w,v,u,t,s,r
for(w=J.af(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.c2T(s.r,s.w)}return d},
vl(d){return this.beb(d)},
beb(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$vl=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.f2u(m,d),$async$vl)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.WC?4:5
break
case 4:m=J.bN(t.Q,new B.cUy(t,s))
m=A.I(m,m.$ti.i("M.E"))
w=6
return A.b(t.Tb(m,"Grifo removido"),$async$vl)
case 6:w=1
break
case 5:t.l(new B.cUz(t,s))
m=A.a([],x.Z)
for(r=J.af(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.Tb(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$vl)
case 7:case 1:return A.k(u,v)}})
return A.l($async$vl,v)},
ajX(d){var w,v,u=A.a([],x.Z)
for(w=J.af(this.Q);w.t();){v=w.gC(w)
if(!D.c.aO(d,new B.cVx(v)))u.push(v)}D.c.v(u,d)
D.c.bg(u,new B.cVy())
return u},
Hc(d,e){return this.bhL(d,e)},
bhK(d){return this.Hc(d,!0)},
bhL(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Hc=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.p(q.a[3]).length===0){w=1
break}s=q.a
r=t.akQ(new B.kF(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.tJ(t.ajX(A.a([r],x.Z)),"Trecho grifado",!1),$async$Hc)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.vl(r),$async$Hc)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$Hc,v)},
a_e(d){return this.bhN(d)},
bhN(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$a_e=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.K)(d),++r){q=d[r].a
p=q[3]
if(D.b.p(p).length!==0)o.push(t.akQ(new B.kF(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.tJ(t.ajX(o),"Trecho grifado",!1),$async$a_e)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a_e,v)},
Hd(d,e){return this.bhO(d,e)},
bhO(d,e){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$Hd=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.K)(d),++s){r=d[s]
o.push(u.akQ(new B.kF(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ajX(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.tJ(t,p,!q),$async$Hd)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.vl(D.c.gde(o)),$async$Hd)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Hd,v)},
bhx(d,e,f,g){var w,v,u=this,t=J.bN(u.Q,new B.cVd(d,e,f))
if(!t.gae(0)){u.vl(t.gN(0))
return}if(u.dy&&!u.at){w=u.gaik()
v=new A.X(w,new B.cVe(d,e,f),A.a3(w).i("X<1>"))
if(!v.gae(0)){w=u.c
w.toString
B.euJ(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.anL([f,e,d,g])
u.Hc(u.CW,!1)},
Ha(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Ha=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.i4(),$async$Ha)
case 5:if(r.c!=null)r.l(new B.cV3(r))
w=1
break
case 4:r.l(new B.cV4(r))
t=7
w=10
return A.b(r.db.wj(new B.cV5(r),new B.cV6(r),new B.cV7(r)),$async$Ha)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a2(n)
if(o instanceof Aw.T4){q=o
if(r.c==null){w=1
break}r.l(new B.cV8(r))
q.toString
r.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cV9(r))
r.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ha,v)},
bNH(d){var w,v=this,u=null,t=B.f8x(v.gcu().c,d,v.dx),s=t.a
if(s.length===0){v.c.a0(x.q).f.aR(A.cX(u,u,u,u,u,D.u,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cVB(v,t))
v.c.a0(x.q).f.aR(A.cX(u,u,u,u,u,D.u,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}v.Hd(s,w)},
aDL(){var w=this
if(w.ay)w.db.i4()
w.l(new B.cVw(w))},
bed(){var w=null,v=this.gaik(),u=this.c
u.toString
A.dL(D.y,w,new B.cUO(this,v,u),w,u,!0,!0,!0,AY.dK,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcu().a),a5=a2.gaik(),a6=x.w,a7=A.ad(a9,D.Y,a6).w,a8=a2.gmF()?"Artigo":a2.w
if(!a2.gmF())w=(a2.x!=null||E.edr(a2.a.c.e,a2.gcu().a))&&C.dSm.k(0,a8)
else w=!1
v=A.cO(0,new A.dS(!0,A.aQ(A.e1("assets/images/brasao-republica.webp",D.v,a3,480,a3,a3,a3,!1,D.b5,D.cT,!1,240,C.ffK,C.aCJ,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.v(a3,a3,D.h,a3,a3,new A.t(D.f.j(0.28),a3,a3,A.q(999),a3,a3,D.l),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.d6:D.h6
s=a2.dx
r=s?D.rm:D.va
r=A.an(r,s?D.o:D.a3,a3,a3,a3,26)
s=s?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
q=x.p
s=A.G(A.a([new B.axH(a4,new B.cVO(a2),D.a3,a3),A.be(a3,a3,a3,a3,r,a3,a3,new B.cVP(a2),a3,a3,a3,s,a3),D.bK,C.dUL],q),D.i,a3,D.d,D.e,0,a3)
r=A.a([A.a1(A.d(I.fX(a2.gcu().a),a3,a3,a3,a3,a3,C.e2b,a3,a3,a3),1)],q)
if(!a2.gmF()&&B.eyx(a2.a.c.e,a2.gcu().a))r.push(new B.aD5(a2.dy,a2.gbgE(),a3))
else if(a2.a.c.w.length!==0){p=A.q(999)
o=A.q(999)
r.push(A.aG(!1,p,!0,A.v(a3,C.dOT,D.h,a3,a3,new A.t(D.y,a3,A.ai(D.f.j(0.12),1),o,a3,a3,D.l),a3,a3,a3,a3,C.b6E,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cVQ(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a21,s,a3),new A.B(C.b8n,A.G(r,D.i,a3,D.d,D.e,0,a3),a3)],q)
if(!a2.gmF()){r=A.a([],q)
p=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaEt())p.push("F\xf3rmula")
else p.push("Pegadinhas")
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.K)(p),++n){m=p[n]
l=new A.ao(12,12)
k=a2.w===m
j=k?D.o:D.K
i=new A.ao(12,12)
k=k?D.f:D.a3
r.push(new A.B(Br.a0H,A.aG(!1,new A.aB(l,l,l,l),!0,A.v(D.v,A.d(m,a3,a3,a3,a3,a3,new A.u(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.t(j,a3,a3,new A.aB(i,i,i,i),a3,a3,D.l),a3,a3,a3,a3,D.ch,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cVV(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.v(a3,A.bw(!0,a3,r,a3,a3,D.f4,a3,a3,D.a9,!1),D.h,a3,a3,C.aJP,a3,44,a3,D.DQ,a3,a3,a3,a3))}r=w?0:20
p=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmF()?104:140
else l=84
if(o){k=A.a([],q)
if(a2.gcu().b.length!==0)D.c.v(k,A.a([A.d(a2.gcu().b.toUpperCase(),a3,a3,a3,a3,a3,C.e0M,a3,a3,a3),D.a8,A.v(a3,a3,D.h,a3,a3,new A.t(a3,a3,a3,a3,a3,new A.aZ(D.a2,D.aE,D.P,A.a([D.o.j(0.35),D.o.j(0.08),D.K],x.W),a3,a3),D.l),a3,1,a3,a3,a3,a3,a3,a3),B3.lH],q))
j=a2.gcu()
i=I.fX(a2.gcu().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.K)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbrA()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.agN(j.c,i,h+1,g,f,a2.at,a2.gbhw(),a2.CW,a2.gbhM(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bp,A.uu(A.ix(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bAM,a3,a3,a3,a3,a2.gaD8(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.ayL,a3,a3),a3,a3,a3,a3)],q))
k=A.w(k,D.n,a3,D.d,D.e,0,D.j)}else if(a8==="F\xf3rmula"&&a2.gaEt()){k=C.amu.h(0,E.b7C(a2.gcu().a))
k.toString
k=new B.aBJ(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.az3(k,a8,j+1,i.d,i.a,a2.gcu().a,a2.gQ_(),a3)
k=i}else k=E.edr(a2.a.c.e,a2.gcu().a)&&C.dR4.k(0,a8)?new B.az6(a2.gcu().a,a8,a2.f+1,a3):new B.a6X(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.P(r,24,p,l),k,a3))
t=A.a1(A.bw(!0,a3,s,a2.ok,a3,D.W,t,a3,D.C,!1),1)
s=A.ad(a9,D.ak,a6).w.ax?D.a_:D.f3
if(o){r=A.ai(D.f.j(0.15),1)
p=A.q(32)
l=A.a([],q)
if(!a2.gmF()){k=A.a1(a2.afD("grade","Fun\xe7\xf5es",a2.gbe8()),1)
j=A.a1(a2.afD("alvo","Praticar",a2.gbeH()),1)
i=A.q(999)
h=$.cG()
D.c.v(l,A.a([k,j,A.a1(A.aG(!1,i,!0,new A.aa(76,58,new A.aL(D.v,a3,D.X,D.h,A.a([A.bb(a3,new A.q9(new B.cVW(a2),A.v(a3,C.aSe,D.h,a3,a3,new A.t(a3,a3,A.ai(D.y,4),a3,A.a([new A.bv(0,D.am,D.o.j(0.45),D.iw,20)],x.V),C.c3Z,D.ag),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.dyF],q),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbKY(),a3,a3,a3,a3,a3,a3,a3),1)],q))}l.push(A.a1(a2.afD("nota","Anota\xe7\xf5es",a2.gaD8()),1))
k=a2.at||J.c_(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcu().a)
l.push(A.a1(a2.azl("pena","Grifar",a2.gax5(),k,J.am(a2.Q)+a5.length),1))
p=new A.B(D.DH,new A.bL(D.v,a3,1,new A.b8(D.BO,A.v(a3,A.cp(!0,A.G(l,D.dg,a3,D.d,D.e,0,a3),D.W,!1),D.h,a3,a3,new A.t(D.nf,a3,r,p,D.R2,a3,D.l),a3,a3,C.fev,a3,D.dT,a3,a3,a3),a3),a3),a3)
r=p}else r=C.dVh
s=A.w(A.a([D.z,u,t,A.DH(D.aY,r,D.u,D.ax,s,a3)],q),D.i,a3,D.d,D.e,0,D.j)
r=D.o.j(0.45)
r=A.bb(a3,A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dVJ,D.bb,!0,a3,a3,a3,a3,C.fh0,a3,a3,a3,a3,a3,a3,new B.cVX(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.bb,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.bb(u,new A.q9(new B.cVY(a2),a3,$.cG(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmF()&&a2.p1>=0?188:108
else t=24
p=a2.fx?A.ad(a9,D.fp,a6).w.f.d:0
l=A.ad(a9,D.ak,a6).w.ax?D.a_:D.jt
if(a2.fx){a6=D.k.K(A.ad(a9,D.Y,a6).w.a.a-32,280,420)
k=A.q(999)
j=A.ai(D.bV.j(0.55),1)
i=a2.fy
h=A.a1(A.d3(a3,D.t,!0,a3,!0,D.u,a3,A.d5(),i,a3,a3,a3,a3,a3,2,C.bCa,D.E,!0,a3,a3,!0,a3,!1,a2.go,D.aT,a3,a3,a3,C.fdo,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbl7(),a3,new B.cVZ(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.an,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,AQ.Vf,!0,D.ah,a3,D.b1,a3,D.kj,a3,a3),1)
if(D.b.p(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.fbS,a3,a3,a3,a3,AR.ts,a3,a3,a3)
g=a2.k1.length===0
f=A.be(a3,a3,a3,a3,C.bww,a3,C.fkQ,g?a3:new B.cW_(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dN)
a6=A.v(a3,A.G(A.a([C.bxl,D.N,h,i,f,A.be(a3,a3,a3,a3,F.a4p,a3,C.fbG,g?a3:new B.cW0(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dN),A.be(a3,a3,a3,a3,D.Px,a3,C.feJ,a2.gbuv(),a3,a3,a3,"Fechar busca",D.dN)],q),D.i,a3,D.d,D.e,0,a3),D.h,a3,a3,new A.t(D.y,a3,j,k,Ae.Qd,a3,D.l),a3,a3,C.fkR,a3,C.b6g,a3,a3,a6)}else{a6=D.bV.j(0.55)
a6=A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dV8,D.bb,!0,a3,a3,a3,a3,C.ffb,a3,a3,a3,a3,a3,a3,a2.gbdx(),a3,a3,a3,a3,a3,a3,a3),D.h,D.y,6,a3,a3,new A.hA(0,new A.av(a6,1,D.B,-1)),a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3)}l=A.a([new A.es(a2.k4,new B.cW1(a2),a3,a3,x.eu),A.DH(D.aE,a6,D.u,D.ax,l,a3),D.Z],q)
if(a2.fr){a6=A.q(18)
k=A.ai(D.f.j(0.12),1)
D.c.v(l,A.a([A.v(a3,A.w(A.a([A.be(a3,a3,a3,a3,C.byD,a3,C.fem,new B.cVR(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.k.a6(a2.f+1)+"px",a3,a3,a3,a3,a3,Ai.fl,a3,a3,a3),A.be(a3,a3,a3,a3,C.bt0,a3,C.fjE,new B.cVS(a2),a3,a3,a3,"Diminuir fonte",a3)],q),D.i,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.t(D.y,a3,k,a6,Ae.Qd,a3,D.l),a3,a3,a3,a3,AS.NC,a3,a3,a3),D.Z],q))}a6=D.o.j(0.5)
l.push(A.b5(a3,!0,a3,A.b4(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dVd,D.bb,!0,a3,a3,a3,a3,C.fjd,a3,a3,a3,a3,a3,a3,new B.cVT(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.bb,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3))
l=A.a([v,s,r,u,A.bb(t+p,A.w(l,D.dg,a3,D.d,D.F,0,D.j),a3,a3,a3,16,a3,a3)],q)
if(a2.at&&o){a6=A.q(22)
v=A.q(22)
u=A.ai(D.ar.j(0.55),1)
t=a2.ax
s=A.an(t?Az.pm:D.nO,D.ar,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.G(A.a([s,D.N,A.a1(A.d(t,a3,a3,a3,a3,a3,D.lM,a3,a3,a3),1),A.be(a3,a3,a3,a3,AU.Ps,a3,a3,a2.gbuy(),a3,a3,a3,"Fechar grifo",a3)],q),D.i,a3,D.d,D.e,0,a3)],q)
if(a2.ay)t.push(C.dlD)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bN,A.d('"'+s+'"',a3,2,D.x,a3,a3,D.ho,a3,a3,a3),a3))
s=A.a([],q)
for(r=C.mI.gc3(C.mI),r=r.gT(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.av(j,i?3:1,D.B,-1)
j=i?C.byZ:a3
s.push(new A.B(D.cP,A.aG(!1,a3,!0,A.v(a3,j,D.h,a3,a3,new A.t(k,a3,new A.br(a1,a1,a1,a1),a3,a3,a3,D.ag),a3,36,a3,a3,a3,a3,a3,36),D.bb,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cVU(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bK)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bqO:Az.pm
s.push(A.be(a3,a3,a3,a3,A.an(p,r?D.cx:D.ar,a3,a3,a3,a3),a3,a3,a2.gbgP(),a3,a3,a3,q,a3))
if(J.c_(a2.Q))s.push(A.be(a3,a3,a3,a3,C.a5i,a3,a3,a2.gax5(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.G(s,D.i,a3,D.d,D.e,0,a3))
l.push(A.bb(104,A.b4(!1,D.H,!0,a6,A.v(a3,A.w(t,D.n,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.t(a3,a3,u,v,a3,a3,D.l),a3,a3,a3,a3,D.a1a,a3,a3,a3),D.h,D.y,12,a3,a3,a3,a3,a3,D.T),a3,a3,12,12,a3,a3))}return new A.bL(D.aY,a3,a3,A.b4(!1,D.H,!0,D.jY,new A.aa(a3,a7.a.b*0.9,new A.aL(D.Q,a3,D.X,D.h,l,a3),a3),D.a1,D.y,0,a3,a3,a3,a3,a3,D.T),a3)},
azl(d,e,f,g,h){var w,v,u=null,t=A.q(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.aaI(d,28,s,u)],r)
if(h>0){w=A.q(999)
v=A.ai(D.y,2)
s.push(A.bb(u,A.v(D.v,A.d(""+h,u,u,u,u,u,C.e8p,u,u,u),D.h,u,C.aJn,new A.t(D.bZ,u,v,w,u,u,D.l),u,u,C.feW,u,U.a1V,u,u,u),u,u,u,-11,-7,u))}return A.aG(!1,t,!0,new A.B(BG.kJ,A.w(A.a([new A.aL(D.Q,u,D.X,D.h,s,u),D.ai,A.d(e,u,1,u,u,u,A.ae(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.i,u,D.d,D.F,0,D.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
afD(d,e,f){return this.azl(d,e,f,!1,0)}}
B.asm.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
B.aBJ.prototype={
A(d){var w=this.c
return new Ac.Y3(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.flL)}}
B.na.prototype={
gdz(){var w,v,u,t=this.e
if(t<=0)return""
w=D.m.af(t,3600)
v=D.m.af(D.m.a3(t,3600),60)
u=D.m.a3(t,60)
if(w>0)return""+w+":"+D.b.aQ(D.m.q(v),2,"0")+":"+D.b.aQ(D.m.q(u),2,"0")
return""+v+":"+D.b.aQ(D.m.q(u),2,"0")},
aJ(){var w=this,v=w.f
v=v==null?null:v.ce()
return A.a7(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
B.Rj.prototype={}
B.ahz.prototype={
q(d){return y.l},
$ibF:1}
B.SC.prototype={
J(){return new B.b1U()}}
B.b1U.prototype={
gbZ_(){var w,v=B.auQ(this.a.f)
if(v.length!==0)return v
w=B.auQ(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bYZ()
var w=this.a
AA.Ak("videoaula_artigo",w.d+":"+w.e,0)},
DY(d){return this.bmu(d)},
bYZ(){return this.DY(!1)},
bmu(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$DY=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dIr(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Nv(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$DY)
case 7:q=f
if(r.c==null||!J.E(h,r.r)){w=1
break}r.l(new B.dIs(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
o=A.ak(g)
if(r.c==null||!J.E(h,r.r)){w=1
break}r.l(new B.dIt(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DY,v)},
bio(d){var w,v
AA.Ak("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bm(new B.dIo(d),null,x.H)
A.ag(w,!1).al(v)},
aQC(d,e){var w=null,v=A.q(999),u=A.ai(AF.eG,1)
return A.v(w,A.G(A.a([A.an(d,D.bV,w,w,w,16),D.aW,A.d(e,w,w,w,w,w,Cb.Vj,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,Ca.N5,w,w,w)},
bm9(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gdz().length!==0)m.push(d.gdz())
l=d.f
if(l!=null)m.push(""+A.cP(l))
w=D.c.a5(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.q(20)
u=d.a
t=A.q(20)
s=A.ai(AF.eG,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.i0(r,D.v,720,new B.dIp(),D.b3,!1,n,n,n,n,n,D.cl,n)
q=A.aQ(A.v(n,C.bxF,D.h,n,n,D.i8,n,58,n,n,n,n,n,58),n,n,n)
p=A.q(999)
o=x.p
p=A.a([r,C.b_m,q,A.bb(n,A.v(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,Ai.fl,n,n,n),D.h,n,n,new A.t(C.aU7,n,n,p,n,n,D.l),n,n,n,n,F.NG,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.x,n,n,C.axt,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.dL,A.d(w,n,2,D.x,n,n,C.ebX,n,n,n)],o))
q.push(D.a8)
q.push(C.dOz)
return A.b5(n,!0,n,A.b4(!1,D.H,!0,v,A.aG(!1,n,!0,A.v(n,A.w(A.a([new Ax.jm(1.7777777777777777,new A.aL(D.Q,n,D.bL,D.u,p,n),n),new A.B(BC.pg,A.w(q,D.n,n,D.d,D.e,0,D.j),n)],o),D.n,n,D.d,D.e,0,D.j),D.h,n,n,new A.t(n,n,s,t,n,n,D.l),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dIq(this,d),n,n,n,n,n,n,n),D.a1,D.y,0,n,n,n,n,n,D.T),!1,n,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.S,n)},
btv(){var w=null
return new A.B(C.b5N,A.w(A.a([C.buD,D.J,A.d(this.e instanceof B.ahz?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.e3p,D.I,w,w),D.bx,A0.de(Am.iX,C.fhu,D.cL,new B.dIu(this),A.c1(D.o,w,w,w,w,D.f,w,w,C.b84,w,w,w,w,w))],x.p),D.i,w,D.d,D.e,0,D.j),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=L.dT(d)?64:r,o=L.dT(d)?A.fc(r,new B.dIv(d)):r,n=x.p
p=A.eX(A.a([A.be(r,r,r,r,Am.iX,r,r,s.f?r:new B.dIw(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.epp,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.e9F,r,r,r),D.ai,A.d(s.gbZ_(),r,r,r,r,r,C.e3E,r,r,r),D.M,C.epn],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.P3:C.bso
u=A.a([D.a8,A.cF(D.aG,A.a([s.aQC(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aQC(C.bqn,""+q.a.length+" op\xe7\xf5es")],n),D.aX,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.Z,A.d(v,r,r,r,r,r,Bc.aye,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.w(o,D.n,r,D.d,D.e,0,D.j),D.cS],n)
if(s.f)o.push(C.dlh)
else if(s.e!=null)o.push(s.btv())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.bm9(w[t],t)],n)
if(t<w.length-1)v.push(D.J)
D.c.v(o,v)}return A.bE(p,D.L,A.cp(!0,A.aQ(new A.b8(D.i7,Cd.aGS(A.bw(!0,r,o,r,r,C.b6X,D.h6,r,D.C,!1),D.o,new B.dIx(s)),r),r,r,r),D.W,!1),r,r,C.feC)}}
B.Cn.prototype={
J(){return new B.apg(this.$ti.i("apg<Cn.T,Cn.S>"))}}
B.apg.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.eh6(w.$ti.c)
v.e=w
v.Oq()},
aI(d){var w,v=this
v.aT(d)
if(d.c!==v.a.c){if(v.d!=null){v.ayJ()
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.hb(D.Mk,w.b,w.c,w.d,w.$ti)}v.Oq()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.e()
return v.pG(d,w)},
m(){this.ayJ()
this.a_()},
Oq(){var w,v=this
v.d=v.a.c.hk(new B.cQH(v),new B.cQI(v),new B.cQJ(v))
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.hb(D.uu,w.b,w.c,w.d,w.$ti)},
ayJ(){var w=this.d
if(w!=null){w.V(0)
this.d=null}}}
B.ag0.prototype={
pG(d,e){return this.e.$2(d,e)}}
B.a7g.prototype={
J(){return new B.aNm(A.ar(x.jx),null,1,!1)},
ke(d){return this.d.$1(d)}}
B.aNm.prototype={
gafC(){var w,v,u=this,t=u.d
if(t===$){w=u.a.c?1:0
v=A.bJ(null,C.a0w,new A.aP(252e3),1,w,u)
u.d!==$&&A.aW()
u.d=v
t=v}return t},
aI(d){var w,v,u=this
u.aT(d)
w=u.gafC()
v=u.a
v.toString
w.e=C.a0w
if(d.c===v.c)return
v=u.c
v.toString
v=A.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0)w.sB(0,u.a.c?1:0)
else if(u.a.c)w.ka(0,0)
else w.ds(0)},
m(){this.gafC().m()
this.b8R()},
A(d){var w,v,u,t,s=this,r=null,q=A.aw(d).ax,p=s.a,o=p.c,n=p.x
p=p.e
w=Math.max(48,p*1.2)
v=s.gafC()
u=s.a.f
t=q.rx
if(t==null)t=q.k3
return A.b5(r,!0,r,A.cd(D.bs,A.tO(A.aQ(A.cH(r,r,r,new B.aZp(v,u,t,v),new A.al(p,p)),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.c56(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,D.S,r)}}
B.aZp.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n=this.b,m=n.x
m===$&&A.e()
w=e.gdu()
n=n.Q
n===$&&A.e()
v=n===D.fq
n=e.a/2
u=w*0.29
u=new B.cLy(e.b/2-w*0.42,w*0.84,w,n-u,n+u,e)
t=v?0:Math.sin(C.bCW.aa(0,m)*3.141592653589793)*w*0.07
d.c.translate(0,t)
s=v?D.ec.aa(0,m):C.bDl.aa(0,m)
if(s<1){n=u.$2(1,1)
$.as()
r=A.aE()
r.b=D.aC
r.c=w*0.075
r.e=D.c8
r.r=this.d.gB(0)
d.b7(n,r)}if(s<=0)return
q=v?1:C.bDk.aa(0,m)
n=Math.max(0.13,s*(v?1:1+Math.sin(C.bD_.aa(0,m)*3.141592653589793)*0.1))
m=q*s
r=u.$2(n,m)
$.as()
p=A.aE()
o=this.c
p.r=o.gB(o)
p.b=D.ay
d.b7(r,p)
m=u.$2(n,m)
n=A.aE()
n.r=o.gB(o)
n.b=D.aC
n.e=D.c8
n.c=w*0.075
d.b7(m,n)},
bm(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.as8.prototype={
aU(){var w=this
w.ba()
w.dT()
w.b3$.ar(0,w.gdU())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=Ao.fo(w)
w=s.c
w.toString
v=Aq.fv(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.cc(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.U(0,w.gdH())
w.b1$=null
w.a_()}}
B.abq.prototype={
J(){return new B.aTO(A.ar(x.jx),null,1,!1)},
ke(d){return this.d.$1(d)}}
B.aTO.prototype={
gajq(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,H.MS,D.js,1,v.a.c?1:0,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aI(d){var w,v,u=this
u.aT(d)
w=u.gajq()
v=u.a
v.toString
w.e=H.MS
v=v.c
if(d.c===v)return
if(v){v=u.c
v.toString
AW.or(v,w)}else w.sB(0,0)},
m(){this.gajq().m()
this.ba2()},
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=q.y
q=q.e
w=Math.max(48,q*1.2)
v=s.gajq()
u=s.a
t=u.f
u=u.r
return A.b5(r,!0,r,A.cd(D.bs,A.tO(A.aQ(new A.dc(A.cH(r,r,r,new B.aSx(v,t,u,C.cM_,v),new A.al(q,q)),r),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.ctq(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,D.S,r)}}
B.aSx.prototype={
aj(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=a4.b.x
a5===$&&A.e()
w=a7.gdu()
v=a6.c
v.translate(a7.a/2,a7.b/2)
u=1-C.bDf.aa(0,a5)
if(u>0){J.bG(v.save())
a6.b0(0,0.6+0.4*u)
t=B.eq0(w)
$.as()
s=A.aE()
s.b=D.aC
s.c=w*0.075
s.e=D.c8
r=a4.d
s.r=r.j(r.a*u).gB(0)
a6.b7(t,s)
v.restore()}if(a5===0)return
q=C.bDc.aa(0,a5)
p=C.bCY.aa(0,a5)
if(p<1){o=w*0.68*q
n=o*(1-p)
$.as()
v=A.aE()
v.b=D.aC
v.c=n
v.r=A.aI(a4.c,a4.e[1],p).gB(0)
a6.aX(D.G,o-n/2,v)}m=C.bCV.aa(0,a5)
if(m>0&&m<1){l=1-C.bDp.aa(0,m)
for(v=a4.e,k=0;k<8;k=i){j=k*3.141592653589793/4-1.5707963267948966
for(i=k+1,t=[new A.da([0,1.02,0.055,k]),new A.da([0.24,0.84,0.035,i])],s=t.length,h=0;h<s;++h){r=t[h].a
g=r[0]
f=r[1]
e=r[2]
d=r[3]
r=j+g
a0=w*(0.5+(f-0.5)*m)
a1=Math.cos(r)
r=Math.sin(r)
$.as()
a2=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
a2.r=v[D.m.a3(d,4)].gB(0)
a6.aX(new A.x(a0*a1,a0*r),w*e*l,a2)}}}a3=C.bDm.aa(0,a5)
if(a3>0){a6.b0(0,a3)
a5=B.eq0(w)
$.as()
v=A.aE()
v.r=a4.c.gB(0)
a6.b7(a5,v)}},
bm(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)||d.e!==this.e}}
B.at9.prototype={
aU(){var w=this
w.ba()
w.dT()
w.b3$.ar(0,w.gdU())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=Ao.fo(w)
w=s.c
w.toString
v=Aq.fv(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.cc(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.U(0,w.gdH())
w.b1$=null
w.a_()}}
B.crJ.prototype={
gCK(){var w,v=this,u=v.go
if(u===$){w=A.aw(v.fr)
v.go!==$&&A.aW()
u=v.go=w.ax}return u},
gi3(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aw(t.fr)
t.id!==$&&A.aW()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCK()
u=v.rx
v=u==null?v.k3:u
v=w.cd(v)
w=v}return w},
gdn(d){return new A.cf(new B.crK(this),x.hR)},
gcg(d){return D.K},
gcr(){return D.K},
gwx(){var w=this.gCK(),v=w.rx
w=v==null?w.k3:v
return w},
gwF(){var w=this.gCK(),v=w.rx
w=v==null?w.k3:v
return w},
gfa(){var w=this.gCK(),v=w.to
if(v==null){v=w.L
w=v==null?w.k3:v}else w=v
w=new A.av(w,1,D.B,-1)
return w},
gix(){var w=null,v=this.gCK(),u=v.rx
v=u==null?v.k3:u
return new A.i9(18,w,w,w,w,v,w,w,w)},
gcQ(d){return D.dT},
gx4(){var w=this.gi3(),v=w==null?null:w.r
if(v==null)v=14
w=A.bO(this.fr,D.bq)
w=w==null?null:w.gbV()
w=A.wg(D.f5,D.cP,A.aH((w==null?D.aM:w).b0(0,v)/14-1,0,1))
w.toString
return w}}
B.aD1.prototype={
A(d){var w=null
A.aw(d)
A.aw(d)
return By.aGF(!1,w,D.bb,w,w,w,w,D.h,w,new B.crJ(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.fD,w,w,w,0,w,w,w,w),w,Ch.a4H,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.EW.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.EW&&this.a===e.a&&A.fF(this.b,e.b)},
gG(d){return A.aU(this.a,C.c5b.jo(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"PdfDocumentRefKey("+this.a+")"}}
B.rm.prototype={
FT(){return $.e5F().bl(0,this,new B.bCc(this))}}
B.aFC.prototype={
uz(d){var w=0,v=A.m(x.x),u,t=this
var $async$uz=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5x(),$async$uz)
case 3:w=4
return A.b($.b8b().LY(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$uz)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uz,v)}}
B.aFB.prototype={
uz(d){var w=0,v=A.m(x.x),u,t=this
var $async$uz=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5x(),$async$uz)
case 3:w=4
return A.b($.b8b().aXR(t.c,!0,t.d,!0),$async$uz)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uz,v)}}
B.K0.prototype={
aam(d,e){return this.cbd(0,e)},
me(d){return this.aam(0,!1)},
cbd(d,e){var w=0,v=A.m(x.ld),u,t=this,s,r
var $async$aam=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.x3()
$.xP()
r.fK(0)
w=3
return A.b(B.aKf(t,new B.bC9(t,e,r),x.ld),$async$aam)
case 3:u=g
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aam,v)},
ai(d,e){this.b.E(0,e)
return new B.bC7(this,e)},
U(d,e){this.b.H(0,e)
this.SS()},
SS(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.e5F()
v=u.a
if(w.h(0,v)===u)w.H(0,v)
w=u.c
if(w!=null)w.m()
u.e=u.d=u.c=null
u.r=u.f=0
u.w=null}},
au(){var w,v=this.b,u=A.I(v,A.N(v).c),t=u.length,s=0
for(;s<u.length;u.length===t||(0,A.K)(u),++s){w=u[s]
if(v.k(0,w))w.$0()}},
XU(d,e,f,g){return this.ciH(d,e,!0,g,g.i("0?"))},
ciH(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q=this,p
var $async$XU=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.me(0)],x.en)
w=6
return A.b(A.e87(p,x.z),$async$XU)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a6<0>").b(p)?p:A.dq(p,g),$async$XU)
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
q.SS()
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$XU,v)},
b2K(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.m()
w.e=w.d=null;++w.f
w.au()
return!0}}
B.K1.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.K1)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
ap1(d){return new B.K1(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.cET.prototype={}
B.bD_.prototype={
Fg(){var w=0,v=A.m(x.H),u,t=this
var $async$Fg=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aKf(t,new B.bD2(t),x.P),$async$Fg)
case 3:case 1:return A.k(u,v)}})
return A.l($async$Fg,v)},
aXR(d,e,f,g){return this.D2(new B.bD3(d,g),!0,null,f,"file%"+d,g)},
LY(d,e,f,g,h,i,j,k,l){return this.cdQ(d,!0,f,g,h,i,j,k,!1)},
cdQ(d,e,f,g,h,i,j,k,a0){var w=0,v=A.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$LY=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.bD4(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Fg(),$async$LY)
case 9:p=A.dQE(new B.bD5(i))
o=b.G
m.a=new B.cET(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.D2(new B.bD6(m,d,k,h,f,!1),!0,q,g,"uri%"+d.q(0),k),$async$LY)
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
D2(d,e,f,g,h,i){return this.bKS(d,!0,f,g,h,i)},
bKS(d,e,f,g,h,i){var w=0,v=A.m(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$D2=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Fg(),$async$D2)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.b0($.bd,s)
p.a=8
w=10
return A.b(p,$async$D2)
case 10:q=k
if(q==null)throw A.y(C.aOx)
case 8:w=11
return A.b(d.$1(q),$async$D2)
case 11:o=k
p=J.Q(o)
n=A.c7(p.h(o,"errorCode"))
m=n==null?null:D.k.ab(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aX("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.DW(null,null,x.bU)
n=new B.aVG(o,f,s,B.eUi(o))
n.Q=B.eaw(n,x.j.a(p.h(o,"pages")))
n.XP(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.QE()
if(s.c)A.ay(A.aX(y.r))
l=s.b
if((l.c&4)===0)s.xe(p)
if(!l.gnv())A.ay(l.nj())
l.lU(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.k(u,v)}})
return A.l($async$D2,v)}}
B.aVG.prototype={
gU_(){var w="docHandle",v="documentId",u=A.J(x.N,x.z),t=this.b,s=J.Q(t)
u.n(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.n(0,v,s.h(t,v))
return u},
T5(d,e,f){return this.bRp(d,e,f,f.i("0?"))},
a53(d,e){return this.T5(d,null,e)},
bRp(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r=this,q,p,o
var $async$T5=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$T5)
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
return A.l($async$T5,v)},
m(){var w=this.e
return w==null?this.e=this.a3Y():w},
a3Y(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$a3Y=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aM(0)
u=2
w=5
return A.b(B.Aa("closeDocument",r.b),$async$a3Y)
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
return A.l($async$a3Y,v)},
aao(){var w=0,v=A.m(x.fA),u,t=this,s,r
var $async$aao=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a53(new B.cCf(t),x.Y),$async$aao)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bI(x.j.a(J.r(r,"outline")),new B.cCg(),x.eZ)
s=A.I(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aao,v)},
aap(d,e,f){return this.cbl(d,e,f)},
cbk(d,e,f){return this.aap(d,e,f,x.z)},
cbl(d,e,f){var w=0,v=A.m(x.H),u,t=this
var $async$aap=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aKf(t,new B.cCk(t,f,D.hb,e,d),x.P),$async$aap)
case 3:case 1:return A.k(u,v)}})
return A.l($async$aap,v)},
a4E(d,e){return this.bPo(d,e)},
bPo(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$a4E=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.yy(d.slice(0),A.a3(d).c)
w=3
return A.b(B.aKf(t,new B.cCc(t,e,s),x.P),$async$a4E)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a4E,v)},
aN_(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.e()
w=g.length
v=A.a([],x.G)
u=A.J(x.S,x.ni)
t=A.H7(new B.cCd(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.K)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.bCt(p,r)==null)throw A.y(A.d4("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.eN4(p,m)
v.push(l)
k=J.r(t.hL(),p)
if(k==null)k=-1
if(k!==-1)u.n(0,m,new B.acX(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.bCt(n[m-1],r)
i=B.bCt(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.n(0,m,new B.ZA(l,o))}}h.Q=A.fM(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wL(h,u))}},
XP(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bB(d))return
w=A.a([],x.nS)
for(v=J.dr(d),v=v.gT(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.Q(t)
r=A.bl(s.h(t,"face"))
q=D.k.ab(A.i3(s.h(t,"weight")))
p=A.kL(s.h(t,"italic"))
o=D.k.ab(A.i3(s.h(t,"charset")))
o=$.eAB().h(0,o)
o.toString
w.push(new B.aFE(r,q,p,o,D.k.ab(A.i3(s.h(t,"pitchFamily")))))}this.y.E(0,new B.aFA(w))}}
B.aVI.prototype={
V(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$V=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.I(q,A.N(q).c)
w=7
return A.b(B.Aa("cancelRender",A.a7(["renderIds",q],x.X,x.z)),$async$V)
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
B.MV.prototype={
a83(){return new B.aVI(A.ar(x.S))},
LM(){var w=0,v=A.m(x.cq),u,t=this,s,r,q,p,o
var $async$LM=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a53(new B.cCB(t),x.Y),$async$LM)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.Q(s)
q=J.bI(x.j.a(r.h(s,"charRects")),new B.cCC(t),x.jP)
p=A.I(q,q.$ti.i("at.E"))
o.XP(r.h(s,"missingFonts"))
u=new B.QG(A.bl(r.h(s,"fullText")),p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$LM,v)},
Mh(d,e,f,g,h,i,j,k,l,m,n,o){return this.cgR(d,e,f,g,h,i,j,k,l,m,n,o)},
cgR(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.m(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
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
if((a8&65536)!==0&&!o){e=$.bd.h(0,C.fao)
a0=e==null?$.eAA():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.cif(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.E($.bd.h(0,C.dXx),!0)
if(b2==null)a4.e=a2?C.Ht:C.Sj
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.T5(new B.cCD(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cCE(),x.kg),$async$Mh)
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
if(!J.E(J.r(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.XP(J.r(j,"missingFonts"))
g=x.go.a(J.r(j,"imageData"))
if(g==null){if(i==null){a4=A.aX("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.acV(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.o6(g,0,null)
d=i
u=new B.acV(f,a4,e,d)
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
ga8x(d){return this.a},
gc5(){return this.c},
gdk(d){return this.d},
gbf(d){return this.e},
gmm(){return this.f},
gja(){return this.r}}
B.acV.prototype={}
B.b4l.prototype={}
B.aaZ.prototype={
J(){var w=null,v=x.C
return new B.Yp(new A.ch(w,v),new A.ch(w,v),w,w)}}
B.Yp.prototype={
gfb(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gR3(){var w,v=$.aO.b_$.x.h(0,this.f).gaD()
v.toString
w=x.r.a(v).gO(0)
return this.a.f.Al(new A.ac(0,0,0+w.a,0+w.b))},
gR6(){var w=$.aO.b_$.x.h(0,this.r).gaD()
w.toString
w=x.r.a(w).gO(0)
return new A.ac(0,0,0+w.a,0+w.b)},
IE(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.G)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.d8(new Float64Array(16))
w.c_(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wR){switch(a2.a.e.a){case 0:w=B.ebg(a4,D.a9)
break
case 1:w=B.ebg(a4,D.C)
break
case 2:w=B.ebg(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.d8(new Float64Array(16))
u.c_(a3)
u.dF(v.a,v.b,0,1)
t=B.euC(u,a2.gR6())
if(a2.gR3().gaa1(0))return u
a2.a.toString
w=a2.gR3()
s=a2.CW
r=A.hD()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dF(o/2,m/2,0,1)
r.qc(s)
r.dF(-o/2,-m/2,0,1)
s=new A.dU(new Float64Array(3))
s.ey(p,w,0)
s=r.le(s)
o=new A.dU(new Float64Array(3))
o.ey(q,w,0)
o=r.le(o)
w=new A.dU(new Float64Array(3))
w.ey(q,n,0)
w=r.le(w)
q=new A.dU(new Float64Array(3))
q.ey(p,n,0)
q=r.le(q)
p=new Float64Array(3)
new A.dU(p).c_(s)
s=new Float64Array(3)
new A.dU(s).c_(o)
o=new Float64Array(3)
new A.dU(o).c_(w)
w=new Float64Array(3)
new A.dU(w).c_(q)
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
w=new A.dU(new Float64Array(3))
w.ey(k,j,0)
s=new A.dU(new Float64Array(3))
s.ey(i,j,0)
q=new A.dU(new Float64Array(3))
q.ey(i,h,0)
p=new A.dU(new Float64Array(3))
p.ey(k,h,0)
o=new A.dU(new Float64Array(3))
o.c_(w)
w=new A.dU(new Float64Array(3))
w.c_(s)
s=new A.dU(new Float64Array(3))
s.c_(q)
q=new A.dU(new Float64Array(3))
q.c_(p)
g=new A9.R3(o,w,s,q)
f=B.esF(g,t)
if(f.u(0,D.G))return u
e=B.esU(u)
d=a3.o_()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.d8(new Float64Array(16))
a0.c_(a3)
q=new A.dU(new Float64Array(3))
q.ey(w,s,0)
a0.Nj(q)
a1=B.esF(g,B.euC(a0,a2.gR6()))
if(a1.u(0,D.G))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.d8(new Float64Array(16))
w.c_(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.d8(new Float64Array(16))
q.c_(a3)
p=new A.dU(new Float64Array(3))
p.ey(w,s,0)
q.Nj(p)
return q},
mG(d){var w,v,u
try{w=this.gfb().a.a8k()
if(J.E(w,0)||!isFinite(w))return d
v=this.gfb().n8(d)
return v}catch(u){if(A.a2(u) instanceof A.oa)return d
else throw u}},
aja(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.d8(new Float64Array(16))
w.c_(d)
return w}if(e<=0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.c_(d)
return w}o.a.toString
v=o.gfb().a.o_()
if(v<=0||!isFinite(v)){w=new A.d8(new Float64Array(16))
w.c_(d)
return w}w=o.gR3()
u=w.c-w.a
w=o.gR3()
t=w.d-w.b
if(u>0&&t>0){w=o.gR6()
s=o.gR6()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aH(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.d8(new Float64Array(16))
w.c_(d)
return w}w=new A.d8(new Float64Array(16))
w.c_(d)
w.kn(p,p,p,1)
return w},
bDL(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.c_(d)
return w}v=this.mG(f)
w=new A.d8(new Float64Array(16))
w.c_(d)
u=v.a
t=v.b
w.dF(u,t,0,1)
w.qc(-e)
w.dF(-u,-t,0,1)
return w},
a2K(d){var w
A:{w=!0
if(C.aB_===d){w=!1
break A}if(C.Bn===d){this.a.toString
break A}if(C.wR===d||d==null){this.a.toString
break A}w=null}return w},
aGP(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.Bn
else return C.wR},
bDP(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aS(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.U(0,s.gR4())
s.w=null}w=s.Q
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aS(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.U(0,s.gR5())
s.x=null}s.as=s.cx=null
u=s.gfb().a.o_()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mG(w)
v=s.gfb().a
t=new A.d8(new Float64Array(16))
t.c_(v)
s.ax=t
s.dy=w
s.ch=s.CW},
bDR(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bOD()
w=f.gfb().a.o_()
v=f.y=a0.c
u=f.mG(v)
t=f.cx
if(t===C.wR)t=f.cx=f.aGP(a0)
else if(t==null){t=f.aGP(a0)
f.cx=t}if(!f.a2K(t)){f.a.dy.$1(a0)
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
if(m>0&&isFinite(m)&&m!==1)f.gfb().sB(0,f.aja(f.gfb().a,m))
l=f.mG(v)
k=f.at
if(k==null)k=l
f.gfb().sB(0,f.IE(f.gfb().a,l.an(0,k)))
j=f.mG(v)
d=f.at
if(d==null||!new A.x(B.Ef(d.a),B.Ef(d.b)).u(0,new A.x(B.Ef(j.a),B.Ef(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.gfb().sB(0,f.bDL(f.gfb().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eZT(h,u)
g=u.an(0,h)
f.gfb().sB(0,f.IE(f.gfb().a,g))
f.at=f.mG(v)
break}d=f.gfb().a
v=new A.d8(new Float64Array(16))
v.c_(d)
f.ax=v
f.a.dy.$1(a0)},
bOD(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.gfb().a))return
u.at=u.mG(A.e2(s,t))
w=u.gfb().a
v=new A.d8(new Float64Array(16))
v.c_(w)
u.ax=v},
bDN(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.U(0,l.gR4())
w=l.x
if(w!=null)w.a.U(0,l.gR5())
w=l.z
w===$&&A.e()
w.sB(0,w.a)
w=l.Q
w===$&&A.e()
w.sB(0,w.a)
w=l.cx
if(!l.a2K(w)){l.as=null
return}switch(w){case C.wR:l.a.toString
w=d.a.a
if(w.gdw()<50){l.as=null
return}v=l.gfb().a.Bf().a
u=v[0]
v=v[1]
t=A.Y5(l.a.cy,u,w.a,0)
s=A.Y5(l.a.cy,v,w.b,0)
r=B.esS(w.gdw(),l.a.cy,0.5)
w=t.gAd()
q=s.gAd()
p=x.e
o=A.ds(D.n9,l.z,null)
l.w=new A.aY(o,new A.aM(new A.x(u,v),new A.x(w,q),p),p.i("aY<bt.T>"))
l.z.e=A.cM(0,0,D.k.a6(r*1000),0,0)
o.ai(0,l.gR4())
l.z.ca(0)
break
case C.Bn:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.gfb().a.o_()
m=A.Y5(l.a.cy*200,n,w/10,0)
r=B.esS(v,l.a.cy,0.1)
w=m.jf(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eKJ(u,v.ch,q,w,n)
q=x.b
v=A.ds(D.n9,l.Q,null)
l.x=new A.aY(v,new A.aM(n,w,q),q.i("aY<bt.T>"))
l.Q.e=A.cM(0,0,D.k.a6(r*1000),0,0)
v.ai(0,l.gR5())
l.Q.ca(0)
break
case C.aB_:case null:case void 0:break}},
bJO(d){if(x.mI.b(d)){if(this.bCZ(d))return
$.nx.cI$.asA(0,d,this.gbDS())}else this.aGQ(d)},
bCZ(d){var w=d.gdN(d)===D.h1
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.gjg().b===0},
aGQ(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.geo(),m=d.gbF(d),l=null
if(x.mI.b(d)){u=d.gdN(d)===D.h1
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.E(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.zb(t,s==null?t:s,0,o))
u=J.b8q(m,d.gjg())
t=d.gjg()
r=A.K6(d.gee(d),o,t,u)
if(!p.a2K(C.wR)){p.a.dy.$1(A.aHZ(J.VJ(m,d.gjg()),new A.x(-r.a,-r.b),1,J.VJ(n,d.gjg()),0,0,1,o,1))
p.a.db.$1(new A.tH(D.jc,0,0))
return}w=p.mG(n)
q=p.mG(J.VJ(n,r))
p.gfb().sB(0,p.aI9(p.IE(p.gfb().a,q.an(0,w))))
p.a.dy.$1(A.aHZ(J.VJ(m,d.gjg()),new A.x(-r.a,-r.b),1,J.VJ(n,r),0,0,1,o,1))
p.a.db.$1(new A.tH(D.jc,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.gjg().b===0)return
u=d.gjg()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.zb(t,s==null?t:s,0,o))
if(!p.a2K(C.Bn)){p.a.dy.$1(A.aHZ(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tH(D.jc,0,0))
return}p.cx=C.Bn
try{w=p.mG(n)
p.gfb().sB(0,p.aja(p.gfb().a,l))
v=p.mG(n)
p.gfb().sB(0,p.aI9(p.IE(p.gfb().a,J.VJ(v,w))))
p.a.dy.$1(A.aHZ(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tH(D.jc,0,0))}finally{p.cx=null}},
bDI(){var w,v,u,t=this,s=t.z
s===$&&A.e()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.U(0,t.gR4())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.gfb().a.Bf().a
w=t.mG(new A.x(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mG(v.aa(0,s.gB(s))).an(0,w)
t.gfb().sB(0,t.IE(t.gfb().a,u))},
bo5(){var w=$.aO.b_$.x.h(0,this.f).gaD()
w.toString
return x.r.a(w).gO(0)},
bp6(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gR3().gaa1(0))return C.dMn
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
return B.eqK(new A.ac(n,l,m,p?l:w+r))}w=j.bo5()
k=d.Al(new A.ac(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.eqK(new A.ac(n,l,m,u?l:-(d.d*f+o)+r))},
aI9(d){var w,v,u,t,s,r,q,p=B.esU(d),o=d.o_(),n=this.gR6(),m=this.bp6(this.a.f,!1,o,new A.al(n.c-n.a,n.d-n.b))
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
n.c_(d)
w=new A.dU(new Float64Array(3))
w.ey(r,q,0)
n.Nj(w)
return n},
bJM(d){this.a.toString},
gc8Z(){var w,v=this.z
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
b4D(){var w,v=this,u=v.z
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aS(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.U(0,v.gR4())
v.w=null}u=v.Q
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aS(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.U(0,v.gR5())
v.x=null}u=v.cy
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aS(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
bDJ(){var w,v,u,t,s=this,r=s.Q
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.U(0,s.gR5())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.aa(0,r.gB(r))
r=s.gfb().a.o_()
w=s.y
w===$&&A.e()
u=s.mG(w)
s.gfb().sB(0,s.aja(s.gfb().a,v/r))
t=s.mG(s.y)
s.gfb().sB(0,s.IE(s.gfb().a,t.an(0,u)))},
bDK(){this.l(new B.bsQ())},
a2(){var w=this,v=null
w.a7()
w.z=A.bJ(v,v,v,1,v,w)
w.Q=A.bJ(v,v,v,1,v,w)
w.cy=A.bJ(v,D.hb,v,1,v,w)
w.gfb().ai(0,w.gaj9())},
aI(d){var w,v,u,t=this
t.aT(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gaj9()
t.gfb().U(0,w)
t.e=u
t.gfb().ai(0,w)},
m(){var w=this,v=w.z
v===$&&A.e()
v.m()
v=w.Q
v===$&&A.e()
v.m()
v=w.cy
v===$&&A.e()
v.m()
w.gfb().U(0,w.gaj9())
w.a.toString
w.b7O()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.gfb().a
v=t.a.y
u=new B.aTr(v,t.f,D.u,!1,w,s,s)
return A.qa(D.ii,A.cd(D.bs,u,D.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbDM(),t.gbDO(),t.gbDQ(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.x(0,-0.005)),t.r,s,t.gbJL(),s,s,s,t.gbJN(),s)}}
B.aTr.prototype={
A(d){var w=this,v=null,u=A.JV(D.aJ,A.qx(w.w,new A.hR(w.c,w.d),v,v,w.r,!0),v,1/0,1/0,0,0)
return A.kC(u,w.e,v)}}
B.al4.prototype={
P(){return"_GestureType."+this.b}}
B.alz.prototype={
aU(){this.ba()
this.c1()
this.h4()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfW())
w.bY$=null
w.a_()}}
B.aRb.prototype={
aa5(d){return!0},
eD(d,e){return new A.ja(D.Y0,x.cF)},
Z7(d){return!1}}
B.bAU.prototype={
bcn(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iv(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.akv(w)}this.b!==$&&A.bR()
this.b=u},
arp(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
Lx(d){return this.c.bl(0,d,new B.bAZ(this,d))},
ca9(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bAY(this,new B.bAX(e,d),w).$1(v)
D.c.em(w)
return w},
aoQ(d){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bAW(this,d,w).$1(v)
D.c.em(w)
return w},
aXn(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.e()
if(w!=null)new B.bB1(v,this,new B.bB0(d)).$1(w)
return v.a},
akv(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.bV(d,1,r,A.a3(d).c),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jI(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a3o(p,r,r,d)
D.c.bg(d,new B.bAV(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a3o(p,s.akv(D.c.e0(d,0,t)),s.akv(D.c.ft(d,t)),r)}}
B.a3o.prototype={}
B.bB2.prototype={
chn(d){var w=this,v=w.b
v.a9(0)
v.U5(v,new A.ab(d,new B.bB3(),A.a3(d).i("ab<1,b1<p,h6>>")))
v=w.c
v.cR(v,new B.bB4(w))
v=w.d
v.cR(v,new B.bB5(w))}}
B.v7.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.v7&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.al2.prototype={
J(){return new B.al3(A.a([],x.hV))},
pG(d,e){return this.c.$2(d,e)}}
B.al3.prototype={
m(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u)w[u].m()
this.a_()},
bH0(d){this.d.push(d)
return d},
A(d){return this.a.pG(d,this.gbH_())}}
B.ad_.prototype={
J(){return new B.aVK(A.ar(x.ik))},
cd7(d,e,f){return this.c.$3(d,e,f)}}
B.aVK.prototype={
A(d){var w=null,v=new A.eh(new B.cCM(this),w),u=this.a
return A.uM(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cCN(this),w,w)}}
B.a11.prototype={
bcB(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u]
s=t.b
e.b=Math.max(e.b,s)
r=t.d
e.c=Math.min(e.c,r)
v=v&&isFinite(t.a)&&isFinite(s)&&isFinite(t.c)&&isFinite(r)}if(!v||w<=32||a0<192)return
q=D.m.af(a0-128,64)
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
aXo(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.c_R(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.c_Q(t,e)
new B.c_S(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
ccg(d,e){return this.aXo(d,e,1/0)},
cch(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.ccg(d,e)
return v==null?0:v}}
B.c_O.prototype={
gD(d){return this.c.length},
aV5(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iE(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iE(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a11(u.length,q)
p.bcB(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iE(w,0).a.f.byteLength)}w.push(new A.aYi(p,t,new A.oK(new ($.HT())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Fl(d){D.c.cR(this.c,new B.c_P(this,d))}}
B.bCO.prototype={
cb_(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.n(0,e,o)
return o}w=q.aDs(e)
w=A.I(w,w.$ti.i("M.E"))
w.$flags=1
v=w
w=e.b.length
if(w>262144)return v
u=p.$ti.i("bo<1>")
for(;;){t=p.a
if(t!==0)t=t>=16||q.d+w>262144
else t=!1
if(!t)break
s=new A.bo(p,u).gT(0)
if(!s.t())A.ay(A.d7())
r=s.gC(0)
q.d=q.d-r.b.length
p.H(0,r)}p.n(0,e,v)
q.d+=w
return v},
caa(d){var w=this.c
w.cR(w,new B.bCP(this,d))},
aDs(d){return new A.jz(this.btb(d),x.kK)},
btb(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aDs(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.p(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.ZC(q,o,p)
l=w.au2(p)
l=l==null?null:l.f
v=9
return e.b=new A.aY5(m,l==null?C.mO:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Ms.prototype={
J(){return new B.b3B()}}
B.b3B.prototype={
A(d){$.aO.p1$.push(new B.dNE(this,d))
return new A.JT(this.d==null,this.a.c,null)}}
B.aai.prototype={
acB(d){var w=d.gaD(),v=this.a
v=A.wU(w.fs(new A.x(v.a,v.b)),w.fs(new A.x(v.c,v.d)))
return v}}
B.acR.prototype={
P(){return"PdfFitMode."+this.b}}
B.bCp.prototype={}
B.bCo.prototype={}
B.Zz.prototype={
gD(d){return this.b-this.a+1},
gce1(){return A.e8o(this.b-this.a+1,new B.bCu(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.Zz&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bC2.prototype={
P(){return"PdfCrossAxisAlignment."+this.b}}
B.aIQ.prototype={
ao(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.C,a4=new B.bOA(a3),a5=new B.bOB(a3),a6=e.c,a7=e.bEQ(a0,e.aJi(a0,a1,a4,a5,C.zU,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aJi(a0,a1,a4,a5,C.zU,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gdk(v)
u=b0[w]
t=a0[w]
a6.push(new A.al(v*u,t.gbf(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.K)(a6),++r){q=a6[r]
s=Math.max(s,A.mG(a4.$2(q.a,q.b)))}v=a1.a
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
return new B.Zy(m,a3?new A.al(a6,l):new A.al(l,a6),a8,C.zU,a2)},
bEQ(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gdk(t)
s=d[u]
r=t*s.gbf(s)
if(r>v){w=e[u]
v=r}}return w},
aJi(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.db(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.K)(d),++t){s=d[t]
v.push(w/f.$2(s.gdk(s),s.gbf(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.K)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gdk(s),s.gbf(s)),q/g.$2(s.gdk(s),s.gbf(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aIQ)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aU(this.a,this.b,this.c,C.zU,C.dul,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acS.prototype={
aZP(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.hK(d,"bytes",u))
w=!e
if(w&&d>v.acm(f))return u
v.aDB(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aKF()
return new B.bCe(v,f,d)},
cim(d,e){return this.aZP(d,e,!1)},
acm(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
ch5(){return this.acm(!1)},
ZY(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aDB(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.N(u).c,s=A.cc(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.cc(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.K)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.m()
v.push(o)}n.bIj(v)},
btM(d){return this.aDB(d,!1)},
bIj(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.K)(d),++s){w=d[s]
try{w.bJf()}catch(r){v=A.a2(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.mo(t,q)}},
aKF(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
alV(){var w=this
if(w.x||w.y)return
w.x=!0
A.k0(new B.bCd(w))},
m(){this.y=!0
this.eY()}}
B.bCe.prototype={
c25(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.hK(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aX("Image reservation has already been released"))
this.m()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.acT(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.ZY(v,h)
w.aKF()
return v},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.alV()}}
B.acT.prototype={
acF(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.ZY(t,-v)
t.c=w
t.d=d
s.ZY(t,v)
if(u)s.alV()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.btM(0)},
cib(d){return this.acF(d,null)},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.ZY(v,-w)
u.alV()},
bJf(){return this.b.$0()}}
B.aFK.prototype={}
B.A0.prototype={
au(){var w,v,u,t,s=this.a
B.eww(s.gmW()?s:null)
s=this.k2
w=A.I(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
avq(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aKO()
w=t.e
if(w!=null)w.V(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.f_v(v.a,d)
if(w){t.as=h
w=new B.aZT(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aZT(d,!0,f,h,g)
t.y=u
t.e=A.cD(D.ju,new B.cCK(t,u))},
b4w(d,e){return this.avq(d,!0,!0,null,e)},
bjk(d){var w,v=this
v.blK()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.xl(0,null,P.rD,A.N(v).i("xl<A0.T>"))
v.w=C.QN
v.Q=0
v.as=d.d
v.id.a9(0)
v.ch=v.ay=null
if(B.eUg(d.a)){v.a4O()
return}w=v.f
v.a5y(d,w,!1).bT(new B.cCF(v,w))},
als(d,e){var w=this,v=!d
w.aAe(v)
w.r=new B.xl(0,null,P.rD,A.N(w).i("xl<A0.T>"))
w.w=C.QN
w.id.a9(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.au()},
aLc(d){return this.als(!1,d)},
bPQ(d){return this.als(d,!0)},
a4O(){return this.als(!1,!0)},
aAe(d){var w,v=this
if(d){w=v.e
if(w!=null)w.V(0)}v.k1.e5(0)
v.k1=new A.bK(new A.b0($.bd,x.D),x.h);++v.f},
blK(){return this.aAe(!0)},
a5y(d,e,f){return this.bUA(d,e,!1)},
bUA(d,e,f){var w=0,v=A.m(x.H),u=this,t
var $async$a5y=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmW()?t:null)!=null
t=t.gmW()?t:null
t=t==null?null:t.b_3(new B.cCH(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.dq(t,x.P),$async$a5y)
case 2:return A.k(null,v)}})
return A.l($async$a5y,v)},
aIt(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aLv()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a3(w+v,t)
if(!s[u])return d[u]}return null},
aKO(){var w,v=this,u=v.a
u=u.gmW()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aLc(!1)
u=v.fy
if(u!=null)u.V(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.ea(u,u.$ti.i("ea<1>")).d0(new B.cCG(v))}v.fy=u},
aLv(){var w,v,u,t,s=this
if(s.y!=null){s.bPQ(!0)
return}w=s.x
s.a4O()
if(w!=null){v=w.a
u=w.c
t=w.d
s.avq(v,!0,u,w.e,t)}},
aaq(d){return this.cbo(d)},
cbo(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q
var $async$aaq=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmW()?q:null
s=q==null?null:q.b_3(new B.cCJ(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.dq(s,x.Q),$async$aaq)
case 3:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aaq,v)},
N6(){var w=0,v=A.m(x.S),u,t=this,s
var $async$N6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xM(t.r.gD(0)-1),$async$N6)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xM(s),$async$N6)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$N6,v)},
Gm(){var w=0,v=A.m(x.S),u,t=this,s
var $async$Gm=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xM(0),$async$Gm)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xM(s),$async$Gm)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gm,v)},
Yv(d){var w=0,v=A.m(x.H),u=this
var $async$Yv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a3F(d),$async$Yv)
case 2:return A.k(null,v)}})
return A.l($async$Yv,v)},
a3F(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a3F=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmW()?l:null
t.ch=d
w=k!=null?3:4
break
case 3:s=d.a
r=d.gzQ(0)
q=k.a
p=q.w.Q
p===$&&A.e()
s=s.a-1
o=p[s]
n=q.x.a[s]
s=n.a
p=n.b
w=5
return A.b(B.eUo(q,B.ZB(r,o,new A.al(n.c-s,n.d-p)).nX(0,s,p),D.H,50),$async$a3F)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmW()?l:null
if(s!=null){r=d.a
s.a.ama(r.a)}B.eww(l.gmW()?l:null)
t.au()
case 1:return A.k(u,v)}})
return A.l($async$a3F,v)},
b0Y(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aHY(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.ans(u+t.length,u)},
xM(d){return this.b1u(d)},
b1u(d){var w=0,v=A.m(x.S),u,t=this
var $async$xM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.Yv(t.r.h(0,d)),$async$xM)
case 3:u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$xM,v)},
ce3(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.b0Y(f.gc5())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmW()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bX(127,C.H2.M()>>>16&255,C.H2.M()>>>8&255,C.H2.M()&255)
w=w.gmW()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bX(127,C.RB.M()>>>16&255,C.RB.M()>>>8&255,C.RB.M()&255)
for(w=j.r.Bd(0,h.b,h.a),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.ZC(n.c,o.c,m)],l=0;l<1;++l){n=B.ZB(m[l],f,new A.al(r,p))
$.as()
k=new A.cI(D.aH,D.ay,D.aP,D.aS,D.aK)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.cM(new A.ac(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
ai(d,e){this.k2.push(e)
return new B.cCI(this,e)},
U(d,e){return D.c.H(this.k2,e)}}
B.xl.prototype={
aj7(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.Ua(h,h.length,s,s,t.$ti.i("Ua<1>"))
w=D.m.af(e+f,2)
if(g<w){v=d==null
u=t.aj7(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.eqb(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.eqb(u,t.aj7(v?s:d.d,w,f,g,h),t.$ti.c)},
aHY(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.af(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=P.rD
if(t.length!==0){s.c=t
s.d=o}return new A.aXZ(o,t)},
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
Bd(d,e,f){var w=this,v=w.d,u=e-v,t=f-v
if(u>=0&&t>=u&&t<=w.c.length){v=w.c
A.ib(u,t,v.length,null,null)
return A.bV(v,u,t,A.a3(v).c)}return w.b5C(w,e,f)},
gT(d){return new A.oJ(this.ajh().a())},
ajh(){return new A.jz(this.bEF(),this.$ti.i("jz<1>"))},
bEF(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$ajh(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("o<Ua<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.we(q)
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
i6(d,e){var w=this.ajh(),v=w.$ti.i("M.E")
if(e)w=A.I(w,v)
else{w=A.I(w,v)
w.$flags=1
w=w}return w},
bx(d){return this.i6(0,!0)},
n(d,e,f){return A.ay(A.bW("Search results are read-only."))}}
B.Ua.prototype={
gjF(d){return this.b}}
B.aZT.prototype={}
B.EY.prototype={
P(){return"PdfVisibleRenderState."+this.b}}
B.aVU.prototype={
ai(d,e){var w=this
if(w.X$<=0)w.b=w.a.$0()
w.avC(0,e)},
f9(d){var w,v,u=this
if(u.X$<=0)return
w=$.eG
if(w.p4$===D.lF){if(u.c)return
u.c=!0
w.p1$.push(new B.cES(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.au()}}
B.C0.prototype={
gE0(){var w=this.c
return w===$?this.c=new B.aVU(new B.bCQ(this),C.Sl,$.aA()):w},
aJO(d){var w=this,v=w.a
if(v!=null)v.gen().U(0,w.gaJP())
w.a=d
if(d!=null)d.gen().ai(0,w.gaJP())
w.gE0().f9(0)},
bM7(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u)w[u].$0()},
gmW(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.e()}}return w!=null},
b_3(d,e){return this.a.a.c.FT().XU(d,null,!0,e)},
ai(d,e){return this.b.push(e)},
U(d,e){return D.c.H(this.b,e)},
vb(d){var w=this.a
w.toString
return B.Hd(w,null,D.H,d)},
b_l(){var w=this.a
w.toString
return B.eqo(w,D.H,!1,null)},
b_k(){var w=this.a
w.toString
return B.eqn(w,D.H,!1,null)},
ad4(d,e,f){return this.cj4(d,e,f)},
cj4(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$ad4=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.f1(D.G).an(0,e).fz(0,f)
q=q.d
t=q.a
t.toString
t=B.cCT(t,e)
t.toString
q=q.a
q.toString
s=B.MW(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cCY(r,new A.x(t+p.a,q+p.b),f,d),$async$ad4)
case 2:return A.k(null,v)}})
return A.l($async$ad4,v)}}
B.cCn.prototype={
a7C(d){var w=this.x.H(0,d)
if(w!=null)w.m()
w=this.y.H(0,d)
if(w!=null)w.m()},
aoz(){var w,v,u,t
for(w=this.x,v=new A.fh(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}for(v=this.y,u=new A.fh(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.V(0)}w.a9(0)
v.a9(0)},
gas3(){var w,v,u=this,t=u.d
t=A.ct(new A.bo(t,A.N(t).i("bo<1>")),x.S)
w=u.f
t.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=u.w
t.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=u.x
v=A.N(w).i("bx<1,2>")
t.v(0,new A.eV(new A.X(new A.bx(w,v),new B.cCq(),v.i("X<M.E>")),new B.cCr(),v.i("eV<M.E,p>")))
v=u.y
w=A.N(v).i("bx<1,2>")
t.v(0,new A.eV(new A.X(new A.bx(v,w),new B.cCs(),w.i("X<M.E>")),new B.cCt(),w.i("eV<M.E,p>")))
return t},
c_o(d,e){J.b6(this.f.bl(0,d,new B.cCo()),e)},
c0M(d,e,f){var w=this.r
if(w.W(0,d))return!1
w.n(0,d,new A.aXX(f,e))
return!0},
AL(){var w,v,u,t,s=this
s.Uw()
for(w=s.d,v=new A.fh(w,w.r,w.e);v.t();)v.d.V(0)
w.a9(0)
for(w=s.w,v=new A.fh(w,w.r,w.e);v.t();){u=v.d
u.a.V(0)
u.b.V(0)}w.a9(0)
for(w=s.c,v=new A.fh(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
for(w=s.e,v=new A.fh(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
s.aoz()},
aYP(d){return this.aKW(new B.cCu(d))},
aKW(d){var w,v,u,t,s=this,r=s.c,q=A.ct(new A.bo(r,A.N(r).i("bo<1>")),x.S),p=s.e
q.v(0,new A.bo(p,A.N(p).i("bo<1>")))
w=s.d
q.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=s.f
q.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=s.w
q.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=s.x
q.v(0,new A.bo(w,A.N(w).i("bo<1>")))
w=s.y
q.v(0,new A.bo(w,A.N(w).i("bo<1>")))
for(q=A.cc(q,q.r,A.N(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.Ux(v)
u=r.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}u=p.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}s.a7C(v)}},
aSc(d){var w=this.w.H(0,d)
if(w!=null){w.a.V(0)
w.b.V(0)}},
aSd(d,e){var w,v,u=this,t=u.d.H(0,d)
if(t!=null)t.V(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.m()
t=u.y.h(0,d)
if(t!=null)t.m()}u.aSc(d)
w=u.f.H(0,d)
if(w!=null){for(t=J.d0(w),v=t.gT(w);v.t();)v.gC(v).V(0)
t.a9(w)}},
Ux(d){return this.aSd(d,!0)},
Uw(){var w,v,u,t=this
t.a=!1
w=t.gas3()
w=A.I(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.K)(w),++u)t.Ux(w[u])
t.f.a9(0)},
chm(d){var w,v,u,t=this
t.Uw()
t.aoz()
t.aKW(new B.cCz(t,d,new B.cCA()))
w=t.c
w=A.I(new A.bp(w,A.N(w).i("bp<2>")),x.m)
v=t.e
D.c.v(w,new A.bp(v,A.N(v).i("bp<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aX7(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.H(0,d)
if(w!=null)w.m()
v=s.e.H(0,d)
if(v!=null)v.m()
s.a7C(d)
return}v=new B.cCp(A.n(e.gdk(e))+"x"+A.n(e.gbf(e))+"/"+e.gmm().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a7C(d)},
cgy(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.bg(d,new B.cCv(g))
w=new B.cCy()
v=this.c
u=this.e
t=new A.bp(v,A.N(v).i("bp<2>")).bZ(0,0,new B.cCw(w))+new A.bp(u,A.N(u).i("bp<2>")).bZ(0,0,new B.cCx(w))
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.K)(d),++r){q=d[r]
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
B.rQ.prototype={}
B.aog.prototype={
gaqG(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
cg4(d){var w=this.b
if(w!=null)w.V(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cD(A.cM(0,0,w===1?250:1000,0,0),d)},
m(){var w=this.b
return w==null?null:w.V(0)}}
B.aVJ.prototype={}
B.a4D.prototype={
P(){return"_VisiblePageImageKind."+this.b}}
B.Uf.prototype={}
B.cBX.prototype={}
B.qI.prototype={
m(){var w=this.c
if(w!=null)w.m()
this.a.m()}}
B.MU.prototype={}
B.cdg.prototype={
aSx(){var w=this.b
this.b=null
if(w!=null)w.e5(0)},
c1L(){var w,v,u
for(w=this.d,v=new A.fh(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}w.a9(0)}}
B.bCf.prototype={}
B.cCm.prototype={
aVN(d){return new A.jz(this.c9j(d),x.mr)},
c9j(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aVN(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.N(q).i("bp<2>")
q=A.I(new A.bp(q,p),p.i("M.E"))
p=A.a3(q).i("dZ<1>")
q=new A.dZ(q,p)
q=new A.b9(q,q.gD(0),p.i("b9<at.E>"))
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
B.aVH.prototype={
dP(d){return this.f!==d.f}}
B.a2p.prototype={
aj(d,e){return this.b.$2(d,e)},
bm(d){return!0},
Lr(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.c6V.prototype={
gajA(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bB2(new B.c6W(this),A.J(w,x.jy),A.J(w,x.jM),A.J(w,x.ll))}return v},
ch6(){var w,v=this
v.c=D.a4
v.e=v.d=null
w=v.gajA()
w.b.a9(0)
w.c.a9(0)
w.d.a9(0)}}
B.aVT.prototype={
sB(d,e){this.cn(0,B.A1(this.ax,e,null,!1))},
au(){if(this.ay){this.ch=!0
return}this.ae5()},
aZr(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.J9(new B.cER(w),x.P)}}
B.a4p.prototype={
P(){return"_TextSelectionPart."+this.b}}
B.a43.prototype={
P(){return"_SelectedTextVisitResult."+this.b}}
B.K3.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.K3))return!1
return this.a.u(0,e.a)&&this.b===e.b},
auv(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
auu(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
q(d){return C.far.q(0)+"(text: "+this.a.q(0)+", index: "+this.b+")"}}
B.nJ.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.nJ))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aU(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.hn(w.b)^A.hn(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.aFL.prototype={
P(){return"PdfTextSelectionAnchorType."+this.b}}
B.Zy.prototype={
gaU7(){return this.e},
gavo(){var w,v=this,u=v.r
if(u===$){w=v.blq()
v.r!==$&&A.aW()
v.r=w
u=w}return u},
blq(){var w,v,u,t,s,r=this.gaU7()===D.C,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.Zz(D.c.gam(q).a,u+1)
v=v.jI(t)
continue}s=u+1
q.push(new B.Zz(s,s))
v=t}return q},
gb4n(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gavo(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.K)(v),++s)w.push(v[s].gce1().e3(0,new B.bCq(r),t).i5(0,new B.bCr()))
r.w!==$&&A.aW()
r.w=w
q=w}return q},
b4o(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gavo()
v=w.length-1
for(u=0;u<=v;){t=D.m.ie(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.Zy))return!1
return A.fF(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fF(null,null)},
gG(d){var w=this,v=A.e7(w.a)
return A.aU(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aFG.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFG&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.hn(this.a)^D.k.gG(w.a)^D.k.gG(w.b))>>>0}}
B.ZD.prototype={
J(){var w=null,v=x.S
return new B.amQ(new B.cdg(A.ar(v),A.J(v,x.eb)),new A.ch(w,x.at),C.c5V,B.eqk(),B.eqk(),A.DW(w,w,x.md),new B.c_O(A.a([],x.m0)),new B.bCO(new A.re(x.fO)),A.J(v,x.hh),A.ar(x.ez),D.a_,C.la,C.la,C.aoh,D.G,D.W,new B.cCm(A.J(x.K,x.m8)),D.G,C.la,w,w)}}
B.amQ.prototype={
gen(){var w,v,u=this,t=u.e
if(t===$){w=A.hD()
v=$.aA()
u.e!==$&&A.aW()
t=u.e=new B.aVT(u,w,v)}return t},
gajB(){var w=this.k2
return w===$?this.k2=B.elJ(9007199254740991):w},
gkP(){var w=this.a.f.y1
return w==null?this.gajB():w},
gHu(){var w=this.ok
return w===$?this.ok=new B.c6V(this,D.a4):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gkP().a
v.gkP().ai(0,B.cDw(v))
$.zc.gtK().ai(0,v.gaJ3())
w=$.equ+1
$.equ=w
v.q_!==$&&A.bR()
v.q_=w
B.a5x()
w=A.bJ(u,D.H,u,1,u,v)
v.f!==$&&A.bR()
v.f=w
v.TY(u)
v.bXW()
v.aQe()
v.bYC()
v.al7()},
gaku(){this.a.toString
return 4294967295},
aI(d){var w,v,u,t=this
t.aT(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gajB():u
w.U(0,B.cDw(t))
t.k3=t.gkP().a
t.k4=!1
t.gkP().ai(0,B.cDw(t))
t.id.AL()
t.k1.AL()}t.a.toString
t.TY(d)
w=t.a
if(!J.E(w.f.X,v.X))t.aQe()
t.a.toString
w=t.d
if(w!=null)w.gE0().f9(0)},
bXW(){var w,v=this,u=v.a4
if(u!=null)u.a=null
v.a.toString
u=new B.cDA()
v.a4=u
w=v.d
if(w!=null)u.a=w},
aQe(){var w,v=this,u=v.bp
if(u!=null)u.a=null
u=v.a.f.X
if(u==null)u=C.dv1
u=new B.bCU(u.a,0.1,!0,null,u.d)
v.bp=u
w=v.d
if(w!=null)u.a=w},
bYC(){this.a.toString
this.bc=new B.bCW()},
TY(d){return this.bZK(d)},
bZK(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$TY=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.E(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.E(r.ch,o.ch))if(J.E(r.CW,o.CW))if(C.tY.u(0,C.tY))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bH===o.bH){o=J.E(r.X,o.X)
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
if(C.vR!==o){t.id.AL()
t.k1.AL()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.FT()
o.b.H(0,t.gakl())
o.SS()}p=t.a.c
w=6
return A.b(B.a5x(),$async$TY)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.FT()
o.ai(0,t.gakl())
o.me(0)
case 4:t.a3J()
case 1:return A.k(u,v)}})
return A.l($async$TY,v)},
a3J(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a3J=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=t.a.c.FT().c
m=t.w
if(m!=null&&n===m){if(!J.E(t.iw,t.a.c.b)){t.iw=t.a.c.b
m=t.d
if(m!=null)m.gE0().f9(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.E(t.iw,t.a.c.b))if(t.w!=null){m=x.l6.a($.bd.h(0,$.eCv()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.HE(n,m)}else q=null
t.aOm(!1,n)
t.ay=q
p=t.a.c.FT()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cDM())
t.aID()
if(p.d!=null)t.J4(!1)
w=1
break}t.w=o
t.iw=t.a.c.b
m=B.elM(o)
t.p4=m
t.R8=new B.bCw(m,A.ar(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aJO(t)
t.gen().ai(0,t.gaIY())
m=o.y
t.dy=new A.ea(m,m.$ti.i("ea<1>")).d0(t.gbJ2())
m=t.a4
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bp
if(m!=null){r=t.d
r.toString
m.a=r}t.bXM()
if(t.c!=null)t.l(new B.cDN())
t.aID()
t.vN()
case 1:return A.k(u,v)}})
return A.l($async$a3J,v)},
aOm(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.V(0)
t.dy=null
t.boj()
w=t.ry
if(w!=null)w.V(0)
t.ry=null
t.bOj()
if(d){w=t.id
w.Uw()
v=t.k1
v.Uw()
w.AL()
v.AL()}else t.bPn(e)
t.eO=null
t.gHu().ch6()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aL6(w.b,D.Tf)
w.b=A.ar(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a9(0)
w.d=0
w=t.p2
D.c.a9(w.c)
w.d=0
t.rx.a9(0)
if(d){t.xr=null
t.y1.a9(0)}else B.cEi(t,!1)
w=t.CW
w.c.a9(0)
w.c1L()
w.aSx()
w.a=!1
t.S=t.ax=t.ay=null
t.ch=!1
t.gen().U(0,t.gaIY())
w=t.d
if(w!=null)w.aJO(null)
t.w=null},
bVl(d){return this.aOm(d,null)},
bPn(d){var w,v,u,t=this
t.k1.AL()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.E(t.iw,t.a.c.b)){v=d.Q
v===$&&A.e()
v=v.length
u=w.Q
u===$&&A.e()
u=v!==u.length
v=u}if(v){t.id.AL()
return}t.id.chm(d)},
vN(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vN=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.cDI(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.e()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aO.gVx(),$async$vN)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.dq(o,x.H),$async$vN)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.HE(i,o)
o=x.fT
m=o.i("X<M.E>")
l=A.I(new A.X(new A.X(A.a([n-1,n,n+1],x.t),new B.cDE(i),o),new B.cDF(i),m),m.i("M.E"))
q=l
w=J.am(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.bCa(i,q),$async$vN)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a2(g)
A.HL().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.hh(r.a.f.cI.a,null,x.z),$async$vN)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.x3()
$.xP()
j.fK(0)
o=r.ay
if(o==null)o=r.a.r
n=r.HE(i,o)
w=15
return A.b(i.cbk(r.w,new B.cDG(h,j),n),$async$vN)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.e()
w=D.c.cH(h,new B.cDH())?16:17
break
case 16:w=18
return A.b(r.J4(!0),$async$vN)
case 18:case 17:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vN,v)},
aID(){if(this.a.f.k4!=null)A.J9(new B.cDL(this),x.H)},
m(){var w,v=this
v.gkP().U(0,B.cDw(v))
$.zc.gtK().U(0,v.gaJ3())
$.dQr.H(0,v)
w=v.a.c.FT()
w.b.H(0,v.gakl())
w.SS()
v.bVl(!0)
w=v.gajB()
w.y=!0
w.eY()
w=v.bX
if(w!=null){w.x.eG$.H(0,w)
w.Zt()}w=v.a4
if(w!=null)w.a=null
w=v.bp
if(w!=null)w.a=null
w=v.f
w===$&&A.e()
w.m()
w=v.gen()
w.a4$=$.aA()
w.X$=0
v.baj()},
bK2(){return B.ke(this,!1)},
bJB(){var w=this
B.eaH(w)
if(w.d4)B.eqm(w)
w.a.toString
B.ke(w,!1)},
bXM(){this.a.toString
return},
boj(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.V(0)}this.fx=this.fr=null},
bJ3(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wL){for(w=d.y1,w=A.cc(w,w.r,A.N(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.e()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a9(v.c)
v.d=0
d.id.aYP(t)
d.k1.aYP(t)}v=d.z=!0
for(s=a0.b,r=A.N(s),q=new A.bx(s,r.i("bx<1,2>")).gT(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.Ux(k)
n.Ux(k)
j=l.b
i=j instanceof B.ZA&&!j.b
m.aX7(k,i?j.a:null)
n.aX7(k,i?j.a:null)
h=d.gHu()
g=h.gajA()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gc5())===k){h.d=h.e=null
h.c=D.a4}h=d.p4
if(h!=null)h.Fl(k)
p.Fl(k)
o.caa(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bo(s,r.i("bo<1>")).aO(0,new B.cDO(f,e)):v)B.cEi(d,!1)}B.ke(d,!1)}else if(a0 instanceof B.QE)d.J4(!0)},
J4(d){return this.bIi(d)},
bIi(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$J4=A.i(function(e,f){if(e===1)return A.j(f,v)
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
case 3:w=!t.aH5()&&!t.gaGM()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bK(new A.b0($.bd,x.D),x.h):m).a,$async$J4)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaGM())l.a=!1
case 4:A.J9(new B.cDK(l,t,q,p,o.b),x.P)
case 1:return A.k(u,v)}})
return A.l($async$J4,v)},
aH5(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.HE(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaGM(){var w,v=this,u=v.w,t=!0
if(B.eUQ(v))if(u!=null){t=u.Q
t===$&&A.e()
t=t.length===0}if(t)return!1
t=v.ay
w=v.HE(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.e()
if(!t[w-1].gja()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
aBx(){var w=this.CW
if(w.b==null||!this.aH5())return
w.aSx()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.FT(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.aA
if(u==null)u=B.f9G()
return A.v(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.ag
w=w==null?s:w.$3(d,r.r,r.w)
return A.v(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.v(s,new B.ad_(B.eUz(t),new B.cE8(t),C.C0,new B.ag0(new B.cE9(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
blo(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.X
if(B.e7w(m))return D.G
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
return new A.x(p,o)},
afR(d,e,f){var w,v=this.as
v.toString
this.axB(v,d.a[0],e)
w=this.blo(d,f)
if(w.u(0,D.G))return d
v=new A.d8(new Float64Array(16))
v.c_(d)
v.dF(-w.a,-w.b,0,1)
return v},
afQ(d,e){return this.afR(d,null,e)},
bXX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bxy()
u=k.as
if(u==null)u=D.aA
t=k.x
s=k.at
s===$&&A.e()
r=new B.ad1(u,t,s.a,s.c,s.d)
if(k.ch){u=k.gen().a
s=k.as
s.toString
q=B.C_(u,s,0)}else q=D.cC
p=k.as
u=J.E(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bPl()
if(k.cP!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.e()
t.aS(0)
k.cP=null}k.al7()
k.go=k.bc.atV(k.at)
t=k.at
s=k.gen()
k.ZX(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.ad1(d,t,m.a,m.c,m.d)
m=new B.cDS(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aZr(new B.cDT(k,d))
A.J9(new B.cDU(k,w,m),x.P)}else if(n&&u)s.aZr(new B.cDV(k,r,l,q,v))
else if(n||o)A.J9(new B.cDW(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.ama(v)},
aAw(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
amF(){var w=this.fy,v=w.gaG()
if((v==null?null:v.gc8Z())===!0){w=w.gaG()
if(w!=null)w.b4D()}},
bQ3(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a2(s)
A.HL().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.HE(u,w)},
HE(d,e){var w=d.Q
w===$&&A.e()
w=w.length
return w===0?e:D.m.K(e,1,w)},
bwp(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bIw(new A.x(t,s),e,q)
if(p!=null)return p.a}}return null},
bCJ(d,e,f){var w,v,u,t,s=null,r=this.w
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
return new B.aFG(u,B.bAB(f.an(0,new A.x(r,t)),u,new A.al(v.c-r,v.d-t)))}else return s},
bIw(d,e,f){var w,v,u,t,s=1/this.gen().a.a[0]
for(w=d,v=D.G,u=0;u<500;++u){t=this.bCJ(e,f,w)
if(t!=null)return new A.aXL(t,v)
v=new A.x(v.a+s,v.b+0)
w=new A.x(w.a+s,w.b+0)}return null},
akF(){var w=this,v=w.bd
if(v!=null)v.V(0)
w.bd=null
w.bQ=!0
v=w.cI
if(v!=null)v.V(0)
w.a.toString
w.d4=!1},
bOj(){var w,v,u=this
B.aVR(u)
B.amR(u,!1)
w=u.f
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null)w.aS(0)
u.cP=null
w=u.bd
if(w!=null)w.V(0)
u.bd=null
u.bQ=!1
w=u.cI
if(w!=null)w.V(0)
u.cI=null
u.d4=!1
w=u.h6
if(w!=null)w.V(0)
u.h6=null
w=u.a99
if(w!=null)w.V(0)
u.a99=null},
amE(){var w=this,v=w.bd
if(v!=null)v.V(0)
if(w.c==null)return
w.bd=A.cD(D.cR,new B.cDR(w))},
ama(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.J9(new B.cDQ(w),x.H)}},
blp(d,e,f){var w,v,u,t,s,r,q,p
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
bxy(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
if(a5.x==null||a5.as==null)return null
a5.a.toString
w=a5.gen().a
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
for(p=a5.y.ca9(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.K)(p),++m){l=p[m]
k=a5.blp(n[l],u,s)
if(k>0)q.n(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bx<1,2>")
i=o.i("eV<M.E,p>")
h=A.I(new A.eV(new A.X(new A.bx(q,o),new B.cDB(),o.i("X<M.E>")),new B.cDC(),i),i.i("M.E"))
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
return j}a1=new A.bo(q,p.i("bo<1>")).gN(0)
for(w=new A.bx(q,o).gT(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.bx(q,o).i5(0,new B.cDD()).a},
bEr(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bPl(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.e()
v=r.as
if(v==null)v=D.aA
u=w.c.ao(new B.bCo(p,v,!1))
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
p=(p==null?q:p.arp(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.bAU(A.fM(p,v),A.J(v,x.f4))
v.bcn(p)
r.y=v
r.eJ=null
r.eV=!1
r.Q=r.bEr(p,w.a>w.b)
return!0},
al7(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.S
w=s.bp
w.toString
v=s.as
if(v==null)v=D.aA
u=s.x
t=B.eqp(s)
s.a.toString
s.at=w.c18(null,u,t,r,v)},
aE5(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
axB(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.e7w(D.W)){n.X=D.W
return}w=D.W.aW3(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aNI(s,q)
o=n.aNJ(r,q)
n.X=D.W.ak(0,new A.P(p.a,o.a,p.b,o.b))},
ZX(d,e){return this.axB(d,e,null)},
aNI(d,e){var w
A:{if(C.duK===e||C.aod===e||C.duO===e||C.aob===e){w=0
break A}if(C.duM===e||C.aoe===e||C.duQ===e||C.aoc===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
aNJ(d,e){var w
A:{if(C.Si===e||C.aod===e||C.duN===e||C.aoe===e){w=0
break A}if(C.Hs===e||C.aob===e||C.duL===e||C.aoc===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
bks(d){var w,v,u=this,t=d.gaD(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.eqr(u)
u.a.toString
for(s=J.af(u.y.Lx(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.e()
if(B.aVO(u,v,t)!=null)u.a.toString}s=A.I(r,x.l9)
D.c.v(s,q)
return s},
bkt(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gaD()
A.eK(b1,C.fat,x.kz)
w=x.p
v=A.a([],w)
u=a8.gen().a
t=a8.as
t.toString
s=B.C_(u,t,0)
for(u=J.af(a8.y.Lx(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.e()
n=o[q]
m=B.aVO(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.amP(a8,n.gc5(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.af(r.cb_(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.ZB(d.a,n,new A.al(h,f))
a1=B.aVO(a8,new A.ac(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc5()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bWb(d.b)
l.push(A.bEF(new A.uL(a9,new A.kr(new A.oA(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.yJ(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.hZ,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ac(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc5()
o=n.gc5()
j=n.gc5()
v.push(A.bEF(new A.kr(new A.oA(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.yJ(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aL(D.Q,a9,D.bL,D.u,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bWb(d){var w
A:{if(C.Hu===d){w=D.e_
break A}if(C.mO===d||C.zV===d||C.Hv===d){w=D.bD
break A}w=null}return w},
aJ2(){var w,v=this
B.eaG(v,!0,!0)
w=v.ry
if(w!=null)w.V(0)
v.ry=A.cD(D.cR,new B.cDP(v))},
aEO(){var w=this.d_
if(w==null||w.e==null)return null
return A.aBA(w,!0,!1)},
a3X(){var w=this.aEO()
if(w!=null)w.h_()},
a3W(d,e,f){var w=this
w.bO=e
if(w.br!==f){w.br=f
B.ke(w,!1)}},
bKI(d){var w,v,u=B.a3t(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.auu(0,u)&&u.auu(0,v)}else w=!1
if(w)return C.aof
return C.aog}return C.aoh},
a2k(d,e){var w,v,u,t=this
if(t.bAg(d,e))return
w=B.MW(t,d)
w.toString
v=t.bKI(w)
t.a3X()
t.a.toString
switch(e.a){case 0:B.cEi(t,!0)
break
case 2:u=v===C.aog
if(u)t.gWp()
if(u)t.YG(w,t.br)
else B.eqC(t,w,v)
break
case 3:B.eqC(t,w,v)
break}},
bAg(d,e){var w,v,u,t,s
for(w=new A.oJ(this.bz.aVN(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.cjD(new B.bCf(e,new A.x(v-t.a,u-t.b))))return!0}return!1},
bGv(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Gi(n.b,m.b)
if(s===d)return new B.qg(v,u.b,v.c.length)
if(q===d)return new B.qg(r,0,t.b+1)
if(s<d&&d<q){p=B.amP(o,d,!0,new B.cDJ(o))
if(p==null)return null
return new B.qg(p,0,p.b.length)}return null},
a6m(d,e,f){return this.bZb(d,e,f)},
bZb(a0,a1,a2){var w=0,v=A.m(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a6m=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.Bw
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.cDX(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.cDZ(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Gi(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Gi(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.Bw
r=[1]
w=4
break}w=12
return A.b(B.aVP(q,k,!0,null),$async$a6m)
case 12:j=a4
if(!l.$0()){u=C.Bw
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Gi(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Gi(0,o.b))
case 7:if(!l.$0()){u=C.Bw
r=[1]
w=4
break}i=n?C.aBm:C.fuJ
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
return A.l($async$a6m,v)},
Yo(){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m
var $async$Yo=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.eaG(t,!0,!0)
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
return A.b(t.a6m(s,r,new B.cEa(o)),$async$Yo)
case 3:n=e
if(n===C.Bw){u=""
w=1
break}m=D.c.hz(o)
if(n===C.aBm&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aY0(s,r,m)
u=m
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Yo,v)},
gWp(){this.a.toString
return!0},
Gr(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gr=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.e()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.e()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aVP(t,r,!1,null),$async$Gr)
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
return A.b(B.aVP(t,r,!1,null),$async$Gr)
case 10:q=e
if(q==null||q.b.length===0){w=9
break}p=q
w=8
break
case 9:--r
w=7
break
case 8:if(s!=null&&p!=null){m=D.c.gN(s.c).gbt()
o=t.w.Q
o===$&&A.e()
n=s.a-1
t.x1=B.a3t(t,B.elN(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbt()
o=t.w.Q
o===$&&A.e()
m=p.a-1
t.x2=B.a3t(t,B.elN(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.bn=t.ad=t.ag=null
t.az=C.la
t.aH=!0
B.MX(t,!0)
case 1:return A.k(u,v)}})
return A.l($async$Gr,v)},
YG(d,e){return this.b2i(d,e)},
b2i(d,a0){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$YG=A.i(function(a1,a2){if(a1===1)return A.j(a2,v)
for(;;)switch(w){case 0:t=u.y.aoQ(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aVP(u,o+1,!1,null),$async$YG)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.e()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.bAB(new A.x(r+-l,q+-j),k,new A.al(i,h))
f=A.PU(m.d,new B.cEb(g))
if(f==null){w=3
break}t=f.b
h=B.ZB(f.d,k,new A.al(i,h))
e=new A.ac(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.K3(m,t)
u.x2=new B.K3(m,t+f.c-1)
t=m.au2(t)
t=t==null?null:t.f
if(t==null)t=C.mO
u.ad=new B.nJ(e,t,C.vS,m,u.x1.b)
s=u.x2.b
u.ag=new B.nJ(e,t,C.Sk,m,s)
t=u.gen().a.a
s=t[12]
r=t[0]
u.y2=new A.x(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.K)(t),++p
w=2
break
case 4:u.aA=C.la
u.az=C.i3
u.aH=!1
u.b2=a0
u.bn=null
u.aV=!0
u.aJ2()
B.ke(u,!1)
return A.k(null,v)}})
return A.l($async$YG,v)},
PJ(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$PJ=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.Yo(),$async$PJ)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$PJ,v)},
a7P(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$a7P=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.PJ(),$async$a7P)
case 3:q=e
if(q&&t.c!=null&&J.E(s,t.x1)&&J.E(r,t.x2))B.cEi(t,!0)
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a7P,v)},
aXy(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gaD())
if(w==null)return null
v=B.cCT(this,B.eaz(this,e))
if(v==null)return null
return w.fs(v)},
ccs(d,e){var w=d.gaD()
return B.MW(this,A.e2(w.bW(0,null),e))}}
B.atq.prototype={
aU(){this.ba()
this.c1()
this.h4()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfW())
w.bY$=null
w.a_()}}
B.bCR.prototype={}
B.bCS.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.E(e.ch,t.ch))if(J.E(e.CW,t.CW))if(C.tY.u(0,C.tY))if(e.k1===t.k1)if(J.E(e.k4,t.k4))if(J.E(e.ok,t.ok))if(J.E(e.R8,t.R8))if(J.E(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bH===t.bH)if(J.E(e.ag,t.ag))if(J.E(e.aA,t.aA)){v=e.aH
u=t.aH
if(v==null?u==null:v===u)if(C.C0.u(0,C.C0))if(e.cI.u(0,t.cI))w=J.E(e.X,t.X)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aS(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cB.gG(d2)
u=A.hn(d1.f)
t=D.cB.gG(d2)
s=A.hn(C.vR)
r=D.cB.gG(d2)
q=A.hn(C.Si)
p=D.cB.gG(d2)
o=A.hn(C.Hs)
n=D.k.gG(d1.at)
m=D.cB.gG(d2)
l=J.aS(d1.ch)
k=J.aS(d1.CW)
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
c0=J.aS(d1.ag)
c1=J.aS(d1.aA)
c2=D.cB.gG(d2)
c3=J.aS(d1.aH)
c4=D.cB.gG(d2)
c5=D.cB.gG(d2)
c6=D.cB.gG(d2)
c7=D.cB.gG(d2)
c8=D.cB.gG(d2)
c9=C.C0.gG(0)
d0=d1.cI.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cB.gG(d2)^D.cB.gG(d2)^A.hn(A.aC(C.aOy))^J.aS(d1.X)^A.hn(A.aC(C.aOz)))>>>0}}
B.acZ.prototype={}
B.QI.prototype={
P(){return"PdfViewerPart."+this.b}}
B.QJ.prototype={
P(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.C1.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.C1},
gG(d){var w=null
return D.cB.gG(w)^D.m.gG(72)^D.cB.gG(w)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(262144)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(1e5)}}
B.rn.prototype={
P(){return"PdfPageAnchor."+this.b}}
B.ad0.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cB.gG(null)^D.cB.gG(null)}}
B.ZE.prototype={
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
B.bCT.prototype={}
B.aFN.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFN},
gG(d){return A.hn(A.aC(this))}}
B.cDA.prototype={
cea(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmW())return
w=s.a.gen().a
v=new A.d8(new Float64Array(16))
v.c_(w)
v.dF(e.a,e.b,0,1)
w=s.a
w.toString
w=B.A1(w,v,null,!0)
u=s.a.gen()
t=s.a
t.toString
u.cn(0,B.A1(u.ax,B.A1(t,w,null,!0),null,!1))},
b_j(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmW())return
w=u.a.gen().a.a[0]
v=D.k.K(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.ad4(D.a_,f,v)}}
B.bCV.prototype={}
B.ad1.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.ad1&&v.a.u(0,e.a)&&J.E(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.ad2.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.ad2)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aU(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.bCU.prototype={
c18(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.duv||w===C.duu)t=e.gaU7()===D.C?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b4o(g)
r=s>=0?e.gb4n()[s]:e.a[g-1]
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
return new B.bCR(Math.min(A.mG(o),m),m,t,p)},
aXH(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.fcO(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.f6o(e,w))return
if(w!=null&&d!=null){t=e.a.bwp(d,w,a5)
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
B.cCS(l,new A.x(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.a_,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.gen().a.a
p=u[12]
u=u[0]
n=e.a.gen().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dU(l)
j.ey(p/u,m/n,0)
i=A.hD()
i.dF(l[0],l[1],l[2],1)
i.kn(k,k,k,1)
u=new Float64Array(3)
p=new A.dU(u)
p.c_(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.p0(1/k).a
i.dF(p[0],p[1],p[2],1)
p=e.a.gen().a
h=i.LQ(p)
g=e.a.afQ(h,a3.a)
e.a.amF()
u=e.a.gen()
p=e.a
p.toString
u.cn(0,B.A1(u.ax,B.A1(p,g,f,!0),f,!1))}else{u=u.gen().a
g=e.a.afQ(u,a3.a)
e.a.amF()
u=e.a.gen()
p=e.a
p.toString
u.cn(0,B.A1(u.ax,B.A1(p,g,f,!0),f,!1))}}}
B.bCX.prototype={}
B.aFO.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFO},
gG(d){return A.hn(A.aC(this))}}
B.bCW.prototype={
atV(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
if(u!=null&&!(Math.abs(u-t)<0.01))if(u<t){v.push(u)
w=t}else{v.push(t)
w=u}else w=t
if(w<0.0078125){v.push(1)
return v}while(w<r){v.push(w)
w*=2}if(!(Math.abs(w-r)<0.01))v.push(r)
w=D.c.gN(v)
while(w>s){w/=2
D.c.ew(v,0,w)}if(!(Math.abs(w-s)<0.01))D.c.ew(v,0,s)
return v}}
B.bCZ.prototype={
atd(){throw A.y(A.f9("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Fg(){return this.atd()},
aXR(d,e,f,g){return this.atd()},
LY(d,e,f,g,h,i,j,k,l){return this.atd()}}
B.bRJ.prototype={
ql(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
q(d){return this.a}}
B.acQ.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e7(v.a)
v.b!==$&&A.aW()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.acQ)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
cif(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bC4(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.aFz.prototype={
q(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.q(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aFz&&e.a===w.a&&e.b===w.b&&B.avw(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.hn(this.b)^A.hn(this.c))>>>0}}
B.qf.prototype={
P(){return"PdfDestCommand."+this.b},
gbJ(d){return this.c}}
B.tz.prototype={}
B.QE.prototype={$iyO:1}
B.wL.prototype={$iyO:1}
B.aFA.prototype={$iyO:1}
B.aFD.prototype={
q(d){return"PdfException: No password supplied by PasswordProvider."},
$ibF:1}
B.aFI.prototype={}
B.aFE.prototype={
q(d){var w=this,v=w.d.q(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a5(t,",")+"])"}}
B.os.prototype={
P(){return"PdfFontCharset."+this.b},
q(d){return this.b+"("+this.c+")"}}
B.QF.prototype={}
B.yP.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.yP&&e.a===w.a&&J.E(e.b,w.b)&&B.avw(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aS(this.b)^A.hn(this.c))>>>0}}
B.h6.prototype={}
B.bCs.prototype={}
B.QH.prototype={
P(){return"PdfPageRotation."+this.b}}
B.bC1.prototype={
P(){return"PdfAnnotationRenderingMode."+this.b}}
B.EX.prototype={}
B.acW.prototype={
P(){return"PdfPageRenderPriority."+this.b}}
B.K2.prototype={
a83(){return this.a.a83()},
ga8x(d){var w=this.a
return w.ga8x(w)},
gmm(){return this.a.gmm()},
gdk(d){var w=this.a
return w.gdk(w)},
gbf(d){var w=this.a
return w.gbf(w)},
gja(){return this.a.gja()},
LM(){return this.a.LM()},
Mh(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Mh(d,e,f,g,h,i,j,k,l,m,n,o)},
$ih6:1,
$ie8X:1,
gc5(){return this.b}}
B.yQ.prototype={}
B.acX.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.acX&&e.b===this.b},
q(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
gn_(d){return this.a}}
B.ZA.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.ZA&&e.b===this.b},
q(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
gn_(d){return this.a}}
B.aFH.prototype={
gD(d){return this.c.a},
h1(d,e){var w,v,u=this,t=new A.W(!1,!1)
if(!u.w.u(0,t)){u.a9(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.n(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eD(d,e){var w,v,u,t,s,r,q=this,p=q.h1(0,e.gc5())
if(p!=null)return A.dl(p,x.a)
w=q.d
v=w.h(0,e.gc5())
if(v!=null)return v
u=q.w
t=A.ep()
s=x.a
t.sfe(A.e86(new B.bCB(e),s).cS(new B.bCC(q,e,t,u),new B.bCD(q,e,t),s))
s=e.gc5()
r=t.bs()
w.n(0,s,r)
return r},
Fl(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.elL(v)
w.d.H(0,d)},
p(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.ay(A.aX("No elements"))
v.Fl(w.a)}},
aL6(d,e){var w,v,u,t,s,r,q=this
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
t=A.N(v).i("bo<1>")
w.v(0,new A.X(new A.bo(v,t),new B.bCy(q),t.i("X<M.E>")))
q.p(0)},
aSp(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.I(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.K)(w),++u)t.Fl(w[u])
w=t.d
w.cR(w,new B.bCz(t))
return}t.c.a9(0)
t.f.a9(0)
t.d.a9(0)
t.r=0},
a9(d){return this.aSp(0,!1)},
bIA(d,e){var w={},v=e.Q
v===$&&A.e()
w.a=v.length
v=e.y
new A.ea(v,v.$ti.i("ea<1>")).Fw(new B.bCx(w,this),this.gzS(this))}}
B.bCw.prototype={
ciu(d){var w,v=this.a
if(v==null)return
w=d.dj(0)
v.aL6(this.b,w)
this.b=w}}
B.aFJ.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aFJ&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.yR.prototype={
aTQ(d){var w=new A.rL(new Float64Array(2))
w.av8(d.a-this.a,d.b-this.b)
return w},
q(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.yR&&e.a===this.a&&e.b===this.b},
gG(d){return D.k.gG(this.a)^D.k.gG(this.b)},
asU(d,e,f){var w=this,v=(f.gmm().a&1)===1,u=v?f.gbf(f):f.gdk(f),t=v?f.gdk(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.yR(w.b,u-w.a)
case 2:return new B.yR(u-w.a,t-w.b)
case 3:return new B.yR(t-w.b,w.a)}},
chz(d,e){var w=this,v=(e.gmm().a&1)===1,u=v?e.gbf(e):e.gdk(e),t=v?e.gdk(e):e.gbf(e)
switch(d&3){case 0:return w
case 1:return new B.yR(u-w.b,w.a)
case 2:return new B.yR(u-w.a,t-w.b)
case 3:return new B.yR(w.b,t-w.a)}}}
B.jq.prototype={
gbt(){var w=this
return new B.yR((w.a+w.c)/2,(w.b+w.d)/2)},
aSI(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c6r(d){var w,v,u=this,t=d.a,s=d.b
if(u.aSI(t,s,0))return 0
w=D.k.K(t,u.a,u.c)-t
v=D.k.K(s,u.d,u.b)-s
return w*w+v*v},
asU(d,e,f){var w=this,v=(f.gmm().a&1)===1,u=v?f.gbf(f):f.gdk(f),t=v?f.gdk(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.jq(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.jq(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.jq(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.jq&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.k.gG(w.a)^D.k.gG(w.b)^D.k.gG(w.c)^D.k.gG(w.d)},
q(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.QG.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.QG&&e.a===this.a&&B.avw(e.b,this.b)},
gG(d){return A.aU(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.kq.prototype={
MR(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.am(r.d.a)
w=r.d
v=B.f8C(w,A.e0a(B.fdT(),x.mq),new B.bCE(),new B.ro(r,d,0,C.duV,C.adJ,C.Hv))
u=w.a
t=J.Q(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cY(u,v).b)return v-1
return v},
au2(d){var w=this.MR(d)
if(w<0||w>=J.am(this.d.a))return null
return J.oQ(this.d.a,w)},
a6U(d,e,f){return this.c_J(0,e,!0)},
c_J(d,e,f){var $async$a6U=A.i(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.hf(e,p)
n=new A.b0d(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.iI(A.vB(new B.qg(q,l,k)),$async$a6U,v)
case 5:w=3
break
case 4:case 1:return A.iI(null,0,v)
case 2:return A.iI(s.at(-1),1,v)}})
var w=0,v=A.b64($async$a6U,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.b6i(v)},
Gi(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.jt("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.qg(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.kq&&e.a===w.a&&e.b===w.b&&B.avw(e.c,w.c)&&B.avw(e.d,w.d)},
gG(d){var w=this
return A.aU(w.a,w.b,w.c.length,J.am(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lY.prototype={
P(){return"PdfTextDirection."+this.b}}
B.ro.prototype={
gd8(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.avw(e.e,w.e)&&e.gd8(0)===w.gd8(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd8(0))},
gD(d){return this.c}}
B.qg.prototype={
gzQ(d){return B.ZC(this.a.c,this.c,this.b)},
gaUQ(){var w=this.a,v=w.MR(this.b)
if(v<0||v>=J.am(w.d.a))return null
return J.oQ(w.d.a,v)},
gaWQ(){var w=this.a,v=w.MR(this.c-1)
if(v<0||v>=J.am(w.d.a))return null
return J.oQ(w.d.a,v)},
aUi(){return new A.jz(this.c6U(),x.be)},
c6U(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aUi(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.MR(m)
k=w.c
j=n.MR(k-1)
n=n.d.a,s=J.d0(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cY(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.acY(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.qg&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.acY.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.acY&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.bCY.prototype={}
B.aho.prototype={
sD(d,e){A.ay(A.bW("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
n(d,e,f){return A.ay(A.bW("Cannot modify an unmodifiable list"))},
gT(d){var w=this.a,v=this.b,u=v+this.c
A.ib(v,u,w.length,null,null)
w=A.bV(w,v,u,A.a3(w).c)
return new A.b9(w,w.gD(0),w.$ti.i("b9<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kF)","a6<~>()","C(h6)","~(a3o)","bC(aai)","C(QC)","LX(A)","~(yO)","a6<@>()","~(c)","~(yV)","a6<AD>()","O(A,h6,C0,O)","yP(@)","~(n1)","C(na)","C(bg)","~(L<yP>,p)","L<kF>(p,p,p,p)","~(tz?)","~(rm,C)","MA(A,p,p?)","d1(A,S,dy?,rm)","ih(A)","a6<~>(L<+fim,inicio,linha,trecho(p,p,p,c)>)","~(p,p,p,c)","S1(A)","SC(A)","Sy(A)","a0E(A)","a0I(A)","~(yW)","p(kF,kF)","C(Jd)","~(Jd)","c(kF)","na()","p(b1<p,na>,b1<p,na>)","a6<IC?>()","a6<L<na>>(oU)","SD(A)","EW(rm)","K0()","a6<K1?>()","a6<QF?>()","~(yX)","~(yU)","U<h6,p>()","MV(@)","jq(@)","~(zb)","~(Fk)","~(tH)","Py(A,ca<O>,ca<O>)","p(kF)","b1<p,h6>(h6)","C(p,+autoDetect,links,page(C,L<elK>,h6))","C(p,eq9)","Rr(A,hP(hP))","hP(hP)","C(+index,pageNumber,text(a11,p,CU<kq>))","C(kq,L<+bounds,direction,text(jq,lY,c)>)","~(w7,ac,h6)","a6<bC>(tz)","Lx()","a6<kq?>(tz)","EY()","C(b1<p,rQ<O>>)","p(b1<p,rQ<O>>)","C(b1<p,rQ<v7>>)","p(b1<p,rQ<v7>>)","L<EX>()","C(qI?,h6)","C(qI)","p(p,qI)","fW(fW,MU)","0^(0^)<S?>","~(Zy)","p(b1<p,qI>,b1<p,qI>)","p(+page,rect,scale(h6,ac,O),+page,rect,scale(h6,ac,O))","C(+page,rect,scale(h6,ac,O))","a6<kq?>()","C(v7)","h?(x?,x?,QI)","x?(al?,ac,ac?,nJ?,x{margin:O,marginOnBottom:O?,marginOnTop:O?})","Sm()","C(nJ,C0,C1)","h?(A,nJ,QJ)","ac(nJ,C1,x)","h(A,nJ,C1,h,al,x,x)","h?(A,acZ)","C(p,p,tz?)","~(wL)","~(qg)","C(ro)","C(qf)","qf()","C(yO)","yQ(yO)","~(h6?)","~(yQ)","~({keepPinned:C})","a6<kq>()","kq(kq)","C(p,a6<kq>)","p(p,ro)","p(ro,ro)","lY(rL)","lY(p,p)","~(p,p,lY,jq{isNewLine:C,isSpace:C})","p(p,p,lY,jq)","L<+dir,end,start(lY,p,p)>(p,p)","Sl()","c(c)","h(A,S,dy?,rm)","C(ad0,aq,C)"])
B.bgw.prototype={
$1(d){return x.f.b(d)?A.bQ(d,x.N,x.z):D.bJ},
$S:454}
B.bgz.prototype={
$1(d){return d.c.length!==0||J.c_(d.a)},
$S:1186}
B.bgA.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1187}
B.bgy.prototype={
$1(d){return J.am(d)===this.a.length},
$S:156}
B.dWI.prototype={
$0(){var w=0,v=A.m(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.AN("artigo_estudo_conteudo/"+k+"/"+j),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.e73(A.bQ(p,x.N,x.z))
if(o.gnV()){$.ebo.n(0,q.c,o)
B.auq(k,j)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.auq(k,j),$async$$0)
case 8:n=e
j=n
k=j==null?B.edh(k,q.d):j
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
k=B.edh(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.erI.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+39}
B.cEU.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.bO(d,D.bq)
k=k==null?l:k.gbV()
w=(k==null?D.aM:k).b0(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
o=new A.ao(20,20)
n=new A.av(D.f.j(0.09),1,D.B,-1)
u.push(A.v(l,G.jK(p,l,l,new A.u(!0,K.kB,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.t(D.y,l,new A.br(n,n,n,n),new A.aB(o,o,o,o),l,l,D.l),l,l,l,l,D.ee,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.w(t,D.as,l,D.d,D.e,0,D.j)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.K)(u),++q)t.push(new A.aa(k,l,u[q],l))
return A.cF(D.aG,t,D.aX,l,12,12)},
$S:453}
B.bsp.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.k.K(t*0.74,220,360),r=this.a,q=r.gR_(),p=x.O,o=this.b
if(o.length===0){r=r.gR_()
r=A.aQ(A.w(A.a([F.a4B,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.e9W,D.I,u,u)],x.p),D.i,u,D.d,D.F,0,D.j),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gR_()
w=new E.ai0(new A.oo(o,D.cT,D.v,D.m.K(D.k.a6(t*2),480,1080),D.jy,"Cena que representa o exemplo do "+r.gaLO(),u,F.YN,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.un.j(0.88)
w=A.q(999)
v=x.p
return new A.aa(u,s,new A.aL(D.Q,u,D.bL,D.u,A.a([new A.ft(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b60,r,u),A.bb(u,new E.r3(A.v(u,A.G(A.a([new E.a_7(A.an(BH.mn,D.f,u,u,u,15),u),new A.aa(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ae(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.V,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.i,u,D.d,D.F,0,u),D.h,u,u,new A.t(o,u,u,w,u,u,D.l),u,u,u,u,AH.fv,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:153}
B.dOD.prototype={
$1(d){return d.a.length!==0},
$S:z+17}
B.dXI.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("artigo_estudo_conteudo").av(0,"artigo_numero, grifo_pronto").a8("lei_slug",this.a).a8("ativo",!0).bi(0,"artigo_numero",!0).cO(d,e).aB(0,D.bd)},
$S:104}
B.bu4.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dUG.prototype={
$1(d){var w=null,v=x.p,u=A.G(A.a([C.bba,A.be(w,w,w,w,B7.ew,w,C.fh5,new B.dUF(d),w,w,w,"Fechar",w)],v),D.i,w,D.d,D.e,0,w),t=this.a,s=t.b,r=A.cF(D.aG,A.a([B.b6f(B.c0s(s),B.agX(s)),B.b6f("Import\xe2ncia "+B.e8i(t.c).toLowerCase(),D.f)],v),D.aX,w,7,7),q=B.agX(s).j(0.18),p=A.q(16)
s=A.ai(B.agX(s).j(0.55),1)
return A.cp(!0,A.dp(new A.B(C.b85,A.w(A.a([u,r,D.a8,A.v(w,A.d(t.a,w,w,w,w,w,C.ebN,w,w,w),D.h,w,w,new A.t(q,w,s,p,w,w,D.l),w,w,w,w,D.hz,w,w,1/0),D.a8,A.d(t.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a8,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ae(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.F,0,D.j),w),w,D.E,w,w,w,w,!1,D.C),D.W,!1)},
$S:59}
B.dUF.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cq0.prototype={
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
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.K)(u),++r)v.push(new A.aa(p,q,u[r],q))
return A.cF(D.aG,v,D.aX,q,12,12)},
$S:453}
B.cdQ.prototype={
$3(d,e,f){return A.fp(A.f2(f,new A.x(0,10*(1-e))),null,e)},
$S:91}
B.c8U.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.bO(d,D.bq)
w=w==null?r:w.gbV()
v=(w==null?D.aM:w).b0(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.alG(u,w.e,w.f,w.r,r)
s=new B.alG(u,w.w,w.x,w.y,r)
if(v)return A.w(A.a([t,C.dkZ,s],x.p),D.as,r,D.d,D.e,0,D.j)
return A.G(A.a([A.a1(t,1),C.dmy,A.a1(s,1)],x.p),D.n,r,D.d,D.e,0,r)},
$S:139}
B.cq6.prototype={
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
s.push(A.G(A.a([new A.aN(1,D.O,r,p),D.U,new A.aN(1,D.O,q,p)],o),D.n,p,D.d,D.e,0,p))
D.c.v(v,s)}return A.w(v,D.i,p,D.d,D.e,0,D.j)},
$S:109}
B.cdR.prototype={
$3(d,e,f){return A.fp(A.f2(f,new A.x(0,10*(1-e))),null,e)},
$S:91}
B.dEi.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dEj.prototype={
$2(d,e){var w=x.e
return new A.dK(e,!1,A.hj(d,new A.aY(e,new A.aM(C.djH,D.G,w),w.i("aY<bt.T>")),null,!0),null)},
$S:69}
B.dEh.prototype={
$0(){var w=this.a
return w.l(new B.dEg(w,this.b))},
$S:0}
B.dEg.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cLv.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.a1(C.efA,s?4:1)],r)
if(s)D.c.v(q,A.a([Ak.tf,C.bav],r))
q=A.a([A.G(q,D.i,t,D.d,D.e,0,t),D.Z],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aTX(u,w[v],s,t),D.z],r))}return A.w(q,D.i,t,D.d,D.e,0,D.j)},
$S:109}
B.dVF.prototype={
$1(d){return D.b.p(d)},
$S:6}
B.dVG.prototype={
$1(d){return d.length!==0},
$S:1}
B.dVH.prototype={
$1(d){return!R.eui(d)},
$S:1}
B.bqL.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:320}
B.bqM.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.d0I.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.b1(w,"",x.gc)},
$S:1194}
B.bqN.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.p(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dUM.prototype={
$3(d,e,f){return new B.Py(this.a,null)},
$C:"$3",
$R:3,
$S:z+54}
B.dUN.prototype={
$4(d,e,f,g){var w=x.e
return A.hj(g,new A.aY(A.ds(D.ax,e,null),new A.aM(D.l_,D.G,w),w.i("aY<bt.T>")),null,!0)},
$S:108}
B.cpB.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cpC.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cpG.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cpH.prototype={
$0(){var w=this.a
return w.l(new B.cpF(w,this.b))},
$S:0}
B.cpF.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cpI.prototype={
$0(){var w=this.a
return w.l(new B.cpE(w,this.b))},
$S:0}
B.cpE.prototype={
$0(){var w=this.a,v=w.gJX(),u=A.a3(v).i("X<1>")
v=A.I(new A.X(v,new B.cpD(this.b),u),u.i("M.E"))
return w.r=v},
$S:0}
B.cpD.prototype={
$1(d){return d!==this.a},
$S:1}
B.cpJ.prototype={
$0(){var w=this.a
return w.a2X(w.e.a.a)},
$S:0}
B.cpK.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cpL.prototype={
$0(){return this.a.a2X(this.b)},
$S:0}
B.cpM.prototype={
$0(){var w=this.a.gaD7()
A.ag(this.b,!1).aK(new B.aew(C.WC,w))
return null},
$S:0}
B.cpN.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cpO.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.p(v).length!==0)w.a2X(v)
w=w.gaD7()
A.ag(this.b,!1).aK(new B.aew(C.aBT,w))},
$S:0}
B.e1m.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kF(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+19}
B.e1k.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dSW(w[v])
t=D.b.cc(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.anK([w[t+i-1]+1,s,v,v])}}r=B.dSW(D.c.a5(w," "))
q=D.b.cc(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.K(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.anK([D.m.K(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1195}
B.e1l.prototype={
$1(d){return d.length!==0},
$S:1}
B.e59.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:449}
B.e4M.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:449}
B.e4N.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.e4O.prototype={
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
$S:1197}
B.e4P.prototype={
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
B.e0V.prototype={
$2(d,e){return d+e},
$S:44}
B.dKo.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dKp.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dKe.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcq()
w.y=v.gbF(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.dKf.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dKh.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.dKi.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.dKg(w))},
$S:0}
B.dKg.prototype={
$0(){return this.a.as=-1},
$S:0}
B.dKd.prototype={
$2(d,e){return D.aW},
$S:11}
B.dKc.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.q(999),r=v.b,q=r.a.w?u:new B.dKb(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.q(999),n=A.ai(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aG(!1,s,!0,A.i5(D.v,A.d(m.b,u,u,u,u,u,A.ae(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),D.h,u,D.ce,new A.t(p,u,n,o,u,u,D.l),A_.dS,u,u,u,u,D.nF,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:277}
B.dKb.prototype={
$0(){var w=this.b
return this.a.a2M(w,this.c[w].a)},
$S:0}
B.dKu.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.c4P(D.bU.j(0.2),Al.nb,v.c-1,D.bG)
w=v.d
if(w>=0&&d!==w)return v.b.cd(D.f.j(0.48))
return v.b},
$S:1198}
B.dKt.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bD(s,s,s,s,s,s,s,s,s,C.UA,t.d),A.bD(s,s,s,s,s,s,s,s,s,A.ae(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.I(new A.X(w,new B.dKq(q),A.a3(w).i("X<1>")),x.dm)
v=t.r
D.c.v(w,new A.X(v,new B.dKr(q),A.a3(v).i("X<1>")))
v=t.a.a.at
D.c.v(w,new A.X(v,new B.dKs(q),A.a3(v).i("X<1>")))
D.c.v(n,B.eeH(o.a,D.bV,w))
u=A.bD(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.flC:s
return A.eQ(u,p,s,s,r.$1(q),s)},
$S:1199}
B.dKq.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dKr.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dKs.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dKn.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.qa(D.ij,w.r,v,v,new B.dKk(u),v,v,v,v,new B.dKl(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:448}
B.dKk.prototype={
$1(d){var w=this.a
w.b=d.geo()
w.a=new A.aD(Date.now(),0,!1)},
$S:73}
B.dKl.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geo().an(0,d).gdw()>14)return
if(D.m.af(new A.aD(Date.now(),0,!1).c7(a0).a,1000)>450)return
e=g.c
w=B.a5H(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bD(f,f,f,f,f,f,f,f,f,C.UA,v),C.awh],s))
v=g.b
u=v.a.r
s=g.f
q=A.a3(u).i("X<1>")
u=A.I(new A.X(u,new B.dKj(s),q),q.i("M.E"))
D.c.v(r,B.eeH(e,D.bV,u))
e=A.bD(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a0(x.in).w
u=A.bO(u,D.bq)
u=u==null?f:u.gbV()
p=A.lD(f,D.c6,f,f,f,e,D.ah,r,f,u==null?D.aM:u,D.bE)
p.Fr(g.w.b)
e=w.length
o=D.m.K(p.fJ(a1.geo()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dKm()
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
$S:135}
B.dKj.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dKm.prototype={
$1(d){var w=A.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.cF1.prototype={
$4(d,e,f,g){return this.a.b9(A.d6(new A.ac(d,e,d+f,e+g),D.SE),this.b)},
$S:1201}
B.bbN.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dRE.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dRF.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dWB.prototype={
$0(){var w=0,v=A.m(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.AN("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.b5Z(p,"cache",D.cz,"")
if(o.gnV()){$.dP7.n(0,q.c,o)
B.V4(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.V4(k,j),$async$$0)
case 8:n=e
if(n.gnV()){u=n
r=[1]
w=5
break}w=9
return A.b(B.b5w(k,q.d),$async$$0)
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
k=B.b5w(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.erH.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+12}
B.d0u.prototype={
$0(){var w=this.a.a,v=w.d
return B.f3A(w.e,w.r,v)},
$S:z+12}
B.d0v.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.d0w.prototype={
$1(d){var w=null,v=A.q(16)
return A.v(w,w,D.h,w,w,new A.t(D.y,w,A.ai(D.a0,1),v,w,w,D.l),w,d,w,w,w,w,w,w)},
$S:1202}
B.d0x.prototype={
$0(){return this.a.bL3(this.b)},
$S:0}
B.d0y.prototype={
$0(){var w=this.a
return w.aH0(w.r-1)},
$S:0}
B.d0z.prototype={
$0(){var w=this.a.c
w.toString
return A.dt(w)},
$S:0}
B.d0A.prototype={
$0(){var w=this.a
return w.aH0(w.r+1)},
$S:0}
B.d0C.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.d0E.prototype={
$1(d){var w=this.a
return w.l(new B.d0B(w,d))},
$S:26}
B.d0B.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d0D.prototype={
$2(d,e){return this.a.bLc(this.b.b[e],e,this.c)},
$S:27}
B.dJk.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dJl.prototype={
$0(){var w=this.a.a
return C7.Ry(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.e0P.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dPu.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:14}
B.dPt.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:14}
B.bWb.prototype={
$0(){A.cw("jurisprudencia_profunda")
var w=this.a
return Bu.eR_(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+65}
B.bXo.prototype={
$0(){A.cw("artigo_praticar_cp")
return BV.eRt(this.a.c)},
$S:z+86}
B.bXp.prototype={
$0(){var w,v="praticar_artigo"
A.cw(v)
w=this.a
A.cw(v)
return BZ.eRs(w.d,w.c,C_.aNS[w.e])},
$S:z+113}
B.duM.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.duL(w))},
$S:23}
B.duL.prototype={
$0(){return this.a.at=!0},
$S:0}
B.du1.prototype={
$0(){return null},
$S:12}
B.du2.prototype={
$1(d){return null},
$S:13}
B.dtQ.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.e()
if(v.length<=80)u.bxv()
u.a01(w)},
$S:12}
B.dtZ.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.af(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.p(w.a).length!==0&&v>=1)q.a.push(new A.aYl(e,v,D.b.p(w.a)))
q.$2(w.c,t)}},
$S:z+18}
B.du_.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.du0.prototype={
$0(){return this.a.dy=C.adI},
$S:0}
B.dtS.prototype={
$0(){},
$S:0}
B.dtR.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dui.prototype={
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
p=D.k.a6(384*J.eEJ(q)/J.eEP(q))
w=7
return A.b(B.Zx(q,C.vR,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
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
$S:1203}
B.duq.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.duf.prototype={
$4(d,e,f,g){var w=e.gdk(e)
return B.f5R(e.gbf(e),g,w)},
$C:"$4",
$R:4,
$S:z+13}
B.due.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.du9(w,d))
if(!w.y){w.x=d
A.bi().b6(new B.dua(w,d),x.y)}}},
$S:115}
B.du9.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dua.prototype={
$1(d){return d.aN("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:447}
B.duc.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.e()
if(!B.evL(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cX(0,!1)}t.l(new B.dub(t,d))},
$S:z+20}
B.dub.prototype={
$0(){var w=this.b.Q
w===$&&A.e()
return this.a.r=w.length},
$S:0}
B.dud.prototype={
$2(d,e){if(e)this.a.bg0()},
$S:z+21}
B.dug.prototype={
$3(d,e,f){return new B.MA(null)},
$C:"$3",
$R:3,
$S:z+22}
B.duh.prototype={
$4(d,e,f,g){var w=null
return A.aQ(new A.B(D.c1,A.w(A.a([C.btP,D.a8,C.eqO,D.M,C.ef4,D.J,A.cE(D.cL,w,new B.du8(this.a),w)],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+23}
B.du8.prototype={
$0(){var w=this.a
return w.l(new B.du7(w))},
$S:0}
B.du7.prototype={
$0(){return this.a.CW++},
$S:0}
B.du6.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.d3(w,D.t,!0,w,!0,D.u,w,A.d5(),v,w,w,w,w,w,2,A.eq(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,D.iD,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.du3(d),w,!1,w,w,!1,w,!0,w,D.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b1,w,w,w,w)
return AX.mM(A.a([A.du(Bj.om,w,w,w,new B.du4(d),w,w),A.cE(C.ekW,w,new B.du5(d,v),w)],x.p),w,u,w,w,C.elh)},
$S:z+24}
B.du3.prototype={
$1(d){var w=A.ba(d,null)
A.ag(this.a,!1).aK(w)
return null},
$S:3}
B.du4.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.du5.prototype={
$0(){var w=A.ba(this.b.a.a,null)
A.ag(this.a,!1).aK(w)
return null},
$S:0}
B.dun.prototype={
$1(d){var w=this.a
return w.l(new B.dum(w,d))},
$S:1205}
B.dum.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.duo.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b9
return A.ix(!1,new A.P(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dul(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.x,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,B4.aws,w,w,w),w)},
$S:236}
B.dul.prototype={
$0(){return this.a.d.vb(this.b.b)},
$S:0}
B.dup.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.q(8),q=t?D.o:B9.dR
q=A.ai(q,t?3:1)
r=A.v(w,A.uQ(new B.duj(),u.bVA(v),x.cw),D.a1,w,C.aJe,new A.t(D.f,w,q,r,w,w,D.l),w,w,w,w,w,w,w,160)
q=t?D.f:D.no
return new A.B(D.fR,A.cd(w,A.w(A.a([r,D.ai,A.d("P\xe1gina "+s,w,w,w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.i,w,D.d,D.e,0,D.j),D.E,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.duk(u,v),w,w,w,w,w,w,w,w,w,w,w,!1,D.at),w)},
$S:89}
B.duk.prototype={
$0(){return this.a.d.vb(this.b)},
$S:0}
B.duj.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dVb
return A.emg(D.v,w,w,w,w,D.jy,D.cT,w,v,!1,!1,!1,w,D.mt,1,w)},
$S:1207}
B.dtU.prototype={
$1(d){var w=D.b.p(d),v=this.a
if(w.length===0)v.gtb().a4O()
else v.gtb().b4w(w,v.f)},
$S:3}
B.dtV.prototype={
$1(d){return this.a.gtb().Gm()},
$S:3}
B.dtW.prototype={
$0(){return this.a.gtb().N6()},
$S:0}
B.dtX.prototype={
$0(){return this.a.gtb().Gm()},
$S:0}
B.dtY.prototype={
$0(){var w=this.a
return w.l(new B.dtT(w))},
$S:0}
B.dtT.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cn(0,D.bO)
w.gtb().a4O()},
$S:0}
B.duv.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.duw.prototype={
$0(){var w=this.a
return w.l(new B.duu(w))},
$S:0}
B.duu.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.dux.prototype={
$0(){var w=this.a
return w.l(new B.dut(w))},
$S:0}
B.dut.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.duD.prototype={
$0(){return this.a.d.b_k()},
$S:0}
B.duE.prototype={
$0(){return this.a.d.b_l()},
$S:0}
B.duF.prototype={
$1(d){var w=this.a
return w.l(new B.dus(w,d))},
$S:445}
B.dus.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.duG.prototype={
$0(){var w=this.a
return w.d.vb(w.f-1)},
$S:0}
B.duH.prototype={
$0(){var w=this.a
return w.d.vb(w.f+1)},
$S:0}
B.duI.prototype={
$0(){return this.a.Dl(!1)},
$S:0}
B.duJ.prototype={
$0(){return this.a.Dl(!0)},
$S:0}
B.duK.prototype={
$0(){var w=this.a
return w.d.vb(w.f-1)},
$S:0}
B.duy.prototype={
$1(d){return this.b06(d)},
b06(d){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d?u.a.f:0
r=u.a
r.l(new B.dur(r,s))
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
$S:252}
B.dur.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.duz.prototype={
$0(){var w=this.a
return w.d.vb(w.w)},
$S:0}
B.duA.prototype={
$0(){return this.a.d.b_k()},
$S:0}
B.duB.prototype={
$0(){return this.a.d.b_l()},
$S:0}
B.duC.prototype={
$0(){var w=this.a
return w.d.vb(w.f+1)},
$S:0}
B.cVt.prototype={
$1(d){return d===this.a.gcu()},
$S:116}
B.cVu.prototype={
$1(d){return d.a==="Art. 250"},
$S:116}
B.cVa.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cVb.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cVc.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.tJ(v,0.32,D.iz,D.ce,D.eu)},
$S:5}
B.cVh.prototype={
$1(d){var w=A.V("[^a-z0-9]",!0,!1,!1,!1)
return A.a4(d.toLowerCase(),w,"")},
$S:6}
B.cUY.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cUe.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cUf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.h_()},
$S:5}
B.cVv.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cn(0,D.bO)
w.k1=C.QG
w.k2=-1},
$S:0}
B.cVg.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cVz.prototype={
$0(){var w=this.a
w.k2=D.m.a3(w.k2+this.b,w.k1.length)},
$S:0}
B.cVC.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.tJ(v,0.3,D.iz,D.ax,A.ad(w,D.ak,x.w).w.ax?D.a_:D.eu)},
$S:5}
B.cUZ.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lz
w.cx=""}},
$S:0}
B.cV_.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cW2.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbF(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cVf.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cVk.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cVj())},
$S:23}
B.cVj.prototype={
$0(){},
$S:0}
B.cVl.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.Q(r)
p=A.rT(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bh(q.h(r,m.gag7()))
m.r=p==null?"":p
p=A.je(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.je(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcu().a))
if(p===!0)m.z=A.dX([m.gcu().a],x.N)
w=A.bh(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcu().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.af(x.j.a(D.R.bw(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.b6(v,B.ek_(A.bQ(u,p,o)))}v=v
r=A.a3(v).i("X<1>")
v=A.I(new A.X(v,new B.cVi(),r),r.i("M.E"))
m.Q=v
if(D.c.gbA(v))m.z=A.dX([m.gcu().a],p)}catch(n){t=A.a2(n)
s=A.ak(n)}},
$S:0}
B.cVi.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cVm.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.ct(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcu().a)
w.e=v}if(t===!1){t=u.a
w=A.ct(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcu().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dX([w.gcu().a],x.N)}if(t===!1)u.a.z=A.ar(x.N)},
$S:0}
B.cVn.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bB(u)?A.ar(w):A.dX([v.gcu().a],w)},
$S:0}
B.cVo.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVr.prototype={
$1(d){var w=null,v=A.ad(d,D.fp,x.w).w,u=this.b,t=A.a([C.ert,D.z,A.d3(w,D.t,!0,w,!0,D.u,w,A.d5(),u,w,w,w,w,w,2,C.bCn,D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ah,w,D.b1,w,w,w,w),D.z,A.cE(C2.ayM,w,new B.cVp(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.du(C.egK,w,w,w,new B.cVq(u,d),w,w))
return new A.B(new A.P(16,16,16,v.f.d+16),A.w(t,D.i,w,D.d,D.F,0,D.j),w)},
$S:177}
B.cVp.prototype={
$0(){A.ag(this.a,!1).aK(!0)
return null},
$S:0}
B.cVq.prototype={
$0(){this.a.cn(0,D.bO)
A.ag(this.b,!1).aK(!0)},
$S:0}
B.cVs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cUx.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aQ(A.v(w,w,D.h,w,w,new A.t(D.f.j(0.22),w,w,A.q(999),w,w,D.l),w,4,w,D.fR,w,w,w,40),w,w,w),A.G(A.a([A.a1(A.w(A.a([C.evo,A.d(I.fX(v.gcu().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.ho,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.be(w,w,w,w,C.a4u,w,w,new B.cUn(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.i,w,D.d,D.e,0,w),D.J],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.ns(D.du,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cUo(v,d,s)),D.Z],u))
t.push(v.ns(D.co,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.ao,new B.cUp(v,d)))
t.push(D.Z)
t.push(v.ns(C.P3,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cUq(v,d)))
t.push(D.Z)
t.push(v.ns(D.fW,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bU,new B.cUr(v,d)))
t.push(D.Z)
t.push(v.ns(D.v9,"Resumo","Conceitual, Feynman e Cornell",D.ar,new B.cUs(v,d)))
t.push(D.Z)
t.push(v.ns(D.fU,"Perguntar","Tire d\xfavidas com a IA",D.bU,new B.cUt(v,d)))
t.push(D.Z)
t.push(v.ns(D.cn,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aUp,new B.cUu(v,d)))
t.push(D.Z)
t.push(v.ns(D.fX,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.ao,new B.cUv(v,d)))
t.push(D.Z)
t.push(v.ns(Bv.mm,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cF,new B.cUw(v,d)))
return A.r7(D.v,A.v(w,A.cp(!0,A.bw(!0,w,t,w,w,AC.DJ,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XS,w,w,C.fi1,w,w,w,w,w),0.9,w)},
$S:242}
B.cUn.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cUo.prototype={
$0(){var w,v,u
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
u=this.c
C4.a59(v,C5.ejl(null,D.o,D.yS,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cUp.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUm(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUm.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcu()
w.gcu()
return new B.S1(v.a,v.d,u.a,w.gQ_(),null)},
$S:z+27}
B.cUq.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUl(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUl.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.SC(v.a,v.e,w.gcu().a,w.gcu().b,w.gcu().d,w.gcu().c,null)},
$S:z+28}
B.cUr.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aK(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.b6x(s,t.a.c.d,t.gcu().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,D.u,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:2}
B.cUs.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUk(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUk.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Sy(v.a,v.e,w.gcu().a,w.gcu().b,w.gcu().d,w.gcu().c,null)},
$S:z+29}
B.cUt.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
A.xE(v,new B.cUj(w),"")},
$S:0}
B.cUj.prototype={
$0(){var w=this.a.c
w.toString
return A.ag(w,!1).al(A.bm(new B.cUg(),null,x.z))},
$S:0}
B.cUg.prototype={
$1(d){return D.hl},
$S:64}
B.cUu.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUi(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUi.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcu()
w=w.a.c
return new B.a0E(v.r,u.a,w.a,w.e,w.d,A.HE(w),null)},
$S:z+30}
B.cUv.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUh(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUh.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcu()
v=A.a([],x.ka)
t=t.a.e
t=J.af(t)
while(t.t()){u=t.gC(t)
v.push(new A.aXU(u.a,u.c))}return new A.CA(r,s.r,s.a,w.a,v,null)},
$S:442}
B.cUw.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.PF(w.gcu().a+" "+w.gcu().c,"Artigo copiado.")},
$S:0}
B.cUW.prototype={
$1(d){return new B.a0I(this.a,null)},
$S:z+31}
B.cUX.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.r7(D.v,A.v(w,A.cp(!0,A.bw(!0,w,A.a([A.aQ(A.v(w,w,D.h,w,w,new A.t(D.f.j(0.22),w,w,A.q(999),w,w,D.l),w,4,w,D.fR,w,w,w,40),w,w,w),A.G(A.a([A.a1(A.w(A.a([C.ej5,A.d(I.fX(v.gcu().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.ho,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.be(w,w,w,w,C.a4u,w,w,new B.cUS(d),w,w,w,"Fechar praticar",w)],u),D.i,w,D.d,D.e,0,w),D.J,v.ns(D.nQ,"Quest\xf5es","S\xf3 quest\xf5es deste artigo",D.o,new B.cUT(v,d)),D.Z,v.ns(D.mr,"Flashcards","S\xf3 cards deste artigo",D.cq,new B.cUU(v,d)),D.Z,v.ns(D.co,"Li\xe7\xf5es","Aula guiada s\xf3 deste artigo",D.ao,new B.cUV(v,d))],u),w,w,AC.DJ,w,w,D.C,!1),D.W,!1),D.h,w,w,C.XS,w,w,w,w,w,w,w,w),0.9,w)},
$S:242}
B.cUS.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cUT.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUR(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUR.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),0,null)},
$S:z+7}
B.cUU.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUQ(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUQ.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),1,null)},
$S:z+7}
B.cUV.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bm(new B.cUP(w),null,x.z)
A.ag(v,!1).al(w)},
$S:0}
B.cUP.prototype={
$1(d){var w=this.a
return new B.LX(w.a.c,w.gcu(),2,null)},
$S:z+7}
B.cVA.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cVD.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.ar(w):A.dX([v.gcu().a],w)
v.as=null},
$S:0}
B.cUy.prototype={
$1(d){return!this.a.bHt(d,this.b.b)},
$S:z+1}
B.cUz.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cVx.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cVy.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+33}
B.cVd.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cVe.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+34}
B.cV3.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cV4.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lz},
$S:0}
B.cV7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cV0(w,d))},
$S:3}
B.cV0.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cV6.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cV1(w,d))
w.bNH(d)},
$S:3}
B.cV1.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cV5.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cV2(v))
v.c.a0(x.q).f.aR(A.cX(w,w,w,w,w,D.u,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.ab,w,w,w,w,w,w,w,w,w,w))},
$S:3}
B.cV2.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cV8.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cV9.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cVB.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cVw.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lz
w.cx=""},
$S:0}
B.cUO.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ad(d,D.Y,x.w).w,m=this.a,l=x.p,k=A.a([C.elt,D.a8,m.ns(D.nO,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.h9,new B.cUF(m,d)),D.Z,m.ns(B1.v7,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ar,new B.cUG(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bx,new B.aDJ(j,new B.cUH(d,this.c),o)],l))
if(J.c_(m.Q)){j=A.d("Grifos deste artigo ("+J.am(m.Q)+")",o,o,o,o,o,D.bj,o,o,o)
w=A.a([],l)
for(v=J.af(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.mI.h(0,t.d)
s=A.v(o,o,D.h,o,o,new A.t(s==null?o:s.j(0.95),o,o,o,o,o,D.ag),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.x,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.ab(p,new B.cUI(),A.a3(p).i("ab<1,c>")).a5(0," "))
w.push(A.ix(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cUJ(m,d,t),!1,o,o,o,o,o,A.d(D.c.a5(q," \xb7 "),o,2,D.x,o,o,o,o,o,o),o,r,A.be(o,o,o,o,C.a5i,o,o,new B.cUK(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bw(!0,o,w,o,o,o,o,o,D.C,!0)
v=A.a([],l)
for(u=J.bI(m.Q,new B.cUL(),x.N).dj(0),u=A.cc(u,u.r,A.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.du(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cUM(m,d,s),o,o))}v.push(A.du(C.eqg,o,o,o,new B.cUN(m,d),o,o))
D.c.v(k,A.a([D.J,new A.bL(D.a2,o,o,j,o),D.M,new A.b8(C.aJa,w,o),A.cF(D.aG,v,D.aX,o,0,8)],l))}return A.cp(!0,new A.b8(new A.aF(0,1/0,0,n.a.b*0.86),A.dp(new A.B(C.b78,A.w(k,D.i,o,D.d,D.F,0,D.j),o),o,D.E,o,o,o,o,!1,D.C),o),D.W,!0)},
$S:59}
B.cUF.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.l(new B.cUE(w))},
$S:0}
B.cUE.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cUG.prototype={
$0(){A.ag(this.b,!1).aK(null)
this.a.Ha()},
$S:0}
B.cUH.prototype={
$1(d){A.ag(this.a,!1).aK(null)
A.J9(new B.cUD(this.b,d),x.P)},
$S:z+35}
B.cUD.prototype={
$0(){var w=this.a
if(w.e!=null)B.euJ(w,this.b)},
$S:12}
B.cUI.prototype={
$1(d){return"#"+d},
$S:6}
B.cUJ.prototype={
$0(){A.ag(this.b,!1).aK(null)
A.J9(new B.cUC(this.a,this.c),x.H)},
$S:0}
B.cUC.prototype={
$0(){return this.a.vl(this.b)},
$S:2}
B.cUK.prototype={
$0(){var w,v
A.ag(this.b,!1).aK(null)
w=this.a
v=J.bN(w.Q,new B.cUB(this.c))
v=A.I(v,v.$ti.i("M.E"))
w.Tb(v,"Grifo removido")},
$S:0}
B.cUB.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cUL.prototype={
$1(d){return d.d},
$S:z+36}
B.cUM.prototype={
$0(){var w,v,u
A.ag(this.b,!1).aK(null)
w=this.a
v=this.c
u=J.bN(w.Q,new B.cUA(v))
u=A.I(u,u.$ti.i("M.E"))
w.Tb(u,"Grifos "+v+" apagados")},
$S:0}
B.cUA.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cUN.prototype={
$0(){A.ag(this.b,!1).aK(null)
this.a.Tb(C.lz,"Grifos apagados")},
$S:0}
B.cVO.prototype={
$1(d){return this.b_Y(d)},
b_Y(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$$1=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.a
o=p.e
n=A.ct(o,x.N)
if(!n.H(0,p.a.c.a+"-"+p.gcu().a))n.E(0,p.a.c.a+"-"+p.gcu().a)
p.l(new B.cVL(p,n))
u=3
w=6
return A.b(B.a9K(p.a.c.a+"-"+p.gcu().a),$async$$1)
case 6:r=f
if(p.c!=null)p.l(new B.cVM(p,r))
w=7
return A.b(B.b7Q(p.a.c,p.gcu(),J.lN(r,p.a.c.a+"-"+p.gcu().a)),$async$$1)
case 7:u=1
w=5
break
case 3:u=2
m=t.pop()
if(p.c!=null)p.l(new B.cVN(p,o))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$1,v)},
$S:252}
B.cVL.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVM.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVN.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVP.prototype={
$0(){var w=this.a
return w.l(new B.cVK(w))},
$S:0}
B.cVK.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cVQ.prototype={
$0(){var w=this.a
return w.PF(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cVV.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aDL()
w=v.a
w.l(new B.cVJ(w,u))},
$S:0}
B.cVJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cVW.prototype={
$2(d,e){var w,v,u=$.cG(),t=u.gf_(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gIz()||w===v.gR0()){w=u.r||u.w
s=w}}e.toString
return new A.ER(e,s,D.o,72,null)},
$S:1212}
B.cVX.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cVY.prototype={
$2(d,e){var w=$.cG().gf_(),v=this.a,u=!0
if(!v.gmF())if(w!=null){u=w.a
u=u!==v.gIz()&&u!==v.gR0()}if(u)return D.ba
return A.e8F(new B.cVI(v),null,null,!0,null)},
$S:61}
B.cVI.prototype={
$0(){var w=$.aO.b_$.x.h(0,this.a.p4)
if(w!=null)A.tJ(w,0.32,D.iz,D.ce,D.eu)},
$S:0}
B.cW1.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bV.j(0.55)
w=A.w(A.a([A.b4(!1,D.H,!0,v,A.be(v,v,v,v,C.bvO,v,v,new B.cVH(this.a),v,v,v,"Voltar ao topo",v),D.h,D.y,6,v,v,new A.hA(0,new A.av(w,1,D.B,-1)),v,v,D.T),D.Z],x.p),D.dg,v,D.d,D.F,0,D.j)}else w=D.ba
return w},
$S:1213}
B.cVH.prototype={
$0(){return this.a.ok.fn(0,D.ce,D.eu)},
$S:0}
B.cVZ.prototype={
$1(d){return this.a.ak4(1)},
$S:3}
B.cW_.prototype={
$0(){return this.a.ak4(-1)},
$S:0}
B.cW0.prototype={
$0(){return this.a.ak4(1)},
$S:0}
B.cVR.prototype={
$0(){return this.a.H5(1)},
$S:0}
B.cVS.prototype={
$0(){return this.a.H5(-1)},
$S:0}
B.cVT.prototype={
$0(){var w=this.a
return w.l(new B.cVG(w))},
$S:0}
B.cVG.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cVU.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cVE(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cVF(v))
v.Hd(w,u.a)}else if(v.as!=null&&!v.ax)v.bhK(u.a)},
$S:0}
B.cVE.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cVF.prototype={
$0(){return this.a.cy=C.lz},
$S:0}
B.e2m.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a4(v,d,e)},
$S:33}
B.e4r.prototype={
$0(){return this.a},
$S:z+37}
B.e4s.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.eef(d.b,v,t,u,s,r),p=D.m.ac(B.eef(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ac(d.a,e.a)},
$S:z+38}
B.dUh.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
B.dOT.prototype={
$1(d){return d.length>=4},
$S:1}
B.dOU.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:6}
B.dOV.prototype={
b0a(d){var w=0,v=A.m(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a5(f,",")
t=4
w=7
return A.b(r.a.a1(d.d).av(0,q).jb(r.b).c4(120).aB(0,D.bd),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.af(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=T.bbO(g,A.bQ(n,k,j))
J.b6(o,new B.na(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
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
$1(d){return this.b0a(d)},
$S:z+40}
B.dIr.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dIs.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dIt.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dIo.prototype={
$1(d){var w=this.a
return new B.SD(w.a,w.b,null)},
$S:z+41}
B.dIq.prototype={
$0(){return this.a.bio(this.b)},
$S:0}
B.dIp.prototype={
$3(d,e,f){return C.b_u},
$S:71}
B.dIu.prototype={
$0(){return this.a.DY(!0)},
$S:0}
B.dIv.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dIw.prototype={
$0(){return this.a.DY(!0)},
$S:0}
B.dIx.prototype={
$0(){return this.a.DY(!0)},
$S:2}
B.cQH.prototype={
$1(d){var w=this.a
w.l(new B.cQG(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cQG.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.hb(C.a00,this.b,null,null,v.$ti.i("hb<1>"))},
$S:0}
B.cQJ.prototype={
$2(d,e){var w=this.a
w.l(new B.cQE(w,d,e))},
$S:21}
B.cQE.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.hb(C.a00,null,this.b,this.c,v.$ti.i("hb<1>"))},
$S:0}
B.cQI.prototype={
$0(){var w=this.a
w.l(new B.cQF(w))},
$S:0}
B.cQF.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.hb(D.p4,w.b,w.c,w.d,w.$ti)},
$S:0}
B.c56.prototype={
$0(){var w=this.a.a
return w.ke(!w.c)},
$S:0}
B.cLy.prototype={
$2(d,e){var w,v=this,u=v.a,t=u+v.b*d,s=v.c,r=s*0.1,q=new A.ao(r,r),p=new A.bs($.as().r,D.a7,null,null,A.a([],x.v)),o=v.d,n=u+r
p.I(new A.ci(o,n))
p.j3(new A.x(o+r,u),q)
w=v.e
p.I(new A.b2(w-r,u))
p.j3(new A.x(w,n),q)
p.I(new A.b2(w,t))
p.I(new A.b2(v.f.a/2,t-s*0.2*e))
p.I(new A.b2(o,t))
p.I(new A.dw())
return p},
$S:328}
B.ctq.prototype={
$0(){var w=this.a.a
return w.ke(!w.c)},
$S:0}
B.crK.prototype={
$1(d){var w,v
if(d.k(0,D.aI)&&d.k(0,D.aL)){w=this.a.gCK().k3
return A.bX(31,w.M()>>>16&255,w.M()>>>8&255,w.M()&255)}if(d.k(0,D.aL))return null
if(d.k(0,D.aI)){w=this.a.gCK()
v=w.Q
return v==null?w.y:v}return null},
$S:31}
B.bCb.prototype={
$1(d){return d.b},
$S:z+42}
B.bCc.prototype={
$0(){return new B.K0(this.a,A.ar(x.cj))},
$S:z+43}
B.bC9.prototype={
$0(){return this.b_D()},
b_D(){var w=0,v=A.m(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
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
return A.b(m.uz(new B.bC8(j,n,l)),$async$$0)
case 7:q=e
A.HL().$1("PdfDocument initial load: "+m.b.q(0)+" ("+l.gwK()+" ms)")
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
j=j==null?null:j.ap1(A.cM(0,r.c.gEN(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.e5F().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.m(),$async$$0)
case 10:j=j.a
u=j==null?null:j.ap1(A.cM(0,r.c.gEN(),0,0,0))
w=1
break
case 9:n.b2K(q)
j=j.a
u=j==null?null:j.ap1(A.cM(0,r.c.gEN(),0,0,0))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+44}
B.bC8.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.au()
this.a.a=new B.K1(d,e,A.cM(0,this.c.gEN(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1215}
B.bC7.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.SS()
return null},
$S:0}
B.e3_.prototype={
$1(d){return this.b0k(d)},
b0k(d){var w=0,v=A.m(x.ev),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=J
s=D.en
w=3
return A.b($.oP().eD(0,d),$async$$1)
case 3:u=t.nj(s.gcT(f))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1216}
B.bCn.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Mh(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+45}
B.e39.prototype={
$1(d){if($.dQr.a!==0){A.HL().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.HL().$1("pdfrx: Context menu event allowed.")},
$S:15}
B.bD2.prototype={
$0(){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.e9_==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.e9_=k==null?null:k.content}j=b.G
i=B.e8Y("pdfium_worker.js")
h=B.e8Y("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bP(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.e8Y("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bK(new A.b0($.bd,x.j_),x.jk)
j=x.gX.c
n=A.H1(p,"load",new B.bD0(o),!1,j)
m=A.H1(p,"error",new B.bD1(o),!1,j)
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
return A.b(J.a5U(n),$async$$0)
case 8:w=9
return A.b(J.a5U(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.J(x.X,x.z)
j.n(0,"withCredentials",!1)
w=10
return A.b(B.Aa("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
B.bD0.prototype={
$1(d){return this.a.e5(0)},
$S:8}
B.bD1.prototype={
$1(d){return this.a.iu(d)},
$S:8}
B.bD3.prototype={
$1(d){return B.Aa("loadDocumentFromUrl",A.a7(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:440}
B.bD4.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.bD5.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:158}
B.bD6.prototype={
$1(d){var w,v,u,t=this,s=A.J(x.X,x.z)
J.bn(s,"url",t.b.q(0))
J.bn(s,"password",d)
J.bn(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bn(s,"progressCallbackId",u.a)
J.bn(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bn(s,w,v)
J.bn(s,"withCredentials",t.f)
return B.Aa("loadDocumentFromUrl",s)},
$S:440}
B.cCf.prototype={
$0(){return B.Aa("loadOutline",this.a.gU_())},
$S:254}
B.cCg.prototype={
$1(d){return B.eqj(d)},
$S:z+14}
B.cC8.prototype={
$1(d){return B.eqj(d)},
$S:z+14}
B.cCk.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.i(function(a8,a9){if(a8===1)return A.j(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.e()
g=B.eUh(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QE()
if(s.c)A.ay(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.xe(r)
if(!q.gnv())A.ay(q.nj())
q.lU(r)}w=1
break}h=q.Q
f=D.c.i5(g,C.aNt)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].gja())e.push(d)
w=5
return A.b(q.a53(new B.cCh(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.Q(a0)
a1=B.eaw(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a3(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.K)(a1),++a4){a5=a1[a4]
a6=a5.gc5()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aN_(a3,!1)
q.XP(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.X(h,new B.cCi(),A.a3(h).i("X<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.b0($.bd,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cH(q.Q,new B.cCj()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.QE()
if(s.c)A.ay(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.xe(r)
if(!q.gnv())A.ay(q.nj())
q.lU(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:29}
B.cCh.prototype={
$0(){var w=this,v=A.c8(w.a.gU_(),x.X,x.z)
v.n(0,"firstPageIndex",w.b)
v.n(0,"loadedPageIndices",w.c)
v.n(0,"pageIndices",w.d)
v.n(0,"loadUnitDuration",D.m.af(w.e.a,1000))
return B.Aa("loadPagesProgressively",v)},
$S:254}
B.cCi.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cCj.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cCe.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].gja())this.c.push(d)},
$S:26}
B.cCc.prototype={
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
o=p.i("eV<1,p>")
o=A.ct(new A.eV(new A.X(q,new B.cC9(r,s),p.i("X<1>")),new B.cCa(),o),o.i("M.E"))
l=A.I(o,A.N(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a53(new B.cCb(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.Q(k)
j=B.eaw(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a3(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.K)(j),++n){h=j[n]
g=h.gc5()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aN_(i,!r)
f.XP(q.h(k,"missingFonts"))
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:29}
B.cC9.prototype={
$1(d){return!this.a||!this.b[d-1].gja()},
$S:36}
B.cCa.prototype={
$1(d){return d-1},
$S:67}
B.cCb.prototype={
$0(){var w=this.a,v=A.c8(w.gU_(),x.X,x.z),u=this.b
if(u!=null)v.n(0,"pageIndices",u)
w=w.Q
w===$&&A.e()
v.n(0,"currentPagesCount",w.length)
return B.Aa("reloadPages",v)},
$S:254}
B.cCd.prototype={
$0(){var w,v=new A.re(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.e()
if(!(r<w.length))break
u.push(new A.b1(w[r],r,s));++r}v.U5(v,u)
return v},
$S:z+48}
B.cCl.prototype={
$1(d){var w=J.Q(d),v=D.k.ab(A.i3(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.k.ab(A.i3(w.h(d,"rotation"))),r=A.je(w.h(d,"isLoaded")),q=A.i3(w.h(d,"bbLeft"))
w=A.i3(w.h(d,"bbBottom"))
return new B.MV(this.a,v+1,u,t,C.cwP[s],r===!0,q,w)},
$S:z+49}
B.cCB.prototype={
$0(){var w=this.a,v=A.c8(w.a.gU_(),x.X,x.z)
v.n(0,"pageIndex",w.c-1)
return B.Aa("loadText",v)},
$S:254}
B.cCC.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.Q(d)
v=this.a
u=v.w
v=v.x
return new B.jq(A.fr(w.h(d,0))-u,A.fr(w.h(d,1))-v,A.fr(w.h(d,2))-u,A.fr(w.h(d,3))-v)},
$S:z+50}
B.cCD.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.c8(s.gU_(),x.X,x.z)
J.bn(r,"renderId",v.c)
w=v.a
J.bn(r,"priority",w.e.a)
J.bn(r,"pageIndex",t.c-1)
J.bn(r,"x",v.d)
J.bn(r,"y",v.e)
J.bn(r,"width",w.a)
J.bn(r,"height",w.b)
J.bn(r,"fullWidth",w.c)
J.bn(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bn(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bn(r,"toneCurve",new Uint16Array(A.jf(w.a)))
w=v.x
J.bn(r,"preserveVectorArtwork",(w&262144)!==0)
J.bn(r,"invert",t)
J.bn(r,"rotation",0)
J.bn(r,"annotationRenderingMode",v.z.a)
J.bn(r,"flags",w)
J.bn(r,u,J.r(s.b,u))
return B.dTx("renderPage","imageBitmap",r,x.bp)},
$S:1219}
B.cCE.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1220}
B.dT4.prototype={
$1(d){return A.fr(d)},
$S:515}
B.bsQ.prototype={
$0(){},
$S:0}
B.bAZ.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bo(u,A.N(u).i("bo<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.e()
if(u!=null)new B.bB_(v,this.b,w).$1(u)
D.c.em(w)
return A.fM(w,x.S)},
$S:1221}
B.bB_.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.iV(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.K)(w),++s){r=w[s]
q=u[r].h8(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+4}
B.bAX.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:267}
B.bAY.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!p.$1(d.a))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.K)(w),++s){r=w[s]
if(p.$1(u[r]))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+4}
B.bAW.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!d.a.k(0,p))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.K)(w),++s){r=w[s]
if(u[r].k(0,p))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+4}
B.bB0.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:438}
B.bB1.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.c,n=p.a
if(o.$1(d.a)>n.b)return
w=d.d
if(w!=null)for(v=w.length,u=p.b.a,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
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
B.bAV.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbt(),t=v[e].gbt()
v=this.b
w=v?u.a:u.b
return D.k.ac(w,v?t.a:t.b)},
$S:44}
B.bB3.prototype={
$1(d){return new A.b1(d.gc5(),d,x.p4)},
$S:z+56}
B.bB4.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+57}
B.bB5.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+58}
B.e2M.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:67}
B.e2P.prototype={
$2(d,e){var w=null,v=A.a([C.fn5,A.bD(w,w,w,w,w,w,w,w,w,D.bu," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bD(w,w,w,w,w,w,w,w,w,D.tr,u.q(0)))
u=A.Cr(A.pJ(),w,-1,-1,w)
u.ag=new B.e2O()
v.push(A.bD(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return Bg.e9k(A.eQ(A.bD(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.ecX,w))},
$S:z+59}
B.e2O.prototype={
$0(){B.edP("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cCM.prototype={
$1(d){var w=A.aBA(d,!0,!1)
if(w==null)return this.a.a.f
return new A.q9(new B.cCL(this.a),null,w,null)},
$S:24}
B.cCL.prototype={
$2(d,e){return this.a.a.f},
$S:61}
B.cCN.prototype={
$2(d,e){var w,v,u,t=e instanceof A.wt
if(t||e instanceof A.BA){w=this.a
v=w.a
u=e.b
if(v.cd7(v.e,u,t)){w.d.E(0,u)
return D.pw}}else if(e instanceof A.Jx)if(this.a.d.H(0,e.b))return D.pw
return D.px},
$S:297}
B.c_R.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c6r(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:158}
B.c_Q.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:178}
B.c_S.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=p.b,n=o.a,m=!0
if(e<n){w=p.a
v=w.a
if(!(g>v))if(g===v){m=w.b
m=m!=null&&e>=m}else m=!1}if(m)return
if(d>=o.d){p.c.$2(e,Math.min(e+f,n))
return}u=D.m.af(f,2)
t=d*2
s=t+1
o=p.d
r=o.$1(t)
q=o.$1(s)
o=e+u
if(r<=q){p.$4(t,e,u,r)
p.$4(s,o,u,q)}else{p.$4(s,o,u,q)
p.$4(t,e,u,r)}},
$S:1224}
B.c_P.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+61}
B.bCP.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+62}
B.dNE.prototype={
$1(d){return this.b08(d)},
b08(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gaD()
if(!(s instanceof A.ax)){w=1
break}r=A.e2(s.bW(0,null),D.G)
q=s.gO(0)
p=s.gO(0)
o=A.wU(r,A.e2(s.bW(0,null),new A.x(q.a,p.b)))
w=!J.E(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.aai(o))
w=5
return A.b(x.p8.b(r)?r:A.dq(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dND())
case 4:case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:436}
B.dND.prototype={
$0(){},
$S:0}
B.bCu.prototype={
$1(d){return this.a.a+d},
$S:67}
B.bOA.prototype={
$2(d,e){return this.a?d:e},
$S:92}
B.bOB.prototype={
$2(d,e){return this.a?e:d},
$S:92}
B.bCd.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.au()},
$S:0}
B.cCK.prototype={
$0(){return this.a.bjk(this.b)},
$S:0}
B.cCF.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.au()},
$S:37}
B.cCH.prototype={
$1(d){return this.b_W(d)},
b_W(b1){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.x3()
$.xP()
j.fK(0)
b0.cy=!0
i=b1.Q
i===$&&A.e()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.xl(h,null,P.rD,A.N(b0).i("xl<A0.T>"))
b0.w=A.db(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a9(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.au()
w=1
break}g=b0.aIt(b1.Q),i=b0.id,f=A.N(b0).i("o<A0.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc5()
b0.as=g.gc5()
if(a9!==b0.f){w=1
break}if(g.gja())i.E(0,g.gc5())
p=null
w=6
return A.b(b0.aaq(g.gc5()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gc5())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eXs(p,a1,!0)
a4=new A.vF(a4)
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
a5=a5+J.am(o)>=l}else a5=!1
if(a5){n=!0
w=13
break}J.b6(o,m)
w=D.m.a3(J.am(o),128)===0?15:16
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
if(J.am(o)!==0){a7=b0.r.aHY(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.am(o)
a4=b0.r
a5=a4.a
b0.r=new B.xl(a5,a4.aj7(a4.b,0,a5,a6,o),P.rD,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bu(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc5()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gEN()>=a2}else a4=a5
else a4=a5
if(a4){b0.au()
a4=j.b
j.a=a4==null?$.ads.$0():a4}if(a9!==b0.f){w=1
break}if(J.am(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xM(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aIt(b1.Q)
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:z+64}
B.cCG.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wL)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.e()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bo(v,A.N(v).i("bo<1>")).aO(0,u.gdW(u))
v=u}else v=!0
if(v)w.aLv()},
$S:z+8}
B.cCJ.prototype={
$1(d){return this.b_X(d)},
b_X(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n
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
u=B.elM(d).eD(0,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+66}
B.cCI.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.cES.prototype={
$1(d){var w=this.a
w.c=!1
w.f9(0)},
$S:5}
B.bCQ.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eUG(w)
return w==null?C.Sl:w},
$S:z+67}
B.cCq.prototype={
$1(d){return d.b.gaqG()},
$S:z+68}
B.cCr.prototype={
$1(d){return d.a},
$S:z+69}
B.cCs.prototype={
$1(d){return d.b.gaqG()},
$S:z+70}
B.cCt.prototype={
$1(d){return d.a},
$S:z+71}
B.cCo.prototype={
$0(){return A.a([],x.nN)},
$S:z+72}
B.cCu.prototype={
$1(d){return d>this.a},
$S:36}
B.cCA.prototype={
$2(d,e){return d==null||!e.gja()||d.d===A.n(e.gdk(e))+"x"+A.n(e.gbf(e))+"/"+e.gmm().a},
$S:z+73}
B.cCz.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.e()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:36}
B.cCp.prototype={
$1(d){return d.d===this.a},
$S:z+74}
B.cCv.prototype={
$2(d,e){var w=this.a
return J.qQ(w.$1(e),w.$1(d))},
$S:44}
B.cCy.prototype={
$1(d){var w=D.m.ab(d.c*d.d*4)
return w},
$S:1226}
B.cCw.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cCx.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+76}
B.cD1.prototype={
$1(d){this.a.a.toString
return null},
$S:463}
B.cD4.prototype={
$1(d){var w=d.gjg()
return B.eql(this.a,new A.x(-w.a,-w.b),!0)},
$S:435}
B.cD_.prototype={
$1(d){var w=this.a
w.a.toString
B.eUt(w,d)
w.eV=w.eJ!=null&&d.c>0
w.amE()
w.a.toString
return null},
$S:1843}
B.cD0.prototype={
$1(d){var w,v,u,t=this.a
t.akF()
if(!t.eV){w=t.gen().a.a[0]
v=t.at
v===$&&A.e()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eJ=null
if(t.as!=null){w=t.gen()
v=w.a
u=t.as
u.toString
t.eI=B.C_(v,u,0)
t.dh=w.a.a[0]
B.eUu(t)}w=t.aEO()
if((w==null?null:w.gd7())!==!0)t.a3X()
t.a.toString
return null},
$S:464}
B.cD2.prototype={
$3(d,e,f){return B.eUq(this.a,d,e,f)},
$S:z+116}
B.cCU.prototype={
$1(d){return d.dF(0,-this.a.a.f.x2,0,1)},
$S:205}
B.cCV.prototype={
$1(d){return d.dF(0,this.a.a.f.x2,0,1)},
$S:205}
B.cCW.prototype={
$1(d){return d.dF(this.a.a.f.x2,0,0,1)},
$S:205}
B.cCX.prototype={
$1(d){return d.dF(-this.a.a.f.x2,0,0,1)},
$S:205}
B.cCZ.prototype={
$1(d){var w,v=$.ht.dh$
v===$&&A.e()
v=v.a
w=A.N(v).i("bp<2>")
if(new A.bp(v,w).k(0,D.kZ)||new A.bp(v,w).k(0,D.lC))this.a.a.toString
return!1},
$S:435}
B.cD5.prototype={
$1(d){return B.eUs(this.a,d)},
$S:1230}
B.cD3.prototype={
$1(d){return B.eUr(this.a,d)},
$S:1231}
B.cCQ.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.gen()
w=this.a.a
v=w.b
w=w.a
u.cn(0,v.aa(0,w.gB(w)))},
$S:0}
B.cCO.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cCP(d,s),q=t.c,p=q.a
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
s.aS(0)
return}q.b=B.A1(s,w,t.r,!0)
s=s.gen()
q=t.a.a
p=q.b
q=q.a
s.cn(0,p.aa(0,q.gB(q)))},
$S:z+78}
B.cCP.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.x(u.a,u.b).an(0,new A.x(v.a,v.b))
v=new A.d8(new Float64Array(16))
v.c_(d)
v.dF(-w.a,-w.b,0,1)
return v},
$S:1232}
B.cCR.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.eaB(v,B.eUl(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.afR(t,u.a,w)},
$S:1233}
B.c6W.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.cDy.prototype={
$2(d,e){return B.eUI(this.a,d,e)},
$S:333}
B.cDx.prototype={
$0(){var w,v=this.a,u=v.gkP().a,t=!0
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
B.cDe.prototype={
$1(d){return d+1},
$S:67}
B.cDf.prototype={
$2(d,e){var w=this.a.x.a[e-1].h8(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1235}
B.cDg.prototype={
$1(d){return d+1},
$S:67}
B.cDo.prototype={
$1(d){var w=d.gbt().an(0,this.a.gbt()),v=this.b.mQ
return w.a*v.a+w.b*v.b>0},
$S:267}
B.cDp.prototype={
$1(d){var w=d.h8(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:438}
B.cDd.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.iV(t)
if(s!==e.iV(t))return s?-1:1
if(s){w=this.b
v=J.qQ(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.k.ac(B.eqq(d,t),B.eqq(e,t))},
$S:1236}
B.cDh.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+79}
B.cDi.prototype={
$1(d){return!this.a.k(0,d)},
$S:36}
B.cDj.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gdk(e)>w||e.gbf(e)>w)return Math.min(w/e.gdk(e),w/e.gbf(e))
return g},
$S:z+13}
B.cDk.prototype={
$0(){if(this.a.b.k(0,this.b))B.ke(this.c,!1)},
$S:0}
B.cDl.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+80}
B.cDm.prototype={
$1(d){return this.a.b.k(0,d.a.gc5())},
$S:z+81}
B.cDn.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbt().an(0,w[this.b.gc5()-1].gbt()).gpV()},
$S:178}
B.cDc.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:41}
B.cDa.prototype={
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
q=s.h1(0,r)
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
return A.b(s.eD(0,m),$async$$0)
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
B.cDb.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bs()
if(u==null?t==null:u===t)w.H(0,v)},
$S:12}
B.cDu.prototype={
$1(d){return B.eUH(this.a,d)},
$S:432}
B.cDv.prototype={
$1$relayout(d){return B.ke(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1238}
B.cDt.prototype={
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
B.cDq.prototype={
$0(){var w=this
return B.aVN(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cD6.prototype={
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
o=D.k.ab(Math.max(1,D.k.ab(a0.a))*Math.max(1,D.k.ab(a0.b))*12)
a1=q.r
a2=a1===C.Ht
if(a2){a3=b0.gkP().acm(!0)
a4=p
if(a4==null)a4=null
else{a4=a4.c
a4=a4==null?null:a4.e}n=a3+(a4==null?0:a4)
m=o<=n?1:Math.sqrt(n/(a0.a*a0.b*12))
if(m<1)a3=m<0.5||b0.gkP().e>0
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
o=D.k.ab(Math.max(1,D.k.ab(a5))*Math.max(1,D.k.ab(a6))*12)}if(o>b0.gkP().acm(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.cib(!1)}}}a3=b0.gkP()
a4=o
l=a3.aZP(a4,f.b.k(0,d.gc5())&&b0.gkP().e<=b0.gkP().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gaku()
b0.a.toString
a7=q.c
w=7
return A.b(B.Zx(d,C.vR,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.eaF(b0,f.x,d.gc5(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.q_===$&&A.e()
d.gc5()
A.n(j)
e.gwK()}r=[1]
w=5
break}i=new B.qI(k,a0.c,A.n(d.gdk(d))+"x"+A.n(d.gbf(d))+"/"+d.gmm().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.m()
r=[1]
w=5
break}if(!B.eqt(b0,f,d.gc5(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc5())
if(a1!=null)a1.m()
e.n(0,d.gc5(),i)
e=f.x.H(0,d.gc5())
if(e!=null)e.m()
if(f===b0.id)b0.aBx()
e=q.d
if(e!=null){h=0-q.x
b0.q_===$&&A.e()
d.gc5()
D.k.a6(a0.a)
D.k.a6(a0.b)
e.gwK()
if(h>0)D.k.aZ(h/1024,0)}B.ke(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a2(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.eaF(b0,f.x,d.gc5(),q.w,x.i)
f=q.d
if(f!=null){b0.q_===$&&A.e()
d.gc5()
f.gwK()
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
$S:2}
B.cDs.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+83}
B.cDr.prototype={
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
return A.b(B.cD7(k,n,l,q.f,q.e),$async$$0)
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
if(n===k.id)k.aBx()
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
if(n!=null)n.gE0().f9(0)}}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:2}
B.cD8.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a3s(u,v.b))if(!v.c.a){t=v.d
w=t.gc5()
u=u.x.a
u=w<=u.length&&u[t.gc5()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:41}
B.cD9.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.eaF(u,v.c.y,v.d.gc5(),v.e,x.ay)},
$S:0}
B.cDz.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.ke(w,!1)
return null},
$S:0}
B.cEN.prototype={
$1(d){return B.eUW(this.a,d)},
$S:56}
B.cEO.prototype={
$1(d){var w=this.a
B.eqA(w,B.MW(w,d.a))
w.b2=w.br
return null},
$S:30}
B.cEM.prototype={
$1(d){var w=this.a
B.eqA(w,B.MW(w,d.a))
w.aA=C.la
w.aH=!1
B.ke(w,!1)
return null},
$S:39}
B.cEj.prototype={
$0(){return B.MX(this.a,!0)},
$S:0}
B.cEC.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eUZ(w)
w.gWp()
return v.$2(this.b,new B.acZ(!0,d,e,w))},
$S:z+84}
B.cEB.prototype={
$0(){var w=this.b,v=this.a.$3(w.aXy(this.c,w.bn),null,w.b8)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1239}
B.cED.prototype={
$1(d){var w=d instanceof A.dC||d instanceof A.bL
return w},
$S:1240}
B.cEE.prototype={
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
$S:1241}
B.cEk.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.ep()
v=A.ep()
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
if(v.bs()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.x(w.bs(),v.bs()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+85}
B.cEl.prototype={
$1(d){var w=this.a
w.mb=d.acB(this.b)
B.ke(w,!1)},
$S:z+5}
B.cEm.prototype={
$1(d){var w=this.a
w.Ac=d.acB(this.b)
B.ke(w,!1)},
$S:z+5}
B.cEw.prototype={
$1(d){var w=this.a
w.hP=C.hP
B.ke(w,!1)
return null},
$S:66}
B.cEx.prototype={
$1(d){var w=this.a
w.hP=C.la
B.ke(w,!1)
return null},
$S:55}
B.cEy.prototype={
$1(d){var w=this.a
w.hP=C.hP
B.ke(w,!1)
return null},
$S:192}
B.cEu.prototype={
$1(d){return B.eqx(this.a,C.hP,d)},
$S:56}
B.cEv.prototype={
$1(d){return B.eqy(this.a,C.hP,d)},
$S:30}
B.cEt.prototype={
$1(d){return B.eqw(this.a,C.hP,d)},
$S:39}
B.cEn.prototype={
$1(d){var w=this.a
w.i0=d.acB(this.b)
B.ke(w,!1)},
$S:z+5}
B.cEq.prototype={
$1(d){var w=this.a
w.hP=C.i3
B.ke(w,!1)
return null},
$S:66}
B.cEr.prototype={
$1(d){var w=this.a
w.hP=C.la
B.ke(w,!1)
return null},
$S:55}
B.cEs.prototype={
$1(d){var w=this.a
w.hP=C.i3
B.ke(w,!1)
return null},
$S:192}
B.cEo.prototype={
$1(d){return B.eqx(this.a,C.i3,d)},
$S:56}
B.cEp.prototype={
$1(d){return B.eqy(this.a,C.i3,d)},
$S:30}
B.cEA.prototype={
$1(d){return B.eqw(this.a,C.i3,d)},
$S:39}
B.cEz.prototype={
$1(d){var w=this.a
w.jN=d.acB(this.b)
B.ke(w,!1)},
$S:z+5}
B.cEQ.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zV?w.c-w.a:w.d-w.b
return v*this.a.gen().a.a[0]<72},
$S:z+87}
B.cEe.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.EM(this.b,D.D,4,!0)
$.as()
w=A.aE()
w.r=v.b.gB(0)
w.b=D.ay
d.b7(this.b,w)},
$S:333}
B.cEf.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:432}
B.cEI.prototype={
$3(d,e,f){return B.eUS(this.a,d,e,f)},
$S:z+88}
B.cEL.prototype={
$3(d,e,f){return B.eUV(this.a,d,e,f)},
$S:z+89}
B.cEh.prototype={
$2(d,e){var w=null
return A.kC(A.cH(w,w,w,new B.a2p(new B.cEg(this.a,this.b,d),w,w),new A.al(e.b,e.d)),D.a1,w)},
$S:1242}
B.cEg.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bG(s.save())
d.b0(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.eqs(u,d,u.k1,null,!0,D.r6,262144,t*A.ad(this.c,null,x.w).w.b,w)
s.restore()},
$S:333}
B.cEJ.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.q(30),r=A.a([new A.bv(2,D.am,Bf.CA,D.G,8)],x.V)
return A.v(w,A.dR(A.q(30),new A.aa(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.t(w,w,w,s,r,w,D.l),w,w,w,w,w,w,w,w)},
$S:z+90}
B.cEH.prototype={
$2(d,e){return B.eUR(this.a,d,e)},
$S:z+91}
B.cEc.prototype={
$0(){return this.a.f.a7P()},
$S:0}
B.cEd.prototype={
$0(){return this.a.f.Gr()},
$S:0}
B.cEK.prototype={
$0(){var w=this.a
B.aVR(w)
B.MX(w,!0)
return null},
$S:0}
B.cEP.prototype={
$1(d){return B.eUY(this.a,d)},
$S:5}
B.cEG.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.k.K((w-d)/w,0,1)
if(d>e-w)return 600*D.k.K((d-e+w)/w,0,1)
return 0},
$S:92}
B.cEF.prototype={
$1(d){var w=this.a,v=this.b.gen().a.a[0]
return d.dF(-w.a/v,-w.b/v,0,1)},
$S:205}
B.cER.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.au()},
$S:12}
B.bCq.prototype={
$1(d){return this.a.a[d-1]},
$S:431}
B.bCr.prototype={
$2(d,e){return d.jI(e)},
$S:1244}
B.cDM.prototype={
$0(){},
$S:0}
B.cDN.prototype={
$0(){},
$S:0}
B.cDI.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:41}
B.cDE.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.e()
w=d<=w.length}else w=!1
return w},
$S:36}
B.cDF.prototype={
$1(d){var w=this.a.Q
w===$&&A.e()
return!w[d-1].gja()},
$S:36}
B.cDG.prototype={
$3(d,e,f){if(this.a.$0()){A.HL().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gwK()+" ms")
return!0}return!1},
$S:z+92}
B.cDH.prototype={
$1(d){return d.gja()},
$S:z+3}
B.cDL.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.cDO.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:36}
B.cDK.prototype={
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
B.cE8.prototype={
$1(d){var w=this.a
if(d)$.dQr.E(0,w)
else $.dQr.H(0,w)
return null},
$S:7}
B.cE9.prototype={
$2(d,e){var w=this.a
w.d_=d
return A.d9(new B.cE7(w))},
$S:1245}
B.cE7.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.al(a2.b,a2.d)
d.a.toString
v=$.zc.gtK().a
v=v
d.bXX(w)
if(d.x==null)return D.ba
d.a.toString
u=d.gen()
t=d.a
t.toString
s=B.eUB(d)
r=d.at
r===$&&A.e()
t=t.f
q=B.eUw(d)
p=B.eUx(d)
o=B.eUy(d)
n=B.eUC(d)
m=B.eUv(d)
l=B.eUA(d)
if(A.cr()!==D.e8)if(A.cr()!==D.fE)A.cr()
k=d.aNI(2,e)
j=d.aNJ(2,e)
d.gWp()
i=B.aVS(d)?e:B.eV3(d)
h=B.aVS(d)?e:B.eV4(d)
g=B.aVS(d)?e:B.eV2(d)
f=A.dX([D.h_,D.h0],x.hm)
d.a.toString
f.E(0,D.jP)
i=A.kH(A.cd(e,A.cH(e,e,e,new B.a2p(B.eUO(d),B.eUM(d),e),d.x.b),D.qR,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.at),D.Ix,D.ii,e,e,e,e,!0)
j=A.a([new A.eM(v,new B.aaZ(t.f,C.b9E,e,s,A.cd(D.bs,A.cd(D.ij,i,D.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,new B.cE_(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,Bh.auc,!1,D.at),D.E,!1,e,e,new B.cE0(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.cE1(d),e,e,e,new B.cE2(d),e,e,e,e,e,e,e,e,!1,D.at),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.ev(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bkt(a1))
if(d.ch)d.gHu().a.a.toString
if(d.ch)D.c.v(j,d.bks(a1))
if(d.ch)d.gHu().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eUX(d,a1,w,a0!==!1))
return A.qa(D.ii,new B.aVH(d.bz,new A.aL(D.Q,e,D.X,D.u,j,e),e),e,e,new B.cE3(d),new B.cE4(d),new B.cE5(d),e,e,new B.cE6(d))},
$S:334}
B.cE3.prototype={
$1(d){return this.a.a3W(d,d.geo(),d.gdN(d))},
$S:73}
B.cE5.prototype={
$1(d){return this.a.a3W(d,d.geo(),d.gdN(d))},
$S:269}
B.cE6.prototype={
$1(d){return this.a.a3W(d,d.geo(),d.gdN(d))},
$S:135}
B.cE4.prototype={
$1(d){return this.a.a3W(d,d.geo(),d.gdN(d))},
$S:192}
B.cE2.prototype={
$1(d){return this.a.a2k(d.a,C.duX)},
$S:63}
B.cE0.prototype={
$1(d){return this.a.a2k(d.a,C.duY)},
$S:50}
B.cE1.prototype={
$1(d){return this.a.a2k(d.a,C.dv_)},
$S:63}
B.cE_.prototype={
$1(d){return this.a.a2k(d.a,C.duZ)},
$S:243}
B.cDS.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.cDT.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.S=t.bQ3()
t.al7()
w=t.bc
w.toString
v=t.at
v===$&&A.e()
t.go=w.atV(v)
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
B.cCY(u,D.G,v,D.a_)}t.ZX(this.b,Math.max(t.at.a,t.gen().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.Hd(t,null,D.a_,w)},
$S:0}
B.cDU.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmW())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.cDV.prototype={
$0(){var w=this,v=w.a,u=v.bp
if(u!=null)u.aXH(w.e,v.gen().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cP==null)v.aAw(w.e)},
$S:0}
B.cDW.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmW())!==!0}if(u)return
u=v.bp
if(u!=null)u.aXH(w.f,v.gen().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.aAw(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmW())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.cDR.prototype={
$0(){var w=this.a
w.bQ=!1
if(w.d4)B.eqm(w)
B.ke(w,!1)},
$S:0}
B.cDQ.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.cDB.prototype={
$1(d){return d.b>=1},
$S:1247}
B.cDC.prototype={
$1(d){return d.a},
$S:1248}
B.cDD.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1249}
B.cDP.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.cDJ.prototype={
$0(){return B.ke(this.a,!1)},
$S:0}
B.cDX.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.e()
if(v.a.a<=u.length){u=d.b
v=new A.bo(u,A.N(u).i("bo<1>")).aO(0,new B.cDY(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+93}
B.cDY.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:36}
B.cDZ.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.e()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:41}
B.cEa.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+94}
B.cEb.prototype={
$1(d){var w=this.a
return d.d.aSI(w.a,w.b,0)},
$S:z+95}
B.bC3.prototype={
$1(d){return 1-d},
$S:4}
B.bC4.prototype={
$1(d){return D.m.K(D.k.a6((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:67}
B.bC5.prototype={
$1(d){return d.c===this.a},
$S:z+96}
B.bC6.prototype={
$0(){return C.aoa},
$S:z+97}
B.bCh.prototype={
$1(d){return d instanceof B.wL&&d.b.W(0,this.a.gc5())},
$S:z+98}
B.bCg.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc5())
w.toString
return w},
$S:z+99}
B.bCl.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cX(0,d)},
$S:z+100}
B.bCm.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.j4(d,e)},
$S:32}
B.bCi.prototype={
$1(d){if(d.gn_(d).gja())this.a.$1(d.gn_(d))},
$S:z+101}
B.bCj.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.bCk.prototype={
$1(d){return this.a.$1(null)},
$S:148}
B.bCv.prototype={
$1(d){return!(d instanceof B.K2)},
$S:z+3}
B.bCB.prototype={
$0(){return B.e8W(this.a,!1)},
$S:z+103}
B.bCC.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc5()),r=w.c.bs()
if(s==null?r==null:s===r){u.H(0,t.gc5())
if(t.gja()&&w.d.u(0,new A.W(!1,!1))){v.c.n(0,t.gc5(),d)
if(!v.e.W(0,t.gc5()))v.f.E(0,t.gc5())
v.r=v.r+B.elL(d)
v.p(0)}}return d},
$S:z+104}
B.bCD.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc5()),t=this.c.bs()
if(u==null?t==null:u===t)w.H(0,v.gc5())
A.mo(d,e)},
$S:191}
B.bCy.prototype={
$1(d){return!this.a.e.W(0,d)},
$S:36}
B.bCz.prototype={
$2(d,e){return!this.a.e.W(0,d)},
$S:z+105}
B.bCA.prototype={
$2(d,e){return d+96+J.am(e.e)*8},
$S:z+106}
B.bCx.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wL){w=d.a.Q
w===$&&A.e()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.ct(new A.bo(t,A.N(t).i("bo<1>")),x.S),s=u.d,t.v(0,new A.bo(s,A.N(s).i("bo<1>"))),t=A.cc(t,t.r,A.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Fl(r)}w.a=v
for(w=d.b,w=new A.iw(w,w.r,w.e),u=this.b;w.t();)u.Fl(w.d)}},
$S:z+8}
B.bCE.prototype={
$2(d,e){return d.b-e.b},
$S:z+107}
B.bCM.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mO:C.Hu
else return C.zV},
$S:z+108}
B.bCJ.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.Hv
w=this.b
return this.a.$1(w[d].gbt().aTQ(w[e-1].gbt()))},
$S:z+109}
B.bCG.prototype={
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
g.d.push(new B.jq(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.jq(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.jq(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.ql(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.jq(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.jq(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.jq(a0.a,u,a0.c,u))
break}w.ql(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.jq(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.jq(i,p.b,h,p.d))}break}w.ql(0,D.b.Z(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aXH(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+110}
B.bCH.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.eAD().hf(0,D.b.Z(this.b,d,e))
for(w=new A.nZ(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+111}
B.bCI.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbt().aTQ(w.gbt())},
$S:1250}
B.bCL.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.rL(new Float64Array(2))
l.av8(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.c03(t)>1.5){s=v+1
o.push(new A.anE(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.rL(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.anE(l.$1(w),e,u))
return o},
$S:z+112}
B.bCK.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a3(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.ZC(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.ZC(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1251}
B.e2s.prototype={
$0(){return this.b0j(this.b)},
b0j(d){var w=0,v=A.m(d),u,t=this,s,r,q
var $async$$0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("a6<0>").b(s)?s:A.dq(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S(){return this.b.i("a6<0>()")}};(function aliases(){var w=B.asm.prototype
w.b95=w.m
w=B.as8.prototype
w.b8R=w.m
w=B.at9.prototype
w.ba2=w.m
w=B.alz.prototype
w.b7O=w.m
w=B.atq.prototype
w.baj=w.m})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.al_.prototype,"gbEJ","a2X",10)
var q
v(q=B.ar1.prototype,"gaHB","bFL",0)
w(q,"gblN","blO",11)
w(q,"gblP","blQ",32)
w(q,"gblR","blS",46)
w(q,"gblL","blM",47)
v(B.apD.prototype,"gbL1","bL2",0)
u(B,"fbI","eWg",9)
u(B,"fc7","eX3",9)
v(q=B.aqq.prototype,"gaye","bhd",0)
v(q,"gaxX","a_9",2)
v(q,"gbVz","Tu",2)
v(q=B.apx.prototype,"gayi","ayj",0)
v(q,"gbdx","bdy",0)
v(q,"gbuv","buw",0)
w(q,"gbl7","bl8",10)
v(q,"gbR4","aLL",0)
v(q,"gbgE","H8",2)
v(q,"gaD8","Ck",2)
v(q,"gbe8","be9",0)
v(q,"gbeH","beI",0)
v(q,"gbKY","bKZ",0)
w(q,"gbhM","a_e",25)
t(q,"gbhw",0,4,null,["$4"],["bhx"],26,0,0)
v(q,"gbgP","Ha",2)
v(q,"gbuy","aDL",0)
v(q,"gax5","bed",0)
s(B,"fe0","f1X",114)
w(q=B.Yp.prototype,"gbDO","bDP",51)
w(q,"gbDQ","bDR",52)
w(q,"gbDM","bDN",53)
w(q,"gbJN","bJO",15)
w(q,"gbDS","aGQ",15)
v(q,"gR4","bDI",0)
w(q,"gbJL","bJM",11)
v(q,"gR5","bDJ",0)
v(q,"gaj9","bDK",0)
w(B.al3.prototype,"gbH_","bH0",60)
v(B.acS.prototype,"gev","m",0)
t(B.A0.prototype,"gce2",0,3,null,["$3"],["ce3"],63,0,0)
r(B,"f9G",4,null,["$4"],["eYS"],115,0)
v(B.C0.prototype,"gaJP","bM7",0)
v(q=B.amQ.prototype,"gakl","a3J",0)
v(q,"gaJ3","bK2",0)
v(q,"gaIY","bJB",0)
w(q,"gbJ2","bJ3",8)
t(B.aFH.prototype,"gzS",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aSp","a9"],102,0,0)
r(B,"fdT",1,null,["$1$1","$1"],["ewr",function(d){return B.ewr(d,x.z)}],77,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.eR,[B.bDx,B.GE,B.aCV,B.a17,B.awr,B.al4,B.acR,B.bC2,B.EY,B.a4D,B.a4p,B.a43,B.aFL,B.QI,B.QJ,B.rn,B.ZE,B.qf,B.os,B.QH,B.bC1,B.acW,B.lY])
u(A.S,[B.bsc,B.IC,B.bg,B.Jd,B.lH,B.kF,B.aew,B.Fi,B.aEN,B.QC,B.AD,B.J6,B.C3,B.na,B.Rj,B.ahz,B.EW,B.rm,B.K1,B.cET,B.bCY,B.tz,B.EX,B.h6,B.QF,B.bAU,B.a3o,B.bB2,B.v7,B.a11,B.c_O,B.bCO,B.aai,B.bCp,B.bCo,B.Zz,B.bCe,B.acT,B.Ua,B.aZT,B.cCn,B.aog,B.aVJ,B.Uf,B.cBX,B.qI,B.cdg,B.bCf,B.cCm,B.c6V,B.K3,B.nJ,B.Zy,B.aFG,B.bCR,B.bCS,B.acZ,B.C1,B.ad0,B.aFM,B.bCT,B.cDA,B.bCV,B.ad1,B.bCU,B.bCX,B.bCW,B.bCZ,B.bRJ,B.acQ,B.aFz,B.QE,B.wL,B.aFA,B.aFD,B.aFE,B.yP,B.bCs,B.K2,B.yQ,B.aFH,B.bCw,B.aFJ,B.yR,B.jq,B.QG,B.kq,B.ro,B.qg,B.acY])
u(A.bA,[B.bgw,B.bgz,B.bgA,B.bgy,B.dOD,B.dUG,B.cdQ,B.cdR,B.dVF,B.dVG,B.dVH,B.bqL,B.bqN,B.dUM,B.dUN,B.cpB,B.cpD,B.cpK,B.e1m,B.e1k,B.e1l,B.e59,B.e4M,B.e4N,B.e4P,B.dKo,B.dKp,B.dKu,B.dKt,B.dKq,B.dKr,B.dKs,B.dKk,B.dKl,B.dKj,B.dKm,B.cF1,B.bbN,B.dRE,B.dRF,B.d0w,B.d0E,B.e0P,B.dPu,B.dPt,B.duM,B.du2,B.duf,B.due,B.dua,B.duc,B.dug,B.duh,B.du6,B.du3,B.dun,B.dtU,B.dtV,B.duF,B.duy,B.cVt,B.cVu,B.cVc,B.cVh,B.cUf,B.cVC,B.cVk,B.cVi,B.cVr,B.cUx,B.cUm,B.cUl,B.cUk,B.cUg,B.cUi,B.cUh,B.cUW,B.cUX,B.cUR,B.cUQ,B.cUP,B.cUy,B.cVx,B.cVd,B.cVe,B.cV7,B.cV6,B.cV5,B.cUO,B.cUH,B.cUI,B.cUB,B.cUL,B.cUA,B.cVO,B.cW1,B.cVZ,B.dUh,B.dOT,B.dOU,B.dOV,B.dIo,B.dIp,B.cQH,B.crK,B.bCb,B.bC8,B.e3_,B.e39,B.bD0,B.bD1,B.bD3,B.bD6,B.cCg,B.cC8,B.cCi,B.cCj,B.cCe,B.cC9,B.cCa,B.cCl,B.cCC,B.cCE,B.dT4,B.bB_,B.bAX,B.bAY,B.bAW,B.bB0,B.bB1,B.bB3,B.e2M,B.cCM,B.c_Q,B.c_S,B.c_P,B.dNE,B.bCu,B.cCF,B.cCH,B.cCG,B.cCJ,B.cES,B.cCq,B.cCr,B.cCs,B.cCt,B.cCu,B.cCz,B.cCp,B.cCy,B.cD1,B.cD4,B.cD_,B.cD0,B.cD2,B.cCU,B.cCV,B.cCW,B.cCX,B.cCZ,B.cD5,B.cD3,B.cCO,B.cDe,B.cDg,B.cDo,B.cDp,B.cDi,B.cDj,B.cDm,B.cDn,B.cDu,B.cDv,B.cDs,B.cEN,B.cEO,B.cEM,B.cEC,B.cED,B.cEE,B.cEk,B.cEl,B.cEm,B.cEw,B.cEx,B.cEy,B.cEu,B.cEv,B.cEt,B.cEn,B.cEq,B.cEr,B.cEs,B.cEo,B.cEp,B.cEA,B.cEz,B.cEQ,B.cEf,B.cEI,B.cEL,B.cEJ,B.cEP,B.cEF,B.bCq,B.cDE,B.cDF,B.cDG,B.cDH,B.cDO,B.cE8,B.cE3,B.cE5,B.cE6,B.cE4,B.cE2,B.cE0,B.cE1,B.cE_,B.cDB,B.cDC,B.cDX,B.cDY,B.cEa,B.cEb,B.bC3,B.bC4,B.bC5,B.bCh,B.bCg,B.bCl,B.bCi,B.bCk,B.bCv,B.bCC,B.bCy,B.bCx,B.bCM,B.bCG,B.bCH,B.bCK])
u(A.c3,[B.dWI,B.bu4,B.dUF,B.dEi,B.dEh,B.dEg,B.bqM,B.cpC,B.cpG,B.cpH,B.cpF,B.cpI,B.cpE,B.cpJ,B.cpL,B.cpM,B.cpN,B.cpO,B.dKe,B.dKf,B.dKh,B.dKi,B.dKg,B.dKb,B.dWB,B.d0u,B.d0v,B.d0x,B.d0y,B.d0z,B.d0A,B.d0C,B.d0B,B.dJk,B.dJl,B.bWb,B.bXo,B.bXp,B.duL,B.du1,B.dtQ,B.du_,B.du0,B.dtS,B.dtR,B.dui,B.duq,B.du9,B.dub,B.du8,B.du7,B.du4,B.du5,B.dum,B.dul,B.duk,B.dtW,B.dtX,B.dtY,B.dtT,B.duv,B.duw,B.duu,B.dux,B.dut,B.duD,B.duE,B.dus,B.duG,B.duH,B.duI,B.duJ,B.duK,B.dur,B.duz,B.duA,B.duB,B.duC,B.cVa,B.cVb,B.cUY,B.cUe,B.cVv,B.cVg,B.cVz,B.cUZ,B.cV_,B.cW2,B.cVf,B.cVj,B.cVl,B.cVm,B.cVn,B.cVo,B.cVp,B.cVq,B.cVs,B.cUn,B.cUo,B.cUp,B.cUq,B.cUr,B.cUs,B.cUt,B.cUj,B.cUu,B.cUv,B.cUw,B.cUS,B.cUT,B.cUU,B.cUV,B.cVA,B.cVD,B.cUz,B.cV3,B.cV4,B.cV0,B.cV1,B.cV2,B.cV8,B.cV9,B.cVB,B.cVw,B.cUF,B.cUE,B.cUG,B.cUD,B.cUJ,B.cUC,B.cUK,B.cUM,B.cUN,B.cVL,B.cVM,B.cVN,B.cVP,B.cVK,B.cVQ,B.cVV,B.cVJ,B.cVX,B.cVI,B.cVH,B.cW_,B.cW0,B.cVR,B.cVS,B.cVT,B.cVG,B.cVU,B.cVE,B.cVF,B.e4r,B.dIr,B.dIs,B.dIt,B.dIq,B.dIu,B.dIv,B.dIw,B.dIx,B.cQG,B.cQE,B.cQI,B.cQF,B.c56,B.ctq,B.bCc,B.bC9,B.bC7,B.bCn,B.bD2,B.bD4,B.cCf,B.cCk,B.cCh,B.cCc,B.cCb,B.cCd,B.cCB,B.cCD,B.bsQ,B.bAZ,B.e2O,B.dND,B.bCd,B.cCK,B.cCI,B.bCQ,B.cCo,B.cCQ,B.cCR,B.c6W,B.cDx,B.cDk,B.cDc,B.cDa,B.cDb,B.cDt,B.cDq,B.cD6,B.cDr,B.cD8,B.cD9,B.cDz,B.cEj,B.cEB,B.cEc,B.cEd,B.cEK,B.cER,B.cDM,B.cDN,B.cDI,B.cDL,B.cDK,B.cDS,B.cDT,B.cDU,B.cDV,B.cDW,B.cDR,B.cDQ,B.cDP,B.cDJ,B.cDZ,B.bC6,B.bCj,B.bCB,B.e2s])
u(A.T,[B.az3,B.a6X,B.aT0,B.aQQ,B.aR2,B.aVV,B.PO,B.aD5,B.aDJ,B.az6,B.aT_,B.aNT,B.akg,B.aR1,B.aU4,B.aQ1,B.aOD,B.aiH,B.al8,B.aiO,B.aQR,B.az4,B.az5,B.aT2,B.aki,B.aR4,B.aqS,B.aQ3,B.aVX,B.aT1,B.aiP,B.akh,B.aR3,B.aVW,B.aqR,B.aQ2,B.aOE,B.alG,B.b3r,B.My,B.U0,B.aNX,B.ak6,B.aZj,B.aZl,B.aZk,B.aTX,B.Ng,B.aik,B.a2c,B.aaI,B.axH,B.axJ,B.a0E,B.a0I,B.LX,B.aBJ,B.aD1,B.aTr])
u(A.cj,[B.cEU,B.bsp,B.dXI,B.cq0,B.c8U,B.cq6,B.dEj,B.cLv,B.e4O,B.e0V,B.dKd,B.dKc,B.dKn,B.d0D,B.dtZ,B.dud,B.duo,B.dup,B.duj,B.cVy,B.cVW,B.cVY,B.e2m,B.e4s,B.cQJ,B.cLy,B.bD5,B.bAV,B.bB4,B.bB5,B.e2P,B.cCL,B.cCN,B.c_R,B.bCP,B.bOA,B.bOB,B.cCA,B.cCv,B.cCw,B.cCx,B.cCP,B.cDy,B.cDf,B.cDd,B.cDh,B.cDl,B.cEe,B.cEh,B.cEg,B.cEH,B.cEG,B.bCr,B.cE9,B.cE7,B.cDD,B.bCm,B.bCD,B.bCz,B.bCA,B.bCE,B.bCJ,B.bCI,B.bCL])
u(A.R,[B.Sy,B.Py,B.agN,B.S1,B.SD,B.MA,B.LS,B.L5,B.SC,B.Cn,B.a7g,B.abq,B.aaZ,B.al2,B.ad_,B.Ms,B.ZD])
u(A.Z,[B.b1L,B.al_,B.ar1,B.apD,B.b1V,B.asm,B.aqq,B.apx,B.b1U,B.apg,B.as8,B.at9,B.alz,B.al3,B.aVK,B.b3B,B.atq])
u(A.by,[B.aW2,B.aZp,B.aSx,B.a2p])
t(B.aO_,B.asm)
t(B.ag0,B.Cn)
t(B.aNm,B.as8)
t(B.aTO,B.at9)
t(B.crJ,A.AV)
u(B.rm,[B.aFC,B.aFB])
u(A.aR,[B.K0,B.A0])
t(B.bD_,B.bCY)
t(B.aVG,B.tz)
t(B.aVI,B.EX)
t(B.b4l,B.h6)
t(B.MV,B.b4l)
t(B.acV,B.QF)
t(B.Yp,B.alz)
t(B.aRb,A.mZ)
t(B.aIQ,B.bCp)
u(A.mU,[B.acS,B.aVU])
t(B.aFK,B.A0)
u(A.b7,[B.xl,B.aho])
t(B.C0,A.ahv)
t(B.rQ,B.aog)
t(B.MU,B.qI)
t(B.aVH,A.cV)
t(B.aVT,A9.ahe)
t(B.amQ,B.atq)
t(B.aFN,B.bCT)
t(B.ad2,B.bCV)
t(B.aFO,B.bCX)
t(B.aFI,B.aFD)
u(B.yQ,[B.acX,B.ZA])
w(B.asm,A.ez)
w(B.as8,At.f6)
w(B.at9,At.f6)
v(B.b4l,B.bCs)
w(B.alz,A.iP)
w(B.atq,A.iP)})()
A.bk(b.typeUniverse,JSON.parse('{"az3":{"T":[],"h":[]},"a6X":{"T":[],"h":[]},"aT0":{"T":[],"h":[]},"aQQ":{"T":[],"h":[]},"aR2":{"T":[],"h":[]},"aVV":{"T":[],"h":[]},"PO":{"T":[],"h":[]},"aD5":{"T":[],"h":[]},"aDJ":{"T":[],"h":[]},"az6":{"T":[],"h":[]},"aT_":{"T":[],"h":[]},"aNT":{"T":[],"h":[]},"akg":{"T":[],"h":[]},"aR1":{"T":[],"h":[]},"aU4":{"T":[],"h":[]},"aQ1":{"T":[],"h":[]},"aOD":{"T":[],"h":[]},"aiH":{"T":[],"h":[]},"al8":{"T":[],"h":[]},"aiO":{"T":[],"h":[]},"aQR":{"T":[],"h":[]},"az4":{"T":[],"h":[]},"az5":{"T":[],"h":[]},"aT2":{"T":[],"h":[]},"aki":{"T":[],"h":[]},"aR4":{"T":[],"h":[]},"aqS":{"T":[],"h":[]},"aQ3":{"T":[],"h":[]},"aVX":{"T":[],"h":[]},"aT1":{"T":[],"h":[]},"aiP":{"T":[],"h":[]},"akh":{"T":[],"h":[]},"aR3":{"T":[],"h":[]},"aVW":{"T":[],"h":[]},"aqR":{"T":[],"h":[]},"aQ2":{"T":[],"h":[]},"aOE":{"T":[],"h":[]},"alG":{"T":[],"h":[]},"b3r":{"T":[],"h":[]},"My":{"T":[],"h":[]},"U0":{"T":[],"h":[]},"aNX":{"T":[],"h":[]},"ak6":{"T":[],"h":[]},"Sy":{"R":[],"h":[]},"b1L":{"Z":["Sy"]},"aZj":{"T":[],"h":[]},"aZl":{"T":[],"h":[]},"aZk":{"T":[],"h":[]},"aTX":{"T":[],"h":[]},"Ng":{"T":[],"h":[]},"aik":{"T":[],"h":[]},"a2c":{"T":[],"h":[]},"Py":{"R":[],"h":[]},"agN":{"R":[],"h":[]},"al_":{"Z":["Py"]},"ar1":{"Z":["agN"]},"aaI":{"T":[],"h":[]},"aW2":{"by":[],"aR":[]},"S1":{"R":[],"h":[]},"apD":{"Z":["S1"]},"SD":{"R":[],"h":[]},"b1V":{"Z":["SD"]},"axH":{"T":[],"h":[]},"axJ":{"T":[],"h":[]},"a0E":{"T":[],"h":[]},"a0I":{"T":[],"h":[]},"LX":{"T":[],"h":[]},"MA":{"R":[],"h":[]},"aO_":{"Z":["MA"]},"LS":{"R":[],"h":[]},"aqq":{"Z":["LS"]},"L5":{"R":[],"h":[]},"apx":{"Z":["L5"]},"aBJ":{"T":[],"h":[]},"SC":{"R":[],"h":[]},"ahz":{"bF":[]},"b1U":{"Z":["SC"]},"Cn":{"R":[],"h":[]},"apg":{"Z":["Cn<1,2>"]},"ag0":{"Cn":["1","hb<1>"],"R":[],"h":[],"Cn.T":"1","Cn.S":"hb<1>"},"a7g":{"R":[],"h":[]},"aNm":{"Z":["a7g"]},"aZp":{"by":[],"aR":[]},"abq":{"R":[],"h":[]},"aTO":{"Z":["abq"]},"aSx":{"by":[],"aR":[]},"aD1":{"T":[],"h":[]},"K0":{"aR":[]},"aFC":{"rm":[]},"aFB":{"rm":[]},"MV":{"h6":[]},"aVG":{"tz":[]},"aVI":{"EX":[]},"acV":{"QF":[]},"aaZ":{"R":[],"h":[]},"Yp":{"Z":["aaZ"]},"aTr":{"T":[],"h":[]},"aRb":{"mZ":["n_"],"mZ.T":"n_"},"al2":{"R":[],"h":[]},"al3":{"Z":["al2"]},"ad_":{"R":[],"h":[]},"aVK":{"Z":["ad_"]},"Ms":{"R":[],"h":[]},"b3B":{"Z":["Ms"]},"acS":{"aR":[]},"aFK":{"A0":["qg"],"aR":[],"A0.T":"qg"},"A0":{"aR":[]},"xl":{"b7":["1"],"L":["1"],"ck":["1"],"M":["1"],"b7.E":"1","M.E":"1"},"C0":{"aR":[]},"rQ":{"aog":[]},"MU":{"qI":[]},"ZD":{"R":[],"h":[]},"aVU":{"aR":[]},"aVH":{"cV":[],"cZ":[],"h":[]},"a2p":{"by":[],"aR":[]},"aVT":{"dz":["d8"],"aR":[]},"amQ":{"Z":["ZD"]},"wL":{"yO":[]},"QE":{"yO":[]},"aFA":{"yO":[]},"aFD":{"bF":[]},"aFI":{"bF":[]},"K2":{"e8X":[],"h6":[]},"eN5":{"e8X":[],"h6":[]},"acX":{"yQ":[]},"ZA":{"yQ":[]},"aho":{"b7":["1"],"L":["1"],"ck":["1"],"M":["1"],"b7.E":"1","M.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.D
return{T:w("AD"),fg:w("oT<C>"),jS:w("oT<p>"),gS:w("k4"),b6:w("ux"),M:w("a5<c,S>"),l:w("a5<c,c>"),_:w("c0<c>"),bE:w("B7"),in:w("k6"),mj:w("a6<bC>"),gE:w("a6<kq>"),g6:w("a6<C>"),g7:w("a6<@>"),c4:w("a6<om?>"),hh:w("a6<kq?>"),p8:w("a6<~>"),g4:w("dB<p,F>"),mv:w("dB<p,L<bg>>"),dm:w("kF"),B:w("om"),V:w("o<bv>"),W:w("o<F>"),mo:w("o<mW>"),lu:w("o<j2>"),I:w("o<j5>"),lE:w("o<a6<L<na>>>"),en:w("o<a6<@>>"),hV:w("o<hP>"),fR:w("o<iW<Z<R>>>"),gA:w("o<Jd>"),Z:w("o<kF>"),k:w("o<fS>"),E:w("o<L<c>>"),mN:w("o<L<c?>>"),nD:w("o<b1<h6,p>>"),J:w("o<U<c,S>>"),c:w("o<U<c,@>>"),n:w("o<bg>"),oG:w("o<aEN>"),A:w("o<QC>"),eV:w("o<au>"),v:w("o<dI>"),nS:w("o<aFE>"),jz:w("o<acT>"),hs:w("o<yP>"),G:w("o<h6>"),bG:w("o<Zz>"),nN:w("o<EX>"),jf:w("o<ro>"),d:w("o<jq>"),U:w("o<hs>"),jn:w("o<+direction,length(lY,p)>"),ka:w("o<+numero,texto(c,c)>"),oP:w("o<+texto,titulo(c,c)>"),gC:w("o<+fim,inicio(O,O)>"),if:w("o<+itens,nota,titulo(L<c>,c,c)>"),jm:w("o<+page,rect,scale(h6,ac,O)>"),o3:w("o<+dir,end,start(lY,p,p)>"),m0:w("o<+index,pageNumber,text(a11,p,CU<kq>)>"),db:w("o<+fim,inicio,palavra(p,p,c)>"),bR:w("o<+nivel,pagina,titulo(p,p,c)>"),aF:w("o<+fim,inicio,linha,trecho(p,p,p,c)>"),oR:w("o<ac>"),fh:w("o<al>"),s:w("o<c>"),mH:w("o<bq>"),dg:w("o<u>"),lg:w("o<GE>"),R:w("o<na>"),p:w("o<h>"),u:w("o<O>"),t:w("o<p>"),dM:w("o<S?>"),mf:w("o<c?>"),f7:w("o<~()>"),i5:w("o<~(w7,ac,h6)>"),bp:w("aV"),eM:w("re<h6,p>"),fO:w("re<kq,L<+bounds,direction,text(jq,lY,c)>>"),at:w("ch<Yp>"),C:w("ch<Z<R>>"),oJ:w("L<bg>"),fA:w("L<yP>"),kV:w("L<EX>"),L:w("L<na>"),j:w("L<@>"),f4:w("L<p>"),ik:w("aq"),bF:w("b1<h6,p>"),gc:w("b1<c,c>"),p4:w("b1<p,h6>"),ea:w("U<c,@>"),f:w("U<@,@>"),Y:w("U<S?,@>"),gQ:w("ab<c,c>"),aD:w("n_"),md:w("d8"),w:w("dd"),P:w("bC"),K:w("S"),ay:w("v7"),x:w("tz"),bU:w("yO"),gk:w("wL"),cl:w("acT"),eZ:w("yP"),jy:w("h6"),g0:w("e8X"),ni:w("yQ"),a:w("kq"),mq:w("ro"),pc:w("qg"),jP:w("jq"),kz:w("eNa"),hm:w("nK"),ec:w("C6"),mI:w("va"),kg:w("+(U<S?,@>,aV?)"),lf:w("+priority,token(acW,EX)"),jM:w("+autoDetect,links,page(C,L<elK>,h6)"),mW:w("ac"),F:w("ou"),r:w("ax"),pe:w("aew"),ip:w("Rj"),gi:w("cu<c>"),p6:w("ag0<d8>"),N:w("c"),cF:w("ja<n_>"),hU:w("agW"),e:w("aM<x>"),b:w("aM<O>"),ev:w("iF"),b4:w("m4<ro>"),hO:w("aho<jq>"),O:w("z<c>"),hy:w("z<a17>"),eu:w("es<C>"),eg:w("na"),bm:w("X<L<c>>"),ad:w("X<bg>"),iE:w("X<QC>"),kq:w("X<+texto,titulo(c,c)>"),m1:w("X<+itens,nota,titulo(L<c>,c,c)>"),nn:w("X<c>"),ci:w("X<na>"),fT:w("X<p>"),l9:w("h"),jV:w("bK<C>"),jk:w("bK<@>"),ck:w("bK<h6?>"),h:w("bK<~>"),gX:w("ak5<aV>"),g5:w("b0<C>"),j_:w("b0<@>"),oj:w("b0<h6?>"),aq:w("b0<c?>"),D:w("b0<~>"),ll:w("eq9"),jp:w("xl<qg>"),fL:w("Uf"),dd:w("rQ<v7>"),n5:w("rQ<O>"),m:w("qI"),cu:w("MU"),m8:w("eUj"),oh:w("MV"),gd:w("aVJ"),eb:w("aog"),q:w("fE"),jx:w("hx"),fv:w("a43"),be:w("jz<acY>"),kK:w("jz<+bounds,direction,text(jq,lY,c)>"),mr:w("jz<eUj>"),gT:w("oK<kq>"),hR:w("cf<F?>"),y:w("C"),i:w("O"),z:w("@"),S:w("p"),go:w("y4?"),o:w("IC?"),cw:w("om?"),iq:w("L<kF>?"),g:w("L<@>?"),X:w("S?"),ld:w("K1?"),ds:w("QF?"),jK:w("h6?"),cq:w("QG?"),Q:w("kq?"),gx:w("ax?"),ju:w("Rj?"),jv:w("c?"),l6:w("CU<tz>?"),eG:w("MU?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wL)")}})();(function constants(){var w=a.makeConstList
C.aBT=new B.awr(0,"salvar")
C.WC=new B.awr(1,"remover")
C.aCJ=new A.fl(0.07,A.D("fl<O>"))
C.cB1=w([],x.A)
C.lV=new B.AD("",C.cB1,"")
C.aI7=new A.aB(A3.pS,D.aD,A3.pS,D.aD)
C.aJa=new A.aF(0,1/0,0,220)
C.aJe=new A.aF(0,1/0,200,1/0)
C.aJn=new A.aF(19,1/0,19,1/0)
C.aJP=new A.t(D.y,null,null,Bw.x7,null,null,D.l)
C.aIM=new A.br(F.KA,D.A,D.A,D.A)
C.aL7=new A.t(D.L,null,C.aIM,null,null,null,D.l)
C.aZV=new A.F(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.XS=new A.t(C.aZV,null,null,D.jY,null,null,D.l)
C.aLL=new A.t(D.y,null,Ce.Xk,null,null,null,D.l)
C.diT=new A.x(2,2)
C.tY=new A.bv(2,D.am,D.cH,C.diT,4)
C.aNt=new A.q4(A.ewP(),A.D("q4<p>"))
C.aOx=new B.aFI()
C.C0=new B.ad0()
C.aOy=new B.aFN()
C.C1=new B.C1()
C.aOz=new B.aFO()
C.aP1=new B.ahz()
C.bBp=new B.aaI("volume",32,D.f,null)
C.aSe=new A.d1(D.v,null,null,C.bBp,null)
C.aU7=new A.F(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aUp=new A.F(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aWu=new A.F(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.a__=new A.F(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aYh=new A.F(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aYN=new A.F(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Ma=new A.F(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.b_m=new A.ft(D.oO,!0,null,null)
C.P3=new A.ah(62374,"MaterialIcons",!1)
C.bzV=new A.a8(C.P3,44,D.m3,null,null,null)
C.aRe=new A.d1(D.v,null,null,C.bzV,null)
C.b_u=new A.ft(Cc.nr,!0,C.aRe,null)
C.a00=new A.Xf(2,"active")
C.a0w=new A.aP(72e4)
C.b5N=new A.P(0,42,0,42)
C.b5O=new A.P(0,4,0,36)
C.b60=new A.P(10,10,10,6)
C.b68=new A.P(12,10,14,10)
C.b6g=new A.P(12,6,4,6)
C.b6h=new A.P(12,7,8,7)
C.b6E=new A.P(14,9,16,9)
C.b6N=new A.P(16,10,16,12)
C.b6X=new A.P(16,12,16,36)
C.b78=new A.P(16,16,16,20)
C.a1p=new A.P(16,4,16,36)
C.b7w=new A.P(16,8,16,110)
C.b7z=new A.P(16,8,8,8)
C.b7A=new A.P(16,9,16,9)
C.b7E=new A.P(18,13,18,16)
C.Nr=new A.P(18,20,18,20)
C.b84=new A.P(20,14,20,14)
C.b85=new A.P(20,14,20,22)
C.b88=new A.P(20,16,10,8)
C.b8n=new A.P(20,8,16,12)
C.b96=new A.P(32,0,0,0)
C.b9a=new A.P(46,20,18,24)
C.b9u=new A.P(8,2,8,4)
C.a21=new A.P(8,8,16,4)
C.b9E=new A.P(1/0,1/0,1/0,1/0)
C.wF=new A.u(!0,D.bV,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.erP=new A.H("IDEIA CENTRAL",null,C.wF,null,null,null,null,null,null,null,null)
C.baj=new A.aN(1,D.O,C.erP,null)
C.ax4=new A.u(!0,D.cO,null,null,null,null,11,D.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efN=new A.H("ANOTA\xc7\xd5ES",null,C.ax4,null,null,null,null,null,null,null,null)
C.bav=new A.aN(8,D.O,C.efN,null)
C.ev5=new A.H("Anota\xe7\xe3o do grifo",null,An.wB,null,null,null,null,null,null,null,null)
C.aVC=new A.F(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.e11=new A.u(!0,C.aVC,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enb=new A.H("Salva junto do trecho, na sua conta.",null,C.e11,null,null,null,null,null,null,null,null)
C.coX=w([C.ev5,C.enb],x.p)
C.b0c=new A.ei(D.C,D.d,D.e,D.n,null,D.j,null,0,C.coX,null)
C.baE=new A.aN(1,D.O,C.b0c,null)
C.e70=new A.u(!0,D.bZ,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enL=new A.H("Grifo pronto",null,C.e70,null,null,null,null,null,null,null,null)
C.bba=new A.aN(1,D.O,C.enL,null)
C.ell=new A.H("PEGADINHAS DO ARTIGO",null,C.wF,null,null,null,null,null,null,null,null)
C.bbW=new A.aN(1,D.O,C.ell,null)
C.bqn=new A.ah(58041,"MaterialIcons",!1)
C.a3f=new A.ah(58128,"MaterialIcons",!1)
C.bqO=new A.ah(58887,"MaterialIcons",!1)
C.a3G=new A.ah(61378,"MaterialIcons",!1)
C.brn=new A.ah(61487,"MaterialIcons",!1)
C.brq=new A.ah(61572,"MaterialIcons",!0)
C.brA=new A.ah(61713,"MaterialIcons",!1)
C.brM=new A.ah(61877,"MaterialIcons",!1)
C.a3P=new A.ah(62080,"MaterialIcons",!1)
C.bs4=new A.ah(62163,"MaterialIcons",!1)
C.a3V=new A.ah(62472,"MaterialIcons",!1)
C.bso=new A.ah(62600,"MaterialIcons",!1)
C.EN=new A.ah(984862,"MaterialIcons",!1)
C.bt0=new A.a8(AT.OH,20,D.f,null,null,null)
C.bt6=new A.a8(D.dv,21,D.bV,null,null,null)
C.btc=new A.a8(BB.lr,null,null,null,null,null)
C.bqq=new A.ah(58060,"MaterialIcons",!1)
C.btl=new A.a8(C.bqq,null,null,null,null,null)
C.btG=new A.a8(X.mj,20,D.bV,null,null,null)
C.btP=new A.a8(Ap.v8,56,D.o,null,null,null)
C.br_=new A.ah(61153,"MaterialIcons",!1)
C.btW=new A.a8(C.br_,null,null,null,null,null)
C.buD=new A.a8(D.ml,46,D.bV,null,null,null)
C.buJ=new A.a8(AI.pr,null,A6.Cm,null,null,null)
C.brC=new A.ah(61737,"MaterialIcons",!0)
C.buK=new A.a8(C.brC,null,null,null,null,null)
C.buQ=new A.a8(C.EN,23,D.bV,null,null,null)
C.a4u=new A.a8(D.cQ,26,null,null,null,null)
C.bsw=new A.ah(62686,"MaterialIcons",!1)
C.a4D=new A.a8(C.bsw,null,null,null,null,null)
C.bvO=new A.a8(D.ra,20,D.bV,null,null,null)
C.bwu=new A.a8(D.dI,20,A6.Cm,null,null,null)
C.bww=new A.a8(Bp.rb,22,D.f,null,null,null)
C.bx2=new A.a8(D.co,44,D.a3,null,null,null)
C.bxl=new A.a8(D.cW,20,D.bV,null,null,null)
C.bxu=new A.a8(C.a3f,20,D.bZ,null,null,null)
C.bxF=new A.a8(D.du,34,D.f,null,null,null)
C.bsv=new A.ah(62684,"MaterialIcons",!1)
C.a5_=new A.a8(C.bsv,null,null,null,null,null)
C.a51=new A.a8(B5.yF,null,null,null,null,null)
C.byD=new A.a8(BT.nK,20,D.f,null,null,null)
C.byZ=new A.a8(D.dI,18,A6.Cm,null,null,null)
C.bzb=new A.a8(C1.P1,null,null,null,null,null)
C.bzc=new A.a8(D.a3W,null,null,null,null,null)
C.bzX=new A.a8(Bd.z_,52,D.o,null,null,null)
C.bqp=new A.ah(58059,"MaterialIcons",!1)
C.bAs=new A.a8(C.bqp,null,null,null,null,null)
C.a5i=new A.a8(Cm.jA,null,D.cZ,null,null,null)
C.bAM=new A.a8(AI.pr,null,D.cq,null,null,null)
C.bBR=new B.PO(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.bBS=new B.PO(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.av=new B.aCV(0,"essencial")
C.bI=new B.aCV(1,"alta")
C.bCa=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cg,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.md,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.jX,!0,null,null,null,null,null)
C.bCn=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.bCz=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Bn.zT,!0,null,null,null,null,null)
C.bCV=new A.cx(0.22,0.95,D.ax)
C.bCW=new A.cx(0,0.5,D.ad)
C.bCY=new A.cx(0.12,0.42,D.ce)
C.bD_=new A.cx(0.35,0.75,D.ad)
C.bDc=new A.cx(0,0.3,D.ax)
C.bDf=new A.cx(0,0.12,D.ad)
C.dXd=new AV.vk(0.32)
C.bDk=new A.cx(0.34,1,C.dXd)
C.bDl=new A.cx(0.08,0.5,D.fe)
C.bDm=new A.cx(0.16,0.9,AK.TW)
C.bDp=new A.cx(0.55,1,D.ad)
C.c9B=w([D.oS,H.li],x.W)
C.c3v=new A.aZ(D.aJ,D.b2,D.P,C.c9B,null,null)
C.aWl=new A.F(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cpf=w([D.m0,D.o,C.aWl],x.W)
C.c3Z=new A.aZ(D.aJ,D.b2,D.P,C.cpf,null,null)
C.c5b=new A.Q4(D.qp,A.D("Q4<@>"))
C.c5V=w([1],x.u)
C.fu_=new B.lH("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.ftX=new B.lH("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.ftP=new B.lH("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.ftO=new B.lH("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.ftY=new B.lH("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.ftW=new B.lH("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.fu5=new B.lH("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.ftU=new B.lH("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.fu0=new B.lH("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.fu4=new B.lH("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.fu3=new B.lH("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.ftV=new B.lH("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.ftT=new B.lH("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.ftZ=new B.lH("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.ftR=new B.lH("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.ftQ=new B.lH("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.ftN=new B.lH("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.fu1=new B.lH("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.ftS=new B.lH("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.fu2=new B.lH("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a6Y=w([C.fu_,C.ftX,C.ftP,C.ftO,C.ftY,C.ftW,C.fu5,C.ftU,C.fu0,C.fu4,C.fu3,C.ftV,C.ftT,C.ftZ,C.ftR,C.ftQ,C.ftN,C.fu1,C.ftS,C.fu2],A.D("o<lH>"))
C.bqm=new A.ah(58040,"MaterialIcons",!0)
C.buY=new A.a8(C.bqm,16,null,null,null,null)
C.esZ=new A.H("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aNi=new Q.oT(0,C.buY,C.esZ,x.jS)
C.bxG=new A.a8(Bm.Ex,16,null,null,null,null)
C.ef7=new A.H("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aNk=new Q.oT(1,C.bxG,C.ef7,x.jS)
C.caC=w([C.aNi,C.aNk],A.D("o<oT<p>>"))
C.aPg=new B.aRb()
C.ccx=w([C.aPg],A.D("o<mZ<@>>"))
C.eqd=new A.H("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aNl=new Q.oT(!0,null,C.eqd,x.fg)
C.efV=new A.H("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aNn=new Q.oT(!1,null,C.efV,x.fg)
C.chU=w([C.aNl,C.aNn],A.D("o<oT<C>>"))
C.aoa=new B.qf("unknown",0,"unknown")
C.dut=new B.qf("xyz",1,"xyz")
C.dum=new B.qf("fit",2,"fit")
C.duq=new B.qf("fith",3,"fitH")
C.dus=new B.qf("fitv",4,"fitV")
C.dur=new B.qf("fitr",5,"fitR")
C.dun=new B.qf("fitb",6,"fitB")
C.duo=new B.qf("fitbh",7,"fitBH")
C.dup=new B.qf("fitbv",8,"fitBV")
C.cp7=w([C.aoa,C.dut,C.dum,C.duq,C.dus,C.dur,C.dun,C.duo,C.dup],A.D("o<qf>"))
C.aM5=new A.bv(0,D.am,D.xW,D.hK,32)
C.abQ=w([C.aM5],x.V)
C.cXS=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dzF=new E.hs("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cXS,"",AM.a3B,D.t,null,D.t)
C.cCd=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dzM=new E.hs("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cCd,"",D.cb,D.t,null,D.t)
C.cm_=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dzI=new E.hs("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.cm_,"",D.kb,D.t,null,D.t)
C.cA4=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dzE=new E.hs("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.cA4,"",D.yJ,D.t,null,D.t)
C.brz=new A.ah(61698,"MaterialIcons",!1)
C.dzD=new E.hs("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,"",C.brz,D.t,null,D.t)
C.dzJ=new E.hs("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,"",Af.EA,D.t,null,D.t)
C.css=w([C.dzF,C.dzM,C.dzI,C.dzE,C.dzD,C.dzJ],x.U)
C.brr=new A.ah(61574,"MaterialIcons",!0)
C.dzO=new E.hs("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,"",C.brr,D.t,null,D.t)
C.dzB=new E.hs("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,"",D.ev,D.t,null,D.t)
C.dzG=new E.hs("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,"",C.a3P,D.t,null,D.t)
C.dzA=new E.hs("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,"",C.a3G,D.t,null,D.t)
C.bqV=new A.ah(61041,"MaterialIcons",!1)
C.dzz=new E.hs("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,"",C.bqV,D.t,null,D.t)
C.csK=w([C.dzO,C.dzB,C.dzG,C.dzA,C.dzz],x.U)
C.cwl=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.duR=new B.QH(0,"none")
C.duS=new B.QH(1,"clockwise90")
C.duT=new B.QH(2,"clockwise180")
C.duU=new B.QH(3,"clockwise270")
C.cwP=w([C.duR,C.duS,C.duT,C.duU],A.D("o<QH>"))
C.cy1=w(["cpc","cp"],x.s)
C.adA=w([],x.gA)
C.lz=w([],x.Z)
C.G8=w([],x.n)
C.QG=w([],x.oG)
C.cBw=w([],x.G)
C.adJ=w([],x.d)
C.cB9=w([],x.dg)
C.pH=w([],x.R)
C.QN=w([],A.D("o<C>"))
C.cB8=w([],x.gC)
C.adI=w([],x.bR)
C.cBa=w([],x.aF)
C.cC8=w(["codigo-penal","cp"],x.s)
C.cET=w(["high","medium","default"],x.s)
C.duw=new B.os(0,0,"ansi")
C.duF=new B.os(1,1,"default_")
C.duJ=new B.os(2,2,"symbol")
C.dux=new B.os(128,3,"shiftJis")
C.duy=new B.os(129,4,"hangul")
C.duz=new B.os(134,5,"gb2312")
C.duA=new B.os(136,6,"chineseBig5")
C.duB=new B.os(161,7,"greek")
C.duC=new B.os(163,8,"vietnamese")
C.duD=new B.os(177,9,"hebrew")
C.duE=new B.os(178,10,"arabic")
C.duG=new B.os(204,11,"cyrillic")
C.duH=new B.os(222,12,"thai")
C.duI=new B.os(238,13,"easternEuropean")
C.cF_=w([C.duw,C.duF,C.duJ,C.dux,C.duy,C.duz,C.duA,C.duB,C.duC,C.duD,C.duE,C.duG,C.duH,C.duI],A.D("o<os>"))
C.cKY=w(["cp","codigo-penal"],x.s)
C.aZM=new A.F(1,0.9411764705882353,0.2196078431372549,0.3607843137254902,D.p)
C.aZn=new A.F(1,1,0.6901960784313725,0.1803921568627451,D.p)
C.aZp=new A.F(1,0.49019607843137253,0.4196078431372549,0.9490196078431372,D.p)
C.cM_=w([C.aZM,C.aZn,AZ.a_T,C.aZp],x.W)
C.dxu=new B.C3("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dxs=new B.C3("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dxq=new B.C3("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dxp=new B.C3("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dxt=new B.C3("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dxr=new B.C3("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dxv=new B.C3("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.cPK=w([C.dxu,C.dxs,C.dxq,C.dxp,C.dxt,C.dxr,C.dxv],A.D("o<C3>"))
C.crf=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.bsj=new A.ah(62532,"MaterialIcons",!1)
C.dzC=new E.hs("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.crf,"",C.bsj,D.t,null,D.t)
C.brm=new A.ah(61485,"MaterialIcons",!1)
C.dzN=new E.hs("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,"",C.brm,D.t,null,D.t)
C.dzH=new E.hs("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,"",AN.Ew,D.t,null,D.t)
C.dzL=new E.hs("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,"",F.P5,D.t,null,D.t)
C.cSD=w([C.dzC,C.dzN,C.dzH,C.dzL],x.U)
C.aMm=new A.bv(0,D.am,D.iK,D.hK,24)
C.cVw=w([C.aMm],x.V)
C.dew={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.d0I=new A.a5(C.dew,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c4=new B.GE(1,"regra")
C.daW=new B.bg("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c4,C.av,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.ck=new B.GE(2,"condicao")
C.dbD=new B.bg("conforme os valores e as normas fundamentais",C.ck,C.av,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.cw=new B.GE(0,"termoChave")
C.dbz=new B.bg("normas fundamentais",C.cw,C.bI,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.daM=new B.bg("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.cw,C.av,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.eB=new B.GE(5,"alcance")
C.dbX=new B.bg("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.eB,C.bI,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.cfg=w([C.daW,C.dbD,C.dbz,C.daM,C.dbX],x.n)
C.db9=new B.bg("processo come\xe7a",C.c4,C.av,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.da4=new B.bg("iniciativa da parte",C.cw,C.av,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lQ=new B.GE(4,"efeito")
C.dc5=new B.bg("se desenvolve",C.lQ,C.bI,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d9v=new B.bg("impulso oficial",C.cw,C.av,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eX=new B.GE(3,"excecao")
C.d9r=new B.bg("salvo as exce\xe7\xf5es previstas em lei",C.eX,C.av,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d9A=new B.bg("exce\xe7\xf5es previstas em lei",C.ck,C.bI,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cLH=w([C.db9,C.da4,C.dc5,C.d9v,C.d9r,C.d9A],x.n)
C.d9S=new B.bg("N\xe3o se excluir\xe1",C.c4,C.av,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.daP=new B.bg("aprecia\xe7\xe3o jurisdicional",C.cw,C.av,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d9C=new B.bg("amea\xe7a ou les\xe3o a direito",C.ck,C.av,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.daH=new B.bg("permitida a arbitragem",C.c4,C.bI,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.dbw=new B.bg("na forma da lei",C.ck,C.bI,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d9T=new B.bg("Estado promover\xe1",C.c4,C.bI,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.dbf=new B.bg("sempre que poss\xedvel",C.ck,C.bI,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.dbK=new B.bg("solu\xe7\xe3o consensual dos conflitos",C.cw,C.av,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d9w=new B.bg("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.cw,C.bI,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d91=new B.bg("dever\xe3o ser estimulados",C.c4,C.bI,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d9W=new B.bg("inclusive no curso do processo judicial",C.eB,C.av,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.cyt=w([C.d9S,C.daP,C.d9C,C.daH,C.dbw,C.d9T,C.dbf,C.dbK,C.d9w,C.d91,C.d9W],x.n)
C.dc0=new B.bg("partes t\xeam o direito de obter",C.c4,C.av,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.dan=new B.bg("prazo razo\xe1vel",C.cw,C.av,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d9j=new B.bg("solu\xe7\xe3o integral do m\xe9rito",C.cw,C.av,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.daE=new B.bg("inclu\xedda a atividade satisfativa",C.lQ,C.av,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.dbA=new B.bg("atividade satisfativa",C.ck,C.bI,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.cod=w([C.dc0,C.dan,C.d9j,C.daE,C.dbA],x.n)
C.db4=new B.bg("Aquele que de qualquer forma participa do processo",C.eB,C.av,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.daN=new B.bg("deve comportar-se",C.c4,C.av,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d9D=new B.bg("de acordo com a boa-f\xe9",C.cw,C.av,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.dbT=new B.bg("boa-f\xe9",C.lQ,C.bI,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.cb8=w([C.db4,C.daN,C.d9D,C.dbT],x.n)
C.d95=new B.bg("Todos os sujeitos do processo",C.eB,C.av,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d9o=new B.bg("devem cooperar entre si",C.c4,C.av,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.da3=new B.bg("tempo razo\xe1vel",C.ck,C.av,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.dbN=new B.bg("decis\xe3o de m\xe9rito",C.cw,C.av,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.dbe=new B.bg("justa e efetiva",C.lQ,C.av,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cP_=w([C.d95,C.d9o,C.da3,C.dbN,C.dbe],x.n)
C.dbS=new B.bg("\xc9 assegurada \xe0s partes",C.c4,C.av,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d9F=new B.bg("paridade de tratamento",C.cw,C.av,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d9h=new B.bg("exerc\xedcio de direitos e faculdades processuais",C.eB,C.bI,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.daK=new B.bg("meios de defesa",C.eB,C.av,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.dbj=new B.bg("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.eB,C.bI,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.db2=new B.bg("competindo ao juiz zelar",C.c4,C.av,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.daR=new B.bg("efetivo contradit\xf3rio",C.cw,C.av,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.ctR=w([C.dbS,C.d9F,C.d9h,C.daK,C.dbj,C.db2,C.daR],x.n)
C.dbU=new B.bg("Ao aplicar o ordenamento jur\xeddico",C.ck,C.bI,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d9k=new B.bg("o juiz atender\xe1",C.c4,C.av,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.daZ=new B.bg("fins sociais",C.cw,C.av,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d9p=new B.bg("exig\xeancias do bem comum",C.cw,C.bI,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.da9=new B.bg("resguardando e promovendo a dignidade da pessoa humana",C.c4,C.av,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.daw=new B.bg("proporcionalidade",C.ck,C.av,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d9l=new B.bg("razoabilidade",C.ck,C.bI,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.dbg=new B.bg("legalidade",C.ck,C.av,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.dbn=new B.bg("publicidade",C.ck,C.bI,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.dah=new B.bg("efici\xeancia",C.lQ,C.bI,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.crp=w([C.dbU,C.d9k,C.daZ,C.d9p,C.da9,C.daw,C.d9l,C.dbg,C.dbn,C.dah],x.n)
C.da7=new B.bg("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c4,C.av,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.daQ=new B.bg("sem que ela seja previamente ouvida",C.ck,C.av,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d9t=new B.bg("O disposto no caput n\xe3o se aplica",C.eX,C.av,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.db0=new B.bg("\xe0 tutela provis\xf3ria de urg\xeancia",C.eX,C.av,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d9f=new B.bg("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eX,C.av,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d9V=new B.bg("\xe0 decis\xe3o prevista no art. 701",C.eX,C.av,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c5M=w([C.da7,C.daQ,C.d9t,C.db0,C.d9f,C.d9V],x.n)
C.d9x=new B.bg("O juiz n\xe3o pode decidir",C.c4,C.av,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.dal=new B.bg("em grau algum de jurisdi\xe7\xe3o",C.eB,C.av,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.db5=new B.bg("com base em fundamento",C.cw,C.av,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.da0=new B.bg("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.ck,C.av,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d9J=new B.bg("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.eB,C.av,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.cfX=w([C.d9x,C.dal,C.db5,C.da0,C.d9J],x.n)
C.d9s=new B.bg("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c4,C.av,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.dbb=new B.bg("fundamentadas todas as decis\xf5es",C.c4,C.av,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.dbx=new B.bg("sob pena de nulidade",C.lQ,C.av,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.dao=new B.bg("Nos casos de segredo de justi\xe7a",C.eX,C.av,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.da8=new B.bg("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.eB,C.bI,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cJu=w([C.d9s,C.dbb,C.dbx,C.dao,C.da8],x.n)
C.d9K=new B.bg("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c4,C.av,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.dbl=new B.bg("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.eB,C.bI,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.dbP=new B.bg("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c4,C.av,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.dbo=new B.bg("Est\xe3o exclu\xeddos da regra do caput",C.eX,C.av,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.da6=new B.bg("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eX,C.bI,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d9a=new B.bg("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eX,C.bI,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.dbZ=new B.bg("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eX,C.bI,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.dag=new B.bg("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eX,C.bI,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d9H=new B.bg("o julgamento de embargos de declara\xe7\xe3o",C.eX,C.bI,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.da5=new B.bg("o julgamento de agravo interno",C.eX,C.bI,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.dai=new B.bg("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eX,C.av,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.daI=new B.bg("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eX,C.bI,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.daT=new B.bg("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eX,C.av,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.daO=new B.bg("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c4,C.bI,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.daY=new B.bg("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c4,C.av,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.db_=new B.bg("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eX,C.bI,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.daS=new B.bg("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lQ,C.av,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.dc2=new B.bg("Ocupar\xe1 o primeiro lugar na lista",C.lQ,C.av,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.dc1=new B.bg("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.ck,C.bI,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.da1=new B.bg("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.ck,C.bI,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c6q=w([C.d9K,C.dbl,C.dbP,C.dbo,C.da6,C.d9a,C.dbZ,C.dag,C.d9H,C.da5,C.dai,C.daI,C.daT,C.daO,C.daY,C.db_,C.daS,C.dc2,C.dc1,C.da1],x.n)
C.d9e=new B.bg("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c4,C.av,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.dc6=new B.bg("pelas normas processuais brasileiras",C.cw,C.av,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.db6=new B.bg("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eX,C.av,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d9L=new B.bg("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.ck,C.bI,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.daG=new B.bg("de que o Brasil seja parte",C.ck,C.av,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cun=w([C.d9e,C.dc6,C.db6,C.d9L,C.daG],x.n)
C.d9i=new B.bg("A norma processual n\xe3o retroagir\xe1",C.c4,C.av,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.db1=new B.bg("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c4,C.av,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.dbi=new B.bg("respeitados os atos processuais praticados",C.ck,C.av,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d98=new B.bg("as situa\xe7\xf5es jur\xeddicas consolidadas",C.cw,C.bI,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d92=new B.bg("sob a vig\xeancia da norma revogada",C.eB,C.bI,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c6l=w([C.d9i,C.db1,C.dbi,C.d98,C.d92],x.n)
C.dbt=new B.bg("Na aus\xeancia de normas",C.ck,C.av,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d9g=new B.bg("que regulem processos eleitorais, trabalhistas ou administrativos",C.eB,C.av,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.da2=new B.bg("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c4,C.bI,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.dak=new B.bg("supletiva e subsidiariamente",C.cw,C.av,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.crk=w([C.dbt,C.d9g,C.da2,C.dak],x.n)
C.d9m=new B.bg("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c4,C.av,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.dbm=new B.bg("pelos ju\xedzes e pelos tribunais",C.cw,C.av,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.dbR=new B.bg("em todo o territ\xf3rio nacional",C.eB,C.av,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.daa=new B.bg("conforme as disposi\xe7\xf5es deste C\xf3digo",C.ck,C.bI,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c6g=w([C.d9m,C.dbm,C.dbR,C.daa],x.n)
C.dbC=new B.bg("Para postular em ju\xedzo",C.c4,C.av,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.dad=new B.bg("\xe9 necess\xe1rio ter interesse",C.cw,C.av,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d9B=new B.bg("e legitimidade",C.cw,C.av,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cPd=w([C.dbC,C.dad,C.d9B],x.n)
C.daV=new B.bg("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c4,C.av,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.day=new B.bg("salvo quando autorizado pelo ordenamento jur\xeddico",C.eX,C.av,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d9O=new B.bg("Havendo substitui\xe7\xe3o processual",C.ck,C.av,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d9I=new B.bg("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.eB,C.bI,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cUV=w([C.daV,C.day,C.d9O,C.d9I],x.n)
C.daJ=new B.bg("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c4,C.av,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.daF=new B.bg("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.cw,C.av,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.dam=new B.bg("da autenticidade ou da falsidade de documento",C.cw,C.av,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.cgM=w([C.daJ,C.daF,C.dam],x.n)
C.dc3=new B.bg("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c4,C.av,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.db8=new B.bg("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.eB,C.av,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cWm=w([C.dc3,C.db8],x.n)
C.dab=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira",C.c4,C.av,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.dau=new B.bg("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.ck,C.av,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.dbd=new B.bg("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.ck,C.av,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.dbc=new B.bg("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.ck,C.av,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.daL=new B.bg("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c4,C.bI,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.dbQ=new B.bg("ag\xeancia, filial ou sucursal",C.cw,C.bI,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.cbW=w([C.dab,C.dau,C.dbd,C.dbc,C.daL,C.dbQ],x.n)
C.dbL=new B.bg("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c4,C.av,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d90=new B.bg("de alimentos",C.cw,C.av,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d9R=new B.bg("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.ck,C.av,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d9G=new B.bg("o r\xe9u mantiver v\xednculos no Brasil",C.ck,C.bI,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d97=new B.bg("decorrentes de rela\xe7\xf5es de consumo",C.cw,C.av,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.dbI=new B.bg("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.ck,C.av,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.das=new B.bg("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.ck,C.bI,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cLy=w([C.dbL,C.d90,C.d9R,C.d9G,C.d97,C.dbI,C.das],x.n)
C.d96=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c4,C.av,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d9Q=new B.bg("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.cw,C.av,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d9X=new B.bg("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.cw,C.bI,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.dbM=new B.bg("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c4,C.av,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.dbO=new B.bg("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.ck,C.bI,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.dbu=new B.bg("ainda que o titular seja de nacionalidade estrangeira",C.eB,C.bI,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.cGK=w([C.d96,C.d9Q,C.d9X,C.dbM,C.dbO,C.dbu],x.n)
C.dbG=new B.bg("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c4,C.av,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.dbs=new B.bg("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c4,C.av,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d9n=new B.bg("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eX,C.av,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d94=new B.bg("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.eB,C.bI,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.coj=w([C.dbG,C.dbs,C.d9n,C.d94],x.n)
C.dac=new B.bg("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c4,C.av,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.dbh=new B.bg("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.cw,C.av,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.daq=new B.bg("em contrato internacional",C.ck,C.av,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d9_=new B.bg("arguida pelo r\xe9u na contesta\xe7\xe3o",C.ck,C.av,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.dbV=new B.bg("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eX,C.av,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cq5=w([C.dac,C.dbh,C.daq,C.d9_,C.dbV],x.n)
C.dbY=new B.bg("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c4,C.av,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.daj=new B.bg("respeito \xe0s garantias do devido processo legal",C.cw,C.av,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d9q=new B.bg("igualdade de tratamento entre nacionais e estrangeiros",C.cw,C.av,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.dbW=new B.bg("assist\xeancia judici\xe1ria aos necessitados",C.eB,C.bI,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.da_=new B.bg("publicidade processual",C.c4,C.bI,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d9P=new B.bg("exist\xeancia de autoridade central",C.cw,C.av,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.dbr=new B.bg("poder\xe1 realizar-se com base em reciprocidade",C.ck,C.bI,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d99=new B.bg("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c4,C.bI,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cDl=w([C.dbY,C.daj,C.d9q,C.dbW,C.da_,C.d9P,C.dbr,C.d99],x.n)
C.daA=new B.bg("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c4,C.av,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.daC=new B.bg("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c4,C.av,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d93=new B.bg("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.cw,C.av,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.db3=new B.bg("concess\xe3o de medida judicial de urg\xeancia",C.cw,C.av,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.daf=new B.bg("assist\xeancia jur\xeddica internacional",C.eB,C.bI,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.daB=new B.bg("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.eB,C.av,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cn2=w([C.daA,C.daC,C.d93,C.db3,C.daf,C.daB],x.n)
C.d9E=new B.bg("Cabe aux\xedlio direto",C.c4,C.av,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.dae=new B.bg("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.ck,C.av,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.dbJ=new B.bg("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.cw,C.av,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d9u=new B.bg("ju\xedzo de deliba\xe7\xe3o",C.cw,C.bI,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.ccS=w([C.d9E,C.dae,C.dbJ,C.d9u],x.n)
C.d0M=new A.dB([1,C.cfg,2,C.cLH,3,C.cyt,4,C.cod,5,C.cb8,6,C.cP_,7,C.ctR,8,C.crp,9,C.c5M,10,C.cfX,11,C.cJu,12,C.c6q,13,C.cun,14,C.c6l,15,C.crk,16,C.c6g,17,C.cPd,18,C.cUV,19,C.cgM,20,C.cWm,21,C.cbW,22,C.cLy,23,C.cGK,24,C.coj,25,C.cq5,26,C.cDl,27,C.cn2,28,C.ccS],x.mv)
C.dhJ={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.d0N=new A.a5(C.dhJ,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.dfX={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.d0Z=new A.a5(C.dfX,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.dga={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.d1U=new A.a5(C.dga,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.de6={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.d2r=new A.a5(C.de6,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.deh={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aXr=new A.F(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aVs=new A.F(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aVa=new A.F(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aUs=new A.F(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aTV=new A.F(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aYm=new A.F(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.mI=new A.a5(C.deh,[C.Ma,C.aXr,C.aVs,C.aVa,C.aUs,C.aTV,C.aYm],A.D("a5<c,F>"))
C.dfJ={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.d4V=new A.a5(C.dfJ,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.bdG=new B.J6("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",Y.a6W)
C.bdH=new B.J6("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",Y.ag1)
C.bdF=new B.J6("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",Y.ae7)
C.bdI=new B.J6("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",Y.agl)
C.bdJ=new B.J6("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",Y.a6s)
C.amu=new A.dB([1,C.bdG,2,C.bdH,3,C.bdF,4,C.bdI,5,C.bdJ],A.D("dB<p,J6>"))
C.d9Y=new B.bg("N\xe3o h\xe1 crime",C.c4,C.av,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d9y=new B.bg("lei anterior",C.cw,C.av,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.dav=new B.bg("que o defina",C.ck,C.bI,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.db7=new B.bg("N\xe3o h\xe1 pena",C.c4,C.av,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.dc_=new B.bg("pr\xe9via comina\xe7\xe3o legal",C.cw,C.av,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.cbJ=w([C.d9Y,C.d9y,C.dav,C.db7,C.dc_],x.n)
C.d9z=new B.bg("Ningu\xe9m pode ser punido",C.c4,C.av,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.dax=new B.bg("lei posterior",C.cw,C.av,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.dba=new B.bg("deixa de considerar crime",C.ck,C.av,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.dbk=new B.bg("cessando",C.lQ,C.bI,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.daD=new B.bg("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lQ,C.av,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.dbp=new B.bg("de qualquer modo favorecer o agente",C.ck,C.av,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.dc7=new B.bg("aplica-se aos fatos anteriores",C.c4,C.av,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.daz=new B.bg("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.eB,C.av,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c99=w([C.d9z,C.dax,C.dba,C.dbk,C.daD,C.dbp,C.dc7,C.daz],x.n)
C.d9M=new B.bg("lei excepcional ou tempor\xe1ria",C.cw,C.av,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.dbE=new B.bg("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.ck,C.bI,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.dat=new B.bg("cessadas as circunst\xe2ncias que a determinaram",C.ck,C.bI,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.daU=new B.bg("aplica-se ao fato praticado durante sua vig\xeancia",C.c4,C.av,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d9Z=new B.bg("durante sua vig\xeancia",C.eB,C.av,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.chF=w([C.d9M,C.dbE,C.dat,C.daU,C.d9Z],x.n)
C.dar=new B.bg("Considera-se praticado o crime",C.c4,C.av,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.dc4=new B.bg("momento da a\xe7\xe3o ou omiss\xe3o",C.cw,C.av,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.dbH=new B.bg("ainda que outro seja o momento do resultado",C.eX,C.av,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cJz=w([C.dar,C.dc4,C.dbH],x.n)
C.d9U=new B.bg("Aplica-se a lei brasileira",C.c4,C.av,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d9c=new B.bg("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eX,C.bI,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.dbF=new B.bg("crime cometido no territ\xf3rio nacional",C.ck,C.av,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.daX=new B.bg("extens\xe3o do territ\xf3rio nacional",C.cw,C.av,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d9N=new B.bg("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.ck,C.bI,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.dap=new B.bg("onde quer que se encontrem",C.eB,C.av,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.dbq=new B.bg("mercantes ou de propriedade privada",C.ck,C.bI,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.dbv=new B.bg("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.ck,C.av,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.dbB=new B.bg("tamb\xe9m aplic\xe1vel a lei brasileira",C.c4,C.bI,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d9d=new B.bg("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.ck,C.av,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d9b=new B.bg("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.ck,C.bI,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.dby=new B.bg("porto ou mar territorial do Brasil",C.ck,C.bI,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.ccl=w([C.d9U,C.d9c,C.dbF,C.daX,C.d9N,C.dap,C.dbq,C.dbv,C.dbB,C.d9d,C.d9b,C.dby],x.n)
C.d5a=new A.dB([1,C.cbJ,2,C.c99,3,C.chF,4,C.cJz,5,C.ccl],x.mv)
C.dfg={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.Hf={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c8c=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.cfU=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.cbL=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.cyT=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.cpz=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.c_={titulo:0,colunas:1,linhas:2}
C.cUK=w(["Momento","Quem age"],x.s)
C.cIK=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cBW=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.coM=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cjR=w([C.cIK,C.cBW,C.coM],x.E)
C.d5s=new A.a5(C.c_,["Quem faz o qu\xea",C.cUK,C.cjR],x.M)
C.bP={titulo:0,itens:1,nota:2}
C.cDQ=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.d47=new A.a5(C.bP,["Quem come\xe7a",C.cDQ,"Sem pedido, sem processo."],x.M)
C.cGo=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.d3z=new A.a5(C.bP,["Quem toca",C.cGo,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.cvS=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.d3x=new A.a5(C.bP,["Exce\xe7\xe3o da lei",C.cvS,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cFB=w([C.d47,C.d3z,C.d3x],x.J)
C.d7N=new A.a5(C.Hf,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c8c,C.cfU,y.d,C.cbL,C.cyT,C.cpz,C.d5s,C.cFB],x.M)
C.Hh={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.csl=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.clV=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cYe=w(["Parte","Papel no caso"],x.s)
C.cmx=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.ckF=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.co4=w(["Juiz","Toca as etapas e decide"],x.s)
C.cBM=w([C.cmx,C.ckF,C.co4],x.E)
C.d5l=new A.a5(C.c_,["No caso da Marina",C.cYe,C.cBM],x.M)
C.d6T=new A.a5(C.Hh,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.csl,C.clV,C.d5l],x.M)
C.cRr=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.d6t=new A.a5(C.dfg,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d7N,C.d6T,C.cRr,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.deg={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.Rx=new A.a5(C.deg,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.e7={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fZ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cqQ=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.cnZ=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c8C=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cM6=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.d3L=new A.a5(C.bP,["Quem exerce",C.cM6,"Dois andares do mesmo poder de julgar."],x.M)
C.cdJ=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.d3w=new A.a5(C.bP,["Onde exerce",C.cdJ,"O pa\xeds inteiro coberto."],x.M)
C.cm8=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.d3O=new A.a5(C.bP,["Como exerce",C.cm8,"Poder com regra, n\xe3o vontade solta."],x.M)
C.cox=w([C.d3L,C.d3w,C.d3O],x.J)
C.cLb=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cPq=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cqF=w(["Quem","O que faz"],x.s)
C.cT_=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cSC=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cDi=w(["Os dois","Exercem conforme o CPC"],x.s)
C.cgW=w([C.cT_,C.cSC,C.cDi],x.E)
C.d5U=new A.a5(C.c_,["Juiz e tribunal",C.cqF,C.cgW],x.M)
C.d1f=new A.a5(C.fZ,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cqQ,C.cnZ,y.p,C.c8C,C.cox,C.cLb,C.cPq,C.d5U],x.M)
C.eR={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.cH6=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cmB=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.ceE=w(["Etapa","Quem exerceu"],x.s)
C.csg=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c6N=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cZc=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.cz4=w([C.csg,C.c6N,C.cZc],x.E)
C.d5T=new A.a5(C.c_,["No caso do seu Ant\xf4nio",C.ceE,C.cz4],x.M)
C.d2k=new A.a5(C.eR,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.cH6,C.cmB,C.d5T],x.M)
C.chB=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d84=new A.a5(C.e7,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.d1f,C.d2k,C.chB,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cla=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cuB=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.chO=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cUc=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.d3Q=new A.a5(C.bP,["Im\xf3vel aqui",C.cUc,"A terra manda no foro."],x.M)
C.cly=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.d3G=new A.a5(C.bP,["Heran\xe7a aqui",C.cly,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c6R=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.d3A=new A.a5(C.bP,["Partilha aqui",C.c6R,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cPB=w([C.d3Q,C.d3G,C.d3A],x.J)
C.cEx=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cPu=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.c5q=w(["Mat\xe9ria","Regra"],x.s)
C.cP9=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cXB=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.cc2=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c6P=w([C.cP9,C.cXB,C.cc2],x.E)
C.d5v=new A.a5(C.c_,["Compet\xeancia exclusiva do art. 23",C.c5q,C.c6P],x.M)
C.d1c=new A.a5(C.fZ,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.cla,C.cuB,y.o,C.chO,C.cPB,C.cEx,C.cPu,C.d5v],x.M)
C.cd6=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cK8=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.acK=w(["Fato","Consequ\xeancia"],x.s)
C.cJq=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c6i=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cX8=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.cbR=w([C.cJq,C.c6i,C.cX8],x.E)
C.d5G=new A.a5(C.c_,["No caso da Beatriz",C.acK,C.cbR],x.M)
C.d2e=new A.a5(C.eR,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.cd6,C.cK8,C.d5G],x.M)
C.cA1=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d85=new A.a5(C.e7,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.d1c,C.d2e,C.cA1,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.Hg={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.cGL=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cEu=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eS={itens:0,nota:1,titulo:2}
C.cX9=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.d4z=new A.a5(C.eS,[C.cX9,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cTT=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.d4O=new A.a5(C.eS,[C.cTT,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.cok=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.d4v=new A.a5(C.eS,[C.cok,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.ccy=w([C.d4z,C.d4O,C.d4v],x.J)
C.cwQ=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.cpT=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.ca3=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.aay=w(["Ponto","Regra"],x.s)
C.c9V=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cQo=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.cey=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.ci5=w([C.c9V,C.cQo,C.cey],x.E)
C.d63=new A.a5(C.c_,["Surpresa proibida",C.aay,C.ci5],x.M)
C.d1Y=new A.a5(C.Hg,[y.d,C.cGL,C.cEu,C.ccy,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cwQ,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.cpT,C.ca3,C.d63],x.M)
C.chR=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.ch1=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cul=w(["Momento","O que aconteceu"],x.s)
C.chc=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cnk=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.cc7=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cVR=w([C.chc,C.cnk,C.cc7],x.E)
C.d5z=new A.a5(C.c_,["No sal\xe3o do Roberto",C.cul,C.cVR],x.M)
C.d2j=new A.a5(C.eR,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.chR,C.ch1,C.d5z],x.M)
C.c8Q=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d86=new A.a5(C.e7,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.d1Y,C.d2j,C.c8Q,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.ckN=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cmt=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cMD=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cqm=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.d4b=new A.a5(C.bP,["Interesse",C.cqm,"Processo precisa servir para alguma coisa."],x.M)
C.cPE=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.d4n=new A.a5(C.bP,["Legitimidade",C.cPE,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.cyI=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.d3M=new A.a5(C.bP,["Sem um dos dois",C.cyI,"A porta fecha na entrada."],x.M)
C.ctA=w([C.d4b,C.d4n,C.d3M],x.J)
C.cLn=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.coO=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cSO=w(["Requisito","Pergunta que responde"],x.s)
C.cfR=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c7e=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cHz=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.ckX=w([C.cfR,C.c7e,C.cHz],x.E)
C.d5K=new A.a5(C.c_,["Interesse e legitimidade",C.cSO,C.ckX],x.M)
C.d18=new A.a5(C.fZ,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.ckN,C.cmt,y.p,C.cMD,C.ctA,C.cLn,C.coO,C.d5K],x.M)
C.cpq=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.ct7=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.caL=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c61=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cYr=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cJ7=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cEP=w([C.c61,C.cYr,C.cJ7],x.E)
C.d5P=new A.a5(C.c_,["No caso da Renata",C.caL,C.cEP],x.M)
C.d2f=new A.a5(C.eR,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cpq,C.ct7,C.d5P],x.M)
C.cke=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d87=new A.a5(C.e7,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.d18,C.d2f,C.cke,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cEJ=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cDK=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.cgq=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.cbz=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.d3K=new A.a5(C.bP,["As garantias",C.cbz,"Cooperar n\xe3o atropela direitos."],x.M)
C.cu4=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.d40=new A.a5(C.bP,["O canal",C.cu4,"Pedido tem caminho oficial."],x.M)
C.cY4=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.d3X=new A.a5(C.bP,["Os limites",C.cY4,"A ponte tem regras e fronteira."],x.M)
C.cP4=w([C.d3K,C.d40,C.d3X],x.J)
C.cS5=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c74=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cWC=w(["Base","Como funciona"],x.s)
C.cpa=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cRw=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cXP=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cqY=w([C.cpa,C.cRw,C.cXP],x.E)
C.d5f=new A.a5(C.c_,["As bases do art. 26",C.cWC,C.cqY],x.M)
C.d19=new A.a5(C.fZ,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cEJ,C.cDK,y.k,C.cgq,C.cP4,C.cS5,C.c74,C.d5f],x.M)
C.cf3=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.cpU=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cFo=w(["Garantia","Onde aparece"],x.s)
C.cfT=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.cky=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cUC=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c71=w([C.cfT,C.cky,C.cUC],x.E)
C.d5A=new A.a5(C.c_,["No caso do Paulo",C.cFo,C.c71],x.M)
C.d2c=new A.a5(C.eR,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.cf3,C.cpU,C.d5A],x.M)
C.cs5=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d88=new A.a5(C.e7,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.d19,C.d2c,C.cs5,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cYN=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cHG=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.c5h=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cq4=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.d3I=new A.a5(C.bP,["Regra",C.cq4,"O dono decide pelo direito dele."],x.M)
C.cM0=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.d49=new A.a5(C.bP,["Exce\xe7\xe3o",C.cM0,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c5R=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.d4i=new A.a5(C.bP,["Substitu\xeddo",C.c5R,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cD2=w([C.d3I,C.d49,C.d4i],x.J)
C.cXV=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cns=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.ck4=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.caI=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.cr8=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c93=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.ctu=w([C.caI,C.cr8,C.c93],x.E)
C.d61=new A.a5(C.c_,["Regra e exce\xe7\xe3o",C.ck4,C.ctu],x.M)
C.d17=new A.a5(C.fZ,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cYN,C.cHG,y.p,C.c5h,C.cD2,C.cXV,C.cns,C.d61],x.M)
C.cmU=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.cgF=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.cfz=w(["Quem","Papel no processo"],x.s)
C.c9_=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cVH=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cy5=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cQ0=w([C.c9_,C.cVH,C.cy5],x.E)
C.d5p=new A.a5(C.c_,["No caso do Jorge",C.cfz,C.cQ0],x.M)
C.d2i=new A.a5(C.eR,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cmU,C.cgF,C.d5p],x.M)
C.cYk=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d89=new A.a5(C.e7,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.d17,C.d2i,C.cYk,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.caG=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.cgD=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cHE=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.clg=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.d3H=new A.a5(C.bP,["Onde entra",C.clg,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cqv=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.d3C=new A.a5(C.bP,["Como entra",C.cqv,"Reserva que completa, n\xe3o substitui."],x.M)
C.c9C=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.d3B=new A.a5(C.bP,["Limite",C.c9C,"Ajuda s\xf3 onde cabe."],x.M)
C.cqt=w([C.d3H,C.d3C,C.d3B],x.J)
C.ct6=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.cjQ=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.cby=w(["Jeito","O que faz"],x.s)
C.chk=w(["Supletiva","Completa a regra que falta"],x.s)
C.cEW=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cWz=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.csv=w([C.chk,C.cEW,C.cWz],x.E)
C.d5k=new A.a5(C.c_,["Supletiva e subsidi\xe1ria",C.cby,C.csv],x.M)
C.d1d=new A.a5(C.fZ,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.caG,C.cgD,y.g,C.cHE,C.cqt,C.ct6,C.cjQ,C.d5k],x.M)
C.cDP=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.cm6=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.agv=w(["Ponto","Regra aplicada"],x.s)
C.czA=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.chs=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cMq=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cmo=w([C.czA,C.chs,C.cMq],x.E)
C.d5E=new A.a5(C.c_,["No caso da S\xf4nia",C.agv,C.cmo],x.M)
C.d24=new A.a5(C.eR,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cDP,C.cm6,C.d5E],x.M)
C.cwe=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d8a=new A.a5(C.e7,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.d1d,C.d24,C.cwe,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c7x=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.cfa=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cJp=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cGt=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.d4e=new A.a5(C.bP,["Regra geral",C.cGt,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.ct1=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.d3F=new A.a5(C.bP,["Exce\xe7\xe3o",C.ct1,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cue=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.d4d=new A.a5(C.bP,["N\xe3o afasta",C.cue,"Contrato n\xe3o vira tratado."],x.M)
C.cmv=w([C.d4e,C.d3F,C.d4d],x.J)
C.c6k=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.ch8=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cWL=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.cf5=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.clx=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cqr=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.chZ=w([C.cf5,C.clx,C.cqr],x.E)
C.d5M=new A.a5(C.c_,["Regra e exce\xe7\xe3o",C.cWL,C.chZ],x.M)
C.d1_=new A.a5(C.fZ,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c7x,C.cfa,y.g,C.cJp,C.cmv,C.c6k,C.ch8,C.d5M],x.M)
C.cVn=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.cei=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.cvO=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cyE=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cvE=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cMB=w([C.cvO,C.cyE,C.cvE],x.E)
C.d5q=new A.a5(C.c_,["No caso da Beatriz",C.agv,C.cMB],x.M)
C.d2d=new A.a5(C.eR,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cVn,C.cei,C.d5q],x.M)
C.cUZ=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d8b=new A.a5(C.e7,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.d1_,C.d2d,C.cUZ,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cFy=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.cp4=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.cu2=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.cbH=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.d3U=new A.a5(C.bP,["Alimentos",C.cbH,"Quem precisa receber fica protegido."],x.M)
C.cM1=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.d45=new A.a5(C.bP,["Consumo",C.cM1,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cJI=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.d3P=new A.a5(C.bP,["Submiss\xe3o",C.cJI,"Quem aceita, responde aqui."],x.M)
C.cQn=w([C.d3U,C.d45,C.d3P],x.J)
C.cnd=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cC_=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cM5=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cHI=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c9a=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.cdX=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c5S=w([C.cHI,C.c9a,C.cdX],x.E)
C.d5F=new A.a5(C.c_,["As tr\xeas frentes do art. 22",C.cM5,C.c5S],x.M)
C.d1e=new A.a5(C.fZ,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cFy,C.cp4,y.o,C.cu2,C.cQn,C.cnd,C.cC_,C.d5F],x.M)
C.coe=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cOw=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cwm=w(["Porta do art. 22","Como se abre"],x.s)
C.ctd=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.chW=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cSI=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.cs4=w([C.ctd,C.chW,C.cSI],x.E)
C.d5Z=new A.a5(C.c_,["No caso da Juliana",C.cwm,C.cs4],x.M)
C.d29=new A.a5(C.eR,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.coe,C.cOw,C.d5Z],x.M)
C.cad=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d8c=new A.a5(C.e7,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.d1e,C.d29,C.cad,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cfs=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cCe=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.czw=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cTF=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.d4G=new A.a5(C.eS,[C.cTF,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cSJ=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.d4I=new A.a5(C.eS,[C.cSJ,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.ctO=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.d4y=new A.a5(C.eS,[C.ctO,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.cb4=w([C.d4G,C.d4I,C.d4y],x.J)
C.ciL=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.cbf=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.cel=w(["Conduta","Resultado"],x.s)
C.c9J=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.ceq=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.cgC=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.ccj=w([C.c9J,C.ceq,C.cgC],x.E)
C.d5j=new A.a5(C.c_,["Jogo limpo e jogo sujo",C.cel,C.ccj],x.M)
C.d13=new A.a5(C.fZ,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.cfs,C.cCe,y.d,C.czw,C.cb4,C.ciL,C.cbf,C.d5j],x.M)
C.cYW=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.ciW=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.com=w(["Pe\xe7a","O que provou"],x.s)
C.cto=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.cbg=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cJB=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.coz=w([C.cto,C.cbg,C.cJB],x.E)
C.d5Q=new A.a5(C.c_,["No caso da Renata",C.com,C.coz],x.M)
C.d2l=new A.a5(C.eR,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cYW,C.ciW,C.d5Q],x.M)
C.czF=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d8d=new A.a5(C.e7,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.d13,C.d2l,C.czF,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.ccp=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.c5k=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.cfJ=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.cvQ=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.d3N=new A.a5(C.bP,["A cl\xe1usula",C.cvQ,"O combinado aponta para fora."],x.M)
C.csc=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.d4l=new A.a5(C.bP,["O momento",C.csc,"A defesa precisa levantar o ponto."],x.M)
C.cW5=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.d3v=new A.a5(C.bP,["O limite",C.cW5,"Nem toda causa pode ser exportada."],x.M)
C.cUi=w([C.d3N,C.d4l,C.d3v],x.J)
C.ciK=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.cbq=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.coE=w(["Requisito","Efeito"],x.s)
C.c6h=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.cH3=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.ckf=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cQP=w([C.c6h,C.cH3,C.ckf],x.E)
C.d5Y=new A.a5(C.c_,["Quando o Brasil sai da causa",C.coE,C.cQP],x.M)
C.d1a=new A.a5(C.fZ,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.ccp,C.c5k,y.o,C.cfJ,C.cUi,C.ciK,C.cbq,C.d5Y],x.M)
C.cnf=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.cfu=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.cgY=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.cgH=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.cdo=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cwW=w([C.cgY,C.cgH,C.cdo],x.E)
C.d5c=new A.a5(C.c_,["No caso da Helena",C.acK,C.cwW],x.M)
C.d2h=new A.a5(C.eR,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cnf,C.cfu,C.d5c],x.M)
C.cPn=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d8e=new A.a5(C.e7,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.d1a,C.d2h,C.cPn,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c9O=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.cu_=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c68=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.ckx=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.d4c=new A.a5(C.bP,["R\xe9u aqui",C.ckx,"A pessoa responde onde mora ou se instala."],x.M)
C.ctw=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.d4q=new A.a5(C.bP,["Obriga\xe7\xe3o aqui",C.ctw,"O cumprimento puxa o processo."],x.M)
C.cGe=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.d3T=new A.a5(C.bP,["Fato ou ato aqui",C.cGe,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cOX=w([C.d4c,C.d4q,C.d3T],x.J)
C.cnz=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cNP=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cI7=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.cl4=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c6F=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.clj=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.cu7=w([C.cl4,C.c6F,C.clj],x.E)
C.d5b=new A.a5(C.c_,["As tr\xeas liga\xe7\xf5es do art. 21",C.cI7,C.cu7],x.M)
C.d12=new A.a5(C.fZ,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c9O,C.cu_,y.o,C.c68,C.cOX,C.cnz,C.cNP,C.d5b],x.M)
C.cfv=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c5T=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cOv=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cFJ=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cC2=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cU8=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.cdV=w([C.cFJ,C.cC2,C.cU8],x.E)
C.d5u=new A.a5(C.c_,["No caso da Camila",C.cOv,C.cdV],x.M)
C.d2a=new A.a5(C.eR,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.cfv,C.c5T,C.d5u],x.M)
C.ce9=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d8f=new A.a5(C.e7,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.d12,C.d2a,C.ce9,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cHp=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.ckn=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cq8=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.csi=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.d4j=new A.a5(C.bP,["Regra",C.csi,"A porta n\xe3o fecha com o dano."],x.M)
C.cSs=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.d3R=new A.a5(C.bP,["Utilidade",C.cSs,"Declarar continua servindo."],x.M)
C.cRB=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.d4h=new A.a5(C.bP,["N\xe3o confunda",C.cRB,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cEl=w([C.d4j,C.d3R,C.d4h],x.J)
C.cwU=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cYL=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.cdG=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.ccN=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cZa=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.cw_=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cYj=w([C.ccN,C.cZa,C.cw_],x.E)
C.d6_=new A.a5(C.c_,["Antes e depois da viola\xe7\xe3o",C.cdG,C.cYj],x.M)
C.d11=new A.a5(C.fZ,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.cHp,C.ckn,y.p,C.cq8,C.cEl,C.cwU,C.cYL,C.d6_],x.M)
C.ciQ=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cpc=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.cgc=w(["Fato","Efeito"],x.s)
C.cYd=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cRv=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cPy=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.ccu=w([C.cYd,C.cRv,C.cPy],x.E)
C.d5S=new A.a5(C.c_,["No caso do Thiago",C.cgc,C.ccu],x.M)
C.d26=new A.a5(C.eR,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.ciQ,C.cpc,C.d5S],x.M)
C.czU=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d8g=new A.a5(C.e7,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.d11,C.d26,C.czU,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cTC=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.cpr=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.cA2=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c9N=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.d4m=new A.a5(C.bP,["Comunicar e provar",C.c9N,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c5O=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.d4a=new A.a5(C.bP,["Decidir e cumprir",C.c5O,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cJt=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.d3S=new A.a5(C.bP,["Apoiar e completar",C.cJt,"A lista fecha sem abrir para o proibido."],x.M)
C.cVF=w([C.d4m,C.d4a,C.d3S],x.J)
C.cSx=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cER=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cmp=w(["Objeto","Exemplo"],x.s)
C.cNh=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.cgl=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cub=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.clA=w([C.cNh,C.cgl,C.cub],x.E)
C.d5x=new A.a5(C.c_,["Os objetos do art. 27",C.cmp,C.clA],x.M)
C.d1g=new A.a5(C.fZ,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cTC,C.cpr,y.k,C.cA2,C.cVF,C.cSx,C.cER,C.d5x],x.M)
C.cpI=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.ccq=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.cu3=w(["Objeto","Como aparece"],x.s)
C.ctE=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cSA=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.cfH=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cr3=w([C.ctE,C.cSA,C.cfH],x.E)
C.d5o=new A.a5(C.c_,["No caso da L\xedvia",C.cu3,C.cr3],x.M)
C.d25=new A.a5(C.eR,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.cpI,C.ccq,C.d5o],x.M)
C.cTL=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d8h=new A.a5(C.e7,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.d1g,C.d25,C.cTL,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cLj=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cnl=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.cdh=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.ca5=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.d42=new A.a5(C.bP,["Passado",C.ca5,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.cdv=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.d3E=new A.a5(C.bP,["Futuro",C.cdv,"Processo velho, regra nova daqui para frente."],x.M)
C.cgQ=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.d4o=new A.a5(C.bP,["Cuidado",C.cgQ,"Isolamento dos atos processuais."],x.M)
C.cv9=w([C.d42,C.d3E,C.d4o],x.J)
C.cna=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cZk=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cnm=w(["Momento","Regra que vale"],x.s)
C.cVz=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cIx=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cYt=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.cgT=w([C.cVz,C.cIx,C.cYt],x.E)
C.d5L=new A.a5(C.c_,["Antes e depois da regra nova",C.cnm,C.cgT],x.M)
C.d1b=new A.a5(C.fZ,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cLj,C.cnl,y.g,C.cdh,C.cv9,C.cna,C.cZk,C.d5L],x.M)
C.c76=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.ce4=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.cd_=w(["Ato","Destino"],x.s)
C.cL8=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.ckY=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cQI=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cuh=w([C.cL8,C.ckY,C.cQI],x.E)
C.d5i=new A.a5(C.c_,["No caso do Andr\xe9",C.cd_,C.cuh],x.M)
C.d2b=new A.a5(C.eR,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c76,C.ce4,C.d5i],x.M)
C.cpx=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d8i=new A.a5(C.e7,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.d1b,C.d2b,C.cpx,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ccR=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.cpJ=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cOR=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c7o=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.d4E=new A.a5(C.eS,[C.c7o,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.chP=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.d4M=new A.a5(C.eS,[C.chP,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.ckk=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.d4N=new A.a5(C.eS,[C.ckk,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cFj=w([C.d4E,C.d4M,C.d4N],x.J)
C.cX1=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cRT=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.crB=w(["Quem","Como coopera"],x.s)
C.c7a=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cn1=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.cAc=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.cga=w([C.c7a,C.cn1,C.cAc],x.E)
C.d5D=new A.a5(C.c_,["Cada um faz a sua parte",C.crB,C.cga],x.M)
C.d15=new A.a5(C.fZ,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.ccR,C.cpJ,y.d,C.cOR,C.cFj,C.cX1,C.cRT,C.d5D],x.M)
C.cqP=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.cdl=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cCJ=w(["Lado","O que entregou"],x.s)
C.coS=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.cfw=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cpi=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cP5=w([C.coS,C.cfw,C.cpi],x.E)
C.d62=new A.a5(C.c_,["No caso da Paula",C.cCJ,C.cP5],x.M)
C.d2o=new A.a5(C.eR,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cqP,C.cdl,C.d62],x.M)
C.cxv=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d8j=new A.a5(C.e7,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.d15,C.d2o,C.cxv,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.cbx=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.ccZ=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.ckB=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cYf=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cDj=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cnb=w(["Pe\xe7a","Papel"],x.s)
C.cts=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.cyz=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cqR=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.cap=w([C.cts,C.cyz,C.cqR],x.E)
C.d5d=new A.a5(C.c_,["A r\xe9gua e o caminho",C.cnb,C.cap],x.M)
C.cT7=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.d3V=new A.a5(C.bP,["A r\xe9gua",C.cT7,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c75=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.d43=new A.a5(C.bP,["Direitos no caminho",C.c75,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.cjZ=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.d4k=new A.a5(C.bP,["Se ferir",C.cjZ,"Processo injusto n\xe3o se sustenta."],x.M)
C.cWX=w([C.d3V,C.d43,C.d4k],x.J)
C.d7O=new A.a5(C.Hf,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.cbx,C.ccZ,y.d,C.ckB,C.cYf,C.cDj,C.d5d,C.cWX],x.M)
C.ciT=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c9c=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.ckc=w(["Lado","Direito"],x.s)
C.cbN=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cqa=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.cef=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cR6=w([C.cbN,C.cqa,C.cef],x.E)
C.d5I=new A.a5(C.c_,["Na audi\xeancia da L\xfacia",C.ckc,C.cR6],x.M)
C.d6U=new A.a5(C.Hh,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.ciT,C.c9c,C.d5I],x.M)
C.cxL=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d8k=new A.a5(C.e7,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d7O,C.d6U,C.cxL,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.cbM=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cPo=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cD1=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.d4x=new A.a5(C.eS,[C.cD1,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cFs=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.d4D=new A.a5(C.eS,[C.cFs,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cLV=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.d4R=new A.a5(C.eS,[C.cLV,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.csB=w([C.d4x,C.d4D,C.d4R],x.J)
C.cOG=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cE5=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cFO=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.chw=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c6T=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cVm=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.ce3=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.cdy=w([C.c6T,C.cVm,C.ce3],x.E)
C.d5e=new A.a5(C.c_,["A fila da senten\xe7a",C.chw,C.cdy],x.M)
C.d1X=new A.a5(C.Hg,[y.d,C.cbM,C.cPo,C.csB,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cOG,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cE5,C.cFO,C.d5e],x.M)
C.c9Y=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c9L=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cLr=w(["Momento","Posi\xe7\xe3o"],x.s)
C.ccD=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.cfW=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cHL=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cD4=w([C.ccD,C.cfW,C.cHL],x.E)
C.d5y=new A.a5(C.c_,["Na fila do Carlos",C.cLr,C.cD4],x.M)
C.d28=new A.a5(C.eR,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c9Y,C.c9L,C.d5y],x.M)
C.ckz=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d8l=new A.a5(C.e7,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.d1X,C.d28,C.ckz,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cc1=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c9e=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cEq=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.d4H=new A.a5(C.eS,[C.cEq,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cyo=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.d4L=new A.a5(C.eS,[C.cyo,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.cjX=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.d4B=new A.a5(C.eS,[C.cjX,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.czZ=w([C.d4H,C.d4L,C.d4B],x.J)
C.cgX=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c6U=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.cGO=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.coD=w(["Regra","Efeito"],x.s)
C.cwo=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cmj=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.ceH=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.cf4=w([C.cwo,C.cmj,C.ceH],x.E)
C.d5O=new A.a5(C.c_,["Porta e motivo",C.coD,C.cf4],x.M)
C.d1Z=new A.a5(C.Hg,[y.d,C.cc1,C.c9e,C.czZ,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.cgX,"Entenda o art. 11: porta aberta e motivo escrito",C.c6U,C.cGO,C.d5O],x.M)
C.cTd=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c5I=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cwB=w(["Caso","Como foi"],x.s)
C.cIz=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.cjj=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cuo=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cZe=w([C.cIz,C.cjj,C.cuo],x.E)
C.d5m=new A.a5(C.c_,["Nos dois julgamentos",C.cwB,C.cZe],x.M)
C.d2m=new A.a5(C.eR,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cTd,C.c5I,C.d5m],x.M)
C.clU=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d8m=new A.a5(C.e7,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.d1Z,C.d2m,C.clU,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cOQ=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.cgB=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cIl=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.d4C=new A.a5(C.eS,[C.cIl,"Primeiro ouve, depois decide.","A regra"],x.M)
C.cnW=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.d4F=new A.a5(C.eS,[C.cnW,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cuL=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.d4A=new A.a5(C.eS,[C.cuL,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.ckM=w([C.d4C,C.d4F,C.d4A],x.J)
C.crs=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.ccI=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.ccr=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cPx=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cLf=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cCN=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cuK=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.cd7=w([C.cLf,C.cCN,C.cuK],x.E)
C.d5w=new A.a5(C.c_,["Regra e exce\xe7\xf5es",C.cPx,C.cd7],x.M)
C.d1W=new A.a5(C.Hg,[y.d,C.cOQ,C.cgB,C.ckM,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.crs,"Entenda o art. 9: primeiro ouve, depois decide contra",C.ccI,C.ccr,C.d5w],x.M)
C.cVg=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cSn=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cN4=w(["Caso","Ordem da oitiva"],x.s)
C.cL1=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cG8=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cIy=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c94=w([C.cL1,C.cG8,C.cIy],x.E)
C.d5W=new A.a5(C.c_,["Na semana da Camila",C.cN4,C.c94],x.M)
C.d2p=new A.a5(C.eR,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cVg,C.cSn,C.d5W],x.M)
C.cgd=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d8n=new A.a5(C.e7,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.d1W,C.d2p,C.cgd,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cFl=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cTD=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cHF=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cEM=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.d4_=new A.a5(C.bP,["O pedido",C.cEM,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.cvX=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.d3Y=new A.a5(C.bP,["O que n\xe3o existe",C.cvX,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.cka=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.d4r=new A.a5(C.bP,["O caminho",C.cka,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cZf=w([C.d4_,C.d3Y,C.d4r],x.J)
C.cbE=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c9o=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.ca_=w(["Situa\xe7\xe3o","Via"],x.s)
C.cqC=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.cpv=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cHA=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cwG=w([C.cqC,C.cpv,C.cHA],x.E)
C.d5R=new A.a5(C.c_,["Aux\xedlio direto ou homologa\xe7\xe3o",C.ca_,C.cwG],x.M)
C.d16=new A.a5(C.fZ,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cFl,C.cTD,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cHF,C.cZf,C.cbE,C.c9o,C.d5R],x.M)
C.cpG=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.csW=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.ch4=w(["Elemento","Consequ\xeancia"],x.s)
C.cCZ=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.clk=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cq1=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cUr=w([C.cCZ,C.clk,C.cq1],x.E)
C.d5H=new A.a5(C.c_,["No caso da testemunha",C.ch4,C.cUr],x.M)
C.d2n=new A.a5(C.eR,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.cpG,C.csW,C.d5H],x.M)
C.cD_=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d8o=new A.a5(C.e7,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.d16,C.d2n,C.cD_,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cnt=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cY1=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cFk=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cHN=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cWF=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cqd=w(["Etapa","O que entrega"],x.s)
C.cYg=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.cfN=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cV_=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.ccc=w([C.cYg,C.cfN,C.cV_],x.E)
C.d5h=new A.a5(C.c_,["Ganhar de verdade",C.cqd,C.ccc],x.M)
C.cho=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.d3D=new A.a5(C.bP,["Completa",C.cho,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.cbD=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.d41=new A.a5(C.bP,["No tempo justo",C.cbD,"Nem atropelo, nem eternidade."],x.M)
C.cl8=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.d44=new A.a5(C.bP,["De verdade",C.cl8,"Ganhar \xe9 receber."],x.M)
C.czd=w([C.d3D,C.d41,C.d44],x.J)
C.d7P=new A.a5(C.Hf,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cnt,C.cY1,y.d,C.cFk,C.cHN,C.cWF,C.d5h,C.czd],x.M)
C.cib=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c5E=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.cfD=w(["Etapa","Resultado"],x.s)
C.crZ=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cwJ=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cHu=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cqN=w([C.crZ,C.cwJ,C.cHu],x.E)
C.d5r=new A.a5(C.c_,["No caso da dona Cleusa",C.cfD,C.cqN],x.M)
C.d6S=new A.a5(C.Hh,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.cib,C.c5E,C.d5r],x.M)
C.cam=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d8p=new A.a5(C.e7,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d7P,C.d6S,C.cam,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.cyx=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.cfG=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cLs=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cqb=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.d4u=new A.a5(C.eS,[C.cqb,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.cgZ=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.d4w=new A.a5(C.eS,[C.cgZ,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cLX=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.d4J=new A.a5(C.eS,[C.cLX,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cM2=w([C.d4u,C.d4w,C.d4J],x.J)
C.ckC=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.cAf=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c8m=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.cou=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.ccd=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cMC=w([C.c8m,C.cou,C.ccd],x.E)
C.d5V=new A.a5(C.c_,["Mesmas chances",C.aay,C.cMC],x.M)
C.d10=new A.a5(C.fZ,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.cyx,C.cfG,y.d,C.cLs,C.cM2,C.ckC,C.cAf,C.d5V],x.M)
C.chi=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.clt=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cQO=w(["Momento","Direito garantido"],x.s)
C.csD=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cO4=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cYp=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.cf1=w([C.csD,C.cO4,C.cYp],x.E)
C.d5N=new A.a5(C.c_,["Na causa da S\xf4nia",C.cQO,C.cf1],x.M)
C.d22=new A.a5(C.eR,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.chi,C.clt,C.d5N],x.M)
C.ccG=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d8q=new A.a5(C.e7,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.d10,C.d22,C.ccG,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5G=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cmf=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cYF=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cqA=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cIr=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cqG=w(["Caminho","Como funciona"],x.s)
C.cPQ=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cQh=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c5B=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.cce=w([C.cPQ,C.cQh,C.c5B],x.E)
C.d5X=new A.a5(C.c_,["Caminhos de solu\xe7\xe3o",C.cqG,C.cce],x.M)
C.cw5=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.d46=new A.a5(C.bP,["Porta aberta",C.cw5,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cOF=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.d3Z=new A.a5(C.bP,["Sem briga",C.cOF,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cuf=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.d3y=new A.a5(C.bP,["Arbitragem",C.cuf,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cWZ=w([C.d46,C.d3Z,C.d3y],x.J)
C.d7Q=new A.a5(C.Hf,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c5G,C.cmf,y.d,C.cYF,C.cqA,C.cIr,C.d5X,C.cWZ],x.M)
C.cq0=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.caJ=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cVD=w(["Momento","O que vale"],x.s)
C.cWA=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cLJ=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cW3=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.cak=w([C.cWA,C.cLJ,C.cW3],x.E)
C.d60=new A.a5(C.c_,["No caso do muro",C.cVD,C.cak],x.M)
C.d6R=new A.a5(C.Hh,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.cq0,C.caJ,C.d60],x.M)
C.c9P=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d8r=new A.a5(C.e7,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d7Q,C.d6R,C.c9P,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.cpX=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cUI=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.czc=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cL0=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.d4g=new A.a5(C.bP,["Rela\xe7\xe3o jur\xeddica",C.cL0,"O juiz diz como as coisas s\xe3o."],x.M)
C.cJM=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.d48=new A.a5(C.bP,["Documento",C.cJM,"Verdadeiro ou falso, declarado."],x.M)
C.c66=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.d4p=new A.a5(C.bP,["Efeito",C.c66,"Declarar j\xe1 resolve."],x.M)
C.cNl=w([C.d4g,C.d48,C.d4p],x.J)
C.cvT=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cFX=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cqS=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cOP=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cLx=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cxu=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.ceQ=w([C.cOP,C.cLx,C.cxu],x.E)
C.d5t=new A.a5(C.c_,["O que pode ser declarado",C.cqS,C.ceQ],x.M)
C.d1i=new A.a5(C.fZ,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.cpX,C.cUI,y.p,C.czc,C.cNl,C.cvT,C.cFX,C.d5t],x.M)
C.cfI=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cEV=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cn7=w(["Pedido","Resultado"],x.s)
C.cr9=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.cao=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.clZ=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cwS=w([C.cr9,C.cao,C.clZ],x.E)
C.d5n=new A.a5(C.c_,["No caso da Camila",C.cn7,C.cwS],x.M)
C.d27=new A.a5(C.eR,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.cfI,C.cEV,C.d5n],x.M)
C.cvp=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d8s=new A.a5(C.e7,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.d1i,C.d27,C.cvp,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cuv=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cj9=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cX3=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cOH=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.d4f=new A.a5(C.bP,["Processo l\xe1 fora",C.cOH,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cN6=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.d3W=new A.a5(C.bP,["Ressalva",C.cN6,"O tratado pode mudar a regra."],x.M)
C.csj=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.d3J=new A.a5(C.bP,["Homologa\xe7\xe3o",C.csj,"Os dois caminhos coexistem."],x.M)
C.crx=w([C.d4f,C.d3W,C.d3J],x.J)
C.cp_=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cZ2=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cYE=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cWD=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cGq=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cJA=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.ccX=w([C.cWD,C.cGq,C.cJA],x.E)
C.d5B=new A.a5(C.c_,["Processo fora e processo aqui",C.cYE,C.ccX],x.M)
C.d1h=new A.a5(C.fZ,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cuv,C.cj9,y.o,C.cX3,C.crx,C.cp_,C.cZ2,C.d5B],x.M)
C.c6O=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.cf_=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.cbV=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.cob=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cjo=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c8k=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cYc=w([C.cob,C.cjo,C.c8k],x.E)
C.d5J=new A.a5(C.c_,["No caso do Ricardo",C.cbV,C.cYc],x.M)
C.d23=new A.a5(C.eR,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c6O,C.cf_,C.d5J],x.M)
C.cud=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d8t=new A.a5(C.e7,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.d1h,C.d23,C.cud,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cK7=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.cfb=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cJh=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.ch_=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.d4Q=new A.a5(C.eS,[C.ch_,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cEY=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.d4K=new A.a5(C.eS,[C.cEY,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.crg=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.d4P=new A.a5(C.eS,[C.crg,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.cAh=w([C.d4Q,C.d4K,C.d4P],x.J)
C.czW=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cL3=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.cbr=w(["Cuidado","O que manda"],x.s)
C.cn_=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cLg=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.cs2=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cI5=w([C.cn_,C.cLg,C.cs2],x.E)
C.d5g=new A.a5(C.c_,["Os cuidados do juiz",C.cbr,C.cI5],x.M)
C.d14=new A.a5(C.fZ,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cK7,C.cfb,y.d,C.cJh,C.cAh,C.czW,C.cL3,C.d5g],x.M)
C.cmP=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.caD=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cn4=w(["Parte","Resultado"],x.s)
C.ced=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cqf=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cY9=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cnj=w([C.ced,C.cqf,C.cY9],x.E)
C.d5C=new A.a5(C.c_,["No caso do Andr\xe9",C.cn4,C.cnj],x.M)
C.d2g=new A.a5(C.eR,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cmP,C.caD,C.d5C],x.M)
C.c5P=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d8u=new A.a5(C.e7,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.d14,C.d2g,C.c5P,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.dfU={cf88:0,cf:1,"cf88-adct":2}
C.amW=new A.a5(C.dfU,["cf88","cf88","cf88-adct"],x.l)
C.dgP={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d8X=new A.a5(C.dgP,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aVF=new A.F(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aYp=new A.F(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.b_i=new A.F(1,1,0.8,0.5019607843137255,D.p)
C.aTJ=new A.F(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aWF=new A.F(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aY3=new A.F(1,1,0.596078431372549,0,D.p)
C.aYU=new A.F(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aWd=new A.F(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aYM=new A.F(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.d8E=new A.dB([50,C.aVF,100,C.aYp,200,C.b_i,300,C.aTJ,400,C.aWF,500,C.aY3,600,C.aYU,700,C.aWd,800,C.aYM,900,D.Zh],x.g4)
C.RB=new A.YT(C.d8E,1,1,0.596078431372549,0,D.p)
C.aWq=new A.F(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.b_g=new A.F(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aXH=new A.F(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aZ4=new A.F(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.b_c=new A.F(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aTA=new A.F(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aZm=new A.F(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aXf=new A.F(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aXa=new A.F(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aWb=new A.F(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d8D=new A.dB([50,C.aWq,100,C.b_g,200,C.aXH,300,C.aZ4,400,C.b_c,500,C.aTA,600,C.aZm,700,C.aXf,800,C.aXa,900,C.aWb],x.g4)
C.H2=new A.YT(C.d8D,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.djt=new A.x(11.75,3.75)
C.djH=new A.x(0,0.025)
C.aBx=new B.b3r(null)
C.aRy=new A.d1(D.v,null,null,C.aBx,null)
C.dkZ=new A.B(BO.k7,C.aRy,null)
C.etA=new A.H("Buscando tr\xeas videoaulas deste tema...",null,D.Ve,D.I,null,null,null,null,null,null,null)
C.e3c=new A.u(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.era=new A.H("A primeira busca pode levar alguns segundos.",null,C.e3c,D.I,null,null,null,null,null,null,null)
C.cZd=w([D.u9,D.bx,C.etA,D.ai,C.era],x.p)
C.b_K=new A.ei(D.C,D.d,D.e,D.i,null,D.j,null,0,C.cZd,null)
C.dlh=new A.B(BU.a0S,C.b_K,null)
C.ddd=new BJ.EK(D.ar,"Ouvindo o grifo por voz",null)
C.dlD=new A.B(D.bN,C.ddd,null)
C.etG=new A.H("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.j8,null,null,null,null,null,null,null,null)
C.dlP=new A.B(D.an,C.etG,null)
C.b62=new A.P(10,18,10,0)
C.dmy=new A.B(C.b62,C.aBx,null)
C.vR=new B.bC1(2,"annotationAndForms")
C.dul=new B.bC2(1,"center")
C.duu=new B.acR(0,"fit")
C.duv=new B.acR(1,"fill")
C.zU=new B.acR(3,"none")
C.Si=new B.rn(0,"top")
C.duK=new B.rn(1,"left")
C.aob=new B.rn(10,"bottomLeft")
C.duL=new B.rn(11,"bottomCenter")
C.aoc=new B.rn(12,"bottomRight")
C.duM=new B.rn(2,"right")
C.Hs=new B.rn(3,"bottom")
C.aod=new B.rn(4,"topLeft")
C.duN=new B.rn(5,"topCenter")
C.aoe=new B.rn(6,"topRight")
C.duO=new B.rn(7,"centerLeft")
C.duP=new B.rn(8,"center")
C.duQ=new B.rn(9,"centerRight")
C.Sj=new B.acW(0,"high")
C.Ht=new B.acW(2,"low")
C.duV=new B.jq(0,0,0,0)
C.mO=new B.lY(0,"ltr")
C.Hu=new B.lY(1,"rtl")
C.zV=new B.lY(2,"vrtl")
C.Hv=new B.lY(3,"unknown")
C.vS=new B.aFL(0,"a")
C.Sk=new B.aFL(1,"b")
C.b55=new A.aP(6e4)
C.duW=new B.aFM(D.iP,D.Dg,C.b55)
C.duX=new B.ZE(0,"tap")
C.duY=new B.ZE(1,"doubleTap")
C.duZ=new B.ZE(2,"longPress")
C.dv_=new B.ZE(3,"secondaryTap")
C.aof=new B.QI(0,"selectedText")
C.aog=new B.QI(1,"nonSelectedText")
C.aoh=new B.QI(2,"background")
C.dv0=new B.ad2(12,2.5)
C.dv1=new B.ad2(8,2.7777777777777777)
C.aoi=new B.QJ(0,"normal")
C.aoj=new B.QJ(1,"hover")
C.aok=new B.QJ(2,"dragging")
C.Sl=new B.EY(0,"detached")
C.dv2=new B.EY(2,"noVisiblePages")
C.t1=new B.EY(3,"pending")
C.dv3=new B.EY(4,"failed")
C.dv4=new B.EY(5,"ready")
C.dxw=new B.bDx(1,"bgra8888")
C.e7A=new A.u(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efG=new A.H("Ouvir",null,C.e7A,null,null,null,null,null,null,null,null)
C.dyF=new A.dC(null,null,null,0,null,null,C.efG,null)
C.dzK=new E.hs("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,"",Af.EA,D.t,null,D.t)
C.dMc=new A.ac(11,5,22,19)
C.dMd=new A.ac(11,9,17,15)
C.dMn=new A.ac(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dMO=new B.Fi(C.lz,null)
C.aIc=new A.aB(A3.pS,A3.pS,D.aD,D.aD)
C.dNJ=new A.bj(C.aIc,D.A)
C.bwF=new A.a8(D.dv,20,D.bV,null,null,null)
C.e2u=new A.u(!0,D.bV,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eu0=new A.H("Assistir agora",null,C.e2u,null,null,null,null,null,null,null,null)
C.crT=w([C.bwF,D.iB,C.eu0],x.p)
C.dOz=new A.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.crT,null)
C.bwN=new A.a8(X.mj,22,D.bh,null,null,null)
C.ei0=new A.H("Um exemplo para testar se entendeu",null,D.iG,null,null,null,null,null,null,null,null)
C.bbp=new A.aN(1,D.O,C.ei0,null)
C.ccb=w([C.bwN,D.N,C.bbp],x.p)
C.dOF=new A.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.ccb,null)
C.bA_=new A.a8(B0.hA,16,D.f,null,null,null)
C.ekX=new A.H("Ver no Planalto",null,D.iE,null,null,null,null,null,null,null,null)
C.cer=w([C.bA_,D.N,C.ekX],x.p)
C.dOT=new A.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,C.cer,null)
C.dgY={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dR1=new A.c0(C.dgY,16,x._)
C.deV={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dR4=new A.c0(C.deV,4,x._)
C.df3={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dRu=new A.c0(C.df3,35,x._)
C.dfA={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dSl=new A.c0(C.dfA,5,x._)
C.deL={Entenda:0,Exemplo:1}
C.dSm=new A.c0(C.deL,2,x._)
C.dUL=new A.aa(44,44,null,null)
C.aIj=new A.aB(D.mQ,D.mQ,D.mQ,D.mQ)
C.c4M=new A.BE(4,C.aIj,null,null,D.o,null,null,null,null)
C.dV_=new A.aa(180,null,C.c4M,null)
C.bzx=new A.a8(D.cW,21,D.bV,null,null,null)
C.dV8=new A.aa(44,44,C.bzx,null)
C.aSA=new A.ii(2.4,null,null,null,null,D.o,null,null,null,null)
C.dV9=new A.aa(22,22,C.aSA,null)
C.btd=new A.a8(Ap.v8,null,D.a_l,null,null,null)
C.aRS=new A.d1(D.v,null,null,C.btd,null)
C.dVb=new A.aa(null,200,C.aRS,null)
C.eq5=new A.H("T",null,D.awC,null,null,null,null,null,null,null,null)
C.aS2=new A.d1(D.v,null,null,C.eq5,null)
C.dVd=new A.aa(44,44,C.aS2,null)
C.flc=new A.z("rodape-artigo-oculto",x.O)
C.dVh=new A.aa(0,0,null,C.flc)
C.bAu=new A.a8(D.cQ,22,D.f,null,null,null)
C.dVJ=new A.aa(44,44,C.bAu,null)
C.dXx=new A.mw("pdfrx.backgroundWork")
C.avp=new A.x5("move")
C.avq=new A.x5("none")
C.dZk=new A.a0V(1,"sentences")
C.awh=new A.bq(" \u2014 ",null,null,D.a4,null,null,null,null,null,null,null)
C.e0M=new A.u(!0,D.o,null,null,null,null,20,D.al,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0T=new A.u(!0,D.a3,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e15=new A.u(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UA=new A.u(!0,D.bV,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e1W=new A.u(!0,D.a5,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2b=new A.u(!0,D.f,null,"PlusJakartaSans",null,null,30,D.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UC=new A.u(!0,D.f,null,null,null,null,23,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awE=new A.u(!0,K.kB,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2E=new A.u(!0,D.a5,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2Q=new A.u(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2U=new A.u(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3a=new A.u(!0,D.bZ,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3p=new A.u(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3y=new A.u(!0,AE.ZJ,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3z=new A.u(!0,D.a5,null,null,null,null,19,D.al,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3E=new A.u(!0,D.f,null,null,null,null,26,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4h=new A.u(!0,D.a5,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4z=new A.u(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e52=new A.u(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ax2=new A.u(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5y=new A.u(!0,D.cO,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5I=new A.u(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5L=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6b=new A.u(!0,D.f,null,null,null,null,28,D.V,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e75=new A.u(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7b=new A.u(!0,D.jZ,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7t=new A.u(!0,D.a5,null,null,null,null,27,D.V,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7F=new A.u(!0,D.a5,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.axt=new A.u(!0,D.f,null,null,null,null,17,D.al,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8p=new A.u(!0,C.a__,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9F=new A.u(!0,D.bV,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9G=new A.u(!0,D.a5,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9V=new A.u(!0,D.ll,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9W=new A.u(!0,D.a3,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ean=new A.u(!0,D.o,null,null,null,null,20,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebN=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebX=new A.u(!0,D.ca,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecI=new A.u(!0,Al.nb,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecU=new A.u(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ecX=new A.u(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ed1=new A.u(!0,D.a5,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edR=new A.u(!0,AG.iN,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ef4=new A.H("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.eff=new A.H("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.eft=new A.H("Preparando as primeiras p\xe1ginas",null,D.tr,null,null,null,null,null,null,null,null)
C.efA=new A.H("PERGUNTAS E PISTAS",null,C.ax4,null,null,null,null,null,null,null,null)
C.e2k=new A.u(!0,D.f,null,null,null,null,26,D.V,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egI=new A.H("Resumo",null,C.e2k,null,null,null,null,null,null,null,null)
C.axg=new A.u(!0,D.cZ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egK=new A.H("Apagar anota\xe7\xe3o",null,C.axg,null,null,null,null,null,null,null,null)
C.ehu=new A.H("Tags",null,D.bj,null,null,null,null,null,null,null,null)
C.ebc=new A.u(!0,D.cO,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehJ=new A.H("RESUMO DO RODAP\xc9",null,C.ebc,null,null,null,null,null,null,null,null)
C.ej5=new A.H("Praticar",null,Ab.Jm,null,null,null,null,null,null,null,null)
C.eeE=new A.u(!0,D.ll,null,null,null,null,11,D.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ej7=new A.H("RESUMO CONCEITUAL",null,C.eeE,null,null,null,null,null,null,null,null)
C.ejP=new A.H("Remover",null,null,null,null,null,null,null,null,null,null)
C.eke=new A.H("Anterior",null,null,null,null,null,null,null,null,null,null)
C.eki=new A.H("Onde a banca tenta confundir",null,C.UC,null,null,null,null,null,null,null,null)
C.ekW=new A.H("Ir",null,null,null,null,null,null,null,null,null,null)
C.elh=new A.H("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.elk=new A.H("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.elt=new A.H("Grifar",null,D.hn,null,null,null,null,null,null,null,null)
C.em6=new A.H("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e6O=new A.u(!0,D.bZ,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emN=new A.H("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e6O,null,null,null,null,null,null,null,null)
C.ea7=new A.u(!0,D.f,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enS=new A.H("M\xc9TODO FEYNMAN",null,C.ea7,null,null,null,null,null,null,null,null)
C.edf=new A.u(!0,D.a3,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eoz=new A.H("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.edf,D.I,null,null,null,null,null,null,null)
C.eoH=new A.H("Cor do grifo",null,D.bj,null,null,null,null,null,null,null,null)
C.e1B=new A.u(!0,D.ca,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.epn=new A.H("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.e1B,null,null,null,null,null,null,null,null)
C.epp=new A.H("Videoaula",null,D.bj,null,null,null,null,null,null,null,null)
C.eqg=new A.H("Apagar todos",null,C.axg,null,null,null,null,null,null,null,null)
C.eqI=new A.H("M\xc9TODO CORNELL",null,F.ay8,null,null,null,null,null,null,null,null)
C.eqO=new A.H("N\xe3o foi poss\xedvel abrir este PDF agora.",null,F.Vd,D.I,null,null,null,null,null,null,null)
C.ayL=new A.H("Sua anota\xe7\xe3o",null,D.bj,null,null,null,null,null,null,null,null)
C.ert=new A.H("Anota\xe7\xe3o do artigo",null,D.hn,null,null,null,null,null,null,null,null)
C.eez=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.est=new A.H("\xd7",null,C.eez,null,null,null,null,null,null,null,null)
C.et1=new A.H("Abrindo o livro",null,An.wB,null,null,null,null,null,null,null,null)
C.etY=new A.H("A cena do caso, antes da decis\xe3o.",null,BY.V2,null,null,null,null,null,null,null,null)
C.euA=new A.H("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,Bs.axb,null,null,null,null,null,null,null,null)
C.e9e=new A.u(!0,K.kB,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.evm=new A.H("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.e9e,null,null,null,null,null,null,null,null)
C.evo=new A.H("Fun\xe7\xf5es",null,Ab.Jm,null,null,null,null,null,null,null,null)
C.aza=new B.a17(0,"conceitual")
C.ew5=new B.a17(1,"feynman")
C.ew6=new B.a17(2,"cornell")
C.fao=A.cY("acQ")
C.fap=A.cY("K2")
C.faq=A.cY("eN5")
C.far=A.cY("K3")
C.fas=A.cY("C0")
C.fat=A.cY("eNa")
C.fbG=new A.z("busca-artigo-proxima",x.O)
C.fbS=new A.z("contagem-busca-artigo",x.O)
C.fc0=new A.z("aula-artigo-paginas",x.O)
C.fcs=new A.z("remover-grifo-gaveta",x.O)
C.fcv=new A.z("campo-anotacao-grifo",x.O)
C.fcJ=new A.z("aula-artigo-ouvir-inteira",x.O)
C.fdl=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.fdo=new A.z("campo-busca-artigo",x.O)
C.fdM=new A.z("resumo-artigo-cornell",x.O)
C.fdP=new A.z("ideia-brilho-painel-inicio",x.O)
C.fe6=new A.z("ideia-card-unico-vermelho",x.O)
C.fef=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.feg=new A.z("caneta-grifo-artigo",x.O)
C.fem=new A.z("fonte-mais",x.O)
C.fev=new A.z("menu-rodape-artigo",x.O)
C.fex=new A.z("adicionar-tag-grifo",x.O)
C.feC=new A.z("videoaula-artigo-tela",x.O)
C.feJ=new A.z("busca-artigo-fechar",x.O)
C.feW=new A.z("selo-grifar-quantidade",x.O)
C.ff0=new A.z("alternancia-partes-artigo",x.O)
C.ff5=new A.z("resumo-artigo-conceitual",x.O)
C.ffb=new A.z("botao-busca-artigo",x.O)
C.ffq=new A.z("salvar-grifo-gaveta",x.O)
C.ffH=new A.z("pdf-botao-busca",x.O)
C.ffK=new A.z("brasao-fixo-artigo",x.O)
C.fg6=new A.z("chavinha-grifo-pronto",x.O)
C.fgd=new A.z("aula-artigo-proxima",x.O)
C.fgf=new A.z("interruptor-grifo-pronto",x.O)
C.fgP=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.fgO=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.fh0=new A.z("botao-fechar-artigo-flutuante",x.O)
C.fh5=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.fht=new A.z("aula-artigo-anterior",x.O)
C.fhu=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.fhB=new A.z("campo-tag-grifo",x.O)
C.fhK=new A.z("pdf-painel-esquerdo",x.O)
C.fi1=new A.z("funcoes-artigo-tela-toda",x.O)
C.fiN=new A.z("pdf-barra-busca",x.O)
C.fiX=new A.z("pdf-botao-painel",x.O)
C.fj2=new A.z("aula-artigo-vazia",x.O)
C.fjd=new A.z("botao-fonte-artigo",x.O)
C.fjm=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fjz=new A.z("pdf-botao-tela-cheia",x.O)
C.fjE=new A.z("fonte-menos",x.O)
C.fjX=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.fk0=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fkC=new A.z("termos-piloto-cp-art1",x.O)
C.fkB=new A.z("termos-piloto-cp-art7",x.O)
C.fkE=new A.z("gaveta-anotacao-grifo",x.O)
C.fkF=new A.z("pdfrxAnchorAPositioned",x.O)
C.fkG=new A.z("pdfrxAnchorBPositioned",x.O)
C.fkH=new A.z("pdfrxContextMenuPositioned",x.O)
C.fkI=new A.z("pdfrxMagnifierPositioned",x.O)
C.fkQ=new A.z("busca-artigo-anterior",x.O)
C.fkR=new A.z("barra-busca-artigo",x.O)
C.fl4=new A.z("pdf-sair-tela-cheia",x.O)
C.flj=new A.z("lista-grifo-pronto",x.O)
C.flC=new A.z("texto-artigo",x.O)
C.flL=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fm2=new A.z("diferencas-piloto-cp-art1",x.O)
C.fm1=new A.z("diferencas-piloto-cp-art7",x.O)
C.fm3=new A.z("resumo-artigo-feynman",x.O)
C.fmr=new A.z("aula-artigo-carregando",x.O)
C.bqk=new A.ah(57911,"MaterialIcons",!1)
C.bBm=new A.a8(C.bqk,50,C.H2,null,null,null)
C.fn5=new A.tY(C.bBm,D.Hy,null,null)
C.a3F=new A.ah(61296,"MaterialIcons",!1)
C.fp_=new B.aiH(C.a3F,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.aAC=new B.My(C.a3F,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fp4=new B.My(C.EN,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fp5=new B.My(S.lt,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fp6=new B.My(S.lt,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fp7=new B.My(C.EN,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fpd=new B.MA(null)
C.wR=new B.al4(0,"pan")
C.Bn=new B.al4(1,"scale")
C.aB_=new B.al4(2,"rotate")
C.Bw=new B.a43(0,"invalid")
C.fuJ=new B.a43(1,"incomplete")
C.aBm=new B.a43(2,"complete")
C.la=new B.a4p(0,"none")
C.K8=new B.a4p(1,"free")
C.hP=new B.a4p(2,"a")
C.i3=new B.a4p(3,"b")
C.bsZ=new A.ah(985265,"MaterialIcons",!1)
C.fvj=new B.Ng(C.bsZ,"Onde a explica\xe7\xe3o costuma travar",D.ar,null)
C.fvk=new B.Ng(A1.im,"O conceito, parte por parte",D.cF,null)
C.fvl=new B.Ng(S.lt,"Palavras que sustentam o conceito",D.cF,null)
C.fvm=new B.Ng(D.mo,"Agora conte em passos simples",D.ar,null)
C.fvn=new B.Ng(Ah.nS,"N\xe3o confunda",D.ar,null)
C.fvI=new B.a4D(0,"none")
C.fvJ=new B.a4D(1,"unmeasured")
C.fvK=new B.a4D(2,"preview")
C.fvL=new B.a4D(3,"partial")})();(function staticFields(){$.ebo=A.J(x.N,A.D("IC"))
$.erI=A.J(x.N,A.D("a6<IC?>"))
$.eci=A.J(x.N,A.D("U<c,L<bg>>"))
$.esV=A.ar(x.N)
$.dP7=A.J(x.N,x.T)
$.erH=A.J(x.N,A.D("a6<AD>"))
$.et7=!1
$.dQr=A.ar(x.K)
$.equ=0
$.eu3=0
$.e9_=null
$.elO=null
$.ecZ=A.J(x.K,A.D("Ig"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fhz","e5F",()=>new A.fm(new B.bCb(),A.J(A.D("EW"),A.D("b1<rm,K0>")),A.D("fm<EW,rm,K0>")))
w($,"fkS","eCt",()=>new B.bD_())
w($,"fkV","eCv",()=>new A.S())
w($,"fhy","eAA",()=>B.eMY(new B.bC3()))
w($,"fhA","eAB",()=>{var u,t,s=A.J(x.S,A.D("os"))
for(u=0;u<14;++u){t=C.cF_[u]
s.n(0,t.c,t)}return s})
w($,"fhB","eAC",()=>A.kR(null))
w($,"fhD","eAD",()=>A.V("(\\s+)",!0,!1,!1,!0))
w($,"fhC","efr",()=>A.V("\\r?\\n",!0,!1,!1,!0))
v($,"eN9","b8b",()=>new B.bCZ())})()};
(a=>{a["XEKZjCyJRALszlA367j25OsACwI="]=a.current})($__dart_deferred_initializers__);