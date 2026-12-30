((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,D,F,G,C={
eO3(){return new C.KX(null)},
KX:function KX(d){this.a=d},
apb:function apb(d,e,f){var _=this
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
cRo:function cRo(d,e){this.a=d
this.b=e},
cRp:function cRp(d){this.a=d},
cRq:function cRq(d){this.a=d},
cRu:function cRu(d,e){this.a=d
this.b=e},
cRv:function cRv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRw:function cRw(d,e,f){this.a=d
this.b=e
this.c=f},
cRs:function cRs(){},
cRt:function cRt(d,e){this.a=d
this.b=e},
cRr:function cRr(d,e){this.a=d
this.b=e},
cRn:function cRn(d,e){this.a=d
this.b=e},
cRE:function cRE(d){this.a=d},
cRD:function cRD(d,e){this.a=d
this.b=e},
cRy:function cRy(d){this.a=d},
cRx:function cRx(d){this.a=d},
cRz:function cRz(d,e){this.a=d
this.b=e},
cRA:function cRA(d){this.a=d},
cRB:function cRB(d,e,f){this.a=d
this.b=e
this.c=f},
cRC:function cRC(d){this.a=d},
ajy:function ajy(d,e){this.c=d
this.a=e},
aPL:function aPL(){this.d="categoria"
this.c=this.a=null},
ccF:function ccF(){},
ccG:function ccG(d,e){this.a=d
this.b=e},
ccE:function ccE(d,e){this.a=d
this.b=e},
aNG:function aNG(d,e,f){this.c=d
this.d=e
this.a=f},
c73:function c73(){},
c74:function c74(){},
c75:function c75(){}},E,I,T,U,K,H,V,W,X
J=c[1]
A=c[0]
B=c[2]
L=c[240]
M=c[320]
N=c[318]
O=c[161]
P=c[323]
Q=c[325]
R=c[316]
S=c[319]
D=c[123]
F=c[317]
G=c[322]
C=a.updateHolder(c[13],C)
E=c[315]
I=c[81]
T=c[314]
U=c[324]
K=c[304]
H=c[321]
V=c[326]
W=c[313]
X=c[327]
C.KX.prototype={
J(){return new C.apb(new A.cq(B.b_,$.aB()),W.bd,B.bN)}}
C.apb.prototype={
gbMe(){var x=this.f,w=A.a3(x).i("W<1>")
x=A.I(new A.W(x,this.gaBM(),w),w.i("L.E"))
x.$flags=1
return x},
bpN(d){var x,w,v=J.R(d),u=D.fg(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fU(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.e0W(v.h(d,"ultimo_sinal_em"),new A.aL(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fU(v)
v=x.u(v,!0)||x.u(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.fg(v.h(d,"celular"),"").length!==0||D.fg(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Ho(v.h(d,"banido_ate"))
v=v==null?null:v.hR(new A.aL(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
a_9(d){return this.bhi(d)},
bhi(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$a_9=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cRo(u,d))
if(d==="todos"){x=1
break}u.l(new C.cRp(u))
t=u.gaBM()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a3(r).i("W<1>")
r=A.I(new A.W(r,t,q),q.i("L.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.H_(!0),$async$a_9)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cRq(u))
case 1:return A.k(v,w)}})
return A.l($async$a_9,w)},
gaxt(){var x,w,v,u
this.a.toString
try{v=$.b4().b
v===$&&A.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=A.u6(v==null?null:v.z)
return!v}catch(u){x=A.a2(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gaxt())this.hs()},
m(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a4$=$.aB()
x.Y$=0
this.a_()},
bfm(d,e,f){this.a.toString
return D.V8("admin_cadastros_estudos",A.a6(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
H_(d){return this.blN(d)},
hs(){return this.H_(!1)},
blN(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$H_=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cRu(s,d))
u=4
n=s.x
x=7
return A.b(s.bfm(n,50,d?s.f.length:0),$async$H_)
case 7:r=f
q=D.a4G(J.v(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cRv(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cRw(s,d,p))
if(d)s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d(D.dRu(p),null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$H_,w)},
bfl(d){var x,w=this
if(w.c!=null)w.l(new C.cRs())
x=w.e
if(x!=null)x.V(0)
w.e=A.cD(B.er,new C.cRt(w,d))},
GT(d){return this.beb(d)},
beb(d){var x=0,w=A.m(y.H),v=this,u
var $async$GT=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bm(new C.cRn(v,d),T.ate,y.y)),$async$GT)
case 2:if(v.c!=null)v.hs()
return A.k(null,w)}})
return A.l($async$GT,w)},
A(d){var x=null,w=D.epQ(d,B.FU,"Todas as pessoas cadastradas","Cadastros")
return A.bC(x,B.M,A.cp(!1,A.w(A.a([w,A.a1(this.gaxt()?E.fvg:L.aGs(this.bfn(),x,new C.cRE(this)),1)],y.p),B.i,x,B.d,B.e,0,B.j),B.W,!0),x,x,x)},
bfn(){var x=this,w=null,v=x.gbMe(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.jR(!0,w,w,new C.cRD(x,v),2+s+u,w,w,w,B.DI,B.fH,w,B.C)}}
C.ajy.prototype={
J(){return new C.aPL()}}
C.aPL.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a6(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a4G(J.v(n.a.c,n.d)),i=B.c.bZ(j,1,new C.ccF())
l=A.q(16)
x=A.ah(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bw(k,A.M(k).i("bw<1,2>")).gU(0);u.t();){t=u.d
v.push(K.km(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.ccG(n,t),m,n.d===t.a,m,m,m,m))}v=A.a([E.eqk,B.z,A.cE(B.aG,v,B.aX,m,8,8),B.a7],w)
if(j.length===0)v.push(E.epx)
else for(u=A.bX(j,0,A.cv(8,"count",y.S),A.a3(j).c),s=u.$ti,u=new A.ba(u,u.gD(0),s.i("ba<au.E>")),s=s.i("au.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.R(r)
p=q.h(r,"rotulo")
o=B.b.p(A.n(p==null?"":p))
p=new A.ao(999,999)
B.c.v(v,A.a([A.F(A.a([new A.aN(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,R.wv,m,m,m),m),B.V,A.d(""+D.iF(q.h(r,"total")),m,m,m,m,m,B.q6,m,m,m)],w),B.i,m,B.d,B.e,0,m),B.ai,A.fR(B.b4,new A.aC(p,p,p,p),B.bV,m,8,D.iF(q.h(r,"total"))/i,m),B.z],w))}return A.u(m,A.w(v,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.r(B.y,m,x,l,m,m,B.l),m,m,m,m,B.ad,m,m,1/0)}}
C.aNG.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aL(Date.now(),0,!1),g=this.c,f=J.R(g),e=f.h(g,"online_agora"),d=J.fU(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.e0W(f.h(g,k),h),a1=D.fg(f.h(g,"celular"),D.fg(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bI(e.a(f.h(g,j)),new C.c73(),y.N).bI(0,new C.c74())
x=A.I(e,e.$ti.i("L.E"))}else x=B.t
e=y.s
d=A.a([D.fg(f.h(g,"persona_label"),D.fg(f.h(g,"categoria"),"")),D.fg(f.h(g,"faixa_etaria"),""),D.fg(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fU(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.fg(f.h(g,"plano"),"Premium"))
v=y.U
t=A.I(new A.W(d,new C.c75(),v),v.i("L.E"))
e=A.a([D.b5H(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.D9(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.fg(f.h(g,"funcao_atual"),D.e2k(D.fg(f.h(g,"rota_atual"),""))))
else if(D.Ho(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.eaY(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.I(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.q(16)
w=A.q(16)
v=A.q(16)
u=A.ah(B.a0,1)
q=y.p
p=A.a([new D.a1Q(g,24,l)],q)
if(a0)p.push(F.Su)
o=A.a([A.a1(A.d(D.b5C(g),l,1,B.x,l,l,B.mW,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fU(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aW,F.Wm],q))
if(a0)B.c.v(o,A.a([B.aW,E.fuu],q))
if(D.Ho(f.h(g,i))!=null&&D.Ho(f.h(g,i)).hR(h))B.c.v(o,A.a([B.aW,F.aBh],q))
o=A.F(o,B.i,l,B.d,B.e,0,l)
g=A.d(D.fg(f.h(g,"email"),"Sem e-mail"),l,1,B.x,l,l,B.hL,l,l,l)
f=A.d(s,l,1,B.x,l,l,N.wG,l,l,l)
return A.b3(!1,B.H,!0,d,A.aG(!1,w,!0,A.u(l,A.F(A.a([new A.aK(B.Q,l,B.X,B.u,p,l),B.V,A.a1(A.w(A.a([o,B.aN,g,B.aN,f,B.aN,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.x,l,l,S.kn,l,l,l)],q),B.n,l,B.aq,B.e,0,B.j),1),B.bC,B.lx],q),B.i,l,B.d,B.e,0,l),B.h,l,l,new A.r(l,l,u,v,l,l,B.l),l,112,l,l,B.hx,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.y,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.U)}}
var z=a.updateTypes(["C(U<c,@>)","~(c)","vi(A)"])
C.cRo.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cRp.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cRq.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cRu.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cRv.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.I(u.f,y.P)
x=w
J.ef(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.R(x)
u.w=D.iF(w.h(x,"total"))
if(!t)u.r=D.a4H(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cRw.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cRs.prototype={
$0(){},
$S:0}
C.cRt.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cRr(x,this.b))
x.hs()},
$S:0}
C.cRr.prototype={
$0(){return this.a.x=B.b.p(this.b)},
$S:0}
C.cRn.prototype={
$1(d){this.a.a.toString
return new D.vi(this.b,null,null,null)},
$S:z+2}
C.cRE.prototype={
$0(){return this.a.hs()},
$S:3}
C.cRD.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.d3(n,B.t,!1,n,!0,B.u,n,A.d5(),w,n,n,n,n,n,2,A.em(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kP,n,n,n,n,n,n,w.a.a.length===0?n:A.bd(n,n,n,n,B.hV,n,n,new C.cRy(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,E.fdA,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbfk(),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ah,n,B.b1,n,B.kj,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cOY[s]
q=r.a
B.c.v(u,A.a([K.km(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bj,new C.cRz(x,r),n,x.y===q,n,n,n,n),B.N],v))}w=A.a([w,B.Z,A.dn(A.F(u,B.i,n,B.d,B.e,0,n),n,B.E,n,n,n,n,!1,B.a9),B.Z],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,M.q9,n,n,n))}w.push(O.e64(A.a([new C.ajy(x.r,n)],v),B.bM,n,n,n,n,n,n,B.W,E.emJ))
w.push(B.Z)
return A.aR(new A.b6(H.kq,A.w(w,B.n,n,B.d,B.e,0,B.j),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.ao1
w=x.z
if(w!=null)return new A.aa(n,320,new D.TD(w,new C.cRA(x),n),n)
if(x.f.length===0)return new A.aa(n,280,new I.a4t("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.ba}p=e-2
x=o.b
if(p<x.length)return A.aR(new A.b6(H.kq,new A.B(B.bl,new C.aNG(x[p],new C.cRB(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cRC(x)
w=w?G.auV:P.EO
return A.aR(new A.b6(H.kq,new A.B(U.iS,A.fA(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:316}
C.cRy.prototype={
$0(){var x=this.a
x.d.cl(0,B.bO)
x.l(new C.cRx(x))
x.hs()},
$S:0}
C.cRx.prototype={
$0(){return this.a.x=""},
$S:0}
C.cRz.prototype={
$1(d){this.a.a_9(this.b.a)
return null},
$S:7}
C.cRA.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.cRB.prototype={
$0(){this.a.GT(this.b[this.c])
return null},
$S:0}
C.cRC.prototype={
$0(){this.a.H_(!0)
return null},
$S:0}
C.ccF.prototype={
$2(d,e){return Math.max(d,D.iF(J.v(e,"total")))},
$S:85}
C.ccG.prototype={
$1(d){var x=this.a
return x.l(new C.ccE(x,this.b))},
$S:7}
C.ccE.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.c73.prototype={
$1(d){return B.b.p(A.n(d))},
$S:25}
C.c74.prototype={
$1(d){return d.length!==0},
$S:1}
C.c75.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.apb.prototype,"gaBM","bpN",0)
x(w,"gbfk","bfl",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.KX,C.ajy])
x(A.Z,[C.apb,C.aPL])
x(A.c7,[C.cRo,C.cRp,C.cRq,C.cRu,C.cRv,C.cRw,C.cRs,C.cRt,C.cRr,C.cRE,C.cRy,C.cRx,C.cRA,C.cRB,C.cRC,C.ccE])
x(A.bA,[C.cRn,C.cRz,C.ccG,C.c73,C.c74,C.c75])
x(A.cn,[C.cRD,C.ccF])
w(C.aNG,A.S)})()
A.bl(b.typeUniverse,JSON.parse('{"ajy":{"Q":[],"h":[]},"KX":{"Q":[],"h":[]},"apb":{"Z":["KX"]},"aPL":{"Z":["ajy"]},"aNG":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{s:x("o<c>"),p:x("o<h>"),j:x("N<@>"),P:x("U<c,@>"),N:x("c"),O:x("z<c>"),U:x("W<c>"),q:x("fC"),y:x("C"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dFK=new A.X("premium","Premium")
E.dEE=new A.X("google","Google")
E.dBB=new A.X("apple","Apple iOS")
E.dB1=new A.X("email","E-mail")
E.dF7=new A.X("telefone","Com telefone")
E.dDS=new A.X("banidos","Banidos")
E.cOY=x([Q.t8,G.asO,E.dFK,E.dEE,E.dBB,E.dB1,E.dF7,E.dDS],A.G("o<+(c,c)>"))
E.emJ=new A.H("Escolhas da triagem",null,V.hn,null,null,null,null,null,null,null,null)
E.epx=new A.H("Sem respostas para mostrar ainda.",null,B.ci,null,null,null,null,null,null,null,null)
E.eqk=new A.H("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,X.be,null,null,null,null,null,null,null,null)
E.fdA=new A.z("admin-cadastro-busca",y.O)
E.fuu=new D.Hc("ONLINE",B.bw,null)
E.fvg=new I.a4t("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["S9COaKfP0coBCXrKtspfyEczV7g="]=a.current})($__dart_deferred_initializers__);