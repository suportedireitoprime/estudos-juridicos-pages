((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,H,G,T,U,M,V,W,F,I,E,X,Y,Z,A_,B={aAt:function aAt(d,e,f){this.a=d
this.b=e
this.c=f},aGD:function aGD(d,e){this.c=d
this.a=e},
kZ(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
oL(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=A.ba(B.kZ(d),null)
if(x==null)x=0}return x},
ebU(d){return A.ha(C.m.q(d),A.V("(\\d)(?=(\\d{3})+$)",!0,!1,!1,!1),new B.dQo(),null)},
auT(d){var x=J.r(d,"exam")
if(y.f.b(x))return B.kZ(J.r(x,"name"))
return""},
f5L(d){var x=J.Q(d)
return!C.b.k((B.auT(d)+" "+B.kZ(x.h(d,"titulo"))+" "+B.kZ(x.h(d,"origem_conteudo"))).toLowerCase(),"conceitu")},
avd(d){var x=B.auT(d),w=x.toLowerCase()
if(C.b.k(w,"oab")||C.b.k(w,"exame de ordem"))return"OAB"
if(C.b.k(w,"conceituais"))return""
return x},
avR(d){var x,w,v,u,t,s=B.avd(d),r=J.Q(d),q=B.kZ(r.h(d,"year")),p=C.b.p(C.b.cF(B.kZ(r.h(d,"titulo")),A.V("^\\d+\\.\\s*",!0,!1,!1,!1),""))
if(p.length===0){x=B.kZ(r.h(d,"prova_url"))
if(x.length!==0&&!C.b.R(x,"http")){r=C.b.dv(x,A.V("\\s*[-\u2013\u2014]\\s*",!0,!1,!1,!1))
w=A.a3(r).i("X<1>")
v=A.I(new A.X(r,new B.e5d(),w),w.i("M.E"))
r=v.length
if(r>=3){r=A.bV(v,1,null,A.a3(v).c).bI(0,new B.e5e(q))
u=A.I(r,r.$ti.i("M.E"))
if(u.length!==0)p=C.c.a5(u," \u2022 ")}else p=r===2&&C.c.gN(v).length<=12?C.b.p(v[1]):x}}if(p.length!==0){if(s.length===0)return p
if(C.b.R(p.toLowerCase(),s.toLowerCase()))return p
if(s==="OAB"){r=C.b.cF(p,A.V("\\bOAB\\b",!0,!1,!1,!1),"")
t=C.b.p(A.a4(r,"  "," "))}else t=p
return s+" \u2022 "+t}if(s.length!==0)return q.length===0?s:s+" ("+q+")"
return q.length===0?"Simulado Oficial":"Simulado Oficial ("+q+")"},
evJ(d,e){var x,w=A.a([],y.s)
if(B.auT(d).length!==0)w.push(B.auT(d))
x=J.Q(d)
if(B.kZ(x.h(d,"year")).length!==0)w.push(B.kZ(x.h(d,"year")))
if(e>0)w.push(B.ebU(e)+" quest\xf5es")
return C.c.a5(w," \u2022 ")},
ev6(d){var x=J.Q(d)
return(B.avR(d)+" "+B.kZ(x.h(d,"titulo"))+" "+B.avd(d)+" "+B.auT(d)+" "+B.kZ(x.h(d,"year"))).toLowerCase()},
f2G(d){var x,w,v,u,t,s,r,q,p,o=J.bN(d,B.eeE())
d=A.I(o,o.$ti.i("M.E"))
o=y.N
x=y.D
w=A.J(o,x)
for(v=d.length,u=0;u<d.length;d.length===v||(0,A.K)(d),++u){t=d[u]
s=B.avd(t)
r=s.length===0?"Outros simulados":s
J.b6(w.bl(0,r,new B.dVa()),t)}v=w.$ti.i("bx<1,2>")
q=A.I(new A.bx(w,v),v.i("M.E"))
C.c.bg(q,new B.dVb())
o=A.J(o,x)
for(x=q.length,u=0;u<q.length;q.length===x||(0,A.K)(q),++u){p=q[u]
o.n(0,p.a,p.b)}return o},
dQo:function dQo(){},
e5d:function e5d(){},
e5e:function e5e(d){this.a=d},
dVa:function dVa(){},
dVb:function dVb(){},
Gp:function Gp(d){this.a=d},
apc:function apc(d,e,f,g){var _=this
_.d=!0
_.e=!1
_.f=d
_.r=e
_.w=0
_.Q=_.z=_.y=_.x=null
_.as=f
_.at=g
_.c=_.a=_.ax=null},
cQ3:function cQ3(){},
cQ4:function cQ4(d,e){this.a=d
this.b=e},
cQ2:function cQ2(){},
cQ5:function cQ5(d){this.a=d},
cQ1:function cQ1(){},
cQ6:function cQ6(d,e){this.a=d
this.b=e},
cPZ:function cPZ(d,e){this.a=d
this.b=e},
cQ_:function cQ_(){},
cQ0:function cQ0(){},
cQ7:function cQ7(d,e){this.a=d
this.b=e},
cPY:function cPY(){},
cQp:function cQp(){},
cPX:function cPX(){},
cQ8:function cQ8(){},
cQg:function cQg(d){this.a=d},
cQh:function cQh(){},
cQi:function cQi(){},
cQj:function cQj(d){this.a=d},
cQf:function cQf(d){this.a=d},
cQk:function cQk(d,e,f){this.a=d
this.b=e
this.c=f},
cQl:function cQl(d){this.a=d},
cQb:function cQb(){},
cQc:function cQc(d){this.a=d},
cQd:function cQd(d){this.a=d},
cQe:function cQe(d){this.a=d},
cQa:function cQa(d,e){this.a=d
this.b=e},
cQ9:function cQ9(d){this.a=d},
cQn:function cQn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQm:function cQm(d){this.a=d},
cPW:function cPW(d,e){this.a=d
this.b=e},
cPT:function cPT(d,e){this.a=d
this.b=e},
cPU:function cPU(d){this.a=d},
cPV:function cPV(d,e,f){this.a=d
this.b=e
this.c=f},
cQo:function cQo(d){this.a=d},
cQq:function cQq(d,e,f){this.a=d
this.b=e
this.c=f},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPP:function cPP(){},
cPQ:function cPQ(){},
cPR:function cPR(){},
cPL:function cPL(){},
cPM:function cPM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPy:function cPy(){},
cPz:function cPz(){},
cPA:function cPA(){},
cPO:function cPO(){},
cPN:function cPN(d){this.a=d},
cPx:function cPx(d,e,f){this.a=d
this.b=e
this.c=f},
cPw:function cPw(d,e){this.a=d
this.b=e},
cPD:function cPD(d){this.a=d},
cPE:function cPE(d){this.a=d},
cPF:function cPF(d){this.a=d},
cPG:function cPG(d){this.a=d},
cPH:function cPH(d){this.a=d},
cPI:function cPI(d){this.a=d},
cPJ:function cPJ(d){this.a=d},
cPK:function cPK(d){this.a=d},
cPB:function cPB(d){this.a=d},
cPC:function cPC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cPv:function cPv(d){this.a=d},
cQt:function cQt(d){this.a=d},
cQu:function cQu(d){this.a=d},
cQv:function cQv(d){this.a=d},
cQw:function cQw(d){this.a=d},
cQx:function cQx(d){this.a=d},
cQz:function cQz(d,e,f){this.a=d
this.b=e
this.c=f},
cQs:function cQs(d,e){this.a=d
this.b=e},
cQr:function cQr(d){this.a=d},
cQy:function cQy(d){this.a=d},
SA:function SA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1O:function b1O(){this.d=""
this.c=this.a=null},
dG2:function dG2(d){this.a=d},
dG3:function dG3(d){this.a=d},
dG4:function dG4(d){this.a=d},
dG1:function dG1(d,e){this.a=d
this.b=e},
dG5:function dG5(d,e){this.a=d
this.b=e},
dG0:function dG0(d,e){this.a=d
this.b=e},
csn(d){var x,w,v,u=y.Q,t=A.I(A.h4(d,0,y.A),u)
C.c.bg(t,new B.cso())
x=A.J(y.K,y.S)
for(u=A.h4(t,0,u),t=J.af(u.a),u=u.b,w=new A.fR(t,u);w.t();){v=w.c
v=v>=0?new A.W(u+v,t.gC(t)):A.ay(A.d7())
x.n(0,v.b.b.a,v.a)}return x},
tr:function tr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
abi:function abi(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aTF:function aTF(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cso:function cso(){},
csq:function csq(d){this.a=d},
csp:function csp(d){this.a=d},
alH:function alH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aTE:function aTE(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.r=!1
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
csm:function csm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
at3:function at3(){}},D,A0,A1,K,A2,A3,A4,A5,A6,A7,A8,N,A9,Aa,Ab,O,P,Ac,Q,Ad,Ae,Af,L,Ag,Ah,R
J=c[1]
A=c[0]
C=c[2]
S=c[314]
H=c[402]
G=c[336]
T=c[408]
U=c[306]
M=c[310]
V=c[899]
W=c[220]
F=c[1110]
I=c[1111]
E=c[249]
X=c[1096]
Y=c[1112]
Z=c[1113]
A_=c[431]
B=a.updateHolder(c[121],B)
D=c[1109]
A0=c[328]
A1=c[239]
K=c[321]
A2=c[655]
A3=c[354]
A4=c[415]
A5=c[320]
A6=c[319]
A7=c[318]
A8=c[313]
N=c[330]
A9=c[875]
Aa=c[942]
Ab=c[344]
O=c[353]
P=c[469]
Ac=c[666]
Q=c[260]
Ad=c[80]
Ae=c[233]
Af=c[79]
L=c[322]
Ag=c[444]
Ah=c[902]
R=c[410]
B.aAt.prototype={}
B.aGD.prototype={
A(d){var x,w,v,u,t=null,s=A.a([],y.I)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
s.push(new B.tr(u.a,u.b,u.c,t,!1))}return new B.abi(s,62,6,18,t,t,t,P.dh,t)},
gdz(){return P.dh}}
B.Gp.prototype={
J(){return new B.apc(L.bc,L.bc,C.t,A.J(y.N,y.D))}}
B.apc.prototype={
gaNm(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
a2(){this.a7()
this.DC()},
DC(){return this.bmd()},
bmd(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$DC=A.i(function(d,a0){if(d===1)return A.j(a0,w)
for(;;)switch(x){case 0:g={}
x=3
return A.b(A.bi(),$async$DC)
case 3:f=a0
if(J.bB(u.f)){t=A.bh(J.r(f.a,"simulados_catalogo_cache_v2_reais"))
if(t!=null&&t.length!==0)try{r=J.fs(y.j.a(C.R.bw(0,t,null)),y.f)
r=A.eO(r,new B.cQ3(),r.$ti.i("M.E"),y.P)
q=A.N(r).i("X<M.E>")
p=A.I(new A.X(r,B.eeE(),q),q.i("M.E"))
s=p
if(J.am(s)!==0&&u.c!=null)u.l(new B.cQ4(u,s))}catch(e){}}n=u.gaNm()
g.a=u.f
r=y.t
m=g.b=A.a([],r)
x=n!=null?4:6
break
case 4:q=n.gaP().e.a
q=q==null?null:q.r
l=q==null?null:q.a
x=7
return A.b(A.e_(A.a([new B.cQ5(n).$0(),new B.cQ6(l,n).$0()],y.G),!1,y.X),$async$DC)
case 7:k=a0
q=J.Q(k)
j=y.v.a(q.h(k,0))
x=j!=null&&J.c_(j)?8:9
break
case 8:g.a=j
x=10
return A.b(f.aN("String","simulados_catalogo_cache_v2_reais",C.R.bo(j,null)),$async$DC)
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
case 5:if(J.bB(q)){h=A.ej(J.r(f.a,"simulados_resolvidos_local"))
if(h==null)h=0
if(h>0){g.b=A.a([A.a7(["total_questoes",0,"acertos",0,"local",h],y.N,y.z)],r)
u.z=u.y=u.x=null}}if(u.c==null){x=1
break}u.l(new B.cQ7(g,u))
case 1:return A.k(v,w)}})
return A.l($async$DC,w)},
bO9(d){return B.oL(J.r(d,"questoes_count"))},
gaLu(){var x=this.x
return x==null?J.k1(this.r,0,new B.cQp()):x},
gaml(){var x=this.y
return x==null?J.k1(this.r,0,new B.cPX()):x},
ga1E(){var x=this.z
return x==null?J.k1(this.r,0,new B.cQ8()):x},
bDV(){var x,w,v,u,t,s,r=this,q=r.Q,p=r.f
if(q===p)return
r.Q=p
q=A.a([],y.s)
for(p=J.af(r.f);p.t();){x=p.gC(p)
w=B.avR(x)
v=J.Q(x)
u=v.h(x,"titulo")
u=u==null?null:C.b.p(J.a_(u))
if(u==null)u=""
t=B.avd(x)
s=B.auT(x)
x=v.h(x,"year")
x=x==null?null:C.b.p(J.a_(x))
if(x==null)x=""
q.push(E.i4((w+" "+u+" "+t+" "+s+" "+x).toLowerCase()))}r.as=q
r.at.a9(0)
r.ax=null},
qX(d,e,f){return this.bD6(d,e,f)},
amm(d){return this.qX(C.t,d,null)},
bD6(b6,b7,b8){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$qX=A.i(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}A.wp()
r.l(new B.cQg(r))
u=4
a1={}
a2=y.M
a1.a=A.a([],a2)
q=r.gaNm()
x=q!=null&&b7!=null?7:8
break
case 7:a3=J.Q(b7)
p=B.kZ(a3.h(b7,"fonte_tipo"))==="questoes"
o=B.oL(a3.h(b7,"questoes_count"))
a4=b8==null
if(a4)a5=o>0?o:500
else a5=b8
n=a5
m=C.m.K(C.k.eu(n/500),1,10)
l=A.a([],y.J)
for(k=0;k<m;++k)if(p){a6=q.a1("questoes").av(0,"id, enunciado, alt_a, alt_b, alt_c, alt_d, alt_e, gabarito_oficial, gabarito_comentado, comentario_ia, disciplina, assunto, tema_central, ano, banca, cargo, prova, texto_associado, imagem_url").a8("ativo",!0)
a7=a6.ez(a6.eB("origem_conteudo","in.("+a6.o9(["concursos","policiais"])+")"))
a8=A.fC("supabase.postgrest")
a9=a3.h(b7,"prova_chave")
a9=a9==null?null:C.b.p(J.a_(a9))
if(a9==null)a9=""
a9=new A.iA(a7.a,a7.b,a8,a6.$ti).a8("prova",a9)
a6=a3.h(b7,"year")
if(typeof a6=="number")a6=C.k.ab(a6)
else{a6=a6==null?null:C.b.p(J.a_(a6))
a6=A.ba(a6==null?"":a6,null)
if(a6==null)a6=0}a6=a9.a8("ano",a6)
a9=a3.h(b7,"cargo_original")
a7=a9==null?null:C.b.p(J.a_(a9))
a6=a6.a8("cargo",a7==null?"":a7)
a7=a3.h(b7,"banca")
a7=a7==null?null:C.b.p(J.a_(a7))
J.b6(l,a6.a8("banca",a7==null?"":a7).bi(0,"id",!0).cO(k*500,k*500+499))}else J.b6(l,q.a1("simulado_questions").av(0,"id, text, options, correct_comment, incorrect_comment, image_url, disciplina, assunto, gabarito, numero_questao, base_legal, topico").a8("simulado_id",a3.h(b7,"id")).bi(0,"numero_questao",!0).cO(k*500,k*500+499))
x=9
return A.b(A.e_(l,!1,y.D),$async$qX)
case 9:j=c0
i=A.a([],a2)
for(l=J.af(j),a2=y.f,a3=y.Y;l.t();){h=l.gC(l)
a6=J.fs(h,a2)
a6=A.eO(a6,new B.cQh(),a6.$ti.i("M.E"),a3)
a7=A.N(a6).i("X<M.E>")
J.e0(i,new A.X(new A.X(a6,new B.cQi(),a7),new B.cQj(b6),a7.i("X<M.E>")))}b0=i
a1.a=b0
if(!a4&&J.am(b0)>b8)a1.a=J.qR(a1.a,b8).bx(0)
case 8:x=J.bB(a1.a)&&b7==null?10:11
break
case 10:r.a.toString
b5=a1
x=12
return A.b(new Q.FB().mi(Ad.wm(C.cX,null,null,null,C.t,C.t,b6,!0,null,null,null,C.t,"sortear",!1,b8==null?20:b8,!1,C.t,C.t)),$async$qX)
case 12:b5.a=c0
case 11:if(r.c==null){s=[1]
x=5
break}if(J.bB(a1.a)){r.c.a0(y.q).f.aR(D.dX0)
s=[1]
x=5
break}x=13
return A.b(A.bi(),$async$qX)
case 13:g=c0
l=A.ej(J.r(g.a,"simulados_resolvidos_local"))
if(l==null)l=0
x=14
return A.b(g.aN("Int","simulados_resolvidos_local",l+1),$async$qX)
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
if(B.kZ(i?null:J.r(b7,"fonte_tipo"))==="questoes")i=null
else i=i?null:J.r(b7,"id")
x=21
return A.b(l.eP(0,A.a7(["user_id",f,"simulado_id",i,"total_questoes",J.am(a1.a),"acertos",0,"status","em_andamento","started_at",new A.aD(Date.now(),0,!1).ce()],y.N,y.z)),$async$qX)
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
return A.b(A.ag(l,!1).al(A.bm(new B.cQk(a1,r,b7),null,y.z)),$async$qX)
case 22:x=23
return A.b(r.DC(),$async$qX)
case 23:s.push(6)
x=5
break
case 4:u=3
b4=t.pop()
a0=A.a2(b4)
l=r.c
if(l!=null)l.a0(y.q).f.aR(A.cX(null,null,null,null,null,C.u,null,A.d("N\xe3o carregou o simulado agora. "+A.n(a0),null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cQl(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qX,w)},
amD(d,e,f){var x=null,w=y.p
return A.a1(A.aG(!1,x,!0,new A.B(C.pd,A.w(A.a([A.G(A.a([A.d(d,x,x,x,x,x,F.Va,x,x,x),F.Pk],w),C.i,x,C.ap,C.e,0,x),A.d(e,x,x,x,x,x,C.hn,x,x,x)],w),C.i,x,C.d,C.e,0,C.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x),1)},
bTI(){var x=this,w=null,v=y.p,u=A.a([A.cO(0,new A.bL(C.aE,w,w,A.r7(C.v,A.e1("assets/images/praticar/praticar-simulados.webp",C.b2,w,360,w,w,new B.cQb(),!1,C.b5,C.cT,!0,w,w,w,w,w),w,0.44),w),w,0,0,0),new A.B(F.Nv,A.G(A.a([D.dUO,C.cd,D.bbm],v),C.i,w,C.d,C.e,0,w),w)],v),t=x.amD("SIMULADOS",""+J.am(x.f),new B.cQc(x)),s=x.w
s=s===0?"\u2014":B.ebU(s)
return A.v(w,A.w(A.a([new A.aL(C.Q,w,C.X,C.u,u,w),A.v(w,A.G(A.a([t,x.amD("QUEST\xd5ES",s,new B.cQd(x)),x.amD("RESOLVIDOS",""+x.gaLu(),new B.cQe(x))],v),C.i,w,C.d,C.e,0,w),C.h,w,w,F.KQ,w,w,w,w,w,w,w,w)],v),C.i,w,C.d,C.e,0,C.j),C.h,w,w,D.aLR,w,w,w,w,w,w,w,w)},
a5q(d,e,f,g){return new W.Wa(e,A.an(f,C.ll,null,null,null,28),g,new A.z("simulado-atalho-"+d,y.O))},
bvE(d,e){var x=null,w=this.c
w.toString
A.dL(D.aZc,x,new B.cQa(e,d),x,w,!0,!0,!0,A_.dK,x,x,!1,!1,y.H)},
aJk(d,e,f,g){var x=this.c
x.toString
return A.ag(x,!1).al(A.bm(new B.cQn(d,e,f,g),null,y.z))},
aeD(){var x=this.f
this.aJk("PROVAS OFICIAIS","Buscar por cargo, t\xedtulo, \xf3rg\xe3o, banca ou ano","simulado-provas-busca",new B.cPW(this,x))},
aKj(d){return A.eU(J.bN(this.f,new B.cQo(d)))},
aOP(d){var x,w="total_questoes",v=this.aKj(d)
if(v!=null)return B.avR(v)
x=J.Q(d)
return B.oL(x.h(d,w))===0?"Simulado resolvido neste aparelho":""+B.oL(x.h(d,"acertos"))+" de "+B.oL(x.h(d,w))+" acertos"},
aO5(d){var x,w="total_questoes",v=J.Q(d)
if(B.kZ(v.h(d,"status"))==="em_andamento")x="Em andamento, toque para retomar a edi\xe7\xe3o"
else x=B.kZ(v.h(d,"status")).length===0?"Sess\xe3o salva":"Finalizado"
if(B.oL(v.h(d,w))===0)return x
return x+" \xb7 "+B.oL(v.h(d,"acertos"))+" de "+B.oL(v.h(d,w))+" acertos"},
bCG(d){var x,w,v,u,t=E.i4(d),s=A.a([],y.t)
for(x=J.af(this.r),w=t.length!==0;x.t();){v=x.gC(x)
if(w){u=E.i4(this.aOP(v)+" "+this.aO5(v))
u=A.dg(u,t,0)}else u=!0
if(u)s.push(v)}return s},
bW0(d,e){var x=null,w=A.q(18),v=C.f.j(0.04),u=A.d(this.aOP(d),x,x,x,x,x,C.bj,x,x,x)
return new A.B(C.bk,A.ix(!1,x,x,x,!0,x,x,x,!0,x,x,D.bvJ,x,x,x,x,new B.cQq(this,d,e),!1,x,x,new A.bj(w,C.bo),x,x,A.d(this.aO5(d),x,x,x,x,x,x,x,x,x),v,u,C.kR,x),x)},
bYR(d,e){var x,w
if(J.c_(this.r))x="Nenhuma sess\xe3o encontrada para essa busca."
else switch(d){case"revisao":x="Nenhum simulado para revisar ainda. Inicie um simulado e ele aparece aqui para retomar."
break
case"desempenho":x="Nenhuma quest\xe3o de simulado respondida ainda. Seu desempenho aparece aqui depois do primeiro simulado."
break
default:x="Nenhuma sess\xe3o salva ainda. Inicie um simulado para ela aparecer aqui."
break}switch(d){case"revisao":w=Aa.yU
break
case"desempenho":w=C.f7
break
default:w=C.e6
break}return new E.lf(x,w,null)},
a5p(d){var x
switch(d){case"desempenho":x=D.dKd
break
case"revisao":x=D.dJa
break
default:x=D.dIJ
break}this.aJk(x.a,x.b,x.c,new B.cPS(this,d))},
be_(){var x,w,v,u={},t=y.N,s=A.J(t,y.D)
for(x=J.af(this.f);x.t();){w=x.gC(x)
v=B.avd(w).length===0?"Geral":B.avd(w)
J.b6(s.bl(0,v,new B.cPL()),w)}u.a=s.a===0?"":new A.bo(s,s.$ti.i("bo<1>")).gN(0)
u.b=null
u.c=!1
u.d=null
this.bvE(new A.lC(new B.cPM(u,this,s,A.ar(t)),null),"Filtro R\xe1pido de Simulados")},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eX(X.Gh,C.L,j,!0,0,j,j,A.fc(j,new B.cQt(d)),64,j,D.eo0,j)
if(k.d)x=Ab.fM
else{x=k.bTI()
w=C.y.j(0.6)
v=A.q(24)
u=A.ai(C.a0,1)
t=y.p
s=A.G(A.a([A.v(j,j,C.h,j,j,new A.t(C.cA,j,j,A.q(99),j,j,C.l),j,22,j,j,j,j,j,4),C.ae,D.ekE],t),C.i,j,C.d,C.e,0,j)
r=A.c1(C.cA,j,j,j,j,j,j,j,j,j,new A.bj(A.q(16),C.A),j,j,j)
q=k.e
p=q?j:k.gbdZ()
w=A.a([A.v(j,A.w(A.a([s,C.ai,D.dl2,C.J,new A.aa(1/0,60,K.de(I.a4y,D.fkc,A.d(q?"Carregando":"Filtro R\xe1pido",j,j,j,j,j,R.jT,j,j,j),p,r),j)],t),C.n,j,C.d,C.e,0,C.j),C.h,j,j,new A.t(w,j,u,v,j,j,C.l),j,j,j,j,C.an,j,j,j),C.J,A.G(A.a([k.a5q("historico","Hist\xf3rico",C.e6,new B.cQu(k)),k.a5q("provas","Provas Oficiais",C.pn,new B.cQv(k)),k.a5q("revisao","Revis\xe3o",C.yM,new B.cQw(k)),k.a5q("desempenho","Desempenho",I.a39,new B.cQx(k))],t),C.i,j,C.d,C.e,0,j),C.iC,A.G(A.a([A.v(j,j,C.h,j,j,new A.t(C.cA,j,j,A.q(99),j,j,C.l),j,16,j,j,j,j,j,4),C.ae,D.efY],t),C.i,j,C.d,C.e,0,j),C.z],t)
if(J.bB(k.f))w.push(D.eg8)
else{k.bDV()
v=k.ax
if(v==null)v=k.ax=B.f2G(k.f)
v=new A.bx(v,A.N(v).i("bx<1,2>")).gT(0)
u=y.O
while(v.t()){o=v.d
s=o.a
r=new A.ao(16,16)
q=new A.ao(16,16)
n=new A.av(C.a0,1,C.B,-1)
p=A.d(s,j,j,j,j,j,C.dp,j,j,j)
m=o.b
l=J.Q(m)
w.push(new A.B(C.bk,A.aG(!1,new A.aB(r,r,r,r),!0,A.v(j,A.G(A.a([D.byp,C.cd,new A.aN(1,C.O,A.w(A.a([p,C.cu,A.d(""+l.gD(m)+" simulados \u2022 "+B.ebU(l.bZ(m,0,new B.cQy(k)))+" quest\xf5es",j,j,j,j,j,D.Jo,j,j,j)],t),C.n,j,C.d,C.e,0,C.j),j),D.ev1,C.lv],t),C.i,j,C.d,C.e,0,j),C.h,j,j,new A.t(C.y,j,new A.br(n,n,n,n),new A.aB(q,q,q,q),j,j,C.l),j,j,j,j,C.ac,j,j,j),j,!0,j,j,j,j,new A.z("simulado-cargo-card-"+s,u),j,j,j,j,j,j,new B.cQz(k,d,o),j,j,j,j,j,j,j),j))}}x=A.bw(!0,j,A.a([x,new A.B(D.b6y,A.w(w,C.as,j,C.d,C.e,0,C.j),j)],t),j,j,C.W,j,j,C.C,!1)}return A.bE(i,C.L,A.aQ(new A.b8(N.kq,x,j),j,j,j),j,j,j)}}
B.SA.prototype={
J(){return new B.b1O()},
cfO(d){return this.e.$1(d)},
c09(d){return this.f.$1(d)}}
B.b1O.prototype={
A(d){var x,w,v,u=this,t=null,s=u.d,r=u.a
if(s.length===0)x=r.d
else{s=J.bN(r.d,new B.dG2(u))
x=A.I(s,s.$ti.i("M.E"))}s=M.dT(d)?64:t
r=M.dT(d)?A.fc(t,new B.dG3(d)):t
s=A.eX(t,C.L,t,!0,0,t,t,r,s,t,A.d(u.a.c.toUpperCase(),t,t,t,t,t,D.edQ,t,t,t),t)
r=C.f.j(0.05)
r=A.d3(t,C.t,!1,t,!0,C.u,t,A.d5(),t,t,t,t,t,t,2,A.eq(t,new A.ce(4,A.q(14),C.bo),t,t,t,t,t,t,!0,new A.ce(4,A.q(14),C.bo),t,t,t,t,t,r,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,"Buscar simulado, edi\xe7\xe3o ou ano...",t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.vc,t,t,t,t,t,t,t,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,t,C.aT,t,t,t,D.fgS,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dG4(u),t,t,t,!1,t,t,!1,t,!0,t,C.an,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.ah,t,C.b1,t,t,t,t)
w=J.Q(x)
v=A.d(""+w.gD(x)+" simulados de "+u.a.c,t,t,t,t,t,G.bf,t,t,t)
return A.bE(s,C.L,A.aQ(new A.b8(N.kq,A.w(A.a([new A.B(D.b6u,r,t),new A.B(D.b6p,new A.bL(C.a2,t,t,v,t),t),A.a1(w.gae(x)?D.aRW:A.jR(!0,t,t,new B.dG5(u,x),w.gD(x),t,t,t,D.b6z,t,t,C.C),1)],y.p),C.i,t,C.d,C.e,0,C.j),t),t,t,t),t,t,t)}}
B.tr.prototype={
gbJ(d){return this.b}}
B.abi.prototype={
J(){return new B.aTF(A.J(y.K,y.S))}}
B.aTF.prototype={
ga4y(){var x=this.d
return x===$?this.d=B.csn(this.a.c):x},
aI(d){var x,w,v,u,t,s,r,q=this
q.aT(d)
x=B.csn(q.a.c)
w=A.N(x).i("bx<1,2>")
if(new A.bx(x,w).cH(0,new B.csq(q))&&x.a===q.ga4y().a)return
v=A.J(y.K,y.S)
for(w=new A.bx(x,w).gT(0);w.t();){u=w.d
t=u.a
s=q.d
r=(s===$?q.d=B.csn(q.a.c):s).h(0,t)
if(r==null)r=u.b
v.n(0,t,r-u.b)}q.e=v
q.d=x},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.d+k.e
k=A.I(k.c,y.A)
C.c.bg(k,new B.csp(m))
x=m.a
x=Math.max(0,x.c.length*j-x.e)
w=A.a([],y.p)
for(v=k.length,u=y.E,t=0;t<k.length;k.length===v||(0,A.K)(k),++t){s=k[t]
r=s.a
q=m.a
p=q.d
o=m.d
q=(o===$?m.d=B.csn(q.c):o).h(0,r)
q.toString
n=m.a
n.toString
w.push(new A.dC(0,0,0,l,l,p,new B.alH(s,q,j,n,l),new A.z(r,u)))}return new A.aa(l,x,new A.aL(C.Q,l,C.X,C.h,w,l),l)}}
B.alH.prototype={
J(){return new B.aTE(A.ar(y.y),null,1,!1)}}
B.aTE.prototype={
ga3C(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,w.a.f.y,null,1,1,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
ga31(){var x,w=this.e
if(w===$){x=this.a
w=this.e=x.d*x.e}return w},
gaIN(){var x=this.f
return x===$?this.f=this.a.c.c:x},
aI(d){var x,w,v,u,t=this
t.aT(d)
x=d.d
w=t.a
if(x===w.d&&d.c.c===w.c.c&&d.e===w.e)return
w=t.ga3C()
v=w.x
v===$&&A.e()
u=t.r?D.a5w:new A.cx(Math.min(0.42,0.14+0.07*x),1,H.dH)
t.e=t.ga31()+(x*d.e-t.ga31())*u.aa(0,v)
t.f=d.c.c
v=t.a
t.r=v.d<x
w.e=v.f.y
v=t.c
v.toString
U.or(v,w)},
m(){this.ga3C().m()
this.b9W()},
A(d){var x=null,w=A.aw(d).ax,v=this.a,u=v.f,t=v.c,s=w.k2
v=v.d
return A.b5(x,x,x,A.cU(this.ga3C(),new B.csm(this,t,s,u,w.k3),x,x),!1,x,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,""+(v+1)+". "+t.b,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.S,""+t.c+" points")}}
B.at3.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=A5.fo(x)
x=t.c
x.toString
w=A6.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(h7)","p(U<c,@>)","~()","h7(U<@,@>)","uA(A)","nH(A)","SA(A)","p(+(p,tr),+(p,tr))","p(tr,tr)","C(U<c,@>)"])
B.dQo.prototype={
$1(d){return A.n(d.h(0,1))+"."},
$S:14}
B.e5d.prototype={
$1(d){return C.b.p(d).length!==0},
$S:1}
B.e5e.prototype={
$1(d){return C.b.p(d)!==this.a},
$S:1}
B.dVa.prototype={
$0(){return A.a([],y.t)},
$S:635}
B.dVb.prototype={
$2(d,e){return C.m.ac(J.am(e.b),J.am(d.b))},
$S:1623}
B.cQ3.prototype={
$1(d){return A.bQ(d,y.N,y.z)},
$S:45}
B.cQ4.prototype={
$0(){var x=this.a,w=this.b
x.f=w
x.w=C.c.bZ(w,0,new B.cQ2())
x.d=!1},
$S:0}
B.cQ2.prototype={
$2(d,e){return d+B.oL(J.r(e,"questoes_count"))},
$S:82}
B.cQ5.prototype={
$0(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.rO("simulados_catalogo",y.z),$async$$0)
case 7:r=e
o=J.fs(y.j.a(r),y.f)
o=A.eO(o,new B.cQ1(),o.$ti.i("M.E"),y.P)
o=A.I(o,A.N(o).i("M.E"))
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
$S:1624}
B.cQ1.prototype={
$1(d){return A.bQ(d,y.N,y.z)},
$S:45}
B.cQ6.prototype={
$0(){var x=0,w=A.m(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:i=s.a
if(i==null){v=null
x=1
break}u=4
m=s.b
x=7
return A.b(A.e_(A.a([m.a1("user_simulados_historico").l0(0,C.k5).a8("user_id",i),A.h9(new B.cPZ(m,i),null,1000)],y.G),!1,y.X),$async$$0)
case 7:r=e
q=y.D.a(J.r(r,1))
i=J.bN(q,B.eeE())
i=A.kb(i,50,i.$ti.i("M.E"))
l=A.I(i,A.N(i).i("M.E"))
p=l
i=A.ef(J.r(r,0))
m=J.k1(q,0,new B.cQ_())
k=J.k1(q,0,new B.cQ0())
v=new A.aYp([m,k,p,i])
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
$S:1625}
B.cPZ.prototype={
$2(d,e){return this.a.a1("user_simulados_historico").av(0,"simulado_id, total_questoes, acertos, status, started_at").a8("user_id",this.b).bi(0,"started_at",!1).bi(0,"simulado_id",!1).cO(d,e)},
$S:28}
B.cQ_.prototype={
$2(d,e){return d+B.oL(J.r(e,"acertos"))},
$S:82}
B.cQ0.prototype={
$2(d,e){return d+B.oL(J.r(e,"total_questoes"))},
$S:82}
B.cQ7.prototype={
$0(){var x=this.b,w=this.a,v=w.a
x.f=v
x.r=w.b
x.w=J.k1(v,0,new B.cPY())
x.d=!1},
$S:0}
B.cPY.prototype={
$2(d,e){return d+B.oL(J.r(e,"questoes_count"))},
$S:82}
B.cQp.prototype={
$2(d,e){var x=J.Q(e)
return d+(B.oL(x.h(e,"local"))>0?B.oL(x.h(e,"local")):1)},
$S:82}
B.cPX.prototype={
$2(d,e){return d+B.oL(J.r(e,"acertos"))},
$S:82}
B.cQ8.prototype={
$2(d,e){return d+B.oL(J.r(e,"total_questoes"))},
$S:82}
B.cQg.prototype={
$0(){return this.a.e=!0},
$S:0}
B.cQh.prototype={
$1(d){var x,w="gabarito_oficial",v=A.bQ(d,y.N,y.z)
if(B.kZ(J.r(v,"alt_a")).toLowerCase()==="certo"&&B.kZ(J.r(v,"alt_b")).toLowerCase()==="errado"){x=B.kZ(J.r(v,w)).toLowerCase()
if(J.E(x,"c"))J.bn(v,w,"a")
if(J.E(x,"e"))J.bn(v,w,"b")}return Q.e96(v)},
$S:z+3}
B.cQi.prototype={
$1(d){return d.gqg()&&d.c.W(0,d.d)},
$S:z+0}
B.cQj.prototype={
$1(d){var x=this.a
return x.length===0||C.c.aO(x,new B.cQf(d))},
$S:z+0}
B.cQf.prototype={
$1(d){return C.b.k(B.kZ(this.a.e).toLowerCase(),C.b.cF(d.toLowerCase(),"direito ",""))},
$S:1}
B.cQk.prototype={
$1(d){var x="Simulado",w=this.c
w=w==null?x:B.avR(w)
this.b.a.toString
return Ae.az1(!1,C.cA,Af.bXv(null,null,null,0,this.a.a,!1,!0,!0,C.cz,w),x)},
$S:z+4}
B.cQl.prototype={
$0(){return this.a.e=!1},
$S:0}
B.cQb.prototype={
$3(d,e,f){return C.ba},
$S:70}
B.cQc.prototype={
$0(){return this.a.aeD()},
$S:0}
B.cQd.prototype={
$0(){return this.a.aeD()},
$S:0}
B.cQe.prototype={
$0(){return this.a.a5p("historico")},
$S:0}
B.cQa.prototype={
$1(d){var x=null,w=y.p
return A.cp(!0,new A.b8(new A.aF(0,1/0,0,A.ad(d,C.Y,y.w).w.a.b*0.9),A.w(A.a([new A.B(Ac.a1D,A.G(A.a([A.v(x,x,C.h,x,x,new A.t(C.cA,x,x,A.q(99),x,x,C.l),x,18,x,x,x,x,x,4),C.ae,A.a1(A.d(this.a,x,x,x,x,x,R.jT,x,x,x),1),A.be(x,x,x,x,C.hC,x,x,new B.cQ9(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),new A.bS(1,C.aq,this.b,x)],w),C.as,x,C.d,C.F,0,C.j),x),C.W,!0)},
$S:59}
B.cQ9.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cQn.prototype={
$1(d){var x=this
return new E.nH(x.a,x.b,new A.z(x.c,y.O),C.L,new B.cQm(x.d),null)},
$S:z+5}
B.cQm.prototype={
$3(d,e,f){return this.a.$2(e,f)},
$C:"$3",
$R:3,
$S:141}
B.cPW.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=this.a,k=J.d0(m),j=k.eq(m,new B.cPT(l,E.i4(d))),i=A.I(j,j.$ti.i("M.E"))
j=y.p
x=A.a([D.eu1,C.Z,A.d("Mostrando "+i.length+" de "+k.gD(m)+" provas oficiais",n,n,n,n,n,A0.kn,n,n,n),C.z],j)
w=i.length
if(w===0)x.push(new E.lf(k.gae(m)?"Nenhuma prova oficial cadastrada no banco novo ainda.":"Nenhuma prova encontrada para essa busca.",C.pn,n))
else for(m=y.O,v=0;v<i.length;i.length===w||(0,A.K)(i),++v){u=i[v]
k=C.f.j(0.04)
t=new A.ao(18,18)
s=new A.av(C.a0,1,C.B,-1)
r=J.Q(u)
q=r.h(u,"questoes_count")
if(typeof q=="number")q=C.k.ab(q)
else{q=q==null?n:C.b.p(J.a_(q))
q=A.ba(q==null?"":q,n)
if(q==null)q=0}q=A.a([new A.aN(1,C.O,A.w(A.a([A.d(B.evJ(u,q),n,n,n,n,n,D.e89,n,n,n),C.aa,A.d(B.avR(u),n,n,n,n,n,D.ea9,n,n,n)],j),C.n,n,C.d,C.e,0,C.j),n)],j)
p=r.h(u,"gabarito_url")
p=p==null?n:C.b.p(J.a_(p))
if(C.b.R(p==null?"":p,"http"))q.push(A.be(n,n,n,n,D.bwZ,n,n,new B.cPU(u),n,n,n,"Gabarito PDF",n))
r=A.n(r.h(u,"id"))
p=new A.ao(10,10)
p=A.c1(C.cA,n,n,n,n,n,n,n,n,n,new A.bj(new A.aB(p,p,p,p),C.A),n,n,n)
o=l.e?n:new B.cPV(l,u,e)
q.push(K.de(D.bAb,new A.z("simulado-iniciar-"+r,m),D.eg0,o,p))
x.push(new A.B(C.bk,A.v(n,A.G(q,C.i,n,C.d,C.e,0,n),C.h,n,n,new A.t(k,n,new A.br(s,s,s,s),new A.aB(t,t,t,t),n,n,C.l),n,n,n,n,C.b7,n,n,n),n))}return A.bw(!0,n,x,n,n,D.a1K,n,n,C.C,!1)},
$S:129}
B.cPT.prototype={
$1(d){var x,w,v=this.b
if(v.length!==0){x=$.eBK()
A.h2(d)
w=x.a.get(d)
if(w==null){w=E.i4(B.ev6(d))
x.n(0,d,w)
x=w}else x=w
v=C.b.k(x,v)}else v=!0
return v},
$S:16}
B.cPU.prototype={
$0(){return A.ji(A.di(B.kZ(J.r(this.a,"gabarito_url")),0,null),C.ei,null)},
$S:0}
B.cPV.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.amm(v.b)
t=v.c
t.$0()
x=2
return A.b(u,$async$$0)
case 2:t.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
B.cQo.prototype={
$1(d){return B.kZ(J.r(d,"id"))===B.kZ(J.r(this.a,"simulado_id"))},
$S:16}
B.cQq.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.aKj(u.b)
if(r==null){x=1
break}t=s.amm(r)
s=u.c
s.$0()
x=3
return A.b(t,$async$$0)
case 3:s.$0()
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:2}
B.cPS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m="simulado_id",l=this.a,k=l.bCG(d),j=this.b,i=j==="revisao"
if(i){x=A.a3(k).i("X<1>")
w=A.I(new A.X(k,new B.cPP(),x),y.P)
C.c.v(w,new A.X(k,new B.cPQ(),x))
k=w}x=y.p
w=A.a([],x)
if(j==="desempenho"){i=A.q(24)
v=A.d(""+(l.ga1E()===0?0:C.k.a6(l.gaml()*100/l.ga1E()))+"%",n,n,n,n,n,D.e0v,n,n,n)
i=A.a([A.v(n,A.w(A.a([Y.ayN,v,C.ai,A.d(l.ga1E()===0?"Nenhuma quest\xe3o de simulado respondida ainda.":""+l.gaml()+" acertos em "+l.ga1E()+" quest\xf5es, em "+l.gaLu()+" simulados.",n,n,n,n,n,C.j8,n,n,n)],x),C.n,n,C.d,C.e,0,C.j),C.h,n,n,new A.t(n,n,n,i,n,D.c48,C.l),n,n,n,n,C.an,n,n,n),C.bx,A1.axr(l.gaml(),50)],x)
if(J.c_(l.r)){v=A.a([],y.F)
u=A.I(l.r,y.P)
C.c.bg(u,new B.cPR())
u=A.bV(u,0,A.cv(5,"count",y.S),A.a3(u).c)
t=u.$ti
u=new A.b9(u,u.gD(0),t.i("b9<at.E>"))
t=t.i("at.E")
while(u.t()){s=u.d
if(s==null)s=t.a(s)
r=J.Q(s)
q=A.n(r.h(s,m))
p=A.n(r.h(s,m))
s=r.h(s,"acertos")
if(typeof s=="number")s=C.k.ab(s)
else{s=s==null?n:C.b.p(J.a_(s))
s=A.ba(s==null?"":s,n)
if(s==null)s=0}v.push(new B.aAt(q,p,s))}C.c.v(i,A.a([C.bx,new B.aGD(v,n)],x))}i.push(C.bx)
i.push(D.ej_)
i.push(C.z)
C.c.v(w,i)}else if(i)C.c.v(w,A.a([D.euK,C.a8],x))
else C.c.v(w,A.a([D.eoQ,C.a8],x))
i=k.length
if(i===0)w.push(l.bYR(j,d))
else for(o=0;o<k.length;k.length===i||(0,A.K)(k),++o)w.push(l.bW0(k[o],e))
return A.bw(!0,n,w,n,n,D.a1K,n,n,C.C,!1)},
$S:129}
B.cPP.prototype={
$1(d){return B.kZ(J.r(d,"status"))==="em_andamento"},
$S:16}
B.cPQ.prototype={
$1(d){return B.kZ(J.r(d,"status"))!=="em_andamento"},
$S:16}
B.cPR.prototype={
$2(d,e){return C.m.ac(B.oL(J.r(e,"acertos")),B.oL(J.r(d,"acertos")))},
$S:102}
B.cPL.prototype={
$0(){return A.a([],y.t)},
$S:635}
B.cPM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n="Mais Recente (Recomendado)",m=p.c,l=p.a,k=m.h(0,l.a)
if(k==null)k=L.bc
x=J.d0(k)
w=x.e3(k,new B.cPy(),y.N).bI(0,new B.cPz())
w=A.ct(w,w.$ti.i("M.E"))
v=A.I(w,A.N(w).c)
C.c.bg(v,new B.cPA())
w=new B.cPO()
u=new B.cPN(e)
t=l.a
x=t.length===0?"Nenhuma prova cadastrada ainda":t+", "+x.gD(k)+" provas oficiais"
t=A.N(m).i("bo<1>")
m=A.I(new A.bo(m,t),t.i("M.E"))
m=w.$4(1,"Escolher Cargo",x,u.$3(m,new B.cPD(l),new B.cPE(l)))
x=l.b
if(x==null)x=n
t=A.a([n],y.s)
C.c.v(t,v)
t=w.$4(2,"Edi\xe7\xe3o / Ano da Prova",x,u.$3(t,new B.cPF(l),new B.cPG(l)))
x=p.d
s=x.a
s=s===0?"Todas as mat\xe9rias oficiais":""+s+" mat\xe9ria(s) selecionada(s)"
s=w.$4(3,"Disciplinas",s,u.$3(D.cma,x.gdW(x),new B.cPH(x)))
r=l.c?"Modo Estudo (Coment\xe1rios R\xe1pidos)":"Simulado Real (Tempo Oficial 5h)"
r=w.$4(4,"Modo de Prova",r,u.$3(D.cmu,new B.cPI(l),new B.cPJ(l)))
q=l.d
q=q==null?"Prova completa da edi\xe7\xe3o":A.n(q)+" quest\xf5es"
u=w.$4(5,"Quantidade",q,u.$3(D.ceI,new B.cPK(l),new B.cPB(l)))
q=A.c1(C.cA,o,o,o,o,o,o,o,o,o,new A.bj(A.q(16),C.A),o,o,o)
w=p.b
return A.bw(!0,o,A.a([D.eia,C.a8,m,t,s,r,u,new A.aa(o,56,K.de(Ag.kQ,D.fk7,D.es8,w.e?o:new B.cPC(l,w,k,d,x),q),o)],y.p),o,o,D.b8p,o,o,C.C,!0)},
$S:644}
B.cPy.prototype={
$1(d){return B.kZ(J.r(d,"year"))},
$S:76}
B.cPz.prototype={
$1(d){return d.length!==0},
$S:1}
B.cPA.prototype={
$2(d,e){return C.b.ac(e,d)},
$S:58}
B.cPO.prototype={
$4(d,e,f,g){var x=null,w=C.f.j(0.04),v=A.q(18),u=A.ai(C.a0,1),t=y.p
return A.v(x,A.w(A.a([A.G(A.a([A.v(C.v,A.d(""+d,x,x,x,x,x,C.lM,x,x,x),C.h,x,x,D.aL1,x,28,x,x,x,x,x,28),C.ae,A.a1(A.w(A.a([A.d(e,x,x,x,x,x,C.bj,x,x,x),A.d(f,x,x,x,x,x,G.bf,x,x,x)],t),C.n,x,C.d,C.e,0,C.j),1)],t),C.i,x,C.d,C.e,0,x),C.z,g],t),C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.t(w,x,u,v,x,x,C.l),x,x,x,C.cm,C.b7,x,x,x)},
$S:1627}
B.cPN.prototype={
$3(d,e,f){var x,w,v,u,t=null,s=A.a([],y.p)
for(x=d.length,w=this.a,v=0;v<d.length;d.length===x||(0,A.K)(d),++v){u=d[v]
s.push(A8.kn(t,t,A.d(u,t,t,t,t,t,t,t,t,t),t,t,new B.cPx(w,f,u),t,e.$1(u),C.cA,t,t,t))}return A.cF(C.aG,s,C.aX,t,8,8)},
$S:1628}
B.cPx.prototype={
$1(d){return this.a.$1(new B.cPw(this.b,this.c))},
$S:7}
B.cPw.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.cPD.prototype={
$1(d){return d===this.a.a},
$S:1}
B.cPE.prototype={
$1(d){var x=this.a
x.a=d
x.b=null},
$S:3}
B.cPF.prototype={
$1(d){var x=this.a.b
return d===(x==null?"Mais Recente (Recomendado)":x)},
$S:1}
B.cPG.prototype={
$1(d){var x=C.b.R(d,"Mais")?null:d
return this.a.b=x},
$S:3}
B.cPH.prototype={
$1(d){var x=this.a
return x.k(0,d)?x.H(0,d):x.E(0,d)},
$S:3}
B.cPI.prototype={
$1(d){return d==="Estudo"===this.a.c},
$S:1}
B.cPJ.prototype={
$1(d){return this.a.c=d==="Estudo"},
$S:3}
B.cPK.prototype={
$1(d){var x=this.a.d
x=x==null?null:C.m.q(x)
return d===(x==null?"Completa":x)},
$S:1}
B.cPB.prototype={
$1(d){return this.a.d=A.ba(d,null)},
$S:3}
B.cPC.prototype={
$0(){var x=this,w=x.c,v=x.a,u=A.eU(J.bN(w,new B.cPv(v)))
if(u==null)u=A.eU(w)
A.ag(x.d,!1).aK(null)
w=x.e
w=A.I(w,A.N(w).c)
x.b.qX(w,u,v.d)},
$S:0}
B.cPv.prototype={
$1(d){var x=this.a
return x.b==null||B.kZ(J.r(d,"year"))===x.b},
$S:16}
B.cQt.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.cQu.prototype={
$0(){return this.a.a5p("historico")},
$S:0}
B.cQv.prototype={
$0(){return this.a.aeD()},
$S:0}
B.cQw.prototype={
$0(){return this.a.a5p("revisao")},
$S:0}
B.cQx.prototype={
$0(){return this.a.a5p("desempenho")},
$S:0}
B.cQz.prototype={
$0(){return A.ag(this.b,!1).al(A.bm(new B.cQs(this.a,this.c),null,y.z))},
$S:0}
B.cQs.prototype={
$1(d){var x=this.b,w=this.a
return new B.SA(x.a,x.b,w.gbO8(),new B.cQr(w),null)},
$S:z+6}
B.cQr.prototype={
$1(d){return this.a.amm(d)},
$S:230}
B.cQy.prototype={
$2(d,e){return d+B.oL(J.r(e,"questoes_count"))},
$S:82}
B.dG2.prototype={
$1(d){return C.b.k(B.ev6(d),this.a.d.toLowerCase())},
$S:16}
B.dG3.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dG4.prototype={
$1(d){var x=this.a
return x.l(new B.dG1(x,d))},
$S:3}
B.dG1.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dG5.prototype={
$2(d,e){var x=null,w=J.r(this.b,e),v=A.n(J.r(w,"id")),u=A.q(16),t=this.a,s=A.q(16),r=A.ai(C.a0,1),q=y.p
return new A.B(C.bk,A.aG(!1,u,!0,A.v(x,A.G(A.a([D.bzs,C.cd,A.a1(A.w(A.a([A.d(""+(e+1)+". "+B.avR(w),x,x,x,x,x,Ah.iF,x,x,x),C.cu,A.d(B.evJ(w,t.a.cfO(w)),x,x,x,x,x,D.Jo,x,x,x)],q),C.n,x,C.d,C.e,0,C.j),1),D.ekF,C.lv],q),C.i,x,C.d,C.e,0,x),C.h,x,x,new A.t(C.y,x,r,s,x,x,C.l),x,x,x,x,C.ac,x,x,x),x,!0,x,x,x,x,new A.z("simulado-cargo-item-"+v,y.O),x,x,x,x,x,x,new B.dG0(t,w),x,x,x,x,x,x,x),x)},
$S:89}
B.dG0.prototype={
$0(){return this.a.a.c09(this.b)},
$S:0}
B.cso.prototype={
$2(d,e){var x=C.m.ac(e.b.c,d.b.c)
return x!==0?x:C.m.ac(d.a,e.a)},
$S:z+7}
B.csq.prototype={
$1(d){return this.a.ga4y().h(0,d.a)===d.b},
$S:1629}
B.csp.prototype={
$2(d,e){var x,w,v,u=this.a,t=d.a,s=u.e.h(0,t)
if(s==null)s=0
x=e.a
w=u.e.h(0,x)
v=C.m.ac(s,w==null?0:w)
if(v!==0)u=v
else{s=u.ga4y().h(0,x)
s.toString
t=u.ga4y().h(0,t)
t.toString
t=C.m.ac(s,t)
u=t}return u},
$S:z+8}
B.csm.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.ga3C(),i=j.x
i===$&&A.e()
x=k.r?Math.sin(Math.min(1,i/0.92)*3.141592653589793):0
w=m.b
v=C.k.a6(k.gaIN()+(w.c-k.gaIN())*D.bDC.aa(0,i))
u=k.r?D.a5w:new A.cx(Math.min(0.42,0.14+0.07*k.a.d),1,H.dH)
i=k.ga31()
t=k.a
s=t.d
t=t.e
r=k.ga31()
j=u.aa(0,j.x)
q=m.d
p=A.q(q.f)
o=x>0.01?A.a([new A.bv(0,C.am,C.D.j(0.35*x),new A.x(0,9*x),22*x)],y.V):l
n=A.ae(l,l,m.e,l,l,l,l,l,l,l,l,16.5,l,l,C.V,l,1.2,!0,l,l,l,l,l,l,l,l)
q=S.il(d,new A.aP(C.k.a6(q.y.a*0.5)))
k=k.a.d
q=A.a([new A.aa(26,l,new A.fe(A.d(""+(k+1),new A.z(k,y.a),l,l,l,l,D.ebD,l,l,C.aM),q,l,C.PF,C.PC,A.oN(),A.hW(),l),l)],y.p)
q.push(A.a1(A.d(w.b,l,1,C.x,l,l,l,l,l,l),1))
q.push(A.d(""+v,l,l,l,l,l,D.ee7,l,l,l))
return A.f2(A.eW(C.v,new A.cb(new A.t(m.c,l,l,p,o,l,C.l),C.aw,new A.B(C.nF,A.eiH(A.G(q,C.i,l,C.d,C.e,0,l),n,l),l),l),l,1+0.035*x,l,l),new A.x(0,i+(s*t-r)*j))},
$S:65};(function aliases(){var x=B.at3.prototype
x.b9W=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(B,"eeE","f5L",9)
var u
w(u=B.apc.prototype,"gbO8","bO9",1)
v(u,"gbdZ","be_",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[B.aAt,B.tr])
v(B.aGD,A.T)
w(A.bA,[B.dQo,B.e5d,B.e5e,B.cQ3,B.cQ1,B.cQh,B.cQi,B.cQj,B.cQf,B.cQk,B.cQb,B.cQa,B.cQn,B.cQm,B.cPT,B.cQo,B.cPP,B.cPQ,B.cPy,B.cPz,B.cPO,B.cPN,B.cPx,B.cPD,B.cPE,B.cPF,B.cPG,B.cPH,B.cPI,B.cPJ,B.cPK,B.cPB,B.cPv,B.cQs,B.cQr,B.dG2,B.dG4,B.csq])
w(A.c3,[B.dVa,B.cQ4,B.cQ5,B.cQ6,B.cQ7,B.cQg,B.cQl,B.cQc,B.cQd,B.cQe,B.cQ9,B.cPU,B.cPV,B.cQq,B.cPL,B.cPw,B.cPC,B.cQt,B.cQu,B.cQv,B.cQw,B.cQx,B.cQz,B.dG3,B.dG1,B.dG0])
w(A.cj,[B.dVb,B.cQ2,B.cPZ,B.cQ_,B.cQ0,B.cPY,B.cQp,B.cPX,B.cQ8,B.cPW,B.cPS,B.cPR,B.cPM,B.cPA,B.cQy,B.dG5,B.cso,B.csp,B.csm])
w(A.R,[B.Gp,B.SA,B.abi,B.alH])
w(A.Z,[B.apc,B.b1O,B.aTF,B.at3])
v(B.aTE,B.at3)
x(B.at3,A7.f6)})()
A.bk(b.typeUniverse,JSON.parse('{"aGD":{"T":[],"h":[]},"SA":{"R":[],"h":[]},"Gp":{"R":[],"h":[]},"apc":{"Z":["Gp"]},"b1O":{"Z":["SA"]},"abi":{"R":[],"h":[]},"alH":{"R":[],"h":[]},"aTF":{"Z":["abi"]},"aTE":{"Z":["alH"]}}'))
var y=(function rtii(){var x=A.D
return{V:x("o<bv>"),F:x("o<aAt>"),G:x("o<a6<S?>>"),I:x("o<tr>"),t:x("o<U<c,@>>"),J:x("o<yZ<L<U<c,@>>>>"),M:x("o<h7>"),s:x("o<c>"),p:x("o<h>"),A:x("tr"),D:x("L<U<c,@>>"),j:x("L<@>"),P:x("U<c,@>"),f:x("U<@,@>"),w:x("dd"),K:x("S"),Y:x("h7"),Q:x("+(p,tr)"),N:x("c"),E:x("z<S>"),O:x("z<c>"),a:x("z<p>"),q:x("fE"),y:x("hx"),z:x("@"),S:x("p"),v:x("L<U<c,@>>?"),X:x("S?"),m:x("+acertos,feitas,recentes,total(p,p,L<U<c,@>>,p)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aL1=new A.t(C.cA,null,null,null,null,null,C.ag)
D.acA=x([C.cA,C.m9,C.oS],A.D("o<F>"))
D.c4s=new A.aZ(C.aJ,C.b2,C.P,D.acA,null,null)
D.aLR=new A.t(null,null,null,C.fr,null,D.c4s,C.l)
D.etU=new A.H("Nenhum simulado encontrado.",null,C.cg,null,null,null,null,null,null,null,null)
D.aRW=new A.d1(C.v,null,null,D.etU,null)
D.aZc=new A.F(1,0.06274509803921569,0.06274509803921569,0.07058823529411765,C.p)
D.b6p=new A.P(14,0,14,8)
D.b6u=new A.P(14,12,14,10)
D.b6y=new A.P(14,20,14,110)
D.b6z=new A.P(14,4,14,110)
D.a1K=new A.P(20,4,20,24)
D.b8p=new A.P(20,8,20,24)
D.dZK=new A.bq("SIMULADOS ",null,null,C.a4,null,null,null,null,null,null,Z.ay9)
D.Z1=new A.F(1,0.9137254901960784,0.8352941176470589,1,C.p)
D.e9o=new A.u(!0,D.Z1,null,null,null,null,20,C.uW,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_2=new A.bq("TREINO REAL",null,null,C.a4,null,null,null,null,null,null,D.e9o)
D.co3=x([D.dZK,D.e_2],A.D("o<fS>"))
D.e_3=new A.bq(null,D.co3,null,C.a4,null,null,null,null,null,null,null)
D.egT=new A.H(null,D.e_3,null,null,null,null,null,null,null,null,null)
D.erA=new A.H("Resolva no tempo real da prova e revise cada erro.",null,A2.mT,null,null,null,C.x,null,1,null,null)
D.cNq=x([D.egT,D.erA],y.p)
D.b_R=new A.ei(C.C,C.d,C.e,C.n,null,C.j,null,0,D.cNq,null)
D.dlE=new A.B(A9.DD,D.b_R,null)
D.bbm=new A.aN(1,C.O,D.dlE,null)
D.bvJ=new A.a8(C.nR,null,O.ib,null,null,null)
D.bwZ=new A.a8(C.bW,null,A3.bF,null,null,null)
D.byp=new A.a8(C.il,30,C.ll,null,null,null)
D.bzs=new A.a8(C.nR,30,C.ll,null,null,null)
D.bAb=new A.a8(C.dv,17,null,null,null,null)
D.a5w=new A.cx(0,0.85,H.dH)
D.bDC=new A.cx(0,0.6,C.ax)
D.c48=new A.aZ(C.a2,C.aE,C.P,D.acA,null,null)
D.ceI=x(["Completa","20","50","80"],y.s)
D.cma=x(["\xc9tica Profissional","Direito Constitucional","Direito Civil","Direito Processual Civil","Direito Penal","Direito Processual Penal","Direito Administrativo","Direito Tribut\xe1rio","Direito do Trabalho","Direito Processual do Trabalho","Direito Empresarial","Direitos Humanos","Direito Internacional","Direito Ambiental","Direito da Crian\xe7a e do Adolescente","Direito do Consumidor","Direito Financeiro","Direito Previdenci\xe1rio","Direito Eleitoral","L\xedngua Portuguesa","Racioc\xednio L\xf3gico","Inform\xe1tica","Legisla\xe7\xe3o Especial","Legisla\xe7\xe3o de Tr\xe2nsito"],y.s)
D.cmu=x(["Oficial","Estudo"],y.s)
D.esb=new A.H("Escolha filtros personalizados e comece sua rotina de resolu\xe7\xe3o.",null,G.bf,null,null,null,null,null,null,null,null)
D.dl2=new A.B(I.a19,D.esb,null)
D.dIJ=new A.aK("HIST\xd3RICO","Buscar no hist\xf3rico","simulados-historico-busca")
D.dJa=new A.aK("REVIS\xc3O","Buscar para revisar","simulados-revisao-busca")
D.dKd=new A.aK("DESEMPENHO","Buscar no desempenho","simulados-desempenho-busca")
D.bvU=new A.a8(C.nR,28,null,null,null,null)
D.e7d=new A.u(!0,D.Z1,null,null,null,null,9,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehf=new A.H("OFICIAL",null,D.e7d,null,null,null,null,null,null,null,null)
D.cog=x([D.bvU,D.ehf],y.p)
D.b00=new A.ei(C.C,C.ap,C.e,C.i,null,C.j,null,0,D.cog,null)
D.dUO=new A.aa(72,72,D.b00,null)
D.euS=new A.H("As quest\xf5es desta edi\xe7\xe3o ainda est\xe3o sendo sincronizadas na base de dados.",null,null,null,null,null,null,null,null,null,null)
D.dX0=new A.ew(D.euS,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.e0v=new A.u(!0,C.f,null,null,null,null,40,C.ef,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e89=new A.u(!0,O.ib,null,null,null,null,11.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea9=new A.u(!0,null,null,null,null,null,14,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebD=new A.u(!0,null,null,null,null,null,null,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edQ=new A.u(!0,null,null,null,null,null,16,C.V,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee7=new A.u(!0,null,null,null,null,null,null,C.d2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,V.my,null,null)
D.Jo=new A.u(!0,C.ll,null,null,null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee_=new A.u(!0,C.a3,null,null,null,null,11,C.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efY=new A.H("SIMULADOS POR CARGO",null,D.ee_,null,null,null,null,null,null,null,null)
D.eg0=new A.H("Iniciar",null,null,null,null,null,null,null,null,null,null)
D.edL=new A.u(!0,C.a3,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg8=new A.H("Nenhuma prova cadastrada no banco novo ainda. O Filtro R\xe1pido usa o banco de quest\xf5es.",null,D.edL,null,null,null,null,null,null,null,null)
D.eia=new A.H("Escolha cargo, edi\xe7\xe3o e disciplinas para come\xe7ar.",null,C.hN,null,null,null,null,null,null,null,null)
D.ej_=new A.H("Sess\xf5es",null,C.hn,null,null,null,null,null,null,null,null)
D.ekE=new A.H("Praticar Simulados",null,A4.wB,null,null,null,null,null,null,null,null)
D.ekF=new A.H("Iniciar",null,D.Jo,null,null,null,null,null,null,null,null)
D.eo0=new A.H("SIMULADOS",null,F.Vp,null,null,null,null,null,null,null,null)
D.eoQ=new A.H("Suas sess\xf5es salvas, toque para retomar a edi\xe7\xe3o.",null,C.j9,null,null,null,null,null,null,null,null)
D.es8=new A.H("Iniciar Simulado",null,C.dp,null,null,null,null,null,null,null,null)
D.eu1=new A.H("Escolha uma edi\xe7\xe3o oficial para resolver no app ou ver gabarito.",null,G.bf,null,null,null,null,null,null,null,null)
D.euK=new A.H("Retome o simulado em andamento ou refa\xe7a uma edi\xe7\xe3o j\xe1 resolvida.",null,C.j9,null,null,null,null,null,null,null,null)
D.ev1=new A.H("Ver simulados",null,D.Jo,null,null,null,null,null,null,null,null)
D.fgS=new A.z("simulado-cargo-busca",y.O)
D.fk7=new A.z("simulado-filtro-iniciar",y.O)
D.fkc=new A.z("simulado-iniciar",y.O)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fjU","eBK",()=>A.kR("buscaProvaSimulado"))})()};
(a=>{a["GPlCFTZCuwKX7JvWORVPdEjyzQ8="]=a.current})($__dart_deferred_initializers__);