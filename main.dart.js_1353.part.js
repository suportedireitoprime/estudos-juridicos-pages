((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,K,L,M,N,O,P,Q,R,S,T,G,B={
emL(d,e,f,g,h,i,j,k,l){var x=B.b5D(e),w=B.b5D(e),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a5(w,v,"-")
v=A.V("^-+|-+$",!0,!1,!1,!1)
return new B.kt(d,e,f,g,i,j,l,k,h,x,A.a5(w,v,""),B.b5D(e+" "+f+" "+g+" "+l+" "+B.e2f(i)))},
ePG(d){var x,w,v,u,t,s,r,q,p=null,o=J.R(d),n=o.h(d,"palavra"),m=n==null?p:J.a_(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a_(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a_(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fU(v)
if(!n.u(v,!0))u=(v==null?p:n.q(v).toLowerCase())==="true"||C.b.R(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a_(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a_(t)
if(t==null)t=""
s=D.dRk.k(0,w)?w:B.eVW(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a_(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a_(q)
q=A.b8(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return B.emL(n,m,x,t,A.lh(o==null?p:J.a_(o)),s,u,q,r)},
b5D(d){var x,w=A.V("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a5(d.toLowerCase(),w,"a")
x=A.V("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a5(w,x,"e")
x=A.V("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a5(w,x,"i")
x=A.V("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a5(w,x,"o")
x=A.V("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a5(w,x,"u")
return A.a5(w,"\xe7","c")},
e2f(d){return C.c.eV(D.rw,new B.e2g(d),new B.e2h(d)).b},
eVW(d){var x=B.b5D(d)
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
eZ7(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eWA(d){var x=J.dE(y.j.a(C.R.bw(0,d,null)),y.a)
x=new A.ab(x,B.etI(),A.M(x).i("ab<b7.E,kt>")).bI(0,new B.dOT())
x=A.I(x,x.$ti.i("L.E"))
return x},
eWz(d){var x=J.dE(d,y.a)
x=new A.ab(x,B.etI(),A.M(x).i("ab<b7.E,kt>")).bI(0,new B.dOS())
x=A.I(x,x.$ti.i("L.E"))
return x},
eW6(d){var x=J.bI(d,new B.dOq(),y.a)
x=A.I(x,x.$ti.i("au.E"))
return C.R.bo(x,null)},
f2_(d){var x,w=$.epV
if(w!=null){x=w.length
d.$2(x,x)
return A.dx(w,y.y)}x=$.e9Q
return x==null?$.e9Q=B.aue(d):x},
aue(d){return B.eVT(d)},
eVT(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aue=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.oK().ux(D.crG[q]),$async$aue)
case 10:p=f
i=J
h=s
x=11
return A.b(A.auX(B.etJ(),p,null,n,m),$async$aue)
case 11:i.ef(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fO(C.a_,null,l),$async$aue)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fY(s,y.b)
$.epV=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.e9Q=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aue,w)},
eTu(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.K(v,u)
for(x=0;x<18;++x)t.n(0,D.rw[x].a,0)
return new B.apG(w,A.K(v,u),t)},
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
e2g:function e2g(d){this.a=d},
e2h:function e2h(d){this.a=d},
dOT:function dOT(){},
dOS:function dOS(){},
dOq:function dOq(){},
zn:function zn(d,e){this.c=d
this.a=e},
apG:function apG(d,e,f){var _=this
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
d9v:function d9v(d){this.a=d},
d9q:function d9q(d,e){this.a=d
this.b=e},
d9u:function d9u(d){this.a=d},
d9r:function d9r(d,e){this.a=d
this.b=e},
d9t:function d9t(d){this.a=d},
d9s:function d9s(d){this.a=d},
d9w:function d9w(d){this.a=d},
d9x:function d9x(d){this.a=d},
d9S:function d9S(d){this.a=d},
d9l:function d9l(d){this.a=d},
d9k:function d9k(d,e){this.a=d
this.b=e},
d9m:function d9m(d,e){this.a=d
this.b=e},
d9n:function d9n(d){this.a=d},
d9o:function d9o(d){this.a=d},
d9p:function d9p(d,e){this.a=d
this.b=e},
d9y:function d9y(d){this.a=d},
d9z:function d9z(d,e){this.a=d
this.b=e},
d9A:function d9A(d){this.a=d},
d9H:function d9H(){},
d9F:function d9F(d,e){this.a=d
this.b=e},
d9G:function d9G(d){this.a=d},
d9g:function d9g(d){this.a=d},
d9h:function d9h(){},
d9i:function d9i(){},
d9j:function d9j(d,e){this.a=d
this.b=e},
d9f:function d9f(d){this.a=d},
d9N:function d9N(d){this.a=d},
d9O:function d9O(d,e){this.a=d
this.b=e},
d9M:function d9M(d,e){this.a=d
this.b=e},
d9P:function d9P(d){this.a=d},
d9L:function d9L(d,e){this.a=d
this.b=e},
d9Q:function d9Q(){},
d9R:function d9R(d,e){this.a=d
this.b=e},
d9J:function d9J(d){this.a=d},
d9I:function d9I(d){this.a=d},
d9K:function d9K(d,e){this.a=d
this.b=e},
d9D:function d9D(d){this.a=d},
d9C:function d9C(d,e){this.a=d
this.b=e},
d9E:function d9E(d){this.a=d},
d9B:function d9B(d){this.a=d},
N3:function N3(d,e){this.c=d
this.a=e},
b1R:function b1R(d){this.a=d},
a2E:function a2E(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cny:function cny(d){this.a=d},
cnz:function cnz(d,e){this.a=d
this.b=e},
cnA:function cnA(d){this.a=d},
cnB:function cnB(d,e){this.a=d
this.b=e},
aZK:function aZK(d,e){this.c=d
this.a=e},
aV0:function aV0(d,e){this.c=d
this.a=e},
cwC:function cwC(d,e,f){this.a=d
this.b=e
this.c=f},
cwB:function cwB(){},
cwA:function cwA(d,e){this.a=d
this.b=e},
aDC:function aDC(d,e,f){this.a=d
this.b=e
this.c=f},
aKp:function aKp(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
Gu:function Gu(d,e,f){this.a=d
this.b=e
this.c=f},
aaf:function aaf(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
al_:function al_(d,e,f,g,h,i){var _=this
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
cqe:function cqe(d){this.a=d},
cqf:function cqf(d){this.a=d},
cq3:function cq3(){},
cq7:function cq7(d,e){this.a=d
this.b=e},
cq5:function cq5(d){this.a=d},
cq6:function cq6(d,e){this.a=d
this.b=e},
cq4:function cq4(d,e){this.a=d
this.b=e},
cq8:function cq8(d){this.a=d},
cqd:function cqd(d,e){this.a=d
this.b=e},
cq9:function cq9(d){this.a=d},
cqa:function cqa(d){this.a=d},
cqc:function cqc(d){this.a=d},
cqb:function cqb(d){this.a=d},
aTY:function aTY(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asF:function asF(){}},D,U,H,V,W,X,Y,Z,A_,A0,A1,A2,A3,E,A4,I,A5,A6,A7
J=c[1]
A=c[0]
C=c[2]
F=c[1065]
K=c[273]
L=c[451]
M=c[540]
N=c[1023]
O=c[789]
P=c[703]
Q=c[457]
R=c[1061]
S=c[483]
T=c[447]
G=c[588]
B=a.updateHolder(c[96],B)
D=c[1064]
U=c[223]
H=c[140]
V=c[705]
W=c[312]
X=c[867]
Y=c[1066]
Z=c[491]
A_=c[438]
A0=c[162]
A1=c[311]
A2=c[310]
A3=c[309]
E=c[282]
A4=c[432]
I=c[209]
A5=c[253]
A6=c[667]
A7=c[435]
B.kt.prototype={
aJ(){var x=this
return A.a6(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
B.zn.prototype={
J(){return B.eTu()}}
B.apG.prototype={
gazB(){var x=this.r
return x===$?this.r=this.a.c:x},
gPP(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.cq(new A.ej(x,C.dF,C.cv),$.aB())}return w},
gagQ(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b7V()
w=new I.Xv(x)
v=this.Q=w}return v},
m(){var x=this,w=x.dx
if(w!=null)w.V(0)
w=x.dy
if(w!=null)w.eC(x.gaf7())
x.gagQ().i3()
w=x.gPP()
w.a4$=$.aB()
w.Y$=0
x.a_()},
a_6(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$a_6=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gagQ().wf(new B.d9t(s),new B.d9u(s),new B.d9v(s)),$async$a_6)
case 7:if(s.c!=null)s.l(new B.d9w(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a2(o)
if(p instanceof I.T2){r=p
if(s.c==null){x=1
break}s.l(new B.d9x(s))
p=s.c.a0(y.q).f
r.toString
p.aQ(A.cX(null,null,null,null,null,C.u,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a_6,w)},
ah(){var x,w,v=this
v.b4()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.q6(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbt(0)===C.bT)$.aO.p1$.push(new B.d9S(v))
else{w.ck()
x=w.dV$
x.b=!0
x.a.push(v.gaf7())
v.dx=A.cD(P.mf,v.gbCy())}},
bgX(d){if(d===C.bT)this.aiO()},
aiO(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.V(0)
x=w.dy
if(x!=null)x.eC(w.gaf7())
w.Cd()},
aC3(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.K(y.N,y.S)
for(w=0;w<18;++w)x.n(0,D.rw[w].a,0)
v=J.R(d)
x.n(0,"todas",v.gD(d))
x.n(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gU(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.n(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.n(0,"latim",(u==null?0:u)+1)}}r.at=x},
Cd(){return this.bcJ()},
bcJ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Cd=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:f={}
f.a=D.cAA
u=4
x=7
return A.b(A.bj(),$async$Cd)
case 7:r=a2
q=A.bh(J.v(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(C.R.bw(0,q,null))
o=A.K(y.N,y.S)
for(j=J.ds(p),j=j.gU(j);j.t();){n=j.gC(j)
i=n.a
h=A.b8(J.a_(n.b),null)
if(h==null)h=0
J.bp(o,i,h)}s.y=o}J.ll(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(B.f2_(new B.d9l(s)),$async$Cd)
case 8:d.a=a2
m=A.bh(J.v(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.ebB(B.etJ(),m,null,y.N,y.y),$async$Cd)
case 11:d.a=s.aHY(a0,a2)
case 10:if(s.c!=null&&J.c5(f.a))s.l(new B.d9m(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a2(e)
k=A.ak(e)
if(s.c!=null)s.l(new B.d9n(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bE(f.a)
if(o){if(s.c!=null)s.l(new B.d9o(s))
x=1
break}A.fO(C.p6,new B.d9p(f,s),y.H)
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cd,w)},
t5(d){return this.bia(d)},
bia(b0){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$t5=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}u=4
r=A.a([],y.P)
q=0,d=y.H,a0=y.j,a1=y.y
case 7:if(!(q<1e4)){x=9
break}p=null
u=11
a2=$.b4().b
a2===$&&A.e()
x=14
return A.b(a2.a1("dicionario_juridico").aB(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").bi(0,"palavra",!0).cO(q,q+999).aH(0,C.bh),$async$t5)
case 14:p=b2
u=4
x=13
break
case 11:u=10
a6=t.pop()
o=A.a2(a6)
n=A.ak(a6)
a2=$.b4().b
a2===$&&A.e()
x=15
return A.b(a2.a1("dicionario_juridico").aB(0,"letra,palavra,significado,exemplo_pratico").bi(0,"palavra",!0).cO(q,q+999).aH(0,C.bh),$async$t5)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.auX(B.f3k(),p,null,a0,a1),$async$t5)
case 16:m=b2
J.ef(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fO(C.a_,null,d),$async$t5)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bE(s.d)?b0:s.d
l=s.aHY(d,r)
d=y.N
k=A.K(d,y.b)
for(a0=J.ag(b0);a0.t();){j=a0.gC(a0)
J.bp(k,j.y,j)}i=k
k=r
a0=A.a3(k).i("W<1>")
a5=A.I(new A.W(k,new B.d9y(i),a0),a0.i("L.E"))
h=a5
x=18
return A.b(A.bj(),$async$t5)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.ebB(B.f3j(),h,null,a1,d),$async$t5)
case 20:x=19
return A.b(a8.aW("String",a9,b2),$async$t5)
case 19:if(s.c!=null)s.l(new B.d9z(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a2(a7)
e=A.ak(a7)
if(s.c!=null&&J.bE(s.d))s.l(new B.d9A(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$t5,w)},
aHY(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.K(y.N,y.b)
for(x=J.ag(d);x.t();){w=x.gC(x)
m.n(0,w.y,w)}for(x=J.ag(e);x.t();){w=x.gC(x)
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
o=B.emL(t,s,r,w,u.x,q,p,n,o)
w=o}m.n(0,v,w)}x=m.$ti.i("bs<2>")
m=A.I(new A.bs(m,x),x.i("L.E"))
C.c.bg(m,new B.d9H())
return m},
gbrm(){var x,w,v,u=this,t=B.b5D(C.b.p(u.gazB())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bK(u.d,new B.d9F(u,t))
w=A.I(x,x.$ti.i("L.E"))
if(u.w==="em-alta"&&t.length===0){C.c.bg(w,new B.d9G(u))
v=A.bX(w,0,A.cv(200,"count",y.S),A.a3(w).c).bA(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
ax3(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.n(0,u,(t==null?0:t)+1);++x.CW
A.bj().b8(new B.d9g(x),y.E)
v=$.b4().b
v===$&&A.e()
u=y.z
v.h9("increment_dicionario_click",A.a6(["p_palavra",d.b],y.N,u),u).d2(new B.d9h(),new B.d9i(),y.c)
u=x.c
u.toString
A.dL(C.y,w,new B.d9j(x,d),w,u,!0,!0,!0,C.pW,w,w,!1,!1,y.H)},
A(a0){var x,w,v,u,t,s,r=this,q=null,p="PlayfairDisplay",o=A.ae(a0,C.Y,y.w).w.a.a>=1024,n=o?32:20,m=r.gbrm(),l=r.at,k=A.Dd(a0),j=A.b9(q,A.u(q,q,C.h,q,q,new A.r(q,q,A.ah(C.f.j(0.1),34),q,q,q,C.af),q,256,q,q,q,q,q,256),q,q,q,-64,-64,q),i=A.b9(q,A.am(C.di,C.f.j(0.07),q,q,q,80),q,q,q,32,28,q),h=A.b5(q,!0,q,new A.dV(new B.d9N(a0),"Voltar",q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Voltar",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,q),g=A.d("Dicion\xe1rio Jur\xeddico",q,1,q,q,q,A.ad(q,q,C.f,q,q,q,q,q,p,q,q,o?34:26,C.bG,q,C.q,q,1.05,!0,q,q,q,q,q,q,q,q),q,q,q),f=A.u(q,q,C.h,q,q,new A.r(C.f.j(0.7),q,q,A.q(999),q,q,C.l),q,36,q,q,q,q,q,2),e=J.c5(r.d)?""+J.aq(r.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",d=y.p
k=A.u(q,new A.aK(C.Q,q,C.X,C.u,A.a([j,i,D.dyG,S.w2,new A.B(new A.P(n,20,n,36),A.w(A.a([h,C.bJ,D.bx6,C.L,new A.cJ(C.aU,C.a2,C.h,g,q),C.z,A.F(A.a([f,C.ag,A.a1(A.d(e,q,2,C.x,q,q,A.ad(q,q,C.f.j(0.85),q,q,q,q,q,p,q,q,14,C.bG,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q,q),1)],d),C.i,q,C.d,C.e,0,q)],d),C.n,q,C.d,C.e,0,C.j),q)],d),q),C.a1,q,q,D.aKE,q,k,q,q,q,q,q,q)
j=o?A.F(A.a([D.baU,new A.aa(560,q,r.azP(),q)],d),C.i,q,C.d,C.e,0,q):A.w(A.a([D.aBl,C.J,r.azP()],d),C.n,q,C.d,C.e,0,C.j)
j=A.u(q,j,C.h,C.D,q,q,q,q,q,C.W,new A.P(n,20,n,20),q,q,q)
i=A.a([],d)
for(x=0;x<18;++x){w=D.rw[x]
h=w.a
g=r.w===h?C.bk:C.D
f=new A.ao(999,999)
v=new A.at(C.f.j(0.1),1,C.B,-1)
e=l.h(0,h)
if(e==null)e=0
h=r.w===h?C.f:C.a4
i.push(new A.B(A4.iQ,A.cb(q,A.u(q,A.d(w.b+" "+e,q,q,q,q,q,new A.t(!0,h,q,q,q,q,12.5,C.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new A.r(g,q,new A.br(v,v,v,v),new A.aC(f,f,f,f),q,q,C.l),q,q,q,q,G.yk,q,q,q),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.d9O(r,w),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q))}i=A.dn(A.F(i,C.i,q,C.d,C.e,0,q),q,C.E,D.flw,q,C.ep,q,!1,C.a9)
h=A.a([],y.h)
for(g=y.S,f=A.bX(D.rw,0,A.cv(10,"count",g),y.W),e=f.$ti,f=new A.ba(f,f.gD(0),e.i("ba<au.E>")),e=e.i("au.E");f.t();){w=f.d
if(w==null)w=e.a(w)
u=w.b
t=l.h(0,w.a)
h.push(new H.a0M(u,C.bk,1+C.k.K((t==null?0:t)/500,0,1)))}g=A.ar(g)
s=0
for(;;){if(!(s<10))break
if(D.rw[s].a===r.w)g.E(0,s);++s}h=H.efI(240,new B.d9P(r),34,g,h)
if(r.e&&J.bE(r.d))g="Carregando termos em lotes... "+r.cx+" de 5000"
else{g=m.length
f=g===1?"termo":"termos"
f=""+g+" "+f
g=f}g=A.a([new E.dh(k,q),new E.dh(j,q),new E.dh(new A.B(new A.P(n,24,0,0),A.w(A.a([i,C.J,h,C.J,A.d(g,q,q,q,q,q,A.ad(q,q,C.f.j(0.45),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),C.z],d),C.n,q,C.d,C.e,0,C.j),q),q)],d)
if(r.e&&J.bE(r.d))g.push(new A.iL(new A.P(n,0,n,110),new A.ru(new A.pl(new B.d9Q(),4,!0,!0,!0,0,A.xG(),q),q),q))
else if(r.f&&J.bE(r.d))g.push(new E.dh(A0.ehz(r.gbrl()),q))
else{k=m.length
if(k===0){k=A.q(28)
j=A.ah(C.f.j(0.1),1)
i=J.bE(r.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
g.push(new A.iL(new A.P(n,0,n,110),new E.dh(A.u(q,A.w(A.a([D.bsY,C.z,A.d(i,q,q,q,q,q,A.ad(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,14,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),C.I,q,q)],d),C.i,q,C.d,C.e,0,C.j),C.h,q,q,new A.r(C.y,q,j,k,q,q,C.l),q,q,q,q,Q.ys,q,q,1/0),q),q))}else{j=r.x
i=k>j
if(i)k=j
j=i?1:0
g.push(new A.iL(new A.P(n,0,n,110),new A.ru(new A.pl(new B.d9R(r,m),k+j,!1,!0,!0,0,A.xG(),q),q),q))}}return A.u(q,E.oe(q,q,q,C.qj,g),C.h,C.M,q,q,q,q,q,q,q,q,q,q)},
azP(){var x=this,w=null,v=A.q(999),u=A.ah(C.f.j(0.15),1),t=A.u(w,O.ve,C.h,w,w,D.aKL,w,40,w,D.b5R,w,w,w,40),s=x.gPP(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.a1(A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),s,w,w,w,w,w,2,A.em(w,C.jW,w,C.e5,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ad(w,w,C.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new B.d9D(x),w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,C.l6,!0,C.ah,w,C.b1,w,w,w,w),1)],q)
if(x.gazB().length!==0)r.push(A.bd(w,w,w,w,D.bAY,w,w,new B.d9E(x),w,w,w,"Limpar busca",w))
v=A.a([A.a1(A.u(w,A.F(r,C.i,w,C.d,C.e,0,w),C.h,w,w,new A.r(C.D,w,u,v,w,w,C.l),w,54,w,w,w,w,w,w),1)],q)
if(x.as)C.c.v(v,A.a([C.N,D.dd1],q))
v.push(C.N)
u=x.as
t=u?C.d_:C.bk
v.push(A.cb(w,A.u(w,A.am(u?R.a3j:A6.pj,C.f,w,w,w,22),C.h,w,w,new A.r(t,w,w,w,w,w,C.af),w,54,w,w,w,w,w,54),C.E,!1,D.fhU,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbgo(),w,w,w,w,w,w,w,w,w,w,w,!1,C.at))
return A.F(v,C.i,w,C.d,C.e,0,w)}}
B.N3.prototype={
A(d){var x=null,w=C.bk.j(0.14),v=A.q(999),u=A.ah(C.bk.j(0.28),1)
return A.u(x,A.d(this.c,x,x,x,x,x,D.awd,x,x,x),C.h,x,x,new A.r(w,x,u,v,x,x,C.l),x,x,x,x,C.nJ,x,x,x)}}
B.b1R.prototype={
A(d){var x=null
return A.w(A.a([A.d("Buscar termo",x,x,x,x,x,A.ad(x,x,C.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.aN,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ad(x,x,C.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.n,x,C.d,C.e,0,C.j)}}
B.a2E.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=J.bK(k.d,new B.cny(k))
i=A.ka(i,6,i.$ti.i("L.E"))
x=A.I(i,A.M(i).i("L.E"))
i=A.ae(d,C.Y,y.w).w
w=k.c
v=w.b
u=y.p
t=A.u(j,A.F(A.a([A.a1(A.w(A.a([D.ekf,C.ai,A.d(v,j,j,j,j,j,N.awj,j,j,j)],u),C.n,j,C.d,C.e,0,C.j),1),A.bd(j,j,j,j,D.bzl,j,j,new B.cnz(k,d),j,j,j,"Copiar termo",j),A.bd(j,j,j,j,A_.et,j,j,new B.cnA(d),j,j,j,"Fechar",j)],u),C.i,j,C.d,C.e,0,j),C.h,j,j,D.aJV,j,j,j,j,D.b8I,j,j,1/0)
s=A.a([new B.N3(B.e2f(w.e),j)],u)
if(w.f)s.push(D.aBi)
r=w.x.length!==0
if(r)s.push(D.fuw)
s=A.a([A.cE(C.aG,s,C.aX,j,6,6)],u)
q=w.r
if(q.length!==0)C.c.v(s,A.a([C.a7,A.d("Tradu\xe7\xe3o: "+q,j,j,j,j,j,A.ad(j,j,C.f.j(0.82),j,j,j,j,j,j,j,j,15,C.bG,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],u))
s.push(C.J)
if(r)s.push(new B.aV0(w,j))
else s.push(D.ejB)
s.push(C.bp)
s.push(D.ems)
s.push(C.Z)
s.push(A.d(w.c,j,j,j,j,j,A.ad(j,j,C.f.j(0.9),j,j,j,j,j,j,j,j,16,j,j,j,j,1.65,!0,j,j,j,j,j,j,j,j),j,j,j))
w=w.d
if(w.length!==0){r=C.bk.j(0.1)
q=A.q(18)
p=A.ah(C.bk.j(0.25),1)
o=A.a([],y.B)
if(C.b.ca(w.toLowerCase(),v.toLowerCase())>=0)o.push(new B.aDC(C.b.ca(w.toLowerCase(),v.toLowerCase()),C.b.ca(w.toLowerCase(),v.toLowerCase())+v.length,C.cO))
C.c.v(s,A.a([C.iC,D.emX,C.Z,A.u(j,new B.aKp(w,o,A.ad(j,j,C.f.j(0.88),j,j,j,j,j,j,j,j,15,j,j,j,j,1.6,!0,j,j,j,j,j,j,j,j),j),C.h,j,j,new A.r(r,j,p,q,j,j,C.l),j,j,j,j,C.ee,j,j,j)],u))}if(x.length!==0){w=A.a([],u)
for(v=x.length,n=0;n<x.length;x.length===v||(0,A.J)(x),++n){m=x[n]
r=new A.ao(999,999)
l=new A.at(C.f.j(0.1),1,C.B,-1)
w.push(A.cb(j,A.u(j,A.d(m.b,j,j,j,j,j,C.iE,j,j,j),C.h,j,j,new A.r(C.D,j,new A.br(l,l,l,l),new A.aC(r,r,r,r),j,j,C.l),j,j,j,j,G.yk,j,j,j),C.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.cnB(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,C.at))}C.c.v(s,A.a([C.iC,D.eq9,C.z,A.cE(C.aG,w,C.aX,j,8,8)],u))}return new B.aZK(new A.aa(j,i.a.b*0.88,A.w(A.a([t,A.a1(A.bv(!0,j,s,j,j,D.b8J,j,j,C.C,!1),1)],u),C.i,j,C.d,C.e,0,C.j),j),j)}}
B.aZK.prototype={
A(d){return U.bAa(this.c,null)}}
B.aV0.prototype={
A(d){var x=$.cR()
return new A.q4(new B.cwC(this,x,A.ae(d,C.ak,y.w).w.ax),null,x,null)}}
B.aDC.prototype={}
B.aKp.prototype={
A(d){var x,w,v,u,t=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t.push(new B.Gu(u.a,u.b,u.c))}return new B.aaf(this.c,t,null,null,this.r,D.aWO,0.55,900,null)}}
B.Gu.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.Gu&&e.a===this.a&&e.b===this.b&&e.c.u(0,this.c)},
gG(d){return A.aU(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
B.aaf.prototype={
J(){return new B.al_(new A.dP(0,$.aB()),C.a_,A.ar(y.C),null,1,!1)}}
B.al_.prototype={
gCI(){var x,w,v,u,t=this,s=t.f
if(s===$){x=A.K(y.D,y.i)
for(w=t.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)x.n(0,w[u],1/0)
t.f!==$&&A.aW()
t.f=x
s=x}return s},
a2(){var x,w=this
w.a7()
x=w.mM(w.gbC3())
w.d!==$&&A.bQ()
w.d=x},
aI(d){var x,w,v,u,t,s=this
s.aS(d)
if(d.c!==s.a.c)s.gCI().a9(0)
x=s.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
w=x===!0
for(x=s.a.d,v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u){t=x[u]
s.gCI().bv(0,t,new B.cqe(w))}if(w){x=s.gCI()
x.cR(x,new B.cqf(s))}if(!w){x=s.d
x===$&&A.e()
x=x.a==null}else x=!1
if(x){s.y=C.a_
x=s.d
x===$&&A.e()
x.hc(0)}},
bC4(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=C.k.K((d.a-m.y.a)/1e6,0,0.05)
m.y=d
x=m.gCI()
w=A.I(new A.bz(x,A.M(x).i("bz<1>")),y.D)
v=w.length
u=!1
t=0
for(;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=m.bEJ(0,s)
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
aje(d){var x,w,v,u,t,s,r,q,p,o,n=this.r
if(n==null)return C.G_
x=A.a([],y.T)
for(w=n.xz(A.hF(C.au,C.m.K(d.a,0,this.a.c.length),C.m.K(d.b,0,this.a.c.length),!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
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
if(s)C.c.sam(x,C.c.gam(x).jH(o))
else x.push(o)}return x},
bEJ(d,e){return C.c.bZ(this.aje(e),0,new B.cq3())},
aG4(d){var x=this.r,w=x.fJ(d)
return x.b.a.c.kk(w)},
aNE(d){var x,w,v,u,t,s,r=this,q=r.w
if(q==null)return
x=r.aG4(d)
w=r.r.b.a.c.kk(new A.cz(q,C.au))
v=Math.min(w.a,x.a)
u=Math.max(w.b,x.b)
t=r.a
for(;;){if(!(u>v&&C.b.p(t.c[u-1]).length===0))break;--u}for(;;){if(!(v<u&&C.b.p(t.c[v]).length===0))break;++v}s=new B.Gu(v,u,t.w)
if(!s.u(0,r.x))r.l(new B.cq7(r,s))},
aG3(){var x,w=this,v=w.x
w.w=null
if(v==null)return
w.l(new B.cq5(w))
if(v.b<=v.a)return
w.gCI().n(0,v,1/0)
x=w.a.e
if(x!=null)x.$1(v)
if(!C.c.k(w.a.d,v))$.aO.p1$.push(new B.cq6(w,v))},
bUD(d){var x,w,v
for(x=this.a.d,w=A.a3(x).i("e0<1>"),x=new A.e0(x,w),x=new A.ba(x,x.gD(0),w.i("ba<au.E>")),w=w.i("au.E");x.t();){v=x.d
if(v==null)v=w.a(v)
if(C.c.aN(this.aje(v),new B.cq8(d))){x=this.a.f
if(x!=null)x.$1(v)
return}}},
m(){var x=this,w=x.d
w===$&&A.e()
w.m()
w=x.e
w.a4$=$.aB()
w.Y$=0
w=x.r
if(w!=null)w.m()
x.b9o()},
A(d){var x,w,v,u,t,s,r=this,q=null,p=d.a0(y.U)
if(p==null)p=C.hR
x=p.w.c2(r.a.r)
p=A.a([],y.s)
for(w=r.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=r.a.c
p.push(C.b.Z(s,C.m.K(t.a,0,s.length),C.m.K(t.b,0,r.a.c.length)))}w=r.a.c
p=p.length===0?q:"Highlighted: "+C.c.a5(p,"; ")
return A.b5(q,q,q,A.d8(new B.cqd(r,x)),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,p)}}
B.aTY.prototype={
aj(d,e){var x,w,v=this
for(x=v.b.gCI(),x=new A.bw(x,A.M(x).i("bw<1,2>")).gU(0);x.t();){w=x.d
v.aNG(d,w.a,w.b)}x=v.d
if(x!=null)v.aNG(d,x,1/0)
v.c.aj(d,C.G)},
aNG(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=$.as(),e=A.aD()
e.r=a0.c.j(this.e).gB(0)
for(x=A.h2(this.b.aje(a0),0,y.A),w=J.ag(x.a),x=x.b,v=new A.fP(w,x),u=y.v,f=f.r,t=a1;v.t();t=o){s=v.c
s=s>=0?new A.X(x+s,w.gC(w)):A.az(A.df())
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
q=new A.bo(f,C.a8,null,null,s)
s.push(new A.ci(k+j,m+i))
q.bD()
h=k+(p-k)/2
m=new A.eC(h,m-i,p+j,m)
s.push(m)
g=q.f
if(g!=null)m.bx(g)
q.bD()
p=new A.b2(p-j,n+i*0.5)
s.push(p)
m=q.f
if(m!=null)p.bx(m)
q.bD()
p=new A.eC(h,n+i,k-j,n)
s.push(p)
n=q.f
if(n!=null)p.bx(n)
q.bD()
p=new A.du()
s.push(p)
s=q.f
if(s!=null)p.bx(s)
q.bD()
d.b6(q,e)}},
bl(d){return!0}}
B.asF.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=A1.fn(x)
x=t.c
x.toString
w=A2.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(kt)","a9<~>()","~()","p(kt,kt)","U<c,@>(kt)","~(mL)","a2E(A)","~(kt)","~(aS)","C(Gu,O)","kt(U<c,@>)","N<kt>(c)","N<kt>(N<@>)","c(N<kt>)"])
B.e2g.prototype={
$1(d){return d.a===this.a},
$S:250}
B.e2h.prototype={
$0(){return new A.X(this.a,"Direito")},
$S:1467}
B.dOT.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dOS.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dOq.prototype={
$1(d){return d.aJ()},
$S:z+4}
B.d9v.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.d9q(x,d))},
$S:2}
B.d9q.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gPP().sd8(0,x)},
$S:0}
B.d9u.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.d9r(x,d))},
$S:2}
B.d9r.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gPP().sd8(0,x)},
$S:0}
B.d9t.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new B.d9s(w))
w.c.a0(y.q).f.aQ(A.cX(x,x,x,x,x,C.u,x,A.d(d,x,x,x,x,x,x,x,x,x),x,C.ab,x,x,x,x,x,x,x,x,x,x))},
$S:2}
B.d9s.prototype={
$0(){return this.a.as=!1},
$S:0}
B.d9w.prototype={
$0(){var x=this.a
return x.as=x.gagQ().b},
$S:0}
B.d9x.prototype={
$0(){return this.a.as=!1},
$S:0}
B.d9S.prototype={
$1(d){return this.a.aiO()},
$S:5}
B.d9l.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||C.m.a3(d,1000)===0)x.l(new B.d9k(x,d))},
$S:149}
B.d9k.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.d9m.prototype={
$0(){var x=this.b,w=this.a
x.aC3(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
B.d9n.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bE(x.d)},
$S:0}
B.d9o.prototype={
$0(){return this.a.e=!1},
$S:0}
B.d9p.prototype={
$0(){return this.b.t5(this.a.a)},
$S:3}
B.d9y.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
B.d9z.prototype={
$0(){var x=this.a
x.aC3(this.b)
x.e=!1},
$S:0}
B.d9A.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
B.d9H.prototype={
$2(d,e){return C.b.ac(d.y,e.y)},
$S:z+3}
B.d9F.prototype={
$1(d){var x
if(!B.eZ7(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return C.b.k(d.Q,x)},
$S:z+0}
B.d9G.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=C.m.ac((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:C.b.ac(d.y,e.y)},
$S:z+3}
B.d9g.prototype={
$1(d){return d.aW("String","dicionario_juridico_cliques_v1",C.R.bo(this.a.y,null))},
$S:544}
B.d9h.prototype={
$1(d){},
$S:13}
B.d9i.prototype={
$1(d){},
$S:13}
B.d9j.prototype={
$1(d){var x=this.a
return new B.a2E(this.b,x.d,new B.d9f(x),null)},
$S:z+6}
B.d9f.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.af(w,!1).aK(null)
x.ax3(d)},
$S:z+7}
B.d9N.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.d9O.prototype={
$0(){var x=this.a
return x.l(new B.d9M(x,this.b))},
$S:0}
B.d9M.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
B.d9P.prototype={
$1(d){var x=this.a
return x.l(new B.d9L(x,d))},
$S:27}
B.d9L.prototype={
$0(){var x=this.a
x.w=D.rw[this.b].a
x.x=24},
$S:0}
B.d9Q.prototype={
$2(d,e){var x=null
return A.u(x,x,C.h,x,x,new A.r(C.f.j(0.06),x,x,A.q(20),x,x,C.l),x,86,x,C.bl,x,x,x,x)},
$S:130}
B.d9R.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(X.MU,A.fv(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new B.d9J(p),q),q)
x=this.b[e]
o=A.q(20)
w=A.ah(C.f.j(0.08),1)
v=y.p
u=A.a([A.a1(A.d(x.b,q,q,q,q,q,Z.dM,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=C.bk.j(0.18)
r=A.q(999)
u.push(A.u(q,A.d(t.toUpperCase(),q,q,q,q,q,D.awd,q,q,q),C.h,q,q,new A.r(s,q,q,r,q,q,C.l),q,q,q,q,C.hc,q,q,q))}u=A.F(u,C.i,q,C.d,C.e,0,q)
t=A.d(x.c,q,2,C.x,q,q,A.ad(q,q,C.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new B.N3(B.e2f(x.e),q)],v)
if(x.f)s.push(D.aBi)
if(x.x.length!==0)s.push(D.fuv)
return new A.da(A.cb(q,A.u(q,A.w(A.a([u,C.ai,t,C.Z,A.cE(C.aG,s,C.aX,q,6,6)],v),C.n,q,C.d,C.e,0,C.j),C.h,q,q,new A.r(C.y,q,w,o,q,q,C.l),q,q,q,C.bl,C.ee,q,q,1/0),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.d9K(p,x),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q)},
$S:316}
B.d9J.prototype={
$0(){var x=this.a
return x.l(new B.d9I(x))},
$S:0}
B.d9I.prototype={
$0(){return this.a.x+=24},
$S:0}
B.d9K.prototype={
$0(){return this.a.ax3(this.b)},
$S:0}
B.d9D.prototype={
$1(d){var x=this.a
return x.l(new B.d9C(x,d))},
$S:2}
B.d9C.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
B.d9E.prototype={
$0(){var x=this.a
return x.l(new B.d9B(x))},
$S:0}
B.d9B.prototype={
$0(){var x=this.a
x.r=""
x.gPP().cl(0,C.bO)},
$S:0}
B.cny.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
B.cnz.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.oc(new A.mS(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dWK)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cnA.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cnB.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cwC.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gfg()
t=t==null?v:t.a
x=this.a
w=this.c?C.a_:C.eI
u=t==="dicionario:"+x.c.z?D.ddo:new A.aa(1/0,56,W.dd(A7.ka,D.fhL,D.eql,new B.cwA(x,u),A.c_(v,v,v,v,v,v,v,C.If,v,v,v,v,v,v)),D.fm6)
return new A.fc(u,w,v,C.ax,C.hw,new B.cwB(),A.hW(),v)},
$S:619}
B.cwB.prototype={
$2(d,e){var x=y.Y
return new A.dJ(e,!1,A.ly(C.v,d,null,new A.aZ(e,new A.aM(0.96,1,x),x.i("aZ<bq.T>"))),null)},
$S:64}
B.cwA.prototype={
$0(){var x=null,w=this.a.c
return this.b.kG(A.a([K.oX(x,x,x,C.bk,L.f8,x,x,!1,x,x,M.lv,"dicionario:"+w.z,!1,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+B.e2f(w.e),C.ew,w.b,C.eu,x,w.x)],y.u))},
$S:0}
B.cqe.prototype={
$0(){return this.a?1/0:0},
$S:177}
B.cqf.prototype={
$2(d,e){return!C.c.k(this.a.a.d,d)},
$S:z+9}
B.cq3.prototype={
$2(d,e){return d+(e.c-e.a)},
$S:1469}
B.cq7.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cq5.prototype={
$0(){return this.a.x=null},
$S:0}
B.cq6.prototype={
$1(d){var x=this.a
if(x.c!=null&&!C.c.k(x.a.d,this.b))x.l(new B.cq4(x,this.b))},
$S:5}
B.cq4.prototype={
$0(){return this.a.gCI().H(0,this.b)},
$S:0}
B.cq8.prototype={
$1(d){return d.d9(3).k(0,this.a)},
$S:226}
B.cqd.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.r
if(r!=null)r.m()
r=A.bB(t,t,t,t,t,t,t,t,t,this.b,s.a.c)
x=d.a0(y.I).w
w=A.bO(d,C.bq)
w=w==null?t:w.gbV()
v=A.lE(t,C.c6,t,t,t,r,C.ah,x,t,w==null?C.aM:w,C.bE)
v.Fo(e.b)
s.r=v
r=s.a
x=r.f==null?t:new B.cq9(s)
r=r.e==null?t:new B.cqa(s)
w=v.b
u=w.c
w=w.a.c
w=w.gbf(w)
return A.cb(C.bs,A.cF(t,t,t,new B.aTY(s,v,s.x,s.a.x,s.e),new A.al(u,w)),C.E,!0,t,t,t,t,t,t,t,t,t,s.gbC2(),new B.cqb(s),new B.cqc(s),r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,x,t,t,t,t,t,t,t,t,!1,C.at)},
$S:266}
B.cq9.prototype={
$1(d){return this.a.bUD(d.b)},
$S:59}
B.cqa.prototype={
$1(d){var x=this.a,w=d.b
x.w=x.aG4(w).a
x.aNE(w)
return null},
$S:229}
B.cqc.prototype={
$1(d){return this.a.aNE(d.b)},
$S:345}
B.cqb.prototype={
$1(d){return this.a.aG3()},
$S:342};(function aliases(){var x=B.asF.prototype
x.b9o=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"etI","ePG",10)
x(B,"etJ","eWA",11)
x(B,"f3k","eWz",12)
x(B,"f3j","eW6",13)
var u
w(u=B.apG.prototype,"gbgo","a_6",1)
v(u,"gaf7","bgX",5)
w(u,"gbCy","aiO",2)
w(u,"gbrl","Cd",1)
v(u=B.al_.prototype,"gbC3","bC4",8)
w(u,"gbC2","aG3",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.kt,B.aDC,B.Gu])
w(A.bA,[B.e2g,B.dOT,B.dOS,B.dOq,B.d9v,B.d9u,B.d9t,B.d9S,B.d9y,B.d9F,B.d9g,B.d9h,B.d9i,B.d9j,B.d9f,B.d9P,B.d9D,B.cny,B.cq6,B.cq8,B.cq9,B.cqa,B.cqc,B.cqb])
w(A.c7,[B.e2h,B.d9q,B.d9r,B.d9s,B.d9w,B.d9x,B.d9k,B.d9m,B.d9n,B.d9o,B.d9p,B.d9z,B.d9A,B.d9N,B.d9O,B.d9M,B.d9L,B.d9J,B.d9I,B.d9K,B.d9C,B.d9E,B.d9B,B.cnz,B.cnA,B.cnB,B.cwA,B.cqe,B.cq7,B.cq5,B.cq4])
w(A.Q,[B.zn,B.aaf])
w(A.Z,[B.apG,B.asF])
w(A.cn,[B.d9l,B.d9H,B.d9G,B.d9Q,B.d9R,B.cwC,B.cwB,B.cqf,B.cq3,B.cqd])
w(A.S,[B.N3,B.b1R,B.a2E,B.aZK,B.aV0,B.aKp])
v(B.al_,B.asF)
v(B.aTY,A.bx)
x(B.asF,A3.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"a2E":{"S":[],"h":[]},"zn":{"Q":[],"h":[]},"apG":{"Z":["zn"]},"N3":{"S":[],"h":[]},"b1R":{"S":[],"h":[]},"aZK":{"S":[],"h":[]},"aV0":{"S":[],"h":[]},"aKp":{"S":[],"h":[]},"aaf":{"Q":[],"h":[]},"al_":{"Z":["aaf"]},"aTY":{"bx":[],"aP":[]}}'))
var y=(function rtii(){var x=A.G
return{U:x("mj"),I:x("k5"),t:x("L<kt>"),u:x("o<jm>"),B:x("o<aDC>"),v:x("o<dG>"),T:x("o<ac>"),s:x("o<c>"),h:x("o<a0M>"),P:x("o<kt>"),x:x("o<Gu>"),p:x("o<h>"),y:x("N<kt>"),j:x("N<@>"),a:x("U<c,@>"),w:x("dc"),c:x("bH"),W:x("+(c,c)"),A:x("ac"),N:x("c"),b:x("kt"),D:x("Gu"),Y:x("aM<O>"),O:x("z<c>"),q:x("fC"),C:x("hw"),E:x("C"),i:x("O"),z:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aVW=new A.E(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,C.p)
D.a9P=x([C.oQ,C.bk,D.aVW],A.G("o<E>"))
D.c3v=new A.aY(C.a2,C.aE,C.O,D.a9P,null,null)
D.aJV=new A.r(null,null,null,C.jX,null,D.c3v,C.l)
D.c4w=new A.aY(C.aI,C.b2,C.O,D.a9P,C.dY,null)
D.aKE=new A.r(null,null,null,C.fd,null,D.c4w,C.l)
D.aKL=new A.r(C.bk,null,null,null,null,null,C.af)
D.aWO=new A.E(1,1,0.8470588235294118,0.30196078431372547,C.p)
D.b5R=new A.P(10,0,0,0)
D.b8I=new A.P(24,22,24,22)
D.b8J=new A.P(24,22,24,40)
D.aBl=new B.b1R(null)
D.baU=new A.aN(1,C.P,D.aBl,null)
D.bsY=new A.a7(C.aV,44,C.cO,null,null,null)
D.bx6=new A.a7(C.aV,30,F.Cp,null,null,null)
D.bzl=new A.a7(Y.a3a,null,C.f,null,null,null)
D.bAY=new A.a7(C.cQ,18,C.b8,null,null,null)
D.dEF=new A.X("em-alta","Em alta")
D.dF8=new A.X("latim","Latim")
D.dE6=new A.X("constitucional","Constitucional")
D.dE4=new A.X("civil","Civil")
D.dFH=new A.X("penal","Penal")
D.dDD=new A.X("processual-civil","Processual Civil")
D.dBs=new A.X("processual-penal","Processual Penal")
D.dGg=new A.X("trabalhista","Trabalhista")
D.dFh=new A.X("tributario","Tribut\xe1rio")
D.dDG=new A.X("administrativo","Administrativo")
D.dEq=new A.X("empresarial","Empresarial")
D.dE7=new A.X("consumidor","Consumidor")
D.dDH=new A.X("ambiental","Ambiental")
D.dCv=new A.X("previdenciario","Previdenci\xe1rio")
D.dEp=new A.X("eleitoral","Eleitoral")
D.dER=new A.X("internacional","Internacional")
D.dEf=new A.X("digital","Digital")
D.rw=x([D.dEF,T.SJ,D.dF8,D.dE6,D.dE4,D.dFH,D.dDD,D.dBs,D.dGg,D.dFh,D.dDG,D.dEq,D.dE7,D.dDH,D.dCv,D.dEp,D.dER,D.dEf],A.G("o<+(c,c)>"))
D.crG=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],y.s)
D.cAA=x([],y.P)
D.dd1=new A5.EG(C.cq,"Ouvindo no Dicion\xe1rio",null)
D.fff=new A.z("dicionario-player-termo",y.O)
D.ddo=new A.abJ(null,null,null,null,!0,0,D.fff)
D.aN1=new A.pL(!1,!1,C.bk,!0,90,!0,!0,null)
D.dyG=new A.dA(0,0,0,0,null,null,D.aN1,null)
D.dew={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dRk=new A.c0(D.dew,15,A.G("c0<c>"))
D.eit=new A.H("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dWK=new A.eu(D.eit,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.awd=new A.t(!0,C.cO,null,null,null,null,11,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejB=new A.H("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,V.mX,null,null,null,null,null,null,null,null)
D.e0L=new A.t(!0,F.Cp,null,null,null,null,10,C.T,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekf=new A.H("DICION\xc1RIO JUR\xcdDICO",null,D.e0L,null,null,null,null,null,null,null,null)
D.US=new A.t(!0,C.cO,null,null,null,null,13,C.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ems=new A.H("Defini\xe7\xe3o",null,D.US,null,null,null,null,null,null,null,null)
D.emX=new A.H("Exemplo pr\xe1tico",null,D.US,null,null,null,null,null,null,null,null)
D.eq9=new A.H("Termos relacionados",null,D.US,null,null,null,null,null,null,null,null)
D.eql=new A.H("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fhL=new A.z("dicionario-ouvir-termo",y.O)
D.fhU=new A.z("dicionario-busca-voz",y.O)
D.flw=new A.z("dicionario-alternancia-infinita",y.O)
D.fm6=new A.z("dicionario-botao-ouvir",y.O)
D.aBi=new B.N3("Latim",null)
D.fuv=new B.N3("Com narra\xe7\xe3o",null)
D.fuw=new B.N3("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.epV=null
$.e9Q=null})()};
(a=>{a["B36Q2WjzGEDQfkQZdyRDCybCJsc="]=a.current})($__dart_deferred_initializers__);