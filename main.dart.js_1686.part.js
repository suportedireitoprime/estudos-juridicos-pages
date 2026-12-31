((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,D,F,G,C={
eRc(){return new C.KZ(null)},
KZ:function KZ(d){this.a=d},
apt:function apt(d,e,f){var _=this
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
cT_:function cT_(d,e){this.a=d
this.b=e},
cT0:function cT0(d){this.a=d},
cT1:function cT1(d){this.a=d},
cT5:function cT5(d,e){this.a=d
this.b=e},
cT6:function cT6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT7:function cT7(d,e,f){this.a=d
this.b=e
this.c=f},
cT3:function cT3(){},
cT4:function cT4(d,e){this.a=d
this.b=e},
cT2:function cT2(d,e){this.a=d
this.b=e},
cSZ:function cSZ(d,e){this.a=d
this.b=e},
cTf:function cTf(d){this.a=d},
cTe:function cTe(d,e){this.a=d
this.b=e},
cT9:function cT9(d){this.a=d},
cT8:function cT8(d){this.a=d},
cTa:function cTa(d,e){this.a=d
this.b=e},
cTb:function cTb(d){this.a=d},
cTc:function cTc(d,e,f){this.a=d
this.b=e
this.c=f},
cTd:function cTd(d){this.a=d},
ajN:function ajN(d,e){this.c=d
this.a=e},
aQa:function aQa(){this.d="categoria"
this.c=this.a=null},
cdo:function cdo(){},
cdp:function cdp(d,e){this.a=d
this.b=e},
cdn:function cdn(d,e){this.a=d
this.b=e},
aO7:function aO7(d,e,f){this.c=d
this.d=e
this.a=f},
c7P:function c7P(){},
c7Q:function c7Q(){},
c7R:function c7R(){}},E,I,T,K,H,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
L=c[327]
M=c[334]
N=c[325]
O=c[166]
P=c[330]
Q=c[332]
R=c[323]
S=c[326]
D=c[126]
F=c[324]
G=c[329]
C=a.updateHolder(c[13],C)
E=c[322]
I=c[84]
T=c[321]
K=c[311]
H=c[328]
U=c[331]
V=c[333]
W=c[320]
X=c[242]
C.KZ.prototype={
J(){return new C.apt(new A.cq(B.aZ,$.az()),W.bd,B.bK)}}
C.apt.prototype={
gbN9(){var x=this.f,w=A.a5(x).i("X<1>")
x=A.I(new A.X(x,this.gaCh(),w),w.i("N.E"))
x.$flags=1
return x},
bqv(d){var x,w,v=J.Q(d),u=D.fh(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fV(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.e3l(v.h(d,"ultimo_sinal_em"),new A.aF(Date.now(),0,!1))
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
case"telefone":v=D.fh(v.h(d,"celular"),"").length!==0||D.fh(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Hs(v.h(d,"banido_ate"))
v=v==null?null:v.hQ(new A.aF(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
a_d(d){return this.bhT(d)},
bhT(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$a_d=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cT_(u,d))
if(d==="todos"){x=1
break}u.l(new C.cT0(u))
t=u.gaCh()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a5(r).i("X<1>")
r=A.I(new A.X(r,t,q),q.i("N.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.GZ(!0),$async$a_d)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cT1(u))
case 1:return A.k(v,w)}})
return A.l($async$a_d,w)},
gaxV(){var x,w,v,u
this.a.toString
try{v=$.b3().b
v===$&&A.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=A.uf(v==null?null:v.z)
return!v}catch(u){x=A.a2(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gaxV())this.hs()},
m(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a4$=$.az()
x.X$=0
this.a_()},
bfX(d,e,f){this.a.toString
return D.Vf("admin_cadastros_estudos",A.a7(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
GZ(d){return this.bmu(d)},
hs(){return this.GZ(!1)},
bmu(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$GZ=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cT5(s,d))
u=4
n=s.x
x=7
return A.b(s.bfX(n,50,d?s.f.length:0),$async$GZ)
case 7:r=f
q=D.a4S(J.t(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cT6(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cT7(s,d,p))
if(d)s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d(D.dTC(p),null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$GZ,w)},
bfW(d){var x,w=this
if(w.c!=null)w.l(new C.cT3())
x=w.e
if(x!=null)x.V(0)
w.e=A.cx(B.dK,new C.cT4(w,d))},
GT(d){return this.beO(d)},
beO(d){var x=0,w=A.m(y.H),v=this,u
var $async$GT=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bo(new C.cSZ(v,d),T.atx,y.y)),$async$GT)
case 2:if(v.c!=null)v.hs()
return A.k(null,w)}})
return A.l($async$GT,w)},
A(d){var x=null,w=D.esD(d,B.G0,"Todas as pessoas cadastradas","Cadastros")
return A.bB(x,B.L,A.ck(!1,A.x(A.a([w,A.a1(this.gaxV()?E.fx7:X.aGS(this.bfY(),x,new C.cTf(this)),1)],y.p),B.i,x,B.d,B.e,0,B.j),B.W,!0),x,x,x)},
bfY(){var x=this,w=null,v=x.gbN9(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.iX(!0,w,w,new C.cTe(x,v),2+s+u,w,w,w,B.DQ,B.h6,w,B.C)}}
C.ajN.prototype={
J(){return new C.aQa()}}
C.aQa.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a7(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a4S(J.t(n.a.c,n.d)),i=B.c.c4(j,1,new C.cdo())
l=A.r(16)
x=A.ai(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bu(k,A.M(k).i("bu<1,2>")).gT(0);u.t();){t=u.d
v.push(K.kn(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.cdp(n,t),m,n.d===t.a,m,m,m,m))}v=A.a([E.eso,B.z,A.cG(B.aG,v,B.aW,m,8,8),B.a8],w)
if(j.length===0)v.push(E.erC)
else for(u=A.bQ(j,0,A.cu(8,"count",y.S),A.a5(j).c),s=u.$ti,u=new A.b8(u,u.gD(0),s.i("b8<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.Q(r)
p=q.h(r,"rotulo")
o=B.b.p(A.n(p==null?"":p))
p=new A.ao(999,999)
B.c.v(v,A.a([A.G(A.a([new A.aR(1,B.O,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,R.wu,m,m,m),m),B.U,A.d(""+D.iI(q.h(r,"total")),m,m,m,m,m,B.q3,m,m,m)],w),B.i,m,B.d,B.e,0,m),B.ai,A.fZ(B.b3,new A.aC(p,p,p,p),B.bV,m,8,D.iI(q.h(r,"total"))/i,m),B.z],w))}return A.w(m,A.x(v,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.u(B.x,m,x,l,m,m,B.l),m,m,m,m,B.af,m,m,1/0)}}
C.aO7.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aF(Date.now(),0,!1),g=this.c,f=J.Q(g),e=f.h(g,"online_agora"),d=J.fV(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.e3l(f.h(g,k),h),a1=D.fh(f.h(g,"celular"),D.fh(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bI(e.a(f.h(g,j)),new C.c7P(),y.N).bI(0,new C.c7Q())
x=A.I(e,e.$ti.i("N.E"))}else x=B.t
e=y.s
d=A.a([D.fh(f.h(g,"persona_label"),D.fh(f.h(g,"categoria"),"")),D.fh(f.h(g,"faixa_etaria"),""),D.fh(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fV(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.fh(f.h(g,"plano"),"Premium"))
v=y.U
t=A.I(new A.X(d,new C.c7R(),v),v.i("N.E"))
e=A.a([D.b6e(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Dg(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.fh(f.h(g,"funcao_atual"),D.e4M(D.fh(f.h(g,"rota_atual"),""))))
else if(D.Hs(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.edv(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.I(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.r(16)
w=A.r(16)
v=A.r(16)
u=A.ai(B.a0,1)
q=y.p
p=A.a([new D.a1X(g,24,l)],q)
if(a0)p.push(F.SB)
o=A.a([A.a1(A.d(D.b6a(g),l,1,B.y,l,l,B.mX,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fV(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aY,F.Wq],q))
if(a0)B.c.v(o,A.a([B.aY,E.fwm],q))
if(D.Hs(f.h(g,i))!=null&&D.Hs(f.h(g,i)).hQ(h))B.c.v(o,A.a([B.aY,F.aBy],q))
o=A.G(o,B.i,l,B.d,B.e,0,l)
g=A.d(D.fh(f.h(g,"email"),"Sem e-mail"),l,1,B.y,l,l,B.hL,l,l,l)
f=A.d(s,l,1,B.y,l,l,N.wF,l,l,l)
return A.b4(!1,B.H,!0,d,A.aG(!1,w,!0,A.w(l,A.G(A.a([new A.aL(B.Q,l,B.X,B.u,p,l),B.U,A.a1(A.x(A.a([o,B.aP,g,B.aP,f,B.aP,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.y,l,l,S.kk,l,l,l)],q),B.n,l,B.ap,B.e,0,B.j),1),B.bG,B.lx],q),B.i,l,B.d,B.e,0,l),B.h,l,l,new A.u(l,l,u,v,l,l,B.l),l,112,l,l,B.hv,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.x,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.T)}}
var z=a.updateTypes(["C(S<c,@>)","~(c)","vu(A)"])
C.cT_.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cT0.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cT1.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cT5.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cT6.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.I(u.f,y.P)
x=w
J.ea(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.Q(x)
u.w=D.iI(w.h(x,"total"))
if(!t)u.r=D.a4T(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cT7.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cT3.prototype={
$0(){},
$S:0}
C.cT4.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cT2(x,this.b))
x.hs()},
$S:0}
C.cT2.prototype={
$0(){return this.a.x=B.b.p(this.b)},
$S:0}
C.cSZ.prototype={
$1(d){this.a.a.toString
return new D.vu(this.b,null,null,null)},
$S:z+2}
C.cTf.prototype={
$0(){return this.a.hs()},
$S:3}
C.cTe.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.d2(n,B.t,!1,n,!0,B.u,n,A.d4(),w,n,n,n,n,n,2,A.er(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kN,n,n,n,n,n,n,w.a.a.length===0?n:A.bd(n,n,n,n,B.hA,n,n,new C.cT9(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,E.ffx,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbfV(),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ah,n,B.b0,n,B.kf,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cPc[s]
q=r.a
B.c.v(u,A.a([K.kn(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bl,new C.cTa(x,r),n,x.y===q,n,n,n,n),B.N],v))}w=A.a([w,B.Z,A.dp(A.G(u,B.i,n,B.d,B.e,0,n),n,B.E,n,n,n,n,!1,B.a9),B.Z],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,L.to,n,n,n))}w.push(O.e8y(A.a([new C.ajN(x.r,n)],v),B.bN,n,n,n,n,n,n,B.W,E.eoN))
w.push(B.Z)
return A.aO(new A.b7(H.kn,A.x(w,B.n,n,B.d,B.e,0,B.j),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.aok
w=x.z
if(w!=null)return new A.aa(n,320,new D.TH(w,new C.cTb(x),n),n)
if(x.f.length===0)return new A.aa(n,280,new I.a4C("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.ba}p=e-2
x=o.b
if(p<x.length)return A.aO(new A.b7(H.kn,new A.B(B.bi,new C.aO7(x[p],new C.cTc(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cTd(x)
w=w?G.avf:P.EW
return A.aO(new A.b7(H.kn,new A.B(U.iO,A.fw(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:317}
C.cT9.prototype={
$0(){var x=this.a
x.d.cn(0,B.bO)
x.l(new C.cT8(x))
x.hs()},
$S:0}
C.cT8.prototype={
$0(){return this.a.x=""},
$S:0}
C.cTa.prototype={
$1(d){this.a.a_d(this.b.a)
return null},
$S:7}
C.cTb.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.cTc.prototype={
$0(){this.a.GT(this.b[this.c])
return null},
$S:0}
C.cTd.prototype={
$0(){this.a.GZ(!0)
return null},
$S:0}
C.cdo.prototype={
$2(d,e){return Math.max(d,D.iI(J.t(e,"total")))},
$S:77}
C.cdp.prototype={
$1(d){var x=this.a
return x.l(new C.cdn(x,this.b))},
$S:7}
C.cdn.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.c7P.prototype={
$1(d){return B.b.p(A.n(d))},
$S:26}
C.c7Q.prototype={
$1(d){return d.length!==0},
$S:1}
C.c7R.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.apt.prototype,"gaCh","bqv",0)
x(w,"gbfV","bfW",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[C.KZ,C.ajN])
x(A.Z,[C.apt,C.aQa])
x(A.c3,[C.cT_,C.cT0,C.cT1,C.cT5,C.cT6,C.cT7,C.cT3,C.cT4,C.cT2,C.cTf,C.cT9,C.cT8,C.cTb,C.cTc,C.cTd,C.cdn])
x(A.bD,[C.cSZ,C.cTa,C.cdp,C.c7P,C.c7Q,C.c7R])
x(A.cn,[C.cTe,C.cdo])
w(C.aO7,A.U)})()
A.bm(b.typeUniverse,JSON.parse('{"ajN":{"R":[],"h":[]},"KZ":{"R":[],"h":[]},"apt":{"Z":["KZ"]},"aQa":{"Z":["ajN"]},"aO7":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{s:x("o<c>"),p:x("o<h>"),j:x("K<@>"),P:x("S<c,@>"),N:x("c"),O:x("z<c>"),U:x("X<c>"),q:x("fE"),y:x("C"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dHw=new A.W("premium","Premium")
E.dGq=new A.W("google","Google")
E.dDo=new A.W("apple","Apple iOS")
E.dCP=new A.W("email","E-mail")
E.dGU=new A.W("telefone","Com telefone")
E.dFF=new A.W("banidos","Banidos")
E.cPc=x([Q.t3,G.at6,E.dHw,E.dGq,E.dDo,E.dCP,E.dGU,E.dFF],A.D("o<+(c,c)>"))
E.eoN=new A.H("Escolhas da triagem",null,V.ho,null,null,null,null,null,null,null,null)
E.erC=new A.H("Sem respostas para mostrar ainda.",null,B.cg,null,null,null,null,null,null,null,null)
E.eso=new A.H("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,M.be,null,null,null,null,null,null,null,null)
E.ffx=new A.z("admin-cadastro-busca",y.O)
E.fwm=new D.Hh("ONLINE",B.bw,null)
E.fx7=new I.a4C("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["3zk0RL+dFitv/eZr0qz3sAK7whk="]=a.current})($__dart_deferred_initializers__);