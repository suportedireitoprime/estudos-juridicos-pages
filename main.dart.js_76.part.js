((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aEy(d){var w
switch(d.a){case 0:w="Google Play"
break
case 1:w="App Store"
break
case 2:w="Asaas"
break
case 3:w="Premium vital\xedcio"
break
case 4:w="Acesso administrativo"
break
case 5:w="Conta Estudos Jur\xeddicos"
break
case 6:w="Teste de 3 dias"
break
case 7:w="Sem assinatura"
break
default:w=null}return w},
KS(){$.aJI=$.aJH=$.e80=$.bRF=$.bRL=$.aJK=$.e81=$.bRK=$.aJJ=null},
elu(d){if($.aJJ===d)return
B.KS()
$.aJJ=d},
wE:function wE(d,e){this.a=d
this.b=e},
nj:function nj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
EV:function EV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.as=n
_.at=o},
ug:function ug(d,e,f){this.a=d
this.b=e
this.c=f},
r2:function r2(d,e,f){this.a=d
this.b=e
this.c=f},
P2:function P2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
KR:function KR(){},
bRU:function bRU(d,e){this.a=d
this.b=e},
bRV:function bRV(d){this.a=d},
bRN:function bRN(){},
bRM:function bRM(){},
bRO:function bRO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRP:function bRP(d){this.a=d},
bRI:function bRI(d){this.a=d},
bRG:function bRG(d,e,f){this.a=d
this.b=e
this.c=f},
bRH:function bRH(){},
bRJ:function bRJ(){},
bRR:function bRR(d,e){this.a=d
this.b=e},
bRS:function bRS(){},
bRT:function bRT(){},
bRQ:function bRQ(d,e){this.a=d
this.b=e},
bRW:function bRW(d){this.a=d},
bRX:function bRX(){},
e0J(d){return C.b.p(d==null?"":d).toLowerCase()},
Dl(d,e,f,g){return B.f8b(d,e,f,g)},
f8b(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$Dl=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$Dl)
case 9:w=1
break
case 8:n=$.b4().b
n===$&&A.e()
q=n
n=q.gaP().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.d5().cc()
m=x.z
w=10
return A.b(q.h9("registrar_evento_funil_assinatura_estudos",A.a6(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aH(0,C.p6),$async$Dl)
case 10:t=2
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dl,v)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[238],B)
D=c[694]
E=c[313]
B.wE.prototype={
P(){return"OrigemAssinatura."+this.b}}
B.nj.prototype={
gU4(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaWT(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
garX(){var w,v=this,u=v.d,t=C.b.p(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gU4()||v.gaWT()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.Hn||u===D.Hm||u===D.t1}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hJ)return"Premium Vital\xedcio"
if(w===D.iy)return u
if(w===D.l0)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gc5e(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hJ)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.iy)return"Premium liberado para a conta administrativa."
if(w===D.l0)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.aEy(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.aEy(w)+"."
return"Ativa via "+B.aEy(w)+"."},
gaZ5(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hJ)return"VITAL\xcdCIO"
if(w===D.l0)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.iy)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.EV.prototype={
gFy(){var w=C.b.p(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gas4(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.ug.prototype={}
B.r2.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb49(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.P2.prototype={}
B.KR.prototype={
goa(){var w,v
try{w=$.b4().b
w===$&&A.e()
return w}catch(v){return null}},
gr0(){var w=this.goa()
if(w==null)w=null
else{w=w.gaP().e.a
w=w==null?null:w.r}return w},
rA(){var w,v,u,t,s=this.gr0()
if(this.goa()==null||s==null)return A.dx(null,x.F)
w=s.a
B.elu(w)
if($.bRK!=null){v=$.e81
v=v!=null&&new A.aL(Date.now(),0,!1).cL(v).a<45e6}else v=!1
if(v)return A.dx($.bRK,x.F)
u=$.aJK
if(u!=null&&$.bRL===w)return u
t=$.aJK=new B.bRU(this,s).$0()
$.bRL=w
A.Pw(t.fe(new B.bRV(t)),x.F)
return t},
a3U(){var w=0,v=A.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a3U=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.goa()
a7=r.gr0()
if(a6==null||a7==null){u=D.dFo
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.cdi[o]
t=7
w=10
return A.b(a6.a1("profiles").aB(0,p).ab("id",a7.a).ew(),$async$a3U)
case 10:q=b0
w=5
break
t=2
w=9
break
case 7:t=6
a8=s.pop()
q=null
w=9
break
case 6:w=2
break
case 9:case 4:++o
w=3
break
case 5:m=a7.c
if(m==null)m=C.bN
l=new B.bRN()
k=q
if(J.aq(l.$1(k==null?null:J.v(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.v(k,"display_name"))}else{k=q
if(J.aq(l.$1(k==null?null:J.v(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.v(k,"nome"))
j=k}else{k=J.R(m)
k=J.aq(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.aq(l.$1(k==null?null:J.v(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.v(k,"avatar_url"))}else{k=J.R(m)
i=J.aq(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.v(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.v(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.R(m)
f=J.aq(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.v(a7.b,"provider")
e=e==null?null:J.a_(e)
if(e==null)e="email"
d=a7.ax
a0=A.ei(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.ei(a1)}if(x.j.b(h)){a2=J.bI(h,new B.bRM(),x.N)
a2=A.I(a2,a2.$ti.i("au.E"))}else a2=C.t
a3=q
if(J.aq(l.$1(a3==null?null:J.v(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.v(a3,"perfil_contexto"))}a4=q
if(J.aq(l.$1(a4==null?null:J.v(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.v(a4,"categoria_perfil"))}a4=q
a4=A.e3L(a4==null?null:J.v(a4,"is_premium"))
a5=q
if(J.aq(l.$1(a5==null?null:J.v(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.v(a5,"plano"))}u=new A.X(new B.EV(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a3U,v)},
Ug(d){var w,v,u,t,s,r,q,p=this.gr0()
if(this.goa()==null||p==null)return A.dx(D.Kp,x.n)
w=p.a
B.elu(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bRF!=null)if($.aJI===s){w=$.e80
w=w!=null&&new A.aL(Date.now(),0,!1).cL(w).a<45e6}if(w)return A.dx($.bRF,x.n)
r=$.aJH
if(r!=null&&$.aJI===s)return r
q=$.aJH=new B.bRO(this,d,p,s).$0()
$.aJI=s
A.Pw(q.fe(new B.bRP(q)),x.n)
return q},
BN(d){return this.bhX(d)},
bhX(a6){var w=0,v=A.m(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BN=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.goa()
a4=r.gr0()
if(a3==null||a4==null){u=D.Kp
w=1
break}if(!A.u6(a4.z))o=A.u6(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aL(Date.now(),0,!1)
u=new B.nj(!0,"anual",D.iy,"SUBSCRIPTION_STATE_ACTIVE",A.dv(A.cO(q)+1,A.cK(q),A.dk(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aL(Date.now(),0,!1).d5().cc()
l=new B.bRG(a3,a4,q)
k=new B.bRH()
p=E.bd
t=4
w=7
return A.b(a3.a1("assinaturas").aB(0,"plano, status, expires_at").ab("user_id",a4.a).i0("status",D.cHt).jq("expires_at.is.null,expires_at.gt."+A.n(q)).bi(0,"expires_at",!1).co(10),$async$BN)
case 7:p=a8
t=2
w=6
break
case 4:t=3
a5=s.pop()
p=E.bd
w=6
break
case 3:w=2
break
case 6:i=new B.bRJ()
for(n=J.ag(p);n.t();){h=n.gC(n)
g=J.R(h)
f=g.h(h,"plano")
f=f==null?null:J.a_(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a_(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.Hn)
w=1
break A}}if(m){u=new B.bRI(a6).$0()
w=1
break}w=8
return A.b(A.er(A.a([l.$3("play_subscriptions","product_id, status, expires_at",C.Fq),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",C.FJ)],x.o),!1,x.h),$async$BN)
case 8:e=a8
n=J.R(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.Hm)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.t1)
w=1
break}for(n=J.ag(p);n.t();){h=n.gC(n)
g=J.R(h)
f=g.h(h,"plano")
f=f==null?null:J.a_(f)
if(f==null)f=""
if(A.dm(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a_(o)
h=g.h(h,"status")
u=new B.nj(!0,o,D.hJ,h==null?null:J.a_(h),null,null)
w=1
break A}}if(J.c5(p)){u=k.$3(J.eH(p),"plano",D.Hn)
w=1
break}n=o?null:a6.as
if(n!==!0)n=A.ecx(o?null:a6.at)
else n=!0
if(n){u=new B.nj(!0,o?null:a6.at,D.dkl,"active",null,null)
w=1
break}w=9
return A.b(r.a5Y(a4.a),$async$BN)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a5X(a4.a),$async$BN)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.Kp
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BN,v)},
a5Y(d){return this.bWn(d)},
bWn(d){var w=0,v=A.m(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a5Y=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.goa()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a1("assinatura_trials_estudos").aB(0,"plano_codigo, status, iniciado_em, expira_em").ab("user_id",d).ew().aH(0,C.p7),$async$a5Y)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.v(q,"status")
m=m==null?null:J.a_(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.v(q,"expira_em")
m=m==null?null:J.a_(m)
o=A.ei(m==null?"":m)
if(!J.D(p,"ativo")||o==null||!o.hR(new A.aL(Date.now(),0,!1))){u=null
w=1
break}m=J.v(q,"iniciado_em")
m=m==null?null:J.a_(m)
n=A.ei(m==null?"":m)
B.Dl("iniciou_teste",null,n,"trial_3_dias")
m=J.v(q,"plano_codigo")
m=m==null?null:J.a_(m)
if(m==null)m="trial_3_dias"
u=new B.nj(!0,m,D.l0,"active",o,n)
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5Y,v)},
a5X(d){return this.bWm(d)},
bWm(a0){var w=0,v=A.m(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a5X=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a5X)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bh(J.v(r.a,q))
if(p==null)continue
o=C.R.bw(0,p,null)
if(!j.b(o))continue
h=J.v(o,"expiresAt")
h=h==null?null:J.a_(h)
n=A.ei(h==null?"":h)
if(n!=null){h=n
g=new A.aL(Date.now(),0,!1)
f=h.a
if(f<=g.gdX())h=f===g.gdX()&&h.b>g.giR()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.v(o,"startedAt")
l=l==null?null:J.a_(l)
m=A.ei(l==null?"":l)
B.Dl("iniciou_teste",null,m,"trial_3_dias")
u=new B.nj(!0,"trial_3_dias",D.l0,"active",n,m)
w=1
break A}t=2
w=6
break
case 4:t=3
d=s.pop()
w=6
break
case 3:w=2
break
case 6:u=null
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5X,v)},
a9A(){var w=0,v=A.m(x.f),u,t=this,s,r,q,p,o
var $async$a9A=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.goa()
o=t.gr0()
if(p==null||o==null){u=D.G3
w=1
break}s=new B.bRR(p,o)
w=3
return A.b(A.er(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a9A)
case 3:r=e
s=J.R(r)
q=A.I(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.bg(q,new B.bRT())
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9A,v)},
a8M(d,e){return this.c6h(d,e)},
c6h(d,e){var w=0,v=A.m(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a8M=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=t.goa()
k=t.gr0()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ag(new A.aL(Date.now(),0,!1).cL(j).a,864e8)
if(l==null||k==null){u=new B.P2(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bRQ(l,k)
w=3
return A.b(A.er(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a8M)
case 3:q=g
r=s<1?1:s
p=J.R(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.P2(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a8M,v)},
rT(d){return this.b1j(d)},
b1j(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$rT=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.goa()
q=u.gr0()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=C.b.p(d)
if(t.length===0)throw A.y(A.aX("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaP().AT(A.aL0(A.a6(["display_name",t],s,s),null)),$async$rT)
case 2:s=x.z
w=3
return A.b(r.a1("profiles").dt(0,A.a6(["display_name",t],s,s)).ab("id",q.a),$async$rT)
case 3:B.KS()
return A.k(null,v)}})
return A.l($async$rT,v)},
Gm(d,e){return this.b1f(d,e)},
b1f(d,e){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Gm=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=t.goa()
i=t.gr0()
if(j==null||i==null)throw A.y(A.aX("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aX("Escolha uma imagem de ate 5 MB."))
r=A.a5(e.toLowerCase(),".","")
switch(r){case"png":s="image/png"
break
case"webp":s="image/webp"
break
default:s="image/jpeg"
break}q=i.a
p=q+"/foto-"+Date.now()+"."+r
o=j.ay
o===$&&A.e()
w=3
return A.b(o.a1("avatars").acN(p,new Uint8Array(A.jc(d)),new A.aAB(!0,s)),$async$Gm)
case 3:o=o.a1("avatars")
n=o.aEr(p)
m="object"
l=A.di(o.a+"/"+m+"/public/"+n,0,null)
k=l.q(0)
s=x.z
w=4
return A.b(j.a1("profiles").dt(0,A.a6(["avatar_url",k],s,s)).ab("id",q),$async$Gm)
case 4:q=x.N
w=5
return A.b(j.gaP().AT(A.aL0(A.a6(["avatar_url",k],q,q),null)),$async$Gm)
case 5:B.KS()
u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gm,v)},
Yt(d){return this.b1b(d)},
b1b(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Yt=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.goa()
q=u.gr0()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=new A.eU(new A.W(D.afm,new B.bRW(d),x.t),new B.bRX(),x.i).a5(0," + ")
s=x.z
w=2
return A.b(r.a1("profiles").dt(0,A.a6(["perfil_tipos",d,"perfil_contexto",t],s,s)).ab("id",q.a),$async$Yt)
case 2:B.KS()
return A.k(null,v)}})
return A.l($async$Yt,v)},
Na(){var w=0,v=A.m(x.H)
var $async$Na=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.KS()
w=2
return A.b(A.avm(),$async$Na)
case 2:B.KS()
return A.k(null,v)}})
return A.l($async$Na,v)},
L0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$L0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=u.goa()
if(q==null||u.gr0()==null)throw A.y(A.aX("Entre na conta primeiro."))
t=q.gaP().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.e()
if(s==null)r=null
else{r=x.N
r=A.a6(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.c9u("excluir-conta",r),$async$L0)
case 2:if(e.b>=400)throw A.y(A.aX("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.KS()
w=3
return A.b(q.gaP().tJ(C.Tl,C.wf),$async$L0)
case 3:B.KS()
return A.k(null,v)}})
return A.l($async$L0,v)},
a7p(d){return this.c0B(d)},
c0B(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a7p=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.goa()
l=s.gr0()
if(m==null||l==null)throw A.y(A.aX("Entre na conta primeiro."))
if(!d.garX()||d.c!==D.Hn)throw A.y(A.aX("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.e()
w=6
return A.b(q.ro("cancelar-assinatura",A.a6(["action","cancelar-renovacao","plano",d.b,"email",B.e0J(l.z)],x.N,x.T)),$async$a7p)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a2(k) instanceof A.wj)throw A.y(A.aX(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.R(o)
q=J.D(q.h(o,"success"),!0)||J.D(q.h(o,"canceled"),!0)||J.D(q.h(o,"cancelled"),!0)||J.D(q.h(o,"status"),"canceled")||J.D(q.h(o,"status"),"cancelled")||J.D(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aX(y.d))
B.KS()
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a7p,v)}}
var z=a.updateTypes(["a9<EV?>()","a9<nj>()","nj()","nj(U<c,@>,c,wE)","a9<N<r2>>(c)","r2(U<c,@>)","p(r2,r2)","C(ug)","c(ug)"])
B.bRU.prototype={
$0(){var w=0,v=A.m(x.F),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a3U(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aJJ===t.b.a){$.bRK=r
$.e81=new A.aL(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+0}
B.bRV.prototype={
$0(){if($.aJK===this.a)$.bRL=$.aJK=null},
$S:12}
B.bRN.prototype={
$1(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
$S:112}
B.bRM.prototype={
$1(d){return J.a_(d)},
$S:25}
B.bRO.prototype={
$0(){var w=0,v=A.m(x.n),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.BN(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aJJ===t.c.a){$.bRF=s
$.e80=new A.aL(Date.now(),0,!1)
$.aJI=t.d}u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+1}
B.bRP.prototype={
$0(){if($.aJH===this.a)$.aJH=null},
$S:12}
B.bRI.prototype={
$0(){var w=this.a
return new B.nj(!0,w==null?null:w.at,D.hJ,"active",null,null)},
$S:z+2}
B.bRG.prototype={
b_m(d,e,f){var w=0,v=A.m(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aB(0,e).ab("user_id",r.b.a).i0("status",f).jq("expires_at.is.null,expires_at.gt."+r.c).bi(0,"expires_at",!1).co(1),$async$$3)
case 7:q=h
p=J.bE(q)?null:J.eH(q)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$3,v)},
$3(d,e,f){return this.b_m(d,e,f)},
$S:1454}
B.bRH.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.R(d),q=r.h(d,e)
q=q==null?u:J.a_(q)
w=r.h(d,"status")
w=w==null?u:J.a_(w)
v=r.h(d,t)==null?u:A.ei(J.a_(r.h(d,t)))
return new B.nj(!0,q,f,w,v,r.h(d,s)==null?u:A.ei(J.a_(r.h(d,s))))},
$S:z+3}
B.bRJ.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bRR.prototype={
b_o(d){var w=0,v=A.m(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aB(0,"product_id, status, expires_at, created_at").ab("user_id",r.b.a).bi(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bI(q,new B.bRS(),x.s)
p=A.I(p,p.$ti.i("au.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.G3
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_o(d)},
$S:z+4}
B.bRS.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.R(d),r=s.h(d,"product_id")
r=r==null?null:J.a_(r)
w=s.h(d,"status")
w=w==null?null:J.a_(w)
v=s.h(d,u)==null?null:A.ei(J.a_(s.h(d,u)))
if(s.h(d,t)!=null)A.ei(J.a_(s.h(d,t)))
return new B.r2(r,w,v)},
$S:z+5}
B.bRT.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.dv(1970,1,1,0,0,0)
w=d.c
return v.ac(0,w==null?A.dv(1970,1,1,0,0,0):w)},
$S:z+6}
B.bRQ.prototype={
b_n(d){var w=0,v=A.m(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).aB(0,"user_id").ab("user_id",r.b.a).l_(0,C.kC),$async$$1)
case 7:q=f
p=q.b
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_n(d)},
$S:1455}
B.bRW.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bRX.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.wE,A.eR)
v(A.T,[B.nj,B.EV,B.ug,B.r2,B.P2,B.KR])
v(A.c7,[B.bRU,B.bRV,B.bRO,B.bRP,B.bRI])
v(A.bA,[B.bRN,B.bRM,B.bRG,B.bRH,B.bRJ,B.bRR,B.bRS,B.bRQ,B.bRW,B.bRX])
w(B.bRT,A.cn)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.G
return{n:w("nj"),A:w("P2"),s:w("r2"),g:w("o<a9<N<r2>>>"),K:w("o<a9<p>>"),o:w("o<a9<U<c,@>?>>"),f:w("N<r2>"),j:w("N<@>"),G:w("U<@,@>"),i:w("eU<ug,c>"),W:w("+(EV?,C)"),N:w("c"),t:w("W<ug>"),z:w("@"),S:w("p"),O:w("nj?"),h:w("U<c,@>?"),F:w("EV?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dkm=new B.wE(7,"nenhuma")
D.Kp=new B.nj(!1,null,D.dkm,null,null,null)
D.iy=new B.wE(4,"admin")
D.cdi=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.G("o<c>"))
D.G3=w([],A.G("o<r2>"))
D.cHt=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.G("o<@>"))
D.aFB=new B.ug("faculdade","Estudante de Direito",C.co)
D.aFD=new B.ug("oab","Rumo \xe0 OAB",C.cb)
D.aFC=new B.ug("concurso","Concurseiro Jur\xeddico",C.eg)
D.aFA=new B.ug("advogado","Advogado(a)",C.il)
D.afm=w([D.aFB,D.aFD,D.aFC,D.aFA],A.G("o<ug>"))
D.Hm=new B.wE(0,"play")
D.t1=new B.wE(1,"apple")
D.Hn=new B.wE(2,"asaas")
D.hJ=new B.wE(3,"vitalicio")
D.dkl=new B.wE(5,"perfil")
D.l0=new B.wE(6,"trial")
D.dFo=new A.X(null,!1)})();(function staticFields(){$.aJJ=null
$.bRK=null
$.e81=null
$.aJK=null
$.bRL=null
$.bRF=null
$.e80=null
$.aJH=null
$.aJI=null})()};
(a=>{a["iaQjgWKIEpJqry2jejk0Q44Rg5M="]=a.current})($__dart_deferred_initializers__);