var v0=Object.defineProperty;var y0=(i,e,t)=>e in i?v0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var pt=(i,e,t)=>y0(i,typeof e!="symbol"?e+"":e,t);var Af=0,Gh=1,Rf=2;var qs=1,Cf=2,Ur=3,Qi=0,vn=1,Ht=2,jt=0,Bs=1,jn=2,Wh=3,Xh=4,Vl=5;var Zn=100,Pf=101,If=102,Df=103,Lf=104,Ys=200,Nf=201,Uf=202,Ff=203,sl=204,rl=205,Qo=206,Of=207,ea=208,Bf=209,zf=210,kf=211,Hf=212,Vf=213,Gf=214,ol=0,al=1,ll=2,zs=3,cl=4,hl=5,ul=6,fl=7,Gl=0,Wf=1,Xf=2,bi=0,ta=1,na=2,ia=3,Zs=4,sa=5,ra=6,oa=7;var qh=300,ys=301,$s=302,Wl=303,Xl=304,aa=306,Pn=1e3,Ai=1001,dl=1002,ln=1003,qf=1004;var la=1005;var En=1006,ql=1007;var Ms=1008;var Dn=1009,Yh=1010,Zh=1011,Fr=1012,Yl=1013,Si=1014,oi=1015,sn=1016,Zl=1017,$l=1018,bs=1020,$h=35902,Jh=35899,Kh=1021,jh=1022,Gn=1023,Pi=1026,Fi=1027,Jl=1028,Kl=1029,Ss=1030,jl=1031;var Ql=1033,ca=33776,ha=33777,ua=33778,fa=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,da=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,pa=36285,Cc=36286;var go=2300,pl=2301,il=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var Yf=3200;var Or=0,Zf=1,Qn="",Fn="srgb",xo="srgb-linear",_o="linear",At="srgb";var Os=7680;var Dh=519,$f=512,Jf=513,Kf=514,Pc=515,jf=516,Qf=517,Ic=518,ed=519,ml=35044;var Qh="300 es",_i=2e3,br=2001;function M0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=vo("canvas");return i.style.display="block",i}var Xu={},Sr=null;function yo(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function nd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=nd(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=nd(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gl(...i){let e=i.join(" ");e in Xu||(Xu[e]=!0,rt(...i))}function id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sd={[ol]:al,[ll]:ul,[cl]:fl,[zs]:hl,[al]:ol,[ul]:ll,[fl]:cl,[hl]:zs},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,uo=Math.PI/180,ks=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function S0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function E0(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function T0(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function w0(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function A0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function C0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function P0(i,e){return i+Math.random()*(e-i)}function I0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function L0(i){return i*uo}function N0(i){return i*ks}function U0(i){return(i&i-1)===0&&i!==0}function F0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function B0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),p=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*m,a*h,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tn={DEG2RAD:uo,RAD2DEG:ks,generateUUID:Ci,clamp:_t,euclideanModulo:eu,mapLinear:S0,inverseLerp:E0,lerp:fo,damp:T0,pingpong:w0,smoothstep:A0,smootherstep:R0,randInt:C0,randFloat:P0,randFloatSpread:I0,seededRandom:D0,degToRad:L0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:F0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:B0,normalize:Ut,denormalize:xi},ou=class ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var Q=ou,Di=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(p!==M||l!==d||c!==m||h!==x){let u=l*d+c*m+h*x+p*M;u<0&&(d=-d,m=-m,x=-x,M=-M,u=-u);let f=1-a;if(u<.9995){let g=Math.acos(u),_=Math.sin(g);f=Math.sin(f*g)/_,a=Math.sin(a*g)/_,l=l*f+d*a,c=c*f+m*a,h=h*f+x*a,p=p*f+M*a}else{l=l*f+d*a,c=c*f+m*a,h=h*f+x*a,p=p*f+M*a;let g=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=g,c*=g,h*=g,p*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*p+l*m-c*d,e[t+1]=l*x+h*d+c*p-a*m,e[t+2]=c*x+h*m+a*d-l*p,e[t+3]=h*x-a*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"YXZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"ZXY":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"ZYX":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"YZX":this._x=d*h*p+c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p-d*m*x;break;case"XZY":this._x=d*h*p-c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p+d*m*x;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+a+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>p){let m=2*Math.sqrt(1+n-a-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>p){let m=2*Math.sqrt(1+a-n-p);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var I=au,nh=new I,Yu=new Di,lu=class lu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],m=n[5],x=n[8],M=s[0],u=s[3],f=s[6],g=s[1],_=s[4],y=s[7],A=s[2],E=s[5],C=s[8];return r[0]=o*M+a*g+l*A,r[3]=o*u+a*_+l*E,r[6]=o*f+a*y+l*C,r[1]=c*M+h*g+p*A,r[4]=c*u+h*_+p*E,r[7]=c*f+h*y+p*C,r[2]=d*M+m*g+x*A,r[5]=d*u+m*_+x*E,r[8]=d*f+m*y+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,d=a*l-h*r,m=c*r-o*l,x=t*p+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=p*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=m*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var ft=lu,ih=new ft,Zu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var bt=z0();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=vo("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k0=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var H0=0,rh=new I,On=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=En,o=Ms,a=Gn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ci(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=qh;On.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],x=l[9],M=l[2],u=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(x+u)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,A=(f+1)/2,E=(h+d)/4,C=(p+M)/4,v=(x+u)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=C/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=v/r),this.set(n,s,r,t),this}let g=Math.sqrt((u-x)*(u-x)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(u-x)/g,this.y=(p-M)/g,this.z=(d-h)/g,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var Jt=cu,_l=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new On(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hl=class Hl{constructor(e,t,n,s,r,o,a,l,c,h,p,d,m,x,M,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,p,d,m,x,M,u)}set(e,t,n,s,r,o,a,l,c,h,p,d,m,x,M,u){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=m,f[7]=x,f[11]=M,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*p,x=a*h,M=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+x*c,t[5]=d-M*c,t[9]=-a*l,t[2]=M-d*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*p,x=c*h,M=c*p;t[0]=d+M*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*p,x=c*h,M=c*p;t[0]=d-M*a,t[4]=-o*p,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=M-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*p,x=a*h,M=a*p;t[0]=l*h,t[4]=x*c-m,t[8]=d*c+M,t[1]=l*p,t[5]=M*c+d,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=M-d*p,t[8]=x*p+m,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*p+x,t[10]=d-M*p}else if(e.order==="XZY"){let d=o*l,m=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+M,t[5]=o*h,t[9]=m*p-x,t[2]=x*p-m,t[6]=a*h,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V0,e,G0)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),os.crossVectors(n,qn),os.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),os.crossVectors(n,qn)),os.normalize(),Ca.crossVectors(qn,os),s[0]=os.x,s[4]=Ca.x,s[8]=qn.x,s[1]=os.y,s[5]=Ca.y,s[9]=qn.y,s[2]=os.z,s[6]=Ca.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],m=n[13],x=n[2],M=n[6],u=n[10],f=n[14],g=n[3],_=n[7],y=n[11],A=n[15],E=s[0],C=s[4],v=s[8],b=s[12],w=s[1],R=s[5],D=s[9],N=s[13],B=s[2],F=s[6],z=s[10],V=s[14],re=s[3],ie=s[7],ye=s[11],Se=s[15];return r[0]=o*E+a*w+l*B+c*re,r[4]=o*C+a*R+l*F+c*ie,r[8]=o*v+a*D+l*z+c*ye,r[12]=o*b+a*N+l*V+c*Se,r[1]=h*E+p*w+d*B+m*re,r[5]=h*C+p*R+d*F+m*ie,r[9]=h*v+p*D+d*z+m*ye,r[13]=h*b+p*N+d*V+m*Se,r[2]=x*E+M*w+u*B+f*re,r[6]=x*C+M*R+u*F+f*ie,r[10]=x*v+M*D+u*z+f*ye,r[14]=x*b+M*N+u*V+f*Se,r[3]=g*E+_*w+y*B+A*re,r[7]=g*C+_*R+y*F+A*ie,r[11]=g*v+_*D+y*z+A*ye,r[15]=g*b+_*N+y*V+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],m=e[14],x=e[3],M=e[7],u=e[11],f=e[15],g=l*m-c*d,_=a*m-c*p,y=a*d-l*p,A=o*m-c*h,E=o*d-l*h,C=o*p-a*h;return t*(M*g-u*_+f*y)-n*(x*g-u*A+f*E)+s*(x*_-M*A+f*C)-r*(x*y-M*E+u*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],m=e[11],x=e[12],M=e[13],u=e[14],f=e[15],g=t*a-n*o,_=t*l-s*o,y=t*c-r*o,A=n*l-s*a,E=n*c-r*a,C=s*c-r*l,v=h*M-p*x,b=h*u-d*x,w=h*f-m*x,R=p*u-d*M,D=p*f-m*M,N=d*f-m*u,B=g*N-_*D+y*R+A*w-E*b+C*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/B;return e[0]=(a*N-l*D+c*R)*F,e[1]=(s*D-n*N-r*R)*F,e[2]=(M*C-u*E+f*A)*F,e[3]=(d*E-p*C-m*A)*F,e[4]=(l*w-o*N-c*b)*F,e[5]=(t*N-s*w+r*b)*F,e[6]=(u*y-x*C-f*_)*F,e[7]=(h*C-d*y+m*_)*F,e[8]=(o*D-a*w+c*v)*F,e[9]=(n*w-t*D-r*v)*F,e[10]=(x*E-M*y+f*g)*F,e[11]=(p*y-h*E-m*g)*F,e[12]=(a*b-o*R-l*v)*F,e[13]=(t*R-n*b+s*v)*F,e[14]=(M*_-x*A-u*g)*F,e[15]=(h*A-p*_+d*g)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,d=r*c,m=r*h,x=r*p,M=o*h,u=o*p,f=a*p,g=l*c,_=l*h,y=l*p,A=n.x,E=n.y,C=n.z;return s[0]=(1-(M+f))*A,s[1]=(m+y)*A,s[2]=(x-_)*A,s[3]=0,s[4]=(m-y)*E,s[5]=(1-(d+f))*E,s[6]=(u+g)*E,s[7]=0,s[8]=(x+_)*C,s[9]=(u-g)*C,s[10]=(1-(d+M))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,h=1/a,p=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=p,pi.elements[9]*=p,pi.elements[10]*=p,t.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=_i,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===_i)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===br)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===_i)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===br)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hl.prototype.isMatrix4=!0;var Mt=Hl,rr=new I,pi=new Mt,V0=new I(0,0,0),G0=new I(1,1,1),os=new I,Ca=new I,qn=new I,Ju=new Mt,Ku=new Di,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,ju=new I,or=new Di,Xi=new Mt,Pa=new I,to=new I,X0=new I,q0=new Di,Qu=new I(1,0,0),ef=new I(0,1,0),tf=new I(0,0,1),nf={type:"added"},Y0={type:"removed"},ar={type:"childadded",child:null},oh={type:"childremoved",child:null},nn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new $n,n=new Di,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ft}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(to,Pa,this.up):Xi.lookAt(Pa,to,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Xi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),ar.child=e,this.dispatchEvent(ar),ar.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y0),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new I(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let u=t.getJointPose(M,n),f=this._getHandJoint(c,M);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ki;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=eu(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ah(o,r,e+1/3),this.g=ah(o,r,e),this.b=ah(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return bt.workingToColorSpace(Cn.copy(this),e),Math.round(_t(Cn.r*255,0,255))*65536+Math.round(_t(Cn.g*255,0,255))*256+Math.round(_t(Cn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Fn){bt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ia);let n=fo(as.h,Ia.h,t),s=fo(as.s,Ia.s,t),r=fo(as.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Te;Te.NAMES=rd;var bo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new I,qi=new I,lh=new I,Yi=new I,lr=new I,cr=new I,sf=new I,ch=new I,hh=new I,uh=new I,fh=new Jt,dh=new Jt,ph=new Jt,Ji=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),qi.subVectors(n,t),lh.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(qi),l=mi.dot(lh),c=qi.dot(qi),h=qi.dot(lh),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(ph,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),qi.subVectors(e,t),mi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),ch.subVectors(e,n);let l=lr.dot(ch),c=cr.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);let h=lr.dot(hh),p=cr.dot(hh);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(lr,o);uh.subVectors(e,r);let m=lr.dot(uh),x=cr.dot(uh);if(x>=0&&m<=x)return t.copy(r);let M=m*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(cr,a);let u=h*x-m*p;if(u<=0&&p-h>=0&&m-x>=0)return sf.subVectors(r,s),a=(p-h)/(p-h+(m-x)),t.copy(s).addScaledVector(sf,a);let f=1/(u+M+d);return o=M*f,a=d*f,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),La.subVectors(this.max,no),hr.subVectors(e.a,no),ur.subVectors(e.b,no),fr.subVectors(e.c,no),ls.subVectors(ur,hr),cs.subVectors(fr,ur),Ls.subVectors(hr,fr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ls.z,Ls.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ls.z,0,-Ls.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ls.y,Ls.x,0];return!mh(t,hr,ur,fr,La)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,hr,ur,fr,La))?!1:(Na.crossVectors(ls,cs),t=[Na.x,Na.y,Na.z],mh(t,hr,ur,fr,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,Da=new Li,hr=new I,ur=new I,fr=new I,ls=new I,cs=new I,Ls=new I,no=new I,La=new I,Na=new I,Ns=new I;function mh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new I,Ua=new Q,$0=0,an=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var So=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Eo=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},J0=new Li,io=new I,gh=new I,ts=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(gh)),this.expandByPoint(io.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},K0=0,ii=new Mt,xh=new nn,dr=new I,Yn=new Li,so=new Li,Sn=new I,It=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?Eo:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(Yn.min,so.min),Yn.expandByPoint(Sn),Sn.addVectors(Yn.max,so.max),Yn.expandByPoint(Sn)):(Yn.expandByPoint(so.min),Yn.expandByPoint(so.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(e,c),Sn.add(dr)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new I,l[v]=new I;let c=new I,h=new I,p=new I,d=new Q,m=new Q,x=new Q,M=new I,u=new I;function f(v,b,w){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,b),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,w),h.sub(c),p.sub(c),m.sub(d),x.sub(d);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(R),u.copy(p).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(R),a[v].add(M),a[b].add(M),a[w].add(M),l[v].add(u),l[b].add(u),l[w].add(u))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let v=0,b=g.length;v<b;++v){let w=g[v],R=w.start,D=w.count;for(let N=R,B=R+D;N<B;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new I,y=new I,A=new I,E=new I;function C(v){A.fromBufferAttribute(s,v),E.copy(A);let b=a[v];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(E,b);let R=y.dot(l[v])<0?-1:1;o.setXYZW(v,_.x,_.y,_.z,R)}for(let v=0,b=g.length;v<b;++v){let w=g[v],R=w.start,D=w.count;for(let N=R,B=R+D;N<B;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,p=new I;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),M=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,u),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let M=0,u=l.length;M<u;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*h;for(let f=0;f<h;f++)d[x++]=c[m++]}return new an(d,h,p)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new I,To=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},j0=0,si=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Bs,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ar=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,ro=new I,mr=new I,gr=new I,xr=new Q,oo=new Q,od=new Mt,Fa=new I,ao=new I,Oa=new I,rf=new Q,_h=new Q,of=new Q,wo=class extends nn{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yl(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new To(n,3,0,!1)),pr.setAttribute("uv",new To(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new Q(.5,.5),this.count=1}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ba(Fa.set(-.5,-.5,0),gr,o,mr,s,r),Ba(ao.set(.5,-.5,0),gr,o,mr,s,r),Ba(Oa.set(.5,.5,0),gr,o,mr,s,r),rf.set(0,0),_h.set(1,0),of.set(1,1);let a=e.ray.intersectTriangle(Fa,ao,Oa,!1,ro);if(a===null&&(Ba(ao.set(-.5,.5,0),gr,o,mr,s,r),_h.set(0,1),a=e.ray.intersectTriangle(Fa,Oa,ao,!1,ro),a===null))return;let l=e.ray.origin.distanceTo(ro);l<e.near||l>e.far||t.push({distance:l,point:ro.clone(),uv:Ji.getInterpolation(ro,Fa,ao,Oa,rf,_h,of,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ba(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oo.x=r*xr.x-s*xr.y,oo.y=s*xr.x+r*xr.y):oo.copy(xr),i.copy(e),i.x+=oo.x,i.y+=oo.y,i.applyMatrix4(od)}var $i=new I,vh=new I,za=new I,hs=new I,yh=new I,ka=new I,Mh=new I,Rr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vh.copy(e).add(t).multiplyScalar(.5),za.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(za),a=hs.dot(this.direction),l=-hs.dot(za),c=hs.lengthSq(),h=Math.abs(1-o*o),p,d,m,x;if(h>0)if(p=o*l-a,d=o*a-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let M=1/h;p*=M,d*=M,m=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(vh).addScaledVector(za,d),m}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){yh.subVectors(t,e),ka.subVectors(n,e),Mh.crossVectors(yh,ka);let o=this.direction.dot(Mh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,e);let l=a*this.direction.dot(ka.crossVectors(hs,ka));if(l<0)return null;let c=a*this.direction.dot(yh.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(Mh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},af=new Mt,Us=new Rr,Ha=new ts,lf=new I,Va=new I,Ga=new I,Wa=new I,bh=new I,Xa=new I,cf=new I,qa=new I,Ft=class extends nn{constructor(e=new It,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(bh.fromBufferAttribute(p,e),o?Xa.addScaledVector(bh,h):Xa.addScaledVector(bh.sub(t),h))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Ha.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ha,lf)===null||Us.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(af.copy(r).invert(),Us.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let u=d[x],f=o[u.materialIndex],g=Math.max(u.start,m.start),_=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let y=g,A=_;y<A;y+=3){let E=a.getX(y),C=a.getX(y+1),v=a.getX(y+2);s=Ya(this,f,e,n,c,h,p,E,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let u=x,f=M;u<f;u+=3){let g=a.getX(u),_=a.getX(u+1),y=a.getX(u+2);s=Ya(this,o,e,n,c,h,p,g,_,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let u=d[x],f=o[u.materialIndex],g=Math.max(u.start,m.start),_=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let y=g,A=_;y<A;y+=3){let E=y,C=y+1,v=y+2;s=Ya(this,f,e,n,c,h,p,E,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let u=x,f=M;u<f;u+=3){let g=u,_=u+1,y=u+2;s=Ya(this,o,e,n,c,h,p,g,_,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Q0(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Va),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Wa);let h=Q0(i,e,t,n,Va,Ga,Wa,cf);if(h){let p=new I;Ji.getBarycoord(cf,Va,Ga,Wa,p),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,p,new Q)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,p,new Q)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,p,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Ji.getNormal(Va,Ga,Wa,d.normal),h.face=d,h.barycoord=p}return h}var ns=class extends On{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,h=ln,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Mt,hf=new Mt,Za=[],uf=new Li,ep=new Mt,lo=new Ft,co=new ts,is=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),uf.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),co.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),hf.multiplyMatrices(n,_r),lo.matrixWorld=hf,lo.raycast(e,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=r,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,Jl,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new I,tp=new I,np=new ft,wi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sh.subVectors(n,t).cross(tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||np.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new ts,ip=new Q(.5,.5),$a=new I,Cr=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],m=r[7],x=r[8],M=r[9],u=r[10],f=r[11],g=r[12],_=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,m-h,f-x,A-g).normalize(),s[1].setComponents(c+o,m+h,f+x,A+g).normalize(),s[2].setComponents(c+a,m+p,f+M,A+_).normalize(),s[3].setComponents(c-a,m-p,f-M,A-_).normalize(),n)s[4].setComponents(l,d,u,y).normalize(),s[5].setComponents(c-l,m-d,f-u,A-y).normalize();else if(s[4].setComponents(c-l,m-d,f-u,A-y).normalize(),t===_i)s[5].setComponents(c+l,m+d,f+u,A+y).normalize();else if(t===br)s[5].setComponents(l,d,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=ip.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ss=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ff=new Mt,Lh=new Rr,Ja=new ts,Ka=new I,fs=class extends nn{constructor(e=new It,t=new ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;ff.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=d,M=m;x<M;x++){let u=c.getX(x);Ka.fromBufferAttribute(p,u),df(Ka,u,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let x=d,M=m;x<M;x++)Ka.fromBufferAttribute(p,x),df(Ka,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function df(i,e,t,n,s,r,o){let a=Lh.distanceSqToPoint(i);if(a<t){let l=new I;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class extends On{constructor(e=[],t=ys,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Co=class extends On{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends On{constructor(e,t,n=Si,s,r,o,a=ln,l=ln,c,h=Pi,p=1){if(h!==Pi&&h!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ml=class extends vi{constructor(e,t=Si,n=ys,s,r,o=ln,a=ln,l,c=Pi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(p,2));function x(M,u,f,g,_,y,A,E,C,v,b){let w=y/C,R=A/v,D=y/2,N=A/2,B=E/2,F=C+1,z=v+1,V=0,re=0,ie=new I;for(let ye=0;ye<z;ye++){let Se=ye*R-N;for(let Fe=0;Fe<F;Fe++){let tt=Fe*w-D;ie[M]=tt*g,ie[u]=Se*_,ie[f]=B,c.push(ie.x,ie.y,ie.z),ie[M]=0,ie[u]=0,ie[f]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),p.push(Fe/C),p.push(1-ye/v),V+=1}}for(let ye=0;ye<v;ye++)for(let Se=0;Se<C;Se++){let Fe=d+Se+F*ye,tt=d+Se+F*(ye+1),at=d+(Se+1)+F*(ye+1),$e=d+(Se+1)+F*ye;l.push(Fe,tt,$e),l.push(tt,at,$e),re+=6}a.addGroup(m,re,b),m+=re,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Hs=class i extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,m=2*p+d,x=n*2+r,M=s+1,u=new I,f=new I;for(let g=0;g<=x;g++){let _=0,y=0,A=0,E=0;if(g<=n){let b=g/n,w=b*Math.PI/2;y=-h-e*Math.cos(w),A=e*Math.sin(w),E=-e*Math.cos(w),_=b*p}else if(g<=n+r){let b=(g-n)/r;y=-h+b*t,A=e,E=0,_=p+b*d}else{let b=(g-n-r)/n,w=b*Math.PI/2;y=h+e*Math.sin(w),A=e*Math.cos(w),E=e*Math.sin(w),_=p+d+b*p}let C=Math.max(0,Math.min(1,_/m)),v=0;g===0?v=.5/s:g===x&&(v=-.5/s);for(let b=0;b<=s;b++){let w=b/s,R=w*Math.PI*2,D=Math.sin(R),N=Math.cos(R);f.x=-A*N,f.y=y,f.z=A*D,a.push(f.x,f.y,f.z),u.set(-A*N,E,A*D),u.normalize(),l.push(u.x,u.y,u.z),c.push(w+v,C)}if(g>0){let b=(g-1)*M;for(let w=0;w<s;w++){let R=b+w,D=b+w+1,N=g*M+w,B=g*M+w+1;o.push(R,D,N),o.push(D,B,N)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yi=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],m=[],x=0,M=[],u=n/2,f=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function g(){let y=new I,A=new I,E=0,C=(t-e)/n;for(let v=0;v<=r;v++){let b=[],w=v/r,R=w*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,B=N*l+a,F=Math.sin(B),z=Math.cos(B);A.x=R*F,A.y=-w*n+u,A.z=R*z,p.push(A.x,A.y,A.z),y.set(F,C,z).normalize(),d.push(y.x,y.y,y.z),m.push(N,1-w),b.push(x++)}M.push(b)}for(let v=0;v<s;v++)for(let b=0;b<r;b++){let w=M[b][v],R=M[b+1][v],D=M[b+1][v+1],N=M[b][v+1];(e>0||b!==0)&&(h.push(w,R,N),E+=3),(t>0||b!==r-1)&&(h.push(R,D,N),E+=3)}c.addGroup(f,E,0),f+=E}function _(y){let A=x,E=new Q,C=new I,v=0,b=y===!0?e:t,w=y===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,u*w,0),d.push(0,w,0),m.push(.5,.5),x++;let R=x;for(let D=0;D<=s;D++){let B=D/s*l+a,F=Math.cos(B),z=Math.sin(B);C.x=b*z,C.y=u*w,C.z=b*F,p.push(C.x,C.y,C.z),d.push(0,w,0),E.x=F*.5+.5,E.y=z*.5*w+.5,m.push(E.x,E.y),x++}for(let D=0;D<s;D++){let N=A+D,B=R+D;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),v+=3}c.addGroup(f,v,y===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class i extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let _=new I,y=new I,A=new I;for(let E=0;E<t.length;E+=3)m(t[E+0],_),m(t[E+1],y),m(t[E+2],A),l(_,y,A,g)}function l(g,_,y,A){let E=A+1,C=[];for(let v=0;v<=E;v++){C[v]=[];let b=g.clone().lerp(y,v/E),w=_.clone().lerp(y,v/E),R=E-v;for(let D=0;D<=R;D++)D===0&&v===E?C[v][D]=b:C[v][D]=b.clone().lerp(w,D/R)}for(let v=0;v<E;v++)for(let b=0;b<2*(E-v)-1;b++){let w=Math.floor(b/2);b%2===0?(d(C[v][w+1]),d(C[v+1][w]),d(C[v][w])):(d(C[v][w+1]),d(C[v+1][w+1]),d(C[v+1][w]))}}function c(g){let _=new I;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(g),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let g=new I;for(let _=0;_<r.length;_+=3){g.x=r[_+0],g.y=r[_+1],g.z=r[_+2];let y=u(g)/2/Math.PI+.5,A=f(g)/Math.PI+.5;o.push(y,1-A)}x(),p()}function p(){for(let g=0;g<o.length;g+=6){let _=o[g+0],y=o[g+2],A=o[g+4],E=Math.max(_,y,A),C=Math.min(_,y,A);E>.9&&C<.1&&(_<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),A<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function m(g,_){let y=g*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function x(){let g=new I,_=new I,y=new I,A=new I,E=new Q,C=new Q,v=new Q;for(let b=0,w=0;b<r.length;b+=9,w+=6){g.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),A.copy(g).add(_).add(y).divideScalar(3);let R=u(A);M(E,w+0,g,R),M(C,w+2,_,R),M(v,w+4,y,R)}}function M(g,_,y,A){A<0&&g.x===1&&(o[_]=g.x-1),y.x===0&&y.z===0&&(o[_]=A/2/Math.PI+.5)}function u(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Do=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Q:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Mt;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(_t(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(_t(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Q){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*p+this.aX,c=d*p+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends Ir{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var pf=new I,mf=new I,Eh=new tu,Th=new tu,wh=new tu,ds=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(p),m),M=Math.pow(p.distanceToSquared(d),m),u=Math.pow(d.distanceToSquared(h),m);M<1e-4&&(M=1),x<1e-4&&(x=M),u<1e-4&&(u=M),Eh.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,x,M,u),Th.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,x,M,u),wh.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,x,M,u)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Th.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),wh.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(Eh.calc(l),Th.calc(l),wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function sp(i,e){let t=1-i;return t*t*e}function rp(i,e){return 2*(1-i)*i*e}function op(i,e){return i*i*e}function po(i,e,t,n){return sp(i,e)+rp(i,t)+op(i,n)}function ap(i,e){let t=1-i;return t*t*t*e}function lp(i,e){let t=1-i;return 3*t*t*i*e}function cp(i,e){return 3*(1-i)*i*i*e}function hp(i,e){return i*i*i*e}function mo(i,e,t,n,s){return ap(i,e)+lp(i,t)+cp(i,n)+hp(i,s)}var Lo=class extends Jn{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Jn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Jn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Jn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Jn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Jn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,l.x,c.x,h.x,p.x),gf(a,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:ds,CubicBezierCurve:Lo,CubicBezierCurve3:Sl,EllipseCurve:Ir,LineCurve:No,LineCurve3:El,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fo,SplineCurve:Vs}),wl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Tl[s.type]().fromJSON(s))}return this}},Oo=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Uo(this.currentPoint.clone(),new Q(e,t),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Lo(this.currentPoint.clone(),new Q(e,t),new Q(n,s),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ir(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mi=class extends Oo{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oo().fromJSON(s))}return this}};function up(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ad(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,p=l;for(let d=t;d<s;d+=t){let m=i[d],x=i[d+1];m<a&&(a=m),x<l&&(l=x),m>h&&(h=m),x>p&&(p=x)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Bo(r,o,t,a,l,c,0),o}function ad(i,e,t,n,s){let r;if(s===Ap(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=xf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=xf(o/n|0,i[o],i[o+1],r);return r&&Dr(r,r.next)&&(ko(r),r=r.next),r}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dr(t,t.next)||$t(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dp(i,n,s,r):fp(i)){e.push(l.i,i.i,c.i),ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pp(Gs(i),e),Bo(i,e,t,n,s,r,2)):o===2&&mp(i,e,t,n,s,r):Bo(Gs(i),e,t,n,s,r,1);break}}}function fp(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=p&&x.y<=m&&ho(s,a,r,l,o,c,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function dp(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,m=Math.min(a,l,c),x=Math.min(h,p,d),M=Math.max(a,l,c),u=Math.max(h,p,d),f=Nh(m,x,e,t,n),g=Nh(M,u,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=g;){if(_.x>=m&&_.x<=M&&_.y>=x&&_.y<=u&&_!==s&&_!==o&&ho(a,h,l,p,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=M&&y.y>=x&&y.y<=u&&y!==s&&y!==o&&ho(a,h,l,p,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=m&&_.x<=M&&_.y>=x&&_.y<=u&&_!==s&&_!==o&&ho(a,h,l,p,c,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=m&&y.x<=M&&y.y>=x&&y.y<=u&&y!==s&&y!==o&&ho(a,h,l,p,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Dr(n,s)&&cd(n,t,t.next,s)&&zo(n,s)&&zo(s,n)&&(e.push(n.i,t.i,s.i),ko(t),ko(t.next),t=i=s),t=t.next}while(t!==i);return Gs(t)}function mp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ep(o,a)){let l=hd(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Bo(o,e,t,n,s,r,0),Bo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ad(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sp(c))}s.sort(xp);for(let r=0;r<s.length;r++)t=_p(s[r],t);return t}function xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _p(i,e){let t=vp(i,e);if(!t)return e;let n=hd(t,i);return Gs(n,n.next),Gs(t,t.next)}function vp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,t))return t;do{if(Dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);zo(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&yp(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function yp(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Mp(i,e,t,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bp(s)}function bp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ld(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ho(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ld(i,e,t,n,s,r,o,a)}function Ep(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tp(i,e)&&(zo(i,e)&&zo(e,i)&&wp(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Dr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dr(i,e){return i.x===e.x&&i.y===e.y}function cd(i,e,t,n){let s=Qa($t(i,e,t)),r=Qa($t(i,e,n)),o=Qa($t(t,n,i)),a=Qa($t(t,n,e));return!!(s!==r&&o!==a||s===0&&ja(i,t,e)||r===0&&ja(i,n,e)||o===0&&ja(t,i,n)||a===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qa(i){return i>0?1:i<0?-1:0}function Tp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hd(i,e){let t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xf(i,e,t,n){let s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fh=class{static triangulate(e,t,n=2){return up(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_f(e),vf(n,e);let o=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vf(n,t[l]);let a=Fh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ps=class i extends It{constructor(e=new Mi([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Rp,_,y=!1,A,E,C,v;if(f){_=f.getSpacedPoints(h),y=!0,d=!1;let oe=f.isCatmullRomCurve3?f.closed:!1;A=f.computeFrenetFrames(h,oe),E=new I,C=new I,v=new I}d||(u=0,m=0,x=0,M=0);let b=a.extractPoints(c),w=b.shape,R=b.holes;if(!Ri.isClockWise(w)){w=w.reverse();for(let oe=0,fe=R.length;oe<fe;oe++){let ce=R[oe];Ri.isClockWise(ce)&&(R[oe]=ce.reverse())}}function N(oe){let ce=10000000000000001e-36,Re=oe[0];for(let be=1;be<=oe.length;be++){let nt=be%oe.length,L=oe[nt],Ye=L.x-Re.x,ze=L.y-Re.y,Je=Ye*Ye+ze*ze,me=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(Re.x),Math.abs(Re.y)),gt=ce*me*me;if(Je<=gt){oe.splice(nt,1),be--;continue}Re=L}}N(w),R.forEach(N);let B=R.length,F=w;for(let oe=0;oe<B;oe++){let fe=R[oe];w=w.concat(fe)}function z(oe,fe,ce){return fe||st("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(fe,ce)}let V=w.length;function re(oe,fe,ce){let Re,be,nt,L=oe.x-fe.x,Ye=oe.y-fe.y,ze=ce.x-oe.x,Je=ce.y-oe.y,me=L*L+Ye*Ye,gt=L*Je-Ye*ze;if(Math.abs(gt)>Number.EPSILON){let P=Math.sqrt(me),S=Math.sqrt(ze*ze+Je*Je),G=fe.x-Ye/P,j=fe.y+L/P,le=ce.x-Je/S,ge=ce.y+ze/S,xe=((le-G)*Je-(ge-j)*ze)/(L*Je-Ye*ze);Re=G+L*xe-oe.x,be=j+Ye*xe-oe.y;let J=Re*Re+be*be;if(J<=2)return new Q(Re,be);nt=Math.sqrt(J/2)}else{let P=!1;L>Number.EPSILON?ze>Number.EPSILON&&(P=!0):L<-Number.EPSILON?ze<-Number.EPSILON&&(P=!0):Math.sign(Ye)===Math.sign(Je)&&(P=!0),P?(Re=-Ye,be=L,nt=Math.sqrt(me)):(Re=L,be=Ye,nt=Math.sqrt(me/2))}return new Q(Re/nt,be/nt)}let ie=[];for(let oe=0,fe=F.length,ce=fe-1,Re=oe+1;oe<fe;oe++,ce++,Re++)ce===fe&&(ce=0),Re===fe&&(Re=0),ie[oe]=re(F[oe],F[ce],F[Re]);let ye=[],Se,Fe=ie.concat();for(let oe=0,fe=B;oe<fe;oe++){let ce=R[oe];Se=[];for(let Re=0,be=ce.length,nt=be-1,L=Re+1;Re<be;Re++,nt++,L++)nt===be&&(nt=0),L===be&&(L=0),Se[Re]=re(ce[Re],ce[nt],ce[L]);ye.push(Se),Fe=Fe.concat(Se)}let tt;if(u===0)tt=Ri.triangulateShape(F,R);else{let oe=[],fe=[];for(let ce=0;ce<u;ce++){let Re=ce/u,be=m*Math.cos(Re*Math.PI/2),nt=x*Math.sin(Re*Math.PI/2)+M;for(let L=0,Ye=F.length;L<Ye;L++){let ze=z(F[L],ie[L],nt);Oe(ze.x,ze.y,-be),Re===0&&oe.push(ze)}for(let L=0,Ye=B;L<Ye;L++){let ze=R[L];Se=ye[L];let Je=[];for(let me=0,gt=ze.length;me<gt;me++){let P=z(ze[me],Se[me],nt);Oe(P.x,P.y,-be),Re===0&&Je.push(P)}Re===0&&fe.push(Je)}}tt=Ri.triangulateShape(oe,fe)}let at=tt.length,$e=x+M;for(let oe=0;oe<V;oe++){let fe=d?z(w[oe],Fe[oe],$e):w[oe];y?(C.copy(A.normals[0]).multiplyScalar(fe.x),E.copy(A.binormals[0]).multiplyScalar(fe.y),v.copy(_[0]).add(C).add(E),Oe(v.x,v.y,v.z)):Oe(fe.x,fe.y,0)}for(let oe=1;oe<=h;oe++)for(let fe=0;fe<V;fe++){let ce=d?z(w[fe],Fe[fe],$e):w[fe];y?(C.copy(A.normals[oe]).multiplyScalar(ce.x),E.copy(A.binormals[oe]).multiplyScalar(ce.y),v.copy(_[oe]).add(C).add(E),Oe(v.x,v.y,v.z)):Oe(ce.x,ce.y,p/h*oe)}for(let oe=u-1;oe>=0;oe--){let fe=oe/u,ce=m*Math.cos(fe*Math.PI/2),Re=x*Math.sin(fe*Math.PI/2)+M;for(let be=0,nt=F.length;be<nt;be++){let L=z(F[be],ie[be],Re);Oe(L.x,L.y,p+ce)}for(let be=0,nt=R.length;be<nt;be++){let L=R[be];Se=ye[be];for(let Ye=0,ze=L.length;Ye<ze;Ye++){let Je=z(L[Ye],Se[Ye],Re);y?Oe(Je.x,Je.y+_[h-1].y,_[h-1].x+ce):Oe(Je.x,Je.y,p+ce)}}}ee(),pe();function ee(){let oe=s.length/3;if(d){let fe=0,ce=V*fe;for(let Re=0;Re<at;Re++){let be=tt[Re];We(be[2]+ce,be[1]+ce,be[0]+ce)}fe=h+u*2,ce=V*fe;for(let Re=0;Re<at;Re++){let be=tt[Re];We(be[0]+ce,be[1]+ce,be[2]+ce)}}else{for(let fe=0;fe<at;fe++){let ce=tt[fe];We(ce[2],ce[1],ce[0])}for(let fe=0;fe<at;fe++){let ce=tt[fe];We(ce[0]+V*h,ce[1]+V*h,ce[2]+V*h)}}n.addGroup(oe,s.length/3-oe,0)}function pe(){let oe=s.length/3,fe=0;ue(F,fe),fe+=F.length;for(let ce=0,Re=R.length;ce<Re;ce++){let be=R[ce];ue(be,fe),fe+=be.length}n.addGroup(oe,s.length/3-oe,1)}function ue(oe,fe){let ce=oe.length;for(;--ce>=0;){let Re=ce,be=ce-1;be<0&&(be=oe.length-1);for(let nt=0,L=h+u*2;nt<L;nt++){let Ye=V*nt,ze=V*(nt+1),Je=fe+Re+Ye,me=fe+be+Ye,gt=fe+be+ze,P=fe+Re+ze;Ke(Je,me,gt,P)}}}function Oe(oe,fe,ce){l.push(oe),l.push(fe),l.push(ce)}function We(oe,fe,ce){mt(oe),mt(fe),mt(ce);let Re=s.length/3,be=g.generateTopUV(n,s,Re-3,Re-2,Re-1);je(be[0]),je(be[1]),je(be[2])}function Ke(oe,fe,ce,Re){mt(oe),mt(fe),mt(Re),mt(fe),mt(ce),mt(Re);let be=s.length/3,nt=g.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);je(nt[0]),je(nt[1]),je(nt[3]),je(nt[1]),je(nt[2]),je(nt[3])}function mt(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function je(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tl[s.type]().fromJSON(s)),new i(n,e.options)}},Rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Q(r,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],m=e[s*3+1],x=e[s*3+2],M=e[r*3],u=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-p),new Q(d,1-x),new Q(M,1-f)]:[new Q(a,1-l),new Q(h,1-p),new Q(m,1-x),new Q(u,1-f)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ho=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ni=class i extends It{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,p=new I,d=new Q,m=new I,x=new I,M=new I,u=0,f=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:u=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,m.x=f*1,m.y=-u,m.z=f*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:u=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,m.x=f*1,m.y=-u,m.z=f*0,x.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(x)}for(let g=0;g<=t;g++){let _=n+g*h*s,y=Math.sin(_),A=Math.cos(_);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*y,p.y=e[E].y,p.z=e[E].x*A,o.push(p.x,p.y,p.z),d.x=g/t,d.y=E/(e.length-1),a.push(d.x,d.y);let C=l[3*E+0]*y,v=l[3*E+1],b=l[3*E+0]*A;c.push(C,v,b)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let y=_+g*e.length,A=y,E=y+e.length,C=y+e.length+1,v=y+1;r.push(A,E,v),r.push(C,v,E)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ui=class i extends Pr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=e/a,d=t/l,m=[],x=[],M=[],u=[];for(let f=0;f<h;f++){let g=f*d-o;for(let _=0;_<c;_++){let y=_*p-r;x.push(y,-g,0),M.push(0,0,1),u.push(_/a),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){let _=g+c*f,y=g+c*(f+1),A=g+1+c*(f+1),E=g+1+c*f;m.push(_,y,E),m.push(y,A,E)}this.setIndex(m),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(M,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vo=class i extends It{constructor(e=new Mi([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(o,2));function c(h){let p=s.length/3,d=h.extractPoints(t),m=d.shape,x=d.holes;Ri.isClockWise(m)===!1&&(m=m.reverse());for(let u=0,f=x.length;u<f;u++){let g=x[u];Ri.isClockWise(g)===!0&&(x[u]=g.reverse())}let M=Ri.triangulateShape(m,x);for(let u=0,f=x.length;u<f;u++){let g=x[u];m=m.concat(g)}for(let u=0,f=m.length;u<f;u++){let g=m[u];s.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let u=0,f=M.length;u<f;u++){let g=M[u],_=g[0]+p,y=g[1]+p,A=g[2]+p;n.push(_,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Pp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Pp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var In=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new I,d=new I,m=[],x=[],M=[],u=[];for(let f=0;f<=n;f++){let g=[],_=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let E=A/t;p.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),p.y=e*Math.cos(o+_*a),p.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),x.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),u.push(E+y,1-_),g.push(c++)}h.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let _=h[f][g+1],y=h[f][g],A=h[f+1][g],E=h[f+1][g+1];(f!==0||o>0)&&m.push(_,y,E),(f!==n-1||l<Math.PI)&&m.push(y,A,E)}this.setIndex(m),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(M,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ws=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new I,m=new I,x=new I;for(let M=0;M<=n;M++){let u=o+M/n*a;for(let f=0;f<=s;f++){let g=f/s*r;m.x=(e+t*Math.cos(u))*Math.cos(g),m.y=(e+t*Math.cos(u))*Math.sin(g),m.z=t*Math.sin(u),c.push(m.x,m.y,m.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),x.subVectors(m,d).normalize(),h.push(x.x,x.y,x.z),p.push(f/s),p.push(M/n)}}for(let M=1;M<=n;M++)for(let u=1;u<=s;u++){let f=(s+1)*M+u-1,g=(s+1)*(M-1)+u-1,_=(s+1)*(M-1)+u,y=(s+1)*M+u;l.push(f,g,y),l.push(g,_,y)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xs=class i extends It{constructor(e=new Fo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new Q,h=new I,p=[],d=[],m=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function M(){for(let _=0;_<t;_++)u(_);u(r===!1?t:0),g(),f()}function u(_){h=e.getPointAt(_/t,h);let y=o.normals[_],A=o.binormals[_];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,v=Math.sin(C),b=-Math.cos(C);l.x=b*y.x+v*A.x,l.y=b*y.y+v*A.y,l.z=b*y.z+v*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,p.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let A=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),C=(s+1)*_+y,v=(s+1)*(_-1)+y;x.push(A,E,v),x.push(E,C,v)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yf(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var zn={clone:Js,merge:Ln},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lr=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends si{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Wo=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Al=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function el(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,a=2*t-n;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,l=2*n-t;break;case Ih:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),M=x*x,u=M*x,f=-d*u+2*d*M-d*x,g=(1+d)*u+(-1.5-2*d)*M+(-.5+d)*x+1,_=(-1-m)*u+(1.5+m)*M+.5*x,y=m*u-m*M;for(let A=0;A!==a;++A)r[A]=f*o[h+A]+g*o[c+A]+_*o[l+A]+y*o[p+A];return r}},Pl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},Il=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.settings||this.DefaultSettings_,p=h.inTangents,d=h.outTangents;if(!p||!d){let M=(n-t)/(s-t),u=1-M;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*M;return r}let m=a*2,x=e-1;for(let M=0;M!==a;++M){let u=o[c+M],f=o[l+M],g=x*m+M*2,_=d[g],y=d[g+1],A=e*m+M*2,E=p[A],C=p[A+1],v=(n-t)/(s-t),b,w,R,D,N;for(let B=0;B<8;B++){b=v*v,w=b*v,R=1-v,D=R*R,N=D*R;let z=N*t+3*D*v*_+3*R*b*E+w*s-n;if(Math.abs(z)<1e-10)break;let V=3*D*(_-t)+6*R*v*(E-_)+3*b*(s-E);if(Math.abs(V)<1e-10)break;v=v-z/V,v=Math.max(0,Math.min(1,v))}r[M]=N*u+3*D*v*y+3*R*b*C+w*f}return r}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,d=p-n,m=p+n;for(let x=0;x!==n;++x){let M=t[p+x];if(M!==t[d+x]||M!==t[m+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[p+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=pl;var gs=class extends Kn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=go;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="color";var Nl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Di.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Kn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=go;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new Ol,Bl=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new Mt,Mf=new I,bf=new I,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===br||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new I,nl=new Di,Ti=new I,Zo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(tl,nl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new I,Sf=new Q,Ef=new Q,mn=class extends Zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Ef),t.subVectors(Ef,Sf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oh=class extends Yo{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$o=class extends _s{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bh=class extends Yo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},hn=class extends _s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vs=class extends Zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends Yo{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new zh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Jo=class extends _s{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var vr=-90,yr=1,zl=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(vr,yr,e,t);s.layers=this.layers,this.add(s);let r=new mn(vr,yr,e,t);r.layers=this.layers,this.add(r);let o=new mn(vr,yr,e,t);o.layers=this.layers,this.add(o);let a=new mn(vr,yr,e,t);a.layers=this.layers,this.add(a);let l=new mn(vr,yr,e,t);l.layers=this.layers,this.add(l);let c=new mn(vr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},kl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ko=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Np.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Np(){this._document.hidden===!1&&this.reset()}var iu="\\[\\]\\.:\\/",Up=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Fp="[^"+iu.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",su),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Hp=new RegExp("^"+Op+Bp+zp+kp+"$"),Vp=["material","materials","bones","map"],kh=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(e){let t=Hp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=kh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Tf=new Mt,jo=class{constructor(e,t,n=0,s=1/0){this.ray=new Rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,n=[]){return Hh(e,this,n,t),n.sort(wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hh(e[s],this,n,t);return n.sort(wf),n}};function wf(i,e){return i.distance-e.distance}function Hh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],e,t,!0)}}var hu=class hu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hu.prototype.isMatrix2=!0;var Vh=hu;function ru(i,e,t,n){let s=Gp(n);switch(t){case Kh:return i*e;case Jl:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Ql:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case sc:case rc:case ac:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:case da:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gp(i){switch(i){case Dn:case Yh:return{byteLength:1,components:1};case Fr:case Zh:case sn:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Si:case Yl:case oi:return{byteLength:4,components:1};case $h:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Nd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<p.length;m++){let x=p[d],M=p[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,p[d]=M)}p.length=d+1;for(let m=0,x=p.length;m<x;m++){let M=p[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Xm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
void main () {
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,gx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,_x=`#define TOON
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
}`,vx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:$p,alphatest_fragment:Jp,alphatest_pars_fragment:Kp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:_m,displacementmap_vertex:vm,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:bm,colorspace_pars_fragment:Sm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Dm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:vg,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:Eg,dithering_pars_fragment:Tg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Dg,skinning_pars_vertex:Lg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:zg,transmission_fragment:kg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:$g,cube_vert:Jg,cube_frag:Kg,depth_vert:jg,depth_frag:Qg,distance_vert:ex,distance_frag:tx,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:xx,meshtoon_vert:_x,meshtoon_frag:vx,points_vert:yx,points_frag:Mx,shadow_vert:bx,shadow_frag:Sx,sprite_vert:Ex,sprite_frag:Tx},Ue={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Bi={basic:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Ln([Ue.points,Ue.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Ln([Ue.common,Ue.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Ln([Ue.sprite,Ue.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Ln([Ue.lights,Ue.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Bi.physical={uniforms:Ln([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Dc={r:0,b:0,g:0},wx=new Mt,Ud=new ft;Ud.set(-1,0,0,0,1,0,0,0,1);function Ax(i,e,t,n,s,r){let o=new Te(0),a=s===!0?0:1,l,c,h=null,p=0,d=null;function m(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){let y=g.backgroundBlurriness>0;_=e.get(_,y)}return _}function x(g){let _=!1,y=m(g);y===null?u(o,a):y&&y.isColor&&(u(y,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(g,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===aa)?(c===void 0&&(c=new Ft(new ri(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Js(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ud),c.material.toneMapped=bt.getTransfer(y.colorSpace)!==At,(h!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ft(new Ot(2,2),new Dt({name:"BackgroundMaterial",uniforms:Js(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function u(g,_){g.getRGB(Dc,nu(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,_,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),a=_,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,u(o,a)},render:x,addToRenderList:M,dispose:f}}function Rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,D,N,B,F){let z=!1,V=p(R,B,N,D);r!==V&&(r=V,c(r.object)),z=m(R,B,N,F),z&&x(R,B,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(R,D,N,B),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function p(R,D,N,B){let F=B.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let V=R.isInstancedMesh===!0?R.id:0,re=z[V];re===void 0&&(re={},z[V]=re);let ie=re[N.id];ie===void 0&&(ie={},re[N.id]=ie);let ye=ie[F];return ye===void 0&&(ye=d(l()),ie[F]=ye),ye}function d(R){let D=[],N=[],B=[];for(let F=0;F<t;F++)D[F]=0,N[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,D,N,B){let F=r.attributes,z=D.attributes,V=0,re=N.getAttributes();for(let ie in re)if(re[ie].location>=0){let Se=F[ie],Fe=z[ie];if(Fe===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(Fe=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(Fe=R.instanceColor)),Se===void 0||Se.attribute!==Fe||Fe&&Se.data!==Fe.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function x(R,D,N,B){let F={},z=D.attributes,V=0,re=N.getAttributes();for(let ie in re)if(re[ie].location>=0){let Se=z[ie];Se===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor));let Fe={};Fe.attribute=Se,Se&&Se.data&&(Fe.data=Se.data),F[ie]=Fe,V++}r.attributes=F,r.attributesNum=V,r.index=B}function M(){let R=r.newAttributes;for(let D=0,N=R.length;D<N;D++)R[D]=0}function u(R){f(R,0)}function f(R,D){let N=r.newAttributes,B=r.enabledAttributes,F=r.attributeDivisors;N[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),F[R]!==D&&(i.vertexAttribDivisor(R,D),F[R]=D)}function g(){let R=r.newAttributes,D=r.enabledAttributes;for(let N=0,B=D.length;N<B;N++)D[N]!==R[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function _(R,D,N,B,F,z,V){V===!0?i.vertexAttribIPointer(R,D,N,F,z):i.vertexAttribPointer(R,D,N,B,F,z)}function y(R,D,N,B){M();let F=B.attributes,z=N.getAttributes(),V=D.defaultAttributeValues;for(let re in z){let ie=z[re];if(ie.location>=0){let ye=F[re];if(ye===void 0&&(re==="instanceMatrix"&&R.instanceMatrix&&(ye=R.instanceMatrix),re==="instanceColor"&&R.instanceColor&&(ye=R.instanceColor)),ye!==void 0){let Se=ye.normalized,Fe=ye.itemSize,tt=e.get(ye);if(tt===void 0)continue;let at=tt.buffer,$e=tt.type,ee=tt.bytesPerElement,pe=$e===i.INT||$e===i.UNSIGNED_INT||ye.gpuType===Yl;if(ye.isInterleavedBufferAttribute){let ue=ye.data,Oe=ue.stride,We=ye.offset;if(ue.isInstancedInterleavedBuffer){for(let Ke=0;Ke<ie.locationSize;Ke++)f(ie.location+Ke,ue.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ke=0;Ke<ie.locationSize;Ke++)u(ie.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ke=0;Ke<ie.locationSize;Ke++)_(ie.location+Ke,Fe/ie.locationSize,$e,Se,Oe*ee,(We+Fe/ie.locationSize*Ke)*ee,pe)}else{if(ye.isInstancedBufferAttribute){for(let ue=0;ue<ie.locationSize;ue++)f(ie.location+ue,ye.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ue=0;ue<ie.locationSize;ue++)u(ie.location+ue);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ue=0;ue<ie.locationSize;ue++)_(ie.location+ue,Fe/ie.locationSize,$e,Se,Fe*ee,Fe/ie.locationSize*ue*ee,pe)}}else if(V!==void 0){let Se=V[re];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(ie.location,Se);break;case 3:i.vertexAttrib3fv(ie.location,Se);break;case 4:i.vertexAttrib4fv(ie.location,Se);break;default:i.vertexAttrib1fv(ie.location,Se)}}}}g()}function A(){b();for(let R in n){let D=n[R];for(let N in D){let B=D[N];for(let F in B){let z=B[F];for(let V in z)h(z[V].object),delete z[V];delete B[F]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let N in D){let B=D[N];for(let F in B){let z=B[F];for(let V in z)h(z[V].object),delete z[V];delete B[F]}}delete n[R.id]}function C(R){for(let D in n){let N=n[D];for(let B in N){let F=N[B];if(F[R.id]===void 0)continue;let z=F[R.id];for(let V in z)h(z[V].object),delete z[V];delete F[R.id]}}}function v(R){for(let D in n){let N=n[D],B=R.isInstancedMesh===!0?R.id:0,F=N[B];if(F!==void 0){for(let z in F){let V=F[z];for(let re in V)h(V[re].object),delete V[re];delete F[z]}delete N[B],Object.keys(N).length===0&&delete n[D]}}}function b(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:u,disableUnusedAttributes:g}}function Cx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let v=C===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==oi&&!v)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,maxSamples:A,samples:E}}function Ix(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,m){let x=p.clippingPlanes,M=p.clipIntersection,u=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!u)r?h(null):c();else{let g=r?0:n,_=g*4,y=f.clippingState||null;l.value=y,y=h(x,d,_,m);for(let A=0;A!==_;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,m,x){let M=p!==null?p.length:0,u=null;if(M!==0){if(u=l.value,x!==!0||u===null){let f=m+M*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(u===null||u.length<f)&&(u=new Float32Array(f));for(let _=0,y=m;_!==M;++_,y+=4)o.copy(p[_]).applyMatrix4(g,a),o.normal.toArray(u,y),u[y+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,u}}var Es=4,fd=[.125,.215,.35,.446,.526,.582],Ks=20,Dx=256,ma=new vs,dd=new Te,uu=null,fu=0,du=0,pu=!1,Lx=new I,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lx}=r;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:sn,format:Gn,colorSpace:xo,depthBuffer:!1},s=pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Fx(r,e,t),this._ggxMaterial=Ux(r,e,t)}return s}_compileMaterial(e){let t=new Ft(new It,e);this._renderer.compile(t,ma)}_sceneToCubeUV(e,t,n,s,r){let l=new mn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,m=p.toneMapping;p.getClearColor(dd),p.toneMapping=bi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ft(new ri,new Kt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,u=M.material,f=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(dd),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Br(s,y*A,_>2?A:0,A,A),p.setRenderTarget(s),f&&p.render(M,l),p.render(e,l)}p.toneMapping=m,p.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Br(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ma)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-h*h),d=0+c*1.25,m=p*d,{_lodMax:x}=this,M=this._sizeLods[n],u=3*M*(n>x-Es?n-x+Es:0),f=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,Br(r,u,f,3*M,2*M),s.setRenderTarget(r),s.render(a,ma),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Br(e,u,f,3*M,2*M),s.setRenderTarget(e),s.render(a,ma)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");let h=3,p=this._lodMeshes[s];p.material=c;let d=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ks-1),M=r/x,u=isFinite(r)?1+Math.floor(h*M):Ks;u>Ks&&rt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Ks}`);let f=[],g=0;for(let C=0;C<Ks;++C){let v=C/M,b=Math.exp(-v*v/2);f.push(b),C===0?g+=b:C<u&&(g+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/g;d.envMap.value=e.texture,d.samples.value=u,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-Es?s-_+Es:0),E=4*(this._cubeSize-y);Br(t,A,E,3*y,2*y),l.setRenderTarget(t),l.render(p,ma)}};function Nx(i){let e=[],t=[],n=[],s=i,r=i-Es+1+fd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Es?l=fd[o-i+Es-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,p=1+c,d=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,x=6,M=3,u=2,f=1,g=new Float32Array(M*x*m),_=new Float32Array(u*x*m),y=new Float32Array(f*x*m);for(let E=0;E<m;E++){let C=E%3*2/3-1,v=E>2?0:-1,b=[C,v,0,C+2/3,v,0,C+2/3,v+1,0,C,v,0,C+2/3,v+1,0,C,v+1,0];g.set(b,M*x*E),_.set(d,u*x*E);let w=[E,E,E,E,E,E];y.set(w,f*x*E)}let A=new It;A.setAttribute("position",new an(g,M)),A.setAttribute("uv",new an(_,u)),A.setAttribute("faceIndex",new an(y,f)),n.push(new Ft(A,null)),s>Es&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function pd(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ux(i,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Dx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function Fx(i,e,t){let n=new Float32Array(Ks),s=new I(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function md(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function gd(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function Fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Nc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:jt});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===Ms&&(t.minFilter=En),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function Ox(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Wl||m===Xl)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let M=new Nc(x.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let m=d.mapping,x=m===Wl||m===Xl,M=m===ys||m===$s;if(x||M){let u=t.get(d),f=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new kr(i)),u=x?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{let g=d.image;return x&&g&&g.height>0||M&&g&&l(g)?(n===null&&(n=new kr(i)),u=x?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function a(d,m){return m===Wl?d.mapping=ys:m===Xl&&(d.mapping=$s),d}function l(d){let m=0,x=6;for(let M=0;M<x;M++)d[M]!==void 0&&m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gl("WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,e,t,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function c(p){let d=[],m=p.index,x=p.attributes.position,M=0;if(x===void 0)return;if(m!==null){let g=m.array;M=m.version;for(let _=0,y=g.length;_<y;_+=3){let A=g[_+0],E=g[_+1],C=g[_+2];d.push(A,E,E,C,C,A)}}else{let g=x.array;M=x.version;for(let _=0,y=g.length/3-1;_<y;_+=3){let A=_+0,E=_+1,C=_+2;d.push(A,E,E,C,C,A)}}let u=new(x.count>=65535?Eo:So)(d,1);u.version=M;let f=r.get(p);f&&e.remove(f),r.set(p,u)}function h(p){let d=r.get(p);if(d){let m=p.index;m!==null&&d.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:h}}function kx(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*o,m),t.update(d,n,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let M=0;for(let u=0;u<m;u++)M+=d[u];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,e,t){let n=new WeakMap,s=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;m===!0&&(_=1),x===!0&&(_=2),M===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*p),C=new Mo(E,y,A,p);C.type=oi,C.needsUpdate=!0;let v=_*4;for(let w=0;w<p;w++){let R=u[w],D=f[w],N=g[w],B=y*A*4*w;for(let F=0;F<R.count;F++){let z=F*v;m===!0&&(s.fromBufferAttribute(R,F),E[B+z+0]=s.x,E[B+z+1]=s.y,E[B+z+2]=s.z,E[B+z+3]=0),x===!0&&(s.fromBufferAttribute(D,F),E[B+z+4]=s.x,E[B+z+5]=s.y,E[B+z+6]=s.z,E[B+z+7]=0),M===!0&&(s.fromBufferAttribute(N,F),E[B+z+8]=s.x,E[B+z+9]=s.y,E[B+z+10]=s.z,E[B+z+11]=N.itemSize===4?s.w:1)}}d={count:p,texture:C,size:new Q(y,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Wx={[ta]:"LINEAR_TONE_MAPPING",[na]:"REINHARD_TONE_MAPPING",[ia]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[ra]:"AGX_TONE_MAPPING",[oa]:"NEUTRAL_TONE_MAPPING",[sa]:"CUSTOM_TONE_MAPPING"};function Xx(i,e,t,n,s){let r=new qt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new vi(e,t):void 0}),o=new qt(e,t,{type:sn,depthBuffer:!1,stencilBuffer:!1}),a=new It;a.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new ct([0,2,0,0,2,0],2));let l=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ft(a,l),h=new vs(-1,1,1,-1,0,1),p=null,d=null,m=!1,x,M=null,u=[],f=!1;this.setSize=function(g,_){r.setSize(g,_),o.setSize(g,_);for(let y=0;y<u.length;y++){let A=u[y];A.setSize&&A.setSize(g,_)}},this.setEffects=function(g){u=g,f=u.length>0&&u[0].isRenderPass===!0;let _=r.width,y=r.height;for(let A=0;A<u.length;A++){let E=u[A];E.setSize&&E.setSize(_,y)}},this.begin=function(g,_){if(m||g.toneMapping===bi&&u.length===0)return!1;if(M=_,_!==null){let y=_.width,A=_.height;(r.width!==y||r.height!==A)&&this.setSize(y,A)}return f===!1&&g.setRenderTarget(r),x=g.toneMapping,g.toneMapping=bi,!0},this.hasRenderPass=function(){return f},this.end=function(g,_){g.toneMapping=x,m=!0;let y=r,A=o;for(let E=0;E<u.length;E++){let C=u[E];if(C.enabled!==!1&&(C.render(g,A,y,_),C.needsSwap!==!1)){let v=y;y=A,A=v}}if(p!==g.outputColorSpace||d!==g.toneMapping){p=g.outputColorSpace,d=g.toneMapping,l.defines={},bt.getTransfer(p)===At&&(l.defines.SRGB_TRANSFER="");let E=Wx[d];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,g.setRenderTarget(M),g.render(c,h),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Fd=new On,xu=new vi(1,1),Od=new Mo,Bd=new vl,zd=new Ro,xd=[],_d=[],vd=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Mn(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Mn(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),Mn(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=t.isReversedDepthBuffer()?Ic:Pc,r=xu):r=Fd,t.setTexture2D(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bd,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zd,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Od,s)}function u_(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return $x;case 35674:return Jx;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function __(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function b_(i,e){i.uniform4iv(this.addr,e)}function S_(i,e){i.uniform1uiv(this.addr,e)}function E_(i,e){i.uniform2uiv(this.addr,e)}function T_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xu:o=Fd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function R_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bd,r[o])}function C_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zd,r[o])}function P_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Od,r[o])}function I_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return E_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function bd(i,e){i.seq.push(e),i.map[e.id]=e}function D_(i,e,t){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bd(t,c===void 0?new _u(a,i,e):new vu(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new yu(a),bd(t,p)),t=p}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);D_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L_=37297,N_=0;function U_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ed=new ft;function F_(i){bt._getMatrix(Ed,bt.workingColorSpace,i);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case _o:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),a)}else return r}function O_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var B_={[ta]:"Linear",[na]:"Reinhard",[ia]:"Cineon",[Zs]:"ACESFilmic",[ra]:"AgX",[oa]:"Neutral",[sa]:"Custom"};function z_(i,e){let t=B_[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new I;function k_(){bt.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function V_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xa(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(W_,q_)}var X_=new Map;function q_(i,e){let t=vt[e];if(t===void 0){let n=X_.get(e);if(n!==void 0)t=vt[n],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Y_,Z_)}function Z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $_={[qs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function J_(i){return $_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[ys]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[aa]:"ENVMAP_TYPE_CUBE_UV"};function j_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":K_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q_={[$s]:"ENVMAP_MODE_REFRACTION"};function ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tv={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tv[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J_(t),c=j_(t),h=ev(t),p=nv(t),d=iv(t),m=H_(t),x=V_(r),M=s.createProgram(),u,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),u.length>0&&(u+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),f.length>0&&(f+=`
`)):(u=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),f=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?vt.tonemapping_pars_fragment:"",t.toneMapping!==bi?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=Mu(o),o=wd(o,t),o=Ad(o,t),a=Mu(a),a=wd(a,t),a=Ad(a,t),o=Rd(o),a=Rd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,f=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+u+o,y=g+f+a,A=Sd(s,s.VERTEX_SHADER,_),E=Sd(s,s.FRAGMENT_SHADER,y);s.attachShader(M,A),s.attachShader(M,E),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function C(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(M)||"",N=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(E)||"",F=D.trim(),z=N.trim(),V=B.trim(),re=!0,ie=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,E);else{let ye=Td(s,A,"vertex"),Se=Td(s,E,"fragment");st("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+ye+`
`+Se)}else F!==""?rt("WebGLProgram: Program Info Log:",F):(z===""||V==="")&&(ie=!1);ie&&(R.diagnostics={runnable:re,programLog:F,vertexShader:{log:z,prefix:u},fragmentShader:{log:V,prefix:f}})}s.deleteShader(A),s.deleteShader(E),v=new zr(s,M),b=G_(s,M)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,L_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=E,this}var rv=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function ov(i){return i===Ss||i===da||i===pa}function av(i,e,t,n,s,r){let o=new Tr,a=new bu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,b,w,R,D,N){let B=R.fog,F=D.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||z,V),ie=re&&re.mapping===aa?re.image.height:null,ye=m[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Fe=Se!==void 0?Se.length:0,tt=0;F.morphAttributes.position!==void 0&&(tt=1),F.morphAttributes.normal!==void 0&&(tt=2),F.morphAttributes.color!==void 0&&(tt=3);let at,$e,ee,pe;if(ye){let ut=Bi[ye];at=ut.vertexShader,$e=ut.fragmentShader}else at=v.vertexShader,$e=v.fragmentShader,a.update(v),ee=a.getVertexShaderID(v),pe=a.getFragmentShaderID(v);let ue=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),We=D.isInstancedMesh===!0,Ke=D.isBatchedMesh===!0,mt=!!v.map,je=!!v.matcap,oe=!!re,fe=!!v.aoMap,ce=!!v.lightMap,Re=!!v.bumpMap,be=!!v.normalMap,nt=!!v.displacementMap,L=!!v.emissiveMap,Ye=!!v.metalnessMap,ze=!!v.roughnessMap,Je=v.anisotropy>0,me=v.clearcoat>0,gt=v.dispersion>0,P=v.iridescence>0,S=v.sheen>0,G=v.transmission>0,j=Je&&!!v.anisotropyMap,le=me&&!!v.clearcoatMap,ge=me&&!!v.clearcoatNormalMap,xe=me&&!!v.clearcoatRoughnessMap,J=P&&!!v.iridescenceMap,se=P&&!!v.iridescenceThicknessMap,we=S&&!!v.sheenColorMap,Le=S&&!!v.sheenRoughnessMap,de=!!v.specularMap,ne=!!v.specularColorMap,it=!!v.specularIntensityMap,lt=G&&!!v.transmissionMap,xt=G&&!!v.thicknessMap,U=!!v.gradientMap,Me=!!v.alphaMap,te=v.alphaTest>0,Ne=!!v.alphaHash,Ee=!!v.extensions,he=bi;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(he=i.toneMapping);let Xe={shaderID:ye,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:$e,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ke,batchingColor:Ke&&D._colorsTexture!==null,instancing:We,instancingColor:We&&D.instanceColor!==null,instancingMorph:We&&D.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:je,envMap:oe,envMapMode:oe&&re.mapping,envMapCubeUVHeight:ie,aoMap:fe,lightMap:ce,bumpMap:Re,normalMap:be,displacementMap:nt,emissiveMap:L,normalMapObjectSpace:be&&v.normalMapType===Zf,normalMapTangentSpace:be&&v.normalMapType===Or,packedNormalMap:be&&v.normalMapType===Or&&ov(v.normalMap.format),metalnessMap:Ye,roughnessMap:ze,anisotropy:Je,anisotropyMap:j,clearcoat:me,clearcoatMap:le,clearcoatNormalMap:ge,clearcoatRoughnessMap:xe,dispersion:gt,iridescence:P,iridescenceMap:J,iridescenceThicknessMap:se,sheen:S,sheenColorMap:we,sheenRoughnessMap:Le,specularMap:de,specularColorMap:ne,specularIntensityMap:it,transmission:G,transmissionMap:lt,thicknessMap:xt,gradientMap:U,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:te,alphaHash:Ne,combine:v.combine,mapUv:mt&&x(v.map.channel),aoMapUv:fe&&x(v.aoMap.channel),lightMapUv:ce&&x(v.lightMap.channel),bumpMapUv:Re&&x(v.bumpMap.channel),normalMapUv:be&&x(v.normalMap.channel),displacementMapUv:nt&&x(v.displacementMap.channel),emissiveMapUv:L&&x(v.emissiveMap.channel),metalnessMapUv:Ye&&x(v.metalnessMap.channel),roughnessMapUv:ze&&x(v.roughnessMap.channel),anisotropyMapUv:j&&x(v.anisotropyMap.channel),clearcoatMapUv:le&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(v.sheenRoughnessMap.channel),specularMapUv:de&&x(v.specularMap.channel),specularColorMapUv:ne&&x(v.specularColorMap.channel),specularIntensityMapUv:it&&x(v.specularIntensityMap.channel),transmissionMapUv:lt&&x(v.transmissionMap.channel),thicknessMapUv:xt&&x(v.thicknessMap.channel),alphaMapUv:Me&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Je),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(mt||Me),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Oe,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:L&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ht,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ee&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&v.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function u(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)b.push(w),b.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(f(b,v),g(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),v.push(o.mask)}function _(v){let b=m[v.type],w;if(b){let R=Bi[b];w=zn.clone(R.uniforms)}else w=v.uniforms;return w}function y(v,b){let w=h.get(b);return w!==void 0?++w.usedTimes:(w=new sv(i,b,v,s),c.push(w),h.set(b,w)),w}function A(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function C(){a.dispose()}return{getParameters:M,getProgramCacheKey:u,getUniforms:_,acquireProgram:y,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:C}}function lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,x,M,u,f){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:x,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:u,group:f},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=x,g.materialVariant=o(d),g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=u,g.group=f),e++,g}function l(d,m,x,M,u,f){let g=a(d,m,x,M,u,f);x.transmission>0?n.push(g):x.transparent===!0?s.push(g):t.push(g)}function c(d,m,x,M,u,f){let g=a(d,m,x,M,u,f);x.transmission>0?n.unshift(g):x.transparent===!0?s.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||cv),n.length>1&&n.sort(m||Pd),s.length>1&&s.sort(m||Pd)}function p(){for(let d=e,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dv=0;function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){let e=new uv,t=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Mt,o=new Mt;function a(c){let h=0,p=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,x=0,M=0,u=0,f=0,g=0,_=0,y=0,A=0,E=0,C=0;c.sort(pv);for(let b=0,w=c.length;b<w;b++){let R=c[b],D=R.color,N=R.intensity,B=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ss?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*N,p+=D.g*N,d+=D.b*N;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],N);C++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,re=t.get(R);re.shadowIntensity=V.intensity,re.shadowBias=V.bias,re.shadowNormalBias=V.normalBias,re.shadowRadius=V.radius,re.shadowMapSize=V.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=R.shadow.matrix,g++}n.directional[m]=z,m++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(N),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[M]=z;let V=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,V.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[M]=V.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=V.intensity,re.shadowBias=V.bias,re.shadowNormalBias=V.normalBias,re.shadowRadius=V.radius,re.shadowMapSize=V.mapSize,n.spotShadow[M]=re,n.spotShadowMap[M]=F,y++}M++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(D).multiplyScalar(N),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[u]=z,u++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,re=t.get(R);re.shadowIntensity=V.intensity,re.shadowBias=V.bias,re.shadowNormalBias=V.normalBias,re.shadowRadius=V.radius,re.shadowMapSize=V.mapSize,re.shadowCameraNear=V.camera.near,re.shadowCameraFar=V.camera.far,n.pointShadow[x]=re,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=R.shadow.matrix,_++}n.point[x]=z,x++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(N),z.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[f]=z,f++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let v=n.hash;(v.directionalLength!==m||v.pointLength!==x||v.spotLength!==M||v.rectAreaLength!==u||v.hemiLength!==f||v.numDirectionalShadows!==g||v.numPointShadows!==_||v.numSpotShadows!==y||v.numSpotMaps!==A||v.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=u,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,v.directionalLength=m,v.pointLength=x,v.spotLength=M,v.rectAreaLength=u,v.hemiLength=f,v.numDirectionalShadows=g,v.numPointShadows=_,v.numSpotShadows=y,v.numSpotMaps=A,v.numLightProbes=C,n.version=dv++)}function l(c,h){let p=0,d=0,m=0,x=0,M=0,u=h.matrixWorldInverse;for(let f=0,g=c.length;f<g;f++){let _=c[f];if(_.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(u),p++}else if(_.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(u),m++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),o.identity(),r.copy(_.matrixWorld),r.premultiply(u),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),d++}else if(_.isHemisphereLight){let y=n.hemi[M];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(u),M++}}}return{setup:a,setupView:l,state:n}}function Dd(i){let e=new mv(i),t=[],n=[],s=[];function r(d){p.camera=d,t.length=0,n.length=0,s.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dd(i),e.set(s,[a])):r>=o.length?(a=new Dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,vv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],yv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ld=new Mt,ga=new I,gu=new I;function Mv(i,e,t){let n=new Cr,s=new Q,r=new Q,o=new Jt,a=new Al,l=new Rl,c={},h=t.maxTextureSize,p={[Qi]:vn,[vn]:Qi,[Ht]:Ht},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new It;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(x,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let f=this.type;this.render=function(E,C,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===Cf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qs);let b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jt),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==this.type;N&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(F=>F.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,F=E.length;B<F;B++){let z=E[B],V=z.shadow;if(V===void 0){rt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let re=V.getFrameExtents();s.multiply(re),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,V.mapSize.y=r.y));let ie=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=ie,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ur){if(z.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new qt(s.x,s.y,{format:Ss,type:sn,minFilter:En,magFilter:En,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new vi(s.x,s.y,oi),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln}else z.isPointLight?(V.map=new Nc(s.x),V.map.depthTexture=new Ml(s.x,Si)):(V.map=new qt(s.x,s.y),V.map.depthTexture=new vi(s.x,s.y,Si)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Pi,this.type===qs?(V.map.depthTexture.compareFunction=ie?Ic:Pc,V.map.depthTexture.minFilter=En,V.map.depthTexture.magFilter=En):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln);V.camera.updateProjectionMatrix()}let ye=V.map.isWebGLCubeRenderTarget?6:1;for(let Se=0;Se<ye;Se++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let Fe=V.getViewport(Se);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),D.viewport(o)}if(z.isPointLight){let Fe=V.camera,tt=V.matrix,at=z.distance||Fe.far;at!==Fe.far&&(Fe.far=at,Fe.updateProjectionMatrix()),ga.setFromMatrixPosition(z.matrixWorld),Fe.position.copy(ga),gu.copy(Fe.position),gu.add(vv[Se]),Fe.up.copy(yv[Se]),Fe.lookAt(gu),Fe.updateMatrixWorld(),tt.makeTranslation(-ga.x,-ga.y,-ga.z),Ld.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ld,Fe.coordinateSystem,Fe.reversedDepth)}else V.updateMatrices(z);n=V.getFrustum(),y(C,v,V.camera,z,this.type)}V.isPointLightShadow!==!0&&this.type===Ur&&g(V,v),V.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(b,w,R)};function g(E,C){let v=e.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qt(s.x,s.y,{format:Ss,type:sn})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,v,d,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,v,m,M,null)}function _(E,C,v,b){let w=null,R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=v.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=w.uuid,N=C.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let F=B[N];F===void 0&&(F=w.clone(),B[N]=F,C.addEventListener("dispose",A)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,b===Ur?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:p[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=v}return w}function y(E,C,v,b,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Ur)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let N=e.update(E),B=E.material;if(Array.isArray(B)){let F=N.groups;for(let z=0,V=F.length;z<V;z++){let re=F[z],ie=B[re.materialIndex];if(ie&&ie.visible){let ye=_(E,ie,b,w);E.onBeforeShadow(i,E,C,v,N,ye,re),i.renderBufferDirect(v,null,N,ye,E,re),E.onAfterShadow(i,E,C,v,N,ye,re)}}}else if(B.visible){let F=_(E,B,b,w);E.onBeforeShadow(i,E,C,v,N,F,null),i.renderBufferDirect(v,null,N,F,E,null),E.onAfterShadow(i,E,C,v,N,F,null)}}let D=E.children;for(let N=0,B=D.length;N<B;N++)y(D[N],C,v,b,w)}function A(E){E.target.removeEventListener("dispose",A);for(let v in c){let b=c[v],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function bv(i,e){function t(){let U=!1,Me=new Jt,te=null,Ne=new Jt(0,0,0,0);return{setMask:function(Ee){te!==Ee&&!U&&(i.colorMask(Ee,Ee,Ee,Ee),te=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,he,Xe,ut,Bt){Bt===!0&&(Ee*=ut,he*=ut,Xe*=ut),Me.set(Ee,he,Xe,ut),Ne.equals(Me)===!1&&(i.clearColor(Ee,he,Xe,ut),Ne.copy(Me))},reset:function(){U=!1,te=null,Ne.set(-1,0,0,0)}}}function n(){let U=!1,Me=!1,te=null,Ne=null,Ee=null;return{setReversed:function(he){if(Me!==he){let Xe=e.get("EXT_clip_control");he?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Me=he;let ut=Ee;Ee=null,this.setClear(ut)}},getReversed:function(){return Me},setTest:function(he){he?ue(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(he){te!==he&&!U&&(i.depthMask(he),te=he)},setFunc:function(he){if(Me&&(he=sd[he]),Ne!==he){switch(he){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=he}},setLocked:function(he){U=he},setClear:function(he){Ee!==he&&(Ee=he,Me&&(he=1-he),i.clearDepth(he))},reset:function(){U=!1,te=null,Ne=null,Ee=null,Me=!1}}}function s(){let U=!1,Me=null,te=null,Ne=null,Ee=null,he=null,Xe=null,ut=null,Bt=null;return{setTest:function(Rt){U||(Rt?ue(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Rt){Me!==Rt&&!U&&(i.stencilMask(Rt),Me=Rt)},setFunc:function(Rt,en,An){(te!==Rt||Ne!==en||Ee!==An)&&(i.stencilFunc(Rt,en,An),te=Rt,Ne=en,Ee=An)},setOp:function(Rt,en,An){(he!==Rt||Xe!==en||ut!==An)&&(i.stencilOp(Rt,en,An),he=Rt,Xe=en,ut=An)},setLocked:function(Rt){U=Rt},setClear:function(Rt){Bt!==Rt&&(i.clearStencil(Rt),Bt=Rt)},reset:function(){U=!1,Me=null,te=null,Ne=null,Ee=null,he=null,Xe=null,ut=null,Bt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},p={},d={},m=new WeakMap,x=[],M=null,u=!1,f=null,g=null,_=null,y=null,A=null,E=null,C=null,v=new Te(0,0,0),b=0,w=!1,R=null,D=null,N=null,B=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),V=re>=1):ie.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),V=re>=2);let ye=null,Se={},Fe=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),at=new Jt().fromArray(Fe),$e=new Jt().fromArray(tt);function ee(U,Me,te,Ne){let Ee=new Uint8Array(4),he=i.createTexture();i.bindTexture(U,he),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return he}let pe={};pe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(zs),Re(!1),be(Gh),ue(i.CULL_FACE),fe(jt);function ue(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function We(U,Me){return d[U]!==Me?(i.bindFramebuffer(U,Me),d[U]=Me,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Me),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ke(U,Me){let te=x,Ne=!1;if(U){te=m.get(Me),te===void 0&&(te=[],m.set(Me,te));let Ee=U.textures;if(te.length!==Ee.length||te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Xe=Ee.length;he<Xe;he++)te[he]=i.COLOR_ATTACHMENT0+he;te.length=Ee.length,Ne=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(te)}function mt(U){return M!==U?(i.useProgram(U),M=U,!0):!1}let je={[Zn]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};je[Df]=i.MIN,je[Lf]=i.MAX;let oe={[Ys]:i.ZERO,[Nf]:i.ONE,[Uf]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[ea]:i.DST_COLOR,[Qo]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(U,Me,te,Ne,Ee,he,Xe,ut,Bt,Rt){if(U===jt){u===!0&&(Oe(i.BLEND),u=!1);return}if(u===!1&&(ue(i.BLEND),u=!0),U!==Vl){if(U!==f||Rt!==w){if((g!==Zn||A!==Zn)&&(i.blendEquation(i.FUNC_ADD),g=Zn,A=Zn),Rt)switch(U){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",U);break}else switch(U){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",U);break}_=null,y=null,E=null,C=null,v.set(0,0,0),b=0,f=U,w=Rt}return}Ee=Ee||Me,he=he||te,Xe=Xe||Ne,(Me!==g||Ee!==A)&&(i.blendEquationSeparate(je[Me],je[Ee]),g=Me,A=Ee),(te!==_||Ne!==y||he!==E||Xe!==C)&&(i.blendFuncSeparate(oe[te],oe[Ne],oe[he],oe[Xe]),_=te,y=Ne,E=he,C=Xe),(ut.equals(v)===!1||Bt!==b)&&(i.blendColor(ut.r,ut.g,ut.b,Bt),v.copy(ut),b=Bt),f=U,w=!1}function ce(U,Me){U.side===Ht?Oe(i.CULL_FACE):ue(i.CULL_FACE);let te=U.side===vn;Me&&(te=!te),Re(te),U.blending===Bs&&U.transparent===!1?fe(jt):fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ne=U.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),L(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){R!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),R=U)}function be(U){U!==Af?(ue(i.CULL_FACE),U!==D&&(U===Gh?i.cullFace(i.BACK):U===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=U}function nt(U){U!==N&&(V&&i.lineWidth(U),N=U)}function L(U,Me,te){U?(ue(i.POLYGON_OFFSET_FILL),(B!==Me||F!==te)&&(B=Me,F=te,o.getReversed()&&(Me=-Me),i.polygonOffset(Me,te))):Oe(i.POLYGON_OFFSET_FILL)}function Ye(U){U?ue(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ze(U){U===void 0&&(U=i.TEXTURE0+z-1),ye!==U&&(i.activeTexture(U),ye=U)}function Je(U,Me,te){te===void 0&&(ye===null?te=i.TEXTURE0+z-1:te=ye);let Ne=Se[te];Ne===void 0&&(Ne={type:void 0,texture:void 0},Se[te]=Ne),(Ne.type!==U||Ne.texture!==Me)&&(ye!==te&&(i.activeTexture(te),ye=te),i.bindTexture(U,Me||pe[U]),Ne.type=U,Ne.texture=Me)}function me(){let U=Se[ye];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function S(){try{i.texSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function G(){try{i.texSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function ge(){try{i.texStorage2D(...arguments)}catch(U){st("WebGLState:",U)}}function xe(){try{i.texStorage3D(...arguments)}catch(U){st("WebGLState:",U)}}function J(){try{i.texImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function we(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function Le(U,Me){p[U]!==Me&&(i.pixelStorei(U,Me),p[U]=Me)}function de(U){at.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),at.copy(U))}function ne(U){$e.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$e.copy(U))}function it(U,Me){let te=c.get(Me);te===void 0&&(te=new WeakMap,c.set(Me,te));let Ne=te.get(U);Ne===void 0&&(Ne=i.getUniformBlockIndex(Me,U.name),te.set(U,Ne))}function lt(U,Me){let Ne=c.get(Me).get(U);l.get(Me)!==Ne&&(i.uniformBlockBinding(Me,Ne,U.__bindingPointIndex),l.set(Me,Ne))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ye=null,Se={},d={},m=new WeakMap,x=[],M=null,u=!1,f=null,g=null,_=null,y=null,A=null,E=null,C=null,v=new Te(0,0,0),b=0,w=!1,R=null,D=null,N=null,B=null,F=null,at.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Oe,bindFramebuffer:We,drawBuffers:Ke,useProgram:mt,setBlending:fe,setMaterial:ce,setFlipSided:Re,setCullFace:be,setLineWidth:nt,setPolygonOffset:L,setScissorTest:Ye,activeTexture:ze,bindTexture:Je,unbindTexture:me,compressedTexImage2D:gt,compressedTexImage3D:P,texImage2D:J,texImage3D:se,pixelStorei:Le,getParameter:we,updateUBOMapping:it,uniformBlockBinding:lt,texStorage2D:ge,texStorage3D:xe,texSubImage2D:S,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:le,scissor:de,viewport:ne,reset:xt}}function Sv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,p=new Set,d,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,S){return x?new OffscreenCanvas(P,S):vo("canvas")}function u(P,S,G){let j=1,le=gt(P);if((le.width>G||le.height>G)&&(j=G/Math.max(le.width,le.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(j*le.width),xe=Math.floor(j*le.height);d===void 0&&(d=M(ge,xe));let J=S?M(ge,xe):d;return J.width=ge,J.height=xe,J.getContext("2d").drawImage(P,0,0,ge,xe),rt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ge+"x"+xe+")."),J}else return"data"in P&&rt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function f(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,G,j,le,ge=!1){if(P!==null){if(i[P]!==void 0)return i[P];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;j&&(xe=e.get("EXT_texture_norm16"),xe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&xe&&(J=xe.R16_EXT),G===i.SHORT&&xe&&(J=xe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),S===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(J=xe.RG16_EXT),G===i.SHORT&&xe&&(J=xe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(J=xe.RGB16_EXT),G===i.SHORT&&xe&&(J=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let se=ge?_o:bt.getTransfer(le);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=se===At?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(J=xe.RGBA16_EXT),G===i.SHORT&&xe&&(J=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function A(P,S){let G;return P?S===null||S===Si||S===bs?G=i.DEPTH24_STENCIL8:S===oi?G=i.DEPTH32F_STENCIL8:S===Fr&&(G=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Si||S===bs?G=i.DEPTH_COMPONENT24:S===oi?G=i.DEPTH_COMPONENT32F:S===Fr&&(G=i.DEPTH_COMPONENT16),G}function E(P,S){return f(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=P.target;S.removeEventListener("dispose",C),b(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&p.delete(S)}function v(P){let S=P.target;S.removeEventListener("dispose",v),R(S)}function b(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,j=m.get(G);if(j){let le=j[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(P),Object.keys(j).length===0&&m.delete(G)}n.remove(P)}function w(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let G=P.source,j=m.get(G);delete j[S.__cacheKey],o.memory.textures--}function R(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let le=0;le<S.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(S.__webglFramebuffer[j][le]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let j=0,le=G.length;j<le;j++){let ge=n.get(G[j]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(P)}let D=0;function N(){D=0}function B(){return D}function F(P){D=P}function z(){let P=D;return P>=s.maxTextures&&rt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function V(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function re(P,S){let G=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let j=P.image;if(j===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function ie(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Oe(G,P,S);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function ye(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Oe(G,P,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function Se(P,S){let G=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){We(G,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Fe={[Pn]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},tt={[ln]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},at={[$f]:i.NEVER,[ed]:i.ALWAYS,[Jf]:i.LESS,[Pc]:i.LEQUAL,[Kf]:i.EQUAL,[Ic]:i.GEQUAL,[jf]:i.GREATER,[Qf]:i.NOTEQUAL};function $e(P,S){if(S.type===oi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===ql||S.magFilter===la||S.magFilter===Ms||S.minFilter===En||S.minFilter===ql||S.minFilter===la||S.minFilter===Ms)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Fe[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Fe[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Fe[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==la&&S.minFilter!==Ms||S.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));let j=S.source,le=m.get(j);le===void 0&&(le={},m.set(j,le));let ge=V(S);if(ge!==P.__cacheKey){le[ge]===void 0&&(le[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[ge].usedTimes++;let xe=le[P.__cacheKey];xe!==void 0&&(le[P.__cacheKey].usedTimes--,xe.usedTimes===0&&w(S)),P.__cacheKey=ge,P.__webglTexture=le[ge].texture}return G}function pe(P,S,G){return Math.floor(Math.floor(P/G)/S)}function ue(P,S,G,j){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,j,S.data);else{ge.sort((Le,de)=>Le.start-de.start);let xe=0;for(let Le=1;Le<ge.length;Le++){let de=ge[xe],ne=ge[Le],it=de.start+de.count,lt=pe(ne.start,S.width,4),xt=pe(de.start,S.width,4);ne.start<=it+1&&lt===xt&&pe(ne.start+ne.count-1,S.width,4)===lt?de.count=Math.max(de.count,ne.start+ne.count-de.start):(++xe,ge[xe]=ne)}ge.length=xe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Le=0,de=ge.length;Le<de;Le++){let ne=ge[Le],it=Math.floor(ne.start/4),lt=Math.ceil(ne.count/4),xt=it%S.width,U=Math.floor(it/S.width),Me=lt,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),t.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,xt,U,Me,te,G,j,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Oe(P,S,G){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let le=ee(P,S),ge=S.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+G);let xe=n.get(ge);if(ge.version!==xe.__version||le===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=bt.getPrimaries(bt.workingColorSpace),Ne=S.colorSpace===Qn?null:bt.getPrimaries(S.colorSpace),Ee=S.colorSpace===Qn||te===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=u(S.image,!1,s.maxTextureSize);se=me(S,se);let we=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),de=y(S.internalFormat,we,Le,S.normalized,S.colorSpace,S.isVideoTexture);$e(j,S);let ne,it=S.mipmaps,lt=S.isVideoTexture!==!0,xt=xe.__version===void 0||le===!0,U=ge.dataReady,Me=E(S,se);if(S.isDepthTexture)de=A(S.format===Fi,S.type),xt&&(lt?t.texStorage2D(i.TEXTURE_2D,1,de,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,de,se.width,se.height,0,we,Le,null));else if(S.isDataTexture)if(it.length>0){lt&&xt&&t.texStorage2D(i.TEXTURE_2D,Me,de,it[0].width,it[0].height);for(let te=0,Ne=it.length;te<Ne;te++)ne=it[te],lt?U&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ne.width,ne.height,we,Le,ne.data):t.texImage2D(i.TEXTURE_2D,te,de,ne.width,ne.height,0,we,Le,ne.data);S.generateMipmaps=!1}else lt?(xt&&t.texStorage2D(i.TEXTURE_2D,Me,de,se.width,se.height),U&&ue(S,se,we,Le)):t.texImage2D(i.TEXTURE_2D,0,de,se.width,se.height,0,we,Le,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){lt&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,de,it[0].width,it[0].height,se.depth);for(let te=0,Ne=it.length;te<Ne;te++)if(ne=it[te],S.format!==Gn)if(we!==null)if(lt){if(U)if(S.layerUpdates.size>0){let Ee=ru(ne.width,ne.height,S.format,S.type);for(let he of S.layerUpdates){let Xe=ne.data.subarray(he*Ee/ne.data.BYTES_PER_ELEMENT,(he+1)*Ee/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,he,ne.width,ne.height,1,we,Xe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ne.width,ne.height,se.depth,we,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,de,ne.width,ne.height,se.depth,0,ne.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ne.width,ne.height,se.depth,we,Le,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,de,ne.width,ne.height,se.depth,0,we,Le,ne.data)}else{lt&&xt&&t.texStorage2D(i.TEXTURE_2D,Me,de,it[0].width,it[0].height);for(let te=0,Ne=it.length;te<Ne;te++)ne=it[te],S.format!==Gn?we!==null?lt?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ne.width,ne.height,we,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,te,de,ne.width,ne.height,0,ne.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?U&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ne.width,ne.height,we,Le,ne.data):t.texImage2D(i.TEXTURE_2D,te,de,ne.width,ne.height,0,we,Le,ne.data)}else if(S.isDataArrayTexture)if(lt){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,de,se.width,se.height,se.depth),U)if(S.layerUpdates.size>0){let te=ru(se.width,se.height,S.format,S.type);for(let Ne of S.layerUpdates){let Ee=se.data.subarray(Ne*te/se.data.BYTES_PER_ELEMENT,(Ne+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,se.width,se.height,1,we,Le,Ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,Le,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,se.width,se.height,se.depth,0,we,Le,se.data);else if(S.isData3DTexture)lt?(xt&&t.texStorage3D(i.TEXTURE_3D,Me,de,se.width,se.height,se.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,Le,se.data)):t.texImage3D(i.TEXTURE_3D,0,de,se.width,se.height,se.depth,0,we,Le,se.data);else if(S.isFramebufferTexture){if(xt)if(lt)t.texStorage2D(i.TEXTURE_2D,Me,de,se.width,se.height);else{let te=se.width,Ne=se.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,de,te,Ne,0,we,Le,null),te>>=1,Ne>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),se.parentNode!==te){te.appendChild(se),p.add(S),te.onpaint=ut=>{let Bt=ut.changedElements;for(let Rt of p)Bt.includes(Rt.image)&&(Rt.needsUpdate=!0)},te.requestPaint();return}let Ne=0,Ee=i.RGBA,he=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Ne,Ee,he,Xe,se),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&xt){let te=gt(it[0]);t.texStorage2D(i.TEXTURE_2D,Me,de,te.width,te.height)}for(let te=0,Ne=it.length;te<Ne;te++)ne=it[te],lt?U&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,we,Le,ne):t.texImage2D(i.TEXTURE_2D,te,de,we,Le,ne);S.generateMipmaps=!1}else if(lt){if(xt){let te=gt(se);t.texStorage2D(i.TEXTURE_2D,Me,de,te.width,te.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Le,se)}else t.texImage2D(i.TEXTURE_2D,0,de,we,Le,se);f(S)&&g(j),xe.__version=ge.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function We(P,S,G){if(S.image.length!==6)return;let j=ee(P,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let ge=n.get(le);if(le.version!==ge.__version||j===!0){t.activeTexture(i.TEXTURE0+G);let xe=bt.getPrimaries(bt.workingColorSpace),J=S.colorSpace===Qn?null:bt.getPrimaries(S.colorSpace),se=S.colorSpace===Qn||xe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,Le=S.image[0]&&S.image[0].isDataTexture,de=[];for(let he=0;he<6;he++)!we&&!Le?de[he]=u(S.image[he],!0,s.maxCubemapSize):de[he]=Le?S.image[he].image:S.image[he],de[he]=me(S,de[he]);let ne=de[0],it=r.convert(S.format,S.colorSpace),lt=r.convert(S.type),xt=y(S.internalFormat,it,lt,S.normalized,S.colorSpace),U=S.isVideoTexture!==!0,Me=ge.__version===void 0||j===!0,te=le.dataReady,Ne=E(S,ne);$e(i.TEXTURE_CUBE_MAP,S);let Ee;if(we){U&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,xt,ne.width,ne.height);for(let he=0;he<6;he++){Ee=de[he].mipmaps;for(let Xe=0;Xe<Ee.length;Xe++){let ut=Ee[Xe];S.format!==Gn?it!==null?U?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe,0,0,ut.width,ut.height,it,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe,xt,ut.width,ut.height,0,ut.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe,0,0,ut.width,ut.height,it,lt,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe,xt,ut.width,ut.height,0,it,lt,ut.data)}}}else{if(Ee=S.mipmaps,U&&Me){Ee.length>0&&Ne++;let he=gt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,xt,he.width,he.height)}for(let he=0;he<6;he++)if(Le){U?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,de[he].width,de[he].height,it,lt,de[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,de[he].width,de[he].height,0,it,lt,de[he].data);for(let Xe=0;Xe<Ee.length;Xe++){let Bt=Ee[Xe].image[he].image;U?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe+1,0,0,Bt.width,Bt.height,it,lt,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe+1,xt,Bt.width,Bt.height,0,it,lt,Bt.data)}}else{U?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,it,lt,de[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,it,lt,de[he]);for(let Xe=0;Xe<Ee.length;Xe++){let ut=Ee[Xe];U?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe+1,0,0,it,lt,ut.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Xe+1,xt,it,lt,ut.image[he])}}}f(S)&&g(i.TEXTURE_CUBE_MAP),ge.__version=le.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ke(P,S,G,j,le,ge){let xe=r.convert(G.format,G.colorSpace),J=r.convert(G.type),se=y(G.internalFormat,xe,J,G.normalized,G.colorSpace),we=n.get(S),Le=n.get(G);if(Le.__renderTarget=S,!we.__hasExternalTextures){let de=Math.max(1,S.width>>ge),ne=Math.max(1,S.height>>ge);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ge,se,de,ne,S.depth,0,xe,J,null):t.texImage2D(le,ge,se,de,ne,0,xe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,le,Le.__webglTexture,0,Ye(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,le,Le.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let j=S.depthTexture,le=j&&j.isDepthTexture?j.type:null,ge=A(S.stencilBuffer,le),xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(S),ge,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,P)}else{let j=S.textures;for(let le=0;le<j.length;le++){let ge=j[le],xe=r.convert(ge.format,ge.colorSpace),J=r.convert(ge.type),se=y(ge.internalFormat,xe,J,ge.normalized,ge.colorSpace);ze(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(S),se,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(P,S,G){let j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(S.depthTexture);if(le.__renderTarget=S,(!le.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j){if(le.__webglInit===void 0&&(le.__webglInit=!0,S.depthTexture.addEventListener("dispose",C)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S.depthTexture);let we=r.convert(S.depthTexture.format),Le=r.convert(S.depthTexture.type),de;S.depthTexture.format===Pi?de=i.DEPTH_COMPONENT24:S.depthTexture.format===Fi&&(de=i.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,de,S.width,S.height,0,we,Le,null)}}else re(S.depthTexture,0);let ge=le.__webglTexture,xe=Ye(S),J=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,se=S.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Pi)ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,J,ge,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,se,J,ge,0);else if(S.depthTexture.format===Fi)ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,J,ge,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,se,J,ge,0);else throw new Error("Unknown depthTexture format")}function oe(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",le)};j.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=j}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let j=0;j<6;j++)je(S.__webglFramebuffer[j],P,j);else{let j=P.texture.mipmaps;j&&j.length>0?je(S.__webglFramebuffer[0],P,0):je(S.__webglFramebuffer,P,0)}else if(G){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[j],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ge)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,S,G){let j=n.get(P);S!==void 0&&Ke(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&oe(P)}function ce(P){let S=P.texture,G=n.get(P),j=n.get(S);P.addEventListener("dispose",v);let le=P.textures,ge=P.isWebGLCubeRenderTarget===!0,xe=le.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let se=0;se<S.mipmaps.length;se++)G.__webglFramebuffer[J][se]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let J=0,se=le.length;J<se;J++){let we=n.get(le[J]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ze(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<le.length;J++){let se=le[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let we=r.convert(se.format,se.colorSpace),Le=r.convert(se.type),de=y(se.internalFormat,we,Le,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),ne=Ye(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,de,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ke(G.__webglFramebuffer[J][se],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,se);else Ke(G.__webglFramebuffer[J],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);f(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let J=0,se=le.length;J<se;J++){let we=le[J],Le=n.get(we),de=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Le.__webglTexture),$e(de,we),Ke(G.__webglFramebuffer,P,we,i.COLOR_ATTACHMENT0+J,de,0),f(we)&&g(de)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,j.__webglTexture),$e(J,S),S.mipmaps&&S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Ke(G.__webglFramebuffer[se],P,S,i.COLOR_ATTACHMENT0,J,se);else Ke(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,J,0);f(S)&&g(J),t.unbindTexture()}P.depthBuffer&&oe(P)}function Re(P){let S=P.textures;for(let G=0,j=S.length;G<j;G++){let le=S[G];if(f(le)){let ge=_(P),xe=n.get(le).__webglTexture;t.bindTexture(ge,xe),g(ge),t.unbindTexture()}}}let be=[],nt=[];function L(P){if(P.samples>0){if(ze(P)===!1){let S=P.textures,G=P.width,j=P.height,le=i.COLOR_BUFFER_BIT,ge=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(P),J=S.length>1;if(J)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let se=P.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let we=0;we<S.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[we]);let Le=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,le,i.NEAREST),l===!0&&(be.length=0,nt.length=0,be.push(i.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(ge),nt.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,xe.__webglColorRenderbuffer[we]);let Le=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ye(P){return Math.min(s.maxSamples,P.samples)}function ze(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Je(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function me(P,S){let G=P.colorSpace,j=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==xo&&G!==Qn&&(bt.getTransfer(G)===At?(j!==Gn||le!==Dn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",G)),S}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.getTextureUnits=B,this.setTextureUnits=F,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=ye,this.setTextureCube=Se,this.rebindTextures=fe,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ev(i,e){function t(n,s=Qn){let r,o=bt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Gn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===fa)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===da||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===pa||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Tv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,x=null,M=typeof XRWebGLBinding<"u",u=new Eu,f={},g=t.getContextAttributes(),_=null,y=null,A=[],E=[],C=new Q,v=null,b=new mn;b.viewport=new Jt;let w=new mn;w.viewport=new Jt;let R=[b,w],D=new kl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=A[ee];return pe===void 0&&(pe=new wr,A[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=A[ee];return pe===void 0&&(pe=new wr,A[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=A[ee];return pe===void 0&&(pe=new wr,A[ee]=pe),pe.getHandSpace()};function F(ee){let pe=E.indexOf(ee.inputSource);if(pe===-1)return;let ue=A[pe];ue!==void 0&&(ue.update(ee.inputSource,ee.frame,c||o),ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let ee=0;ee<A.length;ee++){let pe=E[ee];pe!==null&&(E[ee]=null,A[ee].disconnect(pe))}N=null,B=null,u.reset();for(let ee in f)delete f[ee];e.setRenderTarget(_),m=null,d=null,p=null,s=null,y=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Oe=null,We=null;g.depth&&(We=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?Fi:Pi,Oe=g.stencil?bs:Si);let Ke={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new qt(d.textureWidth,d.textureHeight,{format:Gn,type:Dn,depthTexture:new vi(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new qt(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function V(ee){for(let pe=0;pe<ee.removed.length;pe++){let ue=ee.removed[pe],Oe=E.indexOf(ue);Oe>=0&&(E[Oe]=null,A[Oe].disconnect(ue))}for(let pe=0;pe<ee.added.length;pe++){let ue=ee.added[pe],Oe=E.indexOf(ue);if(Oe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=E.length){E.push(ue),Oe=Ke;break}else if(E[Ke]===null){E[Ke]=ue,Oe=Ke;break}if(Oe===-1)break}let We=A[Oe];We&&We.connect(ue)}}let re=new I,ie=new I;function ye(ee,pe,ue){re.setFromMatrixPosition(pe.matrixWorld),ie.setFromMatrixPosition(ue.matrixWorld);let Oe=re.distanceTo(ie),We=pe.projectionMatrix.elements,Ke=ue.projectionMatrix.elements,mt=We[14]/(We[10]-1),je=We[14]/(We[10]+1),oe=(We[9]+1)/We[5],fe=(We[9]-1)/We[5],ce=(We[8]-1)/We[0],Re=(Ke[8]+1)/Ke[0],be=mt*ce,nt=mt*Re,L=Oe/(-ce+Re),Ye=L*-ce;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ye),ee.translateZ(L),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),We[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let ze=mt+L,Je=je+L,me=be-Ye,gt=nt+(Oe-Ye),P=oe*je/Je*ze,S=fe*je/Je*ze;ee.projectionMatrix.makePerspective(me,gt,P,S,ze,Je),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Se(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let pe=ee.near,ue=ee.far;u.texture!==null&&(u.depthNear>0&&(pe=u.depthNear),u.depthFar>0&&(ue=u.depthFar)),D.near=w.near=b.near=pe,D.far=w.far=b.far=ue,(N!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,B=D.far),D.layers.mask=ee.layers.mask|6,b.layers.mask=D.layers.mask&-5,w.layers.mask=D.layers.mask&-3;let Oe=ee.parent,We=D.cameras;Se(D,Oe);for(let Ke=0;Ke<We.length;Ke++)Se(We[Ke],Oe);We.length===2?ye(D,b,w):D.projectionMatrix.copy(b.projectionMatrix),Fe(ee,D,Oe)};function Fe(ee,pe,ue){ue===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ks*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(D)},this.getCameraTexture=function(ee){return f[ee]};let tt=null;function at(ee,pe){if(h=pe.getViewerPose(c||o),x=pe,h!==null){let ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Oe=!1;ue.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let je=0;je<ue.length;je++){let oe=ue[je],fe=null;if(m!==null)fe=m.getViewport(oe);else{let Re=p.getViewSubImage(d,oe);fe=Re.viewport,je===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let ce=R[je];ce===void 0&&(ce=new mn,ce.layers.enable(je),ce.viewport=new Jt,R[je]=ce),ce.matrix.fromArray(oe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(oe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(fe.x,fe.y,fe.width,fe.height),je===0&&(D.matrix.copy(ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(ce)}let We=s.enabledFeatures;if(We&&We.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let je=p.getDepthInformation(ue[0]);je&&je.isValid&&je.texture&&u.init(je,s.renderState)}if(We&&We.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let je=0;je<ue.length;je++){let oe=ue[je].camera;if(oe){let fe=f[oe];fe||(fe=new Po,f[oe]=fe);let ce=p.getCameraImage(oe);fe.sourceTexture=ce}}}}for(let ue=0;ue<A.length;ue++){let Oe=E[ue],We=A[ue];Oe!==null&&We!==void 0&&We.update(Oe,pe,c||o)}tt&&tt(ee,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),x=null}let $e=new Nd;$e.setAnimationLoop(at),this.setAnimationLoop=function(ee){tt=ee},this.dispose=function(){}}},Av=new Mt,kd=new ft;kd.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,nu(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,g,_,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),p(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),d(u,f),f.isMeshPhysicalMaterial&&m(u,f,y)):f.isMeshMatcapMaterial?(r(u,f),x(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),M(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(o(u,f),f.isLineDashedMaterial&&a(u,f)):f.isPointsMaterial?l(u,f,g,_):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===vn&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===vn&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let g=e.get(f),_=g.envMap,y=g.envMapRotation;_&&(u.envMap.value=_,u.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(kd),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function o(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function a(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,g,_){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*g,u.scale.value=_*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function p(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function d(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function m(u,f,g){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===vn&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=g.texture,u.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,f){f.matcap&&(u.matcap.value=f.matcap)}function M(u,f){let g=e.get(f).light;u.referencePosition.value.setFromMatrixPosition(g.matrixWorld),u.nearDistance.value=g.shadow.camera.near,u.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){let y=_.program;n.uniformBlockBinding(g,y)}function c(g,_){let y=s[g.id];y===void 0&&(x(g),y=h(g),s[g.id]=y,g.addEventListener("dispose",u));let A=_.program;n.updateUBOMapping(g,A);let E=e.render.frame;r[g.id]!==E&&(d(g),r[g.id]=E)}function h(g){let _=p();g.__bindingPointIndex=_;let y=i.createBuffer(),A=g.__size,E=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function p(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let _=s[g.id],y=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,C=y.length;E<C;E++){let v=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,w=v.length;b<w;b++){let R=v[b];if(m(R,E,b,A)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let F=0;F<N.length;F++){let z=N[F],V=M(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+B,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):ArrayBuffer.isView(z)?R.__data.set(new z.constructor(z.buffer,z.byteOffset,R.__data.length)):(z.toArray(R.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(g,_,y,A){let E=g.value,C=_+"_"+y;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:ArrayBuffer.isView(E)?A[C]=E.slice():A[C]=E.clone(),!0;{let v=A[C];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return A[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function x(g){let _=g.uniforms,y=0,A=16;for(let C=0,v=_.length;C<v;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,R=b.length;w<R;w++){let D=b[w],N=Array.isArray(D.value)?D.value:[D.value];for(let B=0,F=N.length;B<F;B++){let z=N[B],V=M(z),re=y%A,ie=re%V.boundary,ye=re+ie;y+=ie,ye!==0&&A-ye<V.storage&&(y+=A-ye),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=V.storage}}}let E=y%A;return E>0&&(y+=A-E),g.__size=y,g.__cache={},this}function M(g){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",g),_}function u(g){let _=g.target;_.removeEventListener("dispose",u);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Iv(){return Oi===null&&(Oi=new ns(Pv,16,16,Ss,sn),Oi.name="DFG_LUT",Oi.minFilter=En,Oi.magFilter=En,Oi.wrapS=Ai,Oi.wrapT=Ai,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Uc=class{constructor(e={}){let{canvas:t=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Dn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=m,u=new Set([Ql,jl,Kl]),f=new Set([Dn,Si,Fr,bs,Zl,$l]),g=new Uint32Array(4),_=new Int32Array(4),y=new I,A=null,E=null,C=[],v=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,D=null;this._outputColorSpace=Fn;let N=0,B=0,F=null,z=-1,V=null,re=new Jt,ie=new Jt,ye=null,Se=new Te(0),Fe=0,tt=t.width,at=t.height,$e=1,ee=null,pe=null,ue=new Jt(0,0,tt,at),Oe=new Jt(0,0,tt,at),We=!1,Ke=new Cr,mt=!1,je=!1,oe=new Mt,fe=new I,ce=new Jt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function nt(){return F===null?$e:1}let L=n;function Ye(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ut,!1),L===null){let H="webgl2";if(L=Ye(H,T),L===null)throw Ye(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw st("WebGLRenderer: "+T.message),T}let ze,Je,me,gt,P,S,G,j,le,ge,xe,J,se,we,Le,de,ne,it,lt,xt,U,Me,te;function Ne(){ze=new Bx(L),ze.init(),U=new Ev(L,ze),Je=new Px(L,ze,e,U),me=new bv(L,ze),Je.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),gt=new Hx(L),P=new lv,S=new Sv(L,ze,me,P,Je,U,gt),G=new Ox(w),j=new Xp(L),Me=new Rx(L,j),le=new zx(L,j,gt,Me),ge=new Gx(L,le,j,Me,gt),it=new Vx(L,Je,S),Le=new Ix(P),xe=new av(w,G,ze,Je,Me,Le),J=new Rv(w,P),se=new hv,we=new gv(ze),ne=new Ax(w,G,me,ge,x,l),de=new Mv(w,ge,Je),te=new Cv(L,gt,Je,me),lt=new Cx(L,ze,gt),xt=new kx(L,ze,gt),gt.programs=xe.programs,w.capabilities=Je,w.extensions=ze,w.properties=P,w.renderLists=se,w.shadowMap=de,w.state=me,w.info=gt}Ne(),M!==Dn&&(b=new Xx(M,t.width,t.height,s,r));let Ee=new Tu(w,L);this.xr=Ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $e},this.setPixelRatio=function(T){T!==void 0&&($e=T,this.setSize(tt,at,!1))},this.getSize=function(T){return T.set(tt,at)},this.setSize=function(T,H,Y=!0){if(Ee.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,at=H,t.width=Math.floor(T*$e),t.height=Math.floor(H*$e),Y===!0&&(t.style.width=T+"px",t.style.height=H+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(tt*$e,at*$e).floor()},this.setDrawingBufferSize=function(T,H,Y){tt=T,at=H,$e=Y,t.width=Math.floor(T*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(M===Dn){st("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){rt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,H,Y,W){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,H,Y,W),me.viewport(re.copy(ue).multiplyScalar($e).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,H,Y,W){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,H,Y,W),me.scissor(ie.copy(Oe).multiplyScalar($e).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(T){me.setScissorTest(We=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Y=!0){let W=0;if(T){let q=!1;if(F!==null){let De=F.texture.format;q=u.has(De)}if(q){let De=F.texture.type,He=f.has(De),Pe=ne.getClearColor(),Ve=ne.getClearAlpha(),Ze=Pe.r,ht=Pe.g,dt=Pe.b;He?(g[0]=Ze,g[1]=ht,g[2]=dt,g[3]=Ve,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ze,_[1]=ht,_[2]=dt,_[3]=Ve,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}H&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),ne.dispose(),se.dispose(),we.dispose(),P.dispose(),G.dispose(),ge.dispose(),Me.dispose(),te.dispose(),xe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",dn),Ee.removeEventListener("sessionend",Wn),Vn.stop()};function he(T){T.preventDefault(),yo("WebGLRenderer: Context Lost."),R=!0}function Xe(){yo("WebGLRenderer: Context Restored."),R=!1;let T=gt.autoReset,H=de.enabled,Y=de.autoUpdate,W=de.needsUpdate,q=de.type;Ne(),gt.autoReset=T,de.enabled=H,de.autoUpdate=Y,de.needsUpdate=W,de.type=q}function ut(T){st("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let H=T.target;H.removeEventListener("dispose",Bt),Rt(H)}function Rt(T){en(T),P.remove(T)}function en(T){let H=P.get(T).programs;H!==void 0&&(H.forEach(function(Y){xe.releaseProgram(Y)}),T.isShaderMaterial&&xe.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Y,W,q,De){H===null&&(H=Re);let He=q.isMesh&&q.matrixWorld.determinant()<0,Pe=Is(T,H,Y,W,q);me.setMaterial(W,He);let Ve=Y.index,Ze=1;if(W.wireframe===!0){if(Ve=le.getWireframeAttribute(Y),Ve===void 0)return;Ze=2}let ht=Y.drawRange,dt=Y.attributes.position,qe=ht.start*Ze,wt=(ht.start+ht.count)*Ze;De!==null&&(qe=Math.max(qe,De.start*Ze),wt=Math.min(wt,(De.start+De.count)*Ze)),Ve!==null?(qe=Math.max(qe,0),wt=Math.min(wt,Ve.count)):dt!=null&&(qe=Math.max(qe,0),wt=Math.min(wt,dt.count));let zt=wt-qe;if(zt<0||zt===1/0)return;Me.setup(q,W,Pe,Y,Ve);let Lt,Pt=lt;if(Ve!==null&&(Lt=j.get(Ve),Pt=xt,Pt.setIndex(Lt)),q.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*nt()),Pt.setMode(L.LINES)):Pt.setMode(L.TRIANGLES);else if(q.isLine){let on=W.linewidth;on===void 0&&(on=1),me.setLineWidth(on*nt()),q.isLineSegments?Pt.setMode(L.LINES):q.isLineLoop?Pt.setMode(L.LINE_LOOP):Pt.setMode(L.LINE_STRIP)}else q.isPoints?Pt.setMode(L.POINTS):q.isSprite&&Pt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let on=q._multiDrawStarts,ke=q._multiDrawCounts,_n=q._multiDrawCount,St=Ve?j.get(Ve).bytesPerElement:1,Nn=P.get(W).currentProgram.getUniforms();for(let Xn=0;Xn<_n;Xn++)Nn.setValue(L,"_gl_DrawID",Xn),Pt.render(on[Xn]/St,ke[Xn])}else if(q.isInstancedMesh)Pt.renderInstances(qe,zt,q.count);else if(Y.isInstancedBufferGeometry){let on=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,on);Pt.renderInstances(qe,zt,ke)}else Pt.render(qe,zt)};function An(T,H,Y){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Ps(T,H,Y),T.side=Qi,T.needsUpdate=!0,Ps(T,H,Y),T.side=Ht):Ps(T,H,Y)}this.compile=function(T,H,Y=null){Y===null&&(Y=T),E=we.get(Y),E.init(H),v.push(E),Y.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),T!==Y&&T.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights();let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let De=q.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Pe=De[He];An(Pe,Y,q),W.add(Pe)}else An(De,Y,q),W.add(De)}),E=v.pop(),W},this.compileAsync=function(T,H,Y=null){let W=this.compile(T,H,Y);return new Promise(q=>{function De(){if(W.forEach(function(He){P.get(He).currentProgram.isReady()&&W.delete(He)}),W.size===0){q(T);return}setTimeout(De,10)}ze.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ws=null;function Qc(T){ws&&ws(T)}function dn(){Vn.stop()}function Wn(){Vn.start()}let Vn=new Nd;Vn.setAnimationLoop(Qc),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(T){ws=T,Ee.setAnimationLoop(T),T===null?Vn.stop():Vn.start()},Ee.addEventListener("sessionstart",dn),Ee.addEventListener("sessionend",Wn),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,H);let Y=Ee.enabled===!0&&Ee.isPresenting===!0,W=b!==null&&(F===null||Y)&&b.begin(w,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(H),H=Ee.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,H,F),E=we.get(T,v.length),E.init(H),E.state.textureUnits=S.getTextureUnits(),v.push(E),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ke.setFromProjectionMatrix(oe,_i,H.reversedDepth),je=this.localClippingEnabled,mt=Le.init(this.clippingPlanes,je),A=se.get(T,C.length),A.init(),C.push(A),Ee.enabled===!0&&Ee.isPresenting===!0){let He=w.xr.getDepthSensingMesh();He!==null&&ei(He,H,-1/0,w.sortObjects)}ei(T,H,0,w.sortObjects),A.finish(),w.sortObjects===!0&&A.sort(ee,pe),be=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,be&&ne.addToRenderList(A,T),this.info.render.frame++,mt===!0&&Le.beginShadows();let q=E.state.shadowsArray;if(de.render(q,T,H),mt===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&b.hasRenderPass())===!1){let He=A.opaque,Pe=A.transmissive;if(E.setupLights(),H.isArrayCamera){let Ve=H.cameras;if(Pe.length>0)for(let Ze=0,ht=Ve.length;Ze<ht;Ze++){let dt=Ve[Ze];Rs(He,Pe,T,dt)}be&&ne.render(T);for(let Ze=0,ht=Ve.length;Ze<ht;Ze++){let dt=Ve[Ze];As(A,T,dt,dt.viewport)}}else Pe.length>0&&Rs(He,Pe,T,H),be&&ne.render(T),As(A,T,H)}F!==null&&B===0&&(S.updateMultisampleRenderTarget(F),S.updateRenderTargetMipmap(F)),W&&b.end(w),T.isScene===!0&&T.onAfterRender(w,T,H),Me.resetDefaultState(),z=-1,V=null,v.pop(),v.length>0?(E=v[v.length-1],S.setTextureUnits(E.state.textureUnits),mt===!0&&Le.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,D!==null&&D.renderEnd()};function ei(T,H,Y,W){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLightProbeGrid)E.pushLightProbeGrid(T);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ke.intersectsSprite(T)){W&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(oe);let He=ge.update(T),Pe=T.material;Pe.visible&&A.push(T,He,Pe,Y,ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ke.intersectsObject(T))){let He=ge.update(T),Pe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ce.copy(He.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(oe)),Array.isArray(Pe)){let Ve=He.groups;for(let Ze=0,ht=Ve.length;Ze<ht;Ze++){let dt=Ve[Ze],qe=Pe[dt.materialIndex];qe&&qe.visible&&A.push(T,He,qe,Y,ce.z,dt)}}else Pe.visible&&A.push(T,He,Pe,Y,ce.z,null)}}let De=T.children;for(let He=0,Pe=De.length;He<Pe;He++)ei(De[He],H,Y,W)}function As(T,H,Y,W){let{opaque:q,transmissive:De,transparent:He}=T;E.setupLightsView(Y),mt===!0&&Le.setGlobalState(w.clippingPlanes,Y),W&&me.viewport(re.copy(W)),q.length>0&&Cs(q,H,Y),De.length>0&&Cs(De,H,Y),He.length>0&&Cs(He,H,Y),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Rs(T,H,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let qe=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new qt(1,1,{generateMipmaps:!0,type:qe?sn:Dn,minFilter:Ms,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let De=E.state.transmissionRenderTarget[W.id],He=W.viewport||re;De.setSize(He.z*w.transmissionResolutionScale,He.w*w.transmissionResolutionScale);let Pe=w.getRenderTarget(),Ve=w.getActiveCubeFace(),Ze=w.getActiveMipmapLevel();w.setRenderTarget(De),w.getClearColor(Se),Fe=w.getClearAlpha(),Fe<1&&w.setClearColor(16777215,.5),w.clear(),be&&ne.render(Y);let ht=w.toneMapping;w.toneMapping=bi;let dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),mt===!0&&Le.setGlobalState(w.clippingPlanes,W),Cs(T,Y,W),S.updateMultisampleRenderTarget(De),S.updateRenderTargetMipmap(De),ze.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let wt=0,zt=H.length;wt<zt;wt++){let Lt=H[wt],{object:Pt,geometry:on,material:ke,group:_n}=Lt;if(ke.side===Ht&&Pt.layers.test(W.layers)){let St=ke.side;ke.side=vn,ke.needsUpdate=!0,Kr(Pt,Y,W,on,ke,_n),ke.side=St,ke.needsUpdate=!0,qe=!0}}qe===!0&&(S.updateMultisampleRenderTarget(De),S.updateRenderTargetMipmap(De))}w.setRenderTarget(Pe,Ve,Ze),w.setClearColor(Se,Fe),dt!==void 0&&(W.viewport=dt),w.toneMapping=ht}function Cs(T,H,Y){let W=H.isScene===!0?H.overrideMaterial:null;for(let q=0,De=T.length;q<De;q++){let He=T[q],{object:Pe,geometry:Ve,group:Ze}=He,ht=He.material;ht.allowOverride===!0&&W!==null&&(ht=W),Pe.layers.test(Y.layers)&&Kr(Pe,H,Y,Ve,ht,Ze)}}function Kr(T,H,Y,W,q,De){T.onBeforeRender(w,H,Y,W,q,De),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(w,H,Y,W,T,De),q.transparent===!0&&q.side===Ht&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,w.renderBufferDirect(Y,H,W,q,T,De),q.side=Qi,q.needsUpdate=!0,w.renderBufferDirect(Y,H,W,q,T,De),q.side=Ht):w.renderBufferDirect(Y,H,W,q,T,De),T.onAfterRender(w,H,Y,W,q,De)}function Ps(T,H,Y){H.isScene!==!0&&(H=Re);let W=P.get(T),q=E.state.lights,De=E.state.shadowsArray,He=q.state.version,Pe=xe.getParameters(T,q.state,De,H,Y,E.state.lightProbeGridArray),Ve=xe.getProgramCacheKey(Pe),Ze=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,W.fog=H.fog;let ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=G.get(T.envMap||W.environment,ht),W.envMapRotation=W.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",Bt),Ze=new Map,W.programs=Ze);let dt=Ze.get(Ve);if(dt!==void 0){if(W.currentProgram===dt&&W.lightsStateVersion===He)return Hi(T,Pe),dt}else Pe.uniforms=xe.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,Pe),T.onBeforeCompile(Pe,w),dt=xe.acquireProgram(Pe,Ve),Ze.set(Ve,dt),W.uniforms=Pe.uniforms;let qe=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=Le.uniform),Hi(T,Pe),W.needsLights=Vi(T),W.lightsStateVersion=He,W.needsLights&&(qe.ambientLightColor.value=q.state.ambient,qe.lightProbe.value=q.state.probe,qe.directionalLights.value=q.state.directional,qe.directionalLightShadows.value=q.state.directionalShadow,qe.spotLights.value=q.state.spot,qe.spotLightShadows.value=q.state.spotShadow,qe.rectAreaLights.value=q.state.rectArea,qe.ltc_1.value=q.state.rectAreaLTC1,qe.ltc_2.value=q.state.rectAreaLTC2,qe.pointLights.value=q.state.point,qe.pointLightShadows.value=q.state.pointShadow,qe.hemisphereLights.value=q.state.hemi,qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qe.spotLightMatrix.value=q.state.spotLightMatrix,qe.spotLightMap.value=q.state.spotLightMap,qe.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=dt,W.uniformsList=null,dt}function nr(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Hi(T,H){let Y=P.get(T);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function jr(T,H){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let Y=0,W=T.length;Y<W;Y++){let q=T[Y];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function Is(T,H,Y,W,q){H.isScene!==!0&&(H=Re),S.resetTextureUnits();let De=H.fog,He=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?H.environment:null,Pe=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,Ve=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ze=G.get(W.envMap||He,Ve),ht=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),qe=!!Y.morphAttributes.position,wt=!!Y.morphAttributes.normal,zt=!!Y.morphAttributes.color,Lt=bi;W.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Lt=w.toneMapping);let Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,on=Pt!==void 0?Pt.length:0,ke=P.get(W),_n=E.state.lights;if(mt===!0&&(je===!0||T!==V)){let Nt=T===V&&W.id===z;Le.setState(W,T,Nt)}let St=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==_n.state.version||ke.outputColorSpace!==Pe||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Ze||W.fog===!0&&ke.fog!==De||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Le.numPlanes||ke.numIntersection!==Le.numIntersection)||ke.vertexAlphas!==ht||ke.vertexTangents!==dt||ke.morphTargets!==qe||ke.morphNormals!==wt||ke.morphColors!==zt||ke.toneMapping!==Lt||ke.morphTargetsCount!==on||!!ke.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(St=!0):(St=!0,ke.__version=W.version);let Nn=ke.currentProgram;St===!0&&(Nn=Ps(W,H,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Nn,ke));let Xn=!1,ui=!1,Gi=!1,Ct=Nn.getUniforms(),Wt=ke.uniforms;if(me.useProgram(Nn.program)&&(Xn=!0,ui=!0,Gi=!0),W.id!==z&&(z=W.id,ui=!0),ke.needsLights){let Nt=jr(E.state.lightProbeGridArray,q);ke.lightProbeGrid!==Nt&&(ke.lightProbeGrid=Nt,ui=!0)}if(Xn||V!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(L,"projectionMatrix",T.projectionMatrix),Ct.setValue(L,"viewMatrix",T.matrixWorldInverse);let di=Ct.map.cameraPosition;di!==void 0&&di.setValue(L,fe.setFromMatrixPosition(T.matrixWorld)),Je.logarithmicDepthBuffer&&Ct.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ct.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,ui=!0,Gi=!0)}if(ke.needsLights&&(_n.state.directionalShadowMap.length>0&&Ct.setValue(L,"directionalShadowMap",_n.state.directionalShadowMap,S),_n.state.spotShadowMap.length>0&&Ct.setValue(L,"spotShadowMap",_n.state.spotShadowMap,S),_n.state.pointShadowMap.length>0&&Ct.setValue(L,"pointShadowMap",_n.state.pointShadowMap,S)),q.isSkinnedMesh){Ct.setOptional(L,q,"bindMatrix"),Ct.setOptional(L,q,"bindMatrixInverse");let Nt=q.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Ct.setValue(L,"boneTexture",Nt.boneTexture,S))}q.isBatchedMesh&&(Ct.setOptional(L,q,"batchingTexture"),Ct.setValue(L,"batchingTexture",q._matricesTexture,S),Ct.setOptional(L,q,"batchingIdTexture"),Ct.setValue(L,"batchingIdTexture",q._indirectTexture,S),Ct.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&Ct.setValue(L,"batchingColorTexture",q._colorsTexture,S));let fi=Y.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&it.update(q,Y,Nn),(ui||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,Ct.setValue(L,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&H.environment!==null&&(Wt.envMapIntensity.value=H.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Iv()),ui){if(Ct.setValue(L,"toneMappingExposure",w.toneMappingExposure),ke.needsLights&&wa(Wt,Gi),De&&W.fog===!0&&J.refreshFogUniforms(Wt,De),J.refreshMaterialUniforms(Wt,W,$e,at,E.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.lightProbeGrid){let Nt=ke.lightProbeGrid;Wt.probesSH.value=Nt.texture,Wt.probesMin.value.copy(Nt.boundingBox.min),Wt.probesMax.value.copy(Nt.boundingBox.max),Wt.probesResolution.value.copy(Nt.resolution)}zr.upload(L,nr(ke),Wt,S)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zr.upload(L,nr(ke),Wt,S),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ct.setValue(L,"center",q.center),Ct.setValue(L,"modelViewMatrix",q.modelViewMatrix),Ct.setValue(L,"normalMatrix",q.normalMatrix),Ct.setValue(L,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Nt=W.uniformsGroups;for(let di=0,Wi=Nt.length;di<Wi;di++){let Ds=Nt[di];te.update(Ds,Nn),te.bind(Ds,Nn)}}return Nn}function wa(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Vi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,H,Y){let W=P.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),P.get(T.texture).__webglTexture=H,P.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Y=P.get(T);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let ir=L.createFramebuffer();this.setRenderTarget=function(T,H=0,Y=0){F=T,N=H,B=Y;let W=null,q=!1,De=!1;if(T){let Pe=P.get(T);if(Pe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(L.FRAMEBUFFER,Pe.__webglFramebuffer),re.copy(T.viewport),ie.copy(T.scissor),ye=T.scissorTest,me.viewport(re),me.scissor(ie),me.setScissorTest(ye),z=-1;return}else if(Pe.__webglFramebuffer===void 0)S.setupRenderTarget(T);else if(Pe.__hasExternalTextures)S.rebindTextures(T,P.get(T.texture).__webglTexture,P.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ht=T.depthTexture;if(Pe.__boundDepthTexture!==ht){if(ht!==null&&P.has(ht)&&(T.width!==ht.image.width||T.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(De=!0);let Ze=P.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[H])?W=Ze[H][Y]:W=Ze[H],q=!0):T.samples>0&&S.useMultisampledRTT(T)===!1?W=P.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?W=Ze[Y]:W=Ze,re.copy(T.viewport),ie.copy(T.scissor),ye=T.scissorTest}else re.copy(ue).multiplyScalar($e).floor(),ie.copy(Oe).multiplyScalar($e).floor(),ye=We;if(Y!==0&&(W=ir),me.bindFramebuffer(L.FRAMEBUFFER,W)&&me.drawBuffers(T,W),me.viewport(re),me.scissor(ie),me.setScissorTest(ye),q){let Pe=P.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,Y)}else if(De){let Pe=H;for(let Ve=0;Ve<T.textures.length;Ve++){let Ze=P.get(T.textures[Ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ve,Ze.__webglTexture,Y,Pe)}}else if(T!==null&&Y!==0){let Pe=P.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,Y)}z=-1},this.readRenderTargetPixels=function(T,H,Y,W,q,De,He,Pe=0){if(!(T&&T.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve){me.bindFramebuffer(L.FRAMEBUFFER,Ve);try{let Ze=T.textures[Pe],ht=Ze.format,dt=Ze.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),!Je.textureFormatReadable(ht)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(dt)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-W&&Y>=0&&Y<=T.height-q&&L.readPixels(H,Y,W,q,U.convert(ht),U.convert(dt),De)}finally{let Ze=F!==null?P.get(F).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(T,H,Y,W,q,De,He,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve)if(H>=0&&H<=T.width-W&&Y>=0&&Y<=T.height-q){me.bindFramebuffer(L.FRAMEBUFFER,Ve);let Ze=T.textures[Pe],ht=Ze.format,dt=Ze.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),!Je.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),L.readPixels(H,Y,W,q,U.convert(ht),U.convert(dt),0);let wt=F!==null?P.get(F).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,wt);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await id(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.deleteBuffer(qe),L.deleteSync(zt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(T.image.width*W),De=Math.floor(T.image.height*W),He=H!==null?H.x:0,Pe=H!==null?H.y:0;S.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,He,Pe,q,De),me.unbindTexture()};let rs=L.createFramebuffer(),Qr=L.createFramebuffer();this.copyTextureToTexture=function(T,H,Y=null,W=null,q=0,De=0){let He,Pe,Ve,Ze,ht,dt,qe,wt,zt,Lt=T.isCompressedTexture?T.mipmaps[De]:T.image;if(Y!==null)He=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Ve=Y.isBox3?Y.max.z-Y.min.z:1,Ze=Y.min.x,ht=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let Wt=Math.pow(2,-q);He=Math.floor(Lt.width*Wt),Pe=Math.floor(Lt.height*Wt),T.isDataArrayTexture?Ve=Lt.depth:T.isData3DTexture?Ve=Math.floor(Lt.depth*Wt):Ve=1,Ze=0,ht=0,dt=0}W!==null?(qe=W.x,wt=W.y,zt=W.z):(qe=0,wt=0,zt=0);let Pt=U.convert(H.format),on=U.convert(H.type),ke;H.isData3DTexture?(S.setTexture3D(H,0),ke=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(S.setTexture2DArray(H,0),ke=L.TEXTURE_2D_ARRAY):(S.setTexture2D(H,0),ke=L.TEXTURE_2D),me.activeTexture(L.TEXTURE0),me.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),me.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),me.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let _n=me.getParameter(L.UNPACK_ROW_LENGTH),St=me.getParameter(L.UNPACK_IMAGE_HEIGHT),Nn=me.getParameter(L.UNPACK_SKIP_PIXELS),Xn=me.getParameter(L.UNPACK_SKIP_ROWS),ui=me.getParameter(L.UNPACK_SKIP_IMAGES);me.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),me.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),me.pixelStorei(L.UNPACK_SKIP_ROWS,ht),me.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let Gi=T.isDataArrayTexture||T.isData3DTexture,Ct=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Wt=P.get(T),fi=P.get(H),Nt=P.get(Wt.__renderTarget),di=P.get(fi.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,Nt.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Wi=0;Wi<Ve;Wi++)Gi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,P.get(T).__webglTexture,q,dt+Wi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,P.get(H).__webglTexture,De,zt+Wi)),L.blitFramebuffer(Ze,ht,He,Pe,qe,wt,He,Pe,L.DEPTH_BUFFER_BIT,L.NEAREST);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||P.has(T)){let Wt=P.get(T),fi=P.get(H);me.bindFramebuffer(L.READ_FRAMEBUFFER,rs),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Qr);for(let Nt=0;Nt<Ve;Nt++)Gi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,q,dt+Nt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,q),Ct?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fi.__webglTexture,De,zt+Nt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fi.__webglTexture,De),q!==0?L.blitFramebuffer(Ze,ht,He,Pe,qe,wt,He,Pe,L.COLOR_BUFFER_BIT,L.NEAREST):Ct?L.copyTexSubImage3D(ke,De,qe,wt,zt+Nt,Ze,ht,He,Pe):L.copyTexSubImage2D(ke,De,qe,wt,Ze,ht,He,Pe);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ct?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ke,De,qe,wt,zt,He,Pe,Ve,Pt,on,Lt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,De,qe,wt,zt,He,Pe,Ve,Pt,Lt.data):L.texSubImage3D(ke,De,qe,wt,zt,He,Pe,Ve,Pt,on,Lt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,De,qe,wt,He,Pe,Pt,on,Lt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,De,qe,wt,Lt.width,Lt.height,Pt,Lt.data):L.texSubImage2D(L.TEXTURE_2D,De,qe,wt,He,Pe,Pt,on,Lt);me.pixelStorei(L.UNPACK_ROW_LENGTH,_n),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),me.pixelStorei(L.UNPACK_SKIP_PIXELS,Nn),me.pixelStorei(L.UNPACK_SKIP_ROWS,Xn),me.pixelStorei(L.UNPACK_SKIP_IMAGES,ui),De===0&&H.generateMipmaps&&L.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(T){P.get(T).__webglFramebuffer===void 0&&S.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?S.setTextureCube(T,0):T.isData3DTexture?S.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?S.setTexture2DArray(T,0):S.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){N=0,B=0,F=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Bc=class extends es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ri;e.deleteAttribute("uv");let t=new kt({side:vn}),n=new kt,s=new hn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new is(e,n,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ft(e,Vr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ft(e,Vr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ft(e,Vr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new Ft(e,Vr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new Ft(e,Vr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let m=new Ft(e,Vr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vr(i){return new Wo({color:0,emissive:16777215,emissiveIntensity:i})}var zi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dv=new vs(-1,1,1,-1,0,1),wu=class extends It{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},Lv=new wu,ai=class{constructor(e){this._mesh=new Ft(Lv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gr=class extends kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zn.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ai(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _a=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zc=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Q);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(zi),this.copyPass.material.blending=jt,this.timer=new Ko}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_a!==void 0&&(o instanceof _a?n=!0:o instanceof zc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wr=class i extends kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new qt(r,o,{type:sn});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new qt(r,o,{type:sn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Hd;this.highPassUniforms=zn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zn.clone(zi.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:zi.vertexShader,fragmentShader:zi.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new ai(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Wr.BlurDirectionX=new Q(1,0);Wr.BlurDirectionY=new Q(0,1);var va={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Mt},cameraProjectionMatrixInverse:{value:new Mt},cameraWorldMatrix:{value:new Mt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ya={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Hc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Vd(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Nv(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ns(s,e,e);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}function Nv(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Ma={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Au(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraProjectionMatrixInverse:{value:new Mt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Au(i,e,t){let n=Uv(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Uv(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}var Vc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,p=(l+c)*h,d=l-p,m=c-p,x=e-d,M=t-m,u,f;x>M?(u=1,f=0):(u=0,f=1);let g=x-u+h,_=M-f+h,y=x-1+2*h,A=M-1+2*h,E=l&255,C=c&255,v=this.perm[E+this.perm[C]]%12,b=this.perm[E+u+this.perm[C+f]]%12,w=this.perm[E+1+this.perm[C+1]]%12,R=.5-x*x-M*M;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[v],x,M));let D=.5-g*g-_*_;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[b],g,_));let N=.5-y*y-A*A;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[w],y,A)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),p=Math.floor(t+c),d=Math.floor(n+c),m=1/6,x=(h+p+d)*m,M=h-x,u=p-x,f=d-x,g=e-M,_=t-u,y=n-f,A,E,C,v,b,w;g>=_?_>=y?(A=1,E=0,C=0,v=1,b=1,w=0):g>=y?(A=1,E=0,C=0,v=1,b=0,w=1):(A=0,E=0,C=1,v=1,b=0,w=1):_<y?(A=0,E=0,C=1,v=0,b=1,w=1):g<y?(A=0,E=1,C=0,v=0,b=1,w=1):(A=0,E=1,C=0,v=1,b=1,w=0);let R=g-A+m,D=_-E+m,N=y-C+m,B=g-v+2*m,F=_-b+2*m,z=y-w+2*m,V=g-1+3*m,re=_-1+3*m,ie=y-1+3*m,ye=h&255,Se=p&255,Fe=d&255,tt=this.perm[ye+this.perm[Se+this.perm[Fe]]]%12,at=this.perm[ye+A+this.perm[Se+E+this.perm[Fe+C]]]%12,$e=this.perm[ye+v+this.perm[Se+b+this.perm[Fe+w]]]%12,ee=this.perm[ye+1+this.perm[Se+1+this.perm[Fe+1]]]%12,pe=.6-g*g-_*_-y*y;pe<0?s=0:(pe*=pe,s=pe*pe*this._dot3(this.grad3[tt],g,_,y));let ue=.6-R*R-D*D-N*N;ue<0?r=0:(ue*=ue,r=ue*ue*this._dot3(this.grad3[at],R,D,N));let Oe=.6-B*B-F*F-z*z;Oe<0?o=0:(Oe*=Oe,o=Oe*Oe*this._dot3(this.grad3[$e],B,F,z));let We=.6-V*V-re*re-ie*ie;return We<0?a=0:(We*=We,a=We*We*this._dot3(this.grad3[ee],V,re,ie)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,p,d,m,x,M=(e+t+n+s)*l,u=Math.floor(e+M),f=Math.floor(t+M),g=Math.floor(n+M),_=Math.floor(s+M),y=(u+f+g+_)*c,A=u-y,E=f-y,C=g-y,v=_-y,b=e-A,w=t-E,R=n-C,D=s-v,N=b>w?32:0,B=b>R?16:0,F=w>R?8:0,z=b>D?4:0,V=w>D?2:0,re=R>D?1:0,ie=N+B+F+z+V+re,ye=o[ie][0]>=3?1:0,Se=o[ie][1]>=3?1:0,Fe=o[ie][2]>=3?1:0,tt=o[ie][3]>=3?1:0,at=o[ie][0]>=2?1:0,$e=o[ie][1]>=2?1:0,ee=o[ie][2]>=2?1:0,pe=o[ie][3]>=2?1:0,ue=o[ie][0]>=1?1:0,Oe=o[ie][1]>=1?1:0,We=o[ie][2]>=1?1:0,Ke=o[ie][3]>=1?1:0,mt=b-ye+c,je=w-Se+c,oe=R-Fe+c,fe=D-tt+c,ce=b-at+2*c,Re=w-$e+2*c,be=R-ee+2*c,nt=D-pe+2*c,L=b-ue+3*c,Ye=w-Oe+3*c,ze=R-We+3*c,Je=D-Ke+3*c,me=b-1+4*c,gt=w-1+4*c,P=R-1+4*c,S=D-1+4*c,G=u&255,j=f&255,le=g&255,ge=_&255,xe=a[G+a[j+a[le+a[ge]]]]%32,J=a[G+ye+a[j+Se+a[le+Fe+a[ge+tt]]]]%32,se=a[G+at+a[j+$e+a[le+ee+a[ge+pe]]]]%32,we=a[G+ue+a[j+Oe+a[le+We+a[ge+Ke]]]]%32,Le=a[G+1+a[j+1+a[le+1+a[ge+1]]]]%32,de=.6-b*b-w*w-R*R-D*D;de<0?h=0:(de*=de,h=de*de*this._dot4(r[xe],b,w,R,D));let ne=.6-mt*mt-je*je-oe*oe-fe*fe;ne<0?p=0:(ne*=ne,p=ne*ne*this._dot4(r[J],mt,je,oe,fe));let it=.6-ce*ce-Re*Re-be*be-nt*nt;it<0?d=0:(it*=it,d=it*it*this._dot4(r[se],ce,Re,be,nt));let lt=.6-L*L-Ye*Ye-ze*ze-Je*Je;lt<0?m=0:(lt*=lt,m=lt*lt*this._dot4(r[we],L,Ye,ze,Je));let xt=.6-me*me-gt*gt-P*P-S*S;return xt<0?x=0:(xt*=xt,x=xt*xt*this._dot4(r[Le],me,gt,P,S)),27*(h+p+d+m+x)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Xr=class i extends kn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Vd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new qt(this.width,this.height,{type:sn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Dt({defines:Object.assign({},va.defines),uniforms:zn.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:jt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Go,this.normalMaterial.blending=jt,this.pdMaterial=new Dt({defines:Object.assign({},Ma.defines),uniforms:zn.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Dt({defines:Object.assign({},ya.defines),uniforms:zn.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,blending:jt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Dt({uniforms:zn.clone(zi.uniforms),vertexShader:zi.vertexShader,fragmentShader:zi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ea,blendDst:Ys,blendEquation:Zn,blendSrcAlpha:Qo,blendDstAlpha:Ys,blendEquationAlpha:Zn}),this.blendMaterial=new Dt({uniforms:zn.clone(Hc.uniforms),vertexShader:Hc.vertexShader,fragmentShader:Hc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Vl,blendSrc:ea,blendDst:Ys,blendEquation:Zn,blendSrcAlpha:Qo,blendDstAlpha:Ys,blendEquationAlpha:Zn}),this._fsQuad=new ai(null),this._originalClearColor=new Te,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new vi,this.depthTexture.format=Fi,this.depthTexture.type=bs,this.normalRenderTarget=new qt(this.width,this.height,{minFilter:ln,magFilter:ln,type:sn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Au(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Vc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new ns(s,e,e,Gn,Dn);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}};Xr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gc=class extends kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=zn.clone(ba.uniforms),this.material=new Lr({name:ba.name,uniforms:this.uniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new ai(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===na?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ru={morning:{top:"#7fb2e5",bottom:"#fde8b0",celestial:"#ffd966",showStars:!1},day:{top:"#4a90d9",bottom:"#a8d4f0",celestial:"#ffe680",showStars:!1},sunset:{top:"#5a4a8a",bottom:"#f0876a",celestial:"#ff9d4d",showStars:!1},night:{top:"#0a1024",bottom:"#1b2447",celestial:"#ffd966",showStars:!0}};var Sa=new I;function li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(e),Sa[n]=0,Sa.normalize();let c=.5*o/(o+a),h=1-Sa.angleTo(i)/l;return Math.sign(Sa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Wc=class i extends ri{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,x=p.length/6,M=new I,u=.5/o;for(let f=0,g=0;f<p.length;f+=3,g+=2)switch(l.fromArray(p,f),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),p[f+0]=h.x*Math.sign(l.x)+c.x*r,p[f+1]=h.y*Math.sign(l.y)+c.y*r,p[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/x)){case 0:M.set(1,0,0),m[g+0]=li(M,c,"z","y",r,n),m[g+1]=1-li(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),m[g+0]=1-li(M,c,"z","y",r,n),m[g+1]=1-li(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),m[g+0]=1-li(M,c,"x","z",r,e),m[g+1]=li(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),m[g+0]=1-li(M,c,"x","z",r,e),m[g+1]=1-li(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),m[g+0]=1-li(M,c,"x","y",r,e),m[g+1]=1-li(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),m[g+0]=li(M,c,"x","y",r,e),m[g+1]=1-li(M,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Z={bg:658196,wall:2765168,wallDark:1843536,floor:2501726,green:65416,gold:16763196,red:15287648,cyan:58879,pink:16732120,violet:9133311,dark:1382186,steel:4870256,wood:9065008,woodDark:5517343,pine:13208917,cream:14997949};function K(i,e={}){return new kt({color:i,roughness:e.rough??.62,metalness:e.metal??0,emissive:e.glow?i:0,emissiveIntensity:e.glow??0,transparent:e.opacity!==void 0,opacity:e.opacity??1})}function Ae(i,e,t=0,n=0,s=0,r=!0){let o=new Ft(i,typeof e=="number"?K(e):e);return o.position.set(t,n,s),o.castShadow=r,o.receiveShadow=r,o}var k=(i,e,t,n,s=0,r=0,o=0,a=.03)=>Ae(new Wc(i,e,t,3,Math.min(a,i/2.01,e/2.01,t/2.01)),n,s,r,o),Ie=(i,e,t=0,n=0,s=0,r=1,o=1,a=1)=>{let l=Ae(new In(i,28,20),e,t,n,s);return l.scale.set(r,o,a),l},et=(i,e,t,n,s=0,r=0,o=0,a=28)=>Ae(new cn(i,e,t,a),n,s,r,o),rn=(i,e,t,n=0,s=0,r=0,o=16)=>Ae(new Io(i,e,o),t,n,s,r),ot=(i,e,t,n=0,s=0,r=0,o=Math.PI*2)=>Ae(new Ws(i,e,12,48,o),t,n,s,r);function X(...i){let e=new Ki;return i.length&&e.add(...i),e}function yt(i,e,t,n,s=0){return i.position.set(e,t,n),i.rotation.y=s,i}function Et(i,e,t,n=!1,s=.02){let r=new ds(i.map(o=>new I(...o)),n,"catmullrom",s);return Ae(new Xs(r,i.length*14,e,10,n),t)}function Vt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Co(n);return r.colorSpace=Fn,r.anisotropy=4,{tex:r,redraw:()=>{t(s,i,e),r.needsUpdate=!0}}}var Ts=(i,e=1)=>{let t=new Kt({map:i,toneMapped:!1});return t.color.setScalar(e),t},Gd=["#ff7ab8","#7ee787","#79c0ff","#ffd866","#c9d1d9","#8b93ad"];function qr(i,e,t){let n=0,s=Array.from({length:60},(a,l)=>{let c=h=>{let p=Math.sin((l+1)*91.7+h*37.3)*43758.5;return p-Math.floor(p)};return{indent:Math.floor(c(1)*4),words:Array.from({length:l%7===6?0:1+Math.floor(c(2)*4)},(h,p)=>({w:.05+c(p+3)*.13,c:Math.floor(c(p+9)*Gd.length)}))}}),r=Vt(i,e,a=>{a.fillStyle=t?"#03150c":"#10131f",a.fillRect(0,0,i,e);let l=e/15,c=t?i*.06:i*.17;if(!t){a.fillStyle="#181c2c",a.fillRect(0,0,i*.13,e),a.fillRect(0,0,i,l),["#ff5f57","#febc2e","#28c840"].forEach((h,p)=>{a.fillStyle=h,a.beginPath(),a.arc(l*(.6+p*.7),l/2,l*.2,0,7),a.fill()});for(let h=0;h<9;h++)a.fillStyle=h===2?"#00ff88":"#39405e",a.fillRect(i*.02,l*(1.6+h),i*(.05+h*13%5/100),l*.28)}for(let h=0;h<13;h++){let p=s[(h+n)%s.length],d=c+p.indent*i*.035,m=l*(1.5+h);for(let x of p.words)a.fillStyle=t??Gd[x.c],a.fillRect(d,m,x.w*i,l*.36),d+=(x.w+.018)*i}a.fillStyle="#00ff88",a.fillRect(c+n%5*i*.05,l*14,i*.018,l*.6)}),o=0;return{tex:r.tex,tick:a=>{a>o&&(o=a+.42,n++,r.redraw())}}}var Qs={lines:null,v:0};function Wd(i=1024,e=744){let t=qr(512,372,"#3dff9a"),n=-1,s=0,r=Vt(i,e,a=>{if(a.fillStyle="#021009",a.fillRect(0,0,i,e),Qs.lines){let c=Math.round(i*.043);a.font=`700 ${c}px "JetBrains Mono", JetBrainsMono_700Bold, monospace`,a.textBaseline="top",a.shadowColor="#00ff88",a.shadowBlur=16,Qs.lines.slice(-9).forEach((h,p,d)=>{a.fillStyle=h.startsWith("+")?"#ffc93c":h.startsWith(">")?"#d8ffe9":"#3dff9a";let m=e*.24+p*c*1.7;a.fillText(h,i*.2,m),p===d.length-1&&s%2===0&&a.fillRect(i*.2+a.measureText(h).width+8,m+c*.06,c*.56,c*.98)}),a.shadowBlur=0}else a.drawImage(t.tex.image,0,0,i,e);a.fillStyle="rgba(0,0,0,.26)";for(let c=0;c<e;c+=6)a.fillRect(0,c,i,2.4);let l=a.createRadialGradient(i/2,e/2,e*.32,i/2,e/2,i*.66);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.78)"),a.fillStyle=l,a.fillRect(0,0,i,e)}),o=0;return{tex:r.tex,tick:a=>{t.tick(a);let l=a>o;l&&(o=a+.45,s++),(l||n!==Qs.v)&&(n=Qs.v,r.redraw())}}}var Hn=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)};function Xd(i=1024,e=9,t=[21,38,25]){let n=o=>Vt(i,i,(a,l,c)=>{let h=l/e;for(let p=0;p<e;p++)for(let d=0,m=-Hn(p+3)*c*.4;m<c;d++){let x=c*(.36+Hn(p*7+d)*.3),M=Hn(p*13+d*5);a.fillStyle=o?`rgb(${95+M*60},${95+M*60},${95+M*60})`:`hsl(${t[0]+M*5} ${t[1]}% ${t[2]+(M-.5)*9}%)`,a.fillRect(p*h,m,h,x),a.save(),a.beginPath(),a.rect(p*h,m,h,x),a.clip();for(let u=0;u<26;u++){let f=p*h+Hn(u+p*31+d*17)*h;a.strokeStyle=o?`rgba(255,255,255,${.03+Hn(u)*.07})`:`rgba(${Hn(u+d)>.6?"255,200,150":"10,4,2"},${.03+Hn(u*3+p)*.1})`,a.lineWidth=.8+Hn(u*9)*2,a.beginPath(),a.moveTo(f,m),a.bezierCurveTo(f+9,m+x*.3,f-9,m+x*.7,f+3,m+x),a.stroke()}a.restore(),a.fillStyle=o?"#fff":"rgba(6,3,4,.85)",a.fillRect(p*h,m,2.4,x),a.fillRect(p*h,m,h,2.4),m+=x}}).tex,s=n(!1),r=n(!0);return r.colorSpace=Qn,new kt({map:s,roughnessMap:r,roughness:.86,metalness:.05})}function qd(){let i=Vt(1024,768,(e,t,n)=>{let s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#2d3468"),s.addColorStop(.7,"#262c5a"),s.addColorStop(1,"#1f244b"),e.fillStyle=s,e.fillRect(0,0,t,n);for(let a=0;a<900;a++)e.fillStyle=`rgba(${Hn(a)>.5?"150,165,255":"4,5,22"},${.012+Hn(a*3)*.022})`,e.beginPath(),e.ellipse(Hn(a*5)*t,Hn(a*7)*n,8+Hn(a*11)*46,6+Hn(a*13)*30,Hn(a)*3,0,7),e.fill();let r=n*.715;e.fillStyle="#1c2147",e.fillRect(0,r,t,n-r);let o=26;for(let a=0;a<o;a++){let l=a*t/o;e.fillStyle="rgba(3,4,16,.62)",e.fillRect(l,r,5,n),e.fillStyle="rgba(130,145,230,.13)",e.fillRect(l+5,r,3,n)}}).tex;return new kt({map:i,roughness:.88})}function Ea(i,e,t,n,s=.6){let r=Vt(128,128,(a,l)=>{let c=a.createRadialGradient(l/2,l/2,4,l/2,l/2,l/2);c.addColorStop(0,`rgba(2,2,10,${s})`),c.addColorStop(.55,`rgba(2,2,10,${s*.5})`),c.addColorStop(1,"rgba(2,2,10,0)"),a.fillStyle=c,a.fillRect(0,0,l,l)}).tex,o=Ae(new Ot(i,e),new Kt({map:r,transparent:!0,depthWrite:!1}),t,.006,n,!1);return o.rotation.x=-Math.PI/2,o.userData.noAO=!0,o}var er=(i,e=1,t=.55)=>new Te().setHSL((i%1+1)%1,e,t);function ci(i){i.traverse(e=>{let t=e;t.geometry?.dispose();for(let n of[].concat(t.material??[]))n.map?.dispose(),n.dispose()})}var un=1,wn=.66,Tt=(i,e)=>({obj:i,update:e}),$d=(i,e)=>Vt(1024,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<150;o++){let a=o*53.7%r;n.strokeStyle=`rgba(${e},${.05+o%6*.035})`,n.lineWidth=.7+o%4*.6,n.beginPath(),n.moveTo(0,a),n.bezierCurveTo(s*.3,a+9*Math.sin(o),s*.6,a-9*Math.cos(o),s,a+4),n.stroke()}}).tex,Fv=()=>new kt({map:$d("#c08550","70,32,10"),roughness:.5}),Pu=()=>new kt({map:$d("#7d4a30","25,8,2"),roughness:.42}),Ei=()=>K(3159117,{rough:.35,metal:.7});function Ov(){let i=X(k(3.5,.08,1.1,Fv(),0,un-.04,0));for(let e of[-1.62,1.62])for(let t of[-.45,.45])i.add(k(.09,un-.08,.09,10644540,e,(un-.08)/2,t));return i.add(k(3.2,.12,.04,10644540,0,.82,-.45)),Tt(i)}function Bv(){let i=X(k(3.6,.1,1.15,Pu(),0,un-.05,0));i.add(k(.8,.84,1,Z.woodDark,-1.35,.45,0));for(let e=0;e<3;e++)i.add(k(.7,.23,.03,Pu(),-1.35,.2+e*.26,.51)),i.add(k(.2,.025,.03,Z.gold,-1.35,.2+e*.26,.54,.01));return i.add(k(.1,.9,1.05,Z.woodDark,1.7,.45,0)),Tt(i)}function zv(){let i=new Mi,e=1.8,t=.34,n=.12,s=un;i.moveTo(-e,0),i.lineTo(-e,s-t),i.quadraticCurveTo(-e,s,-e+t,s),i.lineTo(e,s),i.lineTo(e,s-n),i.lineTo(-e+t,s-n),i.quadraticCurveTo(-e+n,s-n,-e+n,s-t),i.lineTo(-e+n,0),i.closePath();let r=new ps(i,{depth:1.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3,curveSegments:20}),o=Vt(512,128,(p,d,m)=>{p.fillStyle="#7a452b",p.fillRect(0,0,d,m);for(let x=0;x<90;x++){p.strokeStyle=`rgba(35,15,8,${.06+x%5*.04})`,p.beginPath();let M=x*53%m;p.moveTo(0,M),p.bezierCurveTo(d*.3,M+6,d*.6,M-7,d,M+3),p.stroke()}}).tex;o.wrapS=o.wrapT=Pn,o.repeat.set(.5,.9);let a=new kt({map:o,roughness:.42}),l=X(Ae(r,a,0,0,-.55),k(.12,un-.12,1,Z.woodDark,1.72,.44,0)),c=K(Z.cyan,{glow:3});l.add(k(3.1,.03,.03,c,.1,un-.14,.5,.012));let h=new hn(Z.cyan,5,3.4,1.8);return h.position.set(.1,.62,.35),l.add(h),Tt(l)}function kv(){let i=X(k(3.6,.09,1.15,2106170,0,un-.045,0),k(3.5,.012,1.05,K(2830156,{rough:.9}),0,un+.002,0,.005));for(let n of[-1.25,1.25])i.add(k(.2,.5,.14,Ei(),n,.7,0),k(.14,.6,.1,K(10133693,{rough:.25,metal:.8}),n,.35,0),k(.2,.07,1,Ei(),n,.05,0));i.add(k(.34,.06,.05,789784,1.3,.9,.56),k(.12,.03,.01,K(Z.green,{glow:2.5}),1.24,.9,.59,.004));let e=K(Z.violet,{glow:3});i.add(k(3.4,.025,.025,e,0,un-.1,.55,.01));let t=new hn(Z.violet,4,3.2,1.8);return t.position.set(0,.6,.4),i.add(t),Tt(i)}function Du(i,e=.34,t=.5){i.add(k(t,.03,.26,Ei(),0,.015,-.05),k(.07,e,.05,Ei(),0,e/2,-.1))}function Hv(){let i=Wd(),e=K(Z.cream,{rough:.75}),t=X(k(.92,.74,.34,e,0,.5,.05,.07),k(.7,.56,.4,e,0,.5,-.24,.1),k(.6,.1,.5,e,0,.06,0),k(.76,.58,.04,2762784,0,.53,.21,.05));return t.add(yt(Ae(new Ot(.66,.48),Ts(i.tex,1.25),0,0,0,!1),0,.53,.236),k(.05,.03,.02,K(Z.green,{glow:3}),.36,.18,.225,.008)),Tt(t,n=>i.tick(n))}function Vv(){let i=qr(512,288),e=X(k(1.28,.76,.06,1316394,0,.66,0,.025));return Du(e),e.add(Ae(new Ot(1.2,.67),Ts(i.tex,1.1),0,.67,.034,!1)),Tt(e,t=>i.tick(t))}function Jd(i,e,t,n){let r=i/2,o=(c,h,p,d)=>Ae(new cn(c,c,h,48,1,!0,Math.PI-p/2,p),d,0,n,2,!1);t.wrapS=Pn,t.repeat.x=-1;let a=Ts(t,1.1);a.side=vn;let l=K(1316394,{rough:.4});return l.side=Ht,X(o(2+.012,e+.05,r+.025,l),o(2+.05,e,r,l),o(2,e,r,a))}function Gv(){let i=qr(1024,384),e=X(Jd(2,.78,i.tex,.72));return Du(e,.5,.7),Tt(e,t=>i.tick(t))}function Wv(){let i=qr(512,288),e=qr(288,512,"#79c0ff"),t=X(Jd(1.55,.74,i.tex,.68));Du(t,.5,.6);let n=X(k(.52,.94,.05,1316394,0,.72,0),Ae(new Ot(.46,.86),Ts(e.tex),0,.72,.03,!1));return t.add(yt(n,-1.12,0,.14,.38)),t.add(yt(k(1.3,.06,.05,K(Z.pink,{glow:1.6}),0,0,0,.02),0,1.12,-.08)),Tt(t,s=>{i.tick(s),e.tick(s+.2)})}function Lu(i){let e=i.w??.86,t=14,n=4,s=X(k(e,.045,.3,i.body,0,.022,0,.018)),r=new is(new ri(e/t*.78,.03,.05),i.glow?new Kt({toneMapped:!1}):new kt({roughness:.5}),t*n),o=new Mt,a=c=>{for(let h=0;h<t*n;h++)r.setColorAt(h,i.keys(h%t/t+Math.floor(h/t)*.05,c));r.instanceColor.needsUpdate=!0};for(let c=0;c<t*n;c++)r.setMatrixAt(c,o.makeTranslation((c%t-(t-1)/2)*e/t*.95,.055,(Math.floor(c/t)-1.5)*.066));a(0),s.add(r);let l=0;return Tt(s,i.anim?c=>{l++%3===0&&a(c)}:void 0)}var Xv=()=>Lu({body:13616552,keys:()=>new Te(15788242),glow:0}),qv=()=>Lu({body:1908790,keys:i=>new Te(i>.86?15287648:i<.09?65416:6976150),glow:0}),Yv=()=>Lu({body:1053215,keys:(i,e)=>er(i*.8-e*.25,1,.55).multiplyScalar(.95),glow:1,anim:!0}),Kd=i=>X(Ie(.075,i,0,.035,0,.72,.6,1.15),k(.012,.012,.04,2237753,0,.078,-.035,.005)),Zv=()=>Tt(yt(Kd(15261638),.68,0,.12));function jd(){let i=K(Z.pink,{glow:2.4}),e=X(k(1.75,.012,.5,i,.18,.005,.1,.006),k(1.72,.018,.47,K(1184810,{rough:.95}),.18,.008,.1,.008)),t=yt(Kd(1776944),.72,.015,.12);return t.add(Ie(.02,i,0,.06,.05)),e.add(t),Tt(e,n=>{i.emissive.copy(er(n*.09)),i.color.copy(i.emissive)})}function $v(){let i=jd(),e=X(i.obj),t=X(k(.42,.05,.28,1382186,0,.05,0));[Z.green,Z.red,Z.gold,Z.cyan,Z.pink,Z.violet,Z.green,Z.cyan].forEach((r,o)=>t.add(k(.075,.02,.09,K(r,{glow:1.3}),(o%4-1.5)*.095,.085,o<4?-.06:.06,.01))),t.rotation.x=.35,e.add(yt(X(t),-.92,.02,.16,.25));let s=X(et(.1,.11,.025,Ei(),0,.012,0),Et([[0,0,0],[0,.3,-.03],[.05,.42,.06]],.013,Ei(),!1,.5),yt(Ae(new Hs(.055,.1,6,16),2369343),.06,.45,.09));return s.children[2].rotation.x=1.1,s.add(ot(.057,.008,K(Z.red,{glow:3}),.06,.45,.09)),e.add(yt(s,-1.3,0,.12,.5)),Tt(e,i.update)}function Jv(){let i=K(Z.cream,{rough:.8}),e=X(k(.42,.9,.8,i,0,.45,0,.03),k(.32,.07,.02,12431763,0,.74,.405,.01),k(.32,.07,.02,12431763,0,.62,.405,.01),k(.2,.012,.02,3815212,0,.62,.417,.004),k(.06,.06,.02,10392697,.1,.4,.41,.01)),t=K(Z.green,{glow:3});e.add(k(.025,.025,.02,t,-.1,.4,.41,.008));for(let n=0;n<5;n++)e.add(k(.3,.012,.02,10392697,0,.12+n*.035,.405,.004));return Tt(e,n=>{t.emissiveIntensity=Math.sin(n*23)*Math.sin(n*7)>.2?4:.6})}function Yd(i){let e=K(Z.cyan,{glow:2.6}),t=X(et(i*.24,i*.24,.03,1777203).rotateX(Math.PI/2));for(let n=0;n<7;n++){let s=k(i*.62,i*.26,.008,K(7371192,{opacity:.55}),i*.5,0,0,.004);s.castShadow=!1,s.rotation.x=.5;let r=X(s);r.rotation.z=n/7*Math.PI*2,t.add(r)}return{obj:X(ot(i*.9,i*.09,e),t),ring:e,blades:t}}function Kv(){let i=X(k(.5,.05,.9,1316394,0,.03,0),k(.5,.05,.9,1316394,0,.97,0),k(.04,.92,.9,1316394,.23,.5,0),k(.5,.92,.04,1316394,0,.5,-.43));i.add(k(.03,.8,.7,2040640,.19,.5,-.05),k(.24,.09,.6,2896215,.05,.42,-.08),k(.2,.02,.5,K(Z.pink,{glow:2}),-.02,.475,-.06,.008));let e=[.22,.5,.78].map((o,a)=>{let l=Yd(.145);return yt(l.obj,0,o,.42),i.add(l.obj),{...l,i:a}}),t=Yd(.12);yt(t.obj,.13,.68,-.05,-Math.PI/2),i.add(t.obj);let n=new Bn({color:10466559,transparent:!0,opacity:.1,roughness:.05}),s=k(.012,.9,.88,n,-.245,.5,0,.004);s.castShadow=!1,i.add(s);let r=new hn(Z.pink,1.6,1.8,2);return r.position.set(-.2,.6,.6),i.add(r),Tt(i,(o,a)=>{for(let l of[...e,{...t,i:3}])l.blades.rotation.z-=a*9,l.ring.emissive.copy(er(o*.12+l.i*.14)),l.ring.color.copy(l.ring.emissive);r.color.copy(er(o*.12+.1))})}function jv(){let i=K(3532543,{glow:3.5}),e=Ae(new Ho(.17,0),i,0,.55,0),t=X(et(.3,.36,.14,Ei(),0,.07,0,8),et(.3,.26,.1,Ei(),0,1.02,0,8),e);for(let r=0;r<4;r++){let o=r/4*6.283+.78;t.add(et(.025,.025,.86,K(Z.gold,{metal:.8,rough:.3}),Math.cos(o)*.27,.55,Math.sin(o)*.27))}let n=[0,1].map(r=>{let o=ot(.23+r*.03,.012,K(Z.gold,{glow:1.2}),0,.55,0);return t.add(o),o}),s=new hn(3532543,4,2.6,2);return s.position.set(0,.6,.3),t.add(s),Tt(t,r=>{e.rotation.set(r*.7,r,0),e.position.y=.55+Math.sin(r*2)*.03,n[0].rotation.set(r*1.3,.4,0),n[1].rotation.set(.6,r*1.1,0),s.intensity=4+Math.sin(r*5)})}function Qd(i,e){for(let t=0;t<5;t++){let n=t/5*6.283+.3,s=k(.42,.05,.07,e,.2,0,0,.02),r=yt(X(s),0,.12,0,-n);i.add(r,Ie(.055,855576,Math.cos(n)*.4,.055,Math.sin(n)*.4))}i.add(et(.04,.05,.42,K(8949936,{metal:.8,rough:.3}),0,.34,0))}function Qv(){let i=K(11563325),e=X(k(.62,.07,.6,i,0,wn-.035,0),k(.54,.05,.52,4157365,0,wn,0,.025));for(let t of[-.26,.26])e.add(k(.065,wn,.065,i,t,wn/2,.25),k(.065,1.34,.065,i,t,.67,-.27));return e.add(k(.5,.13,.04,i,0,1.24,-.27),k(.5,.1,.04,i,0,1,-.27)),Tt(e)}function Zd(i,e,t=0){let n=K(i,{rough:.45}),s=K(e,t?{glow:t}:{rough:.5}),r=K(1711150,{rough:.4}),o=X();Qd(o,r),o.add(k(.7,.14,.66,n,0,wn-.06,0,.06),k(.13,.16,.62,r,-.31,wn-.01,0,.06),k(.13,.16,.62,r,.31,wn-.01,0,.06));let a=X(k(.52,1,.13,n,0,.52,0,.06),k(.14,.6,.18,r,-.27,.42,.04,.06),k(.14,.6,.18,r,.27,.42,.04,.06),k(.42,.26,.12,n,0,1,0,.055),k(.06,.8,.02,s,-.13,.5,-.07,.01),k(.06,.8,.02,s,.13,.5,-.07,.01),k(.3,.12,.08,s,0,.95,.08,.035));a.rotation.x=-.12,o.add(yt(a,0,wn+.02,-.33)),a.rotation.x=-.12;for(let l of[-.42,.42])o.add(k(.05,.28,.07,r,l,wn+.08,-.02),k(.1,.05,.34,r,l,wn+.24,.04,.02));return Tt(o)}function e1(){let i=K(2303549,{rough:.4}),e=K(4936568,{opacity:.8}),t=K(12896992,{metal:.85,rough:.25}),n=X();Qd(n,t),n.add(k(.68,.09,.62,i,0,wn-.04,0,.045));let s=X();for(let r=0;r<9;r++)s.add(k(.6-Math.abs(r-4)*.018,.045,.03,e,0,.1+r*.085,Math.sin(r/8*3.1)*.06,.015));s.add(Et([[-.31,.06,0],[-.33,.45,.05],[-.28,.84,0],[.28,.84,0],[.33,.45,.05],[.31,.06,0]],.022,i,!0,.4),k(.07,.8,.05,t,0,.36,-.07,.02)),s.rotation.x=-.14,n.add(s),s.position.set(0,wn,-.31);for(let r of[-.4,.4])n.add(k(.04,.24,.06,t,r,wn+.08,0),k(.09,.04,.32,i,r,wn+.22,.04,.018));return Tt(n)}var Nu=(i,e)=>Ae(i,Ts(e,1.15),0,0,.03,!1),t1=i=>{let e=K(5002656,{rough:.5}),t=new yi(.72,48);return Tt(X(Nu(t,i),ot(.76,.085,e,0,0,.05),k(.05,1.44,.06,e,0,0,.06),k(1.44,.05,.06,e,0,0,.06)))},n1=i=>{let e=K(5002656,{rough:.5}),t=2.5,n=1.35;return Tt(X(Nu(new Ot(t,n),i),k(t+.16,.1,.14,e,0,n/2,.05),k(t+.26,.1,.26,e,0,-n/2,.09),...[-t/2,-t/6,t/6,t/2].map(s=>k(.08,n,.1,e,s,0,.05))))},i1=i=>{let e=K(Z.pink,{glow:2.4}),t=K(Z.cyan,{glow:2.4}),n=a=>Array.from({length:6},(l,c)=>[Math.cos(c/6*6.283)*a,Math.sin(c/6*6.283)*a,.08]),s=new yi(.86,6),r=X(Nu(s,i),Et(n(.9),.035,e,!0),Et(n(1.02),.018,t,!0)),o=new hn(Z.pink,3.5,3,2);return o.position.z=.5,r.add(o),Tt(r,a=>{e.emissiveIntensity=2.2+Math.sin(a*1.7)*.35})},Cu=.022;function s1(){let i=K(Z.pink,{glow:3.2}),e=X(Et([[-.28,.3,0],[-.62,0,0],[-.28,-.3,0]],Cu,i),Et([[.13,.42,0],[-.13,-.42,0]],Cu,i),Et([[.28,.3,0],[.62,0,0],[.28,-.3,0]],Cu,i));e.position.z=.07;let t=new hn(Z.pink,4.5,3.2,1.9);t.position.z=.45;let n=X(e,t);return Tt(n,s=>{let r=Math.sin(s*1.3)>.995?.35:1;i.emissiveIntensity=3.2*r,t.intensity=4.5*r})}function r1(){let i=(n,s,r,o)=>Ae(new Ot(.62,.86),new kt({map:Vt(248,344,(a,l,c)=>{a.fillStyle=n,a.fillRect(0,0,l,c),a.fillStyle=s,a.font="bold 74px monospace",a.textAlign="center",a.fillText(r,l/2,c*.47),a.font="bold 21px monospace",a.fillText(o,l/2,c*.74),a.fillRect(l*.15,c*.8,l*.7,5)}).tex,roughness:.8}),0,0,.02),e=i("#e94560","#fff3dc",":wq","salve e saia"),t=i("#ffc93c","#1b1e33","{ }","sem bugs hoje");return yt(e,-.4,.04,.02).rotation.z=.05,yt(t,.4,-.06,.025).rotation.z=-.04,Tt(X(e,t))}function o1(){let i=X(et(.52,.52,.09,K(Z.red,{rough:.4}),0,0,.05,40).rotateX(Math.PI/2),Ae(new yi(.44,40),K(16774108),0,0,.1));for(let r=0;r<12;r++){let o=r/12*6.283;i.add(k(.025,r%3?.05:.1,.01,1777203,Math.sin(o)*.37,Math.cos(o)*.37,.108,.004)),i.children[i.children.length-1].rotation.z=-o}let e=(r,o,a)=>{let l=X(k(o,r,.015,a,0,r/2,0,.005));return l.position.z=.12,i.add(l),l},t=e(.2,.035,1777203),n=e(.31,.025,1777203),s=e(.35,.012,Z.red);return Tt(i,()=>{let r=new Date;s.rotation.z=-r.getSeconds()/60*6.283,n.rotation.z=-r.getMinutes()/60*6.283,t.rotation.z=-(r.getHours()%12+r.getMinutes()/60)/12*6.283})}function a1(){let i=K(Z.gold,{metal:.85,rough:.28});return Tt(X(k(1.15,1.15,.06,1316394,0,0,.03),k(.8,.8,.06,i,0,0,.08,.04),k(.44,.24,.03,K(16773304,{metal:.6,rough:.3}),.03,.27,.12,.01),k(.09,.17,.035,1316394,.13,.27,.125,.005),k(.58,.34,.02,16774108,0,-.18,.115,.01),...[0,1,2].map(e=>k(.44,.02,.01,12163909,0,-.1-e*.08,.128,.003))))}function l1(){let i=X(k(.62,.05,.62,12158293,1.2,.03,-.1,.012)),e=k(.62,.62,.03,13079391,0,.31,0,.012),t=yt(X(e),1.2,.05,-.41);t.rotation.x=-.35,i.add(t);let n=Ae(new cn(.25,.25,.03,24,1,!1,0,4.6),15906116,1.2,.07,-.1);i.add(n);for(let r=0;r<5;r++)i.add(et(.035,.035,.012,Z.red,1.2+Math.cos(r*.95+1.8)*.15,.09,-.1+Math.sin(r*.95+4.2)*.13));[[1.35,1.5,.4],[-.1,1.75,1.2],[1.75,.55,2]].forEach(([r,o,a])=>{let l=k(.3,.006,.4,15198709,r,.006,o,.002);l.rotation.y=a,i.add(l)}),[[1.55,1.05,Z.red],[1.7,1.2,Z.green]].forEach(([r,o,a])=>i.add(et(.06,.06,.2,K(a,{metal:.6,rough:.3}),r,.1,o)));let s=et(.06,.06,.2,K(Z.cyan,{metal:.6,rough:.3}),1.35,.06,.85);return s.rotation.set(Math.PI/2,0,.6),i.add(s),[4157365,3498142,5078468].forEach((r,o)=>i.add(Ie(.2,r,.15+o*.16,.07,1.6+o%2*.12,1.1,.42,.9))),Tt(i)}function Iu(i,e=9,t=1){let n=X(et(.27,.2,.42,13789500,0,.21,0),et(.3,.3,.08,14580299,0,.42,0),et(.25,.25,.02,3810328,0,.455,0)),s=[],r=new Mi;r.moveTo(0,0),r.bezierCurveTo(.26,.03,.24,.34,0,.5),r.bezierCurveTo(-.24,.34,-.26,.03,0,0);let o=new Vo(r,12),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l);a.setZ(l,-Math.abs(c)*.35-h*h*.5)}o.computeVertexNormals();for(let l=0;l<e;l++){let c=l*2.4,h=.3+l%3*.27,p=.5+l*7%5*.09,d=K(i,{rough:.5});d.color.offsetHSL(l%3*.012,0,(l%4-1.5)*.03),d.side=Ht;let m=Ae(o,d,0,p,0);m.rotation.x=-.5;let x=X(et(.014,.018,p,3111493,0,p/2,0,8),m);x.rotation.order="YXZ",x.rotation.set(h,c,0),x.position.y=.44,n.add(x),s.push(x)}return n.scale.setScalar(t),Tt(n,l=>s.forEach((c,h)=>{c.rotation.z=Math.sin(l*.9+h)*.025}))}function e0(i,e,t,n,s=1.05){let r=Vt(256,256,(a,l)=>{for(let c=6;c>0;c--)a.fillStyle=c%2?i:e,a.beginPath(),a.arc(l/2,l/2,l/2*c/6,0,7),a.fill()}).tex,o=Ae(new cn(s,s,.025,56),new kt({map:r,roughness:1}),t,.013,n);return o.castShadow=!1,o}function c1(){let i=Iu(3516506,11,1.15);yt(i.obj,2.02,0,-1.98);let e=Iu(5748843,7,.6);return yt(e.obj,2.12,0,-1.25),Tt(X(i.obj,e.obj,e0("#3f4a9a","#323b80",.75,.75)),(t,n)=>{i.update(t,n),e.update(t+2,n)})}function h1(){let i=Iu(3516506,11,1.1);yt(i.obj,2.02,0,-1.98);let e=K(Z.cyan,{glow:2.6}),t=K(Z.pink,{glow:2.6}),n=X(i.obj,e0("#2d2a63","#46308a",.75,.75,1.15),k(4.9,.035,.035,e,0,.2,-2.4,.015),k(.035,.035,4.9,t,-2.4,.2,0,.015)),s=X(et(.18,.2,.04,Ei(),0,.02,0),k(.05,2.1,.05,Ei(),0,1.06,0,.02),k(.03,1.9,.03,K(Z.gold,{glow:2.2}),.035,1.08,.035,.01));n.add(yt(s,-2.1,0,2.1));let r=new hn(16757052,4,3.4,1.9);return r.position.set(-1.8,1.3,1.9),n.add(r),Tt(n,(o,a)=>{i.update(o,a),e.emissive.copy(er(o*.05+.5)),e.color.copy(e.emissive),t.emissive.copy(er(o*.05+.85)),t.color.copy(t.emissive)})}var Yr=(i,e,t,n=.035,s=1053215)=>{let r=X(Ie(n,s),Ie(n*.35,K(16777215,{glow:1}),n*.35,n*.4,n*.75));return r.position.set(i,e,t),r};function u1(){let i=K(16765500,{rough:.35}),e=X(Ie(.2,i,0,.18,0,.95,.82,1.2),Ie(.14,i,0,.42,.1),rn(.05,.1,16747051,0,.4,.26),Yr(-.06,.46,.21,.022),Yr(.06,.46,.21,.022),rn(.07,.15,i,0,.27,-.24));e.children[2].rotation.x=Math.PI/2,e.children[5].rotation.x=-.9;let t=X(e);return Tt(t,n=>{let s=Math.abs(Math.sin(n*3))*(Math.sin(n*.4)>0?1:0);e.position.y=s*.09,e.rotation.y=Math.sin(n*.4)*.9+.7})}function f1(){let i=K(15899210),e=K(16773340),t=X(Et([[0,0,0],[.02,.14,-.12],[0,.34,-.12],[.05,.44,-.04]],.033,i,!1,.5));t.position.set(0,.14,-.22);let n=X(Ie(.17,i,0,0,0,1.08,.95,.95),rn(.065,.13,i,-.1,.16,0,4),rn(.065,.13,i,.1,.16,0,4),Ie(.07,e,0,-.045,.125,1.1,.75,.8),Ie(.018,14707322,0,-.01,.185),Yr(-.075,.03,.14,.026),Yr(.075,.03,.14,.026));n.position.set(0,.44,.13);let s=X(Ie(.19,i,0,.2,-.04,.9,1.05,1.1),Ie(.12,e,0,.2,.1,.8,1,.7),Ie(.055,e,-.09,.05,.16,1,.8,1.3),Ie(.055,e,.09,.05,.16,1,.8,1.3),t,n);return s.rotation.y=.7,Tt(X(s),r=>{t.rotation.z=Math.sin(r*1.8)*.4,n.rotation.y=Math.sin(r*.5)*.5,n.rotation.z=Math.sin(r*.9)*.07,s.scale.y=1+Math.sin(r*2.2)*.012})}function d1(){let i=K(15133439,{rough:.3}),e=K(790042,{rough:.1}),t=K(Z.green,{glow:3}),n=X(Ie(.19,i),Ie(.15,e,0,.01,.075,1,.75,.9),Ie(.024,t,-.055,.02,.205),Ie(.024,t,.055,.02,.205),ot(.25,.018,t),et(.05,.02,.05,t,0,-.19,0));return n.children[4].rotation.x=Math.PI/2,Tt(X(n),s=>{n.position.set(Math.sin(s*.5)*.35,1.2+Math.sin(s*1.6)*.08,Math.cos(s*.5)*.25),n.rotation.y=.7+Math.sin(s*.5)*.6,n.rotation.z=Math.cos(s*.5)*.15})}function p1(){let i=K(Z.green,{rough:.25,metal:.4}),e=X(Ie(.2,i,0,.17,-.03,1,.72,1.2),Ie(.11,1382186,0,.17,.2),Yr(-.055,.21,.28,.03,16777215),Yr(.055,.21,.28,.03,16777215),k(.012,.02,.42,736550,0,.31,-.03,.005)),t=[];for(let n=0;n<6;n++){let s=Et([[0,0,0],[.12,.05,0],[.18,-.12,0]],.014,1382186),r=yt(X(s),(n%2?1:-1)*.13,.13,(Math.floor(n/2)-1)*.13,n%2?0:Math.PI);e.add(r),t.push(r)}return Tt(X(e),n=>{let s=n*.45;e.position.set(Math.cos(s)*.5,0,Math.sin(s)*.38),e.rotation.y=-s,t.forEach((r,o)=>{r.rotation.z=Math.sin(n*12+o*2.1)*.22})})}function t0(){let i=K(14233674,{rough:.32,metal:.2}),e=K(10133693,{metal:.85,rough:.25}),t=Ae(new cn(.05,.15,.2,28,1,!0),i);t.material.side=Ht;let n=X(t,Ie(.052,K(16767392,{glow:4}),0,-.05,0));return n.position.set(.12,.56,.2),n.rotation.set(-.45,0,.35),X(et(.12,.135,.035,i,0,.017,0),Et([[0,.02,0],[-.1,.34,-.02],[.1,.64,.14]],.012,e,!1,.1),Ie(.024,e,-.1,.34,-.02),n)}function n0(){let i=Pu(),e=K(3875096),t=X(k(2.3,.06,.38,i,0,.62,0),k(2.3,.05,.38,i,0,.06,0),k(.05,.6,.38,i,-1.12,.32,0),k(.05,.6,.38,i,1.12,.32,0),k(.04,.54,.34,i,-.25,.33,0),k(2.24,.56,.02,e,0,.33,-.17)),n=[15287648,3108784,16763196,3516506,9133311,15327951,13789500,2371679],s=-1.05;for(let a=0;s<-.33;a++){let l=.045+a*7%5*.011,c=.3+a*11%6*.028,h=k(l,c,.25,K(n[a*3%8],{rough:.75}),s+l/2,.09+c/2,.02,.006);a%6===5&&(h.rotation.z=-.12),t.add(h,k(l*.7,.014,.004,K(16050112),s+l/2,.09+c*.8,.147,.001)),s+=l+.006}t.add(k(.5,.34,.3,K(12158293,{rough:.95}),.1,.26,.01,.015),k(.5,.045,.302,K(14201470,{rough:.9}),.1,.3,.011,.004)),[0,1,2,3].forEach(a=>t.add(yt(k(.34,.034,.27,n[(a+1)%8],0,0,0,.006),.72,.105+a*.038,.01,a*.12)));let r=X(et(.075,.058,.1,13789500,0,.05,0),Ae(new Hs(.05,.13,6,14),5220454,0,.18,0),yt(Ae(new Hs(.022,.05,5,10),5220454),.07,.21,0),Ie(.022,K(Z.pink,{glow:.4}),0,.3,0));t.add(yt(r,.92,.65,.03));let o=X(k(.36,.2,.13,K(2846583,{rough:.4}),0,.1,0,.03),et(.06,.06,.012,15327951,-.09,.1,.068).rotateX(Math.PI/2),k(.11,.045,.01,K(16757575,{glow:1.6}),.085,.13,.066,.004),k(.008,.24,.008,Ei(),.14,.31,-.03,.003));return t.add(yt(o,-.72,.65,.02,.18)),t}function i0(){let i=Array.from({length:25},(n,s)=>{let r=s/24;return[-2.3+r*4.6,3.5-Math.abs(Math.sin(r*Math.PI*3))*.3,.05]}),e=[0,1,2].map(()=>K(16758629,{glow:2.6})),t=X(Et(i,.007,855836,!1,.5));return i.forEach((n,s)=>{let r=Ie(.032,e[s%3],n[0],n[1]-.045,n[2]);r.castShadow=!1,t.add(r)}),{obj:t,update:n=>e.forEach((s,r)=>{s.emissiveIntensity=2.1+Math.sin(n*1.3+r*2.1)*.9})}}var s0={desk_basic:Ov,desk_normal:Bv,desk_waterfall:zv,desk_standing:kv,monitor_crt:Hv,monitor_24:Vv,monitor_ultrawide:Gv,monitor_triple:Wv,keyboard_membrane:Xv,keyboard_mechanical:qv,keyboard_custom_rgb:Yv,periph_simple_mouse:Zv,periph_gaming_mouse:jd,periph_stream_deck:$v,pc_beige:Jv,pc_glass:Kv,pc_reactor:jv,chair_simple:Qv,chair_gamer:()=>Zd(11740735,15981017),chair_herman_miller:e1,chair_throne:()=>Zd(2827088,Z.gold,1.1),wall_poster:r1,wall_neon:s1,wall_clock:o1,wall_floppy:a1,env_messy:l1,env_plant:c1,env_pro_lighting:h1,pet_duck:u1,pet_cat:f1,pet_drone:d1,pet_bug:p1},r0={window_round:t1,window_panoramic:n1,window_neon:i1};function Xc(i,e,t,n,s,r,o=.35){for(let a of[-1,1]){let l=X(Ie(s,16777215),Ie(s*.52,K(r,{glow:.8}),-a*s*.12,0,s*.68),Ie(s*.27,658196,-a*s*.14,0,s*1.02),k(s*2.2,s*.6,s*.8,1382186,0,s*.92,s*.42,s*.2));l.children[3].rotation.z=a*o,l.position.set(a*n,e,t),i.add(l)}}function qc(i,e,t,n,s){for(let r=0;r<s;r++){let o=rn(n/s*.5,n/s*.95,16774880,(r-(s-1)/2)*n/s,e,t,4);o.rotation.x=Math.PI,i.add(o)}}var m1={bug(){let i=K(8007648,{rough:.25,metal:.25}),e=K(1840179),t=X(Ie(.55,i,0,0,-.12,1.05,.88,1),Ie(.36,e,0,-.03,.34),k(.03,.05,.95,e,0,.44,-.16));for(let[o,a,l]of[[-.3,.3,-.05],[.32,.26,-.1],[-.24,.32,-.42],[.24,.34,-.42]])t.add(Ie(.1,K(Z.pink,{glow:1.1}),o,a,l));Xc(t,.09,.6,.16,.12,Z.red),qc(t,-.17,.62,.26,4);for(let o of[-1,1])t.add(Et([[o*.1,.25,.45],[o*.24,.62,.5],[o*.4,.7,.62]],.02,e,!1,.5),Ie(.05,K(Z.pink,{glow:2.5}),o*.4,.7,.62));let n=Array.from({length:6},(o,a)=>{let l=a%2?1:-1,c=X(Et([[0,0,0],[l*.34,.14,0],[l*.5,-.32,0]],.04,e));return c.position.set(l*.42,-.12,.2-Math.floor(a/2)*.32),t.add(c),c}),s=K(13219583,{opacity:.35}),r=[-1,1].map(o=>{let a=X(Ie(.4,s,o*.4,0,-.1,1,.05,.5));return a.position.set(o*.12,.42,-.2),t.add(a),a});return{obj:t,color:Z.pink,update:o=>{n.forEach((a,l)=>{a.rotation.z=Math.sin(o*9+l)*.13}),r.forEach((a,l)=>{a.rotation.z=(l?1:-1)*(.45+Math.sin(o*38)*.35)})}}},deadline(){let i=K(14233674,{rough:.3}),e=K(1774633),t=et(.55,.55,.26,i,0,0,0,44);t.rotation.x=Math.PI/2;let n=X(t,Ae(new yi(.46,44),K(16773330),0,0,.135),ot(.5,.05,K(Z.gold,{metal:.8,rough:.3}),0,0,.12));for(let a of[-.32,.32])n.add(Ie(.18,K(Z.gold,{metal:.8,rough:.3}),a,.6,0,1,.8,1));n.add(et(.02,.02,.2,e,0,.62,0)),Xc(n,.1,.19,.18,.12,Z.red,.5),qc(n,-.2,.17,.42,6);let s=k(.03,.4,.02,e,0,.2,0,.01),r=X(s);r.position.set(0,0,.16),n.add(r);let o=[-1,1].map(a=>{let l=X(Et([[0,0,0],[a*.25,.1,.05],[a*.42,-.1,.12]],.04,e,!1,.5),Ie(.09,16773330,a*.43,-.13,.12));return l.position.set(a*.52,0,0),n.add(l),l});return{obj:n,color:Z.red,update:a=>{r.rotation.z=-Math.floor(a*3)*.52,n.children[3].position.x=-.32+Math.sin(a*40)*.012,o.forEach((l,c)=>{l.rotation.z=Math.sin(a*5+c*3)*.4})}}},legacy(){let i=K(7240298,{rough:.95}),e=K(5020234,{rough:1}),t=K(10354519,{glow:1.4}),n=X(k(.95,.72,.62,i,0,.05,0,.09),k(.62,.36,.5,i,0,.56,.05,.08),k(.7,.07,.52,e,0,.75,.04),Ie(.17,e,-.4,.42,.12,1.3,.4,1),Ie(.13,e,.4,.4,.18,1.3,.4,1));for(let a of[-.15,.15])n.add(k(.14,.07,.03,t,a,.58,.31,.01));n.add(k(.36,.05,.02,2106399,0,.45,.31,.01));let s=Vt(256,128,(a,l,c)=>{a.fillStyle="#e4d9bd",a.fillRect(0,0,l,c),a.fillStyle="#3a372c",a.font="bold 34px monospace",a.fillText("COBOL",20,52),a.font="22px monospace",a.fillText("nao mexer!!",20,94)}).tex;n.add(Ae(new Ot(.46,.23),new kt({map:s}),0,.1,.316));let r=[-1,1].map(a=>{let l=X(k(.3,.32,.32,i,0,0,0,.08),k(.31,.06,.33,e,0,.14,0,.02));return l.position.set(a*.74,-.15,.2),n.add(l),l}),o=[0,1,2].map(a=>{let l=Ae(new Do(.09+a*.02),i);return n.add(l),l});return{obj:n,color:10354519,update:a=>{r.forEach((l,c)=>{l.position.y=-.15+Math.sin(a*1.8+c*2.5)*.12}),o.forEach((l,c)=>{let h=a*.8+c*2.1;l.position.set(Math.cos(h)*.45,-.55+Math.sin(a+c)*.05,Math.sin(h)*.35),l.rotation.set(h,h,0)})}}},merge(){let i=X(),e=[[-1,Z.green,"<<<"],[1,Z.red,">>>"]].map(([t,n,s])=>{let r=K(n,{rough:.35}),o=Vt(128,64,(l,c,h)=>{l.clearRect(0,0,c,h),l.fillStyle="#0a0b14",l.font="bold 54px monospace",l.textAlign="center",l.fillText(s,c/2,50)}).tex,a=X(Ie(.36,r),rn(.09,.26,16773330,-.18,.36,0),rn(.09,.26,16773330,.18,.36,0),Ae(new Ot(.36,.18),new Kt({map:o,transparent:!0}),0,.23,.32,!1));return Xc(a,.03,.3,.13,.09,t<0?692048:9374248),qc(a,-.16,.32,.26,4),a.position.set(t*.44,.28,0),i.add(a,Et([[t*.44,.1,-.02],[t*.3,-.18,-.05],[0,-.45,-.05]],.13,r,!1,.5)),a});return i.add(Ie(.24,2827088,0,-.5,-.05),ot(.2,.035,K(Z.gold,{glow:1.4}),0,-.36,-.03)),{obj:i,color:Z.green,update:t=>e.forEach((n,s)=>{n.rotation.y=(s?-1:1)*(.35+Math.sin(t*2.3+s)*.35),n.position.y=.28+Math.sin(t*3+s*Math.PI)*.07})}},meeting(){let i=K(4160767,{rough:.4}),e=X(k(1,.76,.3,i,0,.05,0,.15),rn(.17,.3,i,-.24,-.42,0));e.children[1].rotation.x=Math.PI,Xc(e,.12,.17,.2,.13,Z.gold,.12);let t=[0,1,2].map(s=>{let r=Ie(.055,16777215,(s-1)*.17,-.16,.17);return e.add(r),r}),n=Array.from({length:6},(s,r)=>{let o=[Z.green,Z.gold,Z.pink,Z.cyan,Z.red,Z.violet][r],a=X(k(.25,.2,.05,16054015,0,0,0,.03),k(.25,.06,.055,o,0,.075,0,.02),k(.14,.02,.055,11054792,0,-.02,0,.005));return e.add(a),a});return{obj:e,color:4160767,update:s=>{t.forEach((r,o)=>{r.position.y=-.16+Math.max(0,Math.sin(s*5-o*.8))*.07}),n.forEach((r,o)=>{let a=s*.7+o/6*6.283;r.position.set(Math.cos(a)*.86,Math.sin(a*2)*.12,Math.sin(a)*.62),r.rotation.y=.2})}}},panic(){let i=Vt(320,240,(r,o,a)=>{r.fillStyle="#1346d8",r.fillRect(0,0,o,a),r.fillStyle="#fff",r.font="bold 92px monospace",r.fillText(":(",26,104),r.font="17px monospace",["*** KERNEL PANIC ***","0xDEADBEEF","sem ponto de retorno"].forEach((l,c)=>r.fillText(l,28,150+c*26))}).tex,e=Ts(i,1.2),t=K(2106170,{rough:.4,metal:.3}),n=X(k(1.05,.84,.3,t,0,.05,0,.08),Ae(new Ot(.9,.68),e,0,.06,.156,!1),yt(rn(.12,.34,Z.red),-.4,.58,0),yt(rn(.12,.34,Z.red),.4,.58,0));qc(n,-.42,.1,.8,7),n.children[2].rotation.z=.35,n.children[3].rotation.z=-.35;let s=Array.from({length:5},(r,o)=>{let a=X(Et([[0,0,0],[.05,-.22,.05],[-.04,-.44,0],[.06,-.62,.08]],.035,[Z.red,Z.gold,Z.green,Z.cyan,Z.pink][o],!1,.5));return a.position.set((o-2)*.2,-.33,-.08),n.add(a),a});return{obj:n,color:5078527,update:r=>{s.forEach((o,a)=>{o.rotation.set(Math.sin(r*2.2+a)*.25,0,Math.sin(r*1.7+a*1.3)*.3)}),e.color.setScalar(Math.sin(r*9)*Math.sin(r*2.3)>.75?.5:1.2)}}}},Zr=i=>m1[i]();function o0(i){let e=new es;e.background=new Te(329228),e.environment=i,e.environmentIntensity=.16,e.fog=new bo(329228,9,19);let t=new mn(26,1,.5,40),n=new Te(16732120),s=n.clone(),r=new $o(16777215,90,14,.5,.75,1.7);r.position.set(1.6,6,4.4),r.target.position.set(0,1.4,0);let o=new hn(16777215,26,9,1.6);o.position.set(-1.8,2.6,-2);let a=new hn(16777215,9,9,1.6);a.position.set(2.4,.5,2.4),e.add(r,r.target,o,a,new Jo(8423616,.35));let l=Vt(1024,1024,(N,B)=>{N.clearRect(0,0,B,B),N.strokeStyle="#fff";for(let z=0;z<=32;z++){N.globalAlpha=z%4?.16:.5,N.lineWidth=z%4?1:2;let V=z*B/32;N.beginPath(),N.moveTo(V,0),N.lineTo(V,B),N.moveTo(0,V),N.lineTo(B,V),N.stroke()}N.globalAlpha=1,N.globalCompositeOperation="destination-in";let F=N.createRadialGradient(B/2,B/2,B*.04,B/2,B/2,B*.46);F.addColorStop(0,"#fff"),F.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=F,N.fillRect(0,0,B,B),N.globalCompositeOperation="source-over"}).tex,c=Ae(new Ot(40,40),new Kt({color:329228,transparent:!0,opacity:.8,fog:!1}),0,0,0,!1);c.rotation.x=-Math.PI/2,c.renderOrder=1;let h=new Kt({map:l,transparent:!0,depthWrite:!1,blending:jn,toneMapped:!1,fog:!1}),p=Ae(new Ot(17,17),h,0,.005,0,!1);p.rotation.x=-Math.PI/2,p.renderOrder=2,e.add(c,p);let d=[],m=Vt(2048,1024,(N,B,F)=>{N.clearRect(0,0,B,F),N.textAlign="center",N.textBaseline="middle",N.fillStyle="#fff";let z=Math.max(1,...d.map(re=>re.length)),V=Math.min(400,Math.floor(B*.96/z/8)*8);N.font=`${V}px "Press Start 2P", monospace`,d.forEach((re,ie)=>N.fillText(re,B/2,F/2+(ie-(d.length-1)/2)*V*1.18))}),x=new Kt({map:m.tex,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1}),M=Ae(new Ot(8.4,4.2),x,0,2.05,-2.6,!1),u=Ae(new Ot(8.4,4.2),x,0,-2.05,-2.6,!1);u.scale.y=-1,x.side=Ht,e.add(M,u);let f=120,g=new Float32Array(f*3),_=new It;for(let N=0;N<f;N++)g.set([(Math.random()-.5)*11,Math.random()*5,(Math.random()-.5)*7],N*3);_.setAttribute("position",new an(g,3));let y=new ss({size:.045,transparent:!0,depthWrite:!1,blending:jn,toneMapped:!1}),A=new fs(_,y);A.frustumCulled=!1,e.add(A);let E=null,C=null,v=-9,b=0,w=0,R=X(),D=X();return D.scale.y=-1,e.add(R,D),{scene:e,cam:t,show(N,B){for(let F of[E,C])F&&(F.obj.removeFromParent(),ci(F.obj));E=Zr(N),C=Zr(N),R.add(E.obj),D.add(C.obj),s.set(E.color),d=B.toUpperCase().replace(/,/g,"").split(" ").reduce((F,z)=>{let V=F[F.length-1];return V&&(V+" "+z).length<=8?F[F.length-1]=V+" "+z:F.push(z),F},[]),m.redraw(),v=b,w=-1.5},step(N,B,F,z,V,re,ie){b=N,n.lerp(s,1-Math.exp(-6*B)),o.color.copy(n),a.color.copy(n),h.color.copy(n).multiplyScalar(.55),x.color.copy(n).multiplyScalar(.62),y.color.copy(n);let ye=Math.min(1,(N-v)/.7),Se=1-(1-ye)**4;w+=(0-w)*(1-Math.exp(-4*B));let Fe=1.72+Math.sin(N*1.3)*.1+(1-Se)*2.4;for(let[pe,ue]of[[R,E],[D,C]])ue&&(ue.update(N),ue.obj.position.y=Fe,ue.obj.rotation.set(Math.sin(N*.8)*.05,.16+Math.sin(N*.5)*.26+w*2+re*.35,Math.sin(N*.9)*.05),ue.obj.scale.setScalar(1.62*(.4+.6*Se)),pe.position.y=0);M.position.x=u.position.x=-re*.25;for(let pe=0;pe<f;pe++)g[pe*3+1]+=B*(.12+pe%7*.05),g[pe*3+1]>5&&(g[pe*3+1]=0);_.attributes.position.needsUpdate=!0;let tt=Math.max(80,F-V.left-V.right),at=Math.max(80,z-V.top-V.bottom),$e=Math.tan(t.fov*Math.PI/360),ee=Math.max(2.35/$e*(z/at),3.4/$e*(z/tt));t.aspect=F/z,t.position.set(Math.sin(re*.12)*ee,1.5+ie*.4,ee),t.lookAt(0,1.72,0),t.far=ee+16,e.fog.near=ee+1,e.fog.far=ee+13,t.setViewOffset(F,z,(V.right-V.left)/2,(V.bottom-V.top)/2,F,z)},dispose(){ci(e)}}}var _e=(i,e,t)=>({key:i,name:e,color:t}),g1=[_e("human","Humano"),_e("elf","Elfo"),_e("orc","Orc"),_e("infernal","Infernal"),_e("feline","Felino"),_e("robot","Androide")],Ta=[_e("s1","Porcelana","#ffe0cf"),_e("s2","Rosada","#f7c9ad"),_e("s3","Areia","#eab58c"),_e("s4","Mel","#d99a66"),_e("s5","Caramelo","#c07f4d"),_e("s6","Canela","#a3663a"),_e("s7","Castanha","#83502f"),_e("s8","Caf\xE9","#653a23"),_e("s9","Cacau","#4a2a1b"),_e("s10","\xC9bano","#331d15"),_e("f1","Musgo","#7fa860"),_e("f2","Oceano","#5aa7d6"),_e("f3","Lil\xE1s","#a78be0"),_e("f4","Brasa","#d1503f"),_e("f5","Menta","#7fe0b8"),_e("f6","Cromo","#aab2cc")],x1=[_e("round","Redondo"),_e("oval","Oval"),_e("square","Quadrado"),_e("heart","Cora\xE7\xE3o")],_1=[_e("messy","Bagun\xE7ado"),_e("side","Penteado"),_e("buzz","Raspado"),_e("bald","Careca"),_e("spiky","Espetado"),_e("mohawk","Moicano"),_e("undercut","Undercut"),_e("curly","Cacheado"),_e("afro","Black power"),_e("dreads","Dreads"),_e("bob","Chanel"),_e("long","Comprido"),_e("ponytail","Rabo de cavalo"),_e("bun","Coque"),_e("braids","Tran\xE7as"),_e("buns","Dois coques")],Jr=[_e("h1","Preto","#17131c"),_e("h2","Caf\xE9","#3a2118"),_e("h3","Castanho","#6a3c22"),_e("h4","Mel","#a8682f"),_e("h5","Loiro","#e3b256"),_e("h6","Platina","#efe6d2"),_e("h7","Ruivo","#c24a1f"),_e("h8","Grisalho","#8d93a6"),_e("h9","Rosa","#ff6fb5"),_e("h10","Roxo","#7d4be0"),_e("h11","Azul","#2f7bff"),_e("h12","Verde","#1fd17c")],v1=[_e("round","Atento"),_e("soft","Sereno"),_e("sharp","Afiado"),_e("sleepy","Sono"),_e("big","Enorme"),_e("lash","C\xEDlios")],Yc=[_e("e1","Castanho","#7a4320"),_e("e2","Mel","#c98a2b"),_e("e3","Verde","#2f9e5b"),_e("e4","Azul","#2f86e0"),_e("e5","Cinza","#7d8aa8"),_e("e6","Violeta","#8d4be8"),_e("e7","Vermelho","#e0344a"),_e("e8","Neon","#00ff88")],y1=[_e("soft","Leve"),_e("thick","Grossa"),_e("angry","Brava"),_e("worried","Preocupada"),_e("slit","Com risca")],M1=[_e("smile","Sorriso"),_e("grin","Sorris\xE3o"),_e("smirk","De lado"),_e("flat","S\xE9ria"),_e("cat","De gato")],b1=[_e("none","Sem barba"),_e("stubble","Por fazer"),_e("goatee","Cavanhaque"),_e("mustache","Bigode"),_e("full","Cheia"),_e("long","De mago")],S1=[_e("none","Nada"),_e("freckles","Sardas"),_e("scar","Cicatriz"),_e("war","Pintura"),_e("mole","Pinta"),_e("circuit","Circuito"),_e("bandaid","Curativo")],E1=[_e("calm","Tranquilo"),_e("proud","Confiante"),_e("hyper","El\xE9trico"),_e("tired","Com sono")],a0={race:g1,skin:Ta,head:x1,hair:_1,hairColor:Jr,eyes:v1,eyeColor:Yc,brows:y1,mouth:M1,beard:b1,mark:S1,mood:E1},ki=(i,e)=>(i.find(t=>t.key===e)??i[0]).color,$r={race:"human",height:.5,weight:.4,muscle:.3,skin:"s3",head:"round",hair:"messy",hairColor:"h3",eyes:"round",eyeColor:"e1",brows:"soft",mouth:"smile",beard:"none",mark:"none",mood:"calm"};function l0(i){let e=i&&typeof i=="object"?i:{},t={...$r},n=(s,r)=>typeof s=="number"&&Number.isFinite(s)?Math.min(1,Math.max(0,s)):r;t.height=n(e.height,$r.height),t.weight=n(e.weight,$r.weight),t.muscle=n(e.muscle,$r.muscle);for(let s of Object.keys(a0))a0[s].some(r=>r.key===e[s])&&(t[s]=e[s]);return t}var T1={frontend:{name:"Mago do Frontend",short:"Mago",color:"#b06bff",weapon:"Cajado do cursor",blurb:"Faz m\xE1gica com tr\xEAs linhas de CSS.",perk:"Todo 4\xBA golpe \xE9 cr\xEDtico e vale o dobro",ranks:["Aprendiz de Pixels","Mago do Frontend","Arquimago da Interface"]},backend:{name:"Guerreiro do Backend",short:"Guerreiro",color:"#ff5a4d",weapon:"Espada e escudo de dados",blurb:"Bate pouco, bate pesado.",perk:"H\xE1bitos dif\xEDceis d\xE3o 30% mais dano",ranks:["Escudeiro de API","Guerreiro do Backend","Senhor dos Servidores"]},devops:{name:"Paladino DevOps",short:"Paladino",color:"#ffc93c",weapon:"Martelo de deploy",blurb:"Const\xE2ncia vira for\xE7a.",perk:"Cada dia seguido d\xE1 2% de dano, at\xE9 30%",ranks:["Novi\xE7o do Pipeline","Paladino DevOps","Guardi\xE3o do Uptime"]},security:{name:"Ladino da Seguran\xE7a",short:"Ladino",color:"#00ff88",weapon:"Adagas de chave",blurb:"Entra antes de algu\xE9m notar.",perk:"O primeiro golpe do dia \xE9 cr\xEDtico e vale o dobro",ranks:["Script Kiddie","Ladino da Seguran\xE7a","Sombra Zero-Day"]},data:{name:"Vidente de Dados",short:"Vidente",color:"#4fdcff",weapon:"Orbe preditivo",blurb:"J\xE1 sabia que voc\xEA ia escolher esta.",perk:"Cada h\xE1bito j\xE1 feito no dia d\xE1 10% de dano, at\xE9 50%",ranks:["Leitor de Planilhas","Vidente de Dados","Or\xE1culo do Big Data"]},mobile:{name:"Arqueiro Mobile",short:"Arqueiro",color:"#8fe04a",weapon:"Arco responsivo",blurb:"Leve, r\xE1pido e cabe no bolso.",perk:"H\xE1bitos f\xE1ceis d\xE3o 60% mais dano",ranks:["Batedor de Tela","Arqueiro Mobile","Mestre dos Dois Mundos"]},qa:{name:"Ca\xE7ador de Bugs",short:"Ca\xE7ador",color:"#ff9a3c",weapon:"Lupa de batalha",blurb:"Se quebrou, foi ele que achou.",perk:"Chefe com menos de 40% de vida leva 50% mais dano",ranks:["Clicador Curioso","Ca\xE7ador de Bugs","Terror da Produ\xE7\xE3o"]},indie:{name:"Bardo Indie",short:"Bardo",color:"#ff6fb5",weapon:"Keytar encantada",blurb:"Faz tudo sozinho, e ainda canta.",perk:"Tarefas avulsas d\xE3o o dobro de dano",ranks:["Artista de Garagem","Bardo Indie","Lenda do Side Project"]}},RS=Object.keys(T1);var Qt=.265,Qe=(i=0,e=0,t=0)=>new I(i,e,t),Zt=i=>{let e=Math.sin(i*91.17)*43758.5453;return e-Math.floor(e)},c0=new Map;function tr(i,e,t,n=0){let s=`${i}${e}${t}${n}`,r=c0.get(s);return r||(r=Vt(256,256,(o,a,l)=>{if(o.fillStyle="#808080",o.fillRect(0,0,a,l),i==="knit")for(let c=0;c<l;c+=16)for(let h=0;h<a;h+=16)o.strokeStyle="#d8d8d8",o.lineWidth=5,o.beginPath(),o.moveTo(h+2,c),o.lineTo(h+8,c+12),o.lineTo(h+14,c),o.stroke(),o.fillStyle="#404040",o.fillRect(h+7,c,2,6);if(i==="denim")for(let c=-l;c<a;c+=5)o.strokeStyle=c%10?"#a8a8a8":"#5a5a5a",o.lineWidth=2,o.beginPath(),o.moveTo(c,0),o.lineTo(c+l,l),o.stroke();if(i==="hair")for(let c=0;c<90;c++){o.strokeStyle=`rgba(${Zt(c)>.5?"255,255,255":"0,0,0"},${.15+Zt(c*3)*.4})`,o.lineWidth=1+Zt(c*5)*3;let h=Zt(c*7)*a;o.beginPath(),o.moveTo(h,0),o.bezierCurveTo(h+5,l*.3,h-5,l*.7,h,l),o.stroke()}if(i==="leather"||i==="skin")for(let c=0;c<700;c++)o.fillStyle=`rgba(${Zt(c)>.5?"255,255,255":"0,0,0"},${i==="skin"?.07:.2})`,o.beginPath(),o.arc(Zt(c*3)*a,Zt(c*7)*l,1+Zt(c*11)*5,0,7),o.fill()}).tex,r.colorSpace=Qn,r.wrapS=r.wrapT=Pn,r.repeat.set(e,t),r.rotation=n,c0.set(s,r),r)}var gn=(i,e="knit")=>new Bn({color:i,roughness:.92,sheen:.8,sheenRoughness:.5,sheenColor:new Te(i).lerp(new Te(16777215),.5),bumpMap:e==="knit"?tr("knit",5,3):tr("denim",3,4),bumpScale:e==="knit"?.45:.8}),w1=(i,e,t)=>{let n=Vt(256,256,(r,o)=>{let a=l=>`#${l.toString(16).padStart(6,"0")}`;r.fillStyle=a(i),r.fillRect(0,0,o,o);for(let[l,c,h]of[[20,74,.6],[150,40,.42],[212,14,.5]])r.globalAlpha=h,r.fillStyle=a(e),r.fillRect(l,0,c,o),r.fillRect(0,l,o,c);r.globalAlpha=.55,r.fillStyle="#f4f1ea";for(let l of[120,200])r.fillRect(l,0,5,o),r.fillRect(0,l,o,5);r.globalAlpha=1}).tex;n.wrapS=n.wrapT=Pn,n.repeat.set(4,t);let s=gn(16777215);return s.map=n,s.sheenColor.set(i).lerp(new Te(16777215),.4),s},Uu=(i,e=!1)=>i.plaid!==void 0?w1(i.top,i.plaid,e?1.4:2.6):gn(i.top),hi=i=>new kt({color:i,roughness:.5,bumpMap:tr("leather",2,2),bumpScale:1.4}),fn=(i,e=.28)=>new kt({color:i,metalness:.88,roughness:e}),Fu=i=>{let e=ki(Ta,i.skin);return i.race==="robot"?new kt({color:e,metalness:.55,roughness:.32}):new Bn({color:e,roughness:.52,sheen:.55,sheenRoughness:.35,sheenColor:new Te(e).lerp(new Te(16738893),.45),clearcoat:.12,clearcoatRoughness:.5,bumpMap:tr("skin",2,2),bumpScale:.4})},Zc={round:[1,1,.97,.03],oval:[.94,1.08,.96,-.06],square:[.98,1.01,.95,.15],heart:[1.04,1.03,.97,-.14]};function A1(i){let[e,t,n,s]=Zc[i.head]??Zc.round,r=(i.weight-.4)*.26,o=new In(Qt,56,40),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),p=a.getZ(l),d=Tn.smoothstep(-h,0,Qt*.8);c*=e*(1+(s+r)*d),p*=n*(1+r*.45*d),h*=t,i.head==="square"&&h<-Qt*.72&&(h=-Qt*.72+(h+Qt*.72)*.55),a.setXYZ(l,c,h,p)}return o.computeVertexNormals(),o}function $c(i,e,t){let n=i.attributes.position,s=i.index,r=[];for(let l=0;l<s.count;l+=3){let c=[s.getX(l),s.getX(l+1),s.getX(l+2)],h=c.reduce((p,d)=>p.add(Qe(n.getX(d),n.getY(d),n.getZ(d))),Qe()).divideScalar(3);e(h.x/Qt,h.y/Qt,h.z/Qt)&&r.push(...c)}let o=i.clone();o.setIndex(r);let a=o.attributes.position;for(let l=0;l<a.count;l++){let c=n.getX(l),h=n.getY(l),p=n.getZ(l),d=t(c/Qt,h/Qt,p/Qt);a.setXYZ(l,c*d,h*d,p*d)}return o.computeVertexNormals(),o}function R1(i,e,t,n){i.clearRect(0,0,e,e);let s=g=>e/2+g*e/2,r=g=>e/2-g*e/2,o=e/2,a=new Te(ki(Ta,t.skin)),l=a.getHSL({h:0,s:0,l:0}),c=g=>`#${g.getHexString()}`,h=ki(Jr,t.hairColor),p=t.race==="robot",d=new Te(ki(Yc,t.eyeColor));i.lineCap="round",i.lineJoin="round";let m=.36,x=.05;if(p&&(i.fillStyle="#0a0d1a",i.beginPath(),i.roundRect(s(-.7),r(.44),o*1.4,o*1.02,o*.26),i.fill(),i.strokeStyle="#3a4468",i.lineWidth=o*.03,i.stroke()),!p)for(let g of[-1,1]){let _=i.createRadialGradient(s(g*.56),r(-.24),0,s(g*.56),r(-.24),o*.2);_.addColorStop(0,l.l<.35?"rgba(190,60,50,.38)":"rgba(255,80,80,.42)"),_.addColorStop(1,"rgba(255,80,80,0)"),i.fillStyle=_,i.fillRect(s(g*.56)-o*.2,r(-.24)-o*.2,o*.4,o*.4)}if(t.mark==="freckles"){i.fillStyle=c(a.clone().multiplyScalar(.62));for(let g=0;g<20;g++)i.globalAlpha=.65,i.beginPath(),i.arc(s((Zt(g+2)-.5)*1.1),r(-.12-Zt(g*3)*.17),o*(.011+Zt(g)*.008),0,7),i.fill();i.globalAlpha=1}if(t.mark==="war"){i.strokeStyle="#e94560",i.lineWidth=o*.055;for(let g of[-1,1])for(let _ of[0,1])i.beginPath(),i.moveTo(s(g*.36),r(-.2-_*.1)),i.lineTo(s(g*.7),r(-.13-_*.1)),i.stroke()}if(t.mark==="circuit"){i.strokeStyle="#00ff88",i.fillStyle="#00ff88",i.lineWidth=o*.018,i.beginPath(),i.moveTo(s(.36),r(-.2)),i.lineTo(s(.36),r(-.34)),i.lineTo(s(.58),r(-.5)),i.moveTo(s(.5),r(-.17)),i.lineTo(s(.68),r(-.3)),i.stroke();for(let[g,_]of[[.36,-.2],[.58,-.5],[.68,-.3]])i.beginPath(),i.arc(s(g),r(_),o*.024,0,7),i.fill()}if(t.mark==="mole"&&(i.fillStyle="#2a140e",i.beginPath(),i.arc(s(.27),r(-.36),o*.02,0,7),i.fill()),t.mark==="scar"){i.strokeStyle=c(a.clone().lerp(new Te(16756896),.55)),i.lineWidth=o*.032,i.beginPath(),i.moveTo(s(-.3),r(.42)),i.lineTo(s(-.44),r(-.26)),i.stroke(),i.lineWidth=o*.018;for(let g of[-.16,-.06,.32])i.beginPath(),i.moveTo(s(-.45+(g+.2)*.1),r(g)),i.lineTo(s(-.32+(g+.2)*.1),r(g+.03)),i.stroke()}if(t.mark==="bandaid"&&(i.save(),i.translate(s(.5),r(-.27)),i.rotate(-.5),i.fillStyle="#f0bd8e",i.beginPath(),i.roundRect(-o*.16,-o*.05,o*.32,o*.1,o*.05),i.fill(),i.fillStyle="#d99a66",i.fillRect(-o*.05,-o*.05,o*.1,o*.1),i.restore()),t.beard==="stubble"){i.fillStyle=h;for(let g=0;g<420;g++){let _=Zt(g)*Math.PI,y=.52+Zt(g*5)*.4;i.globalAlpha=.42,i.beginPath(),i.arc(s(Math.cos(_)*y*.86),r(-.1-Math.sin(_)*y),o*.009,0,7),i.fill()}i.globalAlpha=1}let M={round:[.125,.185],soft:[.13,.15],sharp:[.145,.14],sleepy:[.135,.17],big:[.16,.235],lash:[.13,.185]}[t.eyes]??[.125,.185];for(let g of[-1,1]){let _=s(g*m),y=r(x),A=M[0]*o,E=M[1]*o;if(n==="blink"||n==="happy"){i.strokeStyle=p?c(d):"#1a1016",i.lineWidth=o*.042,i.beginPath(),n==="happy"?i.arc(_,y+E*.5,A*1.05,Math.PI*1.12,Math.PI*1.88):(i.moveTo(_-A,y),i.quadraticCurveTo(_,y+E*.4,_+A,y)),i.stroke();continue}if(p){i.fillStyle=c(d),i.shadowColor=c(d),i.shadowBlur=o*.09,i.beginPath(),i.roundRect(_-A,y-E*.8,A*2,E*1.6,A*.5),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.85)",i.fillRect(_-A*.55,y-E*.5,A*.45,E*.35);continue}i.save(),i.beginPath(),t.eyes==="sharp"||n==="fierce"?(i.moveTo(_-g*A*1.05,y-E*.15),i.quadraticCurveTo(_,y-E*1.35,_+g*A*1.25,y-E*.85),i.quadraticCurveTo(_+g*A*.9,y+E,_-g*A*.1,y+E),i.quadraticCurveTo(_-g*A*.9,y+E*.8,_-g*A*1.05,y-E*.15)):i.ellipse(_,y,A,E,0,0,7),i.clip(),i.fillStyle="#fbf8f4",i.fillRect(_-A*1.5,y-E*1.5,A*3,E*3);let C=_-g*A*.12,v=A*.86,b=Math.min(E*.92,v*1.35),w=i.createLinearGradient(0,y-b,0,y+b);if(w.addColorStop(0,c(d.clone().multiplyScalar(.28))),w.addColorStop(.55,c(d)),w.addColorStop(1,c(d.clone().lerp(new Te(16777215),.45))),i.fillStyle=w,i.beginPath(),i.ellipse(C,y,v,b,0,0,7),i.fill(),i.strokeStyle="#150c14",i.lineWidth=o*.016,i.stroke(),i.fillStyle="#0d070c",i.beginPath(),t.race==="feline"||t.race==="infernal"?i.ellipse(C,y,v*.24,b*.72,0,0,7):i.ellipse(C,y,v*.47,b*.5,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.ellipse(C+v*.32,y-b*.42,v*.27,b*.24,0,0,7),i.fill(),i.beginPath(),i.arc(C-v*.32,y+b*.42,v*.13,0,7),i.fill(),t.eyes==="sleepy"&&(i.fillStyle=c(a.clone().multiplyScalar(.86)),i.fillRect(_-A*1.5,y-E*1.5,A*3,E*1.35)),i.fillStyle="rgba(20,8,20,.2)",i.fillRect(_-A*1.5,y-E*1.5,A*3,E*.85),i.restore(),i.strokeStyle="#1a1016",i.lineWidth=o*(t.eyes==="lash"?.05:.036),i.beginPath(),t.eyes==="sharp"||n==="fierce"?(i.moveTo(_-g*A*1.05,y-E*.15),i.quadraticCurveTo(_,y-E*1.35,_+g*A*1.3,y-E*.88)):t.eyes==="sleepy"?(i.moveTo(_-A*1.08,y-E*.15),i.lineTo(_+A*1.08,y-E*.15)):i.ellipse(_,y,A,E,0,Math.PI*1.08,Math.PI*1.92),i.stroke(),t.eyes==="lash")for(let R of[0,1,2]){let D=-.25-R*.32;i.lineWidth=o*.024,i.beginPath(),i.moveTo(_+g*Math.cos(D)*A,y+Math.sin(D)*E),i.lineTo(_+g*Math.cos(D)*A*1.42,y+Math.sin(D)*E*1.32),i.stroke()}}if(!p)for(let g of[-1,1]){let _=r(x+M[1]+.12),y=n==="fierce"||t.brows==="angry"?.13:t.brows==="worried"?-.1:0,A=n==="happy"?-.05*o:0;i.strokeStyle=t.hair==="bald"&&t.beard==="none"?"#3a2118":c(new Te(h).multiplyScalar(.8)),i.lineWidth=o*(t.brows==="thick"?.088:.056);let E=(C,v)=>{i.beginPath();let b=w=>[s(g*(.22+w*.3)),_+A+(.5-w)*y*o*1.3-Math.sin(w*Math.PI)*o*.045];for(let w=C;w<=v+.001;w+=.1){let[R,D]=b(w);w===C?i.moveTo(R,D):i.lineTo(R,D)}i.stroke()};t.brows==="slit"&&g>0?(E(0,.5),E(.8,1)):E(0,1)}let u=r(-.36),f=l.l<.35?"#2a0f0d":"#6e2323";if(i.strokeStyle=f,i.lineWidth=o*.034,p){i.fillStyle=c(d);for(let g=-3;g<=3;g++)i.fillRect(s(g*.065)-o*.02,u-o*(n==="happy"?.05-Math.abs(g)*.008:.02),o*.04,o*(n==="happy"?.1:.04))}else if(n==="happy"||t.mouth==="grin"){let g=o*.21;i.fillStyle="#5a1620",i.beginPath(),i.moveTo(e/2-g,u-o*.035),i.quadraticCurveTo(e/2,u+o*.02,e/2+g,u-o*.035),i.quadraticCurveTo(e/2+g*.7,u+o*.2,e/2,u+o*.2),i.quadraticCurveTo(e/2-g*.7,u+o*.2,e/2-g,u-o*.035),i.fill(),i.save(),i.clip(),i.fillStyle="#fff",i.fillRect(e/2-g,u-o*.06,g*2,o*.085),i.fillStyle="#e8606f",i.beginPath(),i.ellipse(e/2,u+o*.21,g*.6,o*.08,0,0,7),i.fill(),i.restore()}else if(n==="fierce"){i.fillStyle="#fff",i.strokeStyle=f,i.beginPath(),i.roundRect(e/2-o*.15,u-o*.035,o*.3,o*.09,o*.035),i.fill(),i.stroke(),i.lineWidth=o*.012;for(let g=-2;g<=2;g++)i.beginPath(),i.moveTo(e/2+g*o*.055,u-o*.035),i.lineTo(e/2+g*o*.055,u+o*.055),i.stroke()}else i.beginPath(),t.mouth==="smile"?(i.moveTo(s(-.14),u-o*.02),i.quadraticCurveTo(e/2,u+o*.11,s(.14),u-o*.02)):t.mouth==="smirk"?(i.moveTo(s(-.1),u+o*.03),i.quadraticCurveTo(s(.06),u+o*.06,s(.18),u-o*.05)):t.mouth==="cat"?(i.moveTo(s(-.15),u-o*.01),i.quadraticCurveTo(s(-.075),u+o*.085,e/2,u),i.quadraticCurveTo(s(.075),u+o*.085,s(.15),u-o*.01)):(i.moveTo(s(-.12),u+o*.01),i.lineTo(s(.12),u+o*.01)),i.stroke()}function h0(i,e,t){let n=X(),s=Fu(i),r=A1(i);n.add(Ae(r,s));let o=[],a="normal",l=768,c=Vt(l,l,_=>R1(_,l,i,a)),h=$c(r,(_,y,A)=>A>.12,()=>1.006),p=h.attributes.uv,d=h.attributes.position;for(let _=0;_<p.count;_++)p.setXY(_,d.getX(_)/Qt/2+.5,d.getY(_)/Qt/2+.5);let m=new kt({map:c.tex,transparent:!0,roughness:.32,polygonOffset:!0,polygonOffsetFactor:-2});i.race==="robot"&&(m.emissive.set(16777215),m.emissiveMap=c.tex,m.emissiveIntensity=.75);let x=Ae(h,m,0,0,0,!1);x.receiveShadow=!0,n.add(x),i.race==="feline"?n.add(Ie(.026,3809320,0,-.045,.262,1.2,.8,.7)):i.race!=="robot"&&n.add(Ie(.034,s,0,-.035,.256,i.race==="orc"?1.5:1.05,.82,.95));let M=Qt*(Zc[i.head]??Zc.round)[0];if(i.race==="elf"||i.race==="infernal"||i.race==="orc")for(let _ of[-1,1]){let y=i.race==="elf"?.25:.16,A=rn(.055,y,s,0,y/2,0,14);A.scale.z=.42;let E=X(A);E.position.set(_*M*.93,-.005,-.01),E.rotation.set(-.25,0,-_*(i.race==="elf"?1.05:1.2)),n.add(E)}else if(i.race==="robot")for(let _ of[-1,1]){let y=et(.062,.062,.05,fn(5857930),_*M,0,0);y.rotation.z=Math.PI/2;let A=et(.03,.03,.056,K(new Te(ki(Yc,i.eyeColor)).getHex(),{glow:2}),_*M*1.02,0,0);A.rotation.z=Math.PI/2,n.add(y,A)}else if(i.race!=="feline")for(let _ of[-1,1]){let y=K(new Te(ki(Ta,i.skin)).lerp(new Te(13650490),.35).getHex());n.add(Ie(.056,s,_*M*.99,-.012,-.005,.5,1.05,.82),Ie(.034,y,_*M*1.045,-.012,.012,.35,.95,.7))}let u=!!e&&!["acc_headphones","acc_crown","hat_data"].includes(e);if(i.race==="feline"&&!u){let _=new kt({color:ki(Jr,i.hairColor),roughness:.8});for(let y of[-1,1]){let A=X(rn(.085,.17,_,0,.085,0,4),rn(.05,.11,16752560,0,.065,.024,4));A.position.set(y*.15,.24,.02),A.rotation.set(.1,0,-y*.35),n.add(A)}}if(i.race==="feline")for(let _ of[-1,1])for(let y of[-1,0,1])n.add(Et([[_*.11,-.075+y*.012,.235],[_*.3,-.07+y*.045,.2]],.0028,16052714));if(i.race==="orc")for(let _ of[-1,1]){let y=rn(.02,.075,16774880,_*.06,-.092,.246,10);y.rotation.z=-_*.12,n.add(y)}if(i.race==="infernal")for(let _ of[-1,1])n.add(xn([Qe(_*.13,.2,.09),Qe(_*.2,.33,.07),Qe(_*.25,.42,-.02),Qe(_*.2,.5,-.09)],.045,hi(2758182),.1));i.race==="robot"&&!u&&n.add(et(.008,.008,.13,fn(5857930),.09,.31,0),Ie(.026,K(16733296,{glow:2.4}),.09,.385,0)),C1(n,r,i,u,o),P1(n,r,i);let f=e?I1(e):null;f&&n.add(f);let g=t?D1(t):null;return g&&n.add(g),{obj:n,sway:o,face:_=>{_!==a&&(a=_,c.redraw())}}}function xn(i,e,t,n=0,s=.04,r=!1){let o=new ds(i),a=14,l=10,c=new Xs(o,a,e,l,!1),h=c.attributes.position,p=Qe();for(let d=0;d<=a;d++){o.getPointAt(d/a,p);let m=d/a,x=r?Math.max(s,1-m*.97):Math.max(s,Math.sin(Math.min(1,m*1.5+.35)*Math.PI/2)*Math.pow(1-m,.62)*1.12);for(let M=0;M<=l;M++){let u=d*(l+1)+M;h.setXYZ(u,p.x+(h.getX(u)-p.x)*x,p.y+(h.getY(u)-p.y)*x*(1-n),p.z+(h.getZ(u)-p.z)*x)}}return c.computeVertexNormals(),Ae(c,t)}function C1(i,e,t,n,s){if(t.hair==="bald")return;let r=new Te(ki(Jr,t.hairColor)),o=(f=0,g=!0)=>{let _=r.clone().offsetHSL(0,0,f);return new Bn({color:_,roughness:.5,sheen:.6,sheenRoughness:.35,sheenColor:_.clone().lerp(new Te(16777215),.55),bumpMap:tr("hair",g?1.5:3,1,g?Math.PI/2:0),bumpScale:1.2})},a=[o(),o(.025),o(-.02)],l=o(-.01,!1),c=t.hair,h=(f,g)=>.52-Math.max(0,-g)*.95-Math.abs(f)*.12+(g<.35&&Math.abs(f)>.8?-.25:0),p=c==="buzz"||c==="mohawk"||c==="undercut";if((f=>{let g=Ae($c(e,(_,y,A)=>y>h(_,A)-.2,(_,y,A)=>Tn.lerp(.93,f+(p?0:.03*Math.max(0,y)),Tn.smoothstep(y,h(_,A)-.16,h(_,A)+.05))),l);i.add(g)})(p?1.022:1.055),c==="buzz")return;let m=(f,g,_=1.02)=>Qe(Math.sin(f)*Math.cos(g),Math.sin(g),Math.cos(f)*Math.cos(g)).multiplyScalar(Qt*_),x=(f,g)=>{n&&g>.07||i.add(f)},M=(f,g,_,y,A,E,C=1.12)=>{let v=m(f,g,1);x(xn([v,m(f+_*.35,g+y*.35,C+.05),m(f+_*.7,g+y*.7,C+.03),m(f+_,g+y,C-.03)],A,a[E%3],.3),v.y)},u=(f,g,_,y,A,E=1.15,C=!1)=>{let v=m(f,g,1.02),b=Qe(Math.sin(f),0,Math.cos(f)),w=xn([Qe(),m(f,g-.55,1.12).sub(v),b.clone().multiplyScalar(Qt*E).setY((_+.05)*.55).sub(Qe(v.x,v.y*.5,v.z)),b.clone().multiplyScalar(Qt*(E-.08)).setY(_).sub(v)],y,a[A%3],0,c==="dreads"?.5:.34),R=X(w);R.position.copy(v),i.add(R),C&&s.push(R)};if(c==="messy"){for(let f=0;f<15;f++)M(-1.1+f*.16,1.15-f%3*.14,.34+Zt(f)*.3,-.52-Zt(f+4)*.3,.062,f,1.15);for(let f=0;f<16;f++)M(1.4+f*.22,1.05-f%4*.16,.4-Zt(f)*.6,-.75-Zt(f*3)*.3,.068,f,1.13);for(let f=0;f<6;f++){let g=f*1.1;x(xn([m(g,1.2),m(g+.3,1.3,1.25),m(g+.8,1.15,1.42+Zt(f)*.12)],.05,a[f%3]),.3)}}if(c==="side"||c==="undercut"){for(let f=0;f<13;f++)M(-.95+f*.05,.62+f*.05,1.5-f*.02,.26-f*.045,.07,f,1.2+Math.sin(f/12*3.1)*.08);for(let f=0;f<9;f++)M(-1.2-f*.22,1,.3,-.5-(c==="side"?.35:0),.07,f,1.14);if(c==="side")for(let f=0;f<7;f++)M(1.1+f*.26,.8,.12,-.85,.068,f,1.12)}if(c==="spiky")for(let f=0;f<34;f++){let g=f*2.4,_=1.5-Math.sqrt(f/34)*1.25;if(Math.cos(g)>.3&&_<.62)continue;let y=m(g,_,.98);x(xn([y,m(g,_+.07,1.3),m(g+.06,_+.17,1.58+Zt(f)*.14)],.066,a[f%3],0,.01),y.y)}if(c==="mohawk")for(let f=0;f<11;f++){let g=-.62+f*.27,_=Qe(0,Math.cos(g),-Math.sin(g));x(xn([_.clone().multiplyScalar(Qt*.98),_.clone().multiplyScalar(Qt*1.4).add(Qe(Zt(f)*.02,.02,-.02)),_.clone().multiplyScalar(Qt*(1.78-Math.abs(f-4)*.035)).add(Qe(0,.01,-.06))],.066,a[f%3],0,.02),.3)}if(c==="curly"||c==="afro"){let f=c==="afro",g=f?150:95,_=f?1.42:1.1,y=new is(new In(f?.072:.058,14,10),new Bn({color:r,roughness:.62,sheen:.7,sheenColor:r.clone().lerp(new Te(16777215),.4),bumpMap:tr("leather",1,1),bumpScale:2}),g),A=new Mt,E=0;for(let C=0;C<g*1.6&&E<g;C++){let v=1-(C+.5)/(g*1.6)*1.75,b=Math.sqrt(Math.max(0,1-v*v)),w=C*2.39996,R=Math.cos(w)*b,D=Math.sin(w)*b;if(v<h(R,D)+(f?.02:.05)||n&&v>.25)continue;let N=_+Zt(C)*.1;A.makeTranslation(R*Qt*N,(v*N+(f?.1:0))*Qt,D*Qt*N),y.setMatrixAt(E,A),y.setColorAt(E,new Te().setScalar(.82+Zt(C*3)*.4)),E++}if(y.count=E,y.castShadow=y.receiveShadow=!0,i.add(y),f&&!n){let C=Ae($c(e,(v,b,w)=>b>h(v,w),()=>1.33),a[2]);i.add(C)}}if(c==="dreads")for(let f=0;f<26;f++){let g=.95+f/25*4.4,_=.75-f%3*.2;if(u(g,_,-.24-Zt(f)*.16,.034,f,1.2+f%3*.09,!0),f%5===0){let y=m(g,0,1.24);i.add(et(.026,.026,.03,fn(16763196),y.x,-.13,y.z,12))}}if(c==="bob"){for(let f=0;f<20;f++)u(.98+f/19*4.32,.5,-.215-Math.sin(f/19*3.14)*.03,.074,f,1.13);for(let f=0;f<9;f++)M(-.72+f*.18,1,.05,-.62,.062,f,1.12)}if(c==="long"){for(let f=0;f<19;f++)u(1.02+f/18*4.24,.55,-.5-Math.sin(f/18*3.14)*.12,.078,f,1.2,!0);for(let f=0;f<6;f++)M(-.02,1.15-f*.02,.35+f*.16,-.6-f*.04,.062,f,1.13),M(-.02,1.15-f*.02,-.35-f*.16,-.6-f*.04,.062,f+1,1.13)}if(["ponytail","bun","buns","braids"].includes(c)){for(let f=0;f<13;f++){let g=(f-6)/6;i.add(xn([m(g*1.15,.56-Math.abs(g)*.2,1),m(g*1,.95,1.1),m(g*.8,1.35,1.1),m(Math.PI+g*-.7,1.05,1.08),m(Math.PI-g*.3,.5,1.02)],.052,a[f%3],.3,.35))}for(let f of[-1,1])i.add(xn([m(f*.95,.42),m(f*1.08,.05,1.12),m(f*1.08,-.35,1.1)],.034,a[1]))}if(c==="ponytail"){let f=X(ot(.05,.022,K(Z.green,{rough:.4})));f.position.set(0,.15,-.265);for(let g=0;g<7;g++)f.add(xn([Qe((g-3)*.008,0,0),Qe((g-3)*.024,.06,-.15),Qe((g-3)*.034,-.16,-.23),Qe((g-3)*.02,-.46-Zt(g)*.06,-.13)],.052,a[g%3],0,.02));i.add(f),s.push(f)}if(c==="bun"&&!n){let f=X(Ie(.125,a[0]),ot(.095,.03,a[1],0,0,.02),ot(.075,.018,K(Z.pink),0,-.095,.02));f.children[2].rotation.x=Math.PI/2,f.position.set(0,.34,-.12),f.rotation.x=-.4,i.add(f)}if(c==="buns"&&!n)for(let f of[-1,1]){let g=X(Ie(.092,a[0]),ot(.066,.024,a[1],0,0,.012),ot(.055,.014,K(Z.pink),0,-.07,0));g.children[2].rotation.x=Math.PI/2,g.position.set(f*.185,.265,-.05),g.rotation.z=-f*.6,i.add(g)}if(c==="braids")for(let f of[-1,1]){let g=X();g.position.set(f*.245,-.09,-.04);for(let _=0;_<8;_++){let y=Ie(.052-_*.0024,a[_%3],(_%2?1:-1)*.012,-_*.056,.012*_,1.12,.8,.95);y.rotation.z=(_%2?1:-1)*.5,g.add(y)}g.add(ot(.032,.012,K(Z.gold),0,-.43,.09),rn(.036,.08,a[0],0,-.48,.095)),g.children[8].rotation.x=Math.PI/2,g.children[9].rotation.x=Math.PI,i.add(g),s.push(g)}}function P1(i,e,t){if(t.beard==="none"||t.beard==="stubble")return;let n=new Te(ki(Jr,t.hairColor)),s=new Bn({color:n,roughness:.62,sheen:.5,sheenColor:n.clone().lerp(new Te(16777215),.5),bumpMap:tr("hair",4,1),bumpScale:1.8}),r=()=>{for(let a of[-1,1])i.add(xn([Qe(a*.006,-.066,.266),Qe(a*.055,-.064,.262),Qe(a*.105,-.088,.232),Qe(a*.135,-.074,.215)],.026,s))};t.beard==="mustache"&&r(),t.beard==="goatee"&&(r(),i.add(xn([Qe(0,-.155,.225),Qe(0,-.215,.215),Qe(0,-.3,.2)],.05,s)));let o=a=>-.2-Math.max(0,.5-Math.abs(a))*.62+Math.max(0,Math.abs(a)-.62)*.75;if((t.beard==="full"||t.beard==="long")&&(i.add(Ae($c(e,(a,l,c)=>c>-.4&&l<o(a)+.2,(a,l,c)=>Tn.lerp(.93,1.05+Math.max(0,-l-.3)*.09,Tn.smoothstep(-l,-o(a)-.14,-o(a)+.05)*Tn.smoothstep(c,-.36,-.12))),s)),r(),t.beard==="long"))for(let a=0;a<11;a++){let l=(a-5)/5;i.add(xn([Qe(l*.16,-.17,.2-Math.abs(l)*.09),Qe(l*.15,-.28,.235-Math.abs(l)*.07),Qe(l*.07,-.52+Math.abs(l)*.12,.2)],.052,s,0,.02))}}function I1(i){if(i==="acc_headphones"){let e=K(1711411,{rough:.35}),t=K(Z.cyan,{glow:2.4}),n=X(ot(.325,.03,e,0,.02,-.01,Math.PI));for(let s of[-1,1]){let r=et(.115,.115,.08,e,s*.31,0,0);r.rotation.z=Math.PI/2;let o=et(.1,.1,.05,hi(987424),s*.27,0,0);o.rotation.z=Math.PI/2;let a=ot(.075,.011,t,s*.355,0,0);a.rotation.y=Math.PI/2,n.add(r,o,a)}return n}if(i==="acc_cap"||i==="acc_beanie"){let e=i==="acc_cap"?Z.red:3108784,t=gn(e,i==="acc_cap"?"denim":"knit"),n=Ae(new In(.312,36,18,0,6.29,0,1.4),t,0,.055,-.015);if(i==="acc_beanie"){n.scale.y=1.12;let r=ot(.292,.042,t,0,.1,-.015);return r.rotation.x=Math.PI/2,X(n,r,Ie(.062,gn(16052714),0,.42,-.015))}let s=et(.21,.22,.022,t,0,.115,.27);return s.scale.z=.9,s.rotation.x=.12,X(n,s,Ie(.02,t,0,.368,-.015),k(.1,.07,.01,16774108,0,.2,.278,.01))}if(i==="acc_crown"){let e=fn(Z.gold,.2),t=Ae(new cn(.225,.21,.09,40,1,!0),e,0,.3,-.03);t.material.side=Ht;let n=X(t);for(let s=0;s<6;s++){let r=s/6*6.283;n.add(rn(.045,.13,e,Math.sin(r)*.215,.39,Math.cos(r)*.215-.03,8),Ie(.024,K([Z.red,Z.cyan,Z.green][s%3],{glow:1.2,rough:.1}),Math.sin(r)*.215,.465,Math.cos(r)*.215-.03))}return n.rotation.x=-.1,n}if(i==="hat_frontend"){let e=gn(4860559),t=K(Z.gold,{metal:.8,rough:.3}),n=Ae(new Ni([[.2,.02],[.32,0],[.48,-.035],[.49,-.025],[.33,.02],[.2,.045]].map(([a,l])=>new Q(a,l)),48),e,0,.14,-.01),s=X(n,xn([Qe(0,.12,-.01),Qe(0,.3,-.02),Qe(.02,.48,-.06),Qe(.1,.62,-.13),Qe(.22,.6,-.15)],.275,e,0,.04,!0)),r=ot(.268,.024,t,0,.19,-.012);r.rotation.x=Math.PI/2;let o=Ae(new Ui(.045),K(5233919,{glow:2}),0,.2,.27);return s.add(r,o),[[.13,.27,.165],[-.11,.36,.09],[.05,.44,.055]].forEach(([a,l,c],h)=>s.add(Ae(new Ui(.017+h*.003),K(Z.gold,{glow:1.4}),a,l,c))),s}if(i==="hat_backend"){let e=fn(11186892,.3),t=fn(Z.gold,.25),n=Ae(new In(.315,40,20,0,6.29,0,1.5),e,0,.03,-.015),s=X(n,k(.05,.05,.6,t,0,.335,-.02,.02)),r=ot(.313,.022,t,0,.055,-.015);r.rotation.x=Math.PI/2,s.add(r,k(.055,.17,.03,t,0,-.01,.3,.012));for(let o of[-1,1]){let a=k(.032,.24,.2,e,o*.283,-.075,.05,.014);a.rotation.set(0,-o*.3,-o*.1),s.add(a)}for(let o=0;o<7;o++){let a=-.55+o*.3;s.add(xn([Qe(0,Math.cos(a)*.33,-Math.sin(a)*.33),Qe(0,Math.cos(a)*.46,-Math.sin(a)*.46-.03),Qe(0,Math.cos(a)*.5,-Math.sin(a)*.52-.13)],.055,gn(14233674),0,.03))}return s}if(i==="hat_devops"){let e=fn(16051416,.3),t=fn(Z.gold,.2),n=X(Ae(new In(.315,40,20,0,6.29,0,1.42),e,0,.04,-.015)),s=ot(.312,.026,t,0,.09,-.015);s.rotation.x=Math.PI/2,n.add(s,Ae(new Ui(.05),K(5233919,{glow:1.6}),0,.14,.31));for(let r of[-1,1])for(let o=0;o<4;o++){let a=xn([Qe(r*.29,.1-o*.02,-.02),Qe(r*(.4+o*.012),.24-o*.05,-.1),Qe(r*(.44+o*.02),.46-o*.1,-.2)],.045,e,0,.05);n.add(a)}return n}if(i==="hat_security"){let e=gn(2239552);e.side=Ht;let t=.345,n=1.02,s=Ae(new In(t,44,30,0,6.2832,n,Math.PI-n),e);s.rotation.x=Math.PI/2;let r=ot(t*Math.sin(n),.026,e,0,0,t*Math.cos(n)),o=ot(t*Math.sin(n)-.018,.007,K(Z.green,{glow:1.6}),0,0,t*Math.cos(n)+.02),a=X(s,r,o);a.scale.set(.98,1.1,1),a.position.set(0,.025,-.015),a.rotation.x=-.06;let l=Ae(new cn(.2,.31,.17,40,1,!0),e,0,-.32,-.02);return X(a,xn([Qe(0,.2,-.2),Qe(0,.24,-.34),Qe(0,.08,-.46)],.15,e,0,.04,!0),l)}if(i==="hat_data"){let e=fn(Z.gold,.2),t=ot(.283,.014,e,0,.13,-.01);t.rotation.x=Math.PI/2-.08;let n=X(t,Ae(new Ui(.052),K(5233919,{glow:2.4}),0,.17,.285));for(let s of[-1,1])n.add(xn([Qe(s*.03,.15,.285),Qe(s*.1,.2,.265),Qe(s*.15,.27,.22)],.016,e),Ie(.016,K(5233919,{glow:2}),s*.28,.02,.06),Et([[s*.283,.13,.02],[s*.285,.03,.06]],.004,e));return n}if(i==="hat_mobile"){let e=gn(4160053),t=hi(6962210),n=new In(.31,40,20,0,6.2832,0,1.5),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=Math.max(0,s.getY(c)/.31),p=s.getZ(c);s.setX(c,s.getX(c)*(1-h*h*.55)),s.setZ(c,p*(1+h*.35)-h*.06),s.setY(c,s.getY(c)*(.92-p*.5))}n.computeVertexNormals();let r=new Ni([[.29,.03],[.36,0],[.43,.055],[.45,.13],[.435,.13],[.41,.07],[.36,.025],[.3,.05]].map(([c,h])=>new Q(c,h)),48),o=r.attributes.position;for(let c=0;c<o.count;c++){let h=o.getZ(c);h>0&&(o.setZ(c,h*1.35),o.setY(c,o.getY(c)*(1-h*1.9)))}r.computeVertexNormals();let a=ot(.302,.02,t,0,.12,-.005);a.rotation.x=Math.PI/2;let l=X(Ae(n,e,0,.09,-.005),Ae(r,e,0,.075,-.005),a,xn([Qe(.28,.14,.04),Qe(.36,.32,-.06),Qe(.36,.46,-.26),Qe(.31,.47,-.42)],.05,K(Z.red,{rough:.7}),.4,.02));return l.rotation.x=-.06,l}if(i==="hat_qa"){let e=hi(11106623),t=hi(4860443),n=X(Ae(new Ni([[0,.34],[.12,.35],[.23,.3],[.285,.14],[.3,.1],[.46,.055],[.47,.07],[.31,.125]].map(([r,o])=>new Q(r,o)),48),e,0,0,-.01));n.children[0].material.side=Ht;let s=ot(.29,.028,t,0,.145,-.01);s.rotation.x=Math.PI/2,n.add(s);for(let r of[-1,1]){let o=et(.066,.075,.06,fn(14070362),r*.085,.19,.29,24);o.rotation.x=Math.PI/2-.2;let a=et(.052,.052,.064,K(16751164,{glow:.8,rough:.08}),r*.085,.192,.293,24);a.rotation.x=Math.PI/2-.2,n.add(o,a)}return n}if(i==="hat_indie"){let e=gn(11547256),t=X(Ie(.3,e,.045,.2,-.03,1.16,.46,1.1)),n=ot(.275,.028,gn(8003413),0,.125,-.01);return n.rotation.x=Math.PI/2,t.add(n,Ie(.022,e,.045,.345,-.03),xn([Qe(-.22,.2,.1),Qe(-.32,.38,0),Qe(-.24,.52,-.2)],.055,K(5233919,{rough:.7}),0,.02)),t}return null}function D1(i){if(i==="acc_glasses"){let e=K(1382186,{rough:.2}),t=new Bn({color:12571903,transparent:!0,opacity:.16,roughness:.02}),n=X(k(.05,.014,.014,e,0,.03,.285,.005));for(let s of[-1,1]){let r=Ae(new yi(.076,28),t,s*.1,.015,.277,!1);n.add(ot(.08,.0125,e,s*.1,.015,.275),r,k(.012,.014,.26,e,s*.262,.035,.13,.005),k(.09,.013,.013,e,s*.22,.035,.262,.005))}return n}if(i==="acc_shades"){let e=K(723988,{rough:.12}),t=X(k(.5,.032,.03,e,0,.075,.272,.002));for(let n of[-1,1]){t.add(k(.17,.045,.03,e,n*.115,.04,.274,.002),k(.125,.045,.03,e,n*.115,-.003,.274,.002),k(.08,.034,.03,e,n*.115,-.04,.274,.002),k(.014,.03,.27,e,n*.262,.075,.135,.002));for(let s of[0,1])t.add(k(.026,.026,.004,K(16777215,{glow:.6}),n*.115-.045+s*.03,.045-s*.03,.291,.001))}return t}if(i==="acc_vr"){let e=K(15133439,{rough:.25}),t=ot(.288,.024,hi(1711411),0,.035,-.01);return t.rotation.x=Math.PI/2,X(k(.46,.2,.15,e,0,.035,.26,.06),k(.4,.13,.02,K(724248,{rough:.08}),0,.035,.337,.03),k(.3,.012,.01,K(Z.cyan,{glow:3}),0,.035,.349,.005),t)}if(i==="acc_patch"){let e=hi(1315356),t=Ie(.082,e,.098,.015,.236,1,1.12,.45),n=ot(.277,.009,e,0,.06,0);return n.rotation.set(Math.PI/2,.24,0),X(t,n)}if(i==="acc_mask"){let e=gn(1712176),t=Ae(new In(.276,40,20,.35,Math.PI-.7,1.68,.85),e);return t.material.side=Ht,X(t,Et([[-.12,-.12,.245],[0,-.13,.268],[.12,-.12,.245]],.006,K(Z.green,{glow:1.6})))}return null}function u0(i){if(i==="back_pack"){let e=gn(3112838,"denim"),t=hi(6962210),n=X(k(.34,.4,.17,e,0,.27,-.26,.07),k(.26,.17,.07,e,0,.17,-.36,.03),k(.3,.12,.19,e,0,.44,-.255,.055),k(.035,.09,.02,t,0,.375,-.352,.006));for(let s of[-1,1])n.add(Et([[s*.12,.46,-.17],[s*.14,.545,-.02],[s*.145,.4,.16],[s*.15,.12,.06],[s*.13,.1,-.18]],.021,t,!1,.5));return{obj:n}}if(i==="back_jet"){let e=fn(14081006,.25),t=K(Z.red,{rough:.35}),n=X(k(.16,.26,.09,2830416,0,.3,-.24,.03));for(let s of[-1,1])n.add(et(.075,.075,.3,e,s*.125,.3,-.28),Ie(.075,t,s*.125,.45,-.28,1,1.4,1),et(.05,.075,.07,2830416,s*.125,.12,-.28),rn(.045,.16,K(5233919,{glow:3}),s*.125,.02,-.28));for(let s of[5,9])n.children[s-1]&&(n.children[s-1].rotation.x=0);return n.children.filter((s,r)=>r&&(r-1)%4===3).forEach(s=>{s.rotation.x=Math.PI}),{obj:n}}if(i==="back_wings"){let e=new Bn({color:16250111,roughness:.6,sheen:1,sheenColor:new Te(13220095)}),t=[-1,1].map(n=>{let s=X();for(let r=0;r<8;r++){let o=.95-r*.27,a=.62-r*.045;s.add(xn([Qe(),Qe(n*Math.cos(o)*a*.5,Math.sin(o)*a*.5+.07,-.05),Qe(n*Math.cos(o-.3)*a,Math.sin(o-.3)*a,-.09)],.062,e,0,.06))}return s.position.set(n*.07,.38,-.2),s});return{obj:X(...t),flap:t}}if(i==="back_cape"){let e=gn(11740735);e.side=Ht;let t=new cn(.21,.42,.9,32,10,!0,Math.PI*.6,Math.PI*.8),n=t.attributes.position;for(let o=0;o<n.count;o++){let a=Math.atan2(n.getX(o),n.getZ(o)),l=.45-n.getY(o),c=1+Math.sin(a*9)*.05*l;n.setX(o,n.getX(o)*c),n.setZ(o,n.getZ(o)*c)}t.computeVertexNormals(),t.translate(0,-.45,0);let s=Ae(t,e,0,.52,0),r=ot(.17,.02,fn(Z.gold),0,.51,0);return r.rotation.x=Math.PI/2,{obj:X(s,r),cape:s}}return null}var Ou={outfit_tshirt:{top:15330552,pants:3891112,bare:!0,tee:"</>",denim:!0},outfit_hoodie:{top:3752058,pants:3891112,hood:!0,denim:!0},outfit_hoodie_python:{top:3108784,pants:2501453,hood:!0,print:16766011,denim:!0},outfit_flannel:{top:12071487,pants:2896727,plaid:2757664,denim:!0,shoes:8014378},outfit_cape:{top:1908790,pants:1908790,print:Z.gold,trim:Z.gold,belt:Z.gold,shoes:11740735},outfit_pajama:{top:9418736,pants:9418736,plaid:16054271,shoes:16752576},outfit_suit:{top:2304063,pants:2304063,lapel:16054015,shoes:1380890},outfit_astro:{top:15659515,pants:15659515,suit:!0,trim:16747068,gloves:16747068,belt:9410744,shoes:9410744},set_frontend:{top:5911981,pants:3481707,robe:4860559,trim:Z.gold,belt:9067051,shoes:3810128},set_backend:{top:8201008,pants:3356237,plate:11186892,pads:11186892,belt:5911841,trim:Z.gold,gloves:4862502,shoes:3882840},set_devops:{top:15787204,pants:4935534,plate:16051416,pads:16763196,tabard:3108816,belt:9067051,trim:Z.gold,gloves:14212332,shoes:13225696},set_security:{top:1844275,pants:1448744,belt:3811872,trim:Z.green,gloves:987933,shoes:1053727},set_data:{top:2051978,pants:1454172,robe:1654895,trim:5233919,belt:16763196,shoes:1057856},set_mobile:{top:4160053,pants:7031340,tabard:3235626,belt:5911841,trim:14070362,gloves:6962210,shoes:5911841},set_qa:{top:13214570,pants:5982773,belt:3875862,trim:16751164,pads:9067051,gloves:4860443,shoes:4860443},set_indie:{top:11547256,pants:2827088,lapel:16770033,belt:16763196,trim:5233919,shoes:16052714}};function f0(i,e,t){let n=i.weight-.4,s=i.muscle-.3,r=Uu(e),o=.172*(1+s*.42+n*.3),a=.2*(1+s*.3+n*.35),l=.208*(1-s*.16+n*.72),c=.2*(1+n*.55),h=X(),p=[[0,-.07],[c*.8,-.07],[c,-.015],[l,.12],[a,.3],[o,.44],[.095,.53],[0,.55]].map(([C,v])=>new Q(C,v)),d=.8+n*.24,m=Math.max(0,n)*.2,x=C=>m*Math.exp(-(((C-.11)/.14)**2)),M=(C,v=0,b=d)=>{let w=C.attributes.position;for(let R=0;R<w.count;R++){let D=w.getZ(R),N=Math.hypot(w.getX(R),D);D>0&&w.setZ(R,D+x(w.getY(R)+v)*(D/(N||1))/b)}return C.computeVertexNormals(),C},u=(C=p)=>M(new Ni(new Vs(C).getPoints(36).map(v=>new Q(Math.max(0,v.x),v.y)),44)),f=Ae(u(),r);f.scale.z=d,h.add(f);let g=C=>(C<.12?Tn.lerp(c,l,(C+.015)/.135):C<.3?Tn.lerp(l,a,(C-.12)/.18):Tn.lerp(a,o,(C-.3)/.14))*d+x(C),_=C=>(g(C)-x(C))/d,y=(C,v,b,w=1)=>{let R=ot(_(C)*w,v,b);return R.geometry.rotateX(Math.PI/2),M(R.geometry,C),R.position.y=C,R.scale.z=d,R},A=e.trim?t>=1?K(e.trim,{metal:.7,rough:.25,glow:t===2?.7:.15}):K(e.trim,{rough:.5}):void 0;if(e.tee||e.print){let C=Vt(256,160,(b,w,R)=>{b.clearRect(0,0,w,R),b.textAlign="center",e.tee?(b.fillStyle="#12a866",b.font="bold 96px monospace",b.fillText(e.tee,w/2,112)):(b.fillStyle=`#${e.print.toString(16).padStart(6,"0")}`,b.beginPath(),b.roundRect(w/2-50,22,100,116,30),b.fill(),b.fillStyle="rgba(0,0,0,.45)",b.font="bold 60px monospace",b.fillText("{}",w/2,100))}).tex,v=Ae(M(new cn(_(.305)*1.025,_(.135)*1.025,.17,28,6,!0,-.6,1.2),.22),new kt({map:C,transparent:!0,roughness:.9}),0,.22,0,!1);v.scale.z=d,h.add(v)}if(e.plaid!==void 0){h.add(Et([[0,.47,g(.47)*.92],[0,.3,g(.3)+.002],[0,0,g(0)+.002]],.012,r,!1,.5));for(let C of[.08,.18,.28,.38])h.add(Ie(.012,16052714,0,C,g(C)+.012,1,1,.5))}if(e.hood){let C=ot(.138,.06,r,0,.525,-.04);C.rotation.x=1.25,h.add(C,Ie(.14,r,0,.45,-.17*(1+n*.4),1.1,1,.55),k(.24,.12,.03,r,0,.06,g(.06)-.006,.025));for(let v of[-1,1])h.add(Et([[v*.05,.48,.13],[v*.057,.36,g(.36)+.006],[v*.054,.29,g(.29)+.008]],.008,16052714,!1,.5),et(.011,.011,.03,fn(13225696),v*.054,.275,g(.28)+.009))}if(e.plate){let C=fn(e.plate,t===2?.18:.3),v=[[l*.98,.1],[l*1.06,.13],[a*1.1,.3],[o*1.07,.44],[.13,.5]].map(([w,R])=>new Q(w,R)),b=Ae(u(v),C);b.scale.z=d*1.03,b.material.side=Ht,h.add(b,Et([[0,.45,g(.45)*.9+.02],[0,.3,g(.3)*1.1+.018],[0,.13,g(.13)*1.08+.01]],.01,A??C,!1,.5));for(let w of[-1,1])for(let R of[.18,.4])h.add(Ie(.013,A??C,w*a*.62,R,g(R)*.9))}if(e.tabard){let C=gn(e.tabard);C.side=Ht;let v=Ae(M(new cn(a*1.12,l*1.1,.33,24,8,!0,-.6,1.2),.205),C,0,.205,.004),b=Ae(M(new cn(l*1.1,c*1.42,.36,24,8,!0,-.62,1.24),-.14),C,0,-.14,.004);if(v.scale.z=b.scale.z=d*1.06,h.add(v,b),A){let w=ot(c*1.42,.011,A,0,0,0,1.24);w.geometry.rotateZ(Math.PI/2-.62),w.geometry.rotateX(Math.PI/2),w.position.set(0,-.318,.004),w.scale.z=d*1.06,h.add(w)}A&&h.add(Ae(new Ui(.05),A,0,.27,g(.27)*1.12+.012))}if(e.lapel){let C=gn(e.lapel);h.add(Ae(new cn(o*1.02,a*1.012,.2,20,1,!0,-.26,.52),C,0,.38,.003),yt(k(.05,.2,.014,e.trim??14233674,0,0,0,.006),0,.33,g(.33)+.004),Ie(.028,e.trim??14233674,0,.455,g(.45)-.012,1.3,.8,.8));for(let v of[-1,1])h.add(Et([[v*.09,.5,.09],[v*.075,.38,g(.38)+.004],[v*.012,.2,g(.2)+.006]],.017,r,!1,.4))}if(e.suit){let C=ot(.17,.035,fn(11186892),0,.5,0);C.rotation.x=Math.PI/2,h.add(C,k(.2,.13,.05,11186892,0,.28,g(.28)+.01,.02)),[Z.red,Z.green,Z.cyan].forEach((v,b)=>h.add(k(.035,.03,.01,K(v,{glow:1.6}),(b-1)*.055,.3,g(.28)+.038,.006)))}if(e.belt&&h.add(y(.035,.024,hi(e.belt),e.tabard?1.12:1.03),k(.085,.065,.025,A??fn(Z.gold),0,.035,g(.035)*(e.tabard?1.12:1.03)+.018,.012),k(.07,.09,.045,hi(e.belt),l*.72,0,g(.03)*.72,.016)),e.pads)for(let C of[-1,1]){let v=fn(e.pads,.3);for(let b=0;b<(t===2?3:2);b++){let w=Ae(new In(.125-b*.012,28,14,0,6.29,0,1.45),v,C*(o+.035+b*.012),.43-b*.05,0);w.rotation.z=-C*(.55+b*.16),h.add(w)}if(t===2){let b=rn(.035,.12,A??v,C*(o+.12),.545,0);b.rotation.z=-C*.7,h.add(b)}}let E;if(e.robe){let C=gn(e.robe);C.side=Ht;let v=.68,b=new cn(l*1.02,c*1.62,v,96,8,!0),w=b.attributes.position;for(let N=0;N<w.count;N++){let B=Math.atan2(w.getX(N),w.getZ(N)),F=(v/2-w.getY(N))/v,z=1+Math.sin(B*11)*.055*F;w.setX(N,w.getX(N)*z),w.setZ(N,w.getZ(N)*z)}b.translate(0,-v/2,0),M(b,.05,.92);let R=Ae(b,C),D=ot(c*1.62,.013,A??C);D.geometry.rotateX(Math.PI/2);{let N=D.geometry.attributes.position;for(let B=0;B<N.count;B++){let F=1+Math.sin(Math.atan2(N.getX(B),N.getZ(B))*11)*.055;N.setX(B,N.getX(B)*F),N.setZ(B,N.getZ(B)*F)}D.geometry.computeVertexNormals()}if(D.position.y=-v+.005,E=X(R,D),E.position.y=.05,E.scale.z=.92,h.add(E),A){let N=ot(.125,.018,A,0,.51,0);N.rotation.x=Math.PI/2,h.add(N,Et([[.02,.5,.1],[.012,.36,g(.36)+.008],[0,.08,g(.08)+.012]],.01,A,!1,.5))}}return{obj:h,body:f,shoulder:o+.03,arm:1+n*.42+s*.6,leg:1+n*.5+s*.22,hipX:.1*(1+n*.35),skirt:E}}function d0(i,e){let t=e===2?2.6:e===1?1.5:.7,n=hi(6962210),s=fn(Z.gold,.22),r=fn(14081006,.18),o=hi(3810326);switch(i){case"frontend":{let a=Ae(new Ui(.085),K(11561983,{glow:t,rough:.1})),l=new Mi;[[0,0],[0,-.2],[.05,-.155],[.085,-.235],[.115,-.22],[.082,-.143],[.145,-.143]].forEach(([p,d],m)=>m?l.lineTo(p,d):l.moveTo(p,d)),l.closePath();let c=Ae(new ps(l,{depth:.03,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),K(16777215,{glow:t*.5}),-.04,1.13,-.015);c.scale.setScalar(.72),a.position.y=1;let h=X(Et([[0,-.62,0],[.012,-.1,0],[-.012,.4,0],[0,.82,0]],.021,n,!1,.5),Et([[0,.8,0],[.11,.9,0],[.1,1.05,0]],.017,s,!1,.5),Et([[0,.8,0],[-.11,.9,0],[-.1,1.05,0]],.017,s,!1,.5),ot(.026,.01,s,0,.1,0),ot(.026,.01,s,0,.7,0),a,c);return h.children[3].rotation.x=h.children[4].rotation.x=Math.PI/2,{right:h,color:11561983,move:"cast",tick:p=>{a.rotation.y=p*1.4,c.position.y=1.29+Math.sin(p*2)*.03}}}case"backend":{let a=new Mi;a.moveTo(-.045,0),a.lineTo(-.045,.66),a.lineTo(0,.78),a.lineTo(.045,.66),a.lineTo(.045,0);let l=Ae(new ps(a,{depth:.008,bevelEnabled:!0,bevelSize:.012,bevelThickness:.014,bevelSegments:1}),r,0,.09,-.004),c=X(l,k(.014,.56,.036,K(16734797,{glow:t}),0,.38,0,.003),k(.26,.045,.06,s,0,.075,0,.02),et(.02,.02,.17,o,0,-.02,0),Ie(.034,s,0,-.12,0)),h=X();[0,1,2].forEach(d=>h.add(et(.21,.21,.045,d===1?s:fn(8201008,.35),0,.02*d,0,40)));let p=et(.17,.17,.05,r,0,.055,0,40);return h.add(p,...[0,1,2].map(d=>et(.085,.085,.022,K(16734797,{glow:t*.5}),0,.09+d*.03,0,28))),h.rotation.set(Math.PI/2,0,0),{right:c,left:X(yt(h,0,.02,.07)),color:16734797,move:"slash"}}case"devops":return{right:X(k(.44,.22,.24,fn(16051416,.25),0,.62,0,.04),k(.05,.25,.27,s,-.15,.62,0,.015),k(.05,.25,.27,s,.15,.62,0,.015),k(.1,.1,.255,K(16763196,{glow:t}),0,.62,0,.03),et(.022,.024,.86,o,0,.13,0),Ie(.038,s,0,-.32,0)),color:16763196,move:"slash"};case"security":{let a=()=>{let l=X(k(.026,.34,.012,r,0,.23,0,.004),k(.075,.03,.012,r,.035,.35,0,.003),k(.055,.03,.012,r,.028,.29,0,.003),ot(.048,.015,K(Z.green,{glow:t}),0,-.07,0),et(.018,.018,.1,o,0,.02,0));return X(l)};return{right:a(),left:a(),color:Z.green,move:"throw"}}case"data":{let a=Ae(new In(.115,32,24),new Bn({color:5233919,transparent:!0,opacity:.4,roughness:.04,emissive:1863580,emissiveIntensity:t}));a.castShadow=!1;let l=X(...[0,1,2,3].map(d=>k(.018,.04+[.03,.06,.045,.09][d],.018,K([Z.green,Z.gold,Z.pink,16777215][d],{glow:1.6}),(d-1.5)*.031,0,0,.004))),c=ot(.155,.007,s),h=ot(.175,.005,s);return{float:X(a,l,c,h),color:5233919,move:"cast",tick:d=>{c.rotation.set(d*.9,d*.5,0),h.rotation.set(-d*.6,.5,d*.8),l.children.forEach((m,x)=>{m.scale.y=1+Math.sin(d*2.4+x*1.3)*.4})}}}case"mobile":return{left:X(Et([[0,-.46,-.12],[0,-.34,.03],[0,-.13,.07],[0,0,.03],[0,.13,.07],[0,.34,.03],[0,.46,-.12]],.02,n,!1,.5),Et([[0,-.46,-.12],[0,.46,-.12]],.004,K(9429066,{glow:t})),et(.028,.028,.12,o,0,0,.032),k(.075,.13,.014,1316394,0,.2,.08,.012),k(.062,.11,.004,K(9429066,{glow:t*.6}),0,.2,.089,.006),Ie(.028,s,0,.46,-.12),Ie(.028,s,0,-.46,-.12)),color:9429066,move:"shoot"};case"qa":{let a=Ae(new cn(.2,.2,.02,40),new Bn({color:16767392,transparent:!0,opacity:.13,roughness:.02,envMapIntensity:.3,emissive:16751164,emissiveIntensity:t*.2}),0,.72,0);return a.rotation.x=Math.PI/2,a.castShadow=!1,{right:X(a,ot(.21,.03,s,0,.72,0),et(.026,.034,.7,n,0,.14,0),et(.036,.036,.05,s,0,.48,0),Ie(.042,s,0,-.22,0)),color:16751164,move:"slash"}}default:{let a=K(16740277,{rough:.25,metal:.2});return{float:X(k(.52,.19,.055,a,0,0,0,.05),k(.42,.075,.05,2106170,.45,.02,0,.02),k(.38,.12,.02,16250879,-.02,-.025,.034,.006),...Array.from({length:8},(c,h)=>k(.018,.07,.014,1382186,-.17+h*.045,0,.048,.003)),...[0,1,2].map(c=>k(.03,.022,.014,K([Z.green,Z.gold,Z.cyan][c],{glow:t}),.32+c*.07,.03,.03,.005))),color:16740277,move:"strum"}}}}function p0(i,e){let t=e?1.45:1,n=o=>new Kt({color:new Te(e?Z.gold:o).multiplyScalar(2.1),toneMapped:!1}),s,r=!1;switch(i){case"backend":case"devops":{s=Ae(new Ws(.24,i==="devops"?.05:.026,8,30,2.2),n(i==="devops"?16763196:16734797),0,0,0,!1),s.rotation.z=Math.PI/2-1.1,s=X(s);break}case"security":s=X(ot(.055,.018,n(Z.green)),k(.03,.26,.015,n(Z.green),0,.18,0,.004),k(.08,.03,.015,n(Z.green),.04,.29,0,.004)),r=!0;break;case"mobile":{let o=et(.012,.012,.5,n(9429066)),a=rn(.045,.12,n(9429066),0,0,.3);o.rotation.x=a.rotation.x=Math.PI/2,s=X(o,a);break}case"indie":s=X(Ie(.07,n(16740277),0,0,0,1.2,.9,1),k(.022,.26,.022,n(16740277),.07,.13,0,.004),k(.1,.045,.022,n(16740277),.11,.24,0,.004));break;case"qa":s=X(ot(.13,.022,n(16751164)),ot(.07,.016,n(16751164)),Ie(.024,n(16751164)));break;default:s=X(Ie(.1,n(i==="data"?5233919:11561983)),ot(.16,.012,n(16777215))),r=!0}return s.scale.setScalar(t),s.traverse(o=>{o.castShadow=!1}),{obj:s,spin:r}}function zu(i){let e=null;try{e=i.body?JSON.parse(i.body):null}catch{}return{body:e?l0(e):$r,cls:i.cls??"frontend",rank:+(i.rank??0),outfit:i.outfit??"outfit_hoodie",hat:i.hat,face:i.face,back:i.back}}var Gt=(i=0,e=0,t=0)=>new I(i,e,t),m0=Gt(0,1,0),L1=Gt(1,0,0),Bu={desk:{x:-1.08,z:-.3,yaw:-Math.PI/2},window:{x:.95,z:-1.5,yaw:Math.PI},show:{x:.62,z:.62,yaw:Math.PI/4},arena:{x:-.05,z:.75,yaw:2.45}},Jc=[Gt(-.85,0,.62),Gt(.25,0,.35)],N1=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},g0=()=>({hip:wn+.12,sx:0,lean:.08,twist:0,hy:0,hp:0,hz:0,hL:Gt(.2,1.08,.5),hR:Gt(-.55,1.08,.5),fL:Gt(.14,.06,.45),fR:Gt(-.14,.06,.45),wR:new $n,wL:new $n}),Kc=class{constructor(e){pt(this,"root",X());pt(this,"seated",1);pt(this,"look");pt(this,"turned",!1);pt(this,"calm",!1);pt(this,"body",X());pt(this,"T",X());pt(this,"headG",X());pt(this,"head");pt(this,"torso");pt(this,"weapon");pt(this,"wr",X());pt(this,"wl",X());pt(this,"wf",X());pt(this,"limbs",[]);pt(this,"hands",[]);pt(this,"feet",[]);pt(this,"cape");pt(this,"flap");pt(this,"k",1);pt(this,"arm",.36);pt(this,"leg",.43);pt(this,"drawn",0);pt(this,"pose",g0());pt(this,"path",[]);pt(this,"spot","desk");pt(this,"walk",0);pt(this,"cheerT",0);pt(this,"actT",0);pt(this,"emoteT",0);pt(this,"nextEmote",6);pt(this,"onRelease");pt(this,"sway",Gt());pt(this,"vel",Gt());pt(this,"last",Gt());pt(this,"lastYaw",0);this.root.add(this.body);let t=Bu.desk;this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw,this.dress(e)}dress(e){ci(this.body),this.body.clear(),this.limbs=[],this.hands=[],this.feet=[],this.cape=this.flap=void 0,this.look=e;let t=e.body,n=Ou[e.outfit]??Ou.outfit_hoodie,s=t.height-.5;this.k=1+s*.2,this.leg=.41*(1+s*.42),this.arm=.345*(1+s*.3),this.T=X(),this.torso=f0(t,n,e.rank),this.headG=X(),this.head=h0(t,e.hat,e.face),this.headG.add(this.head.obj),this.headG.position.set(0,.82,.015),this.headG.scale.setScalar(1.13*(1-s*.13));let r=Fu(t);this.T.add(this.torso.obj,et(.078*(1+t.muscle*.35),.1*(1+t.muscle*.4),.15,r,0,.57,0),this.headG),this.T.scale.setScalar(this.k),this.body.add(this.T);let o=e.back?u0(e.back):null;o&&(this.T.add(o.obj),this.cape=o.cape,this.flap=o.flap);let a=Uu(n,!0),l=gn(n.pants,n.denim?"denim":"knit"),c=n.bare?r:a,{arm:h,leg:p}=this.torso,d=(f,g,_,y,A)=>{let E=(b,w,R)=>{let N=[];for(let B=0;B<=7;B++){let F=-Math.PI/2+B/7*Math.PI/2;N.push(new Q(Math.cos(F)*w,-_/2+Math.sin(F)*w))}N.push(new Q(Tn.lerp(w,b,.55)*1.07,_*.08));for(let B=0;B<=7;B++){let F=B/7*Math.PI/2;N.push(new Q(Math.cos(F)*b,_/2+Math.sin(F)*b))}return Ae(new Ni(N.map(B=>new Q(Math.max(0,B.x),B.y)),20),R)},C=E(f,(f+g)/2,y),v=E((f+g)/2,g,A);this.body.add(C,v),this.limbs.push({a:C,b:v,len:_})};for(let f=0;f<2;f++)d(.083*h,(n.bare?.052:.062)*h,this.arm,a,c);for(let f=0;f<2;f++)d(.112*p,.082*p,this.leg,l,l);if(n.bare)for(let f=0;f<2;f++){let g=ot(.076*h,.014,a,0,-this.arm/2+.03,0);g.rotation.x=Math.PI/2,this.limbs[f].a.add(g)}let m=n.gloves?gn(n.gloves):r;for(let f of[1,-1]){let g=[0,1,2].map(y=>Ie(.027,m,f*(.03-y*.03),-.012,.075,.9,.95,1.5)),_=X(Ie(.07,m,0,0,.015,.95,.68,1.05),Ie(.027,m,-f*.058,.012,.03,.95,.9,1.5),...g);if(_.scale.setScalar(.94+t.muscle*.16+t.weight*.08),n.gloves){let y=ot(.06*h,.022,m,0,.005,-.05);_.add(y)}this.body.add(_),this.hands.push(_)}let x=16052714,M=n.shoes??14696783,u=!!n.gloves||!!n.robe;for(let f=0;f<2;f++){let g=gn(M),_=X(k(.17,.11,.27,g,0,.015,.045,.052),Ie(.088,g,0,.005,.15,1,.68,.85),k(.185,.045,.33,u?1709088:x,0,-.045,.062,.022));if(u){let y=et(.108*p,.095*p,.2,g,0,-this.leg/2+.07,0),A=ot(.108*p,.02,g,0,-this.leg/2+.17,0);A.rotation.x=Math.PI/2,this.limbs[2+f].b.add(y,A)}else _.add(Ie(.07,x,0,-.008,.185,1.05,.6,.7),...[0,1,2].map(y=>k(.095,.012,.018,x,0,.074,.01+y*.036,.005)),et(.09*p,.098*p,.07,l,0,.1,-.015));this.body.add(_),this.feet.push(_)}this.weapon=d0(e.cls,e.rank),this.wr=X(),this.wl=X(),this.wf=X(),this.weapon.right&&this.wr.add(this.weapon.right),this.weapon.left&&this.wl.add(this.weapon.left),this.weapon.float&&this.wf.add(this.weapon.float),this.body.add(this.wr,this.wl,this.wf);for(let f of[this.wr,this.wl,this.wf])f.scale.setScalar(Math.max(.001,this.drawn*this.k))}get position(){return this.root.position}get color(){return this.weapon.color}get at(){return this.spot}get top(){return this.pose.hip+1.2*this.k}handWorld(e){return(this.weapon.float&&this.weapon.move==="cast"?this.wf:this.weapon.move==="shoot"?this.hands[0]:this.hands[1]).getWorldPosition(e)}go(e,t=!1){if(e===this.spot&&!t)return;let n=this.spot;this.spot=e;let s=Bu[e],r=Gt(s.x,0,s.z);if(this.nextEmote=2.5,t){this.root.position.copy(r),this.root.rotation.y=s.yaw,this.path=[],this.seated=e==="desk"?1:0,this.drawn=e==="show"||e==="arena"?1:0;return}this.path=n==="desk"?[Jc[0].clone(),Jc[1].clone(),r]:e==="desk"?[Jc[1].clone(),Jc[0].clone(),r]:[r]}get busy(){return this.path.length>0||this.actT>0||this.cheerT>0}cheer(){this.cheerT=1.6}emote(){!this.calm&&!this.busy&&this.spot!=="desk"&&(this.emoteT=1.7)}attack(e){this.onRelease?.(),this.actT=.95,this.emoteT=0,this.onRelease=e}update(e,t){let n=this.pose,s=Bu[this.spot],r=this.k,o=this.look.body,a=o.mood,l=b=>1-Math.exp(-b*t),c=(b,w)=>{let R=b-this.root.rotation.y;R=Math.atan2(Math.sin(R),Math.cos(R)),this.root.rotation.y+=R*l(w)},h=this.path.length>0;if(h){let b=this.path[0],w=Gt().subVectors(b,this.root.position),R=w.length(),D=(a==="hyper"?1.95:a==="tired"?1.3:1.6)*t;R<=D?(this.root.position.copy(b),this.path.shift()):(this.root.position.addScaledVector(w.normalize(),D),c(Math.atan2(w.x,w.z),11)),this.walk+=t*(a==="hyper"?11:9.2)/(.75+this.leg*.6)}else c(s.yaw+(this.turned?Math.PI*.86:0),7);let p=!h&&this.spot==="desk";this.seated+=((p?1:0)-this.seated)*l(8);let d=!p&&!h&&(this.spot==="show"||this.spot==="arena")&&this.cheerT<=0||this.actT>0;this.drawn+=((d?1:0)-this.drawn)*l(d?9:14),this.calm&&this.emoteT>0&&(this.emoteT=0),this.spot==="show"&&!this.calm&&!h&&!this.busy&&this.emoteT<=0&&(this.nextEmote-=t,this.nextEmote<0&&(this.nextEmote=7.5,this.emoteT=1.7));let m=this.torso.shoulder*r,x=this.leg*1.965+.09,M=Math.max(0,o.weight-.4),u=g0(),f=this.weapon.move,g=m+.1+M*.12,_=a==="hyper"?1.9:a==="tired"?.6:1;if(p)Object.assign(u,{hip:wn+.12,lean:a==="tired"?.2:.1,hy:Math.sin(e*.43)*.2-.05,hp:.1+Math.sin(e*.8)*.03}),u.hL.set(.2,un+.1+Math.max(0,Math.sin(e*13))*.035,.6),u.hR.set(-.14,un+.1+Math.max(0,Math.sin(e*13+2.4))*.035,.6),u.fL.set(.16,.07,.42),u.fR.set(-.15,.07,.5),Math.sin(e*.55)>.35&&(u.hR.set(-.54+Math.sin(e*2.1)*.025,un+.09,.5+Math.cos(e*1.7)*.02),u.hy-=.1);else{let b=Math.sin(e*.55),w=Math.sin(e*1.9*(a==="hyper"?1.7:1));u.sx=b*.028,u.hip=x+w*.007*_-(a==="tired"?.02:0),u.lean=a==="proud"?-.05:a==="tired"?.13:.015,u.hy=Math.sin(e*.6)*.16*_,u.hz=-b*.045,u.hp=a==="tired"?.12+Math.max(0,Math.sin(e*.5))*.12:a==="proud"?-.06:0;let R=this.torso.hipX*r+.02+M*.05;u.fL.set(R,.07,.04),u.fR.set(-R,.07,-.03),a==="hyper"&&!h&&(u.hip+=Math.abs(Math.sin(e*4.2))*.018);let D=u.hip-.03+w*.008;if(u.hL.set(g,D,.07),u.hR.set(-g,D,.07),a==="proud"&&u.hL.set(m*.98+M*.12,u.hip+.05,.1+M*.12),this.drawn>.3){let N=this.look.cls;N==="frontend"&&u.hR.set(-g-.19,u.hip+.2*r,.2),N==="backend"&&(u.hR.set(-g-.06,u.hip+.02,.2),u.wR.set(.5,0,.5),u.hL.set(g-.03,u.hip+.16*r,.3),u.wL.set(0,.25,0)),N==="devops"&&(u.hR.set(-g+0,u.hip+.26*r,.24),u.wR.set(-.5,0,.62)),N==="security"&&(u.hR.set(-g-.04,u.hip+.1,.2),u.wR.set(1.1,0,.35),u.hL.set(g+.04,u.hip+.12,.2),u.wL.set(1.1,0,-.35)),N==="data"&&(u.hR.set(-g-.09,u.hip+.22*r+w*.02,.3),u.hL.set(g+.02,u.hip+.08,.16)),N==="mobile"&&(u.hL.set(g+.06,u.hip+.16*r,.24),u.wL.set(.1,.3,.16)),N==="qa"&&(u.hR.set(-g-.17,u.hip+.2*r,.26),u.wR.set(.12,.15,.32)),N==="indie"&&(u.hR.set(-.2*r,u.hip+.13*r,.4+M*.3),u.hL.set(.42*r,u.hip+.24*r,.33+M*.3))}}if(h){let b=this.walk,w=Math.sin(b),R=Math.cos(b),D=this.torso.skirt?.17:.25*(.6+this.leg);u.hip=x-.03+Math.abs(R)*.035,u.sx=w*.02,u.lean=.12,u.twist=w*.14,u.hz=w*.05;let N=.09+M*.06;u.fL.set(N,.07+Math.max(0,R)*.13,w*D),u.fR.set(-N,.07+Math.max(0,-R)*.13,-w*D),u.hL.set(g,u.hip+.03,-w*.26),u.hR.set(-g,u.hip+.03,w*.26)}let y="normal",A=a==="tired";if(this.emoteT>0){this.emoteT-=t;let b=1-this.emoteT/1.7,w=N1(b*1.25),R=Math.sin(Math.min(1,b)*Math.PI);y="happy",u.hp-=.1*R,f==="strum"?(u.hR.x+=Math.sin(e*22)*.07*R,u.hy+=Math.sin(e*9)*.14,u.hp+=Math.sin(e*11)*.16*R,u.hip-=Math.abs(Math.sin(e*5.5))*.05):f==="shoot"?(u.hL.set(g+.1,u.hip+.5*r*R+.12,.46),u.wL.set(0,0,.1),u.hR.set(-.1,u.hip+.44*r,.18-.12*R),u.twist=-.3*R):this.look.cls==="data"?(u.hR.y+=.28*R,u.hL.set(g+.12,u.hip+.5*r*R,.3)):(u.hR.set(-g-.2,u.hip+(.3+.42*R)*r,.24),u.wR.set(0,0,.18),this.look.cls!=="frontend"&&(u.wR.x=w*Math.PI*4))}if(this.cheerT>0){this.cheerT-=t,y="happy";let b=Math.sin(e*15)*.06;if(!p){let w=Math.abs(Math.sin(e*7))*.19;u.hip+=w,u.fL.y+=w,u.fR.y+=w,u.fL.z-=w*.6}u.hL.set(m+.3,u.hip+.86*r+b,.12),u.hR.set(-m-.3,u.hip+.86*r-b,.12),u.hp=-.2,u.lean=-.06}if(this.actT>0){let b=this.actT;this.actT-=t;let w=this.actT>.46;if(y="fierce",u.hp=0,p||(u.fL.z=.2,u.fR.z=-.2,u.hip-=.055),f==="slash"?w?(u.hR.set(-.3*r,u.hip+.92*r,-.16),u.wR.set(-1.25,0,.3),u.lean=-.14,u.twist=-.42):(u.hR.set(.1,u.hip+.24*r,.6),u.wR.set(1.55,0,-.35),u.lean=.3,u.twist=.4):f==="throw"?w?(u.hR.set(-.42,u.hip+.66*r,-.22),u.wR.set(-.9,0,0),u.hL.set(.3,u.hip+.4*r,.42),u.twist=-.5):(u.hR.set(.02,u.hip+.44*r,.62),u.wR.set(1.5,0,0),u.hL.set(.42,u.hip+.2,-.2),u.lean=.24,u.twist=.5):f==="shoot"?(u.hL.set(.1,u.hip+.47*r,.64),u.wL.set(0,0,0),w?(u.hR.set(-.26,u.hip+.47*r,0),u.twist=-.5):(u.hR.set(-.48,u.hip+.5*r,-.18),u.twist=-.3)):f==="strum"?(u.hR.set(-.2+(w?-.05:.16)+Math.sin(e*40)*.03,u.hip+.1,.42+M*.3),u.hL.set(.44,u.hip+(w?.3:.52)*r,.36),u.lean=w?.12:-.22,u.hp=w?.25:-.3):w?(u.hR.set(-.44,u.hip+.74*r,.02),u.hL.set(.38,u.hip+.5*r,.3),u.lean=-.12,u.wR.set(-.35,0,.25)):(u.hR.set(-.12,u.hip+.5*r,.62),u.hL.set(.28,u.hip+.5*r,.52),u.lean=.22,u.wR.set(.85,0,0)),b>.42&&this.actT<=.42){let R=this.onRelease;this.onRelease=void 0,R?.()}}let E=l(this.actT>0?20:h?18:10);for(let b of["hip","lean","sx","twist"])n[b]+=(u[b]-n[b])*E;for(let b of["hy","hp","hz"])n[b]+=(u[b]-n[b])*l(5.5);for(let b of["hL","hR","fL","fR"])n[b].lerp(u[b],E);for(let b of["wR","wL"]){let w=this.emoteT>0&&b==="wR";for(let R of["x","y","z"])!w&&Math.abs(n[b][R]-u[b][R])>Math.PI&&(n[b][R]-=Math.round((n[b][R]-u[b][R])/6.283)*6.283),n[b][R]+=(u[b][R]-n[b][R])*(w?l(16):E)}let C=e%(A?2.6:3.9),v=C<.12||C>.26&&C<.35;this.head.face(y==="normal"&&v?"blink":y),this.solve(n,e,t,h)}solve(e,t,n,s){let r=this.k,o=this.T;o.position.set(e.sx,e.hip,0),o.rotation.set(e.lean,e.twist,-e.sx*1.2);let a=Math.sin(t*1.9);this.torso.body.scale.y=1+a*.008,this.torso.body.scale.x=1+a*.006,this.headG.rotation.set(e.hp-e.lean*.6,e.hy-e.twist*.8,e.hz);let l=Gt(e.hy+this.root.rotation.y-this.lastYaw,e.hip,0),c=Tn.clamp((l.x-this.last.x)/Math.max(n,.004),-6,6),h=Tn.clamp((l.y-this.last.y)/Math.max(n,.004),-3,3);this.last.copy(l);let p=Math.min(n,.033);this.vel.x+=(-this.sway.x*90-this.vel.x*9-c*7)*p,this.vel.y+=(-this.sway.y*90-this.vel.y*9-h*16)*p,this.sway.addScaledVector(this.vel,p),this.sway.clampLength(0,.6),this.head.sway.forEach((u,f)=>{u.rotation.z=Tn.clamp(this.sway.x,-.4,.4)+Math.sin(t*1.6+f*.8)*.025,u.rotation.x=Tn.clamp(this.sway.y,-.2,.5)*.6+(s?.12:0)+Math.sin(t*1.3+f)*.02}),this.cape&&(this.cape.rotation.x=.1+Math.sin(t*2.1)*.04+(s?.3:0)+this.sway.y*.3+this.seated*.1,this.cape.scale.y=1-this.seated*.45),this.flap?.forEach((u,f)=>{let g=f?1:-1;u.rotation.y=g*(.35+Math.sin(t*2.2)*.2),u.rotation.z=g*Math.sin(t*2.2+.5)*.09}),this.torso.skirt&&(this.torso.skirt.scale.y=1-this.seated*.72,this.torso.skirt.rotation.x=-e.lean+(s?Math.sin(this.walk)*.05:0));let d=(u,f,g=0)=>Gt(u,f,g).multiplyScalar(r).applyAxisAngle(m0,e.twist).applyAxisAngle(L1,e.lean).add(o.position),m=this.torso.shoulder,x=this.torso.hipX*r;this.ik(this.limbs[0],d(m,.425),e.hL,Gt(.7,-.7,-.6)),this.ik(this.limbs[1],d(-m,.425),e.hR,Gt(-.7,-.7,-.6)),this.ik(this.limbs[2],Gt(e.sx+x,e.hip-.02,0),e.fL,Gt(.08,.3,1)),this.ik(this.limbs[3],Gt(e.sx-x,e.hip-.02,0),e.fR,Gt(-.08,.3,1)),[e.hL,e.hR].forEach((u,f)=>{this.hands[f].position.copy(u);let g=this.limbs[f].b,_=Gt(0,-1,0).applyQuaternion(g.quaternion);this.hands[f].quaternion.setFromUnitVectors(Gt(0,0,1),_.lerp(Gt(0,0,1),this.seated*.8).normalize())}),this.feet[0].position.copy(e.fL),this.feet[1].position.copy(e.fR),this.feet[0].rotation.y=this.seated<.5&&!s?.2:0,this.feet[1].rotation.y=-this.feet[0].rotation.y;let M=Math.max(.001,this.drawn*r);this.wr.position.copy(e.hR),this.wr.rotation.copy(e.wR),this.wl.position.copy(e.hL),this.wl.rotation.copy(e.wL);for(let u of[this.wr,this.wl,this.wf])u.scale.setScalar(M),u.visible=M>.02;if(this.look.cls==="frontend"&&this.weapon.right){let u=this.actT>0||this.emoteT>0?0:(.62*r-e.hR.y)/r;this.weapon.right.position.y+=(u-this.weapon.right.position.y)*Math.min(1,n*12)}this.weapon.float&&(this.weapon.move==="strum"?(this.wf.position.set(e.sx-.02,e.hip+.1*r,.27+Math.max(0,this.look.body.weight-.4)*.4),this.wf.rotation.set(-.15,0,.32+e.lean)):this.wf.position.copy(e.hR).add(Gt(0,.24*r+Math.sin(t*2.1)*.02,.03))),this.weapon.tick?.(t)}ik(e,t,n,s){let r=e.len,o=Gt().subVectors(n,t),a=Math.min(o.length(),r*1.98);o.normalize();let l=t.clone().addScaledVector(o,a);n.copy(l);let c=Math.sqrt(Math.max(0,r*r-a*a/4)),h=s.clone().addScaledVector(o,-s.dot(o)).normalize(),p=t.clone().addScaledVector(o,a/2).addScaledVector(h,c);for(let[d,m,x]of[[e.a,t,p],[e.b,p,l]])d.position.copy(m).add(x).multiplyScalar(.5),d.quaternion.setFromUnitVectors(m0,Gt().subVectors(m,x).normalize())}};var ku=class extends kn{constructor(t,n,s){super();pt(this,"scene",t);pt(this,"camera",n);pt(this,"rt");pt(this,"copy",new ai(new Dt({uniforms:{t:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=texture2D(t,v);}",depthTest:!1,depthWrite:!1,blending:jt})));this.needsSwap=!1,this.rt=new qt(4,4,{type:sn,samples:s})}setSize(t,n){this.rt.setSize(t,n)}render(t,n,s){t.setRenderTarget(this.rt),t.clear(),t.render(this.scene,this.camera),this.copy.material.uniforms.t.value=this.rt.texture,t.setRenderTarget(this.renderToScreen?null:s),this.copy.render(t)}dispose(){this.rt.dispose(),this.copy.material.dispose(),this.copy.dispose()}},U1=[1,.74,1],jc={room:{to:[0,1.3,0],dir:U1,w:8.9,h:8.1,spot:"desk"},start:{to:[0,1.3,0],dir:[1.1,.6,.9],w:9,h:8,spot:"desk"},crt:{to:[-1.95,1.53,-.35],dir:[1,.01,0],w:.5,h:.2,spot:"window"},boss:{to:[.62,1.4,-.1],dir:[.8,.36,1.15],w:4.7,h:4.1,spot:"arena"},avatar:{to:[.62,.98,.62],dir:[.85,.22,1],w:2.7,h:2.9,spot:"show"},face:{to:[.62,1.6,.62],dir:[.88,.1,1],w:1.3,h:1.4,spot:"show"},back:{to:[.62,.98,.62],dir:[.85,.22,1],w:2.7,h:2.9,spot:"show"},desk:{to:[-1.6,.95,-.3],dir:[1,.55,.85],w:4.9,h:3.2,spot:"window"},chair:{to:[-.75,.95,-.4],dir:[1,.45,.75],w:2.9,h:2.6,spot:"window"},monitor:{to:[-2,1.65,-.35],dir:[1,.34,.5],w:3.3,h:2.2,spot:"window"},keyboard:{to:[-1.6,1.05,-.35],dir:[1,.95,.3],w:2.1,h:1.5,spot:"window"},peripherals:{to:[-1.65,1.1,-.3],dir:[1,.85,.3],w:3,h:1.9,spot:"window"},pc:{to:[-1.95,1.5,-1.6],dir:[1,.38,.95],w:2.4,h:2,spot:"show"},window:{to:[.95,2.05,-2.4],dir:[.35,.22,1],w:4,h:3,spot:"desk"},wall:{to:[-2.4,2.4,.9],dir:[1,.2,.42],w:3.2,h:2.3,spot:"desk"},environment:{to:[.75,.75,.1],dir:[1,.72,1],w:5.4,h:4.4,spot:"desk"},pet:{to:[-.45,.55,1.75],dir:[.9,.42,1],w:2.5,h:2.1,spot:"desk"}},F1={morning:{hemi:16769216,ground:4864594,hi:1.4,key:16767398,ki:2.3,win:5,bg:2170688,beam:16766880,bi:.9,lamp:.35,rim:.5},day:{hemi:14477567,ground:5523050,hi:1.7,key:16773853,ki:2.5,win:6,bg:1778244,beam:16773328,bi:.85,lamp:.2,rim:.5},sunset:{hemi:16752518,ground:2957640,hi:.7,key:16747864,ki:1.7,win:5,bg:1708592,beam:16747082,bi:1.25,lamp:.8,rim:1},night:{hemi:8359400,ground:1709104,hi:.62,key:11450879,ki:.95,win:2.4,bg:724248,beam:9414399,bi:1,lamp:1,rim:1.3}},O1={uniforms:{tDiffuse:{value:null},res:{value:new Q(1,1)},t:{value:0},px:{value:0},hit:{value:0},vig:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; uniform float t, px, hit, vig; varying vec2 u;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 q = u; if (px > .001) { float n = mix(2., 64., px * px) * res.y / 900.; vec2 c = floor(u * res / n); q = (c + .5) * n / res; }
      vec2 d = (q - .5) * hit * .02; vec3 c = hit > .002 ? vec3(texture2D(tDiffuse, q + d).r, texture2D(tDiffuse, q).g, texture2D(tDiffuse, q - d).b) : texture2D(tDiffuse, q).rgb;
      float v = smoothstep(1.15, .35, length((u - .5) * vec2(1.25, 1.05)) * 1.25); c *= mix(1., mix(.5, 1., v), vig); c = mix(c, c * c * (3. - 2. * c), .28); c += (h(u * res + t) - .5) * .022; gl_FragColor = vec4(c, 1.); }`},x0={desk:[0,0,0],monitor:[.05,un,-.26],keyboard:[-.08,un,.32],peripherals:[-.06,un,.2],pc:[1.42,un,-.06]},_0=["body","cls","rank","outfit","hat","face","back"];function B1(i,e){let t=new Uc({canvas:i,antialias:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=qs,t.toneMapping=Zs,t.toneMappingExposure=1.12;let n=new es,s=new Te(Z.bg);n.background=s;let r=new kr(t),o=new Bc;n.environment=r.fromScene(o,.03).texture,n.environmentIntensity=.2,r.dispose();let a=new mn(22,1,1,90),l=new qt(4,4,{type:sn}),c=new kc(t,l),h=new ku(n,a,(window.devicePixelRatio||1)>1.4?2:4);c.addPass(h);let p=null;if(e.quality==="high"){p=new Xr(n,a,4,4);let O=p.setSize.bind(p);p.setSize=(Ge,Be)=>O(Math.ceil(Ge/2),Math.ceil(Be/2)),p.output=Xr.OUTPUT.Default,p.blendIntensity=.95,p.updateGtaoMaterial({radius:.34,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:12});let $=p,ve=[],ae=$._overrideVisibility.bind(p),Ce=$._restoreVisibility.bind(p);$._overrideVisibility=()=>{ae(),h.scene.traverse(Ge=>{let Be=Ge.material;Ge.visible&&(Ge.userData.noAO||Be&&!Array.isArray(Be)&&Be.transparent)&&(Ge.visible=!1,ve.push(Ge))})},$._restoreVisibility=()=>{ve.splice(0).forEach(Ge=>{Ge.visible=!0}),Ce()},c.addPass(p)}let d=new Wr(new Q(4,4),.42,.62,.98);c.addPass(d),c.addPass(new Gc);let m=new Gr(O1);c.addPass(m);let x=K(3818370,{rough:.7}),M=K(1382451,{rough:.8}),u=K(3883903,{rough:.55}),f=k(5.5,4.1,.28,x,0,1.75,-2.645,.05),g=k(.28,4.1,5.5,x,-2.645,1.75,0,.05),_=k(5.56,.34,5.56,M,0,-.176,0,.05);for(let O of[f,g])O.castShadow=!1;let y=qd(),A=Xd(),E=Ae(new Ot(5.2,3.72),y,.1,1.86,-2.503),C=Ae(new Ot(5.2,3.72),y,-2.503,1.86,.1);C.rotation.y=Math.PI/2;let v=Ae(new Ot(5.24,5.24),A,.12,.001,.12);v.rotation.x=-Math.PI/2;for(let O of[E,C,v])O.castShadow=!1;let b=1.075;n.add(f,g,_,E,C,v,k(5.1,.16,.05,u,.08,.08,-2.475,.015),k(.05,.16,5.1,u,-2.475,.08,.08,.015),k(5.1,.05,.05,u,.08,b,-2.48,.012),k(.05,.05,5.1,u,-2.48,b,.08,.012)),n.add(Ea(1.9,4.6,-1.85,-.3,.75),Ea(1.5,1.5,-1.05,-.3,.6),Ea(3,1.1,.35,-2.2,.7));let w=Ae(new Ot(26,26),new Kt({map:Vt(512,512,(O,$)=>{let ve=O.createRadialGradient($/2,$/2,0,$/2,$/2,$/2);ve.addColorStop(0,"rgba(70,84,190,.42)"),ve.addColorStop(.3,"rgba(48,58,140,.2)"),ve.addColorStop(1,"rgba(20,24,60,0)"),O.fillStyle=ve,O.fillRect(0,0,$,$)}).tex,transparent:!0,depthWrite:!1,toneMapped:!1}),0,-.36,0,!1);w.rotation.x=-Math.PI/2,w.userData.noAO=!0;let R=Ea(9,9,.2,.2,.95);R.position.y=-.35,n.add(w,R);let D=yt(n0(),.35,0,-2.27),N=i0();yt(N.obj,0,0,-2.5),n.add(D,N.obj);let B=yt(X(),-1.93,0,-.3,Math.PI/2),F=yt(X(),-2.5,0,0,Math.PI/2),z=yt(X(),-1.08,0,-.3,-Math.PI/2);n.add(B,F,z);let V=X(k(2,.08,.42,Z.wood,0,0,.21),k(.05,.16,.3,Z.woodDark,-.75,-.1,.15),k(.05,.16,.3,Z.woodDark,.75,-.1,.15));yt(V,1.05,2.72,0),F.add(V);let re=X();[15287648,16763196,4160767,3516506].forEach((O,$)=>re.add(k(.075,.34+$%2*.05,.25,O,-.9+$*.082,.22+$%2*.025,.2,.012))),V.add(re);let ie=X();V.add(ie);let ye=yt(t0(),-1.52,un,-.3,-.5);B.add(ye);let Se=new hn(16752717,6,4.2,1.7);Se.position.set(-1.25,1.62,.15),B.add(Se);let Fe=X(et(.065,.058,.14,K(Z.gold,{rough:.35}),0,.07,0),et(.055,.055,.01,2757640,0,.137,0));yt(Fe,-1.2,un,.36),B.add(Fe);let tt=new qo(16777215,2105408,1),at=new Nr(16777215,2),$e=new hn(16777215,3,6,1.6),ee=new hn(9425151,1.5,2.6,1.8);at.position.set(3.2,7.5,5.4),at.castShadow=!0,at.shadow.mapSize.set(2048,2048),at.shadow.bias=-4e-4,at.shadow.normalBias=.025,at.shadow.radius=5,Object.assign(at.shadow.camera,{left:-4.4,right:4.4,top:4.4,bottom:-4.4,near:1,far:18}),$e.position.set(.95,2.1,-1.8),ee.position.set(-1.55,1.6,-.3),n.add(tt,at,$e,ee);let pe=new Nr(7306751,1.2);pe.position.set(-5,5.5,-6),n.add(pe);let ue=new Te,Oe=X();n.add(Oe);let We="",Ke=Vt(512,512,(O,$,ve)=>{if(O.clearRect(0,0,$,ve),O.filter="blur(7px)",O.fillStyle="#fff",We==="window_panoramic")for(let ae=0;ae<3;ae++)O.fillRect(24+ae*160,90,144,330);else if(We==="window_neon"){O.beginPath();for(let ae=0;ae<6;ae++)O.lineTo($/2+Math.cos(ae/6*6.283)*200,ve/2+Math.sin(ae/6*6.283)*200);O.fill()}else O.beginPath(),O.arc($/2,ve/2,190,0,7),O.fill(),O.globalCompositeOperation="destination-out",O.fillRect($/2-9,0,18,ve),O.fillRect(0,ve/2-9,$,18),O.globalCompositeOperation="source-over";O.filter="none"}),mt=new Kt({map:Ke.tex,transparent:!0,depthWrite:!1,blending:jn}),je=Ae(new Ot(1,1),mt,0,0,0,!1);je.rotation.x=-Math.PI/2,je.userData.noAO=!0,Oe.add(je);let oe=new Dt({transparent:!0,depthWrite:!1,side:Ht,blending:jn,uniforms:{c:{value:ue},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float a; void main(){ float e = smoothstep(0., .22, u.y) * smoothstep(1., .78, u.y); gl_FragColor = vec4(c * a * e * mix(.05, .012, u.x), 1.); }"}),fe=70,ce=new Float32Array(fe*3),Re=new It;Re.setAttribute("position",new an(ce,3));let be=new fs(Re,new ss({size:.022,color:16777215,transparent:!0,opacity:.6,depthWrite:!1,blending:jn}));be.frustumCulled=!1,n.add(be);function nt(O){We=O,Ke.redraw(),Oe.children.slice(1).forEach(ni=>{ni.geometry.dispose(),ni.removeFromParent()});let $=O==="window_panoramic",ve=$?1.2:.7,ae=$?.65:.7,Ce=2.12,Ge=-.32,Be=.78,tn=-2.44,Yt=tn+(Ce-ae)*Be+.35,bn=tn+(Ce+ae)*Be+.75,ti=.95+Ge*1.2;je.scale.set(ve*2.25,bn-Yt,1),je.position.set(ti,.016,(Yt+bn)/2);let eo=$?13:9;for(let ni=0;ni<eo;ni++){let Aa=(ni+.5)/eo*2-1,Hu=.95+Aa*ve,Vu=ti+Aa*ve*1.05,eh=$?ae:Math.sqrt(1-Aa*Aa)*ae,Ra=new It,Gu=(Yt+bn)/2,Wu=(bn-Yt)/2*(eh/ae);Ra.setAttribute("position",new ct([Hu,Ce-eh,tn,Hu,Ce+eh,tn,Vu,.02,Gu-Wu,Vu,.02,Gu+Wu],3)),Ra.setAttribute("uv",new ct([0,0,0,1,1,0,1,1],2)),Ra.setIndex([0,2,1,1,2,3]);let th=new Ft(Ra,oe);th.userData.noAO=!0,th.renderOrder=5,Oe.add(th)}}let L=e.phase??"night",Ye=e.weather??"clear",ze=0,Je=Vt(640,400,(O,$,ve)=>{let ae=Ru[L],Ce=Ye==="clear"?0:Ye==="clouds"?.25:.5,Ge=O.createLinearGradient(0,0,0,ve);if(Ge.addColorStop(0,ae.top),Ge.addColorStop(1,ae.bottom),O.fillStyle=Ge,O.fillRect(0,0,$,ve),L==="night"){let Be=O.createLinearGradient(0,ve*.35,0,ve);Be.addColorStop(0,"rgba(92,84,220,0)"),Be.addColorStop(1,"rgba(126,104,235,.55)"),O.fillStyle=Be,O.fillRect(0,0,$,ve)}if(ae.showStars&&Ce<.4)for(let Be=0;Be<70;Be++)O.fillStyle=`rgba(255,255,255,${.35+.5*Math.abs(Math.sin(Be*7+ze*1.4))})`,O.fillRect(Be*97.3%$,Be*53.7%(ve*.7),2+Be%2,2+Be%2);if(O.fillStyle=ae.celestial,O.beginPath(),O.arc($*.4,ve*(L==="sunset"?.55:.25),32,0,7),O.fill(),L==="night"&&(O.fillStyle=ae.top,O.beginPath(),O.arc($*.4+14,ve*.25-8,28,0,7),O.fill()),Ce){O.fillStyle=`rgba(52,60,92,${Ce})`,O.fillRect(0,0,$,ve);for(let Be=0;Be<6;Be++){O.fillStyle=L==="night"?"rgba(96,108,150,.6)":"rgba(240,244,255,.75)";let tn=(Be*137+ze*9)%($+160)-80,Yt=50+Be*47%110;for(let[bn,ti]of[[-30,20],[0,30],[32,22]])O.beginPath(),O.arc(tn+bn,Yt,ti,0,7),O.fill()}}for(let[Be,tn]of[[0,L==="night"?"#27316b":"#7f8fc9"],[1,L==="night"?"#10163a":"#46538f"]])for(let Yt=0;Yt<15;Yt++){let bn=38+(Yt*17+Be*11)%26,ti=60+(Yt*61+Be*37)%96-Be*26,eo=Yt*45-Be*16;if(O.fillStyle=tn,O.fillRect(eo,ve-ti,bn,ti),Be){O.fillStyle=L==="day"||L==="morning"?"rgba(255,255,255,.35)":"#ffd77a";for(let ni=0;ni<12;ni++)(Yt*5+ni*3)%4===0&&O.fillRect(eo+7+ni%3*11,ve-ti+9+Math.floor(ni/3)*15,5,7)}}if(Ye==="rain"||Ye==="storm"){O.strokeStyle="rgba(190,215,255,.55)",O.lineWidth=2;for(let Be=0;Be<90;Be++){let tn=Be*71%$,Yt=(Be*113+ze*760)%ve;O.beginPath(),O.moveTo(tn,Yt),O.lineTo(tn-4,Yt+17),O.stroke()}}if(Ye==="snow"){O.fillStyle="#fff";for(let Be=0;Be<80;Be++)O.beginPath(),O.arc((Be*71+Math.sin(ze+Be)*12)%$,(Be*113+ze*55)%ve,2+Be%2,0,7),O.fill()}Ye==="storm"&&Math.sin(ze*2.1)>.985&&(O.fillStyle="rgba(255,255,255,.7)",O.fillRect(0,0,$,ve))});function me(O,$){L=O,Ye=$;let ve=F1[O];tt.color.set(ve.hemi),tt.groundColor.set(ve.ground),tt.intensity=ve.hi,at.color.set(ve.key),at.intensity=ve.ki*($==="clear"?1:.8),$e.intensity=ve.win,$e.color.set(Ru[O].bottom),O==="night"&&$e.color.set(8361215),s.set(ve.bg),ue.set(ve.beam);let ae=$==="clear"?1:$==="clouds"?.5:.28;mt.color.set(ve.beam).multiplyScalar(.42*ve.bi*ae),oe.uniforms.a.value=ve.bi*ae,Se.intensity=4.4*ve.lamp,pe.intensity=ve.rim,Je.redraw()}let gt=260,P=new It,S=new Float32Array(gt*3),G=new Float32Array(gt*3),j=Array.from({length:gt},()=>({v:new I,c:new Te,life:0,max:1,g:3})),le=0;S.fill(-99),P.setAttribute("position",new an(S,3)),P.setAttribute("color",new an(G,3));let ge=new fs(P,new ss({size:.085,vertexColors:!0,transparent:!0,depthWrite:!1,blending:jn,toneMapped:!1}));ge.frustumCulled=!1,n.add(ge);function xe(O,$,ve,ae=2,Ce=3){if(!e.reducedMotion)for(let Ge=0;Ge<ve;Ge++){let Be=j[le];S.set([O.x,O.y,O.z],le*3),Be.v.set(Math.random()-.5,Math.random()-.25,Math.random()-.5).normalize().multiplyScalar(ae*(.4+Math.random())),Be.c.set($[Ge%$.length]),Be.life=Be.max=.5+Math.random()*.7,Be.g=Ce,le=(le+1)%gt}}let J=[];function se(O,$,ve,ae=.5){let Ce=Vt(512,128,(Be,tn,Yt)=>{Be.font='56px "Press Start 2P", PressStart2P_400Regular, monospace',Be.textAlign="center",Be.textBaseline="middle",Be.lineWidth=14,Be.lineJoin="round",Be.strokeStyle="#0a0b14",Be.strokeText(O,tn/2,Yt/2),Be.fillStyle=$,Be.fillText(O,tn/2,Yt/2)}).tex,Ge=new wo(new Ar({map:Ce,transparent:!0,depthTest:!1,toneMapped:!1}));Ge.position.copy(ve),Ge.scale.set(ae*4,ae,1),Ge.renderOrder=10,n.add(Ge),J.push({s:Ge,t:0})}let we=new Map,Le={},de=0,ne=new Kc(zu(e.loadout));n.add(ne.root);function it(O,$,ve){let ae=we.get(O);ae&&(ae.part.obj.removeFromParent(),ci(ae.part.obj),we.delete(O));let Ce=O==="window"?r0[$]?.(Je.tex):s0[$]?.();if(!Ce)return;let Ge=X(Ce.obj);if(Ge.userData.slot=O,x0[O])Ge.position.set(...x0[O]),B.add(Ge);else if(O==="chair")z.add(Ge);else if(O==="wall")Ge.position.set(-1.38,2.42,0),F.add(Ge);else if(O==="window"){let Be=$==="window_panoramic";Je.tex.repeat.x=Be?1:.625,Je.tex.offset.x=Be?0:.12,Ge.position.set(.95,2.12,-2.5),n.add(Ge)}else $==="env_messy"&&Ge.position.set(.5,0,.3),O==="pet"&&Ge.position.set(-.45,0,1.75),n.add(Ge);if(O==="window"&&nt($),we.set(O,{key:$,part:{obj:Ge,update:Ce.update},born:ve&&!e.reducedMotion?de:-9}),ve){let Be=Ge.getWorldPosition(new I);Be.y+=O==="chair"?.8:.35,xe(Be,[Z.green,Z.cyan,16777215],26,1.7,1.5)}}function lt(O,$=!0){for(let ve of new Set([...Object.keys(Le),...Object.keys(O)]))if(!(_0.includes(ve)||Le[ve]===O[ve]))if(O[ve])it(ve,O[ve],$);else{let ae=we.get(ve);ae&&(ae.part.obj.removeFromParent(),ci(ae.part.obj),we.delete(ve))}_0.some(ve=>Le[ve]!==O[ve])&&Object.keys(Le).length&&(ne.dress(zu(O)),$&&["outfit","hat","back","cls","rank"].some(ve=>Le[ve]!==O[ve])&&xe(ne.position.clone().setY(1.2),[ne.color,Z.gold,16777215],30,1.8,1.5)),Le={...O},ee.color.set(O.monitor==="monitor_crt"?5111712:9422079)}function xt(O){ci(ie),ie.clear(),O.slice(0,6).forEach(($,ve)=>{let ae=Zr($).obj;ae.scale.setScalar(.17),ae.position.set(-.38+ve*.25,.24,.24),ie.add(ae,et(.075,.09,.08,K(Z.gold,{metal:.8,rough:.3}),-.38+ve*.25,.08,.24))})}let U=null,Me=!0,te=new I(1.3,1.85,-.85),Ne=new hn(16777215,0,3.4,1.8);n.add(Ne);function Ee(O){if(U?.kind===O&&!U?.dying||(U&&(U.rig.obj.removeFromParent(),ci(U.rig.obj),U=null,Ne.intensity=0),!O))return;let $=Zr(O);U={kind:O,rig:$,hit:0,dying:0,scale:.01},Ne.color.set($.color),n.add($.obj)}let he=[];function Xe(O,$,ve){if(!U)return;let ae=U.rig.obj.position.clone();U.hit=1,xe(ae,[U.rig.color,16777215,$?Z.gold:ne.color],$?60:32,$?3.4:2.4),se($?`-${O}!`:`-${O}`,$?"#ffc93c":"#ffffff",ae.clone().add(new I(.1,.75,.3)),$?.46:.34),ve&&(U.dying=.001)}function ut(O,$=!1,ve=!1){if(U){if(e.reducedMotion){Xe(O,$,ve);return}ne.attack(()=>{let{obj:ae,spin:Ce}=p0(ne.look.cls,$),Ge=ne.handWorld(new I);ae.position.copy(Ge),n.add(ae),he.push({m:ae,spin:Ce,from:Ge,t:0,dmg:O,crit:$,kill:ve}),xe(Ge,[ne.color,16777215],$?34:18,1.8,1)})}}let Bt=o0(n.environment),Rt=!1,en=-1,An=null,ws=0;function Qc(O){if(e.reducedMotion||!zt){O(),Vi=!0;return}An&&An(),An=O,(en<0||en>.24)&&(en=0)}let dn=e.view??"room",Wn={left:0,right:0,top:0,bottom:0},Vn=1,ei=1,As=0,Rs=0,Cs=0,Kr=0,Ps=3.6,nr=0,Hi=0,jr=0,Is=0,wa=1,Vi=!0,ir=null,rs=null,Qr=22,T={to:new I,dir:new I(1,.7,1).normalize(),dist:24,ox:0,oy:0},H=0;function Y(O){let $={...jc[dn],...ir};(dn==="face"||dn==="avatar"||dn==="back")&&!ir&&($.to=[$.to[0],dn==="face"?ne.top-.36:ne.top*.53,$.to[2]]);let ae=Math.max(80,Vn-Wn.left-Wn.right),Ce=Math.max(80,ei-Wn.top-Wn.bottom),Ge=Math.tan(a.fov*Math.PI/360),Be=Math.max($.h/2/Ge*(ei/Ce),$.w/2/Ge*(ei/ae))/wa,tn=Vi||e.reducedMotion?1:1-Math.exp(-Ps*O);As+=(Cs-As)*(1-Math.exp(-4*O)),Rs+=(Kr-Rs)*(1-Math.exp(-4*O)),T.to.lerp(new I(...$.to),tn),T.dir.lerp(new I(...$.dir).normalize(),tn).normalize(),T.dist+=(Be-T.dist)*tn,T.ox+=((Wn.right-Wn.left)/2-T.ox)*tn,T.oy+=((Wn.bottom-Wn.top)/2-T.oy)*tn,Vi=!1,nr+=(Hi-nr)*(1-Math.exp(-9*O)),jr+=(Is-jr)*(1-Math.exp(-9*O)),W||(Hi*=Math.exp(-.35*O*(dn==="avatar"||dn==="face"?.7:1)),Is*=Math.exp(-.35*O));let Yt=e.reducedMotion?0:Math.sin(de*.22)*.035,bn=Math.atan2(T.dir.x,T.dir.z)+nr+Yt+As*.09,ti=Math.min(1.25,Math.max(.08,Math.asin(T.dir.y)+jr+Rs*.05));a.position.set(Math.sin(bn)*Math.cos(ti),Math.sin(ti),Math.cos(bn)*Math.cos(ti)).multiplyScalar(T.dist).add(T.to),H>0&&(a.position.x+=Math.sin(de*71)*H*.12,a.position.y+=Math.sin(de*93)*H*.12,H=Math.max(0,H-O*2.4)),a.lookAt(T.to),a.near=Math.max(.3,T.dist-9),a.far=T.dist+14,a.setViewOffset(Vn,ei,T.ox,T.oy,Vn,ei)}let W=null,q=new jo,De=O=>{let $=i.getBoundingClientRect();q.setFromCamera(new Q((O.clientX-$.left)/$.width*2-1,-(O.clientY-$.top)/$.height*2+1),a);let ve=[ne.root,...[...we.values()].map(Ce=>Ce.part.obj)];U&&ve.push(U.rig.obj);let ae=q.intersectObjects(ve,!0)[0]?.object??null;for(;ae;){if(ae===ne.root)return"avatar";if(U&&ae===U.rig.obj)return"boss";if(ae.userData.slot)return ae.userData.slot;ae=ae.parent}return null},He=O=>{W={x:O.clientX,y:O.clientY,moved:!1},i.setPointerCapture?.(O.pointerId)},Pe=0,Ve=O=>{if(W){let $=O.clientX-W.x,ve=O.clientY-W.y;Math.abs($)+Math.abs(ve)>4&&(W.moved=!0),W.moved&&(Hi=dn==="avatar"||dn==="face"?Hi-$*.008:Math.max(-.62,Math.min(.62,Hi-$*.005)),Is=Math.max(-.35,Math.min(.5,Is+ve*.004)),W.x=O.clientX,W.y=O.clientY,i.style.cursor="grabbing")}else e.onPick&&O.pointerType==="mouse"&&de-Pe>.08&&(Pe=de,i.style.cursor=De(O)?"pointer":"grab")},Ze=O=>{let $=W;if(W=null,i.style.cursor="grab",$&&!$.moved){let ve=De(O);ve&&e.onPick?.(ve)}},ht=()=>{W=null};e.interactive!==!1&&(i.style.touchAction="pan-y",i.addEventListener("pointerdown",He),i.addEventListener("pointermove",Ve),i.addEventListener("pointerup",Ze),i.addEventListener("pointercancel",ht));let dt=0,qe=0,wt=!0,zt=!1,Lt=Math.min(window.devicePixelRatio||1,e.maxPixelRatio??1.75),Pt=!0,on=0,ke=0,_n=0,St=0,Nn=!1,Xn=!1,ui=0,Gi=Lt,Ct=O=>{_n=O,p&&(p.enabled=!O),Lt=O<2?Gi:Math.min(Gi,O===2?1.25:1),Wt(Vn,ei)};function Wt(O,$){!O||!$||(Vn=O,ei=$,a.aspect=O/$,t.setPixelRatio(Lt),t.setSize(O,$,!1),c.setPixelRatio(Lt),c.setSize(O,$),m.uniforms.res.value.set(O*Lt,$*Lt),zt||(Vi=!0))}function fi(O){de+=O;let $=de;for(let ae of we.values()){ae.part.update?.($,O);let Ce=($-ae.born)/.42;if(Ce<1){let Ge=Ce-1;ae.part.obj.scale.setScalar(Math.max(.01,1+2.4*Ge*Ge*Ge+1.4*Ge*Ge))}else ae.part.obj.scale.x!==1&&ae.part.obj.scale.setScalar(1)}dn==="room"&&!e.reducedMotion&&$>Qr&&!ne.busy&&(rs=rs?null:"window",Qr=$+(rs?7:34)),(!ne.busy||dn!=="room")&&ne.go(dn==="room"&&rs?rs:ir?.spot??jc[dn].spot),ne.update($,O);let ve=ne.seated;if(z.position.set(-.62-.46*ve,0,-.42+.12*ve),z.rotation.y=-Math.PI/2+(1-ve)*.85,U){let ae=U.rig.obj,Ce=dn==="boss",Ge=e.view==="crt"&&Ce;U.rig.update($),U.hit=Math.max(0,U.hit-O*2.6);let Be=Me?Ge?1.12:Ce?.95:.6:.001;U.scale+=(Be-U.scale)*(1-Math.exp(-5*O)),ae.position.set(te.x+Math.sin($*.7)*.1+U.hit*Math.sin($*60)*.06,te.y+Math.sin($*1.4)*.09,te.z-U.hit*.25);let tn=Math.atan2(ne.position.x-ae.position.x,ne.position.z-ae.position.z);ae.rotation.set(-U.hit*.35,Ce?tn*.35+.35:.6,Math.sin($*.9)*.06);let Yt=U.scale*(1+U.hit*.12);if(U.dying){U.dying+=O;let bn=U.dying;ae.rotation.y+=bn*bn*9,Yt*=Math.max(.001,1-(bn/1.25)**3),Math.floor(bn*9)!==Math.floor((bn-O)*9)&&xe(ae.position,[U.rig.color,Z.gold,16777215],14,2.6),bn>1.25&&(xe(ae.position,[Z.gold,Z.green,Z.pink,16777215],110,4.2,2.4),H=.5,Ee(null),ne.cheer())}U&&(ae.scale.setScalar(Yt),Ne.position.copy(ae.position).add(new I(0,-.3,.7)),Ne.intensity=(Ce?1.6:1.1)*U.scale+U.hit*8)}for(let ae=he.length-1;ae>=0;ae--){let Ce=he[ae];Ce.t+=O/.34;let Ge=U?.rig.obj.position??te,Be=Math.min(1,Ce.t);Ce.m.position.lerpVectors(Ce.from,Ge,Be),Ce.m.position.y+=Math.sin(Be*Math.PI)*.35,Ce.m.lookAt(Ge),Ce.spin&&Ce.m.rotateX($*20),xe(Ce.m.position,[Ce.crit?Z.gold:ne.color],2,.4,0),Be>=1&&(Ce.m.removeFromParent(),ci(Ce.m),he.splice(ae,1),H=Ce.crit?.32:.14,Xe(Ce.dmg,Ce.crit,Ce.kill))}for(let ae=0;ae<gt;ae++){let Ce=j[ae];if(Ce.life<=0)continue;Ce.life-=O,Ce.v.y-=Ce.g*O,S[ae*3]+=Ce.v.x*O,S[ae*3+1]+=Ce.v.y*O,S[ae*3+2]+=Ce.v.z*O;let Ge=Math.max(0,Ce.life/Ce.max)*1.6;G[ae*3]=Ce.c.r*Ge,G[ae*3+1]=Ce.c.g*Ge,G[ae*3+2]=Ce.c.b*Ge,Ce.life<=0&&(S[ae*3+1]=-99)}P.attributes.position.needsUpdate=!0,P.attributes.color.needsUpdate=!0;for(let ae=J.length-1;ae>=0;ae--){let Ce=J[ae];Ce.t+=O,Ce.s.position.y+=O*.75*Math.max(.1,1-Ce.t),Ce.s.material.opacity=Ce.t<.8?1:Math.max(0,1-(Ce.t-.8)/.4),Ce.t>1.2&&(Ce.s.removeFromParent(),Ce.s.material.map?.dispose(),Ce.s.material.dispose(),J.splice(ae,1))}$>ui&&!e.reducedMotion&&(ze=$,ui=$+(Ye==="rain"||Ye==="storm"||Ye==="snow"?.066:.4),Je.redraw()),N.update($);for(let ae=0;ae<fe;ae++){let Ce=ae*12.9898,Ge=($*.018+ae*.618%1)%1;ce[ae*3]=.2+ae*.37%1*1.5+Math.sin($*.3+Ce)*.12,ce[ae*3+1]=.1+Ge*2.4,ce[ae*3+2]=-2.2+ae*.71%1*2.6+Math.cos($*.24+Ce)*.12}if(Re.attributes.position.needsUpdate=!0,en>=0){let ae=en;if(en+=O,ae<.24&&en>=.24){let Ce=An;An=null,Vi=!0,Ce?.()}m.uniforms.px.value=en<.24?en/.24:Math.max(0,1-(en-.24)/.42),en>.66&&(en=-1)}ws=Math.max(0,ws-O*3),m.uniforms.hit.value=Math.max(ws,H*1.6),m.uniforms.t.value=$%10,Rt?Bt.step($,O,Vn,ei,Wn,As,Rs):Y(O)}function Nt(O){if(!wt)return;if(dt=requestAnimationFrame(Nt),document.hidden||!Pt){qe=O;return}let $=(O-qe)/1e3;qe=O;let ve=Math.min(.05,Math.max(.001,$));if(fi(ve),c.render(ve),$<.2&&!Nn&&(on++,ke+=$,on>=50)){let ae=ke/on;on=ke=0,ae>.024&&(!_n&&!Xn?Xn=!0:_n?_n<3?Ct(_n+1):(Nn=!0,ae>St*.85&&Ct(0)):(St=ae,Ct(1)))}zt||(zt=!0,e.onReady?.())}me(L,Ye),lt(e.loadout,!1),Wt(i.clientWidth,i.clientHeight),ne.go(jc[dn].spot,!0);let di=[],Wi=!1,Ds=O=>(...$)=>{Wi?O(...$):di.push(()=>O(...$))};return fi(.016),t.compileAsync(n,a).catch(()=>{}).then(()=>{wt&&(Wi=!0,di.splice(0).forEach(O=>O()),qe=performance.now(),dt=requestAnimationFrame(Nt))}),{setLoadout:Ds(lt),setSky:me,setTrophies:Ds(xt),setBoss:Ds(Ee),attack:Ds(ut),resize:Wt,cut:Qc,setTerminal:O=>{Qs.lines=O,Qs.v++},setArena:(O,$="")=>{Rt=!!O,h.scene=O?Bt.scene:n,h.camera=O?Bt.cam:a,p&&(p.scene=h.scene,p.camera=h.camera),d.strength=O?.55:.42,O&&Bt.show(O,$)},look:(O,$)=>{Cs=e.reducedMotion?0:O,Kr=e.reducedMotion?0:$},setPace:O=>{Ps=O},emote:()=>ne.emote(),showBoss:O=>{Me=O},cheer:()=>{e.reducedMotion||ne.cheer(),xe(ne.position.clone().setY(ne.top),[Z.gold,Z.green,Z.cyan],46,2.4)},reward:O=>se(O,"#ffc93c",ne.position.clone().setY(ne.top+.3),.36),setView:(O,$=!1)=>{O!==dn&&(dn=O,ne.turned=O==="back",ne.calm=O==="face",$&&(Vi=!0,ne.go(jc[O].spot,!0)),Hi=Is=0,rs=null,Qr=de+22)},setCamera:(O,$=1)=>{ir=O,wa=$},setInsets:O=>{Wn=O,zt||(Vi=!0)},setVisible:O=>{Pt=O},dispose:()=>{wt=!1,cancelAnimationFrame(dt),i.removeEventListener("pointerdown",He),i.removeEventListener("pointermove",Ve),i.removeEventListener("pointerup",Ze),i.removeEventListener("pointercancel",ht),ci(n),n.environment?.dispose(),Je.tex.dispose(),Bt.dispose(),h.dispose(),c.dispose(),l.dispose(),t.dispose()}}}export{B1 as createRoom};
