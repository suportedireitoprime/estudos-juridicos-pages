((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,L,M,N,O,P,F,B={
eox(d,e,f,g,h,i,j,k,l){var x=B.b68(e),w=B.b68(e),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a4(w,v,"-")
v=A.V("^-+|-+$",!0,!1,!1,!1)
return new B.kt(d,e,f,g,i,j,l,k,h,x,A.a4(w,v,""),B.b68(e+" "+f+" "+g+" "+l+" "+B.e3Q(i)))},
eRR(d){var x,w,v,u,t,s,r,q,p=null,o=J.Q(d),n=o.h(d,"palavra"),m=n==null?p:J.a_(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a_(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a_(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fV(v)
if(!n.u(v,!0))u=(v==null?p:n.q(v).toLowerCase())==="true"||C.b.R(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a_(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a_(t)
if(t==null)t=""
s=D.dRp.k(0,w)?w:B.eYb(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a_(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a_(q)
q=A.ba(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return B.eox(n,m,x,t,A.lk(o==null?p:J.a_(o)),s,u,q,r)},
b68(d){var x,w=A.V("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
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
e3Q(d){return C.c.eW(D.rv,new B.e3R(d),new B.e3S(d)).b},
eYb(d){var x=B.b68(d)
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
f0o(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eYQ(d){var x=J.dA(y.j.a(C.R.bw(0,d,null)),y.a)
x=new A.ab(x,B.evN(),A.N(x).i("ab<b7.E,kt>")).bI(0,new B.dQ5())
x=A.I(x,x.$ti.i("M.E"))
return x},
eYP(d){var x=J.dA(d,y.a)
x=new A.ab(x,B.evN(),A.N(x).i("ab<b7.E,kt>")).bI(0,new B.dQ4())
x=A.I(x,x.$ti.i("M.E"))
return x},
eYm(d){var x=J.bI(d,new B.dPA(),y.a)
x=A.I(x,x.$ti.i("at.E"))
return C.R.bo(x,null)},
f4l(d){var x,w=$.erO
if(w!=null){x=w.length
d.$2(x,x)
return A.dl(w,y.y)}x=$.ebv
return x==null?$.ebv=B.auw(d):x},
auw(d){return B.eY8(d)},
eY8(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$auw=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.oP().uA(D.crR[q]),$async$auw)
case 10:p=f
i=J
h=s
x=11
return A.b(A.avj(B.evO(),p,null,n,m),$async$auw)
case 11:i.e0(h,f)
d.$2(J.am(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.hh(C.a_,null,l),$async$auw)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fM(s,y.b)
$.erO=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.ebv=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$auw,w)},
eVF(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.J(v,u)
for(x=0;x<18;++x)t.n(0,D.rv[x].a,0)
return new B.apX(w,A.J(v,u),t)},
kt:function kt(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
e3R:function e3R(d){this.a=d},
e3S:function e3S(d){this.a=d},
dQ5:function dQ5(){},
dQ4:function dQ4(){},
dPA:function dPA(){},
zw:function zw(d,e){this.c=d
this.a=e},
apX:function apX(d,e,f){var _=this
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
da7:function da7(d){this.a=d},
da2:function da2(d,e){this.a=d
this.b=e},
da6:function da6(d){this.a=d},
da3:function da3(d,e){this.a=d
this.b=e},
da5:function da5(d){this.a=d},
da4:function da4(d){this.a=d},
da8:function da8(d){this.a=d},
da9:function da9(d){this.a=d},
dau:function dau(d){this.a=d},
d9Y:function d9Y(d){this.a=d},
d9X:function d9X(d,e){this.a=d
this.b=e},
d9Z:function d9Z(d,e){this.a=d
this.b=e},
da_:function da_(d){this.a=d},
da0:function da0(d){this.a=d},
da1:function da1(d,e){this.a=d
this.b=e},
daa:function daa(d){this.a=d},
dab:function dab(d,e){this.a=d
this.b=e},
dac:function dac(d){this.a=d},
daj:function daj(){},
dah:function dah(d,e){this.a=d
this.b=e},
dai:function dai(d){this.a=d},
d9T:function d9T(d){this.a=d},
d9U:function d9U(){},
d9V:function d9V(){},
d9W:function d9W(d,e){this.a=d
this.b=e},
d9S:function d9S(d){this.a=d},
dap:function dap(d){this.a=d},
daq:function daq(d,e){this.a=d
this.b=e},
dao:function dao(d,e){this.a=d
this.b=e},
dar:function dar(d){this.a=d},
dan:function dan(d,e){this.a=d
this.b=e},
das:function das(){},
dat:function dat(d,e){this.a=d
this.b=e},
dal:function dal(d){this.a=d},
dak:function dak(d){this.a=d},
dam:function dam(d,e){this.a=d
this.b=e},
daf:function daf(d){this.a=d},
dae:function dae(d,e){this.a=d
this.b=e},
dag:function dag(d){this.a=d},
dad:function dad(d){this.a=d},
N7:function N7(d,e){this.c=d
this.a=e},
b2j:function b2j(d){this.a=d},
a2M:function a2M(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
co6:function co6(d){this.a=d},
co7:function co7(d,e){this.a=d
this.b=e},
co8:function co8(d){this.a=d},
co9:function co9(d,e){this.a=d
this.b=e},
b_d:function b_d(d,e){this.c=d
this.a=e},
aVr:function aVr(d,e){this.c=d
this.a=e},
cxa:function cxa(d,e,f){this.a=d
this.b=e
this.c=f},
cx9:function cx9(){},
cx8:function cx8(d,e){this.a=d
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
aaw:function aaw(d,e,f,g,h,i,j,k,l){var _=this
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
_.b3$=f
_.b1$=g
_.bS$=h
_.b5$=i
_.c=_.a=null},
cqN:function cqN(d){this.a=d},
cqO:function cqO(d){this.a=d},
cqC:function cqC(){},
cqG:function cqG(d,e){this.a=d
this.b=e},
cqE:function cqE(d){this.a=d},
cqF:function cqF(d,e){this.a=d
this.b=e},
cqD:function cqD(d,e){this.a=d
this.b=e},
cqH:function cqH(d){this.a=d},
cqM:function cqM(d,e){this.a=d
this.b=e},
cqI:function cqI(d){this.a=d},
cqJ:function cqJ(d){this.a=d},
cqL:function cqL(d){this.a=d},
cqK:function cqK(d){this.a=d},
aUo:function aUo(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asX:function asX(){}},D,Q,G,H,R,S,T,U,V,W,X,Y,Z,A_,E,A0,I,A1,A2,A3,A4,A5,A6
J=c[1]
A=c[0]
C=c[2]
K=c[798]
L=c[466]
M=c[1075]
N=c[710]
O=c[492]
P=c[456]
F=c[597]
B=a.updateHolder(c[99],B)
D=c[1078]
Q=c[228]
G=c[1079]
H=c[143]
R=c[712]
S=c[321]
T=c[877]
U=c[1080]
V=c[500]
W=c[447]
X=c[168]
Y=c[320]
Z=c[319]
A_=c[318]
E=c[289]
A0=c[441]
I=c[214]
A1=c[261]
A2=c[675]
A3=c[444]
A4=c[282]
A5=c[460]
A6=c[549]
B.kt.prototype={
aJ(){var x=this
return A.a7(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
B.zw.prototype={
J(){return B.eVF()}}
B.apX.prototype={
gazV(){var x=this.r
return x===$?this.r=this.a.c:x},
gPO(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.cq(new A.en(x,C.dG,C.cv),$.aA())}return w},
gah0(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b8e()
w=new I.Xz(x)
v=this.Q=w}return v},
m(){var x=this,w=x.dx
if(w!=null)w.V(0)
w=x.dy
if(w!=null)w.eE(x.gafd())
x.gah0().i4()
w=x.gPO()
w.a4$=$.aA()
w.X$=0
x.a_()},
a_a(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$a_a=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gah0().wj(new B.da5(s),new B.da6(s),new B.da7(s)),$async$a_a)
case 7:if(s.c!=null)s.l(new B.da8(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a2(o)
if(p instanceof I.T4){r=p
if(s.c==null){x=1
break}s.l(new B.da9(s))
p=s.c.a0(y.q).f
r.toString
p.aR(A.cX(null,null,null,null,null,C.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a_a,w)},
ah(){var x,w,v=this
v.b4()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.qb(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbu(0)===C.bT)$.aO.p1$.push(new B.dau(v))
else{w.cm()
x=w.dY$
x.b=!0
x.a.push(v.gafd())
v.dx=A.cD(N.mc,v.gbD8())}},
bhm(d){if(d===C.bT)this.aj1()},
aj1(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.V(0)
x=w.dy
if(x!=null)x.eE(w.gafd())
w.yv()},
aCp(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.J(y.N,y.S)
for(w=0;w<18;++w)x.n(0,D.rv[w].a,0)
v=J.Q(d)
x.n(0,"todas",v.gD(d))
x.n(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gT(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.n(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.n(0,"latim",(u==null?0:u)+1)}}r.at=x},
yv(){return this.bd8()},
bd8(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$yv=A.i(function(a6,a7){if(a6===1){t.push(a7)
x=u}for(;;)switch(x){case 0:a1={}
a1.a=D.cAK
u=4
x=7
return A.b(A.bi(),$async$yv)
case 7:r=a7
q=A.bh(J.r(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(C.R.bw(0,q,null))
o=A.J(y.N,y.S)
for(g=J.dr(p),g=g.gT(g);g.t();){n=g.gC(g)
f=n.a
e=A.ba(J.a_(n.b),null)
if(e==null)e=0
J.bn(o,f,e)}s.y=o}J.ln(r,"dicionario_juridico_v2_5000")
a4=a1
x=8
return A.b(B.f4l(new B.d9Y(s)),$async$yv)
case 8:a4.a=a7
m=A.bh(J.r(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:a4=a1
a5=a1.a
x=11
return A.b(A.edf(B.evO(),m,null,y.N,y.y),$async$yv)
case 11:a4.a=s.aIj(a5,a7)
case 10:if(s.c!=null&&J.c_(a1.a))s.l(new B.d9Z(a1,s))
u=2
x=6
break
case 4:u=3
a2=t.pop()
l=A.a2(a2)
k=A.ak(a2)
if(s.c!=null)s.l(new B.da_(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bB(a1.a)
if(o){if(s.c!=null)s.l(new B.da0(s))
x=1
break}j=!1
u=13
x=16
return A.b(A.bi(),$async$yv)
case 16:i=a7
a0=A.ej(J.r(i.a,"dicionario_juridico_delta_v3_em"))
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
case 15:if(!j)A.hh(C.p9,new B.da1(a1,s),y.H)
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$yv,w)},
qv(d){return this.biB(d)},
biB(b0){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$qv=A.i(function(b1,b2){if(b1===1){t.push(b2)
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
return A.b(a2.a1("dicionario_juridico").av(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").bi(0,"palavra",!0).cO(q,q+999).aB(0,C.bd),$async$qv)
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
return A.b(a2.a1("dicionario_juridico").av(0,"letra,palavra,significado,exemplo_pratico").bi(0,"palavra",!0).cO(q,q+999).aB(0,C.bd),$async$qv)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.avj(B.f5G(),p,null,a0,a1),$async$qv)
case 16:m=b2
J.e0(r,m)
if(J.am(m)<1000){x=9
break}x=17
return A.b(A.hh(C.a_,null,d),$async$qv)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.am(r)===0||s.c==null){x=1
break}d=J.bB(s.d)?b0:s.d
l=s.aIj(d,r)
d=y.N
k=A.J(d,y.b)
for(a0=J.af(b0);a0.t();){j=a0.gC(a0)
J.bn(k,j.y,j)}i=k
k=r
a0=A.a3(k).i("X<1>")
a5=A.I(new A.X(k,new B.daa(i),a0),a0.i("M.E"))
h=a5
x=18
return A.b(A.bi(),$async$qv)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.edf(B.f5F(),h,null,a1,d),$async$qv)
case 20:x=19
return A.b(a8.aN("String",a9,b2),$async$qv)
case 19:x=21
return A.b(g.aN("Int","dicionario_juridico_delta_v3_em",Date.now()),$async$qv)
case 21:if(s.c!=null)s.l(new B.dab(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a2(a7)
e=A.ak(a7)
if(s.c!=null&&J.bB(s.d))s.l(new B.dac(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qv,w)},
aIj(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.J(y.N,y.b)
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
o=B.eox(t,s,r,w,u.x,q,p,n,o)
w=o}m.n(0,v,w)}x=m.$ti.i("bp<2>")
m=A.I(new A.bp(m,x),x.i("M.E"))
C.c.bg(m,new B.daj())
return m},
gbrQ(){var x,w,v,u=this,t=B.b68(C.b.p(u.gazV())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bN(u.d,new B.dah(u,t))
w=A.I(x,x.$ti.i("M.E"))
if(u.w==="em-alta"&&t.length===0){C.c.bg(w,new B.dai(u))
v=A.bV(w,0,A.cv(200,"count",y.S),A.a3(w).c).bx(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
axj(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.n(0,u,(t==null?0:t)+1);++x.CW
A.bi().b6(new B.d9T(x),y.E)
v=$.b3().b
v===$&&A.e()
u=y.z
v.h0("increment_dicionario_click",A.a7(["p_palavra",d.b],y.N,u),u).cS(new B.d9U(),new B.d9V(),y.c)
u=x.c
u.toString
A.dL(C.y,w,new B.d9W(x,d),w,u,!0,!0,!0,C.pW,w,w,!1,!1,y.H)},
A(a0){var x,w,v,u,t,s,r=this,q=null,p="PlayfairDisplay",o=A.ad(a0,C.Y,y.w).w.a.a>=1024,n=o?32:20,m=r.gbrQ(),l=r.at,k=A.Dj(a0),j=A.bb(q,A.v(q,q,C.h,q,q,new A.t(q,q,A.ai(C.f.j(0.1),34),q,q,q,C.ag),q,256,q,q,q,q,q,256),q,q,q,-64,-64,q),i=A.bb(q,A.an(C.di,C.f.j(0.07),q,q,q,80),q,q,q,32,28,q),h=A.b5(q,!0,q,new A.dQ(new B.dap(a0),"Voltar",q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Voltar",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,q),g=A.d("Dicion\xe1rio Jur\xeddico",q,1,q,q,q,A.ae(q,q,C.f,q,q,q,q,q,p,q,q,o?34:26,C.bG,q,C.q,q,1.05,!0,q,q,q,q,q,q,q,q),q,q,q),f=A.v(q,q,C.h,q,q,new A.t(C.f.j(0.7),q,q,A.q(999),q,q,C.l),q,36,q,q,q,q,q,2),e=J.c_(r.d)?""+J.am(r.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",d=y.p
k=A.v(q,new A.aL(C.Q,q,C.X,C.u,A.a([j,i,D.dyM,O.w0,new A.B(new A.P(n,20,n,36),A.w(A.a([h,C.bK,D.bxf,C.M,new A.cN(C.aU,C.a2,C.h,g,q),C.z,A.G(A.a([f,C.ae,A.a1(A.d(e,q,2,C.x,q,q,A.ae(q,q,C.f.j(0.85),q,q,q,q,q,p,q,q,14,C.bG,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q,q),1)],d),C.i,q,C.d,C.e,0,q)],d),C.n,q,C.d,C.e,0,C.j),q)],d),q),C.a1,q,q,D.aKL,q,k,q,q,q,q,q,q)
j=o?A.G(A.a([D.bb_,new A.aa(560,q,r.aA9(),q)],d),C.i,q,C.d,C.e,0,q):A.w(A.a([D.aBs,C.J,r.aA9()],d),C.n,q,C.d,C.e,0,C.j)
j=A.v(q,j,C.h,C.D,q,q,q,q,q,C.W,new A.P(n,20,n,20),q,q,q)
i=A.a([],d)
for(x=0;x<18;++x){w=D.rv[x]
h=w.a
g=r.w===h?C.bl:C.D
f=new A.ao(999,999)
v=new A.av(C.f.j(0.1),1,C.B,-1)
e=l.h(0,h)
if(e==null)e=0
h=r.w===h?C.f:C.a6
i.push(new A.B(A0.iQ,A.cd(q,A.v(q,A.d(w.b+" "+e,q,q,q,q,q,new A.u(!0,h,q,q,q,q,12.5,C.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new A.t(g,q,new A.br(v,v,v,v),new A.aB(f,f,f,f),q,q,C.l),q,q,q,q,F.yi,q,q,q),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.daq(r,w),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q))}i=A.dp(A.G(i,C.i,q,C.d,C.e,0,q),q,C.E,D.flN,q,C.er,q,!1,C.a9)
h=A.a([],y.h)
for(g=y.S,f=A.bV(D.rv,0,A.cv(10,"count",g),y.W),e=f.$ti,f=new A.b9(f,f.gD(0),e.i("b9<at.E>")),e=e.i("at.E");f.t();){w=f.d
if(w==null)w=e.a(w)
u=w.b
t=l.h(0,w.a)
h.push(new H.a0T(u,C.bl,1+C.k.K((t==null?0:t)/500,0,1)))}g=A.ar(g)
s=0
for(;;){if(!(s<10))break
if(D.rv[s].a===r.w)g.E(0,s);++s}h=H.ehq(240,new B.dar(r),34,g,h)
if(r.e&&J.bB(r.d))g="Carregando termos em lotes... "+r.cx+" de 5000"
else{g=m.length
f=g===1?"termo":"termos"
f=""+g+" "+f
g=f}g=A.a([new E.dk(k,q),new E.dk(j,q),new E.dk(new A.B(new A.P(n,24,0,0),A.w(A.a([i,C.J,h,C.J,A.d(g,q,q,q,q,q,A.ae(q,q,C.f.j(0.45),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),C.z],d),C.n,q,C.d,C.e,0,C.j),q),q)],d)
if(r.e&&J.bB(r.d))g.push(new A.iE(new A.P(n,0,n,110),new A.rA(new A.pq(new B.das(),4,!0,!0,!0,0,A.xN(),q),q),q))
else if(r.f&&J.bB(r.d))g.push(new E.dk(X.eji(r.gbrP()),q))
else{k=m.length
if(k===0){k=A.q(28)
j=A.ai(C.f.j(0.1),1)
i=J.bB(r.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
g.push(new A.iE(new A.P(n,0,n,110),new E.dk(A.v(q,A.w(A.a([D.bt4,C.z,A.d(i,q,q,q,q,q,A.ae(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,14,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),C.I,q,q)],d),C.i,q,C.d,C.e,0,C.j),C.h,q,q,new A.t(C.y,q,j,k,q,q,C.l),q,q,q,q,L.yr,q,q,1/0),q),q))}else{j=r.x
i=k>j
if(i)k=j
j=i?1:0
g.push(new A.iE(new A.P(n,0,n,110),new A.rA(new A.pq(new B.dat(r,m),k+j,!1,!0,!0,0,A.xN(),q),q),q))}}return A.v(q,E.oh(q,q,q,C.qi,g),C.h,C.L,q,q,q,q,q,q,q,q,q,q)},
aA9(){var x=this,w=null,v=A.q(999),u=A.ai(C.f.j(0.15),1),t=A.v(w,K.vd,C.h,w,w,D.aKS,w,40,w,D.b5Z,w,w,w,40),s=x.gPO(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.a1(A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),s,w,w,w,w,w,2,A.eq(w,C.jX,w,C.e5,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ae(w,w,C.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new B.daf(x),w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,C.l7,!0,C.ah,w,C.b1,w,w,w,w),1)],q)
if(x.gazV().length!==0)r.push(A.be(w,w,w,w,D.bB5,w,w,new B.dag(x),w,w,w,"Limpar busca",w))
v=A.a([A.a1(A.v(w,A.G(r,C.i,w,C.d,C.e,0,w),C.h,w,w,new A.t(C.D,w,u,v,w,w,C.l),w,54,w,w,w,w,w,w),1)],q)
if(x.as)C.c.v(v,A.a([C.N,D.ddb],q))
v.push(C.N)
u=x.as
t=u?C.d0:C.bl
v.push(A.cd(w,A.v(w,A.an(u?M.a3l:A2.pm,C.f,w,w,w,22),C.h,w,w,new A.t(t,w,w,w,w,w,C.ag),w,54,w,w,w,w,w,54),C.E,!1,D.fi8,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbgO(),w,w,w,w,w,w,w,w,w,w,w,!1,C.at))
return A.G(v,C.i,w,C.d,C.e,0,w)}}
B.N7.prototype={
A(d){var x=null,w=C.bl.j(0.14),v=A.q(999),u=A.ai(C.bl.j(0.28),1)
return A.v(x,A.d(this.c,x,x,x,x,x,D.awj,x,x,x),C.h,x,x,new A.t(w,x,u,v,x,x,C.l),x,x,x,x,C.nJ,x,x,x)}}
B.b2j.prototype={
A(d){var x=null
return A.w(A.a([A.d("Buscar termo",x,x,x,x,x,A.ae(x,x,C.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.aN,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ae(x,x,C.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.n,x,C.d,C.e,0,C.j)}}
B.a2M.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=J.bN(k.d,new B.co6(k))
i=A.kb(i,6,i.$ti.i("M.E"))
x=A.I(i,A.N(i).i("M.E"))
i=A.ad(d,C.Y,y.w).w
w=k.c
v=w.b
u=y.p
t=A.v(j,A.G(A.a([A.a1(A.w(A.a([D.eku,C.ai,A.d(v,j,j,j,j,j,D.e0D,j,j,j)],u),C.n,j,C.d,C.e,0,C.j),1),A.be(j,j,j,j,D.bzt,j,j,new B.co7(k,d),j,j,j,"Copiar termo",j),A.be(j,j,j,j,W.ew,j,j,new B.co8(d),j,j,j,"Fechar",j)],u),C.i,j,C.d,C.e,0,j),C.h,j,j,D.aK1,j,j,j,j,D.b8O,j,j,1/0)
s=A.a([new B.N7(B.e3Q(w.e),j)],u)
if(w.f)s.push(D.aBp)
r=w.x.length!==0
if(r)s.push(D.fuO)
s=A.a([A.cF(C.aG,s,C.aX,j,6,6)],u)
q=w.r
if(q.length!==0)C.c.v(s,A.a([C.a8,A.d("Tradu\xe7\xe3o: "+q,j,j,j,j,j,A.ae(j,j,C.f.j(0.82),j,j,j,j,j,j,j,j,15,C.bG,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],u))
s.push(C.J)
if(r)s.push(new B.aVr(w,j))
else s.push(D.ejQ)
s.push(C.bp)
s.push(D.emI)
s.push(C.Z)
s.push(A.d(w.c,j,j,j,j,j,A.ae(j,j,C.f.j(0.9),j,j,j,j,j,j,j,j,16,j,j,j,j,1.65,!0,j,j,j,j,j,j,j,j),j,j,j))
w=w.d
if(w.length!==0){r=C.bl.j(0.1)
q=A.q(18)
p=A.ai(C.bl.j(0.25),1)
o=A.a([],y.B)
if(C.b.cc(w.toLowerCase(),v.toLowerCase())>=0)o.push(new B.aE1(C.b.cc(w.toLowerCase(),v.toLowerCase()),C.b.cc(w.toLowerCase(),v.toLowerCase())+v.length,C.cO))
C.c.v(s,A.a([C.iC,D.enc,C.Z,A.v(j,new B.aKP(w,o,A.ae(j,j,C.f.j(0.88),j,j,j,j,j,j,j,j,15,j,j,j,j,1.6,!0,j,j,j,j,j,j,j,j),j),C.h,j,j,new A.t(r,j,p,q,j,j,C.l),j,j,j,j,C.ee,j,j,j)],u))}if(x.length!==0){w=A.a([],u)
for(v=x.length,n=0;n<x.length;x.length===v||(0,A.K)(x),++n){m=x[n]
r=new A.ao(999,999)
l=new A.av(C.f.j(0.1),1,C.B,-1)
w.push(A.cd(j,A.v(j,A.d(m.b,j,j,j,j,j,C.iE,j,j,j),C.h,j,j,new A.t(C.D,j,new A.br(l,l,l,l),new A.aB(r,r,r,r),j,j,C.l),j,j,j,j,F.yi,j,j,j),C.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.co9(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,C.at))}C.c.v(s,A.a([C.iC,D.eqp,C.z,A.cF(C.aG,w,C.aX,j,8,8)],u))}return new B.b_d(new A.aa(j,i.a.b*0.88,A.w(A.a([t,A.a1(A.bw(!0,j,s,j,j,D.b8P,j,j,C.C,!1),1)],u),C.i,j,C.d,C.e,0,C.j),j),j)}}
B.b_d.prototype={
A(d){return Q.bAu(this.c,null)}}
B.aVr.prototype={
A(d){var x=$.cG()
return new A.q9(new B.cxa(this,x,A.ad(d,C.ak,y.w).w.ax),null,x,null)}}
B.aE1.prototype={}
B.aKP.prototype={
A(d){var x,w,v,u,t=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
t.push(new B.GA(u.a,u.b,u.c))}return new B.aaw(this.c,t,null,null,this.r,D.aWY,0.55,900,null)}}
B.GA.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.GA&&e.a===this.a&&e.b===this.b&&e.c.u(0,this.c)},
gG(d){return A.aU(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
B.aaw.prototype={
J(){return new B.alg(new A.dz(0,$.aA()),C.a_,A.ar(y.C),null,1,!1)}}
B.alg.prototype={
gCJ(){var x,w,v,u,t=this,s=t.f
if(s===$){x=A.J(y.D,y.i)
for(w=t.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u)x.n(0,w[u],1/0)
t.f!==$&&A.aW()
t.f=x
s=x}return s},
a2(){var x,w=this
w.a7()
x=w.mO(w.gbCE())
w.d!==$&&A.bR()
w.d=x},
aI(d){var x,w,v,u,t,s=this
s.aT(d)
if(d.c!==s.a.c)s.gCJ().a9(0)
x=s.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
w=x===!0
for(x=s.a.d,v=x.length,u=0;u<x.length;x.length===v||(0,A.K)(x),++u){t=x[u]
s.gCJ().bl(0,t,new B.cqN(w))}if(w){x=s.gCJ()
x.cR(x,new B.cqO(s))}if(!w){x=s.d
x===$&&A.e()
x=x.a==null}else x=!1
if(x){s.y=C.a_
x=s.d
x===$&&A.e()
x.fK(0)}},
bCF(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=C.k.K((d.a-m.y.a)/1e6,0,0.05)
m.y=d
x=m.gCJ()
w=A.I(new A.bo(x,A.N(x).i("bo<1>")),y.D)
v=w.length
u=!1
t=0
for(;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
r=m.bFk(0,s)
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
x.aS(0)}},
ajt(d){var x,w,v,u,t,s,r,q,p,o,n=this.r
if(n==null)return C.G4
x=A.a([],y.T)
for(w=n.xC(A.hF(C.au,C.m.K(d.a,0,this.a.c.length),C.m.K(d.b,0,this.a.c.length),!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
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
bFk(d,e){return C.c.bZ(this.ajt(e),0,new B.cqC())},
aGp(d){var x=this.r,w=x.fJ(d)
return x.b.a.c.km(w)},
aO_(d){var x,w,v,u,t,s,r=this,q=r.w
if(q==null)return
x=r.aGp(d)
w=r.r.b.a.c.km(new A.cz(q,C.au))
v=Math.min(w.a,x.a)
u=Math.max(w.b,x.b)
t=r.a
for(;;){if(!(u>v&&C.b.p(t.c[u-1]).length===0))break;--u}for(;;){if(!(v<u&&C.b.p(t.c[v]).length===0))break;++v}s=new B.GA(v,u,t.w)
if(!s.u(0,r.x))r.l(new B.cqG(r,s))},
aGo(){var x,w=this,v=w.x
w.w=null
if(v==null)return
w.l(new B.cqE(w))
if(v.b<=v.a)return
w.gCJ().n(0,v,1/0)
x=w.a.e
if(x!=null)x.$1(v)
if(!C.c.k(w.a.d,v))$.aO.p1$.push(new B.cqF(w,v))},
bVj(d){var x,w,v
for(x=this.a.d,w=A.a3(x).i("dZ<1>"),x=new A.dZ(x,w),x=new A.b9(x,x.gD(0),w.i("b9<at.E>")),w=w.i("at.E");x.t();){v=x.d
if(v==null)v=w.a(v)
if(C.c.aO(this.ajt(v),new B.cqH(d))){x=this.a.f
if(x!=null)x.$1(v)
return}}},
m(){var x=this,w=x.d
w===$&&A.e()
w.m()
w=x.e
w.a4$=$.aA()
w.X$=0
w=x.r
if(w!=null)w.m()
x.b9N()},
A(d){var x,w,v,u,t,s,r=this,q=null,p=d.a0(y.U)
if(p==null)p=C.hU
x=p.w.c2(r.a.r)
p=A.a([],y.s)
for(w=r.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
s=r.a.c
p.push(C.b.Z(s,C.m.K(t.a,0,s.length),C.m.K(t.b,0,r.a.c.length)))}w=r.a.c
p=p.length===0?q:"Highlighted: "+C.c.a5(p,"; ")
return A.b5(q,q,q,A.d9(new B.cqM(r,x)),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,p)}}
B.aUo.prototype={
aj(d,e){var x,w,v=this
for(x=v.b.gCJ(),x=new A.bx(x,A.N(x).i("bx<1,2>")).gT(0);x.t();){w=x.d
v.aO1(d,w.a,w.b)}x=v.d
if(x!=null)v.aO1(d,x,1/0)
v.c.aj(d,C.G)},
aO1(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=$.as(),e=A.aE()
e.r=a0.c.j(this.e).gB(0)
for(x=A.h4(this.b.ajt(a0),0,y.A),w=J.af(x.a),x=x.b,v=new A.fR(w,x),u=y.v,f=f.r,t=a1;v.t();t=o){s=v.c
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
q=new A.bs(f,C.a7,null,null,s)
s.push(new A.ci(k+j,m+i))
q.bE()
h=k+(p-k)/2
m=new A.eF(h,m-i,p+j,m)
s.push(m)
g=q.f
if(g!=null)m.by(g)
q.bE()
p=new A.b2(p-j,n+i*0.5)
s.push(p)
m=q.f
if(m!=null)p.by(m)
q.bE()
p=new A.eF(h,n+i,k-j,n)
s.push(p)
n=q.f
if(n!=null)p.by(n)
q.bE()
p=new A.dw()
s.push(p)
s=q.f
if(s!=null)p.by(s)
q.bE()
d.b7(q,e)}},
bm(d){return!0}}
B.asX.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=Y.fo(x)
x=t.c
x.toString
w=Z.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(kt)","a6<~>()","~()","p(kt,kt)","U<c,@>(kt)","~(mO)","a2M(A)","~(kt)","~(aP)","C(GA,O)","kt(U<c,@>)","L<kt>(c)","L<kt>(L<@>)","c(L<kt>)"])
B.e3R.prototype={
$1(d){return d.a===this.a},
$S:218}
B.e3S.prototype={
$0(){return new A.W(this.a,"Direito")},
$S:1479}
B.dQ5.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dQ4.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dPA.prototype={
$1(d){return d.aJ()},
$S:z+4}
B.da7.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.da2(x,d))},
$S:3}
B.da2.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gPO().sd8(0,x)},
$S:0}
B.da6.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.da3(x,d))},
$S:3}
B.da3.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gPO().sd8(0,x)},
$S:0}
B.da5.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new B.da4(w))
w.c.a0(y.q).f.aR(A.cX(x,x,x,x,x,C.u,x,A.d(d,x,x,x,x,x,x,x,x,x),x,C.ab,x,x,x,x,x,x,x,x,x,x))},
$S:3}
B.da4.prototype={
$0(){return this.a.as=!1},
$S:0}
B.da8.prototype={
$0(){var x=this.a
return x.as=x.gah0().b},
$S:0}
B.da9.prototype={
$0(){return this.a.as=!1},
$S:0}
B.dau.prototype={
$1(d){return this.a.aj1()},
$S:5}
B.d9Y.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||C.m.a3(d,1000)===0)x.l(new B.d9X(x,d))},
$S:158}
B.d9X.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.d9Z.prototype={
$0(){var x=this.b,w=this.a
x.aCp(w.a)
x.cx=J.am(w.a)
x.f=x.e=!1},
$S:0}
B.da_.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bB(x.d)},
$S:0}
B.da0.prototype={
$0(){return this.a.e=!1},
$S:0}
B.da1.prototype={
$0(){return this.b.qv(this.a.a)},
$S:2}
B.daa.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
B.dab.prototype={
$0(){var x=this.a
x.aCp(this.b)
x.e=!1},
$S:0}
B.dac.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
B.daj.prototype={
$2(d,e){return C.b.ac(d.y,e.y)},
$S:z+3}
B.dah.prototype={
$1(d){var x
if(!B.f0o(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return C.b.k(d.Q,x)},
$S:z+0}
B.dai.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=C.m.ac((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:C.b.ac(d.y,e.y)},
$S:z+3}
B.d9T.prototype={
$1(d){return d.aN("String","dicionario_juridico_cliques_v1",C.R.bo(this.a.y,null))},
$S:447}
B.d9U.prototype={
$1(d){},
$S:13}
B.d9V.prototype={
$1(d){},
$S:13}
B.d9W.prototype={
$1(d){var x=this.a
return new B.a2M(this.b,x.d,new B.d9S(x),null)},
$S:z+6}
B.d9S.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ag(w,!1).aK(null)
x.axj(d)},
$S:z+7}
B.dap.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.daq.prototype={
$0(){var x=this.a
return x.l(new B.dao(x,this.b))},
$S:0}
B.dao.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
B.dar.prototype={
$1(d){var x=this.a
return x.l(new B.dan(x,d))},
$S:26}
B.dan.prototype={
$0(){var x=this.a
x.w=D.rv[this.b].a
x.x=24},
$S:0}
B.das.prototype={
$2(d,e){var x=null
return A.v(x,x,C.h,x,x,new A.t(C.f.j(0.06),x,x,A.q(20),x,x,C.l),x,86,x,C.bk,x,x,x,x)},
$S:112}
B.dat.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(T.MV,A.f7(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new B.dal(p),q),q)
x=this.b[e]
o=A.q(20)
w=A.ai(C.f.j(0.08),1)
v=y.p
u=A.a([A.a1(A.d(x.b,q,q,q,q,q,V.dM,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=C.bl.j(0.18)
r=A.q(999)
u.push(A.v(q,A.d(t.toUpperCase(),q,q,q,q,q,D.awj,q,q,q),C.h,q,q,new A.t(s,q,q,r,q,q,C.l),q,q,q,q,C.hd,q,q,q))}u=A.G(u,C.i,q,C.d,C.e,0,q)
t=A.d(x.c,q,2,C.x,q,q,A.ae(q,q,C.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new B.N7(B.e3Q(x.e),q)],v)
if(x.f)s.push(D.aBp)
if(x.x.length!==0)s.push(D.fuN)
return new A.dc(A.cd(q,A.v(q,A.w(A.a([u,C.ai,t,C.Z,A.cF(C.aG,s,C.aX,q,6,6)],v),C.n,q,C.d,C.e,0,C.j),C.h,q,q,new A.t(C.y,q,w,o,q,q,C.l),q,q,q,C.bk,C.ee,q,q,1/0),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.dam(p,x),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q)},
$S:341}
B.dal.prototype={
$0(){var x=this.a
return x.l(new B.dak(x))},
$S:0}
B.dak.prototype={
$0(){return this.a.x+=24},
$S:0}
B.dam.prototype={
$0(){return this.a.axj(this.b)},
$S:0}
B.daf.prototype={
$1(d){var x=this.a
return x.l(new B.dae(x,d))},
$S:3}
B.dae.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
B.dag.prototype={
$0(){var x=this.a
return x.l(new B.dad(x))},
$S:0}
B.dad.prototype={
$0(){var x=this.a
x.r=""
x.gPO().cn(0,C.bO)},
$S:0}
B.co6.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
B.co7.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.of(new A.mV(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aR(D.dWN)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
B.co8.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.co9.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cxa.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gf_()
t=t==null?v:t.a
x=this.a
w=this.c?C.a_:C.eJ
u=t==="dicionario:"+x.c.z?D.ddy:new A.aa(1/0,56,S.de(A3.kQ,D.fi_,D.eqB,new B.cx8(x,u),A.c1(v,v,v,v,v,v,v,C.Ii,v,v,v,v,v,v)),D.fmo)
return new A.fe(u,w,v,C.ax,C.hx,new B.cx9(),A.hW(),v)},
$S:523}
B.cx9.prototype={
$2(d,e){var x=y.Y
return new A.dK(e,!1,A.ly(C.v,d,null,new A.aY(e,new A.aM(0.96,1,x),x.i("aY<bt.T>"))),null)},
$S:69}
B.cx8.prototype={
$0(){var x=null,w=this.a.c
return this.b.kH(A.a([A4.p1(x,x,x,C.bl,A5.fi,x,x,!1,x,x,A6.lt,"dicionario:"+w.z,!1,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+B.e3Q(w.e),C.em,w.b,C.el,x,w.x)],y.u))},
$S:0}
B.cqN.prototype={
$0(){return this.a?1/0:0},
$S:162}
B.cqO.prototype={
$2(d,e){return!C.c.k(this.a.a.d,d)},
$S:z+9}
B.cqC.prototype={
$2(d,e){return d+(e.c-e.a)},
$S:1481}
B.cqG.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cqE.prototype={
$0(){return this.a.x=null},
$S:0}
B.cqF.prototype={
$1(d){var x=this.a
if(x.c!=null&&!C.c.k(x.a.d,this.b))x.l(new B.cqD(x,this.b))},
$S:5}
B.cqD.prototype={
$0(){return this.a.gCJ().H(0,this.b)},
$S:0}
B.cqH.prototype={
$1(d){return d.d9(3).k(0,this.a)},
$S:267}
B.cqM.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.r
if(r!=null)r.m()
r=A.bD(t,t,t,t,t,t,t,t,t,this.b,s.a.c)
x=d.a0(y.I).w
w=A.bO(d,C.bq)
w=w==null?t:w.gbV()
v=A.lD(t,C.c6,t,t,t,r,C.ah,x,t,w==null?C.aM:w,C.bE)
v.Fr(e.b)
s.r=v
r=s.a
x=r.f==null?t:new B.cqI(s)
r=r.e==null?t:new B.cqJ(s)
w=v.b
u=w.c
w=w.a.c
w=w.gbf(w)
return A.cd(C.bs,A.cH(t,t,t,new B.aUo(s,v,s.x,s.a.x,s.e),new A.al(u,w)),C.E,!0,t,t,t,t,t,t,t,t,t,s.gbCD(),new B.cqK(s),new B.cqL(s),r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,x,t,t,t,t,t,t,t,t,!1,C.at)},
$S:258}
B.cqI.prototype={
$1(d){return this.a.bVj(d.b)},
$S:63}
B.cqJ.prototype={
$1(d){var x=this.a,w=d.b
x.w=x.aGp(w).a
x.aO_(w)
return null},
$S:243}
B.cqL.prototype={
$1(d){return this.a.aO_(d.b)},
$S:377}
B.cqK.prototype={
$1(d){return this.a.aGo()},
$S:282};(function aliases(){var x=B.asX.prototype
x.b9N=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"evN","eRR",10)
x(B,"evO","eYQ",11)
x(B,"f5G","eYP",12)
x(B,"f5F","eYm",13)
var u
w(u=B.apX.prototype,"gbgO","a_a",1)
v(u,"gafd","bhm",5)
w(u,"gbD8","aj1",2)
w(u,"gbrP","yv",1)
v(u=B.alg.prototype,"gbCE","bCF",8)
w(u,"gbCD","aGo",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[B.kt,B.aE1,B.GA])
w(A.bA,[B.e3R,B.dQ5,B.dQ4,B.dPA,B.da7,B.da6,B.da5,B.dau,B.daa,B.dah,B.d9T,B.d9U,B.d9V,B.d9W,B.d9S,B.dar,B.daf,B.co6,B.cqF,B.cqH,B.cqI,B.cqJ,B.cqL,B.cqK])
w(A.c3,[B.e3S,B.da2,B.da3,B.da4,B.da8,B.da9,B.d9X,B.d9Z,B.da_,B.da0,B.da1,B.dab,B.dac,B.dap,B.daq,B.dao,B.dan,B.dal,B.dak,B.dam,B.dae,B.dag,B.dad,B.co7,B.co8,B.co9,B.cx8,B.cqN,B.cqG,B.cqE,B.cqD])
w(A.R,[B.zw,B.aaw])
w(A.Z,[B.apX,B.asX])
w(A.cj,[B.d9Y,B.daj,B.dai,B.das,B.dat,B.cxa,B.cx9,B.cqO,B.cqC,B.cqM])
w(A.T,[B.N7,B.b2j,B.a2M,B.b_d,B.aVr,B.aKP])
v(B.alg,B.asX)
v(B.aUo,A.by)
x(B.asX,A_.f6)})()
A.bk(b.typeUniverse,JSON.parse('{"a2M":{"T":[],"h":[]},"zw":{"R":[],"h":[]},"apX":{"Z":["zw"]},"N7":{"T":[],"h":[]},"b2j":{"T":[],"h":[]},"b_d":{"T":[],"h":[]},"aVr":{"T":[],"h":[]},"aKP":{"T":[],"h":[]},"aaw":{"R":[],"h":[]},"alg":{"Z":["aaw"]},"aUo":{"by":[],"aR":[]}}'))
var y=(function rtii(){var x=A.D
return{U:x("mk"),I:x("k6"),t:x("M<kt>"),u:x("o<j5>"),B:x("o<aE1>"),v:x("o<dI>"),T:x("o<ac>"),s:x("o<c>"),h:x("o<a0T>"),P:x("o<kt>"),x:x("o<GA>"),p:x("o<h>"),y:x("L<kt>"),j:x("L<@>"),a:x("U<c,@>"),w:x("dd"),c:x("bC"),W:x("+(c,c)"),A:x("ac"),N:x("c"),b:x("kt"),D:x("GA"),Y:x("aM<O>"),O:x("z<c>"),q:x("fE"),C:x("hx"),E:x("C"),i:x("O"),z:x("@"),S:x("p"),X:x("S?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aW5=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,C.p)
D.a9T=x([C.oT,C.bl,D.aW5],A.D("o<F>"))
D.c3E=new A.aZ(C.a2,C.aE,C.P,D.a9T,null,null)
D.aK1=new A.t(null,null,null,C.jY,null,D.c3E,C.l)
D.c4F=new A.aZ(C.aJ,C.b2,C.P,D.a9T,C.dY,null)
D.aKL=new A.t(null,null,null,C.fr,null,D.c4F,C.l)
D.aKS=new A.t(C.bl,null,null,null,null,null,C.ag)
D.aWY=new A.F(1,1,0.8470588235294118,0.30196078431372547,C.p)
D.b5Z=new A.P(10,0,0,0)
D.b8O=new A.P(24,22,24,22)
D.b8P=new A.P(24,22,24,40)
D.aBs=new B.b2j(null)
D.bb_=new A.aN(1,C.O,D.aBs,null)
D.bt4=new A.a8(C.aV,44,C.cO,null,null,null)
D.bxf=new A.a8(C.aV,30,G.Cu,null,null,null)
D.bzt=new A.a8(U.a3c,null,C.f,null,null,null)
D.bB5=new A.a8(C.cQ,18,C.b9,null,null,null)
D.dEK=new A.W("em-alta","Em alta")
D.dFd=new A.W("latim","Latim")
D.dEc=new A.W("constitucional","Constitucional")
D.dEa=new A.W("civil","Civil")
D.dFM=new A.W("penal","Penal")
D.dDJ=new A.W("processual-civil","Processual Civil")
D.dBy=new A.W("processual-penal","Processual Penal")
D.dGm=new A.W("trabalhista","Trabalhista")
D.dFm=new A.W("tributario","Tribut\xe1rio")
D.dDM=new A.W("administrativo","Administrativo")
D.dEw=new A.W("empresarial","Empresarial")
D.dEd=new A.W("consumidor","Consumidor")
D.dDN=new A.W("ambiental","Ambiental")
D.dCC=new A.W("previdenciario","Previdenci\xe1rio")
D.dEv=new A.W("eleitoral","Eleitoral")
D.dEW=new A.W("internacional","Internacional")
D.dEl=new A.W("digital","Digital")
D.rv=x([D.dEK,P.SK,D.dFd,D.dEc,D.dEa,D.dFM,D.dDJ,D.dBy,D.dGm,D.dFm,D.dDM,D.dEw,D.dEd,D.dDN,D.dCC,D.dEv,D.dEW,D.dEl],A.D("o<+(c,c)>"))
D.crR=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],y.s)
D.cAK=x([],y.P)
D.ddb=new A1.EK(C.cq,"Ouvindo no Dicion\xe1rio",null)
D.fft=new A.z("dicionario-player-termo",y.O)
D.ddy=new A.abZ(null,null,null,null,!0,0,D.fft)
D.aN8=new A.pR(!1,!1,C.bl,!0,90,!0,!0,null)
D.dyM=new A.dC(0,0,0,0,null,null,D.aN8,null)
D.deF={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dRp=new A.c0(D.deF,15,A.D("c0<c>"))
D.eiI=new A.H("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dWN=new A.ew(D.eiI,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.awj=new A.u(!0,C.cO,null,null,null,null,11,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0D=new A.u(!0,C.f,null,"PlayfairDisplay",null,null,30,C.al,C.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejQ=new A.H("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,R.mV,null,null,null,null,null,null,null,null)
D.e0Q=new A.u(!0,G.Cu,null,null,null,null,10,C.V,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eku=new A.H("DICION\xc1RIO JUR\xcdDICO",null,D.e0Q,null,null,null,null,null,null,null,null)
D.UU=new A.u(!0,C.cO,null,null,null,null,13,C.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emI=new A.H("Defini\xe7\xe3o",null,D.UU,null,null,null,null,null,null,null,null)
D.enc=new A.H("Exemplo pr\xe1tico",null,D.UU,null,null,null,null,null,null,null,null)
D.eqp=new A.H("Termos relacionados",null,D.UU,null,null,null,null,null,null,null,null)
D.eqB=new A.H("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fi_=new A.z("dicionario-ouvir-termo",y.O)
D.fi8=new A.z("dicionario-busca-voz",y.O)
D.flN=new A.z("dicionario-alternancia-infinita",y.O)
D.fmo=new A.z("dicionario-botao-ouvir",y.O)
D.aBp=new B.N7("Latim",null)
D.fuN=new B.N7("Com narra\xe7\xe3o",null)
D.fuO=new B.N7("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.erO=null
$.ebv=null})()};
(a=>{a["GLkfTU79pYYJaaK1S3wrvhKv5ko="]=a.current})($__dart_deferred_initializers__);