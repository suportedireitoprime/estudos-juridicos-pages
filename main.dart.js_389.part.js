((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,G,N,H,T,A4,A5,A6,U,O,A7,V,P,W,I,A8,C={
kg(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
b6_(d){var w
if(typeof d=="number")w=B.k.ab(d)
else{w=A.be(C.kg(d),null)
if(w==null)w=0}return w},
eLT(d){var w,v,u,t,s=C.kg(d.h(0,"id")),r=C.kg(d.h(0,"titulo")),q=C.kg(d.h(0,"numero_processo")),p=C.kg(d.h(0,"conteudo")),o=A.a([],x.s),n=x.g.a(d.h(0,"teses"))
n=J.af(n==null?B.d8:n)
while(n.t()){w=n.gC(n)
v=w==null?null:B.b.p(J.a0(w))
o.push(v==null?"":v)}n=x.U
o=A.I(new A.X(o,new C.btf(),n),n.i("N.E"))
n=C.kg(d.h(0,"tese"))
v=C.kg(d.h(0,"ementa"))
u=C.kg(d.h(0,"descricao"))
t=C.kg(d.h(0,"situacao"))
C.kg(d.h(0,"data_publicacao"))
return new C.Jv(s,r,q,p,o,n,v,u,t,C.kg(d.h(0,"url_origem")))},
eLS(d){var w,v,u,t,s=C.kg(d.h(0,"codigo")),r=C.kg(d.h(0,"label")),q=C.kg(d.h(0,"tribunal")),p=A.a([],x.G),o=x.g.a(d.h(0,"itens"))
o=J.af(o==null?B.d8:o)
w=x.f
v=x.N
u=x.z
while(o.t()){t=o.gC(o)
if(w.b(t))p.push(C.eLT(J.cK(t,v,u)))}return new C.wx(s,r,q,p)},
eOa(d){return C.emF(d)},
emF(d){var w,v,u,t,s,r=J.Q(d),q=C.kg(r.h(d,"id"))
C.kg(r.h(d,"tribunal"))
w=C.kg(r.h(d,"ramo"))
v=C.kg(r.h(d,"assunto"))
u=C.kg(r.h(d,"titulo"))
t=C.kg(r.h(d,"slug"))
s=C.kg(r.h(d,"query_url"))
C.b6_(r.h(d,"ordem"))
return new C.ve(q,w,v,u,t,s)},
eSR(d){var w,v,u,t=J.Q(d)
C.kg(t.h(d,"id"))
C.kg(t.h(d,"tribunal"))
w=C.b6_(t.h(d,"edicao"))
v=C.kg(t.h(d,"titulo"))
u=C.kg(t.h(d,"ramo"))
C.kg(t.h(d,"data_publicacao"))
return new C.Gx(w,v,u,C.b6_(t.h(d,"total_teses")))},
eSS(d){var w=J.Q(d)
C.kg(w.h(d,"id"))
C.b6_(w.h(d,"edicao"))
return new C.Gy(C.b6_(w.h(d,"numero")),C.kg(w.h(d,"tese")),C.kg(w.h(d,"julgados")))},
ey0(d){var w,v,u,t,s,r,q,p
if(d.length===0)return""
if(!B.b.k(d,"_")){w=A.V("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
w=w.b.test(d)}else w=!1
if(w)return d
w=x.s
v=x.U
u=A.I(new A.X(A.a(d.split("_"),w),new C.e30(),v),v.i("N.E"))
if(u.length===0)return d
t=new C.e31()
s=new C.e32()
r=A.a([],w)
for(q=0;q<u.length;++q){p=u[q]
if(t.$1(p)&&q===0)r.push(p)
else if(D.dTV.k(0,p.toLowerCase()))r.push(p.toLowerCase())
else r.push(s.$1(p))}if(t.$1(B.c.gM(r))&&r.length>1)return B.c.gM(r)+", "+A.bQ(r,1,null,x.N).a5(0," ")
return B.c.a5(r," ")},
b6K(d,e,f){var w=A.hU(1,B.b.p('"art. '+f+'" '+e),B.aX,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+w+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+w
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+w}},
f3G(d){var w,v,u,t,s,r,q,p=A.J(x.N,x.Q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.L)(d),++v){u=d[v]
J.b9(p.bj(0,u.c,new C.dW1()),u)}w=p.$ti.i("bn<1>")
t=A.I(new A.bn(p,w),w.i("N.E"))
B.c.er(t)
w=A.a([],x.D)
for(s=t.length,v=0;v<t.length;t.length===s||(0,A.L)(t),++v){r=t[v]
q=p.h(0,r)
q.toString
w.push(new A.W(r,q))}return w},
ezp(d){return B.b.p(A.hb(d,A.V("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.e5k(),null))},
ezi(d){var w,v,u,t,s,r,q,p=d.Q
p=p.length!==0?p:d.w
w=B.b.p(p)
p=x.N
v=A.a7(["ementa","","tema","","tese",""],p,p)
if(w.length===0)return v
for(p=A.V("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).hg(0,w),p=new A.o0(p.a,p.b,p.c),u=x.F,t=!1;p.t();t=!0){s=p.d
r=(s==null?u.a(s):s).b
q=r[1].toLowerCase()
r=r[2]
r.toString
v.n(0,q,C.ezp(r))}if(!t)v.n(0,"ementa",C.ezp(w))
return v},
fer(d){var w,v,u,t,s=null,r=B.b.dw(d,A.V("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),q=A.a([],x.n)
for(w=r.length,v=0;v<r.length;r.length===w||(0,A.L)(r),++v){u=r[v]
if(B.b.R(u,"**")&&B.b.cU(u,"**")&&u.length>4){t=B.b.Z(u,2,u.length-2)
q.push(new A.bq(t,s,s,B.a4,s,s,s,s,s,s,D.eeO))}else if(u.length!==0)q.push(new A.bq(u,s,s,B.a4,s,s,s,s,s,s,s))}return A.eP(A.bE(q,s,s,s,s,s,s,s,s,s,s),s,s,s,A.ae(s,s,B.f.j(0.9),s,s,s,s,s,s,s,s,12.5,s,s,s,s,1.6,!0,s,s,s,s,s,s,s,s),s)},
faG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e3G(),j=new C.e3H(),i=A.a([new A.W(e,16),D.dBZ],x.m)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.L)(d),++v){u=d[v]
t=B.b.p(u.b)
if(t.length===0)continue
i.push(new A.W(u.a.toUpperCase(),11))
for(u=j.$2(t,92),t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s)i.push(new A.W(u[s],11))
i.push(D.dDm)}r=A.a([],x.E)
for(q=0;w=i.length,q<w;q=p){p=q+46
r.push(B.c.e0(i,q,p>w?w:p))}if(r.length===0)r.push(D.cBh)
w=x.s
o=A.a([],w)
o.push("<< /Type /Catalog /Pages 2 0 R >>")
w=A.a([],w)
for(q=0;q<r.length;++q)w.push(""+(4+q*2)+" 0 R")
o.push("<< /Type /Pages /Kids ["+B.c.a5(w," ")+"] /Count "+r.length+" >>")
o.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(q=0;q<r.length;++q){o.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+q*2)+" 0 R >>")
for(w=r[q],u=w.length,v=0,t="BT /F1 11 Tf 48 794 Td 15 TL\n";v<w.length;w.length===u||(0,A.L)(w),++v,t=n){n=w[v]
n=t+("/F1 "+n.b+" Tf ("+A.n(k.$1(n.a))+") Tj T*\n")}w=t+"ET"
m=w.charCodeAt(0)==0?w:w
o.push("<< /Length "+B.fy.bL(m).length+" >>\nstream\n"+m+"\nendstream")}l=A.a([],x._)
for(q=0,w="%PDF-1.4\n";q<o.length;q=p){l.push(B.fy.bL(w.charCodeAt(0)==0?w:w).length)
p=q+1
w+=""+p+" 0 obj\n"+o[q]+"\nendobj\n"}u=B.fy.bL(w.charCodeAt(0)==0?w:w)
t=""+(o.length+1)
w+="xref\n0 "+t+"\n0000000000 65535 f \n"
for(n=l.length,v=0;v<n;++v)w+=B.b.aV(B.m.q(l[v]),10,"0")+" 00000 n \n"
w+="trailer\n<< /Size "+t+" /Root 1 0 R >>\nstartxref\n"+u.length+"\n%%EOF"
return new Uint8Array(A.jg(B.fy.bL(w.charCodeAt(0)==0?w:w)))},
Jv:function Jv(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=m},
btf:function btf(){},
wx:function wx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ab4:function ab4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ve:function ve(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
a6a:function a6a(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
Gx:function Gx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Gy:function Gy(d,e,f){this.c=d
this.d=e
this.e=f},
e30:function e30(){},
e31:function e31(){},
e32:function e32(){},
e33:function e33(){},
dW1:function dW1(){},
e5k:function e5k(){},
e3G:function e3G(){},
e3H:function e3H(){},
vT(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
ecW(d){var w
if(typeof d=="number")w=B.k.ab(d)
else{w=A.be(C.vT(d),null)
if(w==null)w=0}return w},
No(d){var w=0,v=A.m(x.H),u,t
var $async$No=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=A.jX(d)
if(t==null){w=1
break}w=3
return A.b(A.jj(t,B.ei,null),$async$No)
case 3:case 1:return A.k(u,v)}})
return A.l($async$No,v)},
auB(d,e){var w=0,v=A.m(x.H)
var $async$auB=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oi(new A.mY(e)),$async$auB)
case 2:if(d.e!=null)d.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$auB,v)},
Hv(d){var w=0,v=A.m(x.I),u,t,s,r,q,p,o,n
var $async$Hv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(d.aw(0,B.uv),$async$Hv)
case 3:o=f
n=A.a([],x.Y)
for(t=J.af(x.j.a(o)),s=x.f,r=x.N,q=x.z;t.t();){p=t.gC(t)
if(s.b(p))n.push(J.cK(p,r,q))}u=n
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Hv,v)},
dTr(d){var w,v,u,t,s=x.f
if(s.b(d))return J.cK(d,x.N,x.z)
if(typeof d=="string"&&d.length!==0)try{w=B.R.bx(0,d,null)
if(s.b(w)){s=J.cK(w,x.N,x.z)
return s}}catch(t){v=A.a2(t)
u=A.ak(t)}return B.bK},
Vr(d,e,f,g,h,i,j){return C.f5c(d,e,f,g,h,i,j)},
f5c(b4,b5,b6,b7,b8,b9,c0){var w=0,v=A.m(x.Z),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$Vr=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:a9=A.kY(b8,0,b8.length,B.aX,!1)
b0=B.b.p(A.a4(a9,"Art.",""))
a9=x.N
a0=A.dS([c0,c0.toLowerCase()],a9)
a1=b6.length!==0
if(a1)a0.E(0,b6)
if(b9.length!==0)a0.E(0,b9)
if(a1)a0.E(0,"estatuto-"+b6)
if(a1)a0.E(0,"lei-"+b6)
if(a1)a0.E(0,"codigo-"+b6)
a2=A.I(a0,a0.$ti.c)
a0=$.b3().b
a0===$&&A.e()
b3=J
w=3
return A.b(C.Hv(a0.a1("jurisprudencia_leis_map").ar(0,"corpus_lei_id, nome_exibicao, ativo").h9("slug_local",a2)),$async$Vr)
case 3:a0=b3.af(c2)
for(;;){if(!a0.t()){a3=null
break}a3=a0.gC(a0)
if(J.E(J.t(a3,"ativo"),!0))break}r=b7.length!==0?b7:c0
q=null
w=a3==null?4:6
break
case 4:q=-1
t=8
p=null
a0=$.b3()
a1=a0.b
a1===$&&A.e()
w=11
return A.b(C.Hv(a1.a1("vade_mecum_leis").ar(0,"slug, nome, numero_lei, ano_lei").iY("slug.eq."+c0+",tabela_nome.eq."+c0).c0(1)),$async$Vr)
case 11:o=c2
if(J.bT(o))p=J.eE(o)
a1=p
if(C.vT(a1==null?null:J.t(a1,"nome")).length!==0){a1=p
a4=C.vT(a1==null?null:J.t(a1,"nome"))}else a4=r
n=a4
a1=p
if(C.vT(a1==null?null:J.t(a1,"numero_lei")).length!==0){a1=p
a5=C.vT(a1==null?null:J.t(a1,"numero_lei"))}else{a1=A.V("\\d[\\d.]*",!0,!1,!1,!1).bq(b4)
a5=a1==null?null:a1.b[0]}m=a5
a0=a0.b.ax
a0===$&&A.e()
a1=p
a1=a1==null?null:J.t(a1,"ano_lei")
w=12
return A.b(a0.rs("corpus927-descobrir",A.a7(["slug_local",c0,"nome",n,"numero_lei",m,"ano_lei",a1,"apply",!0],a9,x.z)).aw(0,B.ln),$async$Vr)
case 12:l=c2
k=C.dTr(l.a)
j=J.t(k,"matched")
if(J.E(J.t(k,"confident"),!0)&&x.f.b(j)){q=C.ecW(J.t(j,"corpus_lei_id"))
r=J.al(n)!==0?n:C.vT(J.t(j,"nome"))}else r=n
t=2
w=10
break
case 8:t=7
b1=s.pop()
q=-1
w=10
break
case 7:w=2
break
case 10:w=5
break
case 6:a0=J.Q(a3)
q=C.ecW(a0.h(a3,"corpus_lei_id"))
if(C.vT(a0.h(a3,"nome_exibicao")).length!==0)r=C.vT(a0.h(a3,"nome_exibicao"))
case 5:i=A.ar(a9)
t=14
a0=$.b3().b
a0===$&&A.e()
w=17
return A.b(C.Hv(a0.a1("jurisprudencia_favoritos").ar(0,"corpus_item_id").a8("slug_local",c0).a8("numero_artigo",b0)),$async$Vr)
case 17:h=c2
g=A.ar(a9)
for(a0=J.af(h);a0.t();){f=a0.gC(a0)
a1=J.t(f,"corpus_item_id")
a1=a1==null?null:B.b.p(J.a0(a1))
if(a1==null)a1=""
J.b9(g,a1)}i=g
t=2
w=16
break
case 14:t=13
b2=s.pop()
e=A.a2(b2)
d=A.ak(b2)
w=16
break
case 13:w=2
break
case 16:if(J.E(q,-1)){u=new C.ab4(r,D.QO,0,!0,i)
w=1
break}g=$.b3().b
g===$&&A.e()
g=g.ax
g===$&&A.e()
b3=C
w=18
return A.b(g.rs("corpus927-fetch",A.a7(["corpus_lei_id",q,"numero_artigo",b0,"force",b5],a9,x.K)).aw(0,Av.a0x),$async$Vr)
case 18:k=b3.dTr(c2.a)
if(C.vT(k.h(0,"error")).length!==0)throw A.y(A.aW(C.vT(k.h(0,"error"))))
g=A.a([],x.a)
a0=x.g.a(k.h(0,"categorias"))
a0=J.af(a0==null?B.d8:a0)
a1=x.f
a7=x.z
while(a0.t()){a8=a0.gC(a0)
if(a1.b(a8))g.push(C.eLS(J.cK(a8,a9,a7)))}u=new C.ab4(r,g,C.ecW(k.h(0,"total_itens")),!1,i)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vr,v)},
eds(d){var w=null,v=d==="STF"?B.bh:B.an,u=v.j(0.18),t=A.r(6),s=A.ai(v.j(0.45),1)
return A.w(w,A.d(d,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,10,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(u,w,s,t,w,w,B.l),w,w,w,w,B.hx,w,w,w)},
eRZ(d,e,f,g,h,i){return new C.Lw(i,g,f,h,e,d,null)},
euF(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s=A.ad(e,B.bz,x.w).w,r=x.p,q=A.a([new A.dN(new C.dTT(e),"Voltar",t),A.a1(A.x(A.a([A.d(f.toUpperCase(),t,t,t,t,t,A.ae(t,t,B.f.j(0.7),t,t,t,t,t,t,t,t,10,t,t,t,t,t,!0,t,2.4,t,t,t,t,t,t),t,t,t),A.d(l.toUpperCase(),t,t,t,t,t,D.ay1,t,t,t)],r),B.i,t,B.d,B.e,0,B.j),1)],r)
if(h!=null){w=i?t:h
v=B.D.j(0.25)
u=i?D.dmP:D.bA6
q.push(A.ce(t,A.w(t,u,B.h,t,t,new A.u(v,t,t,t,t,t,B.ac),t,44,t,t,t,t,t,44),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,!1,B.at))}else q.push(D.dWL)
q=A.G(q,B.i,t,B.d,B.e,0,t)
w=B.f.j(0.15)
v=A.r(16)
u=A.ai(B.f.j(0.25),1)
v=A.a([A.w(t,A.an(g,B.f,t,t,t,28),B.h,t,t,new A.u(w,t,u,v,t,t,B.l),t,56,t,t,t,t,t,56),B.z,A.d(k,t,t,t,t,t,A7.fE,B.I,t,t)],r)
if(j.length!==0)B.c.v(v,A.a([B.aa,A.d(j,t,t,t,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],r))
if(d!=null)B.c.v(v,A.a([B.aK,new A.b7(A1.tS,d,t)],r))
return A.w(t,A.x(A.a([new A.B(new A.P(16,s.r.b+12,16,8),q,t),new A.B(D.a1T,A.x(v,B.i,t,B.d,B.e,0,B.j),t)],r),B.i,t,B.d,B.e,0,B.j),B.h,t,t,D.aKe,t,t,t,t,t,t,t,t)},
eSo(d){return new C.LU(d,null)},
eSK(d){return new C.M9(d,null)},
Lw:function Lw(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1n:function b1n(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
dgr:function dgr(d,e){this.a=d
this.b=e},
dgs:function dgs(d,e){this.a=d
this.b=e},
dgt:function dgt(d,e){this.a=d
this.b=e},
dgO:function dgO(d){this.a=d},
dgP:function dgP(){},
dgn:function dgn(d,e){this.a=d
this.b=e},
dgo:function dgo(d,e){this.a=d
this.b=e},
dgq:function dgq(d){this.a=d},
dgp:function dgp(d){this.a=d},
dgF:function dgF(d){this.a=d},
dgE:function dgE(d,e){this.a=d
this.b=e},
dgG:function dgG(d){this.a=d},
dgH:function dgH(){},
dgI:function dgI(d){this.a=d},
dgJ:function dgJ(){},
dgK:function dgK(){},
dgL:function dgL(){},
dgN:function dgN(d,e){this.a=d
this.b=e},
dgM:function dgM(d,e){this.a=d
this.b=e},
dgu:function dgu(){},
dgv:function dgv(){},
dgw:function dgw(d,e){this.a=d
this.b=e},
dgy:function dgy(d){this.a=d},
dgx:function dgx(d){this.a=d},
dgl:function dgl(d,e){this.a=d
this.b=e},
dgk:function dgk(d,e){this.a=d
this.b=e},
dgi:function dgi(d){this.a=d},
dgj:function dgj(d){this.a=d},
dgh:function dgh(){},
dgA:function dgA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgB:function dgB(d,e,f){this.a=d
this.b=e
this.c=f},
dgC:function dgC(d,e,f){this.a=d
this.b=e
this.c=f},
dgD:function dgD(d,e){this.a=d
this.b=e},
dgz:function dgz(){},
dgm:function dgm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Tv:function Tv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajD:function ajD(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cbQ:function cbQ(){},
cbN:function cbN(d){this.a=d},
cbO:function cbO(d,e){this.a=d
this.b=e},
cbP:function cbP(d){this.a=d},
cbS:function cbS(d){this.a=d},
cbT:function cbT(d){this.a=d},
cbU:function cbU(d,e,f){this.a=d
this.b=e
this.c=f},
cbR:function cbR(){},
dTT:function dTT(d){this.a=d},
LU:function LU(d,e){this.c=d
this.a=e},
b1D:function b1D(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dw7:function dw7(d,e){this.a=d
this.b=e},
dw8:function dw8(d){this.a=d},
dwe:function dwe(d){this.a=d},
dwf:function dwf(d){this.a=d},
dwd:function dwd(d,e){this.a=d
this.b=e},
dwb:function dwb(d,e){this.a=d
this.b=e},
dwa:function dwa(d,e){this.a=d
this.b=e},
dwc:function dwc(d,e,f){this.a=d
this.b=e
this.c=f},
dw9:function dw9(d,e,f){this.a=d
this.b=e
this.c=f},
Si:function Si(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b1C:function b1C(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dw0:function dw0(d,e){this.a=d
this.b=e},
dw1:function dw1(d){this.a=d},
dvY:function dvY(d){this.a=d},
dvZ:function dvZ(d,e){this.a=d
this.b=e},
dw_:function dw_(d){this.a=d},
dw6:function dw6(d){this.a=d},
dw2:function dw2(d){this.a=d},
dw3:function dw3(d){this.a=d},
dw4:function dw4(d,e,f){this.a=d
this.b=e
this.c=f},
dw5:function dw5(d){this.a=d},
dvX:function dvX(d){this.a=d},
Tt:function Tt(d,e){this.c=d
this.a=e},
ajz:function ajz(){this.d=$
this.c=this.a=null},
cb7:function cb7(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb6:function cb6(d,e,f){this.a=d
this.b=e
this.c=f},
cb5:function cb5(d,e,f){this.a=d
this.b=e
this.c=f},
caW:function caW(){},
caX:function caX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
caY:function caY(){},
caZ:function caZ(d,e,f){this.a=d
this.b=e
this.c=f},
caV:function caV(d,e){this.a=d
this.b=e},
cb_:function cb_(d,e,f){this.a=d
this.b=e
this.c=f},
caU:function caU(d,e,f){this.a=d
this.b=e
this.c=f},
cb0:function cb0(){},
cb1:function cb1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cb2:function cb2(){},
cb3:function cb3(){},
cb4:function cb4(){},
cb9:function cb9(d){this.a=d},
cba:function cba(d){this.a=d},
M9:function M9(d,e){this.c=d
this.a=e},
b1U:function b1U(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dI1:function dI1(d,e){this.a=d
this.b=e},
dI2:function dI2(d){this.a=d},
dI5:function dI5(d){this.a=d},
dI6:function dI6(d){this.a=d},
dI7:function dI7(d){this.a=d},
dI4:function dI4(d,e){this.a=d
this.b=e},
dI3:function dI3(d,e){this.a=d
this.b=e},
dI0:function dI0(d,e){this.a=d
this.b=e},
TR:function TR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aS6:function aS6(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
clB:function clB(d,e){this.a=d
this.b=e},
clC:function clC(d){this.a=d},
clE:function clE(d){this.a=d},
clF:function clF(d){this.a=d},
clG:function clG(d){this.a=d},
clD:function clD(d,e){this.a=d
this.b=e},
aiW:function aiW(d,e,f){this.c=d
this.d=e
this.a=f},
aOg:function aOg(){var _=this
_.e=_.d=!1
_.c=_.a=null},
c8a:function c8a(d,e){this.a=d
this.b=e},
c88:function c88(d){this.a=d},
c89:function c89(d){this.a=d},
c86:function c86(d){this.a=d},
c8b:function c8b(d){this.a=d},
c87:function c87(d){this.a=d}},D,X,Y,K,Z,F,E,Q,A9,Aa,Ab,L,Ac,Ad,Ae,Af,M,Ag,Ah,A_,R,Ai,Aj,Ak,Al,Am,A0,An,Ao,A1,Ap,A2,Aq,Ar,As,A3,At,Au,Av
J=c[1]
A=c[0]
B=c[2]
S=c[707]
G=c[429]
N=c[440]
H=c[673]
T=c[678]
A4=c[290]
A5=c[781]
A6=c[397]
U=c[612]
O=c[682]
A7=c[448]
V=c[352]
P=c[445]
W=c[852]
I=c[854]
A8=c[620]
C=a.updateHolder(c[9],C)
D=c[843]
X=c[835]
Y=c[844]
K=c[584]
Z=c[855]
F=c[849]
E=c[564]
Q=c[856]
A9=c[850]
Aa=c[110]
Ab=c[812]
L=c[497]
Ac=c[586]
Ad=c[857]
Ae=c[534]
Af=c[858]
M=c[681]
Ag=c[451]
Ah=c[452]
A_=c[804]
R=c[846]
Ai=c[492]
Aj=c[859]
Ak=c[506]
Al=c[860]
Am=c[574]
A0=c[420]
An=c[853]
Ao=c[224]
A1=c[767]
Ap=c[383]
A2=c[275]
Aq=c[845]
Ar=c[848]
As=c[847]
A3=c[441]
At=c[851]
Au=c[431]
Av=c[861]
C.Jv.prototype={
grN(){var w=this.f
if(!(w.length!==0)){w=this.e
w=w.length===0?"":B.c.gM(w)}return w},
gwB(){var w=this.w
if(!(w.length!==0)){w=this.e
w=w.length>1?w[1]:""}return w},
gaq(){return this.b}}
C.wx.prototype={}
C.ab4.prototype={}
C.ve.prototype={
gaq(){return this.e}}
C.a6a.prototype={
gaq(){return this.c}}
C.Gx.prototype={
gaq(){return this.d}}
C.Gy.prototype={}
C.Lw.prototype={
J(){return new C.b1n(A.ar(x.N))}}
C.b1n.prototype={
gvN(){var w,v=this.d
v=v==null?null:v.a
if(v==null){v=this.a
w=v.e
v=w.length!==0?w:v.c}return v},
a2(){this.a7()
this.II(!1)},
II(d){return this.bmC(d)},
bmC(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$II=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.dgr(r,d))
t=4
o=r.a
n=o.c
m=o.d
l=o.e
k=o.f
j=o.r
w=7
return A.b(C.Vr(o.w,d,j,l,m,k,n),$async$II)
case 7:i=f
q=i
if(r.c==null){w=1
break}r.l(new C.dgs(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
if(r.c==null){w=1
break}r.l(new C.dgt(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$II,v)},
bvb(d){var w,v,u=B.b.p(this.x).toLowerCase()
if(u.length===0)return!0
w=!0
if(!B.b.k(d.b.toLowerCase(),u))if(!B.b.k(d.c.toLowerCase(),u)){v=d.d
if(!B.b.k(v.toLowerCase(),u))if(!B.b.k(d.grN().toLowerCase(),u)){w=d.r
w=w.length!==0?w:v
w=B.b.k(w.toLowerCase(),u)}}return w},
gbZw(){var w,v,u,t,s,r=this.d,q=r==null?null:r.b
if(q==null)q=D.QO
r=A.a([],x.a)
for(w=q.length,v=0;v<q.length;q.length===w||(0,A.L)(q),++v){u=q[v]
t=this.w
if(t==="todos"||t==="favoritos"||u.c===t){t=u.d
s=A.a5(t).i("X<1>")
t=A.I(new A.X(t,new C.dgO(this),s),s.i("N.E"))
r.push(new C.wx(u.a,u.b,u.c,t))}}w=x.M
r=A.I(new A.X(r,new C.dgP(),w),w.i("N.E"))
return r},
gbXq(){var w,v,u,t,s,r=A.J(x.N,x.r),q=this.d
q=q==null?null:q.b
if(q==null)q=D.QO
w=q.length
v=0
for(;v<q.length;q.length===w||(0,A.L)(q),++v){u=q[v]
t=u.c
s=r.h(0,t)
if(s==null)s=0
r.n(0,t,s+u.d.length)}return r},
Oe(d,e){return this.bgI(d,e)},
bgI(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Oe=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=$.b3()
l=m.b
l===$&&A.e()
o=l.gaP().e.a
o=(o==null?null:o.r)==null
if(o){r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=1
break}l=l.gaP().e.a
q=(l==null?null:l.r).a
l=e.a
p=A.be(l,null)
t=4
o=r.y.k(0,l)
m=m.b
w=o?7:9
break
case 7:m=m.a1("jurisprudencia_favoritos").hw(0).a8("user_id",q)
o=p
w=10
return A.b(m.a8("corpus_item_id",o==null?l:o),$async$Oe)
case 10:r.l(new C.dgn(r,e))
w=8
break
case 9:m=m.a1("jurisprudencia_favoritos")
l=r.a
o=l.c
l=l.d
l=A.kY(l,0,l.length,B.aX,!1)
w=11
return A.b(m.eP(0,A.a7(["user_id",q,"corpus_item_id",p,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",o,"numero_artigo",B.b.p(A.a4(l,"Art.",""))],x.N,x.X)),$async$Oe)
case 11:r.l(new C.dgo(r,e))
m=r.c
if(m!=null)m.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:t=2
w=6
break
case 4:t=3
k=s.pop()
m=r.c
if(m!=null)m.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Oe,v)},
A(d){var w=null,v=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,u=this.blt()
return A.bB(w,B.L,A.x(A.a([u,A.a1(this.f?D.aRV:A.by(!0,w,A.a([A.aO(new A.b7(Y.oF,this.bF2(),w),w,w,w)],x.p),w,w,new A.P(v,16,v,96),w,w,B.C,!1),1)],x.p),B.i,w,B.d,B.e,0,B.j),w,w,w)},
blt(){var w,v,u,t,s=this,r=null,q=s.c
q.toString
q=A.ad(q,B.bz,x.w).w
w=C.ey0(s.gvN())
v=s.a.d
v=A.kY(v,0,v.length,B.aX,!1)
u=x.p
v=A.a1(A.x(A.a([D.eru,A.d(w+", Art. "+B.b.p(A.a4(v,"Art.","")),r,1,B.y,r,r,B.by,r,r,r)],u),B.i,r,B.ap,B.e,0,B.j),1)
w=s.r
t=w?r:new C.dgp(s)
return A.w(r,new A.b7(B.i7,A.G(A.a([B.ey,new A.dN(new C.dgq(s),"Voltar",r),v,A.bd(r,r,r,r,w?D.dX_:D.bxm,r,r,t,r,r,r,"Atualizar cache",r),B.N],u),B.i,r,B.d,B.e,0,r),r),B.h,r,r,D.aKY,r,r,r,r,new A.P(0,q.r.b,0,0),r,r,r)},
bF2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Art.",f="Buscar ac\xf3rd\xe3os sobre este artigo"
if(i.e!=null)return i.bn9()
w=i.d
if(w==null)return B.ba
if(w.d){v=A.r(16)
u=A.ai(E.k_,1)
t=i.gvN()
s=i.a.d
s=A.kY(s,0,s.length,B.aX,!1)
r=x.p
s=A.G(A.a([D.bvj,B.N,A.a1(A.d(t+", Art. "+B.b.p(A.a4(s,g,"")),h,h,h,h,h,N.c3,h,h,h),1)],r),B.i,h,B.d,B.e,0,h)
t=i.gvN()
q=i.a.d
q=A.kY(q,0,q.length,B.aX,!1)
t=i.P7("STF",f,C.b6K("stf",t,B.b.p(A.a4(q,g,""))),B.bh)
q=i.gvN()
p=i.a.d
p=A.kY(p,0,p.length,B.aX,!1)
return A.w(h,A.x(A.a([s,B.z,D.evm,B.a8,t,B.Z,i.P7("STJ",f,C.b6K("stj",q,B.b.p(A.a4(p,g,""))),B.an)],r),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.u(B.x,h,u,v,h,h,B.l),h,h,h,h,B.ao,h,h,h)}o=i.gbZw()
n=i.gbXq()
v=w.c
u=""+v
t=A.bE(h,h,h,h,h,h,h,h,h,N.c3,u+" ")
s=x.p
t=A.a([A.G(A.a([D.bx5,B.aY,A.eP(A.bE(A.a([t,A.bE(h,h,h,h,h,h,h,h,h,B.bQ,v===1?"resultado":"resultados")],x.R),h,h,h,h,h,h,h,h,h,h),h,h,h,h,h),B.bJ,D.byA,B.bG,A.d(""+i.y.a,h,h,h,h,h,B.by,h,h,h)],s),B.i,h,B.d,B.e,0,h),B.z],s)
if(n.a!==0||i.y.a!==0){v=A.r(999)
r=A.ai(D.oZ,1)
u=A.a([i.aMF("todos","Todos \xb7 "+u)],s)
for(q=new A.bu(n,A.M(n).i("bu<1,2>")).gT(0);q.t();){m=q.d
p=m.a
u.push(i.aMG(p,p+" \xb7 "+m.b,p))}u.push(i.aMF("favoritos","\u2665 "+i.y.a))
B.c.v(t,A.a([A.dp(A.w(h,A.G(u,B.i,h,B.d,B.e,0,h),B.h,h,h,new A.u(B.x,h,r,v,h,h,B.l),h,h,h,h,B.f2,h,h,h),h,B.E,h,h,h,h,!1,B.a9),B.z],s))}v=A.ae(h,h,B.f.j(0.45),h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h)
t.push(A.d2(h,B.t,!1,h,!0,B.u,h,A.d4(),h,h,h,h,h,h,2,A.er(h,new A.cf(4,A.r(999),D.BO),h,B.pa,h,h,h,h,!0,new A.cf(4,A.r(999),D.BO),h,h,h,h,h,B.x,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,v,"Buscar por ementa, processo\u2026",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,D.a4M,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.dgF(i),h,h,h,!1,h,h,!1,h,!0,h,B.ao,h,h,h,h,h,h,h,h,h,h,h,B.l4,!0,B.ah,h,B.b0,h,h,h,h))
t.push(B.aK)
if(o.length===0){v=A.an(B.cb,B.a6.j(0.45),h,h,h,40)
t.push(new A.B(Aq.a0U,A.x(A.a([v,B.z,A.d(i.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",h,h,h,h,h,R.wz,B.I,h,h)],s),B.i,h,B.d,B.e,0,B.j),h))}else for(v=i.bLc(o),u=v.length,r=A.a5(o).i("X<1>"),l=0;l<v.length;v.length===u||(0,A.L)(v),++l){k=v[l]
q=A.a([A.G(A.a([C.eds(k),B.ag,D.a2q,B.ag,A.d(""+new A.X(o,new C.dgG(k),r).c4(0,0,new C.dgH())+" itens",h,h,h,h,h,B.dz,h,h,h)],s),B.i,h,B.d,B.e,0,h),B.Z],s)
for(p=B.c.gT(o),j=new A.jx(p,new C.dgI(k));j.t();)B.c.v(q,A.a([i.bn7(p.gC(0)),B.M],s))
q.push(B.a8)
B.c.v(t,q)}return A.x(t,B.n,h,B.d,B.e,0,B.j)},
bLc(d){var w=new A.ab(d,new C.dgJ(),A.a5(d).i("ab<1,c>")).dn(0),v=A.I(w,A.M(w).c)
B.c.bi(v,new C.dgK())
return v},
aMG(d,e,f){var w,v,u,t=null,s=this.w===d,r=f!=null
if(r)w=f==="STF"?B.bh:B.an
else w=B.c_
v=s?w:B.K
u=A.r(999)
if(s)r=r?B.f:B.D
else r=B.a6
return A.ce(t,A.w(B.v,A.d(e,t,t,t,t,t,A.ae(t,t,r,t,t,t,t,t,t,t,t,13,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.u(v,t,t,u,t,t,B.l),t,36,t,t,B.nI,t,t,t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dgN(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)},
aMF(d,e){return this.aMG(d,e,null)},
bn7(d){var w,v,u,t,s=null,r=d.d,q=new A.ab(r,new C.dgu(),A.a5(r).i("ab<1,c>")).bI(0,new C.dgv()),p=A.kb(q,4,q.$ti.i("N.E")).a5(0," \xb7 ")
q=A.r(16)
w=A.ai(E.k_,1)
v=x.p
u=A.a([A.d(d.b,s,1,B.y,s,s,L.ea,s,s,s)],v)
if(p.length!==0)B.c.v(u,A.a([B.aP,A.d(p,s,1,B.y,s,s,B.by,s,s,s)],v))
u=A.a1(A.x(u,B.n,s,B.d,B.e,0,B.j),1)
t=A.r(999)
return A.ce(s,A.w(s,A.G(A.a([u,B.ag,A.w(B.v,A.d(""+r.length,s,s,s,s,s,As.ax2,s,s,s),B.h,s,Ar.Xz,new A.u(B.c_,s,s,t,s,s,B.l),s,24,s,s,F.a20,s,s,s),B.bG,F.EY],v),B.i,s,B.d,B.e,0,s),B.h,s,s,new A.u(B.x,s,w,q,s,s,B.l),s,s,s,s,B.b9,s,s,s),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dgw(this,d),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
P7(d,e,f,g){var w=null,v=g.j(0.16),u=A.r(12),t=A.ai(g.j(0.45),1),s=x.p
return A.ce(w,A.w(w,A.G(A.a([A.a1(A.x(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(e,w,w,w,w,w,A.ae(w,w,g.j(0.85),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s),B.n,w,B.d,B.e,0,B.j),1),A.an(H.hy,g,w,w,w,18)],s),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.l),w,w,w,w,B.af,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.dgy(f),w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bn9(){var w,v,u,t,s=this,r=null,q="Art.",p=B.md.j(0.45),o=A.r(16),n=A.ai(B.aq.j(0.35),1),m=s.gvN(),l=s.a.d
l=A.kY(l,0,l.length,B.aX,!1)
w=x.p
l=A.G(A.a([D.bA_,B.N,A.a1(A.d(m+", Art. "+B.b.p(A.a4(l,q,"")),r,r,r,r,r,N.c3,r,r,r),1),A.fw(D.btH,r,A9.ayS,new C.dgx(s),r)],w),B.i,r,B.d,B.e,0,r)
m=s.gvN()
v=s.a.d
v=A.kY(v,0,v.length,B.aX,!1)
m=s.P7("STF","Pesquisar ac\xf3rd\xe3os no STF",C.b6K("stf",m,B.b.p(A.a4(v,q,""))),B.bh)
v=s.gvN()
u=s.a.d
u=A.kY(u,0,u.length,B.aX,!1)
v=s.P7("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.b6K("stj",v,B.b.p(A.a4(u,q,""))),B.an)
u=s.gvN()
t=s.a.d
t=A.kY(t,0,t.length,B.aX,!1)
return A.w(r,A.x(A.a([l,B.z,D.enw,B.a8,m,B.Z,v,B.Z,s.P7("Jusbrasil","Pesquisa unificada em todos os tribunais",C.b6K("jusbrasil",u,B.b.p(A.a4(t,q,""))),B.a6)],w),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.u(p,r,n,o,r,r,B.l),r,r,r,r,B.ao,r,r,r)},
bdN(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dgl(this,d),w,v,!0,!0,!0,G.dO,w,w,!1,!1,x.H)},
bnd(d,e,f){var w,v,u,t=this,s=null,r=t.y.k(0,e.a),q=A.r(16),p=A.ai(E.k_,1),o=x.p,n=A.a([],o),m=e.b
if(m.length!==0)n.push(A.d(m,s,s,s,s,s,At.V1,s,s,s))
m=e.x
if(m.length!==0){w=B.an.j(0.15)
v=A.r(999)
u=A.ai(B.an.j(0.35),1)
n.push(A.w(s,A.d(m.toUpperCase(),s,s,s,s,s,D.e49,s,s,s),B.h,s,s,new A.u(w,s,u,v,s,s,B.l),s,s,s,s,B.Nb,s,s,s))}n=A.a([A.cG(B.aG,n,B.aW,s,6,8)],o)
m=e.c
if(m.length!==0)B.c.v(n,A.a([B.aa,A.d(m,s,s,s,s,s,K.f7,s,s,s)],o))
n=A.a1(A.x(n,B.n,s,B.d,B.e,0,B.j),1)
m=r?"Remover favorito":"Favoritar"
w=r?B.dt:B.ck
n=A.a([A.G(A.a([n,A.bd(s,s,s,s,A.an(w,r?B.cx:B.a6,s,s,s,s),s,s,new C.dgA(t,d,e,f),s,s,s,m,s)],o),B.n,s,B.d,B.e,0,s)],o)
if(e.gwB().length!==0)B.c.v(n,A.a([B.ai,A.d(e.gwB(),s,s,s,s,s,A.ae(s,s,B.f.j(0.85),s,s,s,s,s,s,s,s,14,s,s,s,s,1.55,!0,s,s,s,s,s,s,s,s),s,s,s)],o))
n.push(B.z)
o=A.a([],o)
if(e.grN().length!==0)o.push(A.a1(t.azC("Ver tese",B.cb,B.c_,B.D,new C.dgB(t,d,e)),1))
if(e.grN().length!==0){m=e.r
m=(m.length!==0?m:e.d).length!==0}else m=!1
if(m)o.push(B.N)
m=e.r
if((m.length!==0?m:e.d).length!==0)o.push(A.a1(t.azC("Ver ementa",B.bW,D.oZ,B.f,new C.dgC(t,d,e)),1))
o.push(B.N)
o.push(A.a1(t.azD("Copiar",M.mq,B.K,B.f,new C.dgD(t,e),!0),1))
n.push(A.G(o,B.i,s,B.d,B.e,0,s))
return A.w(s,A.x(n,B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.u(B.x,s,p,q,s,s,B.l),s,s,s,s,B.af,s,s,s)},
azD(d,e,f,g,h,i){var w=null,v=A.r(999),u=i?A.ai(D.xC,1):w
return A.ce(w,A.w(B.v,A.G(A.a([A.an(e,g,w,w,w,16),B.aY,new A.bU(1,B.ar,A.d(d,w,1,B.y,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.u(f,w,u,v,w,w,B.l),w,44,w,w,w,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
azC(d,e,f,g,h){return this.azD(d,e,f,g,h,!1)},
aHq(d,e,f){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dgm(this,d,e,f),w,v,!0,!0,!0,G.dO,w,w,!1,!1,x.H)}}
C.Tv.prototype={
J(){return new C.ajD()}}
C.ajD.prototype={
gRO(){var w=this.a,v=w.e
return(v==="tese"||v==="ambos")&&w.d.grN().length!==0},
gRN(){var w,v=this.a,u=v.e
if(!(u==="ementa"||u==="ambos"))return!1
v=v.d
w=v.r
w=w.length!==0?w:v.d
if(w.length===0)return!1
v=new C.cbQ()
return!J.E(v.$1(w),v.$1(this.a.d.grN()))},
ga30(){var w=this.a.e
if(w==="tese")w="Tese"
else w=w==="ementa"?"Ementa":"Inteiro teor"
return w},
a1z(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a1z=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cbN(r))
t=4
n=$.b3().b
n===$&&A.e()
n=n.ax
n===$&&A.e()
m=x.N
q=A.J(m,m)
J.bC(q,"titulo",r.a.d.b)
J.bC(q,"categoria",r.a.c.b)
J.bC(q,"tribunal",r.a.c.c)
J.bC(q,"numero_processo",r.a.d.c)
J.bC(q,"situacao",r.a.d.x)
if(r.gRO())J.bC(q,"tese",r.a.d.grN())
if(r.gRN()){m=r.a.d
l=m.r
m=l.length!==0?l:m.d
J.bC(q,"ementa",m)}J.bC(q,"descricao",r.a.d.gwB())
J.bC(q,"lei",r.a.f)
J.bC(q,"artigo","Art. "+r.a.r)
w=7
return A.b(n.rs("jurisprudencia-explicar",q).aw(0,B.nE),$async$a1z)
case 7:p=e
o=C.dTr(p.a)
if(C.vT(J.t(o,"error")).length!==0){q=A.aW(C.vT(J.t(o,"error")))
throw A.y(q)}if(r.c==null){w=1
break}r.l(new C.cbO(r,o))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c==null){w=1
break}r.l(new C.cbP(r))
r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1z,v)},
a_y(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_y=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
o=s.a
n=o.d.b
n=n.length===0?s.ga30():n+", "+s.ga30()
r=A.a([new A.W("Lei",o.f+", Art. "+o.r)],x.L)
o=s.a.d.c
if(o.length!==0)J.b9(r,new A.W("Processo",o))
if(s.a.d.gwB().length!==0)J.b9(r,new A.W("Descri\xe7\xe3o",s.a.d.gwB()))
if(s.gRO())J.b9(r,new A.W("Tese",s.a.d.grN()))
if(s.gRN()){o=s.a.d
m=o.r
o=m.length!==0?m:o.d
J.b9(r,new A.W("Ementa",o))}o=s.a.d.z
if(o.length!==0)J.b9(r,new A.W("Fonte",o))
q=C.faG(r,n)
r=s.a
o=r.f
r=r.r
n=A.V('[\\\\/:*?"<>|]',!0,!1,!1,!1)
r=A.a4("Jurisprud\xeancia - "+o+" - Art. "+r+".pdf",n," ")
o=A.V("\\s+",!0,!1,!1,!1)
p=A.a4(r,o," ")
r=$.t5()
o=A.a([Ao.T8(q,"application/pdf",p)],x.S)
n=A.a([p],x.s)
m=s.a
w=6
return A.b(r.hD(0,A4.tP(n,o,null,"Jurisprud\xeancia, "+m.f+", Art. "+m.r)),$async$a_y)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=s.c
if(r!=null)r.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_y,v)},
A(d){var w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.ad(d,B.Y,x.w).w,n=C.eds(r.a.c.c),m=A.r(6),l=x.p
m=A.a([n,A.w(q,A.d(r.a.c.b,q,q,q,q,q,T.wG,q,q,q),B.h,q,q,new A.u(B.x,q,q,m,q,q,B.l),q,q,q,q,B.hx,q,q,q)],l)
n=p.x
if(n.length!==0){w=B.an.j(0.15)
v=A.r(999)
u=A.ai(B.an.j(0.35),1)
m.push(A.w(q,A.d(n.toUpperCase(),q,q,q,q,q,D.eeu,q,q,q),B.h,q,q,new A.u(w,q,u,v,q,q,B.l),q,q,q,q,B.Nb,q,q,q))}n=A.cG(B.aG,m,B.aW,q,6,6)
m=p.b
n=A.a([n,B.Z,A.d(m.length===0?r.ga30():m+", "+r.ga30(),q,q,q,q,q,A3.Jj,q,q,q)],l)
if(p.gwB().length!==0)B.c.v(n,A.a([B.ai,A.d(p.gwB(),q,q,q,q,q,A.ae(q,q,B.f.j(0.8),q,q,q,q,q,q,q,q,14,q,q,q,q,1.5,!0,q,q,q,q,q,q,q,q),q,q,q)],l))
m=p.c
if(m.length!==0)B.c.v(n,A.a([B.ai,A.d(m,q,q,q,q,q,K.f7,q,q,q)],l))
n=A.G(A.a([A.a1(A.x(n,B.n,q,B.d,B.e,0,B.j),1),A.bd(q,q,q,q,P.ev,q,q,new C.cbS(d),q,q,q,"Fechar",q)],l),B.n,q,B.d,B.e,0,q)
m=A.a([],l)
if(r.gRO()){w=r.aM6("Tese")
v=A.r(12)
u=A.ai(E.k_,1)
B.c.v(m,A.a([w,A.w(q,A.d(p.grN(),q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q),B.h,q,q,new A.u(B.x,q,u,v,q,q,B.l),q,q,q,q,B.af,q,q,q),B.cS],l))}if(r.gRN()){w=r.aM6("Ementa")
v=p.r
v=v.length!==0?v:p.d
B.c.v(m,A.a([w,A.d(v,q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q),B.cS],l))}if(!r.gRO()&&!r.gRN())m.push(D.do3)
if(r.e||r.d!=null){w=A.G(A.a([D.bux,B.aY,D.ets,B.ag,A.a1(A.Ed(B.aq.j(0.35),q,q),1)],l),B.i,q,B.d,B.e,0,q)
v=B.aq.j(0.06)
u=A.r(12)
t=A.ai(B.aq.j(0.35),1)
if(r.e&&r.d==null)s=D.dQp
else{s=r.d
if(s==null)s=""
s=A.d(s,q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,14,q,q,q,q,1.6,!0,q,q,q,q,q,q,q,q),q,q,q)}B.c.v(m,A.a([w,B.Z,A.w(q,s,B.h,q,q,new A.u(v,q,t,u,q,q,B.l),q,q,q,q,B.af,q,q,q)],l))}m=A.a1(A.by(!0,q,m,q,q,D.b8q,q,q,B.C,!1),1)
w=A.a([],l)
if(p.z.length!==0)w.push(r.aeN("Abrir no site",H.hy,new C.cbT(p)))
w.push(r.aeN("Baixar PDF",Au.rg,r.gbjo()))
w.push(r.axz("Explicar",B.fU,r.e?q:r.gbul(),B.md,B.bk))
w.push(r.aeN("Copiar tudo",M.mq,new C.cbU(r,p,d)))
return new A.aa(q,o.a.b*0.9,A.x(A.a([new A.B(D.a1F,n,q),E.p5,m,A.w(q,A.cG(B.aG,w,B.aW,q,8,8),B.h,q,q,D.XN,q,q,q,q,B.bf,q,q,q)],l),B.i,q,B.d,B.e,0,B.j),q)},
aM6(d){var w=null
return new A.B(B.bi,A.G(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.e8w,w,w,w),B.ag,D.a2q],x.p),B.i,w,B.d,B.e,0,w),w)},
axz(d,e,f,g,h){var w=null,v=h==null,u=v?B.K:h,t=A.r(10)
v=v?A.ai(D.xC,1):w
return A.ce(w,A.w(B.v,A.G(A.a([A.an(e,g,w,w,w,16),B.aY,A.d(d,w,w,w,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,13.5,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,D.aJG,new A.u(u,w,v,t,w,w,B.l),w,44,w,w,B.nI,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
aeN(d,e,f){return this.axz(d,e,f,B.f,null)}}
C.LU.prototype={
J(){return new C.b1D(A.ar(x.N))}}
C.b1D.prototype={
a2(){this.a7()
this.ns()},
ns(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$ns=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hv(q.a1("jurisprudencia_prontas").ar(0,y.d).a8("tribunal",s.a.c.toUpperCase()).bh(0,"ramo",!0).bh(0,"assunto",!0).bh(0,"ordem",!0).bh(0,"titulo",!0)),$async$ns)
case 6:q=m.bI(e,C.f9d(),x.k)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.dw7(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.dw8(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$ns,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,l=o.a.c.toUpperCase()==="STF"?D.dHQ:D.dId,k=B.b.p(o.e).toLowerCase(),j=o.d
if(j==null)j=D.cBx
j=J.c_(j,new C.dwe(k))
w=A.I(j,j.$ti.i("N.E"))
v=C.f3G(w)
j=o.a.c
u=B.f.j(0.95)
t=A.r(999)
s=x.p
j=C.euF(A.w(n,A.G(A.a([A.an(B.cW,B.nm.j(0.7),n,n,n,18),A.a1(A.d2(n,B.t,!1,n,!0,B.u,n,A.d4(),n,n,n,n,n,n,2,A.er(n,B.jU,n,D.a0Z,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.ae(n,n,B.nm.j(0.5),n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),"Buscar tema ou ramo",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.dwf(o),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,D.e66,!0,B.ah,n,B.b0,n,n,n,n),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(u,n,n,t,n,n,B.l),n,n,n,n,B.ci,n,n,n),d,"Cole\xe7\xf5es",B.dV,n,!1,l.b,l.a.toUpperCase(),j.toUpperCase())
if(o.d==null)u=D.dnw
else if(v.length===0){u=A.r(16)
t=A.ai(D.xC,1)
u=A.w(n,A.x(A.a([D.erp,B.ai,A.d("A cole\xe7\xe3o de "+o.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",n,n,n,n,n,K.f7,B.I,n,n)],s),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.u(n,n,t,u,n,n,B.l),n,n,n,n,B.c1,n,n,n)}else{u=A.a([],s)
for(t=v.length,r=k.length!==0,q=0;q<v.length;v.length===t||(0,A.L)(v),++q){p=v[q]
B.c.v(u,A.a([o.bxH(p.a,p.b,r),B.z],s))}u=A.x(u,B.i,n,B.d,B.e,0,B.j)}return A.bB(n,B.L,A.by(!0,n,A.a([j,new A.B(new A.P(m,24,m,0),A.aO(new A.b7(Y.oF,u,n),n,n,n),n)],s),n,n,D.N5,n,n,B.C,!1),n,n,n)},
bxH(d,e,f){var w,v,u,t=null,s=f||this.f.k(0,d),r=A.r(16),q=A.ai(E.k_,1),p=A.d(d,t,t,t,t,t,B.h3,t,t,t),o=J.Q(e),n=o.gD(e),m=o.gD(e)===1?"":"s",l=x.p
m=A.a1(A.x(A.a([p,B.aP,A.d(""+n+" tema"+m,t,t,t,t,t,W.mZ,t,t,t)],l),B.n,t,B.d,B.e,0,B.j),1)
p=A.a([A.ce(t,new A.B(B.fQ,A.G(A.a([m,A.an(s?Ag.Et:Ah.pi,B.a6,t,t,t,18)],l),B.i,t,B.d,B.e,0,t),t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dwb(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)],l)
if(s){n=A.a([E.p5],l)
for(w=0;w<o.gD(e);++w){m=A.a([],l)
if(o.h(e,w).d.length!==0){v=o.h(e,w)
u=B.an.j(0.85)
m.push(A.d(v.d.toUpperCase(),t,t,t,t,t,new A.v(!0,u,t,t,t,t,10.5,B.V,t,0.8,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t))}m.push(A.d(o.h(e,w).e,t,t,t,t,t,B.J8,t,t,t))
m=A.a([A.ce(t,new A.B(Ap.ef,A.G(A.a([new A.aR(1,B.O,A.x(m,B.n,t,B.d,B.e,0,B.j),t),F.EY],l),B.i,t,B.d,B.e,0,t),t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dwc(this,e,w),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)],l)
if(w<o.gD(e)-1)m.push(D.b4h)
B.c.v(n,m)}B.c.v(p,n)}return A.w(t,A.x(p,B.i,t,B.d,B.e,0,B.j),B.h,t,t,new A.u(B.x,t,q,r,t,t,B.l),t,t,t,t,t,t,t,t)}}
C.Si.prototype={
J(){return new C.b1C()}}
C.b1C.prototype={
a2(){var w=this
w.a7()
w.d=w.a.e
w.a0h()},
a0h(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a0h=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.d!=null){r.e=!1
r.C0(!1)
w=1
break}t=4
p={}
p.a=null
r.a.toString
o=$.b3().b
o===$&&A.e()
o=o.a1("jurisprudencia_prontas").ar(0,y.d)
n=r.a.d
w=7
return A.b(C.Hv(o.a8("slug",A.kY(n,0,n.length,B.aX,!1)).c0(1)),$async$a0h)
case 7:m=e
q=m
if(J.bT(q))p.a=C.emF(J.eE(q))
if(r.c==null){w=1
break}r.l(new C.dw0(p,r))
if(p.a!=null)r.C0(!1)
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null)r.l(new C.dw1(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a0h,v)},
C0(d){return this.bmN(d)},
bmN(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$C0=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.d
if(o==null){w=1
break}r.l(new C.dvY(r))
t=4
r.a.toString
w=7
return A.b(r.ZT(o,d),$async$C0)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.dvZ(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.dw_(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$C0,v)},
ZT(d,e){return this.bfp(d,e)},
bfp(a1,a2){var w=0,v=A.m(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ZT=A.i(function(a3,a4){if(a3===1)return A.j(a4,v)
for(;;)switch(w){case 0:d=$.b3().b
d===$&&A.e()
d=d.ax
d===$&&A.e()
t=x.N
a0=C
w=3
return A.b(d.rs("jurisprudencia-prontas-scrape",A.a7(["pesquisa_id",a1.a,"force",a2],t,x.K)).aw(0,B.nE),$async$ZT)
case 3:s=a0.dTr(a4.a)
d=A.a([],x.C)
r=x.g.a(s.h(0,"acordaos"))
r=J.af(r==null?B.d8:r)
q=x.f
p=x.z
while(r.t()){o=r.gC(r)
if(q.b(o)){n=J.cK(o,t,p)
m=n.h(0,"id")
if(m!=null)B.b.p(J.a0(m))
m=n.h(0,"ordem")
if(typeof m=="number")B.k.ab(m)
else{m=m==null?null:B.b.p(J.a0(m))
A.be(m==null?"":m,null)}m=n.h(0,"titulo")
m=m==null?null:B.b.p(J.a0(m))
if(m==null)m=""
l=n.h(0,"orgao")
l=l==null?null:B.b.p(J.a0(l))
if(l==null)l=""
k=n.h(0,"relator")
k=k==null?null:B.b.p(J.a0(k))
if(k==null)k=""
j=n.h(0,"data_julgamento")
j=j==null?null:B.b.p(J.a0(j))
if(j==null)j=""
i=n.h(0,"data_publicacao")
if(i!=null)B.b.p(J.a0(i))
i=n.h(0,"ementa")
i=i==null?null:B.b.p(J.a0(i))
if(i==null)i=""
h=n.h(0,"url_inteiro_teor")
h=h==null?null:B.b.p(J.a0(h))
if(h==null)h=""
g=n.h(0,"observacao")
g=g==null?null:B.b.p(J.a0(g))
if(g==null)g=""
f=n.h(0,"url_pdf")
f=f==null?null:B.b.p(J.a0(f))
if(f==null)f=""
e=n.h(0,"ementa_refinada")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""
n=n.h(0,"observacao_refinada")
n=n==null?null:B.b.p(J.a0(n))
d.push(new C.a6a(m,l,k,j,i,h,g,f,e,n==null?"":n))}}u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ZT,v)},
A(d){var w,v,u=this,t=null,s=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,r=u.d,q=u.a.c,p=r==null,o=p?t:r.e
if(o==null)o=""
if(p)w=""
else{w=r.c
v=r.d
w=(w+(v.length!==0?" \xb7 "+v:"")).toUpperCase()}p=p?t:new C.dw6(u)
return A.bB(t,B.L,A.by(!0,t,A.a([C.euF(t,d,"Pesquisa Pronta",B.dV,p,u.r,w,o,q.toUpperCase()),new A.B(new A.P(s,24,s,0),A.aO(new A.b7(An.XE,u.bF3(r),t),t,t,t),t)],x.p),t,t,D.N5,t,t,B.C,!1),t,t,t)},
bF3(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e)return D.dnh
if(d==null){w=A.r(16)
return A.w(k,D.b_N,B.h,k,k,new A.u(k,k,A.ai(D.xC,1),w,k,k,B.l),k,k,k,k,B.c1,k,k,k)}v=l.f
w=d.c
u=d.d
t=x.p
u=A.a([D.bva,B.aY,A.a1(A.d(w+(u.length!==0?" \xb7 "+u:""),k,k,k,k,k,W.mZ,k,k,k),1)],t)
w=v!=null
if(w){s=J.Q(v)
r=s.gD(v)
s=s.gD(v)===1?"":"S"
u.push(A.d(""+r+" AC\xd3RD\xc3O"+s,k,k,k,k,k,D.UL,k,k,k))}u=A.a([A.G(u,B.i,k,B.d,B.e,0,k),B.a8],t)
if(w)w=l.r&&J.bA(v)
else w=!0
if(w)u.push(new A.B(U.uz,A.G(A.a([D.TT,B.ag,A.d("Buscando ac\xf3rd\xe3os no "+l.a.c.toUpperCase()+"\u2026",k,k,k,k,k,S.mY,k,k,k)],t),B.i,k,B.ap,B.e,0,k),k))
else if(l.w!=null){w=B.cx.j(0.1)
s=A.r(16)
r=A.ai(B.cx.j(0.4),1)
q=l.w
q.toString
u.push(A.w(k,A.x(A.a([D.elU,B.aa,A.d(q,k,k,k,k,k,B.by,k,k,k),B.z,l.azL("Tentar novamente",I.hd,new C.dw2(l))],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(w,k,r,s,k,k,B.l),k,k,k,k,B.af,k,k,k))}else{w=J.Q(v)
if(w.gae(v)){w=A.r(16)
s=A.ai(D.xC,1)
u.push(A.w(k,A.x(A.a([D.ejt,B.ai,D.evY,B.a8,l.azL("Abrir no "+l.a.c.toUpperCase(),H.hy,new C.dw3(d))],t),B.i,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(k,k,s,w,k,k,B.l),k,k,k,k,B.c1,k,k,k))}else{s=A.r(16)
r=A.ai(D.oZ,1)
q=A.a([],t)
for(p=0;p<w.gD(v);++p){o=A.a([A.d(w.h(v,p).c,k,1,B.y,k,k,B.iB,k,k,k)],t)
if(w.h(v,p).e.length!==0||w.h(v,p).f.length!==0){n=A.a([],t)
if(w.h(v,p).e.length!==0){m=w.h(v,p)
n.push(A.G(A.a([A.an(B.k6,B.a6,k,k,k,11),B.bG,A.d(m.e,k,k,k,k,k,F.B2,k,k,k)],t),B.i,k,B.d,B.F,0,k))}if(w.h(v,p).f.length!==0){m=w.h(v,p)
n.push(A.G(A.a([A.an(Z.rf,B.a6,k,k,k,11),B.bG,A.d(m.f,k,k,k,k,k,F.B2,k,k,k)],t),B.i,k,B.d,B.F,0,k))}B.c.v(o,A.a([B.aa,new A.o_(B.aG,10,0,B.aW,n,k)],t))}o=A.a([A.ce(k,new A.B(B.hw,A.G(A.a([new A.aR(1,B.O,A.x(o,B.n,k,B.d,B.e,0,B.j),k),F.EY],t),B.n,k,B.d,B.e,0,k),k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.dw4(l,v,p),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],t)
if(p<w.gD(v)-1)o.push(E.p5)
B.c.v(q,o)}w=A.w(k,A.x(q,B.i,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(B.x,k,r,s,k,k,B.l),k,k,k,k,k,k,k,k)
s=A.r(16)
r=A.ai(D.oZ,1)
B.c.v(u,A.a([w,B.z,A.ce(k,A.w(B.v,A.G(A.a([D.bw2,B.N,new A.bU(1,B.ar,A.d("VER TUDO NO PORTAL OFICIAL DO "+l.a.c.toUpperCase(),k,1,B.y,k,k,Q.UR,k,k,k),k)],t),B.i,k,B.d,B.F,0,k),B.h,k,k,new A.u(k,k,r,s,k,k,B.l),k,k,k,k,B.fQ,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.dw5(d),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],t))}}return A.x(u,B.n,k,B.d,B.e,0,B.j)},
azL(d,e,f){var w=null,v=A.r(999)
return A.ce(w,A.w(w,A.G(A.a([A.an(e,B.f,w,w,w,13),B.aY,A.d(d.toUpperCase(),w,w,w,w,w,B.axM,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.u(B.jq,w,w,v,w,w,B.l),w,w,w,w,B.qX,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bdp(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dvX(d),w,v,!0,!0,!0,G.dO,w,w,!1,!1,x.H)}}
C.Tt.prototype={
J(){return new C.ajz()}}
C.ajz.prototype={
gaeQ(){var w=this.d
return w===$?this.d=this.a.c:w},
PG(d){return this.bqd(d)},
bqd(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$PG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=C.ezi(t.gaeQ())
r=A.a5(d)
q=new A.eU(new A.X(d,new C.cb7(s),r.i("X<1>")),new C.cb8(s),r.i("eU<1,c>")).a5(0,"\n\n---\n\n")
if(q.length===0){t.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=1
break}r=t.c
r.toString
w=3
return A.b(C.auB(r,q),$async$PG)
case 3:case 1:return A.k(u,v)}})
return A.l($async$PG,v)},
be_(){var w,v,u,t,s,r,q=null,p=C.ezi(this.gaeQ()),o=x.N,n=x.v,m=A.J(o,n)
for(w=["ementa","tema","tese"],v=w.length,u=0;u<v;++u){t=w[u]
s=p.h(0,t)
m.n(0,t,(s==null?"":s).length!==0)}r=A.a7(["ementa",!1,"tema",!1,"tese",!1],o,n)
o=this.c
o.toString
A.dL(B.L,q,new C.cb6(this,m,r),q,o,!0,!0,!0,G.dO,q,q,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.gaeQ(),m=n.Q,l=m.length!==0
m=l?m:n.w
w=n.as
w=w.length!==0?w:n.y
v=A.ad(d,B.Y,x.w).w
u=A.d(n.c,o,o,o,o,o,L.ea,o,o,o)
t=x.p
s=A.a([],t)
r=n.d
if(r.length!==0)s.push(p.ajs(Ae.nP,r))
r=n.e
if(r.length!==0)s.push(p.ajs(B.k6,r))
r=n.f
if(r.length!==0)s.push(p.ajs(Z.rf,r))
u=A.x(A.a([u,B.M,A.cG(B.aG,s,B.aW,o,4,12)],t),B.n,o,B.d,B.e,0,B.j)
s=A.a([],t)
if(m.length!==0)s.push(p.azo("Ementa",m,l?"Refinado por IA":o))
if(w.length!==0)B.c.v(s,A.a([B.a8,p.bjG("Observa\xe7\xe3o",w)],t))
l=A.a1(A.by(!0,o,s,o,o,D.b8m,o,o,B.C,!1),1)
s=n.x
r=A.a1(p.aeM("Inteiro teor",B.bW,B.jq,B.f,s.length===0?o:new C.cb9(n)),1)
q=n.z
return new A.aa(o,v.a.b*0.85,A.x(A.a([new A.B(Ad.Nz,u,o),E.p5,l,A.w(o,A.G(A.a([r,B.N,A.a1(p.aeM("Baixar PDF",Af.P0,B.cx,B.f,(q.length!==0?q:s).length===0?o:new C.cba(n)),1),B.N,A.a1(p.aeM("Copiar",M.mq,B.aq,B.D,p.gbdZ()),1)],t),B.i,o,B.d,B.e,0,o),B.h,o,o,D.XN,o,o,o,o,B.mj,o,o,o)],t),B.i,o,B.d,B.e,0,B.j),o)},
ajs(d,e){var w=null
return A.G(A.a([A.an(d,B.a6,w,w,w,12),B.bG,A.d(e,w,w,w,w,w,B.dz,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
azo(d,e,f){var w,v,u=null,t=A.r(16),s=A.ai(E.k_,1),r=x.p,q=A.a([A.d(d.toUpperCase(),u,u,u,u,u,D.UL,u,u,u),B.bJ],r)
if(f!=null){w=B.an.j(0.15)
v=A.r(999)
q.push(A.w(u,A.G(A.a([D.byP,B.bG,A.d(f.toUpperCase(),u,u,u,u,u,D.e3C,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.l),u,u,u,u,B.hx,u,u,u))}return A.w(u,A.x(A.a([A.G(q,B.i,u,B.d,B.e,0,u),B.M,C.fer(e)],r),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.u(B.x,u,s,t,u,u,B.l),u,u,u,u,B.af,u,u,u)},
bjG(d,e){return this.azo(d,e,null)},
aeM(d,e,f,g,h){var w=null,v=h==null,u=v?D.a_n:f,t=A.r(16),s=A.an(e,v?B.a6:g,w,w,w,16)
return A.ce(w,A.w(w,A.x(A.a([s,B.aa,A.d(d.toUpperCase(),w,w,w,w,w,A.ae(w,w,v?B.a6:g,w,w,w,w,w,w,w,w,10,w,w,B.V,w,w,!0,w,0.8,w,w,w,w,w,w),w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,new A.u(u,w,w,t,w,w,B.l),w,w,w,w,B.mh,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)}}
C.M9.prototype={
J(){return new C.b1U()}}
C.b1U.prototype={
a2(){this.a7()
this.ns()},
ns(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$ns=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hv(q.a1("jurisprudencia_teses_edicoes").ar(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").a8("tribunal",s.a.c.toUpperCase()).bh(0,"edicao",!1)),$async$ns)
case 6:q=m.bI(e,C.f9e(),x.y)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.dI1(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.dI2(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$ns,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ad(d,B.Y,n).w.a.a>=1024,l=m?56:16,k=B.b.p(p.e),j=p.d
if(j==null)j=D.cBu
k=J.c_(j,new C.dI5(k.toLowerCase()))
w=A.I(k,k.$ti.i("N.E"))
k=p.a.c.toUpperCase()==="STJ"?D.a7j:D.aar
n=A.ad(d,B.bz,n).w
j=x.p
v=A.G(A.a([new A.dN(new C.dI6(d),"Voltar",o),A.a1(A.x(A.a([A.d("JURISPRUD\xcaNCIA",o,o,o,o,o,A.ae(o,o,B.f.j(0.7),o,o,o,o,o,o,o,o,10,o,o,o,o,o,!0,o,2.4,o,o,o,o,o,o),o,o,o),A.d("TESES DO "+p.a.c.toUpperCase(),o,o,o,o,o,D.ay1,o,o,o)],j),B.i,o,B.d,B.e,0,B.j),1),A6.oe],j),B.i,o,B.d,B.e,0,o)
u=B.f.j(0.15)
t=A.r(16)
s=A.ai(B.f.j(0.25),1)
r=p.a.c
u=A.w(o,A.an(r.toUpperCase()==="STJ"?B.cb:B.eg,B.f,o,o,o,32),B.h,o,o,new A.u(u,o,s,t,o,o,B.l),o,64,o,o,o,o,o,64)
t=r.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
t=A.d(t,o,o,o,o,o,A.ae(o,o,B.f.j(0.85),o,o,o,o,o,o,o,o,14,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),B.I,o,o)
s=B.f.j(0.95)
r=A.r(999)
k=A.w(o,A.x(A.a([new A.B(new A.P(16,n.r.b+12,16,8),v,o),new A.B(D.a1T,A.x(A.a([u,B.J,D.en3,B.aa,t,B.aK,new A.b7(A1.tS,A.w(o,A.G(A.a([A.an(B.cW,B.D.j(0.6),o,o,o,18),A.a1(A.d2(o,B.t,!1,o,!0,B.u,o,A.d4(),o,o,o,o,o,o,2,A.er(o,B.jU,o,D.a0Z,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ae(o,o,B.D.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar edi\xe7\xe3o ou ramo do direito",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dI7(p),o,o,o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,D.e1Z,!0,B.ah,o,B.b0,o,o,o,o),1)],j),B.i,o,B.d,B.e,0,o),B.h,o,o,new A.u(s,o,o,r,o,o,B.l),o,o,o,o,B.ci,o,o,o),o)],j),B.i,o,B.d,B.e,0,B.j),o)],j),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.u(o,o,o,D.aIn,o,new A.b1(B.aN,B.b5,B.P,k,B.dM,o),B.l),o,o,o,o,o,o,o,o)
if(p.d==null)n=D.dmx
else if(w.length===0)n=D.dnr
else if(m){n=A.a([],j)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.L)(w),++q)n.push(p.aAC(w[q]))
n=A2.uV(4.6,n,2,14,o,o,14,B.d9,!0)}else{n=A.a([],j)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.L)(w),++q)B.c.v(n,A.a([p.aAC(w[q]),B.z],j))
n=A.x(n,B.i,o,B.d,B.e,0,B.j)}return A.bB(o,B.L,A.by(!0,o,A.a([k,new A.B(new A.P(l,24,l,0),A.aO(new A.b7(A5.BU,n,o),o,o,o),o)],j),o,o,D.N5,o,o,B.C,!1),o,o,o)},
aAC(d){var w,v,u=null,t=A.r(16),s=A.ai(E.k_,1),r=this.a.c.toUpperCase()==="STJ"?D.a7j:D.aar,q=B.D.j(0.6),p=A.r(4),o=x.p
r=A.w(u,new A.aL(B.Q,u,B.X,B.u,A.a([D.aSn,A.ba(6,A.w(u,A.d("n. "+d.c,u,u,u,u,u,B.awy,u,u,u),B.h,u,u,new A.u(q,u,u,p,u,u,B.l),u,u,u,u,B.r0,u,u,u),u,u,6,u,u,u)],o),u),B.h,u,u,new A.u(u,u,u,Ai.x9,u,new A.b1(B.aN,B.b5,B.P,r,u,u),B.l),u,86,u,u,u,u,u,82)
p=A.d(d.d,u,2,B.y,u,u,D.e3y,u,u,u)
q=d.e
q=q.length!==0?q+" \xb7 ":""
w=d.r
v=w===1?"":"s"
return A.ce(u,A.w(u,A.G(A.a([r,A.a1(new A.B(Aj.Nf,A.x(A.a([p,B.aa,A.d(q+w+" tese"+v,u,1,B.y,u,u,B.by,u,u,u)],o),B.n,u,B.ap,B.e,0,B.j),u),1),A.w(u,D.bAu,B.h,u,u,new A.u(B.x,u,A.ai(D.oZ,1),u,u,u,B.ac),u,36,u,B.ux,u,u,u,36)],o),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.u(B.x,u,s,t,u,u,B.l),u,u,u,u,u,u,u,u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dI3(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)},
be5(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dI0(this,d),w,v,!0,!0,!0,G.dO,w,w,!1,!1,x.H)}}
C.TR.prototype={
J(){return new C.aS6()}}
C.aS6.prototype={
a2(){this.a7()
this.ns()},
ns(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$ns=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hv(q.a1("jurisprudencia_teses_itens").ar(0,"id, edicao_id, edicao, numero, tese, julgados").a8("tribunal",s.a.c).a8("edicao",s.a.d.c).bh(0,"numero",!0)),$async$ns)
case 6:q=m.bI(e,C.f9f(),x.W)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.clB(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.clC(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$ns,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a.d,m=B.b.p(p.e),l=p.d
if(l==null)l=D.cBw
m=J.c_(l,new C.clE(m.toLowerCase()))
w=A.I(m,m.$ti.i("N.E"))
m=A.ad(d,B.Y,x.w).w
l=A.bd(o,o,o,o,P.ev,o,o,new C.clF(d),o,o,o,"Fechar",o)
v=n.e
v=v.length!==0?" \xb7 "+v.toUpperCase():""
u=x.p
v=A.a1(A.x(A.a([A.d("EDI\xc7\xc3O N. "+n.c+v,o,1,B.y,o,o,Am.UO,o,o,o),A.d(n.d,o,1,B.y,o,o,L.ea,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)
t=p.a.e.j(0.15)
s=A.r(999)
r=A.ai(p.a.e.j(0.4),1)
s=A.G(A.a([l,v,A.w(o,A.d(""+n.r+" teses",o,o,o,o,o,A.ae(o,o,p.a.e,o,o,o,o,o,o,o,o,11,o,o,B.q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.u(t,o,r,s,o,o,B.l),o,o,o,o,B.fr,o,o,o)],u),B.i,o,B.d,B.e,0,o)
r=A.ae(o,o,B.f.j(0.45),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
r=A.x(A.a([s,B.z,A.d2(o,B.t,!1,o,!0,B.u,o,A.d4(),o,o,o,o,o,o,2,A.er(o,new A.cf(4,A.r(999),D.BO),o,B.mh,o,o,o,o,!0,new A.cf(4,A.r(999),D.BO),o,o,o,o,o,B.x,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,"Buscar nesta edi\xe7\xe3o\u2026",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,D.a4M,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.clG(p),o,o,o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,B.l4,!0,B.ah,o,B.b0,o,o,o,o)],u),B.i,o,B.d,B.e,0,B.j)
if(p.d==null)l=D.YO
else if(w.length===0)l=D.aRE
else{l=A.a([],u)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.L)(w),++q)B.c.v(l,A.a([new C.aiW(w[q],p.a.e,o),B.M],u))
l=A.by(!0,o,l,o,o,D.b6l,o,o,B.C,!1)}return new A.aa(o,m.a.b*0.92,A.x(A.a([new A.B(Al.a1l,r,o),E.p5,A.a1(l,1)],u),B.i,o,B.d,B.e,0,B.j),o)}}
C.aiW.prototype={
J(){return new C.aOg()}}
C.aOg.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=A.r(12),n=A.ai(E.k_,1)
q=A.d(B.b.aV(B.m.q(p.c),2,"0"),r,r,r,r,r,A.ae(r,r,q.d,r,r,r,r,r,r,r,r,11,r,r,B.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=A.a1(A.d(p.d,r,r,r,r,r,D.e1Y,r,r,r),1)
v=s.e
u=v?B.dL:M.mq
t=x.p
u=A.a([A.G(A.a([new A.B(Ak.iN,q,r),B.ag,w,B.aY,A.ce(r,A.w(r,A.an(u,v?B.an:B.f,r,r,r,14),B.h,r,r,B.XQ,r,32,r,r,r,r,r,32),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c8a(s,p),r,r,r,r,r,r,r,r,r,r,r,!1,B.at)],t),B.n,r,B.d,B.e,0,r)],t)
q=p.e
if(q.length!==0){w=s.d?"Ocultar julgados":"Ver julgados"
w=A.a([B.M,A.ce(r,A.d(w.toUpperCase(),r,r,r,r,r,Q.q2,r,r,r),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c8b(s),r,r,r,r,r,r,r,r,r,r,r,!1,B.at)],t)
if(s.d)B.c.v(w,A.a([B.M,E.p5,B.M,A.d(q,r,r,r,r,r,Ab.ayg,r,r,r)],t))
B.c.v(u,w)}return A.w(r,A.x(u,B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.u(B.x,r,n,o,r,r,B.l),r,r,r,r,B.bf,r,r,r)}}
var z=a.updateTypes(["C(wx)","a3<~>()","K<ve>()","C(Jv)","p(p,wx)","c(wx)","c(Jv)","Tv(A)","C(ve)","Si(A)","Tt(A)","~()","C(Gx)","TR(A)","C(Gy)","ve(S<c,@>)","Gx(S<c,@>)","Gy(S<c,@>)"])
C.btf.prototype={
$1(d){return d.length!==0},
$S:1}
C.e30.prototype={
$1(d){return d.length!==0},
$S:1}
C.e31.prototype={
$1(d){var w=A.V("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.e32.prototype={
$1(d){return A.hb(d.toLowerCase(),A.V("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.e33(),null)},
$S:6}
C.e33.prototype={
$1(d){return A.n(d.dC(1))+d.dC(2).toUpperCase()},
$S:14}
C.dW1.prototype={
$0(){return A.a([],x.B)},
$S:z+2}
C.e5k.prototype={
$1(d){var w=d.dC(1)
w.toString
return w},
$S:14}
C.e3G.prototype={
$1(d){var w=A.a4(d,"\\","\\\\")
w=A.a4(w,"(","\\(")
return A.a4(w,")","\\)")},
$S:6}
C.e3H.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=A.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){for(t=B.b.dw(w[u],A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
if(p.length===0)continue
if(r.length===0)r=p
else{o=r+" "+p
if(o.length<=e)r=o
else{n.push(r)
r=p}}}n.push(r)}return n},
$S:537}
C.dgr.prototype={
$0(){var w=this.a
if(this.b)w.r=!0
else w.f=!0
w.e=null},
$S:0}
C.dgs.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=A.cs(u.e,x.N)
v.y=w
v.r=v.f=!1},
$S:0}
C.dgt.prototype={
$0(){var w=this.a
w.e=this.b
w.r=w.f=!1},
$S:0}
C.dgO.prototype={
$1(d){var w=this.a
if(w.bvb(d))w=w.w!=="favoritos"||w.y.k(0,d.a)
else w=!1
return w},
$S:z+3}
C.dgP.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.dgn.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.dgo.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.dgq.prototype={
$0(){var w=this.a.c
w.toString
return A.dt(w)},
$S:0}
C.dgp.prototype={
$0(){return this.a.II(!0)},
$S:0}
C.dgF.prototype={
$1(d){var w=this.a
return w.l(new C.dgE(w,d))},
$S:2}
C.dgE.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dgG.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dgH.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.dgI.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dgJ.prototype={
$1(d){return d.c},
$S:z+5}
C.dgK.prototype={
$2(d,e){var w=new C.dgL()
return J.qU(w.$1(d),w.$1(e))},
$S:60}
C.dgL.prototype={
$1(d){var w
if(d==="STF")w=0
else w=d==="STJ"?1:2
return w},
$S:94}
C.dgN.prototype={
$0(){var w=this.a
return w.l(new C.dgM(w,this.b))},
$S:0}
C.dgM.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dgu.prototype={
$1(d){return B.b.p(d.b)},
$S:z+6}
C.dgv.prototype={
$1(d){return d.length!==0},
$S:1}
C.dgw.prototype={
$0(){return this.a.bdN(this.b)},
$S:0}
C.dgy.prototype={
$0(){return C.No(this.a)},
$S:0}
C.dgx.prototype={
$0(){return this.a.II(!0)},
$S:0}
C.dgl.prototype={
$1(d){return new A.lD(new C.dgk(this.a,this.b),null)},
$S:81}
C.dgk.prototype={
$2(d,e){var w,v=null,u=A.ad(d,B.Y,x.w).w,t=this.b,s=C.eds(t.c),r=A.r(6),q=t.d,p=q.length,o=p===1?"item":"itens",n=x.p
r=A.G(A.a([A.a1(A.x(A.a([A.G(A.a([s,B.aY,A.w(v,A.d(""+p+" "+o,v,v,v,v,v,T.wG,v,v,v),B.h,v,v,new A.u(B.x,v,v,r,v,v,B.l),v,v,v,v,B.hx,v,v,v)],n),B.i,v,B.d,B.e,0,v),B.Z,A.d(t.b,v,v,v,v,v,A3.Jj,v,v,v)],n),B.n,v,B.d,B.e,0,B.j),1),A.bd(v,v,v,v,P.ev,v,v,new C.dgi(d),v,v,v,"Fechar",v)],n),B.n,v,B.d,B.e,0,v)
o=A.a([],n)
for(s=q.length,p=this.a,w=0;w<q.length;q.length===s||(0,A.L)(q),++w)B.c.v(o,A.a([p.bnd(t,q[w],new C.dgj(e)),B.z],n))
return new A.aa(v,u.a.b*0.9,A.x(A.a([new A.B(D.a1F,r,v),E.p5,A.a1(A.by(!0,v,o,v,v,D.b7f,v,v,B.C,!1),1)],n),B.i,v,B.d,B.e,0,B.j),v)},
$S:635}
C.dgi.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dgj.prototype={
$0(){return this.a.$1(new C.dgh())},
$S:0}
C.dgh.prototype={
$0(){},
$S:0}
C.dgA.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.Oe(u.b,u.c),$async$$0)
case 2:u.d.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dgB.prototype={
$0(){return this.a.aHq(this.b,this.c,"tese")},
$S:0}
C.dgC.prototype={
$0(){return this.a.aHq(this.b,this.c,"ementa")},
$S:0}
C.dgD.prototype={
$0(){var w,v,u,t=this.b,s=A.a([t.b,t.x,t.c,t.gwB()],x.s)
if(t.grN().length!==0)s.push("TESE:\n"+t.grN())
w=t.r
v=w.length!==0
if((v?w:t.d).length!==0)s.push("EMENTA:\n"+(v?w:t.d))
u=new A.X(s,new C.dgz(),x.U).a5(0,"\n\n")
t=this.a.c
t.toString
C.auB(t,u)},
$S:0}
C.dgz.prototype={
$1(d){return d.length!==0},
$S:1}
C.dgm.prototype={
$1(d){var w=this,v=w.a,u=C.ey0(v.gvN())
v=v.a.d
v=A.kY(v,0,v.length,B.aX,!1)
return new C.Tv(w.b,w.c,w.d,u,B.b.p(A.a4(v,"Art.","")),null)},
$S:z+7}
C.cbQ.prototype={
$1(d){var w=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a4(d,w," ")).toLowerCase()},
$S:6}
C.cbN.prototype={
$0(){var w=this.a
w.e=!0
w.d=null},
$S:0}
C.cbO.prototype={
$0(){var w="explicacao",v=this.a,u=this.b
v.d=C.vT(u.h(0,w)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vT(u.h(0,w))
v.e=!1},
$S:0}
C.cbP.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cbS.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cbT.prototype={
$0(){return C.No(this.a.z)},
$S:0}
C.cbU.prototype={
$0(){var w=this.b,v=A.a([w.b,w.x,w.c,w.gwB()],x.s),u=this.a
if(u.gRO())v.push("TESE:\n"+w.grN())
if(u.gRN()){u=w.r
v.push("EMENTA:\n"+(u.length!==0?u:w.d))}C.auB(this.c,new A.X(v,new C.cbR(),x.U).a5(0,"\n\n"))},
$S:0}
C.cbR.prototype={
$1(d){return d.length!==0},
$S:1}
C.dTT.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.dw7.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dw8.prototype={
$0(){return this.a.d=A.a([],x.B)},
$S:0}
C.dwe.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.e.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.d.toLowerCase(),w)},
$S:z+8}
C.dwf.prototype={
$1(d){var w=this.a
return w.l(new C.dwd(w,d))},
$S:2}
C.dwd.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dwb.prototype={
$0(){var w=this.a
return w.l(new C.dwa(w,this.b))},
$S:0}
C.dwa.prototype={
$0(){var w=this.a.f,v=this.b
if(w.k(0,v))w.H(0,v)
else w.E(0,v)},
$S:0}
C.dwc.prototype={
$0(){var w=this.a,v=w.c
v.toString
w=A.bo(new C.dw9(w,this.b,this.c),null,x.z)
return A.ag(v,!1).al(w)},
$S:0}
C.dw9.prototype={
$1(d){var w=this.a,v=w.a.c,u=this.b,t=this.c,s=J.Q(u),r=s.h(u,t)
t=s.h(u,t)
w.a.toString
return new C.Si(v.toUpperCase(),r.f,t,null,null,null)},
$S:z+9}
C.dw0.prototype={
$0(){var w=this.b
w.d=this.a.a
w.e=!1},
$S:0}
C.dw1.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dvY.prototype={
$0(){var w=this.a
w.r=!0
w.w=null},
$S:0}
C.dvZ.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.dw_.prototype={
$0(){var w=this.a
w.w="Falha ao carregar ac\xf3rd\xe3os"
w.f=A.a([],x.C)
w.r=!1},
$S:0}
C.dw6.prototype={
$0(){return this.a.C0(!0)},
$S:0}
C.dw2.prototype={
$0(){return this.a.C0(!0)},
$S:0}
C.dw3.prototype={
$0(){return C.No(this.a.r)},
$S:0}
C.dw4.prototype={
$0(){return this.a.bdp(J.t(this.b,this.c))},
$S:0}
C.dw5.prototype={
$0(){return C.No(this.a.r)},
$S:0}
C.dvX.prototype={
$1(d){return new C.Tt(this.a,null)},
$S:z+10}
C.cb7.prototype={
$1(d){var w=this.a.h(0,d)
return(w==null?"":w).length!==0},
$S:1}
C.cb8.prototype={
$1(d){return A.n(D.d50.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:6}
C.cb6.prototype={
$1(d){return new A.lD(new C.cb5(this.a,this.b,this.c),null)},
$S:81}
C.cb5.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=x.p,h=A.a([],i)
for(w=this.b,v=A.M(w).i("bp<2>"),u=this.a,t=0;t<4;++t){s={}
r=D.cs3[t]
s.a=null
q=s.a=r.a
p=q==="all"
if(p)o=new A.bp(w,v).aO(0,new C.caW())
else{o=w.h(0,q)
o.toString}s=o?new C.caX(s,u,d,w):j
o=new A.ao(16,16)
n=new A.av(D.oZ,1,B.B,-1)
if(p)p=new A.bp(w,v).aO(0,new C.caY())
else{p=w.h(0,q)
p.toString}p=p?B.f:B.a6.j(0.45)
h.push(A.ce(j,A.w(B.v,A.d(r.b,j,j,j,j,j,new A.v(!0,p,j,j,j,j,10.5,B.V,j,0.6,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.I,j,j),B.h,j,j,new A.u(B.x,j,new A.bs(n,n,n,n),new A.aC(o,o,o,o),j,j,B.l),j,j,j,j,B.ft,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,j,j,j,j,j,j,j,j,j,!1,B.at))}h=A.a([D.aC7,B.aa,D.aCe,B.J,A2.uV(3.4,h,2,8,j,j,8,B.d9,!0),B.J,D.aCa,B.M],i)
for(v=["ementa","tema","tese"],s=v.length,r=this.c,t=0;t<s;++t){m=v[t]
p=w.h(0,m)
p.toString
p=p?new C.caZ(e,r,m):j
o=new A.ao(16,16)
n=new A.av(D.oZ,1,B.B,-1)
l=r.h(0,m)
k=w.h(0,m)
k.toString
l=Aa.e7O(B.an,j,j,k?new C.cb_(e,r,m):j,j,!1,l,j)
k=w.h(0,m)
k.toString
k=k?B.f:B.a6.j(0.45)
l=A.a([l,A.d(m.toUpperCase(),j,j,j,j,j,new A.v(!0,k,j,j,j,j,11,B.V,j,0.8,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],i)
k=w.h(0,m)
k.toString
if(!k)B.c.v(l,A.a([B.bJ,D.euo],i))
B.c.v(h,A.a([A.ce(j,A.w(j,A.G(l,B.i,j,B.d,B.e,0,j),B.h,j,j,new A.u(B.x,j,new A.bs(n,n,n,n),new A.aC(o,o,o,o),j,j,B.l),j,j,j,j,A8.pc,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,p,j,j,j,j,j,j,j,j,j,j,j,!1,B.at),B.ai],i))}h.push(B.M)
v=A.M(r).i("bp<2>")
w=new A.bp(r,v).aO(0,new C.cb0())?new C.cb1(u,d,r,w):j
u=new A.bp(r,v).aO(0,new C.cb2())?B.jq:D.a_n
s=A.r(16)
p=A.an(B.dL,new A.bp(r,v).aO(0,new C.cb3())?B.f:B.a6,j,j,j,16)
h.push(A.ce(j,A.w(B.v,A.G(A.a([p,B.N,A.d("COPIAR SELE\xc7\xc3O",j,j,j,j,j,A.ae(j,j,new A.bp(r,v).aO(0,new C.cb4())?B.f:B.a6,j,j,j,j,j,j,j,j,12,j,j,B.V,j,j,!0,j,0.8,j,j,j,j,j,j),j,j,j)],i),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.u(u,j,j,s,j,j,B.l),j,48,j,j,j,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,w,j,j,j,j,j,j,j,j,j,j,j,!1,B.at))
return new A.B(D.b8r,A.x(h,B.i,j,B.d,B.F,0,B.j),j)},
$S:554}
C.caW.prototype={
$1(d){return d},
$S:56}
C.caX.prototype={
$0(){var w,v,u,t,s,r,q,p=this
A.ag(p.c,!1).aK(null)
w=p.a.a
v=x.s
if(w==="all"){w=A.a([],v)
for(v=["ementa","tema","tese"],u=v.length,t=p.d,s=0;s<u;++s){r=v[s]
q=t.h(0,r)
q.toString
if(q)w.push(r)}}else w=A.a([w],v)
p.b.PG(w)},
$S:0}
C.caY.prototype={
$1(d){return d},
$S:56}
C.caZ.prototype={
$0(){return this.a.$1(new C.caV(this.b,this.c))},
$S:0}
C.caV.prototype={
$0(){var w=this.a,v=this.b,u=w.h(0,v)
u.toString
u=!u
w.n(0,v,u)
return u},
$S:0}
C.cb_.prototype={
$1(d){return this.a.$1(new C.caU(d,this.b,this.c))},
$S:510}
C.caU.prototype={
$0(){var w=this.a===!0
this.b.n(0,this.c,w)
return w},
$S:0}
C.cb0.prototype={
$1(d){return d},
$S:56}
C.cb1.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this
A.ag(o.b,!1).aK(null)
w=A.a([],x.s)
for(v=["ementa","tema","tese"],u=v.length,t=o.c,s=o.d,r=0;r<u;++r){q=v[r]
p=t.h(0,q)
p.toString
if(p){p=s.h(0,q)
p.toString}else p=!1
if(p)w.push(q)}o.a.PG(w)},
$S:0}
C.cb2.prototype={
$1(d){return d},
$S:56}
C.cb3.prototype={
$1(d){return d},
$S:56}
C.cb4.prototype={
$1(d){return d},
$S:56}
C.cb9.prototype={
$0(){return C.No(this.a.x)},
$S:0}
C.cba.prototype={
$0(){var w=this.a,v=w.z
return C.No(v.length!==0?v:w.x)},
$S:0}
C.dI1.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dI2.prototype={
$0(){return this.a.d=A.a([],x.t)},
$S:0}
C.dI5.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.d.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)||B.b.k(""+d.c,w)},
$S:z+12}
C.dI6.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.dI7.prototype={
$1(d){var w=this.a
return w.l(new C.dI4(w,d))},
$S:2}
C.dI4.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dI3.prototype={
$0(){return this.a.be5(this.b)},
$S:0}
C.dI0.prototype={
$1(d){var w=this.a.a.c,v=w.toUpperCase()==="STJ"?B.cA:B.jZ
return new C.TR(w.toUpperCase(),this.b,v,null,null)},
$S:z+13}
C.clB.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.clC.prototype={
$0(){return this.a.d=A.a([],x.h)},
$S:0}
C.clE.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.d.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+14}
C.clF.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.clG.prototype={
$1(d){var w=this.a
return w.l(new C.clD(w,d))},
$S:2}
C.clD.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.c8a.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return A.b(A.oi(new A.mY(""+s.c+". "+s.d)),$async$$0)
case 3:s=t.a
if(s.c==null){w=1
break}s.l(new C.c88(s))
A.hh(B.lm,new C.c89(s),x.H)
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.c88.prototype={
$0(){return this.a.e=!0},
$S:0}
C.c89.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.c86(w))},
$S:12}
C.c86.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c8b.prototype={
$0(){var w=this.a
return w.l(new C.c87(w))},
$S:0}
C.c87.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u
w(C,"f9d","eOa",15)
w(C,"f9e","eSR",16)
w(C,"f9f","eSS",17)
var u
v(u=C.ajD.prototype,"gbul","a1z",1)
v(u,"gbjo","a_y",1)
v(C.ajz.prototype,"gbdZ","be_",11)})();(function inheritance(){var w=a.inheritMany
w(A.T,[C.Jv,C.wx,C.ab4,C.ve,C.a6a,C.Gx,C.Gy])
w(A.bD,[C.btf,C.e30,C.e31,C.e32,C.e33,C.e5k,C.e3G,C.dgO,C.dgP,C.dgF,C.dgG,C.dgI,C.dgJ,C.dgL,C.dgu,C.dgv,C.dgl,C.dgz,C.dgm,C.cbQ,C.cbR,C.dwe,C.dwf,C.dw9,C.dvX,C.cb7,C.cb8,C.cb6,C.caW,C.caY,C.cb_,C.cb0,C.cb2,C.cb3,C.cb4,C.dI5,C.dI7,C.dI0,C.clE,C.clG])
w(A.c3,[C.dW1,C.dgr,C.dgs,C.dgt,C.dgn,C.dgo,C.dgq,C.dgp,C.dgE,C.dgN,C.dgM,C.dgw,C.dgy,C.dgx,C.dgi,C.dgj,C.dgh,C.dgA,C.dgB,C.dgC,C.dgD,C.cbN,C.cbO,C.cbP,C.cbS,C.cbT,C.cbU,C.dTT,C.dw7,C.dw8,C.dwd,C.dwb,C.dwa,C.dwc,C.dw0,C.dw1,C.dvY,C.dvZ,C.dw_,C.dw6,C.dw2,C.dw3,C.dw4,C.dw5,C.caX,C.caZ,C.caV,C.caU,C.cb1,C.cb9,C.cba,C.dI1,C.dI2,C.dI6,C.dI4,C.dI3,C.clB,C.clC,C.clF,C.clD,C.c8a,C.c88,C.c89,C.c86,C.c8b,C.c87])
w(A.cn,[C.e3H,C.dgH,C.dgK,C.dgk,C.cb5])
w(A.R,[C.Lw,C.Tv,C.LU,C.Si,C.Tt,C.M9,C.TR,C.aiW])
w(A.Z,[C.b1n,C.ajD,C.b1D,C.b1C,C.ajz,C.b1U,C.aS6,C.aOg])})()
A.bm(b.typeUniverse,JSON.parse('{"Tv":{"R":[],"h":[]},"Si":{"R":[],"h":[]},"Tt":{"R":[],"h":[]},"TR":{"R":[],"h":[]},"aiW":{"R":[],"h":[]},"Lw":{"R":[],"h":[]},"b1n":{"Z":["Lw"]},"ajD":{"Z":["Tv"]},"LU":{"R":[],"h":[]},"b1D":{"Z":["LU"]},"b1C":{"Z":["Si"]},"ajz":{"Z":["Tt"]},"M9":{"R":[],"h":[]},"b1U":{"Z":["M9"]},"aS6":{"Z":["TR"]},"aOg":{"Z":["aiW"]}}'))
var y={d:"id, tribunal, ramo, assunto, titulo, slug, query_url, ordem"}
var x=(function rtii(){var w=A.D
return{C:w("o<a6a>"),O:w("o<F>"),R:w("o<fS>"),a:w("o<wx>"),G:w("o<Jv>"),E:w("o<K<+(c,p)>>"),Y:w("o<S<c,@>>"),B:w("o<ve>"),D:w("o<+(c,K<ve>)>"),L:w("o<+(c,c)>"),m:w("o<+(c,p)>"),s:w("o<c>"),t:w("o<Gx>"),h:w("o<Gy>"),n:w("o<bq>"),p:w("o<h>"),S:w("o<qF>"),_:w("o<p>"),Z:w("ab4"),T:w("K<a6a>"),I:w("K<S<c,@>>"),Q:w("K<ve>"),j:w("K<@>"),f:w("S<@,@>"),w:w("de"),K:w("T"),k:w("ve"),F:w("ow"),N:w("c"),y:w("Gx"),W:w("Gy"),M:w("X<wx>"),U:w("X<c>"),q:w("fE"),v:w("C"),z:w("@"),r:w("p"),g:w("K<@>?"),X:w("T?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.emF=new A.H("Copiar ac\xf3rd\xe3o",null,L.ea,null,null,null,null,null,null,null,null)
D.aC7=new A.bM(B.a2,null,null,D.emF,null)
D.UL=new A.v(!0,B.an,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epL=new A.H("OU SELECIONE O QUE QUISER",null,D.UL,null,null,null,null,null,null,null,null)
D.aCa=new A.bM(B.a2,null,null,D.epL,null)
D.ei6=new A.H("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.by,null,null,null,null,null,null,null,null)
D.aCe=new A.bM(B.a2,null,null,D.ei6,null)
D.aIn=new A.aC(B.aD,B.aD,A_.SL,A_.SL)
D.oZ=new A.F(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.BO=new A.av(D.oZ,1,B.B,-1)
D.aJG=new A.aE(120,1/0,0,1/0)
D.aUz=new A.F(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aVA=new A.F(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c6B=w([D.aUz,D.aVA,X.ZR],x.O)
D.c4G=new A.b1(B.aN,B.b5,B.P,D.c6B,B.dM,null)
D.aKe=new A.u(null,null,null,B.fp,null,D.c4G,B.l)
D.Xe=new A.av(E.k_,1,B.B,-1)
D.aJ3=new A.bs(D.Xe,B.A,B.A,B.A)
D.XN=new A.u(null,null,D.aJ3,null,null,null,B.l)
D.aJ1=new A.bs(B.A,B.A,D.Xe,B.A)
D.aKY=new A.u(B.L,null,D.aJ1,null,null,null,B.l)
D.YX=new A.ij(2.2,null,null,null,null,B.an,null,null,null,null)
D.YO=new A.cS(B.v,null,null,D.YX,null)
D.eqi=new A.H("Nenhuma tese encontrada.",null,R.wz,null,null,null,null,null,null,null,null)
D.aRE=new A.cS(B.v,null,null,D.eqi,null)
D.aST=new A.ij(2.4,null,null,null,null,B.an,null,null,null,null)
D.dXL=new A.aa(22,22,D.aST,null)
D.ewD=new A.H("Consultando Corpus927\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cwT=w([D.dXL,B.ag,D.ewD],x.p)
D.dR6=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cwT,null)
D.aRV=new A.cS(B.v,null,null,D.dR6,null)
D.byd=new A.a9(X.OW,32,B.f,null,null,null)
D.aSn=new A.cS(B.v,null,null,D.byd,null)
D.xC=new A.F(1,0.2,0.2,0.2196078431372549,B.p)
D.a_n=new A.F(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.emK=new A.H("Tema n\xe3o encontrado",null,B.h3,null,null,null,null,null,null,null,null)
D.ejK=new A.H("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.f7,B.I,null,null,null,null,null,null,null)
D.cIN=w([D.emK,B.ai,D.ejK],x.p)
D.b_N=new A.eg(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cIN,null)
D.aZa=new A.F(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b4h=new A.iu(1,null,null,null,D.aZa,null)
D.N5=new A.P(0,0,0,96)
D.a0Z=new A.P(10,14,10,14)
D.b6l=new A.P(12,12,12,40)
D.b7f=new A.P(16,14,16,40)
D.a1F=new A.P(20,16,12,14)
D.b8m=new A.P(20,16,20,20)
D.b8q=new A.P(20,20,20,24)
D.b8r=new A.P(20,20,20,32)
D.a1T=new A.P(24,8,24,32)
D.b4g=new A.iu(null,null,null,null,E.k_,null)
D.a2q=new A.aR(1,B.O,D.b4g,null)
D.btH=new A.a9(I.hd,14,null,null,null,null)
D.bux=new A.a9(B.fU,16,B.aq,null,null,null)
D.bva=new A.a9(B.cb,14,B.an,null,null,null)
D.bvj=new A.a9(B.cb,20,B.an,null,null,null)
D.bw2=new A.a9(H.hy,14,B.a6,null,null,null)
D.a4M=new A.a9(B.cW,18,B.a6,null,null,null)
D.bx5=new A.a9(B.cb,16,B.an,null,null,null)
D.bxm=new A.a9(I.hd,null,B.f,null,null,null)
D.byA=new A.a9(B.ck,14,B.a6,null,null,null)
D.bra=new A.ah(61099,"MaterialIcons",!1)
D.byP=new A.a9(D.bra,10,V.bE,null,null,null)
D.bA_=new A.a9(B.cb,20,B.aq,null,null,null)
D.bA6=new A.a9(I.hd,18,B.f,null,null,null)
D.bAu=new A.a9(B.bY,18,B.f,null,null,null)
D.aTC=new A.F(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a7j=w([B.cA,B.LO,D.aTC],x.O)
D.aWm=new A.F(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.aar=w([B.jZ,D.aWm,B.ZY],x.O)
D.dHg=new A.W("ementa","S\xd3 A EMENTA")
D.dCH=new A.W("tema","S\xd3 O TEMA")
D.dEd=new A.W("tese","S\xd3 A TESE")
D.dHM=new A.W("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.cs3=w([D.dHg,D.dCH,D.dEd,D.dHM],x.L)
D.QO=w([],x.a)
D.cBx=w([],x.B)
D.cBu=w([],x.t)
D.cBw=w([],x.h)
D.cBh=w([],x.m)
D.dgB={ementa:0,tema:1,tese:2}
D.d50=new A.a6(D.dgB,["EMENTA","TEMA","TESE"],A.D("a6<c,c>"))
D.dmx=new A.B(O.qV,D.YO,null)
D.dmP=new A.B(B.bf,B.oM,null)
D.TT=new A.aa(20,20,D.YX,null)
D.evx=new A.H("Carregando tema\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.c6c=w([D.TT,B.ag,D.evx],x.p)
D.dQu=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.c6c,null)
D.dnh=new A.B(O.qV,D.dQu,null)
D.ej5=new A.H("Nenhuma edi\xe7\xe3o publicada ainda.",null,R.wz,B.I,null,null,null,null,null,null,null)
D.dnr=new A.B(Q.a0R,D.ej5,null)
D.ev1=new A.H("Carregando colet\xe2neas\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cFb=w([D.TT,B.ag,D.ev1],x.p)
D.dQA=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.cFb,null)
D.dnw=new A.B(O.qV,D.dQA,null)
D.ehl=new A.H("Sem conte\xfado detalhado dispon\xedvel.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.do3=new A.B(U.uz,D.ehl,null)
D.dBZ=new A.W("",12)
D.dDm=new A.W("",11)
D.dHQ=new A.W("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dId=new A.W("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aSK=new A.ij(2,null,null,null,null,B.aq,null,null,null,null)
D.dWX=new A.aa(16,16,D.aSK,null)
D.eiR=new A.H("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,S.mY,null,null,null,null,null,null,null,null)
D.cg6=w([D.dWX,B.ag,D.eiR],x.p)
D.dQp=new A.dn(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cg6,null)
D.df_={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dTV=new A.c1(D.df_,6,A.D("c1<c>"))
D.dWL=new A.aa(44,null,null,null)
D.aSW=new A.ij(2.2,null,null,null,null,B.f,null,null,null,null)
D.dX_=new A.aa(20,20,D.aSW,null)
D.e1Y=new A.v(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1Z=new A.v(!0,B.D,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3y=new A.v(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3C=new A.v(!0,V.bE,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e49=new A.v(!0,A0.fL,null,null,null,null,10.5,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXw=new A.F(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.e66=new A.v(!0,D.aXw,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8w=new A.v(!0,B.a6,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ay1=new A.v(!0,B.f,null,null,null,null,18,B.ak,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeu=new A.v(!0,A0.fL,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeO=new A.v(!0,B.cx,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejt=new A.H("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.iB,null,null,null,null,null,null,null,null)
D.edT=new A.v(!0,B.cZ,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elU=new A.H("Erro ao carregar ac\xf3rd\xe3os",null,D.edT,null,null,null,null,null,null,null,null)
D.e7r=new A.v(!0,B.f,null,null,null,null,24,B.d2,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.en3=new A.H("JURISPRUD\xcaNCIA EM TESES",null,D.e7r,B.I,null,null,null,null,null,null,null)
D.enw=new A.H("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.V0,null,null,null,null,null,null,null,null)
D.erp=new A.H("Nenhum tema dispon\xedvel ainda",null,B.h3,null,null,null,null,null,null,null,null)
D.eru=new A.H("Jurisprud\xeancia",null,B.iC,null,null,null,null,null,null,null,null)
D.e5y=new A.v(!0,B.bk,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ets=new A.H("EXPLICA\xc7\xc3O DA IA",null,D.e5y,null,null,null,null,null,null,null,null)
D.euo=new A.H("indispon\xedvel",null,Ac.q5,null,null,null,null,null,null,null,null)
D.evm=new A.H("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.V0,null,null,null,null,null,null,null,null)
D.evY=new A.H("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.by,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["ITWI9XKgCUCiFcZID/amaNrPRyg="]=a.current})($__dart_deferred_initializers__);