((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b9o:function b9o(d,e){this.a=d
this.b=e},bi5:function bi5(d,e){this.a=d
this.b=e},
eQ7(d,e,f,g,h,i){var y,x,w,v=1000,u=B.bi4(e,f,g,h,i,0,0,0),t=u.a,s=C.m.af(d.LN(t).a.a.a,v),r=t-s,q=C.m.af(d.LN(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.af(d.LN(p).a.a.a,v))p=r
y=B.cM(0,u.b,p,0,0).a
u=C.m.a3(y,v)
x=C.m.af(y-u,v)
if(x<-864e13||x>864e13)B.ay(B.fO(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.ay(B.hK(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aD(x,u,!0)
x=u.d5()
w=d===$.a5R()
u=w?C.Ba:d.LN(u.gdO()).a
return new A.vl(w?x:x.E(0,u.a),x,d,u)},
eQ8(d){var y=new B.aD(Date.now(),0,!1),x=y.d5(),w=d===$.a5R()
y=w?C.Ba:d.LN(y.gdO()).a
return new A.vl(w?x:x.E(0,y.a),x,d,y)},
bUk(d,e){var y=(d instanceof A.vl?d.b:d).d5(),x=e===$.a5R(),w=x?C.Ba:e.LN(d.gdO()).a
return new A.vl(x?y:y.E(0,w.a),y,e,w)},
eQ9(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
enl(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
a0p(d){if(d>=10)return""+d
return"0"+d},
vl:function vl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[95],A)
D=c[697]
A.b9o.prototype={
P(){return"AndroidScheduleMode."+this.b}}
A.bi5.prototype={
P(){return"DateTimeComponents."+this.b}}
A.vl.prototype={
gdO(){return this.b.gdO()},
gaWL(){return this.c===$.a5R()},
d5(){var y=$.a5R()
return this.c===y?this:A.bUk(this.b,y)},
hT(){return this.c===$.dOj.c0()?this:A.bUk(this.b,$.dOj.c0())},
q(d){return this.bqT(!1)},
bqT(d){var y,x,w=this.d.a,v=this.a,u=A.eQ9(v.gea()),t=A.a0p(v.gek()),s=A.a0p(v.geF()),r=d?"T":" ",q=A.a0p(v.gW8()),p=A.a0p(v.gWG()),o=A.a0p(v.gadA()),n=A.enl(v.garu()),m=v.giA()===0?"":A.enl(v.giA())
if(this.c===$.a5R())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{y=w.a<0?"-":"+"
x=C.m.af(w.U1(0).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.a0p(C.m.af(x,3600))+A.a0p(C.m.af(C.m.a3(x,3600),60))}},
E(d,e){return A.bUk(this.b.E(0,e),this.c)},
c7(d){var y=d instanceof A.vl?d.b:d
return this.b.c7(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.vl&&this.b.aqX(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
oI(d){var y=d instanceof A.vl?d.b:d
return this.b.oI(y)},
hR(d){var y=d instanceof A.vl?d.b:d
return this.b.hR(y)},
aqX(d){var y=d instanceof A.vl?d.b:d
return this.b.aqX(y)},
ac(d,e){var y=e instanceof A.vl?e.b:e
return this.b.ac(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gea(){return this.a.gea()},
gek(){return this.a.gek()},
geF(){return this.a.geF()},
gW8(){return this.a.gW8()},
gWG(){return this.a.gWG()},
gadA(){return this.a.gadA()},
garu(){return this.a.garu()},
giA(){return this.a.giA()},
gad1(){return this.a.gad1()},
$ifn:1,
$iaD:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.eR,[A.b9o,A.bi5])
x(A.vl,B.S)})()
B.bk(b.typeUniverse,JSON.parse('{"vl":{"aD":[],"fn":["aD"]}}'));(function constants(){D.aDb=new A.b9o(4,"inexactAllowWhileIdle")
D.aNB=new B.b9k()
D.aNM=new B.bhd()
D.anc=new B.bAg(D.aNB,D.aNM)})()};
(a=>{a["nGHJMoslt3SHnvf/xeGzvePllMw="]=a.current})($__dart_deferred_initializers__);