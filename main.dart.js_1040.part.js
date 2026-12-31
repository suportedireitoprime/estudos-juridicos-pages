((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
Nv(d,e,f){var x=0,w=A.m(y.E),v,u,t,s,r,q
var $async$Nv=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:r=C.b.p(e).toLowerCase()
q=A.V("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!q.b.test(r)){v=D.bd
x=1
break}u=E.a5E(r,f)
t="vade_mecum_artigos_v2/"+u
x=3
return A.b(F.y8(t),$async$Nv)
case 3:s=h
x=y.i.b(s)&&J.bT(s)?4:5
break
case 4:x=6
return A.b(A.WC("supabase:"+t,G.MU),$async$Nv)
case 6:if(h)B.V5(u,d,f)
q=J.fs(s,y.B)
q=A.eN(q,new B.dXr(),q.$ti.i("N.E"),y.y)
q=A.I(q,A.M(q).i("N.E"))
v=q
x=1
break
case 5:v=B.V5(u,d,f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Nv,w)},
V5(d,e,f){return B.eYy(d,e,f)},
eYy(a9,b0,b1){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$V5=A.i(function(b2,b3){if(b2===1){t.push(b3)
x=u}for(;;)switch(x){case 0:a6=H.b7a()
if(a6==null){v=D.bd
x=1
break}u=4
s=""
r=A.a([new A.W("slug",E.a5E(a9,b1)),new A.W("slug",a9)],y.j)
d=r,a0=d.length,a1=0
case 7:if(!(a1<d.length)){x=9
break}q=d[a1]
p=null
o=null
n=q
p=n.a
o=n.b
a2=o
a3=A.V("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!a3.b.test(a2)){x=8
break}u=11
x=14
return A.b(a6.a1("vade_mecum_leis").ar(0,"id").a8(p,o).c0(1).ec().aw(0,C.ee),$async$V5)
case 14:m=b3
a2=m
a2=a2==null?null:J.t(a2,"id")
s=C.b.p(A.n(a2==null?"":a2))
u=4
x=13
break
case 11:u=10
a7=t.pop()
s=""
x=13
break
case 10:x=4
break
case 13:if(J.al(s)!==0){x=9
break}case 8:d.length===a0||(0,A.L)(d),++a1
x=7
break
case 9:x=J.al(s)===0&&C.b.p(b0).length!==0?15:16
break
case 15:q=a6.a1("vade_mecum_leis").ar(0,"id")
x=17
return A.b(A.jK(q.eD(q.eE("nome","ilike."+C.b.p(b0))),q.$ti.c).c0(1).ec().aw(0,C.ee),$async$V5)
case 17:l=b3
q=l
q=q==null?null:J.t(q,"id")
s=C.b.p(A.n(q==null?"":q))
case 16:if(J.al(s)===0){v=D.bd
x=1
break}k=A.a([],y.k)
j=0,q=y.y
case 18:x=21
return A.b(a6.a1("vade_mecum_artigos").ar(0,"id,numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos,audio_transcricao,audio_roteiro,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").a8("lei_id",s).bh(0,"ordem",!0).cP(j,j+400-1).aw(0,C.et),$async$V5)
case 21:i=b3
h=J.du(i,q)
J.ea(k,h)
if(J.al(h)<400){x=20
break}case 19:j+=400
x=18
break
case 20:q=k
d=A.a5(q).i("en<1,S<c,@>>")
d=new A.ab(new A.en(q,d),new B.dPw(),d.i("ab<b6.E,S<c,@>>")).bI(0,new B.dPx())
a5=A.I(d,d.$ti.i("N.E"))
g=a5
x=J.al(g)!==0?22:23
break
case 22:x=24
return A.b(F.wc("vade_mecum_artigos_v2/"+a9,g),$async$V5)
case 24:case 23:v=g
x=1
break
u=2
x=6
break
case 4:u=3
a8=t.pop()
f=A.a2(a8)
e=A.ak(a8)
v=D.bd
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$V5,w)},
dXr:function dXr(){},
dPw:function dPw(){},
dPx:function dPx(){}},G,F,H,D
J=c[1]
A=c[0]
C=c[2]
E=c[276]
B=a.updateHolder(c[261],B)
G=c[938]
F=c[287]
H=c[283]
D=c[320]
var z=a.updateTypes([])
B.dXr.prototype={
$1(d){return A.bP(d,y.w,y.b)},
$S:46}
B.dPw.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m="audio_duracao_segundos",l="audio_transcricao",k="audio_ideia_titulo",j="audio_ideia_central",i="audio_ideia_complemento",h="audio_resumo_cornell",g=J.Q(d),f=g.h(d,"id")
f=A.n(f==null?"":f)
x=g.h(d,"numero")
x=A.n(x==null?"":x)
w=g.h(d,"epigrafe")
if(w==null)w=g.h(d,"titulo")
w=A.n(w==null?"":w)
v=g.h(d,"texto")
v=A.n(v==null?"":v)
u=g.h(d,"ordem")
if(u==null)u=0
t=g.h(d,"audio_url")
t=A.n(t==null?"":t)
s=g.h(d,m)
r=g.h(d,l)
q=g.h(d,"audio_roteiro")
q=A.n(q==null?"":q)
p=g.h(d,k)
p=A.n(p==null?"":p)
o=g.h(d,j)
o=A.n(o==null?"":o)
n=g.h(d,i)
return A.a7(["id",f,"numero",x,"epigrafe",w,"texto",v,"ordem",u,"capitulo","","audio_url",t,m,s,l,r,"audio_roteiro",q,k,p,j,o,i,A.n(n==null?"":n),h,g.h(d,h),"audio_formula",g.h(d,"audio_formula"),"audio_termos",g.h(d,"audio_termos"),"audio_exemplo",g.h(d,"audio_exemplo")],y.w,y.b)},
$S:245}
B.dPx.prototype={
$1(d){return C.b.p(A.n(J.t(d,"texto"))).length!==0},
$S:19};(function inheritance(){var x=a.inheritMany
x(A.bD,[B.dXr,B.dPw,B.dPx])})()
var y={k:A.D("o<S<c,@>>"),j:A.D("o<+(c,c)>"),E:A.D("K<S<c,@>>"),i:A.D("K<@>"),y:A.D("S<c,@>"),B:A.D("S<@,@>"),w:A.D("c"),b:A.D("@")}};
(a=>{a["u6ZjM7ygHf8DCkeQUEPBvQbqc+s="]=a.current})($__dart_deferred_initializers__);