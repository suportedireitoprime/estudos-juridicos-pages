((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,G,Q,R,H,S,T,U,V,W,X,Y,F,Z,I,A_,A0,A1,A2,A3,A4,A5,K,B={
Vf(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
eFw(d,e,f,g,h){return new B.mR(f,d,h,g,e)},
eFy(d){return B.eFx(d)},
eFx(d){var x,w,v=new B.ba5(),u=J.Q(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Vf(t==null?u.h(d,"numero_artigo"):t)
x=B.Vf(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mR(t,x,B.Vf(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eL6(d,e,f,g,h,i){return new B.rf(e,f,g,i,h,d)},
ex2(d){var x=C.b.cF(d,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.V("[\xba\xb0]",!0,!1,!1,!1)
return C.b.p(A.a4(x,w,""))},
f64(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.eDv().hf(0,d),x=new A.nZ(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
u=A.a4(u,t,"")
t=A.V("\\.+$$",!0,!1,!1,!1)
s=A.a4(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
eyG(d,e){var x,w,v,u,t,s=A.V("art(?:igo)?\\.?\\s*"+A.Aj(e)+"[\xba\xb0]?",!1,!1,!1,!1).bq(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcZ(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
f91(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.J(b6,y.J),b8=A.J(b6,b6)
if(c1)for(x=D.GW.gc3(D.GW),x=x.gT(x);x.t();){w=x.gC(x)
v=w.a
u=A.eS(v,b4,b4)<=9?"\xba":""
w=w.b
b7.n(0,v,new B.mR("Art. "+v+u,w,w,C.t,C.t))
b8.n(0,v,b7.h(0,v).a)}for(x=J.af(b9);x.t();){w=x.gC(x)
v=w.a
u=A.V(b5,!1,!1,!1,!1)
u=A.h0(v,u,"",0)
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.p(A.a4(u,t,""))
if(s.length!==0){u=A.V("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.n(0,s,w)
b8.n(0,s,C.b.R(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.ex2(c0)
p=A.a([],y.S)
o=A.ar(b6)
for(x=new A.fh(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.V(b5,!1,!1,!1,!1)
t=A.h0(t,n,"",0)
n=A.V("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.p(A.a4(t,n,""))
for(u=B.f64(new A.X(A.a([u.c,u.b],w),new B.e1I(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.K)(u),++l){k=u[l]
if(k!==m&&b7.W(0,k)){p.push(new B.I9(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cpW[l]
if(!C.c.aO(p,new B.e1J(j)))p.push(new B.I9(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.ar(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.K)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.GW.gcb(D.GW))
else i.v(0,o)
g=new B.e1O()
u=i.$ti.i("X<1>")
f=A.I(new A.X(i,b7.gjE(b7),u),u.i("M.E"))
C.c.bg(f,g)
u=y.O
t=u.i("M.E")
if(x)e=A.I(new A.X(p,new B.e1K(i),u),t)
else e=A.I(new A.X(p,new B.e1L(q),u),t)
d=new B.e1P(b8,q)
a0=A.a([],y.n)
if(v&&b7.W(0,q)){x=A.ar(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.K)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.ar(b6)
for(l=0;l<e.length;e.length===u||(0,A.K)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nN(0,v)
a1=A.I(u,A.N(u).c)
C.c.bg(a1,g)
u=x.c7(v)
a2=A.I(u,A.N(u).c)
C.c.bg(a2,g)
x=v.c7(x)
a3=A.I(x,A.N(x).c)
C.c.bg(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.e1H(new B.e1S(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.k.eu(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.x(C.m.a3(a5,a4)*160+20,C.m.hH(a5,a4)*80+20)))}a6=new B.e1Q()
a7=A.J(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.K)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gT(e),n=new A.jx(t,new B.e1M(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.etR(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.eyG(a6.$1(a9),a8)}u.push(new B.a8k(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gT(e),a9=new A.jx(n,new B.e1N(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.etR(b3==null?"":b3)}b0=b0.c
t.push(new B.a8k(b1,b2,b3,b0.length!==0?b0:B.eyG(a6.$1(w),b1)))}a7.n(0,a8,new B.azO(a8,v,u,t))}return new B.bqJ(a0,e,a7)},
etR(d){return new A.ab(A.a(d.split("\n"),y.s),new B.dTb(),y.e).eW(0,new B.dTc(),new B.dTd())},
b6V(d){return B.f45(d)},
f45(d){var x=0,w=A.m(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$b6V=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.QI
x=1
break}m=$.b3().b
m===$&&A.e()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a1(d).av(0,"numero,caput,texto,paragrafos,incisos").cO(q,q+999).aB(0,C.et),$async$b6V)
case 10:p=f
o=J.dA(p,m)
l=o
J.e0(r,new A.ab(l,B.edG(),A.fk(l).i("ab<b7.E,mR>")))
if(J.am(o)<1000){x=9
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
return A.b(s.a1(d).av(0,"*").c4(500).aB(0,C.et),$async$b6V)
case 11:p=f
n=p
m=J.dA(n,y.P)
l=A.N(m).i("ab<b7.E,mR>")
m=A.I(new A.ab(m,B.edG(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6V,w)},
eQW(d,e,f,g,h){return new B.Lw(f,h,g,d,e,null)},
ex9(d){var x,w,v=A.a([],y.a)
for(x=A.a3(d).i("X<1>"),w=0;w<5;++w)C.c.v(v,new A.X(d,new B.e2z(D.afX[w]),x))
return v},
eJi(d){var x,w
if(d instanceof A.wo){x=d.b
if(y.f.b(x)&&J.r(x,"error")!=null)return A.n(J.r(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.F6)return d.a
return C.b.cF(A.n(d),"Bad state: ","")},
blK(d){return B.eJe(d)},
eJe(d){var x=0,w=A.m(y.C),v,u,t,s,r,q,p,o
var $async$blK=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=$.b3().b
p===$&&A.e()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a1(t).av(0,"numero,caput,texto,incisos,paragrafos").cO(r,r+999).aB(0,C.et),$async$blK)
case 6:q=o.dA(f,s)
C.c.v(u,new A.ab(q,B.edG(),A.N(q).i("ab<b7.E,mR>")).bI(0,new B.blL()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blK,w)},
blM(d){return B.eJf(d)},
eJf(d){var x=0,w=A.m(y.g),v,u,t,s,r,q,p,o,n,m,l,k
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
return A.b(n.h0("contar_cache_por_lei",A.a7(["p_tabela",d.e],u,t),t).aB(0,C.et),$async$blM)
case 3:m,t=l.dA(k.a(f),y.P),n=A.N(t),t=new A.b9(t,t.gD(t),n.i("b9<b7.E>")),n=n.i("b7.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.Q(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.p(J.a_(q))
if(q==null)q=""
s.n(0,q,r.b(o)?J.bI(o,new B.blN(),u).dj(0):A.ar(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blM,w)},
blO(d,e,f,g){return B.eJg(d,e,f,g)},
eJg(d,e,f,g){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$blO=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:q=$.b3().b
q===$&&A.e()
u=q.gaP().e.a
if(u==null)throw A.y(A.aX("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.e()
t=y.N
s=A.a7(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kx("assistente-juridica",A.a7(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aB(0,P.MR),$async$blO)
case 3:r=i.a
if(y.f.b(r)){q=J.Q(r)
if(q.h(r,"error")!=null)throw A.y(A.aX(A.n(q.h(r,"error"))))
v=B.Vf(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$blO,w)},
blP(d,e,f,g){return B.eJh(d,e,f,g)},
eJh(d,e,f,g){var x=0,w=A.m(y.H),v,u
var $async$blP=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&A.e()
v=y.N
x=2
return A.b(u.a1("artigo_ai_cache").eP(0,A.a7(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aB(0,C.et),$async$blP)
case 2:return A.k(null,w)}})
return A.l($async$blP,w)},
eQP(d){return new B.Lr(d,null)},
mR:function mR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ba5:function ba5(){},
ba6:function ba6(){},
ba7:function ba7(){},
rf:function rf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BT:function BT(d,e,f,g){var _=this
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
a8k:function a8k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
azO:function azO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bqJ:function bqJ(d,e,f){this.a=d
this.b=e
this.c=f},
e1I:function e1I(){},
e1J:function e1J(d){this.a=d},
e1O:function e1O(){},
e1K:function e1K(d){this.a=d},
e1L:function e1L(d){this.a=d},
e1P:function e1P(d,e){this.a=d
this.b=e},
e1S:function e1S(d){this.a=d},
e1H:function e1H(d,e,f){this.a=d
this.b=e
this.c=f},
e1Q:function e1Q(){},
e1R:function e1R(){},
e1M:function e1M(d){this.a=d},
e1N:function e1N(d){this.a=d},
dTb:function dTb(){},
dTc:function dTc(){},
dTd:function dTd(){},
aiI:function aiI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c6F:function c6F(d){this.a=d},
Lw:function Lw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aq1:function aq1(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.cs$=d
_.aC$=e
_.c=_.a=null},
dez:function dez(d,e){this.a=d
this.b=e},
deA:function deA(d,e,f){this.a=d
this.b=e
this.c=f},
deB:function deB(d){this.a=d},
dew:function dew(d,e){this.a=d
this.b=e},
dex:function dex(d){this.a=d},
dey:function dey(d){this.a=d},
dev:function dev(d){this.a=d},
deF:function deF(){},
deG:function deG(){},
deE:function deE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deH:function deH(d,e){this.a=d
this.b=e},
deC:function deC(d,e,f){this.a=d
this.b=e
this.c=f},
deD:function deD(d,e){this.a=d
this.b=e},
aW1:function aW1(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
TO:function TO(d,e){this.c=d
this.a=e},
aS4:function aS4(){this.d="citado-por"
this.c=this.a=null},
ckJ:function ckJ(d){this.a=d},
ckI:function ckI(d,e){this.a=d
this.b=e},
ckH:function ckH(d,e){this.a=d
this.b=e},
arD:function arD(d,e){this.c=d
this.a=e},
e2z:function e2z(d){this.a=d},
abF:function abF(d,e,f){this.a=d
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
aAM:function aAM(d,e,f,g,h){var _=this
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
Lr:function Lr(d,e){this.c=d
this.a=e},
b1h:function b1h(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dcr:function dcr(d,e){this.a=d
this.b=e},
dcl:function dcl(d){this.a=d},
dcn:function dcn(d,e){this.a=d
this.b=e},
dck:function dck(d,e){this.a=d
this.b=e},
dcj:function dcj(){},
dcm:function dcm(d){this.a=d},
dco:function dco(d){this.a=d},
dcp:function dcp(d,e){this.a=d
this.b=e},
dcq:function dcq(d){this.a=d},
dcg:function dcg(){},
dch:function dch(d,e,f){this.a=d
this.b=e
this.c=f},
dcf:function dcf(d,e,f){this.a=d
this.b=e
this.c=f},
dci:function dci(d,e,f){this.a=d
this.b=e
this.c=f},
dce:function dce(d,e,f){this.a=d
this.b=e
this.c=f},
au0:function au0(){},
bsR(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.an(0,e)
w=f.an(0,e)
return e.ak(0,w.p0(A.aH(x.ug(w)/t,0,1)))},
eKK(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.an(0,q),o=e.b,n=o.an(0,q),m=e.d,l=m.an(0,q),k=p.ug(n),j=n.ug(n),i=p.ug(l),h=l.ug(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bsR(d,q,o),B.bsR(d,o,x),B.bsR(d,x,m),B.bsR(d,m,q)]
v=A.ep()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bs()},
esR(d,e,f){return Math.log(f/d)/Math.log(e/100)},
euB(d,e){var x,w,v,u,t,s,r=new A.d8(new Float64Array(16))
r.c_(d)
r.kZ(r)
x=e.a
w=e.b
v=new A.dU(new Float64Array(3))
v.ey(x,w,0)
v=r.le(v)
u=e.c
t=new A.dU(new Float64Array(3))
t.ey(u,w,0)
t=r.le(t)
w=e.d
s=new A.dU(new Float64Array(3))
s.ey(u,w,0)
s=r.le(s)
u=new A.dU(new Float64Array(3))
u.ey(x,w,0)
u=r.le(u)
x=new A.dU(new Float64Array(3))
x.c_(v)
w=new A.dU(new Float64Array(3))
w.c_(t)
v=new A.dU(new Float64Array(3))
v.c_(s)
t=new A.dU(new Float64Array(3))
t.c_(u)
return new F.R3(x,w,v,t)},
esE(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.G,w=0;w<4;++w){v=r[w]
u=B.eKK(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.x(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.x(x.a,t)}return B.ecz(x)},
ecz(d){return new A.x(A.dZl(C.k.aZ(d.a,9)),A.dZl(C.k.aZ(d.b,9)))},
eZS(d,e){if(d.u(0,e))return null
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
_.eG$=f
_.bY$=g
_.c=_.a=null},
crZ:function crZ(){},
aTq:function aTq(d,e,f,g,h,i,j){var _=this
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
L=c[824]
M=c[628]
N=c[753]
O=c[572]
P=c[829]
G=c[646]
Q=c[643]
R=c[828]
H=c[321]
S=c[827]
T=c[389]
U=c[400]
V=c[641]
W=c[399]
X=c[364]
Y=c[825]
F=c[111]
Z=c[823]
I=c[110]
A_=c[820]
A0=c[589]
A1=c[651]
A2=c[385]
A3=c[826]
A4=c[396]
A5=c[469]
K=c[653]
B=a.updateHolder(c[6],B)
D=c[818]
A6=c[822]
A7=c[821]
E=c[335]
A8=c[768]
A9=c[338]
Aa=c[341]
Ab=c[792]
Ac=c[501]
Ad=c[631]
Ae=c[819]
B.mR.prototype={}
B.rf.prototype={}
B.BT.prototype={}
B.I9.prototype={}
B.hN.prototype={}
B.a8k.prototype={}
B.azO.prototype={}
B.bqJ.prototype={}
B.aiI.prototype={
A(d){var x=null,w=A.a1(new A.bL(C.a2,x,x,new A.dQ(new B.c6F(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.x,x,x,Aa.AM,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.x,x,x,C.by,C.I,x,x))
u=A.w(u,C.i,x,C.ap,C.e,0,C.j)
t=this.e
return A.v(x,A.cp(!1,new A.b8(C.i6,new A.B(C.ch,A.G(A.a([w,new A.bS(1,C.aq,u,x),A.a1(new A.bL(C.aE,x,x,t==null?W.od:t,x),1)],v),C.i,x,C.d,C.e,0,x),x),x),C.W,!0),C.h,x,x,A9.ld,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Lw.prototype={
J(){return new B.aq1(null,null)}}
B.aq1.prototype={
gQM(){var x,w=this,v=w.w
if(v===$){x=A.bJ(null,A5.dh,null,1,null,w)
w.w!==$&&A.aW()
w.w=x
v=x}return v},
aNq(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gQM()
x.aS(0)
w=x.x
w===$&&A.e()
if(w===0)x.sB(0,0.25)}else{x=v.gQM()
w=x.r
if(!(w!=null&&w.a!=null))x.hC(0)}},
aNp(){return this.aNq(null)},
ah(){var x,w=this
w.b4()
x=w.c
x.toString
w.y=A.nS(x).a
x=w.c
x.toString
w.z=A.ad(x,C.ak,y.w).w.ax
w.aNp()},
a2(){this.a7()
this.QL()},
m(){this.gQM().m()
this.bba()},
QL(){return this.bml()},
bml(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$QL=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bi(),$async$QL)
case 3:j=e
if(s.c!=null)s.l(new B.dez(s,j))
r=s.a
q=r.r
if(q==null)q=D.QI
k.a=q
p=r.c
r=r.f
o=C.b.p(p==null?"":p).toUpperCase()
n=A.ba(B.ex2(r==null?"":r),null)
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
return A.b(B.b6V(r),$async$QL)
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
break}s.l(new B.deA(k,s,m))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$QL,w)},
Qj(){var x=0,w=A.m(y.H),v=this
var $async$Qj=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.l(new B.deB(v))
x=3
return A.b(A.bi(),$async$Qj)
case 3:x=2
return A.b(e.aN("String","grafo-banner-dismissed","1"),$async$Qj)
case 2:return A.k(null,w)}})
return A.l($async$Qj,w)},
bdP(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.dew(x,d))
v=x.c
v.toString
A.dL(C.K,C.D.j(0.3),new B.dex(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).eQ(new B.dey(x))},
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
w=A.v(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.t(w,l,l,r,l,l,C.l),l,l,l,l,C.fu,l,l,l)}else w=l
r=y.p
w=A.a([new B.aiI("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ai(C.o.j(0.2),1)
p=A.q(12)
o=A.a1(A.eQ(A.bD(x?D.ctC:A.a([A.bD(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.e_i,D.e_b,D.e_o,D.dZL],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.e4U,l),1)
n=C.b4.j(0.6)
w.push(A.v(l,A.G(A.a([D.bvm,C.U,o,A.b4(!1,C.H,!0,l,A.aG(!1,l,!0,D.dVi,C.bb,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbuu(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.bb,l,l,C.T)],r),C.n,l,C.d,C.e,0,l),C.h,l,l,new A.t(j,l,q,p,l,l,C.l),l,l,l,N.yl,C.be,l,l,l))}if(m.d)j=C.hR
else if(!i||k.a.length===0||s)j=new A.B(Ae.a1R,A.w(A.a([D.bwL,C.z,D.efh,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,A_.ay3,C.I,l,l)],r),C.i,l,C.ap,C.e,0,C.j),l)
else{j=A.a([A.cO(0,m.bFC(k),l,0,0,0)],r)
if(m.r==null){i=C.y.j(0.9)
r=A.ai(C.a0.j(0.5),1)
q=A.q(999)
j.push(A.bb(l,A.aQ(A.v(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.t(i,l,r,q,l,l,C.l),l,l,l,l,Ac.Nm,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aL(C.Q,l,C.X,C.u,j,l)}w.push(A.a1(j,1))
return A.bE(l,C.L,A.w(w,C.i,l,C.d,C.e,0,C.j),l,l,l)},
bFC(d){var x=d.a,w=A.a3(x).i("ab<1,O>")
return A.d9(new B.deE(this,new A.ab(x,new B.deF(),w).i5(0,C.lY)+180,new A.ab(x,new B.deG(),w).i5(0,C.lY)+100,d))}}
B.aW1.prototype={
aj(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.as()
x=A.aE()
x.r=C.a0.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aX(new A.x(u,t),1,x)
$.as()
s=A.aE()
s.r=C.o.gB(0)
s.c=2
s.b=C.aC
r=A.aE()
r.r=C.o.gB(0)
for(w=this.b,v=w.length,q=y.v,p=-this.d*13,o=this.c,n=0;n<w.length;w.length===v||(0,A.K)(w),++n){m=w[n]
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
a4=new A.bs(i.r,C.a7,null,null,f)
f.push(new A.ci(j,g))
a4.bE()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.b2(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.by(a0)
a4.bE()
j=new A.b2(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.by(i)
a4.bE()
j=new A.dw()
f.push(j)
i=a4.f
if(i!=null)j.by(i)
a4.bE()
a5.b7(a4,r)}},
bm(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.TO.prototype={
J(){return new B.aS4()}}
B.aS4.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,C.Y,y.w).w,p=A.v(s,s,C.h,s,s,new A.t(C.a6.j(0.2),s,s,A.q(999),s,s,C.l),s,4,s,V.yb,s,s,s,40),o=A.a1(A.d(r.b,s,1,C.x,s,s,D.e19,s,s,s),1),n=C.b4.j(0.6),m=y.p
n=A.G(A.a([o,A.b4(!1,C.H,!0,s,A.aG(!1,s,!0,D.dVq,C.bb,!0,s,s,s,s,s,s,s,s,s,s,s,new B.ckJ(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.bb,s,s,C.T)],m),C.i,s,C.d,C.e,0,s)
o=r.c
x=r.d
w=A.G(A.a([t.awR("citado-por","\xc9 citado por",o.length),C.bC,t.awR("cita","Cita",x.length)],m),C.i,s,C.d,C.e,0,s)
if(t.d==="citado-por")if(o.length===0)o=D.cE6
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.K)(o),++u)C.c.v(x,A.a([t.aAq(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cy7
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.K)(x),++u)C.c.v(o,A.a([t.aAq(x[u],!1),C.z],m))}return A.v(s,A.w(A.a([p,new A.B(D.b81,n,s),new A.B(A7.a1A,w,s),A.a1(A.bw(!0,s,o,s,s,D.b7S,s,s,C.C,!1),1)],m),C.i,s,C.d,C.e,0,C.j),C.h,s,s,A6.XR,s,q.a.b*0.8,s,s,s,s,s,s)},
awR(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.b4.j(0.5),u=A.q(12),t=A.q(12),s=f>0?" ("+f+")":""
return A.a1(A.b4(!1,C.H,!0,u,A.aG(!1,t,!0,new A.B(A4.k7,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a6,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.ckI(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.T),1)},
aAq(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.b4.j(0.4):C.o.j(0.1),p=A.ai(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.q(12),n=e?C.mh:C.kN,m=d.b,l=y.p
n=A.a([A.G(A.a([A.an(n,e?C.a6:C.o,s,s,s,14),C.N,A.d(m,s,s,s,s,s,E.hp,s,s,s)],l),C.i,s,C.d,C.e,0,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ai(C.a0.j(0.3),1)
u=A.q(8)
C.c.v(n,A.a([C.z,A.v(s,A.w(A.a([D.ehs,C.aa,this.bX0(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(w,s,v,u,s,s,C.l),s,s,s,C.DQ,Z.a2_,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ai(C.o.j(0.1),1)
v=A.q(8)
u=y.R
t=r.b
n.push(A.v(s,A.w(A.a([D.enw,C.aa,A.eQ(e?A.bD(A.a([D.awi,A.bD(s,s,s,s,s,s,s,s,s,C.bj,m),D.dZV,A.bD(s,s,s,s,s,s,s,s,s,C.bj,t),A.bD(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bD(A.a([D.awi,A.bD(s,s,s,s,s,s,s,s,s,C.bj,t),D.e_x,A.bD(s,s,s,s,s,s,s,s,s,C.bj,m),A.bD(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.e1Q,s)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(x,s,w,v,s,s,C.l),s,s,s,C.DQ,C.pf,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.DQ,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.e2F,s,s,s),s))
return A.v(s,A.w(n,C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(q,s,p,o,s,s,C.l),s,s,s,s,C.be,s,s,s)},
bX0(d,e){var x,w,v,u,t,s,r,q=null,p=A.V("(art(?:igo)?\\.?\\s*"+A.Aj(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.hf(0,d),x=new A.nZ(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bq(r,q,q,C.a4,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bq(t,q,q,C.a4,q,q,q,q,q,q,D.e3S))}if(v<d.length)o.push(A.bD(q,q,q,q,q,q,q,q,q,q,C.b.aw(d,v)))
return A.eQ(A.bD(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e8d,q)}}
B.arD.prototype={
A(d){var x=null
return new A.B(T.kI,A.d(this.c,x,x,x,x,x,C.fb,C.I,x,x),x)}}
B.abF.prototype={}
B.IO.prototype={
u8(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.IO(w,v,u,t,s,r,q,x.w,p,o,n,m)},
c2O(d,e){var x=null
return this.u8(x,x,x,d,x,e,x,x,x,x,x)},
aSN(d){var x=null
return this.u8(x,d,x,x,x,x,x,x,x,x,x)},
c2Q(d,e){var x=null
return this.u8(x,x,x,x,x,x,x,x,d,x,e)},
c2N(d,e){var x=null
return this.u8(d,x,x,x,x,x,x,x,e,x,x)},
c2B(d){var x=null
return this.u8(x,x,d,x,x,x,x,x,x,x,x)},
c2I(d){var x=null
return this.u8(x,x,x,x,x,x,x,d,x,x,x)},
c2D(d){var x=null
return this.u8(x,x,x,x,d,x,x,x,x,x,x)},
c2P(d,e){var x=null
return this.u8(x,x,x,d,x,x,x,x,x,e,x)},
c2G(d){var x=null
return this.u8(x,x,x,x,x,x,d,x,x,x,x)},
c2K(d){var x=null
return this.u8(x,x,x,x,x,x,x,x,x,d,x)}}
B.aAM.prototype={
IW(d,e){var x,w,v,u=new A.aD(Date.now(),0,!1),t=new B.blQ(),s=A.n(t.$1(A.jr(u))),r=A.n(t.$1(A.kT(u)))
t=A.n(t.$1(A.C8(u)))
x=this.f
w=x.a
v=A.I(w.Q,y.K)
v.push(new B.abF(s+":"+r+":"+t,d,e))
x.sB(0,w.c2G(v))},
RA(d){return this.IW(d,"info")},
i4(){this.r=!0
var x=this.f
x.sB(0,x.a.c2K(!1))
this.RA("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
An(d,e){return this.c9F(d,e)},
c9F(b8,b9){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$An=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ex9(b8)
g=A.a3(h).i("X<1>")
f=A.I(new A.X(h,new B.blR(b9),g),g.i("M.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.IO(!0,"","","",0,0,0,h,0,0,0,D.adn))
s.RA("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("M.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.c2O(a6,r.b+" ("+r.c+")"))
s.RA("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$An)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.IW("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aSN(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.J(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$An)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.RA("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.c2Q(0,J.am(q)))
a9=0
case 16:if(!(a9<J.am(q))){x=17
break}if(s.r){x=17
break}o=J.r(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.c2N(n,a9))
b0=J.r(p,n)
b1=A.I(new A.X(D.ccz,new B.blS(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.c2B(a7.y+1))
s.IW("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.c2I(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.E(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.e0(k,o.e)
J.e0(k,o.d)
b3=k
l=new A.X(b3,new B.blT(),A.a3(b3).i("X<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$An)
case 25:j=c1
if(J.xT(j).length===0){b3=A.aX("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$An)
case 26:b3=b4.a
b4.sB(0,b3.c2D(b3.x+1))
s.IW("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a2(b7)
b3=b4.a
b4.sB(0,b3.aSN(b3.z+1))
s.IW("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.eJi(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.hh(C.mb,null,h),$async$An)
case 27:case 19:b1.length===a7||(0,A.K)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.IW("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.c2P(a7,!1))
s.RA("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$An,w)}}
B.Lr.prototype={
J(){return new B.b1h(A.ar(y.N),A.iD(0,!0,null,null))}}
B.b1h.prototype={
gaxH(){var x,w
this.a.toString
x=null
w=$.b3().b
w===$&&A.e()
w=w.gaP().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.ud(x)},
m(){this.e.m()
this.a_()},
A(d){var x,w=null,v=B.ex9(this.a.c)
this.a.toString
x=$.e5A()
return A.bE(w,C.L,A.w(A.a([D.fp3,A.a1(new A.es(x.f,new B.dcr(this,v),w,w,y.m),1)],y.p),C.i,w,C.d,C.e,0,C.j),w,w,w)},
bxp(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.ba
x=A.a3(e).i("ab<1,c>")
w=A.I(new A.ab(e,new B.dcg(),x),x.i("at.E"))
x=k.d
v=new A.X(w,x.gdW(x),A.a3(w).i("X<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ai(C.a0,1)
r=A.q(8)
q=C.b4.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aG(!1,j,!0,A.v(j,A.G(A.a([k.bln(p),C.U,A.d(d,j,j,j,j,j,E.hp,j,j,j),C.bK,A.d(""+v+"/"+w.length,j,j,j,j,j,C.by,j,j,j)],o),C.i,j,C.d,C.e,0,j),C.h,q,j,j,j,j,j,j,A2.ed,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dch(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b48)
m=I.e6Y(C.o,C.f,C.o1,j,C.tQ,!0,x.k(0,e[n].a),C.dN)
l=e[n]
p.push(A.aG(!1,j,!0,new A.B(A1.jx,A.G(A.a([new A.aa(16,16,m,j),C.U,A.v(j,j,C.h,j,j,new A.t(l.f,j,j,j,j,j,C.ag),j,8,j,j,j,j,j,8),C.U,new A.aN(1,C.O,A.d(l.b,j,1,C.x,j,j,M.lO,j,j,j),j),C.U,A.d(l.c,j,j,j,j,j,D.e3v,j,j,j)],o),C.i,j,C.d,C.e,0,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dci(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.v(j,A.w(q,C.i,j,C.d,C.e,0,C.j),C.a1,j,j,new A.t(C.y,j,s,r,j,j,C.l),j,j,j,j,j,j,j,j)},
bln(d){return new A.aa(16,16,I.e6Y(C.o,C.f,C.o1,null,C.tQ,!0,d,C.dN),null)},
ag5(d,e,f,g){var x=null,w=A.ai(C.a0,1),v=A.q(8)
return A.a1(A.v(x,A.w(A.a([A.an(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.J_,x,x,x),A.d(g,x,x,x,x,x,C.by,x,x,x)],y.p),C.i,x,C.d,C.e,0,C.j),C.h,x,x,new A.t(C.y,x,w,v,x,x,C.l),x,x,x,x,C.be,x,x,x),1)},
az5(d,e,f){var x=null,w=y.p
return A.w(A.a([A.G(A.a([A.d(d,x,x,x,x,x,C.by,x,x,x),A.d(e,x,x,x,x,x,C.by,x,x,x)],w),C.i,x,C.ex,C.e,0,x),C.aa,A.dR(A.q(999),A.fL(C.b4,x,C.o,x,8,C.k.K(f,0,1),x),C.a1,x)],w),C.i,x,C.d,C.e,0,C.j)}}
B.au0.prototype={
m(){var x=this,w=x.aC$
if(w!=null)w.U(0,x.gcV())
x.aC$=null
x.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
B.PT.prototype={
J(){var x=null,w=y.z
return new B.aly(new A.ch(x,w),new A.ch(x,w),x,x)}}
B.aly.prototype={
ges(){var x=this.d
if(x===$){this.a.toString
x=F.eSt()
this.d=x}return x},
ga_O(){var x,w=$.aO.b_$.x.h(0,this.e).gaD()
w.toString
x=y.x.a(w).gO(0)
return this.a.f.Al(new A.ac(0,0,0+x.a,0+x.b))},
ga6l(){var x=$.aO.b_$.x.h(0,this.f).gaD()
x.toString
x=y.x.a(x).gO(0)
return new A.ac(0,0,0+x.a,0+x.b)},
J_(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.G)){x=new A.d8(new Float64Array(16))
x.c_(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.d8(new Float64Array(16))
w.c_(a0)
w.dF(a1.a,a1.b,0,1)
v=B.euB(w,d.ga6l())
if(d.ga_O().gaa1(0))return w
x=d.ga_O()
u=d.ay
t=A.hD()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dF(q/2,o/2,0,1)
t.qc(u)
t.dF(-q/2,-o/2,0,1)
u=new A.dU(new Float64Array(3))
u.ey(r,x,0)
u=t.le(u)
q=new A.dU(new Float64Array(3))
q.ey(s,x,0)
q=t.le(q)
x=new A.dU(new Float64Array(3))
x.ey(s,p,0)
x=t.le(x)
s=new A.dU(new Float64Array(3))
s.ey(r,p,0)
s=t.le(s)
r=new Float64Array(3)
new A.dU(r).c_(u)
u=new Float64Array(3)
new A.dU(u).c_(q)
q=new Float64Array(3)
new A.dU(q).c_(x)
x=new Float64Array(3)
new A.dU(x).c_(s)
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
x=new A.dU(new Float64Array(3))
x.ey(m,l,0)
u=new A.dU(new Float64Array(3))
u.ey(k,l,0)
s=new A.dU(new Float64Array(3))
s.ey(k,j,0)
r=new A.dU(new Float64Array(3))
r.ey(m,j,0)
q=new A.dU(new Float64Array(3))
q.c_(x)
x=new A.dU(new Float64Array(3))
x.c_(u)
u=new A.dU(new Float64Array(3))
u.c_(s)
s=new A.dU(new Float64Array(3))
s.c_(r)
i=new F.R3(q,x,u,s)
h=B.esE(i,v)
if(h.u(0,C.G))return w
x=w.Bf().a
u=x[0]
x=x[1]
g=a0.o_()
u-=h.a*g
x-=h.b*g
f=new A.d8(new Float64Array(16))
f.c_(a0)
s=new A.dU(new Float64Array(3))
s.ey(u,x,0)
f.Nj(s)
e=B.esE(i,B.euB(f,d.ga6l()))
if(e.u(0,C.G))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.d8(new Float64Array(16))
x.c_(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.d8(new Float64Array(16))
s.c_(a0)
r=new A.dU(new Float64Array(3))
r.ey(u,x,0)
s.Nj(r)
return s},
ajR(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.d8(new Float64Array(16))
x.c_(d)
return x}w=q.ges().a.o_()
x=q.ga6l()
v=q.ga_O()
u=q.ga6l()
t=q.ga_O()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aH(s,t.ax,t.at)/w
x=new A.d8(new Float64Array(16))
x.c_(d)
x.kn(r,r,r,1)
return x},
bH7(d,e,f){var x,w,v,u
if(e===0){x=new A.d8(new Float64Array(16))
x.c_(d)
return x}w=this.ges().n8(f)
x=new A.d8(new Float64Array(16))
x.c_(d)
v=w.a
u=w.b
x.dF(v,u,0,1)
x.qc(-e)
x.dF(-v,-u,0,1)
return x},
a1X(d){var x
A:{x=!0
if(D.frU===d){x=!1
break A}if(D.JN===d){this.a.toString
break A}if(D.Bm===d||d==null){this.a.toString
break A}x=null}return x},
aEP(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.JN
else return D.Bm},
bJW(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aS(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.U(0,v.ga2l())
v.r=null}x=v.z
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aS(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.U(0,v.ga2r())
v.w=null}v.Q=v.ch=null
v.at=v.ges().a.o_()
v.as=v.ges().n8(d.b)
v.ax=v.ay},
bJY(d){var x,w,v,u,t,s,r=this,q=r.ges().a.o_(),p=r.x=d.c,o=r.ges().n8(p),n=r.ch
if(n===D.Bm)n=r.ch=r.aEP(d)
else if(n==null){n=r.aEP(d)
r.ch=n}if(!r.a1X(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ges().sB(0,r.ajR(r.ges().a,n*d.d/q))
x=r.ges().n8(p)
n=r.ges()
w=r.ges().a
v=r.as
v.toString
n.sB(0,r.J_(w,x.an(0,v)))
u=r.ges().n8(p)
p=r.as
p.toString
if(!B.ecz(p).u(0,B.ecz(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ges().sB(0,r.bH7(r.ges().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eZS(n,o)}n=r.as
n.toString
s=o.an(0,n)
r.ges().sB(0,r.J_(r.ges().a,s))
r.as=r.ges().n8(p)
break}r.a.toString},
bJU(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.U(0,l.ga2l())
x=l.w
if(x!=null)x.a.U(0,l.ga2r())
x=l.y
x===$&&A.e()
x.sB(0,x.a)
x=l.z
x===$&&A.e()
x.sB(0,x.a)
x=l.ch
if(!l.a1X(x)){l.Q=null
return}A:{if(D.Bm===x){x=d.a.a
if(x.gdw()<50){l.Q=null
return}w=l.ges().a.Bf().a
v=w[0]
w=w[1]
l.a.toString
u=A.Y5(0.0000135,v,x.a,0)
l.a.toString
t=A.Y5(0.0000135,w,x.b,0)
x=x.gdw()
l.a.toString
s=B.esR(x,0.0000135,10)
x=u.gAd()
r=t.gAd()
q=y.L
p=q.i("ho<bt.T>")
o=l.y
l.r=new A.aY(o,new A.ho(new A.hl(C.n9),new A.aM(new A.x(v,w),new A.x(x,r),q),p),p.i("aY<bt.T>"))
o.e=A.cM(0,0,C.k.a6(s*1000),0,0)
o.ai(0,l.ga2l())
l.y.ca(0)
break A}if(D.JN===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ges().a.o_()
l.a.toString
m=A.Y5(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.esR(w,0.0000135,0.1)
x=m.jf(0,s)
w=y.t
v=w.i("ho<bt.T>")
r=l.z
l.w=new A.aY(r,new A.ho(new A.hl(C.n9),new A.aM(n,x,w),v),v.i("aY<bt.T>"))
r.e=A.cM(0,0,C.k.a6(s*1000),0,0)
r.ai(0,l.ga2r())
l.z.ca(0)
break A}break A}},
bDH(d){var x,w,v,u,t,s,r,q=this,p=d.geo(),o=d.gbF(d)
if(y.V.b(d)){x=d.gdN(d)===C.h1
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gjg())
w=d.gjg()
v=A.K6(d.gee(d),null,w,x)
if(!q.a1X(D.Bm)){q.a.toString
return}u=q.ges().n8(p)
t=q.ges().n8(p.an(0,v))
q.ges().sB(0,q.J_(q.ges().a,t.an(0,u)))
q.a.toString
return}if(d.gjg().b===0)return
x=d.gjg()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gip(d)
else return
q.a.toString
if(!q.a1X(D.JN))return
u=q.ges().n8(p)
q.ges().sB(0,q.ajR(q.ges().a,s))
r=q.ges().n8(p)
q.ges().sB(0,q.J_(q.ges().a,r.an(0,u)))
q.a.toString},
bzr(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.e()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.U(0,r.ga2l())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.ges().a.Bf().a
x=q[0]
q=q[1]
w=r.ges()
v=r.ges().a
u=r.ges()
t=r.r
s=t.b
t=t.a
w.sB(0,r.J_(v,u.n8(s.aa(0,t.gB(t))).an(0,r.ges().n8(new A.x(x,q)))))},
bB2(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.U(0,s.ga2r())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aa(0,r.gB(r))
r=s.ges().a.o_()
x=s.ges()
v=s.x
v===$&&A.e()
u=x.n8(v)
s.ges().sB(0,s.ajR(s.ges().a,w/r))
t=s.ges().n8(s.x)
s.ges().sB(0,s.J_(s.ges().a,t.an(0,u)))},
bCh(){this.l(new B.crZ())},
a2(){var x=this,w=null
x.a7()
x.y=A.bJ(w,w,w,1,w,x)
x.z=A.bJ(w,w,w,1,w,x)
x.ges().ai(0,x.gaGa())},
aI(d){this.aT(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.e()
w.m()
w=x.z
w===$&&A.e()
w.m()
x.ges().U(0,x.gaGa())
x.a.toString
w=x.ges()
w.a4$=$.aA()
w.X$=0
x.b9V()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ges().a
w=u.a.w
v=new B.aTq(w,u.e,C.u,!0,x,t,t)
return A.qa(C.ii,A.cd(C.bs,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbJT(),u.gbJV(),u.gbJX(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.x(0,-0.005)),u.f,t,t,t,t,t,u.gbDG(),t)}}
B.aTq.prototype={
A(d){var x=this,w=A.qx(x.w,new A.hR(x.c,x.d),null,null,x.r,!0)
return A.kC(w,x.e,null)}}
B.al5.prototype={
P(){return"_GestureType."+this.b}}
B.at2.prototype={
aU(){this.ba()
this.c1()
this.h4()},
m(){var x=this,w=x.bY$
if(w!=null)w.U(0,x.gfW())
x.bY$=null
x.a_()}}
var z=a.updateTypes(["C(I9)","~()","O(BT)","BT(c,x)","~([C?])","a6<~>()","TO(A)","PT(A,aF)","x(BT)","oq(A,IO,h?)","~(zb)","~(Fk)","~(tH)","~(n1)","mR(U<c,@>)","a6<L<mR>>(rf)","a6<U<c,cu<c>>>(rf)","a6<c>(c,c,c,c)","a6<~>(rf,c,c,c)"])
B.ba5.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bI(d,new B.ba6(),y.N).bI(0,new B.ba7())
x=A.I(x,x.$ti.i("M.E"))}else x=B.Vf(d).length===0?C.t:A.a([B.Vf(d)],y.s)
return x},
$S:381}
B.ba6.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"texto")
x=B.Vf(w==null?x.h(d,"caput"):w)}else x=B.Vf(d)
return x},
$S:25}
B.ba7.prototype={
$1(d){return d.length!==0},
$S:1}
B.e1I.prototype={
$1(d){return d.length!==0},
$S:1}
B.e1J.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.e1O.prototype={
$2(d,e){var x=A.ba(d,null),w=A.ba(e,null)
if(x!=null&&w!=null)return C.m.ac(x,w)
return C.b.ac(d,e)},
$S:58}
B.e1K.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.e1L.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.e1P.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.BT(d,x,e,d===this.b)},
$S:z+3}
B.e1S.prototype={
$1(d){var x=this.a
return 20+C.m.K(x-d,0,x)*80/2},
$S:178}
B.e1H.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.x(e,u+v*80)))},
$S:1523}
B.e1Q.prototype={
$1(d){return new A.X(A.a([d.c,d.b],y.s),new B.e1R(),y.U).a5(0,"\n")},
$S:1524}
B.e1R.prototype={
$1(d){return d.length!==0},
$S:1}
B.e1M.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.e1N.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dTb.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.dTc.prototype={
$1(d){return d.length!==0},
$S:1}
B.dTd.prototype={
$0(){return""},
$S:42}
B.c6F.prototype={
$0(){return A.dt(this.a)},
$S:0}
B.dez.prototype={
$0(){return this.a.f=A.bh(J.r(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.deA.prototype={
$0(){var x=this.b
x.e=B.f91(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.deB.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dew.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.dex.prototype={
$1(d){return new B.TO(this.a,null)},
$S:z+6}
B.dey.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.dev(x))},
$S:12}
B.dev.prototype={
$0(){return this.a.r=null},
$S:0}
B.deF.prototype={
$1(d){return d.c.a},
$S:z+2}
B.deG.prototype={
$1(d){return d.c.b},
$S:z+2}
B.deE.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.deH(f,e)
h=A.J(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
h.n(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cO(0,A.Cl(w.gbTK(),new A.dc(A.cU(w.gQM(),new B.deC(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.K)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.y
p=new A.ao(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ao(12,12)
r=r?C.f:C.a5
h.push(new A.dC(s.a+f,s.b+e,k,k,k,k,new A.fN(A.aG(!1,new A.aB(m,m,m,m),!0,new A.B(Y.yh,A.d(t.b,k,k,k,k,k,new A.u(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.deD(w,t),k,k,k,k,k,k,k),C.T,!1,0,q,k,k,k,new A.bj(new A.aB(p,p,p,p),new A.av(o,n,C.B,-1)),!0,C.h,C.H,k,k),k))}return new B.PT(D.b8z,new A.aa(i,g,new A.aL(C.Q,k,C.X,C.u,h,k),k),3,0.3,k)},
$S:z+7}
B.deH.prototype={
$1(d){var x=d.c
return new A.x(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.deC.prototype={
$2(d,e){var x=null,w=this.a.gQM().x
w===$&&A.e()
return A.cH(x,x,x,new B.aW1(this.b.b,this.c,w,x),C.aA)},
$S:105}
B.deD.prototype={
$0(){return this.a.bdP(this.b)},
$S:0}
B.ckJ.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
B.ckI.prototype={
$0(){var x=this.a
return x.l(new B.ckH(x,this.b))},
$S:0}
B.ckH.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.e2z.prototype={
$1(d){return d.d===this.a.b},
$S:222}
B.blQ.prototype={
$1(d){return C.b.aQ(C.m.q(d),2,"0")},
$S:34}
B.blR.prototype={
$1(d){return this.a.k(0,d.a)},
$S:222}
B.blS.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.blT.prototype={
$1(d){return d.length!==0},
$S:1}
B.blL.prototype={
$1(d){return d.a.length!==0},
$S:1526}
B.blN.prototype={
$1(d){return A.n(d)},
$S:25}
B.dcr.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aO.p1$.push(new B.dcl(h))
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
o=A.a([A.G(A.a([D.baO,A.du(A.d(C.c.cH(p,new B.dcm(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.dcn(h,p),i,o)],t),C.i,i,C.ex,C.e,0,i),C.z],t)
for(n=A.a3(p).i("X<1>"),m=n.i("M.E"),l=0;l<5;++l){k=D.afX[l]
j=A.I(new A.X(p,new B.dco(k),n),m)
C.c.v(o,A.a([h.bxp(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gaxH()?i:new B.dcp(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.de(D.bAa,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.c1(C.o,i,i,i,i,C.f,i,G.kh,i,i,new A.bj(A.q(8),C.A),i,i,i)))}else{h.a.toString
p=$.e5A()
s.push(H.de(D.btf,i,K.ayF,p.gceg(),A.c1(C.d0,i,i,i,i,C.f,i,G.kh,i,i,new A.bj(A.q(8),C.A),i,i,i)))}if(!h.gaxH()&&q)C.c.v(s,A.a([C.M,D.esJ],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aR,A.G(A.a([h.ag5(C.d5,C.bw,e.x,"Gerados"),C.U,h.ag5(C.dI,C.o,e.y,"J\xe1 existentes"),C.U,h.ag5(C.yI,C.cx,e.z,"Erros")],t),C.i,i,C.d,C.e,0,i)],t))
if(r){r=A.ai(C.a0,1)
q=A.q(8)
p=A.a([A.G(A.a([O.Il,C.N,A.a1(A.d(e.b,i,1,C.x,i,i,E.hp,i,i,i),1)],t),C.i,i,C.d,C.e,0,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.e_H,A.bD(i,i,i,i,i,i,i,i,i,C.q6,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dZX,A.bD(i,i,i,i,i,i,i,i,i,C.UM,m)],n))
C.c.v(p,A.a([C.z,A.eQ(A.bD(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.by,i)],t))}p.push(C.z)
p.push(h.az5("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.az5("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aR,A.v(i,A.w(p,C.n,i,C.d,C.e,0,C.j),C.h,i,i,new A.t(C.y,i,r,q,i,i,C.l),i,i,i,i,C.ac,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ai(C.a0,1)
r=A.q(8)
C.c.v(s,A.a([C.aR,A.v(i,A.w(A.a([A.v(i,D.erk,C.h,i,i,D.aLw,i,i,i,i,C.lo,i,i,1/0),new A.aa(i,256,A.jR(!0,i,h.e,new B.dcq(e),x,i,i,i,C.be,i,i,C.C),i)],t),C.n,i,C.d,C.e,0,C.j),C.a1,i,i,new A.t(C.y,i,v,r,i,i,C.l),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bw(!0,i,s,i,i,C.ac,i,i,C.C,!1)},
$S:z+9}
B.dcl.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gde(w).Q
w.toString
x.fv(w)}},
$S:5}
B.dcn.prototype={
$0(){var x=this.a
return x.l(new B.dck(x,this.b))},
$S:0}
B.dck.prototype={
$0(){var x=this.b,w=new A.ab(x,new B.dcj(),A.a3(x).i("ab<1,c>")).dj(0)
x=this.a.d
if(w.cH(0,x.gdW(x)))x.a9(0)
else{x.a9(0)
x.v(0,w)}},
$S:0}
B.dcj.prototype={
$1(d){return d.a},
$S:556}
B.dcm.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:222}
B.dco.prototype={
$1(d){return d.d===this.a.b},
$S:222}
B.dcp.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.e5A()
return x.An(this.b,A.ct(w.d,y.N))},
$S:0}
B.dcq.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bw
break
case"error":x=C.cx
break
case"skip":x=C.a6
break
default:x=C.a5
break}return new A.B(Ad.DC,A.eQ(A.bD(A.a([A.bD(w,w,w,w,w,w,w,w,w,C.bQ,"["+v.a+"] "),A.bD(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:89}
B.dcg.prototype={
$1(d){return d.a},
$S:556}
B.dch.prototype={
$0(){var x=this.a
return x.l(new B.dcf(x,this.b,this.c))},
$S:0}
B.dcf.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kh(x)
else w.v(0,x)},
$S:0}
B.dci.prototype={
$0(){var x=this.a
return x.l(new B.dce(x,this.b,this.c))},
$S:0}
B.dce.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.crZ.prototype={
$0(){},
$S:0};(function aliases(){var x=B.au0.prototype
x.bba=x.m
x=B.at2.prototype
x.b9V=x.m})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"edG","eFy",14)
x(B,"f7f","blK",15)
x(B,"f7g","blM",16)
w(B,"f7h",4,null,["$4"],["blO"],17,0)
w(B,"f7i",4,null,["$4"],["blP"],18,0)
var s
v(s=B.aq1.prototype,"gbTK",0,0,null,["$1","$0"],["aNq","aNp"],4,0,0)
u(s,"gbuu","Qj",5)
u(B.aAM.prototype,"gceg","i4",1)
t(s=B.aly.prototype,"gbJV","bJW",10)
t(s,"gbJX","bJY",11)
t(s,"gbJT","bJU",12)
t(s,"gbDG","bDH",13)
u(s,"ga2l","bzr",1)
u(s,"ga2r","bB2",1)
u(s,"gaGa","bCh",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[B.mR,B.rf,B.BT,B.I9,B.hN,B.a8k,B.azO,B.bqJ,B.abF,B.IO,B.aAM])
w(A.bA,[B.ba5,B.ba6,B.ba7,B.e1I,B.e1J,B.e1K,B.e1L,B.e1S,B.e1Q,B.e1R,B.e1M,B.e1N,B.dTb,B.dTc,B.dex,B.deF,B.deG,B.deH,B.e2z,B.blQ,B.blR,B.blS,B.blT,B.blL,B.blN,B.dcr,B.dcl,B.dcj,B.dcm,B.dco,B.dcg])
w(A.cj,[B.e1O,B.e1P,B.e1H,B.deE,B.deC,B.dcq])
w(A.c3,[B.dTd,B.c6F,B.dez,B.deA,B.deB,B.dew,B.dey,B.dev,B.deD,B.ckJ,B.ckI,B.ckH,B.dcn,B.dck,B.dcp,B.dch,B.dcf,B.dci,B.dce,B.crZ])
w(A.T,[B.aiI,B.arD,B.aTq])
w(A.R,[B.Lw,B.TO,B.Lr,B.PT])
w(A.Z,[B.au0,B.aS4,B.b1h,B.at2])
v(B.aq1,B.au0)
v(B.aW1,A.by)
v(B.aly,B.at2)
v(B.al5,A.eR)
x(B.au0,A.ez)
x(B.at2,A.iP)})()
A.bk(b.typeUniverse,JSON.parse('{"TO":{"R":[],"h":[]},"aiI":{"T":[],"h":[]},"Lw":{"R":[],"h":[]},"aq1":{"Z":["Lw"]},"aW1":{"by":[],"aR":[]},"aS4":{"Z":["TO"]},"arD":{"T":[],"h":[]},"Lr":{"R":[],"h":[]},"b1h":{"Z":["Lr"]},"PT":{"R":[],"h":[]},"aly":{"Z":["PT"]},"aTq":{"T":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{J:x("mR"),A:x("azO"),S:x("o<I9>"),d:x("o<mR>"),T:x("o<a8k>"),R:x("o<fS>"),a:x("o<rf>"),n:x("o<BT>"),v:x("o<dI>"),s:x("o<c>"),o:x("o<bq>"),p:x("o<h>"),z:x("ch<Z<R>>"),C:x("L<mR>"),j:x("L<@>"),K:x("abF"),P:x("U<c,@>"),f:x("U<@,@>"),g:x("U<c,cu<c>>"),e:x("ab<c,c>"),w:x("dd"),q:x("x"),X:x("C6"),V:x("va"),F:x("ou"),x:x("ax"),Q:x("cu<c>"),N:x("c"),L:x("aM<x>"),t:x("aM<O>"),m:x("es<IO>"),O:x("X<I9>"),U:x("X<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aWf=new A.F(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aLw=new A.t(D.aWf,null,A3.KF,null,null,null,C.l)
D.aVS=new A.F(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b48=new A.it(1,null,null,null,D.aVS,null)
D.b7S=new A.P(20,0,20,24)
D.b81=new A.P(20,12,20,0)
D.b8z=new A.P(240,240,240,240)
D.adn=x([],A.D("o<abF>"))
D.ba4=new B.IO(!1,"","","",0,0,0,0,0,0,0,D.adn)
D.eih=new A.H("Selecione as leis",null,E.hp,null,null,null,C.x,null,1,null,null)
D.baO=new A.aN(1,C.O,D.eih,null)
D.btf=new A.a8(S.a3t,16,null,null,null,null)
D.bvm=new A.a8(X.ik,20,C.o,null,null,null)
D.bqv=new A.ah(58240,"MaterialIcons",!1)
D.bwL=new A.a8(D.bqv,40,Ab.a_4,null,null,null)
D.bAa=new A.a8(C.du,16,null,null,null,null)
D.ccz=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.b1g=new B.hN("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.b16=new B.hN("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.b0T=new B.hN("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.b17=new B.hN("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.b1_=new B.hN("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.b11=new B.hN("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.b12=new B.hN("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.b1n=new B.hN("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.b1b=new B.hN("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.b0Y=new B.hN("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.b18=new B.hN("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.b1f=new B.hN("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.b1i=new B.hN("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.b1c=new B.hN("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.b0X=new B.hN("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.b10=new B.hN("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.b14=new B.hN("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.b1a=new B.hN("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.b19=new B.hN("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.b1o=new B.hN("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.b1p=new B.hN("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.b15=new B.hN("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.b13=new B.hN("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.b1q=new B.hN("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.b1m=new B.hN("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.b1h=new B.hN("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.b1j=new B.hN("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.b0W=new B.hN("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.b1r=new B.hN("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.b1l=new B.hN("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.b0V=new B.hN("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.b0U=new B.hN("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.b1e=new B.hN("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.b1d=new B.hN("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.b0Z=new B.hN("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.b1k=new B.hN("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cpW=x([D.b1g,D.b16,D.b0T,D.b17,D.b1_,D.b11,D.b12,D.b1n,D.b1b,D.b0Y,D.b18,D.b1f,D.b1i,D.b1c,D.b0X,D.b10,D.b14,D.b1a,D.b19,D.b1o,D.b1p,D.b15,D.b13,D.b1q,D.b1m,D.b1h,D.b1j,D.b0W,D.b1r,D.b1l,D.b0V,D.b0U,D.b1e,D.b1d,D.b0Z,D.b1k],A.D("o<hN>"))
D.dZR=new A.bq("Este mapa mostra como os artigos desta lei ",null,null,C.a4,null,null,null,null,null,null,null)
D.dZJ=new A.bq("se citam entre si",null,null,C.a4,null,null,null,null,null,null,C.bj)
D.e_O=new A.bq(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.ctC=x([D.dZR,D.dZJ,D.e_O],y.R)
D.fvA=new B.arD("Este artigo n\xe3o cita outros dispositivos.",null)
D.cy7=x([D.fvA],y.p)
D.QI=x([],y.d)
D.fvB=new B.arD("Nenhum artigo cita este dispositivo.",null)
D.cE6=x([D.fvB],y.p)
D.dFT=new A.W("Constitui\xe7\xe3o","constituicao")
D.dBK=new A.W("C\xf3digos","codigo")
D.dBB=new A.W("Estatutos","estatuto")
D.dGK=new A.W("Leis Especiais","lei-especial")
D.dBV=new A.W("Previdenci\xe1rio","previdenciario")
D.afX=x([D.dFT,D.dBK,D.dBB,D.dGK,D.dBV],A.D("o<+(c,c)>"))
D.dhq={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.GW=new A.a5(D.dhq,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.D("a5<c,c>"))
D.dVi=new A.aa(24,24,K.a4J,null)
D.dVq=new A.aa(32,32,Q.Pt,null)
D.dZL=new A.bq(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.dZV=new A.bq(" faz refer\xeancia direta ao ",null,null,C.a4,null,null,null,null,null,null,null)
D.dZX=new A.bq(", ",null,null,C.a4,null,null,null,null,null,null,null)
D.e_b=new A.bq(" \xe0 esquerda e ",null,null,C.a4,null,null,null,null,null,null,null)
D.e_i=new A.bq("quem cita ele",null,null,C.a4,null,null,null,null,null,null,C.bj)
D.awi=new A.bq("O ",null,null,C.a4,null,null,null,null,null,null,null)
D.e_o=new A.bq("quem ele cita",null,null,C.a4,null,null,null,null,null,null,C.bj)
D.e_x=new A.bq(" menciona o ",null,null,C.a4,null,null,null,null,null,null,null)
D.e_H=new A.bq("Artigo: ",null,null,C.a4,null,null,null,null,null,null,null)
D.e19=new A.u(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZS=new A.F(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e1Q=new A.u(!0,D.aZS,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_M=new A.F(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e2F=new A.u(!0,D.a_M,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3v=new A.u(!0,C.a6,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUZ=new A.F(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.e3S=new A.u(!0,C.a5,D.aUZ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_r=new A.F(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e4U=new A.u(!0,D.a_r,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8d=new A.u(!0,D.a_M,null,null,null,null,12,null,C.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e25=new A.u(!0,D.a_r,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efh=new A.H("Nenhuma conex\xe3o encontrada",null,D.e25,null,null,null,null,null,null,null,null)
D.ehs=new A.H("Trecho da men\xe7\xe3o:",null,A0.q8,null,null,null,null,null,null,null,null)
D.enw=new A.H("\ud83d\udca1 O que isso significa?",null,A8.IX,null,null,null,null,null,null,null,null)
D.erk=new A.H("Log de atividade",null,R.ayo,null,null,null,null,null,null,null,null)
D.esJ=new A.H("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.by,null,null,null,null,null,null,null,null)
D.fp3=new B.aiI("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Bm=new B.al5(0,"pan")
D.JN=new B.al5(1,"scale")
D.frU=new B.al5(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fmu","eDv",()=>A.V("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"ffD","e5A",()=>{var w=A.GM(D.ba4)
return new B.aAM(B.f7f(),B.f7g(),B.f7h(),B.f7i(),w)})})()};
(a=>{a["Ixbtdh8GGBZg1T2CmqZUj5A7OJk="]=a.current})($__dart_deferred_initializers__);