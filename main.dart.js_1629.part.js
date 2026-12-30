((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,F,L,E,C={
eNI(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.ass
x=y.N
w=J.cL(d,x,y.z)
v=J.E(w.h(0,"noticias"),!0)
u=J.E(w.h(0,"leis_do_dia"),!0)
t=J.E(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.d8
x=J.bI(s,new C.bF2(),x)
x=A.I(x,x.$ti.i("at.E"))
return new C.QY(v,u,t,x)},
dPl(){var x=0,w=A.m(y.k),v,u,t,s,r,q,p
var $async$dPl=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
u=p.gaP().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a1("newsletter_subscriptions").av(0,"id, email, ativo, preferencias").a8("user_id",t.a).ej(),$async$dPl)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.Q(s)
u=p.h(s,"id")
u=u==null?null:J.a_(u)
if(u==null)u=""
r=J.E(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a_(q)
if(q==null)q=""
v=new C.awZ(u,r,q,C.eNI(p.h(s,"preferencias")))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dPl,w)},
b6e(d,e,f,g){return C.f1p(d,e,f,g)},
f1p(d,e,f,g){var x=0,w=A.m(y.H),v,u,t,s,r
var $async$b6e=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:s=$.b3()
r=s.b
r===$&&A.e()
r=r.gaP().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aX("sem usuario logado"))
u=A.a7(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aJ()],y.N,y.K)
t=s.b.a1("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dt(0,u).a8("id",f),$async$b6e)
case 5:x=3
break
case 4:x=6
return A.b(t.eP(0,u),$async$b6e)
case 6:case 3:return A.k(null,w)}})
return A.l($async$b6e,w)},
f8m(){var x=y.X
x=A.I(new A.X(B.rx,new C.e0y(),x),x.i("M.E"))
return x},
f8l(){var x=y.X
x=A.I(new A.X(B.rx,new C.e0x(),x),x.i("M.E"))
return x},
eRh(d,e){return new C.LN(e,d,null)},
QY:function QY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bF2:function bF2(){},
bF3:function bF3(d){this.a=d},
awZ:function awZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e0y:function e0y(){},
e0x:function e0x(){},
LN:function LN(d,e,f){this.c=d
this.f=e
this.a=f},
aqj:function aqj(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
drz:function drz(d,e){this.a=d
this.b=e},
drA:function drA(d){this.a=d},
drJ:function drJ(d){this.a=d},
drK:function drK(d){this.a=d},
drR:function drR(d){this.a=d},
drC:function drC(d){this.a=d},
drB:function drB(d){this.a=d},
dry:function dry(d){this.a=d},
drx:function drx(){},
drO:function drO(d){this.a=d},
drN:function drN(d){this.a=d},
drP:function drP(d){this.a=d},
drM:function drM(d){this.a=d},
drQ:function drQ(d){this.a=d},
drL:function drL(d){this.a=d},
drD:function drD(){},
drI:function drI(d){this.a=d},
drH:function drH(d){this.a=d},
drG:function drG(d,e){this.a=d
this.b=e},
drF:function drF(d,e){this.a=d
this.b=e},
drE:function drE(d,e){this.a=d
this.b=e}},D,M,N,O,P,Q,R,S,T,U,V
J=c[1]
A=c[0]
B=c[2]
G=c[268]
H=c[336]
I=c[930]
K=c[628]
F=c[359]
L=c[388]
E=c[953]
C=a.updateHolder(c[54],C)
D=c[950]
M=c[395]
N=c[370]
O=c[951]
P=c[716]
Q=c[203]
R=c[952]
S=c[115]
T=c[878]
U=c[169]
V=c[651]
C.QY.prototype={
aJ(){var x=this
return A.a7(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a7Y(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.QY(w,v,u,e==null?x.d:e)},
c3G(d){return this.a7Y(null,d,null,null)},
c3S(d){return this.a7Y(null,null,null,d)},
c3F(d){return this.a7Y(d,null,null,null)},
c3L(d){return this.a7Y(null,null,d,null)},
c_R(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a3(w).i("X<1>")
w=A.I(new A.X(w,new C.bF3(d),x),x.i("M.E"))}else{w=A.I(w,y.N)
w.push(d)}return this.c3G(w)}}
C.awZ.prototype={}
C.LN.prototype={
J(){return new C.aqj(D.ass)}}
C.aqj.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b3().b
x===$&&A.e()
x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aA()
v.y!==$&&A.bR()
v.y=new A.cq(new A.en(x,B.dG,B.cv),w)
v.RT()},
m(){var x=this.y
x===$&&A.e()
x.a4$=$.aA()
x.X$=0
this.a_()},
RT(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$RT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dPl(),$async$RT)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.drz(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.drA(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RT,w)},
RU(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$RU=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.drJ(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.e()
q=q.a.a
x=7
return A.b(C.f98().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$RU)
case 7:r=s.c
if(r==null){x=1
break}r=r.a0(y.q).f
r.aR(A.cX(null,null,null,null,null,B.u,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.RT(),$async$RU)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a0(y.q).f.aR(D.dWP)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.drK(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RU,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ad(d,B.Y,f).w.a.a
h.a.toString
x=A.v(g,D.buG,B.h,g,g,new A.t(B.o.j(0.15),g,g,g,g,g,B.ag),g,40,g,g,g,g,g,40)
if(h.d)f=D.dkX
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bmO()
s=h.blH()
r=h.bWI()
q=h.bFc()
if(!h.e){p=h.y
p===$&&A.e()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.q(12)
m=A.q(12)
l=o?h.gbI3():g
k=h.c
k.toString
f=A.ad(k,B.ak,f).w.ax?B.a_:B.js
k=h.e
j=k?D.dVm:D.bB8
i=y.p
u=A.bw(!0,g,A.a([A.aQ(new A.b8(new A.aF(0,w,0,1/0),A.w(A.a([t,B.bp,s,B.bp,r,B.bp,q,B.bp,A.qV(A.b4(!1,B.H,!0,n,A.aG(!1,m,!0,new A.B(B.pd,A.G(A.a([new A.fe(j,f,g,B.ad,B.ad,A.oN(),A.hW(),g),B.N,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,O.B1,g,g,g)],i),B.i,g,B.ap,B.e,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.T),B.ce,B.js,p)],i),B.n,g,B.d,B.e,0,B.j),g),g,g,g)],i),g,g,new A.P(v,24,u,112),g,g,B.C,!1)
f=u}return A.bE(g,B.L,A.w(A.a([new Q.Ol("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.drR(d),x,g,g),A.a1(f,1)],y.p),B.i,g,B.d,B.e,0,B.j),g,g,g)},
bmO(){var x,w,v,u,t,s,r,q=null,p=this.f,o=A.q(12),n=A.ai(B.a0,1),m=A.a([B.o,B.o.j(0.8)],y.O)
m=A.v(q,D.bzA,B.h,q,q,new A.t(q,q,q,A.q(12),q,new A.aZ(B.aJ,B.b2,B.P,m,q,q),B.l),q,40,q,q,q,q,q,40)
x=this.f
w=A.q(999)
v=x?B.o:B.b4
u=A.q(999)
t=x?B.aE:B.a2
s=x?0:4
r=x?4:0
return new U.E6(S.ejn(p,A.v(q,A.G(A.a([m,B.U,D.bao,A.b5(q,!0,q,A.aG(!1,w,!0,A.i5(q,G.b9r(t,new A.B(new A.P(s,0,r,0),A.v(q,q,B.h,q,q,R.BS,q,20,q,q,q,q,q,20),q),B.ad,B.H),B.h,q,B.ad,new A.t(v,q,q,u,q,q,B.l),B.H,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.drC(this),q,q,q,q,q,q,q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.S,q)],y.p),B.i,q,B.d,B.e,0,q),B.h,q,q,new A.t(B.y,q,n,o,q,q,B.l),q,q,q,q,B.ac,q,q,q),12),q)},
blH(){var x=null,w=this.y
w===$&&A.e()
return A.w(A.a([D.ekl,B.M,A.d3(x,B.t,!1,x,!0,B.u,x,A.d5(),w,x,x,x,x,x,2,A.eq(x,new A.ce(4,A.q(12),B.bo),x,V.jx,x,x,x,x,!0,new A.ce(4,A.q(12),B.bo),x,x,x,x,x,B.y,!0,x,x,x,x,new A.ce(4,A.q(12),B.tQ),x,x,x,x,x,x,x,x,L.hO,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.E,!0,x,x,!0,x,!1,x,B.aT,x,x,x,x,x,B.AF,x,x,x,1,x,x,!1,"\u2022",x,new C.dry(this),x,x,x,!1,x,x,!1,x,!0,x,B.an,x,x,x,x,x,x,x,x,x,x,x,K.lO,!0,B.ah,x,B.b1,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.j)},
bWI(){var x,w,v=this,u=v.x,t=[new A.pB(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.eh,D.cpM,u.a,new C.drO(v)]),new A.pB(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aV,D.ckg,u.b,new C.drP(v)]),new A.pB(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jD,D.cW9,u.c,new C.drQ(v)])]
u=y.p
x=A.a([D.egp],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bn8(t[w],w)],u))
return A.w(x,B.n,null,B.d,B.e,0,B.j)},
bn8(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cM(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.y
w=A.q(12)
v=l?B.o.j(0.4):B.a0
u=A.q(12)
t=A.q(8)
s=y.p
s=A.a([A.v(r,A.an(n,B.f,r,r,r,16),B.h,r,r,new A.t(r,r,r,t,r,new A.aZ(B.aJ,B.b2,B.P,m,r,r),B.l),r,36,r,r,r,r,r,36),B.U,A.a1(A.w(A.a([A.d(p,r,r,r,r,r,E.AJ,r,r,r),B.aN,A.d(o,r,r,r,r,r,F.hm,r,r,r)],s),B.n,r,B.d,B.e,0,B.j),1)],s)
if(l)s.push(T.Pr)
return A.fq(new C.drD(),A.b4(!1,B.H,!0,r,A.aG(!1,u,!0,new A.B(B.b7,A.G(s,B.i,r,B.d,B.e,0,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bj(w,new A.av(v,1,B.B,-1)),r,r,B.T),B.ce,q,r,r,new A.aM(0,1,y.t),y.i)},
bFc(){var x=this,w=null,v=y.p,u=A.a([D.enI,B.z,D.ef_,B.z,x.aFm(C.f8m()),B.z,A.aG(!1,w,!0,D.dmw,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.drI(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.M,x.aFm(C.f8l())],v))
return A.w(u,B.n,w,B.d,B.e,0,B.j)},
aFm(d){return A.ol(null,B.E,D.dVR,new C.drG(this,d),d.length,null,null,B.d6,!0)}}
var z=a.updateTypes(["a6<~>()","a6<~>({ativo!C,email!c,id:c?,preferencias!QY})"])
C.bF2.prototype={
$1(d){return J.a_(d)},
$S:25}
C.bF3.prototype={
$1(d){return d!==this.a},
$S:1}
C.e0y.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:62}
C.e0x.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:62}
C.drz.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.e()
x.sd8(0,v.c)
w.x=v.d},
$S:0}
C.drA.prototype={
$0(){return this.a.d=!1},
$S:0}
C.drJ.prototype={
$0(){return this.a.e=!0},
$S:0}
C.drK.prototype={
$0(){return this.a.e=!1},
$S:0}
C.drR.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.drC.prototype={
$0(){var x=this.a
return x.l(new C.drB(x))},
$S:0}
C.drB.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dry.prototype={
$1(d){return this.a.l(new C.drx())},
$S:3}
C.drx.prototype={
$0(){},
$S:0}
C.drO.prototype={
$0(){var x=this.a
return x.l(new C.drN(x))},
$S:0}
C.drN.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c3L(!w.a)},
$S:0}
C.drP.prototype={
$0(){var x=this.a
return x.l(new C.drM(x))},
$S:0}
C.drM.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c3F(!w.b)},
$S:0}
C.drQ.prototype={
$0(){var x=this.a
return x.l(new C.drL(x))},
$S:0}
C.drL.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c3S(!w.c)},
$S:0}
C.drD.prototype={
$3(d,e,f){return new A.dK(new A.fl(e,y.P),!1,A.f2(f,new A.x(0,10*(1-e))),null)},
$S:356}
C.drI.prototype={
$0(){var x=this.a
return x.l(new C.drH(x))},
$S:0}
C.drH.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.drG.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.y,s=A.q(8),r=u?B.o.j(0.4):B.a0,q=A.q(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bBc,B.aW],p))
o.push(new A.bS(1,B.aq,A.d(w.e,x,1,B.x,x,x,A.ae(x,x,u?B.a5:B.a3,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.q,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.G(o,B.i,x,B.d,B.e,0,x)
return A.b4(!1,B.H,!0,x,A.aG(!1,q,!0,new A.B(B.hc,A.w(A.a([o,B.aN,A.d(w.a,x,1,B.x,x,x,A.ae(x,x,(u?B.a5:B.a3).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.ap,B.e,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.drF(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bj(s,new A.av(r,1,B.B,-1)),x,x,B.T)},
$S:72}
C.drF.prototype={
$0(){var x=this.a
return x.l(new C.drE(x,this.b))},
$S:0}
C.drE.prototype={
$0(){var x=this.a
return x.x=x.x.c_R(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"f98",0,null,["$4$ativo$email$id$preferencias"],["b6e"],1,0)
w(C.aqj.prototype,"gbI3","RU",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.S,[C.QY,C.awZ])
x(A.bA,[C.bF2,C.bF3,C.e0y,C.e0x,C.dry,C.drD])
w(C.LN,A.R)
w(C.aqj,A.Z)
x(A.c3,[C.drz,C.drA,C.drJ,C.drK,C.drR,C.drC,C.drB,C.drx,C.drO,C.drN,C.drP,C.drM,C.drQ,C.drL,C.drI,C.drH,C.drF,C.drE])
w(C.drG,A.cj)})()
A.bk(b.typeUniverse,JSON.parse('{"LN":{"R":[],"h":[]},"aqj":{"Z":["LN"]}}'))
var y=(function rtii(){var x=A.D
return{P:x("fl<O>"),O:x("o<F>"),p:x("o<h>"),f:x("U<@,@>"),w:x("dd"),K:x("S"),N:x("c"),t:x("aM<O>"),W:x("z<c>"),X:x("X<bz>"),q:x("fE"),i:x("O"),z:x("@"),k:x("awZ?"),g:x("L<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.efX=new A.H("Newsletter Ativo",null,E.AJ,null,null,null,null,null,null,null,null)
D.efn=new A.H("Receber e-mail di\xe1rio \xe0s 7h",null,F.hm,null,null,null,null,null,null,null,null)
D.cb7=x([D.efX,D.efn],y.p)
D.b_x=new A.ei(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cb7,null)
D.bao=new A.aN(1,B.O,D.b_x,null)
D.buG=new A.a8(B.v_,20,B.o,null,null,null)
D.bzA=new A.a8(B.rd,20,B.f,null,null,null)
D.fiC=new A.z("enviar",y.W)
D.bB8=new A.a8(N.EG,16,B.f,null,null,D.fiC)
D.bBc=new A.a8(B.dI,12,B.o,null,null,null)
D.ckg=x([B.ao,B.ft],y.O)
D.cpM=x([B.df,B.fs],y.O)
D.cW9=x([B.cF,I.jm],y.O)
D.aCd=new A.bL(B.aQ,null,null,P.TO,null)
D.dkX=new A.B(M.a0T,D.aCd,null)
D.ete=new A.H("Ver Estatutos e Leis Especiais \u25b8",null,H.bf,null,null,null,null,null,null,null,null)
D.dmw=new A.B(B.yd,D.ete,null)
D.ass=new C.QY(!0,!0,!0,B.t)
D.fld=new A.z("salvando",y.W)
D.dVm=new A.aa(16,16,B.oL,D.fld)
D.dVR=new A.kX(2,8,8,1,52)
D.eiX=new A.H("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dWP=new A.ew(D.eiX,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ef_=new A.H("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hm,null,null,null,null,null,null,null,null)
D.egp=new A.H("T\xf3picos do Newsletter",null,E.AJ,null,null,null,null,null,null,null,null)
D.edU=new A.u(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekl=new A.H("E-mail de envio",null,D.edU,null,null,null,null,null,null,null,null)
D.enI=new A.H("Leis Monitoradas",null,E.AJ,null,null,null,null,null,null,null,null)})()};
(a=>{a["hnj/9dPwLtSzixiSXA/0rE45pJY="]=a.current})($__dart_deferred_initializers__);