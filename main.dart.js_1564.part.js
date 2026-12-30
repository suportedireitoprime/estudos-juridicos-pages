((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
axr(d,e){return new C.axq(d,e,null)},
axq:function axq(d,e,f){this.c=d
this.d=e
this.a=f},
abo:function abo(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
cte:function cte(d,e){this.a=d
this.b=e},
ctg:function ctg(d,e){this.a=d
this.b=e},
ctf:function ctf(d,e){this.a=d
this.b=e},
aN5:function aN5(d,e,f){this.b=d
this.c=e
this.a=f},
aN9:function aN9(d,e,f,g,h,i,j){var _=this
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
C=a.updateHolder(c[239],C)
D=c[1170]
E=c[320]
F=c[319]
G=c[318]
H=c[469]
C.axq.prototype={
A(d){return new C.abo(this.c,this.d,26,60,D.cAa,null,H.dh,null,"N\xedvel",null)}}
C.abo.prototype={
J(){return new C.alM(A.ar(y.f),null,1,!1)}}
C.alM.prototype={
gCO(){var x,w,v=this,u=v.d
if(u===$){x=v.a
w=A.NY(null,x.c/x.d,v)
w.cm()
w.eb$.E(0,v.gbZF())
v.d!==$&&A.aW()
v.d=w
u=w}return u},
gOP(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,D.b59,null,1,1,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
gIT(){var x,w=this.f
if(w===$){x=this.gCO().x
x===$&&A.e()
w=this.f=B.k.dr(x+0.000001)+1}return w},
bZG(){var x,w,v,u=this,t=u.gCO().x
t===$&&A.e()
x=B.k.dr(t+0.000001)+1
if(x===u.gIT())return
t=u.gIT()
w=u.gIT()
u.l(new C.cte(u,x))
if(x<=t)return
u.gOP().ka(0,0)
for(v=w+1,t=u.a;v<=x;++v)t.toString},
aI(d){var x,w,v,u=this
u.aT(d)
x=u.a
w=x.c
x=x.d
v=w/x
if(d.c===w&&d.d===x)return
x=u.c
x.toString
x=A.bO(x,B.ak)
x=x==null?null:x.ax
if(x===!0){$.aO.p1$.push(new C.ctg(u,v))
return}x=u.gCO()
w=x.x
w===$&&A.e()
w=B.k.a6(u.a.x.a*Math.max(0.45,Math.sqrt(Math.abs(v-w))))
x.z=B.dA
x.iM(v,B.fe,new A.aP(w))},
m(){this.gCO().m()
this.gOP().m()
this.ba_()},
A(d){var x,w=this,v=null,u=A.aw(d),t=w.a,s=t.c,r=t.d,q=B.m.a3(s,r)
t=t.z
r=B.k.dr(s/r+0.000001)
s=w.a
x=s.d
return A.b5(v,v,v,new A.aa(v,s.f,A.cU(new A.lh(A.a([w.gCO(),w.gOP()],y.m)),new C.ctf(w,u.ax),v,v),v),!1,v,v,v,v,!0,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,t+" "+(r+1),v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.S,""+q+" of "+x+" points")}}
C.aN5.prototype={
aj(d,e){var x,w,v,u,t,s,r,q=null,p=e.f1(B.G),o=e.gdu()/2,n=this.b,m=Math.sin(n*3.141592653589793),l=1-n,k=B.kC.aa(0,n)*3.141592653589793/3,j=$.as(),i=A.a([],y.a),h=new A.bs(j.r,B.a7,q,q,i)
for(m=o*0.9*(1+0.2*m*l),j=p.a,x=p.b,w=0;w<6;++w){v=w*3.141592653589793/3+k-1.5707963267948966
u=j+m*Math.cos(v)
v=x+m*Math.sin(v)
if(w===0){v=new A.ci(u,v)
i.push(v)
u=h.f
if(u!=null)v.by(u)
h.bE()}else{v=new A.b2(u,v)
i.push(v)
u=h.f
if(u!=null)v.by(u)
h.bE()}}h.I(new A.dw())
if(n<1)for(m=3.6*l,l=this.c,w=0;w<12;++w){t=w*3.141592653589793/6+0.2
s=o*(0.95+0.85*B.ax.aa(0,n))
i=Math.cos(t)
v=Math.sin(t)
$.as()
u=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
u.r=l[(w&1)===0?0:1].gB(0)
d.aX(new A.x(j+s*i,x+s*v),m,u)}$.as()
r=A.aE()
n=this.c
m=n[0]
n=A.aI(m,n[1],0.55)
n.toString
r.sdR(new A.aZ(B.aJ,B.b2,B.P,A.a([m,n],y.c),q,q).dX(0,A.fx(p,o)))
d.b7(h,r)
r.b=B.aC
r.c=o*0.16
r.e=B.c8
d.b7(h,r)},
bm(d){return d.b!==this.b||d.c!==this.c}}
C.aN9.prototype={
aj(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=(e.b-p)/2,n=e.a,m=o+p,l=new A.ac(0,o,0+n,m),k=p/2,j=new A.ao(k,k),i=A.d6(l,j)
$.as()
x=A.aE()
x.r=q.f.gB(0)
d.b9(i,x)
w=new A.aZ(B.a2,B.aE,B.P,q.e,null,null).dX(0,l)
x=q.c
if(x<0.5){v=x*2
x=i.d9(5*v)
u=A.aE()
u.sdR(w)
t=1-v
u.Q=new A.wh(B.f.j(0.5*t),B.x6,null,B.Lf)
u.r=B.f.j(t).gB(0)
d.b9(x,u)}x=q.b
if(x<=0)return
u=d.c
J.bG(u.save())
u.clipRRect(A.o3(i),$.o4(),!0)
x=n*x
s=Math.max(p,x)
x=0-Math.max(0,p-x)
r=A.d6(new A.ac(x,o,x+s,m),j)
m=A.aE()
m.sdR(w)
d.b9(r,m)
m=r.a
x=r.b
o=r.c
x=A.adx(m+8,x+p*0.2,Math.max(m+9,o-10),x+p*0.36,B.eU)
m=A.aE()
m.r=B.f.j(0.35).gB(0)
d.b9(x,m)
if(q.r){n=l.gbt()
m=A.aE()
m.r=B.f.j(0.85).gB(0)
d.aX(new A.x(o-k,n.b),p*0.3,m)}u.restore()},
bm(d){return!0}}
C.at7.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=E.fo(x)
x=t.c
x.toString
w=F.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["~()"])
C.cte.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.ctg.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.gCO().sB(0,this.b)
x.gOP().sB(0,1)},
$S:5}
C.ctf.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.gOP(),o=p.x
o===$&&A.e()
x=q.a
w=x.r
x=x.f
v=Math.sin(o*3.141592653589793)
u=p.x
t=q.gIT()
s=q.a.f
o=A.cH(A.tO(A.aQ(A.eW(B.v,A.d(""+t,r,r,r,r,r,A.ae(r,r,B.f,r,r,r,r,r,r,r,r,s*(q.gIT()>99?0.3:0.4),r,r,B.d2,r,1,!0,r,r,r,r,r,r,r,r),r,r,B.aM),r,1+0.45*v*(1-u),r,r),r,r,r),x),r,r,new C.aN5(o,w,r),B.aA)
x=q.a.e
w=q.gCO()
v=w.x
v===$&&A.e()
v=B.k.K(v-(q.gIT()-1),0,1)
p=p.x
q=q.a
u=q.e
q=q.r
t=this.b.k3.j(0.14)
w=w.r
return A.G(A.a([o,B.U,A.a1(new A.dc(A.cH(r,r,r,new C.aN9(v,p,u,q,t,w!=null&&w.a!=null,r),new A.al(1/0,x+24)),r),1)],y.e),B.i,r,B.d,B.e,0,r)},
$S:179};(function aliases(){var x=C.at7.prototype
x.ba_=x.m})();(function installTearOffs(){var x=a._instance_0u
x(C.alM.prototype,"gbZF","bZG",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.axq,A.T)
w(C.abo,A.R)
w(C.at7,A.Z)
w(C.alM,C.at7)
w(C.cte,A.c3)
w(C.ctg,A.bA)
w(C.ctf,A.cj)
v(A.by,[C.aN5,C.aN9])
x(C.at7,G.f6)})()
A.bk(b.typeUniverse,JSON.parse('{"axq":{"T":[],"h":[]},"abo":{"R":[],"h":[]},"alM":{"Z":["abo"]},"aN5":{"by":[],"aR":[]},"aN9":{"by":[],"aR":[]}}'))
var y={c:A.D("o<F>"),a:A.D("o<dI>"),e:A.D("o<h>"),m:A.D("o<aR?>"),f:A.D("hx")};(function constants(){var x=a.makeConstList
D.b59=new A.aP(75e4)
D.aYH=new A.F(1,0.5450980392156862,0.3607843137254902,1,B.p)
D.aU_=new A.F(1,0.27058823529411763,0.8392156862745098,1,B.p)
D.cAa=x([D.aYH,D.aU_],y.c)})()};
(a=>{a["KF+pk6qUZWkpr5rsHNKTx4stUYM="]=a.current})($__dart_deferred_initializers__);