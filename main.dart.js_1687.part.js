((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,F,A_,A0,A1,A2,A3,A4,S,M,A5,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,K,N,T,Af,Ag,Ah,Ai,C={
kf(d){var w=d==null?null:F.b.p(J.a_(d))
return w==null?"":w},
et2(d){var w
if(typeof d=="number")w=F.k.ab(d)
else{w=D.ba(D.n(d==null?"":d),null)
if(w==null)w=0}return w},
ed5(d){var w,v,u="Medida Provis\xf3ria",t=J.Q(d),s=C.kf(t.h(d,"categoria")).toLowerCase(),r=C.kf(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=C.kf(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=C.kf(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=C.kf(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.R(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.R(p,"Estatuto"))return"Estatutos"
if(A.dS8.k(0,v))return"Leis Penais"
t=!0
if(!F.b.R(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=D.V("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dR_.k(0,v)||F.b.R(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.R(v,"decreto-")||F.b.R(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.R(w,u))return"Medidas Provis\xf3rias"
if(A.dRh.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
f_7(d){var w
switch(d){case"C\xf3digos":w=F.aV
break
case"Estatutos":w=F.bW
break
case"Leis Penais":w=F.cn
break
case"OAB":w=F.co
break
case"Complementares":w=F.d7
break
case"Decretos":w=F.ON
break
case"Decretos-Leis":w=F.kb
break
default:w=F.fx
break}return w},
f8i(d,e){var w,v,u,t,s,r,q,p=null,o="descricao",n=J.Q(d),m=n.h(d,"slug")
if(m==null)m=n.h(d,"tabela_nome")
w=C.kf(m==null?n.h(d,"id"):m).toLowerCase()
m=n.h(d,"nome")
v=C.kf(m==null?n.h(d,"titulo"):m)
if(w.length===0||v.length===0)return p
if(F.b.R(w,"constituicao-")||C.kf(n.h(d,"categoria")).toLowerCase()==="constituicao")return p
u=A.GV.h(0,w)
if(u==null)u=w
m=n.h(d,"total_artigos")
if(m==null)m=n.h(d,"artigos_total")
t=C.et2(m==null?n.h(d,"total"):m)
for(s=0;s<10;++s){r=A.mw[s]
if(r.a===u)return C.esG(new C.jQ(w,r.b,r.c,r.d,r.e,r.f,r.r,C.ed5(d),t,p,p),e,w)}q=C.ed5(d)
m=C.kf(n.h(d,"sigla")).length===0?w.toUpperCase():C.kf(n.h(d,"sigla"))
n=C.kf(n.h(d,o)).length===0?C.kf(n.h(d,"ementa")):C.kf(n.h(d,o))
return C.esG(new C.jQ(w,v,m,n,1,F.cO,C.f_7(q),q,t,p,p),e,w)},
esG(d,e,f){var w,v=J.Q(e),u=v.h(e,f)
if(u==null){w=A.GV.h(0,f)
u=v.h(e,w==null?"":w)}if(u==null)v=d
else{v=u.b
v=v>0?v:d.x
v=new C.jQ(d.a,d.b,d.c,d.d,d.e,d.f,d.r,d.w,v,u.gc24(),u.c)}return v},
b65(d){return x.f.b(d)?D.bQ(d,x.N,x.z):F.bJ},
b62(d){var w,v
if(x.j.b(d)){w=D.a([],x.s)
for(v=J.af(d);v.t();)w.push(D.n(v.gC(v)))}else w=F.t
return w},
fdG(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=C.b65(J.r(d,"audio_transcricao")),g=D.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fs(f,x.f),v=J.af(w.a),w=w.$ti,u=new D.hk(v,w.i("hk<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=D.bQ(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.k.ab(q)
else{q=D.ba(D.n(q==null?"":q),j)
if(q==null)q=0}p=D.c7(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=D.c7(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.p(J.a_(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.p(J.a_(m))
switch(m==null?"":m){case"titulo":m=G.b6
break
case"topico":m=G.eL
break
case"citacao":m=I.jz
break
case"destaque":m=G.c2
break
default:m=E.w
break}g.push(new B.Y(q,p,o,n,m,j))}l=D.J(x.S,x.Z)
k=C.b65(h.h(0,"tabela"))
if(k.gbA(k)){w=C.et2(k.h(0,i))
v=C.kf(k.h(0,"titulo"))
u=C.b62(k.h(0,"cabecalho"))
t=D.a([],x.E)
s=x.L.a(k.h(0,"linhas"))
s=J.af(s==null?F.d8:s)
while(s.t())t.push(C.b62(s.gC(s)))
l.n(0,w,new H.pw(v,u,t))}return new D.aXK(g,l)},
f5U(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.Q(a2),g=C.b65(h.h(a2,"audio_resumo_cornell")),f=C.b65(h.h(a2,"audio_formula")),e=C.b65(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=C.kf(h.h(a2,"audio_ideia_titulo")),a1=C.kf(h.h(a2,"audio_ideia_central"))
h=C.kf(h.h(a2,"audio_ideia_complemento"))
w=C.b62(g.h(0,"perguntas"))
v=C.b62(g.h(0,"anotacoes"))
u=C.kf(g.h(0,"sintese"))
t=C.kf(f.h(0,"frase"))
s=C.kf(f.h(0,i))
r=C.b62(f.h(0,"passos"))
q=D.a([],x.R)
if(x.j.b(d))for(p=J.fs(d,x.f),o=J.af(p.a),p=p.$ti,n=new D.hk(o,p.i("hk<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.Q(m)
k=l.h(m,"termo")
k=k==null?null:F.b.p(J.a_(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.p(J.a_(m))
q.push(new H.io(k,m==null?"":m))}j=new H.El(a0,a1,h,w,v,u,t,s,r,q,C.kf(e.h(0,"titulo")),C.kf(e.h(0,"texto")))
return j.gqh()?null:j},
dVI(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.J(x.N,x.q)
for(w=J.af(d),v=!1;w.t();){u=w.gC(w)
t=J.Q(u)
s=t.h(u,"texto")
r=s==null?l:F.b.p(J.a_(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.p(J.a_(s))
q=A1.ex5(s==null?"":s,r)
s=D.V("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=C.fdG(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.p(J.a_(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.p(J.a_(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.p(J.a_(t))
if(t==null)t=""
u=C.f5U(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.n(0,q,new D.W(new C.pN(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bp<2>")
w=D.eO(new D.bp(k,w),new C.dVJ(),w.i("M.E"),x.G)
w=D.I(w,D.N(w).i("M.E"))
F.c.bg(w,new C.dVK(new C.dVL(),new C.dVM()))
return w},
eR2(d,e,f,g,h){return new C.Lz(h,d,g,f,e,null)},
etC(d){var w={}
w.a=d.toLowerCase()
Ay.mK.ar(0,new C.dSU(w))
return F.b.p(w.a)},
esJ(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.amp.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.p(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.el}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.em}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return Az.p1(t,t,t,d.f,AA.fi,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
b6A(d,e){var w
if(F.b.p(e.d).length===0)w=d.a==="cp"&&A.amp.W(0,"Art. "+e.a)
else w=!0
return w},
b7X(d,e,f){var w=0,v=D.m(x.H),u,t
var $async$b7X=D.i(function(g,h){if(g===1)return D.j(h,v)
for(;;)switch(w){case 0:if(!C.b6A(f,e)){w=1
break}C.b7I(f.a,e.a)
t=$.cG()
t.kH(D.a([C.esJ(f,e)],x.v))
if(e.f.length===0&&e.w==null)new C.e5h(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return D.b(D.xF(d,null,null,null),$async$b7X)
case 5:case 4:case 1:return D.k(u,v)}})
return D.l($async$b7X,v)},
a56(d,e,f,g,h){var w=null
return D.dL(F.L,w,new C.dUI(h,e,g,f),w,d,!0,!0,!0,T.dK,w,w,!1,!1,x.H)},
dOv(d,e,f,g,h,i,j,k){return D.ag(d,!1).al(D.bm(new C.dOA(e,k,g,h,f,i,j),new D.fB("atalho-"+e,null),x.H))},
etF(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.o_.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
jQ:function jQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
pN:function pN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dVL:function dVL(){},
dVM:function dVM(){},
dVJ:function dVJ(){},
dVK:function dVK(d,e){this.a=d
this.b=e},
Lz:function Lz(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aq4:function aq4(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
dhQ:function dhQ(d){this.a=d},
dhA:function dhA(d,e){this.a=d
this.b=e},
dhC:function dhC(d){this.a=d},
dhB:function dhB(d){this.a=d},
dhw:function dhw(d,e){this.a=d
this.b=e},
dhx:function dhx(d){this.a=d},
dhy:function dhy(d){this.a=d},
dhz:function dhz(d,e){this.a=d
this.b=e},
dhv:function dhv(d,e){this.a=d
this.b=e},
dhs:function dhs(d){this.a=d},
dht:function dht(){},
dhu:function dhu(d,e){this.a=d
this.b=e},
dhj:function dhj(){},
dhk:function dhk(){},
dhl:function dhl(){},
dhm:function dhm(d){this.a=d},
dhn:function dhn(d){this.a=d},
dho:function dho(d){this.a=d},
dhh:function dhh(){},
dhi:function dhi(){},
dhp:function dhp(d,e){this.a=d
this.b=e},
dhq:function dhq(d,e){this.a=d
this.b=e},
dhr:function dhr(d,e){this.a=d
this.b=e},
dhG:function dhG(d){this.a=d},
dhI:function dhI(d){this.a=d},
dhJ:function dhJ(d){this.a=d},
dhK:function dhK(d){this.a=d},
dhH:function dhH(d){this.a=d},
dhL:function dhL(d,e){this.a=d
this.b=e},
dhM:function dhM(d){this.a=d},
dhF:function dhF(d){this.a=d},
dhO:function dhO(d,e){this.a=d
this.b=e},
dhE:function dhE(d){this.a=d},
dhD:function dhD(){},
dhN:function dhN(d){this.a=d},
dhP:function dhP(d){this.a=d},
UV:function UV(d,e,f){this.c=d
this.d=e
this.a=f},
dl9:function dl9(d){this.a=d},
alT:function alT(d,e){this.c=d
this.a=e},
ctB:function ctB(d,e){this.a=d
this.b=e},
dSU:function dSU(d){this.a=d},
e5h:function e5h(d,e,f){this.a=d
this.b=e
this.c=f},
dUI:function dUI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dUH:function dUH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aTU:function aTU(d,e,f){this.c=d
this.d=e
this.a=f},
TI:function TI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akG:function akG(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=null},
cjB:function cjB(d,e){this.a=d
this.b=e},
cjC:function cjC(d,e){this.a=d
this.b=e},
cjt:function cjt(d,e){this.a=d
this.b=e},
cju:function cju(d,e){this.a=d
this.b=e},
cjv:function cjv(d,e){this.a=d
this.b=e},
cjx:function cjx(d,e){this.a=d
this.b=e},
cjE:function cjE(d){this.a=d},
cjF:function cjF(d,e){this.a=d
this.b=e},
cjD:function cjD(d,e,f){this.a=d
this.b=e
this.c=f},
cjG:function cjG(d,e){this.a=d
this.b=e},
cjL:function cjL(){},
cjy:function cjy(d){this.a=d},
cjz:function cjz(d,e){this.a=d
this.b=e},
cjA:function cjA(d){this.a=d},
cjw:function cjw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cjs:function cjs(d,e){this.a=d
this.b=e},
cjr:function cjr(d,e,f){this.a=d
this.b=e
this.c=f},
cjO:function cjO(d){this.a=d},
cjP:function cjP(d){this.a=d},
cjQ:function cjQ(d){this.a=d},
cjN:function cjN(d,e){this.a=d
this.b=e},
cjR:function cjR(d){this.a=d},
cjM:function cjM(d,e){this.a=d
this.b=e},
cjK:function cjK(){},
cjJ:function cjJ(d,e){this.a=d
this.b=e},
cjI:function cjI(d,e,f){this.a=d
this.b=e
this.c=f},
cjH:function cjH(d,e){this.a=d
this.b=e},
dOA:function dOA(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UG:function UG(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0T:function b0T(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cWM:function cWM(d){this.a=d},
cWN:function cWN(d){this.a=d},
cWw:function cWw(d){this.a=d},
cWn:function cWn(d,e){this.a=d
this.b=e},
cWv:function cWv(d){this.a=d},
cWo:function cWo(d){this.a=d},
cWx:function cWx(d,e){this.a=d
this.b=e},
cWm:function cWm(d,e){this.a=d
this.b=e},
De(){var w,v
try{w=$.b3().b
w===$&&D.e()
return w}catch(v){return null}},
av4(){var w,v,u=null
try{w=C.De()
if(w==null)w=u
else{w=w.gaP().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
b6Y(){var w=0,v=D.m(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$b6Y=D.i(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=C.De()
a8=C.av4()
if(a7==null||a8==null){u=A.ba6
w=1
break}t=4
w=7
return D.b(D.h9(new C.dXJ(a7,a8),null,1000),$async$b6Y)
case 7:r=b2
q=D.a([],x.u)
for(f=J.af(r),e=x.f;f.t();){p=f.gC(f)
d=D.n(J.r(e.a(p),"slug"))
a0=D.n(J.r(p,"artigo"))
a1=J.E(J.r(p,"favorito"),!0)
a2=D.c7(J.r(p,"plays"))
a2=a2==null?null:F.k.ab(a2)
if(a2==null)a2=0
a3=J.r(p,"ultimo_play_em")
a3=D.em(D.n(a3==null?"":a3))
a4=D.c7(J.r(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=D.c7(J.r(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.b6(q,new C.tp(d,a0,a1,a2,a3,a4,a5,J.E(J.r(p,"concluido"),!0)))}o=q
n=A.Qy
t=9
q=x.z
w=12
return D.b(a7.h0("lei_seca_audio_em_alta",D.a7(["p_limite",25],x.N,q),q),$async$b6Y)
case 12:m=b2
l=D.a([],x.J)
for(q=J.af(x.j.a(m));q.t();){k=q.gC(q)
f=D.n(J.r(e.a(k),"slug"))
d=D.n(J.r(k,"artigo"))
a0=D.c7(J.r(k,"ouvintes"))
a0=a0==null?null:F.k.ab(a0)
if(a0==null)a0=0
a1=D.c7(J.r(k,"plays"))
a1=a1==null?null:F.k.ab(a1)
if(a1==null)a1=0
J.b6(l,new D.aYr([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=D.a2(a9)
i=D.ak(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new C.XQ(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=D.a2(b0)
g=D.ak(b0)
u=A.ba5
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6Y,v)},
e_N(d,e,f){return C.f7m(d,e,f)},
f7m(d,e,f){var w=0,v=D.m(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$e_N=D.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.De()
n=C.av4()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return D.b(o.a1("lei_seca_audio_progresso").hD(D.a7(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new D.aD(Date.now(),0,!1).d5().ce()],x.N,x.K),"user_id,slug,artigo"),$async$e_N)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a2(m)
q=D.ak(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$e_N,v)},
b7S(d){return C.fd7(d)},
fd7(d){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b7S=D.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=C.De()
g=C.av4()
if(h==null||g==null||d.gae(d)){w=1
break}t=4
r=new D.aD(Date.now(),0,!1).d5().ce()
q=D.a([],x.t)
for(l=d.gT(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.e6d(p,"-Art. ")
if(o<=0)continue
J.b6(q,D.a7(["user_id",g,"slug",J.e6g(p,0,o),"artigo",J.a5Y(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.am(q)===0){w=1
break}w=7
return D.b(h.a1("lei_seca_audio_progresso").hD(q,"user_id,slug,artigo"),$async$b7S)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=D.a2(f)
m=D.ak(f)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b7S,v)},
b7I(d,e){return C.faB(d,e)},
faB(d,e){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b7I=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=C.De()
if(n==null||C.av4()==null){w=1
break}t=4
p=x.z
w=7
return D.b(n.h0("lei_seca_audio_registrar_play",D.a7(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b7I)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a2(m)
q=D.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b7I,v)},
dXY(d){return C.f4f(d)},
f4f(a3){var w=0,v=D.m(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dXY=D.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=C.De()
a1=C.av4()
if(a0==null||a1==null){u=A.FU
w=1
break}t=4
w=7
return D.b(D.h9(new C.dXZ(a0,a1,a3),null,1000),$async$dXY)
case 7:r=a5
q=D.a([],x.u)
for(m=J.af(r),l=x.f;m.t();){p=m.gC(m)
k=D.n(J.r(l.a(p),"slug"))
j=D.n(J.r(p,"artigo"))
i=J.E(J.r(p,"favorito"),!0)
h=D.c7(J.r(p,"plays"))
h=h==null?null:F.k.ab(h)
if(h==null)h=0
g=J.r(p,"ultimo_play_em")
g=D.em(D.n(g==null?"":g))
f=D.c7(J.r(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=D.c7(J.r(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.b6(q,new C.tp(k,j,i,h,g,f,e,J.E(J.r(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=D.a2(a2)
n=D.ak(a2)
u=A.FU
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dXY,v)},
e3A(d,e,f,g){return C.faD(d,e,f,g)},
faD(d,e,f,g){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e3A=D.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=C.De()
if(n==null||C.av4()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return D.b(n.h0("lei_seca_audio_registrar_progresso",D.a7(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$e3A)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a2(m)
q=D.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$e3A,v)},
dWA(a0){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dWA=D.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=C.De()
g=F.b.p(a0)
f=D.V("[%(),*]",!0,!1,!1,!1)
e=F.b.p(D.a4(g,f," "))
if(h==null||J.am(e)<2){u=L.bc
w=1
break}t=4
r=h.a1("vade_mecum_artigos").av(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").oN("audio_url","is",null).WK("audio_url","")
q=D.ba(e,null)
r=q!=null?r.a8("numero",D.n(q)):r.jb("epigrafe.ilike.%"+D.n(e)+"%,texto.ilike.%"+D.n(e)+"%")
w=7
return D.b(r.c4(30).aB(0,F.bd),$async$dWA)
case 7:p=a2
o=D.a([],x.t)
for(g=J.af(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.b6(o,D.bQ(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=D.a2(d)
l=D.ak(d)
u=L.bc
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dWA,v)},
auP(d,e){return C.f_U(d,e)},
f_U(d,e){var w=0,v=D.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$auP=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.De()
if(l==null){u=""
w=1
break}t=4
w=7
return D.b(l.a1("vade_mecum_leis").av(0,"id").a8("slug",d).c4(1).ej().aB(0,F.eK),$async$auP)
case 7:r=g
o=r
o=o==null?null:J.r(o,"id")
q=F.b.p(D.n(o==null?"":o))
if(J.am(q)!==0){u=q
w=1
break}t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:o=F.b.p(e)
w=o.length!==0?8:9
break
case 8:t=11
m=l.a1("vade_mecum_leis").av(0,"id")
w=14
return D.b(D.jT(m.ez(m.eB("nome","ilike."+o)),m.$ti.c).c4(1).ej().aB(0,F.eK),$async$auP)
case 14:p=g
m=p
o=m==null?null:J.r(m,"id")
o=F.b.p(D.n(o==null?"":o))
u=o
w=1
break
t=2
w=13
break
case 11:t=10
j=s.pop()
u=""
w=1
break
w=13
break
case 10:w=2
break
case 13:case 9:u=""
w=1
break
case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$auP,v)},
b6I(d,e,f){return C.f3z(d,e,f)},
f3z(a2,a3,a4){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$b6I=D.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=C.De()
if(a0==null){u=L.bc
w=1
break}t=4
w=7
return D.b(C.auP(a4,a3),$async$b6I)
case 7:r=a6
if(J.am(r)===0){u=L.bc
w=1
break}i=x.t
q=D.a([],i)
p=0,h=x.f,g=x.N,f=x.z
case 8:w=11
return D.b(a0.a1("vade_mecum_artigos").av(0,"numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos").a8("lei_id",r).bi(0,"ordem",!0).bi(0,"numero",!0).cO(p,p+399).aB(0,F.ds),$async$b6I)
case 11:o=a6
n=D.a([],i)
for(e=J.af(o);e.t();){m=e.gC(e)
J.b6(n,D.bQ(h.a(m),g,f))}l=n
J.e0(q,l)
a2.$1(l)
if(J.am(l)<400){w=10
break}case 9:p+=400
w=8
break
case 10:u=q
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
k=D.a2(a1)
j=D.ak(a1)
u=L.bc
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6I,v)},
b6M(d,e){return C.f3G(d,e)},
f3G(d,e){var w=0,v=D.m(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b6M=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.De()
if(l==null){u=null
w=1
break}t=4
w=7
return D.b(C.auP(e,""),$async$b6M)
case 7:r=g
if(J.am(r)===0){u=null
w=1
break}w=8
return D.b(l.a1("vade_mecum_artigos").av(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").a8("lei_id",r).a8("numero",d).c4(1).ej().aB(0,F.bd),$async$b6M)
case 8:q=g
n=q==null?null:D.bQ(q,x.N,x.z)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=D.a2(k)
o=D.ak(k)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6M,v)},
tp:function tp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
XQ:function XQ(d,e,f){this.a=d
this.b=e
this.c=f},
blz:function blz(){},
bly:function bly(){},
dXJ:function dXJ(d,e){this.a=d
this.b=e},
dXZ:function dXZ(d,e,f){this.a=d
this.b=e
this.c=f},
Ic:function Ic(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h},
faQ(d){var w,v,u,t,s,r=D.J(x.N,x.g)
for(w=J.af(d);w.t();){v=w.gC(w)
u=J.Q(v)
t=u.h(v,"lei_slug")
if(t==null)t=u.h(v,"slug")
u=t==null?u.h(v,"lei_id"):t
u=u==null?null:F.b.p(J.a_(u))
if(u==null)u=""
s=u.toLowerCase()
if(s.length===0)continue
u=Q.auM(v,A.csh)
if(u==null)u=0
t=Q.auM(v,A.cjl)
if(t==null)t=0
v=Q.auM(v,A.cca)
r.n(0,s,new C.Kv(u,t,v==null?0:v))}return r},
f4h(){var w,v=$.erL
if(v!=null)return D.dl(v,x.W)
w=$.ebk
return w==null?$.ebk=new C.dY7().$0():w},
Kv:function Kv(d,e,f){this.b=d
this.c=e
this.d=f},
dY7:function dY7(){}},A,B,E,H,Aj,U,Ak,Al,Am,V,An,W,P,Ao,Ap,X,Aq,R,Ar,As,Y,Q,G,I,At,Z,Au,Av,Aw,L,Ax,Ay,O,Az,AA,AB
J=c[1]
D=c[0]
F=c[2]
A_=c[538]
A0=c[271]
A1=c[254]
A2=c[235]
A3=c[893]
A4=c[225]
S=c[571]
M=c[264]
A5=c[435]
A6=c[272]
A7=c[890]
A8=c[153]
A9=c[253]
Aa=c[270]
Ab=c[542]
Ac=c[226]
Ad=c[540]
Ae=c[894]
K=c[216]
N=c[445]
T=c[431]
Af=c[886]
Ag=c[321]
Ah=c[749]
Ai=c[889]
C=a.updateHolder(c[18],C)
A=c[885]
B=c[154]
E=c[887]
H=c[116]
Aj=c[892]
U=c[837]
Ak=c[455]
Al=c[354]
Am=c[447]
V=c[465]
An=c[891]
W=c[860]
P=c[587]
Ao=c[854]
Ap=c[841]
X=c[708]
Aq=c[252]
R=c[289]
Ar=c[242]
As=c[840]
Y=c[178]
Q=c[179]
G=c[895]
I=c[896]
At=c[477]
Z=c[427]
Au=c[353]
Av=c[443]
Aw=c[859]
L=c[322]
Ax=c[731]
Ay=c[467]
O=c[897]
Az=c[282]
AA=c[460]
AB=c[888]
C.jQ.prototype={
gaq(){return this.b}}
C.pN.prototype={}
C.Lz.prototype={
J(){var w=null
return new C.aq4(new D.cq(F.b_,$.aA()),D.jF(!0,w,!0,!0,w,w,!1),D.iD(0,!0,w,w),D.a([],x.m))}}
C.aq4.prototype={
gafi(){var w=this.z
return w==null?this.z=L.bc:w},
a2(){var w,v=this
v.a7()
v.a02()
w=v.a
if(w.c!=null){w=w.d
w=w!=null}else w=!1
if(w)$.aO.p1$.push(new C.dhQ(v))},
ZB(){var w=0,v=D.m(x.H),u=this,t,s,r,q,p
var $async$ZB=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:p=u.a.c
p.toString
t=u.po(p)
if(t==null){s=u.a.e
if(s==null)s=p.toUpperCase()
t=new C.jQ(p,s,p.toUpperCase(),"",1,F.bl,F.aV,"C\xf3digos",0,null,null)}p=u.c
p.toString
s=u.a
r=s.d
q=s.f
w=2
return D.b(C.a56(p,r,s.r,q,t),$async$ZB)
case 2:return D.k(null,v)}})
return D.l($async$ZB,v)},
a02(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n
var $async$a02=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(D.e_(D.a([A8.Vm(),C.f4h()],x.X),!1,x.K),$async$a02)
case 3:n=e
if(t.c==null){w=1
break}s=J.Q(n)
r=x.D.a(s.h(n,0))
q=x.W.a(s.h(n,1))
p=D.J(x.N,x.k)
for(s=J.af(r);s.t();){o=C.f8i(s.gC(s),q)
if(o!=null)p.n(0,o.a,o)}t.l(new C.dhA(t,p))
case 1:return D.k(u,v)}})
return D.l($async$a02,v)},
m(){var w=this,v=w.y
if(v!=null)v.V(0)
v=w.d
v.a4$=$.aA()
v.X$=0
w.e.m()
w.f.m()
w.a_()},
gaKg(){var w,v,u,t=D.a([],x.m)
for(w=0;w<8;++w){v=A.cD6[w]
u=this.w
if(u.length===0)u=A.mw
F.c.v(t,new D.X(u,new C.dhC(v),D.a3(u).i("X<1>")))}return t},
gaHr(){var w,v,u,t=D.J(x.N,x.S)
for(w=0;w<10;++w){v=A.cQr[w]
u=this.w
if(u.length===0)u=A.mw
t.n(0,v,new D.X(u,new C.dhB(v),D.a3(u).i("X<1>")).gD(0))}return t},
bF5(d){var w,v=this
v.l(new C.dhw(v,d))
w=v.y
if(w!=null)w.V(0)
if(F.b.p(d).length<2){v.l(new C.dhx(v))
return}v.l(new C.dhy(v))
v.y=D.cD(F.eu,new C.dhz(v,d))},
a5U(d){return this.bWg(d)},
bWg(d){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n
var $async$a5U=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:r=J.r(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?C.kf(J.r(r,"slug")):""
o=q?C.kf(J.r(r,"nome")):""
n=t.po(p)
if(n==null)n=new C.jQ(p,o,p.toUpperCase(),"",1,F.bl,F.aV,C.ed5(D.a7(["slug",p,"nome",o,"categoria",q?J.r(r,"categoria"):""],x.N,x.z)),0,null,null)
s=D.eU(C.dVI(D.a([d],x.t)))
if(s==null||F.b.p(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return D.b(C.b7X(q,s,n),$async$a5U)
case 3:case 1:return D.k(u,v)}})
return D.l($async$a5U,v)},
bF2(d){var w,v,u=this.w
if(u.length===0)u=A.mw
w=D.a3(u).i("X<1>")
v=D.I(new D.X(u,new C.dhs(d),w),w.i("M.E"))
F.c.bg(v,new C.dht())
u=this.c
u.toString
D.ag(u,!1).al(D.bm(new C.dhu(d,v),null,x.z))},
po(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.mw
w=r.length
v=0
for(;v<r.length;r.length===w||(0,D.K)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.GV.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.mw[v]
if(u.a===d)return u}return null},
mx(d){return this.bdn(d)},
bdn(a2){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$mx=D.i(function(a3,a4){if(a3===1)return D.j(a4,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IW("lei-seca"),$async$mx)
case 3:a1=a4
w=4
return D.b(C.b7S(a1),$async$mx)
case 4:w=5
return D.b(C.b6Y(),$async$mx)
case 5:s=a4
if(t.c==null){w=1
break}r=D.ct(a1,x.N)
r.v(0,s.gc7l())
case 6:switch(a2){case"desempenho":w=8
break
case"favoritos":w=9
break
case"recentes":w=10
break
case"alta":w=11
break
default:w=7
break}break
case 8:q=t.w
if(q.length===0)q=A.mw
p=D.a3(q).i("X<1>")
o=D.I(new D.X(q,new C.dhj(),p),p.i("M.E"))
n=F.c.bZ(o,0,new C.dhk())
m=F.c.bZ(o,0,new C.dhl())
q=t.c
q.toString
p=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
l=s.gac2().length
if(s.gac2().length===0)k="Ou\xe7a uma audioaula e ela aparece aqui."
else{k=s.gcia()
j=s.gaWW()
i=s.gaWW()===1?"lei":"leis"
i=""+k+" plays em "+j+" "+i+", salvo na conta."
k=i}r=r.a
j=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
i=o.length===0
h=i?"20.676 artigos com \xe1udio":""+n+" artigos com \xe1udio"
i=i?"Reserva conferida em 2026-12-29: 14.038 audioaulas em 150 leis, contagem por lei aguardando o banco.":""+m+" audioaulas prontas nas leis do cat\xe1logo, contagem do banco."
g=t.w
f=g.length===0
g=(f?A.mw:g).length
f=f?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return D.b(C.dOv(q,"lei-seca-desempenho",F.bl,p,F.f7,D.a([new K.eJ(""+l+" artigos ouvidos",k,F.d3,null,new C.dhm(t)),new K.eJ(""+r+" favoritos",j,F.d7,null,new C.dhn(t)),new K.eJ(h,i,F.dv,null,new C.dho(t)),new K.eJ(""+g+" leis no cat\xe1logo",f,F.aV,null,null)],x.Y),"","Desempenho"),$async$mx)
case 12:w=7
break
case 9:q=t.c
q.toString
p=D.a([],x.Y)
for(r=D.cc(r,r.r,D.N(r).c),l=r.$ti.c;r.t();){k=r.d
if(k==null)k=l.a(k)
j=D.h0(k,"-Art. "," \xb7 Art. ",0)
i=t.po(F.c.gN(k.split("-Art. ")))
i=i==null?null:i.f
p.push(new K.eJ(j,"Toque para abrir a lei deste artigo.",Af.mi,i,new C.dhp(t,k)))}w=13
return D.b(C.dOv(q,"lei-seca-favoritos",F.bl,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.d7,p,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$mx)
case 13:w=7
break
case 10:r=t.c
r.toString
q=D.a([],x.Y)
for(p=s.gac2(),l=p.length,e=0;e<p.length;p.length===l||(0,D.K)(p),++e){d=p[e]
k=d.a
j=t.po(k)
j=j==null?null:j.c
if(j==null)j=k
i=t.po(k)
i=i==null?null:i.b
if(i==null)i=k
h=d.d
g=h===1?"play":"plays"
k=t.po(k)
k=k==null?null:k.f
q.push(new K.eJ(j+" \xb7 Art. "+d.b,i+" \xb7 "+h+" "+g,Z.eN,k,new C.dhq(t,d)))}w=14
return D.b(C.dOv(r,"lei-seca-recentes",F.bl,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.e6,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$mx)
case 14:w=7
break
case 11:r=t.c
r.toString
q=D.a([],x.Y)
for(p=s.b,l=p.length,e=0;e<p.length;p.length===l||(0,D.K)(p),++e){d=p[e]
k=d.a
j=t.po(k[3])
j=j==null?null:j.c
if(j==null)j=k[3]
i=k[0]
h=t.po(k[3])
h=h==null?null:h.b
if(h==null)h=k[3]
g=k[2]
f=k[1]
a0=f===1?"ouvinte":"ouvintes"
k=t.po(k[3])
k=k==null?null:k.f
q.push(new K.eJ(j+" \xb7 Art. "+i,h+" \xb7 "+g+" plays de "+f+" "+a0,A5.rc,k,new C.dhr(t,d)))}w=15
return D.b(C.dOv(r,"lei-seca-em-alta",F.bl,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dX,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$mx)
case 15:w=7
break
case 7:case 1:return D.k(u,v)}})
return D.l($async$mx,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.p(n.r).toLowerCase(),i=j.length===0
if(i)w=A.cAM
else{v=n.w
if(v.length===0)v=A.mw
u=D.a3(v).i("X<1>")
w=D.I(new D.X(v,new C.dhG(j),u),u.i("M.E"))}v=n.f
u=Aa.JX(A9.a5c(new C.dhH(n),new C.dhI(n),new C.dhJ(n),new C.dhK(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bl,F.cO,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbF4(),m,!1,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=D.a([],i)
s=n.Q
if(s===!0)t.push(A.b9Y)
if(J.c_(n.gafi())){s=D.a([A.eyj,F.Z],i)
for(r=J.af(n.gafi());r.t();){q=r.gC(r)
F.c.v(s,D.a([new C.aTU(q,new C.dhL(n,q),m),F.Z],i))}s.push(F.a8)
F.c.v(t,s)}if(w.length===0&&J.bB(n.gafi()))t.push(A.dmI)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,D.K)(w),++p)F.c.v(t,D.a([new C.alT(w[p],m),F.Z],i))
i=D.w(t,F.i,m,F.d,F.e,0,F.j)}else{i=D.a([],x.U)
for(p=0;p<10;++p){o=A.chm[p]
t=n.gaHr().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=D.a([new D.Y9(new C.dhM(n),m),F.bp,F.Df,F.bp,new D.IU(new C.dhN(n),new C.dhO(n,d),F.bl,n.gaHr(),i,m)],x.p)
if(n.x)i.push(A.dl6)
else if(n.w.length===0)i.push(A.dkH)
i=D.w(i,F.n,m,F.d,F.e,0,F.j)}t=x.p
return D.bE(m,F.L,new D.aL(F.Q,m,F.X,F.u,D.a([D.bw(!0,m,D.a([u,new D.B(E.Nk,i,m)],t),v,m,E.MW,m,m,F.C,!1),Ar.I1(l,F.bl,320,new C.dhP(n),m,k,v)],t),m),m,m,m)}}
C.UV.prototype={
A(d){var w,v=null,u=D.ad(d,F.bz,x.w).w,t=D.a1(D.d(this.c,v,1,F.x,v,v,F.wv,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=D.a([D.G(D.a([new D.dQ(new C.dl9(d),"Voltar",v),t,D.d(""+r+" "+q,v,v,v,v,v,P.fa,v,v,v)],p),F.i,v,F.d,F.e,0,v),F.z],p)
t=s.length
if(t===0)q.push(A.dl1)
else for(w=0;w<s.length;s.length===t||(0,D.K)(s),++w)F.c.v(q,D.a([new C.alT(s[w],v),F.Z],p))
return D.bE(v,F.L,D.bw(!0,v,q,v,v,new D.P(16,u.r.b+8,16,28),v,v,F.C,!1),v,v,v)},
gaq(){return this.c}}
C.alT.prototype={
A(d){var w,v=null,u=D.q(16),t=this.c,s=D.q(16),r=t.f,q=D.an(t.r,r,v,v,v,26),p=D.d(t.b,v,v,v,v,v,Aw.UY,v,v,v),o=D.d(t.d,v,v,v,v,v,Ah.Jh,v,v,v),n=x.p
r=D.a([D.d(t.c,v,v,v,v,v,D.ae(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.N,new B.a0u(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,D.a([F.N,D.d(""+w+" artigos",v,v,v,v,v,W.mW,v,v,v)],n))
r.push(F.N)
w=t.y
if(w!=null)r.push(D.d(w>0?D.n(w)+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,W.mW,v,v,v))
return D.b4(!1,F.H,!0,u,D.aG(!1,s,!0,new D.B(F.b7,D.G(D.a([new D.aa(48,48,q,v),F.U,D.a1(D.w(D.a([p,F.aN,o,F.aa,D.G(r,F.i,v,F.d,F.e,0,v)],n),F.n,v,F.d,F.e,0,F.j),1),X.jE],n),F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,new D.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new C.ctB(this,d),v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.T)}}
C.aTU.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.Q(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?C.kf(J.r(s,"nome")):"",q=C.kf(t.h(u,"numero"))
u=C.kf(t.h(u,w)).length!==0?C.kf(t.h(u,w)):C.kf(t.h(u,"texto"))
return M.p9(56,v,v,!1,F.bl,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
C.TI.prototype={
J(){return new C.akG(new D.cq(F.b_,$.aA()),D.jF(!0,null,!0,!0,null,null,!1),D.a([],x.o),D.ar(x.N))}}
C.akG.prototype={
gSz(){var w=this.as
return w==null?this.as=D.J(x.N,x.F):w},
a2(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=D.n(w)
v.r=w
v.d.sd8(0,w)}v.a.d.ai(0,v.gaHq())
$.cG().ai(0,v.gayf())
v.ay=!0
v.Hy()
v.IN()},
Hy(){var w=0,v=D.m(x.H),u,t=this,s,r
var $async$Hy=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IW("lei-seca"),$async$Hy)
case 3:r=e
if(t.c!=null)t.l(new C.cjB(t,r))
w=4
return D.b(C.b7S(r),$async$Hy)
case 4:w=5
return D.b(C.dXY(t.a.c.a),$async$Hy)
case 5:s=e
if(t.c==null){w=1
break}t.l(new C.cjC(t,s))
case 1:return D.k(u,v)}})
return D.l($async$Hy,v)},
Rm(d){return this.bgs(d)},
bgs(d){var w=0,v=D.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Rm=D.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.z
o=D.ct(p,x.N)
n=d.a
m="Art. "+n
if(!o.H(0,s.a.c.a+"-"+m))o.E(0,s.a.c.a+"-"+m)
s.l(new C.cjt(s,o))
u=3
w=6
return D.b(B.Bj("lei-seca",s.a.c.a+"-"+m,p),$async$Rm)
case 6:r=f
if(s.c!=null)s.l(new C.cju(s,r))
o=s.a.c.a
w=7
return D.b(C.e_N(o,n,J.lN(r,o+"-"+m)),$async$Rm)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
if(s.c!=null)s.l(new C.cjv(s,p))
w=5
break
case 2:w=1
break
case 5:return D.k(null,v)
case 1:return D.j(t.at(-1),v)}})
return D.l($async$Rm,v)},
m(){var w,v=this
v.aM1(!0)
w=v.ay
if(w===!0)$.cG().U(0,v.gayf())
v.a.d.U(0,v.gaHq())
w=v.d
w.a4$=$.aA()
w.X$=0
v.e.m()
v.a_()},
bF6(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbF(t).at
t.toString
w=u.a.d
w=w.gbF(w).Q
w.toString
if(t>w-600){v=u.gaHs().length
if(u.w<v)u.l(new C.cjx(u,v))}},
IN(){return this.bma()},
bma(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p
var $async$IN=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:q={}
t.l(new C.cjE(t))
q.a=!0
s=t.a.c
w=3
return D.b(C.b6I(new C.cjF(q,t),s.b,s.a),$async$IN)
case 3:r=e
q.b=r
w=J.bB(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return D.b(A0.HA(s.b,s.a,""),$async$IN)
case 6:p.b=e
case 5:if(t.c==null){w=1
break}t.l(new C.cjG(q,t))
case 1:return D.k(u,v)}})
return D.l($async$IN,v)},
bpb(d){var w=this.gSz().h(0,d.a)
w=w==null?null:w.w
return w===!0},
bkS(d){var w,v,u,t,s,r=this,q=r.cx
if(q==null||r.cy!==r.f.length){q=r.f
w=q.length
r.cy=w
v=x.N
v=D.J(v,v)
for(u=0;u<q.length;q.length===w||(0,D.K)(q),++u){t=q[u]
s=t.a
v.n(0,s,C.etC("Art. "+s+" "+s+" "+t.b+" "+t.c))}r.cx=v
q=v}q=q.h(0,d.a)
return q==null?"":q},
gaHs(){var w,v,u,t,s,r=this,q=r.gSz(),p=D.N(q).i("bp<2>"),o=new D.X(new D.bp(q,p),new C.cjL(),p.i("X<M.E>")).gD(0)
p=r.r
q=r.Q
if(q==null)q="todos"
w=r.f.length
v=r.z
u=p+"|"+q+"|"+w+"|"+v.gD(v)+"|"+o+"|"+D.n(r.a.f)+"|"+D.n(r.a.r)+"|"+D.n(r.a.e)
t=r.ch
if(t!=null&&r.CW===u)return t
s=r.blr()
r.ch=s
r.CW=u
return s},
blr(){var w,v,u,t=this,s=C.etC(t.r),r=t.a.e
if(r!=null&&s===D.n(r)){w=t.f
v=D.a3(w).i("X<1>")
w=D.I(new D.X(w,new C.cjy(r),v),v.i("M.E"))
return w}w=D.I(t.f,x.G)
t.a.toString
if(s.length===0)u=w
else{v=D.a3(w).i("X<1>")
u=D.I(new D.X(w,new C.cjz(t,s),v),v.i("M.E"))}w=t.Q
switch(w==null?"todos":w){case"concluidos":w=D.a3(u).i("X<1>")
w=D.I(new D.X(u,t.gaBK(),w),w.i("M.E"))
break
case"favoritos":w=D.a3(u).i("X<1>")
w=D.I(new D.X(u,new C.cjA(t),w),w.i("M.E"))
break
default:w=u
break}return w},
bhe(){var w,v,u,t,s,r,q,p,o,n,m=this,l=$.cG(),k=l.gf_(),j=m.a.c.a,i="lei-seca-"+j+"-artigo-"
if(k==null||!F.b.R(k.a,i))return
w=k.a
v=F.b.aw(w,i.length)
u=m.at
if(u!==w){m.at=w
m.ax=null
if(u!=null)C.b7I(j,v)}t=F.m.af(l.as.a,1000)/1000
l=l.at
l=l==null?null:F.m.af(l.a,1000)
s=(l==null?0:l)/1000
if(s<=0)return
r=m.gSz().h(0,v)
l=r==null
j=l?null:r.w
q=j===!0||t>=s*0.95||s-t<=5
p=F.m.K(F.k.a6(t/s*100),0,100)
l=!l
o=!l||r.r<=0?null:F.m.K(F.k.a6(r.f/r.r*100),0,100)
n=!l||o==null||Math.abs(p-o)>=5||r.w!==q
if(m.c!=null&&n)m.l(new C.cjw(m,v,r,t,s,q))
m.bRL()},
aM1(d){var w,v,u,t,s,r=$.cG(),q=r.gf_(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
if(q==null||!F.b.R(q.a,o))return
w=F.m.af(r.as.a,1000)/1000
v=r.at
v=v==null?null:F.m.af(v.a,1000)
u=(v==null?0:v)/1000
if(u<=0)return
t=this.ax
s=!r.r||u-w<=5
if(!d&&!s&&t!=null&&Math.abs(w-t)<5)return
this.ax=w
C.e3A(F.b.aw(q.a,o.length),u,w,p)},
bRL(){return this.aM1(!1)},
TA(d){return this.bWf(d)},
bWf(d){var w=0,v=D.m(x.H),u=this,t,s
var $async$TA=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return D.b(C.b7X(t,d,s),$async$TA)
case 2:return D.k(null,v)}})
return D.l($async$TA,v)},
bF3(d){var w=null,v=this.c
v.toString
D.dL(AB.nr,w,new C.cjs(this,d),w,v,!0,!0,!0,T.dK,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=l.f,h=i.length,g=new D.X(i,l.gaBK(),D.a3(i).i("X<1>")).gD(0)
i=l.f
w=new D.X(i,new C.cjO(j),D.a3(i).i("X<1>")).gD(0)
i=h===0
v=i?0:g/h
u=l.a.d
t=D.aQ(D.v(k,k,F.h,k,k,new D.t(V.dR,k,k,D.q(999),k,k,F.l),k,5,k,k,k,k,k,44),k,k,k)
s=""+h
r=""+g
q=x.p
p=j.a
o=x.O
n=D.G(D.a([D.a1(D.w(D.a([D.d(j.b,k,k,k,k,k,Av.Jd,k,k,k),F.cu,D.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",k,k,k,k,k,P.fa,k,k,k)],q),F.n,k,F.d,F.e,0,F.j),1),D.be(k,F.lc,k,k,Am.ew,k,new D.z("fechar-folha-artigos-"+p,o),new C.cjP(d),k,k,k,"Fechar",k)],q),F.i,k,F.d,F.e,0,k)
s=i?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=j.f
i=i?k:F.k.a6(v*100)
s=Ac.a_5(new D.z("progresso-folha-lei-seca-"+p,o),r,v,k,i,s)
i=M.ut(new D.z("lei-seca-audio-busca-"+p,o),k,l.d,r,"Buscar artigo em "+j.c,l.e,new C.cjQ(l),k)
m=l.Q
if(m==null)m="todos"
return D.cp(!0,R.oh(k,u,k,k,D.a([new R.dk(new D.B(A.b6M,D.w(D.a([t,F.a8,n,F.z,s,F.a8,i,F.z,new D.hR(new A4.Er(m,r,new C.cjR(l),S.aeR,"folha-lei-seca",k),new D.z("alternancia-folha-lei-seca-"+p,o)),F.a8],q),F.n,k,F.d,F.e,0,F.j),k),k),l.bF8()],q)),F.W,!1)},
bF8(){var w,v,u,t=this,s=null
if(t.x)return new D.iE(E.uG,new R.dk(new M.r4(8,new D.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return Y.a0_(D.aQ(D.w(D.a([F.EP,F.z,A.ekx,F.a8,D.cE(F.cL,s,t.gbF7(),s)],x.p),F.i,s,F.d,F.F,0,F.j),s,s,s),!1)
w=t.gaHs()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return Y.a0_(D.aQ(new D.B(F.c1,D.d(v,s,s,s,s,s,F.bQ,F.I,s,s),s),s,s,s),!1)}u=D.bV(w,0,D.cv(t.w,"count",x.S),D.a3(w).c).bx(0)
return new D.iE(E.uG,A2.Fv(new C.cjJ(t,u),u.length,s,new C.cjK()),s)}}
C.UG.prototype={
J(){return new C.b0T(new D.cq(F.b_,$.aA()))},
gaq(){return this.d}}
C.b0T.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.etF(F.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=D.a3(k).i("X<1>")
w=D.I(new D.X(k,new C.cWM(l),v),v.i("M.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=D.a([new D.dQ(new C.cWN(d),"Voltar",new D.z("voltar-tela-atalho-"+v,u)),F.U,D.an(k.f,k.r,m,m,m,28),F.ae,D.a1(D.d(k.d,m,1,F.x,m,m,F.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(D.d(""+w.length+" de "+s,m,m,m,m,m,E.UQ,m,m,m))
k=D.G(k,F.i,m,F.d,F.e,0,m)
s=n.a
r=D.d(s.e,m,m,m,m,m,Ai.AQ,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:D.be(m,m,m,m,As.EV,m,new D.z("limpar-busca-tela-atalho-"+q,u),new C.cWv(n),m,m,m,"Limpar busca",m)
q=D.d3(m,F.t,!1,m,!0,F.u,m,D.d5(),n.d,m,m,m,m,m,2,D.eq(m,new D.ce(4,D.q(16),F.A),m,m,m,m,m,m,!0,new D.ce(4,D.q(16),F.A),m,m,m,m,m,F.y,!0,m,m,m,m,new D.ce(4,D.q(16),new D.av(s.r,1,F.B,-1)),m,m,m,m,m,m,m,m,F.bQ,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,Ap.Pm,m,m,m,m,m,m,o,m,m,m,m,m,m),F.E,!0,m,m,!0,m,!1,m,F.aT,m,m,m,new D.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new C.cWw(n),m,m,m,!1,m,m,!1,m,!0,m,F.an,m,m,m,m,m,m,m,m,m,m,m,F.bu,!0,F.ah,m,F.b1,m,F.kj,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.p(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new D.B(N.yq,D.d(s,m,m,m,m,m,A7.Jg,F.I,m,m),m)}else s=D.jR(!0,m,m,new C.cWx(n,w),s,m,m,m,N.yp,m,m,F.C)
return D.bE(m,F.L,D.cp(!0,D.aQ(new D.b8(F.i7,D.w(D.a([new D.B(N.uH,k,m),new D.B(N.uJ,r,m),new D.B(N.uI,q,m),D.a1(s,1)],t),F.n,m,F.d,F.e,0,F.j),m),m,m,m),F.W,!0),m,m,new D.z("tela-atalho-aprenda-audio-"+v,u))}}
C.tp.prototype={
gaqi(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.k.K(this.f/w,0,1)
return w}}
C.XQ.prototype={
gc7l(){var w,v,u,t,s=D.ar(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.K)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gac2(){var w,v,u,t,s=D.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.K)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gcia(){return F.c.bZ(this.a,0,new C.blz())},
gaWW(){var w=this.gac2()
return new D.ab(w,new C.bly(),D.a3(w).i("ab<1,c>")).dj(0).a}}
C.Ic.prototype={}
C.Kv.prototype={
gc24(){var w=this.c+this.d,v=this.b
if(v>0&&w>v)return v
return w}}
var z=a.updateTypes(["C(jQ)","C(pN)","p(jQ,jQ)","UV(A)","p(p,jQ)","~()","pN(+(pN,C))","p(pN,pN)","~(c)","jQ()","TI(A,l9)","a6<~>()","C(tp)","nB(A,p)","UG(A)","C(eJ)","p(p,tp)","c(tp)","a6<U<c,Kv>>()"])
C.dVL.prototype={
$1(d){var w=D.V("^\\d+",!0,!1,!1,!1).bq(d)
w=w==null?null:w.b[0]
w=D.ba(w==null?"":w,null)
return w==null?0:w},
$S:94}
C.dVM.prototype={
$1(d){return F.b.cF(d,D.V("^\\d+",!0,!1,!1,!1),"")},
$S:6}
C.dVJ.prototype={
$1(d){return d.a},
$S:z+6}
C.dVK.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qQ(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qQ(w.$1(v),w.$1(u))
w=u}return w},
$S:z+7}
C.dhQ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.ZB()},
$S:5}
C.dhA.prototype={
$0(){var w=this.a,v=this.b,u=D.N(v).i("bp<2>")
v=D.I(new D.bp(v,u),u.i("M.E"))
w.w=v
w.x=!1},
$S:0}
C.dhC.prototype={
$1(d){var w=d.a,v=A.GV.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
C.dhB.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dhw.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.dhx.prototype={
$0(){var w=this.a
w.z=L.bc
w.Q=!1},
$S:0}
C.dhy.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.dhz.prototype={
$0(){var w=0,v=D.m(x.H),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return D.b(C.dWA(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new C.dhv(q,r))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:2}
C.dhv.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
C.dhs.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dht.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
C.dhu.prototype={
$1(d){return new C.UV(this.a,this.b,null)},
$S:z+3}
C.dhj.prototype={
$1(d){return d.y!=null},
$S:z+0}
C.dhk.prototype={
$2(d,e){var w=e.y
return d+(w==null?0:w)},
$S:z+4}
C.dhl.prototype={
$2(d,e){var w=e.z
return d+(w==null?0:w)},
$S:z+4}
C.dhm.prototype={
$0(){return this.a.mx("recentes")},
$S:0}
C.dhn.prototype={
$0(){return this.a.mx("favoritos")},
$S:0}
C.dho.prototype={
$0(){var w=this.a,v=F.c.eW(w.gaKg(),new C.dhh(),new C.dhi())
w=w.c
w.toString
return C.a56(w,null,null,null,v)},
$S:0}
C.dhh.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
C.dhi.prototype={
$0(){return A.a5R},
$S:z+9}
C.dhp.prototype={
$0(){var w=this.a,v=w.po(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
C.a56(w,null,null,null,v)}},
$S:0}
C.dhq.prototype={
$0(){var w=this.a,v=w.po(this.b.a)
if(v!=null){w=w.c
w.toString
C.a56(w,null,null,null,v)}},
$S:0}
C.dhr.prototype={
$0(){var w=this.a,v=w.po(this.b.a[3])
if(v!=null){w=w.c
w.toString
C.a56(w,null,null,null,v)}},
$S:0}
C.dhG.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
C.dhI.prototype={
$0(){return this.a.mx("alta")},
$S:0}
C.dhJ.prototype={
$0(){return this.a.mx("favoritos")},
$S:0}
C.dhK.prototype={
$0(){return this.a.mx("recentes")},
$S:0}
C.dhH.prototype={
$0(){return this.a.mx("desempenho")},
$S:0}
C.dhL.prototype={
$0(){return this.a.a5U(this.b)},
$S:0}
C.dhM.prototype={
$1(d){var w=this.a,v=w.gaKg(),u=new D.X(v,new C.dhF(d),D.a3(v).i("X<1>"))
if(!u.gae(0)){v=u.gN(0)
w=w.c
w.toString
C.a56(w,null,null,null,v)}},
$S:393}
C.dhF.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
C.dhO.prototype={
$0(){return D.ag(this.b,!1).al(D.bm(new C.dhE(this.a),null,x.z))},
$S:0}
C.dhE.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.mw
w=D.I(w,x.k)
F.c.bg(w,new C.dhD())
return new C.UV("Todas as leis",w,null)},
$S:z+3}
C.dhD.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
C.dhN.prototype={
$1(d){return this.a.bF2(d.a)},
$S:275}
C.dhP.prototype={
$0(){var w=this.a
return Aq.An(w.f,w.e)},
$S:0}
C.dl9.prototype={
$0(){return D.ag(this.a,!1).dd()},
$S:0}
C.ctB.prototype={
$0(){return C.a56(this.b,null,null,null,this.a.c)},
$S:0}
C.dSU.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=D.a4(v,d,e)},
$S:33}
C.e5h.prototype={
$0(){var w=0,v=D.m(x.P),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return D.b(C.b6M(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=D.eU(C.dVI(D.a([q],x.t)))
if(s==null){w=1
break}t.c.aoe(C.esJ(r,s))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:29}
C.dUI.prototype={
$1(d){var w=this,v=w.a
return D.XC(new C.dUH(v,w.b,w.c,w.d),!1,0.92,new D.z("folha-artigos-lei-seca-"+v.a,x.O),0.96,0.55)},
$S:196}
C.dUH.prototype={
$2(d,e){var w=this
return new C.TI(w.a,e,w.b,w.c,w.d,null)},
$S:z+10}
C.cjB.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cjC.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.af(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=D.J(u,t)
q=s.b
r.n(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
C.cjt.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cju.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cjv.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cjx.prototype={
$0(){var w=this.a
return w.w=F.m.K(w.w+50,0,this.b)},
$S:0}
C.cjE.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.cjF.prototype={
$1(d){var w,v=this.b
if(v.c==null||d.length===0)return
w=this.a
v.l(new C.cjD(w,v,C.dVI(d)))
w.a=!1},
$S:1550}
C.cjD.prototype={
$0(){var w,v,u,t,s,r,q,p=this
if(p.a.a){w=p.b
w.f=p.c
w.x=!1
w.w=50}else{w=D.ar(x.N)
for(v=p.b,u=v.f,t=u.length,s=0;s<u.length;u.length===t||(0,D.K)(u),++s)w.E(0,u[s].a)
u=D.I(v.f,x.G)
for(t=p.c,r=t.length,s=0;s<t.length;t.length===r||(0,D.K)(t),++s){q=t[s]
if(w.E(0,q.a))u.push(q)}v.f=u}},
$S:0}
C.cjG.prototype={
$0(){var w=this.b,v=C.dVI(this.a.b)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
C.cjL.prototype={
$1(d){return d.w},
$S:z+12}
C.cjy.prototype={
$1(d){var w=D.V("^\\d+",!0,!1,!1,!1).bq(F.b.p(d.a))
w=w==null?null:w.b[0]
return D.ba(w==null?"":w,null)===this.a},
$S:z+1}
C.cjz.prototype={
$1(d){return F.b.k(this.a.bkS(d),this.b)},
$S:z+1}
C.cjA.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
C.cjw.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.gSz(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.n(0,q,new C.tp(s.a,q,u===!0,w,new D.aD(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
C.cjs.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=D.a([D.aQ(D.v(w,w,F.h,w,w,new D.t(V.dR,w,w,D.q(999),w,w,F.l),w,5,w,w,w,w,w,44),w,w,w),F.J,D.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,Ak.cK,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,D.a([F.aa,D.d(q,w,w,w,w,w,D.ae(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.z)
r.push(new D.bS(1,F.aq,D.dp(D.d(v.c,w,w,w,w,w,E.UZ,w,w,w),w,F.E,w,w,w,w,!1,F.C),w))
r.push(F.bx)
if(C.b6A(t.a.c,v)){q=t.a.c
F.c.v(r,D.a([Ag.de(A.btj,new D.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.et2,new C.cjr(t,d,v),D.c1(q.f,w,w,w,w,F.f,w,S.wh,w,w,new D.bj(D.q(14),F.A),w,w,w)),F.z],s))}if(!C.b6A(t.a.c,v)){v=t.a.c.f.j(0.14)
u=D.q(14)
r.push(D.v(w,D.G(D.a([D.an(F.d3,t.a.c.f,w,w,w,20),F.ae,A.bb2],s),F.i,w,F.d,F.e,0,w),F.h,w,w,new D.t(v,w,w,u,w,w,F.l),w,w,w,w,F.hz,w,w,w))}return D.cp(!0,new D.B(E.Nt,D.w(r,F.n,w,F.d,F.F,0,F.j),w),F.W,!0)},
$S:59}
C.cjr.prototype={
$0(){var w=0,v=D.m(x.H),u=this
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:D.ag(u.b,!1).cf()
w=2
return D.b(u.a.TA(u.c),$async$$0)
case 2:return D.k(null,v)}})
return D.l($async$$0,v)},
$S:2}
C.cjO.prototype={
$1(d){return C.b6A(this.a,d)},
$S:z+1}
C.cjP.prototype={
$0(){return D.ag(this.a,!1).dd()},
$S:0}
C.cjQ.prototype={
$1(d){var w=this.a
return w.l(new C.cjN(w,d))},
$S:3}
C.cjN.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
C.cjR.prototype={
$1(d){var w=this.a
return w.l(new C.cjM(w,d))},
$S:3}
C.cjM.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
C.cjK.prototype={
$2(d,e){return F.Z},
$S:11}
C.cjJ.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.gSz().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=C.b6A(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.k.a6(m.gaqi()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=D.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b7M(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a5(t," \xb7 ")
s=o.a.c
r=w&&m.gaqi()>0?m.gaqi():q
return M.p9(56,q,new D.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new C.cjH(o,p),new C.cjI(o,v,p),r,q,t,k,q)},
$S:z+13}
C.cjI.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.TA(v):w.bF3(v)},
$S:0}
C.cjH.prototype={
$0(){return this.a.Rm(this.b)},
$S:0}
C.dOA.prototype={
$1(d){var w=this
return new C.UG(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+14}
C.cWM.prototype={
$1(d){return F.b.k(C.etF(d.a+" "+d.b),this.a)},
$S:z+15}
C.cWN.prototype={
$0(){return D.ag(this.a,!1).dd()},
$S:0}
C.cWw.prototype={
$1(d){var w=this.a
return w.l(new C.cWn(w,d))},
$S:3}
C.cWn.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cWv.prototype={
$0(){var w=this.a
w.d.cn(0,F.bO)
w.l(new C.cWo(w))},
$S:0}
C.cWo.prototype={
$0(){return this.a.e=""},
$S:0}
C.cWx.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=D.q(16),s=D.q(16),r=u.e==null,q=r?v:new C.cWm(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=D.a([D.an(u.c,p,v,v,v,26),F.U,D.a1(D.w(D.a([D.d(u.a,v,v,v,v,v,Ax.tp,v,v,v),F.aN,D.d(u.b,v,v,v,v,v,An.UG,v,v,v)],w),F.n,v,F.d,F.e,0,F.j),1)],w)
if(!r)w.push(X.jE)
return new D.B(F.bk,D.b4(!1,F.H,!0,t,D.aG(!1,s,!0,new D.B(F.b7,D.G(w,F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.T),v)},
$S:89}
C.cWm.prototype={
$0(){D.ag(this.a,!1).cf()
this.b.e.$0()},
$S:0}
C.blz.prototype={
$2(d,e){return d+e.d},
$S:z+16}
C.bly.prototype={
$1(d){return d.a},
$S:z+17}
C.dXJ.prototype={
$2(d,e){return this.a.a1("lei_seca_audio_progresso").av(0,y.z).a8("user_id",this.b).uK(0,"ultimo_play_em",!1,!1).bi(0,"slug",!0).bi(0,"artigo",!0).cO(d,e)},
$S:28}
C.dXZ.prototype={
$2(d,e){return this.a.a1("lei_seca_audio_progresso").av(0,y.z).a8("user_id",this.b).a8("slug",this.c).bi(0,"artigo",!0).cO(d,e)},
$S:28}
C.dY7.prototype={
$0(){var w=0,v=D.m(x.W),u,t,s
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:s=C
w=3
return D.b(Q.auW("audioaulas_resumo_leis"),$async$$0)
case 3:t=s.faQ(e)
$.ebk=null
if(t.a!==0)$.erL=t
u=t
w=1
break
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:z+18};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(C.aq4.prototype,"gbF4","bF5",8)
var u
v(u=C.akG.prototype,"gaHq","bF6",5)
v(u,"gbF7","IN",11)
w(u,"gaBK","bpb",1)
v(u,"gayf","bhe",5)})();(function inheritance(){var w=a.inheritMany
w(D.S,[C.jQ,C.pN,C.tp,C.XQ,C.Ic,C.Kv])
w(D.bA,[C.dVL,C.dVM,C.dVJ,C.dhQ,C.dhC,C.dhB,C.dhs,C.dhu,C.dhj,C.dhh,C.dhG,C.dhM,C.dhF,C.dhE,C.dhN,C.dUI,C.cjF,C.cjL,C.cjy,C.cjz,C.cjA,C.cjs,C.cjO,C.cjQ,C.cjR,C.dOA,C.cWM,C.cWw,C.bly])
w(D.cj,[C.dVK,C.dht,C.dhk,C.dhl,C.dhD,C.dSU,C.dUH,C.cjK,C.cjJ,C.cWx,C.blz,C.dXJ,C.dXZ])
w(D.R,[C.Lz,C.TI,C.UG])
w(D.Z,[C.aq4,C.akG,C.b0T])
w(D.c3,[C.dhA,C.dhw,C.dhx,C.dhy,C.dhz,C.dhv,C.dhm,C.dhn,C.dho,C.dhi,C.dhp,C.dhq,C.dhr,C.dhI,C.dhJ,C.dhK,C.dhH,C.dhL,C.dhO,C.dhP,C.dl9,C.ctB,C.e5h,C.cjB,C.cjC,C.cjt,C.cju,C.cjv,C.cjx,C.cjE,C.cjD,C.cjG,C.cjw,C.cjr,C.cjP,C.cjN,C.cjM,C.cjI,C.cjH,C.cWN,C.cWn,C.cWv,C.cWo,C.cWm,C.dY7])
w(D.T,[C.UV,C.alT,C.aTU])})()
D.bk(b.typeUniverse,JSON.parse('{"UV":{"T":[],"h":[]},"TI":{"R":[],"h":[]},"UG":{"R":[],"h":[]},"Lz":{"R":[],"h":[]},"aq4":{"Z":["Lz"]},"alT":{"T":[],"h":[]},"aTU":{"T":[],"h":[]},"akG":{"Z":["TI"]},"b0T":{"Z":["UG"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=D.D
return{G:w("pN"),M:w("c0<c>"),b:w("XQ"),V:w("dB<p,pw>"),F:w("tp"),o:w("o<pN>"),v:w("o<j5>"),I:w("o<Y>"),X:w("o<a6<S>>"),U:w("o<jP>"),Y:w("o<eJ>"),u:w("o<tp>"),m:w("o<jQ>"),E:w("o<L<c>>"),t:w("o<U<c,@>>"),J:w("o<+artigo,ouvintes,plays,slug(c,p,p,c)>"),s:w("o<c>"),R:w("o<io>"),p:w("o<h>"),k:w("jQ"),x:w("L<tp>"),D:w("L<U<c,@>>"),j:w("L<@>"),W:w("U<c,Kv>"),f:w("U<@,@>"),w:w("dd"),P:w("bC"),K:w("S"),q:w("+(pN,C)"),g:w("Kv"),N:w("c"),Z:w("pw"),O:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),L:w("L<@>?"),h:w("U<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b6M=new D.P(16,10,16,0)
A.fkk=new D.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b9Y=new M.r4(4,A.fkk)
A.FU=w([],x.u)
A.Qy=w([],x.J)
A.ba5=new C.XQ(A.FU,A.Qy,!0)
A.ba6=new C.XQ(A.FU,A.Qy,!1)
A.ehG=new D.H("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Aj.ayp,null,null,null,null,null,null,null,null)
A.bb2=new D.aN(1,F.O,A.ehG,null)
A.btj=new D.a8(At.ms,null,null,null,null,null)
A.a5R=new C.jQ("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cx,F.cn,"C\xf3digos",0,null,null)
A.bV3=new C.jQ("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.c0,F.eg,"C\xf3digos",0,null,null)
A.bV8=new C.jQ("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,F.cq,F.bW,"C\xf3digos",0,null,null)
A.bV6=new C.jQ("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.fd,F.cb,"C\xf3digos",0,null,null)
A.bV1=new C.jQ("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.ar,A_.rr,"C\xf3digos",0,null,null)
A.bV2=new C.jQ("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,Al.bF,F.il,"C\xf3digos",0,null,null)
A.bV4=new C.jQ("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.m2,A3.P2,"C\xf3digos",0,null,null)
A.bV5=new C.jQ("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Au.ib,Ab.pq,"C\xf3digos",0,null,null)
A.bV7=new C.jQ("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.co,"OAB",0,null,null)
A.bV9=new C.jQ("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,Ad.qy,F.Ev,"Estatutos",0,null,null)
A.mw=w([A.bV3,A.a5R,A.bV8,A.bV6,A.bV1,A.bV2,A.bV4,A.bV5,A.bV7,A.bV9],x.m)
A.cca=w(["com_narracao","total_narracoes","narracoes","com_narracoes"],x.s)
A.chm=w([F.a5F,F.a5C,F.a5G,F.a5A,F.a5E,F.a5H,F.a5I,F.a5D,F.a5B,Ae.a5J],x.U)
A.cjl=w(["com_audioaula","total_audioaulas","audioaulas","com_audio_aula"],x.s)
A.csh=w(["total_numerados","total_artigos","total","numerados"],x.s)
A.cAM=w([],x.m)
A.cD6=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.cQr=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.dh2={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.GV=new D.a5(A.dh2,["cf88","eoab","eca"],D.D("a5<c,c>"))
A.dhN={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a2V=new B.Y(0,0,0.64,"Abertura.",G.c2,null)
A.be8=new B.Y(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.b6,null)
A.ble=new B.Y(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bmk=new B.Y(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.w,null)
A.bgA=new B.Y(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.w,null)
A.bmF=new B.Y(1,15.56,17.2,"Uma cena da vida real.",G.b6,null)
A.bf8=new B.Y(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.w,null)
A.bmm=new B.Y(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.w,null)
A.bir=new B.Y(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.w,null)
A.bnM=new B.Y(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.w,null)
A.beE=new B.Y(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.w,null)
A.bp2=new B.Y(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.w,null)
A.bhh=new B.Y(2,40.56,41.75,"Texto oficial.",G.b6,null)
A.be3=new B.Y(2,41.75,45.83,y.W,I.jz,null)
A.bnp=new B.Y(2,45.83,49.48,y.L,I.jz,null)
A.biT=new B.Y(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bmI=new B.Y(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.w,null)
A.bgK=new B.Y(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.w,null)
A.bdT=new B.Y(2,59.17,60.95,"Guarde tr\xeas palavras.",E.w,null)
A.bnK=new B.Y(2,60.95,62.06,"Lei anterior.",G.eL,null)
A.bgg=new B.Y(2,62.06,63.33,"Crime definido.",G.eL,null)
A.bip=new B.Y(2,63.33,64.52,"Pena prevista.",G.eL,null)
A.bpc=new B.Y(3,64.52,67.29,"A ideia central, em linguagem simples.",G.b6,null)
A.bf4=new B.Y(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.w,null)
A.bpa=new B.Y(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.w,null)
A.bdU=new B.Y(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.w,null)
A.bgj=new B.Y(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.w,null)
A.boQ=new B.Y(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.w,null)
A.blA=new B.Y(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.w,null)
A.bli=new B.Y(4,92.4,94.4,"Uma analogia do dia a dia.",G.b6,null)
A.bok=new B.Y(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.w,null)
A.bp4=new B.Y(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.w,null)
A.bk7=new B.Y(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.w,null)
A.bkV=new B.Y(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.w,null)
A.blO=new B.Y(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.w,null)
A.bfV=new B.Y(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.w,null)
A.bi3=new B.Y(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.w,null)
A.boh=new B.Y(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.w,null)
A.bnY=new B.Y(5,124.28,126.45,"Desmontando as duas metades.",G.b6,null)
A.bhw=new B.Y(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.w,null)
A.bet=new B.Y(5,129.93,132.41,"A primeira metade fala do crime.",E.w,null)
A.blM=new B.Y(5,132.41,135.74,y.L,E.w,null)
A.boG=new B.Y(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.w,null)
A.boN=new B.Y(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.w,null)
A.bog=new B.Y(5,144.8,147.12,"A segunda metade fala da pena.",E.w,null)
A.bn4=new B.Y(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bov=new B.Y(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.w,null)
A.bgD=new B.Y(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.w,null)
A.bec=new B.Y(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.w,null)
A.bkj=new B.Y(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.w,null)
A.bgT=new B.Y(6,164.08,165.82,"Os termos, um por um.",G.b6,null)
A.bmR=new B.Y(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bk3=new B.Y(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.w,null)
A.bmZ=new B.Y(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.w,null)
A.bkd=new B.Y(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.w,null)
A.bm4=new B.Y(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.w,null)
A.bmx=new B.Y(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.w,null)
A.bnx=new B.Y(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.w,null)
A.bko=new B.Y(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bfi=new B.Y(7,197.97,201.68,y.p,E.w,null)
A.be6=new B.Y(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.w,null)
A.biN=new B.Y(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.w,null)
A.bee=new B.Y(7,209.61,213.1,y.e,E.w,null)
A.bi_=new B.Y(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.w,null)
A.bkA=new B.Y(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.w,null)
A.beO=new B.Y(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.w,null)
A.bfu=new B.Y(7,224.6,228.68,y.n,E.w,null)
A.bj4=new B.Y(8,228.68,230.45,"Comparando lado a lado.",G.b6,null)
A.bfn=new B.Y(8,230.45,233.77,y.O,E.w,null)
A.bhG=new B.Y(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.w,null)
A.bea=new B.Y(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.w,null)
A.bnk=new B.Y(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.w,null)
A.bob=new B.Y(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.w,null)
A.ben=new B.Y(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.w,null)
A.bfh=new B.Y(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.w,null)
A.blV=new B.Y(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.w,null)
A.bhE=new B.Y(9,261.4,262.72,"Exemplo resolvido.",G.b6,null)
A.bm_=new B.Y(9,262.72,265.71,y.I,E.w,null)
A.biL=new B.Y(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.w,null)
A.blu=new B.Y(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.w,null)
A.be7=new B.Y(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.w,null)
A.bjL=new B.Y(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.w,null)
A.be5=new B.Y(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.w,null)
A.bn6=new B.Y(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bnX=new B.Y(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.w,null)
A.bkr=new B.Y(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.w,null)
A.bkc=new B.Y(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.w,null)
A.bgi=new B.Y(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.w,null)
A.bnN=new B.Y(10,303.08,304.64,"Pegadinhas de prova.",G.b6,null)
A.bnt=new B.Y(10,304.64,308.23,y.N,E.w,null)
A.bo6=new B.Y(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.w,null)
A.bgU=new B.Y(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.w,null)
A.bmK=new B.Y(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.w,null)
A.bhL=new B.Y(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.w,null)
A.bh1=new B.Y(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.w,null)
A.blF=new B.Y(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.w,null)
A.bhx=new B.Y(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.w,null)
A.bn0=new B.Y(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.w,null)
A.bp5=new B.Y(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhM=new B.Y(11,346.38,350.05,y.g,E.w,null)
A.bhp=new B.Y(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.w,null)
A.bdS=new B.Y(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.w,null)
A.bjH=new B.Y(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.w,null)
A.bfJ=new B.Y(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.w,null)
A.bn7=new B.Y(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.w,null)
A.bmG=new B.Y(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.w,null)
A.bjc=new B.Y(11,374.44,377.8,y.q,E.w,null)
A.boV=new B.Y(12,377.8,379.58,"Onde as pessoas travam.",G.b6,null)
A.bgM=new B.Y(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.w,null)
A.bkq=new B.Y(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.w,null)
A.be_=new B.Y(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.w,null)
A.bid=new B.Y(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.w,null)
A.bkF=new B.Y(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.w,null)
A.bkB=new B.Y(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.w,null)
A.bf2=new B.Y(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.w,null)
A.blW=new B.Y(13,409.4,410.56,"Ensine de volta.",G.b6,null)
A.bin=new B.Y(13,410.56,414.6,y.r,E.w,null)
A.bfx=new B.Y(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.w,null)
A.bhX=new B.Y(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.w,null)
A.be0=new B.Y(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.w,null)
A.bhd=new B.Y(13,426,430.84,y.k,E.w,null)
A.bkg=new B.Y(14,430.84,431.84,"Para guardar.",G.b6,null)
A.bnU=new B.Y(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bik=new B.Y(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c2,null)
A.bh3=new B.Y(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c2,null)
A.bfG=new B.Y(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c2,null)
A.bjm=new B.Y(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c2,null)
A.bi6=new B.Y(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bft=new B.Y(14,449.86,453.26,y.i,G.c2,null)
A.cWE=w([A.a2V,A.be8,A.ble,A.bmk,A.bgA,A.bmF,A.bf8,A.bmm,A.bir,A.bnM,A.beE,A.bp2,A.bhh,A.be3,A.bnp,A.biT,A.bmI,A.bgK,A.bdT,A.bnK,A.bgg,A.bip,A.bpc,A.bf4,A.bpa,A.bdU,A.bgj,A.boQ,A.blA,A.bli,A.bok,A.bp4,A.bk7,A.bkV,A.blO,A.bfV,A.bi3,A.boh,A.bnY,A.bhw,A.bet,A.blM,A.boG,A.boN,A.bog,A.bn4,A.bov,A.bgD,A.bec,A.bkj,A.bgT,A.bmR,A.bk3,A.bmZ,A.bkd,A.bm4,A.bmx,A.bnx,A.bko,A.bfi,A.be6,A.biN,A.bee,A.bi_,A.bkA,A.beO,A.bfu,A.bj4,A.bfn,A.bhG,A.bea,A.bnk,A.bob,A.ben,A.bfh,A.blV,A.bhE,A.bm_,A.biL,A.blu,A.be7,A.bjL,A.be5,A.bn6,A.bnX,A.bkr,A.bkc,A.bgi,A.bnN,A.bnt,A.bo6,A.bgU,A.bmK,A.bhL,A.bh1,A.blF,A.bhx,A.bn0,A.bp5,A.bhM,A.bhp,A.bdS,A.bjH,A.bfJ,A.bn7,A.bmG,A.bjc,A.boV,A.bgM,A.bkq,A.be_,A.bid,A.bkF,A.bkB,A.bf2,A.blW,A.bin,A.bfx,A.bhX,A.be0,A.bhd,A.bkg,A.bnU,A.bik,A.bh3,A.bfG,A.bjm,A.bi6,A.bft],x.I)
A.cmr=w(["","O que precisa existir antes","Se faltar"],x.s)
A.cqi=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c8j=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.cpe=w([A.cqi,A.c8j],x.E)
A.dXY=new H.pw("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.cmr,A.cpe)
A.d7Z=new D.dB([8,A.dXY],x.V)
A.cY8=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.czv=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dZ9=new H.io("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dYW=new H.io("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dZ7=new H.io("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dYZ=new H.io("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dZ1=new H.io("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dZg=new H.io("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.cjT=w([A.dZ9,A.dYW,A.dZ7,A.dYZ,A.dZ1,A.dZg],x.R)
A.bae=new H.El("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cY8,A.czv,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",O.a6W,A.cjT,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aFP=new C.Ic("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cWE,A.d7Z,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.bae)
A.blw=new B.Y(0,0,0.65,"Abertura.",G.c2,null)
A.bh4=new B.Y(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.b6,null)
A.bmV=new B.Y(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.bg0=new B.Y(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.w,null)
A.bpe=new B.Y(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.w,null)
A.bnf=new B.Y(1,13.08,14.68,"Uma cena da vida real.",G.b6,null)
A.bgR=new B.Y(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.w,null)
A.bgI=new B.Y(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.w,null)
A.bmP=new B.Y(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.w,null)
A.bgO=new B.Y(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.w,null)
A.bkR=new B.Y(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.w,null)
A.bjZ=new B.Y(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.w,null)
A.biJ=new B.Y(2,35.52,36.71,"Texto oficial.",G.b6,null)
A.be1=new B.Y(2,36.71,40.8,y.W,I.jz,null)
A.bhJ=new B.Y(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.jz,null)
A.blz=new B.Y(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.w,null)
A.boa=new B.Y(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.w,null)
A.bfL=new B.Y(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.w,null)
A.bnb=new B.Y(2,76.28,78.07,"Guarde tr\xeas palavras.",E.w,null)
A.blQ=new B.Y(2,78.07,79.26,"Lei posterior.",G.eL,null)
A.bfK=new B.Y(2,79.26,80.87,"Favorecer o agente.",G.eL,null)
A.bhO=new B.Y(2,80.87,82.32,"Fatos anteriores.",G.eL,null)
A.bjC=new B.Y(3,82.32,85.52,"A ideia central, em linguagem simples.",G.b6,null)
A.bme=new B.Y(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.w,null)
A.beA=new B.Y(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.w,null)
A.bil=new B.Y(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.w,null)
A.bjf=new B.Y(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.w,null)
A.bi9=new B.Y(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.w,null)
A.blX=new B.Y(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.w,null)
A.bk8=new B.Y(4,107.48,109.37,"Uma analogia do dia a dia.",G.b6,null)
A.bho=new B.Y(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.w,null)
A.bl8=new B.Y(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.w,null)
A.bos=new B.Y(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.w,null)
A.bgn=new B.Y(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.w,null)
A.bm0=new B.Y(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.w,null)
A.bjE=new B.Y(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.w,null)
A.bdW=new B.Y(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.w,null)
A.boo=new B.Y(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.w,null)
A.bg_=new B.Y(5,136.52,138.47,"Desmontando as duas partes.",G.b6,null)
A.bdV=new B.Y(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.w,null)
A.bkh=new B.Y(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.w,null)
A.bl6=new B.Y(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.w,null)
A.bnc=new B.Y(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.w,null)
A.bfl=new B.Y(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.beK=new B.Y(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.w,null)
A.bl2=new B.Y(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.w,null)
A.blh=new B.Y(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.w,null)
A.blH=new B.Y(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.w,null)
A.bgm=new B.Y(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.w,null)
A.bhQ=new B.Y(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.w,null)
A.bnj=new B.Y(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.w,null)
A.bgF=new B.Y(6,179.64,181.32,"Os termos, um por um.",G.b6,null)
A.bih=new B.Y(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.biq=new B.Y(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.w,null)
A.beG=new B.Y(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.w,null)
A.biM=new B.Y(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.w,null)
A.blS=new B.Y(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.w,null)
A.blY=new B.Y(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.w,null)
A.ber=new B.Y(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.w,null)
A.bdN=new B.Y(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.w,null)
A.blv=new B.Y(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bns=new B.Y(7,213.02,216.74,y.p,E.w,null)
A.bgz=new B.Y(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.w,null)
A.bfO=new B.Y(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.w,null)
A.bdP=new B.Y(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bjX=new B.Y(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.w,null)
A.bm7=new B.Y(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.w,null)
A.bp6=new B.Y(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.w,null)
A.biE=new B.Y(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.w,null)
A.bnE=new B.Y(8,239.08,240.82,"Comparando lado a lado.",G.b6,null)
A.bp8=new B.Y(8,240.82,244.08,y.O,E.w,null)
A.bnv=new B.Y(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.w,null)
A.bk2=new B.Y(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bfE=new B.Y(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.w,null)
A.bkG=new B.Y(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.w,null)
A.bl4=new B.Y(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.w,null)
A.bpk=new B.Y(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.w,null)
A.bhD=new B.Y(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.w,null)
A.bj6=new B.Y(9,267.28,268.62,"Exemplo resolvido.",G.b6,null)
A.beg=new B.Y(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.w,null)
A.bgr=new B.Y(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.w,null)
A.bdQ=new B.Y(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.w,null)
A.bnl=new B.Y(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.w,null)
A.bhl=new B.Y(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.w,null)
A.bh8=new B.Y(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.bj5=new B.Y(9,300.39,302.03,"Agora mude um detalhe.",E.w,null)
A.big=new B.Y(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.w,null)
A.bgw=new B.Y(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.w,null)
A.bjW=new B.Y(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.w,null)
A.bgq=new B.Y(10,319.44,321,"Pegadinhas de prova.",G.b6,null)
A.bmU=new B.Y(10,321,324.58,y.N,E.w,null)
A.bmX=new B.Y(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.w,null)
A.bht=new B.Y(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.w,null)
A.blB=new B.Y(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.w,null)
A.bhs=new B.Y(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.w,null)
A.blg=new B.Y(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.w,null)
A.bfk=new B.Y(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.w,null)
A.bnB=new B.Y(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.w,null)
A.bgf=new B.Y(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.w,null)
A.bfs=new B.Y(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bgP=new B.Y(11,357.58,361.43,y.g,E.w,null)
A.bhq=new B.Y(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.w,null)
A.bhZ=new B.Y(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bnL=new B.Y(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.w,null)
A.bek=new B.Y(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.w,null)
A.bef=new B.Y(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.w,null)
A.bnq=new B.Y(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.w,null)
A.boA=new B.Y(11,386.2,389.72,y.q,E.w,null)
A.beX=new B.Y(12,389.72,391.48,"Onde as pessoas travam.",G.b6,null)
A.bfy=new B.Y(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.w,null)
A.bej=new B.Y(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.w,null)
A.bfH=new B.Y(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.w,null)
A.beD=new B.Y(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.w,null)
A.bhU=new B.Y(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.w,null)
A.bfp=new B.Y(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.w,null)
A.bkW=new B.Y(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.w,null)
A.bfm=new B.Y(13,418.48,419.67,"Ensine de volta.",G.b6,null)
A.bn9=new B.Y(13,419.67,423.82,y.r,E.w,null)
A.bex=new B.Y(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.w,null)
A.blT=new B.Y(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.w,null)
A.blU=new B.Y(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.w,null)
A.bjY=new B.Y(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.w,null)
A.bi4=new B.Y(14,439.84,440.82,"Para guardar.",G.b6,null)
A.bf6=new B.Y(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bm6=new B.Y(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c2,null)
A.bj3=new B.Y(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c2,null)
A.bmS=new B.Y(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c2,null)
A.bhS=new B.Y(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c2,null)
A.bmo=new B.Y(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.boj=new B.Y(14,459.05,462.38,y.i,G.c2,null)
A.cjh=w([A.blw,A.bh4,A.bmV,A.bg0,A.bpe,A.bnf,A.bgR,A.bgI,A.bmP,A.bgO,A.bkR,A.bjZ,A.biJ,A.be1,A.bhJ,A.blz,A.boa,A.bfL,A.bnb,A.blQ,A.bfK,A.bhO,A.bjC,A.bme,A.beA,A.bil,A.bjf,A.bi9,A.blX,A.bk8,A.bho,A.bl8,A.bos,A.bgn,A.bm0,A.bjE,A.bdW,A.boo,A.bg_,A.bdV,A.bkh,A.bl6,A.bnc,A.bfl,A.beK,A.bl2,A.blh,A.blH,A.bgm,A.bhQ,A.bnj,A.bgF,A.bih,A.biq,A.beG,A.biM,A.blS,A.blY,A.ber,A.bdN,A.blv,A.bns,A.bgz,A.bfO,A.bdP,A.bjX,A.bm7,A.bp6,A.biE,A.bnE,A.bp8,A.bnv,A.bk2,A.bfE,A.bkG,A.bl4,A.bpk,A.bhD,A.bj6,A.beg,A.bgr,A.bdQ,A.bnl,A.bhl,A.bh8,A.bj5,A.big,A.bgw,A.bjW,A.bgq,A.bmU,A.bmX,A.bht,A.blB,A.bhs,A.blg,A.bfk,A.bnB,A.bgf,A.bfs,A.bgP,A.bhq,A.bhZ,A.bnL,A.bek,A.bef,A.bnq,A.boA,A.beX,A.bfy,A.bej,A.bfH,A.beD,A.bhU,A.bfp,A.bkW,A.bfm,A.bn9,A.bex,A.blT,A.blU,A.bjY,A.bi4,A.bf6,A.bm6,A.bj3,A.bmS,A.bhS,A.bmo,A.boj],x.I)
A.cb0=w(["","O que mudou","O que acontece"],x.s)
A.cmA=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cJ4=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.czX=w([A.cmA,A.cJ4],x.E)
A.dXW=new H.pw("Artigo 2\xba do CP, quando a lei nova ajuda",A.cb0,A.czX)
A.d7X=new D.dB([8,A.dXW],x.V)
A.clo=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cH2=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dYV=new H.io("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dYS=new H.io("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dZ0=new H.io("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dZh=new H.io("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dYR=new H.io("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dZ_=new H.io("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.coL=w([A.dYV,A.dYS,A.dZ0,A.dZh,A.dYR,A.dZ_],x.R)
A.bab=new H.El("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.clo,A.cH2,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",O.ag1,A.coL,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aFO=new C.Ic("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cjh,A.d7X,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.bab)
A.bnr=new B.Y(0,0,0.72,"Abertura.",G.c2,null)
A.bmu=new B.Y(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.b6,null)
A.bmi=new B.Y(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.bp9=new B.Y(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.w,null)
A.bfU=new B.Y(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.w,null)
A.bkH=new B.Y(1,18.6,20.24,"Uma cena da vida real.",G.b6,null)
A.blR=new B.Y(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.w,null)
A.beN=new B.Y(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.w,null)
A.blt=new B.Y(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.w,null)
A.bfb=new B.Y(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.w,null)
A.bfj=new B.Y(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.w,null)
A.boq=new B.Y(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.w,null)
A.bjN=new B.Y(2,42.36,43.5,"Texto oficial.",G.b6,null)
A.bhn=new B.Y(2,43.5,47.39,y.W,I.jz,null)
A.bfN=new B.Y(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.jz,null)
A.bkf=new B.Y(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.w,null)
A.boX=new B.Y(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.w,null)
A.biZ=new B.Y(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.w,null)
A.bnS=new B.Y(2,68.26,69.81,"Guarde tr\xeas ideias.",E.w,null)
A.bnw=new B.Y(2,69.81,70.94,"Lei que acaba.",G.eL,null)
A.bjR=new B.Y(2,70.94,72.89,"Fato durante a vig\xeancia.",G.eL,null)
A.blI=new B.Y(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.eL,null)
A.bmL=new B.Y(3,74.76,77.6,"A ideia central, em linguagem simples.",G.b6,null)
A.bf9=new B.Y(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.w,null)
A.box=new B.Y(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.w,null)
A.bjb=new B.Y(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.w,null)
A.be2=new B.Y(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.w,null)
A.bgB=new B.Y(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.w,null)
A.bop=new B.Y(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.w,null)
A.bi7=new B.Y(4,101,102.89,"Uma analogia do dia a dia.",G.b6,null)
A.biB=new B.Y(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.w,null)
A.bkZ=new B.Y(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.w,null)
A.bkv=new B.Y(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.w,null)
A.beB=new B.Y(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.w,null)
A.bnm=new B.Y(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.w,null)
A.bm9=new B.Y(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.w,null)
A.beR=new B.Y(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.w,null)
A.bjo=new B.Y(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.w,null)
A.bkl=new B.Y(5,132.32,134.52,"Desmontando a lei que acaba.",G.b6,null)
A.bfo=new B.Y(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.w,null)
A.bp3=new B.Y(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.w,null)
A.bf5=new B.Y(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.w,null)
A.bhA=new B.Y(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.w,null)
A.biV=new B.Y(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.w,null)
A.bim=new B.Y(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.w,null)
A.bkK=new B.Y(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.w,null)
A.bij=new B.Y(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.w,null)
A.bhY=new B.Y(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.w,null)
A.bf1=new B.Y(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.w,null)
A.bh7=new B.Y(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.w,null)
A.bjI=new B.Y(6,174.36,176.06,"Os termos, um por um.",G.b6,null)
A.biG=new B.Y(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.blN=new B.Y(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.w,null)
A.boO=new B.Y(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.w,null)
A.bje=new B.Y(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.w,null)
A.bkz=new B.Y(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.w,null)
A.bk9=new B.Y(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.w,null)
A.bmY=new B.Y(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.w,null)
A.bjK=new B.Y(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bnZ=new B.Y(7,208.78,212.57,y.p,E.w,null)
A.bgJ=new B.Y(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.w,null)
A.bgV=new B.Y(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.w,null)
A.bl_=new B.Y(7,220.61,224.17,y.e,E.w,null)
A.bfR=new B.Y(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.w,null)
A.biC=new B.Y(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.w,null)
A.bhr=new B.Y(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.w,null)
A.bi0=new B.Y(7,235.99,240.16,y.n,E.w,null)
A.bgt=new B.Y(8,240.16,241.95,"Comparando lado a lado.",G.b6,null)
A.boJ=new B.Y(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.w,null)
A.bhB=new B.Y(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.w,null)
A.bm5=new B.Y(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.w,null)
A.beM=new B.Y(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.w,null)
A.bji=new B.Y(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.w,null)
A.bmH=new B.Y(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.w,null)
A.bph=new B.Y(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.w,null)
A.bjJ=new B.Y(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.w,null)
A.bk4=new B.Y(9,273.76,275.14,"Exemplo resolvido.",G.b6,null)
A.bg4=new B.Y(9,275.14,278.28,y.I,E.w,null)
A.bkx=new B.Y(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.w,null)
A.bh0=new B.Y(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.w,null)
A.be9=new B.Y(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.w,null)
A.bez=new B.Y(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.w,null)
A.bnV=new B.Y(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.w,null)
A.blj=new B.Y(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.w,null)
A.bed=new B.Y(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bkQ=new B.Y(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.w,null)
A.bpl=new B.Y(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.w,null)
A.bhy=new B.Y(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.w,null)
A.bfP=new B.Y(10,317.68,319.16,"Pegadinhas de prova.",G.b6,null)
A.bju=new B.Y(10,319.16,322.56,y.N,E.w,null)
A.biH=new B.Y(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.w,null)
A.bj2=new B.Y(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.blC=new B.Y(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.w,null)
A.blK=new B.Y(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.w,null)
A.biy=new B.Y(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.w,null)
A.beS=new B.Y(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.w,null)
A.boL=new B.Y(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.w,null)
A.bpj=new B.Y(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.w,null)
A.bmn=new B.Y(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhj=new B.Y(11,358.79,362.64,y.g,E.w,null)
A.bgu=new B.Y(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.w,null)
A.bjt=new B.Y(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.bon=new B.Y(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.w,null)
A.bl0=new B.Y(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.w,null)
A.blJ=new B.Y(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.w,null)
A.bgL=new B.Y(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.w,null)
A.bne=new B.Y(11,392.56,396.08,y.q,E.w,null)
A.bmT=new B.Y(12,396.08,397.89,"Onde as pessoas travam.",G.b6,null)
A.bif=new B.Y(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.w,null)
A.bfd=new B.Y(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.w,null)
A.bmr=new B.Y(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.w,null)
A.bgo=new B.Y(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.w,null)
A.boM=new B.Y(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.w,null)
A.bnT=new B.Y(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.w,null)
A.bdO=new B.Y(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.w,null)
A.bhT=new B.Y(13,426.28,427.44,"Ensine de volta.",G.b6,null)
A.bln=new B.Y(13,427.44,431.51,y.r,E.w,null)
A.boZ=new B.Y(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.w,null)
A.bhW=new B.Y(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.w,null)
A.bjy=new B.Y(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.w,null)
A.bgC=new B.Y(13,443.78,448.64,y.k,E.w,null)
A.bod=new B.Y(14,448.64,449.61,"Para guardar.",G.b6,null)
A.blk=new B.Y(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bfT=new B.Y(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c2,null)
A.bmz=new B.Y(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c2,null)
A.bnd=new B.Y(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c2,null)
A.blZ=new B.Y(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c2,null)
A.bn8=new B.Y(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.biz=new B.Y(14,468,471.3,y.i,G.c2,null)
A.cis=w([A.bnr,A.bmu,A.bmi,A.bp9,A.bfU,A.bkH,A.blR,A.beN,A.blt,A.bfb,A.bfj,A.boq,A.bjN,A.bhn,A.bfN,A.bkf,A.boX,A.biZ,A.bnS,A.bnw,A.bjR,A.blI,A.bmL,A.bf9,A.box,A.bjb,A.be2,A.bgB,A.bop,A.bi7,A.biB,A.bkZ,A.bkv,A.beB,A.bnm,A.bm9,A.beR,A.bjo,A.bkl,A.bfo,A.bp3,A.bf5,A.bhA,A.biV,A.bim,A.bkK,A.bij,A.bhY,A.bf1,A.bh7,A.bjI,A.biG,A.blN,A.boO,A.bje,A.bkz,A.bk9,A.bmY,A.bjK,A.bnZ,A.bgJ,A.bgV,A.bl_,A.bfR,A.biC,A.bhr,A.bi0,A.bgt,A.boJ,A.bhB,A.bm5,A.beM,A.bji,A.bmH,A.bph,A.bjJ,A.bk4,A.bg4,A.bkx,A.bh0,A.be9,A.bez,A.bnV,A.blj,A.bed,A.bkQ,A.bpl,A.bhy,A.bfP,A.bju,A.biH,A.bj2,A.blC,A.blK,A.biy,A.beS,A.boL,A.bpj,A.bmn,A.bhj,A.bgu,A.bjt,A.bon,A.bl0,A.blJ,A.bgL,A.bne,A.bmT,A.bif,A.bfd,A.bmr,A.bgo,A.boM,A.bnT,A.bdO,A.bhT,A.bln,A.boZ,A.bhW,A.bjy,A.bgC,A.bod,A.blk,A.bfT,A.bmz,A.bnd,A.blZ,A.bn8,A.biz],x.I)
A.c6K=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.cg_=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cN0=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cSF=w([A.cg_,A.cN0],x.E)
A.dXR=new H.pw("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c6K,A.cSF)
A.d7V=new D.dB([8,A.dXR],x.V)
A.csP=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cYT=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dZ3=new H.io("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dZe=new H.io("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dYY=new H.io("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dYT=new H.io("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dZ8=new H.io("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dZ4=new H.io("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cEU=w([A.dZ3,A.dZe,A.dYY,A.dYT,A.dZ8,A.dZ4],x.R)
A.bac=new H.El("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.csP,A.cYT,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",O.ae7,A.cEU,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aFQ=new C.Ic("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.cis,A.d7V,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.bac)
A.bkE=new B.Y(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.b6,null)
A.blq=new B.Y(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bk5=new B.Y(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.w,null)
A.bfe=new B.Y(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.w,null)
A.bmA=new B.Y(1,15.92,17.59,"Uma cena da vida real.",G.b6,null)
A.bmg=new B.Y(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.w,null)
A.bj8=new B.Y(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.w,null)
A.bml=new B.Y(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.w,null)
A.bp0=new B.Y(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.w,null)
A.boz=new B.Y(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.w,null)
A.bmb=new B.Y(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.w,null)
A.bfX=new B.Y(2,43.44,44.61,"Texto oficial.",G.b6,null)
A.bnP=new B.Y(2,44.61,48.62,y.W,I.jz,null)
A.blp=new B.Y(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.jz,null)
A.bib=new B.Y(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.w,null)
A.bew=new B.Y(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.w,null)
A.bkU=new B.Y(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.w,null)
A.bmh=new B.Y(2,63.99,65.74,"Guarde tr\xeas palavras.",E.w,null)
A.bki=new B.Y(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.eL,null)
A.blP=new B.Y(2,67.08,68.67,"Momento da omiss\xe3o.",G.eL,null)
A.bf_=new B.Y(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.eL,null)
A.bkL=new B.Y(3,70.84,73.64,"A ideia central, em linguagem simples.",G.b6,null)
A.bnu=new B.Y(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.w,null)
A.bgW=new B.Y(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.w,null)
A.beL=new B.Y(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.w,null)
A.biF=new B.Y(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.w,null)
A.bfC=new B.Y(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.w,null)
A.bk_=new B.Y(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.w,null)
A.bgl=new B.Y(4,94.68,96.65,"Uma analogia do dia a dia.",G.b6,null)
A.boE=new B.Y(4,96.65,99.46,"Pense numa carta colocada no correio.",E.w,null)
A.boP=new B.Y(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.w,null)
A.bhR=new B.Y(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.w,null)
A.boY=new B.Y(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.w,null)
A.biA=new B.Y(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.w,null)
A.bl1=new B.Y(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.w,null)
A.bmc=new B.Y(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.w,null)
A.bh_=new B.Y(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.w,null)
A.bei=new B.Y(5,124.6,126.74,"Desmontando as duas metades.",G.b6,null)
A.bmQ=new B.Y(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.w,null)
A.beH=new B.Y(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.w,null)
A.bie=new B.Y(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bnO=new B.Y(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.w,null)
A.bku=new B.Y(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.w,null)
A.bga=new B.Y(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.w,null)
A.bnJ=new B.Y(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.w,null)
A.bpm=new B.Y(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.w,null)
A.biD=new B.Y(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.w,null)
A.beU=new B.Y(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.w,null)
A.bka=new B.Y(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.w,null)
A.bgS=new B.Y(6,163.88,165.62,"Os termos, um por um.",G.b6,null)
A.bpf=new B.Y(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bnC=new B.Y(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.w,null)
A.blb=new B.Y(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.w,null)
A.bmJ=new B.Y(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.w,null)
A.bgY=new B.Y(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.w,null)
A.bjM=new B.Y(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.w,null)
A.bot=new B.Y(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.w,null)
A.bng=new B.Y(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.biO=new B.Y(7,197.69,201.46,y.p,E.w,null)
A.bhN=new B.Y(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.w,null)
A.bma=new B.Y(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.w,null)
A.bkD=new B.Y(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.w,null)
A.bjA=new B.Y(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.w,null)
A.boR=new B.Y(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.w,null)
A.bfv=new B.Y(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.w,null)
A.bn5=new B.Y(7,225.29,229.44,y.n,E.w,null)
A.bnQ=new B.Y(8,229.44,231.26,"Comparando lado a lado.",G.b6,null)
A.biU=new B.Y(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.w,null)
A.beT=new B.Y(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.w,null)
A.bld=new B.Y(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.w,null)
A.bj7=new B.Y(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.w,null)
A.bky=new B.Y(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.w,null)
A.boC=new B.Y(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.w,null)
A.bfF=new B.Y(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.w,null)
A.bkY=new B.Y(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.w,null)
A.boT=new B.Y(9,262.52,263.89,"Exemplo resolvido.",G.b6,null)
A.bev=new B.Y(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.w,null)
A.bf3=new B.Y(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.w,null)
A.biv=new B.Y(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.w,null)
A.bpq=new B.Y(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.w,null)
A.blx=new B.Y(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.w,null)
A.bnH=new B.Y(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.w,null)
A.bhV=new B.Y(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.w,null)
A.boW=new B.Y(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.w,null)
A.bhc=new B.Y(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.w,null)
A.blm=new B.Y(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.w,null)
A.bmj=new B.Y(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.w,null)
A.bix=new B.Y(10,304.48,306.04,"Pegadinhas de prova.",G.b6,null)
A.bio=new B.Y(10,306.04,309.63,y.N,E.w,null)
A.bhv=new B.Y(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.w,null)
A.bkN=new B.Y(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bjp=new B.Y(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.w,null)
A.bl3=new B.Y(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.w,null)
A.boD=new B.Y(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.w,null)
A.biI=new B.Y(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.w,null)
A.bel=new B.Y(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.w,null)
A.bjU=new B.Y(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.w,null)
A.bo9=new B.Y(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bmB=new B.Y(11,346.02,349.54,y.g,E.w,null)
A.bpt=new B.Y(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.w,null)
A.biP=new B.Y(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bj9=new B.Y(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.w,null)
A.bkT=new B.Y(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.w,null)
A.bhK=new B.Y(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.w,null)
A.bnA=new B.Y(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.w,null)
A.bpn=new B.Y(11,372.74,375.96,y.q,E.w,null)
A.beQ=new B.Y(12,375.96,377.63,"Onde as pessoas travam.",G.b6,null)
A.bj1=new B.Y(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.w,null)
A.bow=new B.Y(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.w,null)
A.bg6=new B.Y(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.w,null)
A.bdZ=new B.Y(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.w,null)
A.bhe=new B.Y(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.w,null)
A.beJ=new B.Y(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.w,null)
A.bo0=new B.Y(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.w,null)
A.bgQ=new B.Y(13,404.56,405.74,"Ensine de volta.",G.b6,null)
A.bhi=new B.Y(13,405.74,409.89,y.r,E.w,null)
A.biX=new B.Y(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.w,null)
A.bjs=new B.Y(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.w,null)
A.bmt=new B.Y(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.w,null)
A.beC=new B.Y(13,422.48,427.44,y.k,E.w,null)
A.bke=new B.Y(14,427.44,428.46,"Para guardar.",G.b6,null)
A.bdY=new B.Y(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.biQ=new B.Y(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c2,null)
A.bh2=new B.Y(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c2,null)
A.bjh=new B.Y(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c2,null)
A.bof=new B.Y(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c2,null)
A.bks=new B.Y(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bkC=new B.Y(14,447.76,451.22,y.i,G.c2,null)
A.cnv=w([A.a2V,A.bkE,A.blq,A.bk5,A.bfe,A.bmA,A.bmg,A.bj8,A.bml,A.bp0,A.boz,A.bmb,A.bfX,A.bnP,A.blp,A.bib,A.bew,A.bkU,A.bmh,A.bki,A.blP,A.bf_,A.bkL,A.bnu,A.bgW,A.beL,A.biF,A.bfC,A.bk_,A.bgl,A.boE,A.boP,A.bhR,A.boY,A.biA,A.bl1,A.bmc,A.bh_,A.bei,A.bmQ,A.beH,A.bie,A.bnO,A.bku,A.bga,A.bnJ,A.bpm,A.biD,A.beU,A.bka,A.bgS,A.bpf,A.bnC,A.blb,A.bmJ,A.bgY,A.bjM,A.bot,A.bng,A.biO,A.bhN,A.bma,A.bkD,A.bjA,A.boR,A.bfv,A.bn5,A.bnQ,A.biU,A.beT,A.bld,A.bj7,A.bky,A.boC,A.bfF,A.bkY,A.boT,A.bev,A.bf3,A.biv,A.bpq,A.blx,A.bnH,A.bhV,A.boW,A.bhc,A.blm,A.bmj,A.bix,A.bio,A.bhv,A.bkN,A.bjp,A.bl3,A.boD,A.biI,A.bel,A.bjU,A.bo9,A.bmB,A.bpt,A.biP,A.bj9,A.bkT,A.bhK,A.bnA,A.bpn,A.beQ,A.bj1,A.bow,A.bg6,A.bdZ,A.bhe,A.beJ,A.bo0,A.bgQ,A.bhi,A.biX,A.bjs,A.bmt,A.beC,A.bke,A.bdY,A.biQ,A.bh2,A.bjh,A.bof,A.bks,A.bkC],x.I)
A.clW=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c6r=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cTA=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cQw=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.ccE=w([A.c6r,A.cTA,A.cQw],x.E)
A.dXX=new H.pw("Artigo 4\xba do CP, o tempo do crime",A.clW,A.ccE)
A.d7Y=new D.dB([8,A.dXX],x.V)
A.cN3=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.cb3=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dZc=new H.io("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dZf=new H.io("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dZ6=new H.io("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dZ5=new H.io("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dZ2=new H.io("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dYQ=new H.io("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.ciI=w([A.dZc,A.dZf,A.dZ6,A.dZ5,A.dZ2,A.dYQ],x.R)
A.baa=new H.El("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cN3,A.cb3,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",O.agl,A.ciI,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aFN=new C.Ic("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cnv,A.d7Y,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.baa)
A.bpi=new B.Y(0,0,0.68,"Abertura.",G.c2,null)
A.bmq=new B.Y(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.b6,null)
A.bfw=new B.Y(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bmd=new B.Y(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.w,null)
A.bgd=new B.Y(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.w,null)
A.bfY=new B.Y(1,14.72,16.36,"Uma cena da vida real.",G.b6,null)
A.boe=new B.Y(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.w,null)
A.boy=new B.Y(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.w,null)
A.bgk=new B.Y(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.w,null)
A.bp7=new B.Y(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.w,null)
A.bdX=new B.Y(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.w,null)
A.bgy=new B.Y(2,35.72,36.75,"Texto oficial.",G.b6,null)
A.beI=new B.Y(2,36.75,40.29,y.W,I.jz,null)
A.bgX=new B.Y(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.jz,null)
A.bfW=new B.Y(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.w,null)
A.bnR=new B.Y(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.w,null)
A.bff=new B.Y(2,100.24,101.79,"Guarde tr\xeas palavras.",E.w,null)
A.bh6=new B.Y(2,101.79,103.26,"Territ\xf3rio nacional.",G.eL,null)
A.bn2=new B.Y(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.eL,null)
A.beo=new B.Y(2,104.95,106.72,"Estrangeiro aqui dentro.",G.eL,null)
A.bm8=new B.Y(3,106.72,109.55,"A ideia central, em linguagem simples.",G.b6,null)
A.blc=new B.Y(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.w,null)
A.bjx=new B.Y(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.w,null)
A.bjz=new B.Y(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.w,null)
A.bi1=new B.Y(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.w,null)
A.bl7=new B.Y(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.w,null)
A.bo1=new B.Y(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.w,null)
A.bfg=new B.Y(4,132.52,134.46,"Uma analogia do dia a dia.",G.b6,null)
A.bjv=new B.Y(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.w,null)
A.bp1=new B.Y(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.w,null)
A.bny=new B.Y(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.w,null)
A.beb=new B.Y(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.w,null)
A.bkb=new B.Y(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.w,null)
A.bic=new B.Y(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.w,null)
A.bg8=new B.Y(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.w,null)
A.bg3=new B.Y(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.b6,null)
A.bm2=new B.Y(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.w,null)
A.bj_=new B.Y(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.w,null)
A.boS=new B.Y(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.w,null)
A.bno=new B.Y(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.w,null)
A.bkp=new B.Y(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.w,null)
A.bo5=new B.Y(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.w,null)
A.bnz=new B.Y(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.w,null)
A.bkw=new B.Y(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.w,null)
A.bem=new B.Y(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.w,null)
A.bmE=new B.Y(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.w,null)
A.bhP=new B.Y(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.w,null)
A.bjS=new B.Y(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.w,null)
A.bn3=new B.Y(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.w,null)
A.biR=new B.Y(6,222.12,223.82,"Os termos, um por um.",G.b6,null)
A.bes=new B.Y(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bia=new B.Y(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.w,null)
A.bi5=new B.Y(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.w,null)
A.bo3=new B.Y(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.w,null)
A.bpr=new B.Y(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.w,null)
A.bjn=new B.Y(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.w,null)
A.bdM=new B.Y(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.w,null)
A.bgx=new B.Y(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.w,null)
A.bol=new B.Y(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bh9=new B.Y(7,263.05,266.59,y.p,E.w,null)
A.bgE=new B.Y(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.w,null)
A.bg5=new B.Y(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.w,null)
A.bpb=new B.Y(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bkn=new B.Y(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.w,null)
A.bkJ=new B.Y(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.w,null)
A.beV=new B.Y(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.w,null)
A.blo=new B.Y(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.w,null)
A.bmy=new B.Y(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.boK=new B.Y(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.w,null)
A.bkO=new B.Y(8,298.68,300.48,"Comparando lado a lado.",G.b6,null)
A.bhI=new B.Y(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.w,null)
A.bkm=new B.Y(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.w,null)
A.bmv=new B.Y(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.w,null)
A.biS=new B.Y(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.w,null)
A.boc=new B.Y(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.w,null)
A.bjG=new B.Y(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.w,null)
A.bou=new B.Y(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.w,null)
A.bly=new B.Y(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.w,null)
A.boB=new B.Y(9,335.2,336.47,"Exemplo resolvido.",G.b6,null)
A.bj0=new B.Y(9,336.47,339.38,y.I,E.w,null)
A.boF=new B.Y(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.w,null)
A.bmw=new B.Y(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.w,null)
A.bnI=new B.Y(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.w,null)
A.beY=new B.Y(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.w,null)
A.bkS=new B.Y(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.w,null)
A.bmp=new B.Y(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.w,null)
A.bm1=new B.Y(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.w,null)
A.bfA=new B.Y(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.w,null)
A.beu=new B.Y(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.w,null)
A.bgh=new B.Y(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.w,null)
A.bfc=new B.Y(10,382.16,383.62,"Pegadinhas de prova.",G.b6,null)
A.bm3=new B.Y(10,383.62,386.98,y.N,E.w,null)
A.bo2=new B.Y(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.w,null)
A.bhz=new B.Y(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.w,null)
A.bf7=new B.Y(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.w,null)
A.bom=new B.Y(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.w,null)
A.bja=new B.Y(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.w,null)
A.bjk=new B.Y(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.w,null)
A.boi=new B.Y(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.w,null)
A.bps=new B.Y(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.w,null)
A.bhf=new B.Y(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bnG=new B.Y(11,425.96,429.45,y.g,E.w,null)
A.bpd=new B.Y(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.w,null)
A.bp_=new B.Y(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.w,null)
A.bmM=new B.Y(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.w,null)
A.bmD=new B.Y(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.w,null)
A.bit=new B.Y(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.w,null)
A.bmO=new B.Y(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.bfB=new B.Y(11,457.76,460.96,y.q,E.w,null)
A.bfZ=new B.Y(12,460.96,462.83,"Onde as pessoas travam.",G.b6,null)
A.bis=new B.Y(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.w,null)
A.blE=new B.Y(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.w,null)
A.bhm=new B.Y(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.w,null)
A.bjP=new B.Y(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.w,null)
A.bjT=new B.Y(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.w,null)
A.bjj=new B.Y(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.w,null)
A.bnn=new B.Y(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.w,null)
A.bg7=new B.Y(13,492.84,493.97,"Ensine de volta.",G.b6,null)
A.biK=new B.Y(13,493.97,497.91,y.r,E.w,null)
A.bfa=new B.Y(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.w,null)
A.bjQ=new B.Y(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.w,null)
A.bpp=new B.Y(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.w,null)
A.bna=new B.Y(13,511,515.72,y.k,E.w,null)
A.bg1=new B.Y(14,515.72,516.66,"Para guardar.",G.b6,null)
A.beq=new B.Y(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bgN=new B.Y(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c2,null)
A.bh5=new B.Y(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c2,null)
A.blL=new B.Y(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c2,null)
A.bk6=new B.Y(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c2,null)
A.bgc=new B.Y(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bnF=new B.Y(14,534.02,537.22,y.i,G.c2,null)
A.c9s=w([A.bpi,A.bmq,A.bfw,A.bmd,A.bgd,A.bfY,A.boe,A.boy,A.bgk,A.bp7,A.bdX,A.bgy,A.beI,A.bgX,A.bfW,A.bnR,A.bff,A.bh6,A.bn2,A.beo,A.bm8,A.blc,A.bjx,A.bjz,A.bi1,A.bl7,A.bo1,A.bfg,A.bjv,A.bp1,A.bny,A.beb,A.bkb,A.bic,A.bg8,A.bg3,A.bm2,A.bj_,A.boS,A.bno,A.bkp,A.bo5,A.bnz,A.bkw,A.bem,A.bmE,A.bhP,A.bjS,A.bn3,A.biR,A.bes,A.bia,A.bi5,A.bo3,A.bpr,A.bjn,A.bdM,A.bgx,A.bol,A.bh9,A.bgE,A.bg5,A.bpb,A.bkn,A.bkJ,A.beV,A.blo,A.bmy,A.boK,A.bkO,A.bhI,A.bkm,A.bmv,A.biS,A.boc,A.bjG,A.bou,A.bly,A.boB,A.bj0,A.boF,A.bmw,A.bnI,A.beY,A.bkS,A.bmp,A.bm1,A.bfA,A.beu,A.bgh,A.bfc,A.bm3,A.bo2,A.bhz,A.bf7,A.bom,A.bja,A.bjk,A.boi,A.bps,A.bhf,A.bnG,A.bpd,A.bp_,A.bmM,A.bmD,A.bit,A.bmO,A.bfB,A.bfZ,A.bis,A.blE,A.bhm,A.bjP,A.bjT,A.bjj,A.bnn,A.bg7,A.biK,A.bfa,A.bjQ,A.bpp,A.bna,A.bg1,A.beq,A.bgN,A.bh5,A.blL,A.bk6,A.bgc,A.bnF],x.I)
A.cab=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.cgr=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.cen=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.ccV=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.cjJ=w([A.cgr,A.cen,A.ccV],x.E)
A.dXV=new H.pw("Artigo 5\xba do CP, os tr\xeas lugares",A.cab,A.cjJ)
A.d7W=new D.dB([8,A.dXV],x.V)
A.ceJ=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cUQ=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dYU=new H.io("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dYX=new H.io("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dZa=new H.io("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dZi=new H.io("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dZb=new H.io("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dZd=new H.io("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cKc=w([A.dYU,A.dYX,A.dZa,A.dZi,A.dZb,A.dZd],x.R)
A.bad=new H.El("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.ceJ,A.cUQ,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",O.a6s,A.cKc,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aFM=new C.Ic("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c9s,A.d7W,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.bad)
A.amp=new D.a5(A.dhN,[A.aFP,A.aFO,A.aFQ,A.aFN,A.aFM],D.D("a5<c,Ic>"))
A.fwv=new D.a5(F.cI,[],D.D("a5<c,Kv>"))
A.a0L=new D.P(0,18,0,0)
A.eiQ=new D.H("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,P.fa,null,null,null,null,null,null,null,null)
A.dkH=new D.B(A.a0L,A.eiQ,null)
A.eq8=new D.H("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bQ,F.I,null,null,null,null,null,null,null)
A.dl1=new D.B(U.jw,A.eq8,null)
A.emn=new D.H("Carregando o cat\xe1logo completo de leis...",null,P.fa,null,null,null,null,null,null,null,null)
A.dl6=new D.B(A.a0L,A.emn,null)
A.eeX=new D.H("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,Ao.wy,null,null,null,null,null,null,null,null)
A.dmI=new D.B(U.jw,A.eeX,null)
A.deZ={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dR_=new D.c0(A.deZ,3,x.M)
A.deK={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dRh=new D.c0(A.deK,37,x.M)
A.dgh={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dS8=new D.c0(A.dgh,39,x.M)
A.ekx=new D.H("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bu,null,null,null,null,null,null,null,null)
A.et2=new D.H("Ouvir audioaula do artigo",null,F.bj,null,null,null,null,null,null,null,null)
A.eyj=new A6.oD("Artigos com \xe1udio, toque para ouvir",null,Z.eN,F.bl,null)})();(function staticFields(){$.erL=null
$.ebk=null})()};
(a=>{a["ZYHdXnLYq4lN65dk8J4FeoDzJCk="]=a.current})($__dart_deferred_initializers__);