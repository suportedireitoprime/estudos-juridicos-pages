((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,Q,R,S,T,U,V,W,H,X,Y,Z,I,C={
ecX(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.X(d,new C.dWn(e),A.N(d).i("X<1>")).gD(0)/e>=0.9},
em6(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x._
v=A.ct(new A.ed(J.bI(r,new C.bFj(),x.u),w),w.i("M.E"))
w=A.c7(d.h(0,"total_cenas"))
u=w==null?null:B.k.ab(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c7(d.h(0,"cena_atual"))
w=w==null?null:B.k.ab(w)
if(w==null)w=0
t=J.E(d.h(0,"completo"),!0)||C.ecX(v,u)
s=d.h(0,"atualizado_em")
return new C.ru(r,w,u,v,t,A.em(A.n(s==null?"":s)))},
b6a(){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b6a=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bi(),$async$b6a)
case 3:l=k.bh(j.r(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.J(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cL(q.a(B.R.bw(0,l,null)),p,o)
s=A.J(p,x.k)
for(n=J.dr(t),n=n.gT(n);n.t();){r=n.gC(n)
J.bn(s,r.a,C.em6(J.cL(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.J(x.N,x.k)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$b6a,v)},
auG(d){var w=0,v=A.m(x.H),u,t,s,r,q,p
var $async$auG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bi(),$async$auG)
case 2:q=f
p=J.kA(J.hJ(d))
B.c.bg(p,new C.dRi())
u=A.J(x.N,x.P)
for(t=A.bV(p,0,A.cv(200,"count",x.S),A.a3(p).c),s=t.$ti,t=new A.b9(t,t.gD(0),s.i("b9<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.n(0,r.a,r.aJ())}w=3
return A.b(q.aN("String","boletins_progresso_v1",B.R.bo(u,null)),$async$auG)
case 3:return A.k(null,v)}})
return A.l($async$auG,v)},
VB(){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$VB=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b6a(),$async$VB)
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
return A.b(r.a1("boletim_progresso").av(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").a8("user_id",q.a).bi(0,"atualizado_em",!1).c4(200),$async$VB)
case 8:p=a7
for(g=J.fs(p,x.f),f=J.af(g.a),g=g.$ti,e=new A.hk(f,g.i("hk<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.em6(J.cL(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.r(a4,n.a)
a2=a2==null?null:a2.aXh(n)
if(a2==null)a2=n
J.bn(a4,a1,a2)}w=9
return A.b(A.Dp(),$async$VB)
case 9:m=a7
for(g=m.b,g=g.gT(g);g.t();){l=g.gC(g)
if(!J.xS(l,"boletim-visto:"))continue
k=J.a5Y(l,14)
j=J.r(a4,k)
if(j!=null&&!j.e)J.bn(a4,k,new C.ru(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bn(a4,k,new C.ru(k,0,0,B.Tf,!0,null))}w=10
return A.b(C.auG(a4),$async$VB)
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
return A.l($async$VB,v)},
a5l(a0){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a5l=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b6a(),$async$a5l)
case 3:j=a2
i=a0.a
h=J.Q(j)
g=h.h(j,i)
f=g==null?null:g.aXh(a0)
e=f==null?a0:f
h.n(j,i,e)
w=4
return A.b(C.auG(j),$async$a5l)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.Af(B.r,A.dX(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a5l)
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
l=A.I(l,A.N(l).c)
B.c.em(l)
w=12
return A.b(i.hD(A.a7(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aD(Date.now(),0,!1).d5().ce()],x.N,x.C),"user_id,boletim_id"),$async$a5l)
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
dWn:function dWn(d){this.a=d},
ru:function ru(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bFj:function bFj(){},
dRi:function dRi(){},
f5K(d){if(d<=0)return B.bd
return A.cM(0,0,B.k.a6(B.k.K(d,8,60)*1000),0,0)},
f2J(d,e){var w,v=B.dC.aa(0,B.k.K(e,0,1))
switch(B.m.a3(d,4)){case 0:w=D.aCq
break
case 1:w=D.aCy
break
case 2:w=D.aCs
break
default:w=D.aCk
break}return A.egW(w,new A.ev(-w.a,-w.b),v)},
ed3(d){var w
switch(C.xM(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
f5o(d,e){var w,v,u,t=A.em(e+"T12:00:00")
if(t==null)t=new A.aD(Date.now(),0,!1)
w=A.ar(x.N)
for(v=13;v>=0;--v){u=t.eR(0-864e8*v)
w.E(0,""+A.cP(u)+"-"+B.b.aQ(B.m.q(A.cK(u)),2,"0")+"-"+B.b.aQ(B.m.q(A.dm(u)),2,"0"))}w.v(0,new A.X(d,new C.dZb(e),A.N(d).i("X<1>")))
w=A.I(w,w.$ti.c)
B.c.bg(w,new C.dZc())
return w},
fdt(d,e){var w=d==="todos"?B.vC:A.a([d],x.T),v=A.a3(w).i("X<1>")
v=A.I(new A.X(w,new C.e5b(e),v),v.i("M.E"))
return v},
xM(d){var w
switch(d==null?null:B.b.p(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vS(d){var w
switch(C.xM(d)){case"noticias":w=B.xS
break
case"concursos":w=B.bl
break
default:w=B.ea
break}return w},
ee3(d){var w
switch(C.xM(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
eyh(d,e){var w
switch(C.xM(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
fco(d){var w
switch(C.xM(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b7q(d){var w
switch(C.xM(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
f40(d,e,f){var w=A.a3(d)
w=A.eU(new A.eV(new A.X(d,new C.dXe(),w.i("X<1>")),new C.dXf(),w.i("eV<1,c>")))
if(w==null)if(B.b.R(e,"http"))w=e
else w=C.xM(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jA(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
ese(d,e){var w,v=B.b.p(A.a4(d,"#",""))
if(v.length===6){w=A.ba("FF"+v,16)
if(w!=null)return A.dD(w)}return e},
f_4(d){var w,v,u
if(!B.b.R(d,"http"))return null
w=A.jW(d)
v=w==null?null:B.b.cF(w.gl6(w),A.V("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aw(u,1)},
esM(d){var w=A.em(d+"T12:00:00")
if(w==null)return d
return D.agt[A.n2(w)-1]+", "+B.b.aQ(B.m.q(A.dm(w)),2,"0")+" de "+A_.zc[A.cK(w)-1]},
b5W(){var w=new A.aD(Date.now(),0,!1).d5().eR(-108e8)
return""+A.cP(w)+"-"+B.b.aQ(B.m.q(A.cK(w)),2,"0")+"-"+B.b.aQ(B.m.q(A.dm(w)),2,"0")},
epB(d,e){var w,v,u,t=C.jA(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.xM(C.jA(d.h(0,"tipo")).length===0?e:C.jA(d.h(0,"tipo"))),q=C.jA(d.h(0,"data_ref")),p=C.jA(d.h(0,"titulo")),o=C.jA(d.h(0,"subtitulo")),n=C.jA(d.h(0,"status")).length===0?"pronto":C.jA(d.h(0,"status")),m=A.c7(d.h(0,"duracao_s"))
m=m==null?null:B.k.ab(m)
if(m==null)m=0
w=t.length===0?"":A.lk(t)
v=C.jA(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fs(u,x.f)
u=A.eO(u,new C.c4Y(),u.$ti.i("M.E"),x.y)
u=A.I(u,A.N(u).i("M.E"))
return new C.nc(s,q,p,o,n,m,w,u,r,v,!1)},
epH(d){var w,v,u="autor_nome"
C.jA(d.h(0,"id"))
w=C.jA(d.h(0,u)).length===0?"Usu\xe1rio":C.jA(d.h(0,u))
v=C.jA(d.h(0,"texto"))
C.jA(d.h(0,"created_at"))
return new C.Tj(w,v)},
dZb:function dZb(d){this.a=d},
dZc:function dZc(){},
e5b:function e5b(d){this.a=d},
dXe:function dXe(){},
dXf:function dXf(){},
od:function od(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
nc:function nc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
c4Y:function c4Y(){},
c4Z:function c4Z(){},
Tj:function Tj(d,e){this.b=d
this.c=e},
zq:function zq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apJ:function apJ(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
d3o:function d3o(d){this.a=d},
d3p:function d3p(){},
d3e:function d3e(d){this.a=d},
d3d:function d3d(d,e){this.a=d
this.b=e},
d3f:function d3f(d){this.a=d},
d3g:function d3g(d,e){this.a=d
this.b=e},
d3c:function d3c(){},
d3h:function d3h(d){this.a=d},
d3i:function d3i(){},
d3j:function d3j(){},
d3k:function d3k(){},
d3l:function d3l(d,e){this.a=d
this.b=e},
d3m:function d3m(d,e){this.a=d
this.b=e},
d3n:function d3n(d){this.a=d},
d39:function d39(){},
d3a:function d3a(){},
d3b:function d3b(){},
d2P:function d2P(d,e){this.a=d
this.b=e},
d2S:function d2S(d,e,f){this.a=d
this.b=e
this.c=f},
d2T:function d2T(d){this.a=d},
d2R:function d2R(d){this.a=d},
d2U:function d2U(d){this.a=d},
d2Q:function d2Q(d,e){this.a=d
this.b=e},
d35:function d35(){},
d36:function d36(d){this.a=d},
d38:function d38(d,e){this.a=d
this.b=e},
d37:function d37(d,e){this.a=d
this.b=e},
d2V:function d2V(){},
d2W:function d2W(){},
d2X:function d2X(){},
d2Z:function d2Z(d,e){this.a=d
this.b=e},
d2Y:function d2Y(d){this.a=d},
d31:function d31(){},
d32:function d32(){},
d34:function d34(){},
d33:function d33(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d30:function d30(d,e){this.a=d
this.b=e},
d3_:function d3_(d,e){this.a=d
this.b=e},
d3r:function d3r(d){this.a=d},
d3q:function d3q(){},
amY:function amY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amZ:function amZ(d,e,f,g,h,i,j,k){var _=this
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
_.eG$=j
_.bY$=k
_.c=_.a=null},
cGt:function cGt(d,e){this.a=d
this.b=e},
cGs:function cGs(){},
cGJ:function cGJ(d){this.a=d},
cGI:function cGI(d){this.a=d},
cGv:function cGv(d){this.a=d},
cGw:function cGw(d){this.a=d},
cGu:function cGu(d){this.a=d},
cGe:function cGe(d){this.a=d},
cGd:function cGd(d){this.a=d},
cGx:function cGx(d,e){this.a=d
this.b=e},
cGi:function cGi(d){this.a=d},
cGp:function cGp(d){this.a=d},
cGq:function cGq(d){this.a=d},
cGr:function cGr(d,e,f){this.a=d
this.b=e
this.c=f},
cGf:function cGf(d,e){this.a=d
this.b=e},
cGg:function cGg(d,e){this.a=d
this.b=e},
cGh:function cGh(d,e){this.a=d
this.b=e},
cGc:function cGc(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGa:function cGa(d){this.a=d},
cGk:function cGk(){},
cGl:function cGl(){},
cGm:function cGm(d,e){this.a=d
this.b=e},
cGo:function cGo(){},
cGn:function cGn(){},
cGj:function cGj(){},
cGy:function cGy(d){this.a=d},
cGz:function cGz(){},
cGA:function cGA(){},
cGB:function cGB(){},
cGC:function cGC(d){this.a=d},
cGD:function cGD(d){this.a=d},
cGE:function cGE(d){this.a=d},
cGF:function cGF(d){this.a=d},
cGG:function cGG(d,e){this.a=d
this.b=e},
cGH:function cGH(d,e,f){this.a=d
this.b=e
this.c=f},
a22:function a22(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Uw:function Uw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aoT:function aoT(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cNZ:function cNZ(d){this.a=d},
cO_:function cO_(d,e){this.a=d
this.b=e},
cNY:function cNY(){},
cO0:function cO0(d){this.a=d},
cO1:function cO1(d){this.a=d},
cO2:function cO2(d,e){this.a=d
this.b=e},
cO3:function cO3(d){this.a=d},
cO4:function cO4(d){this.a=d},
cO6:function cO6(){},
cO5:function cO5(d){this.a=d},
cO7:function cO7(d){this.a=d},
ats:function ats(){},
b52:function b52(){},
ayc:function ayc(d,e){this.a=d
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
a7Q:function a7Q(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aj1:function aj1(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c8l:function c8l(){},
c8k:function c8k(d){this.a=d},
c8y:function c8y(d){this.a=d},
c8x:function c8x(d,e){this.a=d
this.b=e},
c8w:function c8w(d,e){this.a=d
this.b=e},
c8u:function c8u(){},
c8t:function c8t(){},
c8s:function c8s(){},
c8v:function c8v(d,e,f){this.a=d
this.b=e
this.c=f},
c8p:function c8p(d,e){this.a=d
this.b=e},
c8m:function c8m(d){this.a=d},
c8r:function c8r(d,e){this.a=d
this.b=e},
c8q:function c8q(d){this.a=d},
c8o:function c8o(d,e){this.a=d
this.b=e},
c8n:function c8n(d,e,f){this.a=d
this.b=e
this.c=f},
aZR:function aZR(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cMk:function cMk(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,A2,K,A3,A4,F,A5,A6,A7,L,A8,A9,E,Aa,Ab,Ac,Ad,G,Ae,Af,M,Ag,Ah,N,Ai,Aj,Ak,Al,Am,An,Ao,Ap,O
J=c[1]
A=c[0]
B=c[2]
P=c[314]
Q=c[479]
R=c[899]
S=c[431]
T=c[442]
U=c[678]
V=c[510]
W=c[596]
H=c[317]
X=c[470]
Y=c[255]
Z=c[599]
I=c[312]
C=a.updateHolder(c[92],C)
D=c[1071]
A_=c[781]
A0=c[1058]
A1=c[300]
A2=c[500]
K=c[447]
A3=c[825]
A4=c[615]
F=c[309]
A5=c[580]
A6=c[650]
A7=c[660]
L=c[478]
A8=c[952]
A9=c[465]
E=c[938]
Aa=c[355]
Ab=c[416]
Ac=c[417]
Ad=c[607]
G=c[1062]
Ae=c[514]
Af=c[551]
M=c[517]
Ag=c[802]
Ah=c[588]
N=c[891]
Ai=c[860]
Aj=c[945]
Ak=c[626]
Al=c[137]
Am=c[168]
An=c[557]
Ao=c[625]
Ap=c[651]
O=c[469]
C.ru.prototype={
aJ(){var w,v=this,u=v.d
u=A.I(u,A.N(u).c)
B.c.em(u)
w=v.f
w=w==null?null:w.d5().ce()
return A.a7(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aXh(d){var w,v,u,t,s,r=this,q=A.ct(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dE(2000,1,1,0,0,0)
t=r.f
s=u.hR(t==null?A.dE(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.ecX(q,w)
return new C.ru(r.a,s.b,w,q,u,s.f)}}
C.od.prototype={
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
C.nc.prototype={
aJ(){var w=this,v=w.w,u=A.a3(v).i("ab<1,U<c,@>>")
v=A.I(new A.ab(v,new C.c4Z(),u),u.i("at.E"))
return A.a7(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gdz(){return this.f}}
C.Tj.prototype={}
C.zq.prototype={
J(){return new C.apJ(A.a([],x.K),A.J(x.N,x.k))}}
C.apJ.prototype={
ghN(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.xM(w)}return v},
gaCg(){var w=this.e
return w===$?this.e=C.b5W():w},
gbUS(){switch(this.ghN()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaHa(){var w=J.bN(this.f,new C.d3o(this))
w=A.I(w,w.$ti.i("M.E"))
B.c.bg(w,new C.d3p())
return w},
a2(){this.a7()
$.aO.dM$.push(this)
this.yg()},
m(){$.aO.kF(this)
this.a_()},
pR(d){if(d===B.fH)this.yg()},
pf(d){return this.bmi(d)},
yg(){return this.pf(!1)},
bmi(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$pf=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:C.VB().b6(new C.d3e(r),x.H)
if(r.c!=null&&J.bB(r.f))r.l(new C.d3f(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bi(),$async$pf)
case 7:p=a7
o=A.bh(J.r(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.d3g(r,o))
r.ax6()}e=A.n(q)
n=A.ej(J.r(p.a,e+"_em"))
if(!a5&&J.c_(r.f)&&n!=null&&new A.aD(Date.now(),0,!1).c7(new A.aD(A.i_(n,0),0,!1)).a<18e8){if(r.c!=null)r.l(new C.d3h(r))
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
return A.b(e.a1("boletins_juridicos").av(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").hy("status",["pronto","sem_leis"]).bi(0,"data_ref",!1).c4(90).aB(0,B.bd),$async$pf)
case 12:k=a7
e=J.fs(k,x.f)
e=A.eO(e,new C.d3i(),e.$ti.i("M.E"),x.I)
a0=A.N(e).i("X<M.E>")
a1=A.I(new A.X(e,new C.d3j(),a0),a0.i("M.E"))
j=a1
w=13
return A.b(A.bi(),$async$pf)
case 13:i=a7
w=J.am(j)!==0?14:16
break
case 14:e=j
a0=A.a3(e).i("ab<1,U<c,@>>")
e=A.I(new A.ab(e,new C.d3k(),a0),a0.i("at.E"))
w=17
return A.b(i.aN("String",q,B.R.bo(e,null)),$async$pf)
case 17:w=18
return A.b(i.aN("Int",A.n(q)+"_em",Date.now()),$async$pf)
case 18:w=15
break
case 16:w=19
return A.b(J.ln(i,q),$async$pf)
case 19:case 15:if(r.c!=null){r.l(new C.d3l(r,j))
r.ax6()}t=2
w=11
break
case 9:t=8
a4=s.pop()
h=A.a2(a4)
g=A.ak(a4)
a2=J.a_(h)
w=B.b.k(a2,"PGRST205")||B.b.k(a2,"Could not find the table")||B.b.k(a2,"42P01")?20:21
break
case 20:w=22
return A.b(r.a0b("noticias"),$async$pf)
case 22:f=a7
if(r.c!=null)r.l(new C.d3m(r,f))
w=1
break
case 21:if(r.c!=null)r.l(new C.d3n(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pf,v)},
a0b(d){return this.bmH(d)},
bmH(a4){var w=0,v=A.m(x.Y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a0b=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.b5W()
if(a4==="concursos"){u=D.QM
w=1
break}if(a4==="juridico"){u=A.a([new C.nc("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.esM(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cBl,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b3().b
j===$&&A.e()
w=7
return A.b(j.a1("noticias_juridicas").av(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").oN("titulo","is",null).bi(0,"data_publicacao",!1).c4(10).aB(0,B.bd),$async$a0b)
case 7:r=a6
j=J.fs(r,x.f)
j=A.eO(j,new C.d39(),j.$ti.i("M.E"),x.P)
i=A.N(j).i("X<M.E>")
h=A.I(new A.X(j,new C.d3a(),i),i.i("M.E"))
q=h
if(J.am(q)===0){u=D.QM
w=1
break}p=A.a([new C.od("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.am(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.K)(j),++g){o=j[g]
f=J.r(o,"titulo")
f=f==null?null:B.b.p(J.a_(f))
if(f==null)f=""
e=J.r(o,"resumo")
e=e==null?null:B.b.p(J.a_(e))
if((e==null?"":e).length===0){e=J.r(o,"titulo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""}else{e=J.r(o,"resumo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""}d=J.r(o,"imagem_url")
d=d==null?null:B.b.p(J.a_(d))
if(B.b.R(d==null?"":d,"http")){d=J.r(o,"imagem_url")
d=d==null?null:B.b.p(J.a_(d))
if(d==null)d=""}else d=y.h
a0=J.r(o,"link")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.b6(p,new C.od("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.b6(p,D.aHZ)
n=p
m=B.k.a6(J.k1(n,0,new C.d3b()))
p=A.a([new C.nc("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.am(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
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
return A.l($async$a0b,v)},
ax6(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.af(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aO.p1$.push(new C.d2P(u,v))
return}}},
azk(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ad(w,B.ak,x.w).w.ax
w=t.c
w.toString
w=A.ag(w,!1)
u=f&&!v?Z.fQ:B.cR
w.al(A.bB6(null,!0,!0,new C.d2S(t,d,e),B.f3,null,u,new C.d2T(v),x.H)).b6(new C.d2U(t),x.a)},
bjC(d){return this.azk(d,null,!1)},
bku(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.Dj(a0),e=a1?0:A.ad(a0,B.bz,x.w).w.r.b,d=C.ed3(j.ghN()==="todos"?h:j.ghN())
switch(j.ghN()==="todos"?h:j.ghN()){case"noticias":w=Aa.jo
break
case"concursos":w=Af.qK
break
default:w=B.bh
break}v=A.aI(C.vS(j.ghN()==="todos"?h:j.ghN()),B.D,0.72)
v.toString
u=C.vS(j.ghN()==="todos"?h:j.ghN())
t=A.aI(C.vS(j.ghN()==="todos"?h:j.ghN()),B.D,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cO(0,new A.qB(A.e1(d,B.aE,i,i,i,i,new C.d35(),!1,B.b5,B.b3,!0,i,D.fd6,i,i,i),B.aE,!0,i),i,0,0,0)
u=A.cO(0,new A.cb(new A.t(i,i,i,i,i,new A.aZ(B.a2,B.aE,B.P,A.a([B.D.j(0.62),B.D.j(0.25),B.K],s),B.dY,i),B.l),B.aw,i,i),i,0,0,0)
r=C.vS(j.ghN()==="todos"?h:j.ghN()).j(0.18)
q=C.vS(j.ghN()==="todos"?h:j.ghN()).j(0.4)
p=A.aI(C.vS(j.ghN()==="todos"?h:j.ghN()),B.D,0.88)
p.toString
s=A.bb(0,new A.cb(new A.t(i,i,i,i,i,new A.aZ(B.aQ,B.aY,B.P,A.a([B.K,r,q,p],s),B.z8,i),B.l),B.aw,i,D.flg),f*0.52,i,0,0,i,i)
p=A.cO(0,A.Im(90,!0,!1,w,i,!0,!0),i,0,0,0)
r=A.bb(0,new A.BW(C.vS(j.ghN()==="todos"?h:j.ghN()),w,!0,D.fki),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ae(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghN()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ae(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bG,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ai,A.d(j.gbUS(),i,2,i,i,i,A.ae(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bG,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghN()!=="todos"){o=B.D.j(0.35)
l=A.q(999)
k=A.ai(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.v(i,A.G(A.a([A.an(B.kO,w,i,i,i,13),Ac.j3,new A.bS(1,B.aq,A.d("Todo dia \xe0s "+C.b7q(j.ghN())+", hor\xe1rio de Bras\xedlia",i,1,B.x,i,i,B.oj,i,i,i),i)],m),B.i,i,B.d,B.F,0,i),B.h,i,i,new A.t(o,i,k,l,i,i,B.l),i,i,D.fmn,i,Ab.kK,i,i,i)],m))}return A.dR(B.fr,A.v(i,new A.aL(B.Q,i,B.bL,B.u,A.a([t,u,s,p,r,new A.B(new A.P(a2,e+16,a2,24),A.w(A.a([new A.dQ(new C.d36(a0),"Voltar",i),B.bK,new A.b8(new A.aF(0,q,0,1/0),A.w(n,B.n,i,B.d,B.e,0,B.j),i)],m),B.n,i,B.d,B.e,0,B.j),i)],m),i),B.h,i,i,new A.t(i,i,i,i,i,new A.aZ(B.a2,B.aE,B.P,v,B.zn,i),B.l),i,f,i,i,i,i,i,i),B.a1,i)},
bkz(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.q(999),j=A.ai(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cLW[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.xM(r)}if(s===t)r=t==="todos"?D.aY5:C.vS(t)
else r=B.K
q=new A.ao(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.xM(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a6
p=A.an(u.c,p,l,l,l,16)
n=o===t?B.f:B.a6
h.push(new A.aN(1,B.O,A.cd(l,A.i5(l,A.G(A.a([p,B.aW,new A.bS(1,B.aq,A.d(u.b,l,1,B.x,l,l,new A.u(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),B.i,l,B.ap,B.e,0,l),B.h,l,B.ad,new A.t(r,l,l,new A.aB(q,q,q,q),l,l,B.l),B.hb,l,l,l,l,V.N0,l,l),B.E,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d38(m,u),l,l,l,l,l,l,l,l,l,l,l,!1,B.at),l))}return A.v(l,A.G(h,B.i,l,B.d,B.e,0,l),B.h,l,l,new A.t(B.y,l,j,k,l,l,B.l),l,l,l,l,B.f4,l,l,l)},
bk3(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.y.j(0.65)
v=A.q(18)
u=A.ai(B.f.j(0.12),1)
t=A.v(d,D.byr,B.h,d,d,new A.t(B.f.j(0.06),d,d,A.q(12),d,d,B.l),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.esM(q).toUpperCase(),d,d,d,d,d,D.e6m,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vS(p).j(0.22)
n=A.q(999)
r.push(A.v(d,A.d("Leis \xe0s "+C.b7q(p),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(o,d,d,n,d,d,B.l),d,d,new A.z(a0+q,x.O),d,E.yv,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.x,d,d,D.e1O,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.x,d,d,D.e6u,d,d,d)],s))
return A.v(d,A.G(A.a([t,B.cd,A.a1(A.w(r,B.n,d,B.d,B.e,0,B.j),1)],s),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.t(w,d,u,v,d,d,B.l),d,d,d,B.cm,B.b7,d,d,d)}w=a1.x
m=C.vS(w)
v=a1.a
l=J.r(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gbA(u)}else u=j
j=u}u=a1.w
t=A.a3(u)
s=t.i("X<1>")
i=new A.X(u,new C.d2V(),s).gD(0)
h=C.f40(u,a1.r,w)
t=A.eU(new A.eV(new A.X(u,new C.d2W(),s),new C.d2X(),t.i("eV<1,c>")))
g=C.ese(t==null?"":t,m)
t=A.q(18)
s=A.ai(B.f.j(0.08),1)
r=x.p
q=A.dR(A.q(12),new A.aa(84,72,new A.aL(B.Q,d,B.bL,B.u,A.a([A.i0(h,B.v,276,new C.d2Y(a1),B.b3,!1,d,d,d,d,d,B.cl,d),new A.cb(new A.t(d,d,d,d,d,new A.aZ(B.aJ,B.b2,B.P,A.a([g.j(0.35),B.K],x.W),d,d),B.l),B.aw,d,d)],r),d),d),B.a1,d)
p=A.d(C.ee3(w).toUpperCase(),d,d,d,d,d,A.ae(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.V,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.q(999)
o=A.a([p,A.v(d,A.d("\xe0s "+C.b7q(w),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(f,d,d,e,d,d,B.l),d,d,new A.z(a0+o,n),d,E.yv,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.v(d,D.dO5,B.h,d,d,new A.t(Ae.oV,d,d,A.q(999),d,d,B.l),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yv,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.q(999)
o.push(A.v(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(p,d,d,f,d,d,B.l),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yv,d,d,d))}v=A.a([A.cF(B.aG,o,B.fn,d,4,6),B.aN,A.d(a1.c,d,2,B.x,d,d,Ah.IY,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cu,A.d(p,d,2,B.x,d,d,N.UG,d,d,d)],r))
v.push(B.ai)
v.push(A.G(A.a([D.bzD,B.bC,new A.bS(1,B.aq,A.d(""+B.k.eu(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.eyh(w,i),d,1,B.x,d,d,Ai.mW,d,d,d),d)],r),B.i,d,B.d,B.e,0,d))
return A.cd(d,A.v(d,A.G(A.a([q,B.cd,A.a1(A.w(v,B.n,d,B.d,B.e,0,B.j),1),B.N,A.v(d,B.a5g,B.h,d,d,new A.t(m,d,d,d,d,d,B.ag),d,44,d,d,d,d,d,44)],r),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.t(B.y,d,s,t,d,d,B.l),d,d,d,B.cm,B.b7,d,d,d),B.E,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.d2Z(this,a1),d,d,d,d,d,d,d,d,d,d,d,!1,B.at)},
bka(){var w=null,v=C.b5W(),u=J.bN(this.f,new C.d31()),t=u.$ti.i("eV<1,c>"),s=A.ct(new A.eV(u,new C.d32(),t),t.i("M.E")),r=C.f5o(s,v)
return new A.aa(w,76,H.fZ(!0,w,w,new C.d33(this,r,v,s),r.length,w,w,w,w,B.a9,new C.d34(),!1),D.fgz)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ad(a3,B.Y,x.w).w.a.a>=1024,d=e?56:24,a0=h.bku(a3,e,d),a1=x.p,a2=A.a([h.bka(),B.a8,h.bkz(),B.bx],a1)
if(h.y){w=B.ar.j(0.12)
v=A.q(14)
u=A.ai(B.ar.j(0.35),1)
a2.push(A.v(g,A.G(A.a([D.bz0,B.ae,A.a1(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.eef,g,g,g),1)],a1),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.t(w,g,u,v,g,g,B.l),g,g,g,B.fR,Ao.nG,g,g,g))}if(h.w&&J.bB(h.f))for(t=0;t<3;++t){w=new A.ao(18,18)
a2.push(A.v(g,g,B.h,g,g,new A.t(B.f.j(0.06),g,g,new A.aB(w,w,w,w),g,g,B.l),g,104,g,B.cm,g,g,g,g))}else if(h.x&&J.bB(h.f))a2.push(Am.eji(h.gbjF()))
else{w=A.a([],a1)
for(v=h.gaHa(),u=v.length,s=0;s<v.length;v.length===u||(0,A.K)(v),++s)w.push(h.bk3(v[s]))
for(v=h.gaHa(),v=new A.ab(v,new C.d3q(),A.a3(v).i("ab<1,c>")).dj(0),v=C.fdt(h.ghN(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.K)(v),++s){q=v[s]
p=C.vS(q)
o=h.e
if(o===$)o=h.e=C.b5W()
n=C.b5W()
m=B.y.j(0.6)
l=new A.ao(18,18)
k=new A.av(p.j(0.45),1,B.B,-1)
j=A.an(B.kO,p,g,g,g,26)
i=A.d(C.ee3(q),g,g,g,g,g,Ak.wr,g,g,g)
w.push(A.v(g,A.G(A.a([j,B.U,new A.aN(1,B.O,A.w(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b7q(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b7q(q)+f,g,g,g,g,g,N.UG,g,g,g)],a1),B.n,g,B.d,B.e,0,B.j),g)],a1),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.t(m,g,new A.br(k,k,k,k),new A.aB(l,l,l,l),g,g,B.l),g,g,new A.z("boletins-faltando-"+q,r),B.cm,B.b7,g,g,g))}B.c.v(a2,w)}return A.v(g,Al.emj(A.bw(!0,g,A.a([a0,new A.B(new A.P(d,20,d,0),A.w(a2,B.n,g,B.d,B.e,0,B.j),g)],a1),g,g,An.ya,g,g,B.C,!1),new C.d3r(h)),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.amY.prototype={
J(){var w=x.S
return new C.amZ(A.pP(),A.pP(),A.pP(),A.ar(w),A.J(w,x.i),A.J(w,w),null,null)}}
C.amZ.prototype={
gIM(){var w,v=this,u=v.r
if(u===$){w=A.bJ(null,B.bd,null,1,null,v)
v.r!==$&&A.aW()
v.r=w
u=w}return u},
ga6_(){var w,v=this,u=v.w
if(u===$){w=A.bJ(null,O.dh,null,1,null,v)
v.w!==$&&A.aW()
v.w=w
u=w}return u},
gPb(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aNs(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gIM().aS(0)
else{w=u.gIM()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.e()
v=v<1}else v=!1
if(v)w.ca(0)}},
Tn(){return this.aNs(null)},
aj_(d,e){return A.cU(this.gIM(),new C.cGt(this,e),d,null)},
aiZ(d){return this.aj_(d,1)},
bt6(d){if(this.z)return d
return A.fq(new C.cGs(),d,B.ax,B.nC,new A.z("boletim-entrada-cena-"+this.as,x.O),null,new A.aM(0,1,x.t),x.b)},
ah(){var w,v=this
v.b4()
w=v.c
w.toString
v.y=A.nS(w).a
w=v.c
w.toString
v.z=A.ad(w,B.ak,x.w).w.ax
v.Tn()},
alc(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.ecX(v,w)
C.a5l(new C.ru(A.n(t.a.c.a),t.as,w,A.ct(v,x.S),u,new A.aD(Date.now(),0,!1)))},
bPf(){return this.alc(!1)},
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
t.CW=new A.ea(w,w.$ti.i("ea<1>")).d0(new C.cGJ(t))
t.yP()
t.P6()
t.vK(!1)},
m(){var w,v,u=this,t=u.db
if(t!=null)t.V(0)
t=u.dx
if(t!=null)t.V(0)
t=u.CW
if(t!=null)t.V(0)
u.gIM().m()
u.ga6_().m()
t=u.d
t.aS(0)
w=u.e
w.aS(0)
v=u.f
v.aS(0)
t.m()
w.m()
v.m()
u.bal()},
yP(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yP=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.Nk("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yP)
case 6:w=7
return A.b(n.ko(B.GR),$async$yP)
case 7:s.ay=!0
w=8
return A.b(s.qZ(),$async$yP)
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
return A.b(n.auO(A.ehb("assets/audio/swoosh.mp3",null,null)),$async$yP)
case 13:w=14
return A.b(n.hq(0.6),$async$yP)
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
return A.l($async$yP,v)},
qZ(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qZ=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gPb()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.12:0.18
t=4
m=r.e
w=7
return A.b(m.hq(q),$async$qZ)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.el(0),$async$qZ)
case 11:w=9
break
case 10:w=12
return A.b(m.dm(0),$async$qZ)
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
return A.l($async$qZ,v)},
K0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.h2(0,B.a_),$async$K0)
case 7:w=8
return A.b(o.hq(0.6),$async$K0)
case 8:w=9
return A.b(o.el(0),$async$K0)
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
return A.l($async$K0,v)},
vK(d){return this.bD9(d)},
bD9(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vK=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.V(0)
q=r.gPb()
if(q==null){w=1
break}p=++r.cx
k=r.gPb()
h=r.gIM()
j=k==null?null:k.x
h.e=C.f5K(j==null?0:j)
h.aS(0)
h.sB(0,r.z?1:0)
r.Tn()
if(d&&r.as>0&&q.a!=="intro"){r.K0()
h=r.dx
if(h!=null)h.V(0)
if(r.c!=null)r.l(new C.cGv(r))
r.ga6_().ka(0,0)
r.dx=A.cD(O.dh,new C.cGw(r))}r.qZ()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.aS(0),$async$vK)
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
case 8:r.aeZ(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aS(0),$async$vK)
case 14:if(!J.E(p,r.cx)){w=1
break}w=15
return A.b(h.Nk(q.f),$async$vK)
case 15:if(!J.E(p,r.cx)){w=1
break}w=16
return A.b(h.h2(0,B.a_),$async$vK)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.el(0),$async$vK)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a2(f)
l=A.ak(f)
h=r.c
if(h!=null){h.a0(x.q).f.aR(D.dX2)
r.aeZ(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vK,v)},
aeZ(d){var w=this,v=w.db
if(v!=null)v.V(0)
if(!w.ax)return
v=d.x
w.db=A.cD(A.cM(0,0,0,0,v<3?8:B.k.a6(v)),new C.cGe(w))},
OL(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cGx(w,d))
w.bPf()
w.vK(!0)},
BS(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$BS=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gPb()
r.l(new C.cGi(r))
r.Tn()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.V(0)
t=6
w=9
return A.b(r.d.dm(0),$async$BS)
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
return A.b(r.qZ(),$async$BS)
case 10:w=1
break
case 4:w=11
return A.b(r.qZ(),$async$BS)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.aeZ(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.el(0),$async$BS)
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
return A.l($async$BS,v)},
P6(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$P6=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.am(q)===0){w=1
break}t=4
b0=$.b3().b
b0===$&&A.e()
b0=b0.gaP().e.a
p=b0==null?null:b0.r
b0=p
r.dy=b0==null?null:b0.a
w=7
return A.b(A.h9(new C.cGp(q),null,1000),$async$P6)
case 7:o=b3
w=8
return A.b(A.h9(new C.cGq(q),null,1000),$async$P6)
case 8:n=b3
b0=x.S
m=A.J(b0,x.i)
for(a0=x.f,a1=J.fs(o,a0),a2=J.af(a1.a),a1=a1.$ti,a3=new A.hk(a2,a1.i("hk<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c7(J.r(l,"scene_index"))
a5=a4==null?null:B.k.ab(a4)
k=a5==null?0:a5
a6=J.r(m,k)
j=a6==null?D.SJ:a6
if(r.dy!=null){a4=J.r(l,"user_id")
a4=a4==null?null:B.b.p(J.a_(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bn(m,k,new A.Uj(a4+1,a8))}h=A.J(b0,b0)
for(b0=J.fs(n,a0),a0=J.af(b0.a),b0=b0.$ti,a1=new A.hk(a0,b0.i("hk<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c7(J.r(g,"scene_index"))
k=a2==null?null:B.k.ab(a2)
f=k==null?0:k
a2=J.r(h,f)
if(a2==null)a2=0
J.bn(h,f,a2+1)}if(r.c!=null)r.l(new C.cGr(r,m,h))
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
return A.l($async$P6,v)},
Of(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Of=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.SJ:k
i=r.a.c
if(i.z){r.l(new C.cGf(r,j))
w=1
break}if(r.dy==null){r.c.a0(x.q).f.aR(D.dWo)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cGg(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b3().b
i===$&&A.e()
i=i.a1("boletim_likes").hv(0).a8("boletim_id",q).a8("scene_index",r.as)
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
if(r.c!=null){r.l(new C.cGh(r,j))
r.c.a0(x.q).f.aR(D.dWL)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Of,v)},
NT(d){return this.be6(d)},
be6(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NT=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.R(d,"http")){r.c.a0(x.q).f.aR(D.dWW)
w=1
break}q=A.jW(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.ji(q,B.rt,null),$async$NT)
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
return A.l($async$NT,v)},
bjE(){var w,v=this,u=null
if(v.a.c.z){v.c.a0(x.q).f.aR(D.dWO)
return}w=v.c
w.toString
A.dL(B.y,u,new C.cGc(v),u,w,!0,!0,!0,S.dK,u,u,!1,!1,x.H)},
bk5(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.R(d,"http")?d:y.e
w=C.f_4(a0.y)
v=C.xM(f.a.c.x)
u=C.vS(v)
t=f.a.c.w
s=new A.X(t,new C.cGk(),A.a3(t).i("X<1>")).gD(0)
r=B.c.bZ(f.a.c.w,0,new C.cGl())
q=B.k.af(r,60)
p=B.k.a6(B.k.a3(r,60))
o=q>0?""+q+"m "+B.b.aQ(B.m.q(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.q(999)
t=A.v(e,A.d(C.ee3(v).toUpperCase(),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.V,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.t(u,e,e,t,e,e,B.l),e,e,e,e,A3.yh,e,e,e)
n=A.em(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aD(Date.now(),0,!1)
m=B.b.aQ(B.m.q(A.dm(n)),2,"0")
l=B.jG[A.cK(n)-1]
m=A.d(m+" de "+l+" de "+A.cP(n),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.q(999)
i=x.p
return A.aQ(A.dp(A.w(A.a([B.aR,t,B.a8,m,B.z,new A.b8(D.aJ9,l,e),B.aR,A.v(e,A.G(A.a([D.bvG,B.aW,A.d(o+" \xb7 "+C.eyh(v,s),e,e,e,e,e,B.iE,e,e,e)],i),B.i,e,B.d,B.F,0,e),B.h,e,e,new A.t(k,e,e,j,e,e,B.l),e,e,e,e,B.lo,e,e,e)],i),B.i,e,B.d,B.F,0,B.j),e,B.E,e,D.b8T,e,e,!1,B.C),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.q(999)
t.push(A.v(e,A.d(k.toUpperCase(),e,e,e,e,e,D.e1R,e,e,e),B.h,e,e,new A.t(a1,e,e,j,e,e,B.l),e,e,e,e,B.fu,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.q(999)
B.c.v(t,A.a([B.N,A.cd(e,A.v(e,A.d("via "+w,e,e,e,e,e,D.e6h,e,e,e),B.h,e,e,new A.t(k,e,e,j,e,e,B.l),e,e,e,e,B.fu,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cGm(f,a0),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],m))}B.c.v(l,A.a([A.G(t,B.i,e,B.d,B.e,0,e),B.a8],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.Z)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.w(l,B.n,e,B.d,B.F,0,B.j)
l=f.c
l.toString
l=A.ad(l,B.Y,x.w).w
t=a2?0.44:0.38
k=f.z?B.a_:B.nC
j=f.as
k=A.a([A.Cl(f.gaNr(),new A.fe(A.RE(f.aiZ(A.i0(d,B.v,960,new C.cGn(),B.b3,!0,e,e,e,e,e,B.cl,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.ax,B.hx,A.oN(),new C.cGo(),e)),new A.cb(new A.t(e,e,e,e,e,new A.aZ(B.aY,B.aQ,B.P,A.a([B.D.j(0.42),B.K],x.W),e,e),B.l),B.aw,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aQ(new A.b8(B.i7,new A.bL(B.a2,e,e,h,e),e),e,e,e):h
return A.w(A.a([new A.aa(1/0,l.a.b*t,new A.aL(B.Q,e,B.bL,B.u,k,e),D.fct),A.a1(A.dp(g,e,B.E,e,new A.P(j,18,i,24),e,e,!1,B.C),1)],m),B.as,e,B.d,B.e,0,B.j)},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.gPb(),d=e==null,a0=d?f:e.w,a1=C.ese(a0==null?"#3B82F6":a0,B.df)
a0=A.ad(a2,B.Y,x.w).w
w=d?f:e.a
v=C.xM(g.a.c.x)
u=C.vS(v)
t=(d?f:e.a)==="intro"&&g.as===0
s=!d
r=s&&B.b.R(e.r,"http")?e.r:y.e
q=g.a.c.w.length
p=q===0?0:B.k.a6((g.as+1)/q*100)
o=g.fr.h(0,g.as)
if(o==null)o=D.SJ
n=g.fx.h(0,g.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([g.aiZ(A.e1(C.ed3(v),B.aE,f,1280,f,f,new C.cGy(u),!1,B.b5,B.b3,!1,f,D.fe9,f,f,f)),new A.cb(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aY,B.P,A.a([B.D.j(0.38),B.D.j(0.55),B.L],x.W),B.dY,f),B.l),B.aw,f,D.fdO)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(g.aj_(A.e1("assets/images/boletins/fundo-noticiario.webp",B.aE,f,1080,f,f,new C.cGz(),!1,B.b5,B.b3,!1,f,D.fmt,f,f,f),0.55))
else w.push(A.fp(g.aj_(A.i0(r,B.v,720,new C.cGA(),B.b3,!0,f,f,f,f,f,B.cl,f),0.55),f,0.28))
w.push(new A.cb(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aY,B.P,A.a([a1.j(0.22),B.D.j(0.85),B.D.j(0.98)],x.W),B.dY,f),B.l),B.aw,f,f))
B.c.v(m,w)}else B.c.v(m,A.a([A.Cl(g.gaNr(),g.aiZ(A.i0(r,B.v,1080,new C.cGB(),B.b3,!0,f,f,f,f,f,B.cl,f))),new A.cb(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aY,B.P,A.a([a1.j(0.15),B.D.j(0.55),B.D.j(0.94)],x.W),W.rz,f),B.l),B.aw,f,f)],q))
a0=A.a([A.a1(d?D.aS6:g.bt6(g.bk5(e,a1,a0.a.a>=1024)),1)],q)
if(s&&e.f.length===0){d=B.ar.j(0.2)
w=A.q(999)
a0.push(A.v(f,D.ehr,B.h,f,f,new A.t(d,f,A.ai(A4.lj.j(0.45),1),w,f,f,B.l),f,f,f,D.b7t,A6.N9,f,f,f))}d=g.as>0
w=d?new C.cGC(g):f
w=A.be(f,f,f,f,A.an(B.a3s,B.f.j(d?1:0.3),f,f,f,30),f,f,w,f,f,f,"Cena anterior",f)
d=A.cd(f,A.v(f,A.an(g.ax?B.nM:B.du,B.D,f,f,f,32),B.h,f,f,A8.BS,f,64,f,f,f,f,f,64),B.E,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,g.gbgc(),f,f,f,f,f,f,f,f,f,f,f,!1,B.at)
l=g.as<g.a.c.w.length-1
k=l?new C.cGD(g):f
d=A.a([A.G(A.a([w,L.tf,d,L.tf,A.be(f,f,f,f,A.an(B.yO,B.f.j(l?1:0.3),f,f,f,30),f,f,k,f,f,f,"Pr\xf3xima cena",f)],q),B.i,f,B.ap,B.e,0,f),B.Z,A.d(""+(g.as+1)+" de "+g.a.c.w.length+" \xb7 "+p+"%",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,12,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q)
if(s&&e.z.length!==0){w=e.z
l=e.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(d,A.a([B.aa,A.d(w+l+" \xb7 Openverse",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q))}a0.push(new A.B(A7.Nw,A.w(d,B.i,f,B.d,B.e,0,B.j),f))
m.push(A.cp(!0,A.w(a0,B.i,f,B.d,B.e,0,B.j),B.W,!1))
d=A.a([B.D.j(0.45),B.K],x.W)
a0=A.a([],q)
for(j=0;j<g.a.c.w.length;++j){w=g.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ao(999,999)
B.c.v(a0,A.a([new A.aN(1,B.O,A.v(f,f,B.h,f,f,new A.t(w,f,f,new A.aB(l,l,l,l),f,f,B.l),f,3.5,f,f,f,f,f,f),f),B.bC],q))}w=B.D.j(0.35)
a0.push(A.v(f,A.be(f,f,f,f,K.ew,f,f,new C.cGE(a2),f,f,f,"Fechar boletim",f),B.h,f,f,new A.t(w,f,f,f,f,f,B.ag),f,f,f,f,f,f,f,f))
m.push(A.bb(f,new A.cb(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aY,B.P,d,f,f),B.l),B.aw,A.cp(!1,new A.B(D.b6U,A.G(a0,B.i,f,B.d,B.e,0,f),f),B.W,!0),D.fka),f,f,0,0,0,f))
if(g.a.c.w.length>1){d=A.a([],x.X)
for(a0=g.a.c.w,w=a0.length,i=0;i<a0.length;a0.length===w||(0,A.K)(a0),++i){h=a0[i]
l=h.d
if(l.length===0)l=h.c
k=h.x
d.push(new C.ayc(l,k<=0?8:k))}a0=g.a.c.w.length
a0=a0<=1?0:g.as/(a0-1)
m.push(A.bb(108,new C.aGU(d,a0,new C.cGF(g),B.f,A9.dR,"Cenas do boletim",f),f,f,16,16,f,f))}if(s&&e.a!=="intro"){d=o.b
a0=d?B.dt:B.cj
d=d?B.cx:B.f
d=A.a([new C.a22(a0,d,""+o.a,g.gbgH(),f,f),B.a8,new C.a22(B.fU,B.f,""+n,g.gbjD(),f,f)],q)
if(e.a==="norma"&&B.b.R(e.y,"http"))B.c.v(d,A.a([B.a8,new C.a22(U.hA,B.D,"Ver",new C.cGG(g,e),B.f,f)],q))
m.push(A.bb(132,A.w(d,B.i,f,B.d,B.e,0,B.j),f,f,f,12,f,f))}if(g.Q)m.push(new A.dS(!0,A.cU(g.ga6_(),new C.cGH(g,u,v),f,f),f))
return A.RE(new A.aL(B.Q,f,B.bL,B.u,m,f),D.fdY)}}
C.a22.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cd(v,A.w(A.a([A.v(v,A.an(w.c,w.d,v,v,v,21),B.h,v,v,new A.t(u,v,v,v,v,v,B.ag),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,X.lL,v,v,v)],x.p),B.i,v,B.d,B.e,0,B.j),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,v,!1,B.at)}}
C.Uw.prototype={
J(){return new C.aoT(new A.cq(B.b_,$.aA()),A.a([],x.V))},
c08(){return this.f.$0()}}
C.aoT.prototype={
a2(){this.a7()
this.yg()},
m(){var w=this.d
w.a4$=$.aA()
w.X$=0
this.a_()},
yg(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$yg=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.h9(new C.cNZ(s),null,1000),$async$yg)
case 6:r=e
if(s.c!=null)s.l(new C.cO_(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c!=null)s.l(new C.cO0(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$yg,v)},
OK(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$OK=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.p(f.a.a)
if(J.am(e)===0||r.a.e==null){w=1
break}r.l(new C.cO1(r))
t=4
l=$.b3()
k=l.b
k===$&&A.e()
k=k.gaP().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.r(k,"full_name")}if(C.jA(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.r(k,"full_name")}j=C.jA(k)}else j="Usu\xe1rio"
p=j
l=l.b.a1("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.eP(0,A.a7(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).av(0,"id,autor_nome,texto,created_at").Ns(0),$async$OK)
case 7:o=a1
f.cn(0,B.bO)
r.a.c08()
if(r.c!=null)r.l(new C.cO2(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a2(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cO3(r))
r.c.a0(x.q).f.aR(D.dWC)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$OK,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ad(d,B.fp,n).w
n=A.ad(d,B.Y,n).w
w=x.p
v=A.G(A.a([D.baB,A.be(o,o,o,o,K.ew,o,o,new C.cO4(d),o,o,o,"Fechar",o)],w),B.i,o,B.d,B.e,0,o)
u=A.Ee(B.f.j(0.1),1,o)
if(p.f)t=D.aRP
else{t=p.e.length
t=t===0?D.aRJ:H.fZ(!0,o,o,new C.cO5(p),t,o,B.ac,o,o,B.C,new C.cO6(),!1)}t=A.a1(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.a1(A.d3(o,B.t,!1,o,!0,B.u,o,A.d5(),p.d,o,o,o,o,o,2,A.eq(o,new A.ce(4,A.q(999),B.A),o,Ap.jx,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bQ,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,r,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cO7(p),o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,B.bu,!0,B.ah,o,B.b1,o,o,o,o),1)
s=A.ik(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.P(0,0,0,m.f.d),new A.aa(o,n.a.b*0.72,A.w(A.a([new A.B(D.b6Z,v,o),u,t,A.cp(!0,new A.B(A0.a17,A.G(A.a([r,B.N,Y.yt(o,D.bwP,o,p.a.e!=null&&!p.r?p.gbjG():o,s,"Enviar coment\xe1rio")],w),B.i,o,B.d,B.e,0,o),o),B.W,!1)],w),B.i,o,B.d,B.e,0,B.j),o),o)}}
C.ats.prototype={
aU(){this.ba()
this.c1()
this.h4()},
m(){var w=this,v=w.bY$
if(v!=null)v.U(0,w.gfW())
w.bY$=null
w.a_()}}
C.b52.prototype={}
C.ayc.prototype={
gaq(){return this.a}}
C.aGU.prototype={
A(d){var w,v,u,t,s=this,r=A.a([],x.c)
for(w=s.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
r.push(new C.Oy(t.a,t.b))}return new C.a7Q(r,B.k.K(s.d,0,1),s.e,null,8,22,3,s.y,s.z,null,s.as,null)}}
C.Oy.prototype={
gD(d){return this.b}}
C.a7Q.prototype={
J(){return new C.aj1()},
ke(d){return this.e.$1(d)}}
C.aj1.prototype={
gaAD(){return Math.max(1e-9,B.c.bZ(this.a.c,0,new C.c8l()))},
aAB(d){var w,v,u,t,s,r
for(w=A.h4(this.a.c,0,x.d),v=J.af(w.a),w=w.b,u=new A.fR(v,w),t=0;u.t();){s=u.c
s=s>=0?new A.W(w+s,v.gC(v)):A.ay(A.d7())
r=s.a
t+=s.b.b/this.gaAD()
if(d<t-1e-9)return r}return this.a.c.length-1},
aAC(d,e){var w=B.k.K(d/Math.max(1,e),0,1)
this.e=w
this.a.ke(w)},
aHy(){var w=this
if(!w.d)return
w.l(new C.c8k(w))
w.a.toString},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aw(d).ax,i=l.aAB(l.a.d),h=new C.c8y(l),g=l.a.d,f=Math.min(1,g+0.05),e=Math.max(0,g-0.05)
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
p=P.il(d,Q.dS)
o=l.a
p=A.a1(new A.fe(A.d(o.c[i].a,new A.z(i,x.h),1,B.x,k,k,w,k,k,k),p,k,B.ad,B.ad,new C.c8s(),new C.c8t(),k),1)
o=B.k.a6(o.d*100)
n=j.rx
m=x.p
return A.b5(k,k,k,A.w(A.a([F.lz(new C.c8u(),A.G(A.a([p,B.U,A.d(""+o+"%",k,k,k,k,k,w.c49(n==null?g:n,R.my),k,k,k)],m),B.i,k,B.d,B.e,0,k),k,k,k,q),A.d9(new C.c8v(l,u+t,j))],m),B.as,k,B.d,B.F,0,B.j),!1,k,k,h,k,!0,k,!1,k,k,k,k,k,k,k,k,k,r,k,k,s,k,k,k,k,k,k,k,k,k,k,k,new C.c8w(l,e),k,k,k,k,new C.c8x(l,f),k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,B.S,v)}}
C.aZR.prototype={
aj(b8,b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=b9.b,a7=a4.f,a8=a6/2+(a7+a4.r)/2,a9=b9.a,b0=a9*a4.d,b1=new C.cMk(a4,b0,b9),b2=$.as().r,b3=x.v,b4=A.a([],b3),b5=new A.bs(b2,B.a7,a5,a5,b4),b6=A.a([],b3),b7=new A.bs(b2,B.a7,a5,a5,b6)
for(b2=a4.b,w=A.h4(b2,0,x.d),v=J.af(w.a),w=w.b,u=new A.fR(v,w),a7/=2,t=a4.w/2,s=a4.c,r=x.Z,q=0;u.t();q=n){p=u.c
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
h=new A.bs(j,B.a7,a5,a5,i)
g=a8-k
i.push(new A.ci(m,g))
h.bE()
f=new A.b2(m,a8-b1.$1(m)+k)
i.push(f)
e=h.f
if(e!=null)f.by(e)
h.bE()
f=m+k
e=new A.eF(m,a8-b1.$1(m),f,a8-b1.$1(m))
i.push(e)
d=h.f
if(d!=null)e.by(d)
h.bE()
a0=Math.max(1,B.k.eu(p/4))
for(p-=2*k,a1=1;a1<a0;++a1){a2=f+p*a1/a0
e=new A.b2(a2,a8-b1.$1(a2))
i.push(e)
d=h.f
if(d!=null)e.by(d)
h.bE()}p=l-k
e=new A.b2(p,a8-b1.$1(l))
i.push(e)
d=h.f
if(d!=null)e.by(d)
h.bE()
e=new A.eF(l,a8-b1.$1(l),l,a8-b1.$1(l)+k)
i.push(e)
d=h.f
if(d!=null)e.by(d)
h.bE()
e=new A.b2(l,g)
i.push(e)
d=h.f
if(d!=null)e.by(d)
h.bE()
p=new A.eF(l,a8,p,a8)
i.push(p)
e=h.f
if(e!=null)p.by(e)
h.bE()
p=new A.b2(f,a8)
i.push(p)
f=h.f
if(f!=null)p.by(f)
h.bE()
p=new A.eF(m,a8,m,g)
i.push(p)
g=h.f
if(g!=null)p.by(g)
h.bE()
p=new A.dw()
i.push(p)
g=h.f
if(g!=null)p.by(g)
h.bE()
if(m<b0){p=h.b
g=h.c
f=A.iy(i,!0,r)
p=new A.VZ(new A.bs(j,p,g,a5,f),B.G,a5)
b4.push(p)
g=b5.f
if(g!=null)p.by(g)
b5.bE()}if(l>b0){p=h.b
g=h.c
i=A.iy(i,!0,r)
p=new A.VZ(new A.bs(j,p,g,a5,i),B.G,a5)
b6.push(p)
j=b7.f
if(j!=null)p.by(j)
b7.bE()}}$.as()
a7=A.aE()
a7.r=a4.y.gB(0)
b8.b7(b7,a7)
a7=b8.c
J.bG(a7.save())
a7.clipRect(A.hy(new A.ac(0,0,b0,a6)),$.lL()[1],!0)
a6=A.aE()
b2=a4.x
a6.r=b2.gB(b2)
b8.b7(b5,a6)
a7.restore()
a7=b1.$1(b0)
a9-=2.5
a3=A.d6(new A.ac(B.k.K(b0,2.5,a9)-2.5,a8-(a7+6)+3,B.k.K(b0,2.5,a9)+2.5,a8+3),A5.SG)
a9=a3.d9(2)
a7=A.aE()
a7.r=a4.z.gB(0)
b8.b9(a9,a7)
a7=A.aE()
a7.r=b2.gB(b2)
b8.b9(a3,a7)},
bm(d){return!0}}
var z=a.updateTypes(["C(od)","C(nc)","a6<~>()","c(od)","nc(U<@,@>)","O(O,od)","c(nc)","~()","p(ru,ru)","od(U<@,@>)","U<c,@>(od)","a6<~>({forcar:C})","p(nc,nc)","bC(U<c,ru>)","U<c,@>(nc)","~([C?])","Uw(A)","Tj(U<@,@>)","O(O,Oy)","n6(A,O,h?)"])
C.dWn.prototype={
$1(d){return d>=0&&d<this.a},
$S:36}
C.bFj.prototype={
$1(d){A.c7(d)
return d==null?null:B.k.ab(d)},
$S:417}
C.dRi.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dE(2000,1,1,0,0,0)
w=d.f
return v.ac(0,w==null?A.dE(2000,1,1,0,0,0):w)},
$S:z+8}
C.dZb.prototype={
$1(d){return B.b.ac(d,this.a)<=0},
$S:1}
C.dZc.prototype={
$2(d,e){return B.b.ac(e,d)},
$S:58}
C.e5b.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dXe.prototype={
$1(d){return d.a==="norma"&&B.b.R(d.r,"http")},
$S:z+0}
C.dXf.prototype={
$1(d){return d.r},
$S:z+3}
C.c4Y.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cL(d,o,n),l=C.jA(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cL(j.a(m.h(0,r)),o,n):B.bJ,h=C.jA(m.h(0,"audio_url")),g=C.jA(m.h(0,"imagem_url"))
o=C.jA(m.h(0,q)).length===0?"generico":C.jA(m.h(0,q))
n=C.jA(m.h(0,p)).length===0?C.jA(m.h(0,q)):C.jA(m.h(0,p))
j=C.jA(m.h(0,"titulo"))
w=C.jA(m.h(0,"texto"))
v=h.length===0?"":A.lk(h)
u=g.length===0?"":A.lk(g)
t=C.jA(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jA(m.h(0,"cor_hex"))
s=A.c7(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.od(k,o,n,j,w,v,u,t,s,C.jA(m.h(0,"url_fonte")),C.jA(i.h(0,"autor")),C.jA(i.h(0,"licenca")))},
$S:z+9}
C.c4Z.prototype={
$1(d){return d.aJ()},
$S:z+10}
C.d3o.prototype={
$1(d){var w=this.a
if(d.b===w.gaCg())w=w.ghN()==="todos"||d.x===w.ghN()
else w=!1
return w},
$S:z+1}
C.d3p.prototype={
$2(d,e){return B.m.ac(B.c.cc(B.vC,d.x),B.c.cc(B.vC,e.x))},
$S:z+12}
C.d3e.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.d3d(w,d))},
$S:z+13}
C.d3d.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d3f.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.d3g.prototype={
$0(){var w=this.a,v=J.fs(x.j.a(B.R.bw(0,this.b,null)),x.f)
v=A.eO(v,new C.d3c(),v.$ti.i("M.E"),x.I)
v=A.I(v,A.N(v).i("M.E"))
w.f=v
w.w=!1},
$S:0}
C.d3c.prototype={
$1(d){return C.epB(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d3h.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d3i.prototype={
$1(d){return C.epB(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d3j.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+1}
C.d3k.prototype={
$1(d){return d.aJ()},
$S:z+14}
C.d3l.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.d3m.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.d3n.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bB(w.f)},
$S:0}
C.d39.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.d3a.prototype={
$1(d){return C.jA(J.r(d,"titulo")).length>10},
$S:16}
C.d3b.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.d2P.prototype={
$1(d){var w=this.a
if(w.c!=null)w.azk(this.b,w.a.e,!0)},
$S:5}
C.d2S.prototype={
$3(d,e,f){var w=null,v=this.b
return A.bE(w,B.L,new C.amY(v,J.r(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1349}
C.d2T.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.ds(B.ax,e,t)
v=x.L
u=x.t
return new A.dK(w,!1,A.hj(A.ly(B.v,new A.aL(B.Q,t,B.bL,B.u,A.a([g,new A.dS(!0,A.cU(w,new C.d2R(w),t,t),t)],x.p),t),t,new A.aY(w,new A.aM(0.94,1,u),u.i("aY<bt.T>"))),new A.aY(w,new A.aM(D.djO,B.G,v),v.i("aY<bt.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:195}
C.d2R.prototype={
$2(d,e){var w=null
return new A.cb(new A.t(w,w,w,w,w,new A.js(B.v,0.5,B.P,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.K],x.W),w,w),B.l),B.aw,w,D.fdi)},
$S:344}
C.d2U.prototype={
$1(d){var w=0,v=A.m(x.a),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.VB(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.d2Q(s,t))
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:260}
C.d2Q.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d35.prototype={
$3(d,e,f){return D.b2W},
$S:125}
C.d36.prototype={
$0(){return I.oO(this.a,null)},
$S:0}
C.d38.prototype={
$0(){var w=this.a,v=this.b
if(w.ghN()===v.a)return
w.l(new C.d37(w,v))},
$S:0}
C.d37.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.d2V.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d2W.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d2X.prototype={
$1(d){return d.w},
$S:z+3}
C.d2Z.prototype={
$0(){return this.a.bjC(this.b)},
$S:0}
C.d2Y.prototype={
$3(d,e,f){var w=null
return A.e1(C.ed3(this.a.x),B.v,w,276,w,w,w,!1,B.b5,B.b3,!1,w,w,w,w,w)},
$S:342}
C.d31.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+1}
C.d32.prototype={
$1(d){return d.b},
$S:z+6}
C.d34.prototype={
$2(d,e){return B.N},
$S:11}
C.d33.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.em(o+"T12:00:00"),m=q.a,l=o===m.gaCg(),k=o===q.c
if(l)w=C.vS(m.ghN()==="todos"?"noticias":m.ghN())
else w=B.y
v=A.q(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ai(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.agt[A.n2(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ae(p,p,l?B.f:B.a6,p,p,p,p,p,p,p,p,10,p,p,B.V,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.dm(n),p,1,p,p,p,D.e10,p,p,p)
if(q.d.k(0,o))r=l?B.f:M.kA
else r=B.K
return A.cd(p,A.v(p,A.w(A.a([t,s,A.v(p,p,B.h,p,p,new A.t(r,p,p,p,p,p,B.ag),p,6,p,p,p,p,p,6)],x.p),B.i,p,B.ap,B.e,0,B.j),B.h,p,p,new A.t(w,p,u,v,p,p,B.l),p,p,p,p,Aj.N3,p,p,56),B.E,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d30(m,o),p,p,p,p,p,p,p,p,p,p,p,!1,B.at)},
$S:360}
C.d30.prototype={
$0(){var w=this.a
return w.l(new C.d3_(w,this.b))},
$S:0}
C.d3_.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d3r.prototype={
$0(){return this.a.pf(!0)},
$S:2}
C.d3q.prototype={
$1(d){return d.x},
$S:z+6}
C.cGt.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gIM()
u=v.x
u===$&&A.e()
u=B.dC.aa(0,B.k.K(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.eW(C.f2J(s.as,v.x),e,D.fjL,1+(t-1)*this.b,null,null)},
$S:61}
C.cGs.prototype={
$3(d,e,f){return A.fp(A.f2(f,new A.x(0,(1-e)*18)),null,e)},
$S:91}
C.cGJ.prototype={
$1(d){var w,v
if(d.b===B.mP){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.alc(!0)
v=w.as
if(v<w.a.c.w.length-1)w.OL(v+1)
else if(w.c!=null){w.l(new C.cGI(w))
w.Tn()
w.qZ()}}},
$S:209}
C.cGI.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cGv.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cGw.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cGu(w))},
$S:0}
C.cGu.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cGe.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.alc(!0)
w=v.as+1
if(w<v.a.c.w.length)v.OL(w)
else{v.l(new C.cGd(v))
v.qZ()}},
$S:0}
C.cGd.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cGx.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cGi.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cGp.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("boletim_likes").av(0,"scene_index,user_id").a8("boletim_id",this.a).bi(0,"scene_index",!0).bi(0,"user_id",!0).cO(d,e)},
$S:28}
C.cGq.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("boletim_comentarios").av(0,"id,scene_index").a8("boletim_id",this.a).bi(0,"scene_index",!0).bi(0,"id",!0).cO(d,e)},
$S:28}
C.cGr.prototype={
$0(){var w=this.a,v=w.fr
v.a9(0)
v.v(0,this.b)
w=w.fx
w.a9(0)
w.v(0,this.c)},
$S:0}
C.cGf.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uj(u,!t))},
$S:0}
C.cGg.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uj(u,!t))},
$S:0}
C.cGh.prototype={
$0(){var w=this.a,v=this.b
w.fr.n(0,w.as,v)
return v},
$S:0}
C.cGc.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Uw(A.n(v==null?"":v),w.as,w.dy,new C.cGb(w),null)},
$S:z+16}
C.cGb.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cGa(w))},
$S:0}
C.cGa.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.n(0,v,(w==null?0:w)+1)},
$S:0}
C.cGk.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cGl.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cGm.prototype={
$0(){return this.a.NT(this.b.y)},
$S:0}
C.cGo.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aL(B.Q,null,B.bL,B.u,w,null)},
$S:142}
C.cGn.prototype={
$3(d,e,f){var w=null
return A.i0(y.e,B.v,960,new C.cGj(),B.b3,!1,w,w,w,w,w,B.cl,w)},
$S:342}
C.cGj.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.Zb,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cGy.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.D,0.35)
v.toString
return new A.cb(new A.t(w,w,w,w,w,new A.aZ(B.aQ,B.aY,B.P,A.a([v,B.L],x.W),w,w),B.l),B.aw,w,w)},
$S:125}
C.cGz.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.a_8,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cGA.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.a_8,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cGB.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.Zb,w,w,w,w,w,w,w,w,w,w)},
$S:46}
C.cGC.prototype={
$0(){var w=this.a
return w.OL(w.as-1)},
$S:0}
C.cGD.prototype={
$0(){var w=this.a
return w.OL(w.as+1)},
$S:0}
C.cGE.prototype={
$0(){return I.oO(this.a,null)},
$S:0}
C.cGF.prototype={
$1(d){var w=this.a
return w.OL(B.k.a6(d*(w.a.c.w.length-1)))},
$S:47}
C.cGG.prototype={
$0(){return this.a.NT(this.b.y)},
$S:0}
C.cGH.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga6_().x
r===$&&A.e()
w=D.b23.aa(0,r)
v=A.ad(d,B.Y,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.f2(new A.cb(new A.t(s,s,s,s,s,new A.aZ(B.a2,B.aE,B.P,A.a([B.K,r,r,B.K],x.W),D.cEs,s),B.l),B.aw,s,s),new A.x((-1+2*w)*v.a.a,0))
r=B.k.K(u,0,1)
t=x.p
return new A.aL(B.Q,s,B.bL,B.u,A.a([v,A.aQ(A.fp(A.eW(B.v,A.w(A.a([A.d(C.fco(this.c),s,s,s,s,s,A.ae(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.V,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.i,s,B.d,B.F,0,B.j),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:54}
C.cNZ.prototype={
$2(d,e){var w,v=$.b3().b
v===$&&A.e()
w=this.a
return v.a1("boletim_comentarios").av(0,"id,autor_nome,texto,created_at").a8("boletim_id",w.a.c).a8("scene_index",w.a.d).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
C.cO_.prototype={
$0(){var w=this.a,v=J.fs(this.b,x.f)
v=A.eO(v,new C.cNY(),v.$ti.i("M.E"),x.Q)
v=A.I(v,A.N(v).i("M.E"))
w.e=v
w.f=!1},
$S:0}
C.cNY.prototype={
$1(d){return C.epH(J.cL(d,x.N,x.z))},
$S:z+17}
C.cO0.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cO1.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cO2.prototype={
$0(){var w=this.a
B.c.ew(w.e,0,C.epH(J.cL(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cO3.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cO4.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cO6.prototype={
$2(d,e){return B.z},
$S:11}
C.cO5.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.G(A.a([A1.Iw(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,T.bY,w,w,w),w,w,w,18),B.ae,A.a1(A.w(A.a([A.d(u,w,w,w,w,w,B.iE,w,w,w),B.aN,A.d(v.c,w,w,w,w,w,D.e06,w,w,w)],t),B.n,w,B.d,B.e,0,B.j),1)],t),B.n,w,B.d,B.e,0,w)},
$S:1355}
C.cO7.prototype={
$1(d){return this.a.OK()},
$S:3}
C.c8l.prototype={
$2(d,e){return d+e.b},
$S:z+18}
C.c8k.prototype={
$0(){return this.a.d=!1},
$S:0}
C.c8y.prototype={
$1(d){var w=this.a
return w.a.c[w.aAB(d)].a+", "+B.k.a6(d*100)+"%"},
$S:132}
C.c8x.prototype={
$0(){return this.a.a.ke(this.b)},
$S:0}
C.c8w.prototype={
$0(){return this.a.a.ke(this.b)},
$S:0}
C.c8u.prototype={
$3(d,e,f){return A.f2(f,new A.x(0,4*(1-e)))},
$C:"$3",
$R:3,
$S:52}
C.c8t.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aL(B.a2,null,B.X,B.u,w,null)},
$S:142}
C.c8s.prototype={
$2(d,e){var w=x.L
return new A.dK(e,!1,A.hj(d,new A.aY(x.o.a(e),new A.aM(D.djP,B.G,w),w.i("aY<bt.T>")),null,!0),null)},
$S:69}
C.c8v.prototype={
$2(d,e){var w=null,v=this.a,u=Math.max(44,this.b+12),t=v.d,s=t?1:0
t=t?$.HR():$.b89()
return A.cd(B.bs,new A.aa(w,u,F.lz(new C.c8o(v,this.c),w,w,w,t,s),w),B.E,!1,w,w,w,v.gbFD(),new C.c8p(v,e),new C.c8q(v),w,new C.c8r(v,e),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
$S:258}
C.c8p.prototype={
$1(d){var w=this.a
w.l(new C.c8m(w))
w.aAC(d.b.a,this.b.b)},
$S:168}
C.c8m.prototype={
$0(){return this.a.d=!0},
$S:0}
C.c8r.prototype={
$1(d){return this.a.aAC(d.b.a,this.b.b)},
$S:30}
C.c8q.prototype={
$1(d){return this.a.aHy()},
$S:39}
C.c8o.prototype={
$3(d,e,f){var w=this.a,v=w.a.d
return F.lz(new C.c8n(w,e,this.b),null,null,null,$.Dw(),v)},
$C:"$3",
$R:3,
$S:z+19}
C.c8n.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=r.a.c,p=r.gaAD(),o=B.k.K(e,0,1)
r=r.a
w=r.r
v=r.w
u=r.x
t=r.y
r=r.z
return A.cH(s,s,s,new C.aZR(q,p,o,this.b,w,v,u,t,r,this.c.k2,s),B.aA)},
$C:"$3",
$R:3,
$S:83}
C.cMk.prototype={
$1(d){var w=(d-this.b)/(this.c.a*0.11),v=this.a
return v.f+v.r*v.e*Math.exp(-w*w)},
$S:4};(function aliases(){var w=C.ats.prototype
w.bal=w.m})();(function installTearOffs(){var w=a.installInstanceTearOff,v=a._instance_0u
w(C.apJ.prototype,"gbjF",0,0,null,["$1$forcar","$0"],["pf","yg"],11,0,0)
var u
w(u=C.amZ.prototype,"gaNr",0,0,null,["$1","$0"],["aNs","Tn"],15,0,0)
v(u,"gbgc","BS",2)
v(u,"gbgH","Of",2)
v(u,"gbjD","bjE",7)
v(C.aoT.prototype,"gbjG","OK",2)
v(C.aj1.prototype,"gbFD","aHy",7)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bA,[C.dWn,C.bFj,C.dZb,C.e5b,C.dXe,C.dXf,C.c4Y,C.c4Z,C.d3o,C.d3e,C.d3c,C.d3i,C.d3j,C.d3k,C.d39,C.d3a,C.d2P,C.d2S,C.d2T,C.d2U,C.d35,C.d2V,C.d2W,C.d2X,C.d2Y,C.d31,C.d32,C.d3q,C.cGs,C.cGJ,C.cGc,C.cGk,C.cGn,C.cGj,C.cGy,C.cGz,C.cGA,C.cGB,C.cGF,C.cNY,C.cO7,C.c8y,C.c8u,C.c8p,C.c8r,C.c8q,C.c8o,C.c8n,C.cMk])
u(A.S,[C.ru,C.od,C.nc,C.Tj,C.ayc,C.Oy])
u(A.cj,[C.dRi,C.dZc,C.d3p,C.d3b,C.d2R,C.d34,C.d33,C.cGt,C.cGp,C.cGq,C.cGl,C.cGo,C.cGH,C.cNZ,C.cO6,C.cO5,C.c8l,C.c8t,C.c8s,C.c8v])
u(A.R,[C.zq,C.amY,C.Uw,C.a7Q])
u(A.Z,[C.b52,C.ats,C.aoT,C.aj1])
t(C.apJ,C.b52)
u(A.c3,[C.d3d,C.d3f,C.d3g,C.d3h,C.d3l,C.d3m,C.d3n,C.d2Q,C.d36,C.d38,C.d37,C.d2Z,C.d30,C.d3_,C.d3r,C.cGI,C.cGv,C.cGw,C.cGu,C.cGe,C.cGd,C.cGx,C.cGi,C.cGr,C.cGf,C.cGg,C.cGh,C.cGb,C.cGa,C.cGm,C.cGC,C.cGD,C.cGE,C.cGG,C.cO_,C.cO0,C.cO1,C.cO2,C.cO3,C.cO4,C.c8k,C.c8x,C.c8w,C.c8m])
t(C.amZ,C.ats)
u(A.T,[C.a22,C.aGU])
t(C.aZR,A.by)
w(C.ats,A.iP)
v(C.b52,A.hG)})()
A.bk(b.typeUniverse,JSON.parse('{"amY":{"R":[],"h":[]},"Uw":{"R":[],"h":[]},"zq":{"R":[],"h":[]},"apJ":{"Z":["zq"],"hG":[]},"amZ":{"Z":["amY"]},"a22":{"T":[],"h":[]},"aoT":{"Z":["Uw"]},"aGU":{"T":[],"h":[]},"a7Q":{"R":[],"h":[]},"aj1":{"Z":["a7Q"]},"aZR":{"by":[],"aR":[]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.D
return{o:w("ca<O>"),y:w("od"),d:w("Oy"),s:w("o<od>"),X:w("o<ayc>"),c:w("o<Oy>"),W:w("o<F>"),v:w("o<dI>"),T:w("o<c>"),p:w("o<h>"),K:w("o<nc>"),V:w("o<Tj>"),Y:w("L<nc>"),j:w("L<@>"),m:w("U<c,ru>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("dd"),a:w("bC"),C:w("S"),Z:w("dI"),k:w("ru"),i:w("+count,mine(p,C)"),N:w("c"),L:w("aM<x>"),t:w("aM<O>"),O:w("z<c>"),h:w("z<p>"),_:w("ed<p>"),l:w("h"),I:w("nc"),Q:w("Tj"),q:w("fE"),b:w("O"),z:w("@"),S:w("p"),g:w("L<@>?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aCk=new A.ev(-0.35,0.25)
D.aCq=new A.ev(-0.35,-0.2)
D.aCs=new A.ev(0.35,0.25)
D.aCy=new A.ev(0.35,-0.2)
D.aHZ=new C.od("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aJ9=new A.aF(0,460,0,1/0)
D.epl=new A.H("Seja o primeiro a comentar.",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRJ=new A.d1(B.v,null,null,D.epl,null)
D.egJ=new A.H("Carregando...",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRP=new A.d1(B.v,null,null,D.egJ,null)
D.esN=new A.H("Este boletim ainda n\xe3o tem cenas.",null,B.bu,null,null,null,null,null,null,null,null)
D.aS6=new A.d1(B.v,null,null,D.esN,null)
D.Zb=new A.F(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.a_8=new A.F(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aY5=new A.F(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b23=new A.hB(0.7,0,0.3,1)
D.aVc=new A.F(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cqO=w([B.fd,B.oW,D.aVc],x.W)
D.c4k=new A.aZ(B.n2,B.hq,B.P,D.cqO,null,null)
D.aLz=new A.t(null,null,null,null,null,D.c4k,B.l)
D.b2W=new A.cb(D.aLz,B.aw,null,null)
D.b6U=new A.P(16,10,8,14)
D.b6Z=new A.P(16,12,8,10)
D.b7t=new A.P(16,6,16,4)
D.b8T=new A.P(24,72,24,16)
D.efK=new A.H("Coment\xe1rios",null,A2.dM,null,null,null,null,null,null,null,null)
D.baB=new A.aN(1,B.O,D.efK,null)
D.bvG=new A.a8(B.iT,15,B.f,null,null,null)
D.bsK=new A.ah(983367,"MaterialIcons",!0)
D.bwP=new A.a8(D.bsK,18,B.f,null,null,null)
D.brU=new A.ah(61974,"MaterialIcons",!1)
D.byr=new A.a8(D.brU,28,B.a6,null,null,null)
D.bsF=new A.ah(63509,"MaterialIcons",!1)
D.bz0=new A.a8(D.bsF,18,B.bh,null,null,null)
D.bzD=new A.a8(B.iT,13.5,B.a6,null,null,null)
D.cBl=w([],x.s)
D.QM=w([],x.K)
D.cEs=w([0,0.4,0.6,1],A.D("o<O>"))
D.dIf=new A.aK("todos","Todos",Ad.yZ)
D.dKe=new A.aK("juridico","Leis",B.cb)
D.dIx=new A.aK("noticias","Not\xedcias",B.eh)
D.dI9=new A.aK("concursos","Concursos",B.co)
D.cLW=w([D.dIf,D.dKe,D.dIx,D.dI9],A.D("o<+(c,c,ah)>"))
D.agt=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.djO=new A.x(0,0.07)
D.djP=new A.x(0,0.45)
D.SJ=new A.Uj(0,!1)
D.buO=new A.a8(B.dV,12,M.kA,null,null,null)
D.aZY=new A.F(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e7x=new A.u(!0,D.aZY,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejm=new A.H("Visto",null,D.e7x,null,null,null,null,null,null,null,null)
D.cX_=w([D.buO,Ag.TK,D.ejm],x.p)
D.dO5=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cX_,null)
D.eoC=new A.H("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dWo=new A.ew(D.eoC,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ehK=new A.H("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dWC=new A.ew(D.ehK,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ela=new A.H("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dWL=new A.ew(D.ela,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.etC=new A.H("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dWO=new A.ew(D.etC,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.elU=new A.H("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dWW=new A.ew(D.elU,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.efx=new A.H("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dX2=new A.ew(D.efx,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e06=new A.u(!0,B.f2,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e10=new A.u(!0,B.f,null,null,null,null,19,B.al,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1O=new A.u(!0,B.jk,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1R=new A.u(!0,B.f,null,null,null,null,10.5,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6h=new A.u(!0,B.f,null,null,null,null,10.5,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6m=new A.u(!0,B.a6,null,null,null,null,10.5,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6u=new A.u(!0,B.a6,null,null,null,null,12,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eef=new A.u(!0,B.bZ,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aW0=new A.F(1,0.996078431372549,0.9529411764705882,0.7803921568627451,B.p)
D.e8G=new A.u(!0,D.aW0,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehr=new A.H("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e8G,B.I,null,null,null,null,null,null,null)
D.fct=new A.z("boletim-cena-imagem-topo",x.O)
D.fd6=new A.z("boletins-capa-hero",x.O)
D.fdi=new A.z("boletim-entrada-luz",x.O)
D.fdO=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.fdY=new A.z("boletim-player-tela-toda",x.O)
D.fe9=new A.z("boletim-abertura-capa-tipo",x.O)
D.fgz=new A.z("boletins-faixa-datas",x.O)
D.fjL=new A.z("boletim-ken-burns",x.O)
D.fka=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fki=new A.z("boletins-painel-onda",x.O)
D.flg=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fmn=new A.z("boletins-selo-horario",x.O)
D.fmt=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["YcIm8eDJJOtOLDvbeAB1Uu5fFjk="]=a.current})($__dart_deferred_initializers__);