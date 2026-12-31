((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,F,Q,R,S,T,U,V,W,X,Y,Z,C={VY:function VY(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.z=i
_.a=j},
xH(d){var x=d==null?null:A.b.p(J.a0(d))
return x==null?"":x},
eNr(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.Q(d),n=C.xH(o.h(d,"data_dou")),m=C.xH(o.h(d,"data_publicacao")),l=C.xH(o.h(d,"numero_ato"))
C.xH(o.h(d,"id"))
x=C.xH(o.h(d,r)).length===0?"Lei":C.xH(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.xH(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.xH(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.xH(o.h(d,"url"))
s=C.xH(o.h(d,q)).length===0?null:C.xH(o.h(d,q))
return new C.lv(x,w,l,v,u,n,t,s,C.xH(o.h(d,p)).length===0?null:C.xH(o.h(d,p)),null)},
f9Y(d){var x,w,v,u,t,s,r,q=B.I(D.aak,y.o),p=B.ar(y.N)
for(x=0;x<9;++x){w=D.aak[x]
v=B.V("\\s+",!0,!1,!1,!1)
p.E(0,B.a4(w.c.toLowerCase(),v,""))}for(v=J.af(d);v.t();){u=v.gC(v)
t=u.c
s=B.V("\\s+",!0,!1,!1,!1)
r=B.a4(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.bi(q,new C.e2o())
return q},
f7g(d,e,f){var x=B.a5(d).i("X<1>")
x=B.I(new B.X(d,new C.e_F(e,f),x),x.i("N.E"))
return x},
e_0(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
ewr(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.an
if(A.b.k(x,"lei complementar"))return A.de
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cs
return A.aq},
dZ0(){var x=0,w=B.m(y.e),v,u,t
var $async$dZ0=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ai.Nw("resenha_diaria",!0,A.H5,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dZ0)
case 3:u=t.bI(e,C.fag(),y.o)
u=B.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$dZ0,w)},
eSh(d){return new C.LO(d,null)},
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
e2o:function e2o(){},
GD:function GD(d,e){this.a=d
this.b=e},
e_F:function e_F(d,e){this.a=d
this.b=e},
LO:function LO(d,e){this.d=d
this.a=e},
b1A:function b1A(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dsW:function dsW(d){this.a=d},
dsX:function dsX(d,e){this.a=d
this.b=e},
dsY:function dsY(d){this.a=d},
dsN:function dsN(d){this.a=d},
dt0:function dt0(d){this.a=d},
dt2:function dt2(){},
dt1:function dt1(d,e,f){this.a=d
this.b=e
this.c=f},
dt3:function dt3(d,e){this.a=d
this.b=e},
dsT:function dsT(d,e){this.a=d
this.b=e},
dsU:function dsU(d){this.a=d},
dsS:function dsS(d){this.a=d},
dsP:function dsP(d,e){this.a=d
this.b=e},
dsR:function dsR(d){this.a=d},
dsQ:function dsQ(d){this.a=d},
dt_:function dt_(d,e){this.a=d
this.b=e},
dsZ:function dsZ(d,e){this.a=d
this.b=e},
dsO:function dsO(d,e){this.a=d
this.b=e},
dsV:function dsV(d,e){this.a=d
this.b=e},
a2K:function a2K(d,e){this.c=d
this.a=e},
cly:function cly(d,e){this.a=d
this.b=e},
clx:function clx(d){this.a=d},
clz:function clz(d){this.a=d},
clA:function clA(d){this.a=d},
a0E:function a0E(d,e){this.c=d
this.a=e},
bWb:function bWb(){},
bWc:function bWc(){},
bWd:function bWd(d){this.a=d},
bWe:function bWe(d){this.a=d},
bWf:function bWf(){},
adm:function adm(d,e,f){this.c=d
this.d=e
this.a=f},
aAf:function aAf(d,e,f,g,h,i,j,k,l,m){var _=this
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
bkA:function bkA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkB:function bkB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bkC:function bkC(d,e){this.a=d
this.b=e},
bkz:function bkz(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bky:function bky(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,K,A2,A3,G,A4,A5,A6,L,A7,A8,E,A9,Aa,M,Ab,Ac,Ad,H,Ae,Af,Ag,Ah,Ai,I,N
J=c[1]
B=c[0]
A=c[2]
O=c[327]
P=c[312]
F=c[334]
Q=c[360]
R=c[395]
S=c[623]
T=c[949]
U=c[948]
V=c[386]
W=c[185]
X=c[199]
Y=c[952]
Z=c[951]
C=a.updateHolder(c[51],C)
D=c[947]
A_=c[896]
A0=c[374]
A1=c[429]
K=c[319]
A2=c[950]
A3=c[673]
G=c[552]
A4=c[315]
A5=c[595]
A6=c[112]
L=c[828]
A7=c[713]
A8=c[310]
E=c[352]
A9=c[817]
Aa=c[854]
M=c[855]
Ab=c[857]
Ac=c[534]
Ad=c[550]
H=c[298]
Ae=c[420]
Af=c[617]
Ag=c[507]
Ah=c[339]
Ai=c[274]
I=c[255]
N=c[215]
C.VY.prototype={
A(d){var x=this
return new C.aAf(x.c,x.d,48,4,x.r,x.w,x.x,0.55,x.z,null)}}
C.lv.prototype={}
C.GD.prototype={
P(){return"TipoFiltroNovidades."+this.b}}
C.LO.prototype={
J(){return new C.b1A(D.cBq,D.VH,new B.cq(A.aZ,$.az()),B.iD(0,!0,null,null))}}
C.b1A.prototype={
a2(){this.a7()
this.bIM()
this.RH()},
m(){var x=this.w
x.a4$=$.az()
x.X$=0
this.x.m()
this.a_()},
RH(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p
var $async$RH=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bi(),$async$RH)
case 6:t=e
x=7
return B.b(t.aN("String","radar_novidades_last_seen",new B.aF(Date.now(),0,!1).ck()),$async$RH)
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
return B.l($async$RH,w)},
RW(d){return this.bmG(d)},
bIM(){return this.RW(!1)},
bmG(d){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$RW=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dsW(r))
u=4
r.a.toString
x=7
return B.b(C.dZ0(),$async$RW)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dsX(r,q))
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
if(r.c!=null&&d){r.l(new C.dsY(r))
r.c.a0(y.q).f.aQ(D.dYH)}x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$RW,w)},
bIJ(d){var x=null,w=this.c
w.toString
B.dL(A.x,x,new C.dsN(d),x,w,!0,!0,!0,A1.dO,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.f9Y(l.d),i=C.f7g(j,l.r,l.f),h=B.ad(d,A.Y,y.w).w.a.a,g=h>=1024?56:16
if(h>=1280)x=3
else x=h>=768?2:1
w=l.bIK(d)
v=y.p
u=B.x(B.a([l.bkZ(),A.z,l.box(j.length)],v),A.n,k,A.d,A.e,0,A.j)
t=B.w(k,k,A.h,k,k,D.aLf,k,8,k,k,k,k,k,8)
s=h>=640
r=B.d("Novidades Legislativas do Planalto",k,k,k,k,k,B.ae(k,k,A.a5,k,k,k,k,k,k,k,k,s?18:16,k,k,A.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
q=i.length
p=B.r(999)
o=B.ai(A.an.j(0.3),1)
n=i.length
m=n===1?"ato":"atos"
q=B.a([B.a1(B.x(B.a([B.G(B.a([t,A.N,new B.bU(1,A.ar,r,k),A.N,W.aEp(new C.dt0(i),k,B.w(k,B.d(""+n+" "+m,k,k,k,k,k,D.ech,k,k,k),A.h,k,k,new B.u(k,k,o,p,k,k,A.l),k,k,k,k,G.fu,k,k,k),q)],v),A.i,k,A.d,A.e,0,k),A.aP,D.em_],v),A.n,k,A.d,A.e,0,A.j),1)],v)
if(s)A.c.v(q,B.a([l.azJ(A.uX,-340),A.aY,l.azJ(A.bY,340)],v))
t=B.G(q,A.n,k,A.d,A.e,0,k)
s=A4.h_(!0,k,l.x,new C.dt1(l,h,i),B.bQ(i,0,B.cu(10,"count",y.S),B.a5(i).c).gD(0),k,new B.P(g,0,g,0),k,A.qe,A.a9,new C.dt2(),!1)
r=B.a([B.G(B.a([D.byo,A.N,B.a1(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+i.length+")",k,k,k,k,k,D.eaz,k,k,k),1),D.eiV],v),A.i,k,A.d,A.e,0,k),A.z],v)
if(i.length===0){q=A.x.j(0.4)
p=B.r(16)
r.push(B.w(k,D.ex0,A.h,k,k,new B.u(q,k,B.ai(A.f.j(0.05),1),p,k,k,A.l),k,k,k,k,Ad.k4,k,k,1/0))}v=B.a([new H.dd(B.x(B.a([new B.B(new B.P(g,16,g,8),u,k),A.J,new B.B(new B.P(g,0,g,0),t,k),A.Z,new B.aa(k,196,s,k),A.J,new B.B(new B.P(g,0,g,0),B.x(r,A.n,k,A.d,A.e,0,A.j),k)],v),A.i,k,A.d,A.e,0,A.j),k)],v)
u=i.length
if(u!==0)v.push(new B.hF(new B.P(g,0,g,0),X.aJm(!0,!0,new B.la(x,14,14,1,178),new C.dt3(l,i),u),k))
v.push(D.dXU)
return B.bB(w,A.L,H.n0(k,k,k,k,A.qe,v),k,k,k)},
bIK(d){var x=null,w=B.aO(new B.dN(new C.dsT(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dsU(this)
return B.eY(B.a([new B.B(U.a0J,B.b4(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(40,40,t?D.dmi:D.bx4,x),A.b8,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hB(0,new B.av(u,1,A.B,-1)),x,x,A.T),x)],y.p),A.L,new C.adm(B.w(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dWB,x),!0,0,x,x,new B.B(A.DN,w,x),72,A.K,D.b0_,64)},
bkZ(){var x=this,w=null,v=B.ae(w,w,A.a3.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.bd(w,w,w,w,D.bwn,w,w,new C.dsR(x),w,w,w,"Limpar busca",w),t=A.x.j(0.7)
return B.d2(w,A.t,!1,w,!0,A.u,w,B.d4(),x.w,w,w,w,w,w,2,B.er(w,w,w,A.pa,w,w,w,w,!0,new B.cf(4,B.r(12),new B.av(A.f.j(0.1),1,A.B,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cf(4,B.r(12),new B.av(A.o.j(0.5),1,A.B,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.PE,w,w,w,w,w,w,u,w,w,w,w,w,w),A.E,!0,w,w,!0,w,!1,w,A.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dsS(x),w,w,w,!1,w,w,!1,w,!0,w,A.ao,w,w,w,w,w,w,w,w,w,w,w,S.lS,!0,A.ah,w,A.b0,w,w,w,w)},
box(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.css[w]
u=v.a
t=q.r===u?v.c:A.x.j(0.7)
s=q.r===u?A.A:new B.av(A.f.j(0.1),1,A.B,-1)
r=u===D.VH?x:v.b
u=q.r===u?A.f:A.a3
A.c.v(n,B.a([new B.h0(B.aG(!1,p,!0,new B.B(A9.yi,B.d(r,p,p,p,p,p,new B.v(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.bg,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dt_(q,v),p,p,p,p,p,p,p),A.T,!1,0,t,p,p,p,new B.lC(s),!0,A.h,A.H,p,p),A.N],o))}return B.dp(B.G(n,A.i,p,A.d,A.e,0,p),p,A.E,p,p,p,p,!1,A.a9)},
azJ(d,e){var x=null,w=A.f.j(0.1)
return B.b4(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(32,32,B.an(d,A.a5,x,x,x,16),x),A.b8,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dsO(this,e),x,x,x,x,x,x,x),A.h,A.x,0,x,x,new B.hB(0,new B.av(w,1,A.B,-1)),x,x,A.T)},
aIQ(d,e){var x,w,v=null,u=d.b,t=C.ewr(u),s=A.x.j(e?0.85:0.8),r=B.r(16),q=B.r(16),p=B.r(16),o=B.ai(t.j(0.3),1),n=e?new B.b1(A.aR,A.aU,A.P,B.a([t.j(0.1),A.x.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.r(999),k=B.ai(t.j(0.4),1)
l=B.w(v,B.d(u,v,1,A.y,v,v,B.ae(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.l),v,v,v,v,G.fu,v,v,v)
u=e?A.an.j(0.1):A.f.j(0.05)
m=B.r(6)
k=B.ai(e?A.an.j(0.2):A.f.j(0.1),1)
x=C.e_0(d.r)
w=y.p
m=B.G(B.a([new B.bU(1,A.ar,l,v),A.N,B.w(v,B.G(B.a([D.bw8,A.bG,B.d(x,v,v,v,v,v,B.ae(v,v,e?E.bE:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.i,v,A.d,A.F,0,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.l),v,v,v,v,G.fu,v,v,v)],w),A.i,v,A.d,A.e,0,v)
u=B.a([m,A.Z,B.d(d.c,v,1,A.y,v,v,B.ae(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.an.j(0.2)
l=B.r(4)
k=B.ai(A.an.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ai,B.w(v,B.d(x,v,v,v,v,v,D.edW,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.l),v,v,v,v,G.fu,v,v,v)],w))}u.push(A.aa)
u.push(B.a1(B.d(d.f,v,3,A.y,v,v,B.ae(v,v,A.a3.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.w(v,B.G(B.a([B.a1(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.eaB,v,v,v),1),B.w(v,Q.jE,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ac),v,28,v,v,v,v,v,28)],w),A.i,v,A.d,A.e,0,v),A.h,v,v,new B.u(v,v,new B.bs(new B.av(m,1,A.B,-1),A.A,A.A,A.A),v,v,v,A.l),v,v,v,v,Af.p9,v,v,v))
return B.b4(!1,A.H,!0,r,B.aG(!1,q,!0,B.w(v,B.x(u,A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.u(v,v,o,p,v,n,A.l),v,v,v,v,A.af,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dsV(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.T)},
bIL(d){return this.aIQ(d,!1)}}
C.a2K.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.ewr(s),q=B.ad(d,A.Y,y.w).w,p=r.j(0.2),o=B.r(999),n=B.ai(r.j(0.4),1)
o=B.w(u,B.d(s,u,1,A.y,u,u,B.ae(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.l),u,u,u,u,G.fu,u,u,u)
n=A.an.j(0.1)
p=B.r(6)
s=B.ai(A.an.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.G(B.a([new B.bU(1,A.ar,o,u),A.N,new B.bU(1,A.ar,B.w(u,B.G(B.a([D.bts,A.bG,new B.bU(1,A.ar,B.d("Data de Publica\xe7\xe3o: "+C.e_0(x),u,1,A.y,u,u,D.ebq,u,u,u),u)],w),A.i,u,A.d,A.F,0,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.l),u,u,u,u,A.fr,u,u,u),u)],w),A.i,u,A.d,A.e,0,u),A.ai,B.d(t.c,u,u,u,u,u,D.e8B,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,O.to,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.j)
p=A.f.j(0.03)
o=B.r(12)
n=B.ai(A.f.j(0.05),1)
o=B.w(u,B.G(B.a([D.bxl,A.N,D.bbs,B.d(C.e_0(x),u,u,u,u,u,D.ecK,u,u,u)],w),A.i,u,A.d,A.e,0,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.l),u,u,u,u,A.bf,u,u,u)
n=A.f.j(0.03)
p=B.r(12)
x=B.ai(A.f.j(0.05),1)
p=B.a([o,A.J,D.euE,A.ai,B.w(u,B.d(t.f,u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.l),u,u,u,u,A.b9,u,u,u)],w)
o=t.z
if(o!=null){n=A.an.j(0.06)
x=B.r(12)
v=B.ai(A.an.j(0.2),1)
A.c.v(p,B.a([A.J,D.dR7,A.ai,B.w(u,B.d(I.HG(o),u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.l),u,u,u,u,A.b9,u,u,u)],w))}p=B.by(!0,u,p,u,u,A.ao,u,u,A.C,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.a1(K.di(D.byy,u,D.es8,new C.cly(this,d),B.c7(A.jq,u,u,u,u,A.f,u,A.j_,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.a1(K.di(A2.F1,u,D.evv,new C.clz(this),B.c7(A.jq,u,u,u,u,A.f,u,A.j_,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.f2(A7.Jv,u,new C.clA(d),B.h7(u,u,u,u,u,u,u,u,u,A.a5,u,A.j_,u,u,u,new B.av(A.f.j(0.1),1,A.B,-1),u,u,u,u)))
return new B.b7(new B.aE(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(Ab.Nz,s,u),Ag.k2,new B.bU(1,A.ar,p,u),B.w(u,B.G(o,A.i,u,A.d,A.e,0,u),A.h,u,u,A_.oI,u,u,u,u,A.af,u,u,u)],w),A.i,u,A.d,A.F,0,A.j),u)}}
C.a0E.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dw(o,B.V("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.ab(o,new C.bWb(),B.a5(o).i("ab<1,c>")).bI(0,new C.bWc())
x=B.I(o,o.$ti.i("N.E"))
o=B.fi(q,new C.bWd(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.y,q,q,Ah.AO,q,q,q),B.d(p.b+" \xb7 "+C.e_0(p.r),q,1,A.y,q,q,F.be,q,q,q)],w),A.n,q,A.d,A.F,0,A.j)
u=B.a([],w)
if(p.x.length!==0)u.push(B.bd(q,q,q,q,D.bwz,q,q,new C.bWe(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eY(u,A.L,new C.adm(new B.em(new C.bWf(),q),A.j0,q),q,0,q,q,o,64,A.K,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.e7k,q,q,q),A.J],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.L)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.v(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.by(!0,q,v,q,q,L.qZ,q,q,A.C,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.HG(p)
return A6.ejw(B.bB(o,A.L,N.eaz(B.a([v,B.by(!0,q,B.a([B.d(p,q,q,q,q,q,B.ae(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qZ,q,q,A.C,!1)],w),q),q,q,q),2)}}
C.adm.prototype={
A(d){return this.c},
gAE(){return this.d}}
C.aAf.prototype={
A(d){var x,w,v,u,t,s=this,r=B.aw(d),q=s.c.gfQ(0)
q.toString
x=d.a0(y.D)
w=(x==null?A.hU:x).w.UQ(s.z,A.V)
x=B.bN(d,A.br)
v=x==null?null:x.gbX()
if(v==null)v=A.aM
x=B.a([],y.n)
for(u=s.d,t=0;t<2;++t)x.push(new C.bkA(u[t],w,d,v).$0())
return new B.aa(null,s.e,B.db(new C.bkB(s,x,q,w,s.x,s.w,r.ax)),null)}}
var z=a.updateTypes(["p(lv,lv)","C(lv)","a2K(A)","a0E(A)","VY(A)","lv(S<c,@>)"])
C.e2o.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ad(x.length!==0?x:e.w,w)},
$S:z+0}
C.e_F.prototype={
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
C.dsW.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dsX.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dsY.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dsN.prototype={
$1(d){return new C.a2K(this.a,null)},
$S:z+2}
C.dt0.prototype={
$3(d,e,f){return B.eQ(A.v,f,null,1+A.k.K(Math.abs(e-this.a.length),0,1)*0.08,null,null)},
$C:"$3",
$R:3,
$S:51}
C.dt2.prototype={
$2(d,e){return A.cd},
$S:11}
C.dt1.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.aa(x,null,this.a.aIQ(this.c[e],!0),null)},
$S:11}
C.dt3.prototype={
$2(d,e){return this.a.bIL(this.b[e])},
$S:28}
C.dsT.prototype={
$0(){return A8.oR(this.b,this.a.a.d)},
$S:0}
C.dsU.prototype={
$0(){return this.a.RW(!0)},
$S:0}
C.dsS.prototype={
$1(d){var x=this.a
return x.l(new C.dsP(x,d))},
$S:2}
C.dsP.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dsR.prototype={
$0(){var x=this.a
x.w.cn(0,A.bO)
x.l(new C.dsQ(x))},
$S:0}
C.dsQ.prototype={
$0(){return this.a.f=""},
$S:0}
C.dt_.prototype={
$0(){var x=this.a
return x.l(new C.dsZ(x,this.b))},
$S:0}
C.dsZ.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dsO.prototype={
$0(){var x,w=this.a.x,v=w.gbF(0).at
v.toString
x=A.c.gd1(w.f).Q
x.toString
return w.fm(A.k.K(v+this.b,0,x),A.ce,A.hV)},
$S:0}
C.dsV.prototype={
$0(){return this.a.bIJ(this.b)},
$S:0}
C.cly.prototype={
$0(){var x,w=this.b
B.ag(w,!1).aK(null)
x=B.bo(new C.clx(this.a),null,y.z)
B.ag(w,!1).al(x)},
$S:0}
C.clx.prototype={
$1(d){return new C.a0E(this.a.c,null)},
$S:z+3}
C.clz.prototype={
$0(){return B.jj(B.dj(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.clA.prototype={
$0(){B.ag(this.a,!1).aK(null)
return null},
$S:0}
C.bWb.prototype={
$1(d){return I.HG(A.b.p(d))},
$S:6}
C.bWc.prototype={
$1(d){return d.length!==0},
$S:1}
C.bWd.prototype={
$0(){return B.dt(this.a)},
$S:0}
C.bWe.prototype={
$0(){return B.jj(B.dj(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.bWf.prototype={
$1(d){var x=N.e8a(d)
x.toString
return new C.VY(x,D.cnW,A.o,A.a5,A.a3,14,null)},
$S:z+4}
C.bkA.prototype={
$0(){var x,w=this,v=null,u=B.lc(v,A.c4,v,v,v,B.bE(v,v,v,v,v,v,v,v,v,w.b,w.a),A.ah,w.c.a0(y.I).w,v,w.d,A.bD)
u.jP()
x=u.b.c
u.m()
return x},
$S:157}
C.bkB.prototype={
$2(d,e){var x=this,w=x.c
return B.cR(w,new C.bkz(x.a,w,new C.bkC(x.b,e.b/2),x.d,x.e,x.f,x.r),null,null)},
$S:147}
C.bkC.prototype={
$1(d){var x=this.b,w=A.k.K(this.a[d],0,x),v=x*d+(x-w)/2
return new B.W(v,v+w)},
$S:1653}
C.bkz.prototype={
$2(b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.b.x
a9===$&&B.e()
x=A.k.K(a9,0,1)
w=A.k.dl(x)
v=A.m.K(w+1,0,1)
u=x-w
a9=B.bN(b0,A.al)
a9=a9==null?a8:a9.ax
t=a9===!0?0:a7.a.y*0.8
a9=a7.c
s=a9.$1(w)
r=s.a
q=s.b
p=a9.$1(v)
o=p.a
n=p.b
m=r+(o-r)*new B.cz(t,1,A.ed).aa(0,u)
a9=q+(n-q)*new B.cz(0,1-t,A.ce).aa(0,u)-m
l=a7.a
k=l.f
j=k/(0.6+0.4*(a9/((q-r)*(1-u)+(n-o)*u)))
i=y.p
h=B.a([],i)
for(g=B.h6(l.d,0,y.N),f=J.af(g.a),g=g.b,e=new B.fR(f,g),d=l.c,a0=a7.d,a1=a7.e,a2=a7.f;e.t();){a3={}
a4=e.c
a4=a4>=0?new B.W(g+a4,f.gC(f)):B.ay(B.d7())
a3.a=null
a5=a3.a=a4.a
a6=d.d
a3=B.ce(A.bs,new B.cS(A.v,a8,a8,B.d(a4.b,a8,1,A.Uv,a8,!1,a0.cd(B.aI(a1,a2,A.k.K(1-Math.abs(x-a5),0,1))),a8,a8,a8),a8),A.E,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,new C.bky(a3,l,b0),a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,!1,A.at)
h.push(new B.aR(1,A.O,new B.ks(new B.oC(a8,a8,a8,a8,a8,a6===a5,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,A.S,a8,a8,a8,a8),!1,!1,a8,!1,!1,a3,a8),a8))}h=B.G(h,A.i,a8,A.d,A.e,0,a8)
return new B.aL(A.Q,a8,A.X,A.u,B.a([h,B.ba(2+(k-j)/2,new B.cd(new B.u(l.r,a8,a8,B.r(k),a8,a8,A.l),A.ax,a8,a8),j,a8,m,a8,a8,a9)],i),a8)},
$S:53}
C.bky.prototype={
$0(){return this.b.c.fm(this.a.a,A.fc,P.im(this.c,A5.fO))},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"fag","eNr",5)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.U,[C.VY,C.a2K,C.a0E,C.adm,C.aAf])
w(C.lv,B.T)
x(B.cn,[C.e2o,C.dt2,C.dt1,C.dt3,C.bkB,C.bkz])
w(C.GD,B.eR)
x(B.bD,[C.e_F,C.dsN,C.dt0,C.dsS,C.clx,C.bWb,C.bWc,C.bWf,C.bkC])
w(C.LO,B.R)
w(C.b1A,B.Z)
x(B.c3,[C.dsW,C.dsX,C.dsY,C.dsT,C.dsU,C.dsP,C.dsR,C.dsQ,C.dt_,C.dsZ,C.dsO,C.dsV,C.cly,C.clz,C.clA,C.bWd,C.bWe,C.bkA,C.bky])})()
B.bm(b.typeUniverse,JSON.parse('{"VY":{"U":[],"h":[]},"a2K":{"U":[],"h":[]},"a0E":{"U":[],"h":[]},"LO":{"R":[],"h":[]},"b1A":{"Z":["LO"]},"adm":{"U":[],"h":[]},"aAf":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{D:x("ml"),I:x("k6"),O:x("o<F>"),f:x("o<lv>"),s:x("o<c>"),p:x("o<h>"),n:x("o<O>"),e:x("K<lv>"),w:x("de"),o:x("lv"),N:x("c"),q:x("fE"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aLf=new B.u(E.bE,null,null,null,null,null,A.ac)
D.elI=new B.H("Novidades",null,A0.Ux,null,null,null,A.y,null,1,null,null)
D.eqq=new B.H("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,F.be,null,null,null,A.y,null,1,null,null)
D.cvG=x([D.elI,D.eqq],y.p)
D.b0_=new B.eg(A.C,A.d,A.F,A.i,null,A.j,null,0,D.cvG,null)
D.eu8=new B.H("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,F.be,null,null,null,null,null,null,null,null)
D.bbs=new B.aR(1,A.O,D.eu8,null)
D.bts=new B.a9(M.rf,14,E.bE,null,null,null)
D.bw8=new B.a9(M.rf,12,E.bE,null,null,null)
D.bwn=new B.a9(A.cQ,16,A.a3,null,null,null)
D.bwz=new B.a9(A3.hy,20,A.a3,null,null,null)
D.bx4=new B.a9(Aa.hd,16,A.a3,null,null,null)
D.bxl=new B.a9(Ac.nP,16,E.bE,null,null,null)
D.byo=new B.a9(A.k7,16,E.bE,null,null,null)
D.byy=new B.a9(A.aV,16,null,null,null,null)
D.de5=new C.lv("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.de3=new C.lv("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.de7=new C.lv("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.dea=new C.lv("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.de6=new C.lv("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.deb=new C.lv("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.de4=new C.lv("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.de9=new C.lv("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.de8=new C.lv("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.aak=x([D.de5,D.de3,D.de7,D.dea,D.de6,D.deb,D.de4,D.de9,D.de8],y.f)
D.cnW=x(["Inteiro Teor","Explica\xe7\xe3o"],y.s)
D.VH=new C.GD(0,"todos")
D.dK6=new B.aK(D.VH,"Todas",A.o)
D.exH=new C.GD(1,"emenda")
D.dLi=new B.aK(D.exH,"Emendas Constitucionais",A.an)
D.exJ=new C.GD(3,"complementar")
D.dLQ=new B.aK(D.exJ,"Leis Complementares",A.de)
D.exI=new C.GD(2,"lei")
D.dKf=new B.aK(D.exI,"Leis Ordin\xe1rias",A.aq)
D.exK=new C.GD(4,"mp")
D.dJp=new B.aK(D.exK,"Medidas Provis\xf3rias",A.bU)
D.exL=new C.GD(5,"decreto")
D.dJV=new B.aK(D.exL,"Decretos",A.cs)
D.css=x([D.dK6,D.dLi,D.dLQ,D.dKf,D.dJp,D.dJV],B.D("o<+(GD,c,F)>"))
D.cBq=x([],y.f)
D.dmi=new B.B(A.hc,Z.Lg,null)
D.bwt=new B.a9(A.dV,14,E.bE,null,null,null)
D.eag=new B.v(!0,E.bE,null,null,null,null,12,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eng=new B.H("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.eag,null,null,null,A.y,null,1,null,null)
D.bba=new B.aR(1,A.O,D.eng,null)
D.cwI=x([D.bwt,A.aY,D.bba],y.p)
D.dR7=new B.dn(A.a9,A.d,A.e,A.i,null,A.j,null,0,D.cwI,null)
D.dWB=new B.am(1/0,1)
D.dXU=new H.dd(Y.avj,null)
D.ema=new B.H("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dYH=new B.ey(D.ema,null,null,null,null,null,null,null,null,null,null,null,null,A.ab,!1,null,null,null,A.u,null)
D.e7k=new B.v(!0,A.a3,null,null,null,null,14,null,A.bF,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8B=new B.v(!0,A.a5,null,null,null,null,20,A.ak,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaz=new B.v(!0,A.a3,null,null,null,null,14,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaB=new B.v(!0,E.bE,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebq=new B.v(!0,E.bE,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ech=new B.v(!0,E.bE,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecK=new B.v(!0,A.a5,null,null,null,null,12,A.V,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edW=new B.v(!0,Ae.fL,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiV=new B.H("Mais recentes primeiro",null,F.be,null,null,null,null,null,null,null,null)
D.em_=new B.H("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,F.be,null,null,null,null,null,null,null,null)
D.es8=new B.H("Ler Inteiro Teor no App",null,A.kh,null,null,null,null,null,null,null,null)
D.euE=new B.H("EMENTA OFICIAL",null,R.Jt,null,null,null,null,null,null,null,null)
D.evv=new B.H("Acessar no Portal do Planalto",null,A.bl,null,null,null,null,null,null,null,null)
D.ex0=new B.H("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hM,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["5Ko18Gnx8XlSFngqnmOWW4+fbCY="]=a.current})($__dart_deferred_initializers__);