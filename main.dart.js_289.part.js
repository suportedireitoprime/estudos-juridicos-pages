((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,Q,R,S,T,U,V,H,W,X,Y,Z,I,C={
ebh(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.W(d,new C.dV2(e),A.M(d).i("W<1>")).gD(0)/e>=0.9},
ekm(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x._
v=A.cs(new A.ea(J.bI(r,new C.bF_(),x.u),w),w.i("L.E"))
w=A.c6(d.h(0,"total_cenas"))
u=w==null?null:B.k.aa(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c6(d.h(0,"cena_atual"))
w=w==null?null:B.k.aa(w)
if(w==null)w=0
t=J.D(d.h(0,"completo"),!0)||C.ebh(v,u)
s=d.h(0,"atualizado_em")
return new C.ro(r,w,u,v,t,A.ei(A.n(s==null?"":s)))},
b5G(){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b5G=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bj(),$async$b5G)
case 3:l=k.bh(j.v(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.K(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cL(q.a(B.R.bw(0,l,null)),p,o)
s=A.K(p,x.k)
for(n=J.ds(t),n=n.gU(n);n.t();){r=n.gC(n)
J.bp(s,r.a,C.ekm(J.cL(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.K(x.N,x.k)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$b5G,v)},
aun(d){var w=0,v=A.m(x.H),u,t,s,r,q,p
var $async$aun=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$aun)
case 2:q=f
p=J.kA(J.hJ(d))
B.c.bg(p,new C.dQ5())
u=A.K(x.N,x.P)
for(t=A.bX(p,0,A.cv(200,"count",x.S),A.a3(p).c),s=t.$ti,t=new A.ba(t,t.gD(0),s.i("ba<au.E>")),s=s.i("au.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.n(0,r.a,r.aJ())}w=3
return A.b(q.aW("String","boletins_progresso_v1",B.R.bo(u,null)),$async$aun)
case 3:return A.k(null,v)}})
return A.l($async$aun,v)},
Vy(){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Vy=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b5G(),$async$Vy)
case 3:a4=a7
t=5
g=$.b4().b
g===$&&A.e()
r=g
g=r.gaP().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a1("boletim_progresso").aB(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").ab("user_id",q.a).bi(0,"atualizado_em",!1).co(200),$async$Vy)
case 8:p=a7
for(g=J.fr(p,x.f),f=J.ag(g.a),g=g.$ti,e=new A.hh(f,g.i("hh<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.ekm(J.cL(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.v(a4,n.a)
a2=a2==null?null:a2.aWV(n)
if(a2==null)a2=n
J.bp(a4,a1,a2)}w=9
return A.b(A.Dk(),$async$Vy)
case 9:m=a7
for(g=m.b,g=g.gU(g);g.t();){l=g.gC(g)
if(!J.xJ(l,"boletim-visto:"))continue
k=J.a5I(l,14)
j=J.v(a4,k)
if(j!=null&&!j.e)J.bp(a4,k,new C.ro(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bp(a4,k,new C.ro(k,0,0,B.Te,!0,null))}w=10
return A.b(C.aun(a4),$async$Vy)
case 10:t=2
w=7
break
case 5:t=4
a5=s.pop()
i=A.a2(a5)
h=A.ak(a5)
w=7
break
case 4:w=2
break
case 7:u=a4
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vy,v)},
a57(a0){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a57=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b5G(),$async$a57)
case 3:j=a2
i=a0.a
h=J.R(j)
g=h.h(j,i)
f=g==null?null:g.aWV(a0)
e=f==null?a0:f
h.n(j,i,e)
w=4
return A.b(C.aun(j),$async$a57)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.A6(B.r,A.dZ(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a57)
case 7:case 6:t=9
i=$.b4().b
i===$&&A.e()
r=i
i=r.gaP().e.a
q=i==null?null:i.r
if(q==null){u=e
w=1
break}i=r.a1("boletim_progresso")
h=q.a
g=e.a
n=e.b
m=e.c
l=e.d
l=A.I(l,A.M(l).c)
B.c.el(l)
w=12
return A.b(i.hD(A.a6(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aL(Date.now(),0,!1).d5().cc()],x.N,x.C),"user_id,boletim_id"),$async$a57)
case 12:t=2
w=11
break
case 9:t=8
d=s.pop()
p=A.a2(d)
o=A.ak(d)
w=11
break
case 8:w=2
break
case 11:u=e
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a57,v)},
dV2:function dV2(d){this.a=d},
ro:function ro(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bF_:function bF_(){},
dQ5:function dQ5(){},
f3o(d){if(d<=0)return B.bh
return A.cH(0,0,B.k.a6(B.k.K(d,8,60)*1000),0,0)},
f0t(d,e){var w,v=B.dB.a8(0,B.k.K(e,0,1))
switch(B.m.a3(d,4)){case 0:w=D.aCk
break
case 1:w=D.aCs
break
case 2:w=D.aCm
break
default:w=D.aCe
break}return A.efe(w,new A.ep(-w.a,-w.b),v)},
ebo(d){var w
switch(C.xF(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
f32(d,e){var w,v,u,t=A.ei(e+"T12:00:00")
if(t==null)t=new A.aL(Date.now(),0,!1)
w=A.ar(x.N)
for(v=13;v>=0;--v){u=t.eK(0-864e8*v)
w.E(0,""+A.cO(u)+"-"+B.b.aO(B.m.q(A.cK(u)),2,"0")+"-"+B.b.aO(B.m.q(A.dk(u)),2,"0"))}w.v(0,new A.W(d,new C.dXF(e),A.M(d).i("W<1>")))
w=A.I(w,w.$ti.c)
B.c.bg(w,new C.dXG())
return w},
fb4(d,e){var w=d==="todos"?B.vE:A.a([d],x.T),v=A.a3(w).i("W<1>")
v=A.I(new A.W(w,new C.e3A(e),v),v.i("L.E"))
return v},
xF(d){var w
switch(d==null?null:B.b.p(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vN(d){var w
switch(C.xF(d)){case"noticias":w=B.xU
break
case"concursos":w=B.bk
break
default:w=B.ea
break}return w},
ecp(d){var w
switch(C.xF(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
ewb(d,e){var w
switch(C.xF(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
fa_(d){var w
switch(C.xF(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b73(d){var w
switch(C.xF(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
f1G(d,e,f){var w=A.a3(d)
w=A.eZ(new A.eU(new A.W(d,new C.dVO(),w.i("W<1>")),new C.dVP(),w.i("eU<1,c>")))
if(w==null)if(B.b.R(e,"http"))w=e
else w=C.xF(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jA(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
eqj(d,e){var w,v=B.b.p(A.a5(d,"#",""))
if(v.length===6){w=A.b8("FF"+v,16)
if(w!=null)return A.dB(w)}return e},
eXP(d){var w,v,u
if(!B.b.R(d,"http"))return null
w=A.jV(d)
v=w==null?null:B.b.cD(w.gl5(w),A.V("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aw(u,1)},
eqP(d){var w=A.ei(d+"T12:00:00")
if(w==null)return d
return D.agp[A.n_(w)-1]+", "+B.b.aO(B.m.q(A.dk(w)),2,"0")+" de "+A_.za[A.cK(w)-1]},
b5p(){var w=new A.aL(Date.now(),0,!1).d5().eK(-108e8)
return""+A.cO(w)+"-"+B.b.aO(B.m.q(A.cK(w)),2,"0")+"-"+B.b.aO(B.m.q(A.dk(w)),2,"0")},
enP(d,e){var w,v,u,t=C.jA(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.xF(C.jA(d.h(0,"tipo")).length===0?e:C.jA(d.h(0,"tipo"))),q=C.jA(d.h(0,"data_ref")),p=C.jA(d.h(0,"titulo")),o=C.jA(d.h(0,"subtitulo")),n=C.jA(d.h(0,"status")).length===0?"pronto":C.jA(d.h(0,"status")),m=A.c6(d.h(0,"duracao_s"))
m=m==null?null:B.k.aa(m)
if(m==null)m=0
w=t.length===0?"":A.lh(t)
v=C.jA(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fr(u,x.f)
u=A.eQ(u,new C.c4r(),u.$ti.i("L.E"),x.y)
u=A.I(u,A.M(u).i("L.E"))
return new C.n9(s,q,p,o,n,m,w,u,r,v,!1)},
enV(d){var w,v,u="autor_nome"
C.jA(d.h(0,"id"))
w=C.jA(d.h(0,u)).length===0?"Usu\xe1rio":C.jA(d.h(0,u))
v=C.jA(d.h(0,"texto"))
C.jA(d.h(0,"created_at"))
return new C.Th(w,v)},
dXF:function dXF(d){this.a=d},
dXG:function dXG(){},
e3A:function e3A(d){this.a=d},
dVO:function dVO(){},
dVP:function dVP(){},
oa:function oa(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
n9:function n9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
c4r:function c4r(){},
c4s:function c4s(){},
Th:function Th(d,e){this.b=d
this.c=e},
zh:function zh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aps:function aps(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
d2J:function d2J(d){this.a=d},
d2K:function d2K(){},
d2A:function d2A(d){this.a=d},
d2z:function d2z(d,e){this.a=d
this.b=e},
d2B:function d2B(d){this.a=d},
d2C:function d2C(d,e){this.a=d
this.b=e},
d2y:function d2y(){},
d2D:function d2D(){},
d2E:function d2E(){},
d2F:function d2F(){},
d2G:function d2G(d,e){this.a=d
this.b=e},
d2H:function d2H(d,e){this.a=d
this.b=e},
d2I:function d2I(d){this.a=d},
d2v:function d2v(){},
d2w:function d2w(){},
d2x:function d2x(){},
d2a:function d2a(d,e){this.a=d
this.b=e},
d2d:function d2d(d,e,f){this.a=d
this.b=e
this.c=f},
d2e:function d2e(d){this.a=d},
d2c:function d2c(d){this.a=d},
d2f:function d2f(d){this.a=d},
d2b:function d2b(d,e){this.a=d
this.b=e},
d2r:function d2r(){},
d2s:function d2s(d){this.a=d},
d2u:function d2u(d,e){this.a=d
this.b=e},
d2t:function d2t(d,e){this.a=d
this.b=e},
d2g:function d2g(){},
d2h:function d2h(){},
d2i:function d2i(){},
d2k:function d2k(d,e){this.a=d
this.b=e},
d2j:function d2j(d){this.a=d},
d2n:function d2n(){},
d2o:function d2o(){},
d2q:function d2q(){},
d2p:function d2p(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d2m:function d2m(d,e){this.a=d
this.b=e},
d2l:function d2l(d,e){this.a=d
this.b=e},
d2L:function d2L(){},
amH:function amH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amI:function amI(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.w=_.r=$
_.x=!1
_.y=!0
_.Q=_.z=!1
_.as=0
_.at=g
_.ax=!0
_.ch=_.ay=!1
_.CW=null
_.cx=0
_.cy=-1
_.dy=_.dx=_.db=null
_.fr=h
_.fx=i
_.eF$=j
_.bY$=k
_.c=_.a=null},
cFV:function cFV(d,e){this.a=d
this.b=e},
cFU:function cFU(){},
cGa:function cGa(d){this.a=d},
cG9:function cG9(d){this.a=d},
cFX:function cFX(d){this.a=d},
cFY:function cFY(d){this.a=d},
cFW:function cFW(d){this.a=d},
cFG:function cFG(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFZ:function cFZ(d,e){this.a=d
this.b=e},
cFK:function cFK(d){this.a=d},
cFR:function cFR(d){this.a=d},
cFS:function cFS(d){this.a=d},
cFT:function cFT(d,e,f){this.a=d
this.b=e
this.c=f},
cFH:function cFH(d,e){this.a=d
this.b=e},
cFI:function cFI(d,e){this.a=d
this.b=e},
cFJ:function cFJ(d,e){this.a=d
this.b=e},
cFE:function cFE(d){this.a=d},
cFD:function cFD(d){this.a=d},
cFC:function cFC(d){this.a=d},
cFM:function cFM(){},
cFN:function cFN(){},
cFO:function cFO(d,e){this.a=d
this.b=e},
cFQ:function cFQ(){},
cFP:function cFP(){},
cFL:function cFL(){},
cG_:function cG_(d){this.a=d},
cG0:function cG0(){},
cG1:function cG1(){},
cG2:function cG2(){},
cG3:function cG3(d){this.a=d},
cG4:function cG4(d){this.a=d},
cG5:function cG5(d){this.a=d},
cG6:function cG6(d){this.a=d},
cG7:function cG7(d,e){this.a=d
this.b=e},
cG8:function cG8(d,e,f){this.a=d
this.b=e
this.c=f},
a1W:function a1W(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Uu:function Uu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aoC:function aoC(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cNn:function cNn(d){this.a=d},
cNo:function cNo(d,e){this.a=d
this.b=e},
cNm:function cNm(){},
cNp:function cNp(d){this.a=d},
cNq:function cNq(d){this.a=d},
cNr:function cNr(d,e){this.a=d
this.b=e},
cNs:function cNs(d){this.a=d},
cNt:function cNt(d){this.a=d},
cNv:function cNv(){},
cNu:function cNu(d){this.a=d},
cNw:function cNw(d){this.a=d},
ata:function ata(){},
b4A:function b4A(){},
axK:function axK(d,e){this.a=d
this.b=e},
aGu:function aGu(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.z=h
_.as=i
_.a=j},
Ox:function Ox(d,e){this.a=d
this.b=e},
a7A:function a7A(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.a=o},
aiM:function aiM(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c7P:function c7P(){},
c7O:function c7O(d){this.a=d},
c81:function c81(d){this.a=d},
c80:function c80(d,e){this.a=d
this.b=e},
c8_:function c8_(d,e){this.a=d
this.b=e},
c7Y:function c7Y(){},
c7X:function c7X(){},
c7W:function c7W(){},
c7Z:function c7Z(d,e,f){this.a=d
this.b=e
this.c=f},
c7T:function c7T(d,e){this.a=d
this.b=e},
c7Q:function c7Q(d){this.a=d},
c7V:function c7V(d,e){this.a=d
this.b=e},
c7U:function c7U(d){this.a=d},
c7S:function c7S(d,e){this.a=d
this.b=e},
c7R:function c7R(d,e,f){this.a=d
this.b=e
this.c=f},
aZn:function aZn(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.a=n},
cLL:function cLL(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,A2,K,A3,F,A4,A5,A6,L,A7,A8,A9,E,Aa,Ab,Ac,Ad,G,Ae,M,Af,Ag,N,Ah,Ai,Aj,Ak,Al,Am,An,Ao,Ap,O
J=c[1]
A=c[0]
B=c[2]
P=c[305]
Q=c[470]
R=c[889]
S=c[422]
T=c[433]
U=c[670]
V=c[501]
H=c[308]
W=c[461]
X=c[587]
Y=c[249]
Z=c[590]
I=c[303]
C=a.updateHolder(c[89],C)
D=c[1057]
A_=c[772]
A0=c[1044]
A1=c[290]
A2=c[491]
K=c[438]
A3=c[817]
F=c[301]
A4=c[571]
A5=c[641]
A6=c[652]
L=c[469]
A7=c[942]
A8=c[456]
A9=c[606]
E=c[928]
Aa=c[346]
Ab=c[407]
Ac=c[408]
Ad=c[598]
G=c[1048]
Ae=c[505]
M=c[508]
Af=c[793]
Ag=c[579]
N=c[881]
Ah=c[851]
Ai=c[935]
Aj=c[617]
Ak=c[542]
Al=c[134]
Am=c[162]
An=c[548]
Ao=c[616]
Ap=c[642]
O=c[460]
C.ro.prototype={
aJ(){var w,v=this,u=v.d
u=A.I(u,A.M(u).c)
B.c.el(u)
w=v.f
w=w==null?null:w.d5().cc()
return A.a6(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aWV(d){var w,v,u,t,s,r=this,q=A.cs(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dv(2000,1,1,0,0,0)
t=r.f
s=u.hR(t==null?A.dv(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.ebh(q,w)
return new C.ro(r.a,s.b,w,q,u,s.f)}}
C.oa.prototype={
aJ(){var w,v=this,u=x.N,t=A.K(u,x.z)
t.n(0,"kind",v.a)
t.n(0,"tipo",v.b)
t.n(0,"tipo_label",v.c)
t.n(0,"titulo",v.d)
t.n(0,"texto",v.e)
t.n(0,"audio_url",v.f)
t.n(0,"imagem_url",v.r)
t.n(0,"cor_hex",v.w)
t.n(0,"duracao_s",v.x)
t.n(0,"url_fonte",v.y)
w=v.z
if(w.length!==0||v.Q.length!==0)t.n(0,"imagem_credito",A.a6(["autor",w,"licenca",v.Q],u,u))
return t},
gaq(){return this.d}}
C.n9.prototype={
aJ(){var w=this,v=w.w,u=A.a3(v).i("ab<1,U<c,@>>")
v=A.I(new A.ab(v,new C.c4s(),u),u.i("au.E"))
return A.a6(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gdz(){return this.f}}
C.Th.prototype={}
C.zh.prototype={
J(){return new C.aps(A.a([],x.K),A.K(x.N,x.k))}}
C.aps.prototype={
ghN(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.xF(w)}return v},
gaBX(){var w=this.e
return w===$?this.e=C.b5p():w},
gbUc(){switch(this.ghN()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaGO(){var w=J.bK(this.f,new C.d2J(this))
w=A.I(w,w.$ti.i("L.E"))
B.c.bg(w,new C.d2K())
return w},
a2(){this.a7()
$.aO.dL$.push(this)
this.lP()},
m(){$.aO.kE(this)
this.a_()},
pR(d){if(d===B.fI)this.lP()},
lP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lP=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.Vy().b8(new C.d2A(r),x.H)
if(r.c!=null)r.l(new C.d2B(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bj(),$async$lP)
case 7:p=a5
o=A.bh(J.v(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.d2C(r,o))
r.awR()}t=2
w=6
break
case 4:t=3
a2=s.pop()
n=A.a2(a2)
m=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b4().b
e===$&&A.e()
w=12
return A.b(e.a1("boletins_juridicos").aB(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").i0("status",["pronto","sem_leis"]).bi(0,"data_ref",!1).co(90).aH(0,B.bh),$async$lP)
case 12:l=a5
e=J.fr(l,x.f)
e=A.eQ(e,new C.d2D(),e.$ti.i("L.E"),x.I)
d=A.M(e).i("W<L.E>")
a0=A.I(new A.W(e,new C.d2E(),d),d.i("L.E"))
k=a0
w=13
return A.b(A.bj(),$async$lP)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a3(e).i("ab<1,U<c,@>>")
e=A.I(new A.ab(e,new C.d2F(),d),d.i("au.E"))
w=17
return A.b(j.aW("String",q,B.R.bo(e,null)),$async$lP)
case 17:w=15
break
case 16:w=18
return A.b(J.ll(j,q),$async$lP)
case 18:case 15:if(r.c!=null){r.l(new C.d2G(r,k))
r.awR()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a2(a3)
h=A.ak(a3)
a1=J.a_(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.a05("noticias"),$async$lP)
case 21:g=a5
if(r.c!=null)r.l(new C.d2H(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.d2I(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$lP,v)},
a05(d){return this.bmf(d)},
bmf(a4){var w=0,v=A.m(x.Y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a05=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.b5p()
if(a4==="concursos"){u=D.QM
w=1
break}if(a4==="juridico"){u=A.a([new C.n9("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.eqP(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cBd,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b4().b
j===$&&A.e()
w=7
return A.b(j.a1("noticias_juridicas").aB(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").ru("titulo","is",null).bi(0,"data_publicacao",!1).co(10).aH(0,B.bh),$async$a05)
case 7:r=a6
j=J.fr(r,x.f)
j=A.eQ(j,new C.d2v(),j.$ti.i("L.E"),x.P)
i=A.M(j).i("W<L.E>")
h=A.I(new A.W(j,new C.d2w(),i),i.i("L.E"))
q=h
if(J.aq(q)===0){u=D.QM
w=1
break}p=A.a([new C.oa("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.J)(j),++g){o=j[g]
f=J.v(o,"titulo")
f=f==null?null:B.b.p(J.a_(f))
if(f==null)f=""
e=J.v(o,"resumo")
e=e==null?null:B.b.p(J.a_(e))
if((e==null?"":e).length===0){e=J.v(o,"titulo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""}else{e=J.v(o,"resumo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""}d=J.v(o,"imagem_url")
d=d==null?null:B.b.p(J.a_(d))
if(B.b.R(d==null?"":d,"http")){d=J.v(o,"imagem_url")
d=d==null?null:B.b.p(J.a_(d))
if(d==null)d=""}else d=y.h
a0=J.v(o,"link")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.be(p,new C.oa("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.be(p,D.aHT)
n=p
m=B.k.a6(J.k0(n,0,new C.d2x()))
p=A.a([new C.n9("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
l=A.a2(a3)
k=A.ak(a3)
u=D.QM
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a05,v)},
awR(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.ag(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aO.p1$.push(new C.d2a(u,v))
return}}},
az0(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ae(w,B.ak,x.w).w.ax
w=t.c
w.toString
w=A.af(w,!1)
u=f&&!v?Z.fR:B.cR
w.al(A.bAN(null,!0,!0,new C.d2d(t,d,e),B.f2,null,u,new C.d2e(v),x.H)).b8(new C.d2f(t),x.a)},
bjb(d){return this.az0(d,null,!1)},
bk4(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.Dd(a0),e=a1?0:A.ae(a0,B.by,x.w).w.r.b,d=C.ebo(j.ghN()==="todos"?h:j.ghN())
switch(j.ghN()==="todos"?h:j.ghN()){case"noticias":w=Aa.jo
break
case"concursos":w=Ak.qL
break
default:w=B.bg
break}v=A.aH(C.vN(j.ghN()==="todos"?h:j.ghN()),B.D,0.72)
v.toString
u=C.vN(j.ghN()==="todos"?h:j.ghN())
t=A.aH(C.vN(j.ghN()==="todos"?h:j.ghN()),B.D,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cN(0,new A.qx(A.dY(d,B.aE,i,i,i,i,new C.d2r(),!1,B.b5,B.b3,!0,i,D.fcU,i,i,i),B.aE,!0,i),i,0,0,0)
u=A.cN(0,new A.c9(new A.r(i,i,i,i,i,new A.aY(B.a2,B.aE,B.O,A.a([B.D.j(0.62),B.D.j(0.25),B.K],s),B.dY,i),B.l),B.aw,i,i),i,0,0,0)
r=C.vN(j.ghN()==="todos"?h:j.ghN()).j(0.18)
q=C.vN(j.ghN()==="todos"?h:j.ghN()).j(0.4)
p=A.aH(C.vN(j.ghN()==="todos"?h:j.ghN()),B.D,0.88)
p.toString
s=A.b9(0,new A.c9(new A.r(i,i,i,i,i,new A.aY(B.aQ,B.aY,B.O,A.a([B.K,r,q,p],s),B.z6,i),B.l),B.aw,i,D.fl_),f*0.52,i,0,0,i,i)
p=A.cN(0,A.Ig(90,!0,!1,w,i,!0,!0),i,0,0,0)
r=A.b9(0,new A.BP(C.vN(j.ghN()==="todos"?h:j.ghN()),w,!0,D.fk1),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ad(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghN()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ad(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bG,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ai,A.d(j.gbUc(),i,2,i,i,i,A.ad(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bG,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghN()!=="todos"){o=B.D.j(0.35)
l=A.q(999)
k=A.ah(w.j(0.65),1)
B.c.v(n,A.a([B.L,A.u(i,A.F(A.a([A.am(B.kO,w,i,i,i,13),Ac.j3,new A.bR(1,B.ap,A.d("Todo dia \xe0s "+C.b73(j.ghN())+", hor\xe1rio de Bras\xedlia",i,1,B.x,i,i,B.og,i,i,i),i)],m),B.i,i,B.d,B.F,0,i),B.h,i,i,new A.r(o,i,k,l,i,i,B.l),i,i,D.fm5,i,Ab.kK,i,i,i)],m))}return A.dR(B.fd,A.u(i,new A.aK(B.Q,i,B.bK,B.u,A.a([t,u,s,p,r,new A.B(new A.P(a2,e+16,a2,24),A.w(A.a([new A.dV(new C.d2s(a0),"Voltar",i),B.bJ,new A.b6(new A.aE(0,q,0,1/0),A.w(n,B.n,i,B.d,B.e,0,B.j),i)],m),B.n,i,B.d,B.e,0,B.j),i)],m),i),B.h,i,i,new A.r(i,i,i,i,i,new A.aY(B.a2,B.aE,B.O,v,B.zj,i),B.l),i,f,i,i,i,i,i,i),B.a1,i)},
bk9(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.q(999),j=A.ah(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cLN[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.xF(r)}if(s===t)r=t==="todos"?D.aXW:C.vN(t)
else r=B.K
q=new A.ao(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.xF(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a4
p=A.am(u.c,p,l,l,l,16)
n=o===t?B.f:B.a4
h.push(new A.aN(1,B.P,A.cb(l,A.i3(l,A.F(A.a([p,B.aW,new A.bR(1,B.ap,A.d(u.b,l,1,B.x,l,l,new A.t(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),B.i,l,B.aq,B.e,0,l),B.h,l,B.ac,new A.r(r,l,l,new A.aC(q,q,q,q),l,l,B.l),B.ha,l,l,l,l,V.N_,l,l),B.E,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d2u(m,u),l,l,l,l,l,l,l,l,l,l,l,!1,B.at),l))}return A.u(l,A.F(h,B.i,l,B.d,B.e,0,l),B.h,l,l,new A.r(B.y,l,j,k,l,l,B.l),l,l,l,l,B.f3,l,l,l)},
bjE(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.y.j(0.65)
v=A.q(18)
u=A.ah(B.f.j(0.12),1)
t=A.u(d,D.byj,B.h,d,d,new A.r(B.f.j(0.06),d,d,A.q(12),d,d,B.l),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.eqP(q).toUpperCase(),d,d,d,d,d,D.e6d,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vN(p).j(0.22)
n=A.q(999)
r.push(A.u(d,A.d("Leis \xe0s "+C.b73(p),d,d,d,d,d,G.Jj,d,d,d),B.h,d,d,new A.r(o,d,d,n,d,d,B.l),d,d,new A.z(a0+q,x.O),d,E.yw,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.x,d,d,D.e1J,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.x,d,d,D.e6l,d,d,d)],s))
return A.u(d,A.F(A.a([t,B.cd,A.a1(A.w(r,B.n,d,B.d,B.e,0,B.j),1)],s),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.r(w,d,u,v,d,d,B.l),d,d,d,B.cm,B.b9,d,d,d)}w=a1.x
m=C.vN(w)
v=a1.a
l=J.v(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gbF(u)}else u=j
j=u}u=a1.w
t=A.a3(u)
s=t.i("W<1>")
i=new A.W(u,new C.d2g(),s).gD(0)
h=C.f1G(u,a1.r,w)
t=A.eZ(new A.eU(new A.W(u,new C.d2h(),s),new C.d2i(),t.i("eU<1,c>")))
g=C.eqj(t==null?"":t,m)
t=A.q(18)
s=A.ah(B.f.j(0.08),1)
r=x.p
q=A.dR(A.q(12),new A.aa(84,72,new A.aK(B.Q,d,B.bK,B.u,A.a([A.i_(h,B.v,276,new C.d2j(a1),B.b3,!1,d,d,d,d,d,B.cl,d),new A.c9(new A.r(d,d,d,d,d,new A.aY(B.aI,B.b2,B.O,A.a([g.j(0.35),B.K],x.W),d,d),B.l),B.aw,d,d)],r),d),d),B.a1,d)
p=A.d(C.ecp(w).toUpperCase(),d,d,d,d,d,A.ad(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.T,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.q(999)
o=A.a([p,A.u(d,A.d("\xe0s "+C.b73(w),d,d,d,d,d,G.Jj,d,d,d),B.h,d,d,new A.r(f,d,d,e,d,d,B.l),d,d,new A.z(a0+o,n),d,E.yw,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.u(d,D.dO_,B.h,d,d,new A.r(Ae.oS,d,d,A.q(999),d,d,B.l),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yw,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.q(999)
o.push(A.u(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,G.Jj,d,d,d),B.h,d,d,new A.r(p,d,d,f,d,d,B.l),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yw,d,d,d))}v=A.a([A.cE(B.aG,o,B.fn,d,4,6),B.aN,A.d(a1.c,d,2,B.x,d,d,Ag.IW,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cu,A.d(p,d,2,B.x,d,d,N.UE,d,d,d)],r))
v.push(B.ai)
v.push(A.F(A.a([D.bzv,B.bC,new A.bR(1,B.ap,A.d(""+B.k.eu(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.ewb(w,i),d,1,B.x,d,d,Ah.mY,d,d,d),d)],r),B.i,d,B.d,B.e,0,d))
return A.cb(d,A.u(d,A.F(A.a([q,B.cd,A.a1(A.w(v,B.n,d,B.d,B.e,0,B.j),1),B.N,A.u(d,B.a5d,B.h,d,d,new A.r(m,d,d,d,d,d,B.af),d,44,d,d,d,d,d,44)],r),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.r(B.y,d,s,t,d,d,B.l),d,d,d,B.cm,B.b9,d,d,d),B.E,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.d2k(this,a1),d,d,d,d,d,d,d,d,d,d,d,!1,B.at)},
bjL(){var w=null,v=C.b5p(),u=J.bK(this.f,new C.d2n()),t=u.$ti.i("eU<1,c>"),s=A.cs(new A.eU(u,new C.d2o(),t),t.i("L.E")),r=C.f32(s,v)
return new A.aa(w,76,H.fX(!0,w,w,new C.d2p(this,r,v,s),r.length,w,w,w,w,B.a9,new C.d2q(),!1),D.fgl)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ae(a4,B.Y,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbjf(),a1=h.bk4(a4,e,d),a2=x.p,a3=A.a([h.bjL(),B.a7,h.bk9(),B.bz],a2)
if(h.y){w=B.ar.j(0.12)
v=A.q(14)
u=A.ah(B.ar.j(0.35),1)
a3.push(A.u(g,A.F(A.a([D.byT,B.ag,A.a1(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.ee2,g,g,g),1)],a2),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.r(w,g,u,v,g,g,B.l),g,g,g,B.fS,Ao.nH,g,g,g))}if(h.w&&J.bE(h.f))for(t=0;t<3;++t){w=new A.ao(18,18)
a3.push(A.u(g,g,B.h,g,g,new A.r(B.f.j(0.06),g,g,new A.aC(w,w,w,w),g,g,B.l),g,104,g,B.cm,g,g,g,g))}else if(h.x&&J.bE(h.f))a3.push(Am.ehz(a0))
else{w=A.a([],a2)
for(v=h.gaGO(),u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s)w.push(h.bjE(v[s]))
for(v=h.gaGO(),v=new A.ab(v,new C.d2L(),A.a3(v).i("ab<1,c>")).di(0),v=C.fb4(h.ghN(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){q=v[s]
p=C.vN(q)
o=h.e
if(o===$)o=h.e=C.b5p()
n=C.b5p()
m=B.y.j(0.6)
l=new A.ao(18,18)
k=new A.at(p.j(0.45),1,B.B,-1)
j=A.am(B.kO,p,g,g,g,26)
i=A.d(C.ecp(q),g,g,g,g,g,Aj.wt,g,g,g)
w.push(A.u(g,A.F(A.a([j,B.V,new A.aN(1,B.P,A.w(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b73(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b73(q)+f,g,g,g,g,g,N.UE,g,g,g)],a2),B.n,g,B.d,B.e,0,B.j),g)],a2),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.r(m,g,new A.br(k,k,k,k),new A.aC(l,l,l,l),g,g,B.l),g,g,new A.z("boletins-faltando-"+q,r),B.cm,B.b9,g,g,g))}B.c.v(a3,w)}return A.u(g,Al.ekz(A.bv(!0,g,A.a([a1,new A.B(new A.P(d,20,d,0),A.w(a3,B.n,g,B.d,B.e,0,B.j),g)],a2),g,g,An.yc,g,g,B.C,!1),a0),B.h,B.M,g,g,g,g,g,g,g,g,g,g)}}
C.amH.prototype={
J(){var w=x.S
return new C.amI(A.pJ(),A.pJ(),A.pJ(),A.ar(w),A.K(w,x.i),A.K(w,w),null,null)}}
C.amI.prototype={
gII(){var w,v=this,u=v.r
if(u===$){w=A.bJ(null,B.bh,null,1,null,v)
v.r!==$&&A.aW()
v.r=w
u=w}return u},
ga5U(){var w,v=this,u=v.w
if(u===$){w=A.bJ(null,O.dh,null,1,null,v)
v.w!==$&&A.aW()
v.w=w
u=w}return u},
gPc(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aN7(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gII().aR(0)
else{w=u.gII()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.e()
v=v<1}else v=!1
if(v)w.c9(0)}},
Tj(){return this.aN7(null)},
aiN(d,e){return A.cU(this.gII(),new C.cFV(this,e),d,null)},
aiM(d){return this.aiN(d,1)},
bsD(d){if(this.z)return d
return A.fp(new C.cFU(),d,B.ax,B.nD,new A.z("boletim-entrada-cena-"+this.as,x.O),null,new A.aM(0,1,x.t),x.b)},
ah(){var w,v=this
v.b4()
w=v.c
w.toString
v.y=A.nP(w).a
w=v.c
w.toString
v.z=A.ae(w,B.ak,x.w).w.ax
v.Tj()},
akW(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.ebh(v,w)
C.a57(new C.ro(A.n(t.a.c.a),t.as,w,A.cs(v,x.S),u,new A.aL(Date.now(),0,!1)))},
bOC(){return this.akW(!1)},
a2(){var w,v,u,t=this
t.a7()
w=t.a
v=w.d
u=w.e
if(u!=null){w=w.c.w.length
t.as=B.m.K(u,0,w===0?0:w-1)
if(v!=null)t.at.v(0,v.d)}else if(v!=null){t.at.v(0,v.d)
if(v.e)w=0
else{w=v.b
u=v.c
w=B.m.K(w,0,u<=0?0:u-1)}u=t.a.c.w.length
t.as=B.m.K(w,0,u===0?0:u-1)}w=t.d.ad
t.CW=new A.e8(w,w.$ti.i("e8<1>")).d_(new C.cGa(t))
t.yN()
t.P7()
t.vF(!1)},
m(){var w,v,u=this,t=u.db
if(t!=null)t.V(0)
t=u.dx
if(t!=null)t.V(0)
t=u.CW
if(t!=null)t.V(0)
u.gII().m()
u.ga5U().m()
t=u.d
t.aR(0)
w=u.e
w.aR(0)
v=u.f
v.aR(0)
t.m()
w.m()
v.m()
u.b9X()},
yN(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yN=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.Nl("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yN)
case 6:w=7
return A.b(n.km(B.GN),$async$yN)
case 7:s.ay=!0
w=8
return A.b(s.qV(),$async$yN)
case 8:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:u=10
n=s.f
w=13
return A.b(n.auy(A.efu("assets/audio/swoosh.mp3",null,null)),$async$yN)
case 13:w=14
return A.b(n.hr(0.6),$async$yN)
case 14:s.ch=!0
u=1
w=12
break
case 10:u=9
k=t.pop()
p=A.a2(k)
o=A.ak(k)
w=12
break
case 9:w=1
break
case 12:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$yN,v)},
qV(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qV=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gPc()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.12:0.18
t=4
m=r.e
w=7
return A.b(m.hr(q),$async$qV)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.ek(0),$async$qV)
case 11:w=9
break
case 10:w=12
return A.b(m.dl(0),$async$qV)
case 12:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a2(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qV,v)},
K_(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K_=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.h0(0,B.a_),$async$K_)
case 7:w=8
return A.b(o.hr(0.6),$async$K_)
case 8:w=9
return A.b(o.ek(0),$async$K_)
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a2(m)
p=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$K_,v)},
vF(d){return this.bCz(d)},
bCz(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vF=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.V(0)
q=r.gPc()
if(q==null){w=1
break}p=++r.cx
k=r.gPc()
h=r.gII()
j=k==null?null:k.x
h.e=C.f3o(j==null?0:j)
h.aR(0)
h.sB(0,r.z?1:0)
r.Tj()
if(d&&r.as>0&&q.a!=="intro"){r.K_()
h=r.dx
if(h!=null)h.V(0)
if(r.c!=null)r.l(new C.cFX(r))
r.ga5U().k9(0,0)
r.dx=A.cD(O.dh,new C.cFY(r))}r.qV()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.aR(0),$async$vF)
case 9:t=2
w=8
break
case 6:t=5
g=s.pop()
o=A.a2(g)
n=A.ak(g)
w=8
break
case 5:w=2
break
case 8:r.aeT(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aR(0),$async$vF)
case 14:if(!J.D(p,r.cx)){w=1
break}w=15
return A.b(h.Nl(q.f),$async$vF)
case 15:if(!J.D(p,r.cx)){w=1
break}w=16
return A.b(h.h0(0,B.a_),$async$vF)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.ek(0),$async$vF)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a2(f)
l=A.ak(f)
h=r.c
if(h!=null){h.a0(x.q).f.aQ(D.dWZ)
r.aeT(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vF,v)},
aeT(d){var w=this,v=w.db
if(v!=null)v.V(0)
if(!w.ax)return
v=d.x
w.db=A.cD(A.cH(0,0,0,0,v<3?8:B.k.a6(v)),new C.cFG(w))},
ON(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cFZ(w,d))
w.bOC()
w.vF(!0)},
BU(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$BU=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gPc()
r.l(new C.cFK(r))
r.Tj()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.V(0)
t=6
w=9
return A.b(r.d.dl(0),$async$BU)
case 9:t=2
w=8
break
case 6:t=5
j=s.pop()
q=A.a2(j)
p=A.ak(j)
w=8
break
case 5:w=2
break
case 8:w=10
return A.b(r.qV(),$async$BU)
case 10:w=1
break
case 4:w=11
return A.b(r.qV(),$async$BU)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.aeT(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.ek(0),$async$BU)
case 19:t=2
w=18
break
case 16:t=15
i=s.pop()
o=A.a2(i)
n=A.ak(i)
w=18
break
case 15:w=2
break
case 18:case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BU,v)},
P7(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$P7=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.aq(q)===0){w=1
break}t=4
b0=$.b4().b
b0===$&&A.e()
b0=b0.gaP().e.a
p=b0==null?null:b0.r
b0=p
r.dy=b0==null?null:b0.a
w=7
return A.b(A.fW(new C.cFR(q),null,1000),$async$P7)
case 7:o=b3
w=8
return A.b(A.fW(new C.cFS(q),null,1000),$async$P7)
case 8:n=b3
b0=x.S
m=A.K(b0,x.i)
for(a0=x.f,a1=J.fr(o,a0),a2=J.ag(a1.a),a1=a1.$ti,a3=new A.hh(a2,a1.i("hh<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c6(J.v(l,"scene_index"))
a5=a4==null?null:B.k.aa(a4)
k=a5==null?0:a5
a6=J.v(m,k)
j=a6==null?D.SI:a6
if(r.dy!=null){a4=J.v(l,"user_id")
a4=a4==null?null:B.b.p(J.a_(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bp(m,k,new A.Uh(a4+1,a8))}h=A.K(b0,b0)
for(b0=J.fr(n,a0),a0=J.ag(b0.a),b0=b0.$ti,a1=new A.hh(a0,b0.i("hh<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c6(J.v(g,"scene_index"))
k=a2==null?null:B.k.aa(a2)
f=k==null?0:k
a2=J.v(h,f)
if(a2==null)a2=0
J.bp(h,f,a2+1)}if(r.c!=null)r.l(new C.cFT(r,m,h))
t=2
w=6
break
case 4:t=3
b1=s.pop()
e=A.a2(b1)
d=A.ak(b1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P7,v)},
Og(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Og=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.SI:k
i=r.a.c
if(i.z){r.l(new C.cFH(r,j))
w=1
break}if(r.dy==null){r.c.a0(x.q).f.aQ(D.dWl)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cFI(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b4().b
i===$&&A.e()
i=i.a1("boletim_likes").hw(0).ab("boletim_id",q).ab("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.ab("user_id",n),$async$Og)
case 10:w=8
break
case 9:i=$.b4().b
i===$&&A.e()
i=i.a1("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.eO(0,A.a6(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Og)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a2(h)
o=A.ak(h)
if(r.c!=null){r.l(new C.cFJ(r,j))
r.c.a0(x.q).f.aQ(D.dWI)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Og,v)},
NU(d){return this.bdH(d)},
bdH(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NU=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.R(d,"http")){r.c.a0(x.q).f.aQ(D.dWS)
w=1
break}q=A.jV(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.jf(q,B.ru,null),$async$NU)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a2(m)
o=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NU,v)},
bjd(){var w,v=this,u=null
if(v.a.c.z){v.c.a0(x.q).f.aQ(D.dWL)
return}w=v.c
w.toString
A.dL(B.y,u,new C.cFE(v),u,w,!0,!0,!0,S.dK,u,u,!1,!1,x.H)},
bjG(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.R(d,"http")?d:y.e
w=C.eXP(a0.y)
v=C.xF(f.a.c.x)
u=C.vN(v)
t=f.a.c.w
s=new A.W(t,new C.cFM(),A.a3(t).i("W<1>")).gD(0)
r=B.c.bZ(f.a.c.w,0,new C.cFN())
q=B.k.ag(r,60)
p=B.k.a6(B.k.a3(r,60))
o=q>0?""+q+"m "+B.b.aO(B.m.q(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.q(999)
t=A.u(e,A.d(C.ecp(v).toUpperCase(),e,e,e,e,e,A.ad(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.T,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.r(u,e,e,t,e,e,B.l),e,e,e,e,A3.yj,e,e,e)
n=A.ei(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aL(Date.now(),0,!1)
m=B.b.aO(B.m.q(A.dk(n)),2,"0")
l=B.jG[A.cK(n)-1]
m=A.d(m+" de "+l+" de "+A.cO(n),e,e,e,e,e,A.ad(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ad(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.q(999)
i=x.p
return A.aR(A.dn(A.w(A.a([B.aR,t,B.a7,m,B.z,new A.b6(D.aJ3,l,e),B.aR,A.u(e,A.F(A.a([D.bvx,B.aW,A.d(o+" \xb7 "+C.ewb(v,s),e,e,e,e,e,B.iE,e,e,e)],i),B.i,e,B.d,B.F,0,e),B.h,e,e,new A.r(k,e,e,j,e,e,B.l),e,e,e,e,B.lo,e,e,e)],i),B.i,e,B.d,B.F,0,B.j),e,B.E,e,D.b8N,e,e,!1,B.C),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.q(999)
t.push(A.u(e,A.d(k.toUpperCase(),e,e,e,e,e,D.e1M,e,e,e),B.h,e,e,new A.r(a1,e,e,j,e,e,B.l),e,e,e,e,B.fu,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.q(999)
B.c.v(t,A.a([B.N,A.cb(e,A.u(e,A.d("via "+w,e,e,e,e,e,D.e68,e,e,e),B.h,e,e,new A.r(k,e,e,j,e,e,B.l),e,e,e,e,B.fu,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cFO(f,a0),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],m))}B.c.v(l,A.a([A.F(t,B.i,e,B.d,B.e,0,e),B.a7],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ad(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.Z)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ad(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.w(l,B.n,e,B.d,B.F,0,B.j)
l=f.c
l.toString
l=A.ae(l,B.Y,x.w).w
t=a2?0.44:0.38
k=f.z?B.a_:B.nD
j=f.as
k=A.a([A.Cf(f.gaN6(),new A.fc(A.RC(f.aiM(A.i_(d,B.v,960,new C.cFP(),B.b3,!0,e,e,e,e,e,B.cl,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.ax,B.hw,A.oI(),new C.cFQ(),e)),new A.c9(new A.r(e,e,e,e,e,new A.aY(B.aY,B.aQ,B.O,A.a([B.D.j(0.42),B.K],x.W),e,e),B.l),B.aw,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aR(new A.b6(B.i7,new A.bM(B.a2,e,e,h,e),e),e,e,e):h
return A.w(A.a([new A.aa(1/0,l.a.b*t,new A.aK(B.Q,e,B.bK,B.u,k,e),D.fcg),A.a1(A.dn(g,e,B.E,e,new A.P(j,18,i,24),e,e,!1,B.C),1)],m),B.as,e,B.d,B.e,0,B.j)},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.gPc(),d=e==null,a0=d?f:e.w,a1=C.eqj(a0==null?"#3B82F6":a0,B.df)
a0=A.ae(a2,B.Y,x.w).w
w=d?f:e.a
v=C.xF(g.a.c.x)
u=C.vN(v)
t=(d?f:e.a)==="intro"&&g.as===0
s=!d
r=s&&B.b.R(e.r,"http")?e.r:y.e
q=g.a.c.w.length
p=q===0?0:B.k.a6((g.as+1)/q*100)
o=g.fr.h(0,g.as)
if(o==null)o=D.SI
n=g.fx.h(0,g.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([g.aiM(A.dY(C.ebo(v),B.aE,f,1280,f,f,new C.cG_(u),!1,B.b5,B.b3,!1,f,D.fdX,f,f,f)),new A.c9(new A.r(f,f,f,f,f,new A.aY(B.aQ,B.aY,B.O,A.a([B.D.j(0.38),B.D.j(0.55),B.M],x.W),B.dY,f),B.l),B.aw,f,D.fdB)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(g.aiN(A.dY("assets/images/boletins/fundo-noticiario.webp",B.aE,f,1080,f,f,new C.cG0(),!1,B.b5,B.b3,!1,f,D.fmb,f,f,f),0.55))
else w.push(A.fo(g.aiN(A.i_(r,B.v,720,new C.cG1(),B.b3,!0,f,f,f,f,f,B.cl,f),0.55),f,0.28))
w.push(new A.c9(new A.r(f,f,f,f,f,new A.aY(B.aQ,B.aY,B.O,A.a([a1.j(0.22),B.D.j(0.85),B.D.j(0.98)],x.W),B.dY,f),B.l),B.aw,f,f))
B.c.v(m,w)}else B.c.v(m,A.a([A.Cf(g.gaN6(),g.aiM(A.i_(r,B.v,1080,new C.cG2(),B.b3,!0,f,f,f,f,f,B.cl,f))),new A.c9(new A.r(f,f,f,f,f,new A.aY(B.aQ,B.aY,B.O,A.a([a1.j(0.15),B.D.j(0.55),B.D.j(0.94)],x.W),X.rA,f),B.l),B.aw,f,f)],q))
a0=A.a([A.a1(d?D.aRZ:g.bsD(g.bjG(e,a1,a0.a.a>=1024)),1)],q)
if(s&&e.f.length===0){d=B.ar.j(0.2)
w=A.q(999)
a0.push(A.u(f,D.ehc,B.h,f,f,new A.r(d,f,A.ah(A9.li.j(0.45),1),w,f,f,B.l),f,f,f,D.b7m,A5.N8,f,f,f))}d=g.as>0
w=d?new C.cG3(g):f
w=A.bd(f,f,f,f,A.am(B.a3q,B.f.j(d?1:0.3),f,f,f,30),f,f,w,f,f,f,"Cena anterior",f)
d=A.cb(f,A.u(f,A.am(g.ax?B.nM:B.du,B.D,f,f,f,32),B.h,f,f,A7.BN,f,64,f,f,f,f,f,64),B.E,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,g.gbje(),f,f,f,f,f,f,f,f,f,f,f,!1,B.at)
l=g.as<g.a.c.w.length-1
k=l?new C.cG4(g):f
d=A.a([A.F(A.a([w,L.tg,d,L.tg,A.bd(f,f,f,f,A.am(B.yN,B.f.j(l?1:0.3),f,f,f,30),f,f,k,f,f,f,"Pr\xf3xima cena",f)],q),B.i,f,B.aq,B.e,0,f),B.Z,A.d(""+(g.as+1)+" de "+g.a.c.w.length+" \xb7 "+p+"%",f,f,f,f,f,A.ad(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,12,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q)
if(s&&e.z.length!==0){w=e.z
l=e.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(d,A.a([B.aa,A.d(w+l+" \xb7 Openverse",f,f,f,f,f,A.ad(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q))}a0.push(new A.B(A6.Nu,A.w(d,B.i,f,B.d,B.e,0,B.j),f))
m.push(A.cp(!0,A.w(a0,B.i,f,B.d,B.e,0,B.j),B.W,!1))
d=A.a([B.D.j(0.45),B.K],x.W)
a0=A.a([],q)
for(j=0;j<g.a.c.w.length;++j){w=g.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ao(999,999)
B.c.v(a0,A.a([new A.aN(1,B.P,A.u(f,f,B.h,f,f,new A.r(w,f,f,new A.aC(l,l,l,l),f,f,B.l),f,3.5,f,f,f,f,f,f),f),B.bC],q))}w=B.D.j(0.35)
a0.push(A.u(f,A.bd(f,f,f,f,K.et,f,f,new C.cG5(a2),f,f,f,"Fechar boletim",f),B.h,f,f,new A.r(w,f,f,f,f,f,B.af),f,f,f,f,f,f,f,f))
m.push(A.b9(f,new A.c9(new A.r(f,f,f,f,f,new A.aY(B.aQ,B.aY,B.O,d,f,f),B.l),B.aw,A.cp(!1,new A.B(D.b6M,A.F(a0,B.i,f,B.d,B.e,0,f),f),B.W,!0),D.fjU),f,f,0,0,0,f))
if(g.a.c.w.length>1){d=A.a([],x.X)
for(a0=g.a.c.w,w=a0.length,i=0;i<a0.length;a0.length===w||(0,A.J)(a0),++i){h=a0[i]
l=h.d
if(l.length===0)l=h.c
k=h.x
d.push(new C.axK(l,k<=0?8:k))}a0=g.a.c.w.length
a0=a0<=1?0:g.as/(a0-1)
m.push(A.b9(108,new C.aGu(d,a0,new C.cG6(g),B.f,A8.dR,"Cenas do boletim",f),f,f,16,16,f,f))}if(s&&e.a!=="intro"){d=o.b
a0=d?B.dt:B.cj
d=d?B.cx:B.f
d=A.a([new C.a1W(a0,d,""+o.a,g.gbgh(),f,f),B.a7,new C.a1W(B.fU,B.f,""+n,g.gbjc(),f,f)],q)
if(e.a==="norma"&&B.b.R(e.y,"http"))B.c.v(d,A.a([B.a7,new C.a1W(U.hA,B.D,"Ver",new C.cG7(g,e),B.f,f)],q))
m.push(A.b9(132,A.w(d,B.i,f,B.d,B.e,0,B.j),f,f,f,12,f,f))}if(g.Q)m.push(new A.dS(!0,A.cU(g.ga5U(),new C.cG8(g,u,v),f,f),f))
return A.RC(new A.aK(B.Q,f,B.bK,B.u,m,f),D.fdL)}}
C.a1W.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cb(v,A.w(A.a([A.u(v,A.am(w.c,w.d,v,v,v,21),B.h,v,v,new A.r(u,v,v,v,v,v,B.af),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,W.lN,v,v,v)],x.p),B.i,v,B.d,B.e,0,B.j),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,v,!1,B.at)}}
C.Uu.prototype={
J(){return new C.aoC(new A.cq(B.b_,$.aB()),A.a([],x.V))},
c_q(){return this.f.$0()}}
C.aoC.prototype={
a2(){this.a7()
this.lP()},
m(){var w=this.d
w.a4$=$.aB()
w.Y$=0
this.a_()},
lP(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$lP=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.fW(new C.cNn(s),null,1000),$async$lP)
case 6:r=e
if(s.c!=null)s.l(new C.cNo(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c!=null)s.l(new C.cNp(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$lP,v)},
OM(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$OM=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.p(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cNq(r))
t=4
l=$.b4()
k=l.b
k===$&&A.e()
k=k.gaP().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.v(k,"full_name")}if(C.jA(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.v(k,"full_name")}j=C.jA(k)}else j="Usu\xe1rio"
p=j
l=l.b.a1("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.eO(0,A.a6(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).aB(0,"id,autor_nome,texto,created_at").Nt(0),$async$OM)
case 7:o=a1
f.cl(0,B.bO)
r.a.c_q()
if(r.c!=null)r.l(new C.cNr(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a2(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cNs(r))
r.c.a0(x.q).f.aQ(D.dWz)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$OM,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ae(d,B.fp,n).w
n=A.ae(d,B.Y,n).w
w=x.p
v=A.F(A.a([D.bav,A.bd(o,o,o,o,K.et,o,o,new C.cNt(d),o,o,o,"Fechar",o)],w),B.i,o,B.d,B.e,0,o)
u=A.Eb(B.f.j(0.1),1,o)
if(p.f)t=D.aRH
else{t=p.e.length
t=t===0?D.aRB:H.fX(!0,o,o,new C.cNu(p),t,o,B.ad,o,o,B.C,new C.cNv(),!1)}t=A.a1(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.a1(A.d3(o,B.t,!1,o,!0,B.u,o,A.d5(),p.d,o,o,o,o,o,2,A.em(o,new A.cc(4,A.q(999),B.A),o,Ap.jw,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bQ,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,r,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cNw(p),o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,B.bu,!0,B.ah,o,B.b1,o,o,o,o),1)
s=A.ih(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.P(0,0,0,m.f.d),new A.aa(o,n.a.b*0.72,A.w(A.a([new A.B(D.b6R,v,o),u,t,A.cp(!0,new A.B(A0.a15,A.F(A.a([r,B.N,Y.yj(o,D.bwG,o,p.a.e!=null&&!p.r?p.gbjg():o,s,"Enviar coment\xe1rio")],w),B.i,o,B.d,B.e,0,o),o),B.W,!1)],w),B.i,o,B.d,B.e,0,B.j),o),o)}}
C.ata.prototype={
aT(){this.ba()
this.c1()
this.h2()},
m(){var w=this,v=w.bY$
if(v!=null)v.T(0,w.gfV())
w.bY$=null
w.a_()}}
C.b4A.prototype={}
C.axK.prototype={
gaq(){return this.a}}
C.aGu.prototype={
A(d){var w,v,u,t,s=this,r=A.a([],x.c)
for(w=s.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
r.push(new C.Ox(t.a,t.b))}return new C.a7A(r,B.k.K(s.d,0,1),s.e,null,8,22,3,s.y,s.z,null,s.as,null)}}
C.Ox.prototype={
gD(d){return this.b}}
C.a7A.prototype={
J(){return new C.aiM()},
kc(d){return this.e.$1(d)}}
C.aiM.prototype={
gaAg(){return Math.max(1e-9,B.c.bZ(this.a.c,0,new C.c7P()))},
aAe(d){var w,v,u,t,s,r
for(w=A.h2(this.a.c,0,x.d),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),t=0;u.t();){s=u.c
s=s>=0?new A.X(w+s,v.gC(v)):A.az(A.df())
r=s.a
t+=s.b.b/this.gaAg()
if(d<t-1e-9)return r}return this.a.c.length-1},
aAf(d,e){var w=B.k.K(d/Math.max(1,e),0,1)
this.e=w
this.a.kc(w)},
aHb(){var w=this
if(!w.d)return
w.l(new C.c7O(w))
w.a.toString},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aw(d).ax,i=l.aAe(l.a.d),h=new C.c81(l),g=l.a.d,f=Math.min(1,g+0.05),e=Math.max(0,g-0.05)
g=j.k3
w=A.ad(k,k,g,k,k,k,k,k,k,k,k,15,k,k,B.T,k,1.25,!0,k,k,k,k,k,k,k,k).c2(l.a.Q)
v=l.a
u=v.r
t=v.w
s=v.as
v=h.$1(v.d)
r=h.$1(f)
h=h.$1(e)
q=l.d?1:0
p=P.ij(d,Q.dS)
o=l.a
p=A.a1(new A.fc(A.d(o.c[i].a,new A.z(i,x.h),1,B.x,k,k,w,k,k,k),p,k,B.ac,B.ac,new C.c7W(),new C.c7X(),k),1)
o=B.k.a6(o.d*100)
n=j.rx
m=x.p
return A.b5(k,k,k,A.w(A.a([F.lA(new C.c7Y(),A.F(A.a([p,B.V,A.d(""+o+"%",k,k,k,k,k,w.c3s(n==null?g:n,R.mA),k,k,k)],m),B.i,k,B.d,B.e,0,k),k,k,k,q),A.d8(new C.c7Z(l,u+t,j))],m),B.as,k,B.d,B.F,0,B.j),!1,k,k,h,k,!0,k,!1,k,k,k,k,k,k,k,k,k,r,k,k,s,k,k,k,k,k,k,k,k,k,k,k,new C.c8_(l,e),k,k,k,k,new C.c80(l,f),k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,B.S,v)}}
C.aZn.prototype={
aj(b8,b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=b9.b,a7=a4.f,a8=a6/2+(a7+a4.r)/2,a9=b9.a,b0=a9*a4.d,b1=new C.cLL(a4,b0,b9),b2=$.as().r,b3=x.v,b4=A.a([],b3),b5=new A.bo(b2,B.a8,a5,a5,b4),b6=A.a([],b3),b7=new A.bo(b2,B.a8,a5,a5,b6)
for(b2=a4.b,w=A.h2(b2,0,x.d),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),a7/=2,t=a4.w/2,s=a4.c,r=x.Z,q=0;u.t();q=n){p=u.c
p=p>=0?new A.X(w+p,v.gC(v)):A.az(A.df())
o=p.a
n=q+p.b.b/s*a9
m=q+(o===0?0:t)
l=n-(o===b2.length-1?0:t)
p=l-m
if(p<0.5)continue
k=Math.min(a7,p/2)
j=$.as().r
i=A.a([],b3)
h=new A.bo(j,B.a8,a5,a5,i)
g=a8-k
i.push(new A.ci(m,g))
h.bD()
f=new A.b2(m,a8-b1.$1(m)+k)
i.push(f)
e=h.f
if(e!=null)f.bx(e)
h.bD()
f=m+k
e=new A.eC(m,a8-b1.$1(m),f,a8-b1.$1(m))
i.push(e)
d=h.f
if(d!=null)e.bx(d)
h.bD()
a0=Math.max(1,B.k.eu(p/4))
for(p-=2*k,a1=1;a1<a0;++a1){a2=f+p*a1/a0
e=new A.b2(a2,a8-b1.$1(a2))
i.push(e)
d=h.f
if(d!=null)e.bx(d)
h.bD()}p=l-k
e=new A.b2(p,a8-b1.$1(l))
i.push(e)
d=h.f
if(d!=null)e.bx(d)
h.bD()
e=new A.eC(l,a8-b1.$1(l),l,a8-b1.$1(l)+k)
i.push(e)
d=h.f
if(d!=null)e.bx(d)
h.bD()
e=new A.b2(l,g)
i.push(e)
d=h.f
if(d!=null)e.bx(d)
h.bD()
p=new A.eC(l,a8,p,a8)
i.push(p)
e=h.f
if(e!=null)p.bx(e)
h.bD()
p=new A.b2(f,a8)
i.push(p)
f=h.f
if(f!=null)p.bx(f)
h.bD()
p=new A.eC(m,a8,m,g)
i.push(p)
g=h.f
if(g!=null)p.bx(g)
h.bD()
p=new A.du()
i.push(p)
g=h.f
if(g!=null)p.bx(g)
h.bD()
if(m<b0){p=h.b
g=h.c
f=A.iw(i,!0,r)
p=new A.VW(new A.bo(j,p,g,a5,f),B.G,a5)
b4.push(p)
g=b5.f
if(g!=null)p.bx(g)
b5.bD()}if(l>b0){p=h.b
g=h.c
i=A.iw(i,!0,r)
p=new A.VW(new A.bo(j,p,g,a5,i),B.G,a5)
b6.push(p)
j=b7.f
if(j!=null)p.bx(j)
b7.bD()}}$.as()
a7=A.aD()
a7.r=a4.y.gB(0)
b8.b6(b7,a7)
a7=b8.c
J.bF(a7.save())
a7.clipRect(A.hx(new A.ac(0,0,b0,a6)),$.lM()[1],!0)
a6=A.aD()
b2=a4.x
a6.r=b2.gB(b2)
b8.b6(b5,a6)
a7.restore()
a7=b1.$1(b0)
a9-=2.5
a3=A.d6(new A.ac(B.k.K(b0,2.5,a9)-2.5,a8-(a7+6)+3,B.k.K(b0,2.5,a9)+2.5,a8+3),A4.SF)
a9=a3.d9(2)
a7=A.aD()
a7.r=a4.z.gB(0)
b8.b9(a9,a7)
a7=A.aD()
a7.r=b2.gB(b2)
b8.b9(a3,a7)},
bl(d){return!0}}
var z=a.updateTypes(["C(oa)","a9<~>()","C(n9)","c(oa)","n9(U<@,@>)","O(O,oa)","c(n9)","~()","p(ro,ro)","oa(U<@,@>)","U<c,@>(oa)","p(n9,n9)","bH(U<c,ro>)","U<c,@>(n9)","~([C?])","Uu(A)","Th(U<@,@>)","O(O,Ox)","n3(A,O,h?)"])
C.dV2.prototype={
$1(d){return d>=0&&d<this.a},
$S:35}
C.bF_.prototype={
$1(d){A.c6(d)
return d==null?null:B.k.aa(d)},
$S:584}
C.dQ5.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dv(2000,1,1,0,0,0)
w=d.f
return v.ac(0,w==null?A.dv(2000,1,1,0,0,0):w)},
$S:z+8}
C.dXF.prototype={
$1(d){return B.b.ac(d,this.a)<=0},
$S:1}
C.dXG.prototype={
$2(d,e){return B.b.ac(e,d)},
$S:60}
C.e3A.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dVO.prototype={
$1(d){return d.a==="norma"&&B.b.R(d.r,"http")},
$S:z+0}
C.dVP.prototype={
$1(d){return d.r},
$S:z+3}
C.c4r.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cL(d,o,n),l=C.jA(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cL(j.a(m.h(0,r)),o,n):B.bN,h=C.jA(m.h(0,"audio_url")),g=C.jA(m.h(0,"imagem_url"))
o=C.jA(m.h(0,q)).length===0?"generico":C.jA(m.h(0,q))
n=C.jA(m.h(0,p)).length===0?C.jA(m.h(0,q)):C.jA(m.h(0,p))
j=C.jA(m.h(0,"titulo"))
w=C.jA(m.h(0,"texto"))
v=h.length===0?"":A.lh(h)
u=g.length===0?"":A.lh(g)
t=C.jA(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jA(m.h(0,"cor_hex"))
s=A.c6(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.oa(k,o,n,j,w,v,u,t,s,C.jA(m.h(0,"url_fonte")),C.jA(i.h(0,"autor")),C.jA(i.h(0,"licenca")))},
$S:z+9}
C.c4s.prototype={
$1(d){return d.aJ()},
$S:z+10}
C.d2J.prototype={
$1(d){var w=this.a
if(d.b===w.gaBX())w=w.ghN()==="todos"||d.x===w.ghN()
else w=!1
return w},
$S:z+2}
C.d2K.prototype={
$2(d,e){return B.m.ac(B.c.ca(B.vE,d.x),B.c.ca(B.vE,e.x))},
$S:z+11}
C.d2A.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.d2z(w,d))},
$S:z+12}
C.d2z.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d2B.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.d2C.prototype={
$0(){var w=this.a,v=J.fr(x.j.a(B.R.bw(0,this.b,null)),x.f)
v=A.eQ(v,new C.d2y(),v.$ti.i("L.E"),x.I)
v=A.I(v,A.M(v).i("L.E"))
w.f=v
w.w=!1},
$S:0}
C.d2y.prototype={
$1(d){return C.enP(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d2D.prototype={
$1(d){return C.enP(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d2E.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.d2F.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.d2G.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.d2H.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.d2I.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bE(w.f)},
$S:0}
C.d2v.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.d2w.prototype={
$1(d){return C.jA(J.v(d,"titulo")).length>10},
$S:16}
C.d2x.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.d2a.prototype={
$1(d){var w=this.a
if(w.c!=null)w.az0(this.b,w.a.e,!0)},
$S:5}
C.d2d.prototype={
$3(d,e,f){var w=null,v=this.b
return A.bC(w,B.M,new C.amH(v,J.v(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1350}
C.d2e.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dq(B.ax,e,t)
v=x.L
u=x.t
return new A.dJ(w,!1,A.hg(A.ly(B.v,new A.aK(B.Q,t,B.bK,B.u,A.a([g,new A.dS(!0,A.cU(w,new C.d2c(w),t,t),t)],x.p),t),t,new A.aZ(w,new A.aM(0.94,1,u),u.i("aZ<bq.T>"))),new A.aZ(w,new A.aM(D.djF,B.G,v),v.i("aZ<bq.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:193}
C.d2c.prototype={
$2(d,e){var w=null
return new A.c9(new A.r(w,w,w,w,w,new A.jr(B.v,0.5,B.O,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.K],x.W),w,w),B.l),B.aw,w,D.fd5)},
$S:341}
C.d2f.prototype={
$1(d){var w=0,v=A.m(x.a),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Vy(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.d2b(s,t))
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:268}
C.d2b.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d2r.prototype={
$3(d,e,f){return D.b2P},
$S:120}
C.d2s.prototype={
$0(){return I.oJ(this.a,null)},
$S:0}
C.d2u.prototype={
$0(){var w=this.a,v=this.b
if(w.ghN()===v.a)return
w.l(new C.d2t(w,v))},
$S:0}
C.d2t.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.d2g.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d2h.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d2i.prototype={
$1(d){return d.w},
$S:z+3}
C.d2k.prototype={
$0(){return this.a.bjb(this.b)},
$S:0}
C.d2j.prototype={
$3(d,e,f){var w=null
return A.dY(C.ebo(this.a.x),B.v,w,276,w,w,w,!1,B.b5,B.b3,!1,w,w,w,w,w)},
$S:343}
C.d2n.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.d2o.prototype={
$1(d){return d.b},
$S:z+6}
C.d2q.prototype={
$2(d,e){return B.N},
$S:11}
C.d2p.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.ei(o+"T12:00:00"),m=q.a,l=o===m.gaBX(),k=o===q.c
if(l)w=C.vN(m.ghN()==="todos"?"noticias":m.ghN())
else w=B.y
v=A.q(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ah(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.agp[A.n_(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ad(p,p,l?B.f:B.a4,p,p,p,p,p,p,p,p,10,p,p,B.T,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.dk(n),p,1,p,p,p,D.e0W,p,p,p)
if(q.d.k(0,o))r=l?B.f:M.kA
else r=B.K
return A.cb(p,A.u(p,A.w(A.a([t,s,A.u(p,p,B.h,p,p,new A.r(r,p,p,p,p,p,B.af),p,6,p,p,p,p,p,6)],x.p),B.i,p,B.aq,B.e,0,B.j),B.h,p,p,new A.r(w,p,u,v,p,p,B.l),p,p,p,p,Ai.N2,p,p,56),B.E,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d2m(m,o),p,p,p,p,p,p,p,p,p,p,p,!1,B.at)},
$S:337}
C.d2m.prototype={
$0(){var w=this.a
return w.l(new C.d2l(w,this.b))},
$S:0}
C.d2l.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d2L.prototype={
$1(d){return d.x},
$S:z+6}
C.cFV.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gII()
u=v.x
u===$&&A.e()
u=B.dB.a8(0,B.k.K(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.eV(C.f0t(s.as,v.x),e,D.fjv,1+(t-1)*this.b,null,null)},
$S:54}
C.cFU.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,(1-e)*18)),null,e)},
$S:89}
C.cGa.prototype={
$1(d){var w,v
if(d.b===B.mR){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.akW(!0)
v=w.as
if(v<w.a.c.w.length-1)w.ON(v+1)
else if(w.c!=null){w.l(new C.cG9(w))
w.Tj()
w.qV()}}},
$S:188}
C.cG9.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cFX.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cFY.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cFW(w))},
$S:0}
C.cFW.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cFG.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.akW(!0)
w=v.as+1
if(w<v.a.c.w.length)v.ON(w)
else{v.l(new C.cFF(v))
v.qV()}},
$S:0}
C.cFF.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cFZ.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cFK.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cFR.prototype={
$2(d,e){var w=$.b4().b
w===$&&A.e()
return w.a1("boletim_likes").aB(0,"scene_index,user_id").ab("boletim_id",this.a).bi(0,"scene_index",!0).bi(0,"user_id",!0).cO(d,e)},
$S:28}
C.cFS.prototype={
$2(d,e){var w=$.b4().b
w===$&&A.e()
return w.a1("boletim_comentarios").aB(0,"id,scene_index").ab("boletim_id",this.a).bi(0,"scene_index",!0).bi(0,"id",!0).cO(d,e)},
$S:28}
C.cFT.prototype={
$0(){var w=this.a,v=w.fr
v.a9(0)
v.v(0,this.b)
w=w.fx
w.a9(0)
w.v(0,this.c)},
$S:0}
C.cFH.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uh(u,!t))},
$S:0}
C.cFI.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uh(u,!t))},
$S:0}
C.cFJ.prototype={
$0(){var w=this.a,v=this.b
w.fr.n(0,w.as,v)
return v},
$S:0}
C.cFE.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Uu(A.n(v==null?"":v),w.as,w.dy,new C.cFD(w),null)},
$S:z+15}
C.cFD.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cFC(w))},
$S:0}
C.cFC.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.n(0,v,(w==null?0:w)+1)},
$S:0}
C.cFM.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cFN.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cFO.prototype={
$0(){return this.a.NU(this.b.y)},
$S:0}
C.cFQ.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aK(B.Q,null,B.bK,B.u,w,null)},
$S:129}
C.cFP.prototype={
$3(d,e,f){var w=null
return A.i_(y.e,B.v,960,new C.cFL(),B.b3,!1,w,w,w,w,w,B.cl,w)},
$S:343}
C.cFL.prototype={
$3(d,e,f){var w=null
return A.u(w,w,B.h,D.Z8,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cG_.prototype={
$3(d,e,f){var w=null,v=A.aH(this.a,B.D,0.35)
v.toString
return new A.c9(new A.r(w,w,w,w,w,new A.aY(B.aQ,B.aY,B.O,A.a([v,B.M],x.W),w,w),B.l),B.aw,w,w)},
$S:120}
C.cG0.prototype={
$3(d,e,f){var w=null
return A.u(w,w,B.h,D.a_5,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cG1.prototype={
$3(d,e,f){var w=null
return A.u(w,w,B.h,D.a_5,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cG2.prototype={
$3(d,e,f){var w=null
return A.u(w,w,B.h,D.Z8,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cG3.prototype={
$0(){var w=this.a
return w.ON(w.as-1)},
$S:0}
C.cG4.prototype={
$0(){var w=this.a
return w.ON(w.as+1)},
$S:0}
C.cG5.prototype={
$0(){return I.oJ(this.a,null)},
$S:0}
C.cG6.prototype={
$1(d){var w=this.a
return w.ON(B.k.a6(d*(w.a.c.w.length-1)))},
$S:48}
C.cG7.prototype={
$0(){return this.a.NU(this.b.y)},
$S:0}
C.cG8.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga5U().x
r===$&&A.e()
w=D.b1X.a8(0,r)
v=A.ae(d,B.Y,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.f1(new A.c9(new A.r(s,s,s,s,s,new A.aY(B.a2,B.aE,B.O,A.a([B.K,r,r,B.K],x.W),D.cEk,s),B.l),B.aw,s,s),new A.x((-1+2*w)*v.a.a,0))
r=B.k.K(u,0,1)
t=x.p
return new A.aK(B.Q,s,B.bK,B.u,A.a([v,A.aR(A.fo(A.eV(B.v,A.w(A.a([A.d(C.fa_(this.c),s,s,s,s,s,A.ad(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.T,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.i,s,B.d,B.F,0,B.j),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:58}
C.cNn.prototype={
$2(d,e){var w,v=$.b4().b
v===$&&A.e()
w=this.a
return v.a1("boletim_comentarios").aB(0,"id,autor_nome,texto,created_at").ab("boletim_id",w.a.c).ab("scene_index",w.a.d).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
C.cNo.prototype={
$0(){var w=this.a,v=J.fr(this.b,x.f)
v=A.eQ(v,new C.cNm(),v.$ti.i("L.E"),x.Q)
v=A.I(v,A.M(v).i("L.E"))
w.e=v
w.f=!1},
$S:0}
C.cNm.prototype={
$1(d){return C.enV(J.cL(d,x.N,x.z))},
$S:z+16}
C.cNp.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cNq.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cNr.prototype={
$0(){var w=this.a
B.c.ev(w.e,0,C.enV(J.cL(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cNs.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cNt.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cNv.prototype={
$2(d,e){return B.z},
$S:11}
C.cNu.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.F(A.a([A1.Iq(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,T.bY,w,w,w),w,w,w,18),B.ag,A.a1(A.w(A.a([A.d(u,w,w,w,w,w,B.iE,w,w,w),B.aN,A.d(v.c,w,w,w,w,w,D.e01,w,w,w)],t),B.n,w,B.d,B.e,0,B.j),1)],t),B.n,w,B.d,B.e,0,w)},
$S:1355}
C.cNw.prototype={
$1(d){return this.a.OM()},
$S:2}
C.c7P.prototype={
$2(d,e){return d+e.b},
$S:z+17}
C.c7O.prototype={
$0(){return this.a.d=!1},
$S:0}
C.c81.prototype={
$1(d){var w=this.a
return w.a.c[w.aAe(d)].a+", "+B.k.a6(d*100)+"%"},
$S:138}
C.c80.prototype={
$0(){return this.a.a.kc(this.b)},
$S:0}
C.c8_.prototype={
$0(){return this.a.a.kc(this.b)},
$S:0}
C.c7Y.prototype={
$3(d,e,f){return A.f1(f,new A.x(0,4*(1-e)))},
$C:"$3",
$R:3,
$S:51}
C.c7X.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aK(B.a2,null,B.X,B.u,w,null)},
$S:129}
C.c7W.prototype={
$2(d,e){var w=x.L
return new A.dJ(e,!1,A.hg(d,new A.aZ(x.o.a(e),new A.aM(D.djG,B.G,w),w.i("aZ<bq.T>")),null,!0),null)},
$S:64}
C.c7Z.prototype={
$2(d,e){var w=null,v=this.a,u=Math.max(44,this.b+12),t=v.d,s=t?1:0
t=t?$.HL():$.b7Q()
return A.cb(B.bs,new A.aa(w,u,F.lA(new C.c7S(v,this.c),w,w,w,t,s),w),B.E,!1,w,w,w,v.gbF0(),new C.c7T(v,e),new C.c7U(v),w,new C.c7V(v,e),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
$S:266}
C.c7T.prototype={
$1(d){var w=this.a
w.l(new C.c7Q(w))
w.aAf(d.b.a,this.b.b)},
$S:159}
C.c7Q.prototype={
$0(){return this.a.d=!0},
$S:0}
C.c7V.prototype={
$1(d){return this.a.aAf(d.b.a,this.b.b)},
$S:31}
C.c7U.prototype={
$1(d){return this.a.aHb()},
$S:38}
C.c7S.prototype={
$3(d,e,f){var w=this.a,v=w.a.d
return F.lA(new C.c7R(w,e,this.b),null,null,null,$.Dr(),v)},
$C:"$3",
$R:3,
$S:z+18}
C.c7R.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=r.a.c,p=r.gaAg(),o=B.k.K(e,0,1)
r=r.a
w=r.r
v=r.w
u=r.x
t=r.y
r=r.z
return A.cF(s,s,s,new C.aZn(q,p,o,this.b,w,v,u,t,r,this.c.k2,s),B.aA)},
$C:"$3",
$R:3,
$S:81}
C.cLL.prototype={
$1(d){var w=(d-this.b)/(this.c.a*0.11),v=this.a
return v.f+v.r*v.e*Math.exp(-w*w)},
$S:4};(function aliases(){var w=C.ata.prototype
w.b9X=w.m})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.aps.prototype,"gbjf","lP",1)
var u
v(u=C.amI.prototype,"gaN6",0,0,null,["$1","$0"],["aN7","Tj"],14,0,0)
w(u,"gbje","BU",1)
w(u,"gbgh","Og",1)
w(u,"gbjc","bjd",7)
w(C.aoC.prototype,"gbjg","OM",1)
w(C.aiM.prototype,"gbF0","aHb",7)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bA,[C.dV2,C.bF_,C.dXF,C.e3A,C.dVO,C.dVP,C.c4r,C.c4s,C.d2J,C.d2A,C.d2y,C.d2D,C.d2E,C.d2F,C.d2v,C.d2w,C.d2a,C.d2d,C.d2e,C.d2f,C.d2r,C.d2g,C.d2h,C.d2i,C.d2j,C.d2n,C.d2o,C.d2L,C.cFU,C.cGa,C.cFE,C.cFM,C.cFP,C.cFL,C.cG_,C.cG0,C.cG1,C.cG2,C.cG6,C.cNm,C.cNw,C.c81,C.c7Y,C.c7T,C.c7V,C.c7U,C.c7S,C.c7R,C.cLL])
u(A.T,[C.ro,C.oa,C.n9,C.Th,C.axK,C.Ox])
u(A.cn,[C.dQ5,C.dXG,C.d2K,C.d2x,C.d2c,C.d2q,C.d2p,C.cFV,C.cFR,C.cFS,C.cFN,C.cFQ,C.cG8,C.cNn,C.cNv,C.cNu,C.c7P,C.c7X,C.c7W,C.c7Z])
u(A.Q,[C.zh,C.amH,C.Uu,C.a7A])
u(A.Z,[C.b4A,C.ata,C.aoC,C.aiM])
t(C.aps,C.b4A)
u(A.c7,[C.d2z,C.d2B,C.d2C,C.d2G,C.d2H,C.d2I,C.d2b,C.d2s,C.d2u,C.d2t,C.d2k,C.d2m,C.d2l,C.cG9,C.cFX,C.cFY,C.cFW,C.cFG,C.cFF,C.cFZ,C.cFK,C.cFT,C.cFH,C.cFI,C.cFJ,C.cFD,C.cFC,C.cFO,C.cG3,C.cG4,C.cG5,C.cG7,C.cNo,C.cNp,C.cNq,C.cNr,C.cNs,C.cNt,C.c7O,C.c80,C.c8_,C.c7Q])
t(C.amI,C.ata)
u(A.S,[C.a1W,C.aGu])
t(C.aZn,A.bx)
w(C.ata,A.iM)
v(C.b4A,A.hG)})()
A.bl(b.typeUniverse,JSON.parse('{"amH":{"Q":[],"h":[]},"Uu":{"Q":[],"h":[]},"zh":{"Q":[],"h":[]},"aps":{"Z":["zh"],"hG":[]},"amI":{"Z":["amH"]},"a1W":{"S":[],"h":[]},"aoC":{"Z":["Uu"]},"aGu":{"S":[],"h":[]},"a7A":{"Q":[],"h":[]},"aiM":{"Z":["a7A"]},"aZn":{"bx":[],"aP":[]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.G
return{o:w("c8<O>"),y:w("oa"),d:w("Ox"),s:w("o<oa>"),X:w("o<axK>"),c:w("o<Ox>"),W:w("o<E>"),v:w("o<dG>"),T:w("o<c>"),p:w("o<h>"),K:w("o<n9>"),V:w("o<Th>"),Y:w("N<n9>"),j:w("N<@>"),m:w("U<c,ro>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("dc"),a:w("bH"),C:w("T"),Z:w("dG"),k:w("ro"),i:w("+count,mine(p,C)"),N:w("c"),L:w("aM<x>"),t:w("aM<O>"),O:w("z<c>"),h:w("z<p>"),_:w("ea<p>"),l:w("h"),I:w("n9"),Q:w("Th"),q:w("fC"),b:w("O"),z:w("@"),S:w("p"),g:w("N<@>?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aCe=new A.ep(-0.35,0.25)
D.aCk=new A.ep(-0.35,-0.2)
D.aCm=new A.ep(0.35,0.25)
D.aCs=new A.ep(0.35,-0.2)
D.aHT=new C.oa("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aJ3=new A.aE(0,460,0,1/0)
D.ep5=new A.H("Seja o primeiro a comentar.",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRB=new A.cZ(B.v,null,null,D.ep5,null)
D.egu=new A.H("Carregando...",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRH=new A.cZ(B.v,null,null,D.egu,null)
D.esA=new A.H("Este boletim ainda n\xe3o tem cenas.",null,B.bu,null,null,null,null,null,null,null,null)
D.aRZ=new A.cZ(B.v,null,null,D.esA,null)
D.Z8=new A.E(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.a_5=new A.E(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aXW=new A.E(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b1X=new A.hA(0.7,0,0.3,1)
D.aV2=new A.E(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cqD=w([B.fe,B.oT,D.aV2],x.W)
D.c4b=new A.aY(B.n4,B.ho,B.O,D.cqD,null,null)
D.aLs=new A.r(null,null,null,null,null,D.c4b,B.l)
D.b2P=new A.c9(D.aLs,B.aw,null,null)
D.b6M=new A.P(16,10,8,14)
D.b6R=new A.P(16,12,8,10)
D.b7m=new A.P(16,6,16,4)
D.b8N=new A.P(24,72,24,16)
D.efw=new A.H("Coment\xe1rios",null,A2.dM,null,null,null,null,null,null,null,null)
D.bav=new A.aN(1,B.P,D.efw,null)
D.bvx=new A.a7(B.iT,15,B.f,null,null,null)
D.bsD=new A.ai(983367,"MaterialIcons",!0)
D.bwG=new A.a7(D.bsD,18,B.f,null,null,null)
D.brN=new A.ai(61974,"MaterialIcons",!1)
D.byj=new A.a7(D.brN,28,B.a4,null,null,null)
D.bsy=new A.ai(63509,"MaterialIcons",!1)
D.byT=new A.a7(D.bsy,18,B.bg,null,null,null)
D.bzv=new A.a7(B.iT,13.5,B.a4,null,null,null)
D.cBd=w([],x.s)
D.QM=w([],x.K)
D.cEk=w([0,0.4,0.6,1],A.G("o<O>"))
D.dI9=new A.aJ("todos","Todos",Ad.yX)
D.dK8=new A.aJ("juridico","Leis",B.cb)
D.dIr=new A.aJ("noticias","Not\xedcias",B.eh)
D.dI3=new A.aJ("concursos","Concursos",B.co)
D.cLN=w([D.dI9,D.dK8,D.dIr,D.dI3],A.G("o<+(c,c,ai)>"))
D.agp=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.djF=new A.x(0,0.07)
D.djG=new A.x(0,0.45)
D.SI=new A.Uh(0,!1)
D.buF=new A.a7(B.dV,12,M.kA,null,null,null)
D.aZO=new A.E(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e7o=new A.t(!0,D.aZO,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej8=new A.H("Visto",null,D.e7o,null,null,null,null,null,null,null,null)
D.cWQ=w([D.buF,Af.TJ,D.ej8],x.p)
D.dO_=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cWQ,null)
D.eom=new A.H("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dWl=new A.eu(D.eom,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ehv=new A.H("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dWz=new A.eu(D.ehv,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ekW=new A.H("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dWI=new A.eu(D.ekW,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.etp=new A.H("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dWL=new A.eu(D.etp,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.elF=new A.H("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dWS=new A.eu(D.elF,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.efj=new A.H("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dWZ=new A.eu(D.efj,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e01=new A.t(!0,B.f0,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0W=new A.t(!0,B.f,null,null,null,null,19,B.al,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1J=new A.t(!0,B.jk,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1M=new A.t(!0,B.f,null,null,null,null,10.5,B.T,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e68=new A.t(!0,B.f,null,null,null,null,10.5,B.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6d=new A.t(!0,B.a4,null,null,null,null,10.5,B.T,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6l=new A.t(!0,B.a4,null,null,null,null,12,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee2=new A.t(!0,B.c_,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aVR=new A.E(1,0.996078431372549,0.9529411764705882,0.7803921568627451,B.p)
D.e8x=new A.t(!0,D.aVR,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehc=new A.H("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e8x,B.I,null,null,null,null,null,null,null)
D.fcg=new A.z("boletim-cena-imagem-topo",x.O)
D.fcU=new A.z("boletins-capa-hero",x.O)
D.fd5=new A.z("boletim-entrada-luz",x.O)
D.fdB=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.fdL=new A.z("boletim-player-tela-toda",x.O)
D.fdX=new A.z("boletim-abertura-capa-tipo",x.O)
D.fgl=new A.z("boletins-faixa-datas",x.O)
D.fjv=new A.z("boletim-ken-burns",x.O)
D.fjU=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fk1=new A.z("boletins-painel-onda",x.O)
D.fl_=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fm5=new A.z("boletins-selo-horario",x.O)
D.fmb=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["4bihyeNVoygs1gLYX1ukNSiaIpE="]=a.current})($__dart_deferred_initializers__);