((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
HA(d,e,f){var x=0,w=A.m(y.E),v,u,t,s,r,q
var $async$HA=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:r=C.b.p(e).toLowerCase()
q=A.V("^[A-Za-z0-9_-]+$",!0,!1,!1,!1)
if(!q.b.test(r)){v=D.bc
x=1
break}u=E.avO(r,f)
t="vade_mecum_artigos_v2/"+u
x=3
return A.b(F.AN(t),$async$HA)
case 3:s=h
x=y.i.b(s)&&J.c_(s)?4:5
break
case 4:x=6
return A.b(A.Wz("supabase:"+t,G.MN),$async$HA)
case 6:if(h)B.V3(u,d,f)
q=J.fs(s,y.B)
q=A.eO(q,new B.dWz(),q.$ti.i("M.E"),y.y)
q=A.I(q,A.N(q).i("M.E"))
v=q
x=1
break
case 5:v=B.V3(u,d,f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$HA,w)},
V3(d,e,f){return B.eXz(d,e,f)},
eXz(a9,b0,b1){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$V3=A.i(function(b2,b3){if(b2===1){t.push(b3)
x=u}for(;;)switch(x){case 0:a6=H.dYs()
if(a6==null){v=D.bc
x=1
break}u=4
s=""
r=A.a([new A.W("slug",E.avO(a9,b1)),new A.W("slug",a9)],y.j)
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
return A.b(a6.a1("vade_mecum_leis").av(0,"id").a8(p,o).c4(1).ej().aB(0,C.eK),$async$V3)
case 14:m=b3
a2=m
a2=a2==null?null:J.r(a2,"id")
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
case 13:if(J.am(s)!==0){x=9
break}case 8:d.length===a0||(0,A.K)(d),++a1
x=7
break
case 9:x=J.am(s)===0&&C.b.p(b0).length!==0?15:16
break
case 15:q=a6.a1("vade_mecum_leis").av(0,"id")
x=17
return A.b(A.jT(q.ez(q.eB("nome","ilike."+C.b.p(b0))),q.$ti.c).c4(1).ej().aB(0,C.eK),$async$V3)
case 17:l=b3
q=l
q=q==null?null:J.r(q,"id")
s=C.b.p(A.n(q==null?"":q))
case 16:if(J.am(s)===0){v=D.bc
x=1
break}k=A.a([],y.k)
j=0,q=y.y
case 18:x=21
return A.b(a6.a1("vade_mecum_artigos").av(0,"id,numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos,audio_transcricao,audio_roteiro,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").a8("lei_id",s).bi(0,"ordem",!0).cO(j,j+400-1).aB(0,C.et),$async$V3)
case 21:i=b3
h=J.dA(i,q)
J.e0(k,h)
if(J.am(h)<400){x=20
break}case 19:j+=400
x=18
break
case 20:q=k
d=A.a3(q).i("el<1,U<c,@>>")
d=new A.ab(new A.el(q,d),new B.dOH(),d.i("ab<b7.E,U<c,@>>")).bI(0,new B.dOI())
a5=A.I(d,d.$ti.i("M.E"))
g=a5
x=J.am(g)!==0?22:23
break
case 22:x=24
return A.b(F.y5("vade_mecum_artigos_v2/"+a9,g),$async$V3)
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
v=D.bc
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$V3,w)},
dWz:function dWz(){},
dOH:function dOH(){},
dOI:function dOI(){}},G,F,H,D
J=c[1]
A=c[0]
C=c[2]
E=c[278]
B=a.updateHolder(c[271],B)
G=c[947]
F=c[290]
H=c[285]
D=c[322]
var z=a.updateTypes([])
B.dWz.prototype={
$1(d){return A.bQ(d,y.w,y.b)},
$S:45}
B.dOH.prototype={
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
$S:224}
B.dOI.prototype={
$1(d){return C.b.p(A.n(J.r(d,"texto"))).length!==0},
$S:16};(function inheritance(){var x=a.inheritMany
x(A.bA,[B.dWz,B.dOH,B.dOI])})()
var y={k:A.D("o<U<c,@>>"),j:A.D("o<+(c,c)>"),E:A.D("L<U<c,@>>"),i:A.D("L<@>"),y:A.D("U<c,@>"),B:A.D("U<@,@>"),w:A.D("c"),b:A.D("@")}};
(a=>{a["Z0yeu02ANU08tEK2QIV8G7dBiMk="]=a.current})($__dart_deferred_initializers__);