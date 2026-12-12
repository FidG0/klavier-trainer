(()=>{var Dh=0,vc=1,Uh=2;var ta=1,Bh=2,ns=3,dn=0,Dt=1,rn=2,Ai=0,is=1,jt=2,xc=3,bc=4,zh=5;var gr=100,Oh=101,Gh=102,Hh=103,Vh=104,Wh=200,Kh=201,qh=202,Xh=203,_c=204,yc=205,Yh=206,jh=207,Zh=208,Jh=209,$h=210,Qh=211,ed=212,td=213,nd=214,ro=0,so=1,zr=2,Or=3,ao=4,oo=5,lo=6,co=7,Sc=0,id=1,rd=2,Nn=0,na=1,ia=2,ra=3,sa=4,aa=5,oa=6,la=7,sc="attached",sd="detached",Mc=300,vr=301,rs=302,Ro=303,Eo=304,Gi=1e3,In=1001,Gr=1002,Tt=1003,Co=1004;var xr=1005;var xt=1006,ss=1007;var fn=1008;var bn=1009,wc=1010,Tc=1011,as=1012,Po=1013,Vn=1014,An=1015,Zt=1016,Lo=1017,Io=1018,br=1020,Ac=35902,Rc=35899,Ec=1021,Cc=1022,_n=1023,vi=1026,Ri=1027,Fo=1028,No=1029,Xi=1030,ko=1031;var Do=1033,ca=33776,ua=33777,ha=33778,da=33779,Uo=35840,Bo=35841,zo=35842,Oo=35843,Go=36196,Ho=37492,Vo=37496,Wo=37488,Ko=37489,fa=37490,qo=37491,Xo=37808,Yo=37809,jo=37810,Zo=37811,Jo=37812,$o=37813,Qo=37814,el=37815,tl=37816,nl=37817,il=37818,rl=37819,sl=37820,al=37821,ol=36492,ll=36494,cl=36495,ul=36283,hl=36284,pa=36285,dl=36286;var or=2300,lr=2301,no=2302,ac=2303,oc=2400,lc=2401,cc=2402,ad=2500;var Pc=0,ma=1,os=2,od=3200;var ga=0,ld=1,Ei="",Ft="srgb",Yt="srgb-linear",Cs="linear",$e="srgb";var io=7680;var cd=519,ud=512,hd=513,dd=514,Lc=515,fd=516,pd=517,Ic=518,Fc=519,Nc=35044;var kc="300 es",Fn=2e3,Hr=2001;function Lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function If(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Vr("canvas");return i.style.display="block",i}var Zu={},Wr=null;function Ps(...i){let e="THREE."+i.shift();Wr?Wr("log",e,...i):console.log(e,...i)}function gd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=gd(i);let e="THREE."+i.shift();if(Wr)Wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=gd(i);let e="THREE."+i.shift();if(Wr)Wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ar(...i){let e=i.join(" ");e in Zu||(Zu[e]=!0,Re(...i))}function vd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var xd={[ro]:ro,[zr]:lo,[ao]:ao,[Or]:oo,[so]:so,[lo]:zr,[co]:co,[oo]:Or},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,Rs=Math.PI/180,cr=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Dc(i,e){return(i%e+e)%e}function Ff(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Nf(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function kf(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function Df(i,e=1){return e-Math.abs(Dc(i,e*2)-e)}function Uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Of(i,e){return i+Math.random()*(e-i)}function Gf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Ju=i);let e=Ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vf(i){return i*Rs}function Wf(i){return i*cr}function Kf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xf(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pl={DEG2RAD:Rs,RAD2DEG:cr,generateUUID:$n,clamp:Xe,euclideanModulo:Dc,mapLinear:Ff,inverseLerp:Nf,lerp:Es,damp:kf,pingpong:Df,smoothstep:Uf,smootherstep:Bf,randInt:zf,randFloat:Of,randFloatSpread:Gf,seededRandom:Hf,degToRad:Vf,radToDeg:Wf,isPowerOfTwo:Kf,ceilPowerOfTwo:qf,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:Xf,normalize:zc,denormalize:Bc},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],f=s[a+1],p=s[a+2],b=s[a+3];if(d!==b||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*b;g<0&&(h=-h,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+b*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+b*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new z,$u=new It,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],b=r[0],g=r[3],m=r[6],_=r[1],A=r[4],S=r[7],M=r[2],R=r[5],v=r[8];return s[0]=a*b+o*_+l*M,s[3]=a*g+o*A+l*R,s[6]=a*m+o*S+l*v,s[1]=c*b+u*_+d*M,s[4]=c*g+u*A+d*R,s[7]=c*m+u*S+d*v,s[2]=h*b+f*_+p*M,s[5]=h*g+f*A+p*R,s[8]=h*m+f*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=d*b,e[1]=(r*c-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=h*b,e[4]=(u*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Ue,Qu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let i={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===$e&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?Cs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yt]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:Qu,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:Qu,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var He=Yf();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Vr("canvas")),wr.width=e.width,wr.height=e.height;let r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jf=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ul(r[a].image)):s.push(Ul(r[a]))}else s=Ul(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Zf=0,Bl=new z,At=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,r=In,s=xt,a=fn,o=_n,l=bn,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=$n(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=Mc;At.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(f+1)/2,M=(m+1)/2,R=(u+h)/4,v=(d+b)/4,w=(p+g)/4;return A>S&&A>M?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=R/n,s=v/n):S>M?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=R/r,s=w/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=v/s,r=w/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-b)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new At({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,d,h,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,h,f,p,b,g)}set(e,t,n,r,s,a,o,l,c,u,d,h,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-b*c,t[9]=-o*l,t[2]=b-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,b=c*d;t[0]=h+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,b=c*d;t[0]=h-b*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+b,t[1]=l*d,t[5]=b*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=b-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+b,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jf,e,$f)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ni.crossVectors(n,Sn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ni.crossVectors(n,Sn)),Ni.normalize(),La.crossVectors(Sn,Ni),r[0]=Ni.x,r[4]=La.x,r[8]=Sn.x,r[1]=Ni.y,r[5]=La.y,r[9]=Sn.y,r[2]=Ni.z,r[6]=La.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],_=n[3],A=n[7],S=n[11],M=n[15],R=r[0],v=r[4],w=r[8],N=r[12],L=r[1],k=r[5],D=r[9],C=r[13],E=r[2],U=r[6],G=r[10],O=r[14],ne=r[3],H=r[7],J=r[11],te=r[15];return s[0]=a*R+o*L+l*E+c*ne,s[4]=a*v+o*k+l*U+c*H,s[8]=a*w+o*D+l*G+c*J,s[12]=a*N+o*C+l*O+c*te,s[1]=u*R+d*L+h*E+f*ne,s[5]=u*v+d*k+h*U+f*H,s[9]=u*w+d*D+h*G+f*J,s[13]=u*N+d*C+h*O+f*te,s[2]=p*R+b*L+g*E+m*ne,s[6]=p*v+b*k+g*U+m*H,s[10]=p*w+b*D+g*G+m*J,s[14]=p*N+b*C+g*O+m*te,s[3]=_*R+A*L+S*E+M*ne,s[7]=_*v+A*k+S*U+M*H,s[11]=_*w+A*D+S*G+M*J,s[15]=_*N+A*C+S*O+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],_=l*f-c*h,A=o*f-c*d,S=o*h-l*d,M=a*f-c*u,R=a*h-l*u,v=a*d-o*u;return t*(b*_-g*A+m*S)-n*(p*_-g*M+m*R)+r*(p*A-b*M+m*v)-s*(p*S-b*R+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],_=t*o-n*a,A=t*l-r*a,S=t*c-s*a,M=n*l-r*o,R=n*c-s*o,v=r*c-s*l,w=u*b-d*p,N=u*g-h*p,L=u*m-f*p,k=d*g-h*b,D=d*m-f*b,C=h*m-f*g,E=_*C-A*D+S*k+M*L-R*N+v*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return e[0]=(o*C-l*D+c*k)*U,e[1]=(r*D-n*C-s*k)*U,e[2]=(b*v-g*R+m*M)*U,e[3]=(h*R-d*v-f*M)*U,e[4]=(l*L-a*C-c*N)*U,e[5]=(t*C-r*L+s*N)*U,e[6]=(g*S-p*v-m*A)*U,e[7]=(u*v-h*S+f*A)*U,e[8]=(a*D-o*L+c*w)*U,e[9]=(n*L-t*D-s*w)*U,e[10]=(p*R-b*S+m*_)*U,e[11]=(d*S-u*R-f*_)*U,e[12]=(o*N-a*k-l*w)*U,e[13]=(t*k-n*N+r*w)*U,e[14]=(b*A-p*M-g*_)*U,e[15]=(u*M-d*A+h*_)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,p=s*d,b=a*u,g=a*d,m=o*d,_=l*c,A=l*u,S=l*d,M=n.x,R=n.y,v=n.z;return r[0]=(1-(b+m))*M,r[1]=(f+S)*M,r[2]=(p-A)*M,r[3]=0,r[4]=(f-S)*R,r[5]=(1-(h+m))*R,r[6]=(g+_)*R,r[7]=0,r[8]=(p+A)*v,r[9]=(g-_)*v,r[10]=(1-(h+b))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Tr.set(r[0],r[1],r[2]).length(),o=Tr.set(r[4],r[5],r[6]).length(),l=Tr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),zn.copy(this);let c=1/a,u=1/o,d=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Fn,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,b;if(l)p=s/(a-s),b=a*s/(a-s);else if(o===Fn)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Hr)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,b;if(l)p=1/(a-s),b=a/(a-s);else if(o===Fn)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===Hr)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new z,zn=new Ne,Jf=new z(0,0,0),$f=new z(1,1,1),Ni=new z,La=new z,Sn=new z,th=new Ne,nh=new It,xi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qf=0,ih=new z,Ar=new It,ui=new Ne,Ia=new z,xs=new z,ep=new z,tp=new It,rh=new z(1,0,0),sh=new z(0,1,0),ah=new z(0,0,1),oh={type:"added"},np={type:"removed"},Rr={type:"childadded",child:null},zl={type:"childremoved",child:null},bt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new xi,n=new It,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ue}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(xs,Ia,this.up):ui.lookAt(Ia,xs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Ar.setFromRotationMatrix(ui),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(np),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bt.DEFAULT_UP=new z(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=He.workingColorSpace){if(e=Dc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ol(a,s,e+1/3),this.g=Ol(a,s,e),this.b=Ol(a,s,e-1/3)}return He.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return He.workingToColorSpace(tn.copy(this),e),Math.round(Xe(tn.r*255,0,255))*65536+Math.round(Xe(tn.g*255,0,255))*256+Math.round(Xe(tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(tn.copy(this),t);let n=tn.r,r=tn.g,s=tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ft){He.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,r=tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Fa);let n=Es(ki.h,Fa.h,t),r=Es(ki.s,Fa.s,t),s=Es(ki.l,Fa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new be;be.NAMES=bd;var Hi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new z,hi=new z,Gl=new z,di=new z,Er=new z,Cr=new z,lh=new z,Hl=new z,Vl=new z,Wl=new z,Kl=new st,ql=new st,Xl=new st,Oi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){On.subVectors(r,t),hi.subVectors(n,t),Gl.subVectors(e,t);let a=On.dot(On),o=On.dot(hi),l=On.dot(Gl),c=hi.dot(hi),u=hi.dot(Gl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Kl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Kl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Xl,s.z),a}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),hi.subVectors(e,t),On.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Er.subVectors(r,n),Cr.subVectors(s,n),Hl.subVectors(e,n);let l=Er.dot(Hl),c=Cr.dot(Hl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,r);let u=Er.dot(Vl),d=Cr.dot(Vl);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Er,a);Wl.subVectors(e,s);let f=Er.dot(Wl),p=Cr.dot(Wl);if(p>=0&&f<=p)return t.copy(s);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cr,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return lh.subVectors(s,r),o=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(lh,o);let m=1/(g+b+h);return a=b*m,o=h*m,t.copy(n).addScaledVector(Er,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(s,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ka.subVectors(this.max,bs),Pr.subVectors(e.a,bs),Lr.subVectors(e.b,bs),Ir.subVectors(e.c,bs),Di.subVectors(Lr,Pr),Ui.subVectors(Ir,Lr),nr.subVectors(Pr,Ir);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-nr.z,nr.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,nr.z,0,-nr.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-nr.y,nr.x,0];return!Yl(t,Pr,Lr,Ir,ka)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Pr,Lr,Ir,ka))?!1:(Da.crossVectors(Di,Ui),t=[Da.x,Da.y,Da.z],Yl(t,Pr,Lr,Ir,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,Na=new wn,Pr=new z,Lr=new z,Ir=new z,Di=new z,Ui=new z,nr=new z,bs=new z,ka=new z,Da=new z,ir=new z;function Yl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ir.fromArray(i,s);let o=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Lt=new z,Ua=new Ce,rp=0,vt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.array)}};var Fs=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sp=new wn,_s=new z,jl=new z,gn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(jl)),this.expandByPoint(_s.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ap=0,Ln=new Ne,Zl=new bt,Fr=new z,Mn=new wn,ys=new wn,Ht=new z,kt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lf(e)?Ns:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(Mn.min,ys.min),Mn.expandByPoint(Ht),Ht.addVectors(Mn.max,ys.max),Mn.expandByPoint(Ht)):(Mn.expandByPoint(ys.min),Mn.expandByPoint(ys.max))}Mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(e,c),Ht.add(Fr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let u=new z,d=new z,h=new z,f=new Ce,p=new Ce,b=new Ce,g=new z,m=new z;function _(N,L,k){c[N]=c[L]=c[k]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,k),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,L),b.fromBufferAttribute(s,k),d.sub(u),h.sub(u),p.sub(f),b.sub(f);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(D),o[N].add(g),o[L].add(g),o[k].add(g),l[N].add(m),l[L].add(m),l[k].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,L=A.length;N<L;++N){let k=A[N],D=k.start,C=k.count;for(let E=D,U=D+C;E<U;E+=3)_(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let S=new z,M=new z,R=new z,v=new z;function w(N){R.fromBufferAttribute(r,N),v.copy(R);let L=o[N];S.copy(L),S.sub(R.multiplyScalar(R.dot(L))).normalize(),M.crossVectors(v,L);let D=M.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,D)}for(let N=0,L=n.count;N<L;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new vt(h,u,d)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ch(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ch(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ch(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$n()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new z,Yr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ps("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ps("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.data.array)}},Jl=new z,op=new z,lp=new Ue,Hn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jl.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Jl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lp.getNormalMatrix(e),r=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cp=0,un=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=is,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new z,$l=new z,Ba=new z,za=new z,ur=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$l.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub($l);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($l).addScaledVector(Ba,h),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,A=n.z-a.z,S=Math.abs(l),M=Math.abs(c),R=Math.abs(u),v,w,N,L,k,D,C,E,U,G,O,ne;if(S>=M&&S>=R?(N=l,D=d,U=p,ne=m,l>=0?(v=c,w=u,L=h,k=f,C=b,E=g,G=_,O=A):(v=u,w=c,L=f,k=h,C=g,E=b,G=A,O=_)):M>=R?(N=c,D=h,U=b,ne=_,c>=0?(v=u,w=l,L=f,k=d,C=g,E=p,G=A,O=m):(v=l,w=u,L=d,k=f,C=p,E=g,G=m,O=A)):(N=u,D=f,U=g,ne=A,u>=0?(v=l,w=c,L=d,k=h,C=p,E=b,G=m,O=_):(v=c,w=l,L=h,k=d,C=b,E=p,G=_,O=m)),N===0)return null;let H=v/N,J=w/N,te=1/N,_e=L-H*D,Ie=k-J*D,$=C-H*U,fe=E-J*U,ye=G-H*ne,Pe=O-J*ne,ge=ye*fe-Pe*$,Be=_e*Pe-Ie*ye,lt=$*Ie-fe*_e;if(r){if(ge<0||Be<0||lt<0)return null}else if((ge<0||Be<0||lt<0)&&(ge>0||Be>0||lt>0))return null;let Fe=ge+Be+lt;if(Fe===0)return null;let Je=te*(ge*D+Be*U+lt*ne);return(Fe>0?Je<0:Je>0)?null:this.at(Je/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uh=new Ne,rr=new ur,Oa=new gn,hh=new z,Ga=new z,Ha=new z,Va=new z,Ql=new z,Wa=new z,dh=new z,Ka=new z,mt=class extends bt{constructor(e=new kt,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Ql.fromBufferAttribute(d,e),a?Wa.addScaledVector(Ql,u):Wa.addScaledVector(Ql.sub(t),u))}t.add(Wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(Oa.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Oa,hh)===null||rr.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(uh.copy(s).invert(),rr.copy(e.ray).applyMatrix4(uh),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,M=A;S<M;S+=3){let R=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);r=qa(this,m,e,n,c,u,d,R,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=o.getX(g),A=o.getX(g+1),S=o.getX(g+2);r=qa(this,a,e,n,c,u,d,_,A,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,M=A;S<M;S+=3){let R=S,v=S+1,w=S+2;r=qa(this,m,e,n,c,u,d,R,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=g,A=g+1,S=g+2;r=qa(this,a,e,n,c,u,d,_,A,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function up(i,e,t,n,r,s,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===dn,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function qa(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ga),i.getVertexPosition(l,Ha),i.getVertexPosition(c,Va);let u=up(i,e,t,n,Ga,Ha,Va,dh);if(u){let d=new z;Oi.getBarycoord(dh,Ga,Ha,Va,d),r&&(u.uv=Oi.getInterpolatedAttribute(r,o,l,c,d,new Ce)),s&&(u.uv1=Oi.getInterpolatedAttribute(s,o,l,c,d,new Ce)),a&&(u.normal=Oi.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Oi.getNormal(Ga,Ha,Va,h.normal),u.face=h,u.barycoord=d}return u}var Ss=new st,fh=new st,ph=new st,hp=new st,mh=new Ne,Xa=new z,ec=new gn,gh=new Ne,tc=new ur,hr=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sc,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(r),e.ray.intersectsSphere(ec)!==!1&&(gh.copy(r).invert(),tc.copy(e.ray).applyMatrix4(gh),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fh.fromBufferAttribute(r.attributes.skinIndex,e),ph.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ss.copy(t),t.set(0,0,0,0)):(Ss.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ss.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=ph.getComponent(s);if(a!==0){let o=fh.getComponent(s);mh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(hp.copy(Ss).applyMatrix4(mh),a)}}return t.isVector4&&(t.w=Ss.w),t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends At{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Tt,u=Tt,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vh=new Ne,dp=new Ne,ks=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:dp;vh.multiplyMatrices(o,t[s]),vh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,_n,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Re("Skeleton: No bone found with UUID:",s),a=new jr),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},nn=class extends vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ne,xh=new Ne,Ya=[],bh=new wn,fp=new Ne,Ms=new mt,ws=new gn,Ds=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),bh.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),ws.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Nr),xh.multiplyMatrices(n,Nr),Ms.matrixWorld=xh,Ms.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=s,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(r*this.count),r,this.count,Fo,An));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new gn,pp=new Ce(.5,.5),ja=new z,Wi=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],b=s[9],g=s[10],m=s[11],_=s[12],A=s[13],S=s[14],M=s[15];if(r[0].setComponents(c-a,f-u,m-p,M-_).normalize(),r[1].setComponents(c+a,f+u,m+p,M+_).normalize(),r[2].setComponents(c+o,f+d,m+b,M+A).normalize(),r[3].setComponents(c-o,f-d,m-b,M-A).normalize(),n)r[4].setComponents(l,h,g,S).normalize(),r[5].setComponents(c-l,f-h,m-g,M-S).normalize();else if(r[4].setComponents(c-l,f-h,m-g,M-S).normalize(),t===Fn)r[5].setComponents(c+l,f+h,m+g,M+S).normalize();else if(t===Hr)r[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=pp.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new Ne,po=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];_h.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Wi),n[r].setFromProjectionMatrix(_h,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Wi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zr=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mo=new z,go=new z,yh=new Ne,Ts=new ur,Za=new gn,nc=new z,Sh=new z,dr=class extends bt{constructor(e=new kt,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)mo.fromBufferAttribute(t,r-1),go.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mo.distanceTo(go);e.setAttribute("lineDistance",new Vt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;yh.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(yh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=u.getX(b),_=u.getX(b+1),A=Ja(this,e,Ts,l,m,_,b);A&&t.push(A)}if(this.isLineLoop){let b=u.getX(p-1),g=u.getX(f),m=Ja(this,e,Ts,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=Ja(this,e,Ts,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Ja(this,e,Ts,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ja(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(mo.fromBufferAttribute(o,r),go.fromBufferAttribute(o,s),t.distanceSqToSegment(mo,go,nc,Sh)>n)return;nc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nc);if(!(c<e.near||c>e.far))return{distance:c,point:Sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mh=new z,wh=new z,Us=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mh.fromBufferAttribute(t,r),wh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mh.distanceTo(wh);e.setAttribute("lineDistance",new Vt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bs=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Jr=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new Ne,uc=new ur,$a=new gn,Qa=new z,zs=class extends bt{constructor(e=new kt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),$a.radius+=s,e.ray.intersectsSphere($a)===!1)return;Th.copy(r).invert(),uc.copy(e.ray).applyMatrix4(Th);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,b=f;p<b;p++){let g=c.getX(p);Qa.fromBufferAttribute(d,g),Ah(Qa,g,l,r,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,b=f;p<b;p++)Qa.fromBufferAttribute(d,p),Ah(Qa,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ah(i,e,t,n,r,s,a){let o=uc.distanceSqToPoint(i);if(o<t){let l=new z;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Os=class extends At{constructor(e=[],t=vr,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gs=class extends At{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends At{constructor(e,t,n=Vn,r,s,a,o=Tt,l=Tt,c,u=vi,d=1){if(u!==vi&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hs=class extends bi{constructor(e,t=Vn,n=vr,r,s,a=Tt,o=Tt,l,c=vi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class i extends kt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function p(b,g,m,_,A,S,M,R,v,w,N){let L=S/v,k=M/w,D=S/2,C=M/2,E=R/2,U=v+1,G=w+1,O=0,ne=0,H=new z;for(let J=0;J<G;J++){let te=J*k-C;for(let _e=0;_e<U;_e++){let Ie=_e*L-D;H[b]=Ie*_,H[g]=te*A,H[m]=E,c.push(H.x,H.y,H.z),H[b]=0,H[g]=0,H[m]=R>0?1:-1,u.push(H.x,H.y,H.z),d.push(_e/v),d.push(1-J/w),O+=1}}for(let J=0;J<w;J++)for(let te=0;te<v;te++){let _e=h+te+U*J,Ie=h+te+U*(J+1),$=h+(te+1)+U*(J+1),fe=h+(te+1)+U*J;l.push(_e,Ie,fe),l.push(Ie,$,fe),ne+=6}o.addGroup(f,ne,N),f+=ne,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ws=class i extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<u;m++){let _=m*h-a;for(let A=0;A<c;A++){let S=A*d-s;p.push(S,-_,0),b.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,S=_+c*(m+1),M=_+1+c*(m+1),R=_+1+c*m;f.push(A,S,R),f.push(S,M,R)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(b,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Rh(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Rh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let r in n)e[r]=n[r]}return e}function Rh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var Ci={clone:_r,merge:sn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new st().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$r=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends fr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ks=class extends un{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vo=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function As(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function xp(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Eh(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function bp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Zn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends Zn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:s=e,o=2*t-n;break;case cc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:a=e,l=2*n-t;break;case cc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),b=p*p,g=b*p,m=-h*g+2*h*b-h*p,_=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*p+1,A=(-1-f)*g+(1.5+f)*b+.5*p,S=f*g-f*b;for(let M=0;M!==o;++M)s[M]=m*a[u+M]+_*a[c+M]+A*a[l+M]+S*a[d+M];return s}},_o=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},yo=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends Zn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(r-t),b=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*b+a[l+g]*p;return s}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*h+p*2,_=d[m],A=d[m+1],S=e*h+p*2,M=u[S],R=u[S+1],v=yp(n,t,_,M,r);s[p]=_d(v,b,A,R,g)}return s}};function _d(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function _p(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function yp(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=_d(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=_p(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zi(t,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zi(e.times,Array),values:zi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),As(e.settings)&&(n.settings={inTangents:zi(e.settings.inTangents,Array),outTangents:zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;As(this.settings)&&(Ch(this.settings.inTangents,e),Ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;As(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&If(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===no,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let b=t[d+p];if(b!==t[h+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,As(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=lr;var _i=class extends xn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=or;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};qs.prototype.ValueTypeName="color";var yi=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};yi.prototype.ValueTypeName="number";var Mo=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(s,0,a,c-o,a,c,l);return s}},Si=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=or;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};qi.prototype.ValueTypeName="vector";var Xs=class{constructor(e="",t=-1,n=[],r=ad){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Mp(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(xn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=xp(l);l=Eh(l,1,u),c=Eh(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new yi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let d=u[1],h=r[d];h||(r[d]=h=[]),h.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return qs;case"quaternion":return Si;case"bool":case"boolean":return _i;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sp(i.type);if(i.times===void 0){let n=[],r=[];bp(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),As(i.settings)&&(t.settings={inTangents:zi(i.settings.inTangents,Float32Array),outTangents:zi(i.settings.outTangents,Float32Array)}),t}var Yn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new wo,Jn=class{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},hc=class extends Error{constructor(e,t){super(e),this.response=t}},Qr=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Yn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:r});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=mi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,b=0,g=new ReadableStream({start(m){_();function _(){d.read().then(({done:A,value:S})=>{if(A)m.close();else{b+=S.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let R=0,v=u.length;R<v;R++){let w=u[R];w.onProgress&&w.onProgress(M)}m.enqueue(S),_()}},A=>{m.error(A)})}}});return new Response(g)}else throw new hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Yn.add(`file:${e}`,c);let u=mi[e];delete mi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=new WeakMap,To=class extends Jn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=kr.get(a);d===void 0&&(d=[],kr.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=Vr("img");function l(){u(),t&&t(this);let d=kr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}kr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Yn.remove(`image:${e}`);let h=kr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}kr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ys=class extends Jn{constructor(e){super(e)}load(e,t,n,r){let s=new At,a=new To(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},pr=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ic=new Ne,Ih=new z,Fh=new z,es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eo=new z,to=new It,Xn=new z,Zs=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(eo,to,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new z,Nh=new Ce,kh=new Ce,Xt=class extends Zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,kh),t.subVectors(kh,Nh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dc=class extends es{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Js=class extends pr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fc=class extends es{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends pr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tn=class extends Zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends es{constructor(){super(new Tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ti=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rc=new WeakMap,Qs=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{rc.has(a)===!0?(r&&r(rc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),rc.set(l,c),Yn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Ur=1,ts=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let s=new Xt(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let a=new Xt(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new Xt(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ao=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ea=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wp(){this._document.hidden===!1&&this.reset()}var Gc="\\[\\]\\.:\\/",Tp=new RegExp("["+Gc+"]","g"),Hc="[^"+Gc+"]",Ap="[^"+Gc.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Ep=/(WCOD+)?/.source.replace("WCOD",Ap),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Lp=new RegExp("^"+Rp+Ep+Cp+Pp+"$"),Ip=["material","materials","bones","map"],mc=class{constructor(e,t,n){let r=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ip.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=mc;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var gc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Vc(i,e,t,n){let r=Fp(n);switch(t){case Ec:return i*e;case Fo:return i*e/r.components*r.byteLength;case No:return i*e/r.components*r.byteLength;case Xi:return i*e*2/r.components*r.byteLength;case ko:return i*e*2/r.components*r.byteLength;case Cc:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case Do:return i*e*4/r.components*r.byteLength;case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case Uo:case zo:return Math.max(i,8)*Math.max(e,8)/2;case Go:case Ho:case Wo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case fa:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(i){switch(i){case bn:case wc:return{byteLength:1,components:1};case as:case Tc:case Zt:return{byteLength:2,components:1};case Lo:case Io:return{byteLength:2,components:4};case Vn:case Po:case An:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function kp(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],b=d[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++h,d[h]=b)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let b=d[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,am=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Km=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,H0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,W0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,eg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ag=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Dp,alphahash_pars_fragment:Up,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:Op,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Wp,batching_vertex:Kp,begin_vertex:qp,beginnormal_vertex:Xp,bsdfs:Yp,iridescence_fragment:jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:rm,common:sm,defaultnormal_vertex:am,displacementmap_pars_vertex:om,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:um,colorspace_fragment:hm,colorspace_pars_fragment:dm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:xm,fog_pars_vertex:bm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Mm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Em,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Im,lights_physical_pars_fragment:Fm,lights_fragment_begin:Nm,lights_fragment_maps:km,lights_fragment_end:Dm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Gm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:Km,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:Ym,morphcolor_vertex:jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:$m,normal_fragment_begin:Qm,normal_fragment_maps:e0,normal_pars_fragment:t0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:u0,premultiplied_alpha_fragment:h0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:x0,shadowmap_vertex:b0,shadowmask_pars_fragment:_0,skinbase_vertex:y0,skinning_pars_vertex:S0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:E0,transmission_fragment:C0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:I0,uv_vertex:F0,worldpos_vertex:N0,background_vert:k0,background_frag:D0,backgroundCube_vert:U0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:O0,depth_vert:G0,depth_frag:H0,distance_vert:V0,distance_frag:W0,equirect_vert:K0,equirect_frag:q0,linedashed_vert:X0,linedashed_frag:Y0,meshbasic_vert:j0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:$0,meshmatcap_vert:Q0,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:rg,meshphysical_vert:sg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:lg,points_vert:cg,points_frag:ug,shadow_vert:hg,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},ve={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ei={basic:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:sn([ve.points,ve.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:sn([ve.common,ve.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:sn([ve.sprite,ve.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:sn([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:sn([ve.lights,ve.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ei.physical={uniforms:sn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var ml={r:0,b:0,g:0},mg=new Ne,Wd=new Ue;Wd.set(-1,0,0,0,1,0,0,0,1);function gg(i,e,t,n,r,s){let a=new be(0),o=r===!0?0:1,l,c,u=null,d=0,h=null;function f(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let S=_.backgroundBlurriness>0;A=e.get(A,S)}return A}function p(_){let A=!1,S=f(_);S===null?g(a,o):S&&S.isColor&&(g(S,1),A=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,A){let S=f(A);S&&S.isCubeTexture?(c===void 0&&(c=new mt(new Ki(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:_r(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=He.getTransfer(S.colorSpace)!==$e,(u!==S||d!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new mt(new Ws(2,2),new ft({name:"BackgroundMaterial",uniforms:_r(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=He.getTransfer(S.colorSpace)!==$e,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,A){_.getRGB(ml,Oc(i)),t.buffers.color.setClear(ml.r,ml.g,ml.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:b,dispose:m}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(k,D,C,E,U){let G=!1,O=d(k,E,C,D);s!==O&&(s=O,c(s.object)),G=f(k,E,C,U),G&&p(k,E,C,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(k,D,C,E),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function d(k,D,C,E){let U=E.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let O=k.isInstancedMesh===!0?k.id:0,ne=G[O];ne===void 0&&(ne={},G[O]=ne);let H=ne[C.id];H===void 0&&(H={},ne[C.id]=H);let J=H[U];return J===void 0&&(J=h(l()),H[U]=J),J}function h(k){let D=[],C=[],E=[];for(let U=0;U<t;U++)D[U]=0,C[U]=0,E[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:E,object:k,attributes:{},index:null}}function f(k,D,C,E){let U=s.attributes,G=D.attributes,O=0,ne=C.getAttributes();for(let H in ne)if(ne[H].location>=0){let te=U[H],_e=G[H];if(_e===void 0&&(H==="instanceMatrix"&&k.instanceMatrix&&(_e=k.instanceMatrix),H==="instanceColor"&&k.instanceColor&&(_e=k.instanceColor)),te===void 0||te.attribute!==_e||_e&&te.data!==_e.data)return!0;O++}return s.attributesNum!==O||s.index!==E}function p(k,D,C,E){let U={},G=D.attributes,O=0,ne=C.getAttributes();for(let H in ne)if(ne[H].location>=0){let te=G[H];te===void 0&&(H==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),H==="instanceColor"&&k.instanceColor&&(te=k.instanceColor));let _e={};_e.attribute=te,te&&te.data&&(_e.data=te.data),U[H]=_e,O++}s.attributes=U,s.attributesNum=O,s.index=E}function b(){let k=s.newAttributes;for(let D=0,C=k.length;D<C;D++)k[D]=0}function g(k){m(k,0)}function m(k,D){let C=s.newAttributes,E=s.enabledAttributes,U=s.attributeDivisors;C[k]=1,E[k]===0&&(i.enableVertexAttribArray(k),E[k]=1),U[k]!==D&&(i.vertexAttribDivisor(k,D),U[k]=D)}function _(){let k=s.newAttributes,D=s.enabledAttributes;for(let C=0,E=D.length;C<E;C++)D[C]!==k[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function A(k,D,C,E,U,G,O){O===!0?i.vertexAttribIPointer(k,D,C,U,G):i.vertexAttribPointer(k,D,C,E,U,G)}function S(k,D,C,E){b();let U=E.attributes,G=C.getAttributes(),O=D.defaultAttributeValues;for(let ne in G){let H=G[ne];if(H.location>=0){let J=U[ne];if(J===void 0&&(ne==="instanceMatrix"&&k.instanceMatrix&&(J=k.instanceMatrix),ne==="instanceColor"&&k.instanceColor&&(J=k.instanceColor)),J!==void 0){let te=J.normalized,_e=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;let $=Ie.buffer,fe=Ie.type,ye=Ie.bytesPerElement,Pe=fe===i.INT||fe===i.UNSIGNED_INT||J.gpuType===Po;if(J.isInterleavedBufferAttribute){let ge=J.data,Be=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,lt=J.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Fe=0;Fe<H.locationSize;Fe++)m(H.location+Fe,ge.meshPerAttribute);k.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Fe=0;Fe<H.locationSize;Fe++)g(H.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Fe=0;Fe<H.locationSize;Fe++)A(H.location+Fe,_e/H.locationSize,fe,te,Be*ye,(lt+_e/H.locationSize*Fe)*ye,Pe)}else{if(J.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge,J.meshPerAttribute);k.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ge=0;ge<H.locationSize;ge++)A(H.location+ge,_e/H.locationSize,fe,te,_e*ye,_e/H.locationSize*ge*ye,Pe)}}else if(O!==void 0){let te=O[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(H.location,te);break;case 3:i.vertexAttrib3fv(H.location,te);break;case 4:i.vertexAttrib4fv(H.location,te);break;default:i.vertexAttrib1fv(H.location,te)}}}}_()}function M(){N();for(let k in n){let D=n[k];for(let C in D){let E=D[C];for(let U in E){let G=E[U];for(let O in G)u(G[O].object),delete G[O];delete E[U]}}delete n[k]}}function R(k){if(n[k.id]===void 0)return;let D=n[k.id];for(let C in D){let E=D[C];for(let U in E){let G=E[U];for(let O in G)u(G[O].object),delete G[O];delete E[U]}}delete n[k.id]}function v(k){for(let D in n){let C=n[D];for(let E in C){let U=C[E];if(U[k.id]===void 0)continue;let G=U[k.id];for(let O in G)u(G[O].object),delete G[O];delete U[k.id]}}}function w(k){for(let D in n){let C=n[D],E=k.isInstancedMesh===!0?k.id:0,U=C[E];if(U!==void 0){for(let G in U){let O=U[G];for(let ne in O)u(O[ne].object),delete O[ne];delete U[G]}delete C[E],Object.keys(C).length===0&&delete n[D]}}}function N(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function xg(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function bg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==_n&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&v!==An&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Re("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:S,maxSamples:M,samples:R}}function _g(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Hn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||p===null||p.length===0||s&&!g)s?u(null):c();else{let _=s?0:n,A=_*4,S=m.clippingState||null;l.value=S,S=u(p,h,A,f);for(let M=0;M!==A;++M)S[M]=t[M];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,S=f;A!==b;++A,S+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var ba=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Os(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ki(5,5,5),s=new ft({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Ai});s.uniforms.tEquirect.value=t;let a=new mt(r,s),o=t.minFilter;return t.minFilter===fn&&(t.minFilter=xt),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Sd=256,yg=3,Sg=20,Kd=256,qd=16,Mg=3,wg=new z,Tg=new be,vl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new mt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=wg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Tg));let g=new ts(n,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,Uc(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===rs?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Md(e,!1,!1),n=Math.log2(e)-yg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vr||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Md(i,e,t){return new ba(i,{minFilter:fn,generateMipmaps:e,type:Zt,colorSpace:Yt,depthBuffer:t})}function _a(i,e,t){return new ft({name:i,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Dt,blending:Ai,depthTest:!1,depthWrite:!1})}function Ag(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eg(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wd(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Td(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ro||f===Eo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let b=new ba(p.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ro||f===Eo,b=f===vr||f===rs;if(p||b){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new vl(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new vl(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Ro?h.mapping=vr:f===Eo&&(h.mapping=rs),h}function l(h){let f=0,p=6;for(let b=0;b<p;b++)h[b]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ar("WebGLRenderer: "+n+" extension not supported."),r}}}function Lg(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let b=s.get(p);b&&(e.remove(b),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=b!==null?b.array.length:g.array.length/3-1,A=g.count>=65535?Ns:Fs,S=new A(Math.ceil(_/3)*6,1),M=S.array;if(b!==null){let v=b.array;m=b.version;for(let w=0,N=0;w<_;w+=3){let L=v[w+0],k=v[w+1],D=v[w+2];M[N++]=L,M[N++]=k,M[N++]=k,M[N++]=D,M[N++]=D,M[N++]=L}}else{m=g.version;for(let v=0,w=0;v<_;v+=3){let N=v+0,L=v+1,k=v+2;M[w++]=N,M[w++]=L,M[w++]=L,M[w++]=k,M[w++]=k,M[w++]=N}}S.version=m;let R=s.get(p);R&&e.remove(R),s.set(p,S)}function h(p){let b=s.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let b=r[p].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Ig(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let b=0;for(let g=0;g<f;g++)b+=h[g];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ng(i,e,t){let n=new WeakMap,r=new st;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),b===!0&&(A=3);let S=o.attributes.position.count*A,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let R=new Float32Array(S*M*4*d),v=new Ls(R,S,M,d);v.type=An,v.needsUpdate=!0;let w=A*4;for(let L=0;L<d;L++){let k=g[L],D=m[L],C=_[L],E=S*M*4*L;for(let U=0;U<k.count;U++){let G=U*w;f===!0&&(r.fromBufferAttribute(k,U),R[E+G+0]=r.x,R[E+G+1]=r.y,R[E+G+2]=r.z,R[E+G+3]=0),p===!0&&(r.fromBufferAttribute(D,U),R[E+G+4]=r.x,R[E+G+5]=r.y,R[E+G+6]=r.z,R[E+G+7]=0),b===!0&&(r.fromBufferAttribute(C,U),R[E+G+8]=r.x,R[E+G+9]=r.y,R[E+G+10]=r.z,R[E+G+11]=C.itemSize===4?r.w:1)}}h={count:d,texture:v,size:new Ce(S,M)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function kg(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Dg={[na]:"LINEAR_TONE_MAPPING",[ia]:"REINHARD_TONE_MAPPING",[ra]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[oa]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[aa]:"CUSTOM_TONE_MAPPING"};function Ug(i,e,t,n,r,s){let a=new Nt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new kt;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let d=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new mt(u,d),f=new Tn(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,_=null,A=[],S=!1;this.setSize=function(M,R){a.setSize(M,R),o!==null&&o.setSize(M,R),l!==null&&l.setSize(M,R);for(let v=0;v<A.length;v++){let w=A[v];w.setSize&&w.setSize(M,R)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let R=a.width,v=a.height;A.length>0&&o===null&&(o=new Nt(R,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),l=new Nt(R,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&A.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new bi(R,v),s===!0&&(c.format=Ri,c.type=br)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<A.length;N++){let L=A[N];L.setSize&&L.setSize(R,v),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,R){if(g||M.toneMapping===Nn&&A.length===0)return!1;if(_=R,R!==null){let v=R.width,w=R.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Nn,!0},this.hasRenderPass=function(){return S},this.end=function(M,R){M.toneMapping=m,g=!0;let v=a,w=o;for(let N=0;N<A.length;N++){let L=A[N];L.enabled!==!1&&(L.render(M,w,v,R),L.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,d.defines={},He.getTransfer(p)===$e&&(d.defines.SRGB_TRANSFER="");let N=Dg[b];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(_),M.render(h,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Xd=new At,Yd=new bi(1,1),jd=new Hs(1),Zd=new Ls,Jd=new fo,$d=new Os,Ad=[],Rd=[],Ed=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ad[r];if(s===void 0&&(s=new Float32Array(r),Ad[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Bt(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Bt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Bt(t,n)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function _l(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function Qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=_l(Yd):s=Xd,t.setTexture2D(e||s,r)}function ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jd,r)}function tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=_l(jd):s=$d,t.setTextureCube(e||s,r)}function nv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zd,r)}function iv(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return Og;case 35666:return Gg;case 35674:return Hg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Kg;case 35667:case 35671:return qg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return jg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function rv(i,e){i.uniform1fv(this.addr,e)}function sv(i,e){let t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function av(i,e){let t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function ov(i,e){let t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function lv(i,e){let t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cv(i,e){let t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){let t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function fv(i,e){i.uniform3iv(this.addr,e)}function pv(i,e){i.uniform4iv(this.addr,e)}function mv(i,e){i.uniform1uiv(this.addr,e)}function gv(i,e){i.uniform2uiv(this.addr,e)}function vv(i,e){i.uniform3uiv(this.addr,e)}function xv(i,e){i.uniform4uiv(this.addr,e)}function bv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=_l(Yd):a=Xd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function _v(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Jd,s[a])}function yv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_l(jd):a=$d;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Sv(i,e,t){let n=this.cache,r=e.length,s=bl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Zd,s[a])}function Mv(i){switch(i){case 5126:return rv;case 35664:return sv;case 35665:return av;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return uv;case 5124:case 35670:return hv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return vv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Sv}}var qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function wv(i,e,t){let n=i.name,r=n.length;for(Wc.lastIndex=0;;){let s=Wc.exec(n),a=Wc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ld(t,c===void 0?new qc(o,i,e):new Xc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Yc(o),Ld(t,d)),t=d}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tv=37297,Av=0;function Rv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fd=new Ue;function Ev(i){He._getMatrix(Fd,He.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Rv(i.getShaderSource(e),o)}else return s}function Cv(i,e){let t=Ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[na]:"Linear",[ia]:"Reinhard",[ra]:"Cineon",[sa]:"ACESFilmic",[oa]:"AgX",[la]:"Neutral",[aa]:"Custom"};function Lv(i,e){let t=Pv[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new z;function Iv(){He.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(Dv,Uv)}function Uv(i,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(Bv,zv)}function zv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ov={[ta]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function Gv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[rs]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vv(t),d=Kv(t),h=Fv(t),f=Nv(s),p=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),g.length>0&&(g+=`
`)):(b=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=jc(a),a=kd(a,t),a=Dd(a,t),o=jc(o),o=kd(o,t),o=Dd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+a,A=m+g+o,S=Id(r,r.VERTEX_SHADER,_),M=Id(r,r.FRAGMENT_SHADER,A);r.attachShader(p,S),r.attachShader(p,M),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(L){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(S)||"",C=r.getShaderInfoLog(M)||"",E=k.trim(),U=D.trim(),G=C.trim(),O=!0,ne=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,S,M);else{let H=Nd(r,S,"vertex"),J=Nd(r,M,"fragment");De("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+E+`
`+H+`
`+J)}else E!==""?Re("WebGLProgram: Program Info Log:",E):(U===""||G==="")&&(ne=!1);ne&&(L.diagnostics={runnable:O,programLog:E,vertexShader:{log:U,prefix:b},fragmentShader:{log:G,prefix:g}})}r.deleteShader(S),r.deleteShader(M),v=new ls(r,p),w=kv(r,p)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(p,Tv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=M,this}var Xv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};function Yv(i){return i===Xi||i===fa||i===pa}function jv(i,e,t,n,r,s){let a=new Is,o=new Zc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,N,L,k,D){let C=L.fog,E=k.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,G),ne=h[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Re("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,te=J!==void 0?J.length:0,_e=0;E.morphAttributes.position!==void 0&&(_e=1),E.morphAttributes.normal!==void 0&&(_e=2),E.morphAttributes.color!==void 0&&(_e=3);let Ie,$,fe,ye;if(ne){let me=ei[ne];Ie=me.vertexShader,$=me.fragmentShader}else{Ie=v.vertexShader,$=v.fragmentShader;let me=o.getVertexShaderStage(v),Qe=o.getFragmentShaderStage(v);o.update(v,me,Qe),fe=me.id,ye=Qe.id}let Pe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,lt=k.isBatchedMesh===!0,Fe=!!v.map,Je=!!v.matcap,nt=!!O,We=nt&&O.isPMREMTexture===!0,Ct=!!v.aoMap,Mt=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,gt=!!v.normalMap,Pn=!!v.displacementMap,wt=!!v.emissiveMap,Wt=!!v.metalnessMap,Kt=!!v.roughnessMap,on=v.anisotropy>0,B=v.clearcoat>0,pn=v.diffuseRoughness>0,rt=v.dispersion>0,ot=v.retroreflectivity>0,ue=v.iridescence>0,ut=v.sheen>0,Le=v.transmission>0,ke=on&&!!v.anisotropyMap,T=B&&!!v.clearcoatMap,x=B&&!!v.clearcoatNormalMap,F=B&&!!v.clearcoatRoughnessMap,Q=pn&&!!v.diffuseRoughnessMap,X=ue&&!!v.iridescenceMap,le=ue&&!!v.iridescenceThicknessMap,he=ut&&!!v.sheenColorMap,Y=ut&&!!v.sheenRoughnessMap,j=!!v.specularMap,ce=!!v.specularColorMap,P=!!v.specularIntensityMap,Z=Le&&!!v.transmissionMap,q=Le&&!!v.thicknessMap,ae=!!v.gradientMap,se=!!v.alphaMap,oe=v.alphaTest>0,Se=!!v.alphaHash,Ge=!!v.extensions,re=Nn;v.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ee=We?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Oe={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:$,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:lt,batchingColor:lt&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:Je,envMap:nt,envMapMode:nt&&O.mapping,envMapPMREM:We,envMapMaxLod:We?Ee.length-1:null,envMapSize:We?Ee[0].width:null,aoMap:Ct,lightMap:Mt,bumpMap:ct,normalMap:gt,displacementMap:Pn,emissiveMap:wt,normalMapObjectSpace:gt&&v.normalMapType===ld,normalMapTangentSpace:gt&&v.normalMapType===ga,packedNormalMap:gt&&v.normalMapType===ga&&Yv(v.normalMap.format),metalnessMap:Wt,roughnessMap:Kt,anisotropy:on,anisotropyMap:ke,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:pn,diffuseRoughnessMap:Q,dispersion:rt,retroreflection:ot,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:le,sheen:ut,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:j,specularColorMap:ce,specularIntensityMap:P,transmission:Le,transmissionMap:Z,thicknessMap:q,gradientMap:ae,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:oe,alphaHash:Se,combine:v.combine,mapUv:Fe&&f(v.map.channel),aoMapUv:Ct&&f(v.aoMap.channel),lightMapUv:Mt&&f(v.lightMap.channel),bumpMapUv:ct&&f(v.bumpMap.channel),normalMapUv:gt&&f(v.normalMap.channel),displacementMapUv:Pn&&f(v.displacementMap.channel),emissiveMapUv:wt&&f(v.emissiveMap.channel),metalnessMapUv:Wt&&f(v.metalnessMap.channel),roughnessMapUv:Kt&&f(v.roughnessMap.channel),anisotropyMapUv:ke&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:ce&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:Z&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:se&&f(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(gt||on),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!E.attributes.uv&&(Fe||se),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&gt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:_e,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&He.getTransfer(v.map.colorSpace)===$e,decodeVideoTextureEmissive:wt&&v.emissiveMap.isVideoTexture===!0&&He.getTransfer(v.emissiveMap.colorSpace)===$e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===rn,flipSided:v.side===Dt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&v.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)w.push(N),w.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=h[v.type],N;if(w){let L=ei[w];N=Ci.clone(L.uniforms)}else N=v.uniforms;return N}function A(v,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new qv(i,w,v,r),c.push(N),u.set(w,N)),N}function S(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:R}}function Zv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,b,g,m){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:m},i[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=b,_.renderOrder=h.renderOrder,_.z=g,_.group=m),e++,_}function l(h,f,p,b,g,m,_){_.reversedDepth===!0&&(g=-g);let A=o(h,f,p,b,g,m);p.transmission>0?n.push(A):p.transparent===!0?r.push(A):t.push(A)}function c(h,f,p,b,g,m){let _=o(h,f,p,b,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||Jv),n.length>1&&n.sort(f||zd),r.length>1&&r.sort(f||zd)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function $v(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Od,i.set(n,[a])):r>=s.length?(a=new Od,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new be};break;case"SpotLight":t={position:new z,direction:new z,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tx=0;function nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ix(i){let e=new Qv,t=ex(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let r=new z,s=new Ne,a=new Ne;function o(c){let u=0,d=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,_=0,A=0,S=0,M=0,R=0,v=0,w=0,N=0,L=0;c.sort(nx);for(let D=0,C=c.length;D<C;D++){let E=c[D],U=E.color,G=E.intensity,O=E.distance,ne=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Xi?ne=E.shadow.map.texture:ne=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=U.r*G,d+=U.g*G,h+=U.b*G;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],G);L++}else if(E.isSunLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,te=t.get(E);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ne;let _e=J.getViewportCount();for(let Ie=0;Ie<_e;Ie++)n.sunShadowMatrix[b+Ie]=J.getMatrix(Ie),n.sunShadowCascade[b+Ie]=J._cascadeData[Ie];b+=_e,p++}n.sun[f]=H,f++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,te=t.get(E);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=E.shadow.matrix,M++}n.directional[g]=H,g++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(U).multiplyScalar(G),H.distance=O,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[_]=H;let J=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,J.updateMatrices(E),E.castShadow&&N++),n.spotLightMatrix[_]=J.matrix,E.castShadow){let te=t.get(E);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=ne,v++}_++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(U).multiplyScalar(G),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[A]=H,A++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let J=E.shadow,te=t.get(E);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=E.shadow.matrix,R++}n.point[m]=H,m++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(G),H.groundColor.copy(E.groundColor).multiplyScalar(G),n.hemi[S]=H,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let k=n.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==_||k.rectAreaLength!==A||k.hemiLength!==S||k.numSunShadows!==p||k.numDirectionalShadows!==M||k.numPointShadows!==R||k.numSpotShadows!==v||k.numSpotMaps!==w||k.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=A,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,k.sunLength=f,k.directionalLength=g,k.pointLength=m,k.spotLength=_,k.rectAreaLength=A,k.hemiLength=S,k.numSunShadows=p,k.numDirectionalShadows=M,k.numPointShadows=R,k.numSpotShadows=v,k.numSpotMaps=w,k.numLightProbes=L,n.version=tx++)}function l(c,u){let d=0,h=0,f=0,p=0,b=0,g=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let S=c[_];if(S.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(S.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let e=new ix(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Gd(i),e.set(r,[o])):s>=a.length?(o=new Gd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ox=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],lx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hd=new Ne,va=new z,Kc=new z;function cx(i,e,t){let n=new Wi,r=new Ce,s=new Ce,a=new st,o=new vo,l=new xo,c={},u=t.maxTextureSize,d={[dn]:Dt,[Dt]:dn,[rn]:rn},h=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:sx,fragmentShader:ax}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new mt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let m=this.type;this.render=function(R,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Bh&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(U=>U.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,U=R.length;E<U;E++){let G=R[E],O=G.shadow;if(O===void 0){Re("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let ne=O.getFrameExtents();r.multiply(ne),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,O.mapSize.y=s.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ns){if(G.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Nt(r.x,r.y,{format:Xi,type:Zt,minFilter:xt,magFilter:xt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new bi(r.x,r.y,An),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=vi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tt,O.map.depthTexture.magFilter=Tt}else G.isPointLight?(O.map=new ba(r.x),O.map.depthTexture=new Hs(r.x,Vn)):(O.map=new Nt(r.x,r.y),O.map.depthTexture=new bi(r.x,r.y,Vn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=vi,this.type===ta?(O.map.depthTexture.compareFunction=H?Ic:Lc,O.map.depthTexture.minFilter=xt,O.map.depthTexture.magFilter=xt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tt,O.map.depthTexture.magFilter=Tt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,w);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let _e=0;_e<J;_e++){let Ie=O.getCamera(_e);if(G.isPointLight){let $=O.camera,fe=O.matrix,ye=G.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),va.setFromMatrixPosition(G.matrixWorld),$.position.copy(va),Kc.copy($.position),Kc.add(ox[_e]),$.up.copy(lx[_e]),$.lookAt(Kc),$.updateMatrixWorld(),fe.makeTranslation(-va.x,-va.y,-va.z),Hd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Hd,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(O.map),i.clear());let $=O.getViewport(_e);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),D.viewport(a)}n=O.getFrustum(_e),S(v,w,Ie,G,te,this.type)}O.isPointLightShadow!==!0&&this.type===ns&&_(O,w),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,L,k)};function _(R,v){let w=e.update(b);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Nt(r.x,r.y,{format:Xi,type:Zt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,w,h,b,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,w,f,b,null)}function A(R,v,w,N){let L=null,k=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)L=k;else if(L=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=L.uuid,C=v.uuid,E=c[D];E===void 0&&(E={},c[D]=E);let U=E[C];U===void 0&&(U=L.clone(),E[C]=U,v.addEventListener("dispose",M)),L=U}if(L.visible=v.visible,L.wireframe=v.wireframe,N===ns?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:d[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let D=i.properties.get(L);D.light=w}return L}function S(R,v,w,N,L,k){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===ns)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let E=e.update(R),U=R.material;if(Array.isArray(U)){let G=E.groups;for(let O=0,ne=G.length;O<ne;O++){let H=G[O],J=U[H.materialIndex];if(J&&J.visible){let te=A(R,J,N,k);R.onBeforeShadow(i,R,v,w,E,te,H),i.renderBufferDirect(w,null,E,te,R,H),R.onAfterShadow(i,R,v,w,E,te,H)}}}else if(U.visible){let G=A(R,U,N,k);R.onBeforeShadow(i,R,v,w,E,G,null),i.renderBufferDirect(w,null,E,G,R,null),R.onAfterShadow(i,R,v,w,E,G,null)}}let C=R.children;for(let E=0,U=C.length;E<U;E++)S(C[E],v,w,N,L,k)}function M(R){R.target.removeEventListener("dispose",M);for(let w in c){let N=c[w],L=R.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function ux(i,e){function t(){let P=!1,Z=new st,q=null,ae=new st(0,0,0,0);return{setMask:function(se){q!==se&&!P&&(i.colorMask(se,se,se,se),q=se)},setLocked:function(se){P=se},setClear:function(se,oe,Se,Ge,re){re===!0&&(se*=Ge,oe*=Ge,Se*=Ge),Z.set(se,oe,Se,Ge),ae.equals(Z)===!1&&(i.clearColor(se,oe,Se,Ge),ae.copy(Z))},reset:function(){P=!1,q=null,ae.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,q=null,ae=null,se=null;return{setReversed:function(oe){if(Z!==oe){let Se=e.get("EXT_clip_control");oe?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Z=oe;let Ge=se;se=null,this.setClear(Ge)}},getReversed:function(){return Z},setTest:function(oe){oe?ge(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(oe){q!==oe&&!P&&(i.depthMask(oe),q=oe)},setFunc:function(oe){if(Z&&(oe=xd[oe]),ae!==oe){switch(oe){case ro:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=oe}},setLocked:function(oe){P=oe},setClear:function(oe){se!==oe&&(se=oe,Z&&(oe=1-oe),i.clearDepth(oe))},reset:function(){P=!1,q=null,ae=null,se=null,Z=!1}}}function r(){let P=!1,Z=null,q=null,ae=null,se=null,oe=null,Se=null,Ge=null,re=null;return{setTest:function(Ee){P||(Ee?ge(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Ee){Z!==Ee&&!P&&(i.stencilMask(Ee),Z=Ee)},setFunc:function(Ee,Oe,me){(q!==Ee||ae!==Oe||se!==me)&&(i.stencilFunc(Ee,Oe,me),q=Ee,ae=Oe,se=me)},setOp:function(Ee,Oe,me){(oe!==Ee||Se!==Oe||Ge!==me)&&(i.stencilOp(Ee,Oe,me),oe=Ee,Se=Oe,Ge=me)},setLocked:function(Ee){P=Ee},setClear:function(Ee){re!==Ee&&(i.clearStencil(Ee),re=Ee)},reset:function(){P=!1,Z=null,q=null,ae=null,se=null,oe=null,Se=null,Ge=null,re=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,A=null,S=null,M=null,R=null,v=null,w=new be(0,0,0),N=0,L=!1,k=null,D=null,C=null,E=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=ne>=2);let J=null,te={},_e=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),$=new st().fromArray(_e),fe=new st().fromArray(Ie);function ye(P,Z,q,ae){let se=new Uint8Array(4),oe=i.createTexture();i.bindTexture(P,oe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<q;Se++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(Z+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return oe}let Pe={};Pe[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Or),ct(!1),gt(vc),ge(i.CULL_FACE),Ct(Ai);function ge(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Be(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function lt(P,Z){return h[P]!==Z?(i.bindFramebuffer(P,Z),h[P]=Z,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Z),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Fe(P,Z){let q=p,ae=!1;if(P){q=f.get(Z),q===void 0&&(q=[],f.set(Z,q));let se=P.textures;if(q.length!==se.length||q[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Se=se.length;oe<Se;oe++)q[oe]=i.COLOR_ATTACHMENT0+oe;q.length=se.length,ae=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(q)}function Je(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let nt={[gr]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};nt[Hh]=i.MIN,nt[Vh]=i.MAX;let We={[Wh]:i.ZERO,[Kh]:i.ONE,[qh]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[Qh]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(P,Z,q,ae,se,oe,Se,Ge,re,Ee){if(P===Ai){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),P!==zh){if(P!==m||Ee!==L){if((_!==gr||M!==gr)&&(i.blendEquation(i.FUNC_ADD),_=gr,M=gr),Ee)switch(P){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jt:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",P);break}else switch(P){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",P);break}A=null,S=null,R=null,v=null,w.set(0,0,0),N=0,m=P,L=Ee}return}se=se||Z,oe=oe||q,Se=Se||ae,(Z!==_||se!==M)&&(i.blendEquationSeparate(nt[Z],nt[se]),_=Z,M=se),(q!==A||ae!==S||oe!==R||Se!==v)&&(i.blendFuncSeparate(We[q],We[ae],We[oe],We[Se]),A=q,S=ae,R=oe,v=Se),(Ge.equals(w)===!1||re!==N)&&(i.blendColor(Ge.r,Ge.g,Ge.b,re),w.copy(Ge),N=re),m=P,L=!1}function Mt(P,Z){P.side===rn?Be(i.CULL_FACE):ge(i.CULL_FACE);let q=P.side===Dt;Z&&(q=!q),ct(q),P.blending===is&&P.transparent===!1?Ct(Ai):Ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let ae=P.stencilWrite;o.setTest(ae),ae&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),wt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){k!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),k=P)}function gt(P){P!==Dh?(ge(i.CULL_FACE),P!==D&&(P===vc?i.cullFace(i.BACK):P===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),D=P}function Pn(P){P!==C&&(O&&i.lineWidth(P),C=P)}function wt(P,Z,q){P?(ge(i.POLYGON_OFFSET_FILL),(E!==Z||U!==q)&&(E=Z,U=q,a.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):Be(i.POLYGON_OFFSET_FILL)}function Wt(P){P?ge(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Kt(P){P===void 0&&(P=i.TEXTURE0+G-1),J!==P&&(i.activeTexture(P),J=P)}function on(P,Z,q){q===void 0&&(J===null?q=i.TEXTURE0+G-1:q=J);let ae=te[q];ae===void 0&&(ae={type:void 0,texture:void 0},te[q]=ae),(ae.type!==P||ae.texture!==Z)&&(J!==q&&(i.activeTexture(q),J=q),i.bindTexture(P,Z||Pe[P]),ae.type=P,ae.texture=Z)}function B(){let P=te[J];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pn(){try{i.compressedTexImage2D(...arguments)}catch(P){De("WebGLState:",P)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(P){De("WebGLState:",P)}}function ot(){try{i.texSubImage2D(...arguments)}catch(P){De("WebGLState:",P)}}function ue(){try{i.texSubImage3D(...arguments)}catch(P){De("WebGLState:",P)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(P){De("WebGLState:",P)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(P){De("WebGLState:",P)}}function ke(){try{i.texStorage2D(...arguments)}catch(P){De("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){De("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){De("WebGLState:",P)}}function F(){try{i.texImage3D(...arguments)}catch(P){De("WebGLState:",P)}}function Q(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function X(P,Z){d[P]!==Z&&(i.pixelStorei(P,Z),d[P]=Z)}function le(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function he(P){fe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function Y(P,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let ae=q.get(P);ae===void 0&&(ae=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ae,ae),q.set(P,ae))}function j(P,Z,q){let se=c.get(Z).get(P);l[se]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,q),l[se]=q)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,te={},h={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,A=null,S=null,M=null,R=null,v=null,w=new be(0,0,0),N=0,L=!1,k=null,D=null,C=null,E=null,U=null,$.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Be,bindFramebuffer:lt,drawBuffers:Fe,useProgram:Je,setBlending:Ct,setMaterial:Mt,setFlipSided:ct,setCullFace:gt,setLineWidth:Pn,setPolygonOffset:wt,setScissorTest:Wt,activeTexture:Kt,bindTexture:on,unbindTexture:B,compressedTexImage2D:pn,compressedTexImage3D:rt,texImage2D:x,texImage3D:F,pixelStorei:X,getParameter:Q,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:ke,texStorage3D:T,texSubImage2D:ot,texSubImage3D:ue,compressedTexSubImage2D:ut,compressedTexSubImage3D:Le,scissor:le,viewport:he,reset:ce}}function hx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,b=new FinalizationRegistry(T=>p.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return g?new OffscreenCanvas(T,x):Vr("canvas")}function _(T,x,F){let Q=1,X=ke(T);if((X.width>F||X.height>F)&&(Q=F/Math.max(X.width,X.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(Q*X.width),he=Math.floor(Q*X.height);h===void 0&&(h=m(le,he));let Y=x?m(le,he):h;return Y.width=le,Y.height=he,Y.getContext("2d").drawImage(T,0,0,le,he),Re("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+le+"x"+he+")."),Y}else return"data"in T&&Re("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),T;return T}function A(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,x,F,Q,X,le=!1){if(T!==null){if(i[T]!==void 0)return i[T];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;Q&&(he=e.get("EXT_texture_norm16"),he||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8),F===i.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),F===i.SHORT&&he&&(Y=he.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8),F===i.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),F===i.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),F===i.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let j=le?Cs:He.getTransfer(X);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=j===$e?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),F===i.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(T,x){let F;return T?x===null||x===Vn||x===br?F=i.DEPTH24_STENCIL8:x===An?F=i.DEPTH32F_STENCIL8:x===as&&(F=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Vn||x===br?F=i.DEPTH_COMPONENT24:x===An?F=i.DEPTH_COMPONENT32F:x===as&&(F=i.DEPTH_COMPONENT16),F}function w(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tt&&T.minFilter!==xt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function N(T){let x=new WeakRef(T);n.get(T).__ref=x,p.add(x),b.register(T,x,x)}function L(T){let x=n.get(T).__ref;x!==void 0&&(p.delete(x),b.unregister(x))}function k(T){C(T.target)}function D(T){E(T.target)}function C(T){T.removeEventListener("dispose",k),L(T),G(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function E(T){T.removeEventListener("dispose",D),L(T),ne(T)}function U(){for(let T of p){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?E(x):C(x))}p.clear(),d.clear()}function G(T){let x=n.get(T);if(x.__webglInit===void 0)return;let F=T.source,Q=f.get(F);if(Q){let X=Q[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&O(T),Object.keys(Q).length===0&&f.delete(F)}n.remove(T)}function O(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let F=T.source,Q=f.get(F);delete Q[x.__cacheKey],a.memory.textures--}function ne(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&C(F),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let le=0;le<x.__webglFramebuffer[X].length;le++)i.deleteFramebuffer(x.__webglFramebuffer[X][le]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=T.textures;for(let X=0,le=Q.length;X<le;X++){let he=n.get(Q[X]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[X])}n.remove(T)}let H=0;function J(){H=0}function te(){return H}function _e(T){H=T}function Ie(){let T=H;return T>=r.maxTextures&&Re("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,T}function $(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function fe(T,x){let F=n.get(T);if(T.isVideoTexture&&ut(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let Q=T.image;if(Q===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(F,T,x);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function ye(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Mt(F,T,x);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Pe(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Mt(F,T,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function ge(T,x){let F=n.get(T);if(T.version>0&&F.__version!==T.version){ct(F,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Be={[Gi]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},lt={[Tt]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[ss]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},Fe={[ud]:i.NEVER,[Fc]:i.ALWAYS,[hd]:i.LESS,[Lc]:i.LEQUAL,[dd]:i.EQUAL,[Ic]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function Je(T,x){if(x.type===An&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xt||x.magFilter===ss||x.magFilter===xr||x.magFilter===fn||x.minFilter===xt||x.minFilter===ss||x.minFilter===xr||x.minFilter===fn)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Be[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Be[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Be[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==xr&&x.minFilter!==fn||x.type===An&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",k),N(x));let Q=x.source,X=f.get(Q);X===void 0&&(X={},f.set(Q,X));let le=$(x);if(le!==T.__cacheKey){X[le]===void 0&&(X[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),X[le].usedTimes++;let he=X[T.__cacheKey];he!==void 0&&(X[T.__cacheKey].usedTimes--,he.usedTimes===0&&O(x)),T.__cacheKey=le,T.__webglTexture=X[le].texture}return F}function We(T,x,F){return Math.floor(Math.floor(T/F)/x)}function Ct(T,x,F,Q){let le=T.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,Q,x.data);else{le.sort((P,Z)=>P.start-Z.start);let he=0;for(let P=1;P<le.length;P++){let Z=le[he],q=le[P],ae=Z.start+Z.count,se=We(q.start,x.width,4),oe=We(Z.start,x.width,4);q.start<=ae+1&&se===oe&&We(q.start+q.count-1,x.width,4)===se?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++he,le[he]=q)}le.length=he+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,Z=le.length;P<Z;P++){let q=le[P],ae=Math.floor(q.start/4),se=Math.ceil(q.count/4),oe=ae%x.width,Se=Math.floor(ae/x.width),Ge=se,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,oe,Se,Ge,re,F,Q,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Mt(T,x,F){let Q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=i.TEXTURE_3D);let X=nt(T,x),le=x.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+F);let he=n.get(le);if(le.version!==he.__version||X===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let re=He.getPrimaries(He.workingColorSpace),Ee=x.colorSpace===Ei?null:He.getPrimaries(x.colorSpace),Oe=x.colorSpace===Ei||re===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=_(x.image,!1,r.maxTextureSize);j=Le(x,j);let ce=s.convert(x.format,x.colorSpace),P=s.convert(x.type),Z=R(x.internalFormat,ce,P,x.normalized,x.colorSpace,x.isVideoTexture);Je(Q,x);let q,ae=x.mipmaps,se=x.isVideoTexture!==!0,oe=he.__version===void 0||X===!0,Se=le.dataReady,Ge=w(x,j);if(x.isDepthTexture)Z=v(x.format===Ri,x.type),oe&&(se?t.texStorage2D(i.TEXTURE_2D,1,Z,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Z,j.width,j.height,0,ce,P,null));else if(x.isDataTexture)if(ae.length>0){se&&oe&&t.texStorage2D(i.TEXTURE_2D,Ge,Z,ae[0].width,ae[0].height);for(let re=0,Ee=ae.length;re<Ee;re++)q=ae[re],se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,P,q.data):t.texImage2D(i.TEXTURE_2D,re,Z,q.width,q.height,0,ce,P,q.data);x.generateMipmaps=!1}else se?(oe&&t.texStorage2D(i.TEXTURE_2D,Ge,Z,j.width,j.height),Se&&Ct(x,j,ce,P)):t.texImage2D(i.TEXTURE_2D,0,Z,j.width,j.height,0,ce,P,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Z,ae[0].width,ae[0].height,j.depth);for(let re=0,Ee=ae.length;re<Ee;re++)if(q=ae[re],x.format!==_n)if(ce!==null)if(se){if(Se)if(x.layerUpdates.size>0){let Oe=Vc(q.width,q.height,x.format,x.type);for(let me of x.layerUpdates){let Qe=q.data.subarray(me*Oe/q.data.BYTES_PER_ELEMENT,(me+1)*Oe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,me,q.width,q.height,1,ce,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,j.depth,ce,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Z,q.width,q.height,j.depth,0,q.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,j.depth,ce,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Z,q.width,q.height,j.depth,0,ce,P,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{se&&oe&&t.texStorage2D(i.TEXTURE_2D,Ge,Z,ae[0].width,ae[0].height);for(let re=0,Ee=ae.length;re<Ee;re++)q=ae[re],x.format!==_n?ce!==null?se?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Z,q.width,q.height,0,q.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,P,q.data):t.texImage2D(i.TEXTURE_2D,re,Z,q.width,q.height,0,ce,P,q.data)}else if(x.isDataArrayTexture)if(se){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Z,j.width,j.height,j.depth),Se)if(x.layerUpdates.size>0){let re=Vc(j.width,j.height,x.format,x.type);for(let Ee of x.layerUpdates){let Oe=j.data.subarray(Ee*re/j.data.BYTES_PER_ELEMENT,(Ee+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,j.width,j.height,1,ce,P,Oe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,j.width,j.height,j.depth,0,ce,P,j.data);else if(x.isData3DTexture)se?(oe&&t.texStorage3D(i.TEXTURE_3D,Ge,Z,j.width,j.height,j.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,Z,j.width,j.height,j.depth,0,ce,P,j.data);else if(x.isFramebufferTexture){if(oe)if(se)t.texStorage2D(i.TEXTURE_2D,Ge,Z,j.width,j.height);else{let re=j.width,Ee=j.height;for(let Oe=0;Oe<Ge;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Z,re,Ee,0,ce,P,null),re>>=1,Ee>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),j.parentNode!==re){re.appendChild(j),d.add(x),re.onpaint=Ee=>{let Oe=Ee.changedElements;for(let me of d)Oe.includes(me.image)&&(me.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Oe=i.RGBA,me=i.RGBA,Qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,me,Qe,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(se&&oe){let re=ke(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ge,Z,re.width,re.height)}for(let re=0,Ee=ae.length;re<Ee;re++)q=ae[re],se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,P,q):t.texImage2D(i.TEXTURE_2D,re,Z,ce,P,q);x.generateMipmaps=!1}else if(se){if(oe){let re=ke(j);t.texStorage2D(i.TEXTURE_2D,Ge,Z,re.width,re.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,P,j)}else t.texImage2D(i.TEXTURE_2D,0,Z,ce,P,j);A(x)&&x.mipmapsAutoUpdate===!0&&S(Q),he.__version=le.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ct(T,x,F){if(x.image.length!==6)return;let Q=nt(T,x),X=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let le=n.get(X);if(X.version!==le.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);let he=He.getPrimaries(He.workingColorSpace),Y=x.colorSpace===Ei?null:He.getPrimaries(x.colorSpace),j=x.colorSpace===Ei||he===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,Z=[];for(let me=0;me<6;me++)!ce&&!P?Z[me]=_(x.image[me],!0,r.maxCubemapSize):Z[me]=P?x.image[me].image:x.image[me],Z[me]=Le(x,Z[me]);let q=Z[0],ae=s.convert(x.format,x.colorSpace),se=s.convert(x.type),oe=R(x.internalFormat,ae,se,x.normalized,x.colorSpace),Se=x.isVideoTexture!==!0,Ge=le.__version===void 0||Q===!0,re=X.dataReady,Ee=w(x,q);Je(i.TEXTURE_CUBE_MAP,x);let Oe;if(x.isDepthTexture){if(oe=v(x.format===Ri,x.type),Ge)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,q.width,q.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,q.width,q.height,0,ae,se,null)}else if(ce){Se&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,oe,q.width,q.height);for(let me=0;me<6;me++){Oe=Z[me].mipmaps;for(let Qe=0;Qe<Oe.length;Qe++){let _t=Oe[Qe];x.format!==_n?ae!==null?Se?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe,0,0,_t.width,_t.height,ae,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe,oe,_t.width,_t.height,0,_t.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe,0,0,_t.width,_t.height,ae,se,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe,oe,_t.width,_t.height,0,ae,se,_t.data)}}}else{if(Oe=x.mipmaps,Se&&Ge){Oe.length>0&&Ee++;let me=ke(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,oe,me.width,me.height)}for(let me=0;me<6;me++)if(P){Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Z[me].width,Z[me].height,ae,se,Z[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,Z[me].width,Z[me].height,0,ae,se,Z[me].data);for(let Qe=0;Qe<Oe.length;Qe++){let Un=Oe[Qe].image[me].image;Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe+1,0,0,Un.width,Un.height,ae,se,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe+1,oe,Un.width,Un.height,0,ae,se,Un.data)}}else{Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ae,se,Z[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,ae,se,Z[me]);for(let Qe=0;Qe<Oe.length;Qe++){let _t=Oe[Qe];Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe+1,0,0,ae,se,_t.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Qe+1,oe,ae,se,_t.image[me])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),le.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function gt(T,x,F,Q,X,le){let he=s.convert(F.format,F.colorSpace),Y=s.convert(F.type),j=R(F.internalFormat,he,Y,F.normalized,F.colorSpace),ce=n.get(x),P=n.get(F);if(P.__renderTarget=x,!ce.__hasExternalTextures){let Z=Math.max(1,x.width>>le),q=Math.max(1,x.height>>le);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,le,j,Z,q,x.depth,0,he,Y,null):t.texImage2D(X,le,j,Z,q,0,he,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,X,P.__webglTexture,0,ot(x)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,X,P.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(T,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let Q=x.depthTexture,X=Q&&Q.isDepthTexture?Q.type:null,le=v(x.stencilBuffer,X),he=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),le,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),le,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,le,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,T)}else{let Q=x.textures;for(let X=0;X<Q.length;X++){let le=Q[X],he=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),j=R(le.internalFormat,he,Y,le.normalized,le.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),j,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,x,F){let Q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(x.depthTexture);X.__renderTarget=x;let le=Q?x.depthTexture.image[0]:x.depthTexture.image;(!X.__webglTexture||le.width!==x.width||le.height!==x.height)&&(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),Q?ge(x.depthTexture,0):fe(x.depthTexture,0);let he=X.__webglTexture,Y=ot(x),j=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ce=x.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===vi)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,he,0);else if(x.depthTexture.format===Ri)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(T){let x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",X)};Q.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=Q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)wt(x.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?wt(x.__webglFramebuffer[0],T,0):wt(x.__webglFramebuffer,T,0);else if(F){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=i.createRenderbuffer(),Pn(x.__webglDepthbuffer[Q],T,!1);else{let X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Pn(x.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(T,x,F){let Q=n.get(T);x!==void 0&&gt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Wt(T)}function on(T){let x=T.texture,F=n.get(T),Q=n.get(x);T.addEventListener("dispose",D),N(T);let X=T.textures,le=T.isWebGLCubeRenderTarget===!0,he=X.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=x.version,a.memory.textures++),le){F.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){F.__webglFramebuffer[Y]=[];for(let j=0;j<x.mipmaps.length;j++)F.__webglFramebuffer[Y][j]=i.createFramebuffer()}else F.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)F.__webglFramebuffer[Y]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(he)for(let Y=0,j=X.length;Y<j;Y++){let ce=n.get(X[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ue(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Y=0;Y<X.length;Y++){let j=X[Y];F.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Y]);let ce=s.convert(j.format,j.colorSpace),P=s.convert(j.type),Z=R(j.internalFormat,ce,P,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),q=ot(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,F.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Je(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)gt(F.__webglFramebuffer[Y][j],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else gt(F.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,j=X.length;Y<j;Y++){let ce=X[Y],P=n.get(ce),Z=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,P.__webglTexture),Je(Z,ce),gt(F.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+Y,Z,0),A(ce)&&S(Z)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Je(Y,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)gt(F.__webglFramebuffer[j],T,x,i.COLOR_ATTACHMENT0,Y,j);else gt(F.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Y,0);A(x)?S(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Wt(T)}function B(T){let x=T.textures;for(let F=0,Q=x.length;F<Q;F++){let X=x[F];if(A(X)&&X.mipmapsAutoUpdate===!0){let le=M(T),he=n.get(X).__webglTexture;t.bindTexture(le,he),S(le),t.unbindTexture()}}}let pn=[];function rt(T){if(T.samples>0){if(ue(T)===!1){let x=T.textures,F=T.width,Q=T.height,X=i.COLOR_BUFFER_BIT,le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(T),Y=x.length>1;if(Y)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let P=n.get(x[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,F,Q,0,0,F,Q,X,i.NEAREST),l===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&pn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let P=n.get(x[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ot(T){return Math.min(r.maxSamples,T.samples)}function ue(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ut(T){let x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function Le(T,x){let F=T.colorSpace,Q=T.format,X=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Yt&&F!==Ei&&(He.getTransfer(F)===$e?(Q!==_n||X!==bn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",F)),x}function ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=_e,this.setTexture2D=fe,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=Kt,this.setupRenderTarget=on,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ue,this.dispose=U}function dx(i,e){function t(n,r=Ei){let s,a=He.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Cc)return i.RGB;if(n===_n)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===ca||n===ua||n===ha||n===da)if(a===$e)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Bo||n===zo||n===Oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Ho||n===Vo||n===Wo||n===Ko||n===fa||n===qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Go||n===Ho)return a===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return s.COMPRESSED_R11_EAC;if(n===Ko)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return s.COMPRESSED_RG11_EAC;if(n===qo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xo||n===Yo||n===jo||n===Zo||n===Jo||n===$o||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ol)return a===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===pa||n===dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new $c,m={},_=t.getContextAttributes(),A=null,S=null,M=[],R=[],v=new Ce,w=null,N=null,L=new Xt;L.viewport=new st;let k=new Xt;k.viewport=new st;let D=[L,k],C=new Ao,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=M[$];return fe===void 0&&(fe=new qr,M[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=M[$];return fe===void 0&&(fe=new qr,M[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=M[$];return fe===void 0&&(fe=new qr,M[$]=fe),fe.getHandSpace()};function G($){let fe=R.indexOf($.inputSource);if(fe===-1)return;let ye=M[fe];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",ne);for(let $=0;$<M.length;$++){let fe=R[$];fe!==null&&(R[$]=null,M[$].disconnect(fe))}E=null,U=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(A),f=null,h=null,d=null,r=null,S=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",O),r.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Ri:vi,Pe=_.stencil?br:Vn);let Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Nt(h.textureWidth,h.textureHeight,{format:_n,type:bn,depthTexture:new bi(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Nt(f.framebufferWidth,f.framebufferHeight,{format:_n,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne($){for(let fe=0;fe<$.removed.length;fe++){let ye=$.removed[fe],Pe=R.indexOf(ye);Pe>=0&&(R[Pe]=null,M[Pe].disconnect(ye))}for(let fe=0;fe<$.added.length;fe++){let ye=$.added[fe],Pe=R.indexOf(ye);if(Pe===-1){for(let Be=0;Be<M.length;Be++)if(Be>=R.length){R.push(ye),Pe=Be;break}else if(R[Be]===null){R[Be]=ye,Pe=Be;break}if(Pe===-1)break}let ge=M[Pe];ge&&ge.connect(ye)}}function H($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let fe=$.near,ye=$.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),C.near=k.near=L.near=fe,C.far=k.far=L.far=ye,(E!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),E=C.near,U=C.far),C.layers.mask=$.layers.mask|6,L.layers.mask=C.layers.mask&-5,k.layers.mask=C.layers.mask&-3;let Pe=$.parent,ge=C.cameras;H(C,Pe);for(let Be=0;Be<ge.length;Be++)H(ge[Be],Pe);C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),J($,C,Pe)};function J($,fe,ye){ye===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function($){return m[$]};let te=null;function _e($,fe){if(u=fe.getViewerPose(c||a),p=fe,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;ye.length!==C.cameras.length&&(C.cameras.length=0,Pe=!0);for(let Fe=0;Fe<ye.length;Fe++){let Je=ye[Fe],nt=null;if(f!==null)nt=f.getViewport(Je);else{let Ct=d.getViewSubImage(h,Je);nt=Ct.viewport,Fe===0&&(e.setRenderTargetTextures(S,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(S))}let We=D[Fe];We===void 0&&(We=new Xt,We.layers.enable(Fe),We.viewport=new st,D[Fe]=We),We.matrix.fromArray(Je.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Je.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(nt.x,nt.y,nt.width,nt.height),Fe===0&&(C.matrix.copy(We.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pe===!0&&C.cameras.push(We)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Fe=d.getDepthInformation(ye[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,r.renderState)}if(ge&&ge.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Fe=0;Fe<ye.length;Fe++){let Je=ye[Fe].camera;if(Je){let nt=m[Je];nt||(nt=new Vs,m[Je]=nt);let We=d.getCameraImage(Je);nt.sourceTexture=We}}}}for(let ye=0;ye<M.length;ye++){let Pe=R[ye],ge=M[ye];Pe!==null&&ge!==void 0&&ge.update(Pe,fe,c||a)}te&&te($,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Ie=new Vd;Ie.setAnimationLoop(_e),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}},mx=new Ne,Qd=new Ue;Qd.set(-1,0,0,0,1,0,0,0,1);function gx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Oc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),b(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,S=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vx(i,e,t,n){let r={},s={};function a(_,A){let S=A.program;n.uniformBlockBinding(_,S,r[_.id])}function o(_,A){let S=r[_.id];S===void 0&&(p(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",g));let M=A.program;n.updateUBOMapping(_,M);let R=e.render.frame;s[_.id]!==R&&(c(_),s[_.id]=R)}function l(_){let A=i.createBuffer(),S=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],S=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,v=S.length;R<v;R++){let w=S[R];if(Array.isArray(w))for(let N=0,L=w.length;N<L;N++)u(w[N],R,N,M);else u(w,R,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,A,S,M){if(h(_,A,S,M)===!0){let R=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let N=0;N<v.length;N++){let L=v[N],k=b(L,!0);d(L,_.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}function d(_,A,S){typeof _=="number"||typeof _=="boolean"?A[S]=_:_.isMatrix3?(A[S]=_.elements[0],A[S+1]=_.elements[1],A[S+2]=_.elements[2],A[S+3]=0,A[S+4]=_.elements[3],A[S+5]=_.elements[4],A[S+6]=_.elements[5],A[S+7]=0,A[S+8]=_.elements[6],A[S+9]=_.elements[7],A[S+10]=_.elements[8],A[S+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-S),S):_.toArray(A,S)}function h(_,A,S,M){let R=_.value,v=A+"_"+S;if(Array.isArray(R)){M[v]===void 0&&(M[v]=[]);let w=M[v],N=!1;for(let L=0;L<R.length;L++)f(R[L],w,L)===!0&&(N=!0);return N}return f(R,M,v)}function f(_,A,S){if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{let M=A[S];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let A=_.uniforms,S=0,M=16;for(let v=0,w=A.length;v<w;v++){let N=Array.isArray(A[v])?A[v]:[A[v]];for(let L=0,k=N.length;L<k;L++){let D=N[L],C=Array.isArray(D.value)?D.value:[D.value],E=Array.isArray(A[v])||Array.isArray(D.value),U=S;for(let O=0,ne=C.length;O<ne;O++){let H=C[O],J=b(H,E),te=S%M,_e=te%J.boundary,Ie=te+_e;S+=_e,Ie!==0&&M-Ie<J.storage&&(S+=M-Ie),O===0&&(U=S),S+=J.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((S-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let R=S%M;return R>0&&(S+=M-R),_.__size=S,_.__cache={},this}function b(_,A){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let A=_.target;A.removeEventListener("dispose",g),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function bx(){return Qn===null&&(Qn=new Vi(xx,16,16,Xi,Zt),Qn.name="DFG_LUT",Qn.minFilter=xt,Qn.magFilter=xt,Qn.wrapS=In,Qn.wrapT=In,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var xl=class{constructor(e={}){let{canvas:t=md(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Do,ko,No]),m=new Set([bn,Vn,as,br,Lo,Io]),_=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},M=null,R=null,v=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,k=!1,D=null,C=null,E=null,U=null;this._outputColorSpace=Ft;let G=0,O=0,ne=null,H=-1,J=null,te=new st,_e=new st,Ie=null,$=new be(0),fe=0,ye=t.width,Pe=t.height,ge=1,Be=null,lt=null,Fe=new st(0,0,ye,Pe),Je=new st(0,0,ye,Pe),nt=!1,We=new Wi,Ct=new po,Mt=!1,ct=!1,gt=new Ne,Pn=new z,wt=new st,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function on(){return ne===null?ge:1}let B=n;function pn(y,I){return t.getContext(y,I)}let rt,ot,ue,ut,Le,ke,T,x,F,Q,X,le,he,Y,j,ce,P,Z,q,ae,se,oe,Se;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let I="webgl2";if(B=pn(I,y),B===null)throw pn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(y){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De("WebGLRenderer: "+y.message),y}function Ge(){rt=new Pg(B),rt.init(),se=new dx(B,rt),ot=new bg(B,rt,e,se),ue=new ux(B,rt),ot.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),C=B.createFramebuffer(),E=B.createFramebuffer(),U=B.createFramebuffer(),ut=new Fg(B),Le=new Zv,ke=new hx(B,rt,ue,Le,ot,se,ut),T=new Cg(L),x=new kp(B),oe=new vg(B,x),F=new Lg(B,x,ut,oe),Q=new kg(B,F,x,oe,ut),Z=new Ng(B,ot,ke),j=new _g(Le),X=new jv(L,T,rt,ot,oe,j),le=new gx(L,Le),he=new $v,Y=new rx(rt),P=new gg(L,T,ue,Q,p,l),ce=new cx(L,Q,ot),Se=new vx(B,ut,ot,ue),q=new xg(B,rt,ut),ae=new Ig(B,rt,ut),ut.programs=X.programs,L.capabilities=ot,L.extensions=rt,L.properties=Le,L.renderLists=he,L.shadowMap=ce,L.state=ue,L.info=ut}b!==bn&&(N=new Ug(b,t.width,t.height,o,r,s));let re=new Qc(L,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=rt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=rt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(y){y!==void 0&&(ge=y,this.setSize(ye,Pe,!1))},this.getSize=function(y){return y.set(ye,Pe)},this.setSize=function(y,I,K=!0){if(re.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=y,Pe=I,t.width=Math.floor(y*ge),t.height=Math.floor(I*ge),K===!0&&(t.style.width=y+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ye*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(y,I,K){ye=y,Pe=I,ge=K,t.width=Math.floor(y*K),t.height=Math.floor(I*K),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(b===bn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Fe)},this.setViewport=function(y,I,K,V){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,I,K,V),ue.viewport(te.copy(Fe).multiplyScalar(on()).round())},this.getScissor=function(y){return y.copy(Je)},this.setScissor=function(y,I,K,V){y.isVector4?Je.set(y.x,y.y,y.z,y.w):Je.set(y,I,K,V),ue.scissor(_e.copy(Je).multiplyScalar(on()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(y){ue.setScissorTest(nt=y)},this.setOpaqueSort=function(y){Be=y},this.setTransparentSort=function(y){lt=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,K=!0){let V=0;if(y){let W=!1;if(ne!==null){let pe=ne.texture.format;W=g.has(pe)}if(W){let pe=ne.texture.type,Me=m.has(pe),de=P.getClearColor(),xe=P.getClearAlpha(),Ae=de.r,ze=de.g,Ye=de.b;Me?(_[0]=Ae,_[1]=ze,_[2]=Ye,_[3]=xe,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=Ae,A[1]=ze,A[2]=Ye,A[3]=xe,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}I&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P.dispose(),he.dispose(),Y.dispose(),ke.dispose(),Le.dispose(),T.dispose(),Q.dispose(),F.dispose(),oe.dispose(),Se.dispose(),X.dispose(),re.dispose(),re.removeEventListener("sessionstart",Mr),re.removeEventListener("sessionend",Gu),Qi.stop()};function Ee(y){y.preventDefault(),Ps("WebGLRenderer: Context Lost."),k=!0}function Oe(){Ps("WebGLRenderer: Context Restored."),k=!1;let y=ut.autoReset,I=ce.enabled,K=ce.autoUpdate,V=ce.needsUpdate,W=ce.type;Ge(),ut.autoReset=y,ce.enabled=I,ce.autoUpdate=K,ce.needsUpdate=V,ce.type=W}function me(y){De("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Qe(y){let I=y.target;I.removeEventListener("dispose",Qe),_t(I)}function _t(y){Un(y),Le.remove(y)}function Un(y){let I=Le.get(y).programs;I!==void 0&&(I.forEach(function(K){X.releaseProgram(K)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,K,V,W,pe){I===null&&(I=Wt);let Me=W.isMesh&&W.matrixWorld.determinantAffine()<0,de=Ef(y,I,K,V,W);ue.setMaterial(V,Me);let xe=K.index,Ae=1;if(V.wireframe===!0){if(xe=F.getWireframeAttribute(K),xe===void 0)return;Ae=2}let ze=K.drawRange,Ye=K.attributes.position,we=ze.start*Ae,je=(ze.start+ze.count)*Ae;pe!==null&&(we=Math.max(we,pe.start*Ae),je=Math.min(je,(pe.start+pe.count)*Ae)),xe!==null?(we=Math.max(we,0),je=Math.min(je,xe.count)):Ye!=null&&(we=Math.max(we,0),je=Math.min(je,Ye.count));let Pt=je-we;if(Pt<0||Pt===1/0)return;oe.setup(W,V,de,K,xe);let pt,ht=q;if(xe!==null&&(pt=x.get(xe),ht=ae,ht.setIndex(pt)),W.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*on()),ht.setMode(B.LINES)):ht.setMode(B.TRIANGLES);else if(W.isLine){let $t=V.linewidth;$t===void 0&&($t=1),ue.setLineWidth($t*on()),W.isLineSegments?ht.setMode(B.LINES):W.isLineLoop?ht.setMode(B.LINE_LOOP):ht.setMode(B.LINE_STRIP)}else W.isPoints?ht.setMode(B.POINTS):W.isSprite&&ht.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let $t=W._multiDrawStarts,Te=W._multiDrawCounts,ln=W._multiDrawCount,et=xe?x.get(xe).bytesPerElement:1,er=Le.get(V).currentProgram.getUniforms();for(let Qt=0;Qt<ln;Qt++)er.setValue(B,"_gl_DrawID",Qt),ht.render($t[Qt]/et,Te[Qt])}else if(W.isInstancedMesh)ht.renderInstances(we,Pt,W.count);else if(K.isInstancedBufferGeometry){let $t=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,$t);ht.renderInstances(we,Pt,Te)}else ht.render(we,Pt)};function oi(y,I,K,V){D!==null&&y.isNodeMaterial&&D.setObject(V,y),Mt===!0&&j.setState(y,K,!1),y.transparent===!0&&y.side===rn&&y.forceSinglePass===!1?(y.side=Dt,y.needsUpdate=!0,vs(y,I,V),y.side=dn,y.needsUpdate=!0,vs(y,I,V),y.side=rn):vs(y,I,V)}this.compile=function(y,I,K=null){K===null&&(K=y),D!==null&&D.renderStart(y,I,K),R=Y.get(K),R.init(I),w.push(R),K.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),y!==K&&y.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),ct=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,ct),Mt===!0&&j.setGlobalState(this.clippingPlanes,I),D!==null&&ce.render(R.state.shadowsArray,K,I);let V=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let de=pe[Me];oi(de,K,I,W),V.add(de)}else oi(pe,K,I,W),V.add(pe)}),R=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(y,I,K=null){let V=this.compile(y,I,K);return new Promise(W=>{function pe(){if(V.forEach(function(Me){let xe=Le.get(Me).currentProgram;(xe===void 0||xe.isReady())&&V.delete(Me)}),V.size===0){W(y);return}setTimeout(pe,10)}rt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ii=null;function li(y){Ii&&Ii(y)}function Mr(){Qi.stop()}function Gu(){Qi.start()}let Qi=new Vd;Qi.setAnimationLoop(li),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(y){Ii=y,re.setAnimationLoop(y),y===null?Qi.stop():Qi.start()},re.addEventListener("sessionstart",Mr),re.addEventListener("sessionend",Gu),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;D!==null&&D.renderStart(y,I);let K=re.enabled===!0&&re.isPresenting===!0,V=N!==null&&(ne===null||K)&&N.begin(L,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(I),I=re.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,I,ne),R=Y.get(y,w.length),R.init(I),R.state.textureUnits=ke.getTextureUnits(),w.push(R),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ct.setFromArrayCamera(I):We.setFromProjectionMatrix(gt,Fn,I.reversedDepth),ct=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,ct),M=he.get(y,v.length),M.init(),v.push(M),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Me=L.xr.getDepthSensingMesh();Me!==null&&Nl(Me,I,-1/0,L.sortObjects)}Nl(y,I,0,L.sortObjects),M.finish(),D!==null&&D.updateLights(R.state.lightsArray),L.sortObjects===!0&&M.sort(Be,lt),Kt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Kt&&P.addToRenderList(M,y),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let W=R.state.shadowsArray;if(ce.render(W,y,I),Mt===!0&&j.endShadows(),(V&&N.hasRenderPass())===!1){let Me=M.opaque,de=M.transmissive;if(R.setupLights(),I.isArrayCamera){let xe=I.cameras;if(de.length>0)for(let Ae=0,ze=xe.length;Ae<ze;Ae++){let Ye=xe[Ae];Vu(Me,de,y,Ye)}Kt&&P.render(y);for(let Ae=0,ze=xe.length;Ae<ze;Ae++){let Ye=xe[Ae];Hu(M,y,Ye,Ye.viewport)}}else de.length>0&&Vu(Me,de,y,I),Kt&&P.render(y),Hu(M,y,I)}ne!==null&&O===0&&(ke.updateMultisampleRenderTarget(ne),ke.updateRenderTargetMipmap(ne)),V&&N.end(L),y.isScene===!0&&y.onAfterRender(L,y,I),oe.resetDefaultState(),H=-1,J=null,w.pop(),w.length>0?(R=w[w.length-1],ke.setTextureUnits(R.state.textureUnits),Mt===!0&&j.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,D!==null&&D.renderEnd()};function Nl(y,I,K,V){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){let Me=I.isArrayCamera?Ct:We;if(!y.frustumCulled||y.intersectsFrustum(Me)){V&&wt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(gt);let de=Q.update(y),xe=y.material;xe.visible&&M.push(y,de,xe,K,wt.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Me=I.isArrayCamera?Ct:We;if(!y.frustumCulled||y.intersectsFrustum(Me)){let de=Q.update(y),xe=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),wt.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),wt.copy(de.boundingSphere.center)),wt.applyMatrix4(y.matrixWorld).applyMatrix4(gt)),Array.isArray(xe)){let Ae=de.groups;for(let ze=0,Ye=Ae.length;ze<Ye;ze++){let we=Ae[ze],je=xe[we.materialIndex];je&&je.visible&&M.push(y,de,je,K,wt.z,we,I)}}else xe.visible&&M.push(y,de,xe,K,wt.z,null,I)}}}let pe=y.children;for(let Me=0,de=pe.length;Me<de;Me++)Nl(pe[Me],I,K,V)}function Hu(y,I,K,V){let{opaque:W,transmissive:pe,transparent:Me}=y;R.setupLightsView(K),Mt===!0&&j.setGlobalState(L.clippingPlanes,K),V&&ue.viewport(te.copy(V)),W.length>0&&Ca(W,I,K),pe.length>0&&Ca(pe,I,K),Me.length>0&&Ca(Me,I,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Vu(y,I,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){let we=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new Nt(1,1,{generateMipmaps:!0,type:we?Zt:bn,minFilter:fn,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let pe=R.state.transmissionRenderTarget[V.id],Me=V.viewport||te;pe.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);let de=L.getRenderTarget(),xe=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(pe),L.getClearColor($),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),Kt&&P.render(K);let ze=L.toneMapping;L.toneMapping=Nn;let Ye=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),Mt===!0&&j.setGlobalState(L.clippingPlanes,V),Ca(y,K,V),ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let je=0,Pt=I.length;je<Pt;je++){let pt=I[je],{object:ht,geometry:$t,material:Te,group:ln}=pt;if(Te.side===rn&&ht.layers.test(V.layers)){let et=Te.side;Te.side=Dt,Te.needsUpdate=!0,Wu(ht,K,V,$t,Te,ln),Te.side=et,Te.needsUpdate=!0,we=!0}}we===!0&&(ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe))}L.setRenderTarget(de,xe,Ae),L.setClearColor($,fe),Ye!==void 0&&(V.viewport=Ye),L.toneMapping=ze}function Ca(y,I,K){let V=I.isScene===!0?I.overrideMaterial:null;for(let W=0,pe=y.length;W<pe;W++){let Me=y[W],{object:de,geometry:xe,group:Ae}=Me,ze=Me.material;ze.allowOverride===!0&&V!==null&&(ze=V),de.layers.test(K.layers)&&Wu(de,I,K,xe,ze,Ae)}}function Wu(y,I,K,V,W,pe){D!==null&&W.isNodeMaterial&&D.setObject(y,W),y.onBeforeRender(L,I,K,V,W,pe),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(L,I,K,V,y,pe),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=Dt,W.needsUpdate=!0,L.renderBufferDirect(K,I,V,W,y,pe),W.side=dn,W.needsUpdate=!0,L.renderBufferDirect(K,I,V,W,y,pe),W.side=rn):L.renderBufferDirect(K,I,V,W,y,pe),y.onAfterRender(L,I,K,V,W,pe)}function Ku(y){let I=0;for(let K of y)K.texture!==null&&I++;return I}function vs(y,I,K){I.isScene!==!0&&(I=Wt);let V=Le.get(y),W=R.state.lights,pe=R.state.shadowsArray,Me=W.state.version,de=X.getParameters(y,W.state,pe,I,K,R.state.lightProbeGridArray),xe=X.getProgramCacheKey(de),Ae=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;let ze=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=T.get(y.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",Qe),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let Ye=Ae.get(xe);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===Me)return Xu(y,de),Ye}else de.uniforms=X.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,K,de),y.onBeforeCompile(de,L),Ye=X.acquireProgram(de,xe),Ae.set(xe,Ye),V.uniforms=de.uniforms;let we=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=j.uniform),Xu(y,de),V.needsLights=Pf(y),V.lightsStateVersion=Me,V.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.sunLights.value=W.state.sun,we.sunLightShadows.value=W.state.sunShadow,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.sunShadowMatrix.value=W.state.sunShadowMatrix,we.sunShadowCascade.value=W.state.sunShadowCascade,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Ku(R.state.lightProbeGridArray),V.currentProgram=Ye,V.uniformsList=null,Ye}function Rf(y,I,K,V,W){let pe=Le.get(y),Me=pe.currentProgram.id+","+V+","+W,de=pe.programVariants.get(Me);return de===void 0?(de=vs(y,I,K),pe.programVariants.set(Me,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=V,pe.toneMapping=W),de}function qu(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=ls.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Xu(y,I){let K=Le.get(y);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function Ef(y,I,K,V,W){I.isScene!==!0&&(I=Wt),ke.resetTextureUnits();let pe=I.fog,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,de=ne===null?L.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:He.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=T.get(V.envMap||Me,xe),ze=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,Pt=!!K.morphAttributes.color,pt=Nn;V.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(pt=L.toneMapping);let ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$t=ht!==void 0?ht.length:0,Te=Le.get(V),ln=R.state.lights;if(Mt===!0&&(ct===!0||y!==J)){let yt=y===J&&V.id===H;j.setState(V,y,yt)}let et=!1,er=!1;V.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ln.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Ae||V.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==Ye||Te.morphTargets!==we||Te.morphNormals!==je||Te.morphColors!==Pt||Te.morphTargetsCount!==$t||Te.numLightProbeGrids!==Ku(R.state.lightProbeGridArray)?et=!0:(Te.outputColorSpace!==de||Te.toneMapping!==pt)&&(er=!0):(et=!0,Te.__version=V.version);let Qt=Te.currentProgram;(et===!0||er===!0)&&(Qt=er===!0?Rf(V,I,W,de,pt):vs(V,I,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Qt,Te));let Pa=!1,Fi=!1,tr=!1,Ze=Qt.getUniforms(),qt=Te.uniforms;if(ue.useProgram(Qt.program)&&(Pa=!0,Fi=!0,tr=!0),V.id!==H&&(H=V.id,Fi=!0),Pa||J!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ze.setValue(B,"projectionMatrix",y.projectionMatrix),Ze.setValue(B,"viewMatrix",y.matrixWorldInverse);let Gt=Ze.map.cameraPosition;Gt!==void 0&&Gt.setValue(B,Pn.setFromMatrixPosition(y.matrixWorld)),ot.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,Fi=!0,tr=!0)}if(Te.needsLights&&(ln.state.sunShadowMap.length>0&&Ze.setValue(B,"sunShadowMap",ln.state.sunShadowMap,ke),ln.state.directionalShadowMap.length>0&&Ze.setValue(B,"directionalShadowMap",ln.state.directionalShadowMap,ke),ln.state.spotShadowMap.length>0&&Ze.setValue(B,"spotShadowMap",ln.state.spotShadowMap,ke),ln.state.pointShadowMap.length>0&&Ze.setValue(B,"pointShadowMap",ln.state.pointShadowMap,ke)),W.isSkinnedMesh){Ze.setOptional(B,W,"bindMatrix"),Ze.setOptional(B,W,"bindMatrixInverse");let yt=W.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Ze.setValue(B,"boneTexture",yt.boneTexture,ke))}W.isBatchedMesh&&(Ze.setOptional(B,W,"batchingTexture"),Ze.setValue(B,"batchingTexture",W._matricesTexture,ke),Ze.setOptional(B,W,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",W._indirectTexture,ke),Ze.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",W._colorsTexture,ke));let Bn=K.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Z.update(W,K,Qt),(Fi||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,Ze.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(qt.envMapIntensity.value=I.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=bx()),Fi){if(Ze.setValue(B,"toneMappingExposure",L.toneMappingExposure),Te.needsLights&&Cf(qt,tr),pe&&V.fog===!0&&le.refreshFogUniforms(qt,pe),le.refreshMaterialUniforms(qt,V,ge,Pe,R.state.transmissionRenderTarget[y.id]),Te.needsLights&&Te.numLightProbeGrids>0){let yt=S,Gt=0;for(let ci of R.state.lightProbeGridArray)ci.texture!==null&&(yt.textures[Gt]=ci.texture,yt.min[Gt]=ci.boundingBox.min,yt.max[Gt]=ci.boundingBox.max,yt.resolution[Gt]=ci.resolution,Gt++);for(let ci in yt)yt[ci].length=Gt;qt.probesSH.value=yt.textures,qt.probesMin.value=yt.min,qt.probesMax.value=yt.max,qt.probesResolution.value=yt.resolution}ls.upload(B,qu(Te),qt,ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ls.upload(B,qu(Te),qt,ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ze.setValue(B,"center",W.center),Ze.setValue(B,"modelViewMatrix",W.modelViewMatrix),Ze.setValue(B,"normalMatrix",W.normalMatrix),Ze.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let yt=V.uniformsGroups;for(let Gt=0,ci=yt.length;Gt<ci;Gt++){let ju=yt[Gt];Se.update(ju,Qt),Se.bind(ju,Qt)}}return Qt}function Cf(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Pf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,I,K){let V=Le.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Le.get(y.texture).__webglTexture=I,Le.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let K=Le.get(y);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,K=0){ne=y,G=I,O=K;let V=null,W=!1,pe=!1;if(y){let de=Le.get(y);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),te.copy(y.viewport),_e.copy(y.scissor),Ie=y.scissorTest,ue.viewport(te),ue.scissor(_e),ue.setScissorTest(Ie),H=-1;return}else if(de.__webglFramebuffer===void 0)ke.setupRenderTarget(y);else if(de.__hasExternalTextures)ke.rebindTextures(y,Le.get(y.texture).__webglTexture,Le.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ze=y.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(y.width!==ze.image.width||y.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(y)}}let xe=y.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(pe=!0);let Ae=Le.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ae[I])?V=Ae[I][K]:V=Ae[I],W=!0):y.samples>0&&ke.useMultisampledRTT(y)===!1?V=Le.get(y).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[K]:V=Ae,te.copy(y.viewport),_e.copy(y.scissor),Ie=y.scissorTest}else te.copy(Fe).multiplyScalar(ge).floor(),_e.copy(Je).multiplyScalar(ge).floor(),Ie=nt;if(K!==0&&(V=C),ue.bindFramebuffer(B.FRAMEBUFFER,V)&&ue.drawBuffers(y,V),ue.viewport(te),ue.scissor(_e),ue.setScissorTest(Ie),W){let de=Le.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,K)}else if(pe){let de=I;for(let xe=0;xe<y.textures.length;xe++){let Ae=Le.get(y.textures[xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xe,Ae.__webglTexture,K,de)}}else if(y!==null&&K!==0){let de=Le.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,K)}H=-1};function Yu(y){let I=Le.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ot.textureFormatReadable(y.format),I.__typeReadable=ot.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,K,V,W,pe,Me,de=0){if(!(y&&y.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Le.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe){ue.bindFramebuffer(B.FRAMEBUFFER,xe);try{let Ae=y.textures[de],ze=Ae.format,Ye=Ae.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let we=Yu(Ae);if(we.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-V&&K>=0&&K<=y.height-W&&B.readPixels(I,K,V,W,se.convert(ze),se.convert(Ye),pe)}finally{let Ae=ne!==null?Le.get(ne).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,I,K,V,W,pe,Me,de=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Le.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe)if(I>=0&&I<=y.width-V&&K>=0&&K<=y.height-W){ue.bindFramebuffer(B.FRAMEBUFFER,xe);let Ae=y.textures[de],ze=Ae.format,Ye=Ae.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let we=Yu(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.bufferData(B.PIXEL_PACK_BUFFER,pe.byteLength,B.STREAM_READ),B.readPixels(I,K,V,W,se.convert(ze),se.convert(Ye),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Pt=ne!==null?Le.get(ne).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,Pt);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vd(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(je),B.deleteSync(pt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,K=0){let V=Math.pow(2,-K),W=Math.floor(y.image.width*V),pe=Math.floor(y.image.height*V),Me=I!==null?I.x:0,de=I!==null?I.y:0;ke.setTexture2D(y,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Me,de,W,pe),ue.unbindTexture()},this.copyTextureToTexture=function(y,I,K=null,V=null,W=0,pe=0){let Me,de,xe,Ae,ze,Ye,we,je,Pt,pt=y.isCompressedTexture?y.mipmaps[pe]:y.image;if(K!==null)Me=K.max.x-K.min.x,de=K.max.y-K.min.y,xe=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,ze=K.min.y,Ye=K.isBox3?K.min.z:0;else{let Ze=Math.pow(2,-W);Me=Math.floor(pt.width*Ze),de=Math.floor(pt.height*Ze),y.isDataArrayTexture?xe=pt.depth:y.isData3DTexture?xe=Math.floor(pt.depth*Ze):xe=1,Ae=0,ze=0,Ye=0}V!==null?(we=V.x,je=V.y,Pt=V.z):(we=0,je=0,Pt=0);let ht=se.convert(I.format),$t=se.convert(I.type),Te;I.isData3DTexture?(ke.setTexture3D(I,0),Te=B.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ke.setTexture2DArray(I,0),Te=B.TEXTURE_2D_ARRAY):(ke.setTexture2D(I,0),Te=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,I.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,I.unpackAlignment);let ln=ue.getParameter(B.UNPACK_ROW_LENGTH),et=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),er=ue.getParameter(B.UNPACK_SKIP_PIXELS),Qt=ue.getParameter(B.UNPACK_SKIP_ROWS),Pa=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Ae),ue.pixelStorei(B.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Ye);let Fi=y.isDataArrayTexture||y.isData3DTexture,tr=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Ze=Le.get(y),qt=Le.get(I),Bn=Le.get(Ze.__renderTarget),yt=Le.get(qt.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<xe;Gt++)Fi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(y).__webglTexture,W,Ye+Gt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,pe,Pt+Gt)),B.blitFramebuffer(Ae,ze,Ae+Me,ze+de,we,je,we+Me,je+de,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Le.has(y)){let Ze=Le.get(y),qt=Le.get(I);ue.bindFramebuffer(B.READ_FRAMEBUFFER,E),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Bn=0;Bn<xe;Bn++)Fi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.__webglTexture,W,Ye+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ze.__webglTexture,W),tr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.__webglTexture,pe,Pt+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qt.__webglTexture,pe),W!==0?B.blitFramebuffer(Ae,ze,Ae+Me,ze+de,we,je,we+Me,je+de,B.COLOR_BUFFER_BIT,B.NEAREST):tr?B.copyTexSubImage3D(Te,pe,we,je,Pt+Bn,Ae,ze,Me,de):B.copyTexSubImage2D(Te,pe,we,je,Ae,ze,Me,de);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else tr?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(Te,pe,we,je,Pt,Me,de,xe,ht,$t,pt.data):I.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,pe,we,je,Pt,Me,de,xe,ht,pt.data):B.texSubImage3D(Te,pe,we,je,Pt,Me,de,xe,ht,$t,pt):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pe,we,je,Me,de,ht,$t,pt.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pe,we,je,pt.width,pt.height,ht,pt.data):B.texSubImage2D(B.TEXTURE_2D,pe,we,je,Me,de,ht,$t,pt);ue.pixelStorei(B.UNPACK_ROW_LENGTH,ln),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,er),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Pa),pe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),ue.unbindTexture()},this.initRenderTarget=function(y){Le.get(y).__webglFramebuffer===void 0&&ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ke.setTextureCube(y,0):y.isData3DTexture?ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ke.setTexture2DArray(y,0):ke.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){G=0,O=0,ne=null,ue.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_x=new Tn(-1,1,1,-1,0,1),eu=class extends kt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},yx=new eu,Yi=class{constructor(e){this._mesh=new mt(yx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_x)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hs=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ci.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ya=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},yl=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hs(us),this.copyPass.material.blending=Ai,this.timer=new ea}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ya!==void 0&&(a instanceof ya?n=!0:a instanceof yl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yr=class extends Rn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var ef={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ds=class i extends Rn{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(s,a,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Nt(s,a,{type:Zt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Nt(s,a,{type:Zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}let o=ef;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(us.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:us.vertexShader,fragmentShader:us.fragmentShader,premultipliedAlpha:!0,blending:jt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new Yi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new ft({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ds.BlurDirectionX=new Ce(1,0);ds.BlurDirectionY=new Ce(0,1);var Ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sl=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Ma.uniforms),this.material=new $r({name:Ma.name,uniforms:this.uniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._fsQuad=new Yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},He.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===la?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function tu(i,e){if(e===Pc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===os||e===ma){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===os)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ml(i){let e=new Map,t=new Map,n=i.clone();return tf(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function tf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)tf(i.children[n],e.children[n],t)}var wl=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Tl(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tl(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Su(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=wi.extractUrlBase(e);a=wi.resolveURL(c,this.path)}else a=wi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Qr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===of){try{a[Ke.KHR_BINARY_GLTF]=new Mu(e)}catch(d){r&&r(d);return}s=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case Ke.KHR_MATERIALS_UNLIT:a[d]=new au;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[d]=new wu(s,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[d]=new Tu;break;case Ke.KHR_MESH_QUANTIZATION:a[d]=new Au;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Sx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function St(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},su=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Yt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new mr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $s(u),c.distance=d;break;case"spot":c=new Js(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},au=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(e,t,n){let r=[];e.color=new be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(s,s)}return Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Yt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(s[0],s[1],s[2],Yt),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(s[0],s[1],s[2],Yt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},_u=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yu=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Tl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}},Su=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let p of d){let b=new Ne,g=new z,m=new It,_=new z(1,1,1),A=new Ds(p.geometry,p.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),A.setMatrixAt(M,b.compose(g,m,_));let S=null;for(let M in l)if(M==="_COLOR_0"){let R=l[M];A.instanceColor=new nn(R.array,R.itemSize,R.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(S===null){let v=A.geometry;S=new kt,S.name=v.name;for(let w in v.attributes)S.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)S.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&S.setIndex(v.index),S.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)S.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(S.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(S.boundingSphere=v.boundingSphere.clone()),S.drawRange.start=v.drawRange.start,S.drawRange.count=v.drawRange.count,S.userData=Object.assign({},v.userData),A.geometry=S}let R=l[M];S.setAttribute(M,new nn(R.array,R.itemSize,R.normalized))}bt.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},of="glTF",wa=12,nf={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-wa,s=new DataView(e,wa),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===nf.JSON){let c=new Uint8Array(e,wa+a,o);this.content=n.decode(c)}else if(l===nf.BIN){let c=wa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let d=Eu[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Eu[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=fs[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}d(f)},o,c,Yt,h)})})}},Tu=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Au=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Al=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,d=(n-t)/u,h=d*d,f=h*d,p=e*c,b=p-c,g=-2*f+3*h,m=f-h,_=1-g,A=m-h+d;for(let S=0;S!==o;S++){let M=a[b+S+o],R=a[b+S+l]*u,v=a[p+S+o],w=a[p+S]*u;s[S]=_*M+A*R+g*v+m*w}return s}},Mx=new It,Ru=class extends Al{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Mx.fromArray(s).normalize().toArray(s),s}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rf={9728:Tt,9729:xt,9984:Co,9985:ss,9986:xr,9987:fn},sf={33071:In,33648:Gr,10497:Gi},nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wx={CUBICSPLINE:void 0,LINEAR:lr,STEP:or},iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new fr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),i.DefaultMaterial}function Sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ax(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Rx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ex(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=i.indices+":"+ru(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+ru(i.targets[n]);return e}function ru(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Cu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Px=new Ne,Pu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new Ys(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Sr(s,o,r),ti(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(wi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=nu[r.type],o=fs[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new vt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=nu[r.type],c=fs[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,b,g;if(f&&f!==d){let m=Math.floor(h/f),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,A=t.cache.get(_);A||(b=new c(o,m*f,r.count*f/u),A=new Xr(b,f/u),t.cache.add(_,A)),g=new Yr(A,l,h%f/u,p)}else o===null?b=new c(r.count*l):b=new c(o,h,r.count*l),g=new vt(b,l,p);if(r.sparse!==void 0){let m=nu.SCALAR,_=fs[r.sparse.indices.componentType],A=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,M=new _(a[1],A,r.sparse.count*m),R=new c(a[2],S,r.sparse.count*l);o!==null&&(g=new vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=M.length;v<w;v++){let N=M[v];if(g.setX(N,R[v*l]),l>=2&&g.setY(N,R[v*l+1]),l>=3&&g.setZ(N,R[v*l+2]),l>=4&&g.setW(N,R[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return u.magFilter=rf[h.magFilter]||xt,u.minFilter=rf[h.minFilter]||fn,u.wrapS=sf[h.wrapS]||Gi,u.wrapT=sf[h.wrapT]||Gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tt&&u.minFilter!==xt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,p){t.parse(h,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new At(g);m.needsUpdate=!0,f(m)}),t.load(wi.resolveURL(h,s.path),b,void 0,p)})})}let d=u.then(function(h){return c===!0&&o.revokeObjectURL(l),ti(h,a),h.userData.mimeType=a.mimeType||Cx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Jr,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Zr,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let d=r[Ke.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Yt),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ft)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=rn);let u=s.alphaMode||iu.OPAQUE;if(u===iu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===iu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==vn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==vn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==vn){let d=s.emissiveFactor;o.emissive=new be().setRGB(d[0],d[1],d[2],Yt)}return s.emissiveTexture!==void 0&&a!==vn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),ti(d,s),t.associations.set(d,{materials:e}),s.extensions&&Sr(r,d,s),d})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return af(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Ex(c),d=r[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=af(new kt,c,t),c.mode===kn.TRIANGLE_STRIP?h=h.then(f=>tu(f,ma)):c.mode===kn.TRIANGLE_FAN&&(h=h.then(f=>tu(f,os))),r[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Tx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],g=a[f],m,_=c[f];if(g.mode===kn.TRIANGLES||g.mode===kn.TRIANGLE_STRIP||g.mode===kn.TRIANGLE_FAN||g.mode===void 0){let A=s.isSkinnedMesh===!0,S=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");A&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=A&&S?new hr(b,_):new mt(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===kn.LINES)m=new Us(b,_);else if(g.mode===kn.LINE_STRIP)m=new dr(b,_);else if(g.mode===kn.LINE_LOOP)m=new Bs(b,_);else if(g.mode===kn.POINTS)m=new zs(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Rx(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),ti(m,s),g.extensions&&Sr(r,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Sr(r,d[0],s),d[0];let h=new mn;s.extensions&&Sr(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(pl.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Tn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d){o.push(d);let h=new Ne;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ks(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){let f=r.channels[d],p=r.samplers[f.sampler],b=f.target,g=b.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],b=d[3],g=d[4],m=[];for(let A=0,S=h.length;A<S;A++){let M=h[A],R=f[A],v=p[A],w=b[A],N=g[A];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let L=n._createAnimationTracks(M,R,v,w,N);if(L)for(let k=0;k<L.length;k++)m.push(L[k])}let _=new Xs(s,void 0,m);return ti(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Px)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new jr:c.length>1?u=new mn:c.length===1?u=c[0]:u=new bt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=a),ti(u,s),s.extensions&&Sr(n,u,s),s.matrix!==void 0){let d=new Ne;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new mn;n.name&&(s.name=r.createUniqueName(n.name)),ti(s,n),n.extensions&&Sr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?s.add(Ml(h)):s.add(h)}let c=u=>{let d=new Map;for(let[h,f]of r.associations)(h instanceof un||h instanceof At)&&d.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ji[s.path]===ji.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ji[s.path]){case ji.weights:u=yi;break;case ji.rotation:u=Si;break;case ji.translation:case ji.scale:u=qi;break;default:n.itemSize===1?u=yi:u=qi;break}let d=r.interpolation!==void 0?wx[r.interpolation]:lr,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new u(l[f]+"."+ji[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cu(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Si?Ru:Al;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Lx(i,e,t){let n=e.attributes,r=new wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){let u=Cu(fs[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new z,l=new z;for(let c=0,u=s.length;c<u;c++){let d=s[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let b=Cu(fs[h.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new gn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function af(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Eu[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return He.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),ti(i,e),Lx(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ax(i,e.targets,t):i})}var pf=38*Math.PI/180,si=Math.sin(pf),Zi=Math.cos(pf),Aa=.95,ni=16,at=64,ii=[1,1,.975,.93,.86,.77,.66,.54,.41,.28,.14],Lu=[70,110,132,146,154,158,161,163,164,165,165.5],Iu=14,ri=20;var Rl=.74,Fu=5,Ix=[30,50,64,70,64,58],Fx=`
attribute vec3 aUV;            /* Stelle entlang des Fingers, Lage rundum (1 oben), Gelenk */
attribute float aF;            /* 0..4 Finger, 5 Handfl\xE4che, 6 Handgelenk */
uniform float uOw, uFlat, uSin, uCos;
uniform vec2 uSh;              /* Schattenversatz je H\xF6he */
uniform vec2 uKeyY;            /* Tastenbereich auf dem Bildschirm (Schatten nur dort) */
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
void main(){
  vec3 p = position; vMy = position.y; vMx = position.x;
#ifdef HULL
  p += normal * uOw * (1.0 + 0.7 * aUV.z);
#endif
#ifdef GLOWH
  p += normal * uOw * 3.2;
#endif
  vec4 w = modelMatrix * vec4(p, 1.0);
#ifdef SHADOW
  float h = max(0.0, w.z);
  vZ = h;
  w.xy += uSh * h; w.z = 0.35;      /* knapp \xFCber den wei\xDFen Tasten; gleiche H\xF6he: kein doppeltes Abdunkeln */
#endif
  vN = normalize(normalMatrix * normal);   /* Blickraum: z zeigt zur Kamera */
  vUV = aUV; vF = aF; vY = -(w.y * uSin + w.z * uCos); vWx = w.x;
#ifndef SHADOW
  vZ = position.z;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Nx=`
uniform vec3 uLightC, uBase, uMid, uShadow, uNail, uRim, uOut, uKey, uPink; uniform vec2 uKeyY;
uniform float uPr[5]; uniform float uSEnd[5]; uniform float uPip[5]; uniform float uDip[5];
uniform vec2 uFade, uWf; uniform float uAlpha, uRimK, uHullK;
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
uniform vec2 uKn[4];
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw;
float band(float d, float t){ float e = max(0.01, fwidth(d) * 1.2); return smoothstep(t - e, t + e, d); }
void main(){
  float fade = uAlpha * (1.0 - smoothstep(uFade.x, uFade.y, vY));
  fade *= 1.0 - smoothstep(uWf.x, uWf.y, vMy);   /* weicher \xDCbergang ins Durchsichtige am Handgelenk, kein Unterarm */
#ifdef MIRRORH
  float mfd = clamp(1.0 - (vY - uKeyY.y) / 90.0, 0.0, 1.0) * step(uKeyY.y, vY);
  gl_FragColor = vec4(mix(uBase, uRim, 0.25) * 0.3 * fade * mfd * mfd, 0.3 * fade * mfd * mfd);
  return;
#endif
#ifdef SHADOW
  /* 15 % deckend, nahe an der Taste dunkler und sch\xE4rfer; nur auf der Klaviatur */
  float onKeys = step(uKeyY.x, vY) * step(vY, uKeyY.y);
  gl_FragColor = vec4(0.0, 0.0, 0.0, mix(0.34, 0.15, smoothstep(0.0, 30.0, vZ)) * fade * onKeys);
  return;
#endif
#ifdef HULL
  /* am Handgelenk keine Kontur: dort l\xE4uft die Hand ins Durchsichtige aus (und von vorn s\xE4he man in die offene R\xF6hre) */
  if (vF > 5.5 || (vF > 4.5 && vMy > 428.0)) discard;   /* Handgelenk ohne Kontur: es l\xE4uft weich ins Durchsichtige aus */
  gl_FragColor = vec4(uOut * fade * uHullK, fade * uHullK);
  return;
#endif
#ifdef GLOWH
  if (vF > 5.5) discard;
  gl_FragColor = vec4(uRim * 0.12 * fade * uRimK, 0.0);
  return;
#endif
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(vec3(-0.62, 0.32, 0.72));   /* Hauptlicht von links: Finger bekommen eine klare Schattenseite */
  float d = dot(n, L);
  /* drei Hautt\xF6ne mit weichen \xDCberg\xE4ngen (Toon, aber nicht hart wie ein Comic) */
  float soft = vF > 4.5 ? 0.11 : 0.09;   /* drei Stufen mit weichen \xDCberg\xE4ngen wie auf den Bildern */
  vec3 c = mix(uShadow, uMid, smoothstep(0.3 - soft, 0.3 + soft, d));
  c = mix(c, uBase, smoothstep(0.62 - soft, 0.62 + soft, d));
  c = mix(c, uLightC, smoothstep(0.9 - soft, 0.9 + soft, d));
  int fi = int(vF + 0.5);
  float pr = 0.0, sEnd = 1.0, pip = 0.5, dip = 0.75;
  for (int i = 0; i < 5; i++) if (i == fi) { pr = uPr[i]; sEnd = uSEnd[i]; pip = uPip[i]; dip = uDip[i]; }
  if (vF < 4.5) {
    float s = vUV.x, top = vUV.y;
    /* Fingernagel: oben auf dem Endglied, mit hellem Rand vorn */
    float nl = fi == 0 ? 0.24 : 0.2;
    float inN = smoothstep(sEnd - nl - 0.01, sEnd - nl + 0.01, s) * smoothstep(0.62, 0.72, top) * (1.0 - smoothstep(sEnd + 0.06, sEnd + 0.08, s));
    vec3 nc = mix(uNail, vec3(1.0, 0.95, 0.92), 0.35 * band(d, 0.6));
    c = mix(c, nc, inN);
    float nEdge = inN * (1.0 - smoothstep(0.0, 0.012, abs(s - (sEnd - nl)))) ;
    c = mix(c, uShadow, nEdge * 0.7);
    /* Gelenkfalten: kurze dunkle Striche quer \xFCber dem Finger */
    if (fi > 0) {
      float cr = max(exp(-pow((s - pip) / 0.012, 2.0)), 0.7 * exp(-pow((s - dip) / 0.01, 2.0)));
      c = mix(c, uOut, cr * smoothstep(0.35, 0.85, top) * 0.7);
      /* gebeugter Finger: der Kn\xF6chel am Mittelgelenk f\xE4ngt Licht, Mittel- und Endglied liegen etwas im Schatten */
      c = mix(c, uLightC, exp(-pow((s - pip - 0.035) / 0.045, 2.0)) * smoothstep(0.2, 0.8, top) * 0.45);
      c = mix(c, uMid, 0.35 * smoothstep(pip + 0.03, pip + 0.1, s) * (1.0 - smoothstep(sEnd - 0.1, sEnd, s)));
    }
    /* warmes Rosa in den Kuppen und auf den Kn\xF6cheln (Masterprompt 5.1) */
    c = mix(c, c * uPink, smoothstep(sEnd - 0.14, sEnd + 0.02, s) * 0.55);
    if (fi > 0) c = mix(c, c * uPink, exp(-pow((s - pip) / 0.05, 2.0)) * smoothstep(0.3, 0.9, top) * 0.4);
    /* Notenlicht: die gedr\xFCckte Kuppe leuchtet in der Farbe ihrer Taste */
    float tip = smoothstep(sEnd - 0.25, sEnd + 0.05, s);
    c = mix(c, mix(uKey, vec3(1.0), 0.45), pr * tip * 0.55);
    c += mix(uKey, vec3(1.0), 0.5) * pr * smoothstep(sEnd - 0.08, sEnd + 0.06, s) * 0.22;
  }
  /* Kn\xF6chel auf dem Handr\xFCcken etwas heller */
  if (vF > 4.5 && vF < 5.5) {
    float kn = smoothstep(121.0, 130.0, vZ); c = mix(c, uLightC, kn * 0.3); c = mix(c, c * uPink, kn * 0.35);
  }
  /* Glanzlicht: weicher heller Fleck oben auf Handr\xFCcken und Fingern (gl\xE4nzendes Zeichentrick-Material) */
  {
    vec3 Hh = normalize(normalize(vec3(-0.62, 0.32, 0.72)) + vec3(0.0, -0.35, 1.0));
    float sp = pow(max(dot(n, Hh), 0.0), 26.0);
    c = mix(c, mix(uLightC, vec3(1.0), 0.55), smoothstep(0.35, 0.75, sp) * 0.55 * step(vF, 5.5));
  }
  /* Handgelenk dunkelt zum Auslaufen hin ab, damit kein heller Stummel bleibt */
  c = mix(c, uShadow * 0.55, smoothstep(392.0, 470.0, vMy) * 0.75);
  /* farbiges Licht der klingenden Tasten f\xE4llt von unten auf Kuppen und Finger */
  vec3 kl = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vWx - uAct[j].x) / max(1.0, uKw * 1.3);
    kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3);
  }
  float low = exp(-max(0.0, vZ) / 60.0) * step(vF, 5.5) * (1.0 - smoothstep(330.0, 420.0, vMy));   /* nur Finger und vordere Hand, nicht das Handgelenk */
  c += kl * low * 0.55;
  c = mix(c, c * (vec3(0.6) + kl * 0.8), min(1.0, length(kl)) * low * 0.25);
  /* \xC4rmel: dunkler Stoff mit zwei T\xF6nen, B\xFCndchen-Kante und Randlicht in der Handfarbe */
  if (vF > 6.5) {
    vec3 cloth = mix(vec3(0.07, 0.06, 0.1), vec3(0.17, 0.15, 0.24), smoothstep(0.35, 0.45, d));
    cloth = mix(cloth, vec3(0.24, 0.21, 0.32), smoothstep(0.82, 0.88, d) * 0.6);
    cloth = mix(cloth, vec3(0.03, 0.03, 0.05), smoothstep(12.0, 3.0, abs(vUV.x - 770.0)) * 0.6);   /* Naht am B\xFCndchen */
    float frc = 1.0 - clamp(n.z, 0.0, 1.0);
    cloth += uRim * smoothstep(0.45, 0.95, frc) * 0.6 * uRimK;
    gl_FragColor = vec4(cloth * fade, fade);
    return;
  }
  /* Randlicht in der Handfarbe des Themas, kr\xE4ftig */
  float fr = 1.0 - clamp(n.z, 0.0, 1.0);
  float rim = smoothstep(0.35, 0.85, fr) * uRimK;
  c = mix(c, mix(uRim, vec3(1.0), 0.3), rim * 0.95);
  c += uRim * smoothstep(0.6, 1.0, fr) * 0.25 * uRimK;
  gl_FragColor = vec4(c * fade, fade);
}`;function Pi(i){return{value:[i[0]/255,i[1]/255,i[2]/255]}}var Nu=class{constructor(e,t){this.H=e,this.name=t;let n=window.KTHand,r=n.F;this.fs=r.map((p,b)=>{let g=n.WM[p.n][6]*.47,m=1-g/p.L;return{S:b===0?[-.95,-.82,-.66,-.46,-.26,-.08,.08,.22,p.pip-.06,p.pip,p.pip+.06,.7,.82,m-.04,m]:[-.16,-.06,.03,.12,.22,.33,p.pip-.05,p.pip,p.pip+.05,.6,p.dip-.04,p.dip,p.dip+.04,m-.05,m],capR:g,sEnd:m}});let s=this.fs[0].S.length+Fu;this.nFin=s*ni,this.nPalm=ii.length*at+1,this.nWr=Iu*ri;let a=5*this.nFin+this.nPalm+this.nWr;this.pos=new Float32Array(a*3),this.uv=new Float32Array(a*3),this.fi=new Float32Array(a);let o=[];for(let p=0;p<5;p++){let b=p*this.nFin;for(let g=0;g<s-1;g++)for(let m=0;m<ni;m++){let _=b+g*ni+m,A=b+g*ni+(m+1)%ni,S=_+ni,M=A+ni;o.push(_,S,A,A,S,M)}for(let g=0;g<this.nFin;g++)this.fi[b+g]=p}let l=5*this.nFin;for(let p=0;p<ii.length-1;p++)for(let b=0;b<at;b++){let g=l+p*at+b,m=l+p*at+(b+1)%at,_=g+at,A=m+at;o.push(g,_,m,m,_,A)}let c=l+ii.length*at;for(let p=0;p<at;p++)o.push(l+(ii.length-1)*at+p,c,l+(ii.length-1)*at+(p+1)%at);for(let p=0;p<this.nPalm;p++)this.fi[l+p]=5;let u=l+this.nPalm;for(let p=0;p<Iu-1;p++)for(let b=0;b<ri;b++){let g=u+p*ri+b,m=u+p*ri+(b+1)%ri,_=g+ri,A=m+ri;o.push(g,_,m,m,_,A)}for(let p=0;p<this.nWr;p++)this.fi[u+p]=6;this.po=l,this.wo=u;let d=new kt;d.setAttribute("position",new vt(this.pos,3).setUsage(35048)),d.setAttribute("aUV",new vt(this.uv,3).setUsage(35048)),d.setAttribute("aF",new vt(this.fi,1)),d.setIndex(o),this.g=d,this.flip=!1;let h=e.U,f=(p,b,g,m)=>{let _=new ft({vertexShader:Fx,fragmentShader:Nx,uniforms:h,defines:p,side:b,transparent:!0,depthTest:!0,depthWrite:m,depthFunc:zr});_.premultipliedAlpha=!0;let A=new mt(d,_);return A.frustumCulled=!1,A.renderOrder=g,A};this.group=new mn,this.group.matrixAutoUpdate=!1,this.body=f({},dn,3,!0),this.hull=f({HULL:1},Dt,2,!0),this.shadow=f({SHADOW:1},dn,1,!0),this.glow=f({GLOWH:1},Dt,1.5,!1),this.glow.material.blending=2,this.group.add(this.shadow,this.glow,this.hull,this.body),this.mirror=f({MIRRORH:1},dn,-.5,!1),this.mirrorG=new mn,this.mirrorG.matrixAutoUpdate=!1,this.mirrorG.add(this.mirror),e.scene.add(this.mirrorG),e.scene.add(this.group),this.on=!1}build(e,t,n){let r=this.sig||(this.sig=new Float64Array(32)),s=C=>e.pr&&e.pr[C]||0,a=C=>e.bk&&e.bk[C]||0,o=r[31]===1&&r[0]===(e.thumb||0)&&r[30]===t&&r[29]===n;for(let C=0;C<5&&o;C++)(r[1+C]!==e.d[C]||r[6+C]!==e.k[C]||r[11+C]!==s(C)||r[16+C]!==a(C))&&(o=!1);if(o)return;r[0]=e.thumb||0,r[30]=t,r[29]=n,r[31]=1;for(let C=0;C<5;C++)r[1+C]=e.d[C],r[6+C]=e.k[C],r[11+C]=s(C),r[16+C]=a(C);let l=window.KTHand,c=l.bones(e),u=this.pos,d=this.uv;if(this.U)for(let C=1;C<5;C++)this.U.uKn.value[(C-1)*2]=c[C].B[0],this.U.uKn.value[(C-1)*2+1]=c[C].B[1]+10;for(let C=0;C<5;C++){let E=c[C],U=E.fx,G=U.La,O=this.fs[C],ne=C*this.nFin*3,H=C===0,J=this.sn||(this.sn=[0,0,0]);for(let T=0;T<U.cs.length;T++)J[T]=Math.sqrt(Math.max(0,1-U.cs[T]*U.cs[T]));let te=U.cut,_e=te.length-1,Ie=(H?96:150)*Rl,$=T=>{if(T<=0)return H?Ie-8*Math.max(0,-T):Ie;let x=Ie;for(let F=1;F<=_e;F++){let Q=te[F-1],X=te[F];if(T<=X)return x-(T-Q)*G*J[F-1];x-=(X-Q)*G*J[F-1]}return x-(T-O.sEnd)*G*J[_e-1]},fe=e.pr&&e.pr[C]||0,ye=e.bk&&e.bk[C]||0,Pe=O.capR*.78+ye*(n||0)/(t||1)+(1-fe)*(H?16:24),ge=$(O.sEnd),Be=Pe-ge,lt=E.f.pip,Fe=H?10:34*(.7+.3*fe),Je=lt*.5,nt=12+6*(1-fe),We=Ie+nt,Ct=E.f.dip,Mt=H?T=>{if(T<=0)return $(T);let x=Math.min(1,Math.max(0,(T-Je)/(O.sEnd-Je))),F=x*x*(3-2*x);return $(T)+Be*F+Fe*Math.exp(-Math.pow((T-lt)/.2,2))}:T=>{if(T<=0)return Ie;if(T<=lt){let X=T/lt;return Ie+nt*X*X*(3-2*X)}let x=Math.min(1.25,(T-lt)/Math.max(.05,O.sEnd-lt)),F=Math.max(0,(T-Ct)/Math.max(.05,O.sEnd-Ct)),Q=.55*Math.pow(Math.min(x,1),1.25)+.45*Math.min(1,F)*Math.min(1,F)+(x>1?(x-1)*1.6:0);return We-(We-Pe)*Q},ct=(T,x)=>{let F=U.P(T);return x[0]=E.B[0]+E.u[0]*F,x[1]=E.B[1]+E.u[1]*F,x[2]=Mt(T),x};{let T=this.J||(this.J=[0,1,2,3,4].map(()=>[[0,0,0],[0,0,0],[0,0,0],[0,0,0]])),x=T[C],F=O.sEnd+O.capR/G*.85;H?(ct(O.S[0],x[0]),ct(0,x[1]),ct(E.f.pip,x[2]),ct(F,x[3])):(ct(0,x[0]),ct(E.f.pip,x[1]),ct(E.f.dip,x[2]),ct(F,x[3])),x[3][2]+=O.capR*2.4,x[2][2]+=O.capR*1.2,x[1][2]+=O.capR*.5,(this.Jpr||(this.Jpr=[1,1,1,1,1]))[C]=fe}let gt=this.ca||(this.ca=[0,0,0]),Pn=this.cb||(this.cb=[0,0,0]),wt=this.cc||(this.cc=[0,0,0]),Wt=this.tt||(this.tt=[0,0,0]),Kt=H?-.75:0,on=(T,x,F,Q,X,le,he,Y)=>{let j=E.n[0],ce=E.n[1],P=0,Z=F[1]*P-F[2]*ce,q=F[2]*j-F[0]*P,ae=F[0]*ce-F[1]*j;ae<0&&(Z=-Z,q=-q,ae=-ae);let se=Math.hypot(Z,q,ae)||1;Z/=se,q/=se,ae/=se;let oe=Math.cos(Kt),Se=Math.sin(Kt),Ge=j*oe+Z*Se,re=ce*oe+q*Se,Ee=P*oe+ae*Se,Oe=-j*Se+Z*oe,me=-ce*Se+q*oe,Qe=-P*Se+ae*oe;for(let _t=0;_t<ni;_t++){let Un=_t/ni*Math.PI*2,oi=Math.cos(Un),Ii=Math.sin(Un),li=ne+(T*ni+_t)*3,Mr=oi<0?X*.82:X;u[li]=x[0]+Ge*Q*Ii+Oe*Mr*oi,u[li+1]=x[1]+re*Q*Ii+me*Mr*oi,u[li+2]=x[2]+Ee*Q*Ii+Qe*Mr*oi,d[li]=le,d[li+1]=oi*Math.cos(Kt)+Ii*Math.sin(Kt)*(H?1:0),d[li+2]=Y,H||(d[li+1]=oi)}},B=T=>{let x=ct(T-.025,gt),F=ct(T+.025,Pn),Q=Math.hypot(F[0]-x[0],F[1]-x[1],F[2]-x[2])||1;return Wt[0]=(F[0]-x[0])/Q,Wt[1]=(F[1]-x[1])/Q,Wt[2]=(F[2]-x[2])/Q,Wt},pn=Ix;for(let T=0;T<O.S.length;T++){let x=O.S[T],F=H&&x<0?pn[T]/2:l.halfW(E.f,Math.max(0,x));!H&&x<0&&(F=l.WM[E.f.n][0]/2),H||(F*=1+.035*U.fl*Math.max(0,1-Math.abs(x-E.f.pip)/.09));let Q=Math.max(Math.exp(-Math.pow((x-E.f.pip)/.05,2)),Math.exp(-Math.pow((x-E.f.dip)/.05,2)),Math.exp(-Math.pow(x/.06,2))),X=(H?.92:.9)*(1-.2*Math.max(0,Math.min(1,x/Math.max(.3,O.sEnd)))),le=B(x);on(T,ct(x,wt),le,F*X,F*X*(H&&x<0?.55:.8),x,1,Q)}let rt=O.sEnd,ot=ct(rt,this.ce||(this.ce=[0,0,0])),ue=B(rt-.02),ut=this.te||(this.te=[0,0,0]);ut[0]=ue[0],ut[1]=ue[1],ut[2]=ue[2];let Le=l.halfW(E.f,rt)*.9*(H?.92:.9)*.8,ke=O.S.length;for(let T=1;T<=Fu;T++){let x=T/Fu*Math.PI/2,F=Math.cos(x),Q=Math.sin(x),X=wt;X[0]=ot[0]+ut[0]*O.capR*Q,X[1]=ot[1]+ut[1]*O.capR*Q,X[2]=ot[2]+ut[2]*O.capR*Q;let le=1-.22*fe*Q;on(ke+T-1,X,ut,Math.max(.3,Le*F*(1+.06*fe)),Math.max(.3,Le*.8*F*le),rt+O.capR/G*Q,1,0)}}let h=l.palmGeom(c,e),f=h.palm,p=h.web,b=this.ol||(this.ol=[]);b.length=0;let g=this.wb||(this.wb=Array.from({length:5},()=>[0,0])),m=f.length-8;for(let C=0;C<=m;C++)b.push(f[C]);b.push(p.Pi);for(let C=1;C<6;C++){let E=C/6,U=1-E,G=g[C-1];G[0]=U*U*U*p.Pi[0]+3*U*U*E*p.c1[0]+3*U*E*E*p.c2[0]+E*E*E*p.Pt[0],G[1]=U*U*U*p.Pi[1]+3*U*U*E*p.c1[1]+3*U*E*E*p.c2[1]+E*E*E*p.Pt[1],b.push(G)}b.push(p.Pt);for(let C=m+2;C<f.length;C++)b.push(f[C]);let _=kx(b,at),A=256,S=338,M=this.po*3,R=(C,E)=>{let U=0;for(let ne=1;ne<5;ne++){let H=c[ne].B,J=(C-H[0])*(C-H[0])+(E-H[1])*(E-H[1]);U+=13*Math.exp(-J/576)}let G=c[0].at(-.5,0),O=(C-G[0])*(C-G[0])+(E-G[1])*(E-G[1]);return U+=6*Math.exp(-O/2025),U},v=this.xy||(this.xy=new Float32Array(ii.length*at*2)),w=ii.length;for(let C=0;C<w;C++)for(let E=0;E<at;E++){let U=_[E*2],G=_[E*2+1],O=ii[C],ne=(C*at+E)*2;v[ne]=A+(U-A)*O,v[ne+1]=S+(G-S)*O}for(let C=0;C<12;C++)for(let E=2;E<w;E++)for(let U=0;U<at;U++){let G=(E*at+U)*2,O=(E*at+(U+1)%at)*2,ne=(E*at+(U+at-1)%at)*2,H=((E-1)*at+U)*2,J=E+1<w?((E+1)*at+U)*2:-1,te=J>=0?v[J]:A+(v[G]-A)*.5,_e=J>=0?v[J+1]:S+(v[G+1]-S)*.5;v[G]=v[G]*.2+.8*(v[O]+v[ne]+v[H]+te)/4,v[G+1]=v[G+1]*.2+.8*(v[O+1]+v[ne+1]+v[H+1]+_e)/4}for(let C=0;C<ii.length;C++)for(let E=0;E<at;E++){let U=M+(C*at+E)*3,G=(C*at+E)*2,O=v[G],ne=v[G+1],H=ne>330?330+(ne-330)*.8:ne,J=.78+.22*(1-lf(380,470,H));u[U]=O,u[U+1]=H,u[U+2]=(Lu[C]+(C>1?R(O,H):0))*(C>0?J:1)*Rl,d[U]=0,d[U+1]=1,d[U+2]=C===1?.6:0}let N=M+ii.length*at*3;u[N]=A,u[N+1]=S,u[N+2]=Lu[Lu.length-1]*(.78+.22*(1-lf(380,470,S)))*Rl,d[N]=0,d[N+1]=1,d[N+2]=0;let L=this.wo*3,k=[400,428,456,482,506,528,548,566,582,596,608,618,626,632];for(let C=0;C<Iu;C++){let E=k[C],U=Math.min(1,(E-400)/232),G=74-6*U,O=(42-4*U)*.85,ne=(120-22*U)*Rl;for(let H=0;H<ri;H++){let J=H/ri*Math.PI*2,te=L+(C*ri+H)*3;u[te]=262+Math.sin(J)*G,u[te+1]=E,u[te+2]=ne+Math.cos(J)*O,d[te]=E,d[te+1]=Math.cos(J),d[te+2]=0}}let D=this.g;return D.attributes.position.needsUpdate=!0,D.attributes.aUV.needsUpdate=!0,D.computeVertexNormals(),c}};function lf(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}var El={dx:new Float64Array(512),dy:new Float64Array(512),L:new Float64Array(513),out:new Float32Array(256)};function kx(i,e){let t=i.length,n=Math.min(8,Math.floor(511/t)),r=El.dx,s=El.dy,a=El.L,o=El.out,l=0;for(let d=0;d<t;d++){let h=i[(d-1+t)%t],f=i[d],p=i[(d+1)%t],b=i[(d+2)%t];for(let g=0;g<n;g++){let m=g/n,_=m*m,A=_*m;r[l]=.5*(2*f[0]+(-h[0]+p[0])*m+(2*h[0]-5*f[0]+4*p[0]-b[0])*_+(-h[0]+3*f[0]-3*p[0]+b[0])*A),s[l]=.5*(2*f[1]+(-h[1]+p[1])*m+(2*h[1]-5*f[1]+4*p[1]-b[1])*_+(-h[1]+3*f[1]-3*p[1]+b[1])*A),l++}}a[0]=0;for(let d=1;d<=l;d++){let h=d-1,f=d%l;a[d]=a[d-1]+Math.hypot(r[f]-r[h],s[f]-s[h])}let c=a[l],u=0;for(let d=0;d<e;d++){let h=d/e*c;for(;u<l-1&&a[u+1]<h;)u++;let f=(u+1)%l,p=(h-a[u])/Math.max(1e-6,a[u+1]-a[u]);o[d*2]=r[u]+(r[f]-r[u])*p,o[d*2+1]=s[u]+(s[f]-s[u])*p}return o}var ps={src:null,loading:!1,failed:!1};function Dx(i){ps.loading||(ps.loading=!0,new wl().load(i||"hand3d.glb",e=>{ps.src=e.scene},void 0,()=>{ps.failed=!0}))}var Ta=[["thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip"]].concat(["index","middle","ring","pinky"].map(i=>["-finger-phalanx-proximal","-finger-phalanx-intermediate","-finger-phalanx-distal","-finger-tip"].map(e=>i+e))),cf=new z,uf=new z,Ux=new z,hf=new It,df=new It,AS=new It,ff=new Ne,Bx=new Ne,ku=class{constructor(e){this.root=Ml(ps.src),this.root.matrixAutoUpdate=!1,this.B={},this.root.traverse(o=>{o.isBone&&(this.B[o.name]=o),o.isSkinnedMesh&&(this.mesh=o,o.frustumCulled=!1)}),this.rest={};for(let o in this.B)this.rest[o]=this.B[o].quaternion.clone();this.restP={};for(let o in this.B)this.restP[o]=this.B[o].position.clone();this.root.matrix.identity(),this.root.updateMatrixWorld(!0),this.rp={};for(let o in this.B)this.rp[o]=new z().setFromMatrixPosition(this.B[o].matrixWorld);this.U={uRimC:{value:new be(1,1,1)},uRimK:{value:.7},uKeyC:{value:new be(1,1,1)},uPr:{value:0},uEdgeM:{value:new be(.86,.6,.4)},uEdgeK:{value:.5},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uKw:{value:20},uDpr:{value:2},uH:{value:800},uKT:{value:600},uKL:{value:0}};let t=new Vi(new Uint8Array([128,128,128,255,182,182,182,255,228,228,228,255,255,255,255,255]),4,1,_n);t.minFilter=t.magFilter=xt,t.needsUpdate=!0;let n=new Ks({color:15255976,gradientMap:t,side:dn,transparent:!0,depthWrite:!0}),r=this.U;n.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vPy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPy = position.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vPy; uniform vec3 uRimC; uniform float uRimK; uniform float uPr; uniform vec3 uEdgeM; uniform float uEdgeK; uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uDpr, uH, uKT, uKL;
vec3 keyLight() { vec2 fp = vec2(gl_FragCoord.x, uH * uDpr - gl_FragCoord.y) / uDpr; vec3 kl = vec3(0.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (fp.x - uAct[j].x) / max(1.0, uKw * 1.35); kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3); } return min(kl, vec3(1.3)) * exp(-max(0.0, fp.y - uKT) / max(1.0, uKw * 4.0)) * uKL; }`).replace("#include <color_fragment>",`#include <color_fragment>
  { float fe = 1.0 - abs(normalize(vNormal).z); diffuseColor.rgb *= mix(vec3(1.0), uEdgeM, smoothstep(0.3, 0.85, fe) * uEdgeK); vec3 kL = keyLight(); float kA = clamp(max(kL.r, max(kL.g, kL.b)), 0.0, 1.0); vec3 kC = kL / max(0.001, max(kL.r, max(kL.g, kL.b))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(kC, vec3(1.0), 0.18) * 1.05, kA * 0.72); }   /* Runde 44 (Pr\xFCfer r50: H\xE4nde ohne Tastenlicht, Haut L 173 bis 182 #EAA871 S\xE4ttigung 0,50; Referenz Thema 3 L 144 #E0762D 0,75, Vorbildvideo: die Hand \xFCber der klingenden Taste leuchtet in deren Farbe): Finger \xFCber einer klingenden Taste f\xE4rben sich in der Notenfarbe, nach unten zur Handfl\xE4che auslaufend */   /* Runde 19: Randt\xF6nung vor dem Licht, die Lichtkante bleibt obenauf */`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float fr = pow(1.0 - abs(normalize(vNormal).z), 2.0); totalEmissiveRadiance += uRimC * (smoothstep(0.22, 0.55, fr) * 0.35 + smoothstep(0.42, 0.72, fr) * 1.2) * uRimK; totalEmissiveRadiance += keyLight() * (0.2 + 0.5 * smoothstep(0.3, 0.75, fr)); }   /* Runde 24 (Pr\xFCfer r30: H\xE4nde ohne sichtbare Lichtkante, nur dunkle Kontur #532E16; Referenz Thema 3 und 5: schmale helle Kante in der Handfarbe): breiter Schein schw\xE4cher, schmale Kante deutlich heller */   /* Runde 16 (Pr\xFCfer r21: hellste 5 % #F0B381 statt #FDDA87): schmale helle Lichtkante au\xDFen dazu */`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  { float L = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11)); gl_FragColor.rgb = max(vec3(0.0), vec3(L) + (gl_FragColor.rgb - vec3(L)) * mix(1.75, 1.05, smoothstep(0.5, 0.85, L))); }   /* Runde 19 (Pr\xFCfer r24: H\xE4nde flach, Vorlage Licht #FCD199 bis Schatten #C67440): Schattenseite warm und satt statt grau */
  gl_FragColor.a *= 1.0 - smoothstep(0.042, 0.058, vPy);`)};let s=new vn({color:3810850,side:Dt,transparent:!0,depthWrite:!1});s.onBeforeCompile=o=>{o.uniforms.uOw=this.U.uOw,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vPy; uniform float uOw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPy = position.y;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  transformed += normalize(objectNormal) * uOw;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vPy;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  gl_FragColor.a *= 1.0 - smoothstep(0.0, 0.03, vPy);`)},this.U.uOw={value:.0011};let a=new hr(this.mesh.geometry,s);a.bind(this.mesh.skeleton,this.mesh.bindMatrix),a.frustumCulled=!1,a.renderOrder=this.mesh.renderOrder-.1,this.mesh.parent.add(a),this.ol=a,this.omat=s,this.mesh.material=n,this.mat=n,e.add(this.root)}anat(e,t){let n=this.rp;if(!this.LR){this.LR=Ta.map(d=>[0,1,2].map(h=>n[d[h+1]].distanceTo(n[d[h]])));let l=n["index-finger-phalanx-proximal"].clone().sub(n["pinky-finger-phalanx-proximal"]).normalize(),c=n["middle-finger-phalanx-proximal"].clone().sub(n.wrist).normalize(),u=new z().crossVectors(c,l).normalize();u.x<0&&u.negate(),this.UP=u,this.LAT=l,this.FW=c,this.NAT=Ta.map(d=>n[d[3]].clone().sub(n[d[0]]).dot(l))}let r=this.UP,s=this.LAT,a=new z,o=new z;for(let l=0;l<5;l++){let c=e[l],u=t?t[l]||0:1,d=c[0],h=c[3];if(u<.5){let D=a.copy(h).sub(d).dot(s),C=(l===0?.75:.85)*(1-u*2),E=l===0?this.NAT[0]*.25:0,U=(E-D)*C;for(let G=1;G<4;G++)c[G].addScaledVector(s,U*G/3)}if(l===0)continue;let f=this.LR[l];a.copy(h).sub(d);let p=a.dot(r),b=p*.55;o.copy(a).addScaledVector(r,-p);let g=o.length();h.addScaledVector(r,b-p),g<1e-6?(o.copy(this.FW),g=1e-6):o.multiplyScalar(1/g);let m=(D,C)=>{let E=.75*C,U=f[0]*Math.cos(D),G=-f[0]*Math.sin(D);return U+=f[1]*Math.cos(D+C),G-=f[1]*Math.sin(D+C),U+=f[2]*Math.cos(D+C+E),G-=f[2]*Math.sin(D+C+E),(U-g)*(U-g)+(G-b)*(G-b)+6e-5*C*C},_=.2,A=.8,S=1e9;for(let D=0;D<=20;D++)for(let C=0;C<=20;C++){let E=-.05+D*.025,U=.1+C*.0225,G=m(E,U);G<S&&(S=G,_=E,A=U)}let M=.04;for(let D=0;D<4;D++,M*=.5)for(let C=-2;C<=2;C++)for(let E=-2;E<=2;E++){let U=Math.min(.45,Math.max(-.05,_+C*M)),G=Math.min(.55,Math.max(.1,A+E*M)),O=m(U,G);O<S&&(S=O,_=U,A=G)}let R=.75*A,v=[_,_+A,_+A+R];typeof window<"u"&&window.__rigDbg&&(window.__rigDbg.ab||(window.__rigDbg.ab=[])).push([l,+_.toFixed(2),+A.toFixed(2),+Math.sqrt(S).toFixed(3),+g.toFixed(3),+b.toFixed(3),f.map(D=>+D.toFixed(3))]);let w=0,N=0;for(let D=0;D<3;D++)w+=f[D]*Math.cos(v[D]),N-=f[D]*Math.sin(v[D]),c[D+1].copy(d).addScaledVector(o,w).addScaledVector(r,N);let L=c[3].distanceTo(h),k=f[0]+f[1]+f[2];if(L>k*.04&&h.distanceTo(d)>c[3].distanceTo(d)){let D=Math.min(1,(L-k*.04)/(k*.2));c[3].lerp(h,.6*D),c[2].lerp(c[2].clone().add(a.copy(h).sub(c[3]).multiplyScalar(.5)),.6*D)}}}pose(e,t,n,r){let s=this.B,a=this.rp;for(let M in s)s[M].quaternion.copy(this.rest[M]),s[M].position.copy(this.restP[M]);this.root.matrix.identity(),this.root.updateMatrixWorld(!0);let o=(M,R,v,w,N,L)=>{let k=cf.set(R[0]-v[0],R[1]-v[1],R[2]-v[2]).normalize(),D=uf.set(w[0]-M[0],w[1]-M[1],w[2]-M[2]);D.addScaledVector(k,-k.dot(D)).normalize();let C=Ux.crossVectors(k,D);return C.dot(N)<0&&C.negate(),L.makeBasis(k,D,C),L},l=M=>[M.x,M.y,M.z],c=o(l(a.wrist),l(a["index-finger-phalanx-proximal"]),l(a["pinky-finger-phalanx-proximal"]),l(a["middle-finger-phalanx-proximal"]),new z(1,0,0),ff),u=o(t,e[1][0],e[4][0],e[2][0],new z(0,0,1),Bx.clone()),d=a.wrist.distanceTo(a["middle-finger-phalanx-proximal"]),f=Math.hypot(e[2][0][0]-t[0],e[2][0][1]-t[1],e[2][0][2]-t[2])/d*1.12,p=u.multiply(ff.clone().transpose()),b=new Ne().makeTranslation(t[0],t[1],t[2]).multiply(p).multiply(new Ne().makeScale(f,f,f)).multiply(new Ne().makeTranslation(-a.wrist.x,-a.wrist.y,-a.wrist.z)),g=b.clone().invert(),m=e.map(M=>M.map(R=>new z(R[0],R[1],R[2]).applyMatrix4(g)));this.anat(m,r);let _=this.armInv||(this.armInv=s.wrist.parent.matrixWorld.clone().invert()),A=this.armQ||(this.armQ=new It().setFromRotationMatrix(s.wrist.parent.matrixWorld).invert());if(!this.rwq){this.rwq={};for(let M in s)this.rwq[M]=s[M].getWorldQuaternion(new It)}for(let M=0;M<5;M++){let R=Ta[M];for(let v=0;v<4;v++){let w=s[R[v]],N=m[M][v],L;if(v<3){let k=cf.copy(a[R[v+1]]).sub(a[R[v]]).normalize(),D=uf.copy(m[M][v+1]).sub(N);D.lengthSq()<1e-14?D.copy(k):D.normalize(),hf.setFromUnitVectors(k,D),L=df.copy(this.rwq[R[v]]).premultiply(hf),this.lastQ=(this.lastQ||new It).copy(L)}else L=df.copy(this.lastQ);w.position.copy(N).applyMatrix4(_),w.quaternion.copy(A).multiply(L)}}this.root.updateMatrixWorld(!0);let S=0;this.errs=[];for(let M=0;M<5;M++){let R=new z().setFromMatrixPosition(s[Ta[M][3]].matrixWorld),v=new z().setFromMatrixPosition(s[Ta[M][0]].matrixWorld),w=R.distanceTo(m[M][3])*f;this.errs.push([+w.toFixed(1),+(v.distanceTo(m[M][0])*f).toFixed(1)]),S=Math.max(S,w)}this.err=S,this.root.matrix.multiplyMatrices(n,b),this.root.matrixWorldNeedsUpdate=!0,this.root.updateMatrixWorld(!0)}},Cl=class{constructor(e){this.R=e,this.scene=new Hi,this.cam=new Tn(0,1,0,-1,-1e5,1e5),this.cam.position.set(0,0,0),this.cam.up.set(0,si,Zi),this.cam.lookAt(new z(0,Zi,-si)),this.deck=new Du(this.scene),this.scene.add(new js(16773864,9067098,1.05));let t=new mr(16775408,2.5);t.position.set(-.45,-.55,1.5),this.scene.add(t),this.rigs={},Dx();let n={light:[255,222,196],top:[244,194,156],mid:[222,158,120],dark:[172,104,76],nail:[252,224,210]};this.st=n,this.U={uLightC:Pi(n.light),uBase:Pi(n.top),uMid:Pi(n.mid),uShadow:Pi(n.dark),uNail:Pi(n.nail),uRim:Pi([164,107,255]),uOut:Pi([58,38,34]),uKey:Pi([255,255,255]),uPink:Pi([255,214,214]),uKeyY:{value:[0,1e5]},uPr:{value:[0,0,0,0,0]},uSEnd:{value:[1,1,1,1,1]},uPip:{value:[.5,.5,.5,.5,.5]},uDip:{value:[.7,.7,.7,.7,.7]},uKn:{value:new Float32Array(8)},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uKw:{value:20},uFade:{value:[1e5,100001]},uWf:{value:[440,505]},uAlpha:{value:1},uRimK:{value:1},uHullK:{value:1},uOw:{value:3},uSh:{value:[0,0]},uFlat:{value:0},uSin:{value:si},uCos:{value:Zi}},this.hands={},this.used={},this.mat=new Ne}ensure(e){if(!this.hands[e]){let t={scene:this.scene,U:{}};for(let s in this.U){let a=this.U[s].value;t.U[s]={value:Array.isArray(a)?a.slice():a}}let n=new Nu(t,e);n.U=t.U;let r=window.KTHand.F;n.fs.forEach((s,a)=>{t.U.uSEnd.value[a]=s.sEnd,t.U.uPip.value[a]=r[a].pip,t.U.uDip.value[a]=r[a].dip}),this.hands[e]=n}return this.hands[e]}begin(){this.used={}}warm(e){this.deck.show(!0),this.deck.refl=!0,this.deck.show(!0),window.KTHand&&window.KTHand.palmGeom&&["L","R","Lg","Rg"].forEach(t=>{let n=this.ensure(t);n.build({thumb:0,d:[0,0,0,0,0],k:[1,1,1,1,1],pr:[0,0,0,0,0]},1,0),n.group.visible=!0,n.mirrorG.visible=!0}),e.compile(this.scene,this.cam);for(let t in this.hands)this.hands[t].group.visible=!1,this.hands[t].mirrorG.visible=!1;this.deck.show(!1)}set(e,t,n,r){if(!window.KTHand||!window.KTHand.palmGeom)return;let s=this.ensure(e),a=r.U||1;s.build(t,a,this.deck.hb),this.mat.set(n[0],n[2],0,n[4],-n[1]/si,-n[3]/si,0,-n[5]/si,0,0,a,0,0,0,0,1),s.group.matrix.copy(this.mat),s.group.matrixWorldNeedsUpdate=!0;let o=-this.deck.u.uZw.value*1.05;this.mflip=this.mflip||new Ne,this.mflip.set(1,0,0,0,0,1,0,0,0,0,-1,2*o,0,0,0,1),s.mirrorG.matrix.multiplyMatrices(this.mflip,this.mat),s.mirrorG.matrixWorldNeedsUpdate=!0,s.mirrorG.visible=!1;let l=s.U,c=(h,f)=>{h[0]=f[0]/255,h[1]=f[1]/255,h[2]=f[2]/255};c(l.uRim.value,r.col),c(l.uKey.value,r.key||r.col);let u=r.skin||this.st;if(r.tint){let h=r.tint,f=r.col,p=(_,A,S)=>[_[0]+(A[0]-_[0])*S,_[1]+(A[1]-_[1])*S,_[2]+(A[2]-_[2])*S],b=[255,255,255],g=[34,18,40],m=(_,A)=>p(_,A,h);c(l.uLightC.value,m(u.light,p(f,b,.6))),c(l.uBase.value,m(u.top,p(f,b,.3))),c(l.uMid.value,m(u.mid,p(f,b,.04))),c(l.uShadow.value,m(u.dark,p(f,g,.42))),c(l.uNail.value,m(u.nail,p(f,b,.72))),c(l.uOut.value,r.ghost?p(f,b,.35):p(f,g,.78)),c(l.uPink.value,[255,236,236]),r.ghost&&(c(l.uShadow.value,p(f,b,.15)),c(l.uMid.value,p(f,b,.35)),c(l.uBase.value,p(f,b,.55)))}else c(l.uLightC.value,u.light),c(l.uBase.value,u.top),c(l.uMid.value,u.mid),c(l.uShadow.value,u.dark),c(l.uNail.value,u.nail),c(l.uOut.value,[58,38,34]),c(l.uPink.value,[255,214,214]);l.uHullK.value=r.hullK||1,s.shadow.visible=!r.ghost,s.glow.visible=!r.ghost,r.ghost&&!s.ghostSet&&(s.ghostSet=!0,[s.body,s.hull].forEach(h=>{h.renderOrder+=10,h.material.blending=2,h.material.depthWrite=!1})),r.keyY&&(l.uKeyY.value[0]=r.keyY[0],l.uKeyY.value[1]=r.keyY[1]);for(let h=0;h<5;h++)l.uPr.value[h]=t.pr&&t.pr[h]||0;if(l.uFade.value[0]=r.fade?r.fade[0]:1e5,l.uFade.value[1]=r.fade?r.fade[1]:100001,l.uAlpha.value=r.alpha==null?1:r.alpha,l.uOw.value=(r.ow||1.6)/a,l.uSh.value[0]=.18,l.uSh.value[1]=.6,l.uRimK.value=r.rim==null?1:r.rim,s.group.visible=!0,ps.src&&r.rig!==!1&&s.J){let h=this.rigs[e]||(this.rigs[e]=new ku(this.scene)),f=[262,432,86];h.pose(s.J,f,this.mat,s.Jpr),typeof window<"u"&&window.__rigDbg&&(window.__rigDbg[e]=JSON.parse(JSON.stringify(s.J)));let p=M=>new be(M[0]/255,M[1]/255,M[2]/255),b=r.tint||0,g=p([250,214,190]),m=p(r.col||[255,255,255]),_=Math.max(0,Math.min(1,((r.col||[0,0,0])[2]-(r.col||[0,0,0])[0])/160)),A=m.clone().lerp(new be(1,1,1),.18*(1-_)),S=Math.max(0,Math.min(1,((r.col||[0,0,0])[2]-(r.col||[0,0,0])[1])/90));if(h.mat.color.copy(p([250,204,150])).lerp(A,r.ghost?.78:.27+.22*_+.14*S*(1-_)),_>.3){let M={};h.mat.color.getHSL(M),h.mat.color.setHSL(M.h,Math.min(1,M.s*1.2+.05),M.l)}h.omat.color.copy(p(r.ghost?[70,40,60]:[138,74,48])).lerp(m,r.ghost?.72:.28),h.omat.opacity=r.ghost?Math.min(1,(r.ga||0)*.9):(r.alpha==null?1:r.alpha)*.9,h.ol.visible=!0,h.U.uOw.value=r.ghost?.0015:6e-4,h.U.uRimC.value.copy(m).lerp(new be(1,.97,.82),.4),h.U.uRimK.value=(r.ghost?.9:.72)*(r.rim==null?1:Math.max(.4,r.rim)),h.U.uEdgeM.value.setRGB(.86,.6,.4).lerp(new be(.62,.68,.94),_),h.U.uEdgeK.value=r.ghost?0:.5,h.mat.opacity=r.alpha==null?1:r.alpha,h.mat.depthWrite=!r.ghost,h.mat.blending=1,h.root.visible=!0,h.used=!0,s.body.visible=!1,s.hull.visible=!1,s.glow.visible=!1,s.shadow.visible=!1,s.mirrorG&&(s.mirrorG.visible=!1)}else s.body.visible=!0,s.hull.visible=!0,this.rigs[e]&&(this.rigs[e].root.visible=!1);this.used[e]=!0}act(e,t,n){for(let r in this.hands){let s=this.hands[r].U;s.uAct.value=e.uAct.value,s.uActCol.value=e.uActCol.value,s.uActN.value=e.uActN.value,s.uKw.value=t}for(let r in this.rigs){let s=this.rigs[r].U;s.uAct.value=e.uAct.value,s.uActCol.value=e.uActCol.value,s.uActN.value=e.uActN.value,s.uKw.value=t,s.uDpr.value=this.R.getPixelRatio(),s.uH.value=this.H||800,n&&(s.uKT.value=n.keyTop),s.uKL.value=n&&n.fx?1:0}}end(){for(let e in this.hands)this.used[e]||(this.hands[e].group.visible=!1,this.hands[e].mirrorG.visible=!1,this.rigs[e]&&(this.rigs[e].root.visible=!1))}visible(){if(this.deck.on)return!0;for(let e in this.used)return!0;return!1}resize(e,t){this.H=t,this.cam.left=0,this.cam.right=e,this.cam.top=0,this.cam.bottom=-t,this.cam.updateProjectionMatrix()}},zx=`
attribute vec4 aRect; attribute vec4 aK; attribute vec3 aCol;
uniform float uKeyTop, uS, uC, uZw, uHb, uDp, uBk, uFront, uH, uW, uWob;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
void main(){
  vec3 q = position + 0.5;
  float blk = aK.x, pr = clamp(aK.y, 0.0, 1.0);
  float x = aRect.x + q.x * aRect.z;
  float yb = blk > 0.5 ? uKeyTop + uHb * uC * 0.9 : uKeyTop;      /* hinten (schwarze Tasten etwas vor, damit sie nicht \xFCber die Linie ragen) */
  float yf = aRect.y + aRect.w;                                    /* vorn, Draufsicht */
  float ytd = mix(yf, yb, q.y);
  float top = blk > 0.5 ? uHb : 0.0, bot = -uZw;
  float z = mix(bot, top, q.z) - pr * uDp * (1.0 - q.y);           /* gedr\xFCckt: vorn tiefer */
  vec3 w = vec3(x, -ytd / uS, z);
  vN = normalize(normalMatrix * normal); vON = normal; vQ = q; vK = aK; vCol = aCol; vX = x;
  vMy = -(w.y * uS + w.z * uC);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
#ifdef MIRROR
  /* gl\xE4nzender Boden: die Klaviatur spiegelt sich an ihrer Vorderkante, leicht gewellt */
  float yfc = 1.0 - 2.0 * uFront / uH;
  gl_Position.y = 2.0 * yfc * gl_Position.w - gl_Position.y;
  vMy = 2.0 * uFront - vMy;
  gl_Position.x += sin(vMy * 0.35) * 2.0 * uWob / uW;   /* Runde 36 (Pr\xFCfer r42: Spiegelungen klingender Tasten als Schlangenlinien auch ohne Wasser; Referenz gerade, weiche Streifen): Wellen nur in Teich und Mondnacht */
#endif
}`,Ox=`
uniform vec3 uW0, uW1, uW2, uB0, uB1, uB2, uLine, uFr0, uFr1, uBv;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uFront, uMirA, uW; uniform vec3 uLt, uRt;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
void main(){
#ifdef MIRROR
  if (vMy < uFront) discard;   /* Spiegelbild nur auf dem Boden, nicht hinter den Tasten */
#endif
  float blk = vK.x, pr = clamp(max(vK.y, vK.w), 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen, auch wenn der Finger schon weiter ist */
  vec3 c;
  float topF = step(0.5, vON.z), frontF = step(0.5, -vON.y), side = 1.0 - topF - frontF;
  float ex = min(vQ.x, 1.0 - vQ.x);                                 /* Abstand zur Seitenkante 0..0,5 */
  if (blk < 0.5) {
    vec3 top = mix(uW2, uW0, smoothstep(0.0, 0.5, vQ.y));   /* Runde 13: Spezifikation hell bis zur Mitte (#F3E1D0, #F1E2D2), erst vorn dunkler (#DFD0C3) */          /* Elfenbein #F4F1EC zu #D9D4CC */
    top *= 0.88 + 0.12 * smoothstep(0.0, 0.1, ex);                  /* weiche Kanten; Runde 33: kr\xE4ftiger, die Fugen zwischen den Tasten lesen sich wie im Referenzbild Thema 5 */
    top = mix(top, vec3(1.0), 0.35 * (1.0 - smoothstep(0.0, 0.04, vQ.y)) * topF);   /* helle Vorderkante */
    vec3 front = mix(uFr0 * 0.72, uFr1 * 0.92, pow(smoothstep(0.12, 1.0, vQ.z), 1.7)) * (0.7 + 0.3 * smoothstep(0.0, 0.2, vQ.z)), sd = uW2 * 0.6;   /* Runde 36 (Stirn jetzt etwa 10 pt hoch; Referenz Thema 3 bis 5 oben hell, nach unten dunkler, L 60 bis 90, darunter eine dunkle Fuge): Verlauf \xFCber die ganze Stirn */   /* Vorderkante: heller Saum, dann warmer Schatten (Referenz #E4D9CE, #99695A) */
    c = top * topF + front * frontF + sd * max(0.0, side);
    /* Referenz: links leicht warm (#FAD6BA), rechts leicht rosa (#F4D0DF), hinten ein Lichtsaum der Trefferlinie */
    float sxp = clamp(vX / max(1.0, uW), 0.0, 1.0); vec3 tnt = mix(uLt, uRt, smoothstep(0.38, 0.62, sxp));
    c = mix(c, mix(tnt, vec3(1.0), 0.3), 0.15 * (topF + frontF));
    c = mix(c, mix(tnt, vec3(1.0, 0.97, 0.92), 0.55), smoothstep(0.92, 1.0, vQ.y) * 0.8 * topF);
    /* gedr\xFCckt: die Taste leuchtet von innen in der Handfarbe, an der Linie am st\xE4rksten */
    /* gedr\xFCckt: die Taste gl\xFCht von innen, hinten an der Linie fast wei\xDF */
    float cs = (max(vCol.r, max(vCol.g, vCol.b)) - min(vCol.r, min(vCol.g, vCol.b))) / max(0.01, max(vCol.r, max(vCol.g, vCol.b))), ck = smoothstep(0.55, 0.75, cs);   /* Runde 25 (Pr\xFCfer r31: Teich gedr\xFCckt Violett pastell #DDA6FF, Referenz Thema 4 #A37BF6 bis #BD92FD; Gr\xFCn grell #3FFF8E, Referenz #8ADFA8 bis #A2F9B2): kr\xE4ftige Handfarben (Glut, Mondnacht) werden verst\xE4rkt, zarte (Teich) behalten ihre S\xE4ttigung und bekommen weniger Wei\xDF */
    float mxc = max(vCol.r, max(vCol.g, vCol.b)), s0 = cs;
    vec3 sc = clamp(mxc - (mxc - vCol) * min(mix(1.1, 2.2, ck), 1.0 / max(0.05, s0)), 0.0, 1.0);   /* Runde 29 (Pr\xFCfer r35: rechte Glut-Taste #FF15AD Farbton 321 gegen Note 342 und Referenz Thema 3 #F9224B 352): S\xE4ttigung farbtontreu statt \xFCber die Helligkeit (die drehte Rosa ins Magenta) */
    sc = mix(sc, sc * vec3(1.0, 1.12, 0.7), smoothstep(0.0, 0.3, vCol.r - vCol.b) * ck) * mix(0.93, 1.0, ck);   /* warme Handfarben gl\xFChen wie im Bild etwas w\xE4rmer als die Note */   /* Runde 23 (Pr\xFCfer r29: gedr\xFCckte Taste S\xE4ttigung 0,66, Referenz Thema 3 #FF9A24 und #FE2963, 0,86 bis 0,92; Runde 22 hatte nur die flache Klaviatur ge\xE4ndert, gezeichnet wird ab Werk diese schr\xE4ge) */
    vec3 glow = mix(sc, vec3(1.0, 0.96, 0.84), (0.02 + 0.12 * fl + 0.5 * smoothstep(0.93, 0.995, vQ.y) + 0.8 * pow(1.0 - vQ.y, 2.3)) * mix(0.35, 1.0, ck));   /* Runde 31 (Pr\xFCfer r37: Glut gedr\xFCckt oben #FFB552 S\xE4ttigung 0,68, Referenz Thema 3 #FD9823 bis #FD8612, 0,86 bis 0,93; vorn passte #FEF2C6): oberes Drittel satter, vorn bleibt hell */   /* Runde 29 (Pr\xFCfer r35, selbst gemessen: Glut gedr\xFCckt \xFCber 36 pt flach #FF9313, vorn nur #FFAE4B; Referenz Thema 3 #FAA332 \xFCber #FFC248 bis #FFF2CD): vorn deutlich heller, warmwei\xDF */   /* satt in der Handfarbe, hinten ein schmaler heller Saum an der Linie, vorn heller wie im Referenzbild */   /* Runde 14 (Pr\xFCfer r19: oben 255/255/228 bis 20 pt tief): wei\xDFer Saum nur noch die hinteren 6 bis 8 pt, darunter satte Handfarbe */
    float streak = exp(-pow((vQ.x - 0.5) / 0.22, 2.0));
    c = mix(c, glow * (1.0 + 0.1 * streak), pr * 0.95 * (topF + 0.75 * frontF));
  } else {
    c = mix(uB2, uB0, vQ.y) * topF + uB1 * 1.6 * frontF + uB2 * max(0.0, side);
    /* Klavierlack: schmaler Glanzstreifen vorn und eine Spiegelung der Leuchtlinie hinten */
    float gl = exp(-pow((vQ.y - 0.16) / 0.05, 2.0)) * smoothstep(0.08, 0.2, ex);
    c += vec3(0.32) * gl * topF + uLine * 0.25 * smoothstep(0.75, 1.0, vQ.y) * topF;
    c += vec3(0.12) * (1.0 - smoothstep(0.0, 0.06, ex)) * topF;
    /* Runde 33 (Pr\xFCfer r38: Klaviatur flach; Referenz Thema 5: schwarze Tasten mit abgeschr\xE4gten, hell gl\xE4nzenden Kanten und hellerer Stirnfl\xE4che):
       Fase rundum hell in der Farbe der Leuchtlinie, Stirn vorn heller mit Glanzkante oben */
    float bev = (1.0 - smoothstep(0.02, 0.2, ex)) * smoothstep(0.02, 0.1, vQ.y);
    c += mix(uBv, uLine * 0.4, 0.45) * bev * topF;   /* Runde 37 (Pr\xFCfer r43: Fase in Glut k\xFChl lila #716782, Spezifikation #2E2428): Grundton der Fase je Thema */
    c += mix(uBv * 1.35, uLine * 0.45, 0.4) * (1.0 - smoothstep(0.0, 0.05, vQ.y)) * topF;
    c = mix(c, mix(uB0 * 2.4, uLine * 0.3, 0.16) + uBv * 1.5 * smoothstep(0.75, 1.0, vQ.z), frontF);
    c = mix(c, mix(vCol, vCol * 0.55, 1.0 - vQ.y), pr * 0.85 * (topF + frontF));
    c += vCol * pr * 0.25 * topF;
  }
  /* Lichthof dezent auf den Nachbartasten, Spiegelstreifen im Lack nimmt die Notenfarben auf */
  vec3 halo = vec3(0.0), tw = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vX - uAct[j].x) / max(1.0, uKw);
    halo += uActCol[j] * exp(-dx * dx * 0.7) * clamp(uAct[j].z, 0.0, 1.2);
    tw += uActCol[j] * exp(-dx * dx * 0.42) * clamp(uAct[j].z, 0.0, 1.2);
  }
  if (blk < 0.5) { float tm = max(tw.r, max(tw.g, tw.b)); vec3 tt = clamp(tw / max(0.01, tm), 0.0, 1.0); tt = clamp(1.0 - (1.0 - tt) * 1.25, 0.0, 1.0); float tk = min(tm, 1.0) * 0.62 * (topF + 0.6 * frontF) * (1.0 - pr) * (0.5 + 0.5 * smoothstep(0.0, 0.95, vQ.y)); c = mix(c, c * tt, tk); c += halo * 0.05 * (topF + 0.5 * frontF) * (1.0 - pr); }   /* Runde 47 (eigener Vergleich mit Referenz Thema 3, 5, 6, 7 an der Trefferlinie: das Licht der gedr\xFCckten Taste f\xE4rbt die Nachbartasten etwa anderthalb Tasten weit in seiner Farbe; satt-helle Pixel 0 bis 60 pt unter der Linie Referenz 20 bis 36 %, App 0 bis 11 %): Elfenbein nimmt den Farbton an, statt nur aufgehellt zu werden (Aufhellen blieb auf Wei\xDF unsichtbar) */
  else c += halo * 0.22 * exp(-pow((vQ.y - 0.16) / 0.08, 2.0)) * (topF + 0.5 * frontF) * (1.0 - pr);
#ifdef MIRROR
  float fd = clamp(1.0 - (vMy - uFront) / (uKw * 4.5), 0.0, 1.0);
  gl_FragColor = vec4(c * uMirA * fd * fd, 1.0) * 1.0;
  gl_FragColor.a = uMirA * fd * fd;
  gl_FragColor.rgb = c * gl_FragColor.a;
  return;
#endif
  gl_FragColor = vec4(c, 1.0);
}`,Gx=`
attribute vec4 aS; attribute vec4 aC;    /* x, Tiefe (Draufsicht), H\xF6he, Gr\xF6\xDFe | Farbe, St\xE4rke */
uniform float uS;
varying vec2 vQ; varying vec4 vC;
void main(){
  vec2 q = position.xy * 2.0 - 1.0;
  vec3 w = vec3(aS.x + q.x * aS.w, -(aS.y) / uS - q.y * aS.w, aS.z);
  vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Hx=`
varying vec2 vQ; varying vec4 vC;
void main(){
  float r = length(vQ), an = atan(vQ.y, vQ.x);
  float ray = pow(abs(cos(an * 4.0)), 22.0) * (0.55 + 0.45 * pow(abs(cos(an * 2.0)), 8.0));
  float a = (ray * exp(-r * 2.4) * 1.2 + exp(-r * r * 14.0)) * vC.a;
  gl_FragColor = vec4(mix(vC.rgb, vec3(1.0), 0.5) * a, 0.0);
}`,Du=class{constructor(e){this.scene=e,this.on=!1,this.hb=8;let t=new Ki(1,1,1),n={uKeyTop:{value:0},uS:{value:si},uC:{value:Zi},uZw:{value:10},uHb:{value:8},uDp:{value:3},uKw:{value:20},uFront:{value:0},uMirA:{value:.1},uWob:{value:1},uH:{value:800},uW:{value:400},uLt:{value:[1,.6,.3]},uRt:{value:[1,.4,.7]},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uW0:{value:[1,1,1]},uW1:{value:[1,1,1]},uW2:{value:[1,1,1]},uB0:{value:[0,0,0]},uB1:{value:[0,0,0]},uB2:{value:[0,0,0]},uLine:{value:[1,1,1]},uFr0:{value:[.6,.41,.35]},uFr1:{value:[.89,.85,.81]},uBv:{value:[.14,.15,.2]}};this.u=n;let r=c=>{let u=new Ti;u.setIndex(t.index),u.setAttribute("position",t.attributes.position),u.setAttribute("normal",t.attributes.normal),u.instanceCount=0;let d=new ft({vertexShader:zx,fragmentShader:Ox,uniforms:n,depthTest:!0,depthWrite:!c,defines:c?{MIRROR:1}:{},transparent:!!c});c&&(d.premultipliedAlpha=!0,d.side=1);let h=new mt(u,d);return h.frustumCulled=!1,h.renderOrder=c?-1:0,h.visible=!1,e.add(h),h};this.w=r(!1),this.b=r(!1),this.mw=r(!0),this.mb=r(!0);let s=new Ti;s.setAttribute("position",new vt(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),s.setIndex([0,1,2,0,2,3]),this.sS=new nn(new Float32Array(64),4),this.sC=new nn(new Float32Array(64),4),s.setAttribute("aS",this.sS),s.setAttribute("aC",this.sC),s.instanceCount=0;let a=new ft({vertexShader:Gx,fragmentShader:Hx,uniforms:{uS:{value:si}},transparent:!0,depthTest:!0,depthWrite:!1,blending:2});a.premultipliedAlpha=!0,this.star=new mt(s,a),this.star.frustumCulled=!1,this.star.renderOrder=.5,this.star.visible=!1,e.add(this.star);let o=new Ti;o.setAttribute("position",s.attributes.position),o.setIndex([0,1,2,0,2,3]),this.gS=new nn(new Float32Array(64),4),this.gC=new nn(new Float32Array(64),4),o.setAttribute("aS",this.gS),o.setAttribute("aC",this.gC),o.instanceCount=0,this.ku={uS:{value:si},uLen:{value:100}};let l=new ft({vertexShader:`
attribute vec4 aS; attribute vec4 aC; uniform float uS, uLen; varying vec2 vQ; varying vec4 vC;
void main(){ vec2 q = position.xy * 2.0 - 1.0; vec3 w = vec3(aS.x + q.x * aS.w, -(aS.y + q.y * uLen * 0.62) / uS, aS.z); vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`
varying vec2 vQ; varying vec4 vC;
void main(){ float a = (exp(-vQ.x * vQ.x * 9.0) * 0.9 + exp(-vQ.x * vQ.x * 2.2) * 0.35) * (0.35 + 0.65 * smoothstep(1.0, -0.8, vQ.y)) * smoothstep(1.0, 0.8, abs(vQ.y)) * vC.a;
  float cm = max(vC.r, max(vC.g, vC.b)), cs2 = (cm - min(vC.r, min(vC.g, vC.b))) / max(0.01, cm); vec3 s2 = clamp(mix(vec3(dot(vC.rgb, vec3(0.3, 0.55, 0.15))), vC.rgb, mix(1.0, 1.9, smoothstep(0.55, 0.75, cs2))), 0.0, 1.0); gl_FragColor = vec4(s2 * a, 0.0); }`,uniforms:this.ku,transparent:!0,depthTest:!0,depthWrite:!1,blending:2});l.premultipliedAlpha=!0,this.kglow=new mt(o,l),this.kglow.frustumCulled=!1,this.kglow.renderOrder=.4,this.kglow.visible=!1,e.add(this.kglow)}link(e,t){["aRect","aK","aCol"].forEach(n=>{[this.w,this.mw].forEach(r=>r.geometry.setAttribute(n,e.A[n])),[this.b,this.mb].forEach(r=>r.geometry.setAttribute(n,t.A[n]))})}show(e){this.w.visible=this.b.visible=this.star.visible=this.kglow.visible=e,this.mw.visible=this.mb.visible=e&&this.refl,this.on=e}set(e,t,n,r){let s=this.u,a=e.kw;s.uKeyTop.value=e.keyTop,s.uZw.value=a*Aa,this.hb=a*.5,s.uHb.value=this.hb,s.uDp.value=a*.16,s.uKw.value=a,s.uFront.value=e.keyBot+a*Aa*Zi,s.uWob.value=e.scene==="teich"||e.scene==="mondnacht"?.3:.1,s.uH.value=e.H,s.uW.value=e.W,this.ku.uS.value=si,this.ku.uLen.value=e.keyH;let o=(m,_)=>{m[0]=_[0]/255,m[1]=_[1]/255,m[2]=_[2]/255},l=e.scene==="mondnacht"||e.scene==="kristall",c=e.scene==="teich";if(l?(o(s.uW0.value,[238,231,246]),o(s.uW1.value,[233,225,243]),o(s.uW2.value,[208,198,224]),o(s.uFr0.value,[104,92,134]),o(s.uFr1.value,[222,216,236])):c?(o(s.uW0.value,[236,236,241]),o(s.uW1.value,[231,231,237]),o(s.uW2.value,[206,205,216]),o(s.uFr0.value,[98,98,116]),o(s.uFr1.value,[220,220,228])):(o(s.uW0.value,[244,228,212]),o(s.uW1.value,[241,226,210]),o(s.uW2.value,[223,208,195]),o(s.uFr0.value,[153,105,89]),o(s.uFr1.value,[227,217,207])),e.L&&o(s.uLt.value,e.L),e.R){let m=e.R;o(s.uRt.value,[m[0]*.55+230*.45,m[1]*.55+204*.45,m[2]*.55+255*.45])}let u=e.scene==="glut";o(s.uB0.value,u?[34,24,24]:[30,28,38]),o(s.uB1.value,u?[17,11,11]:[14,13,18]),o(s.uB2.value,u?[10,6,6]:[8,7,11]),o(s.uLine.value,e.mid||e.ui),o(s.uBv.value,u?[40,24,20]:[36,38,51]),s.uAct.value=r.uAct.value,s.uActCol.value=r.uActCol.value,s.uActN.value=r.uActN.value,[this.w,this.mw].forEach(m=>{m.geometry.instanceCount=t}),[this.b,this.mb].forEach(m=>{m.geometry.instanceCount=n}),this.refl=(e.fxl||0)>=3&&e.fx&&this.reflOn!==!1;let d=0,h=this.sS.array,f=this.sC.array;for(let m=0;m<Math.min(16,e.actN||0);m++){let _=e.act[m],A=_[4]||0;if(A>.6||!e.fx)continue;let S=_[5]?1:0,M=S?e.keyTop+e.keyH*.62*.72:e.keyTop+e.keyH*.8,R=S?this.hb+.6:.6,v=d*4,w=A<.25?1-A/.25:0,N=Math.exp(-A/.06);h[v]=_[0],h[v+1]=M,h[v+2]=R,h[v+3]=a*(.9+.9*w+.6*N),f[v]=_[3][0]/255,f[v+1]=_[3][1]/255,f[v+2]=_[3][2]/255,f[v+3]=Math.max(w,N)*1.1,d++}this.star.geometry.instanceCount=d,this.sS.needsUpdate=!0,this.sC.needsUpdate=!0;let p=0,b=this.gS.array,g=this.gC.array;for(let m=0;m<Math.min(16,e.actN||0);m++){let _=e.act[m],A=_[5]?1:0,S=p*4,M=_[4]||0;b[S]=_[0],b[S+1]=e.keyTop+e.keyH*.62,b[S+2]=(A?this.hb:0)+.8,b[S+3]=a*1.6,g[S]=_[3][0]/255,g[S+1]=_[3][1]/255,g[S+2]=_[3][2]/255,g[S+3]=(.55+.75*Math.exp(-M/.15))*(e.fx?1:.5),p++}this.kglow.geometry.instanceCount=p,this.gS.needsUpdate=!0,this.gC.needsUpdate=!0,this.show(!0)}};var qe={note:1536,key:96,grid:160,label:1600,arc:64,veil:16,spark:600},Ea=30,Mf=["C","Cis","D","Dis","E","F","Fis","G","Gis","A","B","H"],Il=Mf.concat(["C0","C1","C2","C3","C4","C5","C6","C7","C8"]),Pl={klassik:0,mondnacht:1,glut:2,teich:3,kristall:4},Bu=[1,.85,.5,.18,.06],wf=[1,.75,.2,.04,0],Et=null,Li,ms,Cn,Wn,Kn,Ll,Fl=!1,En=1,ai=1,Ra=1,Tf=!1,mf=0,ie={},it={note:0,key:0,grid:0,label:0,arc:0,veil:0,tail:0},Af=new Float32Array(Il.length),Rt=null,gs=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
`,qn=`
attribute vec4 aRect;  /* x, y, w, h in Pixeln */
uniform float uPad;
varying vec2 vP;       /* Position relativ zum Rechteck, in Pixeln */
varying vec2 vS;       /* Gr\xF6\xDFe des Rechtecks */
varying vec2 vScr;     /* Bildschirm-Position */
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy - uPad + q * (aRect.zw + 2.0 * uPad);
  vP = p - aRect.xy; vS = aRect.zw; vScr = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;function Vx(){let i=new Ti;return i.setAttribute("position",new vt(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i}function Wx(i,e,t,n){let r=new nn(new Float32Array(n*t),t);return r.setUsage(35048),i.setAttribute(e,r),r}function an(i,e,t,n,r,s,a,o,l){let c=Vx(),u={};t.forEach(([f,p])=>{u[f]=Wx(c,f,p,e)}),c.instanceCount=0;let d=new ft(Object.assign({vertexShader:n,fragmentShader:r,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:rn},l||{}));d.premultipliedAlpha=!0;let h=new mt(c,d);h.frustumCulled=!1,h.renderOrder=a,(o||Li).add(h),ie[i]={mesh:h,g:c,A:u,u:s}}var $i=(i,e,t)=>i.replace("varying vec2 vS;","varying vec2 vS; "+e).replace("vS = aRect.zw;","vS = aRect.zw; "+t),Kx=`
uniform vec2 uRes; uniform float uKeyTop, uKeyBot, uTime, uFx, uSw, uScene, uEnergy, uFloor, uRefl, uKw, uC4;
uniform vec3 uBgTop, uBgBot, uUi, uSp, uBed0, uBed1, uL, uR;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN;
uniform sampler2D uArt; uniform float uArtMix, uArtA;
varying vec2 vP; varying vec2 vS;
${gs}
float ridge(float x, float s, float h){ return h * (0.55 * fbm(vec2(x * s, s)) + 0.45 * abs(sin(x * s * 1.7 + s))); }
/* Kristall: langes Sechseck, gedreht, mit Facetten */
vec4 shard(vec2 p, vec2 c, float ang, float len, float wid){
  vec2 q = p - c; float s = sin(ang), co = cos(ang); q = vec2(co * q.x + s * q.y, -s * q.x + co * q.y);
  float t = q.y / len;                 /* 0 unten, 1 Spitze */
  float hw = wid * (t < 0.78 ? 1.0 : (1.0 - t) / 0.22);
  float d = max(abs(q.x) - hw, max(-q.y, q.y - len));
  float face = q.x < -hw * 0.25 ? 0.55 : (q.x > hw * 0.3 ? 0.25 : 1.0);
  if (t > 0.78) face *= 1.15;
  return vec4(d, face, t, q.x / max(1.0, wid));
}
float gMoon = 0.0; vec3 gMoonC = vec3(0.0);
/* leuchtende Kristallgruppe: Facetten, helle Kanten, Schein (f\xFCr Kristall und Mondnacht) */
vec3 crystals(vec2 p, vec3 c, vec2 base, float sc, float seed, float bright, vec3 kc){
  for (int k = 0; k < 5; k++) {
    float fk = float(k), h = hash(vec2(fk, seed));
    float ang = -0.55 + 0.28 * fk + (h - 0.5) * 0.3, len = sc * (0.55 + 0.6 * h) * (k == 2 ? 1.4 : 1.0), wid = len * 0.2;
    vec4 s = shard(p, base + vec2((fk - 2.0) * sc * 0.16, 0.0), ang, len, wid);
    if (s.x < 0.0) {
      vec3 cc = mix(kc * 0.28, kc * 0.95, s.z) * (0.45 + 0.7 * s.y);
      cc += mix(kc, vec3(1.0), 0.35) * 0.8 * smoothstep(-2.0, 0.0, s.x);   /* helle Kante */
      cc += mix(kc, vec3(1.0), 0.3) * 0.6 * smoothstep(0.08, 0.0, abs(s.w)) * s.z;   /* leuchtende Ader in der Mitte */
      c = mix(c, cc * bright, 0.95);
    } else c += kc * 0.22 * bright * exp(-s.x / (sc * 0.12));
  }
  return c;
}
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
/* Kirschbl\xFCtenzweig oben links (wie auf Bild 2): dunkler Ast, leuchtende Bl\xFCten, ein paar fallende Bl\xE4tter */
vec3 blossom(vec2 p, vec3 c){
  vec2 A = vec2(-0.04, 0.02) * uRes.x, B = vec2(0.22, 0.12) * uRes.x, C = vec2(0.38, 0.1) * uRes.x, D = vec2(0.12, 0.2) * uRes.x, E = vec2(0.28, 0.02) * uRes.x;
  float br = min(min(sdSeg(p, A, B) - 3.5, sdSeg(p, B, C) - 2.0), min(sdSeg(p, mix(A, B, 0.4), D) - 2.0, sdSeg(p, mix(A, B, 0.7), E) - 1.6));
  if (br < 0.0) c = vec3(0.05, 0.03, 0.07);
  /* 6.5.0: gr\xF6\xDFere, weiche Bl\xFCten (Pr\xFCfer: pixelig) */
  vec2 g = floor(p / 16.0); float h = hash(g + 31.0);
  if (br < 22.0 && h > 0.35) {
    vec2 o = 6.0 + hash2(g) * 4.0, q = p - g * 16.0 - o;   /* Bl\xFCte bleibt ganz in ihrer Zelle, sonst eckige R\xE4nder */ float r = length(q), an = atan(q.y, q.x);
    float rr = r * (0.82 + 0.18 * cos(an * 5.0 + h * 6.0)), R0 = 3.4 + 1.2 * h;
    float pet = smoothstep(R0 + 1.2, R0 - 0.8, rr);
    vec3 pk = mix(vec3(0.93, 0.42, 0.86), vec3(1.0, 0.86, 0.96), smoothstep(R0 * 0.6, 0.0, r));
    c = mix(c, pk * 0.9, pet * 0.92);
    c += vec3(0.85, 0.3, 0.75) * 0.16 * exp(-r / (R0 * 1.6));
  }
  /* fallende Bl\xFCtenbl\xE4tter */
  vec2 fp = vec2(p.x - uTime * 9.0, p.y - uTime * 16.0); vec2 fg = floor(fp / 70.0); float fh = hash(fg + 77.0);
  if (fh > 0.82 && p.x < uRes.x * 0.55 && p.y < uKeyTop * 0.6) { vec2 o = hash2(fg) * 70.0; float d0 = length((fp - fg * 70.0 - o) * vec2(1.0, 1.8));
    c = mix(c, vec3(1.0, 0.6, 0.9) * 0.8, smoothstep(2.6, 1.4, d0)); }
  return c;
}
/* 6.5.0 Runde 5 (Video-Messlatte): gemaltes B\xFChnenbild je Thema, f\xFCllt die B\xFChne wie "cover"; im Querformat ein Streifen um den Horizont */
vec2 artUV(vec2 p){
  float sa = uRes.x / max(1.0, uKeyTop); vec2 uv;
  if (sa > uArtA) { float bh = uArtA / sa, cy = clamp(0.62, bh * 0.5, 1.0 - bh * 0.5); uv = vec2(p.x / max(1.0, uRes.x), cy - bh * 0.5 + p.y / max(1.0, uKeyTop) * bh); }
  else { float bw = sa / uArtA; uv = vec2(0.5 - bw * 0.5 + p.x / max(1.0, uRes.x) * bw, p.y / max(1.0, uKeyTop)); }
  if (uScene > 2.5 && uScene < 3.5) uv = vec2(0.5) + (uv - vec2(0.5)) * 0.8;   /* Runde 35 (Pr\xFCfer r41: Seerosen bei 13 und 83 % der Breite hinter den fallenden Noten, Referenz Thema 4 nur am Rand): Teich-Bild 1,25-fach, die Rosen r\xFCcken an die R\xE4nder und werden dort angeschnitten wie im Referenzbild */
  /* Runde 10 (Pr\xFCfer r14, Video): B\xFChnenbild leicht unscharf wie mit Tiefensch\xE4rfe, damit die Deko nicht mit den Noten konkurriert */
  return uv;
}
/* Runde 42: Lage des gemalten Mondes im B\xFChnenbild Mondnacht (bg/mondnacht.webp 1000 x 900, Mitte 740/150, Radius 100 Bildpunkte), in Mondradien */
vec2 moonQ(vec2 p){ return (artUV(p) - vec2(0.74, 0.1667)) * vec2(10.0, 9.0); }
float moonR(vec2 p){ return length(moonQ(p)); }
vec3 artC(vec2 p){ vec2 uv = artUV(p); if (uScene > 3.5) uv.y = min(uv.y, mix(1.0, 0.935, 1.0 - smoothstep(0.07, 0.11, uv.x)));   /* Runde 49 (Pr\xFCfer r55: rosa Splitter etwa 10 x 10 pt am linken Rand auf der Linie; Ursache: im B\xFChnenbild bg/kristall.webp steht unten links die angeschnittene Spitze eines Kristalls, Bildbereich x 0 bis 5,4 %, y ab 95,7 %, und die Bildunterkante liegt auf der Trefferlinie): in Kristall wird unten links die dunkle Zeile dar\xFCber gelesen, auch f\xFCr Glanzsterne und Bodenspiegel */
  return texture2D(uArt, uv, (uScene > 0.5 && uScene < 1.5) || (uScene > 2.5 && uScene < 3.5) ? 1.0 : 0.7).rgb; }
/* Runde 20 (Pr\xFCfer r26, Referenz Thema 4: Seerosen leuchten von innen): Rosa im Bild erkennen und weich leuchten lassen */
float lotus(vec3 a){ return smoothstep(0.04, 0.16, min(a.r, a.b) - a.g * 0.85) * smoothstep(0.25, 0.5, a.r); }
/* was sich auf dem Bild bewegt: Glut steigt, Sterne funkeln, Bl\xFCtenbl\xE4tter fallen, Gl\xFChw\xFCrmchen, Ringwellen bei jedem Ton */
vec3 artLive(vec2 p, vec3 c){
  float v = p.y / max(1.0, uKeyTop), t = uTime;
  if (uScene > 1.5 && uScene < 2.5) {
    /* Runde 11 (Pr\xFCfer r16: Glut oben fast einfarbig; Referenzbild Thema 2: roter Rauch \xFCber die ganze H\xF6he): langsame Rauchschleier, an den R\xE4ndern dichter, unten frei f\xFCr die Glut */
    if (uFx > 0.5) {
      vec2 sp = vec2(p.x * 0.0105, p.y * 0.0075 + t * 0.035);
      sp.x += 0.9 * noise(sp * 0.6 + vec2(t * 0.02, 3.3)) - t * 0.012;
      float sk = fbm(sp), sk2 = fbm(sp * 1.9 + vec2(5.2, -t * 0.05));
      float wisp = smoothstep(0.31, 0.56, sk) * (0.55 + 0.45 * smoothstep(0.3, 0.6, sk2));   /* Runde 40 (Pr\xFCfer r46: Rotanteil der B\xFChne 10,5 bis 11,5 %, Referenz Thema 3 17,7 %, Rauch an R\xE4ndern und oben): Schwaden breiter */   /* Runde 34 (Pr\xFCfer r40: rote Rauchpixel oben 9 bis 12 %, Referenz Thema 3 20 %): Schwaden dichter */   /* fbm streut nur um 0,47: enge Schwellen, sonst unsichtbar */
      float sr = smoothstep(0.07, 0.4, abs(p.x / max(1.0, uRes.x) - 0.5)), side = 0.2 + 0.8 * sr;   /* Runde 13 (Pr\xFCfer r18, Referenz Thema 3): Rauch an beiden R\xE4ndern, die Mitte bleibt frei */
      float band = smoothstep(0.0, 0.12, v) * (1.0 - smoothstep(0.5, 0.7, v));   /* Runde 12 (Pr\xFCfer r17: B\xFChne zu hell, Noten verschwinden vor der Linie): Rauch endet weit \xFCber der Linie */
      c *= 1.0 - 0.3 * band - 0.3 * (1.0 - sr) * smoothstep(0.05, 0.2, v) * (1.0 - smoothstep(0.75, 0.92, v));   /* Mitte dunkler (Referenz R 18 bis 26) */
      c *= 1.0 - 0.42 * sr * (1.0 - smoothstep(0.35, 0.6, v));   /* Runde 31 (Pr\xFCfer r37: oben links am Rand roter Schleier #43100B, Referenz Rand #220507): der Grund am Rand dunkler, die Rauchfahnen dar\xFCber bleiben */
      c += mix(vec3(0.46, 0.09, 0.05), vec3(0.7, 0.2, 0.07), smoothstep(0.6, 0.85, sk2)) * wisp * side * band * 1.0;   /* Runde 35 (Pr\xFCfer r41: rote Pixel in notenfreien Spalten oben 5,1 %, Randstreifen 9,7 %; Referenz Thema 3 11,6 und 15,5 %): Schwaden kr\xE4ftiger */
      c += vec3(0.62, 0.13, 0.07) * smoothstep(0.44, 0.66, sk) * smoothstep(0.36, 0.64, sk2) * side * smoothstep(0.0, 0.1, v) * (1.0 - smoothstep(0.34, 0.55, v)) * 0.72;   /* Runde 26 (Pr\xFCfer r32: Glut oben ohne roten Rauch, oberes Drittel R p90 58 bis 64 gegen Referenz 78, p99 98 gegen 144): oben an den R\xE4ndern dichtere, hellere Rauchballen */   /* Runde 18 (Pr\xFCfer r24: Rauch am Rand als roter Fleck #5A150D, Referenz-R\xE4nder #250507 und #1D0406): Rauch leiser */
    }
    vec2 ep = vec2(p.x, p.y + t * 34.0); vec2 ec = floor(ep / 24.0); float eh = hash(ec);
    if (eh > 0.85 && uFx > 0.5) { vec2 o = 4.0 + hash2(ec) * 16.0; o.x += sin(t * 1.3 + eh * 30.0) * 3.5;   /* Runde 13: mehr Glutpunkte, ganz in ihrer Zelle (sonst Kanten wie im Teich) */
      float dd = length((ep - ec * 24.0 - o) * vec2(1.0, 0.6)); c += mix(uL, vec3(1.0, 0.85, 0.45), 0.5) * 0.7 * smoothstep(1.8, 0.0, dd) * smoothstep(0.0, 0.6, v); }
  } else if (uScene > 0.5 && uScene < 1.5) {
    vec2 sc = floor(p / 9.0); float st = hash(sc + 4.0);
    if (st > 0.988 && v < 0.55) { vec2 o = (hash2(sc) - 0.5) * 5.0; float dd = length(fract(p / 9.0) * 9.0 - 4.5 - o);
      c += vec3(0.85, 0.85, 1.0) * 0.5 * max(0.0, sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.4, 0.0, dd); }
    vec2 fp = vec2(p.x - t * 11.0, p.y - t * 18.0); vec2 fg = floor(fp / 64.0); float fh = hash(fg + 77.0);
    if (fh > 0.8 && uFx > 0.5) { vec2 o = hash2(fg) * 64.0; float d0 = length((fp - fg * 64.0 - o) * vec2(1.0, 1.8));
      c = mix(c, vec3(1.0, 0.68, 0.9) * 0.85, smoothstep(2.8, 1.4, d0) * 0.8); }
    /* Runde 33 (Pr\xFCfer r39: Mond grauwei\xDF #E1E7F6 und flach, Streuung L 24; Referenz Thema 7 bl\xE4ulich #A5BEF8 mit klaren Kratern, Streuung 42): Mond bl\xE4ulich, Krater kr\xE4ftiger */
    /* Runde 42 (Pr\xFCfer r48, eigener Zoom gegen Referenz Thema 7: die aus dem Bild umgef\xE4rbte Scheibe wirkte fleckig wie ein Tarnmuster, blass, ohne Hof; Referenz blaues Glas mit feinen Kratern, hellem Rand und weichem Lichthof): eigene Mondscheibe genau \xFCber dem gemalten Mond */
    { float mrr = moonR(p);
      if (mrr < 1.8) {
        vec2 mq = moonQ(p); float sph = sqrt(max(0.0, 1.0 - min(1.0, mrr * mrr)));
        float ma = fbm(mq * 1.7 + 2.0), fc = fbm(mq * 6.5 + 9.0), fc2 = noise(mq * 15.0 + 3.0);
        vec2 cq = mq * 5.5, ci = floor(cq); float chh = hash(ci + 11.0); vec2 co = fract(cq) - 0.5 - (hash2(ci) - 0.5) * 0.45; float cd = length(co) / (0.6 + 0.5 * hash(ci + 3.0));
        float cra = chh > 0.8 ? smoothstep(0.3, 0.18, cd) : 0.0, crr = chh > 0.8 ? exp(-pow((cd - 0.3) / 0.06, 2.0)) * (0.5 + 0.5 * smoothstep(-0.2, 0.2, co.y)) : 0.0;
        float al = dot(c, vec3(0.3, 0.59, 0.11));   /* die weichen Meere kommen aus dem gemalten Mond */
        float lum = clamp((al - 0.72) / 0.26, 0.0, 1.0) * 0.8 + 0.12 - 0.14 * smoothstep(0.4, 0.62, ma) + 0.24 * (fc - 0.5) + 0.16 * (fc2 - 0.5) - 0.08 * cra + 0.06 * crr;
        vec3 mcol = mix(vec3(0.2, 0.3, 0.74), vec3(0.84, 0.9, 0.95), clamp(lum, 0.0, 1.0));   /* unter der Helligkeitsgrenze bleiben, sonst wird die Scheibe flach */
        mcol += vec3(0.22, 0.27, 0.3) * pow(1.0 - sph, 4.0) + vec3(0.05, 0.06, 0.08) * sph;   /* der Rand leuchtet wie in der Referenz */
        float disc = smoothstep(1.0, 0.975, mrr), ho = max(0.0, mrr - 1.0);
        vec3 halo = vec3(0.42, 0.58, 1.0) * (0.3 * exp(-ho / 0.07) + 0.16 * exp(-ho / 0.32));
        c = mix(c * (1.0 - 0.35 * smoothstep(1.6, 1.0, mrr)) + halo, mcol, disc);
      } }
  } else if (uScene > 2.5 && uScene < 3.5) {
    vec2 fc = floor(p / 44.0); float fh = hash(fc + 3.0);
    if (fh > 0.86 && uFx > 0.5) { vec2 o = 13.0 + hash2(fc) * 18.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 4.5;   /* Runde 12 (Pr\xFCfer r17: K\xE4sten im Teich): Licht bleibt in seiner Zelle und l\xE4uft dort auf null aus */
      float dd = length(p - fc * 44.0 - o); c += mix(uSp, vec3(0.9, 1.0, 0.7), 0.5) * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * (0.9 * smoothstep(2.2, 0.0, dd) + 0.25 * exp(-dd / 6.0) * (1.0 - smoothstep(6.0, 12.0, dd))); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    vec2 fc = floor(p / 22.0); float fh = hash(fc + 9.0);
    if (fh > 0.93) { vec2 o = 7.0 + hash2(fc) * 8.0; float dd = length(p - fc * 22.0 - o);   /* Runde 12: Strahlen (6 px) nicht an der Zellkante abschneiden */
      float tw = max(0.0, sin(t * (1.5 + fh * 2.0) + fh * 60.0)); vec2 q = abs(p - fc * 22.0 - o);
      c += mix(uSp, vec3(1.0), 0.6) * 0.7 * tw * (smoothstep(1.6, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(q.x, q.y)) * smoothstep(6.0, 0.0, max(q.x, q.y))); }
  }
  /* Runde 7 (Vorbildvideo): weiche Lichtkugeln wie unscharfe Lichter hinter der Szene, langsam treibend, in den Hand- und Themenfarben */
  if (uFx > 0.5) {
    for (int L = 0; L < 2; L++) {
      float cs = L == 0 ? 96.0 : 61.0; vec2 bp = vec2(p.x + t * (L == 0 ? 2.5 : -4.0), p.y - t * (L == 0 ? 3.0 : 5.5)); vec2 bc = floor(bp / cs); float bh = hash(bc + float(L) * 31.0);
      if (bh > (L == 0 ? 0.55 : 0.68)) {   /* Runde 8 (Pr\xFCfer r12): Lichtkugeln halb so gro\xDF und seltener */
        vec2 o = (0.25 + 0.5 * hash2(bc + 5.0)) * cs; float rad = cs * (L == 0 ? 0.08 + 0.07 * bh : 0.05 + 0.04 * bh), dd = length(bp - bc * cs - o);
        float disc = exp(-dd * dd / (rad * rad) * 2.4), rim = 0.0;   /* Runde 9 (Pr\xFCfer r13: hartkantig wie Staub auf der Linse): weich auslaufend */
        vec3 bcol = bh > 0.8 ? uSp : (hash(bc + 11.0) > 0.5 ? uL : uR);
        float tw = 0.75 + 0.25 * sin(t * 0.6 + bh * 40.0);
        c += mix(bcol, vec3(1.0, 0.82, 0.6), 0.3) * (disc + rim) * (L == 0 ? 0.2 : 0.15) * tw * smoothstep(0.05, 0.35, v);
      }
    }
    if (uScene > 1.5 && uScene < 2.5) c += vec3(0.15, 0.055, 0.035) * (1.0 - smoothstep(0.0, 0.6, v)) * 0.55;   /* Glut: warmer Nebel oben statt Schwarz (Pr\xFCfer r11: #0B0304) */
  }
  return c;
}
vec3 scene(vec2 p){
  float v = p.y / max(1.0, uKeyTop), x = p.x / max(1.0, uRes.x), asp = uRes.x / max(1.0, uKeyTop);
  vec3 c = mix(uBgTop, uBgBot, v);
  float t = uTime;
  float artK = (uScene > 1.5 && uScene < 2.5) ? 0.85 * (1.0 - 0.78 * smoothstep(0.5, 0.92, v)) * mix(0.7, 1.0, smoothstep(0.22, 0.45, v)) : 1.0;   /* Runde 42 (Pr\xFCfer r48: Glut oberes Drittel L 15,4, Referenz Thema 3 10,8): oben ein knappes Drittel dunkler */   /* Runde 20 (Pr\xFCfer r26 und eigene Messung: 10 bis 50 pt \xFCber der Linie R 85 bis 120, Referenz Thema 3 R 67 bei 8 pt, 41 bei 20 pt, 37 bei 27 pt): Bild an der Linie noch dunkler */   /* Runde 12 (Referenz Thema 3 und Collage: zwischen den Noten fast dunkel bis an die Linie, R 35 bis 43; das Bild hatte dort R 162) */   /* Runde 10: Abdunklung von Mondnacht und Teich wieder raus (Pr\xFCfer r15: Mond und Seerosen zu blass) */   /* Runde 8 (Pr\xFCfer r12): Glut-Bergkamm oben nicht heller als das Licht \xFCber der Linie */
  if (uArtMix > 0.995) {
    c = artLive(p, artC(p) * artK);
  } else if (uScene < 0.5) {
    float r = length(p - vec2(uRes.x * 0.5, uKeyTop)) / (max(uRes.x, uKeyTop) * 0.75);
    c += uUi * 0.12 * clamp(1.0 - r, 0.0, 1.0);
  } else if (uScene < 1.5) {
    /* Mondnacht: Sterne, Mond aus Punkten, Berge, See mit Spiegelung */
    c = mix(vec3(0.085, 0.05, 0.22), vec3(0.17, 0.1, 0.38), smoothstep(0.0, 0.75, v));   /* 6.5.0 Spezifikation: violetter Himmel #1D114C bis #2F1B6B */
    vec2 sc = floor(p / 7.0); float st = hash(sc);
    if (st > 0.985 && v < 0.62) { vec2 o = (hash2(sc) - 0.5) * 4.0; float dd = length(fract(p / 7.0) * 7.0 - 3.5 - o);
      c += vec3(0.85, 0.85, 1.0) * (0.35 + 0.35 * sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.3, 0.0, dd); }
    vec2 mc = vec2(uRes.x * 0.84, uKeyTop * 0.11); float mr = min(uRes.x * 0.13, uKeyTop * 0.1), md = length(p - mc);   /* Mond oben am Rand, nicht hinter den Noten (Masterprompt 12, Bild 2) */
    /* Mond: leuchtende Scheibe mit weichen Kratern, Lichthof, Wolkenschleier davor */
    c += mix(uSp, vec3(0.8, 0.85, 1.0), 0.5) * (0.16 * exp(-max(0.0, md - mr) / (mr * 0.6)) + 0.06 * exp(-max(0.0, md - mr) / (mr * 2.5)));
    if (md < mr) {
      vec2 q = (p - mc) / mr; float sph = sqrt(max(0.0, 1.0 - dot(q, q)));
      float cr = fbm(q * 2.6 + 4.0), cr2 = fbm(q * 7.0 + 1.3);
      float lum = 0.62 + 0.25 * sph - 0.22 * smoothstep(0.45, 0.7, cr) - 0.08 * cr2;
      vec3 mcol = mix(vec3(0.78, 0.80, 0.95), vec3(1.0, 0.98, 1.0), sph) * lum;
      gMoon = smoothstep(mr, mr - 1.5, md); gMoonC = mcol * 1.15;
    }
    float cl = fbm(vec2(p.x / uRes.x * 3.0 - t * 0.02, p.y / uKeyTop * 6.0));
    c = mix(c, c * 0.7 + vec3(0.06, 0.05, 0.12), smoothstep(0.55, 0.75, cl) * smoothstep(0.45, 0.15, v) * 0.6);
    float hz = 0.66;
    float m1 = hz - 0.05 - ridge(x * asp, 1.3, 0.11), m2 = hz - ridge(x * asp + 4.0, 2.4, 0.06);
    if (v > m1 && v < hz) c = mix(c, vec3(0.06, 0.05, 0.13) + uSp * 0.03 * smoothstep(m1 + 0.02, m1, v), 0.92);
    if (v > m2 && v < hz) c = mix(c, vec3(0.035, 0.03, 0.08), 0.95);
    if (v > hz) {
      float w = (v - hz) / (1.0 - hz);
      c = mix(vec3(0.05, 0.045, 0.12), vec3(0.08, 0.06, 0.17), w);
      float sh = noise(vec2(p.x * 0.05, p.y * 0.4 - t * 0.6)) * noise(vec2(p.x * 0.11 + t * 0.2, p.y * 0.9));
      float col0 = exp(-pow((p.x - mc.x) / (mr * 0.9), 2.0));
      c += mix(uSp, vec3(1.0), 0.2) * 0.30 * col0 * smoothstep(0.25, 0.6, sh) * (1.0 - w * 0.6);
      c += uL * 0.10 * exp(-pow((x - 0.12) / 0.08, 2.0)) * smoothstep(0.3, 0.7, sh) + uR * 0.10 * exp(-pow((x - 0.9) / 0.07, 2.0)) * smoothstep(0.3, 0.7, sh);
    }
    c = blossom(p, c);
    /* 6.5.0 Runde 3: keine Kristalle in der Mondnacht (geh\xF6ren zum Thema Kristall, Spezifikation: Himmel, Kirschbl\xFCten, Berge, See) */
    for (int s = 0; s < 2; s++) {
      float dx = s == 0 ? x : 1.0 - x;
      float band = exp(-pow((dx - 0.05 - 0.05 * noise(vec2(v * 3.0 - t * 0.1, float(s) * 5.0))) / 0.06, 2.0)) * smoothstep(0.1, 0.8, v);
      c += uUi * band * 0.08 * uFx;
    }
  } else if (uScene < 2.5) {
    /* Glut: Rauch steigt, Glutst\xFCcke fliegen, Horizont gl\xFCht */
    /* 6.5.0 nach Referenz: warmes Rotbraun, links oranges, rechts pinkes Licht, Rauch steigt, zur Linie hin heller */
    /* 6.5.0 Runde 3: oben fast schwarz-rotbraun (Referenz #261413 links, #160915 rechts), Licht nur nahe der Linie */
    c = mix(mix(vec3(0.075, 0.038, 0.036), vec3(0.05, 0.022, 0.05), x), vec3(0.1, 0.042, 0.048), v * v);
    c += mix(uL, vec3(1.0, 0.6, 0.3), 0.3) * 0.13 * pow(1.0 - x, 2.2) * (0.1 + 0.9 * v * v);
    c += uR * 0.06 * pow(x, 2.2) * (0.1 + 0.9 * v * v);
    float sm = fbm(vec2(x * asp * 2.2, v * 2.0 + t * 0.12)) * fbm(vec2(x * asp * 1.1 - t * 0.03, v * 3.0 + t * 0.2));
    c += mix(mix(uL, uR, x), vec3(1.0, 0.7, 0.5), 0.2) * 0.06 * smoothstep(0.15, 0.55, sm) * smoothstep(0.2, 0.95, v);
    c += mix(uL, uR, smoothstep(0.3, 0.7, x)) * 0.12 * exp(-(1.0 - v) * 7.0);
    vec2 ep = vec2(p.x, p.y + t * 38.0); vec2 ec = floor(ep / 22.0); float eh = hash(ec);
    if (eh > 0.93 && uFx > 0.5) { vec2 o = hash2(ec) * 22.0; o.x += sin(t * 1.3 + eh * 30.0) * 6.0;
      float dd = length(ep - ec * 22.0 - o); c += mix(uL, vec3(1.0, 0.9, 0.5), 0.5) * 0.55 * smoothstep(2.0, 0.0, dd) * smoothstep(0.0, 0.5, v); }
  } else if (uScene < 3.5) {
    /* Teich: dunkles Wasser, Bl\xE4tter, Lichtfunken, Ringe */
    c = mix(vec3(0.02, 0.05, 0.06), vec3(0.04, 0.11, 0.11), v);
    float wv = noise(vec2(p.x * 0.012 + t * 0.05, p.y * 0.03 - t * 0.08));
    c += uSp * 0.05 * smoothstep(0.55, 0.8, wv);
    for (int k = 0; k < 6; k++) {
      float fk = float(k); vec2 lc = vec2(uRes.x * (fk < 3.0 ? 0.08 + fk * 0.06 : 0.78 + (fk - 3.0) * 0.08), uKeyTop * (0.25 + 0.2 * fk - (fk < 3.0 ? 0.0 : 0.55)));
      lc += vec2(sin(t * 0.2 + fk) * 4.0, cos(t * 0.17 + fk) * 3.0);
      float lr = uRes.x * (0.07 + 0.02 * hash(vec2(fk, 1.0)));
      vec2 q = (p - lc) / vec2(lr, lr * 0.55); float ld = length(q);
      float notch = abs(atan(q.y, q.x) - 0.6 - fk) < 0.18 ? 1.0 : 0.0;
      if (ld < 1.0 && notch < 0.5) {
        float an = atan(q.y, q.x), vein = smoothstep(0.06, 0.0, abs(fract(an * 2.2 + fk) - 0.5) * ld) * 0.25;
        vec3 leaf = mix(vec3(0.03, 0.10, 0.08), vec3(0.06, 0.20, 0.14), 1.0 - ld) + uSp * 0.05 * vein;
        leaf += uSp * 0.14 * smoothstep(0.86, 1.0, ld);                 /* heller Rand, vom Wasser beleuchtet */
        c = mix(c, leaf, 0.9 * smoothstep(1.0, 0.96, ld));
      }
      if (k == 1 || k == 4) {
        /* Seerose: Bl\xFCtenbl\xE4tter um eine helle Mitte */
        vec2 fp = p - lc - vec2(lr * 0.3, -lr * 0.25); float fr = length(fp), fa = atan(fp.y, fp.x);
        float pr0 = fr / (lr * 0.3), shape = 0.72 + 0.28 * pow(abs(cos(fa * 2.5 + fk)), 0.6);
        float pet = smoothstep(1.0, 0.85, pr0 / shape);
        vec3 pc = mix(mix(uL, vec3(1.0, 0.62, 0.82), 0.45) * 0.32, vec3(0.42, 0.36, 0.40), smoothstep(0.7, 0.0, pr0));
        c = mix(c, pc, pet * 0.9);
        c += mix(uL, vec3(1.0, 0.7, 0.85), 0.4) * 0.12 * exp(-fr / (lr * 0.35));
      }
    }
    vec2 fc = floor(p / 40.0); float fh = hash(fc + 3.0);
    if (fh > 0.9 && uFx > 0.5) { vec2 o = hash2(fc) * 40.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 8.0;
      c += mix(uSp, vec3(1.0), 0.4) * 0.6 * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * smoothstep(3.0, 0.0, length(p - fc * 40.0 - o)); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    /* Kristall: Kristallgruppen an den Seiten, funkelnde Splitter */
    c = mix(vec3(0.025, 0.02, 0.07), vec3(0.07, 0.04, 0.16), v);
    c += uSp * 0.07 * fbm(vec2(x * asp * 1.5, v * 2.0 + t * 0.03));
    /* 6.5.0: Kristalle an den R\xE4ndern, nicht mitten in der Notenbahn (Pr\xFCfer: flache Splitter in der B\xFChne) */
    c = crystals(p, c, vec2(-uRes.x * 0.04, uKeyTop * 0.62), uRes.x * 0.22, 11.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 1.04, uKeyTop * 0.55), uRes.x * 0.2, 5.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 0.5, -uKeyTop * 0.02), uRes.x * 0.12, 2.0, 0.7, uSp);
    for (int k = 0; k < 0; k++) {
      float fk = float(k), side = k < 4 ? 0.0 : (k < 8 ? 1.0 : 0.5);
      vec2 base = side < 0.25 ? vec2(-0.02 * uRes.x, uKeyTop * (0.38 + 0.07 * fk)) : (side > 0.75 ? vec2(uRes.x * 1.02, uKeyTop * (0.3 + 0.08 * (fk - 4.0))) : vec2(uRes.x * 0.5, -0.02 * uKeyTop));
      float ang = side < 0.25 ? -1.15 + 0.32 * fk : (side > 0.75 ? 1.15 - 0.32 * (fk - 4.0) : 3.14159);
      float len = uRes.x * (0.16 + 0.07 * hash(vec2(fk, 2.0))), wid = len * 0.16;
      vec4 s = shard(p, base, ang, len, wid);
      if (s.x < 0.0) {
        vec3 cc = mix(uSp * 0.30, mix(uSp, vec3(1.0), 0.4) * 0.45, s.z) * s.y;
        cc += mix(uSp, vec3(1.0), 0.5) * 0.25 * smoothstep(-2.5, 0.0, s.x);
        c = mix(c, cc, 0.9);
      } else c += uSp * 0.12 * exp(-s.x / 14.0);
    }
    vec2 fc = floor(p / 52.0); float fh = hash(fc + 9.0);   /* Runde 53 (Pr\xFCfer 53: Video 62 %, \u201Edie App zerfasert in Kleinteile\u201C; eigene Z\xE4hlung kleiner heller Einzelflecken \xFCber der Linie): statt vieler 1,6 pt kleiner Sternpunkte wenige gro\xDFe, weiche Lichtpunkte in der Tiefe */
    if (fh > 0.8) { vec2 o = (0.2 + 0.6 * hash2(fc)) * 52.0; float dd = length(p - fc * 52.0 - o), rb = 3.5 + 3.0 * fract(fh * 17.0);
      float tw = 0.6 + 0.4 * sin(t * (0.4 + fh * 0.5) + fh * 60.0); c += mix(uSp, vec3(1.0), 0.35) * 0.16 * tw * exp(-dd * dd / (rb * rb)); }
  }
  if (uArtMix > 0.005 && uArtMix <= 0.995) c = mix(c, artLive(p, artC(p) * artK), uArtMix);   /* Bild blendet weich ein */
  /* Runde 15 (Pr\xFCfer r20: Mond flach, Helligkeit 170 bis 196; Referenz Thema 6: hell mit Lichthof): die Mondscheibe des Bildes wird nicht mit abgedunkelt */
  float moonK = (uScene > 0.5 && uScene < 1.5) ? max(smoothstep(1.0, 0.97, moonR(p)), 0.6 * smoothstep(1.5, 1.0, moonR(p))) * uArtMix : 0.0;   /* Runde 42: Scheibe und Hof nach der Lage, nicht nach der Helligkeit, sonst dunkelten die blauen Meere fleckig ab */ vec3 moonC = c;
  /* Licht \xFCber der Trefferlinie: lebt mit der Musik (laut heller, Pausen ruhiger) */
  { bool gl = uScene > 1.5 && uScene < 2.5; c += uUi * (0.06 + 0.10 * uEnergy) * (gl ? 0.8 : 1.0) * exp(-(1.0 - v) * (gl ? 40.0 : 9.0)); }   /* Runde 22 (Pr\xFCfer r28: 8 pt \xFCber der Linie R 53, Referenz 67 bis 85; 20 pt im Ziel): Saum direkt an der Linie heller, oben gleich */   /* Runde 20: in Glut nur noch ein schmaler Saum (vorher etwa 50 pt hoch, brauner Dunst \xFCber die ganze Breite) */
  /* die Szene bleibt dunkel (h\xF6chstens 40 %), nur der Mond darf heller sein */
  float dkA = (uScene > 1.5 && uScene < 2.5) ? 0.8 : (uScene > 0.5 && uScene < 1.5 ? 0.7 : 0.42);   /* Mondnacht: Himmel und Berge sichtbar (Spezifikation) */   /* Glut ist auf dem Referenzbild oben kaum dunkler */
  dkA = mix(dkA, uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.6 : 0.8), uArtMix);   /* Runde 24 (Pr\xFCfer r30; eigene Messung im gleichen Ausschnitt \xFCber der Linie: Kristall Median 29,8 gegen Referenz Thema 5 33,2): Kristall oben etwas heller */   /* Runde 16 (Pr\xFCfer r21: Teich #222636 statt #151520, Kristall #221744 statt #191732): beide B\xFChnen oben dunkler */   /* gemaltes Bild: oben nur leicht dunkler (Runde 6: etwas heller, Referenz B\xFChnenmitte etwa 27 von 255) */
  /* Runde 51 (Pr\xFCfer 50: Teich-Wasser im mittleren B\xFChnendrittel L 17 bis 21, Referenz Thema 4 29): dort etwa zwei F\xFCnftel heller, oben und an der Linie wie bisher */
  c *= (dkA + (1.0 - dkA) * exp(-(1.0 - v) * 3.5)) * ((uScene > 2.5 && uScene < 3.5) ? mix(1.0, (0.74 + 0.16 * smoothstep(0.1, 0.35, dot(c, vec3(0.3, 0.59, 0.11)))) * (1.0 + 0.42 * smoothstep(0.4, 0.54, v) * (1.0 - smoothstep(0.74, 0.88, v))), uArtMix) : 1.0) * ((uScene > 0.5 && uScene < 1.5) ? mix(1.0, 0.76, uArtMix) : 1.0);   /* Runde 20 (eigene Messung: Mondnacht-Grund Helligkeit 43, Referenz Thema 6 und 7: 29 bis 35): Mondnacht ein Viertel dunkler (Runde 24, Pr\xFCfer r30, eigene Messung: Teich obere Viertel 62 gegen Referenz Thema 4 68: helle Bl\xE4tter und Wasserfl\xE4chen im Teich etwas heller, der dunkle Grund bleibt), der Mond bleibt */   /* Runde 17 (Pr\xFCfer r23, Referenz Thema 4: Teich unten #1A1927 statt #2B333E, oben #12121C statt #1C2031): ganze Teichb\xFChne gut ein Drittel dunkler */   /* RESONANCE: oben dunkel wie auf den Bildern, Licht sammelt sich an der Linie */
  float lim = mix(0.5, 0.82, uArtMix);   /* der Mond darf auf dem Bild hell bleiben */
  c = mix(c, moonC * 1.06, moonK); lim = mix(lim, 0.96, moonK);
  float mx = max(c.r, max(c.g, c.b)); if (mx > lim) c *= lim / mx;   /* begrenzen, ohne die Farbe auszubleichen */
  /* Runde 21 (Pr\xFCfer r27, Referenz Thema 4: Seerosen #D3A1C3 mit Spitzen 234, App #A8A2B0 mit 180, grau und ohne Hof): Seerosen erst nach dem Abdunkeln und \xFCber der Grenze, satt rosa mit hellem Kern und 6 bis 10 pt Schein */
  if (uScene > 2.5 && uScene < 3.5 && uArtMix > 0.005) { vec3 a0 = artC(p), ab = texture2D(uArt, artUV(p), 4.5).rgb; float lk = lotus(a0), lb = lotus(ab), pul = 0.88 + 0.12 * sin(uTime * 0.9 + p.x * 0.01), lm = max(a0.r, max(a0.g, a0.b));
    c = mix(c, min(a0 * vec3(1.0, 0.72, 0.84) * (0.86 + 0.12 * pul), vec3(0.94)), lk * 0.85 * uArtMix);   /* Runde 22 (Pr\xFCfer r28: Seerosen jetzt flache Bonbon-Silhouetten #F19FE3 ohne Blattzeichnung, Referenz #99679A schattiert): Farbe aus dem Bild selbst, nur rosa get\xF6nt, die Bl\xE4tter bleiben gezeichnet */
    c += vec3(0.5, 0.15, 0.36) * lb * lb * 0.3 * uArtMix * pul; }
  /* Runde 23 (Pr\xFCfer r29, Referenz Thema 7: Mondnacht zu karg, im Bild glitzert der See unter dem Mond, Dunst liegt \xFCber dem Wasser; Teich ohne Glanzlichter, Wasser und Bl\xE4tter matt): Mondbahn und Dunst, im Teich Glitzern und stille Ringe abseits der Linie */
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 0.5 && uScene < 1.5) { vec2 uv = artUV(p); float lk = smoothstep(0.64, 0.7, uv.y) * (1.0 - smoothstep(0.92, 0.99, uv.y)), hw = 0.035 + 0.06 * clamp((uv.y - 0.66) / 0.3, 0.0, 1.0), cx = exp(-pow((uv.x - 0.745) / hw, 2.0));
    vec2 gp = vec2(uv.x * 150.0, uv.y * 110.0), gi = floor(gp), gf = fract(gp) - 0.5; float gh = hash(gi + 17.0); float gl = smoothstep(0.34, 0.05, length((gf - (vec2(hash(gi + 3.0), hash(gi + 9.0)) - 0.5) * 0.4) * vec2(1.0, 1.5))) * step(0.9, gh) * pow(max(0.0, sin(t * (1.0 + gh * 2.2) + gh * 70.0)), 2.0) * 1.6;   /* Runde 53 (Pr\xFCfer 53: \u201Edie App zerfasert in Kleinteile\u201C): halb so viele Funkel in der Mondbahn, die S\xE4ule bleibt */   /* Runde 30 (Pr\xFCfer r35: Mondbahn aus waagerechten Strichreihen, wirkt gerastert; Referenz Thema 7: senkrechte schimmernde Lichts\xE4ule mit feinen Funkeln): kleine runde Funkel statt Striche, dazu eine weiche senkrechte S\xE4ule mit Schlieren */   /* Runde 26 (Pr\xFCfer r32: Mondbahn aus harten waagerechten Strichen wirkt unruhig): k\xFCrzere, weichere Glanzpunkte, ruhiger */
    c += vec3(0.78, 0.84, 1.0) * lk * uArtMix * (0.5 * gl * cx + 0.12 * cx * (0.7 + 0.3 * noise(vec2(uv.x * 34.0, uv.y * 6.0 - t * 0.2))));
    float hz = smoothstep(0.58, 0.66, uv.y) * (1.0 - smoothstep(0.7, 0.8, uv.y)) * smoothstep(0.45, 0.7, fbm(vec2(uv.x * 4.0 - t * 0.025, uv.y * 14.0)));
    c += vec3(0.1, 0.1, 0.19) * hz * uArtMix; }
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5 && uScene < 3.5) {
    vec2 wc = floor(vec2(p.x / 26.0, p.y / 9.0)); float wh = hash(wc + 41.0);
    if (wh > 0.9 && v > 0.18 && v < 0.9) { vec2 o = vec2(6.0 + hash(wc + 3.0) * 14.0, 4.5); vec2 q = p - vec2(wc.x * 26.0, wc.y * 9.0) - o;
      float tw = max(0.0, sin(t * (1.1 + wh * 2.0) + wh * 80.0)); c += mix(uSp, vec3(1.0), 0.55) * 0.45 * tw * uArtMix * smoothstep(1.2, 0.0, abs(q.y)) * smoothstep(5.0, 1.0, abs(q.x)); }
    vec2 rc = floor(p / 120.0); float rh = hash(rc + 57.0), ph = fract(t / 4.5 + rh * 7.0);
    if (rh > 0.55 && v > 0.15 && v < 0.85) { vec2 o = (0.3 + 0.4 * hash2(rc + 9.0)) * 120.0; vec2 q = p - rc * 120.0 - o; q.y *= 2.6;
      float rr = 6.0 + ph * 34.0; c += mix(uSp, vec3(0.8, 1.0, 0.9), 0.4) * 0.16 * (1.0 - ph) * exp(-pow((length(q) - rr) / 1.6, 2.0)) * uArtMix; }
  }
  /* Runde 22 (Pr\xFCfer r27: Lichtpunkte im B\xFChnenbild Kristall 0,2 % gegen Referenz Thema 5 1,2 %, Teich 0,8 % gegen 1,5 %): Glanzsterne auf den hellen Kristallen des Bildes und mehr Gl\xFChw\xFCrmchen \xFCber dem Wasser, erst nach dem Abdunkeln */
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5) {
    bool kr = uScene > 3.5; float cs = kr ? 18.0 : 30.0; vec2 gc = floor(p / cs); float gh = hash(gc + (kr ? 21.0 : 13.0));
    if (gh > (kr ? 0.8 : 0.9)) {   /* Runde 53 (Pr\xFCfer 53: \u201Edie App zerfasert in Kleinteile\u201C): halb so viele Glanzsterne und Gl\xFChw\xFCrmchen */
      vec2 o = (0.3 + 0.4 * hash2(gc + 2.0)) * cs + (kr ? vec2(0.0) : vec2(sin(t * 0.6 + gh * 30.0), cos(t * 0.45 + gh * 11.0)) * 3.0);
      vec2 q = p - gc * cs - o; float dd = length(q), tw = max(0.0, sin(t * (0.8 + gh * 1.7) + gh * 70.0));
      if (kr) { vec3 a1 = artC(gc * cs + o); float on2 = smoothstep(0.36, 0.6, max(a1.r, max(a1.g, a1.b))); vec2 aq = abs(q);
        c += mix(uSp, vec3(1.0), 0.7) * 0.9 * tw * on2 * uArtMix * (smoothstep(1.5, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(aq.x, aq.y)) * smoothstep(5.0, 0.0, max(aq.x, aq.y))); }
      else c += mix(vec3(0.75, 1.0, 0.6), uSp, 0.3) * (0.35 + 0.65 * tw) * uArtMix * (0.5 * exp(-dd * dd / 7.0) + 0.3 * exp(-dd / 4.5) * (1.0 - smoothstep(5.0, 8.0, dd))) * smoothstep(0.08, 0.2, v) * (1.0 - smoothstep(0.86, 0.95, v));
    }
  }
  if (uScene > 1.5 && uScene < 2.5) c *= 1.0 - 0.48 * (1.0 - smoothstep(128.0, 215.0, p.y));   /* Runde 32 (Pr\xFCfer r38: Glut obere 50 pt der B\xFChne L 16,9, Referenz Thema 3 9,4): oberste 80 pt etwa halb so hell */
  /* Runde 31 (eigener Vergleich mit Referenz Thema 3 bis 7 nach Pr\xFCfer r36 \u201EB\xFChnen ohne feine Details\u201C): feine Lichts\xE4ulen, d\xFCnne senkrechte Lichtstriche mit weichem Hof und unterschiedlicher L\xE4nge sinken langsam hinter den Noten (keine Regentropfen: an beiden Enden weich), einzelne in der Handfarbe, in Mondnacht und Kristall deutlich, in Glut und Teich leise */
  if (uFx > 0.5) {
    float rk = uScene < 0.5 ? 0.05 : (uScene < 1.5 ? 0.2 : (uScene < 2.5 ? 0.12 : (uScene < 3.5 ? 0.11 : 0.28)));   /* Runde 55 (Ruhe): feine Lichts\xE4ulen in Mondnacht 0,2 statt 0,3 und Teich 0,11 statt 0,16 */
    vec3 rc0 = (uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.42, 0.18) : mix(uSp, vec3(0.62, 0.45, 1.0), 0.65), rs = vec3(0.0);
    float cw = max(7.0, (uKw > 1.0 ? uKw : uRes.x / 26.0) * 0.5);
    for (int k = 0; k < 2; k++) {
      float fk = float(k), off = fk * cw * 0.5, ci = floor((p.x + off) / cw), h = hash(vec2(ci, 31.0 + fk * 7.0));
      if (h > 0.55) {
        float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw - off, dx = abs(p.x - xc);
        float L = 70.0 + 170.0 * hash(vec2(ci, 9.0 + fk)), sp = 12.0 + 22.0 * hash(vec2(ci, 13.0 + fk)), per = uKeyTop + L + 80.0 + 260.0 * hash(vec2(ci, 17.0 + fk)), hc = hash(vec2(ci, 29.0 + fk));
        float dy = mod(t * sp + h * 997.0, per) - p.y;
        float a = smoothstep(0.0, L * 0.25, dy) * (1.0 - smoothstep(L * 0.45, L, dy)) * (0.55 + 0.45 * hash(vec2(ci, 23.0 + fk)));
        vec3 bc = hc > 0.72 ? mix(xc < uRes.x * 0.5 ? uL : uR, rc0, 0.35) : rc0;
        rs += bc * a * (exp(-dx * dx / 0.5) * 0.7 + 0.42 * exp(-dx * dx / 7.0));
      }
    }
    c += rs * rk * smoothstep(0.04, 0.22, v) * (1.0 - smoothstep(0.88, 1.0, v));
  }
  /* Runde 50 (Pr\xFCfer r55 und Runde 49: Mondnacht 120 bis 40 pt \xFCber der Linie satt-hell etwa 9 bis 18 % gegen Referenz Thema 7 30 %; in Thema 6 und 7 steigen \xFCber den Notengruppen weiche, gebogene Lichtschwaden in Notenfarbe auf, au\xDFen ins Violett): je klingender Taste Schwaden, die neben der Note ansetzen, nach au\xDFen schwingen und oben verwehen; an den Au\xDFenseiten einer Notengruppe zwei Str\xE4nge, zur Nachbarnote hin nur ein leiser; im B\xFChnenbild hinter den Noten, erst ab etwa 12 pt \xFCber der Linie, damit Anschlagstern und wartende Noten unber\xFChrt bleiben */
  if (uSw > 0.5 && uScene > 0.5 && uScene < 1.5) { float hh = uKeyTop - p.y;   /* Runde 50: Schwaden nur auf h\xF6chster Effektstufe (sinkt von selbst, wenn das Handy unter 50 Bildern pro Sekunde bleibt) */
    if (hh > 8.0 && hh < 175.0) { float W = 0.0, Hz = 0.0; vec3 C = vec3(0.0);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break;
        if (abs(p.x - uAct[j].x) > 40.0 + hh * 0.8) continue;   /* Runde 50: weit entfernte Noten \xFCberspringen, spart Rechenzeit */
        float z = clamp(uAct[j].z * 1.45, 0.0, 1.0), kwj = uAct[j].y / 1.2, sd = fract(uAct[j].x * 0.0137);
        float env = smoothstep(10.0, 38.0, hh) * (1.0 - smoothstep(85.0, 170.0, hh));
        for (int k = 0; k < 2; k++) { float sg = k == 0 ? -1.0 : 1.0, nbF = 0.0;
          for (int i = 0; i < 16; i++) { if (i >= uActN) break; float dn = (uAct[i].x - uAct[j].x) * sg; if (i != j && dn > 1.0 && dn < 130.0) nbF = 1.0; }   /* Runde 51: Abstand 130 statt 80 pt, sonst kreuzten sich die Schwaden zweier Noten rund 100 pt auseinander zum Netz; zur Nachbarnote hin nur ein leiser Schwaden, sonst kreuzen sie sich zum Gitter */
          for (int m = 0; m < 2; m++) { float fm = float(m); if (m == 1 && nbF > 0.5) break; float ph = sd * 6.2832 + sg * 1.9 + fm * 2.4;
            float xc = uAct[j].x + sg * (kwj * 0.42 + fm * (5.0 + hh * 0.05) + hh * (0.16 + 0.08 * sin(ph)) + hh * hh * 0.0012) + 5.0 * sin(hh * 0.045 - t * 0.7 + ph) + 2.5 * sin(hh * 0.11 + t * 1.1 + ph * 2.0);
            float wd = 2.3 + hh * 0.03 - 0.6 * fm, tw = 0.5 + 0.5 * sin(hh * 0.06 - t * 1.2 + ph * 3.0), dq = (p.x - xc) / wd;
            float r = exp(-dq * dq) * (0.35 + 0.65 * tw) * env * z * (nbF > 0.5 ? 0.3 : 1.0 - 0.35 * fm), hz = exp(-dq * dq * 0.12) * env * z * (nbF > 0.5 ? 0.3 : 1.0);
            vec3 cc = mix(mix(uActCol[j], vec3(0.7, 0.56, 0.24), 0.7 * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b)), vec3(0.42, 0.5, 1.0), smoothstep(12.0, 42.0, hh) * (0.85 + 0.15 * fm));   /* Runde 51 (Pr\xFCfer 50: Mondnacht links 10/20 pt Zeilenmedian 123 bis 179 / 79 bis 164, Referenz Thema 6 und 7 101 bis 125 / 67 bis 97, lachsrosa Schleier \xFCber der linken B\xFChnenh\xE4lfte): Schwaden nur am Fu\xDF in Notenfarbe, ab etwa 15 pt k\xFChles Violettblau, d\xFCnner und durchscheinender */
            W += r; Hz += hz; C += cc * (r + 0.15 * hz); } } }
      if (W + Hz > 0.001) { vec3 sc = C / max(0.001, W + 0.15 * Hz); c = mix(c, min(sc * 1.05, vec3(1.0)), clamp(W * 0.55, 0.0, 0.48)) + vec3(0.5, 0.56, 1.0) * clamp(Hz, 0.0, 1.0) * 0.04; } } }   /* Runde 55 (Ruhe, eigene Sichtpr\xFCfung: in Mondnacht machen die Schwaden die meiste Unruhe): Schwaden gut ein F\xFCnftel durchscheinender (0,55 und h\xF6chstens 0,48 statt 0,7 und 0,6), Farbe bleibt */
  /* Runde 51 (Pr\xFCfer 50: unteres B\xFChnendrittel Median L Mondnacht 34 bis 52 gegen Referenz Thema 6 und 7 59 bis 64, Kristall 24 bis 36 gegen Thema 5 41; satt-helle Pixel 120 bis 40 pt Mondnacht 12,2 gegen 22 bis 30 %, Kristall 12,8 gegen 19,2 %): ruhige, gebogene, durchscheinende Lichtb\xE4nder etwa 20 bis 100 pt \xFCber der Linie, \xFCber klingenden Tasten kr\xE4ftiger; kein Gitter, nur drei weiche B\xF6gen \xFCber die ganze Breite */
  if ((uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float hh = uKeyTop - p.y;
    if (hh > 1.5 && hh < 150.0) { bool mn = uScene < 1.5; float act = 0.0, wm = 0.0;
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 75.0, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0); act += exp(-dx * dx) * zj; wm += exp(-dx * dx * 2.25) * zj * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b); }
      act = clamp(act, 0.0, 1.0); wm = clamp(wm, 0.0, 1.0); float B = 0.0;
      if (mn) c += vec3(0.18, 0.32, 1.0) * 0.68 * smoothstep(1.5, 6.0, hh) * exp(-max(0.0, hh - 6.0) / 45.0) * (1.0 - smoothstep(42.0, 64.0, hh)) * (0.72 + 0.28 * sin(p.x * 0.017 + t * 0.25 + 1.3 * sin(p.x * 0.0061 - t * 0.11))) * (0.6 + 0.4 * act) * (1.0 - wm);   /* Runde 52 (Pr\xFCfer 51: Mondnacht satt-hell 3 bis 40 pt 26,8 gegen Referenz Thema 6 und 7 42,5 bis 43,5 %; eigene Messung nach H\xF6hen: bei 10 bis 40 pt 6 bis 29 gegen 28 bis 52 %, vor allem in der Mitte und rechts): sattes, tiefes Blaulavendel dicht \xFCber der Linie bis etwa 40 pt, hell im Blaukanal, aber dunkel im Gesamtwert; \xFCber orangen Noten fast aus, dort bleibt der goldene Hof */
      for (int k = 0; k < 3; k++) { if (!mn) break; float fk = float(k);   /* Runde 57: die Wellenb\xE4nder gibt es nur noch in Mondnacht */
        float yc = 36.0 + fk * 24.0 + (8.0 + 3.0 * fk) * sin(p.x * (0.0105 + fk * 0.0035) + t * (0.16 + 0.05 * fk) + fk * 2.1) + 4.0 * sin(p.x * 0.026 - t * 0.23 + fk * 4.0);
        float dq = (hh - yc) / ((4.5 + 2.0 * fk) * (mn ? 0.9 : 0.8));
        B += exp(-dq * dq) * (0.5 + 0.5 * sin(p.x * (0.009 - fk * 0.002) + t * 0.27 + fk * 1.7)) * (1.0 - 0.22 * fk); }
      float env = smoothstep(4.0, 26.0, hh) * (1.0 - smoothstep(70.0, 140.0, hh));
      vec3 vc = mn ? vec3(0.4, 0.5, 1.0) : vec3(0.62, 0.3, 1.0);
      if (mn) c += vc * (B * 0.62 * (0.12 + 0.88 * act) + env * 0.02 * (0.5 + 0.5 * act));   /* Runde 55 (Koordinator, Pr\xFCfer r61 Ruhe: B\xFChne durch Wellenb\xE4nder unruhiger als das Video mit wenigen klaren Lichtern): Mondnacht-B\xE4nder fern klingender T\xF6ne auf 12 % statt 30 %, \xFCber den T\xF6nen wie bisher */
      else { float ak = 0.0; vec3 kc = vec3(0.0);   /* Runde 55 (Pr\xFCfer r61 A6: violette Wellenb\xE4nder 36 bis 100 pt \xFCber die ganze Breite, auch fern klingender T\xF6ne; Ref 5 hat Licht nur an Noten und Linie; Vorschlag Bogen nur \xFCber klingenden T\xF6nen, dazwischen weich auslaufen; satt-hell 120 bis 40 pt soll nicht unter etwa 12 % fallen): die B\xF6gen nur noch \xFCber klingenden T\xF6nen (Glocke etwa 40 pt), zwischen nahen T\xF6nen laufen sie als Bogen von Ton zu Ton weiter, fern davon aus; dazu \xFCber jedem klingenden Ton eine weiche senkrechte Lichts\xE4ule in Notenfarbe mit Violett, 8 bis etwa 130 pt hoch */
        for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dxj = p.x - uAct[j].x, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0), cw = 6.0 + hh * 0.035; ak += exp(-dxj * dxj / 2500.0) * zj; kc += mix(uActCol[j], vec3(0.62, 0.3, 1.0), 0.35) * exp(-dxj * dxj / (cw * cw)) * zj * (0.8 + 0.2 * sin(hh * 0.07 - t * 1.6 + uAct[j].x)); }
        ak = clamp(ak, 0.0, 1.0); float cv = smoothstep(8.0, 30.0, hh) * (1.0 - smoothstep(40.0, 125.0, hh));   /* Runde 58 (Koordinator nach Pr\xFCfer 57 A4: Kristall satt-hell 120 bis 40 pt 20,0 gegen Referenz Thema 5 12,4 %, 0 bis 40 pt 25,3 gegen 14,4 %; die S\xE4ulen d\xFCrfen bleiben, nur schmaler oder leiser zur H\xF6he hin): S\xE4ule schmaler (Breite 6 + 0,035 je pt H\xF6he statt 7 + 0,06) und ab etwa 40 pt \xFCber der Linie nach oben auslaufend, St\xE4rke 1,0 auf 0,85 */
        c += kc * cv * 0.85 * uFx; } } }   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A1: violette Querb\xE4nder laufen 35 bis 65 pt \xFCber der Linie quer durchs Bild, in kristall_5 von 40 bis 340 pt, gut 50 pt \xFCber die \xE4u\xDFeren klingenden T\xF6ne hinaus; satt-hell 120 bis 40 pt 20,2 gegen Referenz Thema 5 12,4 %; Ziel kein waagrechtes Band au\xDFerhalb etwa 20 pt um klingende T\xF6ne, Licht nur als senkrechte weiche S\xE4ulen): die Wellenb\xE4nder und ihr satter Kern sind in Kristall ganz weg, es bleibt nur die weiche Lichts\xE4ule \xFCber jedem klingenden Ton, daf\xFCr etwas kr\xE4ftiger (0,75 auf 1,0), damit 120 bis 40 pt satt-hell nahe der Referenz bleibt */   /* Runde 55: S\xE4ule etwa 14 bis 30 pt breit, damit sie neben der gehaltenen Note als Lichthof sichtbar ist, Bogenglocke 50 pt */   /* Runde 54 (Pr\xFCfer r60 A6: Kristall 120 bis 40 pt satt-hell 7,8 gegen Referenz Thema 5 12,3 %, Vorschlag violette B\xE4nder satter): der satte Bogenkern auch zwischen den T\xF6nen (ein Drittel), \xFCber klingenden T\xF6nen wie bisher; die B\xF6gen liegen 36 bis etwa 100 pt \xFCber der Linie, die obere B\xFChne bleibt unver\xE4ndert */   /* Runde 53 (Pr\xFCfer r59: Kristall-Mitte flach, 120 bis 40 pt satt-hell 7,5 gegen Referenz Thema 5 12,3 %; Ebenenpr\xFCfung: die violetten B\xF6gen erreichen nie Helligkeit 200): \xFCber klingenden T\xF6nen werden die B\xF6gen im Kern satt hell violett, zwischen den T\xF6nen bleibt es wie bisher; Kosten: eine Multiplikation je Bildpunkt, ab Effektstufe 2 */
  /* Runde 52 (Pr\xFCfer r58 Video: es fehlt warme Tiefe statt dunkler Fl\xE4che; Video B\xFChnenmittel L 68 bis 96, Referenzbilder im selben Ausschnitt nur 26 bis 74, also nur so weit, wie die Referenz tr\xE4gt): im unteren B\xFChnendrittel \xFCber der Linie unscharfe Lichtflecken wie fernes Licht hinter den Noten, links in der Farbe der linken Hand, rechts der rechten, einzelne in der Sonderfarbe; eine Ebene gro\xDFer, weicher Flecken (keine Kleinteile), treibt langsam, \xFCber klingenden Tasten etwas heller.
     Kosten: ab Effektstufe 2, nur im Streifen \xFCber der Linie (unteres gutes Drittel der B\xFChne), je Bildpunkt eine Zellen-Abfrage und eine Schleife \xFCber die klingenden T\xF6ne; der weiche Dunst (fbm, vier Rauschstufen) nur auf Stufe 3 */
  if (uFx > 0.5) { float hh = uKeyTop - p.y, zt = uKeyTop * 0.36;
    if (hh > 3.0 && hh < zt) {
      float env = smoothstep(3.0, 16.0, hh) * (1.0 - smoothstep(zt * 0.5, zt, hh)), act = 0.0, xs = smoothstep(0.32, 0.68, x);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 60.0; act += exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.0); }
      act = clamp(act, 0.0, 1.0);
      bool glB = uScene > 1.5 && uScene < 2.5, mnB = uScene > 0.5 && uScene < 1.5, thB = uScene > 2.5 && uScene < 3.5;
      vec3 hand = mix(uL, uR, xs), bk = vec3(0.0);
      for (int k = 0; k < 1; k++) { float fk = float(k), cs = 46.0, rmax = 15.0;   /* Runde 52 (Pr\xFCfer r58: Unruhe durch viele Kleinteile): nur eine gro\xDFe, weiche Ebene, keine kleinen Punkte */
        vec2 q0 = vec2(p.x + t * (k == 0 ? 1.6 : 3.0) + fk * 13.0, hh + fk * 9.0 - t * (k == 0 ? 0.8 : 1.5)), ci = floor(q0 / cs); float h = hash(ci + 71.0 + fk * 19.0);
        if (h > (k == 0 ? 0.42 : 0.55)) { float r = rmax * (0.55 + 0.45 * hash(ci + 5.0 + fk)); vec2 o = vec2(r + 1.0) + hash2(ci + 3.0 + fk) * (cs - 2.0 * r - 2.0); float dd = length(q0 - ci * cs - o);
          float disc = thB ? smoothstep(r * 1.15, r * 0.15, dd) * 0.95 : smoothstep(r, r - (k == 0 ? 5.5 : 2.6), dd) * (0.72 + 0.28 * smoothstep(r * 0.4, r * 0.92, dd));   /* Rand etwas heller, wie unscharfes Licht */   /* Runde 55 (Ruhe): im Teich ganz weiche Lichtflecken ohne Rand, etwa gleich viel Licht, aber keine scharf umrissenen Scheiben */
          float hc = hash(ci + 13.0 + fk), tw = 0.72 + 0.28 * sin(t * (0.5 + hc) + h * 40.0);
          vec3 bc = hc < 0.72 ? hand : uSp; if (glB) bc = mix(bc, vec3(1.0, 0.55, 0.2), 0.45);   /* Glut: warmes Orange statt Rosa */
          bk += bc * disc * tw * (k == 0 ? 0.17 : 0.27);
          } }
      float gB = glB ? 0.55 : (mnB ? 0.0 : (thB ? 2.0 : 0.3));   /* St\xE4rke je Thema nach Referenz im selben Ausschnitt (unteres Drittel Median Thema 3/4/5/6-7: 22/34/41/60-64); Mondnacht ohne, dort lag der Median schon \xFCber der Referenz (71 bis 79 gegen 60 bis 64) und B\xE4nder und Schwaden tragen die Tiefe; Kristall leise, sonst nahm das Mischlicht den satten violetten B\xE4ndern 40 bis 120 pt \xFCber der Linie die S\xE4ttigung (satt-hell 9,4 auf 6 bis 7 %) */
      float lm0 = max(c.r, max(c.g, c.b)), dkB = glB ? 0.35 : 0.0;   /* Glut: der flache dunkle Grund im unteren Drittel war heller als die Referenz (Median 28 gegen Thema 3 22), dort wird er etwas tiefer, damit die Lichtflecken Tiefe geben, ohne das B\xFChnenmittel zu heben */
      c *= 1.0 - dkB * env * (1.0 - smoothstep(0.12, 0.35, lm0));   /* nach dem hellsten Kanal, damit satte violette B\xE4nder (hell im Blau, dunkel im Mittel) nicht mit abgedunkelt werden */
      c += bk * gB * env * (0.6 + 0.6 * act);
      if (uSw > 0.5) { float hz = fbm(vec2(p.x * 0.011 - t * 0.035, hh * 0.03 + t * 0.012)), e2 = smoothstep(2.0, 14.0, hh) * (1.0 - smoothstep(zt * 0.35, zt * 0.9, hh));
        vec3 hzc = glB ? vec3(0.62, 0.2, 0.08) : mix(hand, uSp, 0.3) * 0.55;
        c += hzc * smoothstep(0.38, 0.78, hz) * e2 * 0.09 * (0.5 + 0.7 * act) * (thB ? 0.8 : gB); } } }   /* Teich: der Dunst hob den Median im unteren Drittel \xFCber die Referenz (39 gegen Thema 4 34), dort tragen die Lichtflecken die Tiefe */
  return mix(c, gMoonC, gMoon);
}
void main(){
  vec2 p = vP; vec3 c;
  if (p.y < uKeyTop) {
    c = scene(p);
  } else if (p.y < uKeyBot) {
    c = uBed1;
  } else {
    /* gl\xE4nzender Boden unter der Klaviatur: die gespielten Farben spiegeln sich weich und zeitversetzt */
    float d = p.y - uKeyBot, v = d / max(1.0, uRes.y - uKeyBot);
    /* 6.5.0 nach Referenz: warme, gl\xE4nzende Spiegelzone (#633C32 \xFCber #352626 nach #1E1517), die Tasten spiegeln sich darin */
    float kd = d / max(1.0, uKeyBot - uKeyTop);
    /* Pr\xFCfer Runde 1: dunkler und weicher, #5B3B2F (3 pt) > #3E2B25 (15 pt) > #2A1E1A (30 pt) > #1E1517 (50 pt) > #190E13 */
    c = mix(vec3(0.357, 0.231, 0.184), vec3(0.243, 0.169, 0.145), smoothstep(0.045, 0.23, kd));
    c = mix(c, vec3(0.165, 0.118, 0.102), smoothstep(0.23, 0.45, kd));
    c = mix(c, vec3(0.118, 0.082, 0.09), smoothstep(0.45, 0.76, kd));
    c = mix(c, vec3(0.098, 0.055, 0.075), smoothstep(0.76, 1.1, kd));
    c *= (uScene > 1.5 && uScene < 2.5) ? vec3(0.3, 0.13, 0.12) : (uScene > 3.5 ? vec3(0.3) : (uScene > 0.5 && uScene < 1.5 ? vec3(0.08) : vec3(0.1)));   /* Runde 38: Grund dunkler, daf\xFCr spiegelt jede Taste als Streifen (Referenz Thema 3, 5 und 7) */   /* Runde 37 (Pr\xFCfer r43, 4 bis 26 pt unter Bodenbeginn: App L 20 bis 22; Referenz Thema 3 29,5 #3B1312, Thema 4 29,7, Thema 5 42,6, Thema 7 18,2): Boden je Thema heller, Mondnacht bleibt dunkel */   /* Runde 36 (Pr\xFCfer r42: unter der Stirnfl\xE4che Referenz L 17 bis 28, App 37 bis 39) */   /* Runde 35 (Pr\xFCfer r41, Bilder ohne H\xE4nde, 2 bis 18 pt unter der Tastenunterkante: Glut L 55 #493028 braun, \xFCbrige 45 bis 47; Referenz Thema 3 L 30 #3B110F, Thema 4 bis 7 24 bis 36): Glut dunkelrot, \xFCbrige ein Drittel dunkler */   /* Runde 34 (Pr\xFCfer r40: Spiegelzone milchig, Referenz Thema 3 die ersten 16 pt L 30 #381313): Boden etwa halb so hell */
    c = mix(c, vec3(0.6, 0.41, 0.35), exp(-d / 2.0) * 0.6);   /* warmer Schatten direkt an der Vorderkante */
    if (uScene < 1.5 || uScene > 2.5) { float lm = dot(c, vec3(0.3, 0.5, 0.2)); vec3 tn = normalize(uBgBot + vec3(0.03)) * 1.73; c = mix(c, lm * tn, 0.7); }   /* andere Themen: Farbton aus dem B\xFChnengrund */
    /* Runde 6 (Pr\xFCfer und Video): nasser Boden spiegelt den unteren Teil des B\xFChnenbilds, gestaucht und wellig */
    if (uArtMix > 0.01 && uFx > 0.5) {
      float wob = (noise(vec2(p.y * 0.09, uTime * 0.7)) - 0.5) * (2.0 + d * 0.1);
      vec3 ref = artC(vec2(p.x + wob, uKeyTop - 3.0 - d * 2.0));
      ref = 0.5 * ref + 0.25 * artC(vec2(p.x + wob - 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0)) + 0.25 * artC(vec2(p.x + wob + 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0));   /* weich gezeichnet */
      c = mix(c, c * 0.45 + ref * ((uScene > 1.5 && uScene < 2.5) ? 0.1 : 0.15), exp(-d / 40.0) * 0.6 * uArtMix);   /* Runde 34 (Pr\xFCfer r40: die ersten 16 pt unter den Tasten milchig, Glut L 113 #A2604C, \xFCbrige 77 bis 91; Referenz Thema 3 L 30 #381313, Thema 4/6/7 10 bis 40; eigene Ebenen-Pr\xFCfung: ohne den B\xFChnengrund L 30): das gespiegelte B\xFChnenbild leiser, hell bleiben nur die Spiegelungen klingender Tasten und Noten */
    }
    /* Runde 11 (Pr\xFCfer r16, Referenzbilder 1 bis 7: der Boden spiegelt die Klaviatur): wei\xDFe Tasten als weiche helle Streifen mit Fugen,
       die schwarzen liegen hinten und erscheinen erst tiefer im Spiegelbild; l\xE4uft nach unten aus */
    if (uKw > 1.0 && uFx > 0.5) {
      float md = d / max(1.0, uKeyBot - uKeyTop);
      if (md < 1.2) {
        float wob2 = (noise(vec2(p.y * 0.08, uTime * 0.6)) - 0.5) * md * 3.0;
        float wr = (p.x + wob2 - uC4) / uKw, f = fract(wr), m = mod(floor(wr), 7.0);
        float seam = 1.0 - smoothstep(0.02, 0.13, min(f, 1.0 - f));   /* Runde 38: Fugen im Spiegel breiter, jede Taste ein eigener Streifen */
        float rb = (m < 1.5 || (m > 2.5 && m < 5.5)) ? smoothstep(0.68, 0.74, f) : 0.0;   /* C D F G A: schwarze Taste rechts */
        float lb = ((m > 0.5 && m < 2.5) || m > 3.5) ? 1.0 - smoothstep(0.26, 0.32, f) : 0.0;   /* D E G A H: schwarze Taste links */
        float bk = max(rb, lb) * smoothstep(0.36, 0.44, md);
        float fade = exp(-md * 2.6) * smoothstep(0.0, 0.04, md);
        c += ((uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.6, 0.5) : vec3(0.95, 0.88, 0.82)) * ((uScene > 1.5 && uScene < 2.5) ? 0.3 : (uScene > 3.5 ? 0.42 : (uScene > 0.5 && uScene < 1.5 ? 0.46 : (uScene > 2.5 ? 0.15 : 0.3)))) * (1.0 - seam * 0.92) * (0.15 + 0.7 * exp(-pow((f - 0.5) / 0.22, 2.0)))   /* Runde 46 (Pr\xFCfer r52: Boden ohne Glanz, P99 47 bis 92 gegen 100 bis 148, Spaltenstreuung Mondnacht 7 gegen 17): Tastenstreifen schmaler und heller bei gleichem Mittel, der Boden wirkt lackiert */   /* Runde 38 (Pr\xFCfer r44: Spaltenstreuung im Boden 2,6 bis 4,2, Referenz Thema 3, 5 und 7 12,5 bis 13,5, dort spiegelt jede Taste als Streifen): Tastenstreifen kr\xE4ftig, Grund daf\xFCr dunkler */ * (1.0 - bk) * fade;   /* Runde 35 (Ebenen-Pr\xFCfung: die B\xFChnengrund-Ebene macht die Spiegelzone L 47, ohne sie 18; Referenz Thema 3 L 30 #3B110F): Tastenstreifen im Spiegel leiser, in Glut am leisesten */   /* Runde 13 (Pr\xFCfer r18: Spiegelzone zeigt nur Tastenstreifen): halb so stark, die gespiegelten Noten und Lichter f\xFChren */
        c *= 1.0 - 0.45 * bk * fade;
      }
    }
    /* Runde 37 (Referenz Thema 3 und 5: der Boden hat Struktur, die Tastenfugen laufen im Spiegel als dunkle Linien weiter,
       Glut und Kristall liegen auf Fliesen mit hellen Fugen, Teich und Mondnacht auf Wasser mit feinen Lichtwellen, in Glut glimmen Funken) */
    vec3 amb = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
    if (uKw > 1.0 && uFx > 0.5) {
      bool wet = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
      float wob3 = wet ? (noise(vec2(p.y * 0.12, uTime * 0.5)) - 0.5) * min(d, 20.0) * 0.12 : 0.0;
      float f3 = fract((p.x + wob3 - uC4) / uKw);
      float gap = 1.0 - smoothstep(0.0, 0.06, min(f3, 1.0 - f3));
      c *= 1.0 - (wet ? 0.3 : 0.5) * gap * smoothstep(0.0, 2.5, d) * exp(-d / 60.0);
      if (!wet) {
        float tl = 0.0, td = 0.0;
        for (int t = 0; t < 3; t++) { float ty = t == 0 ? 8.0 : (t == 1 ? 18.0 : 31.0); float e = d - ty; tl += exp(-e * e * 1.8); td += exp(-(e - 1.4) * (e - 1.4) * 1.8); }
        c = c * (1.0 - 0.3 * td) + mix(vec3(0.55), amb, 0.55) * 0.055 * tl;
      } else {
        float rp = sin(d * 0.9 + (noise(vec2(p.x * 0.03, d * 0.15 + uTime * 0.2)) - 0.5) * 5.0 - uTime * 0.8);
        float br = smoothstep(0.55, 0.85, noise(vec2(p.x * 0.05, d * 0.3)));
        c += mix(vec3(0.5), amb, 0.6) * 0.06 * smoothstep(0.86, 0.99, rp) * br * smoothstep(2.0, 6.0, d);
      }
      if (uScene > 1.5 && uScene < 2.5) {
        vec2 ce = floor(vec2(p.x / 7.0, p.y / 5.0)); float hh = hash(ce);
        if (hh > 0.93) { vec2 q = p - (ce + vec2(0.5)) * vec2(7.0, 5.0); float fl = 0.5 + 0.5 * sin(uTime * (2.0 + hh * 6.0) + hh * 40.0); c += vec3(1.0, 0.45, 0.12) * exp(-dot(q, q) * 0.9) * (0.35 + 0.65 * fl) * 0.9 * smoothstep(3.0, 8.0, d); }
      }
      /* Runde 50 (Pr\xFCfer r56: Muster im Spiegelboden k\xFCnstlich, die Mondnacht-Querstriche wirken wie eine Bildst\xF6rung, Kristall-Sternpunkte \xFCberall; Vorschlag Glitzer nur unter klingenden Tasten): die \xFCber den ganzen Boden gestreuten Funkelsterne und Glitzerstriche sind entfernt, das Glitzern sitzt jetzt in den Lichtstreifen unter den klingenden Tasten (weiter unten) */
      /* Runde 48 (Pr\xFCfer r54: Spiegelboden wie ein Lattenzaun, Spaltenstreuung Kristall 23,0 gegen Referenz Thema 5 14,9, Mondnacht 18,1 gegen Thema 7 12,1, Glut 11,4 gegen Thema 3 6,1; die Mediane passen, die hellen Stellen der Referenz liegen verstreut): Tastenstreifen breiter und weicher bei gleichem Mittel, daf\xFCr verstreute funkelnde Glanzpunkte im Kristall- und Mondnacht-Boden */   /* Runde 49 (eigene Messung: Boden-P99 nach Runde 48 Kristall 104 gegen Referenz Thema 5 158, Mondnacht 77 gegen Thema 7 102; runde Punkte wirkten wie Tupfen): Glanzpunkte heller, in Kristall als kleine Vierstrahl-Funken, in Mondnacht als kurze waagerechte Glitzerstriche wie Mondlicht auf Wasser */
    }
    /* leuchtende Lippe direkt unter der Klaviatur in den Farben der Trefferlinie */
    vec3 lip = mix(uL, uR, smoothstep(0.35, 0.65, p.x / max(1.0, uRes.x)));
    c += lip * (0.2 * exp(-d / 3.0) + 0.03 * exp(-d / 22.0)) * uFx;
    vec3 glo = vec3(0.0);   /* Runde 50: Lichtstreifen klingender Tasten, nach den Thement\xF6nungen addiert (sonst f\xE4rbt die Glut-T\xF6nung das Wei\xDF rot und dunkel) */
    bool wetS = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
    float nearA = 0.0;   /* Runde 51: N\xE4he zu klingenden Tasten f\xFCr das Spiegelbild der Linie */
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float dx = (p.x - uAct[j].x) / max(1.0, uAct[j].y * 0.8);
      nearA += exp(-dx * dx * 0.12) * clamp(uAct[j].z, 0.0, 1.0);
      float sh = 0.75 + 0.25 * sin(p.y * 0.35 - uTime * 3.0 + float(j));
      c += uActCol[j] * ((0.30 * exp(-d / 40.0) + 0.16 * exp(-d / 110.0)) * exp(-dx * dx) + 0.16 * exp(-d / 28.0) * exp(-dx * dx * 12.0)) * sh * uRefl * clamp(uAct[j].z, 0.0, 1.0) * (uScene > 3.5 ? 1.4 : 1.0);   /* Runde 59 (Pr\xFCfer 58 A8, Vorschlag Kristall-Boden heller mit Spiegel klingender Tasten): in Kristall spiegeln klingende Tasten 40 % heller */   /* Runde 50: der weiche Fleck unter der Taste halb so stark, der scharfe Lichtstreifen unten tr\xE4gt */
      /* Runde 50 (Pr\xFCfer r56: Spiegelboden ohne Glanzspitzen, P99 im Band 4 bis 26 pt Glut 68 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 97 gegen 138 bis 148, Kristall 128 gegen 151; Vorschlag farbige Lichtstreifen unter klingenden Tasten, 20 bis 30 pt lang, Glitzer nur dort):
         unter jeder klingenden Taste ein scharfer Lichtstreifen wie auf nassem Lack, oben fast wei\xDF, darunter in Notenfarbe, nach etwa 25 pt aus; darin wenige funkelnde Glanzpunkte. Nur auf h\xF6chster Stufe (uRefl). */
      if (uRefl > 0.5 && abs(p.x - uAct[j].x) < 9.0 && d < 32.0) {
        float sx = p.x - uAct[j].x + (noise(vec2(p.y * 0.22, uTime * 0.9 + float(j) * 3.1)) - 0.5) * (wetS ? 1.6 : 0.5) * smoothstep(2.0, 14.0, d);
        float st = clamp(uAct[j].z, 0.0, 1.4), fr = exp(-uAct[j].w / 0.2);
        float env = smoothstep(0.3, 2.2, d) * exp(-d / 12.0) * (1.0 - smoothstep(18.0, 30.0, d)) * (0.75 + 0.25 * noise(vec2(p.x * 0.4, p.y * 0.15 - uTime * 0.6)));
        vec3 lc = uActCol[j];
        glo += (mix(lc, vec3(1.0), 0.55 + 0.3 * exp(-d / 6.0)) * exp(-sx * sx / 0.8) * 0.95 + mix(lc, vec3(1.0), 0.15) * exp(-sx * sx / 6.0) * 0.32) * env * st * (0.75 + 0.45 * fr);
        if (abs(sx) < 4.5) { vec2 gp = vec2(p.x - uAct[j].x + 4.5, p.y), ce = floor(gp / vec2(3.0, 2.8)); float hg = hash(ce + vec2(float(j) * 7.3, floor(uAct[j].x * 0.37)));
          if (hg > 0.7) { vec2 q = gp - (ce + vec2(0.5)) * vec2(3.0, 2.8); float tw = 0.5 + 0.5 * sin(uTime * (4.0 + 7.0 * hg) + hg * 60.0); glo += mix(lc, vec3(1.0), 0.75) * exp(-dot(q, q) * 2.6) * tw * tw * env * st * 1.4; } }
      }
      { float gx = dx * 0.8 + (noise(vec2(p.y * 0.21, uTime * 0.8 + float(j))) - 0.5) * ((uScene > 2.5 && uScene < 3.5) ? 0.18 : 0.5), gb = 0.55 + 0.45 * smoothstep(0.25, 0.75, noise(vec2(p.x * 0.35, p.y * 0.09 - uTime * 0.5)));
        c += mix(uActCol[j], vec3(1.0), 0.35) * (uScene > 3.5 ? 0.66 : (uScene > 0.5 && uScene < 1.5 ? 0.58 : 0.42)) * 0.6 * exp(-d / 30.0) * smoothstep(1.5, 4.0, d) * exp(-gx * gx * 30.0) * gb * uRefl * clamp(uAct[j].z, 0.0, 1.0) * uFx; }   /* Runde 46 (Pr\xFCfer r52: Spiegelboden ohne Glanz, P99 im Band 4 bis 26 pt 47 bis 92, Referenz 100 bis 148; Vorschlag schmale helle Streifen bis L 130): unter jeder klingenden Taste ein schmaler, leicht gebrochener Glanzstreifen wie auf nassem Lack */   /* Runde 50: dieser breitere Glanz auf 60 %, der neue scharfe Streifen f\xFChrt */   /* Runde 37 (Referenz Thema 5: unter der klingenden Taste ein schmaler heller Lichtstreifen im Boden) */   /* Runde 6: die Spiegelung reicht weiter in den Boden */   /* Runde 47 (Pr\xFCfer r53, Band 4 bis 26 pt: Kristall Median 32,5 / P99 118 gegen Referenz Thema 5 38,3 / 158, Mondnacht P99 80 gegen Thema 7 102): Glanzstreifen in Kristall und Mondnacht kr\xE4ftiger, Kristall-Tastenstreifen etwas heller */
    }
    /* Runde 51 (Pr\xFCfer r57: Spiegelboden ohne Glanz au\xDFerhalb klingender Tasten, ohne H\xE4nde 4 bis 26 pt unter Bodenbeginn P99 Glut 69 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 59 gegen Thema 6/7 138/148, Kristall 97 gegen Thema 5 151; Vorschlag ruhige, farbige Spiegelung der Szene \xFCber die ganze Breite statt verstreuter Punkte, Bodenmediane halten):
       die Trefferlinie spiegelt sich als schmales Lichtband in ihren Farben etwa 8 bis 9 pt unter der Tastenkante, auf Wasser (Teich, Mondnacht) leicht gewellt und in St\xFCcke gebrochen, auf Fliesen (Glut, Kristall) gerade und an den Tastenfugen unterbrochen; neben klingenden Tasten heller. Billig (zwei Rauschabfragen), darum ab Stufe 2. */
    vec3 rfl = vec3(0.0);
    if (uFx > 0.5 && uKw > 1.0) {
      vec3 lc0 = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
      float wb = wetS ? (noise(vec2(p.x * 0.045, uTime * 0.3)) - 0.5) * 1.0 + (noise(vec2(p.x * 0.17, uTime * 0.7 + 4.0)) - 0.5) * 0.5 : 0.0;   /* Runde 51 (eigene Sichtpr\xFCfung: gewellt wirkte die Linie wie ein Draht): ruhigere Wellen */
      float dy = d - ((uScene > 2.5 && uScene < 3.5) ? 8.0 : (wetS ? 8.5 : 9.0)) - wb;
      float fr4 = fract((p.x - uC4) / uKw), brk = wetS ? 0.45 + 0.55 * smoothstep(0.3, 0.62, noise(vec2(p.x * 0.06 + uTime * 0.04, 3.7))) : 1.0 - 0.85 * (1.0 - smoothstep(0.0, 0.07, min(fr4, 1.0 - fr4)));
      float ri = uScene > 3.5 ? 0.3 : (uScene > 0.5 && uScene < 1.5 ? 0.36 : (uScene > 2.5 ? 0.26 : 0.13));   /* Runde 52 (Pr\xFCfer r58: Boden ohne H\xE4nde, Spalten 300 bis 470, 4 bis 26 pt, Mittel Glut L 36,7 gegen Thema 3 24,6, Kristall 49,4 gegen Thema 5 40,0, Mondnacht 39,9 gegen Thema 6/7 35,9/30,8; Ursache vor allem das Linienspiegelband mit Spitze L 79 bis 134 bei 8 bis 10 pt): Band in Glut auf 40 %, Kristall auf 60 %, Mondnacht 60 %, Teich 84 %; in Glut und Kristall ist daf\xFCr der Grund dunkler (unten), damit etwas Glanz bleibt */   /* St\xE4rke je Thema so, dass P99 im Band 4 bis 26 pt etwa die Referenz trifft (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl = mix(lc0, vec3(1.0), 0.3) * (0.85 * exp(-dy * dy / 1.8) + (wetS ? 0.26 : 0.14) * exp(-dy * dy / 14.0)) * brk * ri * (1.0 + 0.4 * min(nearA, 1.5));   /* Runde 51 (eigene Sichtpr\xFCfung: die scharfe Linie von etwa 1,4 pt sah aus wie ein gespannter Draht): weicherer Kern, breiterer Schein, ein spiegelndes Lichtband statt einer Linie */
      /* Runde 53 (Koordinator: Bodenmittel passen, aber P99 zu niedrig, Glut 56 gegen Thema 3 106, Kristall 97 gegen 151, Mondnacht 92 gegen 138 bis 148; Vorschlag eigene kleine Glanzpunkte statt eines helleren Bandes),
         Nachbesserung Runde 53 (Koordinator nach Vergleich mit Referenz Thema 3 und 5: der polierte Fliesenboden spiegelt das Licht als senkrechte weiche Lichtstreifen unter den Lichtquellen, teils an den Fliesenfugen gebrochen; die waagerechten Glanzstriche wirkten wie verstreute Balken und unruhig):
         senkrechte weiche Glanzstreifen, etwa 2,5 bis 3,5 pt breit und 6 bis 16 pt hoch, oben am hellsten und nach unten auslaufend; in Glut und Kristall an den Fliesenfugen (8 und 18 pt) leicht unterbrochen, auf Wasser (Teich, Mondnacht) leicht gewellt.
         Ort: unter klingenden Tasten (je zwei Streifen an den Tastenr\xE4ndern) und unter einer kleinen Auswahl der feinen Lichts\xE4ulen der B\xFChne (dieselben Orte wie die S\xE4ulen oben), dort ruhig. Keine waagerechte Reihe. Das Linienspiegelband ist daf\xFCr leiser, damit Mittel und Median bleiben */
      float gk = uScene > 3.5 ? 1.12 : (uScene > 0.5 && uScene < 1.5 ? 1.15 : (uScene > 2.5 ? 0.45 : 0.78));   /* St\xE4rke je Thema auf P99 der Referenz abgestimmt (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl *= (uScene > 2.5 && uScene < 3.5) ? 0.75 : (uScene > 1.5 && uScene < 2.5 ? 0.4 : (uScene > 0.5 && uScene < 1.5 ? 0.35 : 0.55));   /* Runde 53c: Mondnacht 0,35 (siehe Mondnacht-Grund unten) */
      float tj = wetS ? 1.0 : 1.0 - 0.3 * exp(-(d - 8.5) * (d - 8.5) * 1.2) - 0.4 * exp(-(d - 18.0) * (d - 18.0) * 1.2);   /* Fliesenfugen brechen den Streifen */
      float wq = wetS ? 1.5 * smoothstep(4.0, 12.0, d) : 0.0, vsum = 0.0, cw2 = max(7.0, uKw * 0.5);
      for (int k = 0; k < 2; k++) {   /* S\xE4ulenorte wie im B\xFChnenbild (gleiche Zellen und Zufallswerte), nur knapp jede zweite S\xE4ule spiegelt */
        float fk = float(k), off = fk * cw2 * 0.5, cc = floor((p.x + off) / cw2);
        for (int m2 = -1; m2 <= 1; m2++) {
          float ci = cc + float(m2), h = hash(vec2(ci, 31.0 + fk * 7.0)), hs = hash(vec2(ci, 41.0 + fk * 5.0));
          if (h > 0.55 && hs > 0.5) {
            float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw2 - off;
            float sx = p.x - xc + (noise(vec2(p.y * 0.3, uTime * 0.7 + ci * 1.7)) - 0.5) * wq, ln = 5.0 + 6.0 * hash(vec2(ci, 47.0 + fk));
            float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / ln) * (1.0 - smoothstep(ln + 6.0, ln + 12.0, d));
            vsum += (exp(-sx * sx / 2.5) + 0.15 * exp(-sx * sx / 10.0)) * vy * (0.4 + 0.6 * smoothstep(0.5, 0.95, hs)) * (wetS ? 0.8 + 0.2 * sin(uTime * 0.9 + ci * 2.3) : 0.9 + 0.1 * sin(uTime * 0.6 + ci * 2.3));
          }
        }
      }
      for (int j = 0; j < 16; j++) {   /* unter klingenden Tasten: zwei Streifen an den Tastenr\xE4ndern, l\xE4nger */
        if (j >= uActN) break;
        float ax = p.x - uAct[j].x, hw = uAct[j].y * 0.3;
        if (abs(ax) > hw + 6.0) continue;
        float wj = (noise(vec2(p.y * 0.3, uTime * 0.7 + float(j) * 2.9)) - 0.5) * wq, s1 = ax - hw + wj, s2 = ax + hw + wj;
        float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / 9.0) * (1.0 - smoothstep(16.0, 24.0, d));
        vsum += (exp(-s1 * s1 / 2.5) + exp(-s2 * s2 / 2.5)) * vy * 0.8 * clamp(uAct[j].z, 0.0, 1.0);
      }
      rfl += mix(lc0, vec3(1.0), 0.5) * gk * vsum * tj;
      c *= 1.0 - 0.3 * exp(-dy * dy / 12.0) * brk;   /* das Lichtband liegt in einer dunkleren Spiegelfuge; h\xE4lt den Bodenmedian (Pr\xFCfer: Mediane halten) */
    }
    if (uScene > 0.5 && uScene < 1.5) c = c * vec3(0.49, 0.55, 0.92) * 0.6 + vec3(0.0, 0.004, 0.03);
    if (uScene > 0.5 && uScene < 1.5) { c *= 0.75; rfl *= 0.55; }   /* Runde 59 (Pr\xFCfer 58 A8: Mondnacht-Boden 29,7 gegen Referenz Thema 7 18,3, Vorschlag Mitte 10 L dunkler; der helle Buckel 8 bis 12 pt unter der Tastenkante ist das Linienspiegelband): Grund ein Viertel und Linienspiegelband fast halb dunkler, Lichtstreifen klingender Tasten bleiben */   /* Runde 53c (Koordinator nach Pr\xFCfer r59 A5: Mondnacht-Boden ohne H\xE4nde L 34 bis 36 gegen Referenz Thema 7 27,9 und Thema 6 18,5; Ziel Mittel 26 bis 28): Grund um zwei F\xFCnftel dunkler, das Linienspiegelband in Mondnacht auf 35 % statt 55 %; Glanzstreifen, Linienspiegel und Lichtstreifen klingender Tasten kommen erst danach dazu und bleiben gleich hell (P99 bleibt) */   /* Runde 42 (Pr\xFCfer r48: Referenz Thema 7 in handfreien Spalten L 18,5 #0E0F29, App 29,2 #1A192E): Mondnacht-Boden ein Drittel dunkler */ if (uScene > 2.5 && uScene < 3.5) c = c * vec3(0.95, 0.93, 1.02) + vec3(0.012, 0.012, 0.037);   /* Runde 47 (eigene Messung nach dem ruhigeren Teich-Boden: Median 23,6 gegen Referenz Thema 4 26,9): Grund etwas heller */   /* Runde 41 (Pr\xFCfer r47 und eigene Messung mit denselben Spalten: Mondnacht-Boden grau #1F1B24 L 31,7, Referenz Thema 7 tiefblau #181834 L 27,7; Teich #1F1D23 L 33, Referenz Thema 4 #1E1B2D L 30): B\xF6den dunkler und blauer. Der Teich-Aufheller aus Runde 40 ist wieder raus, die Referenz Thema 4 liegt bei L 30, nicht 44 (die Pr\xFCferwerte widersprachen sich) */
    if (uScene > 3.5) c = c * 0.86 + vec3(0.17, 0.125, 0.28) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Pr\xFCfer 58 A8: Kristall-Boden ohne H\xE4nde 4 bis 26 pt, Spalten 350 bis 420, L 20,8 gegen Referenz Thema 5 34,8, Vorschlag 12 L heller): der untere Teil der Spiegelzone bekommt einen satten violetten Grundschimmer wie die Fliesen in Thema 5, die Zone selbst bleibt gleich gro\xDF */
    if (uScene > 2.5 && uScene < 3.5) c += vec3(0.06, 0.078, 0.1) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Pr\xFCfer 58 A8: Teich-Boden 19,8 gegen Referenz Thema 4 26,5): unten etwas heller, k\xFChles Wassergrau */   /* Runde 52 (Pr\xFCfer r58: Kristall 49,4 gegen Thema 5 40,0): Kristall-Grund ein Siebtel dunkler */
    if (uScene > 1.5 && uScene < 2.5) c *= vec3(1.5, 0.58, 0.34) * 0.68;   /* Runde 52 (Pr\xFCfer r58, gleiche Messung): auch ohne Band lag der Glut-Boden etwa 8 L \xFCber Thema 3, Grund knapp ein Drittel dunkler */   /* Runde 47 (Pr\xFCfer r53, gleiche Regel f\xFCr App und Referenz: Band 4 bis 26 pt unter Bodenbeginn, Spalten 300 bis 470; App #2D1014 Median 25,2, Referenz Thema 3 #3F1313 32,3; der Vorpr\xFCfer hatte die Referenz ohne die Fuge unter der Tastenstirn gemessen): Boden etwa ein Viertel heller und ohne Blau */    /* Runde 46 (Pr\xFCfer r52: Glut-Boden L 30 #301418, Referenz Thema 3 L 24 #2F0E0D): tiefer ins Rot */   /* Runde 35 (Pr\xFCfer r41: Glut-Spiegelzone braun #493028, Referenz Thema 3 dunkelrot #3B110F): Boden ins Rot ziehen */
    c += glo * uFx + rfl;   /* Runde 50: Lichtstreifen klingender Tasten nach den T\xF6nungen */   /* Runde 51: Spiegelbild der Trefferlinie ebenso */
    if (d < 1.5 && uFloor < 0.5) c = mix(c, mix(uUi, vec3(1.0), 0.35), 0.9);
  }
  c += (hash(p) - 0.5) * 0.03 * 0.4;
  gl_FragColor = vec4(c, 1.0);
}`,qx=$i(qn,"attribute float aA; varying float vA;","vA = aA;"),Xx="varying float vA; void main(){ gl_FragColor = vec4(vec3(0.965, 0.937, 0.89) * vA, vA); }",gf=$i(qn,"attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),vf=`
uniform float uTime, uFx, uBloom, uStyle, uFogY;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying vec4 vInfo;   /* vInfo: schwarz, klingt, nah, L\xE4nge in s */
${gs}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
/* Facetten: Abstand zur n\xE4chsten Zellkante und Helligkeit der Zelle */
vec2 facet(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g); float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); } else if (d < d2) d2 = d;
  }
  return vec2(d2 - d1, id);
}
/* Runde 16: wie facet, dazu z = Lage im Feld entlang einer zuf\xE4lligen Lichtrichtung (jede Facette ist schr\xE4g angeschliffen) */
vec3 facet3(vec2 p){
  vec2 i = floor(p), f = fract(p), rel = vec2(0.0); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g), r = g + o - f; float d = length(r);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); rel = r; } else if (d < d2) d2 = d;
  }
  float an = id * 6.2832 + 0.7;
  return vec3(d2 - d1, id, dot(rel, vec2(cos(an), sin(an))));
}
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float tq = vS.y > 10.0 ? 1.0 : 0.0; hs.y -= tq; c.y -= tq;   /* Runde 17 (Pr\xFCfer r23: Legato-Treppen, das Gl\xFChen benachbarter Noten floss an den Enden ineinander): oben 2 pt Luft, die Unterkante bleibt auf dem Takt */
  float r = vS.x * 0.2;                         /* Eckenradius 20 % der Breite */
  float d = sdRound(c, hs, r);
  if (uStyle > 3.5) { vec2 qa = abs(c) - hs; float bx = length(max(qa, 0.0)) + min(max(qa.x, qa.y), 0.0); d = max(bx, (abs(c.x) + abs(c.y) - (hs.x + hs.y - min(3.2, hs.x * 0.45))) * 0.7071); }   /* Runde 18 (Pr\xFCfer r24, Referenz Thema 5): Kristall mit abgeschr\xE4gten Ecken statt runder */
  /* Runde 18 (Pr\xFCfer r24, Referenzbilder 4 bis 7: Noten oben fast durchsichtig, unten hell; Teich-Note L 47 oben, 252 an der Unterkante): Lichtverlauf zur Unterkante */
  float ybv = vS.y - vP.y, ftL = max(34.0, min(vS.y * 0.5, 95.0));
  float ft = (uStyle > 3.5 ? mix(0.5, 1.0, 1.0 - smoothstep(80.0, 135.0, ybv)) * (0.84 + 0.16 * exp(-ybv / 30.0)) : mix(0.2, 1.0, exp(-max(0.0, ybv - 8.0) / ftL)));   /* Runde 19 (eigene Messung Referenz Thema 5: Kristall-Noten gleichm\xE4\xDFig Bernstein #9D5340 \xFCber rund 95 pt ab der Unterkante, erst dar\xFCber dunkel): Kristall mit hellem Plateau statt stetigem Abfall */ /* Pr\xFCfer r25: oben #3E2622 zu dunkel, Boden 50 % */   /* Runde 27 (eigene Messung Referenz Thema 3 in festen Abst\xE4nden \xFCber der Unterkante: L 124 bei 8 pt, 98 bei 15, 80 bei 25, 62 bei 35, 40 bei 50; App bisher \xFCberall etwa 185): Glut bekommt den Verlauf wie die anderen Themen, die Annahme \u201EGlut leuchtet gleichm\xE4\xDFig\u201C war falsch */
  ft = max(ft, (uStyle > 3.5 ? 0.62 : ((uStyle > 2.5 && uStyle < 3.5) ? 0.66 : ((uStyle > 1.5 && uStyle < 2.5) ? 0.5 : 0.62))) * ((uStyle > 2.5 && uStyle < 3.5) ? smoothstep(22.0, 48.0, ybv) : smoothstep(30.0, 65.0, ybv)));   /* Runde 52 (Pr\xFCfer r58 A1/A2 und Video: Noten tragen ihr Licht nicht bis oben; Teich-Noten 50 pt \xFCber der Unterkante hohl L 45 bis 60 gegen Thema 4 94 bis 104, lange Glut-Noten oben fast Hintergrund, obere B\xFChne in Mondnacht und Kristall zu leer): lange Noten halten ab etwa 30 pt (Teich ab 25 pt) einen Mindestwert im Lichtverlauf, Glut erst \xFCber 50 pt; die Werte bis 25 pt (Glut bis 50 pt) bleiben */
  float pat = floor(vInfo.x / 2.0), blk = vInfo.x - pat * 2.0, on = vInfo.y, near = vInfo.z;
  vec3 col = vCol;
#ifdef GLOW
  if (d <= 0.0) discard;
  /* kr\xE4ftiger Schein um jede Note, nah an der Linie und beim Klingen st\xE4rker */
  /* Runde 6: der Schein ist erst jetzt wirklich sichtbar (vorher unsichtbar gemischt), darum knapp und scharf wie eine Neonkante im Video */
  float a = ((uStyle > 2.5 && uStyle < 3.5) ? (0.18 + 0.05 * near) * (1.0 - 0.45 * on) : 0.22 + 0.1 * near + 0.25 * on) * (exp(-d / 2.5) * 0.9 + exp(-d / 7.0) * 0.28) * uFx * smoothstep(${Ea}.0, ${Ea}.0 * 0.55, d);   /* Runde 44 (Pr\xFCfer r49: Teich-Hof rechts zu breit; Ebenen abgeschaltet: ohne Noten am meisten weniger): im Teich gl\xFCht die klingende Note kaum \xFCber ihren Rand */
  a *= 1.0 - 0.65 * smoothstep(0.0, 3.0, abs(c.y) - hs.y);
  if (uStyle < 2.5 || uStyle > 3.5) a += on * (uStyle > 1.5 ? 0.34 : (uStyle > 0.5 ? 0.17 : 0.44)) * exp(-d / (uStyle > 0.5 && uStyle < 1.5 ? 6.0 : 8.0)) * uFx * smoothstep(${Ea}.0, ${Ea}.0 * 0.55, d) * (1.0 - 0.65 * smoothstep(0.0, 3.0, abs(c.y) - hs.y));   /* Runde 47 (Pr\xFCfer r53: weicher Hof um klingende Noten fehlt, Vorschlag 10 bis 15 pt; satt-helle Pixel 0 bis 40 pt \xFCber der Linie Referenz Thema 5 bis 7 21 bis 42 %, App 8 bis 14 %): klingende Noten strahlen einen satten Hof von etwa 8 pt Abfall aus, Teich bleibt knapp */
  a *= mix(0.3, 1.0, ft);   /* Runde 18: oben kaum Schein, unten voll */   /* Runde 17: \xFCber und unter den Enden kaum Schein, dort bleibt eine dunkle Fuge */
  if (uBloom > 0.5) discard;   /* der Bloom legt sein eigenes Leuchten drauf */
  vec3 gcol = mix(col, vec3(1.0), 0.08);
  if (uStyle > 0.5 && uStyle < 1.5) gcol = mix(gcol, vec3(0.9, 0.3, 0.13), 0.75 * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, vS.y - vP.y));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Schein klingender oranger Noten tief rotorange statt goldgelb, der weiche Hof klingender Noten in Mondnacht 0,28 auf 0,17 */   /* dicht an der Linie bleibt der Schein in Notenfarbe, sonst wird der Anschlagstern breiter wei\xDF */   /* Runde 52 (Pr\xFCfer 51: Mondnacht-Hof zwischen orangen Noten 5 pt \xFCber der Linie lachsrot #FF8467 Farbton 11, Referenz Thema 7 #FCC172 Farbton 35, Thema 6 #FBAC6D 27; links 10/20 pt 104 bis 164 / 87 bis 154 gegen 100 bis 124 / 68 bis 99, bei Dreikl\xE4ngen zu hoch): Schein klingender oranger Noten goldorange und ein Viertel leiser */
  gl_FragColor = vec4(gcol * a, 0.0);
  return;
#else
  if (d > 0.0) discard;
#endif
  float u = vP.x / max(1.0, vS.x), nx = (u - 0.5) * 2.0;
  float yb = vS.y - vP.y;                         /* Abstand zur Unterkante */
  float cyl = sqrt(max(0.0, 1.0 - nx * nx));
  float yw = vP.y / max(1.0, vS.x);               /* H\xF6he in Notenbreiten */
  float dk = blk > 0.5 ? 0.85 : 1.0;
  vec3 hot = mix(col, vec3(1.0), 0.38);           /* hei\xDFes Licht in der Notenfarbe (6.5.0 Runde 3: weniger wei\xDF, Kern satt wie Referenz #F39B3E) */
  /* farbiges Glas: kr\xE4ftig ges\xE4ttigt, zur Mitte heller, durchscheinend */
  vec3 g = mix(col * 0.74, col * 0.9, pow(cyl, 1.3)) * dk;   /* Runde 5: satt wie im Video; unter 1 bleiben, der Bloom legt das Leuchten drauf, sonst bleicht er die Farbe aus */   /* Runde 5: leuchtet wie eine Neonr\xF6hre, Mitte hell, Rand satt */
  /* Innenstruktur je Thema: helle Lichtf\xE4den, die sich umeinander drehen */
  float s = 0.0, vein = 0.0, kseam = 0.0, mthr = 0.0, ksh = 0.5;
  if (uStyle > 3.5) {
    vec3 fc = facet3(vec2(u * 0.68 + yw * 0.05, yw * 0.42) + vec2(vInfo.w * 3.1, 0.0));   /* Runde 22 (Pr\xFCfer r28: Fl\xE4chen etwa 8 pt auf 14 pt Notenbreite, wirken wie rissige Lava; Referenz Thema 5: 20 bis 30 pt): Fl\xE4chen etwa notenbreit und anderthalbmal so hoch */   /* Runde 19 (eigener Vergleich mit Referenz Thema 5: Fl\xE4chen dort fast quadratisch, etwa 0,6 bis 0,8 Notenbreiten; Runde 18 hatte lange Streifen): Fl\xE4chen etwa 0,6 Notenbreiten, kaum h\xF6her als breit (die Zellgr\xF6\xDFe im Bild ist etwa halb so gro\xDF wie der Rasterwert, daher 0,85) */   /* Runde 16 (Pr\xFCfer r21, Referenz Thema 5: kristallin gebrochene Noten): geschliffene Facetten, jede schr\xE4g angeleuchtet, helle Kanten */
    s = 0.3 * fc.y;
    float sh = clamp(0.35 + 0.75 * (fc.y - 0.5) + 0.6 * fc.z, 0.0, 1.0), lo = smoothstep(0.0, vS.x * 2.5, yb);   /* lo: zur Unterkante hin heller wie im Bild */
    ksh = sh; float eg = exp(-fc.x * 7.0);   /* Licht f\xE4ngt sich an den Schnittkanten jeder Fl\xE4che */
    vec3 face = col * mix(0.34, 0.88, pow(sh, 1.5)) * mix(1.12, 0.86, lo);   /* Runde 48 (Pr\xFCfer r54: Kristall-Noten fleckig, Sprung zwischen 5-pt-Abschnitten im Mittel 14 bis 16, h\xF6chstens 65 bis 96, Referenz Thema 5 6 bis 12 / 20 bis 32; dunkle Fl\xE4chen L 44 bis 48 wie L\xF6cher): dunkelste Fl\xE4chen heller, im Orange zus\xE4tzlich flachere Staffel bei gleichem Mittel */   /* Runde 28 (Pr\xFCfer r34, eigene Messung best\xE4tigt: Orange-Median L 138 bis 158 gegen Referenz Thema 5 L 116, Quartile 87 bis 146): Fl\xE4chen dunkler und kontrastreicher, helle Einzelfl\xE4chen und N\xE4hte bleiben */
    face = mix(face, col * 1.08, smoothstep(0.72, 0.95, sh) * 0.7);   /* Runde 20 (Pr\xFCfer r26: Referenz-Fl\xE4chen bis #F68A4A, App h\xF6chstens #AF6744): einzelne Fl\xE4chen leuchten fast in voller Notenfarbe */   /* Runde 19: Fl\xE4chen von dunklem bis hellem Bernstein, Median Referenz #9D5340 */
    face = mix(face, mix(col, vec3(1.0), 0.22), eg * 0.5);   /* Runde 21 (Pr\xFCfer r27: N\xE4hte wirken wie dunkle Risse; Referenz Thema 5: jede Fl\xE4che hellt zu ihren Kanten hin auf) */
    face += col * 0.38 * pow(abs(nx), 5.0);   /* die Glaskanten links und rechts leuchten wie im Bild */
    g = mix(g, face * dk, 0.95);
    float sm = smoothstep(0.05, 0.0, fc.x), sg = smoothstep(0.25, 0.0, fc.x);
    kseam = (0.75 * sm + 0.3 * sg * sg) * smoothstep(0.0, 0.2, cyl);
    g = mix(g, mix(col, vec3(1.0), 0.3) * dk, kseam * 0.72);   /* Runde 33 (Pr\xFCfer r39: Kristall-Rand 2 pt hell von 8 bis 90 pt, wirkt wie Buntglasrahmen; Referenz Thema 5 Rand etwa 4 % der Breite): Rand etwa 1 pt, N\xE4hte leiser */   /* Runde 19: N\xE4hte golden statt wei\xDFlich */   /* N\xE4hte als gl\xFChende Kanten mit weichem Hof statt harter Haarlinie */
  } else if (uStyle > 2.5) {
    float w1 = noise(vec2(u * 4.0, yw * 1.4 - uTime * 0.9)), w2 = noise(vec2(u * 6.0 + 3.0, yw * 2.1 - uTime * 1.3));
    s = 0.9 * smoothstep(0.07, 0.0, abs(w1 - w2)) + 0.45 * pow(cyl, 2.0) + 0.3 * smoothstep(0.55, 0.85, w1) * cyl;   /* Runde 8 (Pr\xFCfer r12: Teich-Noten flach): runder Wasserk\xF6rper mit hellen Flecken */
  } else if (uStyle > 1.5) {
    /* Runde 16 (Pr\xFCfer r21, Referenz Thema 3: helle Adern #FA8BC9 auf #FA4897): Glut bekommt ihr eigenes Marmormuster, der Zweig war vorher hinter Mondnacht unerreichbar */
    float fl = fbm(vec2(u * 2.2 + vInfo.w * 1.7, yw * 0.9 + uTime * 0.35));
    vein = 0.55 * smoothstep(0.045, 0.0, abs(fl - 0.5)) * (0.4 + 0.6 * cyl);
    s = 0.25 * pow(cyl, 2.0) + vein;
  } else if (uStyle > 0.5) {
    /* Runde 8 (Pr\xFCfer r12: Zopfmuster in Mondnacht): ruhiges Mondlicht, ein weiches Lichtband zieht langsam nach oben, feiner Glitzer */
    float band = exp(-pow((fract(yw * 0.3 + uTime * 0.22 + vInfo.w * 0.37) - 0.5) / 0.14, 2.0));
    s = 0.35 * pow(cyl, 2.5) + 0.3 * band * cyl;
    /* Runde 26 (Pr\xFCfer r32: blaue Mondnacht-Noten ohne Innenleben, L 95 gegen Referenz Thema 7 L 133 mit Lichtf\xE4den): zwei feine helle F\xE4den winden sich langsam umeinander, der K\xF6rper bleibt tiefblau */
    float mp = yw * 0.62 - uTime * 0.55 + vInfo.w * 2.3, mq = yw * 0.41 - uTime * 0.38 + vInfo.w * 5.1 + 1.7;
    float m1 = 0.5 + 0.33 * sin(mp) + 0.07 * sin(mp * 2.3 + 1.1), m2 = 0.5 + 0.27 * sin(mq + 3.14159);
    float b1 = 0.25 + 0.75 * smoothstep(0.3, 0.75, noise(vec2(yw * 0.3 + vInfo.w * 7.0, uTime * 0.25))), b2 = 0.2 + 0.8 * smoothstep(0.35, 0.8, noise(vec2(yw * 0.24 + vInfo.w * 3.0 + 9.0, uTime * 0.2)));
    mthr = (1.6 * exp(-pow((u - m1) / 0.075, 2.0)) + 0.45 * exp(-pow((u - m1) / 0.22, 2.0))) * b1 + (1.2 * exp(-pow((u - m2) / 0.09, 2.0)) + 0.4 * exp(-pow((u - m2) / 0.24, 2.0))) * b2 * 0.85;
    mthr *= smoothstep(0.0, 0.3, cyl);   /* Runde 27 (Pr\xFCfer r33: F\xE4den wie eine Zuckerstange, Kreuzung alle 20 bis 25 pt; Referenz Thema 6: unregelm\xE4\xDFige gl\xFChende B\xF6gen \xFCber 60 bis 90 pt): zwei ungleiche lange B\xF6gen, die heller und dunkler werden, mit weichem Schein */
    s += 0.7 * step(0.985, hash(floor(vP / 2.5) + floor(uTime * 4.0))) * cyl;
  } else {
    float ph = yw * 2.2 - uTime * 1.4 + vInfo.w * 1.7;
    float x1 = 0.5 + 0.32 * sin(ph), x2 = 0.5 + 0.32 * sin(ph + 3.14159), x3 = 0.5 + 0.18 * sin(ph * 1.7 + 1.3);
    float k1 = exp(-pow((u - x1) / 0.06, 2.0)) * (0.6 + 0.4 * cos(ph)), k2 = exp(-pow((u - x2) / 0.06, 2.0)) * (0.6 - 0.4 * cos(ph));
    s = 1.0 * (k1 + k2) + 0.35 * exp(-pow((u - x3) / 0.04, 2.0));
    s += 0.8 * step(0.982, hash(floor(vP / 2.5) + floor(uTime * 5.0))) * cyl;   /* funkelnde Lichtpunkte im Glas */
  }
  if (uStyle > 1.5 && uStyle < 2.5) s *= 0.55;   /* Glut: Marmor dezenter (Referenz) */
  if (uStyle > 2.5 && uStyle < 3.5) s *= 0.3;   /* Runde 26 (eigener Zoom-Vergleich Referenz Thema 4: glatte Glasr\xF6hren mit Verlauf, kein Fleckenmuster): Teich-Wassermuster nur noch als Hauch */
  g = mix(g, mix(col, vec3(1.0), 0.42) * dk, vein * (uFx > 0.5 ? 1.0 : 0.5));   /* Glut: Adern heller und rosiger, nicht nur st\xE4rker gef\xE4rbt */
  s *= uFx > 0.5 ? 1.0 : 0.5;
  g += mix(col, vec3(1.0), 0.12) * s * 0.3 * dk;   /* Runde 5: Innenmuster nur noch als feines Schimmern in der Notenfarbe */
  g = mix(g, mix(col, vec3(0.86, 0.97, 1.0), 0.75), min(1.0, mthr * (uFx > 0.5 ? 1.0 : 0.6)));
  /* Lichtkern: heller Faden in der Mitte */
  g += col * (uStyle > 2.5 ? 0.03 : 0.1) * exp(-nx * nx * 9.0);   /* Runde 42 (Pr\xFCfer r48: Teich-Gr\xFCn mit hellem Mittelstreifen, Referenz Thema 4 flach): im Teich kaum Lichtfaden */
  g = mix(g, mix(col, vec3(1.0), 0.42), (uStyle > 3.5 ? 0.12 : (uStyle > 2.5 ? 0.06 : (uStyle > 0.5 && uStyle < 1.5 ? 0.3 : 0.48))) * exp(-nx * nx * 16.0) * (0.85 + 0.15 * noise(vec2(u * 3.0, yw * 1.1 - uTime * 0.6))));   /* Runde 16 (Pr\xFCfer r21: Noten zu blass, #FEAA63 statt #F39B3E): Kern schmaler und weniger wei\xDF */   /* Runde 9 (Pr\xFCfer r13, Referenzbilder): heller Kern 3 bis 4 pt, die Note leuchtet aus der Mitte; Runde 10 (Pr\xFCfer r15, Video): Kern heller und etwas breiter */
  /* Runde 14 (Pr\xFCfer r19, Spezifikation 7.4): lange Noten mit langsam ziehenden Schlieren, Abstand etwa 15 bis 20 pt, Helligkeit 15 bis 20 % */
  { float lg = smoothstep(vS.x * 1.3, vS.x * 2.6, vS.y), sw = sin(6.2832 * (vP.y / 17.0 + 0.2 * u) + 2.6 * noise(vec2(u * 1.6, vP.y / 26.0 + vInfo.w * 3.0)) - uTime * 1.1);
    g = mix(g, mix(col, vec3(1.0), 0.38), lg * 0.3 * smoothstep(0.7, 0.98, sw) * (0.5 + 0.5 * cyl) * (uStyle > 3.5 || (uStyle > 2.5 && uStyle < 3.5) ? 0.0 : 1.0)); }   /* Runde 16 (Pr\xFCfer r21: dunkle Schlieren wirken wie Kratzer): Schlieren hellen auf wie im Referenzbild */
  /* unten leuchtet die Note am st\xE4rksten (dort steht der Name) */
  float bot = exp(-yb / ((uStyle > 2.5 && uStyle < 3.5) ? 4.0 : max(6.0, vS.x * 1.2)));   /* Runde 34 (Pr\xFCfer r40: Teich-Unterkante bei 8 pt L 170 bis 220, bei 15 pt 132 bis 196; Referenz Thema 4 66 bis 107 und 80 bis 117): helle Zone im Teich nur 3 bis 4 pt */
  g = mix(g, mix(col, vec3(1.0), 0.32), bot * ((uStyle > 2.5 && uStyle < 3.5) ? 0.75 : 0.55));   /* Runde 49 (Pr\xFCfer r55: Teich-Gr\xFCn 3 pt \xFCber der Unterkante L 132 bis 135 matt, Referenz Thema 4 eigene Messung 146 bis 191, Pr\xFCfer 182 bis 236; Ziel 170 bis 190, 25 pt bleibt): Fu\xDF wieder etwas heller, in der Mitte zwischen den Pr\xFCfern */   /* Runde 39 (Pr\xFCfer r45: Teich-Gr\xFCn frei fallend 3 pt \xFCber der Unterkante L 208 bis 222, Referenz Thema 4 118 bis 167, ab 8 pt passt es): Teich-Unterkante kaum heller als der K\xF6rper */
  /* Kante: helles Glas bricht das Licht */
  float edge = uStyle > 3.5 ? smoothstep(0.4, 0.8, -d) * (1.0 - smoothstep(1.0, 1.7, -d)) : smoothstep(0.6, 1.3, -d) * (1.0 - smoothstep(1.6, 2.8, -d)), rim = 1.0 - smoothstep(0.0, vS.x * 0.22, -d);
  g += col * rim * (uStyle > 3.5 ? 0.3 : (uStyle > 2.5 ? 0.38 : 0.6));   /* Runde 17: Kristall mit schmalerem hellem Rand, die Fl\xE4chen sollen wirken */
  bool mnS = uStyle > 0.5 && uStyle < 1.5; vec3 seam = col.g >= col.b ? mix(col, vec3(1.0, 0.93, 0.62), 0.8) : mix(col, mnS ? vec3(0.45, 0.97, 1.0) : vec3(1.0), mnS ? 0.85 : 0.42);   /* Runde 29 (Pr\xFCfer r35: Mondnacht blauer Rand L 129 bis 152, Referenz Thema 7 L 219 bis 246): fast wei\xDFer, leicht k\xFChler Glasrand */   /* Saum: gold bei Orange (#FDE09A), hellpink bei Pink (#FB89AF) */
  g = mix(g, seam, edge * (uStyle > 2.5 && uStyle < 3.5 ? 0.6 : 1.0));   /* Runde 26: Teich-Saum weicher, in der Referenz leuchtet die R\xF6hre, sie ist nicht umrandet */
  /* Glanzstreifen */
  float sx = smoothstep(0.16, 0.2, u) * (1.0 - smoothstep(0.27, 0.31, u)) * smoothstep(0.0, 8.0, vP.y) * (1.0 - smoothstep(vS.y * 0.55, vS.y * 0.7, vP.y));
  g = mix(g, vec3(1.0), 0.14 * sx * step(14.0, vS.y));
  /* klingend: der gespielte Teil gl\xFCht fast wei\xDF */
  float playZone = 1.0 - smoothstep(0.0, max(12.0, min(vS.y * 0.45, 70.0)), yb);
  if (uStyle > 3.5) { float kl = smoothstep(0.25, 0.75, dot(g, vec3(0.3, 0.59, 0.11)) / max(0.2, dot(col, vec3(0.3, 0.59, 0.11)))); g = min(g * (1.0 + on * (0.12 + 0.7 * kl) * (0.35 + 0.65 * playZone)), vec3(1.0)) + mix(col, vec3(1.0), 0.35) * kseam * on * 0.55; }   /* Runde 24 (Pr\xFCfer r30: klingende Fl\xE4chen #AE653B bis #FF9B5F, Referenz Thema 5 #753B2C bis #E98049): nur helle Fl\xE4chen und N\xE4hte strahlen auf, dunkle Fl\xE4chen bleiben dunkel */   /* Runde 23 (Pr\xFCfer r29: Kristall wird beim Klingen einheitlich #FFA370, Referenz Thema 5 beh\xE4lt die Facetten): Kristall hellt beim Klingen auf, statt wei\xDF zu \xFCberblenden; Fl\xE4chen und N\xE4hte bleiben lesbar */
  else { g = mix(g, mix(col, vec3(1.0), (uStyle > 2.5 && uStyle < 3.5) ? 0.5 : 0.8), on * playZone * 0.9);   /* Runde 37 (Pr\xFCfer r43: Teich fast wei\xDF 3 pt \xFCber der Linie bis 32,5 pt, Referenz Thema 4 5 bis 16): die klingende Teich-Note bleibt farbig statt wei\xDF */
  g = mix(g, mix(col, vec3(1.0), 0.4), on * (1.0 - playZone) * 0.3); }   /* Runde 7 (Video): die ganze gespielte Note leuchtet auf */
  g += hot * on * (uStyle > 3.5 ? 0.04 : 0.25);   /* Runde 24: Kristall ohne flaches Aufhellen, sonst verschwinden die dunklen Fl\xE4chen */
  /* Nebel weit oben */
  float fog = clamp((uFogY - vScr.y) / max(1.0, uFogY), 0.0, 1.0) * 0.4;
  g *= 1.0 - fog;
  if (pat > 0.5 && pat < 1.5) g = mix(g, g * 0.55, step(0.5, fract((vP.x + vP.y) / 7.0)) * 0.8);
  if (pat > 1.5) { vec2 dp = fract(vP / 7.0) - 0.5; g = mix(g, vec3(1.0), smoothstep(0.22, 0.16, length(dp)) * 0.55); }
  /* au\xDFen 1 px dunkle Trennkante wie auf dem Referenzbild (#2B0B0C), der helle Saum liegt direkt innen daneben */
  g = mix(g, vec3(0.17, 0.045, 0.05), (1.0 - smoothstep(0.6, 1.3, -d)) * 0.55);
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  /* Glas: Mitte durchscheinend, Rand und unten fest */
  float alpha = mix(0.93, 1.0, max(max(edge, rim * 0.6), max(bot, max(on * playZone, s * 0.6))));
  if (uStyle > 0.5 && uStyle < 3.5) { bool th = uStyle > 2.5, gt = uStyle > 1.5 && uStyle < 2.5; float vg = th ? max(0.18 * (1.0 - smoothstep(40.0, 110.0, yb)), 0.6 * smoothstep(22.0, 48.0, yb)) : (gt ? 0.22 * exp(-max(0.0, yb - 4.0) / 22.0) : exp(-max(0.0, yb - 6.0) / 22.0)), eF = gt ? 0.1 + 0.9 * exp(-max(0.0, yb - 18.0) / 28.0) : 1.0, hold = max(max(max(edge * eF, rim * 0.8 * eF), mthr * 0.9), max(max(min(1.0, bot * (gt ? 0.3 : (th ? 2.0 : 1.0))), vg), on * playZone)); float gm = th ? 0.6 : (gt ? (0.34 + 0.3 * exp(-max(0.0, yb - 6.0) / 22.0)) : 0.72), gl1 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl1 + (g - gl1) * (th || gt ? 1.3 : 1.65)) * gm * (gt ? vec3(1.0, 0.66, 0.6) : vec3(1.0)), g, hold); alpha = mix(alpha * (th ? 1.0 : (gt ? 0.8 : 0.95)), alpha, hold); if (th) alpha = max(alpha, 0.97);   /* Runde 44 (Pr\xFCfer r50: Seerose schien im Standbild durch die gr\xFCne Note, Quartilabstand 57 statt 18): Teich-Noten fast deckend */   /* Runde 42 (Pr\xFCfer r48: Seerose schien durch die gr\xFCne Teich-Note, Note grau rosa): Teich-Noten deckender */ /* Runde 28 (Pr\xFCfer r34, eigene Messung best\xE4tigt: Glut-Mitte bei 8/25/50 pt L 169/124/106 gegen Referenz Thema 3 116 bis 131/72 bis 87/33 bis 46; Mondnacht-K\xF6rper S\xE4ttigung 0,62 bis 0,66 gegen 0,82 bis 0,97): Glut nach oben auf etwa die H\xE4lfte abgedunkelt, Mondnacht satter und weniger durchscheinend */ if (th) { float mc = max(max(g.r, g.g), g.b); g *= mix(0.74 / max(1.0, mc * 0.85), 1.0, on * playZone); } if (gt) { bool og = col.g >= col.b * 1.2; float ek = exp(-max(0.0, yb - 6.0) / 20.0); vec3 body = (og ? vec3(1.0, 0.3, 0.025) * (0.2 + 0.35 * ek) : vec3(1.0, 0.05, 0.11) * (0.24 + 0.1 * ek)) * (0.86 + 0.28 * cyl); float keep = max(on * max(playZone, 0.6), max(edge, rim * 0.55) * eF); g = mix(body, g, keep); if (!og) g *= mix(0.97, 1.0, on * playZone);   /* Runde 47 (Pr\xFCfer r53: Glut-Orange bei 25 pt Mitte/Seiten L 63 bis 81/85 bis 103, Referenz Thema 3 47 bis 69/59 bis 80, Vorschlag 15 L dunkler): Orange-K\xF6rper f\xE4llt nach oben steiler ab (0,2 + 0,35 statt 0,31 + 0,24), unten bleibt er gleich */   /* Runde 46 (Pr\xFCfer r52: Pink 20 bis 30 pt L 31 bis 33 #4F0A14, Referenz Thema 3 L 29/41/69 #59020F bis #A5192A, Vorschlag L 40 bis 45 bei 25 pt): Pink-K\xF6rper f\xE4llt nach oben flacher ab (0,24 + 0,1 statt 0,13 + 0,2) */   /* Runde 45 (Pr\xFCfer r51: Pink-K\xF6rper 10 bis 30 pt V 75 bis 82 #4B0C17, Referenz Thema 3 V 95 bis 134 #5F0211 bis #860E1D bei L 32 bis 52): K\xF6rper ein Drittel heller, die Helligkeit L bleibt im Referenzband */   /* Runde 42 (Pr\xFCfer r48: Pink 8/15 pt L 72 bis 76/53 bis 56, Referenz Thema 3 41 bis 45/38 bis 40): Pink-K\xF6rper deutlich dunkler */ alpha = mix(max(alpha, 0.96), alpha, keep); } float mhe = max(edge * 0.9, 1.0 - smoothstep(2.5, 6.0, yb)); if (uStyle < 1.5 && col.g >= col.b * 1.2) { float gl3 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl3 + (g - gl3) * 1.3) * vec3(1.0, 1.04, 1.0) * mix(0.64, 1.0, on * playZone), g, mhe); }   /* Runde 43 (Pr\xFCfer r49: Mondnacht-Orange bei 25/35 pt L 141/116 pastell #FF7B4E, Referenz Thema 7 102 bis 107/85 bis 106 #D0632C bis #DB6537): K\xF6rper dunkler und satter */ if (uStyle < 1.5 && col.b > col.r * 2.0) { float gl5 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl5 + (g - gl5) * 1.45) * vec3(0.55, 0.92, 1.0) * mix(0.85, 1.0, on * playZone), g, mhe); }   /* Runde 41 (Pr\xFCfer r47: Mondnacht-Unterkante 3 pt blau L 116 bis 126, Referenz Thema 7 205 bis 245 #98FAFB; Rand #377DC5 gegen #3FF4FD): Rand und die untersten 4 pt werden nicht mehr abgedunkelt */ if (th && col.b > col.g * 1.2) g *= 1.38 * mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52 (Pr\xFCfer 51: nicht klingende violette Teich-Noten 25/50 pt \xFCber der Unterkante 123 bis 131 / 102 bis 107, Referenz Thema 4 76 bis 110 / 43 bis 67): ab etwa 15 pt steiler abdunkeln, die untersten 10 pt bleiben */ if (th && col.g > col.b * 1.2) g *= mix(0.7 * mix(1.3, 0.4, smoothstep(8.0, 50.0, yb)) * (1.0 + 0.1 * smoothstep(0.2, 0.75, abs(nx))), 1.0, on * playZone);   /* Runde 46 (Pr\xFCfer r52, selbst am Referenzbild Thema 4 gepr\xFCft: gr\xFCne Noten leuchten unten und laufen nach oben dunkel aus wie Leuchtr\xF6hren; Mitte 8/25/50 pt Referenz 142/86/29, App 108 bis 116/90 bis 102/88 bis 111): Fu\xDF heller, oben dunkel, Seiten kaum heller als die Mitte (Referenz Seiten 154/95/32); ersetzt den helleren K\xF6rper aus Runde 44 */   /* Runde 45 (Pr\xFCfer r51: der helle Fu\xDF ist weg, Mitte 8/15/25 pt L 100/96/92, Referenz Thema 4 137/107/84, Vorrunde 210/140/107): die zus\xE4tzliche Absenkung unten in der Mitte wieder heraus, die weiche Grenze bleibt */ if (th && col.g > col.b * 1.2) { float lgT = dot(g, vec3(0.3, 0.59, 0.11)); g *= mix(min(1.0, mix(0.86, 0.58, smoothstep(2.0, 7.0, yb)) / max(0.01, lgT)), 1.0, max(on * playZone, edge * 0.4)); }   /* Runde 48 (Pr\xFCfer r54: Teich-Gr\xFCn 3 pt \xFCber der Unterkante L 132, Referenz Thema 4 173 bis 230): die untersten 2 bis 7 pt d\xFCrfen heller werden */   /* Runde 44 (eigene Messung Standbilder: Unterkante 8 pt L 181 bis 215, Gr\xFCn l\xE4uft bei #ACFF90 in die S\xE4ttigung; Referenz Thema 4 141): weiche Helligkeitsgrenze f\xFCr wartende gr\xFCne Teich-Noten */   /* Runde 44 (Pr\xFCfer r50: Mitte 8/15/25 pt 140 bis 182/100 bis 125/82 bis 98, Seiten 105 bis 142/79 bis 98/63 bis 79, K\xF6rper 30 bis 70 pt L 62 #304A2B; Referenz Thema 4 Mitte 141/110/86, Seiten 146/113/89, Akkordnoten 89 bis 104 #476743 bis #54784C): unterste Punkte etwas leiser, K\xF6rper ab 25 pt anderthalbmal so hell, Seiten so hell wie die Mitte, die Note wirkt gef\xFCllt statt gerahmt */   /* Runde 43 (Pr\xFCfer r49, mittlere Notenh\xE4lfte 8/15/25 pt 176 bis 186/127 bis 132/100 bis 104, Referenz Thema 4 154/117/91): wieder etwas leiser, das Querprofil bleibt flach */   /* Runde 42 (Pr\xFCfer r48: Gr\xFCn neben der Mitte 8/15/25 pt 95 bis 116/69 bis 95/56 bis 80, Referenz Thema 4 136/105 bis 112/84 bis 86): Seiten heller, Mitte flacher */   /* Runde 38 (Pr\xFCfer r44 und eigene Messung Referenz Thema 4, Gr\xFCn bei 8/15/25 pt L 130 bis 135/106 bis 117/82 bis 89, App 174 bis 211/143 bis 147/117 bis 121): Teich-Gr\xFCn im K\xF6rper dunkler */ }   /* Runde 36 (Pr\xFCfer r42: Mondnacht-Blau #4981FF L 107 bis 125, Referenz Thema 6 #0E60DE/#076CE7 L 69 bis 90): Rot fast weg, satter, etwas dunkler */   /* Runde 36 (Pr\xFCfer r42: Violett #634D95 L 80 bis 91, Referenz Thema 4 #7E5EB3 L 112): noch heller */   /* Runde 35 (Pr\xFCfer r41: Teich-Violett bei 8/15/25 pt L 128/95/73 #685099, Referenz Thema 4 185/137/125 #9674DC; Gr\xFCn passt): Violett ein Drittel heller */   /* Runde 34 (Pr\xFCfer r40: Mondnacht-Orange bei 15 bis 25 pt L 157 bis 191 #FFA98B/#FF7E55, Referenz Thema 6 L 117 bis 143 #C95533/#E67144): K\xF6rper ein Viertel dunkler und satter, au\xDFer beim Klingen */   /* Runde 33 (Pr\xFCfer r39: Pink bei 8/15/25 pt L 75 bis 82/60 bis 65/42 bis 53, Rand 157, Referenz Thema 3 37 bis 55/35 bis 47/30 bis 35, Rand 84 bis 135; lange Noten Rand bei 92 pt 1,4 x Mitte): Pink insgesamt 30 % dunkler au\xDFer beim Klingen, Orange-K\xF6rper oben voller, Rand l\xE4uft weiter aus */   /* Runde 32 (Pr\xFCfer r38: lange Glut-Noten wie leere Rahmen, innen L 36 bei 100 pt, Rand bei 25 pt 200 gegen innen 78; Pink bei 15 pt L 60 bis 69 gegen Referenz Thema 3 30 bis 50): K\xF6rper h\xE4lt nach oben etwa L 40 bis 45, Rand l\xE4uft st\xE4rker aus, Pink ein Viertel dunkler */   /* Runde 31 (Pr\xFCfer r37 und eigene Messung Referenz Thema 3 bei 15 pt: Orange #A03604/#691D05, Pink #8F0910/#700413/#53060C, S\xE4ttigung 0,94 bis 0,98; App Orange braun #C86A2E, oben hohl, Pink #F6477A zu hell): Glut-K\xF6rper als tiefes, sattes Glas mit eigenem Verlauf und fast deckend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 30 (Pr\xFCfer r36: Glut-Orange bei 8/25/50 pt L 165 bis 173/89 bis 162/71 bis 85 gegen Referenz Thema 3 108 bis 119/57 bis 75/25 bis 47, Pink passte): nur der orange K\xF6rper leiser, Rand und klingender Teil bleiben hell; Mondnacht-Verlauf steiler (Pr\xFCfer: 166/163 ohne Verlauf gegen 149 bis 161/100 bis 125) */   /* Runde 27b (eigene Messung mit festen Abst\xE4nden nach dem Umbau: Teich-Gr\xFCn bei 8/15/25 pt L 210/200/165 gegen Referenz Thema 4 L 130/110/85 bis Pr\xFCferwert 114 bis 140 bei 25 pt): ganzer Teich-K\xF6rper ein Viertel leiser, \xFCberhelle Stellen an der Unterkante weich begrenzt (sonst blieb Gr\xFCn bei 255 h\xE4ngen), beim Klingen voll */   /* Runde 27 (Pr\xFCfer r33, eigene Messung in festen Abst\xE4nden: Teich bei 25 pt L 153 bis 169 gegen Referenz 114 bis 140, Mondnacht-Orange \xFCber dem blauen Grund braun #925A42 gegen #E86437, Glut siehe oben): Teich unten ged\xE4mpft und Verlauf erst ab 40 pt, Glut als dunkles Orangeglas mit hellem Rand und heller Unterkante wie Thema 3, Mondnacht deckender */   /* Runde 25 (Pr\xFCfer r31: Glasnoten zu hell und deckend, Teich Violett #9577D3 gegen Referenz Thema 4 #694F98 bis #7558A8, Gr\xFCn #6CBE86 gegen #40593F, Mondnacht Blau #4F8EEF gegen Thema 6 #134EBC): K\xF6rper dunkler und durchscheinend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 26 (Pr\xFCfer r32: K\xF6rper 60 pt \xFCber der Unterkante zu dunkel, Teich L 101 gegen Referenz L 130; eigene Messung Referenz Thema 4: unten L 120 bis 140, nach 50 bis 70 pt L 40): Abdunklung mit Verlauf, unten hell wie vorher, nach oben auslaufend */
  float ftk = max(ft, on * 0.85);   /* klingend leuchtet die ganze Note */
  if (uStyle > 3.5) { float kq = smoothstep(0.42, 1.0, ftk); g *= mix(0.8, 1.0, kq); float kmc = max(max(g.r, g.g), g.b); g *= mix(0.8 / max(1.0, kmc * 0.85), 1.0, max(kseam * 0.6, on * playZone));   /* Runde 28: Kristall-K\xF6rper weich begrenzt und leiser, N\xE4hte und Klingen bleiben hell (die dunkleren Fl\xE4chen allein senkten den Median kaum, weil die Farbe \xFCber 1 lag) */ alpha *= mix(0.9, 1.0, kq); }   /* Runde 21 (Pr\xFCfer r27: oben #643928 bis #72412E, Referenz #8A4935 bis #A8573F): Kristall oben heller */ else { g *= mix(0.82, 1.0, ftk); alpha *= mix((uStyle > 2.5 && uStyle < 3.5) ? 0.62 : 0.3, 1.0, ftk);   /* Runde 44 (Pr\xFCfer r50: Seerose scheint durch die gr\xFCne Teich-Note): im Teich oben deckender */ float gl0 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl0 + (g - gl0) * mix(1.3, 1.0, ftk)); }   /* Runde 20 (Pr\xFCfer r26: Kristall oben #351F1F, Regel nie unter 50 % verletzt, weil Farbe und Deckkraft doppelt abgesenkt wurden; Teich und Mondnacht oben grau, S\xE4ttigung 0,22): Kristall oben jetzt etwa halb so hell wie unten; die anderen Themen blenden oben \xFCber die Deckkraft aus und behalten ihre Farbe */   /* Runde 19: Kristall oben durchscheinend wie Referenz Thema 5; Pr\xFCfer r25: lange Mondnacht-Noten oben br\xE4unlich #794D3C, wirken nicht wie Glas: oben mehr Durchsicht statt dunkler Farbe */
  if (uStyle > 3.5 && col.b > col.r) { float gl4 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl4 + (g - gl4) * 1.3) * mix(0.84, 1.0, on * playZone); }   /* Runde 43 (Pr\xFCfer r49: Kristall-Blau stumpf L 61 bis 80 #283D7C bis #384FA0, Referenz Thema 5 83 bis 86 #384EBD): wieder heller */   /* Runde 39 (Pr\xFCfer r45: K\xF6rper L 73 bis 82, Referenz Thema 5 60 bis 67): noch ein Achtel dunkler */   /* Runde 38 (eigene Messung, satte Blaupixel der B\xFChne: Referenz Thema 5 Median L 73 #2B46A9, App 82 bis 86 #3B51A9; Pr\xFCfer r44 ebenso zu hell): ein Zehntel dunkler und satter */   /* Runde 36 (Pr\xFCfer r42: jetzt #2C438C L 66 bis 68 zu dunkel, Referenz Thema 5 #3A53C7 L 88 bis 95; Pr\xFCfer r41 hatte die Referenz bei 75 bis 83 gemessen): Mitte zwischen beiden Runden */   /* Runde 35 (Pr\xFCfer r41: Kristall-Blau bei 15/25 pt L 107 bis 115/86 bis 101 #4F6ABD, S\xE4ttigung 0,59; Referenz Thema 5 L 75 bis 83 #3048AB, 0,75; Orange passt): Blau satter und etwas dunkler, au\xDFer beim Klingen */
  if (uStyle > 3.5 && col.r > col.b * 1.5) g *= mix(0.98 * (0.66 + 0.78 * ksh), 1.0, max(on * playZone, 1.0 - smoothstep(1.5, 4.0, yb)));   /* Runde 44 (Pr\xFCfer r50: Facetten flach, Quartilabstand im K\xF6rper 18 bis 39 gegen 44 bis 72; Orange 22 bis 70 pt L 95 bis 123 #8F5130 bis #BA6739, Referenz Thema 5 117 bis 126 #B85D3D bis #C06841): Fl\xE4chen st\xE4rker gestaffelt und im Mittel ein Zehntel heller */   /* Runde 43 (Pr\xFCfer r49: \xFCberkorrigiert, K\xF6rper L 80 bis 96 gegen Referenz Thema 5 93 bis 121, Facetten flach, Quartilabstand 32 gegen 56 bis 80): heller und die Fl\xE4chen st\xE4rker gestaffelt */   /* Runde 42 (Pr\xFCfer r48: Kristall-Orange K\xF6rper L 126 #BB6B3D, bei 8 pt 134 bis 159, Referenz Thema 5 78 bis 103 #783E31 bis #9F523D und 89 bis 115): Orange-K\xF6rper ein F\xFCnftel dunkler, Unterkante und Klingen bleiben */
  if (uStyle > 3.5 && col.b > col.r) g = mix(g, vec3(0.52, 0.78, 0.99), (1.0 - smoothstep(2.0, 5.0, yb)) * 0.72 * (1.0 - on));   /* Runde 42 (Pr\xFCfer r48: Kristall-Blau 3 pt \xFCber der Unterkante 114 bis 124 #5175DE, Referenz 169 bis 190 #6FB6FA bis #8ECBFC): helle blaue Unterkante etwa 4 pt */
  if (ft < 0.999) g = mix(g, mix(col, vec3(1.0), 0.55), exp(-yb / 3.5) * ((uStyle > 2.5 && uStyle < 3.5) ? 0.3 : 0.45) * (1.0 - on));   /* Runde 49 (eigene Messung Notenmitte 3/8/25 pt: 134/125/75, nach dem ersten Schritt 154/131/76): Teich-Fu\xDF 0,12 auf 0,3, und die Abdunklung der Teich-Note l\xE4sst die untersten 3 pt fast ganz aus (Halt 0,45 auf 2,0 mal bot, h\xF6chstens 1; vorher fra\xDF die Abdunklung den hellen Fu\xDF wieder auf) */   /* heller Kern 6 bis 8 pt an der Unterkante, dort steht der Name im Bild */
  if (mnS && col.g >= col.b) g *= mix(0.68, 1.0, max(on, 1.0 - smoothstep(3.0, 8.0, yb)));   /* Runde 45 (Pr\xFCfer r51: Mondnacht-Orange mittlere H\xE4lfte 15/25 pt L 157/130, Referenz Thema 7 108 bis 129 / 87 bis 125): K\xF6rper wartender Noten ein Drittel dunkler (sichtbar wird davon etwa ein F\xFCnftel, der Rest kommt aus dem Bloom), die helle Unterkante und klingende Noten bleiben (sonst wurde der obere Teil klingender Noten braun #773E30) */
  if (mnS) { bool mb = col.b > col.r * 2.0; g = mix(g, mb ? vec3(0.22, 0.86, 1.0) : vec3(1.0, 0.86, 0.62), (0.8 * (1.0 - smoothstep(2.0, 5.5, yb)) + 0.12 * exp(-yb / 9.0)) * (1.0 - (mb ? 0.6 : 0.95) * on));   /* Runde 54 (Pr\xFCfer r60 A2, eigene Ebenenpr\xFCfung: ohne Notenebene Mondnacht-Kern 3 pt \xFCber der Linie 13 auf 6,5 pt): der helle Cremefu\xDF oranger Noten verschwindet beim Klingen fast ganz, sonst wird er mit Linie und Funken zum wei\xDFen Fleck */
    g = mix(g, mb ? vec3(0.96, 1.0, 1.0) : vec3(1.0, 0.97, 0.9), (1.0 - smoothstep(0.8, 2.4, yb)) * 0.92 * (1.0 - 0.6 * on)); }   /* Runde 42 (Pr\xFCfer r48: hellste Zeile 179 #83BEFF, Referenz Thema 7 253; 3 pt dar\xFCber #62A6FF gegen #29DFFD): Unterkante 1 bis 2 pt wei\xDF, dar\xFCber sattes T\xFCrkis */   /* Runde 41 (Referenz Thema 6 und 7: Mondnacht-Noten mit fast wei\xDFer, leicht t\xFCrkiser bzw. hellorange Unterkante, 3 pt L 205 bis 247): helle Unterkante etwa 4 pt hoch */
  if (mnS && col.b > col.r * 2.0) { float sdk = smoothstep(0.42, 0.8, abs(nx)), fy = vP.y * 0.085 - uTime * 0.6 + vInfo.w * 4.0;
    float fd = exp(-pow((abs(nx) - 0.7 - 0.1 * sin(fy + sign(nx) * 1.7) - 0.04 * sin(fy * 2.7 + 1.3)) / 0.07, 2.0)) * (0.55 + 0.45 * noise(vec2(vP.y * 0.05 + vInfo.w * 9.0 + sign(nx) * 3.0, uTime * 0.3)));
    float sk = (sdk * 1.3 + fd * 0.55) * (1.0 - on * playZone) * smoothstep(3.0, 7.0, yb) * mix(0.5, 1.0, ft);
    g = mix(g, mix(vec3(0.42, 0.9, 1.0), vec3(0.85, 1.0, 1.0), fd * 0.6), clamp(sk, 0.0, 0.95)); alpha = mix(alpha, max(alpha, 0.95), clamp(sk, 0.0, 1.0) * 0.85); }   /* Runde 49 (Pr\xFCfer r55: Mondnacht-Blau ohne hellen Glasrand, Notenseiten 25 pt \xFCber der Unterkante L 98 bis 104, Referenz Thema 7 152 bis 158, die Mitte passt): t\xFCrkiser Glasrand \xFCber die \xE4u\xDFeren Viertel, darin je Seite ein feiner Lichtfaden, der langsam pendelt; die Mitte bleibt tiefblau */   /* Runde 50 (eigene Messung nach Runde 49: Seiten 137 gegen Referenz 152 bis 158): Rand etwas heller und kr\xE4ftiger (T\xFCrkis 0,34/0,86 auf 0,42/0,9, St\xE4rke 1,0 auf 1,3, Randzone ab 42 statt 45 % der halben Breite) */
  /* Runde 43 (Pr\xFCfer r49: Mondnacht-Orange-K\xF6rper zu hell und pastell): die Mitte der orangen Mondnacht-Note strahlt weniger in den Bloom; Runde 44 (eigene Messung: Teich-Gr\xFCn 8 pt \xFCber der Unterkante L 160 bis 210 trotz Grenze in der Note, der Rest kommt aus dem Bloom): gr\xFCne Teich-Note mit leiserer Mitte und Unterkante im Bloom */
  if (mnS && col.g >= col.b) { float lS = dot(g, vec3(0.3, 0.59, 0.11)); float kS = (1.0 - edge) * smoothstep(4.0, 9.0, yb) * (1.0 - on * playZone); g = mix(g, max(vec3(0.0), lS + (g - lS) * 1.5) * vec3(1.0, 1.1, 0.8), kS); alpha = mix(alpha, max(alpha, 0.86), kS); }   /* Runde 47 (Pr\xFCfer r53: satt-helle Pixel Mondnacht 8,5 % gegen Thema 6/7 23 bis 28 %; eigene Messung Orange-K\xF6rper 30 bis 100 pt #8F5744 S\xE4ttigung 0,56, Referenz Thema 7 #D0632C bis #DB6537 S\xE4ttigung 0,8): K\xF6rper bei gleicher Helligkeit satter und oben weniger durchscheinend, sonst mischt sich der blaue Grund zu Grau */
  /* Runde 51 (Pr\xFCfer 50: B\xFChnenpixel \xFCber L 220 nur 0,17 bis 0,48 %, Referenz 0,5 bis 2 %): Spitzlicht, die Unterkante und der Glasrand unten kurz voll wei\xDF, ein Glanzpunkt wandert langsam den Rand hinauf; nur d\xFCnne Linien, keine wei\xDFen Fl\xE4chen (Glut und Klassik unver\xE4ndert) */
  /* Runde 52 (Pr\xFCfer r58 A1: im Teich h\xE4lt die Note ab 25 pt mehr eigenes Licht, Abfall flacher, Ziel bei 50 pt etwa L 95; steht oben in vg) */
  /* Runde 52 (Pr\xFCfer r58 A2 und Video: satt-hell 220 bis 120 pt \xFCber der Linie Mondnacht 2,8 bis 3,3 % gegen Thema 6/7 8,5 bis 11,4, Kristall 2,8 bis 4,0 gegen 5,2; im Video leuchten die Noten auf ganzer L\xE4nge): lange Noten bekommen ab etwa 30 pt \xFCber der Unterkante einen satten Lichtkern in Notenfarbe \xFCber die mittlere Breite, wie eine Leuchtr\xF6hre; bis 25 pt bleibt alles wie bisher */
  if (uStyle > 2.5 && uStyle < 3.5) { float mWT = min(g.r, min(g.g, g.b)), capT = mix(0.58, 1.0, exp(-nx * nx * 9.0)); g -= vec3(max(0.0, mWT - capT) * on * (1.0 - smoothstep(6.0, 16.0, yb))); }   /* Runde 55 (Pr\xFCfer r61 A1: Teich-Anschlag wei\xDF, fast wei\xDF 3 pt \xFCber der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 h\xF6chstens 15, meist unter 5; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfu\xDF selbst \xFCber die ganze Breite fast wei\xDF): im Fu\xDF der klingenden Teich-Note bleibt nur die Mitte (etwa ein Drittel der Breite) fast wei\xDF, daneben wird nur der Wei\xDFanteil abgezogen, die Notenfarbe bleibt */
  if (uBloom < 0.5 && uStyle > 2.5 && uStyle < 3.5) { float lkT = smoothstep(22.0, 48.0, yb) * (0.15 + 0.2 * pow(cyl, 1.5)) * (1.0 - on * playZone); g = mix(g, col * 0.7, lkT); }   /* erste Fassung (0,3 bis 0,65) gab bei 50 pt Gr\xFCn L 118, Ziel etwa 95 */   /* Runde 52 (Pr\xFCfer r58 A1: lange Teich-Noten wirken als leere Rahmen, Mitte 50 pt \xFCber der Unterkante L 45 bis 60 gegen Thema 4 94 bis 104): ab 25 pt f\xFCllt sich die R\xF6hre mit eigenem Licht in Notenfarbe, zur Mitte etwas mehr; bis 25 pt bleibt alles */
  if (uBloom < 0.5 && (mnS || uStyle > 3.5)) { float lk = smoothstep(30.0, 65.0, yb) * pow(cyl, 2.0) * (1.0 - on * playZone) * (mnS ? 0.45 : 0.3); g = mix(g, mix(col, vec3(1.0), 0.18) * 1.05, lk); alpha = mix(alpha, max(alpha, 0.92), lk); }
  if (uBloom < 0.5 && uStyle > 0.5) { bool gS = uStyle > 1.5 && uStyle < 2.5; float rimS = smoothstep(0.9, 1.3, -d) * (1.0 - smoothstep(2.3, 2.9, -d)), gy = fract(uTime * 0.23 + vInfo.w * 0.37 + vCol.r * 0.5) * min(vS.y, 90.0);
    float sl = max(smoothstep(0.9, 1.3, yb) * (1.0 - smoothstep(2.2, 2.8, yb)), gS ? 0.0 : rimS * max(1.0 - smoothstep(28.0, 40.0, yb), exp(-pow((yb - gy) / 16.0, 2.0)) * smoothstep(0.5, 0.85, abs(nx)))) * (1.0 - on) * (gS ? 0.8 : 1.0);   /* innen direkt neben der dunklen Trennkante, sonst frisst die Kantengl\xE4ttung das Wei\xDF */
    g = mix(g, vec3(2.6), clamp(sl, 0.0, 1.0)); alpha = mix(alpha, 1.0, clamp(sl, 0.0, 1.0)); }   /* Runde 52 (Pr\xFCfer 51: L \xFCber 220 auf der B\xFChne Glut 0,25, Mondnacht 0,41, Teich 0,57, Kristall 0,38 % gegen Thema 3 0,48, Thema 6 und 7 1,55 / 2,24, Thema 4 1,77, Thema 5 1,42 %; eigene Pr\xFCfung: der Mischdurchgang teilt Wei\xDF plus farbigen Bloom durch den hellsten Kanal, aus Wei\xDF wurde Notenfarbe): das Spitzlicht ist \xFCberhell (2,6, die Puffer sind Halbfloat), dann bleibt es nach dem Mischen wei\xDF; Glasrand der untersten 10 pt, Unterkante und wandernder Glanzpunkt; Glut nur die Unterkante, etwas leiser */
  if (uBloom > 0.5) g = col * (0.05 + 0.3 * s + 0.3 * edge + (uStyle > 1.5 && uStyle < 2.5 ? 0.06 : (uStyle > 2.5 && uStyle < 3.5 && col.g > col.b * 1.2 ? 0.05 : 0.15)) * bot + 0.4 * on * playZone + (uStyle > 3.5 ? 0.1 : (uStyle > 1.5 && uStyle < 2.5 ? 0.12 : (uStyle > 0.5 && uStyle < 1.5 && col.g >= col.b * 1.2 ? 0.16 : (uStyle > 2.5 && col.g > col.b * 1.2 ? 0.12 : 0.34)))) * exp(-nx * nx * 12.0)) * (1.0 - fog) * (0.35 + 0.65 * smoothstep(2.0, 7.0, vP.y)) * max(ft, on) * ((uStyle > 2.5 && uStyle < 3.5) ? mix(1.0, 0.4, on) : 1.0);   /* Runde 39: die klingende Teich-Note strahlt weniger in den Bloom (gr\xFCner Hof zu breit) */   /* Runde 18: Bloom folgt dem Lichtverlauf */   /* Runde 17: das obere Ende strahlt kaum in den Bloom, sonst f\xFCllt der Schein die Fuge zur Note dar\xFCber */   /* Runde 6: Noten strahlen nur noch wenig in den Bloom, sonst breite Lichtglocken statt knackiger Neonr\xF6hren wie im Video */
  if (uBloom > 0.5 && mnS) g = mix(g, vec3(0.92, 0.3, 0.12) * dot(g, vec3(0.3, 0.59, 0.11)) / 0.617 * 0.62, 0.8 * on * playZone * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, yb));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): der Bloom klingender oranger Noten tiefes Rotorange und gut ein Drittel dunkler, so f\xE4rbt er die Fugen nicht mehr lachsfarben */   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot statt goldorange): der Bloom klingender oranger Mondnacht-Noten ist goldorange, die Note selbst bleibt */   /* Runde 52 (Pr\xFCfer r58: Hof pastell #D7956A, S\xE4ttigung 0,51; Referenz Thema 6 #E26A40, 0,72): sattes Orange statt Gold */
  if (uBloom > 0.5 && uStyle > 2.5 && uStyle < 3.5 && col.b > col.g * 1.2) g *= mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52: der Bloom der violetten Teich-Note folgt dem steileren Verlauf */
  g += (hash(gl_FragCoord.xy) - 0.5) * 0.02;
  gl_FragColor = vec4(g * aa * alpha, aa * alpha);
}`,Yx=`
attribute vec4 aRect; attribute vec3 aCol; attribute vec4 aInfo;
uniform float uKT, uKB, uSq, uPadR;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
void main(){
  float dn = max(0.0, uKT - (aRect.y + aRect.w)), df = uKT - aRect.y;
  vec2 o = vec2(aRect.x, uKB + dn * uSq), s = vec2(aRect.z, max(0.0, df - dn) * uSq);
  vec2 p = o - uPadR + position.xy * (s + 2.0 * uPadR);
  vP = p - o; vS = s; vScr = p; vCol = aCol; vOn = aInfo.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`,jx=`
uniform float uKB, uTime, uOn, uFade, uWob;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
${gs}
void main(){
  float d = vScr.y - uKB;
  if (vS.y < 0.5 || uOn < 0.5 || d < 0.5) discard;
  float t = clamp(d / uFade, 0.0, 3.0);
  float wob = ((noise(vec2(vScr.y * 0.11, uTime * 0.9)) - 0.5) * (1.5 + 5.0 * t) + (noise(vec2(vScr.y * 0.4, uTime * 2.0)) - 0.5) * 1.2) * uWob;   /* Runde 36: gewellt nur auf Wasser (Teich, Mondnacht), sonst gerade Lichtstreifen */   /* Wasserkr\xE4useln */
  vec2 c = vP - vS * 0.5 + vec2(wob, 0.0), b = vS * 0.5;
  vec2 q = abs(c) - b; float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float blur = 1.0 + 4.0 * t;
  float m = 1.0 - smoothstep(-blur, blur, sd);
  float cx = c.x / max(1.0, b.x);
  float core = exp(-cx * cx * 3.3);
  float thin = exp(-cx * cx * 16.0) * smoothstep(-1.0, 1.0, -q.y);   /* Runde 37 (Referenz Thema 5: im Boden ein schmaler heller Lichtstreifen statt eines runden Flecks) */
  float streak = 0.6 + 0.4 * noise(vec2(vScr.x * 0.3, vScr.y * 0.12 - uTime * 0.4));   /* l\xE4ngs leicht gebrochen wie auf nassem Lack */
  float fade = exp(-t * 0.7) * smoothstep(0.0, 4.0, d);
  float a = (m * (0.25 + 0.25 * core) + 0.9 * thin) * fade * streak * (0.6 + 0.6 * vOn) * 1.4;
  a *= mix(0.5, 1.0, vOn) * smoothstep(-2.0, min(vS.y, 14.0), vP.y);   /* Runde 37 (Pr\xFCfer r43: Video spiegelt die Noten, App nur Tastenflecken): auch fallende Noten spiegeln deutlicher */
    /* Runde 35 (Pr\xFCfer r41: Spiegelreflexe wie eckige Kl\xF6tzchen mit harter Oberkante, auch unter nicht klingenden Tasten; Referenz Thema 3 schmale, auslaufende Streifen): nur klingende T\xF6ne spiegeln kr\xE4ftig, oben weich eingeblendet */   /* Runde 17 (Pr\xFCfer r23: Spiegelzone ohne erkennbare Noten, Video etwa 25 bis 35 % Deckkraft): kr\xE4ftiger und sch\xE4rfer */
  gl_FragColor = vec4(mix(vCol, vec3(1.0), 0.08 + 0.35 * vOn * thin) * a, 0.0);
}`,Zx=`
attribute vec4 aRect; attribute vec4 aUv; attribute vec4 aCol; attribute vec3 aOut;
varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy + q * aRect.zw;
  vUv = aUv.xy + q * aUv.zw; vCol = aCol; vOut = aOut;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`,Jx=`
uniform sampler2D uAtlas; varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){ vec4 t = texture2D(uAtlas, vUv); float a = t.a * vCol.a, f = clamp(t.g, 0.0, 1.0);
  gl_FragColor = vec4(mix(vOut, vCol.rgb, f) * a, a); }`,$x=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 c = vP - vS * 0.5, b = vS * 0.5 - 3.0; float r = min(b.x, b.y);
  vec2 q = abs(c) - b + r; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  float ring = (1.0 - inside) * (1.0 - smoothstep(0.55, 1.35, d));   /* Runde 15: Ring knapp 1 pt, damit zwischen Nachbarn 2 pt Luft bleiben */   /* Runde 10 (Pr\xFCfer r15): dunkler Ring, das helle Pl\xE4ttchen verschwand sonst im wei\xDFen Anschlagblitz */
  float glow = exp(-max(d - 1.0, 0.0) / 1.3) * (1.0 - inside) * (1.0 - ring) * (1.0 - smoothstep(1.8, 2.9, d));   /* Runde 6 (Pr\xFCfer): Schein l\xE4uft vor dem Rand aus, kein rechteckiger Hof */
  vec3 fill = mix(vec3(1.0, 0.99, 0.965), vCol.rgb, 0.04 + 0.08 * smoothstep(-b.y, b.y, c.y));   /* Runde 30 (Pr\xFCfer r36: Pl\xE4ttchen gr\xE4ulich #EAE0E0, Referenz #FDFBF6): fast wei\xDF, nur ein Hauch Tonfarbe */
  float aI = inside, aR = ring * 0.78, aG = glow * 0.5;
  vec3 rgb = fill * aI + mix(vCol.rgb, vec3(0.02, 0.01, 0.04), 0.84) * aR + vCol.rgb * aG;
  gl_FragColor = vec4(rgb * vCol.a, (aI + aR + aG) * vCol.a);
}`,xf=$i(qn,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),Qx=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float u = vP.x / max(1.0, vS.x), y = vS.y * (1.0 - 4.0 * (u - 0.5) * (u - 0.5) * 0.0) ;
  float yy = vS.y - vS.y * (1.0 - pow(2.0 * u - 1.0, 2.0));   /* Bogen nach oben */
  float d = abs(vP.y - yy);
  float a = (exp(-d * d / 2.0) + 0.35 * exp(-d / 4.0)) * vCol.a * smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.92, u);
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), 0.35) * a, 0.0);
}`,bf=$i(qn,"attribute vec4 aK; attribute vec3 aCol; varying vec4 vK; varying vec3 vCol;","vK = aK; vCol = aCol;"),_f=`
uniform vec3 uW0, uW1, uW2, uW3, uB0, uB1, uB2; uniform float uTime, uBloom;
varying vec2 vP; varying vec2 vS; varying vec4 vK; varying vec3 vCol;   /* vK: schwarz, gedr\xFCckt, Blitz */
${gs}
float sdBot(vec2 p, vec2 s, float r){
  vec2 hs = s * 0.5, c = p - hs, q = abs(c) - hs + r;
  float rounded = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float box = max(abs(c.x) - hs.x, abs(c.y) - hs.y);
  return c.y < 0.0 ? box : rounded;
}
void main(){
  float blk = vK.x, pr = clamp(vK.w, 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen (vK.w), die Tiefe dem Finger */
  float r = blk > 0.5 ? min(4.0, vS.x * 0.3) : min(6.0, vS.x * 0.2);
  float d = sdBot(vP, vS, r);
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  if (aa <= 0.0) discard;
  /* Leuchten-Durchgang bei schr\xE4ger Klaviatur: nur gedr\xFCckte Tasten strahlen */
  if (uBloom > 0.5) { float k = pr * (blk > 0.5 ? 0.45 : 0.36) * (0.8 + 0.7 * fl) * mix(1.0, 0.25, vP.y / max(1.0, vS.y)); vec3 bc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.0), 0.0, 1.0); gl_FragColor = vec4(bc * k * aa, aa * k); return; }   /* Runde 23: das Leuchten der Taste in satter Farbe, sonst bleicht es sie aus */   /* Runde 6: die gedr\xFCckte Taste strahlt in Notenfarbe, oben am st\xE4rksten; st\xE4rker gab einen milchigen Schleier \xFCber der ganzen Linie */
  float v = vP.y / max(1.0, vS.y), u = vP.x / max(1.0, vS.x);
  vec3 c;
  if (blk < 0.5) {
    c = v < 0.6 ? mix(uW0, uW1, v / 0.6) : (v < 0.9 ? mix(uW1, uW2, (v - 0.6) / 0.3) : mix(uW2, uW3, (v - 0.9) / 0.1));
    /* Elfenbein: feine Maserung und weiche Seitenschatten */
    c *= 0.975 + 0.025 * noise(vec2(u * 3.0, v * 40.0));
    c *= 1.0 - 0.06 * pow(abs(u - 0.5) * 2.0, 4.0);
    /* Vorderkante: abgerundete Lippe */
    c = mix(c, c * 0.82, smoothstep(vS.y - 6.0, vS.y, vP.y));
    /* Runde 6 (Video-Messlatte): gedr\xFCckt leuchtet die ganze Taste satt in der Notenfarbe, oben fast wei\xDF gl\xFChend */
    vec3 sc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.3), 0.0, 1.0);   /* Runde 23 (Pr\xFCfer r29: oben S\xE4ttigung 0,66, Referenz 0,86 bis 0,92; unten dunkler statt heller) */   /* Runde 22 (Pr\xFCfer r28: gedr\xFCckte Taste #FFC082, S\xE4ttigung 50 %, Referenz Thema 3 #FE9B20 und #F92A5A, 87 %): satter, oben in voller Notenfarbe, nach unten heller wie im Bild */   /* Runde 12 (Pr\xFCfer r17, Video: gedr\xFCckte Taste satt in Notenfarbe, S\xE4ttigung 0,57 statt 0,4) */
    vec3 pc = mix(mix(sc * 0.96, vec3(1.0), 0.4 * fl), mix(sc, vec3(1.0, 0.95, 0.88), 0.34), smoothstep(0.3, 1.0, v));
    c = mix(c, pc, pr * 0.98);
    /* Licht str\xF6mt von der Linie in die Taste */
    c += sc * pr * 0.14 * exp(-vP.y / max(8.0, vS.y * 0.3)) + vec3(1.0) * fl * 0.3 * exp(-vP.y / 10.0);
  } else {
    /* Klavierlack: tiefes Schwarz, scharfer Glanzstreifen, Spiegelung der Linie oben */
    c = v < 0.7 ? mix(uB0, uB1, v / 0.7) : mix(uB1, uB2, (v - 0.7) / 0.3);
    float st = smoothstep(0.12, 0.15, u) * (1.0 - smoothstep(0.24, 0.27, u)) * smoothstep(1.0, 3.0, vP.y) * (1.0 - smoothstep(0.7, 0.75, v));
    c += vec3(0.13) * st;
    c += vec3(0.06) * (1.0 - smoothstep(0.0, 5.0, vP.y));
    c = mix(c, c * 1.8 + vec3(0.04), smoothstep(vS.y - 5.0, vS.y - 1.0, vP.y) * 0.6);
    c = mix(c, mix(mix(vCol, vec3(1.0), 0.15), vCol * 0.62, v), pr * mix(0.97, 0.88, v));
    c += vCol * pr * 0.35 * exp(-vP.y / 12.0) + vec3(1.0) * fl * 0.25 * exp(-vP.y / 8.0);
  }
  gl_FragColor = vec4(c * aa, aa);
}`,eb="varying vec2 vP; varying vec2 vS; void main(){ float a = 0.24 * (1.0 - vP.y / max(1.0, vS.y)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }",tb=`
uniform float uTime, uFz, uGlowH, uFx, uSweep, uScene; uniform vec3 uUi, uMid, uLc, uRc;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN;
varying vec2 vP; varying vec2 vS;
${gs}
float hash1(float x){ return fract(sin(x * 91.3) * 43758.5); }
void main(){
  float yb = vS.y - uFz;
  vec3 c = vec3(0.0); float a = 0.0;
  float u = vP.x / max(1.0, vS.x);
  float fl = 0.0;
  if (uFx > 0.5) {
    float k = vP.x * 0.11 + uTime * 3.0, i = floor(k), f = fract(k);
    fl = mix(hash1(i), hash1(i + 1.0), f * f * (3.0 - 2.0 * f));
    float k2 = vP.x * 0.27 - uTime * 4.7, i2 = floor(k2), f2 = fract(k2);
    fl = 0.6 * fl + 0.4 * mix(hash1(i2 + 17.0), hash1(i2 + 18.0), f2);
  }
  /* Runde 6 (Referenzbilder 2, 4, 5, 7): Flammen nur bei Glut und Klassik; Teich mit Wellenringen, Kristall und Mondnacht mit Funkeln */
  bool flames = uScene < 0.5 || (uScene > 1.5 && uScene < 2.5);
  bool glut = uScene > 1.5 && uScene < 2.5;
  float boost = 0.0, bn = 0.0, bn2 = 0.0, wave = 0.0, rings = 0.0, blk = 0.0, bw = 0.0, bh = 0.0, rw = 0.0; vec3 bc = vec3(0.0), wc = vec3(0.0), rc = vec3(0.0), bwc = vec3(0.0), bhc = vec3(0.0), rwc = vec3(0.0);
  float ylc = vS.y - uFz * 0.5;
  float flA = 0.0, flK = 0.0, flWs = 0.0; vec3 flCs = vec3(0.0);   /* Runde 52 (Pr\xFCfer r58 Video: es fehlen Treffer, die kurz die Linie fluten): Sammelwerte f\xFCr den Linienblitz */
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = abs(vP.x - uAct[j].x), ayj = uAct[j].y, azj = uAct[j].z;
    if (glut || uScene > 3.5) { float afj = clamp(1.0 - uAct[j].w / 0.45, 0.0, 1.0); ayj = ayj * 1.2 / (1.2 + afj) * (1.0 + 0.15 * afj); azj = 0.7 + 0.15 * afj; } if (glut) ayj *= 0.75;   /* Runde 58 (Koordinator nach Pr\xFCfer 57 A3: Glut im Lauf an der Linie diesig, Band 0 bis 40 pt satt-hell 17,5 gegen Referenz Thema 3 11,5 %, L 83 gegen 53, Linie 1,5/3/5/10 pt 128/103/81/59 gegen 102/77/61/41; Ziel Schein eng an T\xF6nen und Linie, dazwischen dunkel): Glut-Glocke je klingendem Ton ein Viertel schmaler, damit Flamme, Hof und Saum enger am Ton sitzen */   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53, im Standbild 59; A1: Kristall-Linienzone 3/5/10 pt 168/167/125 gegen Referenz Thema 5 117/99/78; Ursache: nach jedem Anschlag wird die Glocke je Ton 0,45 s lang fast doppelt so breit (1,2 auf 2,2 Tastenbreiten) und fast doppelt so stark (0,7 auf 1,3), im laufenden Spiel ist fast immer ein Ton frisch, so lagen Flammen, Saum und Hof breit und hell auf der Linie): in Glut und Kristall w\xE4chst die Glocke je klingendem Ton beim Anschlag nur noch um etwa ein Sechstel in Breite und ein F\xFCnftel in St\xE4rke; der Anschlag selbst (Blitz, Kern, Stern, Funken) bleibt unver\xE4ndert */
    float w = exp(-pow(dx / max(1.0, ayj), 2.0)) * azj;
    boost += w; bc += uActCol[j] * w;
    float ww2 = exp(-pow(dx / max(1.0, ayj * 2.2), 2.0)) * azj; bw += ww2; bwc += uActCol[j] * ww2;   /* Runde 48: breite Glocke f\xFCr das Mondnacht-Leuchtband */
    float wh2 = (uScene > 3.5 ? exp(-pow(dx / max(1.0, ayj * 1.4), 2.0)) * azj : ww2) * smoothstep(ayj * 0.4, ayj * 0.85, dx);   /* Runde 57 (Pr\xFCfer 56 A1, eigene Sichtpr\xFCfung: in Kristall lag neben jedem klingenden Ton ein heller Hof 40 bis 60 pt weit waagrecht \xFCber der Linie): in Kristall folgt der Hof einer schmaleren Glocke (1,4 statt 2,2 Glockenbreiten), er endet etwa 20 pt neben dem Ton */ bh += wh2; bhc += uActCol[j] * wh2;   /* Runde 49: dieselbe Glocke ohne die Notenspalte, f\xFCr den satten Hof neben klingenden Noten */
    bn += exp(-pow(dx / max(1.0, ayj * 0.5), 2.0)) * azj;
    bn2 += exp(-pow(dx / max(1.0, ayj * 0.25), 2.0)) * azj;   /* Runde 44: halb so breit, f\xFCr die Helligkeitsgrenze im Teich */   /* Runde 15: schmale Glut nur \xFCber der eigenen Taste (die breite Glocke verschmolz benachbarte T\xF6ne zum Band) */
    if (uScene > 2.5 && uScene < 3.5) {   /* Teich: flache Ringe laufen auf der Linie nach au\xDFen */
      float kwj = uAct[j].y / 1.6; vec2 q = vec2(vP.x - uAct[j].x, (vP.y - ylc) * 4.0); float lq = length(q);   /* Runde 30 (Pr\xFCfer r36: Ringe 65 bis 70 x 27 pt, \xFCberlagern sich zum Gitter; Referenz Thema 4 flache Ellipsen etwa 55 x 13 pt): flacher und kleiner */
      for (int k = 0; k < 4; k++) { float ph = fract(uTime * 0.5 + float(k) / 4.0 + float(j) * 0.13), rr = kwj * (0.6 + 2.6 * ph);
        float rg = exp(-pow((lq - rr) / 2.1, 2.0)) * (1.0 - ph) * 1.8; rings += rg; rc += uActCol[j] * rg;
        float r2 = 7.0 + 20.0 * ph, ry2 = 1.2 + r2 * 0.22; vec2 q2 = vec2((vP.x - uAct[j].x) / r2, (vP.y - ylc) / ry2); float e2 = length(q2), an = atan(q2.y, q2.x), l2 = (e2 - 1.0) / max(0.001, length(vec2(q2.x / r2, q2.y / ry2)) / max(e2, 0.001));   /* l2: Abstand zur Ellipse in pt */   /* Runde 51 (Pr\xFCfer 50: neben dem Anschlag 10 bis 30 pt, 1,5 bis 8 pt \xFCber der Linie P95 137 bis 161, Referenz Thema 4 229 bis 239 und 14 bis 21 % \xFCber L 180): helle, flache Ellipsen bis etwa 54 x 6 pt mit kleinen Spritzern, nach der Helligkeitsgrenze */
        float rk = exp(-pow(l2 / 0.95, 2.0)) * (1.0 - ph) * smoothstep(0.0, 0.12, ph) * (0.7 + 0.3 * sin(an * 9.0 + float(j) * 2.3 + float(k) * 1.7));
        float sp = exp(-pow((l2 - 1.8 - 2.5 * ph) / 0.7, 2.0)) * smoothstep(0.8, 0.97, sin(an * 13.0 + float(j) * 5.1 + float(k) * 3.3)) * (1.0 - ph) * smoothstep(0.1, 0.3, ph);
        float rx2 = smoothstep(5.0, 10.0, abs(vP.x - uAct[j].x)); rk *= rx2; sp *= rx2;   /* dicht am Anschlag bleibt eine dunkle Fuge, sonst wird der helle Kern 3 pt \xFCber der Linie breiter */
        rw += rk + sp * 0.9; rwc += uActCol[j] * (rk + sp * 0.9); }   /* Runde 33 (Pr\xFCfer r39: Ringe kaum sichtbar, Referenz Thema 4 drei bis vier Ringe etwa 52 x 10 pt): vier Ringe, kr\xE4ftiger und etwas breiter */
    }
    /* Lichtwelle: l\xE4uft in 0,5 s nach beiden Seiten und verblasst */
    float age = uAct[j].w;
    /* Runde 52 (Pr\xFCfer r58 Video: es fehlen Treffer, die kurz die Linie fluten; im Video l\xE4uft beim Anschlag ein heller Streif 35 bis 90 pt weit seitlich \xFCber die Linie): Linienblitz etwa 0,2 s, je Seite rund 30 pt in Handfarbe, in der Mitte wei\xDF; \xFCber mehrere T\xF6ne z\xE4hlt je Ort nur der st\xE4rkste (Maximum statt Summe), so verschmelzen Akkorde nicht zu einer wei\xDFen Wand */
    if (age < 0.3) { float fe = 1.0 - smoothstep(0.05, 0.3, age), hwf = clamp(uAct[j].y * 1.9, 22.0, 44.0) * ((glut || uScene > 3.5) ? 0.6 : 1.0); fe *= fe;   /* Runde 58 (Pr\xFCfer 57 A3 und A4, eigene Serie nach dem ersten Schritt: Kristall-Linie 3/5/10 pt blieb bei 137/129/98, obwohl S\xE4ule, Hof und Saum leiser wurden; was im Lauf dazukommt, ist vor allem der Linienblitz je Anschlag, 22 bis 44 pt je Seite breit): in Glut und Kristall ist der Linienblitz 40 % schmaler (etwa 13 bis 26 pt je Seite) */ float fw = exp(-pow(dx / hwf, 2.0)) * fe; flA = max(flA, fw); flWs += fw; flCs += uActCol[j] * fw; flK = max(flK, exp(-pow(dx / (hwf * 0.3), 2.0)) * fe); }
    /* Runde 8 (Pr\xFCfer r12, Video): beim Anschlag ein wei\xDFer Block in Notenbreite auf der Linie, etwa 0,25 s */
    if (age < 0.3) { float kwb = uAct[j].y / (1.2 + clamp(1.0 - age / 0.45, 0.0, 1.0)) * (glut ? 0.45 : (uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.5 : 1.0)));   /* Runde 45 (Pr\xFCfer r51: Teich-Kern fast wei\xDF 12,5 bis 17 pt, Referenz Thema 4 etwa 5): Teich-Block halb so breit */   /* Runde 42 (Pr\xFCfer r47: Kristall-Kern fast wei\xDF 10,5 bis 18 pt, Referenz Thema 5 8,7 bis 13,7): Kristall-Block schmaler */   /* Runde 39 (Pr\xFCfer r45: frischer Glut-Kern fast wei\xDF 13 bis 14,5 pt, Referenz Thema 3 bis 8,7): Block schmaler (vorher 0,62) */   /* Runde 33: Glut-Block schmaler (vorher 0,78) */   /* Runde 30 (Pr\xFCfer r36: der in Runde 29 verbreiterte Kern war 3 pt \xFCber der Linie 22,5 bis 34 pt breit, Referenz 6 bis 14 pt; vorher 12,5 bis 17,5): zur\xFCck auf die Breite von Runde 26; Pr\xFCfer r35 hatte 6 pt \xFCber der Linie gemessen, wo der Kern schon schmaler ist */   /* Runde 26 (Pr\xFCfer r32: Glut-Trefferkern zu breit und reinwei\xDF, Referenz Thema 3 etwa 22 pt warmwei\xDF 255/255/220) */ blk += (1.0 - smoothstep(kwb * 0.42, kwb * 0.56, dx)) * (1.0 - smoothstep(0.12, 0.3, age)); }
    if (age < 0.5) { float wp = age * vS.x * 0.35, ww = exp(-pow((dx - wp) / (6.0 + age * 30.0), 2.0)) * (1.0 - age / 0.5); wave += ww; wc += uActCol[j] * ww; }
  }
  /* Lichtwelle \xFCber die ganze Linie, wenn ein Teil geschafft ist */
  if (uSweep < 1.2) { float sx = uSweep * vS.x * 1.4 - vS.x * 0.2; float sw = exp(-pow((vP.x - sx) / (vS.x * 0.08), 2.0)) * (1.0 - uSweep / 1.2); wave += sw * 2.0; wc += mix(uUi, vec3(1.0), 0.5) * sw * 2.0; }
  if (vP.y < yb) {
    /* Feuersaum \xFCber die ganze Linie: links in der Farbe der linken Hand, rechts der rechten, mit flackernden Zungen */
    vec3 side = mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.32, 0.68, u));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.5, 0.58, 1.0), 0.75 * (1.0 - smoothstep(0.06, 0.2, abs(u - 0.5))));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.95, 0.5, 0.29), 0.85 * smoothstep(0.15, 0.45, side.r - side.b));   /* Runde 52: linker Saum goldorange statt lachsrot */   /* Runde 51 (Pr\xFCfer 50: Mondnacht-Band in der Mitte 40 bis 60 % Farbton 252 bis 353, oft rosa aus Orange und Blau gemischt; Referenz Thema 6 und 7 etwa 230 bis 233 blaulavendel): zwischen den H\xE4nden blaulavendel */   /* Runde 46 (Pr\xFCfer r52: Teich-Linie rechts graugr\xFCn #5A745F, Referenz Thema 4 \xFCber die ganze Breite lavendel #8D65BF): im Teich Grundfarbe Violett, Gr\xFCn nur \xFCber gr\xFCnen Anschl\xE4gen */
    float bnT = (uScene > 2.5 && uScene < 3.5) ? bn2 : bn;   /* Runde 44 (Pr\xFCfer r50: gr\xFCner Teich-Hof zu breit, Vorschlag halber Radius): im Teich folgen Saum und Hof der halb so breiten Glocke */
    float gh = flames ? uGlowH * (glut ? 0.8 : 1.0) * (1.0 + (glut ? 0.45 : 0.7) * boost) * (0.5 + 1.25 * fl * fl) : uGlowH * (0.2 + 0.2 * bnT) * (0.85 + 0.3 * fl);   /* ohne Flammen: schmaler Lichtsaum */
    float bk = glut ? 0.22 + 0.78 * clamp(bn, 0.0, 1.0) : 1.0; gh *= bk;   /* Runde 15 (Pr\xFCfer r20, Referenz Thema 3: zwischen den Noten 4 pt \xFCber der Linie R 90 bis 158, 8 pt R 60 bis 100; App R 255 \xFCber 20 pt): Glut brennt hoch nur an klingenden Tasten, dazwischen ein schmaler Saum */
    float h = (yb - vP.y) / max(1.0, gh);
    float g = clamp(1.0 - h, 0.0, 1.0); g = g * g;
    vec3 gc = mix(mix(uUi, side, 0.75), bc / max(0.001, boost), clamp(boost, 0.0, 1.0));
    a = 0.6 * g * (0.55 + 0.45 * g) * (1.0 + (glut ? 0.5 : 1.5) * clamp(boost, 0.0, 1.5)); c = gc * a;   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53; eigene Ebenenpr\xFCfung im laufenden Spiel: ohne die Linienebene 40 bis 0 pt L 65 statt 75, Linienzone 38 statt 97 bis 152 bei 3 pt; Lichtstern, Lichts\xE4ule, Staub und Akkordbogen \xE4ndern kaum etwas): Glut-Flamme \xFCber klingenden Tasten niedriger (0,7 auf 0,45 je Glocke) und leiser (0,85 auf 0,5), der Saum zwischen den T\xF6nen bleibt */   /* Runde 33 (Pr\xFCfer r39: Glut-Anschlag 3 pt \xFCber der Linie 36 bis 37 pt wei\xDF, Referenz Thema 3 16 bis 22 pt; ohne die Linienebene 17 bis 23 pt): Glut-Lichtsaum \xFCber dem Anschlag weniger \xFCberstrahlt */
    if (!flames) { float bq = clamp(bnT, 0.0, 1.0); a = 0.6 * g * (0.55 + 0.45 * g) * (0.5 + ((uScene > 2.5 && uScene < 3.5) ? 0.7 : (uScene > 3.5 ? 1.0 : 1.5)) * bq);   /* Runde 58 (Pr\xFCfer 57 A4): Kristall-Lichtsaum \xFCber klingenden Tasten 1,5 auf 1,0 */ c = mix(side, bc / max(0.001, boost), clamp(boost, 0.0, 1.0)) * a * 0.8; a *= 0.25; }   /* Runde 35 (Ebenen einzeln abgeschaltet: im Teich macht der Saum \xFCber der Taste etwa 15 pt der Kernbreite, das helle Gr\xFCn z\xE4hlt schnell als wei\xDF): Teich-Saum \xFCber der Taste halb so stark */   /* Runde 17 (Pr\xFCfer r23: Glocken 23 bis 26 pt bei 13,5 pt Note): Saum nur \xFCber der eigenen Taste, dazwischen dunkel */   /* Runde 6: Licht dazugeben statt den Grund grau zu \xFCberdecken */
    /* 6.5.0 nach Referenz: Flammenzungen \xFCber die ganze Breite (etwa 15 bis 23 pt), mit hellem Fu\xDF und Lichthof */
    if (uFx > 0.5 && !flames) {
      float d = yb - vP.y;
      float halo = (exp(-d / (uGlowH * 0.16)) * ((uScene > 2.5 && uScene < 3.5) ? 0.34 : (uScene > 3.5 ? 0.48 : 0.6)) + exp(-d / (uGlowH * 0.5)) * 0.14) * (0.35 + ((uScene > 2.5 && uScene < 3.5) ? 0.25 : (uScene > 3.5 ? 0.3 : 0.65)) * clamp(bnT, 0.0, 1.0));   /* Runde 57: in Kristall \xFCber klingenden T\xF6nen nur wenig st\xE4rker als dazwischen (0,3 statt 0,65), Linienzone 3/5/10 pt war 168/167/125 gegen Referenz Thema 5 117/99/78 */   /* Runde 35: im Teich \xFCber der Taste kaum st\xE4rker als dazwischen */   /* Runde 17: zwischen den Noten nur ein Drittel */
      c += side * halo * ((uScene > 0.5 && uScene < 1.5) ? 0.6 + 0.4 * exp(-d / 4.0) : 1.0);   /* nur Licht, deckt nichts ab */   /* Runde 51: in Mondnacht \xFCber 5 pt etwas leiser (Hof links zu hoch und flach) */
      if (uScene > 3.5) c += mix(side, vec3(1.0, 0.9, 0.95), 0.3) * (1.0 - exp(-d / 2.0)) * 0.12 * exp(-d / 20.0);   /* Runde 58 (Pr\xFCfer 57 A4, eigene Ebenenpr\xFCfung im Lauf: ohne Linienebene Linie 3/5/10 pt 42/43/50 statt 134/124/94, satt-hell 0 bis 40 pt 8 statt 20 %; Funken, S\xE4ule, Staub und Schilder \xE4ndern die Linie wenig): der blasse, breite Schein \xFCber der ganzen Linie (reicht bis etwa 20 pt) fast halb so hell, er macht den Dunst zwischen den T\xF6nen; der satte Violettsaum dicht an der Linie bleibt */
      if (uScene > 3.5) { float hq = clamp(bh * 1.2, 0.0, 1.0),   /* Runde 58 (Pr\xFCfer 57 A4, Vorschlag S\xE4ulen und orangen Hof um ein Drittel leiser): Hof neben klingenden Noten ein Drittel leiser (0,3/0,2 auf 0,2/0,14); dazu nach der zweiten eigenen Serie (Linie 3/5 pt noch 130/112, satt-hell 0 bis 40 pt 20 %) der satte Violettsaum zwischen den T\xF6nen 0,34 auf 0,26 und der Lichtsaum dicht an der Linie 0,6 auf 0,48 */   /* Runde 57: Hof neben klingenden Noten leiser und niedriger (0,5 bei 11 pt Abfall auf 0,3 bei 8 pt, Fu\xDF 0,24 auf 0,2), siehe Glocke oben */ hv = (0.2 * exp(-d / 8.0) + 0.14 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d), vb = 0.26 * exp(-d / 3.5) * smoothstep(0.6, 2.0, d);   /* Runde 50 (fairer Vergleich nach Runde 49: 0 bis 40 pt im Mittel 18,2 gegen Referenz Thema 5 21,1 %): Hof und Saum ein F\xFCnftel kr\xE4ftiger, der Hof reicht etwas h\xF6her */
        c += mix(vec3(0.4, 0.25, 1.0), bhc / max(0.001, bh), smoothstep(0.1, 0.45, hq)) * vb * (1.0 - 0.8 * clamp(bn, 0.0, 1.0)) + bhc / max(0.001, bh) * hv * hq * 0.9; a = max(a, max(vb * 0.8, hq * hv * 0.55)); }   /* Runde 49 (Pr\xFCfer r55: satt-helle Pixel 0 bis 40 pt Kristall 14,8 gegen Referenz Thema 5 21,1 %; eigene Zonenmessung: zwischen den Noten 2 bis 3 pt 10 gegen 53 bis 57 % sattes Violett, neben blauen Noten 5 bis 12 pt Referenz 90 %): schmaler satter Violettsaum \xFCber der Linie und ein knapper Hof in Notenfarbe neben klingenden Noten */
      if (uScene > 2.5 && uScene < 3.5) c += mix(side, vec3(0.86, 0.9, 1.0), 0.3) * 0.05 * exp(-d / 9.0) * smoothstep(0.2, 1.2, d) * (1.0 - clamp(boost, 0.0, 1.0));   /* Runde 51 (Pr\xFCfer 50: Teich-Linie Zeilenmedian 1,5/3/5/10 pt ab Linienmitte 151 bis 157 / 129 bis 135 / 95 bis 107 / 65 bis 70, Referenz Thema 4 139/112/87/54): Saum ab 3 pt leiser */
      if (uScene > 2.5 && uScene < 3.5) { float nb = 1.0 - clamp(boost, 0.0, 1.0), sv = 0.15 * exp(-d / 1.2) + 0.05 * exp(-d / 6.0); c += uLc * sv * (0.4 + 0.6 * nb);   /* Runde 50 (eigene Messung nach Runde 49: in manchen Bildern 2 bis 4 pt 10 bis 25 \xFCber Referenz Thema 4): Saum ein Viertel leiser */ a = max(a, 0.25 * exp(-d / 6.0) * nb); }   /* Runde 49 (Pr\xFCfer r55: Teich-Linie dicht \xFCber dem Kern zu hell und blass #C3AFEC, dar\xFCber zu dunkel, Referenz Thema 4 #A082C3; eigene Zeilenmessung ab Kernoberkante 1,5/2/2,5/3/4 pt App 107/109/106/98/87 bl\xE4ulich #656794, Referenz 139/131/119/112/91 lila #9477B6): Saum direkt \xFCber dem Linienrand voller und lila, der k\xFChle Grund dort leicht zur\xFCckgenommen; \xFCber klingenden Tasten bleibt es wie bisher */   /* Runde 44 (Pr\xFCfer r50: Teich-Saum zwischen den Noten 3/5/7 pt 93/66/50, Referenz Thema 4 113/87/73): Grundsaum \xFCber die ganze Breite etwas voller, nicht am Anschlag */   /* Runde 42 (Pr\xFCfer r47 und eigene Messung Serienbilder: Kristall-Saum zwischen den Noten 3/5/10 pt 80 bis 130/59 bis 99/44 bis 88, Referenz Thema 5 117/99/78): Saum ab 2 pt \xFCber der Linie etwas voller */
      if (uScene > 0.5 && uScene < 1.5) { float hq = clamp(bh * 1.3, 0.0, 1.0), hv = (0.035 * exp(-d / 8.0) + 0.6 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d);   /* Runde 52 (Pr\xFCfer 51: links 10/20 pt zu hoch, satt-hell 3 bis 40 pt 26,8 gegen 42,5 bis 43,5 %): Hof bei 10 bis 20 pt ein Viertel bis zwei F\xFCnftel leiser, bis 8 pt voller */   /* Runde 51 (Pr\xFCfer 50: Hof links zu hoch und flach, 3/10/20 pt 170 bis 191 / 123 bis 179 / 79 bis 164, Referenz 182 bis 206 / 101 bis 125 / 67 bis 97): Hof ab 5 pt etwa halb, dicht an der Linie etwas voller */
        vec3 nwc = bwc / max(0.001, bw), nhc = bhc / max(0.001, bh); float pw = smoothstep(0.3, 0.6, max(nwc.r, max(nwc.g, nwc.b)) - min(nwc.r, min(nwc.g, nwc.b))), ph2 = smoothstep(0.3, 0.6, max(nhc.r, max(nhc.g, nhc.b)) - min(nhc.r, min(nhc.g, nhc.b)));   /* Runde 51: wo orange und blaue Noten zusammen leuchten, wird die Mischfarbe rosa; dort bleibt das Band blaulavendel */
        nhc = mix(vec3(0.5, 0.58, 1.0), nhc, ph2);
        float wz = smoothstep(0.05, 0.35, bw) * smoothstep(0.15, 0.45, nwc.r - nwc.b);
        nhc = mix(nhc, vec3(0.95, 0.5, 0.29), 0.92 * smoothstep(0.15, 0.45, nhc.r - nhc.b)); nwc = mix(nwc, vec3(0.95, 0.5, 0.29), 0.9 * smoothstep(0.15, 0.45, nwc.r - nwc.b));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Hof und Band \xFCber orangen Noten rotoranger, der breite Teil des Hofs (ab 8 pt) gut halb so stark */   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot Farbton 11, Referenz Thema 6 und 7 goldorange 27 bis 35): Hof und Band \xFCber orangen Noten goldorange */   /* Runde 52 (Pr\xFCfer r58: Hof pastell, S\xE4ttigung 0,51 gegen 0,72): sattes Orange */
        c += mix(mix(vec3(0.42, 0.53, 1.0), vec3(0.88, 0.9, 1.0), 0.6 * exp(-d / 1.2)), nwc, max(smoothstep(0.08, 0.5, bw) * 0.85 * pw, wz * 0.97)) * (0.34 * exp(-d / 4.0) + 0.26 * exp(-d / 10.0) * (1.0 - 0.9 * wz)) * (0.88 + 0.24 * fl) * 1.65 * mix(1.0, 0.45, clamp(bn, 0.0, 1.0));
        c += vec3(0.62, 0.74, 1.0) * exp(-d / 2.2) * (0.2 + 0.26 * smoothstep(0.45, 0.7, u)) * (1.0 - 0.6 * clamp(bn, 0.0, 1.0));   /* Runde 55 (Pr\xFCfer r61 A8: Mondnacht 3 pt \xFCber der Linie Zeilenmedian 155, Referenz Thema 6 und 7 173 und 193, Vorschlag Band 2 bis 5 pt anheben): hellblauwei\xDFer Saum direkt an der Linie links kr\xE4ftiger (0,08 auf 0,2), rechts fast wie bisher (0,42 auf 0,46); \xFCber klingenden Tasten bleibt er ged\xE4mpft, die Wei\xDFbegrenzung am Anschlag gilt weiter */   /* Runde 51: direkt an der Linie heller, \xFCber den blauen Noten rechts mehr (Referenz 3 pt 170 bis 178) */   /* Runde 51 (Pr\xFCfer 50: Bandfarbe 0,46/0,3/1,0 Farbton 254, Referenz 230 bis 233; rechts an der Linie 3 pt 123 bis 130, Referenz 170 bis 178): Band blaulavendel, direkt an der Linie heller, der breite Teil reicht weniger hoch */   /* \xFCber der eigenen Taste so stark wie bisher, sonst wird der Anschlagstern unten breiter (Profil 5/7 pt Mondnacht 7,5/4,5 auf 9,5/7 pt) */
        c += vec3(0.09, 0.15, 0.035) * (1.0 - smoothstep(1.5, 3.5, d)) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Pr\xFCfer r62 A6: Mondnacht 1,5/3 pt Zeilenmedian 177/168 gegen Referenz Thema 6 205/181 und Thema 7 198/203; Farbe dort Lavendelwei\xDF #E1CCF9 und #D8C1F9, bei uns Magenta #FEAFFF mit zu wenig Gr\xFCn): Band 0 bis 3 pt vor allem im Gr\xFCnkanal anheben, das macht Magenta zu Lavendel; ab 5 pt aus, die kalte Farbe bleibt Rand */
        c += nhc * hv * hq * 0.65; a = max(a, hq * hv * 0.7); }   /* Runde 54 (Pr\xFCfer r60 A4: Mondnacht-Hof 8 bis 22 pt neben orangen Noten weiter pastell #F99775 bis #D5775F, L 149 bis 184, hellstes Viertel fast wei\xDF; Referenz Thema 7 #833F41 L 84, hellstes Viertel #F2814B S\xE4ttigung 0,69; satt-hell 0 bis 40 pt 37,2 gegen 29 bis 30 %): linker Saum, Hof und Band \xFCber orangen Noten in #F2814B statt Goldgelb, der Hof neben klingenden Noten etwa halb so stark (1,25 auf 0,65), der weite Lichthof des Mondnacht-Sterns schmaler (13,5 auf 30) */   /* Runde 49 (Pr\xFCfer r55: satt-helle Pixel 0 bis 40 pt \xFCber der Linie Mondnacht 17,3 gegen Referenz Thema 7 41 bis 42 %; eigene Zonenmessung: zwischen den Notengruppen 0 % gegen 70 bis 100 % sattes Violett bei 2 bis 12 pt, neben orangen Noten 16 bis 20 pt 30 gegen 66 bis 74 %, neben blauen 12 bis 20 pt 8 bis 34 gegen 90 %): Band zwischen den Noten sattes Violett statt Lavendelwei\xDF bis etwa 12 pt, nur direkt an der Linie hell, der \xDCbergang zur Notenfarbe kurz, damit kein breiter rosa Streifen entsteht; neben klingenden Noten ein satter Hof in Notenfarbe bis etwa 30 pt, der den blauen Grund dort zur\xFCcknimmt, damit Orange nicht rosa wird */   /* Runde 41 (Pr\xFCfer r47, Referenz Thema 6 und 7: \xFCber die ganze Breite ein violett-wei\xDFes Leuchtband, Zeilenmedian 1,5/3/5/10/15 pt etwa 205/180/145/110/90; App 140/81/65/54): Mondnacht-Linie breit und hell */   /* Runde 48 (eigene Messung r54: Mondnacht 0 bis 40 pt \xFCber der Linie satt-hell 17 gegen Referenz Thema 7 43 %, der Hof um orange Noten war rosa #EE9BA0, weil das violette Leuchtband darunter lag; in Thema 7 f\xE4rbt sich das Band \xFCber klingenden Noten in deren Farbe): das Band nimmt \xFCber klingenden Tasten deren Farbe an */
      /* Funkeln \xFCber der Linie: Kristall scharfe kleine Sterne, Mondnacht feiner Glitzerstaub, der langsam steigt */
      vec2 gp = vec2(vP.x, d + (uScene < 1.5 ? uTime * 9.0 : 0.0)); vec2 gc = floor(gp / 11.0); float gh2 = hash(gc + 3.7);
      float tw = 0.5 + 0.5 * sin(uTime * (3.0 + 5.0 * gh2) + gh2 * 40.0);
      if (gh2 > (uScene > 3.5 ? 0.95 : 0.96)) {   /* Runde 53: Glitzer \xFCber der Linie auf etwa ein Viertel */
        vec2 o = hash2(gc) * 11.0, dq = gp - gc * 11.0 - o; float rr = length(dq);
        float st = uScene > 3.5 ? exp(-rr * rr * 0.9) + 0.6 * exp(-abs(dq.x) * 1.6) * exp(-abs(dq.y) * 0.35) * exp(-rr * 0.25) + 0.6 * exp(-abs(dq.y) * 1.6) * exp(-abs(dq.x) * 0.35) * exp(-rr * 0.25) : exp(-rr * rr * 0.7);
        float fa = st * tw * exp(-d / (uGlowH * 0.9)) * (0.55 + 0.45 * clamp(boost, 0.0, 1.0));
        c += mix(side, vec3(1.0), 0.6) * fa;
      }
      c += mix(rc, vec3(rings), 0.12) * 0.85 * ((uScene > 2.5 && uScene < 3.5) ? 0.45 + 0.55 * smoothstep(3.0, 9.0, d) : 1.0);   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Teich-Hof L \xFCber 200 3 pt \xFCber der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenen einzeln abgeschaltet: der Hof kommt aus der Linienebene): Ringe dicht an der Linie leiser */   /* Runde 35 (Pr\xFCfer r41: Teich-Anschlag 3 pt \xFCber der Linie 40 bis 44 pt wei\xDF, Nachbart\xF6ne verschmelzen zu 110 pt, Referenz Thema 4 15 pt; eigene Zeilenmessung: die wei\xDFlichen Ringe machen die Breite): Ringe in satter Notenfarbe und dunkler als der Kern */   /* Ringe in Notenfarbe, aufgehellt */
    }
    if (uFx > 0.5 && flames) {
      float d = yb - vP.y, Hf = glut ? uGlowH * (0.2 + 0.6 * clamp(bn, 0.0, 1.2)) : uGlowH * 0.85 * (1.0 + 0.35 * clamp(boost, 0.0, 1.5));
      float n = fbm(vec2(vP.x * 0.075, d * 0.05 - uTime * 2.1)) * 0.75 + 0.25 * noise(vec2(vP.x * 0.21 + 7.0, d * 0.11 - uTime * 3.3));
      float tongue = n - d / Hf * 0.85;
      float fl2 = smoothstep(0.02, 0.2, tongue);
      vec3 fcol = mix(side * vec3(0.9, 0.55, 0.6), mix(side, vec3(1.0, 0.9, 0.75), 0.35), exp(-d / 5.0));
      /* Runde 58 (Pr\xFCfer 57 A3, Vorschlag Flammen klingender T\xF6ne um ein Viertel senken): Glut-Flammenzungen \xFCber klingenden Tasten ein F\xFCnftel niedriger (0,75 auf 0,6 je Glocke) */
      float halo = exp(-d / (uGlowH * (glut ? 0.1 + 0.22 * clamp(bn, 0.0, 1.0) : 0.55))) * 0.52;   /* Runde 58 (Pr\xFCfer 57 A3, Glut diesig): Glut-Lichtsaum (Flammenebene) ein F\xFCnftel niedriger, der Lichthof \xFCber klingenden Tasten reicht 10 statt 13,5 pt hoch */   /* Pr\xFCfer Runde 1: Lichthof 12 bis 20 pt \xFCber der Linie deutlich heller */
      if (glut) {   /* Runde 39 (Pr\xFCfer r45: zwischen den Noten Zeilenmedian 1,5/3/5/7 pt \xFCber der Linie L 167/170/112/43 lachsrosa #FF8677, harte Kante bei 5 bis 7 pt; Referenz Thema 3 106/82/65/54/43 tiefrot #CB423A): zwischen den Noten ein tiefroter Saum, der weich ausl\xE4uft; \xFCber klingenden Tasten bleiben die Zungen */
        float bq = clamp(bn, 0.0, 1.0);
        fl2 = mix((0.45 * exp(-d / 2.5) + 0.6 * exp(-d / 9.0)) * (0.7 + 0.6 * n) * 0.95, fl2, bq);
        fcol = mix(vec3(0.66, 0.3, 0.26), fcol, bq);
      }
      c = max(c, side * halo) + fcol * fl2 * (0.58 + 0.24 * fl);
      a = clamp(max(a, max(halo, fl2 * 0.95)), 0.0, 1.0);
      if (glut) c *= mix(vec3(0.68, 0.45, 0.41), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 40 (Pr\xFCfer r46: Helligkeit passt, Farbe #F2281F S\xE4ttigung 0,87 gegen Referenz Thema 3 #AA423A 0,66, wirkt neonrot): weniger satt */
    }
    c += wc * 0.5 * exp(-(yb - vP.y) / 5.0) * uFx * ((glut || uScene > 3.5) ? 0.3 : (uScene > 2.5 ? 0.5 : 1.0));   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie im Lauf 1,5/3/5/10 pt 166/144/107/72 gegen Referenz Thema 4 151/112/87/55): auch im Teich l\xE4uft die Lichtwelle nach dem Anschlag halb so hell */   /* Runde 58: Lichtwelle in Glut und Kristall 0,5 auf 0,3, Linienblitz farbig 0,6 auf 0,45 */   /* Runde 57 (Pr\xFCfer 56 A1 und A7, Linienzone im laufenden Spiel zu hell; eigene Ebenenpr\xFCfung Kristall: ohne Linienebene 3 pt etwa 55 statt 130 bis 175): die seitlich laufende Lichtwelle nach jedem Anschlag in Glut und Kristall halb so hell */
    c += (glut ? vec3(1.0, 0.96, 0.82) : vec3(1.0)) * clamp(blk, 0.0, 1.0) * exp(-(yb - vP.y) / 2.5) * 0.75;   /* der wei\xDFe Block strahlt knapp \xFCber die Linie */
    /* 6.5.0: oben weich auslaufen, sonst sieht man die Kante des Lichtbands als Stufe */
    if (uScene > 2.5 && uScene < 3.5) { float dd = yb - vP.y, lm = dot(c, vec3(0.3, 0.59, 0.11)), cap = mix(mix(mix(0.55, 0.18, clamp(boost * 1.3, 0.0, 1.0)), 1.0, clamp(bn2, 0.0, 1.0)), 0.4, smoothstep(3.0, 7.0, dd)); c *= min(1.0, cap / max(0.001, lm)) * mix(0.7, 0.55, smoothstep(1.0, 7.0, dd));   /* Runde 59 (Pr\xFCfer 58 A7: Teich-Linie 3/5/10 pt 130/99/74 gegen Referenz Thema 4 112/87/55, Ziel 118/92/60, Vorschlag Grundschein bei 5 bis 10 pt um ein F\xFCnftel senken): Grundschein dicht an der Linie 0,7 statt 0,85, nach oben bis 0,55 */   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie 3/5/10 pt 144/107/72 gegen Referenz Thema 4 112/87/55, Ziel etwa 118/92/60; eingefrorene Anschl\xE4ge: die Helligkeitsgrenze greift bei 3 pt nicht, dort tr\xE4gt der Grundschein vor Ringen und Blitz den Gro\xDFteil): Teich-Grundschein \xFCber der Linie 15 % leiser */
      float ndT = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndT = min(ndT, abs(vP.x - uAct[j].x)); }
      float capW = mix(0.3, 1.0, exp(-pow(ndT / 2.0, 2.0))), mWT = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mWT - capW) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndT / 26.0, 2.0))); }   /* Runde 55 (Pr\xFCfer r61 A1; eigene Ebenenpr\xFCfung nach dem ersten Schritt: der Stern tr\xE4gt nichts mehr bei, fast wei\xDF 3 pt \xFCber der Linie entsteht aus Linienschein und Ring-Funken zusammen, ohne Linie 4 bis 7,5 pt, mit 17,5 bis 27): das Teich-Linienlicht \xFCber der Linie darf nur dicht an der Anschlagmitte (etwa 2 pt) wei\xDF sein, im Umkreis von etwa 26 pt wird nur sein Wei\xDFanteil abgezogen, die Farbe bleibt; vor den Ringen, die bleiben unver\xE4ndert */   /* Runde 44 (Ebenen einzeln \xFCber die Farbe abgeschaltet: nur ohne Linienebene schrumpft der gr\xFCne Hof, Median etwa 18 statt 22 bis 25 pt; Pr\xFCfer r50: hell 25,5 bis 35 pt, Referenz Thema 4 17 bis 20): neben der klingenden Taste h\xE4lt die Linienebene ihr Licht dicht an der Linie stark zur\xFCck, \xFCber der Taste und zwischen den Noten bleibt es */   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Hof 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenenpr\xFCfung: der Hof kommt aus der Linienebene): auch dicht an der Linie neben der eigenen Taste h\xF6chstens halb hell */   /* Runde 35 (Pr\xFCfer r41: Teich-Anschlag 3 pt \xFCber der Linie 40 bis 44 pt hell, eigene Ebenenpr\xFCfung: ohne die Linienebene 24 pt; das helle Gr\xFCn des Saums z\xE4hlt als wei\xDF): im Teich ist der Saum ab 2 pt \xFCber der Linie h\xF6chstens halb hell */   /* Runde 44 (Pr\xFCfer r49: hell 3 pt \xFCber der Linie rechts 24,5 bis 55 pt, Referenz Thema 4 17 bis 19; die Grenze folgte der beim Anschlag verbreiterten Glocke): Grenze nur noch \xFCber der eigenen Taste offen */
    if (uScene > 2.5 && uScene < 3.5 && uFx > 0.5) { float dd = yb - vP.y, rq = clamp(rw, 0.0, 1.2) * smoothstep(0.3, 1.3, dd) * (1.0 - smoothstep(7.0, 10.0, dd)), mR0 = min(c.r, min(c.g, c.b)); c += mix(rwc / max(0.001, rw), vec3(0.94, 0.95, 1.0), 0.7) * rq * 1.3; a = max(a, clamp(rq, 0.0, 1.0) * 0.85);
      float ndR = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndR = min(ndR, abs(vP.x - uAct[j].x)); }   /* Runde 58 (Pr\xFCfer 57 A5: teich_1 bei 24,50 s gr\xFCner Ton 3 pt \xFCber der Linie 29,5 pt mintwei\xDF #CDFFC3, Referenz Thema 4 h\xF6chstens 15,1; eigene Pr\xFCfung angehalten bei 24,30 bis 25,05 s: ohne Linienebene 3,5 pt, ohne den Ringanteil der Linie 5 bis 13,5 statt 14,5 bis 23 pt, ohne Linienblitz kaum anders): der Ringanteil der Linie darf nahe klingender T\xF6ne (etwa 26 pt) den kleinsten Kanal nicht \xFCber den Stand davor und 0,3 heben, Wei\xDF nur in 2 pt um die Tonmitte; Ringform und Farbe bleiben */
      float capR = max(mR0, mix(0.3, 1.0, exp(-pow(ndR / 2.0, 2.0)))), mR = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mR - capR) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndR / 26.0, 2.0))); }   /* Runde 51: helle Ringe und Spritzer liegen \xFCber der Grenze */
    if (uFx > 0.5 && flA > 0.004) { float d = yb - vP.y; vec3 fcl = flCs / max(0.001, flWs); float mF0 = min(c.r, min(c.g, c.b));   /* Runde 52 (Pr\xFCfer r58 Video): Linienblitz strahlt nur knapp \xFCber die Linie, farbig statt wei\xDF (der Anschlagstern bleibt schmal), nur Licht, deckt nichts ab */
      float kfl = min(1.0, 0.55 / max(0.05, dot(fcl, vec3(0.3, 0.59, 0.11)))) * (glut ? 0.9 : ((uScene > 2.5 && uScene < 3.5) ? 0.28 : 1.0)), hol =   /* Runde 58 (Pr\xFCfer 57 A5): Teich-Linienblitz \xFCber der Linie 0,28 statt 0,4 */ 1.0 - 0.85 * smoothstep(1.2, 3.5, d) * clamp(flK / max(flA, 0.001), 0.0, 1.0);   /* helle Handfarben (Teich-Gr\xFCn) ged\xE4mpft; \xFCber der Anschlagmitte ab etwa 2 pt ausgespart, dort sitzt der schmale Stern, so wird der fast wei\xDFe Kern nicht breiter */
      /* Runde 57 (Pr\xFCfer 56 A7 und A1, Glut und Kristall im laufenden Spiel zu hell an der Linie): Linienblitz in Glut und Kristall farbig 40 % leiser, der kurze wei\xDFe Kern bleibt */
      c += mix(fcl, vec3(1.0), 0.12) * flA * (1.4 * exp(-d / 2.4) + 0.35 * exp(-d / 7.0)) * kfl * hol * ((glut || uScene > 3.5) ? 0.45 : 1.0) + vec3(1.0) * flK * ((uScene > 2.5 && uScene < 3.5) ? 0.0 : 0.3) * exp(-d / 1.0);
      if (uScene > 2.5 && uScene < 3.5) { float ndF = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndF = min(ndF, abs(vP.x - uAct[j].x)); }   /* Runde 57 (Pr\xFCfer r62 A4: Teich-Akkord A, H, C 3 pt \xFCber der Linie auf 37,5 pt fast wei\xDF, Referenz Thema 4 h\xF6chstens 15; eigene Ebenenpr\xFCfung: ohne Linienebene zerf\xE4llt der Block in Einzelkerne, Noten, Funken, Strahl und Stern \xE4ndern wenig): der Linienblitz darf zwischen den T\xF6nen den kleinsten Kanal nicht \xFCber den Stand davor und nicht \xFCber 0,3 heben, nur in 2 pt um jede Tonmitte bleibt Wei\xDF; Ringe unver\xE4ndert */
        float capF = max(mF0, mix(0.3, 1.0, exp(-pow(ndF / 2.0, 2.0)))), mF = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mF - capF) * smoothstep(0.4, 1.4, d)); } }   /* Teich: kein wei\xDFer Anteil \xFCber der Linie (fast wei\xDF 3 pt \xFCber der Linie sonst \xFCber Thema 4) */
    if (glut || (uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float nd = 999.0, nw = 16.0; vec3 ncol = vec3(1.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dj = abs(vP.x - uAct[j].x); if (dj < nd) { nd = dj; nw = uAct[j].y; ncol = uActCol[j]; } }
      if (uScene < 3.5) { float wN = exp(-pow(nd / max(4.0, nw * 0.6), 2.0)) * 0.85, mx = max(c.r, max(c.g, c.b)); c = mix(c, ncol / max(0.001, max(ncol.r, max(ncol.g, ncol.b))) * mx, wN); }   /* Runde 54 (eigene Ebenenpr\xFCfung Mondnacht: der Kern entsteht aus Linie, Note und Funken zusammen, blaues Band plus orange Note gibt Wei\xDF): in Glut und Mondnacht nimmt das Linienlicht \xFCber dem Anschlag die Farbe des n\xE4chsten Tons an, bei gleicher Helligkeit */
      if (uScene > 3.5) c *= mix(mix(0.9, 0.62, smoothstep(1.0, 8.0, yb - vP.y)), 1.0, exp(-pow(nd / 3.0, 2.0)));   /* Runde 59 (Pr\xFCfer 58 A4: Kristall-Linie 3/5/10 pt 133/127/90 gegen Referenz Thema 5 117/99/78, Ziel 3/5 pt um 120/105; eigene Ebenenpr\xFCfung eingefroren: ohne Linienebene 44/40/43 statt 120/99/75, ohne Noten 113/94/69, ohne Funken 116/95/68): das ganze Linienlicht \xFCber der Linie dicht an der Linie 0,9, nach oben bis 0,62, an der Tonmitte (etwa 3 pt) unver\xE4ndert, der Kern bleibt */
      float cap = mix(uScene > 3.5 ? 0.5 : 0.36, 1.0, exp(-pow(nd / (uScene > 3.5 ? 8.0 : 2.0), 2.0))), mW = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mW - cap) * smoothstep(0.4, 1.4, yb - vP.y) * exp(-pow(nd / 26.0, 2.0))); }   /* Runde 55 (Pr\xFCfer r61 A8: Mondnacht 3 pt \xFCber der Linie Zeilenmedian Serienbilder 155 statt 175, Standbild 141 statt 169, Referenz Thema 6 und 7 173 und 193): die Wei\xDFbegrenzung aus Runde 54 wirkte \xFCber die ganze Breite und nahm dem hellblauwei\xDFen Linienschein zwischen den Noten das Licht; sie gilt jetzt nur noch im Umkreis von etwa 26 pt um klingende T\xF6ne, der Kern wird dadurch nicht breiter */   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden) (Pr\xFCfer r60 A3: Kristall-Akkord, drei Treffer verschmelzen zu 50 pt Wei\xDF, Schilder kaum lesbar): \xFCber der Linie darf das Linienlicht nur dicht an der Anschlagmitte wei\xDF werden (Glut und Mondnacht etwa 2 pt, Kristall wie bisher etwa 8 pt je Ton), daneben wird nur der Wei\xDFanteil abgezogen, die Farbe bleibt; bei Akkorden z\xE4hlt je Ort der n\xE4chste Ton, so addieren sich die Kerne nicht; Kosten: eine kurze Schleife \xFCber die klingenden T\xF6ne, nur im schmalen Linienstreifen */
    float topf = smoothstep(0.0, yb * 0.42, vP.y); c *= topf; a *= topf;
  } else {
    float y = (vP.y - yb) / max(1.0, uFz);
    vec3 band = mix(mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.3, 0.7, u)), uMid, 0.35 * (1.0 - abs(u - 0.5) * 2.0));
    if (glut) band *= mix(vec3(0.68, 0.43, 0.39), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 39: der Linienrand zwischen den Noten tiefrot wie der Saum dar\xFCber, der d\xFCnne helle Kern bleibt (Referenz Thema 3) */
    if (uScene > 2.5 && uScene < 3.5) band = mix(band * 0.8, vec3(0.6, 0.42, 0.8), 0.55);   /* Runde 51 (Pr\xFCfer 50: 1,5 pt ab Linienmitte 151 bis 157, Referenz Thema 4 139): Linienrand etwas leiser */   /* Runde 49 (Pr\xFCfer r55, Kern satter): Linienrand im Teich weniger t\xFCrkis, satter lila */   /* Runde 47 (Pr\xFCfer r53: Teich-Linie 1,5 pt \xFCber der Mitte L 116 bis 128 #6C6F9B bis #816FB9, Referenz Thema 4 150 #A082C3): Linienrand heller und satter lavendel */ if (uScene > 0.5 && uScene < 1.5) band = mix(band, vec3(0.9, 0.86, 1.0), 0.35);   /* Runde 41 (Pr\xFCfer r47: Teich-Linie 1,5 pt \xFCber der Mitte Zeilenmedian 189, Referenz Thema 4 141): Linienrand leiser, der wei\xDFe Kern bleibt */
    band = mix(band, glut ? vec3(1.0, 0.88, 0.86) : vec3(1.0, 0.97, 1.0), 0.94 * (1.0 - smoothstep(0.16, 0.4, abs(y - 0.5))));   /* Runde 8 (Pr\xFCfer r12): Kern 2 bis 3 pt fast wei\xDF statt 1 px */
    bool tch = uScene > 2.5 && uScene < 3.5;
    band += bc * 0.6 * (tch ? clamp(bn / max(boost, 0.001), 0.0, 1.0) : 1.0) + wc * 0.9 * uFx * (tch ? 0.5 : 1.0);   /* Runde 58 (Pr\xFCfer 57 A5, eingefrorener Anschlag ohne Lichtwelle 1,5 pt 154 statt 161): im Teich l\xE4uft die Lichtwelle auch in der Linie halb so hell */   /* Runde 39: im Teich f\xE4rbt der Anschlag die Linie nur \xFCber der eigenen Taste */
    band += (glut ? vec3(1.0, 0.9, 0.77) : vec3(1.0)) * clamp((glut || tch) ? bn : boost, 0.0, 1.0) * 0.7 * (1.0 - smoothstep(0.0, 0.5, abs(y - 0.5)));   /* Runde 27 (Pr\xFCfer r33: Glut-Kern 24 bis 26 pt reinwei\xDF, Ziel etwa 12 pt #FFE6C4): in Glut nur \xFCber der eigenen Taste und warm */   /* Runde 7 (Video): an der angeschlagenen Taste gl\xFCht die Linie wei\xDF */
    if (uScene > 0.5 && uScene < 1.5) band += vec3(0.09, 0.15, 0.035) * smoothstep(0.5, 0.2, y) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Pr\xFCfer r62 A6): die 1,5-pt-Zeile liegt noch im oberen Linienrand, dort derselbe gr\xFCnlastige Lavendel-Hub */
    band = mix(band, glut ? vec3(1.0, 0.97, 0.86) : vec3(1.0), clamp(blk, 0.0, 1.0));
    if (flA > 0.004) { vec3 fcl = flCs / max(0.001, flWs); float flB = flA * (tch ? 0.6 : 1.0); band = max(band, mix(fcl * 1.15, vec3(1.0), clamp(0.3 + 0.7 * flK / max(flA, 0.001), 0.0, 1.0) * (0.55 + 0.45 * (1.0 - smoothstep(0.1, 0.5, abs(y - 0.5))))) * flB + band * (1.0 - flB)); }   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie 1,5 pt im Lauf 166 gegen Referenz Thema 4 151; eingefrorener Anschlag: 1,5 pt 172 bis 176 statt 132 ohne Treffer): im Teich leuchtet die Linie beim Anschlag seitlich nur 60 % */   /* Runde 52 (Pr\xFCfer r58 Video): die Linie selbst leuchtet beim Anschlag seitlich auf, au\xDFen in Handfarbe, zur Mitte wei\xDF (auch ohne Effektstufe, kostet nur ein paar Rechenschritte) */
    c = band; a = 1.0;
  }
  gl_FragColor = vec4(c, a);
}`,nb=$i(qn,"attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),ib=`
uniform float uTime, uGain;
varying vec2 vP; varying vec2 vS; varying vec3 vCol; varying vec4 vInfo;   /* Alter, Zufall, St\xE4rke, h\xE4lt */
${gs}
void main(){
  float h = 1.0 - vP.y / max(1.0, vS.y);           /* 0 an der Linie, 1 oben */
  float age = vInfo.x, sd = vInfo.y, st = vInfo.z;
  float grow = clamp(age / 0.45, 0.0, 1.0);
  if (h > grow) discard;
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5);
  float acc = 0.0;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sway = (noise(vec2(h * 2.2 - uTime * 0.7 + sd * 9.0 + fk * 3.1, fk)) - 0.5) * 1.3 * h;
    float wdt = 0.10 + 0.22 * h * (0.6 + 0.4 * noise(vec2(h * 3.0 + fk, uTime * 0.5 + sd)));
    float tw = 0.55 + 0.45 * sin(h * 9.0 - uTime * 3.0 + fk * 2.1 + sd * 5.0);   /* das Band dreht sich: mal breit, mal Kante */
    acc += exp(-pow((x - sway) / (wdt * (0.35 + 0.65 * tw)), 2.0)) * (0.5 + 0.5 * tw) * (1.0 - fk * 0.22);
  }
  float fade = (1.0 - smoothstep(0.35, 1.0, h / max(0.01, grow))) * smoothstep(0.0, 0.06, h + 0.02);
  float a = acc * fade * st * 0.34 * uGain * (1.0 - smoothstep(0.72, 1.0, abs(x)));   /* Runde 8: seitlich weich auslaufen, sonst harte Kante am Rand der Fl\xE4che */
  vec3 vc = mix(vCol, vec3(1.0), 0.18);
  if (uGain > 1.5) { vc = mix(vc, vec3(1.0, 0.8, 0.34), 0.8 * smoothstep(0.15, 0.45, vCol.r - vCol.b)); vc = mix(vc, vec3(0.45, 0.52, 1.0), smoothstep(0.05, 0.22, h) * 0.9); a *= mix(0.6, 1.0, smoothstep(0.2, 0.45, h)); }   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot, links 10/20 pt bei Dreikl\xE4ngen zu hoch): Fu\xDF goldorange, Zungen ein Viertel leiser */   /* Runde 51 (Pr\xFCfer 50: Mondnacht links 20 pt Zeilenmedian bis 164, Referenz Thema 6 und 7 67 bis 97; eigene Probe ohne Schleier: 150 auf 113): in Mondnacht (nur dort ist die Verst\xE4rkung 1,8) die Zungen nur am Fu\xDF in Notenfarbe, dar\xFCber k\xFChles Violettblau und etwas durchscheinender */
  gl_FragColor = vec4(vc * a, 0.0);
}`,rb=$i(qn,"attribute vec4 aCol; attribute vec4 aInfo; varying vec4 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),sb=`
uniform float uTime, uStyle;
varying vec2 vP; varying vec2 vS; varying vec4 vCol; varying vec4 vInfo;
float dh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  float d = vS.y - vP.y, age = vInfo.x, seed = vInfo.z;
  bool mn = uStyle > 0.5 && uStyle < 1.5, th = uStyle > 2.5 && uStyle < 3.5, gl = uStyle > 1.5 && uStyle < 2.5;
  float cs = mn ? 3.6 : (th || gl ? 4.3 : 4.8), vy = mn ? 15.0 : (th ? 19.0 : 27.0), den = mn ? 0.88 : (th ? 0.75 : (gl ? 0.8 : 0.42));
  float x = vP.x - vS.x * 0.5 + 1.6 * sin(d * 0.13 + seed * 6.0 + uTime * 0.9);
  float wx = 9.0 + 0.62 * d, env = exp(-pow(x / wx, 2.0)) * exp(-d / ((mn || gl) ? 24.0 : 16.0)) * smoothstep(2.5, 7.0, d) * (0.5 + 0.5 * exp(-age / 0.6));
  float sum = 0.0, sw = 0.0;
  for (int L = 0; L < 2; L++) {
    float fL = float(L);
    vec2 g = vec2(x + fL * cs * 0.5, d - uTime * vy * (1.0 + 0.45 * fL) + seed * 41.0 + fL * 17.0), ci = floor(g / cs), cf = g - ci * cs;
    float h = dh(ci + vec2(seed * 13.0, fL * 7.1));
    if (h < den * env * (mn ? 1.0 : gl ? 0.3 : 0.2)) {   /* Runde 55: Glut-Staub (runde Punkte) 0,8 auf 0,3, die Funkenstriche \xFCbernehmen */   /* Runde 54 (Pr\xFCfer 54 A5: Glut 19 und Mondnacht 18 Lichtpunkte je Treffer gegen Referenz Thema 3 40 bis 55 und Thema 7 42): in Glut und Mondnacht wieder etwa so viele K\xF6rner wie vor Runde 53, aber kleiner, sch\xE4rfer, \xF6fter wei\xDF blitzend und enger im Kegel \xFCber dem Treffer (Abklingen 24 statt 34 pt) */   /* Runde 53 (Pr\xFCfer 53: Video 62 %, \u201Edie App zerfasert in Kleinteile\u201C; eigene Z\xE4hlung kleiner heller Einzelflecken \xFCber der Linie): Funkenstaub auf etwa ein Viertel, die K\xF6rner gr\xF6\xDFer und weicher, nur wenige blitzen */   /* Runde 50 (Pr\xFCfer r56: weniger matte Glimmpunkte): Staub um ein Drittel lichter, au\xDFer in Mondnacht (dort Glitzerstaub wie Thema 6 und 7) */
      vec2 o = (0.3 + 0.4 * vec2(dh(ci + 3.1), dh(ci + 8.7))) * cs; float r0 = (mn || gl) ? mix(0.45, 0.8, dh(ci + 5.5)) : mix(0.75, 1.2, dh(ci + 5.5)), rr = length(cf - o);
      float tw = 0.5 + 0.5 * sin(uTime * (5.0 + 9.0 * dh(ci + 1.7)) + 40.0 * h), gs = exp(-rr * rr / (r0 * r0));
      sum += gs * (0.55 + 0.45 * tw) * (0.6 + 0.4 * env);
      sw += gs * step(mn ? 0.45 : gl ? 0.6 : 0.85, dh(ci + 9.9)) * pow(tw, mn ? 4.0 : 6.0) * (0.55 + 0.45 * env);   /* Runde 50 (Pr\xFCfer r56: helle Funken fehlen, Mondnacht 13 gegen Thema 6/7 91/123): knapp die H\xE4lfte der Staubk\xF6rner (Mondnacht sieben Zehntel) blitzt beim Funkeln kurz wei\xDF auf */
    }
  }
  vec3 c = gl ? mix(vCol.rgb, vec3(1.0, 0.82, 0.5), 0.6) : mix(vCol.rgb, vec3(1.0), mn ? 0.6 : 0.5);
  float a = sum * vCol.a * 1.25;
  gl_FragColor = vec4(c * a + (gl ? vec3(1.0, 0.93, 0.78) : vec3(0.95, 0.97, 1.0)) * min(sw, 1.0) * vCol.a * 1.6, a);
}`,ab=`
attribute vec4 aP; attribute vec4 aV; attribute vec4 aCol;   /* Mitte, Gr\xF6\xDFe, Art | Richtung, Streckung | Farbe, Deckkraft */
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  vec2 q = position.xy * 2.0 - 1.0; vHeat = aV.w;   /* Runde 50: Hitze des Funkenkopfs */
  float kind = aP.w, sz = aP.z, sk = step(9.5, aV.z), str = sk > 0.5 ? aV.z - 10.0 : max(1.0, aV.z);   /* Runde 55: Funkenstrich schmaler (0,7) */
  vec2 dir = length(aV.xy) > 0.001 ? normalize(aV.xy) : vec2(0.0, -1.0), nrm = vec2(-dir.y, dir.x);
  vec2 off = kind < 0.5 ? dir * q.y * sz * str + nrm * q.x * sz * (sk > 0.5 ? 0.7 : 1.0) : (kind > 2.5 && kind < 3.5 ? vec2(q.x, q.y * 0.42) * sz : (kind > 3.5 ? vec2(q.x, q.y * 0.4) * sz : q * sz));   /* Runde 51: Art 4 = flacher Wellenring im Teich */   /* Runde 52: Fl\xE4che h\xF6her (0,4 statt 0,3), passt zur h\xF6heren Ellipse */
  vSz = sz; vQ = q; vCol = aCol; vKind = kind + 0.3 * sk; vStr = str;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aP.xy + off, 0.0, 1.0);
}`,ob=`
uniform float uBl;
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  float r = length(vQ), a, wh = 0.0;
  if (vKind > 0.2 && vKind < 0.5) { float uh = 1.0 - 1.0 / vStr, hd = exp(-(vQ.x * vQ.x * 4.0 + pow((vQ.y - uh) * vStr, 2.0) * 4.0)), tl = exp(-vQ.x * vQ.x * 5.0) * pow(clamp((vQ.y + 1.0) / (uh + 1.0), 0.0, 1.0), 1.5) * step(vQ.y, uh);
    a = min(1.0, hd * (1.0 + 1.7 * vHeat) + 1.0 * tl); wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 55 (Pr\xFCfer 55 A5, Referenz Thema 3): feiner leuchtender Strich, hinten dunkel, vorn heller Kopf */
  else if (vKind < 0.5) { float dh = vQ.y * vStr - (vStr - 1.0), hd = exp(-(vQ.x * vQ.x + dh * dh) * 6.0); a = min(1.0, hd * (1.0 + 1.7 * vHeat)) + 0.4 * exp(-vQ.x * vQ.x * 10.0) * smoothstep(-2.0 * vStr + 1.0, 0.0, dh) * step(dh, 0.0) * (1.0 - 0.35 * vHeat);
    wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 50 (Pr\xFCfer r56: Funken zu matt, Spitze L \xFCber 200 Glut 11 gegen Thema 3 44): hei\xDFe Funken mit wei\xDFgl\xFChendem, randlos hellem Kopf (deckt auch bei 1 pt Gr\xF6\xDFe ein ganzes Pixel) und farbigem Schweif */   /* Runde 8 (Pr\xFCfer r12: Funken wie Kommas): runder heller Kopf, kurze feine Spur dahinter */
  else if (vKind < 1.5) { float an = atan(vQ.y, vQ.x), ray = pow(abs(cos(an * 4.0)), 40.0) * (0.6 + 0.4 * pow(abs(cos(an * 2.0)), 6.0));
    a = ray * exp(-r * 1.6) * 1.2 + exp(-r * r * 40.0) * 0.9; }   /* Stern mit 8 Strahlen */   /* Runde 51 (Pr\xFCfer r57: Anschlagkern als Fleck statt Stern; eigene Ebenenpr\xFCfung an frischen Anschl\xE4gen mit angehaltener Bildschleife: ohne Funken fast wei\xDF 3 pt \xFCber der Linie Mondnacht 6,5 statt 13,5 pt, Teich 6,5 statt 19,5 pt): der Blitzstern beim Anschlag mit kleinem Kern (vorher etwa 10 pt fast wei\xDF) und d\xFCnneren, l\xE4ngeren Strahlen */
  else if (vKind < 2.5) a = exp(-r * r * 7.0);                                                     /* Lichtpunkt */
  else if (vKind < 3.5) a = exp(-pow((r - 0.85) / 0.06, 2.0));                                      /* Ring auf der Linie */
  else { vec2 P = vec2(vQ.x, vQ.y * 0.4) * vSz; float A = 0.86 * vSz, B = A * 0.22, e = length(vec2(P.x / A, P.y / B)), g = length(vec2(P.x / (A * A), P.y / (B * B))) / max(e, 0.001), dd = (e - 1.0) / max(g, 0.001);
    float k1 = exp(-dd * dd / 0.22), k2 = exp(-dd * dd / 0.9);   /* Runde 55 (Pr\xFCfer r61 A7: Ringlinien 2 bis 2,5 pt dick gegen Ref 4 etwa 1 pt, Zeilenanteil L \xFCber 140 bei 6 pt 63 gegen 29 %): Linie etwa 0,9 pt, klar und hell, kaum Saum; die drei Ringe liegen weiter auseinander (siehe hit), damit sie auch oben und unten getrennt lesen */
    a = (min(1.1, k1 * 2.0) + 0.12 * k2) * (P.y < 0.0 ? 1.0 : 0.8) * mix(0.4, 1.0, smoothstep(2.0, 7.0, abs(P.x))) * (1.0 - 0.85 * uBl); wh = 0.38 * k1; }   /* Runde 55: heller Kern */   /* Runde 54 (eigene Sichtpr\xFCfung: mit der alten Abblendung blieben von den inneren Ringen nur seitliche Haken wie < >): \xFCber dem Notenfu\xDF nur noch auf 40 % und nur in der Mitte (2 bis 7 pt), damit die Ellipsen ringsum geschlossen lesen */   /* Runde 54: Linienkern etwas leiser und weniger wei\xDF (Ziel Band 0 bis 40 pt L \xFCber 220 unter 4 %; gr\xFCne Ringe lagen im Kern \xFCber 220) */   /* Runde 54: Ellipse flach (H\xF6he 0,205 der Breite statt 0,36, au\xDFen knapp 10 pt hoch), Farbsaum schmaler und leiser, damit die eng liegenden Scheitel nicht zu einem Band verschmelzen; der untere Bogen liegt jetzt \xFCber der Linie und ist fast so hell wie der obere; die Abblendung \xFCber dem Notenfu\xDF an die kleineren Ringe angepasst (siehe unten) */   /* Runde 53c (Koordinator nach Pr\xFCfer r59 A1 und A8: Teich-Anschlag flau, satt-hell 40 bis 0 pt \xFCber der Linie 1,2 gegen Referenz Thema 4 4,0 %; Vorschlag Teich-Anschlag satt violett): Ringe in satter Notenfarbe statt fast wei\xDF; nur der d\xFCnne Linienkern (etwa 1,3 pt) ist leicht aufgehellt und tr\xE4gt L um 200, beidseits je etwa 1 pt satter Farbsaum (S\xE4ttigung \xFCber 0,4, hellster Kanal \xFCber 200), damit die Linien als farbige Wasserringe lesen und nicht als wei\xDFer Brei */   /* Runde 52 (Pr\xFCfer r58: Linien \xFCber L 200): Ellipse h\xF6her (0,36 statt 0,3 der Breite, Scheitel etwa 12 pt \xFCber der Linie), Strich etwas kr\xE4ftiger und heller */   /* \xFCber dem Kern (Lichts\xE4ule, Notenfu\xDF) treten die Ringe zur\xFCck, sonst lagen ihre flachen Scheitel als wei\xDFer Balken 3 bis 6 pt \xFCber der Linie */   /* Runde 51 (Pr\xFCfer r57: Teich-Ringe nicht als Ringe lesbar, 4 pt \xFCber der Linie springt Thema 4 zwischen 185 bis 217 und 80 bis 110, die App f\xE4llt glatt ab; Vorschlag Ellipsenlinien 1 bis 1,5 pt stark, 40 bis 60 pt breit, Kern \xFCber L 200): scharfe Ellipsenlinie mit fester Strichst\xE4rke von etwa 1,5 pt in Punkten, unabh\xE4ngig von der Gr\xF6\xDFe, Linienkern auf etwa L 200 begrenzt (eigene Messung im Ringtest 197 bis 207), die untere H\xE4lfte vor den Tasten etwas leiser; im Leuchten-Durchgang fast aus (uBl) */
  a *= vCol.a;
  vec3 cc = vKind > 3.5 ? clamp(mix(vec3(dot(vCol.rgb, vec3(0.3, 0.59, 0.11))), vCol.rgb, 1.6), 0.0, 1.0) : vCol.rgb;   /* Runde 53c: Wellenringe (Art 4) mit kr\xE4ftiger ges\xE4ttigter Notenfarbe und ohne den Grundanteil Wei\xDF */
  gl_FragColor = vec4(mix(cc, vec3(1.0), max(wh, vKind > 0.5 && vKind < 1.5 ? 0.55 : (vKind > 3.5 ? 0.0 : (vKind > 0.2 && vKind < 0.5 ? 0.06 : 0.25)))) * a, 0.0);
}`,yf=$i(qn,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),lb=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), b = vP.y / max(1.0, vS.y);   /* b: 1 an der Note, 0 oben */
  float dp = (1.0 - b) * vS.y, tw = mix(0.62, 1.0, smoothstep(0.0, 12.0, dp)); x /= tw;   /* Runde 28 (Pr\xFCfer r34: Spur begann 1,6 Noten breit mit harter Kante \xFCber der Note, wirkte wie ein Balken): unten auf Notenbreite verj\xFCngt und weich angesetzt */
  float a = (exp(-pow(abs(x) / 0.68, 4.0)) * 0.8 + exp(-x * x * 10.0) * 0.25) * pow(b, 1.4) * mix(0.45, 1.0, smoothstep(0.0, 5.0, dp)) * vCol.a;   /* Runde 14 (Pr\xFCfer r19: Spur nur 3,5 bis 4 pt breit): so breit wie die Note, seitlich weich */
  gl_FragColor = vec4(vCol.rgb * a, 0.0);
}`,cb=`
uniform float uTime;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, St\xE4rke */
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), h = 1.0 - vP.y / max(1.0, vS.y);
  float core = exp(-x * x * 40.0), soft = exp(-x * x * 5.0);
  float fl = 0.85 + 0.15 * sin(uTime * 23.0 + vS.x) * sin(uTime * 7.0 + h * 9.0);
  float cw = smoothstep(0.3, 0.85, vCol.a);   /* Runde 11 (Pr\xFCfer r16: F\xE4den zwischen den Noten): der helle Kern geh\xF6rt nur zum frischen Anschlag, danach bleibt eine weiche S\xE4ule */
  core = exp(-x * x * 9.0);   /* Runde 22 (Pr\xFCfer r28: 3 pt breite Lichtnadel bis 100 pt hoch, wirkt wie ein Laserstrich; Referenz Thema 3: notenbreite weiche S\xE4ule): Kern breiter, k\xFCrzer und leiser */
  float a = (core * 0.42 * cw * pow(1.0 - h, 2.2) + soft * 0.22) * pow(1.0 - h, 1.8) * vCol.a * fl;
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), core * 0.25) * a, 0.0);
}`,ub=$i(qn,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),hb=`
uniform float uRay, uTime, uHalo;
float fh1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 q = (vP - vS * 0.5) / (vS * 0.5) * 1.3; float r = length(q), an = atan(q.y, q.x);   /* Runde 8 (Pr\xFCfer r12, Naht in der Linie): Fl\xE4che 30 % gr\xF6\xDFer, Rand l\xE4uft auf null aus statt hart abzuschneiden */
  float win = (1.0 - smoothstep(0.9, 1.3, abs(q.x))) * (1.0 - smoothstep(0.85, 1.3, abs(q.y)));
  float ray = pow(abs(cos(an * 4.0)), 60.0) * (0.12 + 0.88 * pow(abs(cos(an * 2.0)), 6.0));   /* Runde 38 (Pr\xFCfer r44: Strahlen 15 bis 20 pt \xFCber der Linie 2,5 bis 8,5 pt breit, Referenz 0,5 bis 1,8): Strahlen d\xFCnner */   /* Runde 17 (Pr\xFCfer r23: schr\xE4ge Strahlen benachbarter Noten kreuzten sich zu einem X und machten an der Linie eine Lichtwand): Schr\xE4gstrahlen schwach, senkrecht und waagerecht bleiben */
  if (uHalo > 0.3 && uHalo < 0.45) ray *= mix(0.35, 1.0, smoothstep(0.3, 0.6, abs(sin(an))));   /* Runde 40: in Glut die waagerechten Arme an der Linie leiser (frischer Kern zu breit) */
  float rpt = length(vec2(q.x * vS.x, (q.y + 0.12) * vS.y) * 0.5 / 1.3), cut = 1.0 - smoothstep(9.0, uRay > 1.25 ? 19.0 : 16.0, rpt);   /* Runde 39 (Pr\xFCfer r45: Strahlen bei 25 bis 30 pt noch L 153 bis 185, Referenz Thema 5 bei 12 pt hell, ab 20 pt weg, Spezifikation 1.5: 8 bis 16 pt): alle Strahlen enden bei etwa 16 pt */
  float hit0 = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), kc = (0.95 + 0.35 * hit0) / max(vCol.a, 0.5);   /* Runde 51 (Pr\xFCfer r57: Anschlagkern als Fleck statt Stern, fast wei\xDF 3 pt \xFCber der Linie Teich 6 bis 11 pt gegen Thema 4 0,9, Mondnacht 6 bis 13 gegen Thema 6/7 4,2/9,2; eigene Ebenenpr\xFCfung: ohne Anschlagstern fast wei\xDF 0 bis 8 pt\xB2 statt 95 bis 155): Kern, runder Fleck und Hof wachsen beim frischen Anschlag nur noch um ein Drittel statt auf das Doppelte, der Blitz geht in die Strahlen */
  float rbw = uHalo < 0.3 ? 120.0 : (uHalo > 0.7 ? 85.0 : 30.0);   /* Runde 51: runder Lichtfleck in Teich und Mondnacht etwa halb so breit (er trug den breiten fast wei\xDFen Fleck) */
  float aR = ray * exp(-r * 2.6 / uRay) * 1.4 * uRay * cut, aB = exp(-r * r * rbw) * 1.3 * kc, a = aR + aB + exp(-q.y * q.y * 900.0) * exp(-abs(q.x) * 2.2) * 0.8;   /* Runde 50: aR = nur die Strahlen (f\xFCr den Blitz) */   /* Runde 6: Kristall und Mondnacht mit l\xE4ngeren Sternstrahlen (Referenzbilder 5 und 7) */
  /* Runde 6 (Video-Messlatte): wei\xDFgl\xFChender Kern, wo die Note die Taste trifft, sitzt knapp \xFCber der Linie */
  float hit = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), fan = 0.0, fel = 1.0, fwr = 0.0;
  float qy = q.y + 0.12, hc = exp(-(q.x * q.x * mix(80.0, 70.0, hit) / ((uRay > 1.1 && uRay < 1.25) ? 2.3 : 1.0) * (uHalo < 0.45 ? (uHalo > 0.3 ? mix(0.8, 2.0, hit) : mix(1.9, 2.6, hit)) : 1.0) + qy * qy * mix(20.0, 15.0, hit)) * (uRay > 1.25 ? 2.1 : 1.0))   /* Runde 47 (Pr\xFCfer r53: Glut-Anschlag hell (L \xFCber 200) 3 pt \xFCber der Linie 13 bis 15 pt, Referenz Thema 3 18 bis 22, Vorschlag 4 pt breiter): Glut-Kern etwa ein Viertel breiter */   /* Runde 39 (Pr\xFCfer r45: fast wei\xDF 3 pt \xFCber der Linie, Glut frisch 13 bis 14,5 pt, Referenz Thema 3 bis 8,7; Teich 13 bis 20, Referenz Thema 4 bis 16,4): der frische Kern wird beim Anschlag schmaler statt breiter */   /* Runde 37 (Pr\xFCfer r43, fast wei\xDF 3 pt \xFCber der Linie: Glut Median 12,5 pt, Teich bis 32,5; Referenz Thema 3 3 bis 9, Thema 4 5 bis 16): Kern in Glut und Teich schmaler */   /* Runde 36 (Pr\xFCfer r42: Mondnacht-Kern 12 bis 16 pt, Referenz Thema 7 23 bis 29, Thema 6 12 bis 22): in Mondnacht breiter */   /* Runde 35 (Pr\xFCfer r41, eigene dichte Messung: Glut im Median 19 pt, beim frischen Anschlag bis 36 pt): der Kern w\xE4chst beim Anschlag kaum noch */   /* Runde 33 (Pr\xFCfer r39: 3 pt \xFCber der Linie 30 bis 37 pt wei\xDF, Referenz Thema 3 bis 5 16 bis 22 pt; eigene Ebenen-Pr\xFCfung: allein dieser Kern macht die Breite): Kern schmaler, Strahlen und F\xE4cher bleiben */   /* Runde 19 (Pr\xFCfer r25, Video: wei\xDFgl\xFChender Fleck etwa eine Tastenbreite und mehr): beim frischen Anschlag Kern rund 20 pt breit, danach wieder knapp */, hh = exp(-(q.x * q.x * (uHalo < 0.3 ? 55.0 : ((uRay > 1.1 && uRay < 1.25) ? 30.0 : 24.0)) + qy * qy * 10.0));   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Teich-Hof L \xFCber 200 3 pt \xFCber der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19): Teich-Hof schmaler */   /* Runde 18 (Pr\xFCfer r24: heller Fleck 400 bis 570 pt\xB2 statt 90 bis 180 pt\xB2): Hof 40 % kleiner */
  float hcS = 0.0;   /* Runde 55 (Pr\xFCfer r61 A1: Teich-Anschlag wei\xDF, fast wei\xDF 3 pt \xFCber der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 h\xF6chstens 15, meist unter 5; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfu\xDF selbst \xFCber die ganze Breite fast wei\xDF): auch im Teich ist der wei\xDFe Kern ein runder Lichtpunkt wie in Glut und Mondnacht (Runde 54), die Sternform bleibt als Schein in Notenfarbe, die Haarstrahlen beginnen erst ab 5 bis 9 pt */
  { float fxp = q.x * vS.x * 0.5 / 1.3, fyp = -q.y * vS.y * 0.5 / 1.3;   /* in Punkten, y nach oben ab Linienmitte */
    float glc = (uHalo > 0.3 && uHalo < 0.45) ? 1.0 : 0.0; float wxc = uHalo > 0.7 ? 4.2 : (uRay > 1.25 ? 13.0 : (glc > 0.5 ? 8.0 : (uHalo < 0.3 ? 2.8 : 5.5))), wyc = uHalo > 0.7 ? 5.5 : (uRay > 1.25 ? 6.0 : (glc > 0.5 ? 6.0 : (uHalo < 0.3 ? 4.0 : 5.0)));   /* Runde 51 (Pr\xFCfer r57, Vorschlag Kern 3 bis 4 pt): Sternkern in Teich (5,0 auf 2,8) und Mondnacht (7,5 auf 4,2) schmaler */
    float stc = pow(abs(fxp) / wxc, 0.7) + pow(abs(fyp - 1.0) / wyc, 0.7); hc = exp(-stc * stc * 1.1);
    if (glc > 0.5 || uHalo > 0.7 || uHalo < 0.3) { hcS = hc; hc = exp(-(fxp * fxp + (fyp - 2.0) * (fyp - 2.0)) / 3.2); } }   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden): in Glut und Mondnacht ist der wei\xDFe Kern ein runder Lichtpunkt (etwa 2 pt Halbmesser, Mitte 2 pt \xFCber der Linie), die bisherige Sternform bleibt als Schein in Notenfarbe */   /* Runde 49 (Pr\xFCfer r55: Anschlag als wei\xDFer Block mit flacher Oberkante, fast wei\xDF bei 1/3/5/7/9 pt \xFCber der Linie Glut 17/12,5/12,5/12/9,5 pt, Mondnacht 31,5/23,5/22,5/22/20; Referenz Thema 3 15/5/1,4/1,4/0, Thema 5 27/10/6/2/2, Thema 7 23/20/13/4/2): der Kern ist jetzt ein spitzer Stern (Sternkurve statt Ellipse), breit an der Linie und nach oben spitz auslaufend; Glut am spitzesten, Mondnacht am breitesten */
  /* Runde 18 (Pr\xFCfer r24, Referenzbilder 3 und 5, Video): beim frischen Anschlag ein F\xE4cher aus feinen Funkenlinien, 15 bis 25 pt nach oben */
  float hitF = max(hit, uRay > 1.25 ? 0.6 : (uRay > 1.1 ? 0.6 : 0.0));   /* Runde 51 (Pr\xFCfer r57: Thema 5 und 7 zeigen feine Strahlen um 15 pt): Mondnacht klingend 0,6 statt 0,45 */   /* Runde 48 (Referenz Thema 5 und 7: auch eine klingende Note tr\xE4gt an der Linie einen kleinen wei\xDFen Kern mit feinen Haarstrahlen, nicht nur der frische Anschlag): in Kristall und Mondnacht bleibt der Stern leiser stehen und funkelt langsam */
  if (hitF > 0.02) {
    vec2 fp = vec2(q.x * vS.x, -qy * vS.y) * 0.5 / 1.3;   /* in Punkten, y nach oben */
    float sd = floor(uTime * (hit > 0.02 ? 7.0 : 3.0));
    /* Runde 38 (Spezifikation 1.5: Anschlag als Stern mit 12 bis 16 feinen Strahlen und hellem Kern; Pr\xFCfer r44: Strahlenkrone statt Haarstrahlen): 14 Haarstrahlen rundum, etwa 1 pt breit, 8 bis 16 pt lang, nach unten leiser */
    bool lg = uHalo < 0.3 || uHalo > 0.7; float nr = lg ? 12.0 : 14.0, ofs = lg ? 0.5 : 0.0;   /* Runde 51 (Pr\xFCfer r57: Licht in 6 bis 8 lange Haarstrahlen verlagern): Teich und Mondnacht 12 Strahlen um eine halbe Teilung gedreht, also 6 obere bei 15, 45 und 75 Grad, 11 bis 20 pt lang */
    float rp = length(fp), an2 = atan(fp.x, fp.y), stp = 6.2831853 / nr, kr = floor(an2 / stp + 0.5 - ofs) + ofs, dang = an2 - kr * stp;
    float dd = abs(sin(dang)) * rp, rl = lg ? 11.0 + 9.0 * fh1(kr + 3.0 + sd * 0.37) : (8.0 + 8.0 * fh1(kr + 3.0 + sd * 0.37)) * (uRay > 1.25 ? 1.5 : 1.0);
    fel = smoothstep(0.35, 0.62, abs(fp.y) / max(rp, 0.001));   /* Runde 40 (Pr\xFCfer r46: frischer Glut-Kern fast wei\xDF 6,5 bis 12,5 pt, weil die flachen Strahlen direkt an der Linie wei\xDF sind): Strahlen unter etwa 30 Grad leiser und in Notenfarbe */
    fan = exp(-dd * dd * 3.5) * exp(-rp / rl) * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 || uHalo < 0.3 ? smoothstep(5.0, 9.0, rp) : smoothstep(3.0, 7.0, rp)) * (fp.y > 0.0 ? 1.0 : 0.35) * (0.6 + 0.4 * fh1(kr + 11.0 + sd)) * (uRay > 1.25 ? 2.3 : (lg ? 1.9 : 1.5)) * mix(0.3, 1.0, fel);
    fan *= hitF * cut;
    fwr = smoothstep(9.0, 13.0, rp) * smoothstep(0.55, 0.8, abs(fp.y) / max(rp, 0.001));   /* Runde 54 (Pr\xFCfer r60 A2): in Glut und Mondnacht beginnen die Haarstrahlen erst ab etwa 5 bis 9 pt, so bleiben um den Lichtpunkt keine wei\xDFen Zacken, das Licht sitzt in den langen Strahlen */   /* Runde 50 (Pr\xFCfer r56: zu wenig Spitzlicht, aber kein wei\xDFer Block): wei\xDF aufgl\xFChen d\xFCrfen nur die steilen Haarstrahlen ab etwa 11 pt Abstand (mit 7 pt und allen Winkeln wurde der frische Kristall-Kern 16 pt breit fast wei\xDF) */
  }   /* Runde 14 (Pr\xFCfer r19: heller Hof 43 bis 60 pt statt 22 bis 30 pt): wei\xDFer Kern nur noch eine Tastenbreite, Hof etwa zwei Tastenbreiten in voller Notenfarbe */   /* Runde 9 (Pr\xFCfer r13, Video): wei\xDFer Kontakt etwa 1,5 Tasten breit, Hof in Notenfarbe */   /* etwa eine Tastenbreite wei\xDF, schmaler Lichthof in Notenfarbe (breiter gab milchigen Schleier) */
  /* Runde 35 (Pr\xFCfer r41, Referenz Thema 5: Lichtstern mit feinen Strahlen statt Flammenzunge): in Kristall und etwas leiser in Mondnacht ein scharfes Sternkreuz aus vier d\xFCnnen Strahlen und kurzen Schr\xE4gstrahlen, beim frischen Anschlag l\xE4nger */
  float kst = uRay > 1.25 ? 1.0 : (uRay > 1.1 ? 0.8 : 0.0);
  if (kst > 0.0) { float sl = mix(3.2, 2.2, hit), d1 = (q.x + qy) * 0.7071, d2 = (q.x - qy) * 0.7071;
    a += kst * (exp(-q.x * q.x * 700.0) * exp(-abs(qy) * sl) * 1.1 + exp(-qy * qy * 900.0) * exp(-abs(q.x) * sl * 1.3) * 0.55 + (exp(-d2 * d2 * 1100.0) * exp(-abs(d1) * 6.5) + exp(-d1 * d1 * 1100.0) * exp(-abs(d2) * 6.5)) * 0.4) * (0.55 + 0.45 * hit) * cut * (uRay > 1.25 ? 1.6 : 1.0); }   /* Runde 48 (Pr\xFCfer r54: Kristall-Anschlag als wei\xDFer Klumpen, fast wei\xDF 152 bis 164 pt\xB2 auf 15 bis 18 pt, Referenz Thema 5 33 bis 65 pt\xB2 auf 29 bis 32 pt, keine Haarstrahlen erkennbar): Kern halb so gro\xDF und farbiger, Sternstrahlen kr\xE4ftiger */
  /* Runde 50 (Pr\xFCfer r56: zu wenig Spitzlicht, L \xFCber 220 auf der B\xFChne 0,17 bis 0,48 % gegen Referenzen 0,48 bis 2,24 %; der spitze Sternkern aus Runde 49 bleibt): beim frischen Anschlag etwa 0,1 s ein wei\xDFer Blitz, eine feine Lichtnadel ab 5 bis 8 pt nach oben (unter 1 pt breit) und wei\xDF aufgl\xFChende Strahlen; der Kern selbst wird dabei nicht breiter */
  float fla = smoothstep(0.3, 0.85, hit), ndl = 0.0;
  if (fla > 0.01) { float nx = q.x * vS.x * 0.5 / 1.3, ny = -qy * vS.y * 0.5 / 1.3;
    ndl = fla * exp(-nx * nx / 0.25) * smoothstep(5.0, 8.0, ny) * exp(-max(ny - 6.5, 0.0) / (uRay > 1.1 ? 12.0 : 9.0)) * cut; }
  vec3 col = mix(vCol.rgb, vec3(1.0), 0.1) * a + (vec3(1.0) - vCol.rgb) * 0.5 * fla * aR * smoothstep(0.25, 0.6, r) + mix(vCol.rgb, vec3(1.0), uRay > 1.25 ? 0.8 : 0.92) * hc * (uHalo < 0.3 ? 2.2 : (uRay > 1.25 ? mix(3.4, 2.6, hit) : 3.0)) * kc + vCol.rgb * hcS * 0.8 * kc + vCol.rgb * hh * uHalo * kc + mix(vCol.rgb, vec3(1.0), mix(mix(0.12, 0.5, fel), 0.75, fla * fwr)) * fan * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 ? 4.2 : 3.0) + vec3(1.0) * ndl * 1.2;   /* Runde 50: Blitz f\xE4rbt nur die Strahlen au\xDFerhalb des Kerns wei\xDF (erste Fassung machte bei 3 bis 7 pt einen 17 pt breiten wei\xDFen Fleck) */   /* Runde 12 (Pr\xFCfer r17: Schein pastellig): Strahlen und Hof in Notenfarbe, wei\xDF nur der Kern */   /* Runde 7: ohne Bloom etwas hei\xDFer im Kern */
  gl_FragColor = vec4(col * vCol.a * win, 0.0);   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden): Sternform als Schein in Notenfarbe (0,8), das Licht geht in die Haarstrahlen (Glut und Mondnacht 3,0 auf 4,2) */
}`;function Sf(){let n=Math.ceil(Il.length/4),r=document.createElement("canvas");r.width=512,r.height=64*n;let s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.textAlign="center",s.textBaseline="alphabetic",s.font="600 44px Outfit, Schibsted, system-ui",s.lineJoin="round",Il.forEach((o,l)=>{let c=l%4*128+64,u=Math.floor(l/4)*64+48;s.globalCompositeOperation="source-over",s.strokeStyle="#ff0000",s.lineWidth=3.5,s.strokeText(o,c,u),s.globalCompositeOperation="lighter",s.fillStyle="#00ff00",s.fillText(o,c,u),Af[l]=(s.measureText(o).width+3.5)/44}),s.globalCompositeOperation="source-over";let a=new Gs(r);a.minFilter=fn,a.magFilter=xt,a.generateMipmaps=!0,a.anisotropy=4,a.flipY=!1,ie.label&&(ie.label.u.uAtlas.value&&ie.label.u.uAtlas.value.dispose(),ie.label.u.uAtlas.value=a,ie.label.rows=n),Tf=!0}function db(){try{let i=[];Li.traverse(e=>{e.visible||(i.push(e),e.visible=!0)}),Et.compile(Li,Cn),Et.compile(ms,Cn),i.forEach(e=>{e.visible=!1}),Rt&&Rt.warm(Et),Et.setSize(4,4,!1),Wn.setSize(4,4),Kn.setSize(4,4),Kn.render(),Wn.render(),En=-1}catch{}}function fb(i){try{Et=new xl({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",premultipliedAlpha:!0,stencil:!1})}catch{return!1}Et.outputColorSpace=Yt,Et.toneMapping=Nn,Et.autoClear=!0,Li=new Hi,ms=new Hi,Cn=new Tn(0,1,0,1,-10,10);let e={uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0}},t=()=>({value:[0,0,0]}),n=Object.assign({uSw:{value:0},uKw:{value:0},uC4:{value:0},uArt:{value:null},uArtMix:{value:0},uArtA:{value:1e3/900},uPad:{value:0},uRes:{value:new Ce},uKeyTop:{value:0},uKeyBot:{value:0},uTime:{value:0},uFx:{value:1},uScene:{value:0},uEnergy:{value:.5},uFloor:{value:0},uRefl:{value:1},uBgTop:t(),uBgBot:t(),uUi:t(),uSp:t(),uBed0:t(),uBed1:t(),uL:t(),uR:t()},e);an("bg",1,[["aRect",4]],qn,Kx,n,0),ie.bg.mesh.material.transparent=!1,an("grid",qe.grid,[["aRect",4],["aA",1]],qx,Xx,{uPad:{value:0}},1),an("veil",qe.veil,[["aRect",4],["aCol",3],["aInfo",4]],nb,ib,{uPad:{value:0},uTime:{value:0},uGain:{value:1}},1.2,null,{blending:jt}),an("note",qe.note,[["aRect",4],["aCol",3],["aInfo",4]],gf,vf,{uPad:{value:Ea},uTime:{value:0},uFx:{value:1},uBloom:{value:0},uStyle:{value:0},uFogY:{value:0}},2);let r=new ft({vertexShader:gf,fragmentShader:vf,uniforms:ie.note.u,defines:{GLOW:1},transparent:!0,depthTest:!1,depthWrite:!1,side:rn,blending:jt});r.premultipliedAlpha=!0;let s=new mt(ie.note.g,r);s.frustumCulled=!1,s.renderOrder=1.5,Li.add(s),ie.noteGlow={mesh:s};let a={uKT:{value:0},uKB:{value:0},uSq:{value:.6},uPadR:{value:10},uTime:{value:0},uOn:{value:0},uFade:{value:50},uWob:{value:1}},o=new ft({vertexShader:Yx,fragmentShader:jx,uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,side:rn,blending:jt});o.premultipliedAlpha=!0;let l=new mt(ie.note.g,o);l.frustumCulled=!1,l.renderOrder=.5,Li.add(l),ie.nrefl={mesh:l,u:a},an("arc",qe.arc,[["aRect",4],["aCol",4]],xf,Qx,{uPad:{value:0}},2.5,null,{blending:jt}),an("badge",qe.label,[["aRect",4],["aCol",4]],xf,$x,{uPad:{value:0}},2.9,ms),an("label",qe.label,[["aRect",4],["aUv",4],["aCol",4],["aOut",3]],Zx,Jx,{uAtlas:{value:null}},3,ms);let c={uPad:{value:0},uTime:{value:0},uBloom:{value:0},uW0:t(),uW1:t(),uW2:t(),uW3:t(),uB0:t(),uB1:t(),uB2:t()};an("keyW",qe.key,[["aRect",4],["aK",4],["aCol",3]],bf,_f,c,4),an("shade",1,[["aRect",4]],qn,eb,{uPad:{value:0}},5),an("keyB",qe.key,[["aRect",4],["aK",4],["aCol",3]],bf,_f,c,6);let u=Object.assign({uPad:{value:0},uTime:{value:0},uSweep:{value:9},uScene:{value:0},uFz:{value:4},uGlowH:{value:30},uFx:{value:1},uUi:t(),uMid:t(),uLc:t(),uRc:t()},e);an("line",1,[["aRect",4]],qn,tb,u,7),an("beam",16,[["aRect",4],["aCol",4]],yf,cb,{uPad:{value:0},uTime:{value:0}},1.3,null,{blending:jt}),an("tail",qe.note,[["aRect",4],["aCol",4]],yf,lb,{uPad:{value:0}},1.9,null,{blending:jt}),an("flare",16,[["aRect",4],["aCol",4]],ub,hb,{uPad:{value:0},uRay:{value:1},uTime:{value:0},uHalo:{value:.6}},8.5,null,{blending:jt}),an("dust",16,[["aRect",4],["aCol",4],["aInfo",4]],rb,sb,{uPad:{value:0},uTime:{value:0},uStyle:{value:0}},8.6,null,{blending:jt}),an("spark",qe.spark,[["aP",4],["aV",4],["aCol",4]],ab,ob,{uBl:{value:0}},9,null,{blending:jt}),ie.act=e,Kn=new Sa(Et),Kn.renderToScreen=!1,Kn.addPass(new yr(Li,Cn)),Ll=new ds(new Ce(256,256),1.25,0,.32),Ll.compositeMaterial.uniforms.bloomFactors.value=Bu.slice(),Kn.addPass(Ll),Wn=new Sa(Et),Wn.addPass(new yr(Li,Cn));let d=new hs({uniforms:{tDiffuse:{value:null},tBloom:{value:null},uK:{value:1.15}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse, tBloom; uniform float uK; varying vec2 vUv; void main(){ vec4 b = texture2D(tDiffuse, vUv); vec3 g = texture2D(tBloom, vUv).rgb; vec3 c = b.rgb + g * uK; float m = max(c.r, max(c.g, c.b)); if (m > 1.0) { float mn = min(c.r, min(c.g, c.b)); c = mix(c / m, vec3(1.0), max(clamp((m - 1.5) * 0.3, 0.0, 0.35), smoothstep(1.6, 2.8, mn))); } gl_FragColor = vec4(c, 1.0); }"},"tDiffuse");d.uniforms.tBloom.value=Kn.renderTarget2.texture,ie.mix=d,ie.bf={std:Bu,glut:wf,skG:!1},Wn.addPass(d),Rt=new Cl(Et),Rt.deck.link(ie.keyW,ie.keyB);let h=new yr(Rt.scene,Rt.cam);h.clear=!1,h.clearDepth=!0,Wn.addPass(h),ie.handPass=h;let f=new yr(ms,Cn);return f.clear=!1,Wn.addPass(f),Wn.addPass(new Sl),Sf(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Sf),db(),Fl=!0,!0}var Ji={w:0,b:0};function pb(i,e,t,n,r,s){if(it.badge>=qe.label)return;let a=it.badge++,o=ie.badge.A,l=o.aRect.array,c=o.aCol.array,u=a*4;l[u]=i-3,l[u+1]=e-3,l[u+2]=t+6,l[u+3]=n+6,c[u]=r[0]/255,c[u+1]=r[1]/255,c[u+2]=r[2]/255,c[u+3]=s}function mb(){it.badge=0,it.note=0,it.tail=0,it.key=0,it.grid=0,it.label=0,it.arc=0,it.veil=0,Ji.w=0,Ji.b=0,Rt&&Rt.begin()}function gb(i,e,t,n,r){if(it.grid>=qe.grid)return;let s=it.grid++,a=ie.grid.A,o=a.aRect.array;o[s*4]=i,o[s*4+1]=e,o[s*4+2]=t,o[s*4+3]=n,a.aA.array[s]=r}function vb(i,e,t,n,r,s,a,o,l,c){if(it.note>=qe.note)return;let u=it.note++,d=ie.note.A,h=d.aRect.array,f=d.aCol.array,p=d.aInfo.array;if(h[u*4]=i,h[u*4+1]=e,h[u*4+2]=t,h[u*4+3]=n,f[u*3]=r[0]/255,f[u*3+1]=r[1]/255,f[u*3+2]=r[2]/255,p[u*4]=(s?1:0)+2*(c||0),p[u*4+1]=a?1:0,p[u*4+2]=o?1:0,p[u*4+3]=l+i*.0137%1,!a&&it.tail<qe.note){let b=t*3.6,g=ie.note.u.uFogY.value||0,m=it.tail*4,_=ie.tail.A,A=.5*Math.min(1,Math.max(0,(e-g)/b));A>.01&&(_.aRect.array[m]=i-t*.3,_.aRect.array[m+1]=e-b,_.aRect.array[m+2]=t*1.6,_.aRect.array[m+3]=b+2,_.aCol.array[m]=r[0]/255,_.aCol.array[m+1]=r[1]/255,_.aCol.array[m+2]=r[2]/255,_.aCol.array[m+3]=A*(s?.85:1),it.tail++)}}function xb(i,e,t,n,r,s,a){if(it.label>=qe.label||!Tf)return;let o=ie.label.rows||6,l=it.label++,c=ie.label.A,u=n/44,d=128*u,h=64*u,f=c.aRect.array,p=c.aUv.array,b=c.aCol.array,g=c.aOut.array,m=l*4;f[m]=e-d/2,f[m+1]=t-48*u,f[m+2]=d,f[m+3]=h,p[m]=i%4/4,p[m+1]=Math.floor(i/4)/o,p[m+2]=.25,p[m+3]=1/o,b[m]=r[0]/255,b[m+1]=r[1]/255,b[m+2]=r[2]/255,b[m+3]=s,a=a||r,g[l*3]=a[0]/255,g[l*3+1]=a[1]/255,g[l*3+2]=a[2]/255}function bb(i,e){return Af[i]*e}function _b(i,e,t,n,r,s){if(it.arc>=qe.arc)return;let a=it.arc++,o=ie.arc.A,l=o.aRect.array,c=o.aCol.array,u=a*4;l[u]=i,l[u+1]=t-n,l[u+2]=e-i,l[u+3]=n+3,c[u]=r[0]/255,c[u+1]=r[1]/255,c[u+2]=r[2]/255,c[u+3]=s}function yb(i,e,t,n,r,s,a,o){if(it.veil>=qe.veil)return;let l=it.veil++,c=ie.veil.A,u=c.aRect.array,d=c.aCol.array,h=c.aInfo.array,f=l*4;u[f]=i-t/2,u[f+1]=e-n,u[f+2]=t,u[f+3]=n,d[l*3]=r[0]/255,d[l*3+1]=r[1]/255,d[l*3+2]=r[2]/255,h[f]=s,h[f+1]=a,h[f+2]=o,h[f+3]=0}function Sb(i,e,t,n,r,s,a,o,l){let c=r?ie.keyB:ie.keyW,u=r?"b":"w";if(Ji[u]>=qe.key)return;let d=Ji[u]++,h=c.A.aRect.array,f=c.A.aK.array,p=c.A.aCol.array,b=d*4;h[b]=i,h[b+1]=e,h[b+2]=t,h[b+3]=n,f[b]=r?1:0,f[b+1]=s,f[b+2]=o||0,f[b+3]=l==null?s:Math.max(s,l),p[d*3]=a[0]/255,p[d*3+1]=a[1]/255,p[d*3+2]=a[2]/255}var ee={n:qe.spark,x:new Float32Array(qe.spark),y:new Float32Array(qe.spark),vx:new Float32Array(qe.spark),vy:new Float32Array(qe.spark),life:new Float32Array(qe.spark),max:new Float32Array(qe.spark),sz:new Float32Array(qe.spark),kind:new Float32Array(qe.spark),g:new Float32Array(qe.spark),r:new Float32Array(qe.spark),gg:new Float32Array(qe.spark),b:new Float32Array(qe.spark),next:0,live:0,dr:new Float32Array(qe.spark),ht:new Float32Array(qe.spark),oy:new Float32Array(qe.spark),dl:new Float32Array(qe.spark),ri:new Float32Array(qe.spark)},Ot={part:!0,veil:!0,refl:!0,bgm:!0,bloom:!0,rm:!1};ee.hz=new Float32Array(qe.spark);ee.sk=new Float32Array(qe.spark);function Dn(i,e,t,n,r,s,a,o,l,c,u){if((!Ot.part||Ot.rm)&&(a===0||a===2)&&!(Ot.rm&&Ot.part&&Math.random()<.3))return-1;let d=-1;for(let h=0;h<ee.n;h++){let f=(ee.next+h)%ee.n;if(ee.life[f]<=0){d=f;break}}if(d<0){d=ee.next;for(let h=0;h<ee.n;h++){let f=(ee.next+h)%ee.n;if(ee.kind[f]!==4){d=f;break}}}return ee.next=(d+1)%ee.n,ee.x[d]=i,ee.y[d]=e,ee.vx[d]=t,ee.vy[d]=n,ee.life[d]=r,ee.max[d]=r,ee.sz[d]=s,ee.kind[d]=a,ee.g[d]=l,ee.r[d]=o[0]/255,ee.gg[d]=o[1]/255,ee.b[d]=o[2]/255,ee.dr[d]=c||0,ee.ht[d]=u||0,ee.oy[d]=e,ee.dl[d]=0,ee.sk[d]=0,ee.hz[d]=0,d}var tt=0;function Mb(i,e,t,n,r,s,a,o,l){if(!Fl||!r)return;zu=e;let c=Math.max(.6,Math.min(1.7,n/22)),u=a??.6,d=l?2.2:1,h=tt>2.5&&tt<3.5;Dn(i,e,0,0,s?.4:.26,n*(s?1.7:1.15)*d*(h?.33:1),1,t,0),h||Dn(i,e,0,0,s?.75:.45,n*(s?1.4:.8)*d,3,t,0);let f=0;if(h){for(let v=0;v<ee.n;v++)if(ee.life[v]>0&&ee.kind[v]===4&&ee.ri[v]===0){let w=ee.max[v]-ee.life[v],N=Math.abs(ee.x[v]-i);(w<.4&&N<30||w<.15&&N<48)&&(f=1)}}if(h&&!f)for(let v=0,w=Ot.rm?1:r>=2?3:2;v<w;v++){let N=v,L=Dn(i,e-6.5,0,0,N*.04+1.6,27.9*(1-.29*N)*(o?.92:1),4,t,0);L>=0&&(ee.dl[L]=N*.04,ee.ri[L]=N)}let p=tt>1.5&&tt<2.5,b=[[255,179,71],[255,214,140],[255,230,160]],g=tt>.5&&tt<1.5||tt>2.5&&tt<3.5?1.35:1,m=tt>.5&&tt<1.5,_=tt>2.5&&tt<3.5,A=m?.55:p||_?.8:1,S=(r>=3?1:r===2?.5:.25)*(.55+.7*u)*(s?.6:o?1.3:1)*(l?3:1),M=Math.round(S*(p?100:m?34:_?12:10)),R=Math.round(S*(p?8:m?6:_?4:2));for(let v=0;v<M;v++){let w=-Math.PI/2+(Math.random()-.5)*(_?s?2.2:1.9:p?2.7:s?2.6:2.3),N=(70+Math.random()*90)*(s?.75:o?1.15:1)*(l?1.4:1)*(m?.62:tt>3.5?.6:1),L=p?v%3!==0:m&&v%4===0,k=L?p?1.25:1.15:1,D=Dn(i+(Math.random()-.5)*n*.4,e,Math.cos(w)*N*k,Math.sin(w)*N*k,_?.25+Math.random()*.35:L?p?.45+Math.random()*.35:.3+Math.random()*.3:p?.5+Math.random()*.4:.4+Math.random()*.5,(_?1.2+Math.random()*.5:1+Math.random()*.45)*Math.max(c,.75)*(m?1.1:g)*(p?.75:1),0,p?b[v%3]:t,p?-26:-12,L?p?1:1.3:p?1.6+Math.random()*.8:2+Math.random()*1,p?.75:.9);D>=0&&p&&(ee.hz[D]=10),D>=0&&L&&(ee.sk[D]=1)}for(let v=0;v<R;v++){let w=-Math.PI/2+(Math.random()-.5)*(s?2.2:1.9),N=(90+Math.random()*140)*(s?.7:o?1.3:1)*(l?1.6:1)*A;Dn(i+(Math.random()-.5)*n*.5,e,Math.cos(w)*N,Math.sin(w)*N,.4+Math.random()*.8,(o?.72:.8+Math.random()*.6)*c*g,0,p&&Math.random()<.8?b[v%3]:t,-20,1.2,0)}if(r>=2)for(let v=0,w=2;v<w;v++){let N=-Math.PI/2+(v/(w-1)-.5)*2+(Math.random()-.5)*.5,L=40+Math.random()*50;Dn(i,e-1,Math.cos(N)*L,Math.sin(N)*L,.25+Math.random()*.3,(1.2+Math.random()*.8)*c,0,t,160)}if(r>=3)for(let v=0;v<1;v++)Dn(i+(Math.random()-.5)*n*2.2,e-Math.random()*n*1.5,(Math.random()-.5)*36,-30-Math.random()*60,1+Math.random()*1.2,(1.2+Math.random()*1.6)*c,2,p&&Math.random()<.7?b[v%3]:t,-12)}function wb(i,e,t,n,r,s){if(!Fl||!s)return;let a=s>=3?3:s===2?2:1,o=Math.max(.6,Math.min(1.7,n/22));for(let l=0;l<a;l++)Dn(i+(Math.random()-.5)*n*.8,e-Math.random()*r,(Math.random()-.5)*30,-15-Math.random()*50,.6+Math.random()*.7,(1.6+Math.random()*2)*o,2,t,-20)}function Tb(i){let e=ie.spark.A,t=e.aP.array,n=e.aV.array,r=e.aCol.array,s=[];for(let o=0;o<ee.n;o++)ee.life[o]>0&&ee.kind[o]===4&&ee.ri[o]===0&&s.push(ee.x[o],Math.max(0,1-(ee.max[o]-ee.life[o])/1.6));let a=0;for(let o=0;o<ee.n;o++){if(ee.life[o]<=0||(ee.life[o]-=i,ee.life[o]<=0))continue;if(ee.vy[o]+=ee.g[o]*i,ee.vx[o]*=1-i*.8,ee.dr[o]>0){let g=Math.exp(-ee.dr[o]*i);ee.vx[o]*=g,ee.vy[o]*=g}ee.x[o]+=ee.vx[o]*i,ee.y[o]+=ee.vy[o]*i;let l=ee.life[o]/ee.max[o],c=ee.kind[o],u=a*4,d=ee.sz[o],h=Math.min(1,l*(ee.ht[o]>0?3.2:1.8));if(c===1)d*=.6+.6*(1-l),h=l*l;else if(c===3)d*=.6+1.6*(1-l),h=l*.9;else if(c===2)h=Math.sin(l*Math.PI)*.9;else if(c===4){let g=ee.max[o]-ee.life[o],m=ee.dl[o],_=Math.max(0,Math.min(1,(g-m)/Math.max(.05,ee.max[o]-m)));{let A=Math.max(0,g-m);d*=.55+.45*Math.pow(Math.min(1,A/.6),.5),h=g<m?0:Math.min(1,A/.1)*(1-.3*Math.min(1,A/1.2))*(1-Math.max(0,Math.min(1,(A-1.25)/.3)))*(1-.12*(3-ee.ri[o]));let S=Math.max(0,1-g/1.6),M=0;for(let R=0;R<s.length;R+=2){let v=Math.abs(s[R]-ee.x[o]);v<.5||s[R+1]<=S+.02||(M=Math.max(M,Math.min(1,(1-s[R+1])*1.6/.15)*Math.min(1,Math.max(0,(56-v)/20))))}h*=1-M}}let f=c===0&&ee.g[o]<=0?Math.min(1,Math.max(0,(ee.oy[o]-ee.y[o])/(ee.hz[o]||7))):1;c===0&&(h*=ee.hz[o]>0?f*f:.12+.88*f),t[u]=ee.x[o],t[u+1]=ee.y[o],t[u+2]=d,t[u+3]=c;let p=Math.hypot(ee.vx[o],ee.vy[o]);n[u]=ee.vx[o],n[u+1]=ee.vy[o],n[u+2]=c===0?ee.sk[o]>0?10+Math.min(4.5,1.6+p*.025):1+Math.min(2,p*.011):1;let b=c===0?ee.ht[o]*Math.min(1,Math.max(0,(ee.oy[o]-ee.y[o]-8)/6))*Math.min(1,l*2.8):0;if(n[u+3]=b,c===0&&ee.ht[o]>0){let g=Math.max(0,(.25-l)/.25);r[u]=ee.r[o]+(.55-ee.r[o])*g,r[u+1]=ee.gg[o]+(.08-ee.gg[o])*g,r[u+2]=ee.b[o]+(.06-ee.b[o])*g}else if(c===0){let g=Math.max(0,(l-.82)/.18)*f,m=Math.max(0,(.35-l)/.35);r[u]=ee.r[o]+(1-ee.r[o])*g,r[u+1]=ee.gg[o]+(1-ee.gg[o])*g,r[u+2]=ee.b[o]+(1-ee.b[o])*g,r[u]+=(.55-r[u])*m,r[u+1]+=(.08-r[u+1])*m,r[u+2]+=(.06-r[u+2])*m}else r[u]=ee.r[o],r[u+1]=ee.gg[o],r[u+2]=ee.b[o];r[u+3]=h,a++}ee.live=a,yn(ie.spark,a,["aP","aV","aCol"])}var zt=(i,e)=>(i[0]=e[0]/255,i[1]=e[1]/255,i[2]=e[2]/255,i);function yn(i,e,t){i.g.instanceCount=e,t.forEach(n=>{let r=i.A[n];r.needsUpdate=!0,r.clearUpdateRanges(),r.addUpdateRange(0,Math.max(1,e)*r.itemSize)})}var Jt={key:"",tex:{},load:{},mix:0};function Ab(i,e,t,n){let r=n&&i&&i!=="klassik"?i:"";if(r&&!Jt.tex[r]&&!Jt.load[r]){Jt.load[r]=1;let a=new Image;a.onload=()=>{let o=new At(a);o.flipY=!1,o.minFilter=fn,o.magFilter=xt,o.generateMipmaps=!0,o.needsUpdate=!0,Jt.tex[r]=o},a.onerror=()=>{Jt.load[r]=2},a.src="bg/"+r+".webp"}if(r!==Jt.key){if(Jt.mix>.02){Jt.mix=Math.max(0,Jt.mix-(e||.016)*4),t.uArtMix.value=Jt.mix;return}Jt.key=r,Jt.mix=0}let s=r&&Jt.tex[r];s?(t.uArt.value=s,Jt.mix=Math.min(1,Jt.mix+Math.max(e||0,.016)*3)):Jt.mix=0,t.uArtMix.value=s?Jt.mix:0}function Rb(i){if(!Fl)return;let e=Math.min(i.pr,2);(i.W!==En||i.H!==ai||e!==Ra)&&(En=i.W,ai=i.H,Ra=e,Et.setPixelRatio(Ra),Et.setSize(En,ai,!1),Wn.setPixelRatio(Ra),Wn.setSize(En,ai),Kn.setPixelRatio(Ra*.5),Kn.setSize(En,ai),ie.mix.uniforms.tBloom.value=Kn.renderTarget2.texture,Cn.left=0,Cn.right=En,Cn.top=0,Cn.bottom=ai,Cn.updateProjectionMatrix(),Rt.resize(En,ai));let t=i.time-mf;mf=i.time,(!(t>0)||t>.1)&&(t=t>.1?.1:0);let n=ie.bg.u;Uu(ie.bg,0,0,En,ai);let r=i.fx?i.fxl||3:0;Ot.part=i.part!==!1,Ot.veil=i.veil!==!1,Ot.refl=i.refl!==!1,Ot.bgm=i.bgm!==!1&&!i.rm,Ot.bloom=i.bloom!==!1,Ot.rm=!!i.rm,n.uKw.value=i.c4!=null?i.kw:0,n.uC4.value=i.c4||0,n.uRes.value.set(En,ai),n.uKeyTop.value=i.keyTop,n.uKeyBot.value=i.tilt?i.keyBot+i.kw*Aa*Zi:i.keyBot,n.uTime.value=r>=2&&Ot.bgm?i.time:0,n.uFx.value=r>=2?1:0,n.uSw.value=r>=3?1:0,n.uRefl.value=r>=3&&Ot.refl?1:0,n.uFloor.value=i.tilt?1:0,n.uScene.value=Pl[i.scene]||0,n.uEnergy.value=i.energy==null?.5:i.energy,Ab(i.scene,t,n,i.art!==!1),zt(n.uBgTop.value,i.bgTop),zt(n.uBgBot.value,i.bgBot),zt(n.uUi.value,i.ui),zt(n.uSp.value,i.sp||i.ui),zt(n.uBed0.value,i.bed0),zt(n.uBed1.value,i.bed1),zt(n.uL.value,i.L||i.ui),zt(n.uR.value,i.R||i.ui),yn(ie.grid,it.grid,["aRect","aA"]);{let f=ie.nrefl.u;f.uKT.value=i.keyTop,f.uKB.value=i.tilt?i.keyBot+i.kw*Aa*Zi:i.keyBot,f.uWob.value=i.scene==="teich"?.45:i.scene==="mondnacht"?.3:.15,f.uTime.value=n.uTime.value,f.uOn.value=r>=2&&Ot.refl?1:0,f.uSq.value=.42,f.uFade.value=Math.max(30,(i.keyBot-i.keyTop)*.55)}let s=ie.note.u;s.uTime.value=i.time,s.uFx.value=i.fx?1:0,s.uStyle.value=Pl[i.scene]||0,tt=s.uStyle.value,s.uFogY.value=i.fogY||0,yn(ie.note,it.note,["aRect","aCol","aInfo"]),yn(ie.tail,r>=2?it.tail:0,["aRect","aCol"]),yn(ie.label,it.label,["aRect","aUv","aCol","aOut"]),yn(ie.arc,it.arc,["aRect","aCol"]),yn(ie.badge,it.badge,["aRect","aCol"]),ie.veil.u.uTime.value=i.time,ie.veil.u.uGain.value=tt>.5&&tt<1.5?1.05:tt>3.5?.22:tt>2.5?.4:1,yn(ie.veil,r>=2&&Ot.veil?it.veil:0,["aRect","aCol","aInfo"]);let a=ie.keyW.u;zt(a.uW0.value,i.white[0]),zt(a.uW1.value,i.white[1]),zt(a.uW2.value,i.white[2]),zt(a.uW3.value,i.white[3]),zt(a.uB0.value,i.black[0]),zt(a.uB1.value,i.black[1]),zt(a.uB2.value,i.black[2]),yn(ie.keyW,Ji.w,["aRect","aK","aCol"]),yn(ie.keyB,Ji.b,["aRect","aK","aCol"]),Uu(ie.shade,0,i.keyTop,En,i.keyH*.16);let o=i.kw*(2.1+.7*(i.energy==null?.5:i.energy)),l=ie.line.u;Uu(ie.line,0,i.keyTop-i.fz-o,En,o+i.fz),l.uTime.value=i.time,l.uScene.value=Pl[i.scene]||0,ie.flare.u.uRay.value=i.scene==="kristall"?1.3:i.scene==="mondnacht"?1.15:1,ie.flare.u.uHalo.value=i.scene==="teich"?.2:i.scene==="glut"?.38:i.scene==="mondnacht"?.75:.6,l.uSweep.value=i.time-Ou,l.uFz.value=i.fz,l.uGlowH.value=o,l.uFx.value=i.fx?1:0,zt(l.uUi.value,i.ui),zt(l.uMid.value,i.mid),zt(l.uLc.value,i.L||i.ui),zt(l.uRc.value,i.R||i.ui);{let f=ie.flare.mesh.material,p=i.scene==="kristall"||i.scene==="teich"||i.scene==="glut";f.userData.mxB!==p&&(f.userData.mxB=p,f.blending=p?5:jt,f.blendEquation=p?104:100,f.needsUpdate=!0)}{let f=ie.spark.mesh.material,p=i.scene==="teich";f.userData.mxS!==p&&(f.userData.mxS=p,f.blending=p?5:jt,f.blendEquation=p?104:100,f.needsUpdate=!0)}let c=Math.min(16,i.actN||0),u=ie.act.uAct.value,d=ie.act.uActCol.value;for(let f=0;f<c;f++){let p=i.act[f];u[f*4]=p[0],u[f*4+1]=p[1],u[f*4+2]=p[2],u[f*4+3]=p[4]||0,d[f*3]=p[3][0]/255,d[f*3+1]=p[3][1]/255,d[f*3+2]=p[3][2]/255}ie.act.uActN.value=c,Tb(t);{let f=ie.beam.A,p=ie.flare.A,b=i.energy==null?.6:i.energy,g=0;for(let m=0;m<c&&r>=1;m++){let _=i.act[m],A=_[4]||0,S=_[3],M=g*4,R=Math.exp(-A/.13),v=i.keyTop*(.28+.22*b)*(.55+.45*Math.max(0,1-A/.32))*(1+.4*R),w=i.kw*(i.scene==="kristall"?1.5:i.scene==="mondnacht"?1.7:1.6);f.aRect.array[M]=_[0]-w/2,f.aRect.array[M+1]=i.keyTop-v,f.aRect.array[M+2]=w,f.aRect.array[M+3]=v,f.aCol.array[M]=S[0]/255,f.aCol.array[M+1]=S[1]/255,f.aCol.array[M+2]=S[2]/255,f.aCol.array[M+3]=(.22+.78*Math.pow(Math.max(0,1-A/.32),1.4))*(r>=2?1:.6)*(i.scene==="teich"?.65:i.scene==="mondnacht"?1.2:i.scene==="kristall"?.8:1);let N=i.kw*(3+.5*R);p.aRect.array[M]=_[0]-N*1.3,p.aRect.array[M+1]=i.keyTop-i.fz*.5-N*.78,p.aRect.array[M+2]=N*2.6,p.aRect.array[M+3]=N*1.56,p.aCol.array[M]=S[0]/255,p.aCol.array[M+1]=S[1]/255,p.aCol.array[M+2]=S[2]/255,p.aCol.array[M+3]=.95+1.1*R;{let L=ie.dust.A,k=84,D=66;L.aRect.array[M]=_[0]-k/2,L.aRect.array[M+1]=i.keyTop-i.fz*.5-D,L.aRect.array[M+2]=k,L.aRect.array[M+3]=D,L.aCol.array[M]=S[0]/255,L.aCol.array[M+1]=S[1]/255,L.aCol.array[M+2]=S[2]/255,L.aCol.array[M+3]=(r>=3?1:.7)*(.75+.25*b),L.aInfo.array[M]=A,L.aInfo.array[M+1]=R,L.aInfo.array[M+2]=(_[0]*.137%1+1)%1,L.aInfo.array[M+3]=0}g++}ie.beam.u.uTime.value=i.time,ie.flare.u.uTime.value=i.time,yn(ie.beam,g,["aRect","aCol"]),yn(ie.flare,g,["aRect","aCol"]),ie.dust.u.uTime.value=i.time,ie.dust.u.uStyle.value=Pl[i.scene]||0,yn(ie.dust,i.fx&&r>=2&&Ot.part&&!Ot.rm?g:0,["aRect","aCol","aInfo"])}if(i.fx&&t>0)for(let f=0;f<c;f++){let p=i.act[f],b=p[3];if(Math.random()<t*7&&Dn(p[0]+(Math.random()-.5)*i.kw*.4,i.keyTop-1,0,0,.2,i.kw*(.7+Math.random()*.4),1,b,0),tt>1.5&&tt<2.5)for(let m=Math.floor(t*70*(r>=3?1:r===2?.5:.25)+Math.random());m>0;m--){let _=Math.random()<.5?-1:1,A=p[0]+_*(i.kw*.5+1+Math.random()*4),S=-Math.PI/2+_*(.35+Math.random()*.55),M=68+Math.random()*44,R=Math.random()<.75,v=Dn(A,i.keyTop-1-Math.random()*3,Math.cos(S)*M,Math.sin(S)*M,.5+Math.random()*.4,.8+Math.random()*.4,0,Math.random()<.7?[255,214,140]:[255,179,71],-14,.75,.9);v>=0&&(ee.hz[v]=18),v>=0&&R&&(ee.sk[v]=1)}let g=tt>2.5&&tt<3.5;if(Math.random()<t*(g?3:tt>3.5?5:tt>1.5?28:12)*(r>=3?1:r===2?.5:.25)){let m=-Math.PI/2+(Math.random()-.5)*(g?1.2:2),_=tt>1.5&&tt<2.5&&Math.random()<.85,A=(35+Math.random()*85)*(_?1.3:1)*(tt>3.5?.55:1),S=Dn(p[0]+(Math.random()-.5)*i.kw*.5,i.keyTop-1,Math.cos(m)*A,Math.sin(m)*A,g?.45+Math.random()*.8:_?.35+Math.random()*.3:.5+Math.random()*.5,g?.9+Math.random()*.7:.8+Math.random()*.5,0,tt>1.5&&tt<2.5&&Math.random()<.7?[255,214,140]:b,-30,g?1.4:_?1.3:2,tt>1.5&&tt<2.5?.75:1);S>=0&&_&&(ee.sk[S]=1)}}let h=!!i.tilt;if(Rt.deck.reflOn=Ot.refl,h?Rt.deck.set(i,Ji.w,Ji.b,ie.act):Rt.deck.show(!1),Rt.act(ie.act,i.kw,i),Rt.end(i),ie.handPass.enabled=Rt.visible(),i.fx&&r>=2&&Ot.bloom){let f=[ie.bg,ie.grid,ie.shade,ie.line,ie.nrefl,ie.flare,ie.tail,ie.dust];i.scene==="glut"&&!ie.bf.skG&&f.push(ie.spark),f.forEach(p=>{p.mesh.visible=!1});{let p=Ll.compositeMaterial.uniforms.bloomFactors.value,b=i.scene==="glut"?wf:Bu;for(let g=0;g<5;g++)p[g]=b[g];ie.mix.uniforms.uK.value=i.scene==="glut"?.85:1.15}ie.note.u.uBloom.value=1,ie.keyW.u.uBloom.value=1,ie.spark.u.uBl.value=1,Kn.render(),f.forEach(p=>{p.mesh.visible=!0}),ie.note.u.uBloom.value=0,ie.keyW.u.uBloom.value=0,ie.spark.u.uBl.value=0,h&&(ie.keyW.mesh.visible=ie.keyB.mesh.visible=ie.shade.mesh.visible=!1),Wn.render(),ie.keyW.mesh.visible=ie.keyB.mesh.visible=ie.shade.mesh.visible=!0}else h&&(ie.keyW.mesh.visible=ie.keyB.mesh.visible=ie.shade.mesh.visible=!1),Et.render(Li,Cn),Et.autoClear=!1,Rt.visible()&&(Et.clearDepth(),Et.render(Rt.scene,Rt.cam)),Et.render(ms,Cn),Et.autoClear=!0,ie.keyW.mesh.visible=ie.keyB.mesh.visible=ie.shade.mesh.visible=!0}function Uu(i,e,t,n,r){let s=i.A.aRect.array;s[0]=e,s[1]=t,s[2]=n,s[3]=r,yn(i,1,["aRect"])}var Ou=-99;function Eb(i){Ou=i}var zu=0;function Cb(i,e,t){let n=zu>0?zu:ai*.6,r=Math.round(t*.6);for(let s=0;s<r;s++){let a=s%5===4?[255,236,200]:s%2?i:e,o=Math.random();Dn(En*(.04+.92*Math.random()),n-4-o*o*n*.45,(Math.random()-.5)*12,-(10+Math.random()*26),1.8+Math.random()*1.8,1.6+Math.random()*2.4,2,a,-4)}}function Pb(){ee.life.fill(0),ee.live=0,Ou=-99}function Lb(){return!Et||Et.getContext().isContextLost()}function Ib(i,e,t,n){Rt&&Rt.set(i,e,t,n)}window.KTStage3D={badge:pb,clear:Pb,dbg:()=>Rt,dbgM:()=>ie,sweep:Eb,rain:Cb,init:fb,begin:mb,grid:gb,note:vb,label:xb,labelWidth:bb,arc:_b,veil:yb,key:Sb,hit:Mb,release:wb,hand:Ib,end:Rb,lost:Lb,names:Mf,atlas:Il,live:()=>ee.live};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
