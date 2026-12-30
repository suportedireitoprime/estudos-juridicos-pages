((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,B={
eKO(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.iy(o.a(d.h(0,q)),!0,y.z):C.d8,m=n.length,l=y.G,k=0
for(;;){if(!(k<n.length)){x=""
w=""
break}v=n[k]
if(l.b(v)){u=J.Q(v)
t=u.h(v,"text")
if(A.n(t==null?"":t).length===0){u=u.h(v,p)
u=A.n(u==null?"":u).length!==0}else u=!0}else u=!1
if(u){m=J.Q(v)
l=m.h(v,"anotacao")
if(l==null)l=m.h(v,"annotation")
if(l==null)l=m.h(v,"note")
s=C.b.p(A.n(l==null?"":l))
r=o.b(m.h(v,"tags"))?J.bI(o.a(m.h(v,"tags")),new B.bsY(),y.N).a5(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a5(o," \xb7 ")
o=m.h(v,"color")
if(o==null)o=m.h(v,"cor")
w=A.n(o==null?"":o)
break}n.length===m||(0,A.K)(n);++k}o=d.h(0,"id")
o=A.n(o==null?"":o)
m=d.h(0,"tabela_codigo")
m=A.n(m==null?"":m)
l=d.h(0,"numero_artigo")
l=A.n(l==null?"":l)
u=d.h(0,"updated_at")
u=A.em(A.n(u==null?"":u))
return new B.iX(C.oo,o,m,l,x,w,n,u==null?new A.aD(Date.now(),0,!1):u)},
Ah(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lM(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
evH(d){var x,w,v,u,t=A.ar(y.N),s=A.a([],y.A),r=y.F,q=A.I(d,r)
C.c.bg(q,new B.dZe())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.K)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.bV(s,0,A.cv(60,"count",y.S),r).bx(0)},
boa(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a57(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p
var $async$a57=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=B.Ah(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bm(new B.dUO(p),null,y.z)
A.ag(d,!1).al(u)
x=1
break}x=3
return A.b(I.btL(p),$async$a57)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dUQ()
r=s.$1(u)
u=J.af(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.E(s.$1(q.a),r))break}if(q==null){u=A.bm(new B.dUP(p),null,y.z)
A.ag(d,!1).al(u)
x=1
break}H.avJ(p,q)
G.Vh(d,p,q,t)
case 1:return A.k(v,w)}})
return A.l($async$a57,w)},
iX:function iX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bsY:function bsY(){},
dZe:function dZe(){},
Pp:function Pp(){},
bo9:function bo9(){},
bob:function bob(d,e){this.a=d
this.b=e},
boc:function boc(d,e){this.a=d
this.b=e},
bod:function bod(d,e){this.a=d
this.b=e},
boe:function boe(d){this.a=d},
bof:function bof(){},
bog:function bog(d){this.a=d},
boh:function boh(){},
bo7:function bo7(d){this.a=d},
bo8:function bo8(d){this.a=d},
dUO:function dUO(d){this.a=d},
dUQ:function dUQ(){},
dUP:function dUP(d){this.a=d}},E,H,I,D,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[257]
B=a.updateHolder(c[118],B)
E=c[948]
H=c[184]
I=c[244]
D=c[292]
F=c[280]
K=c[279]
B.iX.prototype={
as_(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
switch(t.a.a){case 0:x=A.J(y.N,y.z)
w=t.b
if(w.length!==0)x.n(0,"id",w)
x.n(0,"user_id",d)
w=t.c
x.n(0,s,w)
v=t.d
x.n(0,r,v)
u=t.e
x.n(0,"conteudo_preview",u.length===0?null:u)
x.n(0,q,w+"::"+v)
break
case 1:x=A.J(y.N,y.z)
w=t.b
if(w.length!==0)x.n(0,"id",w)
x.n(0,"user_id",d)
w=t.c
x.n(0,s,w)
v=t.d
x.n(0,r,v)
x.n(0,q,w+"::"+v)
x.n(0,"highlights",t.r)
x.n(0,"updated_at",t.w.d5().ce())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a7(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.d5().ce()],y.N,y.z)
break
default:x=null}return x}}
B.Pp.prototype={
ga3y(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
ganI(){var x=this.ga3y()
if(x==null)x=null
else{x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
IV(d){return this.bGw(d)},
bGw(b5){var x=0,w=A.m(y.f),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$IV=A.i(function(b7,b8){if(b7===1)return A.j(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bi(),$async$IV)
case 3:b2=b8
b3=new A.aD(Date.now(),0,!1)
case 4:switch(b5.a){case 0:x=6
break
case 1:x=7
break
case 2:x=8
break
default:x=5
break}break
case 6:k=A.a([],y.A)
b4=J
x=9
return A.b(D.ng("favoritos",b2,null),$async$IV)
case 9:n=b4.af(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lM(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.R(j,e)){i=C.b.aw(j,e.length)
k.push(new B.iX(b5,"",f.r,C.b.p(A.a4(i,"Art.","")),"","",C.d8,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.df(j),h=y.N,d=A.hq(i.gcb(j),h),d=A.cc(d,d.r,A.N(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.G,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.R(a6,"grifo_")||A.je(i.h(j,a6))!==!0)continue
a7=C.b.aw(a6,6)
a8=C.b.mX(a7,"_Art.")
if(a8<=0)continue
u=[A.a7(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bh(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.R.bw(0,s,null)
if(a2.b(r)&&J.c_(r)){u=A.iy(r,!0,a4)
q=J.ek(u)
if(a3.b(q)){a6=J.r(q,"anotacao")
if(a6==null)a6=J.r(q,"annotation")
p=C.b.p(A.n(a6==null?"":a6))
o=a2.b(J.r(q,"tags"))?J.bI(a2.a(J.r(q,"tags")),new B.bo9(),h).a5(0," "):""
a6=J.r(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.am(p)!==0)J.b6(n,p)
if(J.am(o)!==0)J.b6(n,o)
t=J.NM(n," \xb7 ")}}}catch(b6){m=A.a2(b6)
l=A.ak(b6)}k.push(new B.iX(b5,"",C.b.Z(a7,0,a8),C.b.p(C.b.aw(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lM(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.ng("recentes_"+f.d,b2,null),$async$IV)
case 15:b0=b8
for(i=J.Q(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iX(b5,"",h,C.b.p(A.a4(d,"Art.","")),"","",C.d8,b3.eR(0-6e7*b1)))}case 13:n.length===j||(0,A.K)(n),++g
x=12
break
case 14:v=B.evH(k)
x=1
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$IV,w)},
l8(d){return this.cb2(d)},
cb2(b4){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$l8=A.i(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.IV(b4),$async$l8)
case 3:b0=b6
b1=s.ga3y()
b2=s.ganI()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.on?8:10
break
case 8:x=11
return A.b(A.h9(new B.bob(b1,b2),null,1000),$async$l8)
case 11:r=b6
x=9
break
case 10:x=b4===C.oo?12:14
break
case 12:x=15
return A.b(A.h9(new B.boc(b1,b2),null,1000),$async$l8)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(A.h9(new B.bod(b1,b2),150,1000),$async$l8)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(g=J.af(r),f=b4.a,e=y.N,d=y.z;g.t();){p=g.gC(g)
o=null
switch(f){case 0:a0=A.bQ(p,e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.em(A.n(a0==null?"":a0))
o=new B.iX(C.on,a1,a2,a3,a4,"",C.d8,a0==null?new A.aD(Date.now(),0,!1):a0)
break
case 1:o=B.eKO(A.bQ(p,e,d))
break
case 2:a0=A.bQ(p,e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.em(A.n(a0==null?"":a0))
o=new B.iX(C.mZ,"",a1,a2,"","",C.d8,a0==null?new A.aD(Date.now(),0,!1):a0)
break}J.b6(q,o)}q=q
o=A.a3(q).i("X<1>")
a5=A.I(new A.X(q,new B.boe(b4),o),o.i("M.E"))
n=a5
q=n
m=new A.ab(q,new B.bof(),A.a3(q).i("ab<1,c>")).dj(0)
q=J.bN(b0,new B.bog(m))
a6=A.I(q,q.$ti.i("M.E"))
l=a6
q=b4===C.mZ
x=!q&&J.am(l)!==0?17:18
break
case 17:o=b1.a1(B.boa(b4))
k=A.a([],y.t)
for(g=l,f=g.length,a7=0;a7<g.length;g.length===f||(0,A.K)(g),++a7){j=g[a7]
J.b6(k,j.as_(b2))}x=19
return A.b(o.G9(k,!0,"user_id,tabela_codigo,numero_artigo"),$async$l8)
case 19:case 18:o=A.I(n,y.F)
i=o
J.e0(i,l)
a8=i
J.vY(a8,new B.boh())
h=a8
q=q?B.evH(h):h
v=q
x=1
break
u=2
x=7
break
case 5:u=4
b3=t.pop()
v=b0
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$l8,w)},
pk(d,e){return this.bts(d,e)},
bts(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$pk=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bi(),$async$pk)
case 3:o=g
n=d.c
m=B.Ah(n)
case 4:switch(d.a.a){case 0:x=6
break
case 1:x=7
break
case 2:x=8
break
default:x=5
break}break
case 6:if(m==null){x=1
break}u=m.a+"-Art. "+d.d
l=J
x=9
return A.b(D.ng("favoritos",o,null),$async$pk)
case 9:t=l.uj(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.I(t,A.N(t).c)
x=10
return A.b(F.Ag("favoritos",n,o,null),$async$pk)
case 10:x=11
return A.b(K.NF("favoritos_excluidos_v1",u,!e),$async$pk)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aN("Bool",s,!0),$async$pk)
case 15:x=13
break
case 14:x=16
return A.b(o.H(0,s),$async$pk)
case 16:case 13:x=5
break
case 8:if(m!=null){n=d.d
n=n.length===0||n.toUpperCase()==="CAPA"}else n=!0
if(n){x=1
break}s="recentes_"+m.d
x=17
return A.b(D.ng(s,o,null),$async$pk)
case 17:t=g
r="Art. "+d.d
n=J.d0(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.eq(t,new B.bo7(r)))
p=A.bV(q,0,A.cv(10,"count",y.S),y.N).bx(0)}else{n=n.eq(t,new B.bo8(r))
p=A.I(n,n.$ti.i("M.E"))}x=18
return A.b(F.Ag(s,p,o,null),$async$pk)
case 18:x=5
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$pk,w)},
rr(d){return this.c74(d)},
c74(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$rr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!1),$async$rr)
case 3:t=u.ga3y()
s=u.ganI()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.mZ
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a1(B.boa(p)).hv(0).a8("user_id",s).a8("id",r),$async$rr)
case 7:x=5
break
case 6:r=t.a1(B.boa(p)).hv(0).a8("user_id",s).a8("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.a8("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$rr)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$rr,w)},
Mq(d){return this.chj(d)},
chj(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$Mq=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!0),$async$Mq)
case 3:t=u.ga3y()
s=u.ganI()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.mZ?4:6
break
case 4:x=7
return A.b(t.a1("artigos_visualizacoes").eP(0,d.as_(s)),$async$Mq)
case 7:x=5
break
case 6:x=8
return A.b(t.a1(B.boa(r)).hD(d.as_(s),"user_id,tabela_codigo,numero_artigo"),$async$Mq)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$Mq,w)}}
var z=a.updateTypes(["p(iX,iX)","C(iX)","c(iX)"])
B.bsY.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.dZe.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+0}
B.bo9.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.bob.prototype={
$2(d,e){return this.a.a1("artigos_favoritos").av(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").a8("user_id",this.b).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.boc.prototype={
$2(d,e){return this.a.a1("artigos_grifos").av(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").a8("user_id",this.b).bi(0,"updated_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.bod.prototype={
$2(d,e){return this.a.a1("artigos_visualizacoes").av(0,"tabela_codigo, numero_artigo, visualizado_em").a8("user_id",this.b).WK("tabela_codigo","noticia").bi(0,"visualizado_em",!1).cO(d,e)},
$S:28}
B.boe.prototype={
$1(d){return this.a!==C.oo||d.r.length!==0},
$S:z+1}
B.bof.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bog.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.boh.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+0}
B.bo7.prototype={
$1(d){return d!==this.a},
$S:1}
B.bo8.prototype={
$1(d){return d!==this.a},
$S:1}
B.dUO.prototype={
$1(d){return new A.qu(this.a,null,null)},
$S:122}
B.dUQ.prototype={
$1(d){var x=A.fd(A.a4(d,"Art.",""))
x=A.a4(x,"\xba","")
return C.b.p(A.a4(x,".",""))},
$S:6}
B.dUP.prototype={
$1(d){return new A.qu(this.a,null,null)},
$S:122};(function inheritance(){var x=a.inheritMany
x(A.S,[B.iX,B.Pp])
x(A.bA,[B.bsY,B.bo9,B.boe,B.bof,B.bog,B.bo7,B.bo8,B.dUO,B.dUQ,B.dUP])
x(A.cj,[B.dZe,B.bob,B.boc,B.bod,B.boh])})()
var y=(function rtii(){var x=A.D
return{F:x("iX"),A:x("o<iX>"),t:x("o<U<c,@>>"),s:x("o<c>"),f:x("L<iX>"),j:x("L<@>"),G:x("U<@,@>"),K:x("S"),N:x("c"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.a0k=new A.it(1,null,null,null,null,null)
E.G9=x([],y.A)})()};
(a=>{a["VebrHyIfM/soJy+T2NiAjE5/R0g="]=a.current})($__dart_deferred_initializers__);