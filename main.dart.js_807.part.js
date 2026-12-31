((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,O,P,K,Q,R,S,T,U,V,W,H,X,Y,E,Z,C={
b7P(d){var x,w,v,u,t,s,r,q,p,o,n=E.cy(d.w),m=E.cy(d.z),l=E.cy(d.as)
if(l.length===0){x=A.V("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).bq(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cy(d.ay).toLowerCase()==="conceitual"&&B.b.k(E.cy(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cy(w).length!==0)w.toString
else w=E.cy(d.e)
v=d.f
if(E.cy(v).length!==0)v.toString
else v=E.cy(d.e)
return new A.dG(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.V("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).bq(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cy(d.at)+" "+n+" "+E.cy(d.f)+" "+E.cy(w)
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
w=v?E.cy(w):"Art. "+u
return new A.dG(["LEI",l,o,w,p==null?null:new A.W("PARTE",p)])},
f77(d){var x,w,v,u,t,s=new C.e_t(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cy(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cy(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cy(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cy(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.L)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.df(r,u,0))t=A.df(u,r,0)
else t=!0
if(t)continue
if(B.c.aO(p,new C.e_s(u)))continue
p.push(u)
o.push(v)}return o},
eaB(d,e,f,g){return new C.ago(f,g,e,d,null)},
e_t:function e_t(){},
e_u:function e_u(d){this.a=d},
e_s:function e_s(d){this.a=d},
ago:function ago(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akr:function akr(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=0
_.ax=_.at=_.as=_.Q=_.z=_.y=!1
_.ay=0
_.ch=null
_.CW=g
_.cy=_.cx=null
_.db=!1
_.fr=_.dy=_.dx=$
_.fx=h
_.fy=-1
_.go=!1
_.eF$=i
_.bY$=j
_.c=_.a=null},
ciS:function ciS(d){this.a=d},
ciT:function ciT(d){this.a=d},
ciU:function ciU(d){this.a=d},
ciy:function ciy(d){this.a=d},
ciP:function ciP(d){this.a=d},
cil:function cil(d){this.a=d},
cin:function cin(d,e){this.a=d
this.b=e},
cio:function cio(d){this.a=d},
cip:function cip(d){this.a=d},
ciq:function ciq(d,e,f){this.a=d
this.b=e
this.c=f},
cir:function cir(d){this.a=d},
ciu:function ciu(d,e){this.a=d
this.b=e},
ciz:function ciz(d){this.a=d},
ciA:function ciA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ciB:function ciB(d,e,f){this.a=d
this.b=e
this.c=f},
ciC:function ciC(d,e){this.a=d
this.b=e},
ciD:function ciD(d){this.a=d},
cix:function cix(){},
civ:function civ(d){this.a=d},
ciw:function ciw(d){this.a=d},
ciE:function ciE(d){this.a=d},
cit:function cit(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cis:function cis(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ciM:function ciM(d,e){this.a=d
this.b=e},
ciN:function ciN(d,e,f){this.a=d
this.b=e
this.c=f},
ciL:function ciL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciG:function ciG(d,e){this.a=d
this.b=e},
ciF:function ciF(d){this.a=d},
ciO:function ciO(d){this.a=d},
ciK:function ciK(){},
ciI:function ciI(d){this.a=d},
ciJ:function ciJ(d){this.a=d},
cim:function cim(d){this.a=d},
ciR:function ciR(d,e){this.a=d
this.b=e},
ciQ:function ciQ(d,e,f){this.a=d
this.b=e
this.c=f},
asN:function asN(){}},D,L,A_,A0,A1,A2,F,M,A3,I,A4,N,G,A5,A6
J=c[1]
A=c[0]
B=c[2]
O=c[597]
P=c[301]
K=c[319]
Q=c[595]
R=c[598]
S=c[512]
T=c[338]
U=c[910]
V=c[527]
W=c[980]
H=c[291]
X=c[571]
Y=c[342]
E=c[257]
Z=c[983]
C=a.updateHolder(c[77],C)
D=c[1150]
L=c[289]
A_=c[271]
A0=c[278]
A1=c[277]
A2=c[272]
F=c[244]
M=c[1137]
A3=c[430]
I=c[255]
A4=c[78]
N=c[1130]
G=c[232]
A5=c[917]
A6=c[465]
C.ago.prototype={
J(){return new C.akr(D.bcz,Z.zi,A.ar(y.N),A.dm(null,y.H),new A.dy(0,$.az()),null,null)}}
C.akr.prototype={
gDa(){this.a.toString
return new E.FC()},
gqC(){var x,w=this,v=w.dx
if(v===$){x=A.bJ(null,B.jt,null,1,null,w)
w.dx!==$&&A.aX()
w.dx=x
v=x}return v},
gHM(){var x,w=this,v=w.dy
if(v===$){x=A.bJ(null,B.f1,null,1,null,w)
w.dy!==$&&A.aX()
w.dy=x
v=x}return v},
gPB(){var x,w=this,v=w.fr
if(v===$){x=A.bJ(null,Q.fO,null,1,1,w)
w.fr!==$&&A.aX()
w.fr=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.o7()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aM.p1$.push(new C.ciS(w))
w.a.toString
$.aM.p1$.push(new C.ciT(w))
if(w.a.d!=null)$.aM.p1$.push(new C.ciU(w))},
m(){var x=this,w=x.fx
w.a4$=$.az()
w.X$=0
x.gqC().m()
x.gHM().m()
x.gPB().m()
w=x.cx
if((w==null?null:w.m())==null)A.dm(null,y.H)
x.b9N()},
aKo(){var x,w=this
w.a.toString
x=w.db
if(x)return A.dm(null,y.H)
x=w.cy
return x==null?w.cy=new C.ciy(w).$0():x},
JZ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JZ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aKo(),$async$JZ)
case 7:r=s.cx
if(!s.db||r==null){x=1
break}x=8
return A.b(r.h3(0,B.a_),$async$JZ)
case 8:r.ek(0)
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
return A.l($async$JZ,w)},
bZs(){var x,w,v=this
if(v.at)return
A.uX()
v.JZ()
x=v.y?0:1
v.l(new C.ciP(v))
w=v.c
if(w!=null&&A.ad(w,B.al,y.w).w.ax)v.gqC().sB(0,x)
else{w=v.gqC()
w.z=B.dA
w.iO(x,B.fc,B.jt)}},
a2F(){var x=this.c
if(x!=null&&A.ad(x,B.al,y.w).w.ax)this.gPB().sB(0,1)
else this.gPB().kb(0,0)},
bij(d,e){var x,w,v,u=this
if(u.at||e<=0)return
x=d.d.a
if(u.y){u.go=!0
w=u.fx
w.sB(0,w.a+x)}else{w=u.gqC()
w.aR(0)
v=w.x
v===$&&A.e()
w.sB(0,B.k.K(v+Math.abs(x)/e,0,1))}},
bik(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.go){q.go=!1
w=q.fx
v=J.e6Z(w.a)>e*0.28
u=Math.abs(x)>650
if(v||u)q.JB((v?w.a<0:x<0)?"compreendido":"revisar")
else w.sB(0,0)
return}w=q.gqC()
t=w.x
t===$&&A.e()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.uX()
q.JZ()
q.l(new C.cil(q))}r=s?1:0
t=q.c
if(t!=null&&A.ad(t,B.al,y.w).w.ax)w.sB(0,r)
else{w.z=B.dA
w.iO(r,B.fc,B.jt)}},
o7(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q
var $async$o7=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(A_.HF("flashcard"),$async$o7)
case 2:s=e
r=J
x=3
return A.b(L.nm("flashcards_favoritos_v1",null,null),$async$o7)
case 3:r=r.uo(e)
q=J
x=4
return A.b(L.nm("flashcards_favoritos_excluidos_v1",null,null),$async$o7)
case 4:u=t.eeP(s,r,q.uo(e))
if(v.c!=null)v.l(new C.cin(v,u))
return A.k(null,w)}})
return A.l($async$o7,w)},
qy(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$qy=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new C.cio(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a2F()
x=1
break}s.l(new C.cip(s))
u=4
x=7
return A.b(s.gDa().Aa(s.d),$async$qy)
case 7:r=e
x=8
return A.b(A.bi(),$async$qy)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+B.c.a5(n.guV(),"|")
l=A.el(J.t(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new C.ciq(s,r,o))
s.a2F()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cir(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qy,w)},
gnm(){var x=this
return J.bA(x.e)||x.r>=J.al(x.e)?null:J.t(x.e,x.r)},
Jo(d){return this.buA(d)},
buA(d){var x=0,w=A.m(y.H),v=this,u
var $async$Jo=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.l(new C.ciu(v,d))
u=v.f
u=A.I(u,A.M(u).c)
x=2
return A.b(A0.Ah("flashcards_favoritos_v1",u,null,null),$async$Jo)
case 2:u=d.a
x=3
return A.b(A1.NH("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$Jo)
case 3:x=4
return A.b(A2.NF("flashcard",u,v.f.k(0,u)),$async$Jo)
case 4:return A.k(null,w)}})
return A.l($async$Jo,w)},
JB(d){return this.bQD(d)},
bQD(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$JB=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=r.gnm()
if(l==null||r.at){x=1
break}A.uX()
r.fy=d==="compreendido"?-1:1
r.l(new C.ciz(r))
r.CW=new C.ciA(r,r.CW,l,d).$0()
u=3
o=r.c
x=o!=null&&A.ad(o,B.al,y.w).w.ax?6:8
break
case 6:r.gHM().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gHM().kb(0,0),$async$JB)
case 9:case 7:if(r.c==null){s=[1]
x=4
break}r.l(new C.ciB(r,d,l))
r.gqC().sB(0,0)
r.gHM().sB(0,0)
o=r.a.f
if(o!=null){n=r.w
m=r.x
o.$4(n+m,n,m,r.as)}o=r.d
n=o.c
if(n==null)n="geral"
q="flashcards_pos_"+n+"_"+B.c.a5(o.guV(),"|")
p=r.as?0:r.r
A.bi().b1(new C.ciC(q,p),y.H)
if(!r.as&&r.c!=null)r.a2F()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new C.ciD(r))
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$JB,w)},
S7(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$S7=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.md(null,null,!0,null,new C.cix(),p,null,!0,y.y),$async$S7)
case 6:q=e
if(J.E(q,!0)&&r.c!=null){p=r.c
p.toString
A.ag(p,!1).cj()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$S7,w)},
alL(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,B.cg,B.I,w,w)
return A.by(!0,w,A.a([D.bz2,B.J,D.etq,B.M,v,B.bo,A.cF(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gagA(),w),B.z,A.f2(B.lT,w,new C.ciE(x),w)],y.p),w,w,w,w,w,B.C,!1)},
aDP(d,e,f){var x=G.vW(d.d)
return A.db(new C.cit(this,e,F.eeo(I.HG(e?d.c:d.b)),d,x,x,f))},
amg(){var x,w,v,u,t,s=this,r=null,q=s.gnm()
q.toString
x=C.f77(q)
w=A.a1(A.d(""+(s.r+1)+" de "+J.al(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,B.cg,r,r,r),1)
v=s.f.k(0,q.a)?O.hX:R.jA
u=q.d
t=y.p
v=A.G(A.a([w,A.bd(r,r,r,r,A.an(v,G.vW(u),r,r,r,r),r,r,new C.ciM(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),B.i,r,B.d,B.e,0,r)
w=s.ay
w=w<=0?0:B.k.K((s.w+s.x)/w,0,1)
u=G.vW(u)
return A.x(A.a([v,A.fZ(B.a0,A.r(99),u,D.fjz,6,w,r),B.J,A.a1(A.db(new C.ciN(s,q,x)),1),B.J,A.cR(s.gqC(),new C.ciO(s),r,r)],t),B.i,r,B.d,B.e,0,B.j)},
bly(d){var x=null,w=d?this.gbMs():new C.cim(this),v=this.gnm()
return A.G(A.a([new A.dN(w,"Fechar e voltar",D.feb),B.U,D.baP,A.an(X.jB,G.vW(v==null?x:v.d),x,x,x,x)],y.p),B.i,x,B.d,B.e,0,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.bT(w.e)&&!w.as&&w.gnm()!=null
if(w.Q)x=(w.as||w.gnm()==null)&&J.bT(w.e)
else x=!1
return A.bEy(!u,A.bB(v,B.L,A.ck(!1,A.aO(new A.b7(D.aJH,A.db(new C.ciQ(w,x,u)),v),v,v,v),B.W,!0),v,v,D.ffA),new C.ciR(w,u),y.K)}}
C.asN.prototype={
aT(){this.bb()
this.c1()
this.h5()},
m(){var x=this,w=x.bY$
if(w!=null)w.U(0,x.gfY())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["a3<~>()","~()","ii(A)"])
C.e_t.prototype={
$1(d){var x,w,v={}
v.a=I.HG(d).toLowerCase()
A6.mN.au(0,new C.e_u(v))
x=B.b.cF(v.a,A.V("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.V("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a4(x,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a4(v,w," "))},
$S:6}
C.e_u.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a4(w,d,e)},
$S:32}
C.e_s.prototype={
$1(d){var x=this.a
return d===x||B.b.k(d,x)||B.b.k(x,d)},
$S:1}
C.ciS.prototype={
$1(d){return this.a.qy()},
$S:4}
C.ciT.prototype={
$1(d){this.a.aKo()},
$S:4}
C.ciU.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a2F()},
$S:4}
C.ciy.prototype={
$0(){var x=0,w=A.m(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.cx
r=n==null?o.cx=A.pU():n
x=6
return A.b(r.hr(0.55),$async$$0)
case 6:x=7
return A.b(r.Ne("assets/audio/swoosh.mp3"),$async$$0)
case 7:o.db=!0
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
s.a.cy=null
x=t.pop()
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$$0,w)},
$S:25}
C.ciP.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
C.cil.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cin.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cio.prototype={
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
C.cip.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
C.ciq.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.Q(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
C.cir.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
C.ciu.prototype={
$0(){var x,w=this.a,v=A.cs(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
C.ciz.prototype={
$0(){return this.a.at=!0},
$S:0}
C.ciA.prototype={
$0(){var x=0,w=A.m(y.P),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.b,$async$$0)
case 6:v=1
x=5
break
case 3:v=2
n=u.pop()
s=A.a2(n)
r=A.ak(n)
x=5
break
case 2:x=1
break
case 5:v=8
x=11
return A.b(t.a.gDa().rJ(t.c,t.d),$async$$0)
case 11:v=1
x=10
break
case 8:v=7
m=u.pop()
q=A.a2(m)
p=A.ak(m)
x=10
break
case 7:x=1
break
case 10:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$$0,w)},
$S:25}
C.ciB.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.I(v.e,y.f)
x=w
J.b9(x,this.c)
v.e=x}++v.r
v.y=!1
v.fx.sB(0,0)
v.as=v.r>=J.al(v.e)},
$S:0}
C.ciC.prototype={
$1(d){return d.aN("Int",this.a,this.b)},
$S:258}
C.ciD.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cix.prototype={
$1(d){var x=null
return P.o9(A.a([A.dC(N.az_,D.fiE,x,x,new C.civ(d),x,x),A.cF(V.Bd,D.fju,new C.ciw(d),x)],y.p),x,D.ex4,D.ffb,x,D.eja)},
$S:z+2}
C.civ.prototype={
$0(){return A.ag(this.a,!1).aK(!0)},
$S:0}
C.ciw.prototype={
$0(){return A.ag(this.a,!1).aK(!1)},
$S:0}
C.ciE.prototype={
$0(){var x=this.a.c
x.toString
return A.ag(x,!1).dd()},
$S:0}
C.cit.prototype={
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
k=A.aI(n,B.x,0.82)
k.toString
j=A.aI(n,D.aWK,0.88)
j.toString
j=A.a([l,k,j],m)
l=j}else{l=A.aI(n,B.D,0.38)
l.toString
k=A.aI(n,B.D,0.62)
k.toString
j=A.aI(n,B.D,0.8)
j.toString
j=A.a([l,k,j],m)
l=j}k=A.r(w?24:30)
j=A.ai(B.f.j(0.16),1)
i=a3.f
h=A.a([new A.bw(0,B.am,i.j(0.3),B.Hq,30),new A.bw(0,B.am,B.D.j(0.42),B.rU,24)],y.V)
g=A.cM(0,new A.da(A.Im(x<430?66:96,!0,!1,i,a4,!1,!1),a4),a4,0,0,0)
m=A.ba(a4,A.w(a4,a4,B.h,a4,a4,new A.u(a4,a4,a4,A.r(999),a4,new A.b1(B.a2,B.aE,B.P,A.a([B.K,i.j(0.85),B.K],m),a4,a4),B.l),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=C.b7P(q).a[0]
a0=C.b7P(q).a[1]
a1=C.b7P(q).a[2]
a2=C.b7P(q).a[3]
B.c.v(e,A.a([F.eqt("flashcard-tema-topico-frente",n,C.b7P(q).a[4],d,a1,a0,a2),B.bx],f))}e.push(A.a1(A.db(new C.cis(a5,a3.a,t,n,r,a3.r)),1))
return A.w(a4,new A.aL(B.Q,a4,B.X,B.u,A.a([g,m,new A.B(new A.P(u,u,u,i),A.x(e,B.i,a4,B.d,B.e,0,B.j),a4)],f),a4),B.a1,a4,a4,new A.u(a4,a4,j,k,h,new A.b1(B.aN,B.b5,B.P,l,a4,a4),B.l),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:268}
C.cis.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aI(m.d,D.aTQ,0.85)
w=A.r(18)
v=A.ai(B.f.j(0.18),1)
j.push(A.w(l,new H.jI(A.d(h,D.fgo,l,l,l,l,A.ae(l,l,B.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,B.q,l,1.45,!0,l,l,l,l,l,l,l,l),B.lN,l,l),l),B.h,l,l,new A.u(x,l,v,w,l,l,B.l),l,l,D.fe4,l,B.fQ,l,l,1/0))}else j.push(new H.jI(A.d(h,D.few,l,l,l,l,A.ae(l,l,B.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,B.q,l,1.45,!0,l,l,l,l,l,l,l,l),B.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([B.a8],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=F.eeo(I.HG(i[u]))
s=B.b.cc(t,":")
r=s>0&&s<=14
w=A.aI(x,B.D,0.82)
v=new A.ao(16,16)
q=new A.av(x.j(0.55),1,B.B,-1)
p=B.f.j(0.92)
o=A.a([],h)
if(r){n=B.b.Z(t,0,s+1)
o.push(new A.bq(n,l,l,B.a4,l,l,l,l,l,l,new A.v(!0,x,l,l,l,l,l,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?B.b.az(t,s+1):t
o.push(new A.bq(n,l,l,B.a4,l,l,l,l,l,l,l))
p=new A.bq(l,o,l,B.a4,l,l,l,l,l,l,new A.v(!0,p,l,l,l,l,l,B.q,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.w(l,new H.jI(new A.x1(p,B.lN,l,!0,B.ep,A.pp(B.aM,1),l,l,l,B.bD,l,B.c4,l,l,A.GQ(p,A.pp(B.aM,1)),l),l),B.h,l,l,new A.u(w,l,new A.bs(q,q,q,q),new A.aC(v,v,v,v),l,l,B.l),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),B.bi,A5.Ne,l,l,1/0))}B.c.v(j,k)}return A.dp(new A.b7(new A.aE(e.b,1/0,e.d,1/0),A.x(j,B.i,l,B.ap,B.e,0,B.j),l),l,B.E,l,l,W.Xq,l,!1,B.C)},
$S:192}
C.ciM.prototype={
$0(){return this.a.Jo(this.b)},
$S:0}
C.ciN.prototype={
$2(d,e){var x=this.a,w=this.b,v=this.c,u=x.aDP(w,!1,v),t=x.aDP(w,!0,v)
return A.cR(new A.li(A.a([x.gqC(),x.gHM(),x.gPB(),x.fx],y.U)),new C.ciL(x,e.b,w,t,u),null,D.fkN)},
$S:147}
C.ciL.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a,h=i.gqC().x
h===$&&A.e()
x=h*3.141592653589793
h=i.gPB().x
h===$&&A.e()
w=B.k.K(h,0,1)
v=B.kA.aa(0,w)
h=i.gHM().x
h===$&&A.e()
u=B.hu.aa(0,h)
h=i.fx.a
t=i.fy
s=k.b
r=1-v
q=h+t*s*1.08*u+-t*96*r
t=Math.sin(3.141592653589793*w)
h=Math.sin(x)
p=B.k.K(1-u,0,1)
o=i.fy
n=i.r
m=A.hE()
l=m.a
l.$flags&2&&A.bt(l)
l[11]=0.0012
m.Xt(x)
if(x>1.5707963267948966){l=A.hE()
l.Xt(3.141592653589793)
l=A.qC(B.v,k.d,j,j,l,!0)}else l=k.e
return A.fj(A.f0(A.lE(B.v,q/s*0.05-o*0.02*r,A.eQ(B.v,A.ce(j,A.qC(B.v,l,j,new A.z("flip-"+k.c.a+"-"+n,y.O),m,!0),B.E,!1,D.fk3,j,j,new C.ciF(i),j,new C.ciG(i,s),j,new C.ciH(i,s),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,i.gbZr(),j,j,j,j,j,j,j,j,j,j,j,!1,B.at),j,(0.96+0.04*v)*(1-0.035*Math.abs(h)),j,j),j),new A.q(q,16*r-8*t)),j,p)},
$S:97}
C.ciH.prototype={
$1(d){return this.a.bij(d,this.b)},
$S:31}
C.ciG.prototype={
$1(d){return this.a.bik(d,this.b)},
$S:38}
C.ciF.prototype={
$0(){var x,w=this.a
w.go=!1
w.fx.sB(0,0)
if(!w.y){x=w.c
x=!(x!=null&&A.ad(x,B.al,y.w).w.ax)}else x=!1
if(x){w=w.gqC()
w.z=B.dA
w.iO(0,B.fc,B.jt)}},
$S:0}
C.ciO.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqC().x
x===$&&A.e()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new C.ciI(t):u
v=B.cV.j(0.55)
v=A.a1(K.di(T.iT,D.fhK,D.bd5,x,A.c7(D.aXZ,D.b_r,B.bb,u,u,B.cV,u,B.TJ,u,u,new A.bk(A.r(16),B.A),new A.av(v,1,B.B,-1),u,u)),1)
t=t.y&&!t.at?new C.ciJ(t):u
t=new A.hr(A.G(A.a([v,B.U,A.a1(K.di(U.nV,D.fkP,D.bd1,t,A.c7(B.h9,S.qz,B.bb,u,u,B.f,u,B.TJ,u,u,new A.bk(A.r(16),B.A),u,u,u)),1)],y.p),B.i,u,B.d,B.e,0,u),D.fdB)}else t=D.dWM
return new A.fc(t,B.f1,u,B.aw,B.hu,new C.ciK(),A.hV(),u)},
$S:623}
C.ciK.prototype={
$2(d,e){var x=y.L
return new A.dI(e,!1,A.hj(d,new A.aZ(e,new A.aN(N.ao_,B.G,x),x.i("aZ<br.T>")),null,!0),null)},
$S:71}
C.ciI.prototype={
$0(){return this.a.JB("revisar")},
$S:0}
C.ciJ.prototype={
$0(){return this.a.JB("compreendido")},
$S:0}
C.cim.prototype={
$0(){var x=this.a.c
x.toString
return A.ag(x,!1).dd()},
$S:0}
C.ciR.prototype={
$2(d,e){if(!d&&this.b)this.a.S7()},
$S:260}
C.ciQ.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)B.c.v(o,A.a([v.a.bly(v.c),B.z],p))
if(v.c)s=v.a.amg()
else{s=v.a
if(s.z||!s.Q)s=Y.h8
else{p=s.ch
if(p!=null)s=F.dR6(p,s.gagA())
else if(J.bA(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=F.dR6(p,s.gagA())}else s=s.alL()}}o.push(A.a1(s,1))
return new A.B(new A.P(t,r,q,16),A.x(o,B.i,null,B.d,B.e,0,B.j),null)},
$S:1679};(function aliases(){var x=C.asN.prototype
x.b9N=x.m})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.akr.prototype,"gbZr","bZs",1)
x(w,"gagA","qy",0)
x(w,"gbMs","S7",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.bD,[C.e_t,C.e_s,C.ciS,C.ciT,C.ciU,C.ciC,C.cix,C.ciH,C.ciG])
w(A.cn,[C.e_u,C.cit,C.cis,C.ciN,C.ciL,C.ciO,C.ciK,C.ciR,C.ciQ])
v(C.ago,A.R)
v(C.asN,A.Z)
v(C.akr,C.asN)
w(A.c3,[C.ciy,C.ciP,C.cil,C.cin,C.cio,C.cip,C.ciq,C.cir,C.ciu,C.ciz,C.ciA,C.ciB,C.ciD,C.civ,C.ciw,C.ciE,C.ciM,C.ciF,C.ciI,C.ciJ,C.cim])
x(C.asN,A.iO)})()
A.bm(b.typeUniverse,JSON.parse('{"ago":{"R":[],"h":[]},"akr":{"Z":["ago"]}}'))
var y=(function rtii(){var x=A.D
return{f:x("mr"),V:x("o<bw>"),W:x("o<F>"),R:x("o<fS>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aQ?>"),w:x("de"),P:x("bv"),K:x("T"),N:x("c"),L:x("aN<q>"),O:x("z<c>"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJH=new A.aE(0,920,0,1/0)
D.aTQ=new A.F(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,B.p)
D.aWK=new A.F(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,B.p)
D.aXZ=new A.F(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,B.p)
D.b_r=new A.F(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,B.p)
D.eji=new A.H("Flashcards",null,B.jR,null,null,null,B.y,null,1,null,null)
D.etQ=new A.H("Sess\xe3o de revis\xe3o",null,B.hL,null,null,null,B.y,null,1,null,null)
D.c7L=x([D.eji,D.etQ],y.p)
D.b01=new A.eg(B.C,B.d,B.e,B.n,null,B.j,null,0,D.c7L,null)
D.baP=new A.aR(1,B.O,D.b01,null)
D.bcz=new A4.q5("todos",null,null,null,B.t,B.t,50,!0,B.t,null,null,null,null)
D.elM=new A.H("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.bd1=new A.cT(B.b1,B.v,B.h,D.elM,null)
D.eqm=new A.H("Revisar",null,null,null,null,null,null,null,null,null,null)
D.bd5=new A.cT(B.b1,B.v,B.h,D.eqm,null)
D.bz2=new A.a9(A3.hz,64,M.CA,null,null,null)
D.flL=new A.z("flashcard-botoes-ocultos",y.O)
D.dWM=new A.aa(null,54,null,D.flL)
D.eja=new A.H("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.etq=new A.H("Sess\xe3o conclu\xedda",null,M.awJ,B.I,null,null,null,null,null,null,null)
D.ex4=new A.H("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.fdB=new A.z("flashcard-botoes-verso",y.O)
D.fe4=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.feb=new A.z("flashcards-fechar-voltar",y.O)
D.few=new A.z("flashcard-pergunta-peso-normal",y.O)
D.ffb=new A.z("flashcards-confirmar-saida",y.O)
D.ffA=new A.z("flashcards-sessao-sem-painel",y.O)
D.fgo=new A.z("flashcard-resposta-peso-normal",y.O)
D.fhK=new A.z("flashcard-revisar",y.O)
D.fiE=new A.z("flashcards-sair-sessao",y.O)
D.fju=new A.z("flashcards-continuar-sessao",y.O)
D.fjz=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fk3=new A.z("flashcard-cartao",y.O)
D.fkN=new A.z("flashcard-troca-animada",y.O)
D.fkP=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["aQmHXCs5o9C5byfWGoaIK5truzA="]=a.current})($__dart_deferred_initializers__);