((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,H,G,T,U,M,V,W,F,I,E,X,Y,Z,B={aAs:function aAs(d,e,f){this.a=d
this.b=e
this.c=f},aGD:function aGD(d,e){this.c=d
this.a=e},
kZ(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
oO(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=A.be(B.kZ(d),null)
if(x==null)x=0}return x},
ecL(d){return A.hb(C.m.q(d),A.V("(\\d)(?=(\\d{3})+$)",!0,!1,!1,!1),new B.dRd(),null)},
auT(d){var x=J.t(d,"exam")
if(y.f.b(x))return B.kZ(J.t(x,"name"))
return""},
f6N(d){var x=J.Q(d)
return!C.b.k((B.auT(d)+" "+B.kZ(x.h(d,"titulo"))+" "+B.kZ(x.h(d,"origem_conteudo"))).toLowerCase(),"conceitu")},
avd(d){var x=B.auT(d),w=x.toLowerCase()
if(C.b.k(w,"oab")||C.b.k(w,"exame de ordem"))return"OAB"
if(C.b.k(w,"conceituais"))return""
return x},
avR(d){var x,w,v,u,t,s=B.avd(d),r=J.Q(d),q=B.kZ(r.h(d,"year")),p=C.b.p(C.b.cF(B.kZ(r.h(d,"titulo")),A.V("^\\d+\\.\\s*",!0,!1,!1,!1),""))
if(p.length===0){x=B.kZ(r.h(d,"prova_url"))
if(x.length!==0&&!C.b.R(x,"http")){r=C.b.dw(x,A.V("\\s*[-\u2013\u2014]\\s*",!0,!1,!1,!1))
w=A.a5(r).i("X<1>")
v=A.I(new A.X(r,new B.e63(),w),w.i("N.E"))
r=v.length
if(r>=3){r=A.bQ(v,1,null,A.a5(v).c).bI(0,new B.e64(q))
u=A.I(r,r.$ti.i("N.E"))
if(u.length!==0)p=C.c.a5(u," \u2022 ")}else p=r===2&&C.c.gM(v).length<=12?C.b.p(v[1]):x}}if(p.length!==0){if(s.length===0)return p
if(C.b.R(p.toLowerCase(),s.toLowerCase()))return p
if(s==="OAB"){r=C.b.cF(p,A.V("\\bOAB\\b",!0,!1,!1,!1),"")
t=C.b.p(A.a4(r,"  "," "))}else t=p
return s+" \u2022 "+t}if(s.length!==0)return q.length===0?s:s+" ("+q+")"
return q.length===0?"Simulado Oficial":"Simulado Oficial ("+q+")"},
ewG(d,e){var x,w=A.a([],y.s)
if(B.auT(d).length!==0)w.push(B.auT(d))
x=J.Q(d)
if(B.kZ(x.h(d,"year")).length!==0)w.push(B.kZ(x.h(d,"year")))
if(e>0)w.push(B.ecL(e)+" quest\xf5es")
return C.c.a5(w," \u2022 ")},
ew2(d){var x=J.Q(d)
return(B.avR(d)+" "+B.kZ(x.h(d,"titulo"))+" "+B.avd(d)+" "+B.auT(d)+" "+B.kZ(x.h(d,"year"))).toLowerCase()},
f3H(d){var x,w,v,u,t,s,r,q,p,o=J.c_(d,B.efu())
d=A.I(o,o.$ti.i("N.E"))
o=y.N
x=y.D
w=A.J(o,x)
for(v=d.length,u=0;u<d.length;d.length===v||(0,A.L)(d),++u){t=d[u]
s=B.avd(t)
r=s.length===0?"Outros simulados":s
J.b9(w.bj(0,r,new B.dW2()),t)}v=w.$ti.i("bu<1,2>")
q=A.I(new A.bu(w,v),v.i("N.E"))
C.c.bi(q,new B.dW3())
o=A.J(o,x)
for(x=q.length,u=0;u<q.length;q.length===x||(0,A.L)(q),++u){p=q[u]
o.n(0,p.a,p.b)}return o},
dRd:function dRd(){},
e63:function e63(){},
e64:function e64(d){this.a=d},
dW2:function dW2(){},
dW3:function dW3(){},
Gq:function Gq(d){this.a=d},
apd:function apd(d,e,f,g){var _=this
_.d=!0
_.e=!1
_.f=d
_.r=e
_.w=0
_.Q=_.z=_.y=_.x=null
_.as=f
_.at=g
_.c=_.a=_.ax=null},
cR3:function cR3(){},
cR4:function cR4(d,e){this.a=d
this.b=e},
cR2:function cR2(){},
cR5:function cR5(d){this.a=d},
cR1:function cR1(){},
cR6:function cR6(d,e){this.a=d
this.b=e},
cQZ:function cQZ(d,e){this.a=d
this.b=e},
cR_:function cR_(){},
cR0:function cR0(){},
cR7:function cR7(d,e){this.a=d
this.b=e},
cQY:function cQY(){},
cRp:function cRp(){},
cQX:function cQX(){},
cR8:function cR8(){},
cRg:function cRg(d){this.a=d},
cRh:function cRh(){},
cRi:function cRi(){},
cRj:function cRj(d){this.a=d},
cRf:function cRf(d){this.a=d},
cRk:function cRk(d,e,f){this.a=d
this.b=e
this.c=f},
cRl:function cRl(d){this.a=d},
cRb:function cRb(){},
cRc:function cRc(d){this.a=d},
cRd:function cRd(d){this.a=d},
cRe:function cRe(d){this.a=d},
cRa:function cRa(d,e){this.a=d
this.b=e},
cR9:function cR9(d){this.a=d},
cRn:function cRn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRm:function cRm(d){this.a=d},
cQW:function cQW(d,e){this.a=d
this.b=e},
cQT:function cQT(d,e){this.a=d
this.b=e},
cQU:function cQU(d){this.a=d},
cQV:function cQV(d,e,f){this.a=d
this.b=e
this.c=f},
cRo:function cRo(d){this.a=d},
cRq:function cRq(d,e,f){this.a=d
this.b=e
this.c=f},
cQS:function cQS(d,e){this.a=d
this.b=e},
cQP:function cQP(){},
cQQ:function cQQ(){},
cQR:function cQR(){},
cQL:function cQL(){},
cQM:function cQM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQy:function cQy(){},
cQz:function cQz(){},
cQA:function cQA(){},
cQO:function cQO(){},
cQN:function cQN(d){this.a=d},
cQx:function cQx(d,e,f){this.a=d
this.b=e
this.c=f},
cQw:function cQw(d,e){this.a=d
this.b=e},
cQD:function cQD(d){this.a=d},
cQE:function cQE(d){this.a=d},
cQF:function cQF(d){this.a=d},
cQG:function cQG(d){this.a=d},
cQH:function cQH(d){this.a=d},
cQI:function cQI(d){this.a=d},
cQJ:function cQJ(d){this.a=d},
cQK:function cQK(d){this.a=d},
cQB:function cQB(d){this.a=d},
cQC:function cQC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cQv:function cQv(d){this.a=d},
cRt:function cRt(d){this.a=d},
cRu:function cRu(d){this.a=d},
cRv:function cRv(d){this.a=d},
cRw:function cRw(d){this.a=d},
cRx:function cRx(d){this.a=d},
cRz:function cRz(d,e,f){this.a=d
this.b=e
this.c=f},
cRs:function cRs(d,e){this.a=d
this.b=e},
cRr:function cRr(d){this.a=d},
cRy:function cRy(d){this.a=d},
Sz:function Sz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1Q:function b1Q(){this.d=""
this.c=this.a=null},
dGS:function dGS(d){this.a=d},
dGT:function dGT(d){this.a=d},
dGU:function dGU(d){this.a=d},
dGR:function dGR(d,e){this.a=d
this.b=e},
dGV:function dGV(d,e){this.a=d
this.b=e},
dGQ:function dGQ(d,e){this.a=d
this.b=e},
ct1(d){var x,w,v,u=y.Q,t=A.I(A.h6(d,0,y.A),u)
C.c.bi(t,new B.ct2())
x=A.J(y.K,y.S)
for(u=A.h6(t,0,u),t=J.af(u.a),u=u.b,w=new A.fR(t,u);w.t();){v=w.c
v=v>=0?new A.W(u+v,t.gC(t)):A.ay(A.d7())
x.n(0,v.b.b.a,v.a)}return x},
tu:function tu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
abf:function abf(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aTG:function aTG(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
ct2:function ct2(){},
ct4:function ct4(d){this.a=d},
ct3:function ct3(d){this.a=d},
alH:function alH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aTF:function aTF(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.r=!1
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},
ct0:function ct0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
at3:function at3(){}},D,A_,A0,A1,K,A2,A3,A4,A5,A6,A7,A8,N,A9,Aa,Ab,O,P,Ac,Q,Ad,Ae,Af,L,Ag,Ah,R
J=c[1]
A=c[0]
C=c[2]
S=c[312]
H=c[400]
G=c[334]
T=c[406]
U=c[302]
M=c[308]
V=c[891]
W=c[220]
F=c[1100]
I=c[1101]
E=c[246]
X=c[1086]
Y=c[1102]
Z=c[1103]
B=a.updateHolder(c[121],B)
D=c[1099]
A_=c[326]
A0=c[217]
A1=c[429]
K=c[319]
A2=c[650]
A3=c[352]
A4=c[413]
A5=c[318]
A6=c[317]
A7=c[316]
A8=c[311]
N=c[328]
A9=c[867]
Aa=c[933]
Ab=c[342]
O=c[351]
P=c[467]
Ac=c[661]
Q=c[257]
Ad=c[80]
Ae=c[233]
Af=c[79]
L=c[320]
Ag=c[442]
Ah=c[894]
R=c[408]
B.aAs.prototype={}
B.aGD.prototype={
A(d){var x,w,v,u,t=null,s=A.a([],y.I)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
s.push(new B.tu(u.a,u.b,u.c,t,!1))}return new B.abf(s,62,6,18,t,t,t,P.di,t)},
gdA(){return P.di}}
B.Gq.prototype={
J(){return new B.apd(L.bd,L.bd,C.t,A.J(y.N,y.D))}}
B.apd.prototype={
gaNB(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
a2(){this.a7()
this.Dz()},
Dz(){return this.bmt()},
bmt(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Dz=A.i(function(d,a0){if(d===1)return A.j(a0,w)
for(;;)switch(x){case 0:g={}
x=3
return A.b(A.bi(),$async$Dz)
case 3:f=a0
if(J.bA(u.f)){t=A.bh(J.t(f.a,"simulados_catalogo_cache_v2_reais"))
if(t!=null&&t.length!==0)try{r=J.fs(y.j.a(C.R.bx(0,t,null)),y.f)
r=A.eN(r,new B.cR3(),r.$ti.i("N.E"),y.P)
q=A.M(r).i("X<N.E>")
p=A.I(new A.X(r,B.efu(),q),q.i("N.E"))
s=p
if(J.al(s)!==0&&u.c!=null)u.l(new B.cR4(u,s))}catch(e){}}n=u.gaNB()
g.a=u.f
r=y.t
m=g.b=A.a([],r)
x=n!=null?4:6
break
case 4:q=n.gaP().e.a
q=q==null?null:q.r
l=q==null?null:q.a
x=7
return A.b(A.dQ(A.a([new B.cR5(n).$0(),new B.cR6(l,n).$0()],y.G),!1,y.X),$async$Dz)
case 7:k=a0
q=J.Q(k)
j=y.v.a(q.h(k,0))
x=j!=null&&J.bT(j)?8:9
break
case 8:g.a=j
x=10
return A.b(f.aN("String","simulados_catalogo_cache_v2_reais",C.R.bn(j,null)),$async$Dz)
case 10:case 9:i=y.m.a(q.h(k,1))
if(i!=null){q=i.a
m=q[2]
g.b=m
u.x=q[3]
u.y=q[0]
u.z=q[1]
q=m}else q=m
x=5
break
case 6:q=m
case 5:if(J.bA(q)){h=A.el(J.t(f.a,"simulados_resolvidos_local"))
if(h==null)h=0
if(h>0){g.b=A.a([A.a7(["total_questoes",0,"acertos",0,"local",h],y.N,y.z)],r)
u.z=u.y=u.x=null}}if(u.c==null){x=1
break}u.l(new B.cR7(g,u))
case 1:return A.k(v,w)}})
return A.l($async$Dz,w)},
bOs(d){return B.oO(J.t(d,"questoes_count"))},
gaLH(){var x=this.x
return x==null?J.jN(this.r,0,new B.cRp()):x},
gams(){var x=this.y
return x==null?J.jN(this.r,0,new B.cQX()):x},
ga1G(){var x=this.z
return x==null?J.jN(this.r,0,new B.cR8()):x},
bEc(){var x,w,v,u,t,s,r=this,q=r.Q,p=r.f
if(q===p)return
r.Q=p
q=A.a([],y.s)
for(p=J.af(r.f);p.t();){x=p.gC(p)
w=B.avR(x)
v=J.Q(x)
u=v.h(x,"titulo")
u=u==null?null:C.b.p(J.a0(u))
if(u==null)u=""
t=B.avd(x)
s=B.auT(x)
x=v.h(x,"year")
x=x==null?null:C.b.p(J.a0(x))
if(x==null)x=""
q.push(E.i4((w+" "+u+" "+t+" "+s+" "+x).toLowerCase()))}r.as=q
r.at.a9(0)
r.ax=null},
qV(d,e,f){return this.bDo(d,e,f)},
amt(d){return this.qV(C.t,d,null)},
bDo(b6,b7,b8){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$qV=A.i(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}A.wu()
r.l(new B.cRg(r))
u=4
a1={}
a2=y.M
a1.a=A.a([],a2)
q=r.gaNB()
x=q!=null&&b7!=null?7:8
break
case 7:a3=J.Q(b7)
p=B.kZ(a3.h(b7,"fonte_tipo"))==="questoes"
o=B.oO(a3.h(b7,"questoes_count"))
a4=b8==null
if(a4)a5=o>0?o:500
else a5=b8
n=a5
m=C.m.K(C.k.eu(n/500),1,10)
l=A.a([],y.J)
for(k=0;k<m;++k)if(p){a6=q.a1("questoes").ar(0,"id, enunciado, alt_a, alt_b, alt_c, alt_d, alt_e, gabarito_oficial, gabarito_comentado, comentario_ia, disciplina, assunto, tema_central, ano, banca, cargo, prova, texto_associado, imagem_url").a8("ativo",!0)
a7=a6.eD(a6.eE("origem_conteudo","in.("+a6.qx(["concursos","policiais"])+")"))
a8=A.fN("supabase.postgrest")
a9=a3.h(b7,"prova_chave")
a9=a9==null?null:C.b.p(J.a0(a9))
if(a9==null)a9=""
a9=new A.j1(a7.a,a7.b,a8,a6.$ti).a8("prova",a9)
a6=a3.h(b7,"year")
if(typeof a6=="number")a6=C.k.ab(a6)
else{a6=a6==null?null:C.b.p(J.a0(a6))
a6=A.be(a6==null?"":a6,null)
if(a6==null)a6=0}a6=a9.a8("ano",a6)
a9=a3.h(b7,"cargo_original")
a7=a9==null?null:C.b.p(J.a0(a9))
a6=a6.a8("cargo",a7==null?"":a7)
a7=a3.h(b7,"banca")
a7=a7==null?null:C.b.p(J.a0(a7))
J.b9(l,a6.a8("banca",a7==null?"":a7).bh(0,"id",!0).cP(k*500,k*500+499))}else J.b9(l,q.a1("simulado_questions").ar(0,"id, text, options, correct_comment, incorrect_comment, image_url, disciplina, assunto, gabarito, numero_questao, base_legal, topico").a8("simulado_id",a3.h(b7,"id")).bh(0,"numero_questao",!0).cP(k*500,k*500+499))
x=9
return A.b(A.dQ(l,!1,y.D),$async$qV)
case 9:j=c0
i=A.a([],a2)
for(l=J.af(j),a2=y.f,a3=y.Y;l.t();){h=l.gC(l)
a6=J.fs(h,a2)
a6=A.eN(a6,new B.cRh(),a6.$ti.i("N.E"),a3)
a7=A.M(a6).i("X<N.E>")
J.ea(i,new A.X(new A.X(a6,new B.cRi(),a7),new B.cRj(b6),a7.i("X<N.E>")))}b0=i
a1.a=b0
if(!a4&&J.al(b0)>b8)a1.a=J.qV(a1.a,b8).by(0)
case 8:x=J.bA(a1.a)&&b7==null?10:11
break
case 10:r.a.toString
b5=a1
x=12
return A.b(new Q.FC().mk(Ad.yp(C.cX,null,null,null,C.t,C.t,b6,!0,null,null,null,C.t,"sortear",!1,b8==null?20:b8,!1,C.t,C.t)),$async$qV)
case 12:b5.a=c0
case 11:if(r.c==null){s=[1]
x=5
break}if(J.bA(a1.a)){r.c.a0(y.q).f.aQ(D.dYY)
s=[1]
x=5
break}x=13
return A.b(A.bi(),$async$qV)
case 13:g=c0
l=A.el(J.t(g.a,"simulados_resolvidos_local"))
if(l==null)l=0
x=14
return A.b(g.aN("Int","simulados_resolvidos_local",l+1),$async$qV)
case 14:l=q
if(l==null)b1=null
else{l=l.gaP().e.a
l=l==null?null:l.r
b1=l==null?null:l.a}f=b1
x=q!=null&&f!=null?15:16
break
case 15:u=18
l=q.a1("user_simulados_historico")
i=b7==null
if(B.kZ(i?null:J.t(b7,"fonte_tipo"))==="questoes")i=null
else i=i?null:J.t(b7,"id")
x=21
return A.b(l.eP(0,A.a7(["user_id",f,"simulado_id",i,"total_questoes",J.al(a1.a),"acertos",0,"status","em_andamento","started_at",new A.aF(Date.now(),0,!1).ck()],y.N,y.z)),$async$qV)
case 21:u=4
x=20
break
case 18:u=17
b3=t.pop()
e=A.a2(b3)
d=A.ak(b3)
x=20
break
case 17:x=4
break
case 20:case 16:l=r.c
if(l==null){s=[1]
x=5
break}x=22
return A.b(A.ag(l,!1).al(A.bo(new B.cRk(a1,r,b7),null,y.z)),$async$qV)
case 22:x=23
return A.b(r.Dz(),$async$qV)
case 23:s.push(6)
x=5
break
case 4:u=3
b4=t.pop()
a0=A.a2(b4)
l=r.c
if(l!=null)l.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.u,null,A.d("N\xe3o carregou o simulado agora. "+A.n(a0),null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cRl(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qV,w)},
amK(d,e,f){var x=null,w=y.p
return A.a1(A.aG(!1,x,!0,new A.B(C.pa,A.x(A.a([A.G(A.a([A.d(d,x,x,x,x,x,F.Vd,x,x,x),F.Pp],w),C.i,x,C.ap,C.e,0,x),A.d(e,x,x,x,x,x,C.hm,x,x,x)],w),C.i,x,C.d,C.e,0,C.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x),1)},
bU1(){var x=this,w=null,v=y.p,u=A.a([A.cM(0,new A.bM(C.aE,w,w,A.rb(C.v,A.e1("assets/images/praticar/praticar-simulados.webp",C.b5,w,360,w,w,new B.cRb(),!1,C.b4,C.cT,!0,w,w,w,w,w),w,0.44),w),w,0,0,0),new A.B(F.NA,A.G(A.a([D.dWN,C.cd,D.bby],v),C.i,w,C.d,C.e,0,w),w)],v),t=x.amK("SIMULADOS",""+J.al(x.f),new B.cRc(x)),s=x.w
s=s===0?"\u2014":B.ecL(s)
return A.w(w,A.x(A.a([new A.aL(C.Q,w,C.X,C.u,u,w),A.w(w,A.G(A.a([t,x.amK("QUEST\xd5ES",s,new B.cRd(x)),x.amK("RESOLVIDOS",""+x.gaLH(),new B.cRe(x))],v),C.i,w,C.d,C.e,0,w),C.h,w,w,F.KW,w,w,w,w,w,w,w,w)],v),C.i,w,C.d,C.e,0,C.j),C.h,w,w,D.aM2,w,w,w,w,w,w,w,w)},
a5u(d,e,f,g){return new W.Wd(e,A.an(f,C.li,null,null,null,28),g,new A.z("simulado-atalho-"+d,y.O))},
bvV(d,e){var x=null,w=this.c
w.toString
A.dL(D.aZm,x,new B.cRa(e,d),x,w,!0,!0,!0,A1.dO,x,x,!1,!1,y.H)},
aJv(d,e,f,g){var x=this.c
x.toString
return A.ag(x,!1).al(A.bo(new B.cRn(d,e,f,g),null,y.z))},
aeI(){var x=this.f
this.aJv("PROVAS OFICIAIS","Buscar por cargo, t\xedtulo, \xf3rg\xe3o, banca ou ano","simulado-provas-busca",new B.cQW(this,x))},
aKv(d){return A.eV(J.c_(this.f,new B.cRo(d)))},
aP4(d){var x,w="total_questoes",v=this.aKv(d)
if(v!=null)return B.avR(v)
x=J.Q(d)
return B.oO(x.h(d,w))===0?"Simulado resolvido neste aparelho":""+B.oO(x.h(d,"acertos"))+" de "+B.oO(x.h(d,w))+" acertos"},
aOl(d){var x,w="total_questoes",v=J.Q(d)
if(B.kZ(v.h(d,"status"))==="em_andamento")x="Em andamento, toque para retomar a edi\xe7\xe3o"
else x=B.kZ(v.h(d,"status")).length===0?"Sess\xe3o salva":"Finalizado"
if(B.oO(v.h(d,w))===0)return x
return x+" \xb7 "+B.oO(v.h(d,"acertos"))+" de "+B.oO(v.h(d,w))+" acertos"},
bCY(d){var x,w,v,u,t=E.i4(d),s=A.a([],y.t)
for(x=J.af(this.r),w=t.length!==0;x.t();){v=x.gC(x)
if(w){u=E.i4(this.aP4(v)+" "+this.aOl(v))
u=A.df(u,t,0)}else u=!0
if(u)s.push(v)}return s},
bWk(d,e){var x=null,w=A.r(18),v=C.f.j(0.04),u=A.d(this.aP4(d),x,x,x,x,x,C.bl,x,x,x)
return new A.B(C.bi,A.iy(!1,x,x,x,!0,x,x,x,!0,x,x,D.bvT,x,x,x,x,new B.cRq(this,d,e),!1,x,x,new A.bk(w,C.bp),x,x,A.d(this.aOl(d),x,x,x,x,x,x,x,x,x),v,u,C.kO,x),x)},
bZa(d,e){var x,w
if(J.bT(this.r))x="Nenhuma sess\xe3o encontrada para essa busca."
else switch(d){case"revisao":x="Nenhum simulado para revisar ainda. Inicie um simulado e ele aparece aqui para retomar."
break
case"desempenho":x="Nenhuma quest\xe3o de simulado respondida ainda. Seu desempenho aparece aqui depois do primeiro simulado."
break
default:x="Nenhuma sess\xe3o salva ainda. Inicie um simulado para ela aparecer aqui."
break}switch(d){case"revisao":w=Aa.yU
break
case"desempenho":w=C.f3
break
default:w=C.e7
break}return new E.lg(x,w,null)},
a5t(d){var x
switch(d){case"desempenho":x=D.dLZ
break
case"revisao":x=D.dKW
break
default:x=D.dKt
break}this.aJv(x.a,x.b,x.c,new B.cQS(this,d))},
bec(){var x,w,v,u={},t=y.N,s=A.J(t,y.D)
for(x=J.af(this.f);x.t();){w=x.gC(x)
v=B.avd(w).length===0?"Geral":B.avd(w)
J.b9(s.bj(0,v,new B.cQL()),w)}u.a=s.a===0?"":new A.bn(s,s.$ti.i("bn<1>")).gM(0)
u.b=null
u.c=!1
u.d=null
this.bvV(new A.lD(new B.cQM(u,this,s,A.ar(t)),null),"Filtro R\xe1pido de Simulados")},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eY(X.Gn,C.L,j,!0,0,j,j,A.fi(j,new B.cRt(d)),64,j,D.epR,j)
if(k.d)x=Ab.h8
else{x=k.bU1()
w=C.x.j(0.6)
v=A.r(24)
u=A.ai(C.a0,1)
t=y.p
s=A.G(A.a([A.w(j,j,C.h,j,j,new A.u(C.cA,j,j,A.r(99),j,j,C.l),j,22,j,j,j,j,j,4),C.ag,D.emu],t),C.i,j,C.d,C.e,0,j)
r=A.c7(C.cA,j,j,j,j,j,j,j,j,j,new A.bk(A.r(16),C.A),j,j,j)
q=k.e
p=q?j:k.gbeb()
w=A.a([A.w(j,A.x(A.a([s,C.ai,D.dmI,C.J,new A.aa(1/0,60,K.di(I.a4E,D.flS,A.d(q?"Carregando":"Filtro R\xe1pido",j,j,j,j,j,R.ki,j,j,j),p,r),j)],t),C.n,j,C.d,C.e,0,C.j),C.h,j,j,new A.u(w,j,u,v,j,j,C.l),j,j,j,j,C.ao,j,j,j),C.J,A.G(A.a([k.a5u("historico","Hist\xf3rico",C.e7,new B.cRu(k)),k.a5u("provas","Provas Oficiais",C.pk,new B.cRv(k)),k.a5u("revisao","Revis\xe3o",C.yL,new B.cRw(k)),k.a5u("desempenho","Desempenho",I.a3d,new B.cRx(k))],t),C.i,j,C.d,C.e,0,j),C.iz,A.G(A.a([A.w(j,j,C.h,j,j,new A.u(C.cA,j,j,A.r(99),j,j,C.l),j,16,j,j,j,j,j,4),C.ag,D.ehP],t),C.i,j,C.d,C.e,0,j),C.z],t)
if(J.bA(k.f))w.push(D.ei_)
else{k.bEc()
v=k.ax
if(v==null)v=k.ax=B.f3H(k.f)
v=new A.bu(v,A.M(v).i("bu<1,2>")).gT(0)
u=y.O
while(v.t()){o=v.d
s=o.a
r=new A.ao(16,16)
q=new A.ao(16,16)
n=new A.av(C.a0,1,C.B,-1)
p=A.d(s,j,j,j,j,j,C.dq,j,j,j)
m=o.b
l=J.Q(m)
w.push(new A.B(C.bi,A.aG(!1,new A.aC(r,r,r,r),!0,A.w(j,A.G(A.a([D.byx,C.cd,new A.aR(1,C.O,A.x(A.a([p,C.cu,A.d(""+l.gD(m)+" simulados \u2022 "+B.ecL(l.c4(m,0,new B.cRy(k)))+" quest\xf5es",j,j,j,j,j,D.Ju,j,j,j)],t),C.n,j,C.d,C.e,0,C.j),j),D.ewQ,C.lx],t),C.i,j,C.d,C.e,0,j),C.h,j,j,new A.u(C.x,j,new A.bs(n,n,n,n),new A.aC(q,q,q,q),j,j,C.l),j,j,j,j,C.af,j,j,j),j,!0,j,j,j,j,new A.z("simulado-cargo-card-"+s,u),j,j,j,j,j,j,new B.cRz(k,d,o),j,j,j,j,j,j,j),j))}}x=A.by(!0,j,A.a([x,new A.B(D.b6K,A.x(w,C.as,j,C.d,C.e,0,C.j),j)],t),j,j,C.W,j,j,C.C,!1)}return A.bB(i,C.L,A.aO(new A.b7(N.kn,x,j),j,j,j),j,j,j)}}
B.Sz.prototype={
J(){return new B.b1Q()},
cg9(d){return this.e.$1(d)},
c0u(d){return this.f.$1(d)}}
B.b1Q.prototype={
A(d){var x,w,v,u=this,t=null,s=u.d,r=u.a
if(s.length===0)x=r.d
else{s=J.c_(r.d,new B.dGS(u))
x=A.I(s,s.$ti.i("N.E"))}s=M.dW(d)?64:t
r=M.dW(d)?A.fi(t,new B.dGT(d)):t
s=A.eY(t,C.L,t,!0,0,t,t,r,s,t,A.d(u.a.c.toUpperCase(),t,t,t,t,t,D.efK,t,t,t),t)
r=C.f.j(0.05)
r=A.d2(t,C.t,!1,t,!0,C.u,t,A.d4(),t,t,t,t,t,t,2,A.er(t,new A.cf(4,A.r(14),C.bp),t,t,t,t,t,t,!0,new A.cf(4,A.r(14),C.bp),t,t,t,t,t,r,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,"Buscar simulado, edi\xe7\xe3o ou ano...",t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.vb,t,t,t,t,t,t,t,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,t,C.aT,t,t,t,D.fiz,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dGU(u),t,t,t,!1,t,t,!1,t,!0,t,C.ao,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.ah,t,C.b0,t,t,t,t)
w=J.Q(x)
v=A.d(""+w.gD(x)+" simulados de "+u.a.c,t,t,t,t,t,G.be,t,t,t)
return A.bB(s,C.L,A.aO(new A.b7(N.kn,A.x(A.a([new A.B(D.b6G,r,t),new A.B(D.b6A,new A.bM(C.a2,t,t,v,t),t),A.a1(w.gae(x)?D.aS6:A.iX(!0,t,t,new B.dGV(u,x),w.gD(x),t,t,t,D.b6L,t,t,C.C),1)],y.p),C.i,t,C.d,C.e,0,C.j),t),t,t,t),t,t,t)}}
B.tu.prototype={
gbJ(d){return this.b}}
B.abf.prototype={
J(){return new B.aTG(A.J(y.K,y.S))}}
B.aTG.prototype={
ga4y(){var x=this.d
return x===$?this.d=B.ct1(this.a.c):x},
aI(d){var x,w,v,u,t,s,r,q=this
q.aS(d)
x=B.ct1(q.a.c)
w=A.M(x).i("bu<1,2>")
if(new A.bu(x,w).cH(0,new B.ct4(q))&&x.a===q.ga4y().a)return
v=A.J(y.K,y.S)
for(w=new A.bu(x,w).gT(0);w.t();){u=w.d
t=u.a
s=q.d
r=(s===$?q.d=B.ct1(q.a.c):s).h(0,t)
if(r==null)r=u.b
v.n(0,t,r-u.b)}q.e=v
q.d=x},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.d+k.e
k=A.I(k.c,y.A)
C.c.bi(k,new B.ct3(m))
x=m.a
x=Math.max(0,x.c.length*j-x.e)
w=A.a([],y.p)
for(v=k.length,u=y.E,t=0;t<k.length;k.length===v||(0,A.L)(k),++t){s=k[t]
r=s.a
q=m.a
p=q.d
o=m.d
q=(o===$?m.d=B.ct1(q.c):o).h(0,r)
q.toString
n=m.a
n.toString
w.push(new A.dA(0,0,0,l,l,p,new B.alH(s,q,j,n,l),new A.z(r,u)))}return new A.aa(l,x,new A.aL(C.Q,l,C.X,C.h,w,l),l)}}
B.alH.prototype={
J(){return new B.aTF(A.ar(y.y),null,1,!1)}}
B.aTF.prototype={
ga3E(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,w.a.f.y,null,1,1,w)
w.d!==$&&A.aX()
w.d=x
v=x}return v},
ga33(){var x,w=this.e
if(w===$){x=this.a
w=this.e=x.d*x.e}return w},
gaIY(){var x=this.f
return x===$?this.f=this.a.c.c:x},
aI(d){var x,w,v,u,t=this
t.aS(d)
x=d.d
w=t.a
if(x===w.d&&d.c.c===w.c.c&&d.e===w.e)return
w=t.ga3E()
v=w.x
v===$&&A.e()
u=t.r?D.a5B:new A.cz(Math.min(0.42,0.14+0.07*x),1,H.dJ)
t.e=t.ga33()+(x*d.e-t.ga33())*u.aa(0,v)
t.f=d.c.c
v=t.a
t.r=v.d<x
w.e=v.f.y
v=t.c
v.toString
U.os(v,w)},
m(){this.ga3E().m()
this.ba8()},
A(d){var x=null,w=A.aw(d).ax,v=this.a,u=v.f,t=v.c,s=w.k2
v=v.d
return A.b5(x,x,x,A.cR(this.ga3E(),new B.ct0(this,t,s,u,w.k3),x,x),!1,x,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,""+(v+1)+". "+t.b,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.S,""+t.c+" points")}}
B.at3.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=A5.fo(x)
x=t.c
x.toString
w=A6.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["C(fB)","p(S<c,@>)","~()","fB(S<@,@>)","uF(A)","nM(A)","Sz(A)","p(+(p,tu),+(p,tu))","p(tu,tu)","C(S<c,@>)"])
B.dRd.prototype={
$1(d){return A.n(d.h(0,1))+"."},
$S:14}
B.e63.prototype={
$1(d){return C.b.p(d).length!==0},
$S:1}
B.e64.prototype={
$1(d){return C.b.p(d)!==this.a},
$S:1}
B.dW2.prototype={
$0(){return A.a([],y.t)},
$S:649}
B.dW3.prototype={
$2(d,e){return C.m.ad(J.al(e.b),J.al(d.b))},
$S:1637}
B.cR3.prototype={
$1(d){return A.bP(d,y.N,y.z)},
$S:46}
B.cR4.prototype={
$0(){var x=this.a,w=this.b
x.f=w
x.w=C.c.c4(w,0,new B.cR2())
x.d=!1},
$S:0}
B.cR2.prototype={
$2(d,e){return d+B.oO(J.t(e,"questoes_count"))},
$S:77}
B.cR5.prototype={
$0(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.uS("simulados_catalogo",y.z),$async$$0)
case 7:r=e
o=J.fs(y.j.a(r),y.f)
o=A.eN(o,new B.cR1(),o.$ti.i("N.E"),y.P)
o=A.I(o,A.M(o).i("N.E"))
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.ak(m)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:1638}
B.cR1.prototype={
$1(d){return A.bP(d,y.N,y.z)},
$S:46}
B.cR6.prototype={
$0(){var x=0,w=A.m(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:i=s.a
if(i==null){v=null
x=1
break}u=4
m=s.b
x=7
return A.b(A.dQ(A.a([m.a1("user_simulados_historico").l_(0,C.k1).a8("user_id",i),A.ha(new B.cQZ(m,i),null,1000)],y.G),!1,y.X),$async$$0)
case 7:r=e
q=y.D.a(J.t(r,1))
i=J.c_(q,B.efu())
i=A.kb(i,50,i.$ti.i("N.E"))
l=A.I(i,A.M(i).i("N.E"))
p=l
i=A.ei(J.t(r,0))
m=J.jN(q,0,new B.cR_())
k=J.jN(q,0,new B.cR0())
v=new A.aYr([m,k,p,i])
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
o=A.a2(h)
n=A.ak(h)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:1639}
B.cQZ.prototype={
$2(d,e){return this.a.a1("user_simulados_historico").ar(0,"simulado_id, total_questoes, acertos, status, started_at").a8("user_id",this.b).bh(0,"started_at",!1).bh(0,"simulado_id",!1).cP(d,e)},
$S:29}
B.cR_.prototype={
$2(d,e){return d+B.oO(J.t(e,"acertos"))},
$S:77}
B.cR0.prototype={
$2(d,e){return d+B.oO(J.t(e,"total_questoes"))},
$S:77}
B.cR7.prototype={
$0(){var x=this.b,w=this.a,v=w.a
x.f=v
x.r=w.b
x.w=J.jN(v,0,new B.cQY())
x.d=!1},
$S:0}
B.cQY.prototype={
$2(d,e){return d+B.oO(J.t(e,"questoes_count"))},
$S:77}
B.cRp.prototype={
$2(d,e){var x=J.Q(e)
return d+(B.oO(x.h(e,"local"))>0?B.oO(x.h(e,"local")):1)},
$S:77}
B.cQX.prototype={
$2(d,e){return d+B.oO(J.t(e,"acertos"))},
$S:77}
B.cR8.prototype={
$2(d,e){return d+B.oO(J.t(e,"total_questoes"))},
$S:77}
B.cRg.prototype={
$0(){return this.a.e=!0},
$S:0}
B.cRh.prototype={
$1(d){var x,w="gabarito_oficial",v=A.bP(d,y.N,y.z)
if(B.kZ(J.t(v,"alt_a")).toLowerCase()==="certo"&&B.kZ(J.t(v,"alt_b")).toLowerCase()==="errado"){x=B.kZ(J.t(v,w)).toLowerCase()
if(J.E(x,"c"))J.bC(v,w,"a")
if(J.E(x,"e"))J.bC(v,w,"b")}return Q.e9Y(v)},
$S:z+3}
B.cRi.prototype={
$1(d){return d.goV()&&d.c.W(0,d.d)},
$S:z+0}
B.cRj.prototype={
$1(d){var x=this.a
return x.length===0||C.c.aO(x,new B.cRf(d))},
$S:z+0}
B.cRf.prototype={
$1(d){return C.b.k(B.kZ(this.a.e).toLowerCase(),C.b.cF(d.toLowerCase(),"direito ",""))},
$S:1}
B.cRk.prototype={
$1(d){var x="Simulado",w=null,v=this.c
v=v==null?x:B.avR(v)
this.b.a.toString
return Ae.az0(!1,C.cA,Af.bXB(w,w,w,w,w,0,this.a.a,!1,!0,!0,C.cz,v),x)},
$S:z+4}
B.cRl.prototype={
$0(){return this.a.e=!1},
$S:0}
B.cRb.prototype={
$3(d,e,f){return C.ba},
$S:66}
B.cRc.prototype={
$0(){return this.a.aeI()},
$S:0}
B.cRd.prototype={
$0(){return this.a.aeI()},
$S:0}
B.cRe.prototype={
$0(){return this.a.a5t("historico")},
$S:0}
B.cRa.prototype={
$1(d){var x=null,w=y.p
return A.ck(!0,new A.b7(new A.aE(0,1/0,0,A.ad(d,C.Y,y.w).w.a.b*0.9),A.x(A.a([new A.B(Ac.a1G,A.G(A.a([A.w(x,x,C.h,x,x,new A.u(C.cA,x,x,A.r(99),x,x,C.l),x,18,x,x,x,x,x,4),C.ag,A.a1(A.d(this.a,x,x,x,x,x,R.ki,x,x,x),1),A.bd(x,x,x,x,C.hA,x,x,new B.cR9(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),new A.bU(1,C.ar,this.b,x)],w),C.as,x,C.d,C.F,0,C.j),x),C.W,!0)},
$S:59}
B.cR9.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cRn.prototype={
$1(d){var x=this
return new E.nM(x.a,x.b,new A.z(x.c,y.O),C.L,new B.cRm(x.d),null)},
$S:z+5}
B.cRm.prototype={
$3(d,e,f){return this.a.$2(e,f)},
$C:"$3",
$R:3,
$S:143}
B.cQW.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=this.a,k=J.cW(m),j=k.ep(m,new B.cQT(l,E.i4(d))),i=A.I(j,j.$ti.i("N.E"))
j=y.p
x=A.a([D.evQ,C.Z,A.d("Mostrando "+i.length+" de "+k.gD(m)+" provas oficiais",n,n,n,n,n,A_.kk,n,n,n),C.z],j)
w=i.length
if(w===0)x.push(new E.lg(k.gae(m)?"Nenhuma prova oficial cadastrada no banco novo ainda.":"Nenhuma prova encontrada para essa busca.",C.pk,n))
else for(m=y.O,v=0;v<i.length;i.length===w||(0,A.L)(i),++v){u=i[v]
k=C.f.j(0.04)
t=new A.ao(18,18)
s=new A.av(C.a0,1,C.B,-1)
r=J.Q(u)
q=r.h(u,"questoes_count")
if(typeof q=="number")q=C.k.ab(q)
else{q=q==null?n:C.b.p(J.a0(q))
q=A.be(q==null?"":q,n)
if(q==null)q=0}q=A.a([new A.aR(1,C.O,A.x(A.a([A.d(B.ewG(u,q),n,n,n,n,n,D.ea6,n,n,n),C.aa,A.d(B.avR(u),n,n,n,n,n,D.ec5,n,n,n)],j),C.n,n,C.d,C.e,0,C.j),n)],j)
p=r.h(u,"gabarito_url")
p=p==null?n:C.b.p(J.a0(p))
if(C.b.R(p==null?"":p,"http"))q.push(A.bd(n,n,n,n,D.bx7,n,n,new B.cQU(u),n,n,n,"Gabarito PDF",n))
r=A.n(r.h(u,"id"))
p=new A.ao(10,10)
p=A.c7(C.cA,n,n,n,n,n,n,n,n,n,new A.bk(new A.aC(p,p,p,p),C.A),n,n,n)
o=l.e?n:new B.cQV(l,u,e)
q.push(K.di(D.bAj,new A.z("simulado-iniciar-"+r,m),D.ehS,o,p))
x.push(new A.B(C.bi,A.w(n,A.G(q,C.i,n,C.d,C.e,0,n),C.h,n,n,new A.u(k,n,new A.bs(s,s,s,s),new A.aC(t,t,t,t),n,n,C.l),n,n,n,n,C.b9,n,n,n),n))}return A.by(!0,n,x,n,n,D.a1O,n,n,C.C,!1)},
$S:121}
B.cQT.prototype={
$1(d){var x,w,v=this.b
if(v.length!==0){x=$.eCJ()
A.h4(d)
w=x.a.get(d)
if(w==null){w=E.i4(B.ew2(d))
x.n(0,d,w)
x=w}else x=w
v=C.b.k(x,v)}else v=!0
return v},
$S:19}
B.cQU.prototype={
$0(){return A.jj(A.dj(B.kZ(J.t(this.a,"gabarito_url")),0,null),C.ei,null)},
$S:0}
B.cQV.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.amt(v.b)
t=v.c
t.$0()
x=2
return A.b(u,$async$$0)
case 2:t.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cRo.prototype={
$1(d){return B.kZ(J.t(d,"id"))===B.kZ(J.t(this.a,"simulado_id"))},
$S:19}
B.cRq.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.aKv(u.b)
if(r==null){x=1
break}t=s.amt(r)
s=u.c
s.$0()
x=3
return A.b(t,$async$$0)
case 3:s.$0()
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3}
B.cQS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m="simulado_id",l=this.a,k=l.bCY(d),j=this.b,i=j==="revisao"
if(i){x=A.a5(k).i("X<1>")
w=A.I(new A.X(k,new B.cQP(),x),y.P)
C.c.v(w,new A.X(k,new B.cQQ(),x))
k=w}x=y.p
w=A.a([],x)
if(j==="desempenho"){i=A.r(24)
v=A.d(""+(l.ga1G()===0?0:C.k.a6(l.gams()*100/l.ga1G()))+"%",n,n,n,n,n,D.e2s,n,n,n)
i=A.a([A.w(n,A.x(A.a([Y.ayZ,v,C.ai,A.d(l.ga1G()===0?"Nenhuma quest\xe3o de simulado respondida ainda.":""+l.gams()+" acertos em "+l.ga1G()+" quest\xf5es, em "+l.gaLH()+" simulados.",n,n,n,n,n,C.j6,n,n,n)],x),C.n,n,C.d,C.e,0,C.j),C.h,n,n,new A.u(n,n,n,i,n,D.c4g,C.l),n,n,n,n,C.ao,n,n,n),C.bx,A0.bch(l.gams(),50)],x)
if(J.bT(l.r)){v=A.a([],y.F)
u=A.I(l.r,y.P)
C.c.bi(u,new B.cQR())
u=A.bQ(u,0,A.cu(5,"count",y.S),A.a5(u).c)
t=u.$ti
u=new A.b8(u,u.gD(0),t.i("b8<at.E>"))
t=t.i("at.E")
while(u.t()){s=u.d
if(s==null)s=t.a(s)
r=J.Q(s)
q=A.n(r.h(s,m))
p=A.n(r.h(s,m))
s=r.h(s,"acertos")
if(typeof s=="number")s=C.k.ab(s)
else{s=s==null?n:C.b.p(J.a0(s))
s=A.be(s==null?"":s,n)
if(s==null)s=0}v.push(new B.aAs(q,p,s))}C.c.v(i,A.a([C.bx,new B.aGD(v,n)],x))}i.push(C.bx)
i.push(D.ekR)
i.push(C.z)
C.c.v(w,i)}else if(i)C.c.v(w,A.a([D.ewy,C.a8],x))
else C.c.v(w,A.a([D.eqF,C.a8],x))
i=k.length
if(i===0)w.push(l.bZa(j,d))
else for(o=0;o<k.length;k.length===i||(0,A.L)(k),++o)w.push(l.bWk(k[o],e))
return A.by(!0,n,w,n,n,D.a1O,n,n,C.C,!1)},
$S:121}
B.cQP.prototype={
$1(d){return B.kZ(J.t(d,"status"))==="em_andamento"},
$S:19}
B.cQQ.prototype={
$1(d){return B.kZ(J.t(d,"status"))!=="em_andamento"},
$S:19}
B.cQR.prototype={
$2(d,e){return C.m.ad(B.oO(J.t(e,"acertos")),B.oO(J.t(d,"acertos")))},
$S:104}
B.cQL.prototype={
$0(){return A.a([],y.t)},
$S:649}
B.cQM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n="Mais Recente (Recomendado)",m=p.c,l=p.a,k=m.h(0,l.a)
if(k==null)k=L.bd
x=J.cW(k)
w=x.e3(k,new B.cQy(),y.N).bI(0,new B.cQz())
w=A.cs(w,w.$ti.i("N.E"))
v=A.I(w,A.M(w).c)
C.c.bi(v,new B.cQA())
w=new B.cQO()
u=new B.cQN(e)
t=l.a
x=t.length===0?"Nenhuma prova cadastrada ainda":t+", "+x.gD(k)+" provas oficiais"
t=A.M(m).i("bn<1>")
m=A.I(new A.bn(m,t),t.i("N.E"))
m=w.$4(1,"Escolher Cargo",x,u.$3(m,new B.cQD(l),new B.cQE(l)))
x=l.b
if(x==null)x=n
t=A.a([n],y.s)
C.c.v(t,v)
t=w.$4(2,"Edi\xe7\xe3o / Ano da Prova",x,u.$3(t,new B.cQF(l),new B.cQG(l)))
x=p.d
s=x.a
s=s===0?"Todas as mat\xe9rias oficiais":""+s+" mat\xe9ria(s) selecionada(s)"
s=w.$4(3,"Disciplinas",s,u.$3(D.cmg,x.gdW(x),new B.cQH(x)))
r=l.c?"Modo Estudo (Coment\xe1rios R\xe1pidos)":"Simulado Real (Tempo Oficial 5h)"
r=w.$4(4,"Modo de Prova",r,u.$3(D.cmA,new B.cQI(l),new B.cQJ(l)))
q=l.d
q=q==null?"Prova completa da edi\xe7\xe3o":A.n(q)+" quest\xf5es"
u=w.$4(5,"Quantidade",q,u.$3(D.ceP,new B.cQK(l),new B.cQB(l)))
q=A.c7(C.cA,o,o,o,o,o,o,o,o,o,new A.bk(A.r(16),C.A),o,o,o)
w=p.b
return A.by(!0,o,A.a([D.ek2,C.a8,m,t,s,r,u,new A.aa(o,56,K.di(Ag.lw,D.flN,D.etW,w.e?o:new B.cQC(l,w,k,d,x),q),o)],y.p),o,o,D.b8z,o,o,C.C,!0)},
$S:650}
B.cQy.prototype={
$1(d){return B.kZ(J.t(d,"year"))},
$S:82}
B.cQz.prototype={
$1(d){return d.length!==0},
$S:1}
B.cQA.prototype={
$2(d,e){return C.b.ad(e,d)},
$S:60}
B.cQO.prototype={
$4(d,e,f,g){var x=null,w=C.f.j(0.04),v=A.r(18),u=A.ai(C.a0,1),t=y.p
return A.w(x,A.x(A.a([A.G(A.a([A.w(C.v,A.d(""+d,x,x,x,x,x,C.lQ,x,x,x),C.h,x,x,D.aLd,x,28,x,x,x,x,x,28),C.ag,A.a1(A.x(A.a([A.d(e,x,x,x,x,x,C.bl,x,x,x),A.d(f,x,x,x,x,x,G.be,x,x,x)],t),C.n,x,C.d,C.e,0,C.j),1)],t),C.i,x,C.d,C.e,0,x),C.z,g],t),C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.u(w,x,u,v,x,x,C.l),x,x,x,C.ch,C.b9,x,x,x)},
$S:1641}
B.cQN.prototype={
$3(d,e,f){var x,w,v,u,t=null,s=A.a([],y.p)
for(x=d.length,w=this.a,v=0;v<d.length;d.length===x||(0,A.L)(d),++v){u=d[v]
s.push(A8.kn(t,t,A.d(u,t,t,t,t,t,t,t,t,t),t,t,new B.cQx(w,f,u),t,e.$1(u),C.cA,t,t,t))}return A.cG(C.aG,s,C.aW,t,8,8)},
$S:1642}
B.cQx.prototype={
$1(d){return this.a.$1(new B.cQw(this.b,this.c))},
$S:7}
B.cQw.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.cQD.prototype={
$1(d){return d===this.a.a},
$S:1}
B.cQE.prototype={
$1(d){var x=this.a
x.a=d
x.b=null},
$S:2}
B.cQF.prototype={
$1(d){var x=this.a.b
return d===(x==null?"Mais Recente (Recomendado)":x)},
$S:1}
B.cQG.prototype={
$1(d){var x=C.b.R(d,"Mais")?null:d
return this.a.b=x},
$S:2}
B.cQH.prototype={
$1(d){var x=this.a
return x.k(0,d)?x.H(0,d):x.E(0,d)},
$S:2}
B.cQI.prototype={
$1(d){return d==="Estudo"===this.a.c},
$S:1}
B.cQJ.prototype={
$1(d){return this.a.c=d==="Estudo"},
$S:2}
B.cQK.prototype={
$1(d){var x=this.a.d
x=x==null?null:C.m.q(x)
return d===(x==null?"Completa":x)},
$S:1}
B.cQB.prototype={
$1(d){return this.a.d=A.be(d,null)},
$S:2}
B.cQC.prototype={
$0(){var x=this,w=x.c,v=x.a,u=A.eV(J.c_(w,new B.cQv(v)))
if(u==null)u=A.eV(w)
A.ag(x.d,!1).aK(null)
w=x.e
w=A.I(w,A.M(w).c)
x.b.qV(w,u,v.d)},
$S:0}
B.cQv.prototype={
$1(d){var x=this.a
return x.b==null||B.kZ(J.t(d,"year"))===x.b},
$S:19}
B.cRt.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.cRu.prototype={
$0(){return this.a.a5t("historico")},
$S:0}
B.cRv.prototype={
$0(){return this.a.aeI()},
$S:0}
B.cRw.prototype={
$0(){return this.a.a5t("revisao")},
$S:0}
B.cRx.prototype={
$0(){return this.a.a5t("desempenho")},
$S:0}
B.cRz.prototype={
$0(){return A.ag(this.b,!1).al(A.bo(new B.cRs(this.a,this.c),null,y.z))},
$S:0}
B.cRs.prototype={
$1(d){var x=this.b,w=this.a
return new B.Sz(x.a,x.b,w.gbOr(),new B.cRr(w),null)},
$S:z+6}
B.cRr.prototype={
$1(d){return this.a.amt(d)},
$S:243}
B.cRy.prototype={
$2(d,e){return d+B.oO(J.t(e,"questoes_count"))},
$S:77}
B.dGS.prototype={
$1(d){return C.b.k(B.ew2(d),this.a.d.toLowerCase())},
$S:19}
B.dGT.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dGU.prototype={
$1(d){var x=this.a
return x.l(new B.dGR(x,d))},
$S:2}
B.dGR.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dGV.prototype={
$2(d,e){var x=null,w=J.t(this.b,e),v=A.n(J.t(w,"id")),u=A.r(16),t=this.a,s=A.r(16),r=A.ai(C.a0,1),q=y.p
return new A.B(C.bi,A.aG(!1,u,!0,A.w(x,A.G(A.a([D.bzA,C.cd,A.a1(A.x(A.a([A.d(""+(e+1)+". "+B.avR(w),x,x,x,x,x,Ah.j7,x,x,x),C.cu,A.d(B.ewG(w,t.a.cg9(w)),x,x,x,x,x,D.Ju,x,x,x)],q),C.n,x,C.d,C.e,0,C.j),1),D.emv,C.lx],q),C.i,x,C.d,C.e,0,x),C.h,x,x,new A.u(C.x,x,r,s,x,x,C.l),x,x,x,x,C.af,x,x,x),x,!0,x,x,x,x,new A.z("simulado-cargo-item-"+v,y.O),x,x,x,x,x,x,new B.dGQ(t,w),x,x,x,x,x,x,x),x)},
$S:72}
B.dGQ.prototype={
$0(){return this.a.a.c0u(this.b)},
$S:0}
B.ct2.prototype={
$2(d,e){var x=C.m.ad(e.b.c,d.b.c)
return x!==0?x:C.m.ad(d.a,e.a)},
$S:z+7}
B.ct4.prototype={
$1(d){return this.a.ga4y().h(0,d.a)===d.b},
$S:1643}
B.ct3.prototype={
$2(d,e){var x,w,v,u=this.a,t=d.a,s=u.e.h(0,t)
if(s==null)s=0
x=e.a
w=u.e.h(0,x)
v=C.m.ad(s,w==null?0:w)
if(v!==0)u=v
else{s=u.ga4y().h(0,x)
s.toString
t=u.ga4y().h(0,t)
t.toString
t=C.m.ad(s,t)
u=t}return u},
$S:z+8}
B.ct0.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.ga3E(),i=j.x
i===$&&A.e()
x=k.r?Math.sin(Math.min(1,i/0.92)*3.141592653589793):0
w=m.b
v=C.k.a6(k.gaIY()+(w.c-k.gaIY())*D.bDK.aa(0,i))
u=k.r?D.a5B:new A.cz(Math.min(0.42,0.14+0.07*k.a.d),1,H.dJ)
i=k.ga33()
t=k.a
s=t.d
t=t.e
r=k.ga33()
j=u.aa(0,j.x)
q=m.d
p=A.r(q.f)
o=x>0.01?A.a([new A.bw(0,C.am,C.D.j(0.35*x),new A.q(0,9*x),22*x)],y.V):l
n=A.ae(l,l,m.e,l,l,l,l,l,l,l,l,16.5,l,l,C.V,l,1.2,!0,l,l,l,l,l,l,l,l)
q=S.im(d,new A.aP(C.k.a6(q.y.a*0.5)))
k=k.a.d
q=A.a([new A.aa(26,l,new A.fc(A.d(""+(k+1),new A.z(k,y.a),l,l,l,l,D.edx,l,l,C.aM),q,l,C.PK,C.PH,A.oQ(),A.hV(),l),l)],y.p)
q.push(A.a1(A.d(w.b,l,1,C.y,l,l,l,l,l,l),1))
q.push(A.d(""+v,l,l,l,l,l,D.eg1,l,l,l))
return A.f0(A.eQ(C.v,new A.cd(new A.u(m.c,l,l,p,o,l,C.l),C.ax,new A.B(C.nI,A.ejx(A.G(q,C.i,l,C.d,C.e,0,l),n,l),l),l),l,1+0.035*x,l,l),new A.q(0,i+(s*t-r)*j))},
$S:69};(function aliases(){var x=B.at3.prototype
x.ba8=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(B,"efu","f6N",9)
var u
w(u=B.apd.prototype,"gbOr","bOs",1)
v(u,"gbeb","bec",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.aAs,B.tu])
v(B.aGD,A.U)
w(A.bD,[B.dRd,B.e63,B.e64,B.cR3,B.cR1,B.cRh,B.cRi,B.cRj,B.cRf,B.cRk,B.cRb,B.cRa,B.cRn,B.cRm,B.cQT,B.cRo,B.cQP,B.cQQ,B.cQy,B.cQz,B.cQO,B.cQN,B.cQx,B.cQD,B.cQE,B.cQF,B.cQG,B.cQH,B.cQI,B.cQJ,B.cQK,B.cQB,B.cQv,B.cRs,B.cRr,B.dGS,B.dGU,B.ct4])
w(A.c3,[B.dW2,B.cR4,B.cR5,B.cR6,B.cR7,B.cRg,B.cRl,B.cRc,B.cRd,B.cRe,B.cR9,B.cQU,B.cQV,B.cRq,B.cQL,B.cQw,B.cQC,B.cRt,B.cRu,B.cRv,B.cRw,B.cRx,B.cRz,B.dGT,B.dGR,B.dGQ])
w(A.cn,[B.dW3,B.cR2,B.cQZ,B.cR_,B.cR0,B.cQY,B.cRp,B.cQX,B.cR8,B.cQW,B.cQS,B.cQR,B.cQM,B.cQA,B.cRy,B.dGV,B.ct2,B.ct3,B.ct0])
w(A.R,[B.Gq,B.Sz,B.abf,B.alH])
w(A.Z,[B.apd,B.b1Q,B.aTG,B.at3])
v(B.aTF,B.at3)
x(B.at3,A7.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"aGD":{"U":[],"h":[]},"Sz":{"R":[],"h":[]},"Gq":{"R":[],"h":[]},"apd":{"Z":["Gq"]},"b1Q":{"Z":["Sz"]},"abf":{"R":[],"h":[]},"alH":{"R":[],"h":[]},"aTG":{"Z":["abf"]},"aTF":{"Z":["alH"]}}'))
var y=(function rtii(){var x=A.D
return{V:x("o<bw>"),F:x("o<aAs>"),G:x("o<a3<T?>>"),I:x("o<tu>"),t:x("o<S<c,@>>"),J:x("o<z0<K<S<c,@>>>>"),M:x("o<fB>"),s:x("o<c>"),p:x("o<h>"),A:x("tu"),D:x("K<S<c,@>>"),j:x("K<@>"),P:x("S<c,@>"),f:x("S<@,@>"),w:x("de"),K:x("T"),Y:x("fB"),Q:x("+(p,tu)"),N:x("c"),E:x("z<T>"),O:x("z<c>"),a:x("z<p>"),q:x("fE"),y:x("hH"),z:x("@"),S:x("p"),v:x("K<S<c,@>>?"),X:x("T?"),m:x("+acertos,feitas,recentes,total(p,p,K<S<c,@>>,p)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aLd=new A.u(C.cA,null,null,null,null,null,C.ac)
D.acF=x([C.cA,C.lk,C.oT],A.D("o<F>"))
D.c4A=new A.b1(C.aN,C.b5,C.P,D.acF,null,null)
D.aM2=new A.u(null,null,null,C.fp,null,D.c4A,C.l)
D.evI=new A.H("Nenhum simulado encontrado.",null,C.cg,null,null,null,null,null,null,null,null)
D.aS6=new A.cS(C.v,null,null,D.evI,null)
D.aZm=new A.F(1,0.06274509803921569,0.06274509803921569,0.07058823529411765,C.p)
D.b6A=new A.P(14,0,14,8)
D.b6G=new A.P(14,12,14,10)
D.b6K=new A.P(14,20,14,110)
D.b6L=new A.P(14,4,14,110)
D.a1O=new A.P(20,4,20,24)
D.b8z=new A.P(20,8,20,24)
D.e0H=new A.bq("SIMULADOS ",null,null,C.a4,null,null,null,null,null,null,Z.aym)
D.Z4=new A.F(1,0.9137254901960784,0.8352941176470589,1,C.p)
D.ebk=new A.v(!0,D.Z4,null,null,null,null,20,C.uT,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1_=new A.bq("TREINO REAL",null,null,C.a4,null,null,null,null,null,null,D.ebk)
D.co9=x([D.e0H,D.e1_],A.D("o<fS>"))
D.e10=new A.bq(null,D.co9,null,C.a4,null,null,null,null,null,null,null)
D.eiM=new A.H(null,D.e10,null,null,null,null,null,null,null,null,null)
D.etm=new A.H("Resolva no tempo real da prova e revise cada erro.",null,A2.oj,null,null,null,C.y,null,1,null,null)
D.cNw=x([D.eiM,D.etm],y.p)
D.b00=new A.eg(C.C,C.d,C.e,C.n,null,C.j,null,0,D.cNw,null)
D.dnk=new A.B(A9.DH,D.b00,null)
D.bby=new A.aR(1,C.O,D.dnk,null)
D.bvT=new A.a9(C.nT,null,O.ib,null,null,null)
D.bx7=new A.a9(C.bW,null,A3.bE,null,null,null)
D.byx=new A.a9(C.ik,30,C.li,null,null,null)
D.bzA=new A.a9(C.nT,30,C.li,null,null,null)
D.bAj=new A.a9(C.dv,17,null,null,null,null)
D.a5B=new A.cz(0,0.85,H.dJ)
D.bDK=new A.cz(0,0.6,C.aw)
D.c4g=new A.b1(C.a2,C.aE,C.P,D.acF,null,null)
D.ceP=x(["Completa","20","50","80"],y.s)
D.cmg=x(["\xc9tica Profissional","Direito Constitucional","Direito Civil","Direito Processual Civil","Direito Penal","Direito Processual Penal","Direito Administrativo","Direito Tribut\xe1rio","Direito do Trabalho","Direito Processual do Trabalho","Direito Empresarial","Direitos Humanos","Direito Internacional","Direito Ambiental","Direito da Crian\xe7a e do Adolescente","Direito do Consumidor","Direito Financeiro","Direito Previdenci\xe1rio","Direito Eleitoral","L\xedngua Portuguesa","Racioc\xednio L\xf3gico","Inform\xe1tica","Legisla\xe7\xe3o Especial","Legisla\xe7\xe3o de Tr\xe2nsito"],y.s)
D.cmA=x(["Oficial","Estudo"],y.s)
D.etZ=new A.H("Escolha filtros personalizados e comece sua rotina de resolu\xe7\xe3o.",null,G.be,null,null,null,null,null,null,null,null)
D.dmI=new A.B(I.a1b,D.etZ,null)
D.dKt=new A.aK("HIST\xd3RICO","Buscar no hist\xf3rico","simulados-historico-busca")
D.dKW=new A.aK("REVIS\xc3O","Buscar para revisar","simulados-revisao-busca")
D.dLZ=new A.aK("DESEMPENHO","Buscar no desempenho","simulados-desempenho-busca")
D.bw3=new A.a9(C.nT,28,null,null,null,null)
D.e99=new A.v(!0,D.Z4,null,null,null,null,9,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej8=new A.H("OFICIAL",null,D.e99,null,null,null,null,null,null,null,null)
D.com=x([D.bw3,D.ej8],y.p)
D.b0a=new A.eg(C.C,C.ap,C.e,C.i,null,C.j,null,0,D.com,null)
D.dWN=new A.aa(72,72,D.b0a,null)
D.ewG=new A.H("As quest\xf5es desta edi\xe7\xe3o ainda est\xe3o sendo sincronizadas na base de dados.",null,null,null,null,null,null,null,null,null,null)
D.dYY=new A.ey(D.ewG,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.e2s=new A.v(!0,C.f,null,null,null,null,40,C.e6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea6=new A.v(!0,O.ib,null,null,null,null,11.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec5=new A.v(!0,null,null,null,null,null,14,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edx=new A.v(!0,null,null,null,null,null,null,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efK=new A.v(!0,null,null,null,null,null,16,C.V,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg1=new A.v(!0,null,null,null,null,null,null,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,V.mB,null,null)
D.Ju=new A.v(!0,C.li,null,null,null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efU=new A.v(!0,C.a3,null,null,null,null,11,C.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehP=new A.H("SIMULADOS POR CARGO",null,D.efU,null,null,null,null,null,null,null,null)
D.ehS=new A.H("Iniciar",null,null,null,null,null,null,null,null,null,null)
D.efF=new A.v(!0,C.a3,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ei_=new A.H("Nenhuma prova cadastrada no banco novo ainda. O Filtro R\xe1pido usa o banco de quest\xf5es.",null,D.efF,null,null,null,null,null,null,null,null)
D.ek2=new A.H("Escolha cargo, edi\xe7\xe3o e disciplinas para come\xe7ar.",null,C.hL,null,null,null,null,null,null,null,null)
D.ekR=new A.H("Sess\xf5es",null,C.hm,null,null,null,null,null,null,null,null)
D.emu=new A.H("Praticar Simulados",null,A4.wC,null,null,null,null,null,null,null,null)
D.emv=new A.H("Iniciar",null,D.Ju,null,null,null,null,null,null,null,null)
D.epR=new A.H("SIMULADOS",null,F.Vr,null,null,null,null,null,null,null,null)
D.eqF=new A.H("Suas sess\xf5es salvas, toque para retomar a edi\xe7\xe3o.",null,C.j8,null,null,null,null,null,null,null,null)
D.etW=new A.H("Iniciar Simulado",null,C.dq,null,null,null,null,null,null,null,null)
D.evQ=new A.H("Escolha uma edi\xe7\xe3o oficial para resolver no app ou ver gabarito.",null,G.be,null,null,null,null,null,null,null,null)
D.ewy=new A.H("Retome o simulado em andamento ou refa\xe7a uma edi\xe7\xe3o j\xe1 resolvida.",null,C.j8,null,null,null,null,null,null,null,null)
D.ewQ=new A.H("Ver simulados",null,D.Ju,null,null,null,null,null,null,null,null)
D.fiz=new A.z("simulado-cargo-busca",y.O)
D.flN=new A.z("simulado-filtro-iniciar",y.O)
D.flS=new A.z("simulado-iniciar",y.O)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fkW","eCJ",()=>A.kT("buscaProvaSimulado"))})()};
(a=>{a["ytLaewFJRZcy4PWXn8mUkM4/pTg="]=a.current})($__dart_deferred_initializers__);