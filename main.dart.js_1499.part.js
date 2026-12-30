((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,R,S,T,U,V,W,X,Y,Z,C={VS:function VS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.z=i
_.a=j},
xu(d){var x=d==null?null:A.b.p(J.a_(d))
return x==null?"":x},
eKh(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.R(d),n=C.xu(o.h(d,"data_dou")),m=C.xu(o.h(d,"data_publicacao")),l=C.xu(o.h(d,"numero_ato"))
C.xu(o.h(d,"id"))
x=C.xu(o.h(d,r)).length===0?"Lei":C.xu(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.xu(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.xu(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.xu(o.h(d,"url"))
s=C.xu(o.h(d,q)).length===0?null:C.xu(o.h(d,q))
return new C.lv(x,w,l,v,u,n,t,s,C.xu(o.h(d,p)).length===0?null:C.xu(o.h(d,p)),null)},
f6y(d){var x,w,v,u,t,s,r,q=B.I(D.aab,y.o),p=B.ar(y.N)
for(x=0;x<9;++x){w=D.aab[x]
v=B.V("\\s+",!0,!1,!1,!1)
p.E(0,B.a5(w.c.toLowerCase(),v,""))}for(v=J.ag(d);v.t();){u=v.gC(v)
t=u.c
s=B.V("\\s+",!0,!1,!1,!1)
r=B.a5(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.bg(q,new C.e0_())
return q},
f3T(d,e,f){var x=B.a3(d).i("W<1>")
x=B.I(new B.W(d,new C.dYc(e,f),x),x.i("L.E"))
return x},
dXB(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
etp(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.ao
if(A.b.k(x,"lei complementar"))return A.dd
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cs
return A.ar},
dWB(){var x=0,w=B.m(y.e),v,u,t
var $async$dWB=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Aj.Nr("resenha_diaria",!0,A.GX,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dWB)
case 3:u=t.bI(e,C.f6R(),y.o)
u=B.I(u,u.$ti.i("au.E"))
v=u
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$dWB,w)},
eP8(d){return new C.LL(d,null)},
lv:function lv(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.as=m},
e0_:function e0_(){},
Gx:function Gx(d,e){this.a=d
this.b=e},
dYc:function dYc(d,e){this.a=d
this.b=e},
LL:function LL(d,e){this.d=d
this.a=e},
b15:function b15(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
drr:function drr(d){this.a=d},
drs:function drs(d,e){this.a=d
this.b=e},
drt:function drt(d){this.a=d},
dri:function dri(d){this.a=d},
drw:function drw(d){this.a=d},
dry:function dry(){},
drx:function drx(d,e,f){this.a=d
this.b=e
this.c=f},
drz:function drz(d,e){this.a=d
this.b=e},
dro:function dro(d,e){this.a=d
this.b=e},
drp:function drp(d){this.a=d},
drn:function drn(d){this.a=d},
drk:function drk(d,e){this.a=d
this.b=e},
drm:function drm(d){this.a=d},
drl:function drl(d){this.a=d},
drv:function drv(d,e){this.a=d
this.b=e},
dru:function dru(d,e){this.a=d
this.b=e},
drj:function drj(d,e){this.a=d
this.b=e},
drq:function drq(d,e){this.a=d
this.b=e},
a2C:function a2C(d,e){this.c=d
this.a=e},
ckm:function ckm(d,e){this.a=d
this.b=e},
ckl:function ckl(d){this.a=d},
ckn:function ckn(d){this.a=d},
cko:function cko(d){this.a=d},
a0w:function a0w(d,e){this.c=d
this.a=e},
bVA:function bVA(){},
bVB:function bVB(){},
bVC:function bVC(d){this.a=d},
bVD:function bVD(d){this.a=d},
bVE:function bVE(){},
ad9:function ad9(d,e,f){this.c=d
this.d=e
this.a=f},
azO:function azO(d,e,f,g,h,i,j,k,l,m){var _=this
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
bkh:function bkh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bki:function bki(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bkj:function bkj(d,e){this.a=d
this.b=e},
bkg:function bkg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bkf:function bkf(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,K,A2,A3,F,A4,A5,A6,A7,L,A8,A9,E,Aa,Ab,M,Ac,Ad,H,Ae,Af,Ag,Ah,Ai,Aj,I,G,N
J=c[1]
B=c[0]
A=c[2]
O=c[305]
P=c[320]
Q=c[353]
R=c[388]
S=c[619]
T=c[948]
U=c[947]
V=c[379]
W=c[179]
X=c[193]
Y=c[951]
Z=c[950]
C=a.updateHolder(c[51],C)
D=c[946]
A_=c[894]
A0=c[367]
A1=c[422]
K=c[312]
A2=c[949]
A3=c[670]
F=c[546]
A4=c[308]
A5=c[590]
A6=c[766]
A7=c[109]
L=c[827]
A8=c[711]
A9=c[303]
E=c[345]
Aa=c[817]
Ab=c[853]
M=c[854]
Ac=c[856]
Ad=c[528]
H=c[282]
Ae=c[544]
Af=c[413]
Ag=c[613]
Ah=c[500]
Ai=c[332]
Aj=c[263]
I=c[251]
G=c[327]
N=c[210]
C.VS.prototype={
A(d){var x=this
return new C.azO(x.c,x.d,48,4,x.r,x.w,x.x,0.55,x.z,null)}}
C.lv.prototype={}
C.Gx.prototype={
P(){return"TipoFiltroNovidades."+this.b}}
C.LL.prototype={
J(){return new C.b15(D.cBe,D.VD,new B.cq(A.b_,$.aB()),B.iA(0,!0,null,null))}}
C.b15.prototype={
a2(){this.a7()
this.bHT()
this.RC()},
m(){var x=this.w
x.a4$=$.aB()
x.Y$=0
this.x.m()
this.a_()},
RC(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p
var $async$RC=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bj(),$async$RC)
case 6:t=e
x=7
return B.b(t.aW("String","radar_novidades_last_seen",new B.aL(Date.now(),0,!1).cc()),$async$RC)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a2(p)
r=B.ak(p)
x=5
break
case 2:x=1
break
case 5:return B.k(null,w)
case 1:return B.j(u.at(-1),w)}})
return B.l($async$RC,w)},
RT(d){return this.blX(d)},
bHT(){return this.RT(!1)},
blX(d){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$RT=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.drr(r))
u=4
r.a.toString
x=7
return B.b(C.dWB(),$async$RT)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.drs(r,q))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null&&d){r.l(new C.drt(r))
r.c.a0(y.q).f.aQ(D.dWH)}x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$RT,w)},
bHQ(d){var x=null,w=this.c
w.toString
B.dL(A.y,x,new C.dri(d),x,w,!0,!0,!0,A1.dK,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.f6y(l.d),i=C.f3T(j,l.r,l.f),h=B.ae(d,A.Y,y.w).w.a.a,g=h>=1024?56:16
if(h>=1280)x=3
else x=h>=768?2:1
w=l.bHR(d)
v=y.p
u=B.w(B.a([l.bkn(),A.z,l.bnP(j.length)],v),A.n,k,A.d,A.e,0,A.j)
t=B.u(k,k,A.h,k,k,D.aKX,k,8,k,k,k,k,k,8)
s=h>=640
r=B.d("Novidades Legislativas do Planalto",k,k,k,k,k,B.ad(k,k,A.a5,k,k,k,k,k,k,k,k,s?18:16,k,k,A.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
q=i.length
p=B.q(999)
o=B.ah(A.ao.j(0.3),1)
n=i.length
m=n===1?"ato":"atos"
q=B.a([B.a1(B.w(B.a([B.F(B.a([t,A.N,new B.bR(1,A.ap,r,k),A.N,W.aE_(new C.drw(i),k,B.u(k,B.d(""+n+" "+m,k,k,k,k,k,D.ea9,k,k,k),A.h,k,k,new B.r(k,k,o,p,k,k,A.l),k,k,k,k,F.f5,k,k,k),q)],v),A.i,k,A.d,A.e,0,k),A.aN,D.ejV],v),A.n,k,A.d,A.e,0,A.j),1)],v)
if(s)A.c.v(q,B.a([l.aze(A6.yF,-340),A.aW,l.aze(A.c2,340)],v))
t=B.F(q,A.n,k,A.d,A.e,0,k)
s=A4.fX(!0,k,l.x,new C.drx(l,h,i),B.bX(i,0,B.cv(10,"count",y.S),B.a3(i).c).gD(0),k,new B.P(g,0,g,0),k,A.qj,A.a9,new C.dry(),!1)
r=B.a([B.F(B.a([D.by8,A.N,B.a1(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+i.length+")",k,k,k,k,k,D.e8u,k,k,k),1),D.egN],v),A.i,k,A.d,A.e,0,k),A.z],v)
if(i.length===0){q=A.y.j(0.4)
p=B.q(16)
r.push(B.u(k,D.ev_,A.h,k,k,new B.r(q,k,B.ah(A.f.j(0.05),1),p,k,k,A.l),k,k,k,k,Ae.jx,k,k,1/0))}v=B.a([new H.dh(B.w(B.a([new B.B(new B.P(g,16,g,8),u,k),A.J,new B.B(new B.P(g,0,g,0),t,k),A.Z,new B.aa(k,196,s,k),A.J,new B.B(new B.P(g,0,g,0),B.w(r,A.n,k,A.d,A.e,0,A.j),k)],v),A.i,k,A.d,A.e,0,A.j),k)],v)
u=i.length
if(u!==0)v.push(new B.iL(new B.P(g,0,g,0),X.aIX(!0,!0,new B.kW(x,14,14,1,178),new C.drz(l,i),u),k))
v.push(D.dVS)
return B.bC(w,A.M,H.oe(k,k,k,A.qj,v),k,k,k)},
bHR(d){var x=null,w=B.aR(new B.dV(new C.dro(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.drp(this)
return B.eT(B.a([new B.B(U.a0E,B.b3(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(40,40,t?D.dku:D.bwM,x),A.bb,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hz(0,new B.at(u,1,A.B,-1)),x,x,A.U),x)],y.p),A.M,new C.ad9(B.u(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dUy,x),!0,0,x,x,new B.B(A.Na,w,x),72,A.K,D.b_J,64)},
bkn(){var x=this,w=null,v=B.ad(w,w,A.a6.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.bd(w,w,w,w,D.bw4,w,w,new C.drm(x),w,w,w,"Limpar busca",w),t=A.y.j(0.7)
return B.d3(w,A.t,!1,w,!0,A.u,w,B.d5(),x.w,w,w,w,w,w,2,B.em(w,w,w,A.pa,w,w,w,w,!0,new B.cc(4,B.q(12),new B.at(A.f.j(0.1),1,A.B,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cc(4,B.q(12),new B.at(A.o.j(0.5),1,A.B,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.Py,w,w,w,w,w,w,u,w,w,w,w,w,w),A.E,!0,w,w,!0,w,!1,w,A.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.drn(x),w,w,w,!1,w,w,!1,w,!0,w,A.an,w,w,w,w,w,w,w,w,w,w,w,S.lR,!0,A.ah,w,A.b1,w,w,w,w)},
bnP(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.csb[w]
u=v.a
t=q.r===u?v.c:A.y.j(0.7)
s=q.r===u?A.A:new B.at(A.f.j(0.1),1,A.B,-1)
r=u===D.VD?x:v.b
u=q.r===u?A.f:A.a6
A.c.v(n,B.a([new B.fK(B.aG(!1,p,!0,new B.B(Aa.yj,B.d(r,p,p,p,p,p,new B.t(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.bf,!0,p,p,p,p,p,p,p,p,p,p,p,new C.drv(q,v),p,p,p,p,p,p,p),A.U,!1,0,t,p,p,p,new B.lC(s),!0,A.h,A.H,p,p),A.N],o))}return B.dn(B.F(n,A.i,p,A.d,A.e,0,p),p,A.E,p,p,p,p,!1,A.a9)},
aze(d,e){var x=null,w=A.f.j(0.1)
return B.b3(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(32,32,B.am(d,A.a5,x,x,x,16),x),A.bb,!0,x,x,x,x,x,x,x,x,x,x,x,new C.drj(this,e),x,x,x,x,x,x,x),A.h,A.y,0,x,x,new B.hz(0,new B.at(w,1,A.B,-1)),x,x,A.U)},
aIj(d,e){var x,w,v=null,u=d.b,t=C.etp(u),s=A.y.j(e?0.85:0.8),r=B.q(16),q=B.q(16),p=B.q(16),o=B.ah(t.j(0.3),1),n=e?new B.aY(A.aQ,A.aY,A.O,B.a([t.j(0.1),A.y.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.q(999),k=B.ah(t.j(0.4),1)
l=B.u(v,B.d(u,v,1,A.x,v,v,B.ad(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.r(m,v,k,l,v,v,A.l),v,v,v,v,F.f5,v,v,v)
u=e?A.ao.j(0.1):A.f.j(0.05)
m=B.q(6)
k=B.ah(e?A.ao.j(0.2):A.f.j(0.1),1)
x=C.dXB(d.r)
w=y.p
m=B.F(B.a([new B.bR(1,A.ap,l,v),A.N,B.u(v,B.F(B.a([D.bvQ,A.bC,B.d(x,v,v,v,v,v,B.ad(v,v,e?E.bF:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.i,v,A.d,A.F,0,v),A.h,v,v,new B.r(u,v,k,m,v,v,A.l),v,v,v,v,F.f5,v,v,v)],w),A.i,v,A.d,A.e,0,v)
u=B.a([m,A.Z,B.d(d.c,v,1,A.x,v,v,B.ad(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.ao.j(0.2)
l=B.q(4)
k=B.ah(A.ao.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ai,B.u(v,B.d(x,v,v,v,v,v,D.ebP,v,v,v),A.h,v,v,new B.r(m,v,k,l,v,v,A.l),v,v,v,v,F.f5,v,v,v)],w))}u.push(A.aa)
u.push(B.a1(B.d(d.f,v,3,A.x,v,v,B.ad(v,v,A.a6.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.u(v,B.F(B.a([B.a1(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e8w,v,v,v),1),B.u(v,Q.jF,A.h,v,v,new B.r(A.f.j(0.05),v,v,v,v,v,A.af),v,28,v,v,v,v,v,28)],w),A.i,v,A.d,A.e,0,v),A.h,v,v,new B.r(v,v,new B.br(new B.at(m,1,A.B,-1),A.A,A.A,A.A),v,v,v,A.l),v,v,v,v,Ag.p9,v,v,v))
return B.b3(!1,A.H,!0,r,B.aG(!1,q,!0,B.u(v,B.w(u,A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.r(v,v,o,p,v,n,A.l),v,v,v,v,A.ad,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.drq(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.U)},
bHS(d){return this.aIj(d,!1)}}
C.a2C.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.etp(s),q=B.ae(d,A.Y,y.w).w,p=r.j(0.2),o=B.q(999),n=B.ah(r.j(0.4),1)
o=B.u(u,B.d(s,u,1,A.x,u,u,B.ad(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.r(p,u,n,o,u,u,A.l),u,u,u,u,F.f5,u,u,u)
n=A.ao.j(0.1)
p=B.q(6)
s=B.ah(A.ao.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.F(B.a([new B.bR(1,A.ap,o,u),A.N,new B.bR(1,A.ap,B.u(u,B.F(B.a([D.bta,A.bC,new B.bR(1,A.ap,B.d("Data de Publica\xe7\xe3o: "+C.dXB(x),u,1,A.x,u,u,D.e9k,u,u,u),u)],w),A.i,u,A.d,A.F,0,u),A.h,u,u,new B.r(n,u,s,p,u,u,A.l),u,u,u,u,A.fu,u,u,u),u)],w),A.i,u,A.d,A.e,0,u),A.ai,B.d(t.c,u,u,u,u,u,D.e6x,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,P.q9,u,u,u))
s=B.w(p,A.n,u,A.d,A.e,0,A.j)
p=A.f.j(0.03)
o=B.q(12)
n=B.ah(A.f.j(0.05),1)
o=B.u(u,B.F(B.a([D.bx4,A.N,D.bb9,B.d(C.dXB(x),u,u,u,u,u,D.eaB,u,u,u)],w),A.i,u,A.d,A.e,0,u),A.h,u,u,new B.r(p,u,n,o,u,u,A.l),u,u,u,u,A.bc,u,u,u)
n=A.f.j(0.03)
p=B.q(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.J,D.esD,A.ai,B.u(u,B.d(t.f,u,u,u,u,u,B.ad(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.r(n,u,x,p,u,u,A.l),u,u,u,u,A.b9,u,u,u)],w)
o=t.z
if(o!=null){n=A.ao.j(0.06)
x=B.q(12)
v=B.ah(A.ao.j(0.2),1)
A.c.v(p,B.a([A.J,D.dP1,A.ai,B.u(u,B.d(I.HC(o),u,u,u,u,u,B.ad(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.r(n,u,v,x,u,u,A.l),u,u,u,u,A.b9,u,u,u)],w))}p=B.bv(!0,u,p,u,u,A.an,u,u,A.C,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.a1(K.dd(D.byi,u,D.eq5,new C.ckm(this,d),B.c_(A.jr,u,u,u,u,A.f,u,A.hX,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.a1(K.dd(A2.EU,u,D.etu,new C.ckn(this),B.c_(A.jr,u,u,u,u,A.f,u,A.hX,u,u,u,u,u,u)),1))
o.push(A.V)
o.push(B.fv(A8.Jn,u,new C.cko(d),B.hf(u,u,u,u,u,u,u,u,u,A.a5,u,A.hX,u,u,u,new B.at(A.f.j(0.1),1,A.B,-1),u,u,u,u)))
return new B.b6(new B.aE(0,1/0,0,q.a.b*0.88),B.w(B.a([new B.B(Ac.Ns,s,u),Ah.k4,new B.bR(1,A.ap,p,u),B.u(u,B.F(o,A.i,u,A.d,A.e,0,u),A.h,u,u,A_.oE,u,u,u,u,A.ad,u,u,u)],w),A.i,u,A.d,A.F,0,A.j),u)}}
C.a0w.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dv(o,B.V("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.ab(o,new C.bVA(),B.a3(o).i("ab<1,c>")).bI(0,new C.bVB())
x=B.I(o,o.$ti.i("L.E"))
o=B.f6(q,new C.bVC(d))
w=y.p
v=B.w(B.a([B.d(p.c,q,1,A.x,q,q,Ai.AH,q,q,q),B.d(p.b+" \xb7 "+C.dXB(p.r),q,1,A.x,q,q,G.be,q,q,q)],w),A.n,q,A.d,A.F,0,A.j)
u=B.a([],w)
if(p.x.length!==0)u.push(B.bd(q,q,q,q,D.bwg,q,q,new C.bVD(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eT(u,A.M,new C.ad9(new B.eg(new C.bVE(),q),A.j2,q),q,0,q,q,o,64,A.K,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.e5g,q,q,q),A.J],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.J)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.t(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bv(!0,q,v,q,q,L.r1,q,q,A.C,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.HC(p)
return A7.egX(B.bC(o,A.M,N.e86(B.a([v,B.bv(!0,q,B.a([B.d(p,q,q,q,q,q,B.ad(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.r1,q,q,A.C,!1)],w),q),q,q,q),2)}}
C.ad9.prototype={
A(d){return this.c},
gAD(){return this.d}}
C.azO.prototype={
A(d){var x,w,v,u,t,s=this,r=B.aw(d),q=s.c.gfO(0)
q.toString
x=d.a0(y.D)
w=(x==null?A.hR:x).w.UN(s.z,A.T)
x=B.bO(d,A.bq)
v=x==null?null:x.gbV()
if(v==null)v=A.aM
x=B.a([],y.n)
for(u=s.d,t=0;t<2;++t)x.push(new C.bkh(u[t],w,d,v).$0())
return new B.aa(null,s.e,B.d8(new C.bki(s,x,q,w,s.x,s.w,r.ax)),null)}}
var z=a.updateTypes(["p(lv,lv)","C(lv)","a2C(A)","a0w(A)","VS(A)","lv(U<c,@>)"])
C.e0_.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ac(x.length!==0?x:e.w,w)},
$S:z+0}
C.dYc.prototype={
$1(d){var x,w="complementar",v=d.b,u=v.toLowerCase()
switch(this.a.a){case 1:if(!A.b.k(u,"emenda"))return!1
break
case 3:if(!A.b.k(u,w))return!1
break
case 4:if(!A.b.k(u,"provis\xf3ria")&&!A.b.k(u,"provisoria"))return!1
break
case 5:if(!A.b.k(u,"decreto"))return!1
break
case 2:if(A.b.k(u,w)||A.b.k(u,"emenda")||A.b.k(u,"decreto"))return!1
break
case 0:break}x=A.b.p(this.b).toLowerCase()
if(x.length===0)return!0
return A.b.k(d.c.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.f.toLowerCase(),x)||A.b.k(v.toLowerCase(),x)||A.b.k(d.r,x)},
$S:z+1}
C.drr.prototype={
$0(){return this.a.e=!0},
$S:0}
C.drs.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.drt.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dri.prototype={
$1(d){return new C.a2C(this.a,null)},
$S:z+2}
C.drw.prototype={
$3(d,e,f){return B.eV(A.v,f,null,1+A.k.K(Math.abs(e-this.a.length),0,1)*0.08,null,null)},
$C:"$3",
$R:3,
$S:51}
C.dry.prototype={
$2(d,e){return A.cd},
$S:11}
C.drx.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.aa(x,null,this.a.aIj(this.c[e],!0),null)},
$S:11}
C.drz.prototype={
$2(d,e){return this.a.bHS(this.b[e])},
$S:26}
C.dro.prototype={
$0(){return A9.oJ(this.b,this.a.a.d)},
$S:0}
C.drp.prototype={
$0(){return this.a.RT(!0)},
$S:0}
C.drn.prototype={
$1(d){var x=this.a
return x.l(new C.drk(x,d))},
$S:2}
C.drk.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.drm.prototype={
$0(){var x=this.a
x.w.cl(0,A.bO)
x.l(new C.drl(x))},
$S:0}
C.drl.prototype={
$0(){return this.a.f=""},
$S:0}
C.drv.prototype={
$0(){var x=this.a
return x.l(new C.dru(x,this.b))},
$S:0}
C.dru.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.drj.prototype={
$0(){var x,w=this.a.x,v=w.gbE(0).at
v.toString
x=A.c.gdm(w.f).Q
x.toString
return w.fn(A.k.K(v+this.b,0,x),A.ce,A.hS)},
$S:0}
C.drq.prototype={
$0(){return this.a.bHQ(this.b)},
$S:0}
C.ckm.prototype={
$0(){var x,w=this.b
B.af(w,!1).aK(null)
x=B.bm(new C.ckl(this.a),null,y.z)
B.af(w,!1).al(x)},
$S:0}
C.ckl.prototype={
$1(d){return new C.a0w(this.a.c,null)},
$S:z+3}
C.ckn.prototype={
$0(){return B.jf(B.di(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.cko.prototype={
$0(){B.af(this.a,!1).aK(null)
return null},
$S:0}
C.bVA.prototype={
$1(d){return I.HC(A.b.p(d))},
$S:6}
C.bVB.prototype={
$1(d){return d.length!==0},
$S:1}
C.bVC.prototype={
$0(){return B.dz(this.a)},
$S:0}
C.bVD.prototype={
$0(){return B.jf(B.di(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.bVE.prototype={
$1(d){var x=N.e5H(d)
x.toString
return new C.VS(x,D.cnF,A.o,A.a5,A.a6,14,null)},
$S:z+4}
C.bkh.prototype={
$0(){var x,w=this,v=null,u=B.lE(v,A.c6,v,v,v,B.bB(v,v,v,v,v,v,v,v,v,w.b,w.a),A.ah,w.c.a0(y.I).w,v,w.d,A.bE)
u.kb()
x=u.b.c
u.m()
return x},
$S:177}
C.bki.prototype={
$2(d,e){var x=this,w=x.c
return B.cU(w,new C.bkg(x.a,w,new C.bkj(x.b,e.b/2),x.d,x.e,x.f,x.r),null,null)},
$S:164}
C.bkj.prototype={
$1(d){var x=this.b,w=A.k.K(this.a[d],0,x),v=x*d+(x-w)/2
return new B.X(v,v+w)},
$S:1622}
C.bkg.prototype={
$2(b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.b.x
a9===$&&B.e()
x=A.k.K(a9,0,1)
w=A.k.dr(x)
v=A.m.K(w+1,0,1)
u=x-w
a9=B.bO(b0,A.ak)
a9=a9==null?a8:a9.ax
t=a9===!0?0:a7.a.y*0.8
a9=a7.c
s=a9.$1(w)
r=s.a
q=s.b
p=a9.$1(v)
o=p.a
n=p.b
m=r+(o-r)*new B.cx(t,1,A.ec).a8(0,u)
a9=q+(n-q)*new B.cx(0,1-t,A.ce).a8(0,u)-m
l=a7.a
k=l.f
j=k/(0.6+0.4*(a9/((q-r)*(1-u)+(n-o)*u)))
i=y.p
h=B.a([],i)
for(g=B.h2(l.d,0,y.N),f=J.ag(g.a),g=g.b,e=new B.fP(f,g),d=l.c,a0=a7.d,a1=a7.e,a2=a7.f;e.t();){a3={}
a4=e.c
a4=a4>=0?new B.X(g+a4,f.gC(f)):B.az(B.df())
a3.a=null
a5=a3.a=a4.a
a6=d.d
a3=B.cb(A.bs,new B.cZ(A.v,a8,a8,B.d(a4.b,a8,1,A.Uq,a8,!1,a0.cb(B.aH(a1,a2,A.k.K(1-Math.abs(x-a5),0,1))),a8,a8,a8),a8),A.E,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,new C.bkf(a3,l,b0),a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,!1,A.at)
h.push(new B.aN(1,A.P,new B.kr(new B.ov(a8,a8,a8,a8,a8,a6===a5,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,A.S,a8,a8,a8,a8),!1,!1,a8,!1,!1,a3,a8),a8))}h=B.F(h,A.i,a8,A.d,A.e,0,a8)
return new B.aK(A.Q,a8,A.X,A.u,B.a([h,B.b9(2+(k-j)/2,new B.c9(new B.r(l.r,a8,a8,B.q(k),a8,a8,A.l),A.aw,a8,a8),j,a8,m,a8,a8,a9)],i),a8)},
$S:58}
C.bkf.prototype={
$0(){return this.b.c.fn(this.a.a,A.ff,O.ij(this.c,A5.fR))},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"f6R","eKh",5)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.S,[C.VS,C.a2C,C.a0w,C.ad9,C.azO])
w(C.lv,B.T)
x(B.cn,[C.e0_,C.dry,C.drx,C.drz,C.bki,C.bkg])
w(C.Gx,B.eR)
x(B.bA,[C.dYc,C.dri,C.drw,C.drn,C.ckl,C.bVA,C.bVB,C.bVE,C.bkj])
w(C.LL,B.Q)
w(C.b15,B.Z)
x(B.c7,[C.drr,C.drs,C.drt,C.dro,C.drp,C.drk,C.drm,C.drl,C.drv,C.dru,C.drj,C.drq,C.ckm,C.ckn,C.cko,C.bVC,C.bVD,C.bkh,C.bkf])})()
B.bl(b.typeUniverse,JSON.parse('{"VS":{"S":[],"h":[]},"a2C":{"S":[],"h":[]},"a0w":{"S":[],"h":[]},"LL":{"Q":[],"h":[]},"b15":{"Z":["LL"]},"ad9":{"S":[],"h":[]},"azO":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=B.G
return{D:x("mj"),I:x("k5"),O:x("o<E>"),f:x("o<lv>"),s:x("o<c>"),p:x("o<h>"),n:x("o<O>"),e:x("N<lv>"),w:x("dc"),o:x("lv"),N:x("c"),q:x("fC"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aKX=new B.r(E.bF,null,null,null,null,null,A.af)
D.ejD=new B.H("Novidades",null,A0.Us,null,null,null,A.x,null,1,null,null)
D.eom=new B.H("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.be,null,null,null,A.x,null,1,null,null)
D.cvp=x([D.ejD,D.eom],y.p)
D.b_J=new B.eb(A.C,A.d,A.F,A.i,null,A.j,null,0,D.cvp,null)
D.es8=new B.H("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.be,null,null,null,null,null,null,null,null)
D.bb9=new B.aN(1,A.P,D.es8,null)
D.bta=new B.a7(M.ri,14,E.bF,null,null,null)
D.bvQ=new B.a7(M.ri,12,E.bF,null,null,null)
D.bw4=new B.a7(A.cQ,16,A.a6,null,null,null)
D.bwg=new B.a7(A3.hA,20,A.a6,null,null,null)
D.bwM=new B.a7(Ab.hd,16,A.a6,null,null,null)
D.bx4=new B.a7(Ad.nN,16,E.bF,null,null,null)
D.by8=new B.a7(A.k9,16,E.bF,null,null,null)
D.byi=new B.a7(A.aV,16,null,null,null,null)
D.ddO=new C.lv("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.ddM=new C.lv("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.ddQ=new C.lv("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.ddT=new C.lv("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.ddP=new C.lv("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.ddU=new C.lv("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.ddN=new C.lv("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.ddS=new C.lv("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.ddR=new C.lv("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.aab=x([D.ddO,D.ddM,D.ddQ,D.ddT,D.ddP,D.ddU,D.ddN,D.ddS,D.ddR],y.f)
D.cnF=x(["Inteiro Teor","Explica\xe7\xe3o"],y.s)
D.VD=new C.Gx(0,"todos")
D.dIg=new B.aJ(D.VD,"Todas",A.o)
D.evG=new C.Gx(1,"emenda")
D.dJr=new B.aJ(D.evG,"Emendas Constitucionais",A.ao)
D.evI=new C.Gx(3,"complementar")
D.dJZ=new B.aJ(D.evI,"Leis Complementares",A.dd)
D.evH=new C.Gx(2,"lei")
D.dIp=new B.aJ(D.evH,"Leis Ordin\xe1rias",A.ar)
D.evJ=new C.Gx(4,"mp")
D.dHz=new B.aJ(D.evJ,"Medidas Provis\xf3rias",A.bU)
D.evK=new C.Gx(5,"decreto")
D.dI4=new B.aJ(D.evK,"Decretos",A.cs)
D.csb=x([D.dIg,D.dJr,D.dJZ,D.dIp,D.dHz,D.dI4],B.G("o<+(Gx,c,E)>"))
D.cBe=x([],y.f)
D.dku=new B.B(A.hb,Z.L8,null)
D.bwa=new B.a7(A.dW,14,E.bF,null,null,null)
D.e8a=new B.t(!0,E.bF,null,null,null,null,12,A.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elc=new B.H("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e8a,null,null,null,A.x,null,1,null,null)
D.baS=new B.aN(1,A.P,D.elc,null)
D.cwr=x([D.bwa,A.aW,D.baS],y.p)
D.dP1=new B.dl(A.a9,A.d,A.e,A.i,null,A.j,null,0,D.cwr,null)
D.dUy=new B.al(1/0,1)
D.dVS=new H.dh(Y.auZ,null)
D.ek5=new B.H("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dWH=new B.eu(D.ek5,null,null,null,null,null,null,null,null,null,null,null,null,A.ab,!1,null,null,null,A.u,null)
D.e5g=new B.t(!0,A.a6,null,null,null,null,14,null,A.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6x=new B.t(!0,A.a5,null,null,null,null,20,A.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8u=new B.t(!0,A.a6,null,null,null,null,14,A.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8w=new B.t(!0,E.bF,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9k=new B.t(!0,E.bF,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea9=new B.t(!0,E.bF,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaB=new B.t(!0,A.a5,null,null,null,null,12,A.T,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebP=new B.t(!0,Af.fP,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egN=new B.H("Mais recentes primeiro",null,G.be,null,null,null,null,null,null,null,null)
D.ejV=new B.H("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.be,null,null,null,null,null,null,null,null)
D.eq5=new B.H("Ler Inteiro Teor no App",null,A.kl,null,null,null,null,null,null,null,null)
D.esD=new B.H("EMENTA OFICIAL",null,R.Jl,null,null,null,null,null,null,null,null)
D.etu=new B.H("Acessar no Portal do Planalto",null,A.bj,null,null,null,null,null,null,null,null)
D.ev_=new B.H("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hM,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["+kop0Tw7mLA13my4i5xlH22mmLw="]=a.current})($__dart_deferred_initializers__);