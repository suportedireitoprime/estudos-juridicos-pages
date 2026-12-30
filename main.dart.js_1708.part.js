((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,D,F,G,C={
eQd(){return new C.L_(null)},
L_:function L_(d){this.a=d},
aps:function aps(d,e,f){var _=this
_.d=d
_.e=null
_.f=e
_.r=f
_.w=0
_.x=""
_.y="todos"
_.z=null
_.Q=!0
_.at=_.as=!1
_.c=_.a=null},
cS_:function cS_(d,e){this.a=d
this.b=e},
cS0:function cS0(d){this.a=d},
cS1:function cS1(d){this.a=d},
cS5:function cS5(d,e){this.a=d
this.b=e},
cS6:function cS6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cS7:function cS7(d,e,f){this.a=d
this.b=e
this.c=f},
cS3:function cS3(){},
cS4:function cS4(d,e){this.a=d
this.b=e},
cS2:function cS2(d,e){this.a=d
this.b=e},
cRZ:function cRZ(d,e){this.a=d
this.b=e},
cSf:function cSf(d){this.a=d},
cSe:function cSe(d,e){this.a=d
this.b=e},
cS9:function cS9(d){this.a=d},
cS8:function cS8(d){this.a=d},
cSa:function cSa(d,e){this.a=d
this.b=e},
cSb:function cSb(d){this.a=d},
cSc:function cSc(d,e,f){this.a=d
this.b=e
this.c=f},
cSd:function cSd(d){this.a=d},
ajP:function ajP(d,e){this.c=d
this.a=e},
aQb:function aQb(){this.d="categoria"
this.c=this.a=null},
cdc:function cdc(){},
cdd:function cdd(d,e){this.a=d
this.b=e},
cdb:function cdb(d,e){this.a=d
this.b=e},
aO6:function aO6(d,e,f){this.c=d
this.d=e
this.a=f},
c7A:function c7A(){},
c7B:function c7B(){},
c7C:function c7C(){}},E,I,T,K,H,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
L=c[329]
M=c[336]
N=c[327]
O=c[166]
P=c[332]
Q=c[334]
R=c[325]
S=c[328]
D=c[126]
F=c[326]
G=c[331]
C=a.updateHolder(c[13],C)
E=c[324]
I=c[84]
T=c[323]
K=c[313]
H=c[330]
U=c[333]
V=c[335]
W=c[322]
X=c[245]
C.L_.prototype={
J(){return new C.aps(new A.cq(B.b_,$.aA()),W.bc,B.bJ)}}
C.aps.prototype={
gbMR(){var x=this.f,w=A.a3(x).i("X<1>")
x=A.I(new A.X(x,this.gaC5(),w),w.i("M.E"))
x.$flags=1
return x},
bqg(d){var x,w,v=J.Q(d),u=D.fj(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fV(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.e2v(v.h(d,"ultimo_sinal_em"),new A.aD(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fV(v)
v=x.u(v,!0)||x.u(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.fj(v.h(d,"celular"),"").length!==0||D.fj(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Ht(v.h(d,"banido_ate"))
v=v==null?null:v.hR(new A.aD(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
a_d(d){return this.bhI(d)},
bhI(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$a_d=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cS_(u,d))
if(d==="todos"){x=1
break}u.l(new C.cS0(u))
t=u.gaC5()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a3(r).i("X<1>")
r=A.I(new A.X(r,t,q),q.i("M.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.H1(!0),$async$a_d)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cS1(u))
case 1:return A.k(v,w)}})
return A.l($async$a_d,w)},
gaxJ(){var x,w,v,u
this.a.toString
try{v=$.b3().b
v===$&&A.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=A.ud(v==null?null:v.z)
return!v}catch(u){x=A.a2(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gaxJ())this.hr()},
m(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a4$=$.aA()
x.X$=0
this.a_()},
bfM(d,e,f){this.a.toString
return D.Vc("admin_cadastros_estudos",A.a7(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
H1(d){return this.bme(d)},
hr(){return this.H1(!1)},
bme(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$H1=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cS5(s,d))
u=4
n=s.x
x=7
return A.b(s.bfM(n,50,d?s.f.length:0),$async$H1)
case 7:r=f
q=D.a4S(J.r(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cS6(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cS7(s,d,p))
if(d)s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d(D.dSN(p),null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$H1,w)},
bfL(d){var x,w=this
if(w.c!=null)w.l(new C.cS3())
x=w.e
if(x!=null)x.V(0)
w.e=A.cD(B.eu,new C.cS4(w,d))},
GV(d){return this.beB(d)},
beB(d){var x=0,w=A.m(y.H),v=this,u
var $async$GV=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bm(new C.cRZ(v,d),T.atk,y.y)),$async$GV)
case 2:if(v.c!=null)v.hr()
return A.k(null,w)}})
return A.l($async$GV,w)},
A(d){var x=null,w=D.erJ(d,B.FX,"Todas as pessoas cadastradas","Cadastros")
return A.bE(x,B.L,A.cp(!1,A.w(A.a([w,A.a1(this.gaxJ()?E.fvy:X.aGS(this.bfN(),x,new C.cSf(this)),1)],y.p),B.i,x,B.d,B.e,0,B.j),B.W,!0),x,x,x)},
bfN(){var x=this,w=null,v=x.gbMR(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.jR(!0,w,w,new C.cSe(x,v),2+s+u,w,w,w,B.DK,B.h6,w,B.C)}}
C.ajP.prototype={
J(){return new C.aQb()}}
C.aQb.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a7(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a4S(J.r(n.a.c,n.d)),i=B.c.bZ(j,1,new C.cdc())
l=A.q(16)
x=A.ai(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bx(k,A.N(k).i("bx<1,2>")).gT(0);u.t();){t=u.d
v.push(K.kn(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.cdd(n,t),m,n.d===t.a,m,m,m,m))}v=A.a([E.eqA,B.z,A.cF(B.aG,v,B.aX,m,8,8),B.a8],w)
if(j.length===0)v.push(E.epN)
else for(u=A.bV(j,0,A.cv(8,"count",y.S),A.a3(j).c),s=u.$ti,u=new A.b9(u,u.gD(0),s.i("b9<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.Q(r)
p=q.h(r,"rotulo")
o=B.b.p(A.n(p==null?"":p))
p=new A.ao(999,999)
B.c.v(v,A.a([A.G(A.a([new A.aN(1,B.O,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,R.wt,m,m,m),m),B.U,A.d(""+D.iJ(q.h(r,"total")),m,m,m,m,m,B.q6,m,m,m)],w),B.i,m,B.d,B.e,0,m),B.ai,A.fL(B.b4,new A.aB(p,p,p,p),B.bV,m,8,D.iJ(q.h(r,"total"))/i,m),B.z],w))}return A.v(m,A.w(v,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.t(B.y,m,x,l,m,m,B.l),m,m,m,m,B.ac,m,m,1/0)}}
C.aO6.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aD(Date.now(),0,!1),g=this.c,f=J.Q(g),e=f.h(g,"online_agora"),d=J.fV(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.e2v(f.h(g,k),h),a1=D.fj(f.h(g,"celular"),D.fj(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bI(e.a(f.h(g,j)),new C.c7A(),y.N).bI(0,new C.c7B())
x=A.I(e,e.$ti.i("M.E"))}else x=B.t
e=y.s
d=A.a([D.fj(f.h(g,"persona_label"),D.fj(f.h(g,"categoria"),"")),D.fj(f.h(g,"faixa_etaria"),""),D.fj(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fV(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.fj(f.h(g,"plano"),"Premium"))
v=y.U
t=A.I(new A.X(d,new C.c7C(),v),v.i("M.E"))
e=A.a([D.b6b(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Df(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.fj(f.h(g,"funcao_atual"),D.e3V(D.fj(f.h(g,"rota_atual"),""))))
else if(D.Ht(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.ecE(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.I(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.q(16)
w=A.q(16)
v=A.q(16)
u=A.ai(B.a0,1)
q=y.p
p=A.a([new D.a1X(g,24,l)],q)
if(a0)p.push(F.Sv)
o=A.a([A.a1(A.d(D.b67(g),l,1,B.x,l,l,B.mU,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fV(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aW,F.Wo],q))
if(a0)B.c.v(o,A.a([B.aW,E.fuM],q))
if(D.Ht(f.h(g,i))!=null&&D.Ht(f.h(g,i)).hR(h))B.c.v(o,A.a([B.aW,F.aBo],q))
o=A.G(o,B.i,l,B.d,B.e,0,l)
g=A.d(D.fj(f.h(g,"email"),"Sem e-mail"),l,1,B.x,l,l,B.hN,l,l,l)
f=A.d(s,l,1,B.x,l,l,N.wE,l,l,l)
return A.b4(!1,B.H,!0,d,A.aG(!1,w,!0,A.v(l,A.G(A.a([new A.aL(B.Q,l,B.X,B.u,p,l),B.U,A.a1(A.w(A.a([o,B.aN,g,B.aN,f,B.aN,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.x,l,l,S.kn,l,l,l)],q),B.n,l,B.ap,B.e,0,B.j),1),B.bC,B.lv],q),B.i,l,B.d,B.e,0,l),B.h,l,l,new A.t(l,l,u,v,l,l,B.l),l,112,l,l,B.hy,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.y,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.T)}}
var z=a.updateTypes(["C(U<c,@>)","~(c)","vo(A)"])
C.cS_.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cS0.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cS1.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cS5.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cS6.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.I(u.f,y.P)
x=w
J.e0(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.Q(x)
u.w=D.iJ(w.h(x,"total"))
if(!t)u.r=D.a4T(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cS7.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cS3.prototype={
$0(){},
$S:0}
C.cS4.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cS2(x,this.b))
x.hr()},
$S:0}
C.cS2.prototype={
$0(){return this.a.x=B.b.p(this.b)},
$S:0}
C.cRZ.prototype={
$1(d){this.a.a.toString
return new D.vo(this.b,null,null,null)},
$S:z+2}
C.cSf.prototype={
$0(){return this.a.hr()},
$S:2}
C.cSe.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.d3(n,B.t,!1,n,!0,B.u,n,A.d5(),w,n,n,n,n,n,2,A.eq(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kP,n,n,n,n,n,n,w.a.a.length===0?n:A.be(n,n,n,n,B.hC,n,n,new C.cS9(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,E.fdN,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbfK(),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ah,n,B.b1,n,B.kj,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cP6[s]
q=r.a
B.c.v(u,A.a([K.kn(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bj,new C.cSa(x,r),n,x.y===q,n,n,n,n),B.N],v))}w=A.a([w,B.Z,A.dp(A.G(u,B.i,n,B.d,B.e,0,n),n,B.E,n,n,n,n,!1,B.a9),B.Z],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,L.ts,n,n,n))}w.push(O.e7H(A.a([new C.ajP(x.r,n)],v),B.bN,n,n,n,n,n,n,B.W,E.emZ))
w.push(B.Z)
return A.aQ(new A.b8(H.kq,A.w(w,B.n,n,B.d,B.e,0,B.j),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.ao7
w=x.z
if(w!=null)return new A.aa(n,320,new D.TF(w,new C.cSb(x),n),n)
if(x.f.length===0)return new A.aa(n,280,new I.a4C("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.ba}p=e-2
x=o.b
if(p<x.length)return A.aQ(new A.b8(H.kq,new A.B(B.bk,new C.aO6(x[p],new C.cSc(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cSd(x)
w=w?G.av1:P.ER
return A.aQ(new A.b8(H.kq,new A.B(U.iS,A.fw(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:341}
C.cS9.prototype={
$0(){var x=this.a
x.d.cn(0,B.bO)
x.l(new C.cS8(x))
x.hr()},
$S:0}
C.cS8.prototype={
$0(){return this.a.x=""},
$S:0}
C.cSa.prototype={
$1(d){this.a.a_d(this.b.a)
return null},
$S:7}
C.cSb.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.cSc.prototype={
$0(){this.a.GV(this.b[this.c])
return null},
$S:0}
C.cSd.prototype={
$0(){this.a.H1(!0)
return null},
$S:0}
C.cdc.prototype={
$2(d,e){return Math.max(d,D.iJ(J.r(e,"total")))},
$S:82}
C.cdd.prototype={
$1(d){var x=this.a
return x.l(new C.cdb(x,this.b))},
$S:7}
C.cdb.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.c7A.prototype={
$1(d){return B.b.p(A.n(d))},
$S:25}
C.c7B.prototype={
$1(d){return d.length!==0},
$S:1}
C.c7C.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.aps.prototype,"gaC5","bqg",0)
x(w,"gbfK","bfL",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[C.L_,C.ajP])
x(A.Z,[C.aps,C.aQb])
x(A.c3,[C.cS_,C.cS0,C.cS1,C.cS5,C.cS6,C.cS7,C.cS3,C.cS4,C.cS2,C.cSf,C.cS9,C.cS8,C.cSb,C.cSc,C.cSd,C.cdb])
x(A.bA,[C.cRZ,C.cSa,C.cdd,C.c7A,C.c7B,C.c7C])
x(A.cj,[C.cSe,C.cdc])
w(C.aO6,A.T)})()
A.bk(b.typeUniverse,JSON.parse('{"ajP":{"R":[],"h":[]},"L_":{"R":[],"h":[]},"aps":{"Z":["L_"]},"aQb":{"Z":["ajP"]},"aO6":{"T":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{s:x("o<c>"),p:x("o<h>"),j:x("L<@>"),P:x("U<c,@>"),N:x("c"),O:x("z<c>"),U:x("X<c>"),q:x("fE"),y:x("C"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dFP=new A.W("premium","Premium")
E.dEJ=new A.W("google","Google")
E.dBH=new A.W("apple","Apple iOS")
E.dB7=new A.W("email","E-mail")
E.dFc=new A.W("telefone","Com telefone")
E.dDY=new A.W("banidos","Banidos")
E.cP6=x([Q.t7,G.asU,E.dFP,E.dEJ,E.dBH,E.dB7,E.dFc,E.dDY],A.D("o<+(c,c)>"))
E.emZ=new A.H("Escolhas da triagem",null,V.hp,null,null,null,null,null,null,null,null)
E.epN=new A.H("Sem respostas para mostrar ainda.",null,B.cg,null,null,null,null,null,null,null,null)
E.eqA=new A.H("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,M.bf,null,null,null,null,null,null,null,null)
E.fdN=new A.z("admin-cadastro-busca",y.O)
E.fuM=new D.Hi("ONLINE",B.bw,null)
E.fvy=new I.a4C("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["sXwGfeuLbpzev1sUxDJclP/Drr0="]=a.current})($__dart_deferred_initializers__);