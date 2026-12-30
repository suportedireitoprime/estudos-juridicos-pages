((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ax_(d,e){return new C.awZ(d,e,null)},
awZ:function awZ(d,e,f){this.c=d
this.d=e
this.a=f},
ab8:function ab8(d,e,f,g,h,i,j,k,l,m){var _=this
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
alv:function alv(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
csG:function csG(d,e){this.a=d
this.b=e},
csI:function csI(d,e){this.a=d
this.b=e},
csH:function csH(d,e){this.a=d
this.b=e},
aMF:function aMF(d,e,f){this.b=d
this.c=e
this.a=f},
aMJ:function aMJ(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
asQ:function asQ(){}},D,E,F,G,H
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[234],C)
D=c[1153]
E=c[311]
F=c[310]
G=c[309]
H=c[460]
C.awZ.prototype={
A(d){return new C.ab8(this.c,this.d,26,60,D.cA0,null,H.dh,null,"N\xedvel",null)}}
C.ab8.prototype={
J(){return new C.alv(A.ar(y.f),null,1,!1)}}
C.alv.prototype={
gCO(){var x,w,v=this,u=v.d
if(u===$){x=v.a
w=A.NX(null,x.c/x.d,v)
w.ck()
w.ea$.E(0,v.gbYX())
v.d!==$&&A.aW()
v.d=w
u=w}return u},
gOR(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,D.b51,null,1,1,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
gIP(){var x,w=this.f
if(w===$){x=this.gCO().x
x===$&&A.e()
w=this.f=B.k.dr(x+0.000001)+1}return w},
bYY(){var x,w,v,u=this,t=u.gCO().x
t===$&&A.e()
x=B.k.dr(t+0.000001)+1
if(x===u.gIP())return
t=u.gIP()
w=u.gIP()
u.l(new C.csG(u,x))
if(x<=t)return
u.gOR().k9(0,0)
for(v=w+1,t=u.a;v<=x;++v)t.toString},
aI(d){var x,w,v,u=this
u.aS(d)
x=u.a
w=x.c
x=x.d
v=w/x
if(d.c===w&&d.d===x)return
x=u.c
x.toString
x=A.bO(x,B.ak)
x=x==null?null:x.ax
if(x===!0){$.aO.p1$.push(new C.csI(u,v))
return}x=u.gCO()
w=x.x
w===$&&A.e()
w=B.k.a6(u.a.x.a*Math.max(0.45,Math.sqrt(Math.abs(v-w))))
x.z=B.dz
x.iJ(v,B.ff,new A.aS(w))},
m(){this.gCO().m()
this.gOR().m()
this.b9B()},
A(d){var x,w=this,v=null,u=A.aw(d),t=w.a,s=t.c,r=t.d,q=B.m.a3(s,r)
t=t.z
r=B.k.dr(s/r+0.000001)
s=w.a
x=s.d
return A.b5(v,v,v,new A.aa(v,s.f,A.cU(new A.le(A.a([w.gCO(),w.gOR()],y.m)),new C.csH(w,u.ax),v,v),v),!1,v,v,v,v,!0,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,t+" "+(r+1),v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.S,""+q+" of "+x+" points")}}
C.aMF.prototype={
aj(d,e){var x,w,v,u,t,s,r,q=null,p=e.f_(B.G),o=e.gdu()/2,n=this.b,m=Math.sin(n*3.141592653589793),l=1-n,k=B.kD.a8(0,n)*3.141592653589793/3,j=$.as(),i=A.a([],y.a),h=new A.bo(j.r,B.a8,q,q,i)
for(m=o*0.9*(1+0.2*m*l),j=p.a,x=p.b,w=0;w<6;++w){v=w*3.141592653589793/3+k-1.5707963267948966
u=j+m*Math.cos(v)
v=x+m*Math.sin(v)
if(w===0){v=new A.ci(u,v)
i.push(v)
u=h.f
if(u!=null)v.bx(u)
h.bD()}else{v=new A.b2(u,v)
i.push(v)
u=h.f
if(u!=null)v.bx(u)
h.bD()}}h.I(new A.du())
if(n<1)for(m=3.6*l,l=this.c,w=0;w<12;++w){t=w*3.141592653589793/6+0.2
s=o*(0.95+0.85*B.ax.a8(0,n))
i=Math.cos(t)
v=Math.sin(t)
$.as()
u=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
u.r=l[(w&1)===0?0:1].gB(0)
d.aX(new A.x(j+s*i,x+s*v),m,u)}$.as()
r=A.aD()
n=this.c
m=n[0]
n=A.aH(m,n[1],0.55)
n.toString
r.sdP(new A.aY(B.aI,B.b2,B.O,A.a([m,n],y.c),q,q).dU(0,A.fw(p,o)))
d.b6(h,r)
r.b=B.aC
r.c=o*0.16
r.e=B.c8
d.b6(h,r)},
bl(d){return d.b!==this.b||d.c!==this.c}}
C.aMJ.prototype={
aj(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=(e.b-p)/2,n=e.a,m=o+p,l=new A.ac(0,o,0+n,m),k=p/2,j=new A.ao(k,k),i=A.d6(l,j)
$.as()
x=A.aD()
x.r=q.f.gB(0)
d.b9(i,x)
w=new A.aY(B.a2,B.aE,B.O,q.e,null,null).dU(0,l)
x=q.c
if(x<0.5){v=x*2
x=i.d9(5*v)
u=A.aD()
u.sdP(w)
t=1-v
u.Q=new A.wc(B.f.j(0.5*t),B.x8,null,B.Lf)
u.r=B.f.j(t).gB(0)
d.b9(x,u)}x=q.b
if(x<=0)return
u=d.c
J.bF(u.save())
u.clipRRect(A.o0(i),$.o1(),!0)
x=n*x
s=Math.max(p,x)
x=0-Math.max(0,p-x)
r=A.d6(new A.ac(x,o,x+s,m),j)
m=A.aD()
m.sdP(w)
d.b9(r,m)
m=r.a
x=r.b
o=r.c
x=A.adh(m+8,x+p*0.2,Math.max(m+9,o-10),x+p*0.36,B.eS)
m=A.aD()
m.r=B.f.j(0.35).gB(0)
d.b9(x,m)
if(q.r){n=l.gbr()
m=A.aD()
m.r=B.f.j(0.85).gB(0)
d.aX(new A.x(o-k,n.b),p*0.3,m)}u.restore()},
bl(d){return!0}}
C.asQ.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=E.fn(x)
x=t.c
x.toString
w=F.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["~()"])
C.csG.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.csI.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.gCO().sB(0,this.b)
x.gOR().sB(0,1)},
$S:5}
C.csH.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.gOR(),o=p.x
o===$&&A.e()
x=q.a
w=x.r
x=x.f
v=Math.sin(o*3.141592653589793)
u=p.x
t=q.gIP()
s=q.a.f
o=A.cF(A.tH(A.aR(A.eV(B.v,A.d(""+t,r,r,r,r,r,A.ad(r,r,B.f,r,r,r,r,r,r,r,r,s*(q.gIP()>99?0.3:0.4),r,r,B.d5,r,1,!0,r,r,r,r,r,r,r,r),r,r,B.aM),r,1+0.45*v*(1-u),r,r),r,r,r),x),r,r,new C.aMF(o,w,r),B.aA)
x=q.a.e
w=q.gCO()
v=w.x
v===$&&A.e()
v=B.k.K(v-(q.gIP()-1),0,1)
p=p.x
q=q.a
u=q.e
q=q.r
t=this.b.k3.j(0.14)
w=w.r
return A.F(A.a([o,B.V,A.a1(new A.da(A.cF(r,r,r,new C.aMJ(v,p,u,q,t,w!=null&&w.a!=null,r),new A.al(1/0,x+24)),r),1)],y.e),B.i,r,B.d,B.e,0,r)},
$S:184};(function aliases(){var x=C.asQ.prototype
x.b9B=x.m})();(function installTearOffs(){var x=a._instance_0u
x(C.alv.prototype,"gbYX","bYY",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.awZ,A.S)
w(C.ab8,A.Q)
w(C.asQ,A.Z)
w(C.alv,C.asQ)
w(C.csG,A.c7)
w(C.csI,A.bA)
w(C.csH,A.cn)
v(A.bx,[C.aMF,C.aMJ])
x(C.asQ,G.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"awZ":{"S":[],"h":[]},"ab8":{"Q":[],"h":[]},"alv":{"Z":["ab8"]},"aMF":{"bx":[],"aP":[]},"aMJ":{"bx":[],"aP":[]}}'))
var y={c:A.G("o<E>"),a:A.G("o<dG>"),e:A.G("o<h>"),m:A.G("o<aP?>"),f:A.G("hw")};(function constants(){var x=a.makeConstList
D.b51=new A.aS(75e4)
D.aYx=new A.E(1,0.5450980392156862,0.3607843137254902,1,B.p)
D.aTQ=new A.E(1,0.27058823529411763,0.8392156862745098,1,B.p)
D.cA0=x([D.aYx,D.aTQ],y.c)})()};
(a=>{a["tS1MPfeqXB9QPiEalmMf5yaeels="]=a.current})($__dart_deferred_initializers__);