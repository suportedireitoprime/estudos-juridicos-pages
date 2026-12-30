((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,B={
eID(d){var x,w,v,u,t,s,r,q="highlights",p="trechoExato",o=y.j,n=o.b(d.h(0,q))?A.iw(o.a(d.h(0,q)),!0,y.z):C.d8,m=n.length,l=y.G,k=0
for(;;){if(!(k<n.length)){x=""
w=""
break}v=n[k]
if(l.b(v)){u=J.R(v)
t=u.h(v,"text")
if(A.n(t==null?"":t).length===0){u=u.h(v,p)
u=A.n(u==null?"":u).length!==0}else u=!0}else u=!1
if(u){m=J.R(v)
l=m.h(v,"anotacao")
if(l==null)l=m.h(v,"annotation")
if(l==null)l=m.h(v,"note")
s=C.b.p(A.n(l==null?"":l))
r=o.b(m.h(v,"tags"))?J.bI(o.a(m.h(v,"tags")),new B.bsG(),y.N).a5(0," "):""
o=m.h(v,"text")
o=A.a([A.n(o==null?m.h(v,p):o)],y.s)
if(s.length!==0)o.push(s)
if(r.length!==0)o.push(r)
x=C.c.a5(o," \xb7 ")
o=m.h(v,"color")
if(o==null)o=m.h(v,"cor")
w=A.n(o==null?"":o)
break}n.length===m||(0,A.J)(n);++k}o=d.h(0,"id")
o=A.n(o==null?"":o)
m=d.h(0,"tabela_codigo")
m=A.n(m==null?"":m)
l=d.h(0,"numero_artigo")
l=A.n(l==null?"":l)
u=d.h(0,"updated_at")
u=A.ei(A.n(u==null?"":u))
return new B.iU(C.ol,o,m,l,x,w,n,u==null?new A.aL(Date.now(),0,!1):u)},
A8(d){var x,w,v,u,t=d.toLowerCase()
for(x=$.lN(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r.toLowerCase()===t||u.d.toLowerCase()===t||u.e.toLowerCase()===t)return u}return null},
etC(d){var x,w,v,u,t=A.ar(y.N),s=A.a([],y.A),r=y.F,q=A.I(d,r)
C.c.bg(q,new B.dXI())
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.J)(q),++w){v=q[w]
u=v.c
if(u==="noticia"||v.d.toUpperCase()==="BUSCA")continue
if(t.E(0,u+"::"+v.d))s.push(v)}return A.bX(s,0,A.cv(60,"count",y.S),r).bA(0)},
bnT(d){var x
switch(d.a){case 0:x="artigos_favoritos"
break
case 1:x="artigos_grifos"
break
case 2:x="artigos_visualizacoes"
break
default:x=null}return x},
a4W(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p
var $async$a4W=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=B.A8(e.c)
if(p==null){x=1
break}u=e.d
if(u.length===0||u.toUpperCase()==="CAPA"){u=A.bm(new B.dTu(p),null,y.z)
A.af(d,!1).al(u)
x=1
break}x=3
return A.b(I.bts(p),$async$a4W)
case 3:t=g
if(d.e==null){x=1
break}s=new B.dTw()
r=s.$1(u)
u=J.ag(t)
for(;;){if(!u.t()){q=null
break}q=u.gC(u)
if(J.D(s.$1(q.a),r))break}if(q==null){u=A.bm(new B.dTv(p),null,y.z)
A.af(d,!1).al(u)
x=1
break}H.avj(p,q)
G.Vd(d,p,q,t)
case 1:return A.k(v,w)}})
return A.l($async$a4W,w)},
iU:function iU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bsG:function bsG(){},
dXI:function dXI(){},
Po:function Po(){},
bnS:function bnS(){},
bnU:function bnU(d,e){this.a=d
this.b=e},
bnV:function bnV(d,e){this.a=d
this.b=e},
bnW:function bnW(d,e){this.a=d
this.b=e},
bnX:function bnX(d){this.a=d},
bnY:function bnY(){},
bnZ:function bnZ(d){this.a=d},
bo_:function bo_(){},
bnQ:function bnQ(d){this.a=d},
bnR:function bnR(d){this.a=d},
dTu:function dTu(d){this.a=d},
dTw:function dTw(){},
dTv:function dTv(d){this.a=d}},E,H,I,D,F,K
J=c[1]
A=c[0]
C=c[2]
G=c[250]
B=a.updateHolder(c[115],B)
E=c[938]
H=c[178]
I=c[239]
D=c[280]
F=c[271]
K=c[270]
B.iU.prototype={
arK(d){var x,w,v,u,t=this,s="tabela_codigo",r="numero_artigo",q="artigo_id"
switch(t.a.a){case 0:x=A.K(y.N,y.z)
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
case 1:x=A.K(y.N,y.z)
w=t.b
if(w.length!==0)x.n(0,"id",w)
x.n(0,"user_id",d)
w=t.c
x.n(0,s,w)
v=t.d
x.n(0,r,v)
x.n(0,q,w+"::"+v)
x.n(0,"highlights",t.r)
x.n(0,"updated_at",t.w.d5().cc())
break
case 2:x=t.d
w=x.length!==0
v=!w||x.toUpperCase()==="CAPA"?"CAPA":x
x=!w||x.toUpperCase()==="CAPA"?"leis_recentes":"artigo_recente"
x=A.a6(["user_id",d,"tabela_codigo",t.c,"numero_artigo",v,"origem",x,"visualizado_em",t.w.d5().cc()],y.N,y.z)
break
default:x=null}return x}}
B.Po.prototype={
ga3s(){var x,w
try{x=$.b4().b
x===$&&A.e()
return x}catch(w){return null}},
gant(){var x=this.ga3s()
if(x==null)x=null
else{x=x.gaP().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
IQ(d){return this.bFV(d)},
bFV(b5){var x=0,w=A.m(y.f),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$IQ=A.i(function(b7,b8){if(b7===1)return A.j(b8,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bj(),$async$IQ)
case 3:b2=b8
b3=new A.aL(Date.now(),0,!1)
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
return A.b(D.nd("favoritos",b2,null),$async$IQ)
case 9:n=b4.ag(b8)
case 10:if(!n.t()){x=11
break}j=n.gC(n)
for(i=$.lN(),h=i.length,g=0;g<h;++g){f=i[g]
e=f.a+"-"
if(C.b.R(j,e)){i=C.b.aw(j,e.length)
k.push(new B.iU(b5,"",f.r,C.b.p(A.a5(i,"Art.","")),"","",C.d8,b3))
break}}x=10
break
case 11:v=k
x=1
break
case 7:k=A.a([],y.A)
for(j=b2.a,i=J.de(j),h=y.N,d=A.hp(i.gc4(j),h),d=A.ce(d,d.r,A.M(d).c),a0=y.K,a1=d.$ti.c,a2=y.j,a3=y.G,a4=y.z,a5=y.s;d.t();){a6=d.d
if(a6==null)a6=a1.a(a6)
if(!C.b.R(a6,"grifo_")||A.jb(i.h(j,a6))!==!0)continue
a7=C.b.aw(a6,6)
a8=C.b.nQ(a7,"_Art.")
if(a8<=0)continue
u=[A.a6(["id","flutter-local","lineIndex",0,"startOffset",0,"endOffset",0,"text","Trecho destacado","color","rgba(253, 230, 138, 0.30)","origem","manual"],h,a0)]
t="Trecho destacado"
s=A.bh(i.h(j,"grifos_trechos_"+a7))
if(s!=null&&s.length!==0)try{r=C.R.bw(0,s,null)
if(a2.b(r)&&J.c5(r)){u=A.iw(r,!0,a4)
q=J.eH(u)
if(a3.b(q)){a6=J.v(q,"anotacao")
if(a6==null)a6=J.v(q,"annotation")
p=C.b.p(A.n(a6==null?"":a6))
o=a2.b(J.v(q,"tags"))?J.bI(a2.a(J.v(q,"tags")),new B.bnS(),h).a5(0," "):""
a6=J.v(q,"text")
n=A.a([A.n(a6==null?"Trecho destacado":a6)],a5)
if(J.aq(p)!==0)J.be(n,p)
if(J.aq(o)!==0)J.be(n,o)
t=J.NK(n," \xb7 ")}}}catch(b6){m=A.a2(b6)
l=A.ak(b6)}k.push(new B.iU(b5,"",C.b.Z(a7,0,a8),C.b.p(C.b.aw(a7,a8+5)),t,"",u,b3))}v=k
x=1
break
case 8:k=A.a([],y.A)
n=$.lN(),j=n.length,g=0
case 12:if(!(g<n.length)){x=14
break}f=n[g]
x=15
return A.b(D.nd("recentes_"+f.d,b2,null),$async$IQ)
case 15:b0=b8
for(i=J.R(b0),h=f.r,b1=0;b1<i.gD(b0);++b1){d=i.h(b0,b1)
k.push(new B.iU(b5,"",h,C.b.p(A.a5(d,"Art.","")),"","",C.d8,b3.eK(0-6e7*b1)))}case 13:n.length===j||(0,A.J)(n),++g
x=12
break
case 14:v=B.etC(k)
x=1
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$IQ,w)},
l7(d){return this.caj(d)},
caj(b3){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$l7=A.i(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.IQ(b3),$async$l7)
case 3:a9=b5
b0=s.ga3s()
b1=s.gant()
if(b0==null||b1==null){v=a9
x=1
break}u=5
r=null
x=b3===C.ok?8:10
break
case 8:x=11
return A.b(A.fW(new B.bnU(b0,b1),null,1000),$async$l7)
case 11:r=b5
x=9
break
case 10:x=b3===C.ol?12:14
break
case 12:x=15
return A.b(A.fW(new B.bnV(b0,b1),null,1000),$async$l7)
case 15:r=b5
x=13
break
case 14:x=16
return A.b(A.fW(new B.bnW(b0,b1),150,1000),$async$l7)
case 16:r=b5
case 13:case 9:q=A.a([],y.A)
for(h=J.ag(r),g=b3.a,f=y.N,e=y.z;h.t();){p=h.gC(h)
o=null
switch(g){case 0:d=A.bV(p,f,e)
a0=d.h(0,"id")
a0=A.n(a0==null?"":a0)
a1=d.h(0,"tabela_codigo")
a1=A.n(a1==null?"":a1)
a2=d.h(0,"numero_artigo")
a2=A.n(a2==null?"":a2)
a3=d.h(0,"conteudo_preview")
a3=A.n(a3==null?"":a3)
d=d.h(0,"created_at")
d=A.ei(A.n(d==null?"":d))
o=new B.iU(C.ok,a0,a1,a2,a3,"",C.d8,d==null?new A.aL(Date.now(),0,!1):d)
break
case 1:o=B.eID(A.bV(p,f,e))
break
case 2:d=A.bV(p,f,e)
a0=d.h(0,"tabela_codigo")
a0=A.n(a0==null?"":a0)
a1=d.h(0,"numero_artigo")
a1=A.n(a1==null?"":a1)
d=d.h(0,"visualizado_em")
d=A.ei(A.n(d==null?"":d))
o=new B.iU(C.n0,"",a0,a1,"","",C.d8,d==null?new A.aL(Date.now(),0,!1):d)
break}J.be(q,o)}q=q
o=A.a3(q).i("W<1>")
a4=A.I(new A.W(q,new B.bnX(b3),o),o.i("L.E"))
n=a4
q=n
m=new A.ab(q,new B.bnY(),A.a3(q).i("ab<1,c>")).di(0)
q=J.bK(a9,new B.bnZ(m))
a5=A.I(q,q.$ti.i("L.E"))
l=a5
q=b3===C.n0
x=!q?17:18
break
case 17:o=l,h=o.length,a6=0
case 19:if(!(a6<o.length)){x=21
break}k=o[a6]
x=22
return A.b(b0.a1(B.bnT(b3)).G7(k.arK(b1),!0,"user_id,tabela_codigo,numero_artigo"),$async$l7)
case 22:case 20:o.length===h||(0,A.J)(o),++a6
x=19
break
case 21:case 18:o=A.I(n,y.F)
j=o
J.ef(j,l)
a7=j
J.uc(a7,new B.bo_())
i=a7
q=q?B.etC(i):i
v=q
x=1
break
u=2
x=7
break
case 5:u=4
b2=t.pop()
v=a9
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$l7,w)},
pk(d,e){return this.bsZ(d,e)},
bsZ(d,e){var x=0,w=A.m(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$pk=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bj(),$async$pk)
case 3:o=g
n=d.c
m=B.A8(n)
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
return A.b(D.nd("favoritos",o,null),$async$pk)
case 9:t=l.rW(g)
if(e)t.E(0,u)
else t.H(0,u)
n=A.I(t,A.M(t).c)
x=10
return A.b(F.A7("favoritos",n,o,null),$async$pk)
case 10:x=11
return A.b(K.NC("favoritos_excluidos_v1",u,!e),$async$pk)
case 11:x=5
break
case 7:s="grifo_"+n+"_Art. "+d.d
x=e?12:14
break
case 12:x=15
return A.b(o.aW("Bool",s,!0),$async$pk)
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
return A.b(D.nd(s,o,null),$async$pk)
case 17:t=g
r="Art. "+d.d
n=J.d2(t)
if(e){q=A.a([r],y.s)
C.c.v(q,n.ep(t,new B.bnQ(r)))
p=A.bX(q,0,A.cv(10,"count",y.S),y.N).bA(0)}else{n=n.ep(t,new B.bnR(r))
p=A.I(n,n.$ti.i("L.E"))}x=18
return A.b(F.A7(s,p,o,null),$async$pk)
case 18:x=5
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$pk,w)},
rl(d){return this.c6n(d)},
c6n(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$rl=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!1),$async$rl)
case 3:t=u.ga3s()
s=u.gant()
if(t==null||s==null){x=1
break}r=d.b
q=r.length!==0&&d.a!==C.n0
p=d.a
x=q?4:6
break
case 4:x=7
return A.b(t.a1(B.bnT(p)).hw(0).ab("user_id",s).ab("id",r),$async$rl)
case 7:x=5
break
case 6:r=t.a1(B.bnT(p)).hw(0).ab("user_id",s).ab("tabela_codigo",d.c)
q=d.d
x=8
return A.b(r.ab("numero_artigo",q.length===0||q.toUpperCase()==="CAPA"?"CAPA":q),$async$rl)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$rl,w)},
Mr(d){return this.cgA(d)},
cgA(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$Mr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.pk(d,!0),$async$Mr)
case 3:t=u.ga3s()
s=u.gant()
if(t==null||s==null){x=1
break}r=d.a
x=r===C.n0?4:6
break
case 4:x=7
return A.b(t.a1("artigos_visualizacoes").eO(0,d.arK(s)),$async$Mr)
case 7:x=5
break
case 6:x=8
return A.b(t.a1(B.bnT(r)).hD(d.arK(s),"user_id,tabela_codigo,numero_artigo"),$async$Mr)
case 8:case 5:case 1:return A.k(v,w)}})
return A.l($async$Mr,w)}}
var z=a.updateTypes(["p(iU,iU)","C(iU)","c(iU)"])
B.bsG.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.dXI.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+0}
B.bnS.prototype={
$1(d){return"#"+A.n(d)},
$S:25}
B.bnU.prototype={
$2(d,e){return this.a.a1("artigos_favoritos").aB(0,"id, tabela_codigo, numero_artigo, conteudo_preview, created_at").ab("user_id",this.b).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.bnV.prototype={
$2(d,e){return this.a.a1("artigos_grifos").aB(0,"id, tabela_codigo, numero_artigo, artigo_id, highlights, updated_at").ab("user_id",this.b).bi(0,"updated_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.bnW.prototype={
$2(d,e){return this.a.a1("artigos_visualizacoes").aB(0,"tabela_codigo, numero_artigo, visualizado_em").ab("user_id",this.b).WF("tabela_codigo","noticia").bi(0,"visualizado_em",!1).cO(d,e)},
$S:28}
B.bnX.prototype={
$1(d){return this.a!==C.ol||d.r.length!==0},
$S:z+1}
B.bnY.prototype={
$1(d){return d.a.b+"::"+d.c+"::"+d.d},
$S:z+2}
B.bnZ.prototype={
$1(d){return!this.a.k(0,d.a.b+"::"+d.c+"::"+d.d)},
$S:z+1}
B.bo_.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+0}
B.bnQ.prototype={
$1(d){return d!==this.a},
$S:1}
B.bnR.prototype={
$1(d){return d!==this.a},
$S:1}
B.dTu.prototype={
$1(d){return new A.qq(this.a,null,null)},
$S:124}
B.dTw.prototype={
$1(d){var x=A.fh(A.a5(d,"Art.",""))
x=A.a5(x,"\xba","")
return C.b.p(A.a5(x,".",""))},
$S:6}
B.dTv.prototype={
$1(d){return new A.qq(this.a,null,null)},
$S:124};(function inheritance(){var x=a.inheritMany
x(A.T,[B.iU,B.Po])
x(A.bA,[B.bsG,B.bnS,B.bnX,B.bnY,B.bnZ,B.bnQ,B.bnR,B.dTu,B.dTw,B.dTv])
x(A.cn,[B.dXI,B.bnU,B.bnV,B.bnW,B.bo_])})()
var y=(function rtii(){var x=A.G
return{F:x("iU"),A:x("o<iU>"),s:x("o<c>"),f:x("N<iU>"),j:x("N<@>"),G:x("U<@,@>"),K:x("T"),N:x("c"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.a0i=new A.is(1,null,null,null,null,null)
E.G5=x([],y.A)})()};
(a=>{a["7c43CtgiTiiC5/mdPxZWiv29mFA="]=a.current})($__dart_deferred_initializers__);