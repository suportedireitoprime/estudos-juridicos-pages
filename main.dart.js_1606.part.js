((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,F,K,E,C={
eOH(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.asF
x=y.N
w=J.cK(d,x,y.z)
v=J.E(w.h(0,"noticias"),!0)
u=J.E(w.h(0,"leis_do_dia"),!0)
t=J.E(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.d8
x=J.bI(s,new C.bF3(),x)
x=A.I(x,x.$ti.i("at.E"))
return new C.QX(v,u,t,x)},
dQa(){var x=0,w=A.m(y.k),v,u,t,s,r,q,p
var $async$dQa=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
u=p.gaP().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a1("newsletter_subscriptions").ar(0,"id, email, ativo, preferencias").a8("user_id",t.a).ec(),$async$dQa)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.Q(s)
u=p.h(s,"id")
u=u==null?null:J.a0(u)
if(u==null)u=""
r=J.E(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a0(q)
if(q==null)q=""
v=new C.awZ(u,r,q,C.eOH(p.h(s,"preferencias")))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dQa,w)},
b6h(d,e,f,g){return C.f2q(d,e,f,g)},
f2q(d,e,f,g){var x=0,w=A.m(y.H),v,u,t,s,r
var $async$b6h=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:s=$.b3()
r=s.b
r===$&&A.e()
r=r.gaP().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aW("sem usuario logado"))
u=A.a7(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aJ()],y.N,y.K)
t=s.b.a1("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.du(0,u).a8("id",f),$async$b6h)
case 5:x=3
break
case 4:x=6
return A.b(t.eP(0,u),$async$b6h)
case 6:case 3:return A.k(null,w)}})
return A.l($async$b6h,w)},
f9o(){var x=y.X
x=A.I(new A.X(B.rt,new C.e1s(),x),x.i("N.E"))
return x},
f9n(){var x=y.X
x=A.I(new A.X(B.rt,new C.e1r(),x),x.i("N.E"))
return x},
eSg(d,e){return new C.LN(e,d,null)},
QX:function QX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bF3:function bF3(){},
bF4:function bF4(d){this.a=d},
awZ:function awZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1s:function e1s(){},
e1r:function e1r(){},
LN:function LN(d,e,f){this.c=d
this.f=e
this.a=f},
aqk:function aqk(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dso:function dso(d,e){this.a=d
this.b=e},
dsp:function dsp(d){this.a=d},
dsy:function dsy(d){this.a=d},
dsz:function dsz(d){this.a=d},
dsG:function dsG(d){this.a=d},
dsr:function dsr(d){this.a=d},
dsq:function dsq(d){this.a=d},
dsn:function dsn(d){this.a=d},
dsm:function dsm(){},
dsD:function dsD(d){this.a=d},
dsC:function dsC(d){this.a=d},
dsE:function dsE(d){this.a=d},
dsB:function dsB(d){this.a=d},
dsF:function dsF(d){this.a=d},
dsA:function dsA(d){this.a=d},
dss:function dss(){},
dsx:function dsx(d){this.a=d},
dsw:function dsw(d){this.a=d},
dsv:function dsv(d,e){this.a=d
this.b=e},
dsu:function dsu(d,e){this.a=d
this.b=e},
dst:function dst(d,e){this.a=d
this.b=e}},D,L,M,N,O,P,Q,R,S,T,U,V
J=c[1]
A=c[0]
B=c[2]
G=c[334]
H=c[921]
I=c[623]
F=c[357]
K=c[386]
E=c[944]
C=a.updateHolder(c[54],C)
D=c[941]
L=c[393]
M=c[368]
N=c[942]
O=c[711]
P=c[203]
Q=c[943]
R=c[115]
S=c[870]
T=c[169]
U=c[645]
V=c[266]
C.QX.prototype={
aJ(){var x=this
return A.a7(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a81(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.QX(w,v,u,e==null?x.d:e)},
c41(d){return this.a81(null,d,null,null)},
c4d(d){return this.a81(null,null,null,d)},
c40(d){return this.a81(d,null,null,null)},
c46(d){return this.a81(null,null,d,null)},
c0a(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a5(w).i("X<1>")
w=A.I(new A.X(w,new C.bF4(d),x),x.i("N.E"))}else{w=A.I(w,y.N)
w.push(d)}return this.c41(w)}}
C.awZ.prototype={}
C.LN.prototype={
J(){return new C.aqk(D.asF)}}
C.aqk.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b3().b
x===$&&A.e()
x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.az()
v.y!==$&&A.bR()
v.y=new A.cq(new A.eo(x,B.dG,B.cv),w)
v.RS()},
m(){var x=this.y
x===$&&A.e()
x.a4$=$.az()
x.X$=0
this.a_()},
RS(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$RS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dQa(),$async$RS)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dso(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dsp(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RS,w)},
RT(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$RT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dsy(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.e()
q=q.a.a
x=7
return A.b(C.faa().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$RT)
case 7:r=s.c
if(r==null){x=1
break}r=r.a0(y.q).f
r.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.RS(),$async$RT)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a0(y.q).f.aQ(D.dYM)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dsz(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RT,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ad(d,B.Y,f).w.a.a
h.a.toString
x=A.w(g,D.buQ,B.h,g,g,new A.u(B.o.j(0.15),g,g,g,g,g,B.ac),g,40,g,g,g,g,g,40)
if(h.d)f=D.dmC
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bn4()
s=h.blX()
r=h.bX1()
q=h.bFu()
if(!h.e){p=h.y
p===$&&A.e()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.r(12)
m=A.r(12)
l=o?h.gbIm():g
k=h.c
k.toString
f=A.ad(k,B.al,f).w.ax?B.a_:B.jr
k=h.e
j=k?D.dXl:D.bBg
i=y.p
u=A.by(!0,g,A.a([A.aO(new A.b7(new A.aE(0,w,0,1/0),A.x(A.a([t,B.bo,s,B.bo,r,B.bo,q,B.bo,A.pR(A.b4(!1,B.H,!0,n,A.aG(!1,m,!0,new A.B(B.pa,A.G(A.a([new A.fc(j,f,g,B.ad,B.ad,A.oQ(),A.hV(),g),B.N,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,N.B5,g,g,g)],i),B.i,g,B.ap,B.e,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.T),B.ce,B.jr,p)],i),B.n,g,B.d,B.e,0,B.j),g),g,g,g)],i),g,g,new A.P(v,24,u,112),g,g,B.C,!1)
f=u}return A.bB(g,B.L,A.x(A.a([new P.Om("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.dsG(d),x,g,g),A.a1(f,1)],y.p),B.i,g,B.d,B.e,0,B.j),g,g,g)},
bn4(){var x,w,v,u,t,s,r,q=null,p=this.f,o=A.r(12),n=A.ai(B.a0,1),m=A.a([B.o,B.o.j(0.8)],y.O)
m=A.w(q,D.bzI,B.h,q,q,new A.u(q,q,q,A.r(12),q,new A.b1(B.aN,B.b5,B.P,m,q,q),B.l),q,40,q,q,q,q,q,40)
x=this.f
w=A.r(999)
v=x?B.o:B.b3
u=A.r(999)
t=x?B.aE:B.a2
s=x?0:4
r=x?4:0
return new T.E6(R.ekd(p,A.w(q,A.G(A.a([m,B.U,D.baB,A.b5(q,!0,q,A.aG(!1,w,!0,A.i6(q,V.b9t(t,new A.B(new A.P(s,0,r,0),A.w(q,q,B.h,q,q,Q.BW,q,20,q,q,q,q,q,20),q),B.ad,B.H),B.h,q,B.ad,new A.u(v,q,q,u,q,q,B.l),B.H,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dsr(this),q,q,q,q,q,q,q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.S,q)],y.p),B.i,q,B.d,B.e,0,q),B.h,q,q,new A.u(B.x,q,n,o,q,q,B.l),q,q,q,q,B.af,q,q,q),12),q)},
blX(){var x=null,w=this.y
w===$&&A.e()
return A.x(A.a([D.emb,B.M,A.d2(x,B.t,!1,x,!0,B.u,x,A.d4(),w,x,x,x,x,x,2,A.er(x,new A.cf(4,A.r(12),B.bp),x,U.jw,x,x,x,x,!0,new A.cf(4,A.r(12),B.bp),x,x,x,x,x,B.x,!0,x,x,x,x,new A.cf(4,A.r(12),B.tM),x,x,x,x,x,x,x,x,K.hM,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.E,!0,x,x,!0,x,!1,x,B.aT,x,x,x,x,x,B.AH,x,x,x,1,x,x,!1,"\u2022",x,new C.dsn(this),x,x,x,!1,x,x,!1,x,!0,x,B.ao,x,x,x,x,x,x,x,x,x,x,x,I.lS,!0,B.ah,x,B.b0,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.j)},
bX1(){var x,w,v=this,u=v.x,t=[new A.pE(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.eh,D.cpS,u.a,new C.dsD(v)]),new A.pE(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aV,D.ckl,u.b,new C.dsE(v)]),new A.pE(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jC,D.cWg,u.c,new C.dsF(v)])]
u=y.p
x=A.a([D.eig],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bnp(t[w],w)],u))
return A.x(x,B.n,null,B.d,B.e,0,B.j)},
bnp(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cL(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.x
w=A.r(12)
v=l?B.o.j(0.4):B.a0
u=A.r(12)
t=A.r(8)
s=y.p
s=A.a([A.w(r,A.an(n,B.f,r,r,r,16),B.h,r,r,new A.u(r,r,r,t,r,new A.b1(B.aN,B.b5,B.P,m,r,r),B.l),r,36,r,r,r,r,r,36),B.U,A.a1(A.x(A.a([A.d(p,r,r,r,r,r,E.AL,r,r,r),B.aP,A.d(o,r,r,r,r,r,F.hl,r,r,r)],s),B.n,r,B.d,B.e,0,B.j),1)],s)
if(l)s.push(S.Pw)
return A.fp(new C.dss(),A.b4(!1,B.H,!0,r,A.aG(!1,u,!0,new A.B(B.b9,A.G(s,B.i,r,B.d,B.e,0,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bk(w,new A.av(v,1,B.B,-1)),r,r,B.T),B.ce,q,r,r,new A.aN(0,1,y.t),y.i)},
bFu(){var x=this,w=null,v=y.p,u=A.a([D.epx,B.z,D.egT,B.z,x.aFx(C.f9o()),B.z,A.aG(!1,w,!0,D.dod,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dsx(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.M,x.aFx(C.f9n())],v))
return A.x(u,B.n,w,B.d,B.e,0,B.j)},
aFx(d){return A.p7(null,B.E,D.dXQ,new C.dsv(this,d),d.length,null,null,B.d9,!0)}}
var z=a.updateTypes(["a3<~>()","a3<~>({ativo!C,email!c,id:c?,preferencias!QX})"])
C.bF3.prototype={
$1(d){return J.a0(d)},
$S:26}
C.bF4.prototype={
$1(d){return d!==this.a},
$S:1}
C.e1s.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:64}
C.e1r.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:64}
C.dso.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.e()
x.sd9(0,v.c)
w.x=v.d},
$S:0}
C.dsp.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dsy.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dsz.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dsG.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.dsr.prototype={
$0(){var x=this.a
return x.l(new C.dsq(x))},
$S:0}
C.dsq.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dsn.prototype={
$1(d){return this.a.l(new C.dsm())},
$S:2}
C.dsm.prototype={
$0(){},
$S:0}
C.dsD.prototype={
$0(){var x=this.a
return x.l(new C.dsC(x))},
$S:0}
C.dsC.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c46(!w.a)},
$S:0}
C.dsE.prototype={
$0(){var x=this.a
return x.l(new C.dsB(x))},
$S:0}
C.dsB.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c40(!w.b)},
$S:0}
C.dsF.prototype={
$0(){var x=this.a
return x.l(new C.dsA(x))},
$S:0}
C.dsA.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c4d(!w.c)},
$S:0}
C.dss.prototype={
$3(d,e,f){return new A.dI(new A.fl(e,y.P),!1,A.f0(f,new A.q(0,10*(1-e))),null)},
$S:374}
C.dsx.prototype={
$0(){var x=this.a
return x.l(new C.dsw(x))},
$S:0}
C.dsw.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dsv.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.x,s=A.r(8),r=u?B.o.j(0.4):B.a0,q=A.r(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bBk,B.aY],p))
o.push(new A.bU(1,B.ar,A.d(w.e,x,1,B.y,x,x,A.ae(x,x,u?B.a5:B.a3,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.q,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.G(o,B.i,x,B.d,B.e,0,x)
return A.b4(!1,B.H,!0,x,A.aG(!1,q,!0,new A.B(B.hc,A.x(A.a([o,B.aP,A.d(w.a,x,1,B.y,x,x,A.ae(x,x,(u?B.a5:B.a3).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.ap,B.e,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dsu(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bk(s,new A.av(r,1,B.B,-1)),x,x,B.T)},
$S:74}
C.dsu.prototype={
$0(){var x=this.a
return x.l(new C.dst(x,this.b))},
$S:0}
C.dst.prototype={
$0(){var x=this.a
return x.x=x.x.c0a(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"faa",0,null,["$4$ativo$email$id$preferencias"],["b6h"],1,0)
w(C.aqk.prototype,"gbIm","RT",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.QX,C.awZ])
x(A.bD,[C.bF3,C.bF4,C.e1s,C.e1r,C.dsn,C.dss])
w(C.LN,A.R)
w(C.aqk,A.Z)
x(A.c3,[C.dso,C.dsp,C.dsy,C.dsz,C.dsG,C.dsr,C.dsq,C.dsm,C.dsD,C.dsC,C.dsE,C.dsB,C.dsF,C.dsA,C.dsx,C.dsw,C.dsu,C.dst])
w(C.dsv,A.cn)})()
A.bm(b.typeUniverse,JSON.parse('{"LN":{"R":[],"h":[]},"aqk":{"Z":["LN"]}}'))
var y=(function rtii(){var x=A.D
return{P:x("fl<O>"),O:x("o<F>"),p:x("o<h>"),f:x("S<@,@>"),w:x("de"),K:x("T"),N:x("c"),t:x("aN<O>"),W:x("z<c>"),X:x("X<bz>"),q:x("fE"),i:x("O"),z:x("@"),k:x("awZ?"),g:x("K<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ehO=new A.H("Newsletter Ativo",null,E.AL,null,null,null,null,null,null,null,null)
D.ehf=new A.H("Receber e-mail di\xe1rio \xe0s 7h",null,F.hl,null,null,null,null,null,null,null,null)
D.cbe=x([D.ehO,D.ehf],y.p)
D.b_H=new A.eg(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cbe,null)
D.baB=new A.aR(1,B.O,D.b_H,null)
D.buQ=new A.a9(B.uY,20,B.o,null,null,null)
D.bzI=new A.a9(B.rc,20,B.f,null,null,null)
D.fkh=new A.z("enviar",y.W)
D.bBg=new A.a9(M.EN,16,B.f,null,null,D.fkh)
D.bBk=new A.a9(B.dL,12,B.o,null,null,null)
D.ckl=x([B.an,B.h9],y.O)
D.cpS=x([B.dg,B.fa],y.O)
D.cWg=x([B.cF,H.jl],y.O)
D.aCn=new A.bM(B.aR,null,null,O.TS,null)
D.dmC=new A.B(L.a0V,D.aCn,null)
D.ev2=new A.H("Ver Estatutos e Leis Especiais \u25b8",null,G.be,null,null,null,null,null,null,null,null)
D.dod=new A.B(B.ye,D.ev2,null)
D.asF=new C.QX(!0,!0,!0,B.t)
D.fmT=new A.z("salvando",y.W)
D.dXl=new A.aa(16,16,B.oM,D.fmT)
D.dXQ=new A.la(2,8,8,1,52)
D.ekO=new A.H("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dYM=new A.ey(D.ekO,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.egT=new A.H("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hl,null,null,null,null,null,null,null,null)
D.eig=new A.H("T\xf3picos do Newsletter",null,E.AL,null,null,null,null,null,null,null,null)
D.efO=new A.v(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emb=new A.H("E-mail de envio",null,D.efO,null,null,null,null,null,null,null,null)
D.epx=new A.H("Leis Monitoradas",null,E.AL,null,null,null,null,null,null,null,null)})()};
(a=>{a["r7Pak3Wcpvs91KNRlf9ac5Eov3E="]=a.current})($__dart_deferred_initializers__);