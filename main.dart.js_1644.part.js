((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,S,T,F,E,Ag,Ah,O,M,Ai,Aj,U,Ak,Al,Am,An,Ao,Ap,Aq,Ar,As,At,A_,P,Au,Av,Aw,K,L,Ax,A0,A1,V,G,N,Q,A2,A={
eUo(d,e){var w,v,u=$.w1(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aY(0,$.egv()).ak(0,A.a2_(w))
w=0
s=0}}if(e)return u.nc(0)
return u},
eqk(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
eUp(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.k.eu(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.eqk(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.eqk(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.w1()
p=A.u0(n,m)
return new A.nh(p===0?!1:f,m,p)},
eUr(d,e){var w,v,u,t,s
if(d==="")return null
w=$.eCq().bq(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.eUo(t,u)
if(s!=null)return A.eUp(s,2,u)
return null},
u0(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
eb6(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
eqj(d){var w
if(d===0)return $.w1()
if(d===1)return $.VI()
if(d===2)return $.eCr()
if(Math.abs(d)<4294967296)return A.a2_(D.m.ab(d))
w=A.eUl(d)
return w},
a2_(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.u0(4,w)
return new A.nh(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.u0(1,w)
return new A.nh(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.ig(d,16)
v=A.u0(2,w)
return new A.nh(v===0?!1:s,w,v)}v=D.m.ag(D.m.gE8(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ag(d,65536)}v=A.u0(v,w)
return new A.nh(v===0?!1:s,w,v)},
eUl(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d3("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.w1()
w=$.eCp()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bt(w)
w[u]=0}v=J.o7(D.bn.gcT(w))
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
q=new A.nh(!1,r,4)
if(s<0)p=q.Z9(0,-s)
else p=s>0?q.p6(0,s):q
return p},
eb7(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bt(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bt(g)
g[w]=0}return e+f},
eqq(d,e,f,g){var w,v,u,t,s,r=D.m.ag(f,16),q=D.m.a3(f,16),p=16-q,o=D.m.p6(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a5s(t,p)
v&2&&C.bt(g)
g[w+r+1]=(s|u)>>>0
u=D.m.p6(t&o,q)}v&2&&C.bt(g)
g[r]=u},
eql(d,e,f,g){var w,v,u,t,s=D.m.ag(f,16)
if(D.m.a3(f,16)===0)return A.eb7(d,e,s,g)
w=e+s+1
A.eqq(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bt(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
eUq(d,e,f,g){var w,v,u,t,s=D.m.ag(f,16),r=D.m.a3(f,16),q=16-r,p=D.m.p6(1,r)-1,o=D.m.a5s(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.p6(u&p,q)
w&2&&C.bt(g)
g[v]=(t|o)>>>0
o=D.m.a5s(u,r)}w&2&&C.bt(g)
g[n]=o},
c57(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
eUm(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bt(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bt(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bt(h)
h[e]=v},
aNi(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bt(h)
h[u]=v&65535
v=0-(D.m.ig(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bt(h)
h[u]=v&65535
v=0-(D.m.ig(v,16)&1)}},
eqr(d,e,f,g,h,i){var w,v,u,t,s,r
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
eUn(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.hF((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
eK0(d,e){var w,v,u=C.J(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.n(0,v.b,v)}return u},
fah(d){var w=D.b.p(d),v=C.be(w,null)
if(v==null)v=C.vh(w)
if(v!=null)return v
throw C.y(C.eM(d,null,null))},
nh:function nh(d,e,f){this.a=d
this.b=e
this.c=f},
c58:function c58(){},
c59:function c59(){},
c5a:function c5a(d,e){this.a=d
this.b=e},
c5b:function c5b(d){this.a=d},
eKa(d,e){var w=C.pw()
return d.asE(null).a9q(new A.blF(e,w))},
blF:function blF(d,e){this.a=d
this.b=e},
bsD:function bsD(){},
bsC:function bsC(){},
evG(d,e){var w=A.edZ(e)
if(w.length!==0)d.push(new A.GB(w))},
feN(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.awf()
if(!e.b.test(f))return g
e=$.eh1().hg(0,f)
w=C.I(e,C.M(e).i("N.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcX(u)
t=new A.Wr(e,e).qk(f).a
if(t==null)continue
s=D.b.Z(f,u.gcX(u),t)
e=$.eDf()
r=C.h2(s,e,"",0)
e=$.eh1()
if(e.b.test(r))continue
e=D.b.p(r)
q=$.e6K()
e=C.h2(e,q,"",0)
p=$.e6Q()
o=D.b.p(C.h2(e,p,"",0))
e=$.e6X().b
n=e.test(o)?"":o
m=$.awc()
l=D.b.p(C.a4(n,m,""))
if(l.length===0)continue
n=D.b.p(D.b.Z(f,0,u.gdS(u)))
q=C.h2(n,q,"",0)
o=D.b.p(C.h2(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.GB(o))
d.push(new A.Kf(l,!0))
e=$.awf()
if(t<0||t>f.length)C.ay(C.fO(t,0,f.length,g,g))
e=e.a1w(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcX(e)
if(new A.Wr(i,i).qk(f).a==null)break
j+=2}h=C.eV($.eDK().E0(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.Wr(e,e).qk(f).a
if(t==null)return g
q=A.edZ(D.b.Z(f,e,t))
p=$.awc()
l=D.b.p(C.a4(q,p,""))
if(l.length===0)return g
A.evG(d,D.b.Z(f,0,e))
d.push(new A.Kf(l,!0))
return a1+$.awf().x0(0,f,t).gcX(0)},
edZ(d){var w=D.b.p(D.b.cF(D.b.cF(D.b.p(d),$.e6K(),""),$.e6Q(),"")),v=$.e6X()
return v.b.test(w)?"":w},
a7c:function a7c(d){this.a=d},
Wr:function Wr(d,e){this.a=d
this.b=e
this.c=!1},
biA:function biA(){},
biz:function biz(d,e,f){this.a=d
this.b=e
this.c=f},
fbu(d){var w,v,u
try{v=A.erz(d,null).aUd(0)
return v}catch(u){if(x.lW.b(C.a2(u))){v=C.a4(d,"\u201c",'"')
v=C.a4(v,"\u201d",'"')
v=C.a4(v,"\u2018","'")
w=C.a4(v,"\u2019","'")
if(J.E(w,d))throw u
return A.erz(w,null).aUd(0)}else throw u}},
erz(d,e){return new A.cKV(d,e,d.length)},
f0s(d){return D.b.ad(d,"0")>=0&&D.b.ad(d,"9")<=0},
dMF:function dMF(){},
cKV:function cKV(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cKX:function cKX(d,e){this.a=d
this.b=e},
cKW:function cKW(d,e,f){this.a=d
this.b=e
this.c=f},
cKY:function cKY(d,e,f){this.a=d
this.b=e
this.c=f},
bxY:function bxY(d){this.a=d},
biB:function biB(d){this.a=d
this.d=$},
f2w(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a5(w,"\n\n")},
f_f(d){var w,v,u,t,s,r,q="createSurface",p=d.aJ()
if(d instanceof A.q1&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.c9(p,v,u)
s=C.J(v,u)
for(v=J.cK(w,v,u),v=v.gc3(v),v=v.gT(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.n(0,r,u.b)}t.n(0,q,s)
return t}}return p},
dQq(d){var w,v,u,t=C.ar(x.N)
if(x.f.b(d))for(w=J.dr(d),w=w.gT(w);w.t();){v=w.gC(w)
u=J.E(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.bl(v))}else t.v(0,A.dQq(v))}else if(x.j.b(d))for(w=J.af(d);w.t();)t.v(0,A.dQq(w.gC(w)))
return t},
f28(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=C.wD(null,r)
p.v(0,e)
for(w=J.Q(d);!p.gae(0);){v=p.uO()
if(w.W(d,v)&&q.E(0,v))for(u=A.dQq(w.h(d,v)),t=C.M(u),s=new C.qK(u,u.r,t.i("qK<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.R(u,"#/$defs/"))p.j3(0,D.b.az(u,8))}}r=C.J(r,x.X)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.n(0,t,u.b)}return r},
f1Y(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.t(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.ar(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.L)(e),++t)for(s=A.dQq(e[t]),r=C.M(s),q=new C.qK(s,s.r,r.i("qK<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.df(s,"common_types.json#/$defs/",0)||D.b.R(s,p))v.E(0,D.c.gam(s.split(p)))}u=x.X
s=C.c9(d,w,u)
s.n(0,"$defs",A.f28(J.cK(o,w,u),v))
return s},
biC:function biC(d,e,f){this.a=d
this.b=e
this.c=f},
blU:function blU(){},
bBN:function bBN(){},
bBP:function bBP(d,e,f){this.a=d
this.b=e
this.c=f},
bBO:function bBO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRi:function bRi(){},
Fh:function Fh(){},
R4:function R4(){},
GB:function GB(d){this.a=d},
Kf:function Kf(d,e){this.a=d
this.b=e},
a60:function a60(d){this.a=d},
It:function It(d){this.a=d},
beR:function beR(){},
b8A:function b8A(d,e){this.a=d
this.c=e},
b8B:function b8B(){},
b8C:function b8C(d){this.a=d},
b8D:function b8D(d,e){this.a=d
this.b=e},
b8J:function b8J(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
evT(d){var w,v,u,t=d.gu_(),s=A.f2r(t,t),r=C.a([d.au3()],x.s),q=C.ar(x.N)
if(s){r.push(d.au4())
q.E(0,d.au5())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.Y4(u))
q.E(0,d.Y5(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a5(0,"\n\n"))
return new C.X(r,new A.dWH(),x.cF).a5(0,"\n\n")},
f2r(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bFl:function bFl(){},
dWH:function dWH(){},
fbN(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eYW(d),k=x.s,j=C.a([],k)
for(w=new C.bu(l,C.M(l).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c85(s)
if(r==null)continue
q=A.eYn(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.af(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gcb(0).e3(0,new A.e4v(),x.N).a5(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cQ("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aO,m,m,m))}throw C.y(A.l2("The renderer supports none of the catalogs registered with this agent. "+D.c.a5(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eYW(d){var w,v,u,t,s,r,q,p,o=new A.dPV(),n=new A.dPU(),m=C.a([],x.mu),l=new C.ab(d,o,C.a5(d).i("ab<1,km>")).dn(0)
l=C.I(l,C.M(l).c)
D.c.er(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.L)(l),++v){u=l[v]
if(!D.c.aO(m,new A.dPT(n,u)))m.push(u)}l=C.J(x.e,x.ew)
for(w=x.av,t=new C.e0(m,w),t=new C.b8(t,t.gD(0),w.i("b8<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.n(0,r,q)}return l},
eYn(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pY(t.gCe())
s.toString
v.a(s)
A.feX(s,t.a,t.f)}w=x.a4
v=C.J(x.N,w)
for(s=J.af(d);s.t();){r=s.gC(s)
v.n(0,r.a.a,r)}s=C.a([],x.Q)
w=C.ar(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.L)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.cc(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gciC())}return s},
e4v:function e4v(){},
dPV:function dPV(){},
dPU:function dPU(){},
dPT:function dPT(d,e){this.a=d
this.b=e},
avg(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.l2("No catalog states a protocol version.",r,r,q,r,r))
w=C.ar(x.e)
for(v=0;v<d.length;d.length===p||(0,C.L)(d),++v){u=d[v]
w.E(0,u.f)}t=C.I(w,w.$ti.c)
D.c.er(t)
s=D.c.gM(t)
if(!D.c.cH(t,new A.dZd(s)))throw C.y(A.l2("The catalogs target different protocol versions: "+C.n(D.c.e3(t,new A.dZe(),x.N).by(0))+".",r,r,q,r,r))
return s},
f5x(d){var w,v,u,t=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.l2("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
f_s(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.L)(e),++s){r=e[s]
if(u.b(t)&&J.eT(t,r))t=J.t(t,r)
else{if(v.b(t)){q=$.eD3()
q=q.b.test(r)}else q=!1
if(q){p=C.be(r,null)
if(p==null||p<0||p>=J.al(t))return null
t=J.t(t,p)}else return null}}return t},
f0G(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.R(e,"#/"))return!1
w=x.s
v=C.a(D.b.az(e,2).split("/"),w)
if(D.c.aO(v,$.eDF().gc9n()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.L)(v),++t){s=v[t]
r=C.a4(s,"~1","/")
w.push(C.a4(r,"~0","~"))}if(x.f.b(A.f_s(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
f0t(d){var w,v=J.Q(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aO(B.cvd,v.gjE(d))},
f0H(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dTW.k(0,f))return!0
return d===e&&f==="theme"&&A.f0t(g)},
f_6(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kB(J.i5(d)),v=C.a5(w).i("e0<1>"),w=new C.e0(w,v),w=new C.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.W(u==null?v.a(u):u,!1))}return}for(w=J.dr(d),w=w.by(w),v=C.a5(w).i("e0<1>"),w=new C.e0(w,v),w=new C.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dU1.k(0,s)){t=t.b
g.push(new C.W(t,A.f0H(d,e,s,t)))}}},
feX(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ad(0,B.bS),l=m>=0?B.dU6:B.dSX,k=C.a([new C.W(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.b8u(u),q=r.$ti,r=new C.b8(r,r.gD(0),q.i("b8<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.W(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.t(u,"$ref")
if(typeof o=="string"&&D.b.R(o,"#")&&!A.f0G(d,o,l))throw C.y(A.l2("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.f_6(u,d,t,k)}},
dZd:function dZd(d){this.a=d},
dZe:function dZe(){},
enl(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fM(d,x.e_),q=C.ko(D.cz,t,t)
if(d.length===0)C.ay(A.l2("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.avg(d)
s=new A.aen(r,w,e,q,!1,u,C.ar(t),C.ar(t),C.J(t,x.C),C.J(t,x.gd),s,new C.vH(x.b0))
u=A.eML(r,w,B.azW,x.mc)
s.e=u
return s},
ePv(d,e){var w,v,u="@catalogId",t="catalogId",s=J.Q(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.E(r,e.b))return!0
if(!s.W(d,u)&&s.W(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.E(v,e.c)},
ec9(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a2(u)
if(v instanceof A.mg)throw u
else if(v instanceof A.ih){w=v
throw C.y(A.cQ(w.a,w,"VALIDATION_FAILED",B.aO,null,null,null))}else throw u}},
evz(d){var w
try{d.$0()}catch(w){}},
dUL(d){var w,v,u,t
A:{w=d instanceof A.q1
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.CR){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Mo){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.B8){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
et4(d){var w,v,u,t
A:{w=d instanceof A.CR
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.q1
if(w)v=d.f
if(w){t=v==null?B.FX:v
break A}t=B.FX
break A}return t},
et1(d){var w,v,u,t,s=C.ar(x.N)
for(w=A.et4(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u){t=J.t(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
f2U(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.bQ(e,f,null,C.a5(e).c),v=w.$ti,w=new C.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dUL(u)!==d)continue
if(s.length!==0)t=u instanceof A.q1||u instanceof A.B8
else t=!1
if(t)break
s.push(u)}return s},
eZt(d){var w,v,u,t,s,r,q,p,o=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v)for(u=A.et4(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.L)(u),++s){r=u[s]
q=J.dg(r)
if(!q.W(r,"@catalogId")&&!q.W(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
f1R(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a4(t,"~1","/")
r.push(C.a4(s,"~0","~"))}}return r},
evw(d){return d.length===0?"/":"/"+new C.ab(d,new A.dUU(),C.a5(d).i("ab<1,c>")).a5(0,"/")},
eZh(d,e){var w,v
if(x.j.b(d)){w=$.eDB()
if(!w.b.test(e))return D.HR
v=C.be(e,null)
if(v==null||v>=J.al(d))return D.HR
return new C.W(!0,J.t(d,v))}if(x.G.b(d)&&J.eT(d,e))return new C.W(!0,J.t(d,e))
return D.HR},
f1m(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.dg(d),v=J.DB(w.gcb(d),f),v=v.gT(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.L)(r),++t){s=r[t]
w.n(d,s,w.H(d,s))}},
a4L(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.Au(J.ig(d),new A.dQW())
u=d}else{u=null
v=!1}if(v){w=C.J(x.N,x.z)
for(v=J.dr(u),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),A.a4L(t.b))}break A}if(w){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
w.n(0,t.a,A.a4L(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.a4L(v.gC(v)))
break A}w=d
break A}return w},
eu4(d){var w
if(x.f.b(d)){w=J.Q(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
evi(d,e){return new C.jz(A.f2P(d,e),x.E)},
f2P(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$evi(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dr(w),r=r.gT(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.vk?6:7
break
case 6:u=8
return f.w8(A.evk(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
evh(d){return new C.jz(A.f2O(d),x.E)},
f2O(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$evh(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.eu4(w)||!x.j.b(w)){v=1
break}s=J.af(w)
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
evj(d,e,f){return new C.jz(A.f2Q(d,e,f),x.E)},
f2Q(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$evj(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.eu4(w)||!x.j.b(w)){t=1
break}q=J.af(w),p=x.f
case 3:if(!q.t()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.Q(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.w8(A.evi(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
evk(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.x4){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.t
break A}v=e instanceof A.wE
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.t
break A}if(v)w=!1===u
else w=!1
if(w){w=A.evh(d)
break A}t=e instanceof A.EO
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.evj(d,r,s)
break A}w=p}return w},
evg(d,e){return new C.jz(A.f2N(d,e),x.E)},
f2N(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$evg(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.rL(v.c)}catch(k){if(C.a2(k) instanceof A.ih){u=1
break}else throw k}q=l.gasK().aUW(v.b)
p=J.Q(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.bu(o,C.M(o).i("bu<1,2>")).gT(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.vk?5:6
break
case 5:u=7
return f.w8(A.evk(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
et6(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.iR(d,A.eyF())
break A}v=x.f.b(d)
if(v)u=J.eT(d,"@path")
else u=!1
if(u)break A
if(v)u=J.E(J.t(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.iR(J.i5(d),A.eyF())
break A}break A}return w},
eZf(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.e77(d.x)
if((n==null?e:n).ad(0,B.bS)<0)return
w=C.ar(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.et6(s.e))throw C.y(A.cQ("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aO,o,o,o))
r=A.evg(d,s)
q=C.I(r,r.$ti.i("N.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
aen:function aen(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bJu:function bJu(d,e,f){this.a=d
this.b=e
this.c=f},
bJv:function bJv(d,e){this.a=d
this.b=e},
bJw:function bJw(d){this.a=d},
bJ8:function bJ8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJ9:function bJ9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJp:function bJp(d,e){this.a=d
this.b=e},
bJq:function bJq(d,e){this.a=d
this.b=e},
bJr:function bJr(d,e){this.a=d
this.b=e},
bJs:function bJs(d,e){this.a=d
this.b=e},
bJk:function bJk(d,e){this.a=d
this.b=e},
bJl:function bJl(d,e){this.a=d
this.b=e},
bJm:function bJm(d,e){this.a=d
this.b=e},
bJn:function bJn(d,e){this.a=d
this.b=e},
bJi:function bJi(d,e,f){this.a=d
this.b=e
this.c=f},
bJj:function bJj(d,e,f){this.a=d
this.b=e
this.c=f},
bJo:function bJo(d,e){this.a=d
this.b=e},
bJt:function bJt(d,e){this.a=d
this.b=e},
bJe:function bJe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bJd:function bJd(){},
bJf:function bJf(d,e,f){this.a=d
this.b=e
this.c=f},
bJg:function bJg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bJh:function bJh(d,e,f){this.a=d
this.b=e
this.c=f},
bJa:function bJa(d){this.a=d},
bJb:function bJb(){},
bJ7:function bJ7(d){this.a=d},
bJc:function bJc(){},
aOG:function aOG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dUU:function dUU(){},
dQW:function dQW(){},
e1i(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
f98(d){return A.ee0(d)},
NK(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hI(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.f1D(d)
break A}w=0/0
break A}return w},
f1D(d){var w=D.b.p(d),v=$.eDo()
if(!v.b.test(w))return 0/0
v=C.vh(w)
return v==null?0/0:v},
xO(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.f1v(d)
if(x.f.b(d)||x.j.b(d))return D.R.bn(A.edc(d),new A.dZm())
return J.a0(d)},
f1v(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.q(D.k.ab(d))
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w},
edc(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bF(v)
break A}if(x.f.b(d)){w=C.J(x.N,x.X)
for(u=J.dr(d),u=u.gT(u);u.t();){t=u.gC(u)
w.n(0,J.a0(t.a),A.edc(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.af(d);u.t();)w.push(A.edc(u.gC(u)))
break A}w=d
break A}return w},
ff0(d,e){var w=null,v="Value does not match required pattern.",u=A.f5K(A.xO(e)),t=A.xO(d)
if(new C.tI(t).gD(0)>4096)return new A.iF(!1,v,w,w)
return u.b.test(t)?B.wL:new A.iF(!1,v,w,w)},
feY(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.al(d)
break A}w=0
break A}v=A.NK(e)
u=A.NK(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.iF(!1,"Minimum length is "+A.xO(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.iF(!1,"Maximum length is "+A.xO(u)+".",t,t)
return B.wL},
feZ(d,e,f){var w,v,u=null,t=A.NK(d)
if(!isFinite(t))return new A.iF(!1,"Value must be a valid number.",u,u)
w=A.NK(e)
v=A.NK(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.iF(!1,"Minimum value is "+A.xO(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.iF(!1,"Maximum value is "+A.xO(v)+".",u,u)
return B.wL},
eul(d,e){var w=null
if(x.j.b(e)&&J.al(e)>=2)return e
throw C.y(A.jl(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
f7w(d,e){var w,v,u,t,s,r,q,p=new A.blV().asb(0,A.xO(d))
if(!D.c.aO(p,new A.e_V()))return new C.ab(p,A.f7L(),C.a5(p).i("ab<1,c>")).hz(0)
w=x.N
v=A.a8B(e.a,e.b,e.x,new A.ai1(256,null,C.J(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.L)(p),++r){q=p[r]
if(s.b(q))u.push(v.a4R(v.U2(q),0))
else u.push(q)}return A.Ad(new A.e_W(u),w)},
fap(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.p(d).length===0)return t
w=C.jX(D.b.p(d))
if(w==null)throw C.y(A.jl("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gex().toLowerCase()
if(!B.dSY.k(0,v))throw C.y(A.jl(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.jl("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
f4e(d,e,f,g,h,i,j){var w=new A.dX8(j),v=new A.dX6()
return C.a7(["required",w.$1(new A.dWX()),"regex",w.$1(new A.dWY()),"length",w.$1(new A.dWZ()),"numeric",w.$1(new A.dX_()),"email",w.$1(new A.dX0()),"formatString",new A.dX1(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dX2(g),"and",new A.dX3(i),"or",new A.dX4(i),"not",new A.dX5(i)],x.N,x.jZ)},
axx:function axx(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dZm:function dZm(){},
e_V:function e_V(){},
e_W:function e_W(d){this.a=d},
e_U:function e_U(){},
dX8:function dX8(d){this.a=d},
dX9:function dX9(d,e){this.a=d
this.b=e},
dX6:function dX6(){},
dX7:function dX7(d){this.a=d},
dWX:function dWX(){},
dWY:function dWY(){},
dWZ:function dWZ(){},
dX_:function dX_(){},
dX0:function dX0(){},
dX1:function dX1(){},
dX2:function dX2(d){this.a=d},
dX3:function dX3(d){this.a=d},
dX4:function dX4(d){this.a=d},
dX5:function dX5(d){this.a=d},
fbO(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.efO(A.edT(d),A.ey3(),new A.e4w())
if(w==null)w=u
return w}catch(v){return u}},
etr(d){var w
if(d==null)return null
w=A.NK(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.K(D.k.ab(w),0,20)},
f7v(d,e,f,g){var w,v,u=A.NK(d)
if(!isFinite(u))return""
w=A.eNt(g)
v=A.etr(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.e1i(f))w.f=w.e=0
return w.F0(u)},
f7t(d,e,f,g,h){var w,v,u,t=A.NK(d)
if(!isFinite(t))return""
w=A.xO(e)
v=A.etr(f)
if(v==null)v=2
u=A.eNu(v,h,w.toUpperCase())
if(g!=null&&!A.e1i(g))u.f=u.e=0
return u.F0(t)},
f1M(d){var w=A.f1I(d)
if(w==null||!A.f_r(d,w.b))return null
return w},
f_r(d,e){var w,v,u,t=$.eF7().bq(d)
if(t==null)return!1
w=new A.dRc(t)
v=!1
if(J.E(w.$1(1),C.d9(e)))if(J.E(w.$1(2),C.d5(e)))if(J.E(w.$1(3),C.dK(e))){u=w.$1(4)
if(u==null)u=C.jU(e)
if(J.E(u,C.jU(e))){u=w.$1(5)
if(u==null)u=C.lx(e)
if(J.E(u,C.lx(e))){w=w.$1(6)
if(w==null)w=C.C8(e)
w=J.E(w,C.C8(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
f1I(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.eu(d)
if(l==null)return m
w=$.eEX().bq(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.e85(C.d9(l),C.d5(l),C.dK(l),C.jU(l),C.lx(l),C.C8(l),C.aGn(l),l.b)
return new C.anx(t,t)}s=l.de()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eS(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eS(v,m,m)}n=q*(p*60+o)}else n=0
return new C.anx(s,s.fu(C.cL(0,0,0,n,0).a))},
f32(d){var w=new A.dUT()
return C.n(w.$2(C.d9(d),4))+"-"+C.n(w.$1(C.d5(d)))+"-"+C.n(w.$1(C.dK(d)))+"T"+C.n(w.$1(C.jU(d)))+":"+C.n(w.$1(C.lx(d)))+":"+C.n(w.$1(C.C8(d)))+"."+C.n(w.$2(C.aGn(d),3))+"Z"},
f7u(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.e1i(d))return""
w=A.f1M(A.xO(d))
if(w==null)return""
v=A.e1i(f)?A.xO(f):""
if(v==="ISO")return A.f32(w.a)
u=w.b
t=$.etf
if(t==null)t=$.etf=C.a7(["en_ISO",A.cA(B.dk,B.cpp,B.chk,B.jH,B.fz,0,3,D.ej,"en_ISO",B.bt,D.dm,B.kT,D.my,B.dl,B.eN,D.ej,B.bt,D.dm,D.my,B.eN,B.eM,B.cCv,B.eM,B.b_,o),"af",A.cA(B.cmd,B.cyG,B.cp,B.cb2,B.cnE,6,5,B.afV,"af",B.bt,B.aaf,B.cnt,B.a7q,B.lz,B.afk,B.afV,B.bt,B.aaf,B.a7q,B.afk,B.abr,B.c8,B.abr,B.b_,o),"am",A.cA(B.cnV,B.FP,B.cp,B.c6A,B.cDH,6,5,B.ae5,"am",B.aeq,B.a6Q,B.cbr,B.a92,B.ckn,B.aeu,B.ae5,B.aeq,B.a6Q,B.a92,B.aeu,B.a6E,B.jG,B.a6E,B.b_,o),"ar",A.cA(B.Qh,B.QA,B.Qe,B.Qb,B.Qs,5,4,B.pH,"ar",B.Gj,B.vj,B.vg,B.pH,B.vg,B.kR,B.pH,B.Gj,B.vj,B.pH,B.kR,B.kR,B.jG,B.kR,B.z7,o),"ar_DZ",A.cA(B.Qh,B.QA,B.Qe,B.Qb,B.Qs,5,4,B.Gl,"ar_DZ",B.acK,B.vj,B.vg,B.Gl,B.vg,B.kR,B.Gl,B.acK,B.vj,B.Gl,B.kR,B.kR,B.jG,B.kR,B.z7,o),"ar_EG",A.cA(B.Qh,B.QA,B.Qe,B.Qb,B.Qs,5,4,B.pH,"ar_EG",B.Gj,B.vj,B.vg,B.pH,B.vg,B.kR,B.pH,B.Gj,B.vj,B.pH,B.kR,B.kR,B.jG,B.kR,B.z7,"\u0660"),"as",A.cA(B.cGG,B.cEI,B.cp,B.cwt,B.cFA,6,5,B.a8b,"as",B.a6m,B.abO,B.cZ1,B.acR,B.cT6,B.aaY,B.a8b,B.a6m,B.abO,B.acR,B.aaY,B.acq,B.c8q,B.acq,B.ly,"\u09e6"),"az",A.cA(B.mE,B.cIO,B.cp,B.cSM,B.cWT,0,6,B.a9Q,"az",B.eO,B.aen,B.cti,B.aeJ,B.cmj,B.cdk,B.a9Q,B.eO,B.aen,B.aeJ,B.cXk,B.aer,B.c8,B.aer,B.b_,o),"be",A.cA(B.jF,B.cJM,B.cj,B.cii,B.cjF,0,6,B.cWO,"be",B.agd,B.a7p,B.cmN,B.crC,B.cJ2,B.a8l,B.csY,B.agd,B.a7p,B.cav,B.a8l,B.ac0,B.cl0,B.ac0,B.b_,o),"bg",A.cA(B.jF,B.cat,B.cj,B.cRy,B.cvR,0,3,B.a8O,"bg",B.aej,B.Gp,B.cJt,B.acw,B.ck8,B.GB,B.a8O,B.aej,B.Gp,B.acw,B.GB,B.acp,B.ctM,B.acp,B.b_,o),"bm",A.cA(B.dk,B.cfe,B.cp,B.cda,B.ckI,0,6,B.afS,"bm",B.a9_,B.agN,B.cQD,B.a9U,B.cjp,B.aeb,B.afS,B.a9_,B.agN,B.a9U,B.aeb,B.aa6,B.c8,B.aa6,B.b_,o),"bn",A.cA(B.dk,B.zn,B.cp,B.cED,B.c7G,6,5,B.aeD,"bn",B.ael,B.a8M,B.agC,B.cPs,B.agC,B.a8z,B.aeD,B.ael,B.a8M,B.c9U,B.a8z,B.aek,B.jG,B.aek,B.b_,"\u09e6"),"br",A.cA(B.ccs,B.FP,B.vq,B.crT,B.cFv,0,6,B.aaj,"br",B.a8t,B.a8k,B.caG,B.a9z,B.csg,B.aa2,B.aaj,B.a8t,B.a8k,B.a9z,B.aa2,B.afN,B.c8,B.afN,B.b_,o),"bs",A.cA(B.z9,B.cyx,B.aeM,B.cbV,B.a88,0,6,B.agW,"bs",B.cus,B.a6k,B.cYe,B.aeA,B.cjs,B.Fc,B.agW,B.rs,B.Fx,B.aeA,B.Fc,B.Fz,B.c8,B.Fz,B.b_,o),"ca",A.cA(B.z9,B.ce2,B.vq,B.cIQ,B.cuA,0,3,B.caq,"ca",B.ack,B.Fu,B.cGw,B.c5r,B.cDk,B.Fu,B.cHA,B.ack,B.Fu,B.cen,B.Fu,B.adZ,B.QY,B.adZ,B.b_,o),"chr",A.cA(B.cSQ,B.rH,B.cj,B.c5V,B.fz,0,6,B.a7z,"chr",B.ac3,B.a6u,B.ctl,B.aaC,B.dl,B.ahk,B.a7z,B.ac3,B.a6u,B.aaC,B.ahk,B.ae3,B.jG,B.ae3,B.b_,o),"cs",A.cA(B.cDQ,B.cne,B.cp,B.cic,B.cII,0,3,B.cP1,"cs",B.eO,B.afc,B.cgU,B.ag_,B.dl,B.a6s,B.cc4,B.eO,B.afc,B.ag_,B.a6s,B.ad6,B.c9I,B.ad6,B.b_,o),"cy",A.cA(B.cw7,B.abl,B.aeM,B.cHw,B.ce5,0,3,B.aa5,"cy",B.aei,B.aeS,B.cEe,B.c96,B.cel,B.ct4,B.aa5,B.aei,B.aeS,B.cgP,B.cza,B.a79,B.c8,B.a79,B.b_,o),"da",A.cA(B.mE,B.ceH,B.cp,B.ccb,B.vh,0,3,B.a7o,"da",B.bt,B.mA,B.vm,B.abm,B.ctR,B.a9s,B.a7o,B.bt,B.mA,B.abm,B.a9s,B.pw,B.Gk,B.pw,B.b_,o),"de",A.cA(B.dk,B.FJ,B.cj,B.pC,B.pC,0,3,B.Fh,"de",B.bt,B.pA,B.Gy,B.aeF,B.dl,B.PU,B.Fh,B.bt,B.pA,B.Fp,B.QZ,B.vC,B.c8,B.vC,B.b_,o),"de_AT",A.cA(B.dk,B.FJ,B.cj,B.pC,B.pC,0,3,B.agU,"de_AT",B.bt,B.pA,B.Gy,B.cnP,B.dl,B.PU,B.agU,B.bt,B.pA,B.cak,B.QZ,B.vC,B.c8,B.vC,B.b_,o),"de_CH",A.cA(B.dk,B.FJ,B.cj,B.pC,B.pC,0,3,B.Fh,"de_CH",B.bt,B.pA,B.Gy,B.aeF,B.dl,B.PU,B.Fh,B.bt,B.pA,B.Fp,B.QZ,B.vC,B.c8,B.vC,B.b_,o),"el",A.cA(B.cuw,B.Qf,B.cCm,B.cOc,B.cro,0,3,B.ctY,"el",B.ah5,B.ad2,B.cEm,B.c72,B.cUV,B.a7J,B.cMd,B.ah5,B.ad2,B.cs0,B.a7J,B.a6U,B.io,B.a6U,B.b_,o),"en",A.cA(B.dk,B.rH,B.cj,B.jH,B.fz,6,5,D.ej,"en",B.bt,D.dm,B.kT,D.my,B.dl,B.eN,D.ej,B.bt,D.dm,D.my,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_AU",A.cA(B.jF,B.zw,B.cj,B.jH,B.fz,0,6,D.ej,"en_AU",B.bt,B.csX,B.kT,B.ckv,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_CA",A.cA(B.kQ,B.cnA,B.cj,B.jH,B.fz,6,5,D.ej,"en_CA",B.bt,D.dm,B.kT,D.my,B.dl,B.eN,D.ej,B.bt,D.dm,D.my,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_GB",A.cA(B.jF,B.zd,B.cj,B.jH,B.fz,0,3,D.ej,"en_GB",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.c8,B.eM,B.b_,o),"en_IE",A.cA(B.kQ,B.FP,B.cj,B.jH,B.fz,0,3,D.ej,"en_IE",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.c8,B.eM,B.b_,o),"en_IN",A.cA(B.jF,B.abl,B.cj,B.jH,B.fz,6,5,D.ej,"en_IN",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.io,B.eM,B.ly,o),"en_MY",A.cA(B.jF,B.zd,B.cj,B.jH,B.fz,0,6,D.ej,"en_MY",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_NZ",A.cA(B.jF,B.zd,B.cj,B.jH,B.fz,0,6,D.ej,"en_NZ",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_SG",A.cA(B.jF,B.zw,B.cj,B.jH,B.fz,6,5,D.ej,"en_SG",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_US",A.cA(B.dk,B.rH,B.cj,B.jH,B.fz,6,5,D.ej,"en_US",B.bt,D.dm,B.kT,D.my,B.dl,B.eN,D.ej,B.bt,D.dm,D.my,B.eN,B.eM,B.io,B.eM,B.b_,o),"en_ZA",A.cA(B.jF,B.ch_,B.cj,B.jH,B.fz,6,5,D.ej,"en_ZA",B.bt,D.dm,B.kT,B.iV,B.dl,B.eN,D.ej,B.bt,D.dm,B.iV,B.eN,B.eM,B.c8,B.eM,B.b_,o),"es",A.cA(B.z9,B.Qo,B.cj,B.zu,B.acf,0,3,B.mJ,"es",B.mC,B.Gs,B.a9c,B.pE,B.im,B.mF,B.mJ,B.mC,B.Gs,B.pE,B.mF,B.mH,B.QY,B.mH,B.b_,o),"es_419",A.cA(B.kQ,B.Qo,B.cj,B.zu,B.nX,0,3,B.mJ,"es_419",B.mC,B.il,B.Fs,B.pE,B.im,B.mF,B.mJ,B.mC,B.il,B.pE,B.mF,B.mH,B.io,B.mH,B.b_,o),"es_ES",A.cA(B.z9,B.Qo,B.cj,B.zu,B.acf,0,3,B.mJ,"es_ES",B.mC,B.Gs,B.a9c,B.pE,B.im,B.mF,B.mJ,B.mC,B.Gs,B.pE,B.mF,B.mH,B.QY,B.mH,B.b_,o),"es_MX",A.cA(B.z9,B.cfz,B.cj,B.zu,B.nX,6,5,B.mJ,"es_MX",B.mC,B.il,B.Fs,B.a9T,B.im,B.mF,B.mJ,B.mC,B.il,B.a9T,B.mF,B.mH,B.io,B.mH,B.b_,o),"es_US",A.cA(B.kQ,B.cA9,B.cj,B.zu,B.nX,6,5,B.mJ,"es_US",B.mC,B.il,B.cOK,B.pE,B.im,B.mF,B.mJ,B.mC,B.il,B.pE,B.mF,B.mH,B.io,B.mH,B.b_,o),"et",A.cA(B.dk,B.cAt,B.cp,B.cwR,B.cA7,0,3,B.a8p,"et",B.ab2,B.GL,B.vm,B.aha,B.lz,B.GL,B.a8p,B.ab2,B.GL,B.aha,B.GL,B.a6o,B.c8,B.a6o,B.b_,o),"eu",A.cA(B.cDq,B.c6k,B.cbg,B.cTV,B.ciy,0,3,B.a8h,"eu",B.aaJ,B.ah0,B.cf_,B.a8S,B.cjC,B.a9q,B.a8h,B.aaJ,B.ah0,B.a8S,B.a9q,B.abz,B.abg,B.abz,B.b_,o),"fa",A.cA(B.cCT,B.cNq,B.ci6,B.cbt,B.crr,5,4,B.cmQ,"fa",B.aci,B.a6h,B.cFn,B.Q5,B.cV7,B.FV,B.Q5,B.aci,B.a6h,B.Q5,B.FV,B.FV,B.afq,B.FV,B.c8B,"\u06f0"),"fi",A.cA(B.ceM,B.cT1,B.cp,B.cXY,B.cx_,0,3,B.cim,"fi",B.a6B,B.afi,B.cnw,B.a6W,B.crA,B.a6T,B.cdV,B.a6B,B.afi,B.a6W,B.a6T,B.cAd,B.ch5,B.cLd,B.b_,o),"fil",A.cA(B.jF,B.rH,B.cj,B.jH,B.fz,6,5,B.GM,"fil",B.vp,B.pB,B.a90,B.vp,B.dl,B.pB,B.GM,B.agf,B.pB,B.vp,B.pB,B.FE,B.io,B.FE,B.b_,o),"fr",A.cA(B.dk,B.FP,B.vq,B.QX,B.Qd,0,3,B.vn,"fr",B.bt,B.il,B.R4,B.Fr,B.im,B.vz,B.vn,B.bt,B.il,B.Fr,B.vz,B.vr,B.c8,B.vr,B.b_,o),"fr_CA",A.cA(B.kQ,B.ae7,B.vq,B.QX,B.Qd,6,5,B.vn,"fr_CA",B.bt,B.il,B.R4,B.a8o,B.im,B.vz,B.vn,B.bt,B.il,B.a8o,B.vz,B.vr,B.c8A,B.vr,B.b_,o),"fr_CH",A.cA(B.dk,B.a7E,B.vq,B.QX,B.Qd,0,3,B.vn,"fr_CH",B.bt,B.il,B.R4,B.Fr,B.im,B.vz,B.vn,B.bt,B.il,B.Fr,B.vz,B.vr,B.chD,B.vr,B.b_,o),"fur",A.cA(B.cdG,B.chF,B.cp,B.afJ,B.afJ,0,6,B.a9M,"fur",B.a82,B.il,B.c7I,B.ab1,B.im,B.abS,B.a9M,B.a82,B.il,B.ab1,B.abS,B.ag1,B.c8,B.ag1,B.b_,o),"ga",A.cA(B.cmP,B.Qf,B.cp,B.cNb,B.coo,0,3,B.a9b,"ga",B.ah8,B.agV,B.c8n,B.a8_,B.cog,B.ahc,B.a9b,B.ah8,B.agV,B.a8_,B.ahc,B.afb,B.c8,B.afb,B.b_,o),"gl",A.cA(B.kQ,B.caa,B.cj,B.cmq,B.nX,0,3,B.a71,"gl",B.csR,B.cU0,B.Fs,B.aaa,B.im,B.abX,B.a71,B.cid,B.cn1,B.aaa,B.abX,B.afO,B.c8,B.afO,B.b_,o),"gsw",A.cA(B.caU,B.FJ,B.cp,B.pC,B.pC,0,3,B.ae2,"gsw",B.bt,B.pA,B.Gy,B.Fp,B.dl,B.a7s,B.ae2,B.bt,B.pA,B.Fp,B.a7s,B.aeG,B.c8,B.aeG,B.b_,o),"gu",A.cA(B.dk,B.zn,B.cp,B.cpR,B.ctx,6,5,B.a91,"gu",B.a9u,B.afm,B.ciA,B.af2,B.dl,B.aep,B.a91,B.a9u,B.afm,B.af2,B.aep,B.a8g,B.acr,B.a8g,B.ly,o),"haw",A.cA(B.dk,B.zw,B.cp,B.a8j,B.a8j,6,5,B.a8s,"haw",B.eO,D.dm,B.dl,B.adb,B.dl,B.abC,B.a8s,B.eO,D.dm,B.adb,B.abC,B.agi,B.io,B.agi,B.b_,o),"he",A.cA(B.dk,B.aeX,B.cj,B.a8X,B.aaz,6,5,B.FU,"he",B.eO,B.Fn,B.a7v,B.FC,B.dl,B.Go,B.FU,B.eO,B.Fn,B.FC,B.Go,B.FQ,B.GH,B.FQ,B.z7,o),"hi",A.cA(B.jF,B.zw,B.cj,B.cNt,B.c9v,6,5,B.a7c,"hi",B.aaT,B.FR,B.cHM,B.a9m,B.cGS,B.a8v,B.a7c,B.aaT,B.FR,B.a9m,B.a8v,B.a9r,B.jG,B.a9r,B.ly,o),"hr",A.cA(B.dk,B.cdq,B.cp,B.c8I,B.ct3,0,6,B.cL8,"hr",B.a7w,B.a6k,B.vm,B.afF,B.cU8,B.Fc,B.cGW,B.a7w,B.Fx,B.afF,B.Fc,B.Fz,B.cwc,B.Fz,B.b_,o),"hu",A.cA(B.ciO,B.coT,B.cp,B.cN3,B.ciS,0,3,B.a6t,"hu",B.acn,B.a6y,B.c7X,B.a9P,B.c91,B.ab5,B.a6t,B.acn,B.a6y,B.a9P,B.ab5,B.agG,B.GH,B.agG,B.b_,o),"hy",A.cA(B.cbD,B.cHc,B.cj,B.cmK,B.clX,0,6,B.cee,"hy",B.aaE,B.a8H,B.caz,B.abk,B.cn4,B.abN,B.cEL,B.aaE,B.a8H,B.abk,B.abN,B.a8L,B.c8,B.a8L,B.b_,o),"id",A.cA(B.dk,B.afA,B.cp,B.agS,B.abd,6,5,B.Gr,"id",B.bt,B.Ft,B.ac_,B.Fj,B.lz,B.GF,B.Gr,B.bt,B.Ft,B.Fj,B.GF,B.FL,B.Gk,B.FL,B.b_,o),"in",A.cA(B.dk,B.afA,B.cp,B.agS,B.abd,6,5,B.Gr,"in",B.bt,B.Ft,B.ac_,B.Fj,B.lz,B.GF,B.Gr,B.bt,B.Ft,B.Fj,B.GF,B.FL,B.Gk,B.FL,B.b_,o),"is",A.cA(B.chS,B.cI0,B.cj,B.cnH,B.vh,0,3,B.aeN,"is",B.abf,B.adc,B.cY5,B.ahl,B.cfQ,B.ae6,B.aeN,B.abf,B.adc,B.ahl,B.ae6,B.a9x,B.c8,B.a9x,B.b_,o),"it",A.cA(B.a9G,B.clW,B.rB,B.a8y,B.nX,0,3,B.GJ,"it",B.Fw,B.Gv,B.GI,B.Fm,B.im,B.Fg,B.GJ,B.Fw,B.Gv,B.Fm,B.Fg,B.FM,B.c8,B.FM,B.b_,o),"it_CH",A.cA(B.a9G,B.a7E,B.rB,B.a8y,B.nX,0,3,B.GJ,"it_CH",B.Fw,B.Gv,B.GI,B.Fm,B.im,B.Fg,B.GJ,B.Fw,B.Gv,B.Fm,B.Fg,B.FM,B.c8,B.FM,B.b_,o),"iw",A.cA(B.dk,B.aeX,B.cj,B.a8X,B.aaz,6,5,B.FU,"iw",B.eO,B.Fn,B.a7v,B.FC,B.dl,B.Go,B.FU,B.eO,B.Fn,B.FC,B.Go,B.FQ,B.GH,B.FQ,B.z7,o),"ja",A.cA(B.c6a,B.cEH,B.cp,B.a9t,B.a9t,6,5,B.ip,"ja",B.eO,B.FW,B.cs2,B.ip,B.dl,B.FW,B.ip,B.eO,B.FW,B.ip,B.FW,B.a9e,B.cwg,B.a9e,B.b_,o),"ka",A.cA(B.mE,B.cox,B.cj,B.cKX,B.cEA,0,6,B.a80,"ka",B.acG,B.a6V,B.cbR,B.aaP,B.cgD,B.af1,B.a80,B.acG,B.a6V,B.aaP,B.af1,B.agZ,B.c8,B.agZ,B.b_,o),"kk",A.cA(B.dk,B.c7v,B.cj,B.cd6,B.c7T,0,6,B.cku,"kk",B.afn,B.a6c,B.cJk,B.a6w,B.cBY,B.a8J,B.c6w,B.afn,B.a6c,B.a6w,B.a8J,B.a9j,B.c8,B.a9j,B.b_,o),"km",A.cA(B.mE,B.Qf,B.cj,B.ccq,B.crI,6,5,B.Fq,"km",B.ah9,B.a8F,B.a6N,B.Fq,B.a6N,B.a9I,B.Fq,B.ah9,B.a8F,B.Fq,B.a9I,B.ci2,B.jG,B.cGe,B.b_,o),"kn",A.cA(B.mE,B.cLc,B.cp,B.cTo,B.cit,6,5,B.ac6,"kn",B.a7D,B.a7T,B.cgJ,B.ae0,B.ci8,B.aeo,B.ac6,B.a7D,B.a7T,B.ae0,B.aeo,B.aad,B.acr,B.aad,B.ly,o),"ko",A.cA(B.cc_,B.cSW,B.cp,B.cH9,B.fz,6,5,B.vv,"ko",B.vv,B.GD,B.c9z,B.vv,B.cVe,B.GD,B.vv,B.vv,B.GD,B.vv,B.GD,B.aaB,B.csN,B.aaB,B.b_,o),"ky",A.cA(B.co_,B.cE6,B.cp,B.cGD,B.cle,0,6,B.a9f,"ky",B.FG,B.a7F,B.cHg,B.cfx,B.cr7,B.agL,B.cMi,B.FG,B.a7F,B.ck0,B.agL,B.abb,B.c8,B.abb,B.b_,o),"ln",A.cA(B.c68,B.cC2,B.cp,B.ciG,B.cqw,0,6,B.a9l,"ln",B.agX,B.abF,B.cIz,B.ae4,B.cpj,B.a7R,B.a9l,B.agX,B.abF,B.ae4,B.a7R,B.a7M,B.c8,B.a7M,B.b_,o),"lo",A.cA(B.ckq,B.cuv,B.cj,B.cEz,B.cfo,6,5,B.a7a,"lo",B.eO,B.a8d,B.cVC,B.a6n,B.coM,B.a9k,B.a7a,B.eO,B.a8d,B.a6n,B.a9k,B.a7e,B.cGr,B.a7e,B.b_,o),"lt",A.cA(B.civ,B.c6Y,B.cp,B.cdH,B.a7P,0,3,B.cOU,"lt",B.afU,B.a7f,B.cfW,B.aeL,B.cEr,B.ahh,B.cmZ,B.afU,B.a7f,B.aeL,B.ahh,B.ae8,B.c8,B.ae8,B.b_,o),"lv",A.cA(B.cou,B.cl4,B.cp,B.cC7,B.cLb,0,6,B.a74,"lv",B.bt,B.ab_,B.cdY,B.af8,B.cVJ,B.clc,B.a74,B.bt,B.ab_,B.af8,B.cgl,B.cGZ,B.c8,B.cdf,B.b_,o),"mg",A.cA(B.dk,B.c9f,B.cp,B.cnK,B.fz,0,6,B.a8Y,"mg",B.bt,B.aeU,B.cm3,B.abe,B.im,B.afo,B.a8Y,B.bt,B.aeU,B.abe,B.afo,B.afW,B.c8,B.afW,B.b_,o),"mk",A.cA(B.cGK,B.ceD,B.cj,B.cd_,B.cYI,0,6,B.abD,"mk",B.FK,B.Gp,B.c7P,B.a6b,B.c6F,B.a9i,B.abD,B.FK,B.Gp,B.a6b,B.a9i,B.abc,B.c8,B.abc,B.b_,o),"ml",A.cA(B.dk,B.cVm,B.cj,B.cwD,B.cmw,6,5,B.afQ,"ml",B.acN,B.ckm,B.aeP,B.aaG,B.aeP,B.aa1,B.afQ,B.acN,B.cff,B.aaG,B.aa1,B.cv5,B.cEK,B.cYx,B.ly,o),"mn",A.cA(B.cLj,B.cpV,B.cp,B.cuN,B.caB,0,6,B.ch8,"mn",B.a7O,B.FD,B.cha,B.a8T,B.cdx,B.FD,B.cK3,B.a7O,B.FD,B.a8T,B.FD,B.cYh,B.abg,B.cO1,B.b_,o),"mr",A.cA(B.mE,B.zn,B.cj,B.cUS,B.cgB,6,5,B.agB,"mr",B.ab7,B.FR,B.cEs,B.aeC,B.c6U,B.ae1,B.agB,B.ab7,B.FR,B.aeC,B.ae1,B.abo,B.jG,B.abo,B.ly,"\u0966"),"ms",A.cA(B.cmY,B.ctq,B.rB,B.agO,B.agO,0,6,B.ac5,"ms",B.a8c,B.agF,B.cgT,B.a8A,B.cp0,B.ad5,B.ac5,B.a8c,B.agF,B.a8A,B.ad5,B.a9w,B.io,B.a9w,B.b_,o),"mt",A.cA(B.jF,B.cbM,B.cp,B.c99,B.cnT,6,5,B.afI,"mt",B.cra,B.cj_,B.cpE,B.afL,B.lz,B.agw,B.afI,B.ct_,B.cKE,B.afL,B.agw,B.a99,B.c8,B.a99,B.b_,o),"my",A.cA(B.cqv,B.cFk,B.cp,B.caS,B.cKq,6,5,B.a9A,"my",B.abK,B.aaQ,B.coe,B.a7K,B.dl,B.Gw,B.a9A,B.abK,B.aaQ,B.a7K,B.Gw,B.Gw,B.c8Q,B.Gw,B.b_,"\u1040"),"nb",A.cA(B.kQ,B.PS,B.cj,B.Qj,B.vh,0,3,B.vt,"nb",B.bt,B.mA,B.vm,B.QW,B.lz,B.vs,B.vt,B.bt,B.mA,B.PV,B.vs,B.pw,B.c8,B.pw,B.b_,o),"ne",A.cA(B.cZc,B.c8w,B.rB,B.acE,B.acE,6,5,B.GK,"ne",B.cs9,B.agR,B.acc,B.GK,B.acc,B.a6l,B.GK,B.c9F,B.agR,B.GK,B.a6l,B.a6R,B.c8,B.a6R,B.b_,"\u0966"),"nl",A.cA(B.kQ,B.cno,B.cj,B.cLi,B.ccm,0,3,B.agm,"nl",B.bt,B.acl,B.ciL,B.abj,B.lz,B.a8I,B.agm,B.bt,B.acl,B.abj,B.a8I,B.abY,B.c8,B.abY,B.b_,o),"no",A.cA(B.kQ,B.PS,B.cj,B.Qj,B.vh,0,3,B.vt,"no",B.bt,B.mA,B.vm,B.QW,B.lz,B.vs,B.vt,B.bt,B.mA,B.PV,B.vs,B.pw,B.c8,B.pw,B.b_,o),"no_NO",A.cA(B.kQ,B.PS,B.cj,B.Qj,B.vh,0,3,B.vt,"no_NO",B.bt,B.mA,B.vm,B.QW,B.lz,B.vs,B.vt,B.bt,B.mA,B.PV,B.vs,B.pw,B.c8,B.pw,B.b_,o),"nyn",A.cA(B.dk,B.zd,B.cp,B.ciX,B.fz,0,6,B.ag6,"nyn",B.bt,B.afM,B.cxK,B.aaA,B.lz,B.afr,B.ag6,B.bt,B.afM,B.aaA,B.afr,B.aco,B.c8,B.aco,B.b_,o),"or",A.cA(B.dk,B.rH,B.cj,B.czs,B.fz,6,5,B.Gi,"or",B.a97,B.a7B,B.cky,B.Gi,B.dl,B.acS,B.Gi,B.a97,B.a7B,B.Gi,B.acS,B.afs,B.jG,B.afs,B.ly,o),"pa",A.cA(B.dk,B.zw,B.rB,B.cbo,B.cvO,6,5,B.abQ,"pa",B.aex,B.aah,B.cm2,B.abW,B.cUf,B.a7Z,B.abQ,B.aex,B.aah,B.abW,B.a7Z,B.acZ,B.jG,B.acZ,B.ly,o),"pl",A.cA(B.mE,B.cyz,B.rB,B.cBW,B.cEv,0,3,B.cc5,"pl",B.cH6,B.cV3,B.cGA,B.aaX,B.cs_,B.af7,B.csG,B.ce8,B.cn3,B.aaX,B.af7,B.a8n,B.c8,B.a8n,B.b_,o),"ps",A.cA(B.cNx,B.cmL,B.cp,B.ctp,B.crW,5,4,B.a7g,"ps",B.cc3,D.dm,B.acx,B.a7g,B.acx,B.Fb,B.coX,B.c9Y,D.dm,B.cbu,B.Fb,B.Fb,B.afq,B.Fb,B.c7E,"\u06f0"),"pt",A.cA(B.dk,B.a7h,B.cp,B.R6,B.nX,6,5,D.lA,"pt",B.bt,O.pD,B.GI,N.rD,B.im,M.zq,D.lA,B.bt,O.pD,N.rD,M.zq,P.rF,B.c8,P.rF,B.b_,o),"pt_BR",A.cA(B.dk,B.a7h,B.cp,B.R6,B.nX,6,5,D.lA,"pt_BR",B.bt,O.pD,B.GI,N.rD,B.im,M.zq,D.lA,B.bt,O.pD,N.rD,M.zq,P.rF,B.c8,P.rF,B.b_,o),"pt_PT",A.cA(B.kQ,B.cWX,B.cj,B.R6,B.nX,6,2,D.lA,"pt_PT",B.bt,O.pD,B.Fs,N.rD,B.im,B.acd,D.lA,B.bt,O.pD,N.rD,B.acd,P.rF,B.c8,P.rF,B.b_,o),"ro",A.cA(B.kQ,B.cr0,B.cj,B.cjH,B.ccL,0,6,B.aeH,"ro",B.aap,B.il,B.cJ3,B.a7U,B.cPN,B.aaM,B.aeH,B.aap,B.il,B.a7U,B.aaM,B.acu,B.c8,B.acu,B.b_,o),"ru",A.cA(B.dk,B.cq3,B.cj,B.cWb,B.c5B,0,3,B.cY6,"ru",B.FG,B.acL,B.aa9,B.cUd,B.agt,B.ac2,B.a9f,B.FG,B.acL,B.cX2,B.ac2,B.afl,B.c8,B.afl,B.b_,o),"si",A.cA(B.cSH,B.cPy,B.cp,B.c5K,B.cNm,0,6,B.Gq,"si",B.aaV,B.agg,B.cJH,B.Gq,B.crc,B.a8N,B.Gq,B.aaV,B.agg,B.Gq,B.a8N,B.aby,B.Gk,B.aby,B.b_,o),"sk",A.cA(B.dk,B.cum,B.vq,B.cfk,B.cdN,0,3,B.cNS,"sk",B.rs,B.a84,B.cU1,B.ah2,B.dl,B.aft,B.cdj,B.rs,B.a84,B.ah2,B.aft,B.ad4,B.GH,B.ad4,B.b_,o),"sl",A.cA(B.crz,B.c9S,B.rB,B.cFJ,B.a7P,0,6,B.ahi,"sl",B.rs,B.afh,B.cfR,B.a94,B.clz,B.af3,B.ahi,B.rs,B.afh,B.a94,B.af3,B.aca,B.c8,B.aca,B.b_,o),"sq",A.cA(B.cif,B.cFE,B.cj,B.cmX,B.clN,0,6,B.agA,"sq",B.aet,B.a6K,B.clZ,B.agj,B.csU,B.ae_,B.agA,B.aet,B.a6K,B.agj,B.ae_,B.a8Q,B.cCW,B.a8Q,B.b_,o),"sr",A.cA(B.dk,B.aam,B.cp,B.cYH,B.cC9,0,6,B.aea,"sr",B.FK,B.afE,B.ceV,B.afu,B.cbh,B.agu,B.aea,B.FK,B.afE,B.afu,B.agu,B.aeg,B.c8,B.aeg,B.b_,o),"sr_Latn",A.cA(B.dk,B.aam,B.cp,B.cli,B.a88,0,6,B.a8G,"sr_Latn",B.rs,B.Fx,B.cGx,B.a7Q,B.cr_,B.a7u,B.a8G,B.rs,B.Fx,B.a7Q,B.a7u,B.abA,B.c8,B.abA,B.b_,o),"sv",A.cA(B.cCE,B.ae7,B.cp,B.cO_,B.vh,0,3,B.acH,"sv",B.bt,B.mA,B.cfY,B.af6,B.lz,B.a9O,B.acH,B.bt,B.mA,B.af6,B.a9O,B.ah3,B.c8,B.ah3,B.b_,o),"sw",A.cA(B.jF,B.zd,B.cp,B.cSF,B.cjl,0,6,B.aa4,"sw",B.bt,D.dm,B.aav,B.aal,B.aav,B.Fd,B.aa4,B.bt,D.dm,B.aal,B.Fd,B.Fd,B.c8,B.Fd,B.b_,o),"ta",A.cA(B.dk,B.zn,B.cj,B.c6r,B.cco,6,5,B.a9J,"ta",B.abx,B.a7C,B.cYv,B.a8w,B.c7H,B.aeK,B.a9J,B.abx,B.a7C,B.a8w,B.aeK,B.aau,B.jG,B.aau,B.ly,o),"te",A.cA(B.dk,B.c6j,B.cp,B.ccR,B.c6n,6,5,B.aes,"te",B.abh,B.afB,B.ckx,B.ag8,B.cmi,B.aaF,B.aes,B.abh,B.afB,B.ag8,B.aaF,B.ab4,B.jG,B.ab4,B.ly,o),"th",A.cA(B.mE,B.ciu,B.cp,B.chy,B.cST,6,5,B.a8W,"th",B.Gx,B.aaH,B.a8e,B.Gx,B.a8e,B.a8f,B.a8W,B.Gx,B.aaH,B.Gx,B.a8f,B.a8r,B.cBH,B.a8r,B.b_,o),"tl",A.cA(B.jF,B.rH,B.cj,B.jH,B.fz,6,5,B.GM,"tl",B.vp,B.pB,B.a90,B.vp,B.dl,B.pB,B.GM,B.agf,B.pB,B.vp,B.pB,B.FE,B.io,B.FE,B.b_,o),"tr",A.cA(B.cis,B.cnc,B.cp,B.c7_,B.crM,0,6,B.ag7,"tr",B.acv,B.aaW,B.c9p,B.a8V,B.ceh,B.a7b,B.ag7,B.acv,B.aaW,B.a8V,B.a7b,B.acJ,B.c8,B.acJ,B.b_,o),"uk",A.cA(B.cw_,B.cV1,B.cj,B.cKp,B.cdZ,0,6,B.cgk,"uk",B.ctb,B.aeY,B.aa9,B.a9N,B.agt,B.GB,B.c9n,B.clL,B.aeY,B.a9N,B.GB,B.aew,B.c8,B.aew,B.b_,o),"ur",A.cA(B.mE,B.ccl,B.cp,B.ab0,B.ab0,6,5,B.Fe,"ur",B.bt,D.dm,B.ac7,B.Fe,B.ac7,B.FA,B.Fe,B.bt,D.dm,B.Fe,B.FA,B.FA,B.jG,B.FA,B.b_,o),"uz",A.cA(B.cpY,B.cse,B.cj,B.cOZ,B.ck_,0,6,B.cF9,"uz",B.aax,B.acY,B.chv,B.cWW,B.cX1,B.aab,B.cPP,B.aax,B.acY,B.csD,B.aab,B.agE,B.cA1,B.agE,B.b_,o),"vi",A.cA(B.cp7,B.zn,B.c5x,B.cEl,B.cpN,0,6,B.cmt,"vi",B.eO,B.aaL,B.cYa,B.clh,B.dl,B.a9B,B.ah7,B.eO,B.aaL,B.ah7,B.a9B,B.a7L,B.c8,B.a7L,B.b_,o),"zh",A.cA(B.GG,B.a6g,B.cp,B.vA,B.vA,0,6,B.Gz,"zh",B.eO,B.pG,B.ad0,B.ip,B.a6F,B.FH,B.Gz,B.eO,B.pG,B.ip,B.FH,B.py,B.aa8,B.py,B.b_,o),"zh_CN",A.cA(B.GG,B.a6g,B.cp,B.vA,B.vA,0,6,B.Gz,"zh_CN",B.eO,B.pG,B.ad0,B.ip,B.a6F,B.FH,B.Gz,B.eO,B.pG,B.ip,B.FH,B.py,B.aa8,B.py,B.b_,o),"zh_HK",A.cA(B.GG,B.cmn,B.aa3,B.vA,B.vA,6,5,B.ip,"zh_HK",B.eO,B.pG,B.Q9,B.ip,B.dl,B.Fv,B.ip,B.eO,B.pG,B.ip,B.Fv,B.py,B.cY7,B.py,B.b_,o),"zh_TW",A.cA(B.GG,B.cNu,B.aa3,B.ab8,B.ab8,6,5,B.ip,"zh_TW",B.eO,B.pG,B.Q9,B.ip,B.Q9,B.Fv,B.ip,B.eO,B.pG,B.ip,B.Fv,B.py,B.csL,B.py,B.b_,o),"zu",A.cA(B.mE,B.rH,B.cp,B.fz,B.fz,6,5,B.a78,"zu",B.cmJ,B.agr,B.cih,B.a6P,B.dl,B.aey,B.a78,B.bt,B.agr,B.a6P,B.aey,B.abI,B.c8,B.abI,B.b_,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gM(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a3(C.qm(u),7)
p=D.m.a3(C.jU(u),12)===0?12:D.m.a3(C.jU(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.hb(s,$.eDn(),new A.e_S(u,new A.e_T(),r,q,p),o)},
e4w:function e4w(){},
dRc:function dRc(d){this.a=d},
dUT:function dUT(){},
e_T:function e_T(){},
e_S:function e_S(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f4f(d,e){var w=A.fbO(d)
return A.f4e(new A.dWS(w),new A.dWT(w),new A.dWU(w),e,new A.dWV(w),A.f7M(),new A.dWW())},
dWW:function dWW(){},
dWU:function dWU(d){this.a=d},
dWS:function dWS(d){this.a=d},
dWT:function dWT(d){this.a=d},
dWV:function dWV(d){this.a=d},
p_(d,e,f,g){return new A.lq(f,g,e,d)},
eG7(d){var w,v
if(d==="void")return B.oz
for(w=0;w<8;++w){v=B.cnn[w]
if(v.b===d)return v}return B.Wz},
uU(d,e,f,g,h,i,j){return new A.lW(h,j,e,g,d,i,f)},
eiG(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gYJ(),u=A.eHB(h,j,null),t=A.eiK(h,d,m),s=A.eiL(h,g,j,e,n),r=A.auF(e)
r.toString
w=x.G
w.a(r)
u=A.auF(u)
u.toString
return new A.it(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aPo,new C.rj(x.kz),m.i("@<0>").cA(n).i("it<1,2>"))},
eHB(d,e,f){return B.mM},
eHs(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.eiK(i,d,r),t=A.eiL(i,h,m,f,a0),s=A.auF(f)
s.toString
w=x.G
w.a(s)
v=A.auF(l)
v.toString
return new A.it(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.rj(x.kz),r.i("@<0>").cA(a0).i("it<1,2>"))},
eiK(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.J(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.L)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.l2(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.W(0,r))C.ay(A.l2(u+r+"'.",d,q,p,q,q))
n.n(0,r,s)}return C.ko(n,o,f)},
eiL(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ad(0,B.bS),n=x.N,m=C.J(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.L)(e),++s){w=e[s]
if(D.b.R(w.a,"@"))throw C.y(A.l2(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.qh){o=w.a
n=f.gYJ()
throw C.y(A.l2("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.W(0,r))C.ay(A.l2(t+r+"'.",d,q,p,q,q))
m.n(0,r,w)}return C.ko(m,n,h)},
eHD(d,e){var w={},v=x.N,u=C.ar(v)
w.a=!1
new A.bf1(w,C.ar(v),e,u).$1(d)
return new C.aXG(u,w.a)},
eHF(d,e,f){var w,v,u,t,s
if(D.b.R(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.Q(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.E(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cU(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cU(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.E(v.h(e,"type"),"object"))if(w.b(t)){w=J.Q(t)
w=w.gD(t)===1&&w.W(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.eHE(e,u)
return!1},
eHE(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cU(e,"/Checkable/properties/checks")||D.b.cU(e,s)
else w=!1
if(w)return!0
v=J.t(d,"items")
if(!x.f.b(v))return!1
w=J.Q(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cU(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.dg(t)
return w.W(t,"condition")&&w.W(t,"message")}return!1},
bf2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.ar(x.N)
for(v=J.af(J.ig(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.aut.k(0,u)&&!B.I8.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.t(d,k):null
i=i.b(s)
r=i?J.fs(J.ig(s),x.N).dn(0):D.r
if(i){w=x.N
v=x.X
q=C.c9(e,w,v)
p=C.J(w,v)
if(h)p.v(0,J.cK(j,w,v))
p.v(0,J.cK(s,w,v))
q.n(0,k,p)
o=q}else o=e
n=new A.bf3(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.c9(n,i,x.X)
m.H(0,k)
l=C.ar(i)
A.a7N(m,l)
if(!r.aO(0,l.gdW(l))){i=$.Ar()
C.h4(n)
h=i.a.get(n)
if(h==null?!1:h)i.n(0,m,!0)
return m}}return n},
beV(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.dg(a9),a8=a7.W(a9,a1)||a7.W(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.af(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.dg(k)
if(J.iR(i.gcb(k),new A.beW()))throw C.y(A.l2("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mN(k,s,r)}h=J.t(j,"$ref")
if(typeof h=="string"){if(D.b.cU(h,"/ComponentCommon")){i=C.J(s,q)
i.n(0,"id",C.a7(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.n(0,g,C.a7(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.n(0,"@metadata",A.eHz())
t.push(C.a7(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cU(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.t($.efV(),"Checkable")
g.toString
g=J.t(p.a(g),a1)
g.toString
p.a(g)
f=J.Q(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.t(p.a(g),a2)
g.toString
C.bl(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a7(["properties",C.a7([i,C.a7(["type","array","description",g,"items",C.a7(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.R(h,"#/")){d=A.eiM(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cK(d,s,r)
A.beV(a0,b0,b4?v:u,b2,b3,b4,b5)
A.e7K(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.e7K(j,b5)
continue}A.beV(j,b0,v,b2,b3,b4,b5)
A.e7K(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
e7K(d,e){var w,v,u,t
if(e==null)return
w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
if(B.dTv.k(0,t))w.n(0,t,u.b)}if(w.a!==0)e.push(w)},
eHz(){var w,v,u=J.t($.efV(),"ComponentCommon")
u.toString
w=x.f
u=J.t(w.a(u),"properties")
u.toString
w.a(u)
w=J.Q(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.beX().$1(v)
u.toString
return x.G.a(u)},
eiM(d,e){var w,v,u,t,s,r
if(!D.b.R(e,"#/"))return null
w=x.gQ
v=new C.ab(C.a(D.b.az(e,2).split("/"),x.s),new A.bf6(),w)
for(u=new C.b8(v,v.gD(0),w.i("b8<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eT(s,r))s=J.t(s,r)
else return null}return s},
e7L(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e7L(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.t(d,q)=="string"){v=$.Ar()
C.h4(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.J(x.N,x.X)
for(t=J.dr(d),t=t.gT(t);t.t();){s=t.gC(t)
if(!(u&&J.E(s.a,q))){r=s.a
r.toString
C.bl(r)
s=s.b
v.n(0,r,A.e7L(s,!0,w&&r==="properties"))}}return v},
ayj(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.ayj(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.t(d,i)=="string"){if(g){v=$.Ar()
C.h4(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cK(d,x.N,x.X)
t=x.N
s=x.X
r=C.bP(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.ayi(C.bl(v),e,null)
if(q!=null){v=C.J(t,s)
for(p=q.gc3(q),p=p.gT(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.n(0,n,A.pY(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.e7J(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.n(0,"commonTypesRef",l)
r.n(0,"$ref",l)}}k=C.J(t,s)
for(v=new C.bu(r,C.M(r).i("bu<1,2>")).gT(0);v.t();){j=v.d
t=j.a
s=j.b
k.n(0,t,A.ayj(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.Ar()
C.h4(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.Ar().n(0,k,!0)
return k},
ayi(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.R(d,l))return k
w=D.b.az(d,8)
if(D.b.k(w,"/"))return k
v=C.a4(w,"~1","/")
u=C.a4(v,"~0","~")
t=f==null?C.ar(x.N):f
if(!t.E(0,u))return k
s=J.t(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cK(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.R(p,l)){o=A.ayi(p,e,t)
if(o!=null){v=C.J(v,r)
for(r=o.gc3(o),r=r.gT(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}for(r=q.gc3(q),r=r.gT(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}return v}}return q},
e7J(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.az(d,D.b.cc(d,u)+8)
else if(D.b.R(d,u))w=D.b.az(d,8)
else return v
if(w.length===0)return v
return B.I8.k(0,D.c.gM(w.split("/")))?w:v},
eHA(d){var w,v,u,t=J.Q(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a7(["not",C.J(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gT(d),v=x.N;t.t();){u=t.gC(t)
u=C.a4(u,"~","~0")
w.push(C.a7(["$ref","#/components/"+C.a4(u,"/","~1")],v,v))}t=C.a7(["oneOf",w,"discriminator",C.a7(["propertyName","component"],v,v)],v,x.X)}return t},
eHC(d){var w,v,u,t=J.Q(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a7(["not",C.J(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gT(d),v=x.N;t.t();){u=t.gC(t)
u=C.a4(u,"~","~0")
w.push(C.a7(["$ref","#/functions/"+C.a4(u,"/","~1")],v,v))}t=C.a7(["oneOf",w],v,x.X)}return t},
e7I(d){var w=C.J(x.N,x.X),v=d.f
if(C.hI(v))w.n(0,"requiresUserActivation",v)
return w},
a7N(d,e){var w,v,u
if(x.j.b(d))for(w=J.af(d);w.t();)A.a7N(w.gC(w),e)
else if(x.f.b(d)){w=J.Q(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.R(v,"#/$defs/")){u=D.c.gM(D.b.az(v,8).split("/"))
u=C.a4(u,"~1","/")
e.E(0,C.a4(u,"~0","~"))}for(w=J.af(w.geK(d));w.t();)A.a7N(w.gC(w),e)}},
eHG(d){var w={}
w.a=!1
new A.bf4(w).$1(d)
return w.a},
eiJ(d,e){var w=x.N,v=x.X,u=C.c9(e,w,v),t=J.Q(d),s=t.h(d,"$defs")
if(s==null)t=t.W(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cK(s,w,v))
return new A.bf0(C.ar(w),u).$1(d)},
pY(d){var w,v,u,t
if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),A.pY(u.b))}v=$.Ar()
C.h4(d)
u=v.a.get(d)
if(u==null?!1:u)v.n(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.pY(v.gC(v)))
return w}return d},
ayh(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.Q(d)
w=J.Q(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gc3(d),s=s.gT(s);s.t();){v=s.gC(s)
u=v.a
if(!w.W(e,u)||!A.ayh(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.Q(d)
w=J.Q(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.ayh(s.h(d,t),w.h(e,t)))return!1
return!0}return J.E(d,e)},
auF(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),A.auF(u.b))}s=C.ko(w,x.N,x.X)
w=$.Ar()
C.h4(d)
v=w.a.get(d)
if(v==null?!1:v)w.n(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.auF(v.gC(v)))
return C.fM(w,x.X)}return d},
lq:function lq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xX:function xX(d,e){this.a=d
this.b=e},
awC:function awC(d,e,f){this.c=d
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
jp:function jp(){},
it:function it(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
beZ:function beZ(){},
bf_:function bf_(d){this.a=d},
bf1:function bf1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bf3:function bf3(d,e,f){this.a=d
this.b=e
this.c=f},
beW:function beW(){},
beX:function beX(){},
bf6:function bf6(){},
bf5:function bf5(){},
bf4:function bf4(d){this.a=d},
bf7:function bf7(){},
bf8:function bf8(d){this.a=d},
beY:function beY(d){this.a=d},
bf0:function bf0(d,e){this.a=d
this.b=e},
aRG:function aRG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cdr:function cdr(){},
e80(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.dg(d),r=s.W(d,"@path"),q=s.W(d,"path")
if(!r&&!q)throw C.y(A.cQ('DataBinding is missing a "path" or "@path" field.',u,t,B.aO,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cQ('DataBinding "'+w+'" must be a String, got '+J.bb(v).q(0)+".",u,t,B.aO,u,u,u))
return new A.bhg(v,r)},
Y9(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.dg(d),m=n.W(d,"@call"),l=n.W(d,"call")
if(!m&&!l)throw C.y(A.cQ('FunctionCall is missing a "call" or "@call" field.',p,o,B.aO,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cQ('FunctionCall "'+w+'" must be a String, got '+J.bb(v).q(0)+".",p,o,B.aO,p,p,p))
if(n.W(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.iR(J.ig(u),new A.boX()))throw C.y(A.cQ('FunctionCall "args" must be a string-keyed Map, got '+J.bb(u).q(0)+".",p,o,B.aO,p,p,p))
t=C.bP(u,x.N,x.z)}else t=C.J(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cQ('FunctionCall "returnType" must be a String, got '+J.bb(s).q(0)+".",p,o,B.aO,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cQ('FunctionCall "catalogId" must be a String, got '+J.bb(q).q(0)+".",p,o,B.aO,p,p,p))
C.bh(s)
n=A.eG7(r?"any":s)
return new A.Pw(v,t,n,m?C.bh(q):p,m)},
bhg:function bhg(d,e){this.a=d
this.b=e},
Pw:function Pw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
boX:function boX(){},
bfp:function bfp(d,e){this.a=d
this.b=e},
eIb(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.J(d,x.bF),a1=x.S,a2=C.J(d,a1)
a1=C.J(d,a1)
w=new A.ayR(a0,C.J(d,x.C),C.J(d,x.dV),a2,a1,C.J(d,x.mw))
for(d=new C.bu(a3,C.M(a3).i("bu<1,2>")).gT(0);d.t();){v=d.d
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
if(!v)throw C.y(C.aW("Pattern matching error"))
w.aN5(o,t,s,a4)}for(d=new C.ix(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.W(0,r))continue
n=C.a([new C.a3K([0,1,0,r])],v)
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
if(g==null){n[n.length-1]=new C.a3K([l-1,j,k,r[3]])
n.push(new C.a3K([0,1,0,h]))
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
ayR:function ayR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
bg2:function bg2(d,e){this.a=d
this.b=e},
bg0:function bg0(d){this.a=d},
bg1:function bg1(d){this.a=d},
ej6(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.q0(d,e,g,C.bP(f,x.N,x.z),new A.lU(w,x.iT),new A.lU(v,x.oO))
A.VG(h)
v.d=A.rE(A.b7b(h),null,x.b)
return v},
q0:function q0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bKu:function bKu(d){this.a=d},
aKb:function aKb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bU4:function bU4(d){this.a=d},
bU5:function bU5(d,e){this.a=d
this.b=e},
ejo(){var w=x.N,v=A.azs(null)
if(v==null)v=C.J(w,x.X)
return new A.bhW(v,C.J(w,x.cG),C.J(x.d6,x.he),C.ar(x.aV))},
azs(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.Au(J.ig(d),new A.bhY())){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.azs(u.b))}return w}w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.azs(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.azs(v.gC(v)))
return w}return d},
bhZ(d){var w,v,u,t=null,s="DATA_ERROR",r=$.eAo()
if(r.b.test(d))throw C.y(A.VS("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.t
r=x.ca
r=C.I(new C.eU(new C.X(C.a(d.split("/"),x.s),new A.bi_(),x.cF),new A.bi0(),r),r.i("N.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.L)(w),++v){u=w[v]
if(B.dUb.k(0,u))throw C.y(A.VS("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
ejp(d){if(d.length===0)return"/"
return"/"+new C.ab(d,new A.bhX(),C.a5(d).i("ab<1,c>")).a5(0,"/")},
ejq(d,e){var w=null,v="DATA_ERROR",u=$.a5L(),t=u.b.test(d)?C.be(d,w):w
if(t==null)throw C.y(A.VS("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.VS("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eII(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.VS(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a5L()
p=(q.b.test(r)?C.be(r,l):l)!=null
if(v.b(u)){u=J.t(u,s)
if(u==null)u=p?D.kS:B.mM}else if(w.b(u)){o=A.ejq(s,f)
q=J.Q(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kS:B.mM
else u=n}else throw C.y(A.VS(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gam(e)
if(v.b(u))return
if(w.b(u)){A.ejq(m,f)
return}throw C.y(A.VS(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
bhW:function bhW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhY:function bhY(){},
bi_:function bi_(){},
bi0:function bi0(){},
bhX:function bhX(){},
bi3:function bi3(d,e,f){this.a=d
this.b=e
this.c=f},
bi4:function bi4(d,e){this.a=d
this.b=e},
bi1:function bi1(){},
bi2:function bi2(){},
eGe(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.af(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a61(J.t(s,"version")).c
if(!A.HE(r,t))C.ay(A.cQ("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aO,q,q,q))
p.push(A.ehM(C.bP(s,v,u)))}return new A.a6d(C.fM(p,x.i))},
ehM(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.f2a(d,B.dTU,B.dU2),i=j.c,h=i.c,g=i.ad(0,B.bS)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.V9(f,g?B.dTi:B.dUs,e)
i=x.N
w=A.Dj(f,o,e,i)
i=g?A.dTS(f,n,e,i):A.Dj(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a4X(f,"theme",e)
u=A.dTS(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.et3(f,e)
s=f.h(0,m)==null?p:A.a4X(f,m,e)
return new A.q1(w,i,v,u,t,s,A.f1h(f,e),h)
case"updateComponents":A.V9(f,B.dTm,e)
return new A.CR(A.Dj(f,o,e,x.N),A.et3(f,e),h)
case"updateDataModel":A.V9(f,B.dTj,e)
if(g&&!f.W(0,l))throw C.y(A.cQ("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aO,p,p,p))
i=x.N
w=A.Dj(f,o,e,i)
i=A.dTS(f,"path",e,i)
v=f.h(0,l)
u=f.W(0,l)
if(!u&&v!=null)C.ay(A.cQ("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aO,p,p,p))
return new A.Mo(w,i,v,u,h)
case"deleteSurface":A.V9(f,B.dUa,e)
return new A.B8(A.Dj(f,o,e,x.N),h)
case"callRendererFunction":A.V9(f,B.dTr,e)
i=x.N
w=A.dTS(f,o,e,i)
v=A.Dj(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a4X(f,"callFunction",e)
A.Dj(q,"@call",r,i)
A.Dj(q,n,r,i)
if(q.h(0,"args")!=null)A.a4X(q,"args",r)
return new A.AP(w,v,q,h)
default:return new A.NU(A.f_z(f,e),h)}},
eGf(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.R.bx(0,w,null))},
f2a(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a61(d.h(0,"version")),o=p.ad(0,B.bS),n=x.N,m=C.cs(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.ix(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cQ("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aO,s,s,s))
else if(v==="beginRendering")throw C.y(A.cQ("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aO,s,s,s))
else throw C.y(A.cQ("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a5(0,q)+".",s,r,B.aO,s,"/"+D.b.aZh(D.b.aZh(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cQ("Unknown A2UI message type. Expected one of: "+m.a5(0,q)+".",s,r,B.aO,s,s,s))
if(o>1)throw C.y(A.cQ("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a5(0,q)+"; got "+D.c.a5(w,q)+".",s,r,B.aO,s,s,s))
u=D.c.gd1(w)
t=d.h(0,u)
if(!x.f.b(t))C.ay(A.cQ("Message body '"+u+"' must be an object.",s,r,B.aO,s,s,s))
return new C.aY6(J.cK(t,n,x.z),u,p)},
V9(d,e,f){var w,v,u=null
for(w=J.af(d.gcb(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cQ("Unknown field '"+f+"."+v+"'. Expected only: "+e.a5(0,", ")+".",u,"VALIDATION_FAILED",B.aO,u,u,u))}},
Dj(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cQ("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aO,v,v,v))
if(!g.b(t)){w=C.eI(g)===D.VQ?" ("+e+" must be a string)":""
throw C.y(A.cQ("Field '"+f+"."+e+"' must be a "+C.eI(g).q(0)+", got "+J.bb(t).q(0)+w+".",v,u,B.aO,v,v,v))}return t},
dTS(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eI(g)===D.VQ?" ("+e+" must be a string)":""
throw C.y(A.cQ("Field '"+f+"."+e+"' must be a "+C.eI(g).q(0)+", got "+J.bb(u).q(0)+w+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return u},
a4X(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cQ("Field '"+f+"."+e+"' must be an object, got "+J.bb(t).q(0)+".",v,u,B.aO,v,v,v))
w=J.dg(t)
if(J.iR(w.gcb(t),new A.dTR()))throw C.y(A.cQ("Field '"+f+"."+e+"' must have string keys.",v,u,B.aO,v,v,v))
return w.mN(t,x.N,x.z)},
f1h(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a4X(d,t,e)
if(q==null)return s
w=e+".metadata"
A.V9(q,B.dTF,w)
v=q.h(0,r)==null?s:A.a4X(q,r,w)
if(v!=null)for(w=J.af(v.gcb(v));w.t();){u=w.gC(w)
if(!A.xQ(u,!1))throw C.y(A.cQ("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aO,s,s,s))}return q},
et3(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cQ("Field '"+e+".components' must be a list.",p,o,B.aO,p,p,p))
w=J.Q(n)
if(w.gae(n))throw C.y(A.cQ("Field '"+e+".components' must hold at least one component.",p,o,B.aO,p,p,p))
v=C.a([],x.bV)
for(w=w.gT(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.Au(J.ig(q),new A.dQz()))v.push(J.cK(q,s,r))
else v.push(C.ay(A.cQ(u+J.bb(q).q(0)+".",p,o,B.aO,p,p,p)))}return v},
f_z(d,e){var w,v,u,t,s,r=null
A.V9(d,B.dTc,e)
w=x.N
v=A.Dj(d,"functionCallId",e,w)
u=d.W(0,"value")
if(u===d.W(0,"error"))throw C.y(A.cQ("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aO,r,r,r))
if(u)return new A.HZ(v,d.h(0,"value"),r)
t=e+".error"
s=A.a4X(d,"error",e)
A.V9(s,B.dTt,t)
return new A.HZ(v,r,new A.VT(A.Dj(s,"code",t,w),A.Dj(s,"message",t,w)))},
DD(d,e,f,g,h,i){var w=new A.a64(d,i,g,h,f,e,C.ko(B.mM,x.N,x.X))
w.bc5(null,d,e,f,g,h,i)
return w},
mP:function mP(){},
dTR:function dTR(){},
dQz:function dQz(){},
q1:function q1(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
CR:function CR(d,e,f){this.b=d
this.c=e
this.a=f},
Mo:function Mo(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
B8:function B8(d,e){this.b=d
this.a=e},
AP:function AP(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NU:function NU(d,e){this.b=d
this.a=e},
HZ:function HZ(d,e,f){this.a=d
this.b=e
this.c=f},
VT:function VT(d,e){this.a=d
this.b=e},
a6d:function a6d(d){this.a=d},
a63:function a63(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a64:function a64(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bJx:function bJx(){},
XQ:function XQ(d,e){this.b=d
this.a=e},
aHz:function aHz(d,e){this.b=d
this.a=e},
VG(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cQ("Invalid metadata: expected a JSON object.",r,q,B.aO,r,r,r))
for(v=J.dg(d),u=J.af(v.gcb(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cQ("Invalid metadata: expected string keys, got "+J.bb(t).q(0)+".",r,q,B.aO,r,r,r))
if(t!=="extensions")throw C.y(A.cQ("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aO,r,r,r))}if(!v.W(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cQ("Invalid metadata.extensions: expected a JSON object.",r,q,B.aO,r,r,r))
for(w=J.af(J.ig(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.xQ(t,!1))throw C.y(A.cQ("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aO,r,r,r))}},
b7b(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.Q(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.W(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bA(u)
else w=!0
if(w)return s}}t=A.dRr(d)
return x.G.b(t)?t:s},
f9W(d,e){var w
A.VG(d)
A.VG(e)
if(d==null)return null
w=A.b7b(d)
return w},
dRr(d){var w,v,u
if(x.f.b(d)){w=J.dg(d)
if(J.Au(w.gcb(d),new A.dRs())){v=x.z
v=C.J(v,v)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
v.n(0,C.bl(u.a),A.dRr(u.b))}return C.ko(v,x.N,x.X)}v=x.z
v=C.J(v,v)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
v.n(0,u.a,A.dRr(u.b))}w=x.X
return C.ko(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.dRr(v.gC(v)))
return C.fM(w,x.X)}return d},
dRs:function dRs(){},
awn:function awn(d,e){this.a=d
this.b=e},
b8I:function b8I(d){this.a=d},
aKc:function aKc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
eQZ(d,e,f,g){var w,v,u=C.J(x.N,g.i("it<0,jp>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.L)(f),++v)A.eR_(u,d,e,f[v])
return u},
eR_(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.l2("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.HE(w,f)
if(!v)throw C.y(A.l2("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.n(0,s,g)},
b5U(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.Au(J.ig(d),new A.dR0())){w=C.J(x.N,x.z)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.b5U(u.b))}break A}if(w){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b5U(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.b5U(v.gC(v)))
break A}w=d
break A}return w},
VW:function VW(d,e,f){this.a=d
this.b=e
this.c=f},
tS:function tS(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bU6:function bU6(d,e){this.a=d
this.b=e},
bU7:function bU7(d,e){this.a=d
this.b=e},
bU8:function bU8(d,e){this.a=d
this.b=e},
bU9:function bU9(d){this.a=d},
dR0:function dR0(){},
aLA(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.iF
v=r
if(w){v=d.a
u=v
u=C.hI(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eT(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.E(J.t(s,"valid"),!0)
break A}u=r
break A}return u},
eTG(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.iF){w=A.aLA(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.iF(w,t,d.c,s)}if(x.f.b(d)&&J.eT(d,"valid")){w=A.aLA(d)
w.toString
v=J.Q(d)
r=v.h(d,"message")
q=r==null?l:J.a0(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.bl(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fV(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.bl(n)
s=n}else s=w?l:k
return new A.iF(w,t,o,s)}m=J.E(d,!0)
if(m)w=l
else w=j?e:f
return new A.iF(m,w,l,m?l:k)},
ee0(d){var w,v,u,t,s
A:{if(C.hI(d)){w=d
break A}v=d instanceof A.iF
u=null
if(v){u=d.a
w=u
w=C.hI(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hI(J.t(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.t(s,"valid")
w.toString
C.kM(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
iF:function iF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ed0(d){var w
if(new C.tI(d).gD(0)!==1)return!1
w=$.eF8()
return w.b.test(d)},
blV:function blV(){},
blW:function blW(){},
aZM:function aZM(d){this.a=d
this.b=0},
NQ(d,e,f,g){return new A.lo(f,d,e,g)},
cQ(d,e,f,g,h,i,j){return new A.mg(i,C.fM(g,x.v),d,f,e,j,h)},
VS(d,e,f,g,h,i){return new A.VR(h,d,f,e,i,g)},
jl(d,e,f,g,h,i,j){return new A.mO(h,g,d,f,e,j,i)},
b8K(d,e,f,g,h){return new A.VV(d,f,e,h,g)},
ehH(d,e,f,g,h,i){return new A.a6_(h,d,f,e,i,g)},
l2(d,e,f,g,h,i){return new A.Av(e,d,g,f,i,h)},
awk(d,e,f,g,h,i,j){return new A.HY(i,e,d,g,f,j,h)},
ePE(d){var w,v
for(w=0;w<10;++w){v=B.cQm[w]
if(v.c===d)return v}return null},
pP(d,e,f,g,h,i,j){return new A.pO(e,h,d,g==null?e.c:g,f,j,i)},
DC(d,e,f,g,h,i,j,k){return new A.VU(C.fM(g,x.N),j,C.fM(h,x.v),d,f,e,k,i)},
awm(d,e,f,g,h,i,j,k){return new A.a62(C.fM(g,x.N),j,C.fM(h,x.v),d,f,e,k,i)},
lo:function lo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ih:function ih(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
mg:function mg(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b8L:function b8L(d){this.a=d},
VR:function VR(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mO:function mO(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VV:function VV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6_:function a6_(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Av:function Av(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
HY:function HY(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
vo:function vo(d,e,f){this.c=d
this.a=e
this.b=f},
pO:function pO(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VU:function VU(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8E:function b8E(d){this.a=d},
a62:function a62(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8H:function b8H(d){this.a=d},
rS:function rS(d,e,f){this.a=d
this.b=e
this.$ti=f},
lU:function lU(d,e){this.a=d
this.b=!1
this.$ti=e},
a61(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cQ("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.ehI()+".",w,v,B.aO,w,w,w))
if(typeof d!="string")throw C.y(A.cQ("A2UI payloads must have a string 'version' field (got "+J.bb(d).q(0)+").",w,v,B.aO,w,w,w))
return A.eG6(d)},
eG6(d){var w=null,v=A.e77(d)
if(v!=null)return v
throw C.y(A.cQ("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.ehI()+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
e77(d){var w,v
for(w=0;w<3;++w){v=B.PW[w]
if(v.c===d)return v}return null},
b8G(d){var w,v,u,t,s,r,q,p,o=null,n=A.fbJ(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.PW[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
ehI(){return new C.ab(B.PW,new A.b8F(),x.hV).a5(0,", ")},
km:function km(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b8F:function b8F(){},
eIi(d,e,f){var w,v,u,t,s=x.z
s=C.J(s,s)
for(w=new C.bu(d,C.M(d).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,new A.aGR(t,f,e).c7R())}return new A.bg3(C.ko(s,x.N,x.pk))},
ePg(d,e,f){return new A.aGR(d,f,e)},
qR(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v){u=d[v]
t=J.Q(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cU(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.R(r,"REF:"))if(D.b.cU(D.c.gM(D.b.az(r,4).split("|")),e))return!0}return!1},
eZq(d){var w,v,u=D.b.cc(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.az(d,u)
if(!D.b.cU(w,"common_types.json"))return null
if(v!=="#"&&!D.b.R(v,"#/"))return null
return v},
f0p(d){var w,v=J.t(d,"properties")
if(x.f.b(v)){w=J.Q(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
f0q(d){var w,v=J.t(d,"properties")
if(x.f.b(v)){w=J.Q(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dRh(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.R(e,"#/"))return m
for(w=D.b.az(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a4(q,"~1","/")
o=C.a4(p,"~0","~")
if(t.b(s)){p=J.dg(s)
if(!p.W(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.be(o,m)
if(n==null||n<0||n>=J.al(s)||D.m.q(n)!==o)return m
s=J.t(s,n)}else return m}return s},
vk:function vk(){},
x4:function x4(){},
wE:function wE(d){this.a=d},
EO:function EO(d,e){this.a=d
this.b=e},
bg3:function bg3(d){this.a=d},
aGR:function aGR(d,e,f){this.a=d
this.b=e
this.c=f},
bHu:function bHu(d,e,f){this.a=d
this.b=e
this.c=f},
hS(d,e){return new A.adR(d,e)},
ecH(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mG
if(u<55296||v>57343)return C.a([new A.h3(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.h3(v,55295))
if(u>57343)w.push(new A.h3(57344,u))
return w},
a4W(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v)D.c.v(p,A.ecH(d[v]))
if(p.length===0)return B.mG
D.c.bi(p,new A.dTQ())
u=C.a([D.c.gM(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gam(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.h3(r.a,w)}else u.push(s)}return u},
dQx(d){var w,v,u,t,s,r,q=C.I(d,x.T)
q.push(B.aTd)
w=A.a4W(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.L)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.ecH(new A.h3(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.ecH(new A.h3(u,1114111)))
return v},
dV1(d,e){var w
if(J.bA(d))return e
if(J.bA(e))return d
w=C.I(d,x.T)
D.c.v(w,e)
return A.a4W(w)},
euR(d,e){var w,v,u,t=J.Q(d),s=J.Q(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
eu0(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
f0n(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eV6(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v)u.push(C.fg(d[v]))
return new A.cCW(u)},
b7w(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ym||d instanceof A.qY||d instanceof A.wH){w=!0
break A}if(d instanceof A.r2){w=!1
break A}v=d instanceof A.uW
u=m
if(v){u=d.b
w=u
w=w instanceof A.ju}else w=!1
if(w){w=A.b7w(v?u:d.b)
break A}t=d instanceof A.ye
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cH(t?s:d.a,A.eyD())
break A}r=d instanceof A.w5
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.eyD())
break A}p=m
w=!1
if(d instanceof A.vl){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.ju
p=o}if(w){n=v?u:d.a
w=p===0||A.b7w(n)
break A}w=m}return w},
b7o(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.ym||d instanceof A.qY||d instanceof A.wH){w=B.mG
break A}v=d instanceof A.r2
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uW
r=i
if(s){r=d.b
w=r
w=w instanceof A.ju}else w=!1
if(w){w=A.b7o(s?r:d.b)
break A}q=d instanceof A.w5
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.c4(o,B.mG,new A.e_Q())
break A}w=!1
if(d instanceof A.vl){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.ju
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mG:A.b7o(l)
break A}k=d instanceof A.ye
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eZB(k?j:d.a)
break A}w=i}return w},
eZB(d){var w,v,u,t
for(w=d.length,v=B.mG,u=0;u<w;++u){t=d[u]
v=A.dV1(v,A.b7o(t))
if(!A.b7w(t))break}return v},
avh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.ym||d instanceof A.qY||d instanceof A.wH){w=B.mG
break A}v=d instanceof A.r2
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uW
r=h
if(s){r=d.b
w=r
w=w instanceof A.ju}else w=!1
if(w){w=A.avh(s?r:d.b)
break A}q=d instanceof A.ye
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.c4(o,B.mG,new A.dZf())
break A}n=d instanceof A.w5
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.c4(l,B.mG,new A.dZg())
break A}w=!1
if(d instanceof A.vl){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.ju
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mG:A.avh(i)
break A}w=h}return w},
dSf(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ym||d instanceof A.r2||d instanceof A.qY){w=!1
break A}v=d instanceof A.uW
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wH
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dSf(u)
break A}s=d instanceof A.ye
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eyC())
break A}q=d instanceof A.w5
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eyC())
break A}w=!1
if(d instanceof A.vl){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dSf(u)
break A}w=m}return w},
dSc(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.ym||d instanceof A.r2||d instanceof A.qY){w=!1
break A}v=d instanceof A.uW
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.wH
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dSc(u)
break A}s=d instanceof A.ye
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eyA())
break A}q=d instanceof A.w5
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eyA())
break A}if(d instanceof A.vl){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dSf(u)||A.dSc(u)
break A}w=o}return w},
dV2(d){var w
for(w=d;w instanceof A.uW;)w=w.b
return w},
eYK(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.b7o(A.dV2(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.euR(r[u],r[s]))return!0
return!1},
dSd(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ym||d instanceof A.r2||d instanceof A.qY){w=!1
break A}v=d instanceof A.uW
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wH
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dSd(u)
break A}s=d instanceof A.ye
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.eyB())
break A}q=d instanceof A.w5
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.eyB())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.vl){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.ju}if(n){w.a=v?t:d.a
w=new A.dSe(w).$0()
break A}w=o}return w},
eZC(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dV2(d[v])
if(!(u instanceof A.vl)||u.c!=null)continue
t=A.avh(u.a)
for(s=v+1;s<w;++s){r=A.dV2(d[s])
if(r instanceof A.vl&&r.c==null)if(A.euR(t,A.avh(r.a)))return!0
if(!A.b7w(d[s]))break}}return!1},
ecR(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.ym||d instanceof A.r2||d instanceof A.qY){w=!1
break A}v=d instanceof A.uW
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.wH
if(v){t=d.b
s=t
s=s instanceof A.ju
if(s)u=t}else s=!1
if(!s)if(d instanceof A.vl){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju
if(w)u=v?t:d.a}else w=!1}if(w){w=A.ecR(u)
break A}r=d instanceof A.w5
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.eyz())
break A}p=d instanceof A.ye
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eZC(n)||D.c.aO(n,A.eyz())
break A}w=m}return w},
f5A(d,e){if(new C.tI(d).gD(0)>256)return B.atn
if(A.dSc(e))return B.dOw
if(A.dSd(e))return B.dOt
if(A.ecR(e))return B.dOv
return null},
f3M(d){var w,v,u,t,s,r,q
if(new C.tI(d).gD(0)>256)return new A.a_i(!1,B.atn,"Pattern length ("+new C.tI(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.I(new C.tI(d),x.mO.i("N.E"))
t=A.eV6(u)
s=t.a3V()
if(t.b<t.a.length)C.ay(A.hS("Unexpected token '"+C.n(t.cw())+"'",t.b))
w=s}catch(r){u=C.a2(r)
if(u instanceof A.adR){v=u
return new A.a_i(!1,B.dOu,v.a)}else throw r}q=A.f5A(d,w)
if(q!=null)return new A.a_i(!1,q,null)
return new A.a_i(!0,null,null)},
f5K(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.eDj(),m=n.H(0,d)
if(m!=null){n.n(0,d,m)
return m}u=A.f3M(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.jl("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.V(d,!0,!1,!1,!0)}catch(q){n=C.a2(q)
if(x.lW.b(n)){v=n
throw C.y(A.jl("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.VO(v),p,o,J.VO(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bn(n,C.M(n).i("bn<1>")).gM(0))
n.n(0,d,w)
return w},
h3:function h3(d,e){this.a=d
this.b=e},
W4:function W4(d,e){this.a=d
this.b=e},
ju:function ju(){},
ym:function ym(){},
r2:function r2(d){this.a=d},
uW:function uW(d){this.b=d},
wH:function wH(d){this.b=d},
qY:function qY(){},
ye:function ye(d){this.a=d},
w5:function w5(d){this.a=d},
vl:function vl(d,e,f){this.a=d
this.b=e
this.c=f},
R7:function R7(d,e,f){this.c=d
this.a=e
this.b=f},
a_i:function a_i(d,e,f){this.a=d
this.c=e
this.d=f},
adR:function adR(d,e){this.a=d
this.b=e},
dTQ:function dTQ(){},
cCW:function cCW(d){this.a=d
this.b=0},
e_Q:function e_Q(){},
dZf:function dZf(){},
dZg:function dZg(){},
dSe:function dSe(d){this.a=d},
edb(d){var w=D.b.cF(D.b.p(d),C.V("^[vV]",!0,!1,!1,!1),""),v=D.b.cc(w,C.V("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a4(t,"_",".")+D.b.az(w,u)},
a4Y(d){var w,v,u,t,s,r=null,q=$.eEC().bq(A.edb(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eS(v,r,r)
u=w[2]
u.toString
u=C.eS(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eS(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.t
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cOC(v,u,t,s,w==null?D.t:w)},
esN(d){var w,v,u,t,s=A.a4Y(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a5(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a5(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
HE(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a4Y(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.esN(d)
u=A.esN(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.d0W.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a4Y(d)
t.toString
s=A.a4Y(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.edb(d)
return r.length!==0&&r===A.edb(e)},
ee4(d,e){var w,v,u=A.a4Y(d),t=A.a4Y(e)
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
return A.eZr(u.d,t.d)},
fbJ(d){var w=A.a4Y(d)
if(w==null)return null
return new C.aK(w.a,w.b,w.c)},
eZr(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eZs(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eZs(d,e){var w,v=$.eEo().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ad(d,e)}if(u)return-1
if(t)return 1
return D.b.ad(d,e)},
cOC:function cOC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aLu:function aLu(){},
aLv:function aLv(){},
eTH(d){var w,v,u,t,s=C.J(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gatF(),u=u.gT(u);u.t();){t=u.gC(u)
if(s.W(0,t))throw C.y(C.hK(v,"adapters","More than one adapter serves "+t.c+"."))
s.n(0,t,v)}}return s},
T1:function T1(){},
c1D:function c1D(d){this.a=d},
c1E:function c1E(){},
yz:function yz(){},
Xn:function Xn(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a1u:function a1u(d,e,f){this.b=d
this.c=e
this.a=f},
a1v:function a1v(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Xx:function Xx(d,e){this.b=d
this.a=e},
WH:function WH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a6b:function a6b(d,e){this.b=d
this.a=e},
elT(d,e,f,g,h,i,j,k){var w=x.N,v=C.I(e,k.i("it<0,jp>")),u=A.eTH(B.crn),t=x.it,s=C.a([],k.i("o<rS<tS<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.aEg(new A.aKc(C.J(w,k.i("tS<0>")),C.J(w,t),C.J(w,t),new A.lU(s,k.i("lU<tS<0>>")),new A.lU(r,x.cj),new A.lU(q,x.aK),new A.lU(p,x.bo),k.i("aKc<0>")),v,f,new A.c1D(u),j,C.J(x.gA,k.i("Zx<0,jp>")),C.J(w,x.au),C.J(w,x.co),h,!1,k.i("aEg<0>"))},
eML(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("o<it<0,jp>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bI(s.geK(s),A.fbc(),v).by(0)
s=t.x
q=t.z
p.push(A.eHs(J.kB(s.geK(s)),t.r,t.bru(s.geK(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.elT(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
elU(d,e,f){var w,v,u,t,s=A.bxJ(e,"surfaceId"),r=A.bxJ(e,"functionCallId")
if(!(d instanceof A.mg))return d.kk(r,s)
w=null
v=null
if(d.r.length===0){u=A.eMP(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.qg(w,r,t==null?v:t,s)},
eMP(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.R(m,"/")&&!D.b.k(D.b.az(m,1),"/")){w=D.b.az(m,1)
w=C.a4(w,"~1","/")
v=C.a4(w,"~0","~")
if(J.eT(e,v))return new C.W(new A.lo("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eT(e,"version")?o:n
return new C.W(new A.lo("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.eBr().bq(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.W(new A.lo("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a4(t,".","/"))}s=$.eBq().bq(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.bQ(q,1,null,x.N).a5(0,"/"):"/"+r
return new C.W(new A.lo("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bxJ(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.af(J.i5(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.t(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
elW(d){var w,v=null
A:{if(d instanceof A.a6d){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.ay(A.cQ("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.bb(d).q(0)+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return w},
elX(d,e,f){var w,v,u,t=A.eMN(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].ad7(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.lo(r,"invalid_value",d.a,f)],x.w)}return d.atW(u,s+t,f)},
eMN(d){var w,v,u,t,s,r=C.ar(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.R(t,"/"))r.E(0,t)}if(r.a===1)return r.gd1(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.R(s,"/"))return s
return""},
eMO(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.dg(d)
w=w.W(d,u)&&w.W(d,v)}else w=!1
if(w)throw C.y(A.cQ("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aO,null,"/@metadata",null))
w=J.dg(d)
if(w.W(d,u))return new C.W(u,w.h(d,u))
if(t&&w.W(d,v))return new C.W(v,w.h(d,v))
return D.at5},
eMQ(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.dg(d)
if(k.W(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.W(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dS(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.J(u,x.X)
for(k=k.gc3(d),k=k.gT(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.n(0,r,s.b)}u.n(0,"component",i)
if(f!=null)u.n(0,"@catalogId",f)
if(g!=null)u.n(0,"@metadata",g)
if(w!=null)u.n(0,q,w)
if(v!=null)u.n(0,o,v)
return u},
eMM(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.Q(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cQ(v+e+" has a non-string '@path'.",u,t,B.aO,u,f+"/@path",u))
for(s=J.af(s.gcb(d));s.t();){w=s.gC(s)
if(J.E(w,"@path"))continue
s=C.n(w)
throw C.y(A.cQ(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aO,u,f+"/"+C.n(typeof w=="string"?A.elV(w):w),u))}},
elV(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
eMR(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cQ(g+y.u,u,t,B.aO,u,h,u))
if(J.eT(f,"catalogId"))throw C.y(A.cQ(g+y.N,u,t,B.aO,u,h+"/catalogId",u))
for(w=J.af(e.gcb(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.elV(v)
throw C.y(A.cQ(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aO,u,h+"/args/"+w,u))}}},
eUJ(d){return new A.a2S(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
aEg:function aEg(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bxX:function bxX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bxU:function bxU(d){this.a=d},
bxW:function bxW(d,e,f){this.a=d
this.b=e
this.c=f},
bxV:function bxV(d,e,f){this.a=d
this.b=e
this.c=f},
bxK:function bxK(d){this.a=d},
bxI:function bxI(){},
bxQ:function bxQ(){},
bxT:function bxT(){},
bxB:function bxB(d,e){this.a=d
this.b=e},
bxD:function bxD(d,e){this.a=d
this.b=e},
bxE:function bxE(d,e,f){this.a=d
this.b=e
this.c=f},
bxC:function bxC(d){this.a=d},
bxM:function bxM(d){this.a=d},
bxN:function bxN(d){this.a=d},
bxL:function bxL(d){this.a=d},
bxH:function bxH(d){this.a=d},
bxG:function bxG(d){this.a=d},
bxR:function bxR(d){this.a=d},
bxy:function bxy(d,e){this.a=d
this.b=e},
bxz:function bxz(d,e){this.a=d
this.b=e},
bxA:function bxA(d){this.a=d},
bxx:function bxx(d,e,f){this.a=d
this.b=e
this.c=f},
bxw:function bxw(d,e,f){this.a=d
this.b=e
this.c=f},
bxO:function bxO(){},
bxP:function bxP(d,e){this.a=d
this.b=e},
bxS:function bxS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bxF:function bxF(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
a2S:function a2S(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eIa(d){return new A.bfY(d)},
ej5(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pO){w=t.e
v=w==null?d.a:u
v=A.DD(s,e.r,w,e.a,u,v)
s=v}else s=A.DD(s,e.r,u,e.a,u,d.a)
return s},
bfX:function bfX(d,e,f){this.a=d
this.b=e
this.c=f},
bfY:function bfY(d){this.a=d},
em7(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.rE(h,null,x.G),t=k==null?A.rE(null,null,x.b):k
return new A.jq(d,e,f,g,i,j,u,t,new A.caT(w),v,l.i("jq<0>"))},
e4T(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hI(d)&&C.hI(e))return!1
if(d instanceof A.m0&&e instanceof A.m0)return d.u(0,e)
if(d instanceof A.oh&&e instanceof A.oh)return d.u(0,e)
return!1},
dUt(d){var w,v,u
if(d instanceof A.jq)return d.aJ()
if(d instanceof A.oh)return d.aJ()
if(d instanceof A.m0)return A.dUt(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bI(d,A.f5M(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.dUt(u.b))}return w}return d},
f2E(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.Q(d)
v=e.a
u=J.Q(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!u.W(v,s)||!A.e4T(t.b,u.h(v,s)))return!1}return!0},
Zi:function Zi(d,e,f){this.c=d
this.a=e
this.b=f},
jq:function jq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
caT:function caT(d){this.a=d},
ejk(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.ls(d,e,g,i,w,C.ar(v),w,new A.ai1(256,w,C.J(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a8B(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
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
return new A.ls(d,e,l,o,t,s==null?C.ar(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
th(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.J(x.N,x.z)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cQ("Dynamic map keys must be Strings, got "+J.bb(t).q(0)+".",s,"VALIDATION_FAILED",B.aO,s,s,s))
w.n(0,t,u.b)}return w},
ejl(d,e){var w=d.d,v=w.m2()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.e)return e?B.ou:null
if(d.f)return e?B.fl:null
w=d.c
v=w.m2()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return w},
ejn(d,e,f){var w=d.b,v=w.m2()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.c)return f?B.ou:null
if(d.d)return e?B.fl:null
w=d.a
v=w.m2()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
if(x.a.b(w))return w.gB(w)
return w},
e82(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.e82(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.e82(t.b,v.h(e,s)))return!1}return!0}return J.E(d,e)},
e83(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.dg(d)
v=x.N
u=J.bI(w.gcb(d),new A.bhm(),v).by(0)
D.c.er(u)
v=C.J(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.L)(u),++s){r=u[s]
v.n(0,r,A.e83(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e83(v.gC(v)))
return w}return d},
e81(d,e,f){return D.R.bn(C.a7(["name",d,"catalogId",e,"args",A.e83(f)],x.N,x.X),null)},
ejm(d,e){var w=null
if(A.e84(e))return
throw C.y(A.jl("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
e84(d){var w
try{D.R.bn(d,null)
return!0}catch(w){if(C.a2(w) instanceof C.Yz)return!1
else throw w}},
azr(d){var w,v
A:{if(x.j.b(d)){w=C.fM(J.bI(d,A.f6p(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.ko(J.mN(d,new A.bhq(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.ko(J.mN(d,new A.bhr(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eZD(d){return A.A5(d,B.fl)},
A5(d,e){if(d===e)return!0
if(x.j.b(d))return J.iR(d,new A.dQH(e))
if(x.f.b(d))return J.iR(J.i5(d),new A.dQI(e))
return!1},
dVe(d){var w,v,u
if(d===B.fl||d===B.ou)return null
if(!A.A5(d,B.fl)&&!A.A5(d,B.ou))return d
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.dVe(v.gC(v)))
return w}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dVe(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dVe(u.b))}return w}return d},
eUA(d,e){return new A.a2E(d,e)},
efL(d){var w=d
for(;;){if(!(w instanceof A.RC))break
w=w.a}return w},
e1h(d){var w=A.efL(d)
return w instanceof A.mO&&w.r===B.RB},
f6j(d,e,f,g,h,i,j){var w,v=null,u=A.b8G(d.x),t=j==null?v:j.ch,s=d.gc1w(),r=$.eha()
C.h4(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.ai1(d.at,w,C.J(x.N,x.dI))
r.n(0,d,w)
r=w}else r=w
return A.a8B(d.z,new A.dZV(d),e,r,s,"\x00inherit",v,g,new A.dZW(d),t===!0,!1,h,i,j,v,u,v)},
evU(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.R(e,"@"))if(f.ch){w=A.jl("Function '"+e+y.Y,v,u,B.RB,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.RB:v
throw C.y(A.jl("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
WS(d){return new A.beT(d)},
e7H(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.awk("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.evU(m,e,g)
s=A.ee1(m.c,f)
w=x.G.b(s)&&s!==f?C.bP(s,x.N,x.z):f
r=A.eiH(d,m,w)
q=J.Q(r)
if(q.gbA(r))throw C.y(A.jl("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.e3(r,new A.beU(),x.N).a5(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ad(0,B.bS)>=0&&!D.b.R(e,"@")?g.TX(d.a,A.WS(d)):g
if(!p)return m.a8Y(w,v)
try{q=m.a8Y(w,v)
return q}catch(o){u=C.a2(o)
t=C.ak(o)
q=A.eUA(u,t)
throw C.y(q)}},
eHx(d,e){var w,v,u=$.eEx()
C.h4(d)
w=u.a.get(d)
if(w==null){w=new C.rj(x.gq)
u.n(0,d,w)}u=J.Q(w)
v=u.h(w,e)
if(v==null){v=A.eHw(d,e)
u.n(w,e,v)
u=v}else u=v
return u},
eHu(d,e){var w,v,u=$.eD2()
C.h4(d)
w=u.a.get(d)
if(w==null){w=new C.rj(x.gq)
u.n(0,d,w)}u=J.Q(w)
v=u.h(w,e)
if(v==null){v=A.e4z(e.c,d.gad2(),d.gKF(),null)
u.n(w,e,v)
u=v}else u=v
return u},
eHw(d,e){var w,v=A.eHu(d,e),u=$.eh9()
C.h4(e)
w=u.a.get(e)
if(w!=null&&w.gbA(w))v=A.eHy(v,w)
u=d.f.ad(0,B.bS)
if(u<0)return v
return x.G.a(A.e7G(v))},
eHy(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.t(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.c9(d,w,v)
t=C.J(w,v)
for(s=J.dr(n),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.n(0,q,p?C.a7(["anyOf",[r,B.Ry]],w,v):r)}u.n(0,o,t)
return u},
eiH(d,e,f){var w,v,u=C.J(x.N,x.X)
for(w=J.dr(f),w=w.gT(w);w.t();){v=w.gC(w)
u.n(0,v.a,A.e7F(v.b))}return A.eHv(d,e,u)},
eHv(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.ar(m)
for(w=C.M(f).i("bu<1,2>"),v=new C.bu(f,w).gT(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.eHx(d,e)
if(l.a===0)return A.aI0(t,f,!1)
s=J.t(t,n)
v=x.X
r=C.c9(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.af(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.n(0,n,q)}m=C.J(m,v)
for(l=new C.bu(f,w).gT(0);l.t();){u=l.d
w=u.b
if(w!=null)m.n(0,u.a,w)}return A.aI0(r,m,!1)},
e7F(d){var w,v,u
A:{if(d instanceof A.iF){w=d.aJ()
break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e7F(v.gC(v)))
break A}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.e7F(u.b))}break A}w=d
break A}return w},
e7G(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.Q(d)
u=v.h(d,"type")
if(u==null)v=v.W(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a7(["anyOf",C.a([d,B.d1Q],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.eHt(q)}else q=!1
s=s.b
w.n(0,r,q?s:A.e7G(s))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e7G(v.gC(v)))
break A}w=d
break A}return w},
eHt(d){return J.iR(d,new A.beS())},
ls:function ls(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
bhS:function bhS(){},
bhT:function bhT(){},
bhn:function bhn(d,e){this.a=d
this.b=e},
bho:function bho(){},
bhp:function bhp(d,e){this.a=d
this.b=e},
bhK:function bhK(d,e,f){this.a=d
this.b=e
this.c=f},
bhL:function bhL(d){this.a=d},
bhM:function bhM(d){this.a=d},
bhN:function bhN(d){this.a=d},
bhJ:function bhJ(d){this.a=d},
bhI:function bhI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bhG:function bhG(d){this.a=d},
bhH:function bhH(d){this.a=d},
bhQ:function bhQ(d){this.a=d},
bhP:function bhP(d,e){this.a=d
this.b=e},
bhR:function bhR(d,e,f){this.a=d
this.b=e
this.c=f},
bhO:function bhO(d){this.a=d},
bhl:function bhl(d,e,f){this.a=d
this.b=e
this.c=f},
bhj:function bhj(d,e,f){this.a=d
this.b=e
this.c=f},
bhi:function bhi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhk:function bhk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhh:function bhh(d,e){this.a=d
this.b=e},
bhm:function bhm(){},
bhq:function bhq(){},
bhr:function bhr(){},
bhV:function bhV(d){this.a=d},
bhs:function bhs(){},
bhu:function bhu(d,e){this.a=d
this.b=e},
bhF:function bhF(d,e,f){this.a=d
this.b=e
this.c=f},
bhB:function bhB(d,e){this.a=d
this.b=e},
bhC:function bhC(d,e){this.a=d
this.b=e},
bhD:function bhD(d){this.a=d},
bhE:function bhE(d){this.a=d},
bhv:function bhv(d,e){this.a=d
this.b=e},
bhx:function bhx(d,e,f){this.a=d
this.b=e
this.c=f},
bhy:function bhy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhz:function bhz(){},
bhA:function bhA(d,e){this.a=d
this.b=e},
bhw:function bhw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bhU:function bhU(d){this.a=d},
bht:function bht(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aUs:function aUs(d){this.a=d},
dQH:function dQH(d){this.a=d},
dQI:function dQI(d){this.a=d},
a2E:function a2E(d,e){this.a=d
this.b=e},
c39:function c39(d){this.a=d
this.b=!1},
cv6:function cv6(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a1Q:function a1Q(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
ai1:function ai1(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dZV:function dZV(d){this.a=d},
dZW:function dZW(d){this.a=d},
aZN:function aZN(){},
beT:function beT(d){this.a=d},
beU:function beU(){},
beS:function beS(){},
eZm(d){var w,v,u
if(C.hI(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.k.q(d)
if(x.f.b(d)||x.j.b(d))try{v=D.R.bn(d,null)
return v}catch(u){return d}return d},
eLa(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.BK||o==null)return d
w=x.N
v=x.o
u=new A.kO(B.BK,C.a7(["label",new A.kO(B.m0,r,r,!1,!0),"description",new A.kO(B.m0,r,r,!1,!0),"hidden",new A.kO(B.m0,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tK){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tK
t=s}}w=C.c9(o,w,v)
w.n(0,"@accessibility",u)
if(!o.W(0,p))w.n(0,p,u)
if(t)w.n(0,"@checks",new A.kO(B.tK,r,r,!1,!1))
if(t&&!o.W(0,q))w.n(0,q,new A.kO(B.tK,r,r,!1,!1))
return new A.kO(B.BK,w,r,!1,!1)},
dUy(d){if(x.j.b(d))return C.fM(J.bI(d,A.f7U(),x.z),x.X)
if(x.G.b(d))return new C.mC(J.mN(d,new A.dUz(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.mC(J.mN(d,new A.dUA(),x.z,x.X),x.cq)
return d},
f0B(d){var w=J.t(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
f0K(d){var w=J.t(d,"type"),v=J.fV(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
f0C(d){var w=J.t(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.iR(w,new A.dSv())
return!1},
f0w(d){var w,v=J.t(d,"properties"),u=!1
if(x.f.b(v)){w=J.Q(v)
if(w.gD(v)===1)u=w.W(v,"event")||w.W(v,"functionCall")}return u},
DV:function DV(d,e){this.a=d
this.b=e},
kO:function kO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
oh:function oh(d,e,f){this.a=d
this.b=e
this.c=f},
aBW:function aBW(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bpi:function bpi(d){this.a=d},
bpM:function bpM(d,e,f){this.a=d
this.b=e
this.c=f},
bpA:function bpA(d,e,f){this.a=d
this.b=e
this.c=f},
bpl:function bpl(d,e,f){this.a=d
this.b=e
this.c=f},
bpm:function bpm(d,e){this.a=d
this.b=e},
bpu:function bpu(d){this.a=d},
bpn:function bpn(){},
bpv:function bpv(d,e){this.a=d
this.b=e},
bpo:function bpo(d,e,f){this.a=d
this.b=e
this.c=f},
bpp:function bpp(d){this.a=d},
bpj:function bpj(d){this.a=d},
bpk:function bpk(){},
bpx:function bpx(d,e,f){this.a=d
this.b=e
this.c=f},
bpz:function bpz(d,e,f){this.a=d
this.b=e
this.c=f},
bpy:function bpy(d,e){this.a=d
this.b=e},
bpq:function bpq(){},
bpw:function bpw(d,e){this.a=d
this.b=e},
bpr:function bpr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bps:function bps(d){this.a=d},
bpt:function bpt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpC:function bpC(d){this.a=d},
bpD:function bpD(d,e){this.a=d
this.b=e},
bpE:function bpE(d,e){this.a=d
this.b=e},
bpF:function bpF(d,e){this.a=d
this.b=e},
bpG:function bpG(d,e){this.a=d
this.b=e},
bpH:function bpH(d,e){this.a=d
this.b=e},
bpB:function bpB(){},
bpI:function bpI(d,e){this.a=d
this.b=e},
bpJ:function bpJ(d,e){this.a=d
this.b=e},
bpK:function bpK(d,e){this.a=d
this.b=e},
bpL:function bpL(){},
bph:function bph(d,e,f){this.a=d
this.b=e
this.c=f},
bpg:function bpg(d,e,f){this.a=d
this.b=e
this.c=f},
dUz:function dUz(){},
dUA:function dUA(){},
dSv:function dSv(){},
eNn(d,e){var w=null,v=A.rE(w,w,e.i("ny<0>?")),u=e.i("jq<0>"),t=x.N,s=e.i("cv<jq<0>>")
v=new A.acl(d,1e4,v,C.J(u,e.i("amp<0>")),C.J(x.U,u),C.J(t,s),C.ar(u),C.J(t,s),C.ar(u),C.J(x.ot,x.C),C.ar(t),C.ar(t),e.i("acl<0>"))
v.bcy(d,w,w,e)
return v},
ecF(d){return C.hb(d,C.V("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dR4(),null)},
etV(d,e,f){var w,v=C.V("/+$",!0,!1,!1,!1),u=C.a4(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.ecF(d):A.ecF(d)+"-["+A.ecF(u)+"]"
return f>1?w+"#"+f:w},
edt(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.e4T(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.al(u)===J.al(e)
t=C.abt(J.al(e),new A.dUD(v,u,e),!0,x.X)
return v.a?d:new I.m4(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.al(u)===J.al(e)
t=C.J(x.N,x.X)
for(r=J.dr(e),r=r.gT(r);r.t();){q=r.gC(r)
p=C.bl(q.a)
o=w?null:J.t(u,p)
n=A.edt(o,q.b)
t.n(0,p,n)
if(!v||!J.eT(u,p)||!A.e4T(n,o))s=!1}return s?d:new C.mC(t,x.bj)}return e},
amp:function amp(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
acl:function acl(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
bAe:function bAe(d){this.a=d},
bzY:function bzY(d,e){this.a=d
this.b=e},
bAf:function bAf(d){this.a=d},
bzX:function bzX(d,e){this.a=d
this.b=e},
bAg:function bAg(d){this.a=d},
bAc:function bAc(){},
bAd:function bAd(d){this.a=d},
bAh:function bAh(d){this.a=d},
bAa:function bAa(d){this.a=d},
bA0:function bA0(d){this.a=d},
bA1:function bA1(d){this.a=d},
bA2:function bA2(d){this.a=d},
bA3:function bA3(d){this.a=d},
bA4:function bA4(d,e){this.a=d
this.b=e},
bA_:function bA_(d,e){this.a=d
this.b=e},
bAb:function bAb(d){this.a=d},
bzU:function bzU(d){this.a=d},
bzV:function bzV(d){this.a=d},
bzW:function bzW(d){this.a=d},
bzZ:function bzZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bA7:function bA7(d,e,f){this.a=d
this.b=e
this.c=f},
bA9:function bA9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bA8:function bA8(d,e){this.a=d
this.b=e},
bA6:function bA6(d){this.a=d},
bA5:function bA5(d,e){this.a=d
this.b=e},
dR4:function dR4(){},
dUD:function dUD(d,e,f){this.a=d
this.b=e
this.c=f},
edE(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.edE(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.edE(t.b,v.h(e,s)))return!1}return!0}return J.E(d,e)},
edF(d){var w
if(x.j.b(d))return C.e7(J.bI(d,A.fbP(),x.X))
if(x.f.b(d)){w=J.dr(d)
return C.emh(w.e3(w,new A.dV5(),x.X))}return J.aS(d)},
m0:function m0(d){this.a=d},
a1O:function a1O(d,e){this.c=d
this.a=e},
dV5:function dV5(){},
blJ:function blJ(d){this.a=d},
bKg:function bKg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bKk:function bKk(d){this.a=d},
bKp:function bKp(d,e){this.a=d
this.b=e},
bKm:function bKm(d){this.a=d},
bKl:function bKl(d){this.a=d},
bKn:function bKn(){},
bKo:function bKo(d){this.a=d},
bKh:function bKh(d){this.a=d},
bKi:function bKi(d,e){this.a=d
this.b=e},
bKj:function bKj(d){this.a=d},
f75(d){var w
for(w=d.x,w=w.gc3(w),w=w.gT(w);w.t();)w.gC(w)
return C.J(x.N,x.dx)},
fbx(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.hb(d,C.V("\\[(\\d+)\\]",!0,!1,!1,!1),new A.e4o(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a4(t,"~","~0")
r.push("/"+C.a4(s,"/","~1"))}}return D.c.hz(r)},
f5w(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.J(w,w)
for(u=C.e8S(d,g,C.a5(d).c),u=new C.Y4(J.af(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.Q(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.n(0,o,C.bl(p?n:q))}w=C.J(w,w)
for(m=0;m<d.length;++m){l=J.t(d[m],"id")
if(typeof l=="string")w.n(0,l,"/components/"+m)}k=new A.dZi(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.L)(g),++i)k.$2(g[i],null)},
f5O(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bA(f))return!0
w=C.ar(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.L)(d),++u){s=J.t(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.L)(d),++u)if(A.et2(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.cc(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.af(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.etu(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
edB(d){return"["+J.bI(d,new A.dV_(),x.N).a5(0,", ")+"]"},
et2(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.Q(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.t(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.lN(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.edB(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.lo(i,m,v,a1))
return new A.mg(i,C.fM(l,x.v),v,m,n,a1,n)}for(l=J.af(A.f2d(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.fbx(s.b)
o=A.etu(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.mg)return o}return n},
etu(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.Q(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.lN(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.edB(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.lo(j,s,w,k))
return new A.mg(j,C.fM(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.lN(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.edB(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.lo(u,r,w,k))
return new A.mg(u,C.fM(q,x.v),w,r,t,k,t)}return t},
f5y(d){var w,v,u,t=null,s=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v){u=J.t(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.DC("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aO,t,t,t))}},
ewH(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.M(d),v=C.cc(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.af(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.DC("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aO,k,k,k))}}v=x.N
q=C.ar(v)
p=new A.e_8(50,C.ar(v),q,e,d)
o=C.I(d,w.c)
D.c.er(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.L)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cs(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.L)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
ewh(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.DC("Missing root component: No component has id='"+w+"'",k,j,D.t,B.aO,k,k,k))
if(!f.b){t=C.I(d,C.M(d).c)
D.c.er(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.L)(t),++r){q=t[r]
for(p=J.af(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.DC("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aO,k,k,k))}}}m=A.ewH(d,e,v,k,w)
if(!f.a&&u){u=d.c6(m)
l=C.I(u,C.M(u).c)
D.c.er(l)
if(l.length!==0)throw C.y(A.DC("Component '"+D.c.gM(l)+"' is not reachable from '"+w+"'",k,j,l,B.aO,k,k,k))}A.eZe(d,e,v,1e4,w)},
eZe(d,e,f,g,h){var w,v,u,t=new A.dQk(C.J(x.N,x.S),e,d,g)
if(f)for(w=C.cc(d,d.r,C.M(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
ewi(d){var w=A.f0e(d)
new A.dZl(w).$4$inDataValue(d,null,0,!1)},
f0e(d){var w
A:{w=J.t(d,"version")
break A}if(typeof w!="string")return!1
w=A.b8G(w)
w=w==null?null:w.ad(0,B.bS)>=0
return w===!0},
f2d(d,e){var w=J.t(d,"component")
if(typeof w!="string")return B.adf
return A.avi(d,e.h(0,w))},
e4o:function e4o(){},
dZi:function dZi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dZj:function dZj(d){this.a=d},
dZk:function dZk(d){this.a=d},
dV_:function dV_(){},
e_8:function e_8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dQk:function dQk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dZl:function dZl(d){this.a=d},
eek(d){var w,v=d.gasK(),u=$.eF4()
C.h4(v)
w=u.a.get(v)
if(w==null){w=A.f3h(v)
u.n(0,v,w)
u=w}else u=w
return u},
f3h(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.J(h,g)
for(w=d.a,w=w.gc3(w),w=w.gT(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.J(h,u)
for(r=J.dr(t.b),r=r.gT(r);r.t();){q=r.gC(r)
p=q.b
if(A.ecq(p))s.n(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.ar(h)
for(q=s.$ti.i("qd<1,2>"),p=new C.qd(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.x4)r.E(0,o.a)}p=C.ar(h)
for(n=new C.qd(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.x4))p.E(0,o.a)}n=C.J(h,v)
for(s=new C.qd(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.EO){l=m.a
q=o.a
k=C.ar(h)
for(j=l.gc3(l),j=j.gT(j);j.t();){i=j.gC(j)
if(A.ecq(i.b))k.E(0,i.a)}n.n(0,q,k)}}f.n(0,t,new A.uD(r,p,n))}return C.ko(f,h,g)},
ecq(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.wE
v=q
if(w){v=d.a
u=v
u=C.hI(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.EO
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.iR(r.geK(r),A.f5N())
break A}if(d instanceof A.x4){u=!0
break A}u=q}return u},
avi(d,e){return new C.jz(A.f5L(d,e),x.gN)},
f5L(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$avi(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dr(w),r=r.gT(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.w8(A.dTY(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dTY(d,e,f){return new C.jz(A.f1S(d,e,f),x.gN)},
f1S(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dTY(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.E8(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.Q(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.w8(A.dTY(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cK(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.E8(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gM(D.c.gM(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gc3(n),q=q.gT(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.w8(A.dTY(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
uD:function uD(d,e,f){this.a=d
this.b=e
this.c=f},
E8:function E8(d,e){this.a=d
this.b=e},
e4z(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.t(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.c9(e,w,v)
t=C.J(w,v)
s=J.t(e,p)
if(n.b(s))t.v(0,J.cK(s,w,v))
t.v(0,J.cK(o,w,v))
u.n(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.J(n,w)
q=x.G.a(new A.cLb(r,f,g,v,C.J(n,n)).a6s(d,new A.Ty(r,"catalog")))
if(v.a===0)return q
u=C.c9(q,n,w)
w=C.J(n,w)
n=x.b.a(J.t(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.n(0,p,w)
return u},
b7u(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.ar(x.N):f
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.b7u(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cK(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/")){r=D.b.R(s,"#/$defs/")
if(r&&B.I8.k(0,D.c.gM(D.b.az(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a5k(e,D.b.az(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.l2("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cK(q,v,u)
p=C.cs(m,v)
p.E(0,s)
o=A.b7u(r,e,p)
if(!w.b(o))return t
w=C.c9(J.cK(o,v,u),v,u)
for(v=t.gc3(t),v=v.gT(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.n(0,r,A.b7u(u.b,e,m))}return w}w=C.J(v,u)
for(v=t.gc3(t),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b7u(u.b,e,m))}return w},
a5k(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.R(e,"/"))return o
for(w=C.bQ(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.b8(w,w.gD(0),v.i("b8<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a4(r,"~1","/")
q=C.a4(r,"~0","~")
if(t.b(s)){r=J.dg(s)
if(!r.W(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.be(q,o)
if(p==null||p<0||p>=J.al(s))return o
s=J.t(s,p)}else return o}return s},
Ty:function Ty(d,e){this.a=d
this.b=e},
cLb:function cLb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eq1(d,e,f){return new A.a1x(d,!1,!1,e,f)},
a1x:function a1x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
eNJ(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ad(0,B.bS),u=(w?d.f:g).ad(0,B.bS),t=A.b7e(u>=0?B.tA:B.bS)
u=t
t=A.b7e(w?d.f:g)
w=t
return new A.Zx(d,w,f,v>=0,u,h.i("@<0>").cA(i).i("Zx<1,2>"))},
eNO(d,e,f){var w,v,u,t,s,r,q
for(w=J.dg(d),v=0;v<4;++v){u=B.cmM[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.W(d,q)&&w.W(d,s)){u=C.n(q)
A.BZ("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
eNL(d,e,f){var w,v,u,t
for(w=J.dr(d),w=w.gT(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a4(u,"~","~0")
A.e9L(v,f,"/"+C.a4(u,"/","~1"))}},
eNT(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.Q(d)
v=w.h(d,s)
if(v==null)w=w.W(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.t(d,s)
for(r=J.af(J.ig(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.xQ(u,!1))throw C.y(A.cQ("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aO,t,"/"+e+"/extensions/"+A.aFy(C.n(u)),t))}}},
BZ(d,e,f){var w=null
return C.ay(A.cQ(f,w,"VALIDATION_FAILED",C.a([A.NQ(e,f,d,w)],x.w),w,d,w))},
e9L(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.Q(d),v=f+"/",u=0;u<w.gD(d);++u)A.e9L(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.Q(d)
t=w.h(d,"@call")
if(typeof t=="string")A.eNM(d,t,e,f)
for(w=w.gc3(d),w=w.gT(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a4(r,"~","~0")
q=v+C.a4(r,"/","~1")}else q=f
A.e9L(s.b,e,q)}},
eNM(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.Q(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cQ(r+" has non-object 'args'.",u,t,B.aO,u,A.Zy(g,"/args"),u))
if(D.b.R(e,"@")){A.eNN(d,e,w,r,g)
return}if(!A.xQ(e,!1))throw C.y(A.cQ(r+" does not name a valid UAX #31 identifier.",u,t,B.aO,u,A.Zy(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cQ(r+" has a non-string 'catalogId'.",u,t,B.aO,u,A.Zy(g,"/catalogId"),u))
if(x.f.b(w))A.eNK(w,r,g)},
eNK(d,e,f){var w,v
for(w=J.af(J.ig(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.xQ(v,!1))throw C.y(A.cQ(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aO,null,A.Zy(f,"/args/"+A.aFy(C.n(v))),null))}},
eNN(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cQ(g+y.u,u,t,B.aO,u,A.Zy(h,""),u))
if(J.eT(d,"catalogId"))throw C.y(A.cQ(g+y.N,u,t,B.aO,u,A.Zy(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.af(J.ig(f));w.t();){v=w.gC(w)
if(!J.E(v,"offset"))throw C.y(A.cQ(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aO,u,A.Zy(h,"/args/"+A.aFy(C.n(v))),u))}},
Zy(d,e){return d.length===0?null:d+e},
eNR(d,e){var w,v,u=A.eq2(d),t=e+new C.ab(u,new A.bBY(),C.M(u).i("ab<b6.E,c>")).hz(0)
if(A.aLy(d)===B.JK){u=$.eBy()
w=C.bh(J.t(d,"details"))
v=u.bq(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a4(u,"~","~0")
return t+"/"+C.a4(u,"/","~1")}}return t.length===0?"/":t},
emx(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.cW(d),v=w.gT(d);v.t();){u=v.gC(v)
t=A.aLy(u)
if(!(t===B.JM||t===B.JL||t===B.VW))q.push(u)}for(w=w.gT(d);w.t();){v=w.gC(w)
u=A.aLy(v)
if(u===B.JM||u===B.JL||u===B.VW)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.L)(q),++s){r=q[s]
u=A.eNR(r,e)
t=A.aLy(r)===B.JK?"missing_field":"invalid_value"
w.push(new A.lo(u,t,A.aLz(r),null))}return w},
emy(d,e,f){var w,v,u,t,s,r,q,p=J.Q(d)
if(p.gae(d))return
w=A.emx(d,f)
v=x.N
u=C.ar(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.L)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd1(0)
else q=f.length===0?"/":f
throw C.y(A.cQ(e+": "+p.e3(d,new A.bC0(),v).a5(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
aFy(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
eNQ(d){var w=x.N,v=C.ar(w),u=J.t(d,"$defs")
A:{if(x.f.b(u)){w=J.cK(u,w,x.X)
break A}w=B.mM
break A}new A.bBX(C.ar(x.X),v,w).$1(d)
return v},
eNW(d,e,f){var w,v,u,t,s=x.N,r=C.ar(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.L)(e),++v){u=e[v]
if(!f.W(0,u))r.E(0,u)}t=J.t(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.c9(J.cK(t,s,w),s,w)
break A}w=C.J(s,x.X)
break A}r=new A.bC1(C.ar(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.c9(r,s,x.X)
s.n(0,"$defs",w)
return s},
eNP(d){var w,v,u,t="unevaluatedProperties"
if(!J.E(J.t(d,"type"),"object"))return d
w=C.c9(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.n(0,t,u==null?!1:u)
return w},
eNV(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.Q(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.c9(w.mN(d,u,t),u,t)
u=[]
for(w=J.af(v);w.t();){s=w.gC(w)
r=A.eNS(s,e)
r=A.eNU(r==null?s:r)
u.push(r==null?s:r)}t.n(0,"oneOf",u)
return t},
eNU(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.Q(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.t(v,"args")))return null
s=x.N
u=x.X
w=C.c9(w.mN(d,s,u),s,u)
u=C.c9(J.cK(v,s,u),s,u)
u.n(0,"args",C.a7(["type","object"],s,s))
w.n(0,t,u)
return w},
eNS(d,e){var w
if(!x.f.b(d)||J.al(d)!==1)return null
w=J.t(d,"$ref")
if(typeof w!="string"||!D.b.R(w,"#/"))return null
return A.a5k(e,D.b.az(w,1))},
aFx(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dg(d),u=v.gc3(d),u=u.gT(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.E(s,r)&&J.E(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.n(0,C.n(s),A.aFx(t.b))}if(J.E(v.h(d,"format"),"uri")&&!v.W(d,r))w.n(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.aFx(v.gC(v)))
break A}w=d
break A}return w},
bBZ(d){var w,v,u
A:{if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.n(u.a),A.bBZ(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.bBZ(v.gC(v)))
break A}w=d
break A}return w},
Zx:function Zx(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bBW:function bBW(){},
bBY:function bBY(){},
bC0:function bC0(){},
bBX:function bBX(d,e,f){this.a=d
this.b=e
this.c=f},
bC1:function bC1(d,e,f){this.a=d
this.b=e
this.c=f},
bC_:function bC_(d){this.a=d},
a65:function a65(d,e){this.c=d
this.a=e},
aM3:function aM3(){var _=this
_.e=_.d=$
_.c=_.a=null},
c2O:function c2O(d){this.a=d},
aZz:function aZz(d,e){this.c=d
this.a=e},
b3R:function b3R(){},
f3J(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.i
break
case"end":w=D.d6
break
default:w=D.as
break}return w},
ex2(d,e){var w=J.Q(e),v=A.OD(w.h(e,"justify"))
v=A.eK0(B.cgh,x.b7).h(0,v)
if(v==null)v=D.d
return new A.aks(d,v,A.f3J(A.OD(w.h(e,"align"))),A.eIg(e,"children"),null)},
f1x(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dSU.k(0,A.OD(J.t(e,"variant")))
break A}w=!1
break A}return w},
f2J(d){var w,v,u
if(d.f!==B.o3)return B.dBU
w=d.r.cw()
v=A.eIf(J.t(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.k.a6(Math.min(v,1e4)*100)):0
return new C.W(u,A.f1x(d.c,w))},
aks:function aks(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aRH:function aRH(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
ciV:function ciV(d){this.a=d},
ciX:function ciX(){},
ciW:function ciW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ciY:function ciY(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b47:function b47(){},
fdU(d,e,f){var w,v,u,t,s,r,q=A.f1e(C.hb(A.f_c(d),$.eE5(),new A.e5w(),null),e)
for(w=$.eDD(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.hb(q,r,new A.e5x(u),null)}return A.f2K(q,f)},
f1e(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.eEs()
t=C.h2(v,u,"",0)
s=$.eDx().bq(t)
if(s instanceof C.Ub){v=s.b
r=A.f3o(D.b.az(t,v.index+v[0].length))
q=v[1].length
t=e?C.fg(57360+q)+r+C.fg(57360):r}else if(e){v=$.eE4()
t=C.e5H(t,v,new A.dTx(),0)}o[w]=t}if(!e)return D.c.a5(o,"\n")
p=D.c.kd(o,new A.dTy())
if(p<0)return""
return D.c.a5(D.c.e0(o,p,D.c.aX5(o,new A.dTz())+1),"\n")},
f3o(d){var w,v=D.b.G2(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.p(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.p(D.b.Z(v,0,t)):D.b.p(v)},
f2K(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.eC("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dUB(j,k,new A.dUC(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.fg(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.fg(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.e0M)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.fg(t)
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
d=p}return C.bE(m,m,m,m,m,m,m,m,m,m,d==null?C.bl(d):d)}return v===0?B.e0P:C.bE(k,m,m,m,m,m,m,m,m,m,m)},
b6t(d,e){return new C.W(C.fg(d),C.fg(e))},
f02(d){return C.hb(d,$.eEr(),new A.dSg(),null)},
f_c(d){return C.hb(d,$.eEc(),new A.dR5(),null)},
e5w:function e5w(){},
e5x:function e5x(d){this.a=d},
dTx:function dTx(){},
dTy:function dTy(){},
dTz:function dTz(){},
dUC:function dUC(d,e){this.a=d
this.b=e},
dUB:function dUB(d,e,f){this.a=d
this.b=e
this.c=f},
dSg:function dSg(){},
dR5:function dR5(){},
f4w(d,e,f,g){var w,v,u,t,s=null,r=J.Q(f),q=A.OD(r.h(f,"text"))
if(q==null)q=""
w=new A.dXl(C.aw(d).ok)
v=new A.dXk()
u=w.$1(A.OD(r.h(f,"variant")))
r=u==null
if(r)d.a0(x.bI)
t=A.fdU(q,r,new A.dXj(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eP(t,s,s,s,v.$1(u),s)
return r},
dXl:function dXl(d){this.a=d},
dXk:function dXk(){},
dXj:function dXj(d,e){this.a=d
this.b=e},
WZ:function WZ(d,e,f){this.f=d
this.b=e
this.a=f},
acj:function acj(d){this.a=d},
k5:function k5(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
awl:function awl(d,e){this.a=d
this.b=e},
ekc(d){var w=d.a0(x.oP)
return w==null?null:w.f},
a9F:function a9F(d,e,f){this.f=d
this.b=e
this.a=f},
e9D(d,e,f){return new A.Qr(d,f,e,new A.acj(d.a))},
ew1(d,e,f){A.ekc(d)
return null},
eYM(d,e,f){if(e.f===B.o3)return A.e9D(e,null,f)
A.ew1(d,e,f)
return null},
fdx(d,e,f){return null},
eYO(d,e){var w,v,u,t=null,s=e.r.cw(),r=d.a0(x.lY),q=A.euT(e,s,r==null?t:r.f),p=A.edm(e,q,"label"),o=A.edm(e,q,"description"),n=A.edm(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.f29(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.ew(w,C.b5(t,t,t,new C.hr(new A.WZ(new A.dPG(e),new A.aj7(e,s,t),t),new A.JQ(e.e)),v,t,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.S,t),t)},
f0o(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.ee4(u,"1.0")
return w>=0}return!1},
euT(d,e,f){var w=J.Q(e),v=w.h(e,"@accessibility")
if(v instanceof A.m0)v=v.a
if(v!=null)return v
if(A.f0o(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.m0?w.a:w},
euX(d,e){var w=e instanceof A.m0?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.SV(w,0)
return w},
edm(d,e,f){var w
if(!x.f.b(e))return null
w=A.OD(A.euX(d,J.t(e,f)))
return w==null||w.length===0?null:w},
f29(d,e,f){var w
if(!x.f.b(e))return!1
w=A.eIe(A.euX(d,J.t(e,f)))
return w===!0},
Qr:function Qr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aV4:function aV4(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cx1:function cx1(d){this.a=d},
cx0:function cx0(d){this.a=d},
dPG:function dPG(d){this.a=d},
aj7:function aj7(d,e,f){this.c=d
this.d=e
this.a=f},
aOF:function aOF(){this.c=this.a=this.d=null},
c99:function c99(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c98:function c98(d){this.a=d},
b3Y:function b3Y(){},
b4l:function b4l(){},
e1U(d,e,f){var w,v={}
v.a=!1
w=d.ln(0,new A.e1V(v,e,f))
v.a=!0
return w},
e1V:function e1V(d,e,f){this.a=d
this.b=e
this.c=f},
RD:function RD(){},
bQe:function bQe(d){this.a=d},
bQd:function bQd(){},
bQf:function bQf(){},
ag9:function ag9(d,e,f){this.f=d
this.b=e
this.a=f},
eIQ(d,e){return new A.q2(d,e)},
eju(d){var w,v,u,t,s,r,q=null,p=$.eAq().bq(d)
if(p==null)throw C.y(C.eM(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.eUr(w,q)
if(s==null)C.ay(C.eM("Could not parse BigInt",w,q))
r=t==null?0:-C.eS(t,q,q)
return new A.q2(s,r+u.length)},
e87(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.W(d,new A.q2(e.a.aY(0,$.e6H().aYq(v-u)),v))
break A}if(v<u){w=new C.W(new A.q2(d.a.aY(0,$.e6H().aYq(u-v)),u),e)
break A}w=new C.W(d,e)
break A}return w},
q2:function q2(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
bic:function bic(d){this.a=d},
ejY(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
e8p(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
eJM(d,e){if(d.charCodeAt(0)<128){if(A.e8p(d)||d==="-"){$.OY=B.IF
return!0}if(A.ejY(d)){$.OY=B.U1
return!0}return!1}$.OY=B.IF
return!0},
eJN(d,e){if(d.charCodeAt(0)<128){if(A.e8p(d)){$.OY=B.IF
return!0}if(A.ejY(d)){$.OY=B.U1
return!0}$.OY=B.avx
return!1}$.OY=B.IF
return!0},
ejZ(d,e){var w,v,u=$.ik,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.e8p(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.df("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.ik+1
$.ik=s}return $.ik>u},
ek0(d,e){var w,v,u=$.ik
if(!A.eJN(d[u],!0))return!1
w=$.ik=$.ik+1
v=d.length
for(;;){if(!(w<v&&A.eJM(d[w],!0)))break
w=$.ik+1
$.ik=w}w=$.ik
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
eJO(d,e,f){var w,v
if(!A.ek0(d,!0))return!1
w=$.ik
v=d.length
if(w<v&&d[w]==="."){do{++w
$.ik=w
if(w===v)return!1
if(!A.ek0(d,!0))return!1
w=$.ik}while(w<v&&d[w]===".")}else return!1
if($.OY===B.U1)return!1
return!0},
eJQ(d,e){var w,v,u,t=$.ik=$.ik+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.ik=t}if(t>=w||d[t]!=='"')return!1
$.ik=t+1
return!0},
ek_(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.ik
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.ik=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.ik=v+1}return q===4},
eJP(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.ik,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.ik=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.ik=t
if(!A.ek_(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.ik=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
e8q(d,e,f){var w,v,u,t
$.ik=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eJQ(d,!0)||$.ik>=w)return!1}else{if(!A.ejZ(d,!0)||$.ik>=w)return!1
while(v=$.ik,d[v]==="."){++v
$.ik=v
if(v>=w)return!1
if(!A.ejZ(d,!0))return!1
if($.ik>=w)return!1}}v=$.ik
u=v+1
t=!0
if(u<w)if(v<=64){$.ik=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.eJO(d,!1,!0))return!1
return $.ik===w}v=$.ik=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.az(d,v-1).toLowerCase(),"ipv6:")){$.ik=v+5
if(!A.eJP(d))return!1}else if(!A.ek_(d))return!1
v=$.ik
if(v<w){u=$.ik=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
ag4:function ag4(d,e){this.a=d
this.b=e},
P1:function P1(d,e){this.a=d
this.b=e},
aKO:function aKO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEX:function aEX(d,e,f){this.c=d
this.e=e
this.a=f},
eIp(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.Q(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.af(u);t.t();){s=t.gC(t)
if(n.b(s)){r=J.t(s,"texto")
r=D.b.p(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.Q(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.c8(r.h(s,"em"))
r=r==null?o:D.k.ab(r)
w.push(new F.l6(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c8(v.h(d,"atualizadaEm"))
v=v==null?o:D.k.ab(v)
return new A.tf(n,t,w,v==null?0:v)},
f9T(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
e3k(){var w=0,v=C.m(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$e3k=C.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b3().b
f===$&&C.e()
r=f
q=r.gaP().e.a
if(q==null)throw C.y(B.dAW)
t=4
f=r.ax
f===$&&C.e()
j=x.N
i=C.a7(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.ky("me-explique-token",C.a7(["acao","token"],j,j),i).aw(0,D.ln),$async$e3k)
case 7:p=a0
o=F.epH(p.a)
if(!A.fdP(o.c))throw C.y(B.dAX)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a2(e)
if(f instanceof C.wt){n=f
m=C.ak(e)
l=n.b
if(x.f.b(l)){f=J.t(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bFg(A.f9T(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$e3k,v)},
eSv(d,e,f,g){return new A.M_(g,f,e,d,null)},
tf:function tf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
M_:function M_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
aqD:function aqD(d,e,f,g,h,i,j,k){var _=this
_.d=$
_.e=d
_.r=_.f=null
_.w=!0
_.z=_.y=_.x=!1
_.at=_.as=_.Q=null
_.ax=e
_.ay=f
_.ch=g
_.CW=h
_.cx=i
_.cy=null
_.db=j
_.dx=null
_.dy=!1
_.fr=k
_.fx="5\xba"
_.fy="Todos s\xe3o iguais perante a lei, sem distin\xe7\xe3o de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no Pa\xeds a inviolabilidade do direito \xe0 vida, \xe0 liberdade, \xe0 igualdade, \xe0 seguran\xe7a e \xe0 propriedade..."
_.go=null
_.k2=_.k1=_.id=!1
_.ok=_.k4=_.k3=1
_.p2=_.p1=null
_.p3=!1
_.c=_.a=null},
dCr:function dCr(d){this.a=d},
dC6:function dC6(d,e,f){this.a=d
this.b=e
this.c=f},
dBu:function dBu(){},
dBv:function dBv(d,e){this.a=d
this.b=e},
dC1:function dC1(){},
dC2:function dC2(d){this.a=d},
dC3:function dC3(){},
dC4:function dC4(){},
dC0:function dC0(d){this.a=d},
dAU:function dAU(d,e){this.a=d
this.b=e},
dBD:function dBD(d,e){this.a=d
this.b=e},
dBC:function dBC(d){this.a=d},
dBE:function dBE(){},
dBZ:function dBZ(d,e){this.a=d
this.b=e},
dC_:function dC_(d,e){this.a=d
this.b=e},
dBY:function dBY(d,e){this.a=d
this.b=e},
dBX:function dBX(d,e,f){this.a=d
this.b=e
this.c=f},
dB_:function dB_(){},
dAZ:function dAZ(d){this.a=d},
dAY:function dAY(d){this.a=d},
dBL:function dBL(d){this.a=d},
dBy:function dBy(d){this.a=d},
dB8:function dB8(d,e){this.a=d
this.b=e},
dBA:function dBA(d,e){this.a=d
this.b=e},
dBB:function dBB(d){this.a=d},
dB0:function dB0(){},
dB1:function dB1(d){this.a=d},
dB2:function dB2(d){this.a=d},
dB3:function dB3(d,e){this.a=d
this.b=e},
dB4:function dB4(d,e){this.a=d
this.b=e},
dCm:function dCm(d,e){this.a=d
this.b=e},
dCn:function dCn(d){this.a=d},
dBz:function dBz(d){this.a=d},
dC5:function dC5(d){this.a=d},
dBO:function dBO(d,e){this.a=d
this.b=e},
dBP:function dBP(d,e){this.a=d
this.b=e},
dBQ:function dBQ(d){this.a=d},
dBS:function dBS(d){this.a=d},
dBM:function dBM(d,e){this.a=d
this.b=e},
dBT:function dBT(d){this.a=d},
dBR:function dBR(d){this.a=d},
dBN:function dBN(d,e){this.a=d
this.b=e},
dBU:function dBU(d){this.a=d},
dBV:function dBV(d,e,f){this.a=d
this.b=e
this.c=f},
dBW:function dBW(d){this.a=d},
dBK:function dBK(d){this.a=d},
dB5:function dB5(d){this.a=d},
dB6:function dB6(d,e){this.a=d
this.b=e},
dAX:function dAX(d){this.a=d},
dAV:function dAV(d,e){this.a=d
this.b=e},
dAW:function dAW(d){this.a=d},
dB7:function dB7(d){this.a=d},
dCq:function dCq(d){this.a=d},
dCp:function dCp(d){this.a=d},
dCo:function dCo(d){this.a=d},
dCb:function dCb(){},
dCc:function dCc(d,e){this.a=d
this.b=e},
dCd:function dCd(d){this.a=d},
dCf:function dCf(){},
dCe:function dCe(d){this.a=d},
dCg:function dCg(d){this.a=d},
dBI:function dBI(d,e){this.a=d
this.b=e},
dBG:function dBG(d){this.a=d},
dBH:function dBH(d,e){this.a=d
this.b=e},
dBF:function dBF(){},
dBJ:function dBJ(){},
dCi:function dCi(d,e){this.a=d
this.b=e},
dCj:function dCj(){},
dCk:function dCk(){},
dCl:function dCl(d){this.a=d},
dCh:function dCh(d){this.a=d},
dBm:function dBm(d){this.a=d},
dBn:function dBn(d){this.a=d},
dBo:function dBo(d,e){this.a=d
this.b=e},
dBp:function dBp(d){this.a=d},
dBl:function dBl(d){this.a=d},
dBq:function dBq(d){this.a=d},
dBr:function dBr(d){this.a=d},
dBj:function dBj(d){this.a=d},
dBk:function dBk(d){this.a=d},
dBs:function dBs(d){this.a=d},
dBt:function dBt(){},
dBx:function dBx(d){this.a=d},
dBw:function dBw(d){this.a=d},
dBc:function dBc(d){this.a=d},
dBd:function dBd(d){this.a=d},
dBb:function dBb(d){this.a=d},
dBe:function dBe(d){this.a=d},
dBf:function dBf(d){this.a=d},
dBg:function dBg(d){this.a=d},
dBa:function dBa(d){this.a=d},
dBi:function dBi(){},
dBh:function dBh(d,e){this.a=d
this.b=e},
dB9:function dB9(d,e,f){this.a=d
this.b=e
this.c=f},
dC8:function dC8(d){this.a=d},
dC7:function dC7(d,e){this.a=d
this.b=e},
dC9:function dC9(d){this.a=d},
dCa:function dCa(d){this.a=d},
aij:function aij(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a3x:function a3x(d,e){this.c=d
this.a=e},
aWS:function aWS(d,e){var _=this
_.d=$
_.ct$=d
_.aD$=e
_.c=_.a=null},
a3k:function a3k(d,e){this.c=d
this.a=e},
aVh:function aVh(d,e){var _=this
_.d=$
_.ct$=d
_.aD$=e
_.c=_.a=null},
cxj:function cxj(d,e){this.a=d
this.b=e},
Ux:function Ux(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_e:function b_e(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cOo:function cOo(d){this.a=d},
cOp:function cOp(d,e){this.a=d
this.b=e},
cOr:function cOr(d){this.a=d},
cOq:function cOq(d){this.a=d},
cOw:function cOw(d){this.a=d},
cOx:function cOx(d){this.a=d},
cOv:function cOv(){},
cOy:function cOy(d,e){this.a=d
this.b=e},
cOu:function cOu(d,e){this.a=d
this.b=e},
cOz:function cOz(d){this.a=d},
cOt:function cOt(){},
cOA:function cOA(d,e){this.a=d
this.b=e},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOB:function cOB(d,e){this.a=d
this.b=e},
a2N:function a2N(d,e){this.c=d
this.a=e},
coV:function coV(){},
coW:function coW(d){this.a=d},
coY:function coY(){},
coX:function coX(d){this.a=d},
coZ:function coZ(d,e){this.a=d
this.b=e},
cp_:function cp_(d,e){this.a=d
this.b=e},
cp0:function cp0(d,e){this.a=d
this.b=e},
atl:function atl(){},
atu:function atu(){},
b56:function b56(){},
ed5(d,e){var w=C.V("\\s+",!0,!1,!1,!1),v=D.b.p(C.a4(d,w," "))
if(v.length<=e)return v
return D.b.p(D.b.Z(v,0,e-1))+"\u2026"},
f9V(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.ed5(D.b.p(a2).length===0?"Tema do Professor":a2,90),g=A.ed5(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.e2n(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a7(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.bl(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a7(["id",o,"component","Card","child",k],v,u),C.a7(["id",k,"component","Column","children",l],v,u),C.a7(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a7(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a7(["id",o+"Botao","component","Button","child",n,"action",C.a7(["event",C.a7(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a7(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a7(["version","1.0","createSurface",C.a7(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a7(["version","1.0","updateComponents",C.a7(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
f4n(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
b79(d){var w=0,v=C.m(x.S),u,t,s,r,q
var $async$b79=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bi(),$async$b79)
case 3:s=f
r=Date.now()
q=A.etq(new C.aF(r,0,!1))
r=s.a
t=J.Q(r)
if(C.bh(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.el(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$b79,v)},
a5A(){var w=0,v=C.m(x.H),u,t,s,r
var $async$a5A=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bi(),$async$a5A)
case 2:u=e
t=Date.now()
s=A.etq(new C.aF(t,0,!1))
w=3
return C.b(A.b79(null),$async$a5A)
case 3:r=e
w=4
return C.b(u.aN("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a5A)
case 4:w=5
return C.b(u.aN("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a5A)
case 5:return C.k(null,v)}})
return C.l($async$a5A,v)},
etq(d){return""+C.d9(d)+"-"+D.b.aV(D.m.q(C.d5(d)),2,"0")+"-"+D.b.aV(D.m.q(C.dK(d)),2,"0")},
f3w(d,e,f){var w=null
return C.dL(D.L,w,new A.dVK(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
e2n:function e2n(){},
acE:function acE(d,e,f){this.c=d
this.d=e
this.a=f},
amK:function amK(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cCJ:function cCJ(d){this.a=d},
cCI:function cCI(d,e){this.a=d
this.b=e},
cCG:function cCG(d){this.a=d},
cCK:function cCK(d){this.a=d},
cCH:function cCH(d,e){this.a=d
this.b=e},
cCF:function cCF(d){this.a=d},
cCv:function cCv(d,e){this.a=d
this.b=e},
cCu:function cCu(d,e){this.a=d
this.b=e},
cCy:function cCy(d,e){this.a=d
this.b=e},
cCz:function cCz(d,e,f){this.a=d
this.b=e
this.c=f},
cCw:function cCw(d){this.a=d},
cCx:function cCx(d){this.a=d},
cCA:function cCA(d){this.a=d},
cCB:function cCB(d,e,f){this.a=d
this.b=e
this.c=f},
cCC:function cCC(d,e){this.a=d
this.b=e},
cCD:function cCD(d){this.a=d},
cCE:function cCE(d){this.a=d},
dVK:function dVK(d,e){this.a=d
this.b=e},
dXW(d,e){return A.f4P(d,e)},
f4P(d,e){var w=0,v=C.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dXW=C.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b3().b
m===$&&C.e()
w=7
return C.b(m.a1(k).ar(0,"*").c0(400).aw(0,D.dh),$async$dXW)
case 7:r=g
k=C.V("[^0-9]",!0,!1,!1,!1)
q=C.a4(e,k,"")
for(k=J.af(r);k.t();){p=k.gC(k)
m=J.t(p,"numero")
if(m==null)m=J.t(p,"artigo")
if(m==null)m=J.t(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.V("[^0-9]",!0,!1,!1,!1)
if(C.a4(o,m,"")!==q)continue
m=J.t(p,"caput")
if(m==null)m=J.t(p,"texto")
if(m==null)m=J.t(p,"conteudo")
n=D.b.p(C.n(m==null?"":m))
if(J.al(n)!==0&&!J.E(n,"null")){u=n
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
return C.l($async$dXW,v)},
exU(d){var w=new C.ab(d,new A.e2Q(new A.e2R()),C.a5(d).i("ab<1,c>")).a5(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aF(Date.now(),0,!1).i7().q(0)+"\n\n"+w+"\n"},
faH(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aF(Date.now(),0,!1),a4=new A.e3I(),a5=new A.e3L(a4),a6=new A.e3P(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.e3N(a2,a8)
v=new A.e3M(a2,a8,new A.e3J())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.dK(a3)))+"/"+C.n(a4.$1(C.d5(a3)))+"/"+C.d9(a3)+", "+C.n(a4.$1(C.jU(a3)))+":"+C.n(a4.$1(C.lx(a3))),120,10)
u=a2.a+=26
for(t=a9.length,s=0;s<a9.length;a9.length===t||(0,C.L)(a9),++s){r=a9[s]
q=r.a==="professor"
if(u>754)w.$0()
u=q?"PROFESSOR":"VOC\xca"
p=C.n(a5.$1(r.c))
o=q?130:40
v.$4$cinza$negrito$tamanho(u+" - "+p,o,!0,10)
a2.a+=14
for(u=a6.$2(r.b,88),p=u.length,n=0;n<u.length;u.length===p||(0,C.L)(u),++n){m=u[n]
if(a2.a>794)w.$0()
v.$1(m)
a2.a+=16}u=a2.a+=12}l=C.a([],x.fC)
k=new A.e3O(l)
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
k.$1("<< /Length "+D.fy.bL(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.D0($.xU())
e=new A.e3K(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.L)(d),++s)e.$1(D.b.aV(D.m.q(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aZH()},
aIt:function aIt(d,e,f){this.a=d
this.b=e
this.c=f},
e2R:function e2R(){},
e2Q:function e2Q(d){this.a=d},
e3I:function e3I(){},
e3L:function e3L(d){this.a=d},
e3J:function e3J(){},
e3P:function e3P(){},
e3N:function e3N(d,e){this.a=d
this.b=e},
e3M:function e3M(d,e,f){this.a=d
this.b=e
this.c=f},
e3O:function e3O(d){this.a=d},
e3K:function e3K(d){this.a=d},
eTC(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.azV
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.fdc
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.fdf
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.fdd
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.fde
break
default:w=B.azV
break}return w},
eGV(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.Xc
break
case"SAFETY":w=B.aHD
break
case"BLOCKLIST":w=B.aHA
break
case"PROHIBITED_CONTENT":w=B.aHE
break
case"IMAGE_SAFETY":w=B.aHB
break
case"OTHER":w=B.aHC
break
default:w=B.Xc
break}return w},
eKu(d){var w
switch(d){case"UNSPECIFIED":w=B.Ot
break
case"STOP":w=B.bcQ
break
case"MAX_TOKENS":w=B.bcM
break
case"SAFETY":w=B.a2Q
break
case"RECITATION":w=B.a2P
break
case"OTHER":w=B.bcO
break
case"MALFORMED_FUNCTION_CALL":w=B.bcR
break
case"BLOCKLIST":w=B.bcG
break
case"PROHIBITED_CONTENT":w=B.bcW
break
case"SPII":w=B.bcP
break
case"IMAGE_SAFETY":w=B.bcJ
break
case"IMAGE_PROHIBITED_CONTENT":w=B.bcS
break
case"IMAGE_OTHER":w=B.bcI
break
case"NO_IMAGE":w=B.bcN
break
case"IMAGE_RECITATION":w=B.bcU
break
case"LANGUAGE":w=B.bcL
break
case"UNEXPECTED_TOOL_CALL":w=B.bcK
break
case"TOO_MANY_TOOL_CALLS":w=B.bcH
break
case"MISSING_THOUGHT_SIGNATURE":w=B.bcV
break
case"MALFORMED_RESPONSE":w=B.bcT
break
case"UNKNOWN":w=B.Ot
break
default:w=B.Ot
break}return w},
eIl(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.a04
break
case"TEXT":w=B.b1I
break
case"IMAGE":w=B.b1H
break
case"VIDEO":w=B.b1J
break
case"AUDIO":w=B.b1F
break
case"DOCUMENT":w=B.b1G
break
default:w=B.a04
break}return w},
eMC(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.dde
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.ddf
break
case"MEDIA_RESOLUTION_HIGH":w=B.ddd
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.ddg
break
default:w=B.ddc
break}return w},
faE(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.lm("UsageMetadata",a7))
A:{w=J.Q(a7)
v=w.h(a7,h)
if(v==null)w.W(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.W(a7,g)
else t=!0
if(t)t=C.jM(u)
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
if(t){t=J.bI(o,A.dWe(),x.D)
C.I(t,t.$ti.i("at.E"))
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
if(t){t=J.bI(m,A.dWe(),x.D)
C.I(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.W(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bI(k,A.dWe(),x.D)
C.I(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.W(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.W(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bI(i,A.dWe(),x.D)
C.I(w,w.$ti.i("at.E"))
break J}break J}return new A.c1k()},
f1J(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.lm("ModalityTokenCount",d))
w=J.Q(d)
A.eIl(w.h(d,"modality"))
if(w.W(d,v)){C.ei(w.h(d,v))
return new A.Ql()}else return new A.Ql()},
fay(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.Q(d)
t=u.h(d,r)
if(t==null)u=u.W(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.t(d,r)
v=J.bI(x.W.a(v),A.evK(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.ayq()
break A}v=!1
if(w){u=J.Q(d)
s=u.h(d,q)
if(s==null)u=u.W(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.t(d,q)
v=J.bI(x.W.a(v),A.evK(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.ayq()
break A}v=C.ay(A.lm("CitationMetadata",d))}return v},
f1C(d){var w,v
if(!x.f.b(d))throw C.y(A.lm("CitationSource",d))
w=J.Q(d)
v=C.bh(w.h(d,"uri"))
C.el(w.h(d,"startIndex"))
C.el(w.h(d,"endIndex"))
if(v!=null)C.dj(v,0,null)
C.bh(w.h(d,"license"))
return new A.X1()},
faB(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.lm("GroundingMetadata",d))
A:{w=J.Q(d)
v=w.h(d,q)
if(v==null)u=w.W(d,q)
else u=!0
if(u){if(!l.b(v))C.ay(A.lm(p,v))
if(C.bh(J.t(v,"renderedContent"))==null)C.ay(A.lm(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.W(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bI(t,A.f3P(),x.kh)
C.I(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.W(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.I(new C.ef(J.bI(s,A.f3Q(),x.dN),l),l.i("N.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.W(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fs(r,x.N)
C.I(l,l.$ti.i("N.E"))
break D}break D}return new A.bqT()},
f1E(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lm("GroundingChunk",d))
w=J.Q(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.ay(A.lm("WebGroundingChunk",v))
u=J.Q(v)
C.bh(u.h(v,"uri"))
C.bh(u.h(v,"title"))
C.bh(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.ay(A.lm("GoogleMapsGroundingChunk",w))
t=J.Q(w)
C.bh(t.h(w,"uri"))
C.bh(t.h(w,"title"))
C.bh(t.h(w,"placeId"))}return new A.Ye()},
f1F(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lm("GroundingSupport",d))
A:{w=J.Q(d)
v=w.h(d,"segment")
if(v==null)u=w.W(d,"segment")
else u=!0
if(u){if(!t.b(v))C.ay(A.lm("Segment",v))
t=J.Q(v)
C.el(t.h(v,"partIndex"))
C.el(t.h(v,"startIndex"))
C.el(t.h(v,"endIndex"))
C.bh(t.h(v,"text"))
t=new A.bMx()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.du(t,x.S)
return new A.PE()},
f1N(d){var w,v
if(!x.f.b(d))throw C.y(A.lm("UrlMetadata",d))
w=J.Q(d)
v=C.bh(w.h(d,"retrievedUrl"))
if(v!=null)C.dj(v,0,null)
A.eTC(w.h(d,"urlRetrievalStatus"))
return new A.a1w()},
faD(d){var w
if(!x.f.b(d))throw C.y(A.lm("UrlContextMetadata",d))
w=x.A.a(J.t(d,"urlMetadata"))
if(w==null)w=[]
w=J.bI(w,A.f3R(),x.j2)
C.I(w,w.$ti.i("at.E"))
return new A.c1f()},
eI1(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.YZ
break
case"PYTHON":w=B.aT6
break
default:w=B.YZ
break}return w},
eNB(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.aod
break
case"OUTCOME_OK":w=B.dmd
break
case"OUTCOME_FAILED":w=B.dmc
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.dmb
break
default:w=B.aod
break}return w},
Ya:function Ya(d,e){this.a=d
this.b=e},
bpc:function bpc(){},
bpd:function bpd(){},
bpe:function bpe(){},
adr:function adr(d,e){this.a=d
this.b=e},
c1k:function c1k(){},
Op:function Op(d,e,f){this.a=d
this.d=e
this.e=f},
bMx:function bMx(){},
Ye:function Ye(){},
PE:function PE(){},
bqT:function bqT(){},
T_:function T_(d,e,f){this.c=d
this.a=e
this.b=f},
a1w:function a1w(){},
c1f:function c1f(){},
Rl:function Rl(){},
Ii:function Ii(d,e,f){this.c=d
this.a=e
this.b=f},
yv:function yv(d,e,f){this.c=d
this.a=e
this.b=f},
PF:function PF(d,e,f){this.c=d
this.a=e
this.b=f},
ayq:function ayq(){},
X1:function X1(){},
lV:function lV(d,e,f){this.c=d
this.a=e
this.b=f},
Ql:function Ql(){},
IB:function IB(d,e,f){this.c=d
this.a=e
this.b=f},
Qg:function Qg(d,e,f){this.c=d
this.a=e
this.b=f},
axu:function axu(){},
bpf:function bpf(d,e,f,g,h,i,j,k,l,m){var _=this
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
ayM:function ayM(d,e,f){this.c=d
this.a=e
this.b=f},
Zm:function Zm(d,e,f){this.c=d
this.a=e
this.b=f},
eUL(d){var w,v
if(!D.b.k(d,"/"))return new C.anA(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gM(w)
return new C.anA(C.bQ(w,1,null,x.N).a5(0,"/"),v)},
eGP(d,e,f,g){return new A.bcm(d,f,e,g)},
bUM:function bUM(d,e){this.a=d
this.b=e},
eb0:function eb0(d,e){this.a=d
this.b=e},
cqA:function cqA(d,e){this.a=d
this.b=e},
bcl:function bcl(){},
bcm:function bcm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcj:function bcj(){},
e9_:function e9_(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
brV:function brV(d,e,f){this.a=d
this.b=e
this.c=f},
faz(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.Q(d)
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
m=!1}if(p){p=t?u:J.t(d,h)
p=J.bI(x.W.a(p),A.ewn(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.yf(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eT(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.yf(C.bl(w?n:J.t(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.t(d,h)
o=u
t=k}if(o==null)o=r?s:J.eT(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.t(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.t(d,h)
p=J.bI(x.W.a(p),A.ewn(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.yf(j,p)
break A}p=C.ay(A.lm("Content",d))}return p},
faC(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.SX(C.a7(["unhandled",b9],x.N,x.X),!1,a5)}w=J.dg(b9)
if(w.W(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kM(v)
u=v}else u=!1
if(w.W(b9,a6)){v=w.h(b9,a6)
v.toString
C.bl(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.Q(s)
o=p.h(s,a7)
if(o==null)p=p.W(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.eMC(C.bl(r?o:J.t(s,a7)))
break A}q=a5
break A}if(w.W(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eT(n,"name")){w=J.Q(n)
v=C.bl(w.h(n,"name"))
b8=w.W(n,"args")?b8.a(w.h(n,"args")):C.J(x.N,x.X)
return new A.aBR(v,b8,C.bh(w.h(n,"id")),u,t)}else throw C.y(A.lm(a8,n))}if(w.W(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.dg(m)
b8=b8.W(m,b0)&&b8.W(m,"code")}else b8=!1
if(b8){b8=J.Q(m)
return new A.aAJ(A.eI1(C.bl(b8.h(m,b0))),C.bl(b8.h(m,"code")),u,t)}else throw C.y(A.lm(a9,m))}if(w.W(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.Q(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.eNB(k)
return new A.ayL(b8,j==null?"":j,u,t)}}throw C.y(A.lm(b1,l))}if(w.W(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.dg(i)
b8=b8.W(i,b3)&&b8.W(i,"data")}else b8=!1
if(b8){b8=J.Q(i)
return new A.aD0(C.bl(b8.h(i,b3)),D.na.bL(C.bl(b8.h(i,"data"))),C.jf(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.lm(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.W(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.Q(g)
b8=new A.bQR(C.bh(b8.h(g,"speaker")),C.bh(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.vx(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.W(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.t(f,"fileUri")
b8=a0
if(b8==null)b8=J.eT(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.t(f,b3)
b8=a1
if(b8==null)b8=J.eT(f,b3)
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
if(w)if(v.b(a2)){a3=J.t(a2,b6)
w=a3
if(w==null)w=J.eT(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.t(a2,b7)
w=a4
if(w==null)w=J.eT(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.aAY(d,e,q,u,t)
break B}b8=new A.e3B(b9).$0()
break B}return b8},
epy(d){return new A.vx(d,null,null,null)},
yf:function yf(d,e){this.a=d
this.b=e},
bgw:function bgw(){},
e3B:function e3B(d){this.a=d},
nN:function nN(){},
SX:function SX(d,e,f){this.c=d
this.a=e
this.b=f},
vx:function vx(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
aD0:function aD0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aBR:function aBR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAY:function aAY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAJ:function aAJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
ayL:function ayL(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
f1B(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.lm("Candidate",d))
w=J.dg(d)
if(w.W(d,"content")){v=w.h(d,"content")
v=A.faz(v==null?C.V4(v):v)}else v=new A.yf(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.W(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bI(u,A.evL(),x.ev)
C.I(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.W(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.fay(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.W(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.eKu(r)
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
if(n){A.faB(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.W(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.faD(m)
break F}break F}return new A.Op(v,t,p)},
f1K(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.lm(r,d))
w=J.Q(d)
if(w.gae(d))return new A.adr(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.lm(r,d))
if(x.W.b(v)){u=J.bI(v,A.evL(),x.ev)
C.I(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.W(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.eGV(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.W(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.adr(u,w)},
f1L(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.lm(s,d))
w=J.Q(d)
if(w.gae(d))return new A.Rl()
v=w.h(d,"blocked")
if(v!=null&&!C.hI(v))throw C.y(A.lm(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.f1G(u)
if(t!=null)A.f1H(t)
C.jf(v)
return new A.Rl()},
f1H(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a38
break A}if("NEGLIGIBLE"===d){w=B.bq7
break A}if("LOW"===d){w=B.bq5
break A}if("MEDIUM"===d){w=B.bq6
break A}if("HIGH"===d){w=B.bq4
break A}w=B.a38
break A}return w},
f1G(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a37
break
case"HARM_CATEGORY_HARASSMENT":w=B.bq_
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bpY
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bq2
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bq1
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bpZ
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bq0
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bpX
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bq3
break
default:w=B.a37
break}return w},
azO:function azO(){},
biv:function biv(){},
e8E(d){return new A.aB6(d)},
faA(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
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
if(v){j=J.Q(b5)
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
if(o){n=J.al(t)
j=n
p=j>=1
j=p
if(j){f=J.t(t,0)
j=f
if(w.b(j)){x.F.a(f)
e=J.t(f,"reason")
j=e
if(j==null)j=J.eT(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.aD9(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aLg()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.bl(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aGy(l)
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
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.Q(b5)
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
s=a5}n=J.al(x.W.a(g))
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
s=a5}n=J.al(a8.a(j))
j=n
m=a6}d=J.t(g,j-1)
j=d
a2=w.b(j)
if(a2){x.F.a(d)
a1=J.t(d,b3)
j=a1
if(j==null){x.F.a(d)
j=J.eT(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.t(a1,"service")
w=a9
if(w==null)w=J.eT(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.t(a1,b4)
w=a3
if(w==null)w=J.eT(a1,b4)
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
else{t=J.t(b5,b2)
w=t
s=!0}k=x.W
k.a(w)
if(m)k=n
else{n=J.al(k.a(s?t:J.t(b5,b2)))
k=n}d=J.t(w,k-1)
w=d}a1=J.t(x.F.a(w),b3)
w=a1}a3=J.t(x.F.a(w),b4)
w=a3}w=new A.aIT(C.bl(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eT(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aIS(C.bl(v?i:J.t(b5,b1)))
break A}w=C.ay(A.lm("server error",b5))}return w},
lm(d,e){return new A.aB7("Unhandled format for "+d+": "+C.n(e))},
aB6:function aB6(d){this.a=d},
aD9:function aD9(d){this.a=d},
aLg:function aLg(){},
aIT:function aIT(d){this.a=d},
aGy:function aGy(d){this.a=d},
aIS:function aIS(d){this.a=d},
aB7:function aB7(d){this.a=d},
eKv(d){var w,v,u=$.p5,t=(u==null?$.p5=$.HO():u).tT("[DEFAULT]"),s=new C.uO(t)
C.j0(t,$.HN(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.e8F.W(0,w)){u=$.e8F.h(0,w)
u.toString
return u}v=new A.aB5(t,t.Yn(x.r),t.Yn(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.fbB("flutter-fire-ai","5.3.0")
$.e8F.n(0,w,v)
return v},
aB5:function aB5(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bQR:function bQR(d,e){this.a=d
this.b=e},
ekn(d){return $.ekm.bj(0,d.a.a,new A.bn_(d))},
IY:function IY(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bn_:function bn_(d){this.a=d},
bmZ:function bmZ(){},
b9j:function b9j(){},
b9o:function b9o(){},
b9N:function b9N(){},
b9O:function b9O(){},
eMT(d){var w=$.b84(),v=new A.Qi(new A.aB9(""),d)
$.mf().n(0,v,w)
v.bcu(d)
return v},
f_O(d,e,f){var w=null
switch(C.cr().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
f_V(d,e){switch(C.cr().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a4F:function a4F(d){this.a=d},
Qi:function Qi(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
byd:function byd(d){this.a=d},
byc:function byc(d,e){this.a=d
this.b=e},
bye:function bye(d){this.a=d},
dR8(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.k9("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.Q(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.bl(v)
u=C.bh(w.h(d,1))
throw C.y(C.k9(v,w.h(d,2),u,t))}else if(!f&&w.gbA(d)&&w.h(d,0)==null)throw C.y(C.k9("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eV(d)},
efQ(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dQX(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.E(d,e)},
b5T(d){var w,v,u
if(x.j.b(d))return C.e7(J.bI(d,A.fa_(),x.X))
if(x.f.b(d)){for(w=J.dr(d),w=w.gT(w),v=0;w.t();){u=w.gC(w)
v+=(A.b5T(u.a)*31^A.b5T(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aS(d)},
ekk(d,e){var w=new C.mj("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xk,null,x.q)
if(d==null)w.Gv(null)
else w.Gv(new A.bmR(d))},
aaX:function aaX(d,e){this.a=d
this.b=e},
Xt:function Xt(d,e){this.a=d
this.b=e},
cFS:function cFS(){},
aB9:function aB9(d){this.b=d},
bmQ:function bmQ(){},
bmR:function bmR(d){this.a=d},
c2m:function c2m(){},
c2n:function c2n(){},
JQ:function JQ(d){this.a=d},
erV(d){var w,v,u,t,s=C.a([],x.s)
for(w=C.V("\\s*\\S+|\\s+$",!0,!1,!1,!1).hg(0,d),w=new C.o0(w.a,w.b,w.c),v=x.lu;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.push(t)}return s},
ag0:function ag0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
api:function api(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.w=1
_.x=f
_.y=!1
_.b5$=g
_.b3$=h
_.bT$=i
_.b7$=j
_.c=_.a=null},
cRQ:function cRQ(d){this.a=d},
cRR:function cRR(d,e){this.a=d
this.b=e},
atV:function atV(){},
JT:function JT(d,e){this.a=d
this.b=e},
ahC:function ahC(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
arJ:function arJ(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.r=_.f=0
_.w=$
_.x=e
_.b5$=f
_.b3$=g
_.bT$=h
_.b7$=i
_.c=_.a=null},
aVk:function aVk(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cxl:function cxl(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cxm:function cxm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aui:function aui(){},
cA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.azw(l,s,v,a0,w)},
azw:function azw(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eLM(d,e,f,g,h,i,j,k,l){var w
C.y1(i,"other")
C.y1(d,"howMany")
w=D.k.ab(d)
if(w===d)d=w
switch(A.eLL(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eLL(d,e,f){var w,v,u,t,s
$.jZ=e
w=$.f1U=f
$.kx=D.k.a6(e)
v=C.n(e)
u=D.b.cc(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.lk=w
t=C.ei(Math.pow(10,w))
w=D.m.a3(D.k.dl(e*t),t)
$.Ht=w
A.f3e($.lk,w)
s=A.efO(d,A.fb1(),new A.bt_())
if($.el7==s){w=$.el8
w.toString
return w}else{w=$.ehm().h(0,s)
$.el8=w
$.el7=s
w.toString
return w}},
bt_:function bt_(){},
cE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.Zj(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
Zj:function Zj(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
eNt(d){return A.eme(d,new A.bAp(),null,!1,!1,null)},
eNu(d,e,f){return A.eme(e,new A.bAq(),d,!0,!0,f)},
eme(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.efO(a2,A.ey3(),null)
a1.toString
w=$.ehl().h(0,a1)
v=w.e
u=$.ehf()
if(a7==null)a7=w.ay
t=a6?$.eFl().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.aEG(r,a4)
else{r=new A.aEG(r,a4)
new A.bAo(w,new A.bRU(s),a5,t,a7,r).bM9()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.k.a6(Math.log(m)/$.eE6())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bAn(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.eC(""),v.charCodeAt(0)-u)},
eNv(d){return $.ehl().W(0,d)},
emf(d){var w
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
bAn:function bAn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
bAp:function bAp(){},
bAq:function bAq(){},
bAr:function bAr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aEG:function aEG(d,e){var _=this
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
bAo:function bAo(d,e,f,g,h,i){var _=this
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
bRU:function bRU(d){this.a=d
this.b=0},
ed2(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
f2x(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
edT(d){var w,v,u,t
if(d==null){if(A.ewF()==null)$.etm="en_US"
w=A.ewF()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.ed2(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.az(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
efO(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.f8W(),A.f8Z(),A.f8Y(),A.f8X(),new A.e6f(),new A.e6g(),new A.e6h()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.f8V():f).$1(d)},
f30(d){throw C.y(C.d3('Invalid locale "'+d+'"',null))},
eee(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
exE(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.ed2(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
f9g(d){var w,v,u,t
if(d.length<10)return d
w=A.ed2(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.az(d,w+1)
t=D.b.az(u,A.f2x(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
e6f:function e6f(){},
e6g:function e6g(){},
e6h:function e6h(){},
eZX(){return B.dE},
f3e(d,e){if(e===0){$.dUJ=0
return}while(D.m.a3(e,10)===0){e=D.k.dl(e/10);--d}$.dUJ=e},
eYx(){if($.kx===1&&$.lk===0)return B.dN
return B.dE},
eYp(){if($.jZ===1)return B.dN
return B.dE},
eYs(){if($.kx===0||$.jZ===1)return B.dN
return B.dE},
eYt(){var w,v,u=$.jZ
if(u===0)return B.Sy
if(u===1)return B.dN
if(u===2)return B.t0
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jZ,100)))return B.ka
w=J.iw(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.k.a3($.jZ,100)))return B.jM
return B.dE},
eYD(){var w,v=$.jZ,u=D.k.a3(v,10)
if(u===1&&D.k.a3(v,100)!==11)return B.dN
if(u===2||u===3||u===4){w=D.k.a3(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.ka
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.k.a3(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jM
return B.dE},
eYJ(){var w,v=$.jZ,u=D.k.a3(v,10)
if(u===1){w=D.k.a3(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dN
if(u===2){v=D.k.a3(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.t0
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.k.a3($.jZ,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.k.a3($.jZ,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.k.a3($.jZ,100)))}else v=!1
if(v)return B.ka
v=$.jZ
if(v!==0&&D.k.a3(v,1e6)===0)return B.jM
return B.dE},
eYL(){var w,v,u=$.lk===0
if(u){w=$.kx
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Ht
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dN
w=!1
if(u){u=$.kx
v=D.m.a3(u,10)
if(v===2||v===3||v===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Ht
w=D.m.a3(u,10)
if(w===2||w===3||w===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.ka
return B.dE},
eYX(){var w=$.kx
if(w===1&&$.lk===0)return B.dN
if(w!==0&&D.m.a3(w,1e6)===0&&$.lk===0)return B.jM
return B.dE},
eZJ(){var w=$.kx
if(w===1&&$.lk===0)return B.dN
if((w===2||w===3||w===4)&&$.lk===0)return B.ka
if($.lk!==0)return B.jM
return B.dE},
eZK(){var w=$.jZ
if(w===0)return B.Sy
if(w===1)return B.dN
if(w===2)return B.t0
if(w===3)return B.ka
if(w===6)return B.jM
return B.dE},
eZL(){if($.jZ!==1)if($.dUJ!==0){var w=$.kx
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dN
return B.dE},
f_a(){if($.jZ===1)return B.dN
var w=$.kx
if(w!==0&&D.m.a3(w,1e6)===0&&$.lk===0)return B.jM
return B.dE},
eZb(){var w,v,u=$.lk===0
if(u){w=$.kx
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a3($.kx,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a3($.Ht,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dN
return B.dE},
f_x(){var w=$.kx,v=w!==0
if(!v||w===1)return B.dN
if(v&&D.m.a3(w,1e6)===0&&$.lk===0)return B.jM
return B.dE},
f_A(){var w=$.jZ
if(w===1)return B.dN
if(w===2)return B.t0
if(w===3||w===4||w===5||w===6)return B.ka
if(w===7||w===8||w===9||w===10)return B.jM
return B.dE},
f01(){var w,v=$.kx
if(!(v===1&&$.lk===0))w=v===0&&$.lk!==0
else w=!0
if(w)return B.dN
if(v===2&&$.lk===0)return B.t0
return B.dE},
f_q(){var w=$.kx
if(w===0||w===1)return B.dN
return B.dE},
f0P(){var w,v=$.dUJ
if(v===0){w=$.kx
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w)v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11
else v=!0
if(v)return B.dN
return B.dE},
eYq(){var w=$.jZ
if(w===0||w===1)return B.dN
return B.dE},
f18(){if(D.k.a3($.jZ,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jZ,100)))return B.dN
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.k.a3($.jZ,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jZ,100)))return B.ka
if($.Ht!==0)return B.jM
return B.dE},
f19(){var w,v,u=!0
if(D.k.a3($.jZ,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jZ,100)))u=$.lk===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a3($.Ht,100))}if(u)return B.Sy
u=$.jZ
w=!0
if(!(D.k.a3(u,10)===1&&D.k.a3(u,100)!==11)){u=$.lk===2
if(u){v=$.Ht
v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a3($.Ht,10)===1
else u=w}else u=w
if(u)return B.dN
return B.dE},
f1j(){if($.lk===0){var w=$.kx
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Ht
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dN
return B.dE},
f1o(){var w=$.jZ
if(w===1)return B.dN
if(w===2)return B.t0
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jZ,100)))return B.ka
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jZ,100)))return B.jM
return B.dE},
f1P(){var w,v,u,t=$.kx,s=t===1
if(s&&$.lk===0)return B.dN
w=$.lk===0
v=!1
if(w){u=D.m.a3(t,10)
if(u===2||u===3||u===4){v=D.m.a3(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.ka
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
if(t)return B.jM
return B.dE},
f1Z(){var w=$.kx,v=w!==0
if(!v||w===1)return B.dN
if(v&&D.m.a3(w,1e6)===0&&$.lk===0)return B.jM
return B.dE},
f1k(){var w,v,u,t,s
if($.kx===1&&$.lk===0)return B.dN
w=!0
if($.lk===0){v=$.jZ
if(v!==0)if(v!==1){u=J.iw(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.k.a3($.jZ,100))}else w=!1}if(w)return B.ka
return B.dE},
f2n(){var w,v,u,t=$.lk===0
if(t){w=$.kx
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(w)return B.dN
w=!1
if(t){v=$.kx
u=D.m.a3(v,10)
if(u===2||u===3||u===4){w=D.m.a3(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.ka
w=!0
if(!(t&&D.m.a3($.kx,10)===0)){if(t){v=D.m.a3($.kx,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a3($.kx,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jM
return B.dE},
f2G(){var w=$.jZ,v=!0
if(w!==0)if(w!==1)w=$.kx===0&&$.Ht===1
else w=v
else w=v
if(w)return B.dN
return B.dE},
f2I(){var w,v=$.lk===0
if(v&&D.m.a3($.kx,100)===1)return B.dN
if(v&&D.m.a3($.kx,100)===2)return B.t0
if(v){w=D.m.a3($.kx,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.ka
return B.dE},
f9y(d){return $.ehm().W(0,d)},
yV:function yV(d,e){this.a=d
this.b=e},
aI_:function aI_(d){this.a=d},
f0M(d){return C.eu("0000-01-01T"+d)!=null},
f0r(d){return C.eu(d+"T00:00:00Z")!=null},
e_Y:function e_Y(){},
e_Z:function e_Z(){},
e_X:function e_X(){},
e0_:function e0_(){},
pe:function pe(d,e,f){this.c=d
this.a=e
this.b=f},
ely(d){var w,v=x.g.a(J.t(d,"prefixItems"))
if(v==null)return null
w=J.bI(v,new A.bu3(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w},
e9n(d){var w=C.c8(J.t(d,"minContains"))
return w==null?null:D.k.ab(w)},
bu3:function bu3(){},
eNw(d){var w=J.t(d,"dependentRequired")
if(x.f.b(w))return J.mN(w,new A.bAu(),x.N,x.bF)
return null},
bAu:function bAu(){},
jv(d){return d},
bL9(d,e){var w,v,u,t=J.t(d,e)
if(t==null)return null
if(C.hI(t)){w=x.N
v=x.X
if(t)d=C.J(w,v)
else{u=x.z
d=C.a7(["not",C.J(u,u)],w,v)}return d}return x.G.a(t)},
ea6(d,e){var w=J.t(d,e)
if(x.f.b(w))return J.mN(w,new A.bL8(),x.N,x.G)
return null},
bL8:function bL8(){},
bKY:function bKY(d,e){this.c=d
this.e=e},
bKZ:function bKZ(){},
evC(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.Q(d),k=C.bh(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cU(k,"/")&&D.b.cU(e.gf_(e),"/"+k))){w=e.ao(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dVd(m,f)
t=new A.dVc(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cwj[s])
if(r!=null&&v.b(r))for(q=J.af(J.i5(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c6f[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.cve[s])
if(v.b(n))t.$1(n)}},
bL_:function bL_(d,e){this.a=d
this.b=e},
bL1:function bL1(d){this.a=d},
bL0:function bL0(d,e,f){this.a=d
this.b=e
this.c=f},
dVd:function dVd(d,e){this.a=d
this.b=e},
dVc:function dVc(d){this.a=d},
xJ(d,e,f,g,h){if(C.hI(d)){if(!d)return new A.tY(!1,new I.m4(C.a([A.kc(B.azX,"Schema is false",f)],x.d),x.Y),new A.mS(C.ar(x.N),C.ar(x.S)))
return new A.tY(!0,B.FX,new A.mS(C.ar(x.N),C.ar(x.S)))}if(x.f.b(d))return A.Fn(J.cK(d,x.N,x.X),e,f,g,h,null)
return new A.tY(!0,B.FX,new A.mS(C.ar(x.N),C.ar(x.S)))},
aI0(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bL_(new A.bKY(C.J(x.N,u),new A.bKZ()),C.J(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.dj("local://schema",0,null)
s=t.FM()
u.b.n(0,s,d)
u.bPv(d,s)
v=new A.ahr(d,f,t,u,B.amv,r,C.J(x.jJ,x.l7))
u=A.Fn(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Fn(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.Q(c6)
if(C.bh(c5.h(c6,c2))!=null){s=C.bh(c5.h(c6,c2))
s.toString
if(D.b.cU(s,"/")){s=c9.c
s=D.b.cU(s.gf_(s),"/"+C.n(C.bh(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bh(c5.h(c6,c2))
s.toString
c4=c9.ao0(c9.c.ao(s))}}s=x.G
r=C.I(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mS(C.ar(x.N),C.ar(x.S)):d1
if(C.bh(c5.h(c6,"$schema"))!=null)try{o=C.bh(c5.h(c6,"$schema"))
o.toString
v=C.dj(o,0,c1)
u=c4.aLF(v)
if(u!=null){t=J.t(u,"$vocabulary")
if(x.f.b(t))c4=c4.aR6(J.cK(t,x.N,x.y))
else c4=c4.aR6(B.amv)}}catch(n){throw n}m=C.bh(c5.h(c6,c3))
if(m!=null){l=A.ePL(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Fn(k,c7,c8,c4.ao0(j),r,c1)
J.ea(w,i.b)
p=p.c2(i.c)
c5=C.c9(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Fn(c5,c7,c8,c4,r,p)
J.ea(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tY(J.al(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tY(!1,new I.m4(C.a([A.kc(B.VV,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mS(C.ar(c5),C.ar(x.S)))}g=C.bh(c5.h(c6,"$ref"))
if(g!=null){l=A.enr(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Fn(k,c7,c8,c4.ao0(j),r,c1)
J.ea(w,i.b)
p=p.c2(i.c)
c5=C.c9(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Fn(c5,c7,c8,c4,r,p)
J.ea(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tY(J.al(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tY(!1,new I.m4(C.a([A.kc(B.VV,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mS(C.ar(x.N),C.ar(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.xJ(f,c7,c8,c4,r)
if(e.a){p=p.c2(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.xJ(d,c7,c8,c4,r)
J.ea(w,a0.b)
if(a0.a)p=p.c2(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.xJ(a1,c7,c8,c4,r)
J.ea(w,a2.b)
if(a2.a)p=p.c2(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.du(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.M(a3),a3=new C.b8(a3,a3.gD(a3),a6.i("b8<b6.E>")),a6=a6.i("b6.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.xJ(a7,c7,c8,c4,r)
J.ea(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aXv(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.du(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.M(a3),a3=new C.b8(a3,a3.gD(a3),q.i("b8<b6.E>")),q=q.i("b6.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.xJ(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.b9(w,A.kc(B.JL,c1,c8))
p=p.aXv(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.du(q,x.X)
if(a4.b(q)){for(a3=C.M(q),q=new C.b8(q,q.gD(q),a3.i("b8<b6.E>")),a3=a3.i("b6.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.xJ(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.b9(w,A.kc(B.JM,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.c2(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.xJ(b3,c7,c8,c4,r).a)J.b9(w,A.kc(B.aAj,c1,c8))
if(c5.W(c6,"const")){b4=c5.h(c6,"const")
if(!$.b8q().$2(c7,b4))J.b9(w,A.kc(B.aA3,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.du(q,x.X)
if(q!=null)if(!q.aO(q,new A.bL3(c7)))J.b9(w,A.kc(B.aAb,"Value is not one of the allowed enum values",c8))
b5=A.ePO(c6,c7,c8,c4,r)
J.ea(w,b5.b)
p=p.c2(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.ar(c5)
for(s=J.dg(c7),q=J.af(s.gcb(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.I(c8,c5)
a4.push(o)
a8=A.xJ(b6,s.h(c7,o),a4,c4,r)
J.ea(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.le(a4.a)
a4=p.b.le(a4.b)
p=new A.mS(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.ar(x.S)
for(c5=J.Q(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.I(c8,s)
o.push(D.m.q(c0))
a8=A.xJ(b8,c5.h(c7,c0),o,c4,r)
J.ea(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.le(o.a)
o=q.le(o.b)
p=new A.mS(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.tY(J.al(c5)===0,new I.m4(c5,x.Y),p)},
ePO(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.ePP(a8,a9),a5=C.a([],x.d),a6=J.Q(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.hP(B.agP,new A.bL5(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bI(a7,new A.bL6(),x.h1).by(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.PL)&&a4===B.F6))if(!D.c.k(w,a4)){a6=new C.ab(w,new A.bL7(),C.a5(w).i("ab<1,c>")).a5(0," or ")
a5.push(A.kc(B.azY,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.tY(!1,new I.m4(a5,x.Y),new A.mS(C.ar(x.N),C.ar(x.S)))}}switch(a4.a){case 0:return A.ePN(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.ePM(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c8(a6.h(a8,"maxLength"))
v=w==null?a1:D.k.ab(w)
w=!1
if(v!=null){C.bl(a9)
w=(a9.length===0?D.hj:new C.jW(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.kc(B.aAa,"String length "+(a9.length===0?D.hj:new C.jW(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c8(a6.h(a8,"minLength"))
t=w==null?a1:D.k.ab(w)
w=!1
if(t!=null){C.bl(a9)
w=(a9.length===0?D.hj:new C.jW(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.kc(B.aA9,"String length "+(a9.length===0?D.hj:new C.jW(a9)).gD(0)+a3+C.n(s),b0))
r=C.bh(a6.h(a8,"pattern"))
if(r!=null){w=C.V(r,!0,!1,!1,!1)
C.bl(a9)
if(!w.b.test(a9))a5.push(A.kc(B.aAc,'String does not match pattern "'+r+'"',b0))}}q=C.bh(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.eFd().h(0,p)
if(o!=null&&!o.$1(C.bl(a9)))a5.push(A.kc(B.aAi,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.i3(a9)
n=C.c8(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.e87(A.eju(D.k.q(a9)),A.eju(D.k.q(n)))
l=m.a
k=l.a.a3(0,m.b.a)
j=$.efX()
w=new A.q2(k,l.b).ad(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.kc(B.aAh,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c8(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.kc(B.aAe,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c8(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.kc(B.aAg,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c8(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.kc(B.aAd,C.n(a9)+a3+C.n(s),b0))
d=C.c8(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.kc(B.aAf,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.tY(a5.length===0,new I.m4(a5,x.Y),new A.mS(C.ar(x.N),C.ar(x.S)))},
ePN(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mS(C.ar(a3),C.ar(x.S))
if(a8.e.h(0,y.H)===!0){w=J.Q(a5)
v=C.c8(w.h(a5,"minProperties"))
u=v==null?a1:D.k.ab(v)
if(u!=null){v=J.al(J.ig(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.kc(B.aA0,"There should be at least "+C.n(t)+" properties. Only "+J.al(J.ig(a6))+" were found",a7))
v=C.c8(w.h(a5,"maxProperties"))
s=v==null?a1:D.k.ab(v)
if(s!=null){v=J.al(J.ig(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.kc(B.aA1,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.al(J.ig(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.du(w,a3)
w=J.af(w==null?D.t:w)
v=J.dg(a6)
while(w.t()){q=w.gC(w)
if(!v.W(a6,q))a2.push(A.kc(B.JK,'Required property "'+q+'" is missing',a7))}p=A.eNw(a5)
if(p!=null)for(w=new C.bu(p,C.M(p).i("bu<1,2>")).gT(0);w.t();){o=w.d
q=o.a
if(v.W(a6,q))for(n=J.af(o.b);n.t();){m=n.gC(n)
if(!v.W(a6,m))a2.push(A.kc(B.azZ,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.ea6(a5,"dependentSchemas")
if(l!=null)for(w=new C.bu(l,C.M(l).i("bu<1,2>")).gT(0),v=J.dg(a6);w.t();){o=w.d
if(v.W(a6,o.a)){k=A.xJ(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.le(q.a)
q=a4.b.le(q.b)
a4=new A.mS(n,q)}}j=C.ar(a3)
i=A.ea6(a5,"properties")
if(i!=null)for(w=new C.bu(i,C.M(i).i("bu<1,2>")).gT(0),v=J.dg(a6);w.t();){o=w.d
q=o.a
if(v.W(a6,q)){n=C.I(a7,a3)
n.push(q)
j.E(0,q)
k=A.Fn(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.le(q.a)
q=a4.b.le(q.b)
a4=new A.mS(n,q)}}h=A.ea6(a5,"patternProperties")
if(h!=null)for(w=new C.bu(h,C.M(h).i("bu<1,2>")).gT(0),v=J.dg(a6);w.t();){o=w.d
g=C.V(o.a,!0,!1,!1,!1)
for(q=J.af(v.gcb(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.I(a7,a3)
e.push(f)
j.E(0,f)
k=A.Fn(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.le(f.a)
f=a4.b.le(f.b)
a4=new A.mS(e,f)}}}d=A.bL9(a5,"propertyNames")
if(d!=null)for(w=J.af(J.ig(a6));w.t();){k=A.Fn(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.le(v.a)
v=a4.b.le(v.b)
a4=new A.mS(q,v)}for(w=J.dg(a6),v=J.af(w.gcb(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bL9(a5,"additionalProperties")
if(a0!=null){n=C.I(a7,a3)
n.push(q)
k=A.Fn(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.kc(B.aA_,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.le(n.a)
n=a4.b.le(n.b)
a4=new A.mS(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.tY(a2.length===0,new I.m4(a2,x.Y),a4)},
ePM(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.ar(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.Q(a3)
v=C.c8(w.h(a3,"minItems"))
u=v==null?e:D.k.ab(v)
if(u!=null){v=J.al(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.kc(B.aA2,"List has "+J.al(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c8(w.h(a3,"maxItems"))
s=v==null?e:D.k.ab(v)
if(s!=null){v=J.al(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.kc(B.aA4,"List has "+J.al(a4)+" items, but must have less than "+C.n(r),a5))
if(C.jf(w.h(a3,"uniqueItems"))===!0){q=C.jG($.b8q(),$.eFb(),x.X)
for(w=J.af(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.kc(B.aA5,"List contains duplicate items",a5))
break}}}p=A.bL9(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.Q(a4),n=0;n<w.gD(a4);++n)if(A.xJ(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.L)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.e9n(a3)!=null){a2=A.e9n(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.kc(B.aA6,"Array does not contain a valid item",a5))
k=A.e9n(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.kc(B.aA7,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c8(J.t(a3,"maxContains"))
j=a2==null?e:D.k.ab(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.kc(B.aA8,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.ely(a3)
if(i!=null){a2=J.Q(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xJ(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bL9(a3,"items")
if(h!=null){a2=A.ely(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.Q(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xJ(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.e7g(a1,e)
return new A.tY(a0.length===0,new I.m4(a0,x.Y),a2)},
ePP(d,e){if(x.f.b(e))return B.a5T
if(x.j.b(e))return B.a5Q
if(typeof e=="string")return B.a5U
if(C.jM(e))return B.F6
if(typeof e=="number"){if(e%1===0)return B.F6
return B.PL}if(C.hI(e))return B.a5R
if(e==null)return B.a5S
throw C.y(C.aW("Unknown JSON type for value: "+C.n(e)))},
enr(d,e,f,g){var w,v,u=g.c.ao(e)
try{w=g.aLF(u)
if(w==null)return null
return new C.W(w,u)}catch(v){throw v}},
ePL(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.enr(d,e,D.c.gam(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aW("Pattern matching error"))
r=u.glD()
if(r.length===0||D.b.R(r,"/"))return l
if(C.bh(J.t(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.L)(f),++p){o=f[p]
if(C.bh(J.t(o,"$id"))!=null){n=A.ePK(d,r,o)
if(n!=null){m=q.b1F(o)
if(m!=null)return new C.W(n,m.aZe(0,r))}}}return l},
ePK(d,e,f){var w={}
w.a=null
new A.bL2(w,C.ar(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ahr:function ahr(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bL3:function bL3(d){this.a=d},
bL5:function bL5(d){this.a=d},
bL6:function bL6(){},
bL4:function bL4(d){this.a=d},
bL7:function bL7(){},
bL2:function bL2(d,e,f){this.a=d
this.b=e
this.c=f},
kc(d,e,f){var w,v=C.J(x.N,x.X)
v.n(0,"error",d.b)
w=C.a(f.slice(0),C.a5(f))
v.n(0,"path",w)
if(e!=null)v.n(0,"details",e)
return v},
aLy(d){return D.c.hP(B.ca4,new A.c1z(d))},
eq2(d){return J.du(x.j.a(J.t(d,"path")),x.N)},
aLz(d){var w,v=J.Q(d)
v=C.bh(v.h(d,"details"))!=null?C.n(C.bh(v.h(d,"details"))):A.aLy(d).b
w=A.eq2(d)
return v+" at path #root"+new C.ab(w,new A.c1A(),C.M(w).i("ab<b6.E,c>")).a5(0,"")},
hx:function hx(d,e){this.a=d
this.b=e},
c1z:function c1z(d){this.a=d},
c1A:function c1A(){},
e7g(d,e){var w=e==null?C.ar(x.N):e
return new A.mS(w,d)},
mS:function mS(d,e){this.a=d
this.b=e},
tY:function tY(d,e,f){this.a=d
this.b=e
this.c=f},
fbw(d){var w,v
if($.xM===0||$.b6I!==0)return
w=d.r
v=$.ewA
if(w!==v){d.r=v
w=d.w
w===$&&C.e()
$.dXa=new A.bcz(d,w,d.x,$.dXa)}},
fbv(){var w,v,u=$.dXa
$.dXa=null
while(u!=null){w=u.a
v=w.w
v===$&&C.e()
if(J.E(v,u.b))w.x=u.c
u=u.d}},
e_k(){var w,v,u,t,s,r,q,p=$.xM
if(p>1){$.xM=p-1
return}w=null
v=!1
A.fbv()
while(p=$.dXb,p!=null){u=p
$.dXb=null
$.b6I=$.b6I+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aXE())try{u.aoA()}catch(q){t=C.a2(q)
s=C.ak(q)
if(!v){w=new A.RC(t,s)
v=!0}}u=r}}$.b6I=0
$.xM=$.xM-1
if(v){p=w
p.toString
A.efC(p)}},
Dl(d){var w=$.xM
if(w>0)return d.$0()
$.ewA=$.evZ=$.evZ+1
$.xM=w+1
try{w=d.$0()
return w}finally{A.e_k()}},
RC:function RC(d,e){this.a=d
this.b=e},
Ad(d,e){var w=null,v=$.e0E
$.avu=$.avu+1
return new A.a8f(d,w,w,w,v-1,w,w,B.avC,w,e.i("a8f<0>"))},
a8f:function a8f(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.Lh$=i
_.ui$=j
_.c7Q$=k
_.nG$=l
_.$ti=m},
aOI:function aOI(){},
ajb:function ajb(){},
ejW(d,e){$.avu=$.avu+1
return new A.aAc(d,null,null)},
aAc:function aAc(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nG$=f},
bkx:function bkx(d,e){this.a=d
this.b=e},
aQI:function aQI(){},
aJ4:function aJ4(){},
aJ5:function aJ5(){},
e60(){throw C.y(C.i7("Cycle detected"))},
fet(){throw C.y(C.i7("Out-of-order effect"))},
efC(d){throw C.y(d)},
bcz:function bcz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDM:function aDM(){},
bzT:function bzT(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
rA:function rA(){},
bFY:function bFY(d){this.a=d},
bFZ:function bFZ(d,e){this.a=d
this.b=e},
bG_:function bG_(d){this.a=d},
rE(d,e,f){var w=null
$.avu=$.avu+1
return new A.Fu(w,w,w,B.aOY,d,w,w,B.avC,f.i("Fu<0>"))},
Fu:function Fu(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Lh$=i
_.ui$=j
_.c7Q$=k
_.$ti=l},
aoX:function aoX(){},
ff_(d,e){var w=A.enl(d,!0)
try{w.aSy(w.bw(e))}finally{w.m()}},
eGQ(d,e,f){var w,v,u,t,s,r,q,p=C.ar(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.M(f).i("bn<1>")
u=v.i("N.E")
t=p.c6(C.cs(new C.bn(f,v),u))
s=C.cs(new C.bn(f,v),u).c6(p)
if(t.gbA(t)||s.gbA(s))throw C.y(C.aW("Basic catalog "+d+": functions without an implementation "+t.q(0)+", implementations the document does not declare "+s.q(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.axx(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dUt.k(0,v)){v=$.eh9()
v.a.set(q,B.dU_)}p.push(q)}return p},
b7e(d){var w=d.ad(0,B.bS)
return x.G.a(D.R.bx(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
xQ(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.R(d,"@")?D.b.az(d,1):d
if(w.length===0)return!1
v=$.eF1()
return v.b.test(w)},
eMK(d,e){var w
if(x.f.b(d)){w=J.t(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dTz.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
elS(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.Q(d),v=0;v<6;++v){u=w.h(d,B.cjz[v])
if(s.b(u)){t=J.t(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eMH(d,e,f){var w
if(f)return d instanceof A.pO?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.Av)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a62))if(d instanceof A.VU){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.VU)return"INTEGRITY_ERROR"
if(d instanceof A.VV)return"STATE_ERROR"
if(d instanceof A.mO)return"EXECUTION_ERROR"
if(d instanceof A.mg)return A.eMI(d,e)
return d.b},
eMI(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.ee4(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
eMJ(d,e){var w
if(!B.dTg.k(0,e))return null
if(d instanceof A.mg){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.VR){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
f92(d){var w=J.t(d,"$ref")
return typeof w=="string"&&D.b.cU(w,"/$defs/DynamicBoolean")},
ee1(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.f92(d))return A.ee0(e)
if(e==null)return e
w=J.Q(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.af(e),t=!1;m.t();){s=m.gC(m)
r=A.ee1(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.J(x.N,x.X)
for(m=J.dr(e),m=m.gT(m),w=J.Q(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.ee1(n,p)
if(r==null?p!=null:r!==p)t=!0
u.n(0,J.a0(o),r)}return t?u:e}return e},
exX(d,e,f){if(d==null)return f
return J.E(d,e)},
a7a(d,e){var w=$.efT().x.h(0,d)
return new A.k5(e,d,w.b,w.c,w.d)},
f4r(d,e,f,g){var w,v,u=null,t=A.ej7(f,"child"),s=t==null?D.ba:g.$1(t),r=J.Q(f),q=!J.E(r.h(f,"isValid"),!1)?A.eId(f,"action"):u
switch(A.OD(r.h(f,"variant"))){case"primary":w=C.cF(s,u,q,u)
break
case"borderless":w=C.dC(s,u,u,u,q,u,u)
break
default:w=C.f2(s,u,q,u)
break}v=!J.E(r.h(f,"isValid"),!1)?u:C.eV(A.eIh(f))
return v==null?w:C.oH(w,v)},
f4s(d,e,f,g){var w=null,v=A.ej7(f,"child")
return C.uz(new C.B(D.dS,v==null?w:g.$1(v),w),w,w,w,w)},
f4t(d,e,f,g){return A.ex2(D.C,f)},
f4u(d,e,f,g){return A.OD(J.t(f,"axis"))==="vertical"?B.c3f:N.MQ},
f4v(d,e,f,g){return A.ex2(D.a9,f)},
OD(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.eIc(v)
break A}if(C.hI(v)){w=C.n(v)
break A}w=null
break A}return w},
eIf(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
eIe(d){var w,v=d instanceof A.m0?d.a:d
A:{if(C.hI(v)){w=v
break A}w=A.aLA(v)
break A}return w},
eIc(d){var w
if(C.jM(d))return C.n(d)
if(d===0)return"0"
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w},
eId(d,e){var w,v=J.t(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
ej7(d,e){var w,v=J.t(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
eIg(d,e){var w,v=J.t(d,e)
A:{if(x.j.b(v)){w=J.fs(v,x.jn)
w=C.I(w,w.$ti.i("N.E"))
w.$flags=1
w=w
break A}w=B.adg
break A}return w},
eIh(d){var w,v=J.t(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fs(v,x.N)
w=C.I(w,w.$ti.i("N.E"))
w.$flags=1
w=w
break A}w=D.t
break A}return w},
feR(d,e){var w,v,u=C.jX(e),t=u==null,s=t?null:u.gf_(u)
if(s==null)s=D.c.gM(e.split("?"))
if(!B.dUh.k(0,s))return null
w=d.ao(s)
v=C.J(x.N,x.z)
t=t?null:u.gjc()
if(t!=null)v.v(0,t)
v.n(0,"janela","1")
return w.uR(0,v)},
edH(d){var w=0,v=C.m(x.y),u,t
var $async$edH=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=A.feR(C.GK(),d)
if(t==null){u=!1
w=1
break}u=C.jj(t,D.ei,null)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$edH,v)},
fdP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.E(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.Q(w)
u=v.h(w,"speechConfig")
t=x.f
s=t.b(u)
r=s?J.t(u,"voiceConfig"):null
q=t.b(r)?J.t(r,"prebuiltVoiceConfig"):null
p=v.h(w,"thinkingConfig")
o=d.h(0,"realtimeInputConfig")
n=d.h(0,"contextWindowCompression")
m=d.h(0,"systemInstruction")
l=x.j
return l.b(v.h(w,k))&&J.lN(l.a(v.h(w,k)),"AUDIO")&&s&&J.E(J.t(u,"languageCode"),"pt-BR")&&t.b(q)&&J.E(J.t(q,"voiceName"),"Charon")&&t.b(p)&&J.E(J.t(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.E(J.t(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b8_(){var w=0,v=C.m(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b8_=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bH.ie(D.bH,C.efe(),x.B),$async$b8_)
case 7:C.cw("chat_juridico")
w=8
return C.b(AU.ezP(),$async$b8_)
case 8:r=e
q=r.a
p=r.b
u=new C.anz(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dGY
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b8_,v)},
eet(){var w=0,v=C.m(x.R),u
var $async$eet=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u=D.cz
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$eet,v)},
fbB(d,e){var w,v,u,t,s
if($.euV)return
try{t=b.G
w=C.b5y(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.b5y(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.aDd(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.aDd(t,"setItem",u,e,x.X)
C.aDd(w,"registerVersion",d,e,x.X)}$.euV=!0}}catch(s){}},
dZJ(d,e){C.ee8(d,e,"firebase_app_check")},
ewF(){var w=C.bh($.bc.h(0,B.dZC))
return w==null?$.etm:w},
ezJ(d){var w,v=$.o4
$.o4=null
try{w=d.$0()
return w}finally{$.o4=v}}},B,Ay,Az,AA,W,AB,AC,A3,AD,A4,AE,A5,AF,A6,AG,A7,AH,AI,AJ,A8,I,AK,H,A9,AL,AM,Aa,AN,Ab,AO,AP,AQ,Ac,X,AR,AS,AT,AU,AV,Y,Z,Ad,AW,AX,R,AY,AZ,Ae,B_,Af,B0,B1,B2,B3,B4,B5,B6,B7
J=c[1]
C=c[0]
D=c[2]
S=c[791]
T=c[866]
F=c[141]
E=c[990]
Ag=c[957]
Ah=c[754]
O=c[751]
M=c[892]
Ai=c[435]
Aj=c[446]
U=c[795]
Ak=c[437]
Al=c[594]
Am=c[305]
An=c[901]
Ao=c[998]
Ap=c[177]
Aq=c[472]
Ar=c[569]
As=c[301]
At=c[175]
A_=c[996]
P=c[768]
Au=c[707]
Av=c[219]
Aw=c[640]
K=c[427]
L=c[993]
Ax=c[963]
A0=c[403]
A1=c[991]
V=c[958]
G=c[717]
N=c[966]
Q=c[319]
A2=c[997]
A=a.updateHolder(c[33],A)
B=c[989]
Ay=c[344]
Az=c[650]
AA=c[673]
W=c[994]
AB=c[552]
AC=c[592]
A3=c[315]
AD=c[678]
A4=c[468]
AE=c[290]
A5=c[823]
AF=c[595]
A6=c[827]
AG=c[453]
A7=c[352]
AH=c[498]
AI=c[445]
AJ=c[943]
A8=c[854]
I=c[119]
AK=c[995]
H=c[256]
A9=c[318]
AL=c[796]
AM=c[674]
Aa=c[317]
AN=c[504]
Ab=c[316]
AO=c[299]
AP=c[497]
AQ=c[681]
Ac=c[801]
X=c[291]
AR=c[937]
AS=c[224]
AT=c[645]
AU=c[28]
AV=c[258]
Y=c[93]
Z=c[639]
Ad=c[383]
AW=c[193]
AX=c[677]
R=c[600]
AY=c[671]
AZ=c[279]
Ae=c[649]
B_=c[394]
Af=c[467]
B0=c[431]
B1=c[861]
B2=c[894]
B3=c[529]
B4=c[230]
B5=c[243]
B6=c[992]
B7=c[999]
A.nh.prototype={
nc(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.u0(t,v)
return new A.nh(t===0?!1:w,v,t)},
bsw(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.w1()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.u0(w,u)
return new A.nh(r===0?!1:s,u,r)},
bsK(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.w1()
w=o-d
if(w<=0)return p.a?$.egw():$.w1()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.u0(w,u)
q=new A.nh(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.an(0,$.VI())
return q},
p6(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d3("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ag(e,16)
if(D.m.a3(e,16)===0)return r.bsw(v)
u=w+v+1
t=new Uint16Array(u)
A.eqq(r.b,w,e,t)
w=r.a
s=A.u0(u,t)
return new A.nh(s===0?!1:w,t,s)},
Z9(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d3("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ag(e,16)
u=D.m.a3(e,16)
if(u===0)return n.bsK(v)
t=w-v
if(t<=0)return n.a?$.egw():$.w1()
s=n.b
r=new Uint16Array(t)
A.eUq(s,w,e,r)
w=n.a
q=A.u0(t,r)
p=new A.nh(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.p6(1,u)-1)!==0)return p.an(0,$.VI())
for(o=0;o<v;++o)if(s[o]!==0)return p.an(0,$.VI())}return p},
ad(d,e){var w,v=this.a
if(v===e.a){w=A.c57(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
aeL(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.aeL(t,e)
if(s===0)return $.w1()
if(r===0)return t.a===e?t:t.nc(0)
w=s+1
v=new Uint16Array(w)
A.eUm(t.b,s,d.b,r,v)
u=A.u0(w,v)
return new A.nh(u===0?!1:e,v,u)},
ZP(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.w1()
w=d.c
if(w===0)return t.a===e?t:t.nc(0)
v=new Uint16Array(s)
A.aNi(t.b,s,d.b,w,v)
u=A.u0(s,v)
return new A.nh(u===0?!1:e,v,u)},
ak(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.aeL(e,v)
if(A.c57(u.b,t,e.b,w)>=0)return u.ZP(e,v)
return e.ZP(u,!v)},
an(d,e){var w,v,u=this,t=u.c
if(t===0)return e.nc(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.aeL(e,v)
if(A.c57(u.b,t,e.b,w)>=0)return u.ZP(e,v)
return e.ZP(u,!v)},
aY(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.w1()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.eqr(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.u0(w,t)
return new A.nh(q===0?!1:r,t,q)},
aD5(d){var w,v,u,t
if(this.c<d.c)return $.w1()
this.aD6(d)
w=$.eb4.c_()-$.aid.c_()
v=A.eb6($.eb3.c_(),$.aid.c_(),$.eb4.c_(),w)
u=A.u0(w,v)
t=new A.nh(!1,v,u)
return this.a!==d.a&&u>0?t.nc(0):t},
aLa(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aD6(d)
w=A.eb6($.eb3.c_(),0,$.aid.c_(),$.aid.c_())
v=A.u0($.aid.c_(),w)
u=new A.nh(!1,w,v)
if($.eb5.c_()>0)u=u.Z9(0,$.eb5.c_())
return t.a&&u.c>0?u.nc(0):u},
aD6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.eqn&&d.c===$.eqp&&g.b===$.eqm&&d.b===$.eqo)return
w=d.b
v=d.c
u=16-D.m.gE8(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.eql(w,v,u,t)
r=new Uint16Array(f+5)
q=A.eql(g.b,f,u,r)}else{r=A.eb6(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.eb7(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.c57(r,q,n,m)>=0){k&2&&C.bt(r)
r[q]=1
A.aNi(r,l,n,m,r)}else{k&2&&C.bt(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aNi(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.eUn(p,r,i);--o
A.eqr(h,j,0,r,o,s)
if(r[i]<h){m=A.eb7(j,s,o,n)
A.aNi(r,l,n,m,r)
while(--h,r[i]<h)A.aNi(r,l,n,m,r)}--i}$.eqm=g.b
$.eqn=f
$.eqo=w
$.eqp=v
$.eb3.b=r
$.eb4.b=l
$.aid.b=s
$.eb5.b=u},
gG(d){var w,v,u,t=new A.c58(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.c59().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.nh&&this.ad(0,e)===0},
gE8(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gE8(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a3(d,e){var w
if(e.c===0)throw C.y(B.L0)
w=this.aLa(e)
if(w.a)w=e.a?w.an(0,e):w.ak(0,e)
return w},
aYq(d){var w,v
if(d<0)throw C.y(C.d3("Exponent must not be negative: "+d,null))
if(d===0)return $.VI()
w=$.VI()
for(v=this;d!==0;){if((d&1)===1)w=w.aY(0,v)
d=D.m.ig(d,1)
if(d!==0)v=v.aY(0,v)}return w},
gcaZ(){var w,v
if(this.c<=3)return!0
w=this.ab(0)
if(!isFinite(w))return!1
v=this.ad(0,A.a2_(w))
return v===0},
ab(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
FW(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gE8(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.ig(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.c5a(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.c5b(w)
if(J.E(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.o7(D.bn.gcT(w)).getFloat64(0,!0)},
q(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.q(-r.b[0])
return D.m.q(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.nc(0):r
while(v.c>1){u=$.egv()
if(u.c===0)C.ay(B.L0)
t=v.aLa(u).q(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aD5(u)}w.push(D.m.q(v.b[0]))
if(q)w.push("-")
return new C.e0(w,x.hF).hz(0)},
$ifn:1}
A.bsD.prototype={}
A.bsC.prototype={}
A.a7c.prototype={}
A.Wr.prototype={
qk(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.awf()
if(v<0||v>w)C.ay(C.fO(v,0,w,q,q))
if(t.a1w(d,v)!=null)return new A.a7c(r.b)
s=D.b.az(d,r.b).toLowerCase()
if(!D.b.R("</a2ui-json>",s)){v=$.eDe()
v=v.b.test(s)}else v=!0
if(v)return new A.a7c(q)}++r.b}return new A.a7c(q)}}
A.biA.prototype={}
A.biz.prototype={}
A.dMF.prototype={}
A.cKV.prototype={
aUd(d){var w,v=this
v.zq()
w=v.bF_(!1)
v.zq()
if(v.e<v.f)v.qM("unexpected text after the JSON value")
return w},
a2X(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.IH()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bIS()
if(u==="[")return o.bil()
if(u==='"')return o.aOg(!1,e)
if(u==="-"||A.f0s(u))return o.bIQ()
for(t=0;t<3;++t){s=B.crw[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.eg(w,r,v)){o.e=s
return q}}o.qM("unexpected character '"+u+"'")},
bF_(d){return this.a2X(d,!1)},
aIV(d){return this.aBy(new A.cKX(this,d),x.G)},
bIS(){return this.aIV(null)},
aBy(d,e){var w=d.$0()
return w},
bOS(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.J(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.zq()
p=m.e
if(p>=s){m.IH()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qM("expected a key")
v=m.aOg(!1,!m.w)
m.zq()
if(m.e>=s)m.IH()
if(t[m.e]!==":")m.qM("expected ':' after key '"+C.n(v)+"'");++m.e
m.zq()
if(!m.w)if(!(r&&J.E(v,"value"))){p=q&&J.E(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.ayN(J.E(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aIV(v)
else p=m.a2X(!1,B.dTR.k(0,v)&&!m.w)
J.bC(w,v,p)}finally{if(u)m.w=!1}m.zq()
p=m.e
if(p>=s){m.IH()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qM("expected ',' or '}'")}},
ayN(d,e){return this.aBy(new A.cKW(this,e,d),x.W)},
bil(){return this.ayN(!1,!1)},
bOR(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cKY(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.zq()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qM("expected ',' or ']'")}o.zq()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a2X(!1,d)}catch(p){if(C.a2(p) instanceof A.dMF)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a2X(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bCP(d){this.IH()
this.r=!0
return d},
bCO(d){return this.bCP(d,x.z)},
aOg(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.eC("")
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
continue}r=C.be(D.b.Z(v,p+2,t),16)
if(r==null)q.qM("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.eCF()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.fg(r)
o.a+=p
q.e+=4
break A}q.qM("invalid escape '\\"+s+"'")}p=q.e+=2}q.IH()},
bIQ(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.df("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.be(t,null)
if(s==null)s=C.vh(t)
if(s!=null){p=$.eEl()
p=!p.b.test(t)}else p=!0
if(p)r.qM("invalid number '"+t+"'")
if(!isFinite(s))r.qM("number '"+t+"' is out of range")
return s},
zq(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.df(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
IH(){this.qM("unexpected end of the JSON text")},
qM(d){return C.ay(C.eM("Invalid JSON: "+d,this.a,this.e))}}
A.bxY.prototype={}
A.biB.prototype={
ciK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eV($.eFi().E0(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.feN(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cU(o,"`")){n=C.V("`+$",!0,!1,!1,!1)
o=C.a4(o,n,"")}n=D.b.p(o)
m=$.e6K()
n=C.h2(n,m,"",0)
l=$.e6Q()
k=D.b.p(C.h2(n,l,"",0))
n=$.e6X().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.GB(k))
s=p+s[0].length
j=new A.Wr(s,s).qk(d).a
if(j==null){s=D.b.p(D.b.az(d,s))
s=C.h2(s,m,"",0)
k=D.b.p(C.h2(s,l,"",0))
s=n.test(k)?"":k
p=$.awc()
i.push(new A.Kf(D.b.p(C.a4(s,p,"")),!1))
return i}s=D.b.p(D.b.Z(d,s,j))
s=C.h2(s,m,"",0)
k=D.b.p(C.h2(s,l,"",0))
s=n.test(k)?"":k
p=$.awc()
i.push(new A.Kf(D.b.p(C.a4(s,p,"")),!0))
s=$.awf()
if(j<0||j>w)C.ay(C.fO(j,0,w,null,null))
s=s.a1w(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.evG(i,D.b.az(d,v))
return i},
c2t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.edZ(d),k=$.awc(),j=D.b.p(C.a4(l,k,""))
if(J.al(j)===0)throw C.y(A.ehH("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.fbu(j)}catch(u){l=C.a2(u)
if(x.lW.b(l)){v=l
throw C.y(A.ehH("The direct JSON block is not JSON: "+J.VO(v)+" at offset "+C.n(J.ehv(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.ay(A.l2("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.avg(l)
o.d!==$&&C.aX()
t=o.d=new A.bxY(l)}l=C.a([],x.k)
k=J.af(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.ay(A.cQ("A direct JSON payload must be a list of message objects, got "+J.bb(p).q(0)+".",n,"VALIDATION_FAILED",B.aO,n,n,n))
l.push(D.c.gd1(A.eGe(C.a([p],s),r).a))}return l},
gu_(){return this.a}}
A.biC.prototype={
au3(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.l2("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.avg(k)
v=A.eGf(w)
u=A.b7e(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pY(k[r].gCe())
q.toString
t.push(s.a(q))}t.push(v)
p=A.f1Y(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.R.bn(v,l)],x.s)
n=J.t(p,"$defs")
if(x.f.b(n)&&J.bT(n))o.push("### Common Types Schema:\n"+D.R.bn(p,l))
m=w.ad(0,B.bS)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.f2w(o)},
Y4(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.L)(s),++p){w=A.pY(s[p].gCe())
w.toString
w=C.a(["### Catalog Schema:\n"+D.R.bn(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a5(v,"\n\n"))}return D.c.a5(t,"\n\n")},
au4(){return this.Y4(null)},
Y5(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bI(w[t],A.fbe(),u)
s=C.I(s,s.$ti.i("at.E"))
r=new C.eC("")
q=new C.aTz("  ",0,r,[],C.b7f())
q.xv(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a5(p,"\n\n")},
au5(){return this.Y5(null)},
gu_(){return this.a}}
A.blU.prototype={}
A.bBN.prototype={
ceL(d,e,f){var w,v,u={}
u.a=null
w=new A.bBO(this,!0,d,new A.bBP(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.m()}}}
A.bRi.prototype={}
A.Fh.prototype={}
A.R4.prototype={}
A.GB.prototype={$iR4:1}
A.Kf.prototype={}
A.a60.prototype={}
A.It.prototype={
gciC(){var w,v=this,u=$.eF_()
C.h4(v)
w=u.a.get(v)
if(w==null){w=D.c.c4(B.cAL,v.a,new A.beR())
u.n(0,v,w)
u=w}else u=w
return u}}
A.b8A.prototype={
bu2(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b8B(),j=C.ar(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.avg(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.h6(B.cAJ,0,x.lj),v=J.af(w.a),w=w.b,s=new C.fR(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.W(w+q,v.gC(v)):C.ay(C.d7())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aO(0,new A.b8D(r,k))){j=C.ar(x.N)
for(w=J.af(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cQ(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd1(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a5(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aO,l,l,l))}}return t}}
A.b8J.prototype={
bc6(d,e,f,g){var w,v,u,t,s,r=this
r.bO1(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.L)(w),++t)A.ff_(u,w[t])
if(s!==0)r.f=A.evT(r.e.c)},
bQs(d){return this.d},
bO1(d){return}}
A.bFl.prototype={
au3(){return""},
Y4(d){return""},
au4(){return this.Y4(null)},
Y5(d){return""},
au5(){return this.Y5(null)}}
A.aen.prototype={
bw(d){var w,v,u,t,s,r,q,p,o,n=J.kB(d)
if(n.length===0)return C.a([],x.s)
for(w=C.h6(n,0,x.i),v=J.af(w.a),w=w.b,u=new C.fR(v,w);u.t();){t=u.c
t=t>=0?new C.W(w+t,v.gC(v)):C.ay(C.d7())
s=t.a
r=null
q=t.b
r=q
p=s
this.bo7(r,p)}o=C.ar(x.N)
this.bw9(new A.bJu(this,n,o))
w=C.I(o,o.$ti.c)
return w},
aSy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cs(d,x.N),f=C.I(g,C.M(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.L)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.e()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.ec9(new A.bJv(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gT(k)
while(k.t()){j=k.gC(k)
if(q.W(0,j)&&!m.k(0,j))l.push(j)}D.c.er(l)
if(l.length!==0)throw C.y(A.DC("Component '"+D.c.gM(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aO,h,h,h))
A.eZf(p,w,n)}i.aXq(new C.X(f,new A.bJw(i),C.a5(f).i("X<1>")))},
aXq(d){var w,v,u
for(w=C.cs(d,x.N),w=C.cc(w,w.r,C.M(w).c),v=w.$ti.c;w.t();){u=w.d
this.aEz(u==null?v.a(u):u)}},
m(){if(!this.f){var w=this.e
w===$&&C.e()
w.a.m()}this.aD2()},
bwa(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bR6(s)
throw v}finally{if(--u.at===0){D.c.a9(t)
u.aD2()}}if(u.at===0)u.bRH()
return w},
bw9(d){return this.bwa(d,x.z)},
bRH(){var w,v=this.r
if(v.length===0)return
w=C.I(v,x.m4)
D.c.a9(v)
v=this.e
v===$&&C.e()
v.cfL(w)},
aAX(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.e()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cQ("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aO,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aFs(q):r
w=new A.bJ8(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.e()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a4l(C.a([new A.q1(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.e()
p.a.a8m(q)}},
bnS(d){return this.aAX(d,!1)},
biB(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.e()
w=w.a.a.h(0,v)==null&&this.ayT(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bR6(d){var w
for(w=this.Q;w.length>d;)A.evz(w.pop())},
og(d){if(this.at>0)this.Q.push(d)},
aN4(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.og(new A.bJp(w,d))}else{v.H(0,d)
w.og(new A.bJq(w,d))}},
aN7(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.og(new A.bJr(v,d))}else{w.H(0,d)
v.og(new A.bJs(v,d))}},
bIv(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.I(a5,C.M(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.J(x.N,x.c1)
w.n(0,a4,v)
a1.og(new A.bJk(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.cW(v),s=0;s<a3.length;a3.length===u||(0,C.L)(a3),++s){r=a3[s]
if(!t.W(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.e()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.J(u,x.S)
n=p==null
if(!n){m=C.ar(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.L)(w),++s){r=w[s]
if(k.W(0,r))m.E(0,r)}if(m.a!==0)for(u=C.h6(new C.bn(k,C.M(k).i("bn<1>")),0,u),l=J.af(u.a),u=u.b,k=new C.fR(l,u);k.t();){j=k.c
j=j>=0?new C.W(u+j,l.gC(l)):C.ay(C.d7())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.n(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.L)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.n(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a4L(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.e()
t.n(v,r,new C.aYx([d,l.a(A.a4L(a0.cw())),k,e,j]))}}a1.og(new A.bJl(w,v))},
bIw(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.ar(x.N)
s.n(0,d,r)
t.og(new A.bJm(t,d))}s=C.a([],x.s)
for(w=C.cc(e,e.r,C.M(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.og(new A.bJn(r,s))},
aEz(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.og(new A.bJi(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.og(new A.bJj(v,d,w))},
SS(d){var w,v=this,u=v.at>0?v.bXF(d):null
try{v.a4l(C.a([d],x.k))}catch(w){if(u!=null)A.evz(u)
throw w}if(u!=null)v.og(u)},
a4l(d){return A.ec9(new A.bJo(this,d))},
bXF(d){var w,v,u,t,s=this.e
s===$&&C.e()
w=s.a
s={}
s.a=null
v=d instanceof A.q1
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bJt(s,w)}if(d instanceof A.CR)return this.bp9(d)
if(d instanceof A.Mo)return this.br_(d)
return null},
bp9(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.ar(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.L)(s),++n){m=s[n]
l=J.t(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.ePv(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bK
else{h=A.a4L(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.e()
j=j.cw()}u.push(new A.aOG(l,k,i,h,q.a(A.a4L(j))))}}if(u.length===0)return a1
s=v.y
g=C.J(a3,x.S)
if(t.a!==0)for(a3=C.h6(new C.bn(o,C.M(o).i("bn<1>")),0,a3),r=J.af(a3.a),a3=a3.b,q=new C.fR(r,a3);q.t();){p=q.c
p=p>=0?new C.W(a3+p,r.gC(r)):C.ay(C.d7())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.n(0,e,a0)
if(g.a===t.a)break}return new A.bJe(this,a2,u,g,new A.bKu(s))},
br_(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.f1R(a3==null?"/":a3)
u=w.z.h2(0,"/")
if(v.length===0)return new A.bJf(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eZh(s,o)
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
i=D.c.e0(v,0,r)
h=t.b(s)?J.al(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.h6(J.ig(s),0,x.N),t=J.af(a3.a),a3=a3.b,p=new C.fR(t,a3);p.t();){m=p.c
m=m>=0?new C.W(a3+m,t.gC(t)):C.ay(C.d7())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bJg(q,this,a2,i,o,h)}return a0},
brw(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.e()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.eFv(q,u)
if(t!=null)q.e.m7(u)}else t=null
v=t
try{r.a4l(C.a([d],x.k))}catch(s){if(v!=null)w.aob(v)
throw s}if(v==null)return
r.as.E(0,v)
r.og(new A.bJh(r,w,v))},
aD2(){var w,v,u,t
for(w=this.as,v=C.cc(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).m()}w.a9(0)},
bi9(d,e){var w,v=this,u=d[e],t=A.dUL(u)
if(t==null){w=u instanceof A.AP
if(w&&v.f){v.bnS(u)
w=v.r
w.push(u)
v.og(D.c.gch_(w))}else if(w&&v.biB(u,d,e))v.aAX(u,!0)
else v.SS(u)
return null}w=u instanceof A.B8
if(!w)v.bIv(t,A.et1(u))
A:{if(u instanceof A.q1){v.bnU(u)
v.SS(u)
v.aN7(t,!1)
break A}if(w){v.brw(u)
v.aN4(t,!1)
v.aN7(t,!0)
v.aEz(t)
return t}w=v.e
w===$&&C.e()
w=w.a.a.h(0,t)==null&&v.ayT(t,d,e)
if(w){v.biA(t,d,e)
break A}v.SS(u)}v.bIw(t,A.et1(u))
return t},
bnU(d){var w=null,v=d.c
if(v==null||D.c.aO(this.a,new A.bJa(v)))return
throw C.y(A.cQ("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.e3(this.a,new A.bJb(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
ayT(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a5(e).c
if(C.bQ(e,0,C.cu(f,"count",x.S),w).aO(0,new A.bJ7(d)))return!1
for(w=C.bQ(e,f+1,null,w),v=w.$ti,w=new C.b8(w,w.gD(0),v.i("b8<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dUL(u)!==d)continue
if(u instanceof A.q1)return!1
if(u instanceof A.B8)break}return!0},
biA(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.f2U(a0,a1,a2),f=A.eZt(g),e=j.aFs(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cH(0,m.gjE(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gM(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.L)(d),++o){v=new A.q1(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.ea(u,g)
j.a4l(u)}catch(l){m=C.a2(l)
if(m instanceof A.mg){t=m
J.b9(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.e()
u=u.a
k=u.a5L(0,a0)
if(k!=null){k.m()
u.e.m7(a0)}}j.SS(v)
j.SS(h)
j.aN4(a0,!0)
return}throw C.y(J.eE(w))},
aFs(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cQ("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aO,s,s,s))},
bo7(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.d0O.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cQ("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.e3(0,new A.bJc(),x.N).a5(0," or ")+".",w,v,B.aO,w,w,w))
if(d instanceof A.q1){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cQ("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aO,w,w,w))
if(d instanceof A.CR&&d.c.length===0)throw C.y(A.cQ("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aO,w,w,w))}}
A.aOG.prototype={}
A.axx.prototype={
a8Y(d,e){return this.ax.$2(d,e)}}
A.lq.prototype={
gbJ(d){return this.a}}
A.xX.prototype={
P(){return"A2uiReturnType."+this.b}}
A.awC.prototype={
P(){return"AllowedCallers."+this.b}}
A.lW.prototype={
gbJ(d){return this.a}}
A.jp.prototype={}
A.it.prototype={
gKF(){var w,v=this,u=v.ch
if(u===$){w=A.b7e(v.f)
v.ch!==$&&C.aX()
v.ch=w
u=w}return u},
gasK(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.J(x.N,x.G)
for(v=s.x,v=v.gc3(v),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,s.Ii(u.b).a)}v=s.gad2()
t=A.eIi(w,s.gKF(),v)
s.CW!==$&&C.aX()
s.CW=t
r=t}return r},
gchD(){var w,v,u=x.z
u=C.J(u,u)
for(w=this.x,w=w.gc3(w),w=w.gT(w);w.t();){v=w.gC(w)
u.n(0,v.a,this.Ii(v.b).a)}return C.ko(u,x.N,x.G)},
chC(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.Ii(v).a
break A}if(v==null)break A}return w},
a8f(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Ii(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
ara(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Ii(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
Ii(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bvK(d.a,d.b)
w.n(0,d,v)
w=v}else w=v
return w},
bvK(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gCe(),b8=a9.gtn(),b9=A.eHD(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.beV(c4,b7,u,C.ar(s),b8,!1,t)
r=x.X
q=C.J(s,r)
p=C.ar(s)
o=J.Q(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.l2("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.L)(u),++g){f=u[g]
e=J.Q(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.l2("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.bl(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.dg(a1)
if(J.iR(a0.gcb(a1),new A.beZ()))throw C.y(A.l2("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mN(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.af(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.beV(c4,b7,a4,C.ar(s),b8,!0,b0)
v=C.J(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.L)(a4),++g){a5=J.t(a4[g],b4)
if(j.b(a5))for(k=J.fs(J.ig(a5),s),k=k.gT(k);k.t();){i=k.gC(k)
if(q.W(0,i))v.n(0,i,q.h(0,i))}}C.bh(n)
a6=m?h:n
m=C.dS(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cS(v,new A.bf_(m))
p.kh(m)
m=$.b81()
C.h4(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.J(s,r)
for(o=o.gc3(c4),o=o.gT(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dTx.k(0,k))m.n(0,k,l.b)}if(a6!=null)m.n(0,b1,a6)
o=C.J(s,r)
for(l=v.$ti.i("bu<1,2>"),k=new C.bu(v,l).gT(0),j=a9.at;k.t();){a8=k.d
o.n(0,a8.a,A.ayj(A.b7u(A.ayj(A.e7L(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.n(0,b4,o)
if(p.a!==0){o=C.I(p,p.$ti.c)
D.c.er(o)
m.n(0,b5,o)}if(t.length!==0)m.n(0,"allOf",t)
r=C.J(s,r)
for(v=new C.bu(v,l).gT(0);v.t();){a8=v.d
r.n(0,a8.a,A.ayj(A.bf2(a8.b,b7),j,!1,a7,!1))}return new A.aRG(m,r,C.aJ_(w,s),c1)},
gad2(){var w=this.cy
return w==null?this.cy=this.bkS():w},
gtn(){var w=this.f.ad(0,B.bS)
return w>=0},
gCe(){var w,v=this,u=v.db
if(u===$){w=v.bkj()
v.db!==$&&C.aX()
v.db=w
u=w}return u},
aJ(){var w=A.pY(this.gCe())
w.toString
return x.G.a(w)},
bkj(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.gtn()
w=x.N
v=x.X
u=C.J(w,v)
for(t=l.at,s=J.dg(t),r=s.gc3(t),r=r.gT(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ad(0,B.bS)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.n(0,o,A.pY(p.b))}r=l.x
u.n(0,"anyComponent",A.eHA(r.gcb(r)))
if(s.W(t,k))u.n(0,k,A.pY(s.h(t,k)))
t=l.y
t=t.gbA(t)||l.gtn()
if(t){t=l.y
u.n(0,k,A.eHC(t.gcb(t)))}t=C.J(w,v)
t.n(0,"$schema",l.b)
t.n(0,"$id",l.c)
s=l.r
if(s!=null)t.n(0,"protocolVersion",s)
t.n(0,"title",l.d)
t.n(0,"description",l.e)
t.n(0,"catalogId",l.a)
t.n(0,"instructions",l.w)
s=C.J(w,v)
for(r=r.gc3(r),r=r.gT(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.afr(o.b.b)
o.toString
p.a(o)
m=C.tv(null,null,w,v)
m.v(0,o)
s.n(0,n,m)}t.n(0,"components",s)
s=l.y
r=s.gbA(s)
if(r){w=C.J(w,v)
for(v=s.gc3(s),v=v.gT(v);v.t();){s=v.gC(v)
r=s.a
w.n(0,r,l.bwd(r,s.b))}t.n(0,"functions",w)}w=u.a
if(w!==0)t.n(0,"$defs",u)
for(w=J.dr(l.ax),w=w.gT(w);w.t();){v=w.gC(w)
u=q.ad(0,B.bS)
if(!(u>=0&&B.dUj.k(0,v.a)))t.n(0,v.a,A.pY(v.b))}return t},
bwd(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.gtn()?"@call":"call"
o.gtn()
w=e.c
v=$.b81()
C.h4(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eT(w,"$defs")?o.afr(A.bf2(w,C.a7(["$defs",o.at],x.N,x.X))):o.afr(w)
v=C.a([k],x.s)
if(A.eiJ(w,o.at))v.push("args")
if(o.gtn()){t=x.N
s=x.X
r=C.J(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
q=e.b
r.n(0,"returnType",q===B.oz?"void":q.b)
r.v(0,A.e7I(e))
r.n(0,n,C.a7([k,C.a7(["const",d],t,s),"args",u],t,s))
r.n(0,l,v)
return r}t=x.N
s=x.X
r=C.J(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
r.v(0,A.e7I(e))
q=C.a7(["const",d],t,s)
p=e.b
r.n(0,n,C.a7([k,q,"args",u,"returnType",C.a7(["const",p===B.oz?"void":p.b],t,s)],t,s))
r.n(0,l,v)
r.n(0,"unevaluatedProperties",!1)
return r},
afr(d){var w
if(x.f.b(d)){w=$.b81()
C.h4(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.anp(d):this.aPw(d)},
anp(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.anp(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.Ar()
C.h4(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.t(d,p)=="string"){w=J.Q(d)
v=w.h(d,p)
v.toString
C.bl(v)
u=A.ayi(v,this.at,null)
t=C.J(x.N,x.X)
t.n(0,"$ref",v)
for(w=w.gc3(d),w=w.gT(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.Ac.k(0,r))q=!v||!A.ayh(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.n(0,C.bl(r),A.pY(s.b))}}return t}w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),this.anp(t.b))}return w},
aPx(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.aPw(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.Q(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.J(x.N,x.X)
t=D.b.cc(u,"#")
w.n(0,"$ref",t===-1?u:"common_types.json"+D.b.az(u,t))
for(v=v.gc3(d),v=v.gT(v);v.t();){s=v.gC(v)
r=s.a
if(B.Ac.k(0,r)){r.toString
w.n(0,C.bl(r),A.pY(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.ayi(q,this.at,null)
w=C.J(x.N,x.X)
w.n(0,"$ref",q)
for(v=v.gc3(d),v=v.gT(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.Ac.k(0,o))n=!s||!A.ayh(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.n(0,C.bl(o),A.pY(r.b))}}return w}}v=C.J(x.N,x.X)
for(s=J.dr(d),s=s.gT(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.bl(o)
r=r.b
v.n(0,o,this.aPx(r,w&&o==="properties"))}return v},
aPw(d){return this.aPx(d,!1)},
bkS(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.J(h,g)
for(w=j.x,v=w.gc3(w),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
f.n(0,t,j.bTt(t,u.b))}v=C.J(h,g)
for(u=j.y,t=u.gc3(u),t=t.gT(t);t.t();){s=t.gC(t)
r=s.a
v.n(0,r,j.bTv(r,s.b))}t=C.J(h,g)
j.gtn()
s=x.hq
r=C.a([],s)
for(w=J.af(w.gcb(w));w.t();)r.push(C.a7(["$ref","#/components/"+w.gC(w)],h,h))
t.n(0,"anyComponent",C.a7(["oneOf",r,"discriminator",C.a7(["propertyName","component"],h,h)],h,x.K))
if(u.gbA(u)){w=C.a([],s)
for(u=J.af(u.gcb(u));u.t();)w.push(C.a7(["$ref","#/functions/"+u.gC(u)],h,h))
t.n(0,i,C.a7(["oneOf",w],h,x.l_))}w=J.t(j.gKF(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gYJ()
p=j.at
u=J.dg(p)
s=J.dg(w)
do{o=t.a
n=C.ar(h)
A.a7N(f,n)
A.a7N(v,n)
A.a7N(t,n)
for(r=C.cc(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.W(0,l))continue
if(s.W(w,l))t.n(0,l,A.pY(s.h(w,l)))
else if(u.W(p,l)&&!B.aut.k(0,l)){k=A.pY(A.bf2(u.h(p,l),j.gCe()))
j.aLJ(k)
t.n(0,l,k)}}}while(t.a>o)
if(A.eHG(t)&&!t.W(0,i))t.n(0,i,C.a7(["not",C.J(h,g)],h,g))
h=C.J(h,g)
h.n(0,"$schema",y.l)
if(q!=null)h.n(0,"protocolVersion",q)
h.n(0,"catalogId",j.a)
h.n(0,"instructions",j.w)
h.n(0,"components",f)
if(v.a!==0)h.n(0,"functions",v)
h.n(0,"$defs",t)
return h},
bTv(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.gtn()?"@call":"call",i=e.c,h=A.pY(A.bf2(i,q.gCe()))
q.aLJ(h)
if(x.G.b(h)&&J.E(J.t(h,p),o)){w=J.cW(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.n(h,n,u==null?!1:u)}w=[j]
if(A.eiJ(i,q.at))w.push("args")
if(q.gtn()){i=x.N
u=x.X
t=C.J(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=e.b
t.n(0,"returnType",s===B.oz?"void":s.b)
t.v(0,A.e7I(e))
t.n(0,l,C.a7([j,C.a7(["const",d],i,u),"args",h],i,u))
t.n(0,k,w)
return t}i=x.N
u=x.X
t=C.J(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=C.a7(["const",d],i,u)
r=e.b
t.n(0,l,C.a7([j,s,"args",h,"returnType",C.a7(["const",r===B.oz?"void":r.b],i,u)],i,u))
t.n(0,k,w)
t.n(0,n,!1)
return t},
bTt(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.Ii(e),i=j.a,h=$.b81(),g=e.b
C.h4(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pY(j.b)
h.toString
x.G.a(h)
o.a4U(h,!0,w)
g=J.cW(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.J(g,v)
o.ajN(u,"ComponentId")
t=J.Q(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.J(g,v)
r.n(0,"id",u)
r.n(0,n,C.a7(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.af(q==null?D.kS:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.J(g,v)
g.n(0,"type","object")
if(t.W(i,k))g.n(0,k,t.h(i,k))
g.n(0,"properties",r)
g.n(0,l,h)
h=s==null
if(!h||!o.gtn())g.n(0,m,h?!1:s)
return g},
a4U(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.af(d);w.t();)q.bQI(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.Q(d)
if(typeof v.h(d,p)=="string"){u=C.bl(v.h(d,p))
v.cS(d,new A.bf7())
w=A.e7J(u)
q.ajN(d,w==null?D.c.gam(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.Ar()
C.h4(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.bl(v.h(d,o))
v.cS(d,new A.bf8(A.ayi(u,q.at,null)))
v.n(d,"$ref",u)
return}s=A.e7J(v.h(d,"$ref"))
if(s!=null){v=J.t(q.gKF(),"$defs")
v.toString
v=J.eT(x.G.a(v),D.c.gM(s.split("/")))}else v=!1
if(v)q.ajN(d,s)}for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
r=t.b
q.a4U(r,w&&J.E(t.a,"properties"),f)}}},
aLJ(d){return this.a4U(d,!1,!1)},
bQI(d,e){return this.a4U(d,!1,e)},
ajN(d,e){var w,v,u="description",t=J.cW(d)
t.n(d,"$ref","#/$defs/"+e)
if(t.W(d,u)||D.b.k(e,"/"))return
w=J.t(this.gKF(),"$defs")
w.toString
v=J.t(x.G.a(w),e)
if(x.f.b(v)&&typeof J.t(v,u)=="string")t.n(d,u,J.t(v,u))},
bru(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.Q(q)
if(p.gae(q))return q
w=new A.beY(r)
v=r.x
u=r.y
t=w.$3(v.geK(v),u.geK(u),r.z)
s=w.$3(d,e,f)
u=C.J(x.N,x.X)
for(q=p.gc3(q),q=q.gT(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.n(0,v,p.b)}return u},
bPm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.ar(x.N),i=C.I(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.Q(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.Q(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.R(o,"#/"))n=o
else{m=D.b.R(o,u)
n=m?D.b.az(o,t):null}if(n!=null&&D.b.R(n,"#/$defs/")){m=D.c.gM(D.b.az(n,8).split("/"))
m=C.a4(m,"~1","/")
l=C.a4(m,"~0","~")
if(j.E(0,l)&&r.W(s,l))i.push(r.h(s,l))}}D.c.v(i,p.geK(q))}}return j}}
A.aRG.prototype={}
A.cdr.prototype={}
A.bhg.prototype={
aJ(){var w=this.b?"@path":"path"
return C.a7([w,this.a],x.N,x.z)}}
A.Pw.prototype={
cij(d){var w=this,v=d==null?w.e:d,u=C.J(x.N,x.z),t=v?"@call":"call"
u.n(0,t,w.a)
u.n(0,"args",w.b)
if(!v){t=w.c
u.n(0,"returnType",t===B.oz?"void":t.b)}if(v&&w.d!=null)u.n(0,"catalogId",w.d)
return u},
aJ(){return this.cij(null)},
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
$4$initialIndex$initialPosition$preload(d,e,f,g){return this.a.$4$initialIndex$initialPosition$preload(d,e,f,g)},
$2$getTargetSize(d,e){return this.a.$2$getTargetSize(d,e)},
$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g){return this.a.$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g)},
$2$exception$stack(d,e){return this.a.$2$exception$stack(d,e)},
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
$2$pararAoAchar(d,e){return this.a.$2$pararAoAchar(d,e)},
$2$pararAoResponder(d,e){return this.a.$2$pararAoResponder(d,e)},
$2$newRoute$oldRoute(d,e){return this.a.$2$newRoute$oldRoute(d,e)},
$1$5(d,e,f,g,h,i){return this.a.$1$5(d,e,f,g,h,i)},
$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g){return this.a.$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g)},
$2$isClosing(d,e){return this.a.$2$isClosing(d,e)},
$1$reversed(d){return this.a.$1$reversed(d)},
$2$imperativeRemoval(d,e){return this.a.$2$imperativeRemoval(d,e)},
$2$viewInsets$viewPadding(d,e){return this.a.$2$viewInsets$viewPadding(d,e)},
$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i){return this.a.$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i)},
$2$orElse(d,e){return this.a.$2$orElse(d,e)},
$3$error$errorText$hintText(d,e,f){return this.a.$3$error$errorText$hintText(d,e,f)},
$3$enabled$suffixIcon$suffixIconConstraints(d,e,f){return this.a.$3$enabled$suffixIcon$suffixIconConstraints(d,e,f)},
$1$fillColor(d){return this.a.$1$fillColor(d)},
$4$overscroll$physics$platform$scrollbars(d,e,f,g){return this.a.$4$overscroll$physics$platform$scrollbars(d,e,f,g)},
$1$acertou(d){return this.a.$1$acertou(d)},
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
$6(d,e,f,g,h,i){return this.a.$6(d,e,f,g,h,i)},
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
$1$gestureSettings(d){return this.a.$1$gestureSettings(d)},
$1$locationSettings(d){return this.a.$1$locationSettings(d)},
$1$minhaNota(d){return this.a.$1$minhaNota(d)},
$1$progresso(d){return this.a.$1$progresso(d)},
$1$episodio(d){return this.a.$1$episodio(d)},
$1$temporada(d){return this.a.$1$temporada(d)},
$2$progresso$status(d,e){return this.a.$2$progresso$status(d,e)},
$1$disableAnimations(d){return this.a.$1$disableAnimations(d)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$3$body$headers$method(d,e,f){return this.a.$3$body$headers$method(d,e,f)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
$2$color$fontFeatures(d,e){return this.a.$2$color$fontFeatures(d,e)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$4$color$fontSize$height$letterSpacing(d,e,f,g){return this.a.$4$color$fontSize$height$letterSpacing(d,e,f,g)},
$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h){return this.a.$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h)},
$1$admin(d){return this.a.$1$admin(d)},
$4$callback$event$schema$table(d,e,f,g){return this.a.$4$callback$event$schema$table(d,e,f,g)},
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
$1$borderRadius(d){return this.a.$1$borderRadius(d)},
$1$hour(d){return this.a.$1$hour(d)},
$2$color$height(d,e){return this.a.$2$color$height(d,e)},
$2$fillColor$hintText(d,e){return this.a.$2$fillColor$hintText(d,e)},
$1$errorText(d){return this.a.$1$errorText(d)},
$1$minute(d){return this.a.$1$minute(d)},
$6$animation$controller$max$min$target$tween(d,e,f,g,h,i){return this.a.$6$animation$controller$max$min$target$tween(d,e,f,g,h,i)},
$1$ativo(d){return this.a.$1$ativo(d)},
$1$id(d){return this.a.$1$id(d)},
$1$mensagemTipo(d){return this.a.$1$mensagemTipo(d)},
$1$dias(d){return this.a.$1$dias(d)},
$1$horario(d){return this.a.$1$horario(d)},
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
$4$body$id$notificationDetails$title(d,e,f,g){return this.a.$4$body$id$notificationDetails$title(d,e,f,g)},
$1$2$retryIf(d,e,f){return this.a.$1$2$retryIf(d,e,f)},
$4$ativa$icone$secundaria(d,e,f,g){return this.a.$4$ativa$icone$secundaria(d,e,f,g)},
$4$ativo$email$id$preferencias(d,e,f,g){return this.a.$4$ativo$email$id$preferencias(d,e,f,g)},
$1$leisMonitoradas(d){return this.a.$1$leisMonitoradas(d)},
$1$radarLegislativo(d){return this.a.$1$radarLegislativo(d)},
$1$leisDoDia(d){return this.a.$1$leisDoDia(d)},
$1$noticias(d){return this.a.$1$noticias(d)},
$1$serverClientId(d){return this.a.$1$serverClientId(d)},
$1$scopeHint(d){return this.a.$1$scopeHint(d)},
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
$2$atualizarTela(d,e){return this.a.$2$atualizarTela(d,e)},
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
$2$etapasFeitas$ultimoAcesso(d,e){return this.a.$2$etapasFeitas$ultimoAcesso(d,e)},
$2$aberturas$ultimoAcesso(d,e){return this.a.$2$aberturas$ultimoAcesso(d,e)},
$2$silencioso(d,e){return this.a.$2$silencioso(d,e)},
$1$prova(d){return this.a.$1$prova(d)},
$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j)},
$4$opcoes$selecionados$titulo$unica(d,e,f,g){return this.a.$4$opcoes$selecionados$titulo$unica(d,e,f,g)},
$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i){return this.a.$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i)},
$3$area$materia$segmento(d,e,f){return this.a.$3$area$materia$segmento(d,e,f)},
$1$materia(d){return this.a.$1$materia(d)},
$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i){return this.a.$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i)},
$1$aoAtualizar(d){return this.a.$1$aoAtualizar(d)},
$2$rotulo(d,e){return this.a.$2$rotulo(d,e)},
$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j)},
$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k){return this.a.$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k)},
$3$backgroundColor$foregroundColor$overlayColor(d,e,f){return this.a.$3$backgroundColor$foregroundColor$overlayColor(d,e,f)},
$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h){return this.a.$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h)},
$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g){return this.a.$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g)},
$4$cor(d,e,f,g){return this.a.$4$cor(d,e,f,g)},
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
$3$chave$icone$onTap(d,e,f){return this.a.$3$chave$icone$onTap(d,e,f)},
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
$2$radius(d,e){return this.a.$2$radius(d,e)},
$2$fechar(d,e){return this.a.$2$fechar(d,e)},
$2$blend(d,e){return this.a.$2$blend(d,e)},
$3$fechar(d,e,f){return this.a.$3$fechar(d,e,f)},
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
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o)},
$3$pararAoAchar$pararAoResponder(d,e,f){return this.a.$3$pararAoAchar$pararAoResponder(d,e,f)}}
A.bfp.prototype={
aJ(){return C.a7(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.ayR.prototype={
ceD(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aN5(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.t
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.L)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.oM(A.avi(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.ar(w)
u.n(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.J(w,r)
v.n(0,s,o)}p=o.h(0,d)
o.n(0,d,(p==null?0:p)+1)}m.n(0,d,q)
n.x.n(0,e,g.h(0,e))},
c0_(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.bg2(a4,a7)
for(w=new C.bu(a4,C.M(a4).i("bu<1,2>")).gT(0),v=a1.a;w.t();){p=w.d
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
if(!p)throw C.y(C.aW(a3))
a1.aN5(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.t:p,j))return!1}i=C.wD(a2,x.N)
for(w=new C.ix(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.t
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.L)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.n(0,m,f)
i.j3(0,m)}for(w=a1.b;!i.gae(0);){j=i.uO()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.r
v=v.gT(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.n(0,h,m)
i.j3(0,h)}}}return a1.bg5(a4,q,a8)},
axH(d,e,f,g,h){var w,v
if(f>D.m.hF(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.n(0,e,v+w)
return!0},
bg5(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.M(b4).i("bn<1>")
v=C.I(new C.bn(b4,w),w.i("N.E"))
D.c.bi(v,new A.bg0(b1))
w=x.N
u=C.J(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.L)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.t
l=m.length
k=1
j=0
for(;j<m.length;m.length===l||(0,C.L)(m),++j){i=m[j]
if(b5.$1(i)){h=s.h(0,i)
g=h==null?1:h}else g=1
if(g>b6-k)return!1
k+=g}s.n(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.qd(e,e.r,e.e,C.M(e).i("qd<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.W(0,a2)&&!b1.axH(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bn<1>")
a3=C.cs(new C.bn(u,t),w)
a4=C.I(new C.bn(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gT(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.I(a3,C.M(a3).c)
D.c.bi(a6,new A.bg1(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.L)(a6),++p){o=a6[p]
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
if(e!=null)for(t=new C.qd(e,e.r,e.e,C.M(e).i("qd<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.axH(u,a2,f,a0,b6))return!1}}return!0}}
A.q0.prototype={
sccj(d,e){var w,v
A.VG(e)
w=A.b7b(e)
v=this.d
v===$&&C.e()
if(D.kC.jH(v.cw(),w))return
v.mt(0,w)
this.r.m7(w)},
aJ(){var w,v=this,u=C.c9(v.e,x.N,x.z)
u.n(0,"id",v.a)
u.n(0,"component",v.b)
w=v.c
if(w!=null)u.n(0,"@catalogId",w)
w=v.d
w===$&&C.e()
if(w.cw()!=null)u.n(0,"@metadata",w.cw())
return u}}
A.bKu.prototype={}
A.aKb.prototype={
chG(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c9j(d,e){return this.a.W(0,e)},
gc1Q(){var w,v=this.w
if(v==null){v=C.ar(x.x)
for(w=this.a,w=new C.ff(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.I(v,v.$ti.c)
this.w=v}return v},
aRl(d){var w,v,u,t=this
t.boa(d)
t.a.n(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.axL(d)},
cah(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a5(b1))
if(b0.length===0)return
w=C.ar(x.N)
for(v=C.h6(b0,0,x.eq),u=J.af(v.a),v=v.b,t=new C.fR(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.W(v+q,u.gC(u)):C.ay(C.d7())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.jM(q)){j=l.b
q=j
q=q instanceof A.q0
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aW(a7))
q=n.a
if(s.W(0,q))C.ay(A.b8K(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b8K(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.ay(C.fO(o,q,m,"index",a6))}h=D.c.gM(b0).a
v=C.M(s).i("bu<1,2>")
v=C.eal(new C.bu(s,v),h,v.i("N.E"))
g=C.I(v,C.M(v).i("N.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.L)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.L)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.n(0,a3.a,a3.b);++e}s.n(0,n.a,n);++e}s.U3(s,C.bQ(g,d,a6,C.a5(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.L)(b0),++f){a4=b0[f].b
a5=a4
this.axL(a5)}},
boa(d){var w=d.a
if(this.a.W(0,w))throw C.y(A.b8K("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
axL(d){++this.d
d.f.ln(0,new A.bU4(this))
this.b.m7(d)},
acl(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.m()
v.r.m()
w.c.m7(d)}},
bPo(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.adf
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.d6N
else v=A.eek(v)
v=u.y=v}return A.avi(w,J.t(v,t.b))},
c1W(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.f5y(a0)
w=x.N
v=x.hN
u=C.J(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.L)(a0),++r){q=a0[r]
p=J.Q(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cQ("Component missing an 'id'.",e,d,B.aO,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.n(0,o,new C.W(n,q))
else if(m!=null)u.n(0,o,new C.W(m.b,q))
else throw C.y(A.cQ("Cannot create component "+o+" without a 'component' type.",e,d,B.aO,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.W(0,h?a3:i))p=s.W(0,h?a3:i)}if(p)t=k.c0_(u,a2,50,f.gc9i(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.J(w,v)
for(v=new C.bu(s,C.M(s).i("bu<1,2>")).gT(0);v.t();){g=v.d
t=g.a
s=g.b
w.n(0,t,new C.W(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bn<1>")
A.ewh(C.cs(new C.bn(w,v),v.i("N.E")),new A.bU5(w,a2),a1,a3)
if(l){f.e=A.eIb(w,a2)
f.r=a0}return e},
m(){var w,v=this,u=v.a,t=C.M(u).i("bn<1>")
u=C.I(new C.bn(u,t),t.i("N.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.L)(u),++w)v.acl(u[w])
v.e=null
v.b.m()
v.c.m()}}
A.bhW.prototype={
h2(d,e){var w,v,u,t,s,r,q,p=null,o=A.bhZ(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.L)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.t(w,s)
else if(v.b(w)){r=$.a5L()
q=r.b.test(s)?C.be(s,p):p
if(q==null||q<0||q>=J.al(w))return p
w=J.t(w,q)}else return p}return w},
aGq(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.L)(d),++t){s=d[t]
if(u.b(w)){r=J.dg(w)
if(!r.W(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a5L()
q=r.b.test(s)?C.be(s,null):null
if(q==null||q<0||q>=J.al(w))return!1
w=J.t(w,q)}else return!1}return!0},
Bk(d,e,f){var w=A.bhZ(e)
if(w.length!==0&&f==null&&!this.aGq(w))return
if(w.length!==0)A.eII(this.a,w,e)
A.Dl(new A.bi3(this,w,f==null?null:A.azs(f)))},
cjg(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.ejp(A.bhZ(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.rE(o.h2(0,m),null,x.X)
w.n(0,m,new C.oN(new ($.HR())(u),x.oZ))
o.bOi()
w=u}else w=t
if(C.eI(e)===D.azI||C.eI(e)===B.fcJ||e.i("K<0>").b([]))return e.i("rA<0?>").a(w)
s=new C.W(m,C.eI(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("rA<0?>").a(q)}p=A.Ad(new A.bi4(n,e),e.i("0?"))
w.n(0,s,new C.oN(new ($.HR())(p),x.nR))
return p},
bIE(d){var w,v,u,t=A.ejp(d),s=t==="/"?"/":t+"/",r=this.b,q=C.M(r).i("bn<1>")
r=C.I(new C.bn(r,q),q.i("N.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.L)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.R(v,s))u=D.b.R(t,v==="/"?"/":v+"/")
if(u)this.bwA(v)}},
bwA(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.h2(0,d)
A:{if(x.G.b(v)){u=C.c9(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.c9(v,u,u)
break A}if(x.j.b(v)){u=C.I(v,x.X)
break A}u=v
break A}w.mt(0,u)},
bOi(){var w=this.b
w.cS(w,new A.bi1())
w=this.c
w.cS(w,new A.bi2())},
m(){var w=this.d,v=C.I(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.L)(v),++t)v[t].v_(0)
w.a9(0)
this.b.a9(0)
this.c.a9(0)}}
A.mP.prototype={}
A.q1.prototype={
aJ(){var w,v=this,u=x.N,t=C.J(u,x.X)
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
return C.a7(["version",v.a,"createSurface",t],u,x.z)}}
A.CR.prototype={
aJ(){var w=x.N
return C.a7(["version",this.a,"updateComponents",C.a7(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Mo.prototype={
aJ(){var w,v=this,u=v.a,t=x.N,s=C.J(t,x.X)
s.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.n(0,"path",w)
if(v.e||A.ee4(u,"v1.0")>=0)s.n(0,"value",v.d)
return C.a7(["version",u,"updateDataModel",s],t,x.z)}}
A.B8.prototype={
aJ(){var w=x.N
return C.a7(["version",this.a,"deleteSurface",C.a7(["surfaceId",this.b],w,w)],w,x.z)}}
A.AP.prototype={
aJ(){var w=this,v=x.N,u=C.J(v,x.X),t=w.b
if(t!=null)u.n(0,"surfaceId",t)
u.n(0,"functionCallId",w.c)
u.n(0,"callFunction",w.d)
return C.a7(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.NU.prototype={
aJ(){return C.a7(["version",this.a,"agentFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.HZ.prototype={
aJ(){var w,v=C.J(x.N,x.X)
v.n(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.VT)v.n(0,"error",w.aJ())
else v.n(0,"value",this.b)
return v}}
A.VT.prototype={
aJ(){return C.a7(["code",this.a,"message",this.b],x.N,x.X)}}
A.a6d.prototype={
aJ(){return C.a7(["messages",this.cil()],x.N,x.X)},
cil(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aJ())
return t}}
A.a63.prototype={
aJ(){var w,v=this,u=C.J(x.N,x.z)
u.n(0,"name",v.a)
u.n(0,"surfaceId",v.b)
u.n(0,"sourceComponentId",v.c)
u.n(0,"timestamp",v.d.de().ck())
u.n(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.n(0,"userMessage",w)
w=v.r
if(w!=null)u.n(0,"catalogId",w)
w=v.w
if(w!=null)u.n(0,"metadata",w)
return u},
gbJ(d){return this.a}}
A.a64.prototype={
bc5(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cQ("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aO,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbA(w)}if(w)throw C.y(A.cQ("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aO,t,t,t))},
aJ(){var w,v=this,u=C.c9(v.r,x.N,x.z)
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
A.bJx.prototype={}
A.XQ.prototype={
aJ(){return C.a7(["version",this.a,"error",this.b.aJ()],x.N,x.z)}}
A.aHz.prototype={
aJ(){return C.a7(["version",this.a,"rendererFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.awn.prototype={
cik(d){var w=C.J(x.N,x.X)
w.n(0,"supportedCatalogIds",this.a)
return w}}
A.b8I.prototype={
c85(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bu(u,C.M(u).i("bu<1,2>")).gT(0),w=d.c;u.t();){v=u.d
if(A.HE(v.a.c,w))return v.b}return null},
aJ(){var w,v,u,t=C.J(x.N,x.X)
for(w=this.a,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t.n(0,u.c,v.b.cik(u))}return t}}
A.aKc.prototype={
aob(d){var w=this,v=w.a,u=d.a
if(v.W(0,u))throw C.y(A.b8K("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.n(0,u,d)
w.b.n(0,u,d.ax.ln(0,w.f.gaUq()))
w.c.n(0,u,d.ay.ln(0,w.r.gaUq()))
w.d.m7(d)},
a8m(d){var w=this.a5L(0,d)
if(w!=null){w.m()
this.e.m7(d)}},
a5L(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.v_(0)
w=this.c.H(0,e)
if(w!=null)w.v_(0)}return v},
m(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iz(new C.bn(w,C.M(w).i("bn<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a5L(0,s)
if(r!=null){r.m()
u.m7(s)}}q.d.m()
u.m()
q.f.m()
q.r.m()}}
A.VW.prototype={
q(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tS.prototype={
gc0V(){return new C.mC(this.c,x.mr.cA(this.$ti.i("it<1,jp>")).i("mC<1,2>"))},
gc1w(){var w=this.as
if(w==null)return null
return new A.bU6(this,w)},
Mn(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.ay(A.awk("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.NO(v.gc0V().gcb(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.ay(A.awk(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
rL(d){return this.Mn(d,"Item")},
Vp(d,e,f,g){return this.c6v(d,e,f,g)},
c6v(d,e,f,g){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Vp=C.i(function(h,a0){if(h===1)return C.j(a0,v)
for(;;)switch(w){case 0:A.VG(f)
w=d.W(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bP(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.W(0,"name")?6:7
break
case 6:w=8
return C.b(t.pT(A.DD("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$Vp)
case 8:w=1
break
case 7:s=d
case 4:r=A.f9W(s.W(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pT(A.DD("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$Vp)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.b5U(p)
if(x.P.b(o))n=o
else{m=C.J(x.N,x.z)
for(l=J.dr(p),l=l.gT(l);l.t();){k=l.gC(l)
m.n(0,J.a0(k.a),A.b5U(k.b))}n=m}}else n=D.bK
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aF(Date.now(),0,!1).de()
l=typeof s.h(0,"userMessage")=="string"?C.bl(s.h(0,"userMessage")):null
t.ax.m7(new A.a63(q,t.a,e,m,n,l,i,r))
case 1:return C.k(u,v)}})
return C.l($async$Vp,v)},
pT(d){return this.c6w(d)},
c6w(d){var w=0,v=C.m(x.H),u,t=this
var $async$pT=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k1(new A.bU7(t,d))
case 1:return C.k(u,v)}})
return C.l($async$pT,v)},
apT(d){return this.c6B(d)},
c6B(d){var w=0,v=C.m(x.H),u,t=this
var $async$apT=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k1(new A.bU8(t,new A.VW(d.a,d.b,d.c)))
case 1:return C.k(u,v)}})
return C.l($async$apT,v)},
m(){var w,v,u=this
u.CW=!0
w=$.eha()
C.h4(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a9(0)}w.n(0,u,null)
u.z.m()
u.Q.m()
u.f.m()
u.ax.m()
C.k1(new A.bU9(u))}}
A.iF.prototype={
aJ(){var w,v=this,u=C.J(x.N,x.X)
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
if(v!==e)w=e instanceof A.iF&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.blV.prototype={
asb(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.jl("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aZM(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.jl("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.eg(e,"${",u)){v.oo(0,2)
t=this.aYe(this.aDO(v),1)
if(t!=null)w.push(t)}else if(D.b.eg(e,"\\${",u)){v.oo(0,1)
s=v.b
v.oo(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bl(D.c.gam(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.eg(e,"${",q)||D.b.eg(e,"\\${",q))break
v.k9(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bl(D.c.gam(w))+r
else w.push(r)}}n=C.a5(w).i("X<1>")
n=C.I(new C.X(w,new A.blW(),n),n.i("N.E"))
return n},
aDO(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.k9(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.k9(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.jl("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.k9(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.jl("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.jl("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aYe(d,e){var w,v,u,t=null,s=D.b.p(d),r=s.length
if(r===0)return""
w=new A.aZM(s)
v=this.aJO(w,e)
w.xO()
u=w.b
if(u<r)throw C.y(A.jl("Unexpected characters at end of expression: '"+D.b.az(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aJO(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.jl("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xO()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.eg(v,"${",w)){d.oo(0,2)
return t.aYe(t.aDO(d),e+1)}if(d.cw()==="'"||d.cw()==='"')return t.bMj(d)
if(t.bEC(d))return t.bMf(d)
if(d.arB("true"))return!0
if(d.arB("false"))return!1
if(d.arB("null"))return s
u=t.bSd(d)
d.xO()
if(d.cw()==="(")return t.bMd(u,d,e)
else{if(D.b.R(u,"@"))throw C.y(A.jl("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a7(["path",u],w,w)}},
bSd(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cw()==="@"){w=d.lI(1)
if(!this.bEp(w)&&w!=="_")throw C.y(A.jl("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.k9(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cw()
if(this.bEo(t)||t==="_")d.k9(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cw()
if(A.ed0(t)||t==="/"||t==="."||t==="-")d.k9(0)
else if(t==="~"){w=d.lI(1)
if(w!=="0"&&w!=="1")throw C.y(A.jl("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.oo(0,2)}else break}return D.b.Z(v,q,d.b)},
bMd(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.R(d,"@")&&!A.xQ(d,!1))throw C.y(A.jl("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.arz(0,"(")
e.xO()
w=x.N
v=C.J(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cw()!==")"))break
s=this.bSc(e)
e.xO()
if(!e.arz(0,":"))throw C.y(A.jl("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.jl("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xO()
v.n(0,s,this.aJO(e,u))
e.xO()
if(e.cw()===","){e.k9(0)
e.xO()}}if(!e.arz(0,")"))throw C.y(A.jl("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a7(["call",d,"args",v,"returnType","any"],w,x.K)},
bSc(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.xQ(d.cw(),!1))return""
w=d.b
d.k9(0)
for(;;){if(!(d.b<u&&A.ed0(d.cw())))break
d.k9(0)}return D.b.Z(v,w,d.b)},
bMj(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.k9(0)
for(w=d.a.length,v="";d.b<w;){u=d.k9(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.jl("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.k9(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.jl("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
bEC(d){var w=d.cw(),v=w==="-"||w==="+"?1:0
if(this.a2Q(d.lI(v)))return!0
return d.lI(v)==="."&&this.a2Q(d.lI(v+1))},
bMf(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cw()==="-"||d.cw()==="+")d.k9(0)
for(;;){if(!(this.a2Q(d.cw())||d.cw()==="."))break
d.k9(0)}this.bU7(d)
w=D.b.Z(d.a,r,d.b)
v=$.eEk()
if(!v.b.test(w))throw C.y(A.jl("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.fah(w)
if(!isFinite(u))throw C.y(A.jl("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bU7(d){if(d.cw()!=="e"&&d.cw()!=="E")return
d.k9(0)
if(d.cw()==="+"||d.cw()==="-")d.k9(0)
while(this.a2Q(d.cw()))d.k9(0)},
bEp(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
bEo(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a2Q(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aZM.prototype={
lI(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.fg(new C.tI(D.b.Z(u,v,w<=t?w:t)).gM(0))},
cw(){return this.lI(0)},
oo(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cw().length===0?1:q.cw().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
k9(d){return this.oo(0,null)},
arz(d,e){if(this.cw()===e){this.k9(0)
return!0}return!1},
arB(d){var w,v,u=this
if(D.b.eg(u.a,d,u.b)){w=d.length
v=u.lI(w)
if(v.length===0||!A.ed0(v)){u.oo(0,w)
return!0}}return!1},
xO(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cw().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.k9(0)}}}
A.lo.prototype={
ad7(d){var w=this
if(w.d!=null||d==null)return w
return new A.lo(w.a,w.b,w.c,d)},
aJ(){var w,v=this,u=C.J(x.N,x.X)
u.n(0,"path",v.a)
u.n(0,"code",v.b)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.lo&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.ih.prototype={
kk(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.ih(w.a,w.b,w.c,u,s)},
rR(d){return this.kk(null,d)},
q(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.aB(w).q(0)+" ["+w.b+"]: "+w.a+u},
$ibG:1}
A.mg.prototype={
qg(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a5(u).i("ab<1,lo>")
s=C.I(new C.ab(u,new A.b8L(q),t),t.i("at.E"))
return new A.mg(v,C.fM(s,x.v),r.a,r.b,r.c,q,w)},
kk(d,e){return this.qg(null,d,null,e)},
rR(d){return this.qg(null,null,null,d)},
atW(d,e,f){return this.qg(d,null,e,f)},
q(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VR.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VR(v.f,v.a,v.b,v.c,u,w)},
rR(d){return this.kk(null,d)},
q(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mO.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mO(v.f,v.r,v.a,v.b,v.c,u,w)},
rR(d){return this.kk(null,d)}}
A.VV.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VV(v.a,v.b,v.c,u,w)},
rR(d){return this.kk(null,d)}}
A.a6_.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a6_(v.f,v.a,v.b,v.c,u,w)},
rR(d){return this.kk(null,d)}}
A.Av.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Av(v.f,v.a,v.b,v.c,u,w)},
rR(d){return this.kk(null,d)}}
A.HY.prototype={
kk(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.awk(v.a,v.f,v.c,v.b,w,v.Q,u)},
rR(d){return this.kk(null,d)}}
A.vo.prototype={
P(){return"RpcErrorCode."+this.b}}
A.pO.prototype={
kk(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pP(v.a,v.f,v.c,v.b,v.r,u,w)},
rR(d){return this.kk(null,d)},
q(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aB(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VU.prototype={
qg(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a5(u).i("ab<1,lo>")
u=C.I(new C.ab(u,new A.b8E(r),t),t.i("at.E"))
return A.DC(s.a,s.c,s.b,s.as,u,w,v,r)},
kk(d,e){return this.qg(null,d,null,e)},
rR(d){return this.qg(null,null,null,d)},
atW(d,e,f){return this.qg(d,null,e,f)}}
A.a62.prototype={
qg(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a5(u).i("ab<1,lo>")
u=C.I(new C.ab(u,new A.b8H(r),t),t.i("at.E"))
return A.awm(s.a,s.c,s.b,s.as,u,w,v,r)},
kk(d,e){return this.qg(null,d,null,e)},
rR(d){return this.qg(null,null,null,d)},
atW(d,e,f){return this.qg(d,null,e,f)}}
A.rS.prototype={
v_(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibRY:1}
A.lU.prototype={
m7(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.I(o,this.$ti.i("rS<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.L)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a2(q)
t=C.ak(q)
p=$.eE9()
p.cz(D.PO,"Error in EventNotifier listener",u,t)}}},
ln(d,e){var w,v=this
if(v.b)return new A.rS(v,null,v.$ti.i("rS<1>"))
w=new A.rS(v,e,v.$ti.i("rS<1>"))
v.a.push(w)
return w},
m(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a9(w)}}
A.km.prototype={
P(){return"A2uiProtocolVersion."+this.b},
gYJ(){var w=this.c
return D.b.R(w,"v")?D.b.az(w,1):w},
ad(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ifn:1}
A.vk.prototype={}
A.x4.prototype={}
A.wE.prototype={}
A.EO.prototype={
gcb(d){var w,v,u=C.ar(x.N)
for(w=this.a,w=w.gc3(w),w=w.gT(w);w.t();){v=w.gC(w)
if(v.b instanceof A.x4)u.E(0,v.a)}return u}}
A.bg3.prototype={
aUW(d){var w=this.a.h(0,d)
return w==null?B.zJ:w}}
A.aGR.prototype={
lj(d){var w=C.a([],x.d)
new A.bHu(this,new C.xo(x.bX),w).$1(d)
return w},
M8(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.J(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.L)(d),++u){t=J.t(d[u],"properties")
if(!v.b(t))continue
for(s=J.dr(t),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.bl(q)
p=m.W(0,q)
r=r.b
m.n(0,q,p?C.a7(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
aac(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.L)(e),++u){t=e[u]
s=J.Q(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd1(r)
break
default:r=C.a7(["allOf",r],x.N,x.X)
break}return r},
caK(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.qR(d,t))return!0
if(A.qR(d,"/$defs/Checkable")&&!u.M8(d).W(0,"@checks")&&!u.M8(d).W(0,"checks"))return!0
w=u.aac(0,d)
if(w==null)return!1
v=u.lj(w)
return A.qR(v,t)||D.c.aO(v,A.fby())},
acc(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.qR(d,"/$defs/ChildList"))return B.a65
w=D.c.aO(d,A.fbz())
if(w){v=this.lj(this.aac(0,d))
return new A.wE(!A.qR(v,u)&&!A.qR(v,t))}if(A.qR(d,u)||A.qR(d,t))return B.Yk
return null},
c7R(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.J(k,j)
for(w=l.M8(l.lj(l.a)),w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.lj(v.b)
s=l.acc(t)
if(s!=null){i.n(0,u,s)
continue}r=l.lj(l.aac(0,t))
q=l.acc(r)
p=C.J(k,j)
for(o=l.M8(r),o=new C.qd(o,o.r,o.e,C.M(o).i("qd<1,2>"));o.t();){n=o.d
m=l.acc(l.lj(n.b))
if(m!=null)p.n(0,n.a,m)}if(p.a!==0)i.n(0,u,new A.EO(C.ko(p,k,j),q instanceof A.x4))
else if(q!=null)i.n(0,u,new A.wE(q instanceof A.wE&&q.a))}l.bfJ(i)
return C.ko(i,k,j)},
bfJ(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.lj(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.L)(w),++t){s=J.t(w[t],"properties")
if(!u.b(s))continue
r=J.Q(s)
q=n.amY(r.h(s,m))
if(!d.W(0,m))p=J.E(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.n(0,m,B.Yk)
o=n.amY(r.h(s,j))
r=!1
if(!d.W(0,j)){p=o==null
if(J.E(p?l:o.h(0,k),"array")){r=n.amY(p?l:o.h(0,"items"))
r=J.E(r==null?l:r.h(0,k),"string")}}if(r)d.n(0,j,B.a65)}},
amY(d){var w,v,u,t=new C.xo(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.Q(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mN(q,s,x.X)
u=this.lj(C.a7(["$ref",v],s,s))
if(u.length<2)return w.mN(q,s,x.X)
q=u[1]}return null}}
A.h3.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.h3&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.W4.prototype={
P(){return"AnchorKind."+this.b}}
A.ju.prototype={}
A.ym.prototype={}
A.r2.prototype={}
A.uW.prototype={}
A.wH.prototype={}
A.qY.prototype={}
A.ye.prototype={}
A.w5.prototype={}
A.vl.prototype={}
A.R7.prototype={
P(){return"RegexRejection."+this.b}}
A.a_i.prototype={}
A.adR.prototype={
q(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibG:1}
A.cCW.prototype={
lI(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cw(){return this.lI(0)},
hA(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hS("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a3V(){var w=this,v=C.a([w.aJL()],x.n6)
while(w.cw()==="|"){w.hA(0)
v.push(w.aJL())}return v.length===1?D.c.gM(v):new A.w5(C.fM(v,x.iW))},
aJL(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cw()
if(v==="|"||v===")")break
t.push(u.bMg())}w=t.length
if(w===0)return B.aO8
if(w===1)return D.c.gM(t)
return new A.ye(C.fM(t,x.iW))},
bMg(){var w,v,u,t,s,r,q=this,p=q.bMa(),o=q.cw()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qY||p instanceof A.wH)throw C.y(A.hS("Zero-width assertion cannot be quantified",q.b))
w=q.bMh()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cw()==="?")q.hA(0)
r=q.cw()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hS("Possessive or chained quantifiers are not supported",q.b))
return new A.vl(p,s,u)}return p},
bMh(){var w,v,u,t,s=this,r=s.hA(0)
if(r==="*")return new C.Un(null,0)
if(r==="+")return new C.Un(null,1)
if(r==="?")return new C.Un(1,0)
w=s.b-1
v=s.aKF()
if(v==null)throw C.y(A.hS("Malformed quantifier: expected digits after '{'",w))
if(s.cw()===","){s.hA(0)
if(s.cw()==="}")u=null
else{t=s.aKF()
if(t==null)throw C.y(A.hS("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cw()!=="}")throw C.y(A.hS("Unclosed or malformed '{m,n}' quantifier",w))
s.hA(0)
if(v>65535)throw C.y(A.hS("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hS("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hS("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.Un(u,v)},
aKF(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cw()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hA(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hS("Quantifier bound overflow",t))}return u.b===t?null:r},
bMa(){var w,v=this,u=v.cw()
if(u==null)throw C.y(A.hS("Unexpected end of pattern",v.b))
switch(u){case"^":v.hA(0)
return B.aNJ
case"$":v.hA(0)
return B.aNK
case".":v.hA(0)
return new A.r2(C.fM($.eDq(),x.T))
case"(":return v.bMe()
case"[":return v.bMc()
case"\\":return v.bMb()
case"*":case"+":case"?":case"{":throw C.y(A.hS("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hS("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hS("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hS("Unmatched ')'",v.b))
default:v.hA(0)
w=new C.tI(u).gM(0)
return new A.r2(C.fM(C.a([new A.h3(w,w)],x.I),x.T))}},
bMe(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hA(0)
if(u.cw()==="?"){u.hA(0)
w=u.cw()
if(w===":"){u.hA(0)
v=u.a3V()
if(u.cw()!==")")throw C.y(A.hS(t,s))
u.hA(0)
return new A.uW(v)}if(w==="="||w==="!"){u.hA(0)
v=u.a3V()
if(u.cw()!==")")throw C.y(A.hS("Unclosed lookahead '('",s))
u.hA(0)
return new A.wH(v)}throw C.y(A.hS("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a3V()
if(u.cw()!==")")throw C.y(A.hS(t,s))
u.hA(0)
return new A.uW(v)},
bMb(){var w,v,u,t=this,s=t.b
t.hA(0)
if(t.b>=t.a.length)throw C.y(A.hS("Trailing '\\' at end of pattern",s))
w=t.hA(0)
if(w==="b")return B.aNL
if(w==="B")return B.aNM
v=$.egI().h(0,w)
if(v!=null)return new A.r2(C.fM(v,x.T))
u=t.aJT(w,s)
if(u!=null)return new A.r2(C.fM(C.a([new A.h3(u,u)],x.I),x.T))
throw C.y(A.hS("Unsupported escape sequence '\\"+w+"'",s))},
aJT(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d8Y.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cw()!=null){w=s.cw()
w.toString
w=A.f0n(w)}else w=!1
if(w)throw C.y(A.hS("Octal escape sequences are not supported",e))
return 0}if(B.dUm.k(0,d))return new C.tI(d).gM(0)
if(d==="x")return s.aKG(2,e,"\\xHH")
if(d==="u"){if(s.cw()==="{"){s.hA(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cw()!=="}"))break
t=s.hA(0)
if(!A.eu0(t))throw C.y(A.hS("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eS(t,null,16))>>>0
if(u>1114111)throw C.y(A.hS(r+D.m.n6(u,16),e))}if(s.cw()!=="}"||v===0)throw C.y(A.hS("Malformed '\\u{...}' Unicode escape",e))
s.hA(0)
if(u>=55296&&u<=57343)throw C.y(A.hS(r+D.m.n6(u,16),e))
return u}u=s.aKG(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hS("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aKG(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cw()
if(u==null||!A.eu0(u))throw C.y(A.hS("Malformed '"+f+"' escape",e))
w+=this.hA(0)}return C.eS(w,null,16)},
bMc(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hA(0)
w=n.cw()==="^"
if(w)n.hA(0)
if(n.cw()==="]")throw C.y(A.hS("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cw()!=="]"))break
if(n.cw()==="[")t=n.lI(1)===":"||n.lI(1)==="."||n.lI(1)==="="
else t=!1
if(t)throw C.y(A.hS("POSIX character classes are not supported",n.b))
s=n.aJK()
if(n.cw()==="-"&&n.lI(1)!=="]"){r=n.b
n.hA(0)
if(n.cw()==="-")throw C.y(A.hS("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hS(m,l))
q=n.aJK()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hS("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hS("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.h3(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.h3(t,t))}}}if(n.cw()!=="]")throw C.y(A.hS(m,l))
n.hA(0)
o=w?A.dQx(v):A.a4W(v)
return new A.r2(C.fM(o,x.T))},
aJK(){var w,v,u,t=this,s=t.b,r=t.hA(0)
if(r==="[")throw C.y(A.hS("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cw()==="&")throw C.y(A.hS("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hS("Trailing '\\' inside character class",s))
w=t.hA(0)
if(w==="b")return new C.N0([8,!1,s,null])
if(w==="-")return new C.N0([45,!1,s,null])
v=$.egI().h(0,w)
if(v!=null)return new C.N0([null,!0,s,v])
u=t.aJT(w,s)
if(u!=null)return new C.N0([u,!1,s,null])
throw C.y(A.hS("Unsupported escape '\\"+w+"' inside character class",s))}return new C.N0([new C.tI(r).gM(0),!1,s,null])}}
A.cOC.prototype={}
A.aLu.prototype={
gxt(d){return B.tA},
gatF(){return B.dTw},
as4(d){var w,v,u,t,s,r,q=this,p=null,o=q.auZ(d)
A:{if(d instanceof A.q1){w=C.a([new A.Xn(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.CR){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.L)(v),++r)w.push(J.cK(v[r],t,s))
w=C.a([new A.a1u(d.b,w,o)],x.L)
break A}if(d instanceof A.Mo){w=C.a([new A.a1v(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.B8){w=C.a([new A.Xx(d.b,o)],x.L)
break A}if(d instanceof A.AP)q.ach("callRendererFunction")
if(d instanceof A.NU)q.ach("agentFunctionResponse")
w=q.ach(C.t_(C.aB(d).a,p))}return w}}
A.aLv.prototype={
gxt(d){return B.bS},
as4(d){var w,v,u,t,s,r,q=this.auZ(d)
A:{if(d instanceof A.q1){w=C.a([new A.Xn(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.CR){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.L)(v),++r)w.push(J.cK(v[r],t,s))
w=C.a([new A.a1u(d.b,w,q)],x.L)
break A}if(d instanceof A.Mo){w=C.a([new A.a1v(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.B8){w=C.a([new A.Xx(d.b,q)],x.L)
break A}if(d instanceof A.AP){w=C.a([new A.WH(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.NU){w=C.a([new A.a6b(d.b,q)],x.L)
break A}w=this.ach(C.t_(C.aB(d).a,null))}return w}}
A.T1.prototype={
gatF(){return C.dS([this.gxt(this)],x.e)},
aSx(d){var w=null
if(this.gatF().k(0,d))return
throw C.y(A.cQ("Invalid "+this.gxt(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aO,w,w,w))},
auZ(d){var w=A.a61(d.a)
this.aSx(w)
return w},
ach(d){var w=null
return C.ay(A.cQ("Invalid "+this.gxt(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aO,w,w,w))}}
A.c1D.prototype={
aRk(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.ay(A.cQ("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gcb(0).e3(0,new A.c1E(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w)):u}}
A.yz.prototype={}
A.Xn.prototype={}
A.a1u.prototype={}
A.a1v.prototype={}
A.Xx.prototype={}
A.WH.prototype={}
A.a6b.prototype={}
A.aEg.prototype={
gu_(){var w=this,v=w.b
return v===$?w.b=new I.m4(w.c,w.$ti.i("m4<it<1,jp>>")):v},
gacz(){var w,v=this,u=v.Q
if(u===$){w=v.gu_()
v.Q!==$&&C.aX()
u=v.Q=new A.bKg(w,D.ln,v.as,C.J(x.N,x.eu),D.eY)}return u},
XV(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bj(0,new C.aK(d.a,e,u),new A.bxX(w,d,e,u))},
cj8(d){return this.XV(d,B.tA)},
c1P(d){var w,v,u,t
for(w=this.gu_(),v=w.$ti,u=new C.b8(w,w.gD(0),v.i("b8<b6.E>")),v=v.i("b6.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.l2("Catalog '"+d+"' is not supported by this processor. Supported: "+w.e3(w,new A.bxU(this),x.N).a5(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aYy(d,e){this.aR5(e,new A.bxW(this,d,!1))},
aYx(d){return this.aYy(d,null)},
cfM(d,e,f){return this.aR5(f,new A.bxV(this,d,!1))},
cfL(d){return this.cfM(d,!1,null)},
c_5(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aR5(d,e){return this.c_5(d,e,x.z)},
bXR(d){var w,v,u
try{v=A.elW(d)
return v}catch(u){v=C.a2(u)
if(v instanceof A.ih){w=v
this.Q0(w,d)
throw u}else throw u}},
bRA(d,e){var w,v,u,t
try{u=this.alX(d)
return u}catch(t){u=C.a2(t)
if(u instanceof A.ih){w=u
v=A.elU(w,d,e)
this.Q0(v,d)
throw C.y(v)}else throw t}},
bib(d,e){var w,v,u,t,s
try{u=this.ayH(d,!1)
return u}catch(t){u=C.a2(t)
if(u instanceof A.ih){w=u
u=d.a
s=A.bxJ(u,"surfaceId")
v=w.kk(A.bxJ(u,"functionCallId"),s)
this.Q0(v,u)
throw C.y(v)}else throw t}},
bux(){var w,v=this.d.c
if(v!=null)return v
w=this.gu_()
return!w.gae(w)&&w.cH(w,new A.bxK(this))?"1.0":"v0.9"},
Q0(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eMK(e,k.bux()),h=x.f.b(e)&&J.eT(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.elS(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.elS(e,"functionCallId")
r=A.eMH(d,i,h)
q=A.eMJ(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.XQ(A.DD(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pT(w.b)
else k.a.r.m7(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bQ(new A.bxI())}catch(l){}return w},
alX(d){var w,v,u,t=null,s=d instanceof A.mP,r=s?d:t
if(s)return new C.any(r.aJ(),this.e.aRk(A.a61(r.a)).as4(r))
if(x.f.b(d)){s=J.Au(J.ig(d),new A.bxQ())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.c_6(J.cK(w,s,x.X))
u=this.e.aRk(A.a61(v.h(0,"version")))
u.aSx(A.a61(v.h(0,"version")))
return new C.any(v,u.as4(A.ehM(C.bP(v,s,x.z))))}throw C.y(A.cQ("Invalid JSON: Each message must be a JSON object with string keys; got "+J.bb(d).q(0)+".",t,"VALIDATION_FAILED",B.aO,t,t,t))},
c_6(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.dg(w)
q=!q.W(w,"theme")||!J.Au(q.gcb(w),new A.bxT())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.e77(v):null
if(u==null||u.ad(0,B.bS)<0)return d
q=x.N
t=x.X
s=C.c9(d,q,t)
t=C.bP(w,q,t)
t.H(0,"theme")
s.n(0,r,t)
return s},
ayH(d,e){var w,v
A.ewi(d.a)
w=C.a([],x.o0)
for(v=J.af(d.b);v.t();)w.push(this.bO0(v.gC(v),!1))
return w},
bO0(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.Xn){r.bqN(d)
break A}if(d instanceof A.a1u){w=r.aOp(d.b)
r.ayI(w,r.aAZ(w,d.c,d.a))
break A}if(d instanceof A.a1v){v=d.b
w=r.aOp(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.R(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cQ(t,q,"VALIDATION_FAILED",C.a([A.NQ("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.Bk(0,v,d.d)
break A}if(d instanceof A.Xx){v=d.b
r.a.a8m(v)
r.gacz().c1D(v)
break A}if(d instanceof A.WH){if(r.cx){r.aBa(d,!1)
return q}r.aBa(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gacz().VQ(new A.AP(v,d.c,d.d,d.a.c),new A.blJ(!1),s)}if(d instanceof A.a6b)r.gacz().c8b(new A.NU(d.b,d.a.c))}return q},
c1X(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.alX(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.L)(u),++s){r=u[s]
if(r instanceof A.WH)this.aB6(r,!1,w)}},
aBa(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.ay(A.cQ("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aO,v,v,v))}else w=v
this.aB6(d,!1,w)},
aB6(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.Y9(d.d),r=s.a,q=s.d
if(q==null)q=C.ay(A.cQ(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aO,v,v,v))
if(new A.bxB(this,d).$2(q,t).y.h(0,r)==null)C.ay(A.cQ(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aO,v,v,v))
w=A.cQ(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aO,v,v,v)
throw C.y(w)},
bqN(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bVk(a6),a5=a4!=null
if(a5)a2.bnV(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.DC("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.t,B.aO,a3,a3,a3))
if(a5&&a6.a.ad(0,B.bS)<0)a2.cj8(a4).cj6(a6.d)
w=C.eq()
m=a2.$ti
l=m.i("o<it<1,jp>>")
k=C.a([],l)
for(j=a2.gu_(),i=j.$ti,j=new C.b8(j,j.gD(0),i.i("b8<b6.E>")),h=a6.a,g=h.c,i=i.i("b6.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.HE(e.c,g))k.push(f)}j=a2.r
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
m=new A.tS(n,a4,A.eQZ(n,g,l,m.c),new A.lU(f,x.oO),g,j,A.ejo(),new A.aKb(C.J(a5,x.fQ),new A.lU(C.a([],x.mD),x.iT),new A.lU(C.a([],x.eE),x.cj),a4),a3,256,new A.lU(e,x.aK),new A.lU(d,x.bo),new A.lU(a0,x.du),m.i("tS<1>"))
A.VG(i)
m.e=A.rE(A.b7b(i),a3,x.b)
w.sfd(m)
v=null
u=a6.f
if(u!=null&&J.al(u)!==0)try{v=a2.aAZ(w.bs(),u,h)}catch(a1){w.bs().m()
throw a1}o.aob(w.bs())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dr(s),m=m.gT(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yE(j.a))
j=k.a(i.z.h2(0,"/"))
j=j==null?a3:J.cK(j,a5,l)
q=C.bP(j==null?D.zI:j,a5,l)
if(r.b==null)J.ln(q,"")
else J.bC(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yE(j.a))
i.z.Bk(0,"/",q)}else{j=r.a
j=C.a4(j,"~","~0")
p=C.a4(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yE(j.a))
i.z.Bk(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.ayI(w.bs(),v)}catch(a1){o.a8m(n)
throw a1}},
bVk(d){var w=null,v=d.c
if(typeof v=="string")return this.c1P(v)
if(d.a.ad(0,B.bS)<0)throw C.y(A.cQ("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return w},
bnV(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.HE(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.l2("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bPj(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.L)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cA(this.$ti.i("it<1,jp>")).i("kS<1,2>")
t=C.J(r,x.ht)
for(r=new C.BM(q.gT(0),d.gaZp(),w.i("BM<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.kA(q.bj(0,s.a,new A.bxM(s)),new A.bxN(t))}return t},
bpd(d,e){var w,v,u,t,s=x.N,r=C.ar(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.L)(e),++v){u=J.t(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cA(this.$ti.i("it<1,jp>")).i("kS<1,2>")
t=C.J(s,x.dx)
for(s=new C.BM(r.gT(0),d.gaZp(),w.i("BM<1,2>")),w=w.y[1];s.t();){r=s.a
J.kA(this.am_(r==null?w.a(r):r),new A.bxH(t))}return t},
am_(d){return this.z.bj(0,d.a,new A.bxR(d))},
aOp(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.DC("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.t,B.aO,null,null,d))
return w},
aAZ(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ad(0,B.bS)>=0)for(w=0;w<a8.length;++w){v=J.t(a8[w],"id")
if(typeof v=="string"&&!A.xQ(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.elX(A.cQ(u,a4,"VALIDATION_FAILED",C.a([A.NQ("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bQk(a8[w],w,a7,a9))
r=C.I(a6.gc1Q(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.L)(s),++p)r.push(C.bh(J.t(s[p],a5)))
o=a3.bPj(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.c1W(s,n,o,q)
l=a7.b
k=x.N
j=C.ar(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.L)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("X<1>")
g=C.cs(new C.X(j,new A.bxy(a3,a7),r),r.i("N.E"))
r=g.a
if(r===0)return new C.a3J(o,s,a9)
if(m!=null&&i&&r===1&&g.gd1(0)===l.a){r=C.J(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.L)(s),++p){f=s[p]
i=J.Q(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.n(0,v,C.bl(a0?a1:d))}if(A.f5O(s,o,a3.am_(l),m.gceC(),q,new A.bxz(r,a6)))return new C.a3J(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.ff(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aO(s,new A.bxA(i))){h=i.aJ()
a2=C.tv(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.n(0,a5,i)
t.push(a2)}}r=C.I(s,x.G)
D.c.v(r,t)
A.f5w(s,o,a3.bpd(a7,r),t,q,a7.a)
return new C.a3J(o,s,a9)},
ayI(d,e){var w
A.Dl(new A.bxx(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bi6(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ad(0,B.bS)>=0
v=w?B.dT0:B.dT7
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.L)(u),++n){m=u[n]
l=J.Q(m)
k=l.h(m,"id")
k.toString
C.bl(k)
j=l.h(m,"component")
j.toString
C.bl(j)
i=w?C.bh(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bP(g,r,o)
break A}f=h
break A}h=f}f=C.J(r,q)
for(l=l.gc3(m),l=l.gT(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.n(0,d,e.b)}a0=a3.Mn(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.rL(a1.c)===a0){A.Dl(new A.bxw(a1,f,h))
continue}if(l)a2.acl(k)
a2.aRl(A.ej6(k,j,f,i,h))}},
bQk(d,e,f,g){var w,v,u,t
try{u=this.bQj(d,f,g)
return u}catch(t){u=C.a2(t)
if(u instanceof A.mg){w=u
throw C.y(A.elX(w,e,f.a))}else if(u instanceof A.ih){v=u
throw C.y(v.rR(f.a))}else throw t}},
bQj(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.Q(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cQ("Component missing an 'id'.",s,r,B.aO,s,"/id",s))
w=o.h(d,q)
v=f.ad(0,B.bS)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cQ("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aO,s,p,s))
u=e.Q.a.h(0,n)
C.bh(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cQ("Cannot create component "+n+" without a 'component' type.",s,r,B.aO,s,p,s))
if(v&&o)throw C.y(A.cQ("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aO,s,p,s))
if(!v){o=C.c9(d,x.N,x.X)
o.n(0,q,t)
this.XV(e.Mn(s,"Component '"+n+"'"),f).b_j(o)
return o}return this.bQt(d,n,t,e,f)},
bQt(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.bup(d,e,f,g),j="Component '"+e,i=g.Mn(k,j+"'"),h=i.a8f(f)
if(k!=null&&!J.eT(d,"@catalogId")&&h.k(0,m)){w=C.cs(h,x.N)
w.H(0,m)
h=w}v=i.ara(f)
u=A.eMO(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.iR(J.ig(t),new A.bxO())){w=C.n(u.a)
throw C.y(A.cQ(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aO,n,"/"+w,n))}A.VG(t)}o.XV(i,a0).b_j(o.bp8(d,i,g,h))
j=x.N
w=C.dS(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.J(j,x.X)
for(r=J.dr(d),r=r.gT(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.n(0,p,q.b)}o.bZ7(j,e,i,i===g.b,new A.bxP(o,g),a0,"in component '"+e+"'")
return A.eMQ(d,h,k,t,v,f)},
bup(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.dg(d)
if(q.W(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cQ("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aO,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a8f(f).k(0,r)
if(v!==!0&&q.W(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cQ("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aO,t,"/catalogId",t))
return w}return t},
bp8(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.dg(d)
v=w.W(d,n)&&w.W(d,o)}else v=!1
u=g.k(0,o)||v
w=C.J(x.N,x.X)
for(t=J.dg(d),s=t.gc3(d),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.n(0,q,r.b)}if(v)w.n(0,n,t.h(d,n))
else if(e!==f.b)w.n(0,n,e.a)
return w},
aQI(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bxS(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.Q(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eT(d,"@path"))A.eMM(d,p+" at "+l,l)
t=l.length===0?null:J.t(d,"@call")
if(typeof t=="string")this.bo9(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dr(d),w=w.gT(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a4(s,"~","~0")
s=v+C.a4(s,"/","~1")}else s=l
q.$2(r,s)}},
bZ7(d,e,f,g,h,i,j){return this.aQI(d,B.cB3,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bIj(d,e,f,g){var w,v,u
A:{w=d instanceof A.jp
if(w){v=f
u=B.WN}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.WM===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
bo9(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.Q(d),e=f.h(d,j)
if(f.W(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cQ(f,i,h,B.aO,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.W(d,"args")){f=B.mM
break A}if(x.f.b(s)){f=J.cK(s,x.N,x.X)
break A}if(r)C.ay(A.cQ(g+" has null 'args', and 'args' must be an object.",i,h,B.aO,i,a8+"/args",i))
f=C.ay(A.cQ(g+" has non-object 'args'.",i,h,B.aO,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cQ(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aO,i,a8,i))
if(D.b.R(a0,"@")){A.eMR(a0,f,d,g,a8)
if(a3)this.XV(a6,b1).b_k(d)
return}w=new A.bxF(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bh(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("o<it<1,jp>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.L)(a1),++o){n=a1[o]
if(n.y.W(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cQ(m,i,h,C.a([A.NQ("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.L)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a2(l)
if(k instanceof A.mg){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a2S.prototype={
a8Y(d,e){return C.ay(C.bW("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.bfX.prototype={}
A.Zi.prototype={
P(){return"NodeState."+this.b}}
A.jq.prototype={
b3m(d){var w
if(this.Q)return
w=this.r
if(!A.f2E(w.cw(),d))w.mt(0,d)},
m(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bRI(w[v])
u.z=null
u.x.x7(u.a)},
bRI(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a2(u)
v=C.ak(u)
t=$.egZ()
t.cz(D.PO,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aJ(){var w,v,u,t=this,s=t.f
if(s!==B.o3)return C.a7(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a7(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cw()
if(v!=null)w.n(0,"metadata",v)
for(s=J.dr(t.r.cw()),s=s.gT(s);s.t();){u=s.gC(s)
w.n(0,u.a,A.dUt(u.b))}return w},
$iny:1}
A.caT.prototype={
x7(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.I(o,x.kH)
D.c.a9(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.L)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a2(q)
u=C.ak(q)
p=$.egZ()
p.cz(D.PO,t,v,u)}}}}}
A.ls.prototype={
axB(d){return this.as===d?this.at:null},
gwR(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.LG(C.a(v.x.split("/"),w),new A.bhS(),new A.bhT())
s=$.eAn()
r=s.b.test(t)?C.be(t,null):null
if(r!=null)return r}return null},
aS7(d){var w,v,u=this.y
u=u!=null&&u.ad(0,B.bS)>=0
w=x.N
v=x.X
return u?C.a7(["@path",d],w,v):C.a7(["path",d],w,v)},
Wj(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ad(0,B.bS)>=0)w=typeof J.t(d,"@path")=="string"
else{w=J.Q(d)
w=typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")}return w},
Wk(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ad(0,B.bS)>=0
v=J.Q(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
U2(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ad(0,B.bS)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.af(d);w.t();)i.push(l.U2(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.Q(d)
if(typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")&&!w.W(d,"@path"))return l.aS7(C.bl(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.J(v,t)
for(w=w.gc3(d),w=w.gT(w);w.t();){r=w.gC(w)
q=r.a
p=J.fV(q)
if(!p.u(q,k))s.n(0,p.q(q),r.b)}w=C.J(v,t)
if(i.b(u))for(i=J.dr(u),i=i.gT(i);i.t();){v=i.gC(i)
w.n(0,J.a0(v.a),l.U2(v.b))}s.n(0,k,w)
return s}if(typeof v=="string"){o=C.bl(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.R(o,"@")?l.as:null
w=x.N
v=x.X
t=C.J(w,v)
t.n(0,"@call",o)
if(n!=null)t.n(0,j,n)
else if(m!=null)t.n(0,j,m)
w=C.J(w,v)
if(i.b(u))for(i=J.dr(u),i=i.gT(i);i.t();){v=i.gC(i)
w.n(0,J.a0(v.a),l.U2(v.b))}t.n(0,k,w)
return t}i=C.J(x.N,x.X)
for(w=w.gc3(d),w=w.gT(w);w.t();){v=w.gC(w)
i.n(0,J.a0(v.a),l.U2(v.b))}return i},
anR(d){var w,v,u,t=null
for(w=J.af(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.R(v,"@")&&!D.b.R(v,"@@")&&!B.I9.k(0,v)
else u=!1
if(u)throw C.y(A.cQ(y.J+v+y.R+B.I9.a5(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aO,t,t,t))}},
AM(d){var w,v,u
if(D.b.R(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cU(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a4Q(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a4L()
return f?B.fl:k}w=l.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path")){w=l.AM(A.e80(A.th(d)).a)
l.Ph(w)
return l.a.h2(0,w)}if(w&&J.eT(d,"@call")){v=l.amW(d)
if(v instanceof A.mO){l.aly(v)
return f?B.fl:k}u=A.Y9(A.th(d))
if(l.ch&&!D.b.R(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.J(x.N,x.z)
for(w=u.b,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.a4Q(r.b,t,!0))}if(A.A5(s,B.fl))return f?B.fl:k
if(A.A5(s,B.ou))return f?B.ou:k
q=l.bu0(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.th(d)
w=J.dg(p)
l.anR(w.gcb(p))
if(!l.qA(d,e))return d
q=C.J(x.N,x.z)
for(w=w.gc3(p),w=w.gT(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.R(n,"@@")?D.b.az(n,1):n
q.n(0,m,l.a4Q(o.b,t,f))}return q}}else{if(l.Wj(d)){w=l.AM(C.bl(J.t(x.f.a(d),"path")))
l.Ph(w)
return l.a.h2(0,w)}if(l.Wk(d)){u=A.Y9(A.th(x.f.a(d)))
s=C.J(x.N,x.z)
for(w=u.b,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.SV(r.b,t))}q=l.aDK(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.th(d)
if(!l.qA(d,e))return d
q=C.J(x.N,x.z)
for(w=J.dr(p),w=w.gT(w),t=e+1;w.t();){o=w.gC(w)
q.n(0,o.a,l.SV(o.b,t))}return q}}if(x.j.b(d)){if(!l.qA(d,e))return d
w=[]
for(t=J.af(d),o=e+1;t.t();)w.push(l.a4Q(t.gC(t),o,f))
return w}return d},
SV(d,e){return this.a4Q(d,e,!1)},
qA(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.iR(d,new A.bhn(v,e))
if(x.f.b(d)){if(v.Wj(d)||v.Wk(d))return!0
w=v.y
if(w!=null&&w.ad(0,B.bS)>=0&&J.iR(J.ig(d),new A.bho()))return!0
return J.iR(J.i5(d),new A.bhp(v,e))}return!1},
JA(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a4L()
w=f?B.fl:o
return A.rE(w,o,x.X)}w=p.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path"))return p.aR0(p.AM(A.e80(A.th(d)).a))
if(w&&J.eT(d,"@call")){v=p.amW(d)
w={}
w.a=null
if(v instanceof A.mO){w.a=v
return A.Ad(new A.bhK(w,p,f),x.X)}return p.aLB(A.Y9(A.th(d)),e,f,n)}if(w){u=A.th(d)
w=J.dg(u)
p.anR(w.gcb(u))
if(!p.qA(d,e))return A.rE(d,o,x.X)
t=C.J(x.N,x.kr)
for(w=w.gc3(u),w=w.gT(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.R(q,"@@"))q=D.b.az(q,1)
t.n(0,q,p.JA(r.b,s,f,n))}return A.Ad(new A.bhL(t),x.X)}}else{if(p.Wj(d))return p.aR0(p.AM(C.bl(J.t(x.f.a(d),"path"))))
if(p.Wk(d))return p.aLB(A.Y9(A.th(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.th(d)
if(!p.qA(d,e))return A.rE(d,o,x.X)
w=C.J(x.N,x.kr)
for(t=J.dr(u),t=t.gT(t),s=e+1;t.t();){r=t.gC(t)
w.n(0,r.a,p.bQr(r.b,s,n))}return A.Ad(new A.bhM(w),x.X)}}if(x.j.b(d)){if(!p.qA(d,e))return A.rE(d,o,x.X)
w=C.a([],x.j4)
for(t=J.af(d),s=e+1;t.t();)w.push(p.JA(t.gC(t),s,f,n))
return A.Ad(new A.bhN(w),x.X)}return A.rE(d,o,x.X)},
a4R(d,e){return this.JA(d,e,!1,!1)},
bQq(d,e,f){return this.JA(d,e,f,!1)},
bQr(d,e,f){return this.JA(d,e,!1,f)},
aLB(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.J(x.N,x.kr)
for(w=d.b,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.n(0,r,this.JA(q,t,u&&v.ad(0,B.bS)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.Ad(new A.bhH(A.Ad(new A.bhI(p,this,d,o,new A.bhJ(p),f,g),w)),w)},
amW(d){var w=null,v=J.Q(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ad(0,B.bS)>=0)||typeof u!="string"||!D.b.R(u,"@")||!v.W(d,"catalogId"))return w
return new A.mO(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
aly(d){this.d.$1(d)
return null},
ahD(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ad(0,B.bS)>=0&&J.xV(f,"@")&&!J.E(f,"@index")){o=A.jl("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aH8(d,e)
return m}catch(l){m=C.a2(l)
if(m instanceof A.HY){w=m
v=i.aM7(w,f)
if(v==null)throw l
if(a0)k=n&&o.ad(0,B.bS)>=0?i.r:h
else k=h
u=k
if(!A.e84(e)){if(u==null)throw l
A.ejm(g,e)}t=A.e81(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aXl(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.ejl(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aZN?o.cx:e
q=i.bgc(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.ejl(q,a1)
return o}else throw l}}catch(l){p=C.a2(l)
if(i.ch&&A.e1h(p))throw l
i.Jx(p,g)
o=a1?B.fl:h
return o}},
aDK(d,e){return this.ahD(d,e,!1,!1,null,null,null)},
bu0(d,e,f){return this.ahD(d,e,!1,f,null,null,null)},
bUP(d,e){var w=new A.cv6(A.rE(null,null,x.X),A.rE(0,null,x.S))
d.cO(new A.bhQ(w),new A.bhR(this,w,e),x.H)
return w},
a4L(){var w=null,v=new A.mO(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aR0(d){this.Ph(d)
return this.a.cjg(d,x.K)},
Ph(d){var w=this.e
if(w==null||this.a.aGq(A.bhZ(d))||!this.f.E(0,d))return
w.$1(d)},
aH8(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ad(0,B.bS)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.ay(A.jl("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwR(0)
if(v==null)C.ay(A.cQ("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aO,p,p,p))
return m?v:v+C.i3(w)}if(e.a>1000)throw C.y(A.jl("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ad(0,B.bS)>=0?d.d:p
if(u==null){if(l&&m.ad(0,B.bS)>=0&&q.as!=null){t=q.c_4(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.axB(u)
if(s!=null){t=q.TX(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.TX(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aM7(d,e){var w=this.y
if(!(w!=null&&w.ad(0,B.bS)>=0)||D.b.R(e,"@"))return null
if(d.Q!==e)return null
return d.f},
Jx(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a2E
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mO(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.ih?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mO){u=d
break A}if(d instanceof A.Av){u=d instanceof A.HY&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mO(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.ih){u=new A.mO(e,s,d.a,r,d,s,s)
break A}u=new A.mO(e,s,J.a0(d),r,d,s,s)
break A}this.d.$1(u)},
bgc(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aXl(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.e81(s,e,f)
q=new A.a1Q(s,A.rE(null,null,x.X),A.rE(0,null,x.S))
m.d.n(0,r,q)
w=new A.Pw(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a2(p)
t=C.ak(p)
m=C.A8(u,t)
o=new C.b0($.bc,x.ny)
o.nl(m)
v=o}v.cO(new A.bhj(n,q,r),new A.bhk(n,new A.bhl(n,r,q),q,d),x.H)
return q},
chA(d){return A.Ad(new A.bhV(this.bQq(d,0,!0)),x.i2)},
Cm(d,e,f,g){return this.btZ(d,e,f,g)},
btY(d,e,f){return this.Cm(d,e,null,f)},
btZ(b6,b7,b8,b9){var w=0,v=C.m(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Cm=C.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fl:null
if(b7>1000){q.a4L()
u=b3
w=1
break}a4=q.amW(b6)
if(a4 instanceof A.mO){q.aly(a4)
u=b3
w=1
break}p=A.Y9(A.th(b6))
a5=p.b
a6=C.M(a5).i("bu<1,2>")
a7=C.I(new C.bu(a5,a6),a6.i("N.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.L)(a5),++a8){l=a5[a8]
J.b9(m,l.b)}a5=q.y
a5=a5!=null&&a5.ad(0,B.bS)>=0
k=q.alG(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$Cm)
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
q.Jx(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ad(0,B.bS)>=0)if(!J.iR(n,A.ewB())){a6=b8==null?null:b8.ga6F()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.J(x.N,x.z)
for(b0=0;b0<J.al(o);++b0)a6.n(0,J.t(o,b0).a,J.t(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ad(0,B.bS)>=0&&D.b.R(p.a,"@")&&p.a!=="@index"){m=A.jl("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aH8(p,i)}catch(c0){a6=C.a2(c0)
if(a6 instanceof A.HY){d=a6
f=q.aM7(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ad(0,B.bS)>=0?q.r:null
g=b1
if(g==null)throw c0
A.ejm(p.a,i)
m=d
b2=i
e=m instanceof A.aZN?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a2(c0)
a1=C.ak(c0)
q.Jx(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Pw(p.a,e,p.c,f,!0)),$async$Cm)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$Cm)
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
if(!(m instanceof A.pO&&m.f===B.t4)){m=b8==null?null:b8.ga6F()
m=m===!0}else m=!0
if(m){u=B.fl
w=1
break}m=g!=null?a2:new A.a2E(a2,a3)
q.Jx(m,p.a)
u=B.fl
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
return C.l($async$Cm,v)},
aLv(d,e,f,g){var w,v,u=this
if(e>1000){u.a4L()
return g?B.fl:null}w=u.y
if(w!=null&&w.ad(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path")){w=u.AM(A.e80(A.th(d)).a)
u.Ph(w)
return u.a.h2(0,w)}if(w&&J.eT(d,"@call"))return u.aLs(d,e,f,g)
if(w){v=A.th(d)
u.anR(J.ig(v))
if(!u.qA(d,e))return d
return u.aLu(v,e,f,g,!0)}}else{if(u.Wj(d)){w=u.AM(C.bl(J.t(x.f.a(d),"path")))
u.Ph(w)
return u.a.h2(0,w)}if(u.Wk(d))return u.bQc(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.th(d)
if(!u.qA(d,e))return d
return u.bQd(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qA(d,e))return d
return u.alG(d,e+1,f,g)}return d},
bQe(d,e,f){return this.aLv(d,e,null,f)},
aLs(d,e,f,g){var w=this.Cm(A.th(d),e,f,!0)
if(g)return w
return w.b1(new A.bhs(),x.X)},
bQc(d,e,f){return this.aLs(d,e,null,f)},
aLu(d,e,f,g,h){var w=J.dg(d),v=new A.bhu(h,J.kB(w.gcb(d))),u=this.alG(J.kB(w.geK(d)),e+1,f,g)
return x.e7.b(u)?u.b1(v,x.P):v.$1(u)},
bQd(d,e,f,g){return this.aLu(d,e,null,f,g)},
alG(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.c39(f),m=J.Q(d),l=C.dc(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.bhF(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga6F()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aLv(m.h(d,w),e,n,g)}catch(p){u=C.a2(p)
t=C.ak(p)
n.b=!0
if(J.al(k)===0)throw p
return C.dQ(k,!1,r).b1(new A.bhB(u,t),x.W)}if(s.b(v)){o=w
J.b9(k,v.cO(new A.bhC(j,o),new A.bhD(n),r))}else j.$2(w,v)}if(J.al(k)===0)return l
return C.dQ(k,!1,r).b1(new A.bhE(l),x.W)},
bQf(d,e,f,g){var w,v,u,t=[],s=new A.bhv(t,f),r=new A.bhy(this,d,e,f,new A.bhx(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.bhw(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
b_r(){var w=this
return A.a8B(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
TX(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.axB(d):null
else w=e
return A.a8B(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
c_4(d){return this.TX(d,null)},
aZo(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a7(["event",C.a7(["name",d,"context",C.J(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bP(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.t(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aLt(C.bP(s,v,u),e)
if(x.c4.b(q))return q.b1(new A.bhU(t),x.dZ)
if(q==null)return p
w=C.c9(t,v,u)
w.n(0,"event",q)
return w}if(t.W(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aLt(t,e)}return p},
aLt(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bP(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.af(J.ig(m));v.t();)w.push(J.a0(v.gC(v)))
u=w}else u=D.t
t=n.W(0,o)
s=new A.bht(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.i5(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ad(0,B.bS)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.L)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bQf(w,0,l,v)
return x.e7.b(p)?p.b1(s,x.dZ):s.$1(p)}}
A.aUs.prototype={
q(d){return"<"+this.a+">"},
gbJ(d){return this.a}}
A.a2E.prototype={$ibG:1}
A.c39.prototype={
ga6F(){if(!this.b){var w=this.a
w=w==null?null:w.ga6F()
w=w===!0}else w=!0
return w}}
A.cv6.prototype={}
A.a1Q.prototype={}
A.ai1.prototype={
aXl(d,e,f){var w
if(!A.e84(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.e81(d.a,w,f))},
b3U(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.n(0,d,e)
for(v=new C.ff(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.M(w).i("bn<1>")
v=C.I(new C.bn(w,v),v.i("N.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.L)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aZN.prototype={}
A.DV.prototype={
P(){return"Behavior."+this.b}}
A.kO.prototype={}
A.oh.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.oh&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aU(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aJ(){return C.a7(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.aBW.prototype={
wu(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.ln(0,w.gbJ7())
w.aKK()},
bJ8(d){return this.aKK()},
aKK(){if(this.x)return
A.Dl(new A.bpi(this))},
aD4(){var w,v=this.f,u=C.I(v,x.lD)
D.c.a9(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.L)(u),++w)u[w].$0()},
ai9(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.ln(0,new A.bpM(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aLx(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.m0&&c7.d)
else w=!1
if(w)return c7.a===B.m0?B.atr:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ad(0,B.bS)>=0
t=w.a4R(c6,0)
if(x.f.b(c6))if(u)w=J.eT(c6,c1)
else{w=J.dg(c6)
w=w.W(c6,c2)&&!w.W(c6,c3)}else w=!1
if(w)s=C.bl(J.t(c6,u?c1:c2))
else s=c0
w=new A.bpA(b9,c7,s)
r=b9.ai9(t,new A.bpl(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a5(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.kC.jH(p.b,c6))return p.a
v=new A.bpm(b9,c6)
w.n(0,q,new C.aXD(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.Q(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.Au(w.gcb(c6),new A.bpn())}else w=!1
if(w){w=C.bP(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.ay(A.cQ('ChildListTemplate "componentId" must be a String, got '+J.bb(o).q(0)+".",c0,c4,B.aO,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.ay(A.cQ('ChildListTemplate "path" must be a String, got '+J.bb(n).q(0)+".",c0,c4,B.aO,c0,c0,c0))
w=b9.a.c
v=new A.bpv(b9,new A.bfp(o,n))
r=b9.ai9(w.a4R(w.aS7(n),0),new A.bpo(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.qV(c6,1e4)
v=w.$ti.i("ab<at.E,oh>")
w=C.I(new C.ab(w,new A.bpp(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.du(c6,x.X):D.kS
l=C.a([],x.kc)
k=new A.bpj(l)
j=new A.bpx(b9,c8,k)
for(w=J.Q(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.iR(J.ig(a1),new A.bpq())){a2=C.I(c8,d)
a2.push(D.m.q(a0))
a2=D.c.a5(a2,"/")
i.pT(A.DD(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.bb(a1).q(0)+".","/"+a2,e))
continue}a2=J.dg(a1)
a3=a2.W(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.dg(a3)
if(!(a4.W(a3,c1)&&!a4.W(a3,"@call"))){a4=a4.W(a3,c2)&&!a4.W(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a0(a6).length!==0?J.a0(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wL)
a2=new A.bpw(a9,a8)
b1=b9.ai9(h.chA(a3),new A.bpr(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bps(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.J(w,x.z)
b3=c7.b
if(b3==null)b3=C.J(w,x.o)
for(v=J.dr(c6),v=v.gT(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.kO(B.x6,c0,c0,!1,!1)
i=i.b
h=C.I(c8,w)
h.push(b4)
b6=b9.aLx(i,b5,h,!1,b2)
if(b5.a!==B.tK)b2.n(0,b4,b6)}for(w=new C.bu(b3,C.M(b3).i("bu<1,2>")).gT(0);w.t();){b7=w.d
if(b7.b.a===B.m0&&!b2.W(0,b7.a))b2.n(0,b7.a,B.atr)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kO(B.x6,c0,c0,!1,!1)
w=J.eFz(c6)
return w.gc3(w).e3(0,new A.bpt(b9,b8,c8,!1),x.X).by(0)
case 4:return c6}},
aLw(d,e,f,g){return this.aLx(d,e,f,g,null)},
anv(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.e()
v=w.m2()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mt(0,this.boI(u,d,e))},
boI(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bP(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.Q(p)
if(s.b(m.h(p,n)))l=C.bP(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iz(r.a(m.h(p,n)),!0,q):C.J(w,v)
m.n(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eS(n,i,i)
m=J.Q(p)
if(s.b(m.h(p,k)))l=C.bP(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iz(r.a(m.h(p,k)),!0,q):C.J(w,v)
m.n(p,k,l)
p=m.h(p,k)}}j=D.c.gam(e)
if(s.b(p))J.bC(p,j,f)
else if(t.b(p))J.bC(p,C.eS(j,i,i),f)
return u},
a5b(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.vH(x.gF),g=f==null
h.v(0,g?C.ar(x.K):f)
if(d==null||!h.E(0,d))return new A.kO(B.x6,i,i,!1,!1)
w=j.d
w===$&&C.e()
v=w.lj(d)
if(w.acc(v) instanceof A.wE)return new A.kO(B.aHw,i,i,!1,!1)
if(D.c.aO(v,new A.bpC(f)))return new A.kO(B.x6,i,i,!1,!1)
h.v(0,v)
if(w.caK(v))return new A.kO(B.tK,i,i,!1,!1)
if(A.qR(v,"/$defs/Action"))return new A.kO(B.X8,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ad(0,B.bS)>=0
s=j.boQ(d)
if(A.qR(v,"/$defs/DynamicBoolean"))return new A.kO(B.m0,i,i,!0,!1)
if(A.qR(v,"/$defs/DynamicString")&&!D.c.aO(B.a7A,new A.bpD(j,v))&&!D.c.aO(s,new A.bpE(j,t)))return new A.kO(B.m0,i,i,!1,!0)
if(D.c.aO(B.a7A,new A.bpF(j,v)))return new A.kO(B.m0,i,i,!1,j.bEn(d,e,f))
if(!g&&D.c.aO(v,A.f7R()))return new A.kO(B.X8,i,i,!1,!1)
if(D.c.aO(s,new A.bpG(j,t))){r=D.c.aO(s,new A.bpH(j,t))
q=D.c.aO(s,new A.bpI(j,t))
p=D.c.aO(s,new A.bpJ(j,t))
o=D.c.aO(s,new A.bpK(j,t))
g=r&&!q
return new A.kO(B.m0,i,i,g,!r&&p&&!o)}n=w.M8(v)
if(D.c.aO(v,new A.bpL())||n.a!==0){m=C.J(x.N,x.o)
for(g=new C.bu(n,C.M(n).i("bu<1,2>")).gT(0);g.t();){l=g.d
w=l.a
m.n(0,w,j.a5b(l.b,w,h))}return new A.kO(B.BK,m,i,!1,!1)}k=w.aac(0,v)
if(k!=null)return new A.kO(B.aHx,i,j.a5b(k,i,h),!1,!1)
return new A.kO(B.x6,i,i,!1,!1)},
bSq(d){return this.a5b(d,null,null)},
bEn(d,e,f){var w,v,u,t,s,r,q,p,o=new C.vH(x.gF)
o.v(0,f==null?B.dTP:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.Q(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.iR(r,new A.bph(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.e()
p=s.lj(C.a7(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
IF(d,e){var w,v,u,t,s=this.d
s===$&&C.e()
w=s.lj(d)
if(A.qR(w,"/$defs/DataBinding")||A.qR(w,"/$defs/FunctionCall"))return!0
v=s.M8(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
boQ(d){var w=C.a([],x.d)
new A.bpg(this,new C.vH(x.gF),w).$1(d)
return w},
bXK(d){var w,v,u=J.Q(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bQz(d){var w,v,u,t,s=J.t(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.e()
v=x.N
u=w.lj(C.a7(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.Q(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
T4(d){return this.bRK(d)},
bRK(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$T4=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.b_r().btY(d,0,!1),$async$T4)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a2(h)
if(q instanceof A.pO&&q.f===B.t4){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pO?q.e:null
l=r.a
k=l.a
j=q instanceof A.pO?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pT(A.DD(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$T4)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$T4,v)},
bQl(d,e,f){var w=d.aZo(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.Wj(e))return d.aZo(d.SV(e,0),f)
return null},
m(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.v_(0)
v.r=null
v.aD4()}}
A.amp.prototype={}
A.acl.prototype={
bcy(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.a_c(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.ln(0,new A.bAe(v))
v.y!==$&&C.bR()
v.y=w
u=u.c.ln(0,new A.bAf(v))
v.z!==$&&C.bR()
v.z=u
v.a58(new A.bAg(v))},
a58(d){var w=this
if(w.as)return;++w.CW
try{A.Dl(d)}finally{if(--w.CW===0&&w.at)w.m()}},
alx(d,e,f,g){var w
if(!this.cx.bj(0,new C.W(e,f),new A.bAc()).E(0,d))return
w=this.a
w.pT(A.DD(d,null,null,g,null,w.a))},
bPZ(d){var w
if(this.as)return
w=this.a
w.pT(A.ej5(w,d))},
bQ0(d){if(this.as||!this.db.E(0,d))return
this.a.apT(new A.VW("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bQ1(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pT(A.DD("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
ahS(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bPd()
w.bVx()},
bPd(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("jq<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.I(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.L)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.H(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a3t(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bVx(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Cr(new A.bAd(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bQ1()},
a0w(d){var w,v,u,t=this.$ti.i("o<jq<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bp(u,C.M(u).i("bp<2>")))}return s},
m(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Dl(new A.bAh(w))},
afS(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bIr(v.a.y,"/",B.dMB,null)
if(w.Q||!v.d.W(0,w))return
v.Q=v.d.h(0,w)
v.c.mt(0,w)},
bJ5(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.afS()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gT(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a3t(u)}}finally{--r.ch
r.ahS()}},
bJ6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cS(q,new A.bAa(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("jq<1>")
w=C.ar(q)
v=!1
q=C.I(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.L)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.b9(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.mt(0,null)
j.PU(t)
if(o.h(0,q.y)!=null)j.afS()}}for(q=w,q=C.cc(q,q.r,C.M(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a3t(r)}}finally{--j.ch
j.ahS()}},
aIF(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aL_(j.aK6(d,e,B.S_,a1),f,a1,g,B.zJ)
if(g!=null){j.w.bj(0,d,new A.bA0(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.rL(h.c)}catch(p){i=C.a2(p)
if(i instanceof A.Av){v=i
j.alx("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aL0(j.akT(d,e,B.S0,A.Ad(new A.bA1(h),x.b),a1,i),h,f,a1,g,B.zJ).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.alx("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aL0(j.akT(d,e,B.S0,A.Ad(new A.bA2(h),x.b),a1,i),h,f,a1,g,B.zJ).a}j.cx.H(0,new C.W(d,e))
n=w.chC(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.bfX(i,h,A.f6j(i,e,A.eIa(i),a0,j.gbPY(),j.gbQ_(),n))
n=A.em7(A.etV(d,e,a1),d,h.b,e,B.mM,o,B.o3,A.Ad(new A.bA3(h),x.b),j.$ti.c)
n.y=t
s=j.alj(n,h,f,a0,a1,g,w.gasK().aUW(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.aBW(i,n,C.a([],x.u),C.J(m,x.lQ))
k=i.a
i=i.b
w=k.rL(i.c)
k=w.gad2()
l.d=A.ePg(n,w.gKF(),k)
i=A.eLa(l.bSq(n),w.ara(i.b))
l.c!==$&&C.bR()
l.c=i
m=A.rE(C.J(m,x.z),null,x.P)
l.e!==$&&C.bR()
l.e=m
l.wu()
r=l}catch(p){j.PU(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.m()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.e()
q=i.adZ(new A.bA4(j,s))}catch(p){r.m()
j.PU(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.m()}else s.y=q
return s.a},
bIr(d,e,f,g){return this.aIF(d,e,f,g,null,1)},
bp7(d){var w,v
try{w=this.a.rL(d.c).x.h(0,d.b)
return w}catch(v){if(C.a2(v) instanceof A.Av)return null
else throw v}},
akT(d,e,f,g,h,i){return A.em7(A.etV(d,e,h),d,i,e,B.mM,null,f,g,this.$ti.c)},
aK6(d,e,f,g){return this.akT(d,e,f,null,g,"Placeholder")},
alj(d,e,f,g,h,i,j){var w=this,v=d.f===B.Hi?w.cx.h(0,new C.W(d.b,d.d)):null,u=w.$ti,t=new A.amp(d,f,h,i,j,e,g,v,C.J(x.U,u.i("jq<1>")),C.ar(x.N),u.i("amp<1>"))
w.d.n(0,d,t)
w.e.n(0,f,d)
w.f.bj(0,d.b,new A.bAb(w)).E(0,d)
return t},
aL_(d,e,f,g,h){return this.alj(d,null,e,null,f,g,h)},
aL0(d,e,f,g,h,i){return this.alj(d,e,f,null,g,h,i)},
boh(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.bEr(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.o3){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a0w(e):B.ade
r=new C.X(s,new A.bzU(g),C.a5(s).i("X<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jq<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.L)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.alx("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aL_(g.aK6(d,a0,B.Hi,a3),a1,a3,a2,B.zJ)
return t.a}catch(n){u.kh(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bp7(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.o3
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.S_))if(!t)if(l==null)if(j===B.S0){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.S_){g.w.bj(0,d,new A.bzV(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a0w(e):B.ade
r=new C.X(s,new A.bzW(g),C.a5(s).i("X<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jq<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.L)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aIF(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kh(v)
throw n}},
bEr(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
boP(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.ar(x.U)
if(a3===0)return a4
w=new A.bzZ(C.J(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dr(a5.e),v=v.gT(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.x4){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aK(q,a1,a1),p,u))return a4
continue}if(o instanceof A.wE){if(!s.b(p))continue
r=J.Q(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.oh){if(w.$3(new C.aK(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aK(q,a1,a1),l,u))return a4}continue}r=o instanceof A.EO
k=a1
j=a1
if(r){i=o.gcb(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.Q(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aK(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.M(k),f=new C.qK(k,k.r,g.i("qK<1>")),f.c=k.e,e=J.Q(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aK(q,m,d),a0,u))return a4}}}}return a4},
a3t(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bHo(d)}finally{--w.ch
w.ahS()}},
bHo(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.e()
c7=c7.cw()
w=c7}if(w==null)w=B.mM
c7=x.N
v=x.X
u=C.bP(w,c7,v)
t=C.ar(c7)
s=c4.$ti
r=s.i("o<jq<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.boP(c8,u)
o=C.J(c7,x.S)
for(n=c8.z,n=new C.bu(n,C.M(n).i("bu<1,2>")).gT(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.n(0,j,(k==null?0:k)+1)}else for(k=c4.a0w(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.L)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.J(x.U,s.i("jq<1>"))
s=x.S
e=C.J(c7,s)
c6.b=!1
d=new A.bA7(c6,c8,e)
a0=new A.bA9(c6,c4,C.J(x.ot,s),c8,f,q,e)
for(s=J.dr(c8.e),s=s.gT(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.x4){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aK(a2,c5,c5),a3,m)
if(a5!=null)u.n(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.wE){if(!i.b(a3))continue
a1=J.Q(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.oh){b0=a9.c
a5=a0.$4$index(new C.aK(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aK(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.n(0,a2,a7)
continue}a1=a4 instanceof A.EO
b1=c5
if(a1){b2=a4.gcb(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.Q(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aK(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.M(b4),b6=new C.qK(b4,b4.r,b0.i("qK<1>")),b6.c=b4.e,b7=J.Q(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bP(a9,c7,v)
a5=a0.$3(new C.aK(a2,a8,b8),b9,m)
if(a5!=null)a7.n(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.n(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kh(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bu(v,C.M(v).i("bu<1,2>")).gT(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.o3)t.E(0,r.b)}for(v=C.cc(t,t.r,t.$ti.c),s=f.$ti.i("bp<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bp(f,s).aO(0,new A.bA8(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gae(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cw()
c7=C.I(new C.bn(u,C.M(u).i("bn<1>")),c7)
v=c7.length
s=J.Q(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.L)(c7),++h){a2=c7[h]
u.n(0,a2,A.edt(s.h(c3,a2),u.h(0,a2)))}n.b3m(new C.mC(u,x.bj))
if(!n.Q)c4.bGR(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.L)(c0),++h)c4.PU(c0[h])},
bGR(d){new A.bA6(this).$2(d,"")},
ahc(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.I(new C.bp(v,C.M(v).i("bp<2>")),l.$ti.i("jq<1>"))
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
if(s.gae(s))v.H(0,t)}for(v=w.Q,v=C.cc(v,v.r,C.M(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gae(n))q.H(0,o)}}if(e&&d.f===B.Hi)if(!(r&&s.aO(0,new A.bA5(l,d)))&&l.cx.h(0,new C.W(t,d.d))==w.w)l.cx.H(0,new C.W(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.L)(u),++m)l.ahc(u[m],e)
d.m()},
PU(d){return this.ahc(d,!0)}}
A.m0.prototype={
ga1n(){return B.fco},
u(d,e){if(e==null)return!1
if(!(e instanceof A.m0))return!1
if(this.ga1n()!==e.ga1n())return!1
return A.edE(this.a,e.a)},
gG(d){return C.aU(this.ga1n(),A.edF(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a1O.prototype={
ga1n(){return B.fcC},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a1O))return!1
if(this.c!==e.c)return!1
return this.b6G(0,e)},
gG(d){return C.aU(A.m0.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.blJ.prototype={}
A.bKg.prototype={
c8b(d){var w,v,u,t=d.b,s=t.a
if(!this.d.W(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.ePE(w.a)
if(u==null)u=B.atB
this.alZ(s,A.pP(v,u,null,null,w.aJ(),s,null))
return}this.bRF(s,t.b)},
VQ(d,e,f){return this.c8e(d,e,f)},
c8e(d,e,f){var w=0,v=C.m(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$VQ=C.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.alY(d,f,k),$async$VQ)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a2(h)
if(m instanceof A.pO){q=m
i=new A.HZ(j,null,new A.VT(q.f.c,q.a))}else{p=m
o=p instanceof A.ih?p.a:J.a0(p)
m=J.al(o)===0?y.X:o
i=new A.HZ(j,null,new A.VT("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aHz(i,d.a)
w=8
return C.b(r.a1h(l),$async$VQ)
case 8:u=l
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$VQ,v)},
alY(d,e,f){return this.buc(d,e,f)},
buc(d,e,f){var w=0,v=C.m(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$alY=C.i(function(a0,a1){if(a0===1)return C.j(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pP("RpcHandler is disposed.",B.atA,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pP("Surface not found: "+q,B.kb,null,null,null,null,null))
s=null
try{s=A.Y9(d.d)}catch(g){h=C.a2(g)
if(h instanceof A.ih){r=h
throw C.y(A.pP(r.a,B.kb,null,null,null,null,null))}else throw g}n=s.a
m=t.bQi(s.d,n,e)
q=m.f.c
p=d.a
if(!A.HE(q,p)){h=q
throw C.y(A.pP("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.kb,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pP("Function not found: "+n,B.kb,null,null,null,null,null))
t.aB4(l,n,f)
t.bo8(s.b,e,m,f)
h.a=h.b=null
q=t.bqW(e,m,p,f,new A.bKk(h))
k=A.a8B(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bKp(m,e),q.y,q.f).TX(m.a,A.WS(m))
j=t.bQh(s.b,k,new A.bKl(h),new A.bKm(h))
i=A.eiH(m,l,j)
q=J.Q(i)
if(q.gbA(i))throw C.y(A.pP("Invalid function arguments for '"+n+"': "+q.e3(i,new A.bKn(),x.N).a5(0,"; "),B.kb,null,null,null,null,null))
h.a=h.b=null
u=t.a2N(d.c,l,j,k,new A.bKo(h))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$alY,v)},
aB4(d,e,f){var w=null,v=A.pP("Function '"+e+y.Y,B.kb,w,w,w,w,w)
throw C.y(v)},
bo8(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.M(d).i("bp<2>")
o=C.I(new C.bp(d,o),o.i("N.E"))
w=C.a5(o).i("e0<1>")
o=new C.e0(o,w)
o=new C.b8(o,o.gD(0),w.i("b8<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.anr(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.bDX(t.b,e,f,g)
for(w=J.Q(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.anr(o,w.h(s,r)))}if(u)throw C.y(A.pP(y.o,B.A1,q,q,q,q,q))},
bDX(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kS
v=J.Q(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.R(u,"@")){t=this.bQp(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.aB4(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kB(J.i5(r))
return r!=null?[r]:D.kS}return J.kB(v.geK(d))},
bQp(d,e,f){var w,v="catalogId",u=null,t=J.Q(d),s=t.h(d,v)
if(t.W(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bQh(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.J(x.N,x.z)
for(p=new C.bu(d,C.M(d).i("bu<1,2>")).gT(0);p.t();){o=p.d
o.toString
v=o
J.bC(w,v.a,e.SV(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bA(t)?j:t
o=g.$0()!=null?B.kb:B.A1
o=A.pP(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a2(m)
if(p instanceof A.pO)throw m
else{s=p
l=g.$0()
r=l==null?A.efL(s):l
q=r instanceof A.ih?r.a:J.a0(r)
p=J.bA(q)?j:q
o=A.e1h(r)?B.kb:B.A1
throw C.y(A.pP(p,o,r,k,k,k,k))}}},
a2N(d,e,f,g,h){return this.bEg(d,e,f,g,h)},
bEg(d,e,f,g,a0){var w=0,v=C.m(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a2N=C.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a8Y(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a2N)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bA(p)?y.X:p
l=A.pP(l,B.kb,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.HZ(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a2(h)
if(l instanceof A.pO)throw h
else{o=l
j=a0.$0()
n=j==null?A.efL(o):j
m=n instanceof A.ih?n.a:J.a0(n)
l=J.bA(m)?y.X:m
i=A.e1h(n)?B.kb:B.A1
throw C.y(A.pP(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a2N,v)},
bQi(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.b8(t,t.gD(0),s.i("b8<b6.E>")),s=s.i("b6.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pP("Catalog not found: "+d,B.kb,q,q,q,q,q))}throw C.y(A.pP("No catalog available for function resolution.",B.kb,q,q,q,q,q))},
bqW(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b8G(d.x)
return A.ejk(w,new A.bKh(d),"/",new A.bKi(e,d),!1,h,v)}w=A.ejo()
v=A.WS(e)
u=A.b8G(f)
if(u==null)u=B.bS
return A.ejk(w,v,"/",new A.bKj(e),!1,h,u)},
a1h(d){return this.bt9(d)},
bt9(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a1h=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dq(q,x.H),$async$a1h)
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
return C.l($async$a1h,v)},
c1D(d){var w,v,u=null,t=this.d,s=C.I(new C.bn(t,C.M(t).i("bn<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.L)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.alZ(w,new A.pO(B.t4,u,q,"CANCELLED",u,u,w))}},
fH(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.I(new C.bn(w,C.M(w).i("bn<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.L)(w),++u){t=w[u]
s.alZ(t,new A.pO(B.t4,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
m(){return this.fH(null)},
aMb(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.V(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.j5(e,f)
else w.cV(0,g)},
alZ(d,e){return this.aMb(d,e,null,null)},
bRF(d,e){return this.aMb(d,null,null,e)}}
A.uD.prototype={}
A.E8.prototype={}
A.Ty.prototype={
gbJ(d){return this.b}}
A.cLb.prototype={
a6s(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.a6s(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cK(d,w,v)
t=C.J(w,v)
for(s=u.gc3(u),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.n(0,q,this.a6s(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bD1(p,e)
if(o==null)return t
w=C.J(w,v)
w.n(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bD1(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cc(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.az(d,i+1),e=m.bsD(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.l2(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a5k(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.R(f,"/$defs/")){r=m.b
h=J.bA(r)
if(h)return l
q=new A.Ty(r,"commonTypes")
t=A.a5k(r,f)}else q=e
h=!s.b(t)
if(h&&B.dUq.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Ty(p,"fallbackCommonTypes")
t=A.a5k(p,f)}if(!s.b(t))throw C.y(A.l2(k+d+"'",l,l,j,l,l))
o=m.brk(w)
v.n(0,w,o)
h=m.d
h.n(0,o,l)
v=x.N
s=x.X
n=C.c9(J.cK(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.n(0,o,m.a6s(n,q))
return o},
bsD(d,e){var w,v
if(d.length===0)return e
if(D.b.cU(d,"common_types.json")){w=this.b
v=J.bA(w)
return v?null:new A.Ty(w,"commonTypes")}if(D.b.cU(d,"catalog.json"))return new A.Ty(this.a,"catalog")
return null},
brk(d){var w,v,u=C.V("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a4(d,u,"_")
u=this.d
if(!u.W(0,t))return t
for(w=2;;++w){v=t+w
if(!u.W(0,v))return v}}}
A.a1x.prototype={
q(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.Zx.prototype={
b_j(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bBZ(a6)
a5.toString
x.G.a(a5)
w=J.Q(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.xQ(v,!1))A.BZ("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.BZ(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.xQ(t,!1))A.BZ(a0,e,"Component type '"+t+d)
if(u){if(w.W(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.BZ("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a8f(t).k(0,a2)&&w.W(a5,a2)&&typeof w.h(a5,a2)!="string")A.BZ("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a8f(t):D.r
q=u&&f.a.ara(t)
if(u){A.eNO(a5,r,v)
A.eNL(a5,r,v)}p=f.gbQw().h(0,t)
o=p==null
if(o&&!f.d.d)A.BZ(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.W(a5,"@checks"))A.BZ("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.eNQ(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cFP
l=C.J(x.N,x.X)
for(j=w.gc3(a5),j=j.gT(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.n(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.TN(l,"",g,v,!0)
if(o){if(u)f.aQJ(a5,r,v,!0,g)
return}w=f.a
A.emy(A.aI0(A.eNW(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.bod(l,n,p,v,t)
if(u){for(w=new C.oM(A.avi(a5,J.t(A.eek(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.xQ(o,!1)){u=u.b
l=C.a4(u,"~","~0")
A.BZ("/"+C.a4(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aQJ(a5,r,v,q,g)}},
bod(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.ix(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dUg.k(0,u)&&!e.k(0,u)){t=C.a4(u,"~","~0")
A.BZ("/"+C.a4(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.E(J.t(f,"additionalProperties"),!0))return
for(w=new C.ix(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a4(u,"~","~0")
A.BZ("/"+C.a4(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aQJ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.asY],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dFs)
m.push(B.at_)
if(!e.k(0,"metadata"))m.push(B.dH5)
if(g)m.push(B.asZ)
if(g&&!e.k(0,"checks"))m.push(B.dFR)
for(w=m.length,v=J.dg(d),u=0;u<m.length;m.length===w||(0,C.L)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.W(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.TN(o,"/"+C.n(p),h,f,!0)
t=this.gbQx().h(0,r)
t.toString
n=C.n(p)
A.emy(A.aI0(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.eNT(o,p,f)}},
cj5(d,e,f,g){var w=A.bBZ(e)
w.toString
return this.agj(d,x.G.a(w),f,g,f!=null)},
b_k(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.Q(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cQ("A function call has no string '@call'.",u,t,B.aO,u,u,u))
this.a.y.h(0,r)
for(s=J.af(s.gcb(d));s.t();){w=s.gC(s)
v=B.aun.k(0,w)
if(v)continue
throw C.y(A.cQ("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.aun.a5(0,", ")+".",u,t,B.aO,u,u,u))}},
agj(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbQy().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbA(g))v.push(A.NQ("unrecognized_function",w,g,r))
throw C.y(A.cQ(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.WN
v=v===B.WM}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbA(g))v.push(A.NQ("invalid_function_call",w,g,r))
throw C.y(A.cQ(w,r,q,v,r,g,r))}u=A.aI0(o,e,!0)
v=J.Q(u)
if(v.gbA(u)){t=A.emx(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cQ(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.e3(u,new A.bBW(),x.N).a5(0,"; "),r,q,t,r,g,r))}},
cj6(d){return},
bnT(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.Q(e)
if(s.gD(e)>1000)throw C.y(A.cQ("Function call '"+d+y.W,v,u,B.aO,v,f,v))
if(!this.e)return
if(!A.xQ(d,!0))throw C.y(A.cQ("Function name '"+d+t,v,u,B.aO,v,f,v))
for(s=J.af(s.gcb(e));s.t();){w=s.gC(s)
if(!A.xQ(w,!0))throw C.y(A.cQ("Function argument '"+w+"' in function '"+d+t,v,u,B.aO,v,f+"/args/"+A.aFy(w),v))}},
TN(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.Q(d),v=e+"/",u=0;u<w.gD(d);++u)j.TN(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cK(d,v,t)
r=j.e
if(r)for(q=J.af(s.gcb(s));q.t();){p=q.gC(q)
o=$.eEw()
if(o.b.test(p)&&!B.I9.k(0,p))throw C.y(A.cQ(y.J+p+y.R+B.I9.a5(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aO,i,e+"/"+A.aFy(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mM
break A}if(w.b(m)){w=J.cK(m,v,t)
break A}w=C.ay(A.cQ("Call to '"+n+"' passes 'args' that is not an object (got "+J.bb(m).q(0)+").",i,"VALIDATION_FAILED",B.aO,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.exX(l,j.a.a,f==null)
j.bnT(n,w,e)
for(v=w.gc3(w),v=v.gT(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a4(q,"~","~0")
j.TN(p,t+C.a4(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.R(n,"@"))j.agj(n,w,g,e,h)}else j.agj(n,w,g,e,h)
return}for(w=s.gc3(s),w=w.gT(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a4(t,"~","~0")
j.TN(r,v+C.a4(t,"/","~1"),f,g,h)}},
gbQw(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.J(x.N,p)
for(v=q.a.gchD(),v=v.gc3(v),v=v.gT(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aFx(A.e4z(s.b,q.galE(),u,t))
s.toString
w.n(0,r,p.a(s))}q.r=w
p=w}return p},
gbQy(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.J(x.N,o)
for(v=p.a.y,v=v.gc3(v),v=v.gT(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.eNP(r)
r=A.aFx(A.e4z(r,p.galE(),u,t))
r.toString
w.n(0,q,o.a(r))}p.w=w
o=w}return o},
gbQx(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.J(x.N,p)
for(v=B.amn.gc3(B.amn),v=v.gT(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aFx(A.e4z(s.b,q.galE(),u,t))
s.toString
w.n(0,r,p.a(s))}q.x=w
p=w}return p},
galE(){var w,v=this,u=v.y
if(u===$){w=new A.bC_(v).$0()
v.y!==$&&C.aX()
v.y=w
u=w}return u}}
A.a65.prototype={
J(){return new A.aM3()}}
A.aM3.prototype={
gbd8(){var w=this.e
w===$&&C.e()
return w},
ax0(){var w=this,v=A.eNn(w.a.c,x.bL)
w.d=v
w.e=A.e1U(v.c,new A.c2O(w),x.a7)},
a2(){this.a7()
this.ax0()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){v.ax1()
w=v.d
w===$&&C.e()
w.m()
v.ax0()}},
m(){this.ax1()
var w=this.d
w===$&&C.e()
w.m()
this.a_()},
A(d){var w,v,u=null,t=this.d
t===$&&C.e()
w=t.c.cw()
t=this.a.c
v=w==null?new A.aZz(t,u):A.e9D(w,u,u)
return new A.ag9(t,new A.a9F(u,new C.hr(v,new A.JQ(t)),u),u)},
ax1(){return this.gbd8().$0()}}
A.aZz.prototype={
A(d){A.ekc(d)
A.fdx(d,null,new A.awl(this.c.y,null))
return D.ba}}
A.b3R.prototype={}
A.aks.prototype={
J(){return new A.aRH(B.cAM,B.adg,B.cAN)}}
A.aRH.prototype={
aHu(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.L)(w),++t)s.push(A.e1U(w[t].r,new A.ciV(this),u))
this.d=s},
aHv(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u)w[u].$0()},
a2(){this.a7()
this.aHu()},
aI(d){var w=this
w.aS(d)
if(!C.fF(d.f,w.a.f)){w.aHv()
w.aHu()}},
m(){this.aHv()
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.L)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eI(t)
q=q.a
q=q==null?null:q.na(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.ay(C.p6("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.h){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.I(new C.ab(l,A.exF(),w),w.i("at.E"))
n.f=o
return C.db(new A.ciW(n,m===D.a9,l,o,D.c.aO(o,new A.ciX()),k))}}
A.b47.prototype={}
A.WZ.prototype={
dP(d){return!1}}
A.acj.prototype={}
A.k5.prototype={}
A.awl.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.awl&&e.a===this.a&&e.b==this.b},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a9F.prototype={
dP(d){return!1}}
A.Qr.prototype={
J(){return new A.aV4(C.a([],x.u))}}
A.aV4.prototype={
gbXQ(){var w=this.d
w===$&&C.e()
return w},
aIG(){var w=this
w.d=A.e1U(w.a.c.r,new A.cx1(w),x.G)
w.aOj()},
aOj(){var w,v,u,t,s,r,q,p,o,n,m=this
m.ans()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cw()
t=A.euT(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.af(J.i5(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.m0?o.a:o
if(w.b(n))r.push(A.e1U(q.a4R(n,0),new A.cx0(m),p))}},
ans(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u)w[u].$0()
D.c.a9(w)},
a2(){this.a7()
this.aIG()},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c){w.ans()
w.aPC()
w.aIG()}},
m(){this.ans()
this.aPC()
this.a_()},
A(d){var w=this.a,v=w.c
if(v.f!==B.o3){A.ew1(d,v,w.d)
return D.ba}return A.eYO(d,v)},
aPC(){return this.gbXQ().$0()}}
A.aj7.prototype={
J(){return new A.aOF()}}
A.aOF.prototype={
m(){var w=this.d
if(w!=null)w.$0()
this.a_()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.eq()
t.a=!0
u.d=A.ejW(new A.c99(t,u,v,w,d),null).$0()
return v.bs()}}
A.b3Y.prototype={}
A.b4l.prototype={}
A.RD.prototype={
Nq(){if(this.c==null)return
var w=$.eH
if(w.p4$===D.lJ)w.p1$.push(new A.bQe(this))
else this.l(new A.bQf())}}
A.ag9.prototype={
dP(d){return this.f!==d.f}}
A.q2.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.q2&&this.ad(0,e)===0},
gG(d){var w=this.gaLo()
return C.aU(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.gaLo(),v=w.a,u=(v.a?v.nc(0):v).q(0),t=w.b
if(t<=0)u+=D.b.aY("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aY("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.az(u,v)}}return this.a.a?"-"+u:u},
aJ(){return this.q(0)},
ad(d,e){var w=A.e87(this,e)
return w.a.a.ad(0,w.b.a)},
ak(d,e){var w=A.e87(this,e),v=w.a
return new A.q2(v.a.ak(0,w.b.a),v.b)},
an(d,e){return this.ak(0,new A.q2(e.a.nc(0),e.b))},
aY(d,e){return new A.q2(this.a.aY(0,e.gcjA()),D.m.ak(this.b,e.gcjG()))},
FW(d){var w,v=this.a
if(v.gE8(0)<=53){w=this.b
if(w>=0&&w<=22)return v.FW(0)/B.a7d[w]
if(w<0&&w>=-22)return v.FW(0)*B.a7d[-w]}return C.e_e((v.gcaZ()?D.m.q(v.ab(0)):v.q(0))+"e"+-this.b)},
gaLo(){var w,v=this,u=v.d
if(u===$){w=new A.bic(v).$0()
v.d!==$&&C.aX()
v.d=w
u=w}return u},
$ifn:1}
A.ag4.prototype={
P(){return"SubdomainType."+this.b}}
A.P1.prototype={
P(){return"EstadoOrbeVozEstudos."+this.b}}
A.aKO.prototype={
A(d){return new A.ag0(this.c,this.d,this.e,16,AF.fO,null,null,null)}}
A.aEX.prototype={
A(d){var w,v,u,t,s,r=null
switch(this.c.a){case 0:w=B.Sh
break
case 1:w=B.Hu
break
case 2:w=B.Si
break
case 3:w=B.Hv
break
default:w=r}v=C.J(x.jc,x.N)
for(u=B.amM.gc3(B.amM),u=u.gT(u);u.t();){t=u.gC(u)
switch(t.a.a){case 0:s=B.Sh
break
case 1:s=B.Hu
break
case 2:s=B.Si
break
case 3:s=B.Hv
break
default:s=r}v.n(0,s,t.b)}return new A.ahC(w,r,this.e,B.cI5,1,v,r)}}
A.tf.prototype={
aJ(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.L)(w),++s){r=w[s]
p.push(C.a7(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a7(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.M_.prototype={
J(){var w,v,u=$.az(),t=x.oW,s=C.a([],t)
t=C.a([],t)
w=C.a([],x.kC)
v=Date.now()
return new A.aqD(E.Av,new C.dy(300,u),s,t,w,""+v,new C.cq(D.aZ,u),D.c.gM(B.a8x))},
cja(){return A.fdk().$0()},
ccL(){return A.fbd().$0()},
apu(d,e,f,g,h,i){return F.eyu().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
aoz(d,e){return A.eyv().$2(d,e)}}
A.aqD.prototype={
gic(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.Ha?D.fV:w}return w},
gHd(){var w=this.e
return w===E.l1||w===E.j3||w===E.of},
a2(){var w=this
w.a7()
$.aM.dG$.push(w)
w.a04()
$.aM.p1$.push(new A.dCr(w))},
ov(d){var w=this
if(d===D.BG||d===D.x3||d===D.oA){w.ys()
w.a1D()}else if(d===D.fo&&w.gic()===B.iW)w.ty()},
m(){var w,v,u=this
u.dy=!0
$.aM.ki(u)
w=u.p2
if(w!=null)w.V(0)
w=u.at
if(w!=null)w.V(0)
w=u.cy
if(w!=null)w.V(0)
w=u.dx
if(w!=null)w.lz()
w=u.go
if(w!=null)w.m()
w=u.db
v=$.az()
w.a4$=v
w.X$=0
w=u.ax
w.a4$=v
w.X$=0
u.a_()},
a4n(d){var w,v=this
v.l(new A.dC6(v,d,Date.now()))
w=v.cy
if(w!=null)w.V(0)
v.cy=C.cx(B.b5l,v.gbN2())},
a04(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$a04=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bi(),$async$a04)
case 7:q=e
p=C.bh(J.t(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.R.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.af(o);i.t();){m=i.gC(i)
l=A.eIp(m)
if(l!=null)J.b9(n,l)}J.un(n,new A.dBu())
if(r.c!=null)r.l(new A.dBv(r,n))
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
return C.l($async$a04,v)},
Sb(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Sb=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eV(new C.X(i,new A.dC1(),C.a5(i).i("X<1>")))
m=D.b.p((n==null?D.c.gM(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.I(i,x.at)
i=C.a([new A.tf(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.X(l,new A.dC2(r),C.a5(l).i("X<1>")))
r.CW=C.bQ(i,0,C.cu(100,"count",x.S),x.dB).by(0)
if(r.c!=null)r.l(new A.dC3())
t=4
w=7
return C.b(C.bi(),$async$Sb)
case 7:q=e
i=r.CW
l=C.a5(i).i("ab<1,S<c,@>>")
i=C.I(new C.ab(i,new A.dC4(),l),l.i("at.E"))
w=8
return C.b(q.aN("String","professor_conversas_v1",D.R.bn(i,null)),$async$Sb)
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
return C.l($async$Sb,v)},
bII(){this.ys()
this.l(new A.dC0(this))},
bdY(d){this.ys()
this.l(new A.dAU(this,d))},
Qa(d){return this.bu9(d)},
bu9(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qa=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dBD(s,d))
u=3
w=6
return C.b(C.bi(),$async$Qa)
case 6:r=f
o=s.CW
n=C.a5(o).i("ab<1,S<c,@>>")
o=C.I(new C.ab(o,new A.dBE(),n),n.i("at.E"))
w=7
return C.b(r.aN("String","professor_conversas_v1",D.R.bn(o,null)),$async$Qa)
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
return C.l($async$Qa,v)},
aIs(d){var w,v,u=null,t=x.p,s=C.a([B.bbH],t)
if(d!=null)s.push(C.bd(u,u,u,u,B.bvF,u,u,d,u,u,u,"Fechar conversas",u))
s=C.G(s,D.i,u,D.d,D.e,0,u)
w=Q.di(B.bwc,B.fel,Z.ayW,new A.dBZ(this,d),C.c7(D.o,u,u,u,u,u,u,Aw.kd,u,u,new C.bk(C.r(12),D.A),u,u,u))
v=this.CW.length
return C.w(u,C.ck(!0,C.x(C.a([new C.B(Ay.a1n,s,u),new C.B(D.e4,w,u),B.dmw,C.a1(v===0?B.dng:C.iX(!0,u,u,new A.dC_(this,d),v,u,u,u,D.ft,u,u,D.C),1)],t),D.as,u,D.d,D.e,0,D.j),D.W,!0),D.h,u,u,B.aLi,u,u,B.fm7,u,u,u,u,288)},
bHG(){return this.aIs(null)},
beJ(){var w=this.c
w.toString
AZ.HK(D.D.j(0.5),!0,"Fechar conversas",w,new A.dAZ(this),new A.dB_(),D.cR,x.H)},
gbIs(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b3().b
q===$&&C.e()
q=q.gaP().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bK:p
q=J.t(v,"full_name")
if(q==null)q=J.t(v,"name")
u=D.b.p(C.n(q==null?"":q))
if(J.al(u)!==0){q=D.c.gM(J.NP(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.lN(t,"@")){q=D.c.gM(J.NP(t,"@"))
return q}}catch(n){s=C.a2(n)
r=C.ak(n)}return"aluno"},
bDv(d){var w=this,v=w.at
if(v!=null)v.V(0)
w.ax.sB(0,D.m.K(d,30,300))
w.at=C.nf(D.fq,new A.dBL(w))},
a12(d){return this.brO(d)},
aCG(){return this.a12(!1)},
brO(d){var w=0,v=C.m(x.H),u,t=this
var $async$a12=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.ys()
t.l(new A.dBy(t))
t.a.c.$0()
case 1:return C.k(u,v)}})
return C.l($async$a12,v)},
bgV(){var w,v=this,u=v.dx
if(u==null)return
H.q7()
w=!v.y
v.l(new A.dB8(v,w))
u.Vd(w)},
Cj(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Cj=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AW.bmD(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Oq),$async$Cj)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dBA(t,n))
w=4
return C.b(C.hh(Af.di,null,x.H),$async$Cj)
case 4:if(t.c==null){w=1
break}t.l(new A.dBB(t))
s=n.gaUJ()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gHd()?5:7
break
case 5:t.a4n(new F.l6("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aKu(D.fV,q),$async$Cj)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaUJ()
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
return C.b(n.n0(),$async$Cj)
case 13:m.aUy(e,p)
case 12:case 10:t.a4n(new F.l6("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aUz(q)
case 6:case 1:return C.k(u,v)}})
return C.l($async$Cj,v)},
ty(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$ty=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gic()!==B.iW||r.id){w=1
break}t=4
w=7
return C.b(Y.dWR(),$async$ty)
case 7:q=e
if(J.bA(q))throw C.y(B.dAZ)
p=J.a5W(q,new A.dB0(),new A.dB1(q))
o=Y.eiA(p,D.dOL,!1)
r.go=o
l=o
w=8
return C.b(l.CG(l.a.CW),$async$ty)
case 8:t=10
w=13
return C.b(o.b1d(),$async$ty)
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
break}r.l(new A.dB2(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a2(i)
if(l instanceof C.WJ){n=l
if(r.c==null){w=1
break}r.l(new A.dB3(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dB4(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$ty,v)},
a1D(){var w,v=this,u=v.p2
if(u!=null)u.V(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.m()},
a4o(d){var w=this,v=d===B.Ha?D.fV:d
w.ys()
w.l(new A.dCm(w,v))
if(v===B.iW)w.ty()
else{w.a1D()
w.l(new A.dCn(w))
if(v===D.fV)w.Jn(D.fV)}},
ys(){var w,v,u=this,t=u.at
if(t!=null)t.V(0)
t=u.y=!1
w=u.p2
if(w!=null)w.V(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lz()
if(u.c!=null?!u.dy:t)u.l(new A.dBz(u))},
a4a(){var w=0,v=C.m(x.y),u,t=this,s
var $async$a4a=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.cja(),$async$a4a)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dC5(t))
u=!1
w=1
break}if(s.b===!1){t.ben()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a4a,v)},
tA(d,e,f){return this.bDp(d,e,f)},
Jn(d){return this.tA(d,null,null)},
aKu(d,e){return this.tA(d,e,null)},
bO7(d,e){return this.tA(d,null,e)},
bDp(a2,a3,a4){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tA=C.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a4a(),$async$tA)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dBO(a0,q))}if(a2===B.rT){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.aoz(a0.a,a0.b),$async$tA)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dBP(a0,q))
case 5:q.l(new A.dBQ(q))
C.wu()
t=8
i=a2===B.iW
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.ty(),$async$tA)
case 13:if(!q.id){o=q.r
o=F.bFg(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.ccL(),$async$tA)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbIs()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.apu(n,new A.dBR(q),new A.dBS(q),new A.dBT(q),!i,p)
q.dx=m
w=15
return C.b(m.Ai(),$async$tA)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bDv(p.e)
q.l(new A.dBU(q))
if(i)q.bDu()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a2(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.tE?l.a:"Falha ao iniciar."
q.l(new A.dBV(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lz()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dBW(q))
w=r.pop()
break
case 10:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tA,v)},
bDu(){var w=this,v=w.p2
if(v!=null)v.V(0)
C.cx(D.Dq,w.gbtw())
w.p2=C.nf(D.y9,new A.dBK(w))},
Ck(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$Ck=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.l1||k===E.j3)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.uT(),$async$Ck)
case 7:p=e
w=8
return C.b(p.n0(),$async$Ck)
case 8:o=e
l.c7i(o)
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
return C.l($async$Ck,v)},
al3(d){var w,v=this,u=D.b.p(d)
if(u.length===0)return
if(!v.gHd()){v.db.cn(0,D.bO)
if(v.gic()===B.rT)v.Jn(B.rT)
else if(v.gic()===B.iW)v.Jn(B.iW)
else v.aKu(D.fV,u)
return}w=v.dx
if(w!=null)w.aUz(u)
H.q7()
v.a4n(new F.l6("aluno",u,0))
v.db.cn(0,D.bO)},
GV(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$GV=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dL(D.K,null,new A.dB5(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$GV)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.ys()
t.a1D()
t.l(new A.dB6(t,s))
t.bO7(B.rT,s)
case 1:return C.k(u,v)}})
return C.l($async$GV,v)},
ben(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dAX(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
axw(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dB7(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.gic()===B.Ha?Ac.xL:D.D
return C.qf(D.ih,C.bB(v,u,w.gic()===B.Ha?w.bVM(d):w.bVO(d),v,v,v),v,v,new A.dCq(w),v,v,v,v,v)},
bVM(d){var w,v,u=this,t=null,s=x.l,r=C.ad(d,D.bz,s).w,q=C.ad(d,D.bz,s).w,p=C.cM(0,C.e1(y.G,D.v,t,1080,D.f.j(0.75),D.KC,new A.dCb(),!1,D.b4,D.b2,!1,t,t,A1.WQ,t,t),t,0,0,0),o=x.V,n=C.ba(t,C.aO(C.w(t,t,D.h,t,t,new C.u(t,t,t,t,C.a([new C.bw(40,D.am,D.o.j(0.15),D.G,90)],o),t,D.ac),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.D.j(0.5),l=x.p
m=C.aO(new C.b7(T.n9,C.G(C.a([u.bO3(new A.dCc(u,d),D.f.j(0.15),m,D.cQ,"Voltar para a p\xe1gina anterior"),C.a1(C.x(C.a([C.G(C.a([B.epU,D.aY,C.w(t,t,D.h,t,t,D.i9,t,6,t,t,t,t,t,6)],l),D.i,t,D.ap,D.e,0,t),D.aP,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ae(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.i,t,D.d,D.e,0,D.j),1),B.dWJ],l),D.i,t,D.d,D.e,0,t),t),t,t,t)
s=Math.max(0,C.ad(d,D.Y,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.r(12)
v=u.aAu(new A.dCd(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.EK,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.w(t,B.bzv,D.h,t,t,new C.u(w,t,C.ai(D.o.j(0.3),1),v,t,t,D.l),t,44,t,t,t,t,t,44),!0)
w=C.ai(D.o.j(0.8),2)
o=C.a([new C.bw(0,D.am,D.o.j(0.2),D.G,12)],o)
return new C.aL(D.Q,t,D.X,D.u,C.a([p,B.dAp,n,C.ck(!1,C.x(C.a([new C.B(new C.P(16,r.r.b+14,16,8),m,t),C.a1(C.dp(C.aO(new C.b7(D.oG,C.x(C.a([new C.aa(t,s,t,t),v,D.z,u.aAu(new A.dCe(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fS,"Conversar com Professor","Modo Livre (Dialogar)",C.w(t,C.a84(C.e1("assets/images/professor/lady-justice-avatar.webp",D.v,t,240,t,t,new A.dCf(),!1,D.b4,D.b2,!1,t,t,t,t,t),t),D.h,t,t,new C.u(D.D,t,w,t,o,t,D.ac),t,48,t,t,B6.a1U,t,t,48),!1),new C.B(new C.P(0,8,0,q.r.d+20),C.nc(B.bw4,t,B.epz,new A.dCg(u),C.i2(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.i,t,D.ap,D.e,0,D.j),t),t,t,t),t,D.E,t,D.af,t,t,!1,D.C),1)],l),D.i,t,D.d,D.e,0,D.j),D.W,!1)],l),t)},
aAu(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.eaQ,D.I,w,w),u=C.d(e,w,w,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.r(999),r=C.ai(D.o.j(0.4),1),q=x.p,p=new C.B(D.af,C.x(C.a([i,D.Z,v,D.aa,new C.b7(B.aJL,u,w),D.z,C.w(w,C.G(C.a([C.an(f,D.o,w,w,w,12),D.aY,C.d(g,w,w,w,w,w,A6.B3,w,w,w),D.bG,B.buz],q),D.i,w,D.d,D.F,0,w),D.h,w,w,new C.u(t,w,r,s,w,w,D.l),w,w,w,w,B.b6N,w,w,w)],q),D.i,w,D.d,D.e,0,D.j),w)
q=D.D.j(0.6)
s=C.r(16)
r=C.r(16)
if(j)v=C.cD(p,w,w,new A.aij(D.f.j(0.35),16,2,w),D.ay)
else{v=C.r(16)
v=C.w(w,p,D.h,w,w,new C.u(w,w,C.ai(D.f.j(0.2),1),v,w,w,D.l),w,w,w,w,w,w,w,w)}return C.b4(!1,D.H,!0,s,C.aG(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.T)},
Sv(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.K:e
return C.b5(w,!0,w,C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,new C.aa(k,k,C.an(h,f,w,w,w,i),w),D.b8,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hB(0,new C.av(u,1,D.B,-1)),w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w)},
bO4(d,e,f,g,h,i,j){return this.Sv(d,e,f,g,h,20,i,j)},
a4m(d,e,f,g,h){return this.Sv(d,null,D.f,null,e,f,g,h)},
bO2(d,e,f){return this.Sv(d,null,D.f,null,e,20,f,40)},
bO5(d,e,f,g,h,i,j){return this.Sv(d,null,e,f,g,h,i,j)},
bO3(d,e,f,g,h){return this.Sv(d,e,D.f,f,g,20,h,40)},
bVO(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ad(d,D.Y,n).w.a.a
switch(p.gic().a){case 3:w=B.cHC
break
case 2:w=B.cgu
break
default:w=B.cwF
break}v=C.cM(0,p.bwh(d),o,0,0,0)
u=p.blw(d,m)
t=C.a1(p.bnG(d),1)
w=p.bid(d,w)
n=C.ad(d,D.bz,n).w
s=p.gHd()?p.bRe():p.bRf(d)
r=x.p
s=C.a([v,B.dAi,C.ck(!1,C.x(C.a([u,t,w,C.aO(new C.b7(D.oH,new C.B(new C.P(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.i,o,D.d,D.e,0,D.j),D.W,!1)],r)
if(p.Q!=null)s.push(C.cM(0,new C.ft(D.D.j(0.55),!0,C.aO(C.x(C.a([D.u5,D.a8,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.h3,o,o,o)],r),D.i,o,D.d,D.F,0,D.j),o,o,o),o),o,0,0,0))
if(p.e===E.of)s.push(B.dAg)
q=new C.aL(D.Q,o,D.X,D.u,s,o)
if(m>=1024)return C.G(C.a([p.bHG(),C.a1(q,1)],r),D.i,o,D.d,D.e,0,o)
return q},
bwh(d){var w,v,u,t,s,r=this,q=null
if(r.gic()===B.iW){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.l1||v===E.j3?D.cT:D.b2
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
u=C.a([new C.cT(v,D.v,D.u,new C.aa(s,u,new Y.a7C(w,q),q),q)],x.p)
v=r.p1
if(v!=null){t=v.a
v=v.b
u.push(C.ba(q,C.w(q,q,D.h,q,q,new C.u(q,q,C.ai(D.f.j(0.9),2),q,q,q,D.ac),q,80,q,q,q,q,q,80),q,q,t-40,q,v-40,q))}return C.ce(q,new C.aL(D.Q,q,D.bL,D.u,u,q),D.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dBG(r),new A.dBH(r,w),q,q,q,q,q,q,q,new A.dBI(r,d),q,q,q,q,q,q,q,q,!1,D.at)}return Aq.Mq}if(r.gic()===D.fV)return new C.aL(D.Q,q,D.bL,D.u,C.a([B.b_y,C.e1(y.G,D.v,q,1080,D.f.j(0.25),D.KC,new A.dBJ(),!1,D.b4,D.b2,!1,q,q,B.aCV,q,q),B.b37,r.azT(D.o.j(0.1),384)],x.p),q)
return new C.aL(D.Q,q,D.bL,D.u,C.a([B.b2P,r.azT(D.o.j(0.1),384)],x.p),q)},
azT(d,e){var w=null
return C.ba(w,C.aO(C.w(w,w,D.h,w,w,new C.u(w,w,w,w,C.a([new C.bw(30,D.am,d,D.G,90)],x.V),w,D.ac),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bWK(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ad(e,D.Y,x.l).w.a
t.l(new A.dCi(t,d))
H.q7()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.YV(new C.q(u,v)).bQ(new A.dCj())
s.YS(new C.q(u,v)).bQ(new A.dCk())
C.cx(D.hW,new A.dCl(t))},
blw(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ad(d,D.bz,x.l).w
if(o.gic()===B.rT)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.gic()===D.fV&&o.e===E.Av)w="Di\xe1logo aberto com o professor"
else{v=B.d73.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bO2(o.gbeI(),D.yJ,"Conversas do Professor"),D.N],v))
u.push(new C.dN(new A.dBm(o),"Voltar",n))
u.push(D.ag)
t=D.f.j(0.15)
s=C.r(999)
if(o.gic()===B.iW)r="C\xc2MERA"
else r=o.gic()===D.fV?"CONVERSA":"LEIS"
u.push(C.a1(C.x(C.a([C.G(C.a([B.bdt,D.N,new C.bU(1,D.ar,C.w(n,C.d(r,n,1,D.y,n,n,C.ae(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.u(t,n,n,s,n,n,D.l),n,n,n,n,AB.fu,n,n,n),n)],v),D.i,n,D.d,D.e,0,n),C.d(w,n,1,D.y,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.j),1))
u.push(D.N)
u.push(o.a4m(new A.dBn(o),D.cQ,16,"Fechar Professor",36))
u=C.G(u,D.i,n,D.d,D.e,0,n)
s=C.a([o.akR(new A.dBo(o,d),!0,D.dV,"Cards IA")],v)
if(e>=1024)s.push(o.bNd(new A.dBp(o),AA.hy,"Nova janela"))
if(o.gic()===B.rT)D.c.v(s,C.a([o.akR(new A.dBq(o),!0,D.cb,"Trocar")],v))
if(o.gic()===B.iW&&o.k2){t=o.k1
r=t?B.bqy:B.brC
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.D:D.f
D.c.v(s,C.a([o.bO5(new A.dBr(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aL(D.Q,n,D.X,D.h,C.a([o.a4m(new A.dBs(o),D.bW,16,"Ver explica\xe7\xe3o gravada",36),C.ba(n,C.w(D.v,C.d(""+t.length,n,n,n,n,n,A1.axb,n,n,n),D.h,n,B.aJu,D.i9,n,16,n,n,D.cP,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gHd()){t=o.y
r=t?D.du:D.nO
t=t?"Retomar conversa":"Pausar conversa"
D.c.v(s,C.a([o.a4m(o.gbgU(),r,16,t,36),C.w(n,new C.es(o.ax,new A.dBt(),n,n,x.g3),D.h,n,n,new C.u(D.f.j(0.15),n,n,C.r(999),n,n,D.l),n,n,n,n,D.nL,n,n,n)],v))}t=o.e
if(t===E.l1||t===E.j3)D.c.v(s,C.a([C.w(n,B.dQP,D.h,n,n,new C.u(D.h9,n,n,C.r(999),n,n,D.l),n,n,n,n,D.fr,n,n,n)],v))
return new C.B(new C.P(16,m.r.b+14,16,8),C.x(C.a([u,D.M,C.cG(D.aAF,s,D.aW,n,6,8)],v),D.as,n,D.d,D.e,0,D.j),n)},
akR(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.an(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.aY,C.d(g,w,w,w,w,w,C.ae(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,C.w(w,C.G(s,D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e4,w,w,w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lC(new C.av(u,1,D.B,-1)),w,w,D.T)},
bNd(d,e,f){return this.akR(d,!1,e,f)},
bnG(d){return C.db(new A.dBx(this))},
bnE(d){var w,v,u,t,s,r=null
if(this.gHd())return D.ba
w=Math.min(384,C.ad(d,D.Y,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.D.j(0.2)
t=C.r(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.dR(!0,new C.b7(new C.aE(0,w,0,1/0),C.cD(C.w(r,C.x(C.a([B.bxP,D.z,B.eiq,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ae(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.i,r,D.d,D.F,0,D.j),D.h,r,r,new C.u(u,r,r,t,r,r,D.l),r,r,r,r,D.c1,r,r,r),r,r,new A.aij(v,24,2,r),D.ay),r),r)},
a1W(d,e,f,g){var w=null
return new C.B(D.bi,C.b5(w,!0,w,C.b4(!1,D.H,!0,w,C.aG(!1,C.r(16),!0,C.x(C.a([this.a4m(g,e,19,f,44),D.cu,new C.aa(56,w,C.d(f,w,2,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,!0,w,w,w,w,new C.z(d,x.Z),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.K,0,w,w,w,w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w),w)},
bnF(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=C.ad(d,D.Y,x.l).w.a.a
if(h>=640)w=350
else{v=D.k.K(h*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=j.ay
v=t.length
if(v>2)t=D.c.ft(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.hb.j(0.94)
r=C.r(14)
q=C.ai(K.jo,1)
u.push(C.w(i,C.d(j.gHd()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",i,i,i,i,i,B.e7U,D.I,i,i),D.h,i,i,new C.u(s,i,q,r,i,i,D.l),i,i,i,i,D.bf,i,i,i))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.L)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.hb.j(0.95):D.o.j(0.92)
n=new C.ao(14,14)
if(r){m=new C.av(K.jo,1,D.B,-1)
l=new C.bs(m,m,m,m)}else l=i
k=o.b
if(r)r=new A.aKO(k,j.e===E.j3&&!j.y,B.ax3,i)
else r=C.d(k,i,4,D.y,i,i,B.ax3,D.I,i,i)
u.push(C.w(i,new X.jI(r,i),D.h,i,i,new C.u(q,i,l,new C.aC(n,n,n,n),i,i,D.l),i,i,i,D.bN,B3.yh,i,i,i))}u=C.x(u,D.as,i,D.d,D.F,0,D.j)
s=j.z
r=s?B.dle:D.G
s=s?0:1
q=j.e
n=q===E.j3&&!j.y
s=AO.I3(C.pR(new C.ZH(n,q===E.l1&&!j.y,w,!0,B.fiZ),D.ad,D.p6,s),D.fc,D.p6,r)
r=j.y?B.etg:j.bUX()
r=C.a([new C.b7(AN.tQ,u,i),D.aa,s,B.erO,D.aa,r],v)
u=j.e
s=u===E.l1
if((s||u===E.j3)&&!j.y){if(u===E.j3)u=B.a2j
else if(s)u=B.a2h
else u=u===E.of?B.a2i:B.a2g
D.c.v(r,C.a([D.M,C.G(C.a([new A.aEX(u,64,i),D.U,B.fvg],v),D.i,i,D.ap,D.e,0,i)],v))}u=j.as
if(u!=null)D.c.v(r,C.a([D.M,B4.bfq(B.buI,G.hb,C.d(u,i,i,i,i,i,AD.wG,i,i,i),L.n8,i)],v))
r.push(D.a8)
r.push(C.cG(D.n2,C.a([j.a1W("professor-funcao-camera",B.EK,"C\xe2mera",new A.dBw(j)),j.a1W("professor-funcao-arquivo",Z.Er,"Imagem ou PDF",j.gbtt()),j.a1W("professor-funcao-leis",D.cb,"Leis",j.gaxt()),j.a1W("professor-funcao-transcricao",D.bW,"Transcri\xe7\xe3o",j.gbfi())],v),D.aW,i,4,10))
return C.aO(new C.b7(D.BT,C.x(r,D.i,i,D.d,D.F,0,D.j),i),i,i,i)},
bUX(){var w,v=null
switch(this.e.a){case 3:w=C.G(C.a([V.Pt,D.aY,new C.bU(1,D.ar,C.d("Explicando em voz alta\u2026",v,1,D.y,v,v,D.lQ.pM(D.o,D.q),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
case 2:w=C.G(C.a([B.ddm,D.N,new C.bU(1,D.ar,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.y,v,v,D.lQ.pM(A7.bE,D.q),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
case 1:w=C.G(C.a([Ar.It,D.aY,new C.bU(1,D.ar,C.d("Conectando com o professor\u2026",v,1,D.y,v,v,D.lQ.cd(D.o),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lQ.cd(D.ca),D.I,v,v)
break}return w},
bid(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.gic()===D.fV||o.ay.length===0?n:D.c.gam(o.ay),k=o.f
if(k==null)k=o.gic()===B.iW?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.hb.j(0.95):D.o.j(0.9)
s=C.r(16)
r=u?C.ai(K.jo,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.w(n,C.dp(C.x(C.a([q,D.aP,new X.jI(C.d(p,n,n,n,n,n,C.ae(n,n,u?D.D_:D.f,n,n,n,n,n,n,n,n,13,n,n,D.q,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.j),n,D.E,n,n,n,n,!1,D.C),D.h,n,B.aJn,new C.u(t,n,r,s,n,n,D.l),n,n,n,n,AT.jw,n,n,1/0),D.M],w))}if(k!=null){u=D.o.j(0.9)
t=C.r(16)
s=C.ai(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.J8,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.M,o.a_L(new A.dBc(o),D.f,D.f.j(0.2),W.v5,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.M,o.a_L(new A.dBd(o),D.f,D.f.j(0.2),Ag.v9,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.gic()===B.iW)D.c.v(r,C.a([D.M,C.cG(D.aG,C.a([o.a_L(new A.dBe(o),D.f,D.f.j(0.2),A8.hd,"Tentar de novo"),o.a_L(new A.dBf(o),D.f,D.o,D.fS,"Conversar sem c\xe2mera")],w),D.aW,n,8,8)],w))
D.c.v(v,C.a([C.w(n,C.x(r,D.n,n,D.d,D.e,0,D.j),D.h,n,n,new C.u(u,n,s,t,n,n,D.l),n,n,n,n,Ad.ef,n,n,1/0),D.M],w))}if(o.gic()===D.fV){u=G.hb.j(0.9)
t=C.r(999)
s=C.ai(K.jo,1)
r=o.db
D.c.v(v,C.a([C.w(n,C.G(C.a([C.a1(C.d2(n,D.t,!1,n,!0,D.u,n,C.d4(),r,n,n,n,n,n,2,B.bCq,D.E,!0,n,n,!0,n,!1,n,D.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbO8(),n,!1,n,n,!1,n,!0,n,D.ao,n,n,n,n,n,n,n,n,n,n,n,D.B0,!0,D.ah,n,D.b0,n,D.IQ,n,n),1),new C.es(r,new A.dBg(o),n,n,x.iO)],w),D.i,n,D.d,D.e,0,n),D.h,n,n,new C.u(u,n,s,t,n,n,D.l),n,n,n,n,B.b6O,n,n,n),D.M],w))}v.push(new C.aa(n,34,A3.h_(!0,n,n,new A.dBh(o,e),4,n,n,n,n,D.a9,new A.dBi(),!1),n))
v.push(D.aa)
return C.aO(new C.b7(T.n9,new C.B(D.ci,C.x(v,D.i,n,D.d,D.F,0,D.j),n),n),n,n,n)},
a_L(d,e,f,g,h){var w=null
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,C.w(w,C.G(C.a([C.an(g,e,w,w,w,14),D.aY,new C.bU(1,D.ar,C.d(h,w,1,D.y,w,w,C.ae(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e4,w,w,w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.bg,w,w,D.T)},
bRe(){var w,v,u=this,t=null,s=u.w,r=s?W.v5:B.bs_,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.hb.j(0.9):D.f
w=u.w
v=w?D.xZ:D.f
w=w?D.f:D.d0
q=u.bO4(new A.dC8(u),v,w,s,r,q,48)
r=C.c7(D.h9,t,t,t,t,D.f,t,t,t,t,new C.bk(C.r(999),D.A),t,t,M.Jh)
s=u.e===E.of?B.atz:B.dQ2
return C.G(C.a([q,D.U,C.a1(new C.aa(t,48,C.cF(s,t,new A.dC9(u),r),t),1)],x.p),D.i,t,D.d,D.e,0,t)},
bRf(d){var w,v,u=this,t=null,s=C.ad(d,D.Y,x.l).w,r=u.e,q=r===E.wn||r===E.tf
r=u.x?t:new A.dCa(u)
s=s.a.a>=640
w=s?32:24
v=C.r(999)
w=C.c7(D.o,t,t,t,t,D.f,t,t,new C.P(w,0,w,0),t,new C.bk(v,D.A),t,t,C.ae(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.q,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.atz
else{if(q)s=A8.hd
else s=u.gic()===D.fV?W.v5:D.dV
s=C.an(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.gic()===D.fV?"Falar agora":"Me explique"
v=C.G(C.a([s,D.N,new C.bU(1,D.ar,C.d(v,t,1,D.y,t,t,t,t,t,t),t)],x.p),D.i,t,D.d,D.F,0,t)
s=v}return C.G(C.a([new C.bU(1,D.ar,new C.b7(B.aJF,new C.aa(1/0,48,C.cF(s,t,r,w),t),t),t)],x.p),D.i,t,D.ap,D.e,0,t)}}
A.aij.prototype={
ah(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.as(),l=C.aD()
l.r=this.b.gB(0)
l.b=D.aB
w=l.c=this.d
v=x.eh
u=new C.bj(m.r,D.a7,null,null,C.a([],v))
m=w/2
t=this.c
u.I(new C.iS(C.d1(new C.ac(m,m,m+(e.a-w),m+(e.b-w)),new C.ao(t,t))))
for(m=C.ol(u),w=C.a([],x.ds),t=new C.om(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.ay(C.jt('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.yn(t,r)
p=0
for(;;){t.hi()
o=w[r].b
o===$&&C.e()
if(!(p<o.a.length()))break
t.hi()
o=w[r].b
o===$&&C.e()
n=Math.min(p+7,o.a.length())
d.b0(new C.bj(s,m.b,null,new C.d6([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
bl(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a3x.prototype={
J(){return new A.aWS(null,null)}}
A.aWS.prototype={
gtz(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,D.fq,null,1,null,v)
v.d!==$&&C.aX()
v.d=w
u=w}return u},
aj(){var w,v,u=this
u.b6()
w=u.c
w.toString
if(C.ad(w,D.al,x.l).w.ax){w=u.gtz()
w.aR(0)
w.sB(0,1)}else{w=u.gtz()
v=w.r
if(!(v!=null&&v.a!=null))w.uQ(0,!0)}},
m(){this.gtz().m()
this.baA()},
A(d){var w=null,v=x.bA,u=this.gtz(),t=this.a.c
return new C.dI(new C.aZ(u,new C.aN(0.45,1,v),v.i("aZ<br.T>")),!1,C.w(w,w,D.h,w,w,AJ.BW,w,t,w,w,w,w,w,t),w)}}
A.a3k.prototype={
J(){return new A.aVh(null,null)}}
A.aVh.prototype={
gtz(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,Af.di,null,1,null,v)
v.d!==$&&C.aX()
v.d=w
u=w}return u},
aj(){var w,v,u=this
u.b6()
w=u.c
w.toString
if(C.ad(w,D.al,x.l).w.ax){w=u.gtz()
w.aR(0)
w.sB(0,0.5)}else{w=u.gtz()
v=w.r
if(!(v!=null&&v.a!=null))w.uQ(0,!0)}},
m(){this.gtz().m()
this.bat()},
A(d){var w=this.a.c?B.c64:B.cLk
return C.cR(this.gtz(),new A.cxj(this,w),null,null)}}
A.Ux.prototype={
J(){return new A.b_e(new C.cq(D.aZ,$.az()))},
aoz(d,e){return this.e.$2(d,e)}}
A.b_e.prototype={
gCK(){var w=this.d
return w===$?this.d=this.a.c:w},
gSu(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cq(new C.eo(w,D.dG,D.cv),$.az())}return v},
a2(){this.a7()
this.D6()},
m(){var w=this.gSu(),v=$.az()
w.a4$=v
w.X$=0
w=this.f
w.a4$=v
w.X$=0
this.a_()},
D6(){var w=0,v=C.m(x.H),u,t=this,s,r,q
var $async$D6=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cOo(t))
s=t.a
s.toString
w=3
return C.b(s.aoz(t.gCK(),D.b.p(t.gSu().a.a)),$async$D6)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cOp(t,r))
case 1:return C.k(u,v)}})
return C.l($async$D6,v)},
gbO6(){var w,v,u=D.b.p(this.f.a.a).toLowerCase()
if(u.length===0)return B.a8x
w=this.a.f
v=C.a5(w).i("X<1>")
v=C.kb(new C.X(w,new A.cOr(u),v),15,v.i("N.E"))
w=C.I(v,C.M(v).i("N.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ad(b0,D.Y,a7).w,a9=B.d0L.h(0,a5.gCK().a)
if(a9==null)a9=B.czU
w=C.ad(b0,D.Y,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=Av.eii(new C.ao(t,t),D.w2)
s=C.ai(K.jo,1)
r=a8?24:20
a8=a8?24:20
a7=C.ad(b0,D.bz,a7).w
q=D.o.j(0.2)
p=C.r(12)
o=x.p
p=C.G(C.a([C.w(a6,B.bwH,D.h,a6,a6,new C.u(q,a6,C.ai(D.o.j(0.3),1),p,a6,a6,D.l),a6,32,a6,a6,a6,a6,a6,32),D.ag,B.bbg,C.b4(!1,D.H,!0,a6,C.aG(!1,a6,!0,B.dXi,D.b8,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cOw(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.hb,0,a6,a6,B.aSJ,a6,a6,D.T)],o),D.i,a6,D.d,D.e,0,a6)
q=C.G(C.a([B.baK,new C.bU(1,D.ar,C.d(a5.gCK().c+" \xb7 "+a5.gCK().b,a6,1,D.y,a6,a6,Ae.wy,D.tj,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6)
n=C.d2(a6,D.t,!1,a6,!0,D.u,a6,C.d4(),a5.f,a6,a6,a6,a6,a6,2,a5.bri("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cW),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.fhv,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cOx(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ao,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.l4,!0,D.ah,a6,D.b0,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbO6(),k=l.length,j=0;j<l.length;l.length===k||(0,C.L)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.hb
d=h===f.a?D.o:K.jo
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bum,D.aY],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.jj
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.v(!0,h,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.h0(C.aG(!1,a6,!0,new C.B(D.fe,C.G(a0,D.i,a6,D.d,D.F,0,a6),a6),D.bg,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cOy(a5,i),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,e,a6,a6,a6,new C.lC(new C.av(d,1,D.B,-1)),!0,D.h,D.H,a6,a6))}m=C.cG(D.aG,m,D.aW,a6,6,6)
l=a5.gSu()
k=C.d2(a6,D.t,!1,a6,!0,D.u,a6,C.d4(),l,a6,a6,a6,a6,a6,2,a5.brj(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.flI,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cOz(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ao,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,AH.dZ,!0,D.ah,a6,D.b0,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.hb
a0=new C.ao(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.jo
a3=new C.ao(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.ca
h.push(new C.h0(C.aG(!1,new C.aC(a3,a3,a3,a3),!0,new C.B(D.fr,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.v(!0,a4,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cOA(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,d,a6,a6,a6,new C.bk(new C.aC(a0,a0,a0,a0),new C.av(a2,1,D.B,-1)),!0,D.h,D.H,a6,a6))}q=C.a([q,D.M,n,D.M,m,B.b49,B.eoi,D.M,k,D.M,B.ekU,D.aa,C.cG(D.aG,h,D.aW,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.hb.j(0.7)
m=C.r(16)
k=C.ai(K.jo,1)
h=C.a([C.G(C.a([B.bBb,D.aY,new C.bU(1,D.ar,C.d(a5.gCK().c+" \xb7 Artigo "+l.a.a,a6,1,D.y,a6,a6,B.eg5,a6,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6),D.ai],o)
if(a5.w)h.push(B.dQc)
else h.push(C.d('"'+a5.r+'"',a6,3,D.y,a6,a6,B.ecV,a6,a6,a6))
D.c.v(q,C.a([D.J,C.w(a6,C.x(h,D.n,a6,D.d,D.e,0,D.j),D.h,a6,a6,new C.u(n,a6,k,m,a6,a6,D.l),a6,a6,a6,a6,D.b9,a6,a6,1/0)],o))}q=C.dp(C.x(q,D.n,a6,D.d,D.e,0,D.j),a6,D.E,a6,a6,a6,a6,!1,D.C)
n=D.b.p(l.a.a).length===0?a6:new A.cOB(a5,b0)
m=C.c7(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bk(C.r(16),D.A),a6,a6,M.Jh)
l=D.b.p(l.a.a)
if(l.length===0)l="..."
return C.aO(new C.b7(new C.aE(0,576,0,w.a.b*0.9),C.w(a6,C.x(C.a([p,B.a0m,new C.bU(1,D.ar,q,a6),B.a0m,new C.aa(1/0,48,C.cF(C.G(C.a([V.a5d,D.N,new C.bU(1,D.ar,C.d("Explicar Art. "+l+" da "+a5.gCK().c,a6,1,D.y,a6,a6,a6,a6,a6,a6),a6)],o),D.i,a6,D.d,D.F,0,a6),a6,n,m),a6)],o),D.i,a6,D.d,D.F,0,D.j),D.h,a6,a6,new C.u(S.qw,a6,s,t,a6,a6,D.l),a6,a6,a6,new C.P(v,16,u,0),new C.P(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
aCw(d,e,f,g){var w=null,v=f==null?w:C.an(f,B.oV,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.er(w,new C.cf(4,C.r(12),L.n8),w,new C.P(12,t,12,t),w,w,w,w,!0,new C.cf(4,C.r(12),L.n8),w,w,w,w,w,G.hb,!0,w,w,w,w,new C.cf(4,C.r(12),new C.av(D.o.j(0.6),1,D.B,-1)),w,w,w,w,w,w,w,w,B.e87,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.e4P,u,w,w,w,w,w,w,w,w,w)},
bri(d,e){return this.aCw(40,d,e,null)},
brj(d,e,f){return this.aCw(d,e,null,f)}}
A.a2N.prototype={
gaIH(){var w=new C.aF(Date.now(),0,!1),v=new A.coV()
return"me-explique-"+C.d9(w)+"-"+C.n(v.$1(C.d5(w)))+"-"+C.n(v.$1(C.dK(w)))},
Pr(d,e,f,g){return this.bp_(d,e,f,g)},
bp_(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s,r,q,p
var $async$Pr=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.q7()
s=$.t5()
r=C.a([AS.T8(e,g,f)],x.gr)
w=6
return C.b(s.hD(0,AE.tP(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$Pr)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a0(x.aU).f.aQ(B.dYF)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Pr,v)},
A(d){var w,v,u=this,t=null,s=C.aw(d),r=x.l,q=C.ad(d,D.Y,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.G(C.a([C.a1(C.x(C.a([B.eo1,C.d(""+o+" "+n,t,t,t,t,t,Au.mY,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1),C.b4(!1,D.H,!0,t,C.aG(!1,t,!0,B.dWW,D.b8,!0,t,t,t,t,t,t,t,t,t,t,t,new A.coW(d),t,t,t,t,t,t,t),D.h,R.eE,0,t,t,D.b8,t,t,D.T)],m),D.i,t,D.d,D.e,0,t)
o=p.length
o=o===0?B.dnM:A3.h_(!0,t,t,new A.coX(u),o,t,D.af,t,t,D.C,new A.coY(),!0)
r=C.ad(d,D.bz,r).w
w=p.length===0?t:new A.coZ(u,d)
w=C.a1(Q.di(B.bAp,t,B.etX,w,C.c7(D.o,D.o.j(0.6),t,t,t,D.f,t,D.j0,t,t,new C.bk(C.r(999),D.A),t,t,M.Jh)),1)
v=p.length===0?t:new A.cp_(u,d)
v=Q.di(B.bAW,t,B.emm,v,C.c7(R.eE,t,t,t,t,D.a5,t,D.j_,An.DX,t,new C.bk(C.r(999),D.A),t,t,B2.j7))
return C.w(t,C.x(C.a([new C.B(D.fQ,n,t),B.a0k,new C.bU(1,D.ar,o,t),B.a0k,new C.B(new C.P(16,12,16,12+r.r.d),C.G(C.a([w,D.N,v,D.N,C.b4(!1,D.H,!0,t,C.aG(!1,t,!0,B.dXC,D.b8,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.cp0(u,d),t,t,t,t,t,t,t),D.h,R.eE,0,t,t,D.b8,t,t,D.T)],m),D.i,t,D.d,D.e,0,t),t)],m),D.i,t,D.d,D.F,0,D.j),D.h,t,new C.aE(0,1/0,0,q.a.b*0.85),new C.u(s.fx,t,t,A0.i6,t,t,D.l),t,t,t,t,t,t,t,t)}}
A.atl.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
A.atu.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
A.b56.prototype={}
A.acE.prototype={
J(){return new A.amK(C.a([],x.gJ))}}
A.amK.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.az()
p.w!==$&&C.bR()
p.w=new C.cq(new C.eo(w,D.dG,D.cv),v)
u=$.efT()
v=x.bL
w=A.eiG(C.a([$.eA7(),$.eA9(),$.eA6(),$.eAa(),$.eA8(),$.eA5()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",AK.rA,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bS,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.bR()
p.d=w
v=A.elT(o,C.a([w],x.k1),B.bS,o,o,!1,B.fdk,v)
p.e!==$&&C.bR()
p.e=v
w=C.a([new A.It(w)],x.fO)
t=A.fbN(w,new A.b8I(C.a7([B.bS,new A.awn(C.a([n],x.s),B.cAI)],x.e,x.aj)))
w=new A.b8A(w,B.Y3).bu2(A.avg(t))
s=C.fM(t,x.e_)
r=C.fM(w,x.lj)
q=C.aJ_(B.dUu,x.N)
A.f5x(t)
r=new A.b8J(t,w,o,new A.biz(q,!1,new A.biC(s,r,o)))
r.bc6(t,w,B.Y3,o)
p.f!==$&&C.bR()
p.f=r
v.a.d.ln(0,new A.cCJ(p))
v.a.e.ln(0,new A.cCK(p))
v.a.f.ln(0,p.gbh9())
r=p.a
w=r.c
v.aYx(A.f9V(r.d,w))
p.P0()},
m(){var w=this.w
w===$&&C.e()
w.a4$=$.az()
w.X$=0
w=this.e
w===$&&C.e()
w.ax=!0
w.a.m()
w.gacz().m()
this.a_()},
P0(){var w=0,v=C.m(x.H),u=this,t
var $async$P0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.b79(null),$async$P0)
case 2:t=e
if(u.c!=null)u.l(new A.cCv(u,t))
return C.k(null,v)}})
return C.l($async$P0,v)},
bha(d){var w=J.eFJ(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cCu(this,w))},
gazt(){var w,v,u,t,s
this.a.toString
w=$.HQ()
v=w.a
v=v.VP("firebase_ai_professor")
this.a.toString
u=$.eae
w=w.a
t=w.r
s=this.z
return A.f4n(s,u,v,w.w,t)},
Cx(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Cx=C.i(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gazt()
if(a3.length!==0){q.l(new A.cCy(q,a3))
w=1
break}q.a.toString
a4=$.HQ().a
a5=J.xW(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.md(null,null,!0,null,new A.cCz(q,a5,a6),a4,null,!0,x.y),$async$Cx)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cCA(q))
t=5
a7={}
a4=q.f
a4===$&&C.e()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.evT(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.e()
o="Tema: "+D.b.p(a8.a.a)+"\nContexto da conversa: "+A.ed5(q.a.d,900)
q.a.toString
n=q.gbwt()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$Cx)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a5A(),$async$Cx)
case 9:w=10
return C.b(q.P0(),$async$Cx)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fM(a8.c.a,x.e_)
C.aJ_(a8.a,x.N)
a4.r!==$&&C.aX()
a9=a4.r=new A.biB(b0)}l=a9.ceL(m,a4.bQs(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.L)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.GB){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.xW(d).length!==0)J.b9(k,J.xW(d))
continue}a0=null
if(i instanceof A.a60){if(e)b3=f
else{e=!0
b6=i.a
f=b6
b3=b6}b3=b0.b(b3)
if(b3){if(e)b7=f
else{e=!0
b6=i.a
f=b6
b7=b6}a0=b7}}else b3=!1
if(b3)for(b3=a0,b8=b3.length,b9=0;b9<b3.length;b3.length===b8||(0,C.L)(b3),++b9){a1=b3[b9]
c0=q.e
c0===$&&C.e()
c1=C.iz([a1],!1,b1)
c1.$flags=3
c0.aYx(new A.a6d(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cCB(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a2(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cCC(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cCD(q))
w=r.pop()
break
case 7:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cx,v)},
In(d,e){return this.bwu(d,e)},
bwu(d,e){var w=0,v=C.m(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$In=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:j=D.b.p($.HQ().a.r)
i=$.p5
h=(i==null?$.p5=$.HO():i).tT("[DEFAULT]")
i=$.HN()
C.j0(h,i,!0)
w=3
return C.b(A.ekn(new C.uO(h)).gahT().zE(B.aNP,B.aNR,null,B.aPg),$async$In)
case 3:t=$.p5
h=(t==null?$.p5=$.HO():t).tT("[DEFAULT]")
C.j0(h,i,!0)
w=4
return C.b(A.ekn(new C.uO(h)).Yp(),$async$In)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aW("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.eKv(!0)
t=x.ce
r=C.a([A.epy(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.azO()
n=A.eUL(j)
m=q.a.b
l=Ap.dMP("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.eGP(i.d,i.e,q,i.r)
q=C.avU()
if(q==null)q=new C.AJ(C.a([],x.kG))
t=C.a([new A.yf("user",C.a([A.epy(e)],t))],x.od)
t=o.b0B(t,n,p,new A.bpf(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.yf("system",r))
w=5
return C.b(new A.brV(m.a,q,i).Wx(new A.cqA(l,n).ci3(B.e_3),t).b1(o.gceG(),x.io).aw(0,B1.a0x),$async$In)
case 5:o=g.gd9(0)
k=o==null?null:D.b.p(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aW("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$In,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gazt(),k=x.p,j=C.G(C.a([B.bwN,D.N,B.bbj,C.bd(m,m,m,m,AI.ev,m,m,new A.cCE(d),m,m,m,"Fechar cards",m)],k),D.i,m,D.d,D.e,0,m),i=n.w
i===$&&C.e()
i=C.d2(m,D.t,!1,m,!0,D.u,m,C.d4(),i,m,m,m,m,m,2,B.bCB,D.E,!0,m,m,!0,m,!1,m,D.aT,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.ao,m,m,m,m,m,m,m,m,m,m,m,D.bu,!0,D.ah,m,D.b0,m,m,m,m)
w=n.y
v=w?m:n.gbwr()
u=w?B.dX0:B.bAz
v=Q.di(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.ecN,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e8P,m,m,m)
t=C.aw(d).c4Z(D.dr,B.aQm,C.aw(d).ok.c0D(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.L)(r),++p){o=r[p]
s.push(new A.a65(o,new A.JQ(o)))}return C.b4(!1,D.H,!0,m,C.ck(!0,C.dp(C.x(C.a([j,D.ai,B.eq5,D.z,i,D.Z,v,D.M,w,D.M,u,D.a8,new C.GC(t,C.x(s,D.as,m,D.d,D.e,0,D.j),m)],k),D.as,m,D.d,D.e,0,D.j),m,D.E,m,B.b7e,m,m,!1,D.C),D.W,!1),D.h,D.L,0,m,m,m,m,m,D.T)}}
A.aIt.prototype={}
A.Ya.prototype={
gd9(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.adr){t=u.a
s=u.b
r=t!=null?" due to "+t.q(0):""
q=s!=null?": "+s:""
C.ay(A.e8E("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a2P!==r)r=B.a2Q===o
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
q=i!=null&&D.b.gbA(i)?": "+i:""
q=C.ay(A.e8E("Candidate was blocked due to "+r+q))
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
if(g instanceof A.vx){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aO(a0,new A.bpc())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eU(new C.X(new C.ef(a0,v),new A.bpd(),v.i("X<N.E>")),new A.bpe(),v.i("eU<N.E,c>")).hz(0)
break A}if(p)break A
v=r}return v}}
A.adr.prototype={}
A.c1k.prototype={}
A.Op.prototype={}
A.bMx.prototype={}
A.Ye.prototype={}
A.PE.prototype={}
A.bqT.prototype={}
A.T_.prototype={
P(){return"UrlRetrievalStatus."+this.b},
aJ(){return this.c}}
A.a1w.prototype={}
A.c1f.prototype={}
A.Rl.prototype={}
A.Ii.prototype={
P(){return"BlockReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.yv.prototype={
P(){return"HarmCategory."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.PF.prototype={
P(){return"HarmProbability."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.ayq.prototype={}
A.X1.prototype={}
A.lV.prototype={
P(){return"FinishReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.Ql.prototype={}
A.IB.prototype={
P(){return"ContentModality."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.Qg.prototype={
P(){return"MediaResolution."+this.b},
aJ(){return this.c}}
A.axu.prototype={
aJ(){var w=C.J(x.N,x.X)
w.n(0,"maxOutputTokens",this.b)
w.n(0,"temperature",this.c)
return w}}
A.bpf.prototype={
aJ(){var w=C.c9(this.b53(),x.N,x.X)
return w}}
A.ayM.prototype={
P(){return"CodeLanguage."+this.b},
aJ(){return this.c}}
A.Zm.prototype={
P(){return"Outcome."+this.b},
aJ(){return this.c}}
A.bUM.prototype={
P(){return"Task."+this.b}}
A.eb0.prototype={}
A.cqA.prototype={
ci3(d){var w=this.a,v=w.gnT(),u=this.b
return w.asS(0,C.e8S(v,C.a([u.b,u.a+":"+d.b],x.s),C.a5(v).c))}}
A.bcl.prototype={}
A.bcj.prototype={}
A.e9_.prototype={}
A.brV.prototype={
a2y(){var w=0,v=C.m(x.R),u,t=this,s,r,q
var $async$a2y=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.J(r,r)
r.n(0,"x-goog-api-key",t.a)
r.n(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.n(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dq(s,x.R),$async$a2y)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a2y,v)},
Wx(d,e){return this.cbY(d,e)},
cbY(d,e){var w=0,v=C.m(x.G),u,t=this,s,r,q,p
var $async$Wx=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a2y(),$async$Wx)
case 3:s=g
r=$.eF2()
w=4
return C.b(t.b.qU("POST",d,s,r.gka().bL(e),null),$async$Wx)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.e8E("Server Error ["+p+"]: "+q.gwm(0)))
p=q.w
p=r.gou().bL(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Wx,v)}}
A.yf.prototype={
aJ(){var w,v,u=C.J(x.N,x.X),t=this.a
if(t!=null)u.n(0,"role",t==="function"?"user":t)
w=this.b
v=C.a5(w).i("ab<1,T>")
w=C.I(new C.ab(w,new A.bgw(),v),v.i("at.E"))
u.n(0,"parts",w)
return u}}
A.nN.prototype={
aJ(){var w,v=C.J(x.N,x.K),u=this.a
if(u!=null)v.n(0,"thought",u)
w=this.b
if(w!=null)v.n(0,"thoughtSignature",w)
return v}}
A.SX.prototype={
aJ(){var w=C.c9(x.G.a(this.BE()),x.N,x.X)
w.v(0,this.c)
return w}}
A.vx.prototype={
aJ(){var w,v=C.c9(x.G.a(this.BE()),x.N,x.X)
v.n(0,"text",this.c)
w=this.d
if(w!=null)v.n(0,"speechMetadata",w.aJ())
return v}}
A.aD0.prototype={
aJ(){var w,v=this,u=x.N,t=x.X,s=C.c9(x.G.a(v.BE()),u,t)
t=C.J(u,t)
t.n(0,"data",D.m_.gka().bL(v.d))
t.n(0,"mimeType",v.c)
w=v.e
if(w!=null)t.n(0,"willContinue",w)
s.n(0,"inlineData",t)
t=v.f
if(t!=null)s.n(0,"mediaResolution",C.a7(["level",t.c],u,u))
return s}}
A.aBR.prototype={
aJ(){var w=this,v=x.N,u=x.X,t=C.c9(x.G.a(w.BE()),v,u)
u=C.J(v,u)
u.n(0,"name",w.c)
u.n(0,"args",w.d)
v=w.e
if(v!=null)u.n(0,"id",v)
t.n(0,"functionCall",u)
return t},
gbJ(d){return this.c}}
A.aAY.prototype={
aJ(){var w,v=this,u=x.N,t=C.c9(x.G.a(v.BE()),u,x.X)
t.n(0,"file_data",C.a7(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.n(0,"mediaResolution",C.a7(["level",w.c],u,u))
return t}}
A.aAJ.prototype={
aJ(){var w=x.N,v=C.c9(x.G.a(this.BE()),w,x.X)
v.n(0,"executableCode",C.a7(["language",this.c.c,"code",this.d],w,w))
return v}}
A.ayL.prototype={
aJ(){var w=x.N,v=C.c9(x.G.a(this.BE()),w,x.X)
v.n(0,"codeExecutionResult",C.a7(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.azO.prototype={
ceH(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.Q(d)
v=w.h(d,l)
if(v==null)w=w.W(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.t(d,l)
throw C.y(A.faA(u==null?C.V4(u):u))}A:{g=!1
if(h){w=J.Q(d)
t=w.h(d,k)
if(t==null)w=w.W(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.t(d,k)
g=J.bI(x.W.a(g),A.f3S(),x.ho)
g=C.I(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.Q(d)
r=s.h(d,j)
if(r==null)s=s.W(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.t(d,j)
w=A.f1K(q==null?C.V4(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.Q(d)
o=p.h(d,i)
if(o==null)p=p.W(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.t(d,i)
A.faE(n==null?C.V4(n):n)
break C}break C}return new A.Ya(g,w)},
b0B(d,e,f,g,h,i,j){var w,v=C.J(x.N,x.X)
v.n(0,"model",e.b+"/"+e.a)
w=C.a5(d).i("ab<1,S<c,T?>>")
w=C.I(new C.ab(d,new A.biv(),w),w.i("at.E"))
v.n(0,"contents",w)
v.n(0,"generationConfig",g.aJ())
v.n(0,"systemInstruction",j.aJ())
return v}}
A.aB6.prototype={
q(d){return"FirebaseAIException: "+this.a},
$ibG:1}
A.aD9.prototype={
q(d){return this.a},
$ibG:1}
A.aLg.prototype={$ibG:1}
A.aIT.prototype={
q(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a4(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibG:1}
A.aGy.prototype={
q(d){return this.a},
$ibG:1}
A.aIS.prototype={
q(d){return this.a},
$ibG:1}
A.aB7.prototype={
q(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibG:1}
A.aB5.prototype={}
A.bQR.prototype={
aJ(){var w,v=C.J(x.N,x.X),u=this.a
if(u!=null)v.n(0,"speaker",u)
w=this.b
if(w!=null)v.n(0,"style",w)
return v}}
A.IY.prototype={
gahT(){var w,v=this.d
if(v==null){v=$.e8H
if(v==null){v=$.b84()
w=new A.Qi(new A.aB9(""),null)
$.mf().n(0,w,v)
$.e8H=w
v=w}v=this.d=v.Vh(this.c).ava()}return v},
a1N(){var w=0,v=C.m(x.H),u=this,t,s
var $async$a1N=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:$.ekm.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.m()
w=2
return C.b(x.B.b(s)?s:C.dq(s,x.H),$async$a1N)
case 2:return C.k(null,v)}})
return C.l($async$a1N,v)},
Yp(){var w=0,v=C.m(x.x),u,t=this,s
var $async$Yp=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.gahT()
u=s.xF(!1)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yp,v)}}
A.b9j.prototype={}
A.b9o.prototype={}
A.b9N.prototype={}
A.b9O.prototype={}
A.a4F.prototype={
adg(){var w=0,v=C.m(x.j6),u=this,t
var $async$adg=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
$.e9v.h(0,t)
t=C.aW("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.k(null,v)}})
return C.l($async$adg,v)}}
A.Qi.prototype={
bcu(d){var w=d.a.a
A.ekk($.elZ.bj(0,w,new A.byd(d)),w)
$.e9u.n(0,w,new C.fa(null,null,x.og))
w=this.a4C(d)
this.c!==$&&C.bR()
this.c=w},
a4C(d){return this.bPw(d)},
bPw(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a4C=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.acd(d.a.a),$async$a4C)
case 7:q=f
if(r.e){w=1
break}p=new C.IQ(q)
r.d=A.eKa(p,A.f6Z()).cZ(new A.byc(r,d))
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
return C.l($async$a4C,v)},
Vh(d){return $.elY.bj(0,d.a.a,new A.bye(d))},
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
return C.b(x.B.b(t)?t:C.dq(t,x.H),$async$m)
case 3:u.d=null
t=$.e9u.H(0,u.ghh().a.a)
t=t==null?null:t.aM(0)
w=4
return C.b(x._.b(t)?t:C.dq(t,x.z),$async$m)
case 4:$.e9v.H(0,u.ghh().a.a)
if($.elZ.H(0,u.ghh().a.a)!=null)A.ekk(null,u.ghh().a.a)
$.elY.H(0,u.ghh().a.a)
return C.k(null,v)}})
return C.l($async$m,v)},
ava(){return this},
zE(d,e,f,g){return this.c_x(d,e,f,g)},
c_x(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$zE=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.e9v.H(0,s.ghh().a.a)
p=s.ghh()
o=C.cr()
if(o===D.cJ){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cr()!==D.bX)n=C.cr()===D.e9
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a6J(p.a.a,o,n,A.f_O(d,e,g),A.f_V(d,e),null),$async$zE)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a2(l)
if(p instanceof C.i1){r=p
q=C.ak(l)
A.dZJ(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$zE,v)},
xF(d){return this.b1D(!1)},
b1D(d){var w=0,v=C.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xF=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Yq(r.ghh().a.a,!1),$async$xF)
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
A.dZJ(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$xF,v)},
B4(){var w=0,v=C.m(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$B4=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Yi(r.ghh().a.a),$async$B4)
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
A.dZJ(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$B4,v)}}
A.aaX.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.aaX)||C.aB(e)!==C.aB(w))return!1
if(w===e)return!0
return A.dQX(w.a,e.a)&&A.dQX(w.b,e.b)},
gG(d){var w=[C.aB(this)]
D.c.v(w,[this.a,this.b])
return A.b5T(w)},
q(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.Xt.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.Xt)||C.aB(e)!==C.aB(w))return!1
if(w===e)return!0
return A.dQX(w.a,e.a)&&A.dQX(w.b,e.b)},
gG(d){var w=[C.aB(this)]
D.c.v(w,[this.a,this.b])
return A.b5T(w)},
q(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.cFS.prototype={
i9(d,e,f){if(C.jM(f)){e.iP(0,4)
e.abT(f)}else if(f instanceof A.aaX){e.iP(0,129)
this.i9(0,e,[f.a,f.b])}else if(f instanceof A.Xt){e.iP(0,130)
this.i9(0,e,[f.a,f.b])}else this.aeu(0,e,f)},
oQ(d,e){var w,v,u
switch(d){case 129:w=this.ml(0,e)
w.toString
x.W.a(w)
v=J.Q(w)
u=v.h(w,0)
u.toString
return new A.aaX(C.bl(u),C.el(v.h(w,1)))
case 130:w=this.ml(0,e)
w.toString
x.W.a(w)
v=J.Q(w)
u=v.h(w,0)
u.toString
C.bl(u)
w=v.h(w,1)
w.toString
return new A.Xt(u,C.ei(w))
default:return this.aet(d,e)}}}
A.aB9.prototype={
a6J(d,e,f,g,h,i){return this.c_u(d,e,f,g,h,i)},
c_u(d,e,f,g,h,i){var w=0,v=C.m(x.H),u=this,t,s,r
var $async$a6J=C.i(function(j,k){if(j===1)return C.j(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.mj(t,B.xk,null,x.q).fj(0,[d,e,f,g,h,i]),$async$a6J)
case 2:s.dR8(r.a(k),t,!0)
return C.k(null,v)}})
return C.l($async$a6J,v)},
Yq(d,e){return this.b1B(d,!1)},
b1B(d,e){var w=0,v=C.m(x.x),u,t=this,s,r,q,p
var $async$Yq=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.mj(s,B.xk,null,x.q).fj(0,[d,!1]),$async$Yq)
case 3:u=r.bh(q.dR8(p.a(g),s,!0))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yq,v)},
acd(d){return this.cgA(d)},
cgA(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$acd=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.mj(s,B.xk,null,x.q).fj(0,[d]),$async$acd)
case 3:r=q.dR8(p.a(f),s,!1)
r.toString
u=C.bl(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$acd,v)},
Yi(d){return this.b18(d)},
b18(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$Yi=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.mj(s,B.xk,null,x.q).fj(0,[d]),$async$Yi)
case 3:r=q.dR8(p.a(f),s,!1)
r.toString
u=C.bl(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yi,v)}}
A.bmQ.prototype={}
A.c2m.prototype={}
A.c2n.prototype={}
A.JQ.prototype={
u(d,e){if(e==null)return!1
if(J.bb(e)!==C.aB(this))return!1
return e instanceof A.JQ&&e.a==this.a},
gG(d){return C.aU(C.aB(this),C.w0(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w="<optimized out>#"
if(C.aB(this)===B.fc9)return"["+(w+C.dE(this.a))+"]"
return"[ObjectKey "+(w+C.dE(this.a))+"]"}}
A.ag0.prototype={
J(){return new A.api(C.a([],x.s),C.a([],x.n),D.a_,C.ar(x.jx),null,1,!1)}}
A.api.prototype={
a2(){var w,v=this
v.a7()
v.e=A.erV(v.a.c)
w=v.mO(v.gbV3())
v.d!==$&&C.bR()
v.d=w},
aj(){this.bbg()
this.aOe()},
aI(d){var w,v,u,t=this
t.aS(d)
w=d.c
if(!D.b.R(t.a.c,w)){D.c.a9(t.f)
t.w=1}v=t.a
u=v.c
if(w!==u||d.d!==v.d){w=A.erV(u)
t.e=w
v=t.f
u=v.length
w=w.length
if(u>w)D.c.sD(v,w)
t.y=!1}t.aOe()},
gbuq(){return Math.max(0.001,this.a.r.a/1e6)},
gaAc(){var w,v,u=this,t=!0
if(!u.a.d){w=u.f
v=w.length
if(v>=u.e.length)t=v!==0&&u.r-D.c.gam(w)<u.gbuq()}return t},
aOe(){var w=this,v=w.c
v.toString
v=C.bN(v,D.al)
v=v==null?null:v.ax
if(v===!0){v=w.d
v===$&&C.e()
v.aR(0)
for(v=w.f;v.length<w.e.length;)v.push(w.r-Math.max(0.001,w.a.r.a/1e6))
w.aOG()}else{if(w.gaAc()){v=w.d
v===$&&C.e()
v=v.a==null}else v=!1
if(v){w.x=D.a_
v=w.d
v===$&&C.e()
v.fL(0)}}},
aOG(){var w=this
if(w.y||w.a.d)return
w.y=!0
$.aM.p1$.push(new A.cRQ(w))},
bV4(d){var w,v=this,u=D.k.K((d.a-v.x.a)/1e6,0,0.05)
v.x=d
v.l(new A.cRR(v,u))
if(!v.gaAc()){w=v.d
w===$&&C.e()
w.aR(0)
v.aOG()}},
m(){var w=this.d
w===$&&C.e()
w.m()
this.bbh()},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=C.aw(d).ax,h=d.a0(x.mp)
if(h==null)h=D.hU
w=h.w.c2(k.a.e)
v=w.b
if(v==null)v=i.k3
h=k.f
u=h.length
t=k.r
s=k.a
r=0
for(;;){if(!(r<u&&t-h[r]>=Math.max(0.001,s.r.a/1e6)))break;++r}if(s.d){u=C.bN(d,D.al)
u=u==null?j:u.ax
q=u!==!0}else q=!1
u=Math.sin(k.r*6)
t=w.r
p=(t==null?14:t)*0.62
t=k.a
s=t.c
t=t.d
o=k.e
o=C.a([C.bE(j,j,j,j,j,j,j,j,j,j,C.bQ(o,0,C.cu(r,"count",x.S),C.a5(o).c).hz(0))],x.fq)
for(n=r;n<h.length;++n){m=k.e[n]
l=v.j(v.gr5(v)*D.ce.aa(0,D.k.K((k.r-h[n])/Math.max(0.001,k.a.r.a/1e6),0,1)))
o.push(new C.bq(m,j,j,D.a4,j,j,j,j,j,j,new C.v(!0,l,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)))}if(q){k.a.toString
o.push(new C.u_(new C.B(AR.a2_,C.eQ(D.v,C.w(j,j,D.h,j,j,new C.u(i.b,j,j,j,j,j,D.ac),j,p,j,j,j,j,j,p),j,0.72+0.28*(0.5+0.5*u),j,j),j),D.HF,j,j))}return C.b5(j,j,j,C.eP(C.bE(o,j,j,j,j,j,j,j,j,w,j),j,j,j,j,j),!1,j,j,j,j,!0,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,!t,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,D.S,j)}}
A.atV.prototype={
aT(){var w=this
w.bb()
w.dT()
w.b5$.au(0,w.gdU())},
aj(){var w,v,u,t,s=this
s.b6()
w=s.c
w.toString
s.bT$=A9.fo(w)
w=s.c
w.toString
v=Aa.fv(w)
if(s.b7$&&!v)for(w=s.b5$,w=C.cc(w,w.r,C.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b7$=v},
m(){var w=this,v=w.b3$
if(v!=null)v.U(0,w.gdJ())
w.b3$=null
w.a_()}}
A.JT.prototype={
P(){return"OrbState."+this.b}}
A.ahC.prototype={
J(){return new A.arJ(new C.dy(0,$.az()),D.a_,C.ar(x.jx),null,1,!1)}}
A.arJ.prototype={
ga3C(){var w,v,u=this,t=u.w
if(t===$){w=C.a([],x.n)
for(v=0;v<4;++v)w.push(B.Q8[v]===u.a.c?1:0)
u.w!==$&&C.aX()
u.w=w
t=w}return t},
a2(){var w,v=this
v.a7()
w=v.mO(v.gbZJ())
v.d!==$&&C.bR()
v.d=w},
aj(){this.bbP()
this.aQZ()},
aI(d){this.aS(d)
this.aQZ()},
aQZ(){var w,v,u,t=this,s=t.c
s.toString
s=C.bN(s,D.al)
s=s==null?null:s.ax
if(s===!0){s=t.d
s===$&&C.e()
s.aR(0)
t.f=0
for(w=0;w<4;++w){v=B.Q8[w]
s=t.ga3C()
u=v===t.a.c?1:0
s[v.a]=u}}else{s=t.d
s===$&&C.e()
if(s.a==null){t.x=D.a_
s.fL(0)}}},
bZK(d){var w,v,u,t,s,r,q,p,o,n=this,m=D.k.K((d.a-n.x.a)/1e6,0,0.05)
n.x=d
for(w=-m,v=w*5.5,u=0;u<4;++u){t=B.Q8[u]
s=t===n.a.c?1:0
r=n.ga3C()
q=t.a
p=r[q]
r[q]=p+(s-p)*(1-Math.exp(v))}v=n.a.c
if(!(v===B.Hu||v===B.Hv))o=0
else{v=n.e
o=0.45+0.35*Math.sin(v.a*5.2)*Math.sin(v.a*1.9)}s=D.k.K(o*n.a.r,0,1)
v=n.f
n.f=v+(s-v)*(1-Math.exp(w*(s>v?22:9)))
n.r=n.r+m*(0.5+2.4*n.ga3C()[2]+1.1*n.f)
w=n.e
w.sB(0,w.a+m)},
m(){var w=this.d
w===$&&C.e()
w.m()
w=this.e
w.a4$=$.az()
w.X$=0
this.bbQ()},
A(d){var w,v,u,t=this,s=null,r=t.a
r=r.w.h(0,r.c)
w=t.a
v=w.e
u=t.e
return C.b5(s,s,s,new C.da(C.cD(s,s,s,new A.aVk(u,t,w.f,u),new C.am(v,v)),s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.S,s)}}
A.aVk.prototype={
bZI(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.dP)
for(w=0;w<10;++w)k.push(new A.cxl(w,g,h,d,e,f).$0())
v=$.as()
u=C.a([],x.eh)
t=new C.bj(v.r,D.a7,null,null,u)
for(w=0;w<10;w=q){s=k[D.m.a3(w-1+10,10)]
r=k[w]
q=w+1
p=k[q%10]
o=k[(w+2)%10]
if(w===0){v=new C.c6(r.a,r.b)
u.push(v)
n=t.f
if(n!=null)v.bw(n)
t.bE()}v=p.a
n=p.b
m=r.a
l=r.b
n=new C.hf(m+(v-s.a)/6,l+(n-s.b)/6,v-(o.a-m)/6,n-(o.b-l)/6,v,n)
u.push(n)
v=t.f
if(v!=null)n.bw(v)
t.bE()}t.I(new C.dk())
return t},
ah(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b.a,a1=b3.f0(D.G),a2=e.c,a3=a2.ga3C(),a4=a3[0],a5=a3[1],a6=a3[2],a7=a3[3],a8=a2.f,a9=a2.r,b0=b3.gdv()/2,b1=b0*(0.6+0.012*Math.sin(a0*1.6)*(a4+a6)-0.07*a6+0.11*a8*a7+0.035*a8*a5)
for(a2=a0*0.55,a3=0.35+0.65*a8,w=a5*a3,a3=a7*a3,v=0;v<3;++v){u=D.k.a3(a2+v/3,1)
t=new A.cxm(e,b2,a1,b1,b0,a8,u)
t.$2(1-u,w)
t.$2(u,a3)}a2=0.12*a8
a3=b1*(1.24+a2)
$.as()
w=C.aD()
t=e.d
s=x.O
w.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([t[0].j(0.34),t[0].j(0)],s),B.cjJ,d).dX(0,C.fx(a1,a3)))
b2.aX(a1,a3,w)
r=e.bZI(a1,b1,0.028*a4+0.05*a6+0.13*a8*(a5+a7)+0.03,a9,0)
w=b2.c
J.bF(w.save())
b2.zQ(0,r)
a3=C.aD()
a3.r=t[2].gB(0)
b2.b0(r,a3)
for(a3=0.34+0.16*a6,q=a0*0.7,p=1-a6,o=a1.a,n=a1.b,m=0.12*a6,v=0;v<3;){l=a9*(0.9+0.25*v)+v*2.1
k=b1*(a3+0.1*Math.sin(q+v))
j=new C.q(o+Math.cos(l)*k,n+Math.sin(l*(1-0.18*v*p))*k)
i=b1*(1-0.13*v-m+a2)
h=new C.cI(D.aH,D.az,D.aQ,D.aS,D.aJ);++v
g=v%2
h.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([t[g].j(0.95),t[g].j(0)],s),d,d).dX(0,C.fx(j,i)))
b2.aX(j,i,h)}f=C.fx(a1.an(0,new C.q(b1*0.32,b1*0.42)),b1*0.72)
a2=f.gbt()
a3=C.aD()
a3.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([D.f.j(0.5),D.f.j(0)],s),d,d).dX(0,f))
b2.aX(a2,(f.c-f.a)/2,a3)
w.restore()},
bl(d){return d.d!==this.d}}
A.aui.prototype={
aT(){var w=this
w.bb()
w.dT()
w.b5$.au(0,w.gdU())},
aj(){var w,v,u,t,s=this
s.b6()
w=s.c
w.toString
s.bT$=A9.fo(w)
w=s.c
w.toString
v=Aa.fv(w)
if(s.b7$&&!v)for(w=s.b5$,w=C.cc(w,w.r,C.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b7$=v},
m(){var w=this,v=w.b3$
if(v!=null)v.U(0,w.gdJ())
w.b3$=null
w.a_()}}
A.azw.prototype={
q(d){return this.a}}
A.Zj.prototype={
q(d){return this.a}}
A.bAn.prototype={
F0(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.k.gus(d)?u.a:u.b
return w+u.fy.y}w=D.k.gus(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bw5(w)
else u.ai7(w)
w=D.k.gus(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bw5(d){var w,v,u,t=this
if(d===0){t.ai7(d)
t.aEB(0)
return}w=D.k.dl(Math.log(d)/$.egY())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a3(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.ai7(v)
t.aEB(w)},
aEB(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.q(d)
if(v.k4===0)t.a=u+D.b.aV(w,s,"0")
else v.bUr(s,w)},
aEm(d){var w
if(D.k.gus(d)&&!D.k.gus(Math.abs(d)))throw C.y(C.d3("Internal error: expected positive number, got "+C.n(d),null))
w=D.k.dl(d)
return w},
bRr(d){if(d==1/0||d==-1/0)return $.e6u()
else return D.k.a6(d)},
ai7(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.k.ab(a1)
v=0
u=0
t=0}else{w={}
s=d.aEm(a1)
a0.a=s
r=a1-s
w.a=r
if(D.k.ab(r)!==0){a0.a=a1
w.a=0}new A.bAr(a0,w,d,a1).$0()
t=C.ei(Math.pow(10,a0.b))
q=t*d.dx
p=D.k.ab(d.bRr(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.emf(p)>A.emf(D.m.ab(d.aEm(w.a*q))))w.a=p/q
u=D.m.hF(p,t)
v=D.m.a3(p,t)}s=a0.a
if(typeof s=="number"&&s>$.e6u()){o=D.k.eu(Math.log(s)/$.egY())-$.eBu()
n=D.k.a6(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aY("0",D.m.ab(o))
s=D.k.ab(s/n)}else m=""
l=u===0?"":D.m.q(u)
k=d.bGZ(s)
j=k+(k.length===0?l:D.b.aV(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aY("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.fg(j.charCodeAt(f)+g)
w.a+=e
d.bxE(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bw6(D.m.q(v+t),a0.c)},
bGZ(d){var w
if(d===0)return""
w=J.a0(d)
return D.b.R(w,"-")?D.b.az(w,1):w},
bw6(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.ehf()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.fg(d.charCodeAt(u)+v)
r.a+=t}},
bUr(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.fg(e.charCodeAt(s)+v)
t.a+=u}},
bxE(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a3(u-w,v.e)===1)v.k2.a+=v.fy.c},
q(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.aEG.prototype={}
A.bAo.prototype={
bM9(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a3U()
w=n.bMk()
m.d=n.a3U()
v=n.b
if(v.cw()===";"){++v.b
m.a=n.a3U()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eM("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a3U()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.eF9()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a3U(){var w,v,u,t=new C.eC(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.ceE(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
ceE(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cw()
if(w==="'"){v=s.lI(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a2Y)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a2Y)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bMk(){var w,v,u,t,s,r=this,q=new C.eC(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.ceM(q)}p=r.z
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
ceM(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cw()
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
if(p.cw()==="+"){v=p.cgl(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eM('Malformed exponential pattern "'+p.q(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bRU.prototype={
cgl(d){var w=this.lI(1);++this.b
return w},
lI(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cw(){return this.lI(1)},
q(d){return this.a+" at "+this.b}}
A.yV.prototype={
P(){return"PluralCase."+this.b}}
A.aI_.prototype={
q(d){return"Synchronous validation requires the schema at "+this.a.q(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibG:1}
A.pe.prototype={
P(){return"JsonType."+this.b}}
A.bKY.prototype={}
A.bKZ.prototype={}
A.bL_.prototype={
b1F(d){var w,v
for(w=this.b,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
v.toString
if($.b8q().$2(v.b,d))return v.a}return null},
bPv(d,e){A.evC(d,e,new A.bL1(this))},
bxh(d,e){var w
if(!d.gVW()||d.glD().length===0)return e
w=d.glD()
if(D.b.R(w,"/"))return this.bQn(e,w)
else return this.bvo(w,e)},
bQn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.az(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kY(q,0,q.length,D.aX,!1)
p=C.a4(p,"~1","/")
o=C.a4(p,"~0","~")
if(t.b(s)){p=J.dg(s)
if(!p.W(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eT(s,o))s=J.t(s,o)
else if(v.b(s)&&C.be(o,l)!=null){n=C.eS(o,l,l)
p=J.Q(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hI(s)){w=x.N
v=x.X
if(s)m=C.J(w,v)
else{u=x.z
m=C.a7(["not",C.J(u,u)],w,v)}return m}return l},
bvo(d,e){var w={}
w.a=null
new A.bL0(w,C.ar(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ahr.prototype={
aLF(d){var w,v=d.FM(),u=this.r
if(u.W(0,v)){u.h(0,v)
return null}u=this.d
v=d.FM()
w=u.b.h(0,v)
if(w==null)C.ay(new A.aI_(v))
return u.bxh(d,w)},
ao0(d){var w=this
return new A.ahr(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aR6(d){var w=this
return new A.ahr(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hx.prototype={
P(){return"ValidationErrorType."+this.b}}
A.mS.prototype={
c2(d){var w=this.a.le(d.a)
return A.e7g(this.b.le(d.b),w)},
aXv(d){var w,v,u,t=C.hs(this.a,x.N),s=C.hs(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.L)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.e7g(s,t)},
q(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.tY.prototype={}
A.RC.prototype={$ibG:1}
A.a8f.prototype={
Wf(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.e0E
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aXE()){p.r&=4294967294
return!0}r=$.o4
try{p.aYr()
$.o4=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.e()
o=!J.E(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a2(q)
u=C.ak(q)
p.w=new A.RC(v,u)
p.r|=16;++p.z}$.o4=r
p.aSD()
p.r&=4294967294
return!0},
Zf(d){var w,v,u=this
if(u.ui$==null){u.r|=36
for(w=u.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.Zf(w)}}u.aWx(d)},
XM(d){var w,v=this
if(v.ui$!=null){v.avs(d)
if(v.ui$==null){v.r&=4294967263
for(d=v.nG$;d!=null;d=d.c){w=d.a
w===$&&C.e()
w.XM(d)}}}},
arM(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.ui$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arM()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.e60()
w=u.m2()
u.Wf()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.efC(v)}v=u.y
v===$&&C.e()
return v},
ln(d,e){return this.adZ(e)},
gbJ(d){return this.c},
gatT(){return this.d},
gatr(){return this.e},
gaV5(){return this.r},
gxt(d){return this.z}}
A.aOI.prototype={}
A.ajb.prototype={}
A.aAc.prototype={
aoA(){var w,v,u=this,t=u.fL(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
fL(d){var w,v=this,u=v.e
if((u&1)!==0)A.e60()
u|=1
v.e=u
v.e=u&4294967287
v.aSC()
v.aYr()
$.xM=$.xM+1
w=$.o4
$.o4=v
return new A.bkx(v,w)},
arM(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dXb
$.dXb=w}},
m(){if(((this.e|=8)&1)===0)this.apV()},
$0(){var w
try{this.aoA()}catch(w){this.m()
throw w}return this.gev()},
aSC(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.xM=$.xM+1
w=$.o4
$.o4=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.apV()
throw v}finally{$.o4=w
A.e_k()}}},
apV(){var w,v,u=this
for(w=u.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.XM(w)}u.nG$=u.a=null
u.aSC()},
gaV5(){return this.e},
gbJ(d){return this.f}}
A.aQI.prototype={}
A.aJ4.prototype={}
A.aJ5.prototype={}
A.bcz.prototype={}
A.aDM.prototype={
aXE(){var w,v,u,t
for(w=this.nG$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v=v.gxt(v)
u=w.r
u===$&&C.e()
t=!0
if(v===u)if(w.a.Wf()){v=w.a
v=v.gxt(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aYr(){var w,v,u,t
for(w=this.nG$;w!=null;w=t){v=w.a
v===$&&C.e()
u=v.Lh$
if(u!=null)w.w=u
v.Lh$=w
w.r=-1
t=w.c
if(t==null){this.nG$=w
break}}},
aSD(){var w,v,u,t,s=this.nG$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.e()
if(u===-1){u=s.a
u===$&&C.e()
u.XM(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.e()
t=s.w
u.Lh$=t
if(t!=null)s.w=null}this.nG$=w}}
A.bzT.prototype={}
A.rA.prototype={
gB(d){return C.ay(C.f8(null))},
gbJ(d){return null},
gatT(){return null},
gatr(){return null},
q(d){return J.a0(this.gB(this))},
aJ(){return this.gB(this)},
$0(){return this.gB(this)},
cw(){var w,v=$.o4
$.o4=null
try{w=this.gB(this)
return w}finally{$.o4=v}},
ln(d,e){return C.ay(C.f8(null))},
Zf(d){return C.ay(C.f8(null))},
XM(d){return C.ay(C.f8(null))},
aWx(d){var w=this.ui$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.ezJ(new A.bFY(this))
this.ui$=d}},
gxt(d){return C.ay(C.f8(null))},
Wf(){return C.ay(C.f8(null))},
m2(){var w,v,u,t,s=this,r=$.o4
if(r==null)return null
w=s.Lh$
if(w!=null){v=w.d
v===$&&C.e()
v=v!==r}else v=!0
if(v){u=new A.bzT()
u.r=0
u.a=s
v=u.b=r.nG$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Lh$=r.nG$=u
if((r.gaV5()&32)!==0)s.Zf(u)
return u}else{v=w.r
v===$&&C.e()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nG$
w.b=v
w.c=null
r.nG$=v.c=w}return w}}return null},
adZ(d){return A.ejW(new A.bFZ(this,d),null).$0()},
avs(d){var w,v,u,t=this.ui$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.ui$=v
if(u)A.ezJ(new A.bG_(this))}}}}
A.Fu.prototype={
Wf(){return!0},
Zf(d){this.aWx(d)},
XM(d){this.avs(d)},
ln(d,e){return this.adZ(e)},
gB(d){var w,v=this.m2()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.e()
return w},
mt(d,e){var w=this.w
w===$&&C.e()
w=!J.E(e,w)
if(w){this.cat(e)
return!0}return!1},
cat(d){var w,v,u=this
if($.b6I>100)A.e60()
A.fbw(u)
u.w=d
u.f=!0;++u.x
$.e0E=$.e0E+1
$.xM=$.xM+1
try{for(w=u.ui$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arM()}}finally{A.e_k()}},
gbJ(d){return this.b},
gatT(){return this.c},
gatr(){return this.d},
gxt(d){return this.x}}
A.aoX.prototype={}
var z=a.updateTypes(["yV()","C(S<c,T?>)","h(A,ny<k5>,S<c,T?>,h(ny<k5>))","iF(S<c,@>)","a3<~>()","C(ju)","c(km)","C(c)","~()","c(c)","C(km)","C(S<c,@>,ls)","T?(c,S<c,@>,ls)","~(q0)","lo(lo)","K<h3>(K<h3>,ju)","T?(c,S<c,@>,ls)(c)","ih?()","C(T?)","T?(T?)","C(mP)","T?(S<c,@>,ls)","N<E8>(c)","~(mO)","~(c)","C(tf)","S<c,@>(tf)","C(tS<k5>)","~(aP)","c(Zj)","C(pe)","p(T?)","iF(iF)","S<c,uD>()","~(c,uD)","uD()","K<Fh>()","~(c,a1Q)","aen()","T?(S<c,@>,ls)(c(T?,S<c,@>))","m0<T?>(T?)","a3<~>([e78?])","K<oh>(T?)","oh(@)","C(iF?)","iF?(+pending,value(C,T?))","c(S<c,@>,ls)","~(ih)","~(c,c?,ls)","it<lq,lW>(it<lq,lW>,eiI)","~(ny<k5>?)","h?(A,ny<k5>)","Qr(ny<k5>)","q2()","a3<~>?(S<c,@>,ls)","C(km,K<mP>)","p(tf,tf)","C(l6)","km(It)","cv<c>(N<lq>,N<lW>,S<c,T?>?)","~(rJ)","~(l6)","Ux(A)","a2N(A)","~(@)","a3<c>({instrucaoSistema!c,pedido!c})","~(tS<k5>)","N<c>(c)","ii(A)","c(l6)","C(nN)","C(vx)","c(vx)","T(nN)","SX()","Ya(T)","0&(T,dx)","IY()","a3<~>(IY)","a4F()","Qi()","C(km,km)","p(+(p,q0),+(p,q0))","C(it<lq,lW>)","pe(@)","c(pe)","C(hx)","S<c,T?>(mP)","C(c,CU<Fu<T?>>)","c(T?)","C(+(c,le),CU<rA<T?>>)","a3<T?>(Pw)","a2S(lW)","c(it<lq,lW>)","~(T?)","C(vk)","+(p,C)(ny<k5>)","p(h3,h3)","C(c[C,C])","a3<zP>()","a3<c>(lX,c)","Ql(T?)","X1(T?)","Ye(T?)","PE?(T?)","a1w(T?)","nN(T?)","Op(T?)","Rl(T?)","C(c?)","c(c?)","T?(S<c,@>,ls)(iF(S<c,@>))","K<XQ>()","a3<+logado,premium(C,C?)>()","S<c,T?>(yf)"])
A.c58.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:43}
A.c59.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:65}
A.c5a.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gE8(s):16;--w.c}w.b=D.m.p6(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.Z9(v,t)
w.b=v-D.m.p6(q,t)
w.a=t
return q},
$S:65}
A.c5b.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bt(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.blF.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1121}
A.cKX.prototype={
$0(){return this.a.bOS(this.b)},
$S:281}
A.cKW.prototype={
$0(){return this.a.bOR(this.c,this.b)},
$S:346}
A.cKY.prototype={
$0(){return this.b.bCO(this.a.a)},
$S:346}
A.bBP.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.enl(this.b.gu_(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+38}
A.bBO.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.ar(a8),b0=C.ar(a8)
a8=a6.a
i=a8.ciK(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.L)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.GB){J.b9(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Kf){if(s)a0=t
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
d=a3}d=C.hI(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.c2t(p)
m=f.$0().bw(n)
J.ea(a9,m)
if(!o)J.ea(b0,m)
J.b9(a7,new A.a60(n))}}}catch(a5){l=C.a2(a5)
a8=l
if(a8 instanceof A.ih)$.eh3().n(0,a8,C.fM(a7,x.dR))
throw a5}k=a9.c6(b0)
try{if(J.bT(k))a6.d.$0().aSy(k)}catch(a5){j=C.a2(a5)
a8=j
h=x.bm
h=C.I(new C.ef(a7,h),h.i("N.E"))
if(a8 instanceof A.ih)$.eh3().n(0,a8,C.fM(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aXq(b0)
return a7},
$S:z+36}
A.beR.prototype={
$2(d,e){return e.aa(0,d)},
$S:z+49}
A.b8B.prototype={
$2(d,e){return J.Au(e,new A.b8C(d))},
$S:z+55}
A.b8C.prototype={
$1(d){return A.HE(this.a.c,d.a)},
$S:z+20}
A.b8D.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dWH.prototype={
$1(d){return d.length!==0},
$S:1}
A.e4v.prototype={
$1(d){return d.c},
$S:z+6}
A.dPV.prototype={
$1(d){return A.avg(C.a([d.a],x.Q))},
$S:z+58}
A.dPU.prototype={
$2(d,e){return A.HE(d.c,e.c)},
$S:z+81}
A.dPT.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dZd.prototype={
$1(d){return A.HE(d.c,this.a.c)},
$S:z+10}
A.dZe.prototype={
$1(d){return d.gYJ()},
$S:z+6}
A.bJu.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bi9(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bJv.prototype={
$0(){var w=this.a,v=this.b,u=A.eq1(!0,!1,v),t=w.a,s=C.M(t).i("bn<1>"),r=s.i("N.E")
w=w.gbPn()
A.ewh(C.cs(new C.bn(t,s),r),w,u,"root")
return A.ewH(C.cs(new C.bn(t,s),r),w,!1,null,v)},
$S:527}
A.bJw.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bJ8.prototype={
$0(){var w=this
return A.ec9(new A.bJ9(w.a,w.b,w.c,w.d))},
$S:0}
A.bJ9.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.e()
w=v.b
u.c1X(w,v.c&&v.d==null)
A.ewi(w.aJ())},
$S:0}
A.bJp.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bJq.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bJr.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bJs.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bJk.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bJl.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.cW(u),s=0;s<w.length;w.length===v||(0,C.L)(w),++s)t.H(u,w[s])},
$S:0}
A.bJm.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bJn.prototype={
$0(){return this.a.kh(this.b)},
$S:0}
A.bJi.prototype={
$0(){var w=this.c
this.a.y.n(0,this.b,w)
return w},
$S:0}
A.bJj.prototype={
$0(){var w=this.c
this.a.z.n(0,this.b,w)
return w},
$S:0}
A.bJo.prototype={
$0(){var w=this.a.e
w===$&&C.e()
return w.aYy(this.b,B.azW)},
$S:0}
A.bJt.prototype={
$0(){return this.b.a8m(this.a.a)},
$S:0}
A.bJe.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.e()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a5(e).i("e0<1>"),e=new C.e0(e,u),e=new C.b8(e,e.gD(0),u.i("b8<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.acl(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.sccj(0,p.e)
m.e=C.bP(p.d,r,q)
m.f.m7(m)}else{w.acl(n)
v.push(new C.W(t.h(0,n),A.ej6(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.L)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.W(k,j))}D.c.bi(e,new A.bJd())
w.cah(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.L)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aRl(j)}w.chG(g.e)},
$S:0}
A.bJd.prototype={
$2(d,e){return D.m.ad(d.a,e.a)},
$S:z+82}
A.bJf.prototype={
$0(){var w=this.a.e
w===$&&C.e()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.Bk(0,"/",this.c)},
$S:0}
A.bJg.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.e()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.I(q,x.N)
u=r.e
v.push(u)
t=A.evw(v)
s=w.h2(0,A.evw(q))
if(x.j.b(s)){q=r.a
if(q.b)w.Bk(0,t,q.a)
else{q=J.Q(s)
v=r.f
if(q.gD(s)>v){w.Bk(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.Bk(0,t,q.a)
if(q.b&&q.a==null)J.bC(s,u,null)
q=q.c
if(q!=null)A.f1m(s,u,q)}},
$S:0}
A.bJh.prototype={
$0(){var w=this.c
this.b.aob(w)
this.a.as.H(0,w)},
$S:0}
A.bJa.prototype={
$1(d){return d.a===this.a},
$S:z+83}
A.bJb.prototype={
$1(d){return d.a},
$S:z+93}
A.bJ7.prototype={
$1(d){return A.dUL(d)===this.a},
$S:z+20}
A.bJc.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.dUU.prototype={
$1(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
$S:6}
A.dQW.prototype={
$1(d){return typeof d=="string"},
$S:20}
A.dZm.prototype={
$1(d){return d instanceof A.iF?d.aJ():J.a0(d)},
$S:1125}
A.e_V.prototype={
$1(d){return x.f.b(d)},
$S:20}
A.e_W.prototype={
$0(){var w=this.a
return new C.ab(w,new A.e_U(),C.a5(w).i("ab<1,c>")).hz(0)},
$S:42}
A.e_U.prototype={
$1(d){return A.xO(x.a.b(d)?d.gB(d):d)},
$S:106}
A.dX8.prototype={
$1(d){return new A.dX9(this.a,d)},
$S:z+111}
A.dX9.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dX6.prototype={
$1(d){return new A.dX7(d)},
$S:z+39}
A.dX7.prototype={
$2(d,e){return this.a.$2(J.t(d,"value"),d)},
$S:z+46}
A.dWX.prototype={
$1(d){var w,v=J.t(d,"value"),u=!0
if(v!=null){w=J.fV(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.iF(!1,"This field is required.",null,null):B.wL},
$S:z+3}
A.dWY.prototype={
$1(d){var w=J.Q(d)
return A.ff0(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dWZ.prototype={
$1(d){var w=J.Q(d)
return A.feY(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dX_.prototype={
$1(d){var w=J.Q(d)
return A.feZ(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dX0.prototype={
$1(d){var w,v=J.t(d,"value")
if(typeof v=="string"){w=$.eDr()
v=w.b.test(v)}else v=!1
return v?B.wL:B.fds},
$S:z+3}
A.dX1.prototype={
$2(d,e){return A.f7w(J.t(d,"value"),e)},
$S:z+21}
A.dX2.prototype={
$2(d,e){return A.fap(J.t(d,"url"),this.a)},
$S:z+54}
A.dX3.prototype={
$2(d,e){return J.Au(A.eul("and",J.t(d,"values")),this.a)},
$S:z+11}
A.dX4.prototype={
$2(d,e){return J.iR(A.eul("or",J.t(d,"values")),this.a)},
$S:z+11}
A.dX5.prototype={
$2(d,e){return!this.a.$1(J.t(d,"value"))},
$S:z+11}
A.e4w.prototype={
$1(d){return"en_US"},
$S:6}
A.dRc.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eS(w,null,null)}return w},
$S:1126}
A.dUT.prototype={
$2(d,e){return D.b.aV(D.m.q(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1127}
A.e_T.prototype={
$1(d){return D.b.aV(D.m.q(d),2,"0")},
$S:33}
A.e_S.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.d9(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a3(C.d9(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.d5(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.d5(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.d5(v.a))
break A}if("M"===u){w=""+C.d5(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.dK(v.a))
break A}if("d"===u){w=""+C.dK(v.a)
break A}if("HH"===u){w=v.b.$1(C.jU(v.a))
break A}if("H"===u){w=""+C.jU(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.lx(v.a))
break A}if("ss"===u){w=v.b.$1(C.C8(v.a))
break A}if("a"===u){w=C.jU(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dWW.prototype={
$1(d){return d},
$S:z+32}
A.dWU.prototype={
$2(d,e){var w="grouping",v=J.Q(e),u=v.h(e,"decimals"),t=A.aLA(v.h(e,w))
v=t==null?v.h(e,w):t
return A.f7v(d,u,v,this.a)},
$S:279}
A.dWS.prototype={
$2(d,e){var w="grouping",v=J.Q(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aLA(v.h(e,w))
v=s==null?v.h(e,w):s
return A.f7t(d,u,t,v,this.a)},
$S:279}
A.dWT.prototype={
$2(d,e){return A.f7u(d,this.a,J.t(e,"format"))},
$S:279}
A.dWV.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.NK(d)
if(r===0&&J.eT(e,t))w=t
else if(r===1&&J.eT(e,"one"))w="one"
else if(r===2&&J.eT(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eLM(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.Q(e)
u=v.h(e,w)
return A.xO(u==null?v.h(e,s):u)},
$S:279}
A.beZ.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.bf_.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1129}
A.bf1.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.Q(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cU(v,"/ComponentCommon"))return
if(D.b.cU(v,"/Checkable")){l.a.a=!0
return}if(D.b.R(v,"#/")&&l.b.E(0,v))l.$1(A.eiM(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.dg(u)
s=t.W(u,"id")
for(t=t.gc3(u),t=t.gT(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.eHF(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Qv[n])
if(t.b(m))J.kA(m,l)}},
$S:21}
A.bf3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.Q(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.R(u,"#/")){t=D.b.R(u,"#/$defs/")
if(t){s=D.c.gM(D.b.az(u,8).split("/"))
s=C.a4(s,"~1","/")
r=C.a4(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.I8.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a5k(n.c,D.b.az(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.l2("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cs(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.c9(J.cK(o,t,w),t,w)
for(v=v.gc3(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
if(!J.E(s,"$ref")){s.toString
w.n(0,C.bl(s),n.$2(t.b,e))}}v=$.Ar()
C.h4(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.h4(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.n(0,w,!0)
return w}}w=C.J(x.N,x.X)
for(v=v.gc3(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),n.$2(t.b,e))}v=$.Ar()
C.h4(d)
t=v.a.get(d)
if(t==null?!1:t)v.n(0,w,!0)
return w},
$S:1130}
A.beW.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.beX.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/$defs/")){r="common_types.json"+s
w.n(0,"$ref",r)
w.n(0,"commonTypesRef",r)}return w},
$S:166}
A.bf6.prototype={
$1(d){return C.hb(d,C.V("~([01])",!0,!1,!1,!1),new A.bf5(),null)},
$S:6}
A.bf5.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.bf4.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.kA(d,this)
else if(x.f.b(d)){w=J.Q(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.R(v,"#")){u=D.b.cc(v,"#/$defs/")
if(u>0){t=D.b.az(v,u)
w.n(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.kA(w.geK(d),this)}},
$S:21}
A.bf7.prototype={
$2(d,e){return!B.Ac.k(0,d)},
$S:528}
A.bf8.prototype={
$2(d,e){var w
if(B.Ac.k(0,d)){w=this.a
w=w!=null&&A.ayh(e,w.h(0,d))}else w=!0
return w},
$S:528}
A.beY.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.af(d);w.t();)u.push(w.gC(w).b)
for(w=J.af(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bPm(u)},
$S:z+59}
A.bf0.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.Q(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.bT(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.iR(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.R(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a5k(r.b,"/"+J.a5Y(s,8))))return!0
return!1},
$S:20}
A.boX.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.bg2.prototype={
$1(d){return this.a.W(0,d)||this.b.$1(d)},
$S:1}
A.bg0.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ad(v,w==null?0:w)},
$S:60}
A.bg1.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ad(v,w==null?0:w)},
$S:60}
A.bU4.prototype={
$1(d){return this.a.d++},
$S:z+13}
A.bU5.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.avi(t,this.b.h(0,w))},
$S:z+22}
A.bhY.prototype={
$1(d){return typeof d=="string"},
$S:20}
A.bi_.prototype={
$1(d){return d.length!==0},
$S:1}
A.bi0.prototype={
$1(d){var w=C.a4(d,"~1","/")
return C.a4(w,"~0","~")},
$S:6}
A.bhX.prototype={
$1(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
$S:6}
A.bi3.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.J(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a5L().b
n=(o.test(p)?C.be(p,j):j)!=null
if(u.b(v)){o=J.dg(v)
if(!o.W(v,q)||o.h(v,q)==null)o.n(v,q,n?[]:C.J(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.be(q,j):j
o.toString
for(m=J.Q(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.n(v,o,n?[]:C.J(t,s))
v=m.h(v,o)}}l=D.c.gam(i)
if(u.b(v)){w=k.c
u=J.cW(v)
if(w==null)u.H(v,l)
else u.n(v,l,w)}else{v.toString
w.a(v)
w=$.a5L()
w=w.b.test(l)?C.be(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.Q(v);t.gD(v)<=w;)t.E(v,j)
t.n(v,w,u)}else{u=J.Q(v)
if(w<u.gD(v))u.n(v,w,j)}}}k.a.bIE(i)},
$S:12}
A.bi4.prototype={
$0(){var w=this.a.a,v=w.m2()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.bi1.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+88}
A.bi2.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dTR.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.dQz.prototype={
$1(d){return typeof d=="string"},
$S:20}
A.dRs.prototype={
$1(d){return typeof d=="string"},
$S:39}
A.bU6.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.A8(A.pP("Surface '"+u.a+"' has been disposed.",B.t4,v,v,v,v,v),v)
w=new C.b0($.bc,x.ny)
w.nl(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+91}
A.bU7.prototype={
$0(){return this.a.ay.m7(this.b)},
$S:0}
A.bU8.prototype={
$0(){return this.a.ch.m7(this.b)},
$S:0}
A.bU9.prototype={
$0(){var w=this.a
w.ay.m()
w.ch.m()},
$S:0}
A.dR0.prototype={
$1(d){return typeof d=="string"},
$S:39}
A.blW.prototype={
$1(d){return d!=null&&!J.E(d,"")},
$S:20}
A.b8L.prototype={
$1(d){return d.ad7(this.a)},
$S:z+14}
A.b8E.prototype={
$1(d){return d.ad7(this.a)},
$S:z+14}
A.b8H.prototype={
$1(d){return d.ad7(this.a)},
$S:z+14}
A.b8F.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.bHu.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cK(d,x.N,x.X)
o.c.push(w)
v=J.Q(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.R(u,"#/")){t=o.a
s=A.dRh(t.a,u)
if(s==null)s=A.dRh(t.b,u)
o.$1(s==null?A.dRh(t.c,u):s)}else{r=A.eZq(u)
if(typeof r=="string")o.$1(A.dRh(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Qv[q])
if(t.b(p))for(s=J.af(p);s.t();)o.$1(s.gC(s))}},
$S:21}
A.dTQ.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ad(w,v):D.m.ad(d.b,e.b)},
$S:z+97}
A.e_Q.prototype={
$2(d,e){return A.dV1(d,A.b7o(e))},
$S:z+15}
A.dZf.prototype={
$2(d,e){return A.dV1(d,A.avh(e))},
$S:z+15}
A.dZg.prototype={
$2(d,e){return A.dV1(d,A.avh(e))},
$S:z+15}
A.dSe.prototype={
$0(){var w=this.a,v=A.dV2(w.a)
if(w.b==null&&v instanceof A.w5&&A.eYK(v.a))return!0
return A.dSd(w.a)},
$S:40}
A.c1E.prototype={
$1(d){return d.c},
$S:z+6}
A.bxX.prototype={
$0(){var w=this
return A.eNJ(w.b,null,A.eq1(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("Zx<1,jp>()")}}
A.bxU.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(it<1,jp>)")}}
A.bxW.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bXR(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bRA(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.L)(o),++t)for(s=q.bib(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.bxV.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.elW(g.b)}catch(n){m=C.a2(n)
if(m instanceof A.ih){w=m
J.b9(f,g.a.Q0(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.al(e);++v){u=J.t(e,v)
t=null
try{s=m.alX(u)
t=s.a
for(k=m.ayH(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a2(n)
if(k instanceof A.ih){q=k
h=t
p=h==null?u:h
o=A.elU(q,p,v)
J.b9(f,m.Q0(o,p))}else throw n}}return f},
$S:z+112}
A.bxK.prototype={
$1(d){var w=d.f.ad(0,B.bS)
return w>=0},
$S(){return this.a.$ti.i("C(it<1,jp>)")}}
A.bxI.prototype={
$1(d){},
$S:36}
A.bxQ.prototype={
$1(d){return typeof d=="string"},
$S:20}
A.bxT.prototype={
$1(d){return typeof d=="string"},
$S:20}
A.bxB.prototype={
$2(d,e){var w=null,v=this.a,u=v.gu_(),t=u.eW(u,new A.bxD(v,d),new A.bxE(v,e,d)),s=this.b.a.c
if(!A.HE(t.f.c,s))throw C.y(A.cQ(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return t},
$S(){return this.a.$ti.i("it<1,jp>(c,c)")}}
A.bxD.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(it<1,jp>)")}}
A.bxE.prototype={
$0(){var w=null,v=this.a,u=v.gu_()
return C.ay(A.cQ(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.e3(u,new A.bxC(v),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
$S:168}
A.bxC.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(it<1,jp>)")}}
A.bxM.prototype={
$0(){return A.eek(this.a)},
$S:z+33}
A.bxN.prototype={
$2(d,e){return this.a.bj(0,d,new A.bxL(e))},
$S:z+34}
A.bxL.prototype={
$0(){return this.a},
$S:z+35}
A.bxH.prototype={
$2(d,e){return this.a.bj(0,d,new A.bxG(e))},
$S:1132}
A.bxG.prototype={
$0(){return this.a},
$S:1133}
A.bxR.prototype={
$0(){return A.f75(this.a)},
$S:1134}
A.bxy.prototype={
$1(d){return J.bT(this.a.am_(this.b.rL(d)))},
$S:1}
A.bxz.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:73}
A.bxA.prototype={
$1(d){return J.E(J.t(d,"id"),this.a.a)},
$S:101}
A.bxx.prototype={
$0(){return this.a.bi6(this.b,this.c)},
$S:0}
A.bxw.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.VG(r)
w=A.b7b(r)
v=!D.kC.jH(t.e,s)
r=t.d
r===$&&C.e()
u=!D.kC.jH(r.cw(),w)
if(v)t.e=C.bP(s,x.N,x.z)
if(u)r.mt(0,w)
if(v)t.f.m7(t)
if(u)t.r.m7(w)},
$S:12}
A.bxO.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.bxP.prototype={
$2(d,e){return this.b.Mn(d,e)},
$S(){return this.a.$ti.i("it<1,jp>(c?,c)")}}
A.bxS.prototype={
$2(d,e){var w=this
return w.a.aQI(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:284}
A.bxF.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bIj(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cQ(v,s,"VALIDATION_FAILED",C.a([A.NQ("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.XV(d,t.r)
if(t.w)u.b_k(t.x)
if(!A.exX(t.y,t.z.a,t.Q))u.cj5(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(it<1,jp>)")}}
A.bfY.prototype={
$1(d){var w=this.a
return w.pT(A.ej5(w,d))},
$S:z+23}
A.bhS.prototype={
$1(d){return d.length!==0},
$S:1}
A.bhT.prototype={
$0(){return""},
$S:42}
A.bhn.prototype={
$1(d){return this.a.qA(d,this.b+1)},
$S:39}
A.bho.prototype={
$1(d){return typeof d=="string"&&D.b.R(d,"@")},
$S:39}
A.bhp.prototype={
$1(d){return this.a.qA(d,this.b+1)},
$S:39}
A.bhK.prototype={
$0(){this.b.aly(this.a.a)
return this.c?B.fl:null},
$S:529}
A.bhL.prototype={
$0(){var w,v,u,t,s=C.J(x.N,x.X)
for(w=this.a,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:281}
A.bhM.prototype={
$0(){var w,v,u,t,s=C.J(x.N,x.X)
for(w=this.a,w=new C.bu(w,C.M(w).i("bu<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:281}
A.bhN.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:346}
A.bhJ.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.bhI.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.R(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.J(x.N,x.z)
for(v=p.d,v=new C.bu(v,C.M(v).i("bu<1,2>")).gT(0);v.t();){t=v.d
u=t.a
s=t.b
w.n(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ad(0,B.bS)>=0&&A.A5(w,B.fl)){p.e.$0()
return p.f?B.fl:null}if(A.A5(w,B.ou)){p.e.$0()
return p.r?B.ou:null}s=p.a
if(s.a!=null&&A.e82(s.b,w)){o=s.a
o.toString
return A.ejn(o,p.f,p.r)}p.e.$0()
r=A.azr(w)
v=u&&v.ad(0,B.bS)>=0
u=p.c
if(v){v=s.d
q=o.ahD(u,w,!0,p.f,s.c,v,new A.bhG(s))}else q=o.aDK(u,w)
if(x._.b(q)){t=o.bUP(q,u.a)
s.a=t
s.b=r
return A.ejn(t,p.f,p.r)}return q},
$S:529}
A.bhG.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+37}
A.bhH.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.e60()
u=v.m2()
v.Wf()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.efC(t)}v=v.y
v===$&&C.e()
r=v}catch(s){v=C.a2(s)
if(v instanceof A.RC){w=v
v=w.a
t=w.b
C.mp(v,t==null?C.pw():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:314}
A.bhQ.prototype={
$1(d){var w=this.a
if(w.e)return
A.Dl(new A.bhP(w,d))},
$S:263}
A.bhP.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.mt(0,this.b)
u=u.b
w=u.m2()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mt(0,v+1)},
$S:12}
A.bhR.prototype={
$1(d){var w=this.b
if(w.e)return
A.Dl(new A.bhO(w))
this.a.Jx(d,this.c)},
$S:36}
A.bhO.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.m2()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.mt(0,v+1)},
$S:12}
A.bhl.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.bhj.prototype={
$1(d){A.Dl(new A.bhi(this.a,this.b,this.c,d))},
$S:263}
A.bhi.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b3U(u.c,t)
t.c.mt(0,A.azr(u.d))
t=t.d
w=t.m2()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.e()
t.mt(0,v+1)},
$S:12}
A.bhk.prototype={
$1(d){var w,v=this
if(d instanceof A.pO&&d.f===B.t4){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Dl(new A.bhh(v.b,v.c))
v.a.Jx(d,v.d.a)},
$S:36}
A.bhh.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.m2()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.mt(0,u+1)},
$S:12}
A.bhm.prototype={
$1(d){return J.a0(d)},
$S:26}
A.bhq.prototype={
$2(d,e){return new C.b2(d,A.azr(e),x.d7)},
$S:1138}
A.bhr.prototype={
$2(d,e){return new C.b2(d,A.azr(e),x.d7)},
$S:1139}
A.bhV.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.A5(v,B.ou)
return new C.aXY(u,u?null:A.dVe(v))},
$S:1140}
A.bhs.prototype={
$1(d){return d===B.fl?null:d},
$S:166}
A.bhu.prototype={
$1(d){var w,v,u,t,s,r=C.J(x.N,x.z)
for(w=J.Q(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.R(v[t],"@@")?D.b.az(v[t],1):v[t]
r.n(0,s,w.h(d,t))}return r},
$S:1141}
A.bhF.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.A5(e,B.fl))this.c.b=!0},
$S:1142}
A.bhB.prototype={
$1(d){return C.mp(this.a,this.b)},
$S:1143}
A.bhC.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:21}
A.bhD.prototype={
$2(d,e){this.a.b=!0
C.mp(d,e)},
$S:181}
A.bhE.prototype={
$1(d){return this.a},
$S:1144}
A.bhv.prototype={
$1(d){this.a.push(d)
return this.b&&A.A5(d,B.fl)},
$S:20}
A.bhx.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mO(w,w,v+" is invalid: "+C.n(e instanceof A.ih?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fl:w},
$S:1145}
A.bhy.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bQe(s.b[d],s.c,s.d)}catch(u){w=C.a2(u)
v=C.ak(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.cO(new A.bhz(),new A.bhA(s.e,d),x.X)},
$S:530}
A.bhz.prototype={
$1(d){return d},
$S:166}
A.bhA.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1147}
A.bhw.prototype={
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
$S:1148}
A.bhU.prototype={
$1(d){var w
if(d==null)return null
w=C.c9(this.a,x.N,x.z)
w.n(0,"event",d)
return w},
$S:1149}
A.bht.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ad(0,B.bS)>=0&&J.iR(d,A.ewB())){r.b.$0()
return null}q=r.c
w=C.J(x.N,x.X)
for(v=r.d,u=J.Q(d),t=0;t<v.length;++t)w.n(0,v[t],u.h(d,t))
q.n(0,"context",w)
if(r.e){s=u.gam(d)
if(s!=null&&typeof s!="string")return null
q.n(0,"userMessage",s)}return q},
$S:1150}
A.dQH.prototype={
$1(d){return A.A5(d,this.a)},
$S:39}
A.dQI.prototype={
$1(d){return A.A5(d,this.a)},
$S:39}
A.dZV.prototype={
$3(d,e,f){return A.e7H(this.a.rL(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.dZW.prototype={
$1(d){return A.WS(this.a.rL(d))},
$S:z+16}
A.beT.prototype={
$3(d,e,f){return A.e7H(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.beU.prototype={
$1(d){return A.aLz(d)},
$S:277}
A.beS.prototype={
$1(d){var w
if(x.f.b(d)){w=J.Q(d)
w=J.E(w.h(d,"type"),"object")&&!w.W(d,"properties")&&!w.W(d,"required")}else w=!1
return w},
$S:20}
A.bpi.prototype={
$0(){var w,v,u,t=this.a
t.aD4()
w=t.a.b.e
v=t.c
v===$&&C.e()
u=t.aLw(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.e()
t.mt(0,x.P.a(u))}},
$S:12}
A.bpM.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:21}
A.bpA.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.ee0(d)
else w=u.e?A.eZm(d):d
v=A.dUy(w)
u=this.c
return u==null?new A.m0(v):new A.a1O(u,v)},
$S:z+40}
A.bpl.prototype={
$1(d){this.a.anv(this.b,this.c.$1(d))},
$S:21}
A.bpm.prototype={
b_N(d){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.Q(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.Wk(r)?5:6
break
case 5:w=7
return C.b(s.T4(C.bP(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bQl(q.c.b_r(),m,new A.bpu(n))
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
case 12:n=C.bP(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.Vp(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pT(A.DD("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.k(u,v)}})
return C.l($async$$1,v)},
$1(d){return this.b_N(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bpu.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bpn.prototype={
$1(d){return typeof d=="string"},
$S:39}
A.bpv.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.du(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a8B(r.a,r.b,r.AM(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.Q(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iw(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.oh(r,p.AM(D.m.q(u)),u)
return v},
$S:z+42}
A.bpo.prototype={
$1(d){this.a.anv(this.b,this.c.$1(d))},
$S:21}
A.bpp.prototype={
$1(d){return new A.oh(J.a0(d),this.a.a.c.x,null)},
$S:z+43}
A.bpj.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.L)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aO(w,new A.bpk()))},
$S:1152}
A.bpk.prototype={
$1(d){return d==null},
$S:z+44}
A.bpx.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.t:D.c.e0(w,0,v-1)
A.Dl(new A.bpz(this.a,this.c,u))},
$S:0}
A.bpz.prototype={
$0(){this.b.$1(new A.bpy(this.a,this.c))},
$S:12}
A.bpy.prototype={
$2(d,e){var w=C.I(this.b,x.N)
w.push(d)
return this.a.anv(w,e)},
$S:153}
A.bpq.prototype={
$1(d){return typeof d!="string"},
$S:39}
A.bpw.prototype={
$1(d){return d.a?null:A.eTG(d.b,this.a,this.b)},
$S:z+45}
A.bpr.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:21}
A.bps.prototype={
$2(d,e){this.a.n(0,d,e)
return e},
$S:153}
A.bpt.prototype={
$1(d){var w=this,v=C.I(w.c,x.N)
v.push(D.m.q(d.a))
return w.a.aLw(d.b,w.b,v,w.d)},
$S:1153}
A.bpC.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:101}
A.bpD.prototype={
$1(d){this.a.d===$&&C.e()
return A.qR(this.b,"/$defs/"+d)},
$S:1}
A.bpE.prototype={
$1(d){var w=this.a
if(!w.IF(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.exc())}else w=!1
return w},
$S:101}
A.bpF.prototype={
$1(d){this.a.d===$&&C.e()
return A.qR(this.b,"/$defs/"+d)},
$S:1}
A.bpG.prototype={
$1(d){return this.a.IF(d,this.b)},
$S:101}
A.bpH.prototype={
$1(d){var w=this.a
if(!w.IF(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),new A.bpB())}else w=!1
return w},
$S:101}
A.bpB.prototype={
$1(d){return J.E(J.t(d,"type"),"boolean")},
$S:101}
A.bpI.prototype={
$1(d){var w=this.a
if(!w.IF(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.f7S())}else w=!1
return w},
$S:101}
A.bpJ.prototype={
$1(d){var w=this.a
if(!w.IF(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.f7T())}else w=!1
return w},
$S:101}
A.bpK.prototype={
$1(d){var w=this.a
if(!w.IF(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.exc())}else w=!1
return w},
$S:101}
A.bpL.prototype={
$1(d){return J.E(J.t(d,"type"),"object")},
$S:101}
A.bph.prototype={
$1(d){return this.a.a5b(d,this.b,this.c).e},
$S:20}
A.bpg.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cK(d,x.N,x.X)
v=r.a
v.d===$&&C.e()
u=x.d
if(A.qR(C.a([w],u),"/$defs/DataBinding")||A.qR(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bXK(w)
if(t!=null){D.c.au(t,r)
return}s=v.bQz(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:21}
A.dUz.prototype={
$2(d,e){return new C.b2(d,A.dUy(e),x.eB)},
$S:1154}
A.dUA.prototype={
$2(d,e){return new C.b2(d,A.dUy(e),x.kF)},
$S:1155}
A.dSv.prototype={
$1(d){var w=J.fV(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:39}
A.bAe.prototype={
$1(d){var w=this.a
w.a58(new A.bzY(w,d))},
$S:z+13}
A.bzY.prototype={
$0(){return this.a.bJ5(this.b)},
$S:0}
A.bAf.prototype={
$1(d){var w=this.a
w.a58(new A.bzX(w,d))},
$S:2}
A.bzX.prototype={
$0(){return this.a.bJ6(this.b)},
$S:0}
A.bAg.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.afS()},
$S:0}
A.bAc.prototype={
$0(){return C.ar(x.N)},
$S:527}
A.bAd.prototype={
$1(d){return d.Q||!this.a.d.W(0,d)},
$S(){return this.a.$ti.i("C(jq<1>)")}}
A.bAh.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.e()
t.v_(0)
t=u.z
t===$&&C.e()
t.v_(0)
u.Q=null
u.c.mt(0,null)
t=u.d
t=C.I(new C.bn(t,C.M(t).i("bn<1>")),u.$ti.i("jq<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.L)(t),++v)u.PU(t[v])
u.w.a9(0)
u.x.a9(0)
u.r.a9(0)
u.cx.a9(0)
u.cy.a9(0)
u.db.a9(0)
u.ax=!1},
$S:12}
A.bAa.prototype={
$2(d,e){return d.a===this.a},
$S:1156}
A.bA0.prototype={
$0(){return C.ar(this.a.$ti.i("jq<1>"))},
$S(){return this.a.$ti.i("cv<jq<1>>()")}}
A.bA1.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m2()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:286}
A.bA2.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m2()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:286}
A.bA3.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m2()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:286}
A.bA4.prototype={
$1(d){var w=this.a
w.a58(new A.bA_(w,this.b))},
$S:243}
A.bA_.prototype={
$0(){return this.a.a3t(this.b)},
$S:0}
A.bAb.prototype={
$0(){return C.ar(this.a.$ti.i("jq<1>"))},
$S(){return this.a.$ti.i("cv<jq<1>>()")}}
A.bzU.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jq<1>)")}}
A.bzV.prototype={
$0(){return C.ar(this.a.$ti.i("jq<1>"))},
$S(){return this.a.$ti.i("cv<jq<1>>()")}}
A.bzW.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jq<1>)")}}
A.bzZ.prototype={
$3(d,e,f){var w,v=this,u=new C.W(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.n(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d6([v.b.a,new C.aK(d.a,t,d.c),e,f])
if(v.c.W(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1158}
A.bA7.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.ix(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bA9.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.W(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.n(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d6([i,new C.aK(d.a,r,d.c),e,f])
v=null
try{v=l.b.boh(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.M(i),p=new C.bu(i,r.i("bu<1,2>")).gT(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.ahc(u.b,!1)}for(i=new C.bn(i,r.i("bn<1>")).aVd(0,C.a([w],x.mg)),i=new C.Y4(J.af(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.n(0,t,s)
p.kh(o.a0w(s))}}p.kh(l.f)
throw q}if(v!=null){if(j.z.W(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.n(0,m,(i==null?0:i)+1)}l.e.n(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("jq<1>?(+(c,p?,c?),c,c{index:p?})")}}
A.bA8.prototype={
$1(d){return d.f!==B.o3&&d.b===this.b},
$S(){return this.a.$ti.i("C(jq<1>)")}}
A.bA6.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.oh){if(this.a.cy.E(0,e))$.eE7().cz(D.iU,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.af(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.oh?e:v)}else if(x.f.b(d))for(w=J.dr(d),w=w.gT(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.bl(t.a)
r=$.eEF()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.R.bn(s,null)+"]"
this.$2(t.b,e+q)}},
$S:284}
A.bA5.prototype={
$1(d){return d.f===B.Hi&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(jq<1>)")}}
A.dR4.prototype={
$1(d){var w=B.d1C.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dUD.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.al(w),u=v?J.t(w,d):null,t=A.edt(u,J.t(this.c,d))
if(!v||!A.e4T(t,u))this.a.a=!1
return t},
$S:530}
A.dV5.prototype={
$1(d){return C.aU(d.a,A.edF(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1159}
A.bKk.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.e1h(d))if(w.a==null)w.a=d},
$S:z+47}
A.bKp.prototype={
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
if(s!=null)A.evU(s,d,f)},
$S:z+48}
A.bKm.prototype={
$0(){return this.a.a},
$S:z+17}
A.bKl.prototype={
$0(){return this.a.b},
$S:z+17}
A.bKn.prototype={
$1(d){return A.aLz(d)},
$S:277}
A.bKo.prototype={
$0(){return this.a.a},
$S:z+17}
A.bKh.prototype={
$3(d,e,f){return A.e7H(this.a.rL(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.bKi.prototype={
$1(d){var w=this.a
if(d===w.a)return A.WS(w)
return A.WS(this.b.rL(d))},
$S:z+16}
A.bKj.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.WS(v)
throw C.y(A.awk("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.e4o.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.dZi.prototype={
$2(d,e){var w=this,v=A.et2(d,w.a,w.b,new A.dZj(w.c),new A.dZk(w.e),e,w.d,w.f)
if(v instanceof A.mg)throw C.y(v)},
$S:1160}
A.dZj.prototype={
$1(d){return this.a.h(0,d)},
$S:73}
A.dZk.prototype={
$1(d){return this.a.h(0,d)},
$S:73}
A.dV_.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.e_8.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.awm("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.by(0),B.aO,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.af(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eMh(w,!0,x.N)
p.push(s)
throw C.y(A.DC("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aO,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:531}
A.dQk.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.W(0,d))return
w=j.b
v=C.a([new C.a3L([d,0,J.kB(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gam(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.awm(h+u,i,g,D.t,B.aO,i,i,i))
v[l-1]=new C.a3L([s[0],q-1,r,p])
v.push(new C.a3L([n,0,J.kB(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.awm(h+u,i,g,D.t,B.aO,i,i,i))
p+=k}if(!o){f.n(0,s[0],p)
v.pop()}}},
$S:2}
A.dZl.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.awm("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.t,B.aO,m,m,m))
if(x.j.b(d)){for(w=J.Q(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dr(d),w=w.gT(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.Q(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.W(d,"version")
else w=!1
if(w){w=J.Q(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.eh4()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cQ(q,m,j,C.a([A.NQ("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gc3(s),w=w.gT(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.E(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.W(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.eh4()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cQ(k+o+"'",m,j,B.aO,m,m,m))
for(w=v.gc3(d),w=w.gT(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1162}
A.bBW.prototype={
$1(d){return A.aLz(d)},
$S:277}
A.bBY.prototype={
$1(d){var w=C.a4(d,"~","~0")
return"/"+C.a4(w,"/","~1")},
$S:6}
A.bC0.prototype={
$1(d){return A.aLz(d)},
$S:277}
A.bBX.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.Q(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fs(J.ig(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Qv[t])
if(u.b(s))J.kA(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.R(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a5Y(q,8)))},
$S:21}
A.bC1.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cK(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.R(t,"#/$defs/")){s=D.b.az(t,8)
if(h.a.E(0,s)&&h.b.W(0,s)){r=h.b
r.n(0,s,h.$1(r.h(0,s)))}}r=C.J(w,v)
for(q=u.gc3(u),q=q.gT(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.af(p.a(n))
while(n.t()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.J(w,v)
n=n.b
n.toString
n=J.dr(g.a(n))
n=n.gT(n)
while(n.t()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.n(0,C.bl(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.af(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.n(0,m,n)}return r},
$S:166}
A.bC_.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gad2(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cK(r,x.N,x.X)
if(t.e)w=B.d1R
else w=A.eNV(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.c9(s,t,r)
r=C.J(t,r)
if(q!=null)r.v(0,q)
r.n(0,u,w)
v.n(0,"$defs",r)
return v},
$S:281}
A.c2O.prototype={
$1(d){return this.a.Nq()},
$S:z+50}
A.ciV.prototype={
$1(d){var w=this.a,v=w.e,u=C.a5(v).i("ab<1,+(p,C)>")
v=C.I(new C.ab(v,A.exF(),u),u.i("at.E"))
if(!C.fF(v,w.f))w.Nq()},
$S:287}
A.ciX.prototype={
$1(d){return d.a>0},
$S:1164}
A.ciW.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.W(u,t):new C.W(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.ciY(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.F
l=w.d
w=w.e
if(w===D.as&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eKO(k,w,v,h,l,t,8,h,h,D.j)},
$S:134}
A.ciY.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.O:D.ar
s=r.c&&v===0?r.f:1/0
return new C.hr(new C.bU(v,t,new C.b7(new C.aE(0,s,0,1/0),r.r[d],q),q),new A.acj(u.a))},
$S:1166}
A.e5w.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.f02(v)
if(d.h(0,1)==null)v=w
else{v=$.eDg()
v=v+w+v}return v},
$S:14}
A.e5x.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dTx.prototype={
$1(d){return C.n(d.b[1])+$.eDa()},
$S:14}
A.dTy.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dTz.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dUC.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.ak
else w=w?q:v.w
t=p.b>0?D.bF:q
s=p.a>0?D.tk:q
p=p.d
r=p?"monospace":q
return C.ae(q,q,q,q,s,q,q,q,r,p?B.cet:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1167}
A.dUB.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bE(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dSg.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.fg(w.charCodeAt(0)+57344)},
$S:14}
A.dR5.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.px(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dXl.prototype={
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
$S:1168}
A.dXk.prototype={
$1(d){var w=null
return d==null?w:C.ae(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1169}
A.dXj.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1170}
A.cx1.prototype={
$1(d){var w=this.a
w.aOj()
w.Nq()},
$S:287}
A.cx0.prototype={
$1(d){return this.a.Nq()},
$S:21}
A.dPG.prototype={
$2(d,e){return A.eYM(d,e,this.a.c)},
$S:z+51}
A.c99.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sfd(v.f.$4(u.e,w,s.a.d,new A.c98(w)))
t.a=!1}else s.Nq()},
$S:12}
A.c98.prototype={
$1(d){return A.e9D(d,null,this.a.c)},
$S:z+52}
A.e1V.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bQe.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bQd())},
$S:4}
A.bQd.prototype={
$0(){},
$S:0}
A.bQf.prototype={
$0(){},
$S:0}
A.bic.prototype={
$0(){var w,v=this.a,u=$.efX(),t=v.ad(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.e6H()
w=u.a3(0,t).ad(0,$.eDz())
if(w===0){if(t.c===0)C.ay(B.L0)
v=new A.q2(u.aD5(t),v.b-1)}else break}return v},
$S:z+53}
A.dCr.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.gic()===B.iW)w.ty()
else if(w.gic()===D.fV)w.Jn(D.fV)},
$S:4}
A.dC6.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iG(q,0)
r=r.ch
w=r.length===0?null:D.c.gam(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.V("\\s+",!0,!1,!1,!1)
r[q-1]=new F.l6(p,D.b.p(C.a4(u+" "+v,t," ")),w.c)}else r.push(new F.l6(p.a,v,s.c))},
$S:0}
A.dBu.prototype={
$2(d,e){return D.m.ad(e.d,d.d)},
$S:z+56}
A.dBv.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dC1.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dC2.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dC3.prototype={
$0(){},
$S:0}
A.dC4.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dC0.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a9(w.ay)
D.c.a9(w.ch)
w.f=null
w.d=D.fV},
$S:0}
A.dAU.prototype={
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
u.d=D.fV},
$S:0}
A.dBD.prototype={
$0(){var w=this.a,v=w.CW,u=C.a5(v).i("X<1>")
v=C.I(new C.X(v,new A.dBC(this.b),u),u.i("N.E"))
return w.CW=v},
$S:0}
A.dBC.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dBE.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dBZ.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bII()},
$S:0}
A.dC_.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aF(C.hZ(t.d,0),0,!1),q=C.r(12)
s=t.a===s?D.o.j(0.16):D.K
w=C.d(t.b,v,1,D.y,v,v,C.ae(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.iy(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dBX(u,this.b,t),!1,v,v,new C.bk(q,D.A),v,v,C.d(D.b.aV(D.m.q(C.dK(r)),2,"0")+"/"+D.b.aV(D.m.q(C.d5(r)),2,"0")+"/"+C.d9(r),v,v,v,v,v,B.axo,v,v,v),s,w,C.bd(v,v,v,v,B.bA5,v,v,new A.dBY(u,t),v,v,v,"Excluir conversa",v),v)},
$S:210}
A.dBY.prototype={
$0(){return this.a.Qa(this.b)},
$S:0}
A.dBX.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bdY(this.c)},
$S:0}
A.dB_.prototype={
$4(d,e,f,g){var w=x.eR
return C.hj(g,new C.aZ(C.ds(D.aw,e,null),new C.aN(D.zQ,D.G,w),w.i("aZ<br.T>")),null,!0)},
$S:110}
A.dAZ.prototype={
$3(d,e,f){var w=null
return new C.bM(D.a2,w,w,C.b4(!1,D.H,!0,w,this.a.aIs(new A.dAY(d)),D.h,D.K,0,w,w,w,w,w,D.T),w)},
$C:"$3",
$R:3,
$S:291}
A.dAY.prototype={
$0(){return C.ag(this.a,!1).cj()},
$S:0}
A.dBL.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dx==null)return
w=v.ax
w.sB(0,w.a-1)
if(w.a<=0)v.a12(!0)},
$S:45}
A.dBy.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dB8.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dBA.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dBB.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dB0.prototype={
$1(d){return d.b===D.u0},
$S:533}
A.dB1.prototype={
$0(){return J.eE(this.a)},
$S:534}
A.dB2.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dB3.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.eeO(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dB4.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.tE?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dCm.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a9(w.ay)},
$S:0}
A.dCn.prototype={
$0(){return this.a.r=null},
$S:0}
A.dBz.prototype={
$0(){return this.a.e=E.Av},
$S:0}
A.dC5.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wn},
$S:0}
A.dBO.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dBP.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dBQ.prototype={
$0(){var w=this.a
w.f=null
D.c.a9(w.ay)
w.x=!0
w.e=E.of},
$S:0}
A.dBS.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dBM(v,d))
if(d===E.tf){w=v.at
if(w!=null)w.V(0)
w=v.p2
if(w!=null)w.V(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dBM.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dBT.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a4n(d)},
$S:z+61}
A.dBR.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dBN(w,d))},
$S:2}
A.dBN.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dBU.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dBV.prototype={
$0(){var w=this.a,v=C.V("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.eeO(this.c===B.iW):u
w.e=E.wn},
$S:0}
A.dBW.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dBK.prototype={
$1(d){return this.a.Ck()},
$S:45}
A.dB5.prototype={
$1(d){var w=this.a
return new A.Ux(w.fr,w.fx,A.eyv(),w.a.y,null)},
$S:z+62}
A.dB6.prototype={
$0(){var w,v=this.a
v.d=B.rT
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dAX.prototype={
$1(d){var w=null,v=C.ad(d,D.bz,x.l).w
return C.w(w,C.x(C.a([C.w(w,B.bwM,D.h,w,w,new C.u(D.o.j(0.15),w,C.ai(D.o.j(0.3),1),w,w,w,D.ac),w,48,w,w,w,w,w,48),D.a8,B.ekN,D.ai,B.etV,D.bx,new C.aa(1/0,48,C.cF(B.ejE,w,new A.dAV(this.a,d),C.c7(D.o,w,w,w,w,D.f,w,w,w,w,new C.bk(C.r(999),D.A),w,w,Ax.IV)),w),C.dC(B.ekj,w,w,w,new A.dAW(d),w,w)],x.p),D.i,w,D.d,D.F,0,D.j),D.h,w,w,B.aKa,w,w,w,w,new C.P(20,20,20,20+v.r.d),w,w,w)},
$S:292}
A.dAV.prototype={
$0(){C.ag(this.b,!1).aK(null)
this.a.a.d.$0()},
$S:0}
A.dAW.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.dB7.prototype={
$1(d){return new A.a2N(this.a.ch,null)},
$S:z+63}
A.dCq.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.eyr()
else if(w.f===y.V)v.gw7().FS().b1(new A.dCp(w),x.iV)},
$S:68}
A.dCp.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dCo(w))}},
$S:137}
A.dCo.prototype={
$0(){return this.a.f=null},
$S:0}
A.dCb.prototype={
$3(d,e,f){return B.b_u},
$S:75}
A.dCc.prototype={
$0(){var w=this.a
w.ys()
w.a.c.$0()},
$S:0}
A.dCd.prototype={
$0(){C.wu()
this.a.a4o(B.iW)},
$S:0}
A.dCf.prototype={
$3(d,e,f){return B.bzm},
$S:132}
A.dCe.prototype={
$0(){C.wu()
this.a.a4o(D.fV)},
$S:0}
A.dCg.prototype={
$0(){H.q7()
this.a.GV()},
$S:0}
A.dBI.prototype={
$1(d){return this.a.bWK(d,this.b)},
$S:62}
A.dBG.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:535}
A.dBH.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.k.K(v.ok*d.d,1,u)
v.k3=w
this.b.b3R(w).bQ(new A.dBF())},
$S:536}
A.dBF.prototype={
$1(d){},
$S:13}
A.dBJ.prototype={
$3(d,e,f){return D.ba},
$S:66}
A.dCi.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dCj.prototype={
$1(d){},
$S:13}
A.dCk.prototype={
$1(d){},
$S:13}
A.dCl.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dCh(w))
w.Ck()},
$S:0}
A.dCh.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dBm.prototype={
$0(){return this.a.aCG()},
$S:0}
A.dBn.prototype={
$0(){return this.a.aCG()},
$S:0}
A.dBo.prototype={
$0(){var w,v,u
H.q7()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gam(v).b
else{v=w.fy
u=v==null?"":v}A.f3w(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dBp.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.q7()
w=2
return C.b(A.edH("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dBl(t))}return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.dBl.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dBq.prototype={
$0(){H.q7()
this.a.GV()},
$S:0}
A.dBr.prototype={
$0(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.q7()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.bd8:D.a2S
w=7
return C.b(q.YT(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dBj(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dBk(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$0,v)},
$S:3}
A.dBj.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dBk.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dBs.prototype={
$0(){H.q7()
this.a.axw()},
$S:0}
A.dBt.prototype={
$3(d,e,f){var w=null
return C.d(""+D.m.ag(e,60)+":"+D.b.aV(D.m.q(D.m.a3(e,60)),2,"0"),w,w,w,w,w,A4.mW,w,w,w)},
$S:273}
A.dBx.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ad(d,D.Y,x.l).w.a.b-430),m=this.a
switch(m.gic().a){case 1:o=m.bnE(d)
break
case 2:o=m.bnF(d,o)
break
case 3:o=C.ad(d,D.Y,x.l).w.a.a>=640
w=o?20:16
v=G.hb.j(0.9)
u=C.r(24)
t=C.ai(K.jo,1)
s=D.o.j(0.2)
r=C.r(8)
r=C.w(p,B.bvJ,D.h,p,p,new C.u(s,p,C.ai(D.o.j(0.3),1),r,p,p,D.l),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.G(C.a([r,D.N,C.a1(C.x(C.a([C.d(s.b+" ("+s.c+")",p,1,D.y,p,p,B.e6l,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A6.B3,p,p,p)],q),D.n,p,D.d,D.e,0,D.j),1),C.dC(B.ejP,p,p,p,m.gaxt(),p,C.i2(p,p,K.jo.j(0.8),p,p,p,p,p,p,p,p,D.ca,p,p,p,D.j_,p,D.fr,p,new C.bk(C.r(8),new C.av(D.xZ.j(0.6),1,D.B,-1)),p,p,p,D.f5,p,p))],q),D.i,p,D.d,D.e,0,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.a0l,new C.b7(B.aJS,C.dp(C.d(r,p,p,p,p,p,C.ae(p,p,D.f0,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.E,p,p,p,p,!1,D.C),p)],q)
o=m.e
if(o===E.l1||o===E.j3)D.c.v(s,C.a([B.a0l,C.G(C.a([V.Pt,D.N,C.a1(C.d(o===E.j3?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,Ae.wy,p,p,p),1),B.fvh],q),D.i,p,D.d,D.e,0,p)],q))
o=new C.b7(T.n9,C.w(p,C.x(s,D.n,p,D.d,D.F,0,D.j),D.h,p,p,new C.u(v,p,t,u,B.cnM,p,D.l),p,p,p,p,new C.P(w,w,w,w),p,p,p),p)
break
case 0:o=D.ba
break
default:o=p}return C.dp(new C.b7(new C.aE(0,1/0,n,1/0),C.aO(o,p,p,p),p),p,D.E,p,D.ci,p,p,!1,D.C)},
$S:192}
A.dBw.prototype={
$0(){return this.a.a4o(B.iW)},
$S:0}
A.dBc.prototype={
$0(){var w=this.a
return w.Jn(w.gic())},
$S:0}
A.dBd.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gw7().FS(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dBb(s))
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:3}
A.dBb.prototype={
$0(){return this.a.f=null},
$S:0}
A.dBe.prototype={
$0(){var w=this.a
w.a1D()
w.ty()},
$S:0}
A.dBf.prototype={
$0(){return this.a.a4o(D.fV)},
$S:0}
A.dBg.prototype={
$3(d,e,f){var w=null,v=D.b.p(e.a).length===0,u=D.o.j(v?0.4:1)
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,B.dXb,D.b8,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dBa(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.b8,w,w,D.T)},
$S:1180}
A.dBa.prototype={
$0(){var w=this.a
return w.al3(w.db.a.a)},
$S:0}
A.dBi.prototype={
$2(d,e){return D.N},
$S:11}
A.dBh.prototype={
$2(d,e){var w=null,v=G.hb.j(0.9),u=this.b
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,new C.B(D.fe,C.G(C.a([B.bwe,D.aY,C.d(u[e],w,w,w,w,w,U.ol,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dB9(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lC(L.n8),w,w,D.T)},
$S:74}
A.dB9.prototype={
$0(){return this.a.al3(this.b[this.c])},
$S:0}
A.dC8.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.q7()
w.l(new A.dC7(w,v))},
$S:0}
A.dC7.prototype={
$0(){return this.a.w=this.b.aRy()},
$S:0}
A.dC9.prototype={
$0(){C.wu()
this.a.ys()},
$S:0}
A.dCa.prototype={
$0(){H.q7()
var w=this.a
w.Jn(w.gic())},
$S:0}
A.cxj.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aY)
r=u.a.c?4:6
q=w[t]
p=u.gtz().x
p===$&&C.e()
o=new C.ao(999,999)
s.push(C.w(n,n,D.h,n,n,new C.u(D.o,n,n,new C.aC(o,o,o,o),n,n,D.l),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.G(l,D.i,n,D.d,D.F,0,n)},
$S:209}
A.cOo.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cOp.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cOr.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aO(d.f,new A.cOq(w))},
$S:1183}
A.cOq.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cOw.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.cOx.prototype={
$1(d){return this.a.l(new A.cOv())},
$S:2}
A.cOv.prototype={
$0(){},
$S:0}
A.cOy.prototype={
$0(){C.uX()
var w=this.a
w.l(new A.cOu(w,this.b))
w.D6()},
$S:0}
A.cOu.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cOz.prototype={
$1(d){var w=this.a
w.l(new A.cOt())
w.D6()},
$S:2}
A.cOt.prototype={
$0(){},
$S:0}
A.cOA.prototype={
$0(){C.uX()
var w=this.a
w.l(new A.cOs(w,this.b))
w.D6()},
$S:0}
A.cOs.prototype={
$0(){var w=this.b
this.a.gSu().sd9(0,w)
return w},
$S:0}
A.cOB.prototype={
$0(){var w,v,u
C.wu()
w=this.a
v=w.gCK()
u=D.b.p(w.gSu().a.a)
w=w.r
if(w.length===0)w=null
C.ag(this.b,!1).aK(new A.aIt(v,u,w))},
$S:0}
A.coV.prototype={
$1(d){return D.b.aV(D.m.q(d),2,"0")},
$S:33}
A.coW.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.coY.prototype={
$2(d,e){return D.z},
$S:11}
A.coX.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.eE:D.o.j(0.1),s=C.r(16),r=u?"Professor":"Voc\xea",q=new C.aF(C.hZ(v.c,0),0,!1)
return C.w(w,C.x(C.a([C.d((r+" \xb7 "+(D.b.aV(D.m.q(C.jU(q)),2,"0")+":"+D.b.aV(D.m.q(C.lx(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e1W,w,w,w),D.aa,new X.jI(C.d(v.b,w,w,w,w,w,B.ecz,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new C.u(t,w,w,s,w,w,D.l),w,w,w,w,Ad.ef,w,w,w)},
$S:120}
A.coZ.prototype={
$0(){var w=this.a
return w.Pr(this.b,A.faH(w.c),w.gaIH()+".pdf","application/pdf")},
$S:0}
A.cp_.prototype={
$0(){var w=this.a
return w.Pr(this.b,new Uint8Array(C.jg(D.cU.bL(A.exU(w.c)))),w.gaIH()+".txt","text/plain")},
$S:0}
A.cp0.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.q7()
w=2
return C.b(C.oi(new C.mY(A.exU(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a0(x.aU).f.aQ(B.dYW)
return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
A.e2n.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.J(x.N,x.X)
w.n(0,"id",d)
w.n(0,"component","Card")
w.n(0,"child",d+"Coluna")
w.n(0,"_titulo",e)
w.n(0,"_texto",f)
if(g!=null)w.n(0,"_acao",g)
if(h!=null)w.n(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1184}
A.cCJ.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cCI(w,d))},
$S:z+66}
A.cCI.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cS(w,new A.cCG(v))
w.push(v)},
$S:0}
A.cCG.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cCK.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cCH(w,d))},
$S:2}
A.cCH.prototype={
$0(){return D.c.cS(this.a.r,new A.cCF(this.b))},
$S:0}
A.cCF.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cCv.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cCu.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cCy.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cCz.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return As.o9(C.a([C.dC(AL.on,w,w,w,new A.cCw(d),w,w),C.cF(B.eup,w,new A.cCx(d),w)],x.p),w,v,w,w,B.euy)},
$S:z+68}
A.cCw.prototype={
$0(){C.ag(this.a,!1).aK(!1)
return null},
$S:0}
A.cCx.prototype={
$0(){C.ag(this.a,!1).aK(!0)
return null},
$S:0}
A.cCA.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cCB.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a5(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cCC.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cCD.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cCE.prototype={
$0(){return C.dt(this.a)},
$S:0}
A.dVK.prototype={
$1(d){return C.rb(D.v,new A.acE(this.a,this.b,null),0.92,null)},
$S:270}
A.e2R.prototype={
$1(d){var w=new C.aF(C.hZ(d,0),0,!1)
return D.b.aV(D.m.q(C.jU(w)),2,"0")+":"+D.b.aV(D.m.q(C.lx(w)),2,"0")},
$S:33}
A.e2Q.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.e3I.prototype={
$1(d){return D.b.aV(D.m.q(d),2,"0")},
$S:33}
A.e3L.prototype={
$1(d){var w=new C.aF(C.hZ(d,0),0,!1),v=this.a
return C.n(v.$1(C.jU(w)))+":"+C.n(v.$1(C.lx(w)))},
$S:33}
A.e3J.prototype={
$1(d){var w=C.a4(d,"\\","\\\\")
w=C.a4(w,"(","\\(")
w=C.a4(w,")","\\)")
w=C.a4(w,"\xb7","-")
w=C.a4(w,"\u2014","-")
w=C.a4(w,"\u2013","-")
w=C.a4(w,"\u2026","...")
w=C.a4(w,"\u201c",'"')
w=C.a4(w,"\u201d",'"')
w=C.a4(w,"\u2018","'")
return C.a4(w,"\u2019","'")},
$S:6}
A.e3P.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.L)(w),++u){for(t=D.b.dw(w[u],C.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.az(r,e)}}m.push(r)}return m},
$S:537}
A.e3N.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.e3M.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gam(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1187}
A.e3O.prototype={
$1(d){return this.a.push(D.fy.bL(d))},
$S:2}
A.e3K.prototype={
$1(d){return this.a.E(0,D.fy.bL(d))},
$S:2}
A.bpc.prototype={
$1(d){return d instanceof A.vx&&d.a!==!0},
$S:z+70}
A.bpd.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bpe.prototype={
$1(d){return d.c},
$S:z+72}
A.bcm.prototype={
$0(){var w=0,v=C.m(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.J(q,q)
o=t.a
if(o==null)o=t.b.Yn(x.r)
q=t.b
q.Yn(x.kL)
p.n(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gahT().B4(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.Yp(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.n(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaWC()
if(r)p.n(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.eet(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:491}
A.bgw.prototype={
$1(d){return d.aJ()},
$S:z+73}
A.e3B.prototype={
$0(){var w=this.a
C.n(w)
return new A.SX(w,!1,null)},
$S:z+74}
A.biv.prototype={
$1(d){return d.aJ()},
$S:z+114}
A.bn_.prototype={
$0(){var w=this.a,v=new A.IY(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.cgz(v,new A.bmZ(),x.r)
return v},
$S:z+77}
A.bmZ.prototype={
$1(d){return d.a1N()},
$S:z+78}
A.byd.prototype={
$0(){return new A.a4F(this.a.a.a)},
$S:z+79}
A.byc.prototype={
$1(d){var w,v=$.e9u.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bh(J.t(w,"token")))}},
$S:48}
A.bye.prototype={
$0(){return A.eMT(this.a)},
$S:z+80}
A.bmR.prototype={
$1(d){var w=0,v=C.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.adg(),$async$$1)
case 7:q=f
n=A.efQ(null,q)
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
u=A.efQ(p,null)
w=1
break}else{o=n
n=A.efQ(new C.i1("error",J.a0(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$1,v)},
$S:1188}
A.cRQ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.a.toString},
$S:4}
A.cRR.prototype={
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
A.cxl.prototype={
$0(){var w=this,v=w.a/10*3.141592653589793*2,u=w.b,t=w.c
return w.d.ak(0,Am.BW(v,w.e*(1+w.f*(Math.sin(v*2+u*1.3+t)*0.5+Math.sin(v*3-u*1.7+t*2.3)*0.5))))},
$S:538}
A.cxm.prototype={
$2(d,e){var w,v,u=this
if(e<0.02)return
w=u.d
$.as()
v=C.aD()
v.b=D.aB
v.c=2+3*u.f*(1-d)
v.r=u.a.d[1].j(e*0.5*Math.sin(u.r*3.141592653589793)).gB(0)
u.b.aX(u.c,w+(u.e*0.96-w)*d,v)},
$S:297}
A.bt_.prototype={
$1(d){return"default"},
$S:6}
A.bAp.prototype={
$1(d){return d.Q},
$S:z+29}
A.bAq.prototype={
$1(d){return d.ax},
$S:z+29}
A.bAr.prototype={
$0(){},
$S:0}
A.e6f.prototype={
$1(d){return A.eee(A.exE(d))},
$S:26}
A.e6g.prototype={
$1(d){return A.eee(A.edT(d))},
$S:26}
A.e6h.prototype={
$1(d){return"fallback"},
$S:26}
A.e_Y.prototype={
$1(d){return C.eu(d)!=null&&C.eu(d+"T00:00:00Z")==null&&C.eu("0000-01-01T"+d)==null},
$S:1}
A.e_Z.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cH(w,new A.e_X())},
$S:1}
A.e_X.prototype={
$1(d){var w=C.be(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.e0_.prototype={
$1(d){var w
try{C.eaO(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bu3.prototype={
$1(d){if(C.hI(d))return d
return x.G.a(d)},
$S:1191}
A.bAu.prototype={
$2(d,e){return new C.b2(C.bl(d),J.du(x.j.a(e),x.N),x.cW)},
$S:1192}
A.bL8.prototype={
$2(d,e){var w,v,u,t
if(C.hI(e)){C.bl(d)
w=x.N
v=x.X
if(e)u=C.J(w,v)
else{t=x.z
u=C.a7(["not",C.J(t,t)],w,v)}return new C.b2(d,u,x.fE)}return new C.b2(C.bl(d),x.G.a(e),x.fE)},
$S:1193}
A.bL1.prototype={
$2(d,e){if(C.bh(J.t(d,"$id"))!=null)this.a.b.n(0,e.FM(),d)},
$S:1194}
A.bL0.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.t(d,"$id"))!=null)return
w=J.Q(d)
v=u.c
if(C.bh(w.h(d,"$anchor"))===v||C.bh(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.af(w.geK(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.af(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:539}
A.dVd.prototype={
$1(d){A.evC(d,this.a.a,this.b)},
$S:287}
A.dVc.prototype={
$1(d){var w,v,u,t
for(w=J.af(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:441}
A.bL3.prototype={
$1(d){return $.b8q().$2(this.a,d)},
$S:20}
A.bL5.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bL6.prototype={
$1(d){return D.c.hP(B.agP,new A.bL4(d))},
$S:z+84}
A.bL4.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bL7.prototype={
$1(d){return d.c},
$S:z+85}
A.bL2.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.t(d,"$id"))!=null)return
w=J.Q(d)
if(C.bh(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.af(w.geK(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.af(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:539}
A.c1z.prototype={
$1(d){return d.b===J.t(this.a,"error")},
$S:z+86}
A.c1A.prototype={
$1(d){return'["'+d+'"]'},
$S:6}
A.bkx.prototype={
$0(){var w=this.a
if($.o4!==w)A.fet()
w.aSD()
$.o4=this.b
if(((w.e&=4294967294)&8)!==0)w.apV()
A.e_k()
return null},
$S:0}
A.bFY.prototype={
$0(){this.a.gatT()},
$S:12}
A.bFZ.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.o4
$.o4=null
try{this.b.$1(v)}finally{$.o4=u}},
$S:12}
A.bG_.prototype={
$0(){this.a.gatr()},
$S:12};(function aliases(){var w=A.m0.prototype
w.b6G=w.u
w=A.atl.prototype
w.bat=w.m
w=A.atu.prototype
w.baA=w.m
w=A.axu.prototype
w.b53=w.aJ
w=A.nN.prototype
w.BE=w.aJ
w=A.atV.prototype
w.bbg=w.aj
w.bbh=w.m
w=A.aui.prototype
w.bbP=w.aj
w.bbQ=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"fbe","f_f",87)
w(A,"eyF","et6",18)
w(A,"f7M","f98",18)
w(A,"f7L","xO",89)
v(A.ayR.prototype,"gceC","ceD",67)
var o
u(o=A.aKb.prototype,"gc9i","c9j",7)
v(o,"gbPn","bPo",22)
t(A.tS.prototype,"gaZp",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["Mn","rL"],"it<1,jp>(c?{subject:c})",0,0)
v(A.lU.prototype,"gaUq","m7",94)
w(A,"fby","f0p",1)
w(A,"fbz","f0q",1)
w(A,"eyD","b7w",5)
w(A,"eyC","dSf",5)
w(A,"eyA","dSc",5)
w(A,"eyB","dSd",5)
w(A,"eyz","ecR",5)
w(A,"fbc","eUJ",92)
w(A,"f5M","dUt",19)
w(A,"f6p","azr",19)
w(A,"ewB","eZD",18)
w(A,"f7U","dUy",19)
w(A,"f7S","f0B",1)
w(A,"f7T","f0K",1)
w(A,"exc","f0C",1)
w(A,"f7R","f0w",1)
v(A.aBW.prototype,"gbJ7","bJ8",13)
v(o=A.acl.prototype,"gbPY","bPZ",23)
v(o,"gbQ_","bQ0",24)
w(A,"fbP","edF",31)
w(A,"f5N","ecq",95)
w(A,"exF","f2J",96)
s(A,"fek",4,null,["$4"],["f4w"],2,0)
s(A,"f6O",1,null,["$3","$1","$2"],["e8q",function(d){return A.e8q(d,!1,!0)},function(d,e){return A.e8q(d,e,!0)}],98,0)
r(A,"fbd","e3k",99)
q(o=A.aqD.prototype,"gbN2","Sb",4)
q(o,"gbeI","beJ",8)
q(o,"gbgU","bgV",8)
q(o,"gbtt","Cj",4)
q(o,"gbtw","Ck",4)
v(o,"gbO8","al3",24)
q(o,"gaxt","GV",4)
q(o,"gbfi","axw",8)
v(o=A.amK.prototype,"gbh9","bha",64)
q(o,"gbwr","Cx",4)
t(o,"gbwt",0,0,null,["$2$instrucaoSistema$pedido"],["In"],65,0,0)
p(A,"eyv","dXW",100)
w(A,"dWe","f1J",101)
w(A,"evK","f1C",102)
w(A,"f3P","f1E",103)
w(A,"f3Q","f1F",104)
w(A,"f3R","f1N",105)
w(A,"ewn","faC",106)
w(A,"f3S","f1B",107)
w(A,"evL","f1L",108)
v(A.azO.prototype,"gceG","ceH",75)
w(A,"fa_","b5T",31)
v(A.api.prototype,"gbV3","bV4",28)
v(A.arJ.prototype,"gbZJ","bZK",28)
w(A,"ey3","eNv",109)
w(A,"f8W","edT",110)
w(A,"f8V","f30",9)
w(A,"f8X","eee",9)
w(A,"f8Y","exE",9)
w(A,"f8Z","f9g",9)
r(A,"t3","eZX",0)
r(A,"mM","eYx",0)
r(A,"kz","eYp",0)
r(A,"VB","eYs",0)
r(A,"ef3","eYt",0)
r(A,"faN","eYD",0)
r(A,"faO","eYJ",0)
r(A,"e40","eYL",0)
r(A,"e41","eYX",0)
r(A,"eyl","eZJ",0)
r(A,"faP","eZK",0)
r(A,"faQ","eZL",0)
r(A,"b7I","f_a",0)
r(A,"eyk","eZb",0)
r(A,"ef4","f_x",0)
r(A,"faS","f_A",0)
r(A,"eym","f01",0)
r(A,"faR","f_q",0)
r(A,"faT","f0P",0)
r(A,"ef2","eYq",0)
r(A,"faU","f18",0)
r(A,"faV","f19",0)
r(A,"faW","f1j",0)
r(A,"faY","f1o",0)
r(A,"faZ","f1P",0)
r(A,"eyn","f1Z",0)
r(A,"faX","f1k",0)
r(A,"eyo","f2n",0)
r(A,"fb_","f2G",0)
r(A,"fb0","f2I",0)
w(A,"fb1","f9y",7)
w(A,"f7z","f0M",7)
w(A,"f7y","f0r",7)
q(A.aAc.prototype,"gev","m",8)
s(A,"f4V",4,null,["$4"],["f4r"],2,0)
s(A,"f54",4,null,["$4"],["f4s"],2,0)
s(A,"f5I",4,null,["$4"],["f4t"],2,0)
s(A,"f6K",4,null,["$4"],["f4u"],2,0)
s(A,"fdw",4,null,["$4"],["f4v"],2,0)
r(A,"fdk","b8_",113)
p(A,"f6Z","dZJ",76)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.T,[A.nh,A.bsD,A.bsC,A.a7c,A.Wr,A.dMF,A.cKV,A.bxY,A.bBN,A.bFl,A.bRi,A.R4,A.It,A.b8A,A.b8J,A.aen,A.aOG,A.lW,A.lq,A.it,A.aRG,A.cdr,A.bhg,A.Pw,A.bfp,A.ayR,A.q0,A.bKu,A.aKb,A.bhW,A.mP,A.HZ,A.VT,A.a6d,A.a63,A.a64,A.bJx,A.awn,A.b8I,A.aKc,A.VW,A.tS,A.iF,A.blV,A.aZM,A.lo,A.ih,A.rS,A.lU,A.vk,A.bg3,A.aGR,A.h3,A.ju,A.a_i,A.adR,A.cCW,A.cOC,A.T1,A.c1D,A.yz,A.aEg,A.bfX,A.jq,A.caT,A.ls,A.aUs,A.a2E,A.c39,A.cv6,A.a1Q,A.ai1,A.kO,A.oh,A.aBW,A.amp,A.acl,A.m0,A.blJ,A.bKg,A.uD,A.E8,A.Ty,A.cLb,A.a1x,A.Zx,A.awl,A.RD,A.q2,A.tf,A.aIt,A.Ya,A.adr,A.c1k,A.Op,A.bMx,A.Ye,A.PE,A.bqT,A.a1w,A.c1f,A.Rl,A.ayq,A.X1,A.Ql,A.axu,A.eb0,A.cqA,A.bcl,A.brV,A.yf,A.nN,A.azO,A.aB6,A.aD9,A.aLg,A.aIT,A.aGy,A.aIS,A.aB7,A.bQR,A.b9j,A.b9N,A.bmQ,A.aaX,A.Xt,A.aB9,A.c2m,A.azw,A.Zj,A.bAn,A.aEG,A.bAo,A.bRU,A.aI_,A.bKY,A.bKZ,A.bL_,A.ahr,A.mS,A.tY,A.RC,A.aOI,A.aQI,A.aJ4,A.bcz,A.aDM,A.bzT,A.rA,A.aoX])
u(C.cn,[A.c58,A.beR,A.b8B,A.dPU,A.bJd,A.dX9,A.dX7,A.dX1,A.dX2,A.dX3,A.dX4,A.dX5,A.dWU,A.dWS,A.dWT,A.dWV,A.bf_,A.bf3,A.bf7,A.bf8,A.bg0,A.bg1,A.bi1,A.bi2,A.dTQ,A.e_Q,A.dZf,A.dZg,A.bxB,A.bxN,A.bxH,A.bxP,A.bxS,A.bhG,A.bhq,A.bhr,A.bhF,A.bhD,A.bhA,A.bpy,A.bps,A.dUz,A.dUA,A.bAa,A.bA6,A.dZi,A.e_8,A.ciW,A.dPG,A.dBu,A.dC_,A.dBx,A.dBi,A.dBh,A.cxj,A.coY,A.coX,A.e3P,A.cxm,A.bAu,A.bL8,A.bL1])
u(C.bD,[A.c59,A.c5a,A.blF,A.b8C,A.b8D,A.dWH,A.e4v,A.dPV,A.dPT,A.dZd,A.dZe,A.bJw,A.bJa,A.bJb,A.bJ7,A.bJc,A.dUU,A.dQW,A.dZm,A.e_V,A.e_U,A.dX8,A.dX6,A.dWX,A.dWY,A.dWZ,A.dX_,A.dX0,A.e4w,A.dRc,A.dUT,A.e_T,A.e_S,A.dWW,A.beZ,A.bf1,A.beW,A.beX,A.bf6,A.bf5,A.bf4,A.beY,A.bf0,A.boX,A.bg2,A.bU4,A.bU5,A.bhY,A.bi_,A.bi0,A.bhX,A.dTR,A.dQz,A.dRs,A.bU6,A.dR0,A.blW,A.b8L,A.b8E,A.b8H,A.b8F,A.bHu,A.c1E,A.bxU,A.bxK,A.bxI,A.bxQ,A.bxT,A.bxD,A.bxC,A.bxy,A.bxz,A.bxA,A.bxO,A.bxF,A.bfY,A.bhS,A.bhn,A.bho,A.bhp,A.bhQ,A.bhR,A.bhj,A.bhk,A.bhm,A.bhs,A.bhu,A.bhB,A.bhC,A.bhE,A.bhv,A.bhx,A.bhy,A.bhz,A.bhU,A.bht,A.dQH,A.dQI,A.dZV,A.dZW,A.beT,A.beU,A.beS,A.bpM,A.bpA,A.bpl,A.bpm,A.bpn,A.bpv,A.bpo,A.bpp,A.bpj,A.bpk,A.bpq,A.bpw,A.bpr,A.bpt,A.bpC,A.bpD,A.bpE,A.bpF,A.bpG,A.bpH,A.bpB,A.bpI,A.bpJ,A.bpK,A.bpL,A.bph,A.bpg,A.dSv,A.bAe,A.bAf,A.bAd,A.bA4,A.bzU,A.bzW,A.bzZ,A.bA7,A.bA9,A.bA8,A.bA5,A.dR4,A.dUD,A.dV5,A.bKk,A.bKp,A.bKn,A.bKh,A.bKi,A.bKj,A.e4o,A.dZj,A.dZk,A.dV_,A.dQk,A.dZl,A.bBW,A.bBY,A.bC0,A.bBX,A.bC1,A.c2O,A.ciV,A.ciX,A.ciY,A.e5w,A.e5x,A.dTx,A.dTy,A.dTz,A.dSg,A.dR5,A.dXl,A.dXk,A.dXj,A.cx1,A.cx0,A.c98,A.e1V,A.bQe,A.dCr,A.dC1,A.dC2,A.dC4,A.dBC,A.dBE,A.dB_,A.dAZ,A.dBL,A.dB0,A.dBS,A.dBT,A.dBR,A.dBK,A.dB5,A.dAX,A.dB7,A.dCq,A.dCp,A.dCb,A.dCf,A.dBI,A.dBG,A.dBH,A.dBF,A.dBJ,A.dCj,A.dCk,A.dBt,A.dBg,A.cOr,A.cOq,A.cOx,A.cOz,A.coV,A.e2n,A.cCJ,A.cCG,A.cCK,A.cCF,A.cCz,A.dVK,A.e2R,A.e2Q,A.e3I,A.e3L,A.e3J,A.e3M,A.e3O,A.e3K,A.bpc,A.bpd,A.bpe,A.bgw,A.biv,A.bmZ,A.byc,A.bmR,A.cRQ,A.bt_,A.bAp,A.bAq,A.e6f,A.e6g,A.e6h,A.e_Y,A.e_Z,A.e_X,A.e0_,A.bu3,A.bL0,A.dVd,A.dVc,A.bL3,A.bL5,A.bL6,A.bL4,A.bL7,A.bL2,A.c1z,A.c1A])
u(C.c3,[A.c5b,A.cKX,A.cKW,A.cKY,A.bBP,A.bBO,A.bJu,A.bJv,A.bJ8,A.bJ9,A.bJp,A.bJq,A.bJr,A.bJs,A.bJk,A.bJl,A.bJm,A.bJn,A.bJi,A.bJj,A.bJo,A.bJt,A.bJe,A.bJf,A.bJg,A.bJh,A.e_W,A.bi3,A.bi4,A.bU7,A.bU8,A.bU9,A.dSe,A.bxX,A.bxW,A.bxV,A.bxE,A.bxM,A.bxL,A.bxG,A.bxR,A.bxx,A.bxw,A.bhT,A.bhK,A.bhL,A.bhM,A.bhN,A.bhJ,A.bhI,A.bhH,A.bhP,A.bhO,A.bhl,A.bhi,A.bhh,A.bhV,A.bhw,A.bpi,A.bpu,A.bpx,A.bpz,A.bzY,A.bzX,A.bAg,A.bAc,A.bAh,A.bA0,A.bA1,A.bA2,A.bA3,A.bA_,A.bAb,A.bzV,A.bKm,A.bKl,A.bKo,A.bC_,A.dUC,A.dUB,A.c99,A.bQd,A.bQf,A.bic,A.dC6,A.dBv,A.dC3,A.dC0,A.dAU,A.dBD,A.dBZ,A.dBY,A.dBX,A.dAY,A.dBy,A.dB8,A.dBA,A.dBB,A.dB1,A.dB2,A.dB3,A.dB4,A.dCm,A.dCn,A.dBz,A.dC5,A.dBO,A.dBP,A.dBQ,A.dBM,A.dBN,A.dBU,A.dBV,A.dBW,A.dB6,A.dAV,A.dAW,A.dCo,A.dCc,A.dCd,A.dCe,A.dCg,A.dCi,A.dCl,A.dCh,A.dBm,A.dBn,A.dBo,A.dBp,A.dBl,A.dBq,A.dBr,A.dBj,A.dBk,A.dBs,A.dBw,A.dBc,A.dBd,A.dBb,A.dBe,A.dBf,A.dBa,A.dB9,A.dC8,A.dC7,A.dC9,A.dCa,A.cOo,A.cOp,A.cOw,A.cOv,A.cOy,A.cOu,A.cOt,A.cOA,A.cOs,A.cOB,A.coW,A.coZ,A.cp_,A.cp0,A.cCI,A.cCH,A.cCv,A.cCu,A.cCy,A.cCw,A.cCx,A.cCA,A.cCB,A.cCC,A.cCD,A.cCE,A.e3N,A.bcm,A.e3B,A.bn_,A.byd,A.bye,A.cRR,A.cxl,A.bAr,A.bkx,A.bFY,A.bFZ,A.bG_])
u(A.bsD,[A.biA,A.blU])
t(A.biz,A.bsC)
t(A.biB,A.bBN)
t(A.biC,A.bFl)
t(A.Fh,A.bRi)
u(A.Fh,[A.GB,A.a60])
t(A.Kf,A.R4)
t(A.jp,A.lW)
u(A.jp,[A.axx,A.a2S])
u(C.eR,[A.xX,A.awC,A.vo,A.km,A.W4,A.R7,A.Zi,A.DV,A.ag4,A.P1,A.T_,A.Ii,A.yv,A.PF,A.lV,A.IB,A.Qg,A.ayM,A.Zm,A.bUM,A.JT,A.yV,A.pe,A.hx])
u(A.mP,[A.q1,A.CR,A.Mo,A.B8,A.AP,A.NU])
u(A.bJx,[A.XQ,A.aHz])
u(A.ih,[A.mg,A.VR,A.mO,A.VV,A.a6_,A.Av,A.pO])
t(A.HY,A.Av)
u(A.mg,[A.VU,A.a62])
u(A.vk,[A.x4,A.wE,A.EO])
u(A.ju,[A.ym,A.r2,A.uW,A.wH,A.qY,A.ye,A.w5,A.vl])
u(A.T1,[A.aLu,A.aLv])
u(A.yz,[A.Xn,A.a1u,A.a1v,A.Xx,A.WH,A.a6b])
t(A.aZN,A.HY)
t(A.a1O,A.m0)
u(C.R,[A.a65,A.aks,A.Qr,A.aj7,A.M_,A.a3x,A.a3k,A.Ux,A.acE,A.ag0,A.ahC])
u(C.Z,[A.b3R,A.b47,A.b4l,A.b3Y,A.b56,A.atu,A.atl,A.b_e,A.amK,A.atV,A.aui])
t(A.aM3,A.b3R)
u(C.U,[A.aZz,A.aKO,A.aEX,A.a2N])
t(A.aRH,A.b47)
u(C.cU,[A.WZ,A.a9F,A.ag9])
t(A.acj,C.z)
t(A.k5,A.lq)
t(A.aV4,A.b4l)
t(A.aOF,A.b3Y)
t(A.aqD,A.b56)
u(C.bx,[A.aij,A.aVk])
t(A.aWS,A.atu)
t(A.aVh,A.atl)
t(A.bpf,A.axu)
t(A.bcj,A.bcl)
t(A.e9_,A.bcj)
u(A.nN,[A.SX,A.vx,A.aD0,A.aBR,A.aAY,A.aAJ,A.ayL])
u(C.aBg,[A.aB5,A.IY])
t(A.b9o,A.b9j)
t(A.b9O,A.b9N)
t(A.a4F,A.bmQ)
t(A.Qi,C.aBa)
t(A.cFS,C.a0e)
t(A.c2n,A.c2m)
t(A.JQ,C.wG)
t(A.api,A.atV)
t(A.arJ,A.aui)
t(A.ajb,A.aOI)
t(A.a8f,A.ajb)
t(A.aAc,A.aQI)
t(A.aJ5,A.aJ4)
t(A.Fu,A.aoX)
w(A.b3R,A.RD)
w(A.b47,A.RD)
w(A.b3Y,A.RD)
w(A.b4l,A.RD)
v(A.atl,C.eB)
v(A.atu,C.eB)
w(A.b56,C.ho)
v(A.atV,Ab.f6)
v(A.aui,Ab.f6)
w(A.aOI,A.aDM)
w(A.ajb,A.rA)
w(A.aQI,A.aDM)
w(A.aoX,A.rA)})()
C.bm(b.typeUniverse,JSON.parse('{"eig":{"fn":["eig"]},"nh":{"fn":["eig"]},"GB":{"Fh":[],"R4":[]},"Kf":{"R4":[]},"a60":{"Fh":[]},"axx":{"jp":[],"lW":[]},"jp":{"lW":[]},"ejr":{"bRY":[]},"AP":{"mP":[]},"q1":{"mP":[]},"CR":{"mP":[]},"Mo":{"mP":[]},"B8":{"mP":[]},"NU":{"mP":[]},"ih":{"bG":[]},"mg":{"ih":[],"bG":[]},"mO":{"ih":[],"bG":[]},"VR":{"ih":[],"bG":[]},"VV":{"ih":[],"bG":[]},"a6_":{"ih":[],"bG":[]},"Av":{"ih":[],"bG":[]},"HY":{"ih":[],"bG":[]},"pO":{"ih":[],"bG":[]},"VU":{"mg":[],"ih":[],"bG":[]},"a62":{"mg":[],"ih":[],"bG":[]},"rS":{"bRY":[]},"km":{"fn":["km"]},"x4":{"vk":[]},"wE":{"vk":[]},"EO":{"vk":[]},"ym":{"ju":[]},"r2":{"ju":[]},"uW":{"ju":[]},"wH":{"ju":[]},"qY":{"ju":[]},"ye":{"ju":[]},"w5":{"ju":[]},"vl":{"ju":[]},"adR":{"bG":[]},"aLu":{"T1":[]},"aLv":{"T1":[]},"Xn":{"yz":[]},"a1u":{"yz":[]},"a1v":{"yz":[]},"Xx":{"yz":[]},"WH":{"yz":[]},"a6b":{"yz":[]},"a2S":{"jp":[],"lW":[]},"jq":{"ny":["1"]},"eqB":{"bRY":[]},"a2E":{"bG":[]},"a65":{"R":[],"h":[]},"aM3":{"Z":["a65"]},"aZz":{"U":[],"h":[]},"aks":{"R":[],"h":[]},"aRH":{"Z":["aks"]},"WZ":{"cU":[],"cY":[],"h":[]},"k5":{"lq":[]},"acj":{"z":["c"],"wG":[],"c4":[],"z.T":"c"},"a9F":{"cU":[],"cY":[],"h":[]},"Qr":{"R":[],"h":[]},"aj7":{"R":[],"h":[]},"aV4":{"Z":["Qr"]},"aOF":{"Z":["aj7"]},"ag9":{"cU":[],"cY":[],"h":[]},"q2":{"fn":["q2"]},"aKO":{"U":[],"h":[]},"aEX":{"U":[],"h":[]},"a3x":{"R":[],"h":[]},"a3k":{"R":[],"h":[]},"Ux":{"R":[],"h":[]},"a2N":{"U":[],"h":[]},"M_":{"R":[],"h":[]},"aqD":{"Z":["M_"],"ho":[]},"aij":{"bx":[],"aQ":[]},"aWS":{"Z":["a3x"]},"aVh":{"Z":["a3k"]},"b_e":{"Z":["Ux"]},"acE":{"R":[],"h":[]},"amK":{"Z":["acE"]},"SX":{"nN":[]},"vx":{"nN":[]},"aD0":{"nN":[]},"aBR":{"nN":[]},"aAY":{"nN":[]},"aAJ":{"nN":[]},"ayL":{"nN":[]},"aB6":{"bG":[]},"aD9":{"bG":[]},"aLg":{"bG":[]},"aIT":{"bG":[]},"aGy":{"bG":[]},"aIS":{"bG":[]},"aB7":{"bG":[]},"JQ":{"wG":[],"c4":[]},"ag0":{"R":[],"h":[]},"api":{"Z":["ag0"]},"ahC":{"R":[],"h":[]},"arJ":{"Z":["ahC"]},"aVk":{"bx":[],"aQ":[]},"ePJ":{"bG":[]},"aI_":{"bG":[]},"RC":{"bG":[]},"a8f":{"rA":["1"]},"Fu":{"rA":["1"]},"eG5":{"cU":[],"cY":[],"h":[]}}'))
C.a4y(b.typeUniverse,JSON.parse('{"ejr":1,"m0":1,"a1O":1,"RD":1,"ajb":1,"aJ4":1,"aJ5":1,"aoX":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.D
return{mr:w("@<c>"),v:w("lo"),p6:w("HZ"),bI:w("eG5"),e:w("km"),aj:w("awn"),i:w("mP"),q:w("mj<T?>"),o:w("kO"),m4:w("AP"),ho:w("Op"),a4:w("It"),e_:w("it<lq,lW>"),gx:w("oh"),nB:w("WZ"),hm:w("X1"),T:w("h3"),mc:w("lq"),bL:w("k5"),fQ:w("q0"),jn:w("ny<k5>"),ht:w("uD"),m:w("a6<c,c>"),jk:w("a6<c,C>"),g8:w("a6<c,S<c,c>>"),J:w("a6<c,T?>"),M:w("c1<c>"),dB:w("tf"),j6:w("Xt"),aV:w("ejr<T?>"),fY:w("azw"),mp:w("ml"),aK:w("lU<a63>"),bo:w("lU<a64>"),du:w("lU<VW>"),iT:w("lU<q0>"),cj:w("lU<c>"),oO:w("lU<S<c,T?>?>"),at:w("l6"),oP:w("a9F"),r:w("IY"),kL:w("fgU"),lW:w("kF"),gY:w("to"),h:w("jp"),e7:w("a3<K<T?>>"),dj:w("a3<S<c,c>>"),_:w("a3<@>"),c4:w("a3<S<c,@>?>"),B:w("a3<~>"),hC:w("a3<~>([e78?])"),io:w("Ya"),kh:w("Ye"),fg:w("N<@>"),w:w("o<lo>"),mu:w("o<km>"),mz:w("o<mg>"),k:w("o<mP>"),kb:w("o<mS>"),ds:w("o<w6>"),V:w("o<bw>"),fo:w("o<AP>"),ko:w("o<Op>"),fO:w("o<It>"),Q:w("o<it<lq,lW>>"),k1:w("o<it<k5,jp>>"),I:w("o<h3>"),O:w("o<F>"),f9:w("o<k5>"),jO:w("o<ny<k5>>"),od:w("o<yf>"),kC:w("o<tf>"),l2:w("o<XQ>"),oW:w("o<l6>"),hL:w("o<jp>"),iw:w("o<a3<~>>"),fq:w("o<fS>"),L:w("o<yz>"),kG:w("o<aV>"),jf:w("o<pe>"),iK:w("o<K<mP>>"),dX:w("o<K<h3>>"),l0:w("o<K<c>>"),fC:w("o<K<p>>"),ic:w("o<S<c,T>>"),hq:w("o<S<c,c>>"),bV:w("o<S<c,@>>"),d:w("o<S<c,T?>>"),hd:w("o<S<T?,T?>>"),dP:w("o<q>"),ce:w("o<nN>"),eh:w("o<dJ>"),ei:w("o<R4>"),j4:w("o<rA<T?>>"),oc:w("o<+json,operations(S<c,T?>,K<yz>)>"),m_:w("o<+(c,c)>"),c7:w("o<+(p,q0)>"),iR:w("o<+depth,value(p,T?)>"),oh:w("o<+(T?,C)>"),is:w("o<+(p?,q0)>"),eF:w("o<+id,index,refs,total(c,p,K<E8>,p)>"),nY:w("o<+childIndex,expandedSize,height,id(p,p,p,c)>"),mg:w("o<+(ny<lq>?,+(c,p?,c?),c,c)>"),n6:w("o<ju>"),fF:w("o<Fh>"),mG:w("o<fjc>"),s:w("o<c>"),gJ:w("o<tS<k5>>"),mH:w("o<bq>"),j1:w("o<iF>"),p:w("o<h>"),gr:w("o<qF>"),ow:w("o<rS<a63>>"),ec:w("o<rS<a64>>"),il:w("o<rS<VW>>"),mD:w("o<rS<q0>>"),eE:w("o<rS<c>>"),dz:w("o<rS<S<c,T?>?>>"),l4:w("o<aOG>"),lL:w("o<eqB>"),n:w("o<O>"),t:w("o<p>"),o0:w("o<a3<~>?>"),c:w("o<T?>"),kc:w("o<iF?>"),u:w("o<~()>"),kz:w("rj<lq,aRG>"),gq:w("rj<jp,S<c,T?>>"),h1:w("pe"),lj:w("K<mP>"),ew:w("K<It>"),l_:w("K<S<c,c>>"),j7:w("K<S<T?,T?>>"),bF:w("K<c>"),j:w("K<@>"),W:w("K<T?>"),b7:w("BK"),d7:w("b2<@,@>"),cW:w("b2<c,K<c>>"),fE:w("b2<c,S<c,T?>>"),eB:w("b2<c,T?>"),kF:w("b2<@,T?>"),au:w("S<c,uD>"),lK:w("S<c,T>"),pk:w("S<c,vk>"),R:w("S<c,c>"),P:w("S<c,@>"),dV:w("S<c,p>"),f:w("S<@,@>"),co:w("S<c,+allowedChildren,allowedParents(K<c>?,K<c>?)>"),G:w("S<c,T?>"),gd:w("S<c,+catalog,metadata,position,properties,type(c?,S<c,T?>?,p,S<c,@>,c)?>"),F:w("S<T?,T?>"),ca:w("eU<c,c>"),hV:w("ab<km,c>"),gQ:w("ab<c,c>"),bl:w("ab<ny<k5>,+(p,C)>"),l:w("de"),D:w("Ql"),iV:w("bv"),K:w("T"),jc:w("JT"),j9:w("nN"),a:w("rA<@>"),kr:w("rA<T?>"),lQ:w("+closure,raw(a3<~>([e78?]),T?)"),hN:w("+(c,S<c,T?>)"),ot:w("+(c,c)"),d6:w("+(c,le)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,T?)"),eq:w("+(p,q0)"),dx:w("+allowedChildren,allowedParents(K<c>?,K<c>?)"),gA:w("+(c,km,C)"),U:w("+(ny<lq>?,+(c,p?,c?),c,c)"),lH:w("vk"),lu:w("ow"),iW:w("ju"),j5:w("aHz"),dR:w("Fh"),av:w("e0<km>"),hF:w("e0<c>"),mO:w("tI"),ev:w("Rl"),lP:w("aIt"),C:w("cv<c>"),N:w("c"),it:w("bRY"),lY:w("ag9"),ff:w("vx"),in:w("zP"),eR:w("aN<q>"),bA:w("aN<O>"),Y:w("m4<S<c,T?>>"),fk:w("m4<T?>"),bj:w("mC<c,T?>"),cq:w("mC<@,T?>"),jJ:w("tX"),j2:w("a1w"),Z:w("z<c>"),iO:w("es<eo>"),g3:w("es<p>"),op:w("T1"),he:w("CU<rA<T?>>"),cG:w("CU<Fu<T?>>"),cF:w("X<c>"),mB:w("ef<PE>"),jB:w("ef<vx>"),bm:w("ef<GB>"),dI:w("a1Q"),og:w("fa<c?>"),kH:w("eqB"),ny:w("b0<T?>"),bX:w("xo<T>"),gF:w("vH<T>"),b0:w("vH<tS<lq>>"),eu:w("fkM"),aU:w("fE"),jx:w("hH"),gN:w("jz<E8>"),E:w("jz<c>"),nR:w("oN<rA<T?>>"),oZ:w("oN<Fu<T?>>"),y:w("C"),z:w("@"),S:w("p"),mi:w("WZ?"),a7:w("ny<k5>?"),mw:w("uD?"),dN:w("PE?"),g:w("K<@>?"),A:w("K<T?>?"),dZ:w("S<c,@>?"),eO:w("S<@,@>?"),b:w("S<c,T?>?"),X:w("T?"),jZ:w("T?(S<c,@>,ls)"),c1:w("+catalog,metadata,position,properties,type(c?,S<c,T?>?,p,S<c,@>,c)?"),l7:w("ePJ?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tA=new A.km("v0.9",0,9,0,0,"v0_9")
B.bS=new A.km("1.0",1,0,0,2,"v1_0")
B.tB=new A.xX(0,"string")
B.BB=new A.xX(2,"boolean")
B.qh=new A.xX(5,"validationResult")
B.Wz=new A.xX(6,"any")
B.oz=new A.xX(7,"void_")
B.WM=new A.awC("agentOnly",1,"agentOnly")
B.WN=new A.awC("rendererOnly",0,"rendererOnly")
B.aCV=new C.fl(0.15,C.D("fl<O>"))
B.m0=new A.DV(0,"dynamic")
B.X8=new A.DV(1,"action")
B.aHw=new A.DV(2,"structural")
B.tK=new A.DV(3,"checkable")
B.x6=new A.DV(4,"static")
B.BK=new A.DV(5,"object")
B.aHx=new A.DV(6,"array")
B.aHA=new A.Ii("BLOCKLIST",2,"blocklist")
B.aHB=new A.Ii("IMAGE_SAFETY",4,"imageSafety")
B.aHC=new A.Ii("OTHER",5,"other")
B.aHD=new A.Ii("SAFETY",1,"safety")
B.Xc=new A.Ii("UNKNOWN",0,"unknown")
B.aHE=new A.Ii("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aJn=new C.aE(0,1/0,0,128)
B.aJu=new C.aE(16,1/0,0,1/0)
B.aJF=new C.aE(150,320,0,1/0)
B.aJL=new C.aE(0,270,0,1/0)
B.aJS=new C.aE(0,1/0,0,144)
B.aIR=new C.bs(L.n8,D.A,D.A,D.A)
B.aKa=new C.u(S.qw,null,B.aIR,A0.i6,null,null,D.l)
B.aIX=new C.bs(D.A,L.n8,D.A,D.A)
B.aLi=new C.u(Al.a_h,null,B.aIX,null,null,null,D.l)
B.fxn=new A.W4(0,"caret")
B.aNJ=new A.qY()
B.fxo=new A.W4(1,"dollar")
B.aNK=new A.qY()
B.fxq=new A.W4(3,"nonWordBoundary")
B.aNM=new A.qY()
B.fxp=new A.W4(2,"wordBoundary")
B.aNL=new A.qY()
B.aNP=new A.b9o()
B.aNR=new A.b9O()
B.dho={text:0,label:1}
B.dUu=new C.c1(B.dho,2,x.M)
B.Y3=new A.biA()
B.aO8=new A.ym()
B.fyo=new C.c1(E.ans,1,x.M)
B.fxu=new A.blU()
B.L0=new C.aaV()
B.aOY=new A.aJ5()
B.Yk=new A.x4()
B.aPg=new A.c2n()
B.aPo=new A.cdr()
B.xk=new A.cFS()
B.aQm=new C.Ir(null,D.x,null,null,null,D.bi,null)
B.aSJ=new C.hB(0,L.n8)
B.aT6=new A.ayM("PYTHON",1,"python")
B.YZ=new A.ayM("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aTd=new A.h3(55296,57343)
B.oV=new C.F(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.b_u=new C.ft(Ac.xL,!0,null,null)
B.aZK=new C.F(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.b_y=new C.ft(B.aZK,!0,null,null)
B.b1F=new A.IB("AUDIO",4,"audio")
B.b1G=new A.IB("DOCUMENT",5,"document")
B.b1H=new A.IB("IMAGE",2,"image")
B.a04=new A.IB("MODALITY_UNSPECIFIED",0,"unspecified")
B.b1I=new A.IB("TEXT",1,"text")
B.b1J=new A.IB("VIDEO",3,"video")
B.cp4=w([S.qw,G.hb,D.D],x.O)
B.c3U=new C.b1(D.aR,D.aU,D.P,B.cp4,null,null)
B.aKP=new C.u(null,null,null,null,null,B.c3U,D.l)
B.b2P=new C.cd(B.aKP,D.ax,null,null)
B.cdC=w([A_.CH,D.xX,D.qr],x.O)
B.c4d=new C.b1(D.aR,D.aU,D.P,B.cdC,null,null)
B.aLe=new C.u(null,null,null,null,null,B.c4d,D.l)
B.b37=new C.cd(B.aLe,D.ax,null,null)
B.a0k=new C.iu(1,null,null,null,D.kr,null)
B.b49=new C.iu(25,null,null,null,G.hb,null)
B.Zd=new C.F(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.a0l=new C.iu(21,null,null,null,B.Zd,null)
B.a0m=new C.iu(25,null,null,null,B.Zd,null)
B.b5l=new C.aP(8e5)
B.b6N=new C.P(14,4,14,4)
B.b6O=new C.P(14,6,6,6)
B.b7e=new C.P(16,14,16,24)
B.a2g=new A.P1(0,"pronta")
B.a2h=new A.P1(1,"ouvindo")
B.a2i=new A.P1(2,"pensando")
B.a2j=new A.P1(3,"falando")
B.awZ=new C.v(!0,D.ca,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eu2=new C.H("1. ESCOLHA A LEI",null,B.awZ,null,null,null,null,null,null,null,null)
B.baK=new C.aR(1,D.O,B.eu2,null)
B.ekt=new C.H("Me Explique de Leis",null,A5.Jp,null,null,null,D.y,null,1,null,null)
B.er4=new C.H("Selecione a lei e o artigo para ouvir o professor explicar",null,Ai.oi,null,null,null,D.y,null,2,null,null)
B.cEo=w([B.ekt,B.er4],x.p)
B.b0o=new C.eg(D.C,D.d,D.e,D.n,null,D.j,null,0,B.cEo,null)
B.bbg=new C.aR(1,D.O,B.b0o,null)
B.emw=new C.H("Cards do Professor",null,AG.cK,null,null,null,null,null,null,null,null)
B.bbj=new C.aR(1,D.O,B.emw,null)
B.ett=new C.H("Professor",null,A5.Jp,null,null,null,null,null,null,null,null)
B.bbH=new C.aR(1,D.O,B.ett,null)
B.bcG=new A.lV("BLOCKLIST",6,"blocklist")
B.bcH=new A.lV("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.bcI=new A.lV("IMAGE_OTHER",11,"imageOther")
B.bcJ=new A.lV("IMAGE_SAFETY",9,"imageSafety")
B.bcK=new A.lV("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.bcL=new A.lV("LANGUAGE",14,"language")
B.bcM=new A.lV("MAX_TOKENS",2,"maxTokens")
B.bcN=new A.lV("NO_IMAGE",12,"noImage")
B.bcO=new A.lV("OTHER",19,"other")
B.a2P=new A.lV("RECITATION",4,"recitation")
B.a2Q=new A.lV("SAFETY",3,"safety")
B.bcP=new A.lV("SPII",8,"spii")
B.bcQ=new A.lV("STOP",1,"stop")
B.bcR=new A.lV("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.Ot=new A.lV("UNKNOWN",0,"unknown")
B.bcS=new A.lV("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.bcT=new A.lV("MALFORMED_RESPONSE",18,"malformedResponse")
B.bcU=new A.lV("IMAGE_RECITATION",13,"imageRecitation")
B.bcV=new A.lV("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.bcW=new A.lV("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e8C=new C.v(!0,D.f,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.en4=new C.H("Professor",null,B.e8C,null,null,null,D.y,null,1,null,null)
B.bdt=new C.bU(1,D.ar,B.en4,null)
B.a2Y=new C.kF("Too many percent/permill",null,null)
B.bpX=new A.yv("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a37=new A.yv("UNKNOWN",0,"unknown")
B.bpY=new A.yv("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bpZ=new A.yv("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bq_=new A.yv("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bq0=new A.yv("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bq1=new A.yv("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bq2=new A.yv("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bq3=new A.yv("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bq4=new A.PF("HIGH",4,"high")
B.bq5=new A.PF("LOW",2,"low")
B.bq6=new A.PF("MEDIUM",3,"medium")
B.bq7=new A.PF("NEGLIGIBLE",1,"negligible")
B.a38=new A.PF("UNKNOWN",0,"unknown")
B.bqy=new C.ah(58005,"MaterialIcons",!1)
B.brC=new C.ah(61569,"MaterialIcons",!1)
B.bs_=new C.ah(61898,"MaterialIcons",!1)
B.EK=new C.ah(62107,"MaterialIcons",!1)
B.bum=new C.a9(D.dL,12,D.f,null,null,null)
B.buz=new C.a9(D.kL,12,D.o,null,null,null)
B.buI=new C.a9(Z.Er,14,D.f,null,null,null)
B.bvF=new C.a9(D.cQ,null,D.ca,null,null,null)
B.bvJ=new C.a9(D.aV,16,D.o,null,null,null)
B.bw4=new C.a9(D.cb,12,null,null,null,null)
B.bwc=new C.a9(AY.OR,18,null,null,null,null)
B.bwe=new C.a9(D.fS,12,D.o,null,null,null)
B.bwH=new C.a9(D.cb,16,D.o,null,null,null)
B.bwM=new C.a9(D.he,24,D.o,null,null,null)
B.bwN=new C.a9(D.dV,null,D.o,null,null,null)
B.bxP=new C.a9(B.EK,32,D.bk,null,null,null)
B.bzm=new C.a9(D.co,null,D.o,null,null,null)
B.bzv=new C.a9(B.EK,24,D.o,null,null,null)
B.bA5=new C.a9(D.cQ,18,B.oV,null,null,null)
B.bAp=new C.a9(D.bW,20,null,null,null,null)
B.bAz=new C.a9(D.fU,null,null,null,null,null)
B.bAW=new C.a9(B0.rg,20,null,null,null,null)
B.bBb=new C.a9(D.aV,14,D.o,null,null,null)
B.e2r=new C.v(!0,B.oV,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bCq=new C.hi(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.e2r,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B_.k3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.jU,null,null,D.jU,D.jU,!0,null,null,null,null,null)
B.bCB=new C.hi(null,null,null,"Tema dos cards",Aj.j9,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.x,null,null,null,null,null,null,null,AM.zT,!0,null,null,null,null,null)
B.a5Q=new A.pe("array",1,"list")
B.a5R=new A.pe("boolean",5,"boolean")
B.F6=new A.pe("integer",4,"int")
B.a5S=new A.pe("null",6,"nil")
B.PL=new A.pe("number",3,"num")
B.a5T=new A.pe("object",0,"object")
B.a5U=new A.pe("string",2,"string")
B.fox=new At.T2(null,null,null)
B.c3f=new C.abo(1/0,24,B.fox,null)
B.a65=new A.wE(!1)
B.c5r=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a6b=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.c5x=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a6c=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.c5B=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c5K=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c5V=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a6g=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c64=w([10,16,12,8],x.n)
B.a6h=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.Fb=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c68=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c6a=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a6k=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c6f=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c6j=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c6k=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c6n=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a6l=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a6m=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a6n=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a6o=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c6r=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.vg=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c6w=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.PS=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c6A=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a6s=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c6F=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a6t=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a6u=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a6w=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.PU=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c6U=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a6y=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c6Y=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c7_=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c72=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a6B=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.Fc=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a6E=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a6F=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.Fd=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a6K=w(["d","h","m","m","e","p","sh"],x.s)
B.a6N=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c7v=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a6P=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a6Q=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a6R=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c7E=w([3,4],x.t)
B.c7G=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c7H=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c7I=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.Fe=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6T=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a6U=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c7P=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a6V=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c7T=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a6W=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c7X=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c8n=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c8q=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a71=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c8w=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c8A=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a74=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c8B=w([4,4],x.t)
B.z7=w([4,5],x.t)
B.vh=w(["f.Kr.","e.Kr."],x.s)
B.a78=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.cj=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a79=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a7a=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c8I=w(["prije Krista","poslije Krista"],x.s)
B.a7b=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a7c=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a7d=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c8Q=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.PV=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a7e=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c91=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a7f=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a7g=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a7h=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c96=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c99=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c9f=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.b_=w([5,6],x.t)
B.c9n=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c9p=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a7o=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a7p=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c9v=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a7q=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c9z=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a7s=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c9F=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c9I=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c9S=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c9U=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a7u=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c9Y=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.Fg=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.azX=new A.hx(0,"custom")
B.azY=new A.hx(1,"typeMismatch")
B.aA3=new A.hx(2,"constMismatch")
B.aAb=new A.hx(3,"enumValueNotAllowed")
B.aAi=new A.hx(4,"formatInvalid")
B.VV=new A.hx(5,"refResolutionError")
B.VW=new A.hx(6,"allOfNotMet")
B.JL=new A.hx(7,"anyOfNotMet")
B.JM=new A.hx(8,"oneOfNotMet")
B.aAj=new A.hx(9,"notConditionViolated")
B.fdl=new A.hx(10,"ifThenElseInvalid")
B.JK=new A.hx(11,"requiredPropertyMissing")
B.azZ=new A.hx(12,"dependentRequiredMissing")
B.aA_=new A.hx(13,"additionalPropertyNotAllowed")
B.aA0=new A.hx(14,"minPropertiesNotMet")
B.aA1=new A.hx(15,"maxPropertiesExceeded")
B.fdm=new A.hx(16,"propertyNamesInvalid")
B.fdn=new A.hx(17,"patternPropertyValueInvalid")
B.fdo=new A.hx(18,"unevaluatedPropertyNotAllowed")
B.aA2=new A.hx(19,"minItemsNotMet")
B.aA4=new A.hx(20,"maxItemsExceeded")
B.aA5=new A.hx(21,"uniqueItemsViolated")
B.aA6=new A.hx(22,"containsInvalid")
B.aA7=new A.hx(23,"minContainsNotMet")
B.aA8=new A.hx(24,"maxContainsExceeded")
B.fdp=new A.hx(25,"itemInvalid")
B.fdq=new A.hx(26,"prefixItemInvalid")
B.fdr=new A.hx(27,"unevaluatedItemNotAllowed")
B.aA9=new A.hx(28,"minLengthNotMet")
B.aAa=new A.hx(29,"maxLengthExceeded")
B.aAc=new A.hx(30,"patternMismatch")
B.aAd=new A.hx(31,"minimumNotMet")
B.aAe=new A.hx(32,"maximumExceeded")
B.aAf=new A.hx(33,"exclusiveMinimumNotMet")
B.aAg=new A.hx(34,"exclusiveMaximumExceeded")
B.aAh=new A.hx(35,"multipleOfInvalid")
B.ca4=w([B.azX,B.azY,B.aA3,B.aAb,B.aAi,B.VV,B.VW,B.JL,B.JM,B.aAj,B.fdl,B.JK,B.azZ,B.aA_,B.aA0,B.aA1,B.fdm,B.fdn,B.fdo,B.aA2,B.aA4,B.aA5,B.aA6,B.aA7,B.aA8,B.fdp,B.fdq,B.fdr,B.aA9,B.aAa,B.aAc,B.aAd,B.aAe,B.aAf,B.aAg,B.aAh],C.D("o<hx>"))
B.a7v=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Kk=new A.km("v0.9.1",0,9,1,1,"v0_9_1")
B.PW=w([B.tA,B.Kk,B.bS],x.mu)
B.a7w=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.ly=w([6,6],x.t)
B.caa=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.Fh=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a7z=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a7A=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a7B=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a7C=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a7D=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.cak=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a7E=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vj=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a7F=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.caq=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.cat=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.cav=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rs=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.caz=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.Fj=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a7J=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.caB=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a7K=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a7L=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.caG=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a7M=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a7O=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a7P=w(["pr. Kr.","po Kr."],x.s)
B.caS=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a7Q=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a7R=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.caU=w(["vorm.","nam."],x.s)
B.a7T=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a7U=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.cb2=w(["voor Christus","n\xe1 Christus"],x.s)
B.a7Z=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.cbg=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a8_=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.cbh=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a80=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.cbo=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.cbr=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.cbt=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.cbu=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a82=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.cbD=w(["\u0561","\u0570"],x.s)
B.cbM=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cp=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a84=w(["n","p","u","s","\u0161","p","s"],x.s)
B.cbR=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.cbV=w(["prije nove ere","nove ere"],x.s)
B.cc_=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.cc3=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.cc4=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.cc5=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a88=w(["p. n. e.","n. e."],x.s)
B.ccb=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.Fm=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vm=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.ccl=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.ccm=w(["v.Chr.","n.Chr."],x.s)
B.cco=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.ccq=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a8b=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.ccs=w(["A.M.","G.M."],x.s)
B.a8c=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.Fn=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a8d=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dk=w(["AM","PM"],x.s)
B.ccL=w(["\xee.Hr.","d.Hr."],x.s)
B.eM=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a8e=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.ccR=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a8f=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.cd_=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.cd6=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a8g=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.cda=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vn=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a8h=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.cdf=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.cdj=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a8j=w(["BCE","CE"],x.s)
B.fz=w(["BC","AD"],x.s)
B.cdk=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a8k=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.cdq=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a8l=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.pw=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.cdx=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a8n=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.cdG=w(["a.","p."],x.s)
B.a8o=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cdH=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.z9=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a8p=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.cdN=w(["pred Kr.","po Kr."],x.s)
B.cdV=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.cdY=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.cdZ=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.ce2=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a8r=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a8s=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.ce5=w(["CC","OC"],x.s)
B.a8t=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.ce8=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mA=w(["S","M","T","O","T","F","L"],x.s)
B.cee=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.ceh=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.cel=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.cen=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a8v=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.Z_=new A.h3(48,57)
B.ceq=w([B.Z_],x.I)
B.cet=w(["Courier"],x.s)
B.il=w(["D","L","M","M","J","V","S"],x.s)
B.a8w=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bZN=new C.lX("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.t)
B.bZH=new C.lX("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.t)
B.bZO=new C.lX("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.t)
B.bZP=new C.lX("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.t)
B.bZG=new C.lX("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.t)
B.bZI=new C.lX("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.t)
B.bZM=new C.lX("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.t)
B.bZL=new C.lX("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.t)
B.bZJ=new C.lX("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.t)
B.bZK=new C.lX("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.t)
B.a8x=w([B.bZN,B.bZH,B.bZO,B.bZP,B.bZG,B.bZI,B.bZM,B.bZL,B.bZJ,B.bZK],C.D("o<lX>"))
B.a8y=w(["avanti Cristo","dopo Cristo"],x.s)
B.a8z=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.ceD=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a8A=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.ceH=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.ceM=w(["ap.","ip."],x.s)
B.vp=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.Fp=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.ceV=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.cf_=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vq=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a8F=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a8G=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eN=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a8H=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.py=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.cfe=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.cff=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.Fq=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.cfk=w(["pred Kristom","po Kristovi"],x.s)
B.cfo=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a8I=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.cfx=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.cfz=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a8J=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a8L=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a8M=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a8N=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.cfQ=w(["F1","F2","F3","F4"],x.s)
B.cfR=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.cfW=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.cfY=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a8O=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Q5=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a8Q=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aTg=new A.h3(65,90)
B.aTm=new A.h3(95,95)
B.aTn=new A.h3(97,122)
B.cga=w([B.Z_,B.aTg,B.aTm,B.aTn],x.I)
B.cgh=w([D.d,D.k8,D.ap,D.ew,D.GY,D.zH],C.D("o<BK>"))
B.cgk=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.cgl=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a8S=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a8T=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.cgu=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a8V=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a8W=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.cgB=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a8X=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.cgD=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a8Y=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.Fr=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cgJ=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a9_=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.cgP=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a90=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.cgT=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.cgU=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a91=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.ch_=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a92=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a94=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vr=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.Fs=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.ch5=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.ch8=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.Sh=new A.JT(0,"idle")
B.Hu=new A.JT(1,"listening")
B.Si=new A.JT(2,"thinking")
B.Hv=new A.JT(3,"speaking")
B.Q8=w([B.Sh,B.Hu,B.Si,B.Hv],C.D("o<JT>"))
B.cha=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Q9=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a97=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.chk=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a99=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mC=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a9b=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a9c=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.chv=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.chy=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.chD=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a9e=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.chF=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a9f=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.Ft=w(["M","S","S","R","K","J","S"],x.s)
B.a9i=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.Fu=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.chS=w(["f.h.","e.h."],x.s)
B.a9j=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a9k=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a9l=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a9m=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.ci2=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.ci6=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.ci8=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.cic=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.cid=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.cif=w(["p.d.","m.d."],x.s)
B.cih=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.cii=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.cim=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a9q=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aTo=new A.h3(9,13)
B.aTc=new A.h3(32,32)
B.aTb=new A.h3(160,160)
B.aTe=new A.h3(5760,5760)
B.aTh=new A.h3(8192,8202)
B.aTi=new A.h3(8232,8233)
B.aTk=new A.h3(8239,8239)
B.aTl=new A.h3(8287,8287)
B.aT9=new A.h3(12288,12288)
B.aTf=new A.h3(65279,65279)
B.ciq=w([B.aTo,B.aTc,B.aTb,B.aTe,B.aTh,B.aTi,B.aTk,B.aTl,B.aT9,B.aTf],x.I)
B.a9r=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cis=w(["\xd6\xd6","\xd6S"],x.s)
B.cit=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.ciu=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.civ=w(["prie\u0161piet","popiet"],x.s)
B.ciy=w(["K.a.","K.o."],x.s)
B.ciA=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a9s=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.ciG=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a9t=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a9u=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.ciL=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.ciO=w(["de.","du."],x.s)
B.ciS=w(["i. e.","i. sz."],x.s)
B.a9w=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a9x=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.ciX=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.cj_=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a9z=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a9A=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.Fv=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a9B=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.Fw=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lz=w(["K1","K2","K3","K4"],x.s)
B.cjl=w(["KK","BK"],x.s)
B.cjp=w(["KS1","KS2","KS3","KS4"],x.s)
B.vs=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a9G=w(["m.","p."],x.s)
B.cjs=w(["KV1","KV2","KV3","KV4"],x.s)
B.cjz=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.Fx=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cjC=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a9I=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a9J=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cjF=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cjH=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.cjJ=w([0.62,1],x.n)
B.Fz=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.FA=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a9M=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a9N=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.ck_=w(["m.a.","milodiy"],x.s)
B.ck0=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.ck8=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a9O=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nX=w(["a.C.","d.C."],x.s)
B.ckm=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kQ=w(["a.m.","p.m."],x.s)
B.ckn=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.ckq=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a9P=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a9Q=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.cku=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.FC=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.ckv=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.ckx=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.cky=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Qb=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.ckI=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a9T=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a9U=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.cl0=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.FD=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.cl4=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.aa1=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.clc=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cle=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.aa2=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.clh=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cli=w(["pre nove ere","nove ere"],x.s)
B.aa3=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.aa4=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.FE=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.aa5=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.aa6=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.clz=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Qd=w(["av. J.-C.","ap. J.-C."],x.s)
B.aa8=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Qe=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.clL=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.aa9=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aaa=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.clN=w(["p.K.","mb.K."],x.s)
B.aab=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.clW=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.clX=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.clZ=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.cm2=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.cm3=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.aad=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.aaf=w(["S","M","D","W","D","V","S"],x.s)
B.cmd=w(["vm.","nm."],x.s)
B.aah=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cmi=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cmj=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cmn=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.aaj=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kR=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cmq=w(["antes de Cristo","despois de Cristo"],x.s)
B.Qf=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cmt=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cmw=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.aal=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.aam=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cmJ=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cmK=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cmL=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dHU=new C.W("@catalogId","catalogId")
B.at_=new C.W("@metadata","metadata")
B.asY=new C.W("@accessibility","accessibility")
B.asZ=new C.W("@checks","checks")
B.cmM=w([B.dHU,B.at_,B.asY,B.asZ],x.m_)
B.cmN=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aT7=new A.h3(0,9)
B.aT8=new A.h3(11,12)
B.aTa=new A.h3(14,8231)
B.aTj=new A.h3(8234,1114111)
B.cmO=w([B.aT7,B.aT8,B.aTa,B.aTj],x.I)
B.cmP=w(["r.n.","i.n."],x.s)
B.aap=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cmQ=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Qh=w(["\u0635","\u0645"],x.s)
B.cmX=w(["para Krishtit","mbas Krishtit"],x.s)
B.cmY=w(["PG","PTG"],x.s)
B.cmZ=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cn1=w(["D","L","M","M","X","V","S"],x.s)
B.cn3=w(["N","P","W","\u015a","C","P","S"],x.s)
B.aau=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cn4=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.aav=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cnc=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cne=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.aax=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.aaz=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.aaA=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.aaB=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aBI=new A.xX(1,"number")
B.aBJ=new A.xX(3,"array")
B.aBK=new A.xX(4,"object")
B.cnn=w([B.tB,B.aBI,B.BB,B.aBJ,B.aBK,B.qh,B.Wz,B.oz],C.D("o<xX>"))
B.Qj=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cno=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.aaC=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.aaE=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.aaF=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cnt=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cnw=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cnA=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dl=w(["Q1","Q2","Q3","Q4"],x.s)
B.aaG=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.aaH=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cnE=w(["v.C.","n.C."],x.s)
B.cnH=w(["fyrir Krist","eftir Krist"],x.s)
B.cnK=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aMf=new C.bw(0,D.am,D.xS,D.Hq,32)
B.cnM=w([B.aMf],x.V)
B.aaJ=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cnP=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cnT=w(["QK","WK"],x.s)
B.aaL=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.aaM=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cnV=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.co_=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pA=w(["S","M","D","M","D","F","S"],x.s)
B.coe=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.aaP=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vt=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.aaQ=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.zd=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.cog=w(["R1","R2","R3","R4"],x.s)
B.aaT=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.aaV=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.coo=w(["RC","AD"],x.s)
B.aaW=w(["P","P","S","\xc7","P","C","C"],x.s)
B.cou=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cox=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.aaX=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.aaY=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.ab_=w(["S","P","O","T","C","P","S"],x.s)
B.ab0=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.ab1=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.ab2=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.coM=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.coT=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.coX=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.ab4=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.FG=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.ab5=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.cp0=w(["S1","S2","S3","S4"],x.s)
B.ab7=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.ab8=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.cp7=w(["SA","CH"],x.s)
B.abb=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.abc=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cpj=w(["SM1","SM2","SM3","SM4"],x.s)
B.abd=w(["SM","M"],x.s)
B.abe=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.abf=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cpp=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eO=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.abg=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.abh=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.FH=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.abj=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.abk=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cpE=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.im=w(["T1","T2","T3","T4"],x.s)
B.abl=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.abm=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cpN=w(["TCN","SCN"],x.s)
B.abo=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cpR=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cpV=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cpY=w(["TO","TK"],x.s)
B.cq3=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.abr=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cqv=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cqw=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.io=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.abx=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.aby=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.abz=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.abA=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.FJ=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.abC=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.abD=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.abF=w(["e","y","m","m","m","m","p"],x.s)
B.cr_=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cr0=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cr7=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cra=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.crc=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.abI=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aPb=new A.aLu()
B.aPc=new A.aLv()
B.crn=w([B.aPb,B.aPc],C.D("o<T1>"))
B.cro=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.crr=w(["\u0642.\u0645.","\u0645."],x.s)
B.abK=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Qo=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dI7=new C.W("true",!0)
B.dGk=new C.W("false",!1)
B.dHb=new C.W("null",null)
B.crw=w([B.dI7,B.dGk,B.dHb],C.D("o<+(c,T?)>"))
B.crz=w(["dop.","pop."],x.s)
B.crA=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.crC=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.abN=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.abO=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.crI=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.FK=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pB=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.crM=w(["M\xd6","MS"],x.s)
B.abQ=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c8=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.abS=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.crT=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.crW=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.cs_=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.cs0=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.cs2=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.FL=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.cs9=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.abW=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.cse=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.csg=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.pC=w(["v. Chr.","n. Chr."],x.s)
B.abX=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.abY=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.ac_=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.ac0=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.csD=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.ac2=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.ac3=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.csG=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.FM=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.csL=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.ac5=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.csN=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.ac6=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.ac7=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Qs=w(["\u0642.\u0645","\u0645"],x.s)
B.csR=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.csU=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.csX=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.csY=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.aca=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.ct_=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.acc=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.acd=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.ct3=w(["pr. Kr.","po. Kr."],x.s)
B.ct4=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vv=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.ctb=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.acf=w(["a. C.","d. C."],x.s)
B.cti=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.ctl=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.ctp=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.ctq=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.ctx=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.aci=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.ack=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.ctM=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.acl=w(["Z","M","D","W","D","V","Z"],x.s)
B.ctR=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.ctY=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.FP=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.acn=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.aco=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.acp=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.acq=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.acr=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cum=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.acu=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.acv=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cus=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acw=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cuv=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cuw=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cuA=w(["aC","dC"],x.s)
B.acx=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cuN=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.FQ=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mE=w(["a","p"],x.s)
B.FR=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cv5=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Qv=w(["allOf","anyOf","oneOf"],x.s)
B.cvd=w(["allOf","anyOf","oneOf","not"],x.s)
B.cve=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jF=w(["am","pm"],x.s)
B.pE=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cvO=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.acE=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cvR=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.acH=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.acG=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.cw_=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.acJ=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cw7=w(["b","h"],x.s)
B.cwc=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cwg=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cwj=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.acK=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cwt=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acL=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cwD=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cwF=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.acN=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cwR=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.acR=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.acS=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cx_=w(["eKr.","jKr."],x.s)
B.jG=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cxK=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.QA=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mF=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.cyx=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cyz=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cyG=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.acY=w(["Y","D","S","C","P","J","S"],x.s)
B.acZ=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.FU=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.ad0=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.cza=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.FV=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.czs=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.ad2=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.czU=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.ad4=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.ad5=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.ad6=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.cA1=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.cA7=w(["eKr","pKr"],x.s)
B.cA9=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.cAd=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.FW=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.adb=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.cAt=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.adc=w(["S","M","\xde","M","F","F","L"],x.s)
B.cAM=w([],x.u)
B.aO=w([],x.w)
B.cAI=w([],x.Q)
B.cB3=w([],C.D("o<it<0&,jp>>"))
B.cAL=w([],C.D("o<eiI>"))
B.mG=w([],x.I)
B.adg=w([],x.jO)
B.adf=w([],C.D("o<E8>"))
B.cAJ=w([],x.iK)
B.FX=w([],x.d)
B.ade=w([],C.D("o<jq<0&>>"))
B.cAN=w([],C.D("o<+(p,C)>"))
B.cBH=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.zn=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.Gi=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.adZ=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.ae_=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cBW=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cBY=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.ae0=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.Gj=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.QW=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.ae1=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.QX=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cC2=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.ae2=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.ae3=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.Gk=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cC7=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.ae4=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.QY=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cC9=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.QZ=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.ae5=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.ae6=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cCm=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.ae7=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.ae8=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cCv=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cCE=w(["fm","em"],x.s)
B.aea=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.aeb=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cCT=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cCW=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vz=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.Gl=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vA=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cDk=w(["1T","2T","3T","4T"],x.s)
B.aeg=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cDq=w(["g","a"],x.s)
B.cDH=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cDQ=w(["dop.","odp."],x.s)
B.cE6=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.aei=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.aej=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cEe=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.aek=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.ael=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cEl=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cEm=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bt=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cEr=w(["I k.","II k.","III k.","IV k."],x.s)
B.cEs=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.aen=w(["7","1","2","3","4","5","6"],x.s)
B.cEv=w(["p.n.e.","n.e."],x.s)
B.cEz=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.aeo=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cEA=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cED=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.aep=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cEH=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.aeq=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cEI=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cEK=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cEL=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.aer=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cF9=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.aes=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cFk=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.aet=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cFn=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.aeu=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.aew=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cFv=w(["a-raok J.K.","goude J.K."],x.s)
B.aex=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.aey=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.aeA=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aeC=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.aeD=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cFA=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.Go=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cFE=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.aeF=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.aeG=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cFJ=w(["pred Kristusom","po Kristusu"],x.s)
B.cFP=w(["id","component"],x.s)
B.aeH=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.Gp=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cGe=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.aeJ=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.Gq=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cGr=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.aeK=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cGw=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.Gr=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cGx=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.aeL=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.aeM=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cGA=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cGD=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cGG=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cGK=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cGS=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cGW=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cGZ=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cH6=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.aeN=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cH9=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cHc=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.aeP=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cHg=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.aeS=w(["S","Ll","M","M","I","G","S"],x.s)
B.cHw=w(["Cyn Crist","Oed Crist"],x.s)
B.cHA=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cHC=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.aeU=w(["A","A","T","A","A","Z","A"],x.s)
B.cHM=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.Gs=w(["D","L","M","X","J","V","S"],x.s)
B.aeX=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.aeY=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cI0=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rB=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.aZC=new C.F(1,0.48627450980392156,0.3607843137254902,1,D.p)
B.cI5=w([A2.Md,A2.a_j,B.aZC],x.O)
B.pG=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.af1=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.af2=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.af3=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cIz=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.af6=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cII=w(["p\u0159. n. l.","n. l."],x.s)
B.af7=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cIO=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cIQ=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.af8=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iV=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.afb=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cJ2=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cJ3=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.Gv=w(["D","L","M","M","G","V","S"],x.s)
B.cJk=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Gw=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cJt=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.afc=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cJH=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cJM=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.Gx=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cK3=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.afh=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cKp=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cKq=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cKE=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.afi=w(["S","M","T","K","T","P","L"],x.s)
B.afk=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cKX=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.afl=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cL8=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.afm=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.afn=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cLb=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cLc=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cLd=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cLi=w(["voor Christus","na Christus"],x.s)
B.afo=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cLj=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cLk=w([12,24,32,20,12],x.n)
B.afq=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.afr=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.afs=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.R4=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.aft=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.Gy=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.afu=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mH=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cMd=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cMi=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cN3=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vC=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cNb=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.Gz=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.afA=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.afB=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.afE=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cNm=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cNq=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.afF=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cNt=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cNu=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cNx=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.afI=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.afJ=w(["pdC","ddC"],x.s)
B.cNS=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.afL=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cO_=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cO1=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.afM=w(["S","K","R","S","N","T","M"],x.s)
B.cOc=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.afN=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.afO=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cOK=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.afQ=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cOU=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cOZ=w(["miloddan avvalgi","milodiy"],x.s)
B.afS=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cP1=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.GB=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.afU=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.afV=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.afW=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cPs=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cPy=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.ag_=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.R6=w(["antes de Cristo","depois de Cristo"],x.s)
B.ag1=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cPN=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cPP=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.kb=new A.vo("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.A1=new A.vo("EXECUTION_ERROR",1,"executionError")
B.dRd=new A.vo("UNKNOWN_FUNCTION",2,"unknownFunction")
B.atB=new A.vo("UNKNOWN_ERROR",3,"unknownError")
B.dRe=new A.vo("TIMEOUT",4,"timeout")
B.t4=new A.vo("CANCELLED",5,"cancelled")
B.atA=new A.vo("DISPOSED",6,"disposed")
B.dRb=new A.vo("DUPLICATE",7,"duplicate")
B.dRf=new A.vo("TOO_MANY_PENDING",8,"tooManyPending")
B.dRc=new A.vo("NO_LISTENER",9,"noListener")
B.cQm=w([B.kb,B.A1,B.dRd,B.atB,B.dRe,B.t4,B.atA,B.dRb,B.dRf,B.dRc],C.D("o<vo>"))
B.ag6=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.ag7=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.ag8=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cQD=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cRy=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.agd=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.agf=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cSF=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cSH=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.agg=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cSM=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cSQ=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kT=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cST=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.agi=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cSW=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.agj=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.agm=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cT1=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cT6=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.agr=w(["S","M","B","T","S","H","M"],x.s)
B.cTo=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.zu=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.GD=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.agt=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ip=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cTV=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.agu=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.agw=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cU0=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cU1=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cU8=w(["1kv","2kv","3kv","4kv"],x.s)
B.cUd=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cUf=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.agA=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.GF=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.agB=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.GG=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.agC=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cUS=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cUV=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cV1=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.agE=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.GH=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cV3=w(["n","p","w","\u015b","c","p","s"],x.s)
B.GI=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.agF=w(["A","I","S","R","K","J","S"],x.s)
B.agG=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.GJ=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rH=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cV7=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pH=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cVe=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mJ=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cVm=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cVC=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.agL=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cVJ=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.agN=w(["K","N","T","A","A","J","S"],x.s)
B.agO=w(["S.M.","TM"],x.s)
B.agP=w([B.a5T,B.a5Q,B.a5U,B.PL,B.F6,B.a5R,B.a5S],x.jf)
B.cWb=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.agR=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.agS=w(["Sebelum Masehi","Masehi"],x.s)
B.GK=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cWO=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cWT=w(["e.\u0259.","y.e."],x.s)
B.GL=w(["P","E","T","K","N","R","L"],x.s)
B.agU=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cWW=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cWX=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.agV=w(["D","L","M","C","D","A","S"],x.s)
B.agW=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.agX=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cX1=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cX2=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.GM=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jH=w(["Before Christ","Anno Domini"],x.s)
B.cXk=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.agZ=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.ah0=w(["I","A","A","A","O","O","L"],x.s)
B.cXY=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cY5=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cY6=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.ah2=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.ah3=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cY7=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cYa=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cYe=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cYh=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.ah5=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.zw=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.ah7=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.ah8=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cYv=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cYx=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.ah9=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.aha=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cYH=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cYI=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.ahc=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cZ1=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.ahh=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.ahi=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.ahk=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cZc=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.ahl=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.dfO={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cR3=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.cfU=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.cgm=w(["1\xba","186","421","927","1228","1511"],x.s)
B.cp8=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c6d=w(["1\xba","485","489","994","1015"],x.s)
B.cqF=w(["5\xba","158","310","312","386"],x.s)
B.cVT=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cn2=w(["3\xba","97","106","142","150"],x.s)
B.cUu=w(["1\xba","4\xba","18","103","112"],x.s)
B.cA4=w(["1\xba","7\xba","22","34"],x.s)
B.d0L=new C.a6(B.dfO,[B.cR3,B.cfU,B.cgm,B.cp8,B.c6d,B.cqF,B.cVT,B.cn2,B.cUu,B.cA4],C.D("a6<c,K<c>>"))
B.dfi={"v0.9":0,"v0.9.1":1}
B.aui=new C.c1(B.dfi,2,x.M)
B.dh9={"1.0":0}
B.aup=new C.c1(B.dh9,1,x.M)
B.d0O=new C.dz([B.tA,B.aui,B.Kk,B.aui,B.bS,B.aup],C.D("dz<km,cv<c>>"))
B.df8={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.dhc={"0.8":0}
B.dT3=new C.c1(B.dhc,1,x.M)
B.dfZ={"0.9":0,"0.9.1":1}
B.dTE=new C.c1(B.dfZ,2,x.M)
B.dgO={"0.9.1":0,"0.9":1}
B.dTk=new C.c1(B.dgO,2,x.M)
B.d0W=new C.a6(B.df8,[B.dT3,B.dTE,B.dTk,B.aup],C.D("a6<c,cv<c>>"))
B.dhm={accessibility:0,metadata:1,checks:2}
B.o4={$ref:0}
B.d2I=new C.a6(B.o4,[y.w],x.J)
B.deA={type:0,properties:1,additionalProperties:2}
B.ano={extensions:0}
B.amC=new C.a6(D.zO,["object"],x.m)
B.d6E=new C.a6(B.ano,[B.amC],x.g8)
B.d0V=new C.a6(B.deA,["object",B.d6E,!1],x.J)
B.dhv={type:0,items:1}
B.d2H=new C.a6(B.o4,["common_types.json#/$defs/CheckRule"],x.m)
B.d8b=new C.a6(B.dhv,["array",B.d2H],x.J)
B.amn=new C.a6(B.dhm,[B.d2I,B.d0V,B.d8b],C.D("a6<c,S<c,T?>>"))
B.deH={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.d1C=new C.a6(B.deH,["~0","~1","~2","~3","~4","~5"],x.m)
B.hH={type:0,properties:1,required:2}
B.deW={component:0,url:1,description:2,weight:3}
B.hg={const:0}
B.d33=new C.a6(B.hg,["AudioPlayer"],x.J)
B.Hk={$ref:0,description:1,"x-a2ui-url-context":2}
B.d8T=new C.a6(B.Hk,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zN={description:0,$ref:1}
B.d7I=new C.a6(B.zN,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.dfw={type:0,description:1,catalogDefRef:2}
B.hE=new C.a6(B.dfw,["number",y.v,"#/$defs/Weight"],x.J)
B.d27=new C.a6(B.deW,[B.d33,B.d8T,B.d7I,B.hE],x.J)
B.Qz=w(["component","url"],x.c)
B.d1H=new C.a6(B.hH,["object",B.d27,B.Qz],x.J)
B.dg0={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.d38=new C.a6(B.hg,["Image"],x.J)
B.d8S=new C.a6(B.Hk,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dn={$ref:0,description:1}
B.d7e=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.jL={type:0,description:1,enum:2,default:3}
B.c7t=w(["contain","cover","fill","none","scaleDown"],x.c)
B.d3B=new C.a6(B.jL,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c7t,"fill"],x.J)
B.cXS=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.d3y=new C.a6(B.jL,["string","A hint for the image size and style.",B.cXS,"mediumFeature"],x.J)
B.d5_=new C.a6(B.dg0,[B.d38,B.d8S,B.d7e,B.d3B,B.d3y,B.hE],x.J)
B.d1L=new C.a6(B.hH,["object",B.d5_,B.Qz],x.J)
B.dgz={component:0,name:1,weight:2}
B.d36=new C.a6(B.hg,["Icon"],x.J)
B.S4={description:0,oneOf:1}
B.dht={type:0,enum:1}
B.cPi=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.d0A=new C.a6(B.dht,["string",B.cPi],x.J)
B.S3={type:0,properties:1,required:2,additionalProperties:3}
B.dhj={svgPath:0}
B.H2=new C.a6(B.o4,["common_types.json#/$defs/DynamicString"],x.J)
B.d90=new C.a6(B.dhj,[B.H2],x.J)
B.cSj=w(["svgPath"],x.c)
B.d1y=new C.a6(B.S3,["object",B.d90,B.cSj,!1],x.J)
B.Ru=new C.a6(B.o4,["common_types.json#/$defs/DataBinding"],x.J)
B.chX=w([B.d0A,B.d1y,B.Ru],x.c)
B.d0S=new C.a6(B.S4,["The name of the icon to display.",B.chX],x.J)
B.d3e=new C.a6(B.dgz,[B.d36,B.d0S,B.hE],x.J)
B.cxW=w(["component","name"],x.c)
B.d1M=new C.a6(B.hH,["object",B.d3e,B.cxW],x.J)
B.dgd={component:0,tabs:1,weight:2}
B.d31=new C.a6(B.hg,["Tabs"],x.J)
B.deg={type:0,description:1,minItems:2,items:3}
B.dhq={title:0,child:1}
B.d7J=new C.a6(B.zN,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.d7l=new C.a6(B.dn,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d8K=new C.a6(B.dhq,[B.d7J,B.d7l],x.J)
B.cTm=w(["title","child"],x.c)
B.d1z=new C.a6(B.S3,["object",B.d8K,B.cTm,!1],x.J)
B.d2z=new C.a6(B.deg,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.d1z],x.J)
B.d3g=new C.a6(B.dgd,[B.d31,B.d2z,B.hE],x.J)
B.cxY=w(["component","tabs"],x.c)
B.d1N=new C.a6(B.hH,["object",B.d3g,B.cxY],x.J)
B.dhG={component:0,children:1,direction:2,align:3,weight:4}
B.d2W=new C.a6(B.hg,["List"],x.J)
B.d7K=new C.a6(B.zN,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cVo=w(["vertical","horizontal"],x.c)
B.d3A=new C.a6(B.jL,["string","The direction in which the list items are laid out.",B.cVo,"vertical"],x.J)
B.agb=w(["start","center","end","stretch"],x.c)
B.d3t=new C.a6(B.jL,["string","Defines the alignment of children along the cross axis.",B.agb,"stretch"],x.J)
B.d1t=new C.a6(B.dhG,[B.d2W,B.d7K,B.d3A,B.d3t,B.hE],x.J)
B.Qy=w(["component","children"],x.c)
B.d1O=new C.a6(B.hH,["object",B.d1t,B.Qy],x.J)
B.dhJ={component:0,text:1,variant:2,weight:3}
B.d3_=new C.a6(B.hg,["Text"],x.J)
B.d7k=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cx5=w(["caption","body"],x.c)
B.d3w=new C.a6(B.jL,["string","A hint for the base text style.",B.cx5,"body"],x.J)
B.d2N=new C.a6(B.dhJ,[B.d3_,B.d7k,B.d3w,B.hE],x.J)
B.cxZ=w(["component","text"],x.c)
B.d1P=new C.a6(B.hH,["object",B.d2N,B.cxZ],x.J)
B.dhC={valid:0}
B.d6M=new C.a6(D.zO,["boolean"],x.m)
B.d81=new C.a6(B.dhC,[B.d6M],x.g8)
B.cV9=w(["valid"],x.s)
B.d1Q=new C.a6(B.hH,["object",B.d81,B.cV9],x.J)
B.dfg={"@call":0,args:1}
B.dhw={type:0,not:1}
B.d34=new C.a6(B.hg,["@index"],x.m)
B.d4A=new C.a6(B.dhw,["string",B.d34],C.D("a6<c,T>"))
B.d4Z=new C.a6(B.dfg,[B.d4A,B.amC],C.D("a6<c,S<c,T>>"))
B.cuY=w(["@call"],x.s)
B.d1R=new C.a6(B.hH,["object",B.d4Z,B.cuY],x.J)
B.dgK={component:0,trigger:1,content:2,weight:3}
B.d35=new C.a6(B.hg,["Modal"],x.J)
B.d76=new C.a6(B.dn,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.d7d=new C.a6(B.dn,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d93=new C.a6(B.dgK,[B.d35,B.d76,B.d7d,B.hE],x.J)
B.cy_=w(["component","trigger","content"],x.c)
B.d1S=new C.a6(B.hH,["object",B.d93,B.cy_],x.J)
B.dhW={component:0,url:1,posterUrl:2,weight:3}
B.d39=new C.a6(B.hg,["Video"],x.J)
B.d8Q=new C.a6(B.Hk,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d8R=new C.a6(B.Hk,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.d1Z=new C.a6(B.dhW,[B.d39,B.d8Q,B.d8R,B.hE],x.J)
B.d1V=new C.a6(B.hH,["object",B.d1Z,B.Qz],x.J)
B.deD={component:0,axis:1,weight:2}
B.d2T=new C.a6(B.hg,["Divider"],x.J)
B.cF4=w(["horizontal","vertical"],x.c)
B.d3u=new C.a6(B.jL,["string","The orientation of the divider.",B.cF4,"horizontal"],x.J)
B.d57=new C.a6(B.deD,[B.d2T,B.d3u,B.hE],x.J)
B.cxT=w(["component"],x.c)
B.d1X=new C.a6(B.hH,["object",B.d57,B.cxT],x.J)
B.der={component:0,child:1,weight:2}
B.d2Y=new C.a6(B.hg,["Card"],x.J)
B.d79=new C.a6(B.dn,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.d6J=new C.a6(B.der,[B.d2Y,B.d79,B.hE],x.J)
B.cxU=w(["component","child"],x.c)
B.d1Y=new C.a6(B.hH,["object",B.d6J,B.cxU],x.J)
B.deK={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.amv=new C.a6(B.deK,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zP={type:0,allOf:1}
B.vI=new C.a6(B.o4,["common_types.json#/$defs/Checkable"],x.J)
B.deR={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.d2U=new C.a6(B.hg,["DateTimeInput"],x.J)
B.d7i=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.Hj={type:0,description:1,default:2}
B.d0v=new C.a6(B.Hj,["boolean","If true, allows the user to select a date.",!1],x.J)
B.d0x=new C.a6(B.Hj,["boolean","If true, allows the user to select a time.",!1],x.J)
B.ann={allOf:0,description:1}
B.dgt={if:0,then:1}
B.Ry=new C.a6(D.zO,["string"],x.J)
B.dgZ={oneOf:0}
B.S5={format:0}
B.d13=new C.a6(B.S5,["date"],x.J)
B.d14=new C.a6(B.S5,["time"],x.J)
B.d12=new C.a6(B.S5,["date-time"],x.J)
B.chP=w([B.d13,B.d14,B.d12],x.c)
B.d2_=new C.a6(B.dgZ,[B.chP],x.J)
B.d1q=new C.a6(B.dgt,[B.Ry,B.d2_],x.J)
B.aa_=w([B.H2,B.d1q],x.c)
B.d7Q=new C.a6(B.ann,[B.aa_,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d7P=new C.a6(B.ann,[B.aa_,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.amL=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d8E=new C.a6(B.deR,[B.d2U,B.d7i,B.d0v,B.d0x,B.d7Q,B.d7P,B.amL,B.hE],x.J)
B.cy0=w(["component","value"],x.c)
B.d1J=new C.a6(B.hH,["object",B.d8E,B.cy0],x.J)
B.ckV=w([B.vI,B.d1J],x.c)
B.d5a=new C.a6(B.zP,["object",B.ckV],x.J)
B.deJ={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.d2S=new C.a6(B.hg,["Slider"],x.J)
B.d7p=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.d0u=new C.a6(B.Hj,["number","The minimum value of the slider.",0],x.J)
B.vQ={type:0,description:1}
B.d3m=new C.a6(B.vQ,["number","The maximum value of the slider."],x.J)
B.d7m=new C.a6(B.dn,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.S2={type:0,minimum:1,description:2}
B.d56=new C.a6(B.S2,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d8U=new C.a6(B.deJ,[B.d2S,B.d7p,B.d0u,B.d3m,B.d7m,B.d56,B.hE],x.J)
B.cy1=w(["component","value","max"],x.c)
B.d1T=new C.a6(B.hH,["object",B.d8U,B.cy1],x.J)
B.ckX=w([B.vI,B.d1T],x.c)
B.d5b=new C.a6(B.zP,["object",B.ckX],x.J)
B.deZ={component:0,child:1,variant:2,action:3,weight:4}
B.d2X=new C.a6(B.hg,["Button"],x.J)
B.d7j=new C.a6(B.dn,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.czc=w(["default","primary","borderless"],x.c)
B.d3v=new C.a6(B.jL,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.czc,"default"],x.J)
B.d2J=new C.a6(B.o4,["common_types.json#/$defs/Action"],x.J)
B.d2A=new C.a6(B.deZ,[B.d2X,B.d7j,B.d3v,B.d2J,B.hE],x.J)
B.cxV=w(["component","child","action"],x.c)
B.d1I=new C.a6(B.hH,["object",B.d2A,B.cxV],x.J)
B.ckU=w([B.vI,B.d1I],x.c)
B.d5c=new C.a6(B.zP,["object",B.ckU],x.J)
B.dft={component:0,label:1,value:2,weight:3}
B.d32=new C.a6(B.hg,["CheckBox"],x.J)
B.d7n=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.d7f=new C.a6(B.dn,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.d1v=new C.a6(B.dft,[B.d32,B.d7n,B.d7f,B.hE],x.J)
B.acV=w(["component","label","value"],x.c)
B.d1K=new C.a6(B.hH,["object",B.d1v,B.acV],x.J)
B.ckW=w([B.vI,B.d1K],x.c)
B.d5d=new C.a6(B.zP,["object",B.ckW],x.J)
B.dhs={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.d2Z=new C.a6(B.hg,["TextField"],x.J)
B.d7o=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d7w=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cJ7=w(["longText","number","shortText","obscured"],x.c)
B.d3q=new C.a6(B.jL,["string","The type of input field to display.",B.cJ7,"shortText"],x.J)
B.d6z=new C.a6(B.dhs,[B.d2Z,B.amL,B.d7o,B.d7w,B.d3q,B.hE],x.J)
B.d1U=new C.a6(B.hH,["object",B.d6z,B.acV],x.J)
B.ckY=w([B.vI,B.d1U],x.c)
B.d5e=new C.a6(B.zP,["object",B.ckY],x.J)
B.anr={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.anp={value:0,min:1,max:2}
B.d6K=new C.a6(D.zO,["array"],x.J)
B.amp=new C.a6(B.o4,["common_types.json#/$defs/FunctionCall"],x.J)
B.ceE=w([B.Ry,B.d6K,B.Ru,B.amp],x.c)
B.d0Q=new C.a6(B.S4,["The string or array whose length to check.",B.ceE],x.J)
B.d54=new C.a6(B.S2,["integer",0,"The minimum allowed length."],x.J)
B.d55=new C.a6(B.S2,["integer",0,"The maximum allowed length."],x.J)
B.d8_=new C.a6(B.anp,[B.d0Q,B.d54,B.d55],x.J)
B.vD=w(["value"],x.c)
B.anq={required:0}
B.cKa=w(["min"],x.c)
B.d7T=new C.a6(B.anq,[B.cKa],x.J)
B.cJL=w(["max"],x.c)
B.d7U=new C.a6(B.anq,[B.cJL],x.J)
B.aa0=w([B.d7T,B.d7U],x.c)
B.d6c=new C.a6(B.anr,["object",B.d8_,B.vD,B.aa0,!1],x.J)
B.d2K=new C.a6(B.o4,["common_types.json#/$defs/DynamicNumber"],x.J)
B.d3i=new C.a6(B.vQ,["number","The minimum allowed value."],x.J)
B.d3j=new C.a6(B.vQ,["number","The maximum allowed value."],x.J)
B.d7Z=new C.a6(B.anp,[B.d2K,B.d3i,B.d3j],x.J)
B.d6d=new C.a6(B.anr,["object",B.d7Z,B.vD,B.aa0,!1],x.J)
B.d6N=new C.a6(D.cG,[],C.D("a6<c,uD>"))
B.zJ=new C.a6(D.cG,[],C.D("a6<c,vk>"))
B.mM=new C.a6(D.cG,[],x.J)
B.d73=new C.dz([E.Av,"Toque para iniciar",E.of,"Conectando com o professor\u2026",E.l1,"Ouvindo voc\xea\u2026",E.j3,"Professor explicando\u2026",E.wn,"Ocorreu um erro",E.tf,"Sess\xe3o encerrada"],C.D("dz<rJ,c>"))
B.dgv={invalidFunctionCall:0}
B.RB=new C.a6(B.dgv,[!0],x.jk)
B.amM=new C.dz([B.a2g,"Pronto",B.a2h,"Ouvindo",B.a2i,"Pensando",B.a2j,"Falando"],C.D("dz<P1,c>"))
B.mP={type:0,properties:1,required:2,unevaluatedProperties:3}
B.dex={value:0,currency:1,decimals:2,grouping:3}
B.d75=new C.a6(B.dn,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.d7h=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.amK=new C.a6(B.dn,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.amJ=new C.a6(B.dn,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.d1E=new C.a6(B.dex,[B.d75,B.d7h,B.amK,B.amJ],x.J)
B.cys=w(["currency","value"],x.c)
B.d7A=new C.a6(B.mP,["object",B.d1E,B.cys,!1],x.J)
B.Ho={value:0}
B.dga={description:0}
B.d0M=new C.a6(B.dga,["The value to check."],x.J)
B.d0E=new C.a6(B.Ho,[B.d0M],x.J)
B.d7B=new C.a6(B.mP,["object",B.d0E,B.vD,!1],x.J)
B.d0D=new C.a6(B.Ho,[B.H2],x.J)
B.amR=new C.a6(B.mP,["object",B.d0D,B.vD,!1],x.J)
B.dhF={values:0}
B.dfh={type:0,description:1,items:2,minItems:3}
B.d2L=new C.a6(B.o4,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d8J=new C.a6(B.dfh,["array","The list of boolean values to evaluate.",B.d2L,2],x.J)
B.d2M=new C.a6(B.dhF,[B.d8J],x.J)
B.cVc=w(["values"],x.c)
B.amS=new C.a6(B.mP,["object",B.d2M,B.cVc,!1],x.J)
B.dhA={url:0}
B.dhu={type:0,format:1}
B.d6b=new C.a6(B.dhu,["string","uri"],x.J)
B.cD4=w([B.d6b,B.Ru,B.amp],x.c)
B.d0R=new C.a6(B.S4,["The URL to open.",B.cD4],x.J)
B.d8O=new C.a6(B.dhA,[B.d0R],x.J)
B.cUp=w(["url"],x.c)
B.d7C=new C.a6(B.mP,["object",B.d8O,B.cUp,!1],x.J)
B.dhE={value:0,pattern:1}
B.d3n=new C.a6(B.vQ,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.d0N=new C.a6(B.dhE,[B.H2,B.d3n],x.J)
B.cVb=w(["value","pattern"],x.c)
B.d7D=new C.a6(B.mP,["object",B.d0N,B.cVb,!1],x.J)
B.d7v=new C.a6(B.dn,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.d0B=new C.a6(B.Ho,[B.d7v],x.J)
B.d7E=new C.a6(B.mP,["object",B.d0B,B.vD,!1],x.J)
B.dfl={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.d7q=new C.a6(B.dn,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.d7c=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d7s=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.d7g=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d7t=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.d7b=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d7u=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.d0F=new C.a6(B.dfl,[B.d7q,B.d7c,B.d7s,B.d7g,B.d7t,B.d7b,B.d7u],x.J)
B.cVa=w(["value","other"],x.c)
B.d7F=new C.a6(B.mP,["object",B.d0F,B.cVa,!1],x.J)
B.dhD={value:0,format:1}
B.d78=new C.a6(B.dn,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.d77=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.d72=new C.a6(B.dhD,[B.d78,B.d77],x.J)
B.cCG=w(["format","value"],x.c)
B.d7G=new C.a6(B.mP,["object",B.d72,B.cCG,!1],x.J)
B.ded={value:0,decimals:1,grouping:2}
B.d7a=new C.a6(B.dn,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d8Z=new C.a6(B.ded,[B.d7a,B.amK,B.amJ],x.J)
B.d7H=new C.a6(B.mP,["object",B.d8Z,B.vD,!1],x.J)
B.anh={type:0,description:1,properties:2,required:3}
B.anm={component:0,children:1,justify:2,align:3,weight:4}
B.d30=new C.a6(B.hg,["Column"],x.J)
B.amT=new C.a6(B.zN,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cjg=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.d3p=new C.a6(B.jL,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cjg,"start"],x.J)
B.cxl=w(["center","end","start","stretch"],x.c)
B.d3s=new C.a6(B.jL,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cxl,"stretch"],x.J)
B.d52=new C.a6(B.anm,[B.d30,B.amT,B.d3p,B.d3s,B.hE],x.J)
B.d7R=new C.a6(B.anh,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.d52,B.Qy],x.J)
B.d37=new C.a6(B.hg,["Row"],x.J)
B.crP=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.d3x=new C.a6(B.jL,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.crP,"start"],x.J)
B.d3r=new C.a6(B.jL,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.agb,"stretch"],x.J)
B.d53=new C.a6(B.anm,[B.d37,B.amT,B.d3x,B.d3r,B.hE],x.J)
B.d7S=new C.a6(B.anh,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.d53,B.Qy],x.J)
B.dfQ={Weight:0}
B.d3k=new C.a6(B.vQ,["number",y.v],x.J)
B.d8a=new C.a6(B.dfQ,[B.d3k],x.J)
B.dhB={type:0,description:1,allOf:2}
B.dgY={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.d2V=new C.a6(B.hg,["ChoicePicker"],x.J)
B.d7r=new C.a6(B.dn,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cQP=w(["multipleSelection","mutuallyExclusive"],x.c)
B.d3o=new C.a6(B.jL,["string","A hint for how the choice picker should be displayed and behave.",B.cQP,"mutuallyExclusive"],x.J)
B.dew={type:0,description:1,items:2}
B.dgG={label:0,value:1}
B.d7L=new C.a6(B.zN,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.d3l=new C.a6(B.vQ,["string","The stable value associated with this option."],x.J)
B.d8I=new C.a6(B.dgG,[B.d7L,B.d3l],x.J)
B.cIR=w(["label","value"],x.c)
B.d1A=new C.a6(B.S3,["object",B.d8I,B.cIR,!1],x.J)
B.d2G=new C.a6(B.dew,["array","The list of available options to choose from.",B.d1A],x.J)
B.d74=new C.a6(B.dn,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cxt=w(["checkbox","chips"],x.c)
B.d3z=new C.a6(B.jL,["string","The display style of the component.",B.cxt,"checkbox"],x.J)
B.d0w=new C.a6(B.Hj,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d7x=new C.a6(B.dgY,[B.d2V,B.d7r,B.d3o,B.d2G,B.d74,B.d3z,B.d0w,B.hE],x.J)
B.cxX=w(["component","options","value"],x.c)
B.d1W=new C.a6(B.hH,["object",B.d7x,B.cxX],x.J)
B.ckZ=w([B.vI,B.d1W],x.c)
B.d8P=new C.a6(B.dhB,["object","A component that allows selecting one or more options from a list.",B.ckZ],x.J)
B.dhO={t:0,n:1,r:2,f:3,v:4}
B.d8Y=new C.a6(B.dhO,[9,10,13,12,11],C.D("a6<c,p>"))
B.ddc=new A.Qg("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.ddd=new A.Qg("MEDIA_RESOLUTION_HIGH",3,"high")
B.dde=new A.Qg("MEDIA_RESOLUTION_LOW",1,"low")
B.ddf=new A.Qg("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.ddg=new A.Qg("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.ddm=new AV.EK(A7.bE,"Ouvindo voc\xea no Professor",null)
B.Ha=new C.Z6(0,"escolha")
B.iW=new C.Z6(1,"camera")
B.rT=new C.Z6(3,"leis")
B.Hi=new A.Zi("cyclic",3,"cyclic")
B.S_=new A.Zi("pending",1,"pending")
B.o3=new A.Zi("resolved",0,"resolved")
B.S0=new A.Zi("unknown-type",2,"unknownType")
B.dle=new C.q(0.35,-0.12)
B.dmb=new A.Zm("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.dmc=new A.Zm("OUTCOME_FAILED",2,"failed")
B.dmd=new A.Zm("OUTCOME_OK",1,"ok")
B.aod=new A.Zm("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b7o=new C.P(16,18,16,6)
B.e4w=new C.v(!0,D.ca,null,null,null,null,12,D.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.emo=new C.H("Conversas passadas",null,B.e4w,null,null,null,null,null,null,null,null)
B.dmw=new C.B(B.b7o,B.emo,null)
B.eoZ=new C.H("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Ak.AY,null,null,null,null,null,null,null,null)
B.dng=new C.B(D.af,B.eoZ,null)
B.b7v=new C.P(16,32,16,32)
B.ewg=new C.H("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.f8,D.I,null,null,null,null,null,null,null)
B.dnM=new C.B(B.b7v,B.ewg,null)
B.Sy=new A.yV(0,"ZERO")
B.dN=new A.yV(1,"ONE")
B.t0=new A.yV(2,"TWO")
B.ka=new A.yV(3,"FEW")
B.jM=new A.yV(4,"MANY")
B.dE=new A.yV(5,"OTHER")
B.dWT=new C.aa(14,14,D.oM,null)
B.eo8=new C.H("Conectando\u2026",null,Az.oj,null,null,null,null,null,null,null,null)
B.aSF=new B5.X_(B.dWT,B.eo8,null,L.n8,G.hb,null,null)
B.aRo=new C.cS(D.v,null,null,B.aSF,null)
B.dAg=new C.dA(0,110,0,null,null,null,B.aRo,null)
B.cpG=w([D.xX,D.K,D.qB],x.O)
B.c3R=new C.b1(D.aR,D.aU,D.P,B.cpG,D.ze,null)
B.aLJ=new C.u(null,null,null,null,null,B.c3R,D.l)
B.b2Y=new C.cd(B.aLJ,D.ax,null,null)
B.bBB=new C.dR(!0,B.b2Y,null)
B.dAi=new C.dA(0,0,0,0,null,null,B.bBB,null)
B.csZ=w([A_.CH,D.uh,D.xX],x.O)
B.c3q=new C.b1(D.aU,D.aR,D.P,B.csZ,AC.rv,null)
B.aKF=new C.u(null,null,null,null,null,B.c3q,D.l)
B.b3i=new C.cd(B.aKF,D.ax,null,null)
B.dAp=new C.dA(0,0,0,0,null,null,B.b3i,null)
B.dAW=new F.tE(y.K)
B.dAX=new F.tE("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dAZ=new F.tE("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dBU=new C.W(0,!1)
B.dFs=new C.W("accessibility","accessibility")
B.dFR=new C.W("checks","checks")
B.dGY=new C.anz(!0,null)
B.dH5=new C.W("metadata","metadata")
B.dLK=new C.aK("root",null,null)
B.dMB=new C.d6([null,B.dLK,"root","/"])
B.dOt=new A.R7("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dOu=new A.R7("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dOv=new A.R7("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dOw=new A.R7("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.atn=new A.R7("PATTERN_TOO_LONG",0,"patternTooLong")
B.atr=new A.m0(null)
B.fvI=new A.a3x(10,null)
B.ekK=new C.H("Ao vivo \xb7 encerrar",null,null,null,null,null,D.y,null,1,null,null)
B.bds=new C.bU(1,D.ar,B.ekK,null)
B.cl3=w([B.fvI,D.N,B.bds],x.p)
B.dQ2=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.cl3,null)
B.aSP=new C.ij(2,null,null,null,null,B.oV,null,null,null,null)
B.dX3=new C.aa(14,14,B.aSP,null)
B.efQ=new C.v(!0,B.oV,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.erQ=new C.H("Carregando reda\xe7\xe3o do artigo\u2026",null,B.efQ,null,null,null,D.y,null,1,null,null)
B.bdv=new C.bU(1,D.ar,B.erQ,null)
B.cs1=w([B.dX3,D.N,B.bdv],x.p)
B.dQc=new C.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,B.cs1,null)
B.epG=new C.H("Conectando\u2026",null,null,null,null,null,D.y,null,1,null,null)
B.bde=new C.bU(1,D.ar,B.epG,null)
B.cq8=w([D.td,D.N,B.bde],x.p)
B.atz=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.cq8,null)
B.fvJ=new A.a3x(8,null)
B.eqy=new C.H("AO VIVO",null,A4.mW,null,null,null,null,null,null,null,null)
B.c7K=w([B.fvJ,D.aY,B.eqy],x.p)
B.dQP=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.c7K,null)
B.dgr={icon:0,avatar:1}
B.dSU=new C.c1(B.dgr,2,x.M)
B.dfC={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dSX=new C.c1(B.dfC,14,x.M)
B.dhI={http:0,https:1,mailto:2,tel:3}
B.dSY=new C.c1(B.dhI,4,x.M)
B.dgc={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.Ac=new C.c1(B.dgc,8,x.M)
B.del={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dT0=new C.c1(B.del,4,x.M)
B.dgs={id:0,component:1}
B.dT7=new C.c1(B.dgs,2,x.M)
B.dgq={functionCallId:0,value:1,error:2}
B.dTc=new C.c1(B.dgq,3,x.M)
B.dec={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dTg=new C.c1(B.dec,3,x.M)
B.dhK={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dTi=new C.c1(B.dhK,6,x.M)
B.dfz={surfaceId:0,path:1,value:2}
B.dTj=new C.c1(B.dfz,3,x.M)
B.dhi={surfaceId:0,components:1}
B.dTm=new C.c1(B.dhi,2,x.M)
B.des={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.I8=new C.c1(B.des,19,x.M)
B.dfV={surfaceId:0,functionCallId:1,callFunction:2}
B.dTr=new C.c1(B.dfV,3,x.M)
B.dg6={code:0,message:1}
B.dTt=new C.c1(B.dg6,2,x.M)
B.dgQ={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dTv=new C.c1(B.dgQ,14,x.M)
B.dTw=new C.i9([B.tA,B.Kk],C.D("i9<km>"))
B.dgD={allOf:0,properties:1,required:2,description:3}
B.dTx=new C.c1(B.dgD,4,x.M)
B.df4={"@call":0,catalogId:1,args:2}
B.aun=new C.c1(B.df4,3,x.M)
B.dgh={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dTz=new C.c1(B.dgh,5,x.M)
B.den={"@path":0,"@call":1}
B.I9=new C.c1(B.den,2,x.M)
B.dTF=new C.c1(B.ano,1,x.M)
B.dTP=new C.c1(D.cG,0,C.D("c1<T>"))
B.deI={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dTR=new C.c1(B.deI,7,x.M)
B.dfY={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dTU=new C.c1(B.dfY,4,x.M)
B.dfH={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dTW=new C.c1(B.dfH,9,x.M)
B.dU_=new C.c1(B.Ho,1,x.M)
B.dhe={const:0,default:1,enum:2,examples:3}
B.dU1=new C.c1(B.dhe,4,x.M)
B.dfj={callRendererFunction:0,agentFunctionResponse:1}
B.dU2=new C.c1(B.dfj,2,x.M)
B.deq={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dU6=new C.c1(B.deq,21,x.M)
B.dhh={surfaceId:0}
B.dUa=new C.c1(B.dhh,1,x.M)
B.dUb=new C.i9(["__proto__","constructor","prototype"],C.D("i9<c>"))
B.dfT={theme:0,anyComponent:1,anyFunction:2}
B.aut=new C.c1(B.dfT,3,x.M)
B.dgW={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dUg=new C.c1(B.dgW,4,x.M)
B.dgn={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dUh=new C.c1(B.dgn,9,x.M)
B.deL={theme:0,styles:1,themeSchema:2}
B.dUj=new C.c1(B.deL,3,x.M)
B.det={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dUm=new C.c1(B.det,15,x.M)
B.dfp={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dUq=new C.c1(B.dfp,2,x.M)
B.dgk={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dUs=new C.c1(B.dgk,4,x.M)
B.deh={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dUt=new C.c1(B.deh,4,x.M)
B.dWJ=new C.aa(40,null,null,null)
B.bzO=new C.a9(D.cQ,20,D.a5,null,null,null)
B.dWW=new C.aa(44,44,B.bzO,null)
B.dX0=new C.aa(16,16,AX.Lh,null)
B.dXb=new C.aa(32,32,Ao.a4W,null)
B.bzs=new C.a9(D.cQ,16,D.ca,null,null,null)
B.dXi=new C.aa(32,32,B.bzs,null)
B.bwJ=new C.a9(AQ.mq,20,D.a5,null,null,null)
B.dXC=new C.aa(48,48,B.bwJ,null)
B.eqE=new C.H("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dYF=new C.ey(B.eqE,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.emg=new C.H("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dYW=new C.ey(B.emg,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.avx=new A.ag4(0,"None")
B.IF=new A.ag4(1,"Alphabetic")
B.U1=new A.ag4(2,"Numeric")
B.avC=new C.mA("preact-signals")
B.dZC=new C.mA("Intl.locale")
B.e_3=new A.bUM(0,"generateContent")
B.e0M=new C.bq("\u2022 ",null,null,D.a4,null,null,"",null,null,null,null)
B.e0P=new C.bq("",null,null,D.a4,null,null,null,null,null,null,null)
B.e1W=new C.v(!0,D.a6,null,null,null,null,11,D.V,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4P=new C.v(!0,B.oV,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ax3=new C.v(!0,D.f,null,null,null,null,12,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6l=new C.v(!0,D.f,null,"PlusJakartaSans",null,null,14,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e7U=new C.v(!0,D.f0,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e87=new C.v(!0,B.oV,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.axo=new C.v(!0,B.oV,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8P=new C.v(!0,D.f0,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaQ=new C.v(!0,D.f,null,"PlusJakartaSans",null,null,15,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecz=new C.v(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecN=new C.v(!0,D.bk,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecV=new C.v(!0,D.ca,null,null,null,null,12,null,D.bF,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eg5=new C.v(!0,D.jj,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eiq=new C.H("Aponte para o livro, slide ou caderno",null,AP.ea,D.I,null,null,null,null,null,null,null)
B.ejE=new C.H("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.ejP=new C.H("Alterar Artigo",null,D.q0,null,null,null,null,null,null,null,null)
B.ekj=new C.H("Agora n\xe3o",null,U.V4,null,null,null,null,null,null,null,null)
B.ekN=new C.H("Professor ao vivo por IA",null,B7.IW,D.I,null,null,null,null,null,null,null)
B.ekU=new C.H("Artigos mais estudados:",null,B.axo,null,null,null,null,null,null,null,null)
B.emm=new C.H("TXT",null,null,null,null,null,null,null,null,null,null)
B.ecI=new C.v(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eo1=new C.H("Explica\xe7\xe3o salva",null,B.ecI,null,null,null,null,null,null,null,null)
B.eoi=new C.H("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.awZ,null,null,null,null,null,null,null,null)
B.e6K=new C.v(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.epz=new C.H("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.e6K,null,null,null,null,null,null,null,null)
B.eeG=new C.v(!0,D.f,null,"PlusJakartaSans",null,null,16,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.Ql,null,null,null)
B.epU=new C.H("PROFESSOR",null,B.eeG,null,null,null,null,null,null,null,null)
B.e4Y=new C.v(!0,D.ca,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eq5=new C.H("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.e4Y,null,null,null,null,null,null,null,null)
B.erO=new C.H("Professor Jur\xeddico IA",null,Ah.Jl,D.I,null,null,null,null,null,null,null)
B.etg=new C.H("Conversa pausada",null,U.V4,D.I,null,null,null,null,null,null,null)
B.e7x=new C.v(!0,D.ca,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.etV=new C.H("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.e7x,D.I,null,null,null,null,null,null,null)
B.etX=new C.H("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.eup=new C.H("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.euy=new C.H("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.fc9=C.cX("JQ")
B.fco=C.cX("m0<@>")
B.fcC=C.cX("a1O<@>")
B.fcJ=C.cX("@")
B.fdc=new A.T_("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.azV=new A.T_("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.fdd=new A.T_("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.fde=new A.T_("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.fdf=new A.T_("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.azW=new A.a1x(!0,!0,!0,!1,null)
B.fyu=new A.a1x(!1,!1,!1,!1,null)
B.fdk=new A.a1x(!0,!0,!0,!0,null)
B.fds=new A.iF(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wL=new A.iF(!0,null,null,null)
B.fel=new C.z("professor-nova-conversa",x.Z)
B.fhv=new C.z("professor-leis-busca",x.Z)
B.fiZ=new C.z("professor-personagem-central",x.Z)
B.flI=new C.z("professor-leis-artigo",x.Z)
B.fm7=new C.z("professor-menu-conversas",x.Z)
B.fl=new A.aUs("failed")
B.ou=new A.aUs("pending")
B.fvg=new A.a3k(!1,null)
B.fvh=new A.a3k(!0,null)})();(function staticFields(){$.eqm=null
$.eqn=null
$.eqo=null
$.eqp=null
$.eb3=C.vE("_lastQuoRemDigits")
$.eb4=C.vE("_lastQuoRemUsed")
$.aid=C.vE("_lastRemUsed")
$.eb5=C.vE("_lastRem_nsh")
$.etf=null
$.ik=0
$.OY=B.avx
$.e8F=C.J(x.N,C.D("aB5"))
$.euV=!1
$.ekm=C.J(x.N,x.r)
$.e9u=C.J(x.N,C.D("qv<c?>"))
$.elY=C.J(x.N,C.D("Qi"))
$.elZ=C.J(x.N,C.D("a4F"))
$.e9v=C.J(x.N,C.D("fka"))
$.el8=null
$.el7=null
$.etm=null
$.jZ=0
$.kx=0
$.f1U=null
$.lk=0
$.Ht=0
$.dUJ=0
$.dXb=null
$.xM=0
$.b6I=0
$.o4=null
$.e0E=0
$.avu=0
$.evZ=0
$.ewA=0
$.dXa=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fkp","w1",()=>A.a2_(0))
w($,"fkn","VI",()=>A.a2_(1))
w($,"fko","eCr",()=>A.a2_(2))
w($,"fkl","egw",()=>$.VI().nc(0))
w($,"fkj","egv",()=>A.a2_(1e4))
v($,"fkm","eCq",()=>C.V("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"fkk","eCp",()=>C.aEw(8))
w($,"fpa","eFi",()=>C.V("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"foE","awf",()=>C.V("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"flz","eDe",()=>C.V("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"fmN","e6K",()=>C.V("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"foh","e6Q",()=>C.V("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"fni","eh1",()=>C.V("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"flA","eDf",()=>C.V("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"fmk","eDK",()=>C.V('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"fp9","e6X",()=>C.V("^`*$",!0,!1,!1,!1))
w($,"flS","awc",()=>C.V("^`+|`+$",!0,!1,!1,!1))
w($,"fkP","eCF",()=>C.V("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"fne","eEl",()=>C.V("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"fnm","eh3",()=>C.kT("partialResults"))
w($,"foi","eF_",()=>C.kT("CatalogConfig.transformedCatalog"))
w($,"fll","eD3",()=>C.V("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"fme","eDF",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fm9","eDB",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"flM","eDo",()=>C.V(y.F,!0,!1,!1,!1))
w($,"flT","eDr",()=>C.V("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"flJ","eDn",()=>C.V("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"foe","eEX",()=>C.V("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"fot","eF7",()=>C.V("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"ffQ","efV",()=>{var u=J.t(A.b7e(B.bS),"$defs")
u.toString
return x.G.a(u)})
w($,"ffP","b81",()=>C.kT("read schemas"))
w($,"ffO","Ar",()=>C.kT("inlined catalogDefRef nodes"))
w($,"fgd","a5L",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"fgc","eAo",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fnd","eEk",()=>C.V(y.F,!0,!1,!1,!1))
w($,"fou","eF8",()=>C.V("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"fn_","eE9",()=>C.fN("a2ui.EventNotifier"))
w($,"flP","egM",()=>A.a4W(B.ceq))
w($,"fn8","eEg",()=>A.dQx($.egM()))
w($,"fos","ehe",()=>A.a4W(B.cga))
w($,"fna","eEi",()=>A.dQx($.ehe()))
w($,"fo6","eh8",()=>A.a4W(B.ciq))
w($,"fn9","eEh",()=>A.dQx($.eh8()))
w($,"flR","eDq",()=>A.a4W(B.cmO))
w($,"flv","egI",()=>C.a7(["d",$.egM(),"D",$.eEg(),"w",$.ehe(),"W",$.eEi(),"s",$.eh8(),"S",$.eEh()],x.N,C.D("K<h3>")))
w($,"flE","eDj",()=>C.tv(null,null,x.N,C.D("adQ")))
w($,"fnF","eEC",()=>C.V("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"fnh","eEo",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fok","eF1",()=>C.V("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"fig","eBr",()=>C.V("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"fif","eBq",()=>C.V("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"fmY","egZ",()=>C.fN("a2ui_core.resolution"))
w($,"fgb","eAn",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fo8","eha",()=>C.kT(null))
w($,"fnA","eEx",()=>C.kT(null))
w($,"flk","eD2",()=>C.kT(null))
w($,"fo7","eh9",()=>C.kT("a2ui.stringNumericArgs"))
w($,"fmZ","eE7",()=>C.fN("a2ui_core.resolution"))
w($,"fnL","eEF",()=>C.V("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"fnn","eh4",()=>C.V("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"foo","eF4",()=>C.kT(null))
w($,"fnz","eEw",()=>C.V("^@([^@]|$)",!0,!1,!1,!1))
w($,"fiz","eBy",()=>C.V('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"ffz","efT",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.eGQ(t,C.a([A.uU(u,A.jv(B.d7B),u,"Checks that the value is not null, undefined, or empty.","required",u,B.qh),A.uU(u,A.jv(B.d7D),u,"Checks that the value matches a regular expression string.","regex",u,B.qh),A.uU(u,A.jv(B.d6c),u,"Checks string or array length constraints.","length",u,B.qh),A.uU(u,A.jv(B.d6d),u,"Checks numeric range constraints.","numeric",u,B.qh),A.uU(u,A.jv(B.amR),u,"Checks that the value is a valid email address.","email",u,B.qh),A.uU(u,A.jv(B.amR),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tB),A.uU(u,A.jv(B.d7H),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tB),A.uU(u,A.jv(B.d7A),u,"Formats a number as a currency string.","formatCurrency",u,B.tB),A.uU(u,A.jv(B.d7G),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tB),A.uU(u,A.jv(B.d7F),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tB),A.uU(u,A.jv(B.d7C),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.oz),A.uU(u,A.jv(B.amS),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.BB),A.uU(u,A.jv(B.amS),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.BB),A.uU(u,A.jv(B.d7E),u,"Performs a logical NOT operation on a boolean value.","not",u,B.BB)],C.D("o<lW>")),A.f4f("en-US",u))
return A.eiG(C.a([A.p_(u,u,"Text",A.jv(B.d1P)),A.p_(u,u,"Image",A.jv(B.d1L)),A.p_(u,u,"Icon",A.jv(B.d1M)),A.p_(u,u,"Video",A.jv(B.d1V)),A.p_(u,u,"AudioPlayer",A.jv(B.d1H)),A.p_(u,u,"Row",A.jv(B.d7S)),A.p_(u,u,"Column",A.jv(B.d7R)),A.p_(u,u,"List",A.jv(B.d1O)),A.p_(u,u,"Card",A.jv(B.d1Y)),A.p_(u,u,"Tabs",A.jv(B.d1N)),A.p_(u,u,"Modal",A.jv(B.d1S)),A.p_(u,u,"Divider",A.jv(B.d1X)),A.p_(u,u,"Button",A.jv(B.d5c)),A.p_(u,u,"TextField",A.jv(B.d5e)),A.p_(u,u,"CheckBox",A.jv(B.d5d)),A.p_(u,u,"ChoicePicker",A.jv(B.d8P)),A.p_(u,u,"Slider",A.jv(B.d5b)),A.p_(u,u,"DateTimeInput",A.jv(B.d5a))],C.D("o<lq>")),B.d8a,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bS,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"ffA","eA5",()=>A.a7a("Button",A.f4V()))
w($,"ffB","eA6",()=>A.a7a("Card",A.f54()))
w($,"ffC","eA7",()=>A.a7a("Column",A.f5I()))
w($,"ffD","eA8",()=>A.a7a("Divider",A.f6K()))
w($,"ffE","eA9",()=>A.a7a("Row",A.fdw()))
w($,"ffF","eAa",()=>A.a7a("Text",A.fek()))
w($,"flB","eDg",()=>C.aK0(57345))
w($,"flu","eDa",()=>C.aK0(57352))
w($,"fm1","eDx",()=>C.V("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"fnt","eEs",()=>C.V("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"fmQ","eE4",()=>C.V("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"fmc","eDD",()=>C.a([new C.W(C.V("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.W(C.V("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.b6t(57346,57347)),new C.W(C.V("__(.+?)__",!0,!1,!1,!1),A.b6t(57346,57347)),new C.W(C.V("~~(.+?)~~",!0,!1,!1,!1),A.b6t(57350,57351)),new C.W(C.V("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.b6t(57348,57349)),new C.W(C.V("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.b6t(57348,57349))],C.D("o<+(adQ,+(c,c)?)>")))
w($,"fmR","eE5",()=>C.V("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"fns","eEr",()=>C.V("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"fn2","eEc",()=>C.V("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"fm4","eDz",()=>$.w1())
w($,"fm5","e6H",()=>A.eqj(10))
w($,"fgf","eAq",()=>C.V("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"fgg","efX",()=>A.eIQ(A.eqj(0),0))
w($,"fom","eF2",()=>D.R.um(D.aX,C.D("K<p>")))
v($,"fp8","ehl",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a7(["af",A.cE(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cE(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cE(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cE(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cE("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cE(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cE(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cE(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cE(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cE(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cE("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cE(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cE(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cE(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cE(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cE(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cE(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cE(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cE(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cE(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cE(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cE(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cE(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cE(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cE(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cE(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cE(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cE(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cE(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cE(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cE(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cE(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cE(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cE(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cE(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cE(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cE(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cE(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cE(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cE(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cE("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cE(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cE(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cE(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cE(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cE(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cE(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cE(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cE(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cE(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cE(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cE(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cE(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cE(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cE(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cE(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cE(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cE(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cE(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cE(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cE(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cE(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cE(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cE(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cE(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cE(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cE("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cE(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cE(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cE(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cE(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cE("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cE(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cE(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cE(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cE(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cE(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cE(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cE(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cE(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cE(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cE(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cE(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cE(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cE("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cE(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cE(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cE(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cE(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cE(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cE(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cE("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cE(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cE(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cE(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cE(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cE(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cE(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cE(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cE(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cE(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cE(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cE(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cE(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cE(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cE(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cE(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cE(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cE(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cE(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cE(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cE(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cE(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cE(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cE(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cE(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cE(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cE(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cE(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.D("Zj"))})
w($,"foK","eF9",()=>C.a7(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"fov","ehf",()=>48)
w($,"fpj","eFl",()=>{var u=x.N
return C.a7(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"fiu","e6u",()=>C.a5y(2,52))
w($,"fit","eBu",()=>D.k.eu(C.a5t($.e6u())/C.a5t(10)))
w($,"fmS","egY",()=>C.a5t(10))
w($,"fmT","eE6",()=>C.a5t(10))
w($,"fpc","ehm",()=>C.a7(["en_ISO",A.mM(),"af",A.kz(),"am",A.VB(),"ar",A.ef3(),"ar_DZ",A.ef3(),"ar_EG",A.ef3(),"as",A.VB(),"az",A.kz(),"be",A.faN(),"bg",A.kz(),"bm",A.t3(),"bn",A.VB(),"br",A.faO(),"bs",A.e40(),"ca",A.e41(),"chr",A.kz(),"cs",A.eyl(),"cy",A.faP(),"da",A.faQ(),"de",A.mM(),"de_AT",A.mM(),"de_CH",A.mM(),"el",A.kz(),"en",A.mM(),"en_AU",A.mM(),"en_CA",A.mM(),"en_GB",A.mM(),"en_IE",A.mM(),"en_IN",A.mM(),"en_MY",A.mM(),"en_NZ",A.mM(),"en_SG",A.mM(),"en_US",A.mM(),"en_ZA",A.mM(),"es",A.b7I(),"es_419",A.b7I(),"es_ES",A.b7I(),"es_MX",A.b7I(),"es_US",A.b7I(),"et",A.mM(),"eu",A.kz(),"fa",A.VB(),"fi",A.mM(),"fil",A.eyk(),"fr",A.ef4(),"fr_CA",A.ef4(),"fr_CH",A.ef4(),"fur",A.kz(),"ga",A.faS(),"gl",A.mM(),"gsw",A.kz(),"gu",A.VB(),"haw",A.kz(),"he",A.eym(),"hi",A.VB(),"hr",A.e40(),"hu",A.kz(),"hy",A.faR(),"id",A.t3(),"in",A.t3(),"is",A.faT(),"it",A.e41(),"it_CH",A.e41(),"iw",A.eym(),"ja",A.t3(),"ka",A.kz(),"kk",A.kz(),"km",A.t3(),"kn",A.VB(),"ko",A.t3(),"ky",A.kz(),"ln",A.ef2(),"lo",A.t3(),"lt",A.faU(),"lv",A.faV(),"mg",A.ef2(),"mk",A.faW(),"ml",A.kz(),"mn",A.kz(),"mr",A.kz(),"ms",A.t3(),"mt",A.faY(),"my",A.t3(),"nb",A.kz(),"ne",A.kz(),"nl",A.mM(),"no",A.kz(),"no_NO",A.kz(),"nyn",A.kz(),"or",A.kz(),"pa",A.ef2(),"pl",A.faZ(),"ps",A.kz(),"pt",A.eyn(),"pt_BR",A.eyn(),"pt_PT",A.e41(),"ro",A.faX(),"ru",A.eyo(),"si",A.fb_(),"sk",A.eyl(),"sl",A.fb0(),"sq",A.kz(),"sr",A.e40(),"sr_Latn",A.e40(),"sv",A.mM(),"sw",A.mM(),"ta",A.kz(),"te",A.kz(),"th",A.t3(),"tl",A.eyk(),"tr",A.kz(),"uk",A.eyo(),"ur",A.mM(),"uz",A.kz(),"vi",A.t3(),"zh",A.t3(),"zh_CN",A.t3(),"zh_HK",A.t3(),"zh_TW",A.t3(),"zu",A.VB(),"default",A.t3()],x.N,C.D("yV()")))
w($,"foT","eFd",()=>C.a7(["date-time",new A.e_Y(),"date",A.f7y(),"time",A.f7z(),"email",A.f6O(),"ipv4",new A.e_Z(),"ipv6",new A.e0_()],x.N,C.D("C(c)")))
w($,"foM","b8q",()=>D.kC.gKY())
w($,"foN","eFb",()=>D.kC.gaVY(D.kC))})()};
(a=>{a["j1HmrSsNrBnGA0WiXnVWWb2PgGw="]=a.current})($__dart_deferred_initializers__);