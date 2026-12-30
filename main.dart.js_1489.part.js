((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,V,O,W,X,Y,Z,E,F,C={
eGO(d,e,f,g,h){var x,w,v,u,t=null,s=e.length
if(B.m.a3(s,2)!==0)throw A.y(A.d4('"positions" length must be even.',t))
x=f.length
if(x*2!==s)throw A.y(A.d4('"positions" and "colors" lengths must match.',t))
s=B.H2.aN(g,new C.bl3(e))
if(s)throw A.y(A.d4('"indices" values must be valid indices in the positions list.',t))
if(!B.RS.gae(e)){$.as()
w=J.e4y(B.iv.gcS(f),f.byteOffset,x)
s=$.eBJ()[d.a]
x=$.dU.c0()
v=w
u=new A.ayb(A.kZ(x,"MakeVertices",[s,e,null,v,g]))}else u=t
return C.eGN(u)},
eGN(d){var x=new C.bl1(d)
x.bbG(d)
return x},
bl1:function bl1(d){this.a=d
this.b=$
this.c=!1},
bl3:function bl3(d){this.a=d},
bl2:function bl2(){},
c12:function c12(d,e){this.a=d
this.b=e},
f_T(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
f0n(d){var x,w,v,u,t,s=A.K(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w].hT()
u=""+v.ge9()+"-"+B.b.aO(B.m.q(v.gej()),2,"0")+"-"+B.b.aO(B.m.q(v.geE()),2,"0")
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}x=s.$ti.i("bw<1,2>")
x=A.eQ(new A.bw(s,x),new C.dTO(),x.i("L.E"),y.b)
t=A.I(x,A.M(x).i("L.E"))
B.c.bg(t,new C.dTP())
return t},
dXK(d,e,f){if(e!=null)return e
return E.xH(f)},
dW5(){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p
var $async$dW5=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b4().b
p===$&&A.e()
x=3
return A.b(p.a1("noticias_juridicas").aB(0,"data_publicacao").ru("data_publicacao","is",null).bi(0,"data_publicacao",!1).co(800).aH(0,B.bh),$async$dW5)
case 3:u=e
t=A.a([],y.g)
for(p=J.dE(u,y.P),s=A.M(p),p=new A.ba(p,p.gD(p),s.i("ba<b7.E>")),s=s.i("b7.E");p.t();){r=p.d
r=J.v(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.p(J.a_(r))
q=A.ei(r==null?"":r)
if(q!=null)t.push(q)}v=C.f0n(t)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dW5,w)},
epN(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b4().b
s===$&&A.e()
x=s.a1("noticias_juridicas").aB(0,d).bi(0,t,!1)
s=f==null
if(!s)x=x.ab("fonte",f)
if(e.length!==0){w=A.E8(e+"T00:00:00")
v=w.eK(864e8)
u=x.aud(t,w.d5().cc()).ciX(t,v.d5().cc())
x=u.co(s?24:12)}else x=x.co(s?12:8)
return x.aH(0,B.bh)},
b6E(d){return C.f1T(d)},
f1T(d){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b6E=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.af5[m]
J.be(s,C.epN("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.er(s,!1,y.z),$async$b6E)
case 7:q=a0
p=A.a([],y.t)
for(s=J.ag(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.ef(p,J.dE(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.epN("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$b6E)
case 8:n=a0
i=J.dE(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bI(g,E.etS(),y.U).bI(0,new C.dWn())
p=s.$ti.i("W<L.E>")
h=A.I(new A.W(s,new C.dWo(A.ar(y.N)),p),p.i("L.E"))
B.c.bg(h,new C.dWp())
v=h
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6E,w)},
dW3(d){return C.f1O(d)},
f1O(d){var x=0,w=A.m(y.u),v,u,t,s,r
var $async$dW3=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=$.b4().b
s===$&&A.e()
r=J
x=3
return A.b(s.a1("noticias_juridicas").aB(0,"conteudo_md").ab("id",d.gW5()).co(1).aH(0,B.bh),$async$dW3)
case 3:u=r.dE(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.f_T(J.v(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dW3,w)},
eOH(d){return new C.Lq(d,null)},
eQD(d,e){return new C.zH(e,d,null)},
w9:function w9(d,e){this.a=d
this.b=e},
dTO:function dTO(){},
dTP:function dTP(){},
dWn:function dWn(){},
dWo:function dWo(d){this.a=d},
dWp:function dWp(){},
Lq:function Lq(d,e){this.c=d
this.a=e},
apI:function apI(d,e,f,g,h,i,j){var _=this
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
dca:function dca(d){this.a=d},
dcb:function dcb(d,e){this.a=d
this.b=e},
dcc:function dcc(d){this.a=d},
dcd:function dcd(d,e){this.a=d
this.b=e},
dc7:function dc7(d){this.a=d},
dc8:function dc8(d,e){this.a=d
this.b=e},
dc9:function dc9(d){this.a=d},
dc5:function dc5(d,e,f){this.a=d
this.b=e
this.c=f},
dc3:function dc3(){},
dc4:function dc4(){},
dc6:function dc6(d,e){this.a=d
this.b=e},
dck:function dck(d,e){this.a=d
this.b=e},
dbW:function dbW(d,e,f){this.a=d
this.b=e
this.c=f},
dbT:function dbT(d,e){this.a=d
this.b=e},
dbV:function dbV(d){this.a=d},
dbU:function dbU(d){this.a=d},
dcp:function dcp(d,e){this.a=d
this.b=e},
dc1:function dc1(d){this.a=d},
dc0:function dc0(d){this.a=d},
dc_:function dc_(d,e){this.a=d
this.b=e},
dbZ:function dbZ(d,e){this.a=d
this.b=e},
dbY:function dbY(d,e){this.a=d
this.b=e},
dbX:function dbX(d,e){this.a=d
this.b=e},
dcg:function dcg(){},
dch:function dch(d,e){this.a=d
this.b=e},
dce:function dce(d,e){this.a=d
this.b=e},
dcm:function dcm(d){this.a=d},
dcl:function dcl(d){this.a=d},
dco:function dco(){},
dcn:function dcn(d){this.a=d},
dc2:function dc2(d){this.a=d},
dcf:function dcf(d,e){this.a=d
this.b=e},
dcj:function dcj(d,e){this.a=d
this.b=e},
dci:function dci(d,e){this.a=d
this.b=e},
TQ:function TQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aRK:function aRK(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
clM:function clM(d,e){this.a=d
this.b=e},
clN:function clN(d){this.a=d},
clO:function clO(d){this.a=d},
clP:function clP(d){this.a=d},
zH:function zH(d,e,f){this.c=d
this.d=e
this.a=f},
aLk:function aLk(){this.d=0
this.c=this.a=null},
c1j:function c1j(){},
c1n:function c1n(d){this.a=d},
c1k:function c1k(d,e){this.a=d
this.b=e},
c1m:function c1m(d){this.a=d},
c1l:function c1l(){},
ayW:function ayW(d){this.a=d},
abi:function abi(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
H_:function H_(d){var _=this
_.a=d
_.c=_.b=0
_.d=!0},
alH:function alH(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.ma$=f
_.wL$=g
_.oC$=h
_.F_$=i
_.b3$=j
_.b1$=k
_.bS$=l
_.b5$=m
_.c=_.a=null},
ctR:function ctR(d,e){this.a=d
this.b=e},
ctQ:function ctQ(){},
ctS:function ctS(d){this.a=d},
ctT:function ctT(d){this.a=d},
aOm:function aOm(d,e,f){this.b=d
this.c=e
this.a=f},
c8H:function c8H(d,e,f){this.a=d
this.b=e
this.c=f},
asV:function asV(){},
b3K:function b3K(){}},D,A_,K,A0,A1,A2,A3,A4,P,A5,A6,A7,Q,R,L,A8,H,A9,Aa,Ab,Ac,Ad,Ae,Af,S,Ag,I,Ah,M,T,Ai,Aj,Ak,Al,Am,G,U
J=c[1]
A=c[0]
B=c[2]
N=c[773]
V=c[769]
O=c[767]
W=c[762]
X=c[94]
Y=c[768]
Z=c[525]
E=c[145]
F=c[761]
C=a.updateHolder(c[41],C)
D=c[760]
A_=c[101]
K=c[712]
A0=c[758]
A1=c[765]
A2=c[764]
A3=c[396]
A4=c[670]
P=c[546]
A5=c[308]
A6=c[461]
A7=c[766]
Q=c[774]
R=c[464]
L=c[561]
A8=c[772]
H=c[345]
A9=c[163]
Aa=c[311]
Ab=c[740]
Ac=c[497]
Ad=c[310]
Ae=c[309]
Af=c[208]
S=c[490]
Ag=c[544]
I=c[413]
Ah=c[771]
M=c[133]
T=c[565]
Ai=c[763]
Aj=c[642]
Ak=c[272]
Al=c[770]
Am=c[716]
G=c[538]
U=c[775]
C.bl1.prototype={
bbG(d){var x=this,w=x.a
if(w!=null){w=A.aKP(x,w,"Vertices",new C.bl2(),y.J)
x.b!==$&&A.bQ()
x.b=w}else{x.b!==$&&A.bQ()
x.b=null}},
gVd(){if(this.c)throw A.y(A.aX("Attempted to use a disposed Vertices."))
return this.a},
m(){if(this.c)return
var x=this.b
x===$&&A.e()
if(x!=null)x.m()
this.c=!0}}
C.c12.prototype={
P(){return"VertexMode."+this.b}}
C.w9.prototype={}
C.Lq.prototype={
J(){var x=y.N
return new C.apI(D.cAJ,F.G6,K.QB,F.n5,A.ar(x),A.K(x,y.y),A.iA(0,!0,null,null))}}
C.apI.prototype={
a2(){this.a7()
this.pl()
this.Cr()},
m(){this.at.m()
this.a_()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dca(s))
u=4
s.a.toString
x=7
return A.b(C.dW5(),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dcb(s,r))
x=8
return A.b(s.Hz(),$async$pl)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.dcc(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(A_.b6F(),$async$pl)
case 13:q=e
if(s.c!=null)s.l(new C.dcd(s,q))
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
Hz(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$Hz=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dc7(s))
u=4
s.a.toString
x=7
return A.b(C.b6E(C.dXK(s.d,s.r,new A.aL(Date.now(),0,!1))),$async$Hz)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dc8(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.dc9(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Hz,w)},
Cr(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Cr=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Cr)
case 7:r=a4
q=A.bh(J.v(r.a,"noticias_read_v1"))
p=A.bh(J.v(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.dc5(s,q,p))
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
d=$.b4().b
d===$&&A.e()
a0=d.gaP().e.a
m=a0==null?null:a0.r
if(m==null){x=1
break}x=12
return A.b(d.a1("posts_resumidos_vistos").aB(0,"post_id, visto").ab("user_id",m.a).aH(0,B.bh),$async$Cr)
case 12:l=a4
k=A.ca(s.as,y.N,y.y)
j=k
for(k=J.dE(l,y.P),d=A.M(k),k=new A.ba(k,k.gD(k),d.i("ba<b7.E>")),d=d.i("b7.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.v(i,"post_id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.bp(j,a0,J.D(J.v(i,"visto"),!0))}x=13
return A.b(A.bj(),$async$Cr)
case 13:h=a4
x=14
return A.b(h.aW("String","vacatio:posts_resumidos_vistos",B.R.bo(j,null)),$async$Cr)
case 14:if(s.c!=null)s.l(new C.dc6(s,j))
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
return A.l($async$Cr,w)},
aHa(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gW5())},
Qo(d){return this.bGl(d)},
bGl(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Qo=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aHa(d)){x=1
break}s.l(new C.dck(s,d))
u=4
x=7
return A.b(A.bj(),$async$Qo)
case 7:r=f
o=s.Q
o=A.I(o,A.M(o).c)
x=8
return A.b(r.aW("String","noticias_read_v1",B.R.bo(o,null)),$async$Qo)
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
return A.l($async$Qo,w)},
Cq(d){return this.bgm(d)},
bgm(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Cq=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.dbW(s,d,j))
u=4
x=7
return A.b(A.bj(),$async$Cq)
case 7:r=f
x=8
return A.b(r.aW("String","vacatio:posts_resumidos_vistos",B.R.bo(s.as,null)),$async$Cq)
case 8:k=$.b4().b
k===$&&A.e()
n=k.gaP().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a1("posts_resumidos_vistos").hD(A.a6(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aL(Date.now(),0,!1).d5().cc()],y.N,y.K),"user_id,post_id"),$async$Cq)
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
return A.l($async$Cq,w)},
be9(d){var x,w=null
this.Qo(d)
x=this.c
x.toString
A.dL(B.K,w,new C.dbT(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aDv(d){var x=this.as.h(0,d.a)
if(x!==!0)this.Cq(d)
x=this.c
x.toString
Ak.HG(B.M,!1,"Fechar post",x,new C.dbV(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ae(d,B.Y,y.w).w.a.a,s=t>=1024?32:24,r=A.b9(u,A.am(B.eh,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.df.j(0.2),p=A.q(999),o=y.p
p=A.u(u,new A.aK(B.Q,u,B.X,B.u,A.a([D.dym,W.arQ,r,new A.B(B.uI,new A.bM(B.a2,u,u,new A.b6(Ai.tW,A.w(A.a([D.bzA,B.L,A.u(u,D.emj,B.h,u,u,new A.r(q,u,A.ah(B.cO.j(0.35),1),p,u,u,B.l),u,u,u,u,L.uB,u,u,u),B.L,D.eiQ,B.Z,new A.q_(A.F(A.a([A.u(u,u,B.h,u,u,new A.r(B.cO.j(0.6),u,u,A.q(999),u,u,B.l),u,u,u,u,u,u,u,2),B.ag,D.baF],o),B.as,u,B.d,B.e,0,u),u)],o),B.n,u,B.aq,B.e,0,B.j),u),u),u)],o),u),B.a1,u,D.aJD,D.aK2,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.c5(v.d))B.c.v(q,A.a([v.bmh(),B.aR],o))
x=C.dXK(v.d,v.r,new A.aL(Date.now(),0,!1))
r=A.F(A.a([A.u(u,u,B.h,u,u,new A.r(B.df,u,u,A.q(999),u,u,B.l),u,20,u,u,u,u,u,3),B.ag,D.eoG],o),B.i,u,B.d,B.e,0,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.E8(x+"T00:00:00")
w="Not\xedcias de "+(A2.rK[B.m.a3(A.n_(w),7)]+", "+A.dk(w)+" de "+B.jG[A.cK(w)-1])}w=A.a([A.a1(A.w(A.a([r,B.aa,new A.B(D.a16,A.d(w,u,u,u,u,u,D.B2,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.j),1)],o)
v.a.toString
q.push(A.F(w,B.n,u,B.d,B.e,0,u))
q.push(B.a7)
q.push(v.bub())
q.push(B.J)
q.push(v.bwI(t))
if(J.c5(v.f))B.c.v(q,A.a([D.dVB,v.bRN()],o))
return A.u(u,A.bv(!0,u,A.a([p,new A.B(new A.P(s,20,s,48),A.aR(new A.b6(A1.KM,A.w(q,B.as,u,B.d,B.e,0,B.j),u),u,u,u),u)],o),u,u,B.W,u,u,B.C,!1),B.h,B.M,u,u,u,u,u,u,u,u,u,u)},
bmh(){var x,w,v,u=this,t=null,s=E.xH(new A.aL(Date.now(),0,!1)),r=C.dXK(u.d,u.r,new A.aL(Date.now(),0,!1)),q=u.aMK(A7.yF,-320),p=y.p,o=A.a([u.bjp(r.length===0)],p)
for(x=J.ag(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aW,u.bud(w,r===v,v===s)],p))}return A.F(A.a([D.bwA,B.N,q,B.N,A.a1(A.dn(A.F(o,B.i,t,B.d,B.e,0,t),u.at,B.E,t,t,t,t,!1,B.a9),1),B.N,u.aMK(B.c2,320)],p),B.i,t,B.d,B.e,0,t)},
aMK(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.b3(!1,B.H,!0,x,A.aG(!1,x,!0,new A.aa(28,28,A.am(d,D.oJ,x,x,x,16),x),B.bb,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcp(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hz(0,new A.at(v,1,B.B,-1)),x,x,B.U)},
bjp(d){var x=null,w=d?B.bk:B.y,v=A.q(12),u=A.q(12),t=A.q(12),s=A.ah(d?B.df:B.f.j(0.08),1)
return A.b3(!1,B.H,!0,v,A.aG(!1,u,!0,A.u(x,A.d("TODAS",x,x,x,x,x,A.ad(x,x,d?B.f:D.oJ,x,x,x,x,x,x,x,x,11,x,x,B.T,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.r(x,x,s,t,x,x,B.l),x,x,x,x,B.hx,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dc1(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.U)},
bud(d,e,f){var x,w,v,u,t=null,s=A.E8(d.a+"T00:00:00"),r=e?B.bk:B.y,q=A.q(12),p=A.q(12),o=A.q(12),n=A.ah(e?B.df:B.f.j(0.08),1),m=f?"HOJE":O.PW[B.m.a3(A.n_(s),7)]
m=A.d(m,t,t,t,t,t,A.ad(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.T,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bB(t,t,t,t,t,t,t,t,t,A.ad(t,t,e?B.f:B.cO,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.dk(s))
w=Y.aah[A.cK(s)-1]
x=A.yZ(B.c6,t,t,t,B.en,t,t,!0,t,A.bB(A.a([x,A.bB(t,t,t,t,t,t,t,t,t,A.ad(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ah,t,t,B.aM,B.bE)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.w(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ad(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.i,t,B.d,B.F,0,B.j)],u)
if(f&&!e)u.push(D.dyN)
return A.b3(!1,B.H,!0,q,A.aG(!1,p,!0,A.u(t,new A.aK(B.Q,t,B.X,B.h,u,t),B.h,t,D.aJB,new A.r(t,t,n,o,t,t,B.l),t,t,t,t,V.fv,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dc_(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.U)},
bub(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a8B[x]
B.c.v(t,A.a([this.buc(w,J.bK(this.e,E.b9x(w)).gD(0)),B.N],u))}return A.dn(A.F(t,B.i,v,B.d,B.e,0,v),v,B.E,D.fgk,v,v,v,!1,B.a9)},
buc(d,e){var x,w,v=null,u=this.w===d,t=u?B.bk:B.y,s=A.q(999),r=A.q(999),q=A.q(999),p=A.ah(u?B.df:B.f.j(0.1),1),o=E.awn(d)
o=A.d(o,v,v,v,v,v,A.ad(v,v,u?B.f:D.oJ,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.q(999)
return A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.u(v,A.F(A.a([o,B.aW,A.u(v,A.d(""+e,v,v,v,v,v,A.ad(v,v,u?B.f:G.iN,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.r(x,v,v,w,v,v,B.l),v,v,v,v,O.yv,v,v,v)],y.p),B.i,v,B.d,B.F,0,v),B.h,v,D.aJr,new A.r(v,v,p,q,v,v,B.l),v,v,v,v,B.r_,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.dbY(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.U)},
bwI(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bE(p.e))return A.oi(o,B.E,new A.kW(d>=1280?4:3,16,16,1,262),new C.dcg(),8,o,o,B.d6,!0)
x=p.w
w=p.e
if(x===F.n5)v=E.ev6(w)
else{x=J.bK(w,E.b9x(x))
v=A.I(x,x.$ti.i("L.E"))}x=p.y
if(x||v.length===0){w=A.q(16)
u=A.ah(D.LL,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.n5)x="Nenhuma not\xedcia de "+E.awn(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dXK(p.d,p.r,new A.aL(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,Al.awr,B.I,o,o)
t=B.bk.j(0.2)
s=A.q(999)
r=A.q(999)
q=A.q(999)
return A.u(o,A.w(A.a([D.aR3,B.J,D.a5e,B.z,x,B.z,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.u(o,D.en3,B.h,o,o,new A.r(o,o,A.ah(B.df.j(0.35),1),q,o,o,B.l),o,o,o,o,B.lo,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbue(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.U)],y.p),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.r(B.y,o,u,w,o,o,B.l),o,o,o,o,F.a1L,o,o,o)}x=v.length
return A.oi(o,B.E,new A.kW(d>=1280?4:3,16,16,1,262),new C.dch(p,v),x,o,o,B.d6,!0)},
bmx(d){var x,w,v,u,t=null,s=this.aHa(d),r=A.q(16),q=A.q(16),p=A.q(16),o=A.ah(D.LL,1),n=E.dZk(E.HE(d.d,d.r,d.f),720,A.u(t,D.aRa,B.h,t,t,D.aKo,t,t,t,t,t,t,t,t)),m=B.D.j(0.75),l=A.q(999),k=A.ah(B.f.j(0.15),1)
l=A.b9(t,A.u(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.e5c,t,t,t),B.h,t,t,new A.r(m,t,k,l,t,t,B.l),t,t,t,t,L.uB,t,t,t),t,t,10,t,10,t)
m=s?B.ao.j(0.2):B.D.j(0.6)
k=A.q(999)
x=A.ah(s?H.bF.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bwj)
else v.push(A.u(t,t,B.h,t,t,F.XG,t,6,t,t,t,t,t,6))
v.push(B.bC)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ad(t,t,s?I.fP:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.T,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.b3(!1,B.H,!0,r,A.aG(!1,q,!0,A.u(t,A.w(A.a([new A.aa(t,160,new A.aK(B.Q,t,B.bK,B.u,A.a([n,l,A.b9(t,A.u(t,A.F(v,B.i,t,B.d,B.F,0,t),B.h,t,t,new A.r(m,t,x,k,t,t,B.l),t,t,t,t,P.f5,t,t,t),t,t,t,10,10,t)],w),t),t),A.a1(new A.B(B.ad,A.w(A.a([A.a1(A.d(d.b,t,3,B.x,t,t,Ah.axD,t,t,t),1),A.F(A.a([D.bB9,B.bC,A.d(B.b.aO(B.m.q(A.dk(u)),2,"0")+" de "+A8.za[A.cK(u)-1],t,t,t,t,t,D.ec8,t,t,t),B.bJ,D.btL],w),B.i,t,B.d,B.e,0,t)],w),B.n,t,B.d,B.e,0,B.j),t),1)],w),B.as,t,B.d,B.e,0,B.j),B.a1,t,t,new A.r(t,t,o,p,t,t,B.l),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dce(this,d),t,t,t,t,t,t,t),B.h,B.y,0,t,t,t,t,t,B.U)},
bRN(){var x=this,w=null,v=y.p,u=A.a1(A.w(A.a([A.F(A.a([A.u(w,w,B.h,w,w,new A.r(B.o,w,w,A.q(999),w,w,B.l),w,20,w,w,w,w,w,3),B.ag,D.ej4],v),B.i,w,B.d,B.e,0,w),B.aa,D.dmy],v),B.n,w,B.d,B.e,0,B.j),1),t=B.f.j(0.1),s=A.q(999),r=A.q(999),q=A.q(999),p=A.ah(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,R.fl,w,w,w)
u=A.a([A.F(A.a([u,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.u(w,A.F(A.a([n,B.bC,A.am(o?Ab.rd:B.c2,B.f,w,w,w,14)],v),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.r(w,w,p,q,w,w,B.l),w,w,w,w,B.fh,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dcm(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.U)],v),B.n,w,B.d,B.e,0,w),B.J],v)
if(x.z)for(t=J.ag(x.f);t.t();)B.c.v(u,A.a([x.bFq(t.gC(t)),B.Z],v))
else u.push(new A.aa(w,372,A5.fX(!0,180,w,new C.dcn(x),J.aq(x.f),w,w,w,w,B.a9,new C.dco(),!1),w))
return A.w(u,B.as,w,B.d,B.e,0,B.j)},
azW(d,e){var x,w=null,v=d.d
if(!B.b.R(v,"http")){x=d.e
v=x.length!==0&&B.b.R(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.u(w,D.aRI,B.h,B.y,w,w,w,e,w,w,w,w,w,w)
return A.i_(v,B.v,720,new C.dc2(e),B.b3,!1,e,w,w,w,w,B.cl,1/0)},
blu(d){return this.azW(d,null)},
bmB(d){var x,w,v,u=null,t=A.q(16),s=A.ah(B.f.j(0.12),1),r=y.p,q=A.a([this.blu(d)],r)
if(d.gaZp()>1){x=B.D.j(0.75)
w=A.q(999)
v=A.ah(B.f.j(0.15),1)
q.push(A.b9(u,A.u(u,A.F(A.a([D.bwR,B.bC,A.d(""+d.gaZp(),u,u,u,u,u,A6.lN,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.r(x,u,v,w,u,u,B.l),u,u,u,u,B.fu,u,u,u),u,u,u,10,10,u))}t=A.a([A.u(u,new A.aK(B.Q,u,B.bK,B.u,q,u),B.a1,u,u,new A.r(B.y,u,s,t,u,u,B.l),u,325,u,u,u,u,u,u),B.L,A.d(d.b,u,1,B.x,u,u,B.h4,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.x,u,u,D.e5k,u,u,u))
return new A.aa(260,u,A.aG(!1,u,!0,A.w(t,B.n,u,B.d,B.e,0,B.j),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.dcf(this,d),u,u,u,u,u,u,u),u)},
bFq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.q(16)
x=A.q(16)
w=A.q(16)
v=A.ah(B.f.j(0.1),1)
u=A.q(12)
t=A.ah(B.f.j(0.1),1)
u=A.u(j,k.azW(d,80),B.a1,j,j,new A.r(B.y,j,t,u,j,j,B.l),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.x,j,j,S.e9,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aN,A.d(r,j,1,B.x,j,j,D.B2,j,j,j)],t))
s=A.a1(A.w(s,B.n,j,B.d,B.e,0,B.j),1)
r=h?B.ao.j(0.2):B.f.j(0.05)
q=A.q(999)
p=A.q(999)
o=A.q(999)
n=A.ah(h?H.bF.j(0.5):B.f.j(0.15),1)
m=h?B.d1:Am.yP
m=A.am(m,h?H.bF:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.b3(!1,B.H,!0,i,A.aG(!1,x,!0,A.u(j,A.F(A.a([u,B.cd,s,B.V,A.b3(!1,B.H,!0,q,A.aG(!1,p,!0,A.u(j,A.F(A.a([m,B.aW,A.d(l,j,j,j,j,j,A.ad(j,j,h?I.fP:A.dB(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.r(j,j,n,o,j,j,B.l),j,j,j,j,B.fh,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dci(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.U)],t),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.r(j,j,v,w,j,j,B.l),j,j,j,j,B.hb,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dcj(k,d),j,j,j,j,j,j,j),B.h,B.y,0,j,j,j,j,j,B.U)}}
C.TQ.prototype={
J(){return new C.aRK()},
c0K(d){return this.e.$1(d)}}
C.aRK.prototype={
a2(){this.a7()
this.pl()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.c0K(q.c),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.clM(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.clN(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pl,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ae(d,B.Y,y.w).w,q=s.f,p=y.p,o=A.a([E.dZk(E.HE(s.d,s.r,q),1080,A.u(t,D.aRU,B.h,t,t,D.aLg,t,t,t,t,t,t,t,t)),D.b2M],p),n=B.df.j(0.2),m=A.q(999),l=A.ah(B.cO.j(0.35),1)
m=A.u(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.e0V,t,t,t),B.h,t,t,new A.r(n,t,l,m,t,t,B.l),t,t,t,t,L.uB,t,t,t)
l=B.ao.j(0.2)
n=A.q(999)
x=A.ah(H.bF.j(0.5),1)
u.a.toString
w=A.am(B.dI,I.fP,t,t,t,12)
v=s.w
v=A.a([A.cE(B.aG,A.a([m,A.u(t,A.F(A.a([w,B.bC,A.d("LIDO",t,t,t,t,t,A.ad(t,t,A.dB(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.T,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.i,t,B.d,B.F,0,t),B.h,t,t,new A.r(l,t,x,n,t,t,B.l),t,t,t,t,P.f5,t,t,t),A.F(A.a([D.btF,B.bC,A.d(B.b.aO(B.m.q(A.dk(v)),2,"0")+" de "+B.jG[A.cK(v)-1]+" de "+A.cO(v),t,t,t,t,t,D.B2,t,t,t)],p),B.i,t,B.d,B.F,0,t)],p),B.fn,t,8,8),B.J,A.d(s.b,t,t,t,t,t,D.e3T,t,t,t),B.J],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.agy(n,16,t))
else if(u.e)v.push(D.em5)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.e57,t,t,t))}if(B.b.R(q,"http"))B.c.v(v,A.a([B.aR,A.b3(!1,B.H,!0,A.q(12),A.aG(!1,A.q(12),!0,D.dlW,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.clO(s),t,t,t,t,t,t,t),B.h,B.bk,0,t,t,t,t,t,B.U)],p))
v.push(B.bp)
q=A.bv(!0,t,A.a([new A.aa(t,224,new A.aK(B.Q,t,B.bK,B.u,o,t),t),new A.B(B.c5,A.w(v,B.n,t,B.d,B.e,0,B.j),t)],p),t,t,B.W,t,t,B.C,!0)
o=B.D.j(0.6)
n=B.f.j(0.2)
return new A.bM(B.aY,t,t,A.u(t,new A.aK(B.Q,t,B.X,B.u,A.a([q,A.b9(t,A.b3(!1,B.H,!0,t,A.aG(!1,t,!0,D.auW,B.bb,!0,t,t,t,t,t,t,t,t,t,t,t,new C.clP(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hz(0,new A.at(n,1,B.B,-1)),t,t,B.U),t,t,t,16,16,t)],p),t),B.a1,t,new A.aE(0,672,0,r.a.b*0.92),D.aKh,t,t,t,t,t,t,t,t),t)}}
C.zH.prototype={
J(){return new C.aLk()}}
C.aLk.prototype={
gbKE(){var x=this.a.c.e,w=A.a3(x).i("W<1>"),v=A.I(new A.W(x,new C.c1j(),w),w.i("L.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.R(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbKE(),t=y.p,s=A.a([A.d(v.b,w,1,B.x,w,w,S.e9,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.x,w,w,D.e59,w,w,w))
s=A.a1(A.w(s,B.n,w,B.d,B.e,0,B.j),1)
r=B.f.j(0.1)
t=A.a([A.u(w,A.F(A.a([s,B.V,A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,D.auW,B.bb,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.bb,w,w,B.U)],t),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKq,w,w,w,w,D.b6N,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fR(B.f.j(0.12),w,w,w,3,(r+1)/s,N.WK))}s=u.length
t.push(A.a1(s===0?D.aR7:A.Zj(B.u,w,new C.c1m(u),s,w,new C.c1n(x),B.a9),1))
s=u.length
if(s>1)t.push(new A.B(D.b5Q,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.B2,w,w,w),w))
return A.b3(!1,B.H,!0,w,A.w(t,B.i,w,B.d,B.e,0,B.j),B.h,K.CK,0,w,w,w,w,w,B.U)}}
C.ayW.prototype={
A(d){return new C.abi(5,15,170,1,0.55,!1,B.cO,N.ZG,B.oQ,D.e5T,null)}}
C.abi.prototype={
J(){return new C.alH(A.K(y.S,y.G),A.a([],y.f),new A.dP(0,$.aB()),0,null,B.a_,A.ar(y.v),null,1,!1)}}
C.H_.prototype={}
C.alH.prototype={
gKr(){return this.a.f>0||this.e.a!==0||this.f.length!==0},
aI(d){var x,w=this
w.aS(d)
x=w.a.c
if(d.c!==x)w.d=M.e7V(x)
w.nZ()},
or(d,e){var x,w,v=this
v.r=v.r+e*v.a.f
x=new C.ctR(v,e)
w=v.e
new A.bs(w,A.M(w).i("bs<2>")).ar(0,x)
w=v.f
B.c.ar(w,x)
B.c.cR(w,new C.ctQ())},
bFK(d){var x,w,v=this,u=v.e.H(0,d.gcp())
if(u==null)return
x=v.f
u.d=!1
x.push(u)
w=v.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)B.c.a9(x)
v.nZ()},
A(d){var x=this,w=null,v=x.gbFJ(),u=x.a
u.toString
return new A.eL(!0,A.q5(B.bs,new A.da(A.cF(w,w,w,new C.aOm(x,u,x.ma$),B.Ag),w),w,v,new C.ctS(x),w,new C.ctT(x),w,w,v),w)}}
C.aOm.prototype={
aj(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a5.gae(0))return
x=a5.a
w=a5.b
a4.c.clipRect(A.hx(new A.ac(0,0,0+x,0+w)),$.lM()[1],!0)
v=B.k.eu(x/5)+1
u=B.k.eu(w/5)+1
t=new Float32Array(v*u)
x=a3.b
w=x.e
w=A.I(new A.bs(w,A.M(w).i("bs<2>")),y.G)
B.c.v(w,x.f)
s=1/a3.c.e
r=x.r*0.11
for(q=r*1.5,p=y.S,o=0;o<u;++o)for(n=o*v,m=o*5,l=0;l<v;++l){k=l*5
j=x.d
if(j===$){i=x.a.c
j=new M.afu(A.db(512,0,!1,p))
j.aer(i)
x.d=j}i=k*s
h=m*s
g=j.a73(i,h,r)
j=x.d
if(j===$){f=x.a.c
j=new M.afu(A.db(512,0,!1,p))
j.aer(f)
x.d=j}e=0.5+0.62*g+0.17*j.a73(i*2.3+7,h*2.3,q)
for(i=w.length,d=0;d<w.length;w.length===i||(0,A.J)(w),++d){a0=w[d]
h=a0.a
a1=k-h.a
a2=m-h.b
e+=a0.b*Math.exp(-(a1*a1+a2*a2)/5200)}t[n+l]=e}a3.bVp(a4,t,v,u)
a3.bFI(a4,t,v,u)},
bVp(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=f*g,j=new Float32Array(k*2),i=new Int32Array(k)
for(x=this.c,w=x.y,x=x.z,v=0;v<k;++v){u=v*2
j[u]=B.m.a3(v,f)*5
j[u+1]=B.m.hH(v,f)*5
i[v]=A.aH(w,x,B.k.K((e[v]-0.12)/0.62,0,1)).M()}x=f-1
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
t[o]=m}l=C.eGO(D.fmB,j,i,t,null)
$.as()
d.c5V(l,D.aHi,A.aD())
l.m()},
bFI(a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=y.n,a6=A.a([],a5),a7=A.a([],a5)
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
a0=new C.c8H(d,g/x,w)
a0.$6(o,n,h,r,1,0)
a0.$6(n,l,f,r,0,1)
a0.$6(k,l,h,e,1,0)
a0.$6(o,k,h,r,0,1)
a1=B.m.a3(g,5)===0?a7:a6
for(a2=0;a3=a2+3,a3<d.a;a2+=4){a1.push(w[a2])
a1.push(w[a2+1])
a1.push(w[a2+2])
a1.push(w[a3])}}}for(v=[new A.aJ(a6,1,0.62),new A.aJ(a7,2,1)],u=v.length,s=a5.y,m=a5.z,a5=a5.x,a4=0;a4<u;++a4){f=v[a4]
e=new Float32Array(A.jc(f.a))
$.as()
a3=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a3.r=A.aH(A.aH(s,m,0.5),a5,f.c).gB(0)
a3.c=f.b
a3.d=B.b7
a8.aTI(D.dy_,e,a3)}},
bl(d){return!d.c.ln(0,this.c)}}
C.asV.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=Aa.fn(x)
x=t.c
x.toString
w=Ad.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
C.b3K.prototype={
ah(){this.b9H()
this.nZ()},
m(){var x=this.oC$
if(x!=null)x.m()
x=this.ma$
x.a4$=$.aB()
x.Y$=0
this.b9I()}}
var z=a.updateTypes(["C(i9)","w9(b1<c,p>)","p(w9,w9)","p(i9,i9)","a9<~>()","TQ(A)","zH(A,c8<O>,c8<O>)","~(eK)","~(H_)","C(H_)","a9<c?>(i9)"])
C.bl3.prototype={
$1(d){return d<0||d>=(this.a.length/2|0)},
$S:35}
C.bl2.prototype={
$1(d){d.a.delete()
return null},
$S:1103}
C.dTO.prototype={
$1(d){return new C.w9(d.a,d.b)},
$S:z+1}
C.dTP.prototype={
$2(d,e){return B.b.ac(e.a,d.a)},
$S:z+2}
C.dWn.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dWo.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dWp.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+3}
C.dca.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dcb.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dcc.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bE(x.e)},
$S:0}
C.dcd.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dc7.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dc8.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.dc9.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.dc5.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bI(y.j.a(B.R.bw(0,w,null)),new C.dc3(),y.N).di(0)
w=x.c
if(w!=null)x.a.as=J.mG(y.I.a(B.R.bw(0,w,null)),new C.dc4(),y.N,y.y)},
$S:0}
C.dc3.prototype={
$1(d){return A.n(d)},
$S:25}
C.dc4.prototype={
$2(d,e){return new A.b1(A.n(d),J.D(e,!0),y.k)},
$S:521}
C.dc6.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dck.prototype={
$0(){var x=this.a,w=A.cs(x.Q,y.N)
w.E(0,this.b.gW5())
return x.Q=w},
$S:0}
C.dbW.prototype={
$0(){var x=this.a,w=A.ca(x.as,y.N,y.y)
w.n(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.dbT.prototype={
$1(d){this.a.a.toString
return new C.TQ(this.b,!0,C.f3M(),null)},
$S:z+5}
C.dbV.prototype={
$3(d,e,f){return new C.zH(this.a,new C.dbU(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.dbU.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.dcp.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbE(0).at
x.toString
v=B.c.gdm(v).Q
v.toString
w.fn(B.k.K(x+this.b,0,v),B.ce,B.cR)},
$S:0}
C.dc1.prototype={
$0(){var x=this.a
x.l(new C.dc0(x))
x.Hz()},
$S:0}
C.dc0.prototype={
$0(){return this.a.r=""},
$S:0}
C.dc_.prototype={
$0(){var x=this.a
x.l(new C.dbZ(x,this.b))
x.Hz()},
$S:0}
C.dbZ.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dbY.prototype={
$0(){var x=this.a
return x.l(new C.dbX(x,this.b))},
$S:0}
C.dbX.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dcg.prototype={
$2(d,e){var x=null,w=A.q(16),v=A.ah(D.LL,1),u=y.p
return A.u(x,A.w(A.a([A.u(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.ad,A.w(A.a([A.u(x,x,B.h,x,x,new A.r(B.f.j(0.08),x,x,A.q(4),x,x,B.l),x,14,x,x,x,x,x,x),B.L,A.r0(B.v,A.u(x,x,B.h,x,x,new A.r(B.f.j(0.08),x,x,A.q(4),x,x,B.l),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.j),x)],u),B.as,x,B.d,B.e,0,B.j),B.h,x,x,new A.r(B.y,x,v,w,x,x,B.l),x,x,x,x,x,x,x,x)},
$S:130}
C.dch.prototype={
$2(d,e){return this.a.bmx(this.b[e])},
$S:26}
C.dce.prototype={
$0(){return this.a.be9(this.b)},
$S:0}
C.dcm.prototype={
$0(){var x=this.a
return x.l(new C.dcl(x))},
$S:0}
C.dcl.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.dco.prototype={
$2(d,e){return B.cd},
$S:11}
C.dcn.prototype={
$2(d,e){var x=this.a
return x.bmB(J.v(x.f,e))},
$S:26}
C.dc2.prototype={
$3(d,e,f){var x=null
return A.u(x,D.aRi,B.h,B.y,x,x,x,this.a,x,x,x,x,x,x)},
$S:46}
C.dcf.prototype={
$0(){return this.a.aDv(this.b)},
$S:0}
C.dcj.prototype={
$0(){return this.a.aDv(this.b)},
$S:0}
C.dci.prototype={
$0(){return this.a.Cq(this.b)},
$S:0}
C.clM.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.clN.prototype={
$0(){return this.a.e=!1},
$S:0}
C.clO.prototype={
$0(){return A.jf(A.di(this.a.f,0,null),B.ei,null)},
$S:0}
C.clP.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.c1j.prototype={
$1(d){return B.b.R(d,"http")},
$S:1}
C.c1n.prototype={
$1(d){var x=this.a
return x.l(new C.c1k(x,d))},
$S:27}
C.c1k.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c1m.prototype={
$2(d,e){var x=null
return A.aR(new A.b6(Ac.tU,A.i_(this.a[e],B.v,1120,new C.c1l(),B.cT,!1,x,x,x,x,x,B.cl,x),x),x,x,x)},
$S:412}
C.c1l.prototype={
$3(d,e,f){return D.bsW},
$S:135}
C.ctR.prototype={
$1(d){var x=d.d?this.a.a.r:0,w=d.c,v=d.b,u=this.b
w+=(60*(x-v)-9*w)*u
d.c=w
d.b=v+w*u},
$S:z+8}
C.ctQ.prototype={
$1(d){return Math.abs(d.b)<0.004&&Math.abs(d.c)<0.02},
$S:z+9}
C.ctS.prototype={
$1(d){var x=this.a,w=d.gcp(),v=new C.H_(d.gen())
x.e.n(0,w,v)
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)v.b=x.a.r
x.nZ()},
$S:74}
C.ctT.prototype={
$1(d){var x=this.a,w=x.e.h(0,d.gcp())
if(w!=null)w.a=d.gen()
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)x.nZ()},
$S:237}
C.c8H.prototype={
$6(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
if(d<s===e<s||t.a.a>6)return
x=(s-d)/(e-d)
s=t.c
w=t.a
v=w.a
u=w.a=v+1
s.$flags&2&&A.bt(s)
s[v]=f+h*x*5
w.a=u+1
s[u]=g+i*x*5},
$S:1108};(function aliases(){var x=C.asV.prototype
x.b9H=x.ah
x.b9I=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"f3M","dW3",10)
w(C.apI.prototype,"gbue","pl",4)
v(C.alH.prototype,"gbFJ","bFK",7)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[C.bl1,C.w9,C.H_])
w(A.bA,[C.bl3,C.bl2,C.dTO,C.dWn,C.dWo,C.dc3,C.dbT,C.dbV,C.dc2,C.c1j,C.c1n,C.c1l,C.ctR,C.ctQ,C.ctS,C.ctT,C.c8H])
v(C.c12,A.eR)
w(A.cn,[C.dTP,C.dWp,C.dc4,C.dcg,C.dch,C.dco,C.dcn,C.c1m])
w(A.Q,[C.Lq,C.TQ,C.zH,C.abi])
w(A.Z,[C.apI,C.aRK,C.aLk,C.asV])
w(A.c7,[C.dca,C.dcb,C.dcc,C.dcd,C.dc7,C.dc8,C.dc9,C.dc5,C.dc6,C.dck,C.dbW,C.dbU,C.dcp,C.dc1,C.dc0,C.dc_,C.dbZ,C.dbY,C.dbX,C.dce,C.dcm,C.dcl,C.dcf,C.dcj,C.dci,C.clM,C.clN,C.clO,C.clP,C.c1k])
v(C.ayW,A.S)
v(C.b3K,C.asV)
v(C.alH,C.b3K)
v(C.aOm,A.bx)
x(C.asV,Ae.f7)
x(C.b3K,Af.Fh)})()
A.bl(b.typeUniverse,JSON.parse('{"TQ":{"Q":[],"h":[]},"Lq":{"Q":[],"h":[]},"apI":{"Z":["Lq"]},"aRK":{"Z":["TQ"]},"zH":{"Q":[],"h":[]},"aLk":{"Z":["zH"]},"ayW":{"S":[],"h":[]},"abi":{"Q":[],"h":[]},"alH":{"Z":["abi"]},"aOm":{"bx":[],"aP":[]}}'))
var y=(function rtii(){var x=A.G
return{J:x("bbQ"),b:x("w9"),O:x("o<E>"),g:x("o<aL>"),T:x("o<a9<@>>"),R:x("o<fQ>"),t:x("o<U<c,@>>"),s:x("o<c>"),p:x("o<h>"),f:x("o<H_>"),n:x("o<O>"),Y:x("N<w9>"),a:x("N<i9>"),j:x("N<@>"),k:x("b1<c,C>"),P:x("U<c,@>"),I:x("U<@,@>"),w:x("dc"),U:x("i9"),K:x("T"),N:x("c"),W:x("z<c>"),G:x("H_"),v:x("hw"),y:x("C"),z:x("@"),S:x("p"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHi=new A.Az(2,"dst")
D.aJr=new A.aE(0,1/0,38,1/0)
D.aJB=new A.aE(52,1/0,0,1/0)
D.aJD=new A.aE(0,1/0,215,235)
D.aVd=new A.E(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aK2=new A.r(D.aVd,null,null,B.fd,Z.vk,null,B.l)
D.aXL=new A.E(0.14901960784313725,1,1,1,B.p)
D.KC=new A.at(D.aXL,1,B.B,-1)
D.aIJ=new A.br(D.KC,D.KC,B.A,D.KC)
D.aKh=new A.r(B.y,null,D.aIJ,A3.i5,null,null,B.l)
D.Zr=new A.E(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cux=x([D.Zr,B.y],y.O)
D.c4v=new A.aY(B.aI,B.b2,B.O,D.cux,null,null)
D.aKo=new A.r(null,null,null,null,null,D.c4v,B.l)
D.aID=new A.br(B.A,B.A,B.BG,B.A)
D.aKq=new A.r(K.CK,null,D.aID,null,null,null,B.l)
D.cP2=x([D.Zr,Q.CR],y.O)
D.c3J=new A.aY(B.aI,B.b2,B.O,D.cP2,null,null)
D.aLg=new A.r(null,null,null,null,null,D.c3J,B.l)
D.e5T=new A.t(!0,null,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b2h=new C.ayW(null)
D.dVv=new A.aa(1/0,132,D.b2h,null)
D.aSH=new A.uo(B.BE,B.a1,D.dVv,null)
D.aR3=new A9.E2(D.aSH,null)
D.oJ=new A.E(0.5490196078431373,1,1,1,B.p)
D.e40=new A.t(!0,D.oJ,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eog=new A.H("Este post ainda n\xe3o tem slides publicados na base.",null,D.e40,B.I,null,null,null,null,null,null,null)
D.dma=new A.B(Ag.jx,D.eog,null)
D.aR7=new A.cZ(B.v,null,null,D.dma,null)
D.Zq=new A.E(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a5e=new A.a7(B.eh,32,D.Zq,null,null,null)
D.aRa=new A.cZ(B.v,null,null,D.a5e,null)
D.bv5=new A.a7(B.Ew,28,B.no,null,null,null)
D.aRi=new A.cZ(B.v,null,null,D.bv5,null)
D.bsZ=new A.a7(T.jC,32,B.no,null,null,null)
D.aRI=new A.cZ(B.v,null,null,D.bsZ,null)
D.bAd=new A.a7(B.eh,40,D.Zq,null,null,null)
D.aRU=new A.cZ(B.v,null,null,D.bAd,null)
D.LL=new A.E(0.0784313725490196,1,1,1,B.p)
D.cVw=x([B.kt,B.K,Q.CR],y.O)
D.c3e=new A.aY(B.aQ,B.aY,B.O,D.cVw,B.zb,null)
D.aKs=new A.r(null,null,null,null,null,D.c3e,B.l)
D.b2M=new A.c9(D.aKs,B.aw,null,null)
D.b5Q=new A.P(0,8,0,20)
D.a16=new A.P(13,0,0,0)
D.b6N=new A.P(16,12,16,10)
D.e7L=new A.t(!0,B.nf,null,"PlayfairDisplay",null,null,14,null,B.bG,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqv=new A.H("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e7L,null,null,null,null,null,null,null,null)
D.baF=new A.aN(1,B.P,D.eqv,null)
D.bsW=new A.a7(B.Ew,40,B.no,null,null,null)
D.btF=new A.a7(U.Ot,14,D.oJ,null,null,null)
D.bsQ=new A.ai(985170,"MaterialIcons",!1)
D.btL=new A.a7(D.bsQ,16,B.cO,null,null,null)
D.bwj=new A.a7(B.dI,12,I.fP,null,null,null)
D.bwA=new A.a7(B.iW,16,B.cO,null,null,null)
D.bwR=new A.a7(T.jC,14,B.o,null,null,null)
D.bzA=new A.a7(B.eh,36,B.c_,null,null,null)
D.Zz=new A.E(0.45098039215686275,1,1,1,B.p)
D.bB9=new A.a7(U.Ot,14,D.Zz,null,null,null)
D.cAJ=x([],A.G("o<w9>"))
D.emf=new A.H("Ler mat\xe9ria original",null,R.fl,null,null,null,null,null,null,null,null)
D.btr=new A.a7(A4.hA,14,B.f,null,null,null)
D.cLC=x([D.emf,B.N,D.btr],y.p)
D.dO2=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cLC,null)
D.dlW=new A.B(Aj.jw,D.dO2,null)
D.B2=new A.t(!0,D.oJ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef6=new A.H("Toque para passar os slides estilo carrossel",null,D.B2,null,null,null,null,null,null,null,null)
D.dmy=new A.B(D.a16,D.ef6,null)
D.dy_=new X.aFQ(1,"lines")
D.aX2=new A.E(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aUs=new A.E(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aYg=new A.E(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cIg=x([D.aX2,D.aUs,D.aYg],y.O)
D.c3q=new A.aY(B.aI,B.b2,B.O,D.cIg,B.dY,null)
D.aKH=new A.r(null,null,null,null,null,D.c3q,B.l)
D.b2I=new A.c9(D.aKH,B.aw,null,null)
D.dym=new A.dA(0,0,0,0,null,null,D.b2I,null)
D.aLI=new A.r(B.df,null,null,null,null,null,B.af)
D.b32=new A.c9(D.aLI,B.aw,null,null)
D.dVH=new A.aa(6,6,D.b32,null)
D.dyN=new A.dA(null,-2,-4,null,null,null,D.dVH,null)
D.auW=new A.aa(40,40,B.Pw,null)
D.dVB=new A.aa(null,36,null,null)
D.e0V=new A.t(!0,G.iN,null,null,null,null,11,B.T,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3T=new A.t(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e57=new A.t(!0,A0.ua,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e59=new A.t(!0,D.oJ,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5c=new A.t(!0,G.iN,null,null,null,null,10,B.T,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5k=new A.t(!0,D.oJ,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec8=new A.t(!0,D.Zz,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0b=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,32,B.T,B.bG,null,null,null,1,null,null,null,null,null,null,null,null,null,B.acp,null,null,null)
D.eiQ=new A.H("Feed Jur\xeddico",null,D.e0b,null,null,null,null,null,null,null,null)
D.awK=new A.t(!0,B.f,null,null,null,null,20,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej4=new A.H("POSTS RESUMIDOS",null,D.awK,null,null,null,null,null,null,null,null)
D.e85=new A.t(!0,B.xA,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.em5=new A.H("Carregando a not\xedcia completa...",null,D.e85,null,null,null,null,null,null,null,null)
D.e96=new A.t(!0,G.iN,null,null,null,null,10,B.T,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emj=new A.H("EM TEMPO REAL",null,D.e96,null,null,null,null,null,null,null,null)
D.e7h=new A.t(!0,G.iN,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.en3=new A.H("Tentar de novo",null,D.e7h,null,null,null,null,null,null,null,null)
D.eoG=new A.H("NOT\xcdCIAS JUR\xcdDICAS",null,D.awK,null,null,null,null,null,null,null,null)
D.fgk=new A.z("feed-desktop-alternancia-areas",y.W)
D.fmB=new C.c12(0,"triangles")})()};
(a=>{a["sFUOFhh5rkbR9NkE4dBrXsK8Pdg="]=a.current})($__dart_deferred_initializers__);