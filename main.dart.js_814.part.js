((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,O,K,P,Q,R,S,T,U,V,H,W,X,E,Y,C={
b7N(d){var x,w,v,u,t,s,r,q,p,o,n=E.cB(d.w),m=E.cB(d.z),l=E.cB(d.as)
if(l.length===0){x=A.V("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).bq(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cB(d.ay).toLowerCase()==="conceitual"&&B.b.k(E.cB(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cB(w).length!==0)w.toString
else w=E.cB(d.e)
v=d.f
if(E.cB(v).length!==0)v.toString
else v=E.cB(d.e)
return new A.eb(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.V("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).bq(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cB(d.at)+" "+n+" "+E.cB(d.f)+" "+E.cB(w)
s=A.V("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).bq(t)
r=A.V("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).bq(t)
q=A.V('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).bq(t)
if(q!=null)p="Al\xednea "+A.n(q.b[1])
else if(r!=null)p="Inciso "+r.b[1].toUpperCase()
else if(s!=null){v=s.b[1]
if(B.b.k(v.toLowerCase(),"\xfanico"))p="Par\xe1grafo \xfanico"
else{v=v
v.toString
p=v}}else if(B.b.k(t.toLowerCase(),"caput"))p="Caput"
else p=u.length!==0?"Caput":null
v=u.length===0
o=v?"TEMA":"ARTIGO"
w=v?E.cB(w):"Art. "+u
return new A.eb(["LEI",l,o,w,p==null?null:new A.W("PARTE",p)])},
f65(d){var x,w,v,u,t,s=new C.dZA(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cB(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cB(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cB(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cB(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.K)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dg(r,u,0))t=A.dg(u,r,0)
else t=!0
if(t)continue
if(B.c.aO(p,new C.dZz(u)))continue
p.push(u)
o.push(v)}return o},
e9L(d,e,f,g){return new C.agr(f,g,e,d,null)},
dZA:function dZA(){},
dZB:function dZB(d){this.a=d},
dZz:function dZz(d){this.a=d},
agr:function agr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akr:function akr(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=0
_.ax=_.at=_.as=_.Q=_.z=_.y=!1
_.ay=0
_.cx=_.CW=_.ch=null
_.cy=!1
_.dy=_.dx=_.db=$
_.fr=g
_.fx=-1
_.fy=!1
_.eG$=h
_.bY$=i
_.c=_.a=null},
cie:function cie(d){this.a=d},
cif:function cif(d){this.a=d},
cig:function cig(d){this.a=d},
chX:function chX(d){this.a=d},
cib:function cib(d){this.a=d},
chK:function chK(d){this.a=d},
chM:function chM(d,e){this.a=d
this.b=e},
chN:function chN(d){this.a=d},
chO:function chO(d){this.a=d},
chP:function chP(d,e,f){this.a=d
this.b=e
this.c=f},
chQ:function chQ(d){this.a=d},
chT:function chT(d,e){this.a=d
this.b=e},
chY:function chY(d){this.a=d},
chZ:function chZ(d,e,f){this.a=d
this.b=e
this.c=f},
ci_:function ci_(d){this.a=d},
chW:function chW(){},
chU:function chU(d){this.a=d},
chV:function chV(d){this.a=d},
ci0:function ci0(d){this.a=d},
chS:function chS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
chR:function chR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ci8:function ci8(d,e){this.a=d
this.b=e},
ci9:function ci9(d,e,f){this.a=d
this.b=e
this.c=f},
ci7:function ci7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ci3:function ci3(d,e){this.a=d
this.b=e},
ci2:function ci2(d,e){this.a=d
this.b=e},
ci1:function ci1(d){this.a=d},
cia:function cia(d){this.a=d},
ci6:function ci6(){},
ci4:function ci4(d){this.a=d},
ci5:function ci5(d){this.a=d},
chL:function chL(d){this.a=d},
cid:function cid(d,e){this.a=d
this.b=e},
cic:function cic(d,e,f){this.a=d
this.b=e
this.c=f},
asN:function asN(){}},D,L,Z,A_,A0,A1,F,M,A2,I,A3,A4,G,A5,A6
J=c[1]
A=c[0]
B=c[2]
N=c[601]
O=c[303]
K=c[321]
P=c[599]
Q=c[602]
R=c[514]
S=c[340]
T=c[919]
U=c[529]
V=c[991]
H=c[294]
W=c[574]
X=c[344]
E=c[260]
Y=c[994]
C=a.updateHolder(c[77],C)
D=c[1161]
L=c[292]
Z=c[273]
A_=c[280]
A0=c[279]
A1=c[274]
F=c[247]
M=c[1148]
A2=c[432]
I=c[258]
A3=c[78]
A4=c[1143]
G=c[232]
A5=c[926]
A6=c[467]
C.agr.prototype={
J(){return new C.akr(D.bcm,Y.zi,A.ar(y.N),new A.dz(0,$.aA()),null,null)}}
C.akr.prototype={
gDd(){this.a.toString
return new E.FB()},
gqD(){var x,w=this,v=w.db
if(v===$){x=A.bJ(null,B.ju,null,1,null,w)
w.db!==$&&A.aW()
w.db=x
v=x}return v},
gHQ(){var x,w=this,v=w.dx
if(v===$){x=A.bJ(null,B.f3,null,1,null,w)
w.dx!==$&&A.aW()
w.dx=x
v=x}return v},
gPC(){var x,w=this,v=w.dy
if(v===$){x=A.bJ(null,P.fQ,null,1,1,w)
w.dy!==$&&A.aW()
w.dy=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.o8()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aO.p1$.push(new C.cie(w))
w.a.toString
$.aO.p1$.push(new C.cif(w))
if(w.a.d!=null)$.aO.p1$.push(new C.cig(w))},
m(){var x=this,w=x.fr
w.a4$=$.aA()
w.X$=0
x.gqD().m()
x.gHQ().m()
x.gPC().m()
w=x.CW
if((w==null?null:w.m())==null)A.dl(null,y.H)
x.b9A()},
aKc(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.dl(null,y.H)
x=w.cx
return x==null?w.cx=new C.chX(w).$0():x},
K_(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$K_=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aKc(),$async$K_)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.h2(0,B.a_),$async$K_)
case 8:r.el(0)
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.ak(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$K_,w)},
bZ8(){var x,w,v=this
if(v.at)return
A.uT()
v.K_()
x=v.y?0:1
v.l(new C.cib(v))
w=v.c
if(w!=null&&A.ad(w,B.ak,y.w).w.ax)v.gqD().sB(0,x)
else{w=v.gqD()
w.z=B.dA
w.iM(x,B.fe,B.ju)}},
a2D(){var x=this.c
if(x!=null&&A.ad(x,B.ak,y.w).w.ax)this.gPC().sB(0,1)
else this.gPC().ka(0,0)},
bi7(d,e){var x,w,v,u=this
if(u.at||e<=0)return
x=d.d.a
if(u.y){u.fy=!0
w=u.fr
w.sB(0,w.a+x)}else{w=u.gqD()
w.aS(0)
v=w.x
v===$&&A.e()
w.sB(0,B.k.K(v+Math.abs(x)/e,0,1))}},
bi8(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=J.e68(w.a)>e*0.28
u=Math.abs(x)>650
if(v||u)q.w1((v?w.a<0:x<0)?"compreendido":"revisar")
else w.sB(0,0)
return}w=q.gqD()
t=w.x
t===$&&A.e()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.uT()
q.K_()
q.l(new C.chK(q))}r=s?1:0
t=q.c
if(t!=null&&A.ad(t,B.ak,y.w).w.ax)w.sB(0,r)
else{w.z=B.dA
w.iM(r,B.fe,B.ju)}},
o8(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q
var $async$o8=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(Z.HH("flashcard"),$async$o8)
case 2:s=e
r=J
x=3
return A.b(L.ng("flashcards_favoritos_v1",null,null),$async$o8)
case 3:r=r.uj(e)
q=J
x=4
return A.b(L.ng("flashcards_favoritos_excluidos_v1",null,null),$async$o8)
case 4:u=t.ee_(s,r,q.uj(e))
if(v.c!=null)v.l(new C.chM(v,u))
return A.k(null,w)}})
return A.l($async$o8,w)},
tf(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$tf=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new C.chN(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a2D()
x=1
break}s.l(new C.chO(s))
u=4
x=7
return A.b(s.gDd().Ae(s.d),$async$tf)
case 7:r=e
x=8
return A.b(A.bi(),$async$tf)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+B.c.a5(n.guY(),"|")
l=A.ej(J.r(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new C.chP(s,r,o))
s.a2D()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.chQ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tf,w)},
gnn(){var x=this
return J.bB(x.e)||x.r>=J.am(x.e)?null:J.r(x.e,x.r)},
Jq(d){return this.buk(d)},
buk(d){var x=0,w=A.m(y.H),v=this,u
var $async$Jq=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.l(new C.chT(v,d))
u=v.f
u=A.I(u,A.N(u).c)
x=2
return A.b(A_.Ag("flashcards_favoritos_v1",u,null,null),$async$Jq)
case 2:u=d.a
x=3
return A.b(A0.NF("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$Jq)
case 3:x=4
return A.b(A1.ND("flashcard",u,v.f.k(0,u)),$async$Jq)
case 4:return A.k(null,w)}})
return A.l($async$Jq,w)},
w1(d){return this.bQk(d)},
bQk(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$w1=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gnn()
if(k==null||r.at){x=1
break}A.uT()
r.fx=d==="compreendido"?-1:1
r.l(new C.chY(r))
u=3
q=r.gDd().qa(k,d)
n=r.c
x=n!=null&&A.ad(n,B.ak,y.w).w.ax?6:8
break
case 6:r.gHQ().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gHQ().ka(0,0),$async$w1)
case 9:case 7:x=10
return A.b(q,$async$w1)
case 10:x=11
return A.b(A.bi(),$async$w1)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+B.c.a5(n.guY(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new C.chZ(r,d,k))
r.gqD().sB(0,0)
r.gHQ().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aN("Int",o,n),$async$w1)
case 12:if(!r.as&&r.c!=null)r.a2D()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new C.ci_(r))
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$w1,w)},
S8(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$S8=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.ll(null,null,!0,null,new C.chW(),p,null,!0,y.y),$async$S8)
case 6:q=e
if(J.E(q,!0)&&r.c!=null){p=r.c
p.toString
A.ag(p,!1).cf()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$S8,w)},
alC(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,B.cg,B.I,w,w)
return A.bw(!0,w,A.a([D.byW,B.J,D.erE,B.M,v,B.bp,A.cE(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gagq(),w),B.z,A.f7(B.lP,w,new C.ci0(x),w)],y.p),w,w,w,w,w,B.C,!1)},
aDE(d,e,f){var x=G.vR(d.d)
return A.d9(new C.chS(this,e,F.edz(I.HI(e?d.c:d.b)),d,x,x,f))},
am9(){var x,w,v,u,t,s=this,r=null,q=s.gnn()
q.toString
x=C.f65(q)
w=A.a1(A.d(""+(s.r+1)+" de "+J.am(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,B.cg,r,r,r),1)
v=s.f.k(0,q.a)?N.hW:Q.jB
u=q.d
t=y.p
v=A.G(A.a([w,A.be(r,r,r,r,A.an(v,G.vR(u),r,r,r,r),r,r,new C.ci8(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),B.i,r,B.d,B.e,0,r)
w=s.ay
w=w<=0?0:B.k.K((s.w+s.x)/w,0,1)
u=G.vR(u)
return A.w(A.a([v,A.fL(B.a0,A.q(99),u,D.fhT,6,w,r),B.J,A.a1(A.d9(new C.ci9(s,q,x)),1),B.J,A.cU(s.gqD(),new C.cia(s),r,r)],t),B.i,r,B.d,B.e,0,B.j)},
blj(d){var x=null,w=d?this.gbM9():new C.chL(this),v=this.gnn()
return A.G(A.a([new A.dQ(w,"Fechar e voltar",D.fcq),B.U,D.baC,A.an(W.jC,G.vR(v==null?x:v.d),x,x,x,x)],y.p),B.i,x,B.d,B.e,0,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.c_(w.e)&&!w.as&&w.gnn()!=null
if(w.Q)x=(w.as||w.gnn()==null)&&J.c_(w.e)
else x=!1
return A.bEx(!u,A.bE(v,B.L,A.cp(!1,A.aQ(new A.b8(D.aJw,A.d9(new C.cic(w,x,u)),v),v,v,v),B.W,!0),v,v,D.fdQ),new C.cid(w,u),y.K)}}
C.asN.prototype={
aU(){this.ba()
this.c1()
this.h4()},
m(){var x=this,w=x.bY$
if(w!=null)w.U(0,x.gfW())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["a6<~>()","~()","ih(A)"])
C.dZA.prototype={
$1(d){var x,w,v={}
v.a=I.HI(d).toLowerCase()
A6.mK.ar(0,new C.dZB(v))
x=B.b.cF(v.a,A.V("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.V("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a4(x,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a4(v,w," "))},
$S:6}
C.dZB.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a4(w,d,e)},
$S:33}
C.dZz.prototype={
$1(d){var x=this.a
return d===x||B.b.k(d,x)||B.b.k(x,d)},
$S:1}
C.cie.prototype={
$1(d){return this.a.tf()},
$S:5}
C.cif.prototype={
$1(d){this.a.aKc()},
$S:5}
C.cig.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a2D()},
$S:5}
C.chX.prototype={
$0(){var x=0,w=A.m(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pP():n
x=6
return A.b(r.hq(0.55),$async$$0)
case 6:x=7
return A.b(r.Nf("assets/audio/swoosh.mp3"),$async$$0)
case 7:o.cy=!0
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
q=A.a2(l)
p=A.ak(l)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
s.a.cx=null
x=t.pop()
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$$0,w)},
$S:29}
C.cib.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
C.chK.prototype={
$0(){return this.a.y=!0},
$S:0}
C.chM.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.chN.prototype={
$0(){var x=this.a,w=x.a.d
w.toString
x.e=w
x.ay=w.length
x.r=0
x.y=!1
x.x=x.w=0
x.Q=!0
x.z=x.as=!1
x.ch=null},
$S:0}
C.chO.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
C.chP.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.Q(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
C.chQ.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
C.chT.prototype={
$0(){var x,w=this.a,v=A.ct(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
C.chY.prototype={
$0(){return this.a.at=!0},
$S:0}
C.chZ.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.I(v.e,y.f)
x=w
J.b6(x,this.c)
v.e=x}++v.r
v.y=!1
v.fr.sB(0,0)
v.as=v.r>=J.am(v.e)},
$S:0}
C.ci_.prototype={
$0(){return this.a.at=!1},
$S:0}
C.chW.prototype={
$1(d){var x=null
return O.mM(A.a([A.du(A4.ayO,D.fgY,x,x,new C.chU(d),x,x),A.cE(U.B9,D.fhO,new C.chV(d),x)],y.p),x,D.evg,D.fdq,x,D.ehi)},
$S:z+2}
C.chU.prototype={
$0(){return A.ag(this.a,!1).aK(!0)},
$S:0}
C.chV.prototype={
$0(){return A.ag(this.a,!1).aK(!1)},
$S:0}
C.ci0.prototype={
$0(){var x=this.a.c
x.toString
return A.ag(x,!1).dd()},
$S:0}
C.chS.prototype={
$2(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5={},a6=a8.b
a6=isFinite(a6)?a6:360
x=a8.d
x=isFinite(x)?x:420
w=a6<380
v=a6>=720
if(w)u=18
else u=v?34:26
t=a3.b
if(t)if(w)s=18
else{r=v?23:20
s=r}else if(w)s=22
else{r=v?27:24
s=r}a5.a=s
r=a3.c
q=r.length
if(q>180){s-=2
a5.a=s
p=s}else p=s
q=q>340?a5.a=p-2:p
o=t?16:18
if(q<o)a5.a=o
q=a3.d
p=t?"verso":"frente"
n=a3.e
m=y.W
if(t){l=A.aI(n,B.a0,0.72)
l.toString
k=A.aI(n,B.y,0.82)
k.toString
j=A.aI(n,D.aWA,0.88)
j.toString
j=A.a([l,k,j],m)
l=j}else{l=A.aI(n,B.D,0.38)
l.toString
k=A.aI(n,B.D,0.62)
k.toString
j=A.aI(n,B.D,0.8)
j.toString
j=A.a([l,k,j],m)
l=j}k=A.q(w?24:30)
j=A.ai(B.f.j(0.16),1)
i=a3.f
h=A.a([new A.bv(0,B.am,i.j(0.3),B.Hk,30),new A.bv(0,B.am,B.D.j(0.42),B.rY,24)],y.V)
g=A.cO(0,new A.dc(A.Im(x<430?66:96,!0,!1,i,a4,!1,!1),a4),a4,0,0,0)
m=A.bb(a4,A.v(a4,a4,B.h,a4,a4,new A.t(a4,a4,a4,A.q(999),a4,new A.aZ(B.a2,B.aE,B.P,A.a([B.K,i.j(0.85),B.K],m),a4,a4),B.l),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=C.b7N(q).a[0]
a0=C.b7N(q).a[1]
a1=C.b7N(q).a[2]
a2=C.b7N(q).a[3]
B.c.v(e,A.a([F.epC("flashcard-tema-topico-frente",n,C.b7N(q).a[4],d,a1,a0,a2),B.bx],f))}e.push(A.a1(A.d9(new C.chR(a5,a3.a,t,n,r,a3.r)),1))
return A.v(a4,new A.aL(B.Q,a4,B.X,B.u,A.a([g,m,new A.B(new A.P(u,u,u,i),A.w(e,B.i,a4,B.d,B.e,0,B.j),a4)],f),a4),B.a1,a4,a4,new A.t(a4,a4,j,k,h,new A.aZ(B.aJ,B.b2,B.P,l,a4,a4),B.l),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:261}
C.chR.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aI(m.d,D.aTF,0.85)
w=A.q(18)
v=A.ai(B.f.j(0.18),1)
j.push(A.v(l,new H.jI(A.d(h,D.feH,l,l,l,l,A.ae(l,l,B.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,B.q,l,1.45,!0,l,l,l,l,l,l,l,l),B.lJ,l,l),l),B.h,l,l,new A.t(x,l,v,w,l,l,B.l),l,l,D.fcj,l,B.fS,l,l,1/0))}else j.push(new H.jI(A.d(h,D.fcL,l,l,l,l,A.ae(l,l,B.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,B.q,l,1.45,!0,l,l,l,l,l,l,l,l),B.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([B.a8],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=F.edz(I.HI(i[u]))
s=B.b.cc(t,":")
r=s>0&&s<=14
w=A.aI(x,B.D,0.82)
v=new A.ao(16,16)
q=new A.av(x.j(0.55),1,B.B,-1)
p=B.f.j(0.92)
o=A.a([],h)
if(r){n=B.b.Z(t,0,s+1)
o.push(new A.bq(n,l,l,B.a4,l,l,l,l,l,l,new A.u(!0,x,l,l,l,l,l,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?B.b.aw(t,s+1):t
o.push(new A.bq(n,l,l,B.a4,l,l,l,l,l,l,l))
p=new A.bq(l,o,l,B.a4,l,l,l,l,l,l,new A.u(!0,p,l,l,l,l,l,B.q,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.v(l,new H.jI(new A.wX(p,B.lJ,l,!0,B.ep,A.pm(B.aM,1),l,l,l,B.bE,l,B.c6,l,l,A.GQ(p,A.pm(B.aM,1)),l),l),B.h,l,l,new A.t(w,l,new A.br(q,q,q,q),new A.aB(v,v,v,v),l,l,B.l),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),B.bk,A5.N7,l,l,1/0))}B.c.v(j,k)}return A.dp(new A.b8(new A.aF(e.b,1/0,e.d,1/0),A.w(j,B.i,l,B.ap,B.e,0,B.j),l),l,B.E,l,l,V.Xo,l,!1,B.C)},
$S:185}
C.ci8.prototype={
$0(){return this.a.Jq(this.b)},
$S:0}
C.ci9.prototype={
$2(d,e){var x=this.a,w=this.b,v=this.c,u=x.aDE(w,!1,v),t=x.aDE(w,!0,v)
return A.cU(new A.lh(A.a([x.gqD(),x.gHQ(),x.gPC(),x.fr],y.U)),new C.ci7(x,e.b,w,t,u),null,D.fj7)},
$S:150}
C.ci7.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a,h=i.gqD().x
h===$&&A.e()
x=h*3.141592653589793
h=i.gPC().x
h===$&&A.e()
w=B.k.K(h,0,1)
v=B.kC.aa(0,w)
h=i.gHQ().x
h===$&&A.e()
u=B.hx.aa(0,h)
h=i.fr.a
t=i.fx
s=k.b
r=1-v
q=h+t*s*1.08*u+-t*96*r
t=Math.sin(3.141592653589793*w)
h=Math.sin(x)
p=B.k.K(1-u,0,1)
o=i.fx
n=i.r
m=A.hD()
l=m.a
l.$flags&2&&A.bu(l)
l[11]=0.0012
m.Xv(x)
if(x>1.5707963267948966){l=A.hD()
l.Xv(3.141592653589793)
l=A.qx(B.v,k.d,j,j,l,!0)}else l=k.e
return A.fp(A.f2(A.lE(B.v,q/s*0.05-o*0.02*r,A.eW(B.v,A.cd(j,A.qx(B.v,l,j,new A.z("flip-"+k.c.a+"-"+n,y.O),m,!0),B.E,!1,D.fio,j,j,new C.ci1(i),j,new C.ci2(i,s),j,new C.ci3(i,s),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,i.gbZ7(),j,j,j,j,j,j,j,j,j,j,j,!1,B.at),j,(0.96+0.04*v)*(1-0.035*Math.abs(h)),j,j),j),new A.x(q,16*r-8*t)),j,p)},
$S:100}
C.ci3.prototype={
$1(d){return this.a.bi7(d,this.b)},
$S:30}
C.ci2.prototype={
$1(d){return this.a.bi8(d,this.b)},
$S:39}
C.ci1.prototype={
$0(){var x,w=this.a
w.fy=!1
w.fr.sB(0,0)
if(!w.y){x=w.c
x=!(x!=null&&A.ad(x,B.ak,y.w).w.ax)}else x=!1
if(x){w=w.gqD()
w.z=B.dA
w.iM(0,B.fe,B.ju)}},
$S:0}
C.cia.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqD().x
x===$&&A.e()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new C.ci4(t):u
v=B.cV.j(0.55)
v=A.a1(K.de(S.iX,D.fg2,D.bcU,x,A.c1(D.aXP,D.b_h,B.b9,u,u,B.cV,u,B.TD,u,u,new A.bj(A.q(16),B.A),new A.av(v,1,B.B,-1),u,u)),1)
t=t.y&&!t.at?new C.ci5(t):u
t=new A.hR(A.G(A.a([v,B.U,A.a1(K.de(T.nU,D.fj9,D.bcQ,t,A.c1(B.ft,R.oV,B.b9,u,u,B.f,u,B.TD,u,u,new A.bj(A.q(16),B.A),u,u,u)),1)],y.p),B.i,u,B.d,B.e,0,u),D.fbN)}else t=D.dUN
return new A.fe(t,B.f3,u,B.ax,B.hx,new C.ci6(),A.hW(),u)},
$S:523}
C.ci6.prototype={
$2(d,e){var x=y.L
return new A.dK(e,!1,A.hj(d,new A.aY(e,new A.aM(D.djG,B.G,x),x.i("aY<bt.T>")),null,!0),null)},
$S:69}
C.ci4.prototype={
$0(){return this.a.w1("revisar")},
$S:0}
C.ci5.prototype={
$0(){return this.a.w1("compreendido")},
$S:0}
C.chL.prototype={
$0(){var x=this.a.c
x.toString
return A.ag(x,!1).dd()},
$S:0}
C.cid.prototype={
$2(d,e){if(!d&&this.b)this.a.S8()},
$S:214}
C.cic.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)B.c.v(o,A.a([v.a.blj(v.c),B.z],p))
if(v.c)s=v.a.am9()
else{s=v.a
if(s.z||!s.Q)s=X.fM
else{p=s.ch
if(p!=null)s=F.dQh(p,s.gagq())
else if(J.bB(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=F.dQh(p,s.gagq())}else s=s.alC()}}o.push(A.a1(s,1))
return new A.B(new A.P(t,r,q,16),A.w(o,B.i,null,B.d,B.e,0,B.j),null)},
$S:408};(function aliases(){var x=C.asN.prototype
x.b9A=x.m})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.akr.prototype,"gbZ7","bZ8",1)
x(w,"gagq","tf",0)
x(w,"gbM9","S8",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.bA,[C.dZA,C.dZz,C.cie,C.cif,C.cig,C.chW,C.ci3,C.ci2])
w(A.cj,[C.dZB,C.chS,C.chR,C.ci9,C.ci7,C.cia,C.ci6,C.cid,C.cic])
v(C.agr,A.R)
v(C.asN,A.Z)
v(C.akr,C.asN)
w(A.c3,[C.chX,C.cib,C.chK,C.chM,C.chN,C.chO,C.chP,C.chQ,C.chT,C.chY,C.chZ,C.ci_,C.chU,C.chV,C.ci0,C.ci8,C.ci1,C.ci4,C.ci5,C.chL])
x(C.asN,A.iP)})()
A.bk(b.typeUniverse,JSON.parse('{"agr":{"R":[],"h":[]},"akr":{"Z":["agr"]}}'))
var y=(function rtii(){var x=A.D
return{f:x("mp"),V:x("o<bv>"),W:x("o<F>"),R:x("o<fS>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aR?>"),w:x("dd"),P:x("bC"),K:x("S"),N:x("c"),L:x("aM<x>"),O:x("z<c>"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJw=new A.aF(0,920,0,1/0)
D.aTF=new A.F(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,B.p)
D.aWA=new A.F(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,B.p)
D.aXP=new A.F(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,B.p)
D.b_h=new A.F(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,B.p)
D.ehq=new A.H("Flashcards",null,B.jU,null,null,null,B.x,null,1,null,null)
D.es2=new A.H("Sess\xe3o de revis\xe3o",null,B.hN,null,null,null,B.x,null,1,null,null)
D.c7D=x([D.ehq,D.es2],y.p)
D.b_S=new A.ei(B.C,B.d,B.e,B.n,null,B.j,null,0,D.c7D,null)
D.baC=new A.aN(1,B.O,D.b_S,null)
D.bcm=new A3.p2("todos",null,null,null,B.t,B.t,50,!0,B.t,null,null,null,null)
D.ejW=new A.H("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.bcQ=new A.cN(B.aU,B.v,B.h,D.ejW,null)
D.eox=new A.H("Revisar",null,null,null,null,null,null,null,null,null,null)
D.bcU=new A.cN(B.aU,B.v,B.h,D.eox,null)
D.byW=new A.a8(A2.hB,64,M.Cw,null,null,null)
D.djG=new A.x(0,0.35)
D.fk4=new A.z("flashcard-botoes-ocultos",y.O)
D.dUN=new A.aa(null,54,null,D.fk4)
D.ehi=new A.H("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.erE=new A.H("Sess\xe3o conclu\xedda",null,M.awy,B.I,null,null,null,null,null,null,null)
D.evg=new A.H("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.fbN=new A.z("flashcard-botoes-verso",y.O)
D.fcj=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.fcq=new A.z("flashcards-fechar-voltar",y.O)
D.fcL=new A.z("flashcard-pergunta-peso-normal",y.O)
D.fdq=new A.z("flashcards-confirmar-saida",y.O)
D.fdQ=new A.z("flashcards-sessao-sem-painel",y.O)
D.feH=new A.z("flashcard-resposta-peso-normal",y.O)
D.fg2=new A.z("flashcard-revisar",y.O)
D.fgY=new A.z("flashcards-sair-sessao",y.O)
D.fhO=new A.z("flashcards-continuar-sessao",y.O)
D.fhT=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fio=new A.z("flashcard-cartao",y.O)
D.fj7=new A.z("flashcard-troca-animada",y.O)
D.fj9=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["nEOypzk3VM5KN58xvfZ/Jjy+sqw="]=a.current})($__dart_deferred_initializers__);