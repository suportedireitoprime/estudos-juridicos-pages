((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,G,Y,Z,A_,M,A0,N,A1,A2,O,Q,F,B={
kh(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
e4O(d){var x
switch(d){case"vigente":x="Vigente"
break
case"cancelada":x="Cancelada"
break
case"alterada":x="Alterada e vigente"
break
case"superada":x="Superada"
break
case"parcialmente_cancelada":x="Parte cancelada"
break
case"pendente_publicacao":x="Pendente de publica\xe7\xe3o"
break
default:x=d.length===0?"Sem situa\xe7\xe3o":d
break}return x},
eta(d){var x
switch(d){case"vigente":x=A0.bE
break
case"cancelada":x=C.cZ
break
case"alterada":x=C.bk
break
case"superada":x=A1.jn
break
case"parcialmente_cancelada":x=C.c_
break
case"pendente_publicacao":x=C.cq
break
default:x=C.a6
break}return x},
eQY(d){return B.eQX(d)},
eQX(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.Q(d),l=m.h(d,"artigos_relacionados"),k=B.kh(m.h(d,"tribunal")),j=B.kh(m.h(d,"tipo")).length===0?"sumula":B.kh(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?C.k.ab(i):A.be(B.kh(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?C.k.ab(x):A.be(B.kh(x),null)
w=B.kh(m.h(d,"titulo"))
v=B.kh(m.h(d,"enunciado"))
u=B.kh(m.h(d,n)).length===0?"vigente":B.kh(m.h(d,n))
t=B.kh(m.h(d,"observacao"))
s=B.kh(m.h(d,"data_publicacao"))
r=B.kh(m.h(d,"referencia"))
q=B.kh(m.h(d,"fonte_url"))
p=B.kh(m.h(d,"orgao"))
m=B.kh(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bI(l,B.f9c(),y.N).bI(0,new B.bS_())
o=A.I(o,o.$ti.i("N.E"))}else o=C.t
return new B.FB(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
eZn(d){var x,w,v,u,t,s,r=A.a([],y.k)
for(x=0;x<12;++x){w=D.R1[x]
v=w.a
if(C.b.R(v,"SUMULAS")&&w.f!=null){u=w.f
u.toString
t=w.r
s=S.ezt(d,t,u)
if(s!=null)r.push(new B.mD(v,w.b,w.c,w.d,w.e,u,t,w.w,w.x,w.y,s.b,s.a,w.as))
else r.push(w)}else r.push(w)}return r},
ecK(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.a8("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.a8("tipo",C.c.gM(w))
else if(v>1)x=x.h9("tipo",w)
if(h.length!==0)x=x.a8("situacao",h)
if(g.length!==0)x=x.a8("ramo",g)
u=C.b.p(e)
if(u.length!==0){t=A.be(u,null)
if(t!=null){v=A.n(t)
x=x.iY("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a4(u,"%"," ")
v=A.a4(v,","," ")
v=A.a4(v,"("," ")
v=A.a4(v,")"," ")
s=C.b.p(A.a4(v,"*"," "))
if(s.length!==0)x=x.iY("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
auv(d,e,f,g,h,i,j){var x=0,w=A.m(y.h),v,u,t,s,r,q,p
var $async$auv=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:r=$.b3().b
r===$&&A.e()
u=B.ecK(r.a1("sumulas").ar(0,"id"),d,e,g,h,i,j).l_(0,C.k1).aw(0,C.dh)
x=3
return A.b(u,$async$auv)
case 3:t=l
r=B.ecK(r.a1("sumulas").ar(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).bh(0,"tribunal",!0).bh(0,"tipo",!0).uG(0,"numero",!0,!1).uG(0,"numero_proposta",!0,!1).cP(f,f+50-1).aw(0,C.dh)
q=J
p=y.j
x=4
return A.b(r,$async$auv)
case 4:r=q.du(p.a(l),y.P)
u=A.M(r).i("ab<b6.E,FB>")
s=A.I(new A.ab(r,B.f9b(),u),u.i("at.E"))
v=new A.aXQ(s,A.ei(J.eFH(t)))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$auv,w)},
dUa(d){var x=0,w=A.m(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dUa=A.i(function(a0,a1){if(a0===1)return A.j(a1,w)
for(;;)switch(x){case 0:i=d.a
h=$.euP.h(0,i)
g=$.euQ.h(0,i)
if(h!=null&&g!=null&&new A.aF(Date.now(),0,!1).c6(g).a<18e8){v=h
x=1
break}u=$.b3().b
u===$&&A.e()
t=A.ar(y.N)
s=y.j,r=y.P,q=0
case 3:p=q+1000
o=B.ecK(u.a1("sumulas").ar(0,"ramo"),"",d,"","","","").cP(q,p-1).aw(0,C.dh)
f=J
e=s
x=6
return A.b(o,$async$dUa)
case 6:n=f.du(e.a(a1),r)
for(o=A.M(n),m=new A.b8(n,n.gD(n),o.i("b8<b6.E>")),o=o.i("b6.E");m.t();){l=m.d
l=J.t(l==null?o.a(l):l,"ramo")
k=l==null?null:C.b.p(J.a0(l))
if(k==null)k=""
if(k.length!==0)t.E(0,k)}if(n.gD(n)<1000){x=5
break}case 4:q=p
x=3
break
case 5:j=A.I(t,t.$ti.c)
C.c.er(j)
$.euP.n(0,i,j)
$.euQ.n(0,i,new A.aF(Date.now(),0,!1))
v=j
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dUa,w)},
b5I(d){var x=0,w=A.m(y.l),v,u,t,s
var $async$b5I=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=$.esX.h(0,d)
s=$.esY.h(0,d)
if(t!=null&&s!=null&&new A.aF(Date.now(),0,!1).c6(s).a<6e8){v=t
x=1
break}x=3
return A.b(B.auu(d),$async$b5I)
case 3:u=f
$.esX.n(0,d,u)
$.esY.n(0,d,new A.aF(Date.now(),0,!1))
v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b5I,w)},
auu(d){var x=0,w=A.m(y.l),v,u,t
var $async$auu=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&A.e()
u=new B.dQ8(u)
case 3:switch(d){case"PRONTAS_STF":x=5
break
case"PRONTAS_STJ":x=6
break
case"INFORMATIVOS_STF":x=7
break
case"INFORMATIVOS_STJ":x=8
break
case"TESES_STF":x=9
break
case"TESES_STJ":x=10
break
default:x=4
break}break
case 5:case 6:t=J
x=11
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",C.b.cU(d,"STF")?"STF":"STJ"),$async$auu)
case 11:u=t.bI(f,new B.dQ5(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(C.b.cU(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque",!1,"edicao"),$async$auu)
case 12:u=t.bI(f,new B.dQ6(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",C.b.cU(d,"STF")?"STF":"STJ"),$async$auu)
case 13:u=t.bI(f,new B.dQ7(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$auu,w)},
ec2(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.e_y
break A}if("PRONTAS_STJ"===w){x=D.e_z
break A}if("TESES_STF"===w){x=C.Un
break A}if("TESES_STJ"===w){x=C.Uo
break A}x=C.b.R(w,"SUMULAS")
if(x){x=new B.b1S(e,"",null)
break A}x=new B.apS(e,"",null)
break A}x=A.bo(new B.dP9(x),null,y.z)
A.ag(d,!1).al(x)},
esr(d){var x=null,w=y.d,v=A.I(new A.X(D.R1,new B.dPf(),w),w.i("N.E"))
A.dL(C.x,x,new B.dPg(v,d),x,d,!0,!0,!0,C.HY,x,x,!1,!1,y.H)},
eud(d,e){var x,w,v=null,u=C.x.j(0.7),t=A.r(16),s=A.ai(C.f.j(0.12),1),r=A.r(16),q=A.an(d.e,d.as,v,v,v,26),p=A.d(d.b,v,1,C.y,v,v,F.ea,v,v,v),o=d.z
if(o>0){x=d.Q
w=d.c
o=""+o+" s\xfamulas \xb7 "
o=x==null?o+w:o+A.n(x)+" com \xe1udio \xb7 "+w}else o=d.c
x=y.p
return A.w(v,A.aG(!1,r,!0,new A.B(C.hv,A.G(A.a([new A.aa(48,48,q,v),C.U,A.a1(A.x(A.a([p,C.cu,A.d(o,v,2,C.y,v,v,Q.f7,v,v,v)],x),C.n,v,C.ap,C.e,0,C.j),1),C.N,U.jD],x),C.i,v,C.d,C.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,e,v,v,v,v,v,v,v),C.h,v,R.tR,new A.u(u,v,s,t,v,v,C.l),v,v,v,C.bN,v,v,v,v)},
f3y(d){var x=null
return A.dL(C.x,x,new B.dVS(d),x,d,!0,!0,!0,C.HY,x,x,!1,!1,y.H)},
eRY(){return new B.Sg(null)},
FB:function FB(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.Q=o
_.as=p
_.at=q},
bS_:function bS_(){},
u3:function u3(d,e,f){this.a=d
this.b=e
this.c=f},
mD:function mD(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.Q=o
_.as=p},
dQ8:function dQ8(d){this.a=d},
dQ5:function dQ5(){},
dQ6:function dQ6(){},
dQ7:function dQ7(){},
dP9:function dP9(d){this.a=d},
dPf:function dPf(){},
dPg:function dPg(d,e){this.a=d
this.b=e},
dPe:function dPe(d,e){this.a=d
this.b=e},
dPc:function dPc(d){this.a=d},
dPd:function dPd(d,e,f){this.a=d
this.b=e
this.c=f},
a2f:function a2f(d,e,f){this.c=d
this.d=e
this.a=f},
aOk:function aOk(d){this.d=d
this.c=this.a=null},
c8t:function c8t(d){this.a=d},
c8s:function c8s(d,e){this.a=d
this.b=e},
c8q:function c8q(){},
c8r:function c8r(d,e,f){this.a=d
this.b=e
this.c=f},
dVS:function dVS(d){this.a=d},
dVR:function dVR(d){this.a=d},
dVO:function dVO(d){this.a=d},
dVP:function dVP(d){this.a=d},
dVQ:function dVQ(d,e){this.a=d
this.b=e},
Sg:function Sg(d){this.a=d},
bWj:function bWj(d){this.a=d},
bWk:function bWk(d){this.a=d},
aVA:function aVA(d,e){this.c=d
this.a=e},
cCt:function cCt(d){this.a=d},
b1S:function b1S(d,e,f){this.c=d
this.d=e
this.a=f},
alW:function alW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alX:function alX(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=f
_.x=g
_.y=0
_.z=!0
_.Q=!1
_.as=null
_.at=0
_.ay=_.ax=""
_.c=_.a=null},
cv0:function cv0(d){this.a=d},
cuI:function cuI(d,e){this.a=d
this.b=e},
cuT:function cuT(d){this.a=d},
cuU:function cuU(d,e){this.a=d
this.b=e},
cuV:function cuV(d,e){this.a=d
this.b=e},
cuQ:function cuQ(d){this.a=d},
cuR:function cuR(d,e){this.a=d
this.b=e},
cuS:function cuS(d,e){this.a=d
this.b=e},
cuP:function cuP(d){this.a=d},
cuH:function cuH(d){this.a=d},
cuG:function cuG(d){this.a=d},
cuA:function cuA(d,e){this.a=d
this.b=e},
cuz:function cuz(){},
cuB:function cuB(d){this.a=d},
cuC:function cuC(d,e){this.a=d
this.b=e},
cux:function cux(d){this.a=d},
cuy:function cuy(){},
cuD:function cuD(d,e,f){this.a=d
this.b=e
this.c=f},
cuv:function cuv(d,e){this.a=d
this.b=e},
cuw:function cuw(){},
cuE:function cuE(d,e){this.a=d
this.b=e},
cut:function cut(d){this.a=d},
cuu:function cuu(){},
cuF:function cuF(d,e,f){this.a=d
this.b=e
this.c=f},
cur:function cur(d,e){this.a=d
this.b=e},
cus:function cus(){},
cuX:function cuX(d){this.a=d},
cuY:function cuY(d){this.a=d},
cuW:function cuW(){},
cuZ:function cuZ(d){this.a=d},
cv_:function cv_(d){this.a=d},
cuK:function cuK(d){this.a=d},
cuL:function cuL(d){this.a=d},
cuJ:function cuJ(d,e){this.a=d
this.b=e},
cuO:function cuO(d,e){this.a=d
this.b=e},
cuM:function cuM(d,e){this.a=d
this.b=e},
cuN:function cuN(d){this.a=d},
apS:function apS(d,e,f){this.c=d
this.d=e
this.a=f},
b19:function b19(){var _=this
_.e=_.d=$
_.c=_.a=null},
d9F:function d9F(d){this.a=d},
d9G:function d9G(d){this.a=d},
d9E:function d9E(d,e){this.a=d
this.b=e},
d9H:function d9H(d){this.a=d},
d9B:function d9B(d){this.a=d},
d9A:function d9A(d){this.a=d},
d9C:function d9C(d){this.a=d},
d9D:function d9D(d){this.a=d},
d9z:function d9z(d,e){this.a=d
this.b=e},
d9y:function d9y(d){this.a=d},
ay1:function ay1(d){this.a=d},
ags:function ags(d,e){this.c=d
this.a=e},
bXq:function bXq(d){this.a=d},
aJd:function aJd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,R,S,E,T,U,H,A3,A4,I,A5,A6,A7,A8,K,A9,Aa,P,V,W,Ab,Ac,Ad,Ae,Af,Ag,Ah,X,Ai,Aj
J=c[1]
A=c[0]
C=c[2]
L=c[293]
G=c[308]
Y=c[664]
Z=c[319]
A_=c[440]
M=c[448]
A0=c[352]
N=c[445]
A1=c[353]
A2=c[9]
O=c[835]
Q=c[584]
F=c[497]
B=a.updateHolder(c[8],B)
D=c[830]
R=c[348]
S=c[114]
E=c[842]
T=c[833]
U=c[703]
H=c[550]
A3=c[249]
A4=c[113]
I=c[298]
A5=c[239]
A6=c[223]
A7=c[832]
A8=c[834]
K=c[420]
A9=c[311]
Aa=c[439]
P=c[151]
V=c[836]
W=c[178]
Ab=c[204]
Ac=c[837]
Ad=c[838]
Ae=c[840]
Af=c[841]
Ag=c[809]
Ah=c[152]
X=c[831]
Ai=c[556]
Aj=c[839]
B.FB.prototype={
ged(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=C.b.p("S\xfamula Vinculante "+A.n(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=C.b.p("PSV "+A.n(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=C.b.p("S\xfamula "+A.n(x==null?"":x)+" do "+w.a)
break}return x},
gaq(){return this.e}}
B.u3.prototype={
gaq(){return this.a}}
B.mD.prototype={}
B.a2f.prototype={
J(){return new B.aOk(D.R1)}}
B.aOk.prototype={
a2(){this.a7()
S.dZ4().b1(new B.c8t(this),y.c)},
A(d){var x,w,v,u=null,t=A.ad(d,C.Y,y.w).w.a.a>=1024?56:16,s=this.a.c,r=A.a([],y.p)
for(x=C.c.gT(this.d),w=new A.jx(x,new B.c8q());w.t();){v=x.gC(0)
r.push(B.eud(v,new B.c8r(this,v,d)))}return A.by(!0,u,r,s,u,new A.P(t,12,t,32),u,u,C.C,!1)}}
B.Sg.prototype={
A(d){var x=null,w=G.dW(d)?64:x,v=G.dW(d)?A.fi(x,new B.bWj(d)):x
return A.bB(A.eY(A.a([A.bd(x,x,x,x,D.a4w,x,x,new B.bWk(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),C.L,x,x,x,x,D.a4o,v,w,x,D.eq2,64),C.L,D.fra,x,x,x)}}
B.aVA.prototype={
A(d){var x,w,v,u,t,s,r,q,p=null,o=A.ad(d,C.Y,y.w).w,n=A.Dk(d),m=this.c
o=A.cM(0,new Ah.a7G(m.y,o.a.a>=1024,p),p,0,0,0)
x=m.as
w=y.O
v=A.cM(0,new A.cd(new A.u(p,p,p,p,p,new A.b1(C.a2,C.aE,C.P,A.a([A.aI(x,C.D,0.62).j(0.94),A.aI(x,C.D,0.42).j(0.74),x.j(0.3)],w),p,p),C.l),C.ax,p,p),p,0,0,0)
w=A.ba(0,new A.cd(new A.u(p,p,p,p,p,new A.b1(C.aR,C.aU,C.P,A.a([x.j(0),x.j(0.88)],w),p,p),C.l),C.ax,p,p),120,p,0,0,p,p)
x=y.p
u=A.G(A.a([new A.dN(new B.cCt(d),"Voltar",p)],x),C.i,p,C.d,C.e,0,p)
t=A.d(m.x.toUpperCase(),p,p,p,p,p,X.axK,p,p,p)
s=A.d(m.w.toUpperCase(),p,p,p,p,p,A.ae(p,p,C.f.j(0.9),p,p,p,p,p,p,p,p,14,p,p,C.V,p,1.25,!0,p,0.6,p,p,p,p,p,p),p,p,p)
r=m.Q
q=m.c
m=""+m.z
m=r==null?m+" s\xfamulas \xb7 "+q:m+" s\xfamulas \xb7 "+A.n(r)+" com \xe1udio \xb7 "+q
return A.w(p,new A.aL(C.Q,p,C.X,C.u,A.a([o,v,w,A.ck(!1,new A.B(X.a1C,A.x(A.a([u,C.bJ,new A.aa(260,p,A.x(A.a([t,C.ai,s,C.ai,A.d(m,p,2,C.y,p,p,A.ae(p,p,C.f.j(0.8),p,p,p,p,p,p,p,p,11,p,p,p,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p)],x),C.n,p,C.d,C.e,0,C.j),p)],x),C.n,p,C.d,C.e,0,C.j),p),C.W,!0)],x),p),C.a1,p,p,Ai.xd,p,n,p,p,p,p,p,p)}}
B.b1S.prototype={
A(d){var x=null,w=this.c
return A.bB(x,C.L,new B.alW(w,this.d,new B.aVA(w,x),x),x,x,x)}}
B.alW.prototype={
J(){var x=null
return new B.alX(A.iD(0,!0,x,x),A.jF(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
B.alX.prototype={
gBZ(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cq(new A.eo(x,C.dG,C.cv),$.az())}return w},
gaE7(){return C.b.p(this.gBZ().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.ai(0,new B.cv0(x))
x.pn()
x.a0e()},
m(){var x=this,w=x.r
if(w!=null)w.V(0)
x.d.m()
w=x.gBZ()
w.a4$=$.az()
w.X$=0
x.f.m()
x.a_()},
a0e(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q
var $async$a0e=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(B.dUa(t.a.c),$async$a0e)
case 6:s=e
if(t.c!=null)t.l(new B.cuI(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a0e,w)},
pn(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$pn=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new B.cuT(s))
u=4
p=s.a.c
o=s.gBZ().a.a
n=s.ax
x=7
return A.b(B.auv(o,p,0,s.ay,n,"",""),$async$pn)
case 7:r=e
if(s.c==null||!J.E(l,s.at)){x=1
break}s.l(new B.cuU(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a2(k)
if(s.c==null||!J.E(l,s.at)){x=1
break}s.l(new B.cuV(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pn,w)},
RA(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$RA=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.al(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new B.cuQ(s))
u=4
o=s.a.c
n=J.al(s.w)
m=s.gBZ().a.a
l=s.ax
x=7
return A.b(B.auv(m,o,n,s.ay,l,"",""),$async$RA)
case 7:q=e
if(s.c==null||!J.E(r,s.at)){x=1
break}s.l(new B.cuR(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a2(j)
if(s.c==null||!J.E(r,s.at)){x=1
break}s.l(new B.cuS(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RA,w)},
aHp(){var x=this
x.gBZ().cn(0,C.bO)
x.l(new B.cuP(x))
x.pn()},
bee(){var x=null,w=this.c
w.toString
A.dL(C.x,x,new B.cuH(this),x,w,!0,!0,!0,C.HY,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ad(d,C.Y,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new I.dd(u.a.e,t))
x=u.gBZ()
w=A.ae(t,t,C.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.bd(t,t,t,t,A7.F_,t,t,new B.cuX(u),t,t,t,"Limpar busca",t)
v=A.a1(A.d2(t,C.t,!1,t,!0,C.u,t,A.d4(),x,t,t,t,t,t,2,A.er(t,new A.cf(4,A.r(999),C.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,C.x,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.Pr,t,t,t,t,t,t,v,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,u.f,C.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.cuY(u),t,new B.cuZ(u),t,!1,t,t,!1,t,!0,t,C.ao,t,t,t,t,t,t,t,t,t,t,t,C.bu,!0,C.ah,t,C.b0,t,C.kf,t,t),1)
x=q?C.an.j(0.28):C.x
w=A.ai(q?C.an:C.a0,1)
n.push(new I.dd(new A.B(new A.P(r,14,r,10),A.G(A.a([v,C.N,A.b5(t,!0,t,A.aG(!1,t,!0,A.w(t,A.an(A8.OP,q?K.fL:C.f,t,t,t,22),C.h,t,t,new A.u(x,t,w,t,t,t,C.ac),t,48,t,t,t,t,t,48),C.b8,!0,t,t,t,t,t,t,t,t,t,t,t,u.gbed(),t,t,t,t,t,t,t),!1,t,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,C.S,t)],o),C.i,t,C.d,C.e,0,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.a1(A.d(x,t,t,t,t,t,Y.Je,t,t,t),1)],o)
if(u.gaE7())x.push(A.dC(D.etA,t,t,t,u.gbF1(),t,t))
n.push(new I.dd(new A.B(new A.P(r,4,r,8),A.G(x,C.i,t,C.d,C.e,0,t),t),t))
n.push(u.bqu(r))
n=A4.e7i(u.gajq(),t,I.n0(t,p,t,C.h6,t,n))
x=u.a.c.as
return new A.aL(C.Q,t,C.X,C.u,A.a([n,A5.I_("sumulas-vade",x,320,new B.cv_(u),t,s,p),A6.a7o(D.fnb,x,24,p)],o),t)},
a3_(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(Aa.iM,A9.kn(C.x,x,w,x,A.ae(x,x,e?O.ZR:C.f,x,x,x,x,x,x,x,x,13,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),new B.cuK(f),x,e,K.fL,new A.bk(A.r(999),C.A),!1,C.bp),x)},
bqu(d){var x,w,v,u=this,t=null
if(u.z){x=y.p
w=A.a([],x)
for(v=0;v<5;++v)w.push(D.dns)
return new A.hF(new A.P(d,0,d,0),new A.pt(A.aJi(A.a([P.ek9(!0,C.x,t,A.x(w,C.i,t,C.d,C.e,0,C.j),C.ba)],x),!0,!0,!0),t),t)}if(u.as!=null&&J.bA(u.w))return W.a00(A.aO(new A.B(H.k4,A.x(A.a([D.byn,C.z,D.ewW,C.M,D.etR,C.J,P.bcU(6,u.gajq(),t,D.ekq,V.Nw,"Tentar de novo")],y.p),C.i,t,C.d,C.F,0,C.j),t),t,t,t),!1)
if(J.bA(u.w))return D.dXP
x=J.al(u.w)
w=J.al(u.w)<u.y||u.as!=null?1:0
return new A.hF(new A.P(d,0,d,70),new A.pt(new A.nS(new B.cuL(u),x+w,!0,!0,!0,0,A.uk(),t),t),t)},
bnm(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=B.eta(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.ged()
u=B.e4O(l)
t=C.x.j(0.7)
s=A.r(16)
r=A.ai(C.f.j(0.12),1)
q=A.r(16)
p=A.r(12)
o=y.p
p=A.w(m,A.x(A.a([new A.cT(C.b1,C.v,C.h,new A.B(Ac.ys,A.d(x,m,1,m,m,m,D.eb6,m,m,m),m),m),C.aP,A.d(w,m,1,m,m,m,A.ae(m,m,C.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,C.V,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),C.i,m,C.ap,C.e,0,C.j),C.h,m,m,new A.u(m,m,m,p,m,D.c3O,C.l),m,48,m,m,m,m,m,48)
w=A.za(C.c4,m,m,2,C.y,m,m,!0,m,A.bE(A.a([A.bE(m,m,m,m,m,m,m,m,m,A_.c3,d.ged()),Ad.IU,A.bE(m,m,m,m,m,m,m,m,m,m,d.f)],y.m),m,m,m,m,m,m,m,m,D.e4_,m),C.ah,m,m,C.aM,C.bD)
l=A.a([B.e4O(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(C.c.gM(n))
return A.b5(m,!0,m,A.w(m,A.aG(!1,q,!0,new A.B(C.hv,A.G(A.a([p,C.U,A.a1(A.x(A.a([w,C.aa,A.d(C.c.a5(l," \xb7 "),m,1,C.y,m,m,A.ae(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,C.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),C.n,m,C.ap,C.e,0,C.j),1),C.N,U.jD],o),C.i,m,C.d,C.e,0,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.cuJ(this,d),m,m,m,m,m,m,m),C.h,m,R.tR,new A.u(t,m,r,s,m,m,C.l),m,m,m,C.bN,m,m,m,m),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,C.S,m)},
ajr(d,e){var x=null,w=e.j(0.14),v=A.r(999)
return A.w(x,A.d(d,x,x,x,x,x,A.ae(x,x,e,x,x,x,x,x,x,x,x,11,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(w,x,x,v,x,x,C.l),x,x,x,x,C.hx,x,x,x)},
brR(d){var x=null,w=this.c
w.toString
A.dL(C.x,x,new B.cuO(this,d),x,w,!0,!0,!0,C.pU,x,x,!1,!1,y.H)},
a3f(d,e){var x=null
return new A.B(C.fP,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.axB,x,x,x),C.aa,L.jL(e,x,x,A.ae(x,x,C.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),C.n,x,C.d,C.e,0,C.j),x)}}
B.apS.prototype={
J(){return new B.b19()}}
B.b19.prototype={
A(d){var x,w=this,v=null,u=G.dW(d)?64:v,t=G.dW(d)?A.fi(v,new B.d9F(d)):v
u=A.eY(v,C.L,v,v,v,v,D.a4o,t,u,v,A.d(w.a.c.b,v,1,C.y,v,v,Aj.ayt,v,v,v),64)
t=A.ae(v,v,C.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.d2(v,C.t,!1,v,!0,C.u,v,A.d4(),v,v,v,v,v,v,2,A.er(v,new A.cf(4,A.r(999),C.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,C.x,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,T.Pr,v,v,v,v,v,v,v,v,v,v,v,v,v),C.E,!0,v,v,!0,v,!1,v,C.aT,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new B.d9G(w),v,v,v,!1,v,v,!1,v,!0,v,C.ao,v,v,v,v,v,v,v,v,v,v,v,C.bu,!0,C.ah,v,C.b0,v,v,v,v)
x=w.d
if(x===$)x=w.d=B.b5I(w.a.c.a)
return A.bB(u,C.L,A.x(A.a([new A.B(D.b96,t,v),A.a1(A.rc(new B.d9H(w),x,y.l),1)],y.p),C.i,v,C.d,C.e,0,C.j),v,v,v)}}
B.ay1.prototype={
A(d){return new B.aJd(1/0,84,18,null)}}
B.ags.prototype={
A(d){return new A.cO("Pesquisas prontas "+this.c,A.efi(),new B.bXq(this),null)}}
B.aJd.prototype={
A(d){var x=null
return A.w(x,x,C.h,x,x,new A.u(C.D,x,x,A.r(this.e),x,x,C.l),x,this.d,x,x,x,x,x,this.c)}}
var z=a.updateTypes(["u3(S<c,@>)","C(mD)","a3<~>()","~()","bv(S<c,z9>)","~(mD)","h(A,fJ<K<u3>>)","C(u3)","LU()","c(T?)","FB(S<c,@>)"])
B.bS_.prototype={
$1(d){return d.length!==0},
$S:1}
B.dQ8.prototype={
b0p(d,e,f,g,h,i){var x=0,w=A.m(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.i(function(j,a0){if(j===1)return A.j(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a1(d).ar(0,e)
n=p+400
k=J
x=6
return A.b((s&&q?o.a8(g,i):o).bh(0,h,f).cP(p,n-1).aw(0,C.dh),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.du(a0,t)
C.c.v(l,m)
if(m.gD(m)<400){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.b0p(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1560}
B.dQ5.prototype={
$1(d){var x=J.Q(d),w=B.kh(x.h(d,"titulo")),v=B.kh(x.h(d,"assunto")).length===0?B.kh(x.h(d,"ramo")):B.kh(x.h(d,"assunto"))
return new B.u3(w,v,B.kh(x.h(d,"ramo")))},
$S:z+0}
B.dQ6.prototype={
$1(d){var x="destaque",w=J.Q(d),v=B.kh(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):B.kh(w.h(d,"tema")),u=B.kh(w.h(d,x)).length===0?B.kh(w.h(d,"processo")):B.kh(w.h(d,x))
return new B.u3(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+B.kh(w.h(d,"ramo_direito")))},
$S:z+0}
B.dQ7.prototype={
$1(d){var x=J.Q(d),w=A.n(x.h(d,"edicao")),v=B.kh(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new B.u3("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",B.kh(x.h(d,"ramo")))},
$S:z+0}
B.dP9.prototype={
$1(d){return this.a},
$S:23}
B.dPf.prototype={
$1(d){return!C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.dPg.prototype={
$1(d){return A.XE(new B.dPe(this.a,this.b),!1,0.82,null,0.96,0.25)},
$S:208}
B.dPe.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aO(A.w(s,s,C.h,s,s,new A.u(C.f.j(0.35),s,s,A.r(999),s,s,C.l),s,5,s,s,s,s,s,44),s,s,s),C.J,A.G(A.a([D.a4s,C.ag,D.bbO,A.bd(s,s,s,s,N.ev,s,s,new B.dPc(d),s,s,s,"Fechar",s)],r),C.i,s,C.d,C.e,0,s),C.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.L)(x),++u){t=x[u]
r.push(B.eud(t,new B.dPd(d,v,t)))}return A.by(!0,s,r,e,s,C.nJ,s,s,C.C,!1)},
$S:385}
B.dPc.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
B.dPd.prototype={
$0(){A.ag(this.a,!1).cj()
B.ec2(this.b,this.c)},
$S:0}
B.c8t.prototype={
$1(d){var x=this.a
if(x.c==null||J.bA(d))return
x.l(new B.c8s(x,d))},
$S:z+4}
B.c8s.prototype={
$0(){return this.a.d=B.eZn(this.b)},
$S:0}
B.c8q.prototype={
$1(d){return C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.c8r.prototype={
$0(){var x=this.a.a.d,w=this.b
return x!=null?x.$1(w):B.ec2(this.c,w)},
$S:0}
B.dVS.prototype={
$1(d){return A.XE(new B.dVR(this.a),!1,0.72,null,0.96,0.5)},
$S:208}
B.dVR.prototype={
$2(d,e){var x=null,w=y.p
return A.ck(!0,A.x(A.a([C.z,A.aO(A.w(x,x,C.h,x,x,new A.u(C.f.j(0.35),x,x,A.r(999),x,x,C.l),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b74,A.G(A.a([D.a4s,C.ag,D.baM,A.bd(x,x,x,x,D.a4w,x,x,new B.dVO(d),x,x,x,"Mais cole\xe7\xf5es",x),A.bd(x,x,x,x,N.ev,x,x,new B.dVP(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),A.a1(new B.a2f(e,new B.dVQ(d,this.a),x),1)],w),C.i,x,C.d,C.e,0,C.j),C.W,!1)},
$S:1561}
B.dVO.prototype={
$0(){return B.esr(this.a)},
$S:0}
B.dVP.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
B.dVQ.prototype={
$1(d){A.ag(this.a,!1).cj()
B.ec2(this.b,d)},
$S:z+5}
B.bWj.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.bWk.prototype={
$0(){return B.esr(this.a)},
$S:0}
B.cCt.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cv0.prototype={
$0(){var x=this.a,w=C.c.gd1(x.d.f)
if(Math.max(w.gnS()-w.giE(),0)<700)x.RA()},
$S:0}
B.cuI.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cuT.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
B.cuU.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
B.cuV.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
B.cuQ.prototype={
$0(){return this.a.Q=!0},
$S:0}
B.cuR.prototype={
$0(){var x=this.a,w=A.I(x.w,y._),v=w
w=this.b
J.ea(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
B.cuS.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
B.cuP.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
B.cuH.prototype={
$1(d){return new A.lD(new B.cuG(this.a),null)},
$S:81}
B.cuG.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aO(A.w(t,t,C.h,t,t,new A.u(C.f.j(0.35),t,t,A.r(999),t,t,C.l),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.baN],r),p=this.a
if(p.gaE7())q.push(A.dC(D.ele,t,t,t,new B.cuA(p,e),t,t))
q.push(A.bd(t,t,t,t,N.ev,t,t,new B.cuB(d),t,t,t,"Fechar",t))
q=A.G(q,C.i,t,C.d,C.e,0,t)
x=A.a([p.a3_("Todas",p.ax.length===0,new B.cuC(p,e))],r)
for(w=0;w<6;++w){v=D.cfw[w]
x.push(p.a3_(B.e4O(v),p.ax===v,new B.cuD(p,v,e)))}s=A.a([s,C.J,q,C.M,D.enl,C.Z,A.cG(C.aG,x,C.aW,t,8,8)],r)
if(J.bT(p.x)){q=A.a([p.a3_("Todos",p.ay.length===0,new B.cuE(p,e))],r)
for(x=J.af(p.x);x.t();){u=x.gC(x)
q.push(p.a3_(u,p.ay===u,new B.cuF(p,u,e)))}C.c.v(s,A.a([C.aK,D.eqk,C.Z,A.cG(C.aG,q,C.aW,t,8,8)],r))}return A.ck(!0,A.dp(A.x(s,C.n,t,C.d,C.e,0,C.j),t,C.E,t,C.nJ,t,t,!1,C.C),C.W,!0)},
$S:196}
B.cuA.prototype={
$0(){this.a.aHp()
this.b.$1(new B.cuz())},
$S:0}
B.cuz.prototype={
$0(){},
$S:0}
B.cuB.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
B.cuC.prototype={
$0(){var x=this.a
x.l(new B.cux(x))
this.b.$1(new B.cuy())
x.pn()},
$S:0}
B.cux.prototype={
$0(){return this.a.ax=""},
$S:0}
B.cuy.prototype={
$0(){},
$S:0}
B.cuD.prototype={
$0(){var x=this.a
x.l(new B.cuv(x,this.b))
this.c.$1(new B.cuw())
x.pn()},
$S:0}
B.cuv.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cuw.prototype={
$0(){},
$S:0}
B.cuE.prototype={
$0(){var x=this.a
x.l(new B.cut(x))
this.b.$1(new B.cuu())
x.pn()},
$S:0}
B.cut.prototype={
$0(){return this.a.ay=""},
$S:0}
B.cuu.prototype={
$0(){},
$S:0}
B.cuF.prototype={
$0(){var x=this.a
x.l(new B.cur(x,this.b))
this.c.$1(new B.cus())
x.pn()},
$S:0}
B.cur.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.cus.prototype={
$0(){},
$S:0}
B.cuX.prototype={
$0(){var x=this.a
x.gBZ().cn(0,C.bO)
x.pn()},
$S:0}
B.cuY.prototype={
$1(d){var x,w=this.a
w.l(new B.cuW())
x=w.r
if(x!=null)x.V(0)
w.r=A.cx(C.hV,w.gajq())},
$S:2}
B.cuW.prototype={
$0(){},
$S:0}
B.cuZ.prototype={
$1(d){return this.a.pn()},
$S:2}
B.cv_.prototype={
$0(){var x=this.a
return A3.An(x.d,x.f)},
$S:0}
B.cuK.prototype={
$1(d){return this.a.$0()},
$S:7}
B.cuL.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.al(w.w))return new A.B(C.yd,A.aO(w.as!=null?P.bcU(6,w.gbH_(),x,D.eh6,V.Nw,"Tentar carregar mais"):D.aQq,x,x,x),x)
return w.bnm(J.t(w.w,e))},
$S:28}
B.cuJ.prototype={
$0(){return this.a.brR(this.b)},
$S:0}
B.cuO.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ad(d,C.Y,y.w).w,p=A.aO(A.w(r,r,C.h,r,r,new A.u(C.f.j(0.35),r,r,A.r(999),r,r,C.l),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.ajr(n.a,K.fL),o.ajr(B.e4O(m),B.eta(m))],l)
x=n.as
if(x.length!==0)m.push(o.ajr(x,C.bb))
p=A.a([p,C.bx,A.cG(C.aG,m,C.aW,r,6,6),C.z,A.d(n.ged(),r,r,r,r,r,D.e7q,r,r,r)],l)
m=n.e
if(m.length!==0)C.c.v(p,A.a([C.ai,A.d(m,r,r,r,r,r,D.e7N,r,r,r)],l))
p.push(C.bx)
p.push(L.jL(n.f,r,r,A.ae(r,r,C.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,C.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.L)(m),++v){u=m[v]
t=C.c_.j(0.14)
s=new A.ao(999,999)
x.push(A.w(r,A.d(u,r,r,r,r,r,new A.v(!0,C.c_,r,r,r,r,11,C.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),C.h,r,r,new A.u(t,r,r,new A.aC(s,s,s,s),r,r,C.l),r,r,r,r,C.hx,r,r,r))}C.c.v(p,A.a([C.cS,D.eqQ,C.M,A.cG(C.aG,x,C.aW,r,6,6)],l))}p.push(C.cS)
m=n.w
if(m.length!==0)p.push(o.a3f("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a3f("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a3f("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a3f("Refer\xeancia",m))
p.push(C.z)
o=A.a([Z.di(Ae.Pq,r,Af.ayF,new B.cuM(n,d),r)],l)
if(n.z.length!==0)o.push(A.fw(Ag.F0,r,D.eiD,new B.cuN(n),r))
p.push(A.cG(C.aG,o,C.aW,r,10,10))
return A.ck(!0,new A.aa(r,q.a.b*0.86,A.by(!0,r,p,r,r,D.b8W,r,r,C.C,!1),r),C.W,!0)},
$S:59}
B.cuM.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.oi(new A.mY(u.ged()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dZ1)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cuN.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=A.jX(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.jj(u,C.ei,null),$async$$0)
case 4:case 3:return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.d9F.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.d9G.prototype={
$1(d){var x=this.a
return x.l(new B.d9E(x,d))},
$S:2}
B.d9E.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d9H.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===C.uq){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.w(s,s,C.h,s,s,new A.u(C.x,s,s,new A.aC(v,v,v,v),s,s,C.l),s,96,s,C.bi,s,s,s,s))}return A.by(!0,s,x,s,s,C.lp,s,s,C.C,!1)}if(e.c!=null)return A.aO(new A.B(H.k4,A.x(A.a([D.epn,C.a8,A.cF(C.cL,s,new B.d9B(this.a),s)],y.p),C.i,s,C.d,C.F,0,C.j),s),s,s,s)
x=this.a
u=x.e
x=C.b.p(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.c_(v,new B.d9C(x.toLowerCase()))
t=A.I(x,x.$ti.i("N.E"))
x=t.length
if(x===0)return D.aRC
return A.iX(!0,s,s,new B.d9D(t),x,s,s,s,D.b8N,s,s,C.C)},
$S:z+6}
B.d9B.prototype={
$0(){var x=this.a
return x.l(new B.d9A(x))},
$S:0}
B.d9A.prototype={
$0(){var x=this.a
return x.d=B.b5I(x.a.c.a)},
$S:0}
B.d9C.prototype={
$1(d){var x=this.a
return x.length===0||C.b.k(d.a.toLowerCase(),x)||C.b.k(d.b.toLowerCase(),x)||C.b.k(d.c.toLowerCase(),x)},
$S:z+7}
B.d9D.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.r(18),u=A.r(18),t=A.ai(C.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.ea,x,x,x)],s),q=w.c
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,x,x,x,x,x,D.e9P,x,x,x)],s))
r.push(C.M)
r.push(A.d(w.b,x,3,C.y,x,x,A.ae(x,x,C.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,C.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aG(!1,v,!0,A.w(x,A.x(r,C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.u(C.x,x,t,u,x,x,C.l),x,x,x,C.bi,C.e5,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.d9z(d,w),x,x,x,x,x,x,x)},
$S:267}
B.d9z.prototype={
$0(){var x=null
return A.dL(C.x,x,new B.d9y(this.b),x,this.a,!0,!0,!0,C.pU,x,x,!1,!1,y.H)},
$S:0}
B.d9y.prototype={
$1(d){var x=null,w=this.a
return new A.aa(x,A.ad(d,C.Y,y.w).w.a.b*0.82,A.by(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.axB,x,x,x),C.M,A.d(w.a,x,x,x,x,x,C.kj,x,x,x),C.J,L.jL(w.b,x,x,A.ae(x,x,C.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,C.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b90,x,x,C.C,!1),x)},
$S:170}
B.bXq.prototype={
$0(){A.cw("jurisprudencia_profunda")
return A2.eSo(this.a.c)},
$S:z+8};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(B,"f9c","kh",9)
x(B,"f9b","eQY",10)
var v
w(v=B.alX.prototype,"gajq","pn",2)
w(v,"gbH_","RA",2)
w(v,"gbF1","aHp",3)
w(v,"gbed","bee",3)})();(function inheritance(){var x=a.inheritMany
x(A.T,[B.FB,B.u3,B.mD])
x(A.bD,[B.bS_,B.dQ8,B.dQ5,B.dQ6,B.dQ7,B.dP9,B.dPf,B.dPg,B.c8t,B.c8q,B.dVS,B.dVQ,B.cuH,B.cuY,B.cuZ,B.cuK,B.cuO,B.d9G,B.d9C,B.d9y])
x(A.cn,[B.dPe,B.dVR,B.cuG,B.cuL,B.d9H,B.d9D])
x(A.c3,[B.dPc,B.dPd,B.c8s,B.c8r,B.dVO,B.dVP,B.bWj,B.bWk,B.cCt,B.cv0,B.cuI,B.cuT,B.cuU,B.cuV,B.cuQ,B.cuR,B.cuS,B.cuP,B.cuA,B.cuz,B.cuB,B.cuC,B.cux,B.cuy,B.cuD,B.cuv,B.cuw,B.cuE,B.cut,B.cuu,B.cuF,B.cur,B.cus,B.cuX,B.cuW,B.cv_,B.cuJ,B.cuM,B.cuN,B.d9F,B.d9E,B.d9B,B.d9A,B.d9z,B.bXq])
x(A.R,[B.a2f,B.alW,B.apS])
x(A.Z,[B.aOk,B.alX,B.b19])
x(A.U,[B.Sg,B.aVA,B.b1S,B.ay1,B.ags,B.aJd])})()
A.bm(b.typeUniverse,JSON.parse('{"a2f":{"R":[],"h":[]},"alW":{"R":[],"h":[]},"apS":{"R":[],"h":[]},"aOk":{"Z":["a2f"]},"Sg":{"U":[],"h":[]},"aVA":{"U":[],"h":[]},"b1S":{"U":[],"h":[]},"alX":{"Z":["alW"]},"b19":{"Z":["apS"]},"ay1":{"U":[],"h":[]},"ags":{"U":[],"h":[]},"aJd":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{O:x("o<F>"),m:x("o<fS>"),t:x("o<S<c,@>>"),s:x("o<c>"),X:x("o<FB>"),p:x("o<h>"),k:x("o<mD>"),b:x("o<u3>"),D:x("K<S<c,@>>"),a:x("K<c>"),l:x("K<u3>"),j:x("K<@>"),P:x("S<c,@>"),w:x("de"),c:x("bv"),h:x("+itens,total(K<FB>,p)"),N:x("c"),_:x("FB"),d:x("X<mD>"),R:x("u3"),q:x("fE"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aQq=new Ab.WQ(44,C.an,null)
D.elR=new A.H("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dmX=new A.B(H.k4,D.elR,null)
D.aRC=new A.cS(C.v,null,null,D.dmX,null)
D.b74=new A.P(16,10,8,0)
D.b8N=new A.P(24,0,24,60)
D.b8W=new A.P(24,18,24,40)
D.b90=new A.P(24,24,24,40)
D.b96=new A.P(24,8,24,14)
D.ekp=new A.H("S\xfamulas",null,M.fE,null,null,null,null,null,null,null,null)
D.eqB=new A.H("Vinculantes, STF, STJ, TST, TSE e STM",null,Q.f7,null,null,null,C.y,null,1,null,null)
D.czT=x([D.ekp,D.eqB],y.p)
D.b08=new A.eg(C.C,C.d,C.e,C.n,null,C.j,null,0,D.czT,null)
D.baM=new A.aR(1,C.O,D.b08,null)
D.en0=new A.H("Filtros",null,M.fE,null,null,null,null,null,null,null,null)
D.baN=new A.aR(1,C.O,D.en0,null)
D.ew2=new A.H("Mais cole\xe7\xf5es",null,M.fE,null,null,null,null,null,null,null,null)
D.bbO=new A.aR(1,C.O,D.ew2,null)
D.a4o=new A.ia(24,null,null,null,null,C.f,null,null,null)
D.a4s=new A.a9(C.cn,24,C.an,null,null,null)
D.a4w=new A.a9(C.Ev,null,C.f,null,null,null)
D.byn=new A.a9(C.mp,40,C.a6,null,null,null)
D.cbH=x([C.nm,C.an],y.O)
D.c3O=new A.b1(C.a2,C.aE,C.P,D.cbH,null,null)
D.cfw=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.frt=new B.mD("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica","STF \xb7 VINCULANTE",C.eu,"STF",E.agH,"S\xfamulas Vinculantes","SV","cf88",64,null,C.o)
D.frE=new B.mD("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional","STF",C.eg,"STF",E.mI,"S\xfamulas do STF","STF","cf88",736,null,C.an)
D.fry=new B.mD("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional","STJ",C.cb,"STJ",E.mI,"S\xfamulas do STJ","STJ","cpc",676,null,C.bh)
D.frA=new B.mD("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho","TST",C.ik,"TST",E.mI,"S\xfamulas do TST","TST","clt",463,null,C.fb)
D.fru=new B.mD("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral","TSE",C.nR,"TSE",E.mI,"S\xfamulas do TSE","TSE","ce",73,null,C.jX)
D.frC=new B.mD("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar","STM",C.P4,"STM",E.mI,"S\xfamulas do STM","STM","cpm",18,null,C.xG)
D.frx=new B.mD("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal","STF \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.an)
D.frD=new B.mD("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a","STJ \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.an)
D.frv=new B.mD("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ","STJ \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.an)
D.frB=new B.mD("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF","STF \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.an)
D.frz=new B.mD("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito","STJ \xb7 TESES",O.OW,null,C.t,"","","default",0,null,C.an)
D.frw=new B.mD("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito","STF \xb7 TESES",O.OW,null,C.t,"","","default",0,null,C.an)
D.R1=x([D.frt,D.frE,D.fry,D.frA,D.fru,D.frC,D.frx,D.frD,D.frv,D.frB,D.frz,D.frw],y.k)
D.aPN=new B.ay1(null)
D.dns=new A.B(C.bN,D.aPN,null)
D.ewC=new A.H("Nenhuma s\xfamula encontrada com esses filtros.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dnK=new A.B(H.k4,D.ewC,null)
D.aRy=new A.cS(C.v,null,null,D.dnK,null)
D.dXP=new W.afD(D.aRy,!1,null)
D.ehZ=new A.H("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dZ1=new A.ey(D.ehZ,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.e_y=new B.ags("STF",null)
D.e_z=new B.ags("STJ",null)
D.e4_=new A.v(!0,C.a6,null,null,null,null,12.5,C.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7q=new A.v(!0,C.f,null,null,null,null,24,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7N=new A.v(!0,C.an,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9P=new A.v(!0,C.an,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axB=new A.v(!0,K.fL,null,null,null,null,11,C.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb6=new A.v(!0,C.f,null,null,null,null,16,C.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh6=new A.H("Tentar carregar mais",null,C.bu,null,null,null,null,null,null,null,null)
D.eiD=new A.H("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ekq=new A.H("Tentar de novo",null,C.bu,null,null,null,null,null,null,null,null)
D.ele=new A.H("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.enl=new A.H("Situa\xe7\xe3o",null,F.ea,null,null,null,null,null,null,null,null)
D.epn=new A.H("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,C.bu,C.I,null,null,null,null,null,null,null)
D.eq2=new A.H("S\xfamulas",null,C.iC,null,null,null,C.y,null,1,null,null)
D.eqk=new A.H("Ramo do Direito",null,F.ea,null,null,null,null,null,null,null,null)
D.eqQ=new A.H("Artigos relacionados",null,F.ea,null,null,null,null,null,null,null,null)
D.etA=new A.H("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.etR=new A.H("Confira a conex\xe3o e tente de novo.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.ewW=new A.H("N\xe3o consegui carregar as s\xfamulas agora.",null,C.Vg,C.I,null,null,null,null,null,null,null)
D.fnb=new A.z("voltar-topo-sumulas",A.D("z<c>"))
D.fra=new B.a2f(null,null,null)})();(function staticFields(){$.euP=A.J(y.N,y.a)
$.euQ=A.J(y.N,A.D("aF"))
$.esX=A.J(y.N,y.l)
$.esY=A.J(y.N,A.D("aF"))})()};
(a=>{a["sBn4gclOpgDvkb+CICPiRDPIq6U="]=a.current})($__dart_deferred_initializers__);