((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,V,W,O,X,Y,E,F,C={
eIZ(d,e,f,g,h){var x,w,v,u,t=null,s=e.length
if(B.m.a3(s,2)!==0)throw A.y(A.d4('"positions" length must be even.',t))
x=f.length
if(x*2!==s)throw A.y(A.d4('"positions" and "colors" lengths must match.',t))
s=B.H5.aO(g,new C.blm(e))
if(s)throw A.y(A.d4('"indices" values must be valid indices in the positions list.',t))
if(!B.RT.gae(e)){$.as()
w=J.e6b(B.iv.gcT(f),f.byteOffset,x)
s=$.eDU()[d.a]
x=$.dV.c0()
v=w
u=new A.ayE(A.l_(x,"MakeVertices",[s,e,null,v,g]))}else u=t
return C.eIY(u)},
eIY(d){var x=new C.blk(d)
x.bc5(d)
return x},
blk:function blk(d){this.a=d
this.b=$
this.c=!1},
blm:function blm(d){this.a=d},
bll:function bll(){},
c1z:function c1z(d,e){this.a=d
this.b=e},
f28(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
f2D(d){var x,w,v,u,t,s=A.J(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.K)(d),++w){v=d[w].hT()
u=""+v.gea()+"-"+B.b.aQ(B.m.q(v.gek()),2,"0")+"-"+B.b.aQ(B.m.q(v.geF()),2,"0")
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}x=s.$ti.i("bx<1,2>")
x=A.eO(new A.bx(s,x),new C.dV7(),x.i("M.E"),y.b)
t=A.I(x,A.N(x).i("M.E"))
B.c.bg(t,new C.dV8())
return t},
dZg(d,e,f){if(e!=null)return e
return E.xO(f)},
dXB(){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p
var $async$dXB=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
x=3
return A.b(p.a1("noticias_juridicas").av(0,"data_publicacao").oN("data_publicacao","is",null).bi(0,"data_publicacao",!1).c4(800).aB(0,B.bd),$async$dXB)
case 3:u=e
t=A.a([],y.g)
for(p=J.dA(u,y.P),s=A.N(p),p=new A.b9(p,p.gD(p),s.i("b9<b7.E>")),s=s.i("b7.E");p.t();){r=p.d
r=J.r(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.p(J.a_(r))
q=A.em(r==null?"":r)
if(q!=null)t.push(q)}v=C.f2D(t)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dXB,w)},
erG(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b3().b
s===$&&A.e()
x=s.a1("noticias_juridicas").av(0,d).bi(0,t,!1)
s=f==null
if(!s)x=x.a8("fonte",f)
if(e.length!==0){w=A.Eb(e+"T00:00:00")
v=w.eR(864e8)
u=x.aut(t,w.d5().ce()).cjG(t,v.d5().ce())
x=u.c4(s?24:12)}else x=x.c4(s?12:8)
return x.aB(0,B.bd)},
b71(d){return C.f4e(d)},
f4e(d){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b71=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.afb[m]
J.b6(s,C.erG("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.e_(s,!1,y.z),$async$b71)
case 7:q=a0
p=A.a([],y.t)
for(s=J.af(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.e0(p,J.dA(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.erG("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$b71)
case 8:n=a0
i=J.dA(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bI(g,E.evX(),y.U).bI(0,new C.dXS())
p=s.$ti.i("X<M.E>")
h=A.I(new A.X(s,new C.dXT(A.ar(y.N)),p),p.i("M.E"))
B.c.bg(h,new C.dXU())
v=h
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b71,w)},
dXy(d){return C.f48(d)},
f48(d){var x=0,w=A.m(y.u),v,u,t,s,r
var $async$dXy=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=$.b3().b
s===$&&A.e()
r=J
x=3
return A.b(s.a1("noticias_juridicas").av(0,"conteudo_md").a8("id",d.gWa()).c4(1).aB(0,B.bd),$async$dXy)
case 3:u=r.dA(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.f28(J.r(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dXy,w)},
eQR(d){return new C.Lt(d,null)},
eSO(d,e){return new C.zP(e,d,null)},
we:function we(d,e){this.a=d
this.b=e},
dV7:function dV7(){},
dV8:function dV8(){},
dXS:function dXS(){},
dXT:function dXT(d){this.a=d},
dXU:function dXU(){},
Lt:function Lt(d,e){this.c=d
this.a=e},
apZ:function apZ(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=!0
_.z=_.y=!1
_.Q=h
_.as=i
_.at=j
_.c=_.a=null},
dcK:function dcK(d){this.a=d},
dcL:function dcL(d,e){this.a=d
this.b=e},
dcM:function dcM(d){this.a=d},
dcN:function dcN(d,e){this.a=d
this.b=e},
dcH:function dcH(d){this.a=d},
dcI:function dcI(d,e){this.a=d
this.b=e},
dcJ:function dcJ(d){this.a=d},
dcF:function dcF(d,e,f){this.a=d
this.b=e
this.c=f},
dcD:function dcD(){},
dcE:function dcE(){},
dcG:function dcG(d,e){this.a=d
this.b=e},
dcU:function dcU(d,e){this.a=d
this.b=e},
dcv:function dcv(d,e,f){this.a=d
this.b=e
this.c=f},
dcs:function dcs(d,e){this.a=d
this.b=e},
dcu:function dcu(d){this.a=d},
dct:function dct(d){this.a=d},
dcZ:function dcZ(d,e){this.a=d
this.b=e},
dcB:function dcB(d){this.a=d},
dcA:function dcA(d){this.a=d},
dcz:function dcz(d,e){this.a=d
this.b=e},
dcy:function dcy(d,e){this.a=d
this.b=e},
dcx:function dcx(d,e){this.a=d
this.b=e},
dcw:function dcw(d,e){this.a=d
this.b=e},
dcQ:function dcQ(){},
dcR:function dcR(d,e){this.a=d
this.b=e},
dcO:function dcO(d,e){this.a=d
this.b=e},
dcW:function dcW(d){this.a=d},
dcV:function dcV(d){this.a=d},
dcY:function dcY(){},
dcX:function dcX(d){this.a=d},
dcC:function dcC(d){this.a=d},
dcP:function dcP(d,e){this.a=d
this.b=e},
dcT:function dcT(d,e){this.a=d
this.b=e},
dcS:function dcS(d,e){this.a=d
this.b=e},
TS:function TS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSa:function aSa(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
cmk:function cmk(d,e){this.a=d
this.b=e},
cml:function cml(d){this.a=d},
cmm:function cmm(d){this.a=d},
cmn:function cmn(d){this.a=d},
zP:function zP(d,e,f){this.c=d
this.d=e
this.a=f},
aLL:function aLL(){this.d=0
this.c=this.a=null},
c1Q:function c1Q(){},
c1U:function c1U(d){this.a=d},
c1R:function c1R(d,e){this.a=d
this.b=e},
c1T:function c1T(d){this.a=d},
c1S:function c1S(){},
azo:function azo(d){this.a=d},
aby:function aby(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
H5:function H5(d){var _=this
_.a=d
_.c=_.b=0
_.d=!0},
alY:function alY(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.ma$=f
_.wQ$=g
_.oC$=h
_.F2$=i
_.b3$=j
_.b1$=k
_.bS$=l
_.b5$=m
_.c=_.a=null},
cup:function cup(d,e){this.a=d
this.b=e},
cuo:function cuo(){},
cuq:function cuq(d){this.a=d},
cur:function cur(d){this.a=d},
aON:function aON(d,e,f){this.b=d
this.c=e
this.a=f},
c9d:function c9d(d,e,f){this.a=d
this.b=e
this.c=f},
atc:function atc(){},
b4c:function b4c(){}},D,Z,K,A_,A0,A1,A2,A3,A4,P,A5,A6,A7,Q,L,R,H,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,S,Ag,I,M,Ah,T,Ai,Aj,Ak,Al,U,G,Am
J=c[1]
A=c[0]
B=c[2]
N=c[776]
V=c[771]
W=c[97]
O=c[784]
X=c[777]
Y=c[534]
E=c[148]
F=c[770]
C=a.updateHolder(c[41],C)
D=c[769]
Z=c[104]
K=c[719]
A_=c[767]
A0=c[774]
A1=c[773]
A2=c[723]
A3=c[405]
A4=c[678]
P=c[555]
A5=c[317]
A6=c[470]
A7=c[775]
Q=c[783]
L=c[570]
R=c[473]
H=c[354]
A8=c[781]
A9=c[169]
Aa=c[320]
Ab=c[319]
Ac=c[747]
Ad=c[506]
Ae=c[318]
Af=c[213]
S=c[499]
Ag=c[553]
I=c[422]
M=c[136]
Ah=c[780]
T=c[574]
Ai=c[772]
Aj=c[651]
Ak=c[281]
Al=c[779]
U=c[782]
G=c[547]
Am=c[778]
C.blk.prototype={
bc5(d){var x=this,w=x.a
if(w!=null){w=A.aLe(x,w,"Vertices",new C.bll(),y.J)
x.b!==$&&A.bR()
x.b=w}else{x.b!==$&&A.bR()
x.b=null}},
gVi(){if(this.c)throw A.y(A.aX("Attempted to use a disposed Vertices."))
return this.a},
m(){if(this.c)return
var x=this.b
x===$&&A.e()
if(x!=null)x.m()
this.c=!0}}
C.c1z.prototype={
P(){return"VertexMode."+this.b}}
C.we.prototype={}
C.Lt.prototype={
J(){var x=y.N
return new C.apZ(D.cAT,F.Ga,K.QC,F.n3,A.ar(x),A.J(x,y.y),A.iD(0,!0,null,null))}}
C.apZ.prototype={
a2(){this.a7()
this.pl()
this.Cs()},
m(){this.at.m()
this.a_()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dcK(s))
u=4
s.a.toString
x=7
return A.b(C.dXB(),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dcL(s,r))
x=8
return A.b(s.HA(),$async$pl)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.dcM(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(Z.b72(),$async$pl)
case 13:q=e
if(s.c!=null)s.l(new C.dcN(s,q))
u=2
x=12
break
case 10:u=9
l=t.pop()
p=A.a2(l)
o=A.ak(l)
x=12
break
case 9:x=2
break
case 12:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pl,w)},
HA(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$HA=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dcH(s))
u=4
s.a.toString
x=7
return A.b(C.b71(C.dZg(s.d,s.r,new A.aD(Date.now(),0,!1))),$async$HA)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dcI(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.dcJ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$HA,w)},
Cs(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Cs=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$Cs)
case 7:r=a4
q=A.bh(J.r(r.a,"noticias_read_v1"))
p=A.bh(J.r(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.dcF(s,q,p))
u=2
x=6
break
case 4:u=3
a1=t.pop()
o=A.a2(a1)
n=A.ak(a1)
x=6
break
case 3:x=2
break
case 6:u=9
d=$.b3().b
d===$&&A.e()
a0=d.gaP().e.a
m=a0==null?null:a0.r
if(m==null){x=1
break}x=12
return A.b(d.a1("posts_resumidos_vistos").av(0,"post_id, visto").a8("user_id",m.a).aB(0,B.bd),$async$Cs)
case 12:l=a4
k=A.c8(s.as,y.N,y.y)
j=k
for(k=J.dA(l,y.P),d=A.N(k),k=new A.b9(k,k.gD(k),d.i("b9<b7.E>")),d=d.i("b7.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.r(i,"post_id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.bn(j,a0,J.E(J.r(i,"visto"),!0))}x=13
return A.b(A.bi(),$async$Cs)
case 13:h=a4
x=14
return A.b(h.aN("String","vacatio:posts_resumidos_vistos",B.R.bo(j,null)),$async$Cs)
case 14:if(s.c!=null)s.l(new C.dcG(s,j))
u=2
x=11
break
case 9:u=8
a2=t.pop()
g=A.a2(a2)
f=A.ak(a2)
x=11
break
case 8:x=2
break
case 11:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cs,w)},
aHx(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gWa())},
Qm(d){return this.bGW(d)},
bGW(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Qm=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aHx(d)){x=1
break}s.l(new C.dcU(s,d))
u=4
x=7
return A.b(A.bi(),$async$Qm)
case 7:r=f
o=s.Q
o=A.I(o,A.N(o).c)
x=8
return A.b(r.aN("String","noticias_read_v1",B.R.bo(o,null)),$async$Qm)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.ak(m)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qm,w)},
Cr(d){return this.bgM(d)},
bgM(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Cr=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.dcv(s,d,j))
u=4
x=7
return A.b(A.bi(),$async$Cr)
case 7:r=f
x=8
return A.b(r.aN("String","vacatio:posts_resumidos_vistos",B.R.bo(s.as,null)),$async$Cr)
case 8:k=$.b3().b
k===$&&A.e()
n=k.gaP().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a1("posts_resumidos_vistos").hD(A.a7(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aD(Date.now(),0,!1).d5().ce()],y.N,y.K),"user_id,post_id"),$async$Cr)
case 9:u=2
x=6
break
case 4:u=3
i=t.pop()
p=A.a2(i)
o=A.ak(i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cr,w)},
bez(d){var x,w=null
this.Qm(d)
x=this.c
x.toString
A.dL(B.K,w,new C.dcs(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aDO(d){var x=this.as.h(0,d.a)
if(x!==!0)this.Cr(d)
x=this.c
x.toString
Ak.HM(B.L,!1,"Fechar post",x,new C.dcu(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ad(d,B.Y,y.w).w.a.a,s=t>=1024?32:24,r=A.bb(u,A.an(B.eh,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.df.j(0.2),p=A.q(999),o=y.p
p=A.v(u,new A.aL(B.Q,u,B.X,B.u,A.a([D.dys,V.arW,r,new A.B(B.uK,new A.bL(B.a2,u,u,new A.b8(Ai.tW,A.w(A.a([D.bzI,B.M,A.v(u,D.emz,B.h,u,u,new A.t(q,u,A.ai(B.cO.j(0.35),1),p,u,u,B.l),u,u,u,u,L.uD,u,u,u),B.M,D.ej4,B.Z,new A.q5(A.G(A.a([A.v(u,u,B.h,u,u,new A.t(B.cO.j(0.6),u,u,A.q(999),u,u,B.l),u,u,u,u,u,u,u,2),B.ae,D.baL],o),B.as,u,B.d,B.e,0,u),u)],o),B.n,u,B.ap,B.e,0,B.j),u),u),u)],o),u),B.a1,u,D.aJJ,D.aK9,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.c_(v.d))B.c.v(q,A.a([v.bmJ(),B.aR],o))
x=C.dZg(v.d,v.r,new A.aD(Date.now(),0,!1))
r=A.G(A.a([A.v(u,u,B.h,u,u,new A.t(B.df,u,u,A.q(999),u,u,B.l),u,20,u,u,u,u,u,3),B.ae,D.eoW],o),B.i,u,B.d,B.e,0,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.Eb(x+"T00:00:00")
w="Not\xedcias de "+(A1.rJ[B.m.a3(A.n2(w),7)]+", "+A.dm(w)+" de "+B.jG[A.cK(w)-1])}w=A.a([A.a1(A.w(A.a([r,B.aa,new A.B(D.a18,A.d(w,u,u,u,u,u,D.B7,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.j),1)],o)
v.a.toString
q.push(A.G(w,B.n,u,B.d,B.e,0,u))
q.push(B.a8)
q.push(v.buG())
q.push(B.J)
q.push(v.bxj(t))
if(J.c_(v.f))B.c.v(q,A.a([D.dVF,v.bSu()],o))
return A.v(u,A.bw(!0,u,A.a([p,new A.B(new A.P(s,20,s,48),A.aQ(new A.b8(A0.KO,A.w(q,B.as,u,B.d,B.e,0,B.j),u),u,u,u),u)],o),u,u,B.W,u,u,B.C,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bmJ(){var x,w,v,u=this,t=null,s=E.xO(new A.aD(Date.now(),0,!1)),r=C.dZg(u.d,u.r,new A.aD(Date.now(),0,!1)),q=u.aN5(A7.yF,-320),p=y.p,o=A.a([u.bjP(r.length===0)],p)
for(x=J.af(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aW,u.buI(w,r===v,v===s)],p))}return A.G(A.a([D.bwJ,B.N,q,B.N,A.a1(A.dp(A.G(o,B.i,t,B.d,B.e,0,t),u.at,B.E,t,t,t,t,!1,B.a9),1),B.N,u.aN5(B.c3,320)],p),B.i,t,B.d,B.e,0,t)},
aN5(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.b4(!1,B.H,!0,x,A.aG(!1,x,!0,new A.aa(28,28,A.an(d,D.oM,x,x,x,16),x),B.bb,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcZ(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hA(0,new A.av(v,1,B.B,-1)),x,x,B.T)},
bjP(d){var x=null,w=d?B.bl:B.y,v=A.q(12),u=A.q(12),t=A.q(12),s=A.ai(d?B.df:B.f.j(0.08),1)
return A.b4(!1,B.H,!0,v,A.aG(!1,u,!0,A.v(x,A.d("TODAS",x,x,x,x,x,A.ae(x,x,d?B.f:D.oM,x,x,x,x,x,x,x,x,11,x,x,B.V,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.t(x,x,s,t,x,x,B.l),x,x,x,x,B.hy,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcB(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.T)},
buI(d,e,f){var x,w,v,u,t=null,s=A.Eb(d.a+"T00:00:00"),r=e?B.bl:B.y,q=A.q(12),p=A.q(12),o=A.q(12),n=A.ai(e?B.df:B.f.j(0.08),1),m=f?"HOJE":N.PX[B.m.a3(A.n2(s),7)]
m=A.d(m,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bD(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f:B.cO,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.dm(s))
w=X.aal[A.cK(s)-1]
x=A.z8(B.c6,t,t,t,B.ep,t,t,!0,t,A.bD(A.a([x,A.bD(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ah,t,t,B.aM,B.bE)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.w(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.i,t,B.d,B.F,0,B.j)],u)
if(f&&!e)u.push(D.dyT)
return A.b4(!1,B.H,!0,q,A.aG(!1,p,!0,A.v(t,new A.aL(B.Q,t,B.X,B.h,u,t),B.h,t,D.aJH,new A.t(t,t,n,o,t,t,B.l),t,t,t,t,Am.fv,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dcz(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.T)},
buG(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a8F[x]
B.c.v(t,A.a([this.buH(w,J.bN(this.e,E.b9Q(w)).gD(0)),B.N],u))}return A.dp(A.G(t,B.i,v,B.d,B.e,0,v),v,B.E,D.fgy,v,v,v,!1,B.a9)},
buH(d,e){var x,w,v=null,u=this.w===d,t=u?B.bl:B.y,s=A.q(999),r=A.q(999),q=A.q(999),p=A.ai(u?B.df:B.f.j(0.1),1),o=E.awP(d)
o=A.d(o,v,v,v,v,v,A.ae(v,v,u?B.f:D.oM,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.q(999)
return A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(v,A.G(A.a([o,B.aW,A.v(v,A.d(""+e,v,v,v,v,v,A.ae(v,v,u?B.f:G.iN,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.t(x,v,v,w,v,v,B.l),v,v,v,v,N.yu,v,v,v)],y.p),B.i,v,B.d,B.F,0,v),B.h,v,D.aJx,new A.t(v,v,p,q,v,v,B.l),v,v,v,v,B.qY,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.dcx(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.T)},
bxj(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bB(p.e))return A.ol(o,B.E,new A.kX(d>=1280?4:3,16,16,1,262),new C.dcQ(),8,o,o,B.d6,!0)
x=p.w
w=p.e
if(x===F.n3)v=E.exa(w)
else{x=J.bN(w,E.b9Q(x))
v=A.I(x,x.$ti.i("M.E"))}x=p.y
if(x||v.length===0){w=A.q(16)
u=A.ai(D.LL,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.n3)x="Nenhuma not\xedcia de "+E.awP(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dZg(p.d,p.r,new A.aD(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,Al.aww,B.I,o,o)
t=B.bl.j(0.2)
s=A.q(999)
r=A.q(999)
q=A.q(999)
return A.v(o,A.w(A.a([D.aRb,B.J,D.a5h,B.z,x,B.z,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(o,D.enj,B.h,o,o,new A.t(o,o,A.ai(B.df.j(0.35),1),q,o,o,B.l),o,o,o,o,B.lo,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbuJ(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.T)],y.p),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(B.y,o,u,w,o,o,B.l),o,o,o,o,F.a1N,o,o,o)}x=v.length
return A.ol(o,B.E,new A.kX(d>=1280?4:3,16,16,1,262),new C.dcR(p,v),x,o,o,B.d6,!0)},
bmZ(d){var x,w,v,u,t=null,s=this.aHx(d),r=A.q(16),q=A.q(16),p=A.q(16),o=A.ai(D.LL,1),n=E.e_U(E.HK(d.d,d.r,d.f),720,A.v(t,D.aRi,B.h,t,t,D.aKv,t,t,t,t,t,t,t,t)),m=B.D.j(0.75),l=A.q(999),k=A.ai(B.f.j(0.15),1)
l=A.bb(t,A.v(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.e5l,t,t,t),B.h,t,t,new A.t(m,t,k,l,t,t,B.l),t,t,t,t,L.uD,t,t,t),t,t,10,t,10,t)
m=s?B.ao.j(0.2):B.D.j(0.6)
k=A.q(999)
x=A.ai(s?H.bF.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bws)
else v.push(A.v(t,t,B.h,t,t,F.XJ,t,6,t,t,t,t,t,6))
v.push(B.bC)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ae(t,t,s?I.fO:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.b4(!1,B.H,!0,r,A.aG(!1,q,!0,A.v(t,A.w(A.a([new A.aa(t,160,new A.aL(B.Q,t,B.bL,B.u,A.a([n,l,A.bb(t,A.v(t,A.G(v,B.i,t,B.d,B.F,0,t),B.h,t,t,new A.t(m,t,x,k,t,t,B.l),t,t,t,t,P.f6,t,t,t),t,t,t,10,10,t)],w),t),t),A.a1(new A.B(B.ac,A.w(A.a([A.a1(A.d(d.b,t,3,B.x,t,t,Ah.axI,t,t,t),1),A.G(A.a([D.bBh,B.bC,A.d(B.b.aQ(B.m.q(A.dm(u)),2,"0")+" de "+A8.zc[A.cK(u)-1],t,t,t,t,t,D.ecl,t,t,t),B.bK,D.btS],w),B.i,t,B.d,B.e,0,t)],w),B.n,t,B.d,B.e,0,B.j),t),1)],w),B.as,t,B.d,B.e,0,B.j),B.a1,t,t,new A.t(t,t,o,p,t,t,B.l),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dcO(this,d),t,t,t,t,t,t,t),B.h,B.y,0,t,t,t,t,t,B.T)},
bSu(){var x=this,w=null,v=y.p,u=A.a1(A.w(A.a([A.G(A.a([A.v(w,w,B.h,w,w,new A.t(B.o,w,w,A.q(999),w,w,B.l),w,20,w,w,w,w,w,3),B.ae,D.eji],v),B.i,w,B.d,B.e,0,w),B.aa,D.dmE],v),B.n,w,B.d,B.e,0,B.j),1),t=B.f.j(0.1),s=A.q(999),r=A.q(999),q=A.q(999),p=A.ai(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,R.fl,w,w,w)
u=A.a([A.G(A.a([u,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(w,A.G(A.a([n,B.bC,A.an(o?Ac.rb:B.c3,B.f,w,w,w,14)],v),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(w,w,p,q,w,w,B.l),w,w,w,w,B.fg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dcW(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T)],v),B.n,w,B.d,B.e,0,w),B.J],v)
if(x.z)for(t=J.af(x.f);t.t();)B.c.v(u,A.a([x.bG1(t.gC(t)),B.Z],v))
else u.push(new A.aa(w,372,A5.fZ(!0,180,w,new C.dcX(x),J.am(x.f),w,w,w,w,B.a9,new C.dcY(),!1),w))
return A.w(u,B.as,w,B.d,B.e,0,B.j)},
aAg(d,e){var x,w=null,v=d.d
if(!B.b.R(v,"http")){x=d.e
v=x.length!==0&&B.b.R(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.v(w,D.aRQ,B.h,B.y,w,w,w,e,w,w,w,w,w,w)
return A.i0(v,B.v,720,new C.dcC(e),B.b3,!1,e,w,w,w,w,B.cl,1/0)},
blW(d){return this.aAg(d,null)},
bn2(d){var x,w,v,u=null,t=A.q(16),s=A.ai(B.f.j(0.12),1),r=y.p,q=A.a([this.blW(d)],r)
if(d.gaZM()>1){x=B.D.j(0.75)
w=A.q(999)
v=A.ai(B.f.j(0.15),1)
q.push(A.bb(u,A.v(u,A.G(A.a([D.bx_,B.bC,A.d(""+d.gaZM(),u,u,u,u,u,A6.lL,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.t(x,u,v,w,u,u,B.l),u,u,u,u,B.fu,u,u,u),u,u,u,10,10,u))}t=A.a([A.v(u,new A.aL(B.Q,u,B.bL,B.u,q,u),B.a1,u,u,new A.t(B.y,u,s,t,u,u,B.l),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.x,u,u,B.h4,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.x,u,u,D.e5t,u,u,u))
return new A.aa(260,u,A.aG(!1,u,!0,A.w(t,B.n,u,B.d,B.e,0,B.j),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.dcP(this,d),u,u,u,u,u,u,u),u)},
bG1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.q(16)
x=A.q(16)
w=A.q(16)
v=A.ai(B.f.j(0.1),1)
u=A.q(12)
t=A.ai(B.f.j(0.1),1)
u=A.v(j,k.aAg(d,80),B.a1,j,j,new A.t(B.y,j,t,u,j,j,B.l),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.x,j,j,S.e9,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aN,A.d(r,j,1,B.x,j,j,D.B7,j,j,j)],t))
s=A.a1(A.w(s,B.n,j,B.d,B.e,0,B.j),1)
r=h?B.ao.j(0.2):B.f.j(0.05)
q=A.q(999)
p=A.q(999)
o=A.q(999)
n=A.ai(h?H.bF.j(0.5):B.f.j(0.15),1)
m=h?B.d5:A2.yQ
m=A.an(m,h?H.bF:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.b4(!1,B.H,!0,i,A.aG(!1,x,!0,A.v(j,A.G(A.a([u,B.cd,s,B.U,A.b4(!1,B.H,!0,q,A.aG(!1,p,!0,A.v(j,A.G(A.a([m,B.aW,A.d(l,j,j,j,j,j,A.ae(j,j,h?I.fO:A.dD(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.t(j,j,n,o,j,j,B.l),j,j,j,j,B.fg,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dcS(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.T)],t),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.t(j,j,v,w,j,j,B.l),j,j,j,j,B.hc,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dcT(k,d),j,j,j,j,j,j,j),B.h,B.y,0,j,j,j,j,j,B.T)}}
C.TS.prototype={
J(){return new C.aSa()},
c1r(d){return this.e.$1(d)}}
C.aSa.prototype={
a2(){this.a7()
this.pl()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.c1r(q.c),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cmk(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cml(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pl,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ad(d,B.Y,y.w).w,q=s.f,p=y.p,o=A.a([E.e_U(E.HK(s.d,s.r,q),1080,A.v(t,D.aS1,B.h,t,t,D.aLn,t,t,t,t,t,t,t,t)),D.b2T],p),n=B.df.j(0.2),m=A.q(999),l=A.ai(B.cO.j(0.35),1)
m=A.v(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.e1_,t,t,t),B.h,t,t,new A.t(n,t,l,m,t,t,B.l),t,t,t,t,L.uD,t,t,t)
l=B.ao.j(0.2)
n=A.q(999)
x=A.ai(H.bF.j(0.5),1)
u.a.toString
w=A.an(B.dI,I.fO,t,t,t,12)
v=s.w
v=A.a([A.cF(B.aG,A.a([m,A.v(t,A.G(A.a([w,B.bC,A.d("LIDO",t,t,t,t,t,A.ae(t,t,A.dD(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.i,t,B.d,B.F,0,t),B.h,t,t,new A.t(l,t,x,n,t,t,B.l),t,t,t,t,P.f6,t,t,t),A.G(A.a([D.btM,B.bC,A.d(B.b.aQ(B.m.q(A.dm(v)),2,"0")+" de "+B.jG[A.cK(v)-1]+" de "+A.cP(v),t,t,t,t,t,D.B7,t,t,t)],p),B.i,t,B.d,B.F,0,t)],p),B.fn,t,8,8),B.J,A.d(s.b,t,t,t,t,t,D.e4_,t,t,t),B.J],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.agO(n,16,t))
else if(u.e)v.push(D.eml)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.e5f,t,t,t))}if(B.b.R(q,"http"))B.c.v(v,A.a([B.aR,A.b4(!1,B.H,!0,A.q(12),A.aG(!1,A.q(12),!0,D.dm4,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cmm(s),t,t,t,t,t,t,t),B.h,B.bl,0,t,t,t,t,t,B.T)],p))
v.push(B.bp)
q=A.bw(!0,t,A.a([new A.aa(t,224,new A.aL(B.Q,t,B.bL,B.u,o,t),t),new A.B(B.c1,A.w(v,B.n,t,B.d,B.e,0,B.j),t)],p),t,t,B.W,t,t,B.C,!0)
o=B.D.j(0.6)
n=B.f.j(0.2)
return new A.bL(B.aY,t,t,A.v(t,new A.aL(B.Q,t,B.X,B.u,A.a([q,A.bb(t,A.b4(!1,B.H,!0,t,A.aG(!1,t,!0,D.av2,B.bb,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cmn(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hA(0,new A.av(n,1,B.B,-1)),t,t,B.T),t,t,t,16,16,t)],p),t),B.a1,t,new A.aF(0,672,0,r.a.b*0.92),D.aKo,t,t,t,t,t,t,t,t),t)}}
C.zP.prototype={
J(){return new C.aLL()}}
C.aLL.prototype={
gbLg(){var x=this.a.c.e,w=A.a3(x).i("X<1>"),v=A.I(new A.X(x,new C.c1Q(),w),w.i("M.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.R(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbLg(),t=y.p,s=A.a([A.d(v.b,w,1,B.x,w,w,S.e9,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.x,w,w,D.e5h,w,w,w))
s=A.a1(A.w(s,B.n,w,B.d,B.e,0,B.j),1)
r=B.f.j(0.1)
t=A.a([A.v(w,A.G(A.a([s,B.U,A.b4(!1,B.H,!0,w,A.aG(!1,w,!0,D.av2,B.bb,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.bb,w,w,B.T)],t),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKx,w,w,w,w,D.b6V,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fL(B.f.j(0.12),w,w,w,3,(r+1)/s,U.WN))}s=u.length
t.push(A.a1(s===0?D.aRf:A.Zq(B.u,w,new C.c1T(u),s,w,new C.c1U(x),B.a9),1))
s=u.length
if(s>1)t.push(new A.B(D.b5Y,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.B7,w,w,w),w))
return A.b4(!1,B.H,!0,w,A.w(t,B.i,w,B.d,B.e,0,B.j),B.h,K.CP,0,w,w,w,w,w,B.T)}}
C.azo.prototype={
A(d){return new C.aby(5,15,170,1,0.55,!1,B.cO,U.ZJ,B.oT,D.e61,null)}}
C.aby.prototype={
J(){return new C.alY(A.J(y.S,y.G),A.a([],y.f),new A.dz(0,$.aA()),0,null,B.a_,A.ar(y.v),null,1,!1)}}
C.H5.prototype={}
C.alY.prototype={
gKs(){return this.a.f>0||this.e.a!==0||this.f.length!==0},
aI(d){var x,w=this
w.aT(d)
x=w.a.c
if(d.c!==x)w.d=M.e9w(x)
w.nY()},
or(d,e){var x,w,v=this
v.r=v.r+e*v.a.f
x=new C.cup(v,e)
w=v.e
new A.bp(w,A.N(w).i("bp<2>")).ar(0,x)
w=v.f
B.c.ar(w,x)
B.c.cR(w,new C.cuo())},
bGl(d){var x,w,v=this,u=v.e.H(0,d.gcq())
if(u==null)return
x=v.f
u.d=!1
x.push(u)
w=v.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)B.c.a9(x)
v.nY()},
A(d){var x=this,w=null,v=x.gbGk(),u=x.a
u.toString
return new A.eM(!0,A.qa(B.bs,new A.dc(A.cH(w,w,w,new C.aON(x,u,x.ma$),B.Al),w),w,v,new C.cuq(x),w,new C.cur(x),w,w,v),w)}}
C.aON.prototype={
aj(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a5.gae(0))return
x=a5.a
w=a5.b
a4.c.clipRect(A.hy(new A.ac(0,0,0+x,0+w)),$.lL()[1],!0)
v=B.k.eu(x/5)+1
u=B.k.eu(w/5)+1
t=new Float32Array(v*u)
x=a3.b
w=x.e
w=A.I(new A.bp(w,A.N(w).i("bp<2>")),y.G)
B.c.v(w,x.f)
s=1/a3.c.e
r=x.r*0.11
for(q=r*1.5,p=y.S,o=0;o<u;++o)for(n=o*v,m=o*5,l=0;l<v;++l){k=l*5
j=x.d
if(j===$){i=x.a.c
j=new M.afK(A.db(512,0,!1,p))
j.aex(i)
x.d=j}i=k*s
h=m*s
g=j.a7a(i,h,r)
j=x.d
if(j===$){f=x.a.c
j=new M.afK(A.db(512,0,!1,p))
j.aex(f)
x.d=j}e=0.5+0.62*g+0.17*j.a7a(i*2.3+7,h*2.3,q)
for(i=w.length,d=0;d<w.length;w.length===i||(0,A.K)(w),++d){a0=w[d]
h=a0.a
a1=k-h.a
a2=m-h.b
e+=a0.b*Math.exp(-(a1*a1+a2*a2)/5200)}t[n+l]=e}a3.bW5(a4,t,v,u)
a3.bGj(a4,t,v,u)},
bW5(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=f*g,j=new Float32Array(k*2),i=new Int32Array(k)
for(x=this.c,w=x.y,x=x.z,v=0;v<k;++v){u=v*2
j[u]=B.m.a3(v,f)*5
j[u+1]=B.m.hH(v,f)*5
i[v]=A.aI(w,x,B.k.K((e[v]-0.12)/0.62,0,1)).M()}x=f-1
w=g-1
t=new Uint16Array(x*w*6)
for(s=0,r=0;r<w;++r)for(u=r*f,q=0;q<x;++q){p=u+q
o=s+1
t[s]=p
s=o+1
n=p+1
t[o]=n
o=s+1
m=p+f
t[s]=m
s=o+1
t[o]=n
o=s+1
t[s]=m+1
s=o+1
t[o]=m}l=C.eIZ(D.fmT,j,i,t,null)
$.as()
d.c6C(l,D.aHo,A.aE())
l.m()},
bGj(a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=y.n,a6=A.a([],a5),a7=A.a([],a5)
a5=this.c
x=Math.max(2,a5.d)
w=new Float32Array(8)
for(v=b1-1,u=b0-1,t=0;t<v;++t)for(s=t*b0,r=t*5,q=0;q<u;++q){p=s+q
o=a9[p]
n=a9[p+1]
m=p+b0
l=a9[m+1]
k=a9[m]
j=Math.min(Math.min(o,n),Math.min(l,k))
i=Math.max(Math.max(o,n),Math.max(l,k))
h=q*5
for(g=B.k.eu(j*x),m=i*x,f=h+5,e=r+5;g<=B.k.dr(m);++g){d={}
d.a=0
a0=new C.c9d(d,g/x,w)
a0.$6(o,n,h,r,1,0)
a0.$6(n,l,f,r,0,1)
a0.$6(k,l,h,e,1,0)
a0.$6(o,k,h,r,0,1)
a1=B.m.a3(g,5)===0?a7:a6
for(a2=0;a3=a2+3,a3<d.a;a2+=4){a1.push(w[a2])
a1.push(w[a2+1])
a1.push(w[a2+2])
a1.push(w[a3])}}}for(v=[new A.aK(a6,1,0.62),new A.aK(a7,2,1)],u=v.length,s=a5.y,m=a5.z,a5=a5.x,a4=0;a4<u;++a4){f=v[a4]
e=new Float32Array(A.jf(f.a))
$.as()
a3=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
a3.r=A.aI(A.aI(s,m,0.5),a5,f.c).gB(0)
a3.c=f.b
a3.d=B.b8
a8.aU4(D.dy5,e,a3)}},
bm(d){return!d.c.lo(0,this.c)}}
C.atc.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=Aa.fo(x)
x=t.c
x.toString
w=Ab.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
C.b4c.prototype={
ah(){this.ba5()
this.nY()},
m(){var x=this.oC$
if(x!=null)x.m()
x=this.ma$
x.a4$=$.aA()
x.X$=0
this.ba6()}}
var z=a.updateTypes(["C(ia)","we(b1<c,p>)","p(we,we)","p(ia,ia)","a6<~>()","TS(A)","zP(A,ca<O>,ca<O>)","~(eL)","~(H5)","C(H5)","a6<c?>(ia)"])
C.blm.prototype={
$1(d){return d<0||d>=(this.a.length/2|0)},
$S:36}
C.bll.prototype={
$1(d){d.a.delete()
return null},
$S:1103}
C.dV7.prototype={
$1(d){return new C.we(d.a,d.b)},
$S:z+1}
C.dV8.prototype={
$2(d,e){return B.b.ac(e.a,d.a)},
$S:z+2}
C.dXS.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dXT.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dXU.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+3}
C.dcK.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dcL.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dcM.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bB(x.e)},
$S:0}
C.dcN.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dcH.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dcI.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.dcJ.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.dcF.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bI(y.j.a(B.R.bw(0,w,null)),new C.dcD(),y.N).dj(0)
w=x.c
if(w!=null)x.a.as=J.mJ(y.I.a(B.R.bw(0,w,null)),new C.dcE(),y.N,y.y)},
$S:0}
C.dcD.prototype={
$1(d){return A.n(d)},
$S:25}
C.dcE.prototype={
$2(d,e){return new A.b1(A.n(d),J.E(e,!0),y.k)},
$S:486}
C.dcG.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dcU.prototype={
$0(){var x=this.a,w=A.ct(x.Q,y.N)
w.E(0,this.b.gWa())
return x.Q=w},
$S:0}
C.dcv.prototype={
$0(){var x=this.a,w=A.c8(x.as,y.N,y.y)
w.n(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.dcs.prototype={
$1(d){this.a.a.toString
return new C.TS(this.b,!0,C.f67(),null)},
$S:z+5}
C.dcu.prototype={
$3(d,e,f){return new C.zP(this.a,new C.dct(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.dct.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
C.dcZ.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbF(0).at
x.toString
v=B.c.gde(v).Q
v.toString
w.fn(B.k.K(x+this.b,0,v),B.ce,B.cR)},
$S:0}
C.dcB.prototype={
$0(){var x=this.a
x.l(new C.dcA(x))
x.HA()},
$S:0}
C.dcA.prototype={
$0(){return this.a.r=""},
$S:0}
C.dcz.prototype={
$0(){var x=this.a
x.l(new C.dcy(x,this.b))
x.HA()},
$S:0}
C.dcy.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dcx.prototype={
$0(){var x=this.a
return x.l(new C.dcw(x,this.b))},
$S:0}
C.dcw.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dcQ.prototype={
$2(d,e){var x=null,w=A.q(16),v=A.ai(D.LL,1),u=y.p
return A.v(x,A.w(A.a([A.v(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.ac,A.w(A.a([A.v(x,x,B.h,x,x,new A.t(B.f.j(0.08),x,x,A.q(4),x,x,B.l),x,14,x,x,x,x,x,x),B.M,A.r7(B.v,A.v(x,x,B.h,x,x,new A.t(B.f.j(0.08),x,x,A.q(4),x,x,B.l),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.j),x)],u),B.as,x,B.d,B.e,0,B.j),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,x,x,x,x)},
$S:112}
C.dcR.prototype={
$2(d,e){return this.a.bmZ(this.b[e])},
$S:27}
C.dcO.prototype={
$0(){return this.a.bez(this.b)},
$S:0}
C.dcW.prototype={
$0(){var x=this.a
return x.l(new C.dcV(x))},
$S:0}
C.dcV.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.dcY.prototype={
$2(d,e){return B.cd},
$S:11}
C.dcX.prototype={
$2(d,e){var x=this.a
return x.bn2(J.r(x.f,e))},
$S:27}
C.dcC.prototype={
$3(d,e,f){var x=null
return A.v(x,D.aRq,B.h,B.y,x,x,x,this.a,x,x,x,x,x,x)},
$S:46}
C.dcP.prototype={
$0(){return this.a.aDO(this.b)},
$S:0}
C.dcT.prototype={
$0(){return this.a.aDO(this.b)},
$S:0}
C.dcS.prototype={
$0(){return this.a.Cr(this.b)},
$S:0}
C.cmk.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.cml.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cmm.prototype={
$0(){return A.ji(A.di(this.a.f,0,null),B.ei,null)},
$S:0}
C.cmn.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.c1Q.prototype={
$1(d){return B.b.R(d,"http")},
$S:1}
C.c1U.prototype={
$1(d){var x=this.a
return x.l(new C.c1R(x,d))},
$S:26}
C.c1R.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c1T.prototype={
$2(d,e){var x=null
return A.aQ(new A.b8(Ad.tU,A.i0(this.a[e],B.v,1120,new C.c1S(),B.cT,!1,x,x,x,x,x,B.cl,x),x),x,x,x)},
$S:484}
C.c1S.prototype={
$3(d,e,f){return D.bt2},
$S:133}
C.cup.prototype={
$1(d){var x=d.d?this.a.a.r:0,w=d.c,v=d.b,u=this.b
w+=(60*(x-v)-9*w)*u
d.c=w
d.b=v+w*u},
$S:z+8}
C.cuo.prototype={
$1(d){return Math.abs(d.b)<0.004&&Math.abs(d.c)<0.02},
$S:z+9}
C.cuq.prototype={
$1(d){var x=this.a,w=d.gcq(),v=new C.H5(d.geo())
x.e.n(0,w,v)
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)v.b=x.a.r
x.nY()},
$S:73}
C.cur.prototype={
$1(d){var x=this.a,w=x.e.h(0,d.gcq())
if(w!=null)w.a=d.geo()
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)x.nY()},
$S:269}
C.c9d.prototype={
$6(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
if(d<s===e<s||t.a.a>6)return
x=(s-d)/(e-d)
s=t.c
w=t.a
v=w.a
u=w.a=v+1
s.$flags&2&&A.bu(s)
s[v]=f+h*x*5
w.a=u+1
s[u]=g+i*x*5},
$S:1108};(function aliases(){var x=C.atc.prototype
x.ba5=x.ah
x.ba6=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"f67","dXy",10)
w(C.apZ.prototype,"gbuJ","pl",4)
v(C.alY.prototype,"gbGk","bGl",7)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[C.blk,C.we,C.H5])
w(A.bA,[C.blm,C.bll,C.dV7,C.dXS,C.dXT,C.dcD,C.dcs,C.dcu,C.dcC,C.c1Q,C.c1U,C.c1S,C.cup,C.cuo,C.cuq,C.cur,C.c9d])
v(C.c1z,A.eR)
w(A.cj,[C.dV8,C.dXU,C.dcE,C.dcQ,C.dcR,C.dcY,C.dcX,C.c1T])
w(A.R,[C.Lt,C.TS,C.zP,C.aby])
w(A.Z,[C.apZ,C.aSa,C.aLL,C.atc])
w(A.c3,[C.dcK,C.dcL,C.dcM,C.dcN,C.dcH,C.dcI,C.dcJ,C.dcF,C.dcG,C.dcU,C.dcv,C.dct,C.dcZ,C.dcB,C.dcA,C.dcz,C.dcy,C.dcx,C.dcw,C.dcO,C.dcW,C.dcV,C.dcP,C.dcT,C.dcS,C.cmk,C.cml,C.cmm,C.cmn,C.c1R])
v(C.azo,A.T)
v(C.b4c,C.atc)
v(C.alY,C.b4c)
v(C.aON,A.by)
x(C.atc,Ae.f6)
x(C.b4c,Af.Fl)})()
A.bk(b.typeUniverse,JSON.parse('{"TS":{"R":[],"h":[]},"Lt":{"R":[],"h":[]},"apZ":{"Z":["Lt"]},"aSa":{"Z":["TS"]},"zP":{"R":[],"h":[]},"aLL":{"Z":["zP"]},"azo":{"T":[],"h":[]},"aby":{"R":[],"h":[]},"alY":{"Z":["aby"]},"aON":{"by":[],"aR":[]}}'))
var y=(function rtii(){var x=A.D
return{J:x("bc8"),b:x("we"),O:x("o<F>"),g:x("o<aD>"),T:x("o<a6<@>>"),R:x("o<fS>"),t:x("o<U<c,@>>"),s:x("o<c>"),p:x("o<h>"),f:x("o<H5>"),n:x("o<O>"),Y:x("L<we>"),a:x("L<ia>"),j:x("L<@>"),k:x("b1<c,C>"),P:x("U<c,@>"),I:x("U<@,@>"),w:x("dd"),U:x("ia"),K:x("S"),N:x("c"),W:x("z<c>"),G:x("H5"),v:x("hx"),y:x("C"),z:x("@"),S:x("p"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHo=new A.AG(2,"dst")
D.aJx=new A.aF(0,1/0,38,1/0)
D.aJH=new A.aF(52,1/0,0,1/0)
D.aJJ=new A.aF(0,1/0,215,235)
D.aVn=new A.F(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aK9=new A.t(D.aVn,null,null,B.fr,Y.vj,null,B.l)
D.aXV=new A.F(0.14901960784313725,1,1,1,B.p)
D.KE=new A.av(D.aXV,1,B.B,-1)
D.aIP=new A.br(D.KE,D.KE,B.A,D.KE)
D.aKo=new A.t(B.y,null,D.aIP,A3.i5,null,null,B.l)
D.Zu=new A.F(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cuI=x([D.Zu,B.y],y.O)
D.c4E=new A.aZ(B.aJ,B.b2,B.P,D.cuI,null,null)
D.aKv=new A.t(null,null,null,null,null,D.c4E,B.l)
D.aIJ=new A.br(B.A,B.A,B.BL,B.A)
D.aKx=new A.t(K.CP,null,D.aIJ,null,null,null,B.l)
D.cPb=x([D.Zu,Q.CW],y.O)
D.c3S=new A.aZ(B.aJ,B.b2,B.P,D.cPb,null,null)
D.aLn=new A.t(null,null,null,null,null,D.c3S,B.l)
D.e61=new A.u(!0,null,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b2o=new C.azo(null)
D.dVz=new A.aa(1/0,132,D.b2o,null)
D.aSR=new A.uw(B.BJ,B.a1,D.dVz,null)
D.aRb=new A9.E6(D.aSR,null)
D.oM=new A.F(0.5490196078431373,1,1,1,B.p)
D.e47=new A.u(!0,D.oM,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eow=new A.H("Este post ainda n\xe3o tem slides publicados na base.",null,D.e47,B.I,null,null,null,null,null,null,null)
D.dmh=new A.B(Ag.k8,D.eow,null)
D.aRf=new A.d1(B.v,null,null,D.dmh,null)
D.Zt=new A.F(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a5h=new A.a8(B.eh,32,D.Zt,null,null,null)
D.aRi=new A.d1(B.v,null,null,D.a5h,null)
D.bve=new A.a8(B.Ez,28,B.nm,null,null,null)
D.aRq=new A.d1(B.v,null,null,D.bve,null)
D.bt5=new A.a8(T.jC,32,B.nm,null,null,null)
D.aRQ=new A.d1(B.v,null,null,D.bt5,null)
D.bAl=new A.a8(B.eh,40,D.Zt,null,null,null)
D.aS1=new A.d1(B.v,null,null,D.bAl,null)
D.LL=new A.F(0.0784313725490196,1,1,1,B.p)
D.cVG=x([B.kt,B.K,Q.CW],y.O)
D.c3n=new A.aZ(B.aQ,B.aY,B.P,D.cVG,B.zd,null)
D.aKz=new A.t(null,null,null,null,null,D.c3n,B.l)
D.b2T=new A.cb(D.aKz,B.aw,null,null)
D.b5Y=new A.P(0,8,0,20)
D.a18=new A.P(13,0,0,0)
D.b6V=new A.P(16,12,16,10)
D.e7U=new A.u(!0,B.nd,null,"PlayfairDisplay",null,null,14,null,B.bG,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqL=new A.H("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e7U,null,null,null,null,null,null,null,null)
D.baL=new A.aN(1,B.O,D.eqL,null)
D.bt2=new A.a8(B.Ez,40,B.nm,null,null,null)
D.btM=new A.a8(O.Ov,14,D.oM,null,null,null)
D.bsX=new A.ah(985170,"MaterialIcons",!1)
D.btS=new A.a8(D.bsX,16,B.cO,null,null,null)
D.bws=new A.a8(B.dI,12,I.fO,null,null,null)
D.bwJ=new A.a8(B.iW,16,B.cO,null,null,null)
D.bx_=new A.a8(T.jC,14,B.o,null,null,null)
D.bzI=new A.a8(B.eh,36,B.bZ,null,null,null)
D.ZC=new A.F(0.45098039215686275,1,1,1,B.p)
D.bBh=new A.a8(O.Ov,14,D.ZC,null,null,null)
D.cAT=x([],A.D("o<we>"))
D.emv=new A.H("Ler mat\xe9ria original",null,R.fl,null,null,null,null,null,null,null,null)
D.bty=new A.a8(A4.hA,14,B.f,null,null,null)
D.cLL=x([D.emv,B.N,D.bty],y.p)
D.dO8=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cLL,null)
D.dm4=new A.B(Aj.jx,D.dO8,null)
D.B7=new A.u(!0,D.oM,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efk=new A.H("Toque para passar os slides estilo carrossel",null,D.B7,null,null,null,null,null,null,null,null)
D.dmE=new A.B(D.a18,D.efk,null)
D.dy5=new W.aGf(1,"lines")
D.aXc=new A.F(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aUC=new A.F(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aYq=new A.F(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cIp=x([D.aXc,D.aUC,D.aYq],y.O)
D.c3z=new A.aZ(B.aJ,B.b2,B.P,D.cIp,B.dY,null)
D.aKO=new A.t(null,null,null,null,null,D.c3z,B.l)
D.b2P=new A.cb(D.aKO,B.aw,null,null)
D.dys=new A.dC(0,0,0,0,null,null,D.b2P,null)
D.aLP=new A.t(B.df,null,null,null,null,null,B.ag)
D.b39=new A.cb(D.aLP,B.aw,null,null)
D.dVL=new A.aa(6,6,D.b39,null)
D.dyT=new A.dC(null,-2,-4,null,null,null,D.dVL,null)
D.av2=new A.aa(40,40,B.Px,null)
D.dVF=new A.aa(null,36,null,null)
D.e1_=new A.u(!0,G.iN,null,null,null,null,11,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4_=new A.u(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5f=new A.u(!0,A_.ua,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5h=new A.u(!0,D.oM,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5l=new A.u(!0,G.iN,null,null,null,null,10,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5t=new A.u(!0,D.oM,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecl=new A.u(!0,D.ZC,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0g=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,32,B.V,B.bG,null,null,null,1,null,null,null,null,null,null,null,null,null,B.act,null,null,null)
D.ej4=new A.H("Feed Jur\xeddico",null,D.e0g,null,null,null,null,null,null,null,null)
D.awP=new A.u(!0,B.f,null,null,null,null,20,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eji=new A.H("POSTS RESUMIDOS",null,D.awP,null,null,null,null,null,null,null,null)
D.e8e=new A.u(!0,B.xy,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eml=new A.H("Carregando a not\xedcia completa...",null,D.e8e,null,null,null,null,null,null,null,null)
D.e9g=new A.u(!0,G.iN,null,null,null,null,10,B.V,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emz=new A.H("EM TEMPO REAL",null,D.e9g,null,null,null,null,null,null,null,null)
D.e7q=new A.u(!0,G.iN,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enj=new A.H("Tentar de novo",null,D.e7q,null,null,null,null,null,null,null,null)
D.eoW=new A.H("NOT\xcdCIAS JUR\xcdDICAS",null,D.awP,null,null,null,null,null,null,null,null)
D.fgy=new A.z("feed-desktop-alternancia-areas",y.W)
D.fmT=new C.c1z(0,"triangles")})()};
(a=>{a["2jUPeyFY2XbedIi55vMc5rvS0Yc="]=a.current})($__dart_deferred_initializers__);