((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,L,S,T,F,E,Ag,Ah,M,Ai,Aj,Ak,U,Al,Am,An,Ao,Ap,Aq,Ar,As,At,A_,O,Au,Av,Aw,A0,P,A1,V,G,N,A2,Q,A={
eRe(d,e){var w,v,u=$.vS(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aY(0,$.edZ()).ak(0,A.a1T(w))
w=0
s=0}}if(e)return u.nc(0)
return u},
enH(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
eRf(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.k.eu(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.enH(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.enH(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vS()
p=A.tR(n,m)
return new A.n8(p===0?!1:f,m,p)},
eRh(d,e){var w,v,u,t,s
if(d==="")return null
w=$.ezk().bs(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.eRe(t,u)
if(s!=null)return A.eRf(s,2,u)
return null},
tR(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
e8F(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
enG(d){var w
if(d===0)return $.vS()
if(d===1)return $.VC()
if(d===2)return $.ezl()
if(Math.abs(d)<4294967296)return A.a1T(D.m.aa(d))
w=A.eRb(d)
return w},
a1T(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tR(4,w)
return new A.n8(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tR(1,w)
return new A.n8(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.ic(d,16)
v=A.tR(2,w)
return new A.n8(v===0?!1:s,w,v)}v=D.m.ag(D.m.gE9(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ag(d,65536)}v=A.tR(v,w)
return new A.n8(v===0?!1:s,w,v)},
eRb(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d4("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vS()
w=$.ezj()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bt(w)
w[u]=0}v=J.o2(D.bn.gcS(w))
v.$flags&2&&C.bt(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.n8(!1,r,4)
if(s<0)p=q.Z7(0,-s)
else p=s>0?q.p7(0,s):q
return p},
e8G(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bt(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bt(g)
g[w]=0}return e+f},
enN(d,e,f,g){var w,v,u,t,s,r=D.m.ag(f,16),q=D.m.a3(f,16),p=16-q,o=D.m.p7(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a5i(t,p)
v&2&&C.bt(g)
g[w+r+1]=(s|u)>>>0
u=D.m.p7(t&o,q)}v&2&&C.bt(g)
g[r]=u},
enI(d,e,f,g){var w,v,u,t,s=D.m.ag(f,16)
if(D.m.a3(f,16)===0)return A.e8G(d,e,s,g)
w=e+s+1
A.enN(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bt(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
eRg(d,e,f,g){var w,v,u,t,s=D.m.ag(f,16),r=D.m.a3(f,16),q=16-r,p=D.m.p7(1,r)-1,o=D.m.a5i(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.p7(u&p,q)
w&2&&C.bt(g)
g[v]=(t|o)>>>0
o=D.m.a5i(u,r)}w&2&&C.bt(g)
g[n]=o},
c4l(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
eRc(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bt(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bt(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bt(h)
h[e]=v},
aMQ(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bt(h)
h[u]=v&65535
v=0-(D.m.ic(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bt(h)
h[u]=v&65535
v=0-(D.m.ic(v,16)&1)}},
enO(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bt(g)
g[h]=t&65535
v=D.m.ag(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bt(g)
g[h]=r&65535
v=D.m.ag(r,65536)}},
eRd(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.hH((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
eGR(d,e){var w,v,u=C.K(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.n(0,v.b,v)}return u},
f6S(d){var w=D.b.p(d),v=C.b8(w,null)
if(v==null)v=C.v5(w)
if(v!=null)return v
throw C.y(C.eM(d,null,null))},
n8:function n8(d,e,f){this.a=d
this.b=e
this.c=f},
c4m:function c4m(){},
c4n:function c4n(){},
c4o:function c4o(d,e){this.a=d
this.b=e},
c4p:function c4p(d){this.a=d},
eH0(d,e){var w=C.po()
return d.asd(null).a9h(new A.blm(e,w))},
blm:function blm(d,e){this.a=d
this.b=e},
bsg:function bsg(){},
bsf:function bsf(){},
esF(d,e){var w=A.ebt(e)
if(w.length!==0)d.push(new A.Gv(w))},
fbm(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.avO()
if(!e.b.test(f))return g
e=$.eet().hf(0,f)
w=C.I(e,C.M(e).i("L.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcY(u)
t=new A.Wl(e,e).ql(f).a
if(t==null)continue
s=D.b.Z(f,u.gcY(u),t)
e=$.eA6()
r=C.h7(s,e,"",0)
e=$.eet()
if(e.b.test(r))continue
e=D.b.p(r)
q=$.e4h()
e=C.h7(e,q,"",0)
p=$.e4n()
o=D.b.p(C.h7(e,p,"",0))
e=$.e4u().b
n=e.test(o)?"":o
m=$.avL()
l=D.b.p(C.a5(n,m,""))
if(l.length===0)continue
n=D.b.p(D.b.Z(f,0,u.gdQ(u)))
q=C.h7(n,q,"",0)
o=D.b.p(C.h7(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.Gv(o))
d.push(new A.Kb(l,!0))
e=$.avO()
if(t<0||t>f.length)C.az(C.fL(t,0,f.length,g,g))
e=e.a1m(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcY(e)
if(new A.Wl(i,i).ql(f).a==null)break
j+=2}h=C.eZ($.eAA().E1(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.Wl(e,e).ql(f).a
if(t==null)return g
q=A.ebt(D.b.Z(f,e,t))
p=$.avL()
l=D.b.p(C.a5(q,p,""))
if(l.length===0)return g
A.esF(d,D.b.Z(f,0,e))
d.push(new A.Kb(l,!0))
return a1+$.avO().x3(0,f,t).gcY(0)},
ebt(d){var w=D.b.p(D.b.cD(D.b.cD(D.b.p(d),$.e4h(),""),$.e4n(),"")),v=$.e4u()
return v.b.test(w)?"":w},
a6X:function a6X(d){this.a=d},
Wl:function Wl(d,e){this.a=d
this.b=e
this.c=!1},
bih:function bih(){},
big:function big(d,e,f){this.a=d
this.b=e
this.c=f},
f83(d){var w,v,u
try{v=A.eoX(d,null).aTC(0)
return v}catch(u){if(x.lW.b(C.a2(u))){v=C.a5(d,"\u201c",'"')
v=C.a5(v,"\u201d",'"')
v=C.a5(v,"\u2018","'")
w=C.a5(v,"\u2019","'")
if(J.D(w,d))throw u
return A.eoX(w,null).aTC(0)}else throw u}},
eoX(d,e){return new A.cJo(d,e,d.length)},
eYc(d){return D.b.ac(d,"0")>=0&&D.b.ac(d,"9")<=0},
dKO:function dKO(){},
cJo:function cJo(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cJq:function cJq(d,e){this.a=d
this.b=e},
cJp:function cJp(d,e,f){this.a=d
this.b=e
this.c=f},
cJr:function cJr(d,e,f){this.a=d
this.b=e
this.c=f},
bxz:function bxz(d){this.a=d},
bii:function bii(d){this.a=d
this.d=$},
f_f(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a5(w,"\n\n")},
eX0(d){var w,v,u,t,s,r,q="createSurface",p=d.aJ()
if(d instanceof A.pR&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.ca(p,v,u)
s=C.K(v,u)
for(v=J.cL(w,v,u),v=v.gc3(v),v=v.gU(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.n(0,r,u.b)}t.n(0,q,s)
return t}}return p},
dOr(d){var w,v,u,t=C.ar(x.N)
if(x.f.b(d))for(w=J.ds(d),w=w.gU(w);w.t();){v=w.gC(w)
u=J.D(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.bk(v))}else t.v(0,A.dOr(v))}else if(x.j.b(d))for(w=J.ag(d);w.t();)t.v(0,A.dOr(w.gC(w)))
return t},
eZS(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=C.wu(null,r)
p.v(0,e)
for(w=J.R(d);!p.gae(0);){v=p.uP()
if(w.W(d,v)&&q.E(0,v))for(u=A.dOr(w.h(d,v)),t=C.M(u),s=new C.qC(u,u.r,t.i("qC<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.R(u,"#/$defs/"))p.j_(0,D.b.aw(u,8))}}r=C.K(r,x.X)
for(w=w.gc3(d),w=w.gU(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.n(0,t,u.b)}return r},
eZH(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.v(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.ar(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.J)(e),++t)for(s=A.dOr(e[t]),r=C.M(s),q=new C.qC(s,s.r,r.i("qC<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.dm(s,"common_types.json#/$defs/",0)||D.b.R(s,p))v.E(0,D.c.gam(s.split(p)))}u=x.X
s=C.ca(d,w,u)
s.n(0,"$defs",A.eZS(J.cL(o,w,u),v))
return s},
bij:function bij(d,e,f){this.a=d
this.b=e
this.c=f},
blB:function blB(){},
bBs:function bBs(){},
bBu:function bBu(d,e,f){this.a=d
this.b=e
this.c=f},
bBt:function bBt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQR:function bQR(){},
Fc:function Fc(){},
R3:function R3(){},
Gv:function Gv(d){this.a=d},
Kb:function Kb(d,e){this.a=d
this.b=e},
a5L:function a5L(d){this.a=d},
In:function In(d){this.a=d},
bex:function bex(){},
b8f:function b8f(d,e){this.a=d
this.c=e},
b8g:function b8g(){},
b8h:function b8h(d){this.a=d},
b8i:function b8i(d,e){this.a=d
this.b=e},
b8o:function b8o(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
esS(d){var w,v,u,t=d.gu0(),s=A.f_a(t,t),r=C.a([d.atC()],x.s),q=C.ar(x.N)
if(s){r.push(d.atD())
q.E(0,d.atE())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.Y2(u))
q.E(0,d.Y3(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a5(0,"\n\n"))
return new C.W(r,new A.dUu(),x.cF).a5(0,"\n\n")},
f_a(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bF0:function bF0(){},
dUu:function dUu(){},
f8m(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eVH(d),k=x.s,j=C.a([],k)
for(w=new C.bw(l,C.M(l).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c72(s)
if(r==null)continue
q=A.eVc(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.ag(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gc4(0).e2(0,new A.e24(),x.N).a5(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cT("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aO,m,m,m))}throw C.y(A.l1("The renderer supports none of the catalogs registered with this agent. "+D.c.a5(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eVH(d){var w,v,u,t,s,r,q,p,o=new A.dNY(),n=new A.dNX(),m=C.a([],x.mu),l=new C.ab(d,o,C.a3(d).i("ab<1,kl>")).di(0)
l=C.I(l,C.M(l).c)
D.c.el(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.J)(l),++v){u=l[v]
if(!D.c.aN(m,new A.dNW(n,u)))m.push(u)}l=C.K(x.e,x.ew)
for(w=x.av,t=new C.e0(m,w),t=new C.ba(t,t.gD(0),w.i("ba<au.E>")),s=x.fO,w=w.i("au.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.n(0,r,q)}return l},
eVc(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pN(t.gCf())
s.toString
v.a(s)
A.fbw(s,t.a,t.f)}w=x.a4
v=C.K(x.N,w)
for(s=J.ag(d);s.t();){r=s.gC(s)
v.n(0,r.a.a,r)}s=C.a([],x.Q)
w=C.ar(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.J)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.ce(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gchx())}return s},
e24:function e24(){},
dNY:function dNY(){},
dNX:function dNX(){},
dNW:function dNW(d,e){this.a=d
this.b=e},
auU(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.l1("No catalog states a protocol version.",r,r,q,r,r))
w=C.ar(x.e)
for(v=0;v<d.length;d.length===p||(0,C.J)(d),++v){u=d[v]
w.E(0,u.f)}t=C.I(w,w.$ti.c)
D.c.el(t)
s=D.c.gN(t)
if(!D.c.cG(t,new A.dWO(s)))throw C.y(A.l1("The catalogs target different protocol versions: "+C.n(D.c.e2(t,new A.dWP(),x.N).bA(0))+".",r,r,q,r,r))
return s},
f29(d){var w,v,u,t=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.l1("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eXc(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.J)(e),++s){r=e[s]
if(u.b(t)&&J.eS(t,r))t=J.v(t,r)
else{if(v.b(t)){q=$.ezV()
q=q.b.test(r)}else q=!1
if(q){p=C.b8(r,null)
if(p==null||p<0||p>=J.aq(t))return null
t=J.v(t,p)}else return null}}return t},
eYq(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.R(e,"#/"))return!1
w=x.s
v=C.a(D.b.aw(e,2).split("/"),w)
if(D.c.aN(v,$.eAv().gc8k()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.J)(v),++t){s=v[t]
r=C.a5(s,"~1","/")
w.push(C.a5(r,"~0","~"))}if(x.f.b(A.eXc(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
eYd(d){var w,v=J.R(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aN(B.cuX,v.gjE(d))},
eYr(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dRS.k(0,f))return!0
return d===e&&f==="theme"&&A.eYd(g)},
eWS(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kA(J.hJ(d)),v=C.a3(w).i("e0<1>"),w=new C.e0(w,v),w=new C.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E");w.t();){u=w.d
g.push(new C.X(u==null?v.a(u):u,!1))}return}for(w=J.ds(d),w=w.bA(w),v=C.a3(w).i("e0<1>"),w=new C.e0(w,v),w=new C.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dRY.k(0,s)){t=t.b
g.push(new C.X(t,A.eYr(d,e,s,t)))}}},
fbw(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ac(0,B.bS),l=m>=0?B.dS2:B.dQR,k=C.a([new C.X(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.e4A(u),q=r.$ti,r=new C.ba(r,r.gD(0),q.i("ba<au.E>")),q=q.i("au.E");r.t();){p=r.d
k.push(new C.X(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.v(u,"$ref")
if(typeof o=="string"&&D.b.R(o,"#")&&!A.eYq(d,o,l))throw C.y(A.l1("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eWS(u,d,t,k)}},
dWO:function dWO(d){this.a=d},
dWP:function dWP(){},
ekK(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fY(d,x.e_),q=C.kn(D.cz,t,t)
if(d.length===0)C.az(A.l1("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.auU(d)
s=new A.aea(r,w,e,q,!1,u,C.ar(t),C.ar(t),C.K(t,x.C),C.K(t,x.gd),s,new C.vw(x.b0))
u=A.eJB(r,w,B.azD,x.mc)
s.e=u
return s},
eMm(d,e){var w,v,u="@catalogId",t="catalogId",s=J.R(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.D(r,e.b))return!0
if(!s.W(d,u)&&s.W(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.D(v,e.c)},
e9E(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a2(u)
if(v instanceof A.me)throw u
else if(v instanceof A.id){w=v
throw C.y(A.cT(w.a,w,"VALIDATION_FAILED",B.aO,null,null,null))}else throw u}},
esy(d){var w
try{d.$0()}catch(w){}},
dSB(d){var w,v,u,t
A:{w=d instanceof A.pR
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.CL){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Mk){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.B1){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
eqf(d){var w,v,u,t
A:{w=d instanceof A.CL
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pR
if(w)v=d.f
if(w){t=v==null?B.FP:v
break A}t=B.FP
break A}return t},
eqc(d){var w,v,u,t,s=C.ar(x.N)
for(w=A.eqf(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=J.v(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
f_D(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.bX(e,f,null,C.a3(e).c),v=w.$ti,w=new C.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dSB(u)!==d)continue
if(s.length!==0)t=u instanceof A.pR||u instanceof A.B1
else t=!1
if(t)break
s.push(u)}return s},
eWe(d){var w,v,u,t,s,r,q,p,o=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)for(u=A.eqf(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
q=J.de(r)
if(!q.W(r,"@catalogId")&&!q.W(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eZA(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a5(t,"~1","/")
r.push(C.a5(s,"~0","~"))}}return r},
esv(d){return d.length===0?"/":"/"+new C.ab(d,new A.dSK(),C.a3(d).i("ab<1,c>")).a5(0,"/")},
eW2(d,e){var w,v
if(x.j.b(d)){w=$.eAr()
if(!w.b.test(e))return D.HH
v=C.b8(e,null)
if(v==null||v>=J.aq(d))return D.HH
return new C.X(!0,J.v(d,v))}if(x.G.b(d)&&J.eS(d,e))return new C.X(!0,J.v(d,e))
return D.HH},
eZ4(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.de(d),v=J.Dv(w.gc4(d),f),v=v.gU(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.J)(r),++t){s=r[t]
w.n(d,s,w.H(d,s))}},
a4C(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.An(J.j0(d),new A.dOU())
u=d}else{u=null
v=!1}if(v){w=C.K(x.N,x.z)
for(v=J.ds(u),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),A.a4C(t.b))}break A}if(w){w=x.X
w=C.K(w,w)
for(v=J.ds(d),v=v.gU(v);v.t();){t=v.gC(v)
w.n(0,t.a,A.a4C(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.a4C(v.gC(v)))
break A}w=d
break A}return w},
erd(d){var w
if(x.f.b(d)){w=J.R(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
esi(d,e){return new C.jz(A.f_y(d,e),x.E)},
f_y(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$esi(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.ds(w),r=r.gU(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.v8?6:7
break
case 6:u=8
return f.wa(A.esk(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
esh(d){return new C.jz(A.f_x(d),x.E)},
f_x(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$esh(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.erd(w)||!x.j.b(w)){v=1
break}s=J.ag(w)
case 6:if(!s.t()){v=7
break}q=s.gC(s)
if(typeof q=="string"){p=q.length!==0
r=q}else{r=null
p=!1}v=p?8:9
break
case 8:v=10
return e.b=r,1
case 10:case 9:v=6
break
case 7:case 1:return 0
case 2:return e.c=t.at(-1),3}}}},
esj(d,e,f){return new C.jz(A.f_z(d,e,f),x.E)},
f_z(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$esj(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.erd(w)||!x.j.b(w)){t=1
break}q=J.ag(w),p=x.f
case 3:if(!q.t()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.R(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.wa(A.esi(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
esk(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.wU){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.t
break A}v=e instanceof A.wv
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.t
break A}if(v)w=!1===u
else w=!1
if(w){w=A.esh(d)
break A}t=e instanceof A.EK
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.esj(d,r,s)
break A}w=p}return w},
esg(d,e){return new C.jz(A.f_w(d,e),x.E)},
f_w(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$esg(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.rI(v.c)}catch(k){if(C.a2(k) instanceof A.id){u=1
break}else throw k}q=l.gasj().aUk(v.b)
p=J.R(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.bw(o,C.M(o).i("bw<1,2>")).gU(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.v8?5:6
break
case 5:u=7
return f.wa(A.esk(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
eqh(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.jh(d,A.evD())
break A}v=x.f.b(d)
if(v)u=J.eS(d,"@path")
else u=!1
if(u)break A
if(v)u=J.D(J.v(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.jh(J.hJ(d),A.evD())
break A}break A}return w},
eW0(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.e4F(d.x)
if((n==null?e:n).ac(0,B.bS)<0)return
w=C.ar(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.eqh(s.e))throw C.y(A.cT("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aO,o,o,o))
r=A.esg(d,s)
q=C.I(r,r.$ti.i("L.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
aea:function aea(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=0},
bJ9:function bJ9(d,e,f){this.a=d
this.b=e
this.c=f},
bJa:function bJa(d,e){this.a=d
this.b=e},
bJb:function bJb(d){this.a=d},
bIO:function bIO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIP:function bIP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJ4:function bJ4(d,e){this.a=d
this.b=e},
bJ5:function bJ5(d,e){this.a=d
this.b=e},
bJ6:function bJ6(d,e){this.a=d
this.b=e},
bJ7:function bJ7(d,e){this.a=d
this.b=e},
bJ_:function bJ_(d,e){this.a=d
this.b=e},
bJ0:function bJ0(d,e){this.a=d
this.b=e},
bJ1:function bJ1(d,e){this.a=d
this.b=e},
bJ2:function bJ2(d,e){this.a=d
this.b=e},
bIY:function bIY(d,e,f){this.a=d
this.b=e
this.c=f},
bIZ:function bIZ(d,e,f){this.a=d
this.b=e
this.c=f},
bJ3:function bJ3(d,e){this.a=d
this.b=e},
bJ8:function bJ8(d,e){this.a=d
this.b=e},
bIU:function bIU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIT:function bIT(){},
bIV:function bIV(d,e,f){this.a=d
this.b=e
this.c=f},
bIW:function bIW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bIX:function bIX(d,e,f){this.a=d
this.b=e
this.c=f},
bIQ:function bIQ(d){this.a=d},
bIR:function bIR(){},
bIN:function bIN(d){this.a=d},
bIS:function bIS(){},
aOf:function aOf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dSK:function dSK(){},
dOU:function dOU(){},
dZO(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
f5J(d){return A.ebw(d)},
NF(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hH(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eZm(d)
break A}w=0/0
break A}return w},
eZm(d){var w=D.b.p(d),v=$.eAe()
if(!v.b.test(w))return 0/0
v=C.v5(w)
return v==null?0/0:v},
xC(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eZd(d)
if(x.f.b(d)||x.j.b(d))return D.R.bo(A.eaF(d),new A.dWX())
return J.a_(d)},
eZd(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.q(D.k.aa(d))
w=D.k.q(d)
return D.b.cT(w,".0")?D.b.Z(w,0,w.length-2):w},
eaF(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bF(v)
break A}if(x.f.b(d)){w=C.K(x.N,x.X)
for(u=J.ds(d),u=u.gU(u);u.t();){t=u.gC(u)
w.n(0,J.a_(t.a),A.eaF(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.ag(d);u.t();)w.push(A.eaF(u.gC(u)))
break A}w=d
break A}return w},
fbA(d,e){var w=null,v="Value does not match required pattern.",u=A.f2m(A.xC(e)),t=A.xC(d)
if(new C.tz(t).gD(0)>4096)return new A.iC(!1,v,w,w)
return u.b.test(t)?B.wL:new A.iC(!1,v,w,w)},
fbx(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.aq(d)
break A}w=0
break A}v=A.NF(e)
u=A.NF(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.iC(!1,"Minimum length is "+A.xC(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.iC(!1,"Maximum length is "+A.xC(u)+".",t,t)
return B.wL},
fby(d,e,f){var w,v,u=null,t=A.NF(d)
if(!isFinite(t))return new A.iC(!1,"Value must be a valid number.",u,u)
w=A.NF(e)
v=A.NF(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.iC(!1,"Minimum value is "+A.xC(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.iC(!1,"Maximum value is "+A.xC(v)+".",u,u)
return B.wL},
erq(d,e){var w=null
if(x.j.b(e)&&J.aq(e)>=2)return e
throw C.y(A.ji(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
f48(d,e){var w,v,u,t,s,r,q,p=new A.blC().arL(0,A.xC(d))
if(!D.c.aN(p,new A.dYs()))return new C.ab(p,A.f4n(),C.a3(p).i("ab<1,c>")).hz(0)
w=x.N
v=A.a8n(e.a,e.b,e.x,new A.ahP(256,null,C.K(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.J)(p),++r){q=p[r]
if(s.b(q))u.push(v.a4K(v.TZ(q),0))
else u.push(q)}return A.A3(new A.dYt(u),w)},
f7_(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.p(d).length===0)return t
w=C.jV(D.b.p(d))
if(w==null)throw C.y(A.ji("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gex().toLowerCase()
if(!B.dQS.k(0,v))throw C.y(A.ji(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.ji("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
f0X(d,e,f,g,h,i,j){var w=new A.dUW(j),v=new A.dUU()
return C.a6(["required",w.$1(new A.dUK()),"regex",w.$1(new A.dUL()),"length",w.$1(new A.dUM()),"numeric",w.$1(new A.dUN()),"email",w.$1(new A.dUO()),"formatString",new A.dUP(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dUQ(g),"and",new A.dUR(i),"or",new A.dUS(i),"not",new A.dUT(i)],x.N,x.jZ)},
ax6:function ax6(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dWX:function dWX(){},
dYs:function dYs(){},
dYt:function dYt(d){this.a=d},
dYr:function dYr(){},
dUW:function dUW(d){this.a=d},
dUX:function dUX(d,e){this.a=d
this.b=e},
dUU:function dUU(){},
dUV:function dUV(d){this.a=d},
dUK:function dUK(){},
dUL:function dUL(){},
dUM:function dUM(){},
dUN:function dUN(){},
dUO:function dUO(){},
dUP:function dUP(){},
dUQ:function dUQ(d){this.a=d},
dUR:function dUR(d){this.a=d},
dUS:function dUS(d){this.a=d},
dUT:function dUT(d){this.a=d},
f8n(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.edh(A.ebn(d),A.ev0(),new A.e25())
if(w==null)w=u
return w}catch(v){return u}},
eqA(d){var w
if(d==null)return null
w=A.NF(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.K(D.k.aa(w),0,20)},
f47(d,e,f,g){var w,v,u=A.NF(d)
if(!isFinite(u))return""
w=A.eKj(g)
v=A.eqA(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.dZO(f))w.f=w.e=0
return w.F2(u)},
f45(d,e,f,g,h){var w,v,u,t=A.NF(d)
if(!isFinite(t))return""
w=A.xC(e)
v=A.eqA(f)
if(v==null)v=2
u=A.eKk(v,h,w.toUpperCase())
if(g!=null&&!A.dZO(g))u.f=u.e=0
return u.F2(t)},
eZv(d){var w=A.eZr(d)
if(w==null||!A.eXb(d,w.b))return null
return w},
eXb(d,e){var w,v,u,t=$.eBX().bs(d)
if(t==null)return!1
w=new A.dPa(t)
v=!1
if(J.D(w.$1(1),C.cO(e)))if(J.D(w.$1(2),C.cK(e)))if(J.D(w.$1(3),C.dk(e))){u=w.$1(4)
if(u==null)u=C.jq(e)
if(J.D(u,C.jq(e))){u=w.$1(5)
if(u==null)u=C.kS(e)
if(J.D(u,C.kS(e))){w=w.$1(6)
if(w==null)w=C.C1(e)
w=J.D(w,C.C1(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eZr(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.ei(d)
if(l==null)return m
w=$.eBM().bs(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.bhM(C.cO(l),C.cK(l),C.dk(l),C.jq(l),C.kS(l),C.C1(l),C.aFY(l),l.b)
return new C.anf(t,t)}s=l.d5()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eP(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eP(v,m,m)}n=q*(p*60+o)}else n=0
return new C.anf(s,s.eK(C.cH(0,0,0,n,0).a))},
f_M(d){var w=new A.dSJ()
return C.n(w.$2(C.cO(d),4))+"-"+C.n(w.$1(C.cK(d)))+"-"+C.n(w.$1(C.dk(d)))+"T"+C.n(w.$1(C.jq(d)))+":"+C.n(w.$1(C.kS(d)))+":"+C.n(w.$1(C.C1(d)))+"."+C.n(w.$2(C.aFY(d),3))+"Z"},
f46(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.dZO(d))return""
w=A.eZv(A.xC(d))
if(w==null)return""
v=A.dZO(f)?A.xC(f):""
if(v==="ISO")return A.f_M(w.a)
u=w.b
t=$.eqq
if(t==null)t=$.eqq=C.a6(["en_ISO",A.cy(B.dj,B.cp7,B.ch4,B.jJ,B.fz,0,3,D.ej,"en_ISO",B.bt,D.dl,B.kV,D.mx,B.dk,B.eN,D.ej,B.bt,D.dl,D.mx,B.eN,B.eM,B.cCj,B.eM,B.b0,o),"af",A.cy(B.clX,B.cyq,B.cp,B.caK,B.cnn,6,5,B.afL,"af",B.bt,B.aa6,B.cnc,B.a7i,B.lz,B.afa,B.afL,B.bt,B.aa6,B.a7i,B.afa,B.abi,B.c7,B.abi,B.b0,o),"am",A.cy(B.cnE,B.FG,B.cp,B.c6j,B.cDv,6,5,B.adV,"am",B.aef,B.a6I,B.cb9,B.a8U,B.ck7,B.aej,B.adV,B.aef,B.a6I,B.a8U,B.aej,B.a6w,B.jI,B.a6w,B.b0,o),"ar",A.cy(B.Qb,B.Qu,B.Q8,B.Q5,B.Qm,5,4,B.pJ,"ar",B.G9,B.vl,B.vi,B.pJ,B.vi,B.kT,B.pJ,B.G9,B.vl,B.pJ,B.kT,B.kT,B.jI,B.kT,B.z3,o),"ar_DZ",A.cy(B.Qb,B.Qu,B.Q8,B.Q5,B.Qm,5,4,B.Gb,"ar_DZ",B.acB,B.vl,B.vi,B.Gb,B.vi,B.kT,B.Gb,B.acB,B.vl,B.Gb,B.kT,B.kT,B.jI,B.kT,B.z3,o),"ar_EG",A.cy(B.Qb,B.Qu,B.Q8,B.Q5,B.Qm,5,4,B.pJ,"ar_EG",B.G9,B.vl,B.vi,B.pJ,B.vi,B.kT,B.pJ,B.G9,B.vl,B.pJ,B.kT,B.kT,B.jI,B.kT,B.z3,"\u0660"),"as",A.cy(B.cGt,B.cEw,B.cp,B.cwc,B.cFn,6,5,B.a82,"as",B.a6e,B.abF,B.cYL,B.acI,B.cSR,B.aaP,B.a82,B.a6e,B.abF,B.acI,B.aaP,B.ach,B.c88,B.ach,B.ly,"\u09e6"),"az",A.cy(B.mD,B.cIA,B.cp,B.cSx,B.cWC,0,6,B.a9H,"az",B.eO,B.aec,B.ct1,B.aey,B.cm2,B.cd4,B.a9H,B.eO,B.aec,B.aey,B.cX3,B.aeg,B.c7,B.aeg,B.b0,o),"be",A.cy(B.jH,B.cJy,B.ch,B.ci2,B.cjq,0,6,B.cWx,"be",B.ag5,B.a7h,B.cmw,B.crl,B.cIP,B.a8c,B.csH,B.ag5,B.a7h,B.cac,B.a8c,B.abS,B.ckL,B.abS,B.b0,o),"bg",A.cy(B.jH,B.caa,B.ch,B.cRj,B.cvA,0,3,B.a8F,"bg",B.ae8,B.Gf,B.cJf,B.acn,B.cjT,B.Gr,B.a8F,B.ae8,B.Gf,B.acn,B.Gr,B.acg,B.ctv,B.acg,B.b0,o),"bm",A.cy(B.dj,B.ceZ,B.cp,B.ccV,B.cks,0,6,B.afI,"bm",B.a8R,B.agF,B.cQo,B.a9L,B.cja,B.ae0,B.afI,B.a8R,B.agF,B.a9L,B.ae0,B.a9Y,B.c7,B.a9Y,B.b0,o),"bn",A.cy(B.dj,B.zi,B.cp,B.cEr,B.c7o,6,5,B.aes,"bn",B.aea,B.a8D,B.agu,B.cPd,B.agu,B.a8q,B.aes,B.aea,B.a8D,B.c9C,B.a8q,B.ae9,B.jI,B.ae9,B.b0,"\u09e6"),"br",A.cy(B.ccc,B.FG,B.vs,B.crC,B.cFi,0,6,B.aaa,"br",B.a8k,B.a8b,B.can,B.a9q,B.cs_,B.a9U,B.aaa,B.a8k,B.a8b,B.a9q,B.a9U,B.afD,B.c7,B.afD,B.b0,o),"bs",A.cy(B.z5,B.cyh,B.aeB,B.cbD,B.a8_,0,6,B.agO,"bs",B.cub,B.a6c,B.cXY,B.aep,B.cjd,B.F4,B.agO,B.rx,B.Fp,B.aep,B.F4,B.Fr,B.c7,B.Fr,B.b0,o),"ca",A.cy(B.z5,B.cdM,B.vs,B.cIC,B.cuj,0,3,B.ca7,"ca",B.acb,B.Fm,B.cGj,B.c5a,B.cD8,B.Fm,B.cHm,B.acb,B.Fm,B.ce6,B.Fm,B.adO,B.QU,B.adO,B.b0,o),"chr",A.cy(B.cSB,B.rM,B.ch,B.c5E,B.fz,0,6,B.a7r,"chr",B.abV,B.a6m,B.ct4,B.aat,B.dk,B.ahc,B.a7r,B.abV,B.a6m,B.aat,B.ahc,B.adT,B.jI,B.adT,B.b0,o),"cs",A.cy(B.cDE,B.cmY,B.cp,B.chX,B.cIu,0,3,B.cON,"cs",B.eO,B.af2,B.cgE,B.afR,B.dk,B.a6k,B.cbN,B.eO,B.af2,B.afR,B.a6k,B.acY,B.c9q,B.acY,B.b0,o),"cy",A.cy(B.cvR,B.abc,B.aeB,B.cHi,B.cdP,0,3,B.a9X,"cy",B.ae7,B.aeH,B.cE2,B.c8P,B.ce4,B.csO,B.a9X,B.ae7,B.aeH,B.cgz,B.cyX,B.a71,B.c7,B.a71,B.b0,o),"da",A.cy(B.mD,B.ceq,B.cp,B.cbW,B.vj,0,3,B.a7g,"da",B.bt,B.mz,B.vo,B.abd,B.ctA,B.a9j,B.a7g,B.bt,B.mz,B.abd,B.a9j,B.px,B.Ga,B.px,B.b0,o),"de",A.cy(B.dj,B.FB,B.ch,B.pD,B.pD,0,3,B.F9,"de",B.bt,B.pB,B.Go,B.aeu,B.dk,B.PO,B.F9,B.bt,B.pB,B.Fh,B.QV,B.vF,B.c7,B.vF,B.b0,o),"de_AT",A.cy(B.dj,B.FB,B.ch,B.pD,B.pD,0,3,B.agM,"de_AT",B.bt,B.pB,B.Go,B.cny,B.dk,B.PO,B.agM,B.bt,B.pB,B.ca1,B.QV,B.vF,B.c7,B.vF,B.b0,o),"de_CH",A.cy(B.dj,B.FB,B.ch,B.pD,B.pD,0,3,B.F9,"de_CH",B.bt,B.pB,B.Go,B.aeu,B.dk,B.PO,B.F9,B.bt,B.pB,B.Fh,B.QV,B.vF,B.c7,B.vF,B.b0,o),"el",A.cy(B.cuf,B.Q9,B.cCa,B.cNY,B.cr7,0,3,B.ctH,"el",B.agY,B.acU,B.cEa,B.c6M,B.cUF,B.a7B,B.cLZ,B.agY,B.acU,B.crK,B.a7B,B.a6M,B.iq,B.a6M,B.b0,o),"en",A.cy(B.dj,B.rM,B.ch,B.jJ,B.fz,6,5,D.ej,"en",B.bt,D.dl,B.kV,D.mx,B.dk,B.eN,D.ej,B.bt,D.dl,D.mx,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_AU",A.cy(B.jH,B.zs,B.ch,B.jJ,B.fz,0,6,D.ej,"en_AU",B.bt,B.csG,B.kV,B.ckf,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_CA",A.cy(B.kS,B.cnj,B.ch,B.jJ,B.fz,6,5,D.ej,"en_CA",B.bt,D.dl,B.kV,D.mx,B.dk,B.eN,D.ej,B.bt,D.dl,D.mx,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_GB",A.cy(B.jH,B.z9,B.ch,B.jJ,B.fz,0,3,D.ej,"en_GB",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.c7,B.eM,B.b0,o),"en_IE",A.cy(B.kS,B.FG,B.ch,B.jJ,B.fz,0,3,D.ej,"en_IE",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.c7,B.eM,B.b0,o),"en_IN",A.cy(B.jH,B.abc,B.ch,B.jJ,B.fz,6,5,D.ej,"en_IN",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.iq,B.eM,B.ly,o),"en_MY",A.cy(B.jH,B.z9,B.ch,B.jJ,B.fz,0,6,D.ej,"en_MY",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_NZ",A.cy(B.jH,B.z9,B.ch,B.jJ,B.fz,0,6,D.ej,"en_NZ",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_SG",A.cy(B.jH,B.zs,B.ch,B.jJ,B.fz,6,5,D.ej,"en_SG",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_US",A.cy(B.dj,B.rM,B.ch,B.jJ,B.fz,6,5,D.ej,"en_US",B.bt,D.dl,B.kV,D.mx,B.dk,B.eN,D.ej,B.bt,D.dl,D.mx,B.eN,B.eM,B.iq,B.eM,B.b0,o),"en_ZA",A.cy(B.jH,B.cgK,B.ch,B.jJ,B.fz,6,5,D.ej,"en_ZA",B.bt,D.dl,B.kV,B.iZ,B.dk,B.eN,D.ej,B.bt,D.dl,B.iZ,B.eN,B.eM,B.c7,B.eM,B.b0,o),"es",A.cy(B.z5,B.Qi,B.ch,B.zp,B.ac6,0,3,B.mI,"es",B.mB,B.Gi,B.a93,B.pF,B.ip,B.mE,B.mI,B.mB,B.Gi,B.pF,B.mE,B.mG,B.QU,B.mG,B.b0,o),"es_419",A.cy(B.kS,B.Qi,B.ch,B.zp,B.nV,0,3,B.mI,"es_419",B.mB,B.io,B.Fk,B.pF,B.ip,B.mE,B.mI,B.mB,B.io,B.pF,B.mE,B.mG,B.iq,B.mG,B.b0,o),"es_ES",A.cy(B.z5,B.Qi,B.ch,B.zp,B.ac6,0,3,B.mI,"es_ES",B.mB,B.Gi,B.a93,B.pF,B.ip,B.mE,B.mI,B.mB,B.Gi,B.pF,B.mE,B.mG,B.QU,B.mG,B.b0,o),"es_MX",A.cy(B.z5,B.cfj,B.ch,B.zp,B.nV,6,5,B.mI,"es_MX",B.mB,B.io,B.Fk,B.a9K,B.ip,B.mE,B.mI,B.mB,B.io,B.a9K,B.mE,B.mG,B.iq,B.mG,B.b0,o),"es_US",A.cy(B.kS,B.czW,B.ch,B.zp,B.nV,6,5,B.mI,"es_US",B.mB,B.io,B.cOv,B.pF,B.ip,B.mE,B.mI,B.mB,B.io,B.pF,B.mE,B.mG,B.iq,B.mG,B.b0,o),"et",A.cy(B.dj,B.cAf,B.cp,B.cwA,B.czU,0,3,B.a8g,"et",B.aaU,B.GB,B.vo,B.ah2,B.lz,B.GB,B.a8g,B.aaU,B.GB,B.ah2,B.GB,B.a6g,B.c7,B.a6g,B.b0,o),"eu",A.cy(B.cDe,B.c63,B.caZ,B.cTF,B.cii,0,3,B.a88,"eu",B.aaA,B.agT,B.ceJ,B.a8J,B.cjn,B.a9h,B.a88,B.aaA,B.agT,B.a8J,B.a9h,B.abq,B.ab7,B.abq,B.b0,o),"fa",A.cy(B.cCH,B.cNb,B.chR,B.cbb,B.cra,5,4,B.cmz,"fa",B.ac9,B.a69,B.cFa,B.Q_,B.cUR,B.FM,B.Q_,B.ac9,B.a69,B.Q_,B.FM,B.FM,B.afg,B.FM,B.c8j,"\u06f0"),"fi",A.cy(B.cev,B.cSM,B.cp,B.cXH,B.cwK,0,3,B.ci6,"fi",B.a6t,B.af8,B.cnf,B.a6O,B.crj,B.a6L,B.cdE,B.a6t,B.af8,B.a6O,B.a6L,B.cA_,B.cgQ,B.cKZ,B.b0,o),"fil",A.cy(B.jH,B.rM,B.ch,B.jJ,B.fz,6,5,B.GC,"fil",B.vr,B.pC,B.a8S,B.vr,B.dk,B.pC,B.GC,B.ag7,B.pC,B.vr,B.pC,B.Fw,B.iq,B.Fw,B.b0,o),"fr",A.cy(B.dj,B.FG,B.vs,B.QT,B.Q7,0,3,B.vp,"fr",B.bt,B.io,B.R_,B.Fj,B.ip,B.vC,B.vp,B.bt,B.io,B.Fj,B.vC,B.vt,B.c7,B.vt,B.b0,o),"fr_CA",A.cy(B.kS,B.adX,B.vs,B.QT,B.Q7,6,5,B.vp,"fr_CA",B.bt,B.io,B.R_,B.a8f,B.ip,B.vC,B.vp,B.bt,B.io,B.a8f,B.vC,B.vt,B.c8i,B.vt,B.b0,o),"fr_CH",A.cy(B.dj,B.a7w,B.vs,B.QT,B.Q7,0,3,B.vp,"fr_CH",B.bt,B.io,B.R_,B.Fj,B.ip,B.vC,B.vp,B.bt,B.io,B.Fj,B.vC,B.vt,B.chn,B.vt,B.b0,o),"fur",A.cy(B.cdq,B.chp,B.cp,B.afz,B.afz,0,6,B.a9D,"fur",B.a7V,B.io,B.c7q,B.aaT,B.ip,B.abJ,B.a9D,B.a7V,B.io,B.aaT,B.abJ,B.afT,B.c7,B.afT,B.b0,o),"ga",A.cy(B.cmy,B.Q9,B.cp,B.cMX,B.co7,0,3,B.a92,"ga",B.ah0,B.agN,B.c85,B.a7S,B.co_,B.ah4,B.a92,B.ah0,B.agN,B.a7S,B.ah4,B.af1,B.c7,B.af1,B.b0,o),"gl",A.cy(B.kS,B.c9T,B.ch,B.cm9,B.nV,0,3,B.a6U,"gl",B.csA,B.cTL,B.Fk,B.aa1,B.ip,B.abO,B.a6U,B.chY,B.cmL,B.aa1,B.abO,B.afE,B.c7,B.afE,B.b0,o),"gsw",A.cy(B.caB,B.FB,B.cp,B.pD,B.pD,0,3,B.adS,"gsw",B.bt,B.pB,B.Go,B.Fh,B.dk,B.a7k,B.adS,B.bt,B.pB,B.Fh,B.a7k,B.aev,B.c7,B.aev,B.b0,o),"gu",A.cy(B.dj,B.zi,B.cp,B.cpz,B.ctg,6,5,B.a8T,"gu",B.a9l,B.afc,B.cik,B.aeS,B.dk,B.aee,B.a8T,B.a9l,B.afc,B.aeS,B.aee,B.a87,B.aci,B.a87,B.ly,o),"haw",A.cy(B.dj,B.zs,B.cp,B.a8a,B.a8a,6,5,B.a8j,"haw",B.eO,D.dl,B.dk,B.ad2,B.dk,B.abt,B.a8j,B.eO,D.dl,B.ad2,B.abt,B.aga,B.iq,B.aga,B.b0,o),"he",A.cy(B.dj,B.aeM,B.ch,B.a8O,B.aaq,6,5,B.FL,"he",B.eO,B.Ff,B.a7n,B.Fu,B.dk,B.Ge,B.FL,B.eO,B.Ff,B.Fu,B.Ge,B.FH,B.Gx,B.FH,B.z3,o),"hi",A.cy(B.jH,B.zs,B.ch,B.cNe,B.c9d,6,5,B.a74,"hi",B.aaK,B.FI,B.cHy,B.a9d,B.cGE,B.a8m,B.a74,B.aaK,B.FI,B.a9d,B.a8m,B.a9i,B.jI,B.a9i,B.ly,o),"hr",A.cy(B.dj,B.cda,B.cp,B.c8q,B.csN,0,6,B.cKU,"hr",B.a7o,B.a6c,B.vo,B.afv,B.cTT,B.F4,B.cGI,B.a7o,B.Fp,B.afv,B.F4,B.Fr,B.cvW,B.Fr,B.b0,o),"hu",A.cy(B.ciy,B.coC,B.cp,B.cMP,B.ciC,0,3,B.a6l,"hu",B.ace,B.a6q,B.c7F,B.a9G,B.c8K,B.aaX,B.a6l,B.ace,B.a6q,B.a9G,B.aaX,B.agy,B.Gx,B.agy,B.b0,o),"hy",A.cy(B.cbl,B.cGZ,B.ch,B.cmt,B.clG,0,6,B.cdY,"hy",B.aav,B.a8y,B.cag,B.abb,B.cmO,B.abE,B.cEz,B.aav,B.a8y,B.abb,B.abE,B.a8C,B.c7,B.a8C,B.b0,o),"id",A.cy(B.dj,B.afq,B.cp,B.agK,B.ab4,6,5,B.Gh,"id",B.bt,B.Fl,B.abR,B.Fb,B.lz,B.Gv,B.Gh,B.bt,B.Fl,B.Fb,B.Gv,B.FD,B.Ga,B.FD,B.b0,o),"in",A.cy(B.dj,B.afq,B.cp,B.agK,B.ab4,6,5,B.Gh,"in",B.bt,B.Fl,B.abR,B.Fb,B.lz,B.Gv,B.Gh,B.bt,B.Fl,B.Fb,B.Gv,B.FD,B.Ga,B.FD,B.b0,o),"is",A.cy(B.chC,B.cHN,B.ch,B.cnq,B.vj,0,3,B.aeC,"is",B.ab6,B.ad3,B.cXP,B.ahd,B.cfA,B.adW,B.aeC,B.ab6,B.ad3,B.ahd,B.adW,B.a9o,B.c7,B.a9o,B.b0,o),"it",A.cy(B.a9x,B.clF,B.rG,B.a8p,B.nV,0,3,B.Gz,"it",B.Fo,B.Gl,B.Gy,B.Fe,B.ip,B.F8,B.Gz,B.Fo,B.Gl,B.Fe,B.F8,B.FE,B.c7,B.FE,B.b0,o),"it_CH",A.cy(B.a9x,B.a7w,B.rG,B.a8p,B.nV,0,3,B.Gz,"it_CH",B.Fo,B.Gl,B.Gy,B.Fe,B.ip,B.F8,B.Gz,B.Fo,B.Gl,B.Fe,B.F8,B.FE,B.c7,B.FE,B.b0,o),"iw",A.cy(B.dj,B.aeM,B.ch,B.a8O,B.aaq,6,5,B.FL,"iw",B.eO,B.Ff,B.a7n,B.Fu,B.dk,B.Ge,B.FL,B.eO,B.Ff,B.Fu,B.Ge,B.FH,B.Gx,B.FH,B.z3,o),"ja",A.cy(B.c5U,B.cEv,B.cp,B.a9k,B.a9k,6,5,B.ir,"ja",B.eO,B.FN,B.crM,B.ir,B.dk,B.FN,B.ir,B.eO,B.FN,B.ir,B.FN,B.a95,B.cw_,B.a95,B.b0,o),"ka",A.cy(B.mD,B.cog,B.ch,B.cKJ,B.cEo,0,6,B.a7T,"ka",B.acx,B.a6N,B.cbz,B.aaG,B.cgn,B.aeR,B.a7T,B.acx,B.a6N,B.aaG,B.aeR,B.agR,B.c7,B.agR,B.b0,o),"kk",A.cy(B.dj,B.c7d,B.ch,B.ccR,B.c7B,0,6,B.cke,"kk",B.afd,B.a64,B.cJ6,B.a6o,B.cBM,B.a8A,B.c6f,B.afd,B.a64,B.a6o,B.a8A,B.a9a,B.c7,B.a9a,B.b0,o),"km",A.cy(B.mD,B.Q9,B.ch,B.cca,B.crr,6,5,B.Fi,"km",B.ah1,B.a8w,B.a6F,B.Fi,B.a6F,B.a9z,B.Fi,B.ah1,B.a8w,B.Fi,B.a9z,B.chN,B.jI,B.cG1,B.b0,o),"kn",A.cy(B.mD,B.cKY,B.cp,B.cT8,B.cid,6,5,B.abY,"kn",B.a7v,B.a7L,B.cgt,B.adQ,B.chT,B.aed,B.abY,B.a7v,B.a7L,B.adQ,B.aed,B.aa4,B.aci,B.aa4,B.ly,o),"ko",A.cy(B.cbI,B.cSG,B.cp,B.cGW,B.fz,6,5,B.vx,"ko",B.vx,B.Gt,B.c9h,B.vx,B.cUY,B.Gt,B.vx,B.vx,B.Gt,B.vx,B.Gt,B.aas,B.csw,B.aas,B.b0,o),"ky",A.cy(B.cnJ,B.cDV,B.cp,B.cGq,B.ckZ,0,6,B.a96,"ky",B.Fy,B.a7x,B.cH2,B.cfh,B.cqR,B.agD,B.cM3,B.Fy,B.a7x,B.cjL,B.agD,B.ab2,B.c7,B.ab2,B.b0,o),"ln",A.cy(B.c5S,B.cBR,B.cp,B.ciq,B.cqf,0,6,B.a9c,"ln",B.agP,B.abw,B.cIl,B.adU,B.cp1,B.a7J,B.a9c,B.agP,B.abw,B.adU,B.a7J,B.a7E,B.c7,B.a7E,B.b0,o),"lo",A.cy(B.cka,B.cue,B.ch,B.cEn,B.cf8,6,5,B.a72,"lo",B.eO,B.a84,B.cVl,B.a6f,B.cov,B.a9b,B.a72,B.eO,B.a84,B.a6f,B.a9b,B.a76,B.cGe,B.a76,B.b0,o),"lt",A.cy(B.cif,B.c6H,B.cp,B.cdr,B.a7H,0,3,B.cOF,"lt",B.afK,B.a77,B.cfG,B.aeA,B.cEf,B.ah9,B.cmI,B.afK,B.a77,B.aeA,B.ah9,B.adY,B.c7,B.adY,B.b0,o),"lv",A.cy(B.cod,B.ckP,B.cp,B.cBW,B.cKX,0,6,B.a6X,"lv",B.bt,B.aaR,B.cdH,B.aeZ,B.cVs,B.ckX,B.a6X,B.bt,B.aaR,B.aeZ,B.cg5,B.cGL,B.c7,B.cd_,B.b0,o),"mg",A.cy(B.dj,B.c8Y,B.cp,B.cnt,B.fz,0,6,B.a8P,"mg",B.bt,B.aeJ,B.clN,B.ab5,B.ip,B.afe,B.a8P,B.bt,B.aeJ,B.ab5,B.afe,B.afM,B.c7,B.afM,B.b0,o),"mk",A.cy(B.cGw,B.cem,B.ch,B.ccK,B.cYr,0,6,B.abu,"mk",B.FC,B.Gf,B.c7x,B.a63,B.c6o,B.a99,B.abu,B.FC,B.Gf,B.a63,B.a99,B.ab3,B.c7,B.ab3,B.b0,o),"ml",A.cy(B.dj,B.cV5,B.ch,B.cwm,B.cmf,6,5,B.afG,"ml",B.acE,B.ck6,B.aeE,B.aax,B.aeE,B.a9T,B.afG,B.acE,B.cf_,B.aax,B.a9T,B.cuP,B.cEy,B.cYg,B.ly,o),"mn",A.cy(B.cL4,B.cpD,B.cp,B.cuw,B.cai,0,6,B.cgT,"mn",B.a7G,B.Fv,B.cgV,B.a8K,B.cdh,B.Fv,B.cJQ,B.a7G,B.Fv,B.a8K,B.Fv,B.cY0,B.ab7,B.cNN,B.b0,o),"mr",A.cy(B.mD,B.zi,B.ch,B.cUC,B.cgl,6,5,B.agt,"mr",B.aaZ,B.FI,B.cEg,B.aer,B.c6D,B.adR,B.agt,B.aaZ,B.FI,B.aer,B.adR,B.abf,B.jI,B.abf,B.ly,"\u0966"),"ms",A.cy(B.cmH,B.ct9,B.rG,B.agG,B.agG,0,6,B.abX,"ms",B.a83,B.agx,B.cgD,B.a8r,B.coK,B.acX,B.abX,B.a83,B.agx,B.a8r,B.acX,B.a9n,B.iq,B.a9n,B.b0,o),"mt",A.cy(B.jH,B.cbu,B.cp,B.c8S,B.cnC,6,5,B.afy,"mt",B.cqU,B.ciK,B.cpm,B.afB,B.lz,B.ago,B.afy,B.csJ,B.cKq,B.afB,B.ago,B.a90,B.c7,B.a90,B.b0,o),"my",A.cy(B.cqe,B.cF8,B.cp,B.caz,B.cKc,6,5,B.a9r,"my",B.abB,B.aaH,B.cnY,B.a7C,B.dk,B.Gm,B.a9r,B.abB,B.aaH,B.a7C,B.Gm,B.Gm,B.c8y,B.Gm,B.b0,"\u1040"),"nb",A.cy(B.kS,B.PM,B.ch,B.Qd,B.vj,0,3,B.vv,"nb",B.bt,B.mz,B.vo,B.QS,B.lz,B.vu,B.vv,B.bt,B.mz,B.PP,B.vu,B.px,B.c7,B.px,B.b0,o),"ne",A.cy(B.cYW,B.c8e,B.rG,B.acv,B.acv,6,5,B.GA,"ne",B.crT,B.agJ,B.ac3,B.GA,B.ac3,B.a6d,B.GA,B.c9n,B.agJ,B.GA,B.a6d,B.a6J,B.c7,B.a6J,B.b0,"\u0966"),"nl",A.cy(B.kS,B.cn7,B.ch,B.cL3,B.cc6,0,3,B.age,"nl",B.bt,B.acc,B.civ,B.aba,B.lz,B.a8z,B.age,B.bt,B.acc,B.aba,B.a8z,B.abP,B.c7,B.abP,B.b0,o),"no",A.cy(B.kS,B.PM,B.ch,B.Qd,B.vj,0,3,B.vv,"no",B.bt,B.mz,B.vo,B.QS,B.lz,B.vu,B.vv,B.bt,B.mz,B.PP,B.vu,B.px,B.c7,B.px,B.b0,o),"no_NO",A.cy(B.kS,B.PM,B.ch,B.Qd,B.vj,0,3,B.vv,"no_NO",B.bt,B.mz,B.vo,B.QS,B.lz,B.vu,B.vv,B.bt,B.mz,B.PP,B.vu,B.px,B.c7,B.px,B.b0,o),"nyn",A.cy(B.dj,B.z9,B.cp,B.ciH,B.fz,0,6,B.afZ,"nyn",B.bt,B.afC,B.cxu,B.aar,B.lz,B.afh,B.afZ,B.bt,B.afC,B.aar,B.afh,B.acf,B.c7,B.acf,B.b0,o),"or",A.cy(B.dj,B.rM,B.ch,B.cze,B.fz,6,5,B.G8,"or",B.a8Z,B.a7t,B.cki,B.G8,B.dk,B.acJ,B.G8,B.a8Z,B.a7t,B.G8,B.acJ,B.afi,B.jI,B.afi,B.ly,o),"pa",A.cy(B.dj,B.zs,B.rG,B.cb6,B.cvx,6,5,B.abH,"pa",B.aem,B.aa8,B.clM,B.abN,B.cU_,B.a7R,B.abH,B.aem,B.aa8,B.abN,B.a7R,B.acQ,B.jI,B.acQ,B.ly,o),"pl",A.cy(B.mD,B.cyj,B.rG,B.cBK,B.cEj,0,3,B.cbP,"pl",B.cGT,B.cUO,B.cGn,B.aaO,B.crJ,B.aeX,B.csp,B.cdS,B.cmN,B.aaO,B.aeX,B.a8e,B.c7,B.a8e,B.b0,o),"ps",A.cy(B.cNi,B.cmu,B.cp,B.ct8,B.crF,5,4,B.a78,"ps",B.cbM,D.dl,B.aco,B.a78,B.aco,B.F3,B.coG,B.c9G,D.dl,B.cbc,B.F3,B.F3,B.afg,B.F3,B.c7m,"\u06f0"),"pt",A.cy(B.dj,B.a79,B.cp,B.R1,B.nV,6,5,D.jG,"pt",B.bt,P.pE,B.Gy,N.rI,B.ip,M.zl,D.jG,B.bt,P.pE,N.rI,M.zl,O.rK,B.c7,O.rK,B.b0,o),"pt_BR",A.cy(B.dj,B.a79,B.cp,B.R1,B.nV,6,5,D.jG,"pt_BR",B.bt,P.pE,B.Gy,N.rI,B.ip,M.zl,D.jG,B.bt,P.pE,N.rI,M.zl,O.rK,B.c7,O.rK,B.b0,o),"pt_PT",A.cy(B.kS,B.cWG,B.ch,B.R1,B.nV,6,2,D.jG,"pt_PT",B.bt,P.pE,B.Fk,N.rI,B.ip,B.ac4,D.jG,B.bt,P.pE,N.rI,B.ac4,O.rK,B.c7,O.rK,B.b0,o),"ro",A.cy(B.kS,B.cqK,B.ch,B.cjs,B.ccv,0,6,B.aew,"ro",B.aag,B.io,B.cIQ,B.a7M,B.cPy,B.aaD,B.aew,B.aag,B.io,B.a7M,B.aaD,B.acl,B.c7,B.acl,B.b0,o),"ru",A.cy(B.dj,B.cpN,B.ch,B.cVV,B.c5k,0,3,B.cXQ,"ru",B.Fy,B.acC,B.aa0,B.cTY,B.agl,B.abU,B.a96,B.Fy,B.acC,B.cWM,B.abU,B.afb,B.c7,B.afb,B.b0,o),"si",A.cy(B.cSs,B.cPj,B.cp,B.c5t,B.cN7,0,6,B.Gg,"si",B.aaM,B.ag8,B.cJt,B.Gg,B.cqW,B.a8E,B.Gg,B.aaM,B.ag8,B.Gg,B.a8E,B.abp,B.Ga,B.abp,B.b0,o),"sk",A.cy(B.dj,B.cu5,B.vs,B.cf4,B.cdx,0,3,B.cND,"sk",B.rx,B.a7X,B.cTM,B.agV,B.dk,B.afj,B.cd3,B.rx,B.a7X,B.agV,B.afj,B.acW,B.Gx,B.acW,B.b0,o),"sl",A.cy(B.cri,B.c9A,B.rG,B.cFw,B.a7H,0,6,B.aha,"sl",B.rx,B.af7,B.cfB,B.a8W,B.clj,B.aeT,B.aha,B.rx,B.af7,B.a8W,B.aeT,B.ac1,B.c7,B.ac1,B.b0,o),"sq",A.cy(B.ci_,B.cFr,B.ch,B.cmG,B.clw,0,6,B.ags,"sq",B.aei,B.a6C,B.clI,B.agb,B.csD,B.adP,B.ags,B.aei,B.a6C,B.agb,B.adP,B.a8H,B.cCK,B.a8H,B.b0,o),"sr",A.cy(B.dj,B.aad,B.cp,B.cYq,B.cBY,0,6,B.ae_,"sr",B.FC,B.afu,B.ceE,B.afk,B.cb_,B.agm,B.ae_,B.FC,B.afu,B.afk,B.agm,B.ae5,B.c7,B.ae5,B.b0,o),"sr_Latn",A.cy(B.dj,B.aad,B.cp,B.cl2,B.a8_,0,6,B.a8x,"sr_Latn",B.rx,B.Fp,B.cGk,B.a7I,B.cqJ,B.a7m,B.a8x,B.rx,B.Fp,B.a7I,B.a7m,B.abr,B.c7,B.abr,B.b0,o),"sv",A.cy(B.cCs,B.adX,B.cp,B.cNL,B.vj,0,3,B.acy,"sv",B.bt,B.mz,B.cfI,B.aeW,B.lz,B.a9F,B.acy,B.bt,B.mz,B.aeW,B.a9F,B.agW,B.c7,B.agW,B.b0,o),"sw",A.cy(B.jH,B.z9,B.cp,B.cSq,B.cj6,0,6,B.a9W,"sw",B.bt,D.dl,B.aam,B.aac,B.aam,B.F5,B.a9W,B.bt,D.dl,B.aac,B.F5,B.F5,B.c7,B.F5,B.b0,o),"ta",A.cy(B.dj,B.zi,B.ch,B.c6a,B.cc8,6,5,B.a9A,"ta",B.abo,B.a7u,B.cYe,B.a8n,B.c7p,B.aez,B.a9A,B.abo,B.a7u,B.a8n,B.aez,B.aal,B.jI,B.aal,B.ly,o),"te",A.cy(B.dj,B.c62,B.cp,B.ccB,B.c66,6,5,B.aeh,"te",B.ab8,B.afr,B.ckh,B.ag0,B.cm1,B.aaw,B.aeh,B.ab8,B.afr,B.ag0,B.aaw,B.aaW,B.jI,B.aaW,B.ly,o),"th",A.cy(B.mD,B.cie,B.cp,B.chi,B.cSD,6,5,B.a8N,"th",B.Gn,B.aay,B.a85,B.Gn,B.a85,B.a86,B.a8N,B.Gn,B.aay,B.Gn,B.a86,B.a8i,B.cBv,B.a8i,B.b0,o),"tl",A.cy(B.jH,B.rM,B.ch,B.jJ,B.fz,6,5,B.GC,"tl",B.vr,B.pC,B.a8S,B.vr,B.dk,B.pC,B.GC,B.ag7,B.pC,B.vr,B.pC,B.Fw,B.iq,B.Fw,B.b0,o),"tr",A.cy(B.cic,B.cmW,B.cp,B.c6J,B.crv,0,6,B.ag_,"tr",B.acm,B.aaN,B.c97,B.a8M,B.ce0,B.a73,B.ag_,B.acm,B.aaN,B.a8M,B.a73,B.acA,B.c7,B.acA,B.b0,o),"uk",A.cy(B.cvJ,B.cUM,B.ch,B.cKb,B.cdI,0,6,B.cg4,"uk",B.csV,B.aeN,B.aa0,B.a9E,B.agl,B.Gr,B.c95,B.clu,B.aeN,B.a9E,B.Gr,B.ael,B.c7,B.ael,B.b0,o),"ur",A.cy(B.mD,B.cc5,B.cp,B.aaS,B.aaS,6,5,B.F6,"ur",B.bt,D.dl,B.abZ,B.F6,B.abZ,B.Fs,B.F6,B.bt,D.dl,B.F6,B.Fs,B.Fs,B.jI,B.Fs,B.b0,o),"uz",A.cy(B.cpH,B.crY,B.ch,B.cOK,B.cjK,0,6,B.cEY,"uz",B.aao,B.acP,B.chf,B.cWF,B.cWL,B.aa2,B.cPA,B.aao,B.acP,B.csm,B.aa2,B.agw,B.czO,B.agw,B.b0,o),"vi",A.cy(B.coR,B.zi,B.c5g,B.cE9,B.cpv,0,6,B.cmc,"vi",B.eO,B.aaC,B.cXU,B.cl1,B.dk,B.a9s,B.ah_,B.eO,B.aaC,B.ah_,B.a9s,B.a7D,B.c7,B.a7D,B.b0,o),"zh",A.cy(B.Gw,B.a68,B.cp,B.vD,B.vD,0,6,B.Gp,"zh",B.eO,B.pI,B.acS,B.ir,B.a6x,B.Fz,B.Gp,B.eO,B.pI,B.ir,B.Fz,B.pz,B.aa_,B.pz,B.b0,o),"zh_CN",A.cy(B.Gw,B.a68,B.cp,B.vD,B.vD,0,6,B.Gp,"zh_CN",B.eO,B.pI,B.acS,B.ir,B.a6x,B.Fz,B.Gp,B.eO,B.pI,B.ir,B.Fz,B.pz,B.aa_,B.pz,B.b0,o),"zh_HK",A.cy(B.Gw,B.cm6,B.a9V,B.vD,B.vD,6,5,B.ir,"zh_HK",B.eO,B.pI,B.Q3,B.ir,B.dk,B.Fn,B.ir,B.eO,B.pI,B.ir,B.Fn,B.pz,B.cXR,B.pz,B.b0,o),"zh_TW",A.cy(B.Gw,B.cNf,B.a9V,B.ab_,B.ab_,6,5,B.ir,"zh_TW",B.eO,B.pI,B.Q3,B.ir,B.Q3,B.Fn,B.ir,B.eO,B.pI,B.ir,B.Fn,B.pz,B.csu,B.pz,B.b0,o),"zu",A.cy(B.mD,B.rM,B.cp,B.fz,B.fz,6,5,B.a70,"zu",B.cms,B.agj,B.ci1,B.a6H,B.dk,B.aen,B.a70,B.bt,B.agj,B.a6H,B.aen,B.abz,B.c7,B.abz,B.b0,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a3(C.n_(u),7)
p=D.m.a3(C.jq(u),12)===0?12:D.m.a3(C.jq(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.h6(s,$.eAd(),new A.dYp(u,new A.dYq(),r,q,p),o)},
e25:function e25(){},
dPa:function dPa(d){this.a=d},
dSJ:function dSJ(){},
dYq:function dYq(){},
dYp:function dYp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f0Y(d,e){var w=A.f8n(d)
return A.f0X(new A.dUF(w),new A.dUG(w),new A.dUH(w),e,new A.dUI(w),A.f4o(),new A.dUJ())},
dUJ:function dUJ(){},
dUH:function dUH(d){this.a=d},
dUF:function dUF(d){this.a=d},
dUG:function dUG(d){this.a=d},
dUI:function dUI(d){this.a=d},
oS(d,e,f,g){return new A.lp(f,g,e,d)},
eCZ(d){var w,v
if(d==="void")return B.ov
for(w=0;w<8;++w){v=B.cn6[w]
if(v.b===d)return v}return B.Wv},
uG(d,e,f,g,h,i,j){return new A.lW(h,j,e,g,d,i,f)},
eg6(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gYH(),u=A.eEs(h,j,null),t=A.ega(h,d,m),s=A.egb(h,g,j,e,n),r=A.aum(e)
r.toString
w=x.G
w.a(r)
u=A.aum(u)
u.toString
return new A.iq(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aP4,new C.r7(x.kz),m.i("@<0>").cw(n).i("iq<1,2>"))},
eEs(d,e,f){return B.mL},
eEj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.ega(i,d,r),t=A.egb(i,h,m,f,a0),s=A.aum(f)
s.toString
w=x.G
w.a(s)
v=A.aum(l)
v.toString
return new A.iq(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.r7(x.kz),r.i("@<0>").cw(a0).i("iq<1,2>"))},
ega(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.K(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.J)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.l1(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.W(0,r))C.az(A.l1(u+r+"'.",d,q,p,q,q))
n.n(0,r,s)}return C.kn(n,o,f)},
egb(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ac(0,B.bS),n=x.N,m=C.K(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.J)(e),++s){w=e[s]
if(D.b.R(w.a,"@"))throw C.y(A.l1(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.qm){o=w.a
n=f.gYH()
throw C.y(A.l1("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.W(0,r))C.az(A.l1(t+r+"'.",d,q,p,q,q))
m.n(0,r,w)}return C.kn(m,n,h)},
eEu(d,e){var w={},v=x.N,u=C.ar(v)
w.a=!1
new A.beI(w,C.ar(v),e,u).$1(d)
return new C.aXb(u,w.a)},
eEw(d,e,f){var w,v,u,t,s
if(D.b.R(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.R(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.D(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cT(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cT(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.D(v.h(e,"type"),"object"))if(w.b(t)){w=J.R(t)
w=w.gD(t)===1&&w.W(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.eEv(e,u)
return!1},
eEv(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cT(e,"/Checkable/properties/checks")||D.b.cT(e,s)
else w=!1
if(w)return!0
v=J.v(d,"items")
if(!x.f.b(v))return!1
w=J.R(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cT(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.de(t)
return w.W(t,"condition")&&w.W(t,"message")}return!1},
beJ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.ar(x.N)
for(v=J.ag(J.j0(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.aua.k(0,u)&&!B.HZ.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.v(d,k):null
i=i.b(s)
r=i?J.fr(J.j0(s),x.N).di(0):D.r
if(i){w=x.N
v=x.X
q=C.ca(e,w,v)
p=C.K(w,v)
if(h)p.v(0,J.cL(j,w,v))
p.v(0,J.cL(s,w,v))
q.n(0,k,p)
o=q}else o=e
n=new A.beK(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.ca(n,i,x.X)
m.H(0,k)
l=C.ar(i)
A.a7y(m,l)
if(!r.aN(0,l.ge_(l))){i=$.Ai()
C.ho(n)
h=i.a.get(n)
if(h==null?!1:h)i.n(0,m,!0)
return m}}return n},
beB(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.de(a9),a8=a7.W(a9,a1)||a7.W(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.ag(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.de(k)
if(J.jh(i.gc4(k),new A.beC()))throw C.y(A.l1("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mL(k,s,r)}h=J.v(j,"$ref")
if(typeof h=="string"){if(D.b.cT(h,"/ComponentCommon")){i=C.K(s,q)
i.n(0,"id",C.a6(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.n(0,g,C.a6(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.n(0,"@metadata",A.eEq())
t.push(C.a6(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cT(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.v($.edo(),"Checkable")
g.toString
g=J.v(p.a(g),a1)
g.toString
p.a(g)
f=J.R(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.v(p.a(g),a2)
g.toString
C.bk(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a6(["properties",C.a6([i,C.a6(["type","array","description",g,"items",C.a6(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.R(h,"#/")){d=A.egc(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cL(d,s,r)
A.beB(a0,b0,b4?v:u,b2,b3,b4,b5)
A.e5g(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.e5g(j,b5)
continue}A.beB(j,b0,v,b2,b3,b4,b5)
A.e5g(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
e5g(d,e){var w,v,u,t
if(e==null)return
w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
if(B.dRq.k(0,t))w.n(0,t,u.b)}if(w.a!==0)e.push(w)},
eEq(){var w,v,u=J.v($.edo(),"ComponentCommon")
u.toString
w=x.f
u=J.v(w.a(u),"properties")
u.toString
w.a(u)
w=J.R(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.beD().$1(v)
u.toString
return x.G.a(u)},
egc(d,e){var w,v,u,t,s,r
if(!D.b.R(e,"#/"))return null
w=x.gQ
v=new C.ab(C.a(D.b.aw(e,2).split("/"),x.s),new A.beN(),w)
for(u=new C.ba(v,v.gD(0),w.i("ba<au.E>")),t=x.f,w=w.i("au.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eS(s,r))s=J.v(s,r)
else return null}return s},
e5h(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e5h(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.v(d,q)=="string"){v=$.Ai()
C.ho(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.K(x.N,x.X)
for(t=J.ds(d),t=t.gU(t);t.t();){s=t.gC(t)
if(!(u&&J.D(s.a,q))){r=s.a
r.toString
C.bk(r)
s=s.b
v.n(0,r,A.e5h(s,!0,w&&r==="properties"))}}return v},
axS(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.axS(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.v(d,i)=="string"){if(g){v=$.Ai()
C.ho(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cL(d,x.N,x.X)
t=x.N
s=x.X
r=C.bV(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.axR(C.bk(v),e,null)
if(q!=null){v=C.K(t,s)
for(p=q.gc3(q),p=p.gU(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.n(0,n,A.pN(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.e5f(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.n(0,"commonTypesRef",l)
r.n(0,"$ref",l)}}k=C.K(t,s)
for(v=new C.bw(r,C.M(r).i("bw<1,2>")).gU(0);v.t();){j=v.d
t=j.a
s=j.b
k.n(0,t,A.axS(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.Ai()
C.ho(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.Ai().n(0,k,!0)
return k},
axR(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.R(d,l))return k
w=D.b.aw(d,8)
if(D.b.k(w,"/"))return k
v=C.a5(w,"~1","/")
u=C.a5(v,"~0","~")
t=f==null?C.ar(x.N):f
if(!t.E(0,u))return k
s=J.v(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cL(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.R(p,l)){o=A.axR(p,e,t)
if(o!=null){v=C.K(v,r)
for(r=o.gc3(o),r=r.gU(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}for(r=q.gc3(q),r=r.gU(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}return v}}return q},
e5f(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aw(d,D.b.ca(d,u)+8)
else if(D.b.R(d,u))w=D.b.aw(d,8)
else return v
if(w.length===0)return v
return B.HZ.k(0,D.c.gN(w.split("/")))?w:v},
eEr(d){var w,v,u,t=J.R(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a6(["not",C.K(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gU(d),v=x.N;t.t();){u=t.gC(t)
u=C.a5(u,"~","~0")
w.push(C.a6(["$ref","#/components/"+C.a5(u,"/","~1")],v,v))}t=C.a6(["oneOf",w,"discriminator",C.a6(["propertyName","component"],v,v)],v,x.X)}return t},
eEt(d){var w,v,u,t=J.R(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a6(["not",C.K(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gU(d),v=x.N;t.t();){u=t.gC(t)
u=C.a5(u,"~","~0")
w.push(C.a6(["$ref","#/functions/"+C.a5(u,"/","~1")],v,v))}t=C.a6(["oneOf",w],v,x.X)}return t},
e5e(d){var w=C.K(x.N,x.X),v=d.f
if(C.hH(v))w.n(0,"requiresUserActivation",v)
return w},
a7y(d,e){var w,v,u
if(x.j.b(d))for(w=J.ag(d);w.t();)A.a7y(w.gC(w),e)
else if(x.f.b(d)){w=J.R(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.R(v,"#/$defs/")){u=D.c.gN(D.b.aw(v,8).split("/"))
u=C.a5(u,"~1","/")
e.E(0,C.a5(u,"~0","~"))}for(w=J.ag(w.geD(d));w.t();)A.a7y(w.gC(w),e)}},
eEx(d){var w={}
w.a=!1
new A.beL(w).$1(d)
return w.a},
eg9(d,e){var w=x.N,v=x.X,u=C.ca(e,w,v),t=J.R(d),s=t.h(d,"$defs")
if(s==null)t=t.W(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cL(s,w,v))
return new A.beH(C.ar(w),u).$1(d)},
pN(d){var w,v,u,t
if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),A.pN(u.b))}v=$.Ai()
C.ho(d)
u=v.a.get(d)
if(u==null?!1:u)v.n(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.pN(v.gC(v)))
return w}return d},
axQ(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.R(d)
w=J.R(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gc3(d),s=s.gU(s);s.t();){v=s.gC(s)
u=v.a
if(!w.W(e,u)||!A.axQ(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.R(d)
w=J.R(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.axQ(s.h(d,t),w.h(e,t)))return!1
return!0}return J.D(d,e)},
aum(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.K(w,w)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),A.aum(u.b))}s=C.kn(w,x.N,x.X)
w=$.Ai()
C.ho(d)
v=w.a.get(d)
if(v==null?!1:v)w.n(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.aum(v.gC(v)))
return C.fY(w,x.X)}return d},
lp:function lp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xL:function xL(d,e){this.a=d
this.b=e},
awa:function awa(d,e,f){this.c=d
this.a=e
this.b=f},
lW:function lW(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
jn:function jn(){},
iq:function iq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
_.at=o
_.ax=p
_.ay=q
_.CW=_.ch=$
_.cx=r
_.cy=null
_.db=$
_.$ti=s},
beF:function beF(){},
beG:function beG(d){this.a=d},
beI:function beI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beK:function beK(d,e,f){this.a=d
this.b=e
this.c=f},
beC:function beC(){},
beD:function beD(){},
beN:function beN(){},
beM:function beM(){},
beL:function beL(d){this.a=d},
beO:function beO(){},
beP:function beP(d){this.a=d},
beE:function beE(d){this.a=d},
beH:function beH(d,e){this.a=d
this.b=e},
aRf:function aRf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ccI:function ccI(){},
e5y(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.de(d),r=s.W(d,"@path"),q=s.W(d,"path")
if(!r&&!q)throw C.y(A.cT('DataBinding is missing a "path" or "@path" field.',u,t,B.aO,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cT('DataBinding "'+w+'" must be a String, got '+J.bb(v).q(0)+".",u,t,B.aO,u,u,u))
return new A.bgX(v,r)},
Y1(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.de(d),m=n.W(d,"@call"),l=n.W(d,"call")
if(!m&&!l)throw C.y(A.cT('FunctionCall is missing a "call" or "@call" field.',p,o,B.aO,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cT('FunctionCall "'+w+'" must be a String, got '+J.bb(v).q(0)+".",p,o,B.aO,p,p,p))
if(n.W(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.jh(J.j0(u),new A.boA()))throw C.y(A.cT('FunctionCall "args" must be a string-keyed Map, got '+J.bb(u).q(0)+".",p,o,B.aO,p,p,p))
t=C.bV(u,x.N,x.z)}else t=C.K(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cT('FunctionCall "returnType" must be a String, got '+J.bb(s).q(0)+".",p,o,B.aO,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cT('FunctionCall "catalogId" must be a String, got '+J.bb(q).q(0)+".",p,o,B.aO,p,p,p))
C.bh(s)
n=A.eCZ(r?"any":s)
return new A.Pv(v,t,n,m?C.bh(q):p,m)},
bgX:function bgX(d,e){this.a=d
this.b=e},
Pv:function Pv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
boA:function boA(){},
bf5:function bf5(d,e){this.a=d
this.b=e},
eF1(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.K(d,x.bF),a1=x.S,a2=C.K(d,a1)
a1=C.K(d,a1)
w=new A.ayp(a0,C.K(d,x.C),C.K(d,x.dV),a2,a1,C.K(d,x.mw))
for(d=new C.bw(a3,C.M(a3).i("bw<1,2>")).gU(0);d.t();){v=d.d
u=v.a
t=e
s=e
r=!1
q=v.b
p=q.a
v=p
v=typeof v=="string"
if(v){s=q.b
t=p}o=u
if(!v)throw C.y(C.aX("Pattern matching error"))
w.aMv(o,t,s,a4)}for(d=new C.ii(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.W(0,r))continue
n=C.a([new C.a3C([0,1,0,r])],v)
while(n.length!==0){r=D.c.gam(n).a
m=a0.h(0,r[3])
if(m==null)m=D.t
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.W(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a3C([l-1,j,k,r[3]])
n.push(new C.a3C([0,1,0,h]))
i=!1
break}if(g>=k)k=g+1
f=a1.h(0,h)
if(f==null)f=1
if(f>9007199254740991-j){w.w=!0
j=9007199254740991}else j+=f}}if(!i)continue
a2.n(0,r[3],k)
if(k>w.e)w.e=k
a1.n(0,r[3],j)
if(j>w.r)w.r=j
n.pop()}}return w},
ayp:function ayp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
bfJ:function bfJ(d,e){this.a=d
this.b=e},
bfH:function bfH(d){this.a=d},
bfI:function bfI(d){this.a=d},
egx(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pQ(d,e,g,C.bV(f,x.N,x.z),new A.lU(w,x.iT),new A.lU(v,x.oO))
A.VA(h)
v.d=A.rt(A.b6L(h),null,x.b)
return v},
pQ:function pQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bK9:function bK9(d){this.a=d},
aJM:function aJM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bTt:function bTt(d){this.a=d},
bTu:function bTu(d,e){this.a=d
this.b=e},
egP(){var w=x.N,v=A.az0(null)
if(v==null)v=C.K(w,x.X)
return new A.bhC(v,C.K(w,x.cG),C.K(x.d6,x.he),C.ar(x.aV))},
az0(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.An(J.j0(d),new A.bhE())){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.az0(u.b))}return w}w=x.X
w=C.K(w,w)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.az0(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.az0(v.gC(v)))
return w}return d},
bhF(d){var w,v,u,t=null,s="DATA_ERROR",r=$.exi()
if(r.b.test(d))throw C.y(A.VM("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.t
r=x.ca
r=C.I(new C.eU(new C.W(C.a(d.split("/"),x.s),new A.bhG(),x.cF),new A.bhH(),r),r.i("L.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.J)(w),++v){u=w[v]
if(B.dS7.k(0,u))throw C.y(A.VM("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
egQ(d){if(d.length===0)return"/"
return"/"+new C.ab(d,new A.bhD(),C.a3(d).i("ab<1,c>")).a5(0,"/")},
egR(d,e){var w=null,v="DATA_ERROR",u=$.a5x(),t=u.b.test(d)?C.b8(d,w):w
if(t==null)throw C.y(A.VM("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.VM("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eFy(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.VM(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a5x()
p=(q.b.test(r)?C.b8(r,l):l)!=null
if(v.b(u)){u=J.v(u,s)
if(u==null)u=p?D.kU:B.mL}else if(w.b(u)){o=A.egR(s,f)
q=J.R(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kU:B.mL
else u=n}else throw C.y(A.VM(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gam(e)
if(v.b(u))return
if(w.b(u)){A.egR(m,f)
return}throw C.y(A.VM(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
bhC:function bhC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhE:function bhE(){},
bhG:function bhG(){},
bhH:function bhH(){},
bhD:function bhD(){},
bhK:function bhK(d,e,f){this.a=d
this.b=e
this.c=f},
bhL:function bhL(d,e){this.a=d
this.b=e},
bhI:function bhI(){},
bhJ:function bhJ(){},
eD5(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.ag(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a5M(J.v(s,"version")).c
if(!A.HA(r,t))C.az(A.cT("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aO,q,q,q))
p.push(A.efd(C.bV(s,v,u)))}return new A.a5Y(C.fY(p,x.i))},
efd(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eZU(d,B.dRQ,B.dRZ),i=j.c,h=i.c,g=i.ac(0,B.bS)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.V2(f,g?B.dRd:B.dSp,e)
i=x.N
w=A.Dc(f,o,e,i)
i=g?A.dRI(f,n,e,i):A.Dc(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a4L(f,"theme",e)
u=A.dRI(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.eqe(f,e)
s=f.h(0,m)==null?p:A.a4L(f,m,e)
return new A.pR(w,i,v,u,t,s,A.eZ0(f,e),h)
case"updateComponents":A.V2(f,B.dRh,e)
return new A.CL(A.Dc(f,o,e,x.N),A.eqe(f,e),h)
case"updateDataModel":A.V2(f,B.dRe,e)
if(g&&!f.W(0,l))throw C.y(A.cT("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aO,p,p,p))
i=x.N
w=A.Dc(f,o,e,i)
i=A.dRI(f,"path",e,i)
v=f.h(0,l)
u=f.W(0,l)
if(!u&&v!=null)C.az(A.cT("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aO,p,p,p))
return new A.Mk(w,i,v,u,h)
case"deleteSurface":A.V2(f,B.dS6,e)
return new A.B1(A.Dc(f,o,e,x.N),h)
case"callRendererFunction":A.V2(f,B.dRm,e)
i=x.N
w=A.dRI(f,o,e,i)
v=A.Dc(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a4L(f,"callFunction",e)
A.Dc(q,"@call",r,i)
A.Dc(q,n,r,i)
if(q.h(0,"args")!=null)A.a4L(q,"args",r)
return new A.AI(w,v,q,h)
default:return new A.NR(A.eXj(f,e),h)}},
eD6(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.R.bw(0,w,null))},
eZU(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a5M(d.h(0,"version")),o=p.ac(0,B.bS),n=x.N,m=C.cs(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.ii(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cT("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aO,s,s,s))
else if(v==="beginRendering")throw C.y(A.cT("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aO,s,s,s))
else throw C.y(A.cT("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a5(0,q)+".",s,r,B.aO,s,"/"+D.b.aYH(D.b.aYH(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cT("Unknown A2UI message type. Expected one of: "+m.a5(0,q)+".",s,r,B.aO,s,s,s))
if(o>1)throw C.y(A.cT("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a5(0,q)+"; got "+D.c.a5(w,q)+".",s,r,B.aO,s,s,s))
u=D.c.gdm(w)
t=d.h(0,u)
if(!x.f.b(t))C.az(A.cT("Message body '"+u+"' must be an object.",s,r,B.aO,s,s,s))
return new C.aXB(J.cL(t,n,x.z),u,p)},
V2(d,e,f){var w,v,u=null
for(w=J.ag(d.gc4(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cT("Unknown field '"+f+"."+v+"'. Expected only: "+e.a5(0,", ")+".",u,"VALIDATION_FAILED",B.aO,u,u,u))}},
Dc(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cT("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aO,v,v,v))
if(!g.b(t)){w=C.eG(g)===D.VM?" ("+e+" must be a string)":""
throw C.y(A.cT("Field '"+f+"."+e+"' must be a "+C.eG(g).q(0)+", got "+J.bb(t).q(0)+w+".",v,u,B.aO,v,v,v))}return t},
dRI(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eG(g)===D.VM?" ("+e+" must be a string)":""
throw C.y(A.cT("Field '"+f+"."+e+"' must be a "+C.eG(g).q(0)+", got "+J.bb(u).q(0)+w+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return u},
a4L(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cT("Field '"+f+"."+e+"' must be an object, got "+J.bb(t).q(0)+".",v,u,B.aO,v,v,v))
w=J.de(t)
if(J.jh(w.gc4(t),new A.dRH()))throw C.y(A.cT("Field '"+f+"."+e+"' must have string keys.",v,u,B.aO,v,v,v))
return w.mL(t,x.N,x.z)},
eZ0(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a4L(d,t,e)
if(q==null)return s
w=e+".metadata"
A.V2(q,B.dRA,w)
v=q.h(0,r)==null?s:A.a4L(q,r,w)
if(v!=null)for(w=J.ag(v.gc4(v));w.t();){u=w.gC(w)
if(!A.xE(u,!1))throw C.y(A.cT("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aO,s,s,s))}return q},
eqe(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cT("Field '"+e+".components' must be a list.",p,o,B.aO,p,p,p))
w=J.R(n)
if(w.gae(n))throw C.y(A.cT("Field '"+e+".components' must hold at least one component.",p,o,B.aO,p,p,p))
v=C.a([],x.bV)
for(w=w.gU(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.An(J.j0(q),new A.dOx()))v.push(J.cL(q,s,r))
else v.push(C.az(A.cT(u+J.bb(q).q(0)+".",p,o,B.aO,p,p,p)))}return v},
eXj(d,e){var w,v,u,t,s,r=null
A.V2(d,B.dR7,e)
w=x.N
v=A.Dc(d,"functionCallId",e,w)
u=d.W(0,"value")
if(u===d.W(0,"error"))throw C.y(A.cT("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aO,r,r,r))
if(u)return new A.HV(v,d.h(0,"value"),r)
t=e+".error"
s=A.a4L(d,"error",e)
A.V2(s,B.dRo,t)
return new A.HV(v,r,new A.VN(A.Dc(s,"code",t,w),A.Dc(s,"message",t,w)))},
Dx(d,e,f,g,h,i){var w=new A.a5P(d,i,g,h,f,e,C.kn(B.mL,x.N,x.X))
w.bbu(null,d,e,f,g,h,i)
return w},
mI:function mI(){},
dRH:function dRH(){},
dOx:function dOx(){},
pR:function pR(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
CL:function CL(d,e,f){this.b=d
this.c=e
this.a=f},
Mk:function Mk(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
B1:function B1(d,e){this.b=d
this.a=e},
AI:function AI(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NR:function NR(d,e){this.b=d
this.a=e},
HV:function HV(d,e,f){this.a=d
this.b=e
this.c=f},
VN:function VN(d,e){this.a=d
this.b=e},
a5Y:function a5Y(d){this.a=d},
a5O:function a5O(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a5P:function a5P(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bJc:function bJc(){},
XK:function XK(d,e){this.b=d
this.a=e},
aH9:function aH9(d,e){this.b=d
this.a=e},
VA(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cT("Invalid metadata: expected a JSON object.",r,q,B.aO,r,r,r))
for(v=J.de(d),u=J.ag(v.gc4(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cT("Invalid metadata: expected string keys, got "+J.bb(t).q(0)+".",r,q,B.aO,r,r,r))
if(t!=="extensions")throw C.y(A.cT("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aO,r,r,r))}if(!v.W(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cT("Invalid metadata.extensions: expected a JSON object.",r,q,B.aO,r,r,r))
for(w=J.ag(J.j0(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.xE(t,!1))throw C.y(A.cT("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aO,r,r,r))}},
b6L(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.R(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.W(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bE(u)
else w=!0
if(w)return s}}t=A.dPp(d)
return x.G.b(t)?t:s},
f6w(d,e){var w
A.VA(d)
A.VA(e)
if(d==null)return null
w=A.b6L(d)
return w},
dPp(d){var w,v,u
if(x.f.b(d)){w=J.de(d)
if(J.An(w.gc4(d),new A.dPq())){v=x.z
v=C.K(v,v)
for(w=w.gc3(d),w=w.gU(w);w.t();){u=w.gC(w)
v.n(0,C.bk(u.a),A.dPp(u.b))}return C.kn(v,x.N,x.X)}v=x.z
v=C.K(v,v)
for(w=w.gc3(d),w=w.gU(w);w.t();){u=w.gC(w)
v.n(0,u.a,A.dPp(u.b))}w=x.X
return C.kn(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.dPp(v.gC(v)))
return C.fY(w,x.X)}return d},
dPq:function dPq(){},
avW:function avW(d,e){this.a=d
this.b=e},
b8n:function b8n(d){this.a=d},
aJN:function aJN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
eNQ(d,e,f,g){var w,v,u=C.K(x.N,g.i("iq<0,jn>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.J)(f),++v)A.eNR(u,d,e,f[v])
return u},
eNR(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.l1("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.HA(w,f)
if(!v)throw C.y(A.l1("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.n(0,s,g)},
b5k(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.An(J.j0(d),new A.dOZ())){w=C.K(x.N,x.z)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.b5k(u.b))}break A}if(w){w=x.X
w=C.K(w,w)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b5k(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.b5k(v.gC(v)))
break A}w=d
break A}return w},
VQ:function VQ(d,e,f){this.a=d
this.b=e
this.c=f},
tJ:function tJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.e=$
_.f=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=p
_.CW=!1
_.$ti=q},
bTv:function bTv(d,e){this.a=d
this.b=e},
bTw:function bTw(d,e){this.a=d
this.b=e},
bTx:function bTx(d,e){this.a=d
this.b=e},
bTy:function bTy(d){this.a=d},
dOZ:function dOZ(){},
aLa(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.iC
v=r
if(w){v=d.a
u=v
u=C.hH(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eS(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.D(J.v(s,"valid"),!0)
break A}u=r
break A}return u},
eQw(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.iC){w=A.aLa(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.iC(w,t,d.c,s)}if(x.f.b(d)&&J.eS(d,"valid")){w=A.aLa(d)
w.toString
v=J.R(d)
r=v.h(d,"message")
q=r==null?l:J.a_(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.bk(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fU(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.bk(n)
s=n}else s=w?l:k
return new A.iC(w,t,o,s)}m=J.D(d,!0)
if(m)w=l
else w=j?e:f
return new A.iC(m,w,l,m?l:k)},
ebw(d){var w,v,u,t,s
A:{if(C.hH(d)){w=d
break A}v=d instanceof A.iC
u=null
if(v){u=d.a
w=u
w=C.hH(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hH(J.v(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.v(s,"valid")
w.toString
C.kL(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
iC:function iC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eat(d){var w
if(new C.tz(d).gD(0)!==1)return!1
w=$.eBY()
return w.b.test(d)},
blC:function blC(){},
blD:function blD(){},
aZg:function aZg(d){this.a=d
this.b=0},
NM(d,e,f,g){return new A.lm(f,d,e,g)},
cT(d,e,f,g,h,i,j){return new A.me(i,C.fY(g,x.v),d,f,e,j,h)},
VM(d,e,f,g,h,i){return new A.VL(h,d,f,e,i,g)},
ji(d,e,f,g,h,i,j){return new A.mH(h,g,d,f,e,j,i)},
b8p(d,e,f,g,h){return new A.VP(d,f,e,h,g)},
ef8(d,e,f,g,h,i){return new A.a5K(h,d,f,e,i,g)},
l1(d,e,f,g,h,i){return new A.Ao(e,d,g,f,i,h)},
avT(d,e,f,g,h,i,j){return new A.HU(i,e,d,g,f,j,h)},
eMv(d){var w,v
for(w=0;w<10;++w){v=B.cQ6[w]
if(v.c===d)return v}return null},
pF(d,e,f,g,h,i,j){return new A.pE(e,h,d,g==null?e.c:g,f,j,i)},
Dw(d,e,f,g,h,i,j,k){return new A.VO(C.fY(g,x.N),j,C.fY(h,x.v),d,f,e,k,i)},
avV(d,e,f,g,h,i,j,k){return new A.a5N(C.fY(g,x.N),j,C.fY(h,x.v),d,f,e,k,i)},
lm:function lm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
id:function id(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
me:function me(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b8q:function b8q(d){this.a=d},
VL:function VL(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mH:function mH(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VP:function VP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5K:function a5K(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Ao:function Ao(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
HU:function HU(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
vc:function vc(d,e,f){this.c=d
this.a=e
this.b=f},
pE:function pE(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VO:function VO(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8j:function b8j(d){this.a=d},
a5N:function a5N(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8m:function b8m(d){this.a=d},
rI:function rI(d,e,f){this.a=d
this.b=e
this.$ti=f},
lU:function lU(d,e){this.a=d
this.b=!1
this.$ti=e},
a5M(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cT("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.ef9()+".",w,v,B.aO,w,w,w))
if(typeof d!="string")throw C.y(A.cT("A2UI payloads must have a string 'version' field (got "+J.bb(d).q(0)+").",w,v,B.aO,w,w,w))
return A.eCY(d)},
eCY(d){var w=null,v=A.e4F(d)
if(v!=null)return v
throw C.y(A.cT("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.ef9()+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
e4F(d){var w,v
for(w=0;w<3;++w){v=B.PQ[w]
if(v.c===d)return v}return null},
b8l(d){var w,v,u,t,s,r,q,p,o=null,n=A.f8i(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.PQ[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
ef9(){return new C.ab(B.PQ,new A.b8k(),x.hV).a5(0,", ")},
kl:function kl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b8k:function b8k(){},
eF8(d,e,f){var w,v,u,t,s=x.z
s=C.K(s,s)
for(w=new C.bw(d,C.M(d).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,new A.aGr(t,f,e).c6O())}return new A.bfK(C.kn(s,x.N,x.pk))},
eM7(d,e,f){return new A.aGr(d,f,e)},
qI(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t=J.R(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cT(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.R(r,"REF:"))if(D.b.cT(D.c.gN(D.b.aw(r,4).split("|")),e))return!0}return!1},
eWb(d){var w,v,u=D.b.ca(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.aw(d,u)
if(!D.b.cT(w,"common_types.json"))return null
if(v!=="#"&&!D.b.R(v,"#/"))return null
return v},
eY9(d){var w,v=J.v(d,"properties")
if(x.f.b(v)){w=J.R(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
eYa(d){var w,v=J.v(d,"properties")
if(x.f.b(v)){w=J.R(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dPf(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.R(e,"#/"))return m
for(w=D.b.aw(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a5(q,"~1","/")
o=C.a5(p,"~0","~")
if(t.b(s)){p=J.de(s)
if(!p.W(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.b8(o,m)
if(n==null||n<0||n>=J.aq(s)||D.m.q(n)!==o)return m
s=J.v(s,n)}else return m}return s},
v8:function v8(){},
wU:function wU(){},
wv:function wv(d){this.a=d},
EK:function EK(d,e){this.a=d
this.b=e},
bfK:function bfK(d){this.a=d},
aGr:function aGr(d,e,f){this.a=d
this.b=e
this.c=f},
bH9:function bH9(d,e,f){this.a=d
this.b=e
this.c=f},
hT(d,e){return new A.adE(d,e)},
eaa(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mF
if(u<55296||v>57343)return C.a([new A.h0(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.h0(v,55295))
if(u>57343)w.push(new A.h0(57344,u))
return w},
a4K(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)D.c.v(p,A.eaa(d[v]))
if(p.length===0)return B.mF
D.c.bg(p,new A.dRG())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gam(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.h0(r.a,w)}else u.push(s)}return u},
dOv(d){var w,v,u,t,s,r,q=C.I(d,x.T)
q.push(B.aST)
w=A.a4K(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.J)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.eaa(new A.h0(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.eaa(new A.h0(u,1114111)))
return v},
dSS(d,e){var w
if(J.bE(d))return e
if(J.bE(e))return d
w=C.I(d,x.T)
D.c.v(w,e)
return A.a4K(w)},
erR(d,e){var w,v,u,t=J.R(d),s=J.R(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
er9(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
eY7(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eRX(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v)u.push(C.ff(d[v]))
return new A.cBw(u)},
b76(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.y8||d instanceof A.qQ||d instanceof A.wy){w=!0
break A}if(d instanceof A.qU){w=!1
break A}v=d instanceof A.uJ
u=m
if(v){u=d.b
w=u
w=w instanceof A.jt}else w=!1
if(w){w=A.b76(v?u:d.b)
break A}t=d instanceof A.y0
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cG(t?s:d.a,A.evB())
break A}r=d instanceof A.vV
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(r?q:d.a,A.evB())
break A}p=m
w=!1
if(d instanceof A.v9){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.jt
p=o}if(w){n=v?u:d.a
w=p===0||A.b76(n)
break A}w=m}return w},
b6Y(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.y8||d instanceof A.qQ||d instanceof A.wy){w=B.mF
break A}v=d instanceof A.qU
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uJ
r=i
if(s){r=d.b
w=r
w=w instanceof A.jt}else w=!1
if(w){w=A.b6Y(s?r:d.b)
break A}q=d instanceof A.vV
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.bZ(o,B.mF,new A.dYn())
break A}w=!1
if(d instanceof A.v9){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.jt
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mF:A.b6Y(l)
break A}k=d instanceof A.y0
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eWm(k?j:d.a)
break A}w=i}return w},
eWm(d){var w,v,u,t
for(w=d.length,v=B.mF,u=0;u<w;++u){t=d[u]
v=A.dSS(v,A.b6Y(t))
if(!A.b76(t))break}return v},
auV(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.y8||d instanceof A.qQ||d instanceof A.wy){w=B.mF
break A}v=d instanceof A.qU
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uJ
r=h
if(s){r=d.b
w=r
w=w instanceof A.jt}else w=!1
if(w){w=A.auV(s?r:d.b)
break A}q=d instanceof A.y0
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.bZ(o,B.mF,new A.dWQ())
break A}n=d instanceof A.vV
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.bZ(l,B.mF,new A.dWR())
break A}w=!1
if(d instanceof A.v9){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.jt
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mF:A.auV(i)
break A}w=h}return w},
dQd(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.y8||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uJ
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wy
if(v){t=d.b
w=t
w=w instanceof A.jt
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dQd(u)
break A}s=d instanceof A.y0
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.evA())
break A}q=d instanceof A.vV
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.evA())
break A}w=!1
if(d instanceof A.v9){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.jt
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dQd(u)
break A}w=m}return w},
dQa(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.y8||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uJ
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.wy
if(v){t=d.b
w=t
w=w instanceof A.jt
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dQa(u)
break A}s=d instanceof A.y0
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.evy())
break A}q=d instanceof A.vV
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.evy())
break A}if(d instanceof A.v9){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.jt}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dQd(u)||A.dQa(u)
break A}w=o}return w},
dST(d){var w
for(w=d;w instanceof A.uJ;)w=w.b
return w},
eVz(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.b6Y(A.dST(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.erR(r[u],r[s]))return!0
return!1},
dQb(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.y8||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uJ
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wy
if(v){t=d.b
w=t
w=w instanceof A.jt
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dQb(u)
break A}s=d instanceof A.y0
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(s?r:d.a,A.evz())
break A}q=d instanceof A.vV
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(q?p:d.a,A.evz())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.v9){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.jt}if(n){w.a=v?t:d.a
w=new A.dQc(w).$0()
break A}w=o}return w},
eWn(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dST(d[v])
if(!(u instanceof A.v9)||u.c!=null)continue
t=A.auV(u.a)
for(s=v+1;s<w;++s){r=A.dST(d[s])
if(r instanceof A.v9&&r.c==null)if(A.erR(t,A.auV(r.a)))return!0
if(!A.b76(d[s]))break}}return!1},
eaj(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.y8||d instanceof A.qU||d instanceof A.qQ){w=!1
break A}v=d instanceof A.uJ
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.wy
if(v){t=d.b
s=t
s=s instanceof A.jt
if(s)u=t}else s=!1
if(!s)if(d instanceof A.v9){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.jt
if(w)u=v?t:d.a}else w=!1}if(w){w=A.eaj(u)
break A}r=d instanceof A.vV
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aN(r?q:d.a,A.evx())
break A}p=d instanceof A.y0
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eWn(n)||D.c.aN(n,A.evx())
break A}w=m}return w},
f2c(d,e){if(new C.tz(d).gD(0)>256)return B.at4
if(A.dQa(e))return B.dMq
if(A.dQb(e))return B.dMn
if(A.eaj(e))return B.dMp
return null},
f0v(d){var w,v,u,t,s,r,q
if(new C.tz(d).gD(0)>256)return new A.a_9(!1,B.at4,"Pattern length ("+new C.tz(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.I(new C.tz(d),x.mO.i("L.E"))
t=A.eRX(u)
s=t.a3N()
if(t.b<t.a.length)C.az(A.hT("Unexpected token '"+C.n(t.cu())+"'",t.b))
w=s}catch(r){u=C.a2(r)
if(u instanceof A.adE){v=u
return new A.a_9(!1,B.dMo,v.a)}else throw r}q=A.f2c(d,w)
if(q!=null)return new A.a_9(!1,q,null)
return new A.a_9(!0,null,null)},
f2m(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.eAa(),m=n.H(0,d)
if(m!=null){n.n(0,d,m)
return m}u=A.f0v(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.ji("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.V(d,!0,!1,!1,!0)}catch(q){n=C.a2(q)
if(x.lW.b(n)){v=n
throw C.y(A.ji("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.VJ(v),p,o,J.VJ(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bz(n,C.M(n).i("bz<1>")).gN(0))
n.n(0,d,w)
return w},
h0:function h0(d,e){this.a=d
this.b=e},
VZ:function VZ(d,e){this.a=d
this.b=e},
jt:function jt(){},
y8:function y8(){},
qU:function qU(d){this.a=d},
uJ:function uJ(d){this.b=d},
wy:function wy(d){this.b=d},
qQ:function qQ(){},
y0:function y0(d){this.a=d},
vV:function vV(d){this.a=d},
v9:function v9(d,e,f){this.a=d
this.b=e
this.c=f},
R6:function R6(d,e,f){this.c=d
this.a=e
this.b=f},
a_9:function a_9(d,e,f){this.a=d
this.c=e
this.d=f},
adE:function adE(d,e){this.a=d
this.b=e},
dRG:function dRG(){},
cBw:function cBw(d){this.a=d
this.b=0},
dYn:function dYn(){},
dWQ:function dWQ(){},
dWR:function dWR(){},
dQc:function dQc(d){this.a=d},
eaE(d){var w=D.b.cD(D.b.p(d),C.V("^[vV]",!0,!1,!1,!1),""),v=D.b.ca(w,C.V("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a5(t,"_",".")+D.b.aw(w,u)},
a4M(d){var w,v,u,t,s,r=null,q=$.eBr().bs(A.eaE(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eP(v,r,r)
u=w[2]
u.toString
u=C.eP(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eP(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.t
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cN4(v,u,t,s,w==null?D.t:w)},
eq_(d){var w,v,u,t,s=A.a4M(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a5(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a5(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
HA(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a4M(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.eq_(d)
u=A.eq_(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.d0F.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a4M(d)
t.toString
s=A.a4M(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.eaE(d)
return r.length!==0&&r===A.eaE(e)},
ebA(d,e){var w,v,u=A.a4M(d),t=A.a4M(e)
if(u==null)return t==null?0:-1
if(t==null)return 1
w=u.a
v=t.a
if(w!==v)return w-v
w=u.b
v=t.b
if(w!==v)return w-v
w=u.c
v=t.c
if(w!==v)return w-v
return A.eWc(u.d,t.d)},
f8i(d){var w=A.a4M(d)
if(w==null)return null
return new C.aJ(w.a,w.b,w.c)},
eWc(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eWd(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eWd(d,e){var w,v=$.eBe().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ac(d,e)}if(u)return-1
if(t)return 1
return D.b.ac(d,e)},
cN4:function cN4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aL4:function aL4(){},
aL5:function aL5(){},
eQx(d){var w,v,u,t,s=C.K(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gatd(),u=u.gU(u);u.t();){t=u.gC(u)
if(s.W(0,t))throw C.y(C.hK(v,"adapters","More than one adapter serves "+t.c+"."))
s.n(0,t,v)}}return s},
SZ:function SZ(){},
c10:function c10(d){this.a=d},
c11:function c11(){},
yn:function yn(){},
Xh:function Xh(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a1n:function a1n(d,e,f){this.b=d
this.c=e
this.a=f},
a1o:function a1o(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Xr:function Xr(d,e){this.b=d
this.a=e},
WA:function WA(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a5W:function a5W(d,e){this.b=d
this.a=e},
ejj(d,e,f,g,h,i,j,k){var w=x.N,v=C.I(e,k.i("iq<0,jn>")),u=A.eQx(B.cr6),t=x.it,s=C.a([],k.i("o<rI<tJ<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.aDR(new A.aJN(C.K(w,k.i("tJ<0>")),C.K(w,t),C.K(w,t),new A.lU(s,k.i("lU<tJ<0>>")),new A.lU(r,x.cj),new A.lU(q,x.aK),new A.lU(p,x.bo),k.i("aJN<0>")),v,f,new A.c10(u),j,C.K(x.gA,k.i("Zo<0,jn>")),C.K(w,x.au),C.K(w,x.co),h,!1,k.i("aDR<0>"))},
eJB(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("o<iq<0,jn>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bI(s.geD(s),A.f7N(),v).bA(0)
s=t.x
q=t.z
p.push(A.eEj(J.kA(s.geD(s)),t.r,t.bqM(s.geD(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.ejj(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
ejk(d,e,f){var w,v,u,t,s=A.bxk(e,"surfaceId"),r=A.bxk(e,"functionCallId")
if(!(d instanceof A.me))return d.kh(r,s)
w=null
v=null
if(d.r.length===0){u=A.eJF(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.qh(w,r,t==null?v:t,s)},
eJF(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.R(m,"/")&&!D.b.k(D.b.aw(m,1),"/")){w=D.b.aw(m,1)
w=C.a5(w,"~1","/")
v=C.a5(w,"~0","~")
if(J.eS(e,v))return new C.X(new A.lm("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eS(e,"version")?o:n
return new C.X(new A.lm("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.eyl().bs(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.X(new A.lm("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a5(t,".","/"))}s=$.eyk().bs(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.bX(q,1,null,x.N).a5(0,"/"):"/"+r
return new C.X(new A.lm("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bxk(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.ag(J.hJ(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.v(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
ejm(d){var w,v=null
A:{if(d instanceof A.a5Y){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.az(A.cT("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.bb(d).q(0)+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return w},
ejn(d,e,f){var w,v,u,t=A.eJD(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].acX(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.lm(r,"invalid_value",d.a,f)],x.w)}return d.atu(u,s+t,f)},
eJD(d){var w,v,u,t,s,r=C.ar(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.R(t,"/"))r.E(0,t)}if(r.a===1)return r.gdm(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.R(s,"/"))return s
return""},
eJE(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.de(d)
w=w.W(d,u)&&w.W(d,v)}else w=!1
if(w)throw C.y(A.cT("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aO,null,"/@metadata",null))
w=J.de(d)
if(w.W(d,u))return new C.X(u,w.h(d,u))
if(t&&w.W(d,v))return new C.X(v,w.h(d,v))
return D.asN},
eJG(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.de(d)
if(k.W(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.W(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dZ(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.K(u,x.X)
for(k=k.gc3(d),k=k.gU(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.n(0,r,s.b)}u.n(0,"component",i)
if(f!=null)u.n(0,"@catalogId",f)
if(g!=null)u.n(0,"@metadata",g)
if(w!=null)u.n(0,q,w)
if(v!=null)u.n(0,o,v)
return u},
eJC(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.R(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cT(v+e+" has a non-string '@path'.",u,t,B.aO,u,f+"/@path",u))
for(s=J.ag(s.gc4(d));s.t();){w=s.gC(s)
if(J.D(w,"@path"))continue
s=C.n(w)
throw C.y(A.cT(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aO,u,f+"/"+C.n(typeof w=="string"?A.ejl(w):w),u))}},
ejl(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
eJH(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cT(g+y.u,u,t,B.aO,u,h,u))
if(J.eS(f,"catalogId"))throw C.y(A.cT(g+y.N,u,t,B.aO,u,h+"/catalogId",u))
for(w=J.ag(e.gc4(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.ejl(v)
throw C.y(A.cT(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aO,u,h+"/args/"+w,u))}}},
eRz(d){return new A.a2K(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
aDR:function aDR(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=$
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null
_.x=i
_.y=j
_.z=k
_.Q=$
_.as=l
_.ax=!1
_.ch=m
_.cx=!1
_.$ti=n},
bxy:function bxy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bxv:function bxv(d){this.a=d},
bxx:function bxx(d,e,f){this.a=d
this.b=e
this.c=f},
bxw:function bxw(d,e,f){this.a=d
this.b=e
this.c=f},
bxl:function bxl(d){this.a=d},
bxj:function bxj(){},
bxr:function bxr(){},
bxu:function bxu(){},
bxc:function bxc(d,e){this.a=d
this.b=e},
bxe:function bxe(d,e){this.a=d
this.b=e},
bxf:function bxf(d,e,f){this.a=d
this.b=e
this.c=f},
bxd:function bxd(d){this.a=d},
bxn:function bxn(d){this.a=d},
bxo:function bxo(d){this.a=d},
bxm:function bxm(d){this.a=d},
bxi:function bxi(d){this.a=d},
bxh:function bxh(d){this.a=d},
bxs:function bxs(d){this.a=d},
bx9:function bx9(d,e){this.a=d
this.b=e},
bxa:function bxa(d,e){this.a=d
this.b=e},
bxb:function bxb(d){this.a=d},
bx8:function bx8(d,e,f){this.a=d
this.b=e
this.c=f},
bx7:function bx7(d,e,f){this.a=d
this.b=e
this.c=f},
bxp:function bxp(){},
bxq:function bxq(d,e){this.a=d
this.b=e},
bxt:function bxt(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
bxg:function bxg(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.at=q},
a2K:function a2K(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eF0(d){return new A.bfE(d)},
egw(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pE){w=t.e
v=w==null?d.a:u
v=A.Dx(s,e.r,w,e.a,u,v)
s=v}else s=A.Dx(s,e.r,u,e.a,u,d.a)
return s},
bfD:function bfD(d,e,f){this.a=d
this.b=e
this.c=f},
bfE:function bfE(d){this.a=d},
ejy(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.rt(h,null,x.G),t=k==null?A.rt(null,null,x.b):k
return new A.jo(d,e,f,g,i,j,u,t,new A.caa(w),v,l.i("jo<0>"))},
e2r(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hH(d)&&C.hH(e))return!1
if(d instanceof A.m0&&e instanceof A.m0)return d.u(0,e)
if(d instanceof A.ob&&e instanceof A.ob)return d.u(0,e)
return!1},
dSj(d){var w,v,u
if(d instanceof A.jo)return d.aJ()
if(d instanceof A.ob)return d.aJ()
if(d instanceof A.m0)return A.dSj(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bI(d,A.f2o(),x.X)
w=C.I(w,w.$ti.i("au.E"))
return w}if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.bk(u.a),A.dSj(u.b))}return w}return d},
f_n(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.R(d)
v=e.a
u=J.R(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gc3(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!u.W(v,s)||!A.e2r(t.b,u.h(v,s)))return!1}return!0},
Z8:function Z8(d,e,f){this.c=d
this.a=e
this.b=f},
jo:function jo(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=null
_.z=m
_.Q=!1
_.$ti=n},
caa:function caa(d){this.a=d},
egL(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.lr(d,e,g,i,w,C.ar(v),w,new A.ahP(256,w,C.K(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a8n(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
if(a0==null)w=q==null?r:q.CW
else w=a0
v=i==="\x00inherit"
if(v)u=q==null?r:q.as
else u=i
if(v)if(j==null)v=q==null?r:q.at
else v=j
else v=j
if(p==null)t=q==null?r:q.e
else t=p
if(a2==null)s=q==null?r:q.f
else s=a2
return new A.lr(d,e,l,o,t,s==null?C.ar(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
t9(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.K(x.N,x.z)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cT("Dynamic map keys must be Strings, got "+J.bb(t).q(0)+".",s,"VALIDATION_FAILED",B.aO,s,s,s))
w.n(0,t,u.b)}return w},
egM(d,e){var w=d.d,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.e)return e?B.oq:null
if(d.f)return e?B.fo:null
w=d.c
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return w},
egO(d,e,f){var w=d.b,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.c)return f?B.oq:null
if(d.d)return e?B.fo:null
w=d.a
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
if(x.a.b(w))return w.gB(w)
return w},
e5A(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.e5A(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.e5A(t.b,v.h(e,s)))return!1}return!0}return J.D(d,e)},
e5B(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.de(d)
v=x.N
u=J.bI(w.gc4(d),new A.bh2(),v).bA(0)
D.c.el(u)
v=C.K(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
v.n(0,r,A.e5B(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e5B(v.gC(v)))
return w}return d},
e5z(d,e,f){return D.R.bo(C.a6(["name",d,"catalogId",e,"args",A.e5B(f)],x.N,x.X),null)},
egN(d,e){var w=null
if(A.e5C(e))return
throw C.y(A.ji("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
e5C(d){var w
try{D.R.bo(d,null)
return!0}catch(w){if(C.a2(w) instanceof C.Yr)return!1
else throw w}},
az_(d){var w,v
A:{if(x.j.b(d)){w=C.fY(J.bI(d,A.f31(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.kn(J.mG(d,new A.bh6(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.kn(J.mG(d,new A.bh7(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eWo(d){return A.zX(d,B.fo)},
zX(d,e){if(d===e)return!0
if(x.j.b(d))return J.jh(d,new A.dOF(e))
if(x.f.b(d))return J.jh(J.hJ(d),new A.dOG(e))
return!1},
dT2(d){var w,v,u
if(d===B.fo||d===B.oq)return null
if(!A.zX(d,B.fo)&&!A.zX(d,B.oq))return d
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.dT2(v.gC(v)))
return w}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dT2(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.K(w,w)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dT2(u.b))}return w}return d},
eRq(d,e){return new A.a2w(d,e)},
ede(d){var w=d
for(;;){if(!(w instanceof A.RA))break
w=w.a}return w},
dZN(d){var w=A.ede(d)
return w instanceof A.mH&&w.r===B.Rw},
f2W(d,e,f,g,h,i,j){var w,v=null,u=A.b8l(d.x),t=j==null?v:j.ch,s=d.gc0t(),r=$.eeC()
C.ho(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.ahP(d.at,w,C.K(x.N,x.dI))
r.n(0,d,w)
r=w}else r=w
return A.a8n(d.z,new A.dXv(d),e,r,s,"\x00inherit",v,g,new A.dXw(d),t===!0,!1,h,i,j,v,u,v)},
esT(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.R(e,"@"))if(f.ch){w=A.ji("Function '"+e+y.Y,v,u,B.Rw,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.Rw:v
throw C.y(A.ji("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
WM(d){return new A.bez(d)},
e5d(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.avT("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.esT(m,e,g)
s=A.ebx(m.c,f)
w=x.G.b(s)&&s!==f?C.bV(s,x.N,x.z):f
r=A.eg7(d,m,w)
q=J.R(r)
if(q.gbF(r))throw C.y(A.ji("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.e2(r,new A.beA(),x.N).a5(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ac(0,B.bS)>=0&&!D.b.R(e,"@")?g.TU(d.a,A.WM(d)):g
if(!p)return m.a8P(w,v)
try{q=m.a8P(w,v)
return q}catch(o){u=C.a2(o)
t=C.ak(o)
q=A.eRq(u,t)
throw C.y(q)}},
eEo(d,e){var w,v,u=$.eBm()
C.ho(d)
w=u.a.get(d)
if(w==null){w=new C.r7(x.gq)
u.n(0,d,w)}u=J.R(w)
v=u.h(w,e)
if(v==null){v=A.eEn(d,e)
u.n(w,e,v)
u=v}else u=v
return u},
eEl(d,e){var w,v,u=$.ezU()
C.ho(d)
w=u.a.get(d)
if(w==null){w=new C.r7(x.gq)
u.n(0,d,w)}u=J.R(w)
v=u.h(w,e)
if(v==null){v=A.e28(e.c,d.gacS(),d.gKE(),null)
u.n(w,e,v)
u=v}else u=v
return u},
eEn(d,e){var w,v=A.eEl(d,e),u=$.eeB()
C.ho(e)
w=u.a.get(e)
if(w!=null&&w.gbF(w))v=A.eEp(v,w)
u=d.f.ac(0,B.bS)
if(u<0)return v
return x.G.a(A.e5c(v))},
eEp(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.v(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.ca(d,w,v)
t=C.K(w,v)
for(s=J.ds(n),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.n(0,q,p?C.a6(["anyOf",[r,B.Rt]],w,v):r)}u.n(0,o,t)
return u},
eg7(d,e,f){var w,v,u=C.K(x.N,x.X)
for(w=J.ds(f),w=w.gU(w);w.t();){v=w.gC(w)
u.n(0,v.a,A.e5b(v.b))}return A.eEm(d,e,u)},
eEm(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.ar(m)
for(w=C.M(f).i("bw<1,2>"),v=new C.bw(f,w).gU(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.eEo(d,e)
if(l.a===0)return A.aHB(t,f,!1)
s=J.v(t,n)
v=x.X
r=C.ca(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.ag(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.n(0,n,q)}m=C.K(m,v)
for(l=new C.bw(f,w).gU(0);l.t();){u=l.d
w=u.b
if(w!=null)m.n(0,u.a,w)}return A.aHB(r,m,!1)},
e5b(d){var w,v,u
A:{if(d instanceof A.iC){w=d.aJ()
break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e5b(v.gC(v)))
break A}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.e5b(u.b))}break A}w=d
break A}return w},
e5c(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.R(d)
u=v.h(d,"type")
if(u==null)v=v.W(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a6(["anyOf",C.a([d,B.d1z],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.eEk(q)}else q=!1
s=s.b
w.n(0,r,q?s:A.e5c(s))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.e5c(v.gC(v)))
break A}w=d
break A}return w},
eEk(d){return J.jh(d,new A.bey())},
lr:function lr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.ax=!1
_.ay=r
_.ch=s
_.CW=t},
bhy:function bhy(){},
bhz:function bhz(){},
bh3:function bh3(d,e){this.a=d
this.b=e},
bh4:function bh4(){},
bh5:function bh5(d,e){this.a=d
this.b=e},
bhq:function bhq(d,e,f){this.a=d
this.b=e
this.c=f},
bhr:function bhr(d){this.a=d},
bhs:function bhs(d){this.a=d},
bht:function bht(d){this.a=d},
bhp:function bhp(d){this.a=d},
bho:function bho(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bhm:function bhm(d){this.a=d},
bhn:function bhn(d){this.a=d},
bhw:function bhw(d){this.a=d},
bhv:function bhv(d,e){this.a=d
this.b=e},
bhx:function bhx(d,e,f){this.a=d
this.b=e
this.c=f},
bhu:function bhu(d){this.a=d},
bh1:function bh1(d,e,f){this.a=d
this.b=e
this.c=f},
bh_:function bh_(d,e,f){this.a=d
this.b=e
this.c=f},
bgZ:function bgZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bh0:function bh0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgY:function bgY(d,e){this.a=d
this.b=e},
bh2:function bh2(){},
bh6:function bh6(){},
bh7:function bh7(){},
bhB:function bhB(d){this.a=d},
bh8:function bh8(){},
bha:function bha(d,e){this.a=d
this.b=e},
bhl:function bhl(d,e,f){this.a=d
this.b=e
this.c=f},
bhh:function bhh(d,e){this.a=d
this.b=e},
bhi:function bhi(d,e){this.a=d
this.b=e},
bhj:function bhj(d){this.a=d},
bhk:function bhk(d){this.a=d},
bhb:function bhb(d,e){this.a=d
this.b=e},
bhd:function bhd(d,e,f){this.a=d
this.b=e
this.c=f},
bhe:function bhe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhf:function bhf(){},
bhg:function bhg(d,e){this.a=d
this.b=e},
bhc:function bhc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bhA:function bhA(d){this.a=d},
bh9:function bh9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aU0:function aU0(d){this.a=d},
dOF:function dOF(d){this.a=d},
dOG:function dOG(d){this.a=d},
a2w:function a2w(d,e){this.a=d
this.b=e},
c2n:function c2n(d){this.a=d
this.b=!1},
ctU:function ctU(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a1J:function a1J(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
ahP:function ahP(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dXv:function dXv(d){this.a=d},
dXw:function dXw(d){this.a=d},
aZh:function aZh(){},
bez:function bez(d){this.a=d},
beA:function beA(){},
bey:function bey(){},
eW7(d){var w,v,u
if(C.hH(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.k.q(d)
return D.b.cT(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.k.q(d)
if(x.f.b(d)||x.j.b(d))try{v=D.R.bo(d,null)
return v}catch(u){return d}return d},
eI0(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.BB||o==null)return d
w=x.N
v=x.o
u=new A.kM(B.BB,C.a6(["label",new A.kM(B.m_,r,r,!1,!0),"description",new A.kM(B.m_,r,r,!1,!0),"hidden",new A.kM(B.m_,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tO){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tO
t=s}}w=C.ca(o,w,v)
w.n(0,"@accessibility",u)
if(!o.W(0,p))w.n(0,p,u)
if(t)w.n(0,"@checks",new A.kM(B.tO,r,r,!1,!1))
if(t&&!o.W(0,q))w.n(0,q,new A.kM(B.tO,r,r,!1,!1))
return new A.kM(B.BB,w,r,!1,!1)},
dSo(d){if(x.j.b(d))return C.fY(J.bI(d,A.f4w(),x.z),x.X)
if(x.G.b(d))return new C.mv(J.mG(d,new A.dSp(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.mv(J.mG(d,new A.dSq(),x.z,x.X),x.cq)
return d},
eYl(d){var w=J.v(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
eYu(d){var w=J.v(d,"type"),v=J.fU(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
eYm(d){var w=J.v(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.jh(w,new A.dQq())
return!1},
eYg(d){var w,v=J.v(d,"properties"),u=!1
if(x.f.b(v)){w=J.R(v)
if(w.gD(v)===1)u=w.W(v,"event")||w.W(v,"functionCall")}return u},
DQ:function DQ(d,e){this.a=d
this.b=e},
kM:function kM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ob:function ob(d,e,f){this.a=d
this.b=e
this.c=f},
aBv:function aBv(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
boW:function boW(d){this.a=d},
bpp:function bpp(d,e,f){this.a=d
this.b=e
this.c=f},
bpd:function bpd(d,e,f){this.a=d
this.b=e
this.c=f},
boZ:function boZ(d,e,f){this.a=d
this.b=e
this.c=f},
bp_:function bp_(d,e){this.a=d
this.b=e},
bp7:function bp7(d){this.a=d},
bp0:function bp0(){},
bp8:function bp8(d,e){this.a=d
this.b=e},
bp1:function bp1(d,e,f){this.a=d
this.b=e
this.c=f},
bp2:function bp2(d){this.a=d},
boX:function boX(d){this.a=d},
boY:function boY(){},
bpa:function bpa(d,e,f){this.a=d
this.b=e
this.c=f},
bpc:function bpc(d,e,f){this.a=d
this.b=e
this.c=f},
bpb:function bpb(d,e){this.a=d
this.b=e},
bp3:function bp3(){},
bp9:function bp9(d,e){this.a=d
this.b=e},
bp4:function bp4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bp5:function bp5(d){this.a=d},
bp6:function bp6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpf:function bpf(d){this.a=d},
bpg:function bpg(d,e){this.a=d
this.b=e},
bph:function bph(d,e){this.a=d
this.b=e},
bpi:function bpi(d,e){this.a=d
this.b=e},
bpj:function bpj(d,e){this.a=d
this.b=e},
bpk:function bpk(d,e){this.a=d
this.b=e},
bpe:function bpe(){},
bpl:function bpl(d,e){this.a=d
this.b=e},
bpm:function bpm(d,e){this.a=d
this.b=e},
bpn:function bpn(d,e){this.a=d
this.b=e},
bpo:function bpo(){},
boV:function boV(d,e,f){this.a=d
this.b=e
this.c=f},
boU:function boU(d,e,f){this.a=d
this.b=e
this.c=f},
dSp:function dSp(){},
dSq:function dSq(){},
dQq:function dQq(){},
eKd(d,e){var w=null,v=A.rt(w,w,e.i("np<0>?")),u=e.i("jo<0>"),t=x.N,s=e.i("ct<jo<0>>")
v=new A.ac8(d,1e4,v,C.K(u,e.i("am8<0>")),C.K(x.U,u),C.K(t,s),C.ar(u),C.K(t,s),C.ar(u),C.K(x.ot,x.C),C.ar(t),C.ar(t),e.i("ac8<0>"))
v.bbW(d,w,w,e)
return v},
ea8(d){return C.h6(d,C.V("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dP2(),null)},
er3(d,e,f){var w,v=C.V("/+$",!0,!1,!1,!1),u=C.a5(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.ea8(d):A.ea8(d)+"-["+A.ea8(u)+"]"
return f>1?w+"#"+f:w},
eaW(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.e2r(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.aq(u)===J.aq(e)
t=C.abg(J.aq(e),new A.dSt(v,u,e),!0,x.X)
return v.a?d:new I.m4(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.aq(u)===J.aq(e)
t=C.K(x.N,x.X)
for(r=J.ds(e),r=r.gU(r);r.t();){q=r.gC(r)
p=C.bk(q.a)
o=w?null:J.v(u,p)
n=A.eaW(o,q.b)
t.n(0,p,n)
if(!v||!J.eS(u,p)||!A.e2r(n,o))s=!1}return s?d:new C.mv(t,x.bj)}return e},
am8:function am8(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.y=_.x=null
_.z=l
_.Q=m
_.$ti=n},
ac8:function ac8(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=_.y=$
_.Q=null
_.ay=_.ax=_.at=_.as=!1
_.CW=_.ch=0
_.cx=m
_.cy=n
_.db=o
_.$ti=p},
bzQ:function bzQ(d){this.a=d},
bzz:function bzz(d,e){this.a=d
this.b=e},
bzR:function bzR(d){this.a=d},
bzy:function bzy(d,e){this.a=d
this.b=e},
bzS:function bzS(d){this.a=d},
bzO:function bzO(){},
bzP:function bzP(d){this.a=d},
bzT:function bzT(d){this.a=d},
bzM:function bzM(d){this.a=d},
bzC:function bzC(d){this.a=d},
bzD:function bzD(d){this.a=d},
bzE:function bzE(d){this.a=d},
bzF:function bzF(d){this.a=d},
bzG:function bzG(d,e){this.a=d
this.b=e},
bzB:function bzB(d,e){this.a=d
this.b=e},
bzN:function bzN(d){this.a=d},
bzv:function bzv(d){this.a=d},
bzw:function bzw(d){this.a=d},
bzx:function bzx(d){this.a=d},
bzA:function bzA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bzJ:function bzJ(d,e,f){this.a=d
this.b=e
this.c=f},
bzL:function bzL(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bzK:function bzK(d,e){this.a=d
this.b=e},
bzI:function bzI(d){this.a=d},
bzH:function bzH(d,e){this.a=d
this.b=e},
dP2:function dP2(){},
dSt:function dSt(d,e,f){this.a=d
this.b=e
this.c=f},
eb6(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.eb6(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.R(d)
v=J.R(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gU(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.eb6(t.b,v.h(e,s)))return!1}return!0}return J.D(d,e)},
eb7(d){var w
if(x.j.b(d))return C.e4(J.bI(d,A.f8o(),x.X))
if(x.f.b(d)){w=J.ds(d)
return C.ejI(w.e2(w,new A.dSW(),x.X))}return J.aQ(d)},
m0:function m0(d){this.a=d},
a1H:function a1H(d,e){this.c=d
this.a=e},
dSW:function dSW(){},
blq:function blq(d){this.a=d},
bJW:function bJW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bK_:function bK_(d){this.a=d},
bK4:function bK4(d,e){this.a=d
this.b=e},
bK1:function bK1(d){this.a=d},
bK0:function bK0(d){this.a=d},
bK2:function bK2(){},
bK3:function bK3(d){this.a=d},
bJX:function bJX(d){this.a=d},
bJY:function bJY(d,e){this.a=d
this.b=e},
bJZ:function bJZ(d){this.a=d},
f3I(d){var w
for(w=d.x,w=w.gc3(w),w=w.gU(w);w.t();)w.gC(w)
return C.K(x.N,x.dx)},
f86(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.h6(d,C.V("\\[(\\d+)\\]",!0,!1,!1,!1),new A.e1Y(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a5(t,"~","~0")
r.push("/"+C.a5(s,"/","~1"))}}return D.c.hz(r)},
f28(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.K(w,w)
for(u=C.e6p(d,g,C.a3(d).c),u=new C.XX(J.ag(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.R(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.n(0,o,C.bk(p?n:q))}w=C.K(w,w)
for(m=0;m<d.length;++m){l=J.v(d[m],"id")
if(typeof l=="string")w.n(0,l,"/components/"+m)}k=new A.dWT(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.J)(g),++i)k.$2(g[i],null)},
f2q(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bE(f))return!0
w=C.ar(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.J)(d),++u){s=J.v(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.J)(d),++u)if(A.eqd(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.ce(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.ag(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.eqD(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
eb3(d){return"["+J.bI(d,new A.dSQ(),x.N).a5(0,", ")+"]"},
eqd(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.R(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.v(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.lk(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.eb3(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.lm(i,m,v,a1))
return new A.me(i,C.fY(l,x.v),v,m,n,a1,n)}for(l=J.ag(A.eZX(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.f86(s.b)
o=A.eqD(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.me)return o}return n},
eqD(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.R(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.lk(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.eb3(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.lm(j,s,w,k))
return new A.me(j,C.fY(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.lk(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.eb3(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.lm(u,r,w,k))
return new A.me(u,C.fY(q,x.v),w,r,t,k,t)}return t},
f2a(d){var w,v,u,t=null,s=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=J.v(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.Dw("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aO,t,t,t))}},
etF(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.M(d),v=C.ce(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.ag(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.Dw("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aO,k,k,k))}}v=x.N
q=C.ar(v)
p=new A.dXJ(50,C.ar(v),q,e,d)
o=C.I(d,w.c)
D.c.el(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cs(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.J)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
etf(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.Dw("Missing root component: No component has id='"+w+"'",k,j,D.t,B.aO,k,k,k))
if(!f.b){t=C.I(d,C.M(d).c)
D.c.el(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.J)(t),++r){q=t[r]
for(p=J.ag(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.Dw("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aO,k,k,k))}}}m=A.etF(d,e,v,k,w)
if(!f.a&&u){u=d.cL(m)
l=C.I(u,C.M(u).c)
D.c.el(l)
if(l.length!==0)throw C.y(A.Dw("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aO,k,k,k))}A.eW_(d,e,v,1e4,w)},
eW_(d,e,f,g,h){var w,v,u,t=new A.dOl(C.K(x.N,x.S),e,d,g)
if(f)for(w=C.ce(d,d.r,C.M(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
etg(d){var w=A.eXZ(d)
new A.dWW(w).$4$inDataValue(d,null,0,!1)},
eXZ(d){var w
A:{w=J.v(d,"version")
break A}if(typeof w!="string")return!1
w=A.b8l(w)
w=w==null?null:w.ac(0,B.bS)>=0
return w===!0},
eZX(d,e){var w=J.v(d,"component")
if(typeof w!="string")return B.ad5
return A.auW(d,e.h(0,w))},
e1Y:function e1Y(){},
dWT:function dWT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dWU:function dWU(d){this.a=d},
dWV:function dWV(d){this.a=d},
dSQ:function dSQ(){},
dXJ:function dXJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dOl:function dOl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dWW:function dWW(d){this.a=d},
ebR(d){var w,v=d.gasj(),u=$.eBU()
C.ho(v)
w=u.a.get(v)
if(w==null){w=A.f00(v)
u.n(0,v,w)
u=w}else u=w
return u},
f00(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.K(h,g)
for(w=d.a,w=w.gc3(w),w=w.gU(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.K(h,u)
for(r=J.ds(t.b),r=r.gU(r);r.t();){q=r.gC(r)
p=q.b
if(A.e9U(p))s.n(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.ar(h)
for(q=s.$ti.i("q3<1,2>"),p=new C.q3(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.wU)r.E(0,o.a)}p=C.ar(h)
for(n=new C.q3(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.wU))p.E(0,o.a)}n=C.K(h,v)
for(s=new C.q3(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.EK){l=m.a
q=o.a
k=C.ar(h)
for(j=l.gc3(l),j=j.gU(j);j.t();){i=j.gC(j)
if(A.e9U(i.b))k.E(0,i.a)}n.n(0,q,k)}}f.n(0,t,new A.uq(r,p,n))}return C.kn(f,h,g)},
e9U(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.wv
v=q
if(w){v=d.a
u=v
u=C.hH(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.EK
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.jh(r.geD(r),A.f2p())
break A}if(d instanceof A.wU){u=!0
break A}u=q}return u},
auW(d,e){return new C.jz(A.f2n(d,e),x.gN)},
f2n(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$auW(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.ds(w),r=r.gU(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.wa(A.dRO(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dRO(d,e,f){return new C.jz(A.eZB(d,e,f),x.gN)},
eZB(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dRO(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.E5(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.R(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.wa(A.dRO(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cL(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.E5(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gN(D.c.gN(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gc3(n),q=q.gU(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.wa(A.dRO(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
uq:function uq(d,e,f){this.a=d
this.b=e
this.c=f},
E5:function E5(d,e){this.a=d
this.b=e},
e28(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.v(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.ca(e,w,v)
t=C.K(w,v)
s=J.v(e,p)
if(n.b(s))t.v(0,J.cL(s,w,v))
t.v(0,J.cL(o,w,v))
u.n(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.K(n,w)
q=x.G.a(new A.cJF(r,f,g,v,C.K(n,n)).a6i(d,new A.Tu(r,"catalog")))
if(v.a===0)return q
u=C.ca(q,n,w)
w=C.K(n,w)
n=x.b.a(J.v(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.n(0,p,w)
return u},
b74(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.ar(x.N):f
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.b74(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cL(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/")){r=D.b.R(s,"#/$defs/")
if(r&&B.HZ.k(0,D.c.gN(D.b.aw(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a56(e,D.b.aw(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.l1("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cL(q,v,u)
p=C.cs(m,v)
p.E(0,s)
o=A.b74(r,e,p)
if(!w.b(o))return t
w=C.ca(J.cL(o,v,u),v,u)
for(v=t.gc3(t),v=v.gU(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.n(0,r,A.b74(u.b,e,m))}return w}w=C.K(v,u)
for(v=t.gc3(t),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b74(u.b,e,m))}return w},
a56(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.R(e,"/"))return o
for(w=C.bX(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.ba(w,w.gD(0),v.i("ba<au.E>")),u=x.j,t=x.f,v=v.i("au.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a5(r,"~1","/")
q=C.a5(r,"~0","~")
if(t.b(s)){r=J.de(s)
if(!r.W(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.b8(q,o)
if(p==null||p<0||p>=J.aq(s))return o
s=J.v(s,p)}else return o}return s},
Tu:function Tu(d,e){this.a=d
this.b=e},
cJF:function cJF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eno(d,e,f){return new A.a1q(d,!1,!1,e,f)},
a1q:function a1q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
eKA(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ac(0,B.bS),u=(w?d.f:g).ac(0,B.bS),t=A.b6O(u>=0?B.tE:B.bS)
u=t
t=A.b6O(w?d.f:g)
w=t
return new A.Zo(d,w,f,v>=0,u,h.i("@<0>").cw(i).i("Zo<1,2>"))},
eKF(d,e,f){var w,v,u,t,s,r,q
for(w=J.de(d),v=0;v<4;++v){u=B.cmv[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.W(d,q)&&w.W(d,s)){u=C.n(q)
A.BS("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
eKC(d,e,f){var w,v,u,t
for(w=J.ds(d),w=w.gU(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a5(u,"~","~0")
A.e7i(v,f,"/"+C.a5(u,"/","~1"))}},
eKK(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.R(d)
v=w.h(d,s)
if(v==null)w=w.W(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.v(d,s)
for(r=J.ag(J.j0(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.xE(u,!1))throw C.y(A.cT("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aO,t,"/"+e+"/extensions/"+A.aF8(C.n(u)),t))}}},
BS(d,e,f){var w=null
return C.az(A.cT(f,w,"VALIDATION_FAILED",C.a([A.NM(e,f,d,w)],x.w),w,d,w))},
e7i(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.R(d),v=f+"/",u=0;u<w.gD(d);++u)A.e7i(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.R(d)
t=w.h(d,"@call")
if(typeof t=="string")A.eKD(d,t,e,f)
for(w=w.gc3(d),w=w.gU(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a5(r,"~","~0")
q=v+C.a5(r,"/","~1")}else q=f
A.e7i(s.b,e,q)}},
eKD(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.R(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cT(r+" has non-object 'args'.",u,t,B.aO,u,A.Zp(g,"/args"),u))
if(D.b.R(e,"@")){A.eKE(d,e,w,r,g)
return}if(!A.xE(e,!1))throw C.y(A.cT(r+" does not name a valid UAX #31 identifier.",u,t,B.aO,u,A.Zp(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cT(r+" has a non-string 'catalogId'.",u,t,B.aO,u,A.Zp(g,"/catalogId"),u))
if(x.f.b(w))A.eKB(w,r,g)},
eKB(d,e,f){var w,v
for(w=J.ag(J.j0(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.xE(v,!1))throw C.y(A.cT(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aO,null,A.Zp(f,"/args/"+A.aF8(C.n(v))),null))}},
eKE(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cT(g+y.u,u,t,B.aO,u,A.Zp(h,""),u))
if(J.eS(d,"catalogId"))throw C.y(A.cT(g+y.N,u,t,B.aO,u,A.Zp(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.ag(J.j0(f));w.t();){v=w.gC(w)
if(!J.D(v,"offset"))throw C.y(A.cT(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aO,u,A.Zp(h,"/args/"+A.aF8(C.n(v))),u))}},
Zp(d,e){return d.length===0?null:d+e},
eKI(d,e){var w,v,u=A.enp(d),t=e+new C.ab(u,new A.bBD(),C.M(u).i("ab<b7.E,c>")).hz(0)
if(A.aL8(d)===B.JC){u=$.eys()
w=C.bh(J.v(d,"details"))
v=u.bs(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a5(u,"~","~0")
return t+"/"+C.a5(u,"/","~1")}}return t.length===0?"/":t},
ejX(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.d2(d),v=w.gU(d);v.t();){u=v.gC(v)
t=A.aL8(u)
if(!(t===B.JE||t===B.JD||t===B.VS))q.push(u)}for(w=w.gU(d);w.t();){v=w.gC(w)
u=A.aL8(v)
if(u===B.JE||u===B.JD||u===B.VS)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.J)(q),++s){r=q[s]
u=A.eKI(r,e)
t=A.aL8(r)===B.JC?"missing_field":"invalid_value"
w.push(new A.lm(u,t,A.aL9(r),null))}return w},
ejY(d,e,f){var w,v,u,t,s,r,q,p=J.R(d)
if(p.gae(d))return
w=A.ejX(d,f)
v=x.N
u=C.ar(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.J)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gdm(0)
else q=f.length===0?"/":f
throw C.y(A.cT(e+": "+p.e2(d,new A.bBG(),v).a5(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
aF8(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
eKH(d){var w=x.N,v=C.ar(w),u=J.v(d,"$defs")
A:{if(x.f.b(u)){w=J.cL(u,w,x.X)
break A}w=B.mL
break A}new A.bBC(C.ar(x.X),v,w).$1(d)
return v},
eKN(d,e,f){var w,v,u,t,s=x.N,r=C.ar(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(!f.W(0,u))r.E(0,u)}t=J.v(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.ca(J.cL(t,s,w),s,w)
break A}w=C.K(s,x.X)
break A}r=new A.bBH(C.ar(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.ca(r,s,x.X)
s.n(0,"$defs",w)
return s},
eKG(d){var w,v,u,t="unevaluatedProperties"
if(!J.D(J.v(d,"type"),"object"))return d
w=C.ca(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.n(0,t,u==null?!1:u)
return w},
eKM(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.R(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.ca(w.mL(d,u,t),u,t)
u=[]
for(w=J.ag(v);w.t();){s=w.gC(w)
r=A.eKJ(s,e)
r=A.eKL(r==null?s:r)
u.push(r==null?s:r)}t.n(0,"oneOf",u)
return t},
eKL(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.R(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.v(v,"args")))return null
s=x.N
u=x.X
w=C.ca(w.mL(d,s,u),s,u)
u=C.ca(J.cL(v,s,u),s,u)
u.n(0,"args",C.a6(["type","object"],s,s))
w.n(0,t,u)
return w},
eKJ(d,e){var w
if(!x.f.b(d)||J.aq(d)!==1)return null
w=J.v(d,"$ref")
if(typeof w!="string"||!D.b.R(w,"#/"))return null
return A.a56(e,D.b.aw(w,1))},
aF7(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.de(d),u=v.gc3(d),u=u.gU(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.D(s,r)&&J.D(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.n(0,C.n(s),A.aF7(t.b))}if(J.D(v.h(d,"format"),"uri")&&!v.W(d,r))w.n(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.aF7(v.gC(v)))
break A}w=d
break A}return w},
bBE(d){var w,v,u
A:{if(x.f.b(d)){w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,C.n(u.a),A.bBE(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(A.bBE(v.gC(v)))
break A}w=d
break A}return w},
Zo:function Zo(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bBB:function bBB(){},
bBD:function bBD(){},
bBG:function bBG(){},
bBC:function bBC(d,e,f){this.a=d
this.b=e
this.c=f},
bBH:function bBH(d,e,f){this.a=d
this.b=e
this.c=f},
bBF:function bBF(d){this.a=d},
a5Q:function a5Q(d,e){this.c=d
this.a=e},
aLD:function aLD(){var _=this
_.e=_.d=$
_.c=_.a=null},
c2b:function c2b(d){this.a=d},
aZ3:function aZ3(d,e){this.c=d
this.a=e},
b3m:function b3m(){},
f0s(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.i
break
case"end":w=D.dg
break
default:w=D.as
break}return w},
etY(d,e){var w=J.R(e),v=A.OC(w.h(e,"justify"))
v=A.eGR(B.cg1,x.b7).h(0,v)
if(v==null)v=D.d
return new A.akb(d,v,A.f0s(A.OC(w.h(e,"align"))),A.eF6(e,"children"),null)},
eZf(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dQO.k(0,A.OC(J.v(e,"variant")))
break A}w=!1
break A}return w},
f_s(d){var w,v,u
if(d.f!==B.o0)return B.dA6
w=d.r.cu()
v=A.eF5(J.v(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.k.a6(Math.min(v,1e4)*100)):0
return new C.X(u,A.eZf(d.c,w))},
akb:function akb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aRg:function aRg(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
chM:function chM(d){this.a=d},
chO:function chO(){},
chN:function chN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
chP:function chP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b3C:function b3C(){},
fat(d,e,f){var w,v,u,t,s,r,q=A.eYY(C.h6(A.eWY(d),$.eAW(),new A.e35(),null),e)
for(w=$.eAt(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.h6(q,r,new A.e36(u),null)}return A.f_t(q,f)},
eYY(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.eBh()
t=C.h7(v,u,"",0)
s=$.eAn().bs(t)
if(s instanceof C.U7){v=s.b
r=A.f07(D.b.aw(t,v.index+v[0].length))
q=v[1].length
t=e?C.ff(57360+q)+r+C.ff(57360):r}else if(e){v=$.eAV()
t=C.e3h(t,v,new A.dRq(),0)}o[w]=t}if(!e)return D.c.a5(o,"\n")
p=D.c.kv(o,new A.dRr())
if(p<0)return""
return D.c.a5(D.c.dZ(o,p,D.c.aWu(o,new A.dRs())+1),"\n")},
f07(d){var w,v=D.b.G4(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.p(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.p(D.b.Z(v,0,t)):D.b.p(v)},
f_t(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.ey("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dSr(j,k,new A.dSs(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.ff(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.ff(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dZK)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.ff(t)
j.a+=s}}}}}w.$0()
v=k.length
q=v===1
p=m
o=!1
s=!1
if(q){n=k[0]
if(n.a==null){o=n.w==null
if(o){p=n.b
s=p
s=typeof s=="string"}}}else n=m
if(s){if(o)d=p
else{p=(q?n:k[0]).b
d=p}return C.bB(m,m,m,m,m,m,m,m,m,m,d==null?C.bk(d):d)}return v===0?B.dZN:C.bB(k,m,m,m,m,m,m,m,m,m,m)},
b5W(d,e){return new C.X(C.ff(d),C.ff(e))},
eXN(d){return C.h6(d,$.eBg(),new A.dQe(),null)},
eWY(d){return C.h6(d,$.eB2(),new A.dP3(),null)},
e35:function e35(){},
e36:function e36(d){this.a=d},
dRq:function dRq(){},
dRr:function dRr(){},
dRs:function dRs(){},
dSs:function dSs(d,e){this.a=d
this.b=e},
dSr:function dSr(d,e,f){this.a=d
this.b=e
this.c=f},
dQe:function dQe(){},
dP3:function dP3(){},
f1e(d,e,f,g){var w,v,u,t,s=null,r=J.R(f),q=A.OC(r.h(f,"text"))
if(q==null)q=""
w=new A.dV8(C.aw(d).ok)
v=new A.dV7()
u=w.$1(A.OC(r.h(f,"variant")))
r=u==null
if(r)d.a0(x.bI)
t=A.fat(q,r,new A.dV6(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eO(t,s,s,s,v.$1(u),s)
return r},
dV8:function dV8(d){this.a=d},
dV7:function dV7(){},
dV6:function dV6(d,e){this.a=d
this.b=e},
WT:function WT(d,e,f){this.f=d
this.b=e
this.a=f},
ac6:function ac6(d){this.a=d},
k4:function k4(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
avU:function avU(d,e){this.a=d
this.b=e},
ehC(d){var w=d.a0(x.oP)
return w==null?null:w.f},
a9s:function a9s(d,e,f){this.f=d
this.b=e
this.a=f},
e7a(d,e,f){return new A.Qq(d,f,e,new A.ac6(d.a))},
et0(d,e,f){A.ehC(d)
return null},
eVB(d,e,f){if(e.f===B.o0)return A.e7a(e,null,f)
A.et0(d,e,f)
return null},
fa6(d,e,f){return null},
eVD(d,e){var w,v,u,t=null,s=e.r.cu(),r=d.a0(x.lY),q=A.erT(e,s,r==null?t:r.f),p=A.eaP(e,q,"label"),o=A.eaP(e,q,"description"),n=A.eaP(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eZT(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.eL(w,C.b5(t,t,t,new C.hR(new A.WT(new A.dNO(e),new A.aiU(e,s,t),t),new A.JL(e.e)),v,t,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.S,t),t)},
eY8(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.ebA(u,"1.0")
return w>=0}return!1},
erT(d,e,f){var w=J.R(e),v=w.h(e,"@accessibility")
if(v instanceof A.m0)v=v.a
if(v!=null)return v
if(A.eY8(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.m0?w.a:w},
erX(d,e){var w=e instanceof A.m0?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.SR(w,0)
return w},
eaP(d,e,f){var w
if(!x.f.b(e))return null
w=A.OC(A.erX(d,J.v(e,f)))
return w==null||w.length===0?null:w},
eZT(d,e,f){var w
if(!x.f.b(e))return!1
w=A.eF4(A.erX(d,J.v(e,f)))
return w===!0},
Qq:function Qq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aUD:function aUD(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cvP:function cvP(d){this.a=d},
cvO:function cvO(d){this.a=d},
dNO:function dNO(d){this.a=d},
aiU:function aiU(d,e,f){this.c=d
this.d=e
this.a=f},
aOe:function aOe(){this.c=this.a=this.d=null},
c8p:function c8p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c8o:function c8o(d){this.a=d},
b3t:function b3t(){},
b3Q:function b3Q(){},
e_v(d,e,f){var w,v={}
v.a=!1
w=d.lm(0,new A.e_w(v,e,f))
v.a=!0
return w},
e_w:function e_w(d,e,f){this.a=d
this.b=e
this.c=f},
RB:function RB(){},
bPN:function bPN(d){this.a=d},
bPM:function bPM(){},
bPO:function bPO(){},
afX:function afX(d,e,f){this.f=d
this.b=e
this.a=f},
eFG(d,e){return new A.pS(d,e)},
egV(d){var w,v,u,t,s,r,q=null,p=$.exk().bs(d)
if(p==null)throw C.y(C.eM(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.eRh(w,q)
if(s==null)C.az(C.eM("Could not parse BigInt",w,q))
r=t==null?0:-C.eP(t,q,q)
return new A.pS(s,r+u.length)},
e5E(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.X(d,new A.pS(e.a.aY(0,$.e4e().aXR(v-u)),v))
break A}if(v<u){w=new C.X(new A.pS(d.a.aY(0,$.e4e().aXR(u-v)),u),e)
break A}w=new C.X(d,e)
break A}return w},
pS:function pS(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
bhU:function bhU(d){this.a=d},
eho(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
e5W(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
eGC(d,e){if(d.charCodeAt(0)<128){if(A.e5W(d)||d==="-"){$.OX=B.It
return!0}if(A.eho(d)){$.OX=B.TY
return!0}return!1}$.OX=B.It
return!0},
eGD(d,e){if(d.charCodeAt(0)<128){if(A.e5W(d)){$.OX=B.It
return!0}if(A.eho(d)){$.OX=B.TY
return!0}$.OX=B.avc
return!1}$.OX=B.It
return!0},
ehp(d,e){var w,v,u=$.ig,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.e5W(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.dm("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.ig+1
$.ig=s}return $.ig>u},
ehr(d,e){var w,v,u=$.ig
if(!A.eGD(d[u],!0))return!1
w=$.ig=$.ig+1
v=d.length
for(;;){if(!(w<v&&A.eGC(d[w],!0)))break
w=$.ig+1
$.ig=w}w=$.ig
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
eGE(d,e,f){var w,v
if(!A.ehr(d,!0))return!1
w=$.ig
v=d.length
if(w<v&&d[w]==="."){do{++w
$.ig=w
if(w===v)return!1
if(!A.ehr(d,!0))return!1
w=$.ig}while(w<v&&d[w]===".")}else return!1
if($.OX===B.TY)return!1
return!0},
eGG(d,e){var w,v,u,t=$.ig=$.ig+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.ig=t}if(t>=w||d[t]!=='"')return!1
$.ig=t+1
return!0},
ehq(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.ig
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.ig=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.ig=v+1}return q===4},
eGF(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.ig,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.ig=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.ig=t
if(!A.ehq(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.ig=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
e5X(d,e,f){var w,v,u,t
$.ig=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eGG(d,!0)||$.ig>=w)return!1}else{if(!A.ehp(d,!0)||$.ig>=w)return!1
while(v=$.ig,d[v]==="."){++v
$.ig=v
if(v>=w)return!1
if(!A.ehp(d,!0))return!1
if($.ig>=w)return!1}}v=$.ig
u=v+1
t=!0
if(u<w)if(v<=64){$.ig=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.eGE(d,!1,!0))return!1
return $.ig===w}v=$.ig=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aw(d,v-1).toLowerCase(),"ipv6:")){$.ig=v+5
if(!A.eGF(d))return!1}else if(!A.ehq(d))return!1
v=$.ig
if(v<w){u=$.ig=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
afS:function afS(d,e){this.a=d
this.b=e},
P0:function P0(d,e){this.a=d
this.b=e},
aKo:function aKo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEx:function aEx(d,e,f){this.c=d
this.e=e
this.a=f},
eFf(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.R(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.ag(u);t.t();){s=t.gC(t)
if(n.b(s)){r=J.v(s,"texto")
r=D.b.p(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.R(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.c6(r.h(s,"em"))
r=r==null?o:D.k.aa(r)
w.push(new F.l5(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c6(v.h(d,"atualizadaEm"))
v=v==null?o:D.k.aa(v)
return new A.t7(n,t,w,v==null?0:v)},
f6u(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
e0V(){var w=0,v=C.m(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$e0V=C.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b4().b
f===$&&C.e()
r=f
q=r.gaP().e.a
if(q==null)throw C.y(B.dz8)
t=4
f=r.ax
f===$&&C.e()
j=x.N
i=C.a6(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kw("me-explique-token",C.a6(["acao","token"],j,j),i).aH(0,D.lm),$async$e0V)
case 7:p=a0
o=F.en3(p.a)
if(!A.fao(o.c))throw C.y(B.dz9)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a2(e)
if(f instanceof C.wj){n=f
m=C.ak(e)
l=n.b
if(x.f.b(l)){f=J.v(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bEW(A.f6u(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$e0V,v)},
ePl(d,e,f,g){return new A.LW(g,f,e,d,null)},
t7:function t7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
LW:function LW(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
aqk:function aqk(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.r=_.f=null
_.w=!0
_.z=_.y=_.x=!1
_.at=_.as=_.Q=null
_.ax=300
_.ay=e
_.ch=f
_.CW=g
_.cx=h
_.cy=null
_.db=i
_.dx=null
_.dy=!1
_.fr=j
_.fx="5\xba"
_.fy="Todos s\xe3o iguais perante a lei, sem distin\xe7\xe3o de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no Pa\xeds a inviolabilidade do direito \xe0 vida, \xe0 liberdade, \xe0 igualdade, \xe0 seguran\xe7a e \xe0 propriedade..."
_.go=null
_.k2=_.k1=_.id=!1
_.ok=_.k4=_.k3=1
_.p2=_.p1=null
_.p3=!1
_.c=_.a=null},
dAE:function dAE(d){this.a=d},
dAj:function dAj(d,e,f){this.a=d
this.b=e
this.c=f},
dzG:function dzG(){},
dzH:function dzH(d,e){this.a=d
this.b=e},
dAe:function dAe(){},
dAf:function dAf(d){this.a=d},
dAg:function dAg(){},
dAh:function dAh(){},
dAd:function dAd(d){this.a=d},
dz6:function dz6(d,e){this.a=d
this.b=e},
dzP:function dzP(d,e){this.a=d
this.b=e},
dzO:function dzO(d){this.a=d},
dzQ:function dzQ(){},
dAb:function dAb(d,e){this.a=d
this.b=e},
dAc:function dAc(d,e){this.a=d
this.b=e},
dAa:function dAa(d,e){this.a=d
this.b=e},
dA9:function dA9(d,e,f){this.a=d
this.b=e
this.c=f},
dzc:function dzc(){},
dzb:function dzb(d){this.a=d},
dza:function dza(d){this.a=d},
dzY:function dzY(d){this.a=d},
dzX:function dzX(d){this.a=d},
dzK:function dzK(d){this.a=d},
dzl:function dzl(d,e){this.a=d
this.b=e},
dzM:function dzM(d,e){this.a=d
this.b=e},
dzN:function dzN(d){this.a=d},
dzd:function dzd(){},
dze:function dze(d){this.a=d},
dzf:function dzf(d){this.a=d},
dzg:function dzg(d,e){this.a=d
this.b=e},
dzh:function dzh(d,e){this.a=d
this.b=e},
dAz:function dAz(d,e){this.a=d
this.b=e},
dAA:function dAA(d){this.a=d},
dzL:function dzL(d){this.a=d},
dAi:function dAi(d){this.a=d},
dA0:function dA0(d,e){this.a=d
this.b=e},
dA1:function dA1(d,e){this.a=d
this.b=e},
dA2:function dA2(d){this.a=d},
dA4:function dA4(d){this.a=d},
dzZ:function dzZ(d,e){this.a=d
this.b=e},
dA5:function dA5(d){this.a=d},
dA3:function dA3(d){this.a=d},
dA_:function dA_(d,e){this.a=d
this.b=e},
dA6:function dA6(d){this.a=d},
dA7:function dA7(d,e,f){this.a=d
this.b=e
this.c=f},
dA8:function dA8(d){this.a=d},
dzW:function dzW(d){this.a=d},
dzi:function dzi(d){this.a=d},
dzj:function dzj(d,e){this.a=d
this.b=e},
dz9:function dz9(d){this.a=d},
dz7:function dz7(d,e){this.a=d
this.b=e},
dz8:function dz8(d){this.a=d},
dzk:function dzk(d){this.a=d},
dAD:function dAD(d){this.a=d},
dAC:function dAC(d){this.a=d},
dAB:function dAB(d){this.a=d},
dAo:function dAo(){},
dAp:function dAp(d,e){this.a=d
this.b=e},
dAq:function dAq(d){this.a=d},
dAs:function dAs(){},
dAr:function dAr(d){this.a=d},
dAt:function dAt(d){this.a=d},
dzU:function dzU(d,e){this.a=d
this.b=e},
dzS:function dzS(d){this.a=d},
dzT:function dzT(d,e){this.a=d
this.b=e},
dzR:function dzR(){},
dzV:function dzV(){},
dAv:function dAv(d,e){this.a=d
this.b=e},
dAw:function dAw(){},
dAx:function dAx(){},
dAy:function dAy(d){this.a=d},
dAu:function dAu(d){this.a=d},
dzz:function dzz(d){this.a=d},
dzA:function dzA(d){this.a=d},
dzB:function dzB(d,e){this.a=d
this.b=e},
dzC:function dzC(d){this.a=d},
dzy:function dzy(d){this.a=d},
dzD:function dzD(d){this.a=d},
dzE:function dzE(d){this.a=d},
dzw:function dzw(d){this.a=d},
dzx:function dzx(d){this.a=d},
dzF:function dzF(d){this.a=d},
dzJ:function dzJ(d){this.a=d},
dzI:function dzI(d){this.a=d},
dzp:function dzp(d){this.a=d},
dzq:function dzq(d){this.a=d},
dzo:function dzo(d){this.a=d},
dzr:function dzr(d){this.a=d},
dzs:function dzs(d){this.a=d},
dzt:function dzt(d){this.a=d},
dzn:function dzn(d){this.a=d},
dzv:function dzv(){},
dzu:function dzu(d,e){this.a=d
this.b=e},
dzm:function dzm(d,e,f){this.a=d
this.b=e
this.c=f},
dAl:function dAl(d){this.a=d},
dAk:function dAk(d,e){this.a=d
this.b=e},
dAm:function dAm(d){this.a=d},
dAn:function dAn(d){this.a=d},
ai6:function ai6(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a3p:function a3p(d,e){this.c=d
this.a=e},
aWp:function aWp(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
a3c:function a3c(d,e){this.c=d
this.a=e},
aUQ:function aUQ(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
cw6:function cw6(d,e){this.a=d
this.b=e},
Ut:function Ut(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aZJ:function aZJ(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cMR:function cMR(d){this.a=d},
cMS:function cMS(d,e){this.a=d
this.b=e},
cMU:function cMU(d){this.a=d},
cMT:function cMT(d){this.a=d},
cMZ:function cMZ(d){this.a=d},
cN_:function cN_(d){this.a=d},
cMY:function cMY(){},
cN0:function cN0(d,e){this.a=d
this.b=e},
cMX:function cMX(d,e){this.a=d
this.b=e},
cN1:function cN1(d){this.a=d},
cMW:function cMW(){},
cN2:function cN2(d,e){this.a=d
this.b=e},
cMV:function cMV(d,e){this.a=d
this.b=e},
cN3:function cN3(d,e){this.a=d
this.b=e},
a2F:function a2F(d,e){this.c=d
this.a=e},
cnJ:function cnJ(){},
cnK:function cnK(d){this.a=d},
cnM:function cnM(){},
cnL:function cnL(d){this.a=d},
cnN:function cnN(d,e){this.a=d
this.b=e},
cnO:function cnO(d,e){this.a=d
this.b=e},
cnP:function cnP(d,e){this.a=d
this.b=e},
at3:function at3(){},
atc:function atc(){},
b4B:function b4B(){},
eay(d,e){var w=C.V("\\s+",!0,!1,!1,!1),v=D.b.p(C.a5(d,w," "))
if(v.length<=e)return v
return D.b.p(D.b.Z(v,0,e-1))+"\u2026"},
f6v(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.eay(D.b.p(a2).length===0?"Tema do Professor":a2,90),g=A.eay(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.e_Z(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a6(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.bk(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a6(["id",o,"component","Card","child",k],v,u),C.a6(["id",k,"component","Column","children",l],v,u),C.a6(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a6(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a6(["id",o+"Botao","component","Button","child",n,"action",C.a6(["event",C.a6(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a6(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a6(["version","1.0","createSurface",C.a6(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a6(["version","1.0","updateComponents",C.a6(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
f15(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
b6K(d){var w=0,v=C.m(x.S),u,t,s,r,q
var $async$b6K=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bj(),$async$b6K)
case 3:s=f
r=Date.now()
q=A.eqz(new C.aL(r,0,!1))
r=s.a
t=J.R(r)
if(C.bh(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.eE(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$b6K,v)},
a5n(){var w=0,v=C.m(x.H),u,t,s,r
var $async$a5n=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bj(),$async$a5n)
case 2:u=e
t=Date.now()
s=A.eqz(new C.aL(t,0,!1))
w=3
return C.b(A.b6K(null),$async$a5n)
case 3:r=e
w=4
return C.b(u.aW("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a5n)
case 4:w=5
return C.b(u.aW("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a5n)
case 5:return C.k(null,v)}})
return C.l($async$a5n,v)},
eqz(d){return""+C.cO(d)+"-"+D.b.aO(D.m.q(C.cK(d)),2,"0")+"-"+D.b.aO(D.m.q(C.dk(d)),2,"0")},
f0f(d,e,f){var w=null
return C.dL(D.M,w,new A.dTy(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
e_Z:function e_Z(){},
acr:function acr(d,e,f){this.c=d
this.d=e
this.a=f},
amt:function amt(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cBl:function cBl(d){this.a=d},
cBk:function cBk(d,e){this.a=d
this.b=e},
cBi:function cBi(d){this.a=d},
cBm:function cBm(d){this.a=d},
cBj:function cBj(d,e){this.a=d
this.b=e},
cBh:function cBh(d){this.a=d},
cB7:function cB7(d,e){this.a=d
this.b=e},
cB6:function cB6(d,e){this.a=d
this.b=e},
cBa:function cBa(d,e){this.a=d
this.b=e},
cBb:function cBb(d,e,f){this.a=d
this.b=e
this.c=f},
cB8:function cB8(d){this.a=d},
cB9:function cB9(d){this.a=d},
cBc:function cBc(d){this.a=d},
cBd:function cBd(d,e,f){this.a=d
this.b=e
this.c=f},
cBe:function cBe(d,e){this.a=d
this.b=e},
cBf:function cBf(d){this.a=d},
cBg:function cBg(d){this.a=d},
dTy:function dTy(d,e){this.a=d
this.b=e},
dVz(d,e){return A.f1u(d,e)},
f1u(d,e){var w=0,v=C.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dVz=C.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b4().b
m===$&&C.e()
w=7
return C.b(m.a1(k).aB(0,"*").co(400).aH(0,D.ds),$async$dVz)
case 7:r=g
k=C.V("[^0-9]",!0,!1,!1,!1)
q=C.a5(e,k,"")
for(k=J.ag(r);k.t();){p=k.gC(k)
m=J.v(p,"numero")
if(m==null)m=J.v(p,"artigo")
if(m==null)m=J.v(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.V("[^0-9]",!0,!1,!1,!1)
if(C.a5(o,m,"")!==q)continue
m=J.v(p,"caput")
if(m==null)m=J.v(p,"texto")
if(m==null)m=J.v(p,"conteudo")
n=D.b.p(C.n(m==null?"":m))
if(J.aq(n)!==0&&!J.D(n,"null")){u=n
w=1
break A}}t=2
w=6
break
case 4:t=3
j=s.pop()
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:u=""
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$dVz,v)},
euQ(d){var w=new C.ab(d,new A.e0r(new A.e0s()),C.a3(d).i("ab<1,c>")).a5(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aL(Date.now(),0,!1).hT().q(0)+"\n\n"+w+"\n"},
f7h(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aL(Date.now(),0,!1),a4=new A.e1i(),a5=new A.e1l(a4),a6=new A.e1p(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.e1n(a2,a8)
v=new A.e1m(a2,a8,new A.e1j())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.dk(a3)))+"/"+C.n(a4.$1(C.cK(a3)))+"/"+C.cO(a3)+", "+C.n(a4.$1(C.jq(a3)))+":"+C.n(a4.$1(C.kS(a3))),120,10)
u=a2.a+=26
for(t=a9.length,s=0;s<a9.length;a9.length===t||(0,C.J)(a9),++s){r=a9[s]
q=r.a==="professor"
if(u>754)w.$0()
u=q?"PROFESSOR":"VOC\xca"
p=C.n(a5.$1(r.c))
o=q?130:40
v.$4$cinza$negrito$tamanho(u+" - "+p,o,!0,10)
a2.a+=14
for(u=a6.$2(r.b,88),p=u.length,n=0;n<u.length;u.length===p||(0,C.J)(u),++n){m=u[n]
if(a2.a>794)w.$0()
v.$1(m)
a2.a+=16}u=a2.a+=12}l=C.a([],x.fC)
k=new A.e1o(l)
j=a8.length
a7=C.a([],a7)
for(i=0;i<j;++i)a7.push(""+(5+i*2)+" 0 R")
h=D.c.a5(a7," ")
k.$1("<< /Type /Catalog /Pages 2 0 R >>")
k.$1("<< /Type /Pages /Kids ["+h+"] /Count "+j+" >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
for(i=0;i<j;++i){g=D.c.a5(a8[i],"\n")
k.$1("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(6+i*2)+" 0 R >>")
k.$1("<< /Length "+D.fy.bL(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.CV($.xI())
e=new A.e1k(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.J)(d),++s)e.$1(D.b.aO(D.m.q(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aZ6()},
aI3:function aI3(d,e,f){this.a=d
this.b=e
this.c=f},
e0s:function e0s(){},
e0r:function e0r(d){this.a=d},
e1i:function e1i(){},
e1l:function e1l(d){this.a=d},
e1j:function e1j(){},
e1p:function e1p(){},
e1n:function e1n(d,e){this.a=d
this.b=e},
e1m:function e1m(d,e,f){this.a=d
this.b=e
this.c=f},
e1o:function e1o(d){this.a=d},
e1k:function e1k(d){this.a=d},
eQs(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.azC
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.fbb
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.fbe
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.fbc
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.fbd
break
default:w=B.azC
break}return w},
eDM(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.X7
break
case"SAFETY":w=B.aHn
break
case"BLOCKLIST":w=B.aHk
break
case"PROHIBITED_CONTENT":w=B.aHo
break
case"IMAGE_SAFETY":w=B.aHl
break
case"OTHER":w=B.aHm
break
default:w=B.X7
break}return w},
eHk(d){var w
switch(d){case"UNSPECIFIED":w=B.Ol
break
case"STOP":w=B.bcy
break
case"MAX_TOKENS":w=B.bcu
break
case"SAFETY":w=B.a2K
break
case"RECITATION":w=B.a2J
break
case"OTHER":w=B.bcw
break
case"MALFORMED_FUNCTION_CALL":w=B.bcz
break
case"BLOCKLIST":w=B.bco
break
case"PROHIBITED_CONTENT":w=B.bcE
break
case"SPII":w=B.bcx
break
case"IMAGE_SAFETY":w=B.bcr
break
case"IMAGE_PROHIBITED_CONTENT":w=B.bcA
break
case"IMAGE_OTHER":w=B.bcq
break
case"NO_IMAGE":w=B.bcv
break
case"IMAGE_RECITATION":w=B.bcC
break
case"LANGUAGE":w=B.bct
break
case"UNEXPECTED_TOOL_CALL":w=B.bcs
break
case"TOO_MANY_TOOL_CALLS":w=B.bcp
break
case"MISSING_THOUGHT_SIGNATURE":w=B.bcD
break
case"MALFORMED_RESPONSE":w=B.bcB
break
case"UNKNOWN":w=B.Ol
break
default:w=B.Ol
break}return w},
eFb(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.a_Z
break
case"TEXT":w=B.b1r
break
case"IMAGE":w=B.b1q
break
case"VIDEO":w=B.b1s
break
case"AUDIO":w=B.b1o
break
case"DOCUMENT":w=B.b1p
break
default:w=B.a_Z
break}return w},
eJs(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.dcX
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.dcY
break
case"MEDIA_RESOLUTION_HIGH":w=B.dcW
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.dcZ
break
default:w=B.dcV
break}return w},
f7e(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.lj("UsageMetadata",a7))
A:{w=J.R(a7)
v=w.h(a7,h)
if(v==null)w.W(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.W(a7,g)
else t=!0
if(t)t=C.jL(u)
else t=!1
if(!t){s=w.h(a7,f)
if(s==null)w.W(a7,f)}break B}C:{r=w.h(a7,e)
if(r==null)w.W(a7,e)
break C}D:{q=w.h(a7,d)
if(q==null)w.W(a7,d)
break D}E:{p=w.h(a7,a0)
if(p==null)w.W(a7,a0)
break E}F:{o=w.h(a7,a1)
if(o==null)t=w.W(a7,a1)
else t=!0
if(t)t=x.j.b(o)
else t=!1
if(t){t=J.bI(o,A.dU2(),x.D)
C.I(t,t.$ti.i("au.E"))
break F}break F}G:{n=w.h(a7,a2)
if(n==null)t=w.W(a7,a2)
else t=!0
m=null
if(t){t=x.j.b(n)
if(t)m=n}else t=!1
if(!t){l=w.h(a7,a3)
if(l==null)t=w.W(a7,a3)
else t=!0
if(t){t=x.j.b(l)
if(t)m=l}else t=!1}else t=!0
if(t){t=J.bI(m,A.dU2(),x.D)
C.I(t,t.$ti.i("au.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.W(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bI(k,A.dU2(),x.D)
C.I(t,t.$ti.i("au.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.W(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.W(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bI(i,A.dU2(),x.D)
C.I(w,w.$ti.i("au.E"))
break J}break J}return new A.c0I()},
eZs(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.lj("ModalityTokenCount",d))
w=J.R(d)
A.eFb(w.h(d,"modality"))
if(w.W(d,v)){C.ed(w.h(d,v))
return new A.Qk()}else return new A.Qk()},
f78(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.R(d)
t=u.h(d,r)
if(t==null)u=u.W(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.v(d,r)
v=J.bI(x.W.a(v),A.esJ(),x.hm)
C.I(v,v.$ti.i("au.E"))
v=new A.axZ()
break A}v=!1
if(w){u=J.R(d)
s=u.h(d,q)
if(s==null)u=u.W(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.v(d,q)
v=J.bI(x.W.a(v),A.esJ(),x.hm)
C.I(v,v.$ti.i("au.E"))
v=new A.axZ()
break A}v=C.az(A.lj("CitationMetadata",d))}return v},
eZl(d){var w,v
if(!x.f.b(d))throw C.y(A.lj("CitationSource",d))
w=J.R(d)
v=C.bh(w.h(d,"uri"))
C.eE(w.h(d,"startIndex"))
C.eE(w.h(d,"endIndex"))
if(v!=null)C.di(v,0,null)
C.bh(w.h(d,"license"))
return new A.WW()},
f7b(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.lj("GroundingMetadata",d))
A:{w=J.R(d)
v=w.h(d,q)
if(v==null)u=w.W(d,q)
else u=!0
if(u){if(!l.b(v))C.az(A.lj(p,v))
if(C.bh(J.v(v,"renderedContent"))==null)C.az(A.lj(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.W(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bI(t,A.f0y(),x.kh)
C.I(l,l.$ti.i("au.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.W(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.I(new C.ea(J.bI(s,A.f0z(),x.dN),l),l.i("L.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.W(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fr(r,x.N)
C.I(l,l.$ti.i("L.E"))
break D}break D}return new A.bqw()},
eZn(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lj("GroundingChunk",d))
w=J.R(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.az(A.lj("WebGroundingChunk",v))
u=J.R(v)
C.bh(u.h(v,"uri"))
C.bh(u.h(v,"title"))
C.bh(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.az(A.lj("GoogleMapsGroundingChunk",w))
t=J.R(w)
C.bh(t.h(w,"uri"))
C.bh(t.h(w,"title"))
C.bh(t.h(w,"placeId"))}return new A.Y6()},
eZo(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lj("GroundingSupport",d))
A:{w=J.R(d)
v=w.h(d,"segment")
if(v==null)u=w.W(d,"segment")
else u=!0
if(u){if(!t.b(v))C.az(A.lj("Segment",v))
t=J.R(v)
C.eE(t.h(v,"partIndex"))
C.eE(t.h(v,"startIndex"))
C.eE(t.h(v,"endIndex"))
C.bh(t.h(v,"text"))
t=new A.bM8()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dE(t,x.S)
return new A.PD()},
eZw(d){var w,v
if(!x.f.b(d))throw C.y(A.lj("UrlMetadata",d))
w=J.R(d)
v=C.bh(w.h(d,"retrievedUrl"))
if(v!=null)C.di(v,0,null)
A.eQs(w.h(d,"urlRetrievalStatus"))
return new A.a1p()},
f7d(d){var w
if(!x.f.b(d))throw C.y(A.lj("UrlContextMetadata",d))
w=x.A.a(J.v(d,"urlMetadata"))
if(w==null)w=[]
w=J.bI(w,A.f0A(),x.j2)
C.I(w,w.$ti.i("au.E"))
return new A.c0D()},
eES(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.YT
break
case"PYTHON":w=B.aSM
break
default:w=B.YT
break}return w},
eKs(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.anU
break
case"OUTCOME_OK":w=B.dkp
break
case"OUTCOME_FAILED":w=B.dko
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.dkn
break
default:w=B.anU
break}return w},
Y2:function Y2(d,e){this.a=d
this.b=e},
boQ:function boQ(){},
boR:function boR(){},
boS:function boS(){},
ade:function ade(d,e){this.a=d
this.b=e},
c0I:function c0I(){},
On:function On(d,e,f){this.a=d
this.d=e
this.e=f},
bM8:function bM8(){},
Y6:function Y6(){},
PD:function PD(){},
bqw:function bqw(){},
SX:function SX(d,e,f){this.c=d
this.a=e
this.b=f},
a1p:function a1p(){},
c0D:function c0D(){},
Rj:function Rj(){},
Ic:function Ic(d,e,f){this.c=d
this.a=e
this.b=f},
yi:function yi(d,e,f){this.c=d
this.a=e
this.b=f},
PE:function PE(d,e,f){this.c=d
this.a=e
this.b=f},
axZ:function axZ(){},
WW:function WW(){},
lV:function lV(d,e,f){this.c=d
this.a=e
this.b=f},
Qk:function Qk(){},
Iv:function Iv(d,e,f){this.c=d
this.a=e
this.b=f},
Qf:function Qf(d,e,f){this.c=d
this.a=e
this.b=f},
ax3:function ax3(){},
boT:function boT(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
ayk:function ayk(d,e,f){this.c=d
this.a=e
this.b=f},
Zc:function Zc(d,e,f){this.c=d
this.a=e
this.b=f},
eRB(d){var w,v
if(!D.b.k(d,"/"))return new C.ani(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.ani(C.bX(w,1,null,x.N).a5(0,"/"),v)},
eDG(d,e,f,g){return new A.bc0(d,f,e,g)},
bUa:function bUa(d,e){this.a=d
this.b=e},
e8z:function e8z(d,e){this.a=d
this.b=e},
cpn:function cpn(d,e){this.a=d
this.b=e},
bc_:function bc_(){},
bc0:function bc0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbY:function bbY(){},
e6x:function e6x(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
bry:function bry(d,e,f){this.a=d
this.b=e
this.c=f},
f79(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.R(d)
n=o.h(d,i)
m=n==null
if(m){v=o.W(d,i)
l=v}else l=!0
if(l){t=typeof n=="string"
if(t){u=o.h(d,h)
r=u==null
if(r){s=o.W(d,h)
o=s}else o=!0
if(o)p=x.j.b(u)
q=n}}}else{n=j
m=!1}if(p){p=t?u:J.v(d,h)
p=J.bI(x.W.a(p),A.etl(),x.j9)
p=C.I(p,p.$ti.i("au.E"))
p=new A.y1(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eS(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.y1(C.bk(w?n:J.v(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.v(d,h)
o=u
t=k}if(o==null)o=r?s:J.eS(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.v(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.v(d,h)
p=J.bI(x.W.a(p),A.etl(),x.j9)
p=C.I(p,p.$ti.i("au.E"))
p=new A.y1(j,p)
break A}p=C.az(A.lj("Content",d))}return p},
f7c(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.SU(C.a6(["unhandled",b9],x.N,x.X),!1,a5)}w=J.de(b9)
if(w.W(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kL(v)
u=v}else u=!1
if(w.W(b9,a6)){v=w.h(b9,a6)
v.toString
C.bk(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.R(s)
o=p.h(s,a7)
if(o==null)p=p.W(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.eJs(C.bk(r?o:J.v(s,a7)))
break A}q=a5
break A}if(w.W(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eS(n,"name")){w=J.R(n)
v=C.bk(w.h(n,"name"))
b8=w.W(n,"args")?b8.a(w.h(n,"args")):C.K(x.N,x.X)
return new A.aBq(v,b8,C.bh(w.h(n,"id")),u,t)}else throw C.y(A.lj(a8,n))}if(w.W(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.de(m)
b8=b8.W(m,b0)&&b8.W(m,"code")}else b8=!1
if(b8){b8=J.R(m)
return new A.aAj(A.eES(C.bk(b8.h(m,b0))),C.bk(b8.h(m,"code")),u,t)}else throw C.y(A.lj(a9,m))}if(w.W(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.R(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.eKs(k)
return new A.ayj(b8,j==null?"":j,u,t)}}throw C.y(A.lj(b1,l))}if(w.W(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.de(i)
b8=b8.W(i,b3)&&b8.W(i,"data")}else b8=!1
if(b8){b8=J.R(i)
return new A.aCA(C.bk(b8.h(i,b3)),D.n9.bL(C.bk(b8.h(i,"data"))),C.jb(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.lj(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.W(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.R(g)
b8=new A.bQp(C.bh(b8.h(g,"speaker")),C.bh(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.vl(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.W(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.v(f,"fileUri")
b8=a0
if(b8==null)b8=J.eS(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.v(f,b3)
b8=a1
if(b8==null)b8=J.eS(f,b3)
else b8=!0
if(b8){b8=typeof a1=="string"
if(b8)d=a1}else b8=p
e=a0}else b8=p
else b8=p}else b8=p
else b8=p
if(!b8){a2=w.h(b9,b5)
b8=!1
if(a2==null)w=w.W(b9,b5)
else w=!0
if(w)if(v.b(a2)){a3=J.v(a2,b6)
w=a3
if(w==null)w=J.eS(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.v(a2,b7)
w=a4
if(w==null)w=J.eS(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.aAx(d,e,q,u,t)
break B}b8=new A.e1b(b9).$0()
break B}return b8},
emV(d){return new A.vl(d,null,null,null)},
y1:function y1(d,e){this.a=d
this.b=e},
bgc:function bgc(){},
e1b:function e1b(d){this.a=d},
nF:function nF(){},
SU:function SU(d,e,f){this.c=d
this.a=e
this.b=f},
vl:function vl(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
aCA:function aCA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aBq:function aBq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAx:function aAx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAj:function aAj(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
ayj:function ayj(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eZk(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.lj("Candidate",d))
w=J.de(d)
if(w.W(d,"content")){v=w.h(d,"content")
v=A.f79(v==null?C.V_(v):v)}else v=new A.y1(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.W(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bI(u,A.esK(),x.ev)
C.I(t,t.$ti.i("au.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.W(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.f78(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.W(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.eHk(r)
break C}t=null
break C}D:{q=w.h(d,i)
if(q==null)p=w.W(d,i)
else p=!0
if(p)p=typeof q=="string"
else p=!1
if(p){p=q
break D}p=null
break D}E:{o=w.h(d,h)
if(o==null)n=w.W(d,h)
else n=!0
if(n)n=o!=null
else n=!1
if(n){A.f7b(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.W(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.f7d(m)
break F}break F}return new A.On(v,t,p)},
eZt(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.lj(r,d))
w=J.R(d)
if(w.gae(d))return new A.ade(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.lj(r,d))
if(x.W.b(v)){u=J.bI(v,A.esK(),x.ev)
C.I(u,u.$ti.i("au.E"))}A:{t=w.h(d,p)
if(t==null)u=w.W(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.eDM(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.W(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.ade(u,w)},
eZu(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.lj(s,d))
w=J.R(d)
if(w.gae(d))return new A.Rj()
v=w.h(d,"blocked")
if(v!=null&&!C.hH(v))throw C.y(A.lj(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eZp(u)
if(t!=null)A.eZq(t)
C.jb(v)
return new A.Rj()},
eZq(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a32
break A}if("NEGLIGIBLE"===d){w=B.bpP
break A}if("LOW"===d){w=B.bpN
break A}if("MEDIUM"===d){w=B.bpO
break A}if("HIGH"===d){w=B.bpM
break A}w=B.a32
break A}return w},
eZp(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a31
break
case"HARM_CATEGORY_HARASSMENT":w=B.bpH
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bpF
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bpK
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bpJ
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bpG
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bpI
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bpE
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bpL
break
default:w=B.a31
break}return w},
azm:function azm(){},
bic:function bic(){},
e6b(d){return new A.aAG(d)},
f7a(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
A:{w=x.f
v=w.b(b5)
u=b0
t=b0
s=!1
r=b0
q=!1
p=b0
o=!1
n=b0
m=!1
l=b0
k=!1
if(v){j=J.R(b5)
i=j.h(b5,b1)
h=i==null
if(h){u=j.W(b5,b1)
g=u}else g=!0
if(g){s=typeof i=="string"
if(s){t=j.h(b5,b2)
q=t==null
if(q){r=j.W(b5,b2)
j=r}else j=!0
if(j){o=x.j.b(t)
if(o){n=J.aq(t)
j=n
p=j>=1
j=p
if(j){f=J.v(t,0)
j=f
if(w.b(j)){x.F.a(f)
e=J.v(f,"reason")
j=e
if(j==null)j=J.eS(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.aCJ(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eS(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aKR()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eS(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.bk(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aG8(l)
break A}d=b0
a0=!1
a1=b0
a2=!1
a3=b0
a4=!1
k=!1
if(v){a5=!0
a6=!0
if(i==null)if(h)j=u
else{u=J.eS(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.R(b5)
a7=j.h(b5,"status")
if(a7==null)g=j.W(b5,"status")
else g=!0
if(g)if("PERMISSION_DENIED"===a7){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(g==null)g=q?r:j.W(b5,b2)
else g=!0
if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(x.j.b(g)){if(o)g=p
else{if(m)g=n
else{if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}n=J.aq(x.W.a(g))
g=n
m=a6}p=g>=1
g=p}if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}a8=x.W
a8.a(g)
if(m)j=n
else{if(s)j=t
else{t=j.h(b5,b2)
j=t
s=a5}n=J.aq(a8.a(j))
j=n
m=a6}d=J.v(g,j-1)
j=d
a2=w.b(j)
if(a2){x.F.a(d)
a1=J.v(d,b3)
j=a1
if(j==null){x.F.a(d)
j=J.eS(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.v(a1,"service")
w=a9
if(w==null)w=J.eS(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.v(a1,b4)
w=a3
if(w==null)w=J.eS(a1,b4)
else w=!0
if(w)w=typeof a3=="string"
else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
a0=!0}else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
else w=k}else w=k
if(w){if(a4)w=a3
else{if(a2)w=a1
else{if(a0)w=d
else{if(s)w=t
else{t=J.v(b5,b2)
w=t
s=!0}k=x.W
k.a(w)
if(m)k=n
else{n=J.aq(k.a(s?t:J.v(b5,b2)))
k=n}d=J.v(w,k-1)
w=d}a1=J.v(x.F.a(w),b3)
w=a1}a3=J.v(x.F.a(w),b4)
w=a3}w=new A.aIt(C.bk(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eS(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aIs(C.bk(v?i:J.v(b5,b1)))
break A}w=C.az(A.lj("server error",b5))}return w},
lj(d,e){return new A.aAH("Unhandled format for "+d+": "+C.n(e))},
aAG:function aAG(d){this.a=d},
aCJ:function aCJ(d){this.a=d},
aKR:function aKR(){},
aIt:function aIt(d){this.a=d},
aG8:function aG8(d){this.a=d},
aIs:function aIs(d){this.a=d},
aAH:function aAH(d){this.a=d},
eHl(d){var w,v,u=$.oY,t=(u==null?$.oY=$.HK():u).tU("[DEFAULT]"),s=new C.uA(t)
C.iY(t,$.HJ(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.e6c.W(0,w)){u=$.e6c.h(0,w)
u.toString
return u}v=new A.aAF(t,t.Yl(x.r),t.Yl(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.f8a("flutter-fire-ai","5.3.0")
$.e6c.n(0,w,v)
return v},
aAF:function aAF(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bQp:function bQp(d,e){this.a=d
this.b=e},
ehN(d){return $.ehM.bv(0,d.a.a,new A.bmC(d))},
IS:function IS(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bmC:function bmC(d){this.a=d},
bmB:function bmB(){},
b8Z:function b8Z(){},
b93:function b93(){},
b9s:function b9s(){},
b9t:function b9t(){},
eJJ(d){var w=$.b7J(),v=new A.Qh(new A.aAJ(""),d)
$.md().n(0,v,w)
v.bbS(d)
return v},
eXy(d,e,f){var w=null
switch(C.cr().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eXF(d,e){switch(C.cr().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a4w:function a4w(d){this.a=d},
Qh:function Qh(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bxP:function bxP(d){this.a=d},
bxO:function bxO(d,e){this.a=d
this.b=e},
bxQ:function bxQ(d){this.a=d},
dP6(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.k8("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.R(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.bk(v)
u=C.bh(w.h(d,1))
throw C.y(C.k8(v,w.h(d,2),u,t))}else if(!f&&w.gbF(d)&&w.h(d,0)==null)throw C.y(C.k8("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eZ(d)},
edj(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dOV(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.D(d,e)},
b5j(d){var w,v,u
if(x.j.b(d))return C.e4(J.bI(d,A.f6A(),x.X))
if(x.f.b(d)){for(w=J.ds(d),w=w.gU(w),v=0;w.t();){u=w.gC(w)
v+=(A.b5j(u.a)*31^A.b5j(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aQ(d)},
ehK(d,e){var w=new C.mh("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xk,null,x.q)
if(d==null)w.Gw(null)
else w.Gw(new A.bmt(d))},
aaJ:function aaJ(d,e){this.a=d
this.b=e},
Xn:function Xn(d,e){this.a=d
this.b=e},
cEs:function cEs(){},
aAJ:function aAJ(d){this.b=d},
bms:function bms(){},
bmt:function bmt(d){this.a=d},
c1K:function c1K(){},
c1L:function c1L(){},
JL:function JL(d){this.a=d},
epa(d){var w,v,u,t,s=C.a([],x.s)
for(w=C.V("\\s*\\S+|\\s+$",!0,!1,!1,!1).hf(0,d),w=new C.nW(w.a,w.b,w.c),v=x.lu;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.push(t)}return s},
afO:function afO(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ap0:function ap0(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.w=1
_.x=f
_.y=!1
_.b3$=g
_.b1$=h
_.bS$=i
_.b5$=j
_.c=_.a=null},
cQf:function cQf(d){this.a=d},
cQg:function cQg(d,e){this.a=d
this.b=e},
atD:function atD(){},
JO:function JO(d,e){this.a=d
this.b=e},
ahp:function ahp(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
arq:function arq(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.r=_.f=0
_.w=$
_.x=e
_.b3$=f
_.b1$=g
_.bS$=h
_.b5$=i
_.c=_.a=null},
aUT:function aUT(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cw8:function cw8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cw9:function cw9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
au0:function au0(){},
cy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.az4(l,s,v,a0,w)},
az4:function az4(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eIC(d,e,f,g,h,i,j,k,l){var w
C.xP(i,"other")
C.xP(d,"howMany")
w=D.k.aa(d)
if(w===d)d=w
switch(A.eIB(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eIB(d,e,f){var w,v,u,t,s
$.jX=e
w=$.eZD=f
$.kw=D.k.a6(e)
v=C.n(e)
u=D.b.ca(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.lg=w
t=C.ed(Math.pow(10,w))
w=D.m.a3(D.k.dr(e*t),t)
$.Hp=w
A.f_Y($.lg,w)
s=A.edh(d,A.f7C(),new A.bsD())
if($.eix==s){w=$.eiy
w.toString
return w}else{w=$.eeO().h(0,s)
$.eiy=w
$.eix=s
w.toString
return w}},
bsD:function bsD(){},
cB(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.Z9(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
Z9:function Z9(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=p
_.ay=q},
eKj(d){return A.ejF(d,new A.bA0(),null,!1,!1,null)},
eKk(d,e,f){return A.ejF(e,new A.bA1(),d,!0,!0,f)},
ejF(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.edh(a2,A.ev0(),null)
a1.toString
w=$.eeN().h(0,a1)
v=w.e
u=$.eeH()
if(a7==null)a7=w.ay
t=a6?$.eCb().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.aEg(r,a4)
else{r=new A.aEg(r,a4)
new A.bA_(w,new A.bRr(s),a5,t,a7,r).bLe()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.k.a6(Math.log(m)/$.eAX())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bzZ(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.ey(""),v.charCodeAt(0)-u)},
eKl(d){return $.eeN().W(0,d)},
ejG(d){var w
d.toString
w=Math.abs(d)
if(w<10)return 1
if(w<100)return 2
if(w<1000)return 3
if(w<1e4)return 4
if(w<1e5)return 5
if(w<1e6)return 6
if(w<1e7)return 7
if(w<1e8)return 8
if(w<1e9)return 9
if(w<1e10)return 10
if(w<1e11)return 11
if(w<1e12)return 12
if(w<1e13)return 13
if(w<1e14)return 14
if(w<1e15)return 15
if(w<1e16)return 16
if(w<1e17)return 17
if(w<1e18)return 18
return 19},
bzZ:function bzZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
_.as=!1
_.at=p
_.ax=!1
_.ay=q
_.ch=r
_.db=!1
_.dx=s
_.dy=t
_.fr=u
_.fx=v
_.fy=w
_.k1=a0
_.k2=a1
_.k4=a2},
bA0:function bA0(){},
bA1:function bA1(){},
bA2:function bA2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aEg:function aEg(d,e){var _=this
_.a=d
_.d=_.c=_.b=""
_.e=1
_.f=0
_.r=40
_.w=1
_.x=3
_.y=0
_.Q=_.z=3
_.ax=_.at=_.as=!1
_.ay=e},
bA_:function bA_(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=_.r=!1
_.x=-1
_.Q=_.z=_.y=0
_.as=-1},
bRr:function bRr(d){this.a=d
this.b=0},
eav(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
f_g(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
ebn(d){var w,v,u,t
if(d==null){if(A.etD()==null)$.eqx="en_US"
w=A.etD()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.eav(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.aw(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
edh(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.f5w(),A.f5z(),A.f5y(),A.f5x(),new A.e3N(),new A.e3O(),new A.e3P()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.f5v():f).$1(d)},
f_K(d){throw C.y(C.d4('Invalid locale "'+d+'"',null))},
ebK(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
euB(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.eav(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
f5R(d){var w,v,u,t
if(d.length<10)return d
w=A.eav(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.aw(d,w+1)
t=D.b.aw(u,A.f_g(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
e3N:function e3N(){},
e3O:function e3O(){},
e3P:function e3P(){},
eWI(){return B.dD},
f_Y(d,e){if(e===0){$.dSz=0
return}while(D.m.a3(e,10)===0){e=D.k.dr(e/10);--d}$.dSz=e},
eVm(){if($.kw===1&&$.lg===0)return B.dJ
return B.dD},
eVe(){if($.jX===1)return B.dJ
return B.dD},
eVh(){if($.kw===0||$.jX===1)return B.dJ
return B.dD},
eVi(){var w,v,u=$.jX
if(u===0)return B.Sr
if(u===1)return B.dJ
if(u===2)return B.t5
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jX,100)))return B.ke
w=J.iu(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.k.a3($.jX,100)))return B.jN
return B.dD},
eVs(){var w,v=$.jX,u=D.k.a3(v,10)
if(u===1&&D.k.a3(v,100)!==11)return B.dJ
if(u===2||u===3||u===4){w=D.k.a3(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.ke
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.k.a3(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jN
return B.dD},
eVy(){var w,v=$.jX,u=D.k.a3(v,10)
if(u===1){w=D.k.a3(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dJ
if(u===2){v=D.k.a3(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.t5
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.k.a3($.jX,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.k.a3($.jX,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.k.a3($.jX,100)))}else v=!1
if(v)return B.ke
v=$.jX
if(v!==0&&D.k.a3(v,1e6)===0)return B.jN
return B.dD},
eVA(){var w,v,u=$.lg===0
if(u){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Hp
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dJ
w=!1
if(u){u=$.kw
v=D.m.a3(u,10)
if(v===2||v===3||v===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Hp
w=D.m.a3(u,10)
if(w===2||w===3||w===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.ke
return B.dD},
eVI(){var w=$.kw
if(w===1&&$.lg===0)return B.dJ
if(w!==0&&D.m.a3(w,1e6)===0&&$.lg===0)return B.jN
return B.dD},
eWu(){var w=$.kw
if(w===1&&$.lg===0)return B.dJ
if((w===2||w===3||w===4)&&$.lg===0)return B.ke
if($.lg!==0)return B.jN
return B.dD},
eWv(){var w=$.jX
if(w===0)return B.Sr
if(w===1)return B.dJ
if(w===2)return B.t5
if(w===3)return B.ke
if(w===6)return B.jN
return B.dD},
eWw(){if($.jX!==1)if($.dSz!==0){var w=$.kw
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dJ
return B.dD},
eWW(){if($.jX===1)return B.dJ
var w=$.kw
if(w!==0&&D.m.a3(w,1e6)===0&&$.lg===0)return B.jN
return B.dD},
eVX(){var w,v,u=$.lg===0
if(u){w=$.kw
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a3($.kw,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a3($.Hp,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dJ
return B.dD},
eXh(){var w=$.kw,v=w!==0
if(!v||w===1)return B.dJ
if(v&&D.m.a3(w,1e6)===0&&$.lg===0)return B.jN
return B.dD},
eXk(){var w=$.jX
if(w===1)return B.dJ
if(w===2)return B.t5
if(w===3||w===4||w===5||w===6)return B.ke
if(w===7||w===8||w===9||w===10)return B.jN
return B.dD},
eXM(){var w,v=$.kw
if(!(v===1&&$.lg===0))w=v===0&&$.lg!==0
else w=!0
if(w)return B.dJ
if(v===2&&$.lg===0)return B.t5
return B.dD},
eXa(){var w=$.kw
if(w===0||w===1)return B.dJ
return B.dD},
eYz(){var w,v=$.dSz
if(v===0){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w)v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11
else v=!0
if(v)return B.dJ
return B.dD},
eVf(){var w=$.jX
if(w===0||w===1)return B.dJ
return B.dD},
eYS(){if(D.k.a3($.jX,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jX,100)))return B.dJ
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.k.a3($.jX,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jX,100)))return B.ke
if($.Hp!==0)return B.jN
return B.dD},
eYT(){var w,v,u=!0
if(D.k.a3($.jX,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jX,100)))u=$.lg===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a3($.Hp,100))}if(u)return B.Sr
u=$.jX
w=!0
if(!(D.k.a3(u,10)===1&&D.k.a3(u,100)!==11)){u=$.lg===2
if(u){v=$.Hp
v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a3($.Hp,10)===1
else u=w}else u=w
if(u)return B.dJ
return B.dD},
eZ2(){if($.lg===0){var w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Hp
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dJ
return B.dD},
eZ6(){var w=$.jX
if(w===1)return B.dJ
if(w===2)return B.t5
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jX,100)))return B.ke
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jX,100)))return B.jN
return B.dD},
eZy(){var w,v,u,t=$.kw,s=t===1
if(s&&$.lg===0)return B.dJ
w=$.lg===0
v=!1
if(w){u=D.m.a3(t,10)
if(u===2||u===3||u===4){v=D.m.a3(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.ke
v=!1
if(w)if(!s){s=D.m.a3(t,10)
s=s===0||s===1}else s=v
else s=v
v=!0
if(!s){if(w){s=D.m.a3(t,10)
s=s===5||s===6||s===7||s===8||s===9}else s=!1
if(!s)if(w){t=D.m.a3(t,100)
t=t===12||t===13||t===14}else t=!1
else t=v}else t=v
if(t)return B.jN
return B.dD},
eZI(){var w=$.kw,v=w!==0
if(!v||w===1)return B.dJ
if(v&&D.m.a3(w,1e6)===0&&$.lg===0)return B.jN
return B.dD},
eZ3(){var w,v,u,t,s
if($.kw===1&&$.lg===0)return B.dJ
w=!0
if($.lg===0){v=$.jX
if(v!==0)if(v!==1){u=J.iu(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.k.a3($.jX,100))}else w=!1}if(w)return B.ke
return B.dD},
f_6(){var w,v,u,t=$.lg===0
if(t){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(w)return B.dJ
w=!1
if(t){v=$.kw
u=D.m.a3(v,10)
if(u===2||u===3||u===4){w=D.m.a3(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.ke
w=!0
if(!(t&&D.m.a3($.kw,10)===0)){if(t){v=D.m.a3($.kw,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a3($.kw,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jN
return B.dD},
f_p(){var w=$.jX,v=!0
if(w!==0)if(w!==1)w=$.kw===0&&$.Hp===1
else w=v
else w=v
if(w)return B.dJ
return B.dD},
f_r(){var w,v=$.lg===0
if(v&&D.m.a3($.kw,100)===1)return B.dJ
if(v&&D.m.a3($.kw,100)===2)return B.t5
if(v){w=D.m.a3($.kw,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.ke
return B.dD},
f69(d){return $.eeO().W(0,d)},
yJ:function yJ(d,e){this.a=d
this.b=e},
aHA:function aHA(d){this.a=d},
eYw(d){return C.ei("0000-01-01T"+d)!=null},
eYb(d){return C.ei(d+"T00:00:00Z")!=null},
dYv:function dYv(){},
dYw:function dYw(){},
dYu:function dYu(){},
dYx:function dYx(){},
p5:function p5(d,e,f){this.c=d
this.a=e
this.b=f},
eiZ(d){var w,v=x.g.a(J.v(d,"prefixItems"))
if(v==null)return null
w=J.bI(v,new A.btF(),x.X)
w=C.I(w,w.$ti.i("au.E"))
return w},
e6V(d){var w=C.c6(J.v(d,"minContains"))
return w==null?null:D.k.aa(w)},
btF:function btF(){},
eKm(d){var w=J.v(d,"dependentRequired")
if(x.f.b(w))return J.mG(w,new A.bA5(),x.N,x.bF)
return null},
bA5:function bA5(){},
ju(d){return d},
bKP(d,e){var w,v,u,t=J.v(d,e)
if(t==null)return null
if(C.hH(t)){w=x.N
v=x.X
if(t)d=C.K(w,v)
else{u=x.z
d=C.a6(["not",C.K(u,u)],w,v)}return d}return x.G.a(t)},
e7F(d,e){var w=J.v(d,e)
if(x.f.b(w))return J.mG(w,new A.bKO(),x.N,x.G)
return null},
bKO:function bKO(){},
bKD:function bKD(d,e){this.c=d
this.e=e},
bKE:function bKE(){},
esB(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.R(d),k=C.bh(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cT(k,"/")&&D.b.cT(e.geZ(e),"/"+k))){w=e.ao(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dT1(m,f)
t=new A.dT0(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cw2[s])
if(r!=null&&v.b(r))for(q=J.ag(J.hJ(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c5Z[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.cuY[s])
if(v.b(n))t.$1(n)}},
bKF:function bKF(d,e){this.a=d
this.b=e},
bKH:function bKH(d){this.a=d},
bKG:function bKG(d,e,f){this.a=d
this.b=e
this.c=f},
dT1:function dT1(d,e){this.a=d
this.b=e},
dT0:function dT0(d){this.a=d},
xw(d,e,f,g,h){if(C.hH(d)){if(!d)return new A.tP(!1,new I.m4(C.a([A.kb(B.azE,"Schema is false",f)],x.d),x.Y),new A.mM(C.ar(x.N),C.ar(x.S)))
return new A.tP(!0,B.FP,new A.mM(C.ar(x.N),C.ar(x.S)))}if(x.f.b(d))return A.Fi(J.cL(d,x.N,x.X),e,f,g,h,null)
return new A.tP(!0,B.FP,new A.mM(C.ar(x.N),C.ar(x.S)))},
aHB(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bKF(new A.bKD(C.K(x.N,u),new A.bKE()),C.K(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.di("local://schema",0,null)
s=t.FN()
u.b.n(0,s,d)
u.bOy(d,s)
v=new A.ahe(d,f,t,u,B.amn,r,C.K(x.jJ,x.l7))
u=A.Fi(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Fi(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.R(c6)
if(C.bh(c5.h(c6,c2))!=null){s=C.bh(c5.h(c6,c2))
s.toString
if(D.b.cT(s,"/")){s=c9.c
s=D.b.cT(s.geZ(s),"/"+C.n(C.bh(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bh(c5.h(c6,c2))
s.toString
c4=c9.anF(c9.c.ao(s))}}s=x.G
r=C.I(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mM(C.ar(x.N),C.ar(x.S)):d1
if(C.bh(c5.h(c6,"$schema"))!=null)try{o=C.bh(c5.h(c6,"$schema"))
o.toString
v=C.di(o,0,c1)
u=c4.aL5(v)
if(u!=null){t=J.v(u,"$vocabulary")
if(x.f.b(t))c4=c4.aQt(J.cL(t,x.N,x.y))
else c4=c4.aQt(B.amn)}}catch(n){throw n}m=C.bh(c5.h(c6,c3))
if(m!=null){l=A.eMC(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Fi(k,c7,c8,c4.anF(j),r,c1)
J.ef(w,i.b)
p=p.c2(i.c)
c5=C.ca(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Fi(c5,c7,c8,c4,r,p)
J.ef(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tP(J.aq(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tP(!1,new I.m4(C.a([A.kb(B.VR,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mM(C.ar(c5),C.ar(x.S)))}g=C.bh(c5.h(c6,"$ref"))
if(g!=null){l=A.ekQ(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Fi(k,c7,c8,c4.anF(j),r,c1)
J.ef(w,i.b)
p=p.c2(i.c)
c5=C.ca(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Fi(c5,c7,c8,c4,r,p)
J.ef(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tP(J.aq(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tP(!1,new I.m4(C.a([A.kb(B.VR,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mM(C.ar(x.N),C.ar(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.xw(f,c7,c8,c4,r)
if(e.a){p=p.c2(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.xw(d,c7,c8,c4,r)
J.ef(w,a0.b)
if(a0.a)p=p.c2(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.xw(a1,c7,c8,c4,r)
J.ef(w,a2.b)
if(a2.a)p=p.c2(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dE(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.M(a3),a3=new C.ba(a3,a3.gD(a3),a6.i("ba<b7.E>")),a6=a6.i("b7.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.xw(a7,c7,c8,c4,r)
J.ef(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aWU(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dE(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.M(a3),a3=new C.ba(a3,a3.gD(a3),q.i("ba<b7.E>")),q=q.i("b7.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.xw(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.be(w,A.kb(B.JD,c1,c8))
p=p.aWU(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dE(q,x.X)
if(a4.b(q)){for(a3=C.M(q),q=new C.ba(q,q.gD(q),a3.i("ba<b7.E>")),a3=a3.i("b7.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.xw(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.be(w,A.kb(B.JE,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.c2(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.xw(b3,c7,c8,c4,r).a)J.be(w,A.kb(B.aA0,c1,c8))
if(c5.W(c6,"const")){b4=c5.h(c6,"const")
if(!$.b84().$2(c7,b4))J.be(w,A.kb(B.azL,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dE(q,x.X)
if(q!=null)if(!q.aN(q,new A.bKJ(c7)))J.be(w,A.kb(B.azT,"Value is not one of the allowed enum values",c8))
b5=A.eMF(c6,c7,c8,c4,r)
J.ef(w,b5.b)
p=p.c2(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.ar(c5)
for(s=J.de(c7),q=J.ag(s.gc4(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.I(c8,c5)
a4.push(o)
a8=A.xw(b6,s.h(c7,o),a4,c4,r)
J.ef(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.le(a4.a)
a4=p.b.le(a4.b)
p=new A.mM(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.ar(x.S)
for(c5=J.R(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.I(c8,s)
o.push(D.m.q(c0))
a8=A.xw(b8,c5.h(c7,c0),o,c4,r)
J.ef(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.le(o.a)
o=q.le(o.b)
p=new A.mM(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.tP(J.aq(c5)===0,new I.m4(c5,x.Y),p)},
eMF(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.eMG(a8,a9),a5=C.a([],x.d),a6=J.R(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.hQ(B.agH,new A.bKL(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bI(a7,new A.bKM(),x.h1).bA(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.PF)&&a4===B.EZ))if(!D.c.k(w,a4)){a6=new C.ab(w,new A.bKN(),C.a3(w).i("ab<1,c>")).a5(0," or ")
a5.push(A.kb(B.azF,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.tP(!1,new I.m4(a5,x.Y),new A.mM(C.ar(x.N),C.ar(x.S)))}}switch(a4.a){case 0:return A.eME(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.eMD(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c6(a6.h(a8,"maxLength"))
v=w==null?a1:D.k.aa(w)
w=!1
if(v!=null){C.bk(a9)
w=(a9.length===0?D.hi:new C.jU(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.kb(B.azS,"String length "+(a9.length===0?D.hi:new C.jU(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c6(a6.h(a8,"minLength"))
t=w==null?a1:D.k.aa(w)
w=!1
if(t!=null){C.bk(a9)
w=(a9.length===0?D.hi:new C.jU(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.kb(B.azR,"String length "+(a9.length===0?D.hi:new C.jU(a9)).gD(0)+a3+C.n(s),b0))
r=C.bh(a6.h(a8,"pattern"))
if(r!=null){w=C.V(r,!0,!1,!1,!1)
C.bk(a9)
if(!w.b.test(a9))a5.push(A.kb(B.azU,'String does not match pattern "'+r+'"',b0))}}q=C.bh(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.eC2().h(0,p)
if(o!=null&&!o.$1(C.bk(a9)))a5.push(A.kb(B.aA_,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.i2(a9)
n=C.c6(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.e5E(A.egV(D.k.q(a9)),A.egV(D.k.q(n)))
l=m.a
k=l.a.a3(0,m.b.a)
j=$.edq()
w=new A.pS(k,l.b).ac(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.kb(B.azZ,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c6(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.kb(B.azW,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c6(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.kb(B.azY,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c6(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.kb(B.azV,C.n(a9)+a3+C.n(s),b0))
d=C.c6(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.kb(B.azX,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.tP(a5.length===0,new I.m4(a5,x.Y),new A.mM(C.ar(x.N),C.ar(x.S)))},
eME(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mM(C.ar(a3),C.ar(x.S))
if(a8.e.h(0,y.H)===!0){w=J.R(a5)
v=C.c6(w.h(a5,"minProperties"))
u=v==null?a1:D.k.aa(v)
if(u!=null){v=J.aq(J.j0(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.kb(B.azI,"There should be at least "+C.n(t)+" properties. Only "+J.aq(J.j0(a6))+" were found",a7))
v=C.c6(w.h(a5,"maxProperties"))
s=v==null?a1:D.k.aa(v)
if(s!=null){v=J.aq(J.j0(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.kb(B.azJ,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.aq(J.j0(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dE(w,a3)
w=J.ag(w==null?D.t:w)
v=J.de(a6)
while(w.t()){q=w.gC(w)
if(!v.W(a6,q))a2.push(A.kb(B.JC,'Required property "'+q+'" is missing',a7))}p=A.eKm(a5)
if(p!=null)for(w=new C.bw(p,C.M(p).i("bw<1,2>")).gU(0);w.t();){o=w.d
q=o.a
if(v.W(a6,q))for(n=J.ag(o.b);n.t();){m=n.gC(n)
if(!v.W(a6,m))a2.push(A.kb(B.azG,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.e7F(a5,"dependentSchemas")
if(l!=null)for(w=new C.bw(l,C.M(l).i("bw<1,2>")).gU(0),v=J.de(a6);w.t();){o=w.d
if(v.W(a6,o.a)){k=A.xw(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.le(q.a)
q=a4.b.le(q.b)
a4=new A.mM(n,q)}}j=C.ar(a3)
i=A.e7F(a5,"properties")
if(i!=null)for(w=new C.bw(i,C.M(i).i("bw<1,2>")).gU(0),v=J.de(a6);w.t();){o=w.d
q=o.a
if(v.W(a6,q)){n=C.I(a7,a3)
n.push(q)
j.E(0,q)
k=A.Fi(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.le(q.a)
q=a4.b.le(q.b)
a4=new A.mM(n,q)}}h=A.e7F(a5,"patternProperties")
if(h!=null)for(w=new C.bw(h,C.M(h).i("bw<1,2>")).gU(0),v=J.de(a6);w.t();){o=w.d
g=C.V(o.a,!0,!1,!1,!1)
for(q=J.ag(v.gc4(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.I(a7,a3)
e.push(f)
j.E(0,f)
k=A.Fi(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.le(f.a)
f=a4.b.le(f.b)
a4=new A.mM(e,f)}}}d=A.bKP(a5,"propertyNames")
if(d!=null)for(w=J.ag(J.j0(a6));w.t();){k=A.Fi(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.le(v.a)
v=a4.b.le(v.b)
a4=new A.mM(q,v)}for(w=J.de(a6),v=J.ag(w.gc4(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bKP(a5,"additionalProperties")
if(a0!=null){n=C.I(a7,a3)
n.push(q)
k=A.Fi(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.kb(B.azH,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.le(n.a)
n=a4.b.le(n.b)
a4=new A.mM(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.tP(a2.length===0,new I.m4(a2,x.Y),a4)},
eMD(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.ar(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.R(a3)
v=C.c6(w.h(a3,"minItems"))
u=v==null?e:D.k.aa(v)
if(u!=null){v=J.aq(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.kb(B.azK,"List has "+J.aq(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c6(w.h(a3,"maxItems"))
s=v==null?e:D.k.aa(v)
if(s!=null){v=J.aq(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.kb(B.azM,"List has "+J.aq(a4)+" items, but must have less than "+C.n(r),a5))
if(C.jb(w.h(a3,"uniqueItems"))===!0){q=C.jG($.b84(),$.eC0(),x.X)
for(w=J.ag(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.kb(B.azN,"List contains duplicate items",a5))
break}}}p=A.bKP(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.R(a4),n=0;n<w.gD(a4);++n)if(A.xw(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.J)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.e6V(a3)!=null){a2=A.e6V(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.kb(B.azO,"Array does not contain a valid item",a5))
k=A.e6V(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.kb(B.azP,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c6(J.v(a3,"maxContains"))
j=a2==null?e:D.k.aa(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.kb(B.azQ,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.eiZ(a3)
if(i!=null){a2=J.R(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xw(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bKP(a3,"items")
if(h!=null){a2=A.eiZ(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.R(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xw(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.e4O(a1,e)
return new A.tP(a0.length===0,new I.m4(a0,x.Y),a2)},
eMG(d,e){if(x.f.b(e))return B.a5L
if(x.j.b(e))return B.a5I
if(typeof e=="string")return B.a5M
if(C.jL(e))return B.EZ
if(typeof e=="number"){if(e%1===0)return B.EZ
return B.PF}if(C.hH(e))return B.a5J
if(e==null)return B.a5K
throw C.y(C.aX("Unknown JSON type for value: "+C.n(e)))},
ekQ(d,e,f,g){var w,v,u=g.c.ao(e)
try{w=g.aL5(u)
if(w==null)return null
return new C.X(w,u)}catch(v){throw v}},
eMC(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.ekQ(d,e,D.c.gam(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aX("Pattern matching error"))
r=u.glC()
if(r.length===0||D.b.R(r,"/"))return l
if(C.bh(J.v(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.J)(f),++p){o=f[p]
if(C.bh(J.v(o,"$id"))!=null){n=A.eMB(d,r,o)
if(n!=null){m=q.b12(o)
if(m!=null)return new C.X(n,m.aYE(0,r))}}}return l},
eMB(d,e,f){var w={}
w.a=null
new A.bKI(w,C.ar(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ahe:function ahe(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bKJ:function bKJ(d){this.a=d},
bKL:function bKL(d){this.a=d},
bKM:function bKM(){},
bKK:function bKK(d){this.a=d},
bKN:function bKN(){},
bKI:function bKI(d,e,f){this.a=d
this.b=e
this.c=f},
kb(d,e,f){var w,v=C.K(x.N,x.X)
v.n(0,"error",d.b)
w=C.a(f.slice(0),C.a3(f))
v.n(0,"path",w)
if(e!=null)v.n(0,"details",e)
return v},
aL8(d){return D.c.hQ(B.c9N,new A.c0X(d))},
enp(d){return J.dE(x.j.a(J.v(d,"path")),x.N)},
aL9(d){var w,v=J.R(d)
v=C.bh(v.h(d,"details"))!=null?C.n(C.bh(v.h(d,"details"))):A.aL8(d).b
w=A.enp(d)
return v+" at path #root"+new C.ab(w,new A.c0Y(),C.M(w).i("ab<b7.E,c>")).a5(0,"")},
hu:function hu(d,e){this.a=d
this.b=e},
c0X:function c0X(d){this.a=d},
c0Y:function c0Y(){},
e4O(d,e){var w=e==null?C.ar(x.N):e
return new A.mM(w,d)},
mM:function mM(d,e){this.a=d
this.b=e},
tP:function tP(d,e,f){this.a=d
this.b=e
this.c=f},
f85(d){var w,v
if($.xA===0||$.b6c!==0)return
w=d.r
v=$.ety
if(w!==v){d.r=v
w=d.w
w===$&&C.e()
$.dUY=new A.bcd(d,w,d.x,$.dUY)}},
f84(){var w,v,u=$.dUY
$.dUY=null
while(u!=null){w=u.a
v=w.w
v===$&&C.e()
if(J.D(v,u.b))w.x=u.c
u=u.d}},
dXV(){var w,v,u,t,s,r,q,p=$.xA
if(p>1){$.xA=p-1
return}w=null
v=!1
A.f84()
while(p=$.dUZ,p!=null){u=p
$.dUZ=null
$.b6c=$.b6c+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aX2())try{u.aob()}catch(q){t=C.a2(q)
s=C.ak(q)
if(!v){w=new A.RA(t,s)
v=!0}}u=r}}$.b6c=0
$.xA=$.xA-1
if(v){p=w
p.toString
A.ed5(p)}},
De(d){var w=$.xA
if(w>0)return d.$0()
$.ety=$.esY=$.esY+1
$.xA=w+1
try{w=d.$0()
return w}finally{A.dXV()}},
RA:function RA(d,e){this.a=d
this.b=e},
A3(d,e){var w=null,v=$.dZa
$.av7=$.av7+1
return new A.a80(d,w,w,w,v-1,w,w,B.avh,w,e.i("a80<0>"))},
a80:function a80(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=4
_.w=null
_.x=!1
_.y=$
_.z=0
_.Lg$=i
_.uj$=j
_.c6N$=k
_.nH$=l
_.$ti=m},
aOh:function aOh(){},
aiY:function aiY(){},
ehm(d,e){$.av7=$.av7+1
return new A.azL(d,null,null)},
azL:function azL(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nH$=f},
bke:function bke(d,e){this.a=d
this.b=e},
aQi:function aQi(){},
aIF:function aIF(){},
aIG:function aIG(){},
e3z(){throw C.y(C.i5("Cycle detected"))},
fb2(){throw C.y(C.i5("Out-of-order effect"))},
ed5(d){throw C.y(d)},
bcd:function bcd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDm:function aDm(){},
bzu:function bzu(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
rp:function rp(){},
bFD:function bFD(d){this.a=d},
bFE:function bFE(d,e){this.a=d
this.b=e},
bFF:function bFF(d){this.a=d},
rt(d,e,f){var w=null
$.av7=$.av7+1
return new A.Fp(w,w,w,B.aOE,d,w,w,B.avh,f.i("Fp<0>"))},
Fp:function Fp(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Lg$=i
_.uj$=j
_.c6N$=k
_.$ti=l},
aoF:function aoF(){},
fbz(d,e){var w=A.ekK(d,!0)
try{w.aRW(w.bx(e))}finally{w.m()}},
eDH(d,e,f){var w,v,u,t,s,r,q,p=C.ar(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.M(f).i("bz<1>")
u=v.i("L.E")
t=p.cL(C.cs(new C.bz(f,v),u))
s=C.cs(new C.bz(f,v),u).cL(p)
if(t.gbF(t)||s.gbF(s))throw C.y(C.aX("Basic catalog "+d+": functions without an implementation "+t.q(0)+", implementations the document does not declare "+s.q(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.ax6(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dSq.k(0,v)){v=$.eeB()
v.a.set(q,B.dRW)}p.push(q)}return p},
b6O(d){var w=d.ac(0,B.bS)
return x.G.a(D.R.bw(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
xE(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.R(d,"@")?D.b.aw(d,1):d
if(w.length===0)return!1
v=$.eBR()
return v.b.test(w)},
eJA(d,e){var w
if(x.f.b(d)){w=J.v(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dRu.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
eji(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.R(d),v=0;v<6;++v){u=w.h(d,B.cjk[v])
if(s.b(u)){t=J.v(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eJx(d,e,f){var w
if(f)return d instanceof A.pE?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.Ao)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a5N))if(d instanceof A.VO){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.VO)return"INTEGRITY_ERROR"
if(d instanceof A.VP)return"STATE_ERROR"
if(d instanceof A.mH)return"EXECUTION_ERROR"
if(d instanceof A.me)return A.eJy(d,e)
return d.b},
eJy(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.ebA(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
eJz(d,e){var w
if(!B.dRb.k(0,e))return null
if(d instanceof A.me){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.VL){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
f5D(d){var w=J.v(d,"$ref")
return typeof w=="string"&&D.b.cT(w,"/$defs/DynamicBoolean")},
ebx(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.f5D(d))return A.ebw(e)
if(e==null)return e
w=J.R(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.ag(e),t=!1;m.t();){s=m.gC(m)
r=A.ebx(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.K(x.N,x.X)
for(m=J.ds(e),m=m.gU(m),w=J.R(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.ebx(n,p)
if(r==null?p!=null:r!==p)t=!0
u.n(0,J.a_(o),r)}return t?u:e}return e},
euT(d,e,f){if(d==null)return f
return J.D(d,e)},
a6V(d,e){var w=$.edm().x.h(0,d)
return new A.k4(e,d,w.b,w.c,w.d)},
f19(d,e,f,g){var w,v,u=null,t=A.egy(f,"child"),s=t==null?D.ba:g.$1(t),r=J.R(f),q=!J.D(r.h(f,"isValid"),!1)?A.eF3(f,"action"):u
switch(A.OC(r.h(f,"variant"))){case"primary":w=C.cM(s,u,q,u)
break
case"borderless":w=C.dr(s,u,u,u,q,u,u)
break
default:w=C.fv(s,u,q,u)
break}v=!J.D(r.h(f,"isValid"),!1)?u:C.eZ(A.eF7(f))
return v==null?w:C.pv(w,v)},
f1a(d,e,f,g){var w=null,v=A.egy(f,"child")
return C.t3(new C.B(D.dT,v==null?w:g.$1(v),w),w,w,w,w)},
f1b(d,e,f,g){return A.etY(D.C,f)},
f1c(d,e,f,g){return A.OC(J.v(f,"axis"))==="vertical"?B.c2Z:N.MI},
f1d(d,e,f,g){return A.etY(D.a9,f)},
OC(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.eF2(v)
break A}if(C.hH(v)){w=C.n(v)
break A}w=null
break A}return w},
eF5(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
eF4(d){var w,v=d instanceof A.m0?d.a:d
A:{if(C.hH(v)){w=v
break A}w=A.aLa(v)
break A}return w},
eF2(d){var w
if(C.jL(d))return C.n(d)
if(d===0)return"0"
w=D.k.q(d)
return D.b.cT(w,".0")?D.b.Z(w,0,w.length-2):w},
eF3(d,e){var w,v=J.v(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
egy(d,e){var w,v=J.v(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
eF6(d,e){var w,v=J.v(d,e)
A:{if(x.j.b(v)){w=J.fr(v,x.jn)
w=C.I(w,w.$ti.i("L.E"))
w.$flags=1
w=w
break A}w=B.ad6
break A}return w},
eF7(d){var w,v=J.v(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fr(v,x.N)
w=C.I(w,w.$ti.i("L.E"))
w.$flags=1
w=w
break A}w=D.t
break A}return w},
fbq(d,e){var w,v,u=C.jV(e),t=u==null,s=t?null:u.geZ(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dSd.k(0,s))return null
w=d.ao(s)
v=C.K(x.N,x.z)
t=t?null:u.gja()
if(t!=null)v.v(0,t)
v.n(0,"janela","1")
return w.uS(0,v)},
eb9(d){var w=0,v=C.m(x.y),u,t
var $async$eb9=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=A.fbq(C.GE(),d)
if(t==null){u=!1
w=1
break}u=C.jf(t,D.ei,null)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$eb9,v)},
fao(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.D(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.R(w)
u=v.h(w,"speechConfig")
t=x.f
s=t.b(u)
r=s?J.v(u,"voiceConfig"):null
q=t.b(r)?J.v(r,"prebuiltVoiceConfig"):null
p=v.h(w,"thinkingConfig")
o=d.h(0,"realtimeInputConfig")
n=d.h(0,"contextWindowCompression")
m=d.h(0,"systemInstruction")
l=x.j
return l.b(v.h(w,k))&&J.lk(l.a(v.h(w,k)),"AUDIO")&&s&&J.D(J.v(u,"languageCode"),"pt-BR")&&t.b(q)&&J.D(J.v(q,"voiceName"),"Charon")&&t.b(p)&&J.D(J.v(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.D(J.v(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b7E(){var w=0,v=C.m(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b7E=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bH.ib(D.bH,C.ecJ(),x.B),$async$b7E)
case 7:C.cw("chat_juridico")
w=8
return C.b(AS.NG(),$async$b7E)
case 8:r=e
q=r.a
p=r.b
u=new C.anh(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dFb
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b7E,v)},
ec_(){var w=0,v=C.m(x.R),u
var $async$ec_=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u=D.cz
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$ec_,v)},
f8a(d,e){var w,v,u,t,s
if($.erV)return
try{t=b.G
w=C.b52(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.b52(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.aCN(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.aCN(t,"setItem",u,e,x.X)
C.aCN(w,"registerVersion",d,e,x.X)}$.erV=!0}}catch(s){}},
dXj(d,e){C.ebE(d,e,"firebase_app_check")},
etD(){var w=C.bh($.bc.h(0,B.dXB))
return w==null?$.eqx:w},
ewE(d){var w,v=$.o_
$.o_=null
try{w=d.$0()
return w}finally{$.o_=v}}},B,Ax,Ay,Az,W,AA,A3,AB,A4,AC,AD,A5,AE,A6,AF,A7,AG,AH,AI,A8,I,AJ,H,AK,AL,A9,AM,Aa,AN,Ab,AO,AP,Ac,X,AQ,AR,AS,AT,AU,Y,Z,Ad,AV,AW,R,AX,AY,Ae,AZ,Af,B_,B0,B1,B2,B3,B4,B5,B6,K,B7
J=c[1]
C=c[0]
D=c[2]
L=c[990]
S=c[864]
T=c[790]
F=c[138]
E=c[987]
Ag=c[956]
Ah=c[750]
M=c[890]
Ai=c[299]
Aj=c[428]
Ak=c[439]
U=c[794]
Al=c[430]
Am=c[589]
An=c[899]
Ao=c[995]
Ap=c[171]
Aq=c[292]
Ar=c[465]
As=c[563]
At=c[169]
A_=c[993]
O=c[764]
Au=c[705]
Av=c[637]
Aw=c[963]
A0=c[988]
P=c[747]
A1=c[396]
V=c[957]
G=c[715]
N=c[966]
A2=c[994]
Q=c[312]
A=a.updateHolder(c[33],A)
B=c[986]
Ax=c[337]
Ay=c[646]
Az=c[670]
W=c[991]
AA=c[546]
A3=c[308]
AB=c[675]
A4=c[461]
AC=c[587]
AD=c[286]
A5=c[822]
AE=c[590]
A6=c[826]
AF=c[446]
A7=c[345]
AG=c[491]
AH=c[438]
AI=c[942]
A8=c[853]
I=c[116]
AJ=c[992]
H=c[252]
AK=c[795]
AL=c[671]
A9=c[311]
AM=c[497]
Aa=c[310]
AN=c[287]
Ab=c[309]
AO=c[490]
AP=c[679]
Ac=c[800]
X=c[284]
AQ=c[936]
AR=c[219]
AS=c[28]
AT=c[253]
AU=c[642]
Y=c[90]
Z=c[636]
Ad=c[376]
AV=c[187]
AW=c[674]
R=c[595]
AX=c[668]
AY=c[272]
Ae=c[645]
AZ=c[387]
Af=c[460]
B_=c[424]
B0=c[860]
B1=c[892]
B2=c[523]
B3=c[205]
B4=c[225]
B5=c[989]
B6=c[214]
K=c[420]
B7=c[996]
A.n8.prototype={
nc(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tR(t,v)
return new A.n8(t===0?!1:w,v,t)},
brO(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vS()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tR(w,u)
return new A.n8(r===0?!1:s,u,r)},
bs1(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vS()
w=o-d
if(w<=0)return p.a?$.ee_():$.vS()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tR(w,u)
q=new A.n8(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.an(0,$.VC())
return q},
p7(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d4("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ag(e,16)
if(D.m.a3(e,16)===0)return r.brO(v)
u=w+v+1
t=new Uint16Array(u)
A.enN(r.b,w,e,t)
w=r.a
s=A.tR(u,t)
return new A.n8(s===0?!1:w,t,s)},
Z7(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d4("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ag(e,16)
u=D.m.a3(e,16)
if(u===0)return n.bs1(v)
t=w-v
if(t<=0)return n.a?$.ee_():$.vS()
s=n.b
r=new Uint16Array(t)
A.eRg(s,w,e,r)
w=n.a
q=A.tR(t,r)
p=new A.n8(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.p7(1,u)-1)!==0)return p.an(0,$.VC())
for(o=0;o<v;++o)if(s[o]!==0)return p.an(0,$.VC())}return p},
ac(d,e){var w,v=this.a
if(v===e.a){w=A.c4l(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
aeA(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.aeA(t,e)
if(s===0)return $.vS()
if(r===0)return t.a===e?t:t.nc(0)
w=s+1
v=new Uint16Array(w)
A.eRc(t.b,s,d.b,r,v)
u=A.tR(w,v)
return new A.n8(u===0?!1:e,v,u)},
ZM(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vS()
w=d.c
if(w===0)return t.a===e?t:t.nc(0)
v=new Uint16Array(s)
A.aMQ(t.b,s,d.b,w,v)
u=A.tR(s,v)
return new A.n8(u===0?!1:e,v,u)},
ak(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.aeA(e,v)
if(A.c4l(u.b,t,e.b,w)>=0)return u.ZM(e,v)
return e.ZM(u,!v)},
an(d,e){var w,v,u=this,t=u.c
if(t===0)return e.nc(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.aeA(e,v)
if(A.c4l(u.b,t,e.b,w)>=0)return u.ZM(e,v)
return e.ZM(u,!v)},
aY(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vS()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.enO(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tR(w,t)
return new A.n8(q===0?!1:r,t,q)},
aCA(d){var w,v,u,t
if(this.c<d.c)return $.vS()
this.aCB(d)
w=$.e8D.c0()-$.ai0.c0()
v=A.e8F($.e8C.c0(),$.ai0.c0(),$.e8D.c0(),w)
u=A.tR(w,v)
t=new A.n8(!1,v,u)
return this.a!==d.a&&u>0?t.nc(0):t},
aKB(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aCB(d)
w=A.e8F($.e8C.c0(),0,$.ai0.c0(),$.ai0.c0())
v=A.tR($.ai0.c0(),w)
u=new A.n8(!1,w,v)
if($.e8E.c0()>0)u=u.Z7(0,$.e8E.c0())
return t.a&&u.c>0?u.nc(0):u},
aCB(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.enK&&d.c===$.enM&&g.b===$.enJ&&d.b===$.enL)return
w=d.b
v=d.c
u=16-D.m.gE9(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.enI(w,v,u,t)
r=new Uint16Array(f+5)
q=A.enI(g.b,f,u,r)}else{r=A.e8F(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.e8G(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.c4l(r,q,n,m)>=0){k&2&&C.bt(r)
r[q]=1
A.aMQ(r,l,n,m,r)}else{k&2&&C.bt(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aMQ(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.eRd(p,r,i);--o
A.enO(h,j,0,r,o,s)
if(r[i]<h){m=A.e8G(j,s,o,n)
A.aMQ(r,l,n,m,r)
while(--h,r[i]<h)A.aMQ(r,l,n,m,r)}--i}$.enJ=g.b
$.enK=f
$.enL=w
$.enM=v
$.e8C.b=r
$.e8D.b=l
$.ai0.b=s
$.e8E.b=u},
gG(d){var w,v,u,t=new A.c4m(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.c4n().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.n8&&this.ac(0,e)===0},
gE9(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gE9(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a3(d,e){var w
if(e.c===0)throw C.y(B.KT)
w=this.aKB(e)
if(w.a)w=e.a?w.an(0,e):w.ak(0,e)
return w},
aXR(d){var w,v
if(d<0)throw C.y(C.d4("Exponent must not be negative: "+d,null))
if(d===0)return $.VC()
w=$.VC()
for(v=this;d!==0;){if((d&1)===1)w=w.aY(0,v)
d=D.m.ic(d,1)
if(d!==0)v=v.aY(0,v)}return w},
gc9V(){var w,v
if(this.c<=3)return!0
w=this.aa(0)
if(!isFinite(w))return!1
v=this.ac(0,A.a1T(w))
return v===0},
aa(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
FY(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gE9(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.ic(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.c4o(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.c4p(w)
if(J.D(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.o2(D.bn.gcS(w)).getFloat64(0,!0)},
q(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.q(-r.b[0])
return D.m.q(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.nc(0):r
while(v.c>1){u=$.edZ()
if(u.c===0)C.az(B.KT)
t=v.aKB(u).q(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aCA(u)}w.push(D.m.q(v.b[0]))
if(q)w.push("-")
return new C.e0(w,x.hF).hz(0)},
$ifm:1}
A.bsg.prototype={}
A.bsf.prototype={}
A.a6X.prototype={}
A.Wl.prototype={
ql(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.avO()
if(v<0||v>w)C.az(C.fL(v,0,w,q,q))
if(t.a1m(d,v)!=null)return new A.a6X(r.b)
s=D.b.aw(d,r.b).toLowerCase()
if(!D.b.R("</a2ui-json>",s)){v=$.eA5()
v=v.b.test(s)}else v=!0
if(v)return new A.a6X(q)}++r.b}return new A.a6X(q)}}
A.bih.prototype={}
A.big.prototype={}
A.dKO.prototype={}
A.cJo.prototype={
aTC(d){var w,v=this
v.zr()
w=v.bE6(!1)
v.zr()
if(v.e<v.f)v.qJ("unexpected text after the JSON value")
return w},
a2O(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.IG()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bHZ()
if(u==="[")return o.bhK()
if(u==='"')return o.aNF(!1,e)
if(u==="-"||A.eYc(u))return o.bHX()
for(t=0;t<3;++t){s=B.crf[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.ee(w,r,v)){o.e=s
return q}}o.qJ("unexpected character '"+u+"'")},
bE6(d){return this.a2O(d,!1)},
aIn(d){return this.aB0(new A.cJq(this,d),x.G)},
bHZ(){return this.aIn(null)},
aB0(d,e){var w=d.$0()
return w},
bNW(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.K(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.zr()
p=m.e
if(p>=s){m.IG()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qJ("expected a key")
v=m.aNF(!1,!m.w)
m.zr()
if(m.e>=s)m.IG()
if(t[m.e]!==":")m.qJ("expected ':' after key '"+C.n(v)+"'");++m.e
m.zr()
if(!m.w)if(!(r&&J.D(v,"value"))){p=q&&J.D(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.ayl(J.D(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aIn(v)
else p=m.a2O(!1,B.dRM.k(0,v)&&!m.w)
J.bp(w,v,p)}finally{if(u)m.w=!1}m.zr()
p=m.e
if(p>=s){m.IG()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qJ("expected ',' or '}'")}},
ayl(d,e){return this.aB0(new A.cJp(this,e,d),x.W)},
bhK(){return this.ayl(!1,!1)},
bNV(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cJr(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.zr()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qJ("expected ',' or ']'")}o.zr()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a2O(!1,d)}catch(p){if(C.a2(p) instanceof A.dKO)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a2O(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bBX(d){this.IG()
this.r=!0
return d},
bBW(d){return this.bBX(d,x.z)},
aNF(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.ey("")
for(w=q.f,v=q.a;p<w;){u=v[p]
if(u==='"'){q.e=p+1
p=o.a
return p.charCodeAt(0)==0?p:p}if(u!=="\\"){if(e)t=u==="\r"||u==="\n"
else t=!1
if(t){++p
q.e=p
continue}o.a+=u;++p
q.e=p
continue}t=p+1
if(t>=w){q.e=w
break}s=v[t]
A:{if('"'===s||"\\"===s||"/"===s){o.a+=s
break A}if("b"===s){o.a+="\b"
break A}if("f"===s){o.a+="\f"
break A}if("n"===s){o.a+="\n"
break A}if("r"===s){o.a+="\r"
break A}if("t"===s){o.a+="\t"
break A}if("u"===s){t=p+6
if(t>w){q.e=w
p=w
continue}r=C.b8(D.b.Z(v,p+2,t),16)
if(r==null)q.qJ("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.ezz()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.ff(r)
o.a+=p
q.e+=4
break A}q.qJ("invalid escape '\\"+s+"'")}p=q.e+=2}q.IG()},
bHX(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.dm("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.b8(t,null)
if(s==null)s=C.v5(t)
if(s!=null){p=$.eBb()
p=!p.b.test(t)}else p=!0
if(p)r.qJ("invalid number '"+t+"'")
if(!isFinite(s))r.qJ("number '"+t+"' is out of range")
return s},
zr(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.dm(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
IG(){this.qJ("unexpected end of the JSON text")},
qJ(d){return C.az(C.eM("Invalid JSON: "+d,this.a,this.e))}}
A.bxz.prototype={}
A.bii.prototype={
chF(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eZ($.eC7().E1(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.fbm(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cT(o,"`")){n=C.V("`+$",!0,!1,!1,!1)
o=C.a5(o,n,"")}n=D.b.p(o)
m=$.e4h()
n=C.h7(n,m,"",0)
l=$.e4n()
k=D.b.p(C.h7(n,l,"",0))
n=$.e4u().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.Gv(k))
s=p+s[0].length
j=new A.Wl(s,s).ql(d).a
if(j==null){s=D.b.p(D.b.aw(d,s))
s=C.h7(s,m,"",0)
k=D.b.p(C.h7(s,l,"",0))
s=n.test(k)?"":k
p=$.avL()
i.push(new A.Kb(D.b.p(C.a5(s,p,"")),!1))
return i}s=D.b.p(D.b.Z(d,s,j))
s=C.h7(s,m,"",0)
k=D.b.p(C.h7(s,l,"",0))
s=n.test(k)?"":k
p=$.avL()
i.push(new A.Kb(D.b.p(C.a5(s,p,"")),!0))
s=$.avO()
if(j<0||j>w)C.az(C.fL(j,0,w,null,null))
s=s.a1m(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.esF(i,D.b.aw(d,v))
return i},
c1q(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.ebt(d),k=$.avL(),j=D.b.p(C.a5(l,k,""))
if(J.aq(j)===0)throw C.y(A.ef8("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.f83(j)}catch(u){l=C.a2(u)
if(x.lW.b(l)){v=l
throw C.y(A.ef8("The direct JSON block is not JSON: "+J.VJ(v)+" at offset "+C.n(J.eeX(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.az(A.l1("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.auU(l)
o.d!==$&&C.aW()
t=o.d=new A.bxz(l)}l=C.a([],x.k)
k=J.ag(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.az(A.cT("A direct JSON payload must be a list of message objects, got "+J.bb(p).q(0)+".",n,"VALIDATION_FAILED",B.aO,n,n,n))
l.push(D.c.gdm(A.eD5(C.a([p],s),r).a))}return l},
gu0(){return this.a}}
A.bij.prototype={
atC(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.l1("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.auU(k)
v=A.eD6(w)
u=A.b6O(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pN(k[r].gCf())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eZH(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.R.bo(v,l)],x.s)
n=J.v(p,"$defs")
if(x.f.b(n)&&J.c5(n))o.push("### Common Types Schema:\n"+D.R.bo(p,l))
m=w.ac(0,B.bS)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.f_f(o)},
Y2(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=A.pN(s[p].gCf())
w.toString
w=C.a(["### Catalog Schema:\n"+D.R.bo(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a5(v,"\n\n"))}return D.c.a5(t,"\n\n")},
atD(){return this.Y2(null)},
Y3(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bI(w[t],A.f7P(),u)
s=C.I(s,s.$ti.i("au.E"))
r=new C.ey("")
q=new C.aT7("  ",0,r,[],C.b6P())
q.xy(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a5(p,"\n\n")},
atE(){return this.Y3(null)},
gu0(){return this.a}}
A.blB.prototype={}
A.bBs.prototype={
cdH(d,e,f){var w,v,u={}
u.a=null
w=new A.bBt(this,!0,d,new A.bBu(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.m()}}}
A.bQR.prototype={}
A.Fc.prototype={}
A.R3.prototype={}
A.Gv.prototype={$iR3:1}
A.Kb.prototype={}
A.a5L.prototype={}
A.In.prototype={
gchx(){var w,v=this,u=$.eBP()
C.ho(v)
w=u.a.get(v)
if(w==null){w=D.c.bZ(B.cAw,v.a,new A.bex())
u.n(0,v,w)
u=w}else u=w
return u}}
A.b8f.prototype={
bti(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b8g(),j=C.ar(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.auU(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.h2(B.cAv,0,x.lj),v=J.ag(w.a),w=w.b,s=new C.fP(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.X(w+q,v.gC(v)):C.az(C.df())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aN(0,new A.b8i(r,k))){j=C.ar(x.N)
for(w=J.ag(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cT(j.a===1?"Example turn "+(m+1)+" is written in "+j.gdm(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a5(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aO,l,l,l))}}return t}}
A.b8o.prototype={
bbv(d,e,f,g){var w,v,u,t,s,r=this
r.bN6(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.J)(w),++t)A.fbz(u,w[t])
if(s!==0)r.f=A.esS(r.e.c)},
bPw(d){return this.d},
bN6(d){return}}
A.bF0.prototype={
atC(){return""},
Y2(d){return""},
atD(){return this.Y2(null)},
Y3(d){return""},
atE(){return this.Y3(null)}}
A.aea.prototype={
bx(d){var w,v,u,t,s,r,q,p,o,n=J.kA(d)
if(n.length===0)return C.a([],x.s)
for(w=C.h2(n,0,x.i),v=J.ag(w.a),w=w.b,u=new C.fP(v,w);u.t();){t=u.c
t=t>=0?new C.X(w+t,v.gC(v)):C.az(C.df())
s=t.a
r=null
q=t.b
r=q
p=s
this.bnp(r,p)}o=C.ar(x.N)
this.bvi(new A.bJ9(this,n,o))
w=C.I(o,o.$ti.c)
return w},
aRW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cs(d,x.N),f=C.I(g,C.M(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.J)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.e()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.e9E(new A.bJa(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gU(k)
while(k.t()){j=k.gC(k)
if(q.W(0,j)&&!m.k(0,j))l.push(j)}D.c.el(l)
if(l.length!==0)throw C.y(A.Dw("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aO,h,h,h))
A.eW0(p,w,n)}i.aWP(new C.W(f,new A.bJb(i),C.a3(f).i("W<1>")))},
aWP(d){var w,v,u
for(w=C.cs(d,x.N),w=C.ce(w,w.r,C.M(w).c),v=w.$ti.c;w.t();){u=w.d
this.aE3(u==null?v.a(u):u)}},
m(){if(!this.f){var w=this.e
w===$&&C.e()
w.a.m()}this.aCx()},
bvj(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bQ7(s)
throw v}finally{if(--u.at===0){D.c.a9(t)
u.aCx()}}if(u.at===0)u.bQH()
return w},
bvi(d){return this.bvj(d,x.z)},
bQH(){var w,v=this.r
if(v.length===0)return
w=C.I(v,x.m4)
D.c.a9(v)
v=this.e
v===$&&C.e()
v.ceH(w)},
aAp(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.e()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cT("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aO,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aEW(q):r
w=new A.bIO(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.e()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a4d(C.a([new A.pR(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.e()
p.a.a8d(q)}},
bn9(d){return this.aAp(d,!1)},
bi_(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.e()
w=w.a.a.h(0,v)==null&&this.ayr(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bQ7(d){var w
for(w=this.Q;w.length>d;)A.esy(w.pop())},
oj(d){if(this.at>0)this.Q.push(d)},
aMu(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.oj(new A.bJ4(w,d))}else{v.H(0,d)
w.oj(new A.bJ5(w,d))}},
aMx(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.oj(new A.bJ6(v,d))}else{w.H(0,d)
v.oj(new A.bJ7(v,d))}},
bHC(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.I(a5,C.M(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.K(x.N,x.c1)
w.n(0,a4,v)
a1.oj(new A.bJ_(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.d2(v),s=0;s<a3.length;a3.length===u||(0,C.J)(a3),++s){r=a3[s]
if(!t.W(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.e()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.K(u,x.S)
n=p==null
if(!n){m=C.ar(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.J)(w),++s){r=w[s]
if(k.W(0,r))m.E(0,r)}if(m.a!==0)for(u=C.h2(new C.bz(k,C.M(k).i("bz<1>")),0,u),l=J.ag(u.a),u=u.b,k=new C.fP(l,u);k.t();){j=k.c
j=j>=0?new C.X(u+j,l.gC(l)):C.az(C.df())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.n(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.J)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.n(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a4C(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.e()
t.n(v,r,new C.aY1([d,l.a(A.a4C(a0.cu())),k,e,j]))}}a1.oj(new A.bJ0(w,v))},
bHD(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.ar(x.N)
s.n(0,d,r)
t.oj(new A.bJ1(t,d))}s=C.a([],x.s)
for(w=C.ce(e,e.r,C.M(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.oj(new A.bJ2(r,s))},
aE3(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.oj(new A.bIY(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.oj(new A.bIZ(v,d,w))},
SO(d){var w,v=this,u=v.at>0?v.bWC(d):null
try{v.a4d(C.a([d],x.k))}catch(w){if(u!=null)A.esy(u)
throw w}if(u!=null)v.oj(u)},
a4d(d){return A.e9E(new A.bJ3(this,d))},
bWC(d){var w,v,u,t,s=this.e
s===$&&C.e()
w=s.a
s={}
s.a=null
v=d instanceof A.pR
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bJ8(s,w)}if(d instanceof A.CL)return this.bor(d)
if(d instanceof A.Mk)return this.bqh(d)
return null},
bor(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.ar(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.J)(s),++n){m=s[n]
l=J.v(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.eMm(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bN
else{h=A.a4C(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.e()
j=j.cu()}u.push(new A.aOf(l,k,i,h,q.a(A.a4C(j))))}}if(u.length===0)return a1
s=v.y
g=C.K(a3,x.S)
if(t.a!==0)for(a3=C.h2(new C.bz(o,C.M(o).i("bz<1>")),0,a3),r=J.ag(a3.a),a3=a3.b,q=new C.fP(r,a3);q.t();){p=q.c
p=p>=0?new C.X(a3+p,r.gC(r)):C.az(C.df())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.n(0,e,a0)
if(g.a===t.a)break}return new A.bIU(this,a2,u,g,new A.bK9(s))},
bqh(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eZA(a3==null?"/":a3)
u=w.z.h_(0,"/")
if(v.length===0)return new A.bIV(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eW2(s,o)
m=a0
l=q.b=n.a
k=n.b
q.a=k
m=k
j=m
m=l
l=!1
if(m)if(r<v.length-1)l=a3.b(j)||t.b(j)
if(l)continue
i=D.c.dZ(v,0,r)
h=t.b(s)?J.aq(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.h2(J.j0(s),0,x.N),t=J.ag(a3.a),a3=a3.b,p=new C.fP(t,a3);p.t();){m=p.c
m=m>=0?new C.X(a3+m,t.gC(t)):C.az(C.df())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bIW(q,this,a2,i,o,h)}return a0},
bqO(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.e()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.eCl(q,u)
if(t!=null)q.e.m5(u)}else t=null
v=t
try{r.a4d(C.a([d],x.k))}catch(s){if(v!=null)w.anQ(v)
throw s}if(v==null)return
r.as.E(0,v)
r.oj(new A.bIX(r,w,v))},
aCx(){var w,v,u,t
for(w=this.as,v=C.ce(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).m()}w.a9(0)},
bhz(d,e){var w,v=this,u=d[e],t=A.dSB(u)
if(t==null){w=u instanceof A.AI
if(w&&v.f){v.bn9(u)
w=v.r
w.push(u)
v.oj(D.c.gcfV(w))}else if(w&&v.bi_(u,d,e))v.aAp(u,!0)
else v.SO(u)
return null}w=u instanceof A.B1
if(!w)v.bHC(t,A.eqc(u))
A:{if(u instanceof A.pR){v.bnb(u)
v.SO(u)
v.aMx(t,!1)
break A}if(w){v.bqO(u)
v.aMu(t,!1)
v.aMx(t,!0)
v.aE3(t)
return t}w=v.e
w===$&&C.e()
w=w.a.a.h(0,t)==null&&v.ayr(t,d,e)
if(w){v.bhZ(t,d,e)
break A}v.SO(u)}v.bHD(t,A.eqc(u))
return t},
bnb(d){var w=null,v=d.c
if(v==null||D.c.aN(this.a,new A.bIQ(v)))return
throw C.y(A.cT("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.e2(this.a,new A.bIR(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
ayr(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a3(e).c
if(C.bX(e,0,C.cv(f,"count",x.S),w).aN(0,new A.bIN(d)))return!1
for(w=C.bX(e,f+1,null,w),v=w.$ti,w=new C.ba(w,w.gD(0),v.i("ba<au.E>")),v=v.i("au.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dSB(u)!==d)continue
if(u instanceof A.pR)return!1
if(u instanceof A.B1)break}return!0},
bhZ(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.f_D(a0,a1,a2),f=A.eWe(g),e=j.aEW(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cG(0,m.gjE(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gN(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.J)(d),++o){v=new A.pR(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.ef(u,g)
j.a4d(u)}catch(l){m=C.a2(l)
if(m instanceof A.me){t=m
J.be(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.e()
u=u.a
k=u.a5B(0,a0)
if(k!=null){k.m()
u.e.m5(a0)}}j.SO(v)
j.SO(h)
j.aMu(a0,!0)
return}throw C.y(J.eH(w))},
aEW(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cT("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aO,s,s,s))},
bnp(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.d0x.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cT("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.e2(0,new A.bIS(),x.N).a5(0," or ")+".",w,v,B.aO,w,w,w))
if(d instanceof A.pR){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cT("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aO,w,w,w))
if(d instanceof A.CL&&d.c.length===0)throw C.y(A.cT("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aO,w,w,w))}}
A.aOf.prototype={}
A.ax6.prototype={
a8P(d,e){return this.ax.$2(d,e)}}
A.lp.prototype={
gbJ(d){return this.a}}
A.xL.prototype={
P(){return"A2uiReturnType."+this.b}}
A.awa.prototype={
P(){return"AllowedCallers."+this.b}}
A.lW.prototype={
gbJ(d){return this.a}}
A.jn.prototype={}
A.iq.prototype={
gKE(){var w,v=this,u=v.ch
if(u===$){w=A.b6O(v.f)
v.ch!==$&&C.aW()
v.ch=w
u=w}return u},
gasj(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.K(x.N,x.G)
for(v=s.x,v=v.gc3(v),v=v.gU(v);v.t();){u=v.gC(v)
w.n(0,u.a,s.Ij(u.b).a)}v=s.gacS()
t=A.eF8(w,s.gKE(),v)
s.CW!==$&&C.aW()
s.CW=t
r=t}return r},
gcgy(){var w,v,u=x.z
u=C.K(u,u)
for(w=this.x,w=w.gc3(w),w=w.gU(w);w.t();){v=w.gC(w)
u.n(0,v.a,this.Ij(v.b).a)}return C.kn(u,x.N,x.G)},
cgx(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.Ij(v).a
break A}if(v==null)break A}return w},
a86(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Ij(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
aqL(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Ij(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
Ij(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.buU(d.a,d.b)
w.n(0,d,v)
w=v}else w=v
return w},
buU(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gCf(),b8=a9.gtp(),b9=A.eEu(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.beB(c4,b7,u,C.ar(s),b8,!1,t)
r=x.X
q=C.K(s,r)
p=C.ar(s)
o=J.R(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.l1("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.J)(u),++g){f=u[g]
e=J.R(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.l1("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.bk(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.de(a1)
if(J.jh(a0.gc4(a1),new A.beF()))throw C.y(A.l1("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mL(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.ag(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.beB(c4,b7,a4,C.ar(s),b8,!0,b0)
v=C.K(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.J)(a4),++g){a5=J.v(a4[g],b4)
if(j.b(a5))for(k=J.fr(J.j0(a5),s),k=k.gU(k);k.t();){i=k.gC(k)
if(q.W(0,i))v.n(0,i,q.h(0,i))}}C.bh(n)
a6=m?h:n
m=C.dZ(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cR(v,new A.beG(m))
p.kf(m)
m=$.b7G()
C.ho(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.K(s,r)
for(o=o.gc3(c4),o=o.gU(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dRs.k(0,k))m.n(0,k,l.b)}if(a6!=null)m.n(0,b1,a6)
o=C.K(s,r)
for(l=v.$ti.i("bw<1,2>"),k=new C.bw(v,l).gU(0),j=a9.at;k.t();){a8=k.d
o.n(0,a8.a,A.axS(A.b74(A.axS(A.e5h(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.n(0,b4,o)
if(p.a!==0){o=C.I(p,p.$ti.c)
D.c.el(o)
m.n(0,b5,o)}if(t.length!==0)m.n(0,"allOf",t)
r=C.K(s,r)
for(v=new C.bw(v,l).gU(0);v.t();){a8=v.d
r.n(0,a8.a,A.axS(A.beJ(a8.b,b7),j,!1,a7,!1))}return new A.aRf(m,r,C.aIA(w,s),c1)},
gacS(){var w=this.cy
return w==null?this.cy=this.bkg():w},
gtp(){var w=this.f.ac(0,B.bS)
return w>=0},
gCf(){var w,v=this,u=v.db
if(u===$){w=v.bjI()
v.db!==$&&C.aW()
v.db=w
u=w}return u},
aJ(){var w=A.pN(this.gCf())
w.toString
return x.G.a(w)},
bjI(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.gtp()
w=x.N
v=x.X
u=C.K(w,v)
for(t=l.at,s=J.de(t),r=s.gc3(t),r=r.gU(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ac(0,B.bS)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.n(0,o,A.pN(p.b))}r=l.x
u.n(0,"anyComponent",A.eEr(r.gc4(r)))
if(s.W(t,k))u.n(0,k,A.pN(s.h(t,k)))
t=l.y
t=t.gbF(t)||l.gtp()
if(t){t=l.y
u.n(0,k,A.eEt(t.gc4(t)))}t=C.K(w,v)
t.n(0,"$schema",l.b)
t.n(0,"$id",l.c)
s=l.r
if(s!=null)t.n(0,"protocolVersion",s)
t.n(0,"title",l.d)
t.n(0,"description",l.e)
t.n(0,"catalogId",l.a)
t.n(0,"instructions",l.w)
s=C.K(w,v)
for(r=r.gc3(r),r=r.gU(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.afe(o.b.b)
o.toString
p.a(o)
m=C.uS(null,null,w,v)
m.v(0,o)
s.n(0,n,m)}t.n(0,"components",s)
s=l.y
r=s.gbF(s)
if(r){w=C.K(w,v)
for(v=s.gc3(s),v=v.gU(v);v.t();){s=v.gC(v)
r=s.a
w.n(0,r,l.bvm(r,s.b))}t.n(0,"functions",w)}w=u.a
if(w!==0)t.n(0,"$defs",u)
for(w=J.ds(l.ax),w=w.gU(w);w.t();){v=w.gC(w)
u=q.ac(0,B.bS)
if(!(u>=0&&B.dSg.k(0,v.a)))t.n(0,v.a,A.pN(v.b))}return t},
bvm(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.gtp()?"@call":"call"
o.gtp()
w=e.c
v=$.b7G()
C.ho(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eS(w,"$defs")?o.afe(A.beJ(w,C.a6(["$defs",o.at],x.N,x.X))):o.afe(w)
v=C.a([k],x.s)
if(A.eg9(w,o.at))v.push("args")
if(o.gtp()){t=x.N
s=x.X
r=C.K(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
q=e.b
r.n(0,"returnType",q===B.ov?"void":q.b)
r.v(0,A.e5e(e))
r.n(0,n,C.a6([k,C.a6(["const",d],t,s),"args",u],t,s))
r.n(0,l,v)
return r}t=x.N
s=x.X
r=C.K(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
r.v(0,A.e5e(e))
q=C.a6(["const",d],t,s)
p=e.b
r.n(0,n,C.a6([k,q,"args",u,"returnType",C.a6(["const",p===B.ov?"void":p.b],t,s)],t,s))
r.n(0,l,v)
r.n(0,"unevaluatedProperties",!1)
return r},
afe(d){var w
if(x.f.b(d)){w=$.b7G()
C.ho(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.an2(d):this.aOU(d)},
an2(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.an2(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.Ai()
C.ho(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.v(d,p)=="string"){w=J.R(d)
v=w.h(d,p)
v.toString
C.bk(v)
u=A.axR(v,this.at,null)
t=C.K(x.N,x.X)
t.n(0,"$ref",v)
for(w=w.gc3(d),w=w.gU(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.A7.k(0,r))q=!v||!A.axQ(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.n(0,C.bk(r),A.pN(s.b))}}return t}w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),this.an2(t.b))}return w},
aOV(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.aOU(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.R(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.K(x.N,x.X)
t=D.b.ca(u,"#")
w.n(0,"$ref",t===-1?u:"common_types.json"+D.b.aw(u,t))
for(v=v.gc3(d),v=v.gU(v);v.t();){s=v.gC(v)
r=s.a
if(B.A7.k(0,r)){r.toString
w.n(0,C.bk(r),A.pN(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.axR(q,this.at,null)
w=C.K(x.N,x.X)
w.n(0,"$ref",q)
for(v=v.gc3(d),v=v.gU(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.A7.k(0,o))n=!s||!A.axQ(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.n(0,C.bk(o),A.pN(r.b))}}return w}}v=C.K(x.N,x.X)
for(s=J.ds(d),s=s.gU(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.bk(o)
r=r.b
v.n(0,o,this.aOV(r,w&&o==="properties"))}return v},
aOU(d){return this.aOV(d,!1)},
bkg(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.K(h,g)
for(w=j.x,v=w.gc3(w),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
f.n(0,t,j.bSt(t,u.b))}v=C.K(h,g)
for(u=j.y,t=u.gc3(u),t=t.gU(t);t.t();){s=t.gC(t)
r=s.a
v.n(0,r,j.bSv(r,s.b))}t=C.K(h,g)
j.gtp()
s=x.hq
r=C.a([],s)
for(w=J.ag(w.gc4(w));w.t();)r.push(C.a6(["$ref","#/components/"+w.gC(w)],h,h))
t.n(0,"anyComponent",C.a6(["oneOf",r,"discriminator",C.a6(["propertyName","component"],h,h)],h,x.K))
if(u.gbF(u)){w=C.a([],s)
for(u=J.ag(u.gc4(u));u.t();)w.push(C.a6(["$ref","#/functions/"+u.gC(u)],h,h))
t.n(0,i,C.a6(["oneOf",w],h,x.l_))}w=J.v(j.gKE(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gYH()
p=j.at
u=J.de(p)
s=J.de(w)
do{o=t.a
n=C.ar(h)
A.a7y(f,n)
A.a7y(v,n)
A.a7y(t,n)
for(r=C.ce(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.W(0,l))continue
if(s.W(w,l))t.n(0,l,A.pN(s.h(w,l)))
else if(u.W(p,l)&&!B.aua.k(0,l)){k=A.pN(A.beJ(u.h(p,l),j.gCf()))
j.aL9(k)
t.n(0,l,k)}}}while(t.a>o)
if(A.eEx(t)&&!t.W(0,i))t.n(0,i,C.a6(["not",C.K(h,g)],h,g))
h=C.K(h,g)
h.n(0,"$schema",y.l)
if(q!=null)h.n(0,"protocolVersion",q)
h.n(0,"catalogId",j.a)
h.n(0,"instructions",j.w)
h.n(0,"components",f)
if(v.a!==0)h.n(0,"functions",v)
h.n(0,"$defs",t)
return h},
bSv(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.gtp()?"@call":"call",i=e.c,h=A.pN(A.beJ(i,q.gCf()))
q.aL9(h)
if(x.G.b(h)&&J.D(J.v(h,p),o)){w=J.d2(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.n(h,n,u==null?!1:u)}w=[j]
if(A.eg9(i,q.at))w.push("args")
if(q.gtp()){i=x.N
u=x.X
t=C.K(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=e.b
t.n(0,"returnType",s===B.ov?"void":s.b)
t.v(0,A.e5e(e))
t.n(0,l,C.a6([j,C.a6(["const",d],i,u),"args",h],i,u))
t.n(0,k,w)
return t}i=x.N
u=x.X
t=C.K(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=C.a6(["const",d],i,u)
r=e.b
t.n(0,l,C.a6([j,s,"args",h,"returnType",C.a6(["const",r===B.ov?"void":r.b],i,u)],i,u))
t.n(0,k,w)
t.n(0,n,!1)
return t},
bSt(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.Ij(e),i=j.a,h=$.b7G(),g=e.b
C.ho(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pN(j.b)
h.toString
x.G.a(h)
o.a4N(h,!0,w)
g=J.d2(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.K(g,v)
o.ajo(u,"ComponentId")
t=J.R(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.K(g,v)
r.n(0,"id",u)
r.n(0,n,C.a6(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.ag(q==null?D.kU:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.K(g,v)
g.n(0,"type","object")
if(t.W(i,k))g.n(0,k,t.h(i,k))
g.n(0,"properties",r)
g.n(0,l,h)
h=s==null
if(!h||!o.gtp())g.n(0,m,h?!1:s)
return g},
a4N(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.ag(d);w.t();)q.bPL(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.R(d)
if(typeof v.h(d,p)=="string"){u=C.bk(v.h(d,p))
v.cR(d,new A.beO())
w=A.e5f(u)
q.ajo(d,w==null?D.c.gam(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.Ai()
C.ho(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.bk(v.h(d,o))
v.cR(d,new A.beP(A.axR(u,q.at,null)))
v.n(d,"$ref",u)
return}s=A.e5f(v.h(d,"$ref"))
if(s!=null){v=J.v(q.gKE(),"$defs")
v.toString
v=J.eS(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ajo(d,s)}for(v=J.ds(d),v=v.gU(v);v.t();){t=v.gC(v)
r=t.b
q.a4N(r,w&&J.D(t.a,"properties"),f)}}},
aL9(d){return this.a4N(d,!1,!1)},
bPL(d,e){return this.a4N(d,!1,e)},
ajo(d,e){var w,v,u="description",t=J.d2(d)
t.n(d,"$ref","#/$defs/"+e)
if(t.W(d,u)||D.b.k(e,"/"))return
w=J.v(this.gKE(),"$defs")
w.toString
v=J.v(x.G.a(w),e)
if(x.f.b(v)&&typeof J.v(v,u)=="string")t.n(d,u,J.v(v,u))},
bqM(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.R(q)
if(p.gae(q))return q
w=new A.beE(r)
v=r.x
u=r.y
t=w.$3(v.geD(v),u.geD(u),r.z)
s=w.$3(d,e,f)
u=C.K(x.N,x.X)
for(q=p.gc3(q),q=q.gU(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.n(0,v,p.b)}return u},
bOp(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.ar(x.N),i=C.I(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.R(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.R(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.R(o,"#/"))n=o
else{m=D.b.R(o,u)
n=m?D.b.aw(o,t):null}if(n!=null&&D.b.R(n,"#/$defs/")){m=D.c.gN(D.b.aw(n,8).split("/"))
m=C.a5(m,"~1","/")
l=C.a5(m,"~0","~")
if(j.E(0,l)&&r.W(s,l))i.push(r.h(s,l))}}D.c.v(i,p.geD(q))}}return j}}
A.aRf.prototype={}
A.ccI.prototype={}
A.bgX.prototype={
aJ(){var w=this.b?"@path":"path"
return C.a6([w,this.a],x.N,x.z)}}
A.Pv.prototype={
che(d){var w=this,v=d==null?w.e:d,u=C.K(x.N,x.z),t=v?"@call":"call"
u.n(0,t,w.a)
u.n(0,"args",w.b)
if(!v){t=w.c
u.n(0,"returnType",t===B.ov?"void":t.b)}if(v&&w.d!=null)u.n(0,"catalogId",w.d)
return u},
aJ(){return this.che(null)},
$0(){return this.a.$0()},
$1(d){return this.a.$1(d)},
$2(d,e){return this.a.$2(d,e)},
$3$4(d,e,f,g,h,i,j){return this.a.$3$4(d,e,f,g,h,i,j)},
$1$2$onError(d,e,f){return this.a.$1$2$onError(d,e,f)},
$4(d,e,f,g){return this.a.$4(d,e,f,g)},
$3(d,e,f){return this.a.$3(d,e,f)},
$1$4(d,e,f,g,h){return this.a.$1$4(d,e,f,g,h)},
$5(d,e,f,g,h){return this.a.$5(d,e,f,g,h)},
$2$5(d,e,f,g,h,i,j){return this.a.$2$5(d,e,f,g,h,i,j)},
$3$6(d,e,f,g,h,i,j,k,l){return this.a.$3$6(d,e,f,g,h,i,j,k,l)},
$2$4(d,e,f,g,h,i){return this.a.$2$4(d,e,f,g,h,i)},
$4$cancelOnError$onDone$onError(d,e,f,g){return this.a.$4$cancelOnError$onDone$onError(d,e,f,g)},
$1$growable(d){return this.a.$1$growable(d)},
$1$highContrast(d){return this.a.$1$highContrast(d)},
$1$accessibilityFeatures(d){return this.a.$1$accessibilityFeatures(d)},
$2$disableAnimations$reduceMotion(d,e){return this.a.$2$disableAnimations$reduceMotion(d,e)},
$1$platformBrightness(d){return this.a.$1$platformBrightness(d)},
$1$1(d,e){return this.a.$1$1(d,e)},
$1$locales(d){return this.a.$1$locales(d)},
$1$paragraphSpacingOverride(d){return this.a.$1$paragraphSpacingOverride(d)},
$1$wordSpacingOverride(d){return this.a.$1$wordSpacingOverride(d)},
$1$letterSpacingOverride(d){return this.a.$1$letterSpacingOverride(d)},
$1$lineHeightScaleFactorOverride(d){return this.a.$1$lineHeightScaleFactorOverride(d)},
$1$textScaleFactor(d){return this.a.$1$textScaleFactor(d)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){return this.a.$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r)},
$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){return this.a.$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5)},
$1$accessibleNavigation(d){return this.a.$1$accessibleNavigation(d)},
$1$semanticsEnabled(d){return this.a.$1$semanticsEnabled(d)},
$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i){return this.a.$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i)},
$3$data$details$event(d,e,f){return this.a.$3$data$details$event(d,e,f)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$style(d){return this.a.$1$style(d)},
$2$priority$scheduler(d,e){return this.a.$2$priority$scheduler(d,e)},
$1$allowPlatformDefault(d){return this.a.$1$allowPlatformDefault(d)},
$2$position(d,e){return this.a.$2$position(d,e)},
$1$debugBuildRoot(d){return this.a.$1$debugBuildRoot(d)},
$2$aspect(d,e){return this.a.$2$aspect(d,e)},
$2$arguments(d,e){return this.a.$2$arguments(d,e)},
$3$imperativeRemoval$isReplaced(d,e,f){return this.a.$3$imperativeRemoval$isReplaced(d,e,f)},
$3$forgottenChildren(d,e,f){return this.a.$3$forgottenChildren(d,e,f)},
$2$after(d,e){return this.a.$2$after(d,e)},
$2$bottom$top(d,e){return this.a.$2$bottom$top(d,e)},
$2$left$right(d,e){return this.a.$2$left$right(d,e)},
$1$padding(d){return this.a.$1$padding(d)},
$2$hitTest$paintTransform(d,e){return this.a.$2$hitTest$paintTransform(d,e)},
$3$crossAxisPosition$mainAxisPosition(d,e,f){return this.a.$3$crossAxisPosition$mainAxisPosition(d,e,f)},
$2$hitTest$paintOffset(d,e){return this.a.$2$hitTest$paintOffset(d,e)},
$2$primaryTextTheme$textTheme(d,e){return this.a.$2$primaryTextTheme$textTheme(d,e)},
$1$brightness(d){return this.a.$1$brightness(d)},
$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return this.a.$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4)},
$1$isLiveRegion(d){return this.a.$1$isLiveRegion(d)},
$1$namesRoute(d){return this.a.$1$namesRoute(d)},
$1$scopesRoute(d){return this.a.$1$scopesRoute(d)},
$1$isImage(d){return this.a.$1$isImage(d)},
$1$isHidden(d){return this.a.$1$isHidden(d)},
$1$isInMutuallyExclusiveGroup(d){return this.a.$1$isInMutuallyExclusiveGroup(d)},
$1$isAccessibilityFocusBlocked(d){return this.a.$1$isAccessibilityFocusBlocked(d)},
$1$isFocused(d){return this.a.$1$isFocused(d)},
$1$isReadOnly(d){return this.a.$1$isReadOnly(d)},
$1$isHeader(d){return this.a.$1$isHeader(d)},
$1$isSlider(d){return this.a.$1$isSlider(d)},
$1$isLink(d){return this.a.$1$isLink(d)},
$1$isExpanded(d){return this.a.$1$isExpanded(d)},
$1$isButton(d){return this.a.$1$isButton(d)},
$1$isSelected(d){return this.a.$1$isSelected(d)},
$1$isToggled(d){return this.a.$1$isToggled(d)},
$1$isChecked(d){return this.a.$1$isChecked(d)},
$1$isEnabled(d){return this.a.$1$isEnabled(d)},
$1$range(d){return this.a.$1$range(d)},
$4$boxHeightStyle$boxWidthStyle(d,e,f,g){return this.a.$4$boxHeightStyle$boxWidthStyle(d,e,f,g)},
$1$scheme(d){return this.a.$1$scheme(d)},
$1$0(d){return this.a.$1$0(d)},
$3$dimensions$textScaler(d,e,f){return this.a.$3$dimensions$textScaler(d,e,f)},
$1$defaultBlurTileMode(d){return this.a.$1$defaultBlurTileMode(d)},
$3$boxHeightStyle(d,e,f){return this.a.$3$boxHeightStyle(d,e,f)},
$3$includePlaceholders$includeSemanticsLabels(d,e,f){return this.a.$3$includePlaceholders$includeSemanticsLabels(d,e,f)},
$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l){return this.a.$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l)},
$3$bodyColor$decorationColor$displayColor(d,e,f){return this.a.$3$bodyColor$decorationColor$displayColor(d,e,f)},
$1$fontFamily(d){return this.a.$1$fontFamily(d)},
$1$fontFamilyFallback(d){return this.a.$1$fontFamilyFallback(d)},
$2$maxScaleFactor$minScaleFactor(d,e){return this.a.$2$maxScaleFactor$minScaleFactor(d,e)},
$4$boldText$padding$textScaler$viewPadding(d,e,f,g){return this.a.$4$boldText$padding$textScaler$viewPadding(d,e,f,g)},
$1$alpha(d){return this.a.$1$alpha(d)},
$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$minimum(d){return this.a.$1$minimum(d)},
$3$textDirection(d,e,f){return this.a.$3$textDirection(d,e,f)},
$1$playing(d){return this.a.$1$playing(d)},
$2$updatePosition$updateTime(d,e){return this.a.$2$updatePosition$updateTime(d,e)},
$2$playCompleter(d,e){return this.a.$2$playCompleter(d,e)},
$2$0(d,e){return this.a.$2$0(d,e)},
$1$2(d,e,f){return this.a.$1$2(d,e,f)},
$3$code$details$message(d,e,f){return this.a.$3$code$details$message(d,e,f)},
$2$code$message(d,e){return this.a.$2$code$message(d,e)},
$3$onDone$onError(d,e,f){return this.a.$3$onDone$onError(d,e,f)},
$1$playbackEvent(d){return this.a.$1$playbackEvent(d)},
$2$sequence$shuffleIndices(d,e){return this.a.$2$sequence$shuffleIndices(d,e)},
$1$initialIndex(d){return this.a.$1$initialIndex(d)},
$3$replace$state(d,e,f){return this.a.$3$replace$state(d,e,f)},
$2$params(d,e){return this.a.$2$params(d,e)},
$3$onAction$onChange(d,e,f){return this.a.$3$onAction$onChange(d,e,f)},
$2$composingBaseOffset$composingExtentOffset(d,e){return this.a.$2$composingBaseOffset$composingExtentOffset(d,e)},
$2$baseOffset$extentOffset(d,e){return this.a.$2$baseOffset$extentOffset(d,e)},
$1$end(d){return this.a.$1$end(d)},
$1$text(d){return this.a.$1$text(d)},
$1$line(d){return this.a.$1$line(d)},
$2$color(d,e){return this.a.$2$color(d,e)},
$2$withDrive(d,e){return this.a.$2$withDrive(d,e)},
$2$1(d,e,f){return this.a.$2$1(d,e,f)},
$1$pathSegments(d){return this.a.$1$pathSegments(d)},
$2$processingState$updatePosition(d,e){return this.a.$2$processingState$updatePosition(d,e)},
$2$onDone(d,e){return this.a.$2$onDone(d,e)},
$2$onError(d,e){return this.a.$2$onError(d,e)},
$3$cancelOnError$onDone(d,e,f){return this.a.$3$cancelOnError$onDone(d,e,f)},
$1$loopMode(d){return this.a.$1$loopMode(d)},
$1$shuffleModeEnabled(d){return this.a.$1$shuffleModeEnabled(d)},
$2$force(d,e){return this.a.$2$force(d,e)},
$1$currentIndex(d){return this.a.$1$currentIndex(d)},
$2$padding$viewPadding(d,e){return this.a.$2$padding$viewPadding(d,e)},
$2$cabecalho(d,e){return this.a.$2$cabecalho(d,e)},
$5$pesoBase$tamanho(d,e,f,g,h){return this.a.$5$pesoBase$tamanho(d,e,f,g,h)},
$4$italico(d,e,f,g){return this.a.$4$italico(d,e,f,g)},
$4$destaque(d,e,f,g){return this.a.$4$destaque(d,e,f,g)},
$3$cancel$down$reason(d,e,f){return this.a.$3$cancel$down$reason(d,e,f)},
$1$move(d){return this.a.$1$move(d)},
$2$down$up(d,e){return this.a.$2$down$up(d,e)},
$1$down(d){return this.a.$1$down(d)},
$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i){return this.a.$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i)},
$3$debugReport(d,e,f){return this.a.$3$debugReport(d,e,f)},
$1$color(d){return this.a.$1$color(d)},
$2$tamanho(d,e){return this.a.$2$tamanho(d,e)},
$2$reversed(d,e){return this.a.$2$reversed(d,e)},
$2$reverse(d,e){return this.a.$2$reverse(d,e)},
$2$textDirection(d,e){return this.a.$2$textDirection(d,e)},
$1$iconColor(d){return this.a.$1$iconColor(d)},
$2$maxWidth$minWidth(d,e){return this.a.$2$maxWidth$minWidth(d,e)},
$2$maxHeight$minHeight(d,e){return this.a.$2$maxHeight$minHeight(d,e)},
$1$iconTheme(d){return this.a.$1$iconTheme(d)},
$1$side(d){return this.a.$1$side(d)},
$4$borderRadius$circularity$eccentricity$side(d,e,f,g){return this.a.$4$borderRadius$circularity$eccentricity$side(d,e,f,g)},
$1$colorSpace(d){return this.a.$1$colorSpace(d)},
$5$alpha$blue$colorSpace$green$red(d,e,f,g,h){return this.a.$5$alpha$blue$colorSpace$green$red(d,e,f,g,h)},
$1$textTheme(d){return this.a.$1$textTheme(d)},
$2$minHeight$minWidth(d,e){return this.a.$2$minHeight$minWidth(d,e)},
$2$color$size(d,e){return this.a.$2$color$size(d,e)},
$1$findFirstFocus(d){return this.a.$1$findFirstFocus(d)},
$1$task(d){return this.a.$1$task(d)},
$1$oldWidget(d){return this.a.$1$oldWidget(d)},
$1$selection(d){return this.a.$1$selection(d)},
$1$rect(d){return this.a.$1$rect(d)},
$4$curve$descendant$duration$rect(d,e,f,g){return this.a.$4$curve$descendant$duration$rect(d,e,f,g)},
$3$rect(d,e,f){return this.a.$3$rect(d,e,f)},
$2$cause$from(d,e){return this.a.$2$cause$from(d,e)},
$1$composing(d){return this.a.$1$composing(d)},
$2$ignoreCurrentFocus(d,e){return this.a.$2$ignoreCurrentFocus(d,e)},
$3$alignmentPolicy$forward(d,e,f){return this.a.$3$alignmentPolicy$forward(d,e,f)},
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){return this.a.$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h)},
$1$affinity(d){return this.a.$1$affinity(d)},
$3$context$style$withComposing(d,e,f){return this.a.$3$context$style$withComposing(d,e,f)},
$5$baseline$baselineOffset(d,e,f,g,h){return this.a.$5$baseline$baselineOffset(d,e,f,g,h)},
$2$above(d,e){return this.a.$2$above(d,e)},
$2$below(d,e){return this.a.$2$below(d,e)},
$1$bottom(d){return this.a.$1$bottom(d)},
$3$curve$duration$rect(d,e,f){return this.a.$3$curve$duration$rect(d,e,f)},
$2$affinity$extentOffset(d,e){return this.a.$2$affinity$extentOffset(d,e)},
$2$overscroll$scrollbars(d,e){return this.a.$2$overscroll$scrollbars(d,e)},
$1$isTextField(d){return this.a.$1$isTextField(d)},
$1$isMultiline(d){return this.a.$1$isMultiline(d)},
$1$isObscured(d){return this.a.$1$isObscured(d)},
$1$spellCheckService(d){return this.a.$1$spellCheckService(d)},
$2$composing$selection(d,e){return this.a.$2$composing$selection(d,e)},
$1$extentOffset(d){return this.a.$1$extentOffset(d)},
$1$boldText(d){return this.a.$1$boldText(d)},
$1$fontWeight(d){return this.a.$1$fontWeight(d)},
$2$grande(d,e){return this.a.$2$grande(d,e)},
$2$ordem(d,e){return this.a.$2$ordem(d,e)},
$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g){return this.a.$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g)},
$3$icone$onPressed$tooltip(d,e,f){return this.a.$3$icone$onPressed$tooltip(d,e,f)},
$1$maxScaleFactor(d){return this.a.$1$maxScaleFactor(d)},
$3$padding$viewInsets$viewPadding(d,e,f){return this.a.$3$padding$viewInsets$viewPadding(d,e,f)},
$3$isDiscrete$parentBox$sliderTheme(d,e,f){return this.a.$3$isDiscrete$parentBox$sliderTheme(d,e,f)},
$1$maxWidth(d){return this.a.$1$maxWidth(d)},
$2$onTimeout(d,e){return this.a.$2$onTimeout(d,e)},
$3$3$body$method$url(d,e,f,g,h,i){return this.a.$3$3$body$method$url(d,e,f,g,h,i)},
$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l){return this.a.$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l)},
$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k){return this.a.$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k)},
$1$app(d){return this.a.$1$app(d)},
$1$remoteConfigValues(d){return this.a.$1$remoteConfigValues(d)},
$3$boldText$disableAnimations$textScaler(d,e,f){return this.a.$3$boldText$disableAnimations$textScaler(d,e,f)},
$1$baseUrl(d){return this.a.$1$baseUrl(d)},
$2$test(d,e){return this.a.$2$test(d,e)},
$3$context$exception$stack(d,e,f){return this.a.$3$context$exception$stack(d,e,f)},
$2$defaultColor(d,e){return this.a.$2$defaultColor(d,e)},
$2$child$context(d,e){return this.a.$2$child$context(d,e)},
$1$queryParameters(d){return this.a.$1$queryParameters(d)},
$1$url(d){return this.a.$1$url(d)},
$2$headers$method(d,e){return this.a.$2$headers$method(d,e)},
$1$height(d){return this.a.$1$height(d)},
$1$borderSide(d){return this.a.$1$borderSide(d)},
$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){return this.a.$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5)},
$2$enabled$hintMaxLines(d,e){return this.a.$2$enabled$hintMaxLines(d,e)},
$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g){return this.a.$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g)},
$2$counterText$semanticCounterText(d,e){return this.a.$2$counterText$semanticCounterText(d,e)},
$3$1$headers(d,e,f,g){return this.a.$3$1$headers(d,e,f,g)},
$3$2$headers$url(d,e,f,g,h){return this.a.$3$2$headers$url(d,e,f,g,h)},
$2$exception$stack(d,e){return this.a.$2$exception$stack(d,e)},
$2$getTargetSize(d,e){return this.a.$2$getTargetSize(d,e)},
$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g){return this.a.$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g)},
$4$initialIndex$initialPosition$preload(d,e,f,g){return this.a.$4$initialIndex$initialPosition$preload(d,e,f,g)},
$2$ascending(d,e){return this.a.$2$ascending(d,e)},
$3$2$count$method(d,e,f,g,h){return this.a.$3$2$count$method(d,e,f,g,h)},
$3$2$headers$maybeSingle(d,e,f,g,h){return this.a.$3$2$headers$maybeSingle(d,e,f,g,h)},
$3$2$method$url(d,e,f,g,h){return this.a.$3$2$method$url(d,e,f,g,h)},
$1$textScaler(d){return this.a.$1$textScaler(d)},
$1$scrollbars(d){return this.a.$1$scrollbars(d)},
$2$value(d,e){return this.a.$2$value(d,e)},
$1$details(d){return this.a.$1$details(d)},
$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n)},
$1$context(d){return this.a.$1$context(d)},
$2$color$fontSize(d,e){return this.a.$2$color$fontSize(d,e)},
$1$withDelay(d){return this.a.$1$withDelay(d)},
$1$selectable(d){return this.a.$1$selectable(d)},
$1$inherit(d){return this.a.$1$inherit(d)},
$2$initialRestore(d,e){return this.a.$2$initialRestore(d,e)},
$1$hasImplicitScrolling(d){return this.a.$1$hasImplicitScrolling(d)},
$4$axis$rect(d,e,f,g){return this.a.$4$axis$rect(d,e,f,g)},
$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j){return this.a.$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j)},
$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$1$floatingActionButtonScale(d){return this.a.$1$floatingActionButtonScale(d)},
$1$removeBottom(d){return this.a.$1$removeBottom(d)},
$3$foregroundColor$iconSize$overlayColor(d,e,f){return this.a.$3$foregroundColor$iconSize$overlayColor(d,e,f)},
$2$body(d,e){return this.a.$2$body(d,e)},
$8$aoEnviar$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j,k){return this.a.$8$aoEnviar$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j,k)},
$10$aoEnviar$autofill$certo$controller$erro$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k,l,m){return this.a.$10$aoEnviar$autofill$certo$controller$erro$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k,l,m)},
$8$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k){return this.a.$8$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k)},
$8$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure(d,e,f,g,h,i,j,k){return this.a.$8$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure(d,e,f,g,h,i,j,k)},
$7$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j){return this.a.$7$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j)},
$9$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k,l){return this.a.$9$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k,l)},
$2$headers(d,e){return this.a.$2$headers(d,e)},
$3$body$headers(d,e,f){return this.a.$3$body$headers(d,e,f)},
$2$signOutReason(d,e){return this.a.$2$signOutReason(d,e)},
$1$compacto(d){return this.a.$1$compacto(d)},
$1$foregroundColor(d){return this.a.$1$foregroundColor(d)},
$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g){return this.a.$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g)},
$2$localeId$options(d,e){return this.a.$2$localeId$options(d,e)},
$2$debugLogging$options(d,e){return this.a.$2$debugLogging$options(d,e)},
$3$color$defaultColor$disabledColor(d,e,f){return this.a.$3$color$defaultColor$disabledColor(d,e,f)},
$3$backgroundColor$color$defaultColor(d,e,f){return this.a.$3$backgroundColor$color$defaultColor(d,e,f)},
$3$color$defaultColor$selectedColor(d,e,f){return this.a.$3$color$defaultColor$selectedColor(d,e,f)},
$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m){return this.a.$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m)},
$2$onConflict(d,e){return this.a.$2$onConflict(d,e)},
$2$anotacao$tags(d,e){return this.a.$2$anotacao$tags(d,e)},
$2$newRoute$oldRoute(d,e){return this.a.$2$newRoute$oldRoute(d,e)},
$1$5(d,e,f,g,h,i){return this.a.$1$5(d,e,f,g,h,i)},
$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g){return this.a.$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g)},
$2$isClosing(d,e){return this.a.$2$isClosing(d,e)},
$1$reversed(d){return this.a.$1$reversed(d)},
$2$imperativeRemoval(d,e){return this.a.$2$imperativeRemoval(d,e)},
$2$viewInsets$viewPadding(d,e){return this.a.$2$viewInsets$viewPadding(d,e)},
$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j)},
$4$opcoes$selecionados$titulo$unica(d,e,f,g){return this.a.$4$opcoes$selecionados$titulo$unica(d,e,f,g)},
$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i){return this.a.$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i)},
$3$area$materia$segmento(d,e,f){return this.a.$3$area$materia$segmento(d,e,f)},
$1$materia(d){return this.a.$1$materia(d)},
$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i){return this.a.$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i)},
$1$aoAtualizar(d){return this.a.$1$aoAtualizar(d)},
$2$rotulo(d,e){return this.a.$2$rotulo(d,e)},
$6(d,e,f,g,h,i){return this.a.$6(d,e,f,g,h,i)},
$3$error$errorText$hintText(d,e,f){return this.a.$3$error$errorText$hintText(d,e,f)},
$3$enabled$suffixIcon$suffixIconConstraints(d,e,f){return this.a.$3$enabled$suffixIcon$suffixIconConstraints(d,e,f)},
$1$fillColor(d){return this.a.$1$fillColor(d)},
$4$overscroll$physics$platform$scrollbars(d,e,f,g){return this.a.$4$overscroll$physics$platform$scrollbars(d,e,f,g)},
$1$acertou(d){return this.a.$1$acertou(d)},
$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j)},
$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k){return this.a.$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k)},
$3$backgroundColor$foregroundColor$overlayColor(d,e,f){return this.a.$3$backgroundColor$foregroundColor$overlayColor(d,e,f)},
$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h){return this.a.$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h)},
$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g){return this.a.$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g)},
$4$cor(d,e,f,g){return this.a.$4$cor(d,e,f,g)},
$3$body$headers$method(d,e,f){return this.a.$3$body$headers$method(d,e,f)},
$1$borderRadius(d){return this.a.$1$borderRadius(d)},
$1$hour(d){return this.a.$1$hour(d)},
$2$color$height(d,e){return this.a.$2$color$height(d,e)},
$2$fillColor$hintText(d,e){return this.a.$2$fillColor$hintText(d,e)},
$1$errorText(d){return this.a.$1$errorText(d)},
$1$minute(d){return this.a.$1$minute(d)},
$6$animation$controller$max$min$target$tween(d,e,f,g,h,i){return this.a.$6$animation$controller$max$min$target$tween(d,e,f,g,h,i)},
$2$orElse(d,e){return this.a.$2$orElse(d,e)},
$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i){return this.a.$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i)},
$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n)},
$1$isTakingPicture(d){return this.a.$1$isTakingPicture(d)},
$2$imageFormatGroup(d,e){return this.a.$2$imageFormatGroup(d,e)},
$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j){return this.a.$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j)},
$1$errorDescription(d){return this.a.$1$errorDescription(d)},
$1$deviceOrientation(d){return this.a.$1$deviceOrientation(d)},
$3$composing$selection$text(d,e,f){return this.a.$3$composing$selection$text(d,e,f)},
$4$color$fontFamily$fontSize$fontWeight(d,e,f,g){return this.a.$4$color$fontFamily$fontSize$fontWeight(d,e,f,g)},
$2$fontSize$fontWeight(d,e){return this.a.$2$fontSize$fontWeight(d,e)},
$3$color$fontSize$fontWeight(d,e,f){return this.a.$3$color$fontSize$fontWeight(d,e,f)},
$1$fontStyle(d){return this.a.$1$fontStyle(d)},
$2$color$decoration(d,e){return this.a.$2$color$decoration(d,e)},
$1$decoration(d){return this.a.$1$decoration(d)},
$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h){return this.a.$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h)},
$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h){return this.a.$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h)},
$2$fontFeatures$fontWeight(d,e){return this.a.$2$fontFeatures$fontWeight(d,e)},
$2$fontFeatures$height(d,e){return this.a.$2$fontFeatures$height(d,e)},
$1$fontFeatures(d){return this.a.$1$fontFeatures(d)},
$3$1$count(d,e,f,g){return this.a.$3$1$count(d,e,f,g)},
$4$metodo$ocorridoEm$plano(d,e,f,g){return this.a.$4$metodo$ocorridoEm$plano(d,e,f,g)},
$1$2$params(d,e,f){return this.a.$1$2$params(d,e,f)},
$6$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i){return this.a.$6$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i)},
$7$autofill$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j){return this.a.$7$autofill$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j)},
$6$autofill$controller$maiusculas$placeholder$rotulo$validador(d,e,f,g,h,i){return this.a.$6$autofill$controller$maiusculas$placeholder$rotulo$validador(d,e,f,g,h,i)},
$8$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j,k){return this.a.$8$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j,k)},
$4$controller$placeholder$rotulo$validador(d,e,f,g){return this.a.$4$controller$placeholder$rotulo$validador(d,e,f,g)},
$3$colunas$construir$total(d,e,f){return this.a.$3$colunas$construir$total(d,e,f)},
$5$rotulo(d,e,f,g,h){return this.a.$5$rotulo(d,e,f,g,h)},
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.a.$5$maoDireitaX$maoDireitaY(d,e,f,g,h)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i)},
$4$partido(d,e,f,g){return this.a.$4$partido(d,e,f,g)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i)},
$5$borda(d,e,f,g,h){return this.a.$5$borda(d,e,f,g,h)},
$6$cor$sentada$triste(d,e,f,g,h,i){return this.a.$6$cor$sentada$triste(d,e,f,g,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.a.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.a.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k)},
$6$cor$largura(d,e,f,g,h,i){return this.a.$6$cor$largura(d,e,f,g,h,i)},
$1$loadError(d){return this.a.$1$loadError(d)},
$1$videoId(d){return this.a.$1$videoId(d)},
$1$isFullScreen(d){return this.a.$1$isFullScreen(d)},
$1$isReady(d){return this.a.$1$isReady(d)},
$3$author$title$videoId(d,e,f){return this.a.$3$author$title$videoId(d,e,f)},
$1$duration(d){return this.a.$1$duration(d)},
$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h){return this.a.$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h)},
$1$playbackRate(d){return this.a.$1$playbackRate(d)},
$1$playbackQuality(d){return this.a.$1$playbackQuality(d)},
$1$error(d){return this.a.$1$error(d)},
$1$isAutoplayBlocked(d){return this.a.$1$isAutoplayBlocked(d)},
$3$isMuted$metaData$volume(d,e,f){return this.a.$3$isMuted$metaData$volume(d,e,f)},
$3$callOptions$name$parameters(d,e,f){return this.a.$3$callOptions$name$parameters(d,e,f)},
$2$app$webOptions(d,e){return this.a.$2$app$webOptions(d,e)},
$2$backgroundColor$foregroundColor(d,e){return this.a.$2$backgroundColor$foregroundColor(d,e)},
$4$color$fontSize$height$letterSpacing(d,e,f,g){return this.a.$4$color$fontSize$height$letterSpacing(d,e,f,g)},
$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h){return this.a.$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h)},
$1$admin(d){return this.a.$1$admin(d)},
$4$callback$event$schema$table(d,e,f,g){return this.a.$4$callback$event$schema$table(d,e,f,g)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$2$color$fontFeatures(d,e){return this.a.$2$color$fontFeatures(d,e)},
$5$corIcone$estrela(d,e,f,g,h){return this.a.$5$corIcone$estrela(d,e,f,g,h)},
$5$corIcone$subtitulo(d,e,f,g,h){return this.a.$5$corIcone$subtitulo(d,e,f,g,h)},
$4$perigo(d,e,f,g){return this.a.$4$perigo(d,e,f,g)},
$2$result(d,e){return this.a.$2$result(d,e)},
$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i){return this.a.$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i)},
$3$cards$chave$titulo(d,e,f){return this.a.$3$cards$chave$titulo(d,e,f)},
$5$abrir(d,e,f,g,h){return this.a.$5$abrir(d,e,f,g,h)},
$6$abrir$oculta(d,e,f,g,h,i){return this.a.$6$abrir$oculta(d,e,f,g,h,i)},
$6$dinamica$oculta(d,e,f,g,h,i){return this.a.$6$dinamica$oculta(d,e,f,g,h,i)},
$7$dinamica$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$dinamica$oculta$seguro(d,e,f,g,h,i,j)},
$6$abrir$seguro(d,e,f,g,h,i){return this.a.$6$abrir$seguro(d,e,f,g,h,i)},
$7$obs$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$obs$oculta$seguro(d,e,f,g,h,i,j)},
$7$abrir$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$abrir$oculta$seguro(d,e,f,g,h,i,j)},
$5$dinamica(d,e,f,g,h){return this.a.$5$dinamica(d,e,f,g,h)},
$6$dinamica$seguro(d,e,f,g,h,i){return this.a.$6$dinamica$seguro(d,e,f,g,h,i)},
$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k){return this.a.$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k)},
$6$obs$oculta(d,e,f,g,h,i){return this.a.$6$obs$oculta(d,e,f,g,h,i)},
$1$disableAnimations(d){return this.a.$1$disableAnimations(d)},
$2$cancelOnError(d,e){return this.a.$2$cancelOnError(d,e)},
$4$filtros$limite$select(d,e,f,g){return this.a.$4$filtros$limite$select(d,e,f,g)},
$4$ordem$paginar$select(d,e,f,g){return this.a.$4$ordem$paginar$select(d,e,f,g)},
$2$overscroll$physics(d,e){return this.a.$2$overscroll$physics(d,e)},
$5$filtros$limite$ordem$select(d,e,f,g,h){return this.a.$5$filtros$limite$ordem$select(d,e,f,g,h)},
$5$filtros$ordem$paginar$select(d,e,f,g,h){return this.a.$5$filtros$ordem$paginar$select(d,e,f,g,h)},
$1$timezone(d){return this.a.$1$timezone(d)},
$1$failureAlerts(d){return this.a.$1$failureAlerts(d)},
$1$horusEnabled(d){return this.a.$1$horusEnabled(d)},
$1$pushEnabled(d){return this.a.$1$pushEnabled(d)},
$1$defaultTime(d){return this.a.$1$defaultTime(d)},
$1$ativo(d){return this.a.$1$ativo(d)},
$1$id(d){return this.a.$1$id(d)},
$1$mensagemTipo(d){return this.a.$1$mensagemTipo(d)},
$1$dias(d){return this.a.$1$dias(d)},
$1$horario(d){return this.a.$1$horario(d)},
$1$minhaNota(d){return this.a.$1$minhaNota(d)},
$1$progresso(d){return this.a.$1$progresso(d)},
$1$episodio(d){return this.a.$1$episodio(d)},
$1$temporada(d){return this.a.$1$temporada(d)},
$2$progresso$status(d,e){return this.a.$2$progresso$status(d,e)},
$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h){return this.a.$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.a.$5$campoEq$ordem$valorEq(d,e,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.a.$4$ascendente$ordem(d,e,f,g)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.a.$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i)},
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){return this.a.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k)},
$7(d,e,f,g,h,i,j){return this.a.$7(d,e,f,g,h,i,j)},
$1$2$timeout(d,e,f){return this.a.$1$2$timeout(d,e,f)},
$3$newLineEnd(d,e,f){return this.a.$3$newLineEnd(d,e,f)},
$5$isNewLine(d,e,f,g,h){return this.a.$5$isNewLine(d,e,f,g,h)},
$5$isSpace(d,e,f,g,h){return this.a.$5$isSpace(d,e,f,g,h)},
$1$isNeeded(d){return this.a.$1$isNeeded(d)},
$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o)},
$2$allowOverBudget(d,e){return this.a.$2$allowOverBudget(d,e)},
$3$margin(d,e,f){return this.a.$3$margin(d,e,f)},
$2$viewSize(d,e){return this.a.$2$viewSize(d,e)},
$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l){return this.a.$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l)},
$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g){return this.a.$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g)},
$3$data$onPageLoadProgress$startPageNumber(d,e,f){return this.a.$3$data$onPageLoadProgress$startPageNumber(d,e,f)},
$1$notify(d){return this.a.$1$notify(d)},
$1$keepPending(d){return this.a.$1$keepPending(d)},
$2$startPageNumber(d,e){return this.a.$2$startPageNumber(d,e)},
$4$fade$lift(d,e,f,g){return this.a.$4$fade$lift(d,e,f,g)},
$4$alignment$curve$duration(d,e,f,g){return this.a.$4$alignment$curve$duration(d,e,f,g)},
$4$artigos(d,e,f,g){return this.a.$4$artigos(d,e,f,g)},
$3$rotulo(d,e,f){return this.a.$3$rotulo(d,e,f)},
$1$fontSize(d){return this.a.$1$fontSize(d)},
$1$border(d){return this.a.$1$border(d)},
$1$enabled(d){return this.a.$1$enabled(d)},
$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g){return this.a.$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g)},
$2$contentPadding$counterText(d,e){return this.a.$2$contentPadding$counterText(d,e)},
$1$counterText(d){return this.a.$1$counterText(d)},
$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i){return this.a.$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
$2$request(d,e){return this.a.$2$request(d,e)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$4$body$id$notificationDetails$title(d,e,f,g){return this.a.$4$body$id$notificationDetails$title(d,e,f,g)},
$1$2$retryIf(d,e,f){return this.a.$1$2$retryIf(d,e,f)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
$4$ativa$icone$secundaria(d,e,f,g){return this.a.$4$ativa$icone$secundaria(d,e,f,g)},
$4$ativo$email$id$preferencias(d,e,f,g){return this.a.$4$ativo$email$id$preferencias(d,e,f,g)},
$1$leisMonitoradas(d){return this.a.$1$leisMonitoradas(d)},
$1$radarLegislativo(d){return this.a.$1$radarLegislativo(d)},
$1$leisDoDia(d){return this.a.$1$leisDoDia(d)},
$1$noticias(d){return this.a.$1$noticias(d)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$1$serverClientId(d){return this.a.$1$serverClientId(d)},
$1$scopeHint(d){return this.a.$1$scopeHint(d)},
$1$locationSettings(d){return this.a.$1$locationSettings(d)},
$1$modo(d){return this.a.$1$modo(d)},
$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j)},
$2$modo$perguntaInicial(d,e){return this.a.$2$modo$perguntaInicial(d,e)},
$2$modo$selecao(d,e){return this.a.$2$modo$selecao(d,e)},
$2$dica$icone(d,e){return this.a.$2$dica$icone(d,e)},
$3$altura$dica$prefixo(d,e,f){return this.a.$3$altura$dica$prefixo(d,e,f)},
$4$cinza$negrito$tamanho(d,e,f,g){return this.a.$4$cinza$negrito$tamanho(d,e,f,g)},
$3$cinza$tamanho(d,e,f){return this.a.$3$cinza$tamanho(d,e,f)},
$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h){return this.a.$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h)},
$3$aoTocar$icone$rotulo(d,e,f){return this.a.$3$aoTocar$icone$rotulo(d,e,f)},
$3$aoTocar$icone$texto(d,e,f){return this.a.$3$aoTocar$icone$texto(d,e,f)},
$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j)},
$1$flashMode(d){return this.a.$1$flashMode(d)},
$2$bodyColor$displayColor(d,e){return this.a.$2$bodyColor$displayColor(d,e)},
$3$brightness$cardTheme$textTheme(d,e,f){return this.a.$3$brightness$cardTheme$textTheme(d,e,f)},
$4$occurrence(d,e,f,g){return this.a.$4$occurrence(d,e,f,g)},
$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h){return this.a.$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h)},
$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i){return this.a.$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i)},
$4$index(d,e,f,g){return this.a.$4$index(d,e,f,g)},
$3$keepFailed(d,e,f){return this.a.$3$keepFailed(d,e,f)},
$3$keepPending(d,e,f){return this.a.$3$keepPending(d,e,f)},
$4$keepFailed$unescapeKeys(d,e,f,g){return this.a.$4$keepFailed$unescapeKeys(d,e,f,g)},
$3$reportTopLevelAgentError(d,e,f){return this.a.$3$reportTopLevelAgentError(d,e,f)},
$2$isReadSchema(d,e){return this.a.$2$isReadSchema(d,e)},
$2$isRootOfResource(d,e){return this.a.$2$isRootOfResource(d,e)},
$1$fragment(d){return this.a.$1$fragment(d)},
$2$instrucaoSistema$pedido(d,e){return this.a.$2$instrucaoSistema$pedido(d,e)},
$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g){return this.a.$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g)},
$1$healable(d){return this.a.$1$healable(d)},
$2$functionCallId$surfaceId(d,e){return this.a.$2$functionCallId$surfaceId(d,e)},
$2$error(d,e){return this.a.$2$error(d,e)},
$1$surfaceId(d){return this.a.$1$surfaceId(d)},
$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j){return this.a.$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j)},
$3$errors$path$surfaceId(d,e,f){return this.a.$3$errors$path$surfaceId(d,e,f)},
$4$inDataValue(d,e,f,g){return this.a.$4$inDataValue(d,e,f,g)},
$4$errors$functionCallId$path$surfaceId(d,e,f,g){return this.a.$4$errors$functionCallId$path$surfaceId(d,e,f,g)},
$1$catalog(d){return this.a.$1$catalog(d)},
$5$acao$rotuloAcao(d,e,f,g,h){return this.a.$5$acao$rotuloAcao(d,e,f,g,h)},
$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h){return this.a.$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h)},
$2$indice(d,e){return this.a.$2$indice(d,e)},
$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i)},
$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i)},
$3$ascending$nullsFirst(d,e,f){return this.a.$3$ascending$nullsFirst(d,e,f)},
$2$subtitulo(d,e){return this.a.$2$subtitulo(d,e)},
$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h){return this.a.$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h)},
$2$icone(d,e){return this.a.$2$icone(d,e)},
$3$icone$subtitulo(d,e,f){return this.a.$3$icone$subtitulo(d,e,f)},
$3$acao$subtitulo(d,e,f){return this.a.$3$acao$subtitulo(d,e,f)},
$2$acao(d,e){return this.a.$2$acao(d,e)},
$4$chave$icone$onTap$rotulo(d,e,f,g){return this.a.$4$chave$icone$onTap$rotulo(d,e,f,g)},
$4$contextoExtra$item$kind$sub(d,e,f,g){return this.a.$4$contextoExtra$item$kind$sub(d,e,f,g)},
$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h){return this.a.$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h)},
$5$artigo$item$label$subtema(d,e,f,g,h){return this.a.$5$artigo$item$label$subtema(d,e,f,g,h)},
$4$item$kind$sub$temaPai(d,e,f,g){return this.a.$4$item$kind$sub$temaPai(d,e,f,g)},
$5$item$label$subtema$tema(d,e,f,g,h){return this.a.$5$item$label$subtema$tema(d,e,f,g,h)},
$4$item$label$tema(d,e,f,g){return this.a.$4$item$label$tema(d,e,f,g)},
$3$item$label(d,e,f){return this.a.$3$item$label(d,e,f)},
$2$color$fontFamily(d,e){return this.a.$2$color$fontFamily(d,e)},
$2$color$fontStyle(d,e){return this.a.$2$color$fontStyle(d,e)},
$4$area$id$subtema$tema(d,e,f,g){return this.a.$4$area$id$subtema$tema(d,e,f,g)},
$4$cabecalho$corTexto$fundo(d,e,f,g){return this.a.$4$cabecalho$corTexto$fundo(d,e,f,g)},
$3$cabecalho$fundo(d,e,f){return this.a.$3$cabecalho$fundo(d,e,f)},
$2$fundo(d,e){return this.a.$2$fundo(d,e)},
$4$numerado(d,e,f,g){return this.a.$4$numerado(d,e,f,g)},
$2$aceso(d,e){return this.a.$2$aceso(d,e)},
$2$decisao(d,e){return this.a.$2$decisao(d,e)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.a.$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i)},
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){return this.a.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j)},
$2$chave(d,e){return this.a.$2$chave(d,e)},
$2$etapasFeitas$favorito(d,e){return this.a.$2$etapasFeitas$favorito(d,e)},
$2$aberturas$ultimoAcesso(d,e){return this.a.$2$aberturas$ultimoAcesso(d,e)},
$2$etapasFeitas$ultimoAcesso(d,e){return this.a.$2$etapasFeitas$ultimoAcesso(d,e)},
$1$prova(d){return this.a.$1$prova(d)},
$3$bloco$fim$inicio(d,e,f){return this.a.$3$bloco$fim$inicio(d,e,f)},
$1$texto(d){return this.a.$1$texto(d)},
$4$limparEpigrafe$numero$ordem$texto(d,e,f,g){return this.a.$4$limparEpigrafe$numero$ordem$texto(d,e,f,g)},
$2$feitas$leiAtual(d,e){return this.a.$2$feitas$leiAtual(d,e)},
$1$erros(d){return this.a.$1$erros(d)},
$2$progressoLei$totalLei(d,e){return this.a.$2$progressoLei$totalLei(d,e)},
$2$artigoAtual$progressoLei(d,e){return this.a.$2$artigoAtual$progressoLei(d,e)},
$1$existentes(d){return this.a.$1$existentes(d)},
$1$modoAtual(d){return this.a.$1$modoAtual(d)},
$1$gerados(d){return this.a.$1$gerados(d)},
$2$feitas$rodando(d,e){return this.a.$2$feitas$rodando(d,e)},
$1$logs(d){return this.a.$1$logs(d)},
$1$rodando(d){return this.a.$1$rodando(d)},
$4$descricao$onTap$selecionada$titulo(d,e,f,g){return this.a.$4$descricao$onTap$selecionada$titulo(d,e,f,g)},
$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h){return this.a.$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h)},
$1$letterSpacing(d){return this.a.$1$letterSpacing(d)},
$3$decoration$decorationColor$decorationThickness(d,e,f){return this.a.$3$decoration$decorationColor$decorationThickness(d,e,f)},
$1$backgroundColor(d){return this.a.$1$backgroundColor(d)},
$2$color$shadows(d,e){return this.a.$2$color$shadows(d,e)},
$3$quantidade(d,e,f){return this.a.$3$quantidade(d,e,f)},
$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i){return this.a.$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i)},
$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j){return this.a.$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j)},
$1$gestureSettings(d){return this.a.$1$gestureSettings(d)},
$5$chave$cor$icone$onTap$titulo(d,e,f,g,h){return this.a.$5$chave$cor$icone$onTap$titulo(d,e,f,g,h)},
$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j){return this.a.$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j)},
$2$posicaoInicial(d,e){return this.a.$2$posicaoInicial(d,e)},
$1$animado(d){return this.a.$1$animado(d)},
$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i){return this.a.$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i)},
$4$heroTagCapa(d,e,f,g){return this.a.$4$heroTagCapa(d,e,f,g)},
$4$disableAnimations$padding$size$viewPadding(d,e,f,g){return this.a.$4$disableAnimations$padding$size$viewPadding(d,e,f,g)},
$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j){return this.a.$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j)},
$2$heroTagCapa(d,e){return this.a.$2$heroTagCapa(d,e)},
$2$mostrarDisciplina(d,e){return this.a.$2$mostrarDisciplina(d,e)},
$1$includeChildren(d){return this.a.$1$includeChildren(d)},
$1$pkceAsyncStorage(d){return this.a.$1$pkceAsyncStorage(d)},
$1$localStorage(d){return this.a.$1$localStorage(d)},
$3$broadcast$session(d,e,f){return this.a.$3$broadcast$session(d,e,f)},
$3$eTag$relativePath$validTill(d,e,f){return this.a.$3$eTag$relativePath$validTill(d,e,f)},
$1$length(d){return this.a.$1$length(d)},
$1$tailVisitor(d){return this.a.$1$tailVisitor(d)},
$2$createChild$followTailLink(d,e){return this.a.$2$createChild$followTailLink(d,e)},
$1$recursive(d){return this.a.$1$recursive(d)},
$1$extras(d){return this.a.$1$extras(d)},
$1$processingState(d){return this.a.$1$processingState(d)},
$1$disposing(d){return this.a.$1$disposing(d)},
$1$onlyDirtyChildren(d){return this.a.$1$onlyDirtyChildren(d)},
$1$usedSemanticsIds(d){return this.a.$1$usedSemanticsIds(d)},
$1$config(d){return this.a.$1$config(d)},
$2$descendant$rect(d,e){return this.a.$2$descendant$rect(d,e)},
$1$isRequired(d){return this.a.$1$isRequired(d)},
$1$isKeyboardKey(d){return this.a.$1$isKeyboardKey(d)},
$1$3$onlyFirst(d,e,f,g){return this.a.$1$3$onlyFirst(d,e,f,g)},
$1$oldLayer(d){return this.a.$1$oldLayer(d)},
$1$strokeAlign(d){return this.a.$1$strokeAlign(d)},
$5$borderRadius$shape$textDirection(d,e,f,g,h){return this.a.$5$borderRadius$shape$textDirection(d,e,f,g,h)},
$6$blend$blendMode(d,e,f,g,h,i){return this.a.$6$blend$blendMode(d,e,f,g,h,i)},
$4$textDirection(d,e,f,g){return this.a.$4$textDirection(d,e,f,g)},
$1$maximum(d){return this.a.$1$maximum(d)},
$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g){return this.a.$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g)},
$1$trackGap(d){return this.a.$1$trackGap(d)},
$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m){return this.a.$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m)},
$1$thumbSize(d){return this.a.$1$thumbSize(d)},
$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o)},
$6$oldLayer(d,e,f,g,h,i){return this.a.$6$oldLayer(d,e,f,g,h,i)},
$5$olhosFechados(d,e,f,g,h){return this.a.$5$olhosFechados(d,e,f,g,h)},
$5$barba(d,e,f,g,h){return this.a.$5$barba(d,e,f,g,h)},
$6$escalaX$frente$verso(d,e,f,g,h,i){return this.a.$6$escalaX$frente$verso(d,e,f,g,h,i)},
$2$blend(d,e){return this.a.$2$blend(d,e)},
$2$radius(d,e){return this.a.$2$radius(d,e)},
$2$fechar(d,e){return this.a.$2$fechar(d,e)},
$3$color$fontSize$letterSpacing(d,e,f){return this.a.$3$color$fontSize$letterSpacing(d,e,f)},
$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i){return this.a.$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i)},
$3$color$endFraction$startFraction(d,e,f){return this.a.$3$color$endFraction$startFraction(d,e,f)},
$2$parentUsesSize(d,e){return this.a.$2$parentUsesSize(d,e)},
$1$width(d){return this.a.$1$width(d)},
$1$maxHeight(d){return this.a.$1$maxHeight(d)},
$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i){return this.a.$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i)},
$2$maxExtent$minExtent(d,e){return this.a.$2$maxExtent$minExtent(d,e)},
$2$bottomNavigationBarTop$floatingActionButtonArea(d,e){return this.a.$2$bottomNavigationBarTop$floatingActionButtonArea(d,e)},
$2$scheduleNewFrame(d,e){return this.a.$2$scheduleNewFrame(d,e)},
$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g){return this.a.$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g)},
$2$from$to(d,e){return this.a.$2$from$to(d,e)},
$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h){return this.a.$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h)},
$1$device(d){return this.a.$1$device(d)},
$1$query(d){return this.a.$1$query(d)},
$1$path(d){return this.a.$1$path(d)},
$2$pathSegments$query(d,e){return this.a.$2$pathSegments$query(d,e)},
$1$file(d){return this.a.$1$file(d)},
$2$bytes$file(d,e){return this.a.$2$bytes$file(d,e)},
$1$providerWeb(d){return this.a.$1$providerWeb(d)},
$1$relayout(d){return this.a.$1$relayout(d)},
$6$isNewLine$isSpace(d,e,f,g,h,i){return this.a.$6$isNewLine$isSpace(d,e,f,g,h,i)},
$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l){return this.a.$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l)},
$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j){return this.a.$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j)},
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o)}}
A.bf5.prototype={
aJ(){return C.a6(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.ayp.prototype={
cdz(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aMv(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.t
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.J)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.oE(A.auW(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.ar(w)
u.n(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.K(w,r)
v.n(0,s,o)}p=o.h(0,d)
o.n(0,d,(p==null?0:p)+1)}m.n(0,d,q)
n.x.n(0,e,g.h(0,e))},
bZY(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.bfJ(a4,a7)
for(w=new C.bw(a4,C.M(a4).i("bw<1,2>")).gU(0),v=a1.a;w.t();){p=w.d
o=p.a
r=a2
n=a2
m=!1
l=p.b
k=l.a
p=k
p=typeof p=="string"
if(p){n=l.b
r=k}j=o
if(!p)throw C.y(C.aX(a3))
a1.aMv(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.t:p,j))return!1}i=C.wu(a2,x.N)
for(w=new C.ii(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.t
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.J)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.n(0,m,f)
i.j_(0,m)}for(w=a1.b;!i.gae(0);){j=i.uP()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.r
v=v.gU(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.n(0,h,m)
i.j_(0,h)}}}return a1.bfv(a4,q,a8)},
axf(d,e,f,g,h){var w,v
if(f>D.m.hH(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.n(0,e,v+w)
return!0},
bfv(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.M(b4).i("bz<1>")
v=C.I(new C.bz(b4,w),w.i("L.E"))
D.c.bg(v,new A.bfH(b1))
w=x.N
u=C.K(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.J)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.t
l=m.length
k=1
j=0
for(;j<m.length;m.length===l||(0,C.J)(m),++j){i=m[j]
if(b5.$1(i)){h=s.h(0,i)
g=h==null?1:h}else g=1
if(g>b6-k)return!1
k+=g}s.n(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.q3(e,e.r,e.e,C.M(e).i("q3<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.W(0,a2)&&!b1.axf(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bz<1>")
a3=C.cs(new C.bz(u,t),w)
a4=C.I(new C.bz(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gU(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.I(a3,C.M(a3).c)
D.c.bg(a6,new A.bfI(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.J)(a6),++p){o=a6[p]
f=u.h(0,o)
if(f==null)f=0
if(f<=0)continue
a7=s.h(0,o)
if(a7==null)a7=1
if(f>b6-a7)return!1
a8=a7+f
s.n(0,o,a8)
if(a8>b1.r)b1.r=a8
e=q.h(0,o)
if(e!=null)for(t=new C.q3(e,e.r,e.e,C.M(e).i("q3<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.axf(u,a2,f,a0,b6))return!1}}return!0}}
A.pQ.prototype={
scbe(d,e){var w,v
A.VA(e)
w=A.b6L(e)
v=this.d
v===$&&C.e()
if(D.kF.jG(v.cu(),w))return
v.mq(0,w)
this.r.m5(w)},
aJ(){var w,v=this,u=C.ca(v.e,x.N,x.z)
u.n(0,"id",v.a)
u.n(0,"component",v.b)
w=v.c
if(w!=null)u.n(0,"@catalogId",w)
w=v.d
w===$&&C.e()
if(w.cu()!=null)u.n(0,"@metadata",w.cu())
return u}}
A.bK9.prototype={}
A.aJM.prototype={
cgB(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c8g(d,e){return this.a.W(0,e)},
gc0N(){var w,v=this.w
if(v==null){v=C.ar(x.x)
for(w=this.a,w=new C.fe(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.I(v,v.$ti.c)
this.w=v}return v},
aQJ(d){var w,v,u,t=this
t.bns(d)
t.a.n(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.axj(d)},
c9d(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a3(b1))
if(b0.length===0)return
w=C.ar(x.N)
for(v=C.h2(b0,0,x.eq),u=J.ag(v.a),v=v.b,t=new C.fP(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.X(v+q,u.gC(u)):C.az(C.df())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.jL(q)){j=l.b
q=j
q=q instanceof A.pQ
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aX(a7))
q=n.a
if(s.W(0,q))C.az(A.b8p(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b8p(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.az(C.fL(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.M(s).i("bw<1,2>")
v=C.e7U(new C.bw(s,v),h,v.i("L.E"))
g=C.I(v,C.M(v).i("L.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.J)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.n(0,a3.a,a3.b);++e}s.n(0,n.a,n);++e}s.U_(s,C.bX(g,d,a6,C.a3(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.J)(b0),++f){a4=b0[f].b
a5=a4
this.axj(a5)}},
bns(d){var w=d.a
if(this.a.W(0,w))throw C.y(A.b8p("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
axj(d){++this.d
d.f.lm(0,new A.bTt(this))
this.b.m5(d)},
aca(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.m()
v.r.m()
w.c.m5(d)}},
bOr(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.ad5
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.d6w
else v=A.ebR(v)
v=u.y=v}return A.auW(w,J.v(v,t.b))},
c0T(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.f2a(a0)
w=x.N
v=x.hN
u=C.K(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.J)(a0),++r){q=a0[r]
p=J.R(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cT("Component missing an 'id'.",e,d,B.aO,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.n(0,o,new C.X(n,q))
else if(m!=null)u.n(0,o,new C.X(m.b,q))
else throw C.y(A.cT("Cannot create component "+o+" without a 'component' type.",e,d,B.aO,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.W(0,h?a3:i))p=s.W(0,h?a3:i)}if(p)t=k.bZY(u,a2,50,f.gc8f(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.K(w,v)
for(v=new C.bw(s,C.M(s).i("bw<1,2>")).gU(0);v.t();){g=v.d
t=g.a
s=g.b
w.n(0,t,new C.X(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bz<1>")
A.etf(C.cs(new C.bz(w,v),v.i("L.E")),new A.bTu(w,a2),a1,a3)
if(l){f.e=A.eF1(w,a2)
f.r=a0}return e},
m(){var w,v=this,u=v.a,t=C.M(u).i("bz<1>")
u=C.I(new C.bz(u,t),t.i("L.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.J)(u),++w)v.aca(u[w])
v.e=null
v.b.m()
v.c.m()}}
A.bhC.prototype={
h_(d,e){var w,v,u,t,s,r,q,p=null,o=A.bhF(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.J)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.v(w,s)
else if(v.b(w)){r=$.a5x()
q=r.b.test(s)?C.b8(s,p):p
if(q==null||q<0||q>=J.aq(w))return p
w=J.v(w,q)}else return p}return w},
aFU(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.J)(d),++t){s=d[t]
if(u.b(w)){r=J.de(w)
if(!r.W(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a5x()
q=r.b.test(s)?C.b8(s,null):null
if(q==null||q<0||q>=J.aq(w))return!1
w=J.v(w,q)}else return!1}return!0},
Bh(d,e,f){var w=A.bhF(e)
if(w.length!==0&&f==null&&!this.aFU(w))return
if(w.length!==0)A.eFy(this.a,w,e)
A.De(new A.bhK(this,w,f==null?null:A.az0(f)))},
cib(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.egQ(A.bhF(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.rt(o.h_(0,m),null,x.X)
w.n(0,m,new C.oF(new ($.HN())(u),x.oZ))
o.bNk()
w=u}else w=t
if(C.eG(e)===D.azp||C.eG(e)===B.faI||e.i("N<0>").b([]))return e.i("rp<0?>").a(w)
s=new C.X(m,C.eG(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("rp<0?>").a(q)}p=A.A3(new A.bhL(n,e),e.i("0?"))
w.n(0,s,new C.oF(new ($.HN())(p),x.nR))
return p},
bHL(d){var w,v,u,t=A.egQ(d),s=t==="/"?"/":t+"/",r=this.b,q=C.M(r).i("bz<1>")
r=C.I(new C.bz(r,q),q.i("L.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.J)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.R(v,s))u=D.b.R(t,v==="/"?"/":v+"/")
if(u)this.bvI(v)}},
bvI(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.h_(0,d)
A:{if(x.G.b(v)){u=C.ca(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.ca(v,u,u)
break A}if(x.j.b(v)){u=C.I(v,x.X)
break A}u=v
break A}w.mq(0,u)},
bNk(){var w=this.b
w.cR(w,new A.bhI())
w=this.c
w.cR(w,new A.bhJ())},
m(){var w=this.d,v=C.I(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.J)(v),++t)v[t].v_(0)
w.a9(0)
this.b.a9(0)
this.c.a9(0)}}
A.mI.prototype={}
A.pR.prototype={
aJ(){var w,v=this,u=x.N,t=C.K(u,x.X)
t.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)t.n(0,"catalogId",w)
w=v.d
if(w!=null)t.n(0,"theme",w)
t.n(0,"sendDataModel",v.e)
w=v.f
if(w!=null)t.n(0,"components",w)
w=v.r
if(w!=null)t.n(0,"dataModel",w)
w=v.w
if(w!=null)t.n(0,"metadata",w)
return C.a6(["version",v.a,"createSurface",t],u,x.z)}}
A.CL.prototype={
aJ(){var w=x.N
return C.a6(["version",this.a,"updateComponents",C.a6(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Mk.prototype={
aJ(){var w,v=this,u=v.a,t=x.N,s=C.K(t,x.X)
s.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.n(0,"path",w)
if(v.e||A.ebA(u,"v1.0")>=0)s.n(0,"value",v.d)
return C.a6(["version",u,"updateDataModel",s],t,x.z)}}
A.B1.prototype={
aJ(){var w=x.N
return C.a6(["version",this.a,"deleteSurface",C.a6(["surfaceId",this.b],w,w)],w,x.z)}}
A.AI.prototype={
aJ(){var w=this,v=x.N,u=C.K(v,x.X),t=w.b
if(t!=null)u.n(0,"surfaceId",t)
u.n(0,"functionCallId",w.c)
u.n(0,"callFunction",w.d)
return C.a6(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.NR.prototype={
aJ(){return C.a6(["version",this.a,"agentFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.HV.prototype={
aJ(){var w,v=C.K(x.N,x.X)
v.n(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.VN)v.n(0,"error",w.aJ())
else v.n(0,"value",this.b)
return v}}
A.VN.prototype={
aJ(){return C.a6(["code",this.a,"message",this.b],x.N,x.X)}}
A.a5Y.prototype={
aJ(){return C.a6(["messages",this.chg()],x.N,x.X)},
chg(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aJ())
return t}}
A.a5O.prototype={
aJ(){var w,v=this,u=C.K(x.N,x.z)
u.n(0,"name",v.a)
u.n(0,"surfaceId",v.b)
u.n(0,"sourceComponentId",v.c)
u.n(0,"timestamp",v.d.d5().cc())
u.n(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.n(0,"userMessage",w)
w=v.r
if(w!=null)u.n(0,"catalogId",w)
w=v.w
if(w!=null)u.n(0,"metadata",w)
return u},
gbJ(d){return this.a}}
A.a5P.prototype={
bbu(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cT("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aO,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbF(w)}if(w)throw C.y(A.cT("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aO,t,t,t))},
aJ(){var w,v=this,u=C.ca(v.r,x.N,x.z)
u.n(0,"code",v.a)
w=v.b
if(w!=null)u.n(0,"surfaceId",w)
w=v.e
if(w!=null)u.n(0,"functionCallId",w)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"path",w)
w=v.f
if(w!=null)u.n(0,"details",w)
return u}}
A.bJc.prototype={}
A.XK.prototype={
aJ(){return C.a6(["version",this.a,"error",this.b.aJ()],x.N,x.z)}}
A.aH9.prototype={
aJ(){return C.a6(["version",this.a,"rendererFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.avW.prototype={
chf(d){var w=C.K(x.N,x.X)
w.n(0,"supportedCatalogIds",this.a)
return w}}
A.b8n.prototype={
c72(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bw(u,C.M(u).i("bw<1,2>")).gU(0),w=d.c;u.t();){v=u.d
if(A.HA(v.a.c,w))return v.b}return null},
aJ(){var w,v,u,t=C.K(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t.n(0,u.c,v.b.chf(u))}return t}}
A.aJN.prototype={
anQ(d){var w=this,v=w.a,u=d.a
if(v.W(0,u))throw C.y(A.b8p("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.n(0,u,d)
w.b.n(0,u,d.ax.lm(0,w.f.gaTP()))
w.c.n(0,u,d.ay.lm(0,w.r.gaTP()))
w.d.m5(d)},
a8d(d){var w=this.a5B(0,d)
if(w!=null){w.m()
this.e.m5(d)}},
a5B(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.v_(0)
w=this.c.H(0,e)
if(w!=null)w.v_(0)}return v},
m(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iw(new C.bz(w,C.M(w).i("bz<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a5B(0,s)
if(r!=null){r.m()
u.m5(s)}}q.d.m()
u.m()
q.f.m()
q.r.m()}}
A.VQ.prototype={
q(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tJ.prototype={
gc_U(){return new C.mv(this.c,x.mr.cw(this.$ti.i("iq<1,jn>")).i("mv<1,2>"))},
gc0t(){var w=this.as
if(w==null)return null
return new A.bTv(this,w)},
Mo(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.az(A.avT("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.NK(v.gc_U().gc4(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.az(A.avT(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
rI(d){return this.Mo(d,"Item")},
Vm(d,e,f,g){return this.c5s(d,e,f,g)},
c5s(d,e,f,g){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Vm=C.i(function(h,a0){if(h===1)return C.j(a0,v)
for(;;)switch(w){case 0:A.VA(f)
w=d.W(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bV(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.W(0,"name")?6:7
break
case 6:w=8
return C.b(t.pU(A.Dx("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$Vm)
case 8:w=1
break
case 7:s=d
case 4:r=A.f6w(s.W(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pU(A.Dx("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$Vm)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.b5k(p)
if(x.P.b(o))n=o
else{m=C.K(x.N,x.z)
for(l=J.ds(p),l=l.gU(l);l.t();){k=l.gC(l)
m.n(0,J.a_(k.a),A.b5k(k.b))}n=m}}else n=D.bN
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aL(Date.now(),0,!1).d5()
l=typeof s.h(0,"userMessage")=="string"?C.bk(s.h(0,"userMessage")):null
t.ax.m5(new A.a5O(q,t.a,e,m,n,l,i,r))
case 1:return C.k(u,v)}})
return C.l($async$Vm,v)},
pU(d){return this.c5t(d)},
c5t(d){var w=0,v=C.m(x.H),u,t=this
var $async$pU=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k_(new A.bTw(t,d))
case 1:return C.k(u,v)}})
return C.l($async$pU,v)},
apt(d){return this.c5y(d)},
c5y(d){var w=0,v=C.m(x.H),u,t=this
var $async$apt=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k_(new A.bTx(t,new A.VQ(d.a,d.b,d.c)))
case 1:return C.k(u,v)}})
return C.l($async$apt,v)},
m(){var w,v,u=this
u.CW=!0
w=$.eeC()
C.ho(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a9(0)}w.n(0,u,null)
u.z.m()
u.Q.m()
u.f.m()
u.ax.m()
C.k_(new A.bTy(u))}}
A.iC.prototype={
aJ(){var w,v=this,u=C.K(x.N,x.X)
u.n(0,"valid",v.a)
w=v.b
if(w!=null)u.n(0,"message",w)
w=v.c
if(w!=null)u.n(0,"code",w)
w=v.d
if(w!=null)u.n(0,"severity",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.iC&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.blC.prototype={
arL(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.ji("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aZg(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.ji("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.ee(e,"${",u)){v.or(0,2)
t=this.aXE(this.aDk(v),1)
if(t!=null)w.push(t)}else if(D.b.ee(e,"\\${",u)){v.or(0,1)
s=v.b
v.or(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bk(D.c.gam(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.ee(e,"${",q)||D.b.ee(e,"\\${",q))break
v.k6(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bk(D.c.gam(w))+r
else w.push(r)}}n=C.a3(w).i("W<1>")
n=C.I(new C.W(w,new A.blD(),n),n.i("L.E"))
return n},
aDk(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.k6(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.k6(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.ji("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.k6(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.ji("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.ji("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aXE(d,e){var w,v,u,t=null,s=D.b.p(d),r=s.length
if(r===0)return""
w=new A.aZg(s)
v=this.aJg(w,e)
w.xR()
u=w.b
if(u<r)throw C.y(A.ji("Unexpected characters at end of expression: '"+D.b.aw(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aJg(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.ji("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xR()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.ee(v,"${",w)){d.or(0,2)
return t.aXE(t.aDk(d),e+1)}if(d.cu()==="'"||d.cu()==='"')return t.bLo(d)
if(t.bDJ(d))return t.bLk(d)
if(d.ar9("true"))return!0
if(d.ar9("false"))return!1
if(d.ar9("null"))return s
u=t.bRc(d)
d.xR()
if(d.cu()==="(")return t.bLi(u,d,e)
else{if(D.b.R(u,"@"))throw C.y(A.ji("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a6(["path",u],w,w)}},
bRc(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cu()==="@"){w=d.lG(1)
if(!this.bDw(w)&&w!=="_")throw C.y(A.ji("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.k6(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cu()
if(this.bDv(t)||t==="_")d.k6(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cu()
if(A.eat(t)||t==="/"||t==="."||t==="-")d.k6(0)
else if(t==="~"){w=d.lG(1)
if(w!=="0"&&w!=="1")throw C.y(A.ji("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.or(0,2)}else break}return D.b.Z(v,q,d.b)},
bLi(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.R(d,"@")&&!A.xE(d,!1))throw C.y(A.ji("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.ar7(0,"(")
e.xR()
w=x.N
v=C.K(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cu()!==")"))break
s=this.bRb(e)
e.xR()
if(!e.ar7(0,":"))throw C.y(A.ji("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.ji("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xR()
v.n(0,s,this.aJg(e,u))
e.xR()
if(e.cu()===","){e.k6(0)
e.xR()}}if(!e.ar7(0,")"))throw C.y(A.ji("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a6(["call",d,"args",v,"returnType","any"],w,x.K)},
bRb(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.xE(d.cu(),!1))return""
w=d.b
d.k6(0)
for(;;){if(!(d.b<u&&A.eat(d.cu())))break
d.k6(0)}return D.b.Z(v,w,d.b)},
bLo(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.k6(0)
for(w=d.a.length,v="";d.b<w;){u=d.k6(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.ji("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.k6(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.ji("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
bDJ(d){var w=d.cu(),v=w==="-"||w==="+"?1:0
if(this.a2H(d.lG(v)))return!0
return d.lG(v)==="."&&this.a2H(d.lG(v+1))},
bLk(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cu()==="-"||d.cu()==="+")d.k6(0)
for(;;){if(!(this.a2H(d.cu())||d.cu()==="."))break
d.k6(0)}this.bT8(d)
w=D.b.Z(d.a,r,d.b)
v=$.eBa()
if(!v.b.test(w))throw C.y(A.ji("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.f6S(w)
if(!isFinite(u))throw C.y(A.ji("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bT8(d){if(d.cu()!=="e"&&d.cu()!=="E")return
d.k6(0)
if(d.cu()==="+"||d.cu()==="-")d.k6(0)
while(this.a2H(d.cu()))d.k6(0)},
bDw(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
bDv(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a2H(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aZg.prototype={
lG(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.ff(new C.tz(D.b.Z(u,v,w<=t?w:t)).gN(0))},
cu(){return this.lG(0)},
or(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cu().length===0?1:q.cu().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
k6(d){return this.or(0,null)},
ar7(d,e){if(this.cu()===e){this.k6(0)
return!0}return!1},
ar9(d){var w,v,u=this
if(D.b.ee(u.a,d,u.b)){w=d.length
v=u.lG(w)
if(v.length===0||!A.eat(v)){u.or(0,w)
return!0}}return!1},
xR(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cu().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.k6(0)}}}
A.lm.prototype={
acX(d){var w=this
if(w.d!=null||d==null)return w
return new A.lm(w.a,w.b,w.c,d)},
aJ(){var w,v=this,u=C.K(x.N,x.X)
u.n(0,"path",v.a)
u.n(0,"code",v.b)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.lm&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.id.prototype={
kh(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.id(w.a,w.b,w.c,u,s)},
rP(d){return this.kh(null,d)},
q(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.aA(w).q(0)+" ["+w.b+"]: "+w.a+u},
$ibD:1}
A.me.prototype={
qh(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a3(u).i("ab<1,lm>")
s=C.I(new C.ab(u,new A.b8q(q),t),t.i("au.E"))
return new A.me(v,C.fY(s,x.v),r.a,r.b,r.c,q,w)},
kh(d,e){return this.qh(null,d,null,e)},
rP(d){return this.qh(null,null,null,d)},
atu(d,e,f){return this.qh(d,null,e,f)},
q(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aA(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VL.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VL(v.f,v.a,v.b,v.c,u,w)},
rP(d){return this.kh(null,d)},
q(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aA(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mH.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mH(v.f,v.r,v.a,v.b,v.c,u,w)},
rP(d){return this.kh(null,d)}}
A.VP.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VP(v.a,v.b,v.c,u,w)},
rP(d){return this.kh(null,d)}}
A.a5K.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a5K(v.f,v.a,v.b,v.c,u,w)},
rP(d){return this.kh(null,d)}}
A.Ao.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Ao(v.f,v.a,v.b,v.c,u,w)},
rP(d){return this.kh(null,d)}}
A.HU.prototype={
kh(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.avT(v.a,v.f,v.c,v.b,w,v.Q,u)},
rP(d){return this.kh(null,d)}}
A.vc.prototype={
P(){return"RpcErrorCode."+this.b}}
A.pE.prototype={
kh(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pF(v.a,v.f,v.c,v.b,v.r,u,w)},
rP(d){return this.kh(null,d)},
q(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aA(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VO.prototype={
qh(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a3(u).i("ab<1,lm>")
u=C.I(new C.ab(u,new A.b8j(r),t),t.i("au.E"))
return A.Dw(s.a,s.c,s.b,s.as,u,w,v,r)},
kh(d,e){return this.qh(null,d,null,e)},
rP(d){return this.qh(null,null,null,d)},
atu(d,e,f){return this.qh(d,null,e,f)}}
A.a5N.prototype={
qh(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a3(u).i("ab<1,lm>")
u=C.I(new C.ab(u,new A.b8m(r),t),t.i("au.E"))
return A.avV(s.a,s.c,s.b,s.as,u,w,v,r)},
kh(d,e){return this.qh(null,d,null,e)},
rP(d){return this.qh(null,null,null,d)},
atu(d,e,f){return this.qh(d,null,e,f)}}
A.rI.prototype={
v_(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibRv:1}
A.lU.prototype={
m5(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.I(o,this.$ti.i("rI<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.J)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a2(q)
t=C.ak(q)
p=$.eB_()
p.cv(D.PI,"Error in EventNotifier listener",u,t)}}},
lm(d,e){var w,v=this
if(v.b)return new A.rI(v,null,v.$ti.i("rI<1>"))
w=new A.rI(v,e,v.$ti.i("rI<1>"))
v.a.push(w)
return w},
m(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a9(w)}}
A.kl.prototype={
P(){return"A2uiProtocolVersion."+this.b},
gYH(){var w=this.c
return D.b.R(w,"v")?D.b.aw(w,1):w},
ac(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ifm:1}
A.v8.prototype={}
A.wU.prototype={}
A.wv.prototype={}
A.EK.prototype={
gc4(d){var w,v,u=C.ar(x.N)
for(w=this.a,w=w.gc3(w),w=w.gU(w);w.t();){v=w.gC(w)
if(v.b instanceof A.wU)u.E(0,v.a)}return u}}
A.bfK.prototype={
aUk(d){var w=this.a.h(0,d)
return w==null?B.zF:w}}
A.aGr.prototype={
li(d){var w=C.a([],x.d)
new A.bH9(this,new C.xc(x.bX),w).$1(d)
return w},
M9(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.K(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.J)(d),++u){t=J.v(d[u],"properties")
if(!v.b(t))continue
for(s=J.ds(t),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.bk(q)
p=m.W(0,q)
r=r.b
m.n(0,q,p?C.a6(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
aa2(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.J)(e),++u){t=e[u]
s=J.R(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gdm(r)
break
default:r=C.a6(["allOf",r],x.N,x.X)
break}return r},
c9G(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.qI(d,t))return!0
if(A.qI(d,"/$defs/Checkable")&&!u.M9(d).W(0,"@checks")&&!u.M9(d).W(0,"checks"))return!0
w=u.aa2(0,d)
if(w==null)return!1
v=u.li(w)
return A.qI(v,t)||D.c.aN(v,A.f87())},
ac1(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.qI(d,"/$defs/ChildList"))return B.a5Y
w=D.c.aN(d,A.f88())
if(w){v=this.li(this.aa2(0,d))
return new A.wv(!A.qI(v,u)&&!A.qI(v,t))}if(A.qI(d,u)||A.qI(d,t))return B.Yf
return null},
c6O(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.K(k,j)
for(w=l.M9(l.li(l.a)),w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.li(v.b)
s=l.ac1(t)
if(s!=null){i.n(0,u,s)
continue}r=l.li(l.aa2(0,t))
q=l.ac1(r)
p=C.K(k,j)
for(o=l.M9(r),o=new C.q3(o,o.r,o.e,C.M(o).i("q3<1,2>"));o.t();){n=o.d
m=l.ac1(l.li(n.b))
if(m!=null)p.n(0,n.a,m)}if(p.a!==0)i.n(0,u,new A.EK(C.kn(p,k,j),q instanceof A.wU))
else if(q!=null)i.n(0,u,new A.wv(q instanceof A.wv&&q.a))}l.bf8(i)
return C.kn(i,k,j)},
bf8(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.li(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.J)(w),++t){s=J.v(w[t],"properties")
if(!u.b(s))continue
r=J.R(s)
q=n.amA(r.h(s,m))
if(!d.W(0,m))p=J.D(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.n(0,m,B.Yf)
o=n.amA(r.h(s,j))
r=!1
if(!d.W(0,j)){p=o==null
if(J.D(p?l:o.h(0,k),"array")){r=n.amA(p?l:o.h(0,"items"))
r=J.D(r==null?l:r.h(0,k),"string")}}if(r)d.n(0,j,B.a5Y)}},
amA(d){var w,v,u,t=new C.xc(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.R(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mL(q,s,x.X)
u=this.li(C.a6(["$ref",v],s,s))
if(u.length<2)return w.mL(q,s,x.X)
q=u[1]}return null}}
A.h0.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.h0&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.VZ.prototype={
P(){return"AnchorKind."+this.b}}
A.jt.prototype={}
A.y8.prototype={}
A.qU.prototype={}
A.uJ.prototype={}
A.wy.prototype={}
A.qQ.prototype={}
A.y0.prototype={}
A.vV.prototype={}
A.v9.prototype={}
A.R6.prototype={
P(){return"RegexRejection."+this.b}}
A.a_9.prototype={}
A.adE.prototype={
q(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibD:1}
A.cBw.prototype={
lG(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cu(){return this.lG(0)},
hA(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hT("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a3N(){var w=this,v=C.a([w.aJd()],x.n6)
while(w.cu()==="|"){w.hA(0)
v.push(w.aJd())}return v.length===1?D.c.gN(v):new A.vV(C.fY(v,x.iW))},
aJd(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cu()
if(v==="|"||v===")")break
t.push(u.bLl())}w=t.length
if(w===0)return B.aNP
if(w===1)return D.c.gN(t)
return new A.y0(C.fY(t,x.iW))},
bLl(){var w,v,u,t,s,r,q=this,p=q.bLf(),o=q.cu()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qQ||p instanceof A.wy)throw C.y(A.hT("Zero-width assertion cannot be quantified",q.b))
w=q.bLm()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cu()==="?")q.hA(0)
r=q.cu()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hT("Possessive or chained quantifiers are not supported",q.b))
return new A.v9(p,s,u)}return p},
bLm(){var w,v,u,t,s=this,r=s.hA(0)
if(r==="*")return new C.Uj(null,0)
if(r==="+")return new C.Uj(null,1)
if(r==="?")return new C.Uj(1,0)
w=s.b-1
v=s.aK6()
if(v==null)throw C.y(A.hT("Malformed quantifier: expected digits after '{'",w))
if(s.cu()===","){s.hA(0)
if(s.cu()==="}")u=null
else{t=s.aK6()
if(t==null)throw C.y(A.hT("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cu()!=="}")throw C.y(A.hT("Unclosed or malformed '{m,n}' quantifier",w))
s.hA(0)
if(v>65535)throw C.y(A.hT("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hT("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hT("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.Uj(u,v)},
aK6(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cu()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hA(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hT("Quantifier bound overflow",t))}return u.b===t?null:r},
bLf(){var w,v=this,u=v.cu()
if(u==null)throw C.y(A.hT("Unexpected end of pattern",v.b))
switch(u){case"^":v.hA(0)
return B.aNq
case"$":v.hA(0)
return B.aNr
case".":v.hA(0)
return new A.qU(C.fY($.eAg(),x.T))
case"(":return v.bLj()
case"[":return v.bLh()
case"\\":return v.bLg()
case"*":case"+":case"?":case"{":throw C.y(A.hT("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hT("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hT("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hT("Unmatched ')'",v.b))
default:v.hA(0)
w=new C.tz(u).gN(0)
return new A.qU(C.fY(C.a([new A.h0(w,w)],x.I),x.T))}},
bLj(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hA(0)
if(u.cu()==="?"){u.hA(0)
w=u.cu()
if(w===":"){u.hA(0)
v=u.a3N()
if(u.cu()!==")")throw C.y(A.hT(t,s))
u.hA(0)
return new A.uJ(v)}if(w==="="||w==="!"){u.hA(0)
v=u.a3N()
if(u.cu()!==")")throw C.y(A.hT("Unclosed lookahead '('",s))
u.hA(0)
return new A.wy(v)}throw C.y(A.hT("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a3N()
if(u.cu()!==")")throw C.y(A.hT(t,s))
u.hA(0)
return new A.uJ(v)},
bLg(){var w,v,u,t=this,s=t.b
t.hA(0)
if(t.b>=t.a.length)throw C.y(A.hT("Trailing '\\' at end of pattern",s))
w=t.hA(0)
if(w==="b")return B.aNs
if(w==="B")return B.aNt
v=$.eeb().h(0,w)
if(v!=null)return new A.qU(C.fY(v,x.T))
u=t.aJl(w,s)
if(u!=null)return new A.qU(C.fY(C.a([new A.h0(u,u)],x.I),x.T))
throw C.y(A.hT("Unsupported escape sequence '\\"+w+"'",s))},
aJl(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d8G.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cu()!=null){w=s.cu()
w.toString
w=A.eY7(w)}else w=!1
if(w)throw C.y(A.hT("Octal escape sequences are not supported",e))
return 0}if(B.dSj.k(0,d))return new C.tz(d).gN(0)
if(d==="x")return s.aK7(2,e,"\\xHH")
if(d==="u"){if(s.cu()==="{"){s.hA(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cu()!=="}"))break
t=s.hA(0)
if(!A.er9(t))throw C.y(A.hT("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eP(t,null,16))>>>0
if(u>1114111)throw C.y(A.hT(r+D.m.n5(u,16),e))}if(s.cu()!=="}"||v===0)throw C.y(A.hT("Malformed '\\u{...}' Unicode escape",e))
s.hA(0)
if(u>=55296&&u<=57343)throw C.y(A.hT(r+D.m.n5(u,16),e))
return u}u=s.aK7(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hT("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aK7(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cu()
if(u==null||!A.er9(u))throw C.y(A.hT("Malformed '"+f+"' escape",e))
w+=this.hA(0)}return C.eP(w,null,16)},
bLh(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hA(0)
w=n.cu()==="^"
if(w)n.hA(0)
if(n.cu()==="]")throw C.y(A.hT("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cu()!=="]"))break
if(n.cu()==="[")t=n.lG(1)===":"||n.lG(1)==="."||n.lG(1)==="="
else t=!1
if(t)throw C.y(A.hT("POSIX character classes are not supported",n.b))
s=n.aJc()
if(n.cu()==="-"&&n.lG(1)!=="]"){r=n.b
n.hA(0)
if(n.cu()==="-")throw C.y(A.hT("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hT(m,l))
q=n.aJc()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hT("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hT("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.h0(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.h0(t,t))}}}if(n.cu()!=="]")throw C.y(A.hT(m,l))
n.hA(0)
o=w?A.dOv(v):A.a4K(v)
return new A.qU(C.fY(o,x.T))},
aJc(){var w,v,u,t=this,s=t.b,r=t.hA(0)
if(r==="[")throw C.y(A.hT("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cu()==="&")throw C.y(A.hT("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hT("Trailing '\\' inside character class",s))
w=t.hA(0)
if(w==="b")return new C.MV([8,!1,s,null])
if(w==="-")return new C.MV([45,!1,s,null])
v=$.eeb().h(0,w)
if(v!=null)return new C.MV([null,!0,s,v])
u=t.aJl(w,s)
if(u!=null)return new C.MV([u,!1,s,null])
throw C.y(A.hT("Unsupported escape '\\"+w+"' inside character class",s))}return new C.MV([new C.tz(r).gN(0),!1,s,null])}}
A.cN4.prototype={}
A.aL4.prototype={
gxw(d){return B.tE},
gatd(){return B.dRr},
arE(d){var w,v,u,t,s,r,q=this,p=null,o=q.aux(d)
A:{if(d instanceof A.pR){w=C.a([new A.Xh(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.CL){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1n(d.b,w,o)],x.L)
break A}if(d instanceof A.Mk){w=C.a([new A.a1o(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.B1){w=C.a([new A.Xr(d.b,o)],x.L)
break A}if(d instanceof A.AI)q.ac6("callRendererFunction")
if(d instanceof A.NR)q.ac6("agentFunctionResponse")
w=q.ac6(C.rQ(C.aA(d).a,p))}return w}}
A.aL5.prototype={
gxw(d){return B.bS},
arE(d){var w,v,u,t,s,r,q=this.aux(d)
A:{if(d instanceof A.pR){w=C.a([new A.Xh(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.CL){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.J)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1n(d.b,w,q)],x.L)
break A}if(d instanceof A.Mk){w=C.a([new A.a1o(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.B1){w=C.a([new A.Xr(d.b,q)],x.L)
break A}if(d instanceof A.AI){w=C.a([new A.WA(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.NR){w=C.a([new A.a5W(d.b,q)],x.L)
break A}w=this.ac6(C.rQ(C.aA(d).a,null))}return w}}
A.SZ.prototype={
gatd(){return C.dZ([this.gxw(this)],x.e)},
aRV(d){var w=null
if(this.gatd().k(0,d))return
throw C.y(A.cT("Invalid "+this.gxw(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aO,w,w,w))},
aux(d){var w=A.a5M(d.a)
this.aRV(w)
return w},
ac6(d){var w=null
return C.az(A.cT("Invalid "+this.gxw(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aO,w,w,w))}}
A.c10.prototype={
aQI(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.az(A.cT("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gc4(0).e2(0,new A.c11(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w)):u}}
A.yn.prototype={}
A.Xh.prototype={}
A.a1n.prototype={}
A.a1o.prototype={}
A.Xr.prototype={}
A.WA.prototype={}
A.a5W.prototype={}
A.aDR.prototype={
gu0(){var w=this,v=w.b
return v===$?w.b=new I.m4(w.c,w.$ti.i("m4<iq<1,jn>>")):v},
gacn(){var w,v=this,u=v.Q
if(u===$){w=v.gu0()
v.Q!==$&&C.aW()
u=v.Q=new A.bJW(w,D.lm,v.as,C.K(x.N,x.eu),D.eY)}return u},
XT(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bv(0,new C.aJ(d.a,e,u),new A.bxy(w,d,e,u))},
ci3(d){return this.XT(d,B.tE)},
c0M(d){var w,v,u,t
for(w=this.gu0(),v=w.$ti,u=new C.ba(w,w.gD(0),v.i("ba<b7.E>")),v=v.i("b7.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.l1("Catalog '"+d+"' is not supported by this processor. Supported: "+w.e2(w,new A.bxv(this),x.N).a5(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aXY(d,e){this.aQs(e,new A.bxx(this,d,!1))},
aXX(d){return this.aXY(d,null)},
ceI(d,e,f){return this.aQs(f,new A.bxw(this,d,!1))},
ceH(d){return this.ceI(d,!1,null)},
bZ3(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aQs(d,e){return this.bZ3(d,e,x.z)},
bWO(d){var w,v,u
try{v=A.ejm(d)
return v}catch(u){v=C.a2(u)
if(v instanceof A.id){w=v
this.Q4(w,d)
throw u}else throw u}},
bQA(d,e){var w,v,u,t
try{u=this.alz(d)
return u}catch(t){u=C.a2(t)
if(u instanceof A.id){w=u
v=A.ejk(w,d,e)
this.Q4(v,d)
throw C.y(v)}else throw t}},
bhB(d,e){var w,v,u,t,s
try{u=this.ayg(d,!1)
return u}catch(t){u=C.a2(t)
if(u instanceof A.id){w=u
u=d.a
s=A.bxk(u,"surfaceId")
v=w.kh(A.bxk(u,"functionCallId"),s)
this.Q4(v,u)
throw C.y(v)}else throw t}},
btN(){var w,v=this.d.c
if(v!=null)return v
w=this.gu0()
return!w.gae(w)&&w.cG(w,new A.bxl(this))?"1.0":"v0.9"},
Q4(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eJA(e,k.btN()),h=x.f.b(e)&&J.eS(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.eji(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.eji(e,"functionCallId")
r=A.eJx(d,i,h)
q=A.eJz(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.XK(A.Dx(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pU(w.b)
else k.a.r.m5(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bU(new A.bxj())}catch(l){}return w},
alz(d){var w,v,u,t=null,s=d instanceof A.mI,r=s?d:t
if(s)return new C.ang(r.aJ(),this.e.aQI(A.a5M(r.a)).arE(r))
if(x.f.b(d)){s=J.An(J.j0(d),new A.bxr())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bZ4(J.cL(w,s,x.X))
u=this.e.aQI(A.a5M(v.h(0,"version")))
u.aRV(A.a5M(v.h(0,"version")))
return new C.ang(v,u.arE(A.efd(C.bV(v,s,x.z))))}throw C.y(A.cT("Invalid JSON: Each message must be a JSON object with string keys; got "+J.bb(d).q(0)+".",t,"VALIDATION_FAILED",B.aO,t,t,t))},
bZ4(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.de(w)
q=!q.W(w,"theme")||!J.An(q.gc4(w),new A.bxu())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.e4F(v):null
if(u==null||u.ac(0,B.bS)<0)return d
q=x.N
t=x.X
s=C.ca(d,q,t)
t=C.bV(w,q,t)
t.H(0,"theme")
s.n(0,r,t)
return s},
ayg(d,e){var w,v
A.etg(d.a)
w=C.a([],x.o0)
for(v=J.ag(d.b);v.t();)w.push(this.bN5(v.gC(v),!1))
return w},
bN5(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.Xh){r.bq4(d)
break A}if(d instanceof A.a1n){w=r.aNO(d.b)
r.ayh(w,r.aAr(w,d.c,d.a))
break A}if(d instanceof A.a1o){v=d.b
w=r.aNO(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.R(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cT(t,q,"VALIDATION_FAILED",C.a([A.NM("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.Bh(0,v,d.d)
break A}if(d instanceof A.Xr){v=d.b
r.a.a8d(v)
r.gacn().c0A(v)
break A}if(d instanceof A.WA){if(r.cx){r.aAD(d,!1)
return q}r.aAD(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gacn().VN(new A.AI(v,d.c,d.d,d.a.c),new A.blq(!1),s)}if(d instanceof A.a5W)r.gacn().c78(new A.NR(d.b,d.a.c))}return q},
c0U(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.alz(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.J)(u),++s){r=u[s]
if(r instanceof A.WA)this.aAz(r,!1,w)}},
aAD(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.az(A.cT("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aO,v,v,v))}else w=v
this.aAz(d,!1,w)},
aAz(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.Y1(d.d),r=s.a,q=s.d
if(q==null)q=C.az(A.cT(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aO,v,v,v))
if(new A.bxc(this,d).$2(q,t).y.h(0,r)==null)C.az(A.cT(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aO,v,v,v))
w=A.cT(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aO,v,v,v)
throw C.y(w)},
bq4(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bUl(a6),a5=a4!=null
if(a5)a2.bnc(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.Dw("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.t,B.aO,a3,a3,a3))
if(a5&&a6.a.ac(0,B.bS)<0)a2.ci3(a4).ci1(a6.d)
w=C.el()
m=a2.$ti
l=m.i("o<iq<1,jn>>")
k=C.a([],l)
for(j=a2.gu0(),i=j.$ti,j=new C.ba(j,j.gD(0),i.i("ba<b7.E>")),h=a6.a,g=h.c,i=i.i("b7.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.HA(e.c,g))k.push(f)}j=a2.r
j=(j==null?a2.f:j).r
if(j==null)j="root"
i=a6.w
f=C.a([],x.dz)
e=C.a([],x.ow)
d=C.a([],x.ec)
a0=C.a([],x.il)
l=C.a([],l)
if(a5)l.push(a4)
D.c.v(l,k)
a5=x.N
m=new A.tJ(n,a4,A.eNQ(n,g,l,m.c),new A.lU(f,x.oO),g,j,A.egP(),new A.aJM(C.K(a5,x.fQ),new A.lU(C.a([],x.mD),x.iT),new A.lU(C.a([],x.eE),x.cj),a4),a3,256,new A.lU(e,x.aK),new A.lU(d,x.bo),new A.lU(a0,x.du),m.i("tJ<1>"))
A.VA(i)
m.e=A.rt(A.b6L(i),a3,x.b)
w.sfc(m)
v=null
u=a6.f
if(u!=null&&J.aq(u)!==0)try{v=a2.aAr(w.bq(),u,h)}catch(a1){w.bq().m()
throw a1}o.anQ(w.bq())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.ds(s),m=m.gU(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
j=k.a(i.z.h_(0,"/"))
j=j==null?a3:J.cL(j,a5,l)
q=C.bV(j==null?D.zE:j,a5,l)
if(r.b==null)J.ll(q,"")
else J.bp(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
i.z.Bh(0,"/",q)}else{j=r.a
j=C.a5(j,"~","~0")
p=C.a5(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.az(C.ys(j.a))
i.z.Bh(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.ayh(w.bq(),v)}catch(a1){o.a8d(n)
throw a1}},
bUl(d){var w=null,v=d.c
if(typeof v=="string")return this.c0M(v)
if(d.a.ac(0,B.bS)<0)throw C.y(A.cT("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return w},
bnc(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.HA(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.l1("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bOm(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cw(this.$ti.i("iq<1,jn>")).i("kQ<1,2>")
t=C.K(r,x.ht)
for(r=new C.BE(q.gU(0),d.gaYP(),w.i("BE<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.kz(q.bv(0,s.a,new A.bxn(s)),new A.bxo(t))}return t},
bov(d,e){var w,v,u,t,s=x.N,r=C.ar(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.J)(e),++v){u=J.v(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cw(this.$ti.i("iq<1,jn>")).i("kQ<1,2>")
t=C.K(s,x.dx)
for(s=new C.BE(r.gU(0),d.gaYP(),w.i("BE<1,2>")),w=w.y[1];s.t();){r=s.a
J.kz(this.alC(r==null?w.a(r):r),new A.bxi(t))}return t},
alC(d){return this.z.bv(0,d.a,new A.bxs(d))},
aNO(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.Dw("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.t,B.aO,null,null,d))
return w},
aAr(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ac(0,B.bS)>=0)for(w=0;w<a8.length;++w){v=J.v(a8[w],"id")
if(typeof v=="string"&&!A.xE(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.ejn(A.cT(u,a4,"VALIDATION_FAILED",C.a([A.NM("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bPo(a8[w],w,a7,a9))
r=C.I(a6.gc0N(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p)r.push(C.bh(J.v(s[p],a5)))
o=a3.bOm(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.c0T(s,n,o,q)
l=a7.b
k=x.N
j=C.ar(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.J)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("W<1>")
g=C.cs(new C.W(j,new A.bx9(a3,a7),r),r.i("L.E"))
r=g.a
if(r===0)return new C.a3B(o,s,a9)
if(m!=null&&i&&r===1&&g.gdm(0)===l.a){r=C.K(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.J)(s),++p){f=s[p]
i=J.R(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.n(0,v,C.bk(a0?a1:d))}if(A.f2q(s,o,a3.alC(l),m.gcdy(),q,new A.bxa(r,a6)))return new C.a3B(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fe(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aN(s,new A.bxb(i))){h=i.aJ()
a2=C.uS(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.n(0,a5,i)
t.push(a2)}}r=C.I(s,x.G)
D.c.v(r,t)
A.f28(s,o,a3.bov(a7,r),t,q,a7.a)
return new C.a3B(o,s,a9)},
ayh(d,e){var w
A.De(new A.bx8(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bhw(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ac(0,B.bS)>=0
v=w?B.dQV:B.dR2
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.J)(u),++n){m=u[n]
l=J.R(m)
k=l.h(m,"id")
k.toString
C.bk(k)
j=l.h(m,"component")
j.toString
C.bk(j)
i=w?C.bh(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bV(g,r,o)
break A}f=h
break A}h=f}f=C.K(r,q)
for(l=l.gc3(m),l=l.gU(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.n(0,d,e.b)}a0=a3.Mo(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.rI(a1.c)===a0){A.De(new A.bx7(a1,f,h))
continue}if(l)a2.aca(k)
a2.aQJ(A.egx(k,j,f,i,h))}},
bPo(d,e,f,g){var w,v,u,t
try{u=this.bPn(d,f,g)
return u}catch(t){u=C.a2(t)
if(u instanceof A.me){w=u
throw C.y(A.ejn(w,e,f.a))}else if(u instanceof A.id){v=u
throw C.y(v.rP(f.a))}else throw t}},
bPn(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.R(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cT("Component missing an 'id'.",s,r,B.aO,s,"/id",s))
w=o.h(d,q)
v=f.ac(0,B.bS)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cT("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aO,s,p,s))
u=e.Q.a.h(0,n)
C.bh(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cT("Cannot create component "+n+" without a 'component' type.",s,r,B.aO,s,p,s))
if(v&&o)throw C.y(A.cT("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aO,s,p,s))
if(!v){o=C.ca(d,x.N,x.X)
o.n(0,q,t)
this.XT(e.Mo(s,"Component '"+n+"'"),f).aZJ(o)
return o}return this.bPx(d,n,t,e,f)},
bPx(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.btF(d,e,f,g),j="Component '"+e,i=g.Mo(k,j+"'"),h=i.a86(f)
if(k!=null&&!J.eS(d,"@catalogId")&&h.k(0,m)){w=C.cs(h,x.N)
w.H(0,m)
h=w}v=i.aqL(f)
u=A.eJE(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.jh(J.j0(t),new A.bxp())){w=C.n(u.a)
throw C.y(A.cT(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aO,n,"/"+w,n))}A.VA(t)}o.XT(i,a0).aZJ(o.boq(d,i,g,h))
j=x.N
w=C.dZ(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.K(j,x.X)
for(r=J.ds(d),r=r.gU(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.n(0,p,q.b)}o.bY4(j,e,i,i===g.b,new A.bxq(o,g),a0,"in component '"+e+"'")
return A.eJG(d,h,k,t,v,f)},
btF(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.de(d)
if(q.W(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cT("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aO,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a86(f).k(0,r)
if(v!==!0&&q.W(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cT("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aO,t,"/catalogId",t))
return w}return t},
boq(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.de(d)
v=w.W(d,n)&&w.W(d,o)}else v=!1
u=g.k(0,o)||v
w=C.K(x.N,x.X)
for(t=J.de(d),s=t.gc3(d),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.n(0,q,r.b)}if(v)w.n(0,n,t.h(d,n))
else if(e!==f.b)w.n(0,n,e.a)
return w},
aQ5(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bxt(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.R(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eS(d,"@path"))A.eJC(d,p+" at "+l,l)
t=l.length===0?null:J.v(d,"@call")
if(typeof t=="string")this.bnr(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.ds(d),w=w.gU(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a5(s,"~","~0")
s=v+C.a5(s,"/","~1")}else s=l
q.$2(r,s)}},
bY4(d,e,f,g,h,i,j){return this.aQ5(d,B.cAS,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bHq(d,e,f,g){var w,v,u
A:{w=d instanceof A.jn
if(w){v=f
u=B.WI}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.WH===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
bnr(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.R(d),e=f.h(d,j)
if(f.W(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cT(f,i,h,B.aO,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.W(d,"args")){f=B.mL
break A}if(x.f.b(s)){f=J.cL(s,x.N,x.X)
break A}if(r)C.az(A.cT(g+" has null 'args', and 'args' must be an object.",i,h,B.aO,i,a8+"/args",i))
f=C.az(A.cT(g+" has non-object 'args'.",i,h,B.aO,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cT(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aO,i,a8,i))
if(D.b.R(a0,"@")){A.eJH(a0,f,d,g,a8)
if(a3)this.XT(a6,b1).aZK(d)
return}w=new A.bxg(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bh(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("o<iq<1,jn>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.J)(a1),++o){n=a1[o]
if(n.y.W(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cT(m,i,h,C.a([A.NM("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.J)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a2(l)
if(k instanceof A.me){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a2K.prototype={
a8P(d,e){return C.az(C.bU("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.bfD.prototype={}
A.Z8.prototype={
P(){return"NodeState."+this.b}}
A.jo.prototype={
b2K(d){var w
if(this.Q)return
w=this.r
if(!A.f_n(w.cu(),d))w.mq(0,d)},
m(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bQI(w[v])
u.z=null
u.x.x8(u.a)},
bQI(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a2(u)
v=C.ak(u)
t=$.eeq()
t.cv(D.PI,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aJ(){var w,v,u,t=this,s=t.f
if(s!==B.o0)return C.a6(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a6(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cu()
if(v!=null)w.n(0,"metadata",v)
for(s=J.ds(t.r.cu()),s=s.gU(s);s.t();){u=s.gC(s)
w.n(0,u.a,A.dSj(u.b))}return w},
$inp:1}
A.caa.prototype={
x8(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.I(o,x.kH)
D.c.a9(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.J)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a2(q)
u=C.ak(q)
p=$.eeq()
p.cv(D.PI,t,v,u)}}}}}
A.lr.prototype={
ax9(d){return this.as===d?this.at:null},
gwS(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.LG(C.a(v.x.split("/"),w),new A.bhy(),new A.bhz())
s=$.exh()
r=s.b.test(t)?C.b8(t,null):null
if(r!=null)return r}return null},
aRw(d){var w,v,u=this.y
u=u!=null&&u.ac(0,B.bS)>=0
w=x.N
v=x.X
return u?C.a6(["@path",d],w,v):C.a6(["path",d],w,v)},
Wg(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ac(0,B.bS)>=0)w=typeof J.v(d,"@path")=="string"
else{w=J.R(d)
w=typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")}return w},
Wh(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ac(0,B.bS)>=0
v=J.R(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
TZ(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ac(0,B.bS)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.ag(d);w.t();)i.push(l.TZ(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.R(d)
if(typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")&&!w.W(d,"@path"))return l.aRw(C.bk(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.K(v,t)
for(w=w.gc3(d),w=w.gU(w);w.t();){r=w.gC(w)
q=r.a
p=J.fU(q)
if(!p.u(q,k))s.n(0,p.q(q),r.b)}w=C.K(v,t)
if(i.b(u))for(i=J.ds(u),i=i.gU(i);i.t();){v=i.gC(i)
w.n(0,J.a_(v.a),l.TZ(v.b))}s.n(0,k,w)
return s}if(typeof v=="string"){o=C.bk(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.R(o,"@")?l.as:null
w=x.N
v=x.X
t=C.K(w,v)
t.n(0,"@call",o)
if(n!=null)t.n(0,j,n)
else if(m!=null)t.n(0,j,m)
w=C.K(w,v)
if(i.b(u))for(i=J.ds(u),i=i.gU(i);i.t();){v=i.gC(i)
w.n(0,J.a_(v.a),l.TZ(v.b))}t.n(0,k,w)
return t}i=C.K(x.N,x.X)
for(w=w.gc3(d),w=w.gU(w);w.t();){v=w.gC(w)
i.n(0,J.a_(v.a),l.TZ(v.b))}return i},
anu(d){var w,v,u,t=null
for(w=J.ag(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.R(v,"@")&&!D.b.R(v,"@@")&&!B.I_.k(0,v)
else u=!1
if(u)throw C.y(A.cT(y.J+v+y.R+B.I_.a5(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aO,t,t,t))}},
AK(d){var w,v,u
if(D.b.R(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cT(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a4J(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a4E()
return f?B.fo:k}w=l.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eS(d,"@path")){w=l.AK(A.e5y(A.t9(d)).a)
l.Pj(w)
return l.a.h_(0,w)}if(w&&J.eS(d,"@call")){v=l.amy(d)
if(v instanceof A.mH){l.al6(v)
return f?B.fo:k}u=A.Y1(A.t9(d))
if(l.ch&&!D.b.R(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.K(x.N,x.z)
for(w=u.b,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.a4J(r.b,t,!0))}if(A.zX(s,B.fo))return f?B.fo:k
if(A.zX(s,B.oq))return f?B.oq:k
q=l.btg(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.t9(d)
w=J.de(p)
l.anu(w.gc4(p))
if(!l.qx(d,e))return d
q=C.K(x.N,x.z)
for(w=w.gc3(p),w=w.gU(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.R(n,"@@")?D.b.aw(n,1):n
q.n(0,m,l.a4J(o.b,t,f))}return q}}else{if(l.Wg(d)){w=l.AK(C.bk(J.v(x.f.a(d),"path")))
l.Pj(w)
return l.a.h_(0,w)}if(l.Wh(d)){u=A.Y1(A.t9(x.f.a(d)))
s=C.K(x.N,x.z)
for(w=u.b,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.SR(r.b,t))}q=l.aDg(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.t9(d)
if(!l.qx(d,e))return d
q=C.K(x.N,x.z)
for(w=J.ds(p),w=w.gU(w),t=e+1;w.t();){o=w.gC(w)
q.n(0,o.a,l.SR(o.b,t))}return q}}if(x.j.b(d)){if(!l.qx(d,e))return d
w=[]
for(t=J.ag(d),o=e+1;t.t();)w.push(l.a4J(t.gC(t),o,f))
return w}return d},
SR(d,e){return this.a4J(d,e,!1)},
qx(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.jh(d,new A.bh3(v,e))
if(x.f.b(d)){if(v.Wg(d)||v.Wh(d))return!0
w=v.y
if(w!=null&&w.ac(0,B.bS)>=0&&J.jh(J.j0(d),new A.bh4()))return!0
return J.jh(J.hJ(d),new A.bh5(v,e))}return!1},
JC(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a4E()
w=f?B.fo:o
return A.rt(w,o,x.X)}w=p.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eS(d,"@path"))return p.aQn(p.AK(A.e5y(A.t9(d)).a))
if(w&&J.eS(d,"@call")){v=p.amy(d)
w={}
w.a=null
if(v instanceof A.mH){w.a=v
return A.A3(new A.bhq(w,p,f),x.X)}return p.aL1(A.Y1(A.t9(d)),e,f,n)}if(w){u=A.t9(d)
w=J.de(u)
p.anu(w.gc4(u))
if(!p.qx(d,e))return A.rt(d,o,x.X)
t=C.K(x.N,x.kr)
for(w=w.gc3(u),w=w.gU(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.R(q,"@@"))q=D.b.aw(q,1)
t.n(0,q,p.JC(r.b,s,f,n))}return A.A3(new A.bhr(t),x.X)}}else{if(p.Wg(d))return p.aQn(p.AK(C.bk(J.v(x.f.a(d),"path"))))
if(p.Wh(d))return p.aL1(A.Y1(A.t9(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.t9(d)
if(!p.qx(d,e))return A.rt(d,o,x.X)
w=C.K(x.N,x.kr)
for(t=J.ds(u),t=t.gU(t),s=e+1;t.t();){r=t.gC(t)
w.n(0,r.a,p.bPv(r.b,s,n))}return A.A3(new A.bhs(w),x.X)}}if(x.j.b(d)){if(!p.qx(d,e))return A.rt(d,o,x.X)
w=C.a([],x.j4)
for(t=J.ag(d),s=e+1;t.t();)w.push(p.JC(t.gC(t),s,f,n))
return A.A3(new A.bht(w),x.X)}return A.rt(d,o,x.X)},
a4K(d,e){return this.JC(d,e,!1,!1)},
bPu(d,e,f){return this.JC(d,e,f,!1)},
bPv(d,e,f){return this.JC(d,e,!1,f)},
aL1(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.K(x.N,x.kr)
for(w=d.b,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.n(0,r,this.JC(q,t,u&&v.ac(0,B.bS)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.A3(new A.bhn(A.A3(new A.bho(p,this,d,o,new A.bhp(p),f,g),w)),w)},
amy(d){var w=null,v=J.R(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ac(0,B.bS)>=0)||typeof u!="string"||!D.b.R(u,"@")||!v.W(d,"catalogId"))return w
return new A.mH(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
al6(d){this.d.$1(d)
return null},
ahj(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ac(0,B.bS)>=0&&J.xJ(f,"@")&&!J.D(f,"@index")){o=A.ji("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aGA(d,e)
return m}catch(l){m=C.a2(l)
if(m instanceof A.HU){w=m
v=i.aLw(w,f)
if(v==null)throw l
if(a0)k=n&&o.ac(0,B.bS)>=0?i.r:h
else k=h
u=k
if(!A.e5C(e)){if(u==null)throw l
A.egN(g,e)}t=A.e5z(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aWK(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.egM(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aZh?o.cx:e
q=i.bfC(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.egM(q,a1)
return o}else throw l}}catch(l){p=C.a2(l)
if(i.ch&&A.dZN(p))throw l
i.Jz(p,g)
o=a1?B.fo:h
return o}},
aDg(d,e){return this.ahj(d,e,!1,!1,null,null,null)},
btg(d,e,f){return this.ahj(d,e,!1,f,null,null,null)},
bTQ(d,e){var w=new A.ctU(A.rt(null,null,x.X),A.rt(0,null,x.S))
d.d2(new A.bhw(w),new A.bhx(this,w,e),x.H)
return w},
a4E(){var w=null,v=new A.mH(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aQn(d){this.Pj(d)
return this.a.cib(d,x.K)},
Pj(d){var w=this.e
if(w==null||this.a.aFU(A.bhF(d))||!this.f.E(0,d))return
w.$1(d)},
aGA(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ac(0,B.bS)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.az(A.ji("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwS(0)
if(v==null)C.az(A.cT("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aO,p,p,p))
return m?v:v+C.i2(w)}if(e.a>1000)throw C.y(A.ji("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ac(0,B.bS)>=0?d.d:p
if(u==null){if(l&&m.ac(0,B.bS)>=0&&q.as!=null){t=q.bZ2(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.ax9(u)
if(s!=null){t=q.TU(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.TU(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aLw(d,e){var w=this.y
if(!(w!=null&&w.ac(0,B.bS)>=0)||D.b.R(e,"@"))return null
if(d.Q!==e)return null
return d.f},
Jz(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a2w
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mH(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.id?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mH){u=d
break A}if(d instanceof A.Ao){u=d instanceof A.HU&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mH(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.id){u=new A.mH(e,s,d.a,r,d,s,s)
break A}u=new A.mH(e,s,J.a_(d),r,d,s,s)
break A}this.d.$1(u)},
bfC(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aWK(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.e5z(s,e,f)
q=new A.a1J(s,A.rt(null,null,x.X),A.rt(0,null,x.S))
m.d.n(0,r,q)
w=new A.Pv(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a2(p)
t=C.ak(p)
m=C.A_(u,t)
o=new C.b0($.bc,x.ny)
o.nm(m)
v=o}v.d2(new A.bh_(n,q,r),new A.bh0(n,new A.bh1(n,r,q),q,d),x.H)
return q},
cgv(d){return A.A3(new A.bhB(this.bPu(d,0,!0)),x.i2)},
Co(d,e,f,g){return this.bte(d,e,f,g)},
btd(d,e,f){return this.Co(d,e,null,f)},
bte(b6,b7,b8,b9){var w=0,v=C.m(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Co=C.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fo:null
if(b7>1000){q.a4E()
u=b3
w=1
break}a4=q.amy(b6)
if(a4 instanceof A.mH){q.al6(a4)
u=b3
w=1
break}p=A.Y1(A.t9(b6))
a5=p.b
a6=C.M(a5).i("bw<1,2>")
a7=C.I(new C.bw(a5,a6),a6.i("L.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.J)(a5),++a8){l=a5[a8]
J.be(m,l.b)}a5=q.y
a5=a5!=null&&a5.ac(0,B.bS)>=0
k=q.ale(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$Co)
case 10:w=8
break
case 9:c2=k
case 8:n=c2
t=2
w=6
break
case 4:t=3
b4=s.pop()
j=C.a2(b4)
q.Jz(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ac(0,B.bS)>=0)if(!J.jh(n,A.etz())){a6=b8==null?null:b8.ga6v()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.K(x.N,x.z)
for(b0=0;b0<J.aq(o);++b0)a6.n(0,J.v(o,b0).a,J.v(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ac(0,B.bS)>=0&&D.b.R(p.a,"@")&&p.a!=="@index"){m=A.ji("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aGA(p,i)}catch(c0){a6=C.a2(c0)
if(a6 instanceof A.HU){d=a6
f=q.aLw(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ac(0,B.bS)>=0?q.r:null
g=b1
if(g==null)throw c0
A.egN(p.a,i)
m=d
b2=i
e=m instanceof A.aZh?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a2(c0)
a1=C.ak(c0)
q.Jz(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Pv(p.a,e,p.c,f,!0)),$async$Co)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$Co)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a2(b5)
a3=C.ak(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.pE&&m.f===B.t9)){m=b8==null?null:b8.ga6v()
m=m===!0}else m=!0
if(m){u=B.fo
w=1
break}m=g!=null?a2:new A.a2w(a2,a3)
q.Jz(m,p.a)
u=B.fo
w=1
break
w=14
break
case 11:w=2
break
case 14:if(x.a.b(h)){m=h
h=m.gB(m)}u=h
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Co,v)},
aKW(d,e,f,g){var w,v,u=this
if(e>1000){u.a4E()
return g?B.fo:null}w=u.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eS(d,"@path")){w=u.AK(A.e5y(A.t9(d)).a)
u.Pj(w)
return u.a.h_(0,w)}if(w&&J.eS(d,"@call"))return u.aKT(d,e,f,g)
if(w){v=A.t9(d)
u.anu(J.j0(v))
if(!u.qx(d,e))return d
return u.aKV(v,e,f,g,!0)}}else{if(u.Wg(d)){w=u.AK(C.bk(J.v(x.f.a(d),"path")))
u.Pj(w)
return u.a.h_(0,w)}if(u.Wh(d))return u.bPg(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.t9(d)
if(!u.qx(d,e))return d
return u.bPh(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qx(d,e))return d
return u.ale(d,e+1,f,g)}return d},
bPi(d,e,f){return this.aKW(d,e,null,f)},
aKT(d,e,f,g){var w=this.Co(A.t9(d),e,f,!0)
if(g)return w
return w.b8(new A.bh8(),x.X)},
bPg(d,e,f){return this.aKT(d,e,null,f)},
aKV(d,e,f,g,h){var w=J.de(d),v=new A.bha(h,J.kA(w.gc4(d))),u=this.ale(J.kA(w.geD(d)),e+1,f,g)
return x.e7.b(u)?u.b8(v,x.P):v.$1(u)},
bPh(d,e,f,g){return this.aKV(d,e,null,f,g)},
ale(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.c2n(f),m=J.R(d),l=C.db(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.bhl(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga6v()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aKW(m.h(d,w),e,n,g)}catch(p){u=C.a2(p)
t=C.ak(p)
n.b=!0
if(J.aq(k)===0)throw p
return C.er(k,!1,r).b8(new A.bhh(u,t),x.W)}if(s.b(v)){o=w
J.be(k,v.d2(new A.bhi(j,o),new A.bhj(n),r))}else j.$2(w,v)}if(J.aq(k)===0)return l
return C.er(k,!1,r).b8(new A.bhk(l),x.W)},
bPj(d,e,f,g){var w,v,u,t=[],s=new A.bhb(t,f),r=new A.bhe(this,d,e,f,new A.bhd(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.bhc(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aZR(){var w=this
return A.a8n(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
TU(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.ax9(d):null
else w=e
return A.a8n(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bZ2(d){return this.TU(d,null)},
aYO(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a6(["event",C.a6(["name",d,"context",C.K(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bV(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.v(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aKU(C.bV(s,v,u),e)
if(x.c4.b(q))return q.b8(new A.bhA(t),x.dZ)
if(q==null)return p
w=C.ca(t,v,u)
w.n(0,"event",q)
return w}if(t.W(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aKU(t,e)}return p},
aKU(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bV(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.ag(J.j0(m));v.t();)w.push(J.a_(v.gC(v)))
u=w}else u=D.t
t=n.W(0,o)
s=new A.bh9(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hJ(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ac(0,B.bS)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.J)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bPj(w,0,l,v)
return x.e7.b(p)?p.b8(s,x.dZ):s.$1(p)}}
A.aU0.prototype={
q(d){return"<"+this.a+">"},
gbJ(d){return this.a}}
A.a2w.prototype={$ibD:1}
A.c2n.prototype={
ga6v(){if(!this.b){var w=this.a
w=w==null?null:w.ga6v()
w=w===!0}else w=!0
return w}}
A.ctU.prototype={}
A.a1J.prototype={}
A.ahP.prototype={
aWK(d,e,f){var w
if(!A.e5C(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.e5z(d.a,w,f))},
b3h(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.n(0,d,e)
for(v=new C.fe(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.M(w).i("bz<1>")
v=C.I(new C.bz(w,v),v.i("L.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.J)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aZh.prototype={}
A.DQ.prototype={
P(){return"Behavior."+this.b}}
A.kM.prototype={}
A.ob.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.ob&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aU(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aJ(){return C.a6(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.aBv.prototype={
ww(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.lm(0,w.gbIf())
w.aKb()},
bIg(d){return this.aKb()},
aKb(){if(this.x)return
A.De(new A.boW(this))},
aCz(){var w,v=this.f,u=C.I(v,x.lD)
D.c.a9(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.J)(u),++w)u[w].$0()},
ahP(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.lm(0,new A.bpp(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aKY(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.m_&&c7.d)
else w=!1
if(w)return c7.a===B.m_?B.at8:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ac(0,B.bS)>=0
t=w.a4K(c6,0)
if(x.f.b(c6))if(u)w=J.eS(c6,c1)
else{w=J.de(c6)
w=w.W(c6,c2)&&!w.W(c6,c3)}else w=!1
if(w)s=C.bk(J.v(c6,u?c1:c2))
else s=c0
w=new A.bpd(b9,c7,s)
r=b9.ahP(t,new A.boZ(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a5(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.kF.jG(p.b,c6))return p.a
v=new A.bp_(b9,c6)
w.n(0,q,new C.aX9(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.R(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.An(w.gc4(c6),new A.bp0())}else w=!1
if(w){w=C.bV(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.az(A.cT('ChildListTemplate "componentId" must be a String, got '+J.bb(o).q(0)+".",c0,c4,B.aO,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.az(A.cT('ChildListTemplate "path" must be a String, got '+J.bb(n).q(0)+".",c0,c4,B.aO,c0,c0,c0))
w=b9.a.c
v=new A.bp8(b9,new A.bf5(o,n))
r=b9.ahP(w.a4K(w.aRw(n),0),new A.bp1(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.qN(c6,1e4)
v=w.$ti.i("ab<au.E,ob>")
w=C.I(new C.ab(w,new A.bp2(b9),v),v.i("au.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dE(c6,x.X):D.kU
l=C.a([],x.kc)
k=new A.boX(l)
j=new A.bpa(b9,c8,k)
for(w=J.R(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.jh(J.j0(a1),new A.bp3())){a2=C.I(c8,d)
a2.push(D.m.q(a0))
a2=D.c.a5(a2,"/")
i.pU(A.Dx(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.bb(a1).q(0)+".","/"+a2,e))
continue}a2=J.de(a1)
a3=a2.W(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.de(a3)
if(!(a4.W(a3,c1)&&!a4.W(a3,"@call"))){a4=a4.W(a3,c2)&&!a4.W(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a_(a6).length!==0?J.a_(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wL)
a2=new A.bp9(a9,a8)
b1=b9.ahP(h.cgv(a3),new A.bp4(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bp5(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.K(w,x.z)
b3=c7.b
if(b3==null)b3=C.K(w,x.o)
for(v=J.ds(c6),v=v.gU(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.kM(B.x6,c0,c0,!1,!1)
i=i.b
h=C.I(c8,w)
h.push(b4)
b6=b9.aKY(i,b5,h,!1,b2)
if(b5.a!==B.tO)b2.n(0,b4,b6)}for(w=new C.bw(b3,C.M(b3).i("bw<1,2>")).gU(0);w.t();){b7=w.d
if(b7.b.a===B.m_&&!b2.W(0,b7.a))b2.n(0,b7.a,B.at8)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kM(B.x6,c0,c0,!1,!1)
w=J.eCp(c6)
return w.gc3(w).e2(0,new A.bp6(b9,b8,c8,!1),x.X).bA(0)
case 4:return c6}},
aKX(d,e,f,g){return this.aKY(d,e,f,g,null)},
an8(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.e()
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mq(0,this.bo_(u,d,e))},
bo_(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bV(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.R(p)
if(s.b(m.h(p,n)))l=C.bV(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iw(r.a(m.h(p,n)),!0,q):C.K(w,v)
m.n(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eP(n,i,i)
m=J.R(p)
if(s.b(m.h(p,k)))l=C.bV(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iw(r.a(m.h(p,k)),!0,q):C.K(w,v)
m.n(p,k,l)
p=m.h(p,k)}}j=D.c.gam(e)
if(s.b(p))J.bp(p,j,f)
else if(t.b(p))J.bp(p,C.eP(j,i,i),f)
return u},
a51(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.vw(x.gF),g=f==null
h.v(0,g?C.ar(x.K):f)
if(d==null||!h.E(0,d))return new A.kM(B.x6,i,i,!1,!1)
w=j.d
w===$&&C.e()
v=w.li(d)
if(w.ac1(v) instanceof A.wv)return new A.kM(B.aHg,i,i,!1,!1)
if(D.c.aN(v,new A.bpf(f)))return new A.kM(B.x6,i,i,!1,!1)
h.v(0,v)
if(w.c9G(v))return new A.kM(B.tO,i,i,!1,!1)
if(A.qI(v,"/$defs/Action"))return new A.kM(B.X3,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ac(0,B.bS)>=0
s=j.bo7(d)
if(A.qI(v,"/$defs/DynamicBoolean"))return new A.kM(B.m_,i,i,!0,!1)
if(A.qI(v,"/$defs/DynamicString")&&!D.c.aN(B.a7s,new A.bpg(j,v))&&!D.c.aN(s,new A.bph(j,t)))return new A.kM(B.m_,i,i,!1,!0)
if(D.c.aN(B.a7s,new A.bpi(j,v)))return new A.kM(B.m_,i,i,!1,j.bDu(d,e,f))
if(!g&&D.c.aN(v,A.f4t()))return new A.kM(B.X3,i,i,!1,!1)
if(D.c.aN(s,new A.bpj(j,t))){r=D.c.aN(s,new A.bpk(j,t))
q=D.c.aN(s,new A.bpl(j,t))
p=D.c.aN(s,new A.bpm(j,t))
o=D.c.aN(s,new A.bpn(j,t))
g=r&&!q
return new A.kM(B.m_,i,i,g,!r&&p&&!o)}n=w.M9(v)
if(D.c.aN(v,new A.bpo())||n.a!==0){m=C.K(x.N,x.o)
for(g=new C.bw(n,C.M(n).i("bw<1,2>")).gU(0);g.t();){l=g.d
w=l.a
m.n(0,w,j.a51(l.b,w,h))}return new A.kM(B.BB,m,i,!1,!1)}k=w.aa2(0,v)
if(k!=null)return new A.kM(B.aHh,i,j.a51(k,i,h),!1,!1)
return new A.kM(B.x6,i,i,!1,!1)},
bRp(d){return this.a51(d,null,null)},
bDu(d,e,f){var w,v,u,t,s,r,q,p,o=new C.vw(x.gF)
o.v(0,f==null?B.dRK:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.R(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.jh(r,new A.boV(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.e()
p=s.li(C.a6(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
IE(d,e){var w,v,u,t,s=this.d
s===$&&C.e()
w=s.li(d)
if(A.qI(w,"/$defs/DataBinding")||A.qI(w,"/$defs/FunctionCall"))return!0
v=s.M9(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bo7(d){var w=C.a([],x.d)
new A.boU(this,new C.vw(x.gF),w).$1(d)
return w},
bWH(d){var w,v,u=J.R(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bPD(d){var w,v,u,t,s=J.v(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.e()
v=x.N
u=w.li(C.a6(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.R(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
T0(d){return this.bQK(d)},
bQK(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$T0=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aZR().btd(d,0,!1),$async$T0)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a2(h)
if(q instanceof A.pE&&q.f===B.t9){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pE?q.e:null
l=r.a
k=l.a
j=q instanceof A.pE?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pU(A.Dx(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$T0)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$T0,v)},
bPp(d,e,f){var w=d.aYO(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.Wg(e))return d.aYO(d.SR(e,0),f)
return null},
m(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.v_(0)
v.r=null
v.aCz()}}
A.am8.prototype={}
A.ac8.prototype={
bbW(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.a_3(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.lm(0,new A.bzQ(v))
v.y!==$&&C.bQ()
v.y=w
u=u.c.lm(0,new A.bzR(v))
v.z!==$&&C.bQ()
v.z=u
v.a4Z(new A.bzS(v))},
a4Z(d){var w=this
if(w.as)return;++w.CW
try{A.De(d)}finally{if(--w.CW===0&&w.at)w.m()}},
al5(d,e,f,g){var w
if(!this.cx.bv(0,new C.X(e,f),new A.bzO()).E(0,d))return
w=this.a
w.pU(A.Dx(d,null,null,g,null,w.a))},
bP2(d){var w
if(this.as)return
w=this.a
w.pU(A.egw(w,d))},
bP4(d){if(this.as||!this.db.E(0,d))return
this.a.apt(new A.VQ("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bP5(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pU(A.Dx("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
ahy(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bOg()
w.bUx()},
bOg(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("jo<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.I(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.J)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.H(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a3l(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bUx(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Ig(new A.bzP(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bP5()},
a0q(d){var w,v,u,t=this.$ti.i("o<jo<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bs(u,C.M(u).i("bs<2>")))}return s},
m(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.De(new A.bzT(w))},
afB(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bHy(v.a.y,"/",B.dKJ,null)
if(w.Q||!v.d.W(0,w))return
v.Q=v.d.h(0,w)
v.c.mq(0,w)},
bId(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.afB()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gU(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a3l(u)}}finally{--r.ch
r.ahy()}},
bIe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cR(q,new A.bzM(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("jo<1>")
w=C.ar(q)
v=!1
q=C.I(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.J)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.be(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.mq(0,null)
j.PY(t)
if(o.h(0,q.y)!=null)j.afB()}}for(q=w,q=C.ce(q,q.r,C.M(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a3l(r)}}finally{--j.ch
j.ahy()}},
aI8(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aKs(j.aJy(d,e,B.RU,a1),f,a1,g,B.zF)
if(g!=null){j.w.bv(0,d,new A.bzC(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.rI(h.c)}catch(p){i=C.a2(p)
if(i instanceof A.Ao){v=i
j.al5("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aKt(j.akv(d,e,B.RV,A.A3(new A.bzD(h),x.b),a1,i),h,f,a1,g,B.zF).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.al5("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aKt(j.akv(d,e,B.RV,A.A3(new A.bzE(h),x.b),a1,i),h,f,a1,g,B.zF).a}j.cx.H(0,new C.X(d,e))
n=w.cgx(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.bfD(i,h,A.f2W(i,e,A.eF0(i),a0,j.gbP1(),j.gbP3(),n))
n=A.ejy(A.er3(d,e,a1),d,h.b,e,B.mL,o,B.o0,A.A3(new A.bzF(h),x.b),j.$ti.c)
n.y=t
s=j.akV(n,h,f,a0,a1,g,w.gasj().aUk(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.aBv(i,n,C.a([],x.u),C.K(m,x.lQ))
k=i.a
i=i.b
w=k.rI(i.c)
k=w.gacS()
l.d=A.eM7(n,w.gKE(),k)
i=A.eI0(l.bRp(n),w.aqL(i.b))
l.c!==$&&C.bQ()
l.c=i
m=A.rt(C.K(m,x.z),null,x.P)
l.e!==$&&C.bQ()
l.e=m
l.ww()
r=l}catch(p){j.PY(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.m()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.e()
q=i.adO(new A.bzG(j,s))}catch(p){r.m()
j.PY(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.m()}else s.y=q
return s.a},
bHy(d,e,f,g){return this.aI8(d,e,f,g,null,1)},
bop(d){var w,v
try{w=this.a.rI(d.c).x.h(0,d.b)
return w}catch(v){if(C.a2(v) instanceof A.Ao)return null
else throw v}},
akv(d,e,f,g,h,i){return A.ejy(A.er3(d,e,h),d,i,e,B.mL,null,f,g,this.$ti.c)},
aJy(d,e,f,g){return this.akv(d,e,f,null,g,"Placeholder")},
akV(d,e,f,g,h,i,j){var w=this,v=d.f===B.H9?w.cx.h(0,new C.X(d.b,d.d)):null,u=w.$ti,t=new A.am8(d,f,h,i,j,e,g,v,C.K(x.U,u.i("jo<1>")),C.ar(x.N),u.i("am8<1>"))
w.d.n(0,d,t)
w.e.n(0,f,d)
w.f.bv(0,d.b,new A.bzN(w)).E(0,d)
return t},
aKs(d,e,f,g,h){return this.akV(d,null,e,null,f,g,h)},
aKt(d,e,f,g,h,i){return this.akV(d,e,f,null,g,h,i)},
bnz(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.bDy(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.o0){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a0q(e):B.ad4
r=new C.W(s,new A.bzv(g),C.a3(s).i("W<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jo<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.al5("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aKs(g.aJy(d,a0,B.H9,a3),a1,a3,a2,B.zF)
return t.a}catch(n){u.kf(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bop(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.o0
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.RU))if(!t)if(l==null)if(j===B.RV){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.RU){g.w.bv(0,d,new A.bzw(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a0q(e):B.ad4
r=new C.W(s,new A.bzx(g),C.a3(s).i("W<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jo<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.J)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aI8(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kf(v)
throw n}},
bDy(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bo6(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.ar(x.U)
if(a3===0)return a4
w=new A.bzA(C.K(x.ot,x.S),a5,a2,a4,a3)
for(v=J.ds(a5.e),v=v.gU(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.wU){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aJ(q,a1,a1),p,u))return a4
continue}if(o instanceof A.wv){if(!s.b(p))continue
r=J.R(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.ob){if(w.$3(new C.aJ(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aJ(q,a1,a1),l,u))return a4}continue}r=o instanceof A.EK
k=a1
j=a1
if(r){i=o.gc4(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.R(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aJ(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.M(k),f=new C.qC(k,k.r,g.i("qC<1>")),f.c=k.e,e=J.R(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aJ(q,m,d),a0,u))return a4}}}}return a4},
a3l(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bGw(d)}finally{--w.ch
w.ahy()}},
bGw(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.e()
c7=c7.cu()
w=c7}if(w==null)w=B.mL
c7=x.N
v=x.X
u=C.bV(w,c7,v)
t=C.ar(c7)
s=c4.$ti
r=s.i("o<jo<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bo6(c8,u)
o=C.K(c7,x.S)
for(n=c8.z,n=new C.bw(n,C.M(n).i("bw<1,2>")).gU(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.n(0,j,(k==null?0:k)+1)}else for(k=c4.a0q(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.J)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.K(x.U,s.i("jo<1>"))
s=x.S
e=C.K(c7,s)
c6.b=!1
d=new A.bzJ(c6,c8,e)
a0=new A.bzL(c6,c4,C.K(x.ot,s),c8,f,q,e)
for(s=J.ds(c8.e),s=s.gU(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.wU){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aJ(a2,c5,c5),a3,m)
if(a5!=null)u.n(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.wv){if(!i.b(a3))continue
a1=J.R(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.ob){b0=a9.c
a5=a0.$4$index(new C.aJ(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aJ(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.n(0,a2,a7)
continue}a1=a4 instanceof A.EK
b1=c5
if(a1){b2=a4.gc4(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.R(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aJ(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.M(b4),b6=new C.qC(b4,b4.r,b0.i("qC<1>")),b6.c=b4.e,b7=J.R(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bV(a9,c7,v)
a5=a0.$3(new C.aJ(a2,a8,b8),b9,m)
if(a5!=null)a7.n(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.n(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kf(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bw(v,C.M(v).i("bw<1,2>")).gU(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.o0)t.E(0,r.b)}for(v=C.ce(t,t.r,t.$ti.c),s=f.$ti.i("bs<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bs(f,s).aN(0,new A.bzK(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gae(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cu()
c7=C.I(new C.bz(u,C.M(u).i("bz<1>")),c7)
v=c7.length
s=J.R(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.J)(c7),++h){a2=c7[h]
u.n(0,a2,A.eaW(s.h(c3,a2),u.h(0,a2)))}n.b2K(new C.mv(u,x.bj))
if(!n.Q)c4.bFY(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.J)(c0),++h)c4.PY(c0[h])},
bFY(d){new A.bzI(this).$2(d,"")},
agT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.I(new C.bs(v,C.M(v).i("bs<2>")),l.$ti.i("jo<1>"))
w.z.a9(0)
v=w.y
if(v!=null)v.$0()
w.y=null
v=w.x
if(v!=null)v.m()
v=l.e
t=w.b
if(v.h(0,t)===d)v.H(0,t)
v=l.f
t=d.b
s=v.h(0,t)
r=s!=null
if(r){s.H(0,d)
if(s.gae(s))v.H(0,t)}for(v=w.Q,v=C.ce(v,v.r,C.M(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gae(n))q.H(0,o)}}if(e&&d.f===B.H9)if(!(r&&s.aN(0,new A.bzH(l,d)))&&l.cx.h(0,new C.X(t,d.d))==w.w)l.cx.H(0,new C.X(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.J)(u),++m)l.agT(u[m],e)
d.m()},
PY(d){return this.agT(d,!0)}}
A.m0.prototype={
ga1f(){return B.fan},
u(d,e){if(e==null)return!1
if(!(e instanceof A.m0))return!1
if(this.ga1f()!==e.ga1f())return!1
return A.eb6(this.a,e.a)},
gG(d){return C.aU(this.ga1f(),A.eb7(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a1H.prototype={
ga1f(){return B.faB},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a1H))return!1
if(this.c!==e.c)return!1
return this.b63(0,e)},
gG(d){return C.aU(A.m0.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.blq.prototype={}
A.bJW.prototype={
c78(d){var w,v,u,t=d.b,s=t.a
if(!this.d.W(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.eMv(w.a)
if(u==null)u=B.atj
this.alB(s,A.pF(v,u,null,null,w.aJ(),s,null))
return}this.bQF(s,t.b)},
VN(d,e,f){return this.c7b(d,e,f)},
c7b(d,e,f){var w=0,v=C.m(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$VN=C.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.alA(d,f,k),$async$VN)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a2(h)
if(m instanceof A.pE){q=m
i=new A.HV(j,null,new A.VN(q.f.c,q.a))}else{p=m
o=p instanceof A.id?p.a:J.a_(p)
m=J.aq(o)===0?y.X:o
i=new A.HV(j,null,new A.VN("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aH9(i,d.a)
w=8
return C.b(r.a1a(l),$async$VN)
case 8:u=l
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$VN,v)},
alA(d,e,f){return this.bts(d,e,f)},
bts(d,e,f){var w=0,v=C.m(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$alA=C.i(function(a0,a1){if(a0===1)return C.j(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pF("RpcHandler is disposed.",B.ati,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pF("Surface not found: "+q,B.kf,null,null,null,null,null))
s=null
try{s=A.Y1(d.d)}catch(g){h=C.a2(g)
if(h instanceof A.id){r=h
throw C.y(A.pF(r.a,B.kf,null,null,null,null,null))}else throw g}n=s.a
m=t.bPm(s.d,n,e)
q=m.f.c
p=d.a
if(!A.HA(q,p)){h=q
throw C.y(A.pF("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.kf,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pF("Function not found: "+n,B.kf,null,null,null,null,null))
t.aAx(l,n,f)
t.bnq(s.b,e,m,f)
h.a=h.b=null
q=t.bqd(e,m,p,f,new A.bK_(h))
k=A.a8n(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bK4(m,e),q.y,q.f).TU(m.a,A.WM(m))
j=t.bPl(s.b,k,new A.bK0(h),new A.bK1(h))
i=A.eg7(m,l,j)
q=J.R(i)
if(q.gbF(i))throw C.y(A.pF("Invalid function arguments for '"+n+"': "+q.e2(i,new A.bK2(),x.N).a5(0,"; "),B.kf,null,null,null,null,null))
h.a=h.b=null
u=t.a2E(d.c,l,j,k,new A.bK3(h))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$alA,v)},
aAx(d,e,f){var w=null,v=A.pF("Function '"+e+y.Y,B.kf,w,w,w,w,w)
throw C.y(v)},
bnq(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.M(d).i("bs<2>")
o=C.I(new C.bs(d,o),o.i("L.E"))
w=C.a3(o).i("e0<1>")
o=new C.e0(o,w)
o=new C.ba(o,o.gD(0),w.i("ba<au.E>"))
w=w.i("au.E")
while(o.t()){v=o.d
p.push(new C.an9(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.bD4(t.b,e,f,g)
for(w=J.R(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.an9(o,w.h(s,r)))}if(u)throw C.y(A.pF(y.o,B.zX,q,q,q,q,q))},
bD4(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kU
v=J.R(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.R(u,"@")){t=this.bPt(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.aAx(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kA(J.hJ(r))
return r!=null?[r]:D.kU}return J.kA(v.geD(d))},
bPt(d,e,f){var w,v="catalogId",u=null,t=J.R(d),s=t.h(d,v)
if(t.W(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bPl(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.K(x.N,x.z)
for(p=new C.bw(d,C.M(d).i("bw<1,2>")).gU(0);p.t();){o=p.d
o.toString
v=o
J.bp(w,v.a,e.SR(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bE(t)?j:t
o=g.$0()!=null?B.kf:B.zX
o=A.pF(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a2(m)
if(p instanceof A.pE)throw m
else{s=p
l=g.$0()
r=l==null?A.ede(s):l
q=r instanceof A.id?r.a:J.a_(r)
p=J.bE(q)?j:q
o=A.dZN(r)?B.kf:B.zX
throw C.y(A.pF(p,o,r,k,k,k,k))}}},
a2E(d,e,f,g,h){return this.bDn(d,e,f,g,h)},
bDn(d,e,f,g,a0){var w=0,v=C.m(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a2E=C.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a8P(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a2E)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bE(p)?y.X:p
l=A.pF(l,B.kf,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.HV(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a2(h)
if(l instanceof A.pE)throw h
else{o=l
j=a0.$0()
n=j==null?A.ede(o):j
m=n instanceof A.id?n.a:J.a_(n)
l=J.bE(m)?y.X:m
i=A.dZN(n)?B.kf:B.zX
throw C.y(A.pF(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a2E,v)},
bPm(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.ba(t,t.gD(0),s.i("ba<b7.E>")),s=s.i("b7.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pF("Catalog not found: "+d,B.kf,q,q,q,q,q))}throw C.y(A.pF("No catalog available for function resolution.",B.kf,q,q,q,q,q))},
bqd(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b8l(d.x)
return A.egL(w,new A.bJX(d),"/",new A.bJY(e,d),!1,h,v)}w=A.egP()
v=A.WM(e)
u=A.b8l(f)
if(u==null)u=B.bS
return A.egL(w,v,"/",new A.bJZ(e),!1,h,u)},
a1a(d){return this.bsr(d)},
bsr(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a1a=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dp(q,x.H),$async$a1a)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a1a,v)},
c0A(d){var w,v,u=null,t=this.d,s=C.I(new C.bz(t,C.M(t).i("bz<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.J)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.alB(w,new A.pE(B.t9,u,q,"CANCELLED",u,u,w))}},
fG(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.I(new C.bz(w,C.M(w).i("bz<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.alB(t,new A.pE(B.t9,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
m(){return this.fG(null)},
aLA(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.V(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.j2(e,f)
else w.cW(0,g)},
alB(d,e){return this.aLA(d,e,null,null)},
bQF(d,e){return this.aLA(d,null,null,e)}}
A.uq.prototype={}
A.E5.prototype={}
A.Tu.prototype={
gbJ(d){return this.b}}
A.cJF.prototype={
a6i(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.a6i(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=C.K(w,v)
for(s=u.gc3(u),s=s.gU(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.n(0,q,this.a6i(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bC9(p,e)
if(o==null)return t
w=C.K(w,v)
w.n(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bC9(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.ca(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.aw(d,i+1),e=m.brV(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.l1(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a56(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.R(f,"/$defs/")){r=m.b
h=J.bE(r)
if(h)return l
q=new A.Tu(r,"commonTypes")
t=A.a56(r,f)}else q=e
h=!s.b(t)
if(h&&B.dSn.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Tu(p,"fallbackCommonTypes")
t=A.a56(p,f)}if(!s.b(t))throw C.y(A.l1(k+d+"'",l,l,j,l,l))
o=m.bqC(w)
v.n(0,w,o)
h=m.d
h.n(0,o,l)
v=x.N
s=x.X
n=C.ca(J.cL(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.n(0,o,m.a6i(n,q))
return o},
brV(d,e){var w,v
if(d.length===0)return e
if(D.b.cT(d,"common_types.json")){w=this.b
v=J.bE(w)
return v?null:new A.Tu(w,"commonTypes")}if(D.b.cT(d,"catalog.json"))return new A.Tu(this.a,"catalog")
return null},
bqC(d){var w,v,u=C.V("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a5(d,u,"_")
u=this.d
if(!u.W(0,t))return t
for(w=2;;++w){v=t+w
if(!u.W(0,v))return v}}}
A.a1q.prototype={
q(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.Zo.prototype={
aZJ(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bBE(a6)
a5.toString
x.G.a(a5)
w=J.R(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.xE(v,!1))A.BS("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.BS(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.xE(t,!1))A.BS(a0,e,"Component type '"+t+d)
if(u){if(w.W(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.BS("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a86(t).k(0,a2)&&w.W(a5,a2)&&typeof w.h(a5,a2)!="string")A.BS("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a86(t):D.r
q=u&&f.a.aqL(t)
if(u){A.eKF(a5,r,v)
A.eKC(a5,r,v)}p=f.gbPA().h(0,t)
o=p==null
if(o&&!f.d.d)A.BS(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.W(a5,"@checks"))A.BS("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.eKH(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cFC
l=C.K(x.N,x.X)
for(j=w.gc3(a5),j=j.gU(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.n(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.TK(l,"",g,v,!0)
if(o){if(u)f.aQ6(a5,r,v,!0,g)
return}w=f.a
A.ejY(A.aHB(A.eKN(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.bnv(l,n,p,v,t)
if(u){for(w=new C.oE(A.auW(a5,J.v(A.ebR(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.xE(o,!1)){u=u.b
l=C.a5(u,"~","~0")
A.BS("/"+C.a5(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aQ6(a5,r,v,q,g)}},
bnv(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.ii(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dSc.k(0,u)&&!e.k(0,u)){t=C.a5(u,"~","~0")
A.BS("/"+C.a5(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.D(J.v(f,"additionalProperties"),!0))return
for(w=new C.ii(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a5(u,"~","~0")
A.BS("/"+C.a5(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aQ6(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.asF],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dDF)
m.push(B.asH)
if(!e.k(0,"metadata"))m.push(B.dFj)
if(g)m.push(B.asG)
if(g&&!e.k(0,"checks"))m.push(B.dE3)
for(w=m.length,v=J.de(d),u=0;u<m.length;m.length===w||(0,C.J)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.W(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.TK(o,"/"+C.n(p),h,f,!0)
t=this.gbPB().h(0,r)
t.toString
n=C.n(p)
A.ejY(A.aHB(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.eKK(o,p,f)}},
ci0(d,e,f,g){var w=A.bBE(e)
w.toString
return this.ag0(d,x.G.a(w),f,g,f!=null)},
aZK(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.R(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cT("A function call has no string '@call'.",u,t,B.aO,u,u,u))
this.a.y.h(0,r)
for(s=J.ag(s.gc4(d));s.t();){w=s.gC(s)
v=B.au4.k(0,w)
if(v)continue
throw C.y(A.cT("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.au4.a5(0,", ")+".",u,t,B.aO,u,u,u))}},
ag0(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbPC().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbF(g))v.push(A.NM("unrecognized_function",w,g,r))
throw C.y(A.cT(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.WI
v=v===B.WH}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbF(g))v.push(A.NM("invalid_function_call",w,g,r))
throw C.y(A.cT(w,r,q,v,r,g,r))}u=A.aHB(o,e,!0)
v=J.R(u)
if(v.gbF(u)){t=A.ejX(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cT(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.e2(u,new A.bBB(),x.N).a5(0,"; "),r,q,t,r,g,r))}},
ci1(d){return},
bna(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.R(e)
if(s.gD(e)>1000)throw C.y(A.cT("Function call '"+d+y.W,v,u,B.aO,v,f,v))
if(!this.e)return
if(!A.xE(d,!0))throw C.y(A.cT("Function name '"+d+t,v,u,B.aO,v,f,v))
for(s=J.ag(s.gc4(e));s.t();){w=s.gC(s)
if(!A.xE(w,!0))throw C.y(A.cT("Function argument '"+w+"' in function '"+d+t,v,u,B.aO,v,f+"/args/"+A.aF8(w),v))}},
TK(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.R(d),v=e+"/",u=0;u<w.gD(d);++u)j.TK(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cL(d,v,t)
r=j.e
if(r)for(q=J.ag(s.gc4(s));q.t();){p=q.gC(q)
o=$.eBl()
if(o.b.test(p)&&!B.I_.k(0,p))throw C.y(A.cT(y.J+p+y.R+B.I_.a5(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aO,i,e+"/"+A.aF8(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mL
break A}if(w.b(m)){w=J.cL(m,v,t)
break A}w=C.az(A.cT("Call to '"+n+"' passes 'args' that is not an object (got "+J.bb(m).q(0)+").",i,"VALIDATION_FAILED",B.aO,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.euT(l,j.a.a,f==null)
j.bna(n,w,e)
for(v=w.gc3(w),v=v.gU(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a5(q,"~","~0")
j.TK(p,t+C.a5(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.R(n,"@"))j.ag0(n,w,g,e,h)}else j.ag0(n,w,g,e,h)
return}for(w=s.gc3(s),w=w.gU(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a5(t,"~","~0")
j.TK(r,v+C.a5(t,"/","~1"),f,g,h)}},
gbPA(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.K(x.N,p)
for(v=q.a.gcgy(),v=v.gc3(v),v=v.gU(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aF7(A.e28(s.b,q.galc(),u,t))
s.toString
w.n(0,r,p.a(s))}q.r=w
p=w}return p},
gbPC(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.K(x.N,o)
for(v=p.a.y,v=v.gc3(v),v=v.gU(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.eKG(r)
r=A.aF7(A.e28(r,p.galc(),u,t))
r.toString
w.n(0,q,o.a(r))}p.w=w
o=w}return o},
gbPB(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.K(x.N,p)
for(v=B.amf.gc3(B.amf),v=v.gU(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aF7(A.e28(s.b,q.galc(),u,t))
s.toString
w.n(0,r,p.a(s))}q.x=w
p=w}return p},
galc(){var w,v=this,u=v.y
if(u===$){w=new A.bBF(v).$0()
v.y!==$&&C.aW()
v.y=w
u=w}return u}}
A.a5Q.prototype={
J(){return new A.aLD()}}
A.aLD.prototype={
gbcw(){var w=this.e
w===$&&C.e()
return w},
awz(){var w=this,v=A.eKd(w.a.c,x.bL)
w.d=v
w.e=A.e_v(v.c,new A.c2b(w),x.a7)},
a2(){this.a7()
this.awz()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){v.awA()
w=v.d
w===$&&C.e()
w.m()
v.awz()}},
m(){this.awA()
var w=this.d
w===$&&C.e()
w.m()
this.a_()},
A(d){var w,v,u=null,t=this.d
t===$&&C.e()
w=t.c.cu()
t=this.a.c
v=w==null?new A.aZ3(t,u):A.e7a(w,u,u)
return new A.afX(t,new A.a9s(u,new C.hR(v,new A.JL(t)),u),u)},
awA(){return this.gbcw().$0()}}
A.aZ3.prototype={
A(d){A.ehC(d)
A.fa6(d,null,new A.avU(this.c.y,null))
return D.ba}}
A.b3m.prototype={}
A.akb.prototype={
J(){return new A.aRg(B.cAx,B.ad6,B.cAz)}}
A.aRg.prototype={
aGX(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.J)(w),++t)s.push(A.e_v(w[t].r,new A.chM(this),u))
this.d=s},
aGY(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()},
a2(){this.a7()
this.aGX()},
aI(d){var w=this
w.aS(d)
if(!C.fD(d.f,w.a.f)){w.aGY()
w.aGX()}},
m(){this.aGY()
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eG(t)
q=q.a
q=q==null?null:q.na(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.az(C.oZ("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.h){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.I(new C.ab(l,A.euC(),w),w.i("au.E"))
n.f=o
return C.d8(new A.chN(n,m===D.a9,l,o,D.c.aN(o,new A.chO()),k))}}
A.b3C.prototype={}
A.WT.prototype={
dN(d){return!1}}
A.ac6.prototype={}
A.k4.prototype={}
A.avU.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.avU&&e.a===this.a&&e.b==this.b},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a9s.prototype={
dN(d){return!1}}
A.Qq.prototype={
J(){return new A.aUD(C.a([],x.u))}}
A.aUD.prototype={
gbWN(){var w=this.d
w===$&&C.e()
return w},
aI9(){var w=this
w.d=A.e_v(w.a.c.r,new A.cvP(w),x.G)
w.aNI()},
aNI(){var w,v,u,t,s,r,q,p,o,n,m=this
m.an5()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cu()
t=A.erT(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.ag(J.hJ(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.m0?o.a:o
if(w.b(n))r.push(A.e_v(q.a4K(n,0),new A.cvO(m),p))}},
an5(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u)w[u].$0()
D.c.a9(w)},
a2(){this.a7()
this.aI9()},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c){w.an5()
w.aP_()
w.aI9()}},
m(){this.an5()
this.aP_()
this.a_()},
A(d){var w=this.a,v=w.c
if(v.f!==B.o0){A.et0(d,v,w.d)
return D.ba}return A.eVD(d,v)},
aP_(){return this.gbWN().$0()}}
A.aiU.prototype={
J(){return new A.aOe()}}
A.aOe.prototype={
m(){var w=this.d
if(w!=null)w.$0()
this.a_()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.el()
t.a=!0
u.d=A.ehm(new A.c8p(t,u,v,w,d),null).$0()
return v.bq()}}
A.b3t.prototype={}
A.b3Q.prototype={}
A.RB.prototype={
Ns(){if(this.c==null)return
var w=$.eD
if(w.p4$===D.lH)w.p1$.push(new A.bPN(this))
else this.l(new A.bPO())}}
A.afX.prototype={
dN(d){return this.f!==d.f}}
A.pS.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.pS&&this.ac(0,e)===0},
gG(d){var w=this.gaKP()
return C.aU(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.gaKP(),v=w.a,u=(v.a?v.nc(0):v).q(0),t=w.b
if(t<=0)u+=D.b.aY("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aY("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.aw(u,v)}}return this.a.a?"-"+u:u},
aJ(){return this.q(0)},
ac(d,e){var w=A.e5E(this,e)
return w.a.a.ac(0,w.b.a)},
ak(d,e){var w=A.e5E(this,e),v=w.a
return new A.pS(v.a.ak(0,w.b.a),v.b)},
an(d,e){return this.ak(0,new A.pS(e.a.nc(0),e.b))},
aY(d,e){return new A.pS(this.a.aY(0,e.gciv()),D.m.ak(this.b,e.gciB()))},
FY(d){var w,v=this.a
if(v.gE9(0)<=53){w=this.b
if(w>=0&&w<=22)return v.FY(0)/B.a75[w]
if(w<0&&w>=-22)return v.FY(0)*B.a75[-w]}return C.dXP((v.gc9V()?D.m.q(v.aa(0)):v.q(0))+"e"+-this.b)},
gaKP(){var w,v=this,u=v.d
if(u===$){w=new A.bhU(v).$0()
v.d!==$&&C.aW()
v.d=w
u=w}return u},
$ifm:1}
A.afS.prototype={
P(){return"SubdomainType."+this.b}}
A.P0.prototype={
P(){return"EstadoOrbeVozEstudos."+this.b}}
A.aKo.prototype={
A(d){return new A.afO(this.c,this.d,this.e,16,AE.fR,null,null,null)}}
A.aEx.prototype={
A(d){var w,v,u,t,s,r=null
switch(this.c.a){case 0:w=B.Sb
break
case 1:w=B.Hk
break
case 2:w=B.Sc
break
case 3:w=B.Hl
break
default:w=r}v=C.K(x.jc,x.N)
for(u=B.amD.gc3(B.amD),u=u.gU(u);u.t();){t=u.gC(u)
switch(t.a.a){case 0:s=B.Sb
break
case 1:s=B.Hk
break
case 2:s=B.Sc
break
case 3:s=B.Hl
break
default:s=r}v.n(0,s,t.b)}return new A.ahp(w,r,this.e,B.cHS,1,v,r)}}
A.t7.prototype={
aJ(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.J)(w),++s){r=w[s]
p.push(C.a6(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a6(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.LW.prototype={
J(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.aqk(E.Aq,t,u,w,""+v,new C.cq(D.b_,$.aB()),D.c.gN(B.a8o))},
ci5(){return A.f9U().$0()},
cbG(){return A.f7O().$0()},
ap4(d,e,f,g,h,i){return F.evs().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
aoa(d,e){return A.evt().$2(d,e)}}
A.aqk.prototype={
gia(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.H1?D.fY:w}return w},
gHe(){var w=this.e
return w===E.l3||w===E.j5||w===E.oc},
a2(){var w=this
w.a7()
$.aO.dL$.push(w)
w.a0_()
$.aO.p1$.push(new A.dAE(w))},
pR(d){var w=this
if(d===D.Bx||d===D.x3||d===D.ow){w.yv()
w.a1t()}else if(d===D.fI&&w.gia()===B.j_)w.tz()},
m(){var w,v=this
v.dy=!0
$.aO.kE(v)
w=v.p2
if(w!=null)w.V(0)
w=v.at
if(w!=null)w.V(0)
w=v.cy
if(w!=null)w.V(0)
w=v.dx
if(w!=null)w.ly()
w=v.go
if(w!=null)w.m()
w=v.db
w.a4$=$.aB()
w.Y$=0
v.a_()},
a4f(d){var w,v=this
v.l(new A.dAj(v,d,Date.now()))
w=v.cy
if(w!=null)w.V(0)
v.cy=C.cD(B.b53,v.gbM7())},
a0_(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$a0_=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bj(),$async$a0_)
case 7:q=e
p=C.bh(J.v(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.R.bw(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.ag(o);i.t();){m=i.gC(i)
l=A.eFf(m)
if(l!=null)J.be(n,l)}J.uc(n,new A.dzG())
if(r.c!=null)r.l(new A.dzH(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a2(g)
j=C.ak(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a0_,v)},
S8(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$S8=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eZ(new C.W(i,new A.dAe(),C.a3(i).i("W<1>")))
m=D.b.p((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.I(i,x.at)
i=C.a([new A.t7(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.W(l,new A.dAf(r),C.a3(l).i("W<1>")))
r.CW=C.bX(i,0,C.cv(100,"count",x.S),x.dB).bA(0)
if(r.c!=null)r.l(new A.dAg())
t=4
w=7
return C.b(C.bj(),$async$S8)
case 7:q=e
i=r.CW
l=C.a3(i).i("ab<1,U<c,@>>")
i=C.I(new C.ab(i,new A.dAh(),l),l.i("au.E"))
w=8
return C.b(q.aW("String","professor_conversas_v1",D.R.bo(i,null)),$async$S8)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a2(h)
o=C.ak(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$S8,v)},
bHP(){this.yv()
this.l(new A.dAd(this))},
bdl(d){this.yv()
this.l(new A.dz6(this,d))},
Qe(d){return this.btp(d)},
btp(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qe=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dzP(s,d))
u=3
w=6
return C.b(C.bj(),$async$Qe)
case 6:r=f
o=s.CW
n=C.a3(o).i("ab<1,U<c,@>>")
o=C.I(new C.ab(o,new A.dzQ(),n),n.i("au.E"))
w=7
return C.b(r.aW("String","professor_conversas_v1",D.R.bo(o,null)),$async$Qe)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a2(l)
p=C.ak(l)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Qe,v)},
aHW(d){var w,v,u=null,t=x.p,s=C.a([B.bbp],t)
if(d!=null)s.push(C.bd(u,u,u,u,B.bvm,u,u,d,u,u,u,"Fechar conversas",u))
s=C.F(s,D.i,u,D.d,D.e,0,u)
w=Q.dd(B.bvU,B.fcn,Z.ayD,new A.dAb(this,d),C.c_(D.o,u,u,u,u,u,u,Av.kh,u,u,new C.bi(C.q(12),D.A),u,u,u))
v=this.CW.length
return C.u(u,C.cp(!0,C.w(C.a([new C.B(Ax.a1j,s,u),new C.B(D.e5,w,u),B.dkK,C.a1(v===0?B.dls:C.jR(!0,u,u,new A.dAc(this,d),v,u,u,u,D.f4,u,u,D.C),1)],t),D.as,u,D.d,D.e,0,D.j),D.W,!0),D.h,u,u,B.aL_,u,u,B.fkb,u,u,u,u,288)},
bGN(){return this.aHW(null)},
be6(){var w=this.c
w.toString
AY.HG(D.D.j(0.5),!0,"Fechar conversas",w,new A.dzb(this),new A.dzc(),D.cR,x.H)},
gbHz(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b4().b
q===$&&C.e()
q=q.gaP().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bN:p
q=J.v(v,"full_name")
if(q==null)q=J.v(v,"name")
u=D.b.p(C.n(q==null?"":q))
if(J.aq(u)!==0){q=D.c.gN(J.NL(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.lk(t,"@")){q=D.c.gN(J.NL(t,"@"))
return q}}catch(n){s=C.a2(n)
r=C.ak(n)}return"aluno"},
bCD(d){var w=this,v=w.at
if(v!=null)v.V(0)
w.ax=D.m.K(d,30,300)
w.at=C.nQ(D.ft,new A.dzY(w))},
a0W(d){return this.br4(d)},
aCa(){return this.a0W(!1)},
br4(d){var w=0,v=C.m(x.H),u,t=this
var $async$a0W=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.yv()
t.l(new A.dzK(t))
t.a.c.$0()
case 1:return C.k(u,v)}})
return C.l($async$a0W,v)},
bgk(){var w,v=this,u=v.dx
if(u==null)return
H.pX()
w=!v.y
v.l(new A.dzl(v,w))
u.Va(w)},
Ck(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Ck=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AV.bmf(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Oi),$async$Ck)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dzM(t,n))
w=4
return C.b(C.fO(Af.dh,null,x.H),$async$Ck)
case 4:if(t.c==null){w=1
break}t.l(new A.dzN(t))
s=n.gaU7()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gHe()?5:7
break
case 5:t.a4f(new F.l5("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aJW(D.fY,q),$async$Ck)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaU7()
switch(p==null?null:p.toLowerCase()){case"png":p="image/png"
break
case"webp":p="image/webp"
break
default:p="image/jpeg"
break}o=t.dx
w=o!=null?11:12
break
case 11:m=o
w=13
return C.b(n.n_(),$async$Ck)
case 13:m.aTX(e,p)
case 12:case 10:t.a4f(new F.l5("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aTY(q)
case 6:case 1:return C.k(u,v)}})
return C.l($async$Ck,v)},
tz(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$tz=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gia()!==B.j_||r.id){w=1
break}t=4
w=7
return C.b(Y.dUE(),$async$tz)
case 7:q=e
if(J.bE(q))throw C.y(B.dzb)
p=J.avR(q,new A.dzd(),new A.dze(q))
o=Y.eg0(p,D.dMF,!1)
r.go=o
l=o
w=8
return C.b(l.CH(l.a.CW),$async$tz)
case 8:t=10
w=13
return C.b(o.b0B(),$async$tz)
case 13:r.k4=e
t=4
w=12
break
case 10:t=9
j=s.pop()
r.k4=1
w=12
break
case 9:w=4
break
case 12:r.k2=!0
if(r.c==null){w=1
break}r.l(new A.dzf(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a2(i)
if(l instanceof C.WC){n=l
if(r.c==null){w=1
break}r.l(new A.dzg(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dzh(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tz,v)},
a1t(){var w,v=this,u=v.p2
if(u!=null)u.V(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.m()},
a4g(d){var w=this,v=d===B.H1?D.fY:d
w.yv()
w.l(new A.dAz(w,v))
if(v===B.j_)w.tz()
else{w.a1t()
w.l(new A.dAA(w))
if(v===D.fY)w.Jp(D.fY)}},
yv(){var w,v,u=this,t=u.at
if(t!=null)t.V(0)
t=u.y=!1
w=u.p2
if(w!=null)w.V(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.ly()
if(u.c!=null?!u.dy:t)u.l(new A.dzL(u))},
a44(){var w=0,v=C.m(x.y),u,t=this,s
var $async$a44=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.ci5(),$async$a44)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dAi(t))
u=!1
w=1
break}if(s.b===!1){t.bdL()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a44,v)},
tB(d,e,f){return this.bCx(d,e,f)},
Jp(d){return this.tB(d,null,null)},
aJW(d,e){return this.tB(d,e,null)},
bNc(d,e){return this.tB(d,null,e)},
bCx(a2,a3,a4){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tB=C.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a44(),$async$tB)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dA0(a0,q))}if(a2===B.rY){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.aoa(a0.a,a0.b),$async$tB)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dA1(a0,q))
case 5:q.l(new A.dA2(q))
C.wk()
t=8
i=a2===B.j_
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.tz(),$async$tB)
case 13:if(!q.id){o=q.r
o=F.bEW(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.cbG(),$async$tB)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbHz()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.ap4(n,new A.dA3(q),new A.dA4(q),new A.dA5(q),!i,p)
q.dx=m
w=15
return C.b(m.Ai(),$async$tB)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bCD(p.e)
q.l(new A.dA6(q))
if(i)q.bCC()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a2(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.tw?l.a:"Falha ao iniciar."
q.l(new A.dA7(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.ly()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dA8(q))
w=r.pop()
break
case 10:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tB,v)},
bCC(){var w=this,v=w.p2
if(v!=null)v.V(0)
C.cD(D.Di,w.gbsO())
w.p2=C.nQ(D.ya,new A.dzW(w))},
Cl(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$Cl=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.l3||k===E.j5)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.uT(),$async$Cl)
case 7:p=e
w=8
return C.b(p.n_(),$async$Cl)
case 8:o=e
l.c6f(o)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.p3=!1
w=r.pop()
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cl,v)},
akF(d){var w,v=this,u=D.b.p(d)
if(u.length===0)return
if(!v.gHe()){v.db.cl(0,D.bO)
if(v.gia()===B.rY)v.Jp(B.rY)
else if(v.gia()===B.j_)v.Jp(B.j_)
else v.aJW(D.fY,u)
return}w=v.dx
if(w!=null)w.aTY(u)
H.pX()
v.a4f(new F.l5("aluno",u,0))
v.db.cl(0,D.bO)},
GV(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$GV=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dL(D.K,null,new A.dzi(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$GV)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.yv()
t.a1t()
t.l(new A.dzj(t,s))
t.bNc(B.rY,s)
case 1:return C.k(u,v)}})
return C.l($async$GV,v)},
bdL(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dz9(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
ax4(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dzk(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.gia()===B.H1?Ac.xL:D.D
return C.q5(D.ii,C.bC(v,u,w.gia()===B.H1?w.bUM(d):w.bUO(d),v,v,v),v,v,new A.dAD(w),v,v,v,v,v)},
bUM(d){var w,v,u=this,t=null,s=x.l,r=C.ae(d,D.by,s).w,q=C.ae(d,D.by,s).w,p=C.cN(0,C.dY(y.G,D.v,t,t,D.f.j(0.75),D.Ku,new A.dAo(),!1,D.b5,D.b3,!1,t,t,A0.WL,t,t),t,0,0,0),o=x.V,n=C.b9(t,C.aR(C.u(t,t,D.h,t,t,new C.r(t,t,t,t,C.a([new C.bu(40,D.am,D.o.j(0.15),D.G,90)],o),t,D.af),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.D.j(0.5),l=x.p
m=C.aR(new C.b6(S.n8,C.F(C.a([u.bN8(new A.dAp(u,d),D.f.j(0.15),m,D.cQ,"Voltar para a p\xe1gina anterior"),C.a1(C.w(C.a([C.F(C.a([B.enP,D.aW,C.u(t,t,D.h,t,t,D.i8,t,6,t,t,t,t,t,6)],l),D.i,t,D.aq,D.e,0,t),D.aN,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ad(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.i,t,D.d,D.e,0,D.j),1),B.dUG],l),D.i,t,D.d,D.e,0,t),t),t,t,t)
s=Math.max(0,C.ae(d,D.Y,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.q(12)
v=u.azZ(new A.dAq(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.EA,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.u(t,B.bzf,D.h,t,t,new C.r(w,t,C.ah(D.o.j(0.3),1),v,t,t,D.l),t,44,t,t,t,t,t,44),!0)
w=C.ah(D.o.j(0.8),2)
o=C.a([new C.bu(0,D.am,D.o.j(0.2),D.G,12)],o)
return new C.aK(D.Q,t,D.X,D.u,C.a([p,B.dyC,n,C.cp(!1,C.w(C.a([new C.B(new C.P(16,r.r.b+14,16,8),m,t),C.a1(C.dn(C.aR(new C.b6(D.oC,C.w(C.a([new C.aa(t,s,t,t),v,D.z,u.azZ(new A.dAr(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fU,"Conversar com Professor","Modo Livre (Dialogar)",C.u(t,C.a7Q(C.dY("assets/images/professor/lady-justice-avatar.webp",D.v,t,240,t,t,new A.dAs(),!1,D.b5,D.b3,!1,t,t,t,t,t),t),D.h,t,t,new C.r(D.D,t,w,t,o,t,D.af),t,48,t,t,B5.a1O,t,t,48),!1),new C.B(new C.P(0,8,0,q.r.d+20),C.n5(B.bvM,t,B.enu,new A.dAt(u),C.hE(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.i,t,D.aq,D.e,0,D.j),t),t,t,t),t,D.E,t,D.ad,t,t,!1,D.C),1)],l),D.i,t,D.d,D.e,0,D.j),D.W,!1)],l),t)},
azZ(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.e8L,D.I,w,w),u=C.d(e,w,w,w,w,w,C.ad(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.q(999),r=C.ah(D.o.j(0.4),1),q=x.p,p=new C.B(D.ad,C.w(C.a([i,D.Z,v,D.aa,new C.b6(B.aJu,u,w),D.z,C.u(w,C.F(C.a([C.am(f,D.o,w,w,w,12),D.aW,C.d(g,w,w,w,w,w,A6.AV,w,w,w),D.bC,B.bug],q),D.i,w,D.d,D.F,0,w),D.h,w,w,new C.r(t,w,r,s,w,w,D.l),w,w,w,w,B.b6t,w,w,w)],q),D.i,w,D.d,D.e,0,D.j),w)
q=D.D.j(0.6)
s=C.q(16)
r=C.q(16)
if(j)v=C.cF(p,w,w,new A.ai6(D.f.j(0.35),16,2,w),D.aA)
else{v=C.q(16)
v=C.u(w,p,D.h,w,w,new C.r(w,w,C.ah(D.f.j(0.2),1),v,w,w,D.l),w,w,w,w,w,w,w,w)}return C.b3(!1,D.H,!0,s,C.aG(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.U)},
Ss(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.K:e
return C.b5(w,!0,w,C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,new C.aa(k,k,C.am(h,f,w,w,w,i),w),D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hz(0,new C.at(u,1,D.B,-1)),w,w,D.U),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w)},
bN9(d,e,f,g,h,i,j){return this.Ss(d,e,f,g,h,20,i,j)},
a4e(d,e,f,g,h){return this.Ss(d,null,D.f,null,e,f,g,h)},
bN7(d,e,f){return this.Ss(d,null,D.f,null,e,20,f,40)},
bNa(d,e,f,g,h,i,j){return this.Ss(d,null,e,f,g,h,i,j)},
bN8(d,e,f,g,h){return this.Ss(d,e,D.f,f,g,20,h,40)},
bUO(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ae(d,D.Y,n).w.a.a
switch(p.gia().a){case 3:w=B.cHo
break
case 2:w=B.cge
break
default:w=B.cwo
break}v=C.cN(0,p.bvq(d),o,0,0,0)
u=p.bkR(d,m)
t=C.a1(p.bmY(d),1)
w=p.bhD(d,w)
n=C.ae(d,D.by,n).w
s=p.gHe()?p.bQf():p.bQg(d)
r=x.p
s=C.a([v,B.dyv,C.cp(!1,C.w(C.a([u,t,w,C.aR(new C.b6(D.oD,new C.B(new C.P(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.i,o,D.d,D.e,0,D.j),D.W,!1)],r)
if(p.Q!=null)s.push(C.cN(0,new C.fs(D.D.j(0.55),!0,C.aR(C.w(C.a([D.u9,D.a7,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.h4,o,o,o)],r),D.i,o,D.d,D.F,0,D.j),o,o,o),o),o,0,0,0))
if(p.e===E.oc)s.push(B.dyt)
q=new C.aK(D.Q,o,D.X,D.u,s,o)
if(m>=1024)return C.F(C.a([p.bGN(),C.a1(q,1)],r),D.i,o,D.d,D.e,0,o)
return q},
bvq(d){var w,v,u,t,s,r=this,q=null
if(r.gia()===B.j_){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.l3||v===E.j5?D.cT:D.b3
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
u=C.a([new C.cJ(v,D.v,D.u,new C.aa(s,u,new Y.a7n(w,q),q),q)],x.p)
v=r.p1
if(v!=null){t=v.a
v=v.b
u.push(C.b9(q,C.u(q,q,D.h,q,q,new C.r(q,q,C.ah(D.f.j(0.9),2),q,q,q,D.af),q,80,q,q,q,q,q,80),q,q,t-40,q,v-40,q))}return C.cb(q,new C.aK(D.Q,q,D.bK,D.u,u,q),D.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dzS(r),new A.dzT(r,w),q,q,q,q,q,q,q,new A.dzU(r,d),q,q,q,q,q,q,q,q,!1,D.at)}return Ar.Mj}if(r.gia()===D.fY)return new C.aK(D.Q,q,D.bK,D.u,C.a([B.b_e,C.dY(y.G,D.v,q,q,D.f.j(0.25),D.Ku,new A.dzV(),!1,D.b5,D.b3,!1,q,q,B.aCF,q,q),B.b2R,r.azo(D.o.j(0.1),384)],x.p),q)
return new C.aK(D.Q,q,D.bK,D.u,C.a([B.b2y,r.azo(D.o.j(0.1),384)],x.p),q)},
azo(d,e){var w=null
return C.b9(w,C.aR(C.u(w,w,D.h,w,w,new C.r(w,w,w,w,C.a([new C.bu(30,D.am,d,D.G,90)],x.V),w,D.af),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bVJ(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ae(e,D.Y,x.l).w.a
t.l(new A.dAv(t,d))
H.pX()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.YT(new C.x(u,v)).bU(new A.dAw())
s.YQ(new C.x(u,v)).bU(new A.dAx())
C.cD(D.ig,new A.dAy(t))},
bkR(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ae(d,D.by,x.l).w
if(o.gia()===B.rY)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.gia()===D.fY&&o.e===E.Aq)w="Di\xe1logo aberto com o professor"
else{v=B.d6M.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bN7(o.gbe5(),D.yJ,"Conversas do Professor"),D.N],v))
u.push(new C.dV(new A.dzz(o),"Voltar",n))
u.push(D.ag)
t=D.f.j(0.15)
s=C.q(999)
if(o.gia()===B.j_)r="C\xc2MERA"
else r=o.gia()===D.fY?"CONVERSA":"LEIS"
u.push(C.a1(C.w(C.a([C.F(C.a([B.bdb,D.N,new C.bR(1,D.ap,C.u(n,C.d(r,n,1,D.x,n,n,C.ad(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.T,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.r(t,n,n,s,n,n,D.l),n,n,n,n,AA.f5,n,n,n),n)],v),D.i,n,D.d,D.e,0,n),C.d(w,n,1,D.x,n,n,C.ad(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.j),1))
u.push(D.N)
u.push(o.a4e(new A.dzA(o),D.cQ,16,"Fechar Professor",36))
u=C.F(u,D.i,n,D.d,D.e,0,n)
s=C.a([o.akt(new A.dzB(o,d),!0,D.dW,"Cards IA")],v)
if(e>=1024)s.push(o.bMi(new A.dzC(o),Az.hA,"Nova janela"))
if(o.gia()===B.rY)D.c.v(s,C.a([o.akt(new A.dzD(o),!0,D.cb,"Trocar")],v))
if(o.gia()===B.j_&&o.k2){t=o.k1
r=t?B.bqf:B.brj
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.D:D.f
D.c.v(s,C.a([o.bNa(new A.dzE(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aK(D.Q,n,D.X,D.h,C.a([o.a4e(new A.dzF(o),D.bW,16,"Ver explica\xe7\xe3o gravada",36),C.b9(n,C.u(D.v,C.d(""+t.length,n,n,n,n,n,A0.awV,n,n,n),D.h,n,B.aJd,D.i8,n,16,n,n,D.cP,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gHe()){t=o.y
r=t?D.du:D.nM
t=t?"Retomar conversa":"Pausar conversa"
t=o.a4e(o.gbgj(),r,16,t,36)
r=D.f.j(0.15)
q=C.q(999)
p=o.ax
D.c.v(s,C.a([t,C.u(n,C.d(""+D.m.ag(p,60)+":"+D.b.aO(D.m.q(D.m.a3(p,60)),2,"0"),n,n,n,n,n,A4.lN,n,n,n),D.h,n,n,new C.r(r,n,n,q,n,n,D.l),n,n,n,n,D.nJ,n,n,n)],v))}t=o.e
if(t===E.l3||t===E.j5)D.c.v(s,C.a([C.u(n,B.dOJ,D.h,n,n,new C.r(D.fs,n,n,C.q(999),n,n,D.l),n,n,n,n,D.fu,n,n,n)],v))
return new C.B(new C.P(16,m.r.b+14,16,8),C.w(C.a([u,D.L,C.cE(D.aAo,s,D.aX,n,6,8)],v),D.as,n,D.d,D.e,0,D.j),n)},
akt(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.am(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.aW,C.d(g,w,w,w,w,w,C.ad(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,C.u(w,C.F(s,D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bf,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lC(new C.at(u,1,D.B,-1)),w,w,D.U)},
bMi(d,e,f){return this.akt(d,!1,e,f)},
bmY(d){return C.d8(new A.dzJ(this))},
bmW(d){var w,v,u,t,s,r=null
if(this.gHe())return D.ba
w=Math.min(384,C.ae(d,D.Y,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.D.j(0.2)
t=C.q(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.dS(!0,new C.b6(new C.aE(0,w,0,1/0),C.cF(C.u(r,C.w(C.a([B.bxz,D.z,B.egk,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ad(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.i,r,D.d,D.F,0,D.j),D.h,r,r,new C.r(u,r,r,t,r,r,D.l),r,r,r,r,D.c5,r,r,r),r,r,new A.ai6(v,24,2,r),D.aA),r),r)},
a1M(d,e,f,g){var w=null
return new C.B(D.bl,C.b5(w,!0,w,C.b3(!1,D.H,!0,w,C.aG(!1,C.q(16),!0,C.w(C.a([this.a4e(g,e,19,f,44),D.cu,new C.aa(56,w,C.d(f,w,2,w,w,w,C.ad(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,!0,w,w,w,w,new C.z(d,x.Z),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.K,0,w,w,w,w,w,D.U),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w),w)},
bmX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=C.ae(d,D.Y,x.l).w.a.a
if(h>=640)w=350
else{v=D.k.K(h*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=j.ay
v=t.length
if(v>2)t=D.c.ft(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.h9.j(0.94)
r=C.q(14)
q=C.ah(K.jp,1)
u.push(C.u(i,C.d(j.gHe()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",i,i,i,i,i,B.e5Q,D.I,i,i),D.h,i,i,new C.r(s,i,q,r,i,i,D.l),i,i,i,i,D.bc,i,i,i))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.J)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.h9.j(0.95):D.o.j(0.92)
n=new C.ao(14,14)
if(r){m=new C.at(K.jp,1,D.B,-1)
l=new C.br(m,m,m,m)}else l=i
k=o.b
if(r)r=new A.aKo(k,j.e===E.j5&&!j.y,B.awN,i)
else r=C.d(k,i,4,D.x,i,i,B.awN,D.I,i,i)
u.push(C.u(i,new X.jI(r,i),D.h,i,i,new C.r(q,i,l,new C.aC(n,n,n,n),i,i,D.l),i,i,i,D.bM,B2.yi,i,i,i))}u=C.w(u,D.as,i,D.d,D.F,0,D.j)
s=j.z
r=s?B.djt:D.G
s=s?0:1
q=j.e
n=q===E.j5&&!j.y
s=AN.NW(C.qR(new C.Zy(n,q===E.l3&&!j.y,w,!0,B.fh3),D.ac,D.p6,s),D.ff,D.p6,r)
r=j.y?B.ere:j.bTY()
r=C.a([new C.b6(AM.tU,u,i),D.aa,s,B.epK,D.aa,r],v)
u=j.e
s=u===E.l3
if((s||u===E.j5)&&!j.y){if(u===E.j5)u=B.a2d
else if(s)u=B.a2b
else u=u===E.oc?B.a2c:B.a2a
D.c.v(r,C.a([D.L,C.F(C.a([new A.aEx(u,64,i),D.V,B.fto],v),D.i,i,D.aq,D.e,0,i)],v))}u=j.as
if(u!=null)D.c.v(r,C.a([D.L,B3.bf6(B.buq,G.h9,C.d(u,i,i,i,i,i,AB.qa,i,i,i),L.n7,i)],v))
r.push(D.a7)
r.push(C.cE(D.n1,C.a([j.a1M("professor-funcao-camera",B.EA,"C\xe2mera",new A.dzI(j)),j.a1M("professor-funcao-arquivo",Z.Ei,"Imagem ou PDF",j.gbsL()),j.a1M("professor-funcao-leis",D.cb,"Leis",j.gax1()),j.a1M("professor-funcao-transcricao",D.bW,"Transcri\xe7\xe3o",j.gbeI())],v),D.aX,i,4,10))
return C.aR(new C.b6(D.BK,C.w(r,D.i,i,D.d,D.F,0,D.j),i),i,i,i)},
bTY(){var w,v=null
switch(this.e.a){case 3:w=C.F(C.a([V.Pn,D.aW,new C.bR(1,D.ap,C.d("Explicando em voz alta\u2026",v,1,D.x,v,v,D.lP.pM(D.o,D.q),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
case 2:w=C.F(C.a([B.dd4,D.N,new C.bR(1,D.ap,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.x,v,v,D.lP.pM(A7.bF,D.q),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
case 1:w=C.F(C.a([As.Ii,D.aW,new C.bR(1,D.ap,C.d("Conectando com o professor\u2026",v,1,D.x,v,v,D.lP.cb(D.o),v,v,v),v)],x.p),D.i,v,D.aq,D.F,0,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lP.cb(D.ca),D.I,v,v)
break}return w},
bhD(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.gia()===D.fY||o.ay.length===0?n:D.c.gam(o.ay),k=o.f
if(k==null)k=o.gia()===B.j_?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.h9.j(0.95):D.o.j(0.9)
s=C.q(16)
r=u?C.ah(K.jp,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.ad(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.T,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.u(n,C.dn(C.w(C.a([q,D.aN,new X.jI(C.d(p,n,n,n,n,n,C.ad(n,n,u?D.CS:D.f,n,n,n,n,n,n,n,n,13,n,n,D.q,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.j),n,D.E,n,n,n,n,!1,D.C),D.h,n,B.aJ7,new C.r(t,n,r,s,n,n,D.l),n,n,n,n,AU.jw,n,n,1/0),D.L],w))}if(k!=null){u=D.o.j(0.9)
t=C.q(16)
s=C.ah(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.J_,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.L,o.a_G(new A.dzp(o),D.f,D.f.j(0.2),W.v8,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.L,o.a_G(new A.dzq(o),D.f,D.f.j(0.2),Ag.vc,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.gia()===B.j_)D.c.v(r,C.a([D.L,C.cE(D.aG,C.a([o.a_G(new A.dzr(o),D.f,D.f.j(0.2),A8.hd,"Tentar de novo"),o.a_G(new A.dzs(o),D.f,D.o,D.fU,"Conversar sem c\xe2mera")],w),D.aX,n,8,8)],w))
D.c.v(v,C.a([C.u(n,C.w(r,D.n,n,D.d,D.e,0,D.j),D.h,n,n,new C.r(u,n,s,t,n,n,D.l),n,n,n,n,Ad.ed,n,n,1/0),D.L],w))}if(o.gia()===D.fY){u=G.h9.j(0.9)
t=C.q(999)
s=C.ah(K.jp,1)
r=o.db
D.c.v(v,C.a([C.u(n,C.F(C.a([C.a1(C.d3(n,D.t,!1,n,!0,D.u,n,C.d5(),r,n,n,n,n,n,2,B.bC9,D.E,!0,n,n,!0,n,!1,n,D.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbNd(),n,!1,n,n,!1,n,!0,n,D.an,n,n,n,n,n,n,n,n,n,n,n,D.AS,!0,D.ah,n,D.b1,n,D.IH,n,n),1),new C.f2(r,new A.dzt(o),n,n,x.iO)],w),D.i,n,D.d,D.e,0,n),D.h,n,n,new C.r(u,n,s,t,n,n,D.l),n,n,n,n,B.b6u,n,n,n),D.L],w))}v.push(new C.aa(n,34,A3.fX(!0,n,n,new A.dzu(o,e),4,n,n,n,n,D.a9,new A.dzv(),!1),n))
v.push(D.aa)
return C.aR(new C.b6(S.n8,new C.B(D.cg,C.w(v,D.i,n,D.d,D.F,0,D.j),n),n),n,n,n)},
a_G(d,e,f,g,h){var w=null
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,C.u(w,C.F(C.a([C.am(g,e,w,w,w,14),D.aW,new C.bR(1,D.ap,C.d(h,w,1,D.x,w,w,C.ad(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bf,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.bf,w,w,D.U)},
bQf(){var w,v,u=this,t=null,s=u.w,r=s?W.v8:B.brG,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.h9.j(0.9):D.f
w=u.w
v=w?D.y_:D.f
w=w?D.f:D.d_
q=u.bN9(new A.dAl(u),v,w,s,r,q,48)
r=C.c_(D.fs,t,t,t,t,D.f,t,t,t,t,new C.bi(C.q(999),D.A),t,t,M.J9)
s=u.e===E.oc?B.ath:B.dNW
return C.F(C.a([q,D.V,C.a1(new C.aa(t,48,C.cM(s,t,new A.dAm(u),r),t),1)],x.p),D.i,t,D.d,D.e,0,t)},
bQg(d){var w,v,u=this,t=null,s=C.ae(d,D.Y,x.l).w,r=u.e,q=r===E.wp||r===E.tj
r=u.x?t:new A.dAn(u)
s=s.a.a>=640
w=s?32:24
v=C.q(999)
w=C.c_(D.o,t,t,t,t,D.f,t,t,new C.P(w,0,w,0),t,new C.bi(v,D.A),t,t,C.ad(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.q,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.ath
else{if(q)s=A8.hd
else s=u.gia()===D.fY?W.v8:D.dW
s=C.am(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.gia()===D.fY?"Falar agora":"Me explique"
v=C.F(C.a([s,D.N,new C.bR(1,D.ap,C.d(v,t,1,D.x,t,t,t,t,t,t),t)],x.p),D.i,t,D.d,D.F,0,t)
s=v}return C.F(C.a([new C.bR(1,D.ap,new C.b6(B.aJo,new C.aa(1/0,48,C.cM(s,t,r,w),t),t),t)],x.p),D.i,t,D.aq,D.e,0,t)}}
A.ai6.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.as(),l=C.aD()
l.r=this.b.gB(0)
l.b=D.aC
w=l.c=this.d
v=x.eh
u=new C.bo(m.r,D.a8,null,null,C.a([],v))
m=w/2
t=this.c
u.I(new C.iQ(C.d6(new C.ac(m,m,m+(e.a-w),m+(e.b-w)),new C.ao(t,t))))
for(m=C.og(u),w=C.a([],x.ds),t=new C.oh(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.az(C.js('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.y9(t,r)
p=0
for(;;){t.hh()
o=w[r].b
o===$&&C.e()
if(!(p<o.a.length()))break
t.hh()
o=w[r].b
o===$&&C.e()
n=Math.min(p+7,o.a.length())
d.b6(new C.bo(s,m.b,null,new C.d9([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
bl(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a3p.prototype={
J(){return new A.aWp(null,null)}}
A.aWp.prototype={
gtA(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,D.ft,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(C.ae(w,D.ak,x.l).w.ax){w=u.gtA()
w.aR(0)
w.sB(0,1)}else{w=u.gtA()
v=w.r
if(!(v!=null&&v.a!=null))w.uR(0,!0)}},
m(){this.gtA().m()
this.b9Z()},
A(d){var w=null,v=x.bA,u=this.gtA(),t=this.a.c
return new C.dJ(new C.aZ(u,new C.aM(0.45,1,v),v.i("aZ<bq.T>")),!1,C.u(w,w,D.h,w,w,AI.BN,w,t,w,w,w,w,w,t),w)}}
A.a3c.prototype={
J(){return new A.aUQ(null,null)}}
A.aUQ.prototype={
gtA(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,Af.dh,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(C.ae(w,D.ak,x.l).w.ax){w=u.gtA()
w.aR(0)
w.sB(0,0.5)}else{w=u.gtA()
v=w.r
if(!(v!=null&&v.a!=null))w.uR(0,!0)}},
m(){this.gtA().m()
this.b9S()},
A(d){var w=this.a.c?B.c5O:B.cL5
return C.cU(this.gtA(),new A.cw6(this,w),null,null)}}
A.Ut.prototype={
J(){return new A.aZJ(new C.cq(D.b_,$.aB()))},
aoa(d,e){return this.e.$2(d,e)}}
A.aZJ.prototype={
gCL(){var w=this.d
return w===$?this.d=this.a.c:w},
gSr(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cq(new C.ej(w,D.dF,D.cv),$.aB())}return v},
a2(){this.a7()
this.D8()},
m(){var w=this.gSr(),v=$.aB()
w.a4$=v
w.Y$=0
w=this.f
w.a4$=v
w.Y$=0
this.a_()},
D8(){var w=0,v=C.m(x.H),u,t=this,s,r,q
var $async$D8=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cMR(t))
s=t.a
s.toString
w=3
return C.b(s.aoa(t.gCL(),D.b.p(t.gSr().a.a)),$async$D8)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cMS(t,r))
case 1:return C.k(u,v)}})
return C.l($async$D8,v)},
gbNb(){var w,v,u=D.b.p(this.f.a.a).toLowerCase()
if(u.length===0)return B.a8o
w=this.a.f
v=C.a3(w).i("W<1>")
v=C.ka(new C.W(w,new A.cMU(u),v),15,v.i("L.E"))
w=C.I(v,C.M(v).i("L.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ae(b0,D.Y,a7).w,a9=B.d0u.h(0,a5.gCL().a)
if(a9==null)a9=B.czG
w=C.ae(b0,D.Y,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=B6.efJ(new C.ao(t,t),D.w4)
s=C.ah(K.jp,1)
r=a8?24:20
a8=a8?24:20
a7=C.ae(b0,D.by,a7).w
q=D.o.j(0.2)
p=C.q(12)
o=x.p
p=C.F(C.a([C.u(a6,B.bwo,D.h,a6,a6,new C.r(q,a6,C.ah(D.o.j(0.3),1),p,a6,a6,D.l),a6,32,a6,a6,a6,a6,a6,32),D.ag,B.baY,C.b3(!1,D.H,!0,a6,C.aG(!1,a6,!0,B.dVf,D.bb,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cMZ(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.h9,0,a6,a6,B.aSo,a6,a6,D.U)],o),D.i,a6,D.d,D.e,0,a6)
q=C.F(C.a([B.bar,new C.bR(1,D.ap,C.d(a5.gCL().c+" \xb7 "+a5.gCL().b,a6,1,D.x,a6,a6,Ae.wz,D.tn,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6)
n=C.d3(a6,D.t,!1,a6,!0,D.u,a6,C.d5(),a5.f,a6,a6,a6,a6,a6,2,a5.bqA("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cW),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.ffB,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cN_(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.an,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.l6,!0,D.ah,a6,D.b1,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbNb(),k=l.length,j=0;j<l.length;l.length===k||(0,C.J)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.h9
d=h===f.a?D.o:K.jp
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bu3,D.aW],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.jk
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.t(!0,h,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.fK(C.aG(!1,a6,!0,new C.B(D.fh,C.F(a0,D.i,a6,D.d,D.F,0,a6),a6),D.bf,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cN0(a5,i),a6,a6,a6,a6,a6,a6,a6),D.U,!1,0,e,a6,a6,a6,new C.lC(new C.at(d,1,D.B,-1)),!0,D.h,D.H,a6,a6))}m=C.cE(D.aG,m,D.aX,a6,6,6)
l=a5.gSr()
k=C.d3(a6,D.t,!1,a6,!0,D.u,a6,C.d5(),l,a6,a6,a6,a6,a6,2,a5.bqB(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.fjL,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cN1(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.an,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,AG.dM,!0,D.ah,a6,D.b1,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.h9
a0=new C.ao(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.jp
a3=new C.ao(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.ca
h.push(new C.fK(C.aG(!1,new C.aC(a3,a3,a3,a3),!0,new C.B(D.fu,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.t(!0,a4,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cN2(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.U,!1,0,d,a6,a6,a6,new C.bi(new C.aC(a0,a0,a0,a0),new C.at(a2,1,D.B,-1)),!0,D.h,D.H,a6,a6))}q=C.a([q,D.L,n,D.L,m,B.b3T,B.eme,D.L,k,D.L,B.eiO,D.aa,C.cE(D.aG,h,D.aX,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.h9.j(0.7)
m=C.q(16)
k=C.ah(K.jp,1)
h=C.a([C.F(C.a([B.bAW,D.aW,new C.bR(1,D.ap,C.d(a5.gCL().c+" \xb7 Artigo "+l.a.a,a6,1,D.x,a6,a6,B.edZ,a6,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6),D.ai],o)
if(a5.w)h.push(B.dO5)
else h.push(C.d('"'+a5.r+'"',a6,3,D.x,a6,a6,B.eaN,a6,a6,a6))
D.c.v(q,C.a([D.J,C.u(a6,C.w(h,D.n,a6,D.d,D.e,0,D.j),D.h,a6,a6,new C.r(n,a6,k,m,a6,a6,D.l),a6,a6,a6,a6,D.b9,a6,a6,1/0)],o))}q=C.dn(C.w(q,D.n,a6,D.d,D.e,0,D.j),a6,D.E,a6,a6,a6,a6,!1,D.C)
n=D.b.p(l.a.a).length===0?a6:new A.cN3(a5,b0)
m=C.c_(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bi(C.q(16),D.A),a6,a6,M.J9)
l=D.b.p(l.a.a)
if(l.length===0)l="..."
return C.aR(new C.b6(new C.aE(0,576,0,w.a.b*0.9),C.u(a6,C.w(C.a([p,B.a0h,new C.bR(1,D.ap,q,a6),B.a0h,new C.aa(1/0,48,C.cM(C.F(C.a([V.a54,D.N,new C.bR(1,D.ap,C.d("Explicar Art. "+l+" da "+a5.gCL().c,a6,1,D.x,a6,a6,a6,a6,a6,a6),a6)],o),D.i,a6,D.d,D.F,0,a6),a6,n,m),a6)],o),D.i,a6,D.d,D.F,0,D.j),D.h,a6,a6,new C.r(T.qB,a6,s,t,a6,a6,D.l),a6,a6,a6,new C.P(v,16,u,0),new C.P(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
aC0(d,e,f,g){var w=null,v=f==null?w:C.am(f,B.oR,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.em(w,new C.cc(4,C.q(12),L.n7),w,new C.P(12,t,12,t),w,w,w,w,!0,new C.cc(4,C.q(12),L.n7),w,w,w,w,w,G.h9,!0,w,w,w,w,new C.cc(4,C.q(12),new C.at(D.o.j(0.6),1,D.B,-1)),w,w,w,w,w,w,w,w,B.e63,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.e2N,u,w,w,w,w,w,w,w,w,w)},
bqA(d,e){return this.aC0(40,d,e,null)},
bqB(d,e,f){return this.aC0(d,e,null,f)}}
A.a2F.prototype={
gaIa(){var w=new C.aL(Date.now(),0,!1),v=new A.cnJ()
return"me-explique-"+C.cO(w)+"-"+C.n(v.$1(C.cK(w)))+"-"+C.n(v.$1(C.dk(w)))},
Pt(d,e,f,g){return this.boh(d,e,f,g)},
boh(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s,r,q,p
var $async$Pt=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.pX()
s=$.rU()
r=C.a([AR.T5(e,g,f)],x.gr)
w=6
return C.b(s.hF(0,AD.tG(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$Pt)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a0(x.aU).f.aQ(B.dWF)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Pt,v)},
A(d){var w,v,u=this,t=null,s=C.aw(d),r=x.l,q=C.ae(d,D.Y,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.F(C.a([C.a1(C.w(C.a([B.elY,C.d(""+o+" "+n,t,t,t,t,t,Au.mX,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1),C.b3(!1,D.H,!0,t,C.aG(!1,t,!0,B.dUT,D.bb,!0,t,t,t,t,t,t,t,t,t,t,t,new A.cnK(d),t,t,t,t,t,t,t),D.h,R.eE,0,t,t,D.bb,t,t,D.U)],m),D.i,t,D.d,D.e,0,t)
o=p.length
o=o===0?B.dlY:A3.fX(!0,t,t,new A.cnL(u),o,t,D.ad,t,t,D.C,new A.cnM(),!0)
r=C.ae(d,D.by,r).w
w=p.length===0?t:new A.cnN(u,d)
w=C.a1(Q.dd(B.bA9,t,B.erW,w,C.c_(D.o,D.o.j(0.6),t,t,t,D.f,t,D.j2,t,t,new C.bi(C.q(999),D.A),t,t,M.J9)),1)
v=p.length===0?t:new A.cnO(u,d)
v=Q.dd(B.bAG,t,B.ekh,v,C.c_(R.eE,t,t,t,t,D.a5,t,D.hX,An.Nq,t,new C.bi(C.q(999),D.A),t,t,B1.iF))
return C.u(t,C.w(C.a([new C.B(D.fT,n,t),B.a0f,new C.bR(1,D.ap,o,t),B.a0f,new C.B(new C.P(16,12,16,12+r.r.d),C.F(C.a([w,D.N,v,D.N,C.b3(!1,D.H,!0,t,C.aG(!1,t,!0,B.dVz,D.bb,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.cnP(u,d),t,t,t,t,t,t,t),D.h,R.eE,0,t,t,D.bb,t,t,D.U)],m),D.i,t,D.d,D.e,0,t),t)],m),D.i,t,D.d,D.F,0,D.j),D.h,t,new C.aE(0,1/0,0,q.a.b*0.85),new C.r(s.fx,t,t,A1.i5,t,t,D.l),t,t,t,t,t,t,t,t)}}
A.at3.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
A.atc.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
A.b4B.prototype={}
A.acr.prototype={
J(){return new A.amt(C.a([],x.gJ))}}
A.amt.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.aB()
p.w!==$&&C.bQ()
p.w=new C.cq(new C.ej(w,D.dF,D.cv),v)
u=$.edm()
v=x.bL
w=A.eg6(C.a([$.ex1(),$.ex3(),$.ex0(),$.ex4(),$.ex2(),$.ex_()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",AJ.rE,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bS,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.bQ()
p.d=w
v=A.ejj(o,C.a([w],x.k1),B.bS,o,o,!1,B.fbj,v)
p.e!==$&&C.bQ()
p.e=v
w=C.a([new A.In(w)],x.fO)
t=A.f8m(w,new A.b8n(C.a6([B.bS,new A.avW(C.a([n],x.s),B.cAu)],x.e,x.aj)))
w=new A.b8f(w,B.XZ).bti(A.auU(t))
s=C.fY(t,x.e_)
r=C.fY(w,x.lj)
q=C.aIA(B.dSr,x.N)
A.f29(t)
r=new A.b8o(t,w,o,new A.big(q,!1,new A.bij(s,r,o)))
r.bbv(t,w,B.XZ,o)
p.f!==$&&C.bQ()
p.f=r
v.a.d.lm(0,new A.cBl(p))
v.a.e.lm(0,new A.cBm(p))
v.a.f.lm(0,p.gbgz())
r=p.a
w=r.c
v.aXX(A.f6v(r.d,w))
p.P3()},
m(){var w=this.w
w===$&&C.e()
w.a4$=$.aB()
w.Y$=0
w=this.e
w===$&&C.e()
w.ax=!0
w.a.m()
w.gacn().m()
this.a_()},
P3(){var w=0,v=C.m(x.H),u=this,t
var $async$P3=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.b6K(null),$async$P3)
case 2:t=e
if(u.c!=null)u.l(new A.cB7(u,t))
return C.k(null,v)}})
return C.l($async$P3,v)},
bgA(d){var w=J.eCz(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cB6(this,w))},
gayZ(){var w,v,u,t,s
this.a.toString
w=$.HM()
v=w.a
v=v.VM("firebase_ai_professor")
this.a.toString
u=$.e7N
w=w.a
t=w.r
s=this.z
return A.f15(s,u,v,w.w,t)},
Cy(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Cy=C.i(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gayZ()
if(a3.length!==0){q.l(new A.cBa(q,a3))
w=1
break}q.a.toString
a4=$.HM().a
a5=J.xK(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.li(null,null,!0,null,new A.cBb(q,a5,a6),a4,null,!0,x.y),$async$Cy)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cBc(q))
t=5
a7={}
a4=q.f
a4===$&&C.e()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.esS(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.e()
o="Tema: "+D.b.p(a8.a.a)+"\nContexto da conversa: "+A.eay(q.a.d,900)
q.a.toString
n=q.gbvB()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$Cy)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a5n(),$async$Cy)
case 9:w=10
return C.b(q.P3(),$async$Cy)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fY(a8.c.a,x.e_)
C.aIA(a8.a,x.N)
a4.r!==$&&C.aW()
a9=a4.r=new A.bii(b0)}l=a9.cdH(m,a4.bPw(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.J)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.Gv){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.xK(d).length!==0)J.be(k,J.xK(d))
continue}a0=null
if(i instanceof A.a5L){if(e)b3=f
else{e=!0
b6=i.a
f=b6
b3=b6}b3=b0.b(b3)
if(b3){if(e)b7=f
else{e=!0
b6=i.a
f=b6
b7=b6}a0=b7}}else b3=!1
if(b3)for(b3=a0,b8=b3.length,b9=0;b9<b3.length;b3.length===b8||(0,C.J)(b3),++b9){a1=b3[b9]
c0=q.e
c0===$&&C.e()
c1=C.iw([a1],!1,b1)
c1.$flags=3
c0.aXX(new A.a5Y(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cBd(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a2(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cBe(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cBf(q))
w=r.pop()
break
case 7:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cy,v)},
Io(d,e){return this.bvC(d,e)},
bvC(d,e){var w=0,v=C.m(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Io=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:j=D.b.p($.HM().a.r)
i=$.oY
h=(i==null?$.oY=$.HK():i).tU("[DEFAULT]")
i=$.HJ()
C.iY(h,i,!0)
w=3
return C.b(A.ehN(new C.uA(h)).gahz().zF(B.aNw,B.aNy,null,B.aOX),$async$Io)
case 3:t=$.oY
h=(t==null?$.oY=$.HK():t).tU("[DEFAULT]")
C.iY(h,i,!0)
w=4
return C.b(A.ehN(new C.uA(h)).Yn(),$async$Io)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aX("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.eHl(!0)
t=x.ce
r=C.a([A.emV(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.azm()
n=A.eRB(j)
m=q.a.b
l=Ap.dKY("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.eDG(i.d,i.e,q,i.r)
q=C.avs()
if(q==null)q=new C.AB(C.a([],x.kG))
t=C.a([new A.y1("user",C.a([A.emV(e)],t))],x.od)
t=o.b_Z(t,n,p,new A.boT(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.y1("system",r))
w=5
return C.b(new A.bry(m.a,q,i).Wv(new A.cpn(l,n).cgZ(B.dY2),t).b8(o.gcdC(),x.io).aH(0,B0.a0r),$async$Io)
case 5:o=g.gd8(0)
k=o==null?null:D.b.p(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aX("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Io,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gayZ(),k=x.p,j=C.F(C.a([B.bwu,D.N,B.bb0,C.bd(m,m,m,m,AH.et,m,m,new A.cBg(d),m,m,m,"Fechar cards",m)],k),D.i,m,D.d,D.e,0,m),i=n.w
i===$&&C.e()
i=C.d3(m,D.t,!1,m,!0,D.u,m,C.d5(),i,m,m,m,m,m,2,B.bCk,D.E,!0,m,m,!0,m,!1,m,D.aT,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.an,m,m,m,m,m,m,m,m,m,m,m,D.bu,!0,D.ah,m,D.b1,m,m,m,m)
w=n.y
v=w?m:n.gbvz()
u=w?B.dUY:B.bAj
v=Q.dd(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.eaE,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e6L,m,m,m)
t=C.aw(d).c3W(D.dq,B.aQ2,C.aw(d).ok.c_A(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.J)(r),++p){o=r[p]
s.push(new A.a5Q(o,new A.JL(o)))}return C.b3(!1,D.H,!0,m,C.cp(!0,C.dn(C.w(C.a([j,D.ai,B.eo1,D.z,i,D.Z,v,D.L,w,D.L,u,D.a7,new C.Gw(t,C.w(s,D.as,m,D.d,D.e,0,D.j),m)],k),D.as,m,D.d,D.e,0,D.j),m,D.E,m,B.b6V,m,m,!1,D.C),D.W,!1),D.h,D.M,0,m,m,m,m,m,D.U)}}
A.aI3.prototype={}
A.Y2.prototype={
gd8(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.ade){t=u.a
s=u.b
r=t!=null?" due to "+t.q(0):""
q=s!=null?": "+s:""
C.az(A.e6b("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a2J!==r)r=B.a2K===o
else r=!0
m=!0
l=!0}else{m=!1
l=!1
r=!1}if(r){k=!0
if(m)j=o
else{if(l)r=n
else{n=a2[0]
r=n
l=k}o=r.d
j=o}if(l)r=n
else{n=a2[0]
r=n
l=k}i=r.e
r=C.n(j)
q=i!=null&&D.b.gbF(i)?": "+i:""
q=C.az(A.e6b("Candidate was blocked due to "+r+q))
r=q}else r=v
h=a1
q=!1
if(p){if(l)g=n
else{n=a2[0]
g=n
l=!0}h=g.a.b
g=h
if(g.length===1){f=h[0]
g=f
if(g instanceof A.vl){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aN(a0,new A.boQ())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eU(new C.W(new C.ea(a0,v),new A.boR(),v.i("W<L.E>")),new A.boS(),v.i("eU<L.E,c>")).hz(0)
break A}if(p)break A
v=r}return v}}
A.ade.prototype={}
A.c0I.prototype={}
A.On.prototype={}
A.bM8.prototype={}
A.Y6.prototype={}
A.PD.prototype={}
A.bqw.prototype={}
A.SX.prototype={
P(){return"UrlRetrievalStatus."+this.b},
aJ(){return this.c}}
A.a1p.prototype={}
A.c0D.prototype={}
A.Rj.prototype={}
A.Ic.prototype={
P(){return"BlockReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.yi.prototype={
P(){return"HarmCategory."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.PE.prototype={
P(){return"HarmProbability."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.axZ.prototype={}
A.WW.prototype={}
A.lV.prototype={
P(){return"FinishReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.Qk.prototype={}
A.Iv.prototype={
P(){return"ContentModality."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.Qf.prototype={
P(){return"MediaResolution."+this.b},
aJ(){return this.c}}
A.ax3.prototype={
aJ(){var w=C.K(x.N,x.X)
w.n(0,"maxOutputTokens",this.b)
w.n(0,"temperature",this.c)
return w}}
A.boT.prototype={
aJ(){var w=C.ca(this.b4r(),x.N,x.X)
return w}}
A.ayk.prototype={
P(){return"CodeLanguage."+this.b},
aJ(){return this.c}}
A.Zc.prototype={
P(){return"Outcome."+this.b},
aJ(){return this.c}}
A.bUa.prototype={
P(){return"Task."+this.b}}
A.e8z.prototype={}
A.cpn.prototype={
cgZ(d){var w=this.a,v=w.gnV(),u=this.b
return w.asr(0,C.e6p(v,C.a([u.b,u.a+":"+d.b],x.s),C.a3(v).c))}}
A.bc_.prototype={}
A.bbY.prototype={}
A.e6x.prototype={}
A.bry.prototype={
a2p(){var w=0,v=C.m(x.R),u,t=this,s,r,q
var $async$a2p=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.K(r,r)
r.n(0,"x-goog-api-key",t.a)
r.n(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.n(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dp(s,x.R),$async$a2p)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a2p,v)},
Wv(d,e){return this.caT(d,e)},
caT(d,e){var w=0,v=C.m(x.G),u,t=this,s,r,q,p
var $async$Wv=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a2p(),$async$Wv)
case 3:s=g
r=$.eBS()
w=4
return C.b(t.b.qS("POST",d,s,r.gk8().bL(e),null),$async$Wv)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.e6b("Server Error ["+p+"]: "+q.gwo(0)))
p=q.w
p=r.gox().bL(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Wv,v)}}
A.y1.prototype={
aJ(){var w,v,u=C.K(x.N,x.X),t=this.a
if(t!=null)u.n(0,"role",t==="function"?"user":t)
w=this.b
v=C.a3(w).i("ab<1,T>")
w=C.I(new C.ab(w,new A.bgc(),v),v.i("au.E"))
u.n(0,"parts",w)
return u}}
A.nF.prototype={
aJ(){var w,v=C.K(x.N,x.K),u=this.a
if(u!=null)v.n(0,"thought",u)
w=this.b
if(w!=null)v.n(0,"thoughtSignature",w)
return v}}
A.SU.prototype={
aJ(){var w=C.ca(x.G.a(this.BB()),x.N,x.X)
w.v(0,this.c)
return w}}
A.vl.prototype={
aJ(){var w,v=C.ca(x.G.a(this.BB()),x.N,x.X)
v.n(0,"text",this.c)
w=this.d
if(w!=null)v.n(0,"speechMetadata",w.aJ())
return v}}
A.aCA.prototype={
aJ(){var w,v=this,u=x.N,t=x.X,s=C.ca(x.G.a(v.BB()),u,t)
t=C.K(u,t)
t.n(0,"data",D.lZ.gk8().bL(v.d))
t.n(0,"mimeType",v.c)
w=v.e
if(w!=null)t.n(0,"willContinue",w)
s.n(0,"inlineData",t)
t=v.f
if(t!=null)s.n(0,"mediaResolution",C.a6(["level",t.c],u,u))
return s}}
A.aBq.prototype={
aJ(){var w=this,v=x.N,u=x.X,t=C.ca(x.G.a(w.BB()),v,u)
u=C.K(v,u)
u.n(0,"name",w.c)
u.n(0,"args",w.d)
v=w.e
if(v!=null)u.n(0,"id",v)
t.n(0,"functionCall",u)
return t},
gbJ(d){return this.c}}
A.aAx.prototype={
aJ(){var w,v=this,u=x.N,t=C.ca(x.G.a(v.BB()),u,x.X)
t.n(0,"file_data",C.a6(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.n(0,"mediaResolution",C.a6(["level",w.c],u,u))
return t}}
A.aAj.prototype={
aJ(){var w=x.N,v=C.ca(x.G.a(this.BB()),w,x.X)
v.n(0,"executableCode",C.a6(["language",this.c.c,"code",this.d],w,w))
return v}}
A.ayj.prototype={
aJ(){var w=x.N,v=C.ca(x.G.a(this.BB()),w,x.X)
v.n(0,"codeExecutionResult",C.a6(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.azm.prototype={
cdD(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.R(d)
v=w.h(d,l)
if(v==null)w=w.W(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.v(d,l)
throw C.y(A.f7a(u==null?C.V_(u):u))}A:{g=!1
if(h){w=J.R(d)
t=w.h(d,k)
if(t==null)w=w.W(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.v(d,k)
g=J.bI(x.W.a(g),A.f0B(),x.ho)
g=C.I(g,g.$ti.i("au.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.R(d)
r=s.h(d,j)
if(r==null)s=s.W(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.v(d,j)
w=A.eZt(q==null?C.V_(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.R(d)
o=p.h(d,i)
if(o==null)p=p.W(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.v(d,i)
A.f7e(n==null?C.V_(n):n)
break C}break C}return new A.Y2(g,w)},
b_Z(d,e,f,g,h,i,j){var w,v=C.K(x.N,x.X)
v.n(0,"model",e.b+"/"+e.a)
w=C.a3(d).i("ab<1,U<c,T?>>")
w=C.I(new C.ab(d,new A.bic(),w),w.i("au.E"))
v.n(0,"contents",w)
v.n(0,"generationConfig",g.aJ())
v.n(0,"systemInstruction",j.aJ())
return v}}
A.aAG.prototype={
q(d){return"FirebaseAIException: "+this.a},
$ibD:1}
A.aCJ.prototype={
q(d){return this.a},
$ibD:1}
A.aKR.prototype={$ibD:1}
A.aIt.prototype={
q(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a5(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibD:1}
A.aG8.prototype={
q(d){return this.a},
$ibD:1}
A.aIs.prototype={
q(d){return this.a},
$ibD:1}
A.aAH.prototype={
q(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibD:1}
A.aAF.prototype={}
A.bQp.prototype={
aJ(){var w,v=C.K(x.N,x.X),u=this.a
if(u!=null)v.n(0,"speaker",u)
w=this.b
if(w!=null)v.n(0,"style",w)
return v}}
A.IS.prototype={
gahz(){var w,v=this.d
if(v==null){v=$.e6e
if(v==null){v=$.b7J()
w=new A.Qh(new A.aAJ(""),null)
$.md().n(0,w,v)
$.e6e=w
v=w}v=this.d=v.Ve(this.c).auJ()}return v},
a1D(){var w=0,v=C.m(x.H),u=this,t,s
var $async$a1D=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:$.ehM.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.m()
w=2
return C.b(x.B.b(s)?s:C.dp(s,x.H),$async$a1D)
case 2:return C.k(null,v)}})
return C.l($async$a1D,v)},
Yn(){var w=0,v=C.m(x.x),u,t=this,s
var $async$Yn=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.gahz()
u=s.xI(!1)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yn,v)}}
A.b8Z.prototype={}
A.b93.prototype={}
A.b9s.prototype={}
A.b9t.prototype={}
A.a4w.prototype={
ad4(){var w=0,v=C.m(x.j6),u=this,t
var $async$ad4=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
$.e72.h(0,t)
t=C.aX("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.k(null,v)}})
return C.l($async$ad4,v)}}
A.Qh.prototype={
bbS(d){var w=d.a.a
A.ehK($.ejp.bv(0,w,new A.bxP(d)),w)
$.e71.n(0,w,new C.fb(null,null,x.og))
w=this.a4v(d)
this.c!==$&&C.bQ()
this.c=w},
a4v(d){return this.bOz(d)},
bOz(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a4v=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.ac2(d.a.a),$async$a4v)
case 7:q=f
if(r.e){w=1
break}p=new C.IK(q)
r.d=A.eH0(p,A.f3B()).d_(new A.bxO(r,d))
t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a4v,v)},
Ve(d){return $.ejo.bv(0,d.a.a,new A.bxQ(d))},
m(){var w=0,v=C.m(x.H),u=this,t
var $async$m=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u.e=!0
t=u.c
t===$&&C.e()
w=2
return C.b(t,$async$m)
case 2:t=u.d
t=t==null?null:t.V(0)
w=3
return C.b(x.B.b(t)?t:C.dp(t,x.H),$async$m)
case 3:u.d=null
t=$.e71.H(0,u.ghg().a.a)
t=t==null?null:t.aM(0)
w=4
return C.b(x._.b(t)?t:C.dp(t,x.z),$async$m)
case 4:$.e72.H(0,u.ghg().a.a)
if($.ejp.H(0,u.ghg().a.a)!=null)A.ehK(null,u.ghg().a.a)
$.ejo.H(0,u.ghg().a.a)
return C.k(null,v)}})
return C.l($async$m,v)},
auJ(){return this},
zF(d,e,f,g){return this.bZv(d,e,f,g)},
bZv(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$zF=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.e72.H(0,s.ghg().a.a)
p=s.ghg()
o=C.cr()
if(o===D.cJ){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cr()!==D.bX)n=C.cr()===D.e8
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a6z(p.a.a,o,n,A.eXy(d,e,g),A.eXF(d,e),null),$async$zF)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a2(l)
if(p instanceof C.i1){r=p
q=C.ak(l)
A.dXj(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$zF,v)},
xI(d){return this.b10(!1)},
b10(d){var w=0,v=C.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xI=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Yo(r.ghg().a.a,!1),$async$xI)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.i1){q=o
p=C.ak(m)
A.dXj(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$xI,v)},
B1(){var w=0,v=C.m(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$B1=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Yg(r.ghg().a.a),$async$B1)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.i1){q=o
p=C.ak(m)
A.dXj(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$B1,v)}}
A.aaJ.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.aaJ)||C.aA(e)!==C.aA(w))return!1
if(w===e)return!0
return A.dOV(w.a,e.a)&&A.dOV(w.b,e.b)},
gG(d){var w=[C.aA(this)]
D.c.v(w,[this.a,this.b])
return A.b5j(w)},
q(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.Xn.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.Xn)||C.aA(e)!==C.aA(w))return!1
if(w===e)return!0
return A.dOV(w.a,e.a)&&A.dOV(w.b,e.b)},
gG(d){var w=[C.aA(this)]
D.c.v(w,[this.a,this.b])
return A.b5j(w)},
q(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.cEs.prototype={
i7(d,e,f){if(C.jL(f)){e.iK(0,4)
e.abI(f)}else if(f instanceof A.aaJ){e.iK(0,129)
this.i7(0,e,[f.a,f.b])}else if(f instanceof A.Xn){e.iK(0,130)
this.i7(0,e,[f.a,f.b])}else this.aej(0,e,f)},
oR(d,e){var w,v,u
switch(d){case 129:w=this.mi(0,e)
w.toString
x.W.a(w)
v=J.R(w)
u=v.h(w,0)
u.toString
return new A.aaJ(C.bk(u),C.eE(v.h(w,1)))
case 130:w=this.mi(0,e)
w.toString
x.W.a(w)
v=J.R(w)
u=v.h(w,0)
u.toString
C.bk(u)
w=v.h(w,1)
w.toString
return new A.Xn(u,C.ed(w))
default:return this.aei(d,e)}}}
A.aAJ.prototype={
a6z(d,e,f,g,h,i){return this.bZs(d,e,f,g,h,i)},
bZs(d,e,f,g,h,i){var w=0,v=C.m(x.H),u=this,t,s,r
var $async$a6z=C.i(function(j,k){if(j===1)return C.j(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.mh(t,B.xk,null,x.q).fk(0,[d,e,f,g,h,i]),$async$a6z)
case 2:s.dP6(r.a(k),t,!0)
return C.k(null,v)}})
return C.l($async$a6z,v)},
Yo(d,e){return this.b0Z(d,!1)},
b0Z(d,e){var w=0,v=C.m(x.x),u,t=this,s,r,q,p
var $async$Yo=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.mh(s,B.xk,null,x.q).fk(0,[d,!1]),$async$Yo)
case 3:u=r.bh(q.dP6(p.a(g),s,!0))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yo,v)},
ac2(d){return this.cfv(d)},
cfv(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$ac2=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.mh(s,B.xk,null,x.q).fk(0,[d]),$async$ac2)
case 3:r=q.dP6(p.a(f),s,!1)
r.toString
u=C.bk(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$ac2,v)},
Yg(d){return this.b0w(d)},
b0w(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$Yg=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.mh(s,B.xk,null,x.q).fk(0,[d]),$async$Yg)
case 3:r=q.dP6(p.a(f),s,!1)
r.toString
u=C.bk(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yg,v)}}
A.bms.prototype={}
A.c1K.prototype={}
A.c1L.prototype={}
A.JL.prototype={
u(d,e){if(e==null)return!1
if(J.bb(e)!==C.aA(this))return!1
return e instanceof A.JL&&e.a==this.a},
gG(d){return C.aU(C.aA(this),C.vR(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w="<optimized out>#"
if(C.aA(this)===B.fa8)return"["+(w+C.dD(this.a))+"]"
return"[ObjectKey "+(w+C.dD(this.a))+"]"}}
A.afO.prototype={
J(){return new A.ap0(C.a([],x.s),C.a([],x.n),D.a_,C.ar(x.jx),null,1,!1)}}
A.ap0.prototype={
a2(){var w,v=this
v.a7()
v.e=A.epa(v.a.c)
w=v.mM(v.gbU4())
v.d!==$&&C.bQ()
v.d=w},
ah(){this.baF()
this.aND()},
aI(d){var w,v,u,t=this
t.aS(d)
w=d.c
if(!D.b.R(t.a.c,w)){D.c.a9(t.f)
t.w=1}v=t.a
u=v.c
if(w!==u||d.d!==v.d){w=A.epa(u)
t.e=w
v=t.f
u=v.length
w=w.length
if(u>w)D.c.sD(v,w)
t.y=!1}t.aND()},
gbtG(){return Math.max(0.001,this.a.r.a/1e6)},
gazI(){var w,v,u=this,t=!0
if(!u.a.d){w=u.f
v=w.length
if(v>=u.e.length)t=v!==0&&u.r-D.c.gam(w)<u.gbtG()}return t},
aND(){var w=this,v=w.c
v.toString
v=C.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0){v=w.d
v===$&&C.e()
v.aR(0)
for(v=w.f;v.length<w.e.length;)v.push(w.r-Math.max(0.001,w.a.r.a/1e6))
w.aO5()}else{if(w.gazI()){v=w.d
v===$&&C.e()
v=v.a==null}else v=!1
if(v){w.x=D.a_
v=w.d
v===$&&C.e()
v.hc(0)}}},
aO5(){var w=this
if(w.y||w.a.d)return
w.y=!0
$.aO.p1$.push(new A.cQf(w))},
bU5(d){var w,v=this,u=D.k.K((d.a-v.x.a)/1e6,0,0.05)
v.x=d
v.l(new A.cQg(v,u))
if(!v.gazI()){w=v.d
w===$&&C.e()
w.aR(0)
v.aO5()}},
m(){var w=this.d
w===$&&C.e()
w.m()
this.baG()},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=C.aw(d).ax,h=d.a0(x.mp)
if(h==null)h=D.hR
w=h.w.c2(k.a.e)
v=w.b
if(v==null)v=i.k3
h=k.f
u=h.length
t=k.r
s=k.a
r=0
for(;;){if(!(r<u&&t-h[r]>=Math.max(0.001,s.r.a/1e6)))break;++r}if(s.d){u=C.bO(d,D.ak)
u=u==null?j:u.ax
q=u!==!0}else q=!1
u=Math.sin(k.r*6)
t=w.r
p=(t==null?14:t)*0.62
t=k.a
s=t.c
t=t.d
o=k.e
o=C.a([C.bB(j,j,j,j,j,j,j,j,j,j,C.bX(o,0,C.cv(r,"count",x.S),C.a3(o).c).hz(0))],x.fq)
for(n=r;n<h.length;++n){m=k.e[n]
l=v.j(v.gr1(v)*D.ce.a8(0,D.k.K((k.r-h[n])/Math.max(0.001,k.a.r.a/1e6),0,1)))
o.push(new C.bn(m,j,j,D.a3,j,j,j,j,j,j,new C.t(!0,l,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)))}if(q){k.a.toString
o.push(new C.tQ(new C.B(AQ.a1U,C.eV(D.v,C.u(j,j,D.h,j,j,new C.r(i.b,j,j,j,j,j,D.af),j,p,j,j,j,j,j,p),j,0.72+0.28*(0.5+0.5*u),j,j),j),D.Hv,j,j))}return C.b5(j,j,j,C.eO(C.bB(o,j,j,j,j,j,j,j,j,w,j),j,j,j,j,j),!1,j,j,j,j,!0,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,!t,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,D.S,j)}}
A.atD.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=A9.fn(w)
w=s.c
w.toString
v=Aa.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=C.ce(w,w.r,C.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
A.JO.prototype={
P(){return"OrbState."+this.b}}
A.ahp.prototype={
J(){return new A.arq(new C.dP(0,$.aB()),D.a_,C.ar(x.jx),null,1,!1)}}
A.arq.prototype={
ga3u(){var w,v,u=this,t=u.w
if(t===$){w=C.a([],x.n)
for(v=0;v<4;++v)w.push(B.Q2[v]===u.a.c?1:0)
u.w!==$&&C.aW()
u.w=w
t=w}return t},
a2(){var w,v=this
v.a7()
w=v.mM(v.gbYH())
v.d!==$&&C.bQ()
v.d=w},
ah(){this.bbd()
this.aQl()},
aI(d){this.aS(d)
this.aQl()},
aQl(){var w,v,u,t=this,s=t.c
s.toString
s=C.bO(s,D.ak)
s=s==null?null:s.ax
if(s===!0){s=t.d
s===$&&C.e()
s.aR(0)
t.f=0
for(w=0;w<4;++w){v=B.Q2[w]
s=t.ga3u()
u=v===t.a.c?1:0
s[v.a]=u}}else{s=t.d
s===$&&C.e()
if(s.a==null){t.x=D.a_
s.hc(0)}}},
bYI(d){var w,v,u,t,s,r,q,p,o,n=this,m=D.k.K((d.a-n.x.a)/1e6,0,0.05)
n.x=d
for(w=-m,v=w*5.5,u=0;u<4;++u){t=B.Q2[u]
s=t===n.a.c?1:0
r=n.ga3u()
q=t.a
p=r[q]
r[q]=p+(s-p)*(1-Math.exp(v))}v=n.a.c
if(!(v===B.Hk||v===B.Hl))o=0
else{v=n.e
o=0.45+0.35*Math.sin(v.a*5.2)*Math.sin(v.a*1.9)}s=D.k.K(o*n.a.r,0,1)
v=n.f
n.f=v+(s-v)*(1-Math.exp(w*(s>v?22:9)))
n.r=n.r+m*(0.5+2.4*n.ga3u()[2]+1.1*n.f)
w=n.e
w.sB(0,w.a+m)},
m(){var w=this.d
w===$&&C.e()
w.m()
w=this.e
w.a4$=$.aB()
w.Y$=0
this.bbe()},
A(d){var w,v,u,t=this,s=null,r=t.a
r=r.w.h(0,r.c)
w=t.a
v=w.e
u=t.e
return C.b5(s,s,s,new C.da(C.cF(s,s,s,new A.aUT(u,t,w.f,u),new C.al(v,v)),s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.S,s)}}
A.aUT.prototype={
bYG(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.dP)
for(w=0;w<10;++w)k.push(new A.cw8(w,g,h,d,e,f).$0())
v=$.as()
u=C.a([],x.eh)
t=new C.bo(v.r,D.a8,null,null,u)
for(w=0;w<10;w=q){s=k[D.m.a3(w-1+10,10)]
r=k[w]
q=w+1
p=k[q%10]
o=k[(w+2)%10]
if(w===0){v=new C.ci(r.a,r.b)
u.push(v)
n=t.f
if(n!=null)v.bx(n)
t.bD()}v=p.a
n=p.b
m=r.a
l=r.b
n=new C.hc(m+(v-s.a)/6,l+(n-s.b)/6,v-(o.a-m)/6,n-(o.b-l)/6,v,n)
u.push(n)
v=t.f
if(v!=null)n.bx(v)
t.bD()}t.I(new C.du())
return t},
aj(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b.a,a1=b3.f_(D.G),a2=e.c,a3=a2.ga3u(),a4=a3[0],a5=a3[1],a6=a3[2],a7=a3[3],a8=a2.f,a9=a2.r,b0=b3.gdu()/2,b1=b0*(0.6+0.012*Math.sin(a0*1.6)*(a4+a6)-0.07*a6+0.11*a8*a7+0.035*a8*a5)
for(a2=a0*0.55,a3=0.35+0.65*a8,w=a5*a3,a3=a7*a3,v=0;v<3;++v){u=D.k.a3(a2+v/3,1)
t=new A.cw9(e,b2,a1,b1,b0,a8,u)
t.$2(1-u,w)
t.$2(u,a3)}a2=0.12*a8
a3=b1*(1.24+a2)
$.as()
w=C.aD()
t=e.d
s=x.O
w.sdP(new C.jr(D.v,0.5,D.O,d,0,C.a([t[0].j(0.34),t[0].j(0)],s),B.cju,d).dU(0,C.fw(a1,a3)))
b2.aX(a1,a3,w)
r=e.bYG(a1,b1,0.028*a4+0.05*a6+0.13*a8*(a5+a7)+0.03,a9,0)
w=b2.c
J.bF(w.save())
b2.zR(0,r)
a3=C.aD()
a3.r=t[2].gB(0)
b2.b6(r,a3)
for(a3=0.34+0.16*a6,q=a0*0.7,p=1-a6,o=a1.a,n=a1.b,m=0.12*a6,v=0;v<3;){l=a9*(0.9+0.25*v)+v*2.1
k=b1*(a3+0.1*Math.sin(q+v))
j=new C.x(o+Math.cos(l)*k,n+Math.sin(l*(1-0.18*v*p))*k)
i=b1*(1-0.13*v-m+a2)
h=new C.cG(D.aH,D.ay,D.aP,D.aS,D.aK);++v
g=v%2
h.sdP(new C.jr(D.v,0.5,D.O,d,0,C.a([t[g].j(0.95),t[g].j(0)],s),d,d).dU(0,C.fw(j,i)))
b2.aX(j,i,h)}f=C.fw(a1.an(0,new C.x(b1*0.32,b1*0.42)),b1*0.72)
a2=f.gbr()
a3=C.aD()
a3.sdP(new C.jr(D.v,0.5,D.O,d,0,C.a([D.f.j(0.5),D.f.j(0)],s),d,d).dU(0,f))
b2.aX(a2,(f.c-f.a)/2,a3)
w.restore()},
bl(d){return d.d!==this.d}}
A.au0.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=A9.fn(w)
w=s.c
w.toString
v=Aa.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=C.ce(w,w.r,C.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
A.az4.prototype={
q(d){return this.a}}
A.Z9.prototype={
q(d){return this.a}}
A.bzZ.prototype={
F2(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.k.gut(d)?u.a:u.b
return w+u.fy.y}w=D.k.gut(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bve(w)
else u.ahN(w)
w=D.k.gut(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bve(d){var w,v,u,t=this
if(d===0){t.ahN(d)
t.aE5(0)
return}w=D.k.dr(Math.log(d)/$.eep())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a3(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.ahN(v)
t.aE5(w)},
aE5(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.q(d)
if(v.k4===0)t.a=u+D.b.aO(w,s,"0")
else v.bTs(s,w)},
aDR(d){var w
if(D.k.gut(d)&&!D.k.gut(Math.abs(d)))throw C.y(C.d4("Internal error: expected positive number, got "+C.n(d),null))
w=D.k.dr(d)
return w},
bQr(d){if(d==1/0||d==-1/0)return $.e41()
else return D.k.a6(d)},
ahN(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.k.aa(a1)
v=0
u=0
t=0}else{w={}
s=d.aDR(a1)
a0.a=s
r=a1-s
w.a=r
if(D.k.aa(r)!==0){a0.a=a1
w.a=0}new A.bA2(a0,w,d,a1).$0()
t=C.ed(Math.pow(10,a0.b))
q=t*d.dx
p=D.k.aa(d.bQr(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.ejG(p)>A.ejG(D.m.aa(d.aDR(w.a*q))))w.a=p/q
u=D.m.hH(p,t)
v=D.m.a3(p,t)}s=a0.a
if(typeof s=="number"&&s>$.e41()){o=D.k.eu(Math.log(s)/$.eep())-$.eyo()
n=D.k.a6(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aY("0",D.m.aa(o))
s=D.k.aa(s/n)}else m=""
l=u===0?"":D.m.q(u)
k=d.bG5(s)
j=k+(k.length===0?l:D.b.aO(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aY("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.ff(j.charCodeAt(f)+g)
w.a+=e
d.bwM(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bvf(D.m.q(v+t),a0.c)},
bG5(d){var w
if(d===0)return""
w=J.a_(d)
return D.b.R(w,"-")?D.b.aw(w,1):w},
bvf(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.eeH()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.ff(d.charCodeAt(u)+v)
r.a+=t}},
bTs(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.ff(e.charCodeAt(s)+v)
t.a+=u}},
bwM(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a3(u-w,v.e)===1)v.k2.a+=v.fy.c},
q(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.aEg.prototype={}
A.bA_.prototype={
bLe(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a3M()
w=n.bLp()
m.d=n.a3M()
v=n.b
if(v.cu()===";"){++v.b
m.a=n.a3M()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eM("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a3M()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.eBZ()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a3M(){var w,v,u,t=new C.ey(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.cdA(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
cdA(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cu()
if(w==="'"){v=s.lG(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a2S)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a2S)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bLp(){var w,v,u,t,s,r=this,q=new C.ey(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.cdI(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eM('Malformed pattern "'+o+'"',null,null))
o=r.y
p=o+p
t=p+r.Q
n=r.f
w=u>=0
s=w?t-u:0
n.x=s
if(w){p-=u
n.y=p
if(p<0)n.y=0}p=n.w=(w?u:t)-o
if(n.ax){n.r=o+p
if(s===0&&p===0)n.w=1}p=Math.max(0,r.as)
n.Q=p
if(!r.r)n.z=p
n.as=u===0||u===t
p=q.a
return p.charCodeAt(0)==0?p:p},
cdI(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cu()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eM('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eM('Multiple decimal separators in pattern "'+p.q(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eM('Multiple exponential symbols in pattern "'+p.q(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cu()==="+"){v=p.cfg(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eM('Malformed exponential pattern "'+p.q(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bRr.prototype={
cfg(d){var w=this.lG(1);++this.b
return w},
lG(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cu(){return this.lG(1)},
q(d){return this.a+" at "+this.b}}
A.yJ.prototype={
P(){return"PluralCase."+this.b}}
A.aHA.prototype={
q(d){return"Synchronous validation requires the schema at "+this.a.q(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibD:1}
A.p5.prototype={
P(){return"JsonType."+this.b}}
A.bKD.prototype={}
A.bKE.prototype={}
A.bKF.prototype={
b12(d){var w,v
for(w=this.b,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
v.toString
if($.b84().$2(v.b,d))return v.a}return null},
bOy(d,e){A.esB(d,e,new A.bKH(this))},
bwp(d,e){var w
if(!d.gVT()||d.glC().length===0)return e
w=d.glC()
if(D.b.R(w,"/"))return this.bPr(e,w)
else return this.buF(w,e)},
bPr(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aw(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kX(q,0,q.length,D.aZ,!1)
p=C.a5(p,"~1","/")
o=C.a5(p,"~0","~")
if(t.b(s)){p=J.de(s)
if(!p.W(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eS(s,o))s=J.v(s,o)
else if(v.b(s)&&C.b8(o,l)!=null){n=C.eP(o,l,l)
p=J.R(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hH(s)){w=x.N
v=x.X
if(s)m=C.K(w,v)
else{u=x.z
m=C.a6(["not",C.K(u,u)],w,v)}return m}return l},
buF(d,e){var w={}
w.a=null
new A.bKG(w,C.ar(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ahe.prototype={
aL5(d){var w,v=d.FN(),u=this.r
if(u.W(0,v)){u.h(0,v)
return null}u=this.d
v=d.FN()
w=u.b.h(0,v)
if(w==null)C.az(new A.aHA(v))
return u.bwp(d,w)},
anF(d){var w=this
return new A.ahe(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aQt(d){var w=this
return new A.ahe(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hu.prototype={
P(){return"ValidationErrorType."+this.b}}
A.mM.prototype={
c2(d){var w=this.a.le(d.a)
return A.e4O(this.b.le(d.b),w)},
aWU(d){var w,v,u,t=C.hp(this.a,x.N),s=C.hp(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.J)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.e4O(s,t)},
q(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.tP.prototype={}
A.RA.prototype={$ibD:1}
A.a80.prototype={
Wc(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dZa
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aX2()){p.r&=4294967294
return!0}r=$.o_
try{p.aXS()
$.o_=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.e()
o=!J.D(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a2(q)
u=C.ak(q)
p.w=new A.RA(v,u)
p.r|=16;++p.z}$.o_=r
p.aS0()
p.r&=4294967294
return!0},
Zd(d){var w,v,u=this
if(u.uj$==null){u.r|=36
for(w=u.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.Zd(w)}}u.aVW(d)},
XK(d){var w,v=this
if(v.uj$!=null){v.av_(d)
if(v.uj$==null){v.r&=4294967263
for(d=v.nH$;d!=null;d=d.c){w=d.a
w===$&&C.e()
w.XK(d)}}}},
arl(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.uj$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arl()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.e3z()
w=u.m0()
u.Wc()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.ed5(v)}v=u.y
v===$&&C.e()
return v},
lm(d,e){return this.adO(e)},
gbJ(d){return this.c},
gatr(){return this.d},
gat_(){return this.e},
gaUu(){return this.r},
gxw(d){return this.z}}
A.aOh.prototype={}
A.aiY.prototype={}
A.azL.prototype={
aob(){var w,v,u=this,t=u.hc(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
hc(d){var w,v=this,u=v.e
if((u&1)!==0)A.e3z()
u|=1
v.e=u
v.e=u&4294967287
v.aS_()
v.aXS()
$.xA=$.xA+1
w=$.o_
$.o_=v
return new A.bke(v,w)},
arl(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dUZ
$.dUZ=w}},
m(){if(((this.e|=8)&1)===0)this.apv()},
$0(){var w
try{this.aob()}catch(w){this.m()
throw w}return this.gez()},
aS_(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.xA=$.xA+1
w=$.o_
$.o_=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.apv()
throw v}finally{$.o_=w
A.dXV()}}},
apv(){var w,v,u=this
for(w=u.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.XK(w)}u.nH$=u.a=null
u.aS_()},
gaUu(){return this.e},
gbJ(d){return this.f}}
A.aQi.prototype={}
A.aIF.prototype={}
A.aIG.prototype={}
A.bcd.prototype={}
A.aDm.prototype={
aX2(){var w,v,u,t
for(w=this.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v=v.gxw(v)
u=w.r
u===$&&C.e()
t=!0
if(v===u)if(w.a.Wc()){v=w.a
v=v.gxw(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aXS(){var w,v,u,t
for(w=this.nH$;w!=null;w=t){v=w.a
v===$&&C.e()
u=v.Lg$
if(u!=null)w.w=u
v.Lg$=w
w.r=-1
t=w.c
if(t==null){this.nH$=w
break}}},
aS0(){var w,v,u,t,s=this.nH$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.e()
if(u===-1){u=s.a
u===$&&C.e()
u.XK(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.e()
t=s.w
u.Lg$=t
if(t!=null)s.w=null}this.nH$=w}}
A.bzu.prototype={}
A.rp.prototype={
gB(d){return C.az(C.f9(null))},
gbJ(d){return null},
gatr(){return null},
gat_(){return null},
q(d){return J.a_(this.gB(this))},
aJ(){return this.gB(this)},
$0(){return this.gB(this)},
cu(){var w,v=$.o_
$.o_=null
try{w=this.gB(this)
return w}finally{$.o_=v}},
lm(d,e){return C.az(C.f9(null))},
Zd(d){return C.az(C.f9(null))},
XK(d){return C.az(C.f9(null))},
aVW(d){var w=this.uj$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.ewE(new A.bFD(this))
this.uj$=d}},
gxw(d){return C.az(C.f9(null))},
Wc(){return C.az(C.f9(null))},
m0(){var w,v,u,t,s=this,r=$.o_
if(r==null)return null
w=s.Lg$
if(w!=null){v=w.d
v===$&&C.e()
v=v!==r}else v=!0
if(v){u=new A.bzu()
u.r=0
u.a=s
v=u.b=r.nH$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Lg$=r.nH$=u
if((r.gaUu()&32)!==0)s.Zd(u)
return u}else{v=w.r
v===$&&C.e()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nH$
w.b=v
w.c=null
r.nH$=v.c=w}return w}}return null},
adO(d){return A.ehm(new A.bFE(this,d),null).$0()},
av_(d){var w,v,u,t=this.uj$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.uj$=v
if(u)A.ewE(new A.bFF(this))}}}}
A.Fp.prototype={
Wc(){return!0},
Zd(d){this.aVW(d)},
XK(d){this.av_(d)},
lm(d,e){return this.adO(e)},
gB(d){var w,v=this.m0()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.e()
return w},
mq(d,e){var w=this.w
w===$&&C.e()
w=!J.D(e,w)
if(w){this.c9p(e)
return!0}return!1},
c9p(d){var w,v,u=this
if($.b6c>100)A.e3z()
A.f85(u)
u.w=d
u.f=!0;++u.x
$.dZa=$.dZa+1
$.xA=$.xA+1
try{for(w=u.uj$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arl()}}finally{A.dXV()}},
gbJ(d){return this.b},
gatr(){return this.c},
gat_(){return this.d},
gxw(d){return this.x}}
A.aoF.prototype={}
var z=a.updateTypes(["yJ()","C(U<c,T?>)","h(A,np<k4>,U<c,T?>,h(np<k4>))","iC(U<c,@>)","a9<~>()","C(jt)","c(kl)","C(c)","~()","c(c)","C(kl)","C(U<c,@>,lr)","T?(c,U<c,@>,lr)","~(pQ)","lm(lm)","N<h0>(N<h0>,jt)","T?(c,U<c,@>,lr)(c)","id?()","C(T?)","T?(T?)","C(mI)","T?(U<c,@>,lr)","L<E5>(c)","~(mH)","~(c)","C(t7)","U<c,@>(t7)","C(tJ<k4>)","~(aS)","c(Z9)","C(p5)","p(T?)","iC(iC)","U<c,uq>()","~(c,uq)","uq()","N<Fc>()","~(c,a1J)","aea()","T?(U<c,@>,lr)(c(T?,U<c,@>))","m0<T?>(T?)","a9<~>([e4G?])","N<ob>(T?)","ob(@)","C(iC?)","iC?(+pending,value(C,T?))","c(U<c,@>,lr)","~(id)","~(c,c?,lr)","iq<lp,lW>(iq<lp,lW>,eg8)","~(np<k4>?)","h?(A,np<k4>)","Qq(np<k4>)","pS()","a9<~>?(U<c,@>,lr)","C(kl,N<mI>)","p(t7,t7)","C(l5)","kl(In)","ct<c>(L<lp>,L<lW>,U<c,T?>?)","~(rz)","~(l5)","Ut(A)","a2F(A)","~(@)","a9<c>({instrucaoSistema!c,pedido!c})","~(tJ<k4>)","L<c>(c)","ie(A)","c(l5)","C(nF)","C(vl)","c(vl)","T(nF)","SU()","Y2(T)","0&(T,dH)","IS()","a9<~>(IS)","a4w()","Qh()","C(kl,kl)","p(+(p,pQ),+(p,pQ))","C(iq<lp,lW>)","p5(@)","c(p5)","C(hu)","U<c,T?>(mI)","C(c,CO<Fp<T?>>)","c(T?)","C(+(c,la),CO<rp<T?>>)","a9<T?>(Pv)","a2K(lW)","c(iq<lp,lW>)","~(T?)","C(v8)","+(p,C)(np<k4>)","p(h0,h0)","C(c[C,C])","a9<zF>()","a9<c>(lX,c)","Qk(T?)","WW(T?)","Y6(T?)","PD?(T?)","a1p(T?)","nF(T?)","On(T?)","Rj(T?)","C(c?)","c(c?)","T?(U<c,@>,lr)(iC(U<c,@>))","N<XK>()","a9<+logado,premium(C,C?)>()","U<c,T?>(y1)"])
A.c4m.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:44}
A.c4n.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:68}
A.c4o.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gE9(s):16;--w.c}w.b=D.m.p7(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.Z7(v,t)
w.b=v-D.m.p7(q,t)
w.a=t
return q},
$S:68}
A.c4p.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bt(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.blm.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1110}
A.cJq.prototype={
$0(){return this.a.bNW(this.b)},
$S:265}
A.cJp.prototype={
$0(){return this.a.bNV(this.c,this.b)},
$S:282}
A.cJr.prototype={
$0(){return this.b.bBW(this.a.a)},
$S:282}
A.bBu.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.ekK(this.b.gu0(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+38}
A.bBt.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.ar(a8),b0=C.ar(a8)
a8=a6.a
i=a8.chF(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.J)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.Gv){J.be(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Kb){if(s)a0=t
else{s=!0
a1=u.a
t=a1
a0=a1}if(typeof a0=="string"){if(s)a2=t
else{s=!0
a1=u.a
t=a1
a2=a1}p=a2
if(q)d=r
else{q=!0
a3=u.b
r=a3
d=a3}d=C.hH(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.c1q(p)
m=f.$0().bx(n)
J.ef(a9,m)
if(!o)J.ef(b0,m)
J.be(a7,new A.a5L(n))}}}catch(a5){l=C.a2(a5)
a8=l
if(a8 instanceof A.id)$.eev().n(0,a8,C.fY(a7,x.dR))
throw a5}k=a9.cL(b0)
try{if(J.c5(k))a6.d.$0().aRW(k)}catch(a5){j=C.a2(a5)
a8=j
h=x.bm
h=C.I(new C.ea(a7,h),h.i("L.E"))
if(a8 instanceof A.id)$.eev().n(0,a8,C.fY(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aWP(b0)
return a7},
$S:z+36}
A.bex.prototype={
$2(d,e){return e.a8(0,d)},
$S:z+49}
A.b8g.prototype={
$2(d,e){return J.An(e,new A.b8h(d))},
$S:z+55}
A.b8h.prototype={
$1(d){return A.HA(this.a.c,d.a)},
$S:z+20}
A.b8i.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dUu.prototype={
$1(d){return d.length!==0},
$S:1}
A.e24.prototype={
$1(d){return d.c},
$S:z+6}
A.dNY.prototype={
$1(d){return A.auU(C.a([d.a],x.Q))},
$S:z+58}
A.dNX.prototype={
$2(d,e){return A.HA(d.c,e.c)},
$S:z+81}
A.dNW.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dWO.prototype={
$1(d){return A.HA(d.c,this.a.c)},
$S:z+10}
A.dWP.prototype={
$1(d){return d.gYH()},
$S:z+6}
A.bJ9.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bhz(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bJa.prototype={
$0(){var w=this.a,v=this.b,u=A.eno(!0,!1,v),t=w.a,s=C.M(t).i("bz<1>"),r=s.i("L.E")
w=w.gbOq()
A.etf(C.cs(new C.bz(t,s),r),w,u,"root")
return A.etF(C.cs(new C.bz(t,s),r),w,!1,null,v)},
$S:522}
A.bJb.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bIO.prototype={
$0(){var w=this
return A.e9E(new A.bIP(w.a,w.b,w.c,w.d))},
$S:0}
A.bIP.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.e()
w=v.b
u.c0U(w,v.c&&v.d==null)
A.etg(w.aJ())},
$S:0}
A.bJ4.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bJ5.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bJ6.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bJ7.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bJ_.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bJ0.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.d2(u),s=0;s<w.length;w.length===v||(0,C.J)(w),++s)t.H(u,w[s])},
$S:0}
A.bJ1.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bJ2.prototype={
$0(){return this.a.kf(this.b)},
$S:0}
A.bIY.prototype={
$0(){var w=this.c
this.a.y.n(0,this.b,w)
return w},
$S:0}
A.bIZ.prototype={
$0(){var w=this.c
this.a.z.n(0,this.b,w)
return w},
$S:0}
A.bJ3.prototype={
$0(){var w=this.a.e
w===$&&C.e()
return w.aXY(this.b,B.azD)},
$S:0}
A.bJ8.prototype={
$0(){return this.b.a8d(this.a.a)},
$S:0}
A.bIU.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.e()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a3(e).i("e0<1>"),e=new C.e0(e,u),e=new C.ba(e,e.gD(0),u.i("ba<au.E>")),t=g.d,s=w.a,u=u.i("au.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.aca(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.scbe(0,p.e)
m.e=C.bV(p.d,r,q)
m.f.m5(m)}else{w.aca(n)
v.push(new C.X(t.h(0,n),A.egx(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.J)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.X(k,j))}D.c.bg(e,new A.bIT())
w.c9d(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.J)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aQJ(j)}w.cgB(g.e)},
$S:0}
A.bIT.prototype={
$2(d,e){return D.m.ac(d.a,e.a)},
$S:z+82}
A.bIV.prototype={
$0(){var w=this.a.e
w===$&&C.e()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.Bh(0,"/",this.c)},
$S:0}
A.bIW.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.e()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.I(q,x.N)
u=r.e
v.push(u)
t=A.esv(v)
s=w.h_(0,A.esv(q))
if(x.j.b(s)){q=r.a
if(q.b)w.Bh(0,t,q.a)
else{q=J.R(s)
v=r.f
if(q.gD(s)>v){w.Bh(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.Bh(0,t,q.a)
if(q.b&&q.a==null)J.bp(s,u,null)
q=q.c
if(q!=null)A.eZ4(s,u,q)}},
$S:0}
A.bIX.prototype={
$0(){var w=this.c
this.b.anQ(w)
this.a.as.H(0,w)},
$S:0}
A.bIQ.prototype={
$1(d){return d.a===this.a},
$S:z+83}
A.bIR.prototype={
$1(d){return d.a},
$S:z+93}
A.bIN.prototype={
$1(d){return A.dSB(d)===this.a},
$S:z+20}
A.bIS.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.dSK.prototype={
$1(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
$S:6}
A.dOU.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dWX.prototype={
$1(d){return d instanceof A.iC?d.aJ():J.a_(d)},
$S:1114}
A.dYs.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.dYt.prototype={
$0(){var w=this.a
return new C.ab(w,new A.dYr(),C.a3(w).i("ab<1,c>")).hz(0)},
$S:41}
A.dYr.prototype={
$1(d){return A.xC(x.a.b(d)?d.gB(d):d)},
$S:112}
A.dUW.prototype={
$1(d){return new A.dUX(this.a,d)},
$S:z+111}
A.dUX.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dUU.prototype={
$1(d){return new A.dUV(d)},
$S:z+39}
A.dUV.prototype={
$2(d,e){return this.a.$2(J.v(d,"value"),d)},
$S:z+46}
A.dUK.prototype={
$1(d){var w,v=J.v(d,"value"),u=!0
if(v!=null){w=J.fU(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.iC(!1,"This field is required.",null,null):B.wL},
$S:z+3}
A.dUL.prototype={
$1(d){var w=J.R(d)
return A.fbA(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dUM.prototype={
$1(d){var w=J.R(d)
return A.fbx(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dUN.prototype={
$1(d){var w=J.R(d)
return A.fby(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dUO.prototype={
$1(d){var w,v=J.v(d,"value")
if(typeof v=="string"){w=$.eAh()
v=w.b.test(v)}else v=!1
return v?B.wL:B.fbr},
$S:z+3}
A.dUP.prototype={
$2(d,e){return A.f48(J.v(d,"value"),e)},
$S:z+21}
A.dUQ.prototype={
$2(d,e){return A.f7_(J.v(d,"url"),this.a)},
$S:z+54}
A.dUR.prototype={
$2(d,e){return J.An(A.erq("and",J.v(d,"values")),this.a)},
$S:z+11}
A.dUS.prototype={
$2(d,e){return J.jh(A.erq("or",J.v(d,"values")),this.a)},
$S:z+11}
A.dUT.prototype={
$2(d,e){return!this.a.$1(J.v(d,"value"))},
$S:z+11}
A.e25.prototype={
$1(d){return"en_US"},
$S:6}
A.dPa.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eP(w,null,null)}return w},
$S:1115}
A.dSJ.prototype={
$2(d,e){return D.b.aO(D.m.q(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1116}
A.dYq.prototype={
$1(d){return D.b.aO(D.m.q(d),2,"0")},
$S:32}
A.dYp.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cO(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a3(C.cO(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cK(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cK(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cK(v.a))
break A}if("M"===u){w=""+C.cK(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.dk(v.a))
break A}if("d"===u){w=""+C.dk(v.a)
break A}if("HH"===u){w=v.b.$1(C.jq(v.a))
break A}if("H"===u){w=""+C.jq(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kS(v.a))
break A}if("ss"===u){w=v.b.$1(C.C1(v.a))
break A}if("a"===u){w=C.jq(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dUJ.prototype={
$1(d){return d},
$S:z+32}
A.dUH.prototype={
$2(d,e){var w="grouping",v=J.R(e),u=v.h(e,"decimals"),t=A.aLa(v.h(e,w))
v=t==null?v.h(e,w):t
return A.f47(d,u,v,this.a)},
$S:275}
A.dUF.prototype={
$2(d,e){var w="grouping",v=J.R(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aLa(v.h(e,w))
v=s==null?v.h(e,w):s
return A.f45(d,u,t,v,this.a)},
$S:275}
A.dUG.prototype={
$2(d,e){return A.f46(d,this.a,J.v(e,"format"))},
$S:275}
A.dUI.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.NF(d)
if(r===0&&J.eS(e,t))w=t
else if(r===1&&J.eS(e,"one"))w="one"
else if(r===2&&J.eS(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eIC(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.R(e)
u=v.h(e,w)
return A.xC(u==null?v.h(e,s):u)},
$S:275}
A.beF.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.beG.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1118}
A.beI.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.R(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cT(v,"/ComponentCommon"))return
if(D.b.cT(v,"/Checkable")){l.a.a=!0
return}if(D.b.R(v,"#/")&&l.b.E(0,v))l.$1(A.egc(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.de(u)
s=t.W(u,"id")
for(t=t.gc3(u),t=t.gU(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.eEw(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Qp[n])
if(t.b(m))J.kz(m,l)}},
$S:20}
A.beK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.R(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.R(u,"#/")){t=D.b.R(u,"#/$defs/")
if(t){s=D.c.gN(D.b.aw(u,8).split("/"))
s=C.a5(s,"~1","/")
r=C.a5(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.HZ.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a56(n.c,D.b.aw(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.l1("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cs(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.ca(J.cL(o,t,w),t,w)
for(v=v.gc3(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
if(!J.D(s,"$ref")){s.toString
w.n(0,C.bk(s),n.$2(t.b,e))}}v=$.Ai()
C.ho(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.ho(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.n(0,w,!0)
return w}}w=C.K(x.N,x.X)
for(v=v.gc3(d),v=v.gU(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bk(s),n.$2(t.b,e))}v=$.Ai()
C.ho(d)
t=v.a.get(d)
if(t==null?!1:t)v.n(0,w,!0)
return w},
$S:1119}
A.beC.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.beD.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.ag(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.K(x.N,x.X)
for(v=J.ds(d),v=v.gU(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bk(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/$defs/")){r="common_types.json"+s
w.n(0,"$ref",r)
w.n(0,"commonTypesRef",r)}return w},
$S:169}
A.beN.prototype={
$1(d){return C.h6(d,C.V("~([01])",!0,!1,!1,!1),new A.beM(),null)},
$S:6}
A.beM.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.beL.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.kz(d,this)
else if(x.f.b(d)){w=J.R(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.R(v,"#")){u=D.b.ca(v,"#/$defs/")
if(u>0){t=D.b.aw(v,u)
w.n(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.kz(w.geD(d),this)}},
$S:20}
A.beO.prototype={
$2(d,e){return!B.A7.k(0,d)},
$S:523}
A.beP.prototype={
$2(d,e){var w
if(B.A7.k(0,d)){w=this.a
w=w!=null&&A.axQ(e,w.h(0,d))}else w=!0
return w},
$S:523}
A.beE.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.ag(d);w.t();)u.push(w.gC(w).b)
for(w=J.ag(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bOp(u)},
$S:z+59}
A.beH.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.R(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.c5(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.jh(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.R(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a56(r.b,"/"+J.a5I(s,8))))return!0
return!1},
$S:19}
A.boA.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.bfJ.prototype={
$1(d){return this.a.W(0,d)||this.b.$1(d)},
$S:1}
A.bfH.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:60}
A.bfI.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:60}
A.bTt.prototype={
$1(d){return this.a.d++},
$S:z+13}
A.bTu.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.auW(t,this.b.h(0,w))},
$S:z+22}
A.bhE.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bhG.prototype={
$1(d){return d.length!==0},
$S:1}
A.bhH.prototype={
$1(d){var w=C.a5(d,"~1","/")
return C.a5(w,"~0","~")},
$S:6}
A.bhD.prototype={
$1(d){var w=C.a5(d,"~","~0")
return C.a5(w,"/","~1")},
$S:6}
A.bhK.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.K(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a5x().b
n=(o.test(p)?C.b8(p,j):j)!=null
if(u.b(v)){o=J.de(v)
if(!o.W(v,q)||o.h(v,q)==null)o.n(v,q,n?[]:C.K(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.b8(q,j):j
o.toString
for(m=J.R(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.n(v,o,n?[]:C.K(t,s))
v=m.h(v,o)}}l=D.c.gam(i)
if(u.b(v)){w=k.c
u=J.d2(v)
if(w==null)u.H(v,l)
else u.n(v,l,w)}else{v.toString
w.a(v)
w=$.a5x()
w=w.b.test(l)?C.b8(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.R(v);t.gD(v)<=w;)t.E(v,j)
t.n(v,w,u)}else{u=J.R(v)
if(w<u.gD(v))u.n(v,w,j)}}}k.a.bHL(i)},
$S:12}
A.bhL.prototype={
$0(){var w=this.a.a,v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.bhI.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+88}
A.bhJ.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dRH.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.dOx.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dPq.prototype={
$1(d){return typeof d=="string"},
$S:37}
A.bTv.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.A_(A.pF("Surface '"+u.a+"' has been disposed.",B.t9,v,v,v,v,v),v)
w=new C.b0($.bc,x.ny)
w.nm(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+91}
A.bTw.prototype={
$0(){return this.a.ay.m5(this.b)},
$S:0}
A.bTx.prototype={
$0(){return this.a.ch.m5(this.b)},
$S:0}
A.bTy.prototype={
$0(){var w=this.a
w.ay.m()
w.ch.m()},
$S:0}
A.dOZ.prototype={
$1(d){return typeof d=="string"},
$S:37}
A.blD.prototype={
$1(d){return d!=null&&!J.D(d,"")},
$S:19}
A.b8q.prototype={
$1(d){return d.acX(this.a)},
$S:z+14}
A.b8j.prototype={
$1(d){return d.acX(this.a)},
$S:z+14}
A.b8m.prototype={
$1(d){return d.acX(this.a)},
$S:z+14}
A.b8k.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.bH9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
o.c.push(w)
v=J.R(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.R(u,"#/")){t=o.a
s=A.dPf(t.a,u)
if(s==null)s=A.dPf(t.b,u)
o.$1(s==null?A.dPf(t.c,u):s)}else{r=A.eWb(u)
if(typeof r=="string")o.$1(A.dPf(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Qp[q])
if(t.b(p))for(s=J.ag(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dRG.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+97}
A.dYn.prototype={
$2(d,e){return A.dSS(d,A.b6Y(e))},
$S:z+15}
A.dWQ.prototype={
$2(d,e){return A.dSS(d,A.auV(e))},
$S:z+15}
A.dWR.prototype={
$2(d,e){return A.dSS(d,A.auV(e))},
$S:z+15}
A.dQc.prototype={
$0(){var w=this.a,v=A.dST(w.a)
if(w.b==null&&v instanceof A.vV&&A.eVz(v.a))return!0
return A.dQb(w.a)},
$S:42}
A.c11.prototype={
$1(d){return d.c},
$S:z+6}
A.bxy.prototype={
$0(){var w=this
return A.eKA(w.b,null,A.eno(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("Zo<1,jn>()")}}
A.bxv.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(iq<1,jn>)")}}
A.bxx.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bWO(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bQA(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.J)(o),++t)for(s=q.bhB(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.bxw.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.ejm(g.b)}catch(n){m=C.a2(n)
if(m instanceof A.id){w=m
J.be(f,g.a.Q4(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.aq(e);++v){u=J.v(e,v)
t=null
try{s=m.alz(u)
t=s.a
for(k=m.ayg(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a2(n)
if(k instanceof A.id){q=k
h=t
p=h==null?u:h
o=A.ejk(q,p,v)
J.be(f,m.Q4(o,p))}else throw n}}return f},
$S:z+112}
A.bxl.prototype={
$1(d){var w=d.f.ac(0,B.bS)
return w>=0},
$S(){return this.a.$ti.i("C(iq<1,jn>)")}}
A.bxj.prototype={
$1(d){},
$S:39}
A.bxr.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bxu.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bxc.prototype={
$2(d,e){var w=null,v=this.a,u=v.gu0(),t=u.eV(u,new A.bxe(v,d),new A.bxf(v,e,d)),s=this.b.a.c
if(!A.HA(t.f.c,s))throw C.y(A.cT(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return t},
$S(){return this.a.$ti.i("iq<1,jn>(c,c)")}}
A.bxe.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(iq<1,jn>)")}}
A.bxf.prototype={
$0(){var w=null,v=this.a,u=v.gu0()
return C.az(A.cT(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.e2(u,new A.bxd(v),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
$S:204}
A.bxd.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(iq<1,jn>)")}}
A.bxn.prototype={
$0(){return A.ebR(this.a)},
$S:z+33}
A.bxo.prototype={
$2(d,e){return this.a.bv(0,d,new A.bxm(e))},
$S:z+34}
A.bxm.prototype={
$0(){return this.a},
$S:z+35}
A.bxi.prototype={
$2(d,e){return this.a.bv(0,d,new A.bxh(e))},
$S:1121}
A.bxh.prototype={
$0(){return this.a},
$S:1122}
A.bxs.prototype={
$0(){return A.f3I(this.a)},
$S:1123}
A.bx9.prototype={
$1(d){return J.c5(this.a.alC(this.b.rI(d)))},
$S:1}
A.bxa.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:71}
A.bxb.prototype={
$1(d){return J.D(J.v(d,"id"),this.a.a)},
$S:99}
A.bx8.prototype={
$0(){return this.a.bhw(this.b,this.c)},
$S:0}
A.bx7.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.VA(r)
w=A.b6L(r)
v=!D.kF.jG(t.e,s)
r=t.d
r===$&&C.e()
u=!D.kF.jG(r.cu(),w)
if(v)t.e=C.bV(s,x.N,x.z)
if(u)r.mq(0,w)
if(v)t.f.m5(t)
if(u)t.r.m5(w)},
$S:12}
A.bxp.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.bxq.prototype={
$2(d,e){return this.b.Mo(d,e)},
$S(){return this.a.$ti.i("iq<1,jn>(c?,c)")}}
A.bxt.prototype={
$2(d,e){var w=this
return w.a.aQ5(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:285}
A.bxg.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bHq(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cT(v,s,"VALIDATION_FAILED",C.a([A.NM("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.XT(d,t.r)
if(t.w)u.aZK(t.x)
if(!A.euT(t.y,t.z.a,t.Q))u.ci0(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(iq<1,jn>)")}}
A.bfE.prototype={
$1(d){var w=this.a
return w.pU(A.egw(w,d))},
$S:z+23}
A.bhy.prototype={
$1(d){return d.length!==0},
$S:1}
A.bhz.prototype={
$0(){return""},
$S:41}
A.bh3.prototype={
$1(d){return this.a.qx(d,this.b+1)},
$S:37}
A.bh4.prototype={
$1(d){return typeof d=="string"&&D.b.R(d,"@")},
$S:37}
A.bh5.prototype={
$1(d){return this.a.qx(d,this.b+1)},
$S:37}
A.bhq.prototype={
$0(){this.b.al6(this.a.a)
return this.c?B.fo:null},
$S:524}
A.bhr.prototype={
$0(){var w,v,u,t,s=C.K(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:265}
A.bhs.prototype={
$0(){var w,v,u,t,s=C.K(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.M(w).i("bw<1,2>")).gU(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:265}
A.bht.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:282}
A.bhp.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.bho.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.R(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.K(x.N,x.z)
for(v=p.d,v=new C.bw(v,C.M(v).i("bw<1,2>")).gU(0);v.t();){t=v.d
u=t.a
s=t.b
w.n(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ac(0,B.bS)>=0&&A.zX(w,B.fo)){p.e.$0()
return p.f?B.fo:null}if(A.zX(w,B.oq)){p.e.$0()
return p.r?B.oq:null}s=p.a
if(s.a!=null&&A.e5A(s.b,w)){o=s.a
o.toString
return A.egO(o,p.f,p.r)}p.e.$0()
r=A.az_(w)
v=u&&v.ac(0,B.bS)>=0
u=p.c
if(v){v=s.d
q=o.ahj(u,w,!0,p.f,s.c,v,new A.bhm(s))}else q=o.aDg(u,w)
if(x._.b(q)){t=o.bTQ(q,u.a)
s.a=t
s.b=r
return A.egO(t,p.f,p.r)}return q},
$S:524}
A.bhm.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+37}
A.bhn.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.e3z()
u=v.m0()
v.Wc()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.ed5(t)}v=v.y
v===$&&C.e()
r=v}catch(s){v=C.a2(s)
if(v instanceof A.RA){w=v
v=w.a
t=w.b
C.mn(v,t==null?C.po():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:279}
A.bhw.prototype={
$1(d){var w=this.a
if(w.e)return
A.De(new A.bhv(w,d))},
$S:222}
A.bhv.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.mq(0,this.b)
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mq(0,v+1)},
$S:12}
A.bhx.prototype={
$1(d){var w=this.b
if(w.e)return
A.De(new A.bhu(w))
this.a.Jz(d,this.c)},
$S:39}
A.bhu.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mq(0,v+1)},
$S:12}
A.bh1.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.bh_.prototype={
$1(d){A.De(new A.bgZ(this.a,this.b,this.c,d))},
$S:222}
A.bgZ.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b3h(u.c,t)
t.c.mq(0,A.az_(u.d))
t=t.d
w=t.m0()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.e()
t.mq(0,v+1)},
$S:12}
A.bh0.prototype={
$1(d){var w,v=this
if(d instanceof A.pE&&d.f===B.t9){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.De(new A.bgY(v.b,v.c))
v.a.Jz(d,v.d.a)},
$S:39}
A.bgY.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mq(0,u+1)},
$S:12}
A.bh2.prototype={
$1(d){return J.a_(d)},
$S:25}
A.bh6.prototype={
$2(d,e){return new C.b1(d,A.az_(e),x.d7)},
$S:1127}
A.bh7.prototype={
$2(d,e){return new C.b1(d,A.az_(e),x.d7)},
$S:1128}
A.bhB.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.zX(v,B.oq)
return new C.aXt(u,u?null:A.dT2(v))},
$S:1129}
A.bh8.prototype={
$1(d){return d===B.fo?null:d},
$S:169}
A.bha.prototype={
$1(d){var w,v,u,t,s,r=C.K(x.N,x.z)
for(w=J.R(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.R(v[t],"@@")?D.b.aw(v[t],1):v[t]
r.n(0,s,w.h(d,t))}return r},
$S:1130}
A.bhl.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.zX(e,B.fo))this.c.b=!0},
$S:1131}
A.bhh.prototype={
$1(d){return C.mn(this.a,this.b)},
$S:1132}
A.bhi.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.bhj.prototype={
$2(d,e){this.a.b=!0
C.mn(d,e)},
$S:186}
A.bhk.prototype={
$1(d){return this.a},
$S:1133}
A.bhb.prototype={
$1(d){this.a.push(d)
return this.b&&A.zX(d,B.fo)},
$S:19}
A.bhd.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mH(w,w,v+" is invalid: "+C.n(e instanceof A.id?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fo:w},
$S:1134}
A.bhe.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bPi(s.b[d],s.c,s.d)}catch(u){w=C.a2(u)
v=C.ak(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.d2(new A.bhf(),new A.bhg(s.e,d),x.X)},
$S:525}
A.bhf.prototype={
$1(d){return d},
$S:169}
A.bhg.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1136}
A.bhc.prototype={
$0(){var w=0,v=C.m(x.W),u,t=this,s,r,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:n=t.a
m=n
w=3
return C.b(t.b,$async$$0)
case 3:if(m.$1(e)){u=t.c
w=1
break}s=t.d+1,r=t.e,q=x._,p=t.f
case 4:if(!(s<r.length)){w=6
break}o=p.$1(s)
m=n
w=q.b(o)?7:9
break
case 7:w=10
return C.b(o,$async$$0)
case 10:w=8
break
case 9:e=o
case 8:if(m.$1(e)){w=6
break}case 5:++s
w=4
break
case 6:u=t.c
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:1137}
A.bhA.prototype={
$1(d){var w
if(d==null)return null
w=C.ca(this.a,x.N,x.z)
w.n(0,"event",d)
return w},
$S:1138}
A.bh9.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ac(0,B.bS)>=0&&J.jh(d,A.etz())){r.b.$0()
return null}q=r.c
w=C.K(x.N,x.X)
for(v=r.d,u=J.R(d),t=0;t<v.length;++t)w.n(0,v[t],u.h(d,t))
q.n(0,"context",w)
if(r.e){s=u.gam(d)
if(s!=null&&typeof s!="string")return null
q.n(0,"userMessage",s)}return q},
$S:1139}
A.dOF.prototype={
$1(d){return A.zX(d,this.a)},
$S:37}
A.dOG.prototype={
$1(d){return A.zX(d,this.a)},
$S:37}
A.dXv.prototype={
$3(d,e,f){return A.e5d(this.a.rI(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.dXw.prototype={
$1(d){return A.WM(this.a.rI(d))},
$S:z+16}
A.bez.prototype={
$3(d,e,f){return A.e5d(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.beA.prototype={
$1(d){return A.aL9(d)},
$S:274}
A.bey.prototype={
$1(d){var w
if(x.f.b(d)){w=J.R(d)
w=J.D(w.h(d,"type"),"object")&&!w.W(d,"properties")&&!w.W(d,"required")}else w=!1
return w},
$S:19}
A.boW.prototype={
$0(){var w,v,u,t=this.a
t.aCz()
w=t.a.b.e
v=t.c
v===$&&C.e()
u=t.aKX(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.e()
t.mq(0,x.P.a(u))}},
$S:12}
A.bpp.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.bpd.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.ebw(d)
else w=u.e?A.eW7(d):d
v=A.dSo(w)
u=this.c
return u==null?new A.m0(v):new A.a1H(u,v)},
$S:z+40}
A.boZ.prototype={
$1(d){this.a.an8(this.b,this.c.$1(d))},
$S:20}
A.bp_.prototype={
b_c(d){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.R(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.Wh(r)?5:6
break
case 5:w=7
return C.b(s.T0(C.bV(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bPp(q.c.aZR(),m,new A.bp7(n))
w=x._.b(p)?8:10
break
case 8:w=11
return C.b(p,$async$$1)
case 11:w=9
break
case 10:f=p
case 9:o=f
w=l.b(o)?12:14
break
case 12:n=C.bV(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.Vm(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pU(A.Dx("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.k(u,v)}})
return C.l($async$$1,v)},
$1(d){return this.b_c(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bp7.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bp0.prototype={
$1(d){return typeof d=="string"},
$S:37}
A.bp8.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dE(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a8n(r.a,r.b,r.AK(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.R(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iu(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.ob(r,p.AK(D.m.q(u)),u)
return v},
$S:z+42}
A.bp1.prototype={
$1(d){this.a.an8(this.b,this.c.$1(d))},
$S:20}
A.bp2.prototype={
$1(d){return new A.ob(J.a_(d),this.a.a.c.x,null)},
$S:z+43}
A.boX.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.J)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aN(w,new A.boY()))},
$S:1141}
A.boY.prototype={
$1(d){return d==null},
$S:z+44}
A.bpa.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.t:D.c.dZ(w,0,v-1)
A.De(new A.bpc(this.a,this.c,u))},
$S:0}
A.bpc.prototype={
$0(){this.b.$1(new A.bpb(this.a,this.c))},
$S:12}
A.bpb.prototype={
$2(d,e){var w=C.I(this.b,x.N)
w.push(d)
return this.a.an8(w,e)},
$S:163}
A.bp3.prototype={
$1(d){return typeof d!="string"},
$S:37}
A.bp9.prototype={
$1(d){return d.a?null:A.eQw(d.b,this.a,this.b)},
$S:z+45}
A.bp4.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.bp5.prototype={
$2(d,e){this.a.n(0,d,e)
return e},
$S:163}
A.bp6.prototype={
$1(d){var w=this,v=C.I(w.c,x.N)
v.push(D.m.q(d.a))
return w.a.aKX(d.b,w.b,v,w.d)},
$S:1142}
A.bpf.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:99}
A.bpg.prototype={
$1(d){this.a.d===$&&C.e()
return A.qI(this.b,"/$defs/"+d)},
$S:1}
A.bph.prototype={
$1(d){var w=this.a
if(!w.IE(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.li(d),A.eu8())}else w=!1
return w},
$S:99}
A.bpi.prototype={
$1(d){this.a.d===$&&C.e()
return A.qI(this.b,"/$defs/"+d)},
$S:1}
A.bpj.prototype={
$1(d){return this.a.IE(d,this.b)},
$S:99}
A.bpk.prototype={
$1(d){var w=this.a
if(!w.IE(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.li(d),new A.bpe())}else w=!1
return w},
$S:99}
A.bpe.prototype={
$1(d){return J.D(J.v(d,"type"),"boolean")},
$S:99}
A.bpl.prototype={
$1(d){var w=this.a
if(!w.IE(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.li(d),A.f4u())}else w=!1
return w},
$S:99}
A.bpm.prototype={
$1(d){var w=this.a
if(!w.IE(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.li(d),A.f4v())}else w=!1
return w},
$S:99}
A.bpn.prototype={
$1(d){var w=this.a
if(!w.IE(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aN(w.li(d),A.eu8())}else w=!1
return w},
$S:99}
A.bpo.prototype={
$1(d){return J.D(J.v(d,"type"),"object")},
$S:99}
A.boV.prototype={
$1(d){return this.a.a51(d,this.b,this.c).e},
$S:19}
A.boU.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
v=r.a
v.d===$&&C.e()
u=x.d
if(A.qI(C.a([w],u),"/$defs/DataBinding")||A.qI(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bWH(w)
if(t!=null){D.c.ar(t,r)
return}s=v.bPD(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dSp.prototype={
$2(d,e){return new C.b1(d,A.dSo(e),x.eB)},
$S:1143}
A.dSq.prototype={
$2(d,e){return new C.b1(d,A.dSo(e),x.kF)},
$S:1144}
A.dQq.prototype={
$1(d){var w=J.fU(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:37}
A.bzQ.prototype={
$1(d){var w=this.a
w.a4Z(new A.bzz(w,d))},
$S:z+13}
A.bzz.prototype={
$0(){return this.a.bId(this.b)},
$S:0}
A.bzR.prototype={
$1(d){var w=this.a
w.a4Z(new A.bzy(w,d))},
$S:2}
A.bzy.prototype={
$0(){return this.a.bIe(this.b)},
$S:0}
A.bzS.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.afB()},
$S:0}
A.bzO.prototype={
$0(){return C.ar(x.N)},
$S:522}
A.bzP.prototype={
$1(d){return d.Q||!this.a.d.W(0,d)},
$S(){return this.a.$ti.i("C(jo<1>)")}}
A.bzT.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.e()
t.v_(0)
t=u.z
t===$&&C.e()
t.v_(0)
u.Q=null
u.c.mq(0,null)
t=u.d
t=C.I(new C.bz(t,C.M(t).i("bz<1>")),u.$ti.i("jo<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.J)(t),++v)u.PY(t[v])
u.w.a9(0)
u.x.a9(0)
u.r.a9(0)
u.cx.a9(0)
u.cy.a9(0)
u.db.a9(0)
u.ax=!1},
$S:12}
A.bzM.prototype={
$2(d,e){return d.a===this.a},
$S:1145}
A.bzC.prototype={
$0(){return C.ar(this.a.$ti.i("jo<1>"))},
$S(){return this.a.$ti.i("ct<jo<1>>()")}}
A.bzD.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bzE.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bzF.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:287}
A.bzG.prototype={
$1(d){var w=this.a
w.a4Z(new A.bzB(w,this.b))},
$S:231}
A.bzB.prototype={
$0(){return this.a.a3l(this.b)},
$S:0}
A.bzN.prototype={
$0(){return C.ar(this.a.$ti.i("jo<1>"))},
$S(){return this.a.$ti.i("ct<jo<1>>()")}}
A.bzv.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jo<1>)")}}
A.bzw.prototype={
$0(){return C.ar(this.a.$ti.i("jo<1>"))},
$S(){return this.a.$ti.i("ct<jo<1>>()")}}
A.bzx.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jo<1>)")}}
A.bzA.prototype={
$3(d,e,f){var w,v=this,u=new C.X(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.n(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d9([v.b.a,new C.aJ(d.a,t,d.c),e,f])
if(v.c.W(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1147}
A.bzJ.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.ii(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bzL.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.X(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.n(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d9([i,new C.aJ(d.a,r,d.c),e,f])
v=null
try{v=l.b.bnz(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.M(i),p=new C.bw(i,r.i("bw<1,2>")).gU(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.agT(u.b,!1)}for(i=new C.bz(i,r.i("bz<1>")).aUC(0,C.a([w],x.mg)),i=new C.XX(J.ag(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.n(0,t,s)
p.kf(o.a0q(s))}}p.kf(l.f)
throw q}if(v!=null){if(j.z.W(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.n(0,m,(i==null?0:i)+1)}l.e.n(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("jo<1>?(+(c,p?,c?),c,c{index:p?})")}}
A.bzK.prototype={
$1(d){return d.f!==B.o0&&d.b===this.b},
$S(){return this.a.$ti.i("C(jo<1>)")}}
A.bzI.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.ob){if(this.a.cy.E(0,e))$.eAY().cv(D.iY,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.ag(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.ob?e:v)}else if(x.f.b(d))for(w=J.ds(d),w=w.gU(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.bk(t.a)
r=$.eBu()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.R.bo(s,null)+"]"
this.$2(t.b,e+q)}},
$S:285}
A.bzH.prototype={
$1(d){return d.f===B.H9&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(jo<1>)")}}
A.dP2.prototype={
$1(d){var w=B.d1l.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dSt.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.aq(w),u=v?J.v(w,d):null,t=A.eaW(u,J.v(this.c,d))
if(!v||!A.e2r(t,u))this.a.a=!1
return t},
$S:525}
A.dSW.prototype={
$1(d){return C.aU(d.a,A.eb7(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1148}
A.bK_.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.dZN(d))if(w.a==null)w.a=d},
$S:z+47}
A.bK4.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null
if(e!=null){w=r.a
if(w.a===e)v=w
else{w=r.b
u=w==null
t=u?q:w.c.h(0,e)
if(t==null){if(u)t=q
else{t=w.b
t=t==null?q:t.a}if(t===e)w=u?q:w.b
else w=q}else w=t
v=w}}else{w=r.b
v=w!=null?w.b:r.a}s=v==null?q:v.y.h(0,d)
if(s!=null)A.esT(s,d,f)},
$S:z+48}
A.bK1.prototype={
$0(){return this.a.a},
$S:z+17}
A.bK0.prototype={
$0(){return this.a.b},
$S:z+17}
A.bK2.prototype={
$1(d){return A.aL9(d)},
$S:274}
A.bK3.prototype={
$0(){return this.a.a},
$S:z+17}
A.bJX.prototype={
$3(d,e,f){return A.e5d(this.a.rI(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.bJY.prototype={
$1(d){var w=this.a
if(d===w.a)return A.WM(w)
return A.WM(this.b.rI(d))},
$S:z+16}
A.bJZ.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.WM(v)
throw C.y(A.avT("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.e1Y.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.dWT.prototype={
$2(d,e){var w=this,v=A.eqd(d,w.a,w.b,new A.dWU(w.c),new A.dWV(w.e),e,w.d,w.f)
if(v instanceof A.me)throw C.y(v)},
$S:1149}
A.dWU.prototype={
$1(d){return this.a.h(0,d)},
$S:71}
A.dWV.prototype={
$1(d){return this.a.h(0,d)},
$S:71}
A.dSQ.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.dXJ.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.avV("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bA(0),B.aO,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.ag(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eJ7(w,!0,x.N)
p.push(s)
throw C.y(A.Dw("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aO,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:526}
A.dOl.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.W(0,d))return
w=j.b
v=C.a([new C.a3D([d,0,J.kA(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gam(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.avV(h+u,i,g,D.t,B.aO,i,i,i))
v[l-1]=new C.a3D([s[0],q-1,r,p])
v.push(new C.a3D([n,0,J.kA(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.avV(h+u,i,g,D.t,B.aO,i,i,i))
p+=k}if(!o){f.n(0,s[0],p)
v.pop()}}},
$S:2}
A.dWW.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.avV("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.t,B.aO,m,m,m))
if(x.j.b(d)){for(w=J.R(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.ds(d),w=w.gU(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.R(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.W(d,"version")
else w=!1
if(w){w=J.R(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.eew()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cT(q,m,j,C.a([A.NM("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gc3(s),w=w.gU(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.D(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.W(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.eew()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cT(k+o+"'",m,j,B.aO,m,m,m))
for(w=v.gc3(d),w=w.gU(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1151}
A.bBB.prototype={
$1(d){return A.aL9(d)},
$S:274}
A.bBD.prototype={
$1(d){var w=C.a5(d,"~","~0")
return"/"+C.a5(w,"/","~1")},
$S:6}
A.bBG.prototype={
$1(d){return A.aL9(d)},
$S:274}
A.bBC.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.R(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fr(J.j0(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Qp[t])
if(u.b(s))J.kz(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.R(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a5I(q,8)))},
$S:20}
A.bBH.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.R(t,"#/$defs/")){s=D.b.aw(t,8)
if(h.a.E(0,s)&&h.b.W(0,s)){r=h.b
r.n(0,s,h.$1(r.h(0,s)))}}r=C.K(w,v)
for(q=u.gc3(u),q=q.gU(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.ag(p.a(n))
while(n.t()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.K(w,v)
n=n.b
n.toString
n=J.ds(g.a(n))
n=n.gU(n)
while(n.t()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.n(0,C.bk(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.ag(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.n(0,m,n)}return r},
$S:169}
A.bBF.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gacS(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cL(r,x.N,x.X)
if(t.e)w=B.d1A
else w=A.eKM(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.ca(s,t,r)
r=C.K(t,r)
if(q!=null)r.v(0,q)
r.n(0,u,w)
v.n(0,"$defs",r)
return v},
$S:265}
A.c2b.prototype={
$1(d){return this.a.Ns()},
$S:z+50}
A.chM.prototype={
$1(d){var w=this.a,v=w.e,u=C.a3(v).i("ab<1,+(p,C)>")
v=C.I(new C.ab(v,A.euC(),u),u.i("au.E"))
if(!C.fD(v,w.f))w.Ns()},
$S:288}
A.chO.prototype={
$1(d){return d.a>0},
$S:1153}
A.chN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.X(u,t):new C.X(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.chP(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.F
l=w.d
w=w.e
if(w===D.as&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eHE(k,w,v,h,l,t,8,h,h,D.j)},
$S:136}
A.chP.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.P:D.ap
s=r.c&&v===0?r.f:1/0
return new C.hR(new C.bR(v,t,new C.b6(new C.aE(0,s,0,1/0),r.r[d],q),q),new A.ac6(u.a))},
$S:1155}
A.e35.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eXN(v)
if(d.h(0,1)==null)v=w
else{v=$.eA7()
v=v+w+v}return v},
$S:14}
A.e36.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dRq.prototype={
$1(d){return C.n(d.b[1])+$.eA1()},
$S:14}
A.dRr.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dRs.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dSs.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.al
else w=w?q:v.w
t=p.b>0?D.bG:q
s=p.a>0?D.to:q
p=p.d
r=p?"monospace":q
return C.ad(q,q,q,q,s,q,q,q,r,p?B.cec:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1156}
A.dSr.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bB(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dQe.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.ff(w.charCodeAt(0)+57344)},
$S:14}
A.dP3.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.pp(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dV8.prototype={
$1(d){var w,v=this
switch(d){case"h1":w=v.a.d
break
case"h2":w=v.a.e
break
case"h3":w=v.a.f
break
case"h4":w=v.a.r
break
case"h5":w=v.a.w
break
case"caption":w=v.a.Q
break
default:w=null
break}return w},
$S:1157}
A.dV7.prototype={
$1(d){var w=null
return d==null?w:C.ad(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1158}
A.dV6.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1159}
A.cvP.prototype={
$1(d){var w=this.a
w.aNI()
w.Ns()},
$S:288}
A.cvO.prototype={
$1(d){return this.a.Ns()},
$S:20}
A.dNO.prototype={
$2(d,e){return A.eVB(d,e,this.a.c)},
$S:z+51}
A.c8p.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sfc(v.f.$4(u.e,w,s.a.d,new A.c8o(w)))
t.a=!1}else s.Ns()},
$S:12}
A.c8o.prototype={
$1(d){return A.e7a(d,null,this.a.c)},
$S:z+52}
A.e_w.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bPN.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bPM())},
$S:5}
A.bPM.prototype={
$0(){},
$S:0}
A.bPO.prototype={
$0(){},
$S:0}
A.bhU.prototype={
$0(){var w,v=this.a,u=$.edq(),t=v.ac(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.e4e()
w=u.a3(0,t).ac(0,$.eAp())
if(w===0){if(t.c===0)C.az(B.KT)
v=new A.pS(u.aCA(t),v.b-1)}else break}return v},
$S:z+53}
A.dAE.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.gia()===B.j_)w.tz()
else if(w.gia()===D.fY)w.Jp(D.fY)},
$S:5}
A.dAj.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iC(q,0)
r=r.ch
w=r.length===0?null:D.c.gam(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.V("\\s+",!0,!1,!1,!1)
r[q-1]=new F.l5(p,D.b.p(C.a5(u+" "+v,t," ")),w.c)}else r.push(new F.l5(p.a,v,s.c))},
$S:0}
A.dzG.prototype={
$2(d,e){return D.m.ac(e.d,d.d)},
$S:z+56}
A.dzH.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dAe.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dAf.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dAg.prototype={
$0(){},
$S:0}
A.dAh.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dAd.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a9(w.ay)
D.c.a9(w.ch)
w.f=null
w.d=D.fY},
$S:0}
A.dz6.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a9(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a9(w)
v=t.length
D.c.v(w,v>4?D.c.ft(t,v-4):t)
u.f=null
u.d=D.fY},
$S:0}
A.dzP.prototype={
$0(){var w=this.a,v=w.CW,u=C.a3(v).i("W<1>")
v=C.I(new C.W(v,new A.dzO(this.b),u),u.i("L.E"))
return w.CW=v},
$S:0}
A.dzO.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dzQ.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dAb.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bHP()},
$S:0}
A.dAc.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aL(C.ir(t.d,0),0,!1),q=C.q(12)
s=t.a===s?D.o.j(0.16):D.K
w=C.d(t.b,v,1,D.x,v,v,C.ad(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.iv(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dA9(u,this.b,t),!1,v,v,new C.bi(q,D.A),v,v,C.d(D.b.aO(D.m.q(C.dk(r)),2,"0")+"/"+D.b.aO(D.m.q(C.cK(r)),2,"0")+"/"+C.cO(r),v,v,v,v,v,B.ax8,v,v,v),s,w,C.bd(v,v,v,v,B.bzQ,v,v,new A.dAa(u,t),v,v,v,"Excluir conversa",v),v)},
$S:273}
A.dAa.prototype={
$0(){return this.a.Qe(this.b)},
$S:0}
A.dA9.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bdl(this.c)},
$S:0}
A.dzc.prototype={
$4(d,e,f,g){var w=x.eR
return C.hg(g,new C.aZ(C.dq(D.ax,e,null),new C.aM(D.zL,D.G,w),w.i("aZ<bq.T>")),null,!0)},
$S:106}
A.dzb.prototype={
$3(d,e,f){var w=null
return new C.bM(D.a2,w,w,C.b3(!1,D.H,!0,w,this.a.aHW(new A.dza(d)),D.h,D.K,0,w,w,w,w,w,D.U),w)},
$C:"$3",
$R:3,
$S:292}
A.dza.prototype={
$0(){return C.af(this.a,!1).cd()},
$S:0}
A.dzY.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.dzX(w))
if(w.ax<=0)w.a0W(!0)},
$S:49}
A.dzX.prototype={
$0(){return this.a.ax--},
$S:0}
A.dzK.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dzl.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dzM.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dzN.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dzd.prototype={
$1(d){return d.b===D.u4},
$S:528}
A.dze.prototype={
$0(){return J.eH(this.a)},
$S:529}
A.dzf.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dzg.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.eck(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dzh.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.tw?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dAz.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a9(w.ay)},
$S:0}
A.dAA.prototype={
$0(){return this.a.r=null},
$S:0}
A.dzL.prototype={
$0(){return this.a.e=E.Aq},
$S:0}
A.dAi.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wp},
$S:0}
A.dA0.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dA1.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dA2.prototype={
$0(){var w=this.a
w.f=null
D.c.a9(w.ay)
w.x=!0
w.e=E.oc},
$S:0}
A.dA4.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dzZ(v,d))
if(d===E.tj){w=v.at
if(w!=null)w.V(0)
w=v.p2
if(w!=null)w.V(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dzZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dA5.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a4f(d)},
$S:z+61}
A.dA3.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dA_(w,d))},
$S:2}
A.dA_.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dA6.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dA7.prototype={
$0(){var w=this.a,v=C.V("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.eck(this.c===B.j_):u
w.e=E.wp},
$S:0}
A.dA8.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dzW.prototype={
$1(d){return this.a.Cl()},
$S:49}
A.dzi.prototype={
$1(d){var w=this.a
return new A.Ut(w.fr,w.fx,A.evt(),w.a.y,null)},
$S:z+62}
A.dzj.prototype={
$0(){var w,v=this.a
v.d=B.rY
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dz9.prototype={
$1(d){var w=null,v=C.ae(d,D.by,x.l).w
return C.u(w,C.w(C.a([C.u(w,B.bwt,D.h,w,w,new C.r(D.o.j(0.15),w,C.ah(D.o.j(0.3),1),w,w,w,D.af),w,48,w,w,w,w,w,48),D.a7,B.eiH,D.ai,B.erU,D.bz,new C.aa(1/0,48,C.cM(B.ehx,w,new A.dz7(this.a,d),C.c_(D.o,w,w,w,w,D.f,w,w,w,w,new C.bi(C.q(999),D.A),w,w,Aw.IM)),w),C.dr(B.eic,w,w,w,new A.dz8(d),w,w)],x.p),D.i,w,D.d,D.F,0,D.j),D.h,w,w,B.aJS,w,w,w,w,new C.P(20,20,20,20+v.r.d),w,w,w)},
$S:293}
A.dz7.prototype={
$0(){C.af(this.b,!1).aK(null)
this.a.a.d.$0()},
$S:0}
A.dz8.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.dzk.prototype={
$1(d){return new A.a2F(this.a.ch,null)},
$S:z+63}
A.dAD.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.evp()
else if(w.f===y.V)v.gw9().FU().b8(new A.dAC(w),x.iV)},
$S:74}
A.dAC.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dAB(w))}},
$S:142}
A.dAB.prototype={
$0(){return this.a.f=null},
$S:0}
A.dAo.prototype={
$3(d,e,f){return B.b_a},
$S:75}
A.dAp.prototype={
$0(){var w=this.a
w.yv()
w.a.c.$0()},
$S:0}
A.dAq.prototype={
$0(){C.wk()
this.a.a4g(B.j_)},
$S:0}
A.dAs.prototype={
$3(d,e,f){return B.bz7},
$S:135}
A.dAr.prototype={
$0(){C.wk()
this.a.a4g(D.fY)},
$S:0}
A.dAt.prototype={
$0(){H.pX()
this.a.GV()},
$S:0}
A.dzU.prototype={
$1(d){return this.a.bVJ(d,this.b)},
$S:59}
A.dzS.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:530}
A.dzT.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.k.K(v.ok*d.d,1,u)
v.k3=w
this.b.b3e(w).bU(new A.dzR())},
$S:531}
A.dzR.prototype={
$1(d){},
$S:13}
A.dzV.prototype={
$3(d,e,f){return D.ba},
$S:70}
A.dAv.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dAw.prototype={
$1(d){},
$S:13}
A.dAx.prototype={
$1(d){},
$S:13}
A.dAy.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dAu(w))
w.Cl()},
$S:0}
A.dAu.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dzz.prototype={
$0(){return this.a.aCa()},
$S:0}
A.dzA.prototype={
$0(){return this.a.aCa()},
$S:0}
A.dzB.prototype={
$0(){var w,v,u
H.pX()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gam(v).b
else{v=w.fy
u=v==null?"":v}A.f0f(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dzC.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.pX()
w=2
return C.b(A.eb9("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dzy(t))}return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.dzy.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dzD.prototype={
$0(){H.pX()
this.a.GV()},
$S:0}
A.dzE.prototype={
$0(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.pX()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.bcR:D.a2M
w=7
return C.b(q.YR(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dzw(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dzx(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$0,v)},
$S:3}
A.dzw.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dzx.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dzF.prototype={
$0(){H.pX()
this.a.ax4()},
$S:0}
A.dzJ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ae(d,D.Y,x.l).w.a.b-430),m=this.a
switch(m.gia().a){case 1:o=m.bmW(d)
break
case 2:o=m.bmX(d,o)
break
case 3:o=C.ae(d,D.Y,x.l).w.a.a>=640
w=o?20:16
v=G.h9.j(0.9)
u=C.q(24)
t=C.ah(K.jp,1)
s=D.o.j(0.2)
r=C.q(8)
r=C.u(p,B.bvq,D.h,p,p,new C.r(s,p,C.ah(D.o.j(0.3),1),r,p,p,D.l),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.F(C.a([r,D.N,C.a1(C.w(C.a([C.d(s.b+" ("+s.c+")",p,1,D.x,p,p,B.e4g,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A6.AV,p,p,p)],q),D.n,p,D.d,D.e,0,D.j),1),C.dr(B.ehI,p,p,p,m.gax1(),p,C.hE(p,p,K.jp.j(0.8),p,p,p,p,p,p,p,p,D.ca,p,p,p,D.hX,p,D.fu,p,new C.bi(C.q(8),new C.at(D.y_.j(0.6),1,D.B,-1)),p,p,p,D.ex,p,p))],q),D.i,p,D.d,D.e,0,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.a0g,new C.b6(B.aJA,C.dn(C.d(r,p,p,p,p,p,C.ad(p,p,D.f0,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.E,p,p,p,p,!1,D.C),p)],q)
o=m.e
if(o===E.l3||o===E.j5)D.c.v(s,C.a([B.a0g,C.F(C.a([V.Pn,D.N,C.a1(C.d(o===E.j5?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,Ae.wz,p,p,p),1),B.ftp],q),D.i,p,D.d,D.e,0,p)],q))
o=new C.b6(S.n8,C.u(p,C.w(s,D.n,p,D.d,D.F,0,D.j),D.h,p,p,new C.r(v,p,t,u,B.cnv,p,D.l),p,p,p,p,new C.P(w,w,w,w),p,p,p),p)
break
case 0:o=D.ba
break
default:o=p}return C.dn(new C.b6(new C.aE(0,1/0,n,1/0),C.aR(o,p,p,p),p),p,D.E,p,D.cg,p,p,!1,D.C)},
$S:197}
A.dzI.prototype={
$0(){return this.a.a4g(B.j_)},
$S:0}
A.dzp.prototype={
$0(){var w=this.a
return w.Jp(w.gia())},
$S:0}
A.dzq.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gw9().FU(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dzo(s))
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:3}
A.dzo.prototype={
$0(){return this.a.f=null},
$S:0}
A.dzr.prototype={
$0(){var w=this.a
w.a1t()
w.tz()},
$S:0}
A.dzs.prototype={
$0(){return this.a.a4g(D.fY)},
$S:0}
A.dzt.prototype={
$3(d,e,f){var w=null,v=D.b.p(e.a).length===0,u=D.o.j(v?0.4:1)
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,B.dV8,D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dzn(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.bb,w,w,D.U)},
$S:1168}
A.dzn.prototype={
$0(){var w=this.a
return w.akF(w.db.a.a)},
$S:0}
A.dzv.prototype={
$2(d,e){return D.N},
$S:11}
A.dzu.prototype={
$2(d,e){var w=null,v=G.h9.j(0.9),u=this.b
return C.b3(!1,D.H,!0,w,C.aG(!1,w,!0,new C.B(D.fh,C.F(C.a([B.bvW,D.aW,C.d(u[e],w,w,w,w,w,U.oh,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),w),D.bf,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dzm(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lC(L.n7),w,w,D.U)},
$S:73}
A.dzm.prototype={
$0(){return this.a.akF(this.b[this.c])},
$S:0}
A.dAl.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.pX()
w.l(new A.dAk(w,v))},
$S:0}
A.dAk.prototype={
$0(){return this.a.w=this.b.aQW()},
$S:0}
A.dAm.prototype={
$0(){C.wk()
this.a.yv()},
$S:0}
A.dAn.prototype={
$0(){H.pX()
var w=this.a
w.Jp(w.gia())},
$S:0}
A.cw6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aW)
r=u.a.c?4:6
q=w[t]
p=u.gtA().x
p===$&&C.e()
o=new C.ao(999,999)
s.push(C.u(n,n,D.h,n,n,new C.r(D.o,n,n,new C.aC(o,o,o,o),n,n,D.l),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.F(l,D.i,n,D.d,D.F,0,n)},
$S:184}
A.cMR.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cMS.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cMU.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aN(d.f,new A.cMT(w))},
$S:1171}
A.cMT.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cMZ.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.cN_.prototype={
$1(d){return this.a.l(new A.cMY())},
$S:2}
A.cMY.prototype={
$0(){},
$S:0}
A.cN0.prototype={
$0(){C.uK()
var w=this.a
w.l(new A.cMX(w,this.b))
w.D8()},
$S:0}
A.cMX.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cN1.prototype={
$1(d){var w=this.a
w.l(new A.cMW())
w.D8()},
$S:2}
A.cMW.prototype={
$0(){},
$S:0}
A.cN2.prototype={
$0(){C.uK()
var w=this.a
w.l(new A.cMV(w,this.b))
w.D8()},
$S:0}
A.cMV.prototype={
$0(){var w=this.b
this.a.gSr().sd8(0,w)
return w},
$S:0}
A.cN3.prototype={
$0(){var w,v,u
C.wk()
w=this.a
v=w.gCL()
u=D.b.p(w.gSr().a.a)
w=w.r
if(w.length===0)w=null
C.af(this.b,!1).aK(new A.aI3(v,u,w))},
$S:0}
A.cnJ.prototype={
$1(d){return D.b.aO(D.m.q(d),2,"0")},
$S:32}
A.cnK.prototype={
$0(){C.af(this.a,!1).aK(null)
return null},
$S:0}
A.cnM.prototype={
$2(d,e){return D.z},
$S:11}
A.cnL.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.eE:D.o.j(0.1),s=C.q(16),r=u?"Professor":"Voc\xea",q=new C.aL(C.ir(v.c,0),0,!1)
return C.u(w,C.w(C.a([C.d((r+" \xb7 "+(D.b.aO(D.m.q(C.jq(q)),2,"0")+":"+D.b.aO(D.m.q(C.kS(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e_U,w,w,w),D.aa,new X.jI(C.d(v.b,w,w,w,w,w,B.eaq,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new C.r(t,w,w,s,w,w,D.l),w,w,w,w,Ad.ed,w,w,w)},
$S:130}
A.cnN.prototype={
$0(){var w=this.a
return w.Pt(this.b,A.f7h(w.c),w.gaIa()+".pdf","application/pdf")},
$S:0}
A.cnO.prototype={
$0(){var w=this.a
return w.Pt(this.b,new Uint8Array(C.jc(D.cU.bL(A.euQ(w.c)))),w.gaIa()+".txt","text/plain")},
$S:0}
A.cnP.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.pX()
w=2
return C.b(C.oc(new C.mS(A.euQ(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a0(x.aU).f.aQ(B.dWV)
return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.e_Z.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.K(x.N,x.X)
w.n(0,"id",d)
w.n(0,"component","Card")
w.n(0,"child",d+"Coluna")
w.n(0,"_titulo",e)
w.n(0,"_texto",f)
if(g!=null)w.n(0,"_acao",g)
if(h!=null)w.n(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1172}
A.cBl.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBk(w,d))},
$S:z+66}
A.cBk.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cR(w,new A.cBi(v))
w.push(v)},
$S:0}
A.cBi.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cBm.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBj(w,d))},
$S:2}
A.cBj.prototype={
$0(){return D.c.cR(this.a.r,new A.cBh(this.b))},
$S:0}
A.cBh.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cB7.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cB6.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cBa.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cBb.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return Aq.mJ(C.a([C.dr(AK.oj,w,w,w,new A.cB8(d),w,w),C.cM(B.esp,w,new A.cB9(d),w)],x.p),w,v,w,w,B.esx)},
$S:z+68}
A.cB8.prototype={
$0(){C.af(this.a,!1).aK(!1)
return null},
$S:0}
A.cB9.prototype={
$0(){C.af(this.a,!1).aK(!0)
return null},
$S:0}
A.cBc.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cBd.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a5(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cBe.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cBf.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cBg.prototype={
$0(){return C.dz(this.a)},
$S:0}
A.dTy.prototype={
$1(d){return C.r0(D.v,new A.acr(this.a,this.b,null),0.92,null)},
$S:270}
A.e0s.prototype={
$1(d){var w=new C.aL(C.ir(d,0),0,!1)
return D.b.aO(D.m.q(C.jq(w)),2,"0")+":"+D.b.aO(D.m.q(C.kS(w)),2,"0")},
$S:32}
A.e0r.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.e1i.prototype={
$1(d){return D.b.aO(D.m.q(d),2,"0")},
$S:32}
A.e1l.prototype={
$1(d){var w=new C.aL(C.ir(d,0),0,!1),v=this.a
return C.n(v.$1(C.jq(w)))+":"+C.n(v.$1(C.kS(w)))},
$S:32}
A.e1j.prototype={
$1(d){var w=C.a5(d,"\\","\\\\")
w=C.a5(w,"(","\\(")
w=C.a5(w,")","\\)")
w=C.a5(w,"\xb7","-")
w=C.a5(w,"\u2014","-")
w=C.a5(w,"\u2013","-")
w=C.a5(w,"\u2026","...")
w=C.a5(w,"\u201c",'"')
w=C.a5(w,"\u201d",'"')
w=C.a5(w,"\u2018","'")
return C.a5(w,"\u2019","'")},
$S:6}
A.e1p.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.J)(w),++u){for(t=D.b.dv(w[u],C.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.aw(r,e)}}m.push(r)}return m},
$S:533}
A.e1n.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.e1m.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gam(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1175}
A.e1o.prototype={
$1(d){return this.a.push(D.fy.bL(d))},
$S:2}
A.e1k.prototype={
$1(d){return this.a.E(0,D.fy.bL(d))},
$S:2}
A.boQ.prototype={
$1(d){return d instanceof A.vl&&d.a!==!0},
$S:z+70}
A.boR.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.boS.prototype={
$1(d){return d.c},
$S:z+72}
A.bc0.prototype={
$0(){var w=0,v=C.m(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.K(q,q)
o=t.a
if(o==null)o=t.b.Yl(x.r)
q=t.b
q.Yl(x.kL)
p.n(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gahz().B1(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.Yn(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.n(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaW0()
if(r)p.n(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.ec_(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:481}
A.bgc.prototype={
$1(d){return d.aJ()},
$S:z+73}
A.e1b.prototype={
$0(){var w=this.a
C.n(w)
return new A.SU(w,!1,null)},
$S:z+74}
A.bic.prototype={
$1(d){return d.aJ()},
$S:z+114}
A.bmC.prototype={
$0(){var w=this.a,v=new A.IS(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.cfu(v,new A.bmB(),x.r)
return v},
$S:z+77}
A.bmB.prototype={
$1(d){return d.a1D()},
$S:z+78}
A.bxP.prototype={
$0(){return new A.a4w(this.a.a.a)},
$S:z+79}
A.bxO.prototype={
$1(d){var w,v=$.e71.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bh(J.v(w,"token")))}},
$S:47}
A.bxQ.prototype={
$0(){return A.eJJ(this.a)},
$S:z+80}
A.bmt.prototype={
$1(d){var w=0,v=C.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ad4(),$async$$1)
case 7:q=f
n=A.edj(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a2(l)
if(n instanceof C.i1){p=n
u=A.edj(p,null)
w=1
break}else{o=n
n=A.edj(new C.i1("error",J.a_(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$1,v)},
$S:1176}
A.cQf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.a.toString},
$S:5}
A.cQg.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b
r.r=r.r+q
w=r.f
v=r.e.length-w.length
u=r.w
t=r.a
if(v>0){s=Math.min(3,v/14)
s=r.w=u+q*t.f*(1+s)
q=s
for(;;){if(!(q>=1&&w.length<r.e.length))break
w.push(r.r)
q=--r.w}}else r.w=Math.min(1,u+q*t.f)},
$S:0}
A.cw8.prototype={
$0(){var w=this,v=w.a/10*3.141592653589793*2,u=w.b,t=w.c
return w.d.ak(0,Ai.BO(v,w.e*(1+w.f*(Math.sin(v*2+u*1.3+t)*0.5+Math.sin(v*3-u*1.7+t*2.3)*0.5))))},
$S:534}
A.cw9.prototype={
$2(d,e){var w,v,u=this
if(e<0.02)return
w=u.d
$.as()
v=C.aD()
v.b=D.aC
v.c=2+3*u.f*(1-d)
v.r=u.a.d[1].j(e*0.5*Math.sin(u.r*3.141592653589793)).gB(0)
u.b.aX(u.c,w+(u.e*0.96-w)*d,v)},
$S:297}
A.bsD.prototype={
$1(d){return"default"},
$S:6}
A.bA0.prototype={
$1(d){return d.Q},
$S:z+29}
A.bA1.prototype={
$1(d){return d.ax},
$S:z+29}
A.bA2.prototype={
$0(){},
$S:0}
A.e3N.prototype={
$1(d){return A.ebK(A.euB(d))},
$S:25}
A.e3O.prototype={
$1(d){return A.ebK(A.ebn(d))},
$S:25}
A.e3P.prototype={
$1(d){return"fallback"},
$S:25}
A.dYv.prototype={
$1(d){return C.ei(d)!=null&&C.ei(d+"T00:00:00Z")==null&&C.ei("0000-01-01T"+d)==null},
$S:1}
A.dYw.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cG(w,new A.dYu())},
$S:1}
A.dYu.prototype={
$1(d){var w=C.b8(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dYx.prototype={
$1(d){var w
try{C.e8l(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.btF.prototype={
$1(d){if(C.hH(d))return d
return x.G.a(d)},
$S:1179}
A.bA5.prototype={
$2(d,e){return new C.b1(C.bk(d),J.dE(x.j.a(e),x.N),x.cW)},
$S:1180}
A.bKO.prototype={
$2(d,e){var w,v,u,t
if(C.hH(e)){C.bk(d)
w=x.N
v=x.X
if(e)u=C.K(w,v)
else{t=x.z
u=C.a6(["not",C.K(t,t)],w,v)}return new C.b1(d,u,x.fE)}return new C.b1(C.bk(d),x.G.a(e),x.fE)},
$S:1181}
A.bKH.prototype={
$2(d,e){if(C.bh(J.v(d,"$id"))!=null)this.a.b.n(0,e.FN(),d)},
$S:1182}
A.bKG.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.v(d,"$id"))!=null)return
w=J.R(d)
v=u.c
if(C.bh(w.h(d,"$anchor"))===v||C.bh(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.ag(w.geD(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.ag(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:536}
A.dT1.prototype={
$1(d){A.esB(d,this.a.a,this.b)},
$S:288}
A.dT0.prototype={
$1(d){var w,v,u,t
for(w=J.ag(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:443}
A.bKJ.prototype={
$1(d){return $.b84().$2(this.a,d)},
$S:19}
A.bKL.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bKM.prototype={
$1(d){return D.c.hQ(B.agH,new A.bKK(d))},
$S:z+84}
A.bKK.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bKN.prototype={
$1(d){return d.c},
$S:z+85}
A.bKI.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.v(d,"$id"))!=null)return
w=J.R(d)
if(C.bh(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.ag(w.geD(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.ag(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:536}
A.c0X.prototype={
$1(d){return d.b===J.v(this.a,"error")},
$S:z+86}
A.c0Y.prototype={
$1(d){return'["'+d+'"]'},
$S:6}
A.bke.prototype={
$0(){var w=this.a
if($.o_!==w)A.fb2()
w.aS0()
$.o_=this.b
if(((w.e&=4294967294)&8)!==0)w.apv()
A.dXV()
return null},
$S:0}
A.bFD.prototype={
$0(){this.a.gatr()},
$S:12}
A.bFE.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.o_
$.o_=null
try{this.b.$1(v)}finally{$.o_=u}},
$S:12}
A.bFF.prototype={
$0(){this.a.gat_()},
$S:12};(function aliases(){var w=A.m0.prototype
w.b63=w.u
w=A.at3.prototype
w.b9S=w.m
w=A.atc.prototype
w.b9Z=w.m
w=A.ax3.prototype
w.b4r=w.aJ
w=A.nF.prototype
w.BB=w.aJ
w=A.atD.prototype
w.baF=w.ah
w.baG=w.m
w=A.au0.prototype
w.bbd=w.ah
w.bbe=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"f7P","eX0",87)
w(A,"evD","eqh",18)
w(A,"f4o","f5J",18)
w(A,"f4n","xC",89)
v(A.ayp.prototype,"gcdy","cdz",67)
var o
u(o=A.aJM.prototype,"gc8f","c8g",7)
v(o,"gbOq","bOr",22)
t(A.tJ.prototype,"gaYP",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["Mo","rI"],"iq<1,jn>(c?{subject:c})",0,0)
v(A.lU.prototype,"gaTP","m5",94)
w(A,"f87","eY9",1)
w(A,"f88","eYa",1)
w(A,"evB","b76",5)
w(A,"evA","dQd",5)
w(A,"evy","dQa",5)
w(A,"evz","dQb",5)
w(A,"evx","eaj",5)
w(A,"f7N","eRz",92)
w(A,"f2o","dSj",19)
w(A,"f31","az_",19)
w(A,"etz","eWo",18)
w(A,"f4w","dSo",19)
w(A,"f4u","eYl",1)
w(A,"f4v","eYu",1)
w(A,"eu8","eYm",1)
w(A,"f4t","eYg",1)
v(A.aBv.prototype,"gbIf","bIg",13)
v(o=A.ac8.prototype,"gbP1","bP2",23)
v(o,"gbP3","bP4",24)
w(A,"f8o","eb7",31)
w(A,"f2p","e9U",95)
w(A,"euC","f_s",96)
s(A,"faU",4,null,["$4"],["f1e"],2,0)
s(A,"f3q",1,null,["$3","$1","$2"],["e5X",function(d){return A.e5X(d,!1,!0)},function(d,e){return A.e5X(d,e,!0)}],98,0)
r(A,"f7O","e0V",99)
q(o=A.aqk.prototype,"gbM7","S8",4)
q(o,"gbe5","be6",8)
q(o,"gbgj","bgk",8)
q(o,"gbsL","Ck",4)
q(o,"gbsO","Cl",4)
v(o,"gbNd","akF",24)
q(o,"gax1","GV",4)
q(o,"gbeI","ax4",8)
v(o=A.amt.prototype,"gbgz","bgA",64)
q(o,"gbvz","Cy",4)
t(o,"gbvB",0,0,null,["$2$instrucaoSistema$pedido"],["Io"],65,0,0)
p(A,"evt","dVz",100)
w(A,"dU2","eZs",101)
w(A,"esJ","eZl",102)
w(A,"f0y","eZn",103)
w(A,"f0z","eZo",104)
w(A,"f0A","eZw",105)
w(A,"etl","f7c",106)
w(A,"f0B","eZk",107)
w(A,"esK","eZu",108)
v(A.azm.prototype,"gcdC","cdD",75)
w(A,"f6A","b5j",31)
v(A.ap0.prototype,"gbU4","bU5",28)
v(A.arq.prototype,"gbYH","bYI",28)
w(A,"ev0","eKl",109)
w(A,"f5w","ebn",110)
w(A,"f5v","f_K",9)
w(A,"f5x","ebK",9)
w(A,"f5y","euB",9)
w(A,"f5z","f5R",9)
r(A,"rS","eWI",0)
r(A,"mF","eVm",0)
r(A,"ky","eVe",0)
r(A,"Vw","eVh",0)
r(A,"ecz","eVi",0)
r(A,"f7n","eVs",0)
r(A,"f7o","eVy",0)
r(A,"e1A","eVA",0)
r(A,"e1B","eVI",0)
r(A,"evj","eWu",0)
r(A,"f7p","eWv",0)
r(A,"f7q","eWw",0)
r(A,"b7j","eWW",0)
r(A,"evi","eVX",0)
r(A,"ecA","eXh",0)
r(A,"f7s","eXk",0)
r(A,"evk","eXM",0)
r(A,"f7r","eXa",0)
r(A,"f7t","eYz",0)
r(A,"ecy","eVf",0)
r(A,"f7u","eYS",0)
r(A,"f7v","eYT",0)
r(A,"f7w","eZ2",0)
r(A,"f7y","eZ6",0)
r(A,"f7z","eZy",0)
r(A,"evl","eZI",0)
r(A,"f7x","eZ3",0)
r(A,"evm","f_6",0)
r(A,"f7A","f_p",0)
r(A,"f7B","f_r",0)
w(A,"f7C","f69",7)
w(A,"f4b","eYw",7)
w(A,"f4a","eYb",7)
q(A.azL.prototype,"gez","m",8)
s(A,"f1z",4,null,["$4"],["f19"],2,0)
s(A,"f1J",4,null,["$4"],["f1a"],2,0)
s(A,"f2k",4,null,["$4"],["f1b"],2,0)
s(A,"f3m",4,null,["$4"],["f1c"],2,0)
s(A,"fa5",4,null,["$4"],["f1d"],2,0)
r(A,"f9U","b7E",113)
p(A,"f3B","dXj",76)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.T,[A.n8,A.bsg,A.bsf,A.a6X,A.Wl,A.dKO,A.cJo,A.bxz,A.bBs,A.bF0,A.bQR,A.R3,A.In,A.b8f,A.b8o,A.aea,A.aOf,A.lW,A.lp,A.iq,A.aRf,A.ccI,A.bgX,A.Pv,A.bf5,A.ayp,A.pQ,A.bK9,A.aJM,A.bhC,A.mI,A.HV,A.VN,A.a5Y,A.a5O,A.a5P,A.bJc,A.avW,A.b8n,A.aJN,A.VQ,A.tJ,A.iC,A.blC,A.aZg,A.lm,A.id,A.rI,A.lU,A.v8,A.bfK,A.aGr,A.h0,A.jt,A.a_9,A.adE,A.cBw,A.cN4,A.SZ,A.c10,A.yn,A.aDR,A.bfD,A.jo,A.caa,A.lr,A.aU0,A.a2w,A.c2n,A.ctU,A.a1J,A.ahP,A.kM,A.ob,A.aBv,A.am8,A.ac8,A.m0,A.blq,A.bJW,A.uq,A.E5,A.Tu,A.cJF,A.a1q,A.Zo,A.avU,A.RB,A.pS,A.t7,A.aI3,A.Y2,A.ade,A.c0I,A.On,A.bM8,A.Y6,A.PD,A.bqw,A.a1p,A.c0D,A.Rj,A.axZ,A.WW,A.Qk,A.ax3,A.e8z,A.cpn,A.bc_,A.bry,A.y1,A.nF,A.azm,A.aAG,A.aCJ,A.aKR,A.aIt,A.aG8,A.aIs,A.aAH,A.bQp,A.b8Z,A.b9s,A.bms,A.aaJ,A.Xn,A.aAJ,A.c1K,A.az4,A.Z9,A.bzZ,A.aEg,A.bA_,A.bRr,A.aHA,A.bKD,A.bKE,A.bKF,A.ahe,A.mM,A.tP,A.RA,A.aOh,A.aQi,A.aIF,A.bcd,A.aDm,A.bzu,A.rp,A.aoF])
u(C.cn,[A.c4m,A.bex,A.b8g,A.dNX,A.bIT,A.dUX,A.dUV,A.dUP,A.dUQ,A.dUR,A.dUS,A.dUT,A.dUH,A.dUF,A.dUG,A.dUI,A.beG,A.beK,A.beO,A.beP,A.bfH,A.bfI,A.bhI,A.bhJ,A.dRG,A.dYn,A.dWQ,A.dWR,A.bxc,A.bxo,A.bxi,A.bxq,A.bxt,A.bhm,A.bh6,A.bh7,A.bhl,A.bhj,A.bhg,A.bpb,A.bp5,A.dSp,A.dSq,A.bzM,A.bzI,A.dWT,A.dXJ,A.chN,A.dNO,A.dzG,A.dAc,A.dzJ,A.dzv,A.dzu,A.cw6,A.cnM,A.cnL,A.e1p,A.cw9,A.bA5,A.bKO,A.bKH])
u(C.bA,[A.c4n,A.c4o,A.blm,A.b8h,A.b8i,A.dUu,A.e24,A.dNY,A.dNW,A.dWO,A.dWP,A.bJb,A.bIQ,A.bIR,A.bIN,A.bIS,A.dSK,A.dOU,A.dWX,A.dYs,A.dYr,A.dUW,A.dUU,A.dUK,A.dUL,A.dUM,A.dUN,A.dUO,A.e25,A.dPa,A.dSJ,A.dYq,A.dYp,A.dUJ,A.beF,A.beI,A.beC,A.beD,A.beN,A.beM,A.beL,A.beE,A.beH,A.boA,A.bfJ,A.bTt,A.bTu,A.bhE,A.bhG,A.bhH,A.bhD,A.dRH,A.dOx,A.dPq,A.bTv,A.dOZ,A.blD,A.b8q,A.b8j,A.b8m,A.b8k,A.bH9,A.c11,A.bxv,A.bxl,A.bxj,A.bxr,A.bxu,A.bxe,A.bxd,A.bx9,A.bxa,A.bxb,A.bxp,A.bxg,A.bfE,A.bhy,A.bh3,A.bh4,A.bh5,A.bhw,A.bhx,A.bh_,A.bh0,A.bh2,A.bh8,A.bha,A.bhh,A.bhi,A.bhk,A.bhb,A.bhd,A.bhe,A.bhf,A.bhA,A.bh9,A.dOF,A.dOG,A.dXv,A.dXw,A.bez,A.beA,A.bey,A.bpp,A.bpd,A.boZ,A.bp_,A.bp0,A.bp8,A.bp1,A.bp2,A.boX,A.boY,A.bp3,A.bp9,A.bp4,A.bp6,A.bpf,A.bpg,A.bph,A.bpi,A.bpj,A.bpk,A.bpe,A.bpl,A.bpm,A.bpn,A.bpo,A.boV,A.boU,A.dQq,A.bzQ,A.bzR,A.bzP,A.bzG,A.bzv,A.bzx,A.bzA,A.bzJ,A.bzL,A.bzK,A.bzH,A.dP2,A.dSt,A.dSW,A.bK_,A.bK4,A.bK2,A.bJX,A.bJY,A.bJZ,A.e1Y,A.dWU,A.dWV,A.dSQ,A.dOl,A.dWW,A.bBB,A.bBD,A.bBG,A.bBC,A.bBH,A.c2b,A.chM,A.chO,A.chP,A.e35,A.e36,A.dRq,A.dRr,A.dRs,A.dQe,A.dP3,A.dV8,A.dV7,A.dV6,A.cvP,A.cvO,A.c8o,A.e_w,A.bPN,A.dAE,A.dAe,A.dAf,A.dAh,A.dzO,A.dzQ,A.dzc,A.dzb,A.dzY,A.dzd,A.dA4,A.dA5,A.dA3,A.dzW,A.dzi,A.dz9,A.dzk,A.dAD,A.dAC,A.dAo,A.dAs,A.dzU,A.dzS,A.dzT,A.dzR,A.dzV,A.dAw,A.dAx,A.dzt,A.cMU,A.cMT,A.cN_,A.cN1,A.cnJ,A.e_Z,A.cBl,A.cBi,A.cBm,A.cBh,A.cBb,A.dTy,A.e0s,A.e0r,A.e1i,A.e1l,A.e1j,A.e1m,A.e1o,A.e1k,A.boQ,A.boR,A.boS,A.bgc,A.bic,A.bmB,A.bxO,A.bmt,A.cQf,A.bsD,A.bA0,A.bA1,A.e3N,A.e3O,A.e3P,A.dYv,A.dYw,A.dYu,A.dYx,A.btF,A.bKG,A.dT1,A.dT0,A.bKJ,A.bKL,A.bKM,A.bKK,A.bKN,A.bKI,A.c0X,A.c0Y])
u(C.c7,[A.c4p,A.cJq,A.cJp,A.cJr,A.bBu,A.bBt,A.bJ9,A.bJa,A.bIO,A.bIP,A.bJ4,A.bJ5,A.bJ6,A.bJ7,A.bJ_,A.bJ0,A.bJ1,A.bJ2,A.bIY,A.bIZ,A.bJ3,A.bJ8,A.bIU,A.bIV,A.bIW,A.bIX,A.dYt,A.bhK,A.bhL,A.bTw,A.bTx,A.bTy,A.dQc,A.bxy,A.bxx,A.bxw,A.bxf,A.bxn,A.bxm,A.bxh,A.bxs,A.bx8,A.bx7,A.bhz,A.bhq,A.bhr,A.bhs,A.bht,A.bhp,A.bho,A.bhn,A.bhv,A.bhu,A.bh1,A.bgZ,A.bgY,A.bhB,A.bhc,A.boW,A.bp7,A.bpa,A.bpc,A.bzz,A.bzy,A.bzS,A.bzO,A.bzT,A.bzC,A.bzD,A.bzE,A.bzF,A.bzB,A.bzN,A.bzw,A.bK1,A.bK0,A.bK3,A.bBF,A.dSs,A.dSr,A.c8p,A.bPM,A.bPO,A.bhU,A.dAj,A.dzH,A.dAg,A.dAd,A.dz6,A.dzP,A.dAb,A.dAa,A.dA9,A.dza,A.dzX,A.dzK,A.dzl,A.dzM,A.dzN,A.dze,A.dzf,A.dzg,A.dzh,A.dAz,A.dAA,A.dzL,A.dAi,A.dA0,A.dA1,A.dA2,A.dzZ,A.dA_,A.dA6,A.dA7,A.dA8,A.dzj,A.dz7,A.dz8,A.dAB,A.dAp,A.dAq,A.dAr,A.dAt,A.dAv,A.dAy,A.dAu,A.dzz,A.dzA,A.dzB,A.dzC,A.dzy,A.dzD,A.dzE,A.dzw,A.dzx,A.dzF,A.dzI,A.dzp,A.dzq,A.dzo,A.dzr,A.dzs,A.dzn,A.dzm,A.dAl,A.dAk,A.dAm,A.dAn,A.cMR,A.cMS,A.cMZ,A.cMY,A.cN0,A.cMX,A.cMW,A.cN2,A.cMV,A.cN3,A.cnK,A.cnN,A.cnO,A.cnP,A.cBk,A.cBj,A.cB7,A.cB6,A.cBa,A.cB8,A.cB9,A.cBc,A.cBd,A.cBe,A.cBf,A.cBg,A.e1n,A.bc0,A.e1b,A.bmC,A.bxP,A.bxQ,A.cQg,A.cw8,A.bA2,A.bke,A.bFD,A.bFE,A.bFF])
u(A.bsg,[A.bih,A.blB])
t(A.big,A.bsf)
t(A.bii,A.bBs)
t(A.bij,A.bF0)
t(A.Fc,A.bQR)
u(A.Fc,[A.Gv,A.a5L])
t(A.Kb,A.R3)
t(A.jn,A.lW)
u(A.jn,[A.ax6,A.a2K])
u(C.eR,[A.xL,A.awa,A.vc,A.kl,A.VZ,A.R6,A.Z8,A.DQ,A.afS,A.P0,A.SX,A.Ic,A.yi,A.PE,A.lV,A.Iv,A.Qf,A.ayk,A.Zc,A.bUa,A.JO,A.yJ,A.p5,A.hu])
u(A.mI,[A.pR,A.CL,A.Mk,A.B1,A.AI,A.NR])
u(A.bJc,[A.XK,A.aH9])
u(A.id,[A.me,A.VL,A.mH,A.VP,A.a5K,A.Ao,A.pE])
t(A.HU,A.Ao)
u(A.me,[A.VO,A.a5N])
u(A.v8,[A.wU,A.wv,A.EK])
u(A.jt,[A.y8,A.qU,A.uJ,A.wy,A.qQ,A.y0,A.vV,A.v9])
u(A.SZ,[A.aL4,A.aL5])
u(A.yn,[A.Xh,A.a1n,A.a1o,A.Xr,A.WA,A.a5W])
t(A.aZh,A.HU)
t(A.a1H,A.m0)
u(C.Q,[A.a5Q,A.akb,A.Qq,A.aiU,A.LW,A.a3p,A.a3c,A.Ut,A.acr,A.afO,A.ahp])
u(C.Z,[A.b3m,A.b3C,A.b3Q,A.b3t,A.b4B,A.atc,A.at3,A.aZJ,A.amt,A.atD,A.au0])
t(A.aLD,A.b3m)
u(C.S,[A.aZ3,A.aKo,A.aEx,A.a2F])
t(A.aRg,A.b3C)
u(C.cV,[A.WT,A.a9s,A.afX])
t(A.ac6,C.z)
t(A.k4,A.lp)
t(A.aUD,A.b3Q)
t(A.aOe,A.b3t)
t(A.aqk,A.b4B)
u(C.bx,[A.ai6,A.aUT])
t(A.aWp,A.atc)
t(A.aUQ,A.at3)
t(A.boT,A.ax3)
t(A.bbY,A.bc_)
t(A.e6x,A.bbY)
u(A.nF,[A.SU,A.vl,A.aCA,A.aBq,A.aAx,A.aAj,A.ayj])
u(C.aAQ,[A.aAF,A.IS])
t(A.b93,A.b8Z)
t(A.b9t,A.b9s)
t(A.a4w,A.bms)
t(A.Qh,C.aAK)
t(A.cEs,C.a06)
t(A.c1L,A.c1K)
t(A.JL,C.wx)
t(A.ap0,A.atD)
t(A.arq,A.au0)
t(A.aiY,A.aOh)
t(A.a80,A.aiY)
t(A.azL,A.aQi)
t(A.aIG,A.aIF)
t(A.Fp,A.aoF)
w(A.b3m,A.RB)
w(A.b3C,A.RB)
w(A.b3t,A.RB)
w(A.b3Q,A.RB)
v(A.at3,C.et)
v(A.atc,C.et)
w(A.b4B,C.hG)
v(A.atD,Ab.f7)
v(A.au0,Ab.f7)
w(A.aOh,A.aDm)
w(A.aiY,A.rp)
w(A.aQi,A.aDm)
w(A.aoF,A.rp)})()
C.bl(b.typeUniverse,JSON.parse('{"efH":{"fm":["efH"]},"n8":{"fm":["efH"]},"Gv":{"Fc":[],"R3":[]},"Kb":{"R3":[]},"a5L":{"Fc":[]},"ax6":{"jn":[],"lW":[]},"jn":{"lW":[]},"egS":{"bRv":[]},"AI":{"mI":[]},"pR":{"mI":[]},"CL":{"mI":[]},"Mk":{"mI":[]},"B1":{"mI":[]},"NR":{"mI":[]},"id":{"bD":[]},"me":{"id":[],"bD":[]},"mH":{"id":[],"bD":[]},"VL":{"id":[],"bD":[]},"VP":{"id":[],"bD":[]},"a5K":{"id":[],"bD":[]},"Ao":{"id":[],"bD":[]},"HU":{"id":[],"bD":[]},"pE":{"id":[],"bD":[]},"VO":{"me":[],"id":[],"bD":[]},"a5N":{"me":[],"id":[],"bD":[]},"rI":{"bRv":[]},"kl":{"fm":["kl"]},"wU":{"v8":[]},"wv":{"v8":[]},"EK":{"v8":[]},"y8":{"jt":[]},"qU":{"jt":[]},"uJ":{"jt":[]},"wy":{"jt":[]},"qQ":{"jt":[]},"y0":{"jt":[]},"vV":{"jt":[]},"v9":{"jt":[]},"adE":{"bD":[]},"aL4":{"SZ":[]},"aL5":{"SZ":[]},"Xh":{"yn":[]},"a1n":{"yn":[]},"a1o":{"yn":[]},"Xr":{"yn":[]},"WA":{"yn":[]},"a5W":{"yn":[]},"a2K":{"jn":[],"lW":[]},"jo":{"np":["1"]},"enY":{"bRv":[]},"a2w":{"bD":[]},"a5Q":{"Q":[],"h":[]},"aLD":{"Z":["a5Q"]},"aZ3":{"S":[],"h":[]},"akb":{"Q":[],"h":[]},"aRg":{"Z":["akb"]},"WT":{"cV":[],"d_":[],"h":[]},"k4":{"lp":[]},"ac6":{"z":["c"],"wx":[],"c2":[],"z.T":"c"},"a9s":{"cV":[],"d_":[],"h":[]},"Qq":{"Q":[],"h":[]},"aiU":{"Q":[],"h":[]},"aUD":{"Z":["Qq"]},"aOe":{"Z":["aiU"]},"afX":{"cV":[],"d_":[],"h":[]},"pS":{"fm":["pS"]},"aKo":{"S":[],"h":[]},"aEx":{"S":[],"h":[]},"a3p":{"Q":[],"h":[]},"a3c":{"Q":[],"h":[]},"Ut":{"Q":[],"h":[]},"a2F":{"S":[],"h":[]},"LW":{"Q":[],"h":[]},"aqk":{"Z":["LW"],"hG":[]},"ai6":{"bx":[],"aP":[]},"aWp":{"Z":["a3p"]},"aUQ":{"Z":["a3c"]},"aZJ":{"Z":["Ut"]},"acr":{"Q":[],"h":[]},"amt":{"Z":["acr"]},"SU":{"nF":[]},"vl":{"nF":[]},"aCA":{"nF":[]},"aBq":{"nF":[]},"aAx":{"nF":[]},"aAj":{"nF":[]},"ayj":{"nF":[]},"aAG":{"bD":[]},"aCJ":{"bD":[]},"aKR":{"bD":[]},"aIt":{"bD":[]},"aG8":{"bD":[]},"aIs":{"bD":[]},"aAH":{"bD":[]},"JL":{"wx":[],"c2":[]},"afO":{"Q":[],"h":[]},"ap0":{"Z":["afO"]},"ahp":{"Q":[],"h":[]},"arq":{"Z":["ahp"]},"aUT":{"bx":[],"aP":[]},"eMA":{"bD":[]},"aHA":{"bD":[]},"RA":{"bD":[]},"a80":{"rp":["1"]},"Fp":{"rp":["1"]},"eCX":{"cV":[],"d_":[],"h":[]}}'))
C.a4p(b.typeUniverse,JSON.parse('{"egS":1,"m0":1,"a1H":1,"RB":1,"aiY":1,"aIF":1,"aIG":1,"aoF":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.G
return{mr:w("@<c>"),v:w("lm"),p6:w("HV"),bI:w("eCX"),e:w("kl"),aj:w("avW"),i:w("mI"),q:w("mh<T?>"),o:w("kM"),m4:w("AI"),ho:w("On"),a4:w("In"),e_:w("iq<lp,lW>"),gx:w("ob"),nB:w("WT"),hm:w("WW"),T:w("h0"),mc:w("lp"),bL:w("k4"),fQ:w("pQ"),jn:w("np<k4>"),ht:w("uq"),m:w("a4<c,c>"),jk:w("a4<c,C>"),g8:w("a4<c,U<c,c>>"),J:w("a4<c,T?>"),M:w("c0<c>"),dB:w("t7"),j6:w("Xn"),aV:w("egS<T?>"),fY:w("az4"),mp:w("mj"),aK:w("lU<a5O>"),bo:w("lU<a5P>"),du:w("lU<VQ>"),iT:w("lU<pQ>"),cj:w("lU<c>"),oO:w("lU<U<c,T?>?>"),at:w("l5"),oP:w("a9s"),r:w("IS"),kL:w("fdt"),lW:w("kE"),gY:w("ti"),h:w("jn"),e7:w("a9<N<T?>>"),dj:w("a9<U<c,c>>"),_:w("a9<@>"),c4:w("a9<U<c,@>?>"),B:w("a9<~>"),hC:w("a9<~>([e4G?])"),io:w("Y2"),kh:w("Y6"),fg:w("L<@>"),w:w("o<lm>"),mu:w("o<kl>"),mz:w("o<me>"),k:w("o<mI>"),kb:w("o<mM>"),ds:w("o<vX>"),V:w("o<bu>"),fo:w("o<AI>"),ko:w("o<On>"),fO:w("o<In>"),Q:w("o<iq<lp,lW>>"),k1:w("o<iq<k4,jn>>"),I:w("o<h0>"),O:w("o<E>"),f9:w("o<k4>"),jO:w("o<np<k4>>"),od:w("o<y1>"),kC:w("o<t7>"),l2:w("o<XK>"),oW:w("o<l5>"),hL:w("o<jn>"),iw:w("o<a9<~>>"),fq:w("o<fQ>"),L:w("o<yn>"),kG:w("o<aV>"),jf:w("o<p5>"),iK:w("o<N<mI>>"),dX:w("o<N<h0>>"),l0:w("o<N<c>>"),fC:w("o<N<p>>"),ic:w("o<U<c,T>>"),hq:w("o<U<c,c>>"),bV:w("o<U<c,@>>"),d:w("o<U<c,T?>>"),hd:w("o<U<T?,T?>>"),dP:w("o<x>"),ce:w("o<nF>"),eh:w("o<dG>"),ei:w("o<R3>"),j4:w("o<rp<T?>>"),oc:w("o<+json,operations(U<c,T?>,N<yn>)>"),m_:w("o<+(c,c)>"),c7:w("o<+(p,pQ)>"),iR:w("o<+depth,value(p,T?)>"),oh:w("o<+(T?,C)>"),is:w("o<+(p?,pQ)>"),eF:w("o<+id,index,refs,total(c,p,N<E5>,p)>"),nY:w("o<+childIndex,expandedSize,height,id(p,p,p,c)>"),mg:w("o<+(np<lp>?,+(c,p?,c?),c,c)>"),n6:w("o<jt>"),fF:w("o<Fc>"),mG:w("o<ffM>"),s:w("o<c>"),gJ:w("o<tJ<k4>>"),mH:w("o<bn>"),j1:w("o<iC>"),p:w("o<h>"),gr:w("o<qw>"),ow:w("o<rI<a5O>>"),ec:w("o<rI<a5P>>"),il:w("o<rI<VQ>>"),mD:w("o<rI<pQ>>"),eE:w("o<rI<c>>"),dz:w("o<rI<U<c,T?>?>>"),l4:w("o<aOf>"),lL:w("o<enY>"),n:w("o<O>"),t:w("o<p>"),o0:w("o<a9<~>?>"),c:w("o<T?>"),kc:w("o<iC?>"),u:w("o<~()>"),kz:w("r7<lp,aRf>"),gq:w("r7<jn,U<c,T?>>"),h1:w("p5"),lj:w("N<mI>"),ew:w("N<In>"),l_:w("N<U<c,c>>"),j7:w("N<U<T?,T?>>"),bF:w("N<c>"),j:w("N<@>"),W:w("N<T?>"),b7:w("BC"),d7:w("b1<@,@>"),cW:w("b1<c,N<c>>"),fE:w("b1<c,U<c,T?>>"),eB:w("b1<c,T?>"),kF:w("b1<@,T?>"),au:w("U<c,uq>"),lK:w("U<c,T>"),pk:w("U<c,v8>"),R:w("U<c,c>"),P:w("U<c,@>"),dV:w("U<c,p>"),f:w("U<@,@>"),co:w("U<c,+allowedChildren,allowedParents(N<c>?,N<c>?)>"),G:w("U<c,T?>"),gd:w("U<c,+catalog,metadata,position,properties,type(c?,U<c,T?>?,p,U<c,@>,c)?>"),F:w("U<T?,T?>"),ca:w("eU<c,c>"),hV:w("ab<kl,c>"),gQ:w("ab<c,c>"),bl:w("ab<np<k4>,+(p,C)>"),l:w("dc"),D:w("Qk"),iV:w("bH"),K:w("T"),jc:w("JO"),j9:w("nF"),a:w("rp<@>"),kr:w("rp<T?>"),lQ:w("+closure,raw(a9<~>([e4G?]),T?)"),hN:w("+(c,U<c,T?>)"),ot:w("+(c,c)"),d6:w("+(c,la)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,T?)"),eq:w("+(p,pQ)"),dx:w("+allowedChildren,allowedParents(N<c>?,N<c>?)"),gA:w("+(c,kl,C)"),U:w("+(np<lp>?,+(c,p?,c?),c,c)"),lH:w("v8"),lu:w("op"),iW:w("jt"),j5:w("aH9"),dR:w("Fc"),av:w("e0<kl>"),hF:w("e0<c>"),mO:w("tz"),ev:w("Rj"),lP:w("aI3"),C:w("ct<c>"),N:w("c"),it:w("bRv"),lY:w("afX"),ff:w("vl"),in:w("zF"),eR:w("aM<x>"),bA:w("aM<O>"),Y:w("m4<U<c,T?>>"),fk:w("m4<T?>"),bj:w("mv<c,T?>"),cq:w("mv<@,T?>"),jJ:w("tO"),j2:w("a1p"),Z:w("z<c>"),iO:w("f2<ej>"),op:w("SZ"),he:w("CO<rp<T?>>"),cG:w("CO<Fp<T?>>"),cF:w("W<c>"),mB:w("ea<PD>"),jB:w("ea<vl>"),bm:w("ea<Gv>"),dI:w("a1J"),og:w("fb<c?>"),kH:w("enY"),ny:w("b0<T?>"),bX:w("xc<T>"),gF:w("vw<T>"),b0:w("vw<tJ<lp>>"),eu:w("fhl"),aU:w("fC"),jx:w("hw"),gN:w("jz<E5>"),E:w("jz<c>"),nR:w("oF<rp<T?>>"),oZ:w("oF<Fp<T?>>"),y:w("C"),z:w("@"),S:w("p"),mi:w("WT?"),a7:w("np<k4>?"),mw:w("uq?"),dN:w("PD?"),g:w("N<@>?"),A:w("N<T?>?"),dZ:w("U<c,@>?"),eO:w("U<@,@>?"),b:w("U<c,T?>?"),X:w("T?"),jZ:w("T?(U<c,@>,lr)"),c1:w("+catalog,metadata,position,properties,type(c?,U<c,T?>?,p,U<c,@>,c)?"),l7:w("eMA?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tE=new A.kl("v0.9",0,9,0,0,"v0_9")
B.bS=new A.kl("1.0",1,0,0,2,"v1_0")
B.tF=new A.xL(0,"string")
B.Bs=new A.xL(2,"boolean")
B.qm=new A.xL(5,"validationResult")
B.Wv=new A.xL(6,"any")
B.ov=new A.xL(7,"void_")
B.WH=new A.awa("agentOnly",1,"agentOnly")
B.WI=new A.awa("rendererOnly",0,"rendererOnly")
B.aCF=new C.fk(0.15,C.G("fk<O>"))
B.m_=new A.DQ(0,"dynamic")
B.X3=new A.DQ(1,"action")
B.aHg=new A.DQ(2,"structural")
B.tO=new A.DQ(3,"checkable")
B.x6=new A.DQ(4,"static")
B.BB=new A.DQ(5,"object")
B.aHh=new A.DQ(6,"array")
B.aHk=new A.Ic("BLOCKLIST",2,"blocklist")
B.aHl=new A.Ic("IMAGE_SAFETY",4,"imageSafety")
B.aHm=new A.Ic("OTHER",5,"other")
B.aHn=new A.Ic("SAFETY",1,"safety")
B.X7=new A.Ic("UNKNOWN",0,"unknown")
B.aHo=new A.Ic("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aJ7=new C.aE(0,1/0,0,128)
B.aJd=new C.aE(16,1/0,0,1/0)
B.aJo=new C.aE(150,320,0,1/0)
B.aJu=new C.aE(0,270,0,1/0)
B.aJA=new C.aE(0,1/0,0,144)
B.aIB=new C.br(L.n7,D.A,D.A,D.A)
B.aJS=new C.r(T.qB,null,B.aIB,A1.i5,null,null,D.l)
B.aIH=new C.br(D.A,L.n7,D.A,D.A)
B.aL_=new C.r(Am.a_b,null,B.aIH,null,null,null,D.l)
B.fvw=new A.VZ(0,"caret")
B.aNq=new A.qQ()
B.fvx=new A.VZ(1,"dollar")
B.aNr=new A.qQ()
B.fvz=new A.VZ(3,"nonWordBoundary")
B.aNt=new A.qQ()
B.fvy=new A.VZ(2,"wordBoundary")
B.aNs=new A.qQ()
B.aNw=new A.b93()
B.aNy=new A.b9t()
B.dh7={text:0,label:1}
B.dSr=new C.c0(B.dh7,2,x.M)
B.XZ=new A.bih()
B.aNP=new A.y8()
B.fwx=new C.c0(E.ani,1,x.M)
B.fvD=new A.blB()
B.KT=new C.aaH()
B.aOE=new A.aIG()
B.Yf=new A.wU()
B.aOX=new A.c1L()
B.aP4=new A.ccI()
B.xk=new A.cEs()
B.aQ2=new C.Il(null,D.y,null,null,null,D.bl,null)
B.aSo=new C.hz(0,L.n7)
B.aSM=new A.ayk("PYTHON",1,"python")
B.YT=new A.ayk("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aST=new A.h0(55296,57343)
B.oR=new C.E(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.b_a=new C.fs(Ac.xL,!0,null,null)
B.aZq=new C.E(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.b_e=new C.fs(B.aZq,!0,null,null)
B.b1o=new A.Iv("AUDIO",4,"audio")
B.b1p=new A.Iv("DOCUMENT",5,"document")
B.b1q=new A.Iv("IMAGE",2,"image")
B.a_Z=new A.Iv("MODALITY_UNSPECIFIED",0,"unspecified")
B.b1r=new A.Iv("TEXT",1,"text")
B.b1s=new A.Iv("VIDEO",3,"video")
B.coO=w([T.qB,G.h9,D.D],x.O)
B.c3D=new C.aY(D.aQ,D.aY,D.O,B.coO,null,null)
B.aKw=new C.r(null,null,null,null,null,B.c3D,D.l)
B.b2y=new C.c9(B.aKw,D.aw,null,null)
B.cdm=w([A_.Cz,D.xY,D.qw],x.O)
B.c3X=new C.aY(D.aQ,D.aY,D.O,B.cdm,null,null)
B.aKW=new C.r(null,null,null,null,null,B.c3X,D.l)
B.b2R=new C.c9(B.aKW,D.aw,null,null)
B.a0f=new C.is(1,null,null,null,D.ku,null)
B.b3T=new C.is(25,null,null,null,G.h9,null)
B.Z7=new C.E(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.a0g=new C.is(21,null,null,null,B.Z7,null)
B.a0h=new C.is(25,null,null,null,B.Z7,null)
B.b53=new C.aS(8e5)
B.b6t=new C.P(14,4,14,4)
B.b6u=new C.P(14,6,6,6)
B.b6V=new C.P(16,14,16,24)
B.a2a=new A.P0(0,"pronta")
B.a2b=new A.P0(1,"ouvindo")
B.a2c=new A.P0(2,"pensando")
B.a2d=new A.P0(3,"falando")
B.awI=new C.t(!0,D.ca,null,null,null,null,12,D.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.es1=new C.H("1. ESCOLHA A LEI",null,B.awI,null,null,null,null,null,null,null,null)
B.bar=new C.aN(1,D.P,B.es1,null)
B.eim=new C.H("Me Explique de Leis",null,A5.Jh,null,null,null,D.x,null,1,null,null)
B.ep0=new C.H("Selecione a lei e o artigo para ouvir o professor explicar",null,Aj.of,null,null,null,D.x,null,2,null,null)
B.cEc=w([B.eim,B.ep0],x.p)
B.b06=new C.eb(D.C,D.d,D.e,D.n,null,D.j,null,0,B.cEc,null)
B.baY=new C.aN(1,D.P,B.b06,null)
B.ekr=new C.H("Cards do Professor",null,AF.cK,null,null,null,null,null,null,null,null)
B.bb0=new C.aN(1,D.P,B.ekr,null)
B.err=new C.H("Professor",null,A5.Jh,null,null,null,null,null,null,null,null)
B.bbp=new C.aN(1,D.P,B.err,null)
B.bco=new A.lV("BLOCKLIST",6,"blocklist")
B.bcp=new A.lV("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.bcq=new A.lV("IMAGE_OTHER",11,"imageOther")
B.bcr=new A.lV("IMAGE_SAFETY",9,"imageSafety")
B.bcs=new A.lV("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.bct=new A.lV("LANGUAGE",14,"language")
B.bcu=new A.lV("MAX_TOKENS",2,"maxTokens")
B.bcv=new A.lV("NO_IMAGE",12,"noImage")
B.bcw=new A.lV("OTHER",19,"other")
B.a2J=new A.lV("RECITATION",4,"recitation")
B.a2K=new A.lV("SAFETY",3,"safety")
B.bcx=new A.lV("SPII",8,"spii")
B.bcy=new A.lV("STOP",1,"stop")
B.bcz=new A.lV("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.Ol=new A.lV("UNKNOWN",0,"unknown")
B.bcA=new A.lV("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.bcB=new A.lV("MALFORMED_RESPONSE",18,"malformedResponse")
B.bcC=new A.lV("IMAGE_RECITATION",13,"imageRecitation")
B.bcD=new A.lV("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.bcE=new A.lV("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e6y=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.el0=new C.H("Professor",null,B.e6y,null,null,null,D.x,null,1,null,null)
B.bdb=new C.bR(1,D.ap,B.el0,null)
B.a2S=new C.kE("Too many percent/permill",null,null)
B.bpE=new A.yi("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a31=new A.yi("UNKNOWN",0,"unknown")
B.bpF=new A.yi("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bpG=new A.yi("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bpH=new A.yi("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bpI=new A.yi("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bpJ=new A.yi("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bpK=new A.yi("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bpL=new A.yi("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bpM=new A.PE("HIGH",4,"high")
B.bpN=new A.PE("LOW",2,"low")
B.bpO=new A.PE("MEDIUM",3,"medium")
B.bpP=new A.PE("NEGLIGIBLE",1,"negligible")
B.a32=new A.PE("UNKNOWN",0,"unknown")
B.bqf=new C.ai(58005,"MaterialIcons",!1)
B.brj=new C.ai(61569,"MaterialIcons",!1)
B.brG=new C.ai(61898,"MaterialIcons",!1)
B.EA=new C.ai(62107,"MaterialIcons",!1)
B.bu3=new C.a7(D.dI,12,D.f,null,null,null)
B.bug=new C.a7(D.kN,12,D.o,null,null,null)
B.buq=new C.a7(Z.Ei,14,D.f,null,null,null)
B.bvm=new C.a7(D.cQ,null,D.ca,null,null,null)
B.bvq=new C.a7(D.aV,16,D.o,null,null,null)
B.bvM=new C.a7(D.cb,12,null,null,null,null)
B.bvU=new C.a7(AX.OL,18,null,null,null,null)
B.bvW=new C.a7(D.fU,12,D.o,null,null,null)
B.bwo=new C.a7(D.cb,16,D.o,null,null,null)
B.bwt=new C.a7(D.he,24,D.o,null,null,null)
B.bwu=new C.a7(D.dW,null,D.o,null,null,null)
B.bxz=new C.a7(B.EA,32,D.bg,null,null,null)
B.bz7=new C.a7(D.co,null,D.o,null,null,null)
B.bzf=new C.a7(B.EA,24,D.o,null,null,null)
B.bzQ=new C.a7(D.cQ,18,B.oR,null,null,null)
B.bA9=new C.a7(D.bW,20,null,null,null,null)
B.bAj=new C.a7(D.fW,null,null,null,null,null)
B.bAG=new C.a7(B_.rj,20,null,null,null,null)
B.bAW=new C.a7(D.aV,14,D.o,null,null,null)
B.e0q=new C.t(!0,B.oR,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC9=new C.he(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.e0q,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,AZ.k6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.jW,null,null,D.jW,D.jW,!0,null,null,null,null,null)
B.bCk=new C.he(null,null,null,"Tema dos cards",Ak.ja,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.y,null,null,null,null,null,null,null,AL.zO,!0,null,null,null,null,null)
B.a5I=new A.p5("array",1,"list")
B.a5J=new A.p5("boolean",5,"boolean")
B.EZ=new A.p5("integer",4,"int")
B.a5K=new A.p5("null",6,"nil")
B.PF=new A.p5("number",3,"num")
B.a5L=new A.p5("object",0,"object")
B.a5M=new A.p5("string",2,"string")
B.fmE=new At.T_(null,null,null)
B.c2Z=new C.abb(1/0,24,B.fmE,null)
B.a5Y=new A.wv(!1)
B.c5a=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a63=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.c5g=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a64=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.c5k=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c5t=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c5E=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a68=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c5O=w([10,16,12,8],x.n)
B.a69=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.F3=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c5S=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c5U=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a6c=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c5Z=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c62=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c63=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c66=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a6d=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a6e=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a6f=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a6g=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c6a=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.vi=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c6f=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.PM=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c6j=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a6k=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c6o=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a6l=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a6m=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a6o=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.PO=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c6D=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a6q=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c6H=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c6J=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c6M=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a6t=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.F4=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a6w=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a6x=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.F5=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a6C=w(["d","h","m","m","e","p","sh"],x.s)
B.a6F=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c7d=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a6H=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a6I=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a6J=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c7m=w([3,4],x.t)
B.c7o=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c7p=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c7q=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.F6=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6L=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a6M=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c7x=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a6N=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c7B=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a6O=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c7F=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c85=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c88=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a6U=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c8e=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c8i=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a6X=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c8j=w([4,4],x.t)
B.z3=w([4,5],x.t)
B.vj=w(["f.Kr.","e.Kr."],x.s)
B.a70=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.ch=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a71=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a72=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c8q=w(["prije Krista","poslije Krista"],x.s)
B.a73=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a74=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a75=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c8y=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.PP=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a76=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c8K=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a77=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a78=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a79=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c8P=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c8S=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c8Y=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.b0=w([5,6],x.t)
B.c95=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c97=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a7g=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a7h=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c9d=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a7i=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c9h=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a7k=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c9n=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c9q=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c9A=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c9C=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a7m=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c9G=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.F8=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.azE=new A.hu(0,"custom")
B.azF=new A.hu(1,"typeMismatch")
B.azL=new A.hu(2,"constMismatch")
B.azT=new A.hu(3,"enumValueNotAllowed")
B.aA_=new A.hu(4,"formatInvalid")
B.VR=new A.hu(5,"refResolutionError")
B.VS=new A.hu(6,"allOfNotMet")
B.JD=new A.hu(7,"anyOfNotMet")
B.JE=new A.hu(8,"oneOfNotMet")
B.aA0=new A.hu(9,"notConditionViolated")
B.fbk=new A.hu(10,"ifThenElseInvalid")
B.JC=new A.hu(11,"requiredPropertyMissing")
B.azG=new A.hu(12,"dependentRequiredMissing")
B.azH=new A.hu(13,"additionalPropertyNotAllowed")
B.azI=new A.hu(14,"minPropertiesNotMet")
B.azJ=new A.hu(15,"maxPropertiesExceeded")
B.fbl=new A.hu(16,"propertyNamesInvalid")
B.fbm=new A.hu(17,"patternPropertyValueInvalid")
B.fbn=new A.hu(18,"unevaluatedPropertyNotAllowed")
B.azK=new A.hu(19,"minItemsNotMet")
B.azM=new A.hu(20,"maxItemsExceeded")
B.azN=new A.hu(21,"uniqueItemsViolated")
B.azO=new A.hu(22,"containsInvalid")
B.azP=new A.hu(23,"minContainsNotMet")
B.azQ=new A.hu(24,"maxContainsExceeded")
B.fbo=new A.hu(25,"itemInvalid")
B.fbp=new A.hu(26,"prefixItemInvalid")
B.fbq=new A.hu(27,"unevaluatedItemNotAllowed")
B.azR=new A.hu(28,"minLengthNotMet")
B.azS=new A.hu(29,"maxLengthExceeded")
B.azU=new A.hu(30,"patternMismatch")
B.azV=new A.hu(31,"minimumNotMet")
B.azW=new A.hu(32,"maximumExceeded")
B.azX=new A.hu(33,"exclusiveMinimumNotMet")
B.azY=new A.hu(34,"exclusiveMaximumExceeded")
B.azZ=new A.hu(35,"multipleOfInvalid")
B.c9N=w([B.azE,B.azF,B.azL,B.azT,B.aA_,B.VR,B.VS,B.JD,B.JE,B.aA0,B.fbk,B.JC,B.azG,B.azH,B.azI,B.azJ,B.fbl,B.fbm,B.fbn,B.azK,B.azM,B.azN,B.azO,B.azP,B.azQ,B.fbo,B.fbp,B.fbq,B.azR,B.azS,B.azU,B.azV,B.azW,B.azX,B.azY,B.azZ],C.G("o<hu>"))
B.a7n=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Kc=new A.kl("v0.9.1",0,9,1,1,"v0_9_1")
B.PQ=w([B.tE,B.Kc,B.bS],x.mu)
B.a7o=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.ly=w([6,6],x.t)
B.c9T=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.F9=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a7r=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a7s=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a7t=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a7u=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a7v=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.ca1=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a7w=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vl=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a7x=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.ca7=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.caa=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.cac=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rx=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.cag=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.Fb=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a7B=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.cai=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a7C=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a7D=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.can=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a7E=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a7G=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a7H=w(["pr. Kr.","po Kr."],x.s)
B.caz=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a7I=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a7J=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.caB=w(["vorm.","nam."],x.s)
B.a7L=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a7M=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.caK=w(["voor Christus","n\xe1 Christus"],x.s)
B.a7R=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.caZ=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a7S=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.cb_=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a7T=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.cb6=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.cb9=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.cbb=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.cbc=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a7V=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.cbl=w(["\u0561","\u0570"],x.s)
B.cbu=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cp=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a7X=w(["n","p","u","s","\u0161","p","s"],x.s)
B.cbz=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.cbD=w(["prije nove ere","nove ere"],x.s)
B.cbI=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.cbM=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.cbN=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.cbP=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a8_=w(["p. n. e.","n. e."],x.s)
B.cbW=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.Fe=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vo=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.cc5=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.cc6=w(["v.Chr.","n.Chr."],x.s)
B.cc8=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.cca=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a82=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.ccc=w(["A.M.","G.M."],x.s)
B.a83=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.Ff=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a84=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dj=w(["AM","PM"],x.s)
B.ccv=w(["\xee.Hr.","d.Hr."],x.s)
B.eM=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a85=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.ccB=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a86=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.ccK=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.ccR=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a87=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.ccV=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vp=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a88=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.cd_=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.cd3=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a8a=w(["BCE","CE"],x.s)
B.fz=w(["BC","AD"],x.s)
B.cd4=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a8b=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.cda=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a8c=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.px=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.cdh=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a8e=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.cdq=w(["a.","p."],x.s)
B.a8f=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cdr=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.z5=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a8g=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.cdx=w(["pred Kr.","po Kr."],x.s)
B.cdE=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.cdH=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.cdI=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.cdM=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a8i=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a8j=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.cdP=w(["CC","OC"],x.s)
B.a8k=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.cdS=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mz=w(["S","M","T","O","T","F","L"],x.s)
B.cdY=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.ce0=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.ce4=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.ce6=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a8m=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.YU=new A.h0(48,57)
B.ce9=w([B.YU],x.I)
B.cec=w(["Courier"],x.s)
B.io=w(["D","L","M","M","J","V","S"],x.s)
B.a8n=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bZw=new C.lX("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.t)
B.bZq=new C.lX("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.t)
B.bZx=new C.lX("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.t)
B.bZy=new C.lX("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.t)
B.bZp=new C.lX("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.t)
B.bZr=new C.lX("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.t)
B.bZv=new C.lX("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.t)
B.bZu=new C.lX("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.t)
B.bZs=new C.lX("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.t)
B.bZt=new C.lX("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.t)
B.a8o=w([B.bZw,B.bZq,B.bZx,B.bZy,B.bZp,B.bZr,B.bZv,B.bZu,B.bZs,B.bZt],C.G("o<lX>"))
B.a8p=w(["avanti Cristo","dopo Cristo"],x.s)
B.a8q=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.cem=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a8r=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.ceq=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.cev=w(["ap.","ip."],x.s)
B.vr=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.Fh=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.ceE=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.ceJ=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vs=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a8w=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a8x=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eN=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a8y=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.pz=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.ceZ=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.cf_=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.Fi=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.cf4=w(["pred Kristom","po Kristovi"],x.s)
B.cf8=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a8z=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.cfh=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.cfj=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a8A=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a8C=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a8D=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a8E=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.cfA=w(["F1","F2","F3","F4"],x.s)
B.cfB=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.cfG=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.cfI=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a8F=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Q_=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a8H=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aSW=new A.h0(65,90)
B.aT1=new A.h0(95,95)
B.aT2=new A.h0(97,122)
B.cfV=w([B.YU,B.aSW,B.aT1,B.aT2],x.I)
B.cg1=w([D.d,D.kb,D.aq,D.ev,D.GO,D.zD],C.G("o<BC>"))
B.cg4=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.cg5=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a8J=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a8K=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.cge=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a8M=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a8N=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.cgl=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a8O=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.cgn=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a8P=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.Fj=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cgt=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a8R=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.cgz=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a8S=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.cgD=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.cgE=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a8T=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.cgK=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a8U=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a8W=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vt=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.Fk=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.cgQ=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.cgT=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.Sb=new A.JO(0,"idle")
B.Hk=new A.JO(1,"listening")
B.Sc=new A.JO(2,"thinking")
B.Hl=new A.JO(3,"speaking")
B.Q2=w([B.Sb,B.Hk,B.Sc,B.Hl],C.G("o<JO>"))
B.cgV=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Q3=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a8Z=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.ch4=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a90=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mB=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a92=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a93=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.chf=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.chi=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.chn=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a95=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.chp=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a96=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.Fl=w(["M","S","S","R","K","J","S"],x.s)
B.a99=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.Fm=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.chC=w(["f.h.","e.h."],x.s)
B.a9a=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a9b=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a9c=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a9d=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.chN=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.chR=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.chT=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.chX=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.chY=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.ci_=w(["p.d.","m.d."],x.s)
B.ci1=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.ci2=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.ci6=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a9h=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aT3=new A.h0(9,13)
B.aSS=new A.h0(32,32)
B.aSR=new A.h0(160,160)
B.aSU=new A.h0(5760,5760)
B.aSX=new A.h0(8192,8202)
B.aSY=new A.h0(8232,8233)
B.aT_=new A.h0(8239,8239)
B.aT0=new A.h0(8287,8287)
B.aSP=new A.h0(12288,12288)
B.aSV=new A.h0(65279,65279)
B.cia=w([B.aT3,B.aSS,B.aSR,B.aSU,B.aSX,B.aSY,B.aT_,B.aT0,B.aSP,B.aSV],x.I)
B.a9i=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cic=w(["\xd6\xd6","\xd6S"],x.s)
B.cid=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.cie=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.cif=w(["prie\u0161piet","popiet"],x.s)
B.cii=w(["K.a.","K.o."],x.s)
B.cik=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a9j=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.ciq=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a9k=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a9l=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.civ=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.ciy=w(["de.","du."],x.s)
B.ciC=w(["i. e.","i. sz."],x.s)
B.a9n=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a9o=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.ciH=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.ciK=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a9q=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a9r=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.Fn=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a9s=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.Fo=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lz=w(["K1","K2","K3","K4"],x.s)
B.cj6=w(["KK","BK"],x.s)
B.cja=w(["KS1","KS2","KS3","KS4"],x.s)
B.vu=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a9x=w(["m.","p."],x.s)
B.cjd=w(["KV1","KV2","KV3","KV4"],x.s)
B.cjk=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.Fp=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cjn=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a9z=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a9A=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cjq=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cjs=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.cju=w([0.62,1],x.n)
B.Fr=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.Fs=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a9D=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a9E=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.cjK=w(["m.a.","milodiy"],x.s)
B.cjL=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.cjT=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a9F=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nV=w(["a.C.","d.C."],x.s)
B.ck6=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kS=w(["a.m.","p.m."],x.s)
B.ck7=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.cka=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a9G=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a9H=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.cke=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Fu=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.ckf=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.ckh=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.cki=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Q5=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.cks=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a9K=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a9L=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.ckL=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.Fv=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.ckP=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a9T=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.ckX=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.ckZ=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a9U=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cl1=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cl2=w(["pre nove ere","nove ere"],x.s)
B.a9V=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a9W=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.Fw=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a9X=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a9Y=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.clj=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Q7=w(["av. J.-C.","ap. J.-C."],x.s)
B.aa_=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Q8=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.clu=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.aa0=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aa1=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.clw=w(["p.K.","mb.K."],x.s)
B.aa2=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.clF=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.clG=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.clI=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.clM=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.clN=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.aa4=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.aa6=w(["S","M","D","W","D","V","S"],x.s)
B.clX=w(["vm.","nm."],x.s)
B.aa8=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cm1=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cm2=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cm6=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.aaa=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kT=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cm9=w(["antes de Cristo","despois de Cristo"],x.s)
B.Q9=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cmc=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cmf=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.aac=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.aad=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cms=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cmt=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cmu=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dG6=new C.X("@catalogId","catalogId")
B.asH=new C.X("@metadata","metadata")
B.asF=new C.X("@accessibility","accessibility")
B.asG=new C.X("@checks","checks")
B.cmv=w([B.dG6,B.asH,B.asF,B.asG],x.m_)
B.cmw=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aSN=new A.h0(0,9)
B.aSO=new A.h0(11,12)
B.aSQ=new A.h0(14,8231)
B.aSZ=new A.h0(8234,1114111)
B.cmx=w([B.aSN,B.aSO,B.aSQ,B.aSZ],x.I)
B.cmy=w(["r.n.","i.n."],x.s)
B.aag=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cmz=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Qb=w(["\u0635","\u0645"],x.s)
B.cmG=w(["para Krishtit","mbas Krishtit"],x.s)
B.cmH=w(["PG","PTG"],x.s)
B.cmI=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cmL=w(["D","L","M","M","X","V","S"],x.s)
B.cmN=w(["N","P","W","\u015a","C","P","S"],x.s)
B.aal=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cmO=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.aam=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cmW=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cmY=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.aao=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.aaq=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.aar=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.aas=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aBr=new A.xL(1,"number")
B.aBs=new A.xL(3,"array")
B.aBt=new A.xL(4,"object")
B.cn6=w([B.tF,B.aBr,B.Bs,B.aBs,B.aBt,B.qm,B.Wv,B.ov],C.G("o<xL>"))
B.Qd=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cn7=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.aat=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.aav=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.aaw=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cnc=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cnf=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cnj=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dk=w(["Q1","Q2","Q3","Q4"],x.s)
B.aax=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.aay=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cnn=w(["v.C.","n.C."],x.s)
B.cnq=w(["fyrir Krist","eftir Krist"],x.s)
B.cnt=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aLX=new C.bu(0,D.am,D.xT,D.Hh,32)
B.cnv=w([B.aLX],x.V)
B.aaA=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cny=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cnC=w(["QK","WK"],x.s)
B.aaC=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.aaD=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cnE=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.cnJ=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pB=w(["S","M","D","M","D","F","S"],x.s)
B.cnY=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.aaG=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vv=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.aaH=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.z9=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.co_=w(["R1","R2","R3","R4"],x.s)
B.aaK=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.aaM=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.co7=w(["RC","AD"],x.s)
B.aaN=w(["P","P","S","\xc7","P","C","C"],x.s)
B.cod=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cog=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.aaO=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.aaP=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.aaR=w(["S","P","O","T","C","P","S"],x.s)
B.aaS=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.aaT=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.aaU=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cov=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.coC=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.coG=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.aaW=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.Fy=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.aaX=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.coK=w(["S1","S2","S3","S4"],x.s)
B.aaZ=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.ab_=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.coR=w(["SA","CH"],x.s)
B.ab2=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.ab3=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cp1=w(["SM1","SM2","SM3","SM4"],x.s)
B.ab4=w(["SM","M"],x.s)
B.ab5=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.ab6=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cp7=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eO=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.ab7=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.ab8=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.Fz=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.aba=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.abb=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cpm=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.ip=w(["T1","T2","T3","T4"],x.s)
B.abc=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.abd=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cpv=w(["TCN","SCN"],x.s)
B.abf=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cpz=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cpD=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cpH=w(["TO","TK"],x.s)
B.cpN=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.abi=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cqe=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cqf=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.iq=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.abo=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.abp=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.abq=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.abr=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.FB=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.abt=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.abu=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.abw=w(["e","y","m","m","m","m","p"],x.s)
B.cqJ=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cqK=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cqR=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cqU=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.cqW=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.abz=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aOS=new A.aL4()
B.aOT=new A.aL5()
B.cr6=w([B.aOS,B.aOT],C.G("o<SZ>"))
B.cr7=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.cra=w(["\u0642.\u0645.","\u0645."],x.s)
B.abB=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Qi=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dGk=new C.X("true",!0)
B.dEx=new C.X("false",!1)
B.dFp=new C.X("null",null)
B.crf=w([B.dGk,B.dEx,B.dFp],C.G("o<+(c,T?)>"))
B.cri=w(["dop.","pop."],x.s)
B.crj=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.crl=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.abE=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.abF=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.crr=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.FC=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pC=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.crv=w(["M\xd6","MS"],x.s)
B.abH=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c7=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.abJ=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.crC=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.crF=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.crJ=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.crK=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.crM=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.FD=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.crT=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.abN=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.crY=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.cs_=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.pD=w(["v. Chr.","n. Chr."],x.s)
B.abO=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.abP=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.abR=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.abS=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.csm=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.abU=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.abV=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.csp=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.FE=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.csu=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.abX=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.csw=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.abY=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.abZ=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Qm=w(["\u0642.\u0645","\u0645"],x.s)
B.csA=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.csD=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.csG=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.csH=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.ac1=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.csJ=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.ac3=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.ac4=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.csN=w(["pr. Kr.","po. Kr."],x.s)
B.csO=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vx=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.csV=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.ac6=w(["a. C.","d. C."],x.s)
B.ct1=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.ct4=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.ct8=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.ct9=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.ctg=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.ac9=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.acb=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.ctv=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.acc=w(["Z","M","D","W","D","V","Z"],x.s)
B.ctA=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.ctH=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.FG=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.ace=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.acf=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.acg=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.ach=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.aci=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cu5=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.acl=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.acm=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cub=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acn=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cue=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cuf=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cuj=w(["aC","dC"],x.s)
B.aco=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cuw=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.FH=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mD=w(["a","p"],x.s)
B.FI=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cuP=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Qp=w(["allOf","anyOf","oneOf"],x.s)
B.cuX=w(["allOf","anyOf","oneOf","not"],x.s)
B.cuY=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jH=w(["am","pm"],x.s)
B.pF=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cvx=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.acv=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cvA=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.acy=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.acx=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.cvJ=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.acA=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cvR=w(["b","h"],x.s)
B.cvW=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cw_=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cw2=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.acB=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cwc=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acC=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cwm=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cwo=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.acE=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cwA=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.acI=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.acJ=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cwK=w(["eKr.","jKr."],x.s)
B.jI=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cxu=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.Qu=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mE=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.cyh=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cyj=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cyq=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.acP=w(["Y","D","S","C","P","J","S"],x.s)
B.acQ=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.FL=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.acS=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.cyX=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.FM=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.cze=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.acU=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.czG=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.acW=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.acX=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.acY=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.czO=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.czU=w(["eKr","pKr"],x.s)
B.czW=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.cA_=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.FN=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.ad2=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.cAf=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.ad3=w(["S","M","\xde","M","F","F","L"],x.s)
B.cAx=w([],x.u)
B.aO=w([],x.w)
B.cAu=w([],x.Q)
B.cAS=w([],C.G("o<iq<0&,jn>>"))
B.cAw=w([],C.G("o<eg8>"))
B.mF=w([],x.I)
B.ad6=w([],x.jO)
B.ad5=w([],C.G("o<E5>"))
B.cAv=w([],x.iK)
B.FP=w([],x.d)
B.ad4=w([],C.G("o<jo<0&>>"))
B.cAz=w([],C.G("o<+(p,C)>"))
B.cBv=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.zi=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.G8=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.adO=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.adP=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cBK=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cBM=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.adQ=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.G9=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.QS=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.adR=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.QT=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cBR=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.adS=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.adT=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.Ga=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cBW=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.adU=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.QU=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cBY=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.QV=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.adV=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.adW=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cCa=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.adX=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.adY=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cCj=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cCs=w(["fm","em"],x.s)
B.ae_=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.ae0=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cCH=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cCK=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vC=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.Gb=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vD=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cD8=w(["1T","2T","3T","4T"],x.s)
B.ae5=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cDe=w(["g","a"],x.s)
B.cDv=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cDE=w(["dop.","odp."],x.s)
B.cDV=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.ae7=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.ae8=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cE2=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.ae9=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.aea=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cE9=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cEa=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bt=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cEf=w(["I k.","II k.","III k.","IV k."],x.s)
B.cEg=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.aec=w(["7","1","2","3","4","5","6"],x.s)
B.cEj=w(["p.n.e.","n.e."],x.s)
B.cEn=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.aed=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cEo=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cEr=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.aee=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cEv=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.aef=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cEw=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cEy=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cEz=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.aeg=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cEY=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.aeh=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cF8=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.aei=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cFa=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.aej=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.ael=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cFi=w(["a-raok J.K.","goude J.K."],x.s)
B.aem=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.aen=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.aep=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aer=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.aes=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cFn=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.Ge=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cFr=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.aeu=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.aev=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cFw=w(["pred Kristusom","po Kristusu"],x.s)
B.cFC=w(["id","component"],x.s)
B.aew=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.Gf=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cG1=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.aey=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.Gg=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cGe=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.aez=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cGj=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.Gh=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cGk=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.aeA=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.aeB=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cGn=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cGq=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cGt=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cGw=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cGE=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cGI=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cGL=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cGT=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.aeC=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cGW=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cGZ=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.aeE=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cH2=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.aeH=w(["S","Ll","M","M","I","G","S"],x.s)
B.cHi=w(["Cyn Crist","Oed Crist"],x.s)
B.cHm=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cHo=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.aeJ=w(["A","A","T","A","A","Z","A"],x.s)
B.cHy=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.Gi=w(["D","L","M","X","J","V","S"],x.s)
B.aeM=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.aeN=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cHN=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rG=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.aZi=new C.E(1,0.48627450980392156,0.3607843137254902,1,D.p)
B.cHS=w([A2.M6,A2.a_d,B.aZi],x.O)
B.pI=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.aeR=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.aeS=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.aeT=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cIl=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.aeW=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cIu=w(["p\u0159. n. l.","n. l."],x.s)
B.aeX=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cIA=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cIC=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.aeZ=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iZ=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.af1=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cIP=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cIQ=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.Gl=w(["D","L","M","M","G","V","S"],x.s)
B.cJ6=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Gm=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cJf=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.af2=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cJt=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cJy=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.Gn=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cJQ=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.af7=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cKb=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cKc=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cKq=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.af8=w(["S","M","T","K","T","P","L"],x.s)
B.afa=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cKJ=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.afb=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cKU=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.afc=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.afd=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cKX=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cKY=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cKZ=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cL3=w(["voor Christus","na Christus"],x.s)
B.afe=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cL4=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cL5=w([12,24,32,20,12],x.n)
B.afg=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.afh=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.afi=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.R_=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.afj=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.Go=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.afk=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mG=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cLZ=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cM3=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cMP=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vF=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cMX=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.Gp=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.afq=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.afr=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.afu=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cN7=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cNb=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.afv=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cNe=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cNf=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cNi=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.afy=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.afz=w(["pdC","ddC"],x.s)
B.cND=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.afB=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cNL=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cNN=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.afC=w(["S","K","R","S","N","T","M"],x.s)
B.cNY=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.afD=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.afE=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cOv=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.afG=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cOF=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cOK=w(["miloddan avvalgi","milodiy"],x.s)
B.afI=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cON=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.Gr=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.afK=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.afL=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.afM=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cPd=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cPj=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.afR=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.R1=w(["antes de Cristo","depois de Cristo"],x.s)
B.afT=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cPy=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cPA=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.kf=new A.vc("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.zX=new A.vc("EXECUTION_ERROR",1,"executionError")
B.dP7=new A.vc("UNKNOWN_FUNCTION",2,"unknownFunction")
B.atj=new A.vc("UNKNOWN_ERROR",3,"unknownError")
B.dP8=new A.vc("TIMEOUT",4,"timeout")
B.t9=new A.vc("CANCELLED",5,"cancelled")
B.ati=new A.vc("DISPOSED",6,"disposed")
B.dP5=new A.vc("DUPLICATE",7,"duplicate")
B.dP9=new A.vc("TOO_MANY_PENDING",8,"tooManyPending")
B.dP6=new A.vc("NO_LISTENER",9,"noListener")
B.cQ6=w([B.kf,B.zX,B.dP7,B.atj,B.dP8,B.t9,B.ati,B.dP5,B.dP9,B.dP6],C.G("o<vc>"))
B.afZ=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.ag_=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.ag0=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cQo=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cRj=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.ag5=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.ag7=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cSq=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cSs=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.ag8=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cSx=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cSB=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kV=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cSD=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.aga=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cSG=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.agb=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.age=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cSM=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cSR=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.agj=w(["S","M","B","T","S","H","M"],x.s)
B.cT8=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.zp=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.Gt=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.agl=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ir=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cTF=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.agm=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.ago=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cTL=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cTM=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cTT=w(["1kv","2kv","3kv","4kv"],x.s)
B.cTY=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cU_=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.ags=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.Gv=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.agt=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.Gw=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.agu=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cUC=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cUF=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cUM=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.agw=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.Gx=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cUO=w(["n","p","w","\u015b","c","p","s"],x.s)
B.Gy=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.agx=w(["A","I","S","R","K","J","S"],x.s)
B.agy=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.Gz=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rM=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cUR=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pJ=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cUY=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mI=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cV5=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cVl=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.agD=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cVs=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.agF=w(["K","N","T","A","A","J","S"],x.s)
B.agG=w(["S.M.","TM"],x.s)
B.agH=w([B.a5L,B.a5I,B.a5M,B.PF,B.EZ,B.a5J,B.a5K],x.jf)
B.cVV=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.agJ=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.agK=w(["Sebelum Masehi","Masehi"],x.s)
B.GA=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cWx=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cWC=w(["e.\u0259.","y.e."],x.s)
B.GB=w(["P","E","T","K","N","R","L"],x.s)
B.agM=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cWF=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cWG=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.agN=w(["D","L","M","C","D","A","S"],x.s)
B.agO=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.agP=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cWL=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cWM=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.GC=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jJ=w(["Before Christ","Anno Domini"],x.s)
B.cX3=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.agR=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.agT=w(["I","A","A","A","O","O","L"],x.s)
B.cXH=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cXP=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cXQ=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.agV=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.agW=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cXR=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cXU=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cXY=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cY0=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.agY=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.zs=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.ah_=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.ah0=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cYe=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cYg=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.ah1=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.ah2=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cYq=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cYr=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.ah4=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cYL=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.ah9=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.aha=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.ahc=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cYW=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.ahd=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.dfx={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cQP=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.cfE=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.cg6=w(["1\xba","186","421","927","1228","1511"],x.s)
B.coS=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c5X=w(["1\xba","485","489","994","1015"],x.s)
B.cqo=w(["5\xba","158","310","312","386"],x.s)
B.cVC=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cmM=w(["3\xba","97","106","142","150"],x.s)
B.cUe=w(["1\xba","4\xba","18","103","112"],x.s)
B.czR=w(["1\xba","7\xba","22","34"],x.s)
B.d0u=new C.a4(B.dfx,[B.cQP,B.cfE,B.cg6,B.coS,B.c5X,B.cqo,B.cVC,B.cmM,B.cUe,B.czR],C.G("a4<c,N<c>>"))
B.df1={"v0.9":0,"v0.9.1":1}
B.au0=new C.c0(B.df1,2,x.M)
B.dgT={"1.0":0}
B.au6=new C.c0(B.dgT,1,x.M)
B.d0x=new C.dy([B.tE,B.au0,B.Kc,B.au0,B.bS,B.au6],C.G("dy<kl,ct<c>>"))
B.deS={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.dgW={"0.8":0}
B.dQZ=new C.c0(B.dgW,1,x.M)
B.dfI={"0.9":0,"0.9.1":1}
B.dRz=new C.c0(B.dfI,2,x.M)
B.dgx={"0.9.1":0,"0.9":1}
B.dRf=new C.c0(B.dgx,2,x.M)
B.d0F=new C.a4(B.deS,[B.dQZ,B.dRz,B.dRf,B.au6],C.G("a4<c,ct<c>>"))
B.dh5={accessibility:0,metadata:1,checks:2}
B.o1={$ref:0}
B.d2r=new C.a4(B.o1,[y.w],x.J)
B.dei={type:0,properties:1,additionalProperties:2}
B.ane={extensions:0}
B.amt=new C.a4(D.zJ,["object"],x.m)
B.d6n=new C.a4(B.ane,[B.amt],x.g8)
B.d0E=new C.a4(B.dei,["object",B.d6n,!1],x.J)
B.dhe={type:0,items:1}
B.d2q=new C.a4(B.o1,["common_types.json#/$defs/CheckRule"],x.m)
B.d7U=new C.a4(B.dhe,["array",B.d2q],x.J)
B.amf=new C.a4(B.dh5,[B.d2r,B.d0E,B.d7U],C.G("a4<c,U<c,T?>>"))
B.deq={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.d1l=new C.a4(B.deq,["~0","~1","~2","~3","~4","~5"],x.m)
B.hH={type:0,properties:1,required:2}
B.deF={component:0,url:1,description:2,weight:3}
B.hg={const:0}
B.d2N=new C.a4(B.hg,["AudioPlayer"],x.J)
B.Hb={$ref:0,description:1,"x-a2ui-url-context":2}
B.d8B=new C.a4(B.Hb,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zI={description:0,$ref:1}
B.d7q=new C.a4(B.zI,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.dff={type:0,description:1,catalogDefRef:2}
B.hE=new C.a4(B.dff,["number",y.v,"#/$defs/Weight"],x.J)
B.d1R=new C.a4(B.deF,[B.d2N,B.d8B,B.d7q,B.hE],x.J)
B.Qt=w(["component","url"],x.c)
B.d1q=new C.a4(B.hH,["object",B.d1R,B.Qt],x.J)
B.dfK={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.d2S=new C.a4(B.hg,["Image"],x.J)
B.d8A=new C.a4(B.Hb,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dm={$ref:0,description:1}
B.d6X=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.jM={type:0,description:1,enum:2,default:3}
B.c7b=w(["contain","cover","fill","none","scaleDown"],x.c)
B.d3k=new C.a4(B.jM,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c7b,"fill"],x.J)
B.cXB=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.d3h=new C.a4(B.jM,["string","A hint for the image size and style.",B.cXB,"mediumFeature"],x.J)
B.d4J=new C.a4(B.dfK,[B.d2S,B.d8A,B.d6X,B.d3k,B.d3h,B.hE],x.J)
B.d1u=new C.a4(B.hH,["object",B.d4J,B.Qt],x.J)
B.dgi={component:0,name:1,weight:2}
B.d2Q=new C.a4(B.hg,["Icon"],x.J)
B.RZ={description:0,oneOf:1}
B.dhc={type:0,enum:1}
B.cP3=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.d0j=new C.a4(B.dhc,["string",B.cP3],x.J)
B.RY={type:0,properties:1,required:2,additionalProperties:3}
B.dh2={svgPath:0}
B.GT=new C.a4(B.o1,["common_types.json#/$defs/DynamicString"],x.J)
B.d8J=new C.a4(B.dh2,[B.GT],x.J)
B.cS4=w(["svgPath"],x.c)
B.d1h=new C.a4(B.RY,["object",B.d8J,B.cS4,!1],x.J)
B.Rp=new C.a4(B.o1,["common_types.json#/$defs/DataBinding"],x.J)
B.chH=w([B.d0j,B.d1h,B.Rp],x.c)
B.d0B=new C.a4(B.RZ,["The name of the icon to display.",B.chH],x.J)
B.d2Y=new C.a4(B.dgi,[B.d2Q,B.d0B,B.hE],x.J)
B.cxG=w(["component","name"],x.c)
B.d1v=new C.a4(B.hH,["object",B.d2Y,B.cxG],x.J)
B.dfX={component:0,tabs:1,weight:2}
B.d2L=new C.a4(B.hg,["Tabs"],x.J)
B.ddZ={type:0,description:1,minItems:2,items:3}
B.dh9={title:0,child:1}
B.d7r=new C.a4(B.zI,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.d73=new C.a4(B.dm,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d8s=new C.a4(B.dh9,[B.d7r,B.d73],x.J)
B.cT6=w(["title","child"],x.c)
B.d1i=new C.a4(B.RY,["object",B.d8s,B.cT6,!1],x.J)
B.d2i=new C.a4(B.ddZ,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.d1i],x.J)
B.d3_=new C.a4(B.dfX,[B.d2L,B.d2i,B.hE],x.J)
B.cxI=w(["component","tabs"],x.c)
B.d1w=new C.a4(B.hH,["object",B.d3_,B.cxI],x.J)
B.dhp={component:0,children:1,direction:2,align:3,weight:4}
B.d2F=new C.a4(B.hg,["List"],x.J)
B.d7s=new C.a4(B.zI,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cV7=w(["vertical","horizontal"],x.c)
B.d3j=new C.a4(B.jM,["string","The direction in which the list items are laid out.",B.cV7,"vertical"],x.J)
B.ag3=w(["start","center","end","stretch"],x.c)
B.d3c=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis.",B.ag3,"stretch"],x.J)
B.d1c=new C.a4(B.dhp,[B.d2F,B.d7s,B.d3j,B.d3c,B.hE],x.J)
B.Qs=w(["component","children"],x.c)
B.d1x=new C.a4(B.hH,["object",B.d1c,B.Qs],x.J)
B.dhs={component:0,text:1,variant:2,weight:3}
B.d2J=new C.a4(B.hg,["Text"],x.J)
B.d72=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cwQ=w(["caption","body"],x.c)
B.d3f=new C.a4(B.jM,["string","A hint for the base text style.",B.cwQ,"body"],x.J)
B.d2w=new C.a4(B.dhs,[B.d2J,B.d72,B.d3f,B.hE],x.J)
B.cxJ=w(["component","text"],x.c)
B.d1y=new C.a4(B.hH,["object",B.d2w,B.cxJ],x.J)
B.dhl={valid:0}
B.d6v=new C.a4(D.zJ,["boolean"],x.m)
B.d7K=new C.a4(B.dhl,[B.d6v],x.g8)
B.cUT=w(["valid"],x.s)
B.d1z=new C.a4(B.hH,["object",B.d7K,B.cUT],x.J)
B.df_={"@call":0,args:1}
B.dhf={type:0,not:1}
B.d2O=new C.a4(B.hg,["@index"],x.m)
B.d4j=new C.a4(B.dhf,["string",B.d2O],C.G("a4<c,T>"))
B.d4I=new C.a4(B.df_,[B.d4j,B.amt],C.G("a4<c,U<c,T>>"))
B.cuH=w(["@call"],x.s)
B.d1A=new C.a4(B.hH,["object",B.d4I,B.cuH],x.J)
B.dgt={component:0,trigger:1,content:2,weight:3}
B.d2P=new C.a4(B.hg,["Modal"],x.J)
B.d6P=new C.a4(B.dm,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.d6W=new C.a4(B.dm,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d8M=new C.a4(B.dgt,[B.d2P,B.d6P,B.d6W,B.hE],x.J)
B.cxK=w(["component","trigger","content"],x.c)
B.d1B=new C.a4(B.hH,["object",B.d8M,B.cxK],x.J)
B.dhF={component:0,url:1,posterUrl:2,weight:3}
B.d2T=new C.a4(B.hg,["Video"],x.J)
B.d8y=new C.a4(B.Hb,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d8z=new C.a4(B.Hb,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.d1I=new C.a4(B.dhF,[B.d2T,B.d8y,B.d8z,B.hE],x.J)
B.d1E=new C.a4(B.hH,["object",B.d1I,B.Qt],x.J)
B.del={component:0,axis:1,weight:2}
B.d2C=new C.a4(B.hg,["Divider"],x.J)
B.cET=w(["horizontal","vertical"],x.c)
B.d3d=new C.a4(B.jM,["string","The orientation of the divider.",B.cET,"horizontal"],x.J)
B.d4R=new C.a4(B.del,[B.d2C,B.d3d,B.hE],x.J)
B.cxD=w(["component"],x.c)
B.d1G=new C.a4(B.hH,["object",B.d4R,B.cxD],x.J)
B.de9={component:0,child:1,weight:2}
B.d2H=new C.a4(B.hg,["Card"],x.J)
B.d6S=new C.a4(B.dm,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.d6s=new C.a4(B.de9,[B.d2H,B.d6S,B.hE],x.J)
B.cxE=w(["component","child"],x.c)
B.d1H=new C.a4(B.hH,["object",B.d6s,B.cxE],x.J)
B.det={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.amn=new C.a4(B.det,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zK={type:0,allOf:1}
B.vK=new C.a4(B.o1,["common_types.json#/$defs/Checkable"],x.J)
B.deA={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.d2D=new C.a4(B.hg,["DateTimeInput"],x.J)
B.d70=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.Ha={type:0,description:1,default:2}
B.d0e=new C.a4(B.Ha,["boolean","If true, allows the user to select a date.",!1],x.J)
B.d0g=new C.a4(B.Ha,["boolean","If true, allows the user to select a time.",!1],x.J)
B.and={allOf:0,description:1}
B.dgc={if:0,then:1}
B.Rt=new C.a4(D.zJ,["string"],x.J)
B.dgI={oneOf:0}
B.S_={format:0}
B.d0N=new C.a4(B.S_,["date"],x.J)
B.d0O=new C.a4(B.S_,["time"],x.J)
B.d0M=new C.a4(B.S_,["date-time"],x.J)
B.chz=w([B.d0N,B.d0O,B.d0M],x.c)
B.d1J=new C.a4(B.dgI,[B.chz],x.J)
B.d19=new C.a4(B.dgc,[B.Rt,B.d1J],x.J)
B.a9R=w([B.GT,B.d19],x.c)
B.d7y=new C.a4(B.and,[B.a9R,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d7x=new C.a4(B.and,[B.a9R,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.amC=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d8m=new C.a4(B.deA,[B.d2D,B.d70,B.d0e,B.d0g,B.d7y,B.d7x,B.amC,B.hE],x.J)
B.cxL=w(["component","value"],x.c)
B.d1s=new C.a4(B.hH,["object",B.d8m,B.cxL],x.J)
B.ckF=w([B.vK,B.d1s],x.c)
B.d4U=new C.a4(B.zK,["object",B.ckF],x.J)
B.des={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.d2B=new C.a4(B.hg,["Slider"],x.J)
B.d77=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.d0d=new C.a4(B.Ha,["number","The minimum value of the slider.",0],x.J)
B.vS={type:0,description:1}
B.d35=new C.a4(B.vS,["number","The maximum value of the slider."],x.J)
B.d74=new C.a4(B.dm,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.RX={type:0,minimum:1,description:2}
B.d4Q=new C.a4(B.RX,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d8C=new C.a4(B.des,[B.d2B,B.d77,B.d0d,B.d35,B.d74,B.d4Q,B.hE],x.J)
B.cxM=w(["component","value","max"],x.c)
B.d1C=new C.a4(B.hH,["object",B.d8C,B.cxM],x.J)
B.ckH=w([B.vK,B.d1C],x.c)
B.d4V=new C.a4(B.zK,["object",B.ckH],x.J)
B.deI={component:0,child:1,variant:2,action:3,weight:4}
B.d2G=new C.a4(B.hg,["Button"],x.J)
B.d71=new C.a4(B.dm,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.cyZ=w(["default","primary","borderless"],x.c)
B.d3e=new C.a4(B.jM,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.cyZ,"default"],x.J)
B.d2s=new C.a4(B.o1,["common_types.json#/$defs/Action"],x.J)
B.d2j=new C.a4(B.deI,[B.d2G,B.d71,B.d3e,B.d2s,B.hE],x.J)
B.cxF=w(["component","child","action"],x.c)
B.d1r=new C.a4(B.hH,["object",B.d2j,B.cxF],x.J)
B.ckE=w([B.vK,B.d1r],x.c)
B.d4W=new C.a4(B.zK,["object",B.ckE],x.J)
B.dfc={component:0,label:1,value:2,weight:3}
B.d2M=new C.a4(B.hg,["CheckBox"],x.J)
B.d75=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.d6Y=new C.a4(B.dm,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.d1e=new C.a4(B.dfc,[B.d2M,B.d75,B.d6Y,B.hE],x.J)
B.acM=w(["component","label","value"],x.c)
B.d1t=new C.a4(B.hH,["object",B.d1e,B.acM],x.J)
B.ckG=w([B.vK,B.d1t],x.c)
B.d4X=new C.a4(B.zK,["object",B.ckG],x.J)
B.dhb={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.d2I=new C.a4(B.hg,["TextField"],x.J)
B.d76=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d7e=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cIU=w(["longText","number","shortText","obscured"],x.c)
B.d39=new C.a4(B.jM,["string","The type of input field to display.",B.cIU,"shortText"],x.J)
B.d6i=new C.a4(B.dhb,[B.d2I,B.amC,B.d76,B.d7e,B.d39,B.hE],x.J)
B.d1D=new C.a4(B.hH,["object",B.d6i,B.acM],x.J)
B.ckI=w([B.vK,B.d1D],x.c)
B.d4Y=new C.a4(B.zK,["object",B.ckI],x.J)
B.anh={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.anf={value:0,min:1,max:2}
B.d6t=new C.a4(D.zJ,["array"],x.J)
B.amh=new C.a4(B.o1,["common_types.json#/$defs/FunctionCall"],x.J)
B.cen=w([B.Rt,B.d6t,B.Rp,B.amh],x.c)
B.d0z=new C.a4(B.RZ,["The string or array whose length to check.",B.cen],x.J)
B.d4O=new C.a4(B.RX,["integer",0,"The minimum allowed length."],x.J)
B.d4P=new C.a4(B.RX,["integer",0,"The maximum allowed length."],x.J)
B.d7I=new C.a4(B.anf,[B.d0z,B.d4O,B.d4P],x.J)
B.vG=w(["value"],x.c)
B.ang={required:0}
B.cJX=w(["min"],x.c)
B.d7B=new C.a4(B.ang,[B.cJX],x.J)
B.cJx=w(["max"],x.c)
B.d7C=new C.a4(B.ang,[B.cJx],x.J)
B.a9S=w([B.d7B,B.d7C],x.c)
B.d5W=new C.a4(B.anh,["object",B.d7I,B.vG,B.a9S,!1],x.J)
B.d2t=new C.a4(B.o1,["common_types.json#/$defs/DynamicNumber"],x.J)
B.d31=new C.a4(B.vS,["number","The minimum allowed value."],x.J)
B.d32=new C.a4(B.vS,["number","The maximum allowed value."],x.J)
B.d7H=new C.a4(B.anf,[B.d2t,B.d31,B.d32],x.J)
B.d5X=new C.a4(B.anh,["object",B.d7H,B.vG,B.a9S,!1],x.J)
B.d6w=new C.a4(D.cI,[],C.G("a4<c,uq>"))
B.zF=new C.a4(D.cI,[],C.G("a4<c,v8>"))
B.mL=new C.a4(D.cI,[],x.J)
B.d6M=new C.dy([E.Aq,"Toque para iniciar",E.oc,"Conectando com o professor\u2026",E.l3,"Ouvindo voc\xea\u2026",E.j5,"Professor explicando\u2026",E.wp,"Ocorreu um erro",E.tj,"Sess\xe3o encerrada"],C.G("dy<rz,c>"))
B.dge={invalidFunctionCall:0}
B.Rw=new C.a4(B.dge,[!0],x.jk)
B.amD=new C.dy([B.a2a,"Pronto",B.a2b,"Ouvindo",B.a2c,"Pensando",B.a2d,"Falando"],C.G("dy<P0,c>"))
B.mO={type:0,properties:1,required:2,unevaluatedProperties:3}
B.def={value:0,currency:1,decimals:2,grouping:3}
B.d6O=new C.a4(B.dm,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.d7_=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.amB=new C.a4(B.dm,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.amA=new C.a4(B.dm,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.d1n=new C.a4(B.def,[B.d6O,B.d7_,B.amB,B.amA],x.J)
B.cyc=w(["currency","value"],x.c)
B.d7i=new C.a4(B.mO,["object",B.d1n,B.cyc,!1],x.J)
B.Hf={value:0}
B.dfU={description:0}
B.d0v=new C.a4(B.dfU,["The value to check."],x.J)
B.d0n=new C.a4(B.Hf,[B.d0v],x.J)
B.d7j=new C.a4(B.mO,["object",B.d0n,B.vG,!1],x.J)
B.d0m=new C.a4(B.Hf,[B.GT],x.J)
B.amI=new C.a4(B.mO,["object",B.d0m,B.vG,!1],x.J)
B.dho={values:0}
B.df0={type:0,description:1,items:2,minItems:3}
B.d2u=new C.a4(B.o1,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d8r=new C.a4(B.df0,["array","The list of boolean values to evaluate.",B.d2u,2],x.J)
B.d2v=new C.a4(B.dho,[B.d8r],x.J)
B.cUW=w(["values"],x.c)
B.amJ=new C.a4(B.mO,["object",B.d2v,B.cUW,!1],x.J)
B.dhj={url:0}
B.dhd={type:0,format:1}
B.d5V=new C.a4(B.dhd,["string","uri"],x.J)
B.cCT=w([B.d5V,B.Rp,B.amh],x.c)
B.d0A=new C.a4(B.RZ,["The URL to open.",B.cCT],x.J)
B.d8w=new C.a4(B.dhj,[B.d0A],x.J)
B.cU9=w(["url"],x.c)
B.d7k=new C.a4(B.mO,["object",B.d8w,B.cU9,!1],x.J)
B.dhn={value:0,pattern:1}
B.d36=new C.a4(B.vS,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.d0w=new C.a4(B.dhn,[B.GT,B.d36],x.J)
B.cUV=w(["value","pattern"],x.c)
B.d7l=new C.a4(B.mO,["object",B.d0w,B.cUV,!1],x.J)
B.d7d=new C.a4(B.dm,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.d0k=new C.a4(B.Hf,[B.d7d],x.J)
B.d7m=new C.a4(B.mO,["object",B.d0k,B.vG,!1],x.J)
B.df4={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.d78=new C.a4(B.dm,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.d6V=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d7a=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.d6Z=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d7b=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.d6U=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d7c=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.d0o=new C.a4(B.df4,[B.d78,B.d6V,B.d7a,B.d6Z,B.d7b,B.d6U,B.d7c],x.J)
B.cUU=w(["value","other"],x.c)
B.d7n=new C.a4(B.mO,["object",B.d0o,B.cUU,!1],x.J)
B.dhm={value:0,format:1}
B.d6R=new C.a4(B.dm,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.d6Q=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.d6L=new C.a4(B.dhm,[B.d6R,B.d6Q],x.J)
B.cCu=w(["format","value"],x.c)
B.d7o=new C.a4(B.mO,["object",B.d6L,B.cCu,!1],x.J)
B.ddW={value:0,decimals:1,grouping:2}
B.d6T=new C.a4(B.dm,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d8H=new C.a4(B.ddW,[B.d6T,B.amB,B.amA],x.J)
B.d7p=new C.a4(B.mO,["object",B.d8H,B.vG,!1],x.J)
B.an7={type:0,description:1,properties:2,required:3}
B.anc={component:0,children:1,justify:2,align:3,weight:4}
B.d2K=new C.a4(B.hg,["Column"],x.J)
B.amK=new C.a4(B.zI,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cj0=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.d38=new C.a4(B.jM,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cj0,"start"],x.J)
B.cx5=w(["center","end","start","stretch"],x.c)
B.d3b=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cx5,"stretch"],x.J)
B.d4M=new C.a4(B.anc,[B.d2K,B.amK,B.d38,B.d3b,B.hE],x.J)
B.d7z=new C.a4(B.an7,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.d4M,B.Qs],x.J)
B.d2R=new C.a4(B.hg,["Row"],x.J)
B.cry=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.d3g=new C.a4(B.jM,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.cry,"start"],x.J)
B.d3a=new C.a4(B.jM,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.ag3,"stretch"],x.J)
B.d4N=new C.a4(B.anc,[B.d2R,B.amK,B.d3g,B.d3a,B.hE],x.J)
B.d7A=new C.a4(B.an7,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.d4N,B.Qs],x.J)
B.dfz={Weight:0}
B.d33=new C.a4(B.vS,["number",y.v],x.J)
B.d7T=new C.a4(B.dfz,[B.d33],x.J)
B.dhk={type:0,description:1,allOf:2}
B.dgH={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.d2E=new C.a4(B.hg,["ChoicePicker"],x.J)
B.d79=new C.a4(B.dm,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cQA=w(["multipleSelection","mutuallyExclusive"],x.c)
B.d37=new C.a4(B.jM,["string","A hint for how the choice picker should be displayed and behave.",B.cQA,"mutuallyExclusive"],x.J)
B.dee={type:0,description:1,items:2}
B.dgp={label:0,value:1}
B.d7t=new C.a4(B.zI,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.d34=new C.a4(B.vS,["string","The stable value associated with this option."],x.J)
B.d8q=new C.a4(B.dgp,[B.d7t,B.d34],x.J)
B.cID=w(["label","value"],x.c)
B.d1j=new C.a4(B.RY,["object",B.d8q,B.cID,!1],x.J)
B.d2p=new C.a4(B.dee,["array","The list of available options to choose from.",B.d1j],x.J)
B.d6N=new C.a4(B.dm,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cxd=w(["checkbox","chips"],x.c)
B.d3i=new C.a4(B.jM,["string","The display style of the component.",B.cxd,"checkbox"],x.J)
B.d0f=new C.a4(B.Ha,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d7f=new C.a4(B.dgH,[B.d2E,B.d79,B.d37,B.d2p,B.d6N,B.d3i,B.d0f,B.hE],x.J)
B.cxH=w(["component","options","value"],x.c)
B.d1F=new C.a4(B.hH,["object",B.d7f,B.cxH],x.J)
B.ckJ=w([B.vK,B.d1F],x.c)
B.d8x=new C.a4(B.dhk,["object","A component that allows selecting one or more options from a list.",B.ckJ],x.J)
B.dhx={t:0,n:1,r:2,f:3,v:4}
B.d8G=new C.a4(B.dhx,[9,10,13,12,11],C.G("a4<c,p>"))
B.dcV=new A.Qf("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.dcW=new A.Qf("MEDIA_RESOLUTION_HIGH",3,"high")
B.dcX=new A.Qf("MEDIA_RESOLUTION_LOW",1,"low")
B.dcY=new A.Qf("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.dcZ=new A.Qf("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.dd4=new AT.EG(A7.bF,"Ouvindo voc\xea no Professor",null)
B.H1=new C.YX(0,"escolha")
B.j_=new C.YX(1,"camera")
B.rY=new C.YX(3,"leis")
B.H9=new A.Z8("cyclic",3,"cyclic")
B.RU=new A.Z8("pending",1,"pending")
B.o0=new A.Z8("resolved",0,"resolved")
B.RV=new A.Z8("unknown-type",2,"unknownType")
B.djt=new C.x(0.35,-0.12)
B.dkn=new A.Zc("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.dko=new A.Zc("OUTCOME_FAILED",2,"failed")
B.dkp=new A.Zc("OUTCOME_OK",1,"ok")
B.anU=new A.Zc("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b74=new C.P(16,18,16,6)
B.e2u=new C.t(!0,D.ca,null,null,null,null,12,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekj=new C.H("Conversas passadas",null,B.e2u,null,null,null,null,null,null,null,null)
B.dkK=new C.B(B.b74,B.ekj,null)
B.emU=new C.H("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Al.AQ,null,null,null,null,null,null,null,null)
B.dls=new C.B(D.ad,B.emU,null)
B.b7c=new C.P(16,32,16,32)
B.euf=new C.H("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.fb,D.I,null,null,null,null,null,null,null)
B.dlY=new C.B(B.b7c,B.euf,null)
B.Sr=new A.yJ(0,"ZERO")
B.dJ=new A.yJ(1,"ONE")
B.t5=new A.yJ(2,"TWO")
B.ke=new A.yJ(3,"FEW")
B.jN=new A.yJ(4,"MANY")
B.dD=new A.yJ(5,"OTHER")
B.dUQ=new C.aa(14,14,D.oI,null)
B.em4=new C.H("Conectando\u2026",null,Ay.mV,null,null,null,null,null,null,null,null)
B.aSk=new B4.WU(B.dUQ,B.em4,null,L.n7,G.h9,null,null)
B.aR5=new C.cZ(D.v,null,null,B.aSk,null)
B.dyt=new C.dA(0,110,0,null,null,null,B.aR5,null)
B.cpo=w([D.xY,D.K,D.qF],x.O)
B.c3A=new C.aY(D.aQ,D.aY,D.O,B.cpo,D.zb,null)
B.aLq=new C.r(null,null,null,null,null,B.c3A,D.l)
B.b2H=new C.c9(B.aLq,D.aw,null,null)
B.bBk=new C.dS(!0,B.b2H,null)
B.dyv=new C.dA(0,0,0,0,null,null,B.bBk,null)
B.csI=w([A_.Cz,D.ul,D.xY],x.O)
B.c39=new C.aY(D.aY,D.aQ,D.O,B.csI,AC.rA,null)
B.aKm=new C.r(null,null,null,null,null,B.c39,D.l)
B.b31=new C.c9(B.aKm,D.aw,null,null)
B.dyC=new C.dA(0,0,0,0,null,null,B.b31,null)
B.dz8=new F.tw(y.K)
B.dz9=new F.tw("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dzb=new F.tw("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dA6=new C.X(0,!1)
B.dDF=new C.X("accessibility","accessibility")
B.dE3=new C.X("checks","checks")
B.dFb=new C.anh(!0,null)
B.dFj=new C.X("metadata","metadata")
B.dJT=new C.aJ("root",null,null)
B.dKJ=new C.d9([null,B.dJT,"root","/"])
B.dMn=new A.R6("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dMo=new A.R6("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dMp=new A.R6("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dMq=new A.R6("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.at4=new A.R6("PATTERN_TOO_LONG",0,"patternTooLong")
B.at8=new A.m0(null)
B.ftQ=new A.a3p(10,null)
B.eiD=new C.H("Ao vivo \xb7 encerrar",null,null,null,null,null,D.x,null,1,null,null)
B.bda=new C.bR(1,D.ap,B.eiD,null)
B.ckO=w([B.ftQ,D.N,B.bda],x.p)
B.dNW=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.ckO,null)
B.aSu=new C.i4(2,null,null,null,null,B.oR,null,null,null,null)
B.dV0=new C.aa(14,14,B.aSu,null)
B.edJ=new C.t(!0,B.oR,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.epN=new C.H("Carregando reda\xe7\xe3o do artigo\u2026",null,B.edJ,null,null,null,D.x,null,1,null,null)
B.bdc=new C.bR(1,D.ap,B.epN,null)
B.crL=w([B.dV0,D.N,B.bdc],x.p)
B.dO5=new C.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,B.crL,null)
B.enA=new C.H("Conectando\u2026",null,null,null,null,null,D.x,null,1,null,null)
B.bcX=new C.bR(1,D.ap,B.enA,null)
B.cpS=w([D.th,D.N,B.bcX],x.p)
B.ath=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.cpS,null)
B.ftR=new A.a3p(8,null)
B.eou=new C.H("AO VIVO",null,A4.lN,null,null,null,null,null,null,null,null)
B.c7s=w([B.ftR,D.aW,B.eou],x.p)
B.dOJ=new C.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.c7s,null)
B.dga={icon:0,avatar:1}
B.dQO=new C.c0(B.dga,2,x.M)
B.dfl={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dQR=new C.c0(B.dfl,14,x.M)
B.dhr={http:0,https:1,mailto:2,tel:3}
B.dQS=new C.c0(B.dhr,4,x.M)
B.dfW={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.A7=new C.c0(B.dfW,8,x.M)
B.de3={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dQV=new C.c0(B.de3,4,x.M)
B.dgb={id:0,component:1}
B.dR2=new C.c0(B.dgb,2,x.M)
B.dg9={functionCallId:0,value:1,error:2}
B.dR7=new C.c0(B.dg9,3,x.M)
B.ddV={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dRb=new C.c0(B.ddV,3,x.M)
B.dht={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dRd=new C.c0(B.dht,6,x.M)
B.dfi={surfaceId:0,path:1,value:2}
B.dRe=new C.c0(B.dfi,3,x.M)
B.dh1={surfaceId:0,components:1}
B.dRh=new C.c0(B.dh1,2,x.M)
B.dea={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.HZ=new C.c0(B.dea,19,x.M)
B.dfE={surfaceId:0,functionCallId:1,callFunction:2}
B.dRm=new C.c0(B.dfE,3,x.M)
B.dfQ={code:0,message:1}
B.dRo=new C.c0(B.dfQ,2,x.M)
B.dgz={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dRq=new C.c0(B.dgz,14,x.M)
B.dRr=new C.i7([B.tE,B.Kc],C.G("i7<kl>"))
B.dgm={allOf:0,properties:1,required:2,description:3}
B.dRs=new C.c0(B.dgm,4,x.M)
B.deO={"@call":0,catalogId:1,args:2}
B.au4=new C.c0(B.deO,3,x.M)
B.dg0={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dRu=new C.c0(B.dg0,5,x.M)
B.de5={"@path":0,"@call":1}
B.I_=new C.c0(B.de5,2,x.M)
B.dRA=new C.c0(B.ane,1,x.M)
B.dRK=new C.c0(D.cI,0,C.G("c0<T>"))
B.der={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dRM=new C.c0(B.der,7,x.M)
B.dfH={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dRQ=new C.c0(B.dfH,4,x.M)
B.dfq={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dRS=new C.c0(B.dfq,9,x.M)
B.dRW=new C.c0(B.Hf,1,x.M)
B.dgY={const:0,default:1,enum:2,examples:3}
B.dRY=new C.c0(B.dgY,4,x.M)
B.df2={callRendererFunction:0,agentFunctionResponse:1}
B.dRZ=new C.c0(B.df2,2,x.M)
B.de8={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dS2=new C.c0(B.de8,21,x.M)
B.dh0={surfaceId:0}
B.dS6=new C.c0(B.dh0,1,x.M)
B.dS7=new C.i7(["__proto__","constructor","prototype"],C.G("i7<c>"))
B.dfC={theme:0,anyComponent:1,anyFunction:2}
B.aua=new C.c0(B.dfC,3,x.M)
B.dgF={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dSc=new C.c0(B.dgF,4,x.M)
B.dg6={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dSd=new C.c0(B.dg6,9,x.M)
B.deu={theme:0,styles:1,themeSchema:2}
B.dSg=new C.c0(B.deu,3,x.M)
B.deb={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dSj=new C.c0(B.deb,15,x.M)
B.df8={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dSn=new C.c0(B.df8,2,x.M)
B.dg3={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dSp=new C.c0(B.dg3,4,x.M)
B.de_={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dSq=new C.c0(B.de_,4,x.M)
B.dUG=new C.aa(40,null,null,null)
B.bzy=new C.a7(D.cQ,20,D.a5,null,null,null)
B.dUT=new C.aa(44,44,B.bzy,null)
B.dUY=new C.aa(16,16,AW.L9,null)
B.dV8=new C.aa(32,32,Ao.a4O,null)
B.bzc=new C.a7(D.cQ,16,D.ca,null,null,null)
B.dVf=new C.aa(32,32,B.bzc,null)
B.bwq=new C.a7(AP.mo,20,D.a5,null,null,null)
B.dVz=new C.aa(48,48,B.bwq,null)
B.eoA=new C.H("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dWF=new C.eu(B.eoA,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.ekb=new C.H("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dWV=new C.eu(B.ekb,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.avc=new A.afS(0,"None")
B.It=new A.afS(1,"Alphabetic")
B.TY=new A.afS(2,"Numeric")
B.avh=new C.mt("preact-signals")
B.dXB=new C.mt("Intl.locale")
B.dY2=new A.bUa(0,"generateContent")
B.dZK=new C.bn("\u2022 ",null,null,D.a3,null,null,"",null,null,null,null)
B.dZN=new C.bn("",null,null,D.a3,null,null,null,null,null,null,null)
B.e_U=new C.t(!0,D.a4,null,null,null,null,11,D.T,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e2N=new C.t(!0,B.oR,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.awN=new C.t(!0,D.f,null,null,null,null,12,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4g=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,14,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e5Q=new C.t(!0,D.f0,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e63=new C.t(!0,B.oR,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ax8=new C.t(!0,B.oR,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6L=new C.t(!0,D.f0,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8L=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,15,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaq=new C.t(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaE=new C.t(!0,D.bg,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaN=new C.t(!0,D.ca,null,null,null,null,12,null,D.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.edZ=new C.t(!0,D.jk,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egk=new C.H("Aponte para o livro, slide ou caderno",null,AO.e9,D.I,null,null,null,null,null,null,null)
B.ehx=new C.H("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.ehI=new C.H("Alterar Artigo",null,D.q3,null,null,null,null,null,null,null,null)
B.eic=new C.H("Agora n\xe3o",null,U.UZ,null,null,null,null,null,null,null,null)
B.eiH=new C.H("Professor ao vivo por IA",null,B7.IN,D.I,null,null,null,null,null,null,null)
B.eiO=new C.H("Artigos mais estudados:",null,B.ax8,null,null,null,null,null,null,null,null)
B.ekh=new C.H("TXT",null,null,null,null,null,null,null,null,null,null)
B.eaz=new C.t(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.elY=new C.H("Explica\xe7\xe3o salva",null,B.eaz,null,null,null,null,null,null,null,null)
B.eme=new C.H("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.awI,null,null,null,null,null,null,null,null)
B.e4G=new C.t(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.enu=new C.H("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.e4G,null,null,null,null,null,null,null,null)
B.ecA=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.Qf,null,null,null)
B.enP=new C.H("PROFESSOR",null,B.ecA,null,null,null,null,null,null,null,null)
B.e2W=new C.t(!0,D.ca,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eo1=new C.H("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.e2W,null,null,null,null,null,null,null,null)
B.epK=new C.H("Professor Jur\xeddico IA",null,Ah.Jd,D.I,null,null,null,null,null,null,null)
B.ere=new C.H("Conversa pausada",null,U.UZ,D.I,null,null,null,null,null,null,null)
B.e5u=new C.t(!0,D.ca,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.erU=new C.H("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.e5u,D.I,null,null,null,null,null,null,null)
B.erW=new C.H("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.esp=new C.H("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.esx=new C.H("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.fa8=C.cY("JL")
B.fan=C.cY("m0<@>")
B.faB=C.cY("a1H<@>")
B.faI=C.cY("@")
B.fbb=new A.SX("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.azC=new A.SX("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.fbc=new A.SX("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.fbd=new A.SX("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.fbe=new A.SX("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.azD=new A.a1q(!0,!0,!0,!1,null)
B.fwD=new A.a1q(!1,!1,!1,!1,null)
B.fbj=new A.a1q(!0,!0,!0,!0,null)
B.fbr=new A.iC(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wL=new A.iC(!0,null,null,null)
B.fcn=new C.z("professor-nova-conversa",x.Z)
B.ffB=new C.z("professor-leis-busca",x.Z)
B.fh3=new C.z("professor-personagem-central",x.Z)
B.fjL=new C.z("professor-leis-artigo",x.Z)
B.fkb=new C.z("professor-menu-conversas",x.Z)
B.fo=new A.aU0("failed")
B.oq=new A.aU0("pending")
B.fto=new A.a3c(!1,null)
B.ftp=new A.a3c(!0,null)})();(function staticFields(){$.enJ=null
$.enK=null
$.enL=null
$.enM=null
$.e8C=C.vt("_lastQuoRemDigits")
$.e8D=C.vt("_lastQuoRemUsed")
$.ai0=C.vt("_lastRemUsed")
$.e8E=C.vt("_lastRem_nsh")
$.eqq=null
$.ig=0
$.OX=B.avc
$.e6c=C.K(x.N,C.G("aAF"))
$.erV=!1
$.ehM=C.K(x.N,x.r)
$.e71=C.K(x.N,C.G("qm<c?>"))
$.ejo=C.K(x.N,C.G("Qh"))
$.ejp=C.K(x.N,C.G("a4w"))
$.e72=C.K(x.N,C.G("fgK"))
$.eiy=null
$.eix=null
$.eqx=null
$.jX=0
$.kw=0
$.eZD=null
$.lg=0
$.Hp=0
$.dSz=0
$.dUZ=null
$.xA=0
$.b6c=0
$.o_=null
$.dZa=0
$.av7=0
$.esY=0
$.ety=0
$.dUY=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fgZ","vS",()=>A.a1T(0))
w($,"fgX","VC",()=>A.a1T(1))
w($,"fgY","ezl",()=>A.a1T(2))
w($,"fgV","ee_",()=>$.VC().nc(0))
w($,"fgT","edZ",()=>A.a1T(1e4))
v($,"fgW","ezk",()=>C.V("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"fgU","ezj",()=>C.aE6(8))
w($,"flC","eC7",()=>C.V("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"fl5","avO",()=>C.V("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"fi5","eA5",()=>C.V("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"fjg","e4h",()=>C.V("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"fkK","e4n",()=>C.V("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"fjM","eet",()=>C.V("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"fi6","eA6",()=>C.V("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"fiO","eAA",()=>C.V('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"flB","e4u",()=>C.V("^`*$",!0,!1,!1,!1))
w($,"fin","avL",()=>C.V("^`+|`+$",!0,!1,!1,!1))
w($,"fho","ezz",()=>C.V("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"fjI","eBb",()=>C.V("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"fjQ","eev",()=>C.ls("partialResults"))
w($,"fkL","eBP",()=>C.ls("CatalogConfig.transformedCatalog"))
w($,"fhS","ezV",()=>C.V("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"fiJ","eAv",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fiF","eAr",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"fih","eAe",()=>C.V(y.F,!0,!1,!1,!1))
w($,"fio","eAh",()=>C.V("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"fie","eAd",()=>C.V("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"fkH","eBM",()=>C.V("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"fkV","eBX",()=>C.V("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"fcp","edo",()=>{var u=J.v(A.b6O(B.bS),"$defs")
u.toString
return x.G.a(u)})
w($,"fco","b7G",()=>C.ls("read schemas"))
w($,"fcn","Ai",()=>C.ls("inlined catalogDefRef nodes"))
w($,"fcN","a5x",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"fcM","exi",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fjH","eBa",()=>C.V(y.F,!0,!1,!1,!1))
w($,"fkW","eBY",()=>C.V("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"fjt","eB_",()=>C.h3("a2ui.EventNotifier"))
w($,"fik","eef",()=>A.a4K(B.ce9))
w($,"fjC","eB6",()=>A.dOv($.eef()))
w($,"fkU","eeG",()=>A.a4K(B.cfV))
w($,"fjE","eB8",()=>A.dOv($.eeG()))
w($,"fkz","eeA",()=>A.a4K(B.cia))
w($,"fjD","eB7",()=>A.dOv($.eeA()))
w($,"fim","eAg",()=>A.a4K(B.cmx))
w($,"fi1","eeb",()=>C.a6(["d",$.eef(),"D",$.eB6(),"w",$.eeG(),"W",$.eB8(),"s",$.eeA(),"S",$.eB7()],x.N,C.G("N<h0>")))
w($,"fia","eAa",()=>C.uS(null,null,x.N,C.G("adD")))
w($,"fk7","eBr",()=>C.V("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"fjL","eBe",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fkN","eBR",()=>C.V("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"feQ","eyl",()=>C.V("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"feP","eyk",()=>C.V("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"fjr","eeq",()=>C.h3("a2ui_core.resolution"))
w($,"fcL","exh",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fkB","eeC",()=>C.ls(null))
w($,"fk2","eBm",()=>C.ls(null))
w($,"fhR","ezU",()=>C.ls(null))
w($,"fkA","eeB",()=>C.ls("a2ui.stringNumericArgs"))
w($,"fjs","eAY",()=>C.h3("a2ui_core.resolution"))
w($,"fkd","eBu",()=>C.V("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"fjR","eew",()=>C.V("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"fkR","eBU",()=>C.ls(null))
w($,"fk1","eBl",()=>C.V("^@([^@]|$)",!0,!1,!1,!1))
w($,"ff8","eys",()=>C.V('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"fc8","edm",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.eDH(t,C.a([A.uG(u,A.ju(B.d7j),u,"Checks that the value is not null, undefined, or empty.","required",u,B.qm),A.uG(u,A.ju(B.d7l),u,"Checks that the value matches a regular expression string.","regex",u,B.qm),A.uG(u,A.ju(B.d5W),u,"Checks string or array length constraints.","length",u,B.qm),A.uG(u,A.ju(B.d5X),u,"Checks numeric range constraints.","numeric",u,B.qm),A.uG(u,A.ju(B.amI),u,"Checks that the value is a valid email address.","email",u,B.qm),A.uG(u,A.ju(B.amI),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tF),A.uG(u,A.ju(B.d7p),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tF),A.uG(u,A.ju(B.d7i),u,"Formats a number as a currency string.","formatCurrency",u,B.tF),A.uG(u,A.ju(B.d7o),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tF),A.uG(u,A.ju(B.d7n),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tF),A.uG(u,A.ju(B.d7k),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.ov),A.uG(u,A.ju(B.amJ),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.Bs),A.uG(u,A.ju(B.amJ),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.Bs),A.uG(u,A.ju(B.d7m),u,"Performs a logical NOT operation on a boolean value.","not",u,B.Bs)],C.G("o<lW>")),A.f0Y("en-US",u))
return A.eg6(C.a([A.oS(u,u,"Text",A.ju(B.d1y)),A.oS(u,u,"Image",A.ju(B.d1u)),A.oS(u,u,"Icon",A.ju(B.d1v)),A.oS(u,u,"Video",A.ju(B.d1E)),A.oS(u,u,"AudioPlayer",A.ju(B.d1q)),A.oS(u,u,"Row",A.ju(B.d7A)),A.oS(u,u,"Column",A.ju(B.d7z)),A.oS(u,u,"List",A.ju(B.d1x)),A.oS(u,u,"Card",A.ju(B.d1H)),A.oS(u,u,"Tabs",A.ju(B.d1w)),A.oS(u,u,"Modal",A.ju(B.d1B)),A.oS(u,u,"Divider",A.ju(B.d1G)),A.oS(u,u,"Button",A.ju(B.d4W)),A.oS(u,u,"TextField",A.ju(B.d4Y)),A.oS(u,u,"CheckBox",A.ju(B.d4X)),A.oS(u,u,"ChoicePicker",A.ju(B.d8x)),A.oS(u,u,"Slider",A.ju(B.d4V)),A.oS(u,u,"DateTimeInput",A.ju(B.d4U))],C.G("o<lp>")),B.d7T,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bS,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"fc9","ex_",()=>A.a6V("Button",A.f1z()))
w($,"fca","ex0",()=>A.a6V("Card",A.f1J()))
w($,"fcb","ex1",()=>A.a6V("Column",A.f2k()))
w($,"fcc","ex2",()=>A.a6V("Divider",A.f3m()))
w($,"fcd","ex3",()=>A.a6V("Row",A.fa5()))
w($,"fce","ex4",()=>A.a6V("Text",A.faU()))
w($,"fi7","eA7",()=>C.aJB(57345))
w($,"fi0","eA1",()=>C.aJB(57352))
w($,"fix","eAn",()=>C.V("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"fjW","eBh",()=>C.V("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"fjj","eAV",()=>C.V("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"fiH","eAt",()=>C.a([new C.X(C.V("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.X(C.V("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.b5W(57346,57347)),new C.X(C.V("__(.+?)__",!0,!1,!1,!1),A.b5W(57346,57347)),new C.X(C.V("~~(.+?)~~",!0,!1,!1,!1),A.b5W(57350,57351)),new C.X(C.V("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.b5W(57348,57349)),new C.X(C.V("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.b5W(57348,57349))],C.G("o<+(adD,+(c,c)?)>")))
w($,"fjk","eAW",()=>C.V("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"fjV","eBg",()=>C.V("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"fjw","eB2",()=>C.V("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"fiA","eAp",()=>$.vS())
w($,"fiB","e4e",()=>A.enG(10))
w($,"fcP","exk",()=>C.V("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"fcQ","edq",()=>A.eFG(A.enG(0),0))
w($,"fkP","eBS",()=>D.R.un(D.aZ,C.G("N<p>")))
v($,"flA","eeN",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a6(["af",A.cB(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cB(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cB(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cB(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cB("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cB(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cB(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cB(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cB(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cB(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cB("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cB(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cB(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cB(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cB(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cB(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cB(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cB(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cB(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cB(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cB(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cB(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cB(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cB(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cB(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cB(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cB(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cB(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cB(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cB(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cB(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cB(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cB(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cB(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cB(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cB(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cB(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cB(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cB(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cB(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cB("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cB(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cB(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cB(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cB(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cB(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cB(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cB(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cB(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cB(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cB(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cB(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cB(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cB(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cB(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cB(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cB(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cB(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cB(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cB(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cB(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cB(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cB(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cB(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cB(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cB(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cB("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cB(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cB(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cB(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cB(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cB("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cB(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cB(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cB(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cB(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cB(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cB(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cB(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cB(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cB(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cB(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cB(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cB(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cB("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cB(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cB(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cB(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cB(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cB(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cB(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cB("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cB(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cB(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cB(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cB(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cB(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cB(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cB(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cB(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cB(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cB(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cB(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cB(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cB(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cB(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cB(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cB(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cB(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cB(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cB(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cB(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cB(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cB(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cB(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cB(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cB(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cB(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cB(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.G("Z9"))})
w($,"flb","eBZ",()=>C.a6(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"fkX","eeH",()=>48)
w($,"flL","eCb",()=>{var u=x.N
return C.a6(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"ff3","e41",()=>C.a5k(2,52))
w($,"ff2","eyo",()=>D.k.eu(C.a5f($.e41())/C.a5f(10)))
w($,"fjl","eep",()=>C.a5f(10))
w($,"fjm","eAX",()=>C.a5f(10))
w($,"flE","eeO",()=>C.a6(["en_ISO",A.mF(),"af",A.ky(),"am",A.Vw(),"ar",A.ecz(),"ar_DZ",A.ecz(),"ar_EG",A.ecz(),"as",A.Vw(),"az",A.ky(),"be",A.f7n(),"bg",A.ky(),"bm",A.rS(),"bn",A.Vw(),"br",A.f7o(),"bs",A.e1A(),"ca",A.e1B(),"chr",A.ky(),"cs",A.evj(),"cy",A.f7p(),"da",A.f7q(),"de",A.mF(),"de_AT",A.mF(),"de_CH",A.mF(),"el",A.ky(),"en",A.mF(),"en_AU",A.mF(),"en_CA",A.mF(),"en_GB",A.mF(),"en_IE",A.mF(),"en_IN",A.mF(),"en_MY",A.mF(),"en_NZ",A.mF(),"en_SG",A.mF(),"en_US",A.mF(),"en_ZA",A.mF(),"es",A.b7j(),"es_419",A.b7j(),"es_ES",A.b7j(),"es_MX",A.b7j(),"es_US",A.b7j(),"et",A.mF(),"eu",A.ky(),"fa",A.Vw(),"fi",A.mF(),"fil",A.evi(),"fr",A.ecA(),"fr_CA",A.ecA(),"fr_CH",A.ecA(),"fur",A.ky(),"ga",A.f7s(),"gl",A.mF(),"gsw",A.ky(),"gu",A.Vw(),"haw",A.ky(),"he",A.evk(),"hi",A.Vw(),"hr",A.e1A(),"hu",A.ky(),"hy",A.f7r(),"id",A.rS(),"in",A.rS(),"is",A.f7t(),"it",A.e1B(),"it_CH",A.e1B(),"iw",A.evk(),"ja",A.rS(),"ka",A.ky(),"kk",A.ky(),"km",A.rS(),"kn",A.Vw(),"ko",A.rS(),"ky",A.ky(),"ln",A.ecy(),"lo",A.rS(),"lt",A.f7u(),"lv",A.f7v(),"mg",A.ecy(),"mk",A.f7w(),"ml",A.ky(),"mn",A.ky(),"mr",A.ky(),"ms",A.rS(),"mt",A.f7y(),"my",A.rS(),"nb",A.ky(),"ne",A.ky(),"nl",A.mF(),"no",A.ky(),"no_NO",A.ky(),"nyn",A.ky(),"or",A.ky(),"pa",A.ecy(),"pl",A.f7z(),"ps",A.ky(),"pt",A.evl(),"pt_BR",A.evl(),"pt_PT",A.e1B(),"ro",A.f7x(),"ru",A.evm(),"si",A.f7A(),"sk",A.evj(),"sl",A.f7B(),"sq",A.ky(),"sr",A.e1A(),"sr_Latn",A.e1A(),"sv",A.mF(),"sw",A.mF(),"ta",A.ky(),"te",A.ky(),"th",A.rS(),"tl",A.evi(),"tr",A.ky(),"uk",A.evm(),"ur",A.mF(),"uz",A.ky(),"vi",A.rS(),"zh",A.rS(),"zh_CN",A.rS(),"zh_HK",A.rS(),"zh_TW",A.rS(),"zu",A.Vw(),"default",A.rS()],x.N,C.G("yJ()")))
w($,"flk","eC2",()=>C.a6(["date-time",new A.dYv(),"date",A.f4a(),"time",A.f4b(),"email",A.f3q(),"ipv4",new A.dYw(),"ipv6",new A.dYx()],x.N,C.G("C(c)")))
w($,"fld","b84",()=>D.kF.gKX())
w($,"fle","eC0",()=>D.kF.gaVm(D.kF))})()};
(a=>{a["1R2JUlq+Fn7DQSpxXZO6jUCUV8M="]=a.current})($__dart_deferred_initializers__);