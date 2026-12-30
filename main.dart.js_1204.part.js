((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A_,A0,A1,C={
o0(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
e2j(d,e){var x,w=C.o0(d)
if(w.length===0)return""
x=B.b.mX(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aw(w,x)
if(B.b.R(w,"//"))return"https:"+w
if(B.b.R(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
b61(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.af(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.p(J.a_(t))
r=t==null?"":t}else{t=u==null?null:B.b.p(J.a_(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
etm(d){var x
if(y.j.b(d)){x=J.bI(d,new C.dS8(),y.N).bI(0,new C.dS9())
x=A.I(x,x.$ti.i("M.E"))}else x=A.a([],y.s)
return x},
b6m(d){var x=C.o0(d),w=A.jW(B.b.R(x,"//")?"https:"+x:x)
if(w==null||!w.ga9z())return""
if(w.gex()!=="https"&&w.gex()!=="http")return""
return w.q(0)},
f8s(d,e){var x=d.toLowerCase(),w=A.hV(1,B.b.p(e),B.aZ,!0)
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
f1B(d){var x=A.a([],y.y),w=new C.dTE(new C.dTC(A.ar(y.N),x)),v=J.Q(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.bg(x,new C.dTD())
return x},
f00(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.Q(d),u=0;u<w;++u){t=C.b6m(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.Q(s),u=0;u<w;++u){t=C.b6m(v.h(s,x[u]))
if(t.length!==0)return t}return""},
en8(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
ePP(d){var x
switch(d.a){case 0:x=B.d7
break
case 1:x=B.d7
break
case 2:x=B.dv
break
case 3:x=B.d5
break
default:x=null}return x},
esB(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.Q(d),j=y.j,i=j.b(k.h(d,m))&&J.c_(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.hg
x=A.a([],y.V)
w=A.ar(y.N)
for(k=J.af(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.ep()
if(v.b(u)){s=J.Q(u)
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
if(D.dRn.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.p(J.a_(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.e2j(o==null?s.h(u,"foto"):o,!1)
s=A.h0(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.ay(A.PY(t.a))
s=t.b=new C.DQ(r,p,s)}else{s=u==null?l:B.b.p(J.a_(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.p(B.c.gN(n))
r=n.length>1?B.b.p(B.c.a5(B.c.ft(n,1),"\xb7")):""
if(t.b!==t)A.ay(A.PY(t.a))
s=t.b=new C.DQ(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.ay(A.yC(t.a))
x.push(s)}return x},
eMy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.h_(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
eMz(d){return C.els(d)},
els(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.Q(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bQ(b4.a(b3.h(b6,a8)),y.N,y.z):B.bJ
b4=C.o0(b3.h(b6,"id"))
x=C.o0(b3.h(b6,"tipo")).length===0?"movie":C.o0(b3.h(b6,"tipo"))
w=C.o0(b3.h(b6,"titulo"))
v=C.o0(b3.h(b6,"titulo_original"))
u=C.o0(b3.h(b6,"sinopse"))
t=C.o0(b3.h(b6,"ano"))
s=A.c7(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c7(b3.h(b6,b0))
r=r==null?a9:B.k.ab(r)
if(r==null)r=A.ba(C.o0(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.e2j(b3.h(b6,"poster_url"),!1)
p=C.e2j(b3.h(b6,"backdrop_url"),!0)
o=C.o0(b3.h(b6,"trailer_youtube_id"))
n=C.etm(b3.h(b6,"generos"))
m=C.etm(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.o0(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.b61(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.b61(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.o0(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.o0(h==null?b5.h(0,"classificacao"):h)
g=A.c7(b3.h(b6,b1))
g=g==null?a9:B.k.ab(g)
if(g==null){g=A.c7(b5.h(0,b1))
g=g==null?a9:B.k.ab(g)}if(g==null)g=0
f=A.c7(b3.h(b6,b2))
f=f==null?a9:B.k.ab(f)
if(f==null){f=A.c7(b5.h(0,b2))
f=f==null?a9:B.k.ab(f)}if(f==null)f=0
e=A.c7(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.o0(b5.h(0,"data_lancamento"))
a0=C.b61(b5.h(0,"redes"))
a1=C.b61(b5.h(0,"semelhantes"))
a2=C.b61(b5.h(0,"premios"))
a3=C.esB(b6)
a4=A.a3(a3).i("ab<1,c>")
a3=A.I(new A.ab(a3,new C.bAq(),a4),a4.i("at.E"))
a4=C.esB(b6)
a5=C.f1B(b6)
a6=C.f00(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.eMy(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.o0(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
eLr(d){var x,w,v,u=null,t=B.c.eW(D.aaU,new C.buv(d),new C.buw()),s=A.c7(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c7(d.h(0,"t"))
x=x==null?u:B.k.ab(x)
if(x==null)x=1
w=A.c7(d.h(0,"e"))
w=w==null?u:B.k.ab(w)
if(w==null)w=1
v=A.c7(d.h(0,"n"))
v=v==null?u:B.k.ab(v)
return new C.pd(t,s,x,w,v==null?0:v)},
ewQ(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.J(c9,d0)
for(x=0;x<18;++x){w=D.Qh[x]
v=A.V(c8,!0,!1,!1,!1)
d1.n(0,A.a4(w.c.toLowerCase(),v,""),w)}u=A.ar(c9)
t=A.a([],y.Z)
c9=A.I(d2,d0)
B.c.v(c9,D.Qh)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.K)(c9),++x){w=c9[x]
v=w.c
if(B.b.p(v).length===0)continue
s=A.V(c8,!0,!1,!1,!1)
r=A.a4(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d8z.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d8y.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d8x.h(0,v)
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
t.push(new C.h_(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
eyz(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.ab(v,new C.e57(),A.a3(v).i("ab<1,c>")).dj(0)
x="Assista em: "+A.kb(v,6,A.N(v).c).a5(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.p(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hV(2,d.a,B.aZ,!1))
return B.c.a5(v,"\n\n")},
auJ(d){return C.f_9(d)},
f_9(d){var x=0,w=A.m(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$auJ=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dVQ(k)
s=j==null?G.dVQ(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.oP().eD(0,s),$async$auJ)
case 9:r=a0
x=10
return A.b(A.Ad(J.nj(J.awi(r)),!0,null,null),$async$auJ)
case 10:q=a0
x=11
return A.b(q.jt(),$async$auJ)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.am(o)===0){v=null
x=1
break}n=new A.bK(new A.b0($.bd,y.J),y.a)
m=new A.pg(o,1,null,B.cl).ao(B.bBw)
l=A.ep()
l.sfe(new A.nA(new C.dRv(m,l,n),null,new C.dRw(m,l,n),!0))
J.eEy(m,l.bs())
i=n.a.jT(0,B.eK,new C.dRx())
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
return A.l($async$auJ,w)},
a53(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.lD("\u2026",B.c6,x,i,x,A.bD(x,x,x,x,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ah,B.bD,x,B.ia,B.bE)
w.Fr(h)
w.aj(d,new A.x(l,m))},
NC(a6){var x=0,w=A.m(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$NC=A.i(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.as()
m=new A.AY(new A.yS())
s=A.a7V(m,D.HM)
l=A.aE()
l.r=B.L.gB(0)
s.cM(D.HM,l)
x=3
return A.b(C.auJ(a6),$async$NC)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.aE()
h.z=B.jy
s.ro(k,new A.ac(0,0,j,i),D.HM,h)}j=A.aE()
j.sdR(A.bqI(B.G,D.di7,A.a([B.D.j(0.42),B.D.j(0.94)],y.W),null,B.P,null))
s.cM(D.HM,j)
C.a53(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.ky,900,1,B.q,34,72,64)
if(l){g=A.d6(D.at4,Ap.SF)
J.bG(s.c.save())
s.c.clipRRect(A.o3(g),$.o4(),!0)
l=k.c
j=k.d
i=A.aE()
i.z=B.jy
s.ro(k,new A.ac(0,0,l,j),D.at4,i)
s.c.restore()
i=A.aE()
i.r=B.f.j(0.35).gB(0)
i.b=B.aC
i.c=3
s.b9(g,i)}C.a53(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gdz().length!==0)l.push(a6.gdz())
j=a6.as
if(j>0)l.push("Nota "+B.k.aZ(j,1))
C.a53(s,B.c.a5(l,"  \xb7  "),1.25,B.jk,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.ab(l,new C.e_i(),A.a3(l).i("ab<1,c>")).dj(0)
f="Assista em "+A.kb(l,6,A.N(l).c).a5(0,", ")}e=A.d6(D.dMk,D.dzt)
l=A.aE()
l.r=B.o.gB(0)
s.b9(e,l)
C.a53(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.oP().eD(0,"assets/images/logo-estudos-juridicos.webp"),$async$NC)
case 8:r=a8
x=9
return A.b(A.Ad(J.nj(J.awi(r)),!0,null,null),$async$NC)
case 9:q=a8
x=10
return A.b(q.jt(),$async$NC)
case 10:p=a8.b
J.bG(s.c.save())
l=A.d6(D.at3,D.dzs)
s.c.clipRRect(A.o3(l),$.o4(),!0)
l=p.c
j=p.d
i=A.aE()
i.z=B.jy
s.ro(p,new A.ac(0,0,l,j),D.at3,i)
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
case 7:C.a53(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.q,36,176,1228)
C.a53(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c5,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.ccT[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d6(new A.ac(a0,1240,a0+a3,1288),B.w2)
$.as()
j=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
j.r=B.f.j(0.14).gB(0)
s.b9(l,j)
C.a53(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.A5().at5(1080,1350),$async$NC)
case 12:x=11
return A.b(a8.rR(B.F_),$async$NC)
case 11:a4=a8
if(a4==null)throw A.y(A.aX("imagem de compartilhar vazia"))
v=J.nj(B.en.gcT(a4))
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$NC,w)},
ebG(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
eyl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e4f(),j=A.a3(d),i=j.i("X<1>"),h=i.i("M.E"),g=A.I(new A.X(d,new C.e44(),i),h)
B.c.bg(g,new C.e45())
x=y.S
j=A.bV(d,0,A.cv(20,"count",x),j.c).bx(0)
x=A.bV(g,0,A.cv(20,"count",x),A.a3(g).c).bx(0)
w=A.kb(new A.X(d,new C.e46(k),i),20,h)
w=A.I(w,A.N(w).i("M.E"))
v=A.kb(new A.X(d,new C.e47(k),i),20,h)
v=A.I(v,A.N(v).i("M.E"))
u=A.kb(new A.X(d,new C.e48(k),i),20,h)
u=A.I(u,A.N(u).i("M.E"))
t=A.kb(new A.X(d,new C.e49(k),i),20,h)
t=A.I(t,A.N(t).i("M.E"))
s=A.kb(new A.X(d,new C.e4a(),i),20,h)
s=A.I(s,A.N(s).i("M.E"))
r=A.kb(new A.X(d,new C.e4b(),i),20,h)
r=A.I(r,A.N(r).i("M.E"))
q=A.a([new A.W("Em alta",j),new A.W("Maiores notas",x),new A.W("Criminal",w),new A.W("Tribunal e J\xfari",v),new A.W("Advocacia",u),new A.W("Direitos Humanos",t),new A.W("S\xe9ries jur\xeddicas",s),new A.W("Document\xe1rios",r)],y.X)
p=new A.ab(q,new C.e4c(),y.E).dj(0)
j=A.ar(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.K)(d),++o)j.v(0,d[o].ay)
n=A.I(j,j.$ti.c)
B.c.em(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.K)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kb(new A.X(d,new C.e4d(m),i),20,h)
l=A.I(x,A.N(x).i("M.E"))
if(l.length>=2)q.push(new A.W(m,l))}j=y.c
j=A.I(new A.X(q,new C.e4e(),j),j.i("M.E"))
return j},
eQT(d,e){return new C.Lv(e,d,null)},
dT8(d,e){var x=d.r
if(x.length!==0)return A.dR(A.q(e),new A.aL(B.Q,null,B.bL,B.u,A.a([C.ecq(d,e),G.bs6(B.v,new C.dT9(),B.b3,new C.dTa(),!1,G.eei(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.ecq(d,e)},
ecq(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.f0,D.aTI],t),A.a([B.oT,D.aTG],t),A.a([D.aZ2,D.aTE],t),A.a([D.aVj,D.aV4],t)][B.m.a3(Math.abs(B.b.gG(s)),4)]
t=A.q(e)
x=A.ai(F.eG,1)
w=y.p
s=A.a([D.byc,B.bK,new A.bS(1,B.aq,A.d(s,u,3,B.x,u,u,D.e6Y,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ai,A.d(v,u,1,u,u,u,L.oh,u,u,u)],w))
return A.v(u,A.w(s,B.n,u,B.d,B.e,0,B.j),B.u,u,u,new A.t(u,u,x,t,u,new A.aZ(B.aJ,B.b2,B.P,r,u,u),B.l),u,u,u,u,B.hc,u,u,u)},
dS8:function dS8(){},
dS9:function dS9(){},
vj:function vj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dTC:function dTC(d,e){this.a=d
this.b=e},
dTE:function dTE(d){this.a=d},
dTD:function dTD(){},
zh:function zh(d,e){this.a=d
this.b=e},
DQ:function DQ(d,e,f){this.a=d
this.b=e
this.c=f},
h_:function h_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
bAq:function bAq(){},
bAr:function bAr(){},
bAs:function bAs(){},
pd:function pd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
buv:function buv(d){this.a=d},
buw:function buw(){},
e57:function e57(){},
dRv:function dRv(d,e,f){this.a=d
this.b=e
this.c=f},
dRw:function dRw(d,e,f){this.a=d
this.b=e
this.c=f},
dRx:function dRx(){},
e_i:function e_i(){},
e4f:function e4f(){},
e44:function e44(){},
e45:function e45(){},
e46:function e46(d){this.a=d},
e47:function e47(d){this.a=d},
e48:function e48(d){this.a=d},
e49:function e49(d){this.a=d},
e4a:function e4a(){},
e4b:function e4b(){},
e4c:function e4c(){},
e4d:function e4d(d){this.a=d},
e4e:function e4e(){},
Lv:function Lv(d,e,f){this.c=d
this.d=e
this.a=f},
b1j:function b1j(d,e,f,g,h){var _=this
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
dep:function dep(d){this.a=d},
deg:function deg(d){this.a=d},
deh:function deh(){},
ddS:function ddS(){},
ddT:function ddT(){},
ddU:function ddU(){},
de1:function de1(d){this.a=d},
de2:function de2(d){this.a=d},
de3:function de3(){},
de4:function de4(){},
de5:function de5(d,e){this.a=d
this.b=e},
de9:function de9(d,e){this.a=d
this.b=e},
dea:function dea(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deb:function deb(){},
dec:function dec(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
de6:function de6(d){this.a=d},
de7:function de7(){},
de8:function de8(){},
dei:function dei(){},
ded:function ded(d,e,f){this.a=d
this.b=e
this.c=f},
ddX:function ddX(d,e){this.a=d
this.b=e},
dee:function dee(d,e,f){this.a=d
this.b=e
this.c=f},
ddR:function ddR(d,e){this.a=d
this.b=e},
ddQ:function ddQ(d,e){this.a=d
this.b=e},
ddO:function ddO(d,e){this.a=d
this.b=e},
ddP:function ddP(d,e){this.a=d
this.b=e},
den:function den(d,e){this.a=d
this.b=e},
dem:function dem(d,e){this.a=d
this.b=e},
deo:function deo(d,e){this.a=d
this.b=e},
del:function del(d,e){this.a=d
this.b=e},
dek:function dek(){},
dej:function dej(d,e){this.a=d
this.b=e},
def:function def(){},
de_:function de_(d){this.a=d},
ddZ:function ddZ(d,e){this.a=d
this.b=e},
ddN:function ddN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ddM:function ddM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ddI:function ddI(d){this.a=d},
ddJ:function ddJ(d){this.a=d},
ddK:function ddK(d,e){this.a=d
this.b=e},
ddH:function ddH(d,e){this.a=d
this.b=e},
ddL:function ddL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddG:function ddG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddF:function ddF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ddE:function ddE(){},
ddW:function ddW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddV:function ddV(){},
ddY:function ddY(d){this.a=d},
de0:function de0(d,e){this.a=d
this.b=e},
aiV:function aiV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dTa:function dTa(){},
dT9:function dT9(){},
Ts:function Ts(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPR:function aPR(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
cbd:function cbd(d,e){this.a=d
this.b=e},
cbc:function cbc(d,e){this.a=d
this.b=e},
cbn:function cbn(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbo:function cbo(d,e){this.a=d
this.b=e},
cbt:function cbt(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbu:function cbu(d,e){this.a=d
this.b=e},
cbv:function cbv(d){this.a=d},
cbw:function cbw(d){this.a=d},
cbx:function cbx(d){this.a=d},
cby:function cby(d,e){this.a=d
this.b=e},
cbz:function cbz(d,e){this.a=d
this.b=e},
cbq:function cbq(d,e){this.a=d
this.b=e},
cbA:function cbA(){},
cbs:function cbs(){},
cbr:function cbr(d){this.a=d},
cbl:function cbl(){},
cbb:function cbb(d,e){this.a=d
this.b=e},
cba:function cba(d,e,f){this.a=d
this.b=e
this.c=f},
cb7:function cb7(d){this.a=d},
cb8:function cb8(){},
cb9:function cb9(d,e){this.a=d
this.b=e},
cbf:function cbf(d,e){this.a=d
this.b=e},
cbi:function cbi(){},
cbj:function cbj(d,e){this.a=d
this.b=e},
cbk:function cbk(d,e,f){this.a=d
this.b=e
this.c=f},
cbe:function cbe(){},
cbg:function cbg(d,e){this.a=d
this.b=e},
cbh:function cbh(d,e){this.a=d
this.b=e},
a3A:function a3A(d,e,f){this.c=d
this.d=e
this.a=f},
cHO:function cHO(){},
cHP:function cHP(d){this.a=d},
cHQ:function cHQ(d){this.a=d},
exz(d){var x=null,w=G.dVQ(d)
if(w!=null)return new A.tE(new A.DP(w,x,x),780,x,!1)
return new A.tE(new A.pg(d,1,x,B.cl),780,x,!1)}},D,G,A2,L,K,O,H,A3,A4,A5,P,A6,A7,A8,Q,A9,Aa,Ab,Ac,R,Ad,Ae,Af,S,T,Ag,U,Ah,E,M,Ai,N,Aj,Ak,V,Al,Am,An,Ao,Ap,W,Aq,Ar,X,Y,As,At,Au,Av,Aw,Z,F,I
J=c[1]
A=c[0]
B=c[2]
A_=c[811]
A0=c[798]
A1=c[799]
C=a.updateHolder(c[25],C)
D=c[794]
G=c[107]
A2=c[556]
L=c[437]
K=c[448]
O=c[800]
H=c[803]
A3=c[805]
A4=c[446]
A5=c[334]
P=c[439]
A6=c[434]
A7=c[534]
A8=c[797]
Q=c[810]
A9=c[150]
Aa=c[579]
Ab=c[807]
Ac=c[185]
R=c[601]
Ad=c[796]
Ae=c[442]
Af=c[678]
S=c[317]
T=c[470]
Ag=c[293]
U=c[603]
Ah=c[602]
E=c[455]
M=c[450]
Ai=c[473]
N=c[500]
Aj=c[447]
Ak=c[802]
V=c[557]
Al=c[625]
Am=c[808]
An=c[804]
Ao=c[747]
Ap=c[812]
W=c[441]
Aq=c[809]
Ar=c[806]
X=c[358]
Y=c[801]
As=c[224]
At=c[385]
Au=c[661]
Av=c[674]
Aw=c[286]
Z=c[413]
F=c[795]
I=c[778]
C.vj.prototype={
gacs(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
cb0(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.f8s(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.p(d),B.aZ,!0)},
aJ(){var x,w=this,v=A.J(y.N,y.z)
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
C.zh.prototype={
P(){return"StatusFilme."+this.b}}
C.DQ.prototype={
aJ(){var x,w=A.J(y.N,y.z)
w.n(0,"nome",this.a)
x=this.b
if(x.length!==0)w.n(0,"personagem",x)
x=this.c
if(x.length!==0)w.n(0,"foto_url",x)
return w}}
C.h_.prototype={
gdz(){var x,w=this.at
if(w<=0)return""
x=B.m.af(w,60)
w=""+B.m.a3(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aJ(){var x,w=this,v=w.CW,u=A.a3(v).i("ab<1,U<c,@>>")
v=A.I(new A.ab(v,new C.bAr(),u),u.i("at.E"))
u=w.cx
x=A.a3(u).i("ab<1,U<c,@>>")
u=A.I(new A.ab(u,new C.bAs(),x),x.i("at.E"))
x=y.N
return A.a7(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a7(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.pd.prototype={
UU(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.pd(w,v,u,t,e==null?x.e:e)},
c3J(d){var x=null
return this.UU(x,d,x,x,x)},
c3R(d){var x=null
return this.UU(x,x,d,x,x)},
c34(d){var x=null
return this.UU(d,x,x,x,x)},
c3X(d){var x=null
return this.UU(x,x,x,x,d)},
c4u(d,e){return this.UU(null,null,d,e,null)},
aJ(){var x=this
return A.a7(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Lv.prototype={
J(){var x=y.N,w=new A.x3()
$.xP()
w.fK(0)
return new C.b1j(D.Qh,A.J(x,y.G),A.ar(x),A.ar(x),w)}}
C.b1j.prototype={
gaeA(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Qp()
$.aO.p1$.push(new C.dep(this))},
Jh(){return this.bNr()},
bNr(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jh=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=G.eyL(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.ic(f,o,null,r)
m.lP(f,o,null,s)
l=m.iH(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.b9(l,l.gD(0),k.i("b9<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.eei(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a5z(i,h,null).b6(new C.deg(g),t).bT(new C.deh()))}x=6
return A.b(A.e_(m,!1,t),$async$Jh)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$Jh,w)},
Qp(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Qp=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$Qp)
case 7:r=e
k=r.fj("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.hq(k,A.a3(k).c)
q=A.bh(J.r(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bw(0,q,null))
s.e=J.mJ(p,new C.ddS(),y.N,y.G)}o=A.bh(J.r(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dA(y.j.a(B.R.bw(0,o,null)),y.P)
k=new A.ab(k,C.evZ(),A.N(k).i("ab<b7.E,h_>")).bI(0,new C.ddT())
j=A.I(k,k.$ti.i("M.E"))
n=j
if(J.am(n)!==0)s.d=C.ewQ(n)}u=2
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
case 6:if(s.c!=null)s.l(new C.ddU())
if(s.c!=null)s.Jh()
s.axc()
h=C.ebG()
if(h==null){x=1
break}x=8
return A.b(A.e_(A.a([s.C5(h),s.OZ(h)],y.Q),!1,y.H),$async$Qp)
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qp,w)},
C5(d){return this.bmD(d)},
bmD(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$C5=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
s=null
v=7
x=10
return A.b(A.h9(new C.de1(d),null,1000),$async$C5)
case 10:s=f
v=3
x=9
break
case 7:v=6
i=u.pop()
x=11
return A.b(A.h9(new C.de2(d),null,1000),$async$C5)
case 11:m=f
s=m
x=9
break
case 6:x=3
break
case 9:l=J.dA(y.j.a(s),y.P)
l=new A.ab(l,C.evZ(),A.N(l).i("ab<b7.E,h_>")).bI(0,new C.de3())
k=A.I(l,l.$ti.i("M.E"))
r=k
x=J.am(r)!==0?12:13
break
case 12:x=14
return A.b(A.bi(),$async$C5)
case 14:q=f
l=r
j=A.a3(l).i("ab<1,U<c,@>>")
l=A.I(new A.ab(l,new C.de4(),j),j.i("at.E"))
x=15
return A.b(q.aN("String","tematica_obras_cache_v3",B.R.bo(l,null)),$async$C5)
case 15:if(t.c!=null){t.l(new C.de5(t,r))
t.Jh()
t.axc()}case 13:v=1
x=5
break
case 3:v=2
h=u.pop()
p=A.a2(h)
o=A.ak(h)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$C5,w)},
OZ(d){return this.bmE(d)},
bmE(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$OZ=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
j=d.gaP().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}q=new C.de9(d,r)
x=7
return A.b(A.e_(A.a([q.$2("tematica_favoritos","obra_id"),q.$2("tematica_watchlist","obra_id"),q.$2("tematica_progresso","obra_id,status,progresso,temporada,episodio,minha_nota").bT(new C.deb())],y.M),!1,y.D),$async$OZ)
case 7:p=f
o=J.r(p,0)
n=J.r(p,1)
m=J.r(p,2)
if(s.c==null){x=1
break}s.l(new C.dec(s,o,m,n))
x=8
return A.b(s.zn(),$async$OZ)
case 8:u=2
x=6
break
case 4:u=3
h=t.pop()
l=A.a2(h)
k=A.ak(h)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$OZ,w)},
IX(d){var x=this.e.h(0,d.a)
return x==null?D.d8Z:x},
zn(){var x=0,w=A.m(y.H),v=this,u,t
var $async$zn=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bi(),$async$zn)
case 2:u=e
t=v.e
x=3
return A.b(u.aN("String","filmes_juridicos_marcas_v1",B.R.bo(t.rB(t,new C.dei(),y.N,y.P),null)),$async$zn)
case 3:t=v.f
t=A.I(t,A.N(t).c)
x=4
return A.b(u.aN("StringList","tematica_favoritos_local_v1",t),$async$zn)
case 4:return A.k(null,w)}})
return A.l($async$zn,w)},
Cf(d,e){return this.bre(d,e)},
bre(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cf=A.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.ded(s,d,e))
x=3
return A.b(s.zn(),$async$Cf)
case 3:n=d.a
m=e.a
l=m.b
Aw.Ak("filmes-juridicos",n+":"+l,0)
u=5
r=C.ebG()
k=r
if(k==null)j=null
else{k=k.gaP().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.R(n,"reserva-")){x=1
break}x=m===D.As?8:10
break
case 8:m=y.N
x=11
return A.b(r.a1("tematica_watchlist").ME(A.a7(["user_id",q,"obra_id",n],m,m)),$async$Cf)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_watchlist").hv(0).a8("user_id",q).a8("obra_id",n),$async$Cf)
case 12:case 9:m=r.a1("tematica_progresso")
k=B.k.K(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.ME(A.a7(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.K(e.e,0,5)],y.N,y.K)),$async$Cf)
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
return A.l($async$Cf,w)},
Ih(d){return this.bgw(d)},
bgw(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Ih=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.ddX(s,d))
x=3
return A.b(s.zn(),$async$Ih)
case 3:u=5
r=C.ebG()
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
return A.b(r.a1("tematica_favoritos").ME(A.a7(["user_id",q,"obra_id",n],l,l)),$async$Ih)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_favoritos").hv(0).a8("user_id",q).a8("obra_id",n),$async$Ih)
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
return A.l($async$Ih,w)},
gbne(){var x,w,v,u,t=A.ar(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v)t.v(0,x[v].ay)
u=A.I(t,t.$ti.c)
B.c.em(u)
return u},
aIL(d){var x=B.b.p(this.r),w=this.d,v=A.a3(w).i("X<1>")
x=A.I(new A.X(w,new C.dee(this,d,x.toLowerCase()),v),v.i("M.E"))
return x},
axc(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.p(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aO.p1$.push(new C.ddR(u,v))
return}}},
Ig(d){return this.bdQ(d)},
bdQ(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$Ig=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bm(new C.ddQ(v,d),null,y.z)
x=2
return A.b(A.ag(t,!1).al(u),$async$Ig)
case 2:return A.k(null,w)}})
return A.l($async$Ig,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ad(d,B.Y,n).w.a.a>=1024,l=m?32:16,k=p.aIL(p.gaeA()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ad(d,B.bz,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.P(0,n,0,0),p.bkR(m),o),p.bLo(d,i,m,h)],j)
x=A.dp(A.G(A.a([p.O3("descobrir",A6.OV,"Descobrir"),p.O3("quero",B.d7,"Quero ver"),p.O3("assistindo",B.dv,"Assistindo"),p.O3("visto",B.d5,"J\xe1 vi"),p.O3("favoritos",B.cj,"Favoritos")],j),B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)
w=A.a([],j)
for(v=0;v<4;++v){u=D.cvR[v]
w.push(new A.B(W.iQ,p.aB9(u.b,p.y===u.a,new C.den(p,u),!0),o))}for(t=p.gbne(),s=t.length,v=0;v<t.length;t.length===s||(0,A.K)(t),++v){r=t[v]
w.push(new A.B(W.iQ,p.aB9(r,p.z===r,new C.deo(p,r),!0),o))}n=A.a([new A.aL(B.Q,o,B.X,B.h,n,o),new A.B(new A.P(l,16,l,0),A.w(A.a([x,B.J,A.dp(A.G(w,B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)],j),B.n,o,B.d,B.e,0,B.j),o)],j)
if(k.length===0){j=A.q(20)
n.push(new A.B(new A.P(l,24,l,0),A.v(o,D.b_A,B.h,o,o,new A.t(B.y,o,A.ai(F.eG,1),j,o,o,B.l),o,o,o,o,B.mg,o,o,1/0),o))}else if(p.gaeA()==="descobrir"&&B.b.p(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.eyl(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){q=x[v]
j.push(p.am4(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.am4(B.b.p(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.bE(o,B.L,A.bw(!0,o,n,o,o,V.ya,o,o,B.C,!1),o,o,o)},
am4(d,e,f){var x=null
return new A.B(Ad.a0M,A.w(A.a([new A.B(new A.P(f,0,f,0),A.d(d,x,x,x,x,x,M.fF,x,x,x),x),B.z,new A.aa(x,259,S.fZ(!0,180,x,new C.dej(this,e),J.am(e),x,new A.P(f,0,0,0),B.er,x,B.a9,new C.dek(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.j),new A.z("filmes-secao-"+d,y.O))},
bLo(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cO(0,new A.qB(G.bs6(D.WF,new C.def(),B.b3,p,!0,C.exz(x),D.fe1,p),D.WF,!0,p),p,0,0,0))
u.push(D.dyS)
u.push(D.dyv)
t=f?32:16
s=f?32:16
r=this.azB(d)
q=A.d("Filmes",p,p,p,p,p,A.ae(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A8.abq,p,p),p,p,p)
u.push(A.cO(0,new A.B(new A.P(t,12+g,s,20),A.w(A.a([r,B.bK,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ae(p,p,D.aVh,p,p,p,p,p,o,p,p,f?34:30,B.bG,p,B.q,p,1.02,!0,p,p,p,p,p,D.cZb,p,p),p,p,p),B.M,D.esD],v),B.n,p,B.d,B.e,0,B.j),p),p,0,0,0))
return A.v(p,new A.aL(B.Q,p,B.X,B.u,u,p),B.a1,p,p,D.aKg,p,w,D.ffx,p,p,p,p,p)},
bkR(d){var x,w=null,v=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.v(w,A0.vd,B.h,w,w,B.i8,w,40,w,B.DG,w,w,w,40),t=new A.aa(w,60,A.d3(w,B.t,!1,w,!0,B.u,w,A.d5(),w,w,w,w,w,w,2,A.eq(w,new A.ce(4,A.q(999),new A.av(B.f.j(0.15),1,B.B,-1)),w,B.fS,w,w,w,w,!0,new A.ce(4,A.q(999),new A.av(B.f.j(0.15),1,B.B,-1)),w,w,w,w,w,A1.qA,!0,w,w,w,w,new A.ce(4,A.q(999),O.Xf),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,D.fhd,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.de_(this),w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.l7,!0,B.ah,w,B.b1,w,w,w,w),w)
v=d?B.cM:B.fr
u=d?B.uK:B.yo
x=y.p
return A.v(w,new A.aL(B.Q,w,B.X,B.u,A.a([Y.arY,new A.B(u,d?A.G(A.a([D.baU,B.eA,new A.aa(520,w,t,w)],x),B.i,w,B.d,B.e,0,w):A.w(A.a([D.eo3,B.Z,t],x),B.i,w,B.d,B.e,0,B.j),w)],x),w),B.a1,w,w,new A.t(w,w,w,v,w,B.z3,B.l),w,w,D.fkh,w,w,w,w,w)},
bdm(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ag(x,!1).al(A.bm(new C.ddN(w,this,d,e,f),new A.fB("/filmes-juridicos/"+d,null),y.z))},
O3(d,e,f){var x,w,v=null,u=this.gaeA()===d,t=u?1.15:1
t=Ac.aEp(new C.ddV(),v,A.an(e,u?B.o:B.f2,v,v,v,28),t)
x=u?B.f:B.ca
x=A.d(f,v,v,v,v,v,A.ae(v,v,x,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
w=u?B.o:B.K
return A.cd(B.bs,new A.B(D.b5w,A.w(A.a([t,X.fk,x,B.ai,A.v(v,v,B.h,v,v,new A.t(w,v,v,A.q(999),v,v,B.l),v,3,v,v,v,v,v,34)],y.p),B.i,v,B.d,B.e,0,B.j),v),B.E,!1,new A.z("filmes-acao-"+d,y.O),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.ddW(this,d,e,f),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
azB(d){return new A.dQ(new C.ddY(d),"Voltar",null)},
aB9(d,e,f,g){var x,w=null,v=e?B.o:B.y,u=A.q(999),t=A.ai(e?B.o:F.eG,1)
if(e)x=B.f
else x=B.ca
return A.cd(w,A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.t(v,w,t,u,w,w,B.l),w,w,w,w,Al.nG,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bm6(d){return new C.aiV(d,this.IX(d),this.f.k(0,d.a),new C.de0(this,d),null)}}
C.aiV.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cO(0,C.dT8(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.D.j(0.65)
w=A.q(999)
m.push(A.bb(s,A.v(s,A.G(A.a([D.bu5,Ak.TK,A.d(B.k.aZ(l,1),s,s,s,s,s,T.lL,s,s,s)],n),B.i,s,B.d,B.F,0,s),B.h,s,s,new A.t(x,s,s,w,s,s,B.l),s,s,s,s,D.b9l,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dyJ)
l=t.d
x=l.a
if(x!==D.wl){w=x===D.wm&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.q(999)
m.push(A.bb(w,A.v(s,A.d(C.en8(x),s,1,B.x,s,s,T.lL,B.I,s,s),B.h,s,s,new A.t(v,s,s,u,s,s,B.l),s,s,s,s,D.b9x,s,s,s),s,s,8,8,s,s))}x=x===D.wm
if(x&&q.b!=="tv")m.push(A.bb(8,A9.a71(4,B.o,B.o,B.cH,!1,B.k.K(l.b,0,1)),s,s,8,8,s,s))
w=A.d(q.c,s,2,B.x,s,s,Aa.B2,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cd(s,new A.aa(132,259,A.w(A.a([new A.aa(132,198,new A.aL(B.Q,s,B.X,B.u,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.aa(s,34,w,s),B.cu,new A.aa(s,16,A.d(B.c.a5(v," \xb7 "),s,1,B.x,s,s,D.eb1,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.j),s),B.E,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
grD(){return this.c}}
C.Ts.prototype={
J(){return new C.aPR()},
cd9(d){return this.f.$1(d)},
ccS(){return this.r.$0()},
grD(){return this.c}}
C.aPR.prototype={
gof(){var x=this.d
return x===$?this.d=this.a.d:x},
gahA(){var x=this.e
return x===$?this.e=this.a.e:x},
a2(){var x,w,v=this
v.a7()
x=$.ajE.h(0,v.a.c.a)
if(x!=null)v.f=x
else{w=v.a.c
if(w.cx.length===0)w=w.ch.length===0
else w=!1
if(w)v.a_U()}},
a_U(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_U=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
n=$.b3().b
n===$&&A.e()
x=7
return A.b(n.a1("tematica_juridica_obras").av(0,"*").a8("id",s.a.c.a).ej().aB(0,B.bd),$async$a_U)
case 7:r=e
if(r==null){x=1
break}q=C.els(r)
$.ajE.n(0,q.a,q)
for(n=A.N($.ajE).i("bo<1>");$.ajE.a>24;){m=new A.bo($.ajE,n).gT(0)
if(!m.t())A.ay(A.d7())
$.ajE.H(0,m.gC(0))}if(s.c!=null)s.l(new C.cbd(s,q))
u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.a2(k)
o=A.ak(k)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a_U,w)},
Qq(d){this.l(new C.cbc(this,d))
this.a.cd9(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Document\xe1rio",a0="count",a1=f.f
if(a1===$)a1=f.f=f.a.c
x=A.ad(a2,B.Y,y.l).w.a.a>=1024?56:20
w=a1.w
v=w.length===0
if(!v||a1.r.length!==0)w=G.bs6(D.aCn,new C.cbn(a1),B.b3,e,!1,C.exz(!v?w:a1.r),e,e)
else w=C.ecq(a1,0)
v=A.cO(0,new A.cb(new A.t(e,e,e,e,e,new A.aZ(B.aQ,B.aY,B.P,A.a([B.D.j(0.15),B.L],y.W),e,e),B.l),B.aw,e,e),e,0,0,0)
u=a1.c
t=A.b5(e,!0,e,A.cd(e,A.v(e,D.bB9,B.h,e,e,new A.t(B.D.j(0.45),e,A.ai(B.f.j(0.2),1),e,e,e,B.ag),e,48,e,e,e,e,e,48),B.E,!1,D.fm_,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbo(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),!1,e,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,e,"Compartilhar "+u,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.S,e)
s=B.D.j(0.45)
r=A.ai(B.f.j(0.2),1)
q=f.gahA()?B.dt:B.cj
p=y.p
r=A.a([new A.aa(1/0,300,w,e),v,new A.B(new A.P(x,16,x,0),A.G(A.a([new A.dQ(new C.cbp(a2),"Voltar",e),B.bK,t,B.ae,A.cd(e,A.v(e,A.an(q,f.gahA()?B.o:B.f,e,e,e,e),B.h,e,e,new A.t(s,e,r,e,e,e,B.ag),e,48,e,e,e,e,e,48),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbt(f),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],p),B.i,e,B.d,B.e,0,e),e)],p)
s=C.dT8(a1,14)
q=A.a([A.d(u,e,e,e,e,e,D.eb7,e,e,e)],p)
w=a1.d
if(w.length!==0&&w!==u)B.c.v(q,A.a([B.aa,A.d(w,e,e,e,e,e,K.ja,e,e,e)],p))
q.push(B.Z)
w=a1.ay
if(B.c.k(w,d))v=d
else v=a1.b==="tv"?"S\xe9rie":"Filme"
v=A.a([f.tv(v)],p)
t=a1.f
if(t.length!==0)v.push(f.tv(t))
if(a1.gdz().length!==0)v.push(f.tv(a1.gdz()))
t=a1.as
if(t>0)v.push(f.tv("\u2605 "+B.k.aZ(t,1)))
for(t=w.length,o=0;o<w.length;w.length===t||(0,A.K)(w),++o){n=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
v.push(A.v(e,A.d(w[o],e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(n,n,n,n),e,e,B.l),e,e,e,e,I.fv,e,e,e))}for(w=a1.ax,t=y.S,w=A.bV(w,0,A.cv(3,a0,t),A.a3(w).c),n=w.$ti,w=new A.b9(w,w.gD(0),n.i("b9<at.E>")),n=n.i("at.E");w.t();){l=w.d
if(l==null)l=n.a(l)
k=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
v.push(A.v(e,A.d(l,e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(k,k,k,k),e,e,B.l),e,e,e,e,I.fv,e,e,e))}q.push(A.cF(B.aG,v,B.aX,e,8,8))
w=A.G(A.a([new A.aa(104,156,s,e),B.eA,A.a1(A.w(q,B.n,e,B.d,B.e,0,B.j),1)],p),B.n,e,B.d,B.e,0,e)
v=A.a([],p)
for(s=[D.As,D.wm,D.At],q=s.length,o=0;o<q;++o){j=s[o]
n=j===D.At?0:8
i=f.d
if(i===$){i=f.d=f.a.d
h=i}else h=i
l=i.a===j?B.o:B.y
k=new A.ao(16,16)
m=new A.av(h.a===j?B.o:F.eG,1,B.B,-1)
v.push(new A.aN(1,B.O,new A.B(new A.P(0,0,n,0),A.cd(e,A.v(e,A.w(A.a([A.an(C.ePP(j),B.f,e,e,e,22),X.fk,A.d(C.en8(j),e,e,e,e,e,B.iE,B.I,e,e)],p),B.i,e,B.d,B.e,0,B.j),B.h,e,e,new A.t(l,e,new A.br(m,m,m,m),new A.aB(k,k,k,k),e,e,B.l),e,e,e,e,O.a1Y,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbu(f,j),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),e),e))}w=A.a([w,B.cS,A.G(v,B.i,e,B.d,B.e,0,e)],p)
if(f.gof().a===D.wm){v=A.a([B.aR,new A.B(B.bk,A.d("Seu progresso",e,e,e,e,e,E.cK,e,e,e),e)],p)
if(a1.b==="tv")v.push(A.G(A.a([A.a1(f.aBX("Temporada",f.gof().c,new C.cbv(f)),1),B.U,A.a1(f.aBX("Epis\xf3dio",f.gof().d,new C.cbw(f)),1)],p),B.i,e,B.d,B.e,0,e))
else B.c.v(v,A.a([A.afE(B.o,e,F.eG,e,e,1,0,e,new C.cbx(f),B.k.K(f.gof().b,0,1)),A.d(""+B.k.a6(f.gof().b*100)+"% assistido",e,e,e,e,e,K.ja,e,e,e)],p))
B.c.v(w,v)}w.push(B.aR)
w.push(new A.B(B.bk,A.d("Sua nota",e,e,e,e,e,E.cK,e,e,e),e))
v=A.a([],p)
for(g=1;g<=5;++g){i=f.d
v.push(A.be(e,e,e,e,A.an(g<=(i===$?f.d=f.a.d:i).e?R.hW:Ah.jB,B.ar,e,e,e,30),e,e,new C.cby(f,g),e,e,e,"Dar nota "+g+" de 5",e))}w.push(A.G(v,B.i,e,B.d,B.e,0,e))
v=a1.e
if(v.length!==0)B.c.v(w,A.a([B.a8,new A.B(B.bk,A.d("Sinopse",e,e,e,e,e,E.cK,e,e,e),e),A.d(v,e,e,e,e,e,D.UE,e,e,e)],p))
v=a1.y
if(v.length!==0)B.c.v(w,A.a([B.aR,new A.B(B.bk,A.d("Por que assistir",e,e,e,e,e,E.cK,e,e,e),e),A.d(v,e,4,B.x,e,e,D.UE,e,e,e),B.z,A.b5(e,!0,e,A.cd(e,A.v(e,D.dO3,B.h,e,e,new A.t(B.o,e,e,A.q(999),e,e,B.l),e,e,e,e,Au.a1u,e,e,e),B.E,!1,D.fdv,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbz(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),!1,e,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,e,"Ver tudo sobre por que assistir "+u,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.S,e)],p))
v=a1.cy
if(v.length!==0){u=A.a([B.aR,new A.B(B.bk,A.d("O que voc\xea ganha como estudante de Direito",e,e,e,e,e,E.cK,e,e,e),e)],p)
for(s=v.length,o=0;o<v.length;v.length===s||(0,A.K)(v),++o)u.push(new A.B(B.bk,A.G(A.a([D.btL,B.ae,new A.aN(1,B.O,A.d(v[o],e,e,e,e,e,D.eah,e,e,e),e)],p),B.n,e,B.d,B.e,0,e),e))
B.c.v(w,u)}v=a1.db
if(v.length!==0){u=A.d("Temas para estudar depois",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(q=v.length,o=0;o<v.length;v.length===q||(0,A.K)(v),++o){n=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
s.push(A.v(e,A.d(v[o],e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(n,n,n,n),e,e,B.l),e,e,e,e,I.fv,e,e,e))}B.c.v(w,A.a([B.Z,new A.B(B.bk,u,e),A.cF(B.aG,s,B.aX,e,8,8)],p))}v=a1.x
if(v.length!==0)B.c.v(w,A.a([B.bp,new A.B(B.bk,A.d("Trailer",e,e,e,e,e,E.cK,e,e,e),e),A.cd(e,A.dR(A.q(18),new A.aL(B.v,e,B.X,B.u,A.a([A.i0("https://img.youtube.com/vi/"+v+"/hqdefault.jpg",B.v,960,new C.cbA(),B.b3,!1,210,e,e,e,e,B.cl,1/0),A.v(e,D.bxg,B.h,e,e,B.i8,e,68,e,e,e,e,e,68)],p),e),B.a1,e),B.E,!1,D.fep,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbq(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],p))
v=a1.fx
u=v.length===0
if(!u||a1.fy.length!==0||a1.id>0||a1.k2>0||a1.go.length!==0||a1.dx.length!==0){s=A.d("Ficha da obra",e,e,e,e,e,E.cK,e,e,e)
q=A.a([],p)
if(!u)q.push(f.tv("Dire\xe7\xe3o: "+v))
v=a1.fy
if(v.length!==0)q.push(f.tv("Classifica\xe7\xe3o: "+v))
v=a1.id
if(v>0)q.push(f.tv(""+v+" temporadas"))
v=a1.k1
if(v>0)q.push(f.tv(""+v+" epis\xf3dios"))
v=a1.k2
if(v>0)q.push(f.tv("Cr\xedtica: "+B.k.aZ(v,0)))
v=a1.go
if(v.length!==0)q.push(f.tv("Lan\xe7amento: "+v))
for(v=a1.dx,u=v.length,o=0;o<v.length;v.length===u||(0,A.K)(v),++o){n=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
q.push(A.v(e,A.d(v[o],e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(n,n,n,n),e,e,B.l),e,e,e,e,I.fv,e,e,e))}B.c.v(w,A.a([B.bp,new A.B(B.bk,s,e),A.cF(B.aG,q,B.aX,e,8,8)],p))}v=a1.fr
if(v.length!==0){u=A.d("Pr\xeamios e indica\xe7\xf5es",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(v=A.bV(v,0,A.cv(12,a0,t),A.a3(v).c),q=v.$ti,v=new A.b9(v,v.gD(0),q.i("b9<at.E>")),q=q.i("at.E");v.t();){n=v.d
if(n==null)n=q.a(n)
l=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
s.push(A.v(e,A.d(n,e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(l,l,l,l),e,e,B.l),e,e,e,e,I.fv,e,e,e))}B.c.v(w,A.a([B.aR,new A.B(B.bk,u,e),A.cF(B.aG,s,B.aX,e,8,8)],p))}v=a1.dy
if(v.length!==0){u=A.d("Parecidos para continuar",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(v=A.bV(v,0,A.cv(12,a0,t),A.a3(v).c),q=v.$ti,v=new A.b9(v,v.gD(0),q.i("b9<at.E>")),q=q.i("at.E");v.t();){n=v.d
if(n==null)n=q.a(n)
l=new A.ao(999,999)
m=new A.av(F.eG,1,B.B,-1)
s.push(A.v(e,A.d(n,e,e,e,e,e,H.ok,e,e,e),B.h,e,e,new A.t(B.y,e,new A.br(m,m,m,m),new A.aB(l,l,l,l),e,e,B.l),e,e,e,e,I.fv,e,e,e))}B.c.v(w,A.a([B.aR,new A.B(B.bk,u,e),A.cF(B.aG,s,B.aX,e,8,8)],p))}v=a1.CW
if(v.length!==0)B.c.v(w,A.a([B.aR,new A.B(B.bk,A.d("Elenco",e,e,e,e,e,E.cK,e,e,e),e),new A.aa(e,150,S.fZ(!0,180,e,new C.cbr(a1),A.bV(v,0,A.cv(16,a0,t),A.a3(v).c).gD(0),e,e,B.er,e,B.a9,new C.cbs(),!1),e)],p))
w.push(B.bp)
w.push(f.bKN(a1))
return A.bE(e,B.L,A.bw(!0,e,A.a([new A.aL(B.Q,e,B.X,B.u,r,e),new A.B(new A.P(x,4,x,0),A.w(w,B.n,e,B.d,B.e,0,B.j),e)],p),e,e,V.ya,e,e,B.C,!1),e,e,e)},
beF(d){var x=null,w=this.c
w.toString
A.dL(B.K,x,new C.cbb(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
C8(d){return this.boL(d)},
boL(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$C8=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.NC(d),$async$C8)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a2(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a0(y.q).f.aR(D.dWQ)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dL(B.K,null,new C.cbf(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$C8)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.V("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a4(o.toLowerCase(),n,"-")+".png"
n=$.t0()
l=A.a([As.T7(new Uint8Array(A.jf(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hF(0,Ag.tN(A.a([m],y.s),l,o,C.eyz(d))),$async$C8)
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C8,w)},
GU(d,e){return this.bep(d,e)},
bep(d,e){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$GU=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jW(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.ji(p,B.ei,null),$async$GU)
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
case 7:case 3:if(!o&&t.c!=null)t.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$GU,w)},
bqJ(d){var x=A.em(d),w=x==null?null:x.hT()
if(w==null)return""
x=new C.cbi()
return A.n(x.$1(A.dm(w)))+"/"+A.n(x.$1(A.cK(w)))+"/"+A.cP(w)},
bKN(d){var x,w,v,u,t,s=this,r=null,q=s.bqJ(d.Q),p=A.d("Onde assistir",r,r,r,r,r,E.cK,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bk,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A4.Uv,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ai,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.oh,r,r,r)],n))
p.push(B.a8)
x=o.length
if(x===0)p.push(s.aAs("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.cbj(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.K)(o),++w){v=o[w]
u=v.gacs()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.aAs(t,u,v.c,v.a,new C.cbk(s,v,d)),B.Z],n))}p.push(D.eiK)
return A.w(p,B.n,r,B.d,B.e,0,B.j)},
aAs(d,e,f,g,h){var x=null,w=A.q(18),v=A.q(18),u=A.q(18),t=A.ai(F.eG,1),s=A.q(14),r=f.length===0?D.a50:A.i0(f,B.v,156,new C.cbe(),B.b3,!1,x,x,x,x,"Logo de "+g,B.cl,x),q=y.p
return A.b5(x,!0,x,A.b4(!1,B.H,!0,w,A.aG(!1,v,!0,A.v(x,A.G(A.a([A.v(x,r,B.a1,x,x,new A.t(B.f,x,x,s,x,x,B.l),x,52,x,x,x,x,x,52),B.cd,A.a1(A.w(A.a([A.d(g,x,x,x,x,x,N.dM,x,x,x),B.cu,A.d(e,x,x,x,x,x,D.e2D,x,x,x)],q),B.n,x,B.d,B.e,0,B.j),1),B.ae,A.w(A.a([D.btB,B.aa,A.d(d,x,x,x,x,x,Ai.fl,B.I,x,x)],q),B.i,x,B.d,B.F,0,B.j)],q),B.i,x,B.d,B.e,0,x),B.h,x,B.KI,new A.t(x,x,t,u,x,x,B.l),x,x,x,x,B.hz,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.y,0,x,x,x,x,x,B.T),!1,x,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.S,x)},
tv(d){var x=null,w=A.q(999),v=A.ai(F.eG,1)
return A.v(x,A.d(d,x,x,x,x,x,H.ok,x,x,x),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,I.fv,x,x,x)},
aBX(d,e,f){var x=null,w=A.q(16),v=A.ai(F.eG,1),u=y.p,t=A.w(A.a([A.d(d,x,x,x,x,x,L.oh,x,x,x),A.d(""+e,x,x,x,x,x,M.fF,x,x,x)],u),B.n,x,B.d,B.e,0,B.j),s=A.be(x,x,x,x,D.bui,x,x,new C.cbg(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.cbh(f,e):x
return A.v(x,A.G(A.a([t,A.w(A.a([s,A.be(x,x,x,x,D.bvP,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.i,x,B.d,B.e,0,B.j)],u),B.i,x,B.ex,B.e,0,x),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,B.hy,x,x,x)}}
C.a3A.prototype={
A(d){var x=null,w=A.q(24),v=A.fq(new C.cHO(),A.dR(A.q(18),A.e8g(new Uint8Array(A.jf(this.d)),B.v,x,x,B.b5,B.cT,x,x,x),B.a1,x),B.kC,B.nC,x,x,new A.aM(0,1,y._),y.i),u=B.f.j(0.06),t=A.q(14),s=y.p
return A.v(x,A.cp(!0,A.dp(A.w(A.a([D.efj,B.aa,D.emm,B.a8,v,B.a8,A.v(x,A.d(C.eyz(this.c),x,x,x,x,x,D.e3N,x,x,x),B.h,x,x,new A.t(u,x,x,t,x,x,B.l),x,x,x,x,B.be,x,x,x),B.a8,A.G(A.a([A.a1(A.f7(An.om,x,new C.cHP(d),x),1),B.ae,A.a1(A.cE(A3.ayE,D.ffy,new C.cHQ(d),A.c1(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.i,x,B.d,B.e,0,x)],s),B.as,x,B.d,B.F,0,B.j),x,B.E,x,x,x,x,!1,B.C),B.W,!1),B.h,x,x,new A.t(B.qw,x,x,w,x,x,B.l),x,x,D.fiZ,B.be,Ar.pg,x,x,x)},
grD(){return this.c}}
var z=a.updateTypes(["C(h_)","c(vj)","C(zh)","zh()","p(h_,h_)","p(vj,vj)","c(DQ)","U<c,@>(DQ)","U<c,@>(vj)","C(h_,L<c>)","c(+(c,L<h_>))","C(+(c,L<h_>))","b1<c,pd>(c,@)","U<c,@>(h_)","pd()","b1<c,U<c,@>>(c,pd)","Ts(A)","~(pd)","a3A(A)","h_(U<c,@>)"])
C.dS8.prototype={
$1(d){return J.a_(d)},
$S:25}
C.dS9.prototype={
$1(d){return d.length!==0},
$S:1}
C.dTC.prototype={
$2(d,e){var x,w,v,u,t,s=A.ep()
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.o0(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.amh.h(0,C.o0(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cF(C.e2j(u==null?x.h(d,"logo"):u,!1),A.V("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sfe(new C.vj(v,w,u,C.b6m(t==null?x.h(d,"web_url"):t),C.b6m(x.h(d,"android_url")),C.b6m(x.h(d,"ios_url"))))}else{v=C.o0(d)
if(v.length===0)return
s.sfe(new C.vj(v,e,"","","",""))}if(this.a.E(0,s.bs().a.toLowerCase()+"|"+s.bs().b))this.b.push(s.bs())},
$S:298}
C.dTE.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.af(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dr(d),x=x.gT(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.p(J.a_(u))
if(u==null)u=""
t=D.amh.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.af(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dTD.prototype={
$2(d,e){var x,w,v=D.amw.h(0,d.b)
if(v==null)v=9
x=D.amw.h(0,e.b)
w=B.m.ac(v,x==null?9:x)
return w!==0?w:B.b.ac(d.a,e.a)},
$S:z+5}
C.bAq.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.bAr.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bAs.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.buv.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.buw.prototype={
$0(){return D.wl},
$S:z+3}
C.e57.prototype={
$1(d){return d.a},
$S:z+1}
C.dRv.prototype={
$2(d,e){var x
this.a.U(0,this.b.bs())
x=this.c
if((x.a.a&30)===0)x.cX(0,d.gl7(d))},
$S:183}
C.dRw.prototype={
$2(d,e){var x
this.a.U(0,this.b.bs())
x=this.c
if((x.a.a&30)===0)x.cX(0,null)},
$S:85}
C.dRx.prototype={
$0(){return null},
$S:12}
C.e_i.prototype={
$1(d){return d.a},
$S:z+1}
C.e4f.prototype={
$2(d,e){return B.c.aO(e,B.b.gdW((B.c.a5(d.ay," ")+" "+B.c.a5(d.ax," ")).toLowerCase()))},
$S:z+9}
C.e44.prototype={
$1(d){return d.as>0},
$S:z+0}
C.e45.prototype={
$2(d,e){var x=B.k.ac(e.as,d.as)
return x!==0?x:B.b.ac(e.f,d.f)},
$S:z+4}
C.e46.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.e47.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.e48.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.e49.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.e4a.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.e4b.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.e4c.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.e4d.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.e4e.prototype={
$1(d){return J.c_(d.b)},
$S:z+11}
C.dep.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Jh()},
$S:5}
C.deg.prototype={
$1(d){++this.a.a},
$S:23}
C.deh.prototype={
$1(d){},
$S:13}
C.ddS.prototype={
$2(d,e){return new A.b1(d,C.eLr(J.cL(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.ddT.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.ddU.prototype={
$0(){},
$S:0}
C.de1.prototype={
$2(d,e){return this.a.a1("tematica_juridica_obras").av(0,"id,tipo,titulo,titulo_original,sinopse,ano,nota,duracao_min,poster_url,backdrop_url,trailer_youtube_id,generos,categorias_juridicas,porque_assistir,diretor,classificacao_indicativa,temporadas,episodios").bi(0,"id",!0).cO(d,e).aB(0,B.bd)},
$S:104}
C.de2.prototype={
$2(d,e){return this.a.a1("tematica_juridica_obras").av(0,"*").bi(0,"id",!0).cO(d,e).aB(0,B.bd)},
$S:104}
C.de3.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.de4.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.de5.prototype={
$0(){this.a.d=C.ewQ(this.b)},
$S:0}
C.de9.prototype={
$2(d,e){return A.h9(new C.dea(this.a,d,e,this.b),null,1000)},
$S:1501}
C.dea.prototype={
$2(d,e){var x=this
return x.a.a1(x.b).av(0,x.c).a8("user_id",x.d).bi(0,"obra_id",!0).cO(d,e)},
$S:28}
C.deb.prototype={
$2(d,e){return A.a([],y.t)},
$S:1502}
C.dec.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.a,e=y.N,d=A.ct(f.f,e)
for(r=J.af(i.b),q=y.f;r.t();){x=r.gC(r)
J.b6(d,A.n(J.r(q.a(x),h)))}f.f=d
for(d=J.af(i.c),r=y.z;d.t();){w=d.gC(d)
v=J.cL(w,e,r)
p=J.r(v,h)
o=p==null?g:B.b.p(J.a_(p))
u=o==null?"":o
if(J.am(u)===0)continue
p=f.e
n=B.c.eW(D.aaU,new C.de6(v),new C.de7())
m=A.c7(J.r(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c7(J.r(v,"temporada"))
l=l==null?g:B.k.ab(l)
if(l==null)l=1
k=A.c7(J.r(v,"episodio"))
k=k==null?g:B.k.ab(k)
if(k==null)k=1
j=A.c7(J.r(v,"minha_nota"))
j=j==null?g:B.k.ab(j)
if(j==null)j=0
p.n(0,u,new C.pd(n,m,l,k,j))}for(d=J.af(i.d);d.t();){t=d.gC(d)
s=A.n(J.r(q.a(t),h))
f.e.bl(0,s,new C.de8())}},
$S:0}
C.de6.prototype={
$1(d){return d.b===C.o0(this.a.h(0,"status"))},
$S:z+2}
C.de7.prototype={
$0(){return D.wl},
$S:z+3}
C.de8.prototype={
$0(){return D.d8Y},
$S:z+14}
C.dei.prototype={
$2(d,e){return new A.b1(d,e.aJ(),y.Y)},
$S:z+15}
C.ded.prototype={
$0(){var x=this.a,w=A.c8(x.e,y.N,y.G)
w.n(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.ddX.prototype={
$0(){var x,w=this.a,v=A.ct(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.dee.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.IX(d)
switch(this.b){case"quero":x=u.a===D.As
break
case"assistindo":x=u.a===D.wm
break
case"visto":x=u.a===D.At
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
C.ddR.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Ig(this.b)},
$S:5}
C.ddQ.prototype={
$1(d){var x=this.b,w=this.a
return new C.Ts(x,w.IX(x),w.f.k(0,x.a),new C.ddO(w,x),new C.ddP(w,x),null)},
$S:z+16}
C.ddO.prototype={
$1(d){return this.a.Cf(this.b,d)},
$S:z+17}
C.ddP.prototype={
$0(){return this.a.Ih(this.b)},
$S:0}
C.den.prototype={
$0(){var x=this.a
return x.l(new C.dem(x,this.b))},
$S:0}
C.dem.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.deo.prototype={
$0(){var x=this.a
return x.l(new C.del(x,this.b))},
$S:0}
C.del.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.dek.prototype={
$2(d,e){return B.U},
$S:11}
C.dej.prototype={
$2(d,e){return this.a.bm6(J.r(this.b,e))},
$S:27}
C.def.prototype={
$3(d,e,f){return D.b_l},
$S:71}
C.de_.prototype={
$1(d){var x=this.a
return x.l(new C.ddZ(x,d))},
$S:3}
C.ddZ.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.ddN.prototype={
$1(d){var x=this
return new A.lC(new C.ddM(x.a,x.b,x.c,x.d,x.e),null)},
$S:80}
C.ddM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ad(d,B.Y,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.p(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aIL(i),g=A.a3(h).i("X<1>"),f=A.I(new A.X(h,new C.ddI(k),g),g.i("M.E"))
if(i==="assistindo")B.c.bg(f,new C.ddJ(j))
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
w=j.azB(d)
v=A.an(o.d,B.o,n,n,n,26)
u=A.a1(A.d(o.e,n,n,n,n,n,M.fF,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.P(m,0,m,0),A.w(A.a([A.G(A.a([w,B.U,v,B.ae,u,A.d(""+t+" "+s,n,n,n,n,n,Ab.V3,n,n,n)],r),B.i,n,B.d,B.e,0,n),B.M,A.d(h,n,n,n,n,n,Am.aye,n,n,n),B.a8,A.d3(n,B.t,!1,n,!0,B.u,n,A.d5(),n,n,n,n,n,n,2,A.eq(n,new A.ce(4,A.q(999),B.A),n,At.ed,n,n,n,n,!0,n,n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.ja,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.bup,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.ddK(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b1,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.j),n)],r)
if(f.length===0){j=A.q(20)
l.push(new A.B(new A.P(m,20,m,0),A.v(n,A.w(A.a([D.a4C,B.Z,A.d(g,n,n,n,n,n,P.AV,B.I,n,n)],r),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(B.y,n,n,j,n,n,B.l),n,n,n,n,B.mg,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.eyl(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.K)(h),++q){p=h[q]
l.push(j.am4(p.a,p.b,m))}else l.push(new A.B(new A.P(m,20,m,0),A.d9(new C.ddL(j,f,d,e)),n))
return A.bE(n,B.L,A.cp(!0,A.bw(!0,n,l,n,n,D.b5E,n,n,B.C,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:409}
C.ddI.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.ddJ.prototype={
$2(d,e){var x=this.a,w=B.k.ac(x.IX(e).b,x.IX(d).b)
return w!==0?w:B.b.ac(d.c,e.c)},
$S:z+4}
C.ddK.prototype={
$1(d){return this.b.$1(new C.ddH(this.a,d))},
$S:3}
C.ddH.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.ddL.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.ol(w,B.E,new A.kX(B.m.K(B.k.dr(e.b/144),2,6),16,12,0.5096525096525096,w),new C.ddG(x.a,v,x.c,x.d),v.length,w,w,B.d6,!0)},
$S:152}
C.ddG.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return new A.cN(B.aU,B.aJ,B.h,new C.aiV(v,u.IX(v),u.f.k(0,w[e].a),new C.ddF(u,w,e,x.c,x.d),null),null)},
$S:1503}
C.ddF.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Ig(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.ddE())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
C.ddE.prototype={
$0(){},
$S:0}
C.ddW.prototype={
$0(){var x=this
return x.a.bdm(x.b,x.c,x.d)},
$S:0}
C.ddV.prototype={
$3(d,e,f){return A.eW(B.v,f,null,e,null,null)},
$C:"$3",
$R:3,
$S:52}
C.ddY.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.de0.prototype={
$0(){return this.a.Ig(this.b)},
$S:0}
C.dTa.prototype={
$4(d,e,f,g){if(g)return e
return A.qV(e,B.ce,B.Dg,f==null?0:1)},
$C:"$4",
$R:4,
$S:1504}
C.dT9.prototype={
$3(d,e,f){return B.hZ},
$S:70}
C.cbd.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cbc.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbn.prototype={
$3(d,e,f){return C.dT8(this.a,0)},
$S:117}
C.cbp.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cbo.prototype={
$0(){return this.a.C8(this.b)},
$S:0}
C.cbt.prototype={
$0(){var x=this.a
x.l(new C.cbm(x))
x.a.ccS()},
$S:0}
C.cbm.prototype={
$0(){var x=this.a
return x.e=!x.gahA()},
$S:0}
C.cbu.prototype={
$0(){var x=this.a,w=x.gof(),v=this.b,u=x.gof().a===v?D.wl:v
return x.Qq(w.c4u(v===D.At?1:x.gof().b,u))},
$S:0}
C.cbv.prototype={
$1(d){var x=this.a
return x.Qq(x.gof().c3X(d))},
$S:26}
C.cbw.prototype={
$1(d){var x=this.a
return x.Qq(x.gof().c34(d))},
$S:26}
C.cbx.prototype={
$1(d){var x=this.a
return x.Qq(x.gof().c3R(d))},
$S:47}
C.cby.prototype={
$0(){var x=this.a,w=x.gof(),v=this.b
return x.Qq(w.c3J(x.gof().e===v?0:v))},
$S:0}
C.cbz.prototype={
$0(){return this.a.beF(this.b)},
$S:0}
C.cbq.prototype={
$0(){return this.a.GU("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.cbA.prototype={
$3(d,e,f){var x=null
return A.v(x,x,B.h,B.y,x,x,x,210,x,x,x,x,x,x)},
$S:46}
C.cbs.prototype={
$2(d,e){return B.cd},
$S:11}
C.cbr.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ai(F.eG,1),t=w.c
t=t.length===0?D.a4O:A.i0(t,B.v,216,new C.cbl(),B.b3,!1,x,x,x,x,"Foto de "+v,B.cl,x)
u=A.a([A.v(x,t,B.a1,x,x,new A.t(B.y,x,u,x,x,x,B.ag),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.x,x,x,A2.Vi,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.x,x,x,D.e1Y,B.I,x,x))
return new A.aa(92,x,A.w(u,B.i,x,B.d,B.e,0,B.j),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.cbl.prototype={
$3(d,e,f){return D.a4O},
$S:133}
C.cbb.prototype={
$1(d){return A.XC(new C.cba(this.a,this.b,d),!1,0.82,null,0.96,0.45)},
$S:196}
C.cba.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aQ(A.v(r,r,B.h,r,r,new A.t(F.eG,r,r,A.q(999),r,r,B.l),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dT8(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e8g,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gdz().length!==0)x.push(o.gdz())
w=o.as
if(w>0)x.push("Nota "+B.k.aZ(w,1))
w=y.p
x=A.a([p,B.bx,A.G(A.a([new A.aa(64,96,n,r),B.cd,A.a1(A.w(A.a([l,B.ai,A.d(B.c.a5(x," \xb7 "),r,r,r,r,r,K.ja,r,r,r)],w),B.n,r,B.d,B.e,0,B.j),1),A.be(r,r,r,r,Aj.ew,r,D.fk3,new C.cb7(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r),B.cS,new A.B(B.bk,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,E.cK,r,r,r),r),A.d(o.y,r,r,r,r,r,D.ech,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.cS,new A.B(B.bk,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,E.cK,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.K)(p),++v)n.push(new A.B(B.cm,A.G(A.a([D.bvy,B.ae,new A.aN(1,B.O,A.d(p[v],r,r,r,r,r,D.e7a,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,E.cK,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.K)(p),++v){t=new A.ao(999,999)
s=new A.av(F.eG,1,B.B,-1)
l.push(A.v(r,A.d(p[v],r,r,r,r,r,H.ok,r,r,r),B.h,r,r,new A.t(B.y,r,new A.br(s,s,s,s),new A.aB(t,t,t,t),r,r,B.l),r,r,r,r,I.fv,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bk,n,r),A.cF(B.aG,l,B.aX,r,8,8),B.Z,D.etO],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.cS,new A.B(B.bk,A.d("Sinopse",r,r,r,r,r,E.cK,r,r,r),r),A.d(p,r,r,r,r,r,D.e6q,r,r,r)],w))
x.push(B.cS)
x.push(new A.B(B.bk,A.d("Onde assistir",r,r,r,r,r,E.cK,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.ab(p,new C.cb8(),A.a3(p).i("ab<1,c>")).a5(0," \xb7 "),r,r,r,r,r,D.UE,r,r,r))
x.push(B.cS)
p=A.q(18)
x.push(A.v(r,D.ehW,B.h,r,r,new A.t(B.y,r,A.ai(F.eG,1),p,r,r,B.l),r,r,r,r,B.ac,r,r,r))
x.push(B.aR)
x.push(A.b5(r,!0,r,A.cd(r,A.v(r,D.dOi,B.h,r,r,new A.t(B.o,r,r,A.q(999),r,r,B.l),r,r,r,r,B.ih,r,r,r),B.E,!1,D.fc7,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.cb9(this.a,o),r,r,r,r,r,r,r,r,r,r,r,!1,B.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.S,r))
return A.v(r,A.bw(!0,r,x,e,r,D.b8t,r,r,B.C,!1),B.h,r,r,D.aLI,r,r,D.fhY,r,r,r,r,r)},
$S:524}
C.cb7.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
C.cb8.prototype={
$1(d){return d.a+" ("+d.gacs().toLowerCase()+")"},
$S:z+1}
C.cb9.prototype={
$0(){return this.a.C8(this.b)},
$S:0}
C.cbf.prototype={
$1(d){return new C.a3A(this.b,this.a.a,null)},
$S:z+18}
C.cbi.prototype={
$1(d){return B.b.aQ(B.m.q(d),2,"0")},
$S:34}
C.cbj.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.p(x.c),B.aZ,!0)
return this.a.GU(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.cbk.prototype={
$0(){var x=this.b,w=this.c
return this.a.GU(x.cb0(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.cbe.prototype={
$3(d,e,f){return D.a50},
$S:133}
C.cbg.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.cbh.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cHO.prototype={
$3(d,e,f){var x=null,w=B.k.K(e,0,1)
return A.fp(A.f2(A.eW(B.v,f,x,0.92+0.08*e,x,x),new A.x(0,36*(1-e))),x,w)},
$S:91}
C.cHP.prototype={
$0(){A.ag(this.a,!1).aK(!1)
return null},
$S:0}
C.cHQ.prototype={
$0(){A.ag(this.a,!1).aK(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"evZ","eMz",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dS8,C.dS9,C.dTE,C.bAq,C.bAr,C.bAs,C.buv,C.e57,C.e_i,C.e44,C.e46,C.e47,C.e48,C.e49,C.e4a,C.e4b,C.e4c,C.e4d,C.e4e,C.dep,C.deg,C.deh,C.ddT,C.de3,C.de4,C.de6,C.dee,C.ddR,C.ddQ,C.ddO,C.def,C.de_,C.ddN,C.ddI,C.ddK,C.ddV,C.dTa,C.dT9,C.cbn,C.cbv,C.cbw,C.cbx,C.cbA,C.cbl,C.cbb,C.cb8,C.cbf,C.cbi,C.cbe,C.cHO])
x(A.S,[C.vj,C.DQ,C.h_,C.pd])
x(A.cj,[C.dTC,C.dTD,C.dRv,C.dRw,C.e4f,C.e45,C.ddS,C.de1,C.de2,C.de9,C.dea,C.deb,C.dei,C.dek,C.dej,C.ddM,C.ddJ,C.ddL,C.ddG,C.cbs,C.cbr,C.cba])
w(C.zh,A.eR)
x(A.c3,[C.buw,C.dRx,C.ddU,C.de5,C.dec,C.de7,C.de8,C.ded,C.ddX,C.ddP,C.den,C.dem,C.deo,C.del,C.ddZ,C.ddH,C.ddF,C.ddE,C.ddW,C.ddY,C.de0,C.cbd,C.cbc,C.cbp,C.cbo,C.cbt,C.cbm,C.cbu,C.cby,C.cbz,C.cbq,C.cb7,C.cb9,C.cbj,C.cbk,C.cbg,C.cbh,C.cHP,C.cHQ])
x(A.R,[C.Lv,C.Ts])
x(A.Z,[C.b1j,C.aPR])
x(A.T,[C.aiV,C.a3A])})()
A.bk(b.typeUniverse,JSON.parse('{"Ts":{"R":[],"h":[]},"a3A":{"T":[],"h":[]},"Lv":{"R":[],"h":[]},"b1j":{"Z":["Lv"]},"aiV":{"T":[],"h":[]},"aPR":{"Z":["Ts"]}}'))
var y=(function rtii(){var x=A.D
return{w:x("a5<c,c>"),V:x("o<DQ>"),W:x("o<F>"),M:x("o<a6<L<U<c,@>>>>"),T:x("o<a6<bC>>"),Q:x("o<a6<~>>"),t:x("o<U<c,@>>"),Z:x("o<h_>"),X:x("o<+(c,L<h_>)>"),y:x("o<vj>"),s:x("o<c>"),p:x("o<h>"),r:x("o<qA>"),D:x("L<U<c,@>>"),j:x("L<@>"),L:x("L<p>"),I:x("b1<c,pd>"),Y:x("b1<c,U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),E:x("ab<+(c,L<h_>),c>"),G:x("pd"),l:x("dd"),b:x("bC"),K:x("S"),d:x("h_"),N:x("c"),m:x("ic<c>"),_:x("aM<O>"),O:x("z<c>"),c:x("X<+(c,L<h_>)>"),a:x("bK<om?>"),J:x("b0<om?>"),q:x("fE"),v:x("C"),i:x("O"),z:x("@"),S:x("p"),n:x("om?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCn=new A.ev(0,-0.25)
D.WF=new A.ev(0.55,-0.25)
D.aKg=new A.t(Aq.xJ,null,null,B.fr,A7.vj,null,B.l)
D.aLI=new A.t(B.y,null,null,B.jY,null,null,B.l)
D.aTE=new A.F(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aTG=new A.F(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aTI=new A.F(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aV4=new A.F(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aVh=new A.F(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aVj=new A.F(1,0.07450980392156863,0.3058823529411765,0.2901960784313726,B.p)
D.aZ2=new A.F(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aVp=new A.F(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.b_l=new A.ft(D.aVp,!0,null,null)
D.a4C=new A.a8(B.EB,40,B.ca,null,null,null)
D.egr=new A.H("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.AV,B.I,null,null,null,null,null,null,null)
D.cGi=x([D.a4C,B.Z,D.egr],y.p)
D.b_A=new A.ei(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cGi,null)
D.b5w=new A.P(0,0,22,0)
D.b5E=new A.P(0,12,0,48)
D.b8t=new A.P(22,12,22,40)
D.b9l=new A.P(7,4,7,4)
D.b9x=new A.P(8,5,8,5)
D.euX=new A.H("Filmes, em segundos",null,N.dM,null,null,null,B.x,null,2,null,null)
D.erX=new A.H("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Vk,null,null,null,B.x,null,2,null,null)
D.cCb=x([D.euX,B.aN,D.erX],y.p)
D.b_F=new A.ei(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cCb,null)
D.baU=new A.aN(1,B.O,D.b_F,null)
D.btB=new A.a8(Af.hA,20,B.f,null,null,null)
D.btL=new A.a8(B.dV,20,B.o,null,null,null)
D.bu5=new A.a8(R.hW,13,B.ar,null,null,null)
D.bui=new A.a8(Av.nK,null,B.f,null,null,null)
D.bup=new A.a8(B.cW,20,B.ca,null,null,null)
D.bvy=new A.a8(B.dV,21,B.o,null,null,null)
D.bvP=new A.a8(A_.OH,null,B.f,null,null,null)
D.a4O=new A.a8(B.ka,34,B.ca,null,null,null)
D.bxg=new A.a8(B.du,38,B.f,null,null,null)
D.brH=new A.ah(61807,"MaterialIcons",!1)
D.a50=new A.a8(D.brH,28,B.o,null,null,null)
D.aZL=new A.F(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.byc=new A.a8(B.cb,22,D.aZL,null,null,null)
D.bB9=new A.a8(U.mq,null,B.f,null,null,null)
D.ccT=x(["Android","Apple","Web"],y.s)
D.wl=new C.zh(0,"nenhum")
D.As=new C.zh(1,"quero")
D.wm=new C.zh(2,"assistindo")
D.At=new C.zh(3,"visto")
D.aaU=x([D.wl,D.As,D.wm,D.At],A.D("o<zh>"))
D.a9S=x(["Tribunal do J\xfari"],y.s)
D.hg=x([],y.V)
D.hF=x([],y.y)
D.dhW=new C.h_("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a9S,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ca7=x(["Direito Militar"],y.s)
D.di1=new C.h_("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.ca7,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctH=x(["Direito Ambiental"],y.s)
D.di4=new C.h_("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.ctH,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.R8=x(["Direitos Humanos"],y.s)
D.dhX=new C.h_("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.R8,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.PV=x(["Advocacia"],y.s)
D.dhR=new C.h_("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.PV,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhS=new C.h_("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.PV,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caw=x(["Crime Organizado"],y.s)
D.dhZ=new C.h_("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.caw,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di5=new C.h_("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.PV,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di3=new C.h_("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.R8,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di0=new C.h_("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a9S,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhT=new C.h_("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,Z.FN,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhV=new C.h_("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,Z.FN,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ciA=x(["Responsabilidade Civil"],y.s)
D.dhY=new C.h_("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.ciA,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.csw=x(["Direito Empresarial"],y.s)
D.di2=new C.h_("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.csw,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caB=x(["Direito Financeiro"],y.s)
D.dhU=new C.h_("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.caB,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctn=x(["Sistema Prisional"],y.s)
D.di_=new C.h_("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.ctn,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cpV=x(["Seguran\xe7a P\xfablica"],y.s)
D.dhQ=new C.h_("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.cpV,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhP=new C.h_("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.R8,B.t,D.hg,D.hF,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qh=x([D.dhW,D.di1,D.di4,D.dhX,D.dhR,D.dhS,D.dhZ,D.di5,D.di3,D.di0,D.dhT,D.dhV,D.dhY,D.di2,D.dhU,D.di_,D.dhQ,D.dhP],y.Z)
D.dEG=new A.W("filmes","Filmes")
D.dCu=new A.W("series","S\xe9ries")
D.dG6=new A.W("docs","Document\xe1rios")
D.cvR=x([A5.t7,D.dEG,D.dCu,D.dG6],A.D("o<+(c,c)>"))
D.aVg=new A.F(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dSB=new A.eY(D.aVg,B.G,14)
D.cZb=x([D.dSB],A.D("o<eY>"))
D.dgN={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.amh=new A.a5(D.dgN,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.dgK={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.amw=new A.a5(D.dgK,[0,1,2,3,4],A.D("a5<c,p>"))
D.S1={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d8x=new A.a5(D.S1,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d8y=new A.a5(D.S1,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cii=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.cl2=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dId=new A.aK("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cii,D.cl2)
D.cgh=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cIm=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dJz=new A.aK("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.cgh,D.cIm)
D.coB=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.cdb=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dHB=new A.aK("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.coB,D.cdb)
D.cOJ=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cvJ=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dJ6=new A.aK("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cOJ,D.cvJ)
D.cwI=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.cfm=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dHy=new A.aK("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cwI,D.cfm)
D.cgR=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cOI=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dIj=new A.aK("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.cgR,D.cOI)
D.cpo=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.cm0=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dJP=new A.aK("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cpo,D.cm0)
D.czS=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cES=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dKk=new A.aK("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.czS,D.cES)
D.cYO=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cGP=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dJ0=new A.aK("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cYO,D.cGP)
D.cQy=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.cdm=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dJG=new A.aK("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cQy,D.cdm)
D.ceZ=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.cg9=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dHA=new A.aK("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.ceZ,D.cg9)
D.csz=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cSE=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dJf=new A.aK("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.csz,D.cSE)
D.cfE=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.ch6=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dIV=new A.aK("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.cfE,D.ch6)
D.c6H=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cjK=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dIw=new A.aK("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c6H,D.cjK)
D.cYS=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c9D=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dIp=new A.aK("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cYS,D.c9D)
D.cON=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.ceV=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dHo=new A.aK("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cON,D.ceV)
D.cpK=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.ctg=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dII=new A.aK("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cpK,D.ctg)
D.coI=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.ckd=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dI3=new A.aK("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.coI,D.ckd)
D.d8z=new A.a5(D.S1,[D.dId,D.dJz,D.dHB,D.dJ6,D.dHy,D.dIj,D.dJP,D.dKk,D.dJ0,D.dJG,D.dHA,D.dJf,D.dIV,D.dIw,D.dIp,D.dHo,D.dII,D.dI3],A.D("a5<c,+(c,L<c>,L<c>)>"))
D.d8Y=new C.pd(D.As,0,1,1,0)
D.d8Z=new C.pd(D.wl,0,1,1,0)
D.di7=new A.x(0,1350)
D.aN5=new A.pR(!1,!1,B.o,!1,90,!0,!0,null)
D.dMG=new A.dc(D.aN5,null)
D.dyv=new A.dC(0,0,0,0,null,null,D.dMG,null)
D.btH=new A.a8(B.dt,20,B.o,null,null,null)
D.dyJ=new A.dC(null,8,8,null,null,null,D.btH,null)
D.cbb=x([B.qE,B.kw,B.oO],y.W)
D.c3K=new A.aZ(B.a2,B.aE,B.P,D.cbb,B.zn,null)
D.aKs=new A.t(null,null,null,null,null,D.c3K,B.l)
D.b32=new A.cb(D.aKs,B.aw,null,null)
D.dyS=new A.dC(0,0,0,0,null,null,D.b32,null)
D.dzs=new A.ao(42,42)
D.dzt=new A.ao(56,56)
D.HM=new A.ac(0,0,1080,1350)
D.dMk=new A.ac(72,1085,1008,1197)
D.at3=new A.ac(72,1222,156,1306)
D.at4=new A.ac(72,150,502,795)
D.byt=new A.a8(Ao.rb,20,B.f,null,null,null)
D.esS=new A.H("Ver tudo",null,Ae.bY,null,null,null,null,null,null,null,null)
D.cku=x([D.byt,B.N,D.esS],y.p)
D.dO3=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cku,null)
D.bB0=new A.a8(U.mq,20,B.f,null,null,null)
D.eqJ=new A.H("Compartilhar esta obra",null,N.dM,null,null,null,null,null,null,null,null)
D.cSp=x([D.bB0,B.ae,D.eqJ],y.p)
D.dOi=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.cSp,null)
D.deI={actor:0,actress:1,cast:2,elenco:3}
D.dRn=new A.c0(D.deI,4,A.D("c0<c>"))
D.etX=new A.H("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dWQ=new A.ew(D.etX,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e1Y=new A.u(!0,B.ca,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2D=new A.u(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UE=new A.u(!0,B.f2,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3N=new A.u(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6q=new A.u(!0,B.f2,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6Y=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7a=new A.u(!0,B.f2,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8g=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,24,B.al,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eah=new A.u(!0,B.f2,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb1=new A.u(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb7=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,28,B.al,B.bG,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ech=new A.u(!0,B.f2,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efj=new A.H("Pr\xe9via do compartilhamento",null,E.cK,null,null,null,null,null,null,null,null)
D.e3s=new A.u(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehW=new A.H("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.e3s,null,null,null,null,null,null,null,null)
D.e4R=new A.u(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiK=new A.H("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.e4R,null,null,null,null,null,null,null,null)
D.emm=new A.H("\xc9 esta imagem que vai para a pessoa.",null,H.V0,null,null,null,null,null,null,null,null)
D.eo3=new A.H("Filmes, em segundos",null,Q.V_,B.I,null,null,B.x,null,2,null,null)
D.eaW=new A.u(!0,B.eH,null,"PlayfairDisplay",null,null,12.5,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,Y.PW,null,null,null)
D.esD=new A.H("Hist\xf3rias que ensinam Direito.",null,D.eaW,null,null,null,B.x,null,1,null,null)
D.e2m=new A.u(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etO=new A.H("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.e2m,null,null,null,null,null,null,null,null)
D.fc7=new A.z("filmes-porque-compartilhar",y.O)
D.fdv=new A.z("filmes-porque-ver-tudo",y.O)
D.fe1=new A.z("filmes-painel-imagem-real",y.O)
D.fep=new A.z("filmes-trailer",y.O)
D.ffx=new A.z("filmes-painel-padrao-inicio",y.O)
D.ffy=new A.z("previa-compartilhar-confirmar",y.O)
D.fhd=new A.z("filmes-busca",y.O)
D.fhY=new A.z("filmes-porque-folha",y.O)
D.fiZ=new A.z("previa-compartilhar-filme",y.O)
D.fk3=new A.z("filmes-porque-fechar",y.O)
D.fkh=new A.z("filmes-busca-padrao-inicio",y.O)
D.fm_=new A.z("filmes-compartilhar",y.O)})();(function staticFields(){$.ajE=A.J(y.N,y.d)})()};
(a=>{a["3KIMQbSKU8BC3kh2k3XlolL/NWc="]=a.current})($__dart_deferred_initializers__);