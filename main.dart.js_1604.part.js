((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,C={
eLy(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.asm
x=y.N
w=J.cL(d,x,y.z)
v=J.D(w.h(0,"noticias"),!0)
u=J.D(w.h(0,"leis_do_dia"),!0)
t=J.D(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.d8
x=J.bI(s,new C.bEJ(),x)
x=A.I(x,x.$ti.i("au.E"))
return new C.QW(v,u,t,x)},
dOc(){var x=0,w=A.m(y.k),v,u,t,s,r,q,p
var $async$dOc=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b4().b
p===$&&A.e()
u=p.gaP().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a1("newsletter_subscriptions").aB(0,"*").ab("user_id",t.a).ew(),$async$dOc)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.R(s)
u=p.h(s,"id")
u=u==null?null:J.a_(u)
if(u==null)u=""
r=J.D(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a_(q)
if(q==null)q=""
v=new C.awx(u,r,q,C.eLy(p.h(s,"preferencias")))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dOc,w)},
b5K(d,e,f,g){return C.f_9(d,e,f,g)},
f_9(d,e,f,g){var x=0,w=A.m(y.H),v,u,t,s,r
var $async$b5K=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:s=$.b4()
r=s.b
r===$&&A.e()
r=r.gaP().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aX("sem usuario logado"))
u=A.a6(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aJ()],y.N,y.K)
t=s.b.a1("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dt(0,u).ab("id",f),$async$b5K)
case 5:x=3
break
case 4:x=6
return A.b(t.eO(0,u),$async$b5K)
case 6:case 3:return A.k(null,w)}})
return A.l($async$b5K,w)},
f5Z(){var x=y.X
x=A.I(new A.W(B.ry,new C.dZY(),x),x.i("L.E"))
return x},
f5Y(){var x=y.X
x=A.I(new A.W(B.ry,new C.dZX(),x),x.i("L.E"))
return x},
eP7(d,e){return new C.LK(e,d,null)},
QW:function QW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bEJ:function bEJ(){},
bEK:function bEK(d){this.a=d},
awx:function awx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dZY:function dZY(){},
dZX:function dZX(){},
LK:function LK(d,e,f){this.c=d
this.f=e
this.a=f},
aq2:function aq2(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dqU:function dqU(d,e){this.a=d
this.b=e},
dqV:function dqV(d){this.a=d},
dr3:function dr3(d){this.a=d},
dr4:function dr4(d){this.a=d},
drb:function drb(d){this.a=d},
dqX:function dqX(d){this.a=d},
dqW:function dqW(d){this.a=d},
dqT:function dqT(d){this.a=d},
dqS:function dqS(){},
dr8:function dr8(d){this.a=d},
dr7:function dr7(d){this.a=d},
dr9:function dr9(d){this.a=d},
dr6:function dr6(d){this.a=d},
dra:function dra(d){this.a=d},
dr5:function dr5(d){this.a=d},
dqY:function dqY(){},
dr2:function dr2(d){this.a=d},
dr1:function dr1(d){this.a=d},
dr0:function dr0(d,e){this.a=d
this.b=e},
dr_:function dr_(d,e){this.a=d
this.b=e},
dqZ:function dqZ(d,e){this.a=d
this.b=e}},D,K,L,M,N,O,P,Q,R,S,T,U,F,V
J=c[1]
A=c[0]
B=c[2]
G=c[920]
H=c[619]
I=c[379]
E=c[943]
C=a.updateHolder(c[54],C)
D=c[940]
K=c[386]
L=c[361]
M=c[941]
N=c[709]
O=c[197]
P=c[942]
Q=c[112]
R=c[868]
S=c[163]
T=c[642]
U=c[327]
F=c[350]
V=c[260]
C.QW.prototype={
aJ(){var x=this
return A.a6(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a7T(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.QW(w,v,u,e==null?x.d:e)},
c2Z(d){return this.a7T(null,d,null,null)},
c3a(d){return this.a7T(null,null,null,d)},
c2Y(d){return this.a7T(d,null,null,null)},
c33(d){return this.a7T(null,null,d,null)},
c_8(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a3(w).i("W<1>")
w=A.I(new A.W(w,new C.bEK(d),x),x.i("L.E"))}else{w=A.I(w,y.N)
w.push(d)}return this.c2Z(w)}}
C.awx.prototype={}
C.LK.prototype={
J(){return new C.aq2(D.asm)}}
C.aq2.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b4().b
x===$&&A.e()
x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aB()
v.y!==$&&A.bQ()
v.y=new A.cq(new A.ej(x,B.dF,B.cv),w)
v.RP()},
m(){var x=this.y
x===$&&A.e()
x.a4$=$.aB()
x.Y$=0
this.a_()},
RP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$RP=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dOc(),$async$RP)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dqU(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dqV(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RP,w)},
RQ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$RQ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dr3(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.e()
q=q.a.a
x=7
return A.b(C.f6L().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$RQ)
case 7:r=s.c
if(r==null){x=1
break}r=r.a0(y.q).f
r.aQ(A.cX(null,null,null,null,null,B.u,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.RP(),$async$RQ)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a0(y.q).f.aQ(D.dWM)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dr4(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RQ,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ae(d,B.Y,f).w.a.a
h.a.toString
x=A.u(g,D.bux,B.h,g,g,new A.r(B.o.j(0.15),g,g,g,g,g,B.af),g,40,g,g,g,g,g,40)
if(h.d)f=D.dkP
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bmm()
s=h.blf()
r=h.bW0()
q=h.bEA()
if(!h.e){p=h.y
p===$&&A.e()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.q(12)
m=A.q(12)
l=o?h.gbHt():g
k=h.c
k.toString
f=A.ae(k,B.ak,f).w.ax?B.a_:B.k5
k=h.e
j=k?D.dVi:D.bB0
i=y.p
u=A.bv(!0,g,A.a([A.aR(new A.b6(new A.aE(0,w,0,1/0),A.w(A.a([t,B.bp,s,B.bp,r,B.bp,q,B.bp,A.qR(A.b3(!1,B.H,!0,n,A.aG(!1,m,!0,new A.B(B.pa,A.F(A.a([new A.fc(j,f,g,B.ac,B.ac,A.oI(),A.hW(),g),B.N,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,M.AX,g,g,g)],i),B.i,g,B.aq,B.e,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.U),B.ce,B.k5,p)],i),B.n,g,B.d,B.e,0,B.j),g),g,g,g)],i),g,g,new A.P(v,24,u,112),g,g,B.C,!1)
f=u}return A.bC(g,B.M,A.w(A.a([new O.Ok("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.drb(d),x,g,g),A.a1(f,1)],y.p),B.i,g,B.d,B.e,0,B.j),g,g,g)},
bmm(){var x,w,v,u,t,s,r,q=null,p=this.f,o=A.q(12),n=A.ah(B.a0,1),m=A.a([B.o,B.o.j(0.8)],y.O)
m=A.u(q,D.bzs,B.h,q,q,new A.r(q,q,q,A.q(12),q,new A.aY(B.aI,B.b2,B.O,m,q,q),B.l),q,40,q,q,q,q,q,40)
x=this.f
w=A.q(999)
v=x?B.o:B.b4
u=A.q(999)
t=x?B.aE:B.a2
s=x?0:4
r=x?4:0
return new S.E2(Q.ehD(p,A.u(q,A.F(A.a([m,B.V,D.bai,A.b5(q,!0,q,A.aG(!1,w,!0,A.i3(q,V.b98(t,new A.B(new A.P(s,0,r,0),A.u(q,q,B.h,q,q,P.BN,q,20,q,q,q,q,q,20),q),B.ac,B.H),B.h,q,B.ac,new A.r(v,q,q,u,q,q,B.l),B.H,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dqX(this),q,q,q,q,q,q,q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.S,q)],y.p),B.i,q,B.d,B.e,0,q),B.h,q,q,new A.r(B.y,q,n,o,q,q,B.l),q,q,q,q,B.ad,q,q,q),12),q)},
blf(){var x=null,w=this.y
w===$&&A.e()
return A.w(A.a([D.ek6,B.L,A.d3(x,B.t,!1,x,!0,B.u,x,A.d5(),w,x,x,x,x,x,2,A.em(x,new A.cc(4,A.q(12),B.bo),x,T.jw,x,x,x,x,!0,new A.cc(4,A.q(12),B.bo),x,x,x,x,x,B.y,!0,x,x,x,x,new A.cc(4,A.q(12),B.tQ),x,x,x,x,x,x,x,x,I.hM,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.E,!0,x,x,!0,x,!1,x,B.aT,x,x,x,x,x,B.AA,x,x,x,1,x,x,!1,"\u2022",x,new C.dqT(this),x,x,x,!1,x,x,!1,x,!0,x,B.an,x,x,x,x,x,x,x,x,x,x,x,H.lR,!0,B.ah,x,B.b1,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.j)},
bW0(){var x,w,v=this,u=v.x,t=[new A.pw(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.eh,D.cpA,u.a,new C.dr8(v)]),new A.pw(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aV,D.ck5,u.b,new C.dr9(v)]),new A.pw(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jD,D.cW_,u.c,new C.dra(v)])]
u=y.p
x=A.a([D.egb],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bmH(t[w],w)],u))
return A.w(x,B.n,null,B.d,B.e,0,B.j)},
bmH(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cH(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.y
w=A.q(12)
v=l?B.o.j(0.4):B.a0
u=A.q(12)
t=A.q(8)
s=y.p
s=A.a([A.u(r,A.am(n,B.f,r,r,r,16),B.h,r,r,new A.r(r,r,r,t,r,new A.aY(B.aI,B.b2,B.O,m,r,r),B.l),r,36,r,r,r,r,r,36),B.V,A.a1(A.w(A.a([A.d(p,r,r,r,r,r,E.AE,r,r,r),B.aN,A.d(o,r,r,r,r,r,F.hl,r,r,r)],s),B.n,r,B.d,B.e,0,B.j),1)],s)
if(l)s.push(R.Pq)
return A.fp(new C.dqY(),A.b3(!1,B.H,!0,r,A.aG(!1,u,!0,new A.B(B.b9,A.F(s,B.i,r,B.d,B.e,0,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bi(w,new A.at(v,1,B.B,-1)),r,r,B.U),B.ce,q,r,r,new A.aM(0,1,y.t),y.i)},
bEA(){var x=this,w=null,v=y.p,u=A.a([D.ens,B.z,D.eeN,B.z,x.aF0(C.f5Z()),B.z,A.aG(!1,w,!0,D.dmq,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dr2(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.L,x.aF0(C.f5Y())],v))
return A.w(u,B.n,w,B.d,B.e,0,B.j)},
aF0(d){return A.oi(null,B.E,D.dVN,new C.dr0(this,d),d.length,null,null,B.d6,!0)}}
var z=a.updateTypes(["a9<~>()","a9<~>({ativo!C,email!c,id:c?,preferencias!QW})"])
C.bEJ.prototype={
$1(d){return J.a_(d)},
$S:25}
C.bEK.prototype={
$1(d){return d!==this.a},
$S:1}
C.dZY.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:62}
C.dZX.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:62}
C.dqU.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.e()
x.sd8(0,v.c)
w.x=v.d},
$S:0}
C.dqV.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dr3.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dr4.prototype={
$0(){return this.a.e=!1},
$S:0}
C.drb.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.dqX.prototype={
$0(){var x=this.a
return x.l(new C.dqW(x))},
$S:0}
C.dqW.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dqT.prototype={
$1(d){return this.a.l(new C.dqS())},
$S:2}
C.dqS.prototype={
$0(){},
$S:0}
C.dr8.prototype={
$0(){var x=this.a
return x.l(new C.dr7(x))},
$S:0}
C.dr7.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c33(!w.a)},
$S:0}
C.dr9.prototype={
$0(){var x=this.a
return x.l(new C.dr6(x))},
$S:0}
C.dr6.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c2Y(!w.b)},
$S:0}
C.dra.prototype={
$0(){var x=this.a
return x.l(new C.dr5(x))},
$S:0}
C.dr5.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c3a(!w.c)},
$S:0}
C.dqY.prototype={
$3(d,e,f){return new A.dJ(new A.fk(e,y.P),!1,A.f1(f,new A.x(0,10*(1-e))),null)},
$S:328}
C.dr2.prototype={
$0(){var x=this.a
return x.l(new C.dr1(x))},
$S:0}
C.dr1.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dr0.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.y,s=A.q(8),r=u?B.o.j(0.4):B.a0,q=A.q(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bB4,B.aW],p))
o.push(new A.bR(1,B.ap,A.d(w.e,x,1,B.x,x,x,A.ad(x,x,u?B.a5:B.a6,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.q,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.F(o,B.i,x,B.d,B.e,0,x)
return A.b3(!1,B.H,!0,x,A.aG(!1,q,!0,new A.B(B.hb,A.w(A.a([o,B.aN,A.d(w.a,x,1,B.x,x,x,A.ad(x,x,(u?B.a5:B.a6).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.aq,B.e,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dr_(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bi(s,new A.at(r,1,B.B,-1)),x,x,B.U)},
$S:73}
C.dr_.prototype={
$0(){var x=this.a
return x.l(new C.dqZ(x,this.b))},
$S:0}
C.dqZ.prototype={
$0(){var x=this.a
return x.x=x.x.c_8(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"f6L",0,null,["$4$ativo$email$id$preferencias"],["b5K"],1,0)
w(C.aq2.prototype,"gbHt","RQ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.QW,C.awx])
x(A.bA,[C.bEJ,C.bEK,C.dZY,C.dZX,C.dqT,C.dqY])
w(C.LK,A.Q)
w(C.aq2,A.Z)
x(A.c7,[C.dqU,C.dqV,C.dr3,C.dr4,C.drb,C.dqX,C.dqW,C.dqS,C.dr8,C.dr7,C.dr9,C.dr6,C.dra,C.dr5,C.dr2,C.dr1,C.dr_,C.dqZ])
w(C.dr0,A.cn)})()
A.bl(b.typeUniverse,JSON.parse('{"LK":{"Q":[],"h":[]},"aq2":{"Z":["LK"]}}'))
var y=(function rtii(){var x=A.G
return{P:x("fk<O>"),O:x("o<E>"),p:x("o<h>"),f:x("U<@,@>"),w:x("dc"),K:x("T"),N:x("c"),t:x("aM<O>"),W:x("z<c>"),X:x("W<by>"),q:x("fC"),i:x("O"),z:x("@"),k:x("awx?"),g:x("N<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.efJ=new A.H("Newsletter Ativo",null,E.AE,null,null,null,null,null,null,null,null)
D.ef9=new A.H("Receber e-mail di\xe1rio \xe0s 7h",null,F.hl,null,null,null,null,null,null,null,null)
D.caX=x([D.efJ,D.ef9],y.p)
D.b_n=new A.eb(B.C,B.d,B.e,B.n,null,B.j,null,0,D.caX,null)
D.bai=new A.aN(1,B.P,D.b_n,null)
D.bux=new A.a7(B.v_,20,B.o,null,null,null)
D.bzs=new A.a7(B.rf,20,B.f,null,null,null)
D.fim=new A.z("enviar",y.W)
D.bB0=new A.a7(L.ED,16,B.f,null,null,D.fim)
D.bB4=new A.a7(B.dI,12,B.o,null,null,null)
D.ck5=x([B.ao,B.fs],y.O)
D.cpA=x([B.df,B.fr],y.O)
D.cW_=x([B.cF,G.jm],y.O)
D.aC7=new A.bM(B.aQ,null,null,N.TN,null)
D.dkP=new A.B(K.a0R,D.aC7,null)
D.et1=new A.H("Ver Estatutos e Leis Especiais \u25b8",null,U.be,null,null,null,null,null,null,null,null)
D.dmq=new A.B(B.yf,D.et1,null)
D.asm=new C.QW(!0,!0,!0,B.t)
D.fkX=new A.z("salvando",y.W)
D.dVi=new A.aa(16,16,B.oI,D.fkX)
D.dVN=new A.kW(2,8,8,1,52)
D.eiI=new A.H("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dWM=new A.eu(D.eiI,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.eeN=new A.H("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hl,null,null,null,null,null,null,null,null)
D.egb=new A.H("T\xf3picos do Newsletter",null,E.AE,null,null,null,null,null,null,null,null)
D.edH=new A.t(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ek6=new A.H("E-mail de envio",null,D.edH,null,null,null,null,null,null,null,null)
D.ens=new A.H("Leis Monitoradas",null,E.AE,null,null,null,null,null,null,null,null)})()};
(a=>{a["s/a4y3dwyDnvArYbU4DufP18qcc="]=a.current})($__dart_deferred_initializers__);