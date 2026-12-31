((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
bch(d,e){return new C.axq(d,e,null)},
axq:function axq(d,e,f){this.c=d
this.d=e
this.a=f},
abl:function abl(d,e,f,g,h,i,j,k,l,m){var _=this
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
alM:function alM(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},
ctT:function ctT(d,e){this.a=d
this.b=e},
ctV:function ctV(d,e){this.a=d
this.b=e},
ctU:function ctU(d,e){this.a=d
this.b=e},
aN7:function aN7(d,e,f){this.b=d
this.c=e
this.a=f},
aNb:function aNb(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
at7:function at7(){}},D,E,F,G,H
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[217],C)
D=c[1154]
E=c[318]
F=c[317]
G=c[316]
H=c[467]
C.axq.prototype={
A(d){return new C.abl(this.c,this.d,26,60,D.cAe,null,H.di,null,"N\xedvel",null)}}
C.abl.prototype={
J(){return new C.alM(A.ar(y.f),null,1,!1)}}
C.alM.prototype={
gCM(){var x,w,v=this,u=v.d
if(u===$){x=v.a
w=A.NZ(null,x.c/x.d,v)
w.cm()
w.ea$.E(0,v.gbZZ())
v.d!==$&&A.aX()
v.d=w
u=w}return u},
gOO(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,D.b5j,null,1,1,w)
w.e!==$&&A.aX()
w.e=x
v=x}return v},
gIQ(){var x,w=this.f
if(w===$){x=this.gCM().x
x===$&&A.e()
w=this.f=B.k.dl(x+0.000001)+1}return w},
c__(){var x,w,v,u=this,t=u.gCM().x
t===$&&A.e()
x=B.k.dl(t+0.000001)+1
if(x===u.gIQ())return
t=u.gIQ()
w=u.gIQ()
u.l(new C.ctT(u,x))
if(x<=t)return
u.gOO().kb(0,0)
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
x=A.bN(x,B.al)
x=x==null?null:x.ax
if(x===!0){$.aM.p1$.push(new C.ctV(u,v))
return}x=u.gCM()
w=x.x
w===$&&A.e()
w=B.k.a6(u.a.x.a*Math.max(0.45,Math.sqrt(Math.abs(v-w))))
x.z=B.dA
x.iO(v,B.fc,new A.aP(w))},
m(){this.gCM().m()
this.gOO().m()
this.bac()},
A(d){var x,w=this,v=null,u=A.aw(d),t=w.a,s=t.c,r=t.d,q=B.m.a3(s,r)
t=t.z
r=B.k.dl(s/r+0.000001)
s=w.a
x=s.d
return A.b5(v,v,v,new A.aa(v,s.f,A.cR(new A.li(A.a([w.gCM(),w.gOO()],y.m)),new C.ctU(w,u.ax),v,v),v),!1,v,v,v,v,!0,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,t+" "+(r+1),v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.S,""+q+" of "+x+" points")}}
C.aN7.prototype={
ah(d,e){var x,w,v,u,t,s,r,q=null,p=e.f0(B.G),o=e.gdv()/2,n=this.b,m=Math.sin(n*3.141592653589793),l=1-n,k=B.kA.aa(0,n)*3.141592653589793/3,j=$.as(),i=A.a([],y.a),h=new A.bj(j.r,B.a7,q,q,i)
for(m=o*0.9*(1+0.2*m*l),j=p.a,x=p.b,w=0;w<6;++w){v=w*3.141592653589793/3+k-1.5707963267948966
u=j+m*Math.cos(v)
v=x+m*Math.sin(v)
if(w===0){v=new A.c6(u,v)
i.push(v)
u=h.f
if(u!=null)v.bw(u)
h.bE()}else{v=new A.aY(u,v)
i.push(v)
u=h.f
if(u!=null)v.bw(u)
h.bE()}}h.I(new A.dk())
if(n<1)for(m=3.6*l,l=this.c,w=0;w<12;++w){t=w*3.141592653589793/6+0.2
s=o*(0.95+0.85*B.aw.aa(0,n))
i=Math.cos(t)
v=Math.sin(t)
$.as()
u=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
u.r=l[(w&1)===0?0:1].gB(0)
d.aX(new A.q(j+s*i,x+s*v),m,u)}$.as()
r=A.aD()
n=this.c
m=n[0]
n=A.aI(m,n[1],0.55)
n.toString
r.sdR(new A.b1(B.aN,B.b5,B.P,A.a([m,n],y.c),q,q).dX(0,A.fx(p,o)))
d.b0(h,r)
r.b=B.aB
r.c=o*0.16
r.e=B.c5
d.b0(h,r)},
bl(d){return d.b!==this.b||d.c!==this.c}}
C.aNb.prototype={
ah(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=(e.b-p)/2,n=e.a,m=o+p,l=new A.ac(0,o,0+n,m),k=p/2,j=new A.ao(k,k),i=A.d1(l,j)
$.as()
x=A.aD()
x.r=q.f.gB(0)
d.b8(i,x)
w=new A.b1(B.a2,B.aE,B.P,q.e,null,null).dX(0,l)
x=q.c
if(x<0.5){v=x*2
x=i.d8(5*v)
u=A.aD()
u.sdR(w)
t=1-v
u.Q=new A.wn(B.f.j(0.5*t),B.x8,null,B.Ll)
u.r=B.f.j(t).gB(0)
d.b8(x,u)}x=q.b
if(x<=0)return
u=d.c
J.bF(u.save())
u.clipRRect(A.o5(i),$.o6(),!0)
x=n*x
s=Math.max(p,x)
x=0-Math.max(0,p-x)
r=A.d1(new A.ac(x,o,x+s,m),j)
m=A.aD()
m.sdR(w)
d.b8(r,m)
m=r.a
x=r.b
o=r.c
x=A.adu(m+8,x+p*0.2,Math.max(m+9,o-10),x+p*0.36,B.eS)
m=A.aD()
m.r=B.f.j(0.35).gB(0)
d.b8(x,m)
if(q.r){n=l.gbt()
m=A.aD()
m.r=B.f.j(0.85).gB(0)
d.aX(new A.q(o-k,n.b),p*0.3,m)}u.restore()},
bl(d){return!0}}
C.at7.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=E.fo(x)
x=t.c
x.toString
w=F.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["~()"])
C.ctT.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.ctV.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.gCM().sB(0,this.b)
x.gOO().sB(0,1)},
$S:4}
C.ctU.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.gOO(),o=p.x
o===$&&A.e()
x=q.a
w=x.r
x=x.f
v=Math.sin(o*3.141592653589793)
u=p.x
t=q.gIQ()
s=q.a.f
o=A.cD(A.tQ(A.aO(A.eQ(B.v,A.d(""+t,r,r,r,r,r,A.ae(r,r,B.f,r,r,r,r,r,r,r,r,s*(q.gIQ()>99?0.3:0.4),r,r,B.d2,r,1,!0,r,r,r,r,r,r,r,r),r,r,B.aM),r,1+0.45*v*(1-u),r,r),r,r,r),x),r,r,new C.aN7(o,w,r),B.ay)
x=q.a.e
w=q.gCM()
v=w.x
v===$&&A.e()
v=B.k.K(v-(q.gIQ()-1),0,1)
p=p.x
q=q.a
u=q.e
q=q.r
t=this.b.k3.j(0.14)
w=w.r
return A.G(A.a([o,B.U,A.a1(new A.da(A.cD(r,r,r,new C.aNb(v,p,u,q,t,w!=null&&w.a!=null,r),new A.am(1/0,x+24)),r),1)],y.e),B.i,r,B.d,B.e,0,r)},
$S:209};(function aliases(){var x=C.at7.prototype
x.bac=x.m})();(function installTearOffs(){var x=a._instance_0u
x(C.alM.prototype,"gbZZ","c__",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.axq,A.U)
w(C.abl,A.R)
w(C.at7,A.Z)
w(C.alM,C.at7)
w(C.ctT,A.c3)
w(C.ctV,A.bD)
w(C.ctU,A.cn)
v(A.bx,[C.aN7,C.aNb])
x(C.at7,G.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"axq":{"U":[],"h":[]},"abl":{"R":[],"h":[]},"alM":{"Z":["abl"]},"aN7":{"bx":[],"aQ":[]},"aNb":{"bx":[],"aQ":[]}}'))
var y={c:A.D("o<F>"),a:A.D("o<dJ>"),e:A.D("o<h>"),m:A.D("o<aQ?>"),f:A.D("hH")};(function constants(){var x=a.makeConstList
D.b5j=new A.aP(75e4)
D.aYR=new A.F(1,0.5450980392156862,0.3607843137254902,1,B.p)
D.aUa=new A.F(1,0.27058823529411763,0.8392156862745098,1,B.p)
D.cAe=x([D.aYR,D.aUa],y.c)})()};
(a=>{a["NME/KPwQM7+Pi/b3OOWBiM9t12g="]=a.current})($__dart_deferred_initializers__);