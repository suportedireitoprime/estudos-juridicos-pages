((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,G,Q,R,H,S,T,U,V,W,X,Y,F,Z,I,A_,A0,A1,A2,A3,A4,K,A5,B={
Vb(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
eDm(d,e,f,g,h){return new B.mO(f,d,h,g,e)},
eDo(d){return B.eDn(d)},
eDn(d){var x,w,v=new B.b9N(),u=J.R(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Vb(t==null?u.h(d,"numero_artigo"):t)
x=B.Vb(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mO(t,x,B.Vb(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eIW(d,e,f,g,h,i){return new B.r8(e,f,g,i,h,d)},
euZ(d){var x=C.b.cD(d,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.V("[\xba\xb0]",!0,!1,!1,!1)
return C.b.p(A.a5(x,w,""))},
f3J(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.eBk().hf(0,d),x=new A.nW(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
u=A.a5(u,t,"")
t=A.V("\\.+$$",!0,!1,!1,!1)
s=A.a5(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
ewA(d,e){var x,w,v,u,t,s=A.V("art(?:igo)?\\.?\\s*"+A.Aa(e)+"[\xba\xb0]?",!1,!1,!1,!1).bs(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcY(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
f6E(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.K(b6,y.J),b8=A.K(b6,b6)
if(c1)for(x=D.GS.gc3(D.GS),x=x.gU(x);x.t();){w=x.gC(x)
v=w.a
u=A.eP(v,b4,b4)<=9?"\xba":""
w=w.b
b7.n(0,v,new B.mO("Art. "+v+u,w,w,C.t,C.t))
b8.n(0,v,b7.h(0,v).a)}for(x=J.ag(b9);x.t();){w=x.gC(x)
v=w.a
u=A.V(b5,!1,!1,!1,!1)
u=A.h7(v,u,"",0)
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.p(A.a5(u,t,""))
if(s.length!==0){u=A.V("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.n(0,s,w)
b8.n(0,s,C.b.R(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.euZ(c0)
p=A.a([],y.S)
o=A.ar(b6)
for(x=new A.fe(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.V(b5,!1,!1,!1,!1)
t=A.h7(t,n,"",0)
n=A.V("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.p(A.a5(t,n,""))
for(u=B.f3J(new A.W(A.a([u.c,u.b],w),new B.e09(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.W(0,k)){p.push(new B.I3(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cpL[l]
if(!C.c.aN(p,new B.e0a(j)))p.push(new B.I3(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.ar(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.GS.gc4(D.GS))
else i.v(0,o)
g=new B.e0f()
u=i.$ti.i("W<1>")
f=A.I(new A.W(i,b7.gjE(b7),u),u.i("L.E"))
C.c.bg(f,g)
u=y.O
t=u.i("L.E")
if(x)e=A.I(new A.W(p,new B.e0b(i),u),t)
else e=A.I(new A.W(p,new B.e0c(q),u),t)
d=new B.e0g(b8,q)
a0=A.a([],y.n)
if(v&&b7.W(0,q)){x=A.ar(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.ar(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nN(0,v)
a1=A.I(u,A.M(u).c)
C.c.bg(a1,g)
u=x.cL(v)
a2=A.I(u,A.M(u).c)
C.c.bg(a2,g)
x=v.cL(x)
a3=A.I(x,A.M(x).c)
C.c.bg(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.e08(new B.e0j(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.k.eu(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.x(C.m.a3(a5,a4)*160+20,C.m.hH(a5,a4)*80+20)))}a6=new B.e0h()
a7=A.K(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gU(e),n=new A.jx(t,new B.e0d(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.erO(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.ewA(a6.$1(a9),a8)}u.push(new B.a84(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gU(e),a9=new A.jx(n,new B.e0e(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.erO(b3==null?"":b3)}b0=b0.c
t.push(new B.a84(b1,b2,b3,b0.length!==0?b0:B.ewA(a6.$1(w),b1)))}a7.n(0,a8,new B.azl(a8,v,u,t))}return new B.bqr(a0,e,a7)},
erO(d){return new A.ab(A.a(d.split("\n"),y.s),new B.dRU(),y.e).eV(0,new B.dRV(),new B.dRW())},
b6w(d){return B.f1L(d)},
f1L(d){var x=0,w=A.m(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$b6w=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.QI
x=1
break}m=$.b4().b
m===$&&A.e()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a1(d).aB(0,"numero,caput,texto,paragrafos,incisos").cO(q,q+999).aH(0,C.f1),$async$b6w)
case 10:p=f
o=J.dE(p,m)
l=o
J.ef(r,new A.ab(l,B.ec1(),A.fj(l).i("ab<b7.E,mO>")))
if(J.aq(o)<1000){x=9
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
return A.b(s.a1(d).aB(0,"*").co(500).aH(0,C.f1),$async$b6w)
case 11:p=f
n=p
m=J.dE(n,y.P)
l=A.M(m).i("ab<b7.E,mO>")
m=A.I(new A.ab(m,B.ec1(),l),l.i("au.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6w,w)},
eOM(d,e,f,g,h){return new B.Lt(f,h,g,d,e,null)},
ev5(d){var x,w,v=A.a([],y.a)
for(x=A.a3(d).i("W<1>"),w=0;w<5;++w)C.c.v(v,new A.W(d,new B.e1_(D.afS[w]),x))
return v},
eH7(d){var x,w
if(d instanceof A.wj){x=d.b
if(y.f.b(x)&&J.v(x,"error")!=null)return A.n(J.v(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.F2)return d.a
return C.b.cD(A.n(d),"Bad state: ","")},
blr(d){return B.eH3(d)},
eH3(d){var x=0,w=A.m(y.C),v,u,t,s,r,q,p,o
var $async$blr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=$.b4().b
p===$&&A.e()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a1(t).aB(0,"numero,caput,texto,incisos,paragrafos").cO(r,r+999).aH(0,C.f1),$async$blr)
case 6:q=o.dE(f,s)
C.c.v(u,new A.ab(q,B.ec1(),A.M(q).i("ab<b7.E,mO>")).bI(0,new B.bls()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blr,w)},
blt(d){return B.eH4(d)},
eH4(d){var x=0,w=A.m(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$blt=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.b4().b
n===$&&A.e()
u=y.N
t=y.B
s=A.K(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h9("contar_cache_por_lei",A.a6(["p_tabela",d.e],u,t),t).aH(0,C.f1),$async$blt)
case 3:m,t=l.dE(k.a(f),y.P),n=A.M(t),t=new A.ba(t,t.gD(t),n.i("ba<b7.E>")),n=n.i("b7.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.R(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.p(J.a_(q))
if(q==null)q=""
s.n(0,q,r.b(o)?J.bI(o,new B.blu(),u).di(0):A.ar(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blt,w)},
blv(d,e,f,g){return B.eH5(d,e,f,g)},
eH5(d,e,f,g){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$blv=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:q=$.b4().b
q===$&&A.e()
u=q.gaP().e.a
if(u==null)throw A.y(A.aX("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.e()
t=y.N
s=A.a6(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kw("assistente-juridica",A.a6(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aH(0,P.Dj),$async$blv)
case 3:r=i.a
if(y.f.b(r)){q=J.R(r)
if(q.h(r,"error")!=null)throw A.y(A.aX(A.n(q.h(r,"error"))))
v=B.Vb(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blv,w)},
blw(d,e,f,g){return B.eH6(d,e,f,g)},
eH6(d,e,f,g){var x=0,w=A.m(y.H),v,u
var $async$blw=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:u=$.b4().b
u===$&&A.e()
v=y.N
x=2
return A.b(u.a1("artigo_ai_cache").eO(0,A.a6(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aH(0,C.f1),$async$blw)
case 2:return A.k(null,w)}})
return A.l($async$blw,w)},
eOF(d){return new B.Lo(d,null)},
mO:function mO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9N:function b9N(){},
b9O:function b9O(){},
b9P:function b9P(){},
r8:function r8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BM:function BM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I3:function I3(d,e,f){this.a=d
this.b=e
this.c=f},
hN:function hN(d,e,f){this.a=d
this.b=e
this.c=f},
a84:function a84(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
azl:function azl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bqr:function bqr(d,e,f){this.a=d
this.b=e
this.c=f},
e09:function e09(){},
e0a:function e0a(d){this.a=d},
e0f:function e0f(){},
e0b:function e0b(d){this.a=d},
e0c:function e0c(d){this.a=d},
e0g:function e0g(d,e){this.a=d
this.b=e},
e0j:function e0j(d){this.a=d},
e08:function e08(d,e,f){this.a=d
this.b=e
this.c=f},
e0h:function e0h(){},
e0i:function e0i(){},
e0d:function e0d(d){this.a=d},
e0e:function e0e(d){this.a=d},
dRU:function dRU(){},
dRV:function dRV(){},
dRW:function dRW(){},
ais:function ais(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c68:function c68(d){this.a=d},
Lt:function Lt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
apL:function apL(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.cr$=d
_.aA$=e
_.c=_.a=null},
ddZ:function ddZ(d,e){this.a=d
this.b=e},
de_:function de_(d,e,f){this.a=d
this.b=e
this.c=f},
de0:function de0(d){this.a=d},
ddW:function ddW(d,e){this.a=d
this.b=e},
ddX:function ddX(d){this.a=d},
ddY:function ddY(d){this.a=d},
ddV:function ddV(d){this.a=d},
de4:function de4(){},
de5:function de5(){},
de3:function de3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
de6:function de6(d,e){this.a=d
this.b=e},
de1:function de1(d,e,f){this.a=d
this.b=e
this.c=f},
de2:function de2(d,e){this.a=d
this.b=e},
aVB:function aVB(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
TM:function TM(d,e){this.c=d
this.a=e},
aRE:function aRE(){this.d="citado-por"
this.c=this.a=null},
cka:function cka(d){this.a=d},
ck9:function ck9(d,e){this.a=d
this.b=e},
ck8:function ck8(d,e){this.a=d
this.b=e},
arl:function arl(d,e){this.c=d
this.a=e},
e1_:function e1_(d){this.a=d},
abp:function abp(d,e,f){this.a=d
this.b=e
this.c=f},
II:function II(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aAl:function aAl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
blx:function blx(){},
bly:function bly(d){this.a=d},
blz:function blz(d){this.a=d},
blA:function blA(){},
bls:function bls(){},
blu:function blu(){},
Lo:function Lo(d,e){this.c=d
this.a=e},
b0P:function b0P(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dbS:function dbS(d,e){this.a=d
this.b=e},
dbM:function dbM(d){this.a=d},
dbO:function dbO(d,e){this.a=d
this.b=e},
dbL:function dbL(d,e){this.a=d
this.b=e},
dbK:function dbK(){},
dbN:function dbN(d){this.a=d},
dbP:function dbP(d){this.a=d},
dbQ:function dbQ(d,e){this.a=d
this.b=e},
dbR:function dbR(d){this.a=d},
dbH:function dbH(){},
dbI:function dbI(d,e,f){this.a=d
this.b=e
this.c=f},
dbG:function dbG(d,e,f){this.a=d
this.b=e
this.c=f},
dbJ:function dbJ(d,e,f){this.a=d
this.b=e
this.c=f},
dbF:function dbF(d,e,f){this.a=d
this.b=e
this.c=f},
atJ:function atJ(){},
bsz(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.an(0,e)
w=f.an(0,e)
return e.ak(0,w.p0(A.aF(x.ud(w)/t,0,1)))},
eIz(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.an(0,q),o=e.b,n=o.an(0,q),m=e.d,l=m.an(0,q),k=p.ud(n),j=n.ud(n),i=p.ud(l),h=l.ud(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bsz(d,q,o),B.bsz(d,o,x),B.bsz(d,x,m),B.bsz(d,m,q)]
v=A.el()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bq()},
eqU(d,e,f){return Math.log(f/d)/Math.log(e/100)},
esw(d,e){var x,w,v,u,t,s,r=new A.d7(new Float64Array(16))
r.c_(d)
r.kY(r)
x=e.a
w=e.b
v=new A.dT(new Float64Array(3))
v.ey(x,w,0)
v=r.ld(v)
u=e.c
t=new A.dT(new Float64Array(3))
t.ey(u,w,0)
t=r.ld(t)
w=e.d
s=new A.dT(new Float64Array(3))
s.ey(u,w,0)
s=r.ld(s)
u=new A.dT(new Float64Array(3))
u.ey(x,w,0)
u=r.ld(u)
x=new A.dT(new Float64Array(3))
x.c_(v)
w=new A.dT(new Float64Array(3))
w.c_(t)
v=new A.dT(new Float64Array(3))
v.c_(s)
t=new A.dT(new Float64Array(3))
t.c_(u)
return new F.R1(x,w,v,t)},
eqH(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.G,w=0;w<4;++w){v=r[w]
u=B.eIz(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.x(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.x(x.a,t)}return B.eaT(x)},
eaT(d){return new A.x(A.dXP(C.k.aZ(d.a,9)),A.dXP(C.k.aZ(d.b,9)))},
eXC(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.a9:C.C},
PS:function PS(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
alh:function alh(d,e,f,g){var _=this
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
crq:function crq(){},
aT_:function aT_(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akP:function akP(d,e){this.a=d
this.b=e},
asL:function asL(){}},D,A6,A7,E,A8,A9,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[816]
M=c[619]
N=c[810]
O=c[563]
P=c[676]
G=c[637]
Q=c[634]
R=c[820]
H=c[312]
S=c[819]
T=c[380]
U=c[391]
V=c[632]
W=c[390]
X=c[355]
Y=c[817]
F=c[108]
Z=c[815]
I=c[107]
A_=c[812]
A0=c[580]
A1=c[642]
A2=c[376]
A3=c[818]
A4=c[387]
K=c[644]
A5=c[460]
B=a.updateHolder(c[6],B)
D=c[809]
A6=c[814]
A7=c[813]
E=c[326]
A8=c[759]
A9=c[329]
Aa=c[332]
Ab=c[783]
Ac=c[492]
Ad=c[622]
Ae=c[811]
B.mO.prototype={}
B.r8.prototype={}
B.BM.prototype={}
B.I3.prototype={}
B.hN.prototype={}
B.a84.prototype={}
B.azl.prototype={}
B.bqr.prototype={}
B.ais.prototype={
A(d){var x=null,w=A.a1(new A.bM(C.a2,x,x,new A.dV(new B.c68(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.x,x,x,Aa.AH,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.x,x,x,C.bx,C.I,x,x))
u=A.w(u,C.i,x,C.aq,C.e,0,C.j)
t=this.e
return A.u(x,A.cp(!1,new A.b6(C.i6,new A.B(C.cg,A.F(A.a([w,new A.bR(1,C.ap,u,x),A.a1(new A.bM(C.aE,x,x,t==null?W.ob:t,x),1)],v),C.i,x,C.d,C.e,0,x),x),x),C.W,!0),C.h,x,x,A9.lc,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Lt.prototype={
J(){return new B.apL(null,null)}}
B.apL.prototype={
gQJ(){var x,w=this,v=w.w
if(v===$){x=A.bJ(null,A5.dh,null,1,null,w)
w.w!==$&&A.aW()
w.w=x
v=x}return v},
aN5(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gQJ()
x.aR(0)
w=x.x
w===$&&A.e()
if(w===0)x.sB(0,0.25)}else{x=v.gQJ()
w=x.r
if(!(w!=null&&w.a!=null))x.hC(0)}},
aN4(){return this.aN5(null)},
ah(){var x,w=this
w.b4()
x=w.c
x.toString
w.y=A.nP(x).a
x=w.c
x.toString
w.z=A.ae(x,C.ak,y.w).w.ax
w.aN4()},
a2(){this.a7()
this.QI()},
m(){this.gQJ().m()
this.baM()},
QI(){return this.blT()},
blT(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$QI=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bj(),$async$QI)
case 3:j=e
if(s.c!=null)s.l(new B.ddZ(s,j))
r=s.a
q=r.r
if(q==null)q=D.QI
k.a=q
p=r.c
r=r.f
o=C.b.p(p==null?"":p).toUpperCase()
n=A.b8(B.euZ(r==null?"":r),null)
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
return A.b(B.b6w(r),$async$QI)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.QI
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.de_(k,s,m))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$QI,w)},
Ql(){var x=0,w=A.m(y.H),v=this
var $async$Ql=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.l(new B.de0(v))
x=3
return A.b(A.bj(),$async$Ql)
case 3:x=2
return A.b(e.aW("String","grafo-banner-dismissed","1"),$async$Ql)
case 2:return A.k(null,w)}})
return A.l($async$Ql,w)},
bdp(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.ddW(x,d))
v=x.c
v.toString
A.dL(C.K,C.D.j(0.3),new B.ddX(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).fe(new B.ddY(x))},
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
if(i&&k.a.length!==0){w=C.b4.j(0.6)
r=A.q(999)
q=k.b.length
w=A.u(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bx,l,l,l),C.h,l,l,new A.r(w,l,l,r,l,l,C.l),l,l,l,l,C.fu,l,l,l)}else w=l
r=y.p
w=A.a([new B.ais("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ah(C.o.j(0.2),1)
p=A.q(12)
o=A.a1(A.eO(A.bB(x?D.ctr:A.a([A.bB(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.e_d,D.e_6,D.e_j,D.dZG],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.e4M,l),1)
n=C.b4.j(0.6)
w.push(A.u(l,A.F(A.a([D.bvd,C.V,o,A.b3(!1,C.H,!0,l,A.aG(!1,l,!0,D.dVe,C.bb,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbu_(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.bb,l,l,C.U)],r),C.n,l,C.d,C.e,0,l),C.h,l,l,new A.r(j,l,q,p,l,l,C.l),l,l,l,N.DH,C.bc,l,l,l))}if(m.d)j=C.hr
else if(!i||k.a.length===0||s)j=new A.B(Ae.a1P,A.w(A.a([D.bwC,C.z,D.ef3,C.L,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,A_.axY,C.I,l,l)],r),C.i,l,C.aq,C.e,0,C.j),l)
else{j=A.a([A.cN(0,m.bF_(k),l,0,0,0)],r)
if(m.r==null){i=C.y.j(0.9)
r=A.ah(C.a0.j(0.5),1)
q=A.q(999)
j.push(A.b9(l,A.aR(A.u(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bx,l,l,l),C.h,l,l,new A.r(i,l,r,q,l,l,C.l),l,l,l,l,Ac.Nl,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aK(C.Q,l,C.X,C.u,j,l)}w.push(A.a1(j,1))
return A.bC(l,C.M,A.w(w,C.i,l,C.d,C.e,0,C.j),l,l,l)},
bF_(d){var x=d.a,w=A.a3(x).i("ab<1,O>")
return A.d8(new B.de3(this,new A.ab(x,new B.de4(),w).i4(0,C.m0)+180,new A.ab(x,new B.de5(),w).i4(0,C.m0)+100,d))}}
B.aVB.prototype={
aj(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.as()
x=A.aD()
x.r=C.a0.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aX(new A.x(u,t),1,x)
$.as()
s=A.aD()
s.r=C.o.gB(0)
s.c=2
s.b=C.aC
r=A.aD()
r.r=C.o.gB(0)
for(w=this.b,v=w.length,q=y.v,p=-this.d*13,o=this.c,n=0;n<w.length;w.length===v||(0,A.J)(w),++n){m=w[n]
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
if(a3>a2)a5.bR(new A.x(i+h*a2,f+e*a2),new A.x(i+h*a3,f+e*a3),s)
a1+=13}i=$.as()
f=A.a([],q)
a4=new A.bo(i.r,C.a8,null,null,f)
f.push(new A.ci(j,g))
a4.bD()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.b2(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.bx(a0)
a4.bD()
j=new A.b2(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.bx(i)
a4.bD()
j=new A.du()
f.push(j)
i=a4.f
if(i!=null)j.bx(i)
a4.bD()
a5.b6(a4,r)}},
bl(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.TM.prototype={
J(){return new B.aRE()}}
B.aRE.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ae(d,C.Y,y.w).w,p=A.u(s,s,C.h,s,s,new A.r(C.a4.j(0.2),s,s,A.q(999),s,s,C.l),s,4,s,V.yd,s,s,s,40),o=A.a1(A.d(r.b,s,1,C.x,s,s,D.e14,s,s,s),1),n=C.b4.j(0.6),m=y.p
n=A.F(A.a([o,A.b3(!1,C.H,!0,s,A.aG(!1,s,!0,D.dVm,C.bb,!0,s,s,s,s,s,s,s,s,s,s,s,new B.cka(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.bb,s,s,C.U)],m),C.i,s,C.d,C.e,0,s)
o=r.c
x=r.d
w=A.F(A.a([t.awB("citado-por","\xc9 citado por",o.length),C.bC,t.awB("cita","Cita",x.length)],m),C.i,s,C.d,C.e,0,s)
if(t.d==="citado-por")if(o.length===0)o=D.cDZ
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.aA3(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cxX
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.aA3(x[u],!1),C.z],m))}return A.u(s,A.w(A.a([p,new A.B(D.b7W,n,s),new A.B(A7.a1y,w,s),A.a1(A.bv(!0,s,o,s,s,D.b7M,s,s,C.C,!1),1)],m),C.i,s,C.d,C.e,0,C.j),C.h,s,s,A6.XO,s,q.a.b*0.8,s,s,s,s,s,s)},
awB(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.b4.j(0.5),u=A.q(12),t=A.q(12),s=f>0?" ("+f+")":""
return A.a1(A.b3(!1,C.H,!0,u,A.aG(!1,t,!0,new A.B(A4.k6,A.d(e+s,x,x,x,x,x,A.ad(x,x,w?C.f:C.a4,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.ck9(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.U),1)},
aA3(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.b4.j(0.4):C.o.j(0.1),p=A.ah(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.q(12),n=e?C.mk:C.kN,m=d.b,l=y.p
n=A.a([A.F(A.a([A.am(n,e?C.a4:C.o,s,s,s,14),C.N,A.d(m,s,s,s,s,s,E.hn,s,s,s)],l),C.i,s,C.d,C.e,0,s)],l)
x=d.d
if(x.length!==0){w=C.M.j(0.6)
v=A.ah(C.a0.j(0.3),1)
u=A.q(8)
C.c.v(n,A.a([C.z,A.u(s,A.w(A.a([D.ehd,C.aa,this.bWj(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.r(w,s,v,u,s,s,C.l),s,s,s,C.DO,Z.a1Y,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ah(C.o.j(0.1),1)
v=A.q(8)
u=y.R
t=r.b
n.push(A.u(s,A.w(A.a([D.eng,C.aa,A.eO(e?A.bB(A.a([D.awc,A.bB(s,s,s,s,s,s,s,s,s,C.bj,m),D.dZQ,A.bB(s,s,s,s,s,s,s,s,s,C.bj,t),A.bB(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bB(A.a([D.awc,A.bB(s,s,s,s,s,s,s,s,s,C.bj,t),D.e_s,A.bB(s,s,s,s,s,s,s,s,s,C.bj,m),A.bB(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.e1L,s)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.r(x,s,w,v,s,s,C.l),s,s,s,C.DO,C.pc,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.DO,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.e2z,s,s,s),s))
return A.u(s,A.w(n,C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.r(q,s,p,o,s,s,C.l),s,s,s,s,C.bc,s,s,s)},
bWj(d,e){var x,w,v,u,t,s,r,q=null,p=A.V("(art(?:igo)?\\.?\\s*"+A.Aa(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.hf(0,d),x=new A.nW(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bn(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bn(t,q,q,C.a3,q,q,q,q,q,q,D.e3L))}if(v<d.length)o.push(A.bB(q,q,q,q,q,q,q,q,q,q,C.b.aw(d,v)))
return A.eO(A.bB(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e84,q)}}
B.arl.prototype={
A(d){var x=null
return new A.B(T.kI,A.d(this.c,x,x,x,x,x,C.fb,C.I,x,x),x)}}
B.abp.prototype={}
B.II.prototype={
u5(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.II(w,v,u,t,s,r,q,x.w,p,o,n,m)},
c26(d,e){var x=null
return this.u5(x,x,x,d,x,e,x,x,x,x,x)},
aSp(d){var x=null
return this.u5(x,d,x,x,x,x,x,x,x,x,x)},
c28(d,e){var x=null
return this.u5(x,x,x,x,x,x,x,x,d,x,e)},
c25(d,e){var x=null
return this.u5(d,x,x,x,x,x,x,x,e,x,x)},
c1U(d){var x=null
return this.u5(x,x,d,x,x,x,x,x,x,x,x)},
c20(d){var x=null
return this.u5(x,x,x,x,x,x,x,d,x,x,x)},
c1W(d){var x=null
return this.u5(x,x,x,x,d,x,x,x,x,x,x)},
c27(d,e){var x=null
return this.u5(x,x,x,d,x,x,x,x,x,e,x)},
c1Z(d){var x=null
return this.u5(x,x,x,x,x,x,d,x,x,x,x)},
c22(d){var x=null
return this.u5(x,x,x,x,x,x,x,x,x,d,x)}}
B.aAl.prototype={
IR(d,e){var x,w,v,u=new A.aL(Date.now(),0,!1),t=new B.blx(),s=A.n(t.$1(A.jq(u))),r=A.n(t.$1(A.kS(u)))
t=A.n(t.$1(A.C1(u)))
x=this.f
w=x.a
v=A.I(w.Q,y.K)
v.push(new B.abp(s+":"+r+":"+t,d,e))
x.sB(0,w.c1Z(v))},
Rw(d){return this.IR(d,"info")},
i3(){this.r=!0
var x=this.f
x.sB(0,x.a.c22(!1))
this.Rw("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
Aj(d,e){return this.c8X(d,e)},
c8X(b8,b9){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$Aj=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ev5(b8)
g=A.a3(h).i("W<1>")
f=A.I(new A.W(h,new B.bly(b9),g),g.i("L.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.II(!0,"","","",0,0,0,h,0,0,0,D.adj))
s.Rw("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("L.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.c26(a6,r.b+" ("+r.c+")"))
s.Rw("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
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
s.IR("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aSp(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.K(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$Aj)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Rw("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.c28(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.v(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.c25(n,a9))
b0=J.v(p,n)
b1=A.I(new A.W(D.ccp,new B.blz(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.c1U(a7.y+1))
s.IR("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.c20(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.D(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ef(k,o.e)
J.ef(k,o.d)
b3=k
l=new A.W(b3,new B.blA(),A.a3(b3).i("W<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$Aj)
case 25:j=c1
if(J.xK(j).length===0){b3=A.aX("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$Aj)
case 26:b3=b4.a
b4.sB(0,b3.c1W(b3.x+1))
s.IR("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a2(b7)
b3=b4.a
b4.sB(0,b3.aSp(b3.z+1))
s.IR("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.eH7(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fO(C.me,null,h),$async$Aj)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.IR("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.c27(a7,!1))
s.Rw("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Aj,w)}}
B.Lo.prototype={
J(){return new B.b0P(A.ar(y.N),A.iA(0,!0,null,null))}}
B.b0P.prototype={
gaxr(){var x,w
this.a.toString
x=null
w=$.b4().b
w===$&&A.e()
w=w.gaP().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.u6(x)},
m(){this.e.m()
this.a_()},
A(d){var x,w=null,v=B.ev5(this.a.c)
this.a.toString
x=$.e3Y()
return A.bC(w,C.M,A.w(A.a([D.foM,A.a1(new A.f2(x.f,new B.dbS(this,v),w,w,y.m),1)],y.p),C.i,w,C.d,C.e,0,C.j),w,w,w)},
bwO(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.ba
x=A.a3(e).i("ab<1,c>")
w=A.I(new A.ab(e,new B.dbH(),x),x.i("au.E"))
x=k.d
v=new A.W(w,x.ge_(x),A.a3(w).i("W<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ah(C.a0,1)
r=A.q(8)
q=C.b4.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aG(!1,j,!0,A.u(j,A.F(A.a([k.bkX(p),C.V,A.d(d,j,j,j,j,j,E.hn,j,j,j),C.bJ,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bx,j,j,j)],o),C.i,j,C.d,C.e,0,j),C.h,q,j,j,j,j,j,j,A2.ed,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dbI(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b41)
m=I.e5l(C.o,C.f,C.o_,j,C.tQ,!0,x.k(0,e[n].a),C.dN)
l=e[n]
p.push(A.aG(!1,j,!0,new A.B(A1.jw,A.F(A.a([new A.aa(16,16,m,j),C.V,A.u(j,j,C.h,j,j,new A.r(l.f,j,j,j,j,j,C.af),j,8,j,j,j,j,j,8),C.V,new A.aN(1,C.P,A.d(l.b,j,1,C.x,j,j,M.lR,j,j,j),j),C.V,A.d(l.c,j,j,j,j,j,D.e3p,j,j,j)],o),C.i,j,C.d,C.e,0,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dbJ(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.u(j,A.w(q,C.i,j,C.d,C.e,0,C.j),C.a1,j,j,new A.r(C.y,j,s,r,j,j,C.l),j,j,j,j,j,j,j,j)},
bkX(d){return new A.aa(16,16,I.e5l(C.o,C.f,C.o_,null,C.tQ,!0,d,C.dN),null)},
afX(d,e,f,g){var x=null,w=A.ah(C.a0,1),v=A.q(8)
return A.a1(A.u(x,A.w(A.a([A.am(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.IY,x,x,x),A.d(g,x,x,x,x,x,C.bx,x,x,x)],y.p),C.i,x,C.d,C.e,0,C.j),C.h,x,x,new A.r(C.y,x,w,v,x,x,C.l),x,x,x,x,C.bc,x,x,x),1)},
ayN(d,e,f){var x=null,w=y.p
return A.w(A.a([A.F(A.a([A.d(d,x,x,x,x,x,C.bx,x,x,x),A.d(e,x,x,x,x,x,C.bx,x,x,x)],w),C.i,x,C.ev,C.e,0,x),C.aa,A.dR(A.q(999),A.fR(C.b4,x,C.o,x,8,C.k.K(f,0,1),x),C.a1,x)],w),C.i,x,C.d,C.e,0,C.j)}}
B.atJ.prototype={
m(){var x=this,w=x.aA$
if(w!=null)w.T(0,x.gcU())
x.aA$=null
x.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
B.PS.prototype={
J(){var x=null,w=y.z
return new B.alh(new A.ch(x,w),new A.ch(x,w),x,x)}}
B.alh.prototype={
ger(){var x=this.d
if(x===$){this.a.toString
x=F.eQi()
this.d=x}return x},
ga_K(){var x,w=$.aO.b_$.x.h(0,this.e).gaC()
w.toString
x=y.x.a(w).gO(0)
return this.a.f.Ah(new A.ac(0,0,0+x.a,0+x.b))},
ga6f(){var x=$.aO.b_$.x.h(0,this.f).gaC()
x.toString
x=y.x.a(x).gO(0)
return new A.ac(0,0,0+x.a,0+x.b)},
IW(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.G)){x=new A.d7(new Float64Array(16))
x.c_(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.d7(new Float64Array(16))
w.c_(a0)
w.dF(a1.a,a1.b,0,1)
v=B.esw(w,d.ga6f())
if(d.ga_K().ga9X(0))return w
x=d.ga_K()
u=d.ay
t=A.hD()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dF(q/2,o/2,0,1)
t.qb(u)
t.dF(-q/2,-o/2,0,1)
u=new A.dT(new Float64Array(3))
u.ey(r,x,0)
u=t.ld(u)
q=new A.dT(new Float64Array(3))
q.ey(s,x,0)
q=t.ld(q)
x=new A.dT(new Float64Array(3))
x.ey(s,p,0)
x=t.ld(x)
s=new A.dT(new Float64Array(3))
s.ey(r,p,0)
s=t.ld(s)
r=new Float64Array(3)
new A.dT(r).c_(u)
u=new Float64Array(3)
new A.dT(u).c_(q)
q=new Float64Array(3)
new A.dT(q).c_(x)
x=new Float64Array(3)
new A.dT(x).c_(s)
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
x=new A.dT(new Float64Array(3))
x.ey(m,l,0)
u=new A.dT(new Float64Array(3))
u.ey(k,l,0)
s=new A.dT(new Float64Array(3))
s.ey(k,j,0)
r=new A.dT(new Float64Array(3))
r.ey(m,j,0)
q=new A.dT(new Float64Array(3))
q.c_(x)
x=new A.dT(new Float64Array(3))
x.c_(u)
u=new A.dT(new Float64Array(3))
u.c_(s)
s=new A.dT(new Float64Array(3))
s.c_(r)
i=new F.R1(q,x,u,s)
h=B.eqH(i,v)
if(h.u(0,C.G))return w
x=w.B8().a
u=x[0]
x=x[1]
g=a0.o0()
u-=h.a*g
x-=h.b*g
f=new A.d7(new Float64Array(16))
f.c_(a0)
s=new A.dT(new Float64Array(3))
s.ey(u,x,0)
f.Nk(s)
e=B.eqH(i,B.esw(f,d.ga6f()))
if(e.u(0,C.G))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.d7(new Float64Array(16))
x.c_(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.d7(new Float64Array(16))
s.c_(a0)
r=new A.dT(new Float64Array(3))
r.ey(u,x,0)
s.Nk(r)
return s},
ajC(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.d7(new Float64Array(16))
x.c_(d)
return x}w=q.ger().a.o0()
x=q.ga6f()
v=q.ga_K()
u=q.ga6f()
t=q.ga_K()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aF(s,t.ax,t.at)/w
x=new A.d7(new Float64Array(16))
x.c_(d)
x.kl(r,r,r,1)
return x},
bGx(d,e,f){var x,w,v,u
if(e===0){x=new A.d7(new Float64Array(16))
x.c_(d)
return x}w=this.ger().n6(f)
x=new A.d7(new Float64Array(16))
x.c_(d)
v=w.a
u=w.b
x.dF(v,u,0,1)
x.qb(-e)
x.dF(-v,-u,0,1)
return x},
a1Q(d){var x
A:{x=!0
if(D.frC===d){x=!1
break A}if(D.JL===d){this.a.toString
break A}if(D.Bh===d||d==null){this.a.toString
break A}x=null}return x},
aEt(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.JL
else return D.Bh},
bJm(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.T(0,v.ga2e())
v.r=null}x=v.z
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.T(0,v.ga2k())
v.w=null}v.Q=v.ch=null
v.at=v.ger().a.o0()
v.as=v.ger().n6(d.b)
v.ax=v.ay},
bJo(d){var x,w,v,u,t,s,r=this,q=r.ger().a.o0(),p=r.x=d.c,o=r.ger().n6(p),n=r.ch
if(n===D.Bh)n=r.ch=r.aEt(d)
else if(n==null){n=r.aEt(d)
r.ch=n}if(!r.a1Q(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ger().sB(0,r.ajC(r.ger().a,n*d.d/q))
x=r.ger().n6(p)
n=r.ger()
w=r.ger().a
v=r.as
v.toString
n.sB(0,r.IW(w,x.an(0,v)))
u=r.ger().n6(p)
p=r.as
p.toString
if(!B.eaT(p).u(0,B.eaT(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ger().sB(0,r.bGx(r.ger().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eXC(n,o)}n=r.as
n.toString
s=o.an(0,n)
r.ger().sB(0,r.IW(r.ger().a,s))
r.as=r.ger().n6(p)
break}r.a.toString},
bJk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.T(0,l.ga2e())
x=l.w
if(x!=null)x.a.T(0,l.ga2k())
x=l.y
x===$&&A.e()
x.sB(0,x.a)
x=l.z
x===$&&A.e()
x.sB(0,x.a)
x=l.ch
if(!l.a1Q(x)){l.Q=null
return}A:{if(D.Bh===x){x=d.a.a
if(x.gdw()<50){l.Q=null
return}w=l.ger().a.B8().a
v=w[0]
w=w[1]
l.a.toString
u=A.Y0(0.0000135,v,x.a,0)
l.a.toString
t=A.Y0(0.0000135,w,x.b,0)
x=x.gdw()
l.a.toString
s=B.eqU(x,0.0000135,10)
x=u.gAa()
r=t.gAa()
q=y.L
p=q.i("hm<bq.T>")
o=l.y
l.r=new A.aZ(o,new A.hm(new A.hi(C.nb),new A.aM(new A.x(v,w),new A.x(x,r),q),p),p.i("aZ<bq.T>"))
o.e=A.cH(0,0,C.k.a6(s*1000),0,0)
o.ai(0,l.ga2e())
l.y.c9(0)
break A}if(D.JL===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ger().a.o0()
l.a.toString
m=A.Y0(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.eqU(w,0.0000135,0.1)
x=m.jc(0,s)
w=y.t
v=w.i("hm<bq.T>")
r=l.z
l.w=new A.aZ(r,new A.hm(new A.hi(C.nb),new A.aM(n,x,w),v),v.i("aZ<bq.T>"))
r.e=A.cH(0,0,C.k.a6(s*1000),0,0)
r.ai(0,l.ga2k())
l.z.c9(0)
break A}break A}},
bD6(d){var x,w,v,u,t,s,r,q=this,p=d.gen(),o=d.gbE(d)
if(y.V.b(d)){x=d.gdM(d)===C.h1
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gjd())
w=d.gjd()
v=A.K0(d.ged(d),null,w,x)
if(!q.a1Q(D.Bh)){q.a.toString
return}u=q.ger().n6(p)
t=q.ger().n6(p.an(0,v))
q.ger().sB(0,q.IW(q.ger().a,t.an(0,u)))
q.a.toString
return}if(d.gjd().b===0)return
x=d.gjd()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gio(d)
else return
q.a.toString
if(!q.a1Q(D.JL))return
u=q.ger().n6(p)
q.ger().sB(0,q.ajC(q.ger().a,s))
r=q.ger().n6(p)
q.ger().sB(0,q.IW(q.ger().a,r.an(0,u)))
q.a.toString},
byQ(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.e()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.T(0,r.ga2e())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.ger().a.B8().a
x=q[0]
q=q[1]
w=r.ger()
v=r.ger().a
u=r.ger()
t=r.r
s=t.b
t=t.a
w.sB(0,r.IW(v,u.n6(s.a8(0,t.gB(t))).an(0,r.ger().n6(new A.x(x,q)))))},
bAr(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.T(0,s.ga2k())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.a8(0,r.gB(r))
r=s.ger().a.o0()
x=s.ger()
v=s.x
v===$&&A.e()
u=x.n6(v)
s.ger().sB(0,s.ajC(s.ger().a,w/r))
t=s.ger().n6(s.x)
s.ger().sB(0,s.IW(s.ger().a,t.an(0,u)))},
bBG(){this.l(new B.crq())},
a2(){var x=this,w=null
x.a7()
x.y=A.bJ(w,w,w,1,w,x)
x.z=A.bJ(w,w,w,1,w,x)
x.ger().ai(0,x.gaFP())},
aI(d){this.aS(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.e()
w.m()
w=x.z
w===$&&A.e()
w.m()
x.ger().T(0,x.gaFP())
x.a.toString
w=x.ger()
w.a4$=$.aB()
w.Y$=0
x.b9w()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ger().a
w=u.a.w
v=new B.aT_(w,u.e,C.u,!0,x,t,t)
return A.q5(C.ii,A.cb(C.bs,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbJj(),u.gbJl(),u.gbJn(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.x(0,-0.005)),u.f,t,t,t,t,t,u.gbD5(),t)}}
B.aT_.prototype={
A(d){var x=this,w=A.qt(x.w,new A.hR(x.c,x.d),null,null,x.r,!0)
return A.kC(w,x.e,null)}}
B.akP.prototype={
P(){return"_GestureType."+this.b}}
B.asL.prototype={
aT(){this.ba()
this.c1()
this.h2()},
m(){var x=this,w=x.bY$
if(w!=null)w.T(0,x.gfV())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["C(I3)","~()","O(BM)","BM(c,x)","~([C?])","a9<~>()","TM(A)","PS(A,aE)","x(BM)","om(A,II,h?)","~(z1)","~(Fg)","~(tA)","~(mZ)","mO(U<c,@>)","a9<N<mO>>(r8)","a9<U<c,ct<c>>>(r8)","a9<c>(c,c,c,c)","a9<~>(r8,c,c,c)"])
B.b9N.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bI(d,new B.b9O(),y.N).bI(0,new B.b9P())
x=A.I(x,x.$ti.i("L.E"))}else x=B.Vb(d).length===0?C.t:A.a([B.Vb(d)],y.s)
return x},
$S:368}
B.b9O.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"texto")
x=B.Vb(w==null?x.h(d,"caput"):w)}else x=B.Vb(d)
return x},
$S:25}
B.b9P.prototype={
$1(d){return d.length!==0},
$S:1}
B.e09.prototype={
$1(d){return d.length!==0},
$S:1}
B.e0a.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.e0f.prototype={
$2(d,e){var x=A.b8(d,null),w=A.b8(e,null)
if(x!=null&&w!=null)return C.m.ac(x,w)
return C.b.ac(d,e)},
$S:60}
B.e0b.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.e0c.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.e0g.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.BM(d,x,e,d===this.b)},
$S:z+3}
B.e0j.prototype={
$1(d){var x=this.a
return 20+C.m.K(x-d,0,x)*80/2},
$S:154}
B.e08.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.x(e,u+v*80)))},
$S:1509}
B.e0h.prototype={
$1(d){return new A.W(A.a([d.c,d.b],y.s),new B.e0i(),y.U).a5(0,"\n")},
$S:1510}
B.e0i.prototype={
$1(d){return d.length!==0},
$S:1}
B.e0d.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.e0e.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dRU.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.dRV.prototype={
$1(d){return d.length!==0},
$S:1}
B.dRW.prototype={
$0(){return""},
$S:41}
B.c68.prototype={
$0(){return A.dz(this.a)},
$S:0}
B.ddZ.prototype={
$0(){return this.a.f=A.bh(J.v(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.de_.prototype={
$0(){var x=this.b
x.e=B.f6E(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.de0.prototype={
$0(){return this.a.f=!0},
$S:0}
B.ddW.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.ddX.prototype={
$1(d){return new B.TM(this.a,null)},
$S:z+6}
B.ddY.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.ddV(x))},
$S:12}
B.ddV.prototype={
$0(){return this.a.r=null},
$S:0}
B.de4.prototype={
$1(d){return d.c.a},
$S:z+2}
B.de5.prototype={
$1(d){return d.c.b},
$S:z+2}
B.de3.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.de6(f,e)
h=A.K(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.n(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cN(0,A.Cf(w.gbT4(),new A.da(A.cU(w.gQJ(),new B.de1(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.y
p=new A.ao(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ao(12,12)
r=r?C.f:C.a5
h.push(new A.dA(s.a+f,s.b+e,k,k,k,k,new A.fK(A.aG(!1,new A.aC(m,m,m,m),!0,new A.B(Y.yj,A.d(t.b,k,k,k,k,k,new A.t(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.de2(w,t),k,k,k,k,k,k,k),C.U,!1,0,q,k,k,k,new A.bi(new A.aC(p,p,p,p),new A.at(o,n,C.B,-1)),!0,C.h,C.H,k,k),k))}return new B.PS(D.b8t,new A.aa(i,g,new A.aK(C.Q,k,C.X,C.u,h,k),k),3,0.3,k)},
$S:z+7}
B.de6.prototype={
$1(d){var x=d.c
return new A.x(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.de1.prototype={
$2(d,e){var x=null,w=this.a.gQJ().x
w===$&&A.e()
return A.cF(x,x,x,new B.aVB(this.b.b,this.c,w,x),C.aA)},
$S:105}
B.de2.prototype={
$0(){return this.a.bdp(this.b)},
$S:0}
B.cka.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.ck9.prototype={
$0(){var x=this.a
return x.l(new B.ck8(x,this.b))},
$S:0}
B.ck8.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.e1_.prototype={
$1(d){return d.d===this.a.b},
$S:263}
B.blx.prototype={
$1(d){return C.b.aO(C.m.q(d),2,"0")},
$S:32}
B.bly.prototype={
$1(d){return this.a.k(0,d.a)},
$S:263}
B.blz.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.blA.prototype={
$1(d){return d.length!==0},
$S:1}
B.bls.prototype={
$1(d){return d.a.length!==0},
$S:1512}
B.blu.prototype={
$1(d){return A.n(d)},
$S:25}
B.dbS.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aO.p1$.push(new B.dbM(h))
x=e.w
w=x>0?C.k.a6(e.r/x*100):0
v=e.f
u=v>0?C.k.a6(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hE(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,U.tt,i)
o=A.a([A.F(A.a([D.baI,A.dr(A.d(C.c.cG(p,new B.dbN(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.dbO(h,p),i,o)],t),C.i,i,C.ev,C.e,0,i),C.z],t)
for(n=A.a3(p).i("W<1>"),m=n.i("L.E"),l=0;l<5;++l){k=D.afS[l]
j=A.I(new A.W(p,new B.dbP(k),n),m)
C.c.v(o,A.a([h.bwO(k.a,j),C.z],t))}o.push(C.L)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gaxr()?i:new B.dbQ(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.dd(D.bA2,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.c_(C.o,i,i,i,i,C.f,i,G.kh,i,i,new A.bi(A.q(8),C.A),i,i,i)))}else{h.a.toString
p=$.e3Y()
s.push(H.dd(D.bt8,i,K.ayy,p.gcdx(),A.c_(C.d_,i,i,i,i,C.f,i,G.kh,i,i,new A.bi(A.q(8),C.A),i,i,i)))}if(!h.gaxr()&&q)C.c.v(s,A.a([C.L,D.esw],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aR,A.F(A.a([h.afX(C.d1,C.bw,e.x,"Gerados"),C.V,h.afX(C.dI,C.o,e.y,"J\xe1 existentes"),C.V,h.afX(C.yI,C.cx,e.z,"Erros")],t),C.i,i,C.d,C.e,0,i)],t))
if(r){r=A.ah(C.a0,1)
q=A.q(8)
p=A.a([A.F(A.a([O.Ii,C.N,A.a1(A.d(e.b,i,1,C.x,i,i,E.hn,i,i,i),1)],t),C.i,i,C.d,C.e,0,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.e_C,A.bB(i,i,i,i,i,i,i,i,i,C.q6,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dZS,A.bB(i,i,i,i,i,i,i,i,i,C.UK,m)],n))
C.c.v(p,A.a([C.z,A.eO(A.bB(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bx,i)],t))}p.push(C.z)
p.push(h.ayN("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.ayN("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aR,A.u(i,A.w(p,C.n,i,C.d,C.e,0,C.j),C.h,i,i,new A.r(C.y,i,r,q,i,i,C.l),i,i,i,i,C.ad,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ah(C.a0,1)
r=A.q(8)
C.c.v(s,A.a([C.aR,A.u(i,A.w(A.a([A.u(i,D.er4,C.h,i,i,D.aLp,i,i,i,i,C.lo,i,i,1/0),new A.aa(i,256,A.jR(!0,i,h.e,new B.dbR(e),x,i,i,i,C.bc,i,i,C.C),i)],t),C.n,i,C.d,C.e,0,C.j),C.a1,i,i,new A.r(C.y,i,v,r,i,i,C.l),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bv(!0,i,s,i,i,C.ad,i,i,C.C,!1)},
$S:z+9}
B.dbM.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gdm(w).Q
w.toString
x.fv(w)}},
$S:5}
B.dbO.prototype={
$0(){var x=this.a
return x.l(new B.dbL(x,this.b))},
$S:0}
B.dbL.prototype={
$0(){var x=this.b,w=new A.ab(x,new B.dbK(),A.a3(x).i("ab<1,c>")).di(0)
x=this.a.d
if(w.cG(0,x.ge_(x)))x.a9(0)
else{x.a9(0)
x.v(0,w)}},
$S:0}
B.dbK.prototype={
$1(d){return d.a},
$S:625}
B.dbN.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:263}
B.dbP.prototype={
$1(d){return d.d===this.a.b},
$S:263}
B.dbQ.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.e3Y()
return x.Aj(this.b,A.cs(w.d,y.N))},
$S:0}
B.dbR.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bw
break
case"error":x=C.cx
break
case"skip":x=C.a4
break
default:x=C.a5
break}return new A.B(Ad.Dz,A.eO(A.bB(A.a([A.bB(w,w,w,w,w,w,w,w,w,C.bQ,"["+v.a+"] "),A.bB(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ad(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:90}
B.dbH.prototype={
$1(d){return d.a},
$S:625}
B.dbI.prototype={
$0(){var x=this.a
return x.l(new B.dbG(x,this.b,this.c))},
$S:0}
B.dbG.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kf(x)
else w.v(0,x)},
$S:0}
B.dbJ.prototype={
$0(){var x=this.a
return x.l(new B.dbF(x,this.b,this.c))},
$S:0}
B.dbF.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.crq.prototype={
$0(){},
$S:0};(function aliases(){var x=B.atJ.prototype
x.baM=x.m
x=B.asL.prototype
x.b9w=x.m})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"ec1","eDo",14)
x(B,"f4U","blr",15)
x(B,"f4V","blt",16)
w(B,"f4W",4,null,["$4"],["blv"],17,0)
w(B,"f4X",4,null,["$4"],["blw"],18,0)
var s
v(s=B.apL.prototype,"gbT4",0,0,null,["$1","$0"],["aN5","aN4"],4,0,0)
u(s,"gbu_","Ql",5)
u(B.aAl.prototype,"gcdx","i3",1)
t(s=B.alh.prototype,"gbJl","bJm",10)
t(s,"gbJn","bJo",11)
t(s,"gbJj","bJk",12)
t(s,"gbD5","bD6",13)
u(s,"ga2e","byQ",1)
u(s,"ga2k","bAr",1)
u(s,"gaFP","bBG",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.mO,B.r8,B.BM,B.I3,B.hN,B.a84,B.azl,B.bqr,B.abp,B.II,B.aAl])
w(A.bA,[B.b9N,B.b9O,B.b9P,B.e09,B.e0a,B.e0b,B.e0c,B.e0j,B.e0h,B.e0i,B.e0d,B.e0e,B.dRU,B.dRV,B.ddX,B.de4,B.de5,B.de6,B.e1_,B.blx,B.bly,B.blz,B.blA,B.bls,B.blu,B.dbS,B.dbM,B.dbK,B.dbN,B.dbP,B.dbH])
w(A.cn,[B.e0f,B.e0g,B.e08,B.de3,B.de1,B.dbR])
w(A.c7,[B.dRW,B.c68,B.ddZ,B.de_,B.de0,B.ddW,B.ddY,B.ddV,B.de2,B.cka,B.ck9,B.ck8,B.dbO,B.dbL,B.dbQ,B.dbI,B.dbG,B.dbJ,B.dbF,B.crq])
w(A.S,[B.ais,B.arl,B.aT_])
w(A.Q,[B.Lt,B.TM,B.Lo,B.PS])
w(A.Z,[B.atJ,B.aRE,B.b0P,B.asL])
v(B.apL,B.atJ)
v(B.aVB,A.bx)
v(B.alh,B.asL)
v(B.akP,A.eR)
x(B.atJ,A.et)
x(B.asL,A.iM)})()
A.bl(b.typeUniverse,JSON.parse('{"TM":{"Q":[],"h":[]},"ais":{"S":[],"h":[]},"Lt":{"Q":[],"h":[]},"apL":{"Z":["Lt"]},"aVB":{"bx":[],"aP":[]},"aRE":{"Z":["TM"]},"arl":{"S":[],"h":[]},"Lo":{"Q":[],"h":[]},"b0P":{"Z":["Lo"]},"PS":{"Q":[],"h":[]},"alh":{"Z":["PS"]},"aT_":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{J:x("mO"),A:x("azl"),S:x("o<I3>"),d:x("o<mO>"),T:x("o<a84>"),R:x("o<fQ>"),a:x("o<r8>"),n:x("o<BM>"),v:x("o<dG>"),s:x("o<c>"),o:x("o<bn>"),p:x("o<h>"),z:x("ch<Z<Q>>"),C:x("N<mO>"),j:x("N<@>"),K:x("abp"),P:x("U<c,@>"),f:x("U<@,@>"),g:x("U<c,ct<c>>"),e:x("ab<c,c>"),w:x("dc"),q:x("x"),X:x("C_"),V:x("v4"),F:x("op"),x:x("ax"),Q:x("ct<c>"),N:x("c"),L:x("aM<x>"),t:x("aM<O>"),m:x("f2<II>"),O:x("W<I3>"),U:x("W<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aW5=new A.E(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aLp=new A.r(D.aW5,null,A3.KD,null,null,null,C.l)
D.aVI=new A.E(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b41=new A.is(1,null,null,null,D.aVI,null)
D.b7M=new A.P(20,0,20,24)
D.b7W=new A.P(20,12,20,0)
D.b8t=new A.P(240,240,240,240)
D.adj=x([],A.G("o<abp>"))
D.b9Z=new B.II(!1,"","","",0,0,0,0,0,0,0,D.adj)
D.ei2=new A.H("Selecione as leis",null,E.hn,null,null,null,C.x,null,1,null,null)
D.baI=new A.aN(1,C.P,D.ei2,null)
D.bt8=new A.a7(S.a3r,16,null,null,null,null)
D.bvd=new A.a7(X.ik,20,C.o,null,null,null)
D.bqp=new A.ai(58240,"MaterialIcons",!1)
D.bwC=new A.a7(D.bqp,40,Ab.a_1,null,null,null)
D.bA2=new A.a7(C.du,16,null,null,null,null)
D.ccp=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.b19=new B.hN("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.b1_=new B.hN("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.b0M=new B.hN("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.b10=new B.hN("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.b0T=new B.hN("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.b0V=new B.hN("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.b0W=new B.hN("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.b1g=new B.hN("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.b14=new B.hN("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.b0R=new B.hN("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.b11=new B.hN("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.b18=new B.hN("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.b1b=new B.hN("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.b15=new B.hN("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.b0Q=new B.hN("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.b0U=new B.hN("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.b0Y=new B.hN("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.b13=new B.hN("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.b12=new B.hN("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.b1h=new B.hN("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.b1i=new B.hN("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.b0Z=new B.hN("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.b0X=new B.hN("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.b1j=new B.hN("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.b1f=new B.hN("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.b1a=new B.hN("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.b1c=new B.hN("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.b0P=new B.hN("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.b1k=new B.hN("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.b1e=new B.hN("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.b0O=new B.hN("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.b0N=new B.hN("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.b17=new B.hN("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.b16=new B.hN("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.b0S=new B.hN("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.b1d=new B.hN("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cpL=x([D.b19,D.b1_,D.b0M,D.b10,D.b0T,D.b0V,D.b0W,D.b1g,D.b14,D.b0R,D.b11,D.b18,D.b1b,D.b15,D.b0Q,D.b0U,D.b0Y,D.b13,D.b12,D.b1h,D.b1i,D.b0Z,D.b0X,D.b1j,D.b1f,D.b1a,D.b1c,D.b0P,D.b1k,D.b1e,D.b0O,D.b0N,D.b17,D.b16,D.b0S,D.b1d],A.G("o<hN>"))
D.dZM=new A.bn("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.dZE=new A.bn("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.e_J=new A.bn(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.ctr=x([D.dZM,D.dZE,D.e_J],y.R)
D.fvi=new B.arl("Este artigo n\xe3o cita outros dispositivos.",null)
D.cxX=x([D.fvi],y.p)
D.QI=x([],y.d)
D.fvj=new B.arl("Nenhum artigo cita este dispositivo.",null)
D.cDZ=x([D.fvj],y.p)
D.dFN=new A.X("Constitui\xe7\xe3o","constituicao")
D.dBE=new A.X("C\xf3digos","codigo")
D.dBv=new A.X("Estatutos","estatuto")
D.dGE=new A.X("Leis Especiais","lei-especial")
D.dBP=new A.X("Previdenci\xe1rio","previdenciario")
D.afS=x([D.dFN,D.dBE,D.dBv,D.dGE,D.dBP],A.G("o<+(c,c)>"))
D.dhh={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.GS=new A.a4(D.dhh,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.G("a4<c,c>"))
D.dVe=new A.aa(24,24,K.a4H,null)
D.dVm=new A.aa(32,32,Q.Ps,null)
D.dZG=new A.bn(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.dZQ=new A.bn(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.dZS=new A.bn(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.e_6=new A.bn(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.e_d=new A.bn("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.awc=new A.bn("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.e_j=new A.bn("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.e_s=new A.bn(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.e_C=new A.bn("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.e14=new A.t(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZI=new A.E(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e1L=new A.t(!0,D.aZI,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_J=new A.E(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e2z=new A.t(!0,D.a_J,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3p=new A.t(!0,C.a4,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUP=new A.E(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.e3L=new A.t(!0,C.a5,D.aUP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_o=new A.E(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e4M=new A.t(!0,D.a_o,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e84=new A.t(!0,D.a_J,null,null,null,null,12,null,C.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e20=new A.t(!0,D.a_o,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef3=new A.H("Nenhuma conex\xe3o encontrada",null,D.e20,null,null,null,null,null,null,null,null)
D.ehd=new A.H("Trecho da men\xe7\xe3o:",null,A0.q8,null,null,null,null,null,null,null,null)
D.eng=new A.H("\ud83d\udca1 O que isso significa?",null,A8.IV,null,null,null,null,null,null,null,null)
D.er4=new A.H("Log de atividade",null,R.ayi,null,null,null,null,null,null,null,null)
D.esw=new A.H("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bx,null,null,null,null,null,null,null,null)
D.foM=new B.ais("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Bh=new B.akP(0,"pan")
D.JL=new B.akP(1,"scale")
D.frC=new B.akP(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fk_","eBk",()=>A.V("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"fde","e3Y",()=>{var w=A.GG(D.b9Z)
return new B.aAl(B.f4U(),B.f4V(),B.f4W(),B.f4X(),w)})})()};
(a=>{a["hB6INi3iZjsdkG5em9kv0ZX1sxE="]=a.current})($__dart_deferred_initializers__);