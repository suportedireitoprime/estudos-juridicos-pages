((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,N,K,O,P,Q,R,S,T,U,G,V,W,E,H,F,B={
b7r(d){var x,w,v,u,t,s,r,q,p,o,n=E.cC(d.w),m=E.cC(d.z),l=E.cC(d.as)
if(l.length===0){x=A.V("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).bs(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cC(d.ay).toLowerCase()==="conceitual"&&C.b.k(E.cC(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cC(w).length!==0)w.toString
else w=E.cC(d.e)
v=d.f
if(E.cC(v).length!==0)v.toString
else v=E.cC(d.e)
return new A.e9(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.V("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).bs(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cC(d.at)+" "+n+" "+E.cC(d.f)+" "+E.cC(w)
s=A.V("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).bs(t)
r=A.V("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).bs(t)
q=A.V('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).bs(t)
if(q!=null)p="Al\xednea "+A.n(q.b[1])
else if(r!=null)p="Inciso "+r.b[1].toUpperCase()
else if(s!=null){v=s.b[1]
if(C.b.k(v.toLowerCase(),"\xfanico"))p="Par\xe1grafo \xfanico"
else{v=v
v.toString
p=v}}else if(C.b.k(t.toLowerCase(),"caput"))p="Caput"
else p=u.length!==0?"Caput":null
v=u.length===0
o=v?"TEMA":"ARTIGO"
w=v?E.cC(w):"Art. "+u
return new A.e9(["LEI",l,o,w,p==null?null:new A.X("PARTE",p)])},
f3K(d){var x,w,v,u,t,s=new B.dY1(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cC(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cC(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cC(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cC(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.J)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dm(r,u,0))t=A.dm(u,r,0)
else t=!0
if(t)continue
if(C.c.aN(p,new B.dY0(u)))continue
p.push(u)
o.push(v)}return o},
eHj(d,e,f,g,h,i,j,k,l,m,n,o,p){return new B.pV(k,m,d,n,o,f,l,g,p,i,e,h)},
e88(d,e,f,g){return new B.agb(f,g,e,d,null)},
dY1:function dY1(){},
dY2:function dY2(d){this.a=d},
dY0:function dY0(d){this.a=d},
pV:function pV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
agb:function agb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aka:function aka(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=0
_.ax=_.at=_.as=_.Q=_.z=_.y=!1
_.ay=0
_.cx=_.CW=_.ch=null
_.cy=!1
_.dy=_.dx=_.db=$
_.fr=0
_.fx=-1
_.fy=!1
_.eF$=g
_.bY$=h
_.c=_.a=null},
chJ:function chJ(d){this.a=d},
chK:function chK(d){this.a=d},
chL:function chL(d){this.a=d},
chq:function chq(d){this.a=d},
chG:function chG(d){this.a=d},
chb:function chb(d,e){this.a=d
this.b=e},
chc:function chc(d){this.a=d},
chd:function chd(d){this.a=d},
chf:function chf(d,e){this.a=d
this.b=e},
chg:function chg(d){this.a=d},
chh:function chh(d){this.a=d},
chi:function chi(d,e,f){this.a=d
this.b=e
this.c=f},
chj:function chj(d){this.a=d},
chm:function chm(d,e){this.a=d
this.b=e},
chr:function chr(d){this.a=d},
chs:function chs(d,e,f){this.a=d
this.b=e
this.c=f},
cht:function cht(d){this.a=d},
chp:function chp(){},
chn:function chn(d){this.a=d},
cho:function cho(d){this.a=d},
chu:function chu(d){this.a=d},
chl:function chl(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
chk:function chk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
chD:function chD(d,e){this.a=d
this.b=e},
chE:function chE(d,e,f){this.a=d
this.b=e
this.c=f},
chC:function chC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chy:function chy(d,e){this.a=d
this.b=e},
chx:function chx(d,e){this.a=d
this.b=e},
chw:function chw(d){this.a=d},
chv:function chv(d){this.a=d},
chF:function chF(d){this.a=d},
chB:function chB(){},
chz:function chz(d){this.a=d},
chA:function chA(d){this.a=d},
che:function che(d){this.a=d},
chI:function chI(d,e){this.a=d
this.b=e},
chH:function chH(d,e,f){this.a=d
this.b=e
this.c=f},
asv:function asv(){}},D,L,X,Y,Z,A_,A0,I,A1,A2
J=c[1]
A=c[0]
C=c[2]
M=c[292]
N=c[592]
K=c[312]
O=c[590]
P=c[593]
Q=c[505]
R=c[331]
S=c[909]
T=c[520]
U=c[982]
G=c[284]
V=c[565]
W=c[335]
E=c[241]
H=c[1083]
F=c[227]
B=a.updateHolder(c[77],B)
D=c[1112]
L=c[280]
X=c[261]
Y=c[266]
Z=c[271]
A_=c[270]
A0=c[423]
I=c[251]
A1=c[916]
A2=c[458]
B.pV.prototype={
ganX(){return this.y!=null&&this.z!=null},
guV(){var x=this.e
if(!(x.length!==0)){x=this.d
x=x==null?C.t:A.a([x],y.s)}return x}}
B.agb.prototype={
J(){return new B.aka(D.bcg,H.G0,A.ar(y.N),null,null)}}
B.aka.prototype={
gDd(){this.a.toString
return new E.KT()},
gqz(){var x,w=this,v=w.db
if(v===$){x=A.bJ(null,C.jt,null,1,null,w)
w.db!==$&&A.aW()
w.db=x
v=x}return v},
gHO(){var x,w=this,v=w.dx
if(v===$){x=A.bJ(null,C.f2,null,1,null,w)
w.dx!==$&&A.aW()
w.dx=x
v=x}return v},
gPD(){var x,w=this,v=w.dy
if(v===$){x=A.bJ(null,O.fR,null,1,1,w)
w.dy!==$&&A.aW()
w.dy=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.Hx()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aO.p1$.push(new B.chJ(w))
w.a.toString
$.aO.p1$.push(new B.chK(w))
if(w.a.d!=null)$.aO.p1$.push(new B.chL(w))},
m(){var x,w=this
w.gqz().m()
w.gHO().m()
w.gPD().m()
x=w.CW
if((x==null?null:x.m())==null)A.dx(null,y.H)
w.b9b()},
aJP(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.dx(null,y.H)
x=w.cx
return x==null?w.cx=new B.chq(w).$0():x},
JZ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JZ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aJP(),$async$JZ)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.h0(0,C.a_),$async$JZ)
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
bYq(){var x,w,v=this
if(v.at)return
A.uK()
v.JZ()
x=v.y?0:1
v.l(new B.chG(v))
w=v.c
if(w!=null&&A.ae(w,C.ak,y.w).w.ax)v.gqz().sB(0,x)
else{w=v.gqz()
w.z=C.dz
w.iJ(x,C.ff,C.jt)}},
a2w(){var x=this.c
if(x!=null&&A.ae(x,C.ak,y.w).w.ax)this.gPD().sB(0,1)
else this.gPD().k9(0,0)},
bhI(d,e){var x,w,v=this
if(v.at||e<=0)return
if(v.y){v.fy=!0
v.l(new B.chb(v,d))}else{x=v.gqz()
x.aR(0)
w=x.x
w===$&&A.e()
x.sB(0,C.k.K(w+Math.abs(d.d.a)/e,0,1))}},
bhJ(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=Math.abs(w)>e*0.28
u=Math.abs(x)>650
if(v||u)q.vZ((v?w<0:x<0)?"compreendido":"revisar")
else q.l(new B.chc(q))
return}w=q.gqz()
t=w.x
t===$&&A.e()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.uK()
q.JZ()
q.l(new B.chd(q))}r=s?1:0
t=q.c
if(t!=null&&A.ae(t,C.ak,y.w).w.ax)w.sB(0,r)
else{w.z=C.dz
w.iJ(r,C.ff,C.jt)}},
Hx(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q
var $async$Hx=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(X.HB("flashcard"),$async$Hx)
case 2:s=e
r=J
x=3
return A.b(L.nd("flashcards_favoritos_v1",null,null),$async$Hx)
case 3:r=r.rW(e)
q=J
x=4
return A.b(L.nd("flashcards_favoritos_excluidos_v1",null,null),$async$Hx)
case 4:u=t.ecl(s,r,q.rW(e))
if(v.c!=null)v.l(new B.chf(v,u))
return A.k(null,w)}})
return A.l($async$Hx,w)},
tc(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$tc=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new B.chg(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a2w()
x=1
break}s.l(new B.chh(s))
u=4
x=7
return A.b(s.gDd().F1(s.d),$async$tc)
case 7:r=e
x=8
return A.b(A.bj(),$async$tc)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+C.c.a5(n.guV(),"|")
l=A.eE(J.v(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new B.chi(s,r,o))
s.a2w()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new B.chj(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tc,w)},
gnn(){var x=this
return J.bE(x.e)||x.r>=J.aq(x.e)?null:J.v(x.e,x.r)},
Jq(d){return this.btQ(d)},
btQ(d){var x=0,w=A.m(y.H),v=this,u
var $async$Jq=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.l(new B.chm(v,d))
u=v.f
u=A.I(u,A.M(u).c)
x=2
return A.b(Z.A7("flashcards_favoritos_v1",u,null,null),$async$Jq)
case 2:u=d.a
x=3
return A.b(A_.NC("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$Jq)
case 3:x=4
return A.b(Y.NA("flashcard",u,v.f.k(0,u)),$async$Jq)
case 4:return A.k(null,w)}})
return A.l($async$Jq,w)},
vZ(d){return this.bPH(d)},
bPH(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vZ=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gnn()
if(k==null||r.at){x=1
break}A.uK()
r.fx=d==="compreendido"?-1:1
r.l(new B.chr(r))
u=3
q=r.gDd().rG(k,d)
n=r.c
x=n!=null&&A.ae(n,C.ak,y.w).w.ax?6:8
break
case 6:r.gHO().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gHO().k9(0,0),$async$vZ)
case 9:case 7:x=10
return A.b(q,$async$vZ)
case 10:x=11
return A.b(A.bj(),$async$vZ)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+C.c.a5(n.guV(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new B.chs(r,d,k))
r.gqz().sB(0,0)
r.gHO().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aW("Int",o,n),$async$vZ)
case 12:if(!r.as&&r.c!=null)r.a2w()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.cht(r))
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$vZ,w)},
S4(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$S4=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.li(null,null,!0,null,new B.chp(),p,null,!0,y.y),$async$S4)
case 6:q=e
if(J.D(q,!0)&&r.c!=null){p=r.c
p.toString
A.af(p,!1).cd()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$S4,w)},
alj(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,C.ci,C.I,w,w)
return A.bv(!0,w,A.a([D.byO,C.J,D.ern,C.L,v,C.bp,A.cM(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gagh(),w),C.z,A.fv(C.lS,w,new B.chu(x),w)],y.p),w,w,w,w,w,C.C,!1)},
aDl(d,e,f){var x=F.vM(d.d)
return A.d8(new B.chl(this,e,E.ebV(I.HC(e?d.c:d.b)),d,x,x,f))},
alT(){var x,w,v,u,t,s=this,r=null,q=s.gnn()
q.toString
x=B.f3K(q)
w=A.a1(A.d(""+(s.r+1)+" de "+J.aq(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,C.ci,r,r,r),1)
v=s.f.k(0,q.a)?N.hT:P.jB
u=q.d
t=y.p
v=A.F(A.a([w,A.bd(r,r,r,r,A.am(v,F.vM(u),r,r,r,r),r,r,new B.chD(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),C.i,r,C.d,C.e,0,r)
w=s.ay
w=w<=0?0:C.k.K((s.w+s.x)/w,0,1)
u=F.vM(u)
return A.w(A.a([v,A.fR(C.a0,A.q(99),u,D.fhE,6,w,r),C.J,A.a1(A.d8(new B.chE(s,q,x)),1),C.J,A.cU(s.gqz(),new B.chF(s),r,r)],t),C.i,r,C.d,C.e,0,C.j)},
bkT(d){var x=null,w=d?this.gbLx():new B.che(this),v=this.gnn()
return A.F(A.a([new A.dV(w,"Fechar e voltar",D.fcd),C.V,D.baw,A.am(V.jC,F.vM(v==null?x:v.d),x,x,x,x)],y.p),C.i,x,C.d,C.e,0,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.c5(w.e)&&!w.as&&w.gnn()!=null
if(w.Q)x=(w.as||w.gnn()==null)&&J.c5(w.e)
else x=!1
return A.bEd(!u,A.bC(v,C.M,A.cp(!1,A.aR(new A.b6(D.aJq,A.d8(new B.chH(w,x,u)),v),v,v,v),C.W,!0),v,v,D.fdD),new B.chI(w,u),y.K)}}
B.asv.prototype={
aT(){this.ba()
this.c1()
this.h2()},
m(){var x=this,w=x.bY$
if(w!=null)w.T(0,x.gfV())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["a9<~>()","~()","ie(A)"])
B.dY1.prototype={
$1(d){var x,w,v={}
v.a=I.HC(d).toLowerCase()
A2.mM.ar(0,new B.dY2(v))
x=C.b.cD(v.a,A.V("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.V("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a5(x,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return C.b.p(A.a5(v,w," "))},
$S:6}
B.dY2.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a5(w,d,e)},
$S:34}
B.dY0.prototype={
$1(d){var x=this.a
return d===x||C.b.k(d,x)||C.b.k(x,d)},
$S:1}
B.chJ.prototype={
$1(d){return this.a.tc()},
$S:5}
B.chK.prototype={
$1(d){this.a.aJP()},
$S:5}
B.chL.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a2w()},
$S:5}
B.chq.prototype={
$0(){var x=0,w=A.m(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pJ():n
x=6
return A.b(r.hr(0.55),$async$$0)
case 6:x=7
return A.b(r.Ng("assets/audio/swoosh.mp3"),$async$$0)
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
B.chG.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.chb.prototype={
$0(){var x=this.a
return x.fr=x.fr+this.b.d.a},
$S:0}
B.chc.prototype={
$0(){return this.a.fr=0},
$S:0}
B.chd.prototype={
$0(){return this.a.y=!0},
$S:0}
B.chf.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.chg.prototype={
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
B.chh.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
B.chi.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.R(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
B.chj.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
B.chm.prototype={
$0(){var x,w=this.a,v=A.cs(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
B.chr.prototype={
$0(){return this.a.at=!0},
$S:0}
B.chs.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.I(v.e,y.f)
x=w
J.be(x,this.c)
v.e=x}x=++v.r
v.y=!1
v.fr=0
v.as=x>=J.aq(v.e)},
$S:0}
B.cht.prototype={
$0(){return this.a.at=!1},
$S:0}
B.chp.prototype={
$1(d){var x=null
return M.mJ(A.a([A.dr(D.ayH,D.fgK,x,x,new B.chn(d),x,x),A.cM(T.B4,D.fhz,new B.cho(d),x)],y.p),x,D.ev3,D.fdd,x,D.eh3)},
$S:z+2}
B.chn.prototype={
$0(){return A.af(this.a,!1).aK(!0)},
$S:0}
B.cho.prototype={
$0(){return A.af(this.a,!1).aK(!1)},
$S:0}
B.chu.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x,!1).dd()},
$S:0}
B.chl.prototype={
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
if(t){l=A.aH(n,C.a0,0.72)
l.toString
k=A.aH(n,C.y,0.82)
k.toString
j=A.aH(n,D.aWq,0.88)
j.toString
j=A.a([l,k,j],m)
l=j}else{l=A.aH(n,C.D,0.38)
l.toString
k=A.aH(n,C.D,0.62)
k.toString
j=A.aH(n,C.D,0.8)
j.toString
j=A.a([l,k,j],m)
l=j}k=A.q(w?24:30)
j=A.ah(C.f.j(0.16),1)
i=a3.f
h=A.a([new A.bu(0,C.am,i.j(0.3),C.Hh,30),new A.bu(0,C.am,C.D.j(0.42),C.rZ,24)],y.V)
g=A.cN(0,new A.da(A.Ig(x<430?66:96,!0,!1,i,a4,!1,!1),a4),a4,0,0,0)
m=A.b9(a4,A.u(a4,a4,C.h,a4,a4,new A.r(a4,a4,a4,A.q(999),a4,new A.aY(C.a2,C.aE,C.O,A.a([C.K,i.j(0.85),C.K],m),a4,a4),C.l),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=B.b7r(q).a[0]
a0=B.b7r(q).a[1]
a1=B.b7r(q).a[2]
a2=B.b7r(q).a[3]
C.c.v(e,A.a([E.enQ("flashcard-tema-topico-frente",n,B.b7r(q).a[4],d,a1,a0,a2),C.bz],f))}e.push(A.a1(A.d8(new B.chk(a5,a3.a,t,n,r,a3.r)),1))
return A.u(a4,new A.aK(C.Q,a4,C.X,C.u,A.a([g,m,new A.B(new A.P(u,u,u,i),A.w(e,C.i,a4,C.d,C.e,0,C.j),a4)],f),a4),C.a1,a4,a4,new A.r(a4,a4,j,k,h,new A.aY(C.aI,C.b2,C.O,l,a4,a4),C.l),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:210}
B.chk.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aH(m.d,D.aTv,0.85)
w=A.q(18)
v=A.ah(C.f.j(0.18),1)
j.push(A.u(l,new G.jI(A.d(h,D.feu,l,l,l,l,A.ad(l,l,C.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.lL,l,l),l),C.h,l,l,new A.r(x,l,v,w,l,l,C.l),l,l,D.fc6,l,C.fT,l,l,1/0))}else j.push(new G.jI(A.d(h,D.fcy,l,l,l,l,A.ad(l,l,C.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([C.a7],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=E.ebV(I.HC(i[u]))
s=C.b.ca(t,":")
r=s>0&&s<=14
w=A.aH(x,C.D,0.82)
v=new A.ao(16,16)
q=new A.at(x.j(0.55),1,C.B,-1)
p=C.f.j(0.92)
o=A.a([],h)
if(r){n=C.b.Z(t,0,s+1)
o.push(new A.bn(n,l,l,C.a3,l,l,l,l,l,l,new A.t(!0,x,l,l,l,l,l,C.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?C.b.aw(t,s+1):t
o.push(new A.bn(n,l,l,C.a3,l,l,l,l,l,l,l))
p=new A.bn(l,o,l,C.a3,l,l,l,l,l,l,new A.t(!0,p,l,l,l,l,l,C.q,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.u(l,new G.jI(new A.wS(p,C.lL,l,!0,C.en,A.ph(C.aM,1),l,l,l,C.bE,l,C.c6,l,l,A.GK(p,A.ph(C.aM,1)),l),l),C.h,l,l,new A.r(w,l,new A.br(q,q,q,q),new A.aC(v,v,v,v),l,l,C.l),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),C.bl,A1.N6,l,l,1/0))}C.c.v(j,k)}return A.dn(new A.b6(new A.aE(e.b,1/0,e.d,1/0),A.w(j,C.i,l,C.aq,C.e,0,C.j),l),l,C.E,l,l,U.Xl,l,!1,C.C)},
$S:197}
B.chD.prototype={
$0(){return this.a.Jq(this.b)},
$S:0}
B.chE.prototype={
$2(d,e){var x=this.a
return A.cU(new A.le(A.a([x.gqz(),x.gHO(),x.gPD()],y.U)),new B.chC(x,e.b,this.b,this.c),null,D.fiS)},
$S:164}
B.chC.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a,f=g.gqz().x
f===$&&A.e()
x=f*3.141592653589793
f=g.gPD().x
f===$&&A.e()
w=C.k.K(f,0,1)
v=C.kD.a8(0,w)
f=g.gHO().x
f===$&&A.e()
u=C.hw.a8(0,f)
f=g.fr
t=g.fx
s=i.b
r=1-v
q=f+t*s*1.08*u+-t*96*r
t=Math.sin(3.141592653589793*w)
f=Math.sin(x)
p=C.k.K(1-u,0,1)
o=g.fx
n=i.c
m=g.r
l=A.hD()
k=l.a
k.$flags&2&&A.bt(k)
k[11]=0.0012
l.Xr(x)
k=i.d
if(x>1.5707963267948966){j=A.hD()
j.Xr(3.141592653589793)
j=A.qt(C.v,g.aDl(n,!0,k),h,h,j,!0)
k=j}else k=g.aDl(n,!1,k)
return A.fo(A.f1(A.lF(C.v,q/s*0.05-o*0.02*r,A.eV(C.v,A.cb(h,A.qt(C.v,k,h,new A.z("flip-"+n.a+"-"+m,y.O),l,!0),C.E,!1,D.fi8,h,h,new B.chw(g),h,new B.chx(g,s),h,new B.chy(g,s),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,g.gbYp(),h,h,h,h,h,h,h,h,h,h,h,!1,C.at),h,(0.96+0.04*v)*(1-0.035*Math.abs(f)),h,h),h),new A.x(q,16*r-8*t)),h,p)},
$S:102}
B.chy.prototype={
$1(d){return this.a.bhI(d,this.b)},
$S:31}
B.chx.prototype={
$1(d){return this.a.bhJ(d,this.b)},
$S:38}
B.chw.prototype={
$0(){var x,w=this.a
w.fy=!1
if(w.c!=null)w.l(new B.chv(w))
if(!w.y){x=w.c
x=!(x!=null&&A.ae(x,C.ak,y.w).w.ax)}else x=!1
if(x){w=w.gqz()
w.z=C.dz
w.iJ(0,C.ff,C.jt)}},
$S:0}
B.chv.prototype={
$0(){return this.a.fr=0},
$S:0}
B.chF.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqz().x
x===$&&A.e()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new B.chz(t):u
v=C.cV.j(0.55)
v=A.a1(K.dd(R.iX,D.ffP,D.bcO,x,A.c_(D.aXF,D.b_7,C.b8,u,u,C.cV,u,C.TC,u,u,new A.bi(A.q(16),C.A),new A.at(v,1,C.B,-1),u,u)),1)
t=t.y&&!t.at?new B.chA(t):u
t=new A.hR(A.F(A.a([v,C.V,A.a1(K.dd(S.ps,D.fiU,D.bcK,t,A.c_(C.fs,Q.oS,C.b8,u,u,C.f,u,C.TC,u,u,new A.bi(A.q(16),C.A),u,u,u)),1)],y.p),C.i,u,C.d,C.e,0,u),D.fbA)}else t=D.dUJ
return new A.fc(t,C.f2,u,C.ax,C.hw,new B.chB(),A.hW(),u)},
$S:619}
B.chB.prototype={
$2(d,e){var x=y.L
return new A.dJ(e,!1,A.hg(d,new A.aZ(e,new A.aM(D.djx,C.G,x),x.i("aZ<bq.T>")),null,!0),null)},
$S:64}
B.chz.prototype={
$0(){return this.a.vZ("revisar")},
$S:0}
B.chA.prototype={
$0(){return this.a.vZ("compreendido")},
$S:0}
B.che.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x,!1).dd()},
$S:0}
B.chI.prototype={
$2(d,e){if(!d&&this.b)this.a.S4()},
$S:236}
B.chH.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)C.c.v(o,A.a([v.a.bkT(v.c),C.z],p))
if(v.c)s=v.a.alT()
else{s=v.a
if(s.z||!s.Q)s=W.fN
else{p=s.ch
if(p!=null)s=E.dP4(p,s.gagh())
else if(J.bE(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=E.dP4(p,s.gagh())}else s=s.alj()}}o.push(A.a1(s,1))
return new A.B(new A.P(t,r,q,16),A.w(o,C.i,null,C.d,C.e,0,C.j),null)},
$S:570};(function aliases(){var x=B.asv.prototype
x.b9b=x.m})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aka.prototype,"gbYp","bYq",1)
x(w,"gagh","tc",0)
x(w,"gbLx","S4",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.bA,[B.dY1,B.dY0,B.chJ,B.chK,B.chL,B.chp,B.chy,B.chx])
w(A.cn,[B.dY2,B.chl,B.chk,B.chE,B.chC,B.chF,B.chB,B.chI,B.chH])
v(B.pV,A.T)
v(B.agb,A.Q)
v(B.asv,A.Z)
v(B.aka,B.asv)
w(A.c7,[B.chq,B.chG,B.chb,B.chc,B.chd,B.chf,B.chg,B.chh,B.chi,B.chj,B.chm,B.chr,B.chs,B.cht,B.chn,B.cho,B.chu,B.chD,B.chw,B.chv,B.chz,B.chA,B.che])
x(B.asv,A.iM)})()
A.bl(b.typeUniverse,JSON.parse('{"agb":{"Q":[],"h":[]},"aka":{"Z":["agb"]}}'))
var y=(function rtii(){var x=A.G
return{f:x("nt"),V:x("o<bu>"),W:x("o<E>"),R:x("o<fQ>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aP?>"),w:x("dc"),P:x("bH"),K:x("T"),N:x("c"),L:x("aM<x>"),O:x("z<c>"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJq=new A.aE(0,920,0,1/0)
D.aTv=new A.E(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,C.p)
D.aWq=new A.E(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,C.p)
D.aXF=new A.E(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,C.p)
D.b_7=new A.E(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,C.p)
D.ehb=new A.H("Flashcards",null,C.jT,null,null,null,C.x,null,1,null,null)
D.erO=new A.H("Sess\xe3o de revis\xe3o",null,C.hL,null,null,null,C.x,null,1,null,null)
D.c7t=x([D.ehb,D.erO],y.p)
D.b_L=new A.eb(C.C,C.d,C.e,C.n,null,C.j,null,0,D.c7t,null)
D.baw=new A.aN(1,C.P,D.b_L,null)
D.bcg=new B.pV("todos",null,null,null,C.t,C.t,50,!0,C.t,null,null,null)
D.ejH=new A.H("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.bcK=new A.cJ(C.aU,C.v,C.h,D.ejH,null)
D.eoh=new A.H("Revisar",null,null,null,null,null,null,null,null,null,null)
D.bcO=new A.cJ(C.aU,C.v,C.h,D.eoh,null)
D.byO=new A.a7(A0.hU,64,H.Cr,null,null,null)
D.djx=new A.x(0,0.35)
D.fjO=new A.z("flashcard-botoes-ocultos",y.O)
D.dUJ=new A.aa(null,54,null,D.fjO)
D.eh3=new A.H("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.ayH=new A.H("Sair",null,null,null,null,null,null,null,null,null,null)
D.ern=new A.H("Sess\xe3o conclu\xedda",null,H.awt,C.I,null,null,null,null,null,null,null)
D.ev3=new A.H("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.fbA=new A.z("flashcard-botoes-verso",y.O)
D.fc6=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.fcd=new A.z("flashcards-fechar-voltar",y.O)
D.fcy=new A.z("flashcard-pergunta-peso-normal",y.O)
D.fdd=new A.z("flashcards-confirmar-saida",y.O)
D.fdD=new A.z("flashcards-sessao-sem-painel",y.O)
D.feu=new A.z("flashcard-resposta-peso-normal",y.O)
D.ffP=new A.z("flashcard-revisar",y.O)
D.fgK=new A.z("flashcards-sair-sessao",y.O)
D.fhz=new A.z("flashcards-continuar-sessao",y.O)
D.fhE=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fi8=new A.z("flashcard-cartao",y.O)
D.fiS=new A.z("flashcard-troca-animada",y.O)
D.fiU=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["BZ3AvPI6wqRNPjZDdA/L0RFvJjE="]=a.current})($__dart_deferred_initializers__);