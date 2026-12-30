((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eNb(d){var x,w,v,u,t=null,s=J.R(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a_(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a_(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a_(w)
if(w==null)w=""
v=A.c6(s.h(d,"total"))
v=v==null?t:D.k.aa(v)
if(v==null)v=0
u=A.c6(s.h(d,"correct"))
u=u==null?t:D.k.aa(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a_(s)
s=A.ei(s==null?"":s)
return new B.lz(r,x,w,v,u,s==null?new A.aL(Date.now(),0,!1):s)},
e4P(d,e){var x
if(!y.j.b(d))return D.t
x=J.bI(d,new B.b9L(e),y.N).bI(0,new B.b9M())
x=A.I(x,x.$ti.i("L.E"))
return x},
eDl(d){var x,w,v=J.R(d),u=v.h(d,"numero")
u=u==null?null:J.a_(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a_(x)
w=v.h(d,"caput")
w=w==null?null:J.a_(w)
return new B.Au(u,x,w,B.e4P(v.h(d,"paragrafos"),"\xa7"),B.e4P(v.h(d,"incisos"),""),B.e4P(v.h(d,"alineas"),""))},
lz:function lz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
IJ:function IJ(d,e){this.b=d
this.c=e},
Au:function Au(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9L:function b9L(d){this.a=d},
b9M:function b9M(){},
afU:function afU(){},
bS1:function bS1(d,e){this.a=d
this.b=e},
bS_:function bS_(){},
bRY:function bRY(d,e){this.a=d
this.b=e},
bRZ:function bRZ(d,e,f){this.a=d
this.b=e
this.c=f},
bS0:function bS0(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[142],B)
C=c[735]
B.lz.prototype={}
B.IJ.prototype={}
B.Au.prototype={}
B.afU.prototype={
ga1l(){var x,w
try{x=$.b4().b
x===$&&A.e()
return x}catch(w){return null}},
Gt(){var x=0,w=A.m(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gt=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1l()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.zf
x=1
break}u=4
x=7
return A.b(A.fW(new B.bS1(n,r),null,1000),$async$Gt)
case 7:q=e
m=J.bI(q,B.f3z(),y.k)
m=A.I(m,m.$ti.i("au.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.zf
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Gt,w)},
a8N(){var x=0,w=A.m(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a8N=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1l()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.FY
x=1
break}u=4
m=y.z
x=7
return A.b(n.h9("estatisticas_estudo",A.a6(["p_user_id",r.a],y.N,m),m),$async$a8N)
case 7:q=e
if(!y.j.b(q)){v=C.FY
x=1
break}m=J.bI(q,new B.bS_(),y.H)
m=A.I(m,m.$ti.i("au.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.FY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a8N,w)},
E6(d){return this.c_G(d)},
c_G(d){var x=0,w=A.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$E6=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.ga1l()
if(m==null){v=C.QA
x=1
break}r=new B.bRY(m,d)
u=4
x=7
return A.b(r.$1("numero, rotulo, caput, paragrafos, incisos, alineas"),$async$E6)
case 7:q=f
o=J.bI(q,B.etO(),y.A)
o=A.I(o,o.$ti.i("au.E"))
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
u=9
x=12
return A.b(r.$1("numero, rotulo, caput"),$async$E6)
case 12:p=f
o=J.bI(p,B.etO(),y.A)
o=A.I(o,o.$ti.i("au.E"))
v=o
x=1
break
u=3
x=11
break
case 9:u=8
k=t.pop()
v=C.QA
x=1
break
x=11
break
case 8:x=3
break
case 11:x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$E6,w)},
FG(d,e){return this.cei(d,e)},
cei(a1,a2){var x=0,w=A.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$FG=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga1l()
d=e
if(d==null)h=null
else{d=d.gaP().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.u6(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a1("profiles").aB(0,"is_premium, plano").ab("id",r.a).ew(),$async$FG)
case 7:q=a4
d=q
if(!A.e3L(d==null?null:J.v(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.v(d,"plano")
d=d==null?null:J.a_(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a1("feature_limits").aB(0,"feature_key, limit_value, period, enabled").ab("feature_key","mapa_mental").ew(),$async$FG)
case 8:p=a4
if(p==null||!J.D(J.v(p,"enabled"),!0)){v=!0
x=1
break}d=J.v(p,"period")
g=d==null?null:J.a_(d)
o=g==null?"monthly":g
n=new A.aL(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.dv(A.cO(n),A.cK(n),A.dk(n),0,0,0)
break
case"monthly":m=A.dv(A.cO(n),A.cK(n),1,0,0,0)
break
default:m=A.dv(1970,1,1,0,0,0)
break}l=m
m=e.a1("feature_usage").aB(0,"id, ref_key, scope_value, used_at").ab("user_id",r.a).ab("feature_key","mapa_mental")
x=9
return A.b(A.jK(m.eP(m.eQ("used_at","gte."+l.d5().cc())),m.$ti.c),$async$FG)
case 9:k=a4
j=a1.d+"_"+a2
i=J.jh(k,new B.bS0(j))
if(!i){m=J.aq(k)
d=A.c6(J.v(p,"limit_value"))
d=d==null?null:D.k.aa(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a1("feature_usage").eO(0,A.a6(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$FG)
case 12:case 11:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t.pop()
v=!0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$FG,w)}}
var z=a.updateTypes(["IJ(@)","lz(U<c,@>)","Au(U<c,@>)"])
B.b9L.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.p(J.a_(v))
return t.length===0?D.b.p(J.a_(u)):D.b.p(this.a+" "+t+" "+A.n(u))}return D.b.p(J.a_(d))},
$S:25}
B.b9M.prototype={
$1(d){return d.length!==0},
$S:1}
B.bS1.prototype={
$2(d,e){return this.a.a1("study_sessions").aB(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").ab("user_id",this.b.a).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.bS_.prototype={
$1(d){var x,w,v=A.bV(y.f.a(d),y.N,y.z),u=J.v(v,"tabela_nome"),t=u==null?null:J.a_(u),s=t==null?"":t
u=C.amp.h(0,s)
if(u==null)u=s
x=A.c6(J.v(v,"pct_acerto"))
x=x==null?null:D.k.aa(x)
if(x==null)x=0
w=A.c6(J.v(v,"total_questoes"))
if(w!=null)D.k.aa(w)
w=A.c6(J.v(v,"total_corretas"))
if(w!=null)D.k.aa(w)
w=A.c6(J.v(v,"total_sessoes"))
if(w!=null)D.k.aa(w)
return new B.IJ(u,x)},
$S:z+0}
B.bRY.prototype={
$1(d){return A.fW(new B.bRZ(this.a,this.b,d),null,400)},
$S:363}
B.bRZ.prototype={
$2(d,e){return this.a.a1(this.b.d).aB(0,this.c).bi(0,"ordem_numero",!0).bi(0,"numero",!0).cO(d,e)},
$S:28}
B.bS0.prototype={
$1(d){var x=J.R(d),w=this.a
return J.D(x.h(d,"ref_key"),w)||J.D(x.h(d,"scope_value"),w)},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"f3z","eNb",1)
x(B,"etO","eDl",2)})();(function inheritance(){var x=a.inheritMany
x(A.T,[B.lz,B.IJ,B.Au,B.afU])
x(A.bA,[B.b9L,B.b9M,B.bS_,B.bRY,B.bS0])
x(A.cn,[B.bS1,B.bRZ])})()
var y=(function rtii(){var x=A.G
return{A:x("Au"),H:x("IJ"),G:x("N<Au>"),l:x("N<IJ>"),M:x("N<lz>"),j:x("N<@>"),f:x("U<@,@>"),k:x("lz"),N:x("c"),y:x("C"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.QA=x([],A.G("o<Au>"))
C.FY=x([],A.G("o<IJ>"))
C.zf=x([],A.G("o<lz>"))
C.dgN={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.amp=new A.a4(C.dgN,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.G("a4<c,c>"))
C.AG=new A.t(!0,D.a4,null,null,null,null,10,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["e6rddOT4fXbicVw6XSfskyMobPU="]=a.current})($__dart_deferred_initializers__);