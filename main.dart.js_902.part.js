((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,G,H,I,K,L,M,N,F,O,P,Q,R,C={
eRs(d,e,f){return new C.Sl(e,d,f,null)},
Z2:function Z2(d,e){this.a=d
this.b=e},
Sl:function Sl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqw:function aqw(d,e,f){var _=this
_.d=$
_.e=!0
_.f=null
_.r=d
_.w=e
_.y=_.x=0
_.z=null
_.Q=!1
_.as=f
_.c=_.a=null},
dxH:function dxH(d){this.a=d},
dxI:function dxI(d){this.a=d},
dxJ:function dxJ(d){this.a=d},
dxQ:function dxQ(d,e,f){this.a=d
this.b=e
this.c=f},
dxO:function dxO(d){this.a=d},
dxF:function dxF(d){this.a=d},
dxG:function dxG(d){this.a=d},
dxS:function dxS(d){this.a=d},
dxR:function dxR(d){this.a=d},
dxP:function dxP(d,e){this.a=d
this.b=e},
dxL:function dxL(d){this.a=d},
dxK:function dxK(d){this.a=d},
dxM:function dxM(d){this.a=d},
dxN:function dxN(d){this.a=d}},D,S,T,U,V,W
J=c[1]
A=c[0]
B=c[2]
E=c[379]
G=c[321]
H=c[516]
I=c[442]
K=c[919]
L=c[535]
M=c[993]
N=c[260]
F=c[994]
O=c[167]
P=c[80]
Q=c[432]
R=c[78]
C=a.updateHolder(c[83],C)
D=c[995]
S=c[256]
T=c[621]
U=c[996]
V=c[157]
W=c[754]
C.Z2.prototype={
P(){return"ModoPraticarArtigo."+this.b}}
C.Sl.prototype={
J(){$.xP()
return new C.aqw(F.nY,F.zi,new A.x3())}}
C.aqw.prototype={
ga1W(){var x=this.d
if(x===$){this.a.toString
x=this.d=new N.FB()}return x},
ga4d(){var x=this.a.c,w=x.d
return w.length!==0?w:x.e.toLowerCase()},
gaII(){var x=A.V("\\d+",!0,!1,!1,!1).bq(this.a.d.a)
x=x==null?null:x.b[0]
x=A.ba(x==null?"":x,null)
return x==null?0:x},
gbW7(){switch(this.a.e.a){case 0:var x="Quest\xf5es do artigo"
break
case 1:x="Flashcards do artigo"
break
case 2:x="Li\xe7\xe3o do artigo"
break
default:x=null}return x},
gr4(){switch(this.a.e.a){case 0:var x=J.am(this.r)
break
case 1:x=J.am(this.w)
break
case 2:x=1
break
default:x=null}return x},
gaE_(){var x=this
return!x.e&&x.f==null&&x.x>=x.gr4()},
a2(){this.a7()
this.Hv()},
Hv(){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Hv=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dxH(s))
o=s.a
r=o.e.b+":"+s.ga4d()+":"+o.d.a
n=$.er6.h(0,r)
if(n!=null&&new A.aD(Date.now(),0,!1).c7(n.a).a<6e8){o=s.a.e
if(o===D.vO){o=n.b
s.r=new A.el(o,A.a3(o).i("el<1,h7>"))}else if(o===D.RP){o=n.b
s.w=new A.el(o,A.a3(o).i("el<1,mp>"))}o=s.as
o.mk(0)
o.fK(0)
if(s.c!=null)s.l(new C.dxI(s))
x=1
break}u=4
o=s.a.e
x=o===D.vO?7:9
break
case 7:o=s.ga1W()
m=s.ga4d()
l=s.gaII()
k=s.a
x=10
return A.b(o.mi(P.wm(B.cX,null,l,k.d.a,B.t,B.t,B.t,!0,k.c.a,m,null,B.t,"sortear",!1,20,!0,B.t,B.t)),$async$Hv)
case 10:s.r=e
x=8
break
case 9:x=o===D.RP?11:12
break
case 11:o=s.ga1W()
m=s.ga4d()
l=s.gaII()
k=s.a
j=k.d
x=13
return A.b(o.Ae(new R.p2("todos",null,null,null,B.t,B.t,1e5,!0,B.t,m,l,k.c.a,j.a)),$async$Hv)
case 13:s.w=e
case 12:case 8:o=Date.now()
m=y.o
if(s.a.e===D.vO)m=A.I(s.r,m)
else m=A.I(s.w,m)
$.er6.n(0,r,new A.W(new A.aD(o,0,!1),m))
m=s.as
m.mk(0)
m.fK(0)
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a2(h)
p=A.ak(h)
s.f="N\xe3o consegui carregar agora. Toque em tentar de novo."
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dxJ(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Hv,w)},
bQm(d){var x,w,v=this
if(v.z!=null)return
x=J.r(v.r,v.x)
w=d===x.d
v.l(new C.dxQ(v,d,w))
v.ga1W().uR(x,d,w,v.as.gwK())},
bNY(){this.l(new C.dxO(this))
var x=this.as
x.mk(0)
x.fK(0)},
ayY(d){var x,w=this,v=J.r(w.w,w.x)
if(d)++w.y
x=w.ga1W()
x.qa(v,d?"compreendido":"revisar")
w.l(new C.dxF(w))},
blc(){var x=this,w=null,v=y.e
v=A.a([new A.dQ(new C.dxG(x),"Voltar ao artigo",w),B.U,A.a1(A.w(A.a([A.d(x.gbW7(),w,w,w,w,w,D.axv,w,w,w),A.d(S.fX(x.a.d.a)+" \xb7 "+x.a.c.a,w,w,w,w,w,B.ho,w,w,w)],v),B.n,w,B.d,B.e,0,B.j),1)],v)
if(!x.e&&x.gr4()>0&&!x.gaE_())v.push(A.d(""+(x.x+1)+" de "+x.gr4(),w,w,w,w,w,B.ho,w,w,w))
return new A.B(T.No,A.G(v,B.i,w,B.d,B.e,0,w),w)},
aQw(d){var x=null
return A.aQ(new A.B(B.c1,A.w(A.a([D.bBi,B.z,A.d(d,x,x,x,x,x,D.axU,B.I,x,x),B.J,A.cE(D.ayu,x,new C.dxS(this),x)],y.e),B.i,x,B.d,B.F,0,B.j),x),x,x,x)},
bQw(){var x=this,w=null,v=y.e
return A.aQ(new A.B(B.c1,A.w(A.a([D.bu2,B.z,A.d("Voc\xea fez "+x.gr4()+" de "+x.gr4(),w,w,w,w,w,D.axv,w,w,w),B.ai,A.d("Acertou "+x.y+" neste artigo.",w,w,w,w,w,D.axU,w,w,w),B.bx,A.G(A.a([A.f7(D.egG,w,x.gaAm(),w),B.ae,A.cE(D.ayu,w,new C.dxR(x),w)],v),B.i,w,B.d,B.F,0,w)],v),B.i,w,B.d,B.F,0,B.j),w),w,w,w)},
bO6(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=J.r(n.r,n.x),k=l.c,j=A.N(k).i("bo<1>"),i=A.I(new A.bo(k,j),j.i("M.E"))
B.c.em(i)
j=A.q(18)
x=y.e
j=A.a([A.v(m,A.d(l.b,m,m,m,m,m,D.e9M,m,m,m),B.h,m,m,new A.t(B.y,m,m,j,m,m,B.l),m,m,m,m,B.ac,m,m,m),B.a8],x)
for(w=i.length,v=l.d,u=0;u<i.length;i.length===w||(0,A.K)(i),++u){t=i[u]
s=new A.ao(16,16)
r=new A.ao(16,16)
q=n.z
if(q==null)q=B.K
else if(t===v)q=B.bw
else q=t===q?B.o:B.K
p=new A.av(q,1.6,B.B,-1)
q=A.d(t.toUpperCase()+") ",m,m,m,m,m,I.bY,m,m,m)
o=k.h(0,t)
q=A.a([q,new A.aN(1,B.O,A.d(o==null?"":o,m,m,m,m,m,D.eav,m,m,m),m)],x)
if(n.z!=null&&t===v)q.push(M.a4W)
if(n.z===t&&t!==v)q.push(D.buC)
B.c.v(j,A.a([A.aG(!1,new A.aB(s,s,s,s),!0,A.v(m,A.G(q,B.n,m,B.d,B.e,0,m),B.h,m,m,new A.t(B.y,m,new A.br(p,p,p,p),new A.aB(r,r,r,r),m,m,B.l),m,m,m,m,B.b7,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dxP(n,t),m,m,m,m,m,m,m),B.Z],x))}k=n.z
if(k!=null){w=A.q(18)
v=A.a([k===v?"Acertou.":"N\xe3o foi dessa vez. A correta \xe9 a "+v.toUpperCase()+"."],y.h)
k=l.ax
if(B.b.p(k==null?"":k).length!==0){k.toString
v.push(k)}k=l.ay
if(B.b.p(k==null?"":k).length!==0){k.toString
v.push(k)}k=A.v(m,A.d(B.c.a5(v,"\n\n"),m,m,m,m,m,D.e3K,m,m,m),B.h,m,m,new A.t(B.y,m,m,w,m,m,B.l),m,m,m,m,B.ac,m,m,m)
B.c.v(j,A.a([k,B.a8,A.cE(A.d(n.x+1>=n.gr4()?"Ver resumo":"Pr\xf3xima quest\xe3o",m,m,m,m,m,m,m,m,m),m,n.gbNX(),m)],x))}return A.bw(!0,m,j,m,m,E.fT,m,m,B.C,!1)},
bvj(){var x=this,w=null,v=J.r(x.w,x.x),u=A.q(22),t=A.q(22),s=x.Q,r=A.d(s?"Resposta":"Pergunta",w,w,w,w,w,D.e4a,w,w,w),q=y.e
r=A.a([r,B.a8,A.d(s?v.c:v.b,w,w,w,w,w,D.e2h,B.I,w,w)],q)
if(x.Q){s=v.r
s=B.b.p(s==null?"":s).length!==0}else s=!1
if(s){s=v.r
s.toString
B.c.v(r,A.a([B.a8,A.d(s,w,w,w,w,w,D.e95,B.I,w,w)],q))}r.push(B.bx)
r.push(A.d(x.Q?"Toque para voltar":"Toque para virar",w,w,w,w,w,B.ho,w,w,w))
u=A.a([A.aG(!1,u,!0,A.v(w,A.w(r,B.i,w,B.ap,B.e,0,B.j),B.h,w,D.aJO,new A.t(B.y,w,w,t,w,w,B.l),w,w,w,w,H.ph,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dxL(x),w,w,w,w,w,w,w),B.J],q)
if(x.Q)u.push(A.G(A.a([A.a1(A.fw(B.hC,w,D.ef8,new C.dxM(x),w),1),B.ae,A.a1(G.de(K.nU,w,D.er5,new C.dxN(x),w),1)],q),B.i,w,B.d,B.e,0,w))
return A.bw(!0,w,u,w,w,E.fT,w,w,B.C,!1)},
bFz(){var x=this.ga4d(),w=this.a,v=w.d,u=v.a,t=V.ewI("lei:"+x+":"+u,w.c.a,u,"",v.c,v.b)
if(t==null)return this.aQw("A li\xe7\xe3o deste artigo ainda n\xe3o tem texto suficiente para montar os exerc\xedcios.")
return new O.x7(t,null,"Voltar ao artigo",null)},
A(d){var x,w,v,u=this,t=null
if(u.a.e===D.an5)return u.bFz()
x=y.e
w=A.a([u.blc()],x)
if(!u.e&&u.gr4()>0){v=u.gr4()===0?0:B.m.K(u.x,0,u.gr4())/u.gr4()
w.push(new A.B(U.a1s,A.fL(B.y,A.q(999),B.o,t,6,v,t),t))}if(u.e)x=D.dlW
else{v=u.f
if(v!=null)x=A.aQ(A.w(A.a([A.d(v,t,t,t,t,t,B.cg,t,t,t),B.z,A.cE(B.cL,t,u.gaAm(),t)],x),B.i,t,B.d,B.F,0,B.j),t,t,t)
else if(u.gr4()===0)x=u.aQw(u.a.e===D.vO?"Este artigo ainda n\xe3o tem quest\xf5es no acervo.":"Este artigo ainda n\xe3o tem flashcards no acervo.")
else if(u.gaE_())x=u.bQw()
else x=u.a.e===D.vO?u.bO6():u.bvj()}w.push(A.a1(x,1))
return A.bE(t,B.L,A.cp(!0,A.w(w,B.i,t,B.d,B.e,0,B.j),B.W,!0),t,t,t)}}
var z=a.updateTypes(["a6<~>()","~()"])
C.dxH.prototype={
$0(){var x=this.a
x.e=!0
x.f=null
x.y=x.x=0
x.z=null
x.Q=!1},
$S:0}
C.dxI.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dxJ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dxQ.prototype={
$0(){var x=this.a
x.z=this.b
if(this.c)++x.y},
$S:0}
C.dxO.prototype={
$0(){var x=this.a;++x.x
x.z=null},
$S:0}
C.dxF.prototype={
$0(){var x=this.a;++x.x
x.Q=!1},
$S:0}
C.dxG.prototype={
$0(){var x=this.a.c
x.toString
return A.dt(x)},
$S:0}
C.dxS.prototype={
$0(){var x=this.a.c
x.toString
return A.dt(x)},
$S:0}
C.dxR.prototype={
$0(){var x=this.a.c
x.toString
return A.dt(x)},
$S:0}
C.dxP.prototype={
$0(){return this.a.bQm(this.b)},
$S:0}
C.dxL.prototype={
$0(){var x=this.a
return x.l(new C.dxK(x))},
$S:0}
C.dxK.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.dxM.prototype={
$0(){return this.a.ayY(!1)},
$S:0}
C.dxN.prototype={
$0(){return this.a.ayY(!0)},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.aqw.prototype,"gaAm","Hv",0)
x(w,"gbNX","bNY",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Z2,A.eR)
x(C.Sl,A.R)
x(C.aqw,A.Z)
w(A.c3,[C.dxH,C.dxI,C.dxJ,C.dxQ,C.dxO,C.dxF,C.dxG,C.dxS,C.dxR,C.dxP,C.dxL,C.dxK,C.dxM,C.dxN])})()
A.bk(b.typeUniverse,JSON.parse('{"Sl":{"R":[],"h":[]},"aqw":{"Z":["Sl"]}}'))
var y={h:A.D("o<c>"),e:A.D("o<h>"),o:A.D("S"),f:A.D("~")};(function constants(){var x=a.makeConstList
D.aJO=new A.aF(0,1/0,260,1/0)
D.vO=new C.Z2(0,"questoes")
D.RP=new C.Z2(1,"flashcards")
D.an5=new C.Z2(2,"licoes")
D.cgj=x([D.vO,D.RP,D.an5],A.D("o<Z2>"))
D.aNS=D.cgj
D.bu2=new A.a8(Q.hB,48,B.o,null,null,null)
D.buC=new A.a8(L.El,20,B.o,null,null,null)
D.brB=new A.ah(61734,"MaterialIcons",!1)
D.bBi=new A.a8(D.brB,44,B.a3,null,null,null)
D.dlW=new A.B(E.fT,W.yy,null)
D.e2h=new A.u(!0,B.f,null,null,null,null,18,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3K=new A.u(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4a=new A.u(!0,B.a3,null,null,null,null,12,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axv=new A.u(!0,B.f,null,null,null,null,20,B.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e95=new A.u(!0,B.a3,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9M=new A.u(!0,B.f,null,null,null,null,16,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axU=new A.u(!0,B.a3,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eav=new A.u(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef8=new A.H("Errei",null,null,null,null,null,null,null,null,null,null)
D.egG=new A.H("Praticar de novo",null,null,null,null,null,null,null,null,null,null)
D.ayu=new A.H("Voltar ao artigo",null,null,null,null,null,null,null,null,null,null)
D.er5=new A.H("Acertei",null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.er6=A.J(A.D("c"),A.D("+(aD,L<S>)"))})()};
(a=>{a["/HEeJwWWCvHyAEMvtgYP31vwN+U="]=a.current})($__dart_deferred_initializers__);