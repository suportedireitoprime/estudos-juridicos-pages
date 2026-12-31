((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,Q,R,S,T,U,V,W,H,X,Y,Z,I,C={
edO(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.X(d,new C.dXf(e),A.M(d).i("X<1>")).gD(0)/e>=0.9},
emX(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x._
v=A.cs(new A.ef(J.bI(r,new C.bFk(),x.u),w),w.i("N.E"))
w=A.c8(d.h(0,"total_cenas"))
u=w==null?null:B.k.ab(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c8(d.h(0,"cena_atual"))
w=w==null?null:B.k.ab(w)
if(w==null)w=0
t=J.E(d.h(0,"completo"),!0)||C.edO(v,u)
s=d.h(0,"atualizado_em")
return new C.rz(r,w,u,v,t,A.eu(A.n(s==null?"":s)))},
b6d(){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b6d=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bi(),$async$b6d)
case 3:l=k.bh(j.t(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.J(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cK(q.a(B.R.bx(0,l,null)),p,o)
s=A.J(p,x.k)
for(n=J.dr(t),n=n.gT(n);n.t();){r=n.gC(n)
J.bC(s,r.a,C.emX(J.cK(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.J(x.N,x.k)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$b6d,v)},
auG(d){var w=0,v=A.m(x.H),u,t,s,r,q,p
var $async$auG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bi(),$async$auG)
case 2:q=f
p=J.kB(J.i5(d))
B.c.bi(p,new C.dS7())
u=A.J(x.N,x.P)
for(t=A.bQ(p,0,A.cu(200,"count",x.S),A.a5(p).c),s=t.$ti,t=new A.b8(t,t.gD(0),s.i("b8<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.n(0,r.a,r.aJ())}w=3
return A.b(q.aN("String","boletins_progresso_v1",B.R.bn(u,null)),$async$auG)
case 3:return A.k(null,v)}})
return A.l($async$auG,v)},
VE(){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$VE=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b6d(),$async$VE)
case 3:a4=a7
t=5
g=$.b3().b
g===$&&A.e()
r=g
g=r.gaP().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a1("boletim_progresso").ar(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").a8("user_id",q.a).bh(0,"atualizado_em",!1).c0(200),$async$VE)
case 8:p=a7
for(g=J.fs(p,x.f),f=J.af(g.a),g=g.$ti,e=new A.hk(f,g.i("hk<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.emX(J.cK(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.t(a4,n.a)
a2=a2==null?null:a2.aXw(n)
if(a2==null)a2=n
J.bC(a4,a1,a2)}w=9
return A.b(A.Dq(),$async$VE)
case 9:m=a7
for(g=m.b,g=g.gT(g);g.t();){l=g.gC(g)
if(!J.xV(l,"boletim-visto:"))continue
k=J.a5Y(l,14)
j=J.t(a4,k)
if(j!=null&&!j.e)J.bC(a4,k,new C.rz(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bC(a4,k,new C.rz(k,0,0,B.Tl,!0,null))}w=10
return A.b(C.auG(a4),$async$VE)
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
return A.l($async$VE,v)},
a5l(a0){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a5l=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b6d(),$async$a5l)
case 3:j=a2
i=a0.a
h=J.Q(j)
g=h.h(j,i)
f=g==null?null:g.aXw(a0)
e=f==null?a0:f
h.n(j,i,e)
w=4
return A.b(C.auG(j),$async$a5l)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.Ag(B.r,A.dS(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a5l)
case 7:case 6:t=9
i=$.b3().b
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
B.c.er(l)
w=12
return A.b(i.hU(A.a7(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aF(Date.now(),0,!1).de().ck()],x.N,x.C),"user_id,boletim_id"),$async$a5l)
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
return A.l($async$a5l,v)},
dXf:function dXf(d){this.a=d},
rz:function rz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bFk:function bFk(){},
dS7:function dS7(){},
f6M(d){if(d<=0)return B.bc
return A.cL(0,0,B.k.a6(B.k.K(d,8,60)*1000),0,0)},
f3K(d,e){var w,v=B.dC.aa(0,B.k.K(e,0,1))
switch(B.m.a3(d,4)){case 0:w=D.aCA
break
case 1:w=D.aCI
break
case 2:w=D.aCC
break
default:w=D.aCu
break}return A.ehN(w,new A.ez(-w.a,-w.b),v)},
edU(d){var w
switch(C.xR(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
f6q(d,e){var w,v,u,t=A.eu(e+"T12:00:00")
if(t==null)t=new A.aF(Date.now(),0,!1)
w=A.ar(x.N)
for(v=13;v>=0;--v){u=t.fu(0-864e8*v)
w.E(0,""+A.d9(u)+"-"+B.b.aV(B.m.q(A.d5(u)),2,"0")+"-"+B.b.aV(B.m.q(A.dK(u)),2,"0"))}w.v(0,new A.X(d,new C.e_4(e),A.M(d).i("X<1>")))
w=A.I(w,w.$ti.c)
B.c.bi(w,new C.e_5())
return w},
fev(d,e){var w=d==="todos"?B.vB:A.a([d],x.T),v=A.a5(w).i("X<1>")
v=A.I(new A.X(w,new C.e61(e),v),v.i("N.E"))
return v},
xR(d){var w
switch(d==null?null:B.b.p(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vX(d){var w
switch(C.xR(d)){case"noticias":w=B.xT
break
case"concursos":w=B.bh
break
default:w=B.eb
break}return w},
eeT(d){var w
switch(C.xR(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
ezf(d,e){var w
switch(C.xR(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
fdq(d){var w
switch(C.xR(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b7t(d){var w
switch(C.xR(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
f51(d,e,f){var w=A.a5(d)
w=A.eV(new A.eU(new A.X(d,new C.dY8(),w.i("X<1>")),new C.dY9(),w.i("eU<1,c>")))
if(w==null)if(B.b.R(e,"http"))w=e
else w=C.xR(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jA(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
et8(d,e){var w,v=B.b.p(A.a4(d,"#",""))
if(v.length===6){w=A.be("FF"+v,16)
if(w!=null)return A.dB(w)}return e},
f04(d){var w,v,u
if(!B.b.R(d,"http"))return null
w=A.jX(d)
v=w==null?null:B.b.cF(w.gl5(w),A.V("^www\\.",!0,!1,!1,!1),"")
u=B.c.gM((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.az(u,1)},
etG(d){var w=A.eu(d+"T12:00:00")
if(w==null)return d
return D.agx[A.qm(w)-1]+", "+B.b.aV(B.m.q(A.dK(w)),2,"0")+" de "+A_.FO[A.d5(w)-1]},
b5Z(){var w=new A.aF(Date.now(),0,!1).de().fu(-108e8)
return""+A.d9(w)+"-"+B.b.aV(B.m.q(A.d5(w)),2,"0")+"-"+B.b.aV(B.m.q(A.dK(w)),2,"0")},
eqs(d,e){var w,v,u,t=C.jA(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.xR(C.jA(d.h(0,"tipo")).length===0?e:C.jA(d.h(0,"tipo"))),q=C.jA(d.h(0,"data_ref")),p=C.jA(d.h(0,"titulo")),o=C.jA(d.h(0,"subtitulo")),n=C.jA(d.h(0,"status")).length===0?"pronto":C.jA(d.h(0,"status")),m=A.c8(d.h(0,"duracao_s"))
m=m==null?null:B.k.ab(m)
if(m==null)m=0
w=t.length===0?"":A.ll(t)
v=C.jA(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fs(u,x.f)
u=A.eN(u,new C.c5d(),u.$ti.i("N.E"),x.y)
u=A.I(u,A.M(u).i("N.E"))
return new C.ni(s,q,p,o,n,m,w,u,r,v,!1)},
eqy(d){var w,v,u="autor_nome"
C.jA(d.h(0,"id"))
w=C.jA(d.h(0,u)).length===0?"Usu\xe1rio":C.jA(d.h(0,u))
v=C.jA(d.h(0,"texto"))
C.jA(d.h(0,"created_at"))
return new C.Tl(w,v)},
e_4:function e_4(d){this.a=d},
e_5:function e_5(){},
e61:function e61(d){this.a=d},
dY8:function dY8(){},
dY9:function dY9(){},
og:function og(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ni:function ni(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
c5d:function c5d(){},
c5e:function c5e(){},
Tl:function Tl(d,e){this.b=d
this.c=e},
zs:function zs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apK:function apK(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
d4o:function d4o(d){this.a=d},
d4p:function d4p(){},
d4e:function d4e(d){this.a=d},
d4d:function d4d(d,e){this.a=d
this.b=e},
d4f:function d4f(d){this.a=d},
d4g:function d4g(d,e){this.a=d
this.b=e},
d4c:function d4c(){},
d4h:function d4h(d){this.a=d},
d4i:function d4i(){},
d4j:function d4j(){},
d4k:function d4k(){},
d4l:function d4l(d,e){this.a=d
this.b=e},
d4m:function d4m(d,e){this.a=d
this.b=e},
d4n:function d4n(d){this.a=d},
d49:function d49(){},
d4a:function d4a(){},
d4b:function d4b(){},
d3P:function d3P(d,e){this.a=d
this.b=e},
d3S:function d3S(d,e,f){this.a=d
this.b=e
this.c=f},
d3T:function d3T(d){this.a=d},
d3R:function d3R(d){this.a=d},
d3U:function d3U(d){this.a=d},
d3Q:function d3Q(d,e){this.a=d
this.b=e},
d45:function d45(){},
d46:function d46(d){this.a=d},
d48:function d48(d,e){this.a=d
this.b=e},
d47:function d47(d,e){this.a=d
this.b=e},
d3V:function d3V(){},
d3W:function d3W(){},
d3X:function d3X(){},
d3Z:function d3Z(d,e){this.a=d
this.b=e},
d3Y:function d3Y(d){this.a=d},
d41:function d41(){},
d42:function d42(){},
d44:function d44(){},
d43:function d43(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d40:function d40(d,e){this.a=d
this.b=e},
d4_:function d4_(d,e){this.a=d
this.b=e},
d4r:function d4r(d){this.a=d},
d4q:function d4q(){},
amZ:function amZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
an_:function an_(d,e,f,g,h,i,j,k){var _=this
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
cHk:function cHk(d,e){this.a=d
this.b=e},
cHj:function cHj(){},
cHA:function cHA(d){this.a=d},
cHz:function cHz(d){this.a=d},
cHm:function cHm(d){this.a=d},
cHn:function cHn(d){this.a=d},
cHl:function cHl(d){this.a=d},
cH5:function cH5(d){this.a=d},
cH4:function cH4(d){this.a=d},
cHo:function cHo(d,e){this.a=d
this.b=e},
cH9:function cH9(d){this.a=d},
cHg:function cHg(d){this.a=d},
cHh:function cHh(d){this.a=d},
cHi:function cHi(d,e,f){this.a=d
this.b=e
this.c=f},
cH6:function cH6(d,e){this.a=d
this.b=e},
cH7:function cH7(d,e){this.a=d
this.b=e},
cH8:function cH8(d,e){this.a=d
this.b=e},
cH3:function cH3(d){this.a=d},
cH2:function cH2(d){this.a=d},
cH1:function cH1(d){this.a=d},
cHb:function cHb(){},
cHc:function cHc(){},
cHd:function cHd(d,e){this.a=d
this.b=e},
cHf:function cHf(){},
cHe:function cHe(){},
cHa:function cHa(){},
cHp:function cHp(d){this.a=d},
cHq:function cHq(){},
cHr:function cHr(){},
cHs:function cHs(){},
cHt:function cHt(d){this.a=d},
cHu:function cHu(d){this.a=d},
cHv:function cHv(d){this.a=d},
cHw:function cHw(d){this.a=d},
cHx:function cHx(d,e){this.a=d
this.b=e},
cHy:function cHy(d,e,f){this.a=d
this.b=e
this.c=f},
a22:function a22(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Uy:function Uy(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aoU:function aoU(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cOZ:function cOZ(d){this.a=d},
cP_:function cP_(d,e){this.a=d
this.b=e},
cOY:function cOY(){},
cP0:function cP0(d){this.a=d},
cP1:function cP1(d){this.a=d},
cP2:function cP2(d,e){this.a=d
this.b=e},
cP3:function cP3(d){this.a=d},
cP4:function cP4(d){this.a=d},
cP6:function cP6(){},
cP5:function cP5(d){this.a=d},
cP7:function cP7(d){this.a=d},
ats:function ats(){},
b55:function b55(){},
ayb:function ayb(d,e){this.a=d
this.b=e},
aGU:function aGU(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.z=h
_.as=i
_.a=j},
Oy:function Oy(d,e){this.a=d
this.b=e},
a7P:function a7P(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aj_:function aj_(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8z:function c8z(){},
c8y:function c8y(d){this.a=d},
c8M:function c8M(d){this.a=d},
c8L:function c8L(d,e){this.a=d
this.b=e},
c8K:function c8K(d,e){this.a=d
this.b=e},
c8I:function c8I(){},
c8H:function c8H(){},
c8G:function c8G(){},
c8J:function c8J(d,e,f){this.a=d
this.b=e
this.c=f},
c8D:function c8D(d,e){this.a=d
this.b=e},
c8A:function c8A(d){this.a=d},
c8F:function c8F(d,e){this.a=d
this.b=e},
c8E:function c8E(d){this.a=d},
c8C:function c8C(d,e){this.a=d
this.b=e},
c8B:function c8B(d,e,f){this.a=d
this.b=e
this.c=f},
aZT:function aZT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNh:function cNh(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,A2,K,A3,F,A4,A5,A6,A7,L,A8,A9,E,Aa,Ab,Ac,Ad,G,Ae,M,Af,Ag,Ah,N,Ai,Aj,Ak,Al,Am,An,Ao,Ap,O
J=c[1]
A=c[0]
B=c[2]
P=c[312]
Q=c[477]
R=c[891]
S=c[429]
T=c[440]
U=c[673]
V=c[508]
W=c[592]
H=c[315]
X=c[468]
Y=c[252]
Z=c[595]
I=c[310]
C=a.updateHolder(c[92],C)
D=c[1060]
A_=c[775]
A0=c[1047]
A1=c[297]
A2=c[498]
K=c[445]
A3=c[817]
F=c[307]
A4=c[610]
A5=c[577]
A6=c[644]
A7=c[655]
L=c[476]
A8=c[943]
A9=c[463]
E=c[929]
Aa=c[353]
Ab=c[414]
Ac=c[415]
Ad=c[603]
G=c[1051]
Ae=c[512]
M=c[515]
Af=c[548]
Ag=c[794]
Ah=c[585]
N=c[883]
Ai=c[852]
Aj=c[936]
Ak=c[621]
Al=c[137]
Am=c[168]
An=c[554]
Ao=c[620]
Ap=c[645]
O=c[467]
C.rz.prototype={
aJ(){var w,v=this,u=v.d
u=A.I(u,A.M(u).c)
B.c.er(u)
w=v.f
w=w==null?null:w.de().ck()
return A.a7(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aXw(d){var w,v,u,t,s,r=this,q=A.cs(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dV(2000,1,1,0,0,0)
t=r.f
s=u.hQ(t==null?A.dV(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.edO(q,w)
return new C.rz(r.a,s.b,w,q,u,s.f)}}
C.og.prototype={
aJ(){var w,v=this,u=x.N,t=A.J(u,x.z)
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
if(w.length!==0||v.Q.length!==0)t.n(0,"imagem_credito",A.a7(["autor",w,"licenca",v.Q],u,u))
return t},
gaq(){return this.d}}
C.ni.prototype={
aJ(){var w=this,v=w.w,u=A.a5(v).i("ab<1,S<c,@>>")
v=A.I(new A.ab(v,new C.c5e(),u),u.i("at.E"))
return A.a7(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gdA(){return this.f}}
C.Tl.prototype={}
C.zs.prototype={
J(){return new C.apK(A.a([],x.K),A.J(x.N,x.k))}}
C.apK.prototype={
ghH(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.xR(w)}return v},
gaCs(){var w=this.e
return w===$?this.e=C.b5Z():w},
gbVb(){switch(this.ghH()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaHm(){var w=J.c_(this.f,new C.d4o(this))
w=A.I(w,w.$ti.i("N.E"))
B.c.bi(w,new C.d4p())
return w},
a2(){this.a7()
$.aM.dG$.push(this)
this.y9()},
m(){$.aM.ki(this)
this.a_()},
ov(d){if(d===B.fo)this.y9()},
pe(d){return this.bmy(d)},
y9(){return this.pe(!1)},
bmy(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$pe=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:C.VE().b1(new C.d4e(r),x.H)
if(r.c!=null&&J.bA(r.f))r.l(new C.d4f(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bi(),$async$pe)
case 7:p=a7
o=A.bh(J.t(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.d4g(r,o))
r.axi()}e=A.n(q)
n=A.el(J.t(p.a,e+"_em"))
if(!a5&&J.bT(r.f)&&n!=null&&new A.aF(Date.now(),0,!1).c6(new A.aF(A.hZ(n,0),0,!1)).a<18e8){if(r.c!=null)r.l(new C.d4h(r))
w=1
break}t=2
w=6
break
case 4:t=3
a3=s.pop()
m=A.a2(a3)
l=A.ak(a3)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b3().b
e===$&&A.e()
w=12
return A.b(e.a1("boletins_juridicos").ar(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").h9("status",["pronto","sem_leis"]).bh(0,"data_ref",!1).c0(90).aw(0,B.bc),$async$pe)
case 12:k=a7
e=J.fs(k,x.f)
e=A.eN(e,new C.d4i(),e.$ti.i("N.E"),x.I)
a0=A.M(e).i("X<N.E>")
a1=A.I(new A.X(e,new C.d4j(),a0),a0.i("N.E"))
j=a1
w=13
return A.b(A.bi(),$async$pe)
case 13:i=a7
w=J.al(j)!==0?14:16
break
case 14:e=j
a0=A.a5(e).i("ab<1,S<c,@>>")
e=A.I(new A.ab(e,new C.d4k(),a0),a0.i("at.E"))
w=17
return A.b(i.aN("String",q,B.R.bn(e,null)),$async$pe)
case 17:w=18
return A.b(i.aN("Int",A.n(q)+"_em",Date.now()),$async$pe)
case 18:w=15
break
case 16:w=19
return A.b(J.ln(i,q),$async$pe)
case 19:case 15:if(r.c!=null){r.l(new C.d4l(r,j))
r.axi()}t=2
w=11
break
case 9:t=8
a4=s.pop()
h=A.a2(a4)
g=A.ak(a4)
a2=J.a0(h)
w=B.b.k(a2,"PGRST205")||B.b.k(a2,"Could not find the table")||B.b.k(a2,"42P01")?20:21
break
case 20:w=22
return A.b(r.a0b("noticias"),$async$pe)
case 22:f=a7
if(r.c!=null)r.l(new C.d4m(r,f))
w=1
break
case 21:if(r.c!=null)r.l(new C.d4n(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pe,v)},
a0b(d){return this.bmY(d)},
bmY(a4){var w=0,v=A.m(x.Y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a0b=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.b5Z()
if(a4==="concursos"){u=D.QQ
w=1
break}if(a4==="juridico"){u=A.a([new C.ni("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.etG(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cBl,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b3().b
j===$&&A.e()
w=7
return A.b(j.a1("noticias_juridicas").ar(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").oL("titulo","is",null).bh(0,"data_publicacao",!1).c0(10).aw(0,B.bc),$async$a0b)
case 7:r=a6
j=J.fs(r,x.f)
j=A.eN(j,new C.d49(),j.$ti.i("N.E"),x.P)
i=A.M(j).i("X<N.E>")
h=A.I(new A.X(j,new C.d4a(),i),i.i("N.E"))
q=h
if(J.al(q)===0){u=D.QQ
w=1
break}p=A.a([new C.og("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.al(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.L)(j),++g){o=j[g]
f=J.t(o,"titulo")
f=f==null?null:B.b.p(J.a0(f))
if(f==null)f=""
e=J.t(o,"resumo")
e=e==null?null:B.b.p(J.a0(e))
if((e==null?"":e).length===0){e=J.t(o,"titulo")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""}else{e=J.t(o,"resumo")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""}d=J.t(o,"imagem_url")
d=d==null?null:B.b.p(J.a0(d))
if(B.b.R(d==null?"":d,"http")){d=J.t(o,"imagem_url")
d=d==null?null:B.b.p(J.a0(d))
if(d==null)d=""}else d=y.h
a0=J.t(o,"link")
a0=a0==null?null:B.b.p(J.a0(a0))
if(a0==null)a0=""
J.b9(p,new C.og("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.b9(p,D.aI8)
n=p
m=B.k.a6(J.jN(n,0,new C.d4b()))
p=A.a([new C.ni("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.al(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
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
u=D.QQ
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a0b,v)},
axi(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.af(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aM.p1$.push(new C.d3P(u,v))
return}}},
azv(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ad(w,B.al,x.w).w.ax
w=t.c
w.toString
w=A.ag(w,!1)
u=f&&!v?Z.fO:B.cR
w.al(A.bBb(null,!0,!0,new C.d3S(t,d,e),B.f1,null,u,new C.d3T(v),x.H)).b1(new C.d3U(t),x.a)},
bjO(d){return this.azv(d,null,!1)},
bkG(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.Dk(a0),e=a1?0:A.ad(a0,B.bz,x.w).w.r.b,d=C.edU(j.ghH()==="todos"?h:j.ghH())
switch(j.ghH()==="todos"?h:j.ghH()){case"noticias":w=Aa.jn
break
case"concursos":w=Af.qI
break
default:w=B.bk
break}v=A.aI(C.vX(j.ghH()==="todos"?h:j.ghH()),B.D,0.72)
v.toString
u=C.vX(j.ghH()==="todos"?h:j.ghH())
t=A.aI(C.vX(j.ghH()==="todos"?h:j.ghH()),B.D,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cM(0,new A.qG(A.e1(d,B.aE,i,i,i,i,new C.d45(),!1,B.b4,B.b2,!0,i,D.feS,i,i,i),B.aE,!0,i),i,0,0,0)
u=A.cM(0,new A.cd(new A.u(i,i,i,i,i,new A.b1(B.a2,B.aE,B.P,A.a([B.D.j(0.62),B.D.j(0.25),B.K],s),B.dM,i),B.l),B.ax,i,i),i,0,0,0)
r=C.vX(j.ghH()==="todos"?h:j.ghH()).j(0.18)
q=C.vX(j.ghH()==="todos"?h:j.ghH()).j(0.4)
p=A.aI(C.vX(j.ghH()==="todos"?h:j.ghH()),B.D,0.88)
p.toString
s=A.ba(0,new A.cd(new A.u(i,i,i,i,i,new A.b1(B.aR,B.aU,B.P,A.a([B.K,r,q,p],s),B.za,i),B.l),B.ax,i,D.fmW),f*0.52,i,0,0,i,i)
p=A.cM(0,A.Im(90,!0,!1,w,i,!0,!0),i,0,0,0)
r=A.ba(0,new A.BX(C.vX(j.ghH()==="todos"?h:j.ghH()),w,!0,D.flY),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ae(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghH()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ae(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bF,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ai,A.d(j.gbVb(),i,2,i,i,i,A.ae(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bF,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghH()!=="todos"){o=B.D.j(0.35)
l=A.r(999)
k=A.ai(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.w(i,A.G(A.a([A.an(B.kM,w,i,i,i,13),Ac.jQ,new A.bU(1,B.ar,A.d("Todo dia \xe0s "+C.b7t(j.ghH())+", hor\xe1rio de Bras\xedlia",i,1,B.y,i,i,B.ok,i,i,i),i)],m),B.i,i,B.d,B.F,0,i),B.h,i,i,new A.u(o,i,k,l,i,i,B.l),i,i,D.fnZ,i,Ab.kI,i,i,i)],m))}return A.dU(B.fp,A.w(i,new A.aL(B.Q,i,B.bL,B.u,A.a([t,u,s,p,r,new A.B(new A.P(a2,e+16,a2,24),A.x(A.a([new A.dN(new C.d46(a0),"Voltar",i),B.bJ,new A.b7(new A.aE(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.j),i)],m),B.n,i,B.d,B.e,0,B.j),i)],m),i),B.h,i,i,new A.u(i,i,i,i,i,new A.b1(B.a2,B.aE,B.P,v,B.zo,i),B.l),i,f,i,i,i,i,i,i),B.a1,i)},
bkL(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.r(999),j=A.ai(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cM1[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.xR(r)}if(s===t)r=t==="todos"?D.aYf:C.vX(t)
else r=B.K
q=new A.ao(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.xR(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a6
p=A.an(u.c,p,l,l,l,16)
n=o===t?B.f:B.a6
h.push(new A.aR(1,B.O,A.ce(l,A.i6(l,A.G(A.a([p,B.aY,new A.bU(1,B.ar,A.d(u.b,l,1,B.y,l,l,new A.v(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),B.i,l,B.ap,B.e,0,l),B.h,l,B.ad,new A.u(r,l,l,new A.aC(q,q,q,q),l,l,B.l),B.fd,l,l,l,l,V.N7,l,l),B.E,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d48(m,u),l,l,l,l,l,l,l,l,l,l,l,!1,B.at),l))}return A.w(l,A.G(h,B.i,l,B.d,B.e,0,l),B.h,l,l,new A.u(B.x,l,j,k,l,l,B.l),l,l,l,l,B.f2,l,l,l)},
bkf(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.x.j(0.65)
v=A.r(18)
u=A.ai(B.f.j(0.12),1)
t=A.w(d,D.byz,B.h,d,d,new A.u(B.f.j(0.06),d,d,A.r(12),d,d,B.l),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.etG(q).toUpperCase(),d,d,d,d,d,D.e8h,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vX(p).j(0.22)
n=A.r(999)
r.push(A.w(d,A.d("Leis \xe0s "+C.b7t(p),d,d,d,d,d,G.Jr,d,d,d),B.h,d,d,new A.u(o,d,d,n,d,d,B.l),d,d,new A.z(a0+q,x.O),d,E.yv,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.y,d,d,D.e3K,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.y,d,d,D.e8p,d,d,d)],s))
return A.w(d,A.G(A.a([t,B.cd,A.a1(A.x(r,B.n,d,B.d,B.e,0,B.j),1)],s),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.u(w,d,u,v,d,d,B.l),d,d,d,B.ch,B.b9,d,d,d)}w=a1.x
m=C.vX(w)
v=a1.a
l=J.t(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gbA(u)}else u=j
j=u}u=a1.w
t=A.a5(u)
s=t.i("X<1>")
i=new A.X(u,new C.d3V(),s).gD(0)
h=C.f51(u,a1.r,w)
t=A.eV(new A.eU(new A.X(u,new C.d3W(),s),new C.d3X(),t.i("eU<1,c>")))
g=C.et8(t==null?"":t,m)
t=A.r(18)
s=A.ai(B.f.j(0.08),1)
r=x.p
q=A.dU(A.r(12),new A.aa(84,72,new A.aL(B.Q,d,B.bL,B.u,A.a([A.i_(h,B.v,276,new C.d3Y(a1),B.b2,!1,d,d,d,d,d,B.cl,d),new A.cd(new A.u(d,d,d,d,d,new A.b1(B.aN,B.b5,B.P,A.a([g.j(0.35),B.K],x.W),d,d),B.l),B.ax,d,d)],r),d),d),B.a1,d)
p=A.d(C.eeT(w).toUpperCase(),d,d,d,d,d,A.ae(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.V,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.r(999)
o=A.a([p,A.w(d,A.d("\xe0s "+C.b7t(w),d,d,d,d,d,G.Jr,d,d,d),B.h,d,d,new A.u(f,d,d,e,d,d,B.l),d,d,new A.z(a0+o,n),d,E.yv,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.w(d,D.dQ6,B.h,d,d,new A.u(Ae.qz,d,d,A.r(999),d,d,B.l),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yv,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.r(999)
o.push(A.w(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,G.Jr,d,d,d),B.h,d,d,new A.u(p,d,d,f,d,d,B.l),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yv,d,d,d))}v=A.a([A.cG(B.aG,o,B.fk,d,4,6),B.aP,A.d(a1.c,d,2,B.y,d,d,Ah.J4,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cu,A.d(p,d,2,B.y,d,d,N.UK,d,d,d)],r))
v.push(B.ai)
v.push(A.G(A.a([D.bzL,B.bG,new A.bU(1,B.ar,A.d(""+B.k.eu(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.ezf(w,i),d,1,B.y,d,d,Ai.mZ,d,d,d),d)],r),B.i,d,B.d,B.e,0,d))
return A.ce(d,A.w(d,A.G(A.a([q,B.cd,A.a1(A.x(v,B.n,d,B.d,B.e,0,B.j),1),B.N,A.w(d,B.a5l,B.h,d,d,new A.u(m,d,d,d,d,d,B.ac),d,44,d,d,d,d,d,44)],r),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.u(B.x,d,s,t,d,d,B.l),d,d,d,B.ch,B.b9,d,d,d),B.E,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.d3Z(this,a1),d,d,d,d,d,d,d,d,d,d,d,!1,B.at)},
bkm(){var w=null,v=C.b5Z(),u=J.c_(this.f,new C.d41()),t=u.$ti.i("eU<1,c>"),s=A.cs(new A.eU(u,new C.d42(),t),t.i("N.E")),r=C.f6q(s,v)
return new A.aa(w,76,H.h_(!0,w,w,new C.d43(this,r,v,s),r.length,w,w,w,w,B.a9,new C.d44(),!1),D.fig)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ad(a3,B.Y,x.w).w.a.a>=1024,d=e?56:24,a0=h.bkG(a3,e,d),a1=x.p,a2=A.a([h.bkm(),B.a8,h.bkL(),B.bx],a1)
if(h.y){w=B.aq.j(0.12)
v=A.r(14)
u=A.ai(B.aq.j(0.35),1)
a2.push(A.w(g,A.G(A.a([D.bz7,B.ag,A.a1(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.eg9,g,g,g),1)],a1),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.u(w,g,u,v,g,g,B.l),g,g,g,B.fP,Ao.pc,g,g,g))}if(h.w&&J.bA(h.f))for(t=0;t<3;++t){w=new A.ao(18,18)
a2.push(A.w(g,g,B.h,g,g,new A.u(B.f.j(0.06),g,g,new A.aC(w,w,w,w),g,g,B.l),g,104,g,B.ch,g,g,g,g))}else if(h.x&&J.bA(h.f))a2.push(Am.ek8(h.gbjR()))
else{w=A.a([],a1)
for(v=h.gaHm(),u=v.length,s=0;s<v.length;v.length===u||(0,A.L)(v),++s)w.push(h.bkf(v[s]))
for(v=h.gaHm(),v=new A.ab(v,new C.d4q(),A.a5(v).i("ab<1,c>")).dn(0),v=C.fev(h.ghH(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.L)(v),++s){q=v[s]
p=C.vX(q)
o=h.e
if(o===$)o=h.e=C.b5Z()
n=C.b5Z()
m=B.x.j(0.6)
l=new A.ao(18,18)
k=new A.av(p.j(0.45),1,B.B,-1)
j=A.an(B.kM,p,g,g,g,26)
i=A.d(C.eeT(q),g,g,g,g,g,Ak.wt,g,g,g)
w.push(A.w(g,A.G(A.a([j,B.U,new A.aR(1,B.O,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b7t(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b7t(q)+f,g,g,g,g,g,N.UK,g,g,g)],a1),B.n,g,B.d,B.e,0,B.j),g)],a1),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.u(m,g,new A.bs(k,k,k,k),new A.aC(l,l,l,l),g,g,B.l),g,g,new A.z("boletins-faltando-"+q,r),B.ch,B.b9,g,g,g))}B.c.v(a2,w)}return A.w(g,Al.en9(A.by(!0,g,A.a([a0,new A.B(new A.P(d,20,d,0),A.x(a2,B.n,g,B.d,B.e,0,B.j),g)],a1),g,g,An.yb,g,g,B.C,!1),new C.d4r(h)),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.amZ.prototype={
J(){var w=x.S
return new C.an_(A.pU(),A.pU(),A.pU(),A.ar(w),A.J(w,x.i),A.J(w,w),null,null)}}
C.an_.prototype={
gIJ(){var w,v=this,u=v.r
if(u===$){w=A.bJ(null,B.bc,null,1,null,v)
v.r!==$&&A.aX()
v.r=w
u=w}return u},
ga63(){var w,v=this,u=v.w
if(u===$){w=A.bJ(null,O.di,null,1,null,v)
v.w!==$&&A.aX()
v.w=w
u=w}return u},
gPa(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aNI(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gIJ().aR(0)
else{w=u.gIJ()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.e()
v=v<1}else v=!1
if(v)w.ca(0)}},
Tl(){return this.aNI(null)},
aj7(d,e){return A.cR(this.gIJ(),new C.cHk(this,e),d,null)},
aj6(d){return this.aj7(d,1)},
btl(d){if(this.z)return d
return A.fp(new C.cHj(),d,B.aw,B.nF,new A.z("boletim-entrada-cena-"+this.as,x.O),null,new A.aN(0,1,x.t),x.b)},
aj(){var w,v=this
v.b6()
w=v.c
w.toString
v.y=A.ne(w).a
w=v.c
w.toString
v.z=A.ad(w,B.al,x.w).w.ax
v.Tl()},
alk(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.edO(v,w)
C.a5l(new C.rz(A.n(t.a.c.a),t.as,w,A.cs(v,x.S),u,new A.aF(Date.now(),0,!1)))},
bPz(){return this.alk(!1)},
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
t.as=B.m.K(w,0,u===0?0:u-1)}w=t.d.ac
t.CW=new A.ec(w,w.$ti.i("ec<1>")).cZ(new C.cHA(t))
t.yK()
t.P5()
t.vG(!1)},
m(){var w,v,u=this,t=u.db
if(t!=null)t.V(0)
t=u.dx
if(t!=null)t.V(0)
t=u.CW
if(t!=null)t.V(0)
u.gIJ().m()
u.ga63().m()
t=u.d
t.aR(0)
w=u.e
w.aR(0)
v=u.f
v.aR(0)
t.m()
w.m()
v.m()
u.bay()},
yK(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yK=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.Nj("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yK)
case 6:w=7
return A.b(n.kp(B.GX),$async$yK)
case 7:s.ay=!0
w=8
return A.b(s.qX(),$async$yK)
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
return A.b(n.av_(A.ei2("assets/audio/swoosh.mp3",null,null)),$async$yK)
case 13:w=14
return A.b(n.hr(0.6),$async$yK)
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
return A.l($async$yK,v)},
qX(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qX=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gPa()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.12:0.18
t=4
m=r.e
w=7
return A.b(m.hr(q),$async$qX)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.ek(0),$async$qX)
case 11:w=9
break
case 10:w=12
return A.b(m.dm(0),$async$qX)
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
return A.l($async$qX,v)},
K_(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K_=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.h3(0,B.a_),$async$K_)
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
vG(d){return this.bDr(d)},
bDr(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vG=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.V(0)
q=r.gPa()
if(q==null){w=1
break}p=++r.cx
k=r.gPa()
h=r.gIJ()
j=k==null?null:k.x
h.e=C.f6M(j==null?0:j)
h.aR(0)
h.sB(0,r.z?1:0)
r.Tl()
if(d&&r.as>0&&q.a!=="intro"){r.K_()
h=r.dx
if(h!=null)h.V(0)
if(r.c!=null)r.l(new C.cHm(r))
r.ga63().kb(0,0)
r.dx=A.cx(O.di,new C.cHn(r))}r.qX()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.aR(0),$async$vG)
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
case 8:r.af3(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aR(0),$async$vG)
case 14:if(!J.E(p,r.cx)){w=1
break}w=15
return A.b(h.Nj(q.f),$async$vG)
case 15:if(!J.E(p,r.cx)){w=1
break}w=16
return A.b(h.h3(0,B.a_),$async$vG)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.ek(0),$async$vG)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a2(f)
l=A.ak(f)
h=r.c
if(h!=null){h.a0(x.q).f.aQ(D.dZ_)
r.af3(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vG,v)},
af3(d){var w=this,v=w.db
if(v!=null)v.V(0)
if(!w.ax)return
v=d.x
w.db=A.cx(A.cL(0,0,0,0,v<3?8:B.k.a6(v)),new C.cH5(w))},
OK(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cHo(w,d))
w.bPz()
w.vG(!0)},
BP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$BP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gPa()
r.l(new C.cH9(r))
r.Tl()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.V(0)
t=6
w=9
return A.b(r.d.dm(0),$async$BP)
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
return A.b(r.qX(),$async$BP)
case 10:w=1
break
case 4:w=11
return A.b(r.qX(),$async$BP)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.af3(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.ek(0),$async$BP)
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
return A.l($async$BP,v)},
P5(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$P5=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.al(q)===0){w=1
break}t=4
b0=$.b3().b
b0===$&&A.e()
b0=b0.gaP().e.a
p=b0==null?null:b0.r
b0=p
r.dy=b0==null?null:b0.a
w=7
return A.b(A.ha(new C.cHg(q),null,1000),$async$P5)
case 7:o=b3
w=8
return A.b(A.ha(new C.cHh(q),null,1000),$async$P5)
case 8:n=b3
b0=x.S
m=A.J(b0,x.i)
for(a0=x.f,a1=J.fs(o,a0),a2=J.af(a1.a),a1=a1.$ti,a3=new A.hk(a2,a1.i("hk<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c8(J.t(l,"scene_index"))
a5=a4==null?null:B.k.ab(a4)
k=a5==null?0:a5
a6=J.t(m,k)
j=a6==null?D.SP:a6
if(r.dy!=null){a4=J.t(l,"user_id")
a4=a4==null?null:B.b.p(J.a0(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bC(m,k,new A.Ul(a4+1,a8))}h=A.J(b0,b0)
for(b0=J.fs(n,a0),a0=J.af(b0.a),b0=b0.$ti,a1=new A.hk(a0,b0.i("hk<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c8(J.t(g,"scene_index"))
k=a2==null?null:B.k.ab(a2)
f=k==null?0:k
a2=J.t(h,f)
if(a2==null)a2=0
J.bC(h,f,a2+1)}if(r.c!=null)r.l(new C.cHi(r,m,h))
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
return A.l($async$P5,v)},
Of(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Of=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.SP:k
i=r.a.c
if(i.z){r.l(new C.cH6(r,j))
w=1
break}if(r.dy==null){r.c.a0(x.q).f.aQ(D.dYm)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cH7(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b3().b
i===$&&A.e()
i=i.a1("boletim_likes").hw(0).a8("boletim_id",q).a8("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.a8("user_id",n),$async$Of)
case 10:w=8
break
case 9:i=$.b3().b
i===$&&A.e()
i=i.a1("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.eP(0,A.a7(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Of)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a2(h)
o=A.ak(h)
if(r.c!=null){r.l(new C.cH8(r,j))
r.c.a0(x.q).f.aQ(D.dYI)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Of,v)},
NS(d){return this.bej(d)},
bej(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NS=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.R(d,"http")){r.c.a0(x.q).f.aQ(D.dYT)
w=1
break}q=A.jX(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.jj(q,B.rp,null),$async$NS)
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
return A.l($async$NS,v)},
bjQ(){var w,v=this,u=null
if(v.a.c.z){v.c.a0(x.q).f.aQ(D.dYL)
return}w=v.c
w.toString
A.dL(B.x,u,new C.cH3(v),u,w,!0,!0,!0,S.dO,u,u,!1,!1,x.H)},
bkh(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.R(d,"http")?d:y.e
w=C.f04(a0.y)
v=C.xR(f.a.c.x)
u=C.vX(v)
t=f.a.c.w
s=new A.X(t,new C.cHb(),A.a5(t).i("X<1>")).gD(0)
r=B.c.c4(f.a.c.w,0,new C.cHc())
q=B.k.ag(r,60)
p=B.k.a6(B.k.a3(r,60))
o=q>0?""+q+"m "+B.b.aV(B.m.q(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.r(999)
t=A.w(e,A.d(C.eeT(v).toUpperCase(),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.V,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(u,e,e,t,e,e,B.l),e,e,e,e,A3.yi,e,e,e)
n=A.eu(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aF(Date.now(),0,!1)
m=B.b.aV(B.m.q(A.dK(n)),2,"0")
l=B.lA[A.d5(n)-1]
m=A.d(m+" de "+l+" de "+A.d9(n),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.r(999)
i=x.p
return A.aO(A.dp(A.x(A.a([B.aK,t,B.a8,m,B.z,new A.b7(D.aJj,l,e),B.aK,A.w(e,A.G(A.a([D.bvQ,B.aY,A.d(o+" \xb7 "+C.ezf(v,s),e,e,e,e,e,B.iB,e,e,e)],i),B.i,e,B.d,B.F,0,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.l),e,e,e,e,B.lo,e,e,e)],i),B.i,e,B.d,B.F,0,B.j),e,B.E,e,D.b93,e,e,!1,B.C),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.r(999)
t.push(A.w(e,A.d(k.toUpperCase(),e,e,e,e,e,D.e3N,e,e,e),B.h,e,e,new A.u(a1,e,e,j,e,e,B.l),e,e,e,e,B.fr,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.r(999)
B.c.v(t,A.a([B.N,A.ce(e,A.w(e,A.d("via "+w,e,e,e,e,e,D.e8c,e,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.l),e,e,e,e,B.fr,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cHd(f,a0),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],m))}B.c.v(l,A.a([A.G(t,B.i,e,B.d,B.e,0,e),B.a8],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.Z)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.F,0,B.j)
l=f.c
l.toString
l=A.ad(l,B.Y,x.w).w
t=a2?0.44:0.38
k=f.z?B.a_:B.nF
j=f.as
k=A.a([A.Cl(f.gaNH(),new A.fc(A.RE(f.aj6(A.i_(d,B.v,960,new C.cHe(),B.b2,!0,e,e,e,e,e,B.cl,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aw,B.hu,A.oQ(),new C.cHf(),e)),new A.cd(new A.u(e,e,e,e,e,new A.b1(B.aU,B.aR,B.P,A.a([B.D.j(0.42),B.K],x.W),e,e),B.l),B.ax,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aO(new A.b7(B.i8,new A.bM(B.a2,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.aa(1/0,l.a.b*t,new A.aL(B.Q,e,B.bL,B.u,k,e),D.fee),A.a1(A.dp(g,e,B.E,e,new A.P(j,18,i,24),e,e,!1,B.C),1)],m),B.as,e,B.d,B.e,0,B.j)},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.gPa(),d=e==null,a0=d?f:e.w,a1=C.et8(a0==null?"#3B82F6":a0,B.dg)
a0=A.ad(a2,B.Y,x.w).w
w=d?f:e.a
v=C.xR(g.a.c.x)
u=C.vX(v)
t=(d?f:e.a)==="intro"&&g.as===0
s=!d
r=s&&B.b.R(e.r,"http")?e.r:y.e
q=g.a.c.w.length
p=q===0?0:B.k.a6((g.as+1)/q*100)
o=g.fr.h(0,g.as)
if(o==null)o=D.SP
n=g.fx.h(0,g.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([g.aj6(A.e1(C.edU(v),B.aE,f,1280,f,f,new C.cHp(u),!1,B.b4,B.b2,!1,f,D.ffT,f,f,f)),new A.cd(new A.u(f,f,f,f,f,new A.b1(B.aR,B.aU,B.P,A.a([B.D.j(0.38),B.D.j(0.55),B.L],x.W),B.dM,f),B.l),B.ax,f,D.ffy)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(g.aj7(A.e1("assets/images/boletins/fundo-noticiario.webp",B.aE,f,1080,f,f,new C.cHq(),!1,B.b4,B.b2,!1,f,D.fo3,f,f,f),0.55))
else w.push(A.fj(g.aj7(A.i_(r,B.v,720,new C.cHr(),B.b2,!0,f,f,f,f,f,B.cl,f),0.55),f,0.28))
w.push(new A.cd(new A.u(f,f,f,f,f,new A.b1(B.aR,B.aU,B.P,A.a([a1.j(0.22),B.D.j(0.85),B.D.j(0.98)],x.W),B.dM,f),B.l),B.ax,f,f))
B.c.v(m,w)}else B.c.v(m,A.a([A.Cl(g.gaNH(),g.aj6(A.i_(r,B.v,1080,new C.cHs(),B.b2,!0,f,f,f,f,f,B.cl,f))),new A.cd(new A.u(f,f,f,f,f,new A.b1(B.aR,B.aU,B.P,A.a([a1.j(0.15),B.D.j(0.55),B.D.j(0.94)],x.W),W.rv,f),B.l),B.ax,f,f)],q))
a0=A.a([A.a1(d?D.aSh:g.btl(g.bkh(e,a1,a0.a.a>=1024)),1)],q)
if(s&&e.f.length===0){d=B.aq.j(0.2)
w=A.r(999)
a0.push(A.w(f,D.ejj,B.h,f,f,new A.u(d,f,A.ai(A4.lg.j(0.45),1),w,f,f,B.l),f,f,f,D.b7F,A6.Ng,f,f,f))}d=g.as>0
w=d?new C.cHt(g):f
w=A.bd(f,f,f,f,A.an(B.a3w,B.f.j(d?1:0.3),f,f,f,30),f,f,w,f,f,f,"Cena anterior",f)
d=A.ce(f,A.w(f,A.an(g.ax?B.nO:B.du,B.D,f,f,f,32),B.h,f,f,A8.BW,f,64,f,f,f,f,f,64),B.E,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,g.gbgn(),f,f,f,f,f,f,f,f,f,f,f,!1,B.at)
l=g.as<g.a.c.w.length-1
k=l?new C.cHu(g):f
d=A.a([A.G(A.a([w,L.tc,d,L.tc,A.bd(f,f,f,f,A.an(B.yN,B.f.j(l?1:0.3),f,f,f,30),f,f,k,f,f,f,"Pr\xf3xima cena",f)],q),B.i,f,B.ap,B.e,0,f),B.Z,A.d(""+(g.as+1)+" de "+g.a.c.w.length+" \xb7 "+p+"%",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,12,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q)
if(s&&e.z.length!==0){w=e.z
l=e.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(d,A.a([B.aa,A.d(w+l+" \xb7 Openverse",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q))}a0.push(new A.B(A7.NB,A.x(d,B.i,f,B.d,B.e,0,B.j),f))
m.push(A.ck(!0,A.x(a0,B.i,f,B.d,B.e,0,B.j),B.W,!1))
d=A.a([B.D.j(0.45),B.K],x.W)
a0=A.a([],q)
for(j=0;j<g.a.c.w.length;++j){w=g.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ao(999,999)
B.c.v(a0,A.a([new A.aR(1,B.O,A.w(f,f,B.h,f,f,new A.u(w,f,f,new A.aC(l,l,l,l),f,f,B.l),f,3.5,f,f,f,f,f,f),f),B.bG],q))}w=B.D.j(0.35)
a0.push(A.w(f,A.bd(f,f,f,f,K.ev,f,f,new C.cHv(a2),f,f,f,"Fechar boletim",f),B.h,f,f,new A.u(w,f,f,f,f,f,B.ac),f,f,f,f,f,f,f,f))
m.push(A.ba(f,new A.cd(new A.u(f,f,f,f,f,new A.b1(B.aR,B.aU,B.P,d,f,f),B.l),B.ax,A.ck(!1,new A.B(D.b75,A.G(a0,B.i,f,B.d,B.e,0,f),f),B.W,!0),D.flQ),f,f,0,0,0,f))
if(g.a.c.w.length>1){d=A.a([],x.X)
for(a0=g.a.c.w,w=a0.length,i=0;i<a0.length;a0.length===w||(0,A.L)(a0),++i){h=a0[i]
l=h.d
if(l.length===0)l=h.c
k=h.x
d.push(new C.ayb(l,k<=0?8:k))}a0=g.a.c.w.length
a0=a0<=1?0:g.as/(a0-1)
m.push(A.ba(108,new C.aGU(d,a0,new C.cHw(g),B.f,A9.eG,"Cenas do boletim",f),f,f,16,16,f,f))}if(s&&e.a!=="intro"){d=o.b
a0=d?B.dt:B.ck
d=d?B.cx:B.f
d=A.a([new C.a22(a0,d,""+o.a,g.gbgS(),f,f),B.a8,new C.a22(B.fS,B.f,""+n,g.gbjP(),f,f)],q)
if(e.a==="norma"&&B.b.R(e.y,"http"))B.c.v(d,A.a([B.a8,new C.a22(U.hy,B.D,"Ver",new C.cHx(g,e),B.f,f)],q))
m.push(A.ba(132,A.x(d,B.i,f,B.d,B.e,0,B.j),f,f,f,12,f,f))}if(g.Q)m.push(new A.dR(!0,A.cR(g.ga63(),new C.cHy(g,u,v),f,f),f))
return A.RE(new A.aL(B.Q,f,B.bL,B.u,m,f),D.ffH)}}
C.a22.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.ce(v,A.x(A.a([A.w(v,A.an(w.c,w.d,v,v,v,21),B.h,v,v,new A.u(u,v,v,v,v,v,B.ac),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,X.mW,v,v,v)],x.p),B.i,v,B.d,B.e,0,B.j),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,v,!1,B.at)}}
C.Uy.prototype={
J(){return new C.aoU(new A.cq(B.aZ,$.az()),A.a([],x.V))},
c0t(){return this.f.$0()}}
C.aoU.prototype={
a2(){this.a7()
this.y9()},
m(){var w=this.d
w.a4$=$.az()
w.X$=0
this.a_()},
y9(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$y9=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.ha(new C.cOZ(s),null,1000),$async$y9)
case 6:r=e
if(s.c!=null)s.l(new C.cP_(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c!=null)s.l(new C.cP0(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$y9,v)},
OJ(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$OJ=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.p(f.a.a)
if(J.al(e)===0||r.a.e==null){w=1
break}r.l(new C.cP1(r))
t=4
l=$.b3()
k=l.b
k===$&&A.e()
k=k.gaP().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.t(k,"full_name")}if(C.jA(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.t(k,"full_name")}j=C.jA(k)}else j="Usu\xe1rio"
p=j
l=l.b.a1("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.eP(0,A.a7(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).ar(0,"id,autor_nome,texto,created_at").Nr(0),$async$OJ)
case 7:o=a1
f.cn(0,B.bO)
r.a.c0t()
if(r.c!=null)r.l(new C.cP2(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a2(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cP3(r))
r.c.a0(x.q).f.aQ(D.dYA)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$OJ,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ad(d,B.fm,n).w
n=A.ad(d,B.Y,n).w
w=x.p
v=A.G(A.a([D.baO,A.bd(o,o,o,o,K.ev,o,o,new C.cP4(d),o,o,o,"Fechar",o)],w),B.i,o,B.d,B.e,0,o)
u=A.Ed(B.f.j(0.1),1,o)
if(p.f)t=D.aS_
else{t=p.e.length
t=t===0?D.aRU:H.h_(!0,o,o,new C.cP5(p),t,o,B.af,o,o,B.C,new C.cP6(),!1)}t=A.a1(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.a1(A.d2(o,B.t,!1,o,!0,B.u,o,A.d4(),p.d,o,o,o,o,o,2,A.er(o,new A.cf(4,A.r(999),B.A),o,Ap.jw,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bQ,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,r,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cP7(p),o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,B.bu,!0,B.ah,o,B.b0,o,o,o,o),1)
s=A.il(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.P(0,0,0,m.f.d),new A.aa(o,n.a.b*0.72,A.x(A.a([new A.B(D.b7a,v,o),u,t,A.ck(!0,new A.B(A0.a19,A.G(A.a([r,B.N,Y.yw(o,D.bwZ,o,p.a.e!=null&&!p.r?p.gbjS():o,s,"Enviar coment\xe1rio")],w),B.i,o,B.d,B.e,0,o),o),B.W,!1)],w),B.i,o,B.d,B.e,0,B.j),o),o)}}
C.ats.prototype={
aT(){this.bb()
this.c1()
this.h5()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfY())
w.bY$=null
w.a_()}}
C.b55.prototype={}
C.ayb.prototype={
gaq(){return this.a}}
C.aGU.prototype={
A(d){var w,v,u,t,s=this,r=A.a([],x.c)
for(w=s.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
r.push(new C.Oy(t.a,t.b))}return new C.a7P(r,B.k.K(s.d,0,1),s.e,null,8,22,3,s.y,s.z,null,s.as,null)}}
C.Oy.prototype={
gD(d){return this.b}}
C.a7P.prototype={
J(){return new C.aj_()},
ke(d){return this.e.$1(d)}}
C.aj_.prototype={
gaAO(){return Math.max(1e-9,B.c.c4(this.a.c,0,new C.c8z()))},
aAM(d){var w,v,u,t,s,r
for(w=A.h6(this.a.c,0,x.d),v=J.af(w.a),w=w.b,u=new A.fR(v,w),t=0;u.t();){s=u.c
s=s>=0?new A.W(w+s,v.gC(v)):A.ay(A.d7())
r=s.a
t+=s.b.b/this.gaAO()
if(d<t-1e-9)return r}return this.a.c.length-1},
aAN(d,e){var w=B.k.K(d/Math.max(1,e),0,1)
this.e=w
this.a.ke(w)},
aHJ(){var w=this
if(!w.d)return
w.l(new C.c8y(w))
w.a.toString},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aw(d).ax,i=l.aAM(l.a.d),h=new C.c8M(l),g=l.a.d,f=Math.min(1,g+0.05),e=Math.max(0,g-0.05)
g=j.k3
w=A.ae(k,k,g,k,k,k,k,k,k,k,k,15,k,k,B.V,k,1.25,!0,k,k,k,k,k,k,k,k).c2(l.a.Q)
v=l.a
u=v.r
t=v.w
s=v.as
v=h.$1(v.d)
r=h.$1(f)
h=h.$1(e)
q=l.d?1:0
p=P.im(d,Q.dR)
o=l.a
p=A.a1(new A.fc(A.d(o.c[i].a,new A.z(i,x.h),1,B.y,k,k,w,k,k,k),p,k,B.ad,B.ad,new C.c8G(),new C.c8H(),k),1)
o=B.k.a6(o.d*100)
n=j.rx
m=x.p
return A.b5(k,k,k,A.x(A.a([F.lA(new C.c8I(),A.G(A.a([p,B.U,A.d(""+o+"%",k,k,k,k,k,w.c4v(n==null?g:n,R.mB),k,k,k)],m),B.i,k,B.d,B.e,0,k),k,k,k,q),A.db(new C.c8J(l,u+t,j))],m),B.as,k,B.d,B.F,0,B.j),!1,k,k,h,k,!0,k,!1,k,k,k,k,k,k,k,k,k,r,k,k,s,k,k,k,k,k,k,k,k,k,k,k,new C.c8K(l,e),k,k,k,k,new C.c8L(l,f),k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,B.S,v)}}
C.aZT.prototype={
ah(b8,b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=b9.b,a7=a4.f,a8=a6/2+(a7+a4.r)/2,a9=b9.a,b0=a9*a4.d,b1=new C.cNh(a4,b0,b9),b2=$.as().r,b3=x.v,b4=A.a([],b3),b5=new A.bj(b2,B.a7,a5,a5,b4),b6=A.a([],b3),b7=new A.bj(b2,B.a7,a5,a5,b6)
for(b2=a4.b,w=A.h6(b2,0,x.d),v=J.af(w.a),w=w.b,u=new A.fR(v,w),a7/=2,t=a4.w/2,s=a4.c,r=x.Z,q=0;u.t();q=n){p=u.c
p=p>=0?new A.W(w+p,v.gC(v)):A.ay(A.d7())
o=p.a
n=q+p.b.b/s*a9
m=q+(o===0?0:t)
l=n-(o===b2.length-1?0:t)
p=l-m
if(p<0.5)continue
k=Math.min(a7,p/2)
j=$.as().r
i=A.a([],b3)
h=new A.bj(j,B.a7,a5,a5,i)
g=a8-k
i.push(new A.c6(m,g))
h.bE()
f=new A.aY(m,a8-b1.$1(m)+k)
i.push(f)
e=h.f
if(e!=null)f.bw(e)
h.bE()
f=m+k
e=new A.ee(m,a8-b1.$1(m),f,a8-b1.$1(m))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bE()
a0=Math.max(1,B.k.eu(p/4))
for(p-=2*k,a1=1;a1<a0;++a1){a2=f+p*a1/a0
e=new A.aY(a2,a8-b1.$1(a2))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bE()}p=l-k
e=new A.aY(p,a8-b1.$1(l))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bE()
e=new A.ee(l,a8-b1.$1(l),l,a8-b1.$1(l)+k)
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bE()
e=new A.aY(l,g)
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bE()
p=new A.ee(l,a8,p,a8)
i.push(p)
e=h.f
if(e!=null)p.bw(e)
h.bE()
p=new A.aY(f,a8)
i.push(p)
f=h.f
if(f!=null)p.bw(f)
h.bE()
p=new A.ee(m,a8,m,g)
i.push(p)
g=h.f
if(g!=null)p.bw(g)
h.bE()
p=new A.dk()
i.push(p)
g=h.f
if(g!=null)p.bw(g)
h.bE()
if(m<b0){p=h.b
g=h.c
f=A.iz(i,!0,r)
p=new A.W1(new A.bj(j,p,g,a5,f),B.G,a5)
b4.push(p)
g=b5.f
if(g!=null)p.bw(g)
b5.bE()}if(l>b0){p=h.b
g=h.c
i=A.iz(i,!0,r)
p=new A.W1(new A.bj(j,p,g,a5,i),B.G,a5)
b6.push(p)
j=b7.f
if(j!=null)p.bw(j)
b7.bE()}}$.as()
a7=A.aD()
a7.r=a4.y.gB(0)
b8.b0(b7,a7)
a7=b8.c
J.bF(a7.save())
a7.clipRect(A.hz(new A.ac(0,0,b0,a6)),$.lL()[1],!0)
a6=A.aD()
b2=a4.x
a6.r=b2.gB(b2)
b8.b0(b5,a6)
a7.restore()
a7=b1.$1(b0)
a9-=2.5
a3=A.d1(new A.ac(B.k.K(b0,2.5,a9)-2.5,a8-(a7+6)+3,B.k.K(b0,2.5,a9)+2.5,a8+3),A5.SM)
a9=a3.d8(2)
a7=A.aD()
a7.r=a4.z.gB(0)
b8.b8(a9,a7)
a7=A.aD()
a7.r=b2.gB(b2)
b8.b8(a3,a7)},
bl(d){return!0}}
var z=a.updateTypes(["C(og)","C(ni)","a3<~>()","c(og)","ni(S<@,@>)","O(O,og)","c(ni)","~()","p(rz,rz)","og(S<@,@>)","S<c,@>(og)","a3<~>({forcar:C})","p(ni,ni)","bv(S<c,rz>)","S<c,@>(ni)","~([C?])","Uy(A)","Tl(S<@,@>)","O(O,Oy)","na(A,O,h?)"])
C.dXf.prototype={
$1(d){return d>=0&&d<this.a},
$S:35}
C.bFk.prototype={
$1(d){A.c8(d)
return d==null?null:B.k.ab(d)},
$S:587}
C.dS7.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dV(2000,1,1,0,0,0)
w=d.f
return v.ad(0,w==null?A.dV(2000,1,1,0,0,0):w)},
$S:z+8}
C.e_4.prototype={
$1(d){return B.b.ad(d,this.a)<=0},
$S:1}
C.e_5.prototype={
$2(d,e){return B.b.ad(e,d)},
$S:60}
C.e61.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dY8.prototype={
$1(d){return d.a==="norma"&&B.b.R(d.r,"http")},
$S:z+0}
C.dY9.prototype={
$1(d){return d.r},
$S:z+3}
C.c5d.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cK(d,o,n),l=C.jA(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cK(j.a(m.h(0,r)),o,n):B.bK,h=C.jA(m.h(0,"audio_url")),g=C.jA(m.h(0,"imagem_url"))
o=C.jA(m.h(0,q)).length===0?"generico":C.jA(m.h(0,q))
n=C.jA(m.h(0,p)).length===0?C.jA(m.h(0,q)):C.jA(m.h(0,p))
j=C.jA(m.h(0,"titulo"))
w=C.jA(m.h(0,"texto"))
v=h.length===0?"":A.ll(h)
u=g.length===0?"":A.ll(g)
t=C.jA(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jA(m.h(0,"cor_hex"))
s=A.c8(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.og(k,o,n,j,w,v,u,t,s,C.jA(m.h(0,"url_fonte")),C.jA(i.h(0,"autor")),C.jA(i.h(0,"licenca")))},
$S:z+9}
C.c5e.prototype={
$1(d){return d.aJ()},
$S:z+10}
C.d4o.prototype={
$1(d){var w=this.a
if(d.b===w.gaCs())w=w.ghH()==="todos"||d.x===w.ghH()
else w=!1
return w},
$S:z+1}
C.d4p.prototype={
$2(d,e){return B.m.ad(B.c.cc(B.vB,d.x),B.c.cc(B.vB,e.x))},
$S:z+12}
C.d4e.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.d4d(w,d))},
$S:z+13}
C.d4d.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d4f.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.d4g.prototype={
$0(){var w=this.a,v=J.fs(x.j.a(B.R.bx(0,this.b,null)),x.f)
v=A.eN(v,new C.d4c(),v.$ti.i("N.E"),x.I)
v=A.I(v,A.M(v).i("N.E"))
w.f=v
w.w=!1},
$S:0}
C.d4c.prototype={
$1(d){return C.eqs(J.cK(d,x.N,x.z),"juridico")},
$S:z+4}
C.d4h.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d4i.prototype={
$1(d){return C.eqs(J.cK(d,x.N,x.z),"juridico")},
$S:z+4}
C.d4j.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+1}
C.d4k.prototype={
$1(d){return d.aJ()},
$S:z+14}
C.d4l.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.d4m.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.d4n.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bA(w.f)},
$S:0}
C.d49.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.d4a.prototype={
$1(d){return C.jA(J.t(d,"titulo")).length>10},
$S:19}
C.d4b.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.d3P.prototype={
$1(d){var w=this.a
if(w.c!=null)w.azv(this.b,w.a.e,!0)},
$S:4}
C.d3S.prototype={
$3(d,e,f){var w=null,v=this.b
return A.bB(w,B.L,new C.amZ(v,J.t(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1363}
C.d3T.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.ds(B.aw,e,t)
v=x.L
u=x.t
return new A.dI(w,!1,A.hj(A.lz(B.v,new A.aL(B.Q,t,B.bL,B.u,A.a([g,new A.dR(!0,A.cR(w,new C.d3R(w),t,t),t)],x.p),t),t,new A.aZ(w,new A.aN(0.94,1,u),u.i("aZ<br.T>"))),new A.aZ(w,new A.aN(D.dlq,B.G,v),v.i("aZ<br.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:204}
C.d3R.prototype={
$2(d,e){var w=null
return new A.cd(new A.u(w,w,w,w,w,new A.js(B.v,0.5,B.P,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.K],x.W),w,w),B.l),B.ax,w,D.ff3)},
$S:588}
C.d3U.prototype={
$1(d){var w=0,v=A.m(x.a),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.VE(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.d3Q(s,t))
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:219}
C.d3Q.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d45.prototype={
$3(d,e,f){return D.b35},
$S:115}
C.d46.prototype={
$0(){return I.oR(this.a,null)},
$S:0}
C.d48.prototype={
$0(){var w=this.a,v=this.b
if(w.ghH()===v.a)return
w.l(new C.d47(w,v))},
$S:0}
C.d47.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.d3V.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d3W.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d3X.prototype={
$1(d){return d.w},
$S:z+3}
C.d3Z.prototype={
$0(){return this.a.bjO(this.b)},
$S:0}
C.d3Y.prototype={
$3(d,e,f){var w=null
return A.e1(C.edU(this.a.x),B.v,w,276,w,w,w,!1,B.b4,B.b2,!1,w,w,w,w,w)},
$S:341}
C.d41.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+1}
C.d42.prototype={
$1(d){return d.b},
$S:z+6}
C.d44.prototype={
$2(d,e){return B.N},
$S:11}
C.d43.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.eu(o+"T12:00:00"),m=q.a,l=o===m.gaCs(),k=o===q.c
if(l)w=C.vX(m.ghH()==="todos"?"noticias":m.ghH())
else w=B.x
v=A.r(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ai(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.agx[A.qm(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ae(p,p,l?B.f:B.a6,p,p,p,p,p,p,p,p,10,p,p,B.V,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.dK(n),p,1,p,p,p,D.e2Y,p,p,p)
if(q.d.k(0,o))r=l?B.f:M.ky
else r=B.K
return A.ce(p,A.w(p,A.x(A.a([t,s,A.w(p,p,B.h,p,p,new A.u(r,p,p,p,p,p,B.ac),p,6,p,p,p,p,p,6)],x.p),B.i,p,B.ap,B.e,0,B.j),B.h,p,p,new A.u(w,p,u,v,p,p,B.l),p,p,p,p,Aj.Na,p,p,56),B.E,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d40(m,o),p,p,p,p,p,p,p,p,p,p,p,!1,B.at)},
$S:336}
C.d40.prototype={
$0(){var w=this.a
return w.l(new C.d4_(w,this.b))},
$S:0}
C.d4_.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d4r.prototype={
$0(){return this.a.pe(!0)},
$S:3}
C.d4q.prototype={
$1(d){return d.x},
$S:z+6}
C.cHk.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gIJ()
u=v.x
u===$&&A.e()
u=B.dC.aa(0,B.k.K(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.eQ(C.f3K(s.as,v.x),e,D.flr,1+(t-1)*this.b,null,null)},
$S:58}
C.cHj.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,(1-e)*18)),null,e)},
$S:90}
C.cHA.prototype={
$1(d){var w,v
if(d.b===B.mS){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.alk(!0)
v=w.as
if(v<w.a.c.w.length-1)w.OK(v+1)
else if(w.c!=null){w.l(new C.cHz(w))
w.Tl()
w.qX()}}},
$S:200}
C.cHz.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cHm.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cHn.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cHl(w))},
$S:0}
C.cHl.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cH5.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.alk(!0)
w=v.as+1
if(w<v.a.c.w.length)v.OK(w)
else{v.l(new C.cH4(v))
v.qX()}},
$S:0}
C.cH4.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cHo.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cH9.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cHg.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("boletim_likes").ar(0,"scene_index,user_id").a8("boletim_id",this.a).bh(0,"scene_index",!0).bh(0,"user_id",!0).cP(d,e)},
$S:29}
C.cHh.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("boletim_comentarios").ar(0,"id,scene_index").a8("boletim_id",this.a).bh(0,"scene_index",!0).bh(0,"id",!0).cP(d,e)},
$S:29}
C.cHi.prototype={
$0(){var w=this.a,v=w.fr
v.a9(0)
v.v(0,this.b)
w=w.fx
w.a9(0)
w.v(0,this.c)},
$S:0}
C.cH6.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Ul(u,!t))},
$S:0}
C.cH7.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Ul(u,!t))},
$S:0}
C.cH8.prototype={
$0(){var w=this.a,v=this.b
w.fr.n(0,w.as,v)
return v},
$S:0}
C.cH3.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Uy(A.n(v==null?"":v),w.as,w.dy,new C.cH2(w),null)},
$S:z+16}
C.cH2.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cH1(w))},
$S:0}
C.cH1.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.n(0,v,(w==null?0:w)+1)},
$S:0}
C.cHb.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cHc.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cHd.prototype={
$0(){return this.a.NS(this.b.y)},
$S:0}
C.cHf.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aL(B.Q,null,B.bL,B.u,w,null)},
$S:135}
C.cHe.prototype={
$3(d,e,f){var w=null
return A.i_(y.e,B.v,960,new C.cHa(),B.b2,!1,w,w,w,w,w,B.cl,w)},
$S:341}
C.cHa.prototype={
$3(d,e,f){var w=null
return A.w(w,w,B.h,D.Ze,w,w,w,w,w,w,w,w,w,w)},
$S:47}
C.cHp.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.D,0.35)
v.toString
return new A.cd(new A.u(w,w,w,w,w,new A.b1(B.aR,B.aU,B.P,A.a([v,B.L],x.W),w,w),B.l),B.ax,w,w)},
$S:115}
C.cHq.prototype={
$3(d,e,f){var w=null
return A.w(w,w,B.h,D.a_b,w,w,w,w,w,w,w,w,w,w)},
$S:47}
C.cHr.prototype={
$3(d,e,f){var w=null
return A.w(w,w,B.h,D.a_b,w,w,w,w,w,w,w,w,w,w)},
$S:47}
C.cHs.prototype={
$3(d,e,f){var w=null
return A.w(w,w,B.h,D.Ze,w,w,w,w,w,w,w,w,w,w)},
$S:47}
C.cHt.prototype={
$0(){var w=this.a
return w.OK(w.as-1)},
$S:0}
C.cHu.prototype={
$0(){var w=this.a
return w.OK(w.as+1)},
$S:0}
C.cHv.prototype={
$0(){return I.oR(this.a,null)},
$S:0}
C.cHw.prototype={
$1(d){var w=this.a
return w.OK(B.k.a6(d*(w.a.c.w.length-1)))},
$S:49}
C.cHx.prototype={
$0(){return this.a.NS(this.b.y)},
$S:0}
C.cHy.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga63().x
r===$&&A.e()
w=D.b2d.aa(0,r)
v=A.ad(d,B.Y,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.f0(new A.cd(new A.u(s,s,s,s,s,new A.b1(B.a2,B.aE,B.P,A.a([B.K,r,r,B.K],x.W),D.cEw,s),B.l),B.ax,s,s),new A.q((-1+2*w)*v.a.a,0))
r=B.k.K(u,0,1)
t=x.p
return new A.aL(B.Q,s,B.bL,B.u,A.a([v,A.aO(A.fj(A.eQ(B.v,A.x(A.a([A.d(C.fdq(this.c),s,s,s,s,s,A.ae(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.V,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.i,s,B.d,B.F,0,B.j),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:53}
C.cOZ.prototype={
$2(d,e){var w,v=$.b3().b
v===$&&A.e()
w=this.a
return v.a1("boletim_comentarios").ar(0,"id,autor_nome,texto,created_at").a8("boletim_id",w.a.c).a8("scene_index",w.a.d).bh(0,"created_at",!1).bh(0,"id",!1).cP(d,e)},
$S:29}
C.cP_.prototype={
$0(){var w=this.a,v=J.fs(this.b,x.f)
v=A.eN(v,new C.cOY(),v.$ti.i("N.E"),x.Q)
v=A.I(v,A.M(v).i("N.E"))
w.e=v
w.f=!1},
$S:0}
C.cOY.prototype={
$1(d){return C.eqy(J.cK(d,x.N,x.z))},
$S:z+17}
C.cP0.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cP1.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cP2.prototype={
$0(){var w=this.a
B.c.ew(w.e,0,C.eqy(J.cK(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cP3.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cP4.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cP6.prototype={
$2(d,e){return B.z},
$S:11}
C.cP5.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.G(A.a([A1.Iw(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,T.c3,w,w,w),w,w,w,18),B.ag,A.a1(A.x(A.a([A.d(u,w,w,w,w,w,B.iB,w,w,w),B.aP,A.d(v.c,w,w,w,w,w,D.e23,w,w,w)],t),B.n,w,B.d,B.e,0,B.j),1)],t),B.n,w,B.d,B.e,0,w)},
$S:1369}
C.cP7.prototype={
$1(d){return this.a.OJ()},
$S:2}
C.c8z.prototype={
$2(d,e){return d+e.b},
$S:z+18}
C.c8y.prototype={
$0(){return this.a.d=!1},
$S:0}
C.c8M.prototype={
$1(d){var w=this.a
return w.a.c[w.aAM(d)].a+", "+B.k.a6(d*100)+"%"},
$S:140}
C.c8L.prototype={
$0(){return this.a.a.ke(this.b)},
$S:0}
C.c8K.prototype={
$0(){return this.a.a.ke(this.b)},
$S:0}
C.c8I.prototype={
$3(d,e,f){return A.f0(f,new A.q(0,4*(1-e)))},
$C:"$3",
$R:3,
$S:51}
C.c8H.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aL(B.a2,null,B.X,B.u,w,null)},
$S:135}
C.c8G.prototype={
$2(d,e){var w=x.L
return new A.dI(e,!1,A.hj(d,new A.aZ(x.o.a(e),new A.aN(D.dlr,B.G,w),w.i("aZ<br.T>")),null,!0),null)},
$S:71}
C.c8J.prototype={
$2(d,e){var w=null,v=this.a,u=Math.max(44,this.b+12),t=v.d,s=t?1:0
t=t?$.HP():$.b8b()
return A.ce(B.bs,new A.aa(w,u,F.lA(new C.c8C(v,this.c),w,w,w,t,s),w),B.E,!1,w,w,w,v.gbFV(),new C.c8D(v,e),new C.c8E(v),w,new C.c8F(v,e),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
$S:217}
C.c8D.prototype={
$1(d){var w=this.a
w.l(new C.c8A(w))
w.aAN(d.b.a,this.b.b)},
$S:162}
C.c8A.prototype={
$0(){return this.a.d=!0},
$S:0}
C.c8F.prototype={
$1(d){return this.a.aAN(d.b.a,this.b.b)},
$S:31}
C.c8E.prototype={
$1(d){return this.a.aHJ()},
$S:38}
C.c8C.prototype={
$3(d,e,f){var w=this.a,v=w.a.d
return F.lA(new C.c8B(w,e,this.b),null,null,null,$.Dx(),v)},
$C:"$3",
$R:3,
$S:z+19}
C.c8B.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=r.a.c,p=r.gaAO(),o=B.k.K(e,0,1)
r=r.a
w=r.r
v=r.w
u=r.x
t=r.y
r=r.z
return A.cD(s,s,s,new C.aZT(q,p,o,this.b,w,v,u,t,r,this.c.k2,s),B.ay)},
$C:"$3",
$R:3,
$S:86}
C.cNh.prototype={
$1(d){var w=(d-this.b)/(this.c.a*0.11),v=this.a
return v.f+v.r*v.e*Math.exp(-w*w)},
$S:5};(function aliases(){var w=C.ats.prototype
w.bay=w.m})();(function installTearOffs(){var w=a.installInstanceTearOff,v=a._instance_0u
w(C.apK.prototype,"gbjR",0,0,null,["$1$forcar","$0"],["pe","y9"],11,0,0)
var u
w(u=C.an_.prototype,"gaNH",0,0,null,["$1","$0"],["aNI","Tl"],15,0,0)
v(u,"gbgn","BP",2)
v(u,"gbgS","Of",2)
v(u,"gbjP","bjQ",7)
v(C.aoU.prototype,"gbjS","OJ",2)
v(C.aj_.prototype,"gbFV","aHJ",7)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bD,[C.dXf,C.bFk,C.e_4,C.e61,C.dY8,C.dY9,C.c5d,C.c5e,C.d4o,C.d4e,C.d4c,C.d4i,C.d4j,C.d4k,C.d49,C.d4a,C.d3P,C.d3S,C.d3T,C.d3U,C.d45,C.d3V,C.d3W,C.d3X,C.d3Y,C.d41,C.d42,C.d4q,C.cHj,C.cHA,C.cH3,C.cHb,C.cHe,C.cHa,C.cHp,C.cHq,C.cHr,C.cHs,C.cHw,C.cOY,C.cP7,C.c8M,C.c8I,C.c8D,C.c8F,C.c8E,C.c8C,C.c8B,C.cNh])
u(A.T,[C.rz,C.og,C.ni,C.Tl,C.ayb,C.Oy])
u(A.cn,[C.dS7,C.e_5,C.d4p,C.d4b,C.d3R,C.d44,C.d43,C.cHk,C.cHg,C.cHh,C.cHc,C.cHf,C.cHy,C.cOZ,C.cP6,C.cP5,C.c8z,C.c8H,C.c8G,C.c8J])
u(A.R,[C.zs,C.amZ,C.Uy,C.a7P])
u(A.Z,[C.b55,C.ats,C.aoU,C.aj_])
t(C.apK,C.b55)
u(A.c3,[C.d4d,C.d4f,C.d4g,C.d4h,C.d4l,C.d4m,C.d4n,C.d3Q,C.d46,C.d48,C.d47,C.d3Z,C.d40,C.d4_,C.d4r,C.cHz,C.cHm,C.cHn,C.cHl,C.cH5,C.cH4,C.cHo,C.cH9,C.cHi,C.cH6,C.cH7,C.cH8,C.cH2,C.cH1,C.cHd,C.cHt,C.cHu,C.cHv,C.cHx,C.cP_,C.cP0,C.cP1,C.cP2,C.cP3,C.cP4,C.c8y,C.c8L,C.c8K,C.c8A])
t(C.an_,C.ats)
u(A.U,[C.a22,C.aGU])
t(C.aZT,A.bx)
w(C.ats,A.iO)
v(C.b55,A.ho)})()
A.bm(b.typeUniverse,JSON.parse('{"amZ":{"R":[],"h":[]},"Uy":{"R":[],"h":[]},"zs":{"R":[],"h":[]},"apK":{"Z":["zs"],"ho":[]},"an_":{"Z":["amZ"]},"a22":{"U":[],"h":[]},"aoU":{"Z":["Uy"]},"aGU":{"U":[],"h":[]},"a7P":{"R":[],"h":[]},"aj_":{"Z":["a7P"]},"aZT":{"bx":[],"aQ":[]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.D
return{o:w("cb<O>"),y:w("og"),d:w("Oy"),s:w("o<og>"),X:w("o<ayb>"),c:w("o<Oy>"),W:w("o<F>"),v:w("o<dJ>"),T:w("o<c>"),p:w("o<h>"),K:w("o<ni>"),V:w("o<Tl>"),Y:w("K<ni>"),j:w("K<@>"),m:w("S<c,rz>"),P:w("S<c,@>"),f:w("S<@,@>"),w:w("de"),a:w("bv"),C:w("T"),Z:w("dJ"),k:w("rz"),i:w("+count,mine(p,C)"),N:w("c"),L:w("aN<q>"),t:w("aN<O>"),O:w("z<c>"),h:w("z<p>"),_:w("ef<p>"),l:w("h"),I:w("ni"),Q:w("Tl"),q:w("fE"),b:w("O"),z:w("@"),S:w("p"),g:w("K<@>?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aCu=new A.ez(-0.35,0.25)
D.aCA=new A.ez(-0.35,-0.2)
D.aCC=new A.ez(0.35,0.25)
D.aCI=new A.ez(0.35,-0.2)
D.aI8=new C.og("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aJj=new A.aE(0,460,0,1/0)
D.era=new A.H("Seja o primeiro a comentar.",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRU=new A.cS(B.v,null,null,D.era,null)
D.eiB=new A.H("Carregando...",null,B.bQ,null,null,null,null,null,null,null,null)
D.aS_=new A.cS(B.v,null,null,D.eiB,null)
D.euB=new A.H("Este boletim ainda n\xe3o tem cenas.",null,B.bu,null,null,null,null,null,null,null,null)
D.aSh=new A.cS(B.v,null,null,D.euB,null)
D.Ze=new A.F(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.a_b=new A.F(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aYf=new A.F(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b2d=new A.hC(0.7,0,0.3,1)
D.aVm=new A.F(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cqU=w([B.fb,B.qE,D.aVm],x.W)
D.c4s=new A.b1(B.n5,B.h5,B.P,D.cqU,null,null)
D.aLL=new A.u(null,null,null,null,null,D.c4s,B.l)
D.b35=new A.cd(D.aLL,B.ax,null,null)
D.b75=new A.P(16,10,8,14)
D.b7a=new A.P(16,12,8,10)
D.b7F=new A.P(16,6,16,4)
D.b93=new A.P(24,72,24,16)
D.ehB=new A.H("Coment\xe1rios",null,A2.dZ,null,null,null,null,null,null,null,null)
D.baO=new A.aR(1,B.O,D.ehB,null)
D.bvQ=new A.a9(B.iP,15,B.f,null,null,null)
D.bsW=new A.ah(983367,"MaterialIcons",!0)
D.bwZ=new A.a9(D.bsW,18,B.f,null,null,null)
D.bs6=new A.ah(61974,"MaterialIcons",!1)
D.byz=new A.a9(D.bs6,28,B.a6,null,null,null)
D.bsR=new A.ah(63509,"MaterialIcons",!1)
D.bz7=new A.a9(D.bsR,18,B.bk,null,null,null)
D.bzL=new A.a9(B.iP,13.5,B.a6,null,null,null)
D.cBl=w([],x.s)
D.QQ=w([],x.K)
D.cEw=w([0,0.4,0.6,1],A.D("o<O>"))
D.dK_=new A.aK("todos","Todos",Ad.z0)
D.dM_=new A.aK("juridico","Leis",B.cb)
D.dKh=new A.aK("noticias","Not\xedcias",B.eh)
D.dJU=new A.aK("concursos","Concursos",B.co)
D.cM1=w([D.dK_,D.dM_,D.dKh,D.dJU],A.D("o<+(c,c,ah)>"))
D.agx=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.dlq=new A.q(0,0.07)
D.dlr=new A.q(0,0.45)
D.SP=new A.Ul(0,!1)
D.buY=new A.a9(B.dU,12,M.ky,null,null,null)
D.b_7=new A.F(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e9t=new A.v(!0,D.b_7,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eld=new A.H("Visto",null,D.e9t,null,null,null,null,null,null,null,null)
D.cX6=w([D.buY,Ag.avc,D.eld],x.p)
D.dQ6=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cX6,null)
D.eqr=new A.H("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dYm=new A.ey(D.eqr,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ejC=new A.H("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dYA=new A.ey(D.ejC,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.en_=new A.H("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dYI=new A.ey(D.en_,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.evq=new A.H("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dYL=new A.ey(D.evq,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.enJ=new A.H("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dYT=new A.ey(D.enJ,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.eho=new A.H("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dZ_=new A.ey(D.eho,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e23=new A.v(!0,B.f0,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2Y=new A.v(!0,B.f,null,null,null,null,19,B.ak,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3K=new A.v(!0,B.jj,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3N=new A.v(!0,B.f,null,null,null,null,10.5,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8c=new A.v(!0,B.f,null,null,null,null,10.5,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8h=new A.v(!0,B.a6,null,null,null,null,10.5,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8p=new A.v(!0,B.a6,null,null,null,null,12,null,B.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg9=new A.v(!0,B.c0,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aWa=new A.F(1,0.996078431372549,0.9529411764705882,0.7803921568627451,B.p)
D.eaC=new A.v(!0,D.aWa,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejj=new A.H("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.eaC,B.I,null,null,null,null,null,null,null)
D.fee=new A.z("boletim-cena-imagem-topo",x.O)
D.feS=new A.z("boletins-capa-hero",x.O)
D.ff3=new A.z("boletim-entrada-luz",x.O)
D.ffy=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.ffH=new A.z("boletim-player-tela-toda",x.O)
D.ffT=new A.z("boletim-abertura-capa-tipo",x.O)
D.fig=new A.z("boletins-faixa-datas",x.O)
D.flr=new A.z("boletim-ken-burns",x.O)
D.flQ=new A.z("boletim-progresso-sobre-imagem",x.O)
D.flY=new A.z("boletins-painel-onda",x.O)
D.fmW=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fnZ=new A.z("boletins-selo-horario",x.O)
D.fo3=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["fsLTNX2+cvedoa1KA5DICFV7OwM="]=a.current})($__dart_deferred_initializers__);