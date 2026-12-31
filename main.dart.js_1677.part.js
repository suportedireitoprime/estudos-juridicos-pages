((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,L,H,M,N,O,P,B={
eum(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mN(d,new B.dTq(),y.N,y.z)
return A.J(y.N,y.z)},
f12(d){var x
if(!y.j.b(d))return I.bd
x=J.bI(d,B.f3B(),y.P)
x=A.I(x,x.$ti.i("at.E"))
x.$flags=1
return x},
etY(d){var x
if(typeof d=="number")return C.k.a6(d)
x=A.be(A.n(d==null?"":d),null)
return x==null?0:x},
nk(d,e){var x=C.b.p(A.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
ecv(d){var x
if(y.k.b(d))return d.i7()
x=A.eu(A.n(d==null?"":d))
return x==null?null:x.i7()},
ete(d){var x=B.ecv(d)
if(x==null)return"Sem registro"
return C.b.aV(C.m.q(x.geN()),2,"0")+"/"+C.b.aV(C.m.q(x.gen()),2,"0")+"/"+x.gef()},
f1q(d){var x,w=J.Q(d),v=B.nk(w.h(d,"nome"),"")
if(v.length!==0)return v
x=B.nk(w.h(d,"email"),"")
return C.b.k(x,"@")?C.c.gM(x.split("@")):"Sem nome"},
f0g(d){var x=C.b.dw(C.b.p(d),A.V("\\s+",!0,!1,!1,!1))
if(x.length===0||C.c.gM(x).length===0)return"?"
if(x.length===1)return C.c.gM(x)[0].toUpperCase()
return(C.c.gM(x)[0]+C.c.gam(x)[0]).toUpperCase()},
fdo(d){var x=B.nk(d,"Premium"),w=x.toLowerCase()
if(C.b.k(w,"vital"))return"Vital\xedcio"
if(C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year"))return"Anual"
if(C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month"))return"Mensal"
if(C.b.k(w,"trial")||C.b.k(w,"teste"))return"Teste"
return A.a4(x,"_"," ")},
fdt(d){var x,w=B.nk(d,"").toLowerCase()
A:{x="Ativo"
if("active"===w||"ativo"===w||"ativa"===w||"paid"===w||"pago"===w)break A
if("trialing"===w||"trial"===w){x="Em teste"
break A}if("cancel_at_period_end"===w){x="Cancelado, acesso at\xe9 o fim"
break A}if("canceled"===w||"cancelled"===w||"cancelada"===w||"cancelado"===w){x="Cancelado"
break A}if("expired"===w||"expirada"===w||"expirado"===w){x="Expirado"
break A}if("overdue"===w||"vencida"===w||"vencido"===w){x="Vencido"
break A}if("refunded"===w||"estornada"===w||"estornado"===w){x="Estornado"
break A}if("chargeback"===w){x="Chargeback"
break A}if("in_grace"===w||"subscription_state_in_grace_period"===w){x="Per\xedodo de toler\xe2ncia"
break A}if("subscription_state_active"===w)break A
if(""===w){x="Situa\xe7\xe3o n\xe3o informada"
break A}x=B.nk(d,"")
x=A.a4(x,"_"," ")
break A}return x},
fdn(d){var x,w=B.nk(d,"").toLowerCase()
A:{if("asaas"===w){x="Asaas"
break A}if("play"===w||"google play"===w||"play_subscriptions"===w){x="Google Play"
break A}if("apple"===w||"app store"===w||"apple_subscriptions"===w){x="App Store"
break A}if("presente"===w){x="Presente"
break A}if("vitalicio_pagamento"===w){x="Vital\xedcio pago"
break A}if("perfil"===w){x="Premium no perfil"
break A}if("importado"===w){x="Importado"
break A}if(""===w){x="Origem n\xe3o informada"
break A}x=B.nk(d,"")
x=A.a4(x,"_"," ")
break A}return x},
fdr(d){var x,w,v,u,t=J.Q(d)
if(C.b.k(B.nk(t.h(d,"cliente_plano"),B.nk(t.h(d,"plano"),"")).toLowerCase(),"vital"))return"Sem renova\xe7\xe3o, vital\xedcio"
x=t.h(d,"cliente_renovacao_em")
w=B.ecv(x==null?t.h(d,"cliente_fim_em"):x)
if(w==null)return"Renova\xe7\xe3o sem registro"
v=B.ete(w)
x=t.h(d,"cliente_cancel_at_period_end")
u=J.fV(x)
if(u.u(x,!0)||u.u(x,1)||A.n(x).toLowerCase()==="true"||B.nk(t.h(d,"cliente_status"),"").toLowerCase()==="cancel_at_period_end")return"N\xe3o renova, acesso at\xe9 "+v
t=Date.now()
if(w.oG(new A.aF(t,0,!1)))return"Per\xedodo terminou em "+v
return"Renova em "+v},
f_w(d){var x,w,v,u,t
for(x=J.Q(d),w=0;w<5;++w){v=x.h(d,E.a7I[w])
u=C.b.p(A.n(v==null?"":v))
t=u.length===0||u==="null"?"":u
if(C.b.R(t,"http"))return t}return""},
f1X(d){var x
switch(B.nk(J.t(d,"provider"),"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
eun(d){var x=A.n(d)
if(C.b.k(x,"PGRST202")||C.b.k(x,"404")||C.b.k(x,"Could not find the function"))return"A fun\xe7\xe3o Clientes ainda n\xe3o foi ativada no servidor. A migration 027 precisa rodar no banco do Estudos."
if(C.b.k(x,"admin_required")||C.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(C.b.k(x,"Failed host lookup")||C.b.k(x,"SocketException")||C.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os clientes agora."},
eRd(){return new B.L_(null)},
dTq:function dTq(){},
L_:function L_(d){this.a=d},
apu:function apu(d,e){var _=this
_.d=d
_.e=null
_.f=e
_.r=0
_.w=""
_.x="todos"
_.y=null
_.z=!0
_.as=_.Q=!1
_.c=_.a=null},
cTh:function cTh(d,e){this.a=d
this.b=e},
cTi:function cTi(d){this.a=d},
cTj:function cTj(d){this.a=d},
cTn:function cTn(d,e){this.a=d
this.b=e},
cTo:function cTo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTp:function cTp(d,e,f){this.a=d
this.b=e
this.c=f},
cTl:function cTl(){},
cTm:function cTm(d,e){this.a=d
this.b=e},
cTk:function cTk(d,e){this.a=d
this.b=e},
cTg:function cTg(d,e){this.a=d
this.b=e},
cTx:function cTx(d){this.a=d},
cTy:function cTy(d){this.a=d},
cTz:function cTz(d){this.a=d},
cTw:function cTw(d,e){this.a=d
this.b=e},
cTr:function cTr(d){this.a=d},
cTq:function cTq(d){this.a=d},
cTs:function cTs(d,e){this.a=d
this.b=e},
cTt:function cTt(d){this.a=d},
cTu:function cTu(d,e){this.a=d
this.b=e},
cTv:function cTv(d){this.a=d},
aO8:function aO8(d,e,f){this.c=d
this.d=e
this.a=f},
c7S:function c7S(){},
aQS:function aQS(d,e,f){this.c=d
this.d=e
this.a=f},
arD:function arD(d,e,f){this.c=d
this.d=e
this.a=f}},D,Q,E,F,R,S,T,U,G,V,W,X,I,Y
J=c[1]
A=c[0]
C=c[2]
K=c[327]
L=c[334]
H=c[325]
M=c[330]
N=c[332]
O=c[337]
P=c[326]
B=a.updateHolder(c[12],B)
D=c[335]
Q=c[126]
E=c[324]
F=c[329]
R=c[310]
S=c[297]
T=c[338]
U=c[311]
G=c[328]
V=c[331]
W=c[336]
X=c[339]
I=c[320]
Y=c[242]
B.L_.prototype={
J(){return new B.apu(new A.cq(C.aZ,$.az()),I.bd)}}
B.apu.prototype={
gboE(){var x=this.f,w=A.a5(x).i("X<1>")
x=A.I(new A.X(x,this.gaxW(),w),w.i("N.E"))
x.$flags=1
return x},
bg0(d){var x=J.Q(d),w=B.nk(x.h(d,"cliente_plano"),B.nk(x.h(d,"plano"),"")),v=B.nk(x.h(d,"cliente_status"),B.nk(x.h(d,"plano_status"),"")).toLowerCase()
switch(this.x){case"ativos":x=x.h(d,"cliente_ativo")
w=J.fV(x)
x=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||v==="active"||v==="ativo"||v==="ativa"
break
case"vitalicios":x=C.b.k(w.toLowerCase(),"vital")
break
case"renova30":x=this.bPS(d)
break
case"online":x=x.h(d,"online_agora")
w=J.fV(x)
x=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"
break
case"sem_telefone":x=B.nk(x.h(d,"celular"),"").length===0&&B.nk(x.h(d,"whatsapp"),"").length===0
break
default:x=!0
break}return x},
bPS(d){var x,w,v,u,t=J.Q(d)
if(C.b.k(B.nk(t.h(d,"cliente_plano"),"").toLowerCase(),"vital"))return!1
x=t.h(d,"cliente_cancel_at_period_end")
w=J.fV(x)
if(w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true")return!1
x=t.h(d,"cliente_renovacao_em")
v=B.ecv(x==null?t.h(d,"cliente_fim_em"):x)
if(v==null)return!1
u=new A.aF(Date.now(),0,!1)
return!v.oG(u)&&v.c6(u).a<=2592e9},
ZY(d){return this.bhU(d)},
bhU(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$ZY=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.x===d){x=1
break}u.l(new B.cTh(u,d))
if(d==="todos"){x=1
break}u.l(new B.cTi(u))
t=u.gaxW()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a5(r).i("X<1>")
r=A.I(new A.X(r,t,q),q.i("N.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.r&&s<20}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.H_(!0),$async$ZY)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new B.cTj(u))
case 1:return A.k(v,w)}})
return A.l($async$ZY,w)},
gaxX(){var x,w,v,u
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
if(!this.gaxX())this.BN()},
m(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a4$=$.az()
x.X$=0
this.a_()},
ZZ(d,e,f){return this.blf(d,e,f)},
blf(d,e,f){var x=0,w=A.m(y.P),v,u=this,t,s,r
var $async$ZZ=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:u.a.toString
t=$.b3().b
t===$&&A.e()
s=y.z
r=B
x=3
return A.b(t.fW("admin_clientes_estudos",A.a7(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,s),s).aw(0,C.dh),$async$ZZ)
case 3:v=r.eum(h)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$ZZ,w)},
H_(d){return this.bmv(d)},
BN(){return this.H_(!1)},
bmv(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$H_=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.Q||s.f.length>=s.r
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new B.cTn(s,d))
u=4
n=s.w
x=7
return A.b(s.ZZ(n,50,d?s.f.length:0),$async$H_)
case 7:r=f
q=B.f12(J.t(r,"itens"))
if(s.c==null){x=1
break}s.l(new B.cTo(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cTp(s,d,p))
if(d)s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.u,null,A.d(B.eun(p),null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$H_,w)},
bg_(d){var x,w=this
if(w.c!=null)w.l(new B.cTl())
x=w.e
if(x!=null)x.V(0)
w.e=A.cx(C.dK,new B.cTm(w,d))},
ZB(d){return this.bdR(d)},
bdR(d){var x=0,w=A.m(y.H),v=this,u
var $async$ZB=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bo(new B.cTg(v,d),D.dPR,y.y)),$async$ZB)
case 2:if(v.c!=null)v.BN()
return A.k(null,w)}})
return A.l($async$ZB,w)},
A(d){var x=this,w=null,v=y.p,u=A.w(w,new A.aa(w,68,A.G(A.a([new A.dN(new B.cTx(d),"Voltar",w),C.U,D.baH,A.bd(w,w,w,w,E.ET,w,w,new B.cTy(x),w,w,w,"Atualizar clientes",w)],v),C.i,w,C.d,C.e,0,w),w),C.h,w,w,W.la,w,w,w,w,C.ci,w,w,w)
return A.bB(w,C.L,A.ck(!1,A.x(A.a([u,A.a1(x.gaxX()?D.fx8:Y.aGS(x.bg1(),w,new B.cTz(x)),1)],v),C.i,w,C.d,C.e,0,C.j),C.W,!0),w,w,w)},
bg1(){var x=this,w=null,v=x.gboE(),u=x.f.length,t=x.r,s=v.length
u=u<t?1:0
return A.iX(!0,w,w,new B.cTw(x,v),2+s+u,w,w,w,C.DQ,C.h6,w,C.C)}}
B.aO8.prototype={
A(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.c,d=B.f1q(e),a0=J.Q(e),a1=B.nk(a0.h(e,"celular"),B.nk(a0.h(e,"whatsapp"),"Telefone n\xe3o informado")),a2=a0.h(e,"cliente_plano"),a3=B.fdo(a2==null?a0.h(e,"plano"):a2)
a2=a0.h(e,"cliente_status")
x=B.fdt(a2==null?a0.h(e,"plano_status"):a2)
w=B.fdn(a0.h(e,"cliente_origem"))
a2=a0.h(e,"cliente_inicio_em")
v=B.ete(a2==null?a0.h(e,"plano_inicio_em"):a2)
u=B.fdr(e)
t=B.etY(a0.h(e,"acessos_hoje"))
a2=a0.h(e,"online_agora")
s=J.fV(a2)
r=s.u(a2,!0)||s.u(a2,1)||A.n(a2).toLowerCase()==="true"
q=B.f_w(e)
p=B.f1X(e)
a2=A.n(a0.h(e,"id"))
s=y.O
o=A.r(16)
n=A.r(16)
m=A.r(16)
l=A.ai(C.a0,1)
k=A.n(a0.h(e,"id"))
j=q.length===0
i=j?f:new A.ot(q,1,f,C.cl)
j=j?f:new B.c7S()
h=y.p
j=A.a([S.Iw(C.b3,A.d(B.f0g(d),f,f,f,f,f,C.q3,f,f,f),i,new A.z("admin-cliente-avatar-"+k,s),j,24)],h)
if(r)j.push(A.ba(0,A.w(f,f,C.h,f,f,new A.u(C.bw,f,A.ai(C.x,2),f,f,f,C.ac),f,11,f,f,f,f,f,11),f,f,f,0,f,f))
k=A.a([A.a1(A.d(d,f,1,C.y,f,f,C.mX,f,f,f),1),C.aY,g.aMV(a3,C.aq)],h)
if(r)C.c.v(k,A.a([C.aY,g.aMV("Online",C.bw)],h))
k=A.G(k,C.i,f,C.d,C.e,0,f)
e=A.d(B.nk(a0.h(e,"email"),"Sem e-mail"),f,1,C.y,f,f,C.hL,f,f,f)
a0=A.d("Plano "+a3+" \xb7 "+x+" \xb7 "+u,f,1,C.y,f,f,H.wF,f,f,f)
i=t===1?"acesso":"acessos"
return A.b4(!1,C.H,!0,o,A.aG(!1,n,!0,A.w(f,A.G(A.a([new A.aL(C.Q,f,C.X,C.u,j,f),C.U,A.a1(A.x(A.a([k,C.aP,e,C.aP,a0,C.aP,A.d(a1+" \xb7 "+p+" \xb7 "+w+" \xb7 "+t+" "+i+" hoje \xb7 desde "+v,f,1,C.y,f,f,P.kk,f,f,f)],h),C.n,f,C.ap,C.e,0,C.j),1),C.bG,C.lx],h),C.i,f,C.d,C.e,0,f),C.h,f,f,new A.u(f,f,l,m,f,f,C.l),f,112,f,f,C.hv,f,f,f),f,!0,f,f,f,f,f,f,f,f,f,f,f,g.d,f,f,f,f,f,f,f),C.h,C.x,0,new A.z("admin-cliente-card-"+a2,s),f,f,f,f,C.T)},
aMV(d,e){var x=null,w=e.j(0.16),v=A.r(999),u=A.ai(e.j(0.55),1)
return A.w(x,A.d(d.toUpperCase(),x,x,x,x,x,A.ae(x,x,e,x,x,x,x,x,x,x,x,10,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(w,x,u,v,x,x,C.l),x,x,x,x,C.NI,x,x,x)}}
B.aQS.prototype={
A(d){var x=null
return A.aO(new A.B(C.c1,A.x(A.a([O.a5c,C.a8,A.d(B.eun(this.c),x,x,x,x,x,E.Ve,C.I,x,x),C.J,A.fw(T.iT,x,C.cL,this.d,x)],y.p),C.i,x,C.d,C.F,0,C.j),x),x,x,x)}}
B.arD.prototype={
A(d){var x=null
return A.aO(new A.B(C.c1,A.x(A.a([D.bzx,C.a8,A.d(this.c,x,x,x,x,x,X.AO,C.I,x,x),C.ai,A.d(this.d,x,x,x,x,x,C.j8,C.I,x,x)],y.p),C.i,x,C.d,C.F,0,C.j),x),x,x,x)},
gaq(){return this.c}}
var z=a.updateTypes(["C(S<c,@>)","~(c)","vu(A)","S<c,@>(T?)"])
B.dTq.prototype={
$2(d,e){return new A.b2(A.n(d),e,y.I)},
$S:280}
B.cTh.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cTi.prototype={
$0(){return this.a.as=!0},
$S:0}
B.cTj.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cTn.prototype={
$0(){var x=this.a
if(this.b)x.Q=!0
else{x.z=!0
x.y=null}},
$S:0}
B.cTo.prototype={
$0(){var x,w,v=this,u=v.a
if(v.b){w=A.I(u.f,y.P)
x=w
J.ea(x,v.c)
x=x}else x=v.c
u.f=x
u.r=B.etY(J.t(v.d,"total"))
u.Q=u.z=!1
u.y=null},
$S:0}
B.cTp.prototype={
$0(){var x=this.a
x.Q=x.z=!1
if(!this.b)x.y=this.c},
$S:0}
B.cTl.prototype={
$0(){},
$S:0}
B.cTm.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new B.cTk(x,this.b))
x.BN()},
$S:0}
B.cTk.prototype={
$0(){return this.a.w=C.b.p(this.b)},
$S:0}
B.cTg.prototype={
$1(d){this.a.a.toString
return new Q.vu(this.b,null,null,null)},
$S:z+2}
B.cTx.prototype={
$0(){return R.oR(this.a,null)},
$S:0}
B.cTy.prototype={
$0(){this.a.BN()
return null},
$S:0}
B.cTz.prototype={
$0(){return this.a.BN()},
$S:3}
B.cTw.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(e===0){x=n.a
w=x.d
w=A.d2(m,C.t,!1,m,!0,C.u,m,A.d4(),w,m,m,m,m,m,2,A.er(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Procurar nome, e-mail, telefone ou plano",m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,C.kN,m,m,m,m,m,m,w.a.a.length===0?m:A.bd(m,m,m,m,C.hA,m,m,new B.cTr(x),m,m,m,"Limpar procura",m),m,m,m,m,m,m),C.E,!0,m,m,!0,m,!1,m,C.aT,m,m,m,D.fkF,m,m,m,m,m,1,m,m,!1,"\u2022",m,x.gbfZ(),m,m,m,!1,m,m,!1,m,!0,m,C.ao,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.ah,m,C.b0,m,C.kf,m,m)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<6;++s){r=D.crd[s]
q=r.a
C.c.v(u,A.a([U.kn(m,new A.z("admin-clientes-filtro-"+q,t),A.d(r.b,m,m,m,m,m,m,m,m,m),m,m,new B.cTs(x,r),m,x.x===q,m,m,m,m),C.N],v))}w=A.a([w,C.Z,A.dp(A.G(u,C.i,m,C.d,C.e,0,m),m,C.E,m,m,m,m,!1,C.a9),C.Z],v)
if(!x.z&&x.y==null){if(x.as)x="Filtrando clientes..."
else{v=n.b.length
x=x.r
u=x===1?"cliente":"clientes"
u=""+v+" de "+x+" "+u
x=u}w.push(A.d(x,m,m,m,m,m,K.to,m,m,m))}w.push(C.Z)
return A.aO(new A.b7(G.kn,A.x(w,C.n,m,C.d,C.e,0,C.j),m),m,m,m)}if(e===1){x=n.a
if(x.z)return F.aok
w=x.y
if(w!=null)return new A.aa(m,320,new B.aQS(w,new B.cTt(x),m),m)
if(n.b.length===0)return new A.aa(m,280,new B.arD("Nenhum cliente encontrado",x.x==="todos"?"Confira a procura ou a sincroniza\xe7\xe3o das assinaturas na VPS.":"Nenhum cliente neste filtro. Toque em Todos para ver a lista inteira.",m),m)
return C.ba}p=e-2
x=n.b
if(p<x.length){o=x[p]
return A.aO(new A.b7(G.kn,new A.B(C.bN,new B.aO8(o,new B.cTu(n.a,o),m),m),m),m,m,m)}x=n.a
w=x.Q
v=w?m:new B.cTv(x)
w=w?F.avf:M.EW
return A.aO(new A.b7(G.kn,new A.B(V.iO,A.fw(w,m,A.d("Mostrar mais clientes ("+x.f.length+" de "+x.r+")",m,m,m,m,m,m,m,m,m),v,m),m),m),m,m,m)},
$S:317}
B.cTr.prototype={
$0(){var x=this.a
x.d.cn(0,C.bO)
x.l(new B.cTq(x))
x.BN()},
$S:0}
B.cTq.prototype={
$0(){return this.a.w=""},
$S:0}
B.cTs.prototype={
$1(d){this.a.ZY(this.b.a)
return null},
$S:7}
B.cTt.prototype={
$0(){this.a.BN()
return null},
$S:0}
B.cTu.prototype={
$0(){this.a.ZB(this.b)
return null},
$S:0}
B.cTv.prototype={
$0(){this.a.H_(!0)
return null},
$S:0}
B.c7S.prototype={
$2(d,e){},
$S:79};(function installTearOffs(){var x=a._static_1,w=a._instance_1u
x(B,"f3B","eum",3)
var v
w(v=B.apu.prototype,"gaxW","bg0",0)
w(v,"gbfZ","bg_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cn,[B.dTq,B.cTw,B.c7S])
w(B.L_,A.R)
w(B.apu,A.Z)
x(A.c3,[B.cTh,B.cTi,B.cTj,B.cTn,B.cTo,B.cTp,B.cTl,B.cTm,B.cTk,B.cTx,B.cTy,B.cTz,B.cTr,B.cTq,B.cTt,B.cTu,B.cTv])
x(A.bD,[B.cTg,B.cTs])
x(A.U,[B.aO8,B.aQS,B.arD])})()
A.bm(b.typeUniverse,JSON.parse('{"L_":{"R":[],"h":[]},"apu":{"Z":["L_"]},"aO8":{"U":[],"h":[]},"aQS":{"U":[],"h":[]},"arD":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{k:x("aF"),p:x("o<h>"),j:x("K<@>"),I:x("b2<c,@>"),P:x("S<c,@>"),f:x("S<@,@>"),N:x("c"),O:x("z<c>"),q:x("fE"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ekk=new A.H("Clientes",null,H.AP,null,null,null,C.y,null,1,null,null)
D.enF=new A.H("Quem j\xe1 assinou um plano",null,L.be,null,null,null,C.y,null,1,null,null)
D.cyB=x([D.ekk,D.enF],y.p)
D.b07=new A.eg(C.C,C.ap,C.e,C.n,null,C.j,null,0,D.cyB,null)
D.baH=new A.aR(1,C.O,D.b07,null)
D.bzx=new A.a9(C.he,42,C.a3,null,null,null)
D.dFx=new A.W("ativos","Ativos")
D.dDj=new A.W("vitalicios","Vital\xedcios")
D.dFY=new A.W("renova30","Renova em 30 dias")
D.dHI=new A.W("sem_telefone","Sem telefone")
D.crd=x([N.t3,D.dFx,D.dDj,D.dFY,F.at6,D.dHI],A.D("o<+(c,c)>"))
D.dPR=new A.fC("/admin-clientes/usuario",null)
D.fkF=new A.z("admin-clientes-busca",y.O)
D.fx8=new B.arD("Acesso restrito","Entre com uma conta de administrador para ver os clientes.",null)})()};
(a=>{a["KUGGkKjcijliVe8y+yX2laFh3h0="]=a.current})($__dart_deferred_initializers__);