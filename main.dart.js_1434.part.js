((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,V,W,O,X,Y,E,F,C={
eJY(d,e,f,g,h){var x,w,v,u,t=null,s=e.length
if(B.m.a3(s,2)!==0)throw A.y(A.d3('"positions" length must be even.',t))
x=f.length
if(x*2!==s)throw A.y(A.d3('"positions" and "colors" lengths must match.',t))
s=B.Hb.aO(g,new C.blm(e))
if(s)throw A.y(A.d3('"indices" values must be valid indices in the positions list.',t))
if(!B.RY.gae(e)){$.as()
w=J.e71(B.it.gcT(f),f.byteOffset,x)
s=$.eEU()[d.a]
x=$.dY.c_()
v=w
u=new A.ayD(A.l_(x,"MakeVertices",[s,e,null,v,g]))}else u=t
return C.eJX(u)},
eJX(d){var x=new C.blk(d)
x.bci(d)
return x},
blk:function blk(d){this.a=d
this.b=$
this.c=!1},
blm:function blm(d){this.a=d},
bll:function bll(){},
c1F:function c1F(d,e){this.a=d
this.b=e},
f39(d){var x=d==null?null:B.b.p(J.a0(d))
return x==null?"":x},
f3E(d){var x,w,v,u,t,s=A.J(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.L)(d),++w){v=d[w].i7()
u=""+v.gef()+"-"+B.b.aV(B.m.q(v.gen()),2,"0")+"-"+B.b.aV(B.m.q(v.geN()),2,"0")
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}x=s.$ti.i("bu<1,2>")
x=A.eN(new A.bu(s,x),new C.dW_(),x.i("N.E"),y.b)
t=A.I(x,A.M(x).i("N.E"))
B.c.bi(t,new C.dW0())
return t},
e_9(d,e,f){if(e!=null)return e
return E.xS(f)},
dYv(){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p
var $async$dYv=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
x=3
return A.b(p.a1("noticias_juridicas").ar(0,"data_publicacao").oL("data_publicacao","is",null).bh(0,"data_publicacao",!1).c0(800).aw(0,B.bc),$async$dYv)
case 3:u=e
t=A.a([],y.g)
for(p=J.du(u,y.P),s=A.M(p),p=new A.b8(p,p.gD(p),s.i("b8<b6.E>")),s=s.i("b6.E");p.t();){r=p.d
r=J.t(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.p(J.a0(r))
q=A.eu(r==null?"":r)
if(q!=null)t.push(q)}v=C.f3E(t)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dYv,w)},
esA(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b3().b
s===$&&A.e()
x=s.a1("noticias_juridicas").ar(0,d).bh(0,t,!1)
s=f==null
if(!s)x=x.a8("fonte",f)
if(e.length!==0){w=A.OL(e+"T00:00:00")
v=w.fu(864e8)
u=x.auF(t,w.de().ck()).ck1(t,v.de().ck())
x=u.c0(s?24:12)}else x=x.c0(s?12:8)
return x.aw(0,B.bc)},
b74(d){return C.f5f(d)},
f5f(d){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b74=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.aff[m]
J.b9(s,C.esA("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.dQ(s,!1,y.z),$async$b74)
case 7:q=a0
p=A.a([],y.t)
for(s=J.af(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.ea(p,J.du(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.esA("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$b74)
case 8:n=a0
i=J.du(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bI(g,E.ewW(),y.U).bI(0,new C.dYM())
p=s.$ti.i("X<N.E>")
h=A.I(new A.X(s,new C.dYN(A.ar(y.N)),p),p.i("N.E"))
B.c.bi(h,new C.dYO())
v=h
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b74,w)},
dYs(d){return C.f59(d)},
f59(d){var x=0,w=A.m(y.u),v,u,t,s,r
var $async$dYs=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=$.b3().b
s===$&&A.e()
r=J
x=3
return A.b(s.a1("noticias_juridicas").ar(0,"conteudo_md").a8("id",d.gW8()).c0(1).aw(0,B.bc),$async$dYs)
case 3:u=r.du(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.f39(J.t(u.gM(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dYs,w)},
eRQ(d){return new C.Ls(d,null)},
eTN(d,e){return new C.zR(e,d,null)},
wk:function wk(d,e){this.a=d
this.b=e},
dW_:function dW_(){},
dW0:function dW0(){},
dYM:function dYM(){},
dYN:function dYN(d){this.a=d},
dYO:function dYO(){},
Ls:function Ls(d,e){this.c=d
this.a=e},
aq_:function aq_(d,e,f,g,h,i,j){var _=this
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
ddF:function ddF(d){this.a=d},
ddG:function ddG(d,e){this.a=d
this.b=e},
ddH:function ddH(d){this.a=d},
ddI:function ddI(d,e){this.a=d
this.b=e},
ddC:function ddC(d){this.a=d},
ddD:function ddD(d,e){this.a=d
this.b=e},
ddE:function ddE(d){this.a=d},
ddA:function ddA(d,e,f){this.a=d
this.b=e
this.c=f},
ddy:function ddy(){},
ddz:function ddz(){},
ddB:function ddB(d,e){this.a=d
this.b=e},
ddP:function ddP(d,e){this.a=d
this.b=e},
ddq:function ddq(d,e,f){this.a=d
this.b=e
this.c=f},
ddn:function ddn(d,e){this.a=d
this.b=e},
ddp:function ddp(d){this.a=d},
ddo:function ddo(d){this.a=d},
ddU:function ddU(d,e){this.a=d
this.b=e},
ddw:function ddw(d){this.a=d},
ddv:function ddv(d){this.a=d},
ddu:function ddu(d,e){this.a=d
this.b=e},
ddt:function ddt(d,e){this.a=d
this.b=e},
dds:function dds(d,e){this.a=d
this.b=e},
ddr:function ddr(d,e){this.a=d
this.b=e},
ddL:function ddL(){},
ddM:function ddM(d,e){this.a=d
this.b=e},
ddJ:function ddJ(d,e){this.a=d
this.b=e},
ddR:function ddR(d){this.a=d},
ddQ:function ddQ(d){this.a=d},
ddT:function ddT(){},
ddS:function ddS(d){this.a=d},
ddx:function ddx(d){this.a=d},
ddK:function ddK(d,e){this.a=d
this.b=e},
ddO:function ddO(d,e){this.a=d
this.b=e},
ddN:function ddN(d,e){this.a=d
this.b=e},
TU:function TU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSa:function aSa(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
cmY:function cmY(d,e){this.a=d
this.b=e},
cmZ:function cmZ(d){this.a=d},
cn_:function cn_(d){this.a=d},
cn0:function cn0(d){this.a=d},
zR:function zR(d,e,f){this.c=d
this.d=e
this.a=f},
aLL:function aLL(){this.d=0
this.c=this.a=null},
c1W:function c1W(){},
c2_:function c2_(d){this.a=d},
c1X:function c1X(d,e){this.a=d
this.b=e},
c1Z:function c1Z(d){this.a=d},
c1Y:function c1Y(){},
azn:function azn(d){this.a=d},
abv:function abv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
H4:function H4(d){var _=this
_.a=d
_.c=_.b=0
_.d=!0},
alY:function alY(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.mc$=f
_.wK$=g
_.oA$=h
_.EZ$=i
_.b5$=j
_.b3$=k
_.bT$=l
_.b7$=m
_.c=_.a=null},
cv3:function cv3(d,e){this.a=d
this.b=e},
cv2:function cv2(){},
cv4:function cv4(d){this.a=d},
cv5:function cv5(d){this.a=d},
aOM:function aOM(d,e,f){this.b=d
this.c=e
this.a=f},
c9p:function c9p(d,e,f){this.a=d
this.b=e
this.c=f},
atc:function atc(){},
b4f:function b4f(){}},D,Z,K,A_,A0,A1,A2,A3,A4,P,A5,A6,Q,L,R,H,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,S,Af,I,M,Ag,T,Ah,Ai,Aj,Ak,U,G,Al
J=c[1]
A=c[0]
B=c[2]
N=c[770]
V=c[766]
W=c[97]
O=c[778]
X=c[771]
Y=c[531]
E=c[148]
F=c[765]
C=a.updateHolder(c[41],C)
D=c[764]
Z=c[104]
K=c[714]
A_=c[762]
A0=c[769]
A1=c[768]
A2=c[718]
A3=c[403]
A4=c[673]
P=c[552]
A5=c[315]
A6=c[468]
Q=c[777]
L=c[567]
R=c[471]
H=c[352]
A7=c[775]
A8=c[169]
A9=c[318]
Aa=c[742]
Ab=c[317]
Ac=c[504]
Ad=c[316]
Ae=c[213]
S=c[497]
Af=c[550]
I=c[420]
M=c[136]
Ag=c[774]
T=c[571]
Ah=c[767]
Ai=c[645]
Aj=c[279]
Ak=c[773]
U=c[776]
G=c[544]
Al=c[772]
C.blk.prototype={
bci(d){var x=this,w=x.a
if(w!=null){w=A.aLe(x,w,"Vertices",new C.bll(),y.J)
x.b!==$&&A.bR()
x.b=w}else{x.b!==$&&A.bR()
x.b=null}},
gVg(){if(this.c)throw A.y(A.aW("Attempted to use a disposed Vertices."))
return this.a},
m(){if(this.c)return
var x=this.b
x===$&&A.e()
if(x!=null)x.m()
this.c=!0}}
C.c1F.prototype={
P(){return"VertexMode."+this.b}}
C.wk.prototype={}
C.Ls.prototype={
J(){var x=y.N
return new C.aq_(D.cAW,F.Gg,K.QH,F.n6,A.ar(x),A.J(x,y.y),A.iD(0,!0,null,null))}}
C.aq_.prototype={
a2(){this.a7()
this.pk()
this.Cp()},
m(){this.at.m()
this.a_()},
pk(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$pk=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.ddF(s))
u=4
s.a.toString
x=7
return A.b(C.dYv(),$async$pk)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.ddG(s,r))
x=8
return A.b(s.Hy(),$async$pk)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.ddH(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(Z.b75(),$async$pk)
case 13:q=e
if(s.c!=null)s.l(new C.ddI(s,q))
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
return A.l($async$pk,w)},
Hy(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$Hy=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.ddC(s))
u=4
s.a.toString
x=7
return A.b(C.b74(C.e_9(s.d,s.r,new A.aF(Date.now(),0,!1))),$async$Hy)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.ddD(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.ddE(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Hy,w)},
Cp(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Cp=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$Cp)
case 7:r=a4
q=A.bh(J.t(r.a,"noticias_read_v1"))
p=A.bh(J.t(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.ddA(s,q,p))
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
return A.b(d.a1("posts_resumidos_vistos").ar(0,"post_id, visto").a8("user_id",m.a).aw(0,B.bc),$async$Cp)
case 12:l=a4
k=A.c9(s.as,y.N,y.y)
j=k
for(k=J.du(l,y.P),d=A.M(k),k=new A.b8(k,k.gD(k),d.i("b8<b6.E>")),d=d.i("b6.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.t(i,"post_id")
a0=a0==null?null:B.b.p(J.a0(a0))
if(a0==null)a0=""
J.bC(j,a0,J.E(J.t(i,"visto"),!0))}x=13
return A.b(A.bi(),$async$Cp)
case 13:h=a4
x=14
return A.b(h.aN("String","vacatio:posts_resumidos_vistos",B.R.bn(j,null)),$async$Cp)
case 14:if(s.c!=null)s.l(new C.ddB(s,j))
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
return A.l($async$Cp,w)},
aHI(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gW8())},
Qj(d){return this.bHd(d)},
bHd(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Qj=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aHI(d)){x=1
break}s.l(new C.ddP(s,d))
u=4
x=7
return A.b(A.bi(),$async$Qj)
case 7:r=f
o=s.Q
o=A.I(o,A.M(o).c)
x=8
return A.b(r.aN("String","noticias_read_v1",B.R.bn(o,null)),$async$Qj)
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
return A.l($async$Qj,w)},
Co(d){return this.bgX(d)},
bgX(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Co=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.ddq(s,d,j))
u=4
x=7
return A.b(A.bi(),$async$Co)
case 7:r=f
x=8
return A.b(r.aN("String","vacatio:posts_resumidos_vistos",B.R.bn(s.as,null)),$async$Co)
case 8:k=$.b3().b
k===$&&A.e()
n=k.gaP().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a1("posts_resumidos_vistos").hU(A.a7(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aF(Date.now(),0,!1).de().ck()],y.N,y.K),"user_id,post_id"),$async$Co)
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
return A.l($async$Co,w)},
beM(d){var x,w=null
this.Qj(d)
x=this.c
x.toString
A.dL(B.K,w,new C.ddn(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aDZ(d){var x=this.as.h(0,d.a)
if(x!==!0)this.Co(d)
x=this.c
x.toString
Aj.HK(B.L,!1,"Fechar post",x,new C.ddp(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ad(d,B.Y,y.w).w.a.a,s=t>=1024?32:24,r=A.ba(u,A.an(B.eh,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.dg.j(0.2),p=A.r(999),o=y.p
p=A.w(u,new A.aL(B.Q,u,B.X,B.u,A.a([D.dA9,V.as8,r,new A.B(B.uG,new A.bM(B.a2,u,u,new A.b7(Ah.tS,A.x(A.a([D.bzQ,B.M,A.w(u,D.eon,B.h,u,u,new A.u(q,u,A.ai(B.cO.j(0.35),1),p,u,u,B.l),u,u,u,u,L.uA,u,u,u),B.M,D.ekW,B.Z,new A.qa(A.G(A.a([A.w(u,u,B.h,u,u,new A.u(B.cO.j(0.6),u,u,A.r(999),u,u,B.l),u,u,u,u,u,u,u,2),B.ag,D.baY],o),B.as,u,B.d,B.e,0,u),u)],o),B.n,u,B.ap,B.e,0,B.j),u),u),u)],o),u),B.a1,u,D.aJV,D.aKl,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.bT(v.d))B.c.v(q,A.a([v.bn_(),B.aK],o))
x=C.e_9(v.d,v.r,new A.aF(Date.now(),0,!1))
r=A.G(A.a([A.w(u,u,B.h,u,u,new A.u(B.dg,u,u,A.r(999),u,u,B.l),u,20,u,u,u,u,u,3),B.ag,D.eqL],o),B.i,u,B.d,B.e,0,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.OL(x+"T00:00:00")
w="Not\xedcias de "+(A1.rF[B.m.a3(A.qm(w),7)]+", "+A.dK(w)+" de "+B.lA[A.d5(w)-1])}w=A.a([A.a1(A.x(A.a([r,B.aa,new A.B(D.a1a,A.d(w,u,u,u,u,u,D.Bb,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.j),1)],o)
v.a.toString
q.push(A.G(w,B.n,u,B.d,B.e,0,u))
q.push(B.a8)
q.push(v.buW())
q.push(B.J)
q.push(v.bxA(t))
if(J.bT(v.f))B.c.v(q,A.a([D.dXE,v.bSO()],o))
return A.w(u,A.by(!0,u,A.a([p,new A.B(new A.P(s,20,s,48),A.aO(new A.b7(A0.KU,A.x(q,B.as,u,B.d,B.e,0,B.j),u),u,u,u),u)],o),u,u,B.W,u,u,B.C,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bn_(){var x,w,v,u=this,t=null,s=E.xS(new A.aF(Date.now(),0,!1)),r=C.e_9(u.d,u.r,new A.aF(Date.now(),0,!1)),q=u.aNk(B.uX,-320),p=y.p,o=A.a([u.bk0(r.length===0)],p)
for(x=J.af(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aY,u.buY(w,r===v,v===s)],p))}return A.G(A.a([D.bwT,B.N,q,B.N,A.a1(A.dp(A.G(o,B.i,t,B.d,B.e,0,t),u.at,B.E,t,t,t,t,!1,B.a9),1),B.N,u.aNk(B.bY,320)],p),B.i,t,B.d,B.e,0,t)},
aNk(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.b4(!1,B.H,!0,x,A.aG(!1,x,!0,new A.aa(28,28,A.an(d,D.oN,x,x,x,16),x),B.b8,!0,x,x,x,x,x,x,x,x,x,x,x,new C.ddU(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hB(0,new A.av(v,1,B.B,-1)),x,x,B.T)},
bk0(d){var x=null,w=d?B.bh:B.x,v=A.r(12),u=A.r(12),t=A.r(12),s=A.ai(d?B.dg:B.f.j(0.08),1)
return A.b4(!1,B.H,!0,v,A.aG(!1,u,!0,A.w(x,A.d("TODAS",x,x,x,x,x,A.ae(x,x,d?B.f:D.oN,x,x,x,x,x,x,x,x,11,x,x,B.V,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(x,x,s,t,x,x,B.l),x,x,x,x,B.hv,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.ddw(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.T)},
buY(d,e,f){var x,w,v,u,t=null,s=A.OL(d.a+"T00:00:00"),r=e?B.bh:B.x,q=A.r(12),p=A.r(12),o=A.r(12),n=A.ai(e?B.dg:B.f.j(0.08),1),m=f?"HOJE":N.Q1[B.m.a3(A.qm(s),7)]
m=A.d(m,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bE(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f:B.cO,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.dK(s))
w=X.aaq[A.d5(s)-1]
x=A.za(B.c4,t,t,t,B.ep,t,t,!0,t,A.bE(A.a([x,A.bE(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ah,t,t,B.aM,B.bD)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.x(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.i,t,B.d,B.F,0,B.j)],u)
if(f&&!e)u.push(D.dAA)
return A.b4(!1,B.H,!0,q,A.aG(!1,p,!0,A.w(t,new A.aL(B.Q,t,B.X,B.h,u,t),B.h,t,D.aJT,new A.u(t,t,n,o,t,t,B.l),t,t,t,t,Al.fs,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.ddu(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.T)},
buW(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a8K[x]
B.c.v(t,A.a([this.buX(w,J.c_(this.e,E.b9S(w)).gD(0)),B.N],u))}return A.dp(A.G(t,B.i,v,B.d,B.e,0,v),v,B.E,D.fif,v,v,v,!1,B.a9)},
buX(d,e){var x,w,v=null,u=this.w===d,t=u?B.bh:B.x,s=A.r(999),r=A.r(999),q=A.r(999),p=A.ai(u?B.dg:B.f.j(0.1),1),o=E.awP(d)
o=A.d(o,v,v,v,v,v,A.ae(v,v,u?B.f:D.oN,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.r(999)
return A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.w(v,A.G(A.a([o,B.aY,A.w(v,A.d(""+e,v,v,v,v,v,A.ae(v,v,u?B.f:G.iJ,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.l),v,v,v,v,N.yu,v,v,v)],y.p),B.i,v,B.d,B.F,0,v),B.h,v,D.aJI,new A.u(v,v,p,q,v,v,B.l),v,v,v,v,B.qX,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.dds(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.T)},
bxA(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bA(p.e))return A.p7(o,B.E,new A.la(d>=1280?4:3,16,16,1,262),new C.ddL(),8,o,o,B.d9,!0)
x=p.w
w=p.e
if(x===F.n6)v=E.ey8(w)
else{x=J.c_(w,E.b9S(x))
v=A.I(x,x.$ti.i("N.E"))}x=p.y
if(x||v.length===0){w=A.r(16)
u=A.ai(D.LR,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.n6)x="Nenhuma not\xedcia de "+E.awP(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.e_9(p.d,p.r,new A.aF(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,Ak.awI,B.I,o,o)
t=B.bh.j(0.2)
s=A.r(999)
r=A.r(999)
q=A.r(999)
return A.w(o,A.x(A.a([D.aRm,B.J,D.a5m,B.z,x,B.z,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.w(o,D.ep8,B.h,o,o,new A.u(o,o,A.ai(B.dg.j(0.35),1),q,o,o,B.l),o,o,o,o,B.lo,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbuZ(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.T)],y.p),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.u(B.x,o,u,w,o,o,B.l),o,o,o,o,F.a1R,o,o,o)}x=v.length
return A.p7(o,B.E,new A.la(d>=1280?4:3,16,16,1,262),new C.ddM(p,v),x,o,o,B.d9,!0)},
bnf(d){var x,w,v,u,t=null,s=this.aHI(d),r=A.r(16),q=A.r(16),p=A.r(16),o=A.ai(D.LR,1),n=E.e0O(E.HI(d.d,d.r,d.f),720,A.w(t,D.aRt,B.h,t,t,D.aKH,t,t,t,t,t,t,t,t)),m=B.D.j(0.75),l=A.r(999),k=A.ai(B.f.j(0.15),1)
l=A.ba(t,A.w(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.e7g,t,t,t),B.h,t,t,new A.u(m,t,k,l,t,t,B.l),t,t,t,t,L.uA,t,t,t),t,t,10,t,10,t)
m=s?B.an.j(0.2):B.D.j(0.6)
k=A.r(999)
x=A.ai(s?H.bE.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bwC)
else v.push(A.w(t,t,B.h,t,t,F.XL,t,6,t,t,t,t,t,6))
v.push(B.bG)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ae(t,t,s?I.fL:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.b4(!1,B.H,!0,r,A.aG(!1,q,!0,A.w(t,A.x(A.a([new A.aa(t,160,new A.aL(B.Q,t,B.bL,B.u,A.a([n,l,A.ba(t,A.w(t,A.G(v,B.i,t,B.d,B.F,0,t),B.h,t,t,new A.u(m,t,x,k,t,t,B.l),t,t,t,t,P.fu,t,t,t),t,t,t,10,10,t)],w),t),t),A.a1(new A.B(B.af,A.x(A.a([A.a1(A.d(d.b,t,3,B.y,t,t,Ag.axT,t,t,t),1),A.G(A.a([D.bBp,B.bG,A.d(B.b.aV(B.m.q(A.dK(u)),2,"0")+" de "+A7.FO[A.d5(u)-1],t,t,t,t,t,D.eee,t,t,t),B.bJ,D.bu2],w),B.i,t,B.d,B.e,0,t)],w),B.n,t,B.d,B.e,0,B.j),t),1)],w),B.as,t,B.d,B.e,0,B.j),B.a1,t,t,new A.u(t,t,o,p,t,t,B.l),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.ddJ(this,d),t,t,t,t,t,t,t),B.h,B.x,0,t,t,t,t,t,B.T)},
bSO(){var x=this,w=null,v=y.p,u=A.a1(A.x(A.a([A.G(A.a([A.w(w,w,B.h,w,w,new A.u(B.o,w,w,A.r(999),w,w,B.l),w,20,w,w,w,w,w,3),B.ag,D.el9],v),B.i,w,B.d,B.e,0,w),B.aa,D.dol],v),B.n,w,B.d,B.e,0,B.j),1),t=B.f.j(0.1),s=A.r(999),r=A.r(999),q=A.r(999),p=A.ai(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,R.fi,w,w,w)
u=A.a([A.G(A.a([u,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.w(w,A.G(A.a([n,B.bG,A.an(o?Aa.ra:B.bY,B.f,w,w,w,14)],v),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.u(w,w,p,q,w,w,B.l),w,w,w,w,B.fe,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.ddR(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T)],v),B.n,w,B.d,B.e,0,w),B.J],v)
if(x.z)for(t=J.af(x.f);t.t();)B.c.v(u,A.a([x.bGj(t.gC(t)),B.Z],v))
else u.push(new A.aa(w,372,A5.h_(!0,180,w,new C.ddS(x),J.al(x.f),w,w,w,w,B.a9,new C.ddT(),!1),w))
return A.x(u,B.as,w,B.d,B.e,0,B.j)},
aAr(d,e){var x,w=null,v=d.d
if(!B.b.R(v,"http")){x=d.e
v=x.length!==0&&B.b.R(B.c.gM(x),"http")?B.c.gM(x):""}if(v.length===0)return A.w(w,D.aS0,B.h,B.x,w,w,w,e,w,w,w,w,w,w)
return A.i_(v,B.v,720,new C.ddx(e),B.b2,!1,e,w,w,w,w,B.cl,1/0)},
bmb(d){return this.aAr(d,null)},
bnj(d){var x,w,v,u=null,t=A.r(16),s=A.ai(B.f.j(0.12),1),r=y.p,q=A.a([this.bmb(d)],r)
if(d.gb__()>1){x=B.D.j(0.75)
w=A.r(999)
v=A.ai(B.f.j(0.15),1)
q.push(A.ba(u,A.w(u,A.G(A.a([D.bx8,B.bG,A.d(""+d.gb__(),u,u,u,u,u,A6.mW,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.u(x,u,v,w,u,u,B.l),u,u,u,u,B.fr,u,u,u),u,u,u,10,10,u))}t=A.a([A.w(u,new A.aL(B.Q,u,B.bL,B.u,q,u),B.a1,u,u,new A.u(B.x,u,s,t,u,u,B.l),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.y,u,u,B.h3,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.y,u,u,D.e7n,u,u,u))
return new A.aa(260,u,A.aG(!1,u,!0,A.x(t,B.n,u,B.d,B.e,0,B.j),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.ddK(this,d),u,u,u,u,u,u,u),u)},
bGj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.r(16)
x=A.r(16)
w=A.r(16)
v=A.ai(B.f.j(0.1),1)
u=A.r(12)
t=A.ai(B.f.j(0.1),1)
u=A.w(j,k.aAr(d,80),B.a1,j,j,new A.u(B.x,j,t,u,j,j,B.l),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.y,j,j,S.ea,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aP,A.d(r,j,1,B.y,j,j,D.Bb,j,j,j)],t))
s=A.a1(A.x(s,B.n,j,B.d,B.e,0,B.j),1)
r=h?B.an.j(0.2):B.f.j(0.05)
q=A.r(999)
p=A.r(999)
o=A.r(999)
n=A.ai(h?H.bE.j(0.5):B.f.j(0.15),1)
m=h?B.d5:A2.yP
m=A.an(m,h?H.bE:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.b4(!1,B.H,!0,i,A.aG(!1,x,!0,A.w(j,A.G(A.a([u,B.cd,s,B.U,A.b4(!1,B.H,!0,q,A.aG(!1,p,!0,A.w(j,A.G(A.a([m,B.aY,A.d(l,j,j,j,j,j,A.ae(j,j,h?I.fL:A.dB(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.u(j,j,n,o,j,j,B.l),j,j,j,j,B.fe,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.ddN(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.T)],t),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.u(j,j,v,w,j,j,B.l),j,j,j,j,B.hc,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.ddO(k,d),j,j,j,j,j,j,j),B.h,B.x,0,j,j,j,j,j,B.T)}}
C.TU.prototype={
J(){return new C.aSa()},
c1N(d){return this.e.$1(d)}}
C.aSa.prototype={
a2(){this.a7()
this.pk()},
pk(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pk=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.c1N(q.c),$async$pk)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cmY(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cmZ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pk,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ad(d,B.Y,y.w).w,q=s.f,p=y.p,o=A.a([E.e0O(E.HI(s.d,s.r,q),1080,A.w(t,D.aSc,B.h,t,t,D.aLz,t,t,t,t,t,t,t,t)),D.b32],p),n=B.dg.j(0.2),m=A.r(999),l=A.ai(B.cO.j(0.35),1)
m=A.w(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.e2X,t,t,t),B.h,t,t,new A.u(n,t,l,m,t,t,B.l),t,t,t,t,L.uA,t,t,t)
l=B.an.j(0.2)
n=A.r(999)
x=A.ai(H.bE.j(0.5),1)
u.a.toString
w=A.an(B.dL,I.fL,t,t,t,12)
v=s.w
v=A.a([A.cG(B.aG,A.a([m,A.w(t,A.G(A.a([w,B.bG,A.d("LIDO",t,t,t,t,t,A.ae(t,t,A.dB(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.i,t,B.d,B.F,0,t),B.h,t,t,new A.u(l,t,x,n,t,t,B.l),t,t,t,t,P.fu,t,t,t),A.G(A.a([D.btX,B.bG,A.d(B.b.aV(B.m.q(A.dK(v)),2,"0")+" de "+B.lA[A.d5(v)-1]+" de "+A.d9(v),t,t,t,t,t,D.Bb,t,t,t)],p),B.i,t,B.d,B.F,0,t)],p),B.fk,t,8,8),B.J,A.d(s.b,t,t,t,t,t,D.e5X,t,t,t),B.J],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.agL(n,16,t))
else if(u.e)v.push(D.eo9)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.e7a,t,t,t))}if(B.b.R(q,"http"))B.c.v(v,A.a([B.aK,A.b4(!1,B.H,!0,A.r(12),A.aG(!1,A.r(12),!0,D.dnL,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cn_(s),t,t,t,t,t,t,t),B.h,B.bh,0,t,t,t,t,t,B.T)],p))
v.push(B.bo)
q=A.by(!0,t,A.a([new A.aa(t,224,new A.aL(B.Q,t,B.bL,B.u,o,t),t),new A.B(B.c1,A.x(v,B.n,t,B.d,B.e,0,B.j),t)],p),t,t,B.W,t,t,B.C,!0)
o=B.D.j(0.6)
n=B.f.j(0.2)
return new A.bM(B.aU,t,t,A.w(t,new A.aL(B.Q,t,B.X,B.u,A.a([q,A.ba(t,A.b4(!1,B.H,!0,t,A.aG(!1,t,!0,D.avg,B.b8,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cn0(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hB(0,new A.av(n,1,B.B,-1)),t,t,B.T),t,t,t,16,16,t)],p),t),B.a1,t,new A.aE(0,672,0,r.a.b*0.92),D.aKA,t,t,t,t,t,t,t,t),t)}}
C.zR.prototype={
J(){return new C.aLL()}}
C.aLL.prototype={
gbLz(){var x=this.a.c.e,w=A.a5(x).i("X<1>"),v=A.I(new A.X(x,new C.c1W(),w),w.i("N.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.R(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbLz(),t=y.p,s=A.a([A.d(v.b,w,1,B.y,w,w,S.ea,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.y,w,w,D.e7c,w,w,w))
s=A.a1(A.x(s,B.n,w,B.d,B.e,0,B.j),1)
r=B.f.j(0.1)
t=A.a([A.w(w,A.G(A.a([s,B.U,A.b4(!1,B.H,!0,w,A.aG(!1,w,!0,D.avg,B.b8,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.b8,w,w,B.T)],t),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKJ,w,w,w,w,D.b76,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fZ(B.f.j(0.12),w,w,w,3,(r+1)/s,U.WP))}s=u.length
t.push(A.a1(s===0?D.aRq:A.QA(!1,B.u,w,new C.c1Z(u),s,w,new C.c2_(x),!0,B.a9),1))
s=u.length
if(s>1)t.push(new A.B(D.b67,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.Bb,w,w,w),w))
return A.b4(!1,B.H,!0,w,A.x(t,B.i,w,B.d,B.e,0,B.j),B.h,K.CS,0,w,w,w,w,w,B.T)}}
C.azn.prototype={
A(d){return new C.abv(5,15,170,1,0.55,!1,B.cO,U.ZM,B.oU,D.e7X,null)}}
C.abv.prototype={
J(){return new C.alY(A.J(y.S,y.G),A.a([],y.f),new A.dy(0,$.az()),0,null,B.a_,A.ar(y.v),null,1,!1)}}
C.H4.prototype={}
C.alY.prototype={
gKs(){return this.a.f>0||this.e.a!==0||this.f.length!==0},
aI(d){var x,w=this
w.aS(d)
x=w.a.c
if(d.c!==x)w.d=M.eam(x)
w.nX()},
oo(d,e){var x,w,v=this
v.r=v.r+e*v.a.f
x=new C.cv3(v,e)
w=v.e
new A.bp(w,A.M(w).i("bp<2>")).au(0,x)
w=v.f
B.c.au(w,x)
B.c.cS(w,new C.cv2())},
bGD(d){var x,w,v=this,u=v.e.H(0,d.gcq())
if(u==null)return
x=v.f
u.d=!1
x.push(u)
w=v.c
if(w!=null){w=A.bN(w,B.al)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)B.c.a9(x)
v.nX()},
A(d){var x=this,w=null,v=x.gbGC(),u=x.a
u.toString
return new A.ew(!0,A.qf(B.bs,new A.da(A.cD(w,w,w,new C.aOM(x,u,x.mc$),B.Al),w),w,v,new C.cv4(x),w,new C.cv5(x),w,w,v),w)}}
C.aOM.prototype={
ah(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a5.gae(0))return
x=a5.a
w=a5.b
a4.c.clipRect(A.hz(new A.ac(0,0,0+x,0+w)),$.lL()[1],!0)
v=B.k.eu(x/5)+1
u=B.k.eu(w/5)+1
t=new Float32Array(v*u)
x=a3.b
w=x.e
w=A.I(new A.bp(w,A.M(w).i("bp<2>")),y.G)
B.c.v(w,x.f)
s=1/a3.c.e
r=x.r*0.11
for(q=r*1.5,p=y.S,o=0;o<u;++o)for(n=o*v,m=o*5,l=0;l<v;++l){k=l*5
j=x.d
if(j===$){i=x.a.c
j=new M.afH(A.dc(512,0,!1,p))
j.aeC(i)
x.d=j}i=k*s
h=m*s
g=j.a7e(i,h,r)
j=x.d
if(j===$){f=x.a.c
j=new M.afH(A.dc(512,0,!1,p))
j.aeC(f)
x.d=j}e=0.5+0.62*g+0.17*j.a7e(i*2.3+7,h*2.3,q)
for(i=w.length,d=0;d<w.length;w.length===i||(0,A.L)(w),++d){a0=w[d]
h=a0.a
a1=k-h.a
a2=m-h.b
e+=a0.b*Math.exp(-(a1*a1+a2*a2)/5200)}t[n+l]=e}a3.bWp(a4,t,v,u)
a3.bGB(a4,t,v,u)},
bWp(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=f*g,j=new Float32Array(k*2),i=new Int32Array(k)
for(x=this.c,w=x.y,x=x.z,v=0;v<k;++v){u=v*2
j[u]=B.m.a3(v,f)*5
j[u+1]=B.m.hF(v,f)*5
i[v]=A.aI(w,x,B.k.K((e[v]-0.12)/0.62,0,1)).N()}x=f-1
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
t[o]=m}l=C.eJY(D.fou,j,i,t,null)
$.as()
d.c6Y(l,D.aHy,A.aD())
l.m()},
bGB(a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=y.n,a6=A.a([],a5),a7=A.a([],a5)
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
for(g=B.k.eu(j*x),m=i*x,f=h+5,e=r+5;g<=B.k.dl(m);++g){d={}
d.a=0
a0=new C.c9p(d,g/x,w)
a0.$6(o,n,h,r,1,0)
a0.$6(n,l,f,r,0,1)
a0.$6(k,l,h,e,1,0)
a0.$6(o,k,h,r,0,1)
a1=B.m.a3(g,5)===0?a7:a6
for(a2=0;a3=a2+3,a3<d.a;a2+=4){a1.push(w[a2])
a1.push(w[a2+1])
a1.push(w[a2+2])
a1.push(w[a3])}}}for(v=[new A.aK(a6,1,0.62),new A.aK(a7,2,1)],u=v.length,s=a5.y,m=a5.z,a5=a5.x,a4=0;a4<u;++a4){f=v[a4]
e=new Float32Array(A.jg(f.a))
$.as()
a3=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
a3.r=A.aI(A.aI(s,m,0.5),a5,f.c).gB(0)
a3.c=f.b
a3.d=B.b7
a8.aUj(D.dzN,e,a3)}},
bl(d){return!d.c.lo(0,this.c)}}
C.atc.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=A9.fo(x)
x=t.c
x.toString
w=Ab.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
C.b4f.prototype={
aj(){this.bai()
this.nX()},
m(){var x=this.oA$
if(x!=null)x.m()
x=this.mc$
x.a4$=$.az()
x.X$=0
this.baj()}}
var z=a.updateTypes(["C(ib)","wk(b2<c,p>)","p(wk,wk)","p(ib,ib)","a3<~>()","TU(A)","zR(A,cb<O>,cb<O>)","~(eL)","~(H4)","C(H4)","a3<c?>(ib)"])
C.blm.prototype={
$1(d){return d<0||d>=(this.a.length/2|0)},
$S:35}
C.bll.prototype={
$1(d){d.a.delete()
return null},
$S:1114}
C.dW_.prototype={
$1(d){return new C.wk(d.a,d.b)},
$S:z+1}
C.dW0.prototype={
$2(d,e){return B.b.ad(e.a,d.a)},
$S:z+2}
C.dYM.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dYN.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dYO.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+3}
C.ddF.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.ddG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ddH.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bA(x.e)},
$S:0}
C.ddI.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.ddC.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.ddD.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.ddE.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.ddA.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bI(y.j.a(B.R.bx(0,w,null)),new C.ddy(),y.N).dn(0)
w=x.c
if(w!=null)x.a.as=J.mN(y.I.a(B.R.bx(0,w,null)),new C.ddz(),y.N,y.y)},
$S:0}
C.ddy.prototype={
$1(d){return A.n(d)},
$S:26}
C.ddz.prototype={
$2(d,e){return new A.b2(A.n(d),J.E(e,!0),y.k)},
$S:524}
C.ddB.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.ddP.prototype={
$0(){var x=this.a,w=A.cs(x.Q,y.N)
w.E(0,this.b.gW8())
return x.Q=w},
$S:0}
C.ddq.prototype={
$0(){var x=this.a,w=A.c9(x.as,y.N,y.y)
w.n(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.ddn.prototype={
$1(d){this.a.a.toString
return new C.TU(this.b,!0,C.f79(),null)},
$S:z+5}
C.ddp.prototype={
$3(d,e,f){return new C.zR(this.a,new C.ddo(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.ddo.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
C.ddU.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbF(0).at
x.toString
v=B.c.gd1(v).Q
v.toString
w.fm(B.k.K(x+this.b,0,v),B.ce,B.cR)},
$S:0}
C.ddw.prototype={
$0(){var x=this.a
x.l(new C.ddv(x))
x.Hy()},
$S:0}
C.ddv.prototype={
$0(){return this.a.r=""},
$S:0}
C.ddu.prototype={
$0(){var x=this.a
x.l(new C.ddt(x,this.b))
x.Hy()},
$S:0}
C.ddt.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dds.prototype={
$0(){var x=this.a
return x.l(new C.ddr(x,this.b))},
$S:0}
C.ddr.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.ddL.prototype={
$2(d,e){var x=null,w=A.r(16),v=A.ai(D.LR,1),u=y.p
return A.w(x,A.x(A.a([A.w(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.af,A.x(A.a([A.w(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.r(4),x,x,B.l),x,14,x,x,x,x,x,x),B.M,A.rb(B.v,A.w(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.r(4),x,x,B.l),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.j),x)],u),B.as,x,B.d,B.e,0,B.j),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.l),x,x,x,x,x,x,x,x)},
$S:120}
C.ddM.prototype={
$2(d,e){return this.a.bnf(this.b[e])},
$S:28}
C.ddJ.prototype={
$0(){return this.a.beM(this.b)},
$S:0}
C.ddR.prototype={
$0(){var x=this.a
return x.l(new C.ddQ(x))},
$S:0}
C.ddQ.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.ddT.prototype={
$2(d,e){return B.cd},
$S:11}
C.ddS.prototype={
$2(d,e){var x=this.a
return x.bnj(J.t(x.f,e))},
$S:28}
C.ddx.prototype={
$3(d,e,f){var x=null
return A.w(x,D.aRB,B.h,B.x,x,x,x,this.a,x,x,x,x,x,x)},
$S:47}
C.ddK.prototype={
$0(){return this.a.aDZ(this.b)},
$S:0}
C.ddO.prototype={
$0(){return this.a.aDZ(this.b)},
$S:0}
C.ddN.prototype={
$0(){return this.a.Co(this.b)},
$S:0}
C.cmY.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.cmZ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cn_.prototype={
$0(){return A.jj(A.dj(this.a.f,0,null),B.ei,null)},
$S:0}
C.cn0.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.c1W.prototype={
$1(d){return B.b.R(d,"http")},
$S:1}
C.c2_.prototype={
$1(d){var x=this.a
return x.l(new C.c1X(x,d))},
$S:27}
C.c1X.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c1Z.prototype={
$2(d,e){var x=null
return A.aO(new A.b7(Ac.tQ,A.i_(this.a[e],B.v,1120,new C.c1Y(),B.cT,!1,x,x,x,x,x,B.cl,x),x),x,x,x)},
$S:526}
C.c1Y.prototype={
$3(d,e,f){return D.btd},
$S:132}
C.cv3.prototype={
$1(d){var x=d.d?this.a.a.r:0,w=d.c,v=d.b,u=this.b
w+=(60*(x-v)-9*w)*u
d.c=w
d.b=v+w*u},
$S:z+8}
C.cv2.prototype={
$1(d){return Math.abs(d.b)<0.004&&Math.abs(d.c)<0.02},
$S:z+9}
C.cv4.prototype={
$1(d){var x=this.a,w=d.gcq(),v=new C.H4(d.gem())
x.e.n(0,w,v)
w=x.c
if(w!=null){w=A.bN(w,B.al)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)v.b=x.a.r
x.nX()},
$S:68}
C.cv5.prototype={
$1(d){var x=this.a,w=x.e.h(0,d.gcq())
if(w!=null)w.a=d.gem()
w=x.c
if(w!=null){w=A.bN(w,B.al)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)x.nX()},
$S:232}
C.c9p.prototype={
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
$S:1119};(function aliases(){var x=C.atc.prototype
x.bai=x.aj
x.baj=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"f79","dYs",10)
w(C.aq_.prototype,"gbuZ","pk",4)
v(C.alY.prototype,"gbGC","bGD",7)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[C.blk,C.wk,C.H4])
w(A.bD,[C.blm,C.bll,C.dW_,C.dYM,C.dYN,C.ddy,C.ddn,C.ddp,C.ddx,C.c1W,C.c2_,C.c1Y,C.cv3,C.cv2,C.cv4,C.cv5,C.c9p])
v(C.c1F,A.eR)
w(A.cn,[C.dW0,C.dYO,C.ddz,C.ddL,C.ddM,C.ddT,C.ddS,C.c1Z])
w(A.R,[C.Ls,C.TU,C.zR,C.abv])
w(A.Z,[C.aq_,C.aSa,C.aLL,C.atc])
w(A.c3,[C.ddF,C.ddG,C.ddH,C.ddI,C.ddC,C.ddD,C.ddE,C.ddA,C.ddB,C.ddP,C.ddq,C.ddo,C.ddU,C.ddw,C.ddv,C.ddu,C.ddt,C.dds,C.ddr,C.ddJ,C.ddR,C.ddQ,C.ddK,C.ddO,C.ddN,C.cmY,C.cmZ,C.cn_,C.cn0,C.c1X])
v(C.azn,A.U)
v(C.b4f,C.atc)
v(C.alY,C.b4f)
v(C.aOM,A.bx)
x(C.atc,Ad.f6)
x(C.b4f,Ae.Fm)})()
A.bm(b.typeUniverse,JSON.parse('{"TU":{"R":[],"h":[]},"Ls":{"R":[],"h":[]},"aq_":{"Z":["Ls"]},"aSa":{"Z":["TU"]},"zR":{"R":[],"h":[]},"aLL":{"Z":["zR"]},"azn":{"U":[],"h":[]},"abv":{"R":[],"h":[]},"alY":{"Z":["abv"]},"aOM":{"bx":[],"aQ":[]}}'))
var y=(function rtii(){var x=A.D
return{J:x("bca"),b:x("wk"),O:x("o<F>"),g:x("o<aF>"),T:x("o<a3<@>>"),R:x("o<fS>"),t:x("o<S<c,@>>"),s:x("o<c>"),p:x("o<h>"),f:x("o<H4>"),n:x("o<O>"),Y:x("K<wk>"),a:x("K<ib>"),j:x("K<@>"),k:x("b2<c,C>"),P:x("S<c,@>"),I:x("S<@,@>"),w:x("de"),U:x("ib"),K:x("T"),N:x("c"),W:x("z<c>"),G:x("H4"),v:x("hH"),y:x("C"),z:x("@"),S:x("p"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHy=new A.AH(2,"dst")
D.aJI=new A.aE(0,1/0,38,1/0)
D.aJT=new A.aE(52,1/0,0,1/0)
D.aJV=new A.aE(0,1/0,215,235)
D.aVx=new A.F(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aKl=new A.u(D.aVx,null,null,B.fp,Y.vi,null,B.l)
D.aY4=new A.F(0.14901960784313725,1,1,1,B.p)
D.KK=new A.av(D.aY4,1,B.B,-1)
D.aIZ=new A.bs(D.KK,D.KK,B.A,D.KK)
D.aKA=new A.u(B.x,null,D.aIZ,A3.i6,null,null,B.l)
D.Zx=new A.F(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cuO=x([D.Zx,B.x],y.O)
D.c4M=new A.b1(B.aN,B.b5,B.P,D.cuO,null,null)
D.aKH=new A.u(null,null,null,null,null,D.c4M,B.l)
D.aIT=new A.bs(B.A,B.A,B.BP,B.A)
D.aKJ=new A.u(K.CS,null,D.aIT,null,null,null,B.l)
D.cPh=x([D.Zx,Q.CZ],y.O)
D.c4_=new A.b1(B.aN,B.b5,B.P,D.cPh,null,null)
D.aLz=new A.u(null,null,null,null,null,D.c4_,B.l)
D.e7X=new A.v(!0,null,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b2y=new C.azn(null)
D.dXy=new A.aa(1/0,132,D.b2y,null)
D.aT1=new A.uB(B.BN,B.a1,D.dXy,null)
D.aRm=new A8.E6(D.aT1,null)
D.oN=new A.F(0.5490196078431373,1,1,1,B.p)
D.e64=new A.v(!0,D.oN,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eql=new A.H("Este post ainda n\xe3o tem slides publicados na base.",null,D.e64,B.I,null,null,null,null,null,null,null)
D.dnY=new A.B(Af.k4,D.eql,null)
D.aRq=new A.cS(B.v,null,null,D.dnY,null)
D.Zw=new A.F(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a5m=new A.a9(B.eh,32,D.Zw,null,null,null)
D.aRt=new A.cS(B.v,null,null,D.a5m,null)
D.bvo=new A.a9(B.EG,28,B.np,null,null,null)
D.aRB=new A.cS(B.v,null,null,D.bvo,null)
D.btg=new A.a9(T.jB,32,B.np,null,null,null)
D.aS0=new A.cS(B.v,null,null,D.btg,null)
D.bAt=new A.a9(B.eh,40,D.Zw,null,null,null)
D.aSc=new A.cS(B.v,null,null,D.bAt,null)
D.LR=new A.F(0.0784313725490196,1,1,1,B.p)
D.cVN=x([B.kq,B.K,Q.CZ],y.O)
D.c3v=new A.b1(B.aR,B.aU,B.P,D.cVN,B.ze,null)
D.aKL=new A.u(null,null,null,null,null,D.c3v,B.l)
D.b32=new A.cd(D.aKL,B.ax,null,null)
D.b67=new A.P(0,8,0,20)
D.a1a=new A.P(13,0,0,0)
D.b76=new A.P(16,12,16,10)
D.e9Q=new A.v(!0,B.ng,null,"PlayfairDisplay",null,null,14,null,B.bF,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esz=new A.H("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e9Q,null,null,null,null,null,null,null,null)
D.baY=new A.aR(1,B.O,D.esz,null)
D.btd=new A.a9(B.EG,40,B.np,null,null,null)
D.btX=new A.a9(O.OA,14,D.oN,null,null,null)
D.bt7=new A.ah(985170,"MaterialIcons",!1)
D.bu2=new A.a9(D.bt7,16,B.cO,null,null,null)
D.bwC=new A.a9(B.dL,12,I.fL,null,null,null)
D.bwT=new A.a9(B.iS,16,B.cO,null,null,null)
D.bx8=new A.a9(T.jB,14,B.o,null,null,null)
D.bzQ=new A.a9(B.eh,36,B.c0,null,null,null)
D.ZF=new A.F(0.45098039215686275,1,1,1,B.p)
D.bBp=new A.a9(O.OA,14,D.ZF,null,null,null)
D.cAW=x([],A.D("o<wk>"))
D.eoj=new A.H("Ler mat\xe9ria original",null,R.fi,null,null,null,null,null,null,null,null)
D.btJ=new A.a9(A4.hy,14,B.f,null,null,null)
D.cLR=x([D.eoj,B.N,D.btJ],y.p)
D.dQ9=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cLR,null)
D.dnL=new A.B(Ai.jw,D.dQ9,null)
D.Bb=new A.v(!0,D.oN,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehc=new A.H("Toque para passar os slides estilo carrossel",null,D.Bb,null,null,null,null,null,null,null,null)
D.dol=new A.B(D.a1a,D.ehc,null)
D.dzN=new W.aGf(1,"lines")
D.aXm=new A.F(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aUN=new A.F(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aYA=new A.F(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cIu=x([D.aXm,D.aUN,D.aYA],y.O)
D.c3H=new A.b1(B.aN,B.b5,B.P,D.cIu,B.dM,null)
D.aL_=new A.u(null,null,null,null,null,D.c3H,B.l)
D.b2Z=new A.cd(D.aL_,B.ax,null,null)
D.dA9=new A.dA(0,0,0,0,null,null,D.b2Z,null)
D.aM0=new A.u(B.dg,null,null,null,null,null,B.ac)
D.b3j=new A.cd(D.aM0,B.ax,null,null)
D.dXK=new A.aa(6,6,D.b3j,null)
D.dAA=new A.dA(null,-2,-4,null,null,null,D.dXK,null)
D.avg=new A.aa(40,40,B.PC,null)
D.dXE=new A.aa(null,36,null,null)
D.e2X=new A.v(!0,G.iJ,null,null,null,null,11,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5X=new A.v(!0,B.f,null,null,null,null,24,B.ak,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7a=new A.v(!0,A_.u6,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7c=new A.v(!0,D.oN,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7g=new A.v(!0,G.iJ,null,null,null,null,10,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7n=new A.v(!0,D.oN,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eee=new A.v(!0,D.ZF,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2d=new A.v(!0,B.f,null,"PlayfairDisplay",null,null,32,B.V,B.bF,null,null,null,1,null,null,null,null,null,null,null,null,null,B.acy,null,null,null)
D.ekW=new A.H("Feed Jur\xeddico",null,D.e2d,null,null,null,null,null,null,null,null)
D.ax0=new A.v(!0,B.f,null,null,null,null,20,B.ak,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.el9=new A.H("POSTS RESUMIDOS",null,D.ax0,null,null,null,null,null,null,null,null)
D.eab=new A.v(!0,B.xA,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eo9=new A.H("Carregando a not\xedcia completa...",null,D.eab,null,null,null,null,null,null,null,null)
D.ebc=new A.v(!0,G.iJ,null,null,null,null,10,B.V,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eon=new A.H("EM TEMPO REAL",null,D.ebc,null,null,null,null,null,null,null,null)
D.e9m=new A.v(!0,G.iJ,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ep8=new A.H("Tentar de novo",null,D.e9m,null,null,null,null,null,null,null,null)
D.eqL=new A.H("NOT\xcdCIAS JUR\xcdDICAS",null,D.ax0,null,null,null,null,null,null,null,null)
D.fif=new A.z("feed-desktop-alternancia-areas",y.W)
D.fou=new C.c1F(0,"triangles")})()};
(a=>{a["5RpSpybtbG92KEKuakfM3PCle1s="]=a.current})($__dart_deferred_initializers__);