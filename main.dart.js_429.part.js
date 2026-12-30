((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,G,Y,Z,A_,M,A0,N,A1,A2,O,Q,F,B={
kg(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
e2m(d){var x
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
eql(d){var x
switch(d){case"vigente":x=A0.bF
break
case"cancelada":x=C.cY
break
case"alterada":x=C.bg
break
case"superada":x=A1.jo
break
case"parcialmente_cancelada":x=C.bZ
break
case"pendente_publicacao":x=C.cq
break
default:x=C.a4
break}return x},
eNP(d){return B.eNO(d)},
eNO(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.R(d),l=m.h(d,"artigos_relacionados"),k=B.kg(m.h(d,"tribunal")),j=B.kg(m.h(d,"tipo")).length===0?"sumula":B.kg(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?C.k.aa(i):A.b8(B.kg(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?C.k.aa(x):A.b8(B.kg(x),null)
w=B.kg(m.h(d,"titulo"))
v=B.kg(m.h(d,"enunciado"))
u=B.kg(m.h(d,n)).length===0?"vigente":B.kg(m.h(d,n))
t=B.kg(m.h(d,"observacao"))
s=B.kg(m.h(d,"data_publicacao"))
r=B.kg(m.h(d,"referencia"))
q=B.kg(m.h(d,"fonte_url"))
p=B.kg(m.h(d,"orgao"))
m=B.kg(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bI(l,B.f5N(),y.N).bI(0,new B.bRx())
o=A.I(o,o.$ti.i("L.E"))}else o=C.t
return new B.Fv(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
eW8(d){var x,w,v,u,t,s,r=A.a([],y.k)
for(x=0;x<12;++x){w=D.QY[x]
v=w.a
if(C.b.R(v,"SUMULAS")&&w.f!=null){u=w.f
u.toString
t=w.r
s=S.ewp(d,t,u)
if(s!=null)r.push(new B.mw(v,w.b,w.c,w.d,w.e,u,t,w.w,w.x,w.y,s.b,s.a,w.as))
else r.push(w)}else r.push(w)}return r},
eac(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ab("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ab("tipo",C.c.gN(w))
else if(v>1)x=x.i0("tipo",w)
if(h.length!==0)x=x.ab("situacao",h)
if(g.length!==0)x=x.ab("ramo",g)
u=C.b.p(e)
if(u.length!==0){t=A.b8(u,null)
if(t!=null){v=A.n(t)
x=x.jq("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a5(u,"%"," ")
v=A.a5(v,","," ")
v=A.a5(v,"("," ")
v=A.a5(v,")"," ")
s=C.b.p(A.a5(v,"*"," "))
if(s.length!==0)x=x.jq("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
aud(d,e,f,g,h,i,j){var x=0,w=A.m(y.h),v,u,t,s,r,q,p
var $async$aud=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:r=$.b4().b
r===$&&A.e()
u=B.eac(r.a1("sumulas").aB(0,"id"),d,e,g,h,i,j).l_(0,C.kC).aH(0,C.ds)
x=3
return A.b(u,$async$aud)
case 3:t=l
r=B.eac(r.a1("sumulas").aB(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).bi(0,"tribunal",!0).bi(0,"tipo",!0).uI(0,"numero",!0,!1).uI(0,"numero_proposta",!0,!1).cO(f,f+50-1).aH(0,C.ds)
q=J
p=y.j
x=4
return A.b(r,$async$aud)
case 4:r=q.dE(p.a(l),y.P)
u=A.M(r).i("ab<b7.E,Fv>")
s=A.I(new A.ab(r,B.f5M(),u),u.i("au.E"))
v=new A.aXl(s,A.ed(J.eCx(t)))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aud,w)},
dS0(d){var x=0,w=A.m(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dS0=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:k=$.b4().b
k===$&&A.e()
u=A.ar(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=B.eac(k.a1("sumulas").aB(0,"ramo"),"",d,"","","","").cO(r,q-1).aH(0,C.ds)
j=J
i=t
x=6
return A.b(p,$async$dS0)
case 6:o=j.dE(i.a(f),s)
for(p=A.M(o),n=new A.ba(o,o.gD(o),p.i("ba<b7.E>")),p=p.i("b7.E");n.t();){m=n.d
m=J.v(m==null?p.a(m):m,"ramo")
l=m==null?null:C.b.p(J.a_(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.I(u,u.$ti.c)
C.c.el(k)
v=k
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dS0,w)},
a4B(d){var x=0,w=A.m(y.l),v,u,t
var $async$a4B=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=$.b4().b
u===$&&A.e()
u=new B.dOa(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",C.b.cT(d,"STF")?"STF":"STJ"),$async$a4B)
case 11:u=t.bI(f,new B.dO7(),y.R)
u=A.I(u,u.$ti.i("au.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(C.b.cT(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a4B)
case 12:u=t.bI(f,new B.dO8(),y.R)
u=A.I(u,u.$ti.i("au.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",C.b.cT(d,"STF")?"STF":"STJ"),$async$a4B)
case 13:u=t.bI(f,new B.dO9(),y.R)
u=A.I(u,u.$ti.i("au.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a4B,w)},
e9B(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dYx
break A}if("PRONTAS_STJ"===w){x=D.dYy
break A}if("TESES_STF"===w){x=C.Ui
break A}if("TESES_STJ"===w){x=C.Uj
break A}x=C.b.R(w,"SUMULAS")
if(x){x=new B.b1n(e,"",null)
break A}x=new B.apA(e,"",null)
break A}x=A.bm(new B.dNi(x),null,y.z)
A.af(d,!1).al(x)},
epF(d){var x=null,w=y.d,v=A.I(new A.W(D.QY,new B.dNo(),w),w.i("L.E"))
A.dL(C.y,x,new B.dNp(v,d),x,d,!0,!0,!0,C.HO,x,x,!1,!1,y.H)},
erl(d,e){var x,w,v=null,u=C.y.j(0.7),t=A.q(16),s=A.ah(C.f.j(0.12),1),r=A.q(16),q=A.am(d.e,d.as,v,v,v,26),p=A.d(d.b,v,1,C.x,v,v,F.e9,v,v,v),o=d.z
if(o>0){x=d.Q
w=d.c
o=""+o+" s\xfamulas \xb7 "
o=x==null?o+w:o+A.n(x)+" com \xe1udio \xb7 "+w}else o=d.c
x=y.p
return A.u(v,A.aG(!1,r,!0,new A.B(C.hx,A.F(A.a([new A.aa(48,48,q,v),C.V,A.a1(A.w(A.a([p,C.cu,A.d(o,v,2,C.x,v,v,Q.fa,v,v,v)],x),C.n,v,C.aq,C.e,0,C.j),1),C.N,U.jE],x),C.i,v,C.d,C.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,e,v,v,v,v,v,v,v),C.h,v,R.tV,new A.r(u,v,s,t,v,v,C.l),v,v,v,C.bM,v,v,v,v)},
f0h(d){var x=null
return A.dL(C.y,x,new B.dTG(d),x,d,!0,!0,!0,C.HO,x,x,!1,!1,y.H)},
eOP(){return new B.Sf(null)},
Fv:function Fv(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bRx:function bRx(){},
tU:function tU(d,e,f){this.a=d
this.b=e
this.c=f},
mw:function mw(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dOa:function dOa(d){this.a=d},
dO7:function dO7(){},
dO8:function dO8(){},
dO9:function dO9(){},
dNi:function dNi(d){this.a=d},
dNo:function dNo(){},
dNp:function dNp(d,e){this.a=d
this.b=e},
dNn:function dNn(d,e){this.a=d
this.b=e},
dNl:function dNl(d){this.a=d},
dNm:function dNm(d,e,f){this.a=d
this.b=e
this.c=f},
a27:function a27(d,e,f){this.c=d
this.d=e
this.a=f},
aNU:function aNU(d){this.d=d
this.c=this.a=null},
c7J:function c7J(d){this.a=d},
c7I:function c7I(d,e){this.a=d
this.b=e},
c7G:function c7G(){},
c7H:function c7H(d,e,f){this.a=d
this.b=e
this.c=f},
dTG:function dTG(d){this.a=d},
dTF:function dTF(d){this.a=d},
dTC:function dTC(d){this.a=d},
dTD:function dTD(d){this.a=d},
dTE:function dTE(d,e){this.a=d
this.b=e},
Sf:function Sf(d){this.a=d},
bVI:function bVI(d){this.a=d},
bVJ:function bVJ(d){this.a=d},
aV8:function aV8(d,e){this.c=d
this.a=e},
cB5:function cB5(d){this.a=d},
b1n:function b1n(d,e,f){this.c=d
this.d=e
this.a=f},
alF:function alF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alG:function alG(d,e,f,g){var _=this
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
ctO:function ctO(d){this.a=d},
ctv:function ctv(d,e){this.a=d
this.b=e},
ctG:function ctG(d){this.a=d},
ctH:function ctH(d,e){this.a=d
this.b=e},
ctI:function ctI(d,e){this.a=d
this.b=e},
ctD:function ctD(d){this.a=d},
ctE:function ctE(d,e){this.a=d
this.b=e},
ctF:function ctF(d,e){this.a=d
this.b=e},
ctC:function ctC(d){this.a=d},
ctu:function ctu(d){this.a=d},
ctt:function ctt(d){this.a=d},
ctn:function ctn(d,e){this.a=d
this.b=e},
ctm:function ctm(){},
cto:function cto(d){this.a=d},
ctp:function ctp(d,e){this.a=d
this.b=e},
ctk:function ctk(d){this.a=d},
ctl:function ctl(){},
ctq:function ctq(d,e,f){this.a=d
this.b=e
this.c=f},
cti:function cti(d,e){this.a=d
this.b=e},
ctj:function ctj(){},
ctr:function ctr(d,e){this.a=d
this.b=e},
ctg:function ctg(d){this.a=d},
cth:function cth(){},
cts:function cts(d,e,f){this.a=d
this.b=e
this.c=f},
cte:function cte(d,e){this.a=d
this.b=e},
ctf:function ctf(){},
ctK:function ctK(d){this.a=d},
ctL:function ctL(d){this.a=d},
ctJ:function ctJ(){},
ctM:function ctM(d){this.a=d},
ctN:function ctN(d){this.a=d},
ctx:function ctx(d){this.a=d},
cty:function cty(d){this.a=d},
ctw:function ctw(d,e){this.a=d
this.b=e},
ctB:function ctB(d,e){this.a=d
this.b=e},
ctz:function ctz(d,e){this.a=d
this.b=e},
ctA:function ctA(d){this.a=d},
apA:function apA(d,e,f){this.c=d
this.d=e
this.a=f},
b0F:function b0F(){var _=this
_.e=_.d=$
_.c=_.a=null},
d82:function d82(d){this.a=d},
d83:function d83(d){this.a=d},
d81:function d81(d,e){this.a=d
this.b=e},
d84:function d84(d){this.a=d},
d7Z:function d7Z(d){this.a=d},
d7Y:function d7Y(d){this.a=d},
d8_:function d8_(d){this.a=d},
d80:function d80(d){this.a=d},
d7X:function d7X(d,e){this.a=d
this.b=e},
d7W:function d7W(d){this.a=d},
axA:function axA(d){this.a=d},
agf:function agf(d,e){this.c=d
this.a=e},
bWP:function bWP(d){this.a=d},
aIO:function aIO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,R,S,E,T,U,A3,A4,H,A5,I,A6,A7,A8,K,A9,Aa,P,V,W,Ab,Ac,Ad,Ae,Af,Ag,Ah,X,Ai,Aj
J=c[1]
A=c[0]
C=c[2]
L=c[288]
G=c[302]
Y=c[661]
Z=c[312]
A_=c[433]
M=c[441]
A0=c[345]
N=c[438]
A1=c[346]
A2=c[9]
O=c[834]
Q=c[578]
F=c[490]
B=a.updateHolder(c[8],B)
D=c[829]
R=c[341]
S=c[111]
E=c[841]
T=c[832]
U=c[701]
A3=c[246]
A4=c[110]
H=c[282]
A5=c[237]
I=c[544]
A6=c[218]
A7=c[831]
A8=c[833]
K=c[413]
A9=c[304]
Aa=c[432]
P=c[148]
V=c[835]
W=c[172]
Ab=c[198]
Ac=c[836]
Ad=c[837]
Ae=c[839]
Af=c[840]
Ag=c[808]
Ah=c[149]
X=c[830]
Ai=c[550]
Aj=c[838]
B.Fv.prototype={
gec(){var x,w=this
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
B.tU.prototype={
gaq(){return this.a}}
B.mw.prototype={}
B.a27.prototype={
J(){return new B.aNU(D.QY)}}
B.aNU.prototype={
a2(){this.a7()
S.dWF().b8(new B.c7J(this),y.c)},
A(d){var x,w,v,u=null,t=A.ae(d,C.Y,y.w).w.a.a>=1024?56:16,s=this.a.c,r=A.a([],y.p)
for(x=C.c.gU(this.d),w=new A.jx(x,new B.c7G());w.t();){v=x.gC(0)
r.push(B.erl(v,new B.c7H(this,v,d)))}return A.bv(!0,u,r,s,u,new A.P(t,12,t,32),u,u,C.C,!1)}}
B.Sf.prototype={
A(d){var x=null,w=G.dK(d)?64:x,v=G.dK(d)?A.f6(x,new B.bVI(d)):x
return A.bC(A.eT(A.a([A.bd(x,x,x,x,D.a4p,x,x,new B.bVJ(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),C.M,x,x,x,x,D.a4h,v,w,x,D.enY,64),C.M,D.fpi,x,x,x)}}
B.aV8.prototype={
A(d){var x,w,v,u,t,s,r,q,p=null,o=A.ae(d,C.Y,y.w).w,n=A.Dd(d),m=this.c
o=A.cN(0,new Ah.a7r(m.y,o.a.a>=1024,p),p,0,0,0)
x=m.as
w=y.O
v=A.cN(0,new A.c9(new A.r(p,p,p,p,p,new A.aY(C.a2,C.aE,C.O,A.a([A.aH(x,C.D,0.62).j(0.94),A.aH(x,C.D,0.42).j(0.74),x.j(0.3)],w),p,p),C.l),C.aw,p,p),p,0,0,0)
w=A.b9(0,new A.c9(new A.r(p,p,p,p,p,new A.aY(C.aQ,C.aY,C.O,A.a([x.j(0),x.j(0.88)],w),p,p),C.l),C.aw,p,p),120,p,0,0,p,p)
x=y.p
u=A.F(A.a([new A.dV(new B.cB5(d),"Voltar",p)],x),C.i,p,C.d,C.e,0,p)
t=A.d(m.x.toUpperCase(),p,p,p,p,p,X.axu,p,p,p)
s=A.d(m.w.toUpperCase(),p,p,p,p,p,A.ad(p,p,C.f.j(0.9),p,p,p,p,p,p,p,p,14,p,p,C.T,p,1.25,!0,p,0.6,p,p,p,p,p,p),p,p,p)
r=m.Q
q=m.c
m=""+m.z
m=r==null?m+" s\xfamulas \xb7 "+q:m+" s\xfamulas \xb7 "+A.n(r)+" com \xe1udio \xb7 "+q
return A.u(p,new A.aK(C.Q,p,C.X,C.u,A.a([o,v,w,A.cp(!1,new A.B(X.a1x,A.w(A.a([u,C.bJ,new A.aa(260,p,A.w(A.a([t,C.ai,s,C.ai,A.d(m,p,2,C.x,p,p,A.ad(p,p,C.f.j(0.8),p,p,p,p,p,p,p,p,11,p,p,p,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p)],x),C.n,p,C.d,C.e,0,C.j),p)],x),C.n,p,C.d,C.e,0,C.j),p),C.W,!0)],x),p),C.a1,p,p,Ai.xd,p,n,p,p,p,p,p,p)}}
B.b1n.prototype={
A(d){var x=null,w=this.c
return A.bC(x,C.M,new B.alF(w,this.d,new B.aV8(w,x),x),x,x,x)}}
B.alF.prototype={
J(){var x=null
return new B.alG(A.iA(0,!0,x,x),A.jF(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
B.alG.prototype={
gBV(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cq(new A.ej(x,C.dF,C.cv),$.aB())}return w},
gaDE(){return C.b.p(this.gBV().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.ai(0,new B.ctO(x))
x.pq()
x.a08()},
m(){var x=this,w=x.r
if(w!=null)w.V(0)
x.d.m()
w=x.gBV()
w.a4$=$.aB()
w.Y$=0
x.f.m()
x.a_()},
a08(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q
var $async$a08=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(B.dS0(t.a.c),$async$a08)
case 6:s=e
if(t.c!=null)t.l(new B.ctv(t,s))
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
return A.l($async$a08,w)},
pq(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$pq=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new B.ctG(s))
u=4
p=s.a.c
o=s.gBV().a.a
n=s.ax
x=7
return A.b(B.aud(o,p,0,s.ay,n,"",""),$async$pq)
case 7:r=e
if(s.c==null||!J.D(l,s.at)){x=1
break}s.l(new B.ctH(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a2(k)
if(s.c==null||!J.D(l,s.at)){x=1
break}s.l(new B.ctI(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pq,w)},
Rx(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Rx=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new B.ctD(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBV().a.a
l=s.ax
x=7
return A.b(B.aud(m,o,n,s.ay,l,"",""),$async$Rx)
case 7:q=e
if(s.c==null||!J.D(r,s.at)){x=1
break}s.l(new B.ctE(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a2(j)
if(s.c==null||!J.D(r,s.at)){x=1
break}s.l(new B.ctF(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Rx,w)},
aGR(){var x=this
x.gBV().cl(0,C.bO)
x.l(new B.ctC(x))
x.pq()},
bdC(){var x=null,w=this.c
w.toString
A.dL(C.y,x,new B.ctu(this),x,w,!0,!0,!0,C.HO,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ae(d,C.Y,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new H.dh(u.a.e,t))
x=u.gBV()
w=A.ad(t,t,C.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.bd(t,t,t,t,A7.ES,t,t,new B.ctK(u),t,t,t,"Limpar busca",t)
v=A.a1(A.d3(t,C.t,!1,t,!0,C.u,t,A.d5(),x,t,t,t,t,t,2,A.em(t,new A.cc(4,A.q(999),C.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,C.y,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.Pl,t,t,t,t,t,t,v,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,u.f,C.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.ctL(u),t,new B.ctM(u),t,!1,t,t,!1,t,!0,t,C.an,t,t,t,t,t,t,t,t,t,t,t,C.bu,!0,C.ah,t,C.b1,t,C.kj,t,t),1)
x=q?C.ao.j(0.28):C.y
w=A.ah(q?C.ao:C.a0,1)
n.push(new H.dh(new A.B(new A.P(r,14,r,10),A.F(A.a([v,C.N,A.b5(t,!0,t,A.aG(!1,t,!0,A.u(t,A.am(A8.OJ,q?K.fP:C.f,t,t,t,22),C.h,t,t,new A.r(x,t,w,t,t,t,C.af),t,48,t,t,t,t,t,48),C.bb,!0,t,t,t,t,t,t,t,t,t,t,t,u.gbdB(),t,t,t,t,t,t,t),!1,t,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,C.S,t)],o),C.i,t,C.d,C.e,0,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.a1(A.d(x,t,t,t,t,t,Y.J6,t,t,t),1)],o)
if(u.gaDE())x.push(A.dr(D.erx,t,t,t,u.gbE8(),t,t))
n.push(new H.dh(new A.B(new A.P(r,4,r,8),A.F(x,C.i,t,C.d,C.e,0,t),t),t))
n.push(u.bpM(r))
n=A4.e4Q(u.gakS(),t,H.oe(t,p,C.fH,t,n))
x=u.a.c.as
return new A.aK(C.Q,t,C.X,C.u,A.a([n,A5.HW("sumulas-vade",x,320,new B.ctN(u),t,s,p),A6.a79(D.flg,x,24,p)],o),t)},
a2R(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(Aa.iQ,A9.km(C.y,x,w,x,A.ad(x,x,e?O.ZL:C.f,x,x,x,x,x,x,x,x,13,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),new B.ctx(f),x,e,K.fP,new A.bi(A.q(999),C.A),!1,C.bo),x)},
bpM(d){var x,w,v,u=this,t=null
if(u.z){x=y.p
w=A.a([],x)
for(v=0;v<5;++v)w.push(D.dlE)
return new A.iL(new A.P(d,0,d,0),new A.ru(A.aIT(A.a([P.ehA(!0,C.y,t,A.w(w,C.i,t,C.d,C.e,0,C.j),C.ba)],x),!0,!0,!0),t),t)}if(u.as!=null&&J.bE(u.w))return W.a_T(A.aR(new A.B(I.jx,A.w(A.a([D.by7,C.z,D.euV,C.L,D.erP,C.J,P.bcy(6,u.gakS(),t,D.eij,V.No,"Tentar de novo")],y.p),C.i,t,C.d,C.F,0,C.j),t),t,t,t),!1)
if(J.bE(u.w))return D.dVM
x=J.aq(u.w)
w=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.iL(new A.P(d,0,d,70),new A.ru(new A.pl(new B.cty(u),x+w,!0,!0,!0,0,A.xG(),t),t),t)},
bmE(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=B.eql(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gec()
u=B.e2m(l)
t=C.y.j(0.7)
s=A.q(16)
r=A.ah(C.f.j(0.12),1)
q=A.q(16)
p=A.q(12)
o=y.p
p=A.u(m,A.w(A.a([new A.cJ(C.aU,C.v,C.h,new A.B(Ac.yt,A.d(x,m,1,m,m,m,D.e90,m,m,m),m),m),C.aN,A.d(w,m,1,m,m,m,A.ad(m,m,C.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,C.T,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),C.i,m,C.aq,C.e,0,C.j),C.h,m,m,new A.r(m,m,m,p,m,D.c3x,C.l),m,48,m,m,m,m,m,48)
w=A.yZ(C.c6,m,m,2,C.x,m,m,!0,m,A.bB(A.a([A.bB(m,m,m,m,m,m,m,m,m,A_.bY,d.gec()),Ad.IL,A.bB(m,m,m,m,m,m,m,m,m,m,d.f)],y.m),m,m,m,m,m,m,m,m,D.e1Z,m),C.ah,m,m,C.aM,C.bE)
l=A.a([B.e2m(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(C.c.gN(n))
return A.b5(m,!0,m,A.u(m,A.aG(!1,q,!0,new A.B(C.hx,A.F(A.a([p,C.V,A.a1(A.w(A.a([w,C.aa,A.d(C.c.a5(l," \xb7 "),m,1,C.x,m,m,A.ad(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,C.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),C.n,m,C.aq,C.e,0,C.j),1),C.N,U.jE],o),C.i,m,C.d,C.e,0,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.ctw(this,d),m,m,m,m,m,m,m),C.h,m,R.tV,new A.r(t,m,r,s,m,m,C.l),m,m,m,C.bM,m,m,m,m),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,C.S,m)},
aj3(d,e){var x=null,w=e.j(0.14),v=A.q(999)
return A.u(x,A.d(d,x,x,x,x,x,A.ad(x,x,e,x,x,x,x,x,x,x,x,11,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.r(w,x,x,v,x,x,C.l),x,x,x,x,C.hc,x,x,x)},
br7(d){var x=null,w=this.c
w.toString
A.dL(C.y,x,new B.ctB(this,d),x,w,!0,!0,!0,C.pW,x,x,!1,!1,y.H)},
a36(d,e){var x=null
return new A.B(C.fS,A.w(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.axm,x,x,x),C.aa,L.jv(e,x,x,A.ad(x,x,C.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),C.n,x,C.d,C.e,0,C.j),x)}}
B.apA.prototype={
J(){return new B.b0F()}}
B.b0F.prototype={
A(d){var x,w=this,v=null,u=G.dK(d)?64:v,t=G.dK(d)?A.f6(v,new B.d82(d)):v
u=A.eT(v,C.M,v,v,v,v,D.a4h,t,u,v,A.d(w.a.c.b,v,1,C.x,v,v,Aj.aya,v,v,v),64)
t=A.ad(v,v,C.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.d3(v,C.t,!1,v,!0,C.u,v,A.d5(),v,v,v,v,v,v,2,A.em(v,new A.cc(4,A.q(999),C.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,C.y,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,T.Pl,v,v,v,v,v,v,v,v,v,v,v,v,v),C.E,!0,v,v,!0,v,!1,v,C.aT,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new B.d83(w),v,v,v,!1,v,v,!1,v,!0,v,C.an,v,v,v,v,v,v,v,v,v,v,v,C.bu,!0,C.ah,v,C.b1,v,v,v,v)
x=w.d
if(x===$)x=w.d=B.a4B(w.a.c.a)
return A.bC(u,C.M,A.w(A.a([new A.B(D.b8Q,t,v),A.a1(A.uH(new B.d84(w),x,y.l),1)],y.p),C.i,v,C.d,C.e,0,C.j),v,v,v)}}
B.axA.prototype={
A(d){return new B.aIO(1/0,84,18,null)}}
B.agf.prototype={
A(d){return new A.cS("Pesquisas prontas "+this.c,A.ecO(),new B.bWP(this),null)}}
B.aIO.prototype={
A(d){var x=null
return A.u(x,x,C.h,x,x,new A.r(C.D,x,x,A.q(this.e),x,x,C.l),x,this.d,x,x,x,x,x,this.c)}}
var z=a.updateTypes(["tU(U<c,@>)","C(mw)","a9<~>()","~()","bH(U<c,yY>)","~(mw)","h(A,h8<N<tU>>)","C(tU)","LR()","c(T?)","Fv(U<c,@>)"])
B.bRx.prototype={
$1(d){return d.length!==0},
$S:1}
B.dOa.prototype={
b_N(d,e,f,g,h,i){var x=0,w=A.m(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.i(function(j,a0){if(j===1)return A.j(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a1(d).aB(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ab(g,i):o).bi(0,h,f).cO(p,n-1).aH(0,C.ds),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dE(a0,t)
C.c.v(l,m)
if(m.gD(m)<100){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.b_N(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1532}
B.dO7.prototype={
$1(d){var x=J.R(d),w=B.kg(x.h(d,"titulo")),v=B.kg(x.h(d,"assunto")).length===0?B.kg(x.h(d,"ramo")):B.kg(x.h(d,"assunto"))
return new B.tU(w,v,B.kg(x.h(d,"ramo")))},
$S:z+0}
B.dO8.prototype={
$1(d){var x="destaque",w=J.R(d),v=B.kg(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):B.kg(w.h(d,"tema")),u=B.kg(w.h(d,x)).length===0?B.kg(w.h(d,"inteiro_teor")):B.kg(w.h(d,x))
return new B.tU(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+B.kg(w.h(d,"ramo_direito")))},
$S:z+0}
B.dO9.prototype={
$1(d){var x=J.R(d),w=A.n(x.h(d,"edicao")),v=B.kg(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new B.tU("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",B.kg(x.h(d,"ramo")))},
$S:z+0}
B.dNi.prototype={
$1(d){return this.a},
$S:23}
B.dNo.prototype={
$1(d){return!C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.dNp.prototype={
$1(d){return A.Xy(new B.dNn(this.a,this.b),!1,0.82,null,0.96,0.25)},
$S:190}
B.dNn.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aR(A.u(s,s,C.h,s,s,new A.r(C.f.j(0.35),s,s,A.q(999),s,s,C.l),s,5,s,s,s,s,s,44),s,s,s),C.J,A.F(A.a([D.a4l,C.ag,D.bbw,A.bd(s,s,s,s,N.et,s,s,new B.dNl(d),s,s,s,"Fechar",s)],r),C.i,s,C.d,C.e,0,s),C.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(B.erl(t,new B.dNm(d,v,t)))}return A.bv(!0,s,r,e,s,C.pe,s,s,C.C,!1)},
$S:637}
B.dNl.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
B.dNm.prototype={
$0(){A.af(this.a,!1).cd()
B.e9B(this.b,this.c)},
$S:0}
B.c7J.prototype={
$1(d){var x=this.a
if(x.c==null||J.bE(d))return
x.l(new B.c7I(x,d))},
$S:z+4}
B.c7I.prototype={
$0(){return this.a.d=B.eW8(this.b)},
$S:0}
B.c7G.prototype={
$1(d){return C.b.R(d.a,"SUMULAS")},
$S:z+1}
B.c7H.prototype={
$0(){var x=this.a.a.d,w=this.b
return x!=null?x.$1(w):B.e9B(this.c,w)},
$S:0}
B.dTG.prototype={
$1(d){return A.Xy(new B.dTF(this.a),!1,0.72,null,0.96,0.5)},
$S:190}
B.dTF.prototype={
$2(d,e){var x=null,w=y.p
return A.cp(!0,A.w(A.a([C.z,A.aR(A.u(x,x,C.h,x,x,new A.r(C.f.j(0.35),x,x,A.q(999),x,x,C.l),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b6L,A.F(A.a([D.a4l,C.ag,D.bat,A.bd(x,x,x,x,D.a4p,x,x,new B.dTC(d),x,x,x,"Mais cole\xe7\xf5es",x),A.bd(x,x,x,x,N.et,x,x,new B.dTD(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),A.a1(new B.a27(e,new B.dTE(d,this.a),x),1)],w),C.i,x,C.d,C.e,0,C.j),C.W,!1)},
$S:1533}
B.dTC.prototype={
$0(){return B.epF(this.a)},
$S:0}
B.dTD.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
B.dTE.prototype={
$1(d){A.af(this.a,!1).cd()
B.e9B(this.b,d)},
$S:z+5}
B.bVI.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.bVJ.prototype={
$0(){return B.epF(this.a)},
$S:0}
B.cB5.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.ctO.prototype={
$0(){var x=this.a,w=C.c.gdm(x.d.f)
if(Math.max(w.gnU()-w.giA(),0)<700)x.Rx()},
$S:0}
B.ctv.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ctG.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
B.ctH.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
B.ctI.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
B.ctD.prototype={
$0(){return this.a.Q=!0},
$S:0}
B.ctE.prototype={
$0(){var x=this.a,w=A.I(x.w,y._),v=w
w=this.b
J.ef(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
B.ctF.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
B.ctC.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
B.ctu.prototype={
$1(d){return new A.lD(new B.ctt(this.a),null)},
$S:83}
B.ctt.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aR(A.u(t,t,C.h,t,t,new A.r(C.f.j(0.35),t,t,A.q(999),t,t,C.l),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.bau],r),p=this.a
if(p.gaDE())q.push(A.dr(D.ej9,t,t,t,new B.ctn(p,e),t,t))
q.push(A.bd(t,t,t,t,N.et,t,t,new B.cto(d),t,t,t,"Fechar",t))
q=A.F(q,C.i,t,C.d,C.e,0,t)
x=A.a([p.a2R("Todas",p.ax.length===0,new B.ctp(p,e))],r)
for(w=0;w<6;++w){v=D.cfg[w]
x.push(p.a2R(B.e2m(v),p.ax===v,new B.ctq(p,v,e)))}s=A.a([s,C.J,q,C.L,D.elh,C.Z,A.cE(C.aG,x,C.aX,t,8,8)],r)
if(J.c5(p.x)){q=A.a([p.a2R("Todos",p.ay.length===0,new B.ctr(p,e))],r)
for(x=J.ag(p.x);x.t();){u=x.gC(x)
q.push(p.a2R(u,p.ay===u,new B.cts(p,u,e)))}C.c.v(s,A.a([C.aR,D.eof,C.Z,A.cE(C.aG,q,C.aX,t,8,8)],r))}return A.cp(!0,A.dn(A.w(s,C.n,t,C.d,C.e,0,C.j),t,C.E,t,C.pe,t,t,!1,C.C),C.W,!0)},
$S:199}
B.ctn.prototype={
$0(){this.a.aGR()
this.b.$1(new B.ctm())},
$S:0}
B.ctm.prototype={
$0(){},
$S:0}
B.cto.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
B.ctp.prototype={
$0(){var x=this.a
x.l(new B.ctk(x))
this.b.$1(new B.ctl())
x.pq()},
$S:0}
B.ctk.prototype={
$0(){return this.a.ax=""},
$S:0}
B.ctl.prototype={
$0(){},
$S:0}
B.ctq.prototype={
$0(){var x=this.a
x.l(new B.cti(x,this.b))
this.c.$1(new B.ctj())
x.pq()},
$S:0}
B.cti.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.ctj.prototype={
$0(){},
$S:0}
B.ctr.prototype={
$0(){var x=this.a
x.l(new B.ctg(x))
this.b.$1(new B.cth())
x.pq()},
$S:0}
B.ctg.prototype={
$0(){return this.a.ay=""},
$S:0}
B.cth.prototype={
$0(){},
$S:0}
B.cts.prototype={
$0(){var x=this.a
x.l(new B.cte(x,this.b))
this.c.$1(new B.ctf())
x.pq()},
$S:0}
B.cte.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.ctf.prototype={
$0(){},
$S:0}
B.ctK.prototype={
$0(){var x=this.a
x.gBV().cl(0,C.bO)
x.pq()},
$S:0}
B.ctL.prototype={
$1(d){var x,w=this.a
w.l(new B.ctJ())
x=w.r
if(x!=null)x.V(0)
w.r=A.cD(C.hS,w.gakS())},
$S:2}
B.ctJ.prototype={
$0(){},
$S:0}
B.ctM.prototype={
$1(d){return this.a.pq()},
$S:2}
B.ctN.prototype={
$0(){var x=this.a
return A3.Ae(x.d,x.f)},
$S:0}
B.ctx.prototype={
$1(d){return this.a.$0()},
$S:7}
B.cty.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.B(C.ye,A.aR(w.as!=null?P.bcy(6,w.gbG6(),x,D.ef0,V.No,"Tentar carregar mais"):D.aQ6,x,x,x),x)
return w.bmE(J.v(w.w,e))},
$S:26}
B.ctw.prototype={
$0(){return this.a.br7(this.b)},
$S:0}
B.ctB.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ae(d,C.Y,y.w).w,p=A.aR(A.u(r,r,C.h,r,r,new A.r(C.f.j(0.35),r,r,A.q(999),r,r,C.l),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.aj3(n.a,K.fP),o.aj3(B.e2m(m),B.eql(m))],l)
x=n.as
if(x.length!==0)m.push(o.aj3(x,C.b8))
p=A.a([p,C.bz,A.cE(C.aG,m,C.aX,r,6,6),C.z,A.d(n.gec(),r,r,r,r,r,D.e5n,r,r,r)],l)
m=n.e
if(m.length!==0)C.c.v(p,A.a([C.ai,A.d(m,r,r,r,r,r,D.e5J,r,r,r)],l))
p.push(C.bz)
p.push(L.jv(n.f,r,r,A.ad(r,r,C.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,C.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=C.bZ.j(0.14)
s=new A.ao(999,999)
x.push(A.u(r,A.d(u,r,r,r,r,r,new A.t(!0,C.bZ,r,r,r,r,11,C.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),C.h,r,r,new A.r(t,r,r,new A.aC(s,s,s,s),r,r,C.l),r,r,r,r,C.hc,r,r,r))}C.c.v(p,A.a([C.cS,D.eoL,C.L,A.cE(C.aG,x,C.aX,r,6,6)],l))}p.push(C.cS)
m=n.w
if(m.length!==0)p.push(o.a36("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a36("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a36("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a36("Refer\xeancia",m))
p.push(C.z)
o=A.a([Z.dd(Ae.Pk,r,Af.ayn,new B.ctz(n,d),r)],l)
if(n.z.length!==0)o.push(A.fA(Ag.ET,r,D.egw,new B.ctA(n),r))
p.push(A.cE(C.aG,o,C.aX,r,10,10))
return A.cp(!0,new A.aa(r,q.a.b*0.86,A.bv(!0,r,p,r,r,D.b8F,r,r,C.C,!1),r),C.W,!0)},
$S:53}
B.ctz.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.oc(new A.mS(u.gec()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dX0)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.ctA.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=A.jV(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.jf(u,C.ei,null),$async$$0)
case 4:case 3:return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.d82.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.d83.prototype={
$1(d){var x=this.a
return x.l(new B.d81(x,d))},
$S:2}
B.d81.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d84.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===C.uu){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.u(s,s,C.h,s,s,new A.r(C.y,s,s,new A.aC(v,v,v,v),s,s,C.l),s,96,s,C.bl,s,s,s,s))}return A.bv(!0,s,x,s,s,C.lp,s,s,C.C,!1)}if(e.c!=null)return A.aR(new A.B(I.jx,A.w(A.a([D.eni,C.a7,A.cM(C.cN,s,new B.d7Z(this.a),s)],y.p),C.i,s,C.d,C.F,0,C.j),s),s,s,s)
x=this.a
u=x.e
x=C.b.p(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bK(v,new B.d8_(x.toLowerCase()))
t=A.I(x,x.$ti.i("L.E"))
x=t.length
if(x===0)return D.aRj
return A.jR(!0,s,s,new B.d80(t),x,s,s,s,D.b8w,s,s,C.C)},
$S:z+6}
B.d7Z.prototype={
$0(){var x=this.a
return x.l(new B.d7Y(x))},
$S:0}
B.d7Y.prototype={
$0(){var x=this.a
return x.d=B.a4B(x.a.c.a)},
$S:0}
B.d8_.prototype={
$1(d){var x=this.a
return x.length===0||C.b.k(d.a.toLowerCase(),x)||C.b.k(d.b.toLowerCase(),x)||C.b.k(d.c.toLowerCase(),x)},
$S:z+7}
B.d80.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.q(18),u=A.q(18),t=A.ah(C.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.e9,x,x,x)],s),q=w.c
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,x,x,x,x,x,D.e7K,x,x,x)],s))
r.push(C.L)
r.push(A.d(w.b,x,3,C.x,x,x,A.ad(x,x,C.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,C.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aG(!1,v,!0,A.u(x,A.w(r,C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.r(C.y,x,t,u,x,x,C.l),x,x,x,C.bl,C.ee,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.d7X(d,w),x,x,x,x,x,x,x)},
$S:223}
B.d7X.prototype={
$0(){var x=null
return A.dL(C.y,x,new B.d7W(this.b),x,this.a,!0,!0,!0,C.pW,x,x,!1,!1,y.H)},
$S:0}
B.d7W.prototype={
$1(d){var x=null,w=this.a
return new A.aa(x,A.ae(d,C.Y,y.w).w.a.b*0.82,A.bv(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.axm,x,x,x),C.L,A.d(w.a,x,x,x,x,x,C.km,x,x,x),C.J,L.jv(w.b,x,x,A.ad(x,x,C.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,C.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b8K,x,x,C.C,!1),x)},
$S:155}
B.bWP.prototype={
$0(){A.cw("jurisprudencia_profunda")
return A2.ePf(this.a.c)},
$S:z+8};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(B,"f5N","kg",9)
x(B,"f5M","eNP",10)
var v
w(v=B.alG.prototype,"gakS","pq",2)
w(v,"gbG6","Rx",2)
w(v,"gbE8","aGR",3)
w(v,"gbdB","bdC",3)})();(function inheritance(){var x=a.inheritMany
x(A.T,[B.Fv,B.tU,B.mw])
x(A.bA,[B.bRx,B.dOa,B.dO7,B.dO8,B.dO9,B.dNi,B.dNo,B.dNp,B.c7J,B.c7G,B.dTG,B.dTE,B.ctu,B.ctL,B.ctM,B.ctx,B.ctB,B.d83,B.d8_,B.d7W])
x(A.cn,[B.dNn,B.dTF,B.ctt,B.cty,B.d84,B.d80])
x(A.c7,[B.dNl,B.dNm,B.c7I,B.c7H,B.dTC,B.dTD,B.bVI,B.bVJ,B.cB5,B.ctO,B.ctv,B.ctG,B.ctH,B.ctI,B.ctD,B.ctE,B.ctF,B.ctC,B.ctn,B.ctm,B.cto,B.ctp,B.ctk,B.ctl,B.ctq,B.cti,B.ctj,B.ctr,B.ctg,B.cth,B.cts,B.cte,B.ctf,B.ctK,B.ctJ,B.ctN,B.ctw,B.ctz,B.ctA,B.d82,B.d81,B.d7Z,B.d7Y,B.d7X,B.bWP])
x(A.Q,[B.a27,B.alF,B.apA])
x(A.Z,[B.aNU,B.alG,B.b0F])
x(A.S,[B.Sf,B.aV8,B.b1n,B.axA,B.agf,B.aIO])})()
A.bl(b.typeUniverse,JSON.parse('{"a27":{"Q":[],"h":[]},"alF":{"Q":[],"h":[]},"apA":{"Q":[],"h":[]},"aNU":{"Z":["a27"]},"Sf":{"S":[],"h":[]},"aV8":{"S":[],"h":[]},"b1n":{"S":[],"h":[]},"alG":{"Z":["alF"]},"b0F":{"Z":["apA"]},"axA":{"S":[],"h":[]},"agf":{"S":[],"h":[]},"aIO":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{O:x("o<E>"),m:x("o<fQ>"),t:x("o<U<c,@>>"),s:x("o<c>"),X:x("o<Fv>"),p:x("o<h>"),k:x("o<mw>"),b:x("o<tU>"),D:x("N<U<c,@>>"),a:x("N<c>"),l:x("N<tU>"),j:x("N<@>"),P:x("U<c,@>"),w:x("dc"),c:x("bH"),h:x("+itens,total(N<Fv>,p)"),N:x("c"),_:x("Fv"),d:x("W<mw>"),R:x("tU"),q:x("fC"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aQ6=new Ab.WK(44,C.ao,null)
D.ejM=new A.H("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dl8=new A.B(I.jx,D.ejM,null)
D.aRj=new A.cZ(C.v,null,null,D.dl8,null)
D.b6L=new A.P(16,10,8,0)
D.b8w=new A.P(24,0,24,60)
D.b8F=new A.P(24,18,24,40)
D.b8K=new A.P(24,24,24,40)
D.b8Q=new A.P(24,8,24,14)
D.eii=new A.H("S\xfamulas",null,M.fF,null,null,null,null,null,null,null,null)
D.eow=new A.H("Vinculantes, STF, STJ, TST, TSE e STM",null,Q.fa,null,null,null,C.x,null,1,null,null)
D.czF=x([D.eii,D.eow],y.p)
D.b_S=new A.eb(C.C,C.d,C.e,C.n,null,C.j,null,0,D.czF,null)
D.bat=new A.aN(1,C.P,D.b_S,null)
D.ekX=new A.H("Filtros",null,M.fF,null,null,null,null,null,null,null,null)
D.bau=new A.aN(1,C.P,D.ekX,null)
D.eu1=new A.H("Mais cole\xe7\xf5es",null,M.fF,null,null,null,null,null,null,null,null)
D.bbw=new A.aN(1,C.P,D.eu1,null)
D.a4h=new A.i8(24,null,null,null,null,C.f,null,null,null)
D.a4l=new A.a7(C.cn,24,C.ao,null,null,null)
D.a4p=new A.a7(C.Em,null,C.f,null,null,null)
D.by7=new A.a7(C.mn,40,C.a4,null,null,null)
D.cbp=x([C.nl,C.ao],y.O)
D.c3x=new A.aY(C.a2,C.aE,C.O,D.cbp,null,null)
D.cfg=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.fpB=new B.mw("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica","STF \xb7 VINCULANTE",C.es,"STF",E.agz,"S\xfamulas Vinculantes","SV","cf88",64,null,C.o)
D.fpM=new B.mw("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional","STF",C.eg,"STF",E.mH,"S\xfamulas do STF","STF","cf88",736,null,C.ao)
D.fpG=new B.mw("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional","STJ",C.cb,"STJ",E.mH,"S\xfamulas do STJ","STJ","cpc",676,null,C.bk)
D.fpI=new B.mw("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho","TST",C.il,"TST",E.mH,"S\xfamulas do TST","TST","clt",463,null,C.fe)
D.fpC=new B.mw("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral","TSE",C.nP,"TSE",E.mH,"S\xfamulas do TSE","TSE","ce",73,null,C.jZ)
D.fpK=new B.mw("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar","STM",C.OZ,"STM",E.mH,"S\xfamulas do STM","STM","cpm",18,null,C.xG)
D.fpF=new B.mw("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal","STF \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.ao)
D.fpL=new B.mw("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a","STJ \xb7 PRONTAS",C.cn,null,C.t,"","","default",0,null,C.ao)
D.fpD=new B.mw("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ","STJ \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.ao)
D.fpJ=new B.mw("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF","STF \xb7 INFORMATIVOS",C.bW,null,C.t,"","","default",0,null,C.ao)
D.fpH=new B.mw("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito","STJ \xb7 TESES",O.OQ,null,C.t,"","","default",0,null,C.ao)
D.fpE=new B.mw("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito","STF \xb7 TESES",O.OQ,null,C.t,"","","default",0,null,C.ao)
D.QY=x([D.fpB,D.fpM,D.fpG,D.fpI,D.fpC,D.fpK,D.fpF,D.fpL,D.fpD,D.fpJ,D.fpH,D.fpE],y.k)
D.aPt=new B.axA(null)
D.dlE=new A.B(C.bM,D.aPt,null)
D.euB=new A.H("Nenhuma s\xfamula encontrada com esses filtros.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.dlV=new A.B(I.jx,D.euB,null)
D.aRf=new A.cZ(C.v,null,null,D.dlV,null)
D.dVM=new W.afq(D.aRf,!1,null)
D.efU=new A.H("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dX0=new A.eu(D.efU,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.dYx=new B.agf("STF",null)
D.dYy=new B.agf("STJ",null)
D.e1Z=new A.t(!0,C.a4,null,null,null,null,12.5,C.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5n=new A.t(!0,C.f,null,null,null,null,24,C.d5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5J=new A.t(!0,C.ao,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7K=new A.t(!0,C.ao,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axm=new A.t(!0,K.fP,null,null,null,null,11,C.T,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e90=new A.t(!0,C.f,null,null,null,null,16,C.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef0=new A.H("Tentar carregar mais",null,C.bu,null,null,null,null,null,null,null,null)
D.egw=new A.H("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.eij=new A.H("Tentar de novo",null,C.bu,null,null,null,null,null,null,null,null)
D.ej9=new A.H("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.elh=new A.H("Situa\xe7\xe3o",null,F.e9,null,null,null,null,null,null,null,null)
D.eni=new A.H("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,C.bu,C.I,null,null,null,null,null,null,null)
D.enY=new A.H("S\xfamulas",null,C.iG,null,null,null,C.x,null,1,null,null)
D.eof=new A.H("Ramo do Direito",null,F.e9,null,null,null,null,null,null,null,null)
D.eoL=new A.H("Artigos relacionados",null,F.e9,null,null,null,null,null,null,null,null)
D.erx=new A.H("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.erP=new A.H("Confira a conex\xe3o e tente de novo.",null,C.bQ,C.I,null,null,null,null,null,null,null)
D.euV=new A.H("N\xe3o consegui carregar as s\xfamulas agora.",null,C.Vc,C.I,null,null,null,null,null,null,null)
D.flg=new A.z("voltar-topo-sumulas",A.G("z<c>"))
D.fpi=new B.a27(null,null,null)})()};
(a=>{a["zlvpdmDGe2UYYUeWdXhuiJi1mZs="]=a.current})($__dart_deferred_initializers__);