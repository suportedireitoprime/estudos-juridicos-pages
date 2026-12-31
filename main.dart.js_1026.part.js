((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,B={
eLN(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.iz(o.a(d.h(0,q)),!0,y.z):C.d8,m=n.length,l=y.G,k=0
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
r=o.b(m.h(v,"tags"))?J.bI(o.a(m.h(v,"tags")),new B.bt2(),y.N).a5(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a5(o," \xb7 ")
o=m.h(v,"color")
if(o==null)o=m.h(v,"cor")
w=A.n(o==null?"":o)
break}n.length===m||(0,A.L)(n);++k}o=d.h(0,"id")
o=A.n(o==null?"":o)
m=d.h(0,"tabela_codigo")
m=A.n(m==null?"":m)
l=d.h(0,"numero_artigo")
l=A.n(l==null?"":l)
u=d.h(0,"updated_at")
u=A.eu(A.n(u==null?"":u))
return new B.iW(C.op,o,m,l,x,w,n,u==null?new A.aF(Date.now(),0,!1):u)},
Ai(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lM(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
ewE(d){var x,w,v,u,t=A.ar(y.N),s=A.a([],y.A),r=y.F,q=A.I(d,r)
C.c.bi(q,new B.e_7())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.L)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.bQ(s,0,A.cu(60,"count",y.S),r).by(0)},
bof(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a57(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p
var $async$a57=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=B.Ai(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bo(new B.dVG(p),null,y.z)
A.ag(d,!1).al(u)
x=1
break}x=3
return A.b(I.btQ(p),$async$a57)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dVI()
r=s.$1(u)
u=J.af(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.E(s.$1(q.a),r))break}if(q==null){u=A.bo(new B.dVH(p),null,y.z)
A.ag(d,!1).al(u)
x=1
break}H.avJ(p,q)
G.Vk(d,p,q,t)
case 1:return A.k(v,w)}})
return A.l($async$a57,w)},
iW:function iW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bt2:function bt2(){},
e_7:function e_7(){},
Pp:function Pp(){},
boe:function boe(){},
bog:function bog(d,e){this.a=d
this.b=e},
boh:function boh(d,e){this.a=d
this.b=e},
boi:function boi(d,e){this.a=d
this.b=e},
boj:function boj(d){this.a=d},
bok:function bok(){},
bol:function bol(d){this.a=d},
bom:function bom(){},
boc:function boc(d){this.a=d},
bod:function bod(d){this.a=d},
dVG:function dVG(d){this.a=d},
dVI:function dVI(){},
dVH:function dVH(d){this.a=d}},E,H,I,D,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[254]
B=a.updateHolder(c[118],B)
E=c[939]
H=c[184]
I=c[241]
D=c[289]
F=c[278]
K=c[277]
B.iW.prototype={
asa(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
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
x.n(0,"updated_at",t.w.de().ck())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a7(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.de().ck()],y.N,y.z)
break
default:x=null}return x}}
B.Pp.prototype={
ga3A(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
ganQ(){var x=this.ga3A()
if(x==null)x=null
else{x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
IS(d){return this.bGO(d)},
bGO(b5){var x=0,w=A.m(y.f),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$IS=A.i(function(b7,b8){if(b7===1)return A.j(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bi(),$async$IS)
case 3:b2=b8
b3=new A.aF(Date.now(),0,!1)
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
return A.b(D.nm("favoritos",b2,null),$async$IS)
case 9:n=b4.af(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lM(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.R(j,e)){i=C.b.az(j,e.length)
k.push(new B.iW(b5,"",f.r,C.b.p(A.a4(i,"Art.","")),"","",C.d8,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.dg(j),h=y.N,d=A.hs(i.gcb(j),h),d=A.cc(d,d.r,A.M(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.G,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.R(a6,"grifo_")||A.jf(i.h(j,a6))!==!0)continue
a7=C.b.az(a6,6)
a8=C.b.mX(a7,"_Art.")
if(a8<=0)continue
u=[A.a7(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bh(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.R.bx(0,s,null)
if(a2.b(r)&&J.bT(r)){u=A.iz(r,!0,a4)
q=J.eE(u)
if(a3.b(q)){a6=J.t(q,"anotacao")
if(a6==null)a6=J.t(q,"annotation")
p=C.b.p(A.n(a6==null?"":a6))
o=a2.b(J.t(q,"tags"))?J.bI(a2.a(J.t(q,"tags")),new B.boe(),h).a5(0," "):""
a6=J.t(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.al(p)!==0)J.b9(n,p)
if(J.al(o)!==0)J.b9(n,o)
t=J.NO(n," \xb7 ")}}}catch(b6){m=A.a2(b6)
l=A.ak(b6)}k.push(new B.iW(b5,"",C.b.Z(a7,0,a8),C.b.p(C.b.az(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lM(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.nm("recentes_"+f.d,b2,null),$async$IS)
case 15:b0=b8
for(i=J.Q(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iW(b5,"",h,C.b.p(A.a4(d,"Art.","")),"","",C.d8,b3.fu(0-6e7*b1)))}case 13:n.length===j||(0,A.L)(n),++g
x=12
break
case 14:v=B.ewE(k)
x=1
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$IS,w)},
l7(d){return this.cbo(d)},
cbo(b4){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$l7=A.i(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.IS(b4),$async$l7)
case 3:b0=b6
b1=s.ga3A()
b2=s.ganQ()
if(b1==null||b2==null){v=b0
x=1
break}u=5
r=null
x=b4===C.oo?8:10
break
case 8:x=11
return A.b(A.ha(new B.bog(b1,b2),null,1000),$async$l7)
case 11:r=b6
x=9
break
case 10:x=b4===C.op?12:14
break
case 12:x=15
return A.b(A.ha(new B.boh(b1,b2),null,1000),$async$l7)
case 15:r=b6
x=13
break
case 14:x=16
return A.b(A.ha(new B.boi(b1,b2),150,1000),$async$l7)
case 16:r=b6
case 13:case 9:q=A.a([],y.A)
for(g=J.af(r),f=b4.a,e=y.N,d=y.z;g.t();){p=g.gC(g)
o=null
switch(f){case 0:a0=A.bP(p,e,d)
a1=a0.h(0,"id")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"tabela_codigo")
a2=A.n(a2==null?"":a2)
a3=a0.h(0,"numero_artigo")
a3=A.n(a3==null?"":a3)
a4=a0.h(0,"conteudo_preview")
a4=A.n(a4==null?"":a4)
a0=a0.h(0,"created_at")
a0=A.eu(A.n(a0==null?"":a0))
o=new B.iW(C.oo,a1,a2,a3,a4,"",C.d8,a0==null?new A.aF(Date.now(),0,!1):a0)
break
case 1:o=B.eLN(A.bP(p,e,d))
break
case 2:a0=A.bP(p,e,d)
a1=a0.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=a0.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a0=a0.h(0,"visualizado_em")
a0=A.eu(A.n(a0==null?"":a0))
o=new B.iW(C.n1,"",a1,a2,"","",C.d8,a0==null?new A.aF(Date.now(),0,!1):a0)
break}J.b9(q,o)}q=q
o=A.a5(q).i("X<1>")
a5=A.I(new A.X(q,new B.boj(b4),o),o.i("N.E"))
n=a5
q=n
m=new A.ab(q,new B.bok(),A.a5(q).i("ab<1,c>")).dn(0)
q=J.c_(b0,new B.bol(m))
a6=A.I(q,q.$ti.i("N.E"))
l=a6
q=b4===C.n1
x=!q&&J.al(l)!==0?17:18
break
case 17:o=b1.a1(B.bof(b4))
k=A.a([],y.t)
for(g=l,f=g.length,a7=0;a7<g.length;g.length===f||(0,A.L)(g),++a7){j=g[a7]
J.b9(k,j.asa(b2))}x=19
return A.b(o.G5(k,!0,"user_id,tabela_codigo,numero_artigo"),$async$l7)
case 19:case 18:o=A.I(n,y.F)
i=o
J.ea(i,l)
a8=i
J.un(a8,new B.bom())
h=a8
q=q?B.ewE(h):h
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
return A.l($async$l7,w)},
pj(d,e){return this.btH(d,e)},
btH(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$pj=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bi(),$async$pj)
case 3:o=g
n=d.c
m=B.Ai(n)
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
return A.b(D.nm("favoritos",o,null),$async$pj)
case 9:t=l.uo(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.I(t,A.M(t).c)
x=10
return A.b(F.Ah("favoritos",n,o,null),$async$pj)
case 10:x=11
return A.b(K.NH("favoritos_excluidos_v1",u,!e),$async$pj)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aN("Bool",s,!0),$async$pj)
case 15:x=13
break
case 14:x=16
return A.b(o.H(0,s),$async$pj)
case 16:case 13:x=5
break
case 8:if(m!=null){n=d.d
n=n.length===0||n.toUpperCase()==="CAPA"}else n=!0
if(n){x=1
break}s="recentes_"+m.d
x=17
return A.b(D.nm(s,o,null),$async$pj)
case 17:t=g
r="Art. "+d.d
n=J.cW(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.ep(t,new B.boc(r)))
p=A.bQ(q,0,A.cu(10,"count",y.S),y.N).by(0)}else{n=n.ep(t,new B.bod(r))
p=A.I(n,n.$ti.i("N.E"))}x=18
return A.b(F.Ah(s,p,o,null),$async$pj)
case 18:x=5
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$pj,w)},
rp(d){return this.c7q(d)},
c7q(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$rp=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pj(d,!1),$async$rp)
case 3:t=u.ga3A()
s=u.ganQ()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.n1
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a1(B.bof(p)).hw(0).a8("user_id",s).a8("id",r),$async$rp)
case 7:x=5
break
case 6:r=t.a1(B.bof(p)).hw(0).a8("user_id",s).a8("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.a8("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$rp)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$rp,w)},
Mq(d){return this.chF(d)},
chF(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$Mq=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pj(d,!0),$async$Mq)
case 3:t=u.ga3A()
s=u.ganQ()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.n1?4:6
break
case 4:x=7
return A.b(t.a1("artigos_visualizacoes").eP(0,d.asa(s)),$async$Mq)
case 7:x=5
break
case 6:x=8
return A.b(t.a1(B.bof(r)).hU(d.asa(s),"user_id,tabela_codigo,numero_artigo"),$async$Mq)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$Mq,w)}}
var z=a.updateTypes(["p(iW,iW)","C(iW)","c(iW)"])
B.bt2.prototype={
$1(d){return"#"+A.n(d)},
$S:26}
B.e_7.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+0}
B.boe.prototype={
$1(d){return"#"+A.n(d)},
$S:26}
B.bog.prototype={
$2(d,e){return this.a.a1("artigos_favoritos").ar(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").a8("user_id",this.b).bh(0,"created_at",!1).bh(0,"id",!1).cP(d,e)},
$S:29}
B.boh.prototype={
$2(d,e){return this.a.a1("artigos_grifos").ar(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").a8("user_id",this.b).bh(0,"updated_at",!1).bh(0,"id",!1).cP(d,e)},
$S:29}
B.boi.prototype={
$2(d,e){return this.a.a1("artigos_visualizacoes").ar(0,"tabela_codigo, numero_artigo, visualizado_em").a8("user_id",this.b).WH("tabela_codigo","noticia").bh(0,"visualizado_em",!1).cP(d,e)},
$S:29}
B.boj.prototype={
$1(d){return this.a!==C.op||d.r.length!==0},
$S:z+1}
B.bok.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bol.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bom.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+0}
B.boc.prototype={
$1(d){return d!==this.a},
$S:1}
B.bod.prototype={
$1(d){return d!==this.a},
$S:1}
B.dVG.prototype={
$1(d){return new A.qz(this.a,null,null)},
$S:123}
B.dVI.prototype={
$1(d){var x=A.fb(A.a4(d,"Art.",""))
x=A.a4(x,"\xba","")
return C.b.p(A.a4(x,".",""))},
$S:6}
B.dVH.prototype={
$1(d){return new A.qz(this.a,null,null)},
$S:123};(function inheritance(){var x=a.inheritMany
x(A.T,[B.iW,B.Pp])
x(A.bD,[B.bt2,B.boe,B.boj,B.bok,B.bol,B.boc,B.bod,B.dVG,B.dVI,B.dVH])
x(A.cn,[B.e_7,B.bog,B.boh,B.boi,B.bom])})()
var y=(function rtii(){var x=A.D
return{F:x("iW"),A:x("o<iW>"),t:x("o<S<c,@>>"),s:x("o<c>"),f:x("K<iW>"),j:x("K<@>"),G:x("S<@,@>"),K:x("T"),N:x("c"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.a0n=new A.iu(1,null,null,null,null,null)
E.Ge=x([],y.A)})()};
(a=>{a["/7NK7ShrKRSzywTROjyWxGWtfYs="]=a.current})($__dart_deferred_initializers__);