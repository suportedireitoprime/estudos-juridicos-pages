((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A_,A0,A1,C={
o2(d){var x=d==null?null:B.b.p(J.a0(d))
return x==null?"":x},
e39(d,e){var x,w=C.o2(d)
if(w.length===0)return""
x=B.b.mX(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.az(w,x)
if(B.b.R(w,"//"))return"https:"+w
if(B.b.R(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
b64(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.af(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.p(J.a0(t))
r=t==null?"":t}else{t=u==null?null:B.b.p(J.a0(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
euh(d){var x
if(y.j.b(d)){x=J.bI(d,new C.dSY(),y.N).bI(0,new C.dSZ())
x=A.I(x,x.$ti.i("N.E"))}else x=A.a([],y.s)
return x},
b6p(d){var x=C.o2(d),w=A.jX(B.b.R(x,"//")?"https:"+x:x)
if(w==null||!w.ga9D())return""
if(w.gex()!=="https"&&w.gex()!=="http")return""
return w.q(0)},
f9u(d,e){var x=d.toLowerCase(),w=A.hU(1,B.b.p(e),B.aX,!0)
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
f2C(d){var x=A.a([],y.y),w=new C.dUw(new C.dUu(A.ar(y.N),x)),v=J.Q(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.bi(x,new C.dUv())
return x},
f10(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.Q(d),u=0;u<w;++u){t=C.b6p(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.Q(s),u=0;u<w;++u){t=C.b6p(v.h(s,x[u]))
if(t.length!==0)return t}return""},
eo_(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
eQO(d){var x
switch(d.a){case 0:x=B.d7
break
case 1:x=B.d7
break
case 2:x=B.dv
break
case 3:x=B.d5
break
default:x=null}return x},
etv(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.Q(d),j=y.j,i=j.b(k.h(d,m))&&J.bT(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.hf
x=A.a([],y.V)
w=A.ar(y.N)
for(k=J.af(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.eq()
if(v.b(u)){s=J.Q(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.p(J.a0(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.p(J.a0(r))
if(p==null)p=""
if(D.dTn.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.p(J.a0(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.e39(o==null?s.h(u,"foto"):o,!1)
s=A.h2(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.ay(A.PY(t.a))
s=t.b=new C.DQ(r,p,s)}else{s=u==null?l:B.b.p(J.a0(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.p(B.c.gM(n))
r=n.length>1?B.b.p(B.c.a5(B.c.ft(n,1),"\xb7")):""
if(t.b!==t)A.ay(A.PY(t.a))
s=t.b=new C.DQ(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.ay(A.yE(t.a))
x.push(s)}return x},
eNx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.h1(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
eNy(d){return C.emi(d)},
emi(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.Q(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bP(b4.a(b3.h(b6,a8)),y.N,y.z):B.bK
b4=C.o2(b3.h(b6,"id"))
x=C.o2(b3.h(b6,"tipo")).length===0?"movie":C.o2(b3.h(b6,"tipo"))
w=C.o2(b3.h(b6,"titulo"))
v=C.o2(b3.h(b6,"titulo_original"))
u=C.o2(b3.h(b6,"sinopse"))
t=C.o2(b3.h(b6,"ano"))
s=A.c8(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c8(b3.h(b6,b0))
r=r==null?a9:B.k.ab(r)
if(r==null)r=A.be(C.o2(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.e39(b3.h(b6,"poster_url"),!1)
p=C.e39(b3.h(b6,"backdrop_url"),!0)
o=C.o2(b3.h(b6,"trailer_youtube_id"))
n=C.euh(b3.h(b6,"generos"))
m=C.euh(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.o2(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.b64(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.b64(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.o2(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.o2(h==null?b5.h(0,"classificacao"):h)
g=A.c8(b3.h(b6,b1))
g=g==null?a9:B.k.ab(g)
if(g==null){g=A.c8(b5.h(0,b1))
g=g==null?a9:B.k.ab(g)}if(g==null)g=0
f=A.c8(b3.h(b6,b2))
f=f==null?a9:B.k.ab(f)
if(f==null){f=A.c8(b5.h(0,b2))
f=f==null?a9:B.k.ab(f)}if(f==null)f=0
e=A.c8(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.o2(b5.h(0,"data_lancamento"))
a0=C.b64(b5.h(0,"redes"))
a1=C.b64(b5.h(0,"semelhantes"))
a2=C.b64(b5.h(0,"premios"))
a3=C.etv(b6)
a4=A.a5(a3).i("ab<1,c>")
a3=A.I(new A.ab(a3,new C.bAv(),a4),a4.i("at.E"))
a4=C.etv(b6)
a5=C.f2C(b6)
a6=C.f10(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.eNx(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.o2(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
eMq(d){var x,w,v,u=null,t=B.c.eW(D.aaZ,new C.buA(d),new C.buB()),s=A.c8(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c8(d.h(0,"t"))
x=x==null?u:B.k.ab(x)
if(x==null)x=1
w=A.c8(d.h(0,"e"))
w=w==null?u:B.k.ab(w)
if(w==null)w=1
v=A.c8(d.h(0,"n"))
v=v==null?u:B.k.ab(v)
return new C.pg(t,s,x,w,v==null?0:v)},
exP(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.J(c9,d0)
for(x=0;x<18;++x){w=D.Qm[x]
v=A.V(c8,!0,!1,!1,!1)
d1.n(0,A.a4(w.c.toLowerCase(),v,""),w)}u=A.ar(c9)
t=A.a([],y.Z)
c9=A.I(d2,d0)
B.c.v(c9,D.Qm)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.L)(c9),++x){w=c9[x]
v=w.c
if(B.b.p(v).length===0)continue
s=A.V(c8,!0,!1,!1,!1)
r=A.a4(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d8H.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d8G.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d8F.h(0,v)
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
t.push(new C.h1(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
ezy(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.ab(v,new C.e5Y(),A.a5(v).i("ab<1,c>")).dn(0)
x="Assista em: "+A.kb(v,6,A.M(v).c).a5(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.p(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hU(2,d.a,B.aX,!1))
return B.c.a5(v,"\n\n")},
auJ(d){return C.f09(d)},
f09(d){var x=0,w=A.m(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$auJ=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dWI(k)
s=j==null?G.dWI(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.oS().eB(0,s),$async$auJ)
case 9:r=a0
x=10
return A.b(A.Ae(J.np(J.awi(r)),!0,null,null),$async$auJ)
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
if(J.al(o)===0){v=null
x=1
break}n=new A.bK(new A.b0($.bc,y.J),y.a)
m=new A.ot(o,1,null,B.cl).ao(B.bBE)
l=A.eq()
l.sfd(new A.nG(new C.dSk(m,l,n),null,new C.dSl(m,l,n),!0))
J.eFx(m,l.bs())
i=n.a.jT(0,B.ee,new C.dSm())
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
a53(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.lc("\u2026",B.c4,x,i,x,A.bE(x,x,x,x,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ah,B.bC,x,B.hP,B.bD)
w.Fn(h)
w.ah(d,new A.q(l,m))},
NE(a6){var x=0,w=A.m(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$NE=A.i(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.as()
m=new A.AY(new A.yU())
s=A.a7U(m,D.HT)
l=A.aD()
l.r=B.L.gB(0)
s.cM(D.HT,l)
x=3
return A.b(C.auJ(a6),$async$NE)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.aD()
h.z=B.jx
s.rm(k,new A.ac(0,0,j,i),D.HT,h)}j=A.aD()
j.sdR(A.bqN(B.G,D.dif,A.a([B.D.j(0.42),B.D.j(0.94)],y.W),null,B.P,null))
s.cM(D.HT,j)
C.a53(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.kw,900,1,B.q,34,72,64)
if(l){g=A.d1(D.ath,Ap.SL)
J.bF(s.c.save())
s.c.clipRRect(A.o5(g),$.o6(),!0)
l=k.c
j=k.d
i=A.aD()
i.z=B.jx
s.rm(k,new A.ac(0,0,l,j),D.ath,i)
s.c.restore()
i=A.aD()
i.r=B.f.j(0.35).gB(0)
i.b=B.aB
i.c=3
s.b8(g,i)}C.a53(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gdA().length!==0)l.push(a6.gdA())
j=a6.as
if(j>0)l.push("Nota "+B.k.aZ(j,1))
C.a53(s,B.c.a5(l,"  \xb7  "),1.25,B.jj,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.ab(l,new C.e0c(),A.a5(l).i("ab<1,c>")).dn(0)
f="Assista em "+A.kb(l,6,A.M(l).c).a5(0,", ")}e=A.d1(D.dOj,D.dBa)
l=A.aD()
l.r=B.o.gB(0)
s.b8(e,l)
C.a53(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.oS().eB(0,"assets/images/logo-estudos-juridicos.webp"),$async$NE)
case 8:r=a8
x=9
return A.b(A.Ae(J.np(J.awi(r)),!0,null,null),$async$NE)
case 9:q=a8
x=10
return A.b(q.jt(),$async$NE)
case 10:p=a8.b
J.bF(s.c.save())
l=A.d1(D.atg,D.dB9)
s.c.clipRRect(A.o5(l),$.o6(),!0)
l=p.c
j=p.d
i=A.aD()
i.z=B.jx
s.rm(p,new A.ac(0,0,l,j),D.atg,i)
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
C.a53(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c7,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.ccZ[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d1(new A.ac(a0,1240,a0+a3,1288),B.w2)
$.as()
j=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
j.r=B.f.j(0.14).gB(0)
s.b8(l,j)
C.a53(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.A1().atg(1080,1350),$async$NE)
case 12:x=11
return A.b(a8.rP(B.F4),$async$NE)
case 11:a4=a8
if(a4==null)throw A.y(A.aW("imagem de compartilhar vazia"))
v=J.np(B.en.gcT(a4))
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$NE,w)},
ecx(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
ezj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e56(),j=A.a5(d),i=j.i("X<1>"),h=i.i("N.E"),g=A.I(new A.X(d,new C.e4W(),i),h)
B.c.bi(g,new C.e4X())
x=y.S
j=A.bQ(d,0,A.cu(20,"count",x),j.c).by(0)
x=A.bQ(g,0,A.cu(20,"count",x),A.a5(g).c).by(0)
w=A.kb(new A.X(d,new C.e4Y(k),i),20,h)
w=A.I(w,A.M(w).i("N.E"))
v=A.kb(new A.X(d,new C.e4Z(k),i),20,h)
v=A.I(v,A.M(v).i("N.E"))
u=A.kb(new A.X(d,new C.e5_(k),i),20,h)
u=A.I(u,A.M(u).i("N.E"))
t=A.kb(new A.X(d,new C.e50(k),i),20,h)
t=A.I(t,A.M(t).i("N.E"))
s=A.kb(new A.X(d,new C.e51(),i),20,h)
s=A.I(s,A.M(s).i("N.E"))
r=A.kb(new A.X(d,new C.e52(),i),20,h)
r=A.I(r,A.M(r).i("N.E"))
q=A.a([new A.W("Em alta",j),new A.W("Maiores notas",x),new A.W("Criminal",w),new A.W("Tribunal e J\xfari",v),new A.W("Advocacia",u),new A.W("Direitos Humanos",t),new A.W("S\xe9ries jur\xeddicas",s),new A.W("Document\xe1rios",r)],y.X)
p=new A.ab(q,new C.e53(),y.E).dn(0)
j=A.ar(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.L)(d),++o)j.v(0,d[o].ay)
n=A.I(j,j.$ti.c)
B.c.er(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.L)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kb(new A.X(d,new C.e54(m),i),20,h)
l=A.I(x,A.M(x).i("N.E"))
if(l.length>=2)q.push(new A.W(m,l))}j=y.c
j=A.I(new A.X(q,new C.e55(),j),j.i("N.E"))
return j},
eRS(d,e){return new C.Lu(e,d,null)},
dU0(d,e){var x=d.r
if(x.length!==0)return A.dU(A.r(e),new A.aL(B.Q,null,B.bL,B.u,A.a([C.edh(d,e),G.bsb(B.v,new C.dU1(),B.b2,new C.dU2(),!1,G.ef8(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.edh(d,e)},
edh(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.eZ,D.aTT],t),A.a([B.oU,D.aTR],t),A.a([D.aZc,D.aTP],t),A.a([D.aVt,D.aVf],t)][B.m.a3(Math.abs(B.b.gG(s)),4)]
t=A.r(e)
x=A.ai(F.eF,1)
w=y.p
s=A.a([D.byk,B.bJ,new A.bU(1,B.ar,A.d(s,u,3,B.y,u,u,D.e8T,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ai,A.d(v,u,1,u,u,u,L.oi,u,u,u)],w))
return A.w(u,A.x(s,B.n,u,B.d,B.e,0,B.j),B.u,u,u,new A.u(u,u,x,t,u,new A.b1(B.aN,B.b5,B.P,r,u,u),B.l),u,u,u,u,B.hc,u,u,u)},
dSY:function dSY(){},
dSZ:function dSZ(){},
vp:function vp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dUu:function dUu(d,e){this.a=d
this.b=e},
dUw:function dUw(d){this.a=d},
dUv:function dUv(){},
zj:function zj(d,e){this.a=d
this.b=e},
DQ:function DQ(d,e,f){this.a=d
this.b=e
this.c=f},
h1:function h1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
bAv:function bAv(){},
bAw:function bAw(){},
bAx:function bAx(){},
pg:function pg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
buA:function buA(d){this.a=d},
buB:function buB(){},
e5Y:function e5Y(){},
dSk:function dSk(d,e,f){this.a=d
this.b=e
this.c=f},
dSl:function dSl(d,e,f){this.a=d
this.b=e
this.c=f},
dSm:function dSm(){},
e0c:function e0c(){},
e56:function e56(){},
e4W:function e4W(){},
e4X:function e4X(){},
e4Y:function e4Y(d){this.a=d},
e4Z:function e4Z(d){this.a=d},
e5_:function e5_(d){this.a=d},
e50:function e50(d){this.a=d},
e51:function e51(){},
e52:function e52(){},
e53:function e53(){},
e54:function e54(d){this.a=d},
e55:function e55(){},
Lu:function Lu(d,e,f){this.c=d
this.d=e
this.a=f},
b1l:function b1l(d,e,f,g,h){var _=this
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
dfk:function dfk(d){this.a=d},
dfb:function dfb(d){this.a=d},
dfc:function dfc(){},
deN:function deN(){},
deO:function deO(){},
deP:function deP(){},
deX:function deX(d){this.a=d},
deY:function deY(d){this.a=d},
deZ:function deZ(){},
df_:function df_(){},
df0:function df0(d,e){this.a=d
this.b=e},
df4:function df4(d,e){this.a=d
this.b=e},
df5:function df5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
df6:function df6(){},
df7:function df7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
df1:function df1(d){this.a=d},
df2:function df2(){},
df3:function df3(){},
dfd:function dfd(){},
df8:function df8(d,e,f){this.a=d
this.b=e
this.c=f},
deS:function deS(d,e){this.a=d
this.b=e},
df9:function df9(d,e,f){this.a=d
this.b=e
this.c=f},
deM:function deM(d,e){this.a=d
this.b=e},
deL:function deL(d,e){this.a=d
this.b=e},
deJ:function deJ(d,e){this.a=d
this.b=e},
deK:function deK(d,e){this.a=d
this.b=e},
dfi:function dfi(d,e){this.a=d
this.b=e},
dfh:function dfh(d,e){this.a=d
this.b=e},
dfj:function dfj(d,e){this.a=d
this.b=e},
dfg:function dfg(d,e){this.a=d
this.b=e},
dff:function dff(){},
dfe:function dfe(d,e){this.a=d
this.b=e},
dfa:function dfa(){},
deV:function deV(d){this.a=d},
deU:function deU(d,e){this.a=d
this.b=e},
deI:function deI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
deH:function deH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
deD:function deD(d){this.a=d},
deE:function deE(d){this.a=d},
deF:function deF(d,e){this.a=d
this.b=e},
deC:function deC(d,e){this.a=d
this.b=e},
deG:function deG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deB:function deB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deA:function deA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dez:function dez(){},
deR:function deR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deQ:function deQ(){},
deT:function deT(d){this.a=d},
deW:function deW(d,e){this.a=d
this.b=e},
aiT:function aiT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dU2:function dU2(){},
dU1:function dU1(){},
Tu:function Tu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPQ:function aPQ(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
cbp:function cbp(d,e){this.a=d
this.b=e},
cbo:function cbo(d,e){this.a=d
this.b=e},
cbz:function cbz(d){this.a=d},
cbB:function cbB(d){this.a=d},
cbA:function cbA(d,e){this.a=d
this.b=e},
cbF:function cbF(d){this.a=d},
cby:function cby(d){this.a=d},
cbG:function cbG(d,e){this.a=d
this.b=e},
cbH:function cbH(d){this.a=d},
cbI:function cbI(d){this.a=d},
cbJ:function cbJ(d){this.a=d},
cbK:function cbK(d,e){this.a=d
this.b=e},
cbL:function cbL(d,e){this.a=d
this.b=e},
cbC:function cbC(d,e){this.a=d
this.b=e},
cbM:function cbM(){},
cbE:function cbE(){},
cbD:function cbD(d){this.a=d},
cbx:function cbx(){},
cbn:function cbn(d,e){this.a=d
this.b=e},
cbm:function cbm(d,e,f){this.a=d
this.b=e
this.c=f},
cbj:function cbj(d){this.a=d},
cbk:function cbk(){},
cbl:function cbl(d,e){this.a=d
this.b=e},
cbr:function cbr(d,e){this.a=d
this.b=e},
cbu:function cbu(){},
cbv:function cbv(d,e){this.a=d
this.b=e},
cbw:function cbw(d,e,f){this.a=d
this.b=e
this.c=f},
cbq:function cbq(){},
cbs:function cbs(d,e){this.a=d
this.b=e},
cbt:function cbt(d,e){this.a=d
this.b=e},
a3A:function a3A(d,e,f){this.c=d
this.d=e
this.a=f},
cIF:function cIF(){},
cIG:function cIG(d){this.a=d},
cIH:function cIH(d){this.a=d},
eyx(d){var x=null,w=G.dWI(d)
if(w!=null)return new A.tG(new A.DP(w,x,x),780,x,!1)
return new A.tG(new A.ot(d,1,x,B.cl),780,x,!1)}},D,G,A2,L,K,O,H,A3,A4,A5,P,A6,A7,A8,Q,A9,Aa,Ab,Ac,R,Ad,Ae,Af,S,T,Ag,U,Ah,E,M,Ai,N,Aj,Ak,V,Al,Am,An,Ao,Ap,W,Aq,Ar,X,Y,As,At,Au,Av,Aw,Z,F,I
J=c[1]
A=c[0]
B=c[2]
A_=c[803]
A0=c[790]
A1=c[791]
C=a.updateHolder(c[25],C)
D=c[786]
G=c[107]
A2=c[553]
L=c[435]
K=c[446]
O=c[792]
H=c[795]
A3=c[797]
A4=c[444]
A5=c[332]
P=c[437]
A6=c[432]
A7=c[531]
A8=c[789]
Q=c[802]
A9=c[150]
Aa=c[576]
Ab=c[799]
Ac=c[185]
R=c[597]
Ad=c[788]
Ae=c[440]
Af=c[673]
S=c[315]
T=c[468]
Ag=c[290]
U=c[599]
Ah=c[598]
E=c[453]
M=c[448]
Ai=c[471]
N=c[498]
Aj=c[445]
Ak=c[794]
V=c[554]
Al=c[620]
Am=c[800]
An=c[796]
Ao=c[742]
Ap=c[804]
W=c[439]
Aq=c[801]
Ar=c[798]
X=c[356]
Y=c[793]
As=c[224]
At=c[383]
Au=c[656]
Av=c[669]
Aw=c[284]
Z=c[411]
F=c[787]
I=c[772]
C.vp.prototype={
gacy(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
cbm(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.f9u(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hU(1,B.b.p(d),B.aX,!0)},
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
C.zj.prototype={
P(){return"StatusFilme."+this.b}}
C.DQ.prototype={
aJ(){var x,w=A.J(y.N,y.z)
w.n(0,"nome",this.a)
x=this.b
if(x.length!==0)w.n(0,"personagem",x)
x=this.c
if(x.length!==0)w.n(0,"foto_url",x)
return w}}
C.h1.prototype={
gdA(){var x,w=this.at
if(w<=0)return""
x=B.m.ag(w,60)
w=""+B.m.a3(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aJ(){var x,w=this,v=w.CW,u=A.a5(v).i("ab<1,S<c,@>>")
v=A.I(new A.ab(v,new C.bAw(),u),u.i("at.E"))
u=w.cx
x=A.a5(u).i("ab<1,S<c,@>>")
u=A.I(new A.ab(u,new C.bAx(),x),x.i("at.E"))
x=y.N
return A.a7(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a7(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.pg.prototype={
US(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.pg(w,v,u,t,e==null?x.e:e)},
c44(d){var x=null
return this.US(x,d,x,x,x)},
c4c(d){var x=null
return this.US(x,x,d,x,x)},
c3q(d){var x=null
return this.US(d,x,x,x,x)},
c4i(d){var x=null
return this.US(x,x,x,x,d)},
c4Q(d,e){return this.US(null,null,d,e,null)},
aJ(){var x=this
return A.a7(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Lu.prototype={
J(){var x=y.N,w=new A.x8()
$.xT()
w.fL(0)
return new C.b1l(D.Qm,A.J(x,y.G),A.ar(x),A.ar(x),w)}}
C.b1l.prototype={
gaeF(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Qm()
$.aM.p1$.push(new C.dfk(this))},
Jf(){return this.bNK()},
bNK(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jf=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=G.ezK(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.id(f,o,null,r)
m.lQ(f,o,null,s)
l=m.iJ(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.b8(l,l.gD(0),k.i("b8<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.ef8(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.VC(i,h,null).b1(new C.dfb(g),t).bQ(new C.dfc()))}x=6
return A.b(A.dQ(m,!1,t),$async$Jf)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$Jf,w)},
Qm(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Qm=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$Qm)
case 7:r=e
k=r.fi("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.hs(k,A.a5(k).c)
q=A.bh(J.t(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bx(0,q,null))
s.e=J.mN(p,new C.deN(),y.N,y.G)}o=A.bh(J.t(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.du(y.j.a(B.R.bx(0,o,null)),y.P)
k=new A.ab(k,C.ewZ(),A.M(k).i("ab<b6.E,h1>")).bI(0,new C.deO())
j=A.I(k,k.$ti.i("N.E"))
n=j
if(J.al(n)!==0)s.d=C.exP(n)}u=2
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
case 6:if(s.c!=null)s.l(new C.deP())
if(s.c!=null)s.Jf()
s.axo()
h=C.ecx()
if(h==null){x=1
break}x=8
return A.b(A.dQ(A.a([s.C2(h),s.OY(h)],y.Q),!1,y.H),$async$Qm)
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qm,w)},
C2(d){return this.bmU(d)},
bmU(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$C2=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
s=null
v=7
x=10
return A.b(A.ha(new C.deX(d),null,1000),$async$C2)
case 10:s=f
v=3
x=9
break
case 7:v=6
i=u.pop()
x=11
return A.b(A.ha(new C.deY(d),null,1000),$async$C2)
case 11:m=f
s=m
x=9
break
case 6:x=3
break
case 9:l=J.du(y.j.a(s),y.P)
l=new A.ab(l,C.ewZ(),A.M(l).i("ab<b6.E,h1>")).bI(0,new C.deZ())
k=A.I(l,l.$ti.i("N.E"))
r=k
x=J.al(r)!==0?12:13
break
case 12:x=14
return A.b(A.bi(),$async$C2)
case 14:q=f
l=r
j=A.a5(l).i("ab<1,S<c,@>>")
l=A.I(new A.ab(l,new C.df_(),j),j.i("at.E"))
x=15
return A.b(q.aN("String","tematica_obras_cache_v3",B.R.bn(l,null)),$async$C2)
case 15:if(t.c!=null){t.l(new C.df0(t,r))
t.Jf()
t.axo()}case 13:v=1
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
return A.l($async$C2,w)},
OY(d){return this.bmV(d)},
bmV(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$OY=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
j=d.gaP().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}q=new C.df4(d,r)
x=7
return A.b(A.dQ(A.a([q.$2("tematica_favoritos","obra_id"),q.$2("tematica_watchlist","obra_id"),q.$2("tematica_progresso","obra_id,status,progresso,temporada,episodio,minha_nota").bQ(new C.df6())],y.M),!1,y.D),$async$OY)
case 7:p=f
o=J.t(p,0)
n=J.t(p,1)
m=J.t(p,2)
if(s.c==null){x=1
break}s.l(new C.df7(s,o,m,n))
x=8
return A.b(s.zj(),$async$OY)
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
return A.l($async$OY,w)},
IU(d){var x=this.e.h(0,d.a)
return x==null?D.d96:x},
zj(){var x=0,w=A.m(y.H),v=this,u,t
var $async$zj=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bi(),$async$zj)
case 2:u=e
t=v.e
x=3
return A.b(u.aN("String","filmes_juridicos_marcas_v1",B.R.bn(t.rz(t,new C.dfd(),y.N,y.P),null)),$async$zj)
case 3:t=v.f
t=A.I(t,A.M(t).c)
x=4
return A.b(u.aN("StringList","tematica_favoritos_local_v1",t),$async$zj)
case 4:return A.k(null,w)}})
return A.l($async$zj,w)},
Cc(d,e){return this.brt(d,e)},
brt(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cc=A.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.df8(s,d,e))
x=3
return A.b(s.zj(),$async$Cc)
case 3:n=d.a
m=e.a
l=m.b
Aw.Ak("filmes-juridicos",n+":"+l,0)
u=5
r=C.ecx()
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
return A.b(r.a1("tematica_watchlist").ME(A.a7(["user_id",q,"obra_id",n],m,m)),$async$Cc)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_watchlist").hw(0).a8("user_id",q).a8("obra_id",n),$async$Cc)
case 12:case 9:m=r.a1("tematica_progresso")
k=B.k.K(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.ME(A.a7(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.K(e.e,0,5)],y.N,y.K)),$async$Cc)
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
Ie(d){return this.bgH(d)},
bgH(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Ie=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.deS(s,d))
x=3
return A.b(s.zj(),$async$Ie)
case 3:u=5
r=C.ecx()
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
return A.b(r.a1("tematica_favoritos").ME(A.a7(["user_id",q,"obra_id",n],l,l)),$async$Ie)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_favoritos").hw(0).a8("user_id",q).a8("obra_id",n),$async$Ie)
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
return A.l($async$Ie,w)},
gbnv(){var x,w,v,u,t=A.ar(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v)t.v(0,x[v].ay)
u=A.I(t,t.$ti.c)
B.c.er(u)
return u},
aIW(d){var x=B.b.p(this.r),w=this.d,v=A.a5(w).i("X<1>")
x=A.I(new A.X(w,new C.df9(this,d,x.toLowerCase()),v),v.i("N.E"))
return x},
axo(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.p(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aM.p1$.push(new C.deM(u,v))
return}}},
Id(d){return this.be2(d)},
be2(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$Id=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bo(new C.deL(v,d),null,y.z)
x=2
return A.b(A.ag(t,!1).al(u),$async$Id)
case 2:return A.k(null,w)}})
return A.l($async$Id,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ad(d,B.Y,n).w.a.a>=1024,l=m?32:16,k=p.aIW(p.gaeF()),j=p.d,i=j.length===0?o:B.c.gM(j),h=m?0:A.ad(d,B.bz,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.P(0,n,0,0),p.bl2(m),o),p.bLH(d,i,m,h)],j)
x=A.dp(A.G(A.a([p.O3("descobrir",A6.P_,"Descobrir"),p.O3("quero",B.d7,"Quero ver"),p.O3("assistindo",B.dv,"Assistindo"),p.O3("visto",B.d5,"J\xe1 vi"),p.O3("favoritos",B.ck,"Favoritos")],j),B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)
w=A.a([],j)
for(v=0;v<4;++v){u=D.cvX[v]
w.push(new A.B(W.iM,p.aBk(u.b,p.y===u.a,new C.dfi(p,u),!0),o))}for(t=p.gbnv(),s=t.length,v=0;v<t.length;t.length===s||(0,A.L)(t),++v){r=t[v]
w.push(new A.B(W.iM,p.aBk(r,p.z===r,new C.dfj(p,r),!0),o))}n=A.a([new A.aL(B.Q,o,B.X,B.h,n,o),new A.B(new A.P(l,16,l,0),A.x(A.a([x,B.J,A.dp(A.G(w,B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)],j),B.n,o,B.d,B.e,0,B.j),o)],j)
if(k.length===0){j=A.r(20)
n.push(new A.B(new A.P(l,24,l,0),A.w(o,D.b_K,B.h,o,o,new A.u(B.x,o,A.ai(F.eF,1),j,o,o,B.l),o,o,o,o,B.mk,o,o,1/0),o))}else if(p.gaeF()==="descobrir"&&B.b.p(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.ezj(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){q=x[v]
j.push(p.amb(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.amb(B.b.p(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.bB(o,B.L,A.by(!0,o,n,o,o,V.yb,o,o,B.C,!1),o,o,o)},
amb(d,e,f){var x=null
return new A.B(Ad.a0O,A.x(A.a([new A.B(new A.P(f,0,f,0),A.d(d,x,x,x,x,x,M.fE,x,x,x),x),B.z,new A.aa(x,259,S.h_(!0,180,x,new C.dfe(this,e),J.al(e),x,new A.P(f,0,0,0),B.er,x,B.a9,new C.dff(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.j),new A.z("filmes-secao-"+d,y.O))},
bLH(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cM(0,new A.qG(G.bsb(D.WH,new C.dfa(),B.b2,p,!0,C.eyx(x),D.ffL,p),D.WH,!0,p),p,0,0,0))
u.push(D.dAz)
u.push(D.dAc)
t=f?32:16
s=f?32:16
r=this.azM(d)
q=A.d("Filmes",p,p,p,p,p,A.ae(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A8.abv,p,p),p,p,p)
u.push(A.cM(0,new A.B(new A.P(t,12+g,s,20),A.x(A.a([r,B.bJ,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ae(p,p,D.aVr,p,p,p,p,p,o,p,p,f?34:30,B.bF,p,B.q,p,1.02,!0,p,p,p,p,p,D.cZi,p,p),p,p,p),B.M,D.euq],v),B.n,p,B.d,B.e,0,B.j),p),p,0,0,0))
return A.w(p,new A.aL(B.Q,p,B.X,B.u,u,p),B.a1,p,p,D.aKs,p,w,D.fhd,p,p,p,p,p)},
bl2(d){var x,w=null,v=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.w(w,A0.vc,B.h,w,w,B.i9,w,40,w,B.DK,w,w,w,40),t=new A.aa(w,60,A.d2(w,B.t,!1,w,!0,B.u,w,A.d4(),w,w,w,w,w,w,2,A.er(w,new A.cf(4,A.r(999),new A.av(B.f.j(0.15),1,B.B,-1)),w,B.fQ,w,w,w,w,!0,new A.cf(4,A.r(999),new A.av(B.f.j(0.15),1,B.B,-1)),w,w,w,w,w,A1.qw,!0,w,w,w,w,new A.cf(4,A.r(999),O.Xh),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,D.fiU,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.deV(this),w,w,w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,B.l4,!0,B.ah,w,B.b0,w,w,w,w),w)
v=d?B.cM:B.fp
u=d?B.uG:B.yo
x=y.p
return A.w(w,new A.aL(B.Q,w,B.X,B.u,A.a([Y.asa,new A.B(u,d?A.G(A.a([D.bb6,B.ey,new A.aa(520,w,t,w)],x),B.i,w,B.d,B.e,0,w):A.x(A.a([D.epT,B.Z,t],x),B.i,w,B.d,B.e,0,B.j),w)],x),w),B.a1,w,w,new A.u(w,w,w,v,w,B.z5,B.l),w,w,D.flX,w,w,w,w,w)},
bdz(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ag(x,!1).al(A.bo(new C.deI(w,this,d,e,f),new A.fC("/filmes-juridicos/"+d,null),y.z))},
O3(d,e,f){var x,w,v=null,u=this.gaeF()===d,t=u?1.15:1
t=Ac.aEp(new C.deQ(),v,A.an(e,u?B.o:B.f0,v,v,v,28),t)
x=u?B.f:B.ca
x=A.d(f,v,v,v,v,v,A.ae(v,v,x,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
w=u?B.o:B.K
return A.ce(B.bs,new A.B(D.b5G,A.x(A.a([t,X.h_,x,B.ai,A.w(v,v,B.h,v,v,new A.u(w,v,v,A.r(999),v,v,B.l),v,3,v,v,v,v,v,34)],y.p),B.i,v,B.d,B.e,0,B.j),v),B.E,!1,new A.z("filmes-acao-"+d,y.O),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.deR(this,d,e,f),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
azM(d){return new A.dN(new C.deT(d),"Voltar",null)},
aBk(d,e,f,g){var x,w=null,v=e?B.o:B.x,u=A.r(999),t=A.ai(e?B.o:F.eF,1)
if(e)x=B.f
else x=B.ca
return A.ce(w,A.w(w,A.d(d,w,w,w,w,w,A.ae(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.l),w,w,w,w,Al.pc,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bmm(d){return new C.aiT(d,this.IU(d),this.f.k(0,d.a),new C.deW(this,d),null)}}
C.aiT.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cM(0,C.dU0(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.D.j(0.65)
w=A.r(999)
m.push(A.ba(s,A.w(s,A.G(A.a([D.bug,Ak.avc,A.d(B.k.aZ(l,1),s,s,s,s,s,T.mW,s,s,s)],n),B.i,s,B.d,B.F,0,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.l),s,s,s,s,D.b9x,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dAq)
l=t.d
x=l.a
if(x!==D.wl){w=x===D.wm&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.r(999)
m.push(A.ba(w,A.w(s,A.d(C.eo_(x),s,1,B.y,s,s,T.mW,B.I,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.l),s,s,s,s,D.b9J,s,s,s),s,s,8,8,s,s))}x=x===D.wm
if(x&&q.b!=="tv")m.push(A.ba(8,A9.a71(4,B.o,B.o,B.cI,!1,B.k.K(l.b,0,1)),s,s,8,8,s,s))
w=A.d(q.c,s,2,B.y,s,s,Aa.B6,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.ce(s,new A.aa(132,259,A.x(A.a([new A.aa(132,198,new A.aL(B.Q,s,B.X,B.u,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.aa(s,34,w,s),B.cu,new A.aa(s,16,A.d(B.c.a5(v," \xb7 "),s,1,B.y,s,s,D.ecX,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.j),s),B.E,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
grB(){return this.c}}
C.Tu.prototype={
J(){return new C.aPQ()},
cdu(d){return this.f.$1(d)},
cdc(){return this.r.$0()},
grB(){return this.c}}
C.aPQ.prototype={
god(){var x=this.d
return x===$?this.d=this.a.d:x},
gahI(){var x=this.e
return x===$?this.e=this.a.e:x},
a2(){var x,w,v=this
v.a7()
x=$.ajC.h(0,v.a.c.a)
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
return A.b(n.a1("tematica_juridica_obras").ar(0,"*").a8("id",s.a.c.a).ec().aw(0,B.bc),$async$a_U)
case 7:r=e
if(r==null){x=1
break}q=C.emi(r)
$.ajC.n(0,q.a,q)
for(n=A.M($.ajC).i("bn<1>");$.ajC.a>24;){m=new A.bn($.ajC,n).gT(0)
if(!m.t())A.ay(A.d7())
$.ajC.H(0,m.gC(0))}if(s.c!=null)s.l(new C.cbp(s,q))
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
Qn(d){this.l(new C.cbo(this,d))
this.a.cdu(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Document\xe1rio",a0="count",a1=f.f
if(a1===$)a1=f.f=f.a.c
x=A.ad(a2,B.Y,y.l).w.a.a>=1024?56:20
w=a1.w
v=w.length===0
if(!v||a1.r.length!==0)w=G.bsb(D.aCx,new C.cbz(a1),B.b2,e,!1,C.eyx(!v?w:a1.r),e,e)
else w=C.edh(a1,0)
v=A.cM(0,new A.cd(new A.u(e,e,e,e,e,new A.b1(B.aR,B.aU,B.P,A.a([B.D.j(0.15),B.L],y.W),e,e),B.l),B.ax,e,e),e,0,0,0)
u=a1.c
t=A.b5(e,!0,e,A.ce(e,A.w(e,D.bBh,B.h,e,e,new A.u(B.D.j(0.45),e,A.ai(B.f.j(0.2),1),e,e,e,B.ac),e,48,e,e,e,e,e,48),B.E,!1,D.fnC,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbA(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),!1,e,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,e,"Compartilhar "+u,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.S,e)
s=B.D.j(0.45)
r=A.ai(B.f.j(0.2),1)
q=f.gahI()?B.dt:B.ck
p=y.p
r=A.a([new A.aa(1/0,300,w,e),v,new A.B(new A.P(x,16,x,0),A.G(A.a([new A.dN(new C.cbB(a2),"Voltar",e),B.bJ,t,B.ag,A.ce(e,A.w(e,A.an(q,f.gahI()?B.o:B.f,e,e,e,e),B.h,e,e,new A.u(s,e,r,e,e,e,B.ac),e,48,e,e,e,e,e,48),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbF(f),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],p),B.i,e,B.d,B.e,0,e),e)],p)
s=C.dU0(a1,14)
q=A.a([A.d(u,e,e,e,e,e,D.ed2,e,e,e)],p)
w=a1.d
if(w.length!==0&&w!==u)B.c.v(q,A.a([B.aa,A.d(w,e,e,e,e,e,K.j9,e,e,e)],p))
q.push(B.Z)
w=a1.ay
if(B.c.k(w,d))v=d
else v=a1.b==="tv"?"S\xe9rie":"Filme"
v=A.a([f.tr(v)],p)
t=a1.f
if(t.length!==0)v.push(f.tr(t))
if(a1.gdA().length!==0)v.push(f.tr(a1.gdA()))
t=a1.as
if(t>0)v.push(f.tr("\u2605 "+B.k.aZ(t,1)))
for(t=w.length,o=0;o<w.length;w.length===t||(0,A.L)(w),++o){n=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
v.push(A.w(e,A.d(w[o],e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(n,n,n,n),e,e,B.l),e,e,e,e,I.fs,e,e,e))}for(w=a1.ax,t=y.S,w=A.bQ(w,0,A.cu(3,a0,t),A.a5(w).c),n=w.$ti,w=new A.b8(w,w.gD(0),n.i("b8<at.E>")),n=n.i("at.E");w.t();){l=w.d
if(l==null)l=n.a(l)
k=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
v.push(A.w(e,A.d(l,e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(k,k,k,k),e,e,B.l),e,e,e,e,I.fs,e,e,e))}q.push(A.cG(B.aG,v,B.aW,e,8,8))
w=A.G(A.a([new A.aa(104,156,s,e),B.ey,A.a1(A.x(q,B.n,e,B.d,B.e,0,B.j),1)],p),B.n,e,B.d,B.e,0,e)
v=A.a([],p)
for(s=[D.As,D.wm,D.At],q=s.length,o=0;o<q;++o){j=s[o]
n=j===D.At?0:8
i=f.d
if(i===$){i=f.d=f.a.d
h=i}else h=i
l=i.a===j?B.o:B.x
k=new A.ao(16,16)
m=new A.av(h.a===j?B.o:F.eF,1,B.B,-1)
v.push(new A.aR(1,B.O,new A.B(new A.P(0,0,n,0),A.ce(e,A.w(e,A.x(A.a([A.an(C.eQO(j),B.f,e,e,e,22),X.h_,A.d(C.eo_(j),e,e,e,e,e,B.iB,B.I,e,e)],p),B.i,e,B.d,B.e,0,B.j),B.h,e,e,new A.u(l,e,new A.bs(m,m,m,m),new A.aC(k,k,k,k),e,e,B.l),e,e,e,e,O.a21,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbG(f,j),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),e),e))}w=A.a([w,B.cS,A.G(v,B.i,e,B.d,B.e,0,e)],p)
if(f.god().a===D.wm){v=A.a([B.aK,new A.B(B.bi,A.d("Seu progresso",e,e,e,e,e,E.cK,e,e,e),e)],p)
if(a1.b==="tv")v.push(A.G(A.a([A.a1(f.aC7("Temporada",f.god().c,new C.cbH(f)),1),B.U,A.a1(f.aC7("Epis\xf3dio",f.god().d,new C.cbI(f)),1)],p),B.i,e,B.d,B.e,0,e))
else B.c.v(v,A.a([A.afB(B.o,e,F.eF,e,e,1,0,e,new C.cbJ(f),B.k.K(f.god().b,0,1)),A.d(""+B.k.a6(f.god().b*100)+"% assistido",e,e,e,e,e,K.j9,e,e,e)],p))
B.c.v(w,v)}w.push(B.aK)
w.push(new A.B(B.bi,A.d("Sua nota",e,e,e,e,e,E.cK,e,e,e),e))
v=A.a([],p)
for(g=1;g<=5;++g){i=f.d
v.push(A.bd(e,e,e,e,A.an(g<=(i===$?f.d=f.a.d:i).e?R.hX:Ah.jA,B.aq,e,e,e,30),e,e,new C.cbK(f,g),e,e,e,"Dar nota "+g+" de 5",e))}w.push(A.G(v,B.i,e,B.d,B.e,0,e))
v=a1.e
if(v.length!==0)B.c.v(w,A.a([B.a8,new A.B(B.bi,A.d("Sinopse",e,e,e,e,e,E.cK,e,e,e),e),A.d(v,e,e,e,e,e,D.UI,e,e,e)],p))
v=a1.y
if(v.length!==0)B.c.v(w,A.a([B.aK,new A.B(B.bi,A.d("Por que assistir",e,e,e,e,e,E.cK,e,e,e),e),A.d(v,e,4,B.y,e,e,D.UI,e,e,e),B.z,A.b5(e,!0,e,A.ce(e,A.w(e,D.dQ4,B.h,e,e,new A.u(B.o,e,e,A.r(999),e,e,B.l),e,e,e,e,Au.a1w,e,e,e),B.E,!1,D.ffg,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbL(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at),!1,e,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,e,"Ver tudo sobre por que assistir "+u,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.S,e)],p))
v=a1.cy
if(v.length!==0){u=A.a([B.aK,new A.B(B.bi,A.d("O que voc\xea ganha como estudante de Direito",e,e,e,e,e,E.cK,e,e,e),e)],p)
for(s=v.length,o=0;o<v.length;v.length===s||(0,A.L)(v),++o)u.push(new A.B(B.bi,A.G(A.a([D.btW,B.ag,new A.aR(1,B.O,A.d(v[o],e,e,e,e,e,D.ecd,e,e,e),e)],p),B.n,e,B.d,B.e,0,e),e))
B.c.v(w,u)}v=a1.db
if(v.length!==0){u=A.d("Temas para estudar depois",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(q=v.length,o=0;o<v.length;v.length===q||(0,A.L)(v),++o){n=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
s.push(A.w(e,A.d(v[o],e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(n,n,n,n),e,e,B.l),e,e,e,e,I.fs,e,e,e))}B.c.v(w,A.a([B.Z,new A.B(B.bi,u,e),A.cG(B.aG,s,B.aW,e,8,8)],p))}v=a1.x
if(v.length!==0)B.c.v(w,A.a([B.bo,new A.B(B.bi,A.d("Trailer",e,e,e,e,e,E.cK,e,e,e),e),A.ce(e,A.dU(A.r(18),new A.aL(B.v,e,B.X,B.u,A.a([A.i_("https://img.youtube.com/vi/"+v+"/hqdefault.jpg",B.v,960,new C.cbM(),B.b2,!1,210,e,e,e,e,B.cl,1/0),A.w(e,D.bxo,B.h,e,e,B.i9,e,68,e,e,e,e,e,68)],p),e),B.a1,e),B.E,!1,D.fg8,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cbC(f,a1),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],p))
v=a1.fx
u=v.length===0
if(!u||a1.fy.length!==0||a1.id>0||a1.k2>0||a1.go.length!==0||a1.dx.length!==0){s=A.d("Ficha da obra",e,e,e,e,e,E.cK,e,e,e)
q=A.a([],p)
if(!u)q.push(f.tr("Dire\xe7\xe3o: "+v))
v=a1.fy
if(v.length!==0)q.push(f.tr("Classifica\xe7\xe3o: "+v))
v=a1.id
if(v>0)q.push(f.tr(""+v+" temporadas"))
v=a1.k1
if(v>0)q.push(f.tr(""+v+" epis\xf3dios"))
v=a1.k2
if(v>0)q.push(f.tr("Cr\xedtica: "+B.k.aZ(v,0)))
v=a1.go
if(v.length!==0)q.push(f.tr("Lan\xe7amento: "+v))
for(v=a1.dx,u=v.length,o=0;o<v.length;v.length===u||(0,A.L)(v),++o){n=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
q.push(A.w(e,A.d(v[o],e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(n,n,n,n),e,e,B.l),e,e,e,e,I.fs,e,e,e))}B.c.v(w,A.a([B.bo,new A.B(B.bi,s,e),A.cG(B.aG,q,B.aW,e,8,8)],p))}v=a1.fr
if(v.length!==0){u=A.d("Pr\xeamios e indica\xe7\xf5es",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(v=A.bQ(v,0,A.cu(12,a0,t),A.a5(v).c),q=v.$ti,v=new A.b8(v,v.gD(0),q.i("b8<at.E>")),q=q.i("at.E");v.t();){n=v.d
if(n==null)n=q.a(n)
l=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
s.push(A.w(e,A.d(n,e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(l,l,l,l),e,e,B.l),e,e,e,e,I.fs,e,e,e))}B.c.v(w,A.a([B.aK,new A.B(B.bi,u,e),A.cG(B.aG,s,B.aW,e,8,8)],p))}v=a1.dy
if(v.length!==0){u=A.d("Parecidos para continuar",e,e,e,e,e,E.cK,e,e,e)
s=A.a([],p)
for(v=A.bQ(v,0,A.cu(12,a0,t),A.a5(v).c),q=v.$ti,v=new A.b8(v,v.gD(0),q.i("b8<at.E>")),q=q.i("at.E");v.t();){n=v.d
if(n==null)n=q.a(n)
l=new A.ao(999,999)
m=new A.av(F.eF,1,B.B,-1)
s.push(A.w(e,A.d(n,e,e,e,e,e,H.ol,e,e,e),B.h,e,e,new A.u(B.x,e,new A.bs(m,m,m,m),new A.aC(l,l,l,l),e,e,B.l),e,e,e,e,I.fs,e,e,e))}B.c.v(w,A.a([B.aK,new A.B(B.bi,u,e),A.cG(B.aG,s,B.aW,e,8,8)],p))}v=a1.CW
if(v.length!==0)B.c.v(w,A.a([B.aK,new A.B(B.bi,A.d("Elenco",e,e,e,e,e,E.cK,e,e,e),e),new A.aa(e,150,S.h_(!0,180,e,new C.cbD(a1),A.bQ(v,0,A.cu(16,a0,t),A.a5(v).c).gD(0),e,e,B.er,e,B.a9,new C.cbE(),!1),e)],p))
w.push(B.bo)
w.push(f.bL5(a1))
return A.bB(e,B.L,A.by(!0,e,A.a([new A.aL(B.Q,e,B.X,B.u,r,e),new A.B(new A.P(x,4,x,0),A.x(w,B.n,e,B.d,B.e,0,B.j),e)],p),e,e,V.yb,e,e,B.C,!1),e,e,e)},
beS(d){var x=null,w=this.c
w.toString
A.dL(B.K,x,new C.cbn(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
C5(d){return this.bp1(d)},
bp1(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$C5=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.NE(d),$async$C5)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a2(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a0(y.q).f.aQ(D.dYN)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dL(B.K,null,new C.cbr(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$C5)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.V("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a4(o.toLowerCase(),n,"-")+".png"
n=$.t5()
l=A.a([As.T8(new Uint8Array(A.jg(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hD(0,Ag.tP(A.a([m],y.s),l,o,C.ezy(d))),$async$C5)
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C5,w)},
GS(d,e){return this.beC(d,e)},
beC(d,e){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$GS=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jX(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.jj(p,B.ei,null),$async$GS)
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
case 7:case 3:if(!o&&t.c!=null)t.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$GS,w)},
bqY(d){var x=A.eu(d),w=x==null?null:x.i7()
if(w==null)return""
x=new C.cbu()
return A.n(x.$1(A.dK(w)))+"/"+A.n(x.$1(A.d5(w)))+"/"+A.d9(w)},
bL5(d){var x,w,v,u,t,s=this,r=null,q=s.bqY(d.Q),p=A.d("Onde assistir",r,r,r,r,r,E.cK,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bi,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A4.Uy,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ai,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.oi,r,r,r)],n))
p.push(B.a8)
x=o.length
if(x===0)p.push(s.aAD("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.cbv(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.L)(o),++w){v=o[w]
u=v.gacy()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.aAD(t,u,v.c,v.a,new C.cbw(s,v,d)),B.Z],n))}p.push(D.ekC)
return A.x(p,B.n,r,B.d,B.e,0,B.j)},
aAD(d,e,f,g,h){var x=null,w=A.r(18),v=A.r(18),u=A.r(18),t=A.ai(F.eF,1),s=A.r(14),r=f.length===0?D.a56:A.i_(f,B.v,156,new C.cbq(),B.b2,!1,x,x,x,x,"Logo de "+g,B.cl,x),q=y.p
return A.b5(x,!0,x,A.b4(!1,B.H,!0,w,A.aG(!1,v,!0,A.w(x,A.G(A.a([A.w(x,r,B.a1,x,x,new A.u(B.f,x,x,s,x,x,B.l),x,52,x,x,x,x,x,52),B.cd,A.a1(A.x(A.a([A.d(g,x,x,x,x,x,N.dZ,x,x,x),B.cu,A.d(e,x,x,x,x,x,D.e4z,x,x,x)],q),B.n,x,B.d,B.e,0,B.j),1),B.ag,A.x(A.a([D.btM,B.aa,A.d(d,x,x,x,x,x,Ai.fi,B.I,x,x)],q),B.i,x,B.d,B.F,0,B.j)],q),B.i,x,B.d,B.e,0,x),B.h,x,B.KO,new A.u(x,x,t,u,x,x,B.l),x,x,x,x,B.hw,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.x,0,x,x,x,x,x,B.T),!1,x,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.S,x)},
tr(d){var x=null,w=A.r(999),v=A.ai(F.eF,1)
return A.w(x,A.d(d,x,x,x,x,x,H.ol,x,x,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.l),x,x,x,x,I.fs,x,x,x)},
aC7(d,e,f){var x=null,w=A.r(16),v=A.ai(F.eF,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,L.oi,x,x,x),A.d(""+e,x,x,x,x,x,M.fE,x,x,x)],u),B.n,x,B.d,B.e,0,B.j),s=A.bd(x,x,x,x,D.but,x,x,new C.cbs(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.cbt(f,e):x
return A.w(x,A.G(A.a([t,A.x(A.a([s,A.bd(x,x,x,x,D.bvZ,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.i,x,B.d,B.e,0,B.j)],u),B.i,x,B.ew,B.e,0,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.l),x,x,x,x,B.hv,x,x,x)}}
C.a3A.prototype={
A(d){var x=null,w=A.r(24),v=A.fp(new C.cIF(),A.dU(A.r(18),A.e97(new Uint8Array(A.jg(this.d)),B.v,x,x,B.b4,B.cT,x,x,x),B.a1,x),B.kA,B.nF,x,x,new A.aN(0,1,y._),y.i),u=B.f.j(0.06),t=A.r(14),s=y.p
return A.w(x,A.ck(!0,A.dp(A.x(A.a([D.ehb,B.aa,D.eoa,B.a8,v,B.a8,A.w(x,A.d(C.ezy(this.c),x,x,x,x,x,D.e5K,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.l),x,x,x,x,B.bf,x,x,x),B.a8,A.G(A.a([A.a1(A.f2(An.on,x,new C.cIG(d),x),1),B.ag,A.a1(A.cF(A3.ayQ,D.fhe,new C.cIH(d),A.c7(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.i,x,B.d,B.e,0,x)],s),B.as,x,B.d,B.F,0,B.j),x,B.E,x,x,x,x,!1,B.C),B.W,!1),B.h,x,x,new A.u(B.qs,x,x,w,x,x,B.l),x,x,D.fkE,B.bf,Ar.pd,x,x,x)},
grB(){return this.c}}
var z=a.updateTypes(["C(h1)","c(vp)","C(zj)","zj()","p(h1,h1)","p(vp,vp)","c(DQ)","S<c,@>(DQ)","S<c,@>(vp)","C(h1,K<c>)","c(+(c,K<h1>))","C(+(c,K<h1>))","b2<c,pg>(c,@)","S<c,@>(h1)","pg()","b2<c,S<c,@>>(c,pg)","Tu(A)","~(pg)","a3A(A)","h1(S<c,@>)"])
C.dSY.prototype={
$1(d){return J.a0(d)},
$S:26}
C.dSZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dUu.prototype={
$2(d,e){var x,w,v,u,t,s=A.eq()
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.o2(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.aml.h(0,C.o2(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cF(C.e39(u==null?x.h(d,"logo"):u,!1),A.V("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sfd(new C.vp(v,w,u,C.b6p(t==null?x.h(d,"web_url"):t),C.b6p(x.h(d,"android_url")),C.b6p(x.h(d,"ios_url"))))}else{v=C.o2(d)
if(v.length===0)return
s.sfd(new C.vp(v,e,"","","",""))}if(this.a.E(0,s.bs().a.toLowerCase()+"|"+s.bs().b))this.b.push(s.bs())},
$S:284}
C.dUw.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.af(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dr(d),x=x.gT(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.p(J.a0(u))
if(u==null)u=""
t=D.aml.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.af(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:21}
C.dUv.prototype={
$2(d,e){var x,w,v=D.amA.h(0,d.b)
if(v==null)v=9
x=D.amA.h(0,e.b)
w=B.m.ad(v,x==null?9:x)
return w!==0?w:B.b.ad(d.a,e.a)},
$S:z+5}
C.bAv.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.bAw.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bAx.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.buA.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.buB.prototype={
$0(){return D.wl},
$S:z+3}
C.e5Y.prototype={
$1(d){return d.a},
$S:z+1}
C.dSk.prototype={
$2(d,e){var x
this.a.U(0,this.b.bs())
x=this.c
if((x.a.a&30)===0)x.cV(0,d.gl6(d))},
$S:185}
C.dSl.prototype={
$2(d,e){var x
this.a.U(0,this.b.bs())
x=this.c
if((x.a.a&30)===0)x.cV(0,null)},
$S:79}
C.dSm.prototype={
$0(){return null},
$S:12}
C.e0c.prototype={
$1(d){return d.a},
$S:z+1}
C.e56.prototype={
$2(d,e){return B.c.aO(e,B.b.gdW((B.c.a5(d.ay," ")+" "+B.c.a5(d.ax," ")).toLowerCase()))},
$S:z+9}
C.e4W.prototype={
$1(d){return d.as>0},
$S:z+0}
C.e4X.prototype={
$2(d,e){var x=B.k.ad(e.as,d.as)
return x!==0?x:B.b.ad(e.f,d.f)},
$S:z+4}
C.e4Y.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.e4Z.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.e5_.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.e50.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.e51.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.e52.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.e53.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.e54.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.e55.prototype={
$1(d){return J.bT(d.b)},
$S:z+11}
C.dfk.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Jf()},
$S:4}
C.dfb.prototype={
$1(d){++this.a.a},
$S:24}
C.dfc.prototype={
$1(d){},
$S:13}
C.deN.prototype={
$2(d,e){return new A.b2(d,C.eMq(J.cK(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.deO.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.deP.prototype={
$0(){},
$S:0}
C.deX.prototype={
$2(d,e){return this.a.a1("tematica_juridica_obras").ar(0,"id,tipo,titulo,titulo_original,sinopse,ano,nota,duracao_min,poster_url,backdrop_url,trailer_youtube_id,generos,categorias_juridicas,porque_assistir,diretor,classificacao_indicativa,temporadas,episodios").bh(0,"id",!0).cP(d,e).aw(0,B.bc)},
$S:109}
C.deY.prototype={
$2(d,e){return this.a.a1("tematica_juridica_obras").ar(0,"*").bh(0,"id",!0).cP(d,e).aw(0,B.bc)},
$S:109}
C.deZ.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.df_.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.df0.prototype={
$0(){this.a.d=C.exP(this.b)},
$S:0}
C.df4.prototype={
$2(d,e){return A.ha(new C.df5(this.a,d,e,this.b),null,1000)},
$S:1515}
C.df5.prototype={
$2(d,e){var x=this
return x.a.a1(x.b).ar(0,x.c).a8("user_id",x.d).bh(0,"obra_id",!0).cP(d,e)},
$S:29}
C.df6.prototype={
$2(d,e){return A.a([],y.t)},
$S:1516}
C.df7.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.a,e=y.N,d=A.cs(f.f,e)
for(r=J.af(i.b),q=y.f;r.t();){x=r.gC(r)
J.b9(d,A.n(J.t(q.a(x),h)))}f.f=d
for(d=J.af(i.c),r=y.z;d.t();){w=d.gC(d)
v=J.cK(w,e,r)
p=J.t(v,h)
o=p==null?g:B.b.p(J.a0(p))
u=o==null?"":o
if(J.al(u)===0)continue
p=f.e
n=B.c.eW(D.aaZ,new C.df1(v),new C.df2())
m=A.c8(J.t(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c8(J.t(v,"temporada"))
l=l==null?g:B.k.ab(l)
if(l==null)l=1
k=A.c8(J.t(v,"episodio"))
k=k==null?g:B.k.ab(k)
if(k==null)k=1
j=A.c8(J.t(v,"minha_nota"))
j=j==null?g:B.k.ab(j)
if(j==null)j=0
p.n(0,u,new C.pg(n,m,l,k,j))}for(d=J.af(i.d);d.t();){t=d.gC(d)
s=A.n(J.t(q.a(t),h))
f.e.bj(0,s,new C.df3())}},
$S:0}
C.df1.prototype={
$1(d){return d.b===C.o2(this.a.h(0,"status"))},
$S:z+2}
C.df2.prototype={
$0(){return D.wl},
$S:z+3}
C.df3.prototype={
$0(){return D.d95},
$S:z+14}
C.dfd.prototype={
$2(d,e){return new A.b2(d,e.aJ(),y.Y)},
$S:z+15}
C.df8.prototype={
$0(){var x=this.a,w=A.c9(x.e,y.N,y.G)
w.n(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.deS.prototype={
$0(){var x,w=this.a,v=A.cs(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.df9.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.IU(d)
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
C.deM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Id(this.b)},
$S:4}
C.deL.prototype={
$1(d){var x=this.b,w=this.a
return new C.Tu(x,w.IU(x),w.f.k(0,x.a),new C.deJ(w,x),new C.deK(w,x),null)},
$S:z+16}
C.deJ.prototype={
$1(d){return this.a.Cc(this.b,d)},
$S:z+17}
C.deK.prototype={
$0(){return this.a.Ie(this.b)},
$S:0}
C.dfi.prototype={
$0(){var x=this.a
return x.l(new C.dfh(x,this.b))},
$S:0}
C.dfh.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.dfj.prototype={
$0(){var x=this.a
return x.l(new C.dfg(x,this.b))},
$S:0}
C.dfg.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.dff.prototype={
$2(d,e){return B.U},
$S:11}
C.dfe.prototype={
$2(d,e){return this.a.bmm(J.t(this.b,e))},
$S:28}
C.dfa.prototype={
$3(d,e,f){return D.b_v},
$S:75}
C.deV.prototype={
$1(d){var x=this.a
return x.l(new C.deU(x,d))},
$S:2}
C.deU.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.deI.prototype={
$1(d){var x=this
return new A.lD(new C.deH(x.a,x.b,x.c,x.d,x.e),null)},
$S:81}
C.deH.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ad(d,B.Y,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.p(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aIW(i),g=A.a5(h).i("X<1>"),f=A.I(new A.X(h,new C.deD(k),g),g.i("N.E"))
if(i==="assistindo")B.c.bi(f,new C.deE(j))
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
w=j.azM(d)
v=A.an(o.d,B.o,n,n,n,26)
u=A.a1(A.d(o.e,n,n,n,n,n,M.fE,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.P(m,0,m,0),A.x(A.a([A.G(A.a([w,B.U,v,B.ag,u,A.d(""+t+" "+s,n,n,n,n,n,Ab.V7,n,n,n)],r),B.i,n,B.d,B.e,0,n),B.M,A.d(h,n,n,n,n,n,Am.ayr,n,n,n),B.a8,A.d2(n,B.t,!1,n,!0,B.u,n,A.d4(),n,n,n,n,n,n,2,A.er(n,new A.cf(4,A.r(999),B.A),n,At.ef,n,n,n,n,!0,n,n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.j9,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.buA,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.deF(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b0,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.j),n)],r)
if(f.length===0){j=A.r(20)
l.push(new A.B(new A.P(m,20,m,0),A.w(n,A.x(A.a([D.a4I,B.Z,A.d(g,n,n,n,n,n,P.AY,B.I,n,n)],r),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.u(B.x,n,n,j,n,n,B.l),n,n,n,n,B.mk,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.ezj(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.L)(h),++q){p=h[q]
l.push(j.amb(p.a,p.b,m))}else l.push(new A.B(new A.P(m,20,m,0),A.db(new C.deG(j,f,d,e)),n))
return A.bB(n,B.L,A.ck(!0,A.by(!0,n,l,n,n,D.b5O,n,n,B.C,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:572}
C.deD.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.deE.prototype={
$2(d,e){var x=this.a,w=B.k.ad(x.IU(e).b,x.IU(d).b)
return w!==0?w:B.b.ad(d.c,e.c)},
$S:z+4}
C.deF.prototype={
$1(d){return this.b.$1(new C.deC(this.a,d))},
$S:2}
C.deC.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.deG.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.p7(w,B.E,new A.la(B.m.K(B.k.dl(e.b/144),2,6),16,12,0.5096525096525096,w),new C.deB(x.a,v,x.c,x.d),v.length,w,w,B.d9,!0)},
$S:159}
C.deB.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return new A.cT(B.b1,B.aN,B.h,new C.aiT(v,u.IU(v),u.f.k(0,w[e].a),new C.deA(u,w,e,x.c,x.d),null),null)},
$S:1517}
C.deA.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Id(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.dez())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.dez.prototype={
$0(){},
$S:0}
C.deR.prototype={
$0(){var x=this
return x.a.bdz(x.b,x.c,x.d)},
$S:0}
C.deQ.prototype={
$3(d,e,f){return A.eQ(B.v,f,null,e,null,null)},
$C:"$3",
$R:3,
$S:51}
C.deT.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.deW.prototype={
$0(){return this.a.Id(this.b)},
$S:0}
C.dU2.prototype={
$4(d,e,f,g){if(g)return e
return A.pR(e,B.ce,B.Dj,f==null?0:1)},
$C:"$4",
$R:4,
$S:1518}
C.dU1.prototype={
$3(d,e,f){return B.i_},
$S:66}
C.cbp.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cbo.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbz.prototype={
$3(d,e,f){return C.dU0(this.a,0)},
$S:114}
C.cbB.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cbA.prototype={
$0(){return this.a.C5(this.b)},
$S:0}
C.cbF.prototype={
$0(){var x=this.a
x.l(new C.cby(x))
x.a.cdc()},
$S:0}
C.cby.prototype={
$0(){var x=this.a
return x.e=!x.gahI()},
$S:0}
C.cbG.prototype={
$0(){var x=this.a,w=x.god(),v=this.b,u=x.god().a===v?D.wl:v
return x.Qn(w.c4Q(v===D.At?1:x.god().b,u))},
$S:0}
C.cbH.prototype={
$1(d){var x=this.a
return x.Qn(x.god().c4i(d))},
$S:27}
C.cbI.prototype={
$1(d){var x=this.a
return x.Qn(x.god().c3q(d))},
$S:27}
C.cbJ.prototype={
$1(d){var x=this.a
return x.Qn(x.god().c4c(d))},
$S:49}
C.cbK.prototype={
$0(){var x=this.a,w=x.god(),v=this.b
return x.Qn(w.c44(x.god().e===v?0:v))},
$S:0}
C.cbL.prototype={
$0(){return this.a.beS(this.b)},
$S:0}
C.cbC.prototype={
$0(){return this.a.GS("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.cbM.prototype={
$3(d,e,f){var x=null
return A.w(x,x,B.h,B.x,x,x,x,210,x,x,x,x,x,x)},
$S:47}
C.cbE.prototype={
$2(d,e){return B.cd},
$S:11}
C.cbD.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ai(F.eF,1),t=w.c
t=t.length===0?D.a4U:A.i_(t,B.v,216,new C.cbx(),B.b2,!1,x,x,x,x,"Foto de "+v,B.cl,x)
u=A.a([A.w(x,t,B.a1,x,x,new A.u(B.x,x,u,x,x,x,B.ac),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.y,x,x,A2.Vk,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.y,x,x,D.e3U,B.I,x,x))
return new A.aa(92,x,A.x(u,B.i,x,B.d,B.e,0,B.j),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.cbx.prototype={
$3(d,e,f){return D.a4U},
$S:132}
C.cbn.prototype={
$1(d){return A.XE(new C.cbm(this.a,this.b,d),!1,0.82,null,0.96,0.45)},
$S:208}
C.cbm.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aO(A.w(r,r,B.h,r,r,new A.u(F.eF,r,r,A.r(999),r,r,B.l),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dU0(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.ead,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gdA().length!==0)x.push(o.gdA())
w=o.as
if(w>0)x.push("Nota "+B.k.aZ(w,1))
w=y.p
x=A.a([p,B.bx,A.G(A.a([new A.aa(64,96,n,r),B.cd,A.a1(A.x(A.a([l,B.ai,A.d(B.c.a5(x," \xb7 "),r,r,r,r,r,K.j9,r,r,r)],w),B.n,r,B.d,B.e,0,B.j),1),A.bd(r,r,r,r,Aj.ev,r,D.flK,new C.cbj(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r),B.cS,new A.B(B.bi,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,E.cK,r,r,r),r),A.d(o.y,r,r,r,r,r,D.eea,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.cS,new A.B(B.bi,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,E.cK,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.L)(p),++v)n.push(new A.B(B.ch,A.G(A.a([D.bvI,B.ag,new A.aR(1,B.O,A.d(p[v],r,r,r,r,r,D.e96,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,E.cK,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.L)(p),++v){t=new A.ao(999,999)
s=new A.av(F.eF,1,B.B,-1)
l.push(A.w(r,A.d(p[v],r,r,r,r,r,H.ol,r,r,r),B.h,r,r,new A.u(B.x,r,new A.bs(s,s,s,s),new A.aC(t,t,t,t),r,r,B.l),r,r,r,r,I.fs,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bi,n,r),A.cG(B.aG,l,B.aW,r,8,8),B.Z,D.evC],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.cS,new A.B(B.bi,A.d("Sinopse",r,r,r,r,r,E.cK,r,r,r),r),A.d(p,r,r,r,r,r,D.e8l,r,r,r)],w))
x.push(B.cS)
x.push(new A.B(B.bi,A.d("Onde assistir",r,r,r,r,r,E.cK,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.ab(p,new C.cbk(),A.a5(p).i("ab<1,c>")).a5(0," \xb7 "),r,r,r,r,r,D.UI,r,r,r))
x.push(B.cS)
p=A.r(18)
x.push(A.w(r,D.ejO,B.h,r,r,new A.u(B.x,r,A.ai(F.eF,1),p,r,r,B.l),r,r,r,r,B.af,r,r,r))
x.push(B.aK)
x.push(A.b5(r,!0,r,A.ce(r,A.w(r,D.dQj,B.h,r,r,new A.u(B.o,r,r,A.r(999),r,r,B.l),r,r,r,r,B.ig,r,r,r),B.E,!1,D.fdU,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.cbl(this.a,o),r,r,r,r,r,r,r,r,r,r,r,!1,B.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.S,r))
return A.w(r,A.by(!0,r,x,e,r,D.b8E,r,r,B.C,!1),B.h,r,r,D.aLU,r,r,D.fjD,r,r,r,r,r)},
$S:624}
C.cbj.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
C.cbk.prototype={
$1(d){return d.a+" ("+d.gacy().toLowerCase()+")"},
$S:z+1}
C.cbl.prototype={
$0(){return this.a.C5(this.b)},
$S:0}
C.cbr.prototype={
$1(d){return new C.a3A(this.b,this.a.a,null)},
$S:z+18}
C.cbu.prototype={
$1(d){return B.b.aV(B.m.q(d),2,"0")},
$S:33}
C.cbv.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hU(1,B.b.p(x.c),B.aX,!0)
return this.a.GS(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.cbw.prototype={
$0(){var x=this.b,w=this.c
return this.a.GS(x.cbm(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.cbq.prototype={
$3(d,e,f){return D.a56},
$S:132}
C.cbs.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.cbt.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cIF.prototype={
$3(d,e,f){var x=null,w=B.k.K(e,0,1)
return A.fj(A.f0(A.eQ(B.v,f,x,0.92+0.08*e,x,x),new A.q(0,36*(1-e))),x,w)},
$S:90}
C.cIG.prototype={
$0(){A.ag(this.a,!1).aK(!1)
return null},
$S:0}
C.cIH.prototype={
$0(){A.ag(this.a,!1).aK(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ewZ","eNy",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bD,[C.dSY,C.dSZ,C.dUw,C.bAv,C.bAw,C.bAx,C.buA,C.e5Y,C.e0c,C.e4W,C.e4Y,C.e4Z,C.e5_,C.e50,C.e51,C.e52,C.e53,C.e54,C.e55,C.dfk,C.dfb,C.dfc,C.deO,C.deZ,C.df_,C.df1,C.df9,C.deM,C.deL,C.deJ,C.dfa,C.deV,C.deI,C.deD,C.deF,C.deQ,C.dU2,C.dU1,C.cbz,C.cbH,C.cbI,C.cbJ,C.cbM,C.cbx,C.cbn,C.cbk,C.cbr,C.cbu,C.cbq,C.cIF])
x(A.T,[C.vp,C.DQ,C.h1,C.pg])
x(A.cn,[C.dUu,C.dUv,C.dSk,C.dSl,C.e56,C.e4X,C.deN,C.deX,C.deY,C.df4,C.df5,C.df6,C.dfd,C.dff,C.dfe,C.deH,C.deE,C.deG,C.deB,C.cbE,C.cbD,C.cbm])
w(C.zj,A.eR)
x(A.c3,[C.buB,C.dSm,C.deP,C.df0,C.df7,C.df2,C.df3,C.df8,C.deS,C.deK,C.dfi,C.dfh,C.dfj,C.dfg,C.deU,C.deC,C.deA,C.dez,C.deR,C.deT,C.deW,C.cbp,C.cbo,C.cbB,C.cbA,C.cbF,C.cby,C.cbG,C.cbK,C.cbL,C.cbC,C.cbj,C.cbl,C.cbv,C.cbw,C.cbs,C.cbt,C.cIG,C.cIH])
x(A.R,[C.Lu,C.Tu])
x(A.Z,[C.b1l,C.aPQ])
x(A.U,[C.aiT,C.a3A])})()
A.bm(b.typeUniverse,JSON.parse('{"Tu":{"R":[],"h":[]},"a3A":{"U":[],"h":[]},"Lu":{"R":[],"h":[]},"b1l":{"Z":["Lu"]},"aiT":{"U":[],"h":[]},"aPQ":{"Z":["Tu"]}}'))
var y=(function rtii(){var x=A.D
return{w:x("a6<c,c>"),V:x("o<DQ>"),W:x("o<F>"),M:x("o<a3<K<S<c,@>>>>"),T:x("o<a3<bv>>"),Q:x("o<a3<~>>"),t:x("o<S<c,@>>"),Z:x("o<h1>"),X:x("o<+(c,K<h1>)>"),y:x("o<vp>"),s:x("o<c>"),p:x("o<h>"),r:x("o<qF>"),D:x("K<S<c,@>>"),j:x("K<@>"),L:x("K<p>"),I:x("b2<c,pg>"),Y:x("b2<c,S<c,@>>"),P:x("S<c,@>"),f:x("S<@,@>"),E:x("ab<+(c,K<h1>),c>"),G:x("pg"),l:x("de"),b:x("bv"),K:x("T"),d:x("h1"),N:x("c"),m:x("id<c>"),_:x("aN<O>"),O:x("z<c>"),c:x("X<+(c,K<h1>)>"),a:x("bK<on?>"),J:x("b0<on?>"),q:x("fE"),v:x("C"),i:x("O"),z:x("@"),S:x("p"),n:x("on?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCx=new A.ez(0,-0.25)
D.WH=new A.ez(0.55,-0.25)
D.aKs=new A.u(Aq.xL,null,null,B.fp,A7.vi,null,B.l)
D.aLU=new A.u(B.x,null,null,B.jV,null,null,B.l)
D.aTP=new A.F(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aTR=new A.F(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aTT=new A.F(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aVf=new A.F(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aVr=new A.F(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aVt=new A.F(1,0.07450980392156863,0.3058823529411765,0.2901960784313726,B.p)
D.aZc=new A.F(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aVz=new A.F(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.b_v=new A.ft(D.aVz,!0,null,null)
D.a4I=new A.a9(B.EI,40,B.ca,null,null,null)
D.eii=new A.H("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.AY,B.I,null,null,null,null,null,null,null)
D.cGn=x([D.a4I,B.Z,D.eii],y.p)
D.b_K=new A.eg(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cGn,null)
D.b5G=new A.P(0,0,22,0)
D.b5O=new A.P(0,12,0,48)
D.b8E=new A.P(22,12,22,40)
D.b9x=new A.P(7,4,7,4)
D.b9J=new A.P(8,5,8,5)
D.ewL=new A.H("Filmes, em segundos",null,N.dZ,null,null,null,B.y,null,2,null,null)
D.etJ=new A.H("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Vm,null,null,null,B.y,null,2,null,null)
D.cCf=x([D.ewL,B.aP,D.etJ],y.p)
D.b_P=new A.eg(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cCf,null)
D.bb6=new A.aR(1,B.O,D.b_P,null)
D.btM=new A.a9(Af.hy,20,B.f,null,null,null)
D.btW=new A.a9(B.dU,20,B.o,null,null,null)
D.bug=new A.a9(R.hX,13,B.aq,null,null,null)
D.but=new A.a9(Av.nM,null,B.f,null,null,null)
D.buA=new A.a9(B.cW,20,B.ca,null,null,null)
D.bvI=new A.a9(B.dU,21,B.o,null,null,null)
D.bvZ=new A.a9(A_.OM,null,B.f,null,null,null)
D.a4U=new A.a9(B.k6,34,B.ca,null,null,null)
D.bxo=new A.a9(B.du,38,B.f,null,null,null)
D.brU=new A.ah(61807,"MaterialIcons",!1)
D.a56=new A.a9(D.brU,28,B.o,null,null,null)
D.aZV=new A.F(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.byk=new A.a9(B.cb,22,D.aZV,null,null,null)
D.bBh=new A.a9(U.mt,null,B.f,null,null,null)
D.ccZ=x(["Android","Apple","Web"],y.s)
D.wl=new C.zj(0,"nenhum")
D.As=new C.zj(1,"quero")
D.wm=new C.zj(2,"assistindo")
D.At=new C.zj(3,"visto")
D.aaZ=x([D.wl,D.As,D.wm,D.At],A.D("o<zj>"))
D.a9X=x(["Tribunal do J\xfari"],y.s)
D.hf=x([],y.V)
D.hD=x([],y.y)
D.di3=new C.h1("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a9X,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caf=x(["Direito Militar"],y.s)
D.di9=new C.h1("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.caf,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctN=x(["Direito Ambiental"],y.s)
D.dic=new C.h1("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.ctN,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Rd=x(["Direitos Humanos"],y.s)
D.di4=new C.h1("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.Rd,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Q_=x(["Advocacia"],y.s)
D.dhZ=new C.h1("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.Q_,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di_=new C.h1("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.Q_,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caE=x(["Crime Organizado"],y.s)
D.di6=new C.h1("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.caE,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.did=new C.h1("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.Q_,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dib=new C.h1("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.Rd,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di8=new C.h1("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a9X,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di0=new C.h1("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,Z.FT,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.di2=new C.h1("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,Z.FT,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ciF=x(["Responsabilidade Civil"],y.s)
D.di5=new C.h1("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.ciF,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.csC=x(["Direito Empresarial"],y.s)
D.dia=new C.h1("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.csC,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.caJ=x(["Direito Financeiro"],y.s)
D.di1=new C.h1("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.caJ,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ctt=x(["Sistema Prisional"],y.s)
D.di7=new C.h1("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.ctt,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cq0=x(["Seguran\xe7a P\xfablica"],y.s)
D.dhY=new C.h1("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.cq0,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.dhX=new C.h1("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.Rd,B.t,D.hf,D.hD,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qm=x([D.di3,D.di9,D.dic,D.di4,D.dhZ,D.di_,D.di6,D.did,D.dib,D.di8,D.di0,D.di2,D.di5,D.dia,D.di1,D.di7,D.dhY,D.dhX],y.Z)
D.dGn=new A.W("filmes","Filmes")
D.dEb=new A.W("series","S\xe9ries")
D.dHO=new A.W("docs","Document\xe1rios")
D.cvX=x([A5.t3,D.dGn,D.dEb,D.dHO],A.D("o<+(c,c)>"))
D.aVq=new A.F(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dUA=new A.eW(D.aVq,B.G,14)
D.cZi=x([D.dUA],A.D("o<eW>"))
D.dgV={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.aml=new A.a6(D.dgV,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.dgS={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.amA=new A.a6(D.dgS,[0,1,2,3,4],A.D("a6<c,p>"))
D.S6={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d8F=new A.a6(D.S6,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d8G=new A.a6(D.S6,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cin=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.cl7=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dJY=new A.aK("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cin,D.cl7)
D.cgn=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cIr=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dLk=new A.aK("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.cgn,D.cIr)
D.coH=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.cdh=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dJl=new A.aK("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.coH,D.cdh)
D.cOP=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cvP=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dKS=new A.aK("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cOP,D.cvP)
D.cwO=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.cfs=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dJi=new A.aK("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cwO,D.cfs)
D.cgW=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cOO=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dK3=new A.aK("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.cgW,D.cOO)
D.cpu=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.cm6=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dLA=new A.aK("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cpu,D.cm6)
D.czW=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cEW=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dM5=new A.aK("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.czW,D.cEW)
D.cYV=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cGU=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dKM=new A.aK("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cYV,D.cGU)
D.cQE=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.cds=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dLr=new A.aK("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cQE,D.cds)
D.cf4=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.cgf=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dJk=new A.aK("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.cf4,D.cgf)
D.csF=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cSK=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dL0=new A.aK("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.csF,D.cSK)
D.cfK=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.chb=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dKG=new A.aK("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.cfK,D.chb)
D.c6P=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cjP=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dKg=new A.aK("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c6P,D.cjP)
D.cYZ=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c9L=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dK9=new A.aK("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cYZ,D.c9L)
D.cOT=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.cf1=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dJ7=new A.aK("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cOT,D.cf1)
D.cpQ=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.ctm=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dKs=new A.aK("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cpQ,D.ctm)
D.coO=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.cki=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dJO=new A.aK("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.coO,D.cki)
D.d8H=new A.a6(D.S6,[D.dJY,D.dLk,D.dJl,D.dKS,D.dJi,D.dK3,D.dLA,D.dM5,D.dKM,D.dLr,D.dJk,D.dL0,D.dKG,D.dKg,D.dK9,D.dJ7,D.dKs,D.dJO],A.D("a6<c,+(c,K<c>,K<c>)>"))
D.d95=new C.pg(D.As,0,1,1,0)
D.d96=new C.pg(D.wl,0,1,1,0)
D.dif=new A.q(0,1350)
D.aNh=new A.pW(!1,!1,B.o,!1,90,!0,!0,null)
D.dOG=new A.da(D.aNh,null)
D.dAc=new A.dA(0,0,0,0,null,null,D.dOG,null)
D.btS=new A.a9(B.dt,20,B.o,null,null,null)
D.dAq=new A.dA(null,8,8,null,null,null,D.btS,null)
D.cbi=x([B.qB,B.ku,B.oP],y.W)
D.c3S=new A.b1(B.a2,B.aE,B.P,D.cbi,B.zo,null)
D.aKE=new A.u(null,null,null,null,null,D.c3S,B.l)
D.b3c=new A.cd(D.aKE,B.ax,null,null)
D.dAz=new A.dA(0,0,0,0,null,null,D.b3c,null)
D.dB9=new A.ao(42,42)
D.dBa=new A.ao(56,56)
D.HT=new A.ac(0,0,1080,1350)
D.dOj=new A.ac(72,1085,1008,1197)
D.atg=new A.ac(72,1222,156,1306)
D.ath=new A.ac(72,150,502,795)
D.byB=new A.a9(Ao.ra,20,B.f,null,null,null)
D.euG=new A.H("Ver tudo",null,Ae.c3,null,null,null,null,null,null,null,null)
D.ckz=x([D.byB,B.N,D.euG],y.p)
D.dQ4=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.ckz,null)
D.bB8=new A.a9(U.mt,20,B.f,null,null,null)
D.esx=new A.H("Compartilhar esta obra",null,N.dZ,null,null,null,null,null,null,null,null)
D.cSv=x([D.bB8,B.ag,D.esx],y.p)
D.dQj=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.cSv,null)
D.deQ={actor:0,actress:1,cast:2,elenco:3}
D.dTn=new A.c1(D.deQ,4,A.D("c1<c>"))
D.evL=new A.H("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dYN=new A.ey(D.evL,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e3U=new A.v(!0,B.ca,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4z=new A.v(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UI=new A.v(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5K=new A.v(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8l=new A.v(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8T=new A.v(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bF,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e96=new A.v(!0,B.f0,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ead=new A.v(!0,B.f,null,"PlayfairDisplay",null,null,24,B.ak,B.bF,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecd=new A.v(!0,B.f0,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecX=new A.v(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed2=new A.v(!0,B.f,null,"PlayfairDisplay",null,null,28,B.ak,B.bF,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eea=new A.v(!0,B.f0,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehb=new A.H("Pr\xe9via do compartilhamento",null,E.cK,null,null,null,null,null,null,null,null)
D.e5o=new A.v(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejO=new A.H("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.e5o,null,null,null,null,null,null,null,null)
D.e6N=new A.v(!0,B.ca,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekC=new A.H("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.e6N,null,null,null,null,null,null,null,null)
D.eoa=new A.H("\xc9 esta imagem que vai para a pessoa.",null,H.V4,null,null,null,null,null,null,null,null)
D.epT=new A.H("Filmes, em segundos",null,Q.V3,B.I,null,null,B.y,null,2,null,null)
D.ecS=new A.v(!0,B.es,null,"PlayfairDisplay",null,null,12.5,null,B.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,Y.Q0,null,null,null)
D.euq=new A.H("Hist\xf3rias que ensinam Direito.",null,D.ecS,null,null,null,B.y,null,1,null,null)
D.e4i=new A.v(!0,B.ca,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.evC=new A.H("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.e4i,null,null,null,null,null,null,null,null)
D.fdU=new A.z("filmes-porque-compartilhar",y.O)
D.ffg=new A.z("filmes-porque-ver-tudo",y.O)
D.ffL=new A.z("filmes-painel-imagem-real",y.O)
D.fg8=new A.z("filmes-trailer",y.O)
D.fhd=new A.z("filmes-painel-padrao-inicio",y.O)
D.fhe=new A.z("previa-compartilhar-confirmar",y.O)
D.fiU=new A.z("filmes-busca",y.O)
D.fjD=new A.z("filmes-porque-folha",y.O)
D.fkE=new A.z("previa-compartilhar-filme",y.O)
D.flK=new A.z("filmes-porque-fechar",y.O)
D.flX=new A.z("filmes-busca-padrao-inicio",y.O)
D.fnC=new A.z("filmes-compartilhar",y.O)})();(function staticFields(){$.ajC=A.J(y.N,y.d)})()};
(a=>{a["hR9liMMn5AG9HOtrnoPG4b8tDk8="]=a.current})($__dart_deferred_initializers__);