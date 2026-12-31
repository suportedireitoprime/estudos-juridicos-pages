((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,R,S,T,U,C={
ex5(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.p(d)},
f7s(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.p(e)},
a55(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
few(d){var w,v,u=B.b.p(d)
if(u===u.toUpperCase()){w=A.V("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.hb(u.toLowerCase(),A.V("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.e62(),null)},
evI(d,e){return e*9/16+64+100.5*B.k.K(d,1,2)},
ezG(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.p(d),l=m.length
if(l===0)return B.t
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.df(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.p(B.b.Z(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.p(B.b.az(m,v))
if(n.length!==0)w.push(n)}return w},
feq(d){var w=A.hb(d,A.V("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.e5Z(),null),v=A.V("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.a4(w,v,"")
w=A.a4(w,"**","")
w=A.a4(w,"__","")
w=A.a4(w,"~~","")
w=A.a4(w,"`","")
v=A.V("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.a4(w,v,"$1$2")
v=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a4(w,v," "))},
e5g(d){var w,v,u,t,s,r=A.a([],x.s),q=A.a4(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.L)(q),++n){w=B.b.p(q[n])
if(B.b.R(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.R(w,"![")||B.b.R(w,"|")||w==="---"||w==="***"||B.b.R(w,"Foto:")||B.b.R(w,"Fonte:")||B.b.R(w,"Legenda:")||B.b.R(w,"Figura"))continue
v=A.V("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h2(w,v,"",0)
u=A.V("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h2(v,u,"",0)
u=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h2(v,u,"",0)
u=A.V("^>\\s?",!0,!1,!1,!1)
for(v=C.ezG(A.h2(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.L)(v),++t){s=C.feq(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
f8F(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ag(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.k.K(B.m.ag(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.L)(d),++s)u.push(d[s].length+12)
r=v*B.c.c4(u,0,new C.e0T())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
b7G(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.a4(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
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
continue}j.push(u);++w}r=new C.e3y()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.e3x(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.L)(j),++o){s=j[o]
v=A.V("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.p(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
fav(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.e5g(d[v]).length
if(e<w)return v}return u-1},
e0R(d,e){var w=null
return new A.op(A.nn(d),B.b2,B.v,e,B.b4,w,w,A.w(B.v,D.a5p,B.h,B.eZ,w,w,w,w,w,w,w,w,w,w),w)},
eW9(d,e,f,g,h,i,j){return new C.u7(d,e,f,g,h,i,j)},
eWa(d){var w=J.Q(d),v=w.h(d,"id"),u=C.a55(w.h(d,"titulo")),t=C.a55(w.h(d,"resumo")),s=C.f7s(w.h(d,"id"),C.a55(w.h(d,"imagem_url"))),r=C.a55(w.h(d,"categoria")),q=C.a55(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.u7(v,u,t,s,r,q,C.ex5(C.a55(w.h(d,"audio_url")),p))},
ecr(d){var w=A.a([D.aBm],x.k)
B.c.v(w,$.eh5())
B.c.v(w,new A.X(d,new C.dQv(),A.a5(d).i("X<1>")))
return w},
eRs(){return new C.Lc(null)},
eV2(d){var w=null
return A.hb(A.hb(A.hb(A.hb(d,A.V("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.cvI(),w),A.V("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.cvJ(),w),A.V("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.cvK(),w),A.V("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.cvL(),w)},
e62:function e62(){},
e5Z:function e5Z(){},
e0T:function e0T(){},
e3y:function e3y(){},
e3x:function e3x(d,e){this.a=d
this.b=e},
u7:function u7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dQv:function dQv(){},
Lc:function Lc(d){this.a=d},
b13:function b13(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
d3p:function d3p(d,e){this.a=d
this.b=e},
d3q:function d3q(){},
d3r:function d3r(){},
d3s:function d3s(){},
d3t:function d3t(d,e){this.a=d
this.b=e},
d3u:function d3u(d){this.a=d},
d3B:function d3B(d,e){this.a=d
this.b=e},
d3n:function d3n(){},
d3o:function d3o(d){this.a=d},
d3F:function d3F(d){this.a=d},
d3E:function d3E(d,e){this.a=d
this.b=e},
d3G:function d3G(d){this.a=d},
d3H:function d3H(d){this.a=d},
d3D:function d3D(d){this.a=d},
d3I:function d3I(d){this.a=d},
d3J:function d3J(d,e){this.a=d
this.b=e},
d3C:function d3C(d,e){this.a=d
this.b=e},
d3K:function d3K(){},
d3L:function d3L(d,e){this.a=d
this.b=e},
d3N:function d3N(){},
d3M:function d3M(d,e){this.a=d
this.b=e},
d3w:function d3w(d){this.a=d},
d3x:function d3x(d,e){this.a=d
this.b=e},
d3v:function d3v(d,e){this.a=d
this.b=e},
d3z:function d3z(){},
d3y:function d3y(d,e,f){this.a=d
this.b=e
this.c=f},
d3A:function d3A(d,e){this.a=d
this.b=e},
TJ:function TJ(d,e){this.c=d
this.a=e},
akF:function akF(d,e,f,g,h){var _=this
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
_.fx=_.fr=_.dy=_.dx=null
_.fy=0
_.c=_.a=null},
ck2:function ck2(d){this.a=d},
ck1:function ck1(d,e){this.a=d
this.b=e},
ck3:function ck3(d){this.a=d},
ck0:function ck0(d){this.a=d},
cjW:function cjW(d){this.a=d},
cjY:function cjY(){},
cjI:function cjI(d,e){this.a=d
this.b=e},
cjP:function cjP(d){this.a=d},
cjQ:function cjQ(d){this.a=d},
cjO:function cjO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjN:function cjN(){},
cjJ:function cjJ(d,e){this.a=d
this.b=e},
cjR:function cjR(d,e){this.a=d
this.b=e},
cju:function cju(d){this.a=d},
cjt:function cjt(d){this.a=d},
cjs:function cjs(d,e,f){this.a=d
this.b=e
this.c=f},
cjr:function cjr(){},
cjC:function cjC(d,e){this.a=d
this.b=e},
cjB:function cjB(d,e){this.a=d
this.b=e},
cjy:function cjy(){},
cjx:function cjx(d){this.a=d},
cjz:function cjz(d,e,f){this.a=d
this.b=e
this.c=f},
cjw:function cjw(){},
cjA:function cjA(d,e,f){this.a=d
this.b=e
this.c=f},
cjv:function cjv(){},
cjU:function cjU(d,e){this.a=d
this.b=e},
cjV:function cjV(d){this.a=d},
cjT:function cjT(d){this.a=d},
cjS:function cjS(d){this.a=d},
cjK:function cjK(d,e){this.a=d
this.b=e},
cjL:function cjL(d){this.a=d},
cjM:function cjM(d){this.a=d},
cjE:function cjE(d){this.a=d},
cjF:function cjF(d){this.a=d},
cjG:function cjG(d,e){this.a=d
this.b=e},
cjD:function cjD(d){this.a=d},
cjH:function cjH(d){this.a=d},
cjX:function cjX(d){this.a=d},
cjZ:function cjZ(d,e){this.a=d
this.b=e},
ck_:function ck_(d){this.a=d},
a9N:function a9N(d,e){this.c=d
this.a=e},
aRB:function aRB(d,e){var _=this
_.d=$
_.ct$=d
_.aD$=e
_.c=_.a=null},
cii:function cii(d){this.a=d},
aRC:function aRC(d,e,f){this.b=d
this.c=e
this.a=f},
aan:function aan(d,e){this.c=d
this.a=e},
aKd:function aKd(d,e,f){this.c=d
this.d=e
this.a=f},
bUa:function bUa(d){this.a=d},
abF:function abF(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUq:function aUq(){this.d=0
this.c=this.a=null},
cvI:function cvI(){},
cvJ:function cvJ(){},
cvK:function cvK(){},
cvL:function cvL(){},
cvG:function cvG(d,e){this.a=d
this.b=e},
cvH:function cvH(d,e){this.a=d
this.b=e},
cvF:function cvF(){},
cvy:function cvy(d){this.a=d},
cvE:function cvE(d,e,f){this.a=d
this.b=e
this.c=f},
cvz:function cvz(){},
cvA:function cvA(d,e,f){this.a=d
this.b=e
this.c=f},
cvC:function cvC(){},
cvB:function cvB(d,e){this.a=d
this.b=e},
cvD:function cvD(d,e){this.a=d
this.b=e},
asL:function asL(){},
feu(d){var w,v
for(w=0;w<5;++w){v=D.afj[w]
if(v.ap2(d))return v}return D.azj},
Mh:function Mh(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c0x:function c0x(d){this.a=d},
a5e(d){var w,v
for(w=0;w<5;++w){v=D.acm[w]
if(v.a===A.n(d))return v}return null},
Ia:function Ia(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
aLx:function aLx(d){this.a=d},
aHM:function aHM(d){this.a=d},
aD_:function aD_(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bsO:function bsO(d){this.a=d},
bsN:function bsN(d){this.a=d},
aTf:function aTf(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cse:function cse(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
csf:function csf(d){this.a=d},
a9R:function a9R(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aRD:function aRD(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.y=_.x=_.w=_.r=_.f=_.e=$
_.z=e
_.mc$=f
_.wK$=g
_.oA$=h
_.EZ$=i
_.b5$=j
_.b3$=k
_.bT$=l
_.b7$=m
_.c=_.a=null},
cik:function cik(d){this.a=d},
cij:function cij(d){this.a=d},
aSp:function aSp(d,e,f){this.b=d
this.c=e
this.a=f},
asM:function asM(){},
b46:function b46(){}},D,V,F,W,X,Y,Z,A_,A0,A1,A2,K,A3,L,A4,G,A5,A6,A7,A8,A9,Aa,M,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,Ak,Al,Am,An,E,Ao,Ap,Aq,Ar,As,N,H,At,Au,Av,O,P,Aw,Ax,I,Ay,Az,AA,AB,Q,AC,AD,AE
J=c[1]
A=c[0]
B=c[2]
R=c[312]
S=c[563]
T=c[477]
U=c[613]
C=a.updateHolder(c[24],C)
D=c[591]
V=c[604]
F=c[91]
W=c[134]
X=c[363]
Y=c[199]
Z=c[235]
A_=c[490]
A0=c[454]
A1=c[593]
A2=c[594]
K=c[597]
A3=c[602]
L=c[387]
A4=c[592]
G=c[315]
A5=c[290]
A6=c[252]
A7=c[608]
A8=c[595]
A9=c[599]
Aa=c[397]
M=c[598]
Ab=c[612]
Ac=c[362]
Ad=c[610]
Ae=c[414]
Af=c[415]
Ag=c[603]
Ah=c[169]
Ai=c[318]
Aj=c[317]
Ak=c[316]
Al=c[213]
Am=c[313]
An=c[492]
E=c[298]
Ao=c[439]
Ap=c[556]
Aq=c[606]
Ar=c[572]
As=c[136]
N=c[90]
H=c[234]
At=c[530]
Au=c[191]
Av=c[605]
O=c[596]
P=c[401]
Aw=c[510]
Ax=c[383]
I=c[300]
Ay=c[600]
Az=c[611]
AA=c[601]
AB=c[607]
Q=c[289]
AC=c[278]
AD=c[544]
AE=c[609]
C.u7.prototype={
aJ(){var w=this
return A.a7(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)},
gaq(){return this.b}}
C.Lc.prototype={
J(){var w=A.a([D.aBm],x.k)
B.c.v(w,$.eh5())
return new C.b13(w,A.ar(x.N),new A.cq(B.aZ,$.az()))}}
C.b13.prototype={
a2(){this.a7()
this.vu()},
m(){var w=this.y
w.a4$=$.az()
w.X$=0
this.a_()},
vu(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$vu=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$vu)
case 7:q=a5
g=q.fi("blog_lidos_v1")
if(g==null)g=A.a([],x.s)
r.e=A.hs(g,A.a5(g).c)
p=A.bh(J.t(q.a,"blog_home_cache_v4"))
if(p!=null&&p.length!==0&&r.c!=null)r.l(new C.d3p(r,p))
t=2
w=6
break
case 4:t=3
a1=s.pop()
o=A.a2(a1)
n=A.ak(a1)
w=6
break
case 3:w=2
break
case 6:t=9
w=12
return A.b(A.bi(),$async$vu)
case 12:m=a5
e=A.el(J.t(m.a,"blog_home_cache_v4_em"))
l=e==null?0:e
k=A.bh(J.t(m.a,"blog_home_cache_v4"))
if(k!=null&&k.length!==0&&Date.now()-l<216e5){w=1
break}t=2
w=11
break
case 9:t=8
a2=s.pop()
w=11
break
case 8:w=2
break
case 11:t=14
w=17
return A.b(A.ha(new C.d3q(),120,1000),$async$vu)
case 17:j=a5
g=J.du(j,x.P)
g=new A.ab(g,C.ew0(),A.M(g).i("ab<b6.E,u7>")).bI(0,new C.d3r())
d=A.I(g,g.$ti.i("N.E"))
i=d
w=18
return A.b(A.bi(),$async$vu)
case 18:h=a5
g=i
a0=A.a5(g).i("ab<1,S<c,@>>")
g=A.I(new A.ab(g,new C.d3s(),a0),a0.i("at.E"))
w=19
return A.b(h.aN("String","blog_home_cache_v4",B.R.bn(g,null)),$async$vu)
case 19:w=20
return A.b(h.aN("Int","blog_home_cache_v4_em",Date.now()),$async$vu)
case 20:if(r.c!=null)r.l(new C.d3t(r,i))
t=2
w=16
break
case 14:t=13
a3=s.pop()
if(r.c!=null)r.l(new C.d3u(r))
w=16
break
case 13:w=2
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vu,v)},
gazr(){var w,v,u,t,s=A.ar(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.I(s,s.$ti.c)
B.c.er(w)
return w},
gbjM(){var w=B.b.p(this.x),v=this.d,u=A.a5(v).i("X<1>")
w=A.I(new A.X(v,new C.d3B(this,w.toLowerCase()),u),u.i("N.E"))
return w},
NW(d){return this.beT(d)},
beT(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$NW=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bi(),$async$NW)
case 3:s=f
r=t.e
r=A.I(r,A.M(r).c)
w=4
return A.b(s.aN("StringList","blog_lidos_v1",r),$async$NW)
case 4:if(t.c==null){w=1
break}t.l(new C.d3n())
r=t.c
r.toString
A.dL(B.x,null,new C.d3o(d),null,r,!0,!0,!0,B.pU,null,null,!1,!1,x.H)
case 1:return A.k(u,v)}})
return A.l($async$NW,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.ad(a6,B.Y,h).w.a.a>=1024,f=g?32:16,e=g?0:A.ad(a6,B.bz,h).w.r.b,d=g?225:250+e,a0=k.gbjM(),a1=g?d:d-32,a2=A.axV(j,D.ffp,k.y,B.o,D.ffc,new C.d3F(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cM(0,new A.qG(A.e1("assets/images/blog/blog-filosofo-roxo.webp",D.WK,j,1080,j,j,j,!1,B.b4,B.b2,!0,j,j,j,j,j),D.WK,!0,j),j,0,0,0),a4=x.W,a5=A.cM(0,new A.cd(new A.u(j,j,j,j,j,new A.b1(B.aU,B.aR,B.P,A.a([B.D.j(0.85),B.D.j(0.25),B.D.j(0.1)],a4),A4.rv,j),B.l),B.ax,j,j),j,0,0,0)
a4=A.cM(0,new A.cd(new A.u(j,j,j,j,j,new A.b1(B.a2,B.aE,B.P,A.a([B.oT.j(0.85),B.K,B.K],a4),j,j),B.l),B.ax,j,j),j,0,0,0)
w=x.p
v=A.a([],w)
if(!g)v.push(new A.dN(new C.d3G(a6),"Voltar",j))
else v.push(Aa.oe)
u=k.w?B.o:B.D.j(0.4)
v.push(A.ce(j,A.w(j,D.bvG,B.h,j,j,new A.u(u,j,A.ai(k.w?B.o:B.f.j(0.1),1),j,j,j,B.ac),j,48,j,j,j,j,j,48),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d3H(k),j,j,j,j,j,j,j,j,j,j,j,!1,B.at))
v=A.ba(j,A.G(v,B.i,j,B.ew,B.e,0,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.ae(j,j,B.f,j,B.ae,j,j,j,i,j,j,g?34:26,B.bF,j,B.V,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.w(j,j,B.h,j,j,new A.u(B.f.j(0.4),j,j,A.r(999),j,j,B.l),j,34,j,j,j,j,j,2)
q=A.ae(j,j,B.f.j(0.9),j,B.ae,j,j,j,i,j,j,12,B.bF,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.dd(new A.aL(B.Q,j,B.X,B.u,A.a([new A.B(new A.P(0,a1,0,0),a2,j),A.ba(j,A.w(j,new A.aL(B.Q,j,B.X,B.u,A.a([a3,a5,a4,D.dAo,A_.w0,D.dAw,v,A.ba(36,A.x(A.a([s,B.Z,new A.b7(B.oH,A.G(A.a([r,B.ag,A.a1(A.za(B.c4,j,j,j,B.ep,j,j,!0,j,A.bE(A.a([D.e1j,A.bE(j,j,j,j,j,j,j,j,j,D.ayd,""+k.gazr().length+" trilhas"),D.e1K,A.bE(j,j,j,j,j,j,j,j,j,D.ayd,""+k.d.length+" artigos"),D.e0N],x.R),j,j,j,j,j,j,j,j,q,j),B.ah,j,j,B.aM,B.bD),1)],w),B.i,j,B.d,B.e,0,j),j)],w),B.n,j,B.d,B.e,0,B.j),j,j,u,t,j,j)],w),j),B.a1,j,j,Ap.xd,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.r(16)
a2=A.ai(B.o.j(0.3),1)
t.push(new E.dd(new A.B(new A.P(f,16,f,0),A.w(j,A.x(A.a([D.dQh,B.M,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.ae(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.j),B.h,j,j,new A.u(B.x,j,a2,a1,j,j,B.l),j,j,j,j,B.af,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.afj[p]
if(B.c.aO(k.d,new C.d3I(o)))t.push(new E.dd(k.bn1(o,f),j))}a1=A.a([],w)
a2=A.a([A0.SQ,D.dIt,D.dCF],x.L)
for(a3=k.gazr(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.L)(a3),++p){n=a3[p]
a2.push(new A.W(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.L)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.qs
v=new A.ao(999,999)
l=new A.av(B.f.j(0.1),1,B.B,-1)
a4=k.z===a4?B.f:B.a6
a1.push(new A.B(Ao.iM,A.ce(j,A.w(B.v,A.d(m.b,j,j,j,j,j,new A.v(!0,a4,j,j,j,j,12.5,B.q,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,P.oE,new A.u(a5,j,new A.bs(l,l,l,l),new A.aC(v,v,v,v),j,j,B.l),j,j,j,j,A1.yj,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d3J(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,B.at),j))}t.push(new E.dd(new A.B(new A.P(f,24,f,0),A.x(A.a([A.dp(A.G(a1,B.i,j,B.d,B.e,0,j),j,B.E,j,j,j,j,!1,B.a9),B.aK],w),B.n,j,B.d,B.e,0,B.j),j),j))
if(k.f&&k.d.length===0)t.push(new A.hF(new A.P(f,0,f,110),new A.pt(new A.nS(new C.d3K(),3,!0,!0,!0,0,A.uk(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dY0)
else if(g){if(a1>60)a1=60
h=A.ad(a6,B.Y,h).w
a2=A.bN(a6,B.br)
a2=a2==null?j:a2.gbX()
t.push(new A.hF(new A.P(f,0,f,110),Y.aJm(!0,!0,new A.la(3,14,14,1,C.evI((a2==null?B.aM:a2).b2(0,1),(h.a.a-f*2-28)/3)),new C.d3L(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.hF(new A.P(f,0,f,110),Z.Fw(new C.d3M(k,a0),h,j,new C.d3N()),j))}}return A.w(j,E.n0(j,j,j,j,j,t),B.h,B.L,j,j,j,j,j,j,j,j,j,j)},
bn1(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a5(j).i("X<1>"),h=A.I(new A.X(j,new C.d3w(d),i),i.i("N.E"))
if(h.length===0)return B.ba
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),A2.a_h],x.W)
u=A.ai(d.f.j(0.45),1)
t=A.r(20)
s=A.a([new A.bw(0,B.am,i.j(0.35),B.hh,22)],x.V)
r=B.D.j(0.32)
q=A.ai(B.f.j(0.35),1)
p=A.r(16)
p=A.w(k,A.an(d.d,B.f,k,k,k,28),B.h,k,k,new A.u(r,k,q,p,k,k,B.l),k,52,k,k,k,k,k,52)
q=x.p
r=A.a1(A.x(A.a([A.d(d.b,k,k,k,k,k,D.efc,k,k,k),B.cu,A.d(d.c,k,k,k,k,k,A.ae(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.j),1)
o=A.r(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.w(k,A.G(A.a([p,B.cd,r,B.ag,A.ce(k,A.w(B.v,A.d(""+n+" "+m,k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,P.oE,new A.u(B.f,k,k,o,k,k,B.l),k,k,k,k,B.pb,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.d3x(l,h),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],q),B.i,k,B.d,B.e,0,k),B.h,k,k,new A.u(k,k,u,t,s,new A.b1(B.aN,B.b5,B.P,v,k,k),B.l),k,k,k,k,B.af,k,k,k)
s=l.c
s.toString
s=A.bN(s,B.br)
i=s==null?k:s.gbX()
return A.x(A.a([new A.B(new A.P(e,24,e,0),v,k),B.a8,new A.aa(k,C.evI((i==null?B.aM:i).b2(0,1),w),G.h_(!0,k,k,new C.d3y(l,h,w),A.bQ(h,0,A.cu(10,"count",x.r),A.a5(h).c).gD(0),k,new A.P(e,0,0,0),k,B.qe,B.a9,new C.d3z(),!1),k)],q),B.n,new A.z("carrossel-blog-"+j,x.O),B.d,B.e,0,B.j)},
azq(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.feu(p),n=o.a==="casos-juridicos",m=A.r(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ai(l,n?1.6:1)
w=n?A.a([new A.bw(0,B.am,o.e.j(0.38),B.hh,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.e0R(t,720))
else u.push(A.w(q,q,B.h,D.a_y,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cM(0,new A.cd(new A.u(q,q,q,q,q,new A.b1(B.aR,B.aU,B.P,A.a([B.K,B.D.j(0.18),D.a_y.j(0.88)],x.W),B.dM,q),B.l),B.ax,q,q),q,0,0,0),A.ba(12,A.lE(B.v,-0.04,A.w(q,D.epr,B.h,q,q,new A.u(B.d0,q,q,A.r(4),A.a([new A.bw(0,B.am,B.D.j(0.45),B.k9,8)],x.V),q,B.l),q,q,q,q,Ae.kI,q,q,q),q),q,q,12,q,q,q)],v))
if(f!=null){t=B.d0.j(0.9)
s=A.ai(B.c7.j(0.4),1)
r=A.r(999)
u.push(A.ba(q,A.w(B.v,A.d(A.n(f),q,q,q,q,q,D.eff,q,q,q),B.h,q,D.aJi,new A.u(t,q,s,r,q,q,B.l),q,q,q,q,B.hx,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.ba(q,A.w(q,D.er2,B.h,q,q,new A.u(B.o,q,q,A.r(999),q,q,B.l),q,q,q,q,B.hx,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.y,q,q,A.ae(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.V,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.ai)
t.push(A.d(C.few(d.b),q,2,B.y,q,q,D.e3q,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.ai,A.d(p,q,2,B.y,q,q,A.ae(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.z)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.btF,Af.jQ,new A.bU(1,B.ar,A.d(s+" min",q,1,B.y,q,q,B.ok,q,q,q),q)],v))
p.push(B.bJ)
if(d.r.length!==0)B.c.v(p,A.a([D.bwh,B.N],v))
p.push(D.bdo)
p.push(D.bw_)
t.push(A.G(p,B.i,q,B.d,B.e,0,q))
return A.ce(q,A.w(q,A.x(A.a([new I.jn(1.7777777777777777,new A.aL(B.Q,q,B.bL,B.u,u,q),q),new A.B(B.af,A.x(t,B.n,q,B.d,B.e,0,B.j),q)],v),B.n,q,B.d,B.e,0,B.j),B.a1,q,q,new A.u(B.x,q,l,m,w,q,B.l),q,q,q,q,q,q,q,e),B.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.d3A(this,d),q,q,q,q,q,q,q,q,q,q,q,!1,B.at)},
azp(d){return this.azq(d,null,null)}}
C.TJ.prototype={
J(){return new C.akF(A.pU(),new A.ci(null,x.A),A.ET(0,1),A.pU(),B.t)}}
C.akF.prototype={
gbST(){var w,v=this,u=v.d
if(u.length===0)u=v.a.c.c
w=v.fr
if(w!=null&&v.fx===u)return w
v.fx=u
w=A.a([v.a.c.b],x.s)
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a5e(v.a.c.a)!=null)w.push(v.a.c.c)
B.c.v(w,C.e5g(u))
return v.fr=w},
a2(){var w,v=this
v.a7()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a5e(v.a.c.a)!=null){w=C.a5e(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.Jj()
w=v.f
v.y=w.gabF().cZ(new C.ck2(v))
w=w.ac
v.z=new A.ec(w,w.$ti.i("ec<1>")).cZ(new C.ck3(v))
v.a_H()
v.Hz()},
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
bRn(){$.aM.p1$.push(new C.cjW(this))},
Jj(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jj=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.adR(A.GK().ao("assets/assets/audio/blog/transicao-pagina.mp3").q(0),!1),$async$Jj)
case 7:w=8
return A.b(o.hr(0.32),$async$Jj)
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
return A.l($async$Jj,v)},
K0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.Jj(),$async$K0)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.h3(0,B.a_),$async$K0)
case 8:w=9
return A.b(o.hr(0.32),$async$K0)
case 9:o.ek(0).bQ(new C.cjY())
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
R9(d){var w,v,u=this,t=B.m.K(d,0,1+(u.e?B.t:C.b7G(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.ad(w,B.al,x.w).w.ax)v.aae(t)
else v.zK(t,B.aw,A8.fO)},
bhM(d){var w=this
if(d===w.ay)return
w.l(new C.cjI(w,d))
w.K0()},
axA(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a5e(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.t:C.b7G(u.d)
w=1+C.fav(v,d-t)}if(w!==u.ay)u.R9(w)
else u.bRn()},
bhE(d){var w,v,u,t=this
if(d instanceof A.pq){t.ch=0
return!1}if(d instanceof A.wO){t.ch=t.ch+d.e
w=new A.aF(Date.now(),0,!1)
v=t.CW
u=v==null||w.c6(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.R9(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.R9(t.ay-1)}}return!1},
a_H(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_H=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a5e(r.a.c.a)!=null){n=C.a5e(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.cjP(r))
w=1
break}t=4
n=$.b3().b
n===$&&A.e()
n=n.a1("blog_edicao_posts").ar(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.a8("id",m==null?A.V4(m):m).ec().aw(0,B.bc),$async$a_H)
case 7:q=e
n=q
r.d=C.a55(n==null?null:J.t(n,"conteudo_md"))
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
case 6:if(r.c!=null)r.l(new C.cjQ(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_H,v)},
CQ(d){return this.bH3(d)},
bH3(d){var w=0,v=A.m(x.P),u,t,s,r,q,p
var $async$CQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(F.avv(d),$async$CQ)
case 3:p=f
if(p==null||p.length===0){u=A.J(x.N,x.z)
w=1
break}try{t=B.R.bx(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.bP(t,s,r):A.J(s,r)
u=s
w=1
break}catch(o){u=A.J(x.N,x.z)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$CQ,v)},
Hz(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Hz=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(Q.nm("blog_favoritos_v1",null,null),$async$Hz)
case 2:t=e
w=3
return A.b(u.CQ("blog_avaliacoes_v1"),$async$Hz)
case 3:s=e
w=4
return A.b(u.CQ("blog_comentarios_v1"),$async$Hz)
case 4:r=e
if(u.c!=null)u.l(new C.cjO(u,t,s,r))
return A.k(null,v)}})
return A.l($async$Hz,v)},
OG(d){return this.bjb(d)},
bjb(d){var w=0,v=A.m(x.H),u=this,t
var $async$OG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.CQ("blog_avaliacoes_v1"),$async$OG)
case 2:t=f
J.bC(t,A.n(u.a.c.a),B.m.K(d,1,5))
w=3
return A.b(F.Vw("blog_avaliacoes_v1",B.R.bn(t,null)),$async$OG)
case 3:if(u.c!=null)u.l(new C.cjJ(u,d))
return A.k(null,v)}})
return A.l($async$OG,v)},
HE(d){return this.boV(d)},
boV(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$HE=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=B.b.p(d)
if(q.length===0){w=1
break}w=3
return A.b(t.CQ("blog_comentarios_v1"),$async$HE)
case 3:s=f
r=A.I(t.db,x.N)
r.push(q)
J.bC(s,A.n(t.a.c.a),r)
w=4
return A.b(F.Vw("blog_comentarios_v1",B.R.bn(s,null)),$async$HE)
case 4:if(t.c!=null)t.l(new C.cjR(t,r))
case 1:return A.k(u,v)}})
return A.l($async$HE,v)},
bdG(){var w=null,v=this.c
v.toString
A.dL(B.qs,w,new C.cju(this),w,v,!0,!0,!1,B.pU,w,w,!1,!1,x.H)},
bjJ(){var w=null,v=new A.cq(B.aZ,$.az()),u=this.c
u.toString
A.dL(B.qs,w,new C.cjC(this,v),w,u,!0,!0,!0,B.pU,w,w,!1,!1,x.H).eQ(v.gev())},
CV(d){var w,v=this
if(v.c==null)return
w=v.dy
if(w!=null)w.V(0)
v.l(new C.cjU(v,d))
v.dy=A.cx(B.ab,new C.cjV(v))},
OH(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$OH=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(Q.nm("blog_favoritos_v1",null,null),$async$OH)
case 2:t=q.uo(e)
s=u.cx
r=u.a
if(s)t.H(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.I(t,A.M(t).c)
w=3
return A.b(AC.Ah("blog_favoritos_v1",s,null,null),$async$OH)
case 3:if(u.c!=null){u.l(new C.cjS(u))
u.CV(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.")}return A.k(null,v)}})
return A.l($async$OH,v)},
a_I(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$a_I=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
p=$.t5()
o=s.a.c
n=o.b
w=6
return A.b(p.hD(0,A5.tP(null,null,n,n+"\n\n"+o.c)),$async$a_I)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.ak(l)
if(s.c!=null)s.CV("N\xe3o foi poss\xedvel abrir o compartilhamento agora.")
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_I,v)},
a_M(d,e,f,g){var w=null,v=A.r(999),u=A.an(d,g?B.c7:B.f,w,w,w,23)
return A.oH(A.aG(!1,v,!0,new A.aa(w,58,A.x(A.a([u,B.cu,new A.cT(B.b1,B.v,B.h,A.d(e,w,1,w,w,w,A.ae(w,w,g?B.c7:B.f,w,w,w,w,w,w,w,w,11,w,w,B.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.i,w,B.ap,B.e,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
bjX(d,e,f){return this.a_M(d,e,f,!1)},
azK(d,e,f,g,h,i){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:new C.cjK(this,f)
return A.oH(A.b4(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(48,48,A.an(h,B.f.j(e?1:0.45),w,w,w,22),w),B.b8,!0,w,w,w,w,g,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.b8,w,w,B.T),i)},
bk1(){var w=this,v=w.azK(new C.cjL(w),w.ay>0,"Voc\xea j\xe1 est\xe1 na primeira tela do artigo.",D.fl5,B.r9,"Voltar tela"),u=w.ay
return A.x(A.a([v,B.Z,w.azK(new C.cjM(w),u<1+(w.e?B.t:C.b7G(w.d)).length-1,"Voc\xea j\xe1 est\xe1 na \xfaltima tela do artigo.",D.fn3,Aw.pg,"Descer tela")],x.p),B.i,null,B.d,B.F,0,B.j)},
t5(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$t5=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.fy
w=5
return A.b(r.f.dm(0),$async$t5)
case 5:if(r.c!=null)r.l(new C.cjE(r))
w=1
break
case 4:m=r.a.c
q=C.ex5(m.r,m.a)
if(J.al(q)===0){r.CV("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.")
w=1
break}p=++r.fy
if(r.c!=null){r.l(new C.cjF(r))
r.axA(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.xV(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.adR(A.GK().ao("assets/"+q).q(0),!1),$async$t5)
case 15:w=13
break
case 14:m=r.f
w=J.xV(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.b2L(q,!1),$async$t5)
case 19:w=17
break
case 18:w=20
return A.b(m.adR(q,!1),$async$t5)
case 20:A.E1(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.E(p,r.fy)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.hr(1),$async$t5)
case 21:w=22
return A.b(m.hC(1),$async$t5)
case 22:l=m.k3
w=(l.e.b!==B.bj?l.gB(0):null).a.a===B.mS?23:24
break
case 23:w=25
return A.b(m.h3(0,B.a_),$async$t5)
case 25:case 24:if(!J.E(p,r.fy)||r.c==null){w=1
break}m.ek(0).bQ(new C.cjG(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a2(j)
n=A.ak(j)
m=r.w=!1
if(r.c!=null?J.E(p,r.fy):m){r.l(new C.cjH(r))
r.CV("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t5,v)},
bVJ(){var w,v,u,t,s,r=this,q=null,p=new C.cjX(r),o=r.c
o.toString
w=x.w
o=A.ad(o,B.Y,w).w
v=r.c
v.toString
v=B.m.K(B.k.a6(o.a.a*A.ad(v,B.f9,w).w.b),720,1600)
o=x.V
u=A.lE(B.v,-0.035,A.w(q,D.ej7,B.h,q,q,new A.u(B.d0,q,q,A.r(4),A.a([new A.bw(0,B.am,B.D.j(0.5),B.mQ,12)],o),q,B.l),q,q,q,q,B.qX,q,q,q),q)
t=r.c
t.toString
w=A.ad(t,B.Y,w).w
t=A.r(6)
o=A.a([new A.bw(0,B.am,B.D.j(0.55),B.rU,24)],o)
s=x.p
return new A.fA(r.gafk(),new A.aL(B.Q,q,B.bL,B.u,A.a([new W.a8b(D.b9W,new A.op(y.h,B.b2,B.v,v,B.b4,q,q,q,q),q),D.b3_,A.dp(A.x(A.a([u,new A.aa(q,w.a.b*0.24,q,q),A.lE(B.v,-0.012,A.w(q,A.x(A.a([D.ep4,B.z,p.$2(0,A.d(r.a.c.b,q,q,q,q,q,D.e3l,q,q,q)),B.a8,p.$2(1,A.d(r.a.c.c,q,q,q,q,q,D.e6t,q,q,q)),B.bx,D.dQy,B.Z,D.etE],s),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.u(q,q,q,t,o,D.a6_,B.l),q,q,q,q,D.b8H,q,q,1/0),q)],s),B.n,q,B.d,B.e,0,B.j),q,B.E,q,D.b8w,B.m3,q,!1,B.C)],s),q),q,x.S)},
bVI(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bVJ()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.dU(B.jV,new I.jn(1.7777777777777777,C.e0R(u,1080),o),B.a1,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.e8e,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.K
r=A.r(8)
s=A.a([u,B.M,A.w(o,A.d(p.a.c.b,o,o,o,o,o,D.e2m,o,o,o),B.h,o,o,new A.u(t,o,o,r,o,o,B.l),o,o,s,o,O.NG,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.Z,A.d(u+" min de leitura",o,o,o,o,o,B.by,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([B.bx,A.d(u,o,o,o,o,o,A.ae(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(B.iz)
if(p.e)for(q=0;q<6;++q){w=new A.ao(8,8)
s.push(A.w(o,o,B.h,o,o,new A.u(B.f.j(0.07),o,o,new A.aC(w,w,w,w),o,o,B.l),o,16,o,B.bi,o,o,o,o))}else{u=C.b7G(p.d)
if(1+u.length>1)s.push(A.G(A.a([D.bu4,B.aY,A.a1(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.ae(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.i,o,B.d,B.e,0,o))}v.push(new A.B(D.b8Y,A.x(s,B.n,o,B.d,B.e,0,B.j),o))
w=new A.fA(p.gafk(),A.dp(A.x(v,B.n,o,B.d,B.e,0,B.j),o,B.E,o,B.W,B.m3,o,!1,B.C),o,x.S)}return w},
bVS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.e5g(e[v]).length
u=C.e5g(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aLB:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cM(0,new C.a9N(d,j),j,0,0,0))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.y,j,j,A.ae(j,j,A.n(o.a)===i?B.f_:B.c7,j,j,j,j,j,j,j,j,10.5,j,j,B.V,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dp(A.x(A.a([o,B.ai,new C.abF(n,w,s,l,m===i,k.gbHZ(),j)],q),B.n,j,B.d,B.e,0,B.j),j,B.E,j,D.b94,B.m3,j,!1,B.C))
return new A.fA(k.gafk(),A.w(j,new A.aL(B.Q,j,B.X,B.u,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.t:C.b7G(i.d),f=1+g.length,e=A.ad(a3,B.Y,x.w).w,d=A.QA(!1,B.u,i.as,new C.cjZ(i,g),f,D.feH,i.gbhL(),!0,B.C),a0=B.D.j(0.55),a1=A.ai(B.o.j(0.55),1),a2=A.r(999)
a2=A.ba(h,A.w(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.e8i,h,h,h),B.h,h,h,new A.u(a0,h,a1,a2,h,h,B.l),h,h,D.ffK,h,B.fe,h,h,h),h,h,h,16,52,h)
a1=A.ba(118,i.bk1(),h,h,h,16,h,h)
a0=A.ba(h,A.aO(A.oH(A.b4(!1,B.H,!0,h,A.aG(!1,A.r(999),!0,new A.aa(64,48,A.aO(A.w(h,S.EV,B.h,h,h,new A.u(B.D.j(0.45),h,h,A.r(999),h,h,B.l),h,30,h,h,h,h,h,64),h,h,h),h),h,!0,h,h,h,h,D.fiQ,h,h,h,h,h,h,new C.ck_(a3),h,h,h,h,h,h,h),B.h,h,0,h,h,h,h,h,B.hF),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.x.j(0.97)
v=A.ai(B.o.j(0.45),1)
u=A.r(32)
t=x.V
s=A.a([new A.bw(0,B.am,B.o.j(0.35),B.hI,34),B.XW],t)
r=i.cx
q=r?B.dt:B.ck
r=A.a1(i.a_M(q,"Favoritar",i.gbjL(),r),1)
q=i.cy>0
p=q?K.hX:M.jA
q=A.a1(i.a_M(p,"Avaliar",i.gbdF(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.r(999)
m=i.gbgT()
l=A.ai(B.x,4)
t=A.a([new A.bw(0,B.am,B.o.j(0.55),B.iu,22)],t)
k=i.r
j=k?B.nO:B.du
p=A.ba(h,new A.ER(A.w(h,new A.fc(A.an(j,B.f,new A.z(k,x.l),h,h,34),T.dR,h,B.ad,B.ad,A.oQ(),A.hV(),h),B.h,h,h,new A.u(h,h,l,h,t,D.c3G,B.ac),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.ba(h,A.ce(B.bs,h,B.E,!1,D.fo4,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,h,!1,B.at),116,h,0,0,-56,h)
l=x.p
l=A.a([d,a2,a1,a0,A.ba(0,new A.bM(B.aU,h,h,new A.b7(B.BS,new A.B(B.a0S,A.w(h,A.ck(!0,A.G(A.a([r,q,A.a1(A.oH(A.aG(!1,n,!0,new A.aa(92,58,new A.aL(B.v,h,B.X,B.h,A.a([p,t,A.ba(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.e52,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.a1(i.bjX(A9.mt,"Compartilhar",i.gbjK()),1),A.a1(i.a_M(B.fS,"Comentar",i.gbjI(),i.db.length!==0),1)],l),B.d6,h,B.d,B.e,0,h),B.W,!1),B.h,h,h,new A.u(w,h,v,u,s,h,B.l),h,h,D.ffF,B.DL,B.dS,h,h,h),h),h),h),h,h,0,0,h,h)],l)
if(i.dx!=null){d=B.x.j(0.97)
a0=A.ai(B.o.j(0.55),1)
a1=A.r(16)
a2=i.dx
a2.toString
l.push(A.ba(132,new A.dR(!0,A.b5(h,h,h,A.w(h,A.d(a2,h,h,h,h,h,D.edq,h,h,h),B.h,h,h,new A.u(d,h,a0,a1,D.cwA,h,B.l),h,h,D.fft,h,Ax.ef,h,h,h),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h),h),h,h,16,76,h,h))}return new A.aa(h,e.a.b,new A.aL(B.Q,h,B.X,B.u,l,h),h)}}
C.a9N.prototype={
J(){return new C.aRB(null,null)}}
C.aRB.prototype={
gPM(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,B.a0B,null,1,null,v)
v.d!==$&&A.aX()
v.d=w
u=w}return u},
aj(){var w,v,u=this
u.b6()
w=u.c
w.toString
if(A.ad(w,B.al,x.w).w.ax)u.gPM().aR(0)
else{w=u.gPM()
v=w.r
if(!(v!=null&&v.a!=null))w.uQ(0,!0)}},
m(){this.gPM().m()
this.b9K()},
A(d){var w=null
return new A.dR(!0,new A.da(A.cR(this.gPM(),new C.cii(this),w,w),w),w)}}
C.aRC.prototype={
ah(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.as()
w=A.aD()
w.r=B.eZ.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bR(new A.q(t,0),new A.q(t,u),w)
for(s=34;s<u;s+=34)a2.bR(new A.q(0,s),new A.q(v,s),w)
$.as()
r=A.aD()
r.r=B.f_.j(0.1).gB(0)
r.b=B.aB
r.c=2
q=v-58
p=u-150
a2.aX(new A.q(q,p),42,r)
a2.aX(new A.q(q,p),31,r)
o=A.aD()
o.r=B.f_.j(0.05).gB(0)
a2.aX(new A.q(v-6,70),54,o)
a2.aX(new A.q(2,u-90),64,o)
n=A.aD()
n.r=B.f_.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b8(A.d1(new A.ac(q,0,q+3.5,0+m),B.iY),n)
a2.aX(new A.q(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b8(A.d1(new A.ac(2,0,5,0+l),B.iY),n)
a2.aX(new A.q(3.5,l+3),2.8,n)
k=A.aD()
k.r=B.f_.j(0.22).gB(0)
k.c=1.2
k.b=B.aB
v-=12
a2.bR(new A.q(12,120),new A.q(v,210),k)
a2.bR(new A.q(v,u-260),new A.q(12,u-170),k)
j=A.aD()
j.r=B.f_.j(0.5).gB(0)
j.c=1.6
j.b=B.aB
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.q(11+(B.m.a3(g+h,2)===0?0:5),90+g*i/4))
i=$.as()
h=A.a([],x.v)
f=new A.bj(i.r,B.a7,null,null,h)
f.I(new A.c6(B.c.gM(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.L)(v),++e){d=v[e]
a0=new A.aY(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.bw(a1)
f.bE()}f.I(new A.aY(B.c.gam(v).a,u))
a2.b0(f,j)
for(g=0;g<v.length;++g){u=B.m.a3(g,2)===0?p:q
i=v[g]
$.as()
h=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
h.r=B.f_.j(0.28).gB(0)
a2.aX(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
u.r=B.f_.gB(0)
a2.aX(h,2.6,u)}},
bl(d){return d.b!==this.b||d.c!==this.c}}
C.aan.prototype={
A(d){var w=null
return new A.dR(!0,A.lE(B.v,this.c,A.w(w,w,B.h,w,w,new A.u(w,w,w,A.r(4),A.a([new A.bw(0,B.am,B.D.j(0.25),B.dX,3)],x.V),D.c3P,B.l),w,9,D.fhU,w,w,w,w,34),w),w)}}
C.aKd.prototype={
A(d){var w,v
if(A.ad(d,B.al,x.w).w.ax)return this.d
w=this.c
v=B.m.K(w,0,8)*90
return A.fp(new C.bUa(v),this.d,B.aw,A.cL(0,0,620+v,0,0),new A.z("surgimento-caso-blog-"+w,x.O),null,new A.aN(0,1,x.t),x.i)},
gnL(){return this.c}}
C.abF.prototype={
J(){return new C.aUq()}}
C.aUq.prototype={
OF(d){return this.bdi(d)},
bdi(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$OF=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:n=A.jX(d)
m=!1
if(n!=null)p=n.gex()==="http"||n.gex()==="https"
else p=!1
w=p?2:3
break
case 2:u=5
w=8
return A.b(A.jj(n,B.ei,null),$async$OF)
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
return A.l($async$OF,v)},
y8(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.eCC().bq(w)
if(v==null){m.push(new A.bq(w,n,n,B.a4,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.Z(w,0,t)
m.push(new A.bq(s,n,n,B.a4,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.p(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.u_(A.ce(n,A.d(s,n,n,n,n,n,e.UO(B.c7,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cvG(this,r),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.vY,B.bq,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.a4(p,s,"")
s=e.pM(o.length>=3&&o===o.toUpperCase()?D.CX:B.c7,B.q)
m.push(new A.bq(p,n,n,B.a4,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aT4(B.tk)
m.push(new A.bq(s,n,n,B.a4,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.KJ(B.bF)
m.push(new A.bq(s,n,n,B.a4,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.c4W(Ay.eE,"monospace",14)
m.push(new A.bq(s,n,n,B.a4,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.u_(A.ce(n,A.d(s,n,n,n,n,n,e.UO(B.c7,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cvH(this,s),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.vY,B.bq,n))}}}}}}w=B.b.az(w,t+u[0].length)}return m},
a50(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.ezG(d),k=l.length
if(k===0)return new A.ann(!1,A.eP(A.bE(n.y8(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.q,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.aq.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.eW((n.a.r?B.aq:B.c7).j(0.85),B.G,12)],v)
else p=m
o=e.c4V(r,k,p)
B.c.v(t,n.y8(l[s],o))
if(s<l.length-1)t.push(new A.bq(" ",m,m,B.a4,m,m,m,m,m,m,o))}return new A.ann(u,A.eP(A.bE(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
a0x(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.hr(v,this.a.f):v},
azs(d){var w=B.b.p(d),v=x.e
w=A.I(new A.ab(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cvF(),v),v.i("at.E"))
return w},
bjH(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.cvy(e),h=new C.cvE(k,d,g)
if(d==="personagens"){w=A.a([i.$1(X.rd),B.a8],x.p)
for(v=x.t,u=x.Y,t=0;t<f.length;++t)w.push(new A.oI(new A.aN(0,1,v),new C.cvz(),new A.em(new C.cvA(k,f,t),j),B.aw,new A.aP(1000*(450+t*140)),j,j,u))
return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.j))}if(d==="cenas"){w=i.$1(D.bse)
return h.$1(A.x(A.a([w,B.ai,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.i0:D.i1).ww(12.5,1.4),j,j,j),B.z,new A.aa(j,292,G.h_(!0,j,j,new C.cvB(k,f),f.length,new A.z("carrossel-cenas-blog-"+g,x.O),j,j,j,B.a9,new C.cvC(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.j))}if(d==="destaque"){w=A.a([i.$1(AA.lq),B.z],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.L)(f),++s){r=f[s]
u=(k.a.r?D.i0:D.i1).ww(16,1.55)
q=k.y8(r,u)
w.push(new A.B(A3.kF,A.eP(new A.bq(j,q,j,B.a4,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.j))}if(d==="quadros")return h.$1(A.x(A.a([i.$1(Ag.z0),B.a8,A.db(new C.cvD(k,f))],x.p),B.n,j,B.d,B.e,0,B.j))
w=x.p
v=A.a([i.$1(B.hY),B.a8],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.av(t===f.length-1?B.c7:B.o.j(0.45),1,B.B,-1)
q=new A.ao(16,16)
o=t+1
n=A.w(B.v,A.d(""+o,j,j,j,j,j,B.iB,j,j,j),B.h,j,j,D.aK1,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.i0:D.i1).ww(15,1.5)
m=k.y8(m,l)
u=A.a([A.w(j,A.G(A.a([n,B.ag,new A.aR(1,B.O,A.eP(new A.bq(j,m,j,B.a4,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),B.n,j,B.d,B.e,0,j),B.h,j,j,new A.u(u,j,new A.bs(p,p,p,p),new A.aC(q,q,q,q),j,j,B.l),j,j,j,j,B.hw,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aRH)
B.c.v(v,u)}return h.$1(A.x(v,B.n,j,B.d,B.e,0,B.j))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.eV2(A.a4(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.p(l)
if(k.length===0){++n
continue}j=$.eD8().bq(k)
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
v.push(c3.bjH(i,h,g,p))
p=e
continue}d=$.eDA().bq(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.p(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.av(B.f_.j(0.55),1,B.B,-1)
a2=new A.ao(20,20)
a2=new A.u(l,c4,new A.bs(a1,a1,a1,a1),new A.aC(a2,a2,a2,a2),A.a([new A.bw(0,B.am,B.eZ.j(0.18),B.hh,18)],t),c4,B.l)
l=a2}else l=c4
a2=new A.ao(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.nn(m)
a5=A.w(B.v,D.a5p,B.h,B.eZ,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.w(c4,new A.uB(new A.aC(a2,a2,a2,a2),B.a1,new A.ks(new A.oC(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.S,c4,c4,c4,c4),!1,!1,c4,!1,!1,new I.jn(1.6,new A.op(m,B.b2,B.v,1080,B.b4,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.P(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.B(B.DJ,A.d(a0,c4,c4,c4,c4,c4,D.ec7,B.I,c4,c4),c4))
v.push(new A.B(L.kG,A.x(m,B.i,c4,B.d,B.e,0,B.j),c4));++n
continue}i=!1
if(B.b.R(k,c5))if(B.b.cU(k,c5)){i=l.length
if(1>i)A.ay(A.fO(1,0,i,c4,c4))
i=A.df(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.V("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.p(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.azs(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.p(i)
if(B.b.R(a2,c5))if(B.b.cU(a2,c5)){l=i.length
if(1>l)A.ay(A.fO(1,0,l,c4,c4))
l=A.df(i,c5,1)}}if(!l)break
a7.push(c3.azs(w[n]));++n}a8=o+1
m=c3.a.r?B.CJ:D.aZT
a1=new A.av(B.o.j(0.55),1,B.B,-1)
l=new A.ao(18,18)
i=A.a([new A.bw(0,B.am,B.o.j(0.22),B.iu,18)],t)
a2=Au.bUu(B.o.j(0.35))
a3=c3.a.r?B.eZ:D.aZD
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.L)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.i0:D.i1).a8_(B.c7,13,B.q)
b2=c3.y8(b0,b1)
a4.push(new A.B(B.hc,A.eP(new A.bq(c4,b2,c4,B.a4,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new H.kt(new A.u(a3,c4,c4,c4,c4,c4,B.l),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.L)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.i0:D.i1).ww(13,1.45)
b1=c3.y8(b1,b2)
a5.push(new A.B(B.hc,A.eP(new A.bq(c4,b1,c4,B.a4,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new H.kt(c4,a5))}v.push(A.w(c4,new A.KO(B.a9,!1,c4,c4,c4,H.a0u(a2,a3,c4,V.Y8,At.th),B.E,c4,c4),B.a1,c4,c4,new A.u(m,c4,new A.bs(a1,a1,a1,a1),new A.aC(l,l,l,l),i,c4,B.l),c4,c4,new A.z("tabela-blog-"+o,s),L.kG,c4,c4,c4,c4))
o=a8
continue}b4=$.eEY().bq(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.a4(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.i0:D.i1
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.b_a
else if(l)l=B.c7
else l=b5===2?D.CX:B.c7
v.push(new A.B(new A.P(0,i,0,10),c3.a0x(c3.a50(m,a3.c5r(l,B.ae,"PlusJakartaSans",a4,B.V,1.25,a5))),c4));++n
continue}f=$.eDH().bq(k)
b8=$.eEm().bq(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.i0:D.i1).pM(B.c7,B.q),c4,c4,c4)
v.push(new A.B(D.b9I,A.G(A.a([new A.aa(24,c4,m,c4),new A.aR(1,B.O,c3.a0x(c3.a50(c0,c3.a.r?D.i0:D.i1)),c4)],c6),B.n,c4,B.d,B.e,0,c4),c4));++n
continue}if(B.b.R(k,"> ")){m=B.o.j(0.1)
l=B.b.az(k,2)
v.push(A.w(c4,c3.a0x(c3.a50(l,c3.a.r?D.i0:D.i1)),B.h,c4,c4,new A.u(m,c4,D.aIS,D.aIb,c4,c4,B.l),c4,c4,c4,B.ig,B.yg,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b46);++n
continue}c1=B.b.R(k,"Foto:")||B.b.R(k,"Fonte:")||B.b.R(k,"Legenda:")||B.b.R(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.i0:D.i1).c5_(B.a6,12,B.bF)
i=c3.y8(k,l)
l=new A.cS(B.v,c4,c4,A.eP(new A.bq(c4,i,c4,B.a4,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.a0x(c3.a50(k,c3.a.r?D.i0:D.i1))
v.push(new A.B(new A.P(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aKd(c2,v[c2],c4))}else c6=v
return A.x(c6,B.n,c4,B.d,B.e,0,B.j)}}
C.asL.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
C.Mh.prototype={
ap2(d){return B.c.aO(this.r,new C.c0x(B.b.p(d).toLowerCase()))},
gaq(){return this.b}}
C.Ia.prototype={
gaq(){return this.b}}
C.aLx.prototype={
A(d){return new C.a9R(34,B.li,1,B.lm,46,1,B.i_,null)}}
C.aHM.prototype={
A(d){return new C.aD_(!0,D.dmO,7,0.14,3,B.qR,null,null)},
gdA(){return B.qR}}
C.aD_.prototype={
A(d){var w=this,v=null
return A.fp(new C.bsN(w),new A.ew(!1,new A.dR(!1,new A.da(w.d,v),v),v),B.ad,R.im(d,w.w),v,new C.bsO(w),new A.aN(v,1,x.t),x.i)}}
C.aTf.prototype={
oW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e<=0)return new A.bj($.as().r,B.a7,f,f,A.a([],x.v))
if(e>=1){e=new A.bj($.as().r,B.a7,f,f,A.a([],x.v))
e.I(new A.mh(new A.ac(0,0,0+d.a,0+d.b)))
return e}w=new A.xs()
w.t2(g.e)
v=d.a
u=d.b
t=new A.q(v,u).gdz()
s=new A.bj($.as().r,B.a7,f,f,A.a([],x.v))
for(r=g.c,q=0;q<r;++q){p=q*2.399963+w.mi()*0.6
o=Math.sqrt(q/r)*0.46
n=Math.cos(p)
m=Math.sin(p)
l=q===0
k=l?0:0.06+0.3*w.mi()
j=B.k.K((e-k)/(1-k),0,1)
i=w.mi()
if(j<=0)continue
h=D.b2k.aa(0,j)
l=l?0.92:0.72
g.bDP(s,new A.q(v*(0.5+n*o),u*(0.5+m*o)),t*(0.34*h+0.66*j*j*j)*l,i*6.28)}return s},
bDP(d,e,f,g){var w,v,u,t,s,r,q,p=A.a([],x.g)
for(w=0;w<26;++w)p.push(new C.cse(this,w,g,e,f).$0())
v=new C.csf(p)
u=v.$1(25)
d.I(new A.c6(u.a,u.b))
for(t=d.r,w=0;w<26;++w){s=v.$1(w)
r=p[w]
r=new A.ee(r.a,r.b,s.a,s.b)
t.push(r)
q=d.f
if(q!=null)r.bw(q)
d.bE()}d.I(new A.dk())},
ql(d){var w=this
return d.b!==w.b||d.c!==w.c||d.d!==w.d||d.e!==w.e}}
C.a9R.prototype={
J(){return new C.aRD(As.eam(21),B.ay,new A.dy(0,$.az()),0,null,B.a_,A.ar(x.y),null,1,!1)},
gjF(d){return this.c}}
C.aRD.prototype={
a2(){this.a7()
this.aGs()},
aGs(){var w,v,u,t,s,r=this,q=new A.xs()
q.t2(8)
w=r.a.c
r.e=N.e9K(w)
r.f=N.e9K(w)
v=x.n
u=A.a([],v)
for(t=0;t<w;++t)u.push(q.mi())
r.r=u
u=A.a([],v)
for(t=0;t<w;++t)u.push(0.9+0.2*q.mi())
r.w=u
v=A.a([],v)
for(t=0;t<w;++t)v.push(0.35+0.65*q.mi())
r.x=v
r.y=A.dc(w,0,!1,x.i)
for(t=0;t<w;++t){v=r.e
u=v.b
s=q.mi()
u.$flags&2&&A.bt(u)
u[t]=s
v=v.c
s=Math.pow(q.mi(),1.35)
v.$flags&2&&A.bt(v)
v[t]=1-0.86*s}},
gas6(){return this.a.w},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c)w.aGs()
w.nX()},
oo(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.c,d=a1/Math.max(0.1,f.f.a/1e6)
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
i=f.a7e(w.b[q]*2.4+q*0.37,w.c[q]*2.4,g.wK$*0.14)*9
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
adU(){var w,v,u
for(w=this.a.c,v=this.y,u=0;u<w;++u){v===$&&A.e()
v[u]=B.m.a3(u,3)===0?0.8:0.18}},
bUV(d){var w,v,u,t,s,r,q,p=this
for(w=d.a,v=d.b,u=0;u<p.a.c;++u){t=p.e
t===$&&A.e()
s=t.b[u]
r=p.z
s=s*r.a-w
r=t.c[u]*r.b-v
q=Math.sqrt(s*s+r*r)
if(q<90){t=p.r
t===$&&A.e()
t[u]=1-0.0022*q}}p.nX()},
A(d){return A.db(new C.cik(this))}}
C.aSp.prototype={
ah(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this.b,b3=b2.e
b3===$&&A.e()
w=b2.f
w===$&&A.e()
v=this.c
u=v.d
t=u.N()
s=A.aI(u,B.f,0.7).N()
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
a3[a8]=b1}b3.apZ(b4,B.x7,Av.aom)
w.c6V(b4,B.x7)
for(a8=0;a8<u;++a8){b2=e[a8]
a6&2&&A.bt(d)
d[a8]=b2/a0
b2=a2[a8]
a7&2&&A.bt(a3)
a3[a8]=b2/a4}},
bl(d){return!0}}
C.asM.prototype={
aT(){var w=this
w.bb()
w.dT()
w.b5$.au(0,w.gdU())},
aj(){var w,v,u,t,s=this
s.b6()
w=s.c
w.toString
s.bT$=Ai.fo(w)
w=s.c
w.toString
v=Aj.fv(w)
if(s.b7$&&!v)for(w=s.b5$,w=A.cc(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b7$=v},
m(){var w=this,v=w.b3$
if(v!=null)v.U(0,w.gdJ())
w.b3$=null
w.a_()}}
C.b46.prototype={
aj(){this.b9L()
this.nX()},
m(){var w=this.oA$
if(w!=null)w.m()
w=this.mc$
w.a4$=$.az()
w.X$=0
this.b9M()}}
var z=a.updateTypes(["C(u7)","a3<~>()","~()","S<c,@>(u7)","TJ(A)","~(p)","C(j8)","~(c)","u7(S<c,@>)"])
C.e62.prototype={
$1(d){return d.dC(0).toUpperCase()},
$S:14}
C.e5Z.prototype={
$1(d){var w=d.dC(1)
w.toString
if(B.b.p(w).length===0)w="Abrir link"
else{w=d.dC(1)
w.toString}return w},
$S:14}
C.e0T.prototype={
$2(d,e){return d+e},
$S:43}
C.e3y.prototype={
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
$S:94}
C.e3x.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a5(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dQv.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a5e(w)==null&&!D.dTf.k(0,B.b.p(d.e))},
$S:z+0}
C.d3p.prototype={
$0(){var w=this.a,v=J.du(x.j.a(B.R.bx(0,this.b,null)),x.P),u=A.M(v).i("ab<b6.E,u7>")
v=A.I(new A.ab(v,C.ew0(),u),u.i("at.E"))
w.d=C.ecr(v)
w.f=!1},
$S:0}
C.d3q.prototype={
$2(d,e){var w=$.b3().b
w===$&&A.e()
return w.a1("blog_edicao_posts").ar(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").a8("publicado",!0).bh(0,"data_publicacao",!1).bh(0,"id",!1).cP(d,e).aw(0,B.bc)},
$S:109}
C.d3r.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.d3s.prototype={
$1(d){return d.aJ()},
$S:z+3}
C.d3t.prototype={
$0(){var w=this.a
w.d=C.ecr(this.b)
w.f=!1},
$S:0}
C.d3u.prototype={
$0(){var w=this.a
w.d=C.ecr(w.d)
w.r=w.f=!1},
$S:0}
C.d3B.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.d3n.prototype={
$0(){},
$S:0}
C.d3o.prototype={
$1(d){return new C.TJ(this.a,null)},
$S:z+4}
C.d3F.prototype={
$1(d){var w=this.a
return w.l(new C.d3E(w,d))},
$S:2}
C.d3E.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d3G.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.d3H.prototype={
$0(){var w=this.a
return w.l(new C.d3D(w))},
$S:0}
C.d3D.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.d3I.prototype={
$1(d){return this.a.ap2(d.e)},
$S:z+0}
C.d3J.prototype={
$0(){var w=this.a
return w.l(new C.d3C(w,this.b))},
$S:0}
C.d3C.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.d3K.prototype={
$2(d,e){var w=null
return A.w(w,w,B.h,w,w,new A.u(B.f.j(0.06),w,w,A.r(20),w,w,B.l),w,220,w,B.fP,w,w,w,w)},
$S:120}
C.d3L.prototype={
$2(d,e){return this.a.azp(this.b[e])},
$S:28}
C.d3N.prototype={
$2(d,e){return B.a8},
$S:11}
C.d3M.prototype={
$2(d,e){return this.a.azp(this.b[e])},
$S:28}
C.d3w.prototype={
$1(d){return this.a.ap2(d.e)},
$S:z+0}
C.d3x.prototype={
$0(){var w=this.a
return w.l(new C.d3v(w,this.b))},
$S:0}
C.d3v.prototype={
$0(){return this.a.z=B.c.gM(this.b).e},
$S:0}
C.d3z.prototype={
$2(d,e){return B.cd},
$S:11}
C.d3y.prototype={
$2(d,e){return this.a.azq(this.b[e],this.c,e+1)},
$S:28}
C.d3A.prototype={
$0(){return this.a.NW(this.b)},
$S:0}
C.ck2.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=t.gbST()
v=t.f.k3
u=C.f8F(w,(v.e.b!==B.bj?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.ck1(t,u))
t.axA(u)}},
$S:4}
C.ck1.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ck3.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mS)w.l(new C.ck0(w))},
$S:200}
C.ck0.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.cjW.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.qj(x.w)
w=w==null?null:w.w.ax
A.tL(v,0.32,B.ix,B.aw,w===!0?B.a_:B.dK)},
$S:4}
C.cjY.prototype={
$2(d,e){},
$S:18}
C.cjI.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.cjP.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cjQ.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.cjO.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.lN(u.b,A.n(t.a.c.a))
w=A.c8(J.t(u.c,A.n(t.a.c.a)))
w=w==null?null:B.k.ab(w)
t.cy=w==null?0:w
v=J.t(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bI(v,new C.cjN(),x.N)
w=A.I(w,w.$ti.i("at.E"))}else w=B.t
t.db=w},
$S:0}
C.cjN.prototype={
$1(d){return A.n(d)},
$S:26}
C.cjJ.prototype={
$0(){return this.a.cy=B.m.K(this.b,1,5)},
$S:0}
C.cjR.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.cju.prototype={
$1(d){return new A.lD(new C.cjt(this.a),null)},
$S:81}
C.cjt.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.w(p,p,B.h,p,p,new A.u(B.c7.j(0.55),p,p,A.r(999),p,p,B.l),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.j6,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?K.hX:M.jA
v.push(A.bd(p,p,p,p,A.an(q,r?B.c7:B.m7,p,p,p,p),38,new A.z("avaliar-blog-"+s,u),new C.cjs(n,t,e),p,p,p,s+" de 5",p))}return A.ck(!0,new A.B(D.b8S,A.x(A.a([o,B.bx,D.emt,B.ai,m,B.a8,A.G(v,B.i,p,B.ap,B.e,0,p)],w),B.i,p,B.d,B.F,0,B.j),p),B.W,!0)},
$S:196}
C.cjs.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.OG(u.b),$async$$0)
case 2:u.c.$1(new C.cjr())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cjr.prototype={
$0(){},
$S:0}
C.cjC.prototype={
$1(d){return new A.lD(new C.cjB(this.a,this.b),null)},
$S:81}
C.cjB.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.ad(d,B.fm,q).w
q=A.ad(d,B.Y,q).w
w=A.aO(A.w(r,r,B.h,r,r,new A.u(B.c7.j(0.55),r,r,A.r(999),r,r,B.l),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.dnN:G.h_(!0,r,r,new C.cjx(v),u,r,r,r,r,B.C,new C.cjy(),!0)
t=this.b
s=x.p
return A.ck(!0,new A.B(new A.P(24,14,24,24+p.f.d),new A.b7(new A.aE(0,1/0,0,q.a.b*0.72),A.x(A.a([w,B.bx,D.euF,B.z,new A.bU(1,B.ar,u,r),B.a8,A.G(A.a([A.a1(A.d2(r,B.t,!1,r,!0,B.u,r,A.d4(),t,r,r,r,r,r,2,A.er(r,new A.cf(4,A.r(18),new A.av(B.o.j(0.45),1,B.B,-1)),r,r,r,r,r,r,!0,new A.cf(4,A.r(18),new A.av(B.o.j(0.45),1,B.B,-1)),r,r,r,r,r,B.x,!0,r,r,r,r,new A.cf(4,A.r(18),D.aIP),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.E,!0,r,r,!0,r,!1,r,B.aT,r,r,r,D.ffn,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.cjz(v,t,e),r,!1,r,r,!1,r,!0,r,B.ao,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ah,r,B.b0,r,B.IQ,r,r),1),B.ag,A6.yw(r,D.bwB,D.fdF,new C.cjA(v,t,e),A.il(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.d6,r,B.d,B.e,0,r)],s),B.n,r,B.d,B.F,0,B.j),r),r),B.W,!0)},
$S:196}
C.cjy.prototype={
$2(d,e){return B.M},
$S:11}
C.cjx.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ai(B.o.j(0.35),1),t=A.r(16)
return A.w(w,A.d(this.a.db[e],w,w,w,w,w,B.bu,w,w,w),B.h,w,w,new A.u(v,w,u,t,w,w,B.l),w,w,w,w,B.bf,w,w,w)},
$S:120}
C.cjz.prototype={
$1(d){return this.b04(d)},
b04(d){var w=0,v=A.m(x.H),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.HE(d),$async$$1)
case 2:u.b.cn(0,B.bO)
u.c.$1(new C.cjw())
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1356}
C.cjw.prototype={
$0(){},
$S:0}
C.cjA.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.HE(t.a.a),$async$$0)
case 2:t.cn(0,B.bO)
u.c.$1(new C.cjv())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cjv.prototype={
$0(){},
$S:0}
C.cjU.prototype={
$0(){return this.a.dx=this.b},
$S:0}
C.cjV.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cjT(w))},
$S:0}
C.cjT.prototype={
$0(){return this.a.dx=null},
$S:0}
C.cjS.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.cjK.prototype={
$0(){return this.a.CV(this.b)},
$S:0}
C.cjL.prototype={
$0(){var w=this.a
return w.R9(w.ay-1)},
$S:0}
C.cjM.prototype={
$0(){var w=this.a
return w.R9(w.ay+1)},
$S:0}
C.cjE.prototype={
$0(){this.a.r=!1},
$S:0}
C.cjF.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.cjG.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.fy:v){w.l(new C.cjD(w))
w.CV("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}},
$S:18}
C.cjD.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cjH.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cjX.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.aq.j(0.42):B.K
w=A.r(8)
return A.w(v,e,B.h,v,v,new A.u(t,v,v,w,u.x===d?A.a([new A.bw(1,B.am,B.aq.j(0.55),B.G,18)],x.V):v,v,B.l),v,v,s,v,O.NG,v,v,v)},
$S:1357}
C.cjZ.prototype={
$2(d,e){var w=this.a
return e===0?w.bVI():w.bVS(e-1,this.b)},
$S:28}
C.ck_.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cii.prototype={
$2(d,e){var w=this.a,v=w.gPM().x
v===$&&A.e()
return A.cD(null,null,D.fkL,new C.aRC(v,w.a.c,null),B.Al)},
$S:111}
C.bUa.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.k.K((e*(620+v)-v)/620,0,1)
return A.fj(A.f0(A.eQ(B.v,f,w,0.985+0.015*u,w,w),new A.q(0,26*(1-u))),w,u)},
$S:90}
C.cvI.prototype={
$1(d){return"**"+A.n(d.dC(1))+"** "},
$S:14}
C.cvJ.prototype={
$1(d){return"**"+A.n(d.dC(1))+"** "},
$S:14}
C.cvK.prototype={
$1(d){return A.n(d.dC(1))+"*"+A.n(d.dC(2))+"* "},
$S:14}
C.cvL.prototype={
$1(d){var w=d.dC(1)
w.toString
return w},
$S:14}
C.cvG.prototype={
$0(){return this.a.OF(this.b)},
$S:0}
C.cvH.prototype={
$0(){return this.a.OF(this.b)},
$S:0}
C.cvF.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.cvy.prototype={
$1(d){var w=null,v=A.r(10)
return A.G(A.a([A.w(w,A.an(d,B.f,w,w,w,19),B.h,w,w,new A.u(w,w,w,v,w,D.a60,B.l),w,34,w,w,w,w,w,34),B.ag,A.a1(A.d(this.a,w,w,w,w,w,D.e2P,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w)},
$S:1358}
C.cvE.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.cuG:D.cJA,s=A.ai((u?B.f_:B.o).j(0.55),1),r=A.r(20),q=A.a([new A.bw(0,B.am,B.o.j(0.25),B.hh,20)],x.V)
v=v.a.r?new A.aL(B.Q,w,B.X,B.h,A.a([d,D.dAC,D.dAy],x.p),w):d
return A.w(w,v,B.h,w,w,new A.u(w,w,s,r,q,new A.b1(B.aN,B.b5,B.P,t,w,w),B.l),w,w,new A.z("bloco-visual-blog-"+this.b+"-"+this.c,x.O),Aq.N8,B.af,w,w,w)},
$S:338}
C.cvz.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,18*(1-e))),null,e)},
$S:90}
C.cvA.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.r(16),q=A.ai(B.o.j(0.35),1),p=A.dU(An.x9,new A.aa(104,124,C.e0R(B.b.p(t[0]),u),u),B.a1,u),o=t.length,n=o>1?B.b.p(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.i0:D.i1).aTp(17,B.ak,1.3),u,u,u)
w=o>2?B.b.p(t[2]):""
v=x.p
w=A.a([n,B.aa,A.d(w,u,u,u,u,u,(m.a.r?D.i0:D.i1).ww(14,1.45),u,u,u)],v)
if(o>3){o=B.b.p(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.i0:D.i1).ww(11,1.35),u,u,u))}return A.w(u,A.G(A.a([p,B.cd,A.a1(new A.B(D.b9d,A.x(w,B.n,u,B.d,B.e,0,B.j),u),1),B.ag],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.u(s,u,q,r,u,u,B.l),u,u,u,B.ch,u,u,u,u)},
$S:292}
C.cvC.prototype={
$2(d,e){return B.U},
$S:11}
C.cvB.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.p(u[0]):"",r=t>1?B.b.p(u[1]):"",q=t>2?B.b.p(u[2]):""
t=A.dU(A.r(14),new A.aa(248,176,C.e0R(s,720),v),B.a1,v)
w=this.a
t=A.a([t,B.M,A.d(r,v,3,B.y,v,v,(w.a.r?D.i0:D.i1).aTp(13.5,B.q,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.y,v,v,(w.a.r?D.i0:D.i1).ww(11,1.35),v,v,v))
return new A.aa(248,v,A.x(t,B.n,v,B.d,B.e,0,B.j),v)},
$S:11}
C.cvD.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.av(B.o.j(0.45),1,B.B,-1)
q=new A.ao(16,16)
p=t+1
o=A.w(B.v,A.d(""+p,l,l,l,l,l,B.iB,l,l,l),B.h,l,l,B.i9,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.i0:D.i1).ww(14,1.45)
n=u.y8(n,m)
w.push(new A.aa(i,l,A.w(l,A.x(A.a([o,B.M,A.eP(new A.bq(l,n,l,B.a4,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.u(s,l,new A.bs(r,r,r,r),new A.aC(q,q,q,q),l,l,B.l),l,l,l,l,B.bf,l,l,l),l))}return A.cG(B.aG,w,B.aW,l,10,10)},
$S:108}
C.c0x.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1}
C.bsO.prototype={
$0(){Am.rn(this.a.x)},
$S:0}
C.bsN.prototype={
$3(d,e,f){var w=this.a,v=e===1?B.h:B.a1
return A.B_(f,v,new C.aTf(e,w.e,w.f,w.r,null))},
$S:1360}
C.cse.prototype={
$0(){var w=this,v=w.b/26*2*3.141592653589793,u=w.c,t=Math.sin(v*3+u),s=Math.sin(v*5-u*2)
u=Math.sin(v*11+u*3)
return w.d.ak(0,new A.q(Math.cos(v),Math.sin(v)).aY(0,w.e*(1+w.a.d*(t*0.5+s*0.32+u*0.18))))},
$S:538}
C.csf.prototype={
$1(d){var w=this.a
return w[B.m.a3(d,26)].ak(0,w[(d+1)%26]).fA(0,2)},
$S:339}
C.cik.prototype={
$2(d,e){var w,v,u=null,t=this.a
t.z=new A.am(A.aH(1/0,e.a,e.b),A.aH(1/0,e.c,e.d))
w=A.a([],x.p)
w.push(t.a.x)
v=t.a
v.toString
w.push(A.kD(new A.da(A.cD(u,u,u,new C.aSp(t,v,t.mc$),B.ay),u),B.u,u))
return A.qf(B.bs,new A.aL(B.Q,u,B.bL,B.u,w,u),u,u,new C.cij(t),u,u,u,u,u)},
$S:544}
C.cij.prototype={
$1(d){return this.a.bUV(d.gem())},
$S:68};(function aliases(){var w=C.asL.prototype
w.b9K=w.m
w=C.asM.prototype
w.b9L=w.aj
w.b9M=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"ew0","eWa",8)
var t
v(t=C.akF.prototype,"gbhL","bhM",5)
v(t,"gafk","bhE",6)
u(t,"gbdF","bdG",2)
u(t,"gbjI","bjJ",2)
v(t,"gbHZ","CV",7)
u(t,"gbjL","OH",1)
u(t,"gbjK","a_I",1)
u(t,"gbgT","t5",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bD,[C.e62,C.e5Z,C.e3y,C.dQv,C.d3r,C.d3s,C.d3B,C.d3o,C.d3F,C.d3I,C.d3w,C.ck2,C.ck3,C.cjW,C.cjN,C.cju,C.cjC,C.cjz,C.bUa,C.cvI,C.cvJ,C.cvK,C.cvL,C.cvF,C.cvy,C.cvE,C.cvz,C.cvA,C.c0x,C.bsN,C.csf,C.cij])
v(A.cn,[C.e0T,C.d3q,C.d3K,C.d3L,C.d3N,C.d3M,C.d3z,C.d3y,C.cjY,C.cjt,C.cjB,C.cjy,C.cjx,C.cjG,C.cjX,C.cjZ,C.cii,C.cvC,C.cvB,C.cvD,C.cik])
v(A.c3,[C.e3x,C.d3p,C.d3t,C.d3u,C.d3n,C.d3E,C.d3G,C.d3H,C.d3D,C.d3J,C.d3C,C.d3x,C.d3v,C.d3A,C.ck1,C.ck0,C.cjI,C.cjP,C.cjQ,C.cjO,C.cjJ,C.cjR,C.cjs,C.cjr,C.cjw,C.cjA,C.cjv,C.cjU,C.cjV,C.cjT,C.cjS,C.cjK,C.cjL,C.cjM,C.cjE,C.cjF,C.cjD,C.cjH,C.ck_,C.cvG,C.cvH,C.bsO,C.cse])
v(A.T,[C.u7,C.Mh,C.Ia])
v(A.R,[C.Lc,C.TJ,C.a9N,C.abF,C.a9R])
v(A.Z,[C.b13,C.akF,C.asL,C.aUq,C.asM])
u(C.aRB,C.asL)
v(A.bx,[C.aRC,C.aSp])
v(A.U,[C.aan,C.aKd,C.aLx,C.aHM,C.aD_])
u(C.aTf,A.yh)
u(C.b46,C.asM)
u(C.aRD,C.b46)
w(C.asL,A.eB)
w(C.asM,Ak.f6)
w(C.b46,Al.Fm)})()
A.bm(b.typeUniverse,JSON.parse('{"TJ":{"R":[],"h":[]},"a9N":{"R":[],"h":[]},"abF":{"R":[],"h":[]},"Lc":{"R":[],"h":[]},"b13":{"Z":["Lc"]},"akF":{"Z":["TJ"]},"aRB":{"Z":["a9N"]},"aRC":{"bx":[],"aQ":[]},"aan":{"U":[],"h":[]},"aKd":{"U":[],"h":[]},"aUq":{"Z":["abF"]},"aLx":{"U":[],"h":[]},"aHM":{"U":[],"h":[]},"aD_":{"U":[],"h":[]},"aTf":{"aQ":[]},"a9R":{"R":[],"h":[]},"aRD":{"Z":["a9R"]},"aSp":{"bx":[],"aQ":[]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.D
return{V:w("o<bw>"),W:w("o<F>"),R:w("o<fS>"),E:w("o<K<c>>"),g:w("o<q>"),v:w("o<dJ>"),L:w("o<+(c,c)>"),q:w("o<eW>"),s:w("o<c>"),T:w("o<kt>"),p:w("o<h>"),k:w("o<u7>"),n:w("o<O>"),X:w("o<p>"),A:w("ci<Z<R>>"),j:w("K<@>"),P:w("S<c,@>"),f:w("S<@,@>"),e:w("ab<c,c>"),w:w("de"),S:w("fA<j8>"),N:w("c"),Y:w("oI<O>"),t:w("aN<O>"),O:w("z<c>"),l:w("z<C>"),y:w("hH"),i:w("O"),z:w("@"),r:w("p"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WK=new A.ez(0.44,0)
D.aIb=new A.aC(B.aD,B.eS,B.aD,B.eS)
D.aIP=new A.av(B.c7,1,B.B,-1)
D.aIF=new A.av(B.o,4,B.B,-1)
D.aIS=new A.bs(B.A,B.A,B.A,D.aIF)
D.aJi=new A.aE(32,1/0,28,1/0)
D.CX=new A.F(1,1,0.4196078431372549,0.5058823529411764,B.p)
D.cik=w([D.CX,B.o],x.W)
D.a60=new A.b1(B.a2,B.aE,B.P,D.cik,null,null)
D.aK1=new A.u(null,null,null,null,null,D.a60,B.ac)
D.aZF=new A.F(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.p)
D.aY2=new A.F(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.p)
D.cLH=w([D.aZF,D.aY2],x.W)
D.a6_=new A.b1(B.aN,B.b5,B.P,D.cLH,null,null)
D.aLB=new A.u(null,null,null,null,null,D.a6_,B.l)
D.bsJ=new A.ah(62837,"MaterialIcons",!1)
D.bwK=new A.a9(D.bsJ,22,B.c7,null,null,null)
D.dnQ=new A.B(AB.N9,D.bwK,null)
D.aRH=new A.cS(B.v,null,null,D.dnQ,null)
D.a_y=new A.F(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.p)
D.aZD=new A.F(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.p)
D.aZT=new A.F(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.p)
D.b_a=new A.F(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.p)
D.b2k=new A.hC(0.165,0.84,0.44,1)
D.aYN=new A.F(0.13333333333333333,0,0,0,B.p)
D.aZJ=new A.F(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.p)
D.caP=w([B.ku,D.aYN,D.aZJ],x.W)
D.c3J=new A.b1(B.aR,B.aU,B.P,D.caP,B.a7i,null)
D.aKy=new A.u(null,null,null,null,null,D.c3J,B.l)
D.b3_=new A.cd(D.aKy,B.ax,null,null)
D.b46=new A.iu(32,null,null,null,B.kr,null)
D.b8w=new A.P(20,74,20,150)
D.b8H=new A.P(22,24,22,24)
D.b8S=new A.P(24,14,24,28)
D.b8Y=new A.P(24,22,24,150)
D.b94=new A.P(24,88,24,150)
D.b9d=new A.P(2,12,2,12)
D.b9I=new A.P(8,4,0,4)
D.cIb=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],x.n)
D.b9W=new A.wn(null,null,D.cIb,B.Co)
D.ed1=new A.v(!0,B.o,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.euD=new A.H("Ler artigo",null,D.ed1,B.og,null,null,B.y,null,1,null,null)
D.bdo=new A.bU(1,B.ar,D.euD,null)
D.bse=new A.ah(62109,"MaterialIcons",!1)
D.btF=new A.a9(B.iP,14,B.a6,null,null,null)
D.bu4=new A.a9(Ar.lr,22,B.c7,null,null,null)
D.bvG=new A.a9(Ac.ij,20,B.f,null,null,null)
D.bw_=new A.a9(B.bY,14,B.o,null,null,null)
D.bwh=new A.a9(B.d3,16,B.c7,null,null,null)
D.bwB=new A.a9(A7.yM,null,B.f,null,null,null)
D.brd=new A.ah(61183,"MaterialIcons",!1)
D.a5p=new A.a9(D.brd,40,B.f,null,null,null)
D.c8m=w([D.CX,B.o,B.jp],x.W)
D.c3G=new A.b1(B.aN,B.b5,B.P,D.c8m,null,null)
D.aTX=new A.F(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.p)
D.aWN=new A.F(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.p)
D.can=w([D.aTX,B.u9,D.aWN],x.W)
D.c3P=new A.b1(B.a2,B.aE,B.P,D.can,null,null)
D.aFx=new C.Ia("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aFy=new C.Ia("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aFu=new C.Ia("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aFw=new C.Ia("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aFv=new C.Ia("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.acm=w([D.aFx,D.aFy,D.aFu,D.aFw,D.aFv],A.D("o<Ia>"))
D.aZy=new A.F(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.p)
D.cuG=w([B.CJ,D.aZy],x.W)
D.aMb=new A.bw(0,B.am,B.kq,B.hh,24)
D.cwA=w([D.aMb],x.V)
D.aTE=new A.F(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.p)
D.aYJ=new A.F(1,0.10588235294117647,0.07058823529411765,0.2,B.p)
D.cJA=w([D.aTE,D.aYJ],x.W)
D.brG=new A.ah(61587,"MaterialIcons",!1)
D.cgX=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.exG=new C.Mh("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.brG,B.f_,AE.ma,D.cgX)
D.ctf=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.exE=new C.Mh("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.co,B.nt,B.a_J,D.ctf)
D.cnm=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.azj=new C.Mh("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fU,B.cA,B.li,D.cnm)
D.cjQ=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.exD=new C.Mh("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.eg,B.jW,AD.iJ,D.cjQ)
D.cAh=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.exF=new C.Mh("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.cn,B.eb,Ad.lg,D.cAh)
D.afj=w([D.exG,D.exE,D.azj,D.exD,D.exF],A.D("o<Mh>"))
D.b8U=new A.P(24,16,24,16)
D.ert=new A.H("Nenhum artigo publicado na base agora.",null,B.bQ,null,null,null,null,null,null,null,null)
D.dmO=new A.B(D.b8U,D.ert,null)
D.esY=new A.H("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.j6,null,null,null,null,null,null,null,null)
D.dnN=new A.B(B.yd,D.esY,null)
D.aNl=new A.pW(!1,!1,B.bU,!0,90,!0,!0,null)
D.dAo=new A.dA(0,0,0,0,null,null,D.aNl,null)
D.fdj=new C.aLx(null)
D.aRn=new Ah.E6(D.fdj,null)
D.bBC=new A.dR(!0,D.aRn,null)
D.dAw=new A.dA(0,0,0,0,null,null,D.bBC,null)
D.bpV=new C.aan(0.12,null)
D.dAy=new A.dA(null,-20,18,null,null,null,D.bpV,null)
D.bpW=new C.aan(-0.12,null)
D.dAC=new A.dA(18,-20,null,null,null,null,D.bpW,null)
D.dCF=new A.W("nao-lidos","N\xe3o lidos")
D.dIt=new A.W("em-alta","Em Alta")
D.ejd=new A.H("Como funciona o Blog Jur\xeddico",null,B.h3,null,null,null,null,null,null,null,null)
D.bbS=new A.aR(1,B.O,D.ejd,null)
D.cHW=w([Az.Ps,B.N,D.bbS],x.p)
D.dQh=new A.dn(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cHW,null)
D.bxY=new A.a9(B.d3,18,B.f_,null,null,null)
D.e9s=new A.v(!0,B.eZ,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.em0=new A.H("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.e9s,null,null,null,null,null,null,null,null)
D.bbU=new A.aR(1,B.O,D.em0,null)
D.cIv=w([D.bxY,B.N,D.bbU],x.p)
D.dQy=new A.dn(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cIv,null)
D.dgl={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dTf=new A.c1(D.dgl,5,A.D("c1<c>"))
D.dPu=new C.aHM(null)
D.aS4=new A.cS(B.v,null,null,D.dPu,null)
D.don=new A.B(Ab.uz,D.aS4,null)
D.dY0=new E.dd(D.don,null)
D.e0N=new A.bq(" com narra\xe7\xe3o.",null,null,B.a4,null,null,null,null,null,null,null)
D.e1j=new A.bq("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a4,null,null,null,null,null,null,null)
D.e1K=new A.bq(" e ",null,null,B.a4,null,null,null,null,null,null,null)
D.e2m=new A.v(!0,B.c7,null,"PlusJakartaSans",null,null,24,B.d2,null,-0.4,null,null,1.15,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e2P=new A.v(!0,B.c7,null,"PlusJakartaSans",null,null,16,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZh=new A.F(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.p)
D.e3l=new A.v(!0,D.aZh,null,"PlayfairDisplay",null,null,34,B.e6,null,-0.5,null,null,1.08,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e3q=new A.v(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.V,null,-0.3,null,null,1.25,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e52=new A.v(!0,B.c7,null,null,null,null,11,B.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ZI=new A.F(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.p)
D.e6t=new A.v(!0,D.ZI,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8e=new A.v(!0,B.c7,null,null,null,null,11,B.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8i=new A.v(!0,B.c7,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i0=new A.v(!0,D.ZI,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ec7=new A.v(!0,B.a6,null,null,null,null,12,null,B.bF,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ayd=new A.v(!0,B.c7,null,null,null,null,null,B.q,B.El,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edq=new A.v(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i1=new A.v(!0,B.es,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.efc=new A.v(!0,B.f,null,"PlusJakartaSans",null,null,19,B.ak,null,-0.3,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.eff=new A.v(!0,B.f,null,"PlusJakartaSans",null,null,13,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e4o=new A.v(!0,B.f,null,"PlusJakartaSans",null,null,12,B.V,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej7=new A.H("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.e4o,null,null,null,null,null,null,null,null)
D.ax6=new A.v(!0,B.c7,null,null,null,null,20,B.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emt=new A.H("Avaliar artigo",null,D.ax6,null,null,null,null,null,null,null,null)
D.e4j=new A.v(!0,B.f_,null,null,null,null,10.5,B.V,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ep4=new A.H("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.e4j,null,null,null,null,null,null,null,null)
D.e5f=new A.v(!0,B.f,null,"PlusJakartaSans",null,null,11,B.V,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epr=new A.H("CASO REAL",null,D.e5f,null,null,null,null,null,null,null,null)
D.er2=new A.H("Lido",null,U.Vp,null,null,null,null,null,null,null,null)
D.aWF=new A.F(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.p)
D.e33=new A.v(!0,D.aWF,null,null,null,null,11,null,B.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etE=new A.H("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.e33,null,null,null,null,null,null,null,null)
D.euF=new A.H("Coment\xe1rios",null,D.ax6,null,null,null,null,null,null,null,null)
D.fdF=new A.z("enviar-comentario-blog",x.O)
D.feH=new A.z("leitor-blog-por-telas",x.O)
D.ffc=new A.z("blog-busca-padrao-inicio",x.O)
D.ffn=new A.z("campo-comentario-blog",x.O)
D.ffp=new A.z("blog-busca-campo",x.O)
D.fft=new A.z("aviso-folha-blog",x.O)
D.ffF=new A.z("menu-flutuante-blog",x.O)
D.ffK=new A.z("indicador-tela-blog",x.O)
D.fhU=new A.z("grampo-caso-blog",x.O)
D.fiQ=new A.z("abaixar-folha-blog",x.O)
D.fkL=new A.z("fio-investigacao-caso",x.O)
D.fl5=new A.z("voltar-tela-blog",x.O)
D.fn3=new A.z("descer-tela-blog",x.O)
D.fo4=new A.z("area-toque-ouvir-blog",x.O)
D.aBm=new C.u7("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fls","eD8",()=>A.V("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1))
w($,"fm8","eDA",()=>A.V("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1))
w($,"fof","eEY",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
w($,"fmg","eDH",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
w($,"fnf","eEm",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
w($,"fnp","eh5",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.acm[v]
t.push(C.eW9(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"fkJ","eCC",()=>A.V("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["NEPSZ0xROB/LlCYhctJczL0YEb8="]=a.current})($__dart_deferred_initializers__);