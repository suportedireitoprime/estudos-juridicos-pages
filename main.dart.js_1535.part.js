((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,T,U,H,V,M,W,B={aA0:function aA0(d,e,f){this.a=d
this.b=e
this.c=f},aGd:function aGd(d,e){this.c=d
this.a=e},
kY(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
oH(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=A.b8(B.kY(d),null)
if(x==null)x=0}return x},
ead(d){return A.h6(C.m.q(d),A.V("(\\d)(?=(\\d{3})+$)",!0,!1,!1,!1),new B.dPd(),null)},
b5B(d){var x=J.v(d,"exam")
if(y.f.b(x))return B.kY(J.v(x,"name"))
return""},
f3p(d){var x=J.R(d)
return!C.b.k((B.b5B(d)+" "+B.kY(x.h(d,"titulo"))+" "+B.kY(x.h(d,"origem_conteudo"))).toLowerCase(),"conceitu")},
b6u(d){var x=B.b5B(d),w=x.toLowerCase()
if(C.b.k(w,"oab")||C.b.k(w,"exame de ordem"))return"OAB"
if(C.b.k(w,"conceituais"))return""
return x},
b7A(d){var x,w,v,u,t,s=B.b6u(d),r=J.R(d),q=B.kY(r.h(d,"year")),p=C.b.p(C.b.cD(B.kY(r.h(d,"titulo")),A.V("^\\d+\\.\\s*",!0,!1,!1,!1),""))
if(p.length===0){x=B.kY(r.h(d,"prova_url"))
if(x.length!==0&&!C.b.R(x,"http")){r=C.b.dv(x,A.V("\\s*[-\u2013\u2014]\\s*",!0,!1,!1,!1))
w=A.a3(r).i("W<1>")
v=A.I(new A.W(r,new B.e3C(),w),w.i("L.E"))
r=v.length
if(r>=3){r=A.bX(v,1,null,A.a3(v).c).bI(0,new B.e3D(q))
u=A.I(r,r.$ti.i("L.E"))
if(u.length!==0)p=C.c.a5(u," \u2022 ")}else p=r===2&&C.c.gN(v).length<=12?C.b.p(v[1]):x}}if(p.length!==0){if(s.length===0)return p
if(C.b.R(p.toLowerCase(),s.toLowerCase()))return p
if(s==="OAB"){r=C.b.cD(p,A.V("\\bOAB\\b",!0,!1,!1,!1),"")
t=C.b.p(A.a5(r,"  "," "))}else t=p
return s+" \u2022 "+t}if(s.length!==0)return q.length===0?s:s+" ("+q+")"
return q.length===0?"Simulado Oficial":"Simulado Oficial ("+q+")"},
etE(d,e){var x,w=A.a([],y.s)
if(B.b5B(d).length!==0)w.push(B.b5B(d))
x=J.R(d)
if(B.kY(x.h(d,"year")).length!==0)w.push(B.kY(x.h(d,"year")))
if(e>0)w.push(B.ead(e)+" quest\xf5es")
return C.c.a5(w," \u2022 ")},
et1(d){var x=J.R(d)
return(B.b7A(d)+" "+B.kY(x.h(d,"titulo"))+" "+B.b6u(d)+" "+B.b5B(d)+" "+B.kY(x.h(d,"year"))).toLowerCase()},
f0q(d){var x,w,v,u,t,s,r,q,p,o=J.bK(d,B.ecZ())
d=A.I(o,o.$ti.i("L.E"))
o=y.N
x=y.D
w=A.K(o,x)
for(v=d.length,u=0;u<d.length;d.length===v||(0,A.J)(d),++u){t=d[u]
s=B.b6u(t)
r=s.length===0?"Outros simulados":s
J.be(w.bv(0,r,new B.dTR()),t)}v=w.$ti.i("bw<1,2>")
q=A.I(new A.bw(w,v),v.i("L.E"))
C.c.bg(q,new B.dTS())
o=A.K(o,x)
for(x=q.length,u=0;u<q.length;q.length===x||(0,A.J)(q),++u){p=q[u]
o.n(0,p.a,p.b)}return o},
dPd:function dPd(){},
e3C:function e3C(){},
e3D:function e3D(d){this.a=d},
dTR:function dTR(){},
dTS:function dTS(){},
Gj:function Gj(d){this.a=d},
aoW:function aoW(d,e){var _=this
_.d=!0
_.e=!1
_.f=d
_.r=e
_.w=0
_.c=_.a=_.z=_.y=_.x=null},
cPt:function cPt(){},
cPu:function cPu(d,e){this.a=d
this.b=e},
cPs:function cPs(){},
cPv:function cPv(d){this.a=d},
cPr:function cPr(){},
cPw:function cPw(d,e){this.a=d
this.b=e},
cPn:function cPn(d,e){this.a=d
this.b=e},
cPo:function cPo(){},
cPp:function cPp(){},
cPq:function cPq(){},
cPx:function cPx(d,e){this.a=d
this.b=e},
cPm:function cPm(){},
cPP:function cPP(){},
cPl:function cPl(){},
cPy:function cPy(){},
cPG:function cPG(d){this.a=d},
cPH:function cPH(){},
cPI:function cPI(){},
cPJ:function cPJ(d){this.a=d},
cPF:function cPF(d){this.a=d},
cPK:function cPK(d,e,f){this.a=d
this.b=e
this.c=f},
cPL:function cPL(d){this.a=d},
cPB:function cPB(){},
cPC:function cPC(d){this.a=d},
cPD:function cPD(d){this.a=d},
cPE:function cPE(d){this.a=d},
cPA:function cPA(d,e){this.a=d
this.b=e},
cPz:function cPz(d){this.a=d},
cPN:function cPN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPM:function cPM(d){this.a=d},
cPk:function cPk(d,e){this.a=d
this.b=e},
cPh:function cPh(d){this.a=d},
cPi:function cPi(d){this.a=d},
cPj:function cPj(d,e,f){this.a=d
this.b=e
this.c=f},
cPO:function cPO(d){this.a=d},
cPQ:function cPQ(d,e,f){this.a=d
this.b=e
this.c=f},
cPg:function cPg(d,e){this.a=d
this.b=e},
cPd:function cPd(){},
cPe:function cPe(){},
cPf:function cPf(){},
cP9:function cP9(){},
cPa:function cPa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOX:function cOX(){},
cOY:function cOY(){},
cOZ:function cOZ(){},
cPc:function cPc(){},
cPb:function cPb(d){this.a=d},
cOW:function cOW(d,e,f){this.a=d
this.b=e
this.c=f},
cOV:function cOV(d,e){this.a=d
this.b=e},
cP1:function cP1(d){this.a=d},
cP2:function cP2(d){this.a=d},
cP3:function cP3(d){this.a=d},
cP4:function cP4(d){this.a=d},
cP5:function cP5(d){this.a=d},
cP6:function cP6(d){this.a=d},
cP7:function cP7(d){this.a=d},
cP8:function cP8(d){this.a=d},
cP_:function cP_(d){this.a=d},
cP0:function cP0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cOU:function cOU(d){this.a=d},
cPT:function cPT(d){this.a=d},
cPU:function cPU(d){this.a=d},
cPV:function cPV(d){this.a=d},
cPW:function cPW(d){this.a=d},
cPX:function cPX(d){this.a=d},
cPZ:function cPZ(d,e,f){this.a=d
this.b=e
this.c=f},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPR:function cPR(d){this.a=d},
cPY:function cPY(d){this.a=d},
Sy:function Sy(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1l:function b1l(){this.d=""
this.c=this.a=null},
dF0:function dF0(d){this.a=d},
dF1:function dF1(d){this.a=d},
dF2:function dF2(d){this.a=d},
dF_:function dF_(d,e){this.a=d
this.b=e},
dF3:function dF3(d,e){this.a=d
this.b=e},
dEZ:function dEZ(d,e){this.a=d
this.b=e},
crP(d){var x,w,v,u=y.Q,t=A.I(A.h2(d,0,y.A),u)
C.c.bg(t,new B.crQ())
x=A.K(y.K,y.S)
for(u=A.h2(t,0,u),t=J.ag(u.a),u=u.b,w=new A.fP(t,u);w.t();){v=w.c
v=v>=0?new A.X(u+v,t.gC(t)):A.az(A.df())
x.n(0,v.b.b.a,v.a)}return x},
tn:function tn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ab1:function ab1(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aTe:function aTe(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
crQ:function crQ(){},
crS:function crS(d){this.a=d},
crR:function crR(d){this.a=d},
alq:function alq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aTd:function aTd(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.r=!1
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
crO:function crO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asM:function asM(){}},D,X,Y,Z,I,A_,A0,A1,A2,A3,A4,A5,N,A6,A7,A8,O,P,A9,Q,R,Aa,Ab,K,Ac,S,Ad,F,L,G,E,Ae,Af,Ag
J=c[1]
A=c[0]
C=c[2]
T=c[1100]
U=c[305]
H=c[393]
V=c[297]
M=c[302]
W=c[889]
B=a.updateHolder(c[118],B)
D=c[1096]
X=c[319]
Y=c[234]
Z=c[422]
I=c[312]
A_=c[646]
A0=c[345]
A1=c[406]
A2=c[311]
A3=c[310]
A4=c[309]
A5=c[304]
N=c[321]
A6=c[865]
A7=c[932]
A8=c[335]
O=c[344]
P=c[460]
A9=c[658]
Q=c[241]
R=c[78]
Aa=c[228]
Ab=c[435]
K=c[313]
Ac=c[892]
S=c[401]
Ad=c[215]
F=c[1097]
L=c[1098]
G=c[327]
E=c[243]
Ae=c[1082]
Af=c[399]
Ag=c[1099]
B.aA0.prototype={}
B.aGd.prototype={
A(d){var x,w,v,u,t=null,s=A.a([],y.I)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
s.push(new B.tn(u.a,u.b,u.c,t,!1))}return new B.ab1(s,62,6,18,t,t,t,P.dh,t)},
gdz(){return P.dh}}
B.Gj.prototype={
J(){return new B.aoW(K.bd,K.bd)}}
B.aoW.prototype={
gaN0(){var x,w
try{x=$.b4().b
x===$&&A.e()
return x}catch(w){return null}},
a2(){this.a7()
this.Dz()},
Dz(){return this.blM()},
blM(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Dz=A.i(function(d,a0){if(d===1)return A.j(a0,w)
for(;;)switch(x){case 0:g={}
x=3
return A.b(A.bj(),$async$Dz)
case 3:f=a0
if(J.bE(u.f)){t=A.bh(J.v(f.a,"simulados_catalogo_cache_v2_reais"))
if(t!=null&&t.length!==0)try{r=J.fr(y.j.a(C.R.bw(0,t,null)),y.f)
r=A.eQ(r,new B.cPt(),r.$ti.i("L.E"),y.P)
q=A.M(r).i("W<L.E>")
p=A.I(new A.W(r,B.ecZ(),q),q.i("L.E"))
s=p
if(J.aq(s)!==0&&u.c!=null)u.l(new B.cPu(u,s))}catch(e){}}n=u.gaN0()
g.a=u.f
r=y.t
m=g.b=A.a([],r)
x=n!=null?4:6
break
case 4:q=n.gaP().e.a
q=q==null?null:q.r
l=q==null?null:q.a
x=7
return A.b(A.er(A.a([new B.cPv(n).$0(),new B.cPw(l,n).$0()],y.G),!1,y.X),$async$Dz)
case 7:k=a0
q=J.R(k)
j=y.v.a(q.h(k,0))
x=j!=null&&J.c5(j)?8:9
break
case 8:g.a=j
x=10
return A.b(f.aW("String","simulados_catalogo_cache_v2_reais",C.R.bo(j,null)),$async$Dz)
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
case 5:if(J.bE(q)){h=A.eE(J.v(f.a,"simulados_resolvidos_local"))
if(h==null)h=0
if(h>0){g.b=A.a([A.a6(["total_questoes",0,"acertos",0,"local",h],y.N,y.z)],r)
u.z=u.y=u.x=null}}if(u.c==null){x=1
break}u.l(new B.cPx(g,u))
case 1:return A.k(v,w)}})
return A.l($async$Dz,w)},
bNu(d){return B.oH(J.v(d,"questoes_count"))},
gaL7(){var x=this.x
return x==null?J.k0(this.r,0,new B.cPP()):x},
gam4(){var x=this.y
return x==null?J.k0(this.r,0,new B.cPl()):x},
ga1w(){var x=this.z
return x==null?J.k0(this.r,0,new B.cPy()):x},
qT(d,e,f){return this.bCw(d,e,f)},
am5(d){return this.qT(C.t,d,null)},
bCw(b6,b7,b8){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$qT=A.i(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}A.wk()
r.l(new B.cPG(r))
u=4
a1={}
a2=y.M
a1.a=A.a([],a2)
q=r.gaN0()
x=q!=null&&b7!=null?7:8
break
case 7:a3=J.R(b7)
p=B.kY(a3.h(b7,"fonte_tipo"))==="questoes"
o=B.oH(a3.h(b7,"questoes_count"))
a4=b8==null
if(a4)a5=o>0?o:500
else a5=b8
n=a5
m=C.m.K(C.k.eu(n/500),1,10)
l=A.a([],y.J)
for(k=0;k<m;++k)if(p){a6=q.a1("questoes").aB(0,"id, enunciado, alt_a, alt_b, alt_c, alt_d, alt_e, gabarito_oficial, gabarito_comentado, comentario_ia, disciplina, assunto, tema_central, ano, banca, cargo, prova, texto_associado, imagem_url").ab("ativo",!0)
a7=a6.eP(a6.eQ("origem_conteudo","in.("+a6.o9(["concursos","policiais"])+")"))
a8=A.h3("supabase.postgrest")
a9=a3.h(b7,"prova_chave")
a9=a9==null?null:C.b.p(J.a_(a9))
if(a9==null)a9=""
a9=new A.kq(a7.a,a7.b,a8,a6.$ti).ab("prova",a9)
a6=a3.h(b7,"year")
if(typeof a6=="number")a6=C.k.aa(a6)
else{a6=a6==null?null:C.b.p(J.a_(a6))
a6=A.b8(a6==null?"":a6,null)
if(a6==null)a6=0}a6=a9.ab("ano",a6)
a9=a3.h(b7,"cargo_original")
a7=a9==null?null:C.b.p(J.a_(a9))
a6=a6.ab("cargo",a7==null?"":a7)
a7=a3.h(b7,"banca")
a7=a7==null?null:C.b.p(J.a_(a7))
J.be(l,a6.ab("banca",a7==null?"":a7).bi(0,"id",!0).cO(k*500,k*500+499))}else J.be(l,q.a1("simulado_questions").aB(0,"id, text, options, correct_comment, incorrect_comment, image_url, disciplina, assunto, gabarito, numero_questao, base_legal, topico").ab("simulado_id",a3.h(b7,"id")).bi(0,"numero_questao",!0).cO(k*500,k*500+499))
x=9
return A.b(A.er(l,!1,y.D),$async$qT)
case 9:j=c0
i=A.a([],a2)
for(l=J.ag(j),a2=y.f,a3=y.Y;l.t();){h=l.gC(l)
a6=J.fr(h,a2)
a6=A.eQ(a6,new B.cPH(),a6.$ti.i("L.E"),a3)
a7=A.M(a6).i("W<L.E>")
J.ef(i,new A.W(new A.W(a6,new B.cPI(),a7),new B.cPJ(b6),a7.i("W<L.E>")))}b0=i
a1.a=b0
if(!a4&&J.aq(b0)>b8)a1.a=J.qN(a1.a,b8).bA(0)
case 8:x=J.bE(a1.a)&&b7==null?10:11
break
case 10:r.a.toString
b5=a1
x=12
return A.b(new Q.KT().mZ(R.yc(C.d3,null,null,C.t,C.t,b6,!0,null,null,null,C.t,"sortear",!1,b8==null?20:b8,!1,C.t,C.t)),$async$qT)
case 12:b5.a=c0
case 11:if(r.c==null){s=[1]
x=5
break}if(J.bE(a1.a)){r.c.a0(y.q).f.aQ(D.dWX)
s=[1]
x=5
break}x=13
return A.b(A.bj(),$async$qT)
case 13:g=c0
l=A.eE(J.v(g.a,"simulados_resolvidos_local"))
if(l==null)l=0
x=14
return A.b(g.aW("Int","simulados_resolvidos_local",l+1),$async$qT)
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
if(B.kY(i?null:J.v(b7,"fonte_tipo"))==="questoes")i=null
else i=i?null:J.v(b7,"id")
x=21
return A.b(l.eO(0,A.a6(["user_id",f,"simulado_id",i,"total_questoes",J.aq(a1.a),"acertos",0,"status","em_andamento","started_at",new A.aL(Date.now(),0,!1).cc()],y.N,y.z)),$async$qT)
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
return A.b(A.af(l,!1).al(A.bm(new B.cPK(a1,r,b7),null,y.z)),$async$qT)
case 22:x=23
return A.b(r.Dz(),$async$qT)
case 23:s.push(6)
x=5
break
case 4:u=3
b4=t.pop()
a0=A.a2(b4)
l=r.c
if(l!=null)l.a0(y.q).f.aQ(A.cX(null,null,null,null,null,C.u,null,A.d("N\xe3o carregou o simulado agora. "+A.n(a0),null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cPL(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qT,w)},
amm(d,e,f){var x=null,w=y.p
return A.a1(A.aG(!1,x,!0,new A.B(C.pa,A.w(A.a([A.F(A.a([A.d(d,x,x,x,x,x,F.V8,x,x,x),F.Pj],w),C.i,x,C.aq,C.e,0,x),A.d(e,x,x,x,x,x,C.hm,x,x,x)],w),C.i,x,C.d,C.e,0,C.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x),1)},
bT2(){var x=this,w=null,v=y.p,u=A.a([A.cN(0,new A.bM(C.aE,w,w,A.r0(C.v,A.dY("assets/images/praticar/praticar-simulados.webp",C.b2,w,w,w,w,new B.cPB(),!1,C.b5,C.cT,!0,w,w,w,w,w),w,0.44),w),w,0,0,0),new A.B(F.Nt,A.F(A.a([D.dUK,C.cd,D.bbg],v),C.i,w,C.d,C.e,0,w),w)],v),t=x.amm("SIMULADOS",""+J.aq(x.f),new B.cPC(x)),s=x.w
s=s===0?"\u2014":B.ead(s)
return A.u(w,A.w(A.a([new A.aK(C.Q,w,C.X,C.u,u,w),A.u(w,A.F(A.a([t,x.amm("QUEST\xd5ES",s,new B.cPD(x)),x.amm("RESOLVIDOS",""+x.gaL7(),new B.cPE(x))],v),C.i,w,C.d,C.e,0,w),C.h,w,w,F.KO,w,w,w,w,w,w,w,w)],v),C.i,w,C.d,C.e,0,C.j),C.h,w,w,D.aLK,w,w,w,w,w,w,w,w)},
a5k(d,e,f,g){return new Ad.W7(e,A.am(f,C.lk,null,null,null,28),g,new A.z("simulado-atalho-"+d,y.O))},
bT1(d,e){var x=null,w=this.c
w.toString
A.dL(D.aZ2,x,new B.cPA(e,d),x,w,!0,!0,!0,Z.dK,x,x,!1,!1,y.H)},
aN1(d,e,f,g){var x=this.c
x.toString
return A.af(x,!1).al(A.bm(new B.cPN(d,e,f,g),null,y.z))},
aex(){var x=this.f
this.aN1("PROVAS OFICIAIS","Buscar por cargo, t\xedtulo, \xf3rg\xe3o, banca ou ano","simulado-provas-busca",new B.cPk(this,x))},
aJX(d){return A.eZ(J.bK(this.f,new B.cPO(d)))},
aOu(d){var x,w="total_questoes",v=this.aJX(d)
if(v!=null)return B.b7A(v)
x=J.R(d)
return B.oH(x.h(d,w))===0?"Simulado resolvido neste aparelho":""+B.oH(x.h(d,"acertos"))+" de "+B.oH(x.h(d,w))+" acertos"},
aNK(d){var x,w="total_questoes",v=J.R(d)
if(B.kY(v.h(d,"status"))==="em_andamento")x="Em andamento, toque para retomar a edi\xe7\xe3o"
else x=B.kY(v.h(d,"status")).length===0?"Sess\xe3o salva":"Finalizado"
if(B.oH(v.h(d,w))===0)return x
return x+" \xb7 "+B.oH(v.h(d,"acertos"))+" de "+B.oH(v.h(d,w))+" acertos"},
bC5(d){var x,w,v,u,t=E.ib(d),s=A.a([],y.t)
for(x=J.ag(this.r),w=t.length!==0;x.t();){v=x.gC(x)
if(w){u=E.ib(this.aOu(v)+" "+this.aNK(v))
u=A.dm(u,t,0)}else u=!0
if(u)s.push(v)}return s},
bVk(d,e){var x=null,w=A.q(18),v=C.f.j(0.04),u=A.d(this.aOu(d),x,x,x,x,x,C.bj,x,x,x)
return new A.B(C.bl,A.iv(!1,x,x,x,!0,x,x,x,!0,x,x,D.bvA,x,x,x,x,new B.cPQ(this,d,e),!1,x,x,new A.bi(w,C.bo),x,x,A.d(this.aNK(d),x,x,x,x,x,x,x,x,x),v,u,C.kQ,x),x)},
bY8(d,e){var x,w
if(J.c5(this.r))x="Nenhuma sess\xe3o encontrada para essa busca."
else switch(d){case"revisao":x="Nenhum simulado para revisar ainda. Inicie um simulado e ele aparece aqui para retomar."
break
case"desempenho":x="Nenhuma quest\xe3o de simulado respondida ainda. Seu desempenho aparece aqui depois do primeiro simulado."
break
default:x="Nenhuma sess\xe3o salva ainda. Inicie um simulado para ela aparecer aqui."
break}switch(d){case"revisao":w=A7.yS
break
case"desempenho":w=C.f6
break
default:w=C.e6
break}return new E.lc(x,w,null)},
a5j(d){var x
switch(d){case"desempenho":x=D.dK7
break
case"revisao":x=D.dJ4
break
default:x=D.dID
break}this.aN1(x.a,x.b,x.c,new B.cPg(this,d))},
bdA(){var x,w,v,u={},t=y.N,s=A.K(t,y.D)
for(x=J.ag(this.f);x.t();){w=x.gC(x)
v=B.b6u(w).length===0?"Geral":B.b6u(w)
J.be(s.bv(0,v,new B.cP9()),w)}u.a=s.a===0?"":new A.bz(s,s.$ti.i("bz<1>")).gN(0)
u.b=null
u.c=!1
u.d=null
this.bT1(new A.lD(new B.cPa(u,this,s,A.ar(t)),null),"Filtro R\xe1pido de Simulados")},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eT(Ae.Gd,C.M,j,!0,0,j,j,A.f6(j,new B.cPT(d)),64,j,D.enL,j)
if(k.d)x=A8.fN
else{x=k.bT2()
w=C.y.j(0.6)
v=A.q(24)
u=A.ah(C.a0,1)
t=y.p
s=A.F(A.a([A.u(j,j,C.h,j,j,new A.r(C.cA,j,j,A.q(99),j,j,C.l),j,22,j,j,j,j,j,4),C.ag,D.ekp],t),C.i,j,C.d,C.e,0,j)
r=A.c_(C.cA,j,j,j,j,j,j,j,j,j,new A.bi(A.q(16),C.A),j,j,j)
q=k.e
p=q?j:k.gbdz()
w=A.a([A.u(j,A.w(A.a([s,C.ai,D.dkV,C.J,new A.aa(1/0,60,I.dd(L.a4w,D.fjW,A.d(q?"Carregando":"Filtro R\xe1pido",j,j,j,j,j,S.jS,j,j,j),p,r),j)],t),C.n,j,C.d,C.e,0,C.j),C.h,j,j,new A.r(w,j,u,v,j,j,C.l),j,j,j,j,C.an,j,j,j),C.J,A.F(A.a([k.a5k("historico","Hist\xf3rico",C.e6,new B.cPU(k)),k.a5k("provas","Provas Oficiais",C.pk,new B.cPV(k)),k.a5k("revisao","Revis\xe3o",C.yL,new B.cPW(k)),k.a5k("desempenho","Desempenho",L.a37,new B.cPX(k))],t),C.i,j,C.d,C.e,0,j),C.iC,A.F(A.a([A.u(j,j,C.h,j,j,new A.r(C.cA,j,j,A.q(99),j,j,C.l),j,16,j,j,j,j,j,4),C.ag,D.efK],t),C.i,j,C.d,C.e,0,j),C.z],t)
if(J.bE(k.f))w.push(D.efV)
else for(v=B.f0q(k.f),v=new A.bw(v,A.M(v).i("bw<1,2>")).gU(0),u=y.O;v.t();){o=v.d
s=o.a
r=new A.ao(16,16)
q=new A.ao(16,16)
n=new A.at(C.a0,1,C.B,-1)
p=A.d(s,j,j,j,j,j,C.dp,j,j,j)
m=o.b
l=J.R(m)
w.push(new A.B(C.bl,A.aG(!1,new A.aC(r,r,r,r),!0,A.u(j,A.F(A.a([D.byh,C.cd,new A.aN(1,C.P,A.w(A.a([p,C.cu,A.d(""+l.gD(m)+" simulados \u2022 "+B.ead(l.bZ(m,0,new B.cPY(k)))+" quest\xf5es",j,j,j,j,j,D.Jm,j,j,j)],t),C.n,j,C.d,C.e,0,C.j),j),D.euP,C.lx],t),C.i,j,C.d,C.e,0,j),C.h,j,j,new A.r(C.y,j,new A.br(n,n,n,n),new A.aC(q,q,q,q),j,j,C.l),j,j,j,j,C.ad,j,j,j),j,!0,j,j,j,j,new A.z("simulado-cargo-card-"+s,u),j,j,j,j,j,j,new B.cPZ(k,d,o),j,j,j,j,j,j,j),j))}x=A.bv(!0,j,A.a([x,new A.B(D.b6q,A.w(w,C.as,j,C.d,C.e,0,C.j),j)],t),j,j,C.W,j,j,C.C,!1)}return A.bC(i,C.M,A.aR(new A.b6(N.kq,x,j),j,j,j),j,j,j)}}
B.Sy.prototype={
J(){return new B.b1l()},
cf4(d){return this.e.$1(d)},
c_r(d){return this.f.$1(d)}}
B.b1l.prototype={
A(d){var x,w,v,u=this,t=null,s=u.d,r=u.a
if(s.length===0)x=r.d
else{s=J.bK(r.d,new B.dF0(u))
x=A.I(s,s.$ti.i("L.E"))}s=M.dK(d)?64:t
r=M.dK(d)?A.f6(t,new B.dF1(d)):t
s=A.eT(t,C.M,t,!0,0,t,t,r,s,t,A.d(u.a.c.toUpperCase(),t,t,t,t,t,D.edD,t,t,t),t)
r=C.f.j(0.05)
r=A.d3(t,C.t,!1,t,!0,C.u,t,A.d5(),t,t,t,t,t,t,2,A.em(t,new A.cc(4,A.q(14),C.bo),t,t,t,t,t,t,!0,new A.cc(4,A.q(14),C.bo),t,t,t,t,t,r,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,"Buscar simulado, edi\xe7\xe3o ou ano...",t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,Af.vd,t,t,t,t,t,t,t,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,t,C.aT,t,t,t,D.fgE,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dF2(u),t,t,t,!1,t,t,!1,t,!0,t,C.an,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.ah,t,C.b1,t,t,t,t)
w=J.R(x)
v=A.d(""+w.gD(x)+" simulados de "+u.a.c,t,t,t,t,t,G.be,t,t,t)
return A.bC(s,C.M,A.aR(new A.b6(N.kq,A.w(A.a([new A.B(D.b6m,r,t),new A.B(D.b6h,new A.bM(C.a2,t,t,v,t),t),A.a1(w.gae(x)?D.aRO:A.jR(!0,t,t,new B.dF3(u,x),w.gD(x),t,t,t,D.b6r,t,t,C.C),1)],y.p),C.i,t,C.d,C.e,0,C.j),t),t,t,t),t,t,t)}}
B.tn.prototype={
gbJ(d){return this.b}}
B.ab1.prototype={
J(){return new B.aTe(A.K(y.K,y.S))}}
B.aTe.prototype={
ga4s(){var x=this.d
return x===$?this.d=B.crP(this.a.c):x},
aI(d){var x,w,v,u,t,s,r,q=this
q.aS(d)
x=B.crP(q.a.c)
w=A.M(x).i("bw<1,2>")
if(new A.bw(x,w).cG(0,new B.crS(q))&&x.a===q.ga4s().a)return
v=A.K(y.K,y.S)
for(w=new A.bw(x,w).gU(0);w.t();){u=w.d
t=u.a
s=q.d
r=(s===$?q.d=B.crP(q.a.c):s).h(0,t)
if(r==null)r=u.b
v.n(0,t,r-u.b)}q.e=v
q.d=x},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.d+k.e
k=A.I(k.c,y.A)
C.c.bg(k,new B.crR(m))
x=m.a
x=Math.max(0,x.c.length*j-x.e)
w=A.a([],y.p)
for(v=k.length,u=y.E,t=0;t<k.length;k.length===v||(0,A.J)(k),++t){s=k[t]
r=s.a
q=m.a
p=q.d
o=m.d
q=(o===$?m.d=B.crP(q.c):o).h(0,r)
q.toString
n=m.a
n.toString
w.push(new A.dA(0,0,0,l,l,p,new B.alq(s,q,j,n,l),new A.z(r,u)))}return new A.aa(l,x,new A.aK(C.Q,l,C.X,C.h,w,l),l)}}
B.alq.prototype={
J(){return new B.aTd(A.ar(y.y),null,1,!1)}}
B.aTd.prototype={
ga3w(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,w.a.f.y,null,1,1,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
ga2V(){var x,w=this.e
if(w===$){x=this.a
w=this.e=x.d*x.e}return w},
gaIq(){var x=this.f
return x===$?this.f=this.a.c.c:x},
aI(d){var x,w,v,u,t=this
t.aS(d)
x=d.d
w=t.a
if(x===w.d&&d.c.c===w.c.c&&d.e===w.e)return
w=t.ga3w()
v=w.x
v===$&&A.e()
u=t.r?D.a5t:new A.cx(Math.min(0.42,0.14+0.07*x),1,H.dH)
t.e=t.ga2V()+(x*d.e-t.ga2V())*u.a8(0,v)
t.f=d.c.c
v=t.a
t.r=v.d<x
w.e=v.f.y
v=t.c
v.toString
V.on(v,w)},
m(){this.ga3w().m()
this.b9x()},
A(d){var x=null,w=A.aw(d).ax,v=this.a,u=v.f,t=v.c,s=w.k2
v=v.d
return A.b5(x,x,x,A.cU(this.ga3w(),new B.crO(this,t,s,u,w.k3),x,x),!1,x,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,""+(v+1)+". "+t.b,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.S,""+t.c+" points")}}
B.asM.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=A2.fn(x)
x=t.c
x.toString
w=A3.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(hl)","p(U<c,@>)","~()","hl(U<@,@>)","us(A)","nE(A)","Sy(A)","p(+(p,tn),+(p,tn))","p(tn,tn)","C(U<c,@>)"])
B.dPd.prototype={
$1(d){return A.n(d.h(0,1))+"."},
$S:14}
B.e3C.prototype={
$1(d){return C.b.p(d).length!==0},
$S:1}
B.e3D.prototype={
$1(d){return C.b.p(d)!==this.a},
$S:1}
B.dTR.prototype={
$0(){return A.a([],y.t)},
$S:646}
B.dTS.prototype={
$2(d,e){return C.m.ac(J.aq(e.b),J.aq(d.b))},
$S:1607}
B.cPt.prototype={
$1(d){return A.bV(d,y.N,y.z)},
$S:45}
B.cPu.prototype={
$0(){var x=this.a,w=this.b
x.f=w
x.w=C.c.bZ(w,0,new B.cPs())
x.d=!1},
$S:0}
B.cPs.prototype={
$2(d,e){return d+B.oH(J.v(e,"questoes_count"))},
$S:85}
B.cPv.prototype={
$0(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.rK("simulados_catalogo",y.z),$async$$0)
case 7:r=e
o=J.fr(y.j.a(r),y.f)
o=A.eQ(o,new B.cPr(),o.$ti.i("L.E"),y.P)
o=A.I(o,A.M(o).i("L.E"))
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
$S:1608}
B.cPr.prototype={
$1(d){return A.bV(d,y.N,y.z)},
$S:45}
B.cPw.prototype={
$0(){var x=0,w=A.m(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:i=s.a
if(i==null){v=null
x=1
break}u=4
m=s.b
x=7
return A.b(A.er(A.a([m.a1("user_simulados_historico").aB(0,"simulado_id, total_questoes, acertos, status, started_at").ab("user_id",i).bi(0,"started_at",!1).co(50),m.a1("user_simulados_historico").l_(0,C.kC).ab("user_id",i),A.fW(new B.cPn(m,i),null,1000)],y.G),!1,y.X),$async$$0)
case 7:r=e
i=J.fr(y.j.a(J.v(r,0)),y.f)
i=A.eQ(i,new B.cPo(),i.$ti.i("L.E"),y.P)
m=A.M(i).i("W<L.E>")
l=A.I(new A.W(i,B.ecZ(),m),m.i("L.E"))
q=l
p=y.D.a(J.v(r,2))
i=A.ed(J.v(r,1))
m=J.k0(p,0,new B.cPp())
k=J.k0(p,0,new B.cPq())
v=new A.aXW([m,k,q,i])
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
$S:1609}
B.cPn.prototype={
$2(d,e){return this.a.a1("user_simulados_historico").aB(0,"simulado_id, total_questoes, acertos").ab("user_id",this.b).bi(0,"started_at",!1).bi(0,"simulado_id",!1).cO(d,e)},
$S:28}
B.cPo.prototype={
$1(d){return A.bV(d,y.N,y.z)},
$S:45}
B.cPp.prototype={
$2(d,e){return d+B.oH(J.v(e,"acertos"))},
$S:85}
B.cPq.prototype={
$2(d,e){return d+B.oH(J.v(e,"total_questoes"))},
$S:85}
B.cPx.prototype={
$0(){var x=this.b,w=this.a,v=w.a
x.f=v
x.r=w.b
x.w=J.k0(v,0,new B.cPm())
x.d=!1},
$S:0}
B.cPm.prototype={
$2(d,e){return d+B.oH(J.v(e,"questoes_count"))},
$S:85}
B.cPP.prototype={
$2(d,e){var x=J.R(e)
return d+(B.oH(x.h(e,"local"))>0?B.oH(x.h(e,"local")):1)},
$S:85}
B.cPl.prototype={
$2(d,e){return d+B.oH(J.v(e,"acertos"))},
$S:85}
B.cPy.prototype={
$2(d,e){return d+B.oH(J.v(e,"total_questoes"))},
$S:85}
B.cPG.prototype={
$0(){return this.a.e=!0},
$S:0}
B.cPH.prototype={
$1(d){var x,w="gabarito_oficial",v=A.bV(d,y.N,y.z)
if(B.kY(J.v(v,"alt_a")).toLowerCase()==="certo"&&B.kY(J.v(v,"alt_b")).toLowerCase()==="errado"){x=B.kY(J.v(v,w)).toLowerCase()
if(J.D(x,"c"))J.bp(v,w,"a")
if(J.D(x,"e"))J.bp(v,w,"b")}return Q.e7v(v)},
$S:z+3}
B.cPI.prototype={
$1(d){return d.gn8()&&d.c.W(0,d.d)},
$S:z+0}
B.cPJ.prototype={
$1(d){var x=this.a
return x.length===0||C.c.aN(x,new B.cPF(d))},
$S:z+0}
B.cPF.prototype={
$1(d){return C.b.k(B.kY(this.a.e).toLowerCase(),C.b.cD(d.toLowerCase(),"direito ",""))},
$S:1}
B.cPK.prototype={
$1(d){var x="Simulado",w=this.c
w=w==null?x:B.b7A(w)
this.b.a.toString
return Aa.ayz(!1,C.cA,R.bWZ(null,null,null,0,this.a.a,!1,!0,!0,C.cz,w),x)},
$S:z+4}
B.cPL.prototype={
$0(){return this.a.e=!1},
$S:0}
B.cPB.prototype={
$3(d,e,f){return C.ba},
$S:70}
B.cPC.prototype={
$0(){return this.a.aex()},
$S:0}
B.cPD.prototype={
$0(){return this.a.aex()},
$S:0}
B.cPE.prototype={
$0(){return this.a.a5j("historico")},
$S:0}
B.cPA.prototype={
$1(d){var x=null,w=y.p
return A.cp(!0,new A.b6(new A.aE(0,1/0,0,A.ae(d,C.Y,y.w).w.a.b*0.9),A.w(A.a([new A.B(A9.a1B,A.F(A.a([A.u(x,x,C.h,x,x,new A.r(C.cA,x,x,A.q(99),x,x,C.l),x,18,x,x,x,x,x,4),C.ag,A.a1(A.d(this.a,x,x,x,x,x,S.jS,x,x,x),1),A.bd(x,x,x,x,C.hV,x,x,new B.cPz(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),new A.bR(1,C.ap,this.b,x)],w),C.as,x,C.d,C.F,0,C.j),x),C.W,!0)},
$S:53}
B.cPz.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cPN.prototype={
$1(d){var x=this
return new E.nE(x.a,x.b,new A.z(x.c,y.O),C.M,new B.cPM(x.d),null)},
$S:z+5}
B.cPM.prototype={
$3(d,e,f){return this.a.$2(e,f)},
$C:"$3",
$R:3,
$S:139}
B.cPk.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=J.d2(l),j=k.ep(l,new B.cPh(E.ib(d))),i=A.I(j,j.$ti.i("L.E"))
j=y.p
x=A.a([D.etP,C.Z,A.d("Mostrando "+i.length+" de "+k.gD(l)+" provas oficiais",m,m,m,m,m,X.kn,m,m,m),C.z],j)
w=i.length
if(w===0)x.push(new E.lc(k.gae(l)?"Nenhuma prova oficial cadastrada no banco novo ainda.":"Nenhuma prova encontrada para essa busca.",C.pk,m))
else for(l=this.a,k=y.O,v=0;v<i.length;i.length===w||(0,A.J)(i),++v){u=i[v]
t=C.f.j(0.04)
s=new A.ao(18,18)
r=new A.at(C.a0,1,C.B,-1)
q=J.R(u)
p=q.h(u,"questoes_count")
if(typeof p=="number")p=C.k.aa(p)
else{p=p==null?m:C.b.p(J.a_(p))
p=A.b8(p==null?"":p,m)
if(p==null)p=0}p=A.a([new A.aN(1,C.P,A.w(A.a([A.d(B.etE(u,p),m,m,m,m,m,D.e80,m,m,m),C.aa,A.d(B.b7A(u),m,m,m,m,m,D.e9Y,m,m,m)],j),C.n,m,C.d,C.e,0,C.j),m)],j)
o=q.h(u,"gabarito_url")
o=o==null?m:C.b.p(J.a_(o))
if(C.b.R(o==null?"":o,"http"))p.push(A.bd(m,m,m,m,D.bwQ,m,m,new B.cPi(u),m,m,m,"Gabarito PDF",m))
q=A.n(q.h(u,"id"))
o=new A.ao(10,10)
o=A.c_(C.cA,m,m,m,m,m,m,m,m,m,new A.bi(new A.aC(o,o,o,o),C.A),m,m,m)
n=l.e?m:new B.cPj(l,u,e)
p.push(I.dd(D.bA3,new A.z("simulado-iniciar-"+q,k),D.efN,n,o))
x.push(new A.B(C.bl,A.u(m,A.F(p,C.i,m,C.d,C.e,0,m),C.h,m,m,new A.r(t,m,new A.br(r,r,r,r),new A.aC(s,s,s,s),m,m,C.l),m,m,m,m,C.b9,m,m,m),m))}return A.bv(!0,m,x,m,m,D.a1I,m,m,C.C,!1)},
$S:126}
B.cPh.prototype={
$1(d){var x=this.a
return x.length===0||C.b.k(E.ib(B.et1(d)),x)},
$S:16}
B.cPi.prototype={
$0(){return A.jf(A.di(B.kY(J.v(this.a,"gabarito_url")),0,null),C.ei,null)},
$S:0}
B.cPj.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.am5(v.b)
t=v.c
t.$0()
x=2
return A.b(u,$async$$0)
case 2:t.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cPO.prototype={
$1(d){return B.kY(J.v(d,"id"))===B.kY(J.v(this.a,"simulado_id"))},
$S:16}
B.cPQ.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.aJX(u.b)
if(r==null){x=1
break}t=s.am5(r)
s=u.c
s.$0()
x=3
return A.b(t,$async$$0)
case 3:s.$0()
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3}
B.cPg.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m="simulado_id",l=this.a,k=l.bC5(d),j=this.b,i=j==="revisao"
if(i){x=A.a3(k).i("W<1>")
w=A.I(new A.W(k,new B.cPd(),x),y.P)
C.c.v(w,new A.W(k,new B.cPe(),x))
k=w}x=y.p
w=A.a([],x)
if(j==="desempenho"){i=A.q(24)
v=A.d(""+(l.ga1w()===0?0:C.k.a6(l.gam4()*100/l.ga1w()))+"%",n,n,n,n,n,D.e0r,n,n,n)
i=A.a([A.u(n,A.w(A.a([Ag.ayG,v,C.ai,A.d(l.ga1w()===0?"Nenhuma quest\xe3o de simulado respondida ainda.":""+l.gam4()+" acertos em "+l.ga1w()+" quest\xf5es, em "+l.gaL7()+" simulados.",n,n,n,n,n,C.j8,n,n,n)],x),C.n,n,C.d,C.e,0,C.j),C.h,n,n,new A.r(n,n,n,i,n,D.c4_,C.l),n,n,n,n,C.an,n,n,n),C.bz,Y.ax_(l.gam4(),50)],x)
if(J.c5(l.r)){v=A.a([],y.F)
u=A.I(l.r,y.P)
C.c.bg(u,new B.cPf())
u=A.bX(u,0,A.cv(5,"count",y.S),A.a3(u).c)
t=u.$ti
u=new A.ba(u,u.gD(0),t.i("ba<au.E>"))
t=t.i("au.E")
while(u.t()){s=u.d
if(s==null)s=t.a(s)
r=J.R(s)
q=A.n(r.h(s,m))
p=A.n(r.h(s,m))
s=r.h(s,"acertos")
if(typeof s=="number")s=C.k.aa(s)
else{s=s==null?n:C.b.p(J.a_(s))
s=A.b8(s==null?"":s,n)
if(s==null)s=0}v.push(new B.aA0(q,p,s))}C.c.v(i,A.a([C.bz,new B.aGd(v,n)],x))}i.push(C.bz)
i.push(D.eiL)
i.push(C.z)
C.c.v(w,i)}else if(i)C.c.v(w,A.a([D.eux,C.a7],x))
else C.c.v(w,A.a([D.eoA,C.a7],x))
i=k.length
if(i===0)w.push(l.bY8(j,d))
else for(o=0;o<k.length;k.length===i||(0,A.J)(k),++o)w.push(l.bVk(k[o],e))
return A.bv(!0,n,w,n,n,D.a1I,n,n,C.C,!1)},
$S:126}
B.cPd.prototype={
$1(d){return B.kY(J.v(d,"status"))==="em_andamento"},
$S:16}
B.cPe.prototype={
$1(d){return B.kY(J.v(d,"status"))!=="em_andamento"},
$S:16}
B.cPf.prototype={
$2(d,e){return C.m.ac(B.oH(J.v(e,"acertos")),B.oH(J.v(d,"acertos")))},
$S:104}
B.cP9.prototype={
$0(){return A.a([],y.t)},
$S:646}
B.cPa.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n="Mais Recente (Recomendado)",m=p.c,l=p.a,k=m.h(0,l.a)
if(k==null)k=K.bd
x=J.d2(k)
w=x.e2(k,new B.cOX(),y.N).bI(0,new B.cOY())
w=A.cs(w,w.$ti.i("L.E"))
v=A.I(w,A.M(w).c)
C.c.bg(v,new B.cOZ())
w=new B.cPc()
u=new B.cPb(e)
t=l.a
x=t.length===0?"Nenhuma prova cadastrada ainda":t+", "+x.gD(k)+" provas oficiais"
t=A.M(m).i("bz<1>")
m=A.I(new A.bz(m,t),t.i("L.E"))
m=w.$4(1,"Escolher Cargo",x,u.$3(m,new B.cP1(l),new B.cP2(l)))
x=l.b
if(x==null)x=n
t=A.a([n],y.s)
C.c.v(t,v)
t=w.$4(2,"Edi\xe7\xe3o / Ano da Prova",x,u.$3(t,new B.cP3(l),new B.cP4(l)))
x=p.d
s=x.a
s=s===0?"Todas as mat\xe9rias oficiais":""+s+" mat\xe9ria(s) selecionada(s)"
s=w.$4(3,"Disciplinas",s,u.$3(D.cm_,x.ge_(x),new B.cP5(x)))
r=l.c?"Modo Estudo (Coment\xe1rios R\xe1pidos)":"Simulado Real (Tempo Oficial 5h)"
r=w.$4(4,"Modo de Prova",r,u.$3(D.cmj,new B.cP6(l),new B.cP7(l)))
q=l.d
q=q==null?"Prova completa da edi\xe7\xe3o":A.n(q)+" quest\xf5es"
u=w.$4(5,"Quantidade",q,u.$3(D.cey,new B.cP8(l),new B.cP_(l)))
q=A.c_(C.cA,o,o,o,o,o,o,o,o,o,new A.bi(A.q(16),C.A),o,o,o)
w=p.b
return A.bv(!0,o,A.a([D.ehW,C.a7,m,t,s,r,u,new A.aa(o,56,I.dd(Ab.ka,D.fjR,D.erU,w.e?o:new B.cP0(l,w,k,d,x),q),o)],y.p),o,o,D.b8j,o,o,C.C,!0)},
$S:647}
B.cOX.prototype={
$1(d){return B.kY(J.v(d,"year"))},
$S:77}
B.cOY.prototype={
$1(d){return d.length!==0},
$S:1}
B.cOZ.prototype={
$2(d,e){return C.b.ac(e,d)},
$S:60}
B.cPc.prototype={
$4(d,e,f,g){var x=null,w=C.f.j(0.04),v=A.q(18),u=A.ah(C.a0,1),t=y.p
return A.u(x,A.w(A.a([A.F(A.a([A.u(C.v,A.d(""+d,x,x,x,x,x,C.lP,x,x,x),C.h,x,x,D.aKV,x,28,x,x,x,x,x,28),C.ag,A.a1(A.w(A.a([A.d(e,x,x,x,x,x,C.bj,x,x,x),A.d(f,x,x,x,x,x,G.be,x,x,x)],t),C.n,x,C.d,C.e,0,C.j),1)],t),C.i,x,C.d,C.e,0,x),C.z,g],t),C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.r(w,x,u,v,x,x,C.l),x,x,x,C.cm,C.b9,x,x,x)},
$S:1611}
B.cPb.prototype={
$3(d,e,f){var x,w,v,u,t=null,s=A.a([],y.p)
for(x=d.length,w=this.a,v=0;v<d.length;d.length===x||(0,A.J)(d),++v){u=d[v]
s.push(A5.km(t,t,A.d(u,t,t,t,t,t,t,t,t,t),t,t,new B.cOW(w,f,u),t,e.$1(u),C.cA,t,t,t))}return A.cE(C.aG,s,C.aX,t,8,8)},
$S:1612}
B.cOW.prototype={
$1(d){return this.a.$1(new B.cOV(this.b,this.c))},
$S:7}
B.cOV.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.cP1.prototype={
$1(d){return d===this.a.a},
$S:1}
B.cP2.prototype={
$1(d){var x=this.a
x.a=d
x.b=null},
$S:2}
B.cP3.prototype={
$1(d){var x=this.a.b
return d===(x==null?"Mais Recente (Recomendado)":x)},
$S:1}
B.cP4.prototype={
$1(d){var x=C.b.R(d,"Mais")?null:d
return this.a.b=x},
$S:2}
B.cP5.prototype={
$1(d){var x=this.a
return x.k(0,d)?x.H(0,d):x.E(0,d)},
$S:2}
B.cP6.prototype={
$1(d){return d==="Estudo"===this.a.c},
$S:1}
B.cP7.prototype={
$1(d){return this.a.c=d==="Estudo"},
$S:2}
B.cP8.prototype={
$1(d){var x=this.a.d
x=x==null?null:C.m.q(x)
return d===(x==null?"Completa":x)},
$S:1}
B.cP_.prototype={
$1(d){return this.a.d=A.b8(d,null)},
$S:2}
B.cP0.prototype={
$0(){var x=this,w=x.c,v=x.a,u=A.eZ(J.bK(w,new B.cOU(v)))
if(u==null)u=A.eZ(w)
A.af(x.d,!1).aK(null)
w=x.e
w=A.I(w,A.M(w).c)
x.b.qT(w,u,v.d)},
$S:0}
B.cOU.prototype={
$1(d){var x=this.a
return x.b==null||B.kY(J.v(d,"year"))===x.b},
$S:16}
B.cPT.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.cPU.prototype={
$0(){return this.a.a5j("historico")},
$S:0}
B.cPV.prototype={
$0(){return this.a.aex()},
$S:0}
B.cPW.prototype={
$0(){return this.a.a5j("revisao")},
$S:0}
B.cPX.prototype={
$0(){return this.a.a5j("desempenho")},
$S:0}
B.cPZ.prototype={
$0(){return A.af(this.b,!1).al(A.bm(new B.cPS(this.a,this.c),null,y.z))},
$S:0}
B.cPS.prototype={
$1(d){var x=this.b,w=this.a
return new B.Sy(x.a,x.b,w.gbNt(),new B.cPR(w),null)},
$S:z+6}
B.cPR.prototype={
$1(d){return this.a.am5(d)},
$S:231}
B.cPY.prototype={
$2(d,e){return d+B.oH(J.v(e,"questoes_count"))},
$S:85}
B.dF0.prototype={
$1(d){return C.b.k(B.et1(d),this.a.d.toLowerCase())},
$S:16}
B.dF1.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.dF2.prototype={
$1(d){var x=this.a
return x.l(new B.dF_(x,d))},
$S:2}
B.dF_.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dF3.prototype={
$2(d,e){var x=null,w=J.v(this.b,e),v=A.n(J.v(w,"id")),u=A.q(16),t=this.a,s=A.q(16),r=A.ah(C.a0,1),q=y.p
return new A.B(C.bl,A.aG(!1,u,!0,A.u(x,A.F(A.a([D.bzk,C.cd,A.a1(A.w(A.a([A.d(""+(e+1)+". "+B.b7A(w),x,x,x,x,x,Ac.iF,x,x,x),C.cu,A.d(B.etE(w,t.a.cf4(w)),x,x,x,x,x,D.Jm,x,x,x)],q),C.n,x,C.d,C.e,0,C.j),1),D.ekq,C.lx],q),C.i,x,C.d,C.e,0,x),C.h,x,x,new A.r(C.y,x,r,s,x,x,C.l),x,x,x,x,C.ad,x,x,x),x,!0,x,x,x,x,new A.z("simulado-cargo-item-"+v,y.O),x,x,x,x,x,x,new B.dEZ(t,w),x,x,x,x,x,x,x),x)},
$S:90}
B.dEZ.prototype={
$0(){return this.a.a.c_r(this.b)},
$S:0}
B.crQ.prototype={
$2(d,e){var x=C.m.ac(e.b.c,d.b.c)
return x!==0?x:C.m.ac(d.a,e.a)},
$S:z+7}
B.crS.prototype={
$1(d){return this.a.ga4s().h(0,d.a)===d.b},
$S:1613}
B.crR.prototype={
$2(d,e){var x,w,v,u=this.a,t=d.a,s=u.e.h(0,t)
if(s==null)s=0
x=e.a
w=u.e.h(0,x)
v=C.m.ac(s,w==null?0:w)
if(v!==0)u=v
else{s=u.ga4s().h(0,x)
s.toString
t=u.ga4s().h(0,t)
t.toString
t=C.m.ac(s,t)
u=t}return u},
$S:z+8}
B.crO.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.ga3w(),i=j.x
i===$&&A.e()
x=k.r?Math.sin(Math.min(1,i/0.92)*3.141592653589793):0
w=m.b
v=C.k.a6(k.gaIq()+(w.c-k.gaIq())*D.bDt.a8(0,i))
u=k.r?D.a5t:new A.cx(Math.min(0.42,0.14+0.07*k.a.d),1,H.dH)
i=k.ga2V()
t=k.a
s=t.d
t=t.e
r=k.ga2V()
j=u.a8(0,j.x)
q=m.d
p=A.q(q.f)
o=x>0.01?A.a([new A.bu(0,C.am,C.D.j(0.35*x),new A.x(0,9*x),22*x)],y.V):l
n=A.ad(l,l,m.e,l,l,l,l,l,l,l,l,16.5,l,l,C.T,l,1.2,!0,l,l,l,l,l,l,l,l)
q=U.ij(d,new A.aS(C.k.a6(q.y.a*0.5)))
k=k.a.d
q=A.a([new A.aa(26,l,new A.fc(A.d(""+(k+1),new A.z(k,y.a),l,l,l,l,D.ebq,l,l,C.aM),q,l,C.PE,C.PB,A.oI(),A.hW(),l),l)],y.p)
q.push(A.a1(A.d(w.b,l,1,C.x,l,l,l,l,l,l),1))
q.push(A.d(""+v,l,l,l,l,l,D.edV,l,l,l))
return A.f1(A.eV(C.v,new A.c9(new A.r(m.c,l,l,p,o,l,C.l),C.aw,new A.B(C.nG,A.egY(A.F(q,C.i,l,C.d,C.e,0,l),n,l),l),l),l,1+0.035*x,l,l),new A.x(0,i+(s*t-r)*j))},
$S:66};(function aliases(){var x=B.asM.prototype
x.b9x=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(B,"ecZ","f3p",9)
var u
w(u=B.aoW.prototype,"gbNt","bNu",1)
v(u,"gbdz","bdA",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.aA0,B.tn])
v(B.aGd,A.S)
w(A.bA,[B.dPd,B.e3C,B.e3D,B.cPt,B.cPr,B.cPo,B.cPH,B.cPI,B.cPJ,B.cPF,B.cPK,B.cPB,B.cPA,B.cPN,B.cPM,B.cPh,B.cPO,B.cPd,B.cPe,B.cOX,B.cOY,B.cPc,B.cPb,B.cOW,B.cP1,B.cP2,B.cP3,B.cP4,B.cP5,B.cP6,B.cP7,B.cP8,B.cP_,B.cOU,B.cPS,B.cPR,B.dF0,B.dF2,B.crS])
w(A.c7,[B.dTR,B.cPu,B.cPv,B.cPw,B.cPx,B.cPG,B.cPL,B.cPC,B.cPD,B.cPE,B.cPz,B.cPi,B.cPj,B.cPQ,B.cP9,B.cOV,B.cP0,B.cPT,B.cPU,B.cPV,B.cPW,B.cPX,B.cPZ,B.dF1,B.dF_,B.dEZ])
w(A.cn,[B.dTS,B.cPs,B.cPn,B.cPp,B.cPq,B.cPm,B.cPP,B.cPl,B.cPy,B.cPk,B.cPg,B.cPf,B.cPa,B.cOZ,B.cPY,B.dF3,B.crQ,B.crR,B.crO])
w(A.Q,[B.Gj,B.Sy,B.ab1,B.alq])
w(A.Z,[B.aoW,B.b1l,B.aTe,B.asM])
v(B.aTd,B.asM)
x(B.asM,A4.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"aGd":{"S":[],"h":[]},"Sy":{"Q":[],"h":[]},"Gj":{"Q":[],"h":[]},"aoW":{"Z":["Gj"]},"b1l":{"Z":["Sy"]},"ab1":{"Q":[],"h":[]},"alq":{"Q":[],"h":[]},"aTe":{"Z":["ab1"]},"aTd":{"Z":["alq"]}}'))
var y=(function rtii(){var x=A.G
return{V:x("o<bu>"),F:x("o<aA0>"),G:x("o<a9<T?>>"),I:x("o<tn>"),t:x("o<U<c,@>>"),J:x("o<yP<N<U<c,@>>>>"),M:x("o<hl>"),s:x("o<c>"),p:x("o<h>"),A:x("tn"),D:x("N<U<c,@>>"),j:x("N<@>"),P:x("U<c,@>"),f:x("U<@,@>"),w:x("dc"),K:x("T"),Y:x("hl"),Q:x("+(p,tn)"),N:x("c"),E:x("z<T>"),O:x("z<c>"),a:x("z<p>"),q:x("fC"),y:x("hw"),z:x("@"),S:x("p"),v:x("N<U<c,@>>?"),X:x("T?"),m:x("+acertos,feitas,recentes,total(p,p,N<U<c,@>>,p)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aKV=new A.r(C.cA,null,null,null,null,null,C.af)
D.acw=x([C.cA,C.mc,C.oP],A.G("o<E>"))
D.c4j=new A.aY(C.aI,C.b2,C.O,D.acw,null,null)
D.aLK=new A.r(null,null,null,C.fd,null,D.c4j,C.l)
D.etH=new A.H("Nenhum simulado encontrado.",null,C.ci,null,null,null,null,null,null,null,null)
D.aRO=new A.cZ(C.v,null,null,D.etH,null)
D.aZ2=new A.E(1,0.06274509803921569,0.06274509803921569,0.07058823529411765,C.p)
D.b6h=new A.P(14,0,14,8)
D.b6m=new A.P(14,12,14,10)
D.b6q=new A.P(14,20,14,110)
D.b6r=new A.P(14,4,14,110)
D.a1I=new A.P(20,4,20,24)
D.b8j=new A.P(20,8,20,24)
D.dZF=new A.bn("SIMULADOS ",null,null,C.a3,null,null,null,null,null,null,T.ay3)
D.YZ=new A.E(1,0.9137254901960784,0.8352941176470589,1,C.p)
D.e9e=new A.t(!0,D.YZ,null,null,null,null,20,C.uU,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZY=new A.bn("TREINO REAL",null,null,C.a3,null,null,null,null,null,null,D.e9e)
D.cnT=x([D.dZF,D.dZY],A.G("o<fQ>"))
D.dZZ=new A.bn(null,D.cnT,null,C.a3,null,null,null,null,null,null,null)
D.egE=new A.H(null,D.dZZ,null,null,null,null,null,null,null,null,null)
D.erj=new A.H("Resolva no tempo real da prova e revise cada erro.",null,A_.mV,null,null,null,C.x,null,1,null,null)
D.cNh=x([D.egE,D.erj],y.p)
D.b_K=new A.eb(C.C,C.d,C.e,C.n,null,C.j,null,0,D.cNh,null)
D.dlw=new A.B(A6.DA,D.b_K,null)
D.bbg=new A.aN(1,C.P,D.dlw,null)
D.bvA=new A.a7(C.nR,null,O.ib,null,null,null)
D.bwQ=new A.a7(C.bW,null,A0.bF,null,null,null)
D.byh=new A.a7(C.il,30,C.lk,null,null,null)
D.bzk=new A.a7(C.nR,30,C.lk,null,null,null)
D.bA3=new A.a7(C.dv,17,null,null,null,null)
D.a5t=new A.cx(0,0.85,H.dH)
D.bDt=new A.cx(0,0.6,C.ax)
D.c4_=new A.aY(C.a2,C.aE,C.O,D.acw,null,null)
D.cey=x(["Completa","20","50","80"],y.s)
D.cm_=x(["\xc9tica Profissional","Direito Constitucional","Direito Civil","Direito Processual Civil","Direito Penal","Direito Processual Penal","Direito Administrativo","Direito Tribut\xe1rio","Direito do Trabalho","Direito Processual do Trabalho","Direito Empresarial","Direitos Humanos","Direito Internacional","Direito Ambiental","Direito da Crian\xe7a e do Adolescente","Direito do Consumidor","Direito Financeiro","Direito Previdenci\xe1rio","Direito Eleitoral","L\xedngua Portuguesa","Racioc\xednio L\xf3gico","Inform\xe1tica","Legisla\xe7\xe3o Especial","Legisla\xe7\xe3o de Tr\xe2nsito"],y.s)
D.cmj=x(["Oficial","Estudo"],y.s)
D.erX=new A.H("Escolha filtros personalizados e comece sua rotina de resolu\xe7\xe3o.",null,G.be,null,null,null,null,null,null,null,null)
D.dkV=new A.B(L.a17,D.erX,null)
D.dID=new A.aJ("HIST\xd3RICO","Buscar no hist\xf3rico","simulados-historico-busca")
D.dJ4=new A.aJ("REVIS\xc3O","Buscar para revisar","simulados-revisao-busca")
D.dK7=new A.aJ("DESEMPENHO","Buscar no desempenho","simulados-desempenho-busca")
D.bvL=new A.a7(C.nR,28,null,null,null,null)
D.e74=new A.t(!0,D.YZ,null,null,null,null,9,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh0=new A.H("OFICIAL",null,D.e74,null,null,null,null,null,null,null,null)
D.co5=x([D.bvL,D.eh0],y.p)
D.b_U=new A.eb(C.C,C.aq,C.e,C.i,null,C.j,null,0,D.co5,null)
D.dUK=new A.aa(72,72,D.b_U,null)
D.euF=new A.H("As quest\xf5es desta edi\xe7\xe3o ainda est\xe3o sendo sincronizadas na base de dados.",null,null,null,null,null,null,null,null,null,null)
D.dWX=new A.eu(D.euF,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.e0r=new A.t(!0,C.f,null,null,null,null,40,C.ef,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e80=new A.t(!0,O.ib,null,null,null,null,11.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9Y=new A.t(!0,null,null,null,null,null,14,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebq=new A.t(!0,null,null,null,null,null,null,C.d5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edD=new A.t(!0,null,null,null,null,null,16,C.T,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edV=new A.t(!0,null,null,null,null,null,null,C.d5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,W.mA,null,null)
D.Jm=new A.t(!0,C.lk,null,null,null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edN=new A.t(!0,C.a6,null,null,null,null,11,C.T,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efK=new A.H("SIMULADOS POR CARGO",null,D.edN,null,null,null,null,null,null,null,null)
D.efN=new A.H("Iniciar",null,null,null,null,null,null,null,null,null,null)
D.edy=new A.t(!0,C.a6,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efV=new A.H("Nenhuma prova cadastrada no banco novo ainda. O Filtro R\xe1pido usa o banco de quest\xf5es.",null,D.edy,null,null,null,null,null,null,null,null)
D.ehW=new A.H("Escolha cargo, edi\xe7\xe3o e disciplinas para come\xe7ar.",null,C.hL,null,null,null,null,null,null,null,null)
D.eiL=new A.H("Sess\xf5es",null,C.hm,null,null,null,null,null,null,null,null)
D.ekp=new A.H("Praticar Simulados",null,A1.wD,null,null,null,null,null,null,null,null)
D.ekq=new A.H("Iniciar",null,D.Jm,null,null,null,null,null,null,null,null)
D.enL=new A.H("SIMULADOS",null,F.Vn,null,null,null,null,null,null,null,null)
D.eoA=new A.H("Suas sess\xf5es salvas, toque para retomar a edi\xe7\xe3o.",null,C.j9,null,null,null,null,null,null,null,null)
D.erU=new A.H("Iniciar Simulado",null,C.dp,null,null,null,null,null,null,null,null)
D.etP=new A.H("Escolha uma edi\xe7\xe3o oficial para resolver no app ou ver gabarito.",null,G.be,null,null,null,null,null,null,null,null)
D.eux=new A.H("Retome o simulado em andamento ou refa\xe7a uma edi\xe7\xe3o j\xe1 resolvida.",null,C.j9,null,null,null,null,null,null,null,null)
D.euP=new A.H("Ver simulados",null,D.Jm,null,null,null,null,null,null,null,null)
D.fgE=new A.z("simulado-cargo-busca",y.O)
D.fjR=new A.z("simulado-filtro-iniciar",y.O)
D.fjW=new A.z("simulado-iniciar",y.O)})()};
(a=>{a["caqXv21NM2PLPh/RVLjfzVMHOYQ="]=a.current})($__dart_deferred_initializers__);