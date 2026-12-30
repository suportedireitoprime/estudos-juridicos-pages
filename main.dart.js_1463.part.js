((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,F,Q,R,S,T,U,V,W,X,Y,Z,C={VV:function VV(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.z=i
_.a=j},
xB(d){var x=d==null?null:A.b.p(J.a_(d))
return x==null?"":x},
eMs(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.Q(d),n=C.xB(o.h(d,"data_dou")),m=C.xB(o.h(d,"data_publicacao")),l=C.xB(o.h(d,"numero_ato"))
C.xB(o.h(d,"id"))
x=C.xB(o.h(d,r)).length===0?"Lei":C.xB(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.xB(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.xB(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.xB(o.h(d,"url"))
s=C.xB(o.h(d,q)).length===0?null:C.xB(o.h(d,q))
return new C.lv(x,w,l,v,u,n,t,s,C.xB(o.h(d,p)).length===0?null:C.xB(o.h(d,p)),null)},
f8W(d){var x,w,v,u,t,s,r,q=B.I(D.aaf,y.o),p=B.ar(y.N)
for(x=0;x<9;++x){w=D.aaf[x]
v=B.V("\\s+",!0,!1,!1,!1)
p.E(0,B.a4(w.c.toLowerCase(),v,""))}for(v=J.af(d);v.t();){u=v.gC(v)
t=u.c
s=B.V("\\s+",!0,!1,!1,!1)
r=B.a4(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.bg(q,new C.e1y())
return q},
f6e(d,e,f){var x=B.a3(d).i("X<1>")
x=B.I(new B.X(d,new C.dZL(e,f),x),x.i("M.E"))
return x},
dZ7(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
evu(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.ao
if(A.b.k(x,"lei complementar"))return A.dd
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cs
return A.ar},
dY6(){var x=0,w=B.m(y.e),v,u,t
var $async$dY6=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Aj.Nu("resenha_diaria",!0,A.H_,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dY6)
case 3:u=t.bI(e,C.f9e(),y.o)
u=B.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$dY6,w)},
eRi(d){return new C.LO(d,null)},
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
e1y:function e1y(){},
GD:function GD(d,e){this.a=d
this.b=e},
dZL:function dZL(d,e){this.a=d
this.b=e},
LO:function LO(d,e){this.d=d
this.a=e},
b1y:function b1y(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
ds6:function ds6(d){this.a=d},
ds7:function ds7(d,e){this.a=d
this.b=e},
ds8:function ds8(d){this.a=d},
drY:function drY(d){this.a=d},
dsb:function dsb(d){this.a=d},
dsd:function dsd(){},
dsc:function dsc(d,e,f){this.a=d
this.b=e
this.c=f},
dse:function dse(d,e){this.a=d
this.b=e},
ds3:function ds3(d,e){this.a=d
this.b=e},
ds4:function ds4(d){this.a=d},
ds2:function ds2(d){this.a=d},
ds_:function ds_(d,e){this.a=d
this.b=e},
ds1:function ds1(d){this.a=d},
ds0:function ds0(d){this.a=d},
dsa:function dsa(d,e){this.a=d
this.b=e},
ds9:function ds9(d,e){this.a=d
this.b=e},
drZ:function drZ(d,e){this.a=d
this.b=e},
ds5:function ds5(d,e){this.a=d
this.b=e},
a2K:function a2K(d,e){this.c=d
this.a=e},
ckV:function ckV(d,e){this.a=d
this.b=e},
ckU:function ckU(d){this.a=d},
ckW:function ckW(d){this.a=d},
ckX:function ckX(d){this.a=d},
a0D:function a0D(d,e){this.c=d
this.a=e},
bW5:function bW5(){},
bW6:function bW6(){},
bW7:function bW7(d){this.a=d},
bW8:function bW8(d){this.a=d},
bW9:function bW9(){},
adp:function adp(d,e,f){this.c=d
this.d=e
this.a=f},
aAg:function aAg(d,e,f,g,h,i,j,k,l,m){var _=this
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
this.c=f}},D,A_,A0,A1,K,A2,A3,G,A4,A5,A6,A7,L,A8,A9,E,Aa,Ab,M,Ac,Ad,Ae,H,Af,Ag,Ah,Ai,Aj,I,N
J=c[1]
B=c[0]
A=c[2]
O=c[329]
P=c[314]
F=c[336]
Q=c[362]
R=c[397]
S=c[628]
T=c[958]
U=c[957]
V=c[388]
W=c[185]
X=c[199]
Y=c[961]
Z=c[960]
C=a.updateHolder(c[51],C)
D=c[956]
A_=c[904]
A0=c[376]
A1=c[431]
K=c[321]
A2=c[959]
A3=c[678]
G=c[555]
A4=c[317]
A5=c[599]
A6=c[775]
A7=c[112]
L=c[836]
A8=c[718]
A9=c[312]
E=c[354]
Aa=c[825]
Ab=c[862]
M=c[863]
Ac=c[865]
Ad=c[537]
Ae=c[553]
H=c[289]
Af=c[422]
Ag=c[622]
Ah=c[509]
Ai=c[341]
Aj=c[276]
I=c[258]
N=c[215]
C.VV.prototype={
A(d){var x=this
return new C.aAg(x.c,x.d,48,4,x.r,x.w,x.x,0.55,x.z,null)}}
C.lv.prototype={}
C.GD.prototype={
P(){return"TipoFiltroNovidades."+this.b}}
C.LO.prototype={
J(){return new C.b1y(D.cBm,D.VF,new B.cq(A.b_,$.aA()),B.iD(0,!0,null,null))}}
C.b1y.prototype={
a2(){this.a7()
this.bIt()
this.RI()},
m(){var x=this.w
x.a4$=$.aA()
x.X$=0
this.x.m()
this.a_()},
RI(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p
var $async$RI=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bi(),$async$RI)
case 6:t=e
x=7
return B.b(t.aN("String","radar_novidades_last_seen",new B.aD(Date.now(),0,!1).ce()),$async$RI)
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
return B.l($async$RI,w)},
RX(d){return this.bmp(d)},
bIt(){return this.RX(!1)},
bmp(d){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$RX=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.ds6(r))
u=4
r.a.toString
x=7
return B.b(C.dY6(),$async$RX)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.ds7(r,q))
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
if(r.c!=null&&d){r.l(new C.ds8(r))
r.c.a0(y.q).f.aR(D.dWK)}x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$RX,w)},
bIq(d){var x=null,w=this.c
w.toString
B.dL(A.y,x,new C.drY(d),x,w,!0,!0,!0,A1.dK,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.f8W(l.d),i=C.f6e(j,l.r,l.f),h=B.ad(d,A.Y,y.w).w.a.a,g=h>=1024?56:16
if(h>=1280)x=3
else x=h>=768?2:1
w=l.bIr(d)
v=y.p
u=B.w(B.a([l.bkN(),A.z,l.bog(j.length)],v),A.n,k,A.d,A.e,0,A.j)
t=B.v(k,k,A.h,k,k,D.aL3,k,8,k,k,k,k,k,8)
s=h>=640
r=B.d("Novidades Legislativas do Planalto",k,k,k,k,k,B.ae(k,k,A.a5,k,k,k,k,k,k,k,k,s?18:16,k,k,A.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
q=i.length
p=B.q(999)
o=B.ai(A.ao.j(0.3),1)
n=i.length
m=n===1?"ato":"atos"
q=B.a([B.a1(B.w(B.a([B.G(B.a([t,A.N,new B.bS(1,A.aq,r,k),A.N,W.aEp(new C.dsb(i),k,B.v(k,B.d(""+n+" "+m,k,k,k,k,k,D.eal,k,k,k),A.h,k,k,new B.t(k,k,o,p,k,k,A.l),k,k,k,k,G.f6,k,k,k),q)],v),A.i,k,A.d,A.e,0,k),A.aN,D.ek9],v),A.n,k,A.d,A.e,0,A.j),1)],v)
if(s)A.c.v(q,B.a([l.azy(A6.yF,-340),A.aW,l.azy(A.c3,340)],v))
t=B.G(q,A.n,k,A.d,A.e,0,k)
s=A4.fZ(!0,k,l.x,new C.dsc(l,h,i),B.bV(i,0,B.cv(10,"count",y.S),B.a3(i).c).gD(0),k,new B.P(g,0,g,0),k,A.qi,A.a9,new C.dsd(),!1)
r=B.a([B.G(B.a([D.byg,A.N,B.a1(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+i.length+")",k,k,k,k,k,D.e8D,k,k,k),1),D.eh1],v),A.i,k,A.d,A.e,0,k),A.z],v)
if(i.length===0){q=A.y.j(0.4)
p=B.q(16)
r.push(B.v(k,D.evc,A.h,k,k,new B.t(q,k,B.ai(A.f.j(0.05),1),p,k,k,A.l),k,k,k,k,Ae.k8,k,k,1/0))}v=B.a([new H.dk(B.w(B.a([new B.B(new B.P(g,16,g,8),u,k),A.J,new B.B(new B.P(g,0,g,0),t,k),A.Z,new B.aa(k,196,s,k),A.J,new B.B(new B.P(g,0,g,0),B.w(r,A.n,k,A.d,A.e,0,A.j),k)],v),A.i,k,A.d,A.e,0,A.j),k)],v)
u=i.length
if(u!==0)v.push(new B.iE(new B.P(g,0,g,0),X.aJm(!0,!0,new B.kX(x,14,14,1,178),new C.dse(l,i),u),k))
v.push(D.dVW)
return B.bE(w,A.L,H.oh(k,k,k,A.qi,v),k,k,k)},
bIr(d){var x=null,w=B.aQ(new B.dQ(new C.ds3(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.ds4(this)
return B.eX(B.a([new B.B(U.a0G,B.b4(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(40,40,t?D.dkD:D.bwV,x),A.bb,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hA(0,new B.av(u,1,A.B,-1)),x,x,A.T),x)],y.p),A.L,new C.adp(B.v(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dUC,x),!0,0,x,x,new B.B(A.Nb,w,x),72,A.K,D.b_Q,64)},
bkN(){var x=this,w=null,v=B.ae(w,w,A.a3.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.be(w,w,w,w,D.bwd,w,w,new C.ds1(x),w,w,w,"Limpar busca",w),t=A.y.j(0.7)
return B.d3(w,A.t,!1,w,!0,A.u,w,B.d5(),x.w,w,w,w,w,w,2,B.eq(w,w,w,A.pd,w,w,w,w,!0,new B.ce(4,B.q(12),new B.av(A.f.j(0.1),1,A.B,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.ce(4,B.q(12),new B.av(A.o.j(0.5),1,A.B,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.Pz,w,w,w,w,w,w,u,w,w,w,w,w,w),A.E,!0,w,w,!0,w,!1,w,A.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.ds2(x),w,w,w,!1,w,w,!1,w,!0,w,A.an,w,w,w,w,w,w,w,w,w,w,w,S.lO,!0,A.ah,w,A.b1,w,w,w,w)},
bog(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.csm[w]
u=v.a
t=q.r===u?v.c:A.y.j(0.7)
s=q.r===u?A.A:new B.av(A.f.j(0.1),1,A.B,-1)
r=u===D.VF?x:v.b
u=q.r===u?A.f:A.a3
A.c.v(n,B.a([new B.fN(B.aG(!1,p,!0,new B.B(Aa.yh,B.d(r,p,p,p,p,p,new B.u(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.bg,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dsa(q,v),p,p,p,p,p,p,p),A.T,!1,0,t,p,p,p,new B.lB(s),!0,A.h,A.H,p,p),A.N],o))}return B.dp(B.G(n,A.i,p,A.d,A.e,0,p),p,A.E,p,p,p,p,!1,A.a9)},
azy(d,e){var x=null,w=A.f.j(0.1)
return B.b4(!1,A.H,!0,x,B.aG(!1,x,!0,new B.aa(32,32,B.an(d,A.a5,x,x,x,16),x),A.bb,!0,x,x,x,x,x,x,x,x,x,x,x,new C.drZ(this,e),x,x,x,x,x,x,x),A.h,A.y,0,x,x,new B.hA(0,new B.av(w,1,A.B,-1)),x,x,A.T)},
aIF(d,e){var x,w,v=null,u=d.b,t=C.evu(u),s=A.y.j(e?0.85:0.8),r=B.q(16),q=B.q(16),p=B.q(16),o=B.ai(t.j(0.3),1),n=e?new B.aZ(A.aQ,A.aY,A.P,B.a([t.j(0.1),A.y.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.q(999),k=B.ai(t.j(0.4),1)
l=B.v(v,B.d(u,v,1,A.x,v,v,B.ae(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.t(m,v,k,l,v,v,A.l),v,v,v,v,G.f6,v,v,v)
u=e?A.ao.j(0.1):A.f.j(0.05)
m=B.q(6)
k=B.ai(e?A.ao.j(0.2):A.f.j(0.1),1)
x=C.dZ7(d.r)
w=y.p
m=B.G(B.a([new B.bS(1,A.aq,l,v),A.N,B.v(v,B.G(B.a([D.bvZ,A.bC,B.d(x,v,v,v,v,v,B.ae(v,v,e?E.bF:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.i,v,A.d,A.F,0,v),A.h,v,v,new B.t(u,v,k,m,v,v,A.l),v,v,v,v,G.f6,v,v,v)],w),A.i,v,A.d,A.e,0,v)
u=B.a([m,A.Z,B.d(d.c,v,1,A.x,v,v,B.ae(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.ao.j(0.2)
l=B.q(4)
k=B.ai(A.ao.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ai,B.v(v,B.d(x,v,v,v,v,v,D.ec1,v,v,v),A.h,v,v,new B.t(m,v,k,l,v,v,A.l),v,v,v,v,G.f6,v,v,v)],w))}u.push(A.aa)
u.push(B.a1(B.d(d.f,v,3,A.x,v,v,B.ae(v,v,A.a3.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.v(v,B.G(B.a([B.a1(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e8F,v,v,v),1),B.v(v,Q.jF,A.h,v,v,new B.t(A.f.j(0.05),v,v,v,v,v,A.ag),v,28,v,v,v,v,v,28)],w),A.i,v,A.d,A.e,0,v),A.h,v,v,new B.t(v,v,new B.br(new B.av(m,1,A.B,-1),A.A,A.A,A.A),v,v,v,A.l),v,v,v,v,Ag.pc,v,v,v))
return B.b4(!1,A.H,!0,r,B.aG(!1,q,!0,B.v(v,B.w(u,A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.t(v,v,o,p,v,n,A.l),v,v,v,v,A.ac,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.ds5(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.T)},
bIs(d){return this.aIF(d,!1)}}
C.a2K.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.evu(s),q=B.ad(d,A.Y,y.w).w,p=r.j(0.2),o=B.q(999),n=B.ai(r.j(0.4),1)
o=B.v(u,B.d(s,u,1,A.x,u,u,B.ae(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(p,u,n,o,u,u,A.l),u,u,u,u,G.f6,u,u,u)
n=A.ao.j(0.1)
p=B.q(6)
s=B.ai(A.ao.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.G(B.a([new B.bS(1,A.aq,o,u),A.N,new B.bS(1,A.aq,B.v(u,B.G(B.a([D.bth,A.bC,new B.bS(1,A.aq,B.d("Data de Publica\xe7\xe3o: "+C.dZ7(x),u,1,A.x,u,u,D.e9u,u,u,u),u)],w),A.i,u,A.d,A.F,0,u),A.h,u,u,new B.t(n,u,s,p,u,u,A.l),u,u,u,u,A.fu,u,u,u),u)],w),A.i,u,A.d,A.e,0,u),A.ai,B.d(t.c,u,u,u,u,u,D.e6G,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,O.ts,u,u,u))
s=B.w(p,A.n,u,A.d,A.e,0,A.j)
p=A.f.j(0.03)
o=B.q(12)
n=B.ai(A.f.j(0.05),1)
o=B.v(u,B.G(B.a([D.bxd,A.N,D.bbf,B.d(C.dZ7(x),u,u,u,u,u,D.eaO,u,u,u)],w),A.i,u,A.d,A.e,0,u),A.h,u,u,new B.t(p,u,n,o,u,u,A.l),u,u,u,u,A.be,u,u,u)
n=A.f.j(0.03)
p=B.q(12)
x=B.ai(A.f.j(0.05),1)
p=B.a([o,A.J,D.esQ,A.ai,B.v(u,B.d(t.f,u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(n,u,x,p,u,u,A.l),u,u,u,u,A.b7,u,u,u)],w)
o=t.z
if(o!=null){n=A.ao.j(0.06)
x=B.q(12)
v=B.ai(A.ao.j(0.2),1)
A.c.v(p,B.a([A.J,D.dP7,A.ai,B.v(u,B.d(I.HI(o),u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(n,u,v,x,u,u,A.l),u,u,u,u,A.b7,u,u,u)],w))}p=B.bw(!0,u,p,u,u,A.an,u,u,A.C,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.a1(K.de(D.byq,u,D.eqk,new C.ckV(this,d),B.c1(A.jr,u,u,u,u,A.f,u,A.hY,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.a1(K.de(A2.EX,u,D.etH,new C.ckW(this),B.c1(A.jr,u,u,u,u,A.f,u,A.hY,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.f7(A8.Jp,u,new C.ckX(d),B.h5(u,u,u,u,u,u,u,u,u,A.a5,u,A.hY,u,u,u,new B.av(A.f.j(0.1),1,A.B,-1),u,u,u,u)))
return new B.b8(new B.aF(0,1/0,0,q.a.b*0.88),B.w(B.a([new B.B(Ac.Nu,s,u),Ah.k6,new B.bS(1,A.aq,p,u),B.v(u,B.G(o,A.i,u,A.d,A.e,0,u),A.h,u,u,A_.oH,u,u,u,u,A.ac,u,u,u)],w),A.i,u,A.d,A.F,0,A.j),u)}}
C.a0D.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dv(o,B.V("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.ab(o,new C.bW5(),B.a3(o).i("ab<1,c>")).bI(0,new C.bW6())
x=B.I(o,o.$ti.i("M.E"))
o=B.fc(q,new C.bW7(d))
w=y.p
v=B.w(B.a([B.d(p.c,q,1,A.x,q,q,Ai.AM,q,q,q),B.d(p.b+" \xb7 "+C.dZ7(p.r),q,1,A.x,q,q,F.bf,q,q,q)],w),A.n,q,A.d,A.F,0,A.j)
u=B.a([],w)
if(p.x.length!==0)u.push(B.be(q,q,q,q,D.bwp,q,q,new C.bW8(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eX(u,A.L,new C.adp(new B.eh(new C.bW9(),q),A.j2,q),q,0,q,q,o,64,A.K,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.e5p,q,q,q),A.J],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.K)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.u(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bw(!0,q,v,q,q,L.r_,q,q,A.C,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.HI(p)
return A7.eiG(B.bE(o,A.L,N.e9J(B.a([v,B.bw(!0,q,B.a([B.d(p,q,q,q,q,q,B.ae(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.r_,q,q,A.C,!1)],w),q),q,q,q),2)}}
C.adp.prototype={
A(d){return this.c},
gAI(){return this.d}}
C.aAg.prototype={
A(d){var x,w,v,u,t,s=this,r=B.aw(d),q=s.c.gfP(0)
q.toString
x=d.a0(y.D)
w=(x==null?A.hU:x).w.US(s.z,A.V)
x=B.bO(d,A.bq)
v=x==null?null:x.gbV()
if(v==null)v=A.aM
x=B.a([],y.n)
for(u=s.d,t=0;t<2;++t)x.push(new C.bkA(u[t],w,d,v).$0())
return new B.aa(null,s.e,B.d9(new C.bkB(s,x,q,w,s.x,s.w,r.ax)),null)}}
var z=a.updateTypes(["p(lv,lv)","C(lv)","a2K(A)","a0D(A)","VV(A)","lv(U<c,@>)"])
C.e1y.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ac(x.length!==0?x:e.w,w)},
$S:z+0}
C.dZL.prototype={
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
C.ds6.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ds7.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ds8.prototype={
$0(){return this.a.e=!1},
$S:0}
C.drY.prototype={
$1(d){return new C.a2K(this.a,null)},
$S:z+2}
C.dsb.prototype={
$3(d,e,f){return B.eW(A.v,f,null,1+A.k.K(Math.abs(e-this.a.length),0,1)*0.08,null,null)},
$C:"$3",
$R:3,
$S:52}
C.dsd.prototype={
$2(d,e){return A.cd},
$S:11}
C.dsc.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.aa(x,null,this.a.aIF(this.c[e],!0),null)},
$S:11}
C.dse.prototype={
$2(d,e){return this.a.bIs(this.b[e])},
$S:27}
C.ds3.prototype={
$0(){return A9.oO(this.b,this.a.a.d)},
$S:0}
C.ds4.prototype={
$0(){return this.a.RX(!0)},
$S:0}
C.ds2.prototype={
$1(d){var x=this.a
return x.l(new C.ds_(x,d))},
$S:3}
C.ds_.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.ds1.prototype={
$0(){var x=this.a
x.w.cn(0,A.bO)
x.l(new C.ds0(x))},
$S:0}
C.ds0.prototype={
$0(){return this.a.f=""},
$S:0}
C.dsa.prototype={
$0(){var x=this.a
return x.l(new C.ds9(x,this.b))},
$S:0}
C.ds9.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.drZ.prototype={
$0(){var x,w=this.a.x,v=w.gbF(0).at
v.toString
x=A.c.gde(w.f).Q
x.toString
return w.fn(A.k.K(v+this.b,0,x),A.ce,A.hV)},
$S:0}
C.ds5.prototype={
$0(){return this.a.bIq(this.b)},
$S:0}
C.ckV.prototype={
$0(){var x,w=this.b
B.ag(w,!1).aK(null)
x=B.bm(new C.ckU(this.a),null,y.z)
B.ag(w,!1).al(x)},
$S:0}
C.ckU.prototype={
$1(d){return new C.a0D(this.a.c,null)},
$S:z+3}
C.ckW.prototype={
$0(){return B.ji(B.di(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.ckX.prototype={
$0(){B.ag(this.a,!1).aK(null)
return null},
$S:0}
C.bW5.prototype={
$1(d){return I.HI(A.b.p(d))},
$S:6}
C.bW6.prototype={
$1(d){return d.length!==0},
$S:1}
C.bW7.prototype={
$0(){return B.dt(this.a)},
$S:0}
C.bW8.prototype={
$0(){return B.ji(B.di(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.bW9.prototype={
$1(d){var x=N.e7j(d)
x.toString
return new C.VV(x,D.cnQ,A.o,A.a5,A.a3,14,null)},
$S:z+4}
C.bkA.prototype={
$0(){var x,w=this,v=null,u=B.lD(v,A.c6,v,v,v,B.bD(v,v,v,v,v,v,v,v,v,w.b,w.a),A.ah,w.c.a0(y.I).w,v,w.d,A.bE)
u.kd()
x=u.b.c
u.m()
return x},
$S:162}
C.bkB.prototype={
$2(d,e){var x=this,w=x.c
return B.cU(w,new C.bkz(x.a,w,new C.bkC(x.b,e.b/2),x.d,x.e,x.f,x.r),null,null)},
$S:150}
C.bkC.prototype={
$1(d){var x=this.b,w=A.k.K(this.a[d],0,x),v=x*d+(x-w)/2
return new B.W(v,v+w)},
$S:1639}
C.bkz.prototype={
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
m=r+(o-r)*new B.cx(t,1,A.ec).aa(0,u)
a9=q+(n-q)*new B.cx(0,1-t,A.ce).aa(0,u)-m
l=a7.a
k=l.f
j=k/(0.6+0.4*(a9/((q-r)*(1-u)+(n-o)*u)))
i=y.p
h=B.a([],i)
for(g=B.h4(l.d,0,y.N),f=J.af(g.a),g=g.b,e=new B.fR(f,g),d=l.c,a0=a7.d,a1=a7.e,a2=a7.f;e.t();){a3={}
a4=e.c
a4=a4>=0?new B.W(g+a4,f.gC(f)):B.ay(B.d7())
a3.a=null
a5=a3.a=a4.a
a6=d.d
a3=B.cd(A.bs,new B.d1(A.v,a8,a8,B.d(a4.b,a8,1,A.Us,a8,!1,a0.cd(B.aI(a1,a2,A.k.K(1-Math.abs(x-a5),0,1))),a8,a8,a8),a8),A.E,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,new C.bky(a3,l,b0),a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,!1,A.at)
h.push(new B.aN(1,A.O,new B.kr(new B.oA(a8,a8,a8,a8,a8,a6===a5,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,A.S,a8,a8,a8,a8),!1,!1,a8,!1,!1,a3,a8),a8))}h=B.G(h,A.i,a8,A.d,A.e,0,a8)
return new B.aL(A.Q,a8,A.X,A.u,B.a([h,B.bb(2+(k-j)/2,new B.cb(new B.t(l.r,a8,a8,B.q(k),a8,a8,A.l),A.aw,a8,a8),j,a8,m,a8,a8,a9)],i),a8)},
$S:54}
C.bky.prototype={
$0(){return this.b.c.fn(this.a.a,A.fe,P.il(this.c,A5.fQ))},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"f9e","eMs",5)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.T,[C.VV,C.a2K,C.a0D,C.adp,C.aAg])
w(C.lv,B.S)
x(B.cj,[C.e1y,C.dsd,C.dsc,C.dse,C.bkB,C.bkz])
w(C.GD,B.eR)
x(B.bA,[C.dZL,C.drY,C.dsb,C.ds2,C.ckU,C.bW5,C.bW6,C.bW9,C.bkC])
w(C.LO,B.R)
w(C.b1y,B.Z)
x(B.c3,[C.ds6,C.ds7,C.ds8,C.ds3,C.ds4,C.ds_,C.ds1,C.ds0,C.dsa,C.ds9,C.drZ,C.ds5,C.ckV,C.ckW,C.ckX,C.bW7,C.bW8,C.bkA,C.bky])})()
B.bk(b.typeUniverse,JSON.parse('{"VV":{"T":[],"h":[]},"a2K":{"T":[],"h":[]},"a0D":{"T":[],"h":[]},"LO":{"R":[],"h":[]},"b1y":{"Z":["LO"]},"adp":{"T":[],"h":[]},"aAg":{"T":[],"h":[]}}'))
var y=(function rtii(){var x=B.D
return{D:x("mk"),I:x("k6"),O:x("o<F>"),f:x("o<lv>"),s:x("o<c>"),p:x("o<h>"),n:x("o<O>"),e:x("L<lv>"),w:x("dd"),o:x("lv"),N:x("c"),q:x("fE"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aL3=new B.t(E.bF,null,null,null,null,null,A.ag)
D.ejS=new B.H("Novidades",null,A0.Uu,null,null,null,A.x,null,1,null,null)
D.eoB=new B.H("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,F.bf,null,null,null,A.x,null,1,null,null)
D.cvA=x([D.ejS,D.eoB],y.p)
D.b_Q=new B.ei(A.C,A.d,A.F,A.i,null,A.j,null,0,D.cvA,null)
D.esl=new B.H("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,F.bf,null,null,null,null,null,null,null,null)
D.bbf=new B.aN(1,A.O,D.esl,null)
D.bth=new B.a8(M.rg,14,E.bF,null,null,null)
D.bvZ=new B.a8(M.rg,12,E.bF,null,null,null)
D.bwd=new B.a8(A.cQ,16,A.a3,null,null,null)
D.bwp=new B.a8(A3.hA,20,A.a3,null,null,null)
D.bwV=new B.a8(Ab.he,16,A.a3,null,null,null)
D.bxd=new B.a8(Ad.nN,16,E.bF,null,null,null)
D.byg=new B.a8(A.kb,16,E.bF,null,null,null)
D.byq=new B.a8(A.aV,16,null,null,null,null)
D.ddY=new C.lv("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.ddW=new C.lv("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.de_=new C.lv("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.de2=new C.lv("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.ddZ=new C.lv("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.de3=new C.lv("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.ddX=new C.lv("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.de1=new C.lv("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.de0=new C.lv("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.aaf=x([D.ddY,D.ddW,D.de_,D.de2,D.ddZ,D.de3,D.ddX,D.de1,D.de0],y.f)
D.cnQ=x(["Inteiro Teor","Explica\xe7\xe3o"],y.s)
D.VF=new C.GD(0,"todos")
D.dIm=new B.aK(D.VF,"Todas",A.o)
D.evT=new C.GD(1,"emenda")
D.dJx=new B.aK(D.evT,"Emendas Constitucionais",A.ao)
D.evV=new C.GD(3,"complementar")
D.dK4=new B.aK(D.evV,"Leis Complementares",A.dd)
D.evU=new C.GD(2,"lei")
D.dIv=new B.aK(D.evU,"Leis Ordin\xe1rias",A.ar)
D.evW=new C.GD(4,"mp")
D.dHF=new B.aK(D.evW,"Medidas Provis\xf3rias",A.bU)
D.evX=new C.GD(5,"decreto")
D.dIa=new B.aK(D.evX,"Decretos",A.cs)
D.csm=x([D.dIm,D.dJx,D.dK4,D.dIv,D.dHF,D.dIa],B.D("o<+(GD,c,F)>"))
D.cBm=x([],y.f)
D.dkD=new B.B(A.hc,Z.La,null)
D.bwj=new B.a8(A.dW,14,E.bF,null,null,null)
D.e8j=new B.u(!0,E.bF,null,null,null,null,12,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elr=new B.H("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e8j,null,null,null,A.x,null,1,null,null)
D.baY=new B.aN(1,A.O,D.elr,null)
D.cwC=x([D.bwj,A.aW,D.baY],y.p)
D.dP7=new B.dn(A.a9,A.d,A.e,A.i,null,A.j,null,0,D.cwC,null)
D.dUC=new B.al(1/0,1)
D.dVW=new H.dk(Y.av5,null)
D.ekk=new B.H("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dWK=new B.ew(D.ekk,null,null,null,null,null,null,null,null,null,null,null,null,A.ab,!1,null,null,null,A.u,null)
D.e5p=new B.u(!0,A.a3,null,null,null,null,14,null,A.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6G=new B.u(!0,A.a5,null,null,null,null,20,A.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8D=new B.u(!0,A.a3,null,null,null,null,14,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8F=new B.u(!0,E.bF,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9u=new B.u(!0,E.bF,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eal=new B.u(!0,E.bF,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaO=new B.u(!0,A.a5,null,null,null,null,12,A.V,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec1=new B.u(!0,Af.fO,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh1=new B.H("Mais recentes primeiro",null,F.bf,null,null,null,null,null,null,null,null)
D.ek9=new B.H("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,F.bf,null,null,null,null,null,null,null,null)
D.eqk=new B.H("Ler Inteiro Teor no App",null,A.kl,null,null,null,null,null,null,null,null)
D.esQ=new B.H("EMENTA OFICIAL",null,R.Jn,null,null,null,null,null,null,null,null)
D.etH=new B.H("Acessar no Portal do Planalto",null,A.bj,null,null,null,null,null,null,null,null)
D.evc=new B.H("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hO,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["AWpGuelNBUvJ6BDbgDLU80mqMwA="]=a.current})($__dart_deferred_initializers__);