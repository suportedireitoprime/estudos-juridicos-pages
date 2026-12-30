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
KW(){$.aK7=$.aK6=$.e9C=$.bS3=$.bS9=$.aK9=$.e9D=$.bS8=$.aK8=null},
ene(d){if($.aK8===d)return
B.KW()
$.aK8=d},
wI:function wI(d,e){this.a=d
this.b=e},
nm:function nm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
EZ:function EZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
un:function un(d,e,f){this.a=d
this.b=e
this.c=f},
r9:function r9(d,e,f){this.a=d
this.b=e
this.c=f},
P3:function P3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h},
KV:function KV(){},
bSi:function bSi(d,e){this.a=d
this.b=e},
bSj:function bSj(d){this.a=d},
bSb:function bSb(){},
bSa:function bSa(){},
bSc:function bSc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSd:function bSd(d){this.a=d},
bS6:function bS6(d){this.a=d},
bS4:function bS4(d,e,f){this.a=d
this.b=e
this.c=f},
bS5:function bS5(){},
bS7:function bS7(){},
bSf:function bSf(d,e){this.a=d
this.b=e},
bSg:function bSg(){},
bSh:function bSh(){},
bSe:function bSe(d,e){this.a=d
this.b=e},
bSk:function bSk(d){this.a=d},
bSl:function bSl(){},
e2i(d){return C.b.p(d==null?"":d).toLowerCase()},
Dq(d,e,f,g){return B.faA(d,e,f,g)},
faA(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$Dq=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
r=null
w=r!=null?7:8
break
case 7:w=9
return A.b(r.$4$metodo$ocorridoEm$plano(d,e,f,g),$async$Dq)
case 9:w=1
break
case 8:n=$.b3().b
n===$&&A.e()
q=n
n=q.gaP().e.a
if((n==null?null:n.r)==null){w=1
break}n=f==null?null:f.d5().ce()
m=x.z
w=10
return A.b(q.h0("registrar_evento_funil_assinatura_estudos",A.a7(["p_evento",d,"p_plano",g,"p_metodo",e,"p_ocorrido_em",n],x.N,m),m).aB(0,C.p9),$async$Dq)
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
return A.l($async$Dq,v)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[243],B)
D=c[701]
E=c[322]
B.wI.prototype={
P(){return"OrigemAssinatura."+this.b}}
B.nm.prototype={
gUa(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year")},
gaXf(){var w,v=this.b
if(v==null)v=""
w=v.toLowerCase()
return C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month")},
gasc(){var w,v=this,u=v.d,t=C.b.p(u==null?"":u).toLowerCase(),s=t==="cancel_at_period_end"||t==="canceled"||t==="cancelled"
if(v.a)u=v.gUa()||v.gaXf()
else u=!1
w=!1
if(u)if(!s){u=v.c
u=u===D.Hq||u===D.Hp||u===D.t0}else u=w
else u=w
return u},
gaq(){var w,v,u="Premium Anual"
if(!this.a)return"Gratuito"
w=this.c
if(w===D.hL)return"Premium Vital\xedcio"
if(w===D.iy)return u
if(w===D.l1)return"Premium (teste de 3 dias)"
w=this.b
if(w==null)w=""
v=w.toLowerCase()
if(C.b.k(v,"anual")||C.b.k(v,"year"))return u
if(C.b.k(v,"mensal")||C.b.k(v,"month"))return"Premium Mensal"
return"Premium"},
gc5W(){var w,v,u
if(!this.a)return"Acesso limitado, 3 usos/m\xeas em recursos premium."
w=this.c
if(w===D.hL)return"Acesso Premium sem renova\xe7\xe3o, para sempre."
if(w===D.iy)return"Premium liberado para a conta administrativa."
if(w===D.l1)return"Teste gratuito de 3 dias ativo nesta conta."
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year"))return"Renova\xe7\xe3o anual via "+B.aEY(w)+"."
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"Renova\xe7\xe3o mensal via "+B.aEY(w)+"."
return"Ativa via "+B.aEY(w)+"."},
gaZs(d){var w,v,u
if(!this.a)return"FREE"
w=this.c
if(w===D.hL)return"VITAL\xcdCIO"
if(w===D.l1)return"TESTE"
v=this.b
if(v==null)v=""
u=v.toLowerCase()
if(C.b.k(u,"anual")||C.b.k(u,"year")||w===D.iy)return"ANUAL"
if(C.b.k(u,"mensal")||C.b.k(u,"month"))return"MENSAL"
return"PRO"}}
B.EZ.prototype={
gFB(){var w=C.b.p(this.c)
return w.length!==0?w:C.c.gN(this.b.split("@"))},
gask(){switch(this.f){case"google":var w="Conta Google"
break
case"apple":w="Conta Apple"
break
default:w="E-mail e senha"
break}return w}}
B.un.prototype={}
B.r9.prototype={
gaq(){var w=this.a,v=w==null,u=v?"":w,t=u.toLowerCase()
if(C.b.k(t,"anual")||C.b.k(t,"year"))return"Premium Anual"
if(C.b.k(t,"mensal")||C.b.k(t,"month"))return"Premium Mensal"
if(C.b.k(t,"vital"))return"Premium Vital\xedcio"
return v?"Premium":"Premium ("+w+")"},
gb4y(){var w,v=this.b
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
B.KV.prototype={
goa(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
gr6(){var w=this.goa()
if(w==null)w=null
else{w=w.gaP().e.a
w=w==null?null:w.r}return w},
rF(){var w,v,u,t,s=this.gr6()
if(this.goa()==null||s==null)return A.dl(null,x.F)
w=s.a
B.ene(w)
if($.bS8!=null){v=$.e9D
v=v!=null&&new A.aD(Date.now(),0,!1).c7(v).a<45e6}else v=!1
if(v)return A.dl($.bS8,x.F)
u=$.aK9
if(u!=null&&$.bS9===w)return u
t=$.aK9=new B.bSi(this,s).$0()
$.bS9=w
A.Px(t.eQ(new B.bSj(t)),x.F)
return t},
a4_(){var w=0,v=A.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$a4_=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.goa()
a7=r.gr6()
if(a6==null||a7==null){u=D.dFt
w=1
break}q=null
o=0
case 3:if(!(o<7)){w=5
break}p=D.cds[o]
t=7
w=10
return A.b(a6.a1("profiles").av(0,p).a8("id",a7.a).ej(),$async$a4_)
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
if(m==null)m=C.bJ
l=new B.bSb()
k=q
if(J.am(l.$1(k==null?null:J.r(k,"display_name")))!==0){k=q
j=l.$1(k==null?null:J.r(k,"display_name"))}else{k=q
if(J.am(l.$1(k==null?null:J.r(k,"nome")))!==0){k=q
k=l.$1(k==null?null:J.r(k,"nome"))
j=k}else{k=J.Q(m)
k=J.am(l.$1(k.h(m,"display_name")))!==0?l.$1(k.h(m,"display_name")):l.$1(k.h(m,"full_name"))
j=k}}k=q
if(J.am(l.$1(k==null?null:J.r(k,"avatar_url")))!==0){k=q
i=l.$1(k==null?null:J.r(k,"avatar_url"))}else{k=J.Q(m)
i=J.am(l.$1(k.h(m,"avatar_url")))!==0?l.$1(k.h(m,"avatar_url")):l.$1(k.h(m,"picture"))}k=q
h=k==null?null:J.r(k,"perfil_tipos")
k=a7.z
if(k==null){k=q
k=l.$1(k==null?null:J.r(k,"email"))}g=i.length===0?null:i
f=a7.Q
f=f==null?null:f.length!==0
if(f===!0)f=a7.Q
else{f=J.Q(m)
f=J.am(l.$1(f.h(m,"phone")))===0?null:l.$1(f.h(m,"phone"))}e=J.r(a7.b,"provider")
e=e==null?null:J.a_(e)
if(e==null)e="email"
d=a7.ax
a0=A.em(a7.as)
if(a7.ch==null)a1=null
else{a1=a7.ch
a1.toString
a1=A.em(a1)}if(x.j.b(h)){a2=J.bI(h,new B.bSa(),x.N)
a2=A.I(a2,a2.$ti.i("at.E"))}else a2=C.t
a3=q
if(J.am(l.$1(a3==null?null:J.r(a3,"perfil_contexto")))===0)a3=null
else{a3=q
a3=l.$1(a3==null?null:J.r(a3,"perfil_contexto"))}a4=q
if(J.am(l.$1(a4==null?null:J.r(a4,"categoria_perfil")))!==0){a4=q
l.$1(a4==null?null:J.r(a4,"categoria_perfil"))}a4=q
a4=A.e5m(a4==null?null:J.r(a4,"is_premium"))
a5=q
if(J.am(l.$1(a5==null?null:J.r(a5,"plano")))===0)l=null
else{a5=q
l=l.$1(a5==null?null:J.r(a5,"plano"))}u=new A.W(new B.EZ(k,j,g,f,e,d!=null,a0,a1,a2,a3,a4,l),q!=null)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4_,v)},
Ul(d){var w,v,u,t,s,r,q,p=this.gr6()
if(this.goa()==null||p==null)return A.dl(D.Kr,x.n)
w=p.a
B.ene(w)
v=d==null
u=v?null:d.b
if(u==null)u=""
t=v?null:d.at
if(t==null)t=""
v=v?null:d.as
s=w+"|"+u+"|"+t+"|"+(v===!0)
w=!1
if($.bS3!=null)if($.aK7===s){w=$.e9C
w=w!=null&&new A.aD(Date.now(),0,!1).c7(w).a<45e6}if(w)return A.dl($.bS3,x.n)
r=$.aK6
if(r!=null&&$.aK7===s)return r
q=$.aK6=new B.bSc(this,d,p,s).$0()
$.aK7=s
A.Px(q.eQ(new B.bSd(q)),x.n)
return q},
BV(d){return this.bin(d)},
bin(a6){var w=0,v=A.m(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$BV=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)A:switch(w){case 0:a3=r.goa()
a4=r.gr6()
if(a3==null||a4==null){u=D.Kr
w=1
break}if(!A.ud(a4.z))o=A.ud(a6==null?null:a6.b)
else o=!0
if(o){q=new A.aD(Date.now(),0,!1)
u=new B.nm(!0,"anual",D.iy,"SUBSCRIPTION_STATE_ACTIVE",A.dE(A.cP(q)+1,A.cK(q),A.dm(q),0,0,0),q)
w=1
break}o=a6==null
n=o?null:a6.at
if(n==null)n=""
m=C.b.k(n.toLowerCase(),"vital")
q=new A.aD(Date.now(),0,!1).d5().ce()
l=new B.bS4(a3,a4,q)
k=new B.bS5()
p=E.bc
t=4
w=7
return A.b(a3.a1("assinaturas").av(0,"plano, status, expires_at").a8("user_id",a4.a).hy("status",D.cHC).jb("expires_at.is.null,expires_at.gt."+A.n(q)).bi(0,"expires_at",!1).c4(10),$async$BV)
case 7:p=a8
t=2
w=6
break
case 4:t=3
a5=s.pop()
p=E.bc
w=6
break
case 3:w=2
break
case 6:i=new B.bS7()
for(n=J.af(p);n.t();){h=n.gC(n)
g=J.Q(h)
f=g.h(h,"plano")
f=f==null?null:J.a_(f)
if(f==null)f=""
g=g.h(h,"status")
g=g==null?null:J.a_(g)
if(g==null)g=""
if(i.$1(f.toLowerCase())&&g.toLowerCase()!=="cancel_at_period_end"){u=k.$3(h,"plano",D.Hq)
w=1
break A}}if(m){u=new B.bS6(a6).$0()
w=1
break}w=8
return A.b(A.e_(A.a([l.$3("play_subscriptions","product_id, status, expires_at",C.Ft),l.$3("apple_subscriptions","product_id, status, expires_at, start_time",C.FM)],x.o),!1,x.h),$async$BV)
case 8:e=a8
n=J.Q(e)
d=n.h(e,0)
if(d!=null){u=k.$3(d,"product_id",D.Hp)
w=1
break}a0=n.h(e,1)
if(a0!=null){u=k.$3(a0,"product_id",D.t0)
w=1
break}for(n=J.af(p);n.t();){h=n.gC(n)
g=J.Q(h)
f=g.h(h,"plano")
f=f==null?null:J.a_(f)
if(f==null)f=""
if(A.dg(f.toLowerCase(),"vital",0)){o=g.h(h,"plano")
o=o==null?null:J.a_(o)
h=g.h(h,"status")
u=new B.nm(!0,o,D.hL,h==null?null:J.a_(h),null,null)
w=1
break A}}if(J.c_(p)){u=k.$3(J.ek(p),"plano",D.Hq)
w=1
break}n=o?null:a6.as
if(n!==!0)n=A.eeb(o?null:a6.at)
else n=!0
if(n){u=new B.nm(!0,o?null:a6.at,D.dku,"active",null,null)
w=1
break}w=9
return A.b(r.a63(a4.a),$async$BV)
case 9:a1=a8
if(a1!=null){u=a1
w=1
break}w=10
return A.b(r.a62(a4.a),$async$BV)
case 10:a2=a8
if(a2!=null){u=a2
w=1
break}u=D.Kr
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BV,v)},
a63(d){return this.bX5(d)},
bX5(d){var w=0,v=A.m(x.O),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a63=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=r.goa()
if(k==null){u=null
w=1
break}t=4
w=7
return A.b(k.a1("assinatura_trials_estudos").av(0,"plano_codigo, status, iniciado_em, expira_em").a8("user_id",d).ej().aB(0,C.pa),$async$a63)
case 7:q=f
if(q==null){u=null
w=1
break}m=J.r(q,"status")
m=m==null?null:J.a_(m)
if(m==null)m=""
p=m.toLowerCase()
m=J.r(q,"expira_em")
m=m==null?null:J.a_(m)
o=A.em(m==null?"":m)
if(!J.E(p,"ativo")||o==null||!o.hR(new A.aD(Date.now(),0,!1))){u=null
w=1
break}m=J.r(q,"iniciado_em")
m=m==null?null:J.a_(m)
n=A.em(m==null?"":m)
B.Dq("iniciou_teste",null,n,"trial_3_dias")
m=J.r(q,"plano_codigo")
m=m==null?null:J.a_(m)
if(m==null)m="trial_3_dias"
u=new B.nm(!0,m,D.l1,"active",o,n)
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
return A.l($async$a63,v)},
a62(d){return this.bX4(d)},
bX4(a0){var w=0,v=A.m(x.O),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a62=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a62)
case 7:r=a2
for(l=["vacatio:trial:v2:"+a0],k=l.length,j=x.G,i=0;i<k;++i){q=l[i]
p=A.bh(J.r(r.a,q))
if(p==null)continue
o=C.R.bw(0,p,null)
if(!j.b(o))continue
h=J.r(o,"expiresAt")
h=h==null?null:J.a_(h)
n=A.em(h==null?"":h)
if(n!=null){h=n
g=new A.aD(Date.now(),0,!1)
f=h.a
if(f<=g.gdO())h=f===g.gdO()&&h.b>g.giA()
else h=!0
h=!h}else h=!0
if(h)continue
l=J.r(o,"startedAt")
l=l==null?null:J.a_(l)
m=A.em(l==null?"":l)
B.Dq("iniciou_teste",null,m,"trial_3_dias")
u=new B.nm(!0,"trial_3_dias",D.l1,"active",n,m)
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
return A.l($async$a62,v)},
a9F(){var w=0,v=A.m(x.f),u,t=this,s,r,q,p,o
var $async$a9F=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.goa()
o=t.gr6()
if(p==null||o==null){u=D.G7
w=1
break}s=new B.bSf(p,o)
w=3
return A.b(A.e_(A.a([s.$1("play_subscriptions"),s.$1("apple_subscriptions")],x.g),!1,x.f),$async$a9F)
case 3:r=e
s=J.Q(r)
q=A.I(s.h(r,0),x.s)
C.c.v(q,s.h(r,1))
C.c.bg(q,new B.bSh())
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9F,v)},
a8R(d,e){return this.c6Z(d,e)},
c6Z(d,e){var w=0,v=A.m(x.A),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$a8R=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=t.goa()
k=t.gr6()
j=d.f
if(j==null)j=e==null?null:e.w
s=j==null?1:C.m.af(new A.aD(Date.now(),0,!1).c7(j).a,864e8)
if(l==null||k==null){u=new B.P3(s<1?1:s,0,0,0,0)
w=1
break}r=new B.bSe(l,k)
w=3
return A.b(A.e_(A.a([r.$1("artigos_visualizacoes"),r.$1("user_activity_log"),r.$1("artigos_anotacoes"),r.$1("artigos_grifos"),r.$1("artigos_favoritos")],x.K),!1,x.S),$async$a8R)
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
return A.l($async$a8R,v)},
rX(d){return this.b1I(d)},
b1I(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$rX=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.goa()
q=u.gr6()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=C.b.p(d)
if(t.length===0)throw A.y(A.aX("Informe seu nome."))
s=x.N
w=2
return A.b(r.gaP().B_(A.aLq(A.a7(["display_name",t],s,s),null)),$async$rX)
case 2:s=x.z
w=3
return A.b(r.a1("profiles").dt(0,A.a7(["display_name",t],s,s)).a8("id",q.a),$async$rX)
case 3:B.KW()
return A.k(null,v)}})
return A.l($async$rX,v)},
Go(d,e){return this.b1E(d,e)},
b1E(d,e){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Go=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=t.goa()
i=t.gr6()
if(j==null||i==null)throw A.y(A.aX("Entre na conta primeiro."))
s=d.length
if(s===0||s>5242880)throw A.y(A.aX("Escolha uma imagem de ate 5 MB."))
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
return A.b(o.a1("avatars").acT(p,new Uint8Array(A.jf(d)),new A.aB1(!0,s)),$async$Go)
case 3:o=o.a1("avatars")
n=o.aEN(p)
m="object"
l=A.di(o.a+"/"+m+"/public/"+n,0,null)
k=l.q(0)
s=x.z
w=4
return A.b(j.a1("profiles").dt(0,A.a7(["avatar_url",k],s,s)).a8("id",q),$async$Go)
case 4:q=x.N
w=5
return A.b(j.gaP().B_(A.aLq(A.a7(["avatar_url",k],q,q),null)),$async$Go)
case 5:B.KW()
u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Go,v)},
Yx(d){return this.b1A(d)},
b1A(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Yx=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=u.goa()
q=u.gr6()
if(r==null||q==null)throw A.y(A.aX("Entre na conta primeiro."))
t=new A.eV(new A.X(D.afs,new B.bSk(d),x.t),new B.bSl(),x.i).a5(0," + ")
s=x.z
w=2
return A.b(r.a1("profiles").dt(0,A.a7(["perfil_tipos",d,"perfil_contexto",t],s,s)).a8("id",q.a),$async$Yx)
case 2:B.KW()
return A.k(null,v)}})
return A.l($async$Yx,v)},
N9(){var w=0,v=A.m(x.H)
var $async$N9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.KW()
w=2
return A.b(A.avM(),$async$N9)
case 2:B.KW()
return A.k(null,v)}})
return A.l($async$N9,v)},
L1(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$L1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=u.goa()
if(q==null||u.gr6()==null)throw A.y(A.aX("Entre na conta primeiro."))
t=q.gaP().e.a
s=t==null?null:t.c
t=q.ax
t===$&&A.e()
if(s==null)r=null
else{r=x.N
r=A.a7(["Authorization","Bearer "+s],r,r)}w=2
return A.b(t.cac("excluir-conta",r),$async$L1)
case 2:if(e.b>=400)throw A.y(A.aX("A exclus\xe3o n\xe3o foi conclu\xedda pelo servidor."))
B.KW()
w=3
return A.b(q.gaP().tN(C.Tm,C.wd),$async$L1)
case 3:B.KW()
return A.k(null,v)}})
return A.l($async$L1,v)},
a7w(d){return this.c1i(d)},
c1i(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a7w=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:m=s.goa()
l=s.gr6()
if(m==null||l==null)throw A.y(A.aX("Entre na conta primeiro."))
if(!d.gasc()||d.c!==D.Hq)throw A.y(A.aX("Este acesso n\xe3o tem cobran\xe7a recorrente para cancelar."))
r=null
u=3
q=m.ax
q===$&&A.e()
w=6
return A.b(q.ru("cancelar-assinatura",A.a7(["action","cancelar-renovacao","plano",d.b,"email",B.e2i(l.z)],x.N,x.T)),$async$a7w)
case 6:r=f
u=1
w=5
break
case 3:u=2
k=t.pop()
if(A.a2(k) instanceof A.wo)throw A.y(A.aX(y.d))
else throw k
w=5
break
case 2:w=1
break
case 5:o=r.a
n=!1
if(r.b<400)if(x.G.b(o)){q=J.Q(o)
q=J.E(q.h(o,"success"),!0)||J.E(q.h(o,"canceled"),!0)||J.E(q.h(o,"cancelled"),!0)||J.E(q.h(o,"status"),"canceled")||J.E(q.h(o,"status"),"cancelled")||J.E(q.h(o,"status"),"cancel_at_period_end")
n=q}if(!n)throw A.y(A.aX(y.d))
B.KW()
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a7w,v)}}
var z=a.updateTypes(["a6<EZ?>()","a6<nm>()","nm()","nm(U<c,@>,c,wI)","a6<L<r9>>(c)","r9(U<c,@>)","p(r9,r9)","C(un)","c(un)"])
B.bSi.prototype={
$0(){var w=0,v=A.m(x.F),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.a4_(),$async$$0)
case 3:s=e
r=s.a
if(s.b&&r!=null&&$.aK8===t.b.a){$.bS8=r
$.e9D=new A.aD(Date.now(),0,!1)}u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+0}
B.bSj.prototype={
$0(){if($.aK9===this.a)$.bS9=$.aK9=null},
$S:12}
B.bSb.prototype={
$1(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
$S:103}
B.bSa.prototype={
$1(d){return J.a_(d)},
$S:25}
B.bSc.prototype={
$0(){var w=0,v=A.m(x.n),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a.BV(t.b),$async$$0)
case 3:s=e
if(s.a&&$.aK8===t.c.a){$.bS3=s
$.e9C=new A.aD(Date.now(),0,!1)
$.aK7=t.d}u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+1}
B.bSd.prototype={
$0(){if($.aK6===this.a)$.aK6=null},
$S:12}
B.bS6.prototype={
$0(){var w=this.a
return new B.nm(!0,w==null?null:w.at,D.hL,"active",null,null)},
$S:z+2}
B.bS4.prototype={
b_J(d,e,f){var w=0,v=A.m(x.h),u,t=2,s=[],r=this,q,p,o,n
var $async$$3=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).av(0,e).a8("user_id",r.b.a).hy("status",f).jb("expires_at.is.null,expires_at.gt."+r.c).bi(0,"expires_at",!1).c4(1),$async$$3)
case 7:q=h
p=J.bB(q)?null:J.ek(q)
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
$3(d,e,f){return this.b_J(d,e,f)},
$S:1465}
B.bS5.prototype={
$3(d,e,f){var w,v,u=null,t="expires_at",s="start_time",r=J.Q(d),q=r.h(d,e)
q=q==null?u:J.a_(q)
w=r.h(d,"status")
w=w==null?u:J.a_(w)
v=r.h(d,t)==null?u:A.em(J.a_(r.h(d,t)))
return new B.nm(!0,q,f,w,v,r.h(d,s)==null?u:A.em(J.a_(r.h(d,s))))},
$S:z+3}
B.bS7.prototype={
$1(d){var w
if(!C.b.k(d,"vital"))w=C.b.k(d,"mensal")||C.b.k(d,"monthly")||C.b.k(d,"month")||C.b.k(d,"anual")||C.b.k(d,"annual")||C.b.k(d,"year")
else w=!1
return w},
$S:1}
B.bSf.prototype={
b_L(d){var w=0,v=A.m(x.f),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).av(0,"product_id, status, expires_at, created_at").a8("user_id",r.b.a).bi(0,"expires_at",!1),$async$$1)
case 7:q=f
p=J.bI(q,new B.bSg(),x.s)
p=A.I(p,p.$ti.i("at.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=D.G7
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_L(d)},
$S:z+4}
B.bSg.prototype={
$1(d){var w,v,u="expires_at",t="created_at",s=J.Q(d),r=s.h(d,"product_id")
r=r==null?null:J.a_(r)
w=s.h(d,"status")
w=w==null?null:J.a_(w)
v=s.h(d,u)==null?null:A.em(J.a_(s.h(d,u)))
if(s.h(d,t)!=null)A.em(J.a_(s.h(d,t)))
return new B.r9(r,w,v)},
$S:z+5}
B.bSh.prototype={
$2(d,e){var w,v=e.c
if(v==null)v=A.dE(1970,1,1,0,0,0)
w=d.c
return v.ac(0,w==null?A.dE(1970,1,1,0,0,0):w)},
$S:z+6}
B.bSe.prototype={
b_K(d){var w=0,v=A.m(x.S),u,t=2,s=[],r=this,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.a.a1(d).av(0,"user_id").a8("user_id",r.b.a).l0(0,C.k5),$async$$1)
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
$1(d){return this.b_K(d)},
$S:1466}
B.bSk.prototype={
$1(d){return C.c.k(this.a,d.a)},
$S:z+7}
B.bSl.prototype={
$1(d){return d.b},
$S:z+8};(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.wI,A.eR)
v(A.S,[B.nm,B.EZ,B.un,B.r9,B.P3,B.KV])
v(A.c3,[B.bSi,B.bSj,B.bSc,B.bSd,B.bS6])
v(A.bA,[B.bSb,B.bSa,B.bS4,B.bS5,B.bS7,B.bSf,B.bSg,B.bSe,B.bSk,B.bSl])
w(B.bSh,A.cj)})()
var y={d:"O cancelamento ainda n\xe3o foi confirmado pelo servidor. Nenhuma altera\xe7\xe3o foi feita. Fale com o suporte."}
var x=(function rtii(){var w=A.D
return{n:w("nm"),A:w("P3"),s:w("r9"),g:w("o<a6<L<r9>>>"),K:w("o<a6<p>>"),o:w("o<a6<U<c,@>?>>"),f:w("L<r9>"),j:w("L<@>"),G:w("U<@,@>"),i:w("eV<un,c>"),W:w("+(EZ?,C)"),N:w("c"),t:w("X<un>"),z:w("@"),S:w("p"),O:w("nm?"),h:w("U<c,@>?"),F:w("EZ?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dkv=new B.wI(7,"nenhuma")
D.Kr=new B.nm(!1,null,D.dkv,null,null,null)
D.iy=new B.wI(4,"admin")
D.cds=w(["display_name, nome, email, categoria_perfil, is_premium, plano, perfil_tipos, perfil_contexto, avatar_url","display_name, nome, email, categoria_perfil, is_premium, plano","email, is_premium, plano","is_premium, plano","is_premium","plano","email"],A.D("o<c>"))
D.G7=w([],A.D("o<r9>"))
D.cHC=w(["cancel_at_period_end","ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],A.D("o<@>"))
D.aFH=new B.un("faculdade","Estudante de Direito",C.co)
D.aFJ=new B.un("oab","Rumo \xe0 OAB",C.cb)
D.aFI=new B.un("concurso","Concurseiro Jur\xeddico",C.eg)
D.aFG=new B.un("advogado","Advogado(a)",C.il)
D.afs=w([D.aFH,D.aFJ,D.aFI,D.aFG],A.D("o<un>"))
D.Hp=new B.wI(0,"play")
D.t0=new B.wI(1,"apple")
D.Hq=new B.wI(2,"asaas")
D.hL=new B.wI(3,"vitalicio")
D.dku=new B.wI(5,"perfil")
D.l1=new B.wI(6,"trial")
D.dFt=new A.W(null,!1)})();(function staticFields(){$.aK8=null
$.bS8=null
$.e9D=null
$.aK9=null
$.bS9=null
$.bS3=null
$.e9C=null
$.aK6=null
$.aK7=null})()};
(a=>{a["akmURMCzwOFfKUXWvHjHpaFrk7M="]=a.current})($__dart_deferred_initializers__);