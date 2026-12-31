((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,L,M,N,O,P,F,B={
epo(d,e,f,g,h,i,j,k,l){var x=B.b6b(e),w=B.b6b(e),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a4(w,v,"-")
v=A.V("^-+|-+$",!0,!1,!1,!1)
return new B.ku(d,e,f,g,i,j,l,k,h,x,A.a4(w,v,""),B.b6b(e+" "+f+" "+g+" "+l+" "+B.e4H(i)))},
eSQ(d){var x,w,v,u,t,s,r,q,p=null,o=J.Q(d),n=o.h(d,"palavra"),m=n==null?p:J.a0(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a0(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a0(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fV(v)
if(!n.u(v,!0))u=(v==null?p:n.q(v).toLowerCase())==="true"||C.b.R(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a0(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a0(t)
if(t==null)t=""
s=D.dTp.k(0,w)?w:B.eZa(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a0(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a0(q)
q=A.be(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return B.epo(n,m,x,t,A.ll(o==null?p:J.a0(o)),s,u,q,r)},
b6b(d){var x,w=A.V("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a4(d.toLowerCase(),w,"a")
x=A.V("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a4(w,x,"e")
x=A.V("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a4(w,x,"i")
x=A.V("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a4(w,x,"o")
x=A.V("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a4(w,x,"u")
return A.a4(w,"\xe7","c")},
e4H(d){return C.c.eW(D.rr,new B.e4I(d),new B.e4J(d)).b},
eZa(d){var x=B.b6b(d)
if(C.b.k(x,"direito constitucional"))return"constitucional"
if(C.b.k(x,"direito penal"))return"penal"
if(C.b.k(x,"direito processual"))return"processual-civil"
if(C.b.k(x,"direito do trabalho"))return"trabalhista"
if(C.b.k(x,"direito tributario"))return"tributario"
if(C.b.k(x,"direito administrativo"))return"administrativo"
if(C.b.k(x,"direito empresarial"))return"empresarial"
if(C.b.k(x,"direito do consumidor"))return"consumidor"
if(C.b.k(x,"direito ambiental"))return"ambiental"
return"civil"},
f1p(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eZP(d){var x=J.du(y.j.a(C.R.bx(0,d,null)),y.a)
x=new A.ab(x,B.ewK(),A.M(x).i("ab<b6.E,ku>")).bI(0,new B.dQV())
x=A.I(x,x.$ti.i("N.E"))
return x},
eZO(d){var x=J.du(d,y.a)
x=new A.ab(x,B.ewK(),A.M(x).i("ab<b6.E,ku>")).bI(0,new B.dQU())
x=A.I(x,x.$ti.i("N.E"))
return x},
eZl(d){var x=J.bI(d,new B.dQp(),y.a)
x=A.I(x,x.$ti.i("at.E"))
return C.R.bn(x,null)},
f5m(d){var x,w=$.esI
if(w!=null){x=w.length
d.$2(x,x)
return A.dm(w,y.y)}x=$.ecm
return x==null?$.ecm=B.auw(d):x},
auw(d){return B.eZ7(d)},
eZ7(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$auw=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.oS().uw(D.crX[q]),$async$auw)
case 10:p=f
i=J
h=s
x=11
return A.b(A.avj(B.ewL(),p,null,n,m),$async$auw)
case 11:i.ea(h,f)
d.$2(J.al(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.hh(C.a_,null,l),$async$auw)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fM(s,y.b)
$.esI=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.ecm=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$auw,w)},
eWE(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.J(v,u)
for(x=0;x<18;++x)t.n(0,D.rr[x].a,0)
return new B.apY(w,A.J(v,u),t)},
ku:function ku(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
e4I:function e4I(d){this.a=d},
e4J:function e4J(d){this.a=d},
dQV:function dQV(){},
dQU:function dQU(){},
dQp:function dQp(){},
zy:function zy(d,e){this.c=d
this.a=e},
apY:function apY(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=$
_.w="em-alta"
_.x=24
_.y=e
_.Q=_.z=$
_.as=!1
_.at=f
_.ay=_.ax=null
_.cx=_.CW=_.ch=0
_.db=_.cy=!1
_.c=_.a=_.dy=_.dx=null},
db2:function db2(d){this.a=d},
daY:function daY(d,e){this.a=d
this.b=e},
db1:function db1(d){this.a=d},
daZ:function daZ(d,e){this.a=d
this.b=e},
db0:function db0(d){this.a=d},
db_:function db_(d){this.a=d},
db3:function db3(d){this.a=d},
db4:function db4(d){this.a=d},
dbp:function dbp(d){this.a=d},
daT:function daT(d){this.a=d},
daS:function daS(d,e){this.a=d
this.b=e},
daU:function daU(d,e){this.a=d
this.b=e},
daV:function daV(d){this.a=d},
daW:function daW(d){this.a=d},
daX:function daX(d,e){this.a=d
this.b=e},
db5:function db5(d){this.a=d},
db6:function db6(d,e){this.a=d
this.b=e},
db7:function db7(d){this.a=d},
dbe:function dbe(){},
dbc:function dbc(d,e){this.a=d
this.b=e},
dbd:function dbd(d){this.a=d},
daO:function daO(d){this.a=d},
daP:function daP(){},
daQ:function daQ(){},
daR:function daR(d,e){this.a=d
this.b=e},
daN:function daN(d){this.a=d},
dbk:function dbk(d){this.a=d},
dbl:function dbl(d,e){this.a=d
this.b=e},
dbj:function dbj(d,e){this.a=d
this.b=e},
dbm:function dbm(d){this.a=d},
dbi:function dbi(d,e){this.a=d
this.b=e},
dbn:function dbn(){},
dbo:function dbo(d,e){this.a=d
this.b=e},
dbg:function dbg(d){this.a=d},
dbf:function dbf(d){this.a=d},
dbh:function dbh(d,e){this.a=d
this.b=e},
dba:function dba(d){this.a=d},
db9:function db9(d,e){this.a=d
this.b=e},
dbb:function dbb(d){this.a=d},
db8:function db8(d){this.a=d},
N9:function N9(d,e){this.c=d
this.a=e},
b2l:function b2l(d){this.a=d},
a2M:function a2M(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
coK:function coK(d){this.a=d},
coL:function coL(d,e){this.a=d
this.b=e},
coM:function coM(d){this.a=d},
coN:function coN(d,e){this.a=d
this.b=e},
b_f:function b_f(d,e){this.c=d
this.a=e},
aVs:function aVs(d,e){this.c=d
this.a=e},
cxP:function cxP(d,e,f){this.a=d
this.b=e
this.c=f},
cxO:function cxO(){},
cxN:function cxN(d,e){this.a=d
this.b=e},
aE1:function aE1(d,e,f){this.a=d
this.b=e
this.c=f},
aKP:function aKP(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
GA:function GA(d,e,f){this.a=d
this.b=e
this.c=f},
aat:function aat(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alg:function alg(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.f=$
_.x=_.w=_.r=null
_.y=e
_.b5$=f
_.b3$=g
_.bT$=h
_.b7$=i
_.c=_.a=null},
crr:function crr(d){this.a=d},
crs:function crs(d){this.a=d},
crg:function crg(){},
crk:function crk(d,e){this.a=d
this.b=e},
cri:function cri(d){this.a=d},
crj:function crj(d,e){this.a=d
this.b=e},
crh:function crh(d,e){this.a=d
this.b=e},
crl:function crl(d){this.a=d},
crq:function crq(d,e){this.a=d
this.b=e},
crm:function crm(d){this.a=d},
crn:function crn(d){this.a=d},
crp:function crp(d){this.a=d},
cro:function cro(d){this.a=d},
aUp:function aUp(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asX:function asX(){}},D,Q,G,H,R,S,T,U,V,W,X,Y,Z,A_,E,A0,I,A1,A2,A3,A4,A5,A6
J=c[1]
A=c[0]
C=c[2]
K=c[790]
L=c[464]
M=c[1064]
N=c[705]
O=c[490]
P=c[454]
F=c[593]
B=a.updateHolder(c[99],B)
D=c[1067]
Q=c[228]
G=c[1068]
H=c[143]
R=c[707]
S=c[319]
T=c[869]
U=c[1069]
V=c[498]
W=c[445]
X=c[168]
Y=c[318]
Z=c[317]
A_=c[316]
E=c[298]
A0=c[439]
I=c[214]
A1=c[258]
A2=c[670]
A3=c[442]
A4=c[280]
A5=c[458]
A6=c[546]
B.ku.prototype={
aJ(){var x=this
return A.a7(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
B.zy.prototype={
J(){return B.eWE()}}
B.apY.prototype={
gaA5(){var x=this.r
return x===$?this.r=this.a.c:x},
gPN(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.cq(new A.eo(x,C.dG,C.cv),$.az())}return w},
gah9(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b8g()
w=new I.XB(x)
v=this.Q=w}return v},
m(){var x=this,w=x.dx
if(w!=null)w.V(0)
w=x.dy
if(w!=null)w.eC(x.gafi())
x.gah9().i4()
w=x.gPN()
w.a4$=$.az()
w.X$=0
x.a_()},
a_a(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$a_a=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gah9().wd(new B.db0(s),new B.db1(s),new B.db2(s)),$async$a_a)
case 7:if(s.c!=null)s.l(new B.db3(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a2(o)
if(p instanceof I.T5){r=p
if(s.c==null){x=1
break}s.l(new B.db4(s))
p=s.c.a0(y.q).f
r.toString
p.aQ(A.cZ(null,null,null,null,null,C.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a_a,w)},
aj(){var x,w,v=this
v.b6()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.pi(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbu(0)===C.bT)$.aM.p1$.push(new B.dbp(v))
else{w.cm()
x=w.dY$
x.b=!0
x.a.push(v.gafi())
v.dx=A.cx(N.mf,v.gbDq())}},
bhx(d){if(d===C.bT)this.aj9()},
aj9(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.V(0)
x=w.dy
if(x!=null)x.eC(w.gafi())
w.yp()},
aCB(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.J(y.N,y.S)
for(w=0;w<18;++w)x.n(0,D.rr[w].a,0)
v=J.Q(d)
x.n(0,"todas",v.gD(d))
x.n(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gT(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.n(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.n(0,"latim",(u==null?0:u)+1)}}r.at=x},
yp(){return this.bdl()},
bdl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$yp=A.i(function(a6,a7){if(a6===1){t.push(a7)
x=u}for(;;)switch(x){case 0:a1={}
a1.a=D.cBm
u=4
x=7
return A.b(A.bi(),$async$yp)
case 7:r=a7
q=A.bh(J.t(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(C.R.bx(0,q,null))
o=A.J(y.N,y.S)
for(g=J.dr(p),g=g.gT(g);g.t();){n=g.gC(g)
f=n.a
e=A.be(J.a0(n.b),null)
if(e==null)e=0
J.bC(o,f,e)}s.y=o}J.ln(r,"dicionario_juridico_v2_5000")
a4=a1
x=8
return A.b(B.f5m(new B.daT(s)),$async$yp)
case 8:a4.a=a7
m=A.bh(J.t(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:a4=a1
a5=a1.a
x=11
return A.b(A.ee5(B.ewL(),m,null,y.N,y.y),$async$yp)
case 11:a4.a=s.aIu(a5,a7)
case 10:if(s.c!=null&&J.bT(a1.a))s.l(new B.daU(a1,s))
u=2
x=6
break
case 4:u=3
a2=t.pop()
l=A.a2(a2)
k=A.ak(a2)
if(s.c!=null)s.l(new B.daV(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bA(a1.a)
if(o){if(s.c!=null)s.l(new B.daW(s))
x=1
break}j=!1
u=13
x=16
return A.b(A.bi(),$async$yp)
case 16:i=a7
a0=A.el(J.t(i.a,"dicionario_juridico_delta_v3_em"))
h=a0==null?0:a0
j=Date.now()-h<864e5
u=2
x=15
break
case 13:u=12
a3=t.pop()
x=15
break
case 12:x=2
break
case 15:if(!j)A.hh(C.p6,new B.daX(a1,s),y.H)
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$yp,w)},
qs(d){return this.biM(d)},
biM(b0){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$qs=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}u=4
r=A.a([],y.P)
q=0,d=y.H,a0=y.j,a1=y.y
case 7:if(!(q<1e4)){x=9
break}p=null
u=11
a2=$.b3().b
a2===$&&A.e()
x=14
return A.b(a2.a1("dicionario_juridico").ar(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").bh(0,"palavra",!0).cP(q,q+999).aw(0,C.bc),$async$qs)
case 14:p=b2
u=4
x=13
break
case 11:u=10
a6=t.pop()
o=A.a2(a6)
n=A.ak(a6)
a2=$.b3().b
a2===$&&A.e()
x=15
return A.b(a2.a1("dicionario_juridico").ar(0,"letra,palavra,significado,exemplo_pratico").bh(0,"palavra",!0).cP(q,q+999).aw(0,C.bc),$async$qs)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.avj(B.f6I(),p,null,a0,a1),$async$qs)
case 16:m=b2
J.ea(r,m)
if(J.al(m)<1000){x=9
break}x=17
return A.b(A.hh(C.a_,null,d),$async$qs)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.al(r)===0||s.c==null){x=1
break}d=J.bA(s.d)?b0:s.d
l=s.aIu(d,r)
d=y.N
k=A.J(d,y.b)
for(a0=J.af(b0);a0.t();){j=a0.gC(a0)
J.bC(k,j.y,j)}i=k
k=r
a0=A.a5(k).i("X<1>")
a5=A.I(new A.X(k,new B.db5(i),a0),a0.i("N.E"))
h=a5
x=18
return A.b(A.bi(),$async$qs)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.ee5(B.f6H(),h,null,a1,d),$async$qs)
case 20:x=19
return A.b(a8.aN("String",a9,b2),$async$qs)
case 19:x=21
return A.b(g.aN("Int","dicionario_juridico_delta_v3_em",Date.now()),$async$qs)
case 21:if(s.c!=null)s.l(new B.db6(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a2(a7)
e=A.ak(a7)
if(s.c!=null&&J.bA(s.d))s.l(new B.db7(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qs,w)},
aIu(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.J(y.N,y.b)
for(x=J.af(d);x.t();){w=x.gC(x)
m.n(0,w.y,w)}for(x=J.af(e);x.t();){w=x.gC(x)
v=w.y
u=m.h(0,v)
if(!(u==null||w.x.length!==0)){t=w.a
s=w.b
r=w.c
w=w.d
q=u.e
p=u.f
o=u.r
n=u.w
o=B.epo(t,s,r,w,u.x,q,p,n,o)
w=o}m.n(0,v,w)}x=m.$ti.i("bp<2>")
m=A.I(new A.bp(m,x),x.i("N.E"))
C.c.bi(m,new B.dbe())
return m},
gbs4(){var x,w,v,u=this,t=B.b6b(C.b.p(u.gaA5())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.c_(u.d,new B.dbc(u,t))
w=A.I(x,x.$ti.i("N.E"))
if(u.w==="em-alta"&&t.length===0){C.c.bi(w,new B.dbd(u))
v=A.bQ(w,0,A.cu(200,"count",y.S),A.a5(w).c).by(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
axv(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.n(0,u,(t==null?0:t)+1);++x.CW
A.bi().b1(new B.daO(x),y.E)
v=$.b3().b
v===$&&A.e()
u=y.z
v.fW("increment_dicionario_click",A.a7(["p_palavra",d.b],y.N,u),u).cO(new B.daP(),new B.daQ(),y.c)
u=x.c
u.toString
A.dL(C.x,w,new B.daR(x,d),w,u,!0,!0,!0,C.pU,w,w,!1,!1,y.H)},
A(a0){var x,w,v,u,t,s,r=this,q=null,p="PlayfairDisplay",o=A.ad(a0,C.Y,y.w).w.a.a>=1024,n=o?32:20,m=r.gbs4(),l=r.at,k=A.Dk(a0),j=A.ba(q,A.w(q,q,C.h,q,q,new A.u(q,q,A.ai(C.f.j(0.1),34),q,q,q,C.ac),q,256,q,q,q,q,q,256),q,q,q,-64,-64,q),i=A.ba(q,A.an(C.dj,C.f.j(0.07),q,q,q,80),q,q,q,32,28,q),h=A.b5(q,!0,q,new A.dN(new B.dbk(a0),"Voltar",q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Voltar",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,q),g=A.d("Dicion\xe1rio Jur\xeddico",q,1,q,q,q,A.ae(q,q,C.f,q,q,q,q,q,p,q,q,o?34:26,C.bF,q,C.q,q,1.05,!0,q,q,q,q,q,q,q,q),q,q,q),f=A.w(q,q,C.h,q,q,new A.u(C.f.j(0.7),q,q,A.r(999),q,q,C.l),q,36,q,q,q,q,q,2),e=J.bT(r.d)?""+J.al(r.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",d=y.p
k=A.w(q,new A.aL(C.Q,q,C.X,C.u,A.a([j,i,D.dAt,O.w0,new A.B(new A.P(n,20,n,36),A.x(A.a([h,C.bJ,D.bxn,C.M,new A.cT(C.b1,C.a2,C.h,g,q),C.z,A.G(A.a([f,C.ag,A.a1(A.d(e,q,2,C.y,q,q,A.ae(q,q,C.f.j(0.85),q,q,q,q,q,p,q,q,14,C.bF,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q,q),1)],d),C.i,q,C.d,C.e,0,q)],d),C.n,q,C.d,C.e,0,C.j),q)],d),q),C.a1,q,q,D.aKX,q,k,q,q,q,q,q,q)
j=o?A.G(A.a([D.bbc,new A.aa(560,q,r.aAk(),q)],d),C.i,q,C.d,C.e,0,q):A.x(A.a([D.aBC,C.J,r.aAk()],d),C.n,q,C.d,C.e,0,C.j)
j=A.w(q,j,C.h,C.D,q,q,q,q,q,C.W,new A.P(n,20,n,20),q,q,q)
i=A.a([],d)
for(x=0;x<18;++x){w=D.rr[x]
h=w.a
g=r.w===h?C.bh:C.D
f=new A.ao(999,999)
v=new A.av(C.f.j(0.1),1,C.B,-1)
e=l.h(0,h)
if(e==null)e=0
h=r.w===h?C.f:C.a6
i.push(new A.B(A0.iM,A.ce(q,A.w(q,A.d(w.b+" "+e,q,q,q,q,q,new A.v(!0,h,q,q,q,q,12.5,C.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new A.u(g,q,new A.bs(v,v,v,v),new A.aC(f,f,f,f),q,q,C.l),q,q,q,q,F.yj,q,q,q),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.dbl(r,w),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q))}i=A.dp(A.G(i,C.i,q,C.d,C.e,0,q),q,C.E,D.fnq,q,C.er,q,!1,C.a9)
h=A.a([],y.h)
for(g=y.S,f=A.bQ(D.rr,0,A.cu(10,"count",g),y.W),e=f.$ti,f=new A.b8(f,f.gD(0),e.i("b8<at.E>")),e=e.i("at.E");f.t();){w=f.d
if(w==null)w=e.a(w)
u=w.b
t=l.h(0,w.a)
h.push(new H.a0U(u,C.bh,1+C.k.K((t==null?0:t)/500,0,1)))}g=A.ar(g)
s=0
for(;;){if(!(s<10))break
if(D.rr[s].a===r.w)g.E(0,s);++s}h=H.eih(240,new B.dbm(r),34,g,h)
if(r.e&&J.bA(r.d))g="Carregando termos em lotes... "+r.cx+" de 5000"
else{g=m.length
f=g===1?"termo":"termos"
f=""+g+" "+f
g=f}g=A.a([new E.dd(k,q),new E.dd(j,q),new E.dd(new A.B(new A.P(n,24,0,0),A.x(A.a([i,C.J,h,C.J,A.d(g,q,q,q,q,q,A.ae(q,q,C.f.j(0.45),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),C.z],d),C.n,q,C.d,C.e,0,C.j),q),q)],d)
if(r.e&&J.bA(r.d))g.push(new A.hF(new A.P(n,0,n,110),new A.pt(new A.nS(new B.dbn(),4,!0,!0,!0,0,A.uk(),q),q),q))
else if(r.f&&J.bA(r.d))g.push(new E.dd(X.ek8(r.gbs3()),q))
else{k=m.length
if(k===0){k=A.r(28)
j=A.ai(C.f.j(0.1),1)
i=J.bA(r.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
g.push(new A.hF(new A.P(n,0,n,110),new E.dd(A.w(q,A.x(A.a([D.btf,C.z,A.d(i,q,q,q,q,q,A.ae(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,14,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),C.I,q,q)],d),C.i,q,C.d,C.e,0,C.j),C.h,q,q,new A.u(C.x,q,j,k,q,q,C.l),q,q,q,q,L.yr,q,q,1/0),q),q))}else{j=r.x
i=k>j
if(i)k=j
j=i?1:0
g.push(new A.hF(new A.P(n,0,n,110),new A.pt(new A.nS(new B.dbo(r,m),k+j,!1,!0,!0,0,A.uk(),q),q),q))}}return A.w(q,E.n0(q,q,q,q,C.qe,g),C.h,C.L,q,q,q,q,q,q,q,q,q,q)},
aAk(){var x=this,w=null,v=A.r(999),u=A.ai(C.f.j(0.15),1),t=A.w(w,K.vc,C.h,w,w,D.aL3,w,40,w,D.b68,w,w,w,40),s=x.gPN(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.a1(A.d2(w,C.t,!1,w,!0,C.u,w,A.d4(),s,w,w,w,w,w,2,A.er(w,C.jU,w,C.e4,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ae(w,w,C.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new B.dba(x),w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,C.l4,!0,C.ah,w,C.b0,w,w,w,w),1)],q)
if(x.gaA5().length!==0)r.push(A.bd(w,w,w,w,D.bBd,w,w,new B.dbb(x),w,w,w,"Limpar busca",w))
v=A.a([A.a1(A.w(w,A.G(r,C.i,w,C.d,C.e,0,w),C.h,w,w,new A.u(C.D,w,u,v,w,w,C.l),w,54,w,w,w,w,w,w),1)],q)
if(x.as)C.c.v(v,A.a([C.N,D.ddj],q))
v.push(C.N)
u=x.as
t=u?C.d0:C.bh
v.push(A.ce(w,A.w(w,A.an(u?M.a3p:A2.pj,C.f,w,w,w,22),C.h,w,w,new A.u(t,w,w,w,w,w,C.ac),w,54,w,w,w,w,w,54),C.E,!1,D.fjO,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbgZ(),w,w,w,w,w,w,w,w,w,w,w,!1,C.at))
return A.G(v,C.i,w,C.d,C.e,0,w)}}
B.N9.prototype={
A(d){var x=null,w=C.bh.j(0.14),v=A.r(999),u=A.ai(C.bh.j(0.28),1)
return A.w(x,A.d(this.c,x,x,x,x,x,D.aww,x,x,x),C.h,x,x,new A.u(w,x,u,v,x,x,C.l),x,x,x,x,C.nL,x,x,x)}}
B.b2l.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.ae(x,x,C.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.aP,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ae(x,x,C.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.n,x,C.d,C.e,0,C.j)}}
B.a2M.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=J.c_(k.d,new B.coK(k))
i=A.kb(i,6,i.$ti.i("N.E"))
x=A.I(i,A.M(i).i("N.E"))
i=A.ad(d,C.Y,y.w).w
w=k.c
v=w.b
u=y.p
t=A.w(j,A.G(A.a([A.a1(A.x(A.a([D.emk,C.ai,A.d(v,j,j,j,j,j,D.e2A,j,j,j)],u),C.n,j,C.d,C.e,0,C.j),1),A.bd(j,j,j,j,D.bzB,j,j,new B.coL(k,d),j,j,j,"Copiar termo",j),A.bd(j,j,j,j,W.ev,j,j,new B.coM(d),j,j,j,"Fechar",j)],u),C.i,j,C.d,C.e,0,j),C.h,j,j,D.aKd,j,j,j,j,D.b8Z,j,j,1/0)
s=A.a([new B.N9(B.e4H(w.e),j)],u)
if(w.f)s.push(D.aBz)
r=w.x.length!==0
if(r)s.push(D.fwo)
s=A.a([A.cG(C.aG,s,C.aW,j,6,6)],u)
q=w.r
if(q.length!==0)C.c.v(s,A.a([C.a8,A.d("Tradu\xe7\xe3o: "+q,j,j,j,j,j,A.ae(j,j,C.f.j(0.82),j,j,j,j,j,j,j,j,15,C.bF,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],u))
s.push(C.J)
if(r)s.push(new B.aVs(w,j))
else s.push(D.elG)
s.push(C.bo)
s.push(D.eow)
s.push(C.Z)
s.push(A.d(w.c,j,j,j,j,j,A.ae(j,j,C.f.j(0.9),j,j,j,j,j,j,j,j,16,j,j,j,j,1.65,!0,j,j,j,j,j,j,j,j),j,j,j))
w=w.d
if(w.length!==0){r=C.bh.j(0.1)
q=A.r(18)
p=A.ai(C.bh.j(0.25),1)
o=A.a([],y.B)
if(C.b.cc(w.toLowerCase(),v.toLowerCase())>=0)o.push(new B.aE1(C.b.cc(w.toLowerCase(),v.toLowerCase()),C.b.cc(w.toLowerCase(),v.toLowerCase())+v.length,C.cO))
C.c.v(s,A.a([C.iz,D.ep1,C.Z,A.w(j,new B.aKP(w,o,A.ae(j,j,C.f.j(0.88),j,j,j,j,j,j,j,j,15,j,j,j,j,1.6,!0,j,j,j,j,j,j,j,j),j),C.h,j,j,new A.u(r,j,p,q,j,j,C.l),j,j,j,j,C.e5,j,j,j)],u))}if(x.length!==0){w=A.a([],u)
for(v=x.length,n=0;n<x.length;x.length===v||(0,A.L)(x),++n){m=x[n]
r=new A.ao(999,999)
l=new A.av(C.f.j(0.1),1,C.B,-1)
w.push(A.ce(j,A.w(j,A.d(m.b,j,j,j,j,j,C.iB,j,j,j),C.h,j,j,new A.u(C.D,j,new A.bs(l,l,l,l),new A.aC(r,r,r,r),j,j,C.l),j,j,j,j,F.yj,j,j,j),C.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.coN(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,C.at))}C.c.v(s,A.a([C.iz,D.esd,C.z,A.cG(C.aG,w,C.aW,j,8,8)],u))}return new B.b_f(new A.aa(j,i.a.b*0.88,A.x(A.a([t,A.a1(A.by(!0,j,s,j,j,D.b9_,j,j,C.C,!1),1)],u),C.i,j,C.d,C.e,0,C.j),j),j)}}
B.b_f.prototype={
A(d){return Q.bAz(this.c,null)}}
B.aVs.prototype={
A(d){var x=$.cH()
return new A.qe(new B.cxP(this,x,A.ad(d,C.al,y.w).w.ax),null,x,null)}}
B.aE1.prototype={}
B.aKP.prototype={
A(d){var x,w,v,u,t=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
t.push(new B.GA(u.a,u.b,u.c))}return new B.aat(this.c,t,null,null,this.r,D.aX7,0.55,900,null)}}
B.GA.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.GA&&e.a===this.a&&e.b===this.b&&e.c.u(0,this.c)},
gG(d){return A.aU(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
B.aat.prototype={
J(){return new B.alg(new A.dy(0,$.az()),C.a_,A.ar(y.C),null,1,!1)}}
B.alg.prototype={
gCH(){var x,w,v,u,t=this,s=t.f
if(s===$){x=A.J(y.D,y.i)
for(w=t.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u)x.n(0,w[u],1/0)
t.f!==$&&A.aX()
t.f=x
s=x}return s},
a2(){var x,w=this
w.a7()
x=w.mO(w.gbCW())
w.d!==$&&A.bR()
w.d=x},
aI(d){var x,w,v,u,t,s=this
s.aS(d)
if(d.c!==s.a.c)s.gCH().a9(0)
x=s.c
x.toString
x=A.bN(x,C.al)
x=x==null?null:x.ax
w=x===!0
for(x=s.a.d,v=x.length,u=0;u<x.length;x.length===v||(0,A.L)(x),++u){t=x[u]
s.gCH().bj(0,t,new B.crr(w))}if(w){x=s.gCH()
x.cS(x,new B.crs(s))}if(!w){x=s.d
x===$&&A.e()
x=x.a==null}else x=!1
if(x){s.y=C.a_
x=s.d
x===$&&A.e()
x.fL(0)}},
bCX(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=C.k.K((d.a-m.y.a)/1e6,0,0.05)
m.y=d
x=m.gCH()
w=A.I(new A.bn(x,A.M(x).i("bn<1>")),y.D)
v=w.length
u=!1
t=0
for(;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
r=m.bFC(0,s)
q=x.h(0,s)
q.toString
p=Math.min(q,r)
o=!0
if(C.c.k(m.a.d,s)){q=x.h(0,s)
q.toString
if(q>=r)continue
x.n(0,s,p+l*m.a.y)
u=o}else{n=p-l*m.a.y*1.8
if(n<=0)x.H(0,s)
else{x.n(0,s,n)
u=o}}}x=m.e
x.sB(0,x.a+1)
if(!u){x=m.d
x===$&&A.e()
x.aR(0)}},
ajD(d){var x,w,v,u,t,s,r,q,p,o,n=this.r
if(n==null)return C.G9
x=A.a([],y.T)
for(w=n.xw(A.hG(C.au,C.m.K(d.a,0,this.a.c.length),C.m.K(d.b,0,this.a.c.length),!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
s=t.a
r=t.b
q=t.c
p=t.d
o=new A.ac(s,r,q,p)
if(q-s<0.5)continue
if(x.length!==0){s=C.c.gam(x)
q=s.b
r=Math.abs(q+(s.d-q)/2-(r+(p-r)/2))<2
s=r}else s=!1
if(s)C.c.sam(x,C.c.gam(x).jI(o))
else x.push(o)}return x},
bFC(d,e){return C.c.c4(this.ajD(e),0,new B.crg())},
aGB(d){var x=this.r,w=x.fK(d)
return x.b.a.c.kn(w)},
aOf(d){var x,w,v,u,t,s,r=this,q=r.w
if(q==null)return
x=r.aGB(d)
w=r.r.b.a.c.kn(new A.cB(q,C.au))
v=Math.min(w.a,x.a)
u=Math.max(w.b,x.b)
t=r.a
for(;;){if(!(u>v&&C.b.p(t.c[u-1]).length===0))break;--u}for(;;){if(!(v<u&&C.b.p(t.c[v]).length===0))break;++v}s=new B.GA(v,u,t.w)
if(!s.u(0,r.x))r.l(new B.crk(r,s))},
aGA(){var x,w=this,v=w.x
w.w=null
if(v==null)return
w.l(new B.cri(w))
if(v.b<=v.a)return
w.gCH().n(0,v,1/0)
x=w.a.e
if(x!=null)x.$1(v)
if(!C.c.k(w.a.d,v))$.aM.p1$.push(new B.crj(w,v))},
bVD(d){var x,w,v
for(x=this.a.d,w=A.a5(x).i("e0<1>"),x=new A.e0(x,w),x=new A.b8(x,x.gD(0),w.i("b8<at.E>")),w=w.i("at.E");x.t();){v=x.d
if(v==null)v=w.a(v)
if(C.c.aO(this.ajD(v),new B.crl(d))){x=this.a.f
if(x!=null)x.$1(v)
return}}},
m(){var x=this,w=x.d
w===$&&A.e()
w.m()
w=x.e
w.a4$=$.az()
w.X$=0
w=x.r
if(w!=null)w.m()
x.ba_()},
A(d){var x,w,v,u,t,s,r=this,q=null,p=d.a0(y.U)
if(p==null)p=C.hU
x=p.w.c2(r.a.r)
p=A.a([],y.s)
for(w=r.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
s=r.a.c
p.push(C.b.Z(s,C.m.K(t.a,0,s.length),C.m.K(t.b,0,r.a.c.length)))}w=r.a.c
p=p.length===0?q:"Highlighted: "+C.c.a5(p,"; ")
return A.b5(q,q,q,A.db(new B.crq(r,x)),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,p)}}
B.aUp.prototype={
ah(d,e){var x,w,v=this
for(x=v.b.gCH(),x=new A.bu(x,A.M(x).i("bu<1,2>")).gT(0);x.t();){w=x.d
v.aOh(d,w.a,w.b)}x=v.d
if(x!=null)v.aOh(d,x,1/0)
v.c.ah(d,C.G)},
aOh(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=$.as(),e=A.aD()
e.r=a0.c.j(this.e).gB(0)
for(x=A.h6(this.b.ajD(a0),0,y.A),w=J.af(x.a),x=x.b,v=new A.fR(w,x),u=y.v,f=f.r,t=a1;v.t();t=o){s=v.c
s=s>=0?new A.W(x+s,w.gC(w)):A.ay(A.d7())
r=s.b
if(t<=0)return
q=r.a
p=r.c-q
o=t-p
n=r.d
m=r.b
l=(n-m)*0.12
k=q-2.5
m+=l
p=q+Math.min(p,t)+2.5
n-=l*0.55
j=(n-m)*0.13
i=(s.a&1)===0?0.8:-0.8
s=A.a([],u)
q=new A.bj(f,C.a7,null,null,s)
s.push(new A.c6(k+j,m+i))
q.bE()
h=k+(p-k)/2
m=new A.ee(h,m-i,p+j,m)
s.push(m)
g=q.f
if(g!=null)m.bw(g)
q.bE()
p=new A.aY(p-j,n+i*0.5)
s.push(p)
m=q.f
if(m!=null)p.bw(m)
q.bE()
p=new A.ee(h,n+i,k-j,n)
s.push(p)
n=q.f
if(n!=null)p.bw(n)
q.bE()
p=new A.dk()
s.push(p)
s=q.f
if(s!=null)p.bw(s)
q.bE()
d.b0(q,e)}},
bl(d){return!0}}
B.asX.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=Y.fo(x)
x=t.c
x.toString
w=Z.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["C(ku)","a3<~>()","~()","p(ku,ku)","S<c,@>(ku)","~(mR)","a2M(A)","~(ku)","~(aP)","C(GA,O)","ku(S<c,@>)","K<ku>(c)","K<ku>(K<@>)","c(K<ku>)"])
B.e4I.prototype={
$1(d){return d.a===this.a},
$S:239}
B.e4J.prototype={
$0(){return new A.W(this.a,"Direito")},
$S:1488}
B.dQV.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dQU.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dQp.prototype={
$1(d){return d.aJ()},
$S:z+4}
B.db2.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.daY(x,d))},
$S:2}
B.daY.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gPN().sd9(0,x)},
$S:0}
B.db1.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.daZ(x,d))},
$S:2}
B.daZ.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gPN().sd9(0,x)},
$S:0}
B.db0.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new B.db_(w))
w.c.a0(y.q).f.aQ(A.cZ(x,x,x,x,x,C.u,x,A.d(d,x,x,x,x,x,x,x,x,x),x,C.ab,x,x,x,x,x,x,x,x,x,x))},
$S:2}
B.db_.prototype={
$0(){return this.a.as=!1},
$S:0}
B.db3.prototype={
$0(){var x=this.a
return x.as=x.gah9().b},
$S:0}
B.db4.prototype={
$0(){return this.a.as=!1},
$S:0}
B.dbp.prototype={
$1(d){return this.a.aj9()},
$S:4}
B.daT.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||C.m.a3(d,1000)===0)x.l(new B.daS(x,d))},
$S:154}
B.daS.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.daU.prototype={
$0(){var x=this.b,w=this.a
x.aCB(w.a)
x.cx=J.al(w.a)
x.f=x.e=!1},
$S:0}
B.daV.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bA(x.d)},
$S:0}
B.daW.prototype={
$0(){return this.a.e=!1},
$S:0}
B.daX.prototype={
$0(){return this.b.qs(this.a.a)},
$S:3}
B.db5.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
B.db6.prototype={
$0(){var x=this.a
x.aCB(this.b)
x.e=!1},
$S:0}
B.db7.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
B.dbe.prototype={
$2(d,e){return C.b.ad(d.y,e.y)},
$S:z+3}
B.dbc.prototype={
$1(d){var x
if(!B.f1p(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return C.b.k(d.Q,x)},
$S:z+0}
B.dbd.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=C.m.ad((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:C.b.ad(d.y,e.y)},
$S:z+3}
B.daO.prototype={
$1(d){return d.aN("String","dicionario_juridico_cliques_v1",C.R.bn(this.a.y,null))},
$S:258}
B.daP.prototype={
$1(d){},
$S:13}
B.daQ.prototype={
$1(d){},
$S:13}
B.daR.prototype={
$1(d){var x=this.a
return new B.a2M(this.b,x.d,new B.daN(x),null)},
$S:z+6}
B.daN.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ag(w,!1).aK(null)
x.axv(d)},
$S:z+7}
B.dbk.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dbl.prototype={
$0(){var x=this.a
return x.l(new B.dbj(x,this.b))},
$S:0}
B.dbj.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
B.dbm.prototype={
$1(d){var x=this.a
return x.l(new B.dbi(x,d))},
$S:27}
B.dbi.prototype={
$0(){var x=this.a
x.w=D.rr[this.b].a
x.x=24},
$S:0}
B.dbn.prototype={
$2(d,e){var x=null
return A.w(x,x,C.h,x,x,new A.u(C.f.j(0.06),x,x,A.r(20),x,x,C.l),x,86,x,C.bi,x,x,x,x)},
$S:120}
B.dbo.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(T.N0,A.f2(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new B.dbg(p),q),q)
x=this.b[e]
o=A.r(20)
w=A.ai(C.f.j(0.08),1)
v=y.p
u=A.a([A.a1(A.d(x.b,q,q,q,q,q,V.dZ,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=C.bh.j(0.18)
r=A.r(999)
u.push(A.w(q,A.d(t.toUpperCase(),q,q,q,q,q,D.aww,q,q,q),C.h,q,q,new A.u(s,q,q,r,q,q,C.l),q,q,q,q,C.hx,q,q,q))}u=A.G(u,C.i,q,C.d,C.e,0,q)
t=A.d(x.c,q,2,C.y,q,q,A.ae(q,q,C.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new B.N9(B.e4H(x.e),q)],v)
if(x.f)s.push(D.aBz)
if(x.x.length!==0)s.push(D.fwn)
return new A.da(A.ce(q,A.w(q,A.x(A.a([u,C.ai,t,C.Z,A.cG(C.aG,s,C.aW,q,6,6)],v),C.n,q,C.d,C.e,0,C.j),C.h,q,q,new A.u(C.x,q,w,o,q,q,C.l),q,q,q,C.bi,C.e5,q,q,1/0),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.dbh(p,x),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q)},
$S:317}
B.dbg.prototype={
$0(){var x=this.a
return x.l(new B.dbf(x))},
$S:0}
B.dbf.prototype={
$0(){return this.a.x+=24},
$S:0}
B.dbh.prototype={
$0(){return this.a.axv(this.b)},
$S:0}
B.dba.prototype={
$1(d){var x=this.a
return x.l(new B.db9(x,d))},
$S:2}
B.db9.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
B.dbb.prototype={
$0(){var x=this.a
return x.l(new B.db8(x))},
$S:0}
B.db8.prototype={
$0(){var x=this.a
x.r=""
x.gPN().cn(0,C.bO)},
$S:0}
B.coK.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
B.coL.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.oi(new A.mY(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dYK)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.coM.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.coN.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cxP.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.geZ()
t=t==null?v:t.a
x=this.a
w=this.c?C.a_:C.eI
u=t==="dicionario:"+x.c.z?D.ddG:new A.aa(1/0,56,S.di(A3.lw,D.fjF,D.esp,new B.cxN(x,u),A.c7(v,v,v,v,v,v,v,C.Ip,v,v,v,v,v,v)),D.fo_)
return new A.fc(u,w,v,C.aw,C.hu,new B.cxO(),A.hV(),v)},
$S:623}
B.cxO.prototype={
$2(d,e){var x=y.Y
return new A.dI(e,!1,A.lz(C.v,d,null,new A.aZ(e,new A.aN(0.96,1,x),x.i("aZ<br.T>"))),null)},
$S:71}
B.cxN.prototype={
$0(){var x=null,w=this.a.c
return this.b.kH(A.a([A4.p4(x,x,x,C.bh,A5.fg,x,x,!1,x,x,A6.lu,"dicionario:"+w.z,!1,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+B.e4H(w.e),C.em,w.b,C.el,x,w.x)],y.u))},
$S:0}
B.crr.prototype={
$0(){return this.a?1/0:0},
$S:157}
B.crs.prototype={
$2(d,e){return!C.c.k(this.a.a.d,d)},
$S:z+9}
B.crg.prototype={
$2(d,e){return d+(e.c-e.a)},
$S:1490}
B.crk.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cri.prototype={
$0(){return this.a.x=null},
$S:0}
B.crj.prototype={
$1(d){var x=this.a
if(x.c!=null&&!C.c.k(x.a.d,this.b))x.l(new B.crh(x,this.b))},
$S:4}
B.crh.prototype={
$0(){return this.a.gCH().H(0,this.b)},
$S:0}
B.crl.prototype={
$1(d){return d.d8(3).k(0,this.a)},
$S:235}
B.crq.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.r
if(r!=null)r.m()
r=A.bE(t,t,t,t,t,t,t,t,t,this.b,s.a.c)
x=d.a0(y.I).w
w=A.bN(d,C.br)
w=w==null?t:w.gbX()
v=A.lc(t,C.c4,t,t,t,r,C.ah,x,t,w==null?C.aM:w,C.bD)
v.Fn(e.b)
s.r=v
r=s.a
x=r.f==null?t:new B.crm(s)
r=r.e==null?t:new B.crn(s)
w=v.b
u=w.c
w=w.a.c
w=w.gbf(w)
return A.ce(C.bs,A.cD(t,t,t,new B.aUp(s,v,s.x,s.a.x,s.e),new A.am(u,w)),C.E,!0,t,t,t,t,t,t,t,t,t,s.gbCV(),new B.cro(s),new B.crp(s),r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,x,t,t,t,t,t,t,t,t,!1,C.at)},
$S:217}
B.crm.prototype={
$1(d){return this.a.bVD(d.b)},
$S:62}
B.crn.prototype={
$1(d){var x=this.a,w=d.b
x.w=x.aGB(w).a
x.aOf(w)
return null},
$S:238}
B.crp.prototype={
$1(d){return this.a.aOf(d.b)},
$S:324}
B.cro.prototype={
$1(d){return this.a.aGA()},
$S:322};(function aliases(){var x=B.asX.prototype
x.ba_=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"ewK","eSQ",10)
x(B,"ewL","eZP",11)
x(B,"f6I","eZO",12)
x(B,"f6H","eZl",13)
var u
w(u=B.apY.prototype,"gbgZ","a_a",1)
v(u,"gafi","bhx",5)
w(u,"gbDq","aj9",2)
w(u,"gbs3","yp",1)
v(u=B.alg.prototype,"gbCW","bCX",8)
w(u,"gbCV","aGA",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.ku,B.aE1,B.GA])
w(A.bD,[B.e4I,B.dQV,B.dQU,B.dQp,B.db2,B.db1,B.db0,B.dbp,B.db5,B.dbc,B.daO,B.daP,B.daQ,B.daR,B.daN,B.dbm,B.dba,B.coK,B.crj,B.crl,B.crm,B.crn,B.crp,B.cro])
w(A.c3,[B.e4J,B.daY,B.daZ,B.db_,B.db3,B.db4,B.daS,B.daU,B.daV,B.daW,B.daX,B.db6,B.db7,B.dbk,B.dbl,B.dbj,B.dbi,B.dbg,B.dbf,B.dbh,B.db9,B.dbb,B.db8,B.coL,B.coM,B.coN,B.cxN,B.crr,B.crk,B.cri,B.crh])
w(A.R,[B.zy,B.aat])
w(A.Z,[B.apY,B.asX])
w(A.cn,[B.daT,B.dbe,B.dbd,B.dbn,B.dbo,B.cxP,B.cxO,B.crs,B.crg,B.crq])
w(A.U,[B.N9,B.b2l,B.a2M,B.b_f,B.aVs,B.aKP])
v(B.alg,B.asX)
v(B.aUp,A.bx)
x(B.asX,A_.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"a2M":{"U":[],"h":[]},"zy":{"R":[],"h":[]},"apY":{"Z":["zy"]},"N9":{"U":[],"h":[]},"b2l":{"U":[],"h":[]},"b_f":{"U":[],"h":[]},"aVs":{"U":[],"h":[]},"aKP":{"U":[],"h":[]},"aat":{"R":[],"h":[]},"alg":{"Z":["aat"]},"aUp":{"bx":[],"aQ":[]}}'))
var y=(function rtii(){var x=A.D
return{U:x("ml"),I:x("k6"),t:x("N<ku>"),u:x("o<j6>"),B:x("o<aE1>"),v:x("o<dJ>"),T:x("o<ac>"),s:x("o<c>"),h:x("o<a0U>"),P:x("o<ku>"),x:x("o<GA>"),p:x("o<h>"),y:x("K<ku>"),j:x("K<@>"),a:x("S<c,@>"),w:x("de"),c:x("bv"),W:x("+(c,c)"),A:x("ac"),N:x("c"),b:x("ku"),D:x("GA"),Y:x("aN<O>"),O:x("z<c>"),q:x("fE"),C:x("hH"),E:x("C"),i:x("O"),z:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aWf=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,C.p)
D.a9Y=x([C.oU,C.bh,D.aWf],A.D("o<F>"))
D.c3M=new A.b1(C.a2,C.aE,C.P,D.a9Y,null,null)
D.aKd=new A.u(null,null,null,C.jV,null,D.c3M,C.l)
D.c4N=new A.b1(C.aN,C.b5,C.P,D.a9Y,C.dM,null)
D.aKX=new A.u(null,null,null,C.fp,null,D.c4N,C.l)
D.aL3=new A.u(C.bh,null,null,null,null,null,C.ac)
D.aX7=new A.F(1,1,0.8470588235294118,0.30196078431372547,C.p)
D.b68=new A.P(10,0,0,0)
D.b8Z=new A.P(24,22,24,22)
D.b9_=new A.P(24,22,24,40)
D.aBC=new B.b2l(null)
D.bbc=new A.aR(1,C.O,D.aBC,null)
D.btf=new A.a9(C.aV,44,C.cO,null,null,null)
D.bxn=new A.a9(C.aV,30,G.Cy,null,null,null)
D.bzB=new A.a9(U.a3g,null,C.f,null,null,null)
D.bBd=new A.a9(C.cQ,18,C.bb,null,null,null)
D.dGr=new A.W("em-alta","Em alta")
D.dGV=new A.W("latim","Latim")
D.dFU=new A.W("constitucional","Constitucional")
D.dFS=new A.W("civil","Civil")
D.dHt=new A.W("penal","Penal")
D.dFq=new A.W("processual-civil","Processual Civil")
D.dDf=new A.W("processual-penal","Processual Penal")
D.dI3=new A.W("trabalhista","Trabalhista")
D.dH3=new A.W("tributario","Tribut\xe1rio")
D.dFt=new A.W("administrativo","Administrativo")
D.dGd=new A.W("empresarial","Empresarial")
D.dFV=new A.W("consumidor","Consumidor")
D.dFu=new A.W("ambiental","Ambiental")
D.dEj=new A.W("previdenciario","Previdenci\xe1rio")
D.dGc=new A.W("eleitoral","Eleitoral")
D.dGD=new A.W("internacional","Internacional")
D.dG2=new A.W("digital","Digital")
D.rr=x([D.dGr,P.SQ,D.dGV,D.dFU,D.dFS,D.dHt,D.dFq,D.dDf,D.dI3,D.dH3,D.dFt,D.dGd,D.dFV,D.dFu,D.dEj,D.dGc,D.dGD,D.dG2],A.D("o<+(c,c)>"))
D.crX=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],y.s)
D.cBm=x([],y.P)
D.ddj=new A1.EK(C.cq,"Ouvindo no Dicion\xe1rio",null)
D.fh9=new A.z("dicionario-player-termo",y.O)
D.ddG=new A.abW(null,null,null,null,!0,0,D.fh9)
D.aNk=new A.pW(!1,!1,C.bh,!0,90,!0,!0,null)
D.dAt=new A.dA(0,0,0,0,null,null,D.aNk,null)
D.deN={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dTp=new A.c1(D.deN,15,A.D("c1<c>"))
D.ekA=new A.H("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dYK=new A.ey(D.ekA,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.aww=new A.v(!0,C.cO,null,null,null,null,11,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2A=new A.v(!0,C.f,null,"PlayfairDisplay",null,null,30,C.ak,C.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elG=new A.H("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,R.mY,null,null,null,null,null,null,null,null)
D.e2N=new A.v(!0,G.Cy,null,null,null,null,10,C.V,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emk=new A.H("DICION\xc1RIO JUR\xcdDICO",null,D.e2N,null,null,null,null,null,null,null,null)
D.UY=new A.v(!0,C.cO,null,null,null,null,13,C.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eow=new A.H("Defini\xe7\xe3o",null,D.UY,null,null,null,null,null,null,null,null)
D.ep1=new A.H("Exemplo pr\xe1tico",null,D.UY,null,null,null,null,null,null,null,null)
D.esd=new A.H("Termos relacionados",null,D.UY,null,null,null,null,null,null,null,null)
D.esp=new A.H("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fjF=new A.z("dicionario-ouvir-termo",y.O)
D.fjO=new A.z("dicionario-busca-voz",y.O)
D.fnq=new A.z("dicionario-alternancia-infinita",y.O)
D.fo_=new A.z("dicionario-botao-ouvir",y.O)
D.aBz=new B.N9("Latim",null)
D.fwn=new B.N9("Com narra\xe7\xe3o",null)
D.fwo=new B.N9("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.esI=null
$.ecm=null})()};
(a=>{a["WXqhzEmJZV8B0O+Gop4oGOCrjI0="]=a.current})($__dart_deferred_initializers__);