((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,O,P,I,E,W,X,Y,Q,Z,L,A_,A0,A1,A2,A3,A4,A5,A6,A7,A8,A9,R,B={aCL:function aCL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aBI:function aBI(d,e){this.c=d
this.a=e},bqo:function bqo(d,e){this.a=d
this.b=e},bqn:function bqn(d,e){this.a=d
this.b=e},
b6b(){var x=0,w=D.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b6b=D.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
l=$.b4().b
l===$&&D.e()
s=l
u=8
x=11
return D.b(s.rK("pilulas_resumo_areas",y.z),$async$b6b)
case 11:r=e
if(y._.b(r)&&J.c5(r)){q=D.K(y.N,y.S)
for(l=J.ag(r),k=y.f;l.t();){p=l.gC(l)
if(k.b(p)){j=J.v(p,"area_id")
o=D.n(j==null?"":j)
j=D.c6(J.v(p,"total_pilulas"))
i=j==null?null:C.k.aa(j)
n=i==null?0:i
if(J.aq(o)!==0&&n>0)J.bp(q,o,n)}}if(q.a!==0){$.fbg=q
l=q
$.edb=new D.bs(l,D.M(l).i("bs<2>")).bZ(0,0,new B.dUB())
x=1
break}}u=4
x=10
break
case 8:u=7
g=t.pop()
x=10
break
case 7:x=4
break
case 10:x=12
return D.b(s.a1("pilulas_catalogo").l_(0,C.kC),$async$b6b)
case 12:m=e
if(m>0)$.edb=m
u=2
x=6
break
case 4:u=3
f=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$b6b,w)},
b69(){var x=0,w=D.m(y.H),v,u,t,s
var $async$b69=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=3
return D.b(B.f1X(),$async$b69)
case 3:t=e
s=t.a
if(J.bE(s)){x=1
break}u=y.N
u=D.ca(A.GV,u,u)
u.v(0,s)
$.f5T=u
t.b
case 1:return D.k(v,w)}})
return D.l($async$b69,w)},
vL(d){var x,w,v,u,t,s,r,q=null,p=$.VG().h(0,d)
if(p==null)return q
for(x=0;x<13;++x){w=A.abe[x]
if(w.a===p)return w}for(v=q,x=0;x<138;++x){u=A.Q0[x]
if(u.a===d)v=u}t=new D.ab(D.a(p.split("-"),y.U),new B.dUh(),y.e).a5(0," ")
s=v==null
r=s?q:v.b
if(r==null)r=t
s=s?q:v.f
return new B.nh(p,t,r,s==null?I.CM:s,A.cbV)},
evC(d,e){var x
if(e.length===0)return
x=D.I(e,y.r)
C.c.bg(x,new B.e1Z())
$.b5a.n(0,d,x)},
b7i(d){var x,w=$.b5a.h(0,d)
if(w!=null)return w
x=y.k
x=D.I(new D.W(A.act,new B.e1t(d),x),x.i("L.E"))
C.c.bg(x,new B.e1u())
return x},
ecq(d){var x,w,v,u=C.b.p(d),t=D.a5(u.toUpperCase(),"\xba",""),s=D.V("^(\\d[\\d.]*)\\s*-?\\s*([A-Z]+)?$",!0,!1,!1,!1).bs(t)
if(s==null)return D.a5(t," ","")
u=s.b
x=u[1]
x.toString
w=D.eP(D.a5(x,".",""),null,null)
v=u[2]
if(v==null)v=""
u=""+w
return v.length===0?u:u+"-"+v},
e1v(d){var x,w,v,u=$.VG().h(0,d)
if(u==null)return A.ad8
x=$.b5a.h(0,u)
if(x!=null){w=D.a3(x).i("W<1>")
v=D.I(new D.W(x,new B.e1w(d),w),w.i("L.E"))
if(v.length!==0)return v
if(C.c.cG(x,new B.e1x()))return x
return A.ad8}return B.b7i(u)},
avg(d,e){var x,w,v,u,t,s=B.ecq(e)
for(x=B.e1v(d),w=x.length,v=0;v<w;++v){u=x[v]
t=u.w
if((t.length===0?""+u.b:t)===s)return u}return null},
ecw(d,e){var x,w,v,u,t,s=B.ecq(e)
for(x=B.b7i(d),w=x.length,v=0;v<w;++v){u=x[v]
t=u.w
if((t.length===0?""+u.b:t)===s)return u}return null},
eWK(d){var x
if(d==null||d<=0)return"2 min"
x=C.k.a6(d)
return""+C.m.ag(x,60)+" min "+C.b.aO(""+C.m.a3(x,60),2,"0")+" s"},
evf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=J.R(d),h=i.h(d,"area_id"),g=D.n(h==null?"":h)
h=i.h(d,"lei_id")
x=C.b.p(D.n(h==null?"":h)).toLowerCase()
h=i.h(d,"slug_r2")
w=C.b.p(D.n(h==null?"":h))
h=x.length!==0
if(h&&w.length!==0)$.faz.n(0,x,w)
if(h&&g.length!==0)$.VG().bv(0,x,new B.e1s(g))
h=i.h(d,"artigo")
v=B.ecq(D.n(h==null?"":h))
for(u=0;u<100;++u){t=A.act[u]
h=t.a
if(h===g){s=t.w
s=(s.length===0?""+t.b:s)===v}else s=!1
if(s)return new B.cu(h,t.b,t.c,t.d,t.e,t.f,t.r,t.w,x)}r=i.h(d,"cornell")
h=D.c6(i.h(d,"numero"))
h=h==null?null:C.k.aa(h)
if(h==null)h=D.eP(C.c.gN(v.split("-")),null,null)
s=i.h(d,"titulo")
s=D.n(s==null?"Artigo "+v:s)
q=B.eWK(D.c6(i.h(d,"duracao_segundos")))
p=i.h(d,"audio_url")
p=D.lh(D.n(p==null?"":p))
i=i.h(d,"resumo")
i=D.n(i==null?"":i)
o=D.a([],y.j)
if(y._.b(r))for(n=J.ag(r),m=y.f;n.t();){l=n.gC(n)
if(m.b(l)){k=J.R(l)
j=k.h(l,"pergunta")
j=D.n(j==null?"":j)
k=k.h(l,"resposta")
o.push(new E.av(j,D.n(k==null?"":k)))}}return new B.cu(g,h,s,q,p,o,i,v,x)},
au9(d,e){var x=0,w=D.m(y.H),v,u,t,s,r,q
var $async$au9=D.i(function(f,g){if(f===1)return D.j(g,w)
for(;;)switch(x){case 0:r=$.b4().b
r===$&&D.e()
v=D.a([],y.t)
u=y.P,t=0
case 2:q=J
x=5
return D.b(r.a1("pilulas_catalogo").aB(0,"lei_id, area_id, slug_r2, artigo, numero, titulo, resumo, cornell, duracao_segundos, audio_url, ordem").ab("area_id",d).bi(0,"ordem",!0).cO(t,t+999),$async$au9)
case 5:s=q.dE(g,u)
C.c.v(v,s)
if(s.gD(s)<1000){x=4
break}case 3:t+=1000
x=2
break
case 4:x=v.length!==0?6:7
break
case 6:x=8
return D.b(D.Wx(e,C.cU.bL(C.R.bo(v,null)),!0),$async$au9)
case 8:r=y.F
r=D.I(new D.ab(v,B.f7l(),r),r.i("au.E"))
B.evC(d,r)
$.eCe().n(0,d,v.length)
case 7:return D.k(null,w)}})
return D.l($async$au9,w)},
et6(d){var x=$.b5a.h(0,d)
if(x!=null)return D.dx(x,y.x)
return $.eq4.bv(0,d,new B.dW0(d))},
b6z(){var x=0,w=D.m(y.H),v,v
var $async$b6z=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=2
return D.b(D.er(D.a([B.b6b(),B.b69()],y.M),!1,y.H),$async$b6z)
case 2:v=J.rW(A.GV.geD(A.GV))
v=v.gU(v)
case 3:if(!v.t()){x=4
break}x=5
return D.b(B.et6(v.gC(v)),$async$b6z)
case 5:x=3
break
case 4:return D.k(null,w)}})
return D.l($async$b6z,w)},
ave(d){var x,w={}
w.a=d.toLowerCase()
A.d0h.ar(0,new B.e0I(w))
w=w.a
x=D.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.p(D.a5(w,x," "))},
f5U(d,e){var x,w=y.U,v=new D.W(D.a(B.ave(e).split(" "),w),new B.dZS(),y.Q)
if(!v.gU(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.ave(C.c.a5(w," "))
return v.cG(0,new B.dZT(x,D.a5(x," ","")))},
f24(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.R(d.b,"Estatuto"))return"estatutos"
if(C.Td.k(0,v))return"leis-penais"
w=d.d
x=D.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.R(w,"Decreto-Lei"))return"decretos-leis"
x=D.V("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.V("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.Tf.k(0,v))return"leis-especiais"
return"ordinarias"},
a5d(d){var x=y.u,w=D.I(new D.W(A.Q0,new B.dZW(d),x),x.i("L.E"))
return w},
eWp(d){var x,w,v
if(d==null)x=null
else{w=J.a_(d)
w=D.a5(w,"#","")
x=w}if(x==null)x=""
v=D.b8(x,16)
if(v==null||x.length!==6)return I.CM
return D.dB((v|4278190080)>>>0)},
e7p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.bD0(d)
if(J.aq(x.$1(l))===0)return m
w=J.R(d)
v=w.h(d,"criado_em")
if(v==null)v=w.h(d,"ultimo_acesso_em")
u=x.$1(l)
t=x.$1("lei_id")
s=x.$1("lei_nome")
r=x.$1("artigo_numero")
q=x.$1("artigo_rotulo")
x=x.$1("titulo")
p=B.eWp(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a_(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a_(w)
n=v==null?m:J.a_(v)
return new B.lZ(u,t,s,r,q,x,p,o,w,D.ei(n==null?"":n))},
ePg(d){return new B.LS(d,null)},
dNr(d,e,f,g,h,i,j,k){return D.af(d,!1).al(D.bm(new B.dNw(e,k,g,h,f,i,j),new D.fB("atalho-"+e,null),y.H))},
f_h(d){var x,w,v=D.V("\\d+",!0,!1,!1,!1).hf(0,d)
v=D.eQ(v,new B.dSb(),D.M(v).i("L.E"),y.S)
x=D.I(v,D.M(v).i("L.E"))
v=x.length
if(v===0)return 0
if(C.b.k(d,"h")){v=C.c.gN(x)
w=x.length>1?x[1]*60:0
return v*3600+w}if(v===1)return C.c.gN(x)
return C.c.gN(x)*60+x[1]},
b5P(d){var x,w,v,u
if(d<60)return""+d+" s"
x=C.k.a6(d/60)
if(x<60)return""+x+" min"
w=C.m.ag(x,60)
v=C.m.a3(x,60)
u=""+w
return v===0?u+" h":u+" h "+C.b.aO(C.m.q(v),2,"0")+" min"},
erB(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.nY.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
UC:function UC(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0n:function b0n(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cVP:function cVP(d){this.a=d},
cVQ:function cVQ(d){this.a=d},
cW1:function cW1(d){this.a=d},
cVE:function cVE(d,e){this.a=d
this.b=e},
cVR:function cVR(d){this.a=d},
cVF:function cVF(d){this.a=d},
cW3:function cW3(d,e){this.a=d
this.b=e},
cVD:function cVD(d,e){this.a=d
this.b=e},
bS:function bS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cA:function cA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
nh:function nh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cu:function cu(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dUB:function dUB(){},
dUh:function dUh(){},
e1Z:function e1Z(){},
e1t:function e1t(d){this.a=d},
e1u:function e1u(){},
e1w:function e1w(d){this.a=d},
e1x:function e1x(){},
e1s:function e1s(d){this.a=d},
dW0:function dW0(d){this.a=d},
dVZ:function dVZ(){},
dW_:function dW_(d){this.a=d},
e0I:function e0I(d){this.a=d},
dZS:function dZS(){},
dZT:function dZT(d,e){this.a=d
this.b=e},
dZW:function dZW(d){this.a=d},
oQ:function oQ(d,e){this.a=d
this.b=e},
lZ:function lZ(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
bD0:function bD0(d){this.a=d},
bD1:function bD1(){},
bD5:function bD5(d){this.a=d},
bD2:function bD2(){},
bD3:function bD3(d){this.a=d},
bD4:function bD4(d){this.a=d},
bD6:function bD6(d){this.a=d},
ue:function ue(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
LS:function LS(d,e){this.e=d
this.a=e},
aqb:function aqb(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=$
_.x=""
_.y=null
_.z=""
_.Q=60
_.as=h
_.at=!1
_.ax=i
_.ay=j
_.c=_.a=_.cy=_.cx=_.CW=_.ch=null},
dvN:function dvN(d){this.a=d},
dvM:function dvM(){},
dvd:function dvd(d,e){this.a=d
this.b=e},
dve:function dve(d,e){this.a=d
this.b=e},
dv8:function dv8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dvw:function dvw(d){this.a=d},
dv5:function dv5(d){this.a=d},
dv6:function dv6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dvI:function dvI(d){this.a=d},
dvJ:function dvJ(d){this.a=d},
dvH:function dvH(d,e){this.a=d
this.b=e},
dv4:function dv4(d){this.a=d},
dv3:function dv3(d,e){this.a=d
this.b=e},
duX:function duX(d,e){this.a=d
this.b=e},
duW:function duW(d,e){this.a=d
this.b=e},
duV:function duV(){},
duY:function duY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
duZ:function duZ(d,e){this.a=d
this.b=e},
dvc:function dvc(){},
dvK:function dvK(d){this.a=d},
dv7:function dv7(d,e){this.a=d
this.b=e},
dv9:function dv9(d,e,f){this.a=d
this.b=e
this.c=f},
dva:function dva(d){this.a=d},
dvL:function dvL(d){this.a=d},
dvE:function dvE(d){this.a=d},
dvF:function dvF(d){this.a=d},
dvG:function dvG(d){this.a=d},
dvD:function dvD(d){this.a=d},
duL:function duL(d,e){this.a=d
this.b=e},
duM:function duM(d,e){this.a=d
this.b=e},
duN:function duN(d,e){this.a=d
this.b=e},
duO:function duO(){},
duP:function duP(){},
duQ:function duQ(){},
duR:function duR(){},
duS:function duS(d){this.a=d},
duT:function duT(d){this.a=d},
duU:function duU(d){this.a=d},
dv1:function dv1(d,e,f){this.a=d
this.b=e
this.c=f},
dv_:function dv_(d){this.a=d},
dv0:function dv0(d,e){this.a=d
this.b=e},
dvn:function dvn(d){this.a=d},
dvo:function dvo(d){this.a=d},
dvp:function dvp(d){this.a=d},
dvq:function dvq(d){this.a=d},
dvr:function dvr(d,e){this.a=d
this.b=e},
dvs:function dvs(d){this.a=d},
dvt:function dvt(d,e){this.a=d
this.b=e},
dvv:function dvv(d){this.a=d},
dvl:function dvl(){},
dvu:function dvu(d){this.a=d},
dvm:function dvm(d){this.a=d},
dvy:function dvy(d,e,f){this.a=d
this.b=e
this.c=f},
dvx:function dvx(d,e,f){this.a=d
this.b=e
this.c=f},
dvh:function dvh(d,e){this.a=d
this.b=e},
dvj:function dvj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dvi:function dvi(d,e){this.a=d
this.b=e},
dvg:function dvg(d,e){this.a=d
this.b=e},
dvk:function dvk(d){this.a=d},
dvf:function dvf(d){this.a=d},
dvB:function dvB(d){this.a=d},
dvC:function dvC(d,e){this.a=d
this.b=e},
dv2:function dv2(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dvz:function dvz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dvA:function dvA(d,e){this.a=d
this.b=e},
dNw:function dNw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dSb:function dSb(){},
aNt:function aNt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c6y:function c6y(){},
a4d:function a4d(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dps:function dps(){},
f8t(d){var x,w,v,u,t,s=y.N,r=D.K(s,s),q=y.S,p=D.K(s,q),o=D.K(s,q)
for(s=J.ag(d);s.t();){q=s.gC(s)
x=J.R(q)
w=x.h(q,"lei_id")
if(w==null)w=x.h(q,"lei_slug")
if(w==null)w=x.h(q,"slug")
w=w==null?null:C.b.p(J.a_(w))
if(w==null)w=""
v=w.toLowerCase()
w=x.h(q,"area_id")
x=w==null?x.h(q,"area"):w
u=x==null?null:C.b.p(J.a_(x))
if(u==null)u=""
t=V.aut(q,A.cTc)
if(t==null)t=0
if(v.length===0||u.length===0||t<=0)continue
q=p.h(0,v)
p.n(0,v,(q==null?0:q)+t)
q=o.h(0,v)
if(t>(q==null?0:q)){o.n(0,v,t)
r.n(0,v,u)}}return new D.aX6(r,p)},
f1X(){var x,w=$.epT
if(w!=null)return D.dx(w,y.V)
x=$.e9H
return x==null?$.e9H=new B.dWE().$0():x},
dWE:function dWE(){}},A,Aa,N,Ab,F,K,S,Ac,Ad,Ae,Af,Ag,Ah,Ai,T,Aj,Ak,Al,U,Am,An,Ao,Ap,Aq,M,Ar,As,At,Au,V,G,Av,Aw,Ax,H,Ay,Az,AA,AB,AC,AD
J=c[1]
D=c[0]
C=c[2]
O=c[177]
P=c[273]
I=c[451]
E=c[127]
W=c[269]
X=c[457]
Y=c[495]
Q=c[88]
Z=c[223]
L=c[256]
A_=c[265]
A0=c[897]
A1=c[366]
A2=c[977]
A3=c[247]
A4=c[264]
A5=c[453]
A6=c[472]
A7=c[200]
A8=c[720]
A9=c[449]
R=c[765]
B=a.updateHolder(c[23],B)
A=c[975]
Aa=c[531]
N=c[976]
Ab=c[884]
F=c[211]
K=c[436]
S=c[153]
Ac=c[974]
Ad=c[474]
Ae=c[725]
Af=c[722]
Ag=c[945]
Ah=c[312]
Ai=c[828]
T=c[726]
Aj=c[446]
Ak=c[518]
Al=c[345]
U=c[491]
Am=c[942]
An=c[508]
Ao=c[616]
Ap=c[490]
Aq=c[246]
M=c[282]
Ar=c[237]
As=c[544]
At=c[218]
Au=c[174]
V=c[173]
G=c[222]
Av=c[906]
Aw=c[924]
Ax=c[664]
H=c[418]
Ay=c[596]
Az=c[344]
AA=c[280]
AB=c[270]
AC=c[423]
AD=c[724]
B.aCL.prototype={}
B.aBI.prototype={
A(d){var x,w=D.ae(d,C.Y,y.w).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.d8(new B.bqo(this,x))}}
B.UC.prototype={
J(){return new B.b0n(new D.cq(C.b_,$.aB()))},
gaq(){return this.d}}
B.b0n.prototype={
m(){var x=this.d
x.a4$=$.aB()
x.Y$=0
this.a_()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.erB(C.b.p(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a3(l).i("W<1>")
x=D.I(new D.W(l,new B.cVP(m),w),w.i("L.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dV(new B.cVQ(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.V,D.am(l.f,l.r,n,n,n,28),C.ag,D.a1(D.d(l.d,n,1,C.x,n,n,C.km,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,Ac.V7,n,n,n))
l=D.F(l,C.i,n,C.d,C.e,0,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,A6.Ja,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.bd(n,n,n,n,A.buV,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cVR(o),n,n,n,"Limpar busca",n)
p=D.dB(4281217078)
r=D.d3(n,C.t,!1,n,!0,C.u,n,D.d5(),o.d,n,n,n,n,n,2,D.em(n,new D.cc(4,D.q(16),C.A),n,n,n,n,n,n,!0,new D.cc(4,D.q(16),C.A),n,n,n,n,n,p,!0,n,n,n,n,new D.cc(4,D.q(16),new D.at(o.a.r,1,C.B,-1)),n,n,n,n,n,n,n,n,A8.lO,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bzr,n,n,n,n,n,n,q,n,n,n,n,n,n),C.E,!0,n,n,!0,n,!1,n,C.aT,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cW1(o),n,n,n,!1,n,n,!1,n,!0,n,C.an,n,n,n,n,n,n,n,n,n,n,n,C.bu,!0,C.ah,n,C.b1,n,C.kj,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.p(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.B(K.yr,D.d(t,n,n,n,n,n,Ad.AZ,C.I,n,n),n)}else t=D.jR(!0,n,n,new B.cW3(o,x),t,n,n,n,K.yq,n,n,C.C)
return D.bC(n,C.M,D.cp(!0,D.aR(new D.b6(C.i7,D.w(D.a([new D.B(K.uF,l,n),new D.B(K.uH,s,n),new D.B(K.uG,r,n),D.a1(t,1)],u),C.n,n,C.d,C.e,0,C.j),n),n,n,n),C.W,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
B.bS.prototype={}
B.cA.prototype={}
B.nh.prototype={}
B.cu.prototype={
gc_E(){var x=this,w=x.w,v=w.length===0
if(C.b.k(v?""+x.b:w,"-"))w="Art. "+(v?""+x.b:w)
else{w=x.b
v="Art. "+w
w=w<=9?v+"\xba":v}return w},
gaq(){return this.c},
gdz(){return this.d}}
B.oQ.prototype={}
B.lZ.prototype={
a7A(d){var x=this
return new B.lZ(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
azQ(){var x=this
return D.a6(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aO(C.m.n5(x.r.M()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
asR(){var x=D.ca(this.azQ(),y.N,y.z),w=this.y
x.n(0,"criado_em",(w==null?new D.aL(Date.now(),0,!1):w).d5().cc())
return x},
asS(){var x=D.ca(this.azQ(),y.N,y.z),w=this.y
x.n(0,"ultimo_acesso_em",(w==null?new D.aL(Date.now(),0,!1):w).d5().cc())
return x},
gaq(){return this.f},
gdz(){return this.w}}
B.bD1.prototype={
yT(d){return this.bER(d)},
bER(d){var x=0,w=D.m(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yT=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(Q.av8(d),$async$yT)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.R.bw(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.R
q=D.I(new D.ea(J.bI(r,B.f7k(),y.X),q),q.i("L.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
q=D.a([],y.s)
v=q
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$yT,w)},
CE(d,e,f){return this.bwJ(d,e,f)},
bwJ(d,e,f){var x=0,w=D.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$CE=D.i(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.J)(e),++q){s=e[q]
p=f?s.asR():s.asS()
J.be(t,p)}x=6
return D.b(Q.Vr(d,C.R.bo(t,null)),$async$CE)
case 6:v=1
x=5
break
case 3:v=2
n=u.pop()
x=5
break
case 2:x=1
break
case 5:return D.k(null,w)
case 1:return D.j(u.at(-1),w)}})
return D.l($async$CE,w)},
gag8(){var x,w
try{x=$.b4().b
x===$&&D.e()
return x}catch(w){return null}},
hi(){var x=0,w=D.m(y.L),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$hi=D.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(AA.nd("pilulas_favoritos_excluidos_v1",null,null),$async$hi)
case 3:b2=b9.rW(c1)
b9=J
x=4
return D.b(s.yT("pilulas_favoritos_v1"),$async$hi)
case 4:b3=b9.bK(c1,new B.bD5(b2))
b4=D.I(b3,b3.$ti.i("L.E"))
b5=b4
x=5
return D.b(s.yT("pilulas_recentes_v1"),$async$hi)
case 5:b6=c1
b7=s.gag8()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaP().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a3x(b5,b6)
x=1
break}u=7
b3=b2,b3=D.ce(b3,b3.r,D.M(b3).c),a6=b3.$ti.c
case 10:if(!b3.t()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a1("pilulas_favoritos").hw(0).ab("user_id",r.a).ab("pilula_id",q),$async$hi)
case 12:x=10
break
case 11:x=J.aq(b5)!==0?13:14
break
case 13:b3=b7.a1("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.J)(a6),++b0){o=a6[b0]
n=D.K(a8,a9)
J.bp(n,"user_id",r.a)
J.ef(n,o.asR())
J.be(p,n)}x=15
return D.b(b3.G7(p,!0,"user_id,pilula_id"),$async$hi)
case 15:case 14:x=J.c5(b6)?16:17
break
case 16:p=b7.a1("pilulas_recentes")
m=D.a([],y.t)
for(n=J.ag(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.K(b3,a6)
J.bp(k,"user_id",r.a)
J.ef(k,l.asS())
J.be(m,k)}x=18
return D.b(p.G7(m,!0,"user_id,pilula_id"),$async$hi)
case 18:case 17:x=19
return D.b(b7.a1("pilulas_favoritos").iX(0).ab("user_id",r.a).bi(0,"created_at",!1).co(200),$async$hi)
case 19:j=c1
x=20
return D.b(b7.a1("pilulas_recentes").iX(0).ab("user_id",r.a).bi(0,"ultimo_acesso_em",!1).co(30),$async$hi)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.ag(j);n.t();){g=n.gC(n)
f=B.e7p(s.bFo(g))
e=null
if(f!=null){e=f
if(!J.lk(b2,e.a))J.be(h,e)}}d=s.aGQ(b5,h)
a0=D.a([],p)
for(p=J.ag(i);p.t();){a1=p.gC(p)
a2=B.e7p(a1)
a3=null
if(a2!=null){a3=a2
J.be(a0,a3)}}p=s.aGQ(b6,a0)
a4=D.bX(p,0,D.cv(30,"count",y.S),D.a3(p).c).bA(0)
x=21
return D.b(s.CE("pilulas_favoritos_v1",d,!0),$async$hi)
case 21:x=22
return D.b(s.CE("pilulas_recentes_v1",a4,!1),$async$hi)
case 22:v=new D.a3x(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a3x(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$hi,w)},
bFo(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.bN
x=y.N
w=y.z
v=J.d2(d)
w=D.ca(v.mL(d,x,w),x,w)
x=v.h(d,"created_at")
w.n(0,u,x==null?v.h(d,u):x)
return w},
aGQ(d,e){var x,w,v,u,t,s,r,q,p,o=y.C,n=D.K(y.N,o)
o=D.I(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.J)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.dv(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.dv(0,1,1,0,0,0)
p=r.a
if(p<=q.gdX())s=p===q.gdX()&&r.b>q.giR()}if(s)n.n(0,u,v)}o=n.$ti.i("bs<2>")
o=D.I(new D.bs(n,o),o.i("L.E"))
C.c.bg(o,new B.bD2())
return o},
zI(d){return this.c_7(d)},
c_7(d){var x=0,w=D.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zI=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yT("pilulas_favoritos_v1"),$async$zI)
case 3:k=f
j=J.d2(k)
i=j.aN(k,new B.bD3(d))
h=new D.aL(Date.now(),0,!1)
if(i){j=j.ep(k,new B.bD4(d))
o=D.I(j,j.$ti.i("L.E"))}else{j=D.a([d.a7A(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.CE("pilulas_favoritos_v1",o,!0),$async$zI)
case 4:j=d.a
x=5
return D.b(AB.NC("pilulas_favoritos_excluidos_v1",j,i),$async$zI)
case 5:r=s.gag8()
n=r
if(n==null)m=null
else{n=n.gaP().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a1("pilulas_favoritos").hw(0).ab("user_id",q.a).ab("pilula_id",j),$async$zI)
case 15:x=13
break
case 14:j=r.a1("pilulas_favoritos")
p=D.K(y.N,y.z)
J.bp(p,"user_id",q.a)
J.ef(p,d.a7A(h).asR())
J.bp(p,"created_at",h.d5().cc())
x=16
return D.b(j.G7(p,!0,"user_id,pilula_id"),$async$zI)
case 16:case 13:u=2
x=11
break
case 9:u=8
g=t.pop()
x=11
break
case 8:x=2
break
case 11:case 7:v=!i
x=1
break
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$zI,w)},
FM(d){return this.cfE(d)},
cfE(d){var x=0,w=D.m(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FM=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aL(Date.now(),0,!1)
k=D.a([d.a7A(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yT("pilulas_recentes_v1"),$async$FM)
case 3:i.v(h,g.bK(f,new B.bD6(d)))
o=D.bX(k,0,D.cv(30,"count",y.S),y.C).bA(0)
x=4
return D.b(s.CE("pilulas_recentes_v1",o,!1),$async$FM)
case 4:r=s.gag8()
k=r
if(k==null)n=null
else{k=k.gaP().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a1("pilulas_recentes")
p=D.K(y.N,y.z)
J.bp(p,"user_id",q.a)
J.ef(p,d.a7A(l).asS())
x=11
return D.b(k.hD(p,"user_id,pilula_id"),$async$FM)
case 11:u=2
x=10
break
case 8:u=7
j=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:v=o
x=1
break
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$FM,w)}}
B.ue.prototype={
gec(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.LS.prototype={
J(){var x=null,w=D.iA(0,!0,x,x)
return new B.aqb(w,new D.cq(C.b_,$.aB()),D.jF(!0,x,!0,!0,x,x,!1),D.jF(!0,x,!0,!0,x,x,!1),A.FQ,A.ad7,A.ad7)}}
B.aqb.prototype={
ga3W(){var x=this.w
if(x===$){this.a.toString
x=this.w=new B.bD1()}return x},
gqO(){var x=this.ch
return x==null?this.ch=D.K(y.N,y.T):x},
gaOt(){var x,w,v,u,t=this.y,s=t==null?null:B.vL(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.z,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a2(){var x,w=this
w.a7()
w.a.toString
x=$.cR()
x.ai(0,w.gay4())
w.cy=!0
w.a04()
w.a07()
w.Sm()
B.b6z().b8(new B.dvN(w),y.H)
w.a.toString},
m(){var x,w=this
w.aLD(!0)
x=w.cy
if(x===!0){w.a.toString
x=$.cR()
x.T(0,w.gay4())}w.d.m()
x=w.e
x.a4$=$.aB()
x.Y$=0
w.f.m()
w.r.m()
w.a_()},
CM(d){var x,w
if(O.dXR(d,"",""))return null
for(x=0;x<138;++x){w=A.Q0[x]
if(w.a===d)return w}return null},
a04(){var x=0,w=D.m(y.H),v,u=this,t
var $async$a04=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga3W().hi(),$async$a04)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dvd(u,t))
case 1:return D.k(v,w)}})
return D.l($async$a04,w)},
a07(){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p
var $async$a07=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.rs("pilulas"),$async$a07)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.dve(u,p))
for(t=J.ag(u.ax),s=J.R(p);t.t();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.jw("pilulas",r,!1,null,!0,null)}case 1:return D.k(v,w)}})
return D.l($async$a07,w)},
bgS(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
m.a.toString
x=$.cR()
w=x.gfg()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=m.CM(u[0])
s=t==null
r=s?l:B.vL(t.a)
if(s||r==null)return
if(B.avg(t.a,u[1])==null)return
m.a.toString
s=x.at
q=s==null?l:C.m.ag(s.a,1000)
if(q==null)q=0
if(q<=0)return
p=C.m.K(C.k.a6(C.m.ag(x.as.a,1000)/q*100),0,100)
o=J.v(m.gqO(),v)
x=o==null
v=x?l:o.b
n=v===!0||p>=95
if((x?l:o.a)===p){v=(x?l:o.b)!==n
x=v}else x=!0
if(x)if(m.c!=null)m.l(new B.dv8(m,w,p,n,o))
m.bQW()},
aLD(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cR()
w=x.gfg()
if(w==null)return
v=q.gqO()
u=w.a
t=J.v(v,u)
if(t==null)return
s=q.cx
v=q.CW
r=!1
if(!d)if(v===u)if(s!=null){q.a.toString
if(x.r)if(Math.abs(t.a-s)<5)x=!(t.b&&s<95)
else x=r
else x=r}else x=r
else x=r
else x=r
if(x)return
q.CW=u
x=t.a
q.cx=x
G.jw("pilulas",u,!1,t.b,null,x)},
bQW(){return this.aLD(!1)},
ah5(d){return J.jh(this.ax,new B.dvw(d))},
Jd(d){return this.bg0(d)},
bg0(d){var x=0,w=D.m(y.H),v=this,u,t,s,r
var $async$Jd=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:r=v.ga3W()
x=2
return D.b(r.zI(d),$async$Jd)
case 2:x=3
return D.b(r.yT("pilulas_favoritos_v1"),$async$Jd)
case 3:u=f
t=J.jh(u,new B.dv5(d))
r=d.a
s=J.v(v.gqO(),r)
if(v.c!=null)v.l(new B.dv6(v,u,d,s,t))
G.jw("pilulas",r,!1,null,t,null)
return D.k(null,w)}})
return D.l($async$Jd,w)},
amc(d,e,f){var x=d.a,w=e.w,v=w.length===0,u=v?""+e.b:w
if(v)w=""+e.b
return new B.lZ(x+":"+u,x,d.b,w,e.gc_E(),e.c,f,e.d,e.e,null)},
bsm(d){return this.ah5(d.a)},
a_4(d){return this.bgd(d)},
bgd(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p
var $async$a_4=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:p=d.a.split(":")
if(p.length!==2){x=1
break}t=u.CM(p[0])
s=t==null
r=s?null:B.vL(t.a)
if(s||r==null){x=1
break}q=B.avg(t.a,p[1])
if(q==null){x=1
break}x=3
return D.b(u.Jd(u.amc(t,q,t.f)),$async$a_4)
case 3:case 1:return D.k(v,w)}})
return D.l($async$a_4,w)},
zy(d,e,f){return this.bVL(d,e,f)},
bVL(a0,a1,a2){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zy=D.i(function(a3,a4){if(a3===1)return D.j(a4,w)
for(;;)switch(x){case 0:f=a0.a
e=f+":"
d=a2.w
G.jw("pilulas",e+(d.length===0?""+a2.b:d),!0,null,null,null)
t=B.e1v(f)
s=C.c.kv(t,new B.dvI(a2))
d=a0.f
u.ga3W().FM(u.amc(a0,a2,d)).b8(new B.dvJ(u),y.H)
u.a.toString
r=$.cR()
q=D.a([],y.I)
for(p=t.length,o=a0.b+" \xb7 P\xedlulas",n=0;n<t.length;t.length===p||(0,D.J)(t),++n){m=t[n]
l=m.w
k=l.length===0
j=k?""+m.b:l
i=k?""+m.b:l
if(D.dm(i,"-",0))i="Art. "+(k?""+m.b:l)
else{i=m.b
h="Art. "+i
i=i<=9?h+"\xba":h}h=C.GQ.h(0,f)
if(h==null)h=H.eL
g=k?""+m.b:l
if(D.dm(g,"-",0))l="Art. "+(k?""+m.b:l)
else{l=m.b
k="Art. "+l
l=l<=9?k+"\xba":k}q.push(new P.jm(e+j,i+" \xb7 "+m.c,o,m.e,d,h,l,m.f,m.r,null,null,null,C.eu,C.ew,null,null,null,null,!1,null,null,!1,!0))}r.aZl(q,s<0?0:s)
f=u.c
if(f==null){x=1
break}u.a.toString
e=$.cR()
x=3
return D.b(D.xy(f,u.gaf_(),u.gah6(),e),$async$zy)
case 3:case 1:return D.k(v,w)}})
return D.l($async$zy,w)},
a3K(){var x=0,w=D.m(y.H),v,u=this,t,s,r
var $async$a3K=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:t=u.CM("cp")
s=B.vL("cp")
r=B.ecw("penal","5")
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.zy(t,s,r),$async$a3K)
case 3:case 1:return D.k(v,w)}})
return D.l($async$a3K,w)},
y_(d){return this.bec(d)},
bec(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$y_=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:m=u.CM(d.b)
if(m==null){x=1
break}t=m.a
s=B.vL(t)
r=s!=null
q=r?B.avg(t,d.d):null
x=r&&q!=null?3:4
break
case 3:x=5
return D.b(u.vS(m),$async$y_)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.zy(m,s,q),$async$y_)
case 8:case 7:x=1
break
case 4:r=d.x
x=r!=null&&r.length!==0?9:10
break
case 9:p=d.a
G.jw("pilulas",p,!0,null,null,null)
u.ga3W().FM(d).b8(new B.dv4(u),y.H)
u.a.toString
o=$.cR()
n=d.e
t=C.GQ.h(0,t)
if(t==null)t=H.eL
o.kG(D.a([P.oX(null,null,null,d.r,I.f8,null,null,!1,null,null,t,p,!1,!0,null,null,n,d.c+" \xb7 P\xedlulas",C.ew,n+" \xb7 "+d.f,C.eu,null,r)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.xy(t,u.gaf_(),u.gah6(),o),$async$y_)
case 11:x=1
break
case 10:x=12
return D.b(u.vS(m),$async$y_)
case 12:case 1:return D.k(v,w)}})
return D.l($async$y_,w)},
aJT(d){var x,w,v,u,t,s,r,q,p,o=d.a
if(B.vL(o)==null)return A.FQ
x=D.a([],y.W)
for(o=B.e1v(o),w=o.length,v=0;v<o.length;o.length===w||(0,D.J)(o),++v){u=o[v]
t=u.w
s=t.length===0
r=s?""+u.b:t
q=u.b
p=s?""+q:t
if(D.dm(p,"-",0))t="-"+C.c.gam((s?""+q:t).split("-"))
else t=""
x.push(new B.ue(r,q,t,"",""))}return x},
Sm(){var x=0,w=D.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$Sm=D.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if($.e9m){x=1
break}$.e9m=!0
u=3
x=6
return D.b(D.fO(C.mg,null,y.H),$async$Sm)
case 6:o=$.VG(),o=new D.ii(o,o.r,o.e)
case 7:if(!o.t()){x=8
break}q=o.d
if($.dvb.W(0,q)){x=7
break}x=9
return D.b(r.OZ(q),$async$Sm)
case 9:p=e
if(J.c5(p))$.dvb.n(0,q,p)
x=7
break
case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
$.e9m=!1
x=s.pop()
break
case 5:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$Sm,w)},
vS(d){return this.bdU(d)},
bdU(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o
var $async$vS=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:u.f.ha()
u.r.ha()
t=d.a
x=B.vL(t)==null?3:4
break
case 3:x=5
return D.b(B.b69(),$async$vS)
case 5:if(u.c==null){x=1
break}case 4:s=B.vL(t)
r=s!=null
if(r&&!$.b5a.W(0,s.a))B.et6(s.a).b8(new B.duX(u,d),y.H)
q=$.dvb.h(0,t)
p=q==null
u.l(new B.duY(u,d,s,p?u.aJT(d):q))
if(!r||!p){x=1
break}x=6
return D.b(u.OZ(t),$async$vS)
case 6:o=f
if(J.c5(o))$.dvb.n(0,t,o)
if(u.c!=null){r=u.y
t=(r==null?null:r.a)!==t}else t=!0
if(t){x=1
break}u.l(new B.duZ(u,o))
case 1:return D.k(v,w)}})
return D.l($async$vS,w)},
OZ(d){return this.bm7(d)},
bm7(d){var x=0,w=D.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$OZ=D.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(W.Df("",d,""),$async$OZ)
case 7:s=a1
r=D.K(y.N,y.Z)
q=""
for(i=J.ag(s);i.t();){p=i.gC(i)
h=J.v(p,"numero")
o=C.b.p(D.n(h==null?"":h))
h=J.v(p,"texto")
n=C.b.p(D.n(h==null?"":h))
if(J.aq(o)===0||J.aq(n)===0)continue
h=J.v(p,"capitulo")
m=C.b.p(D.n(h==null?"":h))
if(J.aq(m)!==0)q=m
l=D.V("^(\\d+)(.*)$",!0,!1,!1,!1).bs(o)
if(l==null){q=C.c.a5(J.NL(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eP(h,null,null)
g=l.b[2]
g.toString
k=new B.ue(o,h,C.b.p(g),n,q)
j=J.v(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bp(r,o,k)}i=r
h=D.M(i).i("bs<2>")
i=D.I(new D.bs(i,h),h.i("L.E"))
C.c.bg(i,new B.dvc())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.FQ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$OZ,w)},
bMk(){var x,w=this
w.f.ha()
w.r.ha()
if(w.y!=null)w.l(new B.dvK(w))
else{x=w.c
x.toString
D.af(x,!1).dd()}},
axT(d){this.l(new B.dv7(this,d))},
gbhV(){var x,w=this,v=w.y,u=v==null?null:B.vL(v.a),t=w.gaOt()
if(u==null||t==null)return A.FQ
x=B.ave(w.x)
if(x.length!==0){v=J.bK(w.as,new B.dv9(w,u,x))
v=D.I(v,v.$ti.i("L.E"))
return v}v=J.bK(w.as,new B.dva(t))
v=D.I(v,v.$ti.i("L.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ae(d,C.Y,y.w).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
r.a.toString
w=$.cR()
v=r.d
u=r.bKJ(d,x)
t=r.y==null?r.bpg(d,x):r.bpf(d,x)
s=y.p
t=M.oe(q,v,q,q,D.a([new M.dh(u,q),new M.dh(D.aR(new D.b6(R.KM,new D.B(new D.P(x,0,x,0),t,q),q),q,q,q),q),A.dVU],s))
u=Ar.HW("pilulas",I.CM,320,new B.dvL(r),r.ga41(),"Digite lei, sigla, artigo ou tema\u2026",v)
v=At.a79(A.fle,I.CM,96,v)
r.a.toString
return Z.bAa(D.bC(q,C.M,new D.aK(C.Q,q,C.X,C.u,D.a([t,u,v,D.b9(10,D.cp(!0,D.e73(q,r.gaf_(),r.gah6(),!0,w),C.W,!1),q,q,0,0,q,q)],s),q),q,q,q),w)},
bKJ(d,e){var x,w,v,u,t,s,r=this,q=null,p="Digite o n\xfamero do artigo\u2026",o=r.y,n=o==null,m=n?q:B.vL(o.a),l=n?q:o.f
if(l==null)l=C.np
x=!n
if(x&&o.a==="cf88"&&m!=null){n=y.p
return D.aR(new D.b6(R.KM,new D.B(new D.P(e,D.ae(d,C.by,y.w).w.r.b+12,e,0),D.w(D.a([D.F(D.a([new D.dV(r.ga41(),"Voltar",q),C.V,D.a1(D.w(D.a([D.d(o.b,q,1,C.x,q,q,N.awl,q,q,q),D.d("P\xedlulas em \xe1udio \xb7 um artigo por vez",q,q,q,q,q,D.ad(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,C.q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],n),C.n,q,C.d,C.e,0,C.j),1)],n),C.i,q,C.d,C.e,0,q),C.a7,L.um(q,q,r.e,l,p,r.r,r.gaxS(),q)],n),C.as,q,C.d,C.e,0,C.j),q),q),q,q,q)}w=n?q:o.b
if(w==null)w="P\xedlulas"
v=x?o.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
u=n?"assets/images/pilulas-painel.webp":"assets/capas-leis-mini/lei-cover-"+Au.etd(o.a)+".webp"
n=n?C.lk:l
t=x&&m!=null?p:"Digite lei, sigla, artigo ou tema\u2026"
s=x&&m!=null?"Artigos de "+o.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
x=x?A5.ad9:A3.a5_(new B.dvD(r),new B.dvE(r),new B.dvF(r),new B.dvG(r))
return A4.JR(x,r.e,r.f,t,s,"pilulas",l,n,v,u,r.gaxS(),r.ga41(),!1,w,"em \xe1udio")},
bMh(d){var x,w,v,u,t=null,s=d.split(":")
if(s.length!==2)return t
x=this.CM(s[0])
w=x==null
v=w?t:B.vL(x.a)
if(w||v==null)return t
u=B.avg(x.a,s[1])
if(u==null)return t
return new D.aJ(x,v,u)},
ni(d){return this.bcU(d)},
bcU(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ni=D.i(function(a0,a1){if(a0===1)return D.j(a1,w)
for(;;)switch(x){case 0:case 3:switch(d){case"alta":x=5
break
case"favoritos":x=6
break
case"recentes":x=7
break
case"desempenho":x=8
break
default:x=4
break}break
case 5:x=9
return D.b(A7.Rv("pilulas"),$async$ni)
case 9:t=a1
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.ag(t);q.t();){p=q.gC(q)
o=J.R(p)
n=u.bMh(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.w
j=k.length===0
i=j?""+l.b:k
if(D.dm(i,"-",0))k="Art. "+(j?""+l.b:k)
else{k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j}r.push(new F.eI(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.dX,n.b.d,new B.duL(m,u)))}}x=10
return D.b(B.dNr(s,"pilulas-em-alta",C.np,"As p\xedlulas mais ouvidas por todos os alunos.",C.dX,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$ni)
case 10:x=4
break
case 6:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.ag(u.ax);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eI(o+" \xb7 "+m,l,C.dt,p.r,new B.duM(u,p)))}x=11
return D.b(B.dNr(s,"pilulas-favoritos",C.np,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.cj,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$ni)
case 11:x=4
break
case 7:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.ag(u.ay);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eI(o+" \xb7 "+m,l,H.eL,p.r,new B.duN(u,p)))}x=12
return D.b(B.dNr(s,"pilulas-recentes",C.np,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.e6,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$ni)
case 12:x=4
break
case 8:h=C.c.bZ(A.Gj,0,new B.duO())
s=J.bK(J.hJ(u.gqO()),new B.duP())
g=s.gD(s)
s=J.bK(J.hJ(u.gqO()),new B.duQ())
f=s.gD(s)
e=J.k0(J.hJ(u.gqO()),0,new B.duR())
s=u.c
s.toString
r=""+$.edb
q=g===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
p=f===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
o=J.aq(u.ax)
m=J.bE(u.ax)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
l=J.aq(u.ay)
k=J.bE(u.ay)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dNr(s,"pilulas-desempenho",C.np,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.f6,D.a([new F.eI(""+g+" de "+r+" p\xedlulas conclu\xeddas",q,AC.hU,null,null),new F.eI(""+f+" em andamento",p,H.eL,null,new B.duS(u)),new F.eI(D.n(e)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dv,null,null),new F.eI(r+" p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.eL,null,null),new F.eI(""+h+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aV,null,null),new F.eI(""+o+" favoritos",m,C.cj,null,new B.duT(u)),new F.eI(""+l+" recentes",k,C.e6,null,new B.duU(u))],y.Y),"","Desempenho"),$async$ni)
case 13:x=4
break
case 4:case 1:return D.k(v,w)}})
return D.l($async$ni,w)},
awU(d,e){var x=this.c
x.toString
D.af(x,!1).al(D.bm(new B.dv1(this,d,e),null,y.z))},
aku(d){var x=null,w=D.a([D.u(x,x,C.h,x,x,new D.r(C.o,x,x,D.q(999),x,x,C.l),x,20,x,x,x,x,x,4),C.N,new D.bR(1,C.ap,D.d(d.toUpperCase(),x,x,x,x,x,A.e3X,x,x,x),x)],y.p)
return D.F(w,C.i,x,C.d,C.e,0,x)},
bpg(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
if(C.b.p(e.x).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a5d(A.Gj[w].a)
C.c.v(x,new D.W(v,new B.dvn(e),D.a3(v).i("W<1>")))}v=D.K(y.N,y.G)
for(w=0;w<13;++w){u=A.abe[w]
v.n(0,u.a,u)}for(t=$.VG(),t=new D.ii(t,t.r,t.e);t.t();){s=B.vL(t.d)
if(s!=null)v.n(0,s.a,s)}t=D.a([],y.n)
for(v=new D.fe(v,v.r,v.e);v.t();){r=v.d
for(q=B.b7i(r.a),p=q.length,o=r.c,n=r.b,w=0;w<q.length;q.length===p||(0,D.J)(q),++w){m=q[w]
l=m.w
k=l.length===0
j=k?""+m.b:l
if(D.dm(j,"-",0))j="Art. "+(k?""+m.b:l)
else{j=m.b
i="Art. "+j
j=j<=9?i+"\xba":i}if(k)l=""+m.b
l=B.ave(j+" "+l+" "+m.c+" "+o+" "+n)
j=B.ave(e.x)
if(D.dm(l,j,0)){l=m.x
k=l.length!==0
if(k)j=l
else{j=$.VG()
i=D.M(j).i("bw<1,2>")
i=D.eZ(new D.W(new D.bw(j,i),new B.dvo(r),i.i("W<L.E>")))
j=i==null?d:i.a
if(j==null)j=""}if(e.CM(j)!=null){if(!k){l=$.VG()
k=D.M(l).i("bw<1,2>")
k=D.eZ(new D.W(new D.bw(l,k),new B.dvp(r),k.i("W<L.E>")))
l=k==null?d:k.a
if(l==null)l=""}l=e.CM(l)
l.toString
t.push(new D.aJ(l,r,m))}}}}if(x.length===0&&t.length===0){x=D.q(24)
return D.u(d,D.w(D.a([D.am(C.cW,C.f.j(0.4),d,d,d,36),C.z,A.est,C.aa,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",d,d,d,d,d,D.ad(d,d,C.f.j(0.55),d,d,d,d,d,d,d,d,14,d,d,d,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),C.J,D.fv(A.emC,d,new B.dvq(e),D.hf(d,d,d,d,d,d,d,d,d,C.f,d,Y.q_,d,d,new D.bi(D.q(999),C.A),d,d,d,d,d))],y.p),C.i,d,C.d,C.e,0,C.j),C.h,d,d,new D.r(C.y,d,d,x,d,d,C.l),d,d,d,d,As.jx,d,d,d)}v=y.p
r=D.a([],v)
if(t.length!==0){q=D.a([e.aku("P\xedlulas prontas, toque para ouvir"),C.z],v)
for(p=t.length,o=y.O,w=0;w<t.length;t.length===p||(0,D.J)(t),++w){n={}
l=t[w]
n.a=n.b=n.c=null
h=n.c=l.a
n.b=l.b
m=n.a=l.c
l=m.w
k=l.length===0
j=k?""+m.b:l
i=k?""+m.b:l
if(D.dm(i,"-",0))l="Art. "+(k?""+m.b:l)
else{l=m.b
k="Art. "+l
l=l<=9?k+"\xba":k}C.c.v(q,D.a([new L.nz(l+" \xb7 "+m.c,h.b+" \xb7 "+m.d,h.f,!0,!1,d,new B.dvr(n,e),d,d,d,d,d,new D.z("pilulas-busca-"+h.a+"-"+j,o),d,64,d),C.Z],v))}q.push(C.a7)
C.c.v(r,q)}if(x.length!==0)C.c.v(r,D.a([e.aku("Leis"),C.z,e.bwG(a0,x)],v))
return D.w(r,C.as,d,C.d,C.e,0,C.j)}x=D.a([],y.J)
for(w=0;w<9;++w){g=A.cnp[w]
v=B.a5d("codigos")
C.c.v(x,new D.W(v,new B.dvs(g),D.a3(v).i("W<1>")))}v=e.aku("C\xf3digos principais")
t=D.a([],y.b)
for(r=x.length,w=0;w<x.length;x.length===r||(0,D.J)(x),++w){h=x[w]
q=h.a
p=A.d6k.h(0,q)
if(p==null)p=h.b
t.push(new B.aCL(h.c,p,h.f,new B.dvt(e,h),q==="cp"))}x=D.a([],y.B)
for(w=0;w<10;++w){f=A.abK[w]
r=A.Rz.h(0,f.a)
r.toString
if(B.a5d(r).length!==0)x.push(f)}r=D.K(y.N,y.S)
for(w=0;w<10;++w){q=A.abK[w].a
p=A.Rz.h(0,q)
p.toString
r.n(0,q,B.a5d(p).length)}return D.w(D.a([v,C.J,new B.aBI(t,d),C.ki,new D.IO(new B.dvu(e),new B.dvv(e),C.np,r,x,d)],y.p),C.as,d,C.d,C.e,0,C.j)},
bo9(d,e,f,g){var x=D.ae(d,C.Y,y.w).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aF1(d,e,f){var x=e.length
return D.oi(null,C.E,new D.kW(this.bo9(d,1,2,2),10,10,1,78),new B.dvy(this,e,f),x,null,null,C.d6,!0)},
bwG(d,e){return this.aF1(d,e,null)},
bpf(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={},a5=a2.y,a6=a5.a,a7=B.vL(a6),a8=a2.gaOt()
if(a7==null||a8==null){a6=D.q(28)
x=y.p
return D.u(a3,D.w(D.a([A.byd,C.J,A.en8,C.L,new D.b6(C.oD,D.d("Ainda n\xe3o h\xe1 p\xedlula pronta de "+a5.b+" ("+a5.d+") no cat\xe1logo. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",a3,a3,a3,a3,a3,D.ad(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,1.55,!0,a3,a3,a3,a3,a3,a3,a3,a3),C.I,a3,a3),a3),C.bp,D.cE(C.n1,D.a([Ah.dd(A.bzY,a3,A.eh8,a2.gbKp(),D.c_(C.m3,a3,a3,a3,a3,C.f,a3,C.hX,a3,a3,new D.bi(D.q(999),C.A),a3,a3,C.c9)),D.fv(A.esi,a3,a2.ga41(),D.hf(a3,a3,a3,a3,a3,a3,a3,a3,a3,C.f,a3,C.hX,a3,a3,new D.bi(D.q(999),C.A),a3,a3,a3,C.c9,a3))],x),C.aX,a3,12,12)],x),C.i,a3,C.d,C.e,0,C.j),C.h,a3,a3,new D.r(C.uq,a3,a3,a6,a3,a3,C.l),a3,a3,a3,a3,X.ys,a3,a3,a3)}w=a2.gbhV()
v=D.bX(w,0,D.cv(a2.Q,"count",y.S),D.a3(w).c).bA(0)
x=C.b.p(a2.x).length===0
u=B.e1v(a6)
t=new D.W(u,new B.dvh(a2,a5),D.a3(u).i("W<1>")).gD(0)
a4.a=a4.b=0
for(s=u.length,r=a6+":",q=y.N,p=y.T,o=0,n=0,m=0;o<u.length;u.length===s||(0,D.J)(u),++o,m=i){l=u[o]
k=B.f_h(l.d)
n=a2.ch
if(n==null)n=a2.ch=D.K(q,p)
m=l.w
n=J.v(n,r+(m.length===0?""+l.b:m))
n=n==null?a3:n.a
j=C.m.K(n==null?0:n,0,100)
n=a4.b+=k
i=a4.a+k*j/100
a4.a=i}s=a6==="cf88"
r=s?16:20
q=y.O
n=a2.aHZ(a5,a7,u,t,C.k.a6(m),n)
p=a4.b
p=p===0?0:C.k.a6(a4.a/p*100)
m=a5.f
h=D.a([],y.v)
for(g=a7.e,f=g.length,e=a8.a,o=0;o<f;++o){d=g[o]
a0=d.a===e&&x
h.push(new S.Yn(d.b,d.d,a0,new B.dvi(a2,d),a3))}g=y.p
s=D.a([new D.aa(a3,r,a3,a3),new B.aNt(a5,n,p,new D.z("pilulas-metas-lei-"+a6,q),new B.dvj(a4,a2,a5,a7,u,t),new D.z("pilulas-progresso-lei-"+a6,q)),C.aR,new A_.oy("T\xedtulos",a3,C.k7,m,a3),C.z,new S.agJ(h,m,b0,b0,s,a3),C.aR,D.d(!x?"Artigos encontrados":a8.b+" \xb7 "+a8.c,a3,a3,a3,a3,a3,U.dM,a3,a3,a3),C.z],g)
if(a2.at)s.push(A.b9R)
else if(v.length===0){a6=D.q(16)
s.push(D.u(a3,D.d("Nenhum artigo com esse n\xfamero em "+a5.b+". Confira o n\xfamero e tente de novo.",a3,a3,a3,a3,a3,D.ad(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),C.h,a3,a3,new D.r(C.y,a3,a3,a6,a3,a3,C.l),a3,a3,a3,a3,C.an,a3,a3,a3))}else for(a1=0;a1<v.length;++a1)C.c.v(s,D.a([a2.bFk(a5,a7,v[a1]),C.L],g))
if(a2.Q<w.length)s.push(D.fv(A.ejf,a3,new B.dvk(a2),D.hf(a3,a3,C.f.j(0.05),a3,a3,a3,a3,a3,a3,C.f,a3,C.j2,a3,a3,new D.bi(D.q(16),C.A),a3,a3,a3,C.c9,a3)))
return D.w(s,C.as,a3,C.d,C.e,0,C.j)},
aHZ(a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="Ritmo para zerar",a5=a9.length,a6=a5-b0
for(x=a8.e,w=x.length,v=D.a3(a9).i("W<1>"),u=v.i("L.E"),t=0,s=0,r=0,q=0;q<w;++q){p=D.I(new D.W(a9,new B.dvB(x[q]),v),u)
if(p.length===0)continue
o=new D.W(p,new B.dvC(this,a7),D.a3(p).i("W<1>")).gD(0)
n=p.length
if(o===n)++r
if(s===0||o/n>t/s){s=n
t=o}}m=D.a([],y.K)
x=y.S
v=D.ar(x)
for(u=[1,3,5,10,15,25,50,75,100],l=u.length,q=0;q<l;++q){k=u[q]
if(k<a5)v.E(0,k)}if(a5>0)v.E(0,a5)
j=D.I(v,v.$ti.c)
C.c.el(j)
for(v=j.length,u=""+a5,l="Voc\xea concluiu "+b0+" de "+u+" p\xedlulas desta lei.",i="Escutar todas as "+u+" p\xedlulas",q=0;q<j.length;j.length===v||(0,D.J)(j),++q){k=j[q]
if(k===a5)h=i
else{h=k===1?"p\xedlula":"p\xedlulas"
h="Escutar "+k+" "+h}m.push(new D.e9(["P\xedlulas escutadas",h,l,C.m.K(b0,0,k),k]))}g=C.k.eu(b2/60)
v=D.ar(x)
for(l=[5,10,15,20,30,45,60,90,120,180,240,360],i=l.length,q=0;q<i;++q){k=l[q]
if(k<g)v.E(0,k)}if(g>0)v.E(0,g)
f=D.I(v,v.$ti.c)
C.c.el(f)
for(v=f.length,q=0;q<f.length;f.length===v||(0,D.J)(f),++q){k=f[q]
l=k===g
e=l?b2:k*60
l=l?"Escutar o tempo todo da lei, "+B.b5P(b2):"Escutar "+k+" minutos"
m.push(new D.e9(["Minutos escutados",l,B.b5P(b1)+" de "+B.b5P(b2)+" j\xe1 escutados.",C.m.K(b1,0,e),e]))}x=D.ar(x)
if(w>0)x.E(0,1)
if(w>2)x.E(0,C.k.eu(w/2))
if(w>1)x.E(0,w)
d=D.I(x,x.$ti.c)
C.c.el(d)
for(x=d.length,v="Termine todas as p\xedlulas de um mesmo t\xedtulo. No t\xedtulo mais perto voc\xea fez "+t+" de "+s+".",l=r>0,i=""+w,h="Fechar todos os "+i+" t\xedtulos",i="Voc\xea j\xe1 fechou "+r+" de "+i+" t\xedtulos.",q=0;q<d.length;d.length===x||(0,D.J)(d),++q){k=d[q]
if(k===w&&k>1)a0=h
else{a0=k===1?"t\xedtulo":"t\xedtulos"
a0="Fechar "+k+" "+a0}a1=l?i:v
m.push(new D.e9(["T\xedtulos fechados",a0,a1,C.m.K(r,0,k),k]))}for(x=[30,14,7,3],w=x.length,v="Faltam "+a6+" p\xedlulas. Ouvindo ",l=a6===0,q=0;q<w;++q){a2=x[q]
a3=l?0:C.k.eu(a6/a2)
i=""+a2
h=l?"Lei zerada, nada faltando.":v+a3+" por dia, voc\xea zera em at\xe9 "+i+" dias."
m.push(new D.e9([a4,"Zerar em "+i+" dias",h,b0,a5]))}m.push(new D.e9([a4,"Zerar a lei","Concluir todas as "+u+" p\xedlulas de "+a7.b+".",b0,a5]))
return m},
be7(d,e,f,g,h,i){var x=this.c
x.toString
D.af(x,!1).al(D.bm(new B.dv2(this,d,g,f,h,i,e),new D.fB("pilulas-metas-"+d.a,null),y.H))},
bFk(d,e,f){var x,w,v,u,t,s=this,r=null,q=s.y,p=f.a,o=q==null?B.ecw(e.a,p):B.avg(q.a,p),n=o!=null,m=n?s.amc(d,o,d.f):r
q=m==null
x=q?r:J.v(s.gqO(),m.a)
p=n?f.gec()+" \xb7 "+o.c:f.gec()
if(n){w=o.d
v=x==null
if((v?r:x.b)===!0)v=" \xb7 Conclu\xedda"
else{v=v?r:x.a
v=(v==null?0:v)>0?" \xb7 "+x.a+"% ouvido":""}v=w+" \xb7 S\xf3 escutar"+v
w=v}else w=""
v=x==null?r:x.a
v=(v==null?0:v)>0?x.a/100:r
u=n?new B.dvz(s,d,e,o):r
t=q?r:s.ah5(m.a)
q=q?r:new B.dvA(s,m)
return L.p3(64,r,r,!1,d.f,n,t,r,q,u,v,r,w,p,r)}}
B.aNt.prototype={
A(a0){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.d,m=new D.W(n,new B.c6y(),D.a3(n).i("W<1>")).gD(0),l=n.length,k=m>=l?l:m+1,j=m<l?n[m].a[1]:"Lei zerada",i=C.f.j(0.05),h=D.q(16),g=y.p,f=D.F(D.a([D.a1(D.d("Suas metas",o,o,o,o,o,Ap.e9,o,o,o),1),D.d(""+p.e+"%",o,o,o,o,o,N.awh,o,o,o)],g),C.i,o,C.d,C.e,0,o),e=D.d(j,o,1,C.x,o,o,D.ad(o,o,C.f.j(0.65),o,o,o,o,o,o,o,o,13,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),d=D.a([],g)
for(x=y.O,w=p.c.f,v=0;u=n.length,v<u;++v){u=v<m
t=u?D.u5(w):C.f.j(0.08)
s=v===m
r=s?w:C.f.j(0.18)
q=new D.at(r,s?2:1,C.B,-1)
u=u?N.a4U:o
d.push(D.u(o,u,C.h,o,o,new D.r(t,o,new D.br(q,q,q,q),o,o,o,C.af),o,22,new D.z("pilulas-etapa-meta-"+v,x),o,o,o,o,22))}return D.u(o,D.w(D.a([f,C.aa,e,C.z,D.cE(C.aG,d,C.aX,o,6,6),C.z,D.F(D.a([D.a1(D.d("Meta "+k+" de "+u+" \xb7 "+m+" feitas",o,o,o,o,o,D.ad(o,o,C.f.j(0.75),o,o,o,o,o,o,o,o,13,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1),D.cM(A.dOY,p.f,p.r,D.c_(D.u5(w),o,o,o,o,C.f,o,Av.oa,C.cg,o,new D.bi(D.q(999),C.A),o,o,C.c9))],g),C.i,o,C.d,C.e,0,o)],g),C.n,o,C.d,C.e,0,C.j),C.h,o,o,new D.r(i,o,o,h,o,o,C.l),o,o,o,o,C.b9,o,o,o)}}
B.a4d.prototype={
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.w,m=new D.W(n,new B.dps(),D.a3(n).i("W<1>")).gD(0),l=D.eT(o,C.M,o,o,o,C.f,o,o,o,o,A.eoM,o),k=p.c,j=y.p,i=D.a([D.d(k.b,o,o,o,o,o,A.ee3,o,o,o),C.ai,D.d("Voc\xea ouviu "+p.d+" de "+p.e+" p\xedlulas \xb7 "+B.b5P(p.f)+" escutados de "+B.b5P(p.r)+" \xb7 "+m+" de "+n.length+" metas conclu\xeddas",o,o,o,o,o,D.ad(o,o,C.f.j(0.65),o,o,o,o,o,o,o,o,14,o,o,o,o,1.45,!0,o,o,o,o,o,o,o,o),o,o,o),C.aR],j)
for(k=k.f,x=y.c,w=0;w<n.length;++w){v=D.a([],j)
if(w===0||n[w].a[0]!==n[w-1].a[0]){u=D.a([],j)
if(w>0)u.push(C.L)
u.push(D.d(n[w].a[0],o,o,o,o,o,Ax.Vm,o,o,o))
u.push(C.z)
C.c.v(v,u)}u=new D.ao(16,16)
t=n[w].a
s=t[4]
t=D.a([D.am(s>0&&t[3]>=s?C.dV:C.rl,k,o,o,o,22),C.ag,new D.aN(1,C.P,D.d(t[1],o,o,o,o,o,U.dM,o,o,o),o)],j)
s=n[w].a
r=s[4]
if(r>0&&s[3]>=r)t.push(D.d("Conclu\xedda",o,o,o,o,o,new D.t(!0,k,o,o,o,o,13,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o))
t=D.F(t,C.i,o,C.d,C.e,0,o)
s=n[w].a[2]
r=C.f.j(0.65)
s=D.d(s,o,o,o,o,o,new D.t(!0,r,o,o,o,o,14,o,o,o,o,o,1.45,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
r=n[w].a
q=r[4]
r=q===0?0:C.k.K(r[3]/q,0,1)
q=new D.ao(999,999)
v.push(D.u(o,D.w(D.a([t,C.L,s,C.z,D.fR(C.f.j(0.12),new D.aC(q,q,q,q),o,o,7,r,new D.fk(k,x))],j),C.n,o,C.d,C.e,0,C.j),C.h,o,o,new D.r(C.y,o,o,new D.aC(u,u,u,u),o,o,C.l),o,o,o,o,C.ad,o,o,o))
v.push(C.z)
C.c.v(i,v)}return D.bC(l,C.M,D.bv(!0,o,i,o,o,A0.Nv,o,o,C.C,!1),o,o,o)}}
var z=a.updateTypes(["C(cu)","C(lZ)","C(bS)","C(ue)","p(cu,cu)","~()","bH(N<lZ>)","C(fF)","C(eI)","a9<N<cu>>()","p(lZ,lZ)","C(jm)","a9<~>(jm)","a9<~>()","a9<~>(bS)","~(c)","bH(N<cu>)","p(ue,ue)","p(p,oQ)","p(p,fF)","~(bS)","p(bS,bS)","C(oQ)","a4d(A)","UC(A)","cu(U<c,@>)","lZ?(T?)"])
B.bqo.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.oi(null,C.E,new D.kW(x,12,12,1,w*1.04+36),new B.bqn(v,w),v.c.length,null,null,C.d6,!0)},
$S:160}
B.bqn.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.q(16),s=this.b,r=u.c,q=y.a
r=D.a([r,D.eh(r,-0.28)],q)
x=D.q(16)
w=y.p
q=D.a([D.b9(v,D.u(v,v,C.h,v,v,new D.r(v,v,v,A1.Kw,v,new D.aY(C.aQ,C.aY,C.O,D.a([C.f.j(0.2),C.K],q),v,v),C.l),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aR(new D.B(C.cP,new D.cJ(C.aU,C.v,C.h,D.d(u.a,v,1,v,v,v,A.ecj,v,v,v),v),v),v,v,v)],w)
if(u.e)q.push(D.b9(6,D.u(v,A.bus,C.h,v,v,Am.BN,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.aG(!1,t,!0,D.w(D.a([D.u(v,new D.aK(C.Q,v,C.X,C.u,q,v),C.h,v,v,new D.r(v,v,v,x,A.ce2,new D.aY(C.aI,C.b2,C.O,r,v,v),C.l),v,s*1.04,v,v,v,v,v,s),C.ai,new D.aa(v,30,D.d(u.b,v,2,C.x,v,v,D.ad(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.q,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.i,v,C.d,C.e,0,C.j),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:223}
B.cVP.prototype={
$1(d){return C.b.k(B.erB(d.a+" "+d.b),this.a)},
$S:z+8}
B.cVQ.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
B.cW1.prototype={
$1(d){var x=this.a
return x.l(new B.cVE(x,d))},
$S:2}
B.cVE.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVR.prototype={
$0(){var x=this.a
x.d.cl(0,C.bO)
x.l(new B.cVF(x))},
$S:0}
B.cVF.prototype={
$0(){return this.a.e=""},
$S:0}
B.cW3.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.dB(4281217078),t=D.q(16),s=D.q(16),r=v.e==null,q=r?w:new B.cVD(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.am(v.c,p,w,w,w,26),C.V,D.a1(D.w(D.a([D.d(v.a,w,w,w,w,w,AD.tq,w,w,w),C.aN,D.d(v.b,w,w,w,w,w,Ae.Ve,w,w,w)],x),C.n,w,C.d,C.e,0,C.j),1)],x)
if(!r)x.push(Af.z_)
return new D.B(C.bl,D.b3(!1,C.H,!0,t,D.aG(!1,s,!0,new D.B(C.b9,D.F(x,C.i,w,C.d,C.e,0,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.U),w)},
$S:90}
B.cVD.prototype={
$0(){D.af(this.a,!1).cd()
this.b.e.$0()},
$S:0}
B.dUB.prototype={
$2(d,e){return d+e},
$S:44}
B.dUh.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+C.b.aw(d,1)},
$S:6}
B.e1Z.prototype={
$2(d,e){var x,w=d.b,v=e.b,u=C.m.ac(w,v)
if(u!==0)w=u
else{x=d.w
w=x.length===0?""+w:x
x=e.w
w=C.b.ac(w,x.length===0?""+v:x)}return w},
$S:z+4}
B.e1t.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.e1u.prototype={
$2(d,e){return C.m.ac(d.b,e.b)},
$S:z+4}
B.e1w.prototype={
$1(d){return d.x===this.a},
$S:z+0}
B.e1x.prototype={
$1(d){return d.x.length===0},
$S:z+0}
B.e1s.prototype={
$0(){return this.a},
$S:41}
B.dW0.prototype={
$0(){var x=0,w=D.m(y.x),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$0=D.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
l=r.a
q="pilulas-catalogo-lei-v2-"+l+".json"
x=7
return D.b(D.Wy(q),$async$$0)
case 7:p=e
if(p!=null&&!C.bn.gae(p)){o=C.R.bw(0,C.aZ.ct(0,p),null)
if(y._.b(o)&&J.c5(o)){n=D.a([],y.A)
for(k=J.ag(o),j=y.f,i=y.N,h=y.z;k.t();){m=k.gC(k)
if(j.b(m))J.be(n,B.evf(J.cL(m,i,h)))}B.evC(l,n)
if($.eq5.E(0,l))B.au9(l,q).bU(new B.dVZ()).fe(new B.dW_(l))
n=B.b7i(l)
v=n
s=[1]
x=5
break}}x=8
return D.b(B.au9(l,q),$async$$0)
case 8:s.push(6)
x=5
break
case 4:u=3
f=t.pop()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
$.eq4.H(0,r.a)
x=s.pop()
break
case 6:v=B.b7i(r.a)
x=1
break
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$$0,w)},
$S:z+9}
B.dVZ.prototype={
$1(d){},
$S:13}
B.dW_.prototype={
$0(){return $.eq5.H(0,this.a)},
$S:42}
B.e0I.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a5(w,d,e)},
$S:34}
B.dZS.prototype={
$1(d){return d.length!==0},
$S:1}
B.dZT.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dZW.prototype={
$1(d){return!O.dXR(d.a,d.c,"")&&B.f24(d)===this.a},
$S:z+2}
B.bD0.prototype={
$1(d){var x=J.v(this.a,d)
x=x==null?null:J.a_(x)
return x==null?"":x},
$S:6}
B.bD5.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+1}
B.bD2.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.dv(0,1,1,0,0,0)
x=d.y
return w.ac(0,x==null?D.dv(0,1,1,0,0,0):x)},
$S:z+10}
B.bD3.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.bD4.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
B.bD6.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
B.dvN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dvM())},
$S:24}
B.dvM.prototype={
$0(){},
$S:0}
B.dvd.prototype={
$0(){var x=this.a,w=this.b
x.ax=w.a
x.ay=w.b},
$S:0}
B.dve.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.dv8.prototype={
$0(){var x=this,w=x.a,v=D.ca(w.gqO(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.ah5(u)
t=s?null:t.d
if(t==null)t=0
v.n(0,u,new G.fF(x.c,x.d,r,t))
return w.ch=v},
$S:0}
B.dvw.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dv5.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dv6.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.ax=s.b
x=D.ca(r.gqO(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.n(0,s.c.a,new G.fF(u,t===!0,s.e,w))
r.ch=x},
$S:0}
B.dvI.prototype={
$1(d){var x,w,v=d.w
if(v.length===0)v=""+d.b
x=this.a
w=x.w
return v===(w.length===0?""+x.b:w)},
$S:z+0}
B.dvJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dvH(x,d))},
$S:z+6}
B.dvH.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dv4.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dv3(x,d))},
$S:z+6}
B.dv3.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.duX.prototype={
$1(d){var x,w=this.a
if(w.c!=null){x=w.y
x=x==null?null:x.a
x=x!==this.b.a}else x=!0
if(x)return
w.l(new B.duW(w,this.b))},
$S:z+16}
B.duW.prototype={
$0(){var x=this.a
if(J.An(x.as,new B.duV()))x.as=x.aJT(this.b)},
$S:0}
B.duV.prototype={
$1(d){return d.d.length===0},
$S:z+3}
B.duY.prototype={
$0(){var x,w,v=this,u=v.a
u.y=v.b
x=v.c
w=x==null
if(w)x=null
else{x=D.eZ(x.e)
x=x==null?null:x.a}u.z=x==null?"":x
u.Q=60
u.x=""
u.e.cl(0,C.bO)
x=v.d
u.as=x
u.at=!w&&J.bE(x)},
$S:0}
B.duZ.prototype={
$0(){var x=this.b
if(J.c5(x))this.a.as=x
this.a.at=!1},
$S:0}
B.dvc.prototype={
$2(d,e){var x=C.m.ac(d.b,e.b)
return!J.D(x,0)?x:C.b.ac(d.c,e.c)},
$S:z+17}
B.dvK.prototype={
$0(){var x=this.a
x.y=null
x.x=""
x.e.cl(0,C.bO)},
$S:0}
B.dv7.prototype={
$0(){var x,w=this.a,v=this.b
w.x=v
w.Q=60
x=w.y
if(x!=null)v=B.vL(x.a)==null&&C.b.p(v).length!==0
else v=!1
if(v)w.y=null},
$S:0}
B.dv9.prototype={
$1(d){var x=this.a.y,w=d.a,v=x==null?B.ecw(this.b.a,w):B.avg(x.a,w)
x=d.gec()
w=v==null?null:v.c
if(w==null)w=""
return C.b.k(B.ave(x+" "+w),this.c)},
$S:z+3}
B.dva.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+3}
B.dvL.prototype={
$0(){var x=this.a
return Aq.Ae(x.d,x.f)},
$S:0}
B.dvE.prototype={
$0(){return this.a.ni("alta")},
$S:0}
B.dvF.prototype={
$0(){return this.a.ni("favoritos")},
$S:0}
B.dvG.prototype={
$0(){return this.a.ni("recentes")},
$S:0}
B.dvD.prototype={
$0(){return this.a.ni("desempenho")},
$S:0}
B.duL.prototype={
$0(){var x=this.a.a
return this.b.zy(x.a,x.b,x.c)},
$S:0}
B.duM.prototype={
$0(){return this.a.y_(this.b)},
$S:0}
B.duN.prototype={
$0(){return this.a.y_(this.b)},
$S:0}
B.duO.prototype={
$2(d,e){return d+B.a5d(e.a).length},
$S:z+18}
B.duP.prototype={
$1(d){return d.b},
$S:z+7}
B.duQ.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+7}
B.duR.prototype={
$2(d,e){return d+e.d},
$S:z+19}
B.duS.prototype={
$0(){return this.a.ni("recentes")},
$S:0}
B.duT.prototype={
$0(){return this.a.ni("favoritos")},
$S:0}
B.duU.prototype={
$0(){return this.a.ni("recentes")},
$S:0}
B.dv1.prototype={
$1(d){var x=null,w=D.ae(d,C.by,y.w).w,v=D.a1(D.d(this.b,x,1,C.x,x,x,C.wx,x,x,x),1),u=this.c,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.F(D.a([new D.dV(new B.dv_(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.i,x,C.d,C.e,0,x),C.z],r)
if(u.length===0)r.push(new D.B(Ai.jv,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.a
r.push(v.aF1(d,u,new B.dv0(v,d)))}return D.bC(x,C.M,D.bv(!0,x,r,x,x,new D.P(16,w.r.b+8,16,28),x,x,C.C,!1),x,x,x)},
$S:202}
B.dv_.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
B.dv0.prototype={
$1(d){D.af(this.b,!1).cd()
this.a.vS(d)},
$S:z+20}
B.dvn.prototype={
$1(d){return B.f5U(d,this.a.x)},
$S:z+2}
B.dvo.prototype={
$1(d){return d.b===this.a.a},
$S:302}
B.dvp.prototype={
$1(d){return d.b===this.a.a},
$S:302}
B.dvq.prototype={
$0(){var x=this.a
x.e.cl(0,C.bO)
x.axT("")},
$S:0}
B.dvr.prototype={
$0(){var x=this.a
return this.b.zy(x.c,x.b,x.a)},
$S:0}
B.dvs.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dvt.prototype={
$0(){return this.a.vS(this.b)},
$S:0}
B.dvv.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a5d(A.Gj[x].a))
C.c.bg(w,new B.dvl())
this.a.awU("Todas as leis",w)},
$S:0}
B.dvl.prototype={
$2(d,e){return C.b.ac(d.b,e.b)},
$S:z+21}
B.dvu.prototype={
$1(d){var x=C.c.hQ(A.Gj,new B.dvm(d))
this.a.awU(x.b,B.a5d(x.a))},
$S:219}
B.dvm.prototype={
$1(d){return d.a===A.Rz.h(0,this.a.a)},
$S:z+22}
B.dvy.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.q(16),u=D.q(16),t=C.GQ.h(0,w.a),s=y.p
return D.b3(!1,C.H,!0,x,D.aG(!1,v,!0,D.u(x,D.F(D.a([D.am(t==null?C.k7:t,C.f0,x,x,x,24),C.V,D.a1(D.w(D.a([D.d(w.b,x,2,C.x,x,x,Aw.V2,x,x,x),D.d(w.d,x,1,C.x,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.aq,C.e,0,C.j),1),D.am(C.c2,C.f.j(0.35),x,x,x,18)],s),C.i,x,C.d,C.e,0,x),C.h,x,x,new D.r(C.y,x,x,u,x,x,C.l),x,x,x,x,Ao.nH,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dvx(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.K,0,x,x,x,x,x,C.U)},
$S:73}
B.dvx.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbMj()
return x.$1(this.c)},
$S:0}
B.dvh.prototype={
$1(d){var x=this.a.gqO(),w=d.w
if(w.length===0)w=""+d.b
w=J.v(x,this.b.a+":"+w)
x=w==null?null:w.b
return x===!0},
$S:z+0}
B.dvj.prototype={
$0(){var x=this,w=x.a
return x.b.be7(x.c,x.d,x.e,x.f,C.k.a6(w.a),w.b)},
$S:0}
B.dvi.prototype={
$0(){var x=this.a
return x.l(new B.dvg(x,this.b))},
$S:0}
B.dvg.prototype={
$0(){var x=this.a
x.z=this.b.a
x.x=""
x.e.cl(0,C.bO)
x.Q=60},
$S:0}
B.dvk.prototype={
$0(){var x=this.a
return x.l(new B.dvf(x))},
$S:0}
B.dvf.prototype={
$0(){return this.a.Q+=60},
$S:0}
B.dvB.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+0}
B.dvC.prototype={
$1(d){var x=this.a.gqO(),w=d.w
if(w.length===0)w=""+d.b
w=J.v(x,this.b.a+":"+w)
x=w==null?null:w.b
return x===!0},
$S:z+0}
B.dv2.prototype={
$1(d){var x=this,w=x.b,v=x.c,u=x.d,t=x.e,s=x.f
return new B.a4d(w,v,u.length,t,s,x.a.aHZ(w,x.r,u,v,t,s),null)},
$S:z+23}
B.dvz.prototype={
$0(){var x=this
return x.a.zy(x.b,x.c,x.d)},
$S:0}
B.dvA.prototype={
$0(){return this.a.Jd(this.b)},
$S:0}
B.dNw.prototype={
$1(d){var x=this
return new B.UC(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+24}
B.dSb.prototype={
$1(d){var x=d.b[0]
x.toString
return D.eP(x,null,null)},
$S:1464}
B.c6y.prototype={
$1(d){var x=d.a,w=x[4]
return w>0&&x[3]>=w},
$S:618}
B.dps.prototype={
$1(d){var x=d.a,w=x[4]
return w>0&&x[3]>=w},
$S:618}
B.dWE.prototype={
$0(){var x=0,w=D.m(y.V),v,u,t
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:t=B
x=3
return D.b(V.auC("pilulas_lei_area_resumo"),$async$$0)
case 3:u=t.f8t(e)
$.e9H=null
if(u.a.a!==0)$.epT=u
v=u
x=1
break
case 1:return D.k(v,w)}})
return D.l($async$$0,w)},
$S:1466};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"f7l","evf",25)
x(B,"f7k","e7p",26)
var u
w(u=B.aqb.prototype,"gay4","bgS",5)
v(u,"gah6","bsm",11)
v(u,"gaf_","a_4",12)
w(u,"gbKp","a3K",13)
v(u,"gbMj","vS",14)
w(u,"ga41","bMk",5)
v(u,"gaxS","axT",15)})();(function inheritance(){var x=a.inheritMany
x(D.T,[B.aCL,B.bS,B.cA,B.nh,B.cu,B.oQ,B.lZ,B.bD1,B.ue])
x(D.S,[B.aBI,B.aNt,B.a4d])
x(D.cn,[B.bqo,B.bqn,B.cW3,B.dUB,B.e1Z,B.e1u,B.e0I,B.bD2,B.dvc,B.duO,B.duR,B.dvl,B.dvy])
x(D.Q,[B.UC,B.LS])
x(D.Z,[B.b0n,B.aqb])
x(D.bA,[B.cVP,B.cW1,B.dUh,B.e1t,B.e1w,B.e1x,B.dVZ,B.dZS,B.dZT,B.dZW,B.bD0,B.bD5,B.bD3,B.bD4,B.bD6,B.dvN,B.dvw,B.dv5,B.dvI,B.dvJ,B.dv4,B.duX,B.duV,B.dv9,B.dva,B.duP,B.duQ,B.dv1,B.dv0,B.dvn,B.dvo,B.dvp,B.dvs,B.dvu,B.dvm,B.dvh,B.dvB,B.dvC,B.dv2,B.dNw,B.dSb,B.c6y,B.dps])
x(D.c7,[B.cVQ,B.cVE,B.cVR,B.cVF,B.cVD,B.e1s,B.dW0,B.dW_,B.dvM,B.dvd,B.dve,B.dv8,B.dv6,B.dvH,B.dv3,B.duW,B.duY,B.duZ,B.dvK,B.dv7,B.dvL,B.dvE,B.dvF,B.dvG,B.dvD,B.duL,B.duM,B.duN,B.duS,B.duT,B.duU,B.dv_,B.dvq,B.dvr,B.dvt,B.dvv,B.dvx,B.dvj,B.dvi,B.dvg,B.dvk,B.dvf,B.dvz,B.dvA,B.dWE])})()
D.bl(b.typeUniverse,JSON.parse('{"aBI":{"S":[],"h":[]},"UC":{"Q":[],"h":[]},"a4d":{"S":[],"h":[]},"b0n":{"Z":["UC"]},"LS":{"Q":[],"h":[]},"aqb":{"Z":["LS"]},"aNt":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=D.G
return{c:x("fk<E?>"),G:x("nh"),Z:x("ue"),l:x("a4<c,c>"),W:x("o<ue>"),a:x("o<E>"),I:x("o<jm>"),M:x("o<a9<~>>"),B:x("o<jP>"),b:x("o<aCL>"),Y:x("o<eI>"),v:x("o<Yn>"),J:x("o<bS>"),t:x("o<U<c,@>>"),j:x("o<av>"),A:x("o<cu>"),s:x("o<lZ>"),n:x("o<+(bS,nh,cu)>"),K:x("o<+(c,c,c,p,p)>"),U:x("o<c>"),E:x("o<cA>"),p:x("o<h>"),D:x("N<ue>"),x:x("N<cu>"),d:x("N<lZ>"),_:x("N<@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("ab<c,c>"),F:x("ab<U<c,@>,cu>"),w:x("dc"),r:x("cu"),C:x("lZ"),T:x("fF"),L:x("+favoritos,recentes(N<lZ>,N<lZ>)"),V:x("+areaPorLei,totalPorLei(U<c,c>,U<c,p>)"),N:x("c"),O:x("z<c>"),u:x("W<bS>"),k:x("W<cu>"),Q:x("W<c>"),R:x("ea<lZ>"),y:x("C"),z:x("@"),S:x("p"),X:x("lZ?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.fje=new D.z("pilulas-esqueleto-artigos",y.O)
A.b9R=new L.td(8,A.fje)
A.bus=new D.a7(C.du,13,C.xN,null,null,null)
A.buV=new D.a7(C.cQ,null,T.ht,null,null,null)
A.byd=new D.a7(H.eL,44,C.c_,null,null,null)
A.bzr=new D.a7(C.cW,null,T.ht,null,null,null)
A.bzY=new D.a7(C.du,18,null,null,null,null)
A.exG=new B.cA("todos","Todos","Todas as p\xedlulas da lei","Artigos com p\xedlula",1,999999)
A.cbV=x([A.exG],y.E)
A.aMD=new D.bu(0,C.am,C.ul,C.fB,14)
A.ce2=x([A.aMD],D.G("o<bu>"))
A.bYl=new B.bS("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.ao,C.acz)
A.bXH=new B.bS("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.hv,C.aff)
A.bYu=new B.bS("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.hv,C.aan)
A.bXW=new B.bS("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.ea,C.aa7)
A.bXg=new B.bS("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.ea,C.aeQ)
A.bXN=new B.bS("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.ic,C.acr)
A.bXY=new B.bS("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.ic,C.agA)
A.bYa=new B.bS("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.xF,C.a7_)
A.bYx=new B.bS("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cx,C.a6r)
A.bYj=new B.bS("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.ar,C.a9Z)
A.bYw=new B.bS("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.df,C.aeO)
A.bYk=new B.bS("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.h8,C.agi)
A.bYV=new B.bS("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.ao,C.a7f)
A.bYS=new B.bS("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.fe,C.abQ)
A.bYb=new B.bS("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cF,C.a7z)
A.bXq=new B.bS("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cs,C.ag1)
A.bXp=new B.bS("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.fs,C.abW)
A.bXd=new B.bS("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.d_,C.aaF)
A.bYC=new B.bS("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.f_,C.a7F)
A.bYy=new B.bS("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.fs,C.a9C)
A.bYq=new B.bS("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.um,C.abG)
A.bY5=new B.bS("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.k1,C.afQ)
A.bZi=new B.bS("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.fr,C.ae6)
A.bXo=new B.bS("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.ud,C.abA)
A.bXx=new B.bS("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cA,C.a9p)
A.bZ4=new B.bS("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.dd,C.agC)
A.bXQ=new B.bS("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cF,C.a6R)
A.bYI=new B.bS("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.oW,C.agQ)
A.bXt=new B.bS("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.ar,C.agS)
A.bXu=new B.bS("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.ao,C.aa3)
A.bZe=new B.bS("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cx,C.agg)
A.bXh=new B.bS("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bk,C.afH)
A.bXB=new B.bS("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.fs,C.a9g)
A.bYf=new B.bS("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.Cy,C.acq)
A.bYc=new B.bS("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.kv,C.af_)
A.bYY=new B.bS("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.ea,C.afp)
A.bYe=new B.bS("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dQ,C.agc)
A.bXS=new B.bS("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.fr,C.a81)
A.bYT=new B.bS("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cA,C.a8d)
A.bZ8=new B.bS("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.p0,C.aeF)
A.bZd=new B.bS("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bU,C.aaL)
A.bY6=new B.bS("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.kx,C.agU)
A.bXv=new B.bS("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cr,C.adZ)
A.bZc=new B.bS("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.d_,C.aeo)
A.bYo=new B.bS("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cr,C.a62)
A.bXF=new B.bS("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.f_,C.abv)
A.bYR=new B.bS("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.jq,C.a8t)
A.bXK=new B.bS("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.Cl,C.ahb)
A.bYm=new B.bS("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cA,C.a9w)
A.bXD=new B.bS("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.ar,C.aaY)
A.bZg=new B.bS("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.ar,C.acj)
A.bZ0=new B.bS("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.ar,C.ac2)
A.bYg=new B.bS("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.h7,C.ab0)
A.bZb=new B.bS("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.mc,C.a6u)
A.bZ7=new B.bS("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jr,C.a8I)
A.bXi=new B.bS("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.fr,C.aby)
A.bZ_=new B.bS("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qM,C.agn)
A.bXy=new B.bS("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.um,C.ah5)
A.bYN=new B.bS("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.oU,C.a8s)
A.bYL=new B.bS("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.kx,C.a6s)
A.bY9=new B.bS("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.ud,C.a6Y)
A.bYz=new B.bS("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.kv,C.a6i)
A.bYW=new B.bS("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.nk,C.abs)
A.bY7=new B.bS("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.hs,C.aeU)
A.bY8=new B.bS("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.jq,C.a6P)
A.bYQ=new B.bS("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.eZ,C.aaI)
A.bXR=new B.bS("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.LD,C.aeG)
A.bZ2=new B.bS("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.ic,C.afV)
A.bZf=new B.bS("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.oP,C.afX)
A.bYs=new B.bS("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.ar,C.aex)
A.bY3=new B.bS("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.nl,C.abh)
A.bZh=new B.bS("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qM,C.afw)
A.bXM=new B.bS("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cA,C.ae2)
A.bY_=new B.bS("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.f_,C.aet)
A.bY1=new B.bS("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.k3,C.agv)
A.bYF=new B.bS("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.h7,C.afx)
A.bYM=new B.bS("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.um,C.abD)
A.bYd=new B.bS("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.oU,C.agI)
A.bYn=new B.bS("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.hv,C.a94)
A.bYA=new B.bS("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.d_,C.abC)
A.bYv=new B.bS("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.k1,C.ac0)
A.bY0=new B.bS("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.k3,C.a9u)
A.bXV=new B.bS("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.mc,C.ad_)
A.bZ6=new B.bS("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cA,C.a6K)
A.bYJ=new B.bS("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.hs,C.af4)
A.bXU=new B.bS("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qK,C.a7P)
A.bYU=new B.bS("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jr,C.a8v)
A.bYK=new B.bS("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.ea,C.a7p)
A.bXs=new B.bS("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.kv,C.a6v)
A.bZj=new B.bS("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dQ,C.acR)
A.bYX=new B.bS("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cr,C.abT)
A.bYr=new B.bS("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.dd,C.aek)
A.bYE=new B.bS("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.jY,C.agq)
A.bXr=new B.bS("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.jn,C.ae4)
A.bXI=new B.bS("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qA,C.ah3)
A.bYD=new B.bS("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qM,C.a6S)
A.bXX=new B.bS("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cA,C.aeb)
A.bXm=new B.bS("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.oQ,C.afF)
A.bZo=new B.bS("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.oU,C.a6A)
A.bXP=new B.bS("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.kv,C.a7N)
A.bZm=new B.bS("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.kx,C.a7W)
A.bXz=new B.bS("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.nl,C.a6a)
A.bXC=new B.bS("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.hv,C.a6h)
A.bXw=new B.bS("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qK,C.ack)
A.bY2=new B.bS("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bk,C.af6)
A.bXl=new B.bS("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.jY,C.a91)
A.bYi=new B.bS("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jr,C.a6G)
A.bY4=new B.bS("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.jn,C.agE)
A.bXL=new B.bS("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.f_,C.a9M)
A.bXn=new B.bS("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.ea,C.acD)
A.bXE=new B.bS("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.k3,C.a6n)
A.bZ5=new B.bS("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.fr,C.a67)
A.bYB=new B.bS("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.fs,C.a98)
A.bZ3=new B.bS("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.fe,C.a7y)
A.bXf=new B.bS("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.d_,C.a8Y)
A.bZk=new B.bS("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.jq,C.ag9)
A.bZl=new B.bS("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.eZ,C.ah6)
A.bXO=new B.bS("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qA,C.aca)
A.bZ9=new B.bS("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.k1,C.aaE)
A.bZa=new B.bS("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.h7,C.acF)
A.bXG=new B.bS("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xx,C.a6E)
A.bYH=new B.bS("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cr,C.a7l)
A.bXT=new B.bS("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.nk,C.abj)
A.bYO=new B.bS("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cF,C.a7K)
A.bXZ=new B.bS("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.hs,C.ad0)
A.bYP=new B.bS("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.jn,C.agL)
A.bYh=new B.bS("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jZ,C.ae3)
A.bXj=new B.bS("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.m5,C.aaJ)
A.bXk=new B.bS("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.jn,C.a7Q)
A.bZ1=new B.bS("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cx,C.a9e)
A.bXJ=new B.bS("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cx,C.aeK)
A.bYG=new B.bS("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.ao,C.a7q)
A.bYZ=new B.bS("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.ar,C.adN)
A.bZn=new B.bS("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.ar,C.ac5)
A.bYt=new B.bS("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.ar,C.acZ)
A.bXe=new B.bS("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.ar,C.acK)
A.bXA=new B.bS("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cF,C.a7c)
A.bYp=new B.bS("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cF,C.a65)
A.Q0=x([A.bYl,A.bXH,A.bYu,A.bXW,A.bXg,A.bXN,A.bXY,A.bYa,A.bYx,A.bYj,A.bYw,A.bYk,A.bYV,A.bYS,A.bYb,A.bXq,A.bXp,A.bXd,A.bYC,A.bYy,A.bYq,A.bY5,A.bZi,A.bXo,A.bXx,A.bZ4,A.bXQ,A.bYI,A.bXt,A.bXu,A.bZe,A.bXh,A.bXB,A.bYf,A.bYc,A.bYY,A.bYe,A.bXS,A.bYT,A.bZ8,A.bZd,A.bY6,A.bXv,A.bZc,A.bYo,A.bXF,A.bYR,A.bXK,A.bYm,A.bXD,A.bZg,A.bZ0,A.bYg,A.bZb,A.bZ7,A.bXi,A.bZ_,A.bXy,A.bYN,A.bYL,A.bY9,A.bYz,A.bYW,A.bY7,A.bY8,A.bYQ,A.bXR,A.bZ2,A.bZf,A.bYs,A.bY3,A.bZh,A.bXM,A.bY_,A.bY1,A.bYF,A.bYM,A.bYd,A.bYn,A.bYA,A.bYv,A.bY0,A.bXV,A.bZ6,A.bYJ,A.bXU,A.bYU,A.bYK,A.bXs,A.bZj,A.bYX,A.bYr,A.bYE,A.bXr,A.bXI,A.bYD,A.bXX,A.bXm,A.bZo,A.bXP,A.bZm,A.bXz,A.bXC,A.bXw,A.bY2,A.bXl,A.bYi,A.bY4,A.bXL,A.bXn,A.bXE,A.bZ5,A.bYB,A.bZ3,A.bXf,A.bZk,A.bZl,A.bXO,A.bZ9,A.bZa,A.bXG,A.bYH,A.bXT,A.bYO,A.bXZ,A.bYP,A.bYh,A.bXj,A.bXk,A.bZ1,A.bXJ,A.bYG,A.bYZ,A.bZn,A.bYt,A.bXe,A.bXA,A.bYp],y.J)
A.cnp=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.U)
A.exK=new B.cA("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.exs=new B.cA("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.ewj=new B.cA("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.ey3=new B.cA("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.ewg=new B.cA("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.ex8=new B.cA("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.ewW=new B.cA("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.exO=new B.cA("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.ewm=new B.cA("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.ewu=new B.cA("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.ex2=new B.cA("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.exS=new B.cA("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.ewv=new B.cA("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.ewt=new B.cA("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.eww=new B.cA("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.exV=new B.cA("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.ex3=new B.cA("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.ewI=new B.cA("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.exN=new B.cA("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.exX=new B.cA("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.exI=new B.cA("pe-finais","Disposi\xe7\xf5es Finais","Disposi\xe7\xf5es finais","Arts. 360 a 361",360,361)
A.cdB=x([A.exK,A.exs,A.ewj,A.ey3,A.ewg,A.ex8,A.ewW,A.exO,A.ewm,A.ewu,A.ex2,A.exS,A.ewv,A.ewt,A.eww,A.exV,A.ex3,A.ewI,A.exN,A.exX,A.exI],y.E)
A.aEd=new B.nh("penal","Direito Penal","C\xf3digo Penal",C.m3,A.cdB)
A.exB=new B.cA("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.exY=new B.cA("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.ewH=new B.cA("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.ex7=new B.cA("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.ewX=new B.cA("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.ewk=new B.cA("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.ex4=new B.cA("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.ewJ=new B.cA("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.exj=new B.cA("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.ewO=new B.cA("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.ewo=new B.cA("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.exZ=new B.cA("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.exq=new B.cA("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.ewD=new B.cA("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.ext=new B.cA("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.exQ=new B.cA("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.ewK=new B.cA("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.ewh=new B.cA("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.ewP=new B.cA("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.ewL=new B.cA("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.exT=new B.cA("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.exf=new B.cA("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.ewV=new B.cA("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.ewE=new B.cA("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.exx=new B.cA("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.exi=new B.cA("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.exE=new B.cA("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.ewU=new B.cA("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.ex1=new B.cA("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.exb=new B.cA("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.ex9=new B.cA("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.ex5=new B.cA("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.ewl=new B.cA("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.exH=new B.cA("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.ewy=new B.cA("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.exv=new B.cA("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.ewY=new B.cA("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.exU=new B.cA("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.ewR=new B.cA("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.ey4=new B.cA("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.exp=new B.cA("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.ewr=new B.cA("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cw0=x([A.exB,A.exY,A.ewH,A.ex7,A.ewX,A.ewk,A.ex4,A.ewJ,A.exj,A.ewO,A.ewo,A.exZ,A.exq,A.ewD,A.ext,A.exQ,A.ewK,A.ewh,A.ewP,A.ewL,A.exT,A.exf,A.ewV,A.ewE,A.exx,A.exi,A.exE,A.ewU,A.ex1,A.exb,A.ex9,A.ex5,A.ewl,A.exH,A.ewy,A.exv,A.ewY,A.exU,A.ewR,A.ey4,A.exp,A.ewr],y.E)
A.aE6=new B.nh("civil","Direito Civil","C\xf3digo Civil",C.df,A.cw0)
A.ewM=new B.cA("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.ewT=new B.cA("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.exa=new B.cA("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.exy=new B.cA("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.ey_=new B.cA("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.exm=new B.cA("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.ex0=new B.cA("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.exn=new B.cA("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.ewG=new B.cA("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.ch0=x([A.ewM,A.ewT,A.exa,A.exy,A.ey_,A.exm,A.ex0,A.exn,A.ewG],y.E)
A.aEe=new B.nh("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.ao,A.ch0)
A.exW=new B.cA("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.exD=new B.cA("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.ey1=new B.cA("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.exu=new B.cA("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.exJ=new B.cA("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.cam=x([A.exW,A.exD,A.ey1,A.exu,A.exJ],y.E)
A.aE8=new B.nh("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.ar,A.cam)
A.exk=new B.cA("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.cvL=x([A.exk],y.E)
A.aE9=new B.nh("processo-civil","Processo Civil","C\xf3digo de Processo Civil",C.cq,A.cvL)
A.ewS=new B.cA("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.c5j=x([A.ewS],y.E)
A.aE4=new B.nh("processo-penal","Processo Penal","C\xf3digo de Processo Penal",Aa.qz,A.c5j)
A.exg=new B.cA("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.ewp=new B.cA("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.exR=new B.cA("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.exL=new B.cA("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.exe=new B.cA("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.ewq=new B.cA("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.ewN=new B.cA("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.ews=new B.cA("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.ewC=new B.cA("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.exz=new B.cA("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.exA=new B.cA("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cTH=x([A.exg,A.ewp,A.exR,A.exL,A.exe,A.ewq,A.ewN,A.ews,A.ewC,A.exz,A.exA],y.E)
A.aE2=new B.nh("trabalho","Direito do Trabalho","CLT",C.m5,A.cTH)
A.ewz=new B.cA("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.exc=new B.cA("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.exh=new B.cA("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.exC=new B.cA("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.exo=new B.cA("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.ewF=new B.cA("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cYy=x([A.ewz,A.exc,A.exh,A.exC,A.exo,A.ewF],y.E)
A.aE7=new B.nh("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bg,A.cYy)
A.ey0=new B.cA("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.ewB=new B.cA("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.ex6=new B.cA("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.ewZ=new B.cA("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.ex_=new B.cA("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.exF=new B.cA("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cD9=x([A.ey0,A.ewB,A.ex6,A.ewZ,A.ex_,A.exF],y.E)
A.aE5=new B.nh("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",C.cO,A.cD9)
A.ewi=new B.cA("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.ey2=new B.cA("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.exl=new B.cA("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.exr=new B.cA("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cLG=x([A.ewi,A.ey2,A.exl,A.exr],y.E)
A.aEc=new B.nh("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",Az.ib,A.cLG)
A.exd=new B.cA("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.ewQ=new B.cA("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.exw=new B.cA("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.ewf=new B.cA("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cYx=x([A.exd,A.ewQ,A.exw,A.ewf],y.E)
A.aEb=new B.nh("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",Al.bF,A.cYx)
A.exP=new B.cA("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.cty=x([A.exP],y.E)
A.aE3=new B.nh("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",An.kA,A.cty)
A.ewA=new B.cA("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.exM=new B.cA("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.ewn=new B.cA("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.ewx=new B.cA("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cSZ=x([A.ewA,A.exM,A.ewn,A.ewx],y.E)
A.aEa=new B.nh("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.dd,A.cSZ)
A.abe=x([A.aEd,A.aE6,A.aEe,A.aE8,A.aE9,A.aE4,A.aE2,A.aE7,A.aE5,A.aEc,A.aEb,A.aE3,A.aEa],D.G("o<nh>"))
A.bRM=new D.jP("C\xf3digos",C.k7,C.bk)
A.bRJ=new D.jP("Estatutos",C.Eq,C.hv)
A.bRI=new D.jP("Leis Penais",C.eK,C.d_)
A.bRL=new D.jP("OAB",C.di,A2.oY)
A.bRG=new D.jP("Ordin\xe1rias",C.yH,C.fr)
A.bRC=new D.jP("Complementares",C.yH,C.qK)
A.bRH=new D.jP("Decretos",C.Eq,C.jn)
A.bRE=new D.jP("Decretos-Leis",C.Eq,C.kx)
A.bRD=new D.jP("Leis Especiais",Ay.lr,C.cr)
A.abK=x([A.bRM,A.bRJ,A.bRI,A.bRL,A.bRG,A.bRC,A.bRH,A.bRE,A.bRD,Ab.a5G],y.B)
A.dqo=new E.av("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.ds6=new E.av("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dnR=new E.av("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dsv=new E.av("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.cm0=x([A.dqo,A.ds6,A.dnR,A.dsv],y.j)
A.dvY=new B.cu("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.cm0,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.","","")
A.dpk=new E.av("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.dp4=new E.av("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dsg=new E.av("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.dpd=new E.av("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.cum=x([A.dpk,A.dp4,A.dsg,A.dpd],y.j)
A.dx3=new B.cu("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.cum,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.","","")
A.dn3=new E.av("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.dpW=new E.av("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dqX=new E.av("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dsT=new E.av("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.cH0=x([A.dn3,A.dpW,A.dqX,A.dsT],y.j)
A.dx9=new B.cu("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.cH0,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.","","")
A.dqr=new E.av("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.dpx=new E.av("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.dqH=new E.av("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.dnZ=new E.av("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cYY=x([A.dqr,A.dpx,A.dqH,A.dnZ],y.j)
A.dx5=new B.cu("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cYY,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.","","")
A.dri=new E.av("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.dpX=new E.av("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.dth=new E.av("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dsU=new E.av("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.ciN=x([A.dri,A.dpX,A.dth,A.dsU],y.j)
A.dvJ=new B.cu("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.ciN,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.","","")
A.dnr=new E.av("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dt4=new E.av("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.dql=new E.av("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.dpN=new E.av("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cQE=x([A.dnr,A.dt4,A.dql,A.dpN],y.j)
A.dx4=new B.cu("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cQE,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.","","")
A.dp7=new E.av("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.do2=new E.av("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dst=new E.av("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.dp5=new E.av("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cjS=x([A.dp7,A.do2,A.dst,A.dp5],y.j)
A.dvN=new B.cu("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cjS,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.","","")
A.drU=new E.av("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.doK=new E.av("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dt2=new E.av("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.dqf=new E.av("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.cul=x([A.drU,A.doK,A.dt2,A.dqf],y.j)
A.dw6=new B.cu("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.cul,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.","","")
A.dsB=new E.av("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.doX=new E.av("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dnQ=new E.av("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.dpS=new E.av("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c6z=x([A.dsB,A.doX,A.dnQ,A.dpS],y.j)
A.dx6=new B.cu("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c6z,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.","","")
A.dsA=new E.av("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dsd=new E.av("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dqU=new E.av("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dqK=new E.av("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cCc=x([A.dsA,A.dsd,A.dqU,A.dqK],y.j)
A.dwn=new B.cu("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cCc,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.","","")
A.drE=new E.av("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dno=new E.av("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.doz=new E.av("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.dt3=new E.av("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.cdR=x([A.drE,A.dno,A.doz,A.dt3],y.j)
A.dxd=new B.cu("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.cdR,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.","","")
A.doI=new E.av("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.ds_=new E.av("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dne=new E.av("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.dpw=new E.av("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c9P=x([A.doI,A.ds_,A.dne,A.dpw],y.j)
A.dx2=new B.cu("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c9P,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.","","")
A.doA=new E.av("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.dqt=new E.av("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dmZ=new E.av("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dns=new E.av("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cvs=x([A.doA,A.dqt,A.dmZ,A.dns],y.j)
A.dwW=new B.cu("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cvs,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.","","")
A.dqL=new E.av("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.dpJ=new E.av("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dn8=new E.av("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.doe=new E.av("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cYO=x([A.dqL,A.dpJ,A.dn8,A.doe],y.j)
A.dwX=new B.cu("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cYO,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.","","")
A.dqF=new E.av("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.do6=new E.av("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.dol=new E.av("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.drX=new E.av("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.cGO=x([A.dqF,A.do6,A.dol,A.drX],y.j)
A.dwH=new B.cu("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.cGO,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.","","")
A.dqV=new E.av("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dnp=new E.av("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.dtg=new E.av("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.dpB=new E.av("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cTy=x([A.dqV,A.dnp,A.dtg,A.dpB],y.j)
A.dwo=new B.cu("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cTy,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.","","")
A.ds9=new E.av("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.drS=new E.av("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dn6=new E.av("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dqp=new E.av("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.cAg=x([A.ds9,A.drS,A.dn6,A.dqp],y.j)
A.dwf=new B.cu("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.cAg,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.","","")
A.dos=new E.av("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.dta=new E.av("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.drL=new E.av("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.dt1=new E.av("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cmC=x([A.dos,A.dta,A.drL,A.dt1],y.j)
A.dvR=new B.cu("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cmC,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.","","")
A.dp9=new E.av("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dr2=new E.av("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.dpV=new E.av("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.doi=new E.av("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cwM=x([A.dp9,A.dr2,A.dpV,A.doi],y.j)
A.dwD=new B.cu("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cwM,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.","","")
A.dqj=new E.av("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.dpU=new E.av("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.dqs=new E.av("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.doP=new E.av("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.cyI=x([A.dqj,A.dpU,A.dqs,A.doP],y.j)
A.dvT=new B.cu("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.cyI,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.","","")
A.dsk=new E.av("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dsS=new E.av("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.dqh=new E.av("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dqO=new E.av("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cIe=x([A.dsk,A.dsS,A.dqh,A.dqO],y.j)
A.dwT=new B.cu("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cIe,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.","","")
A.do1=new E.av("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.dsz=new E.av("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dni=new E.av("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.dsK=new E.av("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.cff=x([A.do1,A.dsz,A.dni,A.dsK],y.j)
A.dvO=new B.cu("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.cff,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.","","")
A.dod=new E.av("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.dq6=new E.av("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.dq3=new E.av("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.dpK=new E.av("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.csf=x([A.dod,A.dq6,A.dq3,A.dpK],y.j)
A.dxe=new B.cu("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.csf,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.","","")
A.dqN=new E.av("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.dsx=new E.av("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.dsF=new E.av("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dry=new E.av("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cFR=x([A.dqN,A.dsx,A.dsF,A.dry],y.j)
A.dvQ=new B.cu("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cFR,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.","","")
A.drD=new E.av("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dpe=new E.av("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.dt7=new E.av("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.ds5=new E.av("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.cfd=x([A.drD,A.dpe,A.dt7,A.ds5],y.j)
A.dwK=new B.cu("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.cfd,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.","","")
A.dn0=new E.av("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.dsE=new E.av("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.dsy=new E.av("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.dqc=new E.av("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cQu=x([A.dn0,A.dsE,A.dsy,A.dqc],y.j)
A.dw8=new B.cu("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cQu,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.","","")
A.drQ=new E.av("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.dpg=new E.av("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.dq2=new E.av("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dsX=new E.av("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cL9=x([A.drQ,A.dpg,A.dq2,A.dsX],y.j)
A.dxi=new B.cu("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cL9,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.","","")
A.dnF=new E.av("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.drn=new E.av("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dnc=new E.av("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.dp8=new E.av("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cIw=x([A.dnF,A.drn,A.dnc,A.dp8],y.j)
A.dwh=new B.cu("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cIw,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.","","")
A.dqa=new E.av("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.doT=new E.av("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dn5=new E.av("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.dop=new E.av("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.ctV=x([A.dqa,A.doT,A.dn5,A.dop],y.j)
A.dw1=new B.cu("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.ctV,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.","","")
A.dnl=new E.av("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.doS=new E.av("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dsl=new E.av("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.doL=new E.av("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c8N=x([A.dnl,A.doS,A.dsl,A.doL],y.j)
A.dx8=new B.cu("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c8N,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.","","")
A.dpQ=new E.av("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.doV=new E.av("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dnJ=new E.av("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.doD=new E.av("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.cyC=x([A.dpQ,A.doV,A.dnJ,A.doD],y.j)
A.dxa=new B.cu("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.cyC,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.","","")
A.dqW=new E.av("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.ds0=new E.av("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.dqm=new E.av("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dsp=new E.av("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cUJ=x([A.dqW,A.ds0,A.dqm,A.dsp],y.j)
A.dwO=new B.cu("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cUJ,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.","","")
A.dpf=new E.av("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dsV=new E.av("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.dpl=new E.av("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.dq7=new E.av("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cmB=x([A.dpf,A.dsV,A.dpl,A.dq7],y.j)
A.dwR=new B.cu("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cmB,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.","","")
A.dnP=new E.av("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.dom=new E.av("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.dpb=new E.av("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dsa=new E.av("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c6V=x([A.dnP,A.dom,A.dpb,A.dsa],y.j)
A.dwg=new B.cu("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c6V,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.","","")
A.drR=new E.av("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.dnU=new E.av("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dnz=new E.av("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.doj=new E.av("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.ctY=x([A.drR,A.dnU,A.dnz,A.doj],y.j)
A.dwN=new B.cu("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.ctY,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.","","")
A.do5=new E.av("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.dqD=new E.av("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dsY=new E.av("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dr6=new E.av("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.cHh=x([A.do5,A.dqD,A.dsY,A.dr6],y.j)
A.dwr=new B.cu("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.cHh,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.","","")
A.dqw=new E.av("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.dqb=new E.av("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dsw=new E.av("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dr3=new E.av("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.cto=x([A.dqw,A.dqb,A.dsw,A.dr3],y.j)
A.dw3=new B.cu("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.cto,"A investidura em cargo p\xfablico ocorre com a posse.","","")
A.dpC=new E.av("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.do7=new E.av("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.dpA=new E.av("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.drx=new E.av("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.cfq=x([A.dpC,A.do7,A.dpA,A.drx],y.j)
A.dwP=new B.cu("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.cfq,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.","","")
A.dph=new E.av("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dna=new E.av("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.drm=new E.av("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dr9=new E.av("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.cle=x([A.dph,A.dna,A.drm,A.dr9],y.j)
A.dws=new B.cu("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.cle,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.","","")
A.dsu=new E.av("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dqQ=new E.av("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dnO=new E.av("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.do8=new E.av("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.cf3=x([A.dsu,A.dqQ,A.dnO,A.do8],y.j)
A.dwa=new B.cu("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.cf3,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.","","")
A.dtj=new E.av("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dsQ=new E.av("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dqR=new E.av("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.drG=new E.av("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cYC=x([A.dtj,A.dsQ,A.dqR,A.drG],y.j)
A.dxg=new B.cu("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cYC,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.","","")
A.dpc=new E.av("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.doY=new E.av("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.drN=new E.av("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dn9=new E.av("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cCv=x([A.dpc,A.doY,A.drN,A.dn9],y.j)
A.dwU=new B.cu("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cCv,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.","","")
A.drh=new E.av("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.dot=new E.av("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dsr=new E.av("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.dq8=new E.av("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cLP=x([A.drh,A.dot,A.dsr,A.dq8],y.j)
A.dwB=new B.cu("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cLP,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.","","")
A.dnn=new E.av("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.dnV=new E.av("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dsf=new E.av("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.drj=new E.av("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.cd6=x([A.dnn,A.dnV,A.dsf,A.drj],y.j)
A.dw_=new B.cu("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.cd6,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.","","")
A.dnm=new E.av("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.ds4=new E.av("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dnG=new E.av("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.doy=new E.av("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cP_=x([A.dnm,A.ds4,A.dnG,A.doy],y.j)
A.dwl=new B.cu("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cP_,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.","","")
A.dsZ=new E.av("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dnw=new E.av("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dsq=new E.av("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.dte=new E.av("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cMr=x([A.dsZ,A.dnw,A.dsq,A.dte],y.j)
A.dxh=new B.cu("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cMr,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.","","")
A.dsj=new E.av("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dob=new E.av("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.drP=new E.av("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.dpP=new E.av("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.cci=x([A.dsj,A.dob,A.drP,A.dpP],y.j)
A.dwQ=new B.cu("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.cci,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.","","")
A.dok=new E.av("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.dpp=new E.av("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dr_=new E.av("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.dpu=new E.av("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cnx=x([A.dok,A.dpp,A.dr_,A.dpu],y.j)
A.dx7=new B.cu("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cnx,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","","")
A.dox=new E.av("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dsm=new E.av("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.doo=new E.av("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.drk=new E.av("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.cfO=x([A.dox,A.dsm,A.doo,A.drk],y.j)
A.dwC=new B.cu("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.cfO,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.","","")
A.dpi=new E.av("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.dqv=new E.av("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dqT=new E.av("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.dqB=new E.av("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cI3=x([A.dpi,A.dqv,A.dqT,A.dqB],y.j)
A.dwi=new B.cu("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cI3,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.","","")
A.dpM=new E.av("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dsh=new E.av("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.dpm=new E.av("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dnC=new E.av("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cYo=x([A.dpM,A.dsh,A.dpm,A.dnC],y.j)
A.dvX=new B.cu("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cYo,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.","","")
A.dnY=new E.av("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dnE=new E.av("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.doW=new E.av("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.dnT=new E.av("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.cfe=x([A.dnY,A.dnE,A.doW,A.dnT],y.j)
A.dwS=new B.cu("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.cfe,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.","","")
A.dn1=new E.av("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.dpG=new E.av("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.dpO=new E.av("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.dnW=new E.av("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.ctx=x([A.dn1,A.dpG,A.dpO,A.dnW],y.j)
A.dwZ=new B.cu("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.ctx,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.","","")
A.drF=new E.av("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.dqn=new E.av("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.drV=new E.av("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dqJ=new E.av("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cQC=x([A.drF,A.dqn,A.drV,A.dqJ],y.j)
A.dvS=new B.cu("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cQC,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.","","")
A.dpa=new E.av("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dnI=new E.av("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.doU=new E.av("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dnK=new E.av("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cnw=x([A.dpa,A.dnI,A.doU,A.dnK],y.j)
A.dw2=new B.cu("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cnw,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.","","")
A.dti=new E.av("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.dp6=new E.av("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.dpE=new E.av("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dsJ=new E.av("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.cAj=x([A.dti,A.dp6,A.dpE,A.dsJ],y.j)
A.dwE=new B.cu("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.cAj,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.","","")
A.doc=new E.av("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dnA=new E.av("Quem pode realiz\xe1-la?","A autoridade policial.")
A.dtb=new E.av("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dnB=new E.av("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cMj=x([A.doc,A.dnA,A.dtb,A.dnB],y.j)
A.dvM=new B.cu("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cMj,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.","","")
A.dsG=new E.av("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dt0=new E.av("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dr4=new E.av("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.dqC=new E.av("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c7v=x([A.dsG,A.dt0,A.dr4,A.dqC],y.j)
A.dwt=new B.cu("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c7v,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.","","")
A.dr8=new E.av("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dsb=new E.av("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dnL=new E.av("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dqP=new E.av("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cYl=x([A.dr8,A.dsb,A.dnL,A.dqP],y.j)
A.dvP=new B.cu("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cYl,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.","","")
A.dnt=new E.av("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.dpz=new E.av("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.doa=new E.av("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dny=new E.av("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cME=x([A.dnt,A.dpz,A.doa,A.dny],y.j)
A.dw4=new B.cu("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cME,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.","","")
A.dnv=new E.av("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dsH=new E.av("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.dpo=new E.av("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dnM=new E.av("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cSn=x([A.dnv,A.dsH,A.dpo,A.dnM],y.j)
A.dw7=new B.cu("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cSn,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.","","")
A.drz=new E.av("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dqM=new E.av("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.dpt=new E.av("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dn4=new E.av("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cRk=x([A.drz,A.dqM,A.dpt,A.dn4],y.j)
A.dwm=new B.cu("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cRk,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.","","")
A.dnX=new E.av("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dn2=new E.av("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dr0=new E.av("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.dqk=new E.av("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cnz=x([A.dnX,A.dn2,A.dr0,A.dqk],y.j)
A.dxc=new B.cu("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cnz,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.","","")
A.dnN=new E.av("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.dp1=new E.av("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.drw=new E.av("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dsI=new E.av("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cqB=x([A.dnN,A.dp1,A.drw,A.dsI],y.j)
A.dwy=new B.cu("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cqB,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.","","")
A.drY=new E.av("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dre=new E.av("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.drT=new E.av("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.dpH=new E.av("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cVh=x([A.drY,A.dre,A.drT,A.dpH],y.j)
A.dwb=new B.cu("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cVh,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.","","")
A.dsD=new E.av("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.dpq=new E.av("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.doq=new E.av("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dqS=new E.av("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.c5r=x([A.dsD,A.dpq,A.doq,A.dqS],y.j)
A.dwv=new B.cu("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.c5r,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.","","")
A.dt5=new E.av("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.dov=new E.av("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.drW=new E.av("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.dpZ=new E.av("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.cAi=x([A.dt5,A.dov,A.drW,A.dpZ],y.j)
A.dwJ=new B.cu("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.cAi,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.","","")
A.dqZ=new E.av("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.dpr=new E.av("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dsP=new E.av("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.dqq=new E.av("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.cyM=x([A.dqZ,A.dpr,A.dsP,A.dqq],y.j)
A.dw0=new B.cu("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.cyM,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.","","")
A.drO=new E.av("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.doJ=new E.av("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.ds8=new E.av("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.dqg=new E.av("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cDk=x([A.drO,A.doJ,A.ds8,A.dqg],y.j)
A.dww=new B.cu("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cDk,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.","","")
A.dog=new E.av("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dnk=new E.av("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.dps=new E.av("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.drd=new E.av("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cKB=x([A.dog,A.dnk,A.dps,A.drd],y.j)
A.dwp=new B.cu("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cKB,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.","","")
A.dor=new E.av("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dra=new E.av("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.dqA=new E.av("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.do_=new E.av("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.csM=x([A.dor,A.dra,A.dqA,A.do_],y.j)
A.dwq=new B.cu("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.csM,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.","","")
A.drv=new E.av("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.drf=new E.av("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dsR=new E.av("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.dpL=new E.av("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cLD=x([A.drv,A.drf,A.dsR,A.dpL],y.j)
A.dwd=new B.cu("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cLD,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.","","")
A.dpI=new E.av("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.doE=new E.av("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.drc=new E.av("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.dqd=new E.av("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.cgk=x([A.dpI,A.doE,A.drc,A.dqd],y.j)
A.dvZ=new B.cu("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.cgk,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.","","")
A.dqi=new E.av("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.doM=new E.av("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.drK=new E.av("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.dpY=new E.av("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cMQ=x([A.dqi,A.doM,A.drK,A.dpY],y.j)
A.dx0=new B.cu("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cMQ,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.","","")
A.drb=new E.av("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dro=new E.av("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.dqz=new E.av("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.dqG=new E.av("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cBP=x([A.drb,A.dro,A.dqz,A.dqG],y.j)
A.dwc=new B.cu("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cBP,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.","","")
A.dn_=new E.av("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dsN=new E.av("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.dpv=new E.av("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.drZ=new E.av("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cPm=x([A.dn_,A.dsN,A.dpv,A.drZ],y.j)
A.dwk=new B.cu("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cPm,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.","","")
A.dsi=new E.av("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.dpn=new E.av("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.doF=new E.av("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.dpR=new E.av("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.ciW=x([A.dsi,A.dpn,A.doF,A.dpR],y.j)
A.dvW=new B.cu("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.ciW,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.","","")
A.dnS=new E.av("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.drI=new E.av("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dr1=new E.av("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.dqE=new E.av("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.czh=x([A.dnS,A.drI,A.dr1,A.dqE],y.j)
A.dx_=new B.cu("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.czh,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.","","")
A.dsM=new E.av("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.dq9=new E.av("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dsc=new E.av("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.dpF=new E.av("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cSI=x([A.dsM,A.dq9,A.dsc,A.dpF],y.j)
A.dvU=new B.cu("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cSI,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.","","")
A.drs=new E.av("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dr7=new E.av("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dnD=new E.av("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.dtf=new E.av("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.csg=x([A.drs,A.dr7,A.dnD,A.dtf],y.j)
A.dx1=new B.cu("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.csg,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.","","")
A.dq0=new E.av("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.doO=new E.av("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dng=new E.av("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.dq_=new E.av("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c8B=x([A.dq0,A.doO,A.dng,A.dq_],y.j)
A.dwe=new B.cu("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c8B,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.","","")
A.drq=new E.av("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.do9=new E.av("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.dsW=new E.av("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.do4=new E.av("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cx4=x([A.drq,A.do9,A.dsW,A.do4],y.j)
A.dwM=new B.cu("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cx4,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.","","")
A.dof=new E.av("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.dou=new E.av("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dnj=new E.av("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dnf=new E.av("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.cm3=x([A.dof,A.dou,A.dnj,A.dnf],y.j)
A.dwA=new B.cu("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.cm3,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.","","")
A.ds1=new E.av("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.drg=new E.av("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.drM=new E.av("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dsO=new E.av("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c9H=x([A.ds1,A.drg,A.drM,A.dsO],y.j)
A.dxb=new B.cu("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c9H,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.","","")
A.dq5=new E.av("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.ds3=new E.av("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.drp=new E.av("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.doH=new E.av("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.ctK=x([A.dq5,A.ds3,A.drp,A.doH],y.j)
A.dwV=new B.cu("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.ctK,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.","","")
A.dp3=new E.av("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dsn=new E.av("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dnH=new E.av("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.drr=new E.av("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cE4=x([A.dp3,A.dsn,A.dnH,A.drr],y.j)
A.dwu=new B.cu("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cE4,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.","","")
A.do0=new E.av("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.dt9=new E.av("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.doC=new E.av("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dnh=new E.av("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.caI=x([A.do0,A.dt9,A.doC,A.dnh],y.j)
A.dvV=new B.cu("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.caI,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.","","")
A.doh=new E.av("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.dsC=new E.av("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.drl=new E.av("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dqI=new E.av("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cKD=x([A.doh,A.dsC,A.drl,A.dqI],y.j)
A.dwF=new B.cu("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cKD,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.","","")
A.dpy=new E.av("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.dq1=new E.av("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dse=new E.av("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dn7=new E.av("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cu_=x([A.dpy,A.dq1,A.dse,A.dn7],y.j)
A.dvK=new B.cu("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cu_,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.","","")
A.dpD=new E.av("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dnd=new E.av("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.drB=new E.av("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.doN=new E.av("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cpg=x([A.dpD,A.dnd,A.drB,A.doN],y.j)
A.dwY=new B.cu("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cpg,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.","","")
A.dt_=new E.av("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.drH=new E.av("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.drt=new E.av("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.dow=new E.av("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cEq=x([A.dt_,A.drH,A.drt,A.dow],y.j)
A.dwz=new B.cu("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cEq,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.","","")
A.dqy=new E.av("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.dt8=new E.av("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.dqx=new E.av("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.doB=new E.av("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cCA=x([A.dqy,A.dt8,A.dqx,A.doB],y.j)
A.dwx=new B.cu("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cCA,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.","","")
A.dtd=new E.av("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.doR=new E.av("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dso=new E.av("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.dpT=new E.av("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cSi=x([A.dtd,A.doR,A.dso,A.dpT],y.j)
A.dwI=new B.cu("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cSi,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.","","")
A.dnx=new E.av("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.dp2=new E.av("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.drC=new E.av("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.dq4=new E.av("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.cdd=x([A.dnx,A.dp2,A.drC,A.dq4],y.j)
A.dw5=new B.cu("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.cdd,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.","","")
A.dpj=new E.av("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.dp0=new E.av("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dss=new E.av("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.ds7=new E.av("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c9M=x([A.dpj,A.dp0,A.dss,A.ds7],y.j)
A.dwG=new B.cu("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c9M,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.","","")
A.dr5=new E.av("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dnu=new E.av("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.dqu=new E.av("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dnb=new E.av("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c7G=x([A.dr5,A.dnu,A.dqu,A.dnb],y.j)
A.dvL=new B.cu("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c7G,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.","","")
A.drA=new E.av("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.drJ=new E.av("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.dt6=new E.av("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.dp_=new E.av("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cnu=x([A.drA,A.drJ,A.dt6,A.dp_],y.j)
A.dxf=new B.cu("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cnu,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.","","")
A.don=new E.av("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.doZ=new E.av("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.doQ=new E.av("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dnq=new E.av("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c8h=x([A.don,A.doZ,A.doQ,A.dnq],y.j)
A.dw9=new B.cu("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c8h,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.","","")
A.dtc=new E.av("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.ds2=new E.av("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dsL=new E.av("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.doG=new E.av("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cp8=x([A.dtc,A.ds2,A.dsL,A.doG],y.j)
A.dwj=new B.cu("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cp8,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.","","")
A.dru=new E.av("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dqY=new E.av("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.dqe=new E.av("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.do3=new E.av("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c8o=x([A.dru,A.dqY,A.dqe,A.do3],y.j)
A.dwL=new B.cu("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c8o,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.","","")
A.act=x([A.dvY,A.dx3,A.dx9,A.dx5,A.dvJ,A.dx4,A.dvN,A.dw6,A.dx6,A.dwn,A.dxd,A.dx2,A.dwW,A.dwX,A.dwH,A.dwo,A.dwf,A.dvR,A.dwD,A.dvT,A.dwT,A.dvO,A.dxe,A.dvQ,A.dwK,A.dw8,A.dxi,A.dwh,A.dw1,A.dx8,A.dxa,A.dwO,A.dwR,A.dwg,A.dwN,A.dwr,A.dw3,A.dwP,A.dws,A.dwa,A.dxg,A.dwU,A.dwB,A.dw_,A.dwl,A.dxh,A.dwQ,A.dx7,A.dwC,A.dwi,A.dvX,A.dwS,A.dwZ,A.dvS,A.dw2,A.dwE,A.dvM,A.dwt,A.dvP,A.dw4,A.dw7,A.dwm,A.dxc,A.dwy,A.dwb,A.dwv,A.dwJ,A.dw0,A.dww,A.dwp,A.dwq,A.dwd,A.dvZ,A.dx0,A.dwc,A.dwk,A.dvW,A.dx_,A.dvU,A.dx1,A.dwe,A.dwM,A.dwA,A.dxb,A.dwV,A.dwu,A.dvV,A.dwF,A.dvK,A.dwY,A.dwz,A.dwx,A.dwI,A.dw5,A.dwG,A.dvL,A.dxf,A.dw9,A.dwj,A.dwL],y.A)
A.FQ=x([],y.W)
A.ad8=x([],y.A)
A.ad7=x([],y.s)
A.aQF=new B.oQ("codigos","C\xf3digos principais")
A.aQJ=new B.oQ("estatutos","Estatutos")
A.aQD=new B.oQ("leis-penais","Leis Penais")
A.aQK=new B.oQ("leis-especiais","Leis Especiais")
A.aQG=new B.oQ("ordinarias","Leis Ordin\xe1rias")
A.aQH=new B.oQ("complementares","Leis Complementares")
A.aQM=new B.oQ("decretos-leis","Decretos-Leis")
A.aQI=new B.oQ("decretos","Decretos")
A.aQE=new B.oQ("medidas-provisorias","Medidas Provis\xf3rias")
A.aQL=new B.oQ("oab","OAB")
A.Gj=x([A.aQF,A.aQJ,A.aQD,A.aQK,A.aQG,A.aQH,A.aQM,A.aQI,A.aQE,A.aQL],D.G("o<oQ>"))
A.cTc=x(["total","total_pilulas","quantidade"],y.U)
A.dfd={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.d0h=new D.a4(A.dfd,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.l)
A.deL={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.d6k=new D.a4(A.deL,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.l)
A.dey={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.GV=new D.a4(A.dey,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.l)
A.dfJ={civil:0,empresarial:1,tributario:2,penal:3,trabalho:4,"penal-militar":5,"processo-civil":6,administrativo:7,previdenciario:8,"processo-penal":9,ambiental:10,eleitoral:11,"crianca-adolescente":12,migracao:13,internacional:14,oab:15,constitucional:16,transito:17,"ministerio-publico":18,aeronautico:19,"registros-publicos":20,"execucao-penal":21,consumidor:22,esporte:23,defensoria:24,militar:25,"protecao-dados":26,urbanismo:27,magistratura:28,inclusao:29,concorrencia:30,agrario:31,autoral:32,educacao:33,idoso:34,"tribunal-contas":35,saude:36,telecomunicacoes:37,minerario:38,cultura:39,"assistencia-social":40,indigena:41,"igualdade-racial":42}
A.d7Q=new D.a4(A.dfJ,[2592,1338,1237,1200,1146,1126,1074,998,909,853,768,659,550,538,464,417,413,391,379,326,316,219,165,163,161,155,152,152,145,131,130,128,122,119,118,113,105,105,102,70,69,68,65],D.G("a4<c,p>"))
A.dgs={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.Rz=new D.a4(A.dgs,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.l)
A.cb1=x([Ag.ayq,C.bC,A9.Pv],y.p)
A.dOY=new D.dl(C.a9,C.d,C.F,C.i,null,C.j,null,0,A.cb1,null)
A.dVA=new D.aa(null,120,null,null)
A.dVU=new M.dh(A.dVA,null)
A.e3X=new D.t(!0,C.f,null,null,null,null,22,C.al,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dSL=new D.eW(C.cH,C.dZ,4)
A.caj=x([A.dSL],D.G("o<eW>"))
A.ecj=new D.t(!0,C.f,null,null,null,null,15,C.T,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.caj,null,null,null)
A.ee3=new D.t(!0,C.f,null,null,null,null,22,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eh8=new D.H("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ejf=new D.H("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.emC=new D.H("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.en8=new D.H("P\xedlulas em breve",null,Ak.wI,null,null,null,null,null,null,null,null)
A.eoM=new D.H("Metas",null,null,null,null,null,null,null,null,null,null)
A.esi=new D.H("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.est=new D.H("Nenhuma lei encontrada",null,Aj.cK,null,null,null,null,null,null,null,null)
A.fle=new D.z("voltar-topo-pilulas",y.O)})();(function staticFields(){$.faz=function(){var x=y.N
return D.K(x,x)}()
$.edb=20451
$.b5a=D.K(y.N,y.x)
$.eq4=D.K(y.N,D.G("a9<N<cu>>"))
$.eq5=D.ar(y.N)
$.dvb=D.K(y.N,y.D)
$.e9m=!1
$.epT=null
$.e9H=null})();(function lazyInitializers(){var x=a.lazy
x($,"fbg","eCe",()=>D.ca(A.d7Q,y.N,y.S))
x($,"f5T","VG",()=>{var w=y.N
return D.ca(A.GV,w,w)})})()};
(a=>{a["sAl/3bqCwgOZSDQHUCTn1uumhjc="]=a.current})($__dart_deferred_initializers__);