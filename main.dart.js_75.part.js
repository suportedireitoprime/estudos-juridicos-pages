((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aEY(d){var w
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
KV(){$.aK7=$.aK6=$.eas=$.bS7=$.bSd=$.aK9=$.eat=$.bSc=$.aK8=null},
eo5(d){if($.aK8===d)return
B.KV()
$.aK8=d},
wN:function wN(d,e){this.a=d
this.b=e},
ns:function ns(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
F_:function F_(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
us:function us(d,e,f){this.a=d
this.b=e
this.c=f},
re:function re(d,e,f){this.a=d
this.b=e
this.c=f},
P3:function P3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
KU:function KU(){},
bSm:function bSm(d,e){this.a=d
this.b=e},
bSn:function bSn(d){this.a=d},
bSf:function bSf(){},
bSe:function bSe(){},
bSg:function bSg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSh:function bSh(d){this.a=d},
bSa:function bSa(d){this.a=d},
bS8:function bS8(d,e,f){this.a=d
this.b=e
this.c=f},
bS9:function bS9(){},
bSb:function bSb(){},
bSj:function bSj(d,e){this.a=d
this.b=e},
bSk:function bSk(){},
bSl:function bSl(){},
bSi:function bSi(d,e){this.a=d
this.b=e},
bSo:function bSo(d){this.a=d},
bSp:function bSp(){},
e38(d){return C.b.p(d==null?"":d).toLowerCase()},
Dr(d,e,f,g){return B.fbC(d,e,f,g)},
fbC(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$Dr=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$Dr)
case 9:w=1
break
case 8:n=$.b3().b
n===$&&A.e()
q=n
n=q.gaP().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.de().ck()
m=x.z
w=10
return A.b(q.fW("registrar_evento_funil_assinatura_estudos",A.a7(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aw(0,C.p6),$async$Dr)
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
return A.l($async$Dr,v)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[240],B)
D=c[696]
E=c[320]
B.wN.prototype={
P(){return"OrigemAssinatura."+this.b}}
B.ns.prototype={
gU8(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaXu(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
gasn(){var w,v=this,u=v.d,t=C.b.p(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gU8()||v.gaXu()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.Hx||u===D.Hw||u===D.rX}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hJ)return"Premium Vital\xedcio"
if(w===D.iw)return u
if(w===D.kZ)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gc6h(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hJ)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.iw)return"Premium liberado para a conta administrativa."
if(w===D.kZ)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.aEY(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.aEY(w)+"."
return"Ativa via "+B.aEY(w)+"."},
gaZG(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hJ)return"VITAL\xcdCIO"
if(w===D.kZ)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.iw)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.F_.prototype={
gFx(){var w=C.b.p(this.c)
return w.length!==0?w:C.c.gM(this.b.split("@"))},
gasv(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.us.prototype={}
B.re.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb4M(){var w,v=this.b
A:{if("SUBSCRIPTION_STATE_ACTIVE"===v||"active"===v||"ACTIVE"===v){w="Ativa"
break A}if("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"===v||"in_grace"===v){w="Em gra\xe7a"
break A}if("SUBSCRIPTION_STATE_ON_HOLD"===v){w="Em espera"
break A}if("SUBSCRIPTION_STATE_PAUSED"===v){w="Pausada"
break A}if("SUBSCRIPTION_STATE_CANCELED"===v||"canceled"===v){w="Cancelada"
break A}if("SUBSCRIPTION_STATE_EXPIRED"===v){w="Expirada"
break A}if("SUBSCRIPTION_STATE_PENDING"===v){w="Pendente"
break A}w=v==null?"N\xe3o informado":v
break A}return w}}
B.P3.prototype={}
B.KU.prototype={
go8(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
gr4(){var w=this.go8()
if(w==null)w=null
else{w=w.gaP().e.a
w=w==null?null:w.r}return w},
rD(){var w,v,u,t,s=this.gr4()
if(this.go8()==null||s==null)return A.dm(null,x.F)
w=s.a
B.eo5(w)
if($.bSc!=null){v=$.eat
v=v!=null&&new A.aF(Date.now(),0,!1).c6(v).a<45e6}else v=!1
if(v)return A.dm($.bSc,x.F)
u=$.aK9
if(u!=null&&$.bSd===w)return u
t=$.aK9=new B.bSm(this,s).$0()
$.bSd=w
A.Px(t.eQ(new B.bSn(t)),x.F)
return t},
a41(){var w=0,v=A.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a41=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.go8()
a7=r.gr4()
if(a6==null||a7==null){u=D.dHa
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.cdy[o]
t=7
w=10
return A.b(a6.a1("profiles").ar(0,p).a8("id",a7.a).ec(),$async$a41)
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
if(m==null)m=C.bK
l=new B.bSf()
k=q
if(J.al(l.$1(k==null?null:J.t(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.t(k,"display_name"))}else{k=q
if(J.al(l.$1(k==null?null:J.t(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.t(k,"nome"))
j=k}else{k=J.Q(m)
k=J.al(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.al(l.$1(k==null?null:J.t(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.t(k,"avatar_url"))}else{k=J.Q(m)
i=J.al(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.t(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.t(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.Q(m)
f=J.al(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.t(a7.b,"provider")
e=e==null?null:J.a0(e)
if(e==null)e="email"
d=a7.ax
a0=A.eu(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.eu(a1)}if(x.j.b(h)){a2=J.bI(h,new B.bSe(),x.N)
a2=A.I(a2,a2.$ti.i("at.E"))}else a2=C.t
a3=q
if(J.al(l.$1(a3==null?null:J.t(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.t(a3,"perfil_contexto"))}a4=q
if(J.al(l.$1(a4==null?null:J.t(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.t(a4,"categoria_perfil"))}a4=q
a4=A.e6c(a4==null?null:J.t(a4,"is_premium"))
a5=q
if(J.al(l.$1(a5==null?null:J.t(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.t(a5,"plano"))}u=new A.W(new B.F_(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a41,v)},
Uj(d){var w,v,u,t,s,r,q,p=this.gr4()
if(this.go8()==null||p==null)return A.dm(D.Kx,x.n)
w=p.a
B.eo5(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bS7!=null)if($.aK7===s){w=$.eas
w=w!=null&&new A.aF(Date.now(),0,!1).c6(w).a<45e6}if(w)return A.dm($.bS7,x.n)
r=$.aK6
if(r!=null&&$.aK7===s)return r
q=$.aK6=new B.bSg(this,d,p,s).$0()
$.aK7=s
A.Px(q.eQ(new B.bSh(q)),x.n)
return q},
BS(d){return this.biy(d)},
biy(a6){var w=0,v=A.m(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BS=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.go8()
a4=r.gr4()
if(a3==null||a4==null){u=D.Kx
w=1
break}if(!A.uf(a4.z))o=A.uf(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aF(Date.now(),0,!1)
u=new B.ns(!0,"anual",D.iw,"SUBSCRIPTION_STATE_ACTIVE",A.dV(A.d9(q)+1,A.d5(q),A.dK(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aF(Date.now(),0,!1).de().ck()
l=new B.bS8(a3,a4,q)
k=new B.bS9()
p=E.bd
t=4
w=7
return A.b(a3.a1("assinaturas").ar(0,"plano, status, expires_at").a8("user_id",a4.a).h9("status",D.cHH).iY("expires_at.is.null,expires_at.gt."+A.n(q)).bh(0,"expires_at",!1).c0(10),$async$BS)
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
case 6:i=new B.bSb()
for(n=J.af(p);n.t();){h=n.gC(n)
g=J.Q(h)
f=g.h(h,"plano")
f=f==null?null:J.a0(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a0(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.Hx)
w=1
break A}}if(m){u=new B.bSa(a6).$0()
w=1
break}w=8
return A.b(A.dQ(A.a([l.$3("play_subscriptions","product_id, status, expires_at",C.Fy),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",C.FS)],x.o),!1,x.h),$async$BS)
case 8:e=a8
n=J.Q(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.Hw)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.rX)
w=1
break}for(n=J.af(p);n.t();){h=n.gC(n)
g=J.Q(h)
f=g.h(h,"plano")
f=f==null?null:J.a0(f)
if(f==null)f=""
if(A.df(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a0(o)
h=g.h(h,"status")
u=new B.ns(!0,o,D.hJ,h==null?null:J.a0(h),null,null)
w=1
break A}}if(J.bT(p)){u=k.$3(J.eE(p),"plano",D.Hx)
w=1
break}n=o?null:a6.as
if(n!==!0)n=A.ef1(o?null:a6.at)
else n=!0
if(n){u=new B.ns(!0,o?null:a6.at,D.dm9,"active",null,null)
w=1
break}w=9
return A.b(r.a67(a4.a),$async$BS)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a66(a4.a),$async$BS)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.Kx
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BS,v)},
a67(d){return this.bXp(d)},
bXp(d){var w=0,v=A.m(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a67=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.go8()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a1("assinatura_trials_estudos").ar(0,"plano_codigo, status, iniciado_em, expira_em").a8("user_id",d).ec().aw(0,C.p7),$async$a67)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.t(q,"status")
m=m==null?null:J.a0(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.t(q,"expira_em")
m=m==null?null:J.a0(m)
o=A.eu(m==null?"":m)
if(!J.E(p,"ativo")||o==null||!o.hQ(new A.aF(Date.now(),0,!1))){u=null
w=1
break}m=J.t(q,"iniciado_em")
m=m==null?null:J.a0(m)
n=A.eu(m==null?"":m)
B.Dr("iniciou_teste",null,n,"trial_3_dias")
m=J.t(q,"plano_codigo")
m=m==null?null:J.a0(m)
if(m==null)m="trial_3_dias"
u=new B.ns(!0,m,D.kZ,"active",o,n)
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
return A.l($async$a67,v)},
a66(d){return this.bXo(d)},
bXo(a0){var w=0,v=A.m(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a66=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a66)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bh(J.t(r.a,q))
if(p==null)continue
o=C.R.bx(0,p,null)
if(!j.b(o))continue
h=J.t(o,"expiresAt")
h=h==null?null:J.a0(h)
n=A.eu(h==null?"":h)
if(n!=null){h=n
g=new A.aF(Date.now(),0,!1)
f=h.a
if(f<=g.gdO())h=f===g.gdO()&&h.b>g.giB()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.t(o,"startedAt")
l=l==null?null:J.a0(l)
m=A.eu(l==null?"":l)
B.Dr("iniciou_teste",null,m,"trial_3_dias")
u=new B.ns(!0,"trial_3_dias",D.kZ,"active",n,m)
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
return A.l($async$a66,v)},
a9J(){var w=0,v=A.m(x.f),u,t=this,s,r,q,p,o
var $async$a9J=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.go8()
o=t.gr4()
if(p==null||o==null){u=D.Gc
w=1
break}s=new B.bSj(p,o)
w=3
return A.b(A.dQ(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a9J)
case 3:r=e
s=J.Q(r)
q=A.I(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.bi(q,new B.bSl())
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9J,v)},
a8V(d,e){return this.c7k(d,e)},
c7k(d,e){var w=0,v=A.m(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a8V=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=t.go8()
k=t.gr4()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.ag(new A.aF(Date.now(),0,!1).c6(j).a,864e8)
if(l==null||k==null){u=new B.P3(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bSi(l,k)
w=3
return A.b(A.dQ(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a8V)
case 3:q=g
r=s<1?1:s
p=J.Q(q)
o=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
p.h(q,3)
u=new B.P3(r,o,n,m,p.h(q,4))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a8V,v)},
rV(d){return this.b1W(d)},
b1W(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$rV=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.go8()
q=u.gr4()
if(r==null||q==null)throw A.y(A.aW("Entre na conta primeiro."))
t=C.b.p(d)
if(t.length===0)throw A.y(A.aW("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaP().AW(A.aLq(A.a7(["display_name",t],s,s),null)),$async$rV)
case 2:s=x.z
w=3
return A.b(r.a1("profiles").du(0,A.a7(["display_name",t],s,s)).a8("id",q.a),$async$rV)
case 3:B.KV()
return A.k(null,v)}})
return A.l($async$rV,v)},
Gk(d,e){return this.b1S(d,e)},
b1S(d,e){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Gk=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=t.go8()
i=t.gr4()
if(j==null||i==null)throw A.y(A.aW("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aW("Escolha uma imagem de ate 5 MB."))
r=A.a4(e.toLowerCase(),".","")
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
return A.b(o.a1("avatars").acY(p,new Uint8Array(A.jg(d)),new A.aB1(!0,s)),$async$Gk)
case 3:o=o.a1("avatars")
n=o.aEY(p)
m="object"
l=A.dj(o.a+"/"+m+"/public/"+n,0,null)
k=l.q(0)
s=x.z
w=4
return A.b(j.a1("profiles").du(0,A.a7(["avatar_url",k],s,s)).a8("id",q),$async$Gk)
case 4:q=x.N
w=5
return A.b(j.gaP().AW(A.aLq(A.a7(["avatar_url",k],q,q),null)),$async$Gk)
case 5:B.KV()
u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gk,v)},
Yv(d){return this.b1O(d)},
b1O(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Yv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.go8()
q=u.gr4()
if(r==null||q==null)throw A.y(A.aW("Entre na conta primeiro."))
t=new A.eU(new A.X(D.afw,new B.bSo(d),x.t),new B.bSp(),x.i).a5(0," + ")
s=x.z
w=2
return A.b(r.a1("profiles").du(0,A.a7(["perfil_tipos",d,"perfil_contexto",t],s,s)).a8("id",q.a),$async$Yv)
case 2:B.KV()
return A.k(null,v)}})
return A.l($async$Yv,v)},
N9(){var w=0,v=A.m(x.H)
var $async$N9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.KV()
w=2
return A.b(A.avN(),$async$N9)
case 2:B.KV()
return A.k(null,v)}})
return A.l($async$N9,v)},
L1(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$L1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=u.go8()
if(q==null||u.gr4()==null)throw A.y(A.aW("Entre na conta primeiro."))
t=q.gaP().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.e()
if(s==null)r=null
else{r=x.N
r=A.a7(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.cay("excluir-conta",r),$async$L1)
case 2:if(e.b>=400)throw A.y(A.aW("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.KV()
w=3
return A.b(q.gaP().tJ(C.Ts,C.wd),$async$L1)
case 3:B.KV()
return A.k(null,v)}})
return A.l($async$L1,v)},
a7A(d){return this.c1E(d)},
c1E(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a7A=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.go8()
l=s.gr4()
if(m==null||l==null)throw A.y(A.aW("Entre na conta primeiro."))
if(!d.gasn()||d.c!==D.Hx)throw A.y(A.aW("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.e()
w=6
return A.b(q.rs("cancelar-assinatura",A.a7(["action","cancelar-renovacao","plano",d.b,"email",B.e38(l.z)],x.N,x.T)),$async$a7A)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a2(k) instanceof A.wt)throw A.y(A.aW(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.Q(o)
q=J.E(q.h(o,"success"),!0)||J.E(q.h(o,"canceled"),!0)||J.E(q.h(o,"cancelled"),!0)||J.E(q.h(o,"status"),"canceled")||J.E(q.h(o,"status"),"cancelled")||J.E(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aW(y.d))
B.KV()
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a7A,v)}}
var z=a.updateTypes(["a3<F_?>()","a3<ns>()","ns()","ns(S<c,@>,c,wN)","a3<K<re>>(c)","re(S<c,@>)","p(re,re)","C(us)","c(us)"])
B.bSm.prototype={
$0(){var w=0,v=A.m(x.F),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a41(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aK8===t.b.a){$.bSc=r
$.eat=new A.aF(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+0}
B.bSn.prototype={
$0(){if($.aK9===this.a)$.bSd=$.aK9=null},
$S:12}
B.bSf.prototype={
$1(d){var w=d==null?null:C.b.p(J.a0(d))
return w==null?"":w},
$S:106}
B.bSe.prototype={
$1(d){return J.a0(d)},
$S:26}
B.bSg.prototype={
$0(){var w=0,v=A.m(x.n),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.BS(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aK8===t.c.a){$.bS7=s
$.eas=new A.aF(Date.now(),0,!1)
$.aK7=t.d}u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+1}
B.bSh.prototype={
$0(){if($.aK6===this.a)$.aK6=null},
$S:12}
B.bSa.prototype={
$0(){var w=this.a
return new B.ns(!0,w==null?null:w.at,D.hJ,"active",null,null)},
$S:z+2}
B.bS8.prototype={
b_X(d,e,f){var w=0,v=A.m(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).ar(0,e).a8("user_id",r.b.a).h9("status",f).iY("expires_at.is.null,expires_at.gt."+r.c).bh(0,"expires_at",!1).c0(1),$async$$3)
case 7:q=h
p=J.bA(q)?null:J.eE(q)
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
$3(d,e,f){return this.b_X(d,e,f)},
$S:1474}
B.bS9.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.Q(d),q=r.h(d,e)
q=q==null?u:J.a0(q)
w=r.h(d,"status")
w=w==null?u:J.a0(w)
v=r.h(d,t)==null?u:A.eu(J.a0(r.h(d,t)))
return new B.ns(!0,q,f,w,v,r.h(d,s)==null?u:A.eu(J.a0(r.h(d,s))))},
$S:z+3}
B.bSb.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bSj.prototype={
b_Z(d){var w=0,v=A.m(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).ar(0,"product_id, status, expires_at, created_at").a8("user_id",r.b.a).bh(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bI(q,new B.bSk(),x.s)
p=A.I(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.Gc
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_Z(d)},
$S:z+4}
B.bSk.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.Q(d),r=s.h(d,"product_id")
r=r==null?null:J.a0(r)
w=s.h(d,"status")
w=w==null?null:J.a0(w)
v=s.h(d,u)==null?null:A.eu(J.a0(s.h(d,u)))
if(s.h(d,t)!=null)A.eu(J.a0(s.h(d,t)))
return new B.re(r,w,v)},
$S:z+5}
B.bSl.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.dV(1970,1,1,0,0,0)
w=d.c
return v.ad(0,w==null?A.dV(1970,1,1,0,0,0):w)},
$S:z+6}
B.bSi.prototype={
b_Y(d){var w=0,v=A.m(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).ar(0,"user_id").a8("user_id",r.b.a).l_(0,C.k1),$async$$1)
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
$1(d){return this.b_Y(d)},
$S:1475}
B.bSo.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bSp.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.wN,A.eR)
v(A.T,[B.ns,B.F_,B.us,B.re,B.P3,B.KU])
v(A.c3,[B.bSm,B.bSn,B.bSg,B.bSh,B.bSa])
v(A.bD,[B.bSf,B.bSe,B.bS8,B.bS9,B.bSb,B.bSj,B.bSk,B.bSi,B.bSo,B.bSp])
w(B.bSl,A.cn)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.D
return{n:w("ns"),A:w("P3"),s:w("re"),g:w("o<a3<K<re>>>"),K:w("o<a3<p>>"),o:w("o<a3<S<c,@>?>>"),f:w("K<re>"),j:w("K<@>"),G:w("S<@,@>"),i:w("eU<us,c>"),W:w("+(F_?,C)"),N:w("c"),t:w("X<us>"),z:w("@"),S:w("p"),O:w("ns?"),h:w("S<c,@>?"),F:w("F_?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dma=new B.wN(7,"nenhuma")
D.Kx=new B.ns(!1,null,D.dma,null,null,null)
D.iw=new B.wN(4,"admin")
D.cdy=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.D("o<c>"))
D.Gc=w([],A.D("o<re>"))
D.cHH=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.D("o<@>"))
D.aFR=new B.us("faculdade","Estudante de Direito",C.co)
D.aFT=new B.us("oab","Rumo \xe0 OAB",C.cb)
D.aFS=new B.us("concurso","Concurseiro Jur\xeddico",C.eg)
D.aFQ=new B.us("advogado","Advogado(a)",C.ik)
D.afw=w([D.aFR,D.aFT,D.aFS,D.aFQ],A.D("o<us>"))
D.Hw=new B.wN(0,"play")
D.rX=new B.wN(1,"apple")
D.Hx=new B.wN(2,"asaas")
D.hJ=new B.wN(3,"vitalicio")
D.dm9=new B.wN(5,"perfil")
D.kZ=new B.wN(6,"trial")
D.dHa=new A.W(null,!1)})();(function staticFields(){$.aK8=null
$.bSc=null
$.eat=null
$.aK9=null
$.bSd=null
$.bS7=null
$.eas=null
$.aK6=null
$.aK7=null})()};
(a=>{a["zNZ+ZdzitCVNQbqQirkXiuMHtnA="]=a.current})($__dart_deferred_initializers__);