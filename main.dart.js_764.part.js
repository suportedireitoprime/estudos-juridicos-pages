((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,G,Q,R,H,S,T,U,V,W,X,Y,F,Z,I,A_,A0,A1,A2,A3,A4,A5,K,B={
Vi(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
eGv(d,e,f,g,h){return new B.mU(f,d,h,g,e)},
eGx(d){return B.eGw(d)},
eGw(d){var x,w,v=new B.ba7(),u=J.Q(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Vi(t==null?u.h(d,"numero_artigo"):t)
x=B.Vi(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mU(t,x,B.Vi(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eM5(d,e,f,g,h,i){return new B.rk(e,f,g,i,h,d)},
ey1(d){var x=C.b.cF(d,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.V("[\xba\xb0]",!0,!1,!1,!1)
return C.b.p(A.a4(x,w,""))},
f76(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.eEv().hg(0,d),x=new A.o0(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
u=A.a4(u,t,"")
t=A.V("\\.+$$",!0,!1,!1,!1)
s=A.a4(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
ezF(d,e){var x,w,v,u,t,s=A.V("art(?:igo)?\\.?\\s*"+A.Aj(e)+"[\xba\xb0]?",!1,!1,!1,!1).bq(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcX(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
fa3(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.J(b6,y.J),b8=A.J(b6,b6)
if(c1)for(x=D.H1.gc3(D.H1),x=x.gT(x);x.t();){w=x.gC(x)
v=w.a
u=A.eS(v,b4,b4)<=9?"\xba":""
w=w.b
b7.n(0,v,new B.mU("Art. "+v+u,w,w,C.t,C.t))
b8.n(0,v,b7.h(0,v).a)}for(x=J.af(b9);x.t();){w=x.gC(x)
v=w.a
u=A.V(b5,!1,!1,!1,!1)
u=A.h2(v,u,"",0)
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.p(A.a4(u,t,""))
if(s.length!==0){u=A.V("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.n(0,s,w)
b8.n(0,s,C.b.R(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.ey1(c0)
p=A.a([],y.S)
o=A.ar(b6)
for(x=new A.ff(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.V(b5,!1,!1,!1,!1)
t=A.h2(t,n,"",0)
n=A.V("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.p(A.a4(t,n,""))
for(u=B.f76(new A.X(A.a([u.c,u.b],w),new B.e2y(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.L)(u),++l){k=u[l]
if(k!==m&&b7.W(0,k)){p.push(new B.I9(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cq1[l]
if(!C.c.aO(p,new B.e2z(j)))p.push(new B.I9(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.ar(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.L)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.H1.gcb(D.H1))
else i.v(0,o)
g=new B.e2E()
u=i.$ti.i("X<1>")
f=A.I(new A.X(i,b7.gjE(b7),u),u.i("N.E"))
C.c.bi(f,g)
u=y.O
t=u.i("N.E")
if(x)e=A.I(new A.X(p,new B.e2A(i),u),t)
else e=A.I(new A.X(p,new B.e2B(q),u),t)
d=new B.e2F(b8,q)
a0=A.a([],y.n)
if(v&&b7.W(0,q)){x=A.ar(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.L)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.ar(b6)
for(l=0;l<e.length;e.length===u||(0,A.L)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nM(0,v)
a1=A.I(u,A.M(u).c)
C.c.bi(a1,g)
u=x.c6(v)
a2=A.I(u,A.M(u).c)
C.c.bi(a2,g)
x=v.c6(x)
a3=A.I(x,A.M(x).c)
C.c.bi(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.e2x(new B.e2I(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.k.eu(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.q(C.m.a3(a5,a4)*160+20,C.m.hF(a5,a4)*80+20)))}a6=new B.e2G()
a7=A.J(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.L)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gT(e),n=new A.jx(t,new B.e2C(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.euM(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.ezF(a6.$1(a9),a8)}u.push(new B.a8j(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gT(e),a9=new A.jx(n,new B.e2D(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.euM(b3==null?"":b3)}b0=b0.c
t.push(new B.a8j(b1,b2,b3,b0.length!==0?b0:B.ezF(a6.$1(w),b1)))}a7.n(0,a8,new B.azN(a8,v,u,t))}return new B.bqO(a0,e,a7)},
euM(d){return new A.ab(A.a(d.split("\n"),y.s),new B.dU3(),y.e).eW(0,new B.dU4(),new B.dU5())},
b6Y(d){return B.f56(d)},
f56(d){var x=0,w=A.m(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$b6Y=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.QN
x=1
break}m=$.b3().b
m===$&&A.e()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a1(d).ar(0,"numero,caput,texto,paragrafos,incisos").cP(q,q+999).aw(0,C.et),$async$b6Y)
case 10:p=f
o=J.du(p,m)
l=o
J.ea(r,new A.ab(l,B.eev(),A.fk(l).i("ab<b6.E,mU>")))
if(J.al(o)<1000){x=9
break}case 8:q+=1000
x=7
break
case 9:v=r
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
x=11
return A.b(s.a1(d).ar(0,"*").c0(500).aw(0,C.et),$async$b6Y)
case 11:p=f
n=p
m=J.du(n,y.P)
l=A.M(m).i("ab<b6.E,mU>")
m=A.I(new A.ab(m,B.eev(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6Y,w)},
eRV(d,e,f,g,h){return new B.Lv(f,h,g,d,e,null)},
ey7(d){var x,w,v=A.a([],y.a)
for(x=A.a5(d).i("X<1>"),w=0;w<5;++w)C.c.v(v,new A.X(d,new B.e3p(D.ag0[w]),x))
return v},
eKh(d){var x,w
if(d instanceof A.wt){x=d.b
if(y.f.b(x)&&J.t(x,"error")!=null)return A.n(J.t(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.F7)return d.a
return C.b.cF(A.n(d),"Bad state: ","")},
blK(d){return B.eKd(d)},
eKd(d){var x=0,w=A.m(y.C),v,u,t,s,r,q,p,o
var $async$blK=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a1(t).ar(0,"numero,caput,texto,incisos,paragrafos").cP(r,r+999).aw(0,C.et),$async$blK)
case 6:q=o.du(f,s)
C.c.v(u,new A.ab(q,B.eev(),A.M(q).i("ab<b6.E,mU>")).bI(0,new B.blL()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blK,w)},
blM(d){return B.eKe(d)},
eKe(d){var x=0,w=A.m(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$blM=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.b3().b
n===$&&A.e()
u=y.N
t=y.B
s=A.J(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.fW("contar_cache_por_lei",A.a7(["p_tabela",d.e],u,t),t).aw(0,C.et),$async$blM)
case 3:m,t=l.du(k.a(f),y.P),n=A.M(t),t=new A.b8(t,t.gD(t),n.i("b8<b6.E>")),n=n.i("b6.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.Q(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.p(J.a0(q))
if(q==null)q=""
s.n(0,q,r.b(o)?J.bI(o,new B.blN(),u).dn(0):A.ar(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blM,w)},
blO(d,e,f,g){return B.eKf(d,e,f,g)},
eKf(d,e,f,g){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$blO=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:q=$.b3().b
q===$&&A.e()
u=q.gaP().e.a
if(u==null)throw A.y(A.aW("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.e()
t=y.N
s=A.a7(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.ky("assistente-juridica",A.a7(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aw(0,P.MX),$async$blO)
case 3:r=i.a
if(y.f.b(r)){q=J.Q(r)
if(q.h(r,"error")!=null)throw A.y(A.aW(A.n(q.h(r,"error"))))
v=B.Vi(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blO,w)},
blP(d,e,f,g){return B.eKg(d,e,f,g)},
eKg(d,e,f,g){var x=0,w=A.m(y.H),v,u
var $async$blP=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&A.e()
v=y.N
x=2
return A.b(u.a1("artigo_ai_cache").eP(0,A.a7(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aw(0,C.et),$async$blP)
case 2:return A.k(null,w)}})
return A.l($async$blP,w)},
eRO(d){return new B.Lq(d,null)},
mU:function mU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ba7:function ba7(){},
ba8:function ba8(){},
ba9:function ba9(){},
rk:function rk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BU:function BU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I9:function I9(d,e,f){this.a=d
this.b=e
this.c=f},
hN:function hN(d,e,f){this.a=d
this.b=e
this.c=f},
a8j:function a8j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
azN:function azN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bqO:function bqO(d,e,f){this.a=d
this.b=e
this.c=f},
e2y:function e2y(){},
e2z:function e2z(d){this.a=d},
e2E:function e2E(){},
e2A:function e2A(d){this.a=d},
e2B:function e2B(d){this.a=d},
e2F:function e2F(d,e){this.a=d
this.b=e},
e2I:function e2I(d){this.a=d},
e2x:function e2x(d,e,f){this.a=d
this.b=e
this.c=f},
e2G:function e2G(){},
e2H:function e2H(){},
e2C:function e2C(d){this.a=d},
e2D:function e2D(d){this.a=d},
dU3:function dU3(){},
dU4:function dU4(){},
dU5:function dU5(){},
aiG:function aiG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c6U:function c6U(d){this.a=d},
Lv:function Lv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aq2:function aq2(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.ct$=d
_.aD$=e
_.c=_.a=null},
dfu:function dfu(d,e){this.a=d
this.b=e},
dfv:function dfv(d,e,f){this.a=d
this.b=e
this.c=f},
dfw:function dfw(d){this.a=d},
dfr:function dfr(d,e){this.a=d
this.b=e},
dfs:function dfs(d){this.a=d},
dft:function dft(d){this.a=d},
dfq:function dfq(d){this.a=d},
dfA:function dfA(){},
dfB:function dfB(){},
dfz:function dfz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfC:function dfC(d,e){this.a=d
this.b=e},
dfx:function dfx(d,e,f){this.a=d
this.b=e
this.c=f},
dfy:function dfy(d,e){this.a=d
this.b=e},
aW3:function aW3(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
TQ:function TQ(d,e){this.c=d
this.a=e},
aS4:function aS4(){this.d="citado-por"
this.c=this.a=null},
clm:function clm(d){this.a=d},
cll:function cll(d,e){this.a=d
this.b=e},
clk:function clk(d,e){this.a=d
this.b=e},
arE:function arE(d,e){this.c=d
this.a=e},
e3p:function e3p(d){this.a=d},
abC:function abC(d,e,f){this.a=d
this.b=e
this.c=f},
IO:function IO(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
aAL:function aAL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
blQ:function blQ(){},
blR:function blR(d){this.a=d},
blS:function blS(d){this.a=d},
blT:function blT(){},
blL:function blL(){},
blN:function blN(){},
Lq:function Lq(d,e){this.c=d
this.a=e},
b1j:function b1j(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
ddm:function ddm(d,e){this.a=d
this.b=e},
ddg:function ddg(d){this.a=d},
ddi:function ddi(d,e){this.a=d
this.b=e},
ddf:function ddf(d,e){this.a=d
this.b=e},
dde:function dde(){},
ddh:function ddh(d){this.a=d},
ddj:function ddj(d){this.a=d},
ddk:function ddk(d,e){this.a=d
this.b=e},
ddl:function ddl(d){this.a=d},
ddb:function ddb(){},
ddc:function ddc(d,e,f){this.a=d
this.b=e
this.c=f},
dda:function dda(d,e,f){this.a=d
this.b=e
this.c=f},
ddd:function ddd(d,e,f){this.a=d
this.b=e
this.c=f},
dd9:function dd9(d,e,f){this.a=d
this.b=e
this.c=f},
au0:function au0(){},
bsW(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.an(0,e)
w=f.an(0,e)
return e.ak(0,w.p_(A.aH(x.uc(w)/t,0,1)))},
eLJ(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.an(0,q),o=e.b,n=o.an(0,q),m=e.d,l=m.an(0,q),k=p.uc(n),j=n.uc(n),i=p.uc(l),h=l.uc(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bsW(d,q,o),B.bsW(d,o,x),B.bsW(d,x,m),B.bsW(d,m,q)]
v=A.eq()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bs()},
etL(d,e,f){return Math.log(f/d)/Math.log(e/100)},
evx(d,e){var x,w,v,u,t,s,r=new A.d8(new Float64Array(16))
r.bZ(d)
r.kY(r)
x=e.a
w=e.b
v=new A.dX(new Float64Array(3))
v.ey(x,w,0)
v=r.ld(v)
u=e.c
t=new A.dX(new Float64Array(3))
t.ey(u,w,0)
t=r.ld(t)
w=e.d
s=new A.dX(new Float64Array(3))
s.ey(u,w,0)
s=r.ld(s)
u=new A.dX(new Float64Array(3))
u.ey(x,w,0)
u=r.ld(u)
x=new A.dX(new Float64Array(3))
x.bZ(v)
w=new A.dX(new Float64Array(3))
w.bZ(t)
v=new A.dX(new Float64Array(3))
v.bZ(s)
t=new A.dX(new Float64Array(3))
t.bZ(u)
return new F.R2(x,w,v,t)},
ety(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.G,w=0;w<4;++w){v=r[w]
u=B.eLJ(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.q(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.q(x.a,t)}return B.edq(x)},
edq(d){return new A.q(A.e_e(C.k.aZ(d.a,9)),A.e_e(C.k.aZ(d.b,9)))},
f_S(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.a9:C.C},
PT:function PT(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aly:function aly(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eF$=f
_.bY$=g
_.c=_.a=null},
csD:function csD(){},
aTr:function aTr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
al5:function al5(d,e){this.a=d
this.b=e},
at2:function at2(){}},D,A6,A7,E,A8,A9,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[816]
M=c[623]
N=c[569]
O=c[748]
P=c[821]
G=c[640]
Q=c[637]
R=c[820]
H=c[319]
S=c[819]
T=c[387]
U=c[398]
V=c[635]
W=c[397]
X=c[362]
Y=c[817]
F=c[111]
Z=c[815]
I=c[110]
A_=c[812]
A0=c[586]
A1=c[645]
A2=c[383]
A3=c[818]
A4=c[394]
A5=c[467]
K=c[648]
B=a.updateHolder(c[6],B)
D=c[810]
A6=c[814]
A7=c[813]
E=c[333]
A8=c[763]
A9=c[336]
Aa=c[339]
Ab=c[785]
Ac=c[499]
Ad=c[626]
Ae=c[811]
B.mU.prototype={}
B.rk.prototype={}
B.BU.prototype={}
B.I9.prototype={}
B.hN.prototype={}
B.a8j.prototype={}
B.azN.prototype={}
B.bqO.prototype={}
B.aiG.prototype={
A(d){var x=null,w=A.a1(new A.bM(C.a2,x,x,new A.dN(new B.c6U(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.y,x,x,Aa.AO,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.y,x,x,C.by,C.I,x,x))
u=A.x(u,C.i,x,C.ap,C.e,0,C.j)
t=this.e
return A.w(x,A.ck(!1,new A.b7(C.i7,new A.B(C.ci,A.G(A.a([w,new A.bU(1,C.ar,u,x),A.a1(new A.bM(C.aE,x,x,t==null?W.oe:t,x),1)],v),C.i,x,C.d,C.e,0,x),x),x),C.W,!0),C.h,x,x,A9.la,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Lv.prototype={
J(){return new B.aq2(null,null)}}
B.aq2.prototype={
gQJ(){var x,w=this,v=w.w
if(v===$){x=A.bJ(null,A5.di,null,1,null,w)
w.w!==$&&A.aX()
w.w=x
v=x}return v},
aNG(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gQJ()
x.aR(0)
w=x.x
w===$&&A.e()
if(w===0)x.sB(0,0.25)}else{x=v.gQJ()
w=x.r
if(!(w!=null&&w.a!=null))x.hS(0)}},
aNF(){return this.aNG(null)},
aj(){var x,w=this
w.b6()
x=w.c
x.toString
w.y=A.ne(x).a
x=w.c
x.toString
w.z=A.ad(x,C.al,y.w).w.ax
w.aNF()},
a2(){this.a7()
this.QI()},
m(){this.gQJ().m()
this.bbn()},
QI(){return this.bmB()},
bmB(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$QI=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bi(),$async$QI)
case 3:j=e
if(s.c!=null)s.l(new B.dfu(s,j))
r=s.a
q=r.r
if(q==null)q=D.QN
k.a=q
p=r.c
r=r.f
o=C.b.p(p==null?"":p).toUpperCase()
n=A.be(B.ey1(r==null?"":r),null)
m=(o==="CP"||o==="CODIGO_PENAL")&&n!=null&&n>=1&&n<=20
r=!1
if(!m)if(q.length<=1){r=s.a.d
r=r==null?null:r.length!==0
r=r===!0}x=r?4:5
break
case 4:u=7
r=s.a
r=r.d
r.toString
h=k
x=10
return A.b(B.b6Y(r),$async$QI)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.QN
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.dfv(k,s,m))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$QI,w)},
Qh(){var x=0,w=A.m(y.H),v=this
var $async$Qh=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.l(new B.dfw(v))
x=3
return A.b(A.bi(),$async$Qh)
case 3:x=2
return A.b(e.aN("String","grafo-banner-dismissed","1"),$async$Qh)
case 2:return A.k(null,w)}})
return A.l($async$Qh,w)},
be1(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.dfr(x,d))
v=x.c
v.toString
A.dL(C.K,C.D.j(0.3),new B.dfs(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).eQ(new B.dft(x))},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e,j=k==null,i=!j,h=l
if(i)for(x=k.a,w=x.length,v=0;v<w;++v){u=x[v]
if(u.d){h=u
break}}t=h==null?l:h.b
x=t==null
if(!x){j=j?l:k.b.length===0
s=j===!0}else s=!1
j=m.a.e
if((j==null?l:j.length!==0)===!0)j=x?j:A.n(j)+" \xb7 "+t
else j=x?"Artigos conectados":t
if(i&&k.a.length!==0){w=C.b3.j(0.6)
r=A.r(999)
q=k.b.length
w=A.w(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.u(w,l,l,r,l,l,C.l),l,l,l,l,C.fr,l,l,l)}else w=l
r=y.p
w=A.a([new B.aiG("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ai(C.o.j(0.2),1)
p=A.r(12)
o=A.a1(A.eP(A.bE(x?D.ctI:A.a([A.bE(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.e1f,D.e18,D.e1l,D.e0I],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.e6Q,l),1)
n=C.b3.j(0.6)
w.push(A.w(l,A.G(A.a([D.bvw,C.U,o,A.b4(!1,C.H,!0,l,A.aG(!1,l,!0,D.dXh,C.b8,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbuK(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b8,l,l,C.T)],r),C.n,l,C.d,C.e,0,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.l),l,l,l,O.ym,C.bf,l,l,l))}if(m.d)j=C.hQ
else if(!i||k.a.length===0||s)j=new A.B(Ae.a1V,A.x(A.a([D.bwV,C.z,D.eh9,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,A_.ayg,C.I,l,l)],r),C.i,l,C.ap,C.e,0,C.j),l)
else{j=A.a([A.cM(0,m.bFU(k),l,0,0,0)],r)
if(m.r==null){i=C.x.j(0.9)
r=A.ai(C.a0.j(0.5),1)
q=A.r(999)
j.push(A.ba(l,A.aO(A.w(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.l),l,l,l,l,Ac.Ns,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aL(C.Q,l,C.X,C.u,j,l)}w.push(A.a1(j,1))
return A.bB(l,C.L,A.x(w,C.i,l,C.d,C.e,0,C.j),l,l,l)},
bFU(d){var x=d.a,w=A.a5(x).i("ab<1,O>")
return A.db(new B.dfz(this,new A.ab(x,new B.dfA(),w).i5(0,C.m1)+180,new A.ab(x,new B.dfB(),w).i5(0,C.m1)+100,d))}}
B.aW3.prototype={
ah(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.as()
x=A.aD()
x.r=C.a0.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aX(new A.q(u,t),1,x)
$.as()
s=A.aD()
s.r=C.o.gB(0)
s.c=2
s.b=C.aB
r=A.aD()
r.r=C.o.gB(0)
for(w=this.b,v=w.length,q=y.v,p=-this.d*13,o=this.c,n=0;n<w.length;w.length===v||(0,A.L)(w),++n){m=w[n]
l=o.h(0,m.a)
k=o.h(0,m.b)
if(l==null||k==null)continue
j=k.a
i=l.a
h=j-i
g=k.b
f=l.b
e=g-f
d=Math.sqrt(h*h+e*e)
if(d===0)continue
h/=d
e/=d
j-=h*42
g-=e*42
for(a0=d-42,a1=p;a1<a0;){a2=Math.max(a1,0)
a3=Math.min(a1+7,a0)
if(a3>a2)a5.bR(new A.q(i+h*a2,f+e*a2),new A.q(i+h*a3,f+e*a3),s)
a1+=13}i=$.as()
f=A.a([],q)
a4=new A.bj(i.r,C.a7,null,null,f)
f.push(new A.c6(j,g))
a4.bE()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.aY(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.bw(a0)
a4.bE()
j=new A.aY(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.bw(i)
a4.bE()
j=new A.dk()
f.push(j)
i=a4.f
if(i!=null)j.bw(i)
a4.bE()
a5.b0(a4,r)}},
bl(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.TQ.prototype={
J(){return new B.aS4()}}
B.aS4.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,C.Y,y.w).w,p=A.w(s,s,C.h,s,s,new A.u(C.a6.j(0.2),s,s,A.r(999),s,s,C.l),s,4,s,V.yc,s,s,s,40),o=A.a1(A.d(r.b,s,1,C.y,s,s,D.e37,s,s,s),1),n=C.b3.j(0.6),m=y.p
n=A.G(A.a([o,A.b4(!1,C.H,!0,s,A.aG(!1,s,!0,D.dXp,C.b8,!0,s,s,s,s,s,s,s,s,s,s,s,new B.clm(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b8,s,s,C.T)],m),C.i,s,C.d,C.e,0,s)
o=r.c
x=r.d
w=A.G(A.a([t.ax2("citado-por","\xc9 citado por",o.length),C.bG,t.ax2("cita","Cita",x.length)],m),C.i,s,C.d,C.e,0,s)
if(t.d==="citado-por")if(o.length===0)o=D.cEa
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.L)(o),++u)C.c.v(x,A.a([t.aAB(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cyc
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.L)(x),++u)C.c.v(o,A.a([t.aAB(x[u],!1),C.z],m))}return A.w(s,A.x(A.a([p,new A.B(D.b8b,n,s),new A.B(A7.a1D,w,s),A.a1(A.by(!0,s,o,s,s,D.b83,s,s,C.C,!1),1)],m),C.i,s,C.d,C.e,0,C.j),C.h,s,s,A6.XT,s,q.a.b*0.8,s,s,s,s,s,s)},
ax2(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.b3.j(0.5),u=A.r(12),t=A.r(12),s=f>0?" ("+f+")":""
return A.a1(A.b4(!1,C.H,!0,u,A.aG(!1,t,!0,new A.B(A4.k3,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a6,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.cll(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.T),1)},
aAB(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.b3.j(0.4):C.o.j(0.1),p=A.ai(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.r(12),n=e?C.ml:C.kL,m=d.b,l=y.p
n=A.a([A.G(A.a([A.an(n,e?C.a6:C.o,s,s,s,14),C.N,A.d(m,s,s,s,s,s,E.ho,s,s,s)],l),C.i,s,C.d,C.e,0,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ai(C.a0.j(0.3),1)
u=A.r(8)
C.c.v(n,A.a([C.z,A.w(s,A.x(A.a([D.ejk,C.aa,this.bXk(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.u(w,s,v,u,s,s,C.l),s,s,s,C.DW,Z.a23,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ai(C.o.j(0.1),1)
v=A.r(8)
u=y.R
t=r.b
n.push(A.w(s,A.x(A.a([D.epl,C.aa,A.eP(e?A.bE(A.a([D.awv,A.bE(s,s,s,s,s,s,s,s,s,C.bl,m),D.e0S,A.bE(s,s,s,s,s,s,s,s,s,C.bl,t),A.bE(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bE(A.a([D.awv,A.bE(s,s,s,s,s,s,s,s,s,C.bl,t),D.e1u,A.bE(s,s,s,s,s,s,s,s,s,C.bl,m),A.bE(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.e3M,s)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.u(x,s,w,v,s,s,C.l),s,s,s,C.DW,C.pb,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.DW,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.e4B,s,s,s),s))
return A.w(s,A.x(n,C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.u(q,s,p,o,s,s,C.l),s,s,s,s,C.bf,s,s,s)},
bXk(d,e){var x,w,v,u,t,s,r,q=null,p=A.V("(art(?:igo)?\\.?\\s*"+A.Aj(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.hg(0,d),x=new A.o0(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bq(r,q,q,C.a4,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bq(t,q,q,C.a4,q,q,q,q,q,q,D.e5P))}if(v<d.length)o.push(A.bE(q,q,q,q,q,q,q,q,q,q,C.b.az(d,v)))
return A.eP(A.bE(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.eaa,q)}}
B.arE.prototype={
A(d){var x=null
return new A.B(T.kG,A.d(this.c,x,x,x,x,x,C.f8,C.I,x,x),x)}}
B.abC.prototype={}
B.IO.prototype={
u4(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.IO(w,v,u,t,s,r,q,x.w,p,o,n,m)},
c39(d,e){var x=null
return this.u4(x,x,x,d,x,e,x,x,x,x,x)},
aT1(d){var x=null
return this.u4(x,d,x,x,x,x,x,x,x,x,x)},
c3b(d,e){var x=null
return this.u4(x,x,x,x,x,x,x,x,d,x,e)},
c38(d,e){var x=null
return this.u4(d,x,x,x,x,x,x,x,e,x,x)},
c2X(d){var x=null
return this.u4(x,x,d,x,x,x,x,x,x,x,x)},
c33(d){var x=null
return this.u4(x,x,x,x,x,x,x,d,x,x,x)},
c2Z(d){var x=null
return this.u4(x,x,x,x,d,x,x,x,x,x,x)},
c3a(d,e){var x=null
return this.u4(x,x,x,d,x,x,x,x,x,e,x)},
c31(d){var x=null
return this.u4(x,x,x,x,x,x,d,x,x,x,x)},
c35(d){var x=null
return this.u4(x,x,x,x,x,x,x,x,x,d,x)}}
B.aAL.prototype={
IT(d,e){var x,w,v,u=new A.aF(Date.now(),0,!1),t=new B.blQ(),s=A.n(t.$1(A.jU(u))),r=A.n(t.$1(A.lx(u)))
t=A.n(t.$1(A.C8(u)))
x=this.f
w=x.a
v=A.I(w.Q,y.K)
v.push(new B.abC(s+":"+r+":"+t,d,e))
x.sB(0,w.c31(v))},
Rz(d){return this.IT(d,"info")},
i4(){this.r=!0
var x=this.f
x.sB(0,x.a.c35(!1))
this.Rz("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
Aj(d,e){return this.ca0(d,e)},
ca0(b8,b9){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$Aj=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ey7(b8)
g=A.a5(h).i("X<1>")
f=A.I(new A.X(h,new B.blR(b9),g),g.i("N.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.IO(!0,"","","",0,0,0,h,0,0,0,D.adt))
s.Rz("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("N.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.c39(a6,r.b+" ("+r.c+")"))
s.Rz("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$Aj)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.IT("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aT1(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.J(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$Aj)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Rz("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.c3b(0,J.al(q)))
a9=0
case 16:if(!(a9<J.al(q))){x=17
break}if(s.r){x=17
break}o=J.t(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.c38(n,a9))
b0=J.t(p,n)
b1=A.I(new A.X(D.ccF,new B.blS(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.c2X(a7.y+1))
s.IT("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.c33(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.E(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ea(k,o.e)
J.ea(k,o.d)
b3=k
l=new A.X(b3,new B.blT(),A.a5(b3).i("X<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$Aj)
case 25:j=c1
if(J.xW(j).length===0){b3=A.aW("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$Aj)
case 26:b3=b4.a
b4.sB(0,b3.c2Z(b3.x+1))
s.IT("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a2(b7)
b3=b4.a
b4.sB(0,b3.aT1(b3.z+1))
s.IT("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.eKh(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.hh(C.lm,null,h),$async$Aj)
case 27:case 19:b1.length===a7||(0,A.L)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.IT("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.c3a(a7,!1))
s.Rz("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Aj,w)}}
B.Lq.prototype={
J(){return new B.b1j(A.ar(y.N),A.iD(0,!0,null,null))}}
B.b1j.prototype={
gaxT(){var x,w
this.a.toString
x=null
w=$.b3().b
w===$&&A.e()
w=w.gaP().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.uf(x)},
m(){this.e.m()
this.a_()},
A(d){var x,w=null,v=B.ey7(this.a.c)
this.a.toString
x=$.e6q()
return A.bB(w,C.L,A.x(A.a([D.fqE,A.a1(new A.es(x.f,new B.ddm(this,v),w,w,y.m),1)],y.p),C.i,w,C.d,C.e,0,C.j),w,w,w)},
bxG(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.ba
x=A.a5(e).i("ab<1,c>")
w=A.I(new A.ab(e,new B.ddb(),x),x.i("at.E"))
x=k.d
v=new A.X(w,x.gdW(x),A.a5(w).i("X<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ai(C.a0,1)
r=A.r(8)
q=C.b3.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aG(!1,j,!0,A.w(j,A.G(A.a([k.blC(p),C.U,A.d(d,j,j,j,j,j,E.ho,j,j,j),C.bJ,A.d(""+v+"/"+w.length,j,j,j,j,j,C.by,j,j,j)],o),C.i,j,C.d,C.e,0,j),C.h,q,j,j,j,j,j,j,A2.ef,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.ddc(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b4i)
m=I.e7O(C.o,C.f,C.o2,j,C.tM,!0,x.k(0,e[n].a),C.dH)
l=e[n]
p.push(A.aG(!1,j,!0,new A.B(A1.jw,A.G(A.a([new A.aa(16,16,m,j),C.U,A.w(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.ac),j,8,j,j,j,j,j,8),C.U,new A.aR(1,C.O,A.d(l.b,j,1,C.y,j,j,M.lS,j,j,j),j),C.U,A.d(l.c,j,j,j,j,j,D.e5r,j,j,j)],o),C.i,j,C.d,C.e,0,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.ddd(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.w(j,A.x(q,C.i,j,C.d,C.e,0,C.j),C.a1,j,j,new A.u(C.x,j,s,r,j,j,C.l),j,j,j,j,j,j,j,j)},
blC(d){return new A.aa(16,16,I.e7O(C.o,C.f,C.o2,null,C.tM,!0,d,C.dH),null)},
agf(d,e,f,g){var x=null,w=A.ai(C.a0,1),v=A.r(8)
return A.a1(A.w(x,A.x(A.a([A.an(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.J6,x,x,x),A.d(g,x,x,x,x,x,C.by,x,x,x)],y.p),C.i,x,C.d,C.e,0,C.j),C.h,x,x,new A.u(C.x,x,w,v,x,x,C.l),x,x,x,x,C.bf,x,x,x),1)},
azg(d,e,f){var x=null,w=y.p
return A.x(A.a([A.G(A.a([A.d(d,x,x,x,x,x,C.by,x,x,x),A.d(e,x,x,x,x,x,C.by,x,x,x)],w),C.i,x,C.ew,C.e,0,x),C.aa,A.dU(A.r(999),A.fZ(C.b3,x,C.o,x,8,C.k.K(f,0,1),x),C.a1,x)],w),C.i,x,C.d,C.e,0,C.j)}}
B.au0.prototype={
m(){var x=this,w=x.aD$
if(w!=null)w.U(0,x.gd3())
x.aD$=null
x.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
B.PT.prototype={
J(){var x=null,w=y.z
return new B.aly(new A.ci(x,w),new A.ci(x,w),x,x)}}
B.aly.prototype={
ges(){var x=this.d
if(x===$){this.a.toString
x=F.eTs()
this.d=x}return x},
ga_P(){var x,w=$.aM.b_$.x.h(0,this.e).gaC()
w.toString
x=y.x.a(w).gO(0)
return this.a.f.Ah(new A.ac(0,0,0+x.a,0+x.b))},
ga6p(){var x=$.aM.b_$.x.h(0,this.f).gaC()
x.toString
x=y.x.a(x).gO(0)
return new A.ac(0,0,0+x.a,0+x.b)},
IX(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.G)){x=new A.d8(new Float64Array(16))
x.bZ(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.d8(new Float64Array(16))
w.bZ(a0)
w.dH(a1.a,a1.b,0,1)
v=B.evx(w,d.ga6p())
if(d.ga_P().gaa5(0))return w
x=d.ga_P()
u=d.ay
t=A.hE()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dH(q/2,o/2,0,1)
t.qa(u)
t.dH(-q/2,-o/2,0,1)
u=new A.dX(new Float64Array(3))
u.ey(r,x,0)
u=t.ld(u)
q=new A.dX(new Float64Array(3))
q.ey(s,x,0)
q=t.ld(q)
x=new A.dX(new Float64Array(3))
x.ey(s,p,0)
x=t.ld(x)
s=new A.dX(new Float64Array(3))
s.ey(r,p,0)
s=t.ld(s)
r=new Float64Array(3)
new A.dX(r).bZ(u)
u=new Float64Array(3)
new A.dX(u).bZ(q)
q=new Float64Array(3)
new A.dX(q).bZ(x)
x=new Float64Array(3)
new A.dX(x).bZ(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new A.dX(new Float64Array(3))
x.ey(m,l,0)
u=new A.dX(new Float64Array(3))
u.ey(k,l,0)
s=new A.dX(new Float64Array(3))
s.ey(k,j,0)
r=new A.dX(new Float64Array(3))
r.ey(m,j,0)
q=new A.dX(new Float64Array(3))
q.bZ(x)
x=new A.dX(new Float64Array(3))
x.bZ(u)
u=new A.dX(new Float64Array(3))
u.bZ(s)
s=new A.dX(new Float64Array(3))
s.bZ(r)
i=new F.R2(q,x,u,s)
h=B.ety(i,v)
if(h.u(0,C.G))return w
x=w.Bb().a
u=x[0]
x=x[1]
g=a0.nZ()
u-=h.a*g
x-=h.b*g
f=new A.d8(new Float64Array(16))
f.bZ(a0)
s=new A.dX(new Float64Array(3))
s.ey(u,x,0)
f.Ni(s)
e=B.ety(i,B.evx(f,d.ga6p()))
if(e.u(0,C.G))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.d8(new Float64Array(16))
x.bZ(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.d8(new Float64Array(16))
s.bZ(a0)
r=new A.dX(new Float64Array(3))
r.ey(u,x,0)
s.Ni(r)
return s},
ak_(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.d8(new Float64Array(16))
x.bZ(d)
return x}w=q.ges().a.nZ()
x=q.ga6p()
v=q.ga_P()
u=q.ga6p()
t=q.ga_P()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aH(s,t.ax,t.at)/w
x=new A.d8(new Float64Array(16))
x.bZ(d)
x.ko(r,r,r,1)
return x},
bHp(d,e,f){var x,w,v,u
if(e===0){x=new A.d8(new Float64Array(16))
x.bZ(d)
return x}w=this.ges().n7(f)
x=new A.d8(new Float64Array(16))
x.bZ(d)
v=w.a
u=w.b
x.dH(v,u,0,1)
x.qa(-e)
x.dH(-v,-u,0,1)
return x},
a1Z(d){var x
A:{x=!0
if(D.ftu===d){x=!1
break A}if(D.JT===d){this.a.toString
break A}if(D.Bq===d||d==null){this.a.toString
break A}x=null}return x},
aF_(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.JT
else return D.Bq},
bKe(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.U(0,v.ga2n())
v.r=null}x=v.z
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.U(0,v.ga2t())
v.w=null}v.Q=v.ch=null
v.at=v.ges().a.nZ()
v.as=v.ges().n7(d.b)
v.ax=v.ay},
bKg(d){var x,w,v,u,t,s,r=this,q=r.ges().a.nZ(),p=r.x=d.c,o=r.ges().n7(p),n=r.ch
if(n===D.Bq)n=r.ch=r.aF_(d)
else if(n==null){n=r.aF_(d)
r.ch=n}if(!r.a1Z(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ges().sB(0,r.ak_(r.ges().a,n*d.d/q))
x=r.ges().n7(p)
n=r.ges()
w=r.ges().a
v=r.as
v.toString
n.sB(0,r.IX(w,x.an(0,v)))
u=r.ges().n7(p)
p=r.as
p.toString
if(!B.edq(p).u(0,B.edq(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ges().sB(0,r.bHp(r.ges().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.f_S(n,o)}n=r.as
n.toString
s=o.an(0,n)
r.ges().sB(0,r.IX(r.ges().a,s))
r.as=r.ges().n7(p)
break}r.a.toString},
bKc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.U(0,l.ga2n())
x=l.w
if(x!=null)x.a.U(0,l.ga2t())
x=l.y
x===$&&A.e()
x.sB(0,x.a)
x=l.z
x===$&&A.e()
x.sB(0,x.a)
x=l.ch
if(!l.a1Z(x)){l.Q=null
return}A:{if(D.Bq===x){x=d.a.a
if(x.gdz()<50){l.Q=null
return}w=l.ges().a.Bb().a
v=w[0]
w=w[1]
l.a.toString
u=A.Y8(0.0000135,v,x.a,0)
l.a.toString
t=A.Y8(0.0000135,w,x.b,0)
x=x.gdz()
l.a.toString
s=B.etL(x,0.0000135,10)
x=u.gA9()
r=t.gA9()
q=y.L
p=q.i("hp<br.T>")
o=l.y
l.r=new A.aZ(o,new A.hp(new A.hl(C.nc),new A.aN(new A.q(v,w),new A.q(x,r),q),p),p.i("aZ<br.T>"))
o.e=A.cL(0,0,C.k.a6(s*1000),0,0)
o.ai(0,l.ga2n())
l.y.ca(0)
break A}if(D.JT===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ges().a.nZ()
l.a.toString
m=A.Y8(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.etL(w,0.0000135,0.1)
x=m.je(0,s)
w=y.t
v=w.i("hp<br.T>")
r=l.z
l.w=new A.aZ(r,new A.hp(new A.hl(C.nc),new A.aN(n,x,w),v),v.i("aZ<br.T>"))
r.e=A.cL(0,0,C.k.a6(s*1000),0,0)
r.ai(0,l.ga2t())
l.z.ca(0)
break A}break A}},
bDZ(d){var x,w,v,u,t,s,r,q=this,p=d.gem(),o=d.gbF(d)
if(y.V.b(d)){x=d.gdN(d)===C.fZ
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gjf())
w=d.gjf()
v=A.K5(d.gee(d),null,w,x)
if(!q.a1Z(D.Bq)){q.a.toString
return}u=q.ges().n7(p)
t=q.ges().n7(p.an(0,v))
q.ges().sB(0,q.IX(q.ges().a,t.an(0,u)))
q.a.toString
return}if(d.gjf().b===0)return
x=d.gjf()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.giq(d)
else return
q.a.toString
if(!q.a1Z(D.JT))return
u=q.ges().n7(p)
q.ges().sB(0,q.ak_(q.ges().a,s))
r=q.ges().n7(p)
q.ges().sB(0,q.IX(q.ges().a,r.an(0,u)))
q.a.toString},
bzI(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.e()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.U(0,r.ga2n())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.ges().a.Bb().a
x=q[0]
q=q[1]
w=r.ges()
v=r.ges().a
u=r.ges()
t=r.r
s=t.b
t=t.a
w.sB(0,r.IX(v,u.n7(s.aa(0,t.gB(t))).an(0,r.ges().n7(new A.q(x,q)))))},
bBj(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.U(0,s.ga2t())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aa(0,r.gB(r))
r=s.ges().a.nZ()
x=s.ges()
v=s.x
v===$&&A.e()
u=x.n7(v)
s.ges().sB(0,s.ak_(s.ges().a,w/r))
t=s.ges().n7(s.x)
s.ges().sB(0,s.IX(s.ges().a,t.an(0,u)))},
bCy(){this.l(new B.csD())},
a2(){var x=this,w=null
x.a7()
x.y=A.bJ(w,w,w,1,w,x)
x.z=A.bJ(w,w,w,1,w,x)
x.ges().ai(0,x.gaGl())},
aI(d){this.aS(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.e()
w.m()
w=x.z
w===$&&A.e()
w.m()
x.ges().U(0,x.gaGl())
x.a.toString
w=x.ges()
w.a4$=$.az()
w.X$=0
x.ba7()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ges().a
w=u.a.w
v=new B.aTr(w,u.e,C.u,!0,x,t,t)
return A.qf(C.ih,A.ce(C.bs,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbKb(),u.gbKd(),u.gbKf(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.q(0,-0.005)),u.f,t,t,t,t,t,u.gbDY(),t)}}
B.aTr.prototype={
A(d){var x=this,w=A.qC(x.w,new A.hr(x.c,x.d),null,null,x.r,!0)
return A.kD(w,x.e,null)}}
B.al5.prototype={
P(){return"_GestureType."+this.b}}
B.at2.prototype={
aT(){this.bb()
this.c1()
this.h5()},
m(){var x=this,w=x.bY$
if(w!=null)w.U(0,x.gfY())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["C(I9)","~()","O(BU)","BU(c,q)","~([C?])","a3<~>()","TQ(A)","PT(A,aE)","q(BU)","or(A,IO,h?)","~(zd)","~(Fl)","~(tJ)","~(n6)","mU(S<c,@>)","a3<K<mU>>(rk)","a3<S<c,cv<c>>>(rk)","a3<c>(c,c,c,c)","a3<~>(rk,c,c,c)"])
B.ba7.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bI(d,new B.ba8(),y.N).bI(0,new B.ba9())
x=A.I(x,x.$ti.i("N.E"))}else x=B.Vi(d).length===0?C.t:A.a([B.Vi(d)],y.s)
return x},
$S:368}
B.ba8.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"texto")
x=B.Vi(w==null?x.h(d,"caput"):w)}else x=B.Vi(d)
return x},
$S:26}
B.ba9.prototype={
$1(d){return d.length!==0},
$S:1}
B.e2y.prototype={
$1(d){return d.length!==0},
$S:1}
B.e2z.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.e2E.prototype={
$2(d,e){var x=A.be(d,null),w=A.be(e,null)
if(x!=null&&w!=null)return C.m.ad(x,w)
return C.b.ad(d,e)},
$S:60}
B.e2A.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.e2B.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.e2F.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.BU(d,x,e,d===this.b)},
$S:z+3}
B.e2I.prototype={
$1(d){var x=this.a
return 20+C.m.K(x-d,0,x)*80/2},
$S:165}
B.e2x.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.q(e,u+v*80)))},
$S:1537}
B.e2G.prototype={
$1(d){return new A.X(A.a([d.c,d.b],y.s),new B.e2H(),y.U).a5(0,"\n")},
$S:1538}
B.e2H.prototype={
$1(d){return d.length!==0},
$S:1}
B.e2C.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.e2D.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dU3.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.dU4.prototype={
$1(d){return d.length!==0},
$S:1}
B.dU5.prototype={
$0(){return""},
$S:42}
B.c6U.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dfu.prototype={
$0(){return this.a.f=A.bh(J.t(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.dfv.prototype={
$0(){var x=this.b
x.e=B.fa3(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.dfw.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dfr.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.dfs.prototype={
$1(d){return new B.TQ(this.a,null)},
$S:z+6}
B.dft.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.dfq(x))},
$S:12}
B.dfq.prototype={
$0(){return this.a.r=null},
$S:0}
B.dfA.prototype={
$1(d){return d.c.a},
$S:z+2}
B.dfB.prototype={
$1(d){return d.c.b},
$S:z+2}
B.dfz.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.dfC(f,e)
h=A.J(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
h.n(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cM(0,A.Cl(w.gbU3(),new A.da(A.cR(w.gQJ(),new B.dfx(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.L)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.x
p=new A.ao(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ao(12,12)
r=r?C.f:C.a5
h.push(new A.dA(s.a+f,s.b+e,k,k,k,k,new A.h0(A.aG(!1,new A.aC(m,m,m,m),!0,new A.B(Y.yi,A.d(t.b,k,k,k,k,k,new A.v(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.dfy(w,t),k,k,k,k,k,k,k),C.T,!1,0,q,k,k,k,new A.bk(new A.aC(p,p,p,p),new A.av(o,n,C.B,-1)),!0,C.h,C.H,k,k),k))}return new B.PT(D.b8K,new A.aa(i,g,new A.aL(C.Q,k,C.X,C.u,h,k),k),3,0.3,k)},
$S:z+7}
B.dfC.prototype={
$1(d){var x=d.c
return new A.q(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.dfx.prototype={
$2(d,e){var x=null,w=this.a.gQJ().x
w===$&&A.e()
return A.cD(x,x,x,new B.aW3(this.b.b,this.c,w,x),C.ay)},
$S:111}
B.dfy.prototype={
$0(){return this.a.be1(this.b)},
$S:0}
B.clm.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.cll.prototype={
$0(){var x=this.a
return x.l(new B.clk(x,this.b))},
$S:0}
B.clk.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.e3p.prototype={
$1(d){return d.d===this.a.b},
$S:214}
B.blQ.prototype={
$1(d){return C.b.aV(C.m.q(d),2,"0")},
$S:33}
B.blR.prototype={
$1(d){return this.a.k(0,d.a)},
$S:214}
B.blS.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.blT.prototype={
$1(d){return d.length!==0},
$S:1}
B.blL.prototype={
$1(d){return d.a.length!==0},
$S:1540}
B.blN.prototype={
$1(d){return A.n(d)},
$S:26}
B.ddm.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aM.p1$.push(new B.ddg(h))
x=e.w
w=x>0?C.k.a6(e.r/x*100):0
v=e.f
u=v>0?C.k.a6(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.i2(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,U.tp,i)
o=A.a([A.G(A.a([D.bb0,A.dC(A.d(C.c.cH(p,new B.ddh(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.ddi(h,p),i,o)],t),C.i,i,C.ew,C.e,0,i),C.z],t)
for(n=A.a5(p).i("X<1>"),m=n.i("N.E"),l=0;l<5;++l){k=D.ag0[l]
j=A.I(new A.X(p,new B.ddj(k),n),m)
C.c.v(o,A.a([h.bxG(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gaxT()?i:new B.ddk(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.di(D.bAi,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.c7(C.o,i,i,i,i,C.f,i,G.kd,i,i,new A.bk(A.r(8),C.A),i,i,i)))}else{h.a.toString
p=$.e6q()
s.push(H.di(D.btq,i,K.ayR,p.gceB(),A.c7(C.d0,i,i,i,i,C.f,i,G.kd,i,i,new A.bk(A.r(8),C.A),i,i,i)))}if(!h.gaxT()&&q)C.c.v(s,A.a([C.M,D.eux],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aK,A.G(A.a([h.agf(C.d5,C.bw,e.x,"Gerados"),C.U,h.agf(C.dL,C.o,e.y,"J\xe1 existentes"),C.U,h.agf(C.yH,C.cx,e.z,"Erros")],t),C.i,i,C.d,C.e,0,i)],t))
if(r){r=A.ai(C.a0,1)
q=A.r(8)
p=A.a([A.G(A.a([N.It,C.N,A.a1(A.d(e.b,i,1,C.y,i,i,E.ho,i,i,i),1)],t),C.i,i,C.d,C.e,0,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.e1E,A.bE(i,i,i,i,i,i,i,i,i,C.q3,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.e0U,A.bE(i,i,i,i,i,i,i,i,i,C.UQ,m)],n))
C.c.v(p,A.a([C.z,A.eP(A.bE(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.by,i)],t))}p.push(C.z)
p.push(h.azg("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.azg("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aK,A.w(i,A.x(p,C.n,i,C.d,C.e,0,C.j),C.h,i,i,new A.u(C.x,i,r,q,i,i,C.l),i,i,i,i,C.af,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ai(C.a0,1)
r=A.r(8)
C.c.v(s,A.a([C.aK,A.w(i,A.x(A.a([A.w(i,D.et6,C.h,i,i,D.aLI,i,i,i,i,C.lo,i,i,1/0),new A.aa(i,256,A.iX(!0,i,h.e,new B.ddl(e),x,i,i,i,C.bf,i,i,C.C),i)],t),C.n,i,C.d,C.e,0,C.j),C.a1,i,i,new A.u(C.x,i,v,r,i,i,C.l),i,i,i,i,i,i,i,i)],t))}s.push(C.bo)
return A.by(!0,i,s,i,i,C.af,i,i,C.C,!1)},
$S:z+9}
B.ddg.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd1(w).Q
w.toString
x.fw(w)}},
$S:4}
B.ddi.prototype={
$0(){var x=this.a
return x.l(new B.ddf(x,this.b))},
$S:0}
B.ddf.prototype={
$0(){var x=this.b,w=new A.ab(x,new B.dde(),A.a5(x).i("ab<1,c>")).dn(0)
x=this.a.d
if(w.cH(0,x.gdW(x)))x.a9(0)
else{x.a9(0)
x.v(0,w)}},
$S:0}
B.dde.prototype={
$1(d){return d.a},
$S:632}
B.ddh.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:214}
B.ddj.prototype={
$1(d){return d.d===this.a.b},
$S:214}
B.ddk.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.e6q()
return x.Aj(this.b,A.cs(w.d,y.N))},
$S:0}
B.ddl.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bw
break
case"error":x=C.cx
break
case"skip":x=C.a6
break
default:x=C.a5
break}return new A.B(Ad.DG,A.eP(A.bE(A.a([A.bE(w,w,w,w,w,w,w,w,w,C.bQ,"["+v.a+"] "),A.bE(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:72}
B.ddb.prototype={
$1(d){return d.a},
$S:632}
B.ddc.prototype={
$0(){var x=this.a
return x.l(new B.dda(x,this.b,this.c))},
$S:0}
B.dda.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kh(x)
else w.v(0,x)},
$S:0}
B.ddd.prototype={
$0(){var x=this.a
return x.l(new B.dd9(x,this.b,this.c))},
$S:0}
B.dd9.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.csD.prototype={
$0(){},
$S:0};(function aliases(){var x=B.au0.prototype
x.bbn=x.m
x=B.at2.prototype
x.ba7=x.m})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"eev","eGx",14)
x(B,"f8h","blK",15)
x(B,"f8i","blM",16)
w(B,"f8j",4,null,["$4"],["blO"],17,0)
w(B,"f8k",4,null,["$4"],["blP"],18,0)
var s
v(s=B.aq2.prototype,"gbU3",0,0,null,["$1","$0"],["aNG","aNF"],4,0,0)
u(s,"gbuK","Qh",5)
u(B.aAL.prototype,"gceB","i4",1)
t(s=B.aly.prototype,"gbKd","bKe",10)
t(s,"gbKf","bKg",11)
t(s,"gbKb","bKc",12)
t(s,"gbDY","bDZ",13)
u(s,"ga2n","bzI",1)
u(s,"ga2t","bBj",1)
u(s,"gaGl","bCy",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.mU,B.rk,B.BU,B.I9,B.hN,B.a8j,B.azN,B.bqO,B.abC,B.IO,B.aAL])
w(A.bD,[B.ba7,B.ba8,B.ba9,B.e2y,B.e2z,B.e2A,B.e2B,B.e2I,B.e2G,B.e2H,B.e2C,B.e2D,B.dU3,B.dU4,B.dfs,B.dfA,B.dfB,B.dfC,B.e3p,B.blQ,B.blR,B.blS,B.blT,B.blL,B.blN,B.ddm,B.ddg,B.dde,B.ddh,B.ddj,B.ddb])
w(A.cn,[B.e2E,B.e2F,B.e2x,B.dfz,B.dfx,B.ddl])
w(A.c3,[B.dU5,B.c6U,B.dfu,B.dfv,B.dfw,B.dfr,B.dft,B.dfq,B.dfy,B.clm,B.cll,B.clk,B.ddi,B.ddf,B.ddk,B.ddc,B.dda,B.ddd,B.dd9,B.csD])
w(A.U,[B.aiG,B.arE,B.aTr])
w(A.R,[B.Lv,B.TQ,B.Lq,B.PT])
w(A.Z,[B.au0,B.aS4,B.b1j,B.at2])
v(B.aq2,B.au0)
v(B.aW3,A.bx)
v(B.aly,B.at2)
v(B.al5,A.eR)
x(B.au0,A.eB)
x(B.at2,A.iO)})()
A.bm(b.typeUniverse,JSON.parse('{"TQ":{"R":[],"h":[]},"aiG":{"U":[],"h":[]},"Lv":{"R":[],"h":[]},"aq2":{"Z":["Lv"]},"aW3":{"bx":[],"aQ":[]},"aS4":{"Z":["TQ"]},"arE":{"U":[],"h":[]},"Lq":{"R":[],"h":[]},"b1j":{"Z":["Lq"]},"PT":{"R":[],"h":[]},"aly":{"Z":["PT"]},"aTr":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{J:x("mU"),A:x("azN"),S:x("o<I9>"),d:x("o<mU>"),T:x("o<a8j>"),R:x("o<fS>"),a:x("o<rk>"),n:x("o<BU>"),v:x("o<dJ>"),s:x("o<c>"),o:x("o<bq>"),p:x("o<h>"),z:x("ci<Z<R>>"),C:x("K<mU>"),j:x("K<@>"),K:x("abC"),P:x("S<c,@>"),f:x("S<@,@>"),g:x("S<c,cv<c>>"),e:x("ab<c,c>"),w:x("de"),q:x("q"),X:x("C6"),V:x("vg"),F:x("ow"),x:x("ax"),Q:x("cv<c>"),N:x("c"),L:x("aN<q>"),t:x("aN<O>"),m:x("es<IO>"),O:x("X<I9>"),U:x("X<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aWp=new A.F(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aLI=new A.u(D.aWp,null,A3.KL,null,null,null,C.l)
D.aW1=new A.F(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b4i=new A.iu(1,null,null,null,D.aW1,null)
D.b83=new A.P(20,0,20,24)
D.b8b=new A.P(20,12,20,0)
D.b8K=new A.P(240,240,240,240)
D.adt=x([],A.D("o<abC>"))
D.bah=new B.IO(!1,"","","",0,0,0,0,0,0,0,D.adt)
D.ek9=new A.H("Selecione as leis",null,E.ho,null,null,null,C.y,null,1,null,null)
D.bb0=new A.aR(1,C.O,D.ek9,null)
D.btq=new A.a9(S.a3x,16,null,null,null,null)
D.bvw=new A.a9(X.ij,20,C.o,null,null,null)
D.bqI=new A.ah(58240,"MaterialIcons",!1)
D.bwV=new A.a9(D.bqI,40,Ab.a_7,null,null,null)
D.bAi=new A.a9(C.du,16,null,null,null,null)
D.ccF=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.b1r=new B.hN("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.b1h=new B.hN("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.b13=new B.hN("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.b1i=new B.hN("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.b1a=new B.hN("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.b1c=new B.hN("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.b1d=new B.hN("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.b1y=new B.hN("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.b1m=new B.hN("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.b18=new B.hN("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.b1j=new B.hN("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.b1q=new B.hN("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.b1t=new B.hN("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.b1n=new B.hN("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.b17=new B.hN("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.b1b=new B.hN("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.b1f=new B.hN("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.b1l=new B.hN("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.b1k=new B.hN("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.b1z=new B.hN("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.b1A=new B.hN("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.b1g=new B.hN("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.b1e=new B.hN("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.b1B=new B.hN("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.b1x=new B.hN("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.b1s=new B.hN("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.b1u=new B.hN("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.b16=new B.hN("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.b1C=new B.hN("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.b1w=new B.hN("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.b15=new B.hN("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.b14=new B.hN("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.b1p=new B.hN("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.b1o=new B.hN("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.b19=new B.hN("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.b1v=new B.hN("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cq1=x([D.b1r,D.b1h,D.b13,D.b1i,D.b1a,D.b1c,D.b1d,D.b1y,D.b1m,D.b18,D.b1j,D.b1q,D.b1t,D.b1n,D.b17,D.b1b,D.b1f,D.b1l,D.b1k,D.b1z,D.b1A,D.b1g,D.b1e,D.b1B,D.b1x,D.b1s,D.b1u,D.b16,D.b1C,D.b1w,D.b15,D.b14,D.b1p,D.b1o,D.b19,D.b1v],A.D("o<hN>"))
D.e0O=new A.bq("Este mapa mostra como os artigos desta lei ",null,null,C.a4,null,null,null,null,null,null,null)
D.e0G=new A.bq("se citam entre si",null,null,C.a4,null,null,null,null,null,null,C.bl)
D.e1L=new A.bq(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.ctI=x([D.e0O,D.e0G,D.e1L],y.R)
D.fx9=new B.arE("Este artigo n\xe3o cita outros dispositivos.",null)
D.cyc=x([D.fx9],y.p)
D.QN=x([],y.d)
D.fxa=new B.arE("Nenhum artigo cita este dispositivo.",null)
D.cEa=x([D.fxa],y.p)
D.dHA=new A.W("Constitui\xe7\xe3o","constituicao")
D.dDr=new A.W("C\xf3digos","codigo")
D.dDi=new A.W("Estatutos","estatuto")
D.dIr=new A.W("Leis Especiais","lei-especial")
D.dDC=new A.W("Previdenci\xe1rio","previdenciario")
D.ag0=x([D.dHA,D.dDr,D.dDi,D.dIr,D.dDC],A.D("o<+(c,c)>"))
D.dhy={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.H1=new A.a6(D.dhy,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.D("a6<c,c>"))
D.dXh=new A.aa(24,24,K.a4P,null)
D.dXp=new A.aa(32,32,Q.Py,null)
D.e0I=new A.bq(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.e0S=new A.bq(" faz refer\xeancia direta ao ",null,null,C.a4,null,null,null,null,null,null,null)
D.e0U=new A.bq(", ",null,null,C.a4,null,null,null,null,null,null,null)
D.e18=new A.bq(" \xe0 esquerda e ",null,null,C.a4,null,null,null,null,null,null,null)
D.e1f=new A.bq("quem cita ele",null,null,C.a4,null,null,null,null,null,null,C.bl)
D.awv=new A.bq("O ",null,null,C.a4,null,null,null,null,null,null,null)
D.e1l=new A.bq("quem ele cita",null,null,C.a4,null,null,null,null,null,null,C.bl)
D.e1u=new A.bq(" menciona o ",null,null,C.a4,null,null,null,null,null,null,null)
D.e1E=new A.bq("Artigo: ",null,null,C.a4,null,null,null,null,null,null,null)
D.e37=new A.v(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_1=new A.F(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e3M=new A.v(!0,D.b_1,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_P=new A.F(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e4B=new A.v(!0,D.a_P,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5r=new A.v(!0,C.a6,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aV9=new A.F(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.e5P=new A.v(!0,C.a5,D.aV9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_u=new A.F(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e6Q=new A.v(!0,D.a_u,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaa=new A.v(!0,D.a_P,null,null,null,null,12,null,C.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e41=new A.v(!0,D.a_u,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh9=new A.H("Nenhuma conex\xe3o encontrada",null,D.e41,null,null,null,null,null,null,null,null)
D.ejk=new A.H("Trecho da men\xe7\xe3o:",null,A0.q5,null,null,null,null,null,null,null,null)
D.epl=new A.H("\ud83d\udca1 O que isso significa?",null,A8.J3,null,null,null,null,null,null,null,null)
D.et6=new A.H("Log de atividade",null,R.ayA,null,null,null,null,null,null,null,null)
D.eux=new A.H("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.by,null,null,null,null,null,null,null,null)
D.fqE=new B.aiG("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Bq=new B.al5(0,"pan")
D.JT=new B.al5(1,"scale")
D.ftu=new B.al5(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fnx","eEv",()=>A.V("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"fgF","e6q",()=>{var w=A.GM(D.bah)
return new B.aAL(B.f8h(),B.f8i(),B.f8j(),B.f8k(),w)})})()};
(a=>{a["M3wYAbXI5T6oLZVdsBf5xy2llZI="]=a.current})($__dart_deferred_initializers__);