((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,F,M,A_,A0,A1,A2,A3,A4,A5,A6,A7,S,N,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,K,O,Ah,T,Ai,Aj,Ak,C={
ke(d){var w=d==null?null:F.b.p(J.a_(d))
return w==null?"":w},
er5(d){var w
if(typeof d=="number")w=F.k.aa(d)
else{w=D.b8(D.n(d==null?"":d),null)
if(w==null)w=0}return w},
ebq(d){var w,v,u="Medida Provis\xf3ria",t=J.R(d),s=C.ke(t.h(d,"categoria")).toLowerCase(),r=C.ke(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=C.ke(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=C.ke(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=C.ke(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.R(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.R(p,"Estatuto"))return"Estatutos"
if(A.dS4.k(0,v))return"Leis Penais"
t=!0
if(!F.b.R(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=D.V("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dQU.k(0,v)||F.b.R(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.R(v,"decreto-")||F.b.R(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.R(w,u))return"Medidas Provis\xf3rias"
if(A.dRc.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
eXS(d){var w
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
case"Decretos":w=F.OM
break
case"Decretos-Leis":w=F.k9
break
default:w=F.fx
break}return w},
f5V(d,e){var w,v,u,t,s,r,q,p=null,o="descricao",n=J.R(d),m=n.h(d,"slug")
if(m==null)m=n.h(d,"tabela_nome")
w=C.ke(m==null?n.h(d,"id"):m).toLowerCase()
m=n.h(d,"nome")
v=C.ke(m==null?n.h(d,"titulo"):m)
if(w.length===0||v.length===0)return p
if(F.b.R(w,"constituicao-")||C.ke(n.h(d,"categoria")).toLowerCase()==="constituicao")return p
u=A.GR.h(0,w)
if(u==null)u=w
m=n.h(d,"total_artigos")
if(m==null)m=n.h(d,"artigos_total")
t=C.er5(m==null?n.h(d,"total"):m)
for(s=0;s<10;++s){r=A.my[s]
if(r.a===u)return C.eqJ(new C.jQ(w,r.b,r.c,r.d,r.e,r.f,r.r,C.ebq(d),t,p,p),e,w)}q=C.ebq(d)
m=C.ke(n.h(d,"sigla")).length===0?w.toUpperCase():C.ke(n.h(d,"sigla"))
n=C.ke(n.h(d,o)).length===0?C.ke(n.h(d,"ementa")):C.ke(n.h(d,o))
return C.eqJ(new C.jQ(w,v,m,n,1,F.cO,C.eXS(q),q,t,p,p),e,w)},
eqJ(d,e,f){var w,v=J.R(e),u=v.h(e,f)
if(u==null){w=A.GR.h(0,f)
u=v.h(e,w==null?"":w)}if(u==null)v=d
else{v=u.b
v=v>0?v:d.x
v=new C.jQ(d.a,d.b,d.c,d.d,d.e,d.f,d.r,d.w,v,u.gc1n(),u.c)}return v},
b5z(d){return x.f.b(d)?D.bV(d,x.N,x.z):F.bN},
b5w(d){var w,v
if(x.j.b(d)){w=D.a([],x.s)
for(v=J.ag(d);v.t();)w.push(D.n(v.gC(v)))}else w=F.t
return w},
fbh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=C.b5z(J.v(d,"audio_transcricao")),g=D.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fr(f,x.f),v=J.ag(w.a),w=w.$ti,u=new D.hh(v,w.i("hh<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=D.bV(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.k.aa(q)
else{q=D.b8(D.n(q==null?"":q),j)
if(q==null)q=0}p=D.c6(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=D.c6(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.p(J.a_(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.p(J.a_(m))
switch(m==null?"":m){case"titulo":m=G.b6
break
case"topico":m=G.eJ
break
case"citacao":m=I.jz
break
case"destaque":m=G.c1
break
default:m=E.w
break}g.push(new B.Y(q,p,o,n,m,j))}l=D.K(x.S,x.Z)
k=C.b5z(h.h(0,"tabela"))
if(k.gbF(k)){w=C.er5(k.h(0,i))
v=C.ke(k.h(0,"titulo"))
u=C.b5w(k.h(0,"cabecalho"))
t=D.a([],x.E)
s=x.L.a(k.h(0,"linhas"))
s=J.ag(s==null?F.d8:s)
while(s.t())t.push(C.b5w(s.gC(s)))
l.n(0,w,new H.pr(v,u,t))}return new D.aXh(g,l)},
f3y(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.R(a2),g=C.b5z(h.h(a2,"audio_resumo_cornell")),f=C.b5z(h.h(a2,"audio_formula")),e=C.b5z(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=C.ke(h.h(a2,"audio_ideia_titulo")),a1=C.ke(h.h(a2,"audio_ideia_central"))
h=C.ke(h.h(a2,"audio_ideia_complemento"))
w=C.b5w(g.h(0,"perguntas"))
v=C.b5w(g.h(0,"anotacoes"))
u=C.ke(g.h(0,"sintese"))
t=C.ke(f.h(0,"frase"))
s=C.ke(f.h(0,i))
r=C.b5w(f.h(0,"passos"))
q=D.a([],x.R)
if(x.j.b(d))for(p=J.fr(d,x.f),o=J.ag(p.a),p=p.$ti,n=new D.hh(o,p.i("hh<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.R(m)
k=l.h(m,"termo")
k=k==null?null:F.b.p(J.a_(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.p(J.a_(m))
q.push(new H.il(k,m==null?"":m))}j=new H.Ei(a0,a1,h,w,v,u,t,s,r,q,C.ke(e.h(0,"titulo")),C.ke(e.h(0,"texto")))
return j.gqf()?null:j},
ebe(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.K(x.N,x.q)
for(w=J.ag(d),v=!1;w.t();){u=w.gC(w)
t=J.R(u)
s=t.h(u,"texto")
r=s==null?l:F.b.p(J.a_(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.p(J.a_(s))
q=A4.ev1(s==null?"":s,r)
s=D.V("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=C.fbh(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.p(J.a_(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.p(J.a_(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.p(J.a_(t))
if(t==null)t=""
u=C.f3y(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.n(0,q,new D.X(new C.pH(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bs<2>")
w=D.eQ(new D.bs(k,w),new C.dUo(),w.i("L.E"),x.G)
w=D.I(w,D.M(w).i("L.E"))
F.c.bg(w,new C.dUp(new C.dUq(),new C.dUr()))
return w},
eOT(d,e,f,g,h){return new C.Lw(h,d,g,f,e,null)},
b5E(d){var w={}
w.a=d.toLowerCase()
AA.mM.ar(0,new C.dRC(w))
return F.b.p(w.a)},
eqM(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.aml.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.p(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.eu}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.ew}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return A_.oX(t,t,t,d.f,A0.f8,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
b67(d,e){var w
if(F.b.p(e.d).length===0)w=d.a==="cp"&&A.aml.W(0,"Art. "+e.a)
else w=!0
return w},
b7D(d,e,f){var w=0,v=D.m(x.H),u,t
var $async$b7D=D.i(function(g,h){if(g===1)return D.j(h,v)
for(;;)switch(w){case 0:if(!C.b67(f,e)){w=1
break}C.b7m(f.a,e.a)
t=$.cR()
t.kG(D.a([C.eqM(f,e)],x.v))
if(e.f.length===0&&e.w==null)new C.e3G(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return D.b(D.xy(d,null,null,null),$async$b7D)
case 5:case 4:case 1:return D.k(u,v)}})
return D.l($async$b7D,v)},
a4V(d,e,f,g,h){var w=null
return D.dL(F.M,w,new C.dTo(h,e,g,f),w,d,!0,!0,!0,T.dK,w,w,!1,!1,x.H)},
dNt(d,e,f,g,h,i,j,k){return D.af(d,!1).al(D.bm(new C.dNy(e,k,g,h,f,i,j),new D.fB("atalho-"+e,null),x.H))},
erD(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.nY.h(0,s)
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
pH:function pH(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dUq:function dUq(){},
dUr:function dUr(){},
dUo:function dUo(){},
dUp:function dUp(d,e){this.a=d
this.b=e},
Lw:function Lw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
apO:function apO(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
dhh:function dhh(d){this.a=d},
dh1:function dh1(d,e){this.a=d
this.b=e},
dh3:function dh3(d){this.a=d},
dh2:function dh2(d){this.a=d},
dgY:function dgY(d,e){this.a=d
this.b=e},
dgZ:function dgZ(d){this.a=d},
dh_:function dh_(d){this.a=d},
dh0:function dh0(d,e){this.a=d
this.b=e},
dgX:function dgX(d,e){this.a=d
this.b=e},
dgU:function dgU(d){this.a=d},
dgV:function dgV(){},
dgW:function dgW(d,e){this.a=d
this.b=e},
dgL:function dgL(){},
dgM:function dgM(){},
dgN:function dgN(){},
dgO:function dgO(d){this.a=d},
dgP:function dgP(d){this.a=d},
dgQ:function dgQ(d){this.a=d},
dgJ:function dgJ(){},
dgK:function dgK(){},
dgR:function dgR(d,e){this.a=d
this.b=e},
dgS:function dgS(d,e){this.a=d
this.b=e},
dgT:function dgT(d,e){this.a=d
this.b=e},
dh7:function dh7(d){this.a=d},
dh9:function dh9(d){this.a=d},
dha:function dha(d){this.a=d},
dhb:function dhb(d){this.a=d},
dh8:function dh8(d){this.a=d},
dhc:function dhc(d,e){this.a=d
this.b=e},
dhd:function dhd(d){this.a=d},
dh6:function dh6(d){this.a=d},
dhf:function dhf(d,e){this.a=d
this.b=e},
dh5:function dh5(d){this.a=d},
dh4:function dh4(){},
dhe:function dhe(d){this.a=d},
dhg:function dhg(d){this.a=d},
US:function US(d,e,f){this.c=d
this.d=e
this.a=f},
dkz:function dkz(d){this.a=d},
alC:function alC(d,e){this.c=d
this.a=e},
ct2:function ct2(d,e){this.a=d
this.b=e},
dRC:function dRC(d){this.a=d},
e3G:function e3G(d,e,f){this.a=d
this.b=e
this.c=f},
dTo:function dTo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dTn:function dTn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aTt:function aTt(d,e,f){this.c=d
this.d=e
this.a=f},
TG:function TG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akp:function akp(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
cj2:function cj2(d,e){this.a=d
this.b=e},
cj3:function cj3(d,e){this.a=d
this.b=e},
ciY:function ciY(d,e){this.a=d
this.b=e},
ciZ:function ciZ(d,e){this.a=d
this.b=e},
cj_:function cj_(d,e){this.a=d
this.b=e},
cj1:function cj1(d,e){this.a=d
this.b=e},
cj4:function cj4(d){this.a=d},
cj5:function cj5(d,e){this.a=d
this.b=e},
cja:function cja(d){this.a=d},
cjb:function cjb(d){this.a=d},
cjc:function cjc(d){this.a=d},
cj0:function cj0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ciX:function ciX(d,e){this.a=d
this.b=e},
ciW:function ciW(d,e,f){this.a=d
this.b=e
this.c=f},
cjf:function cjf(d){this.a=d},
cjg:function cjg(d){this.a=d},
cjh:function cjh(d){this.a=d},
cje:function cje(d,e){this.a=d
this.b=e},
cji:function cji(d){this.a=d},
cjd:function cjd(d,e){this.a=d
this.b=e},
cj9:function cj9(){},
cj8:function cj8(d,e){this.a=d
this.b=e},
cj7:function cj7(d,e,f){this.a=d
this.b=e
this.c=f},
cj6:function cj6(d,e){this.a=d
this.b=e},
dNy:function dNy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UE:function UE(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0p:function b0p(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cW8:function cW8(d){this.a=d},
cW9:function cW9(d){this.a=d},
cVT:function cVT(d){this.a=d},
cVK:function cVK(d,e){this.a=d
this.b=e},
cVS:function cVS(d){this.a=d},
cVL:function cVL(d){this.a=d},
cVU:function cVU(d,e){this.a=d
this.b=e},
cVJ:function cVJ(d,e){this.a=d
this.b=e},
D8(){var w,v
try{w=$.b4().b
w===$&&D.e()
return w}catch(v){return null}},
auL(){var w,v,u=null
try{w=C.D8()
if(w==null)w=u
else{w=w.gaP().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
b6A(){var w=0,v=D.m(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$b6A=D.i(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=C.D8()
a8=C.auL()
if(a7==null||a8==null){u=A.ba0
w=1
break}t=4
w=7
return D.b(D.fW(new C.dWd(a7,a8),null,1000),$async$b6A)
case 7:r=b2
q=D.a([],x.u)
for(f=J.ag(r),e=x.f;f.t();){p=f.gC(f)
d=D.n(J.v(e.a(p),"slug"))
a0=D.n(J.v(p,"artigo"))
a1=J.D(J.v(p,"favorito"),!0)
a2=D.c6(J.v(p,"plays"))
a2=a2==null?null:F.k.aa(a2)
if(a2==null)a2=0
a3=J.v(p,"ultimo_play_em")
a3=D.ei(D.n(a3==null?"":a3))
a4=D.c6(J.v(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=D.c6(J.v(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.be(q,new C.wn(d,a0,a1,a2,a3,a4,a5,J.D(J.v(p,"concluido"),!0)))}o=q
n=A.Qx
t=9
q=x.z
w=12
return D.b(a7.h9("lei_seca_audio_em_alta",D.a6(["p_limite",25],x.N,q),q),$async$b6A)
case 12:m=b2
l=D.a([],x.J)
for(q=J.ag(x.j.a(m));q.t();){k=q.gC(q)
f=D.n(J.v(e.a(k),"slug"))
d=D.n(J.v(k,"artigo"))
a0=D.c6(J.v(k,"ouvintes"))
a0=a0==null?null:F.k.aa(a0)
if(a0==null)a0=0
a1=D.c6(J.v(k,"plays"))
a1=a1==null?null:F.k.aa(a1)
if(a1==null)a1=0
J.be(l,new D.aXY([d,a0,a1,f]))}n=l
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
u=new C.XM(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=D.a2(b0)
g=D.ak(b0)
u=A.ba_
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6A,v)},
dZd(d,e,f){return C.f50(d,e,f)},
f50(d,e,f){var w=0,v=D.m(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dZd=D.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.D8()
n=C.auL()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return D.b(o.a1("lei_seca_audio_progresso").hD(D.a6(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new D.aL(Date.now(),0,!1).d5().cc()],x.N,x.K),"user_id,slug,artigo"),$async$dZd)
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
return D.l($async$dZd,v)},
b7w(d){return C.faJ(d)},
faJ(d){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b7w=D.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=C.D8()
g=C.auL()
if(h==null||g==null||d.gae(d)){w=1
break}t=4
r=new D.aL(Date.now(),0,!1).d5().cc()
q=D.a([],x.t)
for(l=d.gU(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.e4B(p,"-Art. ")
if(o<=0)continue
J.be(q,D.a6(["user_id",g,"slug",J.e4E(p,0,o),"artigo",J.a5I(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.aq(q)===0){w=1
break}w=7
return D.b(h.a1("lei_seca_audio_progresso").hD(q,"user_id,slug,artigo"),$async$b7w)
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
return D.l($async$b7w,v)},
b7m(d,e){return C.f8c(d,e)},
f8c(d,e){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b7m=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=C.D8()
if(n==null||C.auL()==null){w=1
break}t=4
p=x.z
w=7
return D.b(n.h9("lei_seca_audio_registrar_play",D.a6(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b7m)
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
return D.l($async$b7m,v)},
dWt(d){return C.f1U(d)},
f1U(a3){var w=0,v=D.m(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dWt=D.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=C.D8()
a1=C.auL()
if(a0==null||a1==null){u=A.FR
w=1
break}t=4
w=7
return D.b(D.fW(new C.dWu(a0,a1,a3),null,1000),$async$dWt)
case 7:r=a5
q=D.a([],x.u)
for(m=J.ag(r),l=x.f;m.t();){p=m.gC(m)
k=D.n(J.v(l.a(p),"slug"))
j=D.n(J.v(p,"artigo"))
i=J.D(J.v(p,"favorito"),!0)
h=D.c6(J.v(p,"plays"))
h=h==null?null:F.k.aa(h)
if(h==null)h=0
g=J.v(p,"ultimo_play_em")
g=D.ei(D.n(g==null?"":g))
f=D.c6(J.v(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=D.c6(J.v(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.be(q,new C.wn(k,j,i,h,g,f,e,J.D(J.v(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=D.a2(a2)
n=D.ak(a2)
u=A.FR
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dWt,v)},
e2_(d,e,f,g){return C.f8e(d,e,f,g)},
f8e(d,e,f,g){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e2_=D.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=C.D8()
if(n==null||C.auL()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return D.b(n.h9("lei_seca_audio_registrar_progresso",D.a6(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$e2_)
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
return D.l($async$e2_,v)},
dVb(a0){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dVb=D.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=C.D8()
g=F.b.p(a0)
f=D.V("[%(),*]",!0,!1,!1,!1)
e=F.b.p(D.a5(g,f," "))
if(h==null||J.aq(e)<2){u=L.bd
w=1
break}t=4
r=h.a1("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").ru("audio_url","is",null).WF("audio_url","")
q=D.b8(e,null)
r=q!=null?r.ab("numero",D.n(q)):r.jq("epigrafe.ilike.%"+D.n(e)+"%,texto.ilike.%"+D.n(e)+"%")
w=7
return D.b(r.co(30).aH(0,F.bh),$async$dVb)
case 7:p=a2
o=D.a([],x.t)
for(g=J.ag(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.be(o,D.bV(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=D.a2(d)
l=D.ak(d)
u=L.bd
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dVb,v)},
auw(d,e){return C.eYE(d,e)},
eYE(d,e){var w=0,v=D.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$auw=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.D8()
if(l==null){u=""
w=1
break}t=4
w=7
return D.b(l.a1("vade_mecum_leis").aB(0,"id").ab("slug",d).co(1).ew().aH(0,F.fg),$async$auw)
case 7:r=g
o=r
o=o==null?null:J.v(o,"id")
q=F.b.p(D.n(o==null?"":o))
if(J.aq(q)!==0){u=q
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
m=l.a1("vade_mecum_leis").aB(0,"id")
w=14
return D.b(D.jK(m.eP(m.eQ("nome","ilike."+o)),m.$ti.c).co(1).ew().aH(0,F.fg),$async$auw)
case 14:p=g
m=p
o=m==null?null:J.v(m,"id")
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
return D.l($async$auw,v)},
b6f(d,e){return C.f1h(d,e)},
f1h(d,e){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b6f=D.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=C.D8()
if(g==null){u=L.bd
w=1
break}t=4
w=7
return D.b(C.auw(e,d),$async$b6f)
case 7:r=a1
if(J.aq(r)===0){u=L.bd
w=1
break}w=8
return D.b(D.fW(new C.dVc(g,r),null,400),$async$b6f)
case 8:q=a1
p=D.a([],x.t)
for(l=J.ag(q),k=x.f,j=x.N,i=x.z;l.t();){o=l.gC(l)
J.be(p,D.bV(k.a(o),j,i))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=D.a2(f)
m=D.ak(f)
u=L.bd
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6f,v)},
b6k(d,e){return C.f1m(d,e)},
f1m(d,e){var w=0,v=D.m(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b6k=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.D8()
if(l==null){u=null
w=1
break}t=4
w=7
return D.b(C.auw(e,""),$async$b6k)
case 7:r=g
if(J.aq(r)===0){u=null
w=1
break}w=8
return D.b(l.a1("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").ab("lei_id",r).ab("numero",d).co(1).ew().aH(0,F.bh),$async$b6k)
case 8:q=g
n=q==null?null:D.bV(q,x.N,x.z)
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
return D.l($async$b6k,v)},
wn:function wn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
XM:function XM(d,e,f){this.a=d
this.b=e
this.c=f},
blg:function blg(){},
blf:function blf(){},
dWd:function dWd(d,e){this.a=d
this.b=e},
dWu:function dWu(d,e,f){this.a=d
this.b=e
this.c=f},
dVc:function dVc(d,e){this.a=d
this.b=e},
I6:function I6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h},
f8r(d){var w,v,u,t,s,r=D.K(x.N,x.g)
for(w=J.ag(d);w.t();){v=w.gC(w)
u=J.R(v)
t=u.h(v,"lei_slug")
if(t==null)t=u.h(v,"slug")
u=t==null?u.h(v,"lei_id"):t
u=u==null?null:F.b.p(J.a_(u))
if(u==null)u=""
s=u.toLowerCase()
if(s.length===0)continue
u=Q.aut(v,A.cs6)
if(u==null)u=0
t=Q.aut(v,A.cjb)
if(t==null)t=0
v=Q.aut(v,A.cc0)
r.n(0,s,new C.Kq(u,t,v==null?0:v))}return r},
f1W(){var w,v=$.epS
if(v!=null)return D.dx(v,x.W)
w=$.e9G
return w==null?$.e9G=new C.dWC().$0():w},
Kq:function Kq(d,e,f){this.b=d
this.c=e
this.d=f},
dWC:function dWC(){}},A,B,E,H,Al,U,Am,An,Ao,V,Ap,W,P,Aq,Ar,X,As,R,At,Au,Y,Q,G,I,Av,Z,Aw,Ax,Ay,L,Az,AA,AB
J=c[1]
D=c[0]
F=c[2]
M=c[887]
A_=c[273]
A0=c[451]
A1=c[878]
A2=c[529]
A3=c[269]
A4=c[248]
A5=c[230]
A6=c[883]
A7=c[220]
S=c[562]
N=c[256]
A8=c[265]
A9=c[880]
Aa=c[150]
Ab=c[247]
Ac=c[264]
Ad=c[533]
Ae=c[221]
Af=c[531]
Ag=c[884]
K=c[211]
O=c[436]
Ah=c[876]
T=c[422]
Ai=c[742]
Aj=c[879]
Ak=c[312]
C=a.updateHolder(c[18],C)
A=c[875]
B=c[151]
E=c[877]
H=c[113]
Al=c[882]
U=c[828]
Am=c[446]
An=c[345]
Ao=c[438]
V=c[456]
Ap=c[881]
W=c[851]
P=c[578]
Aq=c[845]
Ar=c[832]
X=c[701]
As=c[246]
R=c[282]
At=c[237]
Au=c[831]
Y=c[172]
Q=c[173]
G=c[885]
I=c[886]
Av=c[468]
Z=c[418]
Aw=c[344]
Ax=c[434]
Ay=c[850]
L=c[313]
Az=c[724]
AA=c[458]
AB=c[426]
C.jQ.prototype={
gaq(){return this.b}}
C.pH.prototype={}
C.Lw.prototype={
J(){var w=null
return new C.apO(new D.cq(F.b_,$.aB()),D.jF(!0,w,!0,!0,w,w,!1),D.iA(0,!0,w,w),D.a([],x.m))}}
C.apO.prototype={
gafd(){var w=this.z
return w==null?this.z=L.bd:w},
a2(){var w,v=this
v.a7()
v.a_Y()
w=v.a
if(w.c!=null){w=w.d
w=w!=null}else w=!1
if(w)$.aO.p1$.push(new C.dhh(v))},
Zx(){var w=0,v=D.m(x.H),u=this,t,s,r,q,p
var $async$Zx=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:p=u.a.c
p.toString
t=u.po(p)
if(t==null){s=u.a.e
if(s==null)s=p.toUpperCase()
t=new C.jQ(p,s,p.toUpperCase(),"",1,F.bk,F.aV,"C\xf3digos",0,null,null)}p=u.c
p.toString
s=u.a
r=s.d
q=s.f
w=2
return D.b(C.a4V(p,r,s.r,q,t),$async$Zx)
case 2:return D.k(null,v)}})
return D.l($async$Zx,v)},
a_Y(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n
var $async$a_Y=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(D.er(D.a([Aa.Vj(),C.f1W()],x.X),!1,x.K),$async$a_Y)
case 3:n=e
if(t.c==null){w=1
break}s=J.R(n)
r=x.D.a(s.h(n,0))
q=x.W.a(s.h(n,1))
p=D.K(x.N,x.k)
for(s=J.ag(r);s.t();){o=C.f5V(s.gC(s),q)
if(o!=null)p.n(0,o.a,o)}t.l(new C.dh1(t,p))
case 1:return D.k(u,v)}})
return D.l($async$a_Y,v)},
m(){var w=this,v=w.y
if(v!=null)v.V(0)
v=w.d
v.a4$=$.aB()
v.Y$=0
w.e.m()
w.f.m()
w.a_()},
gaJU(){var w,v,u,t=D.a([],x.m)
for(w=0;w<8;++w){v=A.cCZ[w]
u=this.w
if(u.length===0)u=A.my
F.c.v(t,new D.W(u,new C.dh3(v),D.a3(u).i("W<1>")))}return t},
gaH4(){var w,v,u,t=D.K(x.N,x.S)
for(w=0;w<10;++w){v=A.cQh[w]
u=this.w
if(u.length===0)u=A.my
t.n(0,v,new D.W(u,new C.dh2(v),D.a3(u).i("W<1>")).gD(0))}return t},
bEt(d){var w,v=this
v.l(new C.dgY(v,d))
w=v.y
if(w!=null)w.V(0)
if(F.b.p(d).length<2){v.l(new C.dgZ(v))
return}v.l(new C.dh_(v))
v.y=D.cD(F.er,new C.dh0(v,d))},
a5O(d){return this.bVz(d)},
bVz(d){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n
var $async$a5O=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:r=J.v(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?C.ke(J.v(r,"slug")):""
o=q?C.ke(J.v(r,"nome")):""
n=t.po(p)
if(n==null)n=new C.jQ(p,o,p.toUpperCase(),"",1,F.bk,F.aV,C.ebq(D.a6(["slug",p,"nome",o,"categoria",q?J.v(r,"categoria"):""],x.N,x.z)),0,null,null)
s=D.eZ(C.ebe(D.a([d],x.t)))
if(s==null||F.b.p(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return D.b(C.b7D(q,s,n),$async$a5O)
case 3:case 1:return D.k(u,v)}})
return D.l($async$a5O,v)},
bEq(d){var w,v,u=this.w
if(u.length===0)u=A.my
w=D.a3(u).i("W<1>")
v=D.I(new D.W(u,new C.dgU(d),w),w.i("L.E"))
F.c.bg(v,new C.dgV())
u=this.c
u.toString
D.af(u,!1).al(D.bm(new C.dgW(d,v),null,x.z))},
po(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.my
w=r.length
v=0
for(;v<r.length;r.length===w||(0,D.J)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.GR.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.my[v]
if(u.a===d)return u}return null},
mv(d){return this.bcY(d)},
bcY(a2){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$mv=D.i(function(a3,a4){if(a3===1)return D.j(a4,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IQ("lei-seca"),$async$mv)
case 3:a1=a4
w=4
return D.b(C.b7w(a1),$async$mv)
case 4:w=5
return D.b(C.b6A(),$async$mv)
case 5:s=a4
if(t.c==null){w=1
break}r=D.cs(a1,x.N)
r.v(0,s.gc6E())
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
if(q.length===0)q=A.my
p=D.a3(q).i("W<1>")
o=D.I(new D.W(q,new C.dgL(),p),p.i("L.E"))
n=F.c.bZ(o,0,new C.dgM())
m=F.c.bZ(o,0,new C.dgN())
q=t.c
q.toString
p=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
l=s.gabY().length
if(s.gabY().length===0)k="Ou\xe7a uma audioaula e ela aparece aqui."
else{k=s.gchr()
j=s.gaWz()
i=s.gaWz()===1?"lei":"leis"
i=""+k+" plays em "+j+" "+i+", salvo na conta."
k=i}r=r.a
j=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
i=o.length===0
h=i?"20.676 artigos com \xe1udio":""+n+" artigos com \xe1udio"
i=i?"Reserva conferida em 2026-12-29: 14.038 audioaulas em 150 leis, contagem por lei aguardando o banco.":""+m+" audioaulas prontas nas leis do cat\xe1logo, contagem do banco."
g=t.w
f=g.length===0
g=(f?A.my:g).length
f=f?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return D.b(C.dNt(q,"lei-seca-desempenho",F.bk,p,F.f6,D.a([new K.eI(""+l+" artigos ouvidos",k,F.d2,null,new C.dgO(t)),new K.eI(""+r+" favoritos",j,F.d7,null,new C.dgP(t)),new K.eI(h,i,F.dv,null,new C.dgQ(t)),new K.eI(""+g+" leis no cat\xe1logo",f,F.aV,null,null)],x.Y),"","Desempenho"),$async$mv)
case 12:w=7
break
case 9:q=t.c
q.toString
p=D.a([],x.Y)
for(r=D.ce(r,r.r,D.M(r).c),l=r.$ti.c;r.t();){k=r.d
if(k==null)k=l.a(k)
j=D.h7(k,"-Art. "," \xb7 Art. ",0)
i=t.po(F.c.gN(k.split("-Art. ")))
i=i==null?null:i.f
p.push(new K.eI(j,"Toque para abrir a lei deste artigo.",Ah.ml,i,new C.dgR(t,k)))}w=13
return D.b(C.dNt(q,"lei-seca-favoritos",F.bk,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.d7,p,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$mv)
case 13:w=7
break
case 10:r=t.c
r.toString
q=D.a([],x.Y)
for(p=s.gabY(),l=p.length,e=0;e<p.length;p.length===l||(0,D.J)(p),++e){d=p[e]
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
q.push(new K.eI(j+" \xb7 Art. "+d.b,i+" \xb7 "+h+" "+g,Z.eL,k,new C.dgS(t,d)))}w=14
return D.b(C.dNt(r,"lei-seca-recentes",F.bk,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.e6,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$mv)
case 14:w=7
break
case 11:r=t.c
r.toString
q=D.a([],x.Y)
for(p=s.b,l=p.length,e=0;e<p.length;p.length===l||(0,D.J)(p),++e){d=p[e]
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
q.push(new K.eI(j+" \xb7 Art. "+i,h+" \xb7 "+g+" plays de "+f+" "+a0,AB.re,k,new C.dgT(t,d)))}w=15
return D.b(C.dNt(r,"lei-seca-em-alta",F.bk,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dX,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$mv)
case 15:w=7
break
case 7:case 1:return D.k(u,v)}})
return D.l($async$mv,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.p(n.r).toLowerCase(),i=j.length===0
if(i)w=A.cAC
else{v=n.w
if(v.length===0)v=A.my
u=D.a3(v).i("W<1>")
w=D.I(new D.W(v,new C.dh7(j),u),u.i("L.E"))}v=n.f
u=Ac.JR(Ab.a5_(new C.dh8(n),new C.dh9(n),new C.dha(n),new C.dhb(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bk,F.cO,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbEs(),m,!1,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=D.a([],i)
s=n.Q
if(s===!0)t.push(A.b9S)
if(J.c5(n.gafd())){s=D.a([A.ey6,F.Z],i)
for(r=J.ag(n.gafd());r.t();){q=r.gC(r)
F.c.v(s,D.a([new C.aTt(q,new C.dhc(n,q),m),F.Z],i))}s.push(F.a7)
F.c.v(t,s)}if(w.length===0&&J.bE(n.gafd()))t.push(A.dmC)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,D.J)(w),++p)F.c.v(t,D.a([new C.alC(w[p],m),F.Z],i))
i=D.w(t,F.i,m,F.d,F.e,0,F.j)}else{i=D.a([],x.U)
for(p=0;p<10;++p){o=A.chb[p]
t=n.gaH4().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=D.a([new D.Y4(new C.dhd(n),m),F.bp,F.Da,F.bp,new D.IO(new C.dhe(n),new C.dhf(n,d),F.bk,n.gaH4(),i,m)],x.p)
if(n.x)i.push(A.dkZ)
else if(n.w.length===0)i.push(A.dky)
i=D.w(i,F.n,m,F.d,F.e,0,F.j)}t=x.p
return D.bC(m,F.M,new D.aK(F.Q,m,F.X,F.u,D.a([D.bv(!0,m,D.a([u,new D.B(E.Nj,i,m)],t),v,m,E.MV,m,m,F.C,!1),At.HW(l,F.bk,320,new C.dhg(n),m,k,v)],t),m),m,m,m)}}
C.US.prototype={
A(d){var w,v=null,u=D.ae(d,F.by,x.w).w,t=D.a1(D.d(this.c,v,1,F.x,v,v,F.wx,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=D.a([D.F(D.a([new D.dV(new C.dkz(d),"Voltar",v),t,D.d(""+r+" "+q,v,v,v,v,v,P.fa,v,v,v)],p),F.i,v,F.d,F.e,0,v),F.z],p)
t=s.length
if(t===0)q.push(A.dkU)
else for(w=0;w<s.length;s.length===t||(0,D.J)(s),++w)F.c.v(q,D.a([new C.alC(s[w],v),F.Z],p))
return D.bC(v,F.M,D.bv(!0,v,q,v,v,new D.P(16,u.r.b+8,16,28),v,v,F.C,!1),v,v,v)},
gaq(){return this.c}}
C.alC.prototype={
A(d){var w,v=null,u=D.q(16),t=this.c,s=D.q(16),r=t.f,q=D.am(t.r,r,v,v,v,26),p=D.d(t.b,v,v,v,v,v,Ay.UW,v,v,v),o=D.d(t.d,v,v,v,v,v,Ai.Jf,v,v,v),n=x.p
r=D.a([D.d(t.c,v,v,v,v,v,D.ad(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.N,new B.a0n(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,D.a([F.N,D.d(""+w+" artigos",v,v,v,v,v,W.mY,v,v,v)],n))
r.push(F.N)
w=t.y
if(w!=null)r.push(D.d(w>0?D.n(w)+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,W.mY,v,v,v))
return D.b3(!1,F.H,!0,u,D.aG(!1,s,!0,new D.B(F.b9,D.F(D.a([new D.aa(48,48,q,v),F.V,D.a1(D.w(D.a([p,F.aN,o,F.aa,D.F(r,F.i,v,F.d,F.e,0,v)],n),F.n,v,F.d,F.e,0,F.j),1),X.jE],n),F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,new D.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new C.ct2(this,d),v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.U)}}
C.aTt.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.R(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?C.ke(J.v(s,"nome")):"",q=C.ke(t.h(u,"numero"))
u=C.ke(t.h(u,w)).length!==0?C.ke(t.h(u,w)):C.ke(t.h(u,"texto"))
return N.p3(56,v,v,!1,F.bk,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
C.TG.prototype={
J(){return new C.akp(new D.cq(F.b_,$.aB()),D.jF(!0,null,!0,!0,null,null,!1),D.a([],x.o),D.ar(x.N))}}
C.akp.prototype={
ga4h(){var w=this.as
return w==null?this.as=D.K(x.N,x.F):w},
a2(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=D.n(w)
v.r=w
v.d.sd8(0,w)}v.a.d.ai(0,v.gaH3())
$.cR().ai(0,v.gay_())
v.ay=!0
v.Hw()
v.IJ()},
Hw(){var w=0,v=D.m(x.H),u,t=this,s,r
var $async$Hw=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IQ("lei-seca"),$async$Hw)
case 3:r=e
if(t.c!=null)t.l(new C.cj2(t,r))
w=4
return D.b(C.b7w(r),$async$Hw)
case 4:w=5
return D.b(C.dWt(t.a.c.a),$async$Hw)
case 5:s=e
if(t.c==null){w=1
break}t.l(new C.cj3(t,s))
case 1:return D.k(u,v)}})
return D.l($async$Hw,v)},
Rj(d){return this.bg2(d)},
bg2(d){var w=0,v=D.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Rj=D.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.z
o=D.cs(p,x.N)
n=d.a
m="Art. "+n
if(!o.H(0,s.a.c.a+"-"+m))o.E(0,s.a.c.a+"-"+m)
s.l(new C.ciY(s,o))
u=3
w=6
return D.b(B.Bc("lei-seca",s.a.c.a+"-"+m,p),$async$Rj)
case 6:r=f
if(s.c!=null)s.l(new C.ciZ(s,r))
o=s.a.c.a
w=7
return D.b(C.dZd(o,n,J.lk(r,o+"-"+m)),$async$Rj)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
if(s.c!=null)s.l(new C.cj_(s,p))
w=5
break
case 2:w=1
break
case 5:return D.k(null,v)
case 1:return D.j(t.at(-1),v)}})
return D.l($async$Rj,v)},
m(){var w,v=this
v.aLF(!0)
w=v.ay
if(w===!0)$.cR().T(0,v.gay_())
v.a.d.T(0,v.gaH3())
w=v.d
w.a4$=$.aB()
w.Y$=0
v.e.m()
v.a_()},
bEu(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbE(t).at
t.toString
w=u.a.d
w=w.gbE(w).Q
w.toString
if(t>w-600){v=u.gaH5().length
if(u.w<v)u.l(new C.cj1(u,v))}},
IJ(){return this.blJ()},
blJ(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p
var $async$IJ=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:q={}
t.l(new C.cj4(t))
s=t.a.c
w=3
return D.b(C.b6f(s.b,s.a),$async$IJ)
case 3:r=e
q.a=r
w=J.bE(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return D.b(A3.Df(s.b,s.a,""),$async$IJ)
case 6:p.a=e
case 5:if(t.c==null){w=1
break}t.l(new C.cj5(q,t))
case 1:return D.k(u,v)}})
return D.l($async$IJ,v)},
boK(d){var w=this.ga4h().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaH5(){var w,v,u,t=this,s=C.b5E(t.r),r=t.a.e
if(r!=null&&s===D.n(r)){w=t.f
v=D.a3(w).i("W<1>")
w=D.I(new D.W(w,new C.cja(r),v),v.i("L.E"))
return w}w=D.I(t.f,x.G)
t.a.toString
if(s.length===0)u=w
else{v=D.a3(w).i("W<1>")
u=D.I(new D.W(w,new C.cjb(s),v),v.i("L.E"))}w=t.Q
switch(w==null?"todos":w){case"concluidos":w=D.a3(u).i("W<1>")
w=D.I(new D.W(u,t.gaBn(),w),w.i("L.E"))
break
case"favoritos":w=D.a3(u).i("W<1>")
w=D.I(new D.W(u,new C.cjc(t),w),w.i("L.E"))
break
default:w=u
break}return w},
bgP(){var w,v,u,t,s,r,q,p=this,o=$.cR(),n=o.gfg(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.R(n.a,l))return
w=n.a
v=F.b.aw(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)C.b7m(m,v)}t=F.m.ag(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ag(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga4h().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new C.cj0(p,v,r,t,s,q))
p.bR3()},
aLF(d){var w,v,u,t,s,r=$.cR(),q=r.gfg(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
if(q==null||!F.b.R(q.a,o))return
w=F.m.ag(r.as.a,1000)/1000
v=r.at
v=v==null?null:F.m.ag(v.a,1000)
u=(v==null?0:v)/1000
if(u<=0)return
t=this.ax
s=!r.r||u-w<=5
if(!d&&!s&&t!=null&&Math.abs(w-t)<5)return
this.ax=w
C.e2_(F.b.aw(q.a,o.length),u,w,p)},
bR3(){return this.aLF(!1)},
Tw(d){return this.bVy(d)},
bVy(d){var w=0,v=D.m(x.H),u=this,t,s
var $async$Tw=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return D.b(C.b7D(t,d,s),$async$Tw)
case 2:return D.k(null,v)}})
return D.l($async$Tw,v)},
bEr(d){var w=null,v=this.c
v.toString
D.dL(A1.nt,w,new C.ciX(this,d),w,v,!0,!0,!0,T.dK,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=l.f,h=i.length,g=new D.W(i,l.gaBn(),D.a3(i).i("W<1>")).gD(0)
i=l.f
w=new D.W(i,new C.cjf(j),D.a3(i).i("W<1>")).gD(0)
i=h===0
v=i?0:g/h
u=l.a.d
t=D.aR(D.u(k,k,F.h,k,k,new D.r(V.dR,k,k,D.q(999),k,k,F.l),k,5,k,k,k,k,k,44),k,k,k)
s=""+h
r=""+g
q=x.p
p=j.a
o=x.O
n=D.F(D.a([D.a1(D.w(D.a([D.d(j.b,k,k,k,k,k,Ax.Jb,k,k,k),F.cu,D.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",k,k,k,k,k,P.fa,k,k,k)],q),F.n,k,F.d,F.e,0,F.j),1),D.bd(k,F.lb,k,k,Ao.et,k,new D.z("fechar-folha-artigos-"+p,o),new C.cjg(d),k,k,k,"Fechar",k)],q),F.i,k,F.d,F.e,0,k)
s=i?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=j.f
i=i?k:F.k.a6(v*100)
s=Ae.ZZ(new D.z("progresso-folha-lei-seca-"+p,o),r,v,k,i,s)
i=N.um(new D.z("lei-seca-audio-busca-"+p,o),k,l.d,r,"Buscar artigo em "+j.c,l.e,new C.cjh(l),k)
m=l.Q
if(m==null)m="todos"
return D.cp(!0,R.oe(k,u,k,k,D.a([new R.dh(new D.B(A.b6E,D.w(D.a([t,F.a7,n,F.z,s,F.a7,i,F.z,new D.hR(new A7.Eo(m,r,new C.cji(l),S.aeL,"folha-lei-seca",k),new D.z("alternancia-folha-lei-seca-"+p,o)),F.a7],q),F.n,k,F.d,F.e,0,F.j),k),k),l.bEw()],q)),F.W,!1)},
bEw(){var w,v,u,t=this,s=null
if(t.x)return new D.iL(E.uE,new R.dh(new N.td(8,new D.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return Y.a_T(D.aR(D.w(D.a([F.EM,F.z,A.eki,F.a7,D.cM(F.cN,s,t.gbEv(),s)],x.p),F.i,s,F.d,F.F,0,F.j),s,s,s),!1)
w=t.gaH5()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return Y.a_T(D.aR(new D.B(F.c5,D.d(v,s,s,s,s,s,F.bQ,F.I,s,s),s),s,s,s),!1)}u=D.bX(w,0,D.cv(t.w,"count",x.S),D.a3(w).c).bA(0)
return new D.iL(E.uE,A5.KN(new C.cj8(t,u),u.length,s,new C.cj9()),s)}}
C.UE.prototype={
J(){return new C.b0p(new D.cq(F.b_,$.aB()))},
gaq(){return this.d}}
C.b0p.prototype={
m(){var w=this.d
w.a4$=$.aB()
w.Y$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.erD(F.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=D.a3(k).i("W<1>")
w=D.I(new D.W(k,new C.cW8(l),v),v.i("L.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=D.a([new D.dV(new C.cW9(d),"Voltar",new D.z("voltar-tela-atalho-"+v,u)),F.V,D.am(k.f,k.r,m,m,m,28),F.ag,D.a1(D.d(k.d,m,1,F.x,m,m,F.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(D.d(""+w.length+" de "+s,m,m,m,m,m,E.UO,m,m,m))
k=D.F(k,F.i,m,F.d,F.e,0,m)
s=n.a
r=D.d(s.e,m,m,m,m,m,Aj.AL,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:D.bd(m,m,m,m,Au.ES,m,new D.z("limpar-busca-tela-atalho-"+q,u),new C.cVS(n),m,m,m,"Limpar busca",m)
q=D.d3(m,F.t,!1,m,!0,F.u,m,D.d5(),n.d,m,m,m,m,m,2,D.em(m,new D.cc(4,D.q(16),F.A),m,m,m,m,m,m,!0,new D.cc(4,D.q(16),F.A),m,m,m,m,m,F.y,!0,m,m,m,m,new D.cc(4,D.q(16),new D.at(s.r,1,F.B,-1)),m,m,m,m,m,m,m,m,F.bQ,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,Ar.Pl,m,m,m,m,m,m,o,m,m,m,m,m,m),F.E,!0,m,m,!0,m,!1,m,F.aT,m,m,m,new D.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new C.cVT(n),m,m,m,!1,m,m,!1,m,!0,m,F.an,m,m,m,m,m,m,m,m,m,m,m,F.bu,!0,F.ah,m,F.b1,m,F.kj,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.p(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new D.B(O.yr,D.d(s,m,m,m,m,m,A9.Je,F.I,m,m),m)}else s=D.jR(!0,m,m,new C.cVU(n,w),s,m,m,m,O.yq,m,m,F.C)
return D.bC(m,F.M,D.cp(!0,D.aR(new D.b6(F.i7,D.w(D.a([new D.B(O.uF,k,m),new D.B(O.uH,r,m),new D.B(O.uG,q,m),D.a1(s,1)],t),F.n,m,F.d,F.e,0,F.j),m),m,m,m),F.W,!0),m,m,new D.z("tela-atalho-aprenda-audio-"+v,u))}}
C.wn.prototype={
gaq3(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.k.K(this.f/w,0,1)
return w}}
C.XM.prototype={
gc6E(){var w,v,u,t,s=D.ar(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gabY(){var w,v,u,t,s=D.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gchr(){return F.c.bZ(this.a,0,new C.blg())},
gaWz(){var w=this.gabY()
return new D.ab(w,new C.blf(),D.a3(w).i("ab<1,c>")).di(0).a}}
C.I6.prototype={}
C.Kq.prototype={
gc1n(){var w=this.c+this.d,v=this.b
if(v>0&&w>v)return v
return w}}
var z=a.updateTypes(["C(jQ)","C(pH)","p(jQ,jQ)","US(A)","p(p,jQ)","~()","pH(+(pH,C))","p(pH,pH)","~(c)","jQ()","TG(A,l7)","a9<~>()","nz(A,p)","UE(A)","C(eI)","p(p,wn)","c(wn)","a9<U<c,Kq>>()"])
C.dUq.prototype={
$1(d){var w=D.V("^\\d+",!0,!1,!1,!1).bs(d)
w=w==null?null:w.b[0]
w=D.b8(w==null?"":w,null)
return w==null?0:w},
$S:93}
C.dUr.prototype={
$1(d){return F.b.cD(d,D.V("^\\d+",!0,!1,!1,!1),"")},
$S:6}
C.dUo.prototype={
$1(d){return d.a},
$S:z+6}
C.dUp.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qM(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qM(w.$1(v),w.$1(u))
w=u}return w},
$S:z+7}
C.dhh.prototype={
$1(d){var w=this.a
if(w.c!=null)w.Zx()},
$S:5}
C.dh1.prototype={
$0(){var w=this.a,v=this.b,u=D.M(v).i("bs<2>")
v=D.I(new D.bs(v,u),u.i("L.E"))
w.w=v
w.x=!1},
$S:0}
C.dh3.prototype={
$1(d){var w=d.a,v=A.GR.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
C.dh2.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dgY.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.dgZ.prototype={
$0(){var w=this.a
w.z=L.bd
w.Q=!1},
$S:0}
C.dh_.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.dh0.prototype={
$0(){var w=0,v=D.m(x.H),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return D.b(C.dVb(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new C.dgX(q,r))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:3}
C.dgX.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
C.dgU.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dgV.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
C.dgW.prototype={
$1(d){return new C.US(this.a,this.b,null)},
$S:z+3}
C.dgL.prototype={
$1(d){return d.y!=null},
$S:z+0}
C.dgM.prototype={
$2(d,e){var w=e.y
return d+(w==null?0:w)},
$S:z+4}
C.dgN.prototype={
$2(d,e){var w=e.z
return d+(w==null?0:w)},
$S:z+4}
C.dgO.prototype={
$0(){return this.a.mv("recentes")},
$S:0}
C.dgP.prototype={
$0(){return this.a.mv("favoritos")},
$S:0}
C.dgQ.prototype={
$0(){var w=this.a,v=F.c.eV(w.gaJU(),new C.dgJ(),new C.dgK())
w=w.c
w.toString
return C.a4V(w,null,null,null,v)},
$S:0}
C.dgJ.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
C.dgK.prototype={
$0(){return A.a5O},
$S:z+9}
C.dgR.prototype={
$0(){var w=this.a,v=w.po(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
C.a4V(w,null,null,null,v)}},
$S:0}
C.dgS.prototype={
$0(){var w=this.a,v=w.po(this.b.a)
if(v!=null){w=w.c
w.toString
C.a4V(w,null,null,null,v)}},
$S:0}
C.dgT.prototype={
$0(){var w=this.a,v=w.po(this.b.a[3])
if(v!=null){w=w.c
w.toString
C.a4V(w,null,null,null,v)}},
$S:0}
C.dh7.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
C.dh9.prototype={
$0(){return this.a.mv("alta")},
$S:0}
C.dha.prototype={
$0(){return this.a.mv("favoritos")},
$S:0}
C.dhb.prototype={
$0(){return this.a.mv("recentes")},
$S:0}
C.dh8.prototype={
$0(){return this.a.mv("desempenho")},
$S:0}
C.dhc.prototype={
$0(){return this.a.a5O(this.b)},
$S:0}
C.dhd.prototype={
$1(d){var w=this.a,v=w.gaJU(),u=new D.W(v,new C.dh6(d),D.a3(v).i("W<1>"))
if(!u.gae(0)){v=u.gN(0)
w=w.c
w.toString
C.a4V(w,null,null,null,v)}},
$S:626}
C.dh6.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
C.dhf.prototype={
$0(){return D.af(this.b,!1).al(D.bm(new C.dh5(this.a),null,x.z))},
$S:0}
C.dh5.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.my
w=D.I(w,x.k)
F.c.bg(w,new C.dh4())
return new C.US("Todas as leis",w,null)},
$S:z+3}
C.dh4.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
C.dhe.prototype={
$1(d){return this.a.bEq(d.a)},
$S:219}
C.dhg.prototype={
$0(){var w=this.a
return As.Ae(w.f,w.e)},
$S:0}
C.dkz.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.ct2.prototype={
$0(){return C.a4V(this.b,null,null,null,this.a.c)},
$S:0}
C.dRC.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=D.a5(v,d,e)},
$S:34}
C.e3G.prototype={
$0(){var w=0,v=D.m(x.P),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return D.b(C.b6k(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=D.eZ(C.ebe(D.a([q],x.t)))
if(s==null){w=1
break}t.c.c_O(C.eqM(r,s))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:29}
C.dTo.prototype={
$1(d){var w=this,v=w.a
return D.Xy(new C.dTn(v,w.b,w.c,w.d),!1,0.92,new D.z("folha-artigos-lei-seca-"+v.a,x.O),0.96,0.55)},
$S:190}
C.dTn.prototype={
$2(d,e){var w=this
return new C.TG(w.a,e,w.b,w.c,w.d,null)},
$S:z+10}
C.cj2.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cj3.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.ag(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=D.K(u,t)
q=s.b
r.n(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
C.ciY.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.ciZ.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cj_.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cj1.prototype={
$0(){var w=this.a
return w.w=F.m.K(w.w+50,0,this.b)},
$S:0}
C.cj4.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.cj5.prototype={
$0(){var w=this.b,v=C.ebe(this.a.a)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
C.cja.prototype={
$1(d){var w=D.V("^\\d+",!0,!1,!1,!1).bs(F.b.p(d.a))
w=w==null?null:w.b[0]
return D.b8(w==null?"":w,null)===this.a},
$S:z+1}
C.cjb.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(C.b5E("Art. "+w),v)||F.b.k(C.b5E(w),v)||F.b.k(C.b5E(d.b),v)||F.b.k(C.b5E(d.c),v)},
$S:z+1}
C.cjc.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
C.cj0.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga4h(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.n(0,q,new C.wn(s.a,q,u===!0,w,new D.aL(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
C.ciX.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=D.a([D.aR(D.u(w,w,F.h,w,w,new D.r(V.dR,w,w,D.q(999),w,w,F.l),w,5,w,w,w,w,w,44),w,w,w),F.J,D.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,Am.cK,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,D.a([F.aa,D.d(q,w,w,w,w,w,D.ad(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.z)
r.push(new D.bR(1,F.ap,D.dn(D.d(v.c,w,w,w,w,w,E.UX,w,w,w),w,F.E,w,w,w,w,!1,F.C),w))
r.push(F.bz)
if(C.b67(t.a.c,v)){q=t.a.c
F.c.v(r,D.a([Ak.dd(A.btc,new D.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.esQ,new C.ciW(t,d,v),D.c_(q.f,w,w,w,w,F.f,w,S.wj,w,w,new D.bi(D.q(14),F.A),w,w,w)),F.z],s))}if(!C.b67(t.a.c,v)){v=t.a.c.f.j(0.14)
u=D.q(14)
r.push(D.u(w,D.F(D.a([D.am(F.d2,t.a.c.f,w,w,w,20),F.ag,A.baX],s),F.i,w,F.d,F.e,0,w),F.h,w,w,new D.r(v,w,w,u,w,w,F.l),w,w,w,w,F.hy,w,w,w))}return D.cp(!0,new D.B(E.Nr,D.w(r,F.n,w,F.d,F.F,0,F.j),w),F.W,!0)},
$S:53}
C.ciW.prototype={
$0(){var w=0,v=D.m(x.H),u=this
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:D.af(u.b,!1).cd()
w=2
return D.b(u.a.Tw(u.c),$async$$0)
case 2:return D.k(null,v)}})
return D.l($async$$0,v)},
$S:3}
C.cjf.prototype={
$1(d){return C.b67(this.a,d)},
$S:z+1}
C.cjg.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.cjh.prototype={
$1(d){var w=this.a
return w.l(new C.cje(w,d))},
$S:2}
C.cje.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
C.cji.prototype={
$1(d){var w=this.a
return w.l(new C.cjd(w,d))},
$S:2}
C.cjd.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
C.cj9.prototype={
$2(d,e){return F.Z},
$S:11}
C.cj8.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.ga4h().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=C.b67(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.k.a6(m.gaq3()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=D.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b7q(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a5(t," \xb7 ")
s=o.a.c
r=w&&m.gaq3()>0?m.gaq3():q
return N.p3(56,q,new D.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new C.cj6(o,p),new C.cj7(o,v,p),r,q,t,k,q)},
$S:z+12}
C.cj7.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Tw(v):w.bEr(v)},
$S:0}
C.cj6.prototype={
$0(){return this.a.Rj(this.b)},
$S:0}
C.dNy.prototype={
$1(d){var w=this
return new C.UE(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
C.cW8.prototype={
$1(d){return F.b.k(C.erD(d.a+" "+d.b),this.a)},
$S:z+14}
C.cW9.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.cVT.prototype={
$1(d){var w=this.a
return w.l(new C.cVK(w,d))},
$S:2}
C.cVK.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cVS.prototype={
$0(){var w=this.a
w.d.cl(0,F.bO)
w.l(new C.cVL(w))},
$S:0}
C.cVL.prototype={
$0(){return this.a.e=""},
$S:0}
C.cVU.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=D.q(16),s=D.q(16),r=u.e==null,q=r?v:new C.cVJ(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=D.a([D.am(u.c,p,v,v,v,26),F.V,D.a1(D.w(D.a([D.d(u.a,v,v,v,v,v,Az.tq,v,v,v),F.aN,D.d(u.b,v,v,v,v,v,Ap.UE,v,v,v)],w),F.n,v,F.d,F.e,0,F.j),1)],w)
if(!r)w.push(X.jE)
return new D.B(F.bl,D.b3(!1,F.H,!0,t,D.aG(!1,s,!0,new D.B(F.b9,D.F(w,F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.U),v)},
$S:90}
C.cVJ.prototype={
$0(){D.af(this.a,!1).cd()
this.b.e.$0()},
$S:0}
C.blg.prototype={
$2(d,e){return d+e.d},
$S:z+15}
C.blf.prototype={
$1(d){return d.a},
$S:z+16}
C.dWd.prototype={
$2(d,e){return this.a.a1("lei_seca_audio_progresso").aB(0,y.z).ab("user_id",this.b).uI(0,"ultimo_play_em",!1,!1).bi(0,"slug",!0).bi(0,"artigo",!0).cO(d,e)},
$S:28}
C.dWu.prototype={
$2(d,e){return this.a.a1("lei_seca_audio_progresso").aB(0,y.z).ab("user_id",this.b).ab("slug",this.c).bi(0,"artigo",!0).cO(d,e)},
$S:28}
C.dVc.prototype={
$2(d,e){return this.a.a1("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos").ab("lei_id",this.b).bi(0,"ordem",!0).bi(0,"numero",!0).cO(d,e).aH(0,F.ds)},
$S:110}
C.dWC.prototype={
$0(){var w=0,v=D.m(x.W),u,t,s
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:s=C
w=3
return D.b(Q.auC("audioaulas_resumo_leis"),$async$$0)
case 3:t=s.f8r(e)
$.e9G=null
if(t.a!==0)$.epS=t
u=t
w=1
break
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:z+17};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(C.apO.prototype,"gbEs","bEt",8)
var u
v(u=C.akp.prototype,"gaH3","bEu",5)
v(u,"gbEv","IJ",11)
w(u,"gaBn","boK",1)
v(u,"gay_","bgP",5)})();(function inheritance(){var w=a.inheritMany
w(D.T,[C.jQ,C.pH,C.wn,C.XM,C.I6,C.Kq])
w(D.bA,[C.dUq,C.dUr,C.dUo,C.dhh,C.dh3,C.dh2,C.dgU,C.dgW,C.dgL,C.dgJ,C.dh7,C.dhd,C.dh6,C.dh5,C.dhe,C.dTo,C.cja,C.cjb,C.cjc,C.ciX,C.cjf,C.cjh,C.cji,C.dNy,C.cW8,C.cVT,C.blf])
w(D.cn,[C.dUp,C.dgV,C.dgM,C.dgN,C.dh4,C.dRC,C.dTn,C.cj9,C.cj8,C.cVU,C.blg,C.dWd,C.dWu,C.dVc])
w(D.Q,[C.Lw,C.TG,C.UE])
w(D.Z,[C.apO,C.akp,C.b0p])
w(D.c7,[C.dh1,C.dgY,C.dgZ,C.dh_,C.dh0,C.dgX,C.dgO,C.dgP,C.dgQ,C.dgK,C.dgR,C.dgS,C.dgT,C.dh9,C.dha,C.dhb,C.dh8,C.dhc,C.dhf,C.dhg,C.dkz,C.ct2,C.e3G,C.cj2,C.cj3,C.ciY,C.ciZ,C.cj_,C.cj1,C.cj4,C.cj5,C.cj0,C.ciW,C.cjg,C.cje,C.cjd,C.cj7,C.cj6,C.cW9,C.cVK,C.cVS,C.cVL,C.cVJ,C.dWC])
w(D.S,[C.US,C.alC,C.aTt])})()
D.bl(b.typeUniverse,JSON.parse('{"US":{"S":[],"h":[]},"TG":{"Q":[],"h":[]},"UE":{"Q":[],"h":[]},"Lw":{"Q":[],"h":[]},"apO":{"Z":["Lw"]},"alC":{"S":[],"h":[]},"aTt":{"S":[],"h":[]},"akp":{"Z":["TG"]},"b0p":{"Z":["UE"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=D.G
return{G:w("pH"),M:w("c0<c>"),b:w("XM"),V:w("dy<p,pr>"),F:w("wn"),o:w("o<pH>"),v:w("o<jm>"),I:w("o<Y>"),X:w("o<a9<T>>"),U:w("o<jP>"),Y:w("o<eI>"),u:w("o<wn>"),m:w("o<jQ>"),E:w("o<N<c>>"),t:w("o<U<c,@>>"),J:w("o<+artigo,ouvintes,plays,slug(c,p,p,c)>"),s:w("o<c>"),R:w("o<il>"),p:w("o<h>"),k:w("jQ"),x:w("N<wn>"),D:w("N<U<c,@>>"),j:w("N<@>"),W:w("U<c,Kq>"),f:w("U<@,@>"),w:w("dc"),P:w("bH"),K:w("T"),q:w("+(pH,C)"),g:w("Kq"),N:w("c"),Z:w("pr"),O:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),L:w("N<@>?"),h:w("U<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b6E=new D.P(16,10,16,0)
A.fk3=new D.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b9S=new N.td(4,A.fk3)
A.FR=w([],x.u)
A.Qx=w([],x.J)
A.ba_=new C.XM(A.FR,A.Qx,!0)
A.ba0=new C.XM(A.FR,A.Qx,!1)
A.ehr=new D.H("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Al.ayj,null,null,null,null,null,null,null,null)
A.baX=new D.aN(1,F.P,A.ehr,null)
A.btc=new D.a7(Av.mu,null,null,null,null,null)
A.a5O=new C.jQ("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cx,F.cn,"C\xf3digos",0,null,null)
A.bUV=new C.jQ("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.bZ,F.eg,"C\xf3digos",0,null,null)
A.bV_=new C.jQ("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,F.cq,F.bW,"C\xf3digos",0,null,null)
A.bUY=new C.jQ("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.fe,F.cb,"C\xf3digos",0,null,null)
A.bUT=new C.jQ("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.ar,A2.rs,"C\xf3digos",0,null,null)
A.bUU=new C.jQ("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,An.bF,F.il,"C\xf3digos",0,null,null)
A.bUW=new C.jQ("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.m5,A6.P1,"C\xf3digos",0,null,null)
A.bUX=new C.jQ("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Aw.ib,Ad.pn,"C\xf3digos",0,null,null)
A.bUZ=new C.jQ("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.co,"OAB",0,null,null)
A.bV0=new C.jQ("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,Af.qz,F.Es,"Estatutos",0,null,null)
A.my=w([A.bUV,A.a5O,A.bV_,A.bUY,A.bUT,A.bUU,A.bUW,A.bUX,A.bUZ,A.bV0],x.m)
A.cc0=w(["com_narracao","total_narracoes","narracoes","com_narracoes"],x.s)
A.chb=w([F.a5C,F.a5z,F.a5D,F.a5x,F.a5B,F.a5E,F.a5F,F.a5A,F.a5y,Ag.a5G],x.U)
A.cjb=w(["com_audioaula","total_audioaulas","audioaulas","com_audio_aula"],x.s)
A.cs6=w(["total_numerados","total_artigos","total","numerados"],x.s)
A.cAC=w([],x.m)
A.cCZ=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.cQh=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.dgU={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.GR=new D.a4(A.dgU,["cf88","eoab","eca"],D.G("a4<c,c>"))
A.dhE={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a2T=new B.Y(0,0,0.64,"Abertura.",G.c1,null)
A.be2=new B.Y(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.b6,null)
A.bl8=new B.Y(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c1,null)
A.bme=new B.Y(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.w,null)
A.bgu=new B.Y(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.w,null)
A.bmz=new B.Y(1,15.56,17.2,"Uma cena da vida real.",G.b6,null)
A.bf2=new B.Y(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.w,null)
A.bmg=new B.Y(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.w,null)
A.bil=new B.Y(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.w,null)
A.bnG=new B.Y(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.w,null)
A.bey=new B.Y(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.w,null)
A.boX=new B.Y(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.w,null)
A.bhb=new B.Y(2,40.56,41.75,"Texto oficial.",G.b6,null)
A.bdY=new B.Y(2,41.75,45.83,y.W,I.jz,null)
A.bnj=new B.Y(2,45.83,49.48,y.L,I.jz,null)
A.biN=new B.Y(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bmC=new B.Y(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.w,null)
A.bgE=new B.Y(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.w,null)
A.bdN=new B.Y(2,59.17,60.95,"Guarde tr\xeas palavras.",E.w,null)
A.bnE=new B.Y(2,60.95,62.06,"Lei anterior.",G.eJ,null)
A.bga=new B.Y(2,62.06,63.33,"Crime definido.",G.eJ,null)
A.bij=new B.Y(2,63.33,64.52,"Pena prevista.",G.eJ,null)
A.bp6=new B.Y(3,64.52,67.29,"A ideia central, em linguagem simples.",G.b6,null)
A.beZ=new B.Y(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.w,null)
A.bp4=new B.Y(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.w,null)
A.bdO=new B.Y(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.w,null)
A.bgd=new B.Y(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.w,null)
A.boK=new B.Y(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.w,null)
A.blu=new B.Y(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.w,null)
A.blc=new B.Y(4,92.4,94.4,"Uma analogia do dia a dia.",G.b6,null)
A.boe=new B.Y(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.w,null)
A.boZ=new B.Y(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.w,null)
A.bk1=new B.Y(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.w,null)
A.bkP=new B.Y(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.w,null)
A.blI=new B.Y(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.w,null)
A.bfP=new B.Y(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.w,null)
A.bhY=new B.Y(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.w,null)
A.bob=new B.Y(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.w,null)
A.bnS=new B.Y(5,124.28,126.45,"Desmontando as duas metades.",G.b6,null)
A.bhq=new B.Y(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.w,null)
A.ben=new B.Y(5,129.93,132.41,"A primeira metade fala do crime.",E.w,null)
A.blG=new B.Y(5,132.41,135.74,y.L,E.w,null)
A.boA=new B.Y(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.w,null)
A.boH=new B.Y(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.w,null)
A.boa=new B.Y(5,144.8,147.12,"A segunda metade fala da pena.",E.w,null)
A.bmZ=new B.Y(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bop=new B.Y(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.w,null)
A.bgx=new B.Y(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.w,null)
A.be6=new B.Y(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.w,null)
A.bkd=new B.Y(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.w,null)
A.bgN=new B.Y(6,164.08,165.82,"Os termos, um por um.",G.b6,null)
A.bmL=new B.Y(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bjY=new B.Y(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.w,null)
A.bmT=new B.Y(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.w,null)
A.bk7=new B.Y(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.w,null)
A.blZ=new B.Y(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.w,null)
A.bmr=new B.Y(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.w,null)
A.bnr=new B.Y(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.w,null)
A.bki=new B.Y(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bfc=new B.Y(7,197.97,201.68,y.p,E.w,null)
A.be0=new B.Y(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.w,null)
A.biH=new B.Y(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.w,null)
A.be8=new B.Y(7,209.61,213.1,y.e,E.w,null)
A.bhU=new B.Y(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.w,null)
A.bku=new B.Y(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.w,null)
A.beI=new B.Y(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.w,null)
A.bfo=new B.Y(7,224.6,228.68,y.n,E.w,null)
A.biZ=new B.Y(8,228.68,230.45,"Comparando lado a lado.",G.b6,null)
A.bfh=new B.Y(8,230.45,233.77,y.O,E.w,null)
A.bhA=new B.Y(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.w,null)
A.be4=new B.Y(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.w,null)
A.bne=new B.Y(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.w,null)
A.bo5=new B.Y(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.w,null)
A.beh=new B.Y(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.w,null)
A.bfb=new B.Y(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.w,null)
A.blP=new B.Y(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.w,null)
A.bhy=new B.Y(9,261.4,262.72,"Exemplo resolvido.",G.b6,null)
A.blU=new B.Y(9,262.72,265.71,y.I,E.w,null)
A.biF=new B.Y(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.w,null)
A.blo=new B.Y(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.w,null)
A.be1=new B.Y(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.w,null)
A.bjF=new B.Y(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.w,null)
A.be_=new B.Y(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.w,null)
A.bn0=new B.Y(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bnR=new B.Y(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.w,null)
A.bkl=new B.Y(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.w,null)
A.bk6=new B.Y(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.w,null)
A.bgc=new B.Y(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.w,null)
A.bnH=new B.Y(10,303.08,304.64,"Pegadinhas de prova.",G.b6,null)
A.bnn=new B.Y(10,304.64,308.23,y.N,E.w,null)
A.bo0=new B.Y(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.w,null)
A.bgO=new B.Y(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.w,null)
A.bmE=new B.Y(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.w,null)
A.bhF=new B.Y(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.w,null)
A.bgW=new B.Y(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.w,null)
A.blz=new B.Y(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.w,null)
A.bhr=new B.Y(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.w,null)
A.bmV=new B.Y(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.w,null)
A.bp_=new B.Y(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhG=new B.Y(11,346.38,350.05,y.g,E.w,null)
A.bhj=new B.Y(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.w,null)
A.bdM=new B.Y(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.w,null)
A.bjB=new B.Y(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.w,null)
A.bfD=new B.Y(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.w,null)
A.bn1=new B.Y(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.w,null)
A.bmA=new B.Y(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.w,null)
A.bj6=new B.Y(11,374.44,377.8,y.q,E.w,null)
A.boP=new B.Y(12,377.8,379.58,"Onde as pessoas travam.",G.b6,null)
A.bgG=new B.Y(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.w,null)
A.bkk=new B.Y(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.w,null)
A.bdU=new B.Y(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.w,null)
A.bi7=new B.Y(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.w,null)
A.bkz=new B.Y(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.w,null)
A.bkv=new B.Y(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.w,null)
A.beX=new B.Y(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.w,null)
A.blQ=new B.Y(13,409.4,410.56,"Ensine de volta.",G.b6,null)
A.bih=new B.Y(13,410.56,414.6,y.r,E.w,null)
A.bfr=new B.Y(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.w,null)
A.bhR=new B.Y(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.w,null)
A.bdV=new B.Y(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.w,null)
A.bh7=new B.Y(13,426,430.84,y.k,E.w,null)
A.bka=new B.Y(14,430.84,431.84,"Para guardar.",G.b6,null)
A.bnO=new B.Y(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bie=new B.Y(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c1,null)
A.bgY=new B.Y(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c1,null)
A.bfA=new B.Y(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c1,null)
A.bjg=new B.Y(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c1,null)
A.bi0=new B.Y(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c1,null)
A.bfn=new B.Y(14,449.86,453.26,y.i,G.c1,null)
A.cWu=w([A.a2T,A.be2,A.bl8,A.bme,A.bgu,A.bmz,A.bf2,A.bmg,A.bil,A.bnG,A.bey,A.boX,A.bhb,A.bdY,A.bnj,A.biN,A.bmC,A.bgE,A.bdN,A.bnE,A.bga,A.bij,A.bp6,A.beZ,A.bp4,A.bdO,A.bgd,A.boK,A.blu,A.blc,A.boe,A.boZ,A.bk1,A.bkP,A.blI,A.bfP,A.bhY,A.bob,A.bnS,A.bhq,A.ben,A.blG,A.boA,A.boH,A.boa,A.bmZ,A.bop,A.bgx,A.be6,A.bkd,A.bgN,A.bmL,A.bjY,A.bmT,A.bk7,A.blZ,A.bmr,A.bnr,A.bki,A.bfc,A.be0,A.biH,A.be8,A.bhU,A.bku,A.beI,A.bfo,A.biZ,A.bfh,A.bhA,A.be4,A.bne,A.bo5,A.beh,A.bfb,A.blP,A.bhy,A.blU,A.biF,A.blo,A.be1,A.bjF,A.be_,A.bn0,A.bnR,A.bkl,A.bk6,A.bgc,A.bnH,A.bnn,A.bo0,A.bgO,A.bmE,A.bhF,A.bgW,A.blz,A.bhr,A.bmV,A.bp_,A.bhG,A.bhj,A.bdM,A.bjB,A.bfD,A.bn1,A.bmA,A.bj6,A.boP,A.bgG,A.bkk,A.bdU,A.bi7,A.bkz,A.bkv,A.beX,A.blQ,A.bih,A.bfr,A.bhR,A.bdV,A.bh7,A.bka,A.bnO,A.bie,A.bgY,A.bfA,A.bjg,A.bi0,A.bfn],x.I)
A.cmg=w(["","O que precisa existir antes","Se faltar"],x.s)
A.cq7=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c89=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.cp2=w([A.cq7,A.c89],x.E)
A.dXU=new H.pr("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.cmg,A.cp2)
A.d7P=new D.dy([8,A.dXU],x.V)
A.cXZ=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.czl=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dZ4=new H.il("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dYR=new H.il("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dZ2=new H.il("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dYU=new H.il("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dYX=new H.il("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dZb=new H.il("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.cjI=w([A.dZ4,A.dYR,A.dZ2,A.dYU,A.dYX,A.dZb],x.R)
A.ba8=new H.Ei("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cXZ,A.czl,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",M.a6T,A.cjI,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aFJ=new C.I6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cWu,A.d7P,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba8)
A.blq=new B.Y(0,0,0.65,"Abertura.",G.c1,null)
A.bgZ=new B.Y(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.b6,null)
A.bmP=new B.Y(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c1,null)
A.bfV=new B.Y(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.w,null)
A.bp8=new B.Y(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.w,null)
A.bn9=new B.Y(1,13.08,14.68,"Uma cena da vida real.",G.b6,null)
A.bgL=new B.Y(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.w,null)
A.bgC=new B.Y(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.w,null)
A.bmJ=new B.Y(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.w,null)
A.bgI=new B.Y(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.w,null)
A.bkL=new B.Y(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.w,null)
A.bjT=new B.Y(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.w,null)
A.biD=new B.Y(2,35.52,36.71,"Texto oficial.",G.b6,null)
A.bdW=new B.Y(2,36.71,40.8,y.W,I.jz,null)
A.bhD=new B.Y(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.jz,null)
A.blt=new B.Y(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.w,null)
A.bo4=new B.Y(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.w,null)
A.bfF=new B.Y(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.w,null)
A.bn5=new B.Y(2,76.28,78.07,"Guarde tr\xeas palavras.",E.w,null)
A.blK=new B.Y(2,78.07,79.26,"Lei posterior.",G.eJ,null)
A.bfE=new B.Y(2,79.26,80.87,"Favorecer o agente.",G.eJ,null)
A.bhI=new B.Y(2,80.87,82.32,"Fatos anteriores.",G.eJ,null)
A.bjw=new B.Y(3,82.32,85.52,"A ideia central, em linguagem simples.",G.b6,null)
A.bm8=new B.Y(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.w,null)
A.beu=new B.Y(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.w,null)
A.bif=new B.Y(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.w,null)
A.bj9=new B.Y(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.w,null)
A.bi3=new B.Y(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.w,null)
A.blR=new B.Y(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.w,null)
A.bk2=new B.Y(4,107.48,109.37,"Uma analogia do dia a dia.",G.b6,null)
A.bhi=new B.Y(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.w,null)
A.bl2=new B.Y(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.w,null)
A.bom=new B.Y(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.w,null)
A.bgh=new B.Y(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.w,null)
A.blV=new B.Y(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.w,null)
A.bjy=new B.Y(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.w,null)
A.bdQ=new B.Y(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.w,null)
A.boi=new B.Y(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.w,null)
A.bfU=new B.Y(5,136.52,138.47,"Desmontando as duas partes.",G.b6,null)
A.bdP=new B.Y(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.w,null)
A.bkb=new B.Y(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.w,null)
A.bl0=new B.Y(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.w,null)
A.bn6=new B.Y(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.w,null)
A.bff=new B.Y(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.beE=new B.Y(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.w,null)
A.bkX=new B.Y(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.w,null)
A.blb=new B.Y(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.w,null)
A.blB=new B.Y(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.w,null)
A.bgg=new B.Y(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.w,null)
A.bhK=new B.Y(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.w,null)
A.bnd=new B.Y(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.w,null)
A.bgz=new B.Y(6,179.64,181.32,"Os termos, um por um.",G.b6,null)
A.bib=new B.Y(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bik=new B.Y(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.w,null)
A.beA=new B.Y(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.w,null)
A.biG=new B.Y(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.w,null)
A.blM=new B.Y(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.w,null)
A.blS=new B.Y(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.w,null)
A.bel=new B.Y(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.w,null)
A.bdH=new B.Y(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.w,null)
A.blp=new B.Y(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bnm=new B.Y(7,213.02,216.74,y.p,E.w,null)
A.bgt=new B.Y(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.w,null)
A.bfI=new B.Y(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.w,null)
A.bdJ=new B.Y(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bjR=new B.Y(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.w,null)
A.bm1=new B.Y(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.w,null)
A.bp0=new B.Y(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.w,null)
A.biy=new B.Y(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.w,null)
A.bny=new B.Y(8,239.08,240.82,"Comparando lado a lado.",G.b6,null)
A.bp2=new B.Y(8,240.82,244.08,y.O,E.w,null)
A.bnp=new B.Y(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.w,null)
A.bjX=new B.Y(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bfy=new B.Y(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.w,null)
A.bkA=new B.Y(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.w,null)
A.bkZ=new B.Y(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.w,null)
A.bpe=new B.Y(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.w,null)
A.bhx=new B.Y(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.w,null)
A.bj0=new B.Y(9,267.28,268.62,"Exemplo resolvido.",G.b6,null)
A.bea=new B.Y(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.w,null)
A.bgl=new B.Y(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.w,null)
A.bdK=new B.Y(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.w,null)
A.bnf=new B.Y(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.w,null)
A.bhf=new B.Y(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.w,null)
A.bh2=new B.Y(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.bj_=new B.Y(9,300.39,302.03,"Agora mude um detalhe.",E.w,null)
A.bia=new B.Y(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.w,null)
A.bgq=new B.Y(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.w,null)
A.bjQ=new B.Y(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.w,null)
A.bgk=new B.Y(10,319.44,321,"Pegadinhas de prova.",G.b6,null)
A.bmO=new B.Y(10,321,324.58,y.N,E.w,null)
A.bmR=new B.Y(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.w,null)
A.bhn=new B.Y(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.w,null)
A.blv=new B.Y(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.w,null)
A.bhm=new B.Y(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.w,null)
A.bla=new B.Y(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.w,null)
A.bfe=new B.Y(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.w,null)
A.bnv=new B.Y(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.w,null)
A.bg9=new B.Y(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.w,null)
A.bfm=new B.Y(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bgJ=new B.Y(11,357.58,361.43,y.g,E.w,null)
A.bhk=new B.Y(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.w,null)
A.bhT=new B.Y(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bnF=new B.Y(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.w,null)
A.bee=new B.Y(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.w,null)
A.be9=new B.Y(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.w,null)
A.bnk=new B.Y(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.w,null)
A.bou=new B.Y(11,386.2,389.72,y.q,E.w,null)
A.beR=new B.Y(12,389.72,391.48,"Onde as pessoas travam.",G.b6,null)
A.bfs=new B.Y(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.w,null)
A.bed=new B.Y(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.w,null)
A.bfB=new B.Y(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.w,null)
A.bex=new B.Y(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.w,null)
A.bhO=new B.Y(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.w,null)
A.bfj=new B.Y(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.w,null)
A.bkQ=new B.Y(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.w,null)
A.bfg=new B.Y(13,418.48,419.67,"Ensine de volta.",G.b6,null)
A.bn3=new B.Y(13,419.67,423.82,y.r,E.w,null)
A.ber=new B.Y(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.w,null)
A.blN=new B.Y(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.w,null)
A.blO=new B.Y(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.w,null)
A.bjS=new B.Y(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.w,null)
A.bhZ=new B.Y(14,439.84,440.82,"Para guardar.",G.b6,null)
A.bf0=new B.Y(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bm0=new B.Y(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c1,null)
A.biY=new B.Y(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c1,null)
A.bmM=new B.Y(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c1,null)
A.bhM=new B.Y(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c1,null)
A.bmi=new B.Y(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c1,null)
A.bod=new B.Y(14,459.05,462.38,y.i,G.c1,null)
A.cj7=w([A.blq,A.bgZ,A.bmP,A.bfV,A.bp8,A.bn9,A.bgL,A.bgC,A.bmJ,A.bgI,A.bkL,A.bjT,A.biD,A.bdW,A.bhD,A.blt,A.bo4,A.bfF,A.bn5,A.blK,A.bfE,A.bhI,A.bjw,A.bm8,A.beu,A.bif,A.bj9,A.bi3,A.blR,A.bk2,A.bhi,A.bl2,A.bom,A.bgh,A.blV,A.bjy,A.bdQ,A.boi,A.bfU,A.bdP,A.bkb,A.bl0,A.bn6,A.bff,A.beE,A.bkX,A.blb,A.blB,A.bgg,A.bhK,A.bnd,A.bgz,A.bib,A.bik,A.beA,A.biG,A.blM,A.blS,A.bel,A.bdH,A.blp,A.bnm,A.bgt,A.bfI,A.bdJ,A.bjR,A.bm1,A.bp0,A.biy,A.bny,A.bp2,A.bnp,A.bjX,A.bfy,A.bkA,A.bkZ,A.bpe,A.bhx,A.bj0,A.bea,A.bgl,A.bdK,A.bnf,A.bhf,A.bh2,A.bj_,A.bia,A.bgq,A.bjQ,A.bgk,A.bmO,A.bmR,A.bhn,A.blv,A.bhm,A.bla,A.bfe,A.bnv,A.bg9,A.bfm,A.bgJ,A.bhk,A.bhT,A.bnF,A.bee,A.be9,A.bnk,A.bou,A.beR,A.bfs,A.bed,A.bfB,A.bex,A.bhO,A.bfj,A.bkQ,A.bfg,A.bn3,A.ber,A.blN,A.blO,A.bjS,A.bhZ,A.bf0,A.bm0,A.biY,A.bmM,A.bhM,A.bmi,A.bod],x.I)
A.caQ=w(["","O que mudou","O que acontece"],x.s)
A.cmp=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cIW=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.czN=w([A.cmp,A.cIW],x.E)
A.dXS=new H.pr("Artigo 2\xba do CP, quando a lei nova ajuda",A.caQ,A.czN)
A.d7N=new D.dy([8,A.dXS],x.V)
A.cld=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cGU=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dYQ=new H.il("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dYN=new H.il("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dYW=new H.il("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dZc=new H.il("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dYM=new H.il("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dYV=new H.il("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.coA=w([A.dYQ,A.dYN,A.dYW,A.dZc,A.dYM,A.dYV],x.R)
A.ba5=new H.Ei("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.cld,A.cGU,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",M.afY,A.coA,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aFI=new C.I6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cj7,A.d7N,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba5)
A.bnl=new B.Y(0,0,0.72,"Abertura.",G.c1,null)
A.bmo=new B.Y(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.b6,null)
A.bmc=new B.Y(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c1,null)
A.bp3=new B.Y(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.w,null)
A.bfO=new B.Y(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.w,null)
A.bkB=new B.Y(1,18.6,20.24,"Uma cena da vida real.",G.b6,null)
A.blL=new B.Y(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.w,null)
A.beH=new B.Y(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.w,null)
A.bln=new B.Y(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.w,null)
A.bf5=new B.Y(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.w,null)
A.bfd=new B.Y(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.w,null)
A.bok=new B.Y(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.w,null)
A.bjH=new B.Y(2,42.36,43.5,"Texto oficial.",G.b6,null)
A.bhh=new B.Y(2,43.5,47.39,y.W,I.jz,null)
A.bfH=new B.Y(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.jz,null)
A.bk9=new B.Y(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.w,null)
A.boR=new B.Y(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.w,null)
A.biT=new B.Y(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.w,null)
A.bnM=new B.Y(2,68.26,69.81,"Guarde tr\xeas ideias.",E.w,null)
A.bnq=new B.Y(2,69.81,70.94,"Lei que acaba.",G.eJ,null)
A.bjL=new B.Y(2,70.94,72.89,"Fato durante a vig\xeancia.",G.eJ,null)
A.blC=new B.Y(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.eJ,null)
A.bmF=new B.Y(3,74.76,77.6,"A ideia central, em linguagem simples.",G.b6,null)
A.bf3=new B.Y(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.w,null)
A.bor=new B.Y(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.w,null)
A.bj5=new B.Y(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.w,null)
A.bdX=new B.Y(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.w,null)
A.bgv=new B.Y(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.w,null)
A.boj=new B.Y(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.w,null)
A.bi1=new B.Y(4,101,102.89,"Uma analogia do dia a dia.",G.b6,null)
A.biv=new B.Y(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.w,null)
A.bkT=new B.Y(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.w,null)
A.bkp=new B.Y(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.w,null)
A.bev=new B.Y(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.w,null)
A.bng=new B.Y(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.w,null)
A.bm3=new B.Y(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.w,null)
A.beL=new B.Y(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.w,null)
A.bji=new B.Y(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.w,null)
A.bkf=new B.Y(5,132.32,134.52,"Desmontando a lei que acaba.",G.b6,null)
A.bfi=new B.Y(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.w,null)
A.boY=new B.Y(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.w,null)
A.bf_=new B.Y(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.w,null)
A.bhu=new B.Y(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.w,null)
A.biP=new B.Y(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.w,null)
A.big=new B.Y(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.w,null)
A.bkE=new B.Y(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.w,null)
A.bid=new B.Y(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.w,null)
A.bhS=new B.Y(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.w,null)
A.beW=new B.Y(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.w,null)
A.bh1=new B.Y(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.w,null)
A.bjC=new B.Y(6,174.36,176.06,"Os termos, um por um.",G.b6,null)
A.biA=new B.Y(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.blH=new B.Y(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.w,null)
A.boI=new B.Y(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.w,null)
A.bj8=new B.Y(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.w,null)
A.bkt=new B.Y(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.w,null)
A.bk3=new B.Y(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.w,null)
A.bmS=new B.Y(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.w,null)
A.bjE=new B.Y(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bnT=new B.Y(7,208.78,212.57,y.p,E.w,null)
A.bgD=new B.Y(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.w,null)
A.bgP=new B.Y(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.w,null)
A.bkU=new B.Y(7,220.61,224.17,y.e,E.w,null)
A.bfL=new B.Y(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.w,null)
A.biw=new B.Y(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.w,null)
A.bhl=new B.Y(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.w,null)
A.bhV=new B.Y(7,235.99,240.16,y.n,E.w,null)
A.bgn=new B.Y(8,240.16,241.95,"Comparando lado a lado.",G.b6,null)
A.boD=new B.Y(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.w,null)
A.bhv=new B.Y(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.w,null)
A.bm_=new B.Y(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.w,null)
A.beG=new B.Y(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.w,null)
A.bjc=new B.Y(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.w,null)
A.bmB=new B.Y(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.w,null)
A.bpb=new B.Y(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.w,null)
A.bjD=new B.Y(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.w,null)
A.bjZ=new B.Y(9,273.76,275.14,"Exemplo resolvido.",G.b6,null)
A.bfZ=new B.Y(9,275.14,278.28,y.I,E.w,null)
A.bkr=new B.Y(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.w,null)
A.bgV=new B.Y(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.w,null)
A.be3=new B.Y(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.w,null)
A.bet=new B.Y(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.w,null)
A.bnP=new B.Y(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.w,null)
A.bld=new B.Y(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.w,null)
A.be7=new B.Y(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bkK=new B.Y(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.w,null)
A.bpf=new B.Y(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.w,null)
A.bhs=new B.Y(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.w,null)
A.bfJ=new B.Y(10,317.68,319.16,"Pegadinhas de prova.",G.b6,null)
A.bjo=new B.Y(10,319.16,322.56,y.N,E.w,null)
A.biB=new B.Y(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.w,null)
A.biX=new B.Y(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.blw=new B.Y(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.w,null)
A.blE=new B.Y(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.w,null)
A.bis=new B.Y(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.w,null)
A.beM=new B.Y(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.w,null)
A.boF=new B.Y(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.w,null)
A.bpd=new B.Y(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.w,null)
A.bmh=new B.Y(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhd=new B.Y(11,358.79,362.64,y.g,E.w,null)
A.bgo=new B.Y(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.w,null)
A.bjn=new B.Y(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.boh=new B.Y(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.w,null)
A.bkV=new B.Y(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.w,null)
A.blD=new B.Y(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.w,null)
A.bgF=new B.Y(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.w,null)
A.bn8=new B.Y(11,392.56,396.08,y.q,E.w,null)
A.bmN=new B.Y(12,396.08,397.89,"Onde as pessoas travam.",G.b6,null)
A.bi9=new B.Y(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.w,null)
A.bf7=new B.Y(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.w,null)
A.bml=new B.Y(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.w,null)
A.bgi=new B.Y(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.w,null)
A.boG=new B.Y(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.w,null)
A.bnN=new B.Y(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.w,null)
A.bdI=new B.Y(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.w,null)
A.bhN=new B.Y(13,426.28,427.44,"Ensine de volta.",G.b6,null)
A.blh=new B.Y(13,427.44,431.51,y.r,E.w,null)
A.boT=new B.Y(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.w,null)
A.bhQ=new B.Y(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.w,null)
A.bjs=new B.Y(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.w,null)
A.bgw=new B.Y(13,443.78,448.64,y.k,E.w,null)
A.bo7=new B.Y(14,448.64,449.61,"Para guardar.",G.b6,null)
A.ble=new B.Y(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bfN=new B.Y(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c1,null)
A.bmt=new B.Y(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c1,null)
A.bn7=new B.Y(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c1,null)
A.blT=new B.Y(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c1,null)
A.bn2=new B.Y(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c1,null)
A.bit=new B.Y(14,468,471.3,y.i,G.c1,null)
A.cih=w([A.bnl,A.bmo,A.bmc,A.bp3,A.bfO,A.bkB,A.blL,A.beH,A.bln,A.bf5,A.bfd,A.bok,A.bjH,A.bhh,A.bfH,A.bk9,A.boR,A.biT,A.bnM,A.bnq,A.bjL,A.blC,A.bmF,A.bf3,A.bor,A.bj5,A.bdX,A.bgv,A.boj,A.bi1,A.biv,A.bkT,A.bkp,A.bev,A.bng,A.bm3,A.beL,A.bji,A.bkf,A.bfi,A.boY,A.bf_,A.bhu,A.biP,A.big,A.bkE,A.bid,A.bhS,A.beW,A.bh1,A.bjC,A.biA,A.blH,A.boI,A.bj8,A.bkt,A.bk3,A.bmS,A.bjE,A.bnT,A.bgD,A.bgP,A.bkU,A.bfL,A.biw,A.bhl,A.bhV,A.bgn,A.boD,A.bhv,A.bm_,A.beG,A.bjc,A.bmB,A.bpb,A.bjD,A.bjZ,A.bfZ,A.bkr,A.bgV,A.be3,A.bet,A.bnP,A.bld,A.be7,A.bkK,A.bpf,A.bhs,A.bfJ,A.bjo,A.biB,A.biX,A.blw,A.blE,A.bis,A.beM,A.boF,A.bpd,A.bmh,A.bhd,A.bgo,A.bjn,A.boh,A.bkV,A.blD,A.bgF,A.bn8,A.bmN,A.bi9,A.bf7,A.bml,A.bgi,A.boG,A.bnN,A.bdI,A.bhN,A.blh,A.boT,A.bhQ,A.bjs,A.bgw,A.bo7,A.ble,A.bfN,A.bmt,A.bn7,A.blT,A.bn2,A.bit],x.I)
A.c6B=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.cfQ=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cMS=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cSw=w([A.cfQ,A.cMS],x.E)
A.dXN=new H.pr("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c6B,A.cSw)
A.d7L=new D.dy([8,A.dXN],x.V)
A.csE=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cYJ=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dYZ=new H.il("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dZ9=new H.il("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dYT=new H.il("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dYO=new H.il("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dZ3=new H.il("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dZ_=new H.il("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cEM=w([A.dYZ,A.dZ9,A.dYT,A.dYO,A.dZ3,A.dZ_],x.R)
A.ba6=new H.Ei("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.csE,A.cYJ,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",M.ae1,A.cEM,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aFK=new C.I6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.cih,A.d7L,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba6)
A.bky=new B.Y(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.b6,null)
A.blk=new B.Y(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c1,null)
A.bk_=new B.Y(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.w,null)
A.bf8=new B.Y(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.w,null)
A.bmu=new B.Y(1,15.92,17.59,"Uma cena da vida real.",G.b6,null)
A.bma=new B.Y(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.w,null)
A.bj2=new B.Y(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.w,null)
A.bmf=new B.Y(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.w,null)
A.boV=new B.Y(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.w,null)
A.bot=new B.Y(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.w,null)
A.bm5=new B.Y(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.w,null)
A.bfR=new B.Y(2,43.44,44.61,"Texto oficial.",G.b6,null)
A.bnJ=new B.Y(2,44.61,48.62,y.W,I.jz,null)
A.blj=new B.Y(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.jz,null)
A.bi5=new B.Y(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.w,null)
A.beq=new B.Y(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.w,null)
A.bkO=new B.Y(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.w,null)
A.bmb=new B.Y(2,63.99,65.74,"Guarde tr\xeas palavras.",E.w,null)
A.bkc=new B.Y(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.eJ,null)
A.blJ=new B.Y(2,67.08,68.67,"Momento da omiss\xe3o.",G.eJ,null)
A.beU=new B.Y(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.eJ,null)
A.bkF=new B.Y(3,70.84,73.64,"A ideia central, em linguagem simples.",G.b6,null)
A.bno=new B.Y(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.w,null)
A.bgQ=new B.Y(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.w,null)
A.beF=new B.Y(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.w,null)
A.biz=new B.Y(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.w,null)
A.bfw=new B.Y(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.w,null)
A.bjU=new B.Y(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.w,null)
A.bgf=new B.Y(4,94.68,96.65,"Uma analogia do dia a dia.",G.b6,null)
A.boy=new B.Y(4,96.65,99.46,"Pense numa carta colocada no correio.",E.w,null)
A.boJ=new B.Y(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.w,null)
A.bhL=new B.Y(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.w,null)
A.boS=new B.Y(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.w,null)
A.biu=new B.Y(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.w,null)
A.bkW=new B.Y(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.w,null)
A.bm6=new B.Y(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.w,null)
A.bgU=new B.Y(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.w,null)
A.bec=new B.Y(5,124.6,126.74,"Desmontando as duas metades.",G.b6,null)
A.bmK=new B.Y(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.w,null)
A.beB=new B.Y(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.w,null)
A.bi8=new B.Y(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bnI=new B.Y(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.w,null)
A.bko=new B.Y(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.w,null)
A.bg4=new B.Y(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.w,null)
A.bnD=new B.Y(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.w,null)
A.bpg=new B.Y(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.w,null)
A.bix=new B.Y(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.w,null)
A.beO=new B.Y(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.w,null)
A.bk4=new B.Y(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.w,null)
A.bgM=new B.Y(6,163.88,165.62,"Os termos, um por um.",G.b6,null)
A.bp9=new B.Y(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bnw=new B.Y(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.w,null)
A.bl5=new B.Y(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.w,null)
A.bmD=new B.Y(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.w,null)
A.bgS=new B.Y(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.w,null)
A.bjG=new B.Y(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.w,null)
A.bon=new B.Y(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.w,null)
A.bna=new B.Y(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.biI=new B.Y(7,197.69,201.46,y.p,E.w,null)
A.bhH=new B.Y(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.w,null)
A.bm4=new B.Y(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.w,null)
A.bkx=new B.Y(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.w,null)
A.bju=new B.Y(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.w,null)
A.boL=new B.Y(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.w,null)
A.bfp=new B.Y(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.w,null)
A.bn_=new B.Y(7,225.29,229.44,y.n,E.w,null)
A.bnK=new B.Y(8,229.44,231.26,"Comparando lado a lado.",G.b6,null)
A.biO=new B.Y(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.w,null)
A.beN=new B.Y(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.w,null)
A.bl7=new B.Y(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.w,null)
A.bj1=new B.Y(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.w,null)
A.bks=new B.Y(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.w,null)
A.bow=new B.Y(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.w,null)
A.bfz=new B.Y(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.w,null)
A.bkS=new B.Y(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.w,null)
A.boN=new B.Y(9,262.52,263.89,"Exemplo resolvido.",G.b6,null)
A.bep=new B.Y(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.w,null)
A.beY=new B.Y(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.w,null)
A.bip=new B.Y(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.w,null)
A.bpk=new B.Y(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.w,null)
A.blr=new B.Y(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.w,null)
A.bnB=new B.Y(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.w,null)
A.bhP=new B.Y(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.w,null)
A.boQ=new B.Y(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.w,null)
A.bh6=new B.Y(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.w,null)
A.blg=new B.Y(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.w,null)
A.bmd=new B.Y(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.w,null)
A.bir=new B.Y(10,304.48,306.04,"Pegadinhas de prova.",G.b6,null)
A.bii=new B.Y(10,306.04,309.63,y.N,E.w,null)
A.bhp=new B.Y(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.w,null)
A.bkH=new B.Y(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bjj=new B.Y(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.w,null)
A.bkY=new B.Y(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.w,null)
A.box=new B.Y(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.w,null)
A.biC=new B.Y(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.w,null)
A.bef=new B.Y(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.w,null)
A.bjO=new B.Y(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.w,null)
A.bo3=new B.Y(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bmv=new B.Y(11,346.02,349.54,y.g,E.w,null)
A.bpn=new B.Y(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.w,null)
A.biJ=new B.Y(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bj3=new B.Y(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.w,null)
A.bkN=new B.Y(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.w,null)
A.bhE=new B.Y(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.w,null)
A.bnu=new B.Y(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.w,null)
A.bph=new B.Y(11,372.74,375.96,y.q,E.w,null)
A.beK=new B.Y(12,375.96,377.63,"Onde as pessoas travam.",G.b6,null)
A.biW=new B.Y(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.w,null)
A.boq=new B.Y(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.w,null)
A.bg0=new B.Y(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.w,null)
A.bdT=new B.Y(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.w,null)
A.bh8=new B.Y(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.w,null)
A.beD=new B.Y(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.w,null)
A.bnV=new B.Y(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.w,null)
A.bgK=new B.Y(13,404.56,405.74,"Ensine de volta.",G.b6,null)
A.bhc=new B.Y(13,405.74,409.89,y.r,E.w,null)
A.biR=new B.Y(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.w,null)
A.bjm=new B.Y(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.w,null)
A.bmn=new B.Y(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.w,null)
A.bew=new B.Y(13,422.48,427.44,y.k,E.w,null)
A.bk8=new B.Y(14,427.44,428.46,"Para guardar.",G.b6,null)
A.bdS=new B.Y(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.biK=new B.Y(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c1,null)
A.bgX=new B.Y(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c1,null)
A.bjb=new B.Y(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c1,null)
A.bo9=new B.Y(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c1,null)
A.bkm=new B.Y(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c1,null)
A.bkw=new B.Y(14,447.76,451.22,y.i,G.c1,null)
A.cnk=w([A.a2T,A.bky,A.blk,A.bk_,A.bf8,A.bmu,A.bma,A.bj2,A.bmf,A.boV,A.bot,A.bm5,A.bfR,A.bnJ,A.blj,A.bi5,A.beq,A.bkO,A.bmb,A.bkc,A.blJ,A.beU,A.bkF,A.bno,A.bgQ,A.beF,A.biz,A.bfw,A.bjU,A.bgf,A.boy,A.boJ,A.bhL,A.boS,A.biu,A.bkW,A.bm6,A.bgU,A.bec,A.bmK,A.beB,A.bi8,A.bnI,A.bko,A.bg4,A.bnD,A.bpg,A.bix,A.beO,A.bk4,A.bgM,A.bp9,A.bnw,A.bl5,A.bmD,A.bgS,A.bjG,A.bon,A.bna,A.biI,A.bhH,A.bm4,A.bkx,A.bju,A.boL,A.bfp,A.bn_,A.bnK,A.biO,A.beN,A.bl7,A.bj1,A.bks,A.bow,A.bfz,A.bkS,A.boN,A.bep,A.beY,A.bip,A.bpk,A.blr,A.bnB,A.bhP,A.boQ,A.bh6,A.blg,A.bmd,A.bir,A.bii,A.bhp,A.bkH,A.bjj,A.bkY,A.box,A.biC,A.bef,A.bjO,A.bo3,A.bmv,A.bpn,A.biJ,A.bj3,A.bkN,A.bhE,A.bnu,A.bph,A.beK,A.biW,A.boq,A.bg0,A.bdT,A.bh8,A.beD,A.bnV,A.bgK,A.bhc,A.biR,A.bjm,A.bmn,A.bew,A.bk8,A.bdS,A.biK,A.bgX,A.bjb,A.bo9,A.bkm,A.bkw],x.I)
A.clL=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c6i=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cTq=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cQn=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.ccu=w([A.c6i,A.cTq,A.cQn],x.E)
A.dXT=new H.pr("Artigo 4\xba do CP, o tempo do crime",A.clL,A.ccu)
A.d7O=new D.dy([8,A.dXT],x.V)
A.cMV=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.caT=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dZ7=new H.il("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dZa=new H.il("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dZ1=new H.il("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dZ0=new H.il("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dYY=new H.il("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dYL=new H.il("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.cix=w([A.dZ7,A.dZa,A.dZ1,A.dZ0,A.dYY,A.dYL],x.R)
A.ba4=new H.Ei("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cMV,A.caT,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",M.agh,A.cix,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aFH=new C.I6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cnk,A.d7O,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba4)
A.bpc=new B.Y(0,0,0.68,"Abertura.",G.c1,null)
A.bmk=new B.Y(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.b6,null)
A.bfq=new B.Y(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c1,null)
A.bm7=new B.Y(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.w,null)
A.bg7=new B.Y(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.w,null)
A.bfS=new B.Y(1,14.72,16.36,"Uma cena da vida real.",G.b6,null)
A.bo8=new B.Y(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.w,null)
A.bos=new B.Y(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.w,null)
A.bge=new B.Y(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.w,null)
A.bp1=new B.Y(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.w,null)
A.bdR=new B.Y(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.w,null)
A.bgs=new B.Y(2,35.72,36.75,"Texto oficial.",G.b6,null)
A.beC=new B.Y(2,36.75,40.29,y.W,I.jz,null)
A.bgR=new B.Y(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.jz,null)
A.bfQ=new B.Y(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.w,null)
A.bnL=new B.Y(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.w,null)
A.bf9=new B.Y(2,100.24,101.79,"Guarde tr\xeas palavras.",E.w,null)
A.bh0=new B.Y(2,101.79,103.26,"Territ\xf3rio nacional.",G.eJ,null)
A.bmX=new B.Y(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.eJ,null)
A.bei=new B.Y(2,104.95,106.72,"Estrangeiro aqui dentro.",G.eJ,null)
A.bm2=new B.Y(3,106.72,109.55,"A ideia central, em linguagem simples.",G.b6,null)
A.bl6=new B.Y(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.w,null)
A.bjr=new B.Y(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.w,null)
A.bjt=new B.Y(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.w,null)
A.bhW=new B.Y(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.w,null)
A.bl1=new B.Y(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.w,null)
A.bnW=new B.Y(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.w,null)
A.bfa=new B.Y(4,132.52,134.46,"Uma analogia do dia a dia.",G.b6,null)
A.bjp=new B.Y(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.w,null)
A.boW=new B.Y(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.w,null)
A.bns=new B.Y(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.w,null)
A.be5=new B.Y(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.w,null)
A.bk5=new B.Y(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.w,null)
A.bi6=new B.Y(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.w,null)
A.bg2=new B.Y(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.w,null)
A.bfY=new B.Y(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.b6,null)
A.blX=new B.Y(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.w,null)
A.biU=new B.Y(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.w,null)
A.boM=new B.Y(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.w,null)
A.bni=new B.Y(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.w,null)
A.bkj=new B.Y(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.w,null)
A.bo_=new B.Y(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.w,null)
A.bnt=new B.Y(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.w,null)
A.bkq=new B.Y(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.w,null)
A.beg=new B.Y(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.w,null)
A.bmy=new B.Y(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.w,null)
A.bhJ=new B.Y(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.w,null)
A.bjM=new B.Y(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.w,null)
A.bmY=new B.Y(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.w,null)
A.biL=new B.Y(6,222.12,223.82,"Os termos, um por um.",G.b6,null)
A.bem=new B.Y(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bi4=new B.Y(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.w,null)
A.bi_=new B.Y(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.w,null)
A.bnY=new B.Y(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.w,null)
A.bpl=new B.Y(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.w,null)
A.bjh=new B.Y(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.w,null)
A.bdG=new B.Y(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.w,null)
A.bgr=new B.Y(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.w,null)
A.bof=new B.Y(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bh3=new B.Y(7,263.05,266.59,y.p,E.w,null)
A.bgy=new B.Y(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.w,null)
A.bg_=new B.Y(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.w,null)
A.bp5=new B.Y(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bkh=new B.Y(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.w,null)
A.bkD=new B.Y(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.w,null)
A.beP=new B.Y(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.w,null)
A.bli=new B.Y(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.w,null)
A.bms=new B.Y(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.boE=new B.Y(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.w,null)
A.bkI=new B.Y(8,298.68,300.48,"Comparando lado a lado.",G.b6,null)
A.bhC=new B.Y(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.w,null)
A.bkg=new B.Y(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.w,null)
A.bmp=new B.Y(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.w,null)
A.biM=new B.Y(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.w,null)
A.bo6=new B.Y(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.w,null)
A.bjA=new B.Y(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.w,null)
A.boo=new B.Y(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.w,null)
A.bls=new B.Y(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.w,null)
A.bov=new B.Y(9,335.2,336.47,"Exemplo resolvido.",G.b6,null)
A.biV=new B.Y(9,336.47,339.38,y.I,E.w,null)
A.boz=new B.Y(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.w,null)
A.bmq=new B.Y(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.w,null)
A.bnC=new B.Y(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.w,null)
A.beS=new B.Y(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.w,null)
A.bkM=new B.Y(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.w,null)
A.bmj=new B.Y(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.w,null)
A.blW=new B.Y(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.w,null)
A.bfu=new B.Y(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.w,null)
A.beo=new B.Y(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.w,null)
A.bgb=new B.Y(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.w,null)
A.bf6=new B.Y(10,382.16,383.62,"Pegadinhas de prova.",G.b6,null)
A.blY=new B.Y(10,383.62,386.98,y.N,E.w,null)
A.bnX=new B.Y(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.w,null)
A.bht=new B.Y(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.w,null)
A.bf1=new B.Y(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.w,null)
A.bog=new B.Y(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.w,null)
A.bj4=new B.Y(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.w,null)
A.bje=new B.Y(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.w,null)
A.boc=new B.Y(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.w,null)
A.bpm=new B.Y(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.w,null)
A.bh9=new B.Y(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bnA=new B.Y(11,425.96,429.45,y.g,E.w,null)
A.bp7=new B.Y(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.w,null)
A.boU=new B.Y(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.w,null)
A.bmG=new B.Y(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.w,null)
A.bmx=new B.Y(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.w,null)
A.bin=new B.Y(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.w,null)
A.bmI=new B.Y(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.bfv=new B.Y(11,457.76,460.96,y.q,E.w,null)
A.bfT=new B.Y(12,460.96,462.83,"Onde as pessoas travam.",G.b6,null)
A.bim=new B.Y(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.w,null)
A.bly=new B.Y(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.w,null)
A.bhg=new B.Y(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.w,null)
A.bjJ=new B.Y(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.w,null)
A.bjN=new B.Y(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.w,null)
A.bjd=new B.Y(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.w,null)
A.bnh=new B.Y(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.w,null)
A.bg1=new B.Y(13,492.84,493.97,"Ensine de volta.",G.b6,null)
A.biE=new B.Y(13,493.97,497.91,y.r,E.w,null)
A.bf4=new B.Y(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.w,null)
A.bjK=new B.Y(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.w,null)
A.bpj=new B.Y(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.w,null)
A.bn4=new B.Y(13,511,515.72,y.k,E.w,null)
A.bfW=new B.Y(14,515.72,516.66,"Para guardar.",G.b6,null)
A.bek=new B.Y(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bgH=new B.Y(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c1,null)
A.bh_=new B.Y(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c1,null)
A.blF=new B.Y(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c1,null)
A.bk0=new B.Y(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c1,null)
A.bg6=new B.Y(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c1,null)
A.bnz=new B.Y(14,534.02,537.22,y.i,G.c1,null)
A.c9i=w([A.bpc,A.bmk,A.bfq,A.bm7,A.bg7,A.bfS,A.bo8,A.bos,A.bge,A.bp1,A.bdR,A.bgs,A.beC,A.bgR,A.bfQ,A.bnL,A.bf9,A.bh0,A.bmX,A.bei,A.bm2,A.bl6,A.bjr,A.bjt,A.bhW,A.bl1,A.bnW,A.bfa,A.bjp,A.boW,A.bns,A.be5,A.bk5,A.bi6,A.bg2,A.bfY,A.blX,A.biU,A.boM,A.bni,A.bkj,A.bo_,A.bnt,A.bkq,A.beg,A.bmy,A.bhJ,A.bjM,A.bmY,A.biL,A.bem,A.bi4,A.bi_,A.bnY,A.bpl,A.bjh,A.bdG,A.bgr,A.bof,A.bh3,A.bgy,A.bg_,A.bp5,A.bkh,A.bkD,A.beP,A.bli,A.bms,A.boE,A.bkI,A.bhC,A.bkg,A.bmp,A.biM,A.bo6,A.bjA,A.boo,A.bls,A.bov,A.biV,A.boz,A.bmq,A.bnC,A.beS,A.bkM,A.bmj,A.blW,A.bfu,A.beo,A.bgb,A.bf6,A.blY,A.bnX,A.bht,A.bf1,A.bog,A.bj4,A.bje,A.boc,A.bpm,A.bh9,A.bnA,A.bp7,A.boU,A.bmG,A.bmx,A.bin,A.bmI,A.bfv,A.bfT,A.bim,A.bly,A.bhg,A.bjJ,A.bjN,A.bjd,A.bnh,A.bg1,A.biE,A.bf4,A.bjK,A.bpj,A.bn4,A.bfW,A.bek,A.bgH,A.bh_,A.blF,A.bk0,A.bg6,A.bnz],x.I)
A.ca0=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.cgg=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.ced=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.ccL=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.cjy=w([A.cgg,A.ced,A.ccL],x.E)
A.dXR=new H.pr("Artigo 5\xba do CP, os tr\xeas lugares",A.ca0,A.cjy)
A.d7M=new D.dy([8,A.dXR],x.V)
A.cez=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cUG=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dYP=new H.il("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dYS=new H.il("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dZ5=new H.il("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dZd=new H.il("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dZ6=new H.il("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dZ8=new H.il("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cK3=w([A.dYP,A.dYS,A.dZ5,A.dZd,A.dZ6,A.dZ8],x.R)
A.ba7=new H.Ei("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.cez,A.cUG,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",M.a6p,A.cK3,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aFG=new C.I6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c9i,A.d7M,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba7)
A.aml=new D.a4(A.dhE,[A.aFJ,A.aFI,A.aFK,A.aFH,A.aFG],D.G("a4<c,I6>"))
A.fwd=new D.a4(F.cI,[],D.G("a4<c,Kq>"))
A.a0J=new D.P(0,18,0,0)
A.eiB=new D.H("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,P.fa,null,null,null,null,null,null,null,null)
A.dky=new D.B(A.a0J,A.eiB,null)
A.epT=new D.H("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bQ,F.I,null,null,null,null,null,null,null)
A.dkU=new D.B(U.jv,A.epT,null)
A.em7=new D.H("Carregando o cat\xe1logo completo de leis...",null,P.fa,null,null,null,null,null,null,null,null)
A.dkZ=new D.B(A.a0J,A.em7,null)
A.eeK=new D.H("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,Aq.wA,null,null,null,null,null,null,null,null)
A.dmC=new D.B(U.jv,A.eeK,null)
A.deQ={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dQU=new D.c0(A.deQ,3,x.M)
A.deB={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dRc=new D.c0(A.deB,37,x.M)
A.dg8={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dS4=new D.c0(A.dg8,39,x.M)
A.eki=new D.H("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bu,null,null,null,null,null,null,null,null)
A.esQ=new D.H("Ouvir audioaula do artigo",null,F.bj,null,null,null,null,null,null,null,null)
A.ey6=new A8.oy("Artigos com \xe1udio, toque para ouvir",null,Z.eL,F.bk,null)})();(function staticFields(){$.epS=null
$.e9G=null})()};
(a=>{a["4ZEx1S1k93y81i4nfTrlbY4F8ug="]=a.current})($__dart_deferred_initializers__);