((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,R,S,T,U,V,C={
eu0(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.p(d)},
f44(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.p(e)},
a4U(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
fb5(d){var w,v,u=B.b.p(d)
if(u===u.toUpperCase()){w=A.V("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.h6(u.toLowerCase(),A.V("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.e3B(),null)},
esH(d,e){return e*9/16+64+100.5*B.k.K(d,1,2)},
ewB(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.p(d),l=m.length
if(l===0)return B.t
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.dm(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.p(B.b.Z(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.p(B.b.aw(m,v))
if(n.length!==0)w.push(n)}return w},
fb_(d){var w=A.h6(d,A.V("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.e3x(),null),v=A.V("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.a5(w,v,"")
w=A.a5(w,"**","")
w=A.a5(w,"__","")
w=A.a5(w,"~~","")
w=A.a5(w,"`","")
v=A.V("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.a5(w,v,"$1$2")
v=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a5(w,v," "))},
e2P(d){var w,v,u,t,s,r=A.a([],x.s),q=A.a5(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.J)(q),++n){w=B.b.p(q[n])
if(B.b.R(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.R(w,"![")||B.b.R(w,"|")||w==="---"||w==="***"||B.b.R(w,"Foto:")||B.b.R(w,"Fonte:")||B.b.R(w,"Legenda:")||B.b.R(w,"Figura"))continue
v=A.V("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h7(w,v,"",0)
u=A.V("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h7(v,u,"",0)
u=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h7(v,u,"",0)
u=A.V("^>\\s?",!0,!1,!1,!1)
for(v=C.ewB(A.h7(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=C.fb_(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
f5f(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ag(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.k.K(B.m.ag(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s)u.push(d[s].length+12)
r=v*B.c.bZ(u,0,new C.dZo())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
b7g(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.a5(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
for(w=0;v=l.length,w<v;){u=l[w]
t=B.b.p(u)
if(t.length===0){++w
continue}if(B.b.R(t,":::")&&t!==":::"){s=A.a([u],k);++w
for(;;){u=w<v
if(!(u&&B.b.p(l[w])!==":::"))break
s.push(l[w]);++w}if(u){s.push(l[w]);++w}j.push(B.c.a5(s,"\n"))
continue}if(B.b.R(t,"|")){s=A.a([],k)
for(;;){if(!(w<v&&B.b.R(B.b.p(l[w]),"|")))break
s.push(l[w]);++w}j.push(B.c.a5(s,"\n"))
continue}j.push(u);++w}r=new C.e18()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.e17(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.J)(j),++o){s=j[o]
v=A.V("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.p(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
f75(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.e2P(d[v]).length
if(e<w)return v}return u-1},
dZn(d,e){var w=null
return new A.ol(A.ne(d),B.b3,B.v,e,B.b5,w,w,A.u(B.v,D.a5h,B.h,B.eZ,w,w,w,w,w,w,w,w,w,w),w)},
eT_(d,e,f,g,h,i,j){return new C.tX(d,e,f,g,h,i,j)},
eT0(d){var w=J.R(d),v=w.h(d,"id"),u=C.a4U(w.h(d,"titulo")),t=C.a4U(w.h(d,"resumo")),s=C.f44(w.h(d,"id"),C.a4U(w.h(d,"imagem_url"))),r=C.a4U(w.h(d,"categoria")),q=C.a4U(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.tX(v,u,t,s,r,q,C.eu0(C.a4U(w.h(d,"audio_url")),p))},
e9V(d){var w=A.a([D.aB5],x.k)
B.c.v(w,$.eex())
B.c.v(w,new A.W(d,new C.dOt(),A.a3(d).i("W<1>")))
return w},
eOj(){return new C.La(null)},
eRT(d){var w=null
return A.h6(A.h6(A.h6(A.h6(d,A.V("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.cuv(),w),A.V("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.cuw(),w),A.V("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.cux(),w),A.V("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.cuy(),w)},
e3B:function e3B(){},
e3x:function e3x(){},
dZo:function dZo(){},
e18:function e18(){},
e17:function e17(d,e){this.a=d
this.b=e},
tX:function tX(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dOt:function dOt(){},
La:function La(d){this.a=d},
b0z:function b0z(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
d1L:function d1L(d,e){this.a=d
this.b=e},
d1M:function d1M(){},
d1N:function d1N(){},
d1O:function d1O(){},
d1P:function d1P(d,e){this.a=d
this.b=e},
d1Q:function d1Q(d){this.a=d},
d1X:function d1X(d,e){this.a=d
this.b=e},
d1J:function d1J(){},
d1K:function d1K(d){this.a=d},
d20:function d20(d){this.a=d},
d2_:function d2_(d,e){this.a=d
this.b=e},
d21:function d21(d){this.a=d},
d22:function d22(d){this.a=d},
d1Z:function d1Z(d){this.a=d},
d23:function d23(d){this.a=d},
d24:function d24(d,e){this.a=d
this.b=e},
d1Y:function d1Y(d,e){this.a=d
this.b=e},
d25:function d25(){},
d26:function d26(d,e){this.a=d
this.b=e},
d28:function d28(){},
d27:function d27(d,e){this.a=d
this.b=e},
d1S:function d1S(d){this.a=d},
d1T:function d1T(d,e){this.a=d
this.b=e},
d1R:function d1R(d,e){this.a=d
this.b=e},
d1V:function d1V(){},
d1U:function d1U(d,e,f){this.a=d
this.b=e
this.c=f},
d1W:function d1W(d,e){this.a=d
this.b=e},
TF:function TF(d,e){this.c=d
this.a=e},
ako:function ako(d,e,f,g,h){var _=this
_.d=""
_.e=!0
_.f=d
_.w=_.r=!1
_.x=-1
_.z=_.y=null
_.Q=e
_.as=f
_.at=g
_.ax=!1
_.ch=_.ay=0
_.CW=null
_.cx=!1
_.cy=0
_.db=h
_.dy=_.dx=null
_.fr=0
_.c=_.a=null},
ciU:function ciU(d){this.a=d},
ciT:function ciT(d,e){this.a=d
this.b=e},
ciV:function ciV(d){this.a=d},
ciS:function ciS(d){this.a=d},
ciN:function ciN(d){this.a=d},
ciP:function ciP(){},
ciz:function ciz(d,e){this.a=d
this.b=e},
ciG:function ciG(d){this.a=d},
ciH:function ciH(d){this.a=d},
ciF:function ciF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ciE:function ciE(){},
ciA:function ciA(d,e){this.a=d
this.b=e},
ciI:function ciI(d,e){this.a=d
this.b=e},
cil:function cil(d){this.a=d},
cik:function cik(d){this.a=d},
cij:function cij(d,e,f){this.a=d
this.b=e
this.c=f},
cii:function cii(){},
cit:function cit(d,e){this.a=d
this.b=e},
cis:function cis(d,e){this.a=d
this.b=e},
cip:function cip(){},
cio:function cio(d){this.a=d},
ciq:function ciq(d,e,f){this.a=d
this.b=e
this.c=f},
cin:function cin(){},
cir:function cir(d,e,f){this.a=d
this.b=e
this.c=f},
cim:function cim(){},
ciL:function ciL(d,e){this.a=d
this.b=e},
ciM:function ciM(d){this.a=d},
ciK:function ciK(d){this.a=d},
ciJ:function ciJ(d){this.a=d},
ciB:function ciB(d,e){this.a=d
this.b=e},
ciC:function ciC(d){this.a=d},
ciD:function ciD(d){this.a=d},
civ:function civ(d){this.a=d},
ciw:function ciw(d){this.a=d},
cix:function cix(d,e){this.a=d
this.b=e},
ciu:function ciu(d){this.a=d},
ciy:function ciy(d){this.a=d},
ciO:function ciO(d){this.a=d},
ciQ:function ciQ(d,e){this.a=d
this.b=e},
ciR:function ciR(d){this.a=d},
a9z:function a9z(d,e){this.c=d
this.a=e},
aRa:function aRa(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
ch8:function ch8(d){this.a=d},
aRb:function aRb(d,e,f){this.b=d
this.c=e
this.a=f},
aa9:function aa9(d,e){this.c=d
this.a=e},
aJO:function aJO(d,e,f){this.c=d
this.d=e
this.a=f},
bTz:function bTz(d){this.a=d},
abs:function abs(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aTZ:function aTZ(){this.d=0
this.c=this.a=null},
cuv:function cuv(){},
cuw:function cuw(){},
cux:function cux(){},
cuy:function cuy(){},
cut:function cut(d,e){this.a=d
this.b=e},
cuu:function cuu(d,e){this.a=d
this.b=e},
cus:function cus(){},
cul:function cul(d){this.a=d},
cur:function cur(d,e,f){this.a=d
this.b=e
this.c=f},
cum:function cum(){},
cun:function cun(d,e,f){this.a=d
this.b=e
this.c=f},
cup:function cup(){},
cuo:function cuo(d,e){this.a=d
this.b=e},
cuq:function cuq(d,e){this.a=d
this.b=e},
ast:function ast(){},
fb3(d){var w,v
for(w=0;w<5;++w){v=D.af9[w]
if(v.aoD(d))return v}return D.az0},
Md:function Md(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c_V:function c_V(d){this.a=d},
a51(d){var w,v
for(w=0;w<5;++w){v=D.acd[w]
if(v.a===A.n(d))return v}return null},
I4:function I4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
aL7:function aL7(d){this.a=d},
aHm:function aHm(d){this.a=d},
aCz:function aCz(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bsr:function bsr(d){this.a=d},
bsq:function bsq(d){this.a=d},
aSO:function aSO(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cr1:function cr1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cr2:function cr2(d){this.a=d},
a9D:function a9D(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aRc:function aRc(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.y=_.x=_.w=_.r=_.f=_.e=$
_.z=e
_.ma$=f
_.wL$=g
_.oC$=h
_.F_$=i
_.b3$=j
_.b1$=k
_.bS$=l
_.b5$=m
_.c=_.a=null},
cha:function cha(d){this.a=d},
ch9:function ch9(d){this.a=d},
aRZ:function aRZ(d,e,f){this.b=d
this.c=e
this.a=f},
asu:function asu(){},
b3B:function b3B(){}},D,W,F,X,Y,Z,A_,A0,A1,A2,A3,K,A4,L,G,A5,A6,A7,A8,A9,Aa,M,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,Ak,Al,Am,An,Ao,E,Ap,Aq,Ar,As,At,H,Au,Av,N,Aw,Ax,O,P,Ay,Az,I,AA,AB,AC,AD,Q,AE,AF
J=c[1]
A=c[0]
B=c[2]
R=c[305]
S=c[470]
T=c[605]
U=c[557]
V=c[609]
C=a.updateHolder(c[24],C)
D=c[586]
W=c[600]
F=c[88]
X=c[131]
Y=c[356]
Z=c[193]
A_=c[230]
A0=c[483]
A1=c[447]
A2=c[588]
A3=c[589]
K=c[592]
A4=c[597]
L=c[380]
G=c[308]
A5=c[587]
A6=c[286]
A7=c[249]
A8=c[604]
A9=c[590]
Aa=c[594]
M=c[593]
Ab=c[390]
Ac=c[608]
Ad=c[355]
Ae=c[606]
Af=c[407]
Ag=c[408]
Ah=c[598]
Ai=c[163]
Aj=c[311]
Ak=c[310]
Al=c[309]
Am=c[208]
An=c[307]
Ao=c[485]
E=c[282]
Ap=c[432]
Aq=c[550]
Ar=c[602]
As=c[566]
At=c[133]
H=c[229]
Au=c[524]
Av=c[185]
N=c[87]
Aw=c[601]
Ax=c[599]
O=c[591]
P=c[394]
Ay=c[503]
Az=c[376]
I=c[294]
AA=c[595]
AB=c[607]
AC=c[596]
AD=c[603]
Q=c[280]
AE=c[271]
AF=c[538]
C.tX.prototype={
aJ(){var w=this
return A.a6(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)},
gaq(){return this.b}}
C.La.prototype={
J(){var w=A.a([D.aB5],x.k)
B.c.v(w,$.eex())
return new C.b0z(w,A.ar(x.N),new A.cq(B.b_,$.aB()))}}
C.b0z.prototype={
a2(){this.a7()
this.BT()},
m(){var w=this.y
w.a4$=$.aB()
w.Y$=0
this.a_()},
BT(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BT=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$BT)
case 6:r=e
k=r.fj("blog_lidos_v1")
if(k==null)k=A.a([],x.s)
s.e=A.hp(k,A.a3(k).c)
q=A.bh(J.v(r.a,"blog_home_cache_v4"))
if(q!=null&&q.length!==0&&s.c!=null)s.l(new C.d1L(s,q))
u=1
w=5
break
case 3:u=2
g=t.pop()
p=A.a2(g)
o=A.ak(g)
w=5
break
case 2:w=1
break
case 5:u=8
w=11
return A.b(A.fW(new C.d1M(),null,1000),$async$BT)
case 11:n=e
k=J.dE(n,x.P)
k=new A.ab(k,C.et_(),A.M(k).i("ab<b7.E,tX>")).bI(0,new C.d1N())
i=A.I(k,k.$ti.i("L.E"))
m=i
w=12
return A.b(A.bj(),$async$BT)
case 12:l=e
k=m
h=A.a3(k).i("ab<1,U<c,@>>")
k=A.I(new A.ab(k,new C.d1O(),h),h.i("au.E"))
w=13
return A.b(l.aW("String","blog_home_cache_v4",B.R.bo(k,null)),$async$BT)
case 13:if(s.c!=null)s.l(new C.d1P(s,m))
u=1
w=10
break
case 8:u=7
f=t.pop()
if(s.c!=null)s.l(new C.d1Q(s))
w=10
break
case 7:w=1
break
case 10:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$BT,v)},
gayX(){var w,v,u,t,s=A.ar(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.I(s,s.$ti.c)
B.c.el(w)
return w},
gbj9(){var w=B.b.p(this.x),v=this.d,u=A.a3(v).i("W<1>")
w=A.I(new A.W(v,new C.d1X(this,w.toLowerCase()),u),u.i("L.E"))
return w},
NY(d){return this.beg(d)},
beg(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$NY=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bj(),$async$NY)
case 3:s=f
r=t.e
r=A.I(r,A.M(r).c)
w=4
return A.b(s.aW("StringList","blog_lidos_v1",r),$async$NY)
case 4:if(t.c==null){w=1
break}t.l(new C.d1J())
r=t.c
r.toString
A.dL(B.y,null,new C.d1K(d),null,r,!0,!0,!0,B.pW,null,null,!1,!1,x.H)
case 1:return A.k(u,v)}})
return A.l($async$NY,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.ae(a6,B.Y,h).w.a.a>=1024,f=g?32:16,e=g?0:A.ae(a6,B.by,h).w.r.b,d=g?225:250+e,a0=k.gbj9(),a1=g?d:d-32,a2=A.axt(j,D.fds,k.y,B.o,D.fde,new C.d20(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cN(0,new A.qx(A.dY("assets/images/blog/blog-filosofo-roxo.webp",D.WF,j,j,j,j,j,!1,B.b5,B.b3,!0,j,j,j,j,j),D.WF,!0,j),j,0,0,0),a4=x.W,a5=A.cN(0,new A.c9(new A.r(j,j,j,j,j,new A.aY(B.aY,B.aQ,B.O,A.a([B.D.j(0.85),B.D.j(0.25),B.D.j(0.1)],a4),A5.rA,j),B.l),B.aw,j,j),j,0,0,0)
a4=A.cN(0,new A.c9(new A.r(j,j,j,j,j,new A.aY(B.a2,B.aE,B.O,A.a([B.oP.j(0.85),B.K,B.K],a4),j,j),B.l),B.aw,j,j),j,0,0,0)
w=x.p
v=A.a([],w)
if(!g)v.push(new A.dV(new C.d21(a6),"Voltar",j))
else v.push(Ab.ob)
u=k.w?B.o:B.D.j(0.4)
v.push(A.cb(j,A.u(j,D.bvn,B.h,j,j,new A.r(u,j,A.ah(k.w?B.o:B.f.j(0.1),1),j,j,j,B.af),j,48,j,j,j,j,j,48),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d22(k),j,j,j,j,j,j,j,j,j,j,j,!1,B.at))
v=A.b9(j,A.F(v,B.i,j,B.ev,B.e,0,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.ad(j,j,B.f,j,B.ae,j,j,j,i,j,j,g?34:26,B.bG,j,B.T,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.u(j,j,B.h,j,j,new A.r(B.f.j(0.4),j,j,A.q(999),j,j,B.l),j,34,j,j,j,j,j,2)
q=A.ad(j,j,B.f.j(0.9),j,B.ae,j,j,j,i,j,j,12,B.bG,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.dh(new A.aK(B.Q,j,B.X,B.u,A.a([new A.B(new A.P(0,a1,0,0),a2,j),A.b9(j,A.u(j,new A.aK(B.Q,j,B.X,B.u,A.a([a3,a5,a4,D.dyB,A0.w2,D.dyJ,v,A.b9(36,A.w(A.a([s,B.Z,new A.b6(B.oD,A.F(A.a([r,B.ag,A.a1(A.yZ(B.c6,j,j,j,B.en,j,j,!0,j,A.bB(A.a([D.e_h,A.bB(j,j,j,j,j,j,j,j,j,D.axW,""+k.gayX().length+" trilhas"),D.e_I,A.bB(j,j,j,j,j,j,j,j,j,D.axW,""+k.d.length+" artigos"),D.dZL],x.R),j,j,j,j,j,j,j,j,q,j),B.ah,j,j,B.aM,B.bE),1)],w),B.i,j,B.d,B.e,0,j),j)],w),B.n,j,B.d,B.e,0,B.j),j,j,u,t,j,j)],w),j),B.a1,j,j,Aq.xd,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.q(16)
a2=A.ah(B.o.j(0.3),1)
t.push(new E.dh(new A.B(new A.P(f,16,f,0),A.u(j,A.w(A.a([D.dOa,B.L,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.ad(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.j),B.h,j,j,new A.r(B.y,j,a2,a1,j,j,B.l),j,j,j,j,B.ad,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.af9[p]
if(B.c.aN(k.d,new C.d23(o)))t.push(new E.dh(k.bmj(o,f),j))}a1=A.a([],w)
a2=A.a([A1.SJ,D.dGG,D.dAS],x.L)
for(a3=k.gayX(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.J)(a3),++p){n=a3[p]
a2.push(new A.X(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.J)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.qx
v=new A.ao(999,999)
l=new A.at(B.f.j(0.1),1,B.B,-1)
a4=k.z===a4?B.f:B.a4
a1.push(new A.B(Ap.iQ,A.cb(j,A.u(B.v,A.d(m.b,j,j,j,j,j,new A.t(!0,a4,j,j,j,j,12.5,B.q,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,P.oA,new A.r(a5,j,new A.br(l,l,l,l),new A.aC(v,v,v,v),j,j,B.l),j,j,j,j,A2.yk,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d24(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,B.at),j))}t.push(new E.dh(new A.B(new A.P(f,24,f,0),A.w(A.a([A.dn(A.F(a1,B.i,j,B.d,B.e,0,j),j,B.E,j,j,j,j,!1,B.a9),B.aR],w),B.n,j,B.d,B.e,0,B.j),j),j))
if(k.f&&k.d.length===0)t.push(new A.iL(new A.P(f,0,f,110),new A.ru(new A.pl(new C.d25(),3,!0,!0,!0,0,A.xG(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dW_)
else if(g){if(a1>60)a1=60
h=A.ae(a6,B.Y,h).w
a2=A.bO(a6,B.bq)
a2=a2==null?j:a2.gbV()
t.push(new A.iL(new A.P(f,0,f,110),Z.aIX(!0,!0,new A.kW(3,14,14,1,C.esH((a2==null?B.aM:a2).b0(0,1),(h.a.a-f*2-28)/3)),new C.d26(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.iL(new A.P(f,0,f,110),A_.KN(new C.d27(k,a0),h,j,new C.d28()),j))}}return A.u(j,E.oe(j,j,j,j,t),B.h,B.M,j,j,j,j,j,j,j,j,j,j)},
bmj(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a3(j).i("W<1>"),h=A.I(new A.W(j,new C.d1S(d),i),i.i("L.E"))
if(h.length===0)return B.ba
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),A3.a_b],x.W)
u=A.ah(d.f.j(0.45),1)
t=A.q(20)
s=A.a([new A.bu(0,B.am,i.j(0.35),B.fB,22)],x.V)
r=B.D.j(0.32)
q=A.ah(B.f.j(0.35),1)
p=A.q(16)
p=A.u(k,A.am(d.d,B.f,k,k,k,28),B.h,k,k,new A.r(r,k,q,p,k,k,B.l),k,52,k,k,k,k,k,52)
q=x.p
r=A.a1(A.w(A.a([A.d(d.b,k,k,k,k,k,D.ed4,k,k,k),B.cu,A.d(d.c,k,k,k,k,k,A.ad(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.j),1)
o=A.q(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.u(k,A.F(A.a([p,B.cd,r,B.ag,A.cb(k,A.u(B.v,A.d(""+n+" "+m,k,k,k,k,k,A.ad(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,P.oA,new A.r(B.f,k,k,o,k,k,B.l),k,k,k,k,B.pc,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.d1T(l,h),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],q),B.i,k,B.d,B.e,0,k),B.h,k,k,new A.r(k,k,u,t,s,new A.aY(B.aI,B.b2,B.O,v,k,k),B.l),k,k,k,k,B.ad,k,k,k)
s=l.c
s.toString
s=A.bO(s,B.bq)
i=s==null?k:s.gbV()
return A.w(A.a([new A.B(new A.P(e,24,e,0),v,k),B.a7,new A.aa(k,C.esH((i==null?B.aM:i).b0(0,1),w),G.fX(!0,k,k,new C.d1U(l,h,w),A.bX(h,0,A.cv(10,"count",x.r),A.a3(h).c).gD(0),k,new A.P(e,0,0,0),k,B.qj,B.a9,new C.d1V(),!1),k)],q),B.n,new A.z("carrossel-blog-"+j,x.O),B.d,B.e,0,B.j)},
ayW(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.fb3(p),n=o.a==="casos-juridicos",m=A.q(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ah(l,n?1.6:1)
w=n?A.a([new A.bu(0,B.am,o.e.j(0.38),B.fB,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.dZn(t,720))
else u.push(A.u(q,q,B.h,D.a_s,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cN(0,new A.c9(new A.r(q,q,q,q,q,new A.aY(B.aQ,B.aY,B.O,A.a([B.K,B.D.j(0.18),D.a_s.j(0.88)],x.W),B.dY,q),B.l),B.aw,q,q),q,0,0,0),A.b9(12,A.lF(B.v,-0.04,A.u(q,D.enm,B.h,q,q,new A.r(B.d_,q,q,A.q(4),A.a([new A.bu(0,B.am,B.D.j(0.45),B.kd,8)],x.V),q,B.l),q,q,q,q,Af.kK,q,q,q),q),q,q,12,q,q,q)],v))
if(f!=null){t=B.d_.j(0.9)
s=A.ah(B.c4.j(0.4),1)
r=A.q(999)
u.push(A.b9(q,A.u(B.v,A.d(A.n(f),q,q,q,q,q,D.ed7,q,q,q),B.h,q,D.aJ2,new A.r(t,q,s,r,q,q,B.l),q,q,q,q,B.hc,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.b9(q,A.u(q,D.eoY,B.h,q,q,new A.r(B.o,q,q,A.q(999),q,q,B.l),q,q,q,q,B.hc,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.x,q,q,A.ad(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.T,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.ai)
t.push(A.d(C.fb5(d.b),q,2,B.x,q,q,D.e1n,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.ai,A.d(p,q,2,B.x,q,q,A.ad(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.z)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.btn,Ag.j3,new A.bR(1,B.ap,A.d(s+" min",q,1,B.x,q,q,B.og,q,q,q),q)],v))
p.push(B.bJ)
if(d.r.length!==0)B.c.v(p,A.a([D.bvZ,B.N],v))
p.push(D.bd6)
p.push(D.bvH)
t.push(A.F(p,B.i,q,B.d,B.e,0,q))
return A.cb(q,A.u(q,A.w(A.a([new I.jk(1.7777777777777777,new A.aK(B.Q,q,B.bK,B.u,u,q),q),new A.B(B.ad,A.w(t,B.n,q,B.d,B.e,0,B.j),q)],v),B.n,q,B.d,B.e,0,B.j),B.a1,q,q,new A.r(B.y,q,l,m,w,q,B.l),q,q,q,q,q,q,q,e),B.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.d1W(this,d),q,q,q,q,q,q,q,q,q,q,q,!1,B.at)},
ayV(d){return this.ayW(d,null,null)}}
C.TF.prototype={
J(){return new C.ako(A.pJ(),new A.ch(null,x.A),A.Qy(0,1),A.pJ(),B.t)}}
C.ako.prototype={
a2(){var w,v=this
v.a7()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a51(v.a.c.a)!=null){w=C.a51(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.Jl()
w=v.f
v.y=w.gabu().d_(new C.ciU(v))
w=w.ad
v.z=new A.e8(w,w.$ti.i("e8<1>")).d_(new C.ciV(v))
v.a_C()
v.HA()},
m(){var w=this,v=w.dy
if(v!=null)v.V(0)
v=w.y
if(v!=null)v.V(0)
v=w.z
if(v!=null)v.V(0)
w.as.m()
w.at.m()
w.f.m()
w.a_()},
bQn(){$.aO.p1$.push(new C.ciN(this))},
Jl(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jl=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.adG(A.GE().ao("assets/assets/audio/blog/transicao-pagina.mp3").q(0),!1),$async$Jl)
case 7:w=8
return A.b(o.hr(0.32),$async$Jl)
case 8:r.ax=!0
t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a2(m)
p=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Jl,v)},
K0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.Jl(),$async$K0)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.h0(0,B.a_),$async$K0)
case 8:w=9
return A.b(o.hr(0.32),$async$K0)
case 9:o.ek(0).bU(new C.ciP())
t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a2(m)
p=A.ak(m)
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$K0,v)},
R9(d){var w,v,u=this,t=B.m.K(d,0,1+(u.e?B.t:C.b7g(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.ae(w,B.ak,x.w).w.ax)v.aa5(t)
else v.zL(t,B.ax,A9.fR)},
bhb(d){var w=this
if(d===w.ay)return
w.l(new C.ciz(w,d))
w.K0()},
ax8(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a51(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.t:C.b7g(u.d)
w=1+C.f75(v,d-t)}if(w!==u.ay)u.R9(w)
else u.bQn()},
bh3(d){var w,v,u,t=this
if(d instanceof A.pi){t.ch=0
return!1}if(d instanceof A.wF){t.ch=t.ch+d.e
w=new A.aL(Date.now(),0,!1)
v=t.CW
u=v==null||w.cL(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.R9(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.R9(t.ay-1)}}return!1},
a_C(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_C=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a51(r.a.c.a)!=null){n=C.a51(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.ciG(r))
w=1
break}t=4
n=$.b4().b
n===$&&A.e()
n=n.a1("blog_edicao_posts").aB(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.ab("id",m==null?A.V_(m):m).ew().aH(0,B.bh),$async$a_C)
case 7:q=e
n=q
r.d=C.a4U(n==null?null:J.v(n,"conteudo_md"))
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a2(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.l(new C.ciH(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_C,v)},
CS(d){return this.bGa(d)},
bGa(d){var w=0,v=A.m(x.P),u,t,s,r,q,p
var $async$CS=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(F.av8(d),$async$CS)
case 3:p=f
if(p==null||p.length===0){u=A.K(x.N,x.z)
w=1
break}try{t=B.R.bw(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.bV(t,s,r):A.K(s,r)
u=s
w=1
break}catch(o){u=A.K(x.N,x.z)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$CS,v)},
HA(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$HA=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(Q.nd("blog_favoritos_v1",null,null),$async$HA)
case 2:t=e
w=3
return A.b(u.CS("blog_avaliacoes_v1"),$async$HA)
case 3:s=e
w=4
return A.b(u.CS("blog_comentarios_v1"),$async$HA)
case 4:r=e
if(u.c!=null)u.l(new C.ciF(u,t,s,r))
return A.k(null,v)}})
return A.l($async$HA,v)},
OD(d){return this.biz(d)},
biz(d){var w=0,v=A.m(x.H),u=this,t
var $async$OD=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.CS("blog_avaliacoes_v1"),$async$OD)
case 2:t=f
J.bp(t,A.n(u.a.c.a),B.m.K(d,1,5))
w=3
return A.b(F.Vr("blog_avaliacoes_v1",B.R.bo(t,null)),$async$OD)
case 3:if(u.c!=null)u.l(new C.ciA(u,d))
return A.k(null,v)}})
return A.l($async$OD,v)},
HG(d){return this.boc(d)},
boc(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$HG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=B.b.p(d)
if(q.length===0){w=1
break}w=3
return A.b(t.CS("blog_comentarios_v1"),$async$HG)
case 3:s=f
r=A.I(t.db,x.N)
r.push(q)
J.bp(s,A.n(t.a.c.a),r)
w=4
return A.b(F.Vr("blog_comentarios_v1",B.R.bo(s,null)),$async$HG)
case 4:if(t.c!=null)t.l(new C.ciI(t,r))
case 1:return A.k(u,v)}})
return A.l($async$HG,v)},
bd3(){var w=null,v=this.c
v.toString
A.dL(B.qx,w,new C.cil(this),w,v,!0,!0,!1,B.pW,w,w,!1,!1,x.H)},
bj6(){var w=null,v=new A.cq(B.b_,$.aB()),u=this.c
u.toString
A.dL(B.qx,w,new C.cit(this,v),w,u,!0,!0,!0,B.pW,w,w,!1,!1,x.H).fe(v.gez())},
CX(d){var w,v=this
if(v.c==null)return
w=v.dy
if(w!=null)w.V(0)
v.l(new C.ciL(v,d))
v.dy=A.cD(B.ab,new C.ciM(v))},
OK(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$OK=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(Q.nd("blog_favoritos_v1",null,null),$async$OK)
case 2:t=q.rW(e)
s=u.cx
r=u.a
if(s)t.H(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.I(t,A.M(t).c)
w=3
return A.b(AE.A7("blog_favoritos_v1",s,null,null),$async$OK)
case 3:if(u.c!=null){u.l(new C.ciJ(u))
u.CX(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.")}return A.k(null,v)}})
return A.l($async$OK,v)},
a_D(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$a_D=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
p=$.rU()
o=s.a.c
n=o.b
w=6
return A.b(p.hF(0,A6.tG(null,null,n,n+"\n\n"+o.c)),$async$a_D)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.ak(l)
if(s.c!=null)s.CX("N\xe3o foi poss\xedvel abrir o compartilhamento agora.")
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_D,v)},
a_H(d,e,f,g){var w=null,v=A.q(999),u=A.am(d,g?B.c4:B.f,w,w,w,23)
return A.pv(A.aG(!1,v,!0,new A.aa(w,58,A.w(A.a([u,B.cu,new A.cJ(B.aU,B.v,B.h,A.d(e,w,1,w,w,w,A.ad(w,w,g?B.c4:B.f,w,w,w,w,w,w,w,w,11,w,w,B.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.i,w,B.aq,B.e,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
bjl(d,e,f){return this.a_H(d,e,f,!1)},
azf(d,e,f,g,h,i){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:new C.ciB(this,f)
return A.pv(A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(48,48,A.am(h,B.f.j(e?1:0.45),w,w,w,22),w),B.bb,!0,w,w,w,w,g,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.bb,w,w,B.U),i)},
bjq(){var w=this,v=w.azf(new C.ciC(w),w.ay>0,"Voc\xea j\xe1 est\xe1 na primeira tela do artigo.",D.fj9,B.rc,"Voltar tela"),u=w.ay
return A.w(A.a([v,B.Z,w.azf(new C.ciD(w),u<1+(w.e?B.t:C.b7g(w.d)).length-1,"Voc\xea j\xe1 est\xe1 na \xfaltima tela do artigo.",D.fl7,Ay.pg,"Descer tela")],x.p),B.i,null,B.d,B.F,0,B.j)},
t4(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$t4=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.fr
w=5
return A.b(r.f.dl(0),$async$t4)
case 5:if(r.c!=null)r.l(new C.civ(r))
w=1
break
case 4:m=r.a.c
q=C.eu0(m.r,m.a)
if(J.aq(q)===0){r.CX("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.")
w=1
break}p=++r.fr
if(r.c!=null){r.l(new C.ciw(r))
r.ax8(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.xJ(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.adG(A.GE().ao("assets/"+q).q(0),!1),$async$t4)
case 15:w=13
break
case 14:m=r.f
w=J.xJ(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.b28(q,!1),$async$t4)
case 19:w=17
break
case 18:w=20
return A.b(m.adG(q,!1),$async$t4)
case 20:A.DX(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.D(p,r.fr)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.hr(1),$async$t4)
case 21:w=22
return A.b(m.hE(1),$async$t4)
case 22:l=m.k3
w=(l.e.b!==B.bi?l.gB(0):null).a.a===B.mR?23:24
break
case 23:w=25
return A.b(m.h0(0,B.a_),$async$t4)
case 25:case 24:if(!J.D(p,r.fr)||r.c==null){w=1
break}m.ek(0).bU(new C.cix(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a2(j)
n=A.ak(j)
m=r.w=!1
if(r.c!=null?J.D(p,r.fr):m){r.l(new C.ciy(r))
r.CX("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t4,v)},
bUJ(){var w,v,u,t,s,r=this,q=null,p=new C.ciO(r),o=r.c
o.toString
w=x.w
o=A.ae(o,B.Y,w).w
v=r.c
v.toString
v=B.m.K(B.k.a6(o.a.a*A.ae(v,B.fc,w).w.b),720,1600)
o=x.V
u=A.lF(B.v,-0.035,A.u(q,D.eh_,B.h,q,q,new A.r(B.d_,q,q,A.q(4),A.a([new A.bu(0,B.am,B.D.j(0.5),B.mP,12)],o),q,B.l),q,q,q,q,B.r_,q,q,q),q)
t=r.c
t.toString
w=A.ae(t,B.Y,w).w
t=A.q(6)
o=A.a([new A.bu(0,B.am,B.D.j(0.55),B.rZ,24)],o)
s=x.p
return new A.fz(r.gaf8(),new A.aK(B.Q,q,B.bK,B.u,A.a([new X.a7X(D.b9E,new A.ol(y.h,B.b3,B.v,v,B.b5,q,q,q,q),q),D.b2J,A.dn(A.w(A.a([u,new A.aa(q,w.a.b*0.24,q,q),A.lF(B.v,-0.012,A.u(q,A.w(A.a([D.en_,B.z,p.$2(0,A.d(r.a.c.b,q,q,q,q,q,D.e1i,q,q,q)),B.a7,p.$2(1,A.d(r.a.c.c,q,q,q,q,q,D.e4o,q,q,q)),B.bz,D.dOs,B.Z,D.erC],s),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.r(q,q,q,t,o,D.a5S,B.l),q,q,q,q,D.b8q,q,q,1/0),q)],s),B.n,q,B.d,B.e,0,B.j),q,B.E,q,D.b8g,B.m2,q,!1,B.C)],s),q),q,x.S)},
bUI(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bUJ()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.dR(B.jX,new I.jk(1.7777777777777777,C.dZn(u,1080),o),B.a1,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.e6a,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.K
r=A.q(8)
s=A.a([u,B.L,A.u(o,A.d(p.a.c.b,o,o,o,o,o,D.e0l,o,o,o),B.h,o,o,new A.r(t,o,o,r,o,o,B.l),o,o,s,o,O.Nz,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.Z,A.d(u+" min de leitura",o,o,o,o,o,B.bx,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([B.bz,A.d(u,o,o,o,o,o,A.ad(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(B.iC)
if(p.e)for(q=0;q<6;++q){w=new A.ao(8,8)
s.push(A.u(o,o,B.h,o,o,new A.r(B.f.j(0.07),o,o,new A.aC(w,w,w,w),o,o,B.l),o,16,o,B.bl,o,o,o,o))}else{u=C.b7g(p.d)
if(1+u.length>1)s.push(A.F(A.a([D.btN,B.aW,A.a1(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.ad(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.i,o,B.d,B.e,0,o))}v.push(new A.B(D.b8H,A.w(s,B.n,o,B.d,B.e,0,B.j),o))
w=new A.fz(p.gaf8(),A.dn(A.w(v,B.n,o,B.d,B.e,0,B.j),o,B.E,o,B.W,B.m2,o,!1,B.C),o,x.S)}return w},
bUS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.e2P(e[v]).length
u=C.e2P(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aLi:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cN(0,new C.a9z(d,j),j,0,0,0))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.x,j,j,A.ad(j,j,A.n(o.a)===i?B.f_:B.c4,j,j,j,j,j,j,j,j,10.5,j,j,B.T,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dn(A.w(A.a([o,B.ai,new C.abs(n,w,s,l,m===i,k.gbH5(),j)],q),B.n,j,B.d,B.e,0,B.j),j,B.E,j,D.b8O,B.m2,j,!1,B.C))
return new A.fz(k.gaf8(),A.u(j,new A.aK(B.Q,j,B.X,B.u,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.t:C.b7g(i.d),f=1+g.length,e=A.ae(a3,B.Y,x.w).w,d=A.Zj(B.u,i.as,new C.ciQ(i,g),f,D.fcJ,i.gbha(),B.C),a0=B.D.j(0.55),a1=A.ah(B.o.j(0.55),1),a2=A.q(999)
a2=A.b9(h,A.u(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.e6e,h,h,h),B.h,h,h,new A.r(a0,h,a1,a2,h,h,B.l),h,h,D.fdO,h,B.fh,h,h,h),h,h,h,16,52,h)
a1=A.b9(118,i.bjq(),h,h,h,16,h,h)
a0=A.b9(h,A.aR(A.pv(A.b3(!1,B.H,!0,h,A.aG(!1,A.q(999),!0,new A.aa(64,48,A.aR(A.u(h,U.EN,B.h,h,h,new A.r(B.D.j(0.45),h,h,A.q(999),h,h,B.l),h,30,h,h,h,h,h,64),h,h,h),h),h,!0,h,h,h,h,D.fgW,h,h,h,h,h,h,new C.ciR(a3),h,h,h,h,h,h,h),B.h,h,0,h,h,h,h,h,B.hF),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.y.j(0.97)
v=A.ah(B.o.j(0.45),1)
u=A.q(32)
t=x.V
s=A.a([new A.bu(0,B.am,B.o.j(0.35),B.hI,34),B.XR],t)
r=i.cx
q=r?B.dt:B.cj
r=A.a1(i.a_H(q,"Favoritar",i.gbj8(),r),1)
q=i.cy>0
p=q?K.hT:M.jB
q=A.a1(i.a_H(p,"Avaliar",i.gbd2(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.q(999)
m=i.gbgi()
l=A.ah(B.y,4)
t=A.a([new A.bu(0,B.am,B.o.j(0.55),B.iw,22)],t)
k=i.r
j=k?B.nM:B.du
p=A.b9(h,new A.EN(A.u(h,new A.fc(A.am(j,B.f,new A.z(k,x.l),h,h,34),S.dS,h,B.ac,B.ac,A.oI(),A.hW(),h),B.h,h,h,new A.r(h,h,l,h,t,D.c3p,B.af),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.b9(h,A.cb(B.bs,h,B.E,!1,D.fmc,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,h,!1,B.at),116,h,0,0,-56,h)
l=x.p
l=A.a([d,a2,a1,a0,A.b9(0,new A.bM(B.aY,h,h,new A.b6(B.BJ,new A.B(B.a0O,A.u(h,A.cp(!0,A.F(A.a([r,q,A.a1(A.pv(A.aG(!1,n,!0,new A.aa(92,58,new A.aK(B.v,h,B.X,B.h,A.a([p,t,A.b9(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.e30,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.a1(i.bjl(Aa.ms,"Compartilhar",i.gbj7()),1),A.a1(i.a_H(B.fU,"Comentar",i.gbj5(),i.db.length!==0),1)],l),B.dg,h,B.d,B.e,0,h),B.W,!1),B.h,h,h,new A.r(w,h,v,u,s,h,B.l),h,h,D.fdJ,B.DE,B.dT,h,h,h),h),h),h),h,h,0,0,h,h)],l)
if(i.dx!=null){d=B.y.j(0.97)
a0=A.ah(B.o.j(0.55),1)
a1=A.q(16)
a2=i.dx
a2.toString
l.push(A.b9(132,new A.dS(!0,A.b5(h,h,h,A.u(h,A.d(a2,h,h,h,h,h,D.ebj,h,h,h),B.h,h,h,new A.r(d,h,a0,a1,D.cwj,h,B.l),h,h,D.fdw,h,Az.ed,h,h,h),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h),h),h,h,16,76,h,h))}return new A.aa(h,e.a.b,new A.aK(B.Q,h,B.X,B.u,l,h),h)}}
C.a9z.prototype={
J(){return new C.aRa(null,null)}}
C.aRa.prototype={
gPO(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,B.a0w,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(A.ae(w,B.ak,x.w).w.ax)u.gPO().aR(0)
else{w=u.gPO()
v=w.r
if(!(v!=null&&v.a!=null))w.uR(0,!0)}},
m(){this.gPO().m()
this.b98()},
A(d){var w=null
return new A.dS(!0,new A.da(A.cU(this.gPO(),new C.ch8(this),w,w),w),w)}}
C.aRb.prototype={
aj(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.as()
w=A.aD()
w.r=B.eZ.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bR(new A.x(t,0),new A.x(t,u),w)
for(s=34;s<u;s+=34)a2.bR(new A.x(0,s),new A.x(v,s),w)
$.as()
r=A.aD()
r.r=B.f_.j(0.1).gB(0)
r.b=B.aC
r.c=2
q=v-58
p=u-150
a2.aX(new A.x(q,p),42,r)
a2.aX(new A.x(q,p),31,r)
o=A.aD()
o.r=B.f_.j(0.05).gB(0)
a2.aX(new A.x(v-6,70),54,o)
a2.aX(new A.x(2,u-90),64,o)
n=A.aD()
n.r=B.f_.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b9(A.d6(new A.ac(q,0,q+3.5,0+m),B.j0),n)
a2.aX(new A.x(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b9(A.d6(new A.ac(2,0,5,0+l),B.j0),n)
a2.aX(new A.x(3.5,l+3),2.8,n)
k=A.aD()
k.r=B.f_.j(0.22).gB(0)
k.c=1.2
k.b=B.aC
v-=12
a2.bR(new A.x(12,120),new A.x(v,210),k)
a2.bR(new A.x(v,u-260),new A.x(12,u-170),k)
j=A.aD()
j.r=B.f_.j(0.5).gB(0)
j.c=1.6
j.b=B.aC
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.x(11+(B.m.a3(g+h,2)===0?0:5),90+g*i/4))
i=$.as()
h=A.a([],x.v)
f=new A.bo(i.r,B.a8,null,null,h)
f.I(new A.ci(B.c.gN(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.J)(v),++e){d=v[e]
a0=new A.b2(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.bx(a1)
f.bD()}f.I(new A.b2(B.c.gam(v).a,u))
a2.b6(f,j)
for(g=0;g<v.length;++g){u=B.m.a3(g,2)===0?p:q
i=v[g]
$.as()
h=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
h.r=B.f_.j(0.28).gB(0)
a2.aX(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
u.r=B.f_.gB(0)
a2.aX(h,2.6,u)}},
bl(d){return d.b!==this.b||d.c!==this.c}}
C.aa9.prototype={
A(d){var w=null
return new A.dS(!0,A.lF(B.v,this.c,A.u(w,w,B.h,w,w,new A.r(w,w,w,A.q(4),A.a([new A.bu(0,B.am,B.D.j(0.25),B.dZ,3)],x.V),D.c3y,B.l),w,9,D.ffZ,w,w,w,w,34),w),w)}}
C.aJO.prototype={
A(d){var w,v
if(A.ae(d,B.ak,x.w).w.ax)return this.d
w=this.c
v=B.m.K(w,0,8)*90
return A.fp(new C.bTz(v),this.d,B.ax,A.cH(0,0,620+v,0,0),new A.z("surgimento-caso-blog-"+w,x.O),null,new A.aM(0,1,x.t),x.i)},
gnM(){return this.c}}
C.abs.prototype={
J(){return new C.aTZ()}}
C.aTZ.prototype={
OJ(d){return this.bcG(d)},
bcG(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$OJ=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:n=A.jV(d)
m=!1
if(n!=null)p=n.gex()==="http"||n.gex()==="https"
else p=!1
w=p?2:3
break
case 2:u=5
w=8
return A.b(A.jf(n,B.ei,null),$async$OJ)
case 8:m=f
u=1
w=7
break
case 5:u=4
l=t.pop()
r=A.a2(l)
q=A.ak(l)
w=7
break
case 4:w=1
break
case 7:case 3:if(!m&&s.c!=null)s.a.w.$1("N\xe3o foi poss\xedvel abrir este link agora.")
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$OJ,v)},
yd(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.ezw().bs(w)
if(v==null){m.push(new A.bn(w,n,n,B.a3,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.Z(w,0,t)
m.push(new A.bn(s,n,n,B.a3,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.p(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.tQ(A.cb(n,A.d(s,n,n,n,n,n,e.UL(B.c4,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cut(this,r),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.w_,B.br,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.a5(p,s,"")
s=e.pM(o.length>=3&&o===o.toUpperCase()?D.CP:B.c4,B.q)
m.push(new A.bn(p,n,n,B.a3,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aSt(B.to)
m.push(new A.bn(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.KI(B.bG)
m.push(new A.bn(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.c3T(AA.eE,"monospace",14)
m.push(new A.bn(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.tQ(A.cb(n,A.d(s,n,n,n,n,n,e.UL(B.c4,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cuu(this,s),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.w_,B.br,n))}}}}}}w=B.b.aw(w,t+u[0].length)}return m},
a4T(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.ewB(d),k=l.length
if(k===0)return new A.an5(!1,A.eO(A.bB(n.yd(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.q,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.ar.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.eW((n.a.r?B.ar:B.c4).j(0.85),B.G,12)],v)
else p=m
o=e.c3S(r,k,p)
B.c.v(t,n.yd(l[s],o))
if(s<l.length-1)t.push(new A.bn(" ",m,m,B.a3,m,m,m,m,m,m,o))}return new A.an5(u,A.eO(A.bB(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
a0r(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.hR(v,this.a.f):v},
ayY(d){var w=B.b.p(d),v=x.e
w=A.I(new A.ab(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cus(),v),v.i("au.E"))
return w},
bj4(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.cul(e),h=new C.cur(k,d,g)
if(d==="personagens"){w=A.a([i.$1(Y.rg),B.a7],x.p)
for(v=x.t,u=x.Y,t=0;t<f.length;++t)w.push(new A.oA(new A.aM(0,1,v),new C.cum(),new A.eg(new C.cun(k,f,t),j),B.ax,new A.aS(1000*(450+t*140)),j,j,u))
return h.$1(A.w(w,B.n,j,B.d,B.e,0,B.j))}if(d==="cenas"){w=i.$1(D.brV)
return h.$1(A.w(A.a([w,B.ai,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.i_:D.i0).wy(12.5,1.4),j,j,j),B.z,new A.aa(j,292,G.fX(!0,j,j,new C.cuo(k,f),f.length,new A.z("carrossel-cenas-blog-"+g,x.O),j,j,j,B.a9,new C.cup(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.j))}if(d==="destaque"){w=A.a([i.$1(AC.lr),B.z],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.J)(f),++s){r=f[s]
u=(k.a.r?D.i_:D.i0).wy(16,1.55)
q=k.yd(r,u)
w.push(new A.B(A4.kH,A.eO(new A.bn(j,q,j,B.a3,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.w(w,B.n,j,B.d,B.e,0,B.j))}if(d==="quadros")return h.$1(A.w(A.a([i.$1(Ah.yX),B.a7,A.d8(new C.cuq(k,f))],x.p),B.n,j,B.d,B.e,0,B.j))
w=x.p
v=A.a([i.$1(Ax.im),B.a7],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.at(t===f.length-1?B.c4:B.o.j(0.45),1,B.B,-1)
q=new A.ao(16,16)
o=t+1
n=A.u(B.v,A.d(""+o,j,j,j,j,j,B.iE,j,j,j),B.h,j,j,D.aJJ,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.i_:D.i0).wy(15,1.5)
m=k.yd(m,l)
u=A.a([A.u(j,A.F(A.a([n,B.ag,new A.aN(1,B.P,A.eO(new A.bn(j,m,j,B.a3,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),B.n,j,B.d,B.e,0,j),B.h,j,j,new A.r(u,j,new A.br(p,p,p,p),new A.aC(q,q,q,q),j,j,B.l),j,j,j,j,B.hy,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aRo)
B.c.v(v,u)}return h.$1(A.w(v,B.n,j,B.d,B.e,0,B.j))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.eRT(A.a5(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.p(l)
if(k.length===0){++n
continue}j=$.eA_().bs(k)
if(j!=null){l=j.b
i=l[1]
i.toString
l=l[2]
l.toString
h=B.b.p(l);++n
g=A.a([],q)
for(;;){if(!(n<m&&B.b.p(w[n])!==":::"))break
f=B.b.p(w[n])
if(f.length!==0)g.push(f);++n}++n
e=p+1
v.push(c3.bj4(i,h,g,p))
p=e
continue}d=$.eAq().bs(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.p(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.at(B.f_.j(0.55),1,B.B,-1)
a2=new A.ao(20,20)
a2=new A.r(l,c4,new A.br(a1,a1,a1,a1),new A.aC(a2,a2,a2,a2),A.a([new A.bu(0,B.am,B.eZ.j(0.18),B.fB,18)],t),c4,B.l)
l=a2}else l=c4
a2=new A.ao(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.ne(m)
a5=A.u(B.v,D.a5h,B.h,B.eZ,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.u(c4,new A.uo(new A.aC(a2,a2,a2,a2),B.a1,new A.kr(new A.ov(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.S,c4,c4,c4,c4),!1,!1,c4,!1,!1,new I.jk(1.6,new A.ol(m,B.b3,B.v,1080,B.b5,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.P(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.B(B.DC,A.d(a0,c4,c4,c4,c4,c4,D.ea_,B.I,c4,c4),c4))
v.push(new A.B(L.kI,A.w(m,B.i,c4,B.d,B.e,0,B.j),c4));++n
continue}i=!1
if(B.b.R(k,c5))if(B.b.cT(k,c5)){i=l.length
if(1>i)A.az(A.fL(1,0,i,c4,c4))
i=A.dm(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.V("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.p(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.ayY(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.p(i)
if(B.b.R(a2,c5))if(B.b.cT(a2,c5)){l=i.length
if(1>l)A.az(A.fL(1,0,l,c4,c4))
l=A.dm(i,c5,1)}}if(!l)break
a7.push(c3.ayY(w[n]));++n}a8=o+1
m=c3.a.r?B.CB:D.aZz
a1=new A.at(B.o.j(0.55),1,B.B,-1)
l=new A.ao(18,18)
i=A.a([new A.bu(0,B.am,B.o.j(0.22),B.iw,18)],t)
a2=Av.bTT(B.o.j(0.35))
a3=c3.a.r?B.eZ:D.aZj
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.J)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.i_:D.i0).a7R(B.c4,13,B.q)
b2=c3.yd(b0,b1)
a4.push(new A.B(B.hb,A.eO(new A.bn(c4,b2,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new H.ks(new A.r(a3,c4,c4,c4,c4,c4,B.l),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.J)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.i_:D.i0).wy(13,1.45)
b1=c3.yd(b1,b2)
a5.push(new A.B(B.hb,A.eO(new A.bn(c4,b1,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new H.ks(c4,a5))}v.push(A.u(c4,new A.KK(B.a9,!1,c4,c4,c4,H.a0m(a2,a3,c4,W.Y3,Au.tl),B.E,c4,c4),B.a1,c4,c4,new A.r(m,c4,new A.br(a1,a1,a1,a1),new A.aC(l,l,l,l),i,c4,B.l),c4,c4,new A.z("tabela-blog-"+o,s),L.kI,c4,c4,c4,c4))
o=a8
continue}b4=$.eBN().bs(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.a5(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.i_:D.i0
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.aZR
else if(l)l=B.c4
else l=b5===2?D.CP:B.c4
v.push(new A.B(new A.P(0,i,0,10),c3.a0r(c3.a4T(m,a3.c4o(l,B.ae,"PlusJakartaSans",a4,B.T,1.25,a5))),c4));++n
continue}f=$.eAx().bs(k)
b8=$.eBc().bs(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.i_:D.i0).pM(B.c4,B.q),c4,c4,c4)
v.push(new A.B(D.b9r,A.F(A.a([new A.aa(24,c4,m,c4),new A.aN(1,B.P,c3.a0r(c3.a4T(c0,c3.a.r?D.i_:D.i0)),c4)],c6),B.n,c4,B.d,B.e,0,c4),c4));++n
continue}if(B.b.R(k,"> ")){m=B.o.j(0.1)
l=B.b.aw(k,2)
v.push(A.u(c4,c3.a0r(c3.a4T(l,c3.a.r?D.i_:D.i0)),B.h,c4,c4,new A.r(m,c4,D.aIC,D.aHW,c4,c4,B.l),c4,c4,c4,B.ih,B.yh,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b3Q);++n
continue}c1=B.b.R(k,"Foto:")||B.b.R(k,"Fonte:")||B.b.R(k,"Legenda:")||B.b.R(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.i_:D.i0).c3X(B.a4,12,B.bG)
i=c3.yd(k,l)
l=new A.cZ(B.v,c4,c4,A.eO(new A.bn(c4,i,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.a0r(c3.a4T(k,c3.a.r?D.i_:D.i0))
v.push(new A.B(new A.P(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aJO(c2,v[c2],c4))}else c6=v
return A.w(c6,B.n,c4,B.d,B.e,0,B.j)}}
C.ast.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.Md.prototype={
aoD(d){return B.c.aN(this.r,new C.c_V(B.b.p(d).toLowerCase()))},
gaq(){return this.b}}
C.I4.prototype={
gaq(){return this.b}}
C.aL7.prototype={
A(d){return new C.a9D(34,B.lk,1,B.me,46,1,B.hY,null)}}
C.aHm.prototype={
A(d){return new C.aCz(!0,D.dl0,7,0.14,3,B.qU,null,null)},
gdz(){return B.qU}}
C.aCz.prototype={
A(d){var w=this,v=null
return A.fp(new C.bsq(w),new A.eL(!1,new A.dS(!1,new A.da(w.d,v),v),v),B.ac,R.ij(d,w.w),v,new C.bsr(w),new A.aM(v,1,x.t),x.i)}}
C.aSO.prototype={
oX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e<=0)return new A.bo($.as().r,B.a8,f,f,A.a([],x.v))
if(e>=1){e=new A.bo($.as().r,B.a8,f,f,A.a([],x.v))
e.I(new A.mf(new A.ac(0,0,0+d.a,0+d.b)))
return e}w=new A.xg()
w.t0(g.e)
v=d.a
u=d.b
t=new A.x(v,u).gdw()
s=new A.bo($.as().r,B.a8,f,f,A.a([],x.v))
for(r=g.c,q=0;q<r;++q){p=q*2.399963+w.mg()*0.6
o=Math.sqrt(q/r)*0.46
n=Math.cos(p)
m=Math.sin(p)
l=q===0
k=l?0:0.06+0.3*w.mg()
j=B.k.K((e-k)/(1-k),0,1)
i=w.mg()
if(j<=0)continue
h=D.b23.a8(0,j)
l=l?0.92:0.72
g.bCX(s,new A.x(v*(0.5+n*o),u*(0.5+m*o)),t*(0.34*h+0.66*j*j*j)*l,i*6.28)}return s},
bCX(d,e,f,g){var w,v,u,t,s,r,q,p=A.a([],x.g)
for(w=0;w<26;++w)p.push(new C.cr1(this,w,g,e,f).$0())
v=new C.cr2(p)
u=v.$1(25)
d.I(new A.ci(u.a,u.b))
for(t=d.r,w=0;w<26;++w){s=v.$1(w)
r=p[w]
r=new A.eC(r.a,r.b,s.a,s.b)
t.push(r)
q=d.f
if(q!=null)r.bx(q)
d.bD()}d.I(new A.du())},
qm(d){var w=this
return d.b!==w.b||d.c!==w.c||d.d!==w.d||d.e!==w.e}}
C.a9D.prototype={
J(){return new C.aRc(At.e7V(21),B.aA,new A.dP(0,$.aB()),0,null,B.a_,A.ar(x.y),null,1,!1)},
gjF(d){return this.c}}
C.aRc.prototype={
a2(){this.a7()
this.aFW()},
aFW(){var w,v,u,t,s,r=this,q=new A.xg()
q.t0(8)
w=r.a.c
r.e=N.e7h(w)
r.f=N.e7h(w)
v=x.n
u=A.a([],v)
for(t=0;t<w;++t)u.push(q.mg())
r.r=u
u=A.a([],v)
for(t=0;t<w;++t)u.push(0.9+0.2*q.mg())
r.w=u
v=A.a([],v)
for(t=0;t<w;++t)v.push(0.35+0.65*q.mg())
r.x=v
r.y=A.db(w,0,!1,x.i)
for(t=0;t<w;++t){v=r.e
u=v.b
s=q.mg()
u.$flags&2&&A.bt(u)
u[t]=s
v=v.c
s=Math.pow(q.mg(),1.35)
v.$flags&2&&A.bt(v)
v[t]=1-0.86*s}},
garG(){return this.a.w},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c)w.aFW()
w.nZ()},
or(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.c,d=a1/Math.max(0.1,f.f.a/1e6)
for(w=g.r,v=g.e,u=g.z,t=u.a,u=u.b,s=g.y,r=g.w,q=0;q<e;++q){w===$&&A.e()
p=w[q]
r===$&&A.e()
p+=d*r[q]
w[q]=p
if(p<1)continue
w[q]=p-1
s===$&&A.e()
s[q]=1
for(o=0;o<e;++o){if(o===q)continue
v===$&&A.e()
p=v.b
n=(p[o]-p[q])*t
p=v.c
m=(p[o]-p[q])*u
l=n*n+m*m
if(l>26e3)continue
k=w[o]
if(k<0.14)continue
w[o]=Math.min(1,k+0.05*f.e*k*(1-l/26e3))}}j=Math.exp(-a1*3.4)
for(f=g.d,q=0;q<e;++q){w=g.y
w===$&&A.e()
w[q]=w[q]*j
w=g.e
w===$&&A.e()
i=f.a73(w.b[q]*2.4+q*0.37,w.c[q]*2.4,g.wL$*0.14)*9
w=g.x
w===$&&A.e()
h=0.02*w[q]*a1
w=g.e.b
v=w[q]
u=Math.cos(i)
w.$flags&2&&A.bt(w)
w[q]=v+u*h
u=g.e.c
v=u[q]
w=Math.sin(i)
u.$flags&2&&A.bt(u)
u[q]=v+w*h*0.8
w=g.e
v=w.b
if(v[q]<-0.05){v.$flags&2&&A.bt(v)
v[q]=1.05}if(v[q]>1.05){v.$flags&2&&A.bt(v)
v[q]=-0.05}w=w.c
v=B.k.K(w[q],0.06,1)
w.$flags&2&&A.bt(w)
w[q]=v}},
adJ(){var w,v,u
for(w=this.a.c,v=this.y,u=0;u<w;++u){v===$&&A.e()
v[u]=B.m.a3(u,3)===0?0.8:0.18}},
bTW(d){var w,v,u,t,s,r,q,p=this
for(w=d.a,v=d.b,u=0;u<p.a.c;++u){t=p.e
t===$&&A.e()
s=t.b[u]
r=p.z
s=s*r.a-w
r=t.c[u]*r.b-v
q=Math.sqrt(s*s+r*r)
if(q<90){t=p.r
t===$&&A.e()
t[u]=1-0.0022*q}}p.nZ()},
A(d){return A.d8(new C.cha(this))}}
C.aRZ.prototype={
aj(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this.b,b3=b2.e
b3===$&&A.e()
w=b2.f
w===$&&A.e()
v=this.c
u=v.d
t=u.M()
s=A.aH(u,B.f,0.7).M()
for(u=b3.a,r=b2.x,b2=b2.y,q=b3.w,p=q.$flags|0,o=b3.r,n=o.$flags|0,m=b3.f,v=v.r,l=m.$flags|0,k=w.w,j=k.$flags|0,i=w.r,h=i.$flags|0,g=w.f,f=g.$flags|0,e=w.b,d=b3.b,a0=b5.a,a1=e.$flags|0,a2=w.c,a3=b3.c,a4=b5.b,a5=a2.$flags|0,a6=d.$flags|0,a7=a3.$flags|0,a8=0;a8<u;++a8){r===$&&A.e()
a9=r[a8]
b2===$&&A.e()
b0=b2[a8]
p&2&&A.bt(q)
q[a8]=t
n&2&&A.bt(o)
o[a8]=(0.05+0.85*b0)*a9
l&2&&A.bt(m)
m[a8]=v*a9*(0.45+0.75*b0)
j&2&&A.bt(k)
k[a8]=s
h&2&&A.bt(i)
i[a8]=(0.2+0.8*b0)*a9
f&2&&A.bt(g)
g[a8]=(1.6+2.2*b0)*a9*1.4
b1=d[a8]
a1&2&&A.bt(e)
e[a8]=b1*a0
b1=a3[a8]
a5&2&&A.bt(a2)
a2[a8]=b1*a4
b1=e[a8]
a6&2&&A.bt(d)
d[a8]=b1
b1=a2[a8]
a7&2&&A.bt(a3)
a3[a8]=b1}b3.apz(b4,B.x7,Aw.ao3)
w.c5S(b4,B.x7)
for(a8=0;a8<u;++a8){b2=e[a8]
a6&2&&A.bt(d)
d[a8]=b2/a0
b2=a2[a8]
a7&2&&A.bt(a3)
a3[a8]=b2/a4}},
bl(d){return!0}}
C.asu.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=Aj.fn(w)
w=s.c
w.toString
v=Ak.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
C.b3B.prototype={
ah(){this.b99()
this.nZ()},
m(){var w=this.oC$
if(w!=null)w.m()
w=this.ma$
w.a4$=$.aB()
w.Y$=0
this.b9a()}}
var z=a.updateTypes(["C(tX)","a9<~>()","~()","U<c,@>(tX)","TF(A)","~(p)","C(j5)","~(c)","tX(U<c,@>)"])
C.e3B.prototype={
$1(d){return d.dB(0).toUpperCase()},
$S:14}
C.e3x.prototype={
$1(d){var w=d.dB(1)
w.toString
if(B.b.p(w).length===0)w="Abrir link"
else{w=d.dB(1)
w.toString}return w},
$S:14}
C.dZo.prototype={
$2(d,e){return d+e},
$S:44}
C.e18.prototype={
$1(d){var w=B.b.p(d),v=A.V("^!\\[[^\\]]*\\]\\([^)\\s]+\\)$",!0,!1,!1,!1)
if(v.b.test(w))return 300
if(B.b.R(w,"Foto:"))return 90
if(B.b.R(w,":::cenas"))return 700
if(B.b.R(w,":::personagens"))return 900
if(B.b.R(w,":::"))return 300+B.k.a6(w.length*0.4)
if(B.b.R(w,"|"))return 380+B.k.a6(w.length*0.5)
v=A.V("^#{1,6}\\s",!0,!1,!1,!1)
if(v.b.test(w))return 150+w.length
return w.length+70},
$S:93}
C.e17.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a5(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dOt.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a51(w)==null&&!D.dRa.k(0,B.b.p(d.e))},
$S:z+0}
C.d1L.prototype={
$0(){var w=this.a,v=J.dE(x.j.a(B.R.bw(0,this.b,null)),x.P),u=A.M(v).i("ab<b7.E,tX>")
v=A.I(new A.ab(v,C.et_(),u),u.i("au.E"))
w.d=C.e9V(v)
w.f=!1},
$S:0}
C.d1M.prototype={
$2(d,e){var w=$.b4().b
w===$&&A.e()
return w.a1("blog_edicao_posts").aB(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").ab("publicado",!0).bi(0,"data_publicacao",!1).bi(0,"id",!1).cO(d,e).aH(0,B.bh)},
$S:110}
C.d1N.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.d1O.prototype={
$1(d){return d.aJ()},
$S:z+3}
C.d1P.prototype={
$0(){var w=this.a
w.d=C.e9V(this.b)
w.f=!1},
$S:0}
C.d1Q.prototype={
$0(){var w=this.a
w.d=C.e9V(w.d)
w.r=w.f=!1},
$S:0}
C.d1X.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.d1J.prototype={
$0(){},
$S:0}
C.d1K.prototype={
$1(d){return new C.TF(this.a,null)},
$S:z+4}
C.d20.prototype={
$1(d){var w=this.a
return w.l(new C.d2_(w,d))},
$S:2}
C.d2_.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d21.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.d22.prototype={
$0(){var w=this.a
return w.l(new C.d1Z(w))},
$S:0}
C.d1Z.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.d23.prototype={
$1(d){return this.a.aoD(d.e)},
$S:z+0}
C.d24.prototype={
$0(){var w=this.a
return w.l(new C.d1Y(w,this.b))},
$S:0}
C.d1Y.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.d25.prototype={
$2(d,e){var w=null
return A.u(w,w,B.h,w,w,new A.r(B.f.j(0.06),w,w,A.q(20),w,w,B.l),w,220,w,B.fS,w,w,w,w)},
$S:130}
C.d26.prototype={
$2(d,e){return this.a.ayV(this.b[e])},
$S:26}
C.d28.prototype={
$2(d,e){return B.a7},
$S:11}
C.d27.prototype={
$2(d,e){return this.a.ayV(this.b[e])},
$S:26}
C.d1S.prototype={
$1(d){return this.a.aoD(d.e)},
$S:z+0}
C.d1T.prototype={
$0(){var w=this.a
return w.l(new C.d1R(w,this.b))},
$S:0}
C.d1R.prototype={
$0(){return this.a.z=B.c.gN(this.b).e},
$S:0}
C.d1V.prototype={
$2(d,e){return B.cd},
$S:11}
C.d1U.prototype={
$2(d,e){return this.a.ayW(this.b[e],this.c,e+1)},
$S:26}
C.d1W.prototype={
$0(){return this.a.NY(this.b)},
$S:0}
C.ciU.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=A.a([t.a.c.b],x.s)
if(A.n(t.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a51(t.a.c.a)!=null)w.push(t.a.c.c)
v=t.d
B.c.v(w,C.e2P(v.length===0?t.a.c.c:v))
v=t.f.k3
u=C.f5f(w,(v.e.b!==B.bi?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.ciT(t,u))
t.ax8(u)}},
$S:5}
C.ciT.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ciV.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mR)w.l(new C.ciS(w))},
$S:188}
C.ciS.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.ciN.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.qk(x.w)
w=w==null?null:w.w.ax
A.tC(v,0.32,B.iz,B.ax,w===!0?B.a_:B.er)},
$S:5}
C.ciP.prototype={
$2(d,e){},
$S:22}
C.ciz.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ciG.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ciH.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.ciF.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.lk(u.b,A.n(t.a.c.a))
w=A.c6(J.v(u.c,A.n(t.a.c.a)))
w=w==null?null:B.k.aa(w)
t.cy=w==null?0:w
v=J.v(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bI(v,new C.ciE(),x.N)
w=A.I(w,w.$ti.i("au.E"))}else w=B.t
t.db=w},
$S:0}
C.ciE.prototype={
$1(d){return A.n(d)},
$S:25}
C.ciA.prototype={
$0(){return this.a.cy=B.m.K(this.b,1,5)},
$S:0}
C.ciI.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.cil.prototype={
$1(d){return new A.lD(new C.cik(this.a),null)},
$S:83}
C.cik.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.u(p,p,B.h,p,p,new A.r(B.c4.j(0.55),p,p,A.q(999),p,p,B.l),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.j8,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?K.hT:M.jB
v.push(A.bd(p,p,p,p,A.am(q,r?B.c4:B.m6,p,p,p,p),38,new A.z("avaliar-blog-"+s,u),new C.cij(n,t,e),p,p,p,s+" de 5",p))}return A.cp(!0,new A.B(D.b8B,A.w(A.a([o,B.bz,D.eko,B.ai,m,B.a7,A.F(v,B.i,p,B.aq,B.e,0,p)],w),B.i,p,B.d,B.F,0,B.j),p),B.W,!0)},
$S:199}
C.cij.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.OD(u.b),$async$$0)
case 2:u.c.$1(new C.cii())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cii.prototype={
$0(){},
$S:0}
C.cit.prototype={
$1(d){return new A.lD(new C.cis(this.a,this.b),null)},
$S:83}
C.cis.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.ae(d,B.fp,q).w
q=A.ae(d,B.Y,q).w
w=A.aR(A.u(r,r,B.h,r,r,new A.r(B.c4.j(0.55),r,r,A.q(999),r,r,B.l),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.dlZ:G.fX(!0,r,r,new C.cio(v),u,r,r,r,r,B.C,new C.cip(),!0)
t=this.b
s=x.p
return A.cp(!0,new A.B(new A.P(24,14,24,24+p.f.d),new A.b6(new A.aE(0,1/0,0,q.a.b*0.72),A.w(A.a([w,B.bz,D.esE,B.z,new A.bR(1,B.ap,u,r),B.a7,A.F(A.a([A.a1(A.d3(r,B.t,!1,r,!0,B.u,r,A.d5(),t,r,r,r,r,r,2,A.em(r,new A.cc(4,A.q(18),new A.at(B.o.j(0.45),1,B.B,-1)),r,r,r,r,r,r,!0,new A.cc(4,A.q(18),new A.at(B.o.j(0.45),1,B.B,-1)),r,r,r,r,r,B.y,!0,r,r,r,r,new A.cc(4,A.q(18),D.aIz),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.E,!0,r,r,!0,r,!1,r,B.aT,r,r,r,D.fdq,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.ciq(v,t,e),r,!1,r,r,!1,r,!0,r,B.an,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ah,r,B.b1,r,B.IH,r,r),1),B.ag,A7.yj(r,D.bwi,D.fbE,new C.cir(v,t,e),A.ih(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.dg,r,B.d,B.e,0,r)],s),B.n,r,B.d,B.F,0,B.j),r),r),B.W,!0)},
$S:199}
C.cip.prototype={
$2(d,e){return B.L},
$S:11}
C.cio.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ah(B.o.j(0.35),1),t=A.q(16)
return A.u(w,A.d(this.a.db[e],w,w,w,w,w,B.bu,w,w,w),B.h,w,w,new A.r(v,w,u,t,w,w,B.l),w,w,w,w,B.bc,w,w,w)},
$S:130}
C.ciq.prototype={
$1(d){return this.b_s(d)},
b_s(d){var w=0,v=A.m(x.H),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.HG(d),$async$$1)
case 2:u.b.cl(0,B.bO)
u.c.$1(new C.cin())
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1343}
C.cin.prototype={
$0(){},
$S:0}
C.cir.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.HG(t.a.a),$async$$0)
case 2:t.cl(0,B.bO)
u.c.$1(new C.cim())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cim.prototype={
$0(){},
$S:0}
C.ciL.prototype={
$0(){return this.a.dx=this.b},
$S:0}
C.ciM.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ciK(w))},
$S:0}
C.ciK.prototype={
$0(){return this.a.dx=null},
$S:0}
C.ciJ.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.ciB.prototype={
$0(){return this.a.CX(this.b)},
$S:0}
C.ciC.prototype={
$0(){var w=this.a
return w.R9(w.ay-1)},
$S:0}
C.ciD.prototype={
$0(){var w=this.a
return w.R9(w.ay+1)},
$S:0}
C.civ.prototype={
$0(){this.a.r=!1},
$S:0}
C.ciw.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.cix.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.fr:v){w.l(new C.ciu(w))
w.CX("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}},
$S:22}
C.ciu.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ciy.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ciO.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.ar.j(0.42):B.K
w=A.q(8)
return A.u(v,e,B.h,v,v,new A.r(t,v,v,w,u.x===d?A.a([new A.bu(1,B.am,B.ar.j(0.55),B.G,18)],x.V):v,v,B.l),v,v,s,v,O.Nz,v,v,v)},
$S:1344}
C.ciQ.prototype={
$2(d,e){var w=this.a
return e===0?w.bUI():w.bUS(e-1,this.b)},
$S:26}
C.ciR.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.ch8.prototype={
$2(d,e){var w=this.a,v=w.gPO().x
v===$&&A.e()
return A.cF(null,null,D.fiQ,new C.aRb(v,w.a.c,null),B.Ag)},
$S:105}
C.bTz.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.k.K((e*(620+v)-v)/620,0,1)
return A.fo(A.f1(A.eV(B.v,f,w,0.985+0.015*u,w,w),new A.x(0,26*(1-u))),w,u)},
$S:89}
C.cuv.prototype={
$1(d){return"**"+A.n(d.dB(1))+"** "},
$S:14}
C.cuw.prototype={
$1(d){return"**"+A.n(d.dB(1))+"** "},
$S:14}
C.cux.prototype={
$1(d){return A.n(d.dB(1))+"*"+A.n(d.dB(2))+"* "},
$S:14}
C.cuy.prototype={
$1(d){var w=d.dB(1)
w.toString
return w},
$S:14}
C.cut.prototype={
$0(){return this.a.OJ(this.b)},
$S:0}
C.cuu.prototype={
$0(){return this.a.OJ(this.b)},
$S:0}
C.cus.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.cul.prototype={
$1(d){var w=null,v=A.q(10)
return A.F(A.a([A.u(w,A.am(d,B.f,w,w,w,19),B.h,w,w,new A.r(w,w,w,v,w,D.a5T,B.l),w,34,w,w,w,w,w,34),B.ag,A.a1(A.d(this.a,w,w,w,w,w,D.e0N,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w)},
$S:1345}
C.cur.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.cup:D.cJm,s=A.ah((u?B.f_:B.o).j(0.55),1),r=A.q(20),q=A.a([new A.bu(0,B.am,B.o.j(0.25),B.fB,20)],x.V)
v=v.a.r?new A.aK(B.Q,w,B.X,B.h,A.a([d,D.dyP,D.dyL],x.p),w):d
return A.u(w,v,B.h,w,w,new A.r(w,w,s,r,q,new A.aY(B.aI,B.b2,B.O,t,w,w),B.l),w,w,new A.z("bloco-visual-blog-"+this.b+"-"+this.c,x.O),Ar.N0,B.ad,w,w,w)},
$S:339}
C.cum.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,18*(1-e))),null,e)},
$S:89}
C.cun.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.q(16),q=A.ah(B.o.j(0.35),1),p=A.dR(Ao.x9,new A.aa(104,124,C.dZn(B.b.p(t[0]),u),u),B.a1,u),o=t.length,n=o>1?B.b.p(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.i_:D.i0).aSO(17,B.al,1.3),u,u,u)
w=o>2?B.b.p(t[2]):""
v=x.p
w=A.a([n,B.aa,A.d(w,u,u,u,u,u,(m.a.r?D.i_:D.i0).wy(14,1.45),u,u,u)],v)
if(o>3){o=B.b.p(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.i_:D.i0).wy(11,1.35),u,u,u))}return A.u(u,A.F(A.a([p,B.cd,A.a1(new A.B(D.b8X,A.w(w,B.n,u,B.d,B.e,0,B.j),u),1),B.ag],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.r(s,u,q,r,u,u,B.l),u,u,u,B.cm,u,u,u,u)},
$S:293}
C.cup.prototype={
$2(d,e){return B.V},
$S:11}
C.cuo.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.p(u[0]):"",r=t>1?B.b.p(u[1]):"",q=t>2?B.b.p(u[2]):""
t=A.dR(A.q(14),new A.aa(248,176,C.dZn(s,720),v),B.a1,v)
w=this.a
t=A.a([t,B.L,A.d(r,v,3,B.x,v,v,(w.a.r?D.i_:D.i0).aSO(13.5,B.q,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.x,v,v,(w.a.r?D.i_:D.i0).wy(11,1.35),v,v,v))
return new A.aa(248,v,A.w(t,B.n,v,B.d,B.e,0,B.j),v)},
$S:11}
C.cuq.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.at(B.o.j(0.45),1,B.B,-1)
q=new A.ao(16,16)
p=t+1
o=A.u(B.v,A.d(""+p,l,l,l,l,l,B.iE,l,l,l),B.h,l,l,B.i8,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.i_:D.i0).wy(14,1.45)
n=u.yd(n,m)
w.push(new A.aa(i,l,A.u(l,A.w(A.a([o,B.L,A.eO(new A.bn(l,n,l,B.a3,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.r(s,l,new A.br(r,r,r,r),new A.aC(q,q,q,q),l,l,B.l),l,l,l,l,B.bc,l,l,l),l))}return A.cE(B.aG,w,B.aX,l,10,10)},
$S:103}
C.c_V.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1}
C.bsr.prototype={
$0(){An.rc(this.a.x)},
$S:0}
C.bsq.prototype={
$3(d,e,f){var w=this.a,v=e===1?B.h:B.a1
return A.AT(f,v,new C.aSO(e,w.e,w.f,w.r,null))},
$S:1831}
C.cr1.prototype={
$0(){var w=this,v=w.b/26*2*3.141592653589793,u=w.c,t=Math.sin(v*3+u),s=Math.sin(v*5-u*2)
u=Math.sin(v*11+u*3)
return w.d.ak(0,new A.x(Math.cos(v),Math.sin(v)).aY(0,w.e*(1+w.a.d*(t*0.5+s*0.32+u*0.18))))},
$S:534}
C.cr2.prototype={
$1(d){var w=this.a
return w[B.m.a3(d,26)].ak(0,w[(d+1)%26]).fz(0,2)},
$S:340}
C.cha.prototype={
$2(d,e){var w,v,u=null,t=this.a
t.z=new A.al(A.aF(1/0,e.a,e.b),A.aF(1/0,e.c,e.d))
w=A.a([],x.p)
w.push(t.a.x)
v=t.a
v.toString
w.push(A.kC(new A.da(A.cF(u,u,u,new C.aRZ(t,v,t.ma$),B.aA),u),B.u,u))
return A.q5(B.bs,new A.aK(B.Q,u,B.bK,B.u,w,u),u,u,new C.ch9(t),u,u,u,u,u)},
$S:543}
C.ch9.prototype={
$1(d){return this.a.bTW(d.gen())},
$S:74};(function aliases(){var w=C.ast.prototype
w.b98=w.m
w=C.asu.prototype
w.b99=w.ah
w.b9a=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"et_","eT0",8)
var t
v(t=C.ako.prototype,"gbha","bhb",5)
v(t,"gaf8","bh3",6)
u(t,"gbd2","bd3",2)
u(t,"gbj5","bj6",2)
v(t,"gbH5","CX",7)
u(t,"gbj8","OK",1)
u(t,"gbj7","a_D",1)
u(t,"gbgi","t4",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.e3B,C.e3x,C.e18,C.dOt,C.d1N,C.d1O,C.d1X,C.d1K,C.d20,C.d23,C.d1S,C.ciU,C.ciV,C.ciN,C.ciE,C.cil,C.cit,C.ciq,C.bTz,C.cuv,C.cuw,C.cux,C.cuy,C.cus,C.cul,C.cur,C.cum,C.cun,C.c_V,C.bsq,C.cr2,C.ch9])
v(A.cn,[C.dZo,C.d1M,C.d25,C.d26,C.d28,C.d27,C.d1V,C.d1U,C.ciP,C.cik,C.cis,C.cip,C.cio,C.cix,C.ciO,C.ciQ,C.ch8,C.cup,C.cuo,C.cuq,C.cha])
v(A.c7,[C.e17,C.d1L,C.d1P,C.d1Q,C.d1J,C.d2_,C.d21,C.d22,C.d1Z,C.d24,C.d1Y,C.d1T,C.d1R,C.d1W,C.ciT,C.ciS,C.ciz,C.ciG,C.ciH,C.ciF,C.ciA,C.ciI,C.cij,C.cii,C.cin,C.cir,C.cim,C.ciL,C.ciM,C.ciK,C.ciJ,C.ciB,C.ciC,C.ciD,C.civ,C.ciw,C.ciu,C.ciy,C.ciR,C.cut,C.cuu,C.bsr,C.cr1])
v(A.T,[C.tX,C.Md,C.I4])
v(A.Q,[C.La,C.TF,C.a9z,C.abs,C.a9D])
v(A.Z,[C.b0z,C.ako,C.ast,C.aTZ,C.asu])
u(C.aRa,C.ast)
v(A.bx,[C.aRb,C.aRZ])
v(A.S,[C.aa9,C.aJO,C.aL7,C.aHm,C.aCz])
u(C.aSO,A.y3)
u(C.b3B,C.asu)
u(C.aRc,C.b3B)
w(C.ast,A.et)
w(C.asu,Al.f7)
w(C.b3B,Am.Fh)})()
A.bl(b.typeUniverse,JSON.parse('{"TF":{"Q":[],"h":[]},"a9z":{"Q":[],"h":[]},"abs":{"Q":[],"h":[]},"La":{"Q":[],"h":[]},"b0z":{"Z":["La"]},"ako":{"Z":["TF"]},"aRa":{"Z":["a9z"]},"aRb":{"bx":[],"aP":[]},"aa9":{"S":[],"h":[]},"aJO":{"S":[],"h":[]},"aTZ":{"Z":["abs"]},"aL7":{"S":[],"h":[]},"aHm":{"S":[],"h":[]},"aCz":{"S":[],"h":[]},"aSO":{"aP":[]},"a9D":{"Q":[],"h":[]},"aRc":{"Z":["a9D"]},"aRZ":{"bx":[],"aP":[]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.G
return{V:w("o<bu>"),W:w("o<E>"),R:w("o<fQ>"),E:w("o<N<c>>"),g:w("o<x>"),v:w("o<dG>"),L:w("o<+(c,c)>"),q:w("o<eW>"),s:w("o<c>"),T:w("o<ks>"),p:w("o<h>"),k:w("o<tX>"),n:w("o<O>"),X:w("o<p>"),A:w("ch<Z<Q>>"),j:w("N<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("ab<c,c>"),w:w("dc"),S:w("fz<j5>"),N:w("c"),Y:w("oA<O>"),t:w("aM<O>"),O:w("z<c>"),l:w("z<C>"),y:w("hw"),i:w("O"),z:w("@"),r:w("p"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WF=new A.ep(0.44,0)
D.aHW=new A.aC(B.aD,B.eS,B.aD,B.eS)
D.aIz=new A.at(B.c4,1,B.B,-1)
D.aIp=new A.at(B.o,4,B.B,-1)
D.aIC=new A.br(B.A,B.A,B.A,D.aIp)
D.aJ2=new A.aE(32,1/0,28,1/0)
D.CP=new A.E(1,1,0.4196078431372549,0.5058823529411764,B.p)
D.ci4=w([D.CP,B.o],x.W)
D.a5T=new A.aY(B.a2,B.aE,B.O,D.ci4,null,null)
D.aJJ=new A.r(null,null,null,null,null,D.a5T,B.af)
D.aZl=new A.E(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.p)
D.aXJ=new A.E(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.p)
D.cLs=w([D.aZl,D.aXJ],x.W)
D.a5S=new A.aY(B.aI,B.b2,B.O,D.cLs,null,null)
D.aLi=new A.r(null,null,null,null,null,D.a5S,B.l)
D.bsq=new A.ai(62837,"MaterialIcons",!1)
D.bwr=new A.a7(D.bsq,22,B.c4,null,null,null)
D.dm1=new A.B(AD.N1,D.bwr,null)
D.aRo=new A.cZ(B.v,null,null,D.dm1,null)
D.a_s=new A.E(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.p)
D.aZj=new A.E(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.p)
D.aZz=new A.E(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.p)
D.aZR=new A.E(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.p)
D.b23=new A.hA(0.165,0.84,0.44,1)
D.aYt=new A.E(0.13333333333333333,0,0,0,B.p)
D.aZp=new A.E(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.p)
D.caw=w([B.kw,D.aYt,D.aZp],x.W)
D.c3s=new A.aY(B.aQ,B.aY,B.O,D.caw,B.a7a,null)
D.aKf=new A.r(null,null,null,null,null,D.c3s,B.l)
D.b2J=new A.c9(D.aKf,B.aw,null,null)
D.b3Q=new A.is(32,null,null,null,B.ku,null)
D.b8g=new A.P(20,74,20,150)
D.b8q=new A.P(22,24,22,24)
D.b8B=new A.P(24,14,24,28)
D.b8H=new A.P(24,22,24,150)
D.b8O=new A.P(24,88,24,150)
D.b8X=new A.P(2,12,2,12)
D.b9r=new A.P(8,4,0,4)
D.cHY=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],x.n)
D.b9E=new A.wc(null,null,D.cHY,B.Cf)
D.eaU=new A.t(!0,B.o,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.esC=new A.H("Ler artigo",null,D.eaU,B.od,null,null,B.x,null,1,null,null)
D.bd6=new A.bR(1,B.ap,D.esC,null)
D.brV=new A.ai(62109,"MaterialIcons",!1)
D.btn=new A.a7(B.iT,14,B.a4,null,null,null)
D.btN=new A.a7(As.ls,22,B.c4,null,null,null)
D.bvn=new A.a7(Ad.ik,20,B.f,null,null,null)
D.bvH=new A.a7(B.c2,14,B.o,null,null,null)
D.bvZ=new A.a7(B.d2,16,B.c4,null,null,null)
D.bwi=new A.a7(A8.yM,null,B.f,null,null,null)
D.bqV=new A.ai(61183,"MaterialIcons",!1)
D.a5h=new A.a7(D.bqV,40,B.f,null,null,null)
D.c84=w([D.CP,B.o,B.jq],x.W)
D.c3p=new A.aY(B.aI,B.b2,B.O,D.c84,null,null)
D.aTC=new A.E(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.p)
D.aWt=new A.E(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.p)
D.ca4=w([D.aTC,B.ud,D.aWt],x.W)
D.c3y=new A.aY(B.a2,B.aE,B.O,D.ca4,null,null)
D.aFh=new C.I4("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aFi=new C.I4("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aFe=new C.I4("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aFg=new C.I4("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aFf=new C.I4("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.acd=w([D.aFh,D.aFi,D.aFe,D.aFg,D.aFf],A.G("o<I4>"))
D.aZe=new A.E(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.p)
D.cup=w([B.CB,D.aZe],x.W)
D.aLT=new A.bu(0,B.am,B.kt,B.fB,24)
D.cwj=w([D.aLT],x.V)
D.aTj=new A.E(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.p)
D.aYp=new A.E(1,0.10588235294117647,0.07058823529411765,0.2,B.p)
D.cJm=w([D.aTj,D.aYp],x.W)
D.brn=new A.ai(61587,"MaterialIcons",!1)
D.cgH=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.evF=new C.Md("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.brn,B.f_,T.m9,D.cgH)
D.csZ=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.evD=new C.Md("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.co,B.ns,B.a_D,D.csZ)
D.cn5=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.az0=new C.Md("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fW,B.cA,B.lk,D.cn5)
D.cjA=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.evC=new C.Md("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.eg,B.jY,AF.iN,D.cjA)
D.cA3=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.evE=new C.Md("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.cn,B.ea,Ae.li,D.cA3)
D.af9=w([D.evF,D.evD,D.az0,D.evC,D.evE],A.G("o<Md>"))
D.b8D=new A.P(24,16,24,16)
D.epo=new A.H("Nenhum artigo publicado na base agora.",null,B.bQ,null,null,null,null,null,null,null,null)
D.dl0=new A.B(D.b8D,D.epo,null)
D.eqV=new A.H("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.j8,null,null,null,null,null,null,null,null)
D.dlZ=new A.B(B.ye,D.eqV,null)
D.aN2=new A.pL(!1,!1,B.bU,!0,90,!0,!0,null)
D.dyB=new A.dA(0,0,0,0,null,null,D.aN2,null)
D.fbi=new C.aL7(null)
D.aR4=new Ai.E2(D.fbi,null)
D.bBl=new A.dS(!0,D.aR4,null)
D.dyJ=new A.dA(0,0,0,0,null,null,D.bBl,null)
D.bpC=new C.aa9(0.12,null)
D.dyL=new A.dA(null,-20,18,null,null,null,D.bpC,null)
D.bpD=new C.aa9(-0.12,null)
D.dyP=new A.dA(18,-20,null,null,null,null,D.bpD,null)
D.dAS=new A.X("nao-lidos","N\xe3o lidos")
D.dGG=new A.X("em-alta","Em Alta")
D.eh6=new A.H("Como funciona o Blog Jur\xeddico",null,B.h4,null,null,null,null,null,null,null,null)
D.bbB=new A.aN(1,B.P,D.eh6,null)
D.cHI=w([AB.Pm,B.N,D.bbB],x.p)
D.dOa=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cHI,null)
D.bxI=new A.a7(B.d2,18,B.f_,null,null,null)
D.e7n=new A.t(!0,B.eZ,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejW=new A.H("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.e7n,null,null,null,null,null,null,null,null)
D.bbD=new A.aN(1,B.P,D.ejW,null)
D.cIh=w([D.bxI,B.N,D.bbD],x.p)
D.dOs=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cIh,null)
D.dg4={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dRa=new A.c0(D.dg4,5,A.G("c0<c>"))
D.dNo=new C.aHm(null)
D.aRM=new A.cZ(B.v,null,null,D.dNo,null)
D.dmA=new A.B(Ac.qY,D.aRM,null)
D.dW_=new E.dh(D.dmA,null)
D.dZL=new A.bn(" com narra\xe7\xe3o.",null,null,B.a3,null,null,null,null,null,null,null)
D.e_h=new A.bn("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a3,null,null,null,null,null,null,null)
D.e_I=new A.bn(" e ",null,null,B.a3,null,null,null,null,null,null,null)
D.e0l=new A.t(!0,B.c4,null,"PlusJakartaSans",null,null,24,B.d5,null,-0.4,null,null,1.15,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e0N=new A.t(!0,B.c4,null,"PlusJakartaSans",null,null,16,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYY=new A.E(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.p)
D.e1i=new A.t(!0,D.aYY,null,"PlayfairDisplay",null,null,34,B.ef,null,-0.5,null,null,1.08,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e1n=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.T,null,-0.3,null,null,1.25,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e30=new A.t(!0,B.c4,null,null,null,null,11,B.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ZC=new A.E(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.p)
D.e4o=new A.t(!0,D.ZC,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6a=new A.t(!0,B.c4,null,null,null,null,11,B.T,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6e=new A.t(!0,B.c4,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i_=new A.t(!0,D.ZC,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ea_=new A.t(!0,B.a4,null,null,null,null,12,null,B.bG,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.axW=new A.t(!0,B.c4,null,null,null,null,null,B.q,B.Ec,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebj=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i0=new A.t(!0,B.eG,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ed4=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,19,B.al,null,-0.3,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ed7=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,13,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e2m=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,12,B.T,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh_=new A.H("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.e2m,null,null,null,null,null,null,null,null)
D.awQ=new A.t(!0,B.c4,null,null,null,null,20,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eko=new A.H("Avaliar artigo",null,D.awQ,null,null,null,null,null,null,null,null)
D.e2h=new A.t(!0,B.f_,null,null,null,null,10.5,B.T,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.en_=new A.H("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.e2h,null,null,null,null,null,null,null,null)
D.e3d=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,11,B.T,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enm=new A.H("CASO REAL",null,D.e3d,null,null,null,null,null,null,null,null)
D.eoY=new A.H("Lido",null,V.Vl,null,null,null,null,null,null,null,null)
D.aWl=new A.E(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.p)
D.e11=new A.t(!0,D.aWl,null,null,null,null,11,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.erC=new A.H("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.e11,null,null,null,null,null,null,null,null)
D.esE=new A.H("Coment\xe1rios",null,D.awQ,null,null,null,null,null,null,null,null)
D.fbE=new A.z("enviar-comentario-blog",x.O)
D.fcJ=new A.z("leitor-blog-por-telas",x.O)
D.fde=new A.z("blog-busca-padrao-inicio",x.O)
D.fdq=new A.z("campo-comentario-blog",x.O)
D.fds=new A.z("blog-busca-campo",x.O)
D.fdw=new A.z("aviso-folha-blog",x.O)
D.fdJ=new A.z("menu-flutuante-blog",x.O)
D.fdO=new A.z("indicador-tela-blog",x.O)
D.ffZ=new A.z("grampo-caso-blog",x.O)
D.fgW=new A.z("abaixar-folha-blog",x.O)
D.fiQ=new A.z("fio-investigacao-caso",x.O)
D.fj9=new A.z("voltar-tela-blog",x.O)
D.fl7=new A.z("descer-tela-blog",x.O)
D.fmc=new A.z("area-toque-ouvir-blog",x.O)
D.aB5=new C.tX("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fhZ","eA_",()=>A.V("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1))
w($,"fiE","eAq",()=>A.V("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1))
w($,"fkI","eBN",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
w($,"fiL","eAx",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
w($,"fjJ","eBc",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
w($,"fjT","eex",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.acd[v]
t.push(C.eT_(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"fhi","ezw",()=>A.V("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["vVQznclpPMVy7gSJ8ubPc01tcjU="]=a.current})($__dart_deferred_initializers__);