((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,I,A_,A0,A1,C={
nY(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
e0K(d,e){var x,w=C.nY(d)
if(w.length===0)return""
x=B.b.nQ(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aw(w,x)
if(B.b.R(w,"//"))return"https:"+w
if(B.b.R(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
b5v(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.ag(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.p(J.a_(t))
r=t==null?"":t}else{t=u==null?null:B.b.p(J.a_(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
erm(d){var x
if(y.j.b(d)){x=J.bI(d,new C.dQU(),y.N).bI(0,new C.dQV())
x=A.I(x,x.$ti.i("L.E"))}else x=A.a([],y.s)
return x},
b5S(d){var x=C.nY(d),w=A.jV(B.b.R(x,"//")?"https:"+x:x)
if(w==null||!w.ga9u())return""
if(w.gex()!=="https"&&w.gex()!=="http")return""
return w.q(0)},
f65(d,e){var x=d.toLowerCase(),w=A.hV(1,B.b.p(e),B.aZ,!0)
if(B.b.k(x,"netflix"))return"https://www.netflix.com/search?q="+w
if(B.b.k(x,"prime video")||B.b.k(x,"amazon"))return"https://www.primevideo.com/search?phrase="+w
if(B.b.k(x,"disney")||B.b.k(x,"star+"))return"https://www.disneyplus.com/search?q="+w
if(x==="max"||B.b.k(x,"hbo"))return"https://www.max.com/search?q="+w
if(B.b.k(x,"globoplay"))return"https://globoplay.globo.com/busca/?q="+w
if(B.b.k(x,"apple"))return"https://tv.apple.com/br/search?term="+w
if(B.b.k(x,"youtube"))return"https://www.youtube.com/results?search_query="+w
if(B.b.k(x,"google play"))return"https://play.google.com/store/search?q="+w+"&c=movies"
if(B.b.k(x,"paramount"))return"https://www.paramountplus.com/br/search/?q="+w
if(B.b.k(x,"mubi"))return"https://mubi.com/pt/search/films?query="+w
if(B.b.k(x,"looke"))return"https://www.looke.com.br/search?q="+w
return""},
f_l(d){var x=A.a([],y.y),w=new C.dSm(new C.dSk(A.ar(y.N),x)),v=J.R(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.bg(x,new C.dSl())
return x},
eYK(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.R(d),u=0;u<w;++u){t=C.b5S(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.R(s),u=0;u<w;++u){t=C.b5S(v.h(s,x[u]))
if(t.length!==0)return t}return""},
elo(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
eNF(d){var x
switch(d.a){case 0:x=B.d7
break
case 1:x=B.d7
break
case 2:x=B.dv
break
case 3:x=B.d1
break
default:x=null}return x},
eqE(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.R(d),j=y.j,i=j.b(k.h(d,m))&&J.c5(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.hf
x=A.a([],y.V)
w=A.ar(y.N)
for(k=J.ag(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.el()
if(v.b(u)){s=J.R(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.p(J.a_(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.p(J.a_(r))
if(p==null)p=""
if(D.dRi.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.p(J.a_(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.e0K(o==null?s.h(u,"foto"):o,!1)
s=A.h7(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.az(A.PX(t.a))
s=t.b=new C.DL(r,p,s)}else{s=u==null?l:B.b.p(J.a_(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.p(B.c.gN(n))
r=n.length>1?B.b.p(B.c.a5(B.c.ft(n,1),"\xb7")):""
if(t.b!==t)A.az(A.PX(t.a))
s=t.b=new C.DL(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.az(A.ys(t.a))
x.push(s)}return x},
eKn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fZ(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
eKp(d){return C.eKo(d)},
eKo(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.R(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bV(b4.a(b3.h(b6,a8)),y.N,y.z):B.bN
b4=C.nY(b3.h(b6,"id"))
x=C.nY(b3.h(b6,"tipo")).length===0?"movie":C.nY(b3.h(b6,"tipo"))
w=C.nY(b3.h(b6,"titulo"))
v=C.nY(b3.h(b6,"titulo_original"))
u=C.nY(b3.h(b6,"sinopse"))
t=C.nY(b3.h(b6,"ano"))
s=A.c6(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c6(b3.h(b6,b0))
r=r==null?a9:B.k.aa(r)
if(r==null)r=A.b8(C.nY(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.e0K(b3.h(b6,"poster_url"),!1)
p=C.e0K(b3.h(b6,"backdrop_url"),!0)
o=C.nY(b3.h(b6,"trailer_youtube_id"))
n=C.erm(b3.h(b6,"generos"))
m=C.erm(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nY(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.b5v(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.b5v(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.nY(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.nY(h==null?b5.h(0,"classificacao"):h)
g=A.c6(b3.h(b6,b1))
g=g==null?a9:B.k.aa(g)
if(g==null){g=A.c6(b5.h(0,b1))
g=g==null?a9:B.k.aa(g)}if(g==null)g=0
f=A.c6(b3.h(b6,b2))
f=f==null?a9:B.k.aa(f)
if(f==null){f=A.c6(b5.h(0,b2))
f=f==null?a9:B.k.aa(f)}if(f==null)f=0
e=A.c6(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.nY(b5.h(0,"data_lancamento"))
a0=C.b5v(b5.h(0,"redes"))
a1=C.b5v(b5.h(0,"semelhantes"))
a2=C.b5v(b5.h(0,"premios"))
a3=C.eqE(b6)
a4=A.a3(a3).i("ab<1,c>")
a3=A.I(new A.ab(a3,new C.bA6(),a4),a4.i("au.E"))
a4=C.eqE(b6)
a5=C.f_l(b6)
a6=C.eYK(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.eKn(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nY(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
eJg(d){var x,w,v,u=null,t=B.c.eV(D.aaQ,new C.bub(d),new C.buc()),s=A.c6(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c6(d.h(0,"t"))
x=x==null?u:B.k.aa(x)
if(x==null)x=1
w=A.c6(d.h(0,"e"))
w=w==null?u:B.k.aa(w)
if(w==null)w=1
v=A.c6(d.h(0,"n"))
v=v==null?u:B.k.aa(v)
return new C.p8(t,s,x,w,v==null?0:v)},
euL(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.K(c9,d0)
for(x=0;x<18;++x){w=D.Qg[x]
v=A.V(c8,!0,!1,!1,!1)
d1.n(0,A.a5(w.c.toLowerCase(),v,""),w)}u=A.ar(c9)
t=A.a([],y.Z)
c9=A.I(d2,d0)
B.c.v(c9,D.Qg)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.J)(c9),++x){w=c9[x]
v=w.c
if(B.b.p(v).length===0)continue
s=A.V(c8,!0,!1,!1,!1)
r=A.a5(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d8p.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d8o.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d8n.h(0,v)
if(i==null)i=p==null?c7:p.a
if(i==null){i=w.y
if(!(i.length!==0))i=q==null?c7:q.y}h=w.ch
if(h.length!==0)g=h
else g=q==null?c7:q.ch
f=w.CW
if(f.length!==0)e=f
else e=q==null?c7:q.CW
d=w.cx
if(d.length!==0)a0=d
else a0=q==null?c7:q.cx
a1=w.z
if(a1.length!==0)a2=a1
else a2=q==null?c7:q.z
a3=w.Q
if(a3.length!==0)a4=a3
else a4=q==null?c7:q.Q
a5=w.cy
if(a5.length!==0)a6=a5
else{a6=p==null?c7:p.b
if(a6==null)a6=q==null?c7:q.cy}a7=w.db
if(a7.length!==0)a8=a7
else{a8=p==null?c7:p.c
if(a8==null)a8=q==null?c7:q.db}a9=w.fx
if(a9.length!==0)b0=a9
else b0=q==null?c7:q.fx
b1=w.fy
if(b1.length!==0)b2=b1
else b2=q==null?c7:q.fy
b3=w.id
if(b3>0)b4=b3
else b4=q==null?c7:q.id
b5=w.k1
if(b5>0)b6=b5
else b6=q==null?c7:q.k1
b7=w.k2
if(b7>0)b8=b7
else b8=q==null?c7:q.k2
b9=w.go
if(b9.length!==0)c0=b9
else c0=q==null?c7:q.go
c1=w.dx
if(c1.length!==0)c2=c1
else c2=q==null?c7:q.dx
c3=w.dy
if(c3.length!==0)c4=c3
else c4=q==null?c7:q.dy
c5=w.fr
if(c5.length!==0)c6=c5
else c6=q==null?c7:q.fr
if(l==null)l=w.e
s=o==null?s:o
o=m==null?n:m
n=j==null?k:j
m=i==null?w.y:i
k=g==null?h:g
j=e==null?f:e
i=a0==null?d:a0
h=a2==null?a1:a2
g=a4==null?a3:a4
f=a6==null?a5:a6
e=a8==null?a7:a8
d=b0==null?a9:b0
a0=b2==null?b1:b2
a1=b4==null?b3:b4
a2=b6==null?b5:b6
a3=b8==null?b7:b8
a4=c0==null?b9:c0
a5=c2==null?c1:c2
a6=c4==null?c3:c4
a7=c6==null?c5:c6
t.push(new C.fZ(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
ewt(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.ab(v,new C.e3w(),A.a3(v).i("ab<1,c>")).di(0)
x="Assista em: "+A.ka(v,6,A.M(v).c).a5(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.p(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hV(2,d.a,B.aZ,!1))
return B.c.a5(v,"\n\n")},
auq(d){return C.eXU(d)},
eXU(d){var x=0,w=A.m(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$auq=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dUv(k)
s=j==null?G.dUv(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.oK().eB(0,s),$async$auq)
case 9:r=a0
x=10
return A.b(A.A4(J.ng(J.avS(r)),!0,null,null),$async$auq)
case 10:q=a0
x=11
return A.b(q.jt(),$async$auq)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.aq(o)===0){v=null
x=1
break}n=new A.bL(new A.b0($.bc,y.J),y.a)
m=new A.pb(o,1,null,B.cl).ao(B.bBn)
l=A.el()
l.sfc(new A.ny(new C.dQi(m,l,n),null,new C.dQj(m,l,n),!0))
J.eCn(m,l.bq())
i=n.a.lJ(0,B.fg,new C.dQk())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
f=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$auq,w)},
a4S(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.lE("\u2026",B.c6,x,i,x,A.bB(x,x,x,x,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ah,B.bD,x,B.ia,B.bE)
w.Fo(h)
w.aj(d,new A.x(l,m))},
Nz(a6){var x=0,w=A.m(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Nz=A.i(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.as()
m=new A.AR(new A.yI())
s=A.a7F(m,D.HJ)
l=A.aD()
l.r=B.M.gB(0)
s.cM(D.HJ,l)
x=3
return A.b(C.auq(a6),$async$Nz)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.aD()
h.z=B.jy
s.ri(k,new A.ac(0,0,j,i),D.HJ,h)}j=A.aD()
j.sdP(A.bqq(B.G,D.dhZ,A.a([B.D.j(0.42),B.D.j(0.94)],y.W),null,B.O,null))
s.cM(D.HJ,j)
C.a4S(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.ky,900,1,B.q,34,72,64)
if(l){g=A.d6(D.asZ,Ao.SE)
J.bF(s.c.save())
s.c.clipRRect(A.o0(g),$.o1(),!0)
l=k.c
j=k.d
i=A.aD()
i.z=B.jy
s.ri(k,new A.ac(0,0,l,j),D.asZ,i)
s.c.restore()
i=A.aD()
i.r=B.f.j(0.35).gB(0)
i.b=B.aC
i.c=3
s.b9(g,i)}C.a4S(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gdz().length!==0)l.push(a6.gdz())
j=a6.as
if(j>0)l.push("Nota "+B.k.aZ(j,1))
C.a4S(s,B.c.a5(l,"  \xb7  "),1.25,B.jk,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.ab(l,new C.dYJ(),A.a3(l).i("ab<1,c>")).di(0)
f="Assista em "+A.ka(l,6,A.M(l).c).a5(0,", ")}e=A.d6(D.dMe,D.dzn)
l=A.aD()
l.r=B.o.gB(0)
s.b9(e,l)
C.a4S(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.oK().eB(0,"assets/images/logo-estudos-juridicos.webp"),$async$Nz)
case 8:r=a8
x=9
return A.b(A.A4(J.ng(J.avS(r)),!0,null,null),$async$Nz)
case 9:q=a8
x=10
return A.b(q.jt(),$async$Nz)
case 10:p=a8.b
J.bF(s.c.save())
l=A.d6(D.asY,D.dzm)
s.c.clipRRect(A.o0(l),$.o1(),!0)
l=p.c
j=p.d
i=A.aD()
i.z=B.jy
s.ri(p,new A.ac(0,0,l,j),D.asY,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a2(a5)
n=A.ak(a5)
x=7
break
case 4:x=2
break
case 7:C.a4S(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.q,36,176,1228)
C.a4S(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c4,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.ccJ[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d6(new A.ac(a0,1240,a0+a3,1288),B.w4)
$.as()
j=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
j.r=B.f.j(0.14).gB(0)
s.b9(l,j)
C.a4S(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.A2().asQ(1080,1350),$async$Nz)
case 12:x=11
return A.b(a8.rN(B.EX),$async$Nz)
case 11:a4=a8
if(a4==null)throw A.y(A.aX("imagem de compartilhar vazia"))
v=J.ng(B.el.gcS(a4))
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Nz,w)},
ea0(){var x,w
try{x=$.b4().b
x===$&&A.e()
return x}catch(w){return null}},
ewf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e2F(),j=A.a3(d),i=j.i("W<1>"),h=i.i("L.E"),g=A.I(new A.W(d,new C.e2u(),i),h)
B.c.bg(g,new C.e2v())
x=y.S
j=A.bX(d,0,A.cv(20,"count",x),j.c).bA(0)
x=A.bX(g,0,A.cv(20,"count",x),A.a3(g).c).bA(0)
w=A.ka(new A.W(d,new C.e2w(k),i),20,h)
w=A.I(w,A.M(w).i("L.E"))
v=A.ka(new A.W(d,new C.e2x(k),i),20,h)
v=A.I(v,A.M(v).i("L.E"))
u=A.ka(new A.W(d,new C.e2y(k),i),20,h)
u=A.I(u,A.M(u).i("L.E"))
t=A.ka(new A.W(d,new C.e2z(k),i),20,h)
t=A.I(t,A.M(t).i("L.E"))
s=A.ka(new A.W(d,new C.e2A(),i),20,h)
s=A.I(s,A.M(s).i("L.E"))
r=A.ka(new A.W(d,new C.e2B(),i),20,h)
r=A.I(r,A.M(r).i("L.E"))
q=A.a([new A.X("Em alta",j),new A.X("Maiores notas",x),new A.X("Criminal",w),new A.X("Tribunal e J\xfari",v),new A.X("Advocacia",u),new A.X("Direitos Humanos",t),new A.X("S\xe9ries jur\xeddicas",s),new A.X("Document\xe1rios",r)],y.X)
p=new A.ab(q,new C.e2C(),y.E).di(0)
j=A.ar(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.J)(d),++o)j.v(0,d[o].ay)
n=A.I(j,j.$ti.c)
B.c.el(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.J)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.ka(new A.W(d,new C.e2D(m),i),20,h)
l=A.I(x,A.M(x).i("L.E"))
if(l.length>=2)q.push(new A.X(m,l))}j=y._
j=A.I(new A.W(q,new C.e2E(),j),j.i("L.E"))
return j},
eOJ(d,e){return new C.Ls(e,d,null)},
dRR(d,e){var x=d.r
if(x.length!==0)return A.dR(A.q(e),new A.aK(B.Q,null,B.bK,B.u,A.a([C.eaK(d,e),G.brP(B.v,new C.dRS(),B.b3,new C.dRT(),!1,G.ecD(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.eaK(d,e)},
eaK(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.eZ,D.aTy],t),A.a([B.oQ,D.aTw],t),A.a([D.aYT,D.aTu],t),A.a([D.aV9,D.aUV],t)][B.m.a3(Math.abs(B.b.gG(s)),4)]
t=A.q(e)
x=A.ah(E.eF,1)
w=y.p
s=A.a([D.by4,B.bJ,new A.bR(1,B.ap,A.d(s,u,3,B.x,u,u,D.e6P,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ai,A.d(v,u,1,u,u,u,L.of,u,u,u)],w))
return A.u(u,A.w(s,B.n,u,B.d,B.e,0,B.j),B.u,u,u,new A.r(u,u,x,t,u,new A.aY(B.aI,B.b2,B.O,r,u,u),B.l),u,u,u,u,B.hb,u,u,u)},
dQU:function dQU(){},
dQV:function dQV(){},
vd:function vd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dSk:function dSk(d,e){this.a=d
this.b=e},
dSm:function dSm(d){this.a=d},
dSl:function dSl(){},
z7:function z7(d,e){this.a=d
this.b=e},
DL:function DL(d,e,f){this.a=d
this.b=e
this.c=f},
fZ:function fZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5
_.id=a6
_.k1=a7
_.k2=a8},
bA6:function bA6(){},
bA7:function bA7(){},
bA8:function bA8(){},
p8:function p8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bub:function bub(d){this.a=d},
buc:function buc(){},
e3w:function e3w(){},
dQi:function dQi(d,e,f){this.a=d
this.b=e
this.c=f},
dQj:function dQj(d,e,f){this.a=d
this.b=e
this.c=f},
dQk:function dQk(){},
dYJ:function dYJ(){},
e2F:function e2F(){},
e2u:function e2u(){},
e2v:function e2v(){},
e2w:function e2w(d){this.a=d},
e2x:function e2x(d){this.a=d},
e2y:function e2y(d){this.a=d},
e2z:function e2z(d){this.a=d},
e2A:function e2A(){},
e2B:function e2B(){},
e2C:function e2C(){},
e2D:function e2D(d){this.a=d},
e2E:function e2E(){},
Ls:function Ls(d,e,f){this.c=d
this.d=e
this.a=f},
b0R:function b0R(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=$
_.x=!1
_.y="todos"
_.z=null
_.Q=g
_.as=h
_.c=_.a=null},
ddP:function ddP(d){this.a=d},
ddG:function ddG(d){this.a=d},
ddH:function ddH(){},
ddi:function ddi(){},
ddj:function ddj(){},
ddk:function ddk(){},
dds:function dds(d){this.a=d},
ddt:function ddt(){},
ddu:function ddu(){},
ddv:function ddv(d,e){this.a=d
this.b=e},
ddz:function ddz(d,e){this.a=d
this.b=e},
ddA:function ddA(d,e){this.a=d
this.b=e},
ddB:function ddB(d,e){this.a=d
this.b=e},
ddC:function ddC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddw:function ddw(d){this.a=d},
ddx:function ddx(){},
ddy:function ddy(){},
ddI:function ddI(){},
ddD:function ddD(d,e,f){this.a=d
this.b=e
this.c=f},
ddn:function ddn(d,e){this.a=d
this.b=e},
ddE:function ddE(d,e,f){this.a=d
this.b=e
this.c=f},
ddh:function ddh(d,e){this.a=d
this.b=e},
ddg:function ddg(d,e){this.a=d
this.b=e},
dde:function dde(d,e){this.a=d
this.b=e},
ddf:function ddf(d,e){this.a=d
this.b=e},
ddN:function ddN(d,e){this.a=d
this.b=e},
ddM:function ddM(d,e){this.a=d
this.b=e},
ddO:function ddO(d,e){this.a=d
this.b=e},
ddL:function ddL(d,e){this.a=d
this.b=e},
ddK:function ddK(){},
ddJ:function ddJ(d,e){this.a=d
this.b=e},
ddF:function ddF(){},
ddq:function ddq(d){this.a=d},
ddp:function ddp(d,e){this.a=d
this.b=e},
ddd:function ddd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ddc:function ddc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dd8:function dd8(d){this.a=d},
dd9:function dd9(d){this.a=d},
dda:function dda(d,e){this.a=d
this.b=e},
dd7:function dd7(d,e){this.a=d
this.b=e},
ddb:function ddb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dd6:function dd6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dd5:function dd5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dd4:function dd4(){},
ddm:function ddm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddl:function ddl(){},
ddo:function ddo(d){this.a=d},
ddr:function ddr(d,e){this.a=d
this.b=e},
aiF:function aiF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dRT:function dRT(){},
dRS:function dRS(){},
Tq:function Tq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPq:function aPq(){var _=this
_.e=_.d=$
_.c=_.a=null},
caG:function caG(d,e){this.a=d
this.b=e},
caQ:function caQ(d){this.a=d},
caS:function caS(d){this.a=d},
caR:function caR(d,e){this.a=d
this.b=e},
caW:function caW(d){this.a=d},
caP:function caP(d){this.a=d},
caX:function caX(d,e){this.a=d
this.b=e},
caY:function caY(d){this.a=d},
caZ:function caZ(d){this.a=d},
cb_:function cb_(d){this.a=d},
cb0:function cb0(d,e){this.a=d
this.b=e},
cb1:function cb1(d,e){this.a=d
this.b=e},
caT:function caT(d,e){this.a=d
this.b=e},
cb2:function cb2(){},
caV:function caV(){},
caU:function caU(d){this.a=d},
caO:function caO(){},
caF:function caF(d,e){this.a=d
this.b=e},
caE:function caE(d,e,f){this.a=d
this.b=e
this.c=f},
caB:function caB(d){this.a=d},
caC:function caC(){},
caD:function caD(d,e){this.a=d
this.b=e},
caI:function caI(d,e){this.a=d
this.b=e},
caL:function caL(){},
caM:function caM(d,e){this.a=d
this.b=e},
caN:function caN(d,e,f){this.a=d
this.b=e
this.c=f},
caH:function caH(){},
caJ:function caJ(d,e){this.a=d
this.b=e},
caK:function caK(d,e){this.a=d
this.b=e},
a3s:function a3s(d,e,f){this.c=d
this.d=e
this.a=f},
cHf:function cHf(){},
cHg:function cHg(d){this.a=d},
cHh:function cHh(d){this.a=d},
evv(d){var x=null,w=G.dUv(d)
if(w!=null)return new A.C7(new A.DK(w,x,x),780,x,!1)
return new A.C7(new A.pb(d,1,x,B.cl),780,x,!1)}},D,G,A2,L,K,O,H,A3,A4,A5,P,A6,A7,A8,Q,A9,Aa,Ab,R,Ac,Ad,Ae,S,T,Af,U,Ag,F,M,Ah,N,Ai,Aj,V,Ak,Al,Am,An,Ao,W,Ap,Aq,X,Y,Ar,As,At,Au,Av,Aw,Z,Ax
J=c[1]
A=c[0]
B=c[2]
E=c[786]
I=c[769]
A_=c[802]
A0=c[789]
A1=c[790]
C=a.updateHolder(c[25],C)
D=c[785]
G=c[104]
A2=c[547]
L=c[428]
K=c[439]
O=c[791]
H=c[794]
A3=c[796]
A4=c[437]
A5=c[325]
P=c[430]
A6=c[425]
A7=c[525]
A8=c[788]
Q=c[801]
A9=c[147]
Aa=c[798]
Ab=c[179]
R=c[592]
Ac=c[787]
Ad=c[433]
Ae=c[670]
S=c[308]
T=c[461]
Af=c[286]
U=c[594]
Ag=c[593]
F=c[446]
M=c[441]
Ah=c[464]
N=c[491]
Ai=c[438]
Aj=c[793]
V=c[548]
Ak=c[616]
Al=c[799]
Am=c[795]
An=c[740]
Ao=c[803]
W=c[432]
Ap=c[800]
Aq=c[797]
X=c[349]
Y=c[792]
Ar=c[219]
As=c[376]
At=c[653]
Au=c[666]
Av=c[274]
Aw=c[313]
Z=c[404]
Ax=c[570]
C.vd.prototype={
gacm(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
cah(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.f65(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.p(d),B.aZ,!0)},
aJ(){var x,w=this,v=A.K(y.N,y.z)
v.n(0,"nome",w.a)
v.n(0,"tipo",w.b)
x=w.c
if(x.length!==0)v.n(0,"logo_url",x)
x=w.d
if(x.length!==0)v.n(0,"url",x)
x=w.e
if(x.length!==0)v.n(0,"android_url",x)
x=w.f
if(x.length!==0)v.n(0,"ios_url",x)
return v}}
C.z7.prototype={
P(){return"StatusFilme."+this.b}}
C.DL.prototype={
aJ(){var x,w=A.K(y.N,y.z)
w.n(0,"nome",this.a)
x=this.b
if(x.length!==0)w.n(0,"personagem",x)
x=this.c
if(x.length!==0)w.n(0,"foto_url",x)
return w}}
C.fZ.prototype={
gdz(){var x,w=this.at
if(w<=0)return""
x=B.m.ag(w,60)
w=""+B.m.a3(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aJ(){var x,w=this,v=w.CW,u=A.a3(v).i("ab<1,U<c,@>>")
v=A.I(new A.ab(v,new C.bA7(),u),u.i("au.E"))
u=w.cx
x=A.a3(u).i("ab<1,U<c,@>>")
u=A.I(new A.ab(u,new C.bA8(),x),x.i("au.E"))
x=y.N
return A.a6(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a6(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.p8.prototype={
UP(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.p8(w,v,u,t,e==null?x.e:e)},
c31(d){var x=null
return this.UP(x,d,x,x,x)},
c39(d){var x=null
return this.UP(x,x,d,x,x)},
c2n(d){var x=null
return this.UP(d,x,x,x,x)},
c3f(d){var x=null
return this.UP(x,x,x,x,d)},
c3N(d,e){return this.UP(null,null,d,e,null)},
aJ(){var x=this
return A.a6(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Ls.prototype={
J(){var x=y.N,w=new A.z8()
$.Al()
w.hc(0)
return new C.b0R(D.Qg,A.K(x,y.G),A.ar(x),A.ar(x),w)}}
C.b0R.prototype={
gaeu(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Qr()
$.aO.p1$.push(new C.ddP(this))},
Jg(){return this.bMP()},
bMP(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jg=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=G.ewF(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.iZ(f,o,null,r)
m.nh(f,o,null,s)
l=m.jr(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.ba(l,l.gD(0),k.i("ba<au.E>")),k=k.i("au.E");j.t();){i=j.d
i=G.ecD(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a5l(i,h,null).b8(new C.ddG(g),t).bU(new C.ddH()))}x=6
return A.b(A.er(m,!1,t),$async$Jg)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$Jg,w)},
Qr(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Qr=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Qr)
case 7:r=e
k=r.fj("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.hp(k,A.a3(k).c)
q=A.bh(J.v(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bw(0,q,null))
s.e=J.mG(p,new C.ddi(),y.N,y.G)}o=A.bh(J.v(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dE(y.j.a(B.R.bw(0,o,null)),y.P)
k=new A.ab(k,C.etU(),A.M(k).i("ab<b7.E,fZ>")).bI(0,new C.ddj())
j=A.I(k,k.$ti.i("L.E"))
n=j
if(J.aq(n)!==0)s.d=C.euL(n)}u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a2(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.ddk())
if(s.c!=null)s.Jg()
s.awX()
h=C.ea0()
if(h==null){x=1
break}x=8
return A.b(A.er(A.a([s.Hv(h),s.C_(h)],y.M),!1,y.H),$async$Qr)
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qr,w)},
Hv(d){return this.bmb(d)},
bmb(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$Hv=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.fW(new C.dds(d),null,1000),$async$Hv)
case 6:s=f
n=J.dE(s,y.P)
n=new A.ab(n,C.etU(),A.M(n).i("ab<b7.E,fZ>")).bI(0,new C.ddt())
m=A.I(n,n.$ti.i("L.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bj(),$async$Hv)
case 9:q=f
n=r
l=A.a3(n).i("ab<1,U<c,@>>")
n=A.I(new A.ab(n,new C.ddu(),l),l.i("au.E"))
x=10
return A.b(q.aW("String","tematica_obras_cache_v3",B.R.bo(n,null)),$async$Hv)
case 10:if(t.c!=null){t.l(new C.ddv(t,r))
t.Jg()
t.awX()}case 8:v=1
x=5
break
case 3:v=2
j=u.pop()
p=A.a2(j)
o=A.ak(j)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Hv,w)},
C_(d){return this.bmc(d)},
bmc(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$C_=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k={}
j=d.gaP().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}x=7
return A.b(A.fW(new C.ddz(d,r),null,1000),$async$C_)
case 7:q=a0
x=8
return A.b(A.fW(new C.ddA(d,r),null,1000),$async$C_)
case 8:p=a0
k.a=Aw.bd
u=10
f=k
x=13
return A.b(A.fW(new C.ddB(d,r),null,1000),$async$C_)
case 13:f.a=a0
u=4
x=12
break
case 10:u=9
h=t.pop()
o=A.a2(h)
n=A.ak(h)
x=12
break
case 9:x=4
break
case 12:if(s.c==null){x=1
break}s.l(new C.ddC(k,s,q,p))
x=14
return A.b(s.zk(),$async$C_)
case 14:u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a2(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C_,w)},
IT(d){var x=this.e.h(0,d.a)
return x==null?D.d8P:x},
zk(){var x=0,w=A.m(y.H),v=this,u,t
var $async$zk=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bj(),$async$zk)
case 2:u=e
t=v.e
x=3
return A.b(u.aW("String","filmes_juridicos_marcas_v1",B.R.bo(t.rt(t,new C.ddI(),y.N,y.P),null)),$async$zk)
case 3:t=v.f
t=A.I(t,A.M(t).c)
x=4
return A.b(u.aW("StringList","tematica_favoritos_local_v1",t),$async$zk)
case 4:return A.k(null,w)}})
return A.l($async$zk,w)},
Cc(d,e){return this.bqL(d,e)},
bqL(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cc=A.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.ddD(s,d,e))
x=3
return A.b(s.zk(),$async$Cc)
case 3:n=d.a
m=e.a
l=m.b
Av.Ab("filmes-juridicos",n+":"+l,0)
u=5
r=C.ea0()
k=r
if(k==null)j=null
else{k=k.gaP().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.R(n,"reserva-")){x=1
break}x=m===D.An?8:10
break
case 8:m=y.N
x=11
return A.b(r.a1("tematica_watchlist").MF(A.a6(["user_id",q,"obra_id",n],m,m)),$async$Cc)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_watchlist").hw(0).ab("user_id",q).ab("obra_id",n),$async$Cc)
case 12:case 9:m=r.a1("tematica_progresso")
k=B.k.K(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.MF(A.a6(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.K(e.e,0,5)],y.N,y.K)),$async$Cc)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a2(f)
o=A.ak(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cc,w)},
If(d){return this.bg6(d)},
bg6(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$If=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.ddn(s,d))
x=3
return A.b(s.zk(),$async$If)
case 3:u=5
r=C.ea0()
n=r
if(n==null)m=null
else{n=n.gaP().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.R(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a1("tematica_favoritos").MF(A.a6(["user_id",q,"obra_id",n],l,l)),$async$If)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_favoritos").hw(0).ab("user_id",q).ab("obra_id",n),$async$If)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a2(j)
o=A.ak(j)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$If,w)},
gbum(){var x,w,v,u,t=A.ar(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v)t.v(0,x[v].ay)
u=A.I(t,t.$ti.c)
B.c.el(u)
return u},
aIo(d){var x=B.b.p(this.r),w=this.d,v=A.a3(w).i("W<1>")
x=A.I(new A.W(w,new C.ddE(this,d,x.toLowerCase()),v),v.i("L.E"))
return x},
awX(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.p(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aO.p1$.push(new C.ddh(u,v))
return}}},
Ie(d){return this.bdq(d)},
bdq(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$Ie=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bm(new C.ddg(v,d),null,y.z)
x=2
return A.b(A.af(t,!1).al(u),$async$Ie)
case 2:return A.k(null,w)}})
return A.l($async$Ie,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ae(d,B.Y,n).w.a.a>=1024,l=m?32:16,k=p.aIo(p.gaeu()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ae(d,B.by,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.P(0,n,0,0),p.bkr(m),o),p.bKM(d,i,m,h)],j)
x=A.dn(A.F(A.a([p.O4("descobrir",A6.OU,"Descobrir"),p.O4("quero",B.d7,"Quero ver"),p.O4("assistindo",B.dv,"Assistindo"),p.O4("visto",B.d1,"J\xe1 vi"),p.O4("favoritos",B.cj,"Favoritos")],j),B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)
w=A.a([],j)
for(v=0;v<4;++v){u=D.cvG[v]
w.push(new A.B(W.iQ,p.aAN(u.b,p.y===u.a,new C.ddN(p,u),!0),o))}for(t=p.gbum(),s=t.length,v=0;v<t.length;t.length===s||(0,A.J)(t),++v){r=t[v]
w.push(new A.B(W.iQ,p.aAN(r,p.z===r,new C.ddO(p,r),!0),o))}n=A.a([new A.aK(B.Q,o,B.X,B.h,n,o),new A.B(new A.P(l,16,l,0),A.w(A.a([x,B.J,A.dn(A.F(w,B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)],j),B.n,o,B.d,B.e,0,B.j),o)],j)
if(k.length===0){j=A.q(20)
n.push(new A.B(new A.P(l,24,l,0),A.u(o,D.b_q,B.h,o,o,new A.r(B.y,o,A.ah(E.eF,1),j,o,o,B.l),o,o,o,o,B.lq,o,o,1/0),o))}else if(p.gaeu()==="descobrir"&&B.b.p(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.ewf(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){q=x[v]
j.push(p.alO(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.alO(B.b.p(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.bC(o,B.M,A.bv(!0,o,n,o,o,V.yc,o,o,B.C,!1),o,o,o)},
alO(d,e,f){var x=null
return new A.B(Ac.a0K,A.w(A.a([new A.B(new A.P(f,0,f,0),A.d(d,x,x,x,x,x,M.fF,x,x,x),x),B.z,new A.aa(x,259,S.fX(!0,180,x,new C.ddJ(this,e),J.aq(e),x,new A.P(f,0,0,0),B.ep,x,B.a9,new C.ddK(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.j),new A.z("filmes-secao-"+d,y.O))},
bKM(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cN(0,new A.qx(G.brP(D.WC,new C.ddF(),B.b3,p,!0,C.evv(x),D.fdP,p),D.WC,!0,p),p,0,0,0))
u.push(D.dyM)
u.push(D.dyp)
t=f?32:16
s=f?32:16
r=this.azh(d)
q=A.d("Filmes",p,p,p,p,p,A.ad(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A8.abm,p,p),p,p,p)
u.push(A.cN(0,new A.B(new A.P(t,12+g,s,20),A.w(A.a([r,B.bJ,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ad(p,p,D.aV7,p,p,p,p,p,o,p,p,f?34:30,B.bG,p,B.q,p,1.02,!0,p,p,p,p,p,D.cZ1,p,p),p,p,p),B.L,D.esq],v),B.n,p,B.d,B.e,0,B.j),p),p,0,0,0))
return A.u(p,new A.aK(B.Q,p,B.X,B.u,u,p),B.a1,p,p,D.aK9,p,w,D.ffj,p,p,p,p,p)},
bkr(d){var x,w=null,v=A.ad(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.u(w,A0.ve,B.h,w,w,B.i8,w,40,w,B.DD,w,w,w,40),t=new A.aa(w,60,A.d3(w,B.t,!1,w,!0,B.u,w,A.d5(),w,w,w,w,w,w,2,A.em(w,new A.cc(4,A.q(999),new A.at(B.f.j(0.15),1,B.B,-1)),w,B.fT,w,w,w,w,!0,new A.cc(4,A.q(999),new A.at(B.f.j(0.15),1,B.B,-1)),w,w,w,w,w,A1.qB,!0,w,w,w,w,new A.cc(4,A.q(999),O.Xc),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,D.fh_,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.ddq(this),w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.l6,!0,B.ah,w,B.b1,w,w,w,w),w)
v=d?B.cL:B.fd
u=d?B.uI:B.yp
x=y.p
return A.u(w,new A.aK(B.Q,w,B.X,B.u,A.a([Y.arS,new A.B(u,d?A.F(A.a([D.baO,B.ez,new A.aa(520,w,t,w)],x),B.i,w,B.d,B.e,0,w):A.w(A.a([D.enO,B.Z,t],x),B.i,w,B.d,B.e,0,B.j),w)],x),w),B.a1,w,w,new A.r(w,w,w,v,w,B.z1,B.l),w,w,D.fk0,w,w,w,w,w)},
bcX(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.af(x,!1).al(A.bm(new C.ddd(w,this,d,e,f),new A.fB("/filmes-juridicos/"+d,null),y.z))},
O4(d,e,f){var x,w,v=null,u=this.gaeu()===d,t=u?1.15:1
t=Ab.aE_(new C.ddl(),v,A.am(e,u?B.o:B.f0,v,v,v,28),t)
x=u?B.f:B.ca
x=A.d(f,v,v,v,v,v,A.ad(v,v,x,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
w=u?B.o:B.K
return A.cb(B.bs,new A.B(D.b5o,A.w(A.a([t,X.fk,x,B.ai,A.u(v,v,B.h,v,v,new A.r(w,v,v,A.q(999),v,v,B.l),v,3,v,v,v,v,v,34)],y.p),B.i,v,B.d,B.e,0,B.j),v),B.E,!1,new A.z("filmes-acao-"+d,y.O),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.ddm(this,d,e,f),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
azh(d){return new A.dV(new C.ddo(d),"Voltar",null)},
aAN(d,e,f,g){var x,w=null,v=e?B.o:B.y,u=A.q(999),t=A.ah(e?B.o:E.eF,1)
if(e)x=B.f
else x=B.ca
return A.cb(w,A.u(w,A.d(d,w,w,w,w,w,A.ad(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.r(v,w,t,u,w,w,B.l),w,w,w,w,Ak.nH,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
blF(d){return new C.aiF(d,this.IT(d),this.f.k(0,d.a),new C.ddr(this,d),null)}}
C.aiF.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cN(0,C.dRR(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.D.j(0.65)
w=A.q(999)
m.push(A.b9(s,A.u(s,A.F(A.a([D.btY,Aj.TJ,A.d(B.k.aZ(l,1),s,s,s,s,s,T.lN,s,s,s)],n),B.i,s,B.d,B.F,0,s),B.h,s,s,new A.r(x,s,s,w,s,s,B.l),s,s,s,s,D.b9g,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dyD)
l=t.d
x=l.a
if(x!==D.wn){w=x===D.wo&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.q(999)
m.push(A.b9(w,A.u(s,A.d(C.elo(x),s,1,B.x,s,s,T.lN,B.I,s,s),B.h,s,s,new A.r(v,s,s,u,s,s,B.l),s,s,s,s,D.b9s,s,s,s),s,s,8,8,s,s))}x=x===D.wo
if(x&&q.b!=="tv")m.push(A.b9(8,A9.a6M(4,B.o,B.o,B.cH,!1,B.k.K(l.b,0,1)),s,s,8,8,s,s))
w=A.d(q.c,s,2,B.x,s,s,Ax.AY,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cb(s,new A.aa(132,259,A.w(A.a([new A.aa(132,198,new A.aK(B.Q,s,B.X,B.u,m,s),new A.z("filmes-capa-"+p,o)),B.L,new A.aa(s,34,w,s),B.cu,new A.aa(s,16,A.d(B.c.a5(v," \xb7 "),s,1,B.x,s,s,D.eaP,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.j),s),B.E,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
grw(){return this.c}}
C.Tq.prototype={
J(){return new C.aPq()},
ccq(d){return this.f.$1(d)},
cc8(){return this.r.$0()},
grw(){return this.c}}
C.aPq.prototype={
gof(){var x=this.d
return x===$?this.d=this.a.d:x},
gaho(){var x=this.e
return x===$?this.e=this.a.e:x},
Qs(d){this.l(new C.caG(this,d))
this.a.ccq(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ae(a2,B.Y,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=G.brP(D.aCh,new C.caQ(e),B.b3,h,!1,C.evv(!a1?a0:e.r),h,h)
else a0=C.eaK(e,0)
a1=A.cN(0,new A.c9(new A.r(h,h,h,h,h,new A.aY(B.aQ,B.aY,B.O,A.a([B.D.j(0.15),B.M],y.W),h,h),B.l),B.aw,h,h),h,0,0,0)
x=e.c
w=A.b5(h,!0,h,A.cb(h,A.u(h,D.bB1,B.h,h,h,new A.r(B.D.j(0.45),h,A.ah(B.f.j(0.2),1),h,h,h,B.af),h,48,h,h,h,h,h,48),B.E,!1,D.flJ,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.caR(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h)
v=B.D.j(0.45)
u=A.ah(B.f.j(0.2),1)
t=i.gaho()?B.dt:B.cj
s=y.p
u=A.a([new A.aa(1/0,300,a0,h),a1,new A.B(new A.P(d,16,d,0),A.F(A.a([new A.dV(new C.caS(a2),"Voltar",h),B.bJ,w,B.ag,A.cb(h,A.u(h,A.am(t,i.gaho()?B.o:B.f,h,h,h,h),B.h,h,h,new A.r(v,h,u,h,h,h,B.af),h,48,h,h,h,h,h,48),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.caW(i),h,h,h,h,h,h,h,h,h,h,h,!1,B.at)],s),B.i,h,B.d,B.e,0,h),h)],s)
v=C.dRR(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.eaV,h,h,h)],s)
a0=e.d
if(a0.length!==0&&a0!==x)B.c.v(t,A.a([B.aa,A.d(a0,h,h,h,h,h,K.ja,h,h,h)],s))
t.push(B.Z)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.ts(a1)],s)
w=e.f
if(w.length!==0)a1.push(i.ts(w))
if(e.gdz().length!==0)a1.push(i.ts(e.gdz()))
w=e.as
if(w>0)a1.push(i.ts("\u2605 "+B.k.aZ(w,1)))
for(w=a0.length,r=0;r<a0.length;a0.length===w||(0,A.J)(a0),++r){q=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
a1.push(A.u(h,A.d(a0[r],h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.l),h,h,h,h,I.fv,h,h,h))}for(a0=e.ax,w=y.S,a0=A.bX(a0,0,A.cv(3,f,w),A.a3(a0).c),q=a0.$ti,a0=new A.ba(a0,a0.gD(0),q.i("ba<au.E>")),q=q.i("au.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
a1.push(A.u(h,A.d(o,h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(n,n,n,n),h,h,B.l),h,h,h,h,I.fv,h,h,h))}t.push(A.cE(B.aG,a1,B.aX,h,8,8))
a0=A.F(A.a([new A.aa(104,156,v,h),B.ez,A.a1(A.w(t,B.n,h,B.d,B.e,0,B.j),1)],s),B.n,h,B.d,B.e,0,h)
a1=A.a([],s)
for(v=[D.An,D.wo,D.Ao],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.Ao?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.y
n=new A.ao(16,16)
p=new A.at(k.a===m?B.o:E.eF,1,B.B,-1)
a1.push(new A.aN(1,B.P,new A.B(new A.P(0,0,q,0),A.cb(h,A.u(h,A.w(A.a([A.am(C.eNF(m),B.f,h,h,h,22),X.fk,A.d(C.elo(m),h,h,h,h,h,B.iE,B.I,h,h)],s),B.i,h,B.d,B.e,0,B.j),B.h,h,h,new A.r(o,h,new A.br(p,p,p,p),new A.aC(n,n,n,n),h,h,B.l),h,h,h,h,O.a1W,h,h,h),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.caX(i,m),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),h),h))}a0=A.a([a0,B.cS,A.F(a1,B.i,h,B.d,B.e,0,h)],s)
if(i.gof().a===D.wo){a1=A.a([B.aR,new A.B(B.bl,A.d("Seu progresso",h,h,h,h,h,F.cK,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.F(A.a([A.a1(i.aBA("Temporada",i.gof().c,new C.caY(i)),1),B.V,A.a1(i.aBA("Epis\xf3dio",i.gof().d,new C.caZ(i)),1)],s),B.i,h,B.d,B.e,0,h))
else B.c.v(a1,A.a([A.afo(B.o,h,E.eF,h,h,1,0,h,new C.cb_(i),B.k.K(i.gof().b,0,1)),A.d(""+B.k.a6(i.gof().b*100)+"% assistido",h,h,h,h,h,K.ja,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aR)
a0.push(new A.B(B.bl,A.d("Sua nota",h,h,h,h,h,F.cK,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.bd(h,h,h,h,A.am(j<=(l===$?i.d=i.a.d:l).e?R.hT:Ag.jB,B.ar,h,h,h,30),h,h,new C.cb0(i,j),h,h,h,"Dar nota "+j+" de 5",h))}a0.push(A.F(a1,B.i,h,B.d,B.e,0,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.a7,new A.B(B.bl,A.d("Sinopse",h,h,h,h,h,F.cK,h,h,h),h),A.d(a1,h,h,h,h,h,D.UC,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aR,new A.B(B.bl,A.d("Por que assistir",h,h,h,h,h,F.cK,h,h,h),h),A.d(a1,h,4,B.x,h,h,D.UC,h,h,h),B.z,A.b5(h,!0,h,A.cb(h,A.u(h,D.dNY,B.h,h,h,new A.r(B.o,h,h,A.q(999),h,h,B.l),h,h,h,h,At.a1s,h,h,h),B.E,!1,D.fdi,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.cb1(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aR,new A.B(B.bl,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,F.cK,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.J)(a1),++r)x.push(new A.B(B.bl,A.F(A.a([D.btE,B.ag,new A.aN(1,B.P,A.d(a1[r],h,h,h,h,h,D.ea5,h,h,h),h)],s),B.n,h,B.d,B.e,0,h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,F.cK,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.J)(a1),++r){q=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
v.push(A.u(h,A.d(a1[r],h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.l),h,h,h,h,I.fv,h,h,h))}B.c.v(a0,A.a([B.Z,new A.B(B.bl,x,h),A.cE(B.aG,v,B.aX,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bp,new A.B(B.bl,A.d("Trailer",h,h,h,h,h,F.cK,h,h,h),h),A.cb(h,A.dR(A.q(18),new A.aK(B.v,h,B.X,B.u,A.a([A.i_("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.v,960,new C.cb2(),B.b3,!1,210,h,h,h,h,B.cl,1/0),A.u(h,D.bx7,B.h,h,h,B.i8,h,68,h,h,h,h,h,68)],s),h),B.a1,h),B.E,!1,D.fec,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.caT(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at)],s))
a1=e.fx
x=a1.length===0
if(!x||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,F.cK,h,h,h)
t=A.a([],s)
if(!x)t.push(i.ts("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)t.push(i.ts("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)t.push(i.ts(""+a1+" temporadas"))
a1=e.k1
if(a1>0)t.push(i.ts(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)t.push(i.ts("Cr\xedtica: "+B.k.aZ(a1,0)))
a1=e.go
if(a1.length!==0)t.push(i.ts("Lan\xe7amento: "+a1))
for(a1=e.dx,x=a1.length,r=0;r<a1.length;a1.length===x||(0,A.J)(a1),++r){q=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
t.push(A.u(h,A.d(a1[r],h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.l),h,h,h,h,I.fv,h,h,h))}B.c.v(a0,A.a([B.bp,new A.B(B.bl,v,h),A.cE(B.aG,t,B.aX,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,F.cK,h,h,h)
v=A.a([],s)
for(a1=A.bX(a1,0,A.cv(12,f,w),A.a3(a1).c),t=a1.$ti,a1=new A.ba(a1,a1.gD(0),t.i("ba<au.E>")),t=t.i("au.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
v.push(A.u(h,A.d(q,h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(o,o,o,o),h,h,B.l),h,h,h,h,I.fv,h,h,h))}B.c.v(a0,A.a([B.aR,new A.B(B.bl,x,h),A.cE(B.aG,v,B.aX,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,F.cK,h,h,h)
v=A.a([],s)
for(a1=A.bX(a1,0,A.cv(12,f,w),A.a3(a1).c),t=a1.$ti,a1=new A.ba(a1,a1.gD(0),t.i("ba<au.E>")),t=t.i("au.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ao(999,999)
p=new A.at(E.eF,1,B.B,-1)
v.push(A.u(h,A.d(q,h,h,h,h,h,H.oh,h,h,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(o,o,o,o),h,h,B.l),h,h,h,h,I.fv,h,h,h))}B.c.v(a0,A.a([B.aR,new A.B(B.bl,x,h),A.cE(B.aG,v,B.aX,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aR,new A.B(B.bl,A.d("Elenco",h,h,h,h,h,F.cK,h,h,h),h),new A.aa(h,150,S.fX(!0,180,h,new C.caU(e),A.bX(a1,0,A.cv(16,f,w),A.a3(a1).c).gD(0),h,h,B.ep,h,B.a9,new C.caV(),!1),h)],s))
a0.push(B.bp)
a0.push(i.bKd(e))
return A.bC(h,B.M,A.bv(!0,h,A.a([new A.aK(B.Q,h,B.X,B.u,u,h),new A.B(new A.P(d,4,d,0),A.w(a0,B.n,h,B.d,B.e,0,B.j),h)],s),h,h,V.yc,h,h,B.C,!1),h,h,h)},
bef(d){var x=null,w=this.c
w.toString
A.dL(B.K,x,new C.caF(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
C3(d){return this.boj(d)},
boj(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$C3=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.Nz(d),$async$C3)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a2(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a0(y.q).f.aQ(D.dWN)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dL(B.K,null,new C.caI(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$C3)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.V("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a5(o.toLowerCase(),n,"-")+".png"
n=$.rU()
l=A.a([Ar.T5(new Uint8Array(A.jc(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hF(0,Af.tG(A.a([m],y.s),l,o,C.ewt(d))),$async$C3)
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C3,w)},
GS(d,e){return this.be_(d,e)},
be_(d,e){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$GS=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jV(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.jf(p,B.ei,null),$async$GS)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a2(n)
r=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$GS,w)},
bqf(d){var x=A.ei(d),w=x==null?null:x.hT()
if(w==null)return""
x=new C.caL()
return A.n(x.$1(A.dk(w)))+"/"+A.n(x.$1(A.cK(w)))+"/"+A.cO(w)},
bKd(d){var x,w,v,u,t,s=this,r=null,q=s.bqf(d.Q),p=A.d("Onde assistir",r,r,r,r,r,F.cK,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bl,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A4.Ut,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ai,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.of,r,r,r)],n))
p.push(B.a7)
x=o.length
if(x===0)p.push(s.aA5("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.caM(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.J)(o),++w){v=o[w]
u=v.gacm()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.aA5(t,u,v.c,v.a,new C.caN(s,v,d)),B.Z],n))}p.push(D.eiv)
return A.w(p,B.n,r,B.d,B.e,0,B.j)},
aA5(d,e,f,g,h){var x=null,w=A.q(18),v=A.q(18),u=A.q(18),t=A.ah(E.eF,1),s=A.q(14),r=f.length===0?D.a4Y:A.i_(f,B.v,156,new C.caH(),B.b3,!1,x,x,x,x,"Logo de "+g,B.cl,x),q=y.p
return A.b5(x,!0,x,A.b3(!1,B.H,!0,w,A.aG(!1,v,!0,A.u(x,A.F(A.a([A.u(x,r,B.a1,x,x,new A.r(B.f,x,x,s,x,x,B.l),x,52,x,x,x,x,x,52),B.cd,A.a1(A.w(A.a([A.d(g,x,x,x,x,x,N.dM,x,x,x),B.cu,A.d(e,x,x,x,x,x,D.e2x,x,x,x)],q),B.n,x,B.d,B.e,0,B.j),1),B.ag,A.w(A.a([D.btu,B.aa,A.d(d,x,x,x,x,x,Ah.fl,B.I,x,x)],q),B.i,x,B.d,B.F,0,B.j)],q),B.i,x,B.d,B.e,0,x),B.h,x,B.KG,new A.r(x,x,t,u,x,x,B.l),x,x,x,x,B.hy,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.y,0,x,x,x,x,x,B.U),!1,x,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.S,x)},
ts(d){var x=null,w=A.q(999),v=A.ah(E.eF,1)
return A.u(x,A.d(d,x,x,x,x,x,H.oh,x,x,x),B.h,x,x,new A.r(B.y,x,v,w,x,x,B.l),x,x,x,x,I.fv,x,x,x)},
aBA(d,e,f){var x=null,w=A.q(16),v=A.ah(E.eF,1),u=y.p,t=A.w(A.a([A.d(d,x,x,x,x,x,L.of,x,x,x),A.d(""+e,x,x,x,x,x,M.fF,x,x,x)],u),B.n,x,B.d,B.e,0,B.j),s=A.bd(x,x,x,x,D.bua,x,x,new C.caJ(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.caK(f,e):x
return A.u(x,A.F(A.a([t,A.w(A.a([s,A.bd(x,x,x,x,D.bvG,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.i,x,B.d,B.e,0,B.j)],u),B.i,x,B.ev,B.e,0,x),B.h,x,x,new A.r(B.y,x,v,w,x,x,B.l),x,x,x,x,B.hx,x,x,x)}}
C.a3s.prototype={
A(d){var x=null,w=A.q(24),v=A.fp(new C.cHf(),A.dR(A.q(18),A.e6F(new Uint8Array(A.jc(this.d)),B.v,x,x,B.b5,B.cT,x,x,x),B.a1,x),B.kD,B.nD,x,x,new A.aM(0,1,y.t),y.i),u=B.f.j(0.06),t=A.q(14),s=y.p
return A.u(x,A.cp(!0,A.dn(A.w(A.a([D.ef5,B.aa,D.em6,B.a7,v,B.a7,A.u(x,A.d(C.ewt(this.c),x,x,x,x,x,D.e3G,x,x,x),B.h,x,x,new A.r(u,x,x,t,x,x,B.l),x,x,x,x,B.bc,x,x,x),B.a7,A.F(A.a([A.a1(A.fv(Am.oj,x,new C.cHg(d),x),1),B.ag,A.a1(A.cM(A3.ayx,D.ffk,new C.cHh(d),A.c_(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.i,x,B.d,B.e,0,x)],s),B.as,x,B.d,B.F,0,B.j),x,B.E,x,x,x,x,!1,B.C),B.W,!1),B.h,x,x,new A.r(B.qx,x,x,w,x,x,B.l),x,x,D.fiJ,B.bc,Aq.pd,x,x,x)},
grw(){return this.c}}
var z=a.updateTypes(["C(fZ)","c(vd)","C(z7)","z7()","p(fZ,fZ)","p(vd,vd)","c(DL)","U<c,@>(DL)","U<c,@>(vd)","C(fZ,N<c>)","c(+(c,N<fZ>))","C(+(c,N<fZ>))","b1<c,p8>(c,@)","U<c,@>(fZ)","p8()","b1<c,U<c,@>>(c,p8)","Tq(A)","~(p8)","a3s(A)","fZ(U<c,@>)"])
C.dQU.prototype={
$1(d){return J.a_(d)},
$S:25}
C.dQV.prototype={
$1(d){return d.length!==0},
$S:1}
C.dSk.prototype={
$2(d,e){var x,w,v,u,t,s=A.el()
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.nY(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.amd.h(0,C.nY(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cD(C.e0K(u==null?x.h(d,"logo"):u,!1),A.V("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sfc(new C.vd(v,w,u,C.b5S(t==null?x.h(d,"web_url"):t),C.b5S(x.h(d,"android_url")),C.b5S(x.h(d,"ios_url"))))}else{v=C.nY(d)
if(v.length===0)return
s.sfc(new C.vd(v,e,"","","",""))}if(this.a.E(0,s.bq().a.toLowerCase()+"|"+s.bq().b))this.b.push(s.bq())},
$S:285}
C.dSm.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.ag(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.ds(d),x=x.gU(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.p(J.a_(u))
if(u==null)u=""
t=D.amd.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.ag(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dSl.prototype={
$2(d,e){var x,w,v=D.ams.h(0,d.b)
if(v==null)v=9
x=D.ams.h(0,e.b)
w=B.m.ac(v,x==null?9:x)
return w!==0?w:B.b.ac(d.a,e.a)},
$S:z+5}
C.bA6.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.bA7.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bA8.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.bub.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.buc.prototype={
$0(){return D.wn},
$S:z+3}
C.e3w.prototype={
$1(d){return d.a},
$S:z+1}
C.dQi.prototype={
$2(d,e){var x
this.a.T(0,this.b.bq())
x=this.c
if((x.a.a&30)===0)x.cW(0,d.gl6(d))},
$S:187}
C.dQj.prototype={
$2(d,e){var x
this.a.T(0,this.b.bq())
x=this.c
if((x.a.a&30)===0)x.cW(0,null)},
$S:84}
C.dQk.prototype={
$0(){return null},
$S:12}
C.dYJ.prototype={
$1(d){return d.a},
$S:z+1}
C.e2F.prototype={
$2(d,e){return B.c.aN(e,B.b.ge_((B.c.a5(d.ay," ")+" "+B.c.a5(d.ax," ")).toLowerCase()))},
$S:z+9}
C.e2u.prototype={
$1(d){return d.as>0},
$S:z+0}
C.e2v.prototype={
$2(d,e){var x=B.k.ac(e.as,d.as)
return x!==0?x:B.b.ac(e.f,d.f)},
$S:z+4}
C.e2w.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.e2x.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.e2y.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.e2z.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.e2A.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.e2B.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.e2C.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.e2D.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.e2E.prototype={
$1(d){return J.c5(d.b)},
$S:z+11}
C.ddP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Jg()},
$S:5}
C.ddG.prototype={
$1(d){++this.a.a},
$S:24}
C.ddH.prototype={
$1(d){},
$S:13}
C.ddi.prototype={
$2(d,e){return new A.b1(d,C.eJg(J.cL(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.ddj.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.ddk.prototype={
$0(){},
$S:0}
C.dds.prototype={
$2(d,e){return this.a.a1("tematica_juridica_obras").aB(0,"*").bi(0,"id",!0).cO(d,e).aH(0,B.bh)},
$S:110}
C.ddt.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.ddu.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.ddv.prototype={
$0(){this.a.d=C.euL(this.b)},
$S:0}
C.ddz.prototype={
$2(d,e){return this.a.a1("tematica_favoritos").aB(0,"obra_id").ab("user_id",this.b).bi(0,"obra_id",!0).cO(d,e)},
$S:28}
C.ddA.prototype={
$2(d,e){return this.a.a1("tematica_watchlist").aB(0,"obra_id").ab("user_id",this.b).bi(0,"obra_id",!0).cO(d,e)},
$S:28}
C.ddB.prototype={
$2(d,e){return this.a.a1("tematica_progresso").aB(0,"obra_id,status,progresso,temporada,episodio,minha_nota").ab("user_id",this.b).bi(0,"obra_id",!0).cO(d,e)},
$S:28}
C.ddC.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cs(f.f,e)
for(r=J.ag(i.c),q=y.f;r.t();){x=r.gC(r)
J.be(d,A.n(J.v(q.a(x),h)))}f.f=d
for(d=J.ag(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cL(w,e,r)
p=J.v(v,h)
o=p==null?g:B.b.p(J.a_(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eV(D.aaQ,new C.ddw(v),new C.ddx())
m=A.c6(J.v(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c6(J.v(v,"temporada"))
l=l==null?g:B.k.aa(l)
if(l==null)l=1
k=A.c6(J.v(v,"episodio"))
k=k==null?g:B.k.aa(k)
if(k==null)k=1
j=A.c6(J.v(v,"minha_nota"))
j=j==null?g:B.k.aa(j)
if(j==null)j=0
p.n(0,u,new C.p8(n,m,l,k,j))}for(d=J.ag(i.d);d.t();){t=d.gC(d)
s=A.n(J.v(q.a(t),h))
f.e.bv(0,s,new C.ddy())}},
$S:0}
C.ddw.prototype={
$1(d){return d.b===C.nY(this.a.h(0,"status"))},
$S:z+2}
C.ddx.prototype={
$0(){return D.wn},
$S:z+3}
C.ddy.prototype={
$0(){return D.d8O},
$S:z+14}
C.ddI.prototype={
$2(d,e){return new A.b1(d,e.aJ(),y.Y)},
$S:z+15}
C.ddD.prototype={
$0(){var x=this.a,w=A.ca(x.e,y.N,y.G)
w.n(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.ddn.prototype={
$0(){var x,w=this.a,v=A.cs(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.ddE.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.IT(d)
switch(this.b){case"quero":x=u.a===D.An
break
case"assistindo":x=u.a===D.wo
break
case"visto":x=u.a===D.Ao
break
case"favoritos":x=v.f.k(0,d.a)
break
default:x=!0
break}if(!x)return!1
if(v.y==="filmes")x=d.b==="tv"||B.c.k(d.ay,w)
else x=!1
if(x)return!1
x=v.y
if(x==="series"&&d.b!=="tv")return!1
if(x==="docs"&&!B.c.k(d.ay,w))return!1
v=v.z
if(v!=null&&!B.c.k(d.ay,v))return!1
v=this.c
if(v.length===0)return!0
return B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),v)},
$S:z+0}
C.ddh.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Ie(this.b)},
$S:5}
C.ddg.prototype={
$1(d){var x=this.b,w=this.a
return new C.Tq(x,w.IT(x),w.f.k(0,x.a),new C.dde(w,x),new C.ddf(w,x),null)},
$S:z+16}
C.dde.prototype={
$1(d){return this.a.Cc(this.b,d)},
$S:z+17}
C.ddf.prototype={
$0(){return this.a.If(this.b)},
$S:0}
C.ddN.prototype={
$0(){var x=this.a
return x.l(new C.ddM(x,this.b))},
$S:0}
C.ddM.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.ddO.prototype={
$0(){var x=this.a
return x.l(new C.ddL(x,this.b))},
$S:0}
C.ddL.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.ddK.prototype={
$2(d,e){return B.V},
$S:11}
C.ddJ.prototype={
$2(d,e){return this.a.blF(J.v(this.b,e))},
$S:26}
C.ddF.prototype={
$3(d,e,f){return D.b_b},
$S:75}
C.ddq.prototype={
$1(d){var x=this.a
return x.l(new C.ddp(x,d))},
$S:2}
C.ddp.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.ddd.prototype={
$1(d){var x=this
return new A.lD(new C.ddc(x.a,x.b,x.c,x.d,x.e),null)},
$S:83}
C.ddc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ae(d,B.Y,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.p(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aIo(i),g=A.a3(h).i("W<1>"),f=A.I(new A.W(h,new C.dd8(k),g),g.i("L.E"))
if(i==="assistindo")B.c.bg(f,new C.dd9(j))
switch(i){case"descobrir":h="Filmes, series e documentarios para estudar Direito."
break
case"quero":h="Obras que voce separou para ver depois."
break
case"assistindo":h="Continue assistindo de onde parou, com seu progresso salvo."
break
case"visto":h="Obras que voce ja terminou."
break
case"favoritos":h="Suas obras favoritas, sempre a mao."
break
default:h=""
break}switch(i){case"quero":g="Nada aqui ainda. Abra uma obra em Descobrir e marque Quero ver."
break
case"assistindo":g="Nada aqui ainda. Abra uma obra e marque Assistindo para continuar depois."
break
case"visto":g="Nada aqui ainda. Quando terminar uma obra, marque Ja vi."
break
case"favoritos":g="Nada aqui ainda. Toque no coracao de uma obra para favoritar."
break
default:g="Nenhuma obra encontrada nesta busca."
break}x=y.O
w=j.azh(d)
v=A.am(o.d,B.o,n,n,n,26)
u=A.a1(A.d(o.e,n,n,n,n,n,M.fF,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.P(m,0,m,0),A.w(A.a([A.F(A.a([w,B.V,v,B.ag,u,A.d(""+t+" "+s,n,n,n,n,n,Aa.V1,n,n,n)],r),B.i,n,B.d,B.e,0,n),B.L,A.d(h,n,n,n,n,n,Al.ay8,n,n,n),B.a7,A.d3(n,B.t,!1,n,!0,B.u,n,A.d5(),n,n,n,n,n,n,2,A.em(n,new A.cc(4,A.q(999),B.A),n,As.ed,n,n,n,n,!0,n,n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.ja,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.buh,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.dda(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b1,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.j),n)],r)
if(f.length===0){j=A.q(20)
l.push(new A.B(new A.P(m,20,m,0),A.u(n,A.w(A.a([D.a4A,B.Z,A.d(g,n,n,n,n,n,P.AQ,B.I,n,n)],r),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.r(B.y,n,n,j,n,n,B.l),n,n,n,n,B.lq,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.ewf(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.J)(h),++q){p=h[q]
l.push(j.alO(p.a,p.b,m))}else l.push(new A.B(new A.P(m,20,m,0),A.d8(new C.ddb(j,f,d,e)),n))
return A.bC(n,B.M,A.cp(!0,A.bv(!0,n,l,n,n,D.b5w,n,n,B.C,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:569}
C.dd8.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.dd9.prototype={
$2(d,e){var x=this.a,w=B.k.ac(x.IT(e).b,x.IT(d).b)
return w!==0?w:B.b.ac(d.c,e.c)},
$S:z+4}
C.dda.prototype={
$1(d){return this.b.$1(new C.dd7(this.a,d))},
$S:2}
C.dd7.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.ddb.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.oi(w,B.E,new A.kW(B.m.K(B.k.dr(e.b/144),2,6),16,12,0.5096525096525096,w),new C.dd6(x.a,v,x.c,x.d),v.length,w,w,B.d6,!0)},
$S:160}
C.dd6.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return new A.cJ(B.aU,B.aI,B.h,new C.aiF(v,u.IT(v),u.f.k(0,w[e].a),new C.dd5(u,w,e,x.c,x.d),null),null)},
$S:1489}
C.dd5.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Ie(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.dd4())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.dd4.prototype={
$0(){},
$S:0}
C.ddm.prototype={
$0(){var x=this
return x.a.bcX(x.b,x.c,x.d)},
$S:0}
C.ddl.prototype={
$3(d,e,f){return A.eV(B.v,f,null,e,null,null)},
$C:"$3",
$R:3,
$S:51}
C.ddo.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.ddr.prototype={
$0(){return this.a.Ie(this.b)},
$S:0}
C.dRT.prototype={
$4(d,e,f,g){if(g)return e
return A.qR(e,B.ce,B.Db,f==null?0:1)},
$C:"$4",
$R:4,
$S:1490}
C.dRS.prototype={
$3(d,e,f){return B.hY},
$S:70}
C.caG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.caQ.prototype={
$3(d,e,f){return C.dRR(this.a,0)},
$S:118}
C.caS.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.caR.prototype={
$0(){return this.a.C3(this.b)},
$S:0}
C.caW.prototype={
$0(){var x=this.a
x.l(new C.caP(x))
x.a.cc8()},
$S:0}
C.caP.prototype={
$0(){var x=this.a
return x.e=!x.gaho()},
$S:0}
C.caX.prototype={
$0(){var x=this.a,w=x.gof(),v=this.b,u=x.gof().a===v?D.wn:v
return x.Qs(w.c3N(v===D.Ao?1:x.gof().b,u))},
$S:0}
C.caY.prototype={
$1(d){var x=this.a
return x.Qs(x.gof().c3f(d))},
$S:27}
C.caZ.prototype={
$1(d){var x=this.a
return x.Qs(x.gof().c2n(d))},
$S:27}
C.cb_.prototype={
$1(d){var x=this.a
return x.Qs(x.gof().c39(d))},
$S:48}
C.cb0.prototype={
$0(){var x=this.a,w=x.gof(),v=this.b
return x.Qs(w.c31(x.gof().e===v?0:v))},
$S:0}
C.cb1.prototype={
$0(){return this.a.bef(this.b)},
$S:0}
C.caT.prototype={
$0(){return this.a.GS("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.cb2.prototype={
$3(d,e,f){var x=null
return A.u(x,x,B.h,B.y,x,x,x,210,x,x,x,x,x,x)},
$S:46}
C.caV.prototype={
$2(d,e){return B.cd},
$S:11}
C.caU.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ah(E.eF,1),t=w.c
t=t.length===0?D.a4M:A.i_(t,B.v,216,new C.caO(),B.b3,!1,x,x,x,x,"Foto de "+v,B.cl,x)
u=A.a([A.u(x,t,B.a1,x,x,new A.r(B.y,x,u,x,x,x,B.af),x,72,x,x,x,x,x,72),B.L,A.d(v,x,2,B.x,x,x,A2.Vg,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.x,x,x,D.e1T,B.I,x,x))
return new A.aa(92,x,A.w(u,B.i,x,B.d,B.e,0,B.j),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.caO.prototype={
$3(d,e,f){return D.a4M},
$S:135}
C.caF.prototype={
$1(d){return A.Xy(new C.caE(this.a,this.b,d),!1,0.82,null,0.96,0.45)},
$S:190}
C.caE.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aR(A.u(r,r,B.h,r,r,new A.r(E.eF,r,r,A.q(999),r,r,B.l),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dRR(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e87,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gdz().length!==0)x.push(o.gdz())
w=o.as
if(w>0)x.push("Nota "+B.k.aZ(w,1))
w=y.p
x=A.a([p,B.bz,A.F(A.a([new A.aa(64,96,n,r),B.cd,A.a1(A.w(A.a([l,B.ai,A.d(B.c.a5(x," \xb7 "),r,r,r,r,r,K.ja,r,r,r)],w),B.n,r,B.d,B.e,0,B.j),1),A.bd(r,r,r,r,Ai.et,r,D.fjN,new C.caB(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r),B.cS,new A.B(B.bl,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,F.cK,r,r,r),r),A.d(o.y,r,r,r,r,r,D.ec4,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.cS,new A.B(B.bl,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,F.cK,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.J)(p),++v)n.push(new A.B(B.cm,A.F(A.a([D.bvp,B.ag,new A.aN(1,B.P,A.d(p[v],r,r,r,r,r,D.e71,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,F.cK,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.J)(p),++v){t=new A.ao(999,999)
s=new A.at(E.eF,1,B.B,-1)
l.push(A.u(r,A.d(p[v],r,r,r,r,r,H.oh,r,r,r),B.h,r,r,new A.r(B.y,r,new A.br(s,s,s,s),new A.aC(t,t,t,t),r,r,B.l),r,r,r,r,I.fv,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bl,n,r),A.cE(B.aG,l,B.aX,r,8,8),B.Z,D.etB],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.cS,new A.B(B.bl,A.d("Sinopse",r,r,r,r,r,F.cK,r,r,r),r),A.d(p,r,r,r,r,r,D.e6h,r,r,r)],w))
x.push(B.cS)
x.push(new A.B(B.bl,A.d("Onde assistir",r,r,r,r,r,F.cK,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.ab(p,new C.caC(),A.a3(p).i("ab<1,c>")).a5(0," \xb7 "),r,r,r,r,r,D.UC,r,r,r))
x.push(B.cS)
p=A.q(18)
x.push(A.u(r,D.ehH,B.h,r,r,new A.r(B.y,r,A.ah(E.eF,1),p,r,r,B.l),r,r,r,r,B.ad,r,r,r))
x.push(B.aR)
x.push(A.b5(r,!0,r,A.cb(r,A.u(r,D.dOc,B.h,r,r,new A.r(B.o,r,r,A.q(999),r,r,B.l),r,r,r,r,B.ih,r,r,r),B.E,!1,D.fbV,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.caD(this.a,o),r,r,r,r,r,r,r,r,r,r,r,!1,B.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.S,r))
return A.u(r,A.bv(!0,r,x,e,r,D.b8n,r,r,B.C,!1),B.h,r,r,D.aLB,r,r,D.fhJ,r,r,r,r,r)},
$S:620}
C.caB.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.caC.prototype={
$1(d){return d.a+" ("+d.gacm().toLowerCase()+")"},
$S:z+1}
C.caD.prototype={
$0(){return this.a.C3(this.b)},
$S:0}
C.caI.prototype={
$1(d){return new C.a3s(this.b,this.a.a,null)},
$S:z+18}
C.caL.prototype={
$1(d){return B.b.aO(B.m.q(d),2,"0")},
$S:32}
C.caM.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.p(x.c),B.aZ,!0)
return this.a.GS(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.caN.prototype={
$0(){var x=this.b,w=this.c
return this.a.GS(x.cah(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.caH.prototype={
$3(d,e,f){return D.a4Y},
$S:135}
C.caJ.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.caK.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cHf.prototype={
$3(d,e,f){var x=null,w=B.k.K(e,0,1)
return A.fo(A.f1(A.eV(B.v,f,x,0.92+0.08*e,x,x),new A.x(0,36*(1-e))),x,w)},
$S:89}
C.cHg.prototype={
$0(){A.af(this.a,!1).aK(!1)
return null},
$S:0}
C.cHh.prototype={
$0(){A.af(this.a,!1).aK(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"etU","eKp",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dQU,C.dQV,C.dSm,C.bA6,C.bA7,C.bA8,C.bub,C.e3w,C.dYJ,C.e2u,C.e2w,C.e2x,C.e2y,C.e2z,C.e2A,C.e2B,C.e2C,C.e2D,C.e2E,C.ddP,C.ddG,C.ddH,C.ddj,C.ddt,C.ddu,C.ddw,C.ddE,C.ddh,C.ddg,C.dde,C.ddF,C.ddq,C.ddd,C.dd8,C.dda,C.ddl,C.dRT,C.dRS,C.caQ,C.caY,C.caZ,C.cb_,C.cb2,C.caO,C.caF,C.caC,C.caI,C.caL,C.caH,C.cHf])
x(A.T,[C.vd,C.DL,C.fZ,C.p8])
x(A.cn,[C.dSk,C.dSl,C.dQi,C.dQj,C.e2F,C.e2v,C.ddi,C.dds,C.ddz,C.ddA,C.ddB,C.ddI,C.ddK,C.ddJ,C.ddc,C.dd9,C.ddb,C.dd6,C.caV,C.caU,C.caE])
w(C.z7,A.eR)
x(A.c7,[C.buc,C.dQk,C.ddk,C.ddv,C.ddC,C.ddx,C.ddy,C.ddD,C.ddn,C.ddf,C.ddN,C.ddM,C.ddO,C.ddL,C.ddp,C.dd7,C.dd5,C.dd4,C.ddm,C.ddo,C.ddr,C.caG,C.caS,C.caR,C.caW,C.caP,C.caX,C.cb0,C.cb1,C.caT,C.caB,C.caD,C.caM,C.caN,C.caJ,C.caK,C.cHg,C.cHh])
x(A.Q,[C.Ls,C.Tq])
x(A.Z,[C.b0R,C.aPq])
x(A.S,[C.aiF,C.a3s])})()
A.bl(b.typeUniverse,JSON.parse('{"Tq":{"Q":[],"h":[]},"a3s":{"S":[],"h":[]},"Ls":{"Q":[],"h":[]},"b0R":{"Z":["Ls"]},"aiF":{"S":[],"h":[]},"aPq":{"Z":["Tq"]}}'))
var y=(function rtii(){var x=A.G
return{w:x("a4<c,c>"),V:x("o<DL>"),W:x("o<E>"),T:x("o<a9<bH>>"),M:x("o<a9<~>>"),Z:x("o<fZ>"),X:x("o<+(c,N<fZ>)>"),y:x("o<vd>"),s:x("o<c>"),p:x("o<h>"),r:x("o<qw>"),j:x("N<@>"),L:x("N<p>"),I:x("b1<c,p8>"),Y:x("b1<c,U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),E:x("ab<+(c,N<fZ>),c>"),G:x("p8"),l:x("dc"),b:x("bH"),K:x("T"),d:x("fZ"),N:x("c"),m:x("iZ<c>"),t:x("aM<O>"),O:x("z<c>"),_:x("W<+(c,N<fZ>)>"),a:x("bL<oj?>"),J:x("b0<oj?>"),q:x("fC"),v:x("C"),i:x("O"),z:x("@"),S:x("p"),n:x("oj?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCh=new A.ep(0,-0.25)
D.WC=new A.ep(0.55,-0.25)
D.aK9=new A.r(Ap.xL,null,null,B.fd,A7.vk,null,B.l)
D.aLB=new A.r(B.y,null,null,B.jX,null,null,B.l)
D.aTu=new A.E(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aTw=new A.E(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aTy=new A.E(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aUV=new A.E(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aV7=new A.E(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aV9=new A.E(1,0.07450980392156863,0.3058823529411765,0.2901960784313726,B.p)
D.aYT=new A.E(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aVf=new A.E(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.b_b=new A.fs(D.aVf,!0,null,null)
D.a4A=new A.a7(B.Ey,40,B.ca,null,null,null)
D.egd=new A.H("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.AQ,B.I,null,null,null,null,null,null,null)
D.cGa=x([D.a4A,B.Z,D.egd],y.p)
D.b_q=new A.eb(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cGa,null)
D.b5o=new A.P(0,0,22,0)
D.b5w=new A.P(0,12,0,48)
D.b8n=new A.P(22,12,22,40)
D.b9g=new A.P(7,4,7,4)
D.b9s=new A.P(8,5,8,5)
D.euK=new A.H("Filmes, em segundos",null,N.dM,null,null,null,B.x,null,2,null,null)
D.erI=new A.H("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Vi,null,null,null,B.x,null,2,null,null)
D.cC3=x([D.euK,B.aN,D.erI],y.p)
D.b_w=new A.eb(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cC3,null)
D.baO=new A.aN(1,B.P,D.b_w,null)
D.btu=new A.a7(Ae.hA,20,B.f,null,null,null)
D.btE=new A.a7(B.dV,20,B.o,null,null,null)
D.btY=new A.a7(R.hT,13,B.ar,null,null,null)
D.bua=new A.a7(Au.nK,null,B.f,null,null,null)
D.buh=new A.a7(B.cW,20,B.ca,null,null,null)
D.bvp=new A.a7(B.dV,21,B.o,null,null,null)
D.bvG=new A.a7(A_.OG,null,B.f,null,null,null)
D.a4M=new A.a7(B.k8,34,B.ca,null,null,null)
D.bx7=new A.a7(B.du,38,B.f,null,null,null)
D.brA=new A.ai(61807,"MaterialIcons",!1)
D.a4Y=new A.a7(D.brA,28,B.o,null,null,null)
D.aZB=new A.E(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.by4=new A.a7(B.cb,22,D.aZB,null,null,null)
D.bB1=new A.a7(U.ms,null,B.f,null,null,null)
D.ccJ=x(["Android","Apple","Web"],y.s)
D.wn=new C.z7(0,"nenhum")
D.An=new C.z7(1,"quero")
D.wo=new C.z7(2,"assistindo")
D.Ao=new C.z7(3,"visto")
D.aaQ=x([D.wn,D.An,D.wo,D.Ao],A.G("o<z7>"))
D.a9O=x(["Tribunal do J\xfari"],y.s)
D.hf=x([],y.V)
D.hD=x([],y.y)
D.dhN=new C.fZ("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a9O,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c9Y=x(["Direito Militar"],y.s)
D.dhT=new C.fZ("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.c9Y,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctw=x(["Direito Ambiental"],y.s)
D.dhW=new C.fZ("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.ctw,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.R8=x(["Direitos Humanos"],y.s)
D.dhO=new C.fZ("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.R8,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.PU=x(["Advocacia"],y.s)
D.dhI=new C.fZ("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.PU,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhJ=new C.fZ("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.PU,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cal=x(["Crime Organizado"],y.s)
D.dhQ=new C.fZ("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.cal,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhX=new C.fZ("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.PU,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhV=new C.fZ("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.R8,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhS=new C.fZ("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a9O,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhK=new C.fZ("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,Z.FK,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhM=new C.fZ("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,Z.FK,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cip=x(["Responsabilidade Civil"],y.s)
D.dhP=new C.fZ("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.cip,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.csl=x(["Direito Empresarial"],y.s)
D.dhU=new C.fZ("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.csl,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caq=x(["Direito Financeiro"],y.s)
D.dhL=new C.fZ("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.caq,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctc=x(["Sistema Prisional"],y.s)
D.dhR=new C.fZ("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.ctc,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cpK=x(["Seguran\xe7a P\xfablica"],y.s)
D.dhH=new C.fZ("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.cpK,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhG=new C.fZ("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.R8,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qg=x([D.dhN,D.dhT,D.dhW,D.dhO,D.dhI,D.dhJ,D.dhQ,D.dhX,D.dhV,D.dhS,D.dhK,D.dhM,D.dhP,D.dhU,D.dhL,D.dhR,D.dhH,D.dhG],y.Z)
D.dEA=new A.X("filmes","Filmes")
D.dCn=new A.X("series","S\xe9ries")
D.dG0=new A.X("docs","Document\xe1rios")
D.cvG=x([A5.t8,D.dEA,D.dCn,D.dG0],A.G("o<+(c,c)>"))
D.aV6=new A.E(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dSx=new A.eW(D.aV6,B.G,14)
D.cZ1=x([D.dSx],A.G("o<eW>"))
D.dgE={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.amd=new A.a4(D.dgE,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.dgB={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.ams=new A.a4(D.dgB,[0,1,2,3,4],A.G("a4<c,p>"))
D.S0={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d8n=new A.a4(D.S0,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d8o=new A.a4(D.S0,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.ci7=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.ckS=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dI7=new A.aJ("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.ci7,D.ckS)
D.cg7=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cId=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dJt=new A.aJ("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.cg7,D.cId)
D.coq=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.cd1=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dHv=new A.aJ("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.coq,D.cd1)
D.cOA=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cvy=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dJ0=new A.aJ("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cOA,D.cvy)
D.cwx=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.cfc=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dHs=new A.aJ("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cwx,D.cfc)
D.cgG=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cOz=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dId=new A.aJ("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.cgG,D.cOz)
D.cpc=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.clQ=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dJJ=new A.aJ("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cpc,D.clQ)
D.czI=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cEK=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dKe=new A.aJ("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.czI,D.cEK)
D.cYE=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cGG=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dIV=new A.aJ("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cYE,D.cGG)
D.cQp=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.cdc=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dJA=new A.aJ("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cQp,D.cdc)
D.ceP=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.cg_=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dHu=new A.aJ("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.ceP,D.cg_)
D.cso=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cSv=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dJ9=new A.aJ("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.cso,D.cSv)
D.cfu=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.cgW=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dIP=new A.aJ("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.cfu,D.cgW)
D.c6y=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cjz=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dIq=new A.aJ("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c6y,D.cjz)
D.cYI=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c9t=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dIj=new A.aJ("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cYI,D.c9t)
D.cOE=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.ceL=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dHi=new A.aJ("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cOE,D.ceL)
D.cpy=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.ct5=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dIC=new A.aJ("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cpy,D.ct5)
D.cox=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.ck2=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dHY=new A.aJ("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.cox,D.ck2)
D.d8p=new A.a4(D.S0,[D.dI7,D.dJt,D.dHv,D.dJ0,D.dHs,D.dId,D.dJJ,D.dKe,D.dIV,D.dJA,D.dHu,D.dJ9,D.dIP,D.dIq,D.dIj,D.dHi,D.dIC,D.dHY],A.G("a4<c,+(c,N<c>,N<c>)>"))
D.d8O=new C.p8(D.An,0,1,1,0)
D.d8P=new C.p8(D.wn,0,1,1,0)
D.dhZ=new A.x(0,1350)
D.aMZ=new A.pL(!1,!1,B.o,!1,90,!0,!0,null)
D.dMA=new A.da(D.aMZ,null)
D.dyp=new A.dA(0,0,0,0,null,null,D.dMA,null)
D.btA=new A.a7(B.dt,20,B.o,null,null,null)
D.dyD=new A.dA(null,8,8,null,null,null,D.btA,null)
D.cb0=x([B.qF,B.kw,B.oL],y.W)
D.c3B=new A.aY(B.a2,B.aE,B.O,D.cb0,B.zj,null)
D.aKl=new A.r(null,null,null,null,null,D.c3B,B.l)
D.b2W=new A.c9(D.aKl,B.aw,null,null)
D.dyM=new A.dA(0,0,0,0,null,null,D.b2W,null)
D.dzm=new A.ao(42,42)
D.dzn=new A.ao(56,56)
D.HJ=new A.ac(0,0,1080,1350)
D.dMe=new A.ac(72,1085,1008,1197)
D.asY=new A.ac(72,1222,156,1306)
D.asZ=new A.ac(72,150,502,795)
D.byl=new A.a7(An.rd,20,B.f,null,null,null)
D.esF=new A.H("Ver tudo",null,Ad.bY,null,null,null,null,null,null,null,null)
D.ckj=x([D.byl,B.N,D.esF],y.p)
D.dNY=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.ckj,null)
D.bAT=new A.a7(U.ms,20,B.f,null,null,null)
D.eqt=new A.H("Compartilhar esta obra",null,N.dM,null,null,null,null,null,null,null,null)
D.cSg=x([D.bAT,B.ag,D.eqt],y.p)
D.dOc=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.cSg,null)
D.dez={actor:0,actress:1,cast:2,elenco:3}
D.dRi=new A.c0(D.dez,4,A.G("c0<c>"))
D.etK=new A.H("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dWN=new A.eu(D.etK,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e1T=new A.t(!0,B.ca,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2x=new A.t(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UC=new A.t(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3G=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6h=new A.t(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6P=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e71=new A.t(!0,B.f0,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e87=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,24,B.al,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea5=new A.t(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaP=new A.t(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaV=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,28,B.al,B.bG,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec4=new A.t(!0,B.f0,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef5=new A.H("Pr\xe9via do compartilhamento",null,F.cK,null,null,null,null,null,null,null,null)
D.e3m=new A.t(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehH=new A.H("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.e3m,null,null,null,null,null,null,null,null)
D.e4J=new A.t(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiv=new A.H("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.e4J,null,null,null,null,null,null,null,null)
D.em6=new A.H("\xc9 esta imagem que vai para a pessoa.",null,H.UZ,null,null,null,null,null,null,null,null)
D.enO=new A.H("Filmes, em segundos",null,Q.UY,B.I,null,null,B.x,null,2,null,null)
D.eaJ=new A.t(!0,B.eG,null,"PlayfairDisplay",null,null,12.5,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,Y.PV,null,null,null)
D.esq=new A.H("Hist\xf3rias que ensinam Direito.",null,D.eaJ,null,null,null,B.x,null,1,null,null)
D.e2g=new A.t(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etB=new A.H("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.e2g,null,null,null,null,null,null,null,null)
D.fbV=new A.z("filmes-porque-compartilhar",y.O)
D.fdi=new A.z("filmes-porque-ver-tudo",y.O)
D.fdP=new A.z("filmes-painel-imagem-real",y.O)
D.fec=new A.z("filmes-trailer",y.O)
D.ffj=new A.z("filmes-painel-padrao-inicio",y.O)
D.ffk=new A.z("previa-compartilhar-confirmar",y.O)
D.fh_=new A.z("filmes-busca",y.O)
D.fhJ=new A.z("filmes-porque-folha",y.O)
D.fiJ=new A.z("previa-compartilhar-filme",y.O)
D.fjN=new A.z("filmes-porque-fechar",y.O)
D.fk0=new A.z("filmes-busca-padrao-inicio",y.O)
D.flJ=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["BO1jvxG3zK/yldLwZEcroMzkF9g="]=a.current})($__dart_deferred_initializers__);