((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,G,Y,Z,A_,M,A0,N,A1,A2,O,Q,F,B={
kh(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
e3X(d){var x
switch(d){case"vigente":x="Vigente"
break
case"cancelada":x="Cancelada"
break
case"alterada":x="Alterada e vigente"
break
case"superada":x="Superada"
break
case"parcialmente_cancelada":x="Parte cancelada"
break
case"pendente_publicacao":x="Pendente de publica\xe7\xe3o"
break
default:x=d.length===0?"Sem situa\xe7\xe3o":d
break}return x},
esg(d){var x
switch(d){case"vigente":x=A0.bF
break
case"cancelada":x=C.cZ
break
case"alterada":x=C.bh
break
case"superada":x=A1.jo
break
case"parcialmente_cancelada":x=C.c0
break
case"pendente_publicacao":x=C.cq
break
default:x=C.a6
break}return x},
ePZ(d){return B.ePY(d)},
ePY(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.Q(d),l=m.h(d,"artigos_relacionados"),k=B.kh(m.h(d,"tribunal")),j=B.kh(m.h(d,"tipo")).length===0?"sumula":B.kh(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?C.k.ab(i):A.ba(B.kh(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?C.k.ab(x):A.ba(B.kh(x),null)
w=B.kh(m.h(d,"titulo"))
v=B.kh(m.h(d,"enunciado"))
u=B.kh(m.h(d,n)).length===0?"vigente":B.kh(m.h(d,n))
t=B.kh(m.h(d,"observacao"))
s=B.kh(m.h(d,"data_publicacao"))
r=B.kh(m.h(d,"referencia"))
q=B.kh(m.h(d,"fonte_url"))
p=B.kh(m.h(d,"orgao"))
m=B.kh(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bI(l,B.f8a(),y.N).bI(0,new B.bRW())
o=A.I(o,o.$ti.i("M.E"))}else o=C.t
return new B.FA(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
eYo(d){var x,w,v,u,t,s,r=A.a([],y.k)
for(x=0;x<12;++x){w=D.QY[x]
v=w.a
if(C.b.R(v,"SUMULAS")&&w.f!=null){u=w.f
u.toString
t=w.r
s=S.eyv(d,t,u)
if(s!=null)r.push(new B.mz(v,w.b,w.c,w.d,w.e,u,t,w.w,w.x,w.y,s.b,s.a,w.as))
else r.push(w)}else r.push(w)}return r},
ebT(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.a8("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.a8("tipo",C.c.gN(w))
else if(v>1)x=x.hy("tipo",w)
if(h.length!==0)x=x.a8("situacao",h)
if(g.length!==0)x=x.a8("ramo",g)
u=C.b.p(e)
if(u.length!==0){t=A.ba(u,null)
if(t!=null){v=A.n(t)
x=x.jb("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a4(u,"%"," ")
v=A.a4(v,","," ")
v=A.a4(v,"("," ")
v=A.a4(v,")"," ")
s=C.b.p(A.a4(v,"*"," "))
if(s.length!==0)x=x.jb("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
auv(d,e,f,g,h,i,j){var x=0,w=A.m(y.h),v,u,t,s,r,q,p
var $async$auv=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:r=$.b3().b
r===$&&A.e()
u=B.ebT(r.a1("sumulas").av(0,"id"),d,e,g,h,i,j).l0(0,C.k5).aB(0,C.ds)
x=3
return A.b(u,$async$auv)
case 3:t=l
r=B.ebT(r.a1("sumulas").av(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).bi(0,"tribunal",!0).bi(0,"tipo",!0).uK(0,"numero",!0,!1).uK(0,"numero_proposta",!0,!1).cO(f,f+50-1).aB(0,C.ds)
q=J
p=y.j
x=4
return A.b(r,$async$auv)
case 4:r=q.dA(p.a(l),y.P)
u=A.N(r).i("ab<b7.E,FA>")
s=A.I(new A.ab(r,B.f89(),u),u.i("at.E"))
v=new A.aXO(s,A.ef(J.eEI(t)))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$auv,w)},
dTi(d){var x=0,w=A.m(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dTi=A.i(function(a0,a1){if(a0===1)return A.j(a1,w)
for(;;)switch(x){case 0:i=d.a
h=$.etU.h(0,i)
g=$.etV.h(0,i)
if(h!=null&&g!=null&&new A.aD(Date.now(),0,!1).c7(g).a<18e8){v=h
x=1
break}u=$.b3().b
u===$&&A.e()
t=A.ar(y.N)
s=y.j,r=y.P,q=0
case 3:p=q+1000
o=B.ebT(u.a1("sumulas").av(0,"ramo"),"",d,"","","","").cO(q,p-1).aB(0,C.ds)
f=J
e=s
x=6
return A.b(o,$async$dTi)
case 6:n=f.dA(e.a(a1),r)
for(o=A.N(n),m=new A.b9(n,n.gD(n),o.i("b9<b7.E>")),o=o.i("b7.E");m.t();){l=m.d
l=J.r(l==null?o.a(l):l,"ramo")
k=l==null?null:C.b.p(J.a_(l))
if(k==null)k=""
if(k.length!==0)t.E(0,k)}if(n.gD(n)<1000){x=5
break}case 4:q=p
x=3
break
case 5:j=A.I(t,t.$ti.c)
C.c.em(j)
$.etU.n(0,i,j)
$.etV.n(0,i,new A.aD(Date.now(),0,!1))
v=j
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dTi,w)},
b5F(d){var x=0,w=A.m(y.l),v,u,t,s
var $async$b5F=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=$.es2.h(0,d)
s=$.es3.h(0,d)
if(t!=null&&s!=null&&new A.aD(Date.now(),0,!1).c7(s).a<6e8){v=t
x=1
break}x=3
return A.b(B.auu(d),$async$b5F)
case 3:u=f
$.es2.n(0,d,u)
$.es3.n(0,d,new A.aD(Date.now(),0,!1))
v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b5F,w)},
auu(d){var x=0,w=A.m(y.l),v,u,t
var $async$auu=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&A.e()
u=new B.dPj(u)
case 3:switch(d){case"PRONTAS_STF":x=5
break
case"PRONTAS_STJ":x=6
break
case"INFORMATIVOS_STF":x=7
break
case"INFORMATIVOS_STJ":x=8
break
case"TESES_STF":x=9
break
case"TESES_STJ":x=10
break
default:x=4
break}break
case 5:case 6:t=J
x=11
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",C.b.cU(d,"STF")?"STF":"STJ"),$async$auu)
case 11:u=t.bI(f,new B.dPg(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(C.b.cU(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque",!1,"edicao"),$async$auu)
case 12:u=t.bI(f,new B.dPh(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",C.b.cU(d,"STF")?"STF":"STJ"),$async$auu)
case 13:u=t.bI(f,new B.dPi(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$auu,w)},
ebb(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dYB
break A}if("PRONTAS_STJ"===w){x=D.dYC
break A}if("TESES_STF"===w){x=C.Uk
break A}if("TESES_STJ"===w){x=C.Ul
break A}x=C.b.R(w,"SUMULAS")
if(x){x=new B.b1Q(e,"",null)
break A}x=new B.apR(e,"",null)
break A}x=A.bm(new B.dOk(x),null,y.z)
A.ag(d,!1).al(x)},
erx(d){var x=null,w=y.d,v=A.I(new A.X(D.QY,new B.dOq(),w),w.i("M.E"))
A.dL(C.y,x,new B.dOr(v,d),x,d,!0,!0,!0,C.HR,x,x,!1,!1,y.H)},
eti(d,e){var x,w,v=null,u=C.y.j(0.7),t=A.q(16),s=A.ai(C.f.j(0.12),1),r=A.q(16),q=A.an(d.e,d.as,v,v,v,26),p=A.d(d.b,v,1,C.x,v,v,F.e9,v,v,v),o=d.z
if(o>0){x=d.Q
w=d.c
o=""+o+" s\xfamulas \xb7 "
o=x==null?o+w:o+A.n(x)+" com \xe1udio \xb7 "+w}else o=d.c
x=y.p
return A.v(v,A.aG(!1,r,!0,new A.B(C.hy,A.G(A.a([new A.aa(48,48,q,v),C.U,A.a1(A.w(A.a([p,C.cu,A.d(o,v,2,C.x,v,v,Q.fa,v,v,v)],x),C.n,v,C.ap,C.e,0,C.j),1),C.N,U.jE],x),C.i,v,C.d,C.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,e,v,v,v,v,v,v,v),C.h,v,R.tV,new A.t(u,v,s,t,v,v,C.l),v,v,v,C.bN,v,v,v,v)},
f2x(d){var x=null
return A.dL(C.y,x,new B.dV_(d),x,d,!0,!0,!0,C.HR,x,x,!1,!1,y.H)},
eQZ(){return new B.Sg(null)},
FA:function FA(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bRW:function bRW(){},
u1:function u1(d,e,f){this.a=d
this.b=e
this.c=f},
mz:function mz(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.as=p},
dPj:function dPj(d){this.a=d},
dPg:function dPg(){},
dPh:function dPh(){},
dPi:function dPi(){},
dOk:function dOk(d){this.a=d},
dOq:function dOq(){},
dOr:function dOr(d,e){this.a=d
this.b=e},
dOp:function dOp(d,e){this.a=d
this.b=e},
dOn:function dOn(d){this.a=d},
dOo:function dOo(d,e,f){this.a=d
this.b=e
this.c=f},
a2e:function a2e(d,e,f){this.c=d
this.d=e
this.a=f},
aOk:function aOk(d){this.d=d
this.c=this.a=null},
c8f:function c8f(d){this.a=d},
c8e:function c8e(d,e){this.a=d
this.b=e},
c8c:function c8c(){},
c8d:function c8d(d,e,f){this.a=d
this.b=e
this.c=f},
dV_:function dV_(d){this.a=d},
dUZ:function dUZ(d){this.a=d},
dUW:function dUW(d){this.a=d},
dUX:function dUX(d){this.a=d},
dUY:function dUY(d,e){this.a=d
this.b=e},
Sg:function Sg(d){this.a=d},
bWd:function bWd(d){this.a=d},
bWe:function bWe(d){this.a=d},
aVz:function aVz(d,e){this.c=d
this.a=e},
cBE:function cBE(d){this.a=d},
b1Q:function b1Q(d,e,f){this.c=d
this.d=e
this.a=f},
alW:function alW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alX:function alX(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=f
_.x=g
_.y=0
_.z=!0
_.Q=!1
_.as=null
_.at=0
_.ay=_.ax=""
_.c=_.a=null},
cum:function cum(d){this.a=d},
cu3:function cu3(d,e){this.a=d
this.b=e},
cue:function cue(d){this.a=d},
cuf:function cuf(d,e){this.a=d
this.b=e},
cug:function cug(d,e){this.a=d
this.b=e},
cub:function cub(d){this.a=d},
cuc:function cuc(d,e){this.a=d
this.b=e},
cud:function cud(d,e){this.a=d
this.b=e},
cua:function cua(d){this.a=d},
cu2:function cu2(d){this.a=d},
cu1:function cu1(d){this.a=d},
ctW:function ctW(d,e){this.a=d
this.b=e},
ctV:function ctV(){},
ctX:function ctX(d){this.a=d},
ctY:function ctY(d,e){this.a=d
this.b=e},
ctT:function ctT(d){this.a=d},
ctU:function ctU(){},
ctZ:function ctZ(d,e,f){this.a=d
this.b=e
this.c=f},
ctR:function ctR(d,e){this.a=d
this.b=e},
ctS:function ctS(){},
cu_:function cu_(d,e){this.a=d
this.b=e},
ctP:function ctP(d){this.a=d},
ctQ:function ctQ(){},
cu0:function cu0(d,e,f){this.a=d
this.b=e
this.c=f},
ctN:function ctN(d,e){this.a=d
this.b=e},
ctO:function ctO(){},
cui:function cui(d){this.a=d},
cuj:function cuj(d){this.a=d},
cuh:function cuh(){},
cuk:function cuk(d){this.a=d},
cul:function cul(d){this.a=d},
cu5:function cu5(d){this.a=d},
cu6:function cu6(d){this.a=d},
cu4:function cu4(d,e){this.a=d
this.b=e},
cu9:function cu9(d,e){this.a=d
this.b=e},
cu7:function cu7(d,e){this.a=d
this.b=e},
cu8:function cu8(d){this.a=d},
apR:function apR(d,e,f){this.c=d
this.d=e
this.a=f},
b17:function b17(){var _=this
_.e=_.d=$
_.c=_.a=null},
d8F:function d8F(d){this.a=d},
d8G:function d8G(d){this.a=d},
d8E:function d8E(d,e){this.a=d
this.b=e},
d8H:function d8H(d){this.a=d},
d8B:function d8B(d){this.a=d},
d8A:function d8A(d){this.a=d},
d8C:function d8C(d){this.a=d},
d8D:function d8D(d){this.a=d},
d8z:function d8z(d,e){this.a=d
this.b=e},
d8y:function d8y(d){this.a=d},
ay2:function ay2(d){this.a=d},
agv:function agv(d,e){this.c=d
this.a=e},
bXk:function bXk(d){this.a=d},
aJd:function aJd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,R,S,E,T,U,H,A3,A4,I,A5,A6,A7,A8,K,A9,Aa,P,V,W,Ab,Ac,Ad,Ae,Af,Ag,Ah,X,Ai,Aj
J=c[1]
A=c[0]
C=c[2]
L=c[297]
G=c[310]
Y=c[669]
Z=c[321]
A_=c[442]
M=c[450]
A0=c[354]
N=c[447]
A1=c[355]
A2=c[9]
O=c[843]
Q=c[587]
F=c[499]
B=a.updateHolder(c[8],B)
D=c[838]
R=c[350]
S=c[114]
E=c[850]
T=c[841]
U=c[708]
H=c[553]
A3=c[252]
A4=c[113]
I=c[289]
A5=c[242]
A6=c[223]
A7=c[840]
A8=c[842]
K=c[422]
A9=c[313]
Aa=c[441]
P=c[151]
V=c[844]
W=c[178]
Ab=c[204]
Ac=c[845]
Ad=c[846]
Ae=c[848]
Af=c[849]
Ag=c[817]
Ah=c[152]
X=c[839]
Ai=c[559]
Aj=c[847]
B.FA.prototype={
ged(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=C.b.p("S\xfamula Vinculante "+A.n(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=C.b.p("PSV "+A.n(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=C.b.p("S\xfamula "+A.n(x==null?"":x)+" do "+w.a)
break}return x},
gaq(){return this.e}}
B.u1.prototype={
gaq(){return this.a}}
B.mz.prototype={}
B.a2e.prototype={
J(){return new B.aOk(D.QY)}}
B.aOk.prototype={
a2(){this.a7()
S.dYa().b6(new B.c8f(this),y.c)},
A(d){var x,w,v,u=null,t=A.ad(d,C.Y,y.w).w.a.a>=1024?56:16,s=this.a.c,r=A.a([],y.p)
for(x=C.c.gT(this.d),w=new A.jx(x,new B.c8c());w.t();){v=x.gC(0)
r.push(B.eti(v,new B.c8d(this,v,d)))}return A.bw(!0,u,r,s,u,new A.P(t,12,t,32),u,u,C.C,!1)}}
B.Sg.prototype={
A(d){var x=null,w=G.dT(d)?64:x,v=G.dT(d)?A.fc(x,new B.bWd(d)):x
return A.bE(A.eX(A.a([A.be(x,x,x,x,D.a4r,x,x,new B.bWe(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),C.L,x,x,x,x,D.a4j,v,w,x,D.eod,64),C.L,D.fpA,x,x,x)}}
B.aVz.prototype={
A(d){var x,w,v,u,t,s,r,q,p=null,o=A.ad(d,C.Y,y.w).w,n=A.Dj(d),m=this.c
o=A.cO(0,new Ah.a7H(m.y,o.a.a>=1024,p),p,0,0,0)
x=m.as
w=y.O
v=A.cO(0,new A.cb(new A.t(p,p,p,p,p,new A.aZ(C.a2,C.aE,C.P,A.a([A.aI(x,C.D,0.62).j(0.94),A.aI(x,C.D,0.42).j(0.74),x.j(0.3)],w),p,p),C.l),C.aw,p,p),p,0,0,0)
w=A.bb(0,new A.cb(new A.t(p,p,p,p,p,new A.aZ(C.aQ,C.aY,C.P,A.a([x.j(0),x.j(0.88)],w),p,p),C.l),C.aw,p,p),120,p,0,0,p,p)
x=y.p
u=A.G(A.a([new A.dQ(new B.cBE(d),"Voltar",p)],x),C.i,p,C.d,C.e,0,p)
t=A.d(m.x.toUpperCase(),p,p,p,p,p,X.axz,p,p,p)
s=A.d(m.w.toUpperCase(),p,p,p,p,p,A.ae(p,p,C.f.j(0.9),p,p,p,p,p,p,p,p,14,p,p,C.V,p,1.25,!0,p,0.6,p,p,p,p,p,p),p,p,p)
r=m.Q
q=m.c
m=""+m.z
m=r==null?m+" s\xfamulas \xb7 "+q:m+" s\xfamulas \xb7 "+A.n(r)+" com \xe1udio \xb7 "+q
return A.v(p,new A.aL(C.Q,p,C.X,C.u,A.a([o,v,w,A.cp(!1,new A.B(X.a1z,A.w(A.a([u,C.bK,new A.aa(260,p,A.w(A.a([t,C.ai,s,C.ai,A.d(m,p,2,C.x,p,p,A.ae(p,p,C.f.j(0.8),p,p,p,p,p,p,p,p,11,p,p,p,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p)],x),C.n,p,C.d,C.e,0,C.j),p)],x),C.n,p,C.d,C.e,0,C.j),p),C.W,!0)],x),p),C.a1,p,p,Ai.xb,p,n,p,p,p,p,p,p)}}
B.b1Q.prototype={
A(d){var x=null,w=this.c
return A.bE(x,C.L,new B.alW(w,this.d,new B.aVz(w,x),x),x,x,x)}}
B.alW.prototype={
J(){var x=null
return new B.alX(A.iD(0,!0,x,x),A.jF(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
B.alX.prototype={
gC1(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cq(new A.en(x,C.dG,C.cv),$.aA())}return w},
gaDX(){return C.b.p(this.gC1().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.ai(0,new B.cum(x))
x.pq()
x.a0e()},
m(){var x=this,w=x.r
if(w!=null)w.V(0)
x.d.m()
w=x.gC1()
w.a4$=$.aA()
w.X$=0
x.f.m()
x.a_()},
a0e(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q
var $async$a0e=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(B.dTi(t.a.c),$async$a0e)
case 6:s=e
if(t.c!=null)t.l(new B.cu3(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a0e,w)},
pq(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$pq=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new B.cue(s))
u=4
p=s.a.c
o=s.gC1().a.a
n=s.ax
x=7
return A.b(B.auv(o,p,0,s.ay,n,"",""),$async$pq)
case 7:r=e
if(s.c==null||!J.E(l,s.at)){x=1
break}s.l(new B.cuf(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a2(k)
if(s.c==null||!J.E(l,s.at)){x=1
break}s.l(new B.cug(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pq,w)},
RB(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$RB=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.am(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new B.cub(s))
u=4
o=s.a.c
n=J.am(s.w)
m=s.gC1().a.a
l=s.ax
x=7
return A.b(B.auv(m,o,n,s.ay,l,"",""),$async$RB)
case 7:q=e
if(s.c==null||!J.E(r,s.at)){x=1
break}s.l(new B.cuc(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a2(j)
if(s.c==null||!J.E(r,s.at)){x=1
break}s.l(new B.cud(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RB,w)},
aHd(){var x=this
x.gC1().cn(0,C.bO)
x.l(new B.cua(x))
x.pq()},
be1(){var x=null,w=this.c
w.toString
A.dL(C.y,x,new B.cu2(this),x,w,!0,!0,!0,C.HR,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ad(d,C.Y,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new I.dk(u.a.e,t))
x=u.gC1()
w=A.ae(t,t,C.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.be(t,t,t,t,A7.EV,t,t,new B.cui(u),t,t,t,"Limpar busca",t)
v=A.a1(A.d3(t,C.t,!1,t,!0,C.u,t,A.d5(),x,t,t,t,t,t,2,A.eq(t,new A.ce(4,A.q(999),C.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,C.y,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.Pm,t,t,t,t,t,t,v,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,u.f,C.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.cuj(u),t,new B.cuk(u),t,!1,t,t,!1,t,!0,t,C.an,t,t,t,t,t,t,t,t,t,t,t,C.bu,!0,C.ah,t,C.b1,t,C.kj,t,t),1)
x=q?C.ao.j(0.28):C.y
w=A.ai(q?C.ao:C.a0,1)
n.push(new I.dk(new A.B(new A.P(r,14,r,10),A.G(A.a([v,C.N,A.b5(t,!0,t,A.aG(!1,t,!0,A.v(t,A.an(A8.OK,q?K.fO:C.f,t,t,t,22),C.h,t,t,new A.t(x,t,w,t,t,t,C.ag),t,48,t,t,t,t,t,48),C.bb,!0,t,t,t,t,t,t,t,t,t,t,t,u.gbe0(),t,t,t,t,t,t,t),!1,t,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,C.S,t)],o),C.i,t,C.d,C.e,0,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.a1(A.d(x,t,t,t,t,t,Y.J8,t,t,t),1)],o)
if(u.gaDX())x.push(A.du(D.erO,t,t,t,u.gbEK(),t,t))
n.push(new I.dk(new A.B(new A.P(r,4,r,8),A.G(x,C.i,t,C.d,C.e,0,t),t),t))
n.push(u.bqf(r))
n=A4.e6s(u.gal8(),t,I.oh(t,p,C.h6,t,n))
x=u.a.c.as
return new A.aL(C.Q,t,C.X,C.u,A.a([n,A5.I1("sumulas-vade",x,320,new B.cul(u),t,s,p),A6.a7p(D.flx,x,24,p)],o),t)},
a2Y(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(Aa.iQ,A9.kn(C.y,x,w,x,A.ae(x,x,e?O.ZO:C.f,x,x,x,x,x,x,x,x,13,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),new B.cu5(f),x,e,K.fO,new A.bj(A.q(999),C.A),!1,C.bo),x)},
bqf(d){var x,w,v,u=this,t=null
if(u.z){x=y.p
w=A.a([],x)
for(v=0;v<5;++v)w.push(D.dlM)
return new A.iE(new A.P(d,0,d,0),new A.rA(A.aJi(A.a([P.ejj(!0,C.y,t,A.w(w,C.i,t,C.d,C.e,0,C.j),C.ba)],x),!0,!0,!0),t),t)}if(u.as!=null&&J.bB(u.w))return W.a0_(A.aQ(new A.B(H.k8,A.w(A.a([D.byf,C.z,D.ev7,C.M,D.es3,C.J,P.bcR(6,u.gal8(),t,D.eiy,V.Nq,"Tentar de novo")],y.p),C.i,t,C.d,C.F,0,C.j),t),t,t,t),!1)
if(J.bB(u.w))return D.dVQ
x=J.am(u.w)
w=J.am(u.w)<u.y||u.as!=null?1:0
return new A.iE(new A.P(d,0,d,70),new A.rA(new A.pq(new B.cu6(u),x+w,!0,!0,!0,0,A.xN(),t),t),t)},
bn5(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=B.esg(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.ged()
u=B.e3X(l)
t=C.y.j(0.7)
s=A.q(16)
r=A.ai(C.f.j(0.12),1)
q=A.q(16)
p=A.q(12)
o=y.p
p=A.v(m,A.w(A.a([new A.cN(C.aU,C.v,C.h,new A.B(Ac.ys,A.d(x,m,1,m,m,m,D.e9a,m,m,m),m),m),C.aN,A.d(w,m,1,m,m,m,A.ae(m,m,C.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,C.V,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),C.i,m,C.ap,C.e,0,C.j),C.h,m,m,new A.t(m,m,m,p,m,D.c3G,C.l),m,48,m,m,m,m,m,48)
w=A.z8(C.c6,m,m,2,C.x,m,m,!0,m,A.bD(A.a([A.bD(m,m,m,m,m,m,m,m,m,A_.bY,d.ged()),Ad.IN,A.bD(m,m,m,m,m,m,m,m,m,m,d.f)],y.m),m,m,m,m,m,m,m,m,D.e23,m),C.ah,m,m,C.aM,C.bE)
l=A.a([B.e3X(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(C.c.gN(n))
return A.b5(m,!0,m,A.v(m,A.aG(!1,q,!0,new A.B(C.hy,A.G(A.a([p,C.U,A.a1(A.w(A.a([w,C.aa,A.d(C.c.a5(l," \xb7 "),m,1,C.x,m,m,A.ae(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,C.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),C.n,m,C.ap,C.e,0,C.j),1),C.N,U.jE],o),C.i,m,C.d,C.e,0,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.cu4(this,d),m,m,m,m,m,m,m),C.h,m,R.tV,new A.t(t,m,r,s,m,m,C.l),m,m,m,C.bN,m,m,m,m),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,C.S,m)},
aji(d,e){var x=null,w=e.j(0.14),v=A.q(999)
return A.v(x,A.d(d,x,x,x,x,x,A.ae(x,x,e,x,x,x,x,x,x,x,x,11,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.t(w,x,x,v,x,x,C.l),x,x,x,x,C.hd,x,x,x)},
brB(d){var x=null,w=this.c
w.toString
A.dL(C.y,x,new B.cu9(this,d),x,w,!0,!0,!0,C.pW,x,x,!1,!1,y.H)},
a3d(d,e){var x=null
return new A.B(C.fR,A.w(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.axq,x,x,x),C.aa,L.jK(e,x,x,A.ae(x,x,C.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),C.n,x,C.d,C.e,0,C.j),x)}}
B.apR.prototype={
J(){return new B.b17()}}
B.b17.prototype={
A(d){var x,w=this,v=null,u=G.dT(d)?64:v,t=G.dT(d)?A.fc(v,new B.d8F(d)):v
u=A.eX(v,C.L,v,v,v,v,D.a4j,t,u,v,A.d(w.a.c.b,v,1,C.x,v,v,Aj.ayg,v,v,v),64)
t=A.ae(v,v,C.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.d3(v,C.t,!1,v,!0,C.u,v,A.d5(),v,v,v,v,v,v,2,A.eq(v,new A.ce(4,A.q(999),C.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,C.y,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,T.Pm,v,v,v,v,v,v,v,v,v,v,v,v,v),C.E,!0,v,v,!0,v,!1,v,C.aT,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new B.d8G(w),v,v,v,!1,v,v,!1,v,!0,v,C.an,v,v,v,v,v,v,v,v,v,v,v,C.bu,!0,C.ah,v,C.b1,v,v,v,v)
x=w.d
if(x===$)x=w.d=B.b5F(w.a.c.a)
return A.bE(u,C.L,A.w(A.a([new A.B(D.b8W,t,v),A.a1(A.uQ(new B.d8H(w),x,y.l),1)],y.p),C.i,v,C.d,C.e,0,C.j),v,v,v)}}
B.ay2.prototype={
A(d){return new B.aJd(1/0,84,18,null)}}
B.agv.prototype={
A(d){return new A.cR("Pesquisas prontas "+this.c,A.eet(),new B.bXk(this),null)}}
B.aJd.prototype={
A(d){var x=null
return A.v(x,x,C.h,x,x,new A.t(C.D,x,x,A.q(this.e),x,x,C.l),x,this.d,x,x,x,x,x,this.c)}}
var z=a.updateTypes(["u1(U<c,@>)","C(mz)","a6<~>()","~()","bC(U<c,z7>)","~(mz)","h(A,hb<L<u1>>)","C(u1)","LU()","c(S?)","FA(U<c,@>)"])
B.bRW.prototype={
$1(d){return d.length!==0},
$S:1}
B.dPj.prototype={
b0b(d,e,f,g,h,i){var x=0,w=A.m(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.i(function(j,a0){if(j===1)return A.j(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a1(d).av(0,e)
n=p+400
k=J
x=6
return A.b((s&&q?o.a8(g,i):o).bi(0,h,f).cO(p,n-1).aB(0,C.ds),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dA(a0,t)
C.c.v(l,m)
if(m.gD(m)<400){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.b0b(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1546}
B.dPg.prototype={
$1(d){var x=J.Q(d),w=B.kh(x.h(d,"titulo")),v=B.kh(x.h(d,"assunto")).length===0?B.kh(x.h(d,"ramo")):B.kh(x.h(d,"assunto"))
return new B.u1(w,v,B.kh(x.h(d,"ramo")))},
$S:z+0}
B.dPh.prototype={
$1(d){var x="destaque",w=J.Q(d),v=B.kh(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):B.kh(w.h(d,"tema")),u=B.kh(w.h(d,x)).length===0?B.kh(w.h(d,"processo")):B.kh(w.h(d,x))
return new B.u1(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+B.kh(w.h(d,"ramo_direito")))},
$S:z+0}
B.dPi.prototype={
$1(d){var x=J.Q(d),w=A.n(x.h(d,"edicao")),v=B.kh(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new B.u1("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",B.kh(x.h(d,"ramo")))},
$S:z+0}
B.dOk.prototype={
$1(d){return this.a},
$S:24}
B.dOq.prototype={
$1(d){return!C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.dOr.prototype={
$1(d){return A.XC(new B.dOp(this.a,this.b),!1,0.82,null,0.96,0.25)},
$S:196}
B.dOp.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aQ(A.v(s,s,C.h,s,s,new A.t(C.f.j(0.35),s,s,A.q(999),s,s,C.l),s,5,s,s,s,s,s,44),s,s,s),C.J,A.G(A.a([D.a4n,C.ae,D.bbC,A.be(s,s,s,s,N.ew,s,s,new B.dOn(d),s,s,s,"Fechar",s)],r),C.i,s,C.d,C.e,0,s),C.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u]
r.push(B.eti(t,new B.dOo(d,v,t)))}return A.bw(!0,s,r,e,s,C.nH,s,s,C.C,!1)},
$S:392}
B.dOn.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
B.dOo.prototype={
$0(){A.ag(this.a,!1).cf()
B.ebb(this.b,this.c)},
$S:0}
B.c8f.prototype={
$1(d){var x=this.a
if(x.c==null||J.bB(d))return
x.l(new B.c8e(x,d))},
$S:z+4}
B.c8e.prototype={
$0(){return this.a.d=B.eYo(this.b)},
$S:0}
B.c8c.prototype={
$1(d){return C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.c8d.prototype={
$0(){var x=this.a.a.d,w=this.b
return x!=null?x.$1(w):B.ebb(this.c,w)},
$S:0}
B.dV_.prototype={
$1(d){return A.XC(new B.dUZ(this.a),!1,0.72,null,0.96,0.5)},
$S:196}
B.dUZ.prototype={
$2(d,e){var x=null,w=y.p
return A.cp(!0,A.w(A.a([C.z,A.aQ(A.v(x,x,C.h,x,x,new A.t(C.f.j(0.35),x,x,A.q(999),x,x,C.l),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b6T,A.G(A.a([D.a4n,C.ae,D.baz,A.be(x,x,x,x,D.a4r,x,x,new B.dUW(d),x,x,x,"Mais cole\xe7\xf5es",x),A.be(x,x,x,x,N.ew,x,x,new B.dUX(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),A.a1(new B.a2e(e,new B.dUY(d,this.a),x),1)],w),C.i,x,C.d,C.e,0,C.j),C.W,!1)},
$S:1547}
B.dUW.prototype={
$0(){return B.erx(this.a)},
$S:0}
B.dUX.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
B.dUY.prototype={
$1(d){A.ag(this.a,!1).cf()
B.ebb(this.b,d)},
$S:z+5}
B.bWd.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.bWe.prototype={
$0(){return B.erx(this.a)},
$S:0}
B.cBE.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cum.prototype={
$0(){var x=this.a,w=C.c.gde(x.d.f)
if(Math.max(w.gnT()-w.giC(),0)<700)x.RB()},
$S:0}
B.cu3.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cue.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
B.cuf.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
B.cug.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
B.cub.prototype={
$0(){return this.a.Q=!0},
$S:0}
B.cuc.prototype={
$0(){var x=this.a,w=A.I(x.w,y._),v=w
w=this.b
J.e0(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
B.cud.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
B.cua.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
B.cu2.prototype={
$1(d){return new A.lC(new B.cu1(this.a),null)},
$S:80}
B.cu1.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aQ(A.v(t,t,C.h,t,t,new A.t(C.f.j(0.35),t,t,A.q(999),t,t,C.l),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.baA],r),p=this.a
if(p.gaDX())q.push(A.du(D.ejn,t,t,t,new B.ctW(p,e),t,t))
q.push(A.be(t,t,t,t,N.ew,t,t,new B.ctX(d),t,t,t,"Fechar",t))
q=A.G(q,C.i,t,C.d,C.e,0,t)
x=A.a([p.a2Y("Todas",p.ax.length===0,new B.ctY(p,e))],r)
for(w=0;w<6;++w){v=D.cfq[w]
x.push(p.a2Y(B.e3X(v),p.ax===v,new B.ctZ(p,v,e)))}s=A.a([s,C.J,q,C.M,D.elw,C.Z,A.cF(C.aG,x,C.aX,t,8,8)],r)
if(J.c_(p.x)){q=A.a([p.a2Y("Todos",p.ay.length===0,new B.cu_(p,e))],r)
for(x=J.af(p.x);x.t();){u=x.gC(x)
q.push(p.a2Y(u,p.ay===u,new B.cu0(p,u,e)))}C.c.v(s,A.a([C.aR,D.eov,C.Z,A.cF(C.aG,q,C.aX,t,8,8)],r))}return A.cp(!0,A.dp(A.w(s,C.n,t,C.d,C.e,0,C.j),t,C.E,t,C.nH,t,t,!1,C.C),C.W,!0)},
$S:203}
B.ctW.prototype={
$0(){this.a.aHd()
this.b.$1(new B.ctV())},
$S:0}
B.ctV.prototype={
$0(){},
$S:0}
B.ctX.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
B.ctY.prototype={
$0(){var x=this.a
x.l(new B.ctT(x))
this.b.$1(new B.ctU())
x.pq()},
$S:0}
B.ctT.prototype={
$0(){return this.a.ax=""},
$S:0}
B.ctU.prototype={
$0(){},
$S:0}
B.ctZ.prototype={
$0(){var x=this.a
x.l(new B.ctR(x,this.b))
this.c.$1(new B.ctS())
x.pq()},
$S:0}
B.ctR.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.ctS.prototype={
$0(){},
$S:0}
B.cu_.prototype={
$0(){var x=this.a
x.l(new B.ctP(x))
this.b.$1(new B.ctQ())
x.pq()},
$S:0}
B.ctP.prototype={
$0(){return this.a.ay=""},
$S:0}
B.ctQ.prototype={
$0(){},
$S:0}
B.cu0.prototype={
$0(){var x=this.a
x.l(new B.ctN(x,this.b))
this.c.$1(new B.ctO())
x.pq()},
$S:0}
B.ctN.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.ctO.prototype={
$0(){},
$S:0}
B.cui.prototype={
$0(){var x=this.a
x.gC1().cn(0,C.bO)
x.pq()},
$S:0}
B.cuj.prototype={
$1(d){var x,w=this.a
w.l(new B.cuh())
x=w.r
if(x!=null)x.V(0)
w.r=A.cD(C.hV,w.gal8())},
$S:3}
B.cuh.prototype={
$0(){},
$S:0}
B.cuk.prototype={
$1(d){return this.a.pq()},
$S:3}
B.cul.prototype={
$0(){var x=this.a
return A3.An(x.d,x.f)},
$S:0}
B.cu5.prototype={
$1(d){return this.a.$0()},
$S:7}
B.cu6.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.am(w.w))return new A.B(C.yc,A.aQ(w.as!=null?P.bcR(6,w.gbGI(),x,D.efe,V.Nq,"Tentar carregar mais"):D.aQe,x,x,x),x)
return w.bn5(J.r(w.w,e))},
$S:27}
B.cu4.prototype={
$0(){return this.a.brB(this.b)},
$S:0}
B.cu9.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ad(d,C.Y,y.w).w,p=A.aQ(A.v(r,r,C.h,r,r,new A.t(C.f.j(0.35),r,r,A.q(999),r,r,C.l),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.aji(n.a,K.fO),o.aji(B.e3X(m),B.esg(m))],l)
x=n.as
if(x.length!==0)m.push(o.aji(x,C.b9))
p=A.a([p,C.bx,A.cF(C.aG,m,C.aX,r,6,6),C.z,A.d(n.ged(),r,r,r,r,r,D.e5w,r,r,r)],l)
m=n.e
if(m.length!==0)C.c.v(p,A.a([C.ai,A.d(m,r,r,r,r,r,D.e5S,r,r,r)],l))
p.push(C.bx)
p.push(L.jK(n.f,r,r,A.ae(r,r,C.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,C.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.K)(m),++v){u=m[v]
t=C.c0.j(0.14)
s=new A.ao(999,999)
x.push(A.v(r,A.d(u,r,r,r,r,r,new A.u(!0,C.c0,r,r,r,r,11,C.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),C.h,r,r,new A.t(t,r,r,new A.aB(s,s,s,s),r,r,C.l),r,r,r,r,C.hd,r,r,r))}C.c.v(p,A.a([C.cS,D.ep0,C.M,A.cF(C.aG,x,C.aX,r,6,6)],l))}p.push(C.cS)
m=n.w
if(m.length!==0)p.push(o.a3d("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a3d("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a3d("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a3d("Refer\xeancia",m))
p.push(C.z)
o=A.a([Z.de(Ae.Pl,r,Af.ayt,new B.cu7(n,d),r)],l)
if(n.z.length!==0)o.push(A.fw(Ag.EW,r,D.egL,new B.cu8(n),r))
p.push(A.cF(C.aG,o,C.aX,r,10,10))
return A.cp(!0,new A.aa(r,q.a.b*0.86,A.bw(!0,r,p,r,r,D.b8L,r,r,C.C,!1),r),C.W,!0)},
$S:59}
B.cu7.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.of(new A.mV(u.ged()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aR(D.dX4)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
B.cu8.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=A.jW(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.ji(u,C.ei,null),$async$$0)
case 4:case 3:return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
B.d8F.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.d8G.prototype={
$1(d){var x=this.a
return x.l(new B.d8E(x,d))},
$S:3}
B.d8E.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d8H.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===C.uu){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.v(s,s,C.h,s,s,new A.t(C.y,s,s,new A.aB(v,v,v,v),s,s,C.l),s,96,s,C.bk,s,s,s,s))}return A.bw(!0,s,x,s,s,C.lp,s,s,C.C,!1)}if(e.c!=null)return A.aQ(new A.B(H.k8,A.w(A.a([D.eny,C.a8,A.cE(C.cL,s,new B.d8B(this.a),s)],y.p),C.i,s,C.d,C.F,0,C.j),s),s,s,s)
x=this.a
u=x.e
x=C.b.p(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bN(v,new B.d8C(x.toLowerCase()))
t=A.I(x,x.$ti.i("M.E"))
x=t.length
if(x===0)return D.aRr
return A.jR(!0,s,s,new B.d8D(t),x,s,s,s,D.b8C,s,s,C.C)},
$S:z+6}
B.d8B.prototype={
$0(){var x=this.a
return x.l(new B.d8A(x))},
$S:0}
B.d8A.prototype={
$0(){var x=this.a
return x.d=B.b5F(x.a.c.a)},
$S:0}
B.d8C.prototype={
$1(d){var x=this.a
return x.length===0||C.b.k(d.a.toLowerCase(),x)||C.b.k(d.b.toLowerCase(),x)||C.b.k(d.c.toLowerCase(),x)},
$S:z+7}
B.d8D.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.q(18),u=A.q(18),t=A.ai(C.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.e9,x,x,x)],s),q=w.c
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,x,x,x,x,x,D.e7T,x,x,x)],s))
r.push(C.M)
r.push(A.d(w.b,x,3,C.x,x,x,A.ae(x,x,C.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,C.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aG(!1,v,!0,A.v(x,A.w(r,C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.t(C.y,x,t,u,x,x,C.l),x,x,x,C.bk,C.ee,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.d8z(d,w),x,x,x,x,x,x,x)},
$S:277}
B.d8z.prototype={
$0(){var x=null
return A.dL(C.y,x,new B.d8y(this.b),x,this.a,!0,!0,!0,C.pW,x,x,!1,!1,y.H)},
$S:0}
B.d8y.prototype={
$1(d){var x=null,w=this.a
return new A.aa(x,A.ad(d,C.Y,y.w).w.a.b*0.82,A.bw(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.axq,x,x,x),C.M,A.d(w.a,x,x,x,x,x,C.km,x,x,x),C.J,L.jK(w.b,x,x,A.ae(x,x,C.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,C.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b8Q,x,x,C.C,!1),x)},
$S:155}
B.bXk.prototype={
$0(){A.cw("jurisprudencia_profunda")
return A2.eRp(this.a.c)},
$S:z+8};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(B,"f8a","kh",9)
x(B,"f89","ePZ",10)
var v
w(v=B.alX.prototype,"gal8","pq",2)
w(v,"gbGI","RB",2)
w(v,"gbEK","aHd",3)
w(v,"gbe0","be1",3)})();(function inheritance(){var x=a.inheritMany
x(A.S,[B.FA,B.u1,B.mz])
x(A.bA,[B.bRW,B.dPj,B.dPg,B.dPh,B.dPi,B.dOk,B.dOq,B.dOr,B.c8f,B.c8c,B.dV_,B.dUY,B.cu2,B.cuj,B.cuk,B.cu5,B.cu9,B.d8G,B.d8C,B.d8y])
x(A.cj,[B.dOp,B.dUZ,B.cu1,B.cu6,B.d8H,B.d8D])
x(A.c3,[B.dOn,B.dOo,B.c8e,B.c8d,B.dUW,B.dUX,B.bWd,B.bWe,B.cBE,B.cum,B.cu3,B.cue,B.cuf,B.cug,B.cub,B.cuc,B.cud,B.cua,B.ctW,B.ctV,B.ctX,B.ctY,B.ctT,B.ctU,B.ctZ,B.ctR,B.ctS,B.cu_,B.ctP,B.ctQ,B.cu0,B.ctN,B.ctO,B.cui,B.cuh,B.cul,B.cu4,B.cu7,B.cu8,B.d8F,B.d8E,B.d8B,B.d8A,B.d8z,B.bXk])
x(A.R,[B.a2e,B.alW,B.apR])
x(A.Z,[B.aOk,B.alX,B.b17])
x(A.T,[B.Sg,B.aVz,B.b1Q,B.ay2,B.agv,B.aJd])})()
A.bk(b.typeUniverse,JSON.parse('{"a2e":{"R":[],"h":[]},"alW":{"R":[],"h":[]},"apR":{"R":[],"h":[]},"aOk":{"Z":["a2e"]},"Sg":{"T":[],"h":[]},"aVz":{"T":[],"h":[]},"b1Q":{"T":[],"h":[]},"alX":{"Z":["alW"]},"b17":{"Z":["apR"]},"ay2":{"T":[],"h":[]},"agv":{"T":[],"h":[]},"aJd":{"T":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{O:x("o<F>"),m:x("o<fS>"),t:x("o<U<c,@>>"),s:x("o<c>"),X:x("o<FA>"),p:x("o<h>"),k:x("o<mz>"),b:x("o<u1>"),D:x("L<U<c,@>>"),a:x("L<c>"),l:x("L<u1>"),j:x("L<@>"),P:x("U<c,@>"),w:x("dd"),c:x("bC"),h:x("+itens,total(L<FA>,p)"),N:x("c"),_:x("FA"),d:x("X<mz>"),R:x("u1"),q:x("fE"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aQe=new Ab.WO(44,C.ao,null)
D.ek0=new A.H("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dlg=new A.B(H.k8,D.ek0,null)
D.aRr=new A.d1(C.v,null,null,D.dlg,null)
D.b6T=new A.P(16,10,8,0)
D.b8C=new A.P(24,0,24,60)
D.b8L=new A.P(24,18,24,40)
D.b8Q=new A.P(24,24,24,40)
D.b8W=new A.P(24,8,24,14)
D.eix=new A.H("S\xfamulas",null,M.fF,null,null,null,null,null,null,null,null)
D.eoM=new A.H("Vinculantes, STF, STJ, TST, TSE e STM",null,Q.fa,null,null,null,C.x,null,1,null,null)
D.czP=x([D.eix,D.eoM],y.p)
D.b_Z=new A.ei(C.C,C.d,C.e,C.n,null,C.j,null,0,D.czP,null)
D.baz=new A.aN(1,C.O,D.b_Z,null)
D.elb=new A.H("Filtros",null,M.fF,null,null,null,null,null,null,null,null)
D.baA=new A.aN(1,C.O,D.elb,null)
D.eue=new A.H("Mais cole\xe7\xf5es",null,M.fF,null,null,null,null,null,null,null,null)
D.bbC=new A.aN(1,C.O,D.eue,null)
D.a4j=new A.i9(24,null,null,null,null,C.f,null,null,null)
D.a4n=new A.a8(C.cn,24,C.ao,null,null,null)
D.a4r=new A.a8(C.Ep,null,C.f,null,null,null)
D.byf=new A.a8(C.ml,40,C.a6,null,null,null)
D.cbA=x([C.nj,C.ao],y.O)
D.c3G=new A.aZ(C.a2,C.aE,C.P,D.cbA,null,null)
D.cfq=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.fpT=new B.mz("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica","STF \xb7 VINCULANTE",C.ev,"STF",E.agD,"S\xfamulas Vinculantes","SV","cf88",64,null,C.o)
D.fq3=new B.mz("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional","STF",C.eg,"STF",E.mF,"S\xfamulas do STF","STF","cf88",736,null,C.ao)
D.fpY=new B.mz("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional","STJ",C.cb,"STJ",E.mF,"S\xfamulas do STJ","STJ","cpc",676,null,C.bl)
D.fq_=new B.mz("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho","TST",C.il,"TST",E.mF,"S\xfamulas do TST","TST","clt",463,null,C.fd)
D.fpU=new B.mz("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral","TSE",C.nP,"TSE",E.mF,"S\xfamulas do TSE","TSE","ce",73,null,C.k_)
D.fq1=new B.mz("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar","STM",C.P_,"STM",E.mF,"S\xfamulas do STM","STM","cpm",18,null,C.xE)
D.fpX=new B.mz("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal","STF \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.ao)
D.fq2=new B.mz("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a","STJ \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.ao)
D.fpV=new B.mz("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ","STJ \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.ao)
D.fq0=new B.mz("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF","STF \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.ao)
D.fpZ=new B.mz("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito","STJ \xb7 TESES",O.OR,null,C.t,"","","default",0,null,C.ao)
D.fpW=new B.mz("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito","STF \xb7 TESES",O.OR,null,C.t,"","","default",0,null,C.ao)
D.QY=x([D.fpT,D.fq3,D.fpY,D.fq_,D.fpU,D.fq1,D.fpX,D.fq2,D.fpV,D.fq0,D.fpZ,D.fpW],y.k)
D.aPB=new B.ay2(null)
D.dlM=new A.B(C.bN,D.aPB,null)
D.euO=new A.H("Nenhuma s\xfamula encontrada com esses filtros.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dm3=new A.B(H.k8,D.euO,null)
D.aRn=new A.d1(C.v,null,null,D.dm3,null)
D.dVQ=new W.afG(D.aRn,!1,null)
D.eg7=new A.H("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dX4=new A.ew(D.eg7,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.dYB=new B.agv("STF",null)
D.dYC=new B.agv("STJ",null)
D.e23=new A.u(!0,C.a6,null,null,null,null,12.5,C.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5w=new A.u(!0,C.f,null,null,null,null,24,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5S=new A.u(!0,C.ao,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7T=new A.u(!0,C.ao,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axq=new A.u(!0,K.fO,null,null,null,null,11,C.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9a=new A.u(!0,C.f,null,null,null,null,16,C.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efe=new A.H("Tentar carregar mais",null,C.bu,null,null,null,null,null,null,null,null)
D.egL=new A.H("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.eiy=new A.H("Tentar de novo",null,C.bu,null,null,null,null,null,null,null,null)
D.ejn=new A.H("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.elw=new A.H("Situa\xe7\xe3o",null,F.e9,null,null,null,null,null,null,null,null)
D.eny=new A.H("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,C.bu,C.I,null,null,null,null,null,null,null)
D.eod=new A.H("S\xfamulas",null,C.iG,null,null,null,C.x,null,1,null,null)
D.eov=new A.H("Ramo do Direito",null,F.e9,null,null,null,null,null,null,null,null)
D.ep0=new A.H("Artigos relacionados",null,F.e9,null,null,null,null,null,null,null,null)
D.erO=new A.H("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.es3=new A.H("Confira a conex\xe3o e tente de novo.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.ev7=new A.H("N\xe3o consegui carregar as s\xfamulas agora.",null,C.Ve,C.I,null,null,null,null,null,null,null)
D.flx=new A.z("voltar-topo-sumulas",A.D("z<c>"))
D.fpA=new B.a2e(null,null,null)})();(function staticFields(){$.etU=A.J(y.N,y.a)
$.etV=A.J(y.N,A.D("aD"))
$.es2=A.J(y.N,y.l)
$.es3=A.J(y.N,A.D("aD"))})()};
(a=>{a["/0Jy1psBxDax+QIAa044OEcvZaU="]=a.current})($__dart_deferred_initializers__);